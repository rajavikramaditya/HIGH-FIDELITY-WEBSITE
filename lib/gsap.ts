"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll-distance multiplier — the reference shortens pinned runs on phones. */
export const motionScale = () =>
  typeof window !== "undefined" && window.innerWidth < 768 ? 0.72 : 1;

type Cleanup = void | (() => void);

/**
 * Runs a GSAP setup inside a context scoped to `scope`, on mount only.
 * Everything created inside is reverted automatically on unmount.
 */
export function useGsap(
  setup: (ctx: gsap.Context) => Cleanup,
  scope?: RefObject<HTMLElement | null>,
) {
  const setupRef = useRef(setup);
  setupRef.current = setup;

  useLayoutEffect(() => {
    const ctx = gsap.context((self) => setupRef.current(self), scope?.current ?? undefined);
    // Let images/fonts settle before measuring pinned sections.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Refreshes ScrollTrigger once every image inside `root` has decoded, so pinned
 * sections measure against their final height.
 */
export function refreshOnImagesLoaded(root: HTMLElement, extra: Element[] = []) {
  const imgs = [
    ...Array.from(root.querySelectorAll("img")),
    ...extra.filter((e): e is HTMLImageElement => e instanceof HTMLImageElement),
  ];
  let pending = imgs.filter((i) => !i.complete).length;
  if (!pending) return () => {};
  const done = () => {
    pending -= 1;
    if (pending <= 0) ScrollTrigger.refresh();
  };
  imgs.forEach((i) => {
    if (i.complete) return;
    i.addEventListener("load", done);
    i.addEventListener("error", done);
  });
  return () => {
    imgs.forEach((i) => {
      i.removeEventListener("load", done);
      i.removeEventListener("error", done);
    });
  };
}

export { gsap, ScrollTrigger };

/* ------------------------------------------------------------------ */
/* Page-ready handshake — the preloader releases the first-paint
   animations; afterwards every route change re-arms it.               */

declare global {
  interface Window {
    __pageReady?: boolean;
    __lenis?: unknown;
  }
}

/** Sorts triggers by document order before refreshing, as the reference does. */
export function refreshSorted() {
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

export function setPageReady(v: boolean) {
  window.__pageReady = v;
  if (v) window.dispatchEvent(new Event("page:ready"));
}

/** Runs `cb` as soon as the page is ready; returns an unsubscribe. */
export function onPageReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__pageReady) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener("page:ready", h, { once: true });
  return () => window.removeEventListener("page:ready", h);
}

/** Toggles will-change only while the element is near the viewport. */
export function willChangeNear(trigger: HTMLElement, targets: HTMLElement[], prop = "transform") {
  const el = trigger.parentElement?.classList.contains("pin-spacer")
    ? trigger.parentElement
    : trigger;
  let on = false;
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting === on) return;
      on = entry.isIntersecting;
      targets.forEach((t) => {
        t.style.willChange = on ? prop : "";
      });
    },
    { rootMargin: "60% 0px" },
  );
  io.observe(el);
  return () => io.disconnect();
}
