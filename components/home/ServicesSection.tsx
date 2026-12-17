"use client";

import Image from "next/image";
import SmartLink from "@/components/ui/SmartLink";
import { useRef } from "react";
import { useGsap, gsap, ScrollTrigger, refreshOnImagesLoaded } from "@/lib/gsap";
import { revealHeader } from "@/lib/reveal";
import { services } from "@/lib/services";
import { unsplash } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

export default function ServicesSection() {
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    revealHeader(el, "sv");

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const rows = gsap.utils.toArray<HTMLElement>(".sv-row", el);
      const imgs = gsap.utils.toArray<HTMLElement>(".sv-img", el);
      const cleanup = refreshOnImagesLoaded(el, [...el.querySelectorAll(".sv-img img")]);
      let current = -1;
      let z = 1;

      gsap.set(".sv-row-in", { opacity: 0.28 });
      gsap.set(".sv-bar", { scaleX: 0 });
      gsap.set(imgs, { clipPath: "inset(0% 0% 100% 0%)" });

      const activate = (i: number) => {
        if (i === current) return;
        const forward = i > current;
        const prev = current;
        current = i;

        rows.forEach((row, r) => {
          gsap.to(row.querySelector(".sv-row-in"), {
            opacity: r === i ? 1 : 0.28,
            duration: 0.5,
            ease: "power2.out",
            overwrite: true,
          });
          gsap.to(row.querySelector(".sv-bar"), {
            scaleX: r === i ? 1 : 0,
            duration: 0.8,
            ease: "expo.out",
            overwrite: true,
          });
        });

        const next = imgs[i];
        gsap.set(next, { zIndex: ++z });

        if (prev < 0) {
          gsap.set(next, { clipPath: "inset(0% 0% 0% 0%)" });
        } else {
          gsap.fromTo(
            next,
            { clipPath: forward ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "expo.inOut", overwrite: true },
          );
          gsap.fromTo(
            next.querySelector("img"),
            { scale: 1.18, yPercent: forward ? 6 : -6 },
            { scale: 1, yPercent: 0, duration: 1.4, ease: "expo.out", overwrite: true },
          );
          gsap.to(imgs[prev].querySelector("img"), {
            scale: 1.06,
            yPercent: forward ? -4 : 4,
            duration: 1.05,
            ease: "expo.inOut",
            overwrite: true,
          });
        }

        const step = -100 / services.length;
        gsap.to(".sv-num", { yPercent: step * i, duration: 0.9, ease: "expo.out", overwrite: true });
        gsap.to(".sv-cap", { yPercent: step * i, duration: 0.9, ease: "expo.out", overwrite: true });
      };

      rows.forEach((row, i) =>
        ScrollTrigger.create({
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && activate(i),
        }),
      );
      activate(0);
      return cleanup;
    });

    mm.add("(max-width: 767px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".sv-card", el);
      const cleanup = refreshOnImagesLoaded(el, [...el.querySelectorAll(".sv-cimg")]);

      gsap.set(".sv-cline", { yPercent: 110 });
      gsap.set(".sv-cfade", { autoAlpha: 0, y: 16 });

      cards.forEach((card, i) => {
        gsap.fromTo(
          card.querySelector(".sv-cimg"),
          { scale: 1.18 },
          {
            scale: 1,
            duration: 1.4,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          },
        );

        gsap
          .timeline({ scrollTrigger: { trigger: card, start: "top 45%", once: true } })
          .to(card.querySelectorAll(".sv-cline"), {
            yPercent: 0,
            duration: 1,
            stagger: 0.08,
            ease: "expo.out",
          })
          .to(
            card.querySelectorAll(".sv-cfade"),
            { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power2.out" },
            0.2,
          );

        // Two cards down the stack, hide this one so tall stacks stay cheap.
        const later = cards[i + 2];
        if (later) {
          ScrollTrigger.create({
            trigger: later,
            start: "top 35%",
            onEnter: () => (card.style.visibility = "hidden"),
            onLeaveBack: () => (card.style.visibility = ""),
          });
        }

        const next = cards[i + 1];
        if (next) {
          gsap
            .timeline({
              scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
            })
            .to(card, { scale: 0.9, ease: "none" }, 0)
            .to(card.querySelector(".sv-cdim"), { opacity: 0.55, ease: "none" }, 0);
        }
      });

      return cleanup;
    });

    return () => mm.revert();
  }, root);

  return (
    <section
      id="services"
      ref={root}
      className="relative z-20 -mt-8 rounded-t-[32px] bg-bone text-ink md:-mt-14 md:rounded-t-[56px]"
    >
      <div className="sv-head flex flex-col gap-8 px-5 pt-24 md:flex-row md:items-end md:justify-between md:px-10 md:pt-36">
        <div>
          <p className="sv-fade label mb-5 text-olive md:mb-7">Services — 08</p>
          <h2 className="text-[11.5vw] leading-[1] tracking-[-0.035em] md:text-[6.2vw]">
            <span className="mask-line">
              <span className="sv-line block">One studio,</span>
            </span>
            <span className="mask-line">
              <span className="sv-line block font-medium italic text-olive">every stage.</span>
            </span>
          </h2>
        </div>
        <p className="sv-fade max-w-sm text-[0.95rem] leading-relaxed text-ink/70 md:pb-3 md:text-right md:text-[1rem]">
          Architecture, interiors and landscape — and the planning, building and finishing in
          between. One team from the first site visit to the day you move in.
        </p>
      </div>

      <div className="mt-12 px-5 md:mt-20 md:grid md:grid-cols-2 md:gap-12 md:px-10 lg:gap-20">
        {/* Sticky image stack — desktop only */}
        <div className="hidden md:block">
          <div className="sticky top-[13svh] h-[74svh] overflow-hidden rounded-b-[44px] bg-ink shadow-[0_30px_60px_-30px_rgba(28,35,29,0.5)]">
            {services.map((s) => (
              <div key={s.num} className="sv-img absolute inset-0 overflow-hidden">
                <Image
                  src={unsplash(s.photo, 1600)}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[60] h-2/5 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent" />
            <div className="pointer-events-none absolute inset-x-7 bottom-7 z-[61] flex items-end justify-between text-bone lg:inset-x-9 lg:bottom-9">
              <div className="flex items-end gap-2">
                <span className="relative block h-[1em] overflow-hidden font-serif text-[4.2vw] font-semibold leading-none tracking-[-0.04em]">
                  <span className="sv-num block">
                    {services.map((s) => (
                      <span key={s.num} className="block h-[1em]">
                        {pad(s.num)}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="label pb-1 opacity-70">/ 08</span>
              </div>
              <span className="label relative block h-[1.2em] overflow-hidden text-right">
                <span className="sv-cap block">
                  {services.map((s) => (
                    <span key={s.num} className="block h-[1.2em] leading-[1.2em] opacity-80">
                      {s.name}
                    </span>
                  ))}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Desktop list */}
        <ol className="hidden border-t border-ink/15 md:block">
          {services.map((s) => (
            <li
              key={s.num}
              className="sv-row relative flex min-h-[40svh] flex-col justify-center border-b border-ink/15 py-14"
            >
              <span className="sv-bar absolute inset-x-0 -top-px h-[2px] origin-left bg-olive" />
              <div className="sv-row-in">
                <div className="flex items-baseline gap-6">
                  <span className="label w-10 shrink-0 text-olive">{pad(s.num)}</span>
                  <h3 className="text-[2.9vw] leading-[1.04] tracking-[-0.03em]">{s.name}</h3>
                </div>
                <p className="mt-4 max-w-md pl-16 text-[1rem] leading-relaxed text-ink/70">
                  {s.short}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2 pl-16">
                  {s.chips.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-ink/20 px-3 py-1.5 text-[0.72rem] font-semibold tracking-[0.04em] text-ink/75"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {/* Mobile: a sticky stack of cards, each sliding over the last */}
        <ol className="md:hidden">
          {services.map((s, i) => {
            const dark = i % 2 === 0;
            return (
              <li
                key={s.num}
                style={{ top: 76 + 8 * i }}
                className={`sv-card sticky mb-12 flex h-[calc(100svh-206px)] min-h-[470px] origin-top flex-col overflow-hidden rounded-b-[34px] rounded-t-[10px] shadow-[0_-10px_24px_-16px_rgba(28,35,29,0.4)] last:mb-0 ${
                  dark ? "bg-moss text-bone" : "bg-wash text-ink ring-1 ring-ink/10"
                }`}
              >
                <div className="relative h-[48%] shrink-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={unsplash(s.photo, 900)}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    className="sv-cimg h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/45 to-transparent" />
                  <span className="label absolute left-4 top-4 rounded-full bg-ink/55 px-3 py-1.5 text-[0.62rem] text-bone">
                    {pad(s.num)} <span className="opacity-60">/ {pad(services.length)}</span>
                  </span>
                </div>
                <div className="flex min-h-0 flex-1 flex-col px-5 pb-6 pt-5">
                  <h3 className="text-[9.4vw] leading-[1.02] tracking-[-0.035em]">
                    <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                      <span className="sv-cline block">{s.name}</span>
                    </span>
                  </h3>
                  <p
                    className={`sv-cfade mt-3 text-[0.9rem] leading-relaxed ${
                      dark ? "text-bone/75" : "text-ink/70"
                    }`}
                  >
                    {s.short}
                  </p>
                  <ul className="sv-cfade mt-auto flex flex-wrap gap-1.5 pt-4">
                    {s.chips.slice(0, 4).map((c) => (
                      <li
                        key={c}
                        className={`rounded-full border px-2.5 py-1 text-[0.66rem] font-semibold tracking-[0.04em] ${
                          dark ? "border-bone/25 text-bone/80" : "border-ink/20 text-ink/75"
                        }`}
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sv-cdim pointer-events-none absolute inset-0 bg-ink opacity-0" />
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex flex-col items-start gap-5 px-5 pb-24 pt-4 md:flex-row md:items-center md:justify-between md:px-10 md:pb-36 md:pt-16">
        <p className="max-w-md font-serif text-[6.5vw] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[2.2vw]">
          Not sure which you need?{" "}
          <span className="font-medium italic text-olive">Start with a conversation.</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <SmartLink href="/services" className="group label inline-flex items-center gap-4 text-ink">
            <span className="transition-transform duration-500 group-hover:-translate-x-1">
              All services in detail
            </span>
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-ink/30 transition-colors duration-500 group-hover:border-moss group-hover:bg-moss group-hover:text-bone">
              <span
                aria-hidden
                className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-[300%]"
              >
                →
              </span>
              <span
                aria-hidden
                className="absolute -translate-x-[300%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0"
              >
                →
              </span>
            </span>
          </SmartLink>
          <SmartLink
            href="/contact"
            className="btn-sweep rounded-full label inline-flex items-center gap-2.5 bg-moss px-7 py-4 text-bone"
          >
            Book a consultation{" "}
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
