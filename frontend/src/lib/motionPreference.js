import { useSyncExternalStore } from "react";

export const MOTION_STORAGE_KEY = "aether-motion-preference";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const getMediaQuery = () => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return null;
  return window.matchMedia(REDUCED_MOTION_QUERY);
};

const getReducedMotionSnapshot = () => getMediaQuery()?.matches === true;

const subscribeToReducedMotion = (onChange) => {
  const mediaQuery = getMediaQuery();
  if (!mediaQuery) return () => {};

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }

  if (typeof mediaQuery.addListener === "function") {
    mediaQuery.addListener(onChange);
    return () => mediaQuery.removeListener(onChange);
  }

  return () => {};
};

export const getMotionPreference = () =>
  getReducedMotionSnapshot() ? "reduced" : "animated";

export const prefersReducedMotion = getReducedMotionSnapshot;

export function applyMotionPreferenceToDocument() {
  if (typeof document === "undefined") return;
  const preference = getMotionPreference();
  document.documentElement.dataset.motionPreference = preference;
  document.documentElement.dataset.motionSource = "system";
}

// Keep compatibility with older callers while following the current OS setting.
export const setMotionPreference = () => applyMotionPreferenceToDocument();

export const useReducedMotion = () =>
  useSyncExternalStore(subscribeToReducedMotion, getReducedMotionSnapshot, () => false);

export const useMotionPreference = () => {
  const shouldReduceMotion = useReducedMotion();
  return {
    preference: shouldReduceMotion ? "reduced" : "animated",
    shouldReduceMotion,
    setMotionPreference,
  };
};
