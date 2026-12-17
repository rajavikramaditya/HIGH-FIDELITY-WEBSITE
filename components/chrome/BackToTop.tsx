"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSite } from "./SiteProvider";

/**
 * Appears only once the contact section is on screen, with a ring that tracks
 * how far down the page you are.
 */
export default function BackToTop({ hidden }: { hidden?: boolean }) {
  const label = "Back to top";
  const { lenis } = useSite();
  const [atContact, setAtContact] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ring.current) {
        ring.current.style.strokeDashoffset = String(
          100 - (max > 0 ? (window.scrollY / max) * 100 : 0),
        );
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const contact = document.getElementById("contact");
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), {
      rootMargin: "0px 0px -8% 0px",
    });
    if (contact) io.observe(contact);
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const shown = atContact && !hidden;

  return (
    <button
      type="button"
      onClick={() =>
        lenis ? lenis.scrollTo(0, { duration: 2.2 }) : window.scrollTo({ top: 0, behavior: "smooth" })
      }
      aria-label={label}
      title={label}
      tabIndex={shown ? 0 : -1}
      className={`group fixed bottom-[calc(80px+env(safe-area-inset-bottom))] right-[21px] z-[68] flex h-11 w-11 items-center justify-center rounded-full bg-linen text-moss shadow-[0_12px_28px_-12px_rgba(28,35,29,0.55)] ring-1 ring-ink/10 transition-[opacity,transform,background-color,color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:bg-moss hover:text-linen md:bottom-[88px] md:right-[31px] md:h-[46px] md:w-[46px] ${
        shown
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-75 opacity-0"
      }`}
    >
      <svg viewBox="0 0 40 40" className="pointer-events-none absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
        <circle
          ref={ring}
          cx="20"
          cy="20"
          r="18.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset="100"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        className="relative h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" />
      </svg>
    </button>
  );
}
