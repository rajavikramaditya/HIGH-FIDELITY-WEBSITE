"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGsap, onPageReady } from "@/lib/gsap";
import { services, servicesPage } from "@/lib/services";
import { unsplash } from "@/lib/site";
import SmartLink from "@/components/ui/SmartLink";
import Footer from "@/components/chrome/Footer";

const pad = (n: number) => String(n).padStart(2, "0");
const LABEL = "font-semibold uppercase tracking-[0.14em]";

export default function ServicesPage() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || services.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % services.length), 3200);
    return () => clearInterval(id);
  }, [held]);

  const current = services[active] ?? services[0];

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    gsap.set(q(".sx-hline"), { y: 0, yPercent: 110 });
    gsap.set(q(".sx-hfade, .sx-idx"), { autoAlpha: 0, y: 18 });
    gsap.set(q(".sx-harch"), { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(q(".sx-harch-img"), { scale: 1.25 });

    const intro = gsap
      .timeline({ paused: true })
      .to(
        q(".sx-harch"),
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.6,
          ease: "expo.inOut",
          clearProps: "clipPath",
        },
        0.1,
      )
      .to(q(".sx-harch-img"), { scale: 1, duration: 2, ease: "expo.out" }, 0.3)
      .to(
        q(".sx-hline"),
        { yPercent: 0, duration: 1.3, stagger: 0.1, ease: "expo.out", clearProps: "transform" },
        0,
      )
      .to(
        q(".sx-hfade"),
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
        },
        0.35,
      )
      .to(
        q(".sx-idx"),
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "expo.out",
          clearProps: "transform",
        },
        0.55,
      );

    const rail = q(".sx-rail-item") as HTMLElement[];

    (q(".sx-ch") as HTMLElement[]).forEach((chapter, i) => {
      const lines = chapter.querySelectorAll(".sx-line");
      const fades = chapter.querySelectorAll(".sx-fade");
      gsap.set(lines, { y: 0, yPercent: 110 });
      gsap.set(fades, { autoAlpha: 0, y: 22 });

      gsap
        .timeline({ scrollTrigger: { trigger: chapter, start: "top 75%", once: true } })
        .to(lines, {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.08,
          ease: "expo.out",
          clearProps: "transform",
        })
        .to(
          fades,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.05,
            ease: "expo.out",
            clearProps: "transform",
          },
          0.25,
        );

      const frame = chapter.querySelector(".sx-frame");
      const par = chapter.querySelector(".sx-par");

      gsap.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: frame, start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        par,
        { scale: 1.25 },
        {
          scale: 1,
          duration: 1.9,
          ease: "expo.out",
          scrollTrigger: { trigger: frame, start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        par,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        chapter.querySelector(".sx-num"),
        { yPercent: 20 },
        {
          yPercent: -20,
          ease: "none",
          scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      ScrollTrigger.create({
        trigger: chapter,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (!self.isActive) return;
          rail.forEach((item, j) => {
            item.dataset.on = j === i ? "1" : "0";
          });
        },
      });
    });

    gsap.fromTo(
      q(".sx-model"),
      { autoAlpha: 0, y: 60 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".sx-models")[0], start: "top 75%", once: true },
      },
    );
    gsap.fromTo(
      q(".sx-mline"),
      { y: 0, yPercent: 110 },
      {
        yPercent: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".sx-models")[0], start: "top 80%", once: true },
      },
    );
    gsap.fromTo(
      q(".sx-consult"),
      { autoAlpha: 0, y: 50, scale: 0.97 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".sx-consult")[0], start: "top 88%", once: true },
      },
    );

    return onPageReady(() => intro.play());
  }, root);

  return (
    <main ref={root} className="text-ink">
      <section
        id="services-intro"
        className="px-5 pb-16 pt-32 md:px-10 md:pb-24 md:pt-[max(7.5rem,min(11rem,18svh))]"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-12">
          <div className="md:col-span-7">
            <p className="sx-hfade label mb-5 text-olive md:mb-7">
              {servicesPage.hero.eyebrow} — {pad(services.length)}
            </p>
            <h1 className="text-[15vw] leading-[0.95] tracking-[-0.045em] md:text-[min(8.4vw,17svh)]">
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="sx-hline block">{servicesPage.hero.title}</span>
              </span>
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="sx-hline block font-medium italic text-olive">
                  {servicesPage.hero.titleItalic}
                </span>
              </span>
            </h1>
            <p className="sx-hfade mt-8 max-w-md text-[1rem] leading-relaxed text-ink/70 md:mt-[min(2.5rem,4svh)] md:text-[1.08rem]">
              {servicesPage.hero.intro}
            </p>
          </div>

          <div className="relative w-full md:col-span-5 md:flex md:justify-end">
            <div className="sx-harch relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-b-[28px] rounded-t-[999px] bg-ink/10 md:w-[min(100%,26rem,46svh)] md:max-w-none">
              {services.map((s, i) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={s.slug}
                  src={unsplash(s.photo, 1000)}
                  alt={i === active ? s.alt : ""}
                  loading={i < 2 ? "eager" : "lazy"}
                  className={`sx-harch-img absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-linen md:inset-x-5 md:bottom-5">
                <a
                  href={`#${current.slug}`}
                  className={`rounded-full bg-linen/90 px-4 py-2 text-[0.64rem] ${LABEL} text-moss backdrop-blur-sm transition-colors hover:bg-linen`}
                >
                  {pad(current.num)} · {current.name}
                </a>
                <span className={`text-[0.64rem] ${LABEL} tabular-nums text-linen/85`}>
                  {pad(active + 1)} / {pad(services.length)}
                </span>
              </div>
            </div>
            <span
              aria-hidden
              className="pointer-events-none absolute -left-6 top-10 hidden h-24 w-px bg-ink/20 md:block"
            />
            <span
              aria-hidden
              className={`pointer-events-none absolute -left-12 top-[7.5rem] hidden -rotate-90 text-[0.58rem] ${LABEL} text-ink/40 md:block`}
            >
              {servicesPage.hero.eyebrow}
            </span>
          </div>
        </div>

        <ol className="mt-12 grid grid-cols-1 border-t border-ink/15 md:mt-20 md:grid-cols-2 md:gap-x-16">
          {services.map((s, i) => (
            <li
              key={s.slug}
              className="sx-idx border-b border-ink/15"
              onMouseEnter={() => {
                setHeld(true);
                setActive(i);
              }}
              onMouseLeave={() => setHeld(false)}
            >
              <a href={`#${s.slug}`} className="group flex items-center gap-5 py-4 md:py-5">
                <span className={`w-7 text-[0.66rem] ${LABEL} text-olive`}>{pad(s.num)}</span>
                <span className="flex-1 font-serif text-[1.15rem] font-semibold tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2 md:text-[1.45rem]">
                  {s.name}
                </span>
                <span
                  aria-hidden
                  className="text-ink/40 transition-transform duration-500 group-hover:translate-y-1 group-hover:text-olive"
                >
                  ↓
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <div
        id="service-chapters"
        className="md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 md:px-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16"
      >
        <nav aria-label="Services" className="hidden md:block">
          <ol className="sticky top-32 border-l border-ink/15">
            {services.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  data-on="0"
                  className={`sx-rail-item group relative block py-2 pl-5 text-[0.7rem] ${LABEL} text-ink/40 transition-colors duration-500 hover:text-ink data-[on=1]:text-ink`}
                >
                  <span className="absolute -left-px top-0 h-full w-[2px] origin-top scale-y-0 bg-olive transition-transform duration-500 group-data-[on=1]:scale-y-100" />
                  {pad(s.num)} {s.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div>
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="sx-ch scroll-mt-24 border-t border-ink/15 px-5 py-16 md:px-0 md:py-28"
            >
              <div className="relative">
                <span
                  aria-hidden
                  className="sx-num pointer-events-none absolute -top-[0.25em] right-0 font-serif text-[34vw] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(74,86,52,0.28)] md:text-[13vw]"
                >
                  {pad(s.num)}
                </span>
                <p className={`sx-fade text-[0.7rem] ${LABEL} text-olive`}>
                  {servicesPage.chapters.serviceLabel} {pad(s.num)}
                </p>
                <h2 className="relative mt-3 max-w-[14ch] text-[11vw] leading-[1] tracking-[-0.04em] md:text-[5vw]">
                  <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                    <span className="sx-line block">{s.name}</span>
                  </span>
                </h2>
              </div>

              <div
                className={`mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-2 md:gap-12 lg:gap-16 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="sx-frame relative aspect-[4/5] overflow-hidden rounded-b-[32px] bg-ink/10 md:rounded-b-[48px]">
                  <div className="sx-par absolute inset-x-0 -bottom-[8%] -top-[8%]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={unsplash(s.photo, 1400)}
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <p className="sx-fade text-[1.08rem] leading-relaxed text-ink/80 md:text-[1.2rem]">
                    {s.intro}
                  </p>

                  <p className={`sx-fade mt-10 text-[0.66rem] ${LABEL} text-olive`}>
                    {servicesPage.chapters.includedLabel}
                  </p>
                  <ul className="mt-4 border-t border-ink/15">
                    {s.included.map((item, j) => (
                      <li
                        key={item}
                        className="sx-fade flex items-baseline gap-4 border-b border-ink/15 py-3 text-[0.98rem]"
                      >
                        <span className={`w-6 text-[0.6rem] ${LABEL} text-ink/35`}>
                          {pad(j + 1)}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className={`sx-fade mt-10 text-[0.66rem] ${LABEL} text-olive`}>
                    {servicesPage.chapters.goodForLabel}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.goodFor.map((g) => (
                      <span
                        key={g}
                        className="sx-fade rounded-full border border-ink/20 px-3.5 py-1.5 text-[0.8rem] font-semibold text-ink/75"
                      >
                        {g}
                      </span>
                    ))}
                  </div>

                  <SmartLink
                    href="/contact"
                    className="sx-fade btn-sweep label mt-10 inline-flex w-fit items-center gap-2.5 rounded-full bg-moss px-6 py-3.5 text-bone"
                  >
                    {servicesPage.chapters.button} {s.name.toLowerCase()}{" "}
                    <span className="btn-arrow" aria-hidden>
                      →
                    </span>
                  </SmartLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section
        id="ways-to-work"
        className="sx-models relative z-10 mt-10 rounded-t-[32px] bg-paper px-4 pb-24 pt-20 text-ink md:mt-20 md:rounded-t-[56px] md:px-10 md:pb-32 md:pt-32"
      >
        <p className="label mb-5 text-olive md:mb-7">{servicesPage.ways.eyebrow}</p>
        <h2 className="max-w-[18ch] text-[10vw] leading-[1] tracking-[-0.04em] md:text-[4.6vw]">
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <span className="sx-mline block">{servicesPage.ways.title}</span>
          </span>
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <span className="sx-mline block font-medium italic text-olive">
              {servicesPage.ways.titleItalic}
            </span>
          </span>
        </h2>

        <ol className="mt-12 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
          {servicesPage.models.map((m, i) => (
            <li
              key={m.title}
              className="sx-model group flex flex-col rounded-[24px] border border-ink/10 bg-linen p-6 shadow-[0_24px_60px_-40px_rgba(28,35,29,0.45)] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-[0_34px_70px_-36px_rgba(28,35,29,0.5)] md:rounded-[28px] md:p-8"
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-[0.62rem] ${LABEL} tabular-nums text-olive transition-colors duration-500 group-hover:border-moss group-hover:bg-moss group-hover:text-linen`}
              >
                {pad(i + 1)}
              </span>
              <h3 className="mt-6 text-[1.6rem] leading-[1.1] tracking-[-0.03em] md:text-[1.9rem]">
                {m.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{m.line}</p>
              <ul className="mt-8 flex-1 space-y-2.5 border-t border-ink/10 pt-6">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.92rem] text-ink/80">
                    <span aria-hidden className="text-olive">
                      —
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="sx-consult relative mt-14 overflow-hidden rounded-[24px] border border-olive/25 bg-linen px-6 py-9 text-ink shadow-[0_30px_80px_-44px_rgba(28,35,29,0.5)] md:mt-20 md:rounded-[32px] md:px-14 md:py-14">
          <svg
            aria-hidden
            viewBox="0 0 200 240"
            className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-48 text-olive/15 md:-bottom-20 md:right-[30%] md:h-72 md:w-60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M10 240V100a90 90 0 0 1 180 0v140" />
            <path d="M40 240V104a60 60 0 0 1 120 0v136" />
          </svg>
          <div className="relative flex flex-col items-start gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
            <p className="max-w-xl font-serif text-[7.4vw] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[2.6vw]">
              {servicesPage.consult.question}{" "}
              <span className="font-medium italic text-olive">{servicesPage.consult.answer}</span>
            </p>
            <SmartLink
              href="/contact"
              className="btn-sweep label inline-flex shrink-0 items-center gap-2.5 rounded-full bg-moss px-7 py-4 text-linen [--sweep:var(--olive)]"
            >
              {servicesPage.consult.button}{" "}
              <span className="btn-arrow" aria-hidden>
                →
              </span>
            </SmartLink>
          </div>
        </div>
      </section>

      <Footer cta={false} />
    </main>
  );
}
