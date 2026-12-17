"use client";

import SmartLink from "@/components/ui/SmartLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, unsplash } from "@/lib/site";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { useGsap, gsap } from "@/lib/gsap";
import Roll from "@/components/ui/Roll";
import Ticker from "./Ticker";
import BackToTop from "./BackToTop";
import EnquireDock, { openEnquire } from "./EnquireDock";
import WhatsAppFab from "./WhatsAppFab";
import { useSite } from "./SiteProvider";

const LABEL = "font-semibold uppercase tracking-[0.14em]";
const menuCopy = { button: "Start a project", open: "Menu", close: "Close", here: "You are here" };

/** The nav preview images, with the same fallbacks the reference uses. */
const preview: Record<string, { src: string; note: string }> = {
  "/": { src: nav[0].photo, note: nav[0].note },
  "/services": {
    src: nav[1].photo || unsplash(services[0].photo, 900),
    note: nav[1].note,
  },
  "/projects": {
    src: nav[2].photo || projects[0].cover,
    note: nav[2].note.replace(/\{count\}/g, String(projects.length)),
  },
  "/studio": { src: nav[3].photo, note: nav[3].note },
  "/contact": { src: nav[4].photo, note: nav[4].note },
};

const isCurrent = (href: string, path: string) => (href === "/" ? path === "/" : path.startsWith(href));

export default function Header() {
  const pathname = usePathname();
  const { lenis } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const barRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLLIElement>(null);
  const cardRef = useRef<HTMLLIElement>(null);
  const hoverRef = useRef<string | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  const active = nav.find((n) => isCurrent(n.href, pathname))?.href ?? null;

  // The header bar firms up once you leave the very top of the page.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      el.dataset.top = window.scrollY < 40 ? "1" : "0";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Slide the dark pill, and the preview card, under the active nav item.
  const moveTo = (href: string | null, immediate = false) => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;
    const link = href ? list.querySelector<HTMLElement>(`a[data-href="${href}"]`) : null;
    if (!link) {
      gsap.to(pill, { opacity: 0, duration: 0.3, overwrite: true });
      return;
    }
    const to = { x: link.offsetLeft, width: link.offsetWidth, opacity: 1 };
    const card = cardRef.current;
    const cx = card ? link.offsetLeft + link.offsetWidth / 2 - card.offsetWidth / 2 : 0;
    if (immediate) {
      gsap.set(pill, { ...to, overwrite: true });
      if (card) gsap.set(card, { x: cx, overwrite: true });
    } else {
      gsap.to(pill, { ...to, duration: 0.55, ease: "expo.out", overwrite: true });
      if (card) gsap.to(card, { x: cx, duration: 0.7, ease: "expo.out", overwrite: true });
    }
  };

  useEffect(() => {
    moveTo(hoverRef.current ?? active, true);
    const onResize = () => moveTo(hoverRef.current ?? active, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  // The mobile action bar rides in once the first screen is behind you.
  useEffect(() => {
    const el = dockRef.current;
    if (!el) return;
    let frame = 0;
    let atContact = false;
    const read = () => {
      frame = 0;
      const show = !(window.scrollY > window.innerHeight * 0.6) || atContact || menuOpen ? "0" : "1";
      if (el.dataset.show !== show) el.dataset.show = show;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    const contact = document.getElementById("contact");
    const io = new IntersectionObserver(
      ([e]) => {
        atContact = e.isIntersecting;
        read();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    if (contact) io.observe(contact);
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [menuOpen, pathname]);

  // The full-screen menu wipes down, then the items roll up behind it.
  useGsap(
    () => {
      timeline.current = gsap
        .timeline({ paused: true })
        .set(overlayRef.current, { display: "block" })
        .fromTo(
          overlayRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" },
        )
        .fromTo(".menu-item", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06 }, "-=0.35")
        .fromTo(
          ".menu-fade",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05 },
          "-=0.8",
        )
        .fromTo(
          ".menu-preview",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" },
          0.35,
        );
    },
    overlayRef,
  );

  useEffect(() => {
    if (!timeline.current) return;
    if (menuOpen) {
      lenis?.stop();
      timeline.current.timeScale(1).play();
    } else {
      lenis?.start();
      timeline.current.timeScale(1.6).reverse();
    }
  }, [menuOpen, lenis]);

  // A route change closes the menu.
  const [seen, setSeen] = useState(pathname);
  if (pathname !== seen) {
    setSeen(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  const lit = hovered ?? active;

  return (
    <>
      <div ref={barRef} data-top="1" className="group/hdr pointer-events-none fixed inset-x-0 top-0 z-[70]">
        <div className="pointer-events-auto h-7 overflow-hidden">
          <Ticker />
        </div>

        <header className="px-3 pt-2 md:px-6 md:pt-2.5">
          <div className="pointer-events-auto mx-auto flex h-[52px] max-w-[1440px] items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-linen/80 pl-2 pr-2 shadow-[0_10px_30px_-22px_rgba(28,35,29,0.5)] backdrop-blur-xl transition-[background-color,box-shadow] duration-500 group-data-[top=0]/hdr:bg-linen/92 group-data-[top=0]/hdr:shadow-[0_18px_44px_-24px_rgba(28,35,29,0.6)] md:h-[56px] md:pl-2 md:pr-2">
            <SmartLink href="/" className="flex min-w-0 items-center gap-3" aria-label="Merakk Studios — home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo-mark.png"
                alt="Merakk Studios"
                className="h-9 w-9 shrink-0 rounded-[8px] md:h-10 md:w-10"
              />
              <span className="hidden leading-none sm:block">
                <span className="display block text-[0.88rem] font-semibold tracking-[0.18em] text-ink">
                  {site.wordmark}
                </span>
                <span className={`mt-1 block text-[0.5rem] ${LABEL} text-ink/55`}>{site.tagline}</span>
              </span>
            </SmartLink>

            <nav aria-label="Main" className="hidden lg:block">
              <ul
                ref={listRef}
                className="group/nav relative flex items-center gap-1 rounded-full bg-ink/[0.04] p-1"
                onMouseLeave={() => {
                  hoverRef.current = null;
                  setHovered(null);
                  moveTo(active);
                }}
              >
                <li
                  ref={pillRef}
                  aria-hidden
                  role="presentation"
                  className="pointer-events-none absolute left-0 top-1 h-[calc(100%-0.5rem)] rounded-full bg-moss opacity-0 shadow-[0_6px_18px_-8px_rgba(46,58,47,0.8)]"
                />
                {nav.map((n) => (
                  <li
                    key={n.href}
                    className="transition-opacity duration-500 group-hover/nav:opacity-45 hover:!opacity-100"
                  >
                    <SmartLink
                      href={n.href}
                      data-href={n.href}
                      aria-current={active === n.href ? "page" : undefined}
                      onMouseEnter={() => {
                        hoverRef.current = n.href;
                        setHovered(n.href);
                        moveTo(n.href);
                      }}
                      className={`relative z-10 flex items-baseline gap-1.5 rounded-full px-4 py-2 text-[0.68rem] ${LABEL} transition-colors duration-300 ${
                        lit === n.href ? "text-linen" : "text-ink/80"
                      }`}
                    >
                      <Roll>{n.name}</Roll>
                    </SmartLink>
                  </li>
                ))}
                <li
                  ref={cardRef}
                  aria-hidden
                  role="presentation"
                  data-open={hovered ? "" : undefined}
                  className="pointer-events-none absolute left-0 top-[calc(100%+14px)] w-[200px] origin-top -translate-y-2 scale-95 overflow-hidden rounded-xl border border-ink/10 bg-linen opacity-0 shadow-[0_28px_60px_-28px_rgba(28,35,29,0.65)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] data-[open]:translate-y-0 data-[open]:scale-100 data-[open]:opacity-100"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink/10">
                    {nav.map((n) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={n.href}
                        src={preview[n.href]?.src}
                        alt=""
                        loading="lazy"
                        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                          hovered === n.href ? "scale-100 opacity-100" : "scale-110 opacity-0"
                        }`}
                      />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                    <span className={`absolute bottom-2 left-3 text-[0.55rem] ${LABEL} text-linen`}>
                      {hovered ? (nav.find((n) => n.href === hovered)?.name ?? "") : ""}
                    </span>
                  </div>
                  <p className="px-3 py-2 text-[0.72rem] leading-snug text-ink/70">
                    {hovered ? preview[hovered]?.note : ""}
                  </p>
                </li>
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
              <SmartLink
                href="/contact"
                className="label hidden h-10 items-center gap-2.5 whitespace-nowrap rounded-full bg-moss px-5 text-[0.68rem] text-linen sm:inline-flex"
              >
                <Roll>{menuCopy.button} →</Roll>
              </SmartLink>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="label flex h-10 w-10 items-center justify-center gap-2.5 rounded-full border border-ink/10 bg-white/60 text-ink transition-colors duration-300 hover:border-moss hover:bg-moss hover:text-linen md:w-auto md:px-4 lg:hidden"
              >
                <span className="hidden md:inline-block">
                  <Roll>{menuOpen ? menuCopy.close : menuCopy.open}</Roll>
                </span>
                <span className="grid grid-cols-2 gap-[3px]">
                  {[0, 1, 2, 3].map((d) => (
                    <span
                      key={d}
                      className="block h-[4px] w-[4px] rounded-[1px] bg-current transition-transform duration-500"
                      style={{
                        transform: menuOpen
                          ? `rotate(45deg) scale(${d % 3 === 0 ? 1.4 : 0.4})`
                          : "none",
                      }}
                    />
                  ))}
                </span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Phone action bar: enquire, or call straight away. */}
      <div
        ref={dockRef}
        data-show="0"
        className="fixed left-4 right-[84px] z-[69] transition-[transform,opacity] duration-500 ease-out data-[show=0]:pointer-events-none data-[show=0]:translate-y-[160%] data-[show=0]:opacity-0 md:hidden"
        style={{ bottom: "calc(14px + env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-stretch rounded-full border border-ink/10 bg-linen p-1 shadow-[0_18px_40px_-18px_rgba(28,35,29,0.5)]">
          <button
            type="button"
            onClick={openEnquire}
            className="btn-sweep rounded-full label flex h-[46px] flex-1 items-center justify-between bg-moss pl-5 pr-4 text-[0.72rem] text-linen"
          >
            <span>Enquire us</span>
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </button>
          <a
            href={`tel:${site.phonePrimary}`}
            aria-label={`Call ${site.phoneDisplay}`}
            className="flex h-[46px] w-12 items-center justify-center rounded-full text-ink transition-colors duration-300 active:bg-pale"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[19px] w-[19px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>
          </a>
        </div>
      </div>

      <BackToTop hidden={menuOpen} />
      <EnquireDock hidden={menuOpen} />
      <WhatsAppFab hidden={menuOpen} />

      <div
        ref={overlayRef}
        className="fixed inset-0 z-[65] hidden overflow-y-auto bg-moss text-bone"
        style={{ clipPath: "inset(0% 0% 100% 0%)", backgroundImage: "var(--olive-glow)" }}
      >
        <div className="flex min-h-full flex-col px-5 pb-8 pt-24 md:grid md:grid-cols-12 md:gap-10 md:px-10 md:pb-10 md:pt-28">
          <nav aria-label="Main" className="group/nav flex flex-1 flex-col justify-center md:col-span-7">
            {nav.map((n, i) => {
              const here = active === n.href;
              return (
                <div key={n.href} className="overflow-hidden" onMouseEnter={() => setHovered(n.href)}>
                  <SmartLink
                    href={n.href}
                    aria-current={here ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="menu-item group flex items-baseline gap-4 py-1 transition-opacity duration-500 group-hover/nav:opacity-35 hover:!opacity-100 md:gap-6"
                  >
                    <span className={`w-6 text-[0.62rem] ${LABEL} ${here ? "text-pale" : "text-bone/45"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-serif text-[min(13.5vw,8.4svh)] font-semibold leading-[1.02] tracking-[-0.04em] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-3 md:text-[min(6.4vw,11svh)] ${
                        here ? "font-medium italic text-pale" : ""
                      }`}
                    >
                      {n.name}
                    </span>
                    {here && (
                      <span className={`hidden text-[0.6rem] ${LABEL} text-pale/70 sm:inline`}>
                        {menuCopy.here}
                      </span>
                    )}
                  </SmartLink>
                </div>
              );
            })}
          </nav>

          <div className="hidden flex-col justify-center md:col-span-5 md:flex">
            <div className="menu-preview relative aspect-[4/5] max-h-[56svh] w-full max-w-[24rem] self-end overflow-hidden rounded-b-[44px] bg-ink/30">
              {nav.map((n) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={n.href}
                  src={preview[n.href]?.src}
                  alt=""
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    (hovered ?? active) === n.href ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}
            </div>
            <p className="menu-fade mt-4 max-w-[24rem] self-end text-right text-[0.9rem] text-bone/65">
              {preview[(hovered ?? active) ?? "/"]?.note}
            </p>
          </div>

          <div className="mt-10 border-t border-bone/15 pt-6 md:col-span-12 md:mt-0 md:grid md:grid-cols-4 md:items-end md:gap-10">
            <div className="menu-fade flex gap-2 md:order-4 md:justify-end">
              <SmartLink
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-sweep rounded-full label flex h-12 flex-1 items-center justify-between gap-3 bg-linen px-5 text-moss [--sweep:var(--pale)] md:flex-none"
              >
                {menuCopy.button}{" "}
                <span className="btn-arrow" aria-hidden>
                  →
                </span>
              </SmartLink>
              <a
                href={`tel:${site.phonePrimary}`}
                aria-label={`Call ${site.phoneDisplay}`}
                className="flex h-12 w-12 items-center justify-center border border-bone/25 transition-colors hover:bg-bone hover:text-moss md:hidden"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Merakk Studios"
                className="flex h-12 w-12 items-center justify-center border border-bone/25 transition-colors hover:bg-bone hover:text-moss md:hidden"
              >
                <WhatsAppGlyph className="h-[18px] w-[18px]" />
              </a>
            </div>

            <div className="menu-fade mt-6 text-[0.88rem] md:order-2 md:mt-0">
              <p className={`mb-2 text-[0.6rem] ${LABEL} text-pale/70`}>Write or call</p>
              <div className="flex flex-col items-start gap-1">
                <a href={`mailto:${site.email}`} className="link-line from-zero">
                  {site.email}
                </a>
                <a href={`tel:${site.phonePrimary}`} className="link-line from-zero text-bone/80">
                  {site.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="menu-fade mt-6 md:order-3 md:mt-0">
              <p className={`mb-2 text-[0.6rem] ${LABEL} text-pale/70`}>Follow</p>
              <div className="flex gap-5 text-[0.88rem]">
                {site.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line from-zero"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="menu-fade mt-6 hidden text-[0.88rem] text-bone/70 md:order-1 md:mt-0 md:block">
              <p className={`mb-2 text-[0.6rem] ${LABEL} text-pale/70`}>Studio</p>
              <p className="max-w-[18rem]">
                {site.address.line1} {site.address.line2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function WhatsAppGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
