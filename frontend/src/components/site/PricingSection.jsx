import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/motionPreference";
import { Check, Minus, Warning as AlertTriangle, Cpu, HardDrives as Server, Lightning as Zap, Shield } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import { Container, Section, Reveal } from "@/components/site/primitives";
import { MagneticButton, Magnetic } from "@/components/site/interactions";
import { Tiles } from "@/components/ui/tiles";

const NOISE_PATTERN =
  'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.04), transparent 85%)';

/* --------------------------------------------------------------------------
   Editorial pricing — dark ink stage, tangerine accent, numbered plans.
   ------------------------------------------------------------------------ */


const easeExpo = [0.16, 1, 0.3, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 64 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: index * 0.12, ease: easeExpo }
  })
};

/* Numbered editorial plan card with smooth 3D tilt & spotlight tracking */
export const PlanCard = ({ plan, index, isAnnual, lang, labels }) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 280, damping: 22, mass: 0.5 });
  const rotateY = useSpring(tiltY, { stiffness: 280, damping: 22, mass: 0.5 });

  const isCustom = plan.priceMonthly === null;
  const isFree = plan.priceMonthly === 0;
  const price = isAnnual ? plan.priceYearly : plan.priceMonthly;
  const currency = lang === "en" ? "$" : "R$";
  const period = isAnnual ? (lang === "en" ? "yr" : "ano") : (lang === "en" ? "mo" : "mês");
  const rec = plan.recommended;
  const PlanIcon = plan.id === "free" ? Cpu : plan.id === "go" ? Zap : Server;

  const rafRef = useRef(null);
  const pointerRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      tiltX.set(0);
      tiltY.set(0);
      setHovered(false);
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [shouldReduceMotion, tiltX, tiltY]);

  const handleMouseEnter = () => {
    if (!shouldReduceMotion) setHovered(true);
  };

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    pointerRef.current = { x: e.clientX, y: e.clientY };
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!cardRef.current || !pointerRef.current) return;
      // Read layout once per frame, then update MotionValues directly. Pointer
      // movement must not rerender prices, features and every child of the card.
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = pointerRef.current.x - rect.left;
      const y = pointerRef.current.y - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      tiltX.set(Math.max(-6, Math.min(6, ((y - centerY) / centerY) * -6)));
      tiltY.set(Math.max(-6, Math.min(6, ((x - centerX) / centerX) * 6)));
    });
  };

  const handleMouseLeave = () => {
    pointerRef.current = null;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    tiltX.set(0);
    tiltY.set(0);
    setHovered(false);
  };

  const isHovered = !shouldReduceMotion && hovered;

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      variants={shouldReduceMotion ? undefined : cardVariants}
      custom={index}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, margin: "-60px" }}
      animate={shouldReduceMotion ? { rotateX: 0, rotateY: 0, y: 0, scale: 1, opacity: 1 } : {
        y: rec ? (isHovered ? -28 : -16) : (isHovered ? -14 : 0),
        scale: isHovered ? 1.025 : 1,
      }}
      transition={shouldReduceMotion ? { duration: 0 } : {
        type: "spring",
        stiffness: 280,
        damping: 22,
        mass: 0.5,
      }}
      data-plan={plan.id}
      data-testid={`pricing-card-${plan.id}`}
      className={`group/card relative flex flex-col overflow-hidden rounded-[28px] p-8 md:p-10 transition-[border-color,box-shadow,background-color] duration-500 ${
        rec
          ? "border-2 border-[#0038FF] bg-[#17130c] shadow-[0_20px_50px_-15px_rgba(0,56,255,0.35)] hover:shadow-[0_32px_80px_-10px_rgba(0,56,255,0.6)]"
          : "border border-white/12 bg-[#12100a] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_32px_64px_-28px_rgba(0,0,0,0.7)] hover:border-[#0038FF]/60 hover:shadow-[0_28px_65px_-12px_rgba(0,56,255,0.35)]"
      }`}
      style={{
        rotateX,
        rotateY,
        perspective: shouldReduceMotion ? undefined : "1000px",
        transformStyle: shouldReduceMotion ? undefined : "preserve-3d",
        transition: shouldReduceMotion ? "none" : undefined,
      }}
    >
      {/* Grain */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: NOISE_PATTERN }}
      />
      {rec && (
        <div
          aria-hidden="true"
          className={`absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-72 rounded-full bg-[#0038FF]/25 blur-[80px] pointer-events-none ${shouldReduceMotion ? "" : "transition-transform duration-500 group-hover/card:scale-125"}`}
        />
      )}

      {/* Numbering row */}
      <div className="relative z-10 flex items-center justify-between">
        <span className={`font-mono text-xs font-semibold tracking-[0.3em] ${rec ? "text-[#0038FF]" : "text-white/35"}`}>
          //{String(index + 1).padStart(2, "0")}
        </span>
        {rec && (
          <span className={`inline-flex items-center gap-1.5 rounded-full bg-[#0038FF] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-white shadow-[0_8px_20px_-6px_rgba(0,56,255,0.6)] ${shouldReduceMotion ? "" : "transition-transform duration-300 group-hover/card:scale-105"}`}>
            {labels.recommended}
          </span>
        )}
      </div>

      {/* Name */}
      <div className="relative z-10 mt-7 flex items-center gap-3.5">
        <span
          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 ${shouldReduceMotion ? "" : "group-hover/card:scale-110"} ${
            rec
              ? "border-[#0038FF]/60 bg-[#0038FF]/25 text-[#0038FF] shadow-[0_0_20px_rgba(0,56,255,0.4)]"
              : "border-white/12 bg-white/[0.06] text-white/70 group-hover/card:border-[#0038FF]/50 group-hover/card:bg-[#0038FF]/15 group-hover/card:text-[#0038FF]"
          }`}
        >
          <PlanIcon className={`h-5 w-5 ${shouldReduceMotion ? "" : "transition-transform duration-300 group-hover/card:rotate-6"}`} strokeWidth={1.6} />
        </span>
        <h3 className="aether-font-display text-xl md:text-2xl font-bold uppercase tracking-tight text-white transition-colors duration-300 group-hover/card:text-white">
          {plan.name}
        </h3>
      </div>

      <p className="relative z-10 mt-4 min-h-[40px] text-sm leading-relaxed text-white/50">{plan.description}</p>

      {/* Price */}
      <div className="relative z-10 mt-7 flex items-baseline gap-1.5">
        {isCustom ? (
          <div className="flex h-[68px] items-center overflow-hidden">
            <span className="aether-font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
              {plan.id === "free" ? labels.freeLaunch : plan.id === "go" ? labels.earlyAccess : labels.uponRequest}
            </span>
          </div>
        ) : (
          <>
            <span className="text-xl font-medium text-white/40">{currency}</span>
            <div className="flex h-[68px] items-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${plan.id}-${isAnnual}`}
                  initial={shouldReduceMotion ? false : { y: 48, opacity: 0, filter: "blur(5px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={shouldReduceMotion ? undefined : { y: -48, opacity: 0, filter: "blur(5px)" }}
                  transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 30 }}
                  className={`aether-font-display block font-extrabold leading-none tracking-tighter text-white tabular-nums ${
                    String(isFree ? 0 : price).length > 3 ? "text-[42px] md:text-[50px]" : "text-[56px] md:text-[64px]"
                  }`}
                >
                  {isFree ? "0" : price}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="ml-1 text-base font-medium text-white/40">/{period}</span>
          </>
        )}
      </div>

      <div className={`relative z-10 my-7 h-px w-full transition-colors duration-300 ${rec ? "bg-[#0038FF]/40" : "bg-white/10 group-hover/card:bg-white/20"}`} />

      {/* Features */}
      <div className="relative z-10 mb-10 flex flex-1 flex-col gap-3.5">
        <span className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-white/40">
          {plan.users}
        </span>
        {plan.features
          .filter((f) => f.included)
          .slice(0, 7)
          .map((feat, i) => (
            <motion.div
              key={i}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay: 0.25 + i * 0.05, ease: easeExpo }}
              className={`flex items-start gap-3 ${shouldReduceMotion ? "" : "transition-transform duration-300 group-hover/card:translate-x-1"}`}
            >
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#0038FF]/40 bg-[#0038FF]/15 transition-all duration-300 ${shouldReduceMotion ? "" : "group-hover/card:scale-110"} group-hover/card:bg-[#0038FF] group-hover/card:text-white`}>
                <Check className="h-3 w-3 text-[#0038FF] transition-colors duration-300 group-hover/card:text-white" strokeWidth={3} />
              </span>
              <span className="text-[13px] font-medium leading-tight text-white/75 transition-colors duration-300 group-hover/card:text-white">{feat.label}</span>
            </motion.div>
          ))}
      </div>

      {/* CTA */}
      <div className="relative z-10">
        <Magnetic strength={0.18} className="!block w-full">
          <Link
            to="/#cta"
            data-testid={`pricing-cta-${plan.id}`}
            data-cursor="hover"
            className={`block w-full rounded-2xl py-4 text-center text-[14px] font-semibold transition-all duration-300 transform ${shouldReduceMotion ? "" : "hover:-translate-y-0.5"} ${
              rec
                ? "bg-[#0038FF] text-white shadow-[0_18px_44px_-14px_rgba(0,56,255,0.65)] hover:bg-[#08258f] hover:shadow-[0_24px_54px_-10px_rgba(0,56,255,0.85)]"
                : "border border-white/20 bg-white/[0.06] text-white hover:border-[#0038FF] hover:bg-[#0038FF] hover:text-white hover:shadow-[0_18px_44px_-14px_rgba(0,56,255,0.5)]"
            }`}
          >
            {isCustom ? labels.contact : labels.getStarted}
          </Link>
        </Magnetic>
      </div>
    </motion.div>
  );
};

/* Feature comparison matrix with animated check-ins */
const FEATURE_MATRIX = {
  pt: {
    heading: "Como o modelo se sustenta",
    cols: ["Acesso", "Economia", "Valor"],
    rows: [
      { f: "Núcleo local", v: ["Direção gratuita · oferta pendente", "Hardware do usuário", "Adoção"] },
      { f: "Beta público", v: ["Acesso público quando lançado", "Fluxos delimitados", "Aprendizado"] },
      { f: "Equipes", v: ["Módulo em definição", "Licença a definir", "Escala"] },
      { f: "Suporte", v: ["Serviço futuro", "Escopo a definir", "Continuidade"] },
      { f: "IA externa", v: ["Opcional", "Provedor escolhido", "Flexibilidade"] },
    ],
  },
  en: {
    heading: "How the model sustains itself",
    cols: ["Access", "Economics", "Value"],
    rows: [
      { f: "Local core", v: ["Planned free direction · offer pending", "User hardware", "Adoption"] },
      { f: "Public beta", v: ["Open access when released", "Scoped workflows", "Learning"] },
      { f: "Teams", v: ["Module under definition", "License to be defined", "Scale"] },
      { f: "Support", v: ["Future service", "Scope to be defined", "Continuity"] },
      { f: "External AI", v: ["Optional", "Chosen provider", "Flexibility"] },
    ],
  },
};

const MatrixCell = ({ value, delay }) => {
  const shouldReduceMotion = useReducedMotion();
  if (value === true)
    return (
      <motion.span
        initial={shouldReduceMotion ? false : { scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 22, delay }}
        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#0038FF]/35 bg-[#0038FF]/15"
      >
        <Check className="h-3.5 w-3.5 text-[#0038FF]" strokeWidth={3} />
      </motion.span>
    );
  if (value === false)
    return (
      <motion.span
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.4, delay }}
        className="inline-flex h-6 w-6 items-center justify-center"
      >
        <Minus className="h-3.5 w-3.5 text-white/25" strokeWidth={2} />
      </motion.span>
    );
  return (
    <motion.span
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, delay, ease: easeExpo }}
      className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65"
    >
      {value}
    </motion.span>
  );
};

const FeatureMatrix = ({ language }) => {
  const m = FEATURE_MATRIX[language] || FEATURE_MATRIX.pt;
  return (
    <Reveal className="mt-14 md:mt-20">
      <div
        data-testid="pricing-feature-matrix"
        className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02]"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-8">
          <span className="aether-card-label text-white/60">{m.heading}</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-white/30 md:block">
            //MATRIX
          </span>
        </div>
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] border-b border-white/10 bg-white/[0.03] px-6 py-3.5 md:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            {language === "en" ? "Feature" : "Recurso"}
          </span>
          {m.cols.map((c, i) => (
            <span
              key={c}
              className={`text-center font-mono text-[10px] font-semibold uppercase tracking-[0.2em] ${
                i === 1 ? "text-[#0038FF]" : "text-white/55"
              }`}
            >
              {c}
            </span>
          ))}
        </div>
        {m.rows.map((row, r) => (
          <div
            key={row.f}
            className="grid grid-cols-[1.6fr_1fr_1fr_1fr] items-center border-b border-white/[0.06] px-6 py-4 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.03] md:px-8"
          >
            <span className="pr-4 text-[13px] font-medium text-white/70">{row.f}</span>
            {row.v.map((v, c) => (
              <span key={c} className={`flex justify-center ${c === 1 ? "relative" : ""}`}>
                <MatrixCell value={v} delay={r * 0.05 + c * 0.04} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </Reveal>
  );
};

const PricingStage = ({ PRICING, language, labels, text }) => {
  const shouldReduceMotion = useReducedMotion();
  const isAnnual = false;
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "end start"] });
  const auroraY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const auroraOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0.04, 0.16, 0.16, 0.04]);

  // Transform-only stage reveal (the clip-path scrub repainted the whole dark
  // island every frame) and a gradient aurora with no 150px filter blur.
  const stageScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.94, 1, 1, 0.94]);
  const stageRadius = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [48, 24, 24, 48]);

  return (
    <motion.div
      ref={stageRef}
      style={{ scale: shouldReduceMotion ? 1 : stageScale, borderRadius: shouldReduceMotion ? 32 : stageRadius }}
      data-testid="pricing-stage"
      data-anim-scope="pricing-stage"
      className="aether-tile-surface relative overflow-hidden bg-[#0038FF] text-white origin-center"
    >
      <Tiles tileSize="lg" />
      {/* The soft moving light sits behind the reading content. */}
      <motion.div
        aria-hidden="true"
        style={{ y: shouldReduceMotion ? 0 : auroraY, opacity: shouldReduceMotion ? 0.12 : auroraOpacity }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,56,255,0.55),rgba(204,255,0,0.16)_35%,rgba(204,255,0,0.04)_58%,transparent_72%)]" />
      </motion.div>

      {/* Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: NOISE_PATTERN }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, margin: "-100px" }}
          variants={shouldReduceMotion ? undefined : { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="flex flex-col items-center gap-6 text-center"
        >
          <motion.span
            variants={shouldReduceMotion ? undefined : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeExpo } } }}
            className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.3em] text-white/50 md:text-xs"
          >
            <span className="mr-2 text-[#0038FF]">//</span>
            {PRICING.kicker}
          </motion.span>
          <motion.h2
            variants={shouldReduceMotion ? undefined : { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeExpo } } }}
            className="aether-font-display max-w-4xl text-4xl font-extrabold uppercase leading-[0.98] text-white sm:text-5xl md:text-6xl"
          >
            {Array.isArray(PRICING.title) ? PRICING.title.join(" ") : PRICING.title}
          </motion.h2>
          <motion.p
            variants={shouldReduceMotion ? undefined : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeExpo } } }}
            className="max-w-2xl text-base leading-relaxed text-white/55 md:text-lg"
          >
            {PRICING.lead}
          </motion.p>
          <p className="mt-4 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
            {language === "en" ? "Product direction · no plan is available today" : "Direção de produto · nenhum plano está disponível hoje"}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:mt-24 md:grid-cols-3 lg:gap-8">
          {PRICING.plans.slice(0, 3).map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} isAnnual={isAnnual} lang={language} labels={labels} />
          ))}
        </div>

        {/* Commercial status */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.8, ease: easeExpo, delay: 0.2 }}
          className="mt-12 mx-auto max-w-3xl rounded-2xl border border-[#0038FF]/20 bg-[#0038FF]/[0.02] p-6 text-center"
        >
          <div className="flex flex-col items-center gap-3 md:flex-row md:text-left md:items-start">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0038FF]/10 text-[#0038FF]">
              <Shield className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <h4 className="font-sans text-sm font-semibold tracking-wide text-white">
                {language === "pt" ? "Estado comercial" : "Commercial status"}
              </h4>
              <p className="text-xs leading-relaxed text-white/60">
                {language === "pt"
                  ? "Nossa direção é oferecer um núcleo gratuito ao público e a organizações. Essa oferta e os módulos de escala, implantação, suporte e governança ainda não estão disponíveis; escopo e custos precisam ser definidos; o código próprio será aberto sob Apache-2.0, com o repositório ainda privado em revisão."
                  : "Our direction is to offer a free core to the public and organizations. That offer and the scale, deployment, support, and governance modules are not available yet; scope and costs remain to be defined; our own code will be opened under Apache-2.0, with the repository still private under review."}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Comparison matrix */}
        <FeatureMatrix language={language} />

        {/* Footer note */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.8, ease: easeExpo }}
          className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-white/45"
        >
          {text.footerNote}
        </motion.p>
      </div>
    </motion.div>
  );
};

/* --------------------------------------------------------------------------
   Below the dark stage: Aether Scale + hardware requirements (light canvas,
   unified aether-card system).
   ------------------------------------------------------------------------ */

const SpecCard = ({ icon: Icon, title, sub, rows, foot, badge, overlay }) => (
  <article className="aether-card relative flex h-full flex-col justify-between p-7" data-cursor="hover">
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <span className="aether-card-icon">
          <Icon className="h-6 w-6" strokeWidth={1.6} />
        </span>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="aether-font-display text-sm font-bold uppercase tracking-tight text-[#211d18]">{title}</h4>
            {badge && (
              <span className="inline-flex items-center rounded-full bg-[#0038FF]/10 border border-[#0038FF]/25 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-[#0038FF]">
                {badge}
              </span>
            )}
          </div>
          <span className="font-mono text-[10px] text-[#211d18]/45">{sub}</span>
        </div>
      </div>

      <div className="space-y-3 pt-1">
        {rows.map(([k, v], i) => (
          <div key={i} className="grid grid-cols-3 gap-2 border-b border-[#211d18]/[0.07] py-1.5 last:border-b-0">
            <span className="font-mono text-[10px] text-[#211d18]/45">{k}</span>
            <span className="col-span-2 text-xs font-medium text-[#211d18]/80">{v}</span>
          </div>
        ))}
      </div>
    </div>
    <p className="mt-6 border-t border-[#211d18]/[0.07] pt-4 text-xs italic text-[#211d18]/50">{foot}</p>
    {overlay}
  </article>
);

const PricingSection = () => {
  const { t, language } = useTranslation();
  const PRICING = t.PRICING;

  const TEXTS = {
    pt: {
      monthly: "Mensal",
      scaleKicker: "Conceito · infraestrutura dedicada",
      scaleTitle: "Aether Scale",
      scaleDesc:
        "Possível projeto futuro para organizações. Não há oferta, configuração, implementação ou preço validados.",
      scaleSubtitle: "Conceito em definição",
      techKicker: "Especificações Técnicas & Engenharia",
      techTitle: "Requisitos de Servidor & Infraestrutura Local",
      techDesc:
        "Modelos e tarefas têm requisitos diferentes. Os valores abaixo são referências ilustrativas, não requisitos validados; faça benchmark no hardware e no modelo escolhidos antes de uso produtivo.",
      workstationTitle: "Estação de Trabalho Local",
      workstationSub: "Uso Individual / Estação de Trabalho",
      processor: "PROCESSADOR",
      graphics: "PLACA DE VÍDEO",
      ram: "MEMÓRIA RAM",
      disk: "DISCO SSD",
      workstationFoot:
        "Referência ilustrativa para experimentação local; não é garantia de desempenho ou compatibilidade.",
      serverTitle: "Servidor Dedicado Padrão",
      serverSub: "Ambiente de Produção Local",
      diskNetwork: "DISCO & REDE",
      serverFoot:
        "Faça testes de capacidade e coexistência antes de qualquer implantação compartilhada ou produtiva.",
      nodeTitle: "Conceito AetherNode",
      nodeSub: "Hipótese futura · não disponível",
      nodeConcept: "CONCEPÇÃO",
      nodeSystem: "SISTEMA",
      nodeEngineering: "ENGENHARIA",
      nodeAdvantage: "VANTAGEM",
      nodeConceptVal:
        "Hipótese de infraestrutura modular para processamento local em ambientes organizacionais; sem configuração validada",
      nodeSystemVal:
        "Um sistema operacional dedicado é apenas uma hipótese, ainda sem protótipo nem medição de eficiência",
      nodeEngineeringVal:
        "Formato físico e componentes ainda não definidos; nenhum protótipo foi validado",
      nodeAdvantageVal:
        "Isolamento e proteção operacional não foram demonstrados e exigiriam arquitetura e testes próprios",
      nodeFoot:
        "Conceito exploratório: nenhum hardware AetherNode ou AetherOS está atualmente disponível, testado ou validado.",
      underConstruction: "Em Construção",
      comingSoon: "Brevemente",
      warningTitle: "Teste de desempenho e coexistência",
      warningDesc:
        "Inferência local consome recursos do dispositivo e o impacto depende do modelo, da tarefa e da carga. Faça benchmark no ambiente escolhido antes de compartilhar infraestrutura ou usar em produção.",
      footerNote:
        "Nossa direção é disponibilizar um núcleo gratuito para o público e organizações. Nenhum plano está disponível hoje; módulos e serviços para organizações dependem de implementação e validação de custos; o código próprio será aberto sob Apache-2.0, com o repositório ainda privado em revisão.",
    },
    en: {
      monthly: "Monthly",
      scaleKicker: "Concept · dedicated infrastructure",
      scaleTitle: "Aether Scale",
      scaleDesc:
        "A possible future project for organizations. No offer, configuration, implementation, or price is validated.",
      scaleSubtitle: "Concept under definition",
      techKicker: "Technical Specifications & Engineering",
      techTitle: "Server & Local Infrastructure Requirements",
      techDesc:
        "Models and tasks have different requirements. Values below are illustrative references, not validated requirements; benchmark your selected hardware and model before production use.",
      workstationTitle: "Local Workstation",
      workstationSub: "Individual Use / Workstation",
      processor: "PROCESSOR",
      graphics: "GRAPHICS CARD",
      ram: "SYSTEM RAM",
      disk: "SSD STORAGE",
      workstationFoot:
        "Illustrative reference for local experimentation; not a performance or compatibility guarantee.",
      serverTitle: "Standard Dedicated Server",
      serverSub: "Local Production Environment",
      diskNetwork: "DISK & NETWORK",
      serverFoot:
        "Test capacity and coexistence before any shared or production deployment.",
      nodeTitle: "AetherNode concept",
      nodeSub: "Future hypothesis · not available",
      nodeConcept: "CONCEPT",
      nodeSystem: "SYSTEM",
      nodeEngineering: "ENGINEERING",
      nodeAdvantage: "ADVANTAGE",
      nodeConceptVal:
        "A modular infrastructure hypothesis for local processing in organizations; no configuration has been validated",
      nodeSystemVal:
        "A dedicated operating system is only a hypothesis; no prototype or efficiency measurement exists",
      nodeEngineeringVal:
        "Physical form and components are not defined; no prototype has been validated",
      nodeAdvantageVal:
        "Isolation and operational protection have not been demonstrated and would require their own design and tests",
      nodeFoot:
        "Exploratory concept: no AetherNode hardware or AetherOS is currently available, tested, or validated.",
      underConstruction: "Under Construction",
      comingSoon: "Coming Soon",
      warningTitle: "Performance and coexistence testing",
      warningDesc:
        "Local inference uses device resources; impact depends on model, task, and workload. Benchmark the selected environment before sharing infrastructure or using it in production.",
      footerNote:
        "Our direction is to make a free core available to the public and organizations. No plan is available today; organizational modules and services depend on implementation and cost validation; our own code will be opened under Apache-2.0, with the repository still private under review.",
    },
  };

  const text = TEXTS[language] || TEXTS.pt;
  const labels = {
    recommended: language === "en" ? "Recommended" : "Recomendado",
    getStarted: PRICING.buttonLabel,
    contact: PRICING.contactLabel,
    uponRequest: language === "en" ? "Under definition" : "Em definição",
    freeLaunch: language === "en" ? "Planned free core" : "Núcleo gratuito planejado",
    earlyAccess: language === "en" ? "Under definition" : "Em definição",
  };

  const cautionOverlay = (
    <div className="pointer-events-none absolute inset-0 z-20 flex select-none items-center justify-center overflow-hidden rounded-[24px] bg-black/60 backdrop-blur-[2px]">
      <div
        className="absolute z-10 flex h-10 w-[150%] -rotate-12 transform items-center justify-around border-y-2 border-black font-sans text-[10px] font-black tracking-[0.2em] shadow-[0_0_30px_rgba(0,0,0,0.8)] md:h-12 md:text-xs md:tracking-[0.3em]"
        style={{ backgroundImage: "repeating-linear-gradient(-45deg, #facc15, #facc15 24px, #000 24px, #000 48px)" }}
      >
        <span className="whitespace-nowrap rounded border border-yellow-400/20 bg-black px-3 py-1 uppercase text-yellow-400 shadow-xl md:px-4 md:py-1.5">{text.underConstruction}</span>
        <span className="whitespace-nowrap rounded border border-yellow-400/20 bg-black px-3 py-1 uppercase text-yellow-400 shadow-xl md:px-4 md:py-1.5">{text.underConstruction}</span>
      </div>
      <div
        className="absolute flex h-10 w-[150%] rotate-12 transform items-center justify-around border-y-2 border-black font-sans text-[10px] font-black tracking-[0.2em] shadow-[0_0_30px_rgba(0,0,0,0.8)] md:h-12 md:text-xs md:tracking-[0.3em]"
        style={{ backgroundImage: "repeating-linear-gradient(45deg, #facc15, #facc15 24px, #000 24px, #000 48px)" }}
      >
        <span className="whitespace-nowrap rounded border border-yellow-400/20 bg-black px-3 py-1 uppercase text-yellow-400 shadow-xl md:px-4 md:py-1.5">{language === "en" ? "Concept" : "Conceito"}</span>
        <span className="whitespace-nowrap rounded border border-yellow-400/20 bg-black px-3 py-1 uppercase text-yellow-400 shadow-xl md:px-4 md:py-1.5">{text.comingSoon}</span>
      </div>
    </div>
  );

  return (
    <div id="pricing" data-testid="pricing-section">
      {/* ============ DARK STAGE ============ */}
      <PricingStage PRICING={PRICING} language={language} labels={labels} text={text} />

      {/* ============ BELOW: Aether Scale + Hardware (light canvas) ============ */}
      <Section className="liquid-divider" id="pricing-extras">
        <Container>
          {/* Aether Scale banner */}
          <Reveal>
            <div className="aether-card relative overflow-hidden p-8 md:p-12" data-cursor="hover">
              <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,56,255,0.08),transparent_60%)] blur-[50px]" />

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-4 text-left">
                  <span className="aether-card-label text-[#211d18]/55">{text.scaleKicker}</span>
                  <h3 className="aether-font-display text-2xl font-bold uppercase tracking-tight text-[#211d18] md:text-3xl">
                    {text.scaleTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#211d18]/60 md:text-base">{text.scaleDesc}</p>

                  <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[#211d18]/[0.08] pt-6 md:grid-cols-3">
                    {PRICING.plans[3].features.map((f, index) => (
                      <li key={index} className="flex items-center gap-2 text-xs text-[#211d18]/55 md:text-sm">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0038FF]" />
                        {f.label}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 flex-col items-start justify-center gap-3 lg:items-end">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#211d18]/45">{text.scaleSubtitle}</span>
                  <MagneticButton to="/#cta" variant="orange" className="rounded-full px-8 py-3.5 text-sm" data-testid="scale-cta">
                    {PRICING.contactLabel}
                  </MagneticButton>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Hardware requirements */}
          <Reveal className="mt-8 md:mt-10">
            <div className="relative overflow-hidden rounded-[28px] border border-[#211d18]/10 bg-[var(--card)]/60 p-8 text-left md:p-12">
              <div className="relative z-10 space-y-10">
                <div className="max-w-4xl space-y-4">
                  <span className="aether-card-label text-[#211d18]/55">{text.techKicker}</span>
                  <h3 className="aether-font-display text-xl font-bold uppercase tracking-tight text-[#211d18] md:text-2xl">
                    {text.techTitle}
                  </h3>
                  <p className="max-w-4xl text-sm leading-relaxed text-[#211d18]/60">{text.techDesc}</p>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-[#211d18]/[0.08] pt-10 md:grid-cols-2 lg:grid-cols-3">
                  <SpecCard
                    icon={Cpu}
                    title={text.workstationTitle}
                    sub={text.workstationSub}
                    rows={[
                      [text.processor, "Intel Core i7/i9, AMD Ryzen 7/9 or Apple Silicon (M2/M3/M4 Pro/Max)"],
                      [text.graphics, "NVIDIA RTX 3060 / 4060 (mín. 12GB VRAM) ou memória unificada de alta largura de banda"],
                      [text.ram, "16 GB a 32 GB de RAM de alta velocidade"],
                      [text.disk, "SSD NVMe rápido com no mínimo 50GB livres para downloads dos modelos"],
                    ]}
                    foot={text.workstationFoot}
                  />
                  <SpecCard
                    icon={Server}
                    title={text.serverTitle}
                    sub={text.serverSub}
                    rows={[
                      [text.processor, "Intel Xeon Scalable (3ª Geração+) ou AMD EPYC (7003+ @ 16+ Núcleos)"],
                      [text.graphics, "NVIDIA RTX 4090, A10G ou L40S (24GB VRAM dedicada)"],
                      [text.ram, "64 GB a 128 GB ECC RAM DDR4 / DDR5 corporativa"],
                      [text.diskNetwork, "SSD NVMe Enterprise PCIe Gen4 + Link Ethernet Gigabit de 10 GbE"],
                    ]}
                    foot={text.serverFoot}
                  />
                  <SpecCard
                    icon={Zap}
                    title={text.nodeTitle}
                    sub={text.nodeSub}
                    badge={language === "en" ? "CONCEPT" : "CONCEITO"}
                    rows={[
                      [text.nodeConcept, text.nodeConceptVal],
                      [text.nodeSystem, text.nodeSystemVal],
                      [text.nodeEngineering, text.nodeEngineeringVal],
                      [text.nodeAdvantage, text.nodeAdvantageVal],
                    ]}
                    foot={text.nodeFoot}
                    overlay={cautionOverlay}
                  />
                </div>

                {/* Warning alert */}
                <div className="aether-card flex flex-col gap-4 !rounded-2xl border-amber-600/25 p-6 sm:flex-row">
                  <span className="aether-card-icon !h-11 !w-11 !rounded-xl !border-amber-600/30 !bg-amber-600/10 !text-amber-700 shrink-0">
                    <AlertTriangle className="h-5 w-5" />
                  </span>
                  <div className="space-y-1.5 text-left">
                    <h5 className="text-sm font-semibold tracking-wide text-amber-800">{text.warningTitle}</h5>
                    <p className="text-xs leading-relaxed text-[#211d18]/60">{text.warningDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </div>
  );
};

export default PricingSection;
