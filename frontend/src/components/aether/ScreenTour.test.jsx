import React, { act } from "react";
import { createRoot } from "react-dom/client";
import ScreenTour from "./ScreenTour";

jest.mock("./Aster", () => () => null);
jest.mock("react-router-dom", () => {
  const ReactModule = jest.requireActual("react");
  return { Link: ({ to, children, ...props }) => ReactModule.createElement("a", { ...props, href: to }, children) };
}, { virtual: true });
jest.mock("@/hooks/useTranslation", () => ({
  useTranslation: () => ({
    language: "pt",
    t: { HOME: { aether: { headline: { l1: "IA para", l2: "trabalho", accent: "real." } } } },
  }),
}), { virtual: true });

describe("AetherCore screen tour", () => {
  let host, root;
  const image = () => document.querySelector('[data-testid="aether-product-mockup-image"]');
  const current = () => host.querySelector(".ac-screen-index button[aria-pressed=true]");
  const key = (el, value) => act(() => el.dispatchEvent(new KeyboardEvent("keydown", { key: value, bubbles: true })));

  beforeAll(() => { globalThis.IS_REACT_ACT_ENVIRONMENT = true; });
  beforeEach(() => {
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    act(() => root.render(<ScreenTour />));
  });
  afterEach(() => {
    act(() => root.unmount());
    host.remove();
  });

  it("keeps the gallery and the screen index in sync across both ends", () => {
    act(() => host.querySelector(".ac-secondary").click());
    expect(image().alt).toBe("Console AetherCore");
    key(image(), "ArrowLeft");
    expect(image().alt).toBe("Workspace do Quintessence");
    expect(current().textContent).toContain(image().alt);
    key(image(), "ArrowRight");
    expect(image().alt).toBe("Console AetherCore");
  });

  it("opens the selected PNG and restores keyboard focus after closing", async () => {
    act(() => host.querySelectorAll(".ac-screen-index button")[1].click());
    const trigger = host.querySelector('.ac-screen[data-position="0"]');
    act(() => trigger.click());
    expect(image().getAttribute("src")).toBe("/assets/img/gallery/aether-2.png");
    key(image(), "ArrowRight");
    await act(async () => {
      document.querySelector(".ac-lightbox-bar button").click();
    });
    await act(() => new Promise(resolve => setTimeout(resolve, 10)));
    expect(image()).toBeNull();
    expect(document.activeElement).toBe(host.querySelector('.ac-screen[data-position="0"]'));
  });
});
