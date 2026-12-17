"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "@/lib/gsap";

const QUERY = "(pointer: fine)";

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const coord = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, "0");

type Mode = "cross" | "snap" | "label" | "hide";

/** The drafting-table cursor: crosshair, live coordinates, snap frame, label disc. */
export default function Cursor() {
  const cross = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLDivElement>(null);
  const readoutText = useRef<HTMLSpanElement>(null);
  const snap = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const [labelText, setLabelText] = useState("");

  const fine = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );

  useEffect(() => {
    if (!fine) return;
    const c = cross.current;
    const r = readout.current;
    const rt = readoutText.current;
    const s = snap.current;
    const d = disc.current;
    if (!c || !r || !rt || !s || !d) return;

    document.documentElement.classList.add("has-cad-cursor");
    gsap.set([c, s], { xPercent: -50, yPercent: -50 });
    gsap.set(s, { scale: 0.3, autoAlpha: 0 });
    gsap.set(d, { xPercent: -50, yPercent: -50, scale: 0 });
    gsap.set([c, r], { autoAlpha: 0 });

    const setter = (el: Element) =>
      [gsap.quickSetter(el, "x", "px"), gsap.quickSetter(el, "y", "px")] as const;
    const [cx, cy] = setter(c);
    const [sx, sy] = setter(s);
    const rx = gsap.quickTo(r, "x", { duration: 0.35, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.35, ease: "power3" });
    const dx = gsap.quickTo(d, "x", { duration: 0.45, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.45, ease: "power3" });

    let mode: Mode = "cross";
    let seen = false;

    const move = (e: PointerEvent) => {
      cx(e.clientX);
      cy(e.clientY);
      sx(e.clientX);
      sy(e.clientY);
      rx(e.clientX + 18);
      ry(e.clientY + 16);
      dx(e.clientX);
      dy(e.clientY);
      rt.textContent = `X ${coord(e.clientX)}  Y ${coord(e.clientY + window.scrollY)}`;
      if (!seen) {
        seen = true;
        if (mode === "cross") gsap.to([c, r], { autoAlpha: 1, duration: 0.3 });
      }
    };

    const setMode = (next: Mode) => {
      if (next === mode) return;
      mode = next;
      gsap.to(c, {
        autoAlpha: next === "cross" ? 1 : 0,
        scale: next === "cross" ? 1 : 0.4,
        duration: 0.3,
        ease: "power3.out",
      });
      gsap.to(r, { autoAlpha: next === "cross" ? 1 : 0, duration: 0.2 });
      gsap.to(
        s,
        next === "snap"
          ? { scale: 1, autoAlpha: 1, duration: 0.45, ease: "power3.out" }
          : { scale: 0.3, autoAlpha: 0, duration: 0.2, ease: "power2.in" },
      );
      gsap.to(d, { scale: next === "label" ? 1 : 0, duration: 0.5, ease: "expo.out" });
    };

    const over = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest?.(
        "[data-cursor], a, button, [role=button], label, select",
      ) as HTMLElement | null;
      const flag = target?.dataset.cursor;
      if (flag === "hide") setMode("hide");
      else if (flag) {
        setLabelText(flag);
        setMode("label");
      } else if (target) setMode("snap");
      else setMode("cross");
    };

    const down = () =>
      gsap.fromTo(
        mode === "snap" ? s : c,
        { scale: mode === "snap" ? 0.85 : 0.7 },
        { scale: 1, duration: 0.5, ease: "power3.out" },
      );
    const leave = () => gsap.to([c, r, s], { autoAlpha: 0, duration: 0.2 });
    const enter = () => {
      if (mode === "cross") gsap.to([c, r], { autoAlpha: 1, duration: 0.2 });
      if (mode === "snap") gsap.to(s, { autoAlpha: 1, duration: 0.2 });
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      document.documentElement.classList.remove("has-cad-cursor");
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <div aria-hidden className="pointer-events-none text-white">
      <div ref={cross} className="fixed left-0 top-0 z-[1100] h-10 w-10 mix-blend-difference">
        <span className="absolute left-0 top-1/2 h-px w-[14px] -translate-y-1/2 bg-current" />
        <span className="absolute right-0 top-1/2 h-px w-[14px] -translate-y-1/2 bg-current" />
        <span className="absolute left-1/2 top-0 h-[14px] w-px -translate-x-1/2 bg-current" />
        <span className="absolute bottom-0 left-1/2 h-[14px] w-px -translate-x-1/2 bg-current" />
        <span className="absolute left-1/2 top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 border border-current" />
      </div>

      <div ref={readout} className="fixed left-0 top-0 z-[1100] mix-blend-difference">
        <span
          ref={readoutText}
          className="whitespace-pre font-mono text-[9px] font-medium tracking-[0.08em] opacity-70"
        />
      </div>

      <div
        ref={snap}
        className="fixed left-0 top-0 z-[1100] flex h-12 w-12 items-center justify-center mix-blend-difference"
      >
        <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-current" />
        <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-current" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-current" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-current" />
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 17 L17 7" />
          <path d="M8 7 H17 V16" />
        </svg>
      </div>

      <div
        ref={disc}
        className="fixed left-0 top-0 z-[1100] flex h-24 w-24 items-center justify-center rounded-full bg-white text-[0.65rem] font-bold uppercase tracking-[0.15em] text-black mix-blend-difference"
      >
        <span className="whitespace-nowrap">{labelText}</span>
      </div>
    </div>
  );
}
