import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react";
import { Magnetic } from "@/components/site/interactions";
import { useTranslation } from "@/hooks/useTranslation";
import "./PageHero.css";

// Keep the same eight arms and eyes in each of the cover illustrations.
const STAR = "M210 65V267M109 166H311M138.6 94.6 281.4 237.4M281.4 94.6 138.6 237.4";
const Mascot = ({ transform, gazeX = -5, gazeY = 3, color = "var(--aether-blue)", outline }) => (
  <g transform={transform}>
    <g className="cover-orbit__star" strokeLinecap="round">
      {outline && <path stroke={outline} strokeWidth="66" d={STAR} />}
      <path stroke={color} strokeWidth="55" d={STAR} />
      <g className="cover-orbit__eyes">
        {[187, 227].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="154" rx="17" ry="30" fill="var(--card)" />
            <ellipse cx={x + gazeX} cy={154 + gazeY} rx="9" ry="17" fill="var(--ink)" />
          </g>
        ))}
      </g>
    </g>
  </g>
);

const CoverOrbit = () => (
  <>
    <g stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round">
      <path d="M118 160C34 208 -25 292 133 261 M353 83Q329 83 296 94" />
      <path d="M68 121q-4-17-18-19 17-5 18-21 3 17 18 20-16 4-18 20Z" fill="var(--ink)" />
      <path d="m322 248 11 14m1-26 22 9m-16-25 12-1" />
    </g>
    <Mascot transform="rotate(-12 210 166)" />
    <path className="cover-orbit__line" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round"
      pathLength="1" d="M133 261C269 225 479 80 353 83" />
    <circle className="cover-orbit__planet" cx="348" cy="152" r="16" fill="var(--aether-lime)" stroke="var(--ink)" strokeWidth="2.5" />
  </>
);

const CoverReader = () => (
  <>
    <Mascot transform="translate(0 -18) rotate(12 210 166)" gazeX={-2} gazeY={10} />
    <g stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M77 118 51 112M84 100 55 78M99 85 87 63" />
      <path className="cover-orbit__planet" d="M348 35Q348 67 321 68Q346 71 348 101Q352 72 376 68Q350 62 348 35Z" fill="var(--aether-lime)" />
      <g className="cover-reader__paper">
        <path d="M79 178Q156 164 211 202Q274 164 352 178L338 294Q267 280 211 316Q152 280 90 294Z" fill="var(--paper-deep)" />
        <path d="M70 171Q150 154 210 195Q270 154 350 171L342 284Q270 268 210 308Q150 268 79 284Z" fill="var(--card)" />
        <path d="M210 195V308M90 186Q146 178 192 205M92 259Q147 251 191 277" />
        <path d="M96 198Q124 196 149 201V246Q121 240 96 244Z" fill="var(--aether-blue)" stroke="none" />
        <path d="M122 207V235M108 221H136M112 211 132 231M132 211 112 231" stroke="var(--aether-lime)" strokeWidth="5" />
        <path d="M162 207 191 219M162 220 191 232M162 233 191 245M162 246 183 254" />
        <path d="M233 206Q279 183 326 189" strokeWidth="9" />
        <path d="M232 224Q272 202 326 206M232 239Q273 217 325 221M232 254Q273 232 324 236M232 269Q261 252 292 252" />
        <path d="M67 205h16m-16 16h12m260 0h13m-18-16h18" stroke="var(--aether-blue)" strokeWidth="15" />
      </g>
    </g>
  </>
);

const CoverTeam = () => (
  <g className="cover-team">
    <g stroke="var(--ink)" strokeWidth="3" strokeLinecap="round">
      <path d="M67 132 36 131M71 115 36 99M81 99 66 80" />
      <path className="cover-orbit__line" pathLength="1" d="M239 300C305 325 380 277 348 249C321 224 310 292 367 253Q404 224 370 163" />
      <path d="M120 26Q122 45 138 47Q122 48 120 68Q118 48 102 47Q118 45 120 26Z" fill="var(--ink)" />
    </g>
    <Mascot transform="translate(191 174) rotate(-15) scale(.93) translate(-210 -166)" gazeX={5} gazeY={-6} />
    <Mascot transform="translate(344 83) rotate(20) scale(.46) translate(-210 -166)" color="var(--aether-lime)" outline="var(--ink)" gazeY={7} />
    <Mascot transform="translate(67 272) rotate(-22) scale(.42) translate(-210 -166)" color="var(--ink)" outline="var(--paper)" gazeX={4} gazeY={-7} />
  </g>
);

const CoverArt = () => {
  const { pathname } = useLocation();
  const route = pathname.replace(/\/+$/, "");
  const reading = ["/blog", "/sobre", "/faq", "/dossie", "/referencias", "/privacidade"].includes(route);
  const team = ["/precos", "/ecossistema", "/casos-de-uso", "/sustentabilidade", "/principios"].includes(route);
  return (
    <svg className="cover-orbit" viewBox="0 0 420 340" fill="none" aria-hidden="true">
      {reading ? <CoverReader /> : team ? <CoverTeam /> : <CoverOrbit />}
    </svg>
  );
};

// Some routes provide a full sentence instead of editorial line breaks.
const CoverTitle = ({ lines }) => {
  if (lines.length === 1) {
    const cut = lines[0].lastIndexOf(" ") + 1;
    return <span>{lines[0].slice(0, cut)}<em>{lines[0].slice(cut)}</em></span>;
  }
  return lines.map((line, index) => (
    <span key={line} style={{ "--line": index }}>
      {index === lines.length - 1 ? <em>{line}</em> : line}{" "}
    </span>
  ));
};

const PageHero = ({ kicker, lines = [], lead, primary, secondary }) => {
  const { language } = useTranslation();
  const isEnglish = language === "en";
  const action = (value, fallbackLabel, fallbackTo) => value ? {
    to: typeof value === "string" ? value : value.to || fallbackTo,
    href: typeof value === "object" ? value.href : undefined,
    isExternal: typeof value === "object" && value.isExternal,
    label: (typeof value === "object" && value.label) || fallbackLabel,
  } : null;
  const primaryAction = action(primary, isEnglish ? "Follow the public beta" : "Acompanhar o beta público", "/#cta");
  const secondaryAction = action(secondary, isEnglish ? "View product" : "Ver produto", "/produto");
  const renderAction = (item, isPrimary) => {
    if (!item) return null;
    const Icon = isPrimary || item.isExternal ? ArrowUpRight : ArrowRight;
    const className = `chapter-cover__action ${isPrimary ? "chapter-cover__action--primary" : ""}`;
    const testId = isPrimary ? "hero-primary-cta" : "hero-secondary-cta";
    const children = <>{item.label.replace(/\s*↗$/, "")}<Icon size={18} aria-hidden="true" /></>;
    return (
      <Magnetic strength={0.12}>
        {item.isExternal && item.href ? (
          <a className={className} href={item.href} target="_blank" rel="noopener noreferrer" data-testid={testId}>{children}</a>
        ) : (
          <Link to={item.to} className={className} data-testid={testId}>{children}</Link>
        )}
      </Magnetic>
    );
  };
  return (
    <header className="chapter-cover" data-testid="page-hero">
      <div className="chapter-cover__page">
        <p className="chapter-cover__kicker">{kicker}</p>
        <h1 className="chapter-cover__title" key={language}><CoverTitle lines={lines} /></h1>
        <CoverArt />
        {lead && <p className="chapter-cover__lead">{lead}</p>}
        {(primaryAction || secondaryAction) && (
          <div className="chapter-cover__actions">
            {renderAction(primaryAction, true)}
            {renderAction(secondaryAction, false)}
          </div>
        )}
        <div className="chapter-cover__folio">
          <span>AetherCore / MMXXVI</span>
          <span>Explore ↓</span>
        </div>
      </div>
    </header>
  );
};
export default PageHero;
