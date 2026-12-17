"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap, useGsap } from "@/lib/gsap";
import { projects, projectsPage } from "@/lib/projects";
import SmartLink from "@/components/ui/SmartLink";

const LABEL = "font-semibold uppercase tracking-[0.14em]";
const pad = (n: number) => String(n).padStart(2, "0");
const copyOf = (i: number) => `.fs-copy[data-i="${i}"]`;

const PANEL_BG = {
  backgroundImage:
    "linear-gradient(rgba(244,241,232,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,232,0.045) 1px, transparent 1px), radial-gradient(ellipse at 85% 0%, rgba(118,128,80,0.35), transparent 55%)",
  backgroundSize: "96px 96px, 96px 96px, 100% 100%",
};

const MARKS = [
  <svg
    key="a"
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    aria-hidden
  >
    <path d="M3.5 20.5h17M5 20.5 12 4l7 16.5" />
    <path d="M8.2 13h7.6M12 4v3" />
  </svg>,
  <svg
    key="b"
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    aria-hidden
  >
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="m12 12 8-4.5M12 12v9M12 12 4 7.5" />
  </svg>,
  <svg
    key="c"
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    aria-hidden
  >
    <rect x="3.5" y="3.5" width="11" height="11" />
    <rect x="9.5" y="9.5" width="11" height="11" />
  </svg>,
];

type Api = { go: (i: number) => void; step: (d: number) => void; hover: (v: boolean) => void };

export default function FeaturedCarousel() {
  const root = useRef<HTMLElement>(null);
  const api = useRef<Api | null>(null);
  const [index, setIndex] = useState(0);

  const featured = useMemo(() => {
    const f = projects.filter((p) => p.featured);
    return f.length ? f : projects.slice(0, 4);
  }, []);
  const total = featured.length;

  useGsap(() => {
    const el = root.current;
    if (!el || !total) return;
    const q = gsap.utils.selector(el);
    const layers = q(".fs-layer") as HTMLElement[];
    const imgs = q(".fs-img") as HTMLElement[];
    const bars = q(".fs-bar") as HTMLElement[];

    let current = 0;
    let z = 1;
    let swap: gsap.core.Timeline | null = null;
    let timer: gsap.core.Tween | null = null;
    let started = false;
    let visible = false;
    let paused = false;

    gsap.set(layers[0], { zIndex: z });
    gsap.set(bars, { scaleX: 0 });

    const sync = () => {
      if (!timer) return;
      if (started && visible && !paused && !document.hidden) timer.play();
      else timer.pause();
    };

    const arm = () => {
      timer?.kill();
      timer = gsap.fromTo(
        bars[current],
        { scaleX: 0 },
        { scaleX: 1, duration: 7, ease: "none", onComplete: () => go(current + 1) },
      );
      sync();
    };

    const go = (next: number) => {
      const t = (next + total) % total;
      if (swap) swap.progress(1);
      if (t === current) return;
      const from = current;
      current = t;
      timer?.kill();
      timer = null;
      gsap.set(bars, { scaleX: 0 });
      layers[t].style.zIndex = String(++z);

      swap = gsap
        .timeline({
          onComplete: () => {
            swap = null;
            gsap.set(imgs[from], { scale: 1, xPercent: 0 });
            arm();
          },
        })
        .fromTo(
          layers[t],
          { clipPath: "inset(0% 0% 0% 100%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" },
          0,
        )
        .fromTo(
          imgs[t],
          { scale: 1.3, xPercent: 8 },
          { scale: 1, xPercent: 0, duration: 1.4, ease: "expo.inOut" },
          0,
        )
        .to(imgs[from], { scale: 1.12, xPercent: -6, duration: 1.2, ease: "expo.inOut" }, 0)
        .to(
          q(`${copyOf(from)} .fs-swap`),
          {
            autoAlpha: 0,
            y: -16,
            duration: 0.3,
            stagger: 0.025,
            ease: "power2.in",
            onComplete: () => setIndex(t),
          },
          0,
        );
    };

    api.current = {
      go,
      step: (d: number) => go(current + d),
      hover: (v: boolean) => {
        paused = v;
        sync();
      },
    };

    gsap.set(q(".fs-frame"), { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(imgs[0], { scale: 1.3 });
    gsap.set(q(".fs-swap, .fs-thumb, .fs-in"), { autoAlpha: 0, y: 26 });
    gsap.set(q(".fs-line"), { scaleX: 0 });

    gsap
      .timeline({
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
        onComplete: () => {
          started = true;
          arm();
        },
      })
      .to(q(".fs-frame"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" }, 0)
      .to(imgs[0], { scale: 1, duration: 1.8, ease: "expo.out" }, 0.2)
      .to(
        q(`.fs-in, ${copyOf(0)} .fs-swap`),
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" },
        0.5,
      )
      .to(
        q(`${copyOf(0)} .fs-line`),
        { scaleX: 1, duration: 1.1, stagger: 0.08, ease: "expo.inOut" },
        0.6,
      )
      .to(q(".fs-thumb"), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "expo.out" }, 0.9);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      timer?.kill();
      api.current = null;
    };
  }, root);

  const first = useRef(false);
  useLayoutEffect(() => {
    if (!first.current) {
      first.current = true;
      return;
    }
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const sel = copyOf(index);
    gsap.fromTo(
      q(`${sel} .fs-swap`),
      { autoAlpha: 0, y: 30 },
      { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", overwrite: true },
    );
    gsap.fromTo(
      q(`${sel} .fs-name`),
      { yPercent: 105 },
      { yPercent: 0, duration: 1.1, ease: "expo.out" },
    );
    gsap.fromTo(
      q(`${sel} .fs-line`),
      { scaleX: 0 },
      { scaleX: 1, duration: 1, stagger: 0.08, ease: "expo.inOut", delay: 0.1 },
    );
  }, [index]);

  const active = featured[index];
  if (!active) return null;

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-linen/30 text-linen transition-colors duration-500 hover:border-linen hover:bg-linen hover:text-moss";

  return (
    <section
      ref={root}
      id="featured"
      aria-label={projectsPage.featured.label}
      className="px-3 md:px-4"
    >
      <div
        className="relative overflow-hidden rounded-[28px] bg-ink text-linen md:rounded-[40px]"
        style={PANEL_BG}
        onMouseEnter={() => api.current?.hover(true)}
        onMouseLeave={() => api.current?.hover(false)}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -right-20 top-0 hidden h-[140%] w-px origin-top rotate-[32deg] bg-sage/40 md:block"
        />

        <div className="grid grid-cols-1 gap-8 p-3 md:grid-cols-12 md:gap-9 md:p-5">
          <div className="fs-frame relative aspect-[4/5] overflow-hidden rounded-[22px] md:col-span-7 md:aspect-auto md:min-h-[min(calc(100svh-7rem),700px)] md:rounded-[28px]">
            {featured.map((p, i) => (
              <div key={p.slug} className="fs-layer absolute inset-0 overflow-hidden" aria-hidden={i !== index}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.hero}
                  alt={p.name}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="fs-img h-full w-full object-cover"
                />
              </div>
            ))}
            <div className="pointer-events-none absolute inset-0 z-[100] bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />

            <div
              className={`absolute inset-x-5 top-5 z-[101] flex items-center justify-between text-[0.64rem] ${LABEL} md:inset-x-7 md:top-7 md:text-[0.7rem]`}
            >
              <span className="rounded-full border border-linen/40 bg-ink/30 px-3.5 py-1.5 text-linen">
                {active.category}
              </span>
              <span className="tabular-nums text-linen/85">
                {pad(index + 1)} / {pad(total)}
              </span>
            </div>

            <div className="absolute inset-x-4 bottom-4 z-[101] grid grid-cols-4 gap-2 md:inset-x-7 md:bottom-7 md:gap-4">
              {featured.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => api.current?.go(i)}
                  aria-label={`Show ${p.name}`}
                  aria-current={i === index}
                  className="fs-thumb group/t text-left"
                >
                  <span
                    className={`block aspect-[16/10] overflow-hidden rounded-[10px] border transition duration-500 ${
                      i === index
                        ? "border-linen"
                        : "border-transparent opacity-60 group-hover/t:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.cover} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </span>
                  <span className="mt-2 block h-[2px] overflow-hidden rounded-full bg-linen/20">
                    <span className="fs-bar block h-full origin-left bg-linen" />
                  </span>
                  <span
                    className={`mt-2 hidden truncate text-[0.6rem] ${LABEL} md:block ${
                      i === index ? "text-linen" : "text-linen/50"
                    }`}
                  >
                    {pad(i + 1)} · {p.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col px-2 pb-4 md:col-span-5 md:px-0 md:py-3 md:pr-3">
            <div className="flex items-center justify-between gap-4">
              <p className={`fs-in text-[0.66rem] ${LABEL} text-sage md:text-[0.72rem]`}>
                {projectsPage.featured.label}
              </p>
              <div className="fs-in flex gap-2">
                <button
                  type="button"
                  onClick={() => api.current?.step(-1)}
                  aria-label="Previous project"
                  className={arrow}
                >
                  <span aria-hidden>←</span>
                </button>
                <button
                  type="button"
                  onClick={() => api.current?.step(1)}
                  aria-label="Next project"
                  className={arrow}
                >
                  <span aria-hidden>→</span>
                </button>
              </div>
            </div>

            <div className="mt-6 grid flex-1 md:mt-5">
              {featured.map((p, i) => (
                <div
                  key={p.slug}
                  data-i={i}
                  aria-hidden={i !== index}
                  className={`fs-copy flex flex-col [grid-area:1/1] ${
                    i === index ? "" : "pointer-events-none invisible"
                  }`}
                >
                  <div className="fs-swap overflow-hidden pb-[0.08em]">
                    <h2 className="fs-name display text-[11vw] uppercase leading-[0.9] tracking-[-0.035em] md:text-[clamp(2rem,2.5vw,3rem)]">
                      {p.name}
                    </h2>
                  </div>
                  <p className="fs-swap mt-4 text-[1.05rem] font-medium italic text-sage md:text-[1.1rem]">
                    {p.statement}
                  </p>
                  <p className="fs-swap mt-3 line-clamp-3 max-w-md text-[0.93rem] leading-relaxed text-linen/70 [@media(max-height:800px)]:line-clamp-2">
                    {p.intro}
                  </p>
                  <p
                    className={`fs-swap mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[0.64rem] ${LABEL} text-linen/55 md:text-[0.68rem]`}
                  >
                    <span className="text-linen">{p.type}</span>
                    <span>{p.location}</span>
                    <span>{p.year}</span>
                  </p>

                  <ul className="relative mt-7 md:mt-auto md:pt-6">
                    {p.details.slice(0, 3).map((d, j) => (
                      <li
                        key={d.label}
                        className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-3 py-4 md:py-3"
                      >
                        <span
                          aria-hidden
                          className="fs-line absolute inset-x-0 top-0 h-px origin-left bg-linen/20"
                        />
                        <span className="fs-swap mt-0.5 text-sage">{MARKS[j % MARKS.length]}</span>
                        <span className="fs-swap">
                          <span className={`block text-[0.62rem] ${LABEL} text-linen/50 md:text-[0.66rem]`}>
                            {d.label}
                          </span>
                          <span className="mt-1 block text-[0.98rem] leading-snug text-linen md:text-[1rem]">
                            {d.value}
                          </span>
                        </span>
                      </li>
                    ))}
                    <span
                      aria-hidden
                      className="fs-line absolute inset-x-0 bottom-0 h-px origin-left bg-linen/20"
                    />
                  </ul>

                  <div className="fs-swap mt-7 flex flex-wrap items-center gap-5 md:mt-5">
                    <SmartLink
                      href={`/projects/${p.slug}`}
                      tabIndex={i === index ? undefined : -1}
                      className={`group/v flex items-center gap-3 rounded-full bg-linen py-1.5 pl-5 pr-1.5 text-[0.68rem] ${LABEL} text-moss`}
                    >
                      {projectsPage.featured.button}
                      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-moss text-linen">
                        <span
                          aria-hidden
                          className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/v:translate-x-[300%]"
                        >
                          →
                        </span>
                        <span
                          aria-hidden
                          className="absolute -translate-x-[300%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/v:translate-x-0"
                        >
                          →
                        </span>
                      </span>
                    </SmartLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
