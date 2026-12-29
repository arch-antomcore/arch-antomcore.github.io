import React, { useRef, useEffect, useState, useId } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useTranslation } from "@/hooks/useTranslation";
import { useInView } from "framer-motion";
import { MEDIA } from "@/components/aether/GlassMedia";
import "./Footer.css";
import { useReducedMotion } from "../../lib/motionPreference";

const LINKEDIN_URL = "https://www.linkedin.com/in/matheus-peres-da-silva/";

/* Video backdrop — lazy: only plays while the section is on screen */
export const AnimatedVideoBackdrop = () => {
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return undefined;
    let nearby = !("IntersectionObserver" in window);
    const syncPlayback = () => {
      if (nearby && !document.hidden && !shouldReduceMotion) {
        if (el.paused) el.play()?.catch(() => {});
      } else {
        el.pause();
      }
    };
    const io = "IntersectionObserver" in window ? new IntersectionObserver(
      ([entry]) => {
        nearby = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: "120px 0px" }
    ) : null;
    io?.observe(el);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      el.pause();
    };
  }, [shouldReduceMotion]);

  return (
    <video
      ref={videoRef}
      muted
      loop={!shouldReduceMotion}
      playsInline
      preload="none"
      poster={MEDIA.networkVideo.poster}
      onCanPlay={() => setReady(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000  ${
        ready ? "opacity-30" : "opacity-20"
      }`}
      aria-hidden="true"
      data-testid="cta-video-bg"
    >
      <source src={MEDIA.networkVideo.src} type="video/mp4" />
    </video>
  );
};

// An eight-armed visitor peeks out of a folded paper envelope.
const Letter = () => {
  const arms = useId();
  return (
    <svg className="ac-letter" viewBox="0 0 500 440" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <path id={arms} d="M-111 1Q-15 -6 111 0M-82 -81Q-3 2 80 82M-2 -112Q0 -7 0 112M-79 81Q-3 3 79 -80" />
      </defs>
      <g className="ac-letter-stars" stroke="var(--paper)">
        <path d="M83 65q4 24 23 28Q85 96 82 117Q78 96 59 94Q79 90 83 65Z" />
        <path d="M406 166q5 20 21 23q-20 4-22 24q-4-20-22-24q20-4 23-23Z" />
        <path d="M455 121v25m-13-13h26M42 283v22m-11-10h22" />
      </g>
      <g transform="rotate(9 244 240)">
        <path fill="var(--paper-deep)" d="M86 214L219 86Q239 65 262 84L406 213L397 372L97 367Z" />
        <g className="ac-letter-friend">
          <g transform="translate(238 179) rotate(-24)">
            <use href={`#${arms}`} strokeWidth="75" />
            <use href={`#${arms}`} stroke="var(--aether-lime)" strokeWidth="65" />
          </g>
          <g transform="translate(232 159) rotate(-13)">
            <g className="ac-letter-eyes">
              {[-23, 23].map((x) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <ellipse rx="22" ry="36" strokeWidth="4" fill="var(--card)" />
                  <ellipse cx="-6" cy="4" rx="13" ry="22" fill="var(--ink)" stroke="none" />
                  <circle cx="-9" cy="-8" r="4" fill="var(--card)" stroke="none" />
                </g>
              ))}
            </g>
          </g>
        </g>
        <g fill="var(--card)">
          <path d="M86 214Q89 303 85 385Q85 395 98 395L395 396Q408 396 408 383Q405 311 406 213L257 307Q246 314 235 307Z" />
          <path d="M90 390L211 293M403 391L281 292" />
        </g>
        <g transform="translate(245 312) rotate(-16)">
          <circle r="33" fill="var(--aether-blue)" strokeWidth="4" />
          <path d="M0 -19V19M-19 0H19M-13 -13L13 13M-13 13L13 -13" stroke="var(--paper)" strokeWidth="9" />
        </g>
      </g>
      <path className="ac-letter-lines" d="M124 168q-26-12-42-13m35 37q-23-7-42-6m303-88q23-23 30-38m-50 12q13-23 14-40" stroke="var(--aether-lime)" strokeWidth="6" />
    </svg>
  );
};

const CtaSection = () => {
  const { t, language } = useTranslation();
  const isPt = language === "pt";
  const section = useRef(null);
  const visible = useInView(section);

  return (
    <section ref={section} id="cta" className="ac-contact" data-testid="cta-section" data-visible={visible}>
      <div className="ac-contact-layout">
        <div>
          <p className="ac-contact-label">{t.BRAND.version}</p>
          <h2>
            {isPt ? "Vamos" : "Let’s"}{" "}
            <em>{isPt ? "conversar?" : "talk."}</em>
          </h2>
          <p className="ac-contact-copy" data-testid="cta-notice">
            {isPt
              ? "Que tarefa você gostaria de testar no AetherCore? Escreva pra equipe ou fale direto com o Matheus, nosso fundador."
              : "What would you like to try in AetherCore? Email the team or talk directly to Matheus, our founder."}
          </p>
          <div className="ac-contact-links" data-testid="cta-details-panel">
            <a href="mailto:business@exvorn.tech" className="ac-contact-email" data-testid="cta-email-button">
              business@exvorn.tech <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="ac-contact-profile" data-testid="cta-linkedin-button">
              <img src="/founder.jpg" alt="" loading="lazy" width="34" height="34" />
              {isPt ? "Matheus no LinkedIn" : "Matheus on LinkedIn"}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <Letter />
      </div>
    </section>
  );
};

export default CtaSection;
