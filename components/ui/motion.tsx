"use client";

import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, ScrollTrigger, useGsap, onPageReady, prefersReducedMotion } from "@/lib/gsap";

let splitRegistered = false;
if (typeof window !== "undefined" && !splitRegistered) {
  gsap.registerPlugin(SplitText);
  splitRegistered = true;
}

/* ------------------------------------------------------------------ *
 * FadeUp — the studio's default block entrance.
 * ------------------------------------------------------------------ */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  intro = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  intro?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(() => {
    const tween = gsap.from(ref.current, {
      autoAlpha: 0,
      y: 30,
      duration: 1.2,
      delay,
      paused: intro,
      scrollTrigger: intro ? undefined : { trigger: ref.current, start: "top 92%", once: true },
    });
    if (intro) return onPageReady(() => tween.play());
  }, ref);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * SplitReveal — masked lines / words / characters rising into place.
 * ------------------------------------------------------------------ */
export function SplitReveal({
  as: Tag = "div",
  children,
  className,
  style,
  type = "lines",
  intro = false,
  delay = 0,
  stagger,
  start = "top 88%",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  type?: "lines" | "words" | "chars";
  intro?: boolean;
  delay?: number;
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGsap(() => {
    const el = ref.current;
    if (!el) return;
    let off = () => {};

    const split = SplitText.create(el, {
      type: type === "chars" ? "lines,chars" : type === "words" ? "lines,words" : "lines",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        const targets =
          type === "chars" ? self.chars : type === "words" ? self.words : self.lines;
        const tween = gsap.from(targets, {
          yPercent: 120,
          rotate: type === "chars" ? 6 : 0,
          duration: type === "chars" ? 1.3 : 1.4,
          stagger: stagger ?? (type === "chars" ? 0.028 : type === "words" ? 0.04 : 0.1),
          delay,
          paused: intro,
          scrollTrigger: intro ? undefined : { trigger: el, start, once: true },
        });
        if (intro) {
          off();
          off = onPageReady(() => tween.play());
        }
        return tween;
      },
    });

    return () => {
      off();
      split.revert();
    };
  }, ref);

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * WordWash — words brighten from 14% opacity as the block scrolls past.
 * ------------------------------------------------------------------ */
export function WordWash({
  as: Tag = "p",
  children,
  className,
  from = 0.14,
  start = "top 80%",
  end = "bottom 50%",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  from?: number;
  start?: string;
  end?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGsap(() => {
    const el = ref.current;
    if (!el) return;
    const split = SplitText.create(el, {
      type: "words",
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: from },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: el, start, end, scrub: true },
          },
        ),
    });
    return () => split.revert();
  }, ref);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * Magnetic — pointer-following element, desktop only.
 * ------------------------------------------------------------------ */
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const out = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", out);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", out);
    };
  }, ref);

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Marquee — an endless row whose speed and direction follow the scroll.
 * ------------------------------------------------------------------ */
export function Marquee({
  children,
  speed = 30,
  copies = 2,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  copies?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const track = el.querySelector(".mq-track");
    const loop = gsap.fromTo(
      track,
      { xPercent: -50 },
      { xPercent: 0, duration: speed, ease: "none", repeat: -1 },
    );

    let dir = 1;
    let boost = 0;
    let scale = 1;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        dir = self.direction;
        boost = Math.min(Math.abs(self.getVelocity()) / 160, 10);
      },
    });
    const tick = () => {
      boost *= 0.93;
      scale += (dir * (1 + boost) - scale) * 0.1;
      loop.timeScale(scale);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      loop.kill();
    };
  }, ref);

  const row = Array.from({ length: copies }, (_, i) => (
    <div key={i} className="flex shrink-0" aria-hidden={i > 0 || undefined}>
      {children}
    </div>
  ));

  return (
    <div ref={ref} className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <div className="mq-track flex w-max shrink-0 will-change-transform">
        <div className="flex shrink-0">{row}</div>
        <div className="flex shrink-0" aria-hidden>
          {row}
        </div>
      </div>
    </div>
  );
}
