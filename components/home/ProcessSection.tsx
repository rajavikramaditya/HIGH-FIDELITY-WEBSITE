"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGsap, gsap } from "@/lib/gsap";
import { processSteps, unsplash } from "@/lib/site";

export default function ProcessSection() {
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    gsap.set(q(".pr-hline"), { y: 0, yPercent: 110 });
    gsap.set(q(".pr-hfade"), { autoAlpha: 0, y: 16 });

    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top 75%", once: true } })
      .to(q(".pr-hline"), {
        yPercent: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        clearProps: "transform",
      })
      .to(
        q(".pr-hfade"),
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

    q(".pr-row").forEach((row) => {
      gsap
        .timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true } })
        .fromTo(
          row.querySelector(".pr-rule"),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "expo.inOut" },
          0,
        )
        .fromTo(
          row.querySelectorAll(".pr-rin"),
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            stagger: 0.06,
            ease: "expo.out",
            clearProps: "transform",
          },
          0.15,
        )
        .fromTo(
          row.querySelector(".pr-thumb"),
          { autoAlpha: 0, scale: 1.14 },
          { autoAlpha: 1, scale: 1, duration: 1.1, ease: "expo.out" },
          0.2,
        );
    });
  }, root);

  return (
    <section
      id="process"
      ref={root}
      className="relative z-20 bg-bone px-5 py-24 text-ink md:px-10 md:py-36"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16">
        <div>
          <p className="pr-hfade label mb-5 text-olive md:mb-7">How we work — Process</p>
          <h2 className="text-[11vw] leading-[1] tracking-[-0.04em] md:text-[5.6vw]">
            <span className="mask-line">
              <span className="pr-hline block">From first visit</span>
            </span>
            <span className="mask-line">
              <span className="pr-hline block font-medium italic text-olive">to front door.</span>
            </span>
          </h2>
        </div>
        <p className="pr-hfade max-w-sm text-[0.95rem] leading-relaxed text-ink/70 md:pb-3 md:text-right md:text-[1rem]">
          Six clear steps, one team from start to finish — you always know what happens next, and
          when.
        </p>
      </div>

      <div className="relative mt-14 md:mt-24">
        <ol>
          {processSteps.map((s) => (
            <li key={s.num} className="pr-row group relative">
              <span className="pr-rule absolute inset-x-0 top-0 block h-px origin-left bg-ink/20" />
              <span className="absolute inset-x-0 top-0 hidden h-px origin-left scale-x-0 bg-olive transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100 md:block" />
              <div className="grid grid-cols-[auto_1fr_auto] items-start gap-x-4 py-7 md:grid-cols-[4.5rem_minmax(0,1.1fr)_minmax(0,0.9fr)_7rem_min(17vw,260px)] md:items-center md:gap-x-8 md:py-10">
                <span className="pr-rin pt-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-olive md:pt-0 md:text-[0.8rem]">
                  {s.num}
                </span>
                <div className="min-w-0">
                  <h3 className="pr-rin text-[7.6vw] leading-[1.06] tracking-[-0.035em] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] md:text-[3vw] md:group-hover:translate-x-3">
                    {s.title}
                  </h3>
                  <p className="pr-rin mt-2.5 max-w-sm text-[0.9rem] leading-relaxed text-ink/65 md:hidden">
                    {s.text}
                  </p>
                  <p className="pr-rin mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink/50 md:hidden">
                    {s.when}
                  </p>
                </div>
                <div className="pr-thumb relative mt-1 h-[22vw] max-h-[110px] w-[22vw] max-w-[110px] overflow-hidden rounded-b-[18px] bg-ink/10 md:hidden">
                  <Image
                    src={unsplash(s.photo, 400)}
                    alt={s.alt}
                    fill
                    sizes="110px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="pr-rin hidden max-w-md text-[1rem] leading-relaxed text-ink/65 md:block">
                  {s.text}
                </p>
                <p className="pr-rin hidden text-right text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink/55 md:block">
                  {s.when}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
