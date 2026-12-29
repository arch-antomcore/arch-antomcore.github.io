import React, { useRef, useState, useEffect } from "react";
import { CaretLeft, CaretRight, Broadcast, Cpu, Code, Sparkle, ShieldCheck } from "@phosphor-icons/react";
import { useTranslation } from "../../hooks/useTranslation";
import { useReducedMotion } from "../../lib/motionPreference";
import "./BlogEventCarousel.css";

export const getNextCarouselIndex = (currentIndex, direction, cardCount) => {
  if (!cardCount) return 0;

  const nextIndex = direction === "left" ? currentIndex - 1 : currentIndex + 1;
  return Math.min(cardCount - 1, Math.max(0, nextIndex));
};

const NAVIGATION_TIMEOUT = 1200;

export const BlogEventCarousel = () => {
  const { language } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isPt = language === "pt";
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigationTimerRef = useRef(null);
  const navigationFrameRef = useRef(null);
  const navigationScrollLeftRef = useRef(0);

  const CAROUSEL_CARDS = [
    {
      id: "runtime-status", icon: Cpu,
      phase: isPt ? "01 · ARQUITETURA" : "01 · ARCHITECTURE",
      title: isPt ? "Runtime em Rust" : "Rust runtime",
      subtitle: isPt ? "Núcleo do agente" : "The agent core",
      description: isPt
        ? "O runtime organiza tarefas, ferramentas e eventos de execução em uma base de engenharia voltada a fluxos com arquivos."
        : "The runtime coordinates tasks, tools, and execution events in an engineering foundation for file-based workflows.",
      metrics: isPt ? ["Rust", "Ferramentas", "Eventos"] : ["Rust", "Tools", "Events"],
      status: isPt ? "EM EVOLUÇÃO" : "EVOLVING",
    },
    {
      id: "model-status", icon: Broadcast,
      phase: isPt ? "02 · MODELOS" : "02 · MODELS",
      title: isPt ? "Modelo é uma escolha" : "Model choice",
      subtitle: isPt ? "Local ou conectado" : "Local or connected",
      description: isPt
        ? "Configure modelos locais para inferência no dispositivo ou conecte um provedor externo quando a tarefa pedir."
        : "Configure local models for on-device inference or connect an external provider when the task calls for one.",
      metrics: isPt ? ["Ollama", "Provedores", "Configuração"] : ["Ollama", "Providers", "Configuration"],
      status: isPt ? "CONFIGURÁVEL" : "CONFIGURABLE",
    },
    {
      id: "workspace-status", icon: ShieldCheck,
      phase: isPt ? "03 · CONTEXTO" : "03 · CONTEXT",
      title: isPt ? "Workspace definido" : "Defined workspace",
      subtitle: isPt ? "Arquivos no escopo" : "Files in scope",
      description: isPt
        ? "Selecione os arquivos relevantes para a tarefa e mantenha contexto, plano e resultado no mesmo fluxo."
        : "Select files relevant to the task and keep context, plan, and output in one workflow.",
      metrics: isPt ? ["Arquivos", "Escopo", "Revisão"] : ["Files", "Scope", "Review"],
      status: isPt ? "DEFINIDO PELO USUÁRIO" : "USER DEFINED",
    },
    {
      id: "integration-status", icon: Sparkle,
      phase: isPt ? "04 · AÇÕES" : "04 · ACTIONS",
      title: isPt ? "Ferramentas com revisão" : "Tools with review",
      subtitle: isPt ? "Da intenção ao resultado" : "From intent to output",
      description: isPt
        ? "O agente combina ferramentas e etapas de aprovação para que ações cobertas pelo fluxo possam ser revisadas."
        : "The agent combines tools and approval steps so covered actions can be reviewed within the workflow.",
      metrics: isPt ? ["Plano", "Ferramentas", "Aprovação"] : ["Plan", "Tools", "Approval"],
      status: isPt ? "CONTROLE NO FLUXO" : "WORKFLOW CONTROL",
    },
    {
      id: "release-status", icon: Code,
      phase: isPt ? "05 · BETA" : "05 · BETA",
      title: isPt ? "Beta público" : "Public beta",
      subtitle: isPt ? "Construa conosco" : "Build with us",
      description: isPt
        ? "Estamos preparando a distribuição pública do beta e fluxos mensuráveis para trabalho com arquivos."
        : "We are preparing public beta distribution and measurable test workflows for file-based work.",
      metrics: isPt ? ["Beta", "Acesso público quando lançado", "Contato direto"] : ["Beta", "Open access when released", "Direct contact"],
      status: isPt ? "EM PREPARAÇÃO" : "IN PREPARATION",
    },
  ];

  // The ref is the source of truth while a smooth scroll is running. React state
  // can lag behind several rapid clicks, while the ref is updated synchronously.
  const targetIndexRef = useRef(0);
  const navigationTargetRef = useRef(null);
  const settledIndexRef = useRef(null);

  const cancelNavigation = () => {
    if (navigationTimerRef.current) {
      window.clearTimeout(navigationTimerRef.current);
      navigationTimerRef.current = null;
    }
    if (navigationFrameRef.current) {
      window.cancelAnimationFrame(navigationFrameRef.current);
      navigationFrameRef.current = null;
    }
    navigationTargetRef.current = null;
  };

  const getCards = (container) =>
    Array.from(container.querySelectorAll(".event-carousel-card"));

  const getCardScrollLeft = (container, card) => {
    const styles = window.getComputedStyle(container);
    const paddingLeft = parseFloat(styles.paddingLeft) || 0;
    const borderLeft = container.clientLeft || 0;
    const maxScrollLeft = Math.max(0, container.scrollWidth - container.clientWidth);
    const target = card.offsetLeft - paddingLeft - borderLeft;
    return Math.min(maxScrollLeft, Math.max(0, target));
  };

  const finishNavigation = (idx) => {
    cancelNavigation();
    targetIndexRef.current = idx;
    // Multiple cards can share the track's maximum scrollLeft. Preserve the
    // requested card until a new user gesture starts instead of falling back
    // to an earlier card based only on physical position.
    settledIndexRef.current = idx;
    setActiveIndex(idx);
    checkScroll();
  };

  const waitForNavigation = (container, idx, targetScrollLeft) => {
    navigationScrollLeftRef.current = targetScrollLeft;
    // Native scroll events report actual movement. One initial check covers a
    // target that already shares scrollLeft; a timeout covers interrupted or
    // unsupported smooth scrolling without polling layout every frame.
    const settle = () => {
      navigationFrameRef.current = null;
      if (navigationTargetRef.current !== idx) return;
      const reachedTarget = Math.abs(container.scrollLeft - targetScrollLeft) <= 1;
      if (reachedTarget) finishNavigation(idx);
    };

    navigationFrameRef.current = window.requestAnimationFrame(settle);
    navigationTimerRef.current = window.setTimeout(() => finishNavigation(idx), NAVIGATION_TIMEOUT + 100);
  };

  const checkScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    const children = getCards(container);
    const atScrollEnd = Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 5;

    setCanScrollLeft(scrollLeft > 5);
    setCanScrollRight(!atScrollEnd || targetIndexRef.current < children.length - 1);

    // During a programmatic scroll the requested card remains selected. The
    // settle loop below confirms the final position before releasing this lock.
    if (navigationTargetRef.current !== null) {
      if (Math.abs(scrollLeft - navigationScrollLeftRef.current) <= 1) finishNavigation(navigationTargetRef.current);
      return;
    }

    if (children.length === 0) return;

    const settledIndex = settledIndexRef.current;
    if (settledIndex !== null && children[settledIndex]) {
      const settledScrollLeft = getCardScrollLeft(container, children[settledIndex]);
      if (Math.abs(scrollLeft - settledScrollLeft) <= 1) {
        targetIndexRef.current = settledIndex;
        setActiveIndex((current) => (current === settledIndex ? current : settledIndex));
        return;
      }
      settledIndexRef.current = null;
    }

    const containerPaddingLeft = parseFloat(window.getComputedStyle(container).paddingLeft) || 0;
    let closestIdx = 0;
    let minDistance = Infinity;

    children.forEach((child, idx) => {
      const childLeft = child.offsetLeft - containerPaddingLeft;
      const distance = Math.abs(childLeft - scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    if (targetIndexRef.current !== closestIdx) targetIndexRef.current = closestIdx;
    setActiveIndex((current) => (current === closestIdx ? current : closestIdx));
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      let scrollFrame = null;
      const scheduleCheck = () => {
        if (scrollFrame !== null) return;
        scrollFrame = window.requestAnimationFrame(() => {
          scrollFrame = null;
          checkScroll();
        });
      };
      el.addEventListener("scroll", scheduleCheck, { passive: true });
      scheduleCheck();
      const cancelFromUserScroll = () => {
        if (navigationTargetRef.current === null && settledIndexRef.current === null) return;
        cancelNavigation();
        settledIndexRef.current = null;
        checkScroll();
      };

      el.addEventListener("pointerdown", cancelFromUserScroll, { passive: true });
      el.addEventListener("touchstart", cancelFromUserScroll, { passive: true });
      el.addEventListener("wheel", cancelFromUserScroll, { passive: true });
      window.addEventListener("resize", scheduleCheck);
      return () => {
        if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
        el.removeEventListener("scroll", scheduleCheck);
        el.removeEventListener("pointerdown", cancelFromUserScroll);
        el.removeEventListener("touchstart", cancelFromUserScroll);
        el.removeEventListener("wheel", cancelFromUserScroll);
        window.removeEventListener("resize", scheduleCheck);
        cancelNavigation();
      };
    }
    // The listener must be rebound when the translated card layout changes;
    // `checkScroll` is intentionally kept from the current render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPt]);

  const scrollToIndex = (idx) => {
    const container = scrollRef.current;
    if (!container) return;
    const cards = getCards(container);
    if (!cards[idx]) return;

    cancelNavigation();
    targetIndexRef.current = idx;
    setActiveIndex(idx);
    navigationTargetRef.current = idx;

    const targetScrollLeft = getCardScrollLeft(container, cards[idx]);

    if (shouldReduceMotion) {
      const previousScrollBehavior = container.style.scrollBehavior;
      container.style.scrollBehavior = "auto";
      container.scrollLeft = targetScrollLeft;
      container.style.scrollBehavior = previousScrollBehavior;
      finishNavigation(idx);
      return;
    }

    container.scrollTo({
      left: targetScrollLeft,
      behavior: "smooth",
    });

    waitForNavigation(container, idx, targetScrollLeft);
  };

  useEffect(() => {
    if (!shouldReduceMotion) return;
    const container = scrollRef.current;
    if (!container || navigationTargetRef.current === null) return;
    const targetIndex = navigationTargetRef.current;
    const card = getCards(container)[targetIndex];
    if (!card) return;

    cancelNavigation();
    const previousScrollBehavior = container.style.scrollBehavior;
    container.style.scrollBehavior = "auto";
    container.scrollLeft = getCardScrollLeft(container, card);
    container.style.scrollBehavior = previousScrollBehavior;
    finishNavigation(targetIndex);
    // These helpers are render-local and this effect only needs to run when
    // the system preference changes to reduced motion.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldReduceMotion]);

  const scrollTo = (direction) => {
    const nextIdx = getNextCarouselIndex(
      targetIndexRef.current,
      direction,
      CAROUSEL_CARDS.length,
    );
    scrollToIndex(nextIdx);
  };

  return (
    <section
      className="ac-layers"
      aria-label={isPt ? "O AetherCore em cinco camadas" : "AetherCore in five layers"}
      aria-roledescription={isPt ? "carrossel" : "carousel"}
    >
      <div className="ac-layers-inner">
        <div className="ac-layers-heading">
          <div>
            <p className="ac-layers-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4.5" aria-hidden="true">
                <path d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17" />
              </svg>
              {isPt ? "O AETHERCORE EM CINCO CAMADAS" : "AETHERCORE IN FIVE LAYERS"}
            </p>
            <h2>
              {isPt ? "Da arquitetura" : "From architecture"}{" "}
              <em>{isPt ? "ao uso." : "to use."}</em>
            </h2>
            <p className="ac-layers-intro">
              {isPt
                ? "A evolução do AetherCore conecta arquitetura, uso e distribuição em etapas mensuráveis."
                : "AetherCore connects architecture, usage, and distribution through measurable steps."}
            </p>
          </div>

          <div className="ac-layers-controls">
            <span aria-live="polite" aria-atomic="true">
              {String(activeIndex + 1).padStart(2, "0")} / {String(CAROUSEL_CARDS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => scrollTo("left")}
              disabled={!canScrollLeft}
              aria-label="Previous card"
              aria-labelledby="ac-layers-previous"
            >
              <span className="sr-only" id="ac-layers-previous">{isPt ? "Cartão anterior" : "Previous card"}</span>
              <CaretLeft size={20} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("right")}
              disabled={!canScrollRight}
              aria-label="Next card"
              aria-labelledby="ac-layers-next"
            >
              <span className="sr-only" id="ac-layers-next">{isPt ? "Próximo cartão" : "Next card"}</span>
              <CaretRight size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="ac-layers-track overflow-x-auto">
          {CAROUSEL_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isSelected = activeIndex === idx;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-pressed={isSelected}
                className={`event-carousel-card ${isSelected ? "bg-[#f7f4ec]" : ""}`}
              >
                <span className="ac-layer-phase">
                  {card.phase}
                  <Icon size={32} weight="regular" aria-hidden="true" />
                </span>
                <span className="ac-layer-subtitle">{card.subtitle}</span>
                <span className="ac-layer-title">{card.title}</span>
                <span className="ac-layer-description">{card.description}</span>
                <span className="ac-layer-metrics">{card.metrics.join(" · ")}</span>
                <span className="ac-layer-status">{card.status}</span>
              </button>
            );
          })}
        </div>

        <div className="ac-layers-base">
          <div className="ac-layers-index">
            {CAROUSEL_CARDS.map((card, i) => (
              <button
                key={card.id}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`Jump to announcement ${i + 1}`}
                aria-labelledby={`ac-layers-jump-${card.id}`}
                aria-current={activeIndex === i ? "true" : undefined}
              >
                <span className="sr-only" id={`ac-layers-jump-${card.id}`}>{card.phase}</span>
              </button>
            ))}
          </div>
          <span>{isPt ? "AetherCore Beta · Do contexto à execução" : "AetherCore Beta · From context to execution"}</span>
        </div>
      </div>
    </section>
  );
};

export default BlogEventCarousel;
