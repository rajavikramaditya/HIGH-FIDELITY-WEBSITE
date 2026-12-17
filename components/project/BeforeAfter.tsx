"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { Transformation } from "@/lib/projects";

const LABEL = "font-semibold uppercase tracking-[0.14em]";
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Drag-to-compare pair. The handle sweeps in once the frame scrolls into view. */
export default function BeforeAfter({
  pair,
  drag,
  armed,
  sweepFrom = 92,
  maxH = 66,
  className = "",
  children,
}: {
  pair: Transformation;
  drag: string;
  armed?: boolean;
  sweepFrom?: number;
  maxH?: number;
  className?: string;
  children?: ReactNode;
}) {
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [ratio, setRatio] = useState(4 / 3);
  const [dragging, setDragging] = useState(false);
  const [seen, setSeen] = useState(false);
  const sweep = useRef<gsap.core.Tween | null>(null);
  const live = armed ?? seen;

  useEffect(() => {
    if (armed !== undefined || !host.current) return;
    const st = ScrollTrigger.create({
      trigger: host.current,
      start: "top 75%",
      once: true,
      onEnter: () => setSeen(true),
    });
    return () => st.kill();
  }, [armed]);

  useEffect(() => {
    if (!live) return;
    sweep.current?.kill();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { v: reduced ? 50 : sweepFrom };
    sweep.current = gsap.to(state, {
      v: 50,
      duration: reduced ? 0 : 1.6,
      ease: "expo.inOut",
      onUpdate: () => setSplit(state.v),
    });
  }, [live, pair.before, pair.after, sweepFrom]);

  useEffect(() => () => void sweep.current?.kill(), []);

  const track = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    sweep.current?.kill();
    setSplit(clamp(((clientX - box.left) / box.width) * 100, 0, 100));
  };
  const release = () => setDragging(false);

  return (
    <div
      ref={host}
      className={`mx-auto w-full ${className}`}
      style={{ maxWidth: `calc(${maxH}svh * ${ratio})` }}
    >
      <div
        ref={frame}
        role="slider"
        tabIndex={0}
        aria-label={`${pair.title}: ${pair.beforeLabel} / ${pair.afterLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${Math.round(100 - split)}% ${pair.afterLabel}`}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          track(e.clientX);
        }}
        onPointerMove={(e) => dragging && track(e.clientX)}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 20 : 5;
          const next =
            e.key === "ArrowLeft"
              ? split - step
              : e.key === "ArrowRight"
                ? split + step
                : e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? 100
                    : null;
          if (next === null) return;
          e.preventDefault();
          sweep.current?.kill();
          setSplit(clamp(next, 0, 100));
        }}
        className={`ba-frame relative w-full touch-pan-y select-none overflow-hidden rounded-[22px] bg-ink/10 outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-4 focus-visible:ring-offset-linen md:rounded-[28px] ${
          dragging ? "cursor-grabbing" : "cursor-ew-resize"
        }`}
        style={{ aspectRatio: String(ratio) }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={`a-${pair.after}`}
          src={pair.after}
          alt={`${pair.title} — ${pair.afterLabel}`}
          draggable={false}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth && img.naturalHeight)
              setRatio(clamp(img.naturalWidth / img.naturalHeight, 0.72, 1.78));
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={`b-${pair.before}`}
          src={pair.before}
          alt={`${pair.title} — ${pair.beforeLabel}`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        />

        <span
          className={`pointer-events-none absolute left-3 top-3 rounded-full bg-ink/70 px-3.5 py-2 text-[0.6rem] ${LABEL} text-linen backdrop-blur-sm transition-opacity duration-300 md:left-5 md:top-5 md:text-[0.64rem]`}
          style={{ opacity: split < 12 ? 0 : 1 }}
        >
          {pair.beforeLabel}
        </span>
        <span
          className={`pointer-events-none absolute right-3 top-3 rounded-full bg-linen/90 px-3.5 py-2 text-[0.6rem] ${LABEL} text-moss backdrop-blur-sm transition-opacity duration-300 md:right-5 md:top-5 md:text-[0.64rem]`}
          style={{ opacity: split > 88 ? 0 : 1 }}
        >
          {pair.afterLabel}
        </span>

        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0" style={{ left: `${split}%` }}>
          <span className="absolute inset-y-0 -left-px w-[2px] bg-linen shadow-[0_0_12px_rgba(0,0,0,0.35)]" />
          <span
            className={`absolute left-0 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-linen px-3.5 py-2.5 text-moss shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-transform duration-300 ${
              dragging ? "scale-110" : "scale-100"
            }`}
          >
            <span className="text-[0.8rem] leading-none">←</span>
            <span className={`text-[0.58rem] ${LABEL}`}>{drag}</span>
            <span className="text-[0.8rem] leading-none">→</span>
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}
