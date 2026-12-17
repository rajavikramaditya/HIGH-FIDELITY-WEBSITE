"use client";

import { useRef } from "react";
import { useGsap, gsap, ScrollTrigger, refreshOnImagesLoaded } from "@/lib/gsap";
import { testimonialPeople } from "@/lib/site";

const CARDS = Array.from({ length: 16 * testimonialPeople.length }, (_, i) => i % testimonialPeople.length);
const STEP = 360 / CARDS.length;
const TURNS = testimonialPeople.length - 1;

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function TestimonialsSection() {
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, (ctx) => {
      const isDesktop = !!ctx.conditions?.desktop;
      const q = gsap.utils.selector(el);
      const cards = q(".tm-card") as HTMLElement[];
      const shades = q(".tm-shade") as HTMLElement[];
      const box = { w: el.offsetWidth, h: el.offsetHeight };
      const measure = () => {
        box.w = el.offsetWidth;
        box.h = el.offsetHeight;
      };
      const cardW = () => (isDesktop ? Math.min(0.16 * box.w, 250) : 0.42 * box.w);

      const state = { rot: 0, lift: 0 };
      let active = -1;
      let dir = 1;

      const layout = () => {
        const R = (0.6 * cardW()) / ((STEP * Math.PI) / 180);
        const cx = 0.5 * box.w;
        const cy = (isDesktop ? 0.76 : 0.74) * box.h + R;
        const w = cardW();
        let nearest = 0;
        let best = 999;

        cards.forEach((card, i) => {
          const deg = i * STEP + state.rot;
          const wrapped = (((deg % 360) + 540) % 360) - 180;
          const dist = Math.abs(wrapped);
          if (dist < best) {
            best = dist;
            nearest = CARDS[i];
          }
          const off = dist > 72;
          if (off !== (card.dataset.off === "1")) {
            card.dataset.off = off ? "1" : "0";
            card.style.visibility = off ? "hidden" : "";
          }
          if (off) return;

          const a = (deg * Math.PI) / 180;
          const x = cx + R * Math.sin(a);
          const t = dist / STEP;
          const bump = Math.exp(-1.6 * t * t);
          const y = cy + state.lift - R * Math.cos(a) - bump * w * 0.16;

          card.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) rotate(${(wrapped * (1 - bump)).toFixed(2)}deg) scale(${(0.86 + 0.44 * bump).toFixed(3)})`;

          const z = String(200 - Math.round(4 * t));
          if (card.style.zIndex !== z) card.style.zIndex = z;
          const shade = (0.55 * (1 - bump)).toFixed(2);
          if (shades[i] && shades[i].style.opacity !== shade) shades[i].style.opacity = shade;

          if (card.dataset.w !== w.toFixed(1)) {
            card.dataset.w = w.toFixed(1);
            card.style.width = `${w}px`;
            card.style.height = `${1.3 * w}px`;
          }
        });

        if (nearest !== active) swapQuote(nearest);
      };

      gsap.set(q(".tm-word, .tm-num"), { y: 0 });
      gsap.set(q(".tm-word"), { yPercent: 110 });
      gsap.set(q(".tm-meta"), { autoAlpha: 0, y: 12 });

      const swapQuote = (next: number) => {
        const prev = active;
        active = next;
        const sign = dir;

        testimonialPeople.forEach((_, i) => {
          if (i !== prev && i !== next) {
            gsap.set(q(`.tm-q-${i} .tm-word`), { y: 0, yPercent: 110, overwrite: true });
            gsap.set(q(`.tm-q-${i} .tm-meta`), { autoAlpha: 0, overwrite: true });
          }
        });

        if (prev >= 0) {
          gsap.to(q(`.tm-q-${prev} .tm-word`), {
            y: 0,
            yPercent: -110 * sign,
            duration: 0.4,
            stagger: 0.008,
            ease: "power3.in",
            overwrite: true,
          });
          gsap.to(q(`.tm-q-${prev} .tm-meta`), {
            autoAlpha: 0,
            y: -10,
            duration: 0.3,
            overwrite: true,
          });
        }

        gsap.fromTo(
          q(`.tm-q-${next} .tm-word`),
          { y: 0, yPercent: 110 * sign },
          {
            y: 0,
            yPercent: 0,
            duration: 0.9,
            delay: prev >= 0 ? 0.3 : 0,
            stagger: 0.022,
            ease: "expo.out",
            overwrite: true,
          },
        );
        gsap.fromTo(
          q(`.tm-q-${next} .tm-meta`),
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            delay: prev >= 0 ? 0.7 : 0.4,
            ease: "power3.out",
            overwrite: true,
          },
        );
        gsap.to(q(".tm-num"), {
          y: 0,
          yPercent: (-100 / testimonialPeople.length) * next,
          duration: 0.8,
          ease: "expo.inOut",
          overwrite: true,
        });
      };

      // The fan rises into place as the section enters.
      gsap.fromTo(
        state,
        { lift: () => 0.4 * box.h },
        {
          lift: 0,
          ease: "none",
          onUpdate: layout,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.fromTo(
        q(".tm-head"),
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 65%", once: true },
        },
      );

      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${box.h * (TURNS + 0.4) * 0.6}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              dir = self.direction >= 0 ? 1 : -1;
            },
          },
        })
        .to(state, { rot: -STEP * TURNS, ease: "none", duration: TURNS, onUpdate: layout })
        .to({}, { duration: 0.4 });

      const cleanup = refreshOnImagesLoaded(el, cards);
      layout();
      ScrollTrigger.addEventListener("refreshInit", measure);
      ScrollTrigger.addEventListener("refresh", layout);

      return () => {
        cleanup();
        ScrollTrigger.removeEventListener("refreshInit", measure);
        ScrollTrigger.removeEventListener("refresh", layout);
      };
    });

    return () => mm.revert();
  }, root);

  return (
    <section
      id="clients"
      ref={root}
      className="relative z-20 h-[100svh] w-full overflow-hidden rounded-t-[32px] bg-moss text-bone md:rounded-t-[56px]"
      style={{ backgroundImage: "var(--olive-glow)" }}
      aria-label="What our clients say"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 34% 30% at 50% 78%, rgba(224,224,205,0.16), transparent 70%)",
        }}
      />

      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {CARDS.map((t, i) => (
          <div
            key={i}
            className="tm-card absolute left-0 top-0 overflow-hidden rounded-[14px] bg-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.65)] ring-1 ring-bone/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={testimonialPeople[t].image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
            <div className="tm-shade absolute inset-0 bg-ink" />
            <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 text-bone md:inset-x-4 md:bottom-4">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linen text-[0.55rem] font-bold text-moss md:h-7 md:w-7 md:text-[0.6rem]">
                {testimonialPeople[t].initials}
              </span>
              <span className="truncate text-[0.52rem] font-semibold uppercase tracking-[0.14em] md:text-[0.6rem]">
                {testimonialPeople[t].name}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="tm-head absolute inset-x-5 top-[12%] md:inset-x-auto md:left-1/2 md:top-[13%] md:w-[min(62rem,70vw)] md:-translate-x-1/2 md:text-center">
        <div className="mb-6 flex items-center gap-3 md:mb-8 md:justify-center">
          <p className="label text-pale/80">Client words</p>
          <span className="flex items-center gap-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-bone/45">
            <span className="relative inline-block h-[1.2em] overflow-hidden">
              <span className="tm-num block">
                {testimonialPeople.map((t, i) => (
                  <span key={t.name} className="block h-[1.2em] leading-[1.2em]">
                    {pad(i)}
                  </span>
                ))}
              </span>
            </span>
            / {pad(testimonialPeople.length - 1)}
          </span>
        </div>

        <div className="relative">
          {testimonialPeople.map((t, i) => {
            const words = t.words;
            return (
              <figure
                key={t.name}
                className={`tm-q-${i} ${i ? "absolute inset-x-0 top-0" : "relative"}`}
              >
                <blockquote className="font-serif text-[6.6vw] font-medium leading-[1.18] tracking-[-0.03em] md:text-[2.7vw]">
                  {words.map((w, j) => (
                    <span
                      key={j}
                      className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top"
                    >
                      <span className="tm-word inline-block">
                        {j === 0 ? "\u201c" : ""}
                        {w}
                        {j === words.length - 1 ? "\u201d" : "\u00a0"}
                      </span>
                    </span>
                  ))}
                </blockquote>
                <figcaption className="tm-meta mt-5 flex items-center gap-3 md:mt-8 md:justify-center">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-linen text-[0.7rem] font-semibold text-moss">
                    {t.initials}
                  </span>
                  <span className="text-left">
                    <span className="block text-[0.95rem] font-semibold">{t.name}</span>
                    {t.place && (
                      <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-bone/50">
                        {t.place}
                      </span>
                    )}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
