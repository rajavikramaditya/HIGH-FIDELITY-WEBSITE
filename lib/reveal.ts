"use client";

import { gsap } from "@/lib/gsap";

/**
 * The reference's standard section-header entrance: masked lines rise, then
 * supporting copy fades up. `prefix` is the component's class namespace, e.g.
 * "sv" for `.sv-line` / `.sv-fade`.
 */
export function revealHeader(scope: HTMLElement, prefix: string, start = "top 75%") {
  const q = gsap.utils.selector(scope);
  const lines = q(`.${prefix}-line`);
  const fades = q(`.${prefix}-fade`);

  if (lines.length) gsap.set(lines, { y: 0, yPercent: 110 });
  if (fades.length) gsap.set(fades, { autoAlpha: 0, y: 16 });

  const tl = gsap.timeline({ scrollTrigger: { trigger: scope, start, once: true } });

  if (lines.length) {
    tl.to(lines, {
      yPercent: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: "expo.out",
      clearProps: "transform",
    });
  }
  if (fades.length) {
    tl.to(
      fades,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      },
      0.3,
    );
  }
  return tl;
}

/** Fades a set of elements up as they enter the viewport, once. */
export function revealItems(
  targets: gsap.DOMTarget,
  trigger: Element,
  opts: { start?: string; y?: number; stagger?: number } = {},
) {
  return gsap.fromTo(
    targets,
    { autoAlpha: 0, y: opts.y ?? 30 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      stagger: opts.stagger ?? 0.07,
      ease: "expo.out",
      clearProps: "transform",
      scrollTrigger: { trigger, start: opts.start ?? "top 80%", once: true },
    },
  );
}
