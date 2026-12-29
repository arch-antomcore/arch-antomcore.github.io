import React, { useEffect, useRef, useState } from "react";

export default function Aster({ isPt }) {
  const stage = useRef(null);
  const canvas = useRef(null);
  const poster = useRef(null);
  const controls = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    let dispose;
    const node = stage.current;
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle("in-view", entry.isIntersecting);
    });
    observer.observe(node);
    import("./coreScene").then(({ mountCore }) => {
      if (active) dispose = mountCore(canvas.current, controls, setReady);
    }).catch(() => {
      // The interactive PNG stays available if the renderer cannot load.
      if (active) setReady(false);
    });
    return () => {
      active = false;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  const play = (event) => {
    if (ready && !controls.current?.spin(event.detail === 0)) return;
    stage.current?.querySelectorAll(".aster-burst").forEach((star, i) => {
      star.animate([
        { opacity: 0, transform: "translateY(22px) scale(.3) rotate(-45deg)" },
        { opacity: 1, transform: "translateY(0) scale(1.2) rotate(12deg)", offset: .34 },
        { opacity: 0, transform: "translateY(-35px) scale(0) rotate(100deg)" },
      ], { duration: 720, delay: i * 65, easing: "ease-out" });
    });
    if (!ready) poster.current?.animate(
      [{ transform: "rotate(0)" }, { transform: "rotate(-18deg) scale(0.92)", offset: 0.13 }, { transform: "rotate(360deg)" }],
      { duration: 720, easing: "cubic-bezier(.22,.7,.15,1)" },
    );
  };

  return (
    <div ref={stage} className="aster">
      <div className="aster-shadow" aria-hidden="true" />
      <button
        type="button"
        className="aster-stage"
        aria-label={isPt ? "Girar o mascote do AetherCore" : "Spin the AetherCore mascot"}
        data-ready={ready}
        onPointerDown={(event) => controls.current?.start(event)}
        onLostPointerCapture={() => controls.current?.end()}
        onClick={play}
      >
        <img alt="" width="860" height="860" src="/assets/img/brand/aster.png" draggable="false" ref={poster} fetchPriority="high" />
        <canvas ref={canvas} aria-hidden="true" />
      </button>
      <svg className="aster-sparks" viewBox="0 0 80 74" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" aria-hidden="true">
        <path d="M10 46 Q24 48 34 55 M29 12 Q41 24 48 39 M65 8 Q64 18 65 30"/>
      </svg>
      {[0, 1, 2].map(index => (
        <svg key={index} className={`aster-burst burst-${index}`} aria-hidden="true" viewBox="0 0 40 40">
          <path d="M20 1Q23 17 39 20Q23 23 20 39Q17 23 1 20Q17 17 20 1Z" strokeWidth="2" stroke="var(--ink)" fill="var(--aether-lime)" />
        </svg>
      ))}
      <span className="aster-note" aria-hidden="true">
        <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="M91 69 C51 72 27 44 43 35 C62 23 75 58 47 57 Q14 55 12 9 M3 24 L12 7 L27 21" />
        </svg>
        {isPt ? (ready ? "me arrasta!" : "me gira!") : (ready ? "drag me!" : "spin me!")}
      </span>
    </div>
  );
}
