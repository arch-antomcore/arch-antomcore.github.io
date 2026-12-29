import fs from "fs";
import path from "path";

const validationPage = fs.readFileSync(path.join(__dirname, "pages", "Validacao.jsx"), "utf8");

const toLuminance = (hex) => {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const linear = channels.map((value) => (
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  ));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
};

const contrastRatio = (foreground, background) => {
  const foregroundLuminance = toLuminance(foreground);
  const backgroundLuminance = toLuminance(background);
  return (Math.max(foregroundLuminance, backgroundLuminance) + 0.05)
    / (Math.min(foregroundLuminance, backgroundLuminance) + 0.05);
};

const blend = (foreground, opacity, background) => {
  const channels = [1, 3, 5].map((index) => Math.round(
    parseInt(foreground.slice(index, index + 2), 16) * opacity
      + parseInt(background.slice(index, index + 2), 16) * (1 - opacity),
  ));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
};

describe("beta product status page", () => {
  it("uses the current light reading surface instead of retired dark panels", () => {
    expect(validationPage).toContain("liquid-divider bg-[#f4f1e8]");
    expect(validationPage).not.toContain("aether-dark-surface");
    expect(validationPage).not.toContain("design-blue-panel");
  });

  it("keeps card, roadmap, and footnote copy at WCAG AA contrast", () => {
    const paper = "#f4f1e8";
    const ink = "#211d18";
    const card = blend("#ffffff", 0.6, paper);
    const roadmap = blend("#0038ff", 0.04, paper);
    const cardCopy = blend(ink, 0.65, card);
    const roadmapCopy = blend(ink, 0.65, roadmap);
    const note = blend(ink, 0.75, paper);

    expect(validationPage).toContain("bg-white/60");
    expect(validationPage).toContain("bg-[#0038FF]/[0.04]");
    expect(validationPage).toContain("text-[#211d18]/65");
    expect(validationPage).toContain("text-[#211d18]/75");
    [
      contrastRatio("#0038ff", paper),
      contrastRatio(cardCopy, card),
      contrastRatio(roadmapCopy, roadmap),
      contrastRatio(note, paper),
    ].forEach((ratio) => expect(ratio).toBeGreaterThanOrEqual(4.5));
  });
});

describe("reference theme tokens mirror AetherCore", () => {
  const theme = fs.readFileSync(path.join(__dirname, "reference-theme.css"), "utf8");
  const indexCss = fs.readFileSync(path.join(__dirname, "index.css"), "utf8");
  const token = (css, name) => css.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`))[1].toLowerCase();

  it("keeps the brand palette identical to the app tokens", () => {
    expect(token(theme, "--paper")).toBe("#f4f1e8");
    expect(token(theme, "--paper-deep")).toBe("#eae6db");
    expect(token(theme, "--card")).toBe("#f7f4ec");
    expect(token(theme, "--ink")).toBe("#211d18");
    expect(token(theme, "--aether-blue")).toBe("#0038ff");
    expect(token(theme, "--aether-blue-deep")).toBe("#08258f");
    expect(token(theme, "--aether-lime")).toBe("#ccff00");
  });

  it("keeps the ink scale identical to the app light theme and AA on paper surfaces", () => {
    const expected = {
      "--ink-soft": "#2c291e",
      "--ink-muted": "#575346",
      "--ink-faint": "#5d584b",
      "--ink-ghost": "#605b4e",
    };
    Object.entries(expected).forEach(([name, value]) => {
      expect(token(theme, name)).toBe(value);
      ["#f4f1e8", "#f7f4ec", "#eae6db"].forEach((surface) => {
        expect(contrastRatio(value, surface)).toBeGreaterThanOrEqual(4.5);
      });
    });
  });

  it("defines color tokens once, in the reference theme", () => {
    // index.css must not redefine the palette: a second definition is
    // how the legacy cascade diverged from the app mirror before.
    ["--paper", "--paper-deep", "--card", "--ink", "--ink-soft", "--ink-muted", "--ink-faint", "--ink-ghost"].forEach((name) => {
      expect(indexCss).not.toMatch(new RegExp(`${name}:\\s*#`));
    });
    expect(indexCss).not.toContain("--aether-arc");
    expect(indexCss).not.toContain("--aether-gold");
  });

  it("keeps the site animated composition (Matheus decision, 2026-12-28)", () => {
    const app = fs.readFileSync(path.join(__dirname, "App.js"), "utf8");
    expect(app).toContain('reducedMotion="never"');
    const motion = fs.readFileSync(path.join(__dirname, "lib", "motionPreference.js"), "utf8");
    expect(motion).toContain('getMotionPreference = () => "animated"');
    expect(indexCss).not.toContain("prefers-reduced-motion");
  });
});
