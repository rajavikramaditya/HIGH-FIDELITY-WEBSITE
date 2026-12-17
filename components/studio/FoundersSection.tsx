"use client";

import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGsap } from "@/lib/gsap";
import { founders, studioPage } from "@/lib/studio";

/** The three founders, each revealed as its arch-topped portrait scrolls up. */
export default function FoundersSection() {
  const copy = studioPage.founders;
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    const intro = SplitText.create(".fr-intro", { type: "lines,chars", mask: "lines" });

    gsap.from(intro.chars, {
      yPercent: 110,
      rotateX: -70,
      transformOrigin: "50% 100% -20px",
      stagger: 0.025,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".fr-head", start: "top 80%", toggleActions: "play none none reverse" },
    });

    gsap.from(".fr-head .fr-fade", {
      autoAlpha: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: { trigger: ".fr-head", start: "top 80%", toggleActions: "play none none reverse" },
    });

    gsap.utils.toArray<HTMLElement>(".fr-row").forEach((row, i) => {
      const q = gsap.utils.selector(row);
      const flipped = i % 2 === 1;

      gsap
        .timeline({ scrollTrigger: { trigger: row, start: "top 90%", end: "top 15%", scrub: 1 } })
        .fromTo(
          q(".fr-media"),
          { clipPath: "inset(26% 22% 26% 22% round 999px 999px 18px 18px)" },
          { clipPath: "inset(0% 0% 0% 0% round 999px 999px 18px 18px)", ease: "power2.inOut" },
          0,
        )
        .fromTo(q(".fr-img"), { scale: 1.45 }, { scale: 1.06, ease: "power2.out" }, 0);

      gsap.fromTo(
        q(".fr-img-wrap"),
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      gsap.fromTo(
        q(".fr-ghost"),
        { xPercent: flipped ? -18 : 18 },
        {
          xPercent: flipped ? 6 : -6,
          ease: "none",
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      gsap.fromTo(
        q(".fr-stamp"),
        { rotation: 0 },
        {
          rotation: 220,
          ease: "none",
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      const name = SplitText.create(q(".fr-name"), { type: "lines,chars", mask: "lines" });
      gsap
        .timeline({
          scrollTrigger: { trigger: row, start: "top 55%", toggleActions: "play none none reverse" },
        })
        .from(q(".fr-roll"), { yPercent: 110, stagger: 0.08, duration: 0.8, ease: "expo.out" }, 0)
        .from(
          name.chars,
          {
            yPercent: 115,
            rotateX: -80,
            transformOrigin: "50% 100% -24px",
            stagger: 0.03,
            duration: 1.1,
            ease: "expo.out",
          },
          0.1,
        )
        .from(q(".fr-rule"), { scaleX: 0, duration: 1.1, ease: "expo.inOut" }, 0.3)
        .from(
          q(".fr-fade"),
          { autoAlpha: 0, y: 18, stagger: 0.08, duration: 0.7, ease: "power2.out" },
          0.55,
        );
    });
  }, root);

  return (
    <section
      ref={root}
      id="founders"
      className="relative overflow-hidden bg-bone px-4 pb-10 pt-24 text-ink md:px-8 md:pb-20 md:pt-36"
    >
      <div className="fr-head mb-16 grid grid-cols-1 gap-6 md:mb-28 md:grid-cols-12">
        <p className="fr-fade label text-stone md:col-span-3 md:pt-4">{copy.eyebrow}</p>
        <h2
          className="fr-intro display text-[14vw] leading-[0.92] md:col-span-9 md:text-[7.4vw]"
          style={{ perspective: "800px" }}
        >
          {copy.titleA}
          <br />
          <span className="italic text-stone">{copy.titleB}</span>
        </h2>
      </div>

      {founders.map((f, i) => {
        const flipped = i % 2 === 1;
        const parts = f.name.replace("Ar. ", "").split(" ");
        const last = parts.pop();
        const first = parts.join(" ");
        return (
          <article
            key={f.name}
            className="fr-row relative grid grid-cols-1 items-center gap-8 py-10 md:grid-cols-12 md:gap-6 md:py-20"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
            >
              <p
                className={`fr-ghost display whitespace-nowrap text-[34vw] leading-none text-transparent md:text-[22vw] ${
                  flipped ? "text-left" : "text-right"
                }`}
                style={{ WebkitTextStroke: "1px rgba(28,35,29,0.13)" }}
              >
                {f.first}
              </p>
            </div>

            <div
              className={`relative w-full max-w-[17rem] sm:max-w-[20rem] md:col-span-4 md:max-w-none ${
                flipped
                  ? "ml-auto mr-6 md:order-2 md:col-start-8 md:mr-0"
                  : "ml-6 md:col-start-2 md:ml-0"
              }`}
            >
              <div className="fr-media relative aspect-[4/5] overflow-hidden rounded-b-[18px] rounded-t-[999px] bg-[#e0e0cd]">
                <div className="fr-img-wrap absolute -inset-y-[8%] inset-x-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.photo}
                    alt={f.name}
                    loading="lazy"
                    className="fr-img h-full w-full object-cover grayscale"
                    style={{ objectPosition: f.pos }}
                  />
                </div>
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
              </div>

              <svg
                viewBox="0 0 120 120"
                aria-hidden
                className={`fr-stamp absolute -bottom-7 h-20 w-20 md:-bottom-8 md:h-28 md:w-28 ${
                  flipped ? "-left-5 md:-left-9" : "-right-5 md:-right-9"
                }`}
              >
                <defs>
                  <path
                    id={`fr-circle-${i}`}
                    d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                  />
                </defs>
                <circle cx="60" cy="60" r="58" fill="#2e3a2f" />
                <text fill="#f4f1e8" fontSize="10.5" letterSpacing="3.2" fontWeight="600">
                  <textPath href={`#fr-circle-${i}`}>{copy.stamp}</textPath>
                </text>
                <text x="60" y="66" textAnchor="middle" fill="#f4f1e8" fontSize="18" fontFamily="serif">
                  0{i + 1}
                </text>
              </svg>
            </div>

            <div
              className={`relative md:col-span-6 ${
                flipped ? "md:order-1 md:col-start-1 md:pr-6" : "md:col-start-7 md:pl-6"
              }`}
            >
              <div className="mb-6 flex items-center gap-4 md:mb-10">
                <span className="block overflow-hidden">
                  <span className="fr-roll label block text-stone">
                    0{i + 1} / 0{founders.length}
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="fr-roll label block">
                    {i === 0 ? copy.firstRole : copy.otherRole}
                  </span>
                </span>
              </div>

              <h3 className="display text-[17vw] leading-[0.9] md:text-[7.6vw]" style={{ perspective: "800px" }}>
                <span className="fr-name block">{first}</span>
                <span className="fr-name block italic text-stone">{last}</span>
              </h3>

              <span className="fr-rule mt-8 block h-px w-full origin-left bg-ink/25 md:mt-12" />

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                <p className="fr-fade text-lg md:text-2xl">{f.role}</p>
                <p className="fr-fade label text-stone">{copy.signature}</p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
