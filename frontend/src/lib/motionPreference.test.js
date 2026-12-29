import React, { act, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  applyMotionPreferenceToDocument,
  getMotionPreference,
  MOTION_STORAGE_KEY,
  prefersReducedMotion,
  setMotionPreference,
  useMotionPreference,
  useReducedMotion,
} from "./motionPreference";

let container;
let root;
let media;
let onMediaChange;
let mountCount;
const value = () => container.querySelector('[data-testid="preference"]').textContent;
const render = () => act(() => root.render(<Probe />));

beforeAll(() => { globalThis.IS_REACT_ACT_ENVIRONMENT = true; });
beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  mountCount = 0;
  onMediaChange = null;
  window.localStorage.clear();
  window.history.replaceState({}, "", "/");
  media = {
    matches: true,
    addEventListener: jest.fn((event, listener) => { onMediaChange = listener; }),
    removeEventListener: jest.fn(),
  };
  window.matchMedia = jest.fn(() => media);
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
  window.history.replaceState({}, "", "/");
  jest.restoreAllMocks();
});

function Probe() {
  const reduced = useReducedMotion();
  const preference = useMotionPreference();
  useEffect(() => { mountCount += 1; }, []);
  return <output data-testid="preference">{reduced && preference.shouldReduceMotion ? "reduced" : preference.preference}</output>;
}

test("follows the system reduced-motion setting on first visit", () => {
  render();
  expect(getMotionPreference()).toBe("reduced");
  expect(prefersReducedMotion()).toBe(true);
  expect(value()).toBe("reduced");
});

test.each(["reduced", "system", "low", "light", "animated"])(
  "ignores the legacy saved %s motion preference and follows the system",
  (preference) => {
    window.localStorage.setItem(MOTION_STORAGE_KEY, preference);
    window.localStorage.setItem("aether-motion-override", "low");
    window.localStorage.setItem("aether-experience", "light");
    window.history.replaceState({}, "", "/?motion=low&experience=light");
    render();
    applyMotionPreferenceToDocument();
    expect(getMotionPreference()).toBe("reduced");
    expect(value()).toBe("reduced");
    expect(document.documentElement.dataset.motionPreference).toBe("reduced");
    expect(document.documentElement.dataset.motionSource).toBe("system");
  },
);

test("updates when the system preference changes without remounting consumers", () => {
  render();
  expect(value()).toBe("reduced");
  expect(mountCount).toBe(1);
  media.matches = false;
  act(() => onMediaChange?.());
  expect(value()).toBe("animated");
  expect(mountCount).toBe(1);
  expect(media.addEventListener).toHaveBeenCalledWith("change", expect.any(Function));
});

test("works without browser storage and reflects the current system setting", () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
  document.documentElement.dataset.motionPreference = "animated";
  document.documentElement.dataset.motionSource = "legacy";
  render();
  expect(() => setMotionPreference()).not.toThrow();
  expect(value()).toBe("reduced");
  expect(document.documentElement.dataset.motionPreference).toBe("reduced");
  expect(document.documentElement.dataset.motionSource).toBe("system");
});
