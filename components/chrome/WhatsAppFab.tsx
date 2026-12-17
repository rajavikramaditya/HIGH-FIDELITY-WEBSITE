"use client";

import { useEffect, useState } from "react";
import { whatsappHref } from "@/lib/site";
import { WhatsAppGlyph } from "@/components/ui/Glyphs";

const KEY = "merakk-wa-bubble";
const LABEL = "Chat on WhatsApp";
const BUBBLE = "Have a project in mind? Ask us here.";

/** Floating WhatsApp dock: bobs in after a beat, offers one hint per session. */
export default function WhatsAppFab({ hidden = false }: { hidden?: boolean }) {
  const [shown, setShown] = useState(false);
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const appear = window.setTimeout(() => setShown(true), 1600);
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* storage unavailable — the hint simply shows again */
    }
    if (seen) return () => window.clearTimeout(appear);

    const show = window.setTimeout(() => {
      setBubble(true);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
    }, 6000);
    const hide = window.setTimeout(() => setBubble(false), 14000);
    return () => [appear, show, hide].forEach(window.clearTimeout);
  }, []);

  const live = shown && !hidden;

  return (
    <div
      className={`fixed right-4 z-[68] flex items-end gap-3 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] md:bottom-6 md:right-6 ${
        live
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-6 scale-75 opacity-0"
      }`}
      style={{ bottom: "max(calc(14px + env(safe-area-inset-bottom)), 14px)" }}
    >
      <div
        role="status"
        className={`relative mb-2 hidden max-w-[15rem] origin-bottom-right rounded-2xl rounded-br-md bg-linen px-4 py-3 text-[0.86rem] leading-snug text-ink shadow-[0_18px_40px_-16px_rgba(28,35,29,0.45)] ring-1 ring-ink/10 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:block ${
          bubble && live ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => setBubble(false)}
          aria-label="Close"
          className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[0.7rem] text-linen"
        >
          ✕
        </button>
        {BUBBLE}
      </div>

      <a
        href={whatsappHref()}
        target="_blank"
        rel="noreferrer"
        aria-label={LABEL}
        onClick={() => setBubble(false)}
        className="wa-bob group relative flex h-[54px] items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.7)] md:h-[60px]"
      >
        <span aria-hidden className="wa-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]" />
        <span aria-hidden className="wa-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]" />
        <span className="relative z-10 max-w-0 overflow-hidden whitespace-nowrap text-[0.8rem] font-semibold tracking-wide opacity-0 transition-[max-width,opacity,padding] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] md:group-hover:max-w-[12rem] md:group-hover:pl-5 md:group-hover:opacity-100">
          {LABEL}
        </span>
        <span className="relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center md:h-[60px] md:w-[60px]">
          <WhatsAppGlyph className="wa-wave h-[26px] w-[26px] md:h-7 md:w-7" />
        </span>
        <span
          aria-hidden
          className={`absolute -right-0.5 -top-0.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-linen bg-[#e5484d] transition-transform duration-300 ${
            bubble ? "scale-100" : "scale-0"
          }`}
        />
      </a>
    </div>
  );
}
