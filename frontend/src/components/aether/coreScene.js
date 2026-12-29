import * as THREE from "three";
import { coreModel } from "./coreModel";

const TAU = Math.PI * 2;
const clamp = (v) => Math.max(-1, Math.min(1, v));

// All coordinates are local to the artwork. Scrolling is native on touch.
export function mountCore(canvas, controls, reveal) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;

  const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true, alpha: true });
  const camera = new THREE.OrthographicCamera(-1.76, 1.76, 1.76, -1.76, 0.1, 20);
  const scene = new THREE.Scene();
  camera.position.z = 7;
  const { body, arms, eyes, gaze } = coreModel(canvas.clientWidth < 450 ? 0.58 : 1);
  scene.add(body);

  let frame, previous = 0, localTime = 0, nextBlink = 2.8;
  let visible = false, loaded = false, dragging = false, moved = false;
  let fromX, fromY, spin = 0, pitch = 0, turn = 0;
  let aimX = -0.64, aimY = 0, x = aimX, y = aimY;
  let bounce = 0, twirl = 1;

  function resize() {
    const px = Math.max(1, Math.min(1120, Math.ceil(canvas.clientWidth * Math.max(1.25, window.devicePixelRatio))));
    if (canvas.width !== px) renderer.setSize(px, px, false);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  function animate(time) {
    frame = requestAnimationFrame(animate);
    const elapsed = time - previous;
    if (elapsed < (dragging || twirl < 1 || Math.abs(spin) > 0.02 ? 15 : 30)) return;
    const dt = Math.min(elapsed * 0.001, 0.06);
    previous = time;
    localTime += dt;
    const blend = 1 - Math.exp(-dt * 9);
    x += (aimX - x) * blend;
    y += (aimY - y) * blend;
    if (!dragging) {
      spin *= Math.exp(-dt * 6.3);
      pitch *= Math.exp(-dt * 7);
    }
    turn += (spin - turn) * (1 - Math.exp(-dt * (dragging ? 24 : 14)));
    const t = localTime;
    // A complete turn with a short wind-up and a smooth landing.
    twirl = Math.min(1, twirl + dt / 0.76);
    const orbit = TAU * (twirl * twirl * (3 - 2 * twirl) - 1);
    bounce *= Math.exp(-dt * 4.4);
    body.rotation.set(0.03 - 0.12 * y + pitch, x * 0.23 + turn + orbit, -0.2 + 0.035 * Math.sin(1.3 * t));
    body.position.y = 0.034 * Math.sin(2 * t) + 0.05 * bounce + 0.09 * Math.sin(twirl * Math.PI);
    gaze.set(x * 0.31, y * 0.25);
    arms.forEach((arm, i) => {
      arm.rotation.y = 0.095 * Math.sin(i * 5.7 + t * 1.6) + bounce * 0.16;
      arm.rotation.z = (i * TAU) / 8 + 0.024 * Math.sin(t * 2.2 + i * 3);
      arm.scale.x = 1 + 0.02 * Math.sin(t * 2.4 + i) + bounce * 0.046;
    });
    const blink = Math.max(0, 1 - Math.abs(t - nextBlink) / 0.108);
    if (t > nextBlink + 0.12) nextBlink += 3 + Math.random() * 2.8;
    eyes.forEach((eye) => { eye.scale.y = 0.335 * (1 - blink * 0.97); });
    renderer.render(scene, camera);
    if (!loaded) { loaded = true; reveal(true); }
  }

  function point(event) {
    if (!visible) return;
    const rect = canvas.getBoundingClientRect();
    aimX = clamp((event.clientX - rect.left - rect.width * 0.5) / (rect.width * 0.58));
    aimY = clamp((rect.top + rect.height * 0.5 - event.clientY) / (rect.height * 0.58));
    if (!dragging) return;
    const dx = event.clientX - fromX;
    const dy = event.clientY - fromY;
    if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
    spin = TAU * dx / rect.width;
    pitch = clamp(dy * 2.7 / rect.height);
  }

  function sync() {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", point);
    if (!visible || document.hidden || context.isContextLost()) return;
    window.addEventListener("pointermove", point, { passive: true });
    frame = requestAnimationFrame(animate);
  }
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  io.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  function lost() { loaded = false; reveal(false); sync(); }
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", sync);

  controls.current = {
    start(e) {
      if (!e.isPrimary || e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      fromX = e.clientX;
      fromY = e.clientY;
      moved = false;
      dragging = true;
      bounce = 0.6;
    },
    end() {
      dragging = false;
      // Land on the closest complete rotation instead of unwinding.
      const winding = Math.round(spin / TAU) * TAU;
      spin -= winding;
      turn -= winding;
    },
    spin(keyboard) {
      if (!keyboard && moved) { moved = false; return false; }
      spin = 0;
      turn = 0;
      twirl = 0;
      bounce = 1.32;
      nextBlink = localTime + 0.57;
      return true;
    },
  };
  return () => {
    controls.current = null;
    cancelAnimationFrame(frame);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", point);
    document.removeEventListener("visibilitychange", sync);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", sync);
    scene.traverse((item) => {
      item.geometry?.dispose();
      item.material?.dispose();
    });
    renderer.dispose();
  };
}
