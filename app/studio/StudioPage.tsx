"use client";

import { useRef, useState } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGsap, onPageReady } from "@/lib/gsap";
import { FadeUp, SplitReveal, WordWash } from "@/components/ui/motion";
import SmartLink from "@/components/ui/SmartLink";
import Footer from "@/components/chrome/Footer";
import StorySection from "@/components/home/StorySection";
import FoundersSection from "@/components/studio/FoundersSection";
import { studioPage } from "@/lib/studio";
import { testimonials } from "@/lib/site";

const LABEL = "font-semibold uppercase tracking-[0.14em]";

/** Positions of the six drifting photos behind the statement. */
const SCATTER = [
  { cls: "left-[3%] top-[4%] w-[28vw] aspect-[4/5] md:left-[4%] md:top-[10%] md:w-[13vw]", s: 1.2 },
  { cls: "right-[4%] top-[2%] w-[24vw] aspect-square md:right-[7%] md:top-[6%] md:w-[11vw]", s: 0.6 },
  { cls: "left-[6%] bottom-[3%] w-[26vw] aspect-[3/4] md:left-[11%] md:bottom-[9%] md:w-[11vw]", s: 0.9 },
  { cls: "right-[3%] bottom-[5%] w-[34vw] aspect-[4/3] md:right-[4%] md:bottom-[14%] md:w-[16vw]", s: 1.4 },
  { cls: "hidden md:block md:left-[36%] md:top-[3%] md:w-[8vw] aspect-[4/3]", s: 0.4 },
  { cls: "hidden md:block md:right-[31%] md:bottom-[2%] md:w-[9vw] aspect-[4/5]", s: 1 },
];

const DISC_META = [
  { n: "01", href: "/services#architecture" },
  { n: "02", href: "/services#interior-design" },
  { n: "03", href: "/services#landscape" },
];

export default function StudioPage() {
  const { hero, statement, disciplines, principles } = studioPage;
  const heroPhotos = [hero.photo1, hero.photo2, hero.photo3, hero.photo4, hero.photo5];
  const scatterPhotos = [
    statement.photo1,
    statement.photo2,
    statement.photo3,
    statement.photo4,
    statement.photo5,
    statement.photo6,
  ];
  const discs = [
    { ...DISC_META[0], t: disciplines.d1Name, d: disciplines.d1Text, img: disciplines.d1Image },
    { ...DISC_META[1], t: disciplines.d2Name, d: disciplines.d2Text, img: disciplines.d2Image },
    { ...DISC_META[2], t: disciplines.d3Name, d: disciplines.d3Text, img: disciplines.d3Image },
  ];
  const cards = [
    { t: principles.p1Title, d: principles.p1Text, img: principles.p1Image },
    { t: principles.p2Title, d: principles.p2Text, img: principles.p2Image },
    { t: principles.p3Title, d: principles.p3Text, img: principles.p3Image },
    { t: principles.p4Title, d: principles.p4Text, img: principles.p4Image },
  ];

  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const stage = q(".sv-stage")[0];
    const slot = q(".sv-slot")[0];
    const full = q(".sv-full")[0];
    if (!stage || !slot || !full) return;

    /** The hero's centre photo starts cropped to the slot it replaces. */
    const slotClip = () => {
      const s = stage.getBoundingClientRect();
      const t = slot.getBoundingClientRect();
      const top = t.top - s.top;
      const left = t.left - s.left;
      return `inset(${top}px ${s.width - left - t.width}px ${s.height - top - t.height}px ${left}px round 14px)`;
    };
    gsap.set(full, { clipPath: slotClip() });

    const words = SplitText.create(q(".sv-word"), { type: "chars", mask: "chars" });
    gsap.set(words.masks, { padding: "0.2em 0.14em 0.06em", margin: "-0.2em -0.14em -0.06em" });

    const intro = gsap
      .timeline({ paused: true })
      .from(words.chars, { yPercent: 115, duration: 1.4, stagger: 0.04, ease: "expo.out" })
      .from(
        q(".sv-thumb, .sv-full-in"),
        {
          yPercent: 30,
          autoAlpha: 0,
          duration: 1.3,
          stagger: { each: 0.08, from: "center" },
          ease: "expo.out",
        },
        0.25,
      )
      .from(
        q(".sv-hero-fade"),
        { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.08, ease: "power2.out" },
        0.6,
      );

    const copy = q(".sv-copy > *");
    gsap.set(copy, { yPercent: 40, autoAlpha: 0 });
    const left = q(".sv-thumb[data-side='l']");
    const right = q(".sv-thumb[data-side='r']");

    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".sv-hero",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      .fromTo(
        full,
        { clipPath: slotClip },
        { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 1, ease: "power2.inOut" },
        0,
      )
      .fromTo(q(".sv-full-img"), { scale: 1.3 }, { scale: 1, duration: 1, ease: "power2.inOut" }, 0)
      .to(left, { xPercent: -160, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, 0)
      .to(right, { xPercent: 160, autoAlpha: 0, duration: 0.7, stagger: 0.05 }, 0)
      .to(q(".sv-word-1"), { xPercent: -35, autoAlpha: 0, duration: 0.6 }, 0)
      .to(q(".sv-word-2"), { xPercent: 35, autoAlpha: 0, duration: 0.6 }, 0)
      .to(q(".sv-hero-fade"), { autoAlpha: 0, duration: 0.3 }, 0)
      .to(q(".sv-shade"), { opacity: 1, duration: 0.4 }, 0.6)
      .to(copy, { yPercent: 0, autoAlpha: 1, duration: 0.35, stagger: 0.08 }, 0.72)
      .to({}, { duration: 0.25 });

    q(".sv-sc").forEach((card) => {
      const speed = Number((card as HTMLElement).dataset.speed) || 1;
      gsap.fromTo(
        card,
        { yPercent: 45 * speed },
        {
          yPercent: -45 * speed,
          ease: "none",
          scrollTrigger: { trigger: ".sv-scatter", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.fromTo(
        card.querySelector("img"),
        { scale: 1.35 },
        { scale: 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 92%" } },
      );
      gsap.fromTo(
        card,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: "expo.inOut",
          scrollTrigger: { trigger: card, start: "top 92%" },
        },
      );
    });

    gsap.fromTo(
      q(".sv-disc"),
      { clipPath: "inset(100% 0% 0% 0% round 24px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        duration: 1.3,
        stagger: 0.12,
        ease: "expo.inOut",
        scrollTrigger: { trigger: ".sv-discs", start: "top 80%" },
        clearProps: "clipPath",
      },
    );

    const stack = q(".sv-pc");
    stack.forEach((card, i) => {
      const next = stack[i + 1];
      if (!next) return;
      const inner = card.querySelector(".sv-pc-in");
      const top = parseFloat(getComputedStyle(next).top) || 0;
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: next, start: "top bottom", end: `top ${top}px`, scrub: true },
        })
        .to(inner, { scale: 0.92, duration: 1 }, 0)
        .to(card.querySelector(".sv-pc-dim"), { opacity: 0.55, duration: 1 }, 0);
    });

    const lightTone = { backgroundColor: "#f4f1e8", color: "#2e3a2f" };
    const darkTone = { backgroundColor: "#2e3a2f", color: "#f4f1e8" };
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".sv-testi", start: "top 85%", end: "bottom 15%", scrub: true },
      })
      .fromTo(".sv-testi", lightTone, { ...darkTone, duration: 1 })
      .fromTo(".sv-wash", { opacity: 1 }, { opacity: 0, duration: 0.6 }, 0)
      .to({}, { duration: 1.6 })
      .fromTo(".sv-testi", darkTone, { ...lightTone, duration: 1, immediateRender: false })
      .fromTo(".sv-wash", { opacity: 0 }, { opacity: 1, duration: 1, immediateRender: false }, "<");

    return onPageReady(() => intro.play());
  }, root);

  return (
    <main ref={root} className="text-ink">
      <section id="hero" className="sv-hero relative h-[250svh]">
        <div className="sv-stage sticky top-0 h-[100svh] overflow-hidden">
          <p
            className={`sv-hero-fade absolute left-4 top-28 text-[0.68rem] ${LABEL} text-stone md:left-8 md:top-32 md:text-[0.74rem]`}
          >
            {hero.place}
          </p>
          <p
            className={`sv-hero-fade absolute right-4 top-28 hidden text-right text-[0.68rem] ${LABEL} text-stone md:right-8 md:top-32 md:block md:text-[0.74rem]`}
          >
            {hero.disciplines}
          </p>

          <h1 className="display absolute inset-x-0 top-[22svh] flex flex-col items-center leading-[0.86] tracking-[-0.05em] text-[24vw] md:top-[17svh] md:flex-row md:justify-center md:gap-[0.22em] md:text-[15vw]">
            <span className="sv-word sv-word-1 inline-block">{hero.titleA}</span>
            <span className="sv-word sv-word-2 inline-block italic text-olive">{hero.titleB}</span>
          </h1>

          <div className="absolute inset-x-4 bottom-[12svh] flex items-end justify-center gap-2 md:inset-x-8 md:bottom-[8svh] md:gap-4">
            {heroPhotos.map((src, i) =>
              i === 2 ? (
                <div key={i} className="sv-slot aspect-[4/3] w-[42vw] shrink-0 md:w-[25vw]" />
              ) : (
                <div
                  key={i}
                  data-side={i < 2 ? "l" : "r"}
                  className={`sv-thumb aspect-[4/5] w-[20vw] shrink-0 overflow-hidden rounded-[14px] bg-ink/10 md:w-[12vw] ${
                    i === 0 || i === heroPhotos.length - 1 ? "hidden md:block" : ""
                  } ${i % 2 ? "mb-6 md:mb-10" : ""}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </div>
              ),
            )}
          </div>

          <div className="sv-full absolute inset-0 overflow-hidden">
            <div className="sv-full-in absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroPhotos[2]}
                alt={hero.photo3Alt}
                className="sv-full-img h-full w-full object-cover"
              />
            </div>
            <div className="sv-shade pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/10 opacity-0" />
            <div className="sv-copy absolute inset-x-4 bottom-10 grid grid-cols-1 gap-6 text-linen md:inset-x-8 md:bottom-14 md:grid-cols-12 md:items-end">
              <h2 className="display text-[16vw] leading-[0.88] tracking-[-0.045em] md:col-span-7 md:text-[8.4vw]">
                {hero.line}
              </h2>
              <p className="max-w-md text-[0.98rem] leading-relaxed text-linen/85 md:col-span-4 md:col-start-9 md:text-[1.05rem]">
                {hero.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="statement"
        className="sv-scatter relative overflow-clip px-4 py-[24svh] md:px-8 md:py-[30svh]"
      >
        {SCATTER.map((spot, i) => (
          <div
            key={i}
            aria-hidden
            data-speed={spot.s}
            className={`sv-sc absolute overflow-hidden rounded-[12px] bg-ink/10 ${spot.cls}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={scatterPhotos[i]} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
        <p
          className={`relative mb-8 text-center text-[0.68rem] ${LABEL} text-stone md:mb-10 md:text-[0.74rem]`}
        >
          {statement.eyebrow}
        </p>
        <WordWash
          as="h2"
          className="relative mx-auto max-w-[17ch] text-center text-[8.6vw] font-medium leading-[1.06] tracking-[-0.035em] md:max-w-[20ch] md:text-[4.4vw]"
        >
          {statement.text}
        </WordWash>
      </section>

      <section id="disciplines" className="px-3 pb-24 md:px-4 md:pb-36">
        <div className="mb-10 flex flex-col gap-5 px-1 md:mb-14 md:flex-row md:items-end md:justify-between md:px-4">
          <div>
            <p className={`mb-5 text-[0.68rem] ${LABEL} text-stone md:text-[0.74rem]`}>
              {disciplines.eyebrow}
            </p>
            <SplitReveal
              as="h2"
              type="chars"
              className="display text-[12vw] leading-[0.92] tracking-[-0.04em] md:text-[5.6vw]"
            >
              {disciplines.title}
            </SplitReveal>
          </div>
          <p className="max-w-sm text-[0.98rem] leading-relaxed text-ink/70 md:pb-2 md:text-right">
            {disciplines.text}
          </p>
        </div>

        <div className="sv-discs flex flex-col gap-3 md:h-[78svh] md:flex-row md:gap-3">
          {discs.map((d, i) => {
            const on = active === i;
            return (
              <article
                key={d.n}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`sv-disc group/d relative h-[62svh] overflow-hidden rounded-[24px] bg-ink text-linen transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)] md:h-auto md:min-w-0 ${
                  on ? "md:flex-[2.6]" : "md:flex-[1]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.img}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    on ? "md:scale-100" : "md:scale-110"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/20 transition-opacity duration-700 ${
                    on ? "" : "md:bg-ink/40"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 bg-ink/35 transition-opacity duration-700 ${
                    on ? "opacity-0" : "opacity-0 md:opacity-100"
                  }`}
                />
                <span className={`absolute left-5 top-5 text-[0.68rem] ${LABEL} text-linen/80 md:left-7 md:top-7`}>
                  {d.n}
                </span>
                <h3
                  aria-hidden
                  className={`display absolute bottom-7 left-6 hidden text-[2.2vw] leading-none tracking-[-0.03em] transition-opacity duration-500 [writing-mode:vertical-rl] rotate-180 md:block ${
                    on ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  {d.t}
                </h3>
                <div
                  className={`absolute inset-x-5 bottom-5 transition duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] md:inset-x-8 md:bottom-8 ${
                    on
                      ? "md:translate-y-0 md:opacity-100 md:delay-300"
                      : "md:pointer-events-none md:translate-y-6 md:opacity-0"
                  }`}
                >
                  <h3 className="display text-[11vw] leading-[0.95] tracking-[-0.04em] md:text-[4.2vw]">
                    {d.t}
                  </h3>
                  <div className="mt-4 flex flex-col gap-5 md:mt-5 md:flex-row md:items-end md:justify-between md:gap-10">
                    <p className="max-w-md text-[0.95rem] leading-relaxed text-linen/80 md:text-base">
                      {d.d}
                    </p>
                    <SmartLink
                      href={d.href}
                      className={`group/l flex w-fit shrink-0 items-center gap-4 text-[0.7rem] ${LABEL} text-linen`}
                    >
                      <span className="transition-transform duration-500 group-hover/l:-translate-x-1">
                        {disciplines.linkLabel}
                      </span>
                      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-linen/40 transition-colors duration-500 group-hover/l:border-linen group-hover/l:bg-linen group-hover/l:text-moss">
                        <span
                          aria-hidden
                          className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/l:translate-x-[300%]"
                        >
                          →
                        </span>
                        <span
                          aria-hidden
                          className="absolute -translate-x-[300%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/l:translate-x-0"
                        >
                          →
                        </span>
                      </span>
                    </SmartLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <StorySection full />

      <section id="why-us" className="px-3 pb-24 pt-24 md:px-4 md:pb-36 md:pt-36">
        <div className="mb-10 px-1 md:mb-16 md:px-4">
          <p className={`mb-5 text-[0.68rem] ${LABEL} text-stone md:text-[0.74rem]`}>
            {principles.eyebrow}
          </p>
          <SplitReveal
            as="h2"
            type="chars"
            className="display text-[12vw] leading-[0.92] tracking-[-0.04em] md:text-[5.6vw]"
          >
            {principles.title}
          </SplitReveal>
        </div>

        <div className="relative">
          {cards.map((card, i) => (
            <div
              key={i}
              className="sv-pc sticky mb-4 md:mb-6"
              style={{ top: `calc(5.5rem + ${0.9 * i}rem)` }}
            >
              <div
                className={`sv-pc-in relative grid h-[76svh] origin-top grid-rows-[36%_1fr] overflow-hidden rounded-[24px] md:h-[72svh] md:grid-cols-2 md:grid-rows-1 md:rounded-[32px] ${
                  i % 2 ? "bg-ink text-linen" : "bg-moss text-linen"
                }`}
                style={
                  i % 2
                    ? undefined
                    : {
                        backgroundImage:
                          "radial-gradient(ellipse at top left, rgba(118,128,80,0.45), transparent 60%)",
                      }
                }
              >
                <div className="relative overflow-hidden md:order-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.img} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex min-h-0 flex-col justify-between p-6 pb-7 md:p-12">
                  <div className={`flex items-center justify-between text-[0.68rem] ${LABEL} text-linen/60`}>
                    <span>{principles.cardLabel}</span>
                    <span>
                      0{i + 1} / 0{cards.length}
                    </span>
                  </div>
                  <div>
                    <span className="display block text-[13vw] leading-none text-linen/15 md:text-[8vw]">
                      0{i + 1}
                    </span>
                    <h3 className="display mt-1 text-[8.4vw] leading-[0.95] tracking-[-0.035em] md:mt-4 md:text-[3.8vw]">
                      {card.t}
                    </h3>
                    <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-linen/75 md:mt-6 md:text-[1.05rem]">
                      {card.d}
                    </p>
                  </div>
                </div>
                <div className="sv-pc-dim pointer-events-none absolute inset-0 bg-ink opacity-0" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <FoundersSection />

      <section
        id="testimonials"
        className="sv-testi relative isolate px-4 py-28 text-ink md:px-8 md:py-44"
        style={{ backgroundColor: "#f4f1e8" }}
      >
        <div
          className="sv-wash pointer-events-none absolute inset-0 -z-10"
          style={{ backgroundImage: "var(--wash)" }}
        />
        <SplitReveal as="h2" type="chars" className="display mb-14 text-[13vw] md:mb-20 md:text-[6.5vw]">
          {studioPage.testimonials.title}
        </SplitReveal>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {testimonials.map((t) => (
            <FadeUp key={t.by} className="flex flex-col justify-between gap-8 border-t border-current/25 pt-6">
              <p className="display text-[7.5vw] leading-[1.08] md:text-[2.1vw]">“{t.quote}”</p>
              <p className="label opacity-60">{t.by}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
