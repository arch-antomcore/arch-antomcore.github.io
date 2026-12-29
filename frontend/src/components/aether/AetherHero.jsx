import React from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, SquaresFour } from "@phosphor-icons/react";
import { useTranslation } from "@/hooks/useTranslation";
import Aster from "./Aster";
import "./aether-hero.css";

export const Spark = () => (
  <svg aria-hidden="true" className="ac-spark" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="5">
    {[0, 30, 60, 90, 120, 150].map(angle => <path key={angle} transform={`rotate(${angle} 20 20)`} d="M20 0v40"/>)}
  </svg>
);

const AetherHero = ({ openGallery }) => {
  const { t, language } = useTranslation();
  const isPt = language === "pt";
  const { headline, sub, eyebrow, eyebrowRight } = t.HOME.aether;

  return (
    <section className="ac-cover" data-testid="aethercore-hero">
      <div className="ac-cover-layout">
        <div className="ac-cover-copy">
          <p className="ac-eyebrow" data-testid="aether-eyebrow"><Spark />{eyebrow}</p>
          <h1 className="ac-title" data-testid="aether-kinetic-headline" key={language}>
            <span>{headline.l1}{" "}</span>
            <span>{headline.l2}{" "}</span>
            <span><em>{headline.accent}
              <svg className="ac-flourish" aria-hidden="true" viewBox="0 0 260 36" fill="none" preserveAspectRatio="none">
                <path d="M6 25Q98 -1 236 10 Q263 12 242 15 Q150 20 99 31" pathLength="1" strokeWidth="6" stroke="currentColor" strokeLinecap="round" />
              </svg>
            </em></span>
          </h1>
          <p className="ac-intro" data-testid="aether-subheadline">{sub}</p>
          <div className="ac-hero-actions" data-testid="aether-cta-group">
            <Link className="ac-button" to="/produto" data-testid="aether-primary-cta">
              {isPt ? "Explorar produto" : "Explore product"}<ArrowUpRight size={20} weight="bold" />
            </Link>
            <button className="ac-secondary" type="button" onClick={(e) => openGallery(0, e.currentTarget)}>
              <SquaresFour size={21} weight="regular" />{isPt ? "Ver interface" : "View interface"}
            </button>
          </div>
        </div>
        <Aster isPt={isPt} />
      </div>
      <div className="ac-base">
        <Link to="/#what-is-aether"><ArrowDown size={17} />{isPt ? "Role para explorar" : "Scroll to explore"}</Link>
        <Link to="/validacao"><i aria-hidden="true" />{eyebrowRight}</Link>
      </div>
    </section>
  );
};

export default AetherHero;
