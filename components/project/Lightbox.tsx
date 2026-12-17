"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";

const pad = (n: number) => String(n).padStart(2, "0");
const BTN =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-linen/25 text-linen transition-colors duration-300 hover:border-linen hover:bg-linen hover:text-moss";

export default function Lightbox({
  photos,
  index,
  name,
  viewLabel,
  onIndex,
  onClose,
}: {
  photos: string[];
  index: number | null;
  name: string;
  viewLabel: string;
  onIndex: (i: number | null) => void;
  onClose: () => void;
}) {
  const shell = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const open = index !== null;
  const total = photos.length;

  const move = (d: number) => {
    if (index === null) return;
    onIndex((index + d + total) % total);
  };

  useEffect(() => {
    if (!open) return;
    (window.__lenis as { stop?: () => void; start?: () => void } | undefined)?.stop?.();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    gsap.fromTo(shell.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "power2.out" });
    return () => {
      html.style.overflow = prev;
      (window.__lenis as { stop?: () => void; start?: () => void } | undefined)?.start?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (index === null) return;
    gsap.fromTo(
      picture.current,
      { autoAlpha: 0, scale: 0.97 },
      { autoAlpha: 1, scale: 1, duration: 0.7, ease: "expo.out" },
    );
    strip.current?.children[index]?.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: "smooth",
    });
  }, [index]);

  if (index === null) return null;

  return createPortal(
    <div
      ref={shell}
      role="dialog"
      aria-modal="true"
      aria-label={name}
      className="invisible fixed inset-0 z-[1000] flex flex-col bg-[#141a14]/96 text-linen backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-5">
        <p className="truncate text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-linen/70">
          {name} <span className="text-linen/35">—</span> {viewLabel} {pad(index + 1)}{" "}
          <span className="text-linen/35">/ {pad(total)}</span>
        </p>
        <button type="button" onClick={onClose} aria-label="Close" className={BTN} autoFocus>
          <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden>
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-3 md:px-24"
        onPointerDown={(e) => {
          swipe.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipe.current === null) return;
          const dx = e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
        }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={picture}
          key={photos[index]}
          src={photos[index]}
          alt={`${name} — ${viewLabel} ${pad(index + 1)}`}
          draggable={false}
          className="max-h-full max-w-full select-none rounded-[14px] object-contain shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        />
        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => move(-1)}
              className={`${BTN} absolute left-6 top-1/2 hidden -translate-y-1/2 md:flex`}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => move(1)}
              className={`${BTN} absolute right-6 top-1/2 hidden -translate-y-1/2 md:flex`}
            >
              →
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex items-center gap-3 px-4 pb-5 pt-4 md:justify-center md:px-8 md:pb-6">
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={`${BTN} md:hidden`}>
            ←
          </button>
          <div
            ref={strip}
            className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] md:flex-none"
          >
            {photos.map((src, i) => (
              <button
                key={src + i}
                type="button"
                aria-label={`${viewLabel} ${pad(i + 1)}`}
                aria-current={i === index}
                onClick={() => onIndex(i)}
                className={`h-12 w-16 shrink-0 overflow-hidden rounded-[10px] transition-[opacity,box-shadow] duration-300 md:h-14 md:w-20 ${
                  i === index ? "opacity-100 ring-2 ring-linen" : "opacity-45 hover:opacity-80"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next photo" onClick={() => move(1)} className={`${BTN} md:hidden`}>
            →
          </button>
        </div>
      )}
    </div>,
    document.body,
  );
}
