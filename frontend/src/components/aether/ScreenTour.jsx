import React, { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowsOut, X } from "@phosphor-icons/react";
import { useTranslation } from "@/hooks/useTranslation";
import AetherHero, { Spark } from "./AetherHero";

const screens = [
  { id: 1, pt: "Console AetherCore", en: "AetherCore console" },
  { id: 2, pt: "Seleção de modelos", en: "Model selection" },
  { id: 5, pt: "Chat do Quintessence", en: "Quintessence chat" },
  { id: 4, pt: "Extensões do Quintessence", en: "Quintessence extensions" },
  { id: 3, pt: "Workspace do Quintessence", en: "Quintessence workspace" },
];
const wrap = i => (i + screens.length) % screens.length;
const src = i => `/assets/img/gallery/aether-${screens[i].id}.png`;

const ScreenTour = () => {
  const { language } = useTranslation();
  const isPt = language === "pt";
  const [selected, select] = useState(0);
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const activeSlide = useRef(null);
  const origin = useRef(null);
  const move = step => select(i => wrap(i + step));
  const show = (index, opener) => {
    trigger.current = opener === activeSlide.current ? null : opener;
    select(index);
    setOpen(true);
  };
  const browse = {
    onKeyDown(e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      }
    },
    onTouchStart(e) {
      origin.current = e.touches.length === 1 ? e.touches[0] : null;
    },
    onTouchEnd(e) {
      if (!origin.current) return;
      const delta = origin.current.clientX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 55 && Math.abs(delta) > Math.abs(origin.current.clientY - e.changedTouches[0].clientY)) {
        move(Math.sign(delta));
      }
      origin.current = null;
    },
  };
  const controls = (
    <div className="ac-stepper">
      <button type="button" onClick={() => move(-1)} aria-label={isPt ? "Tela anterior" : "Previous screen"}><ArrowLeft size={22}/></button>
      <span>0{selected + 1} / 0{screens.length}</span>
      <button type="button" onClick={() => move(1)} aria-label={isPt ? "Próxima tela" : "Next screen"}><ArrowRight size={22}/></button>
    </div>
  );

  return (
    <>
      <AetherHero openGallery={show} />
      <section className="ac-tour" id="what-is-aether" data-testid="aether-product-mockup-section" aria-labelledby="tour-title" {...browse}>
        <div className="ac-width ac-tour-top">
          <div data-reveal>
            <p className="ac-eyebrow"><Spark />{isPt ? "A interface" : "The interface"}</p>
            <h2 id="tour-title" className="ac-heading">{isPt ? <>AetherCore <em>por dentro.</em></> : <>Inside <em>AetherCore.</em></>}</h2>
          </div>
          {controls}
        </div>
        <div className="ac-deck" data-reveal="scale">
          {[-1, 0, 1].map(offset => {
            const i = wrap(selected + offset);
            return (
              <button
                type="button"
                key={i}
                ref={offset === 0 ? activeSlide : null}
                data-position={offset}
                className="ac-screen"
                onClick={event => offset ? move(offset) : show(i, event.currentTarget)}
                aria-label={offset ? screens[i][language] : (isPt ? "Ampliar tela" : "Enlarge screen")}
              >
                <img src={src(i)} alt={screens[i][language]} loading="lazy" draggable="false" decoding="async" />
                {offset === 0 && <span><ArrowsOut size={24} weight="bold" /></span>}
              </button>
            );
          })}
        </div>
        <div className="ac-screen-index ac-width" role="group" aria-label={isPt ? "Selecionar tela" : "Select a screen"}>
          {screens.map((screen, index) => (
            <button key={screen.id} type="button" aria-pressed={selected === index} onClick={() => select(index)}>
              <span>0{index + 1}</span> {screen[language]}
            </button>
          ))}
        </div>
        <p className="ac-tour-caption" aria-live="polite">{screens[selected][language]}</p>
      </section>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="ac-lightbox-overlay" />
          <Dialog.Content
            data-lenis-prevent
            className="ac-lightbox"
            onCloseAutoFocus={e => { e.preventDefault(); (trigger.current ?? activeSlide.current)?.focus({ preventScroll: true }); }}
            {...browse}
          >
            <div className="ac-lightbox-bar">
              <Dialog.Title aria-live="polite">{screens[selected][language]}</Dialog.Title>
              <Dialog.Close aria-label={isPt ? "Fechar galeria" : "Close gallery"}><X size={22}/></Dialog.Close>
            </div>
            <Dialog.Description className="sr-only">{isPt ? "Use as setas para mudar de tela." : "Use the arrow keys to change screens."}</Dialog.Description>
            <img key={selected} src={src(selected)} alt={screens[selected][language]} data-testid="aether-product-mockup-image" />
            {controls}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};

export default ScreenTour;
