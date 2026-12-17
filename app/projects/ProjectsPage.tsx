"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Flip } from "gsap/Flip";
import { gsap, ScrollTrigger, useGsap, onPageReady } from "@/lib/gsap";
import { projects, projectsPage, type Project } from "@/lib/projects";
import SmartLink from "@/components/ui/SmartLink";
import Footer from "@/components/chrome/Footer";
import FeaturedCarousel from "./FeaturedCarousel";

gsap.registerPlugin(Flip);

const FILTERS = ["All", "Architecture", "Interior", "Landscape"] as const;
const VIEWS = ["grid", "list"] as const;
const LABEL = "font-semibold uppercase tracking-[0.14em]";
const pad = (n: number) => String(n).padStart(2, "0");

type Filter = (typeof FILTERS)[number];
type View = (typeof VIEWS)[number];

/* ------------------------------------------------------------------ */
/* One project card, with its own mini gallery.                         */

function Card({ p, hidden }: { p: Project; hidden: boolean }) {
  const shots = useMemo(() => [...new Set([p.cover, ...p.gallery])], [p]);
  const [shot, setShot] = useState(0);
  const [woken, setWoken] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const step = (d: number) => {
    setWoken(true);
    setShot((i) => (i + d + shots.length) % shots.length);
  };

  const navBtn =
    "absolute bottom-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-linen/40 bg-ink/40 text-linen transition duration-500 hover:border-linen hover:bg-linen hover:text-moss md:bottom-auto md:top-1/2 md:h-12 md:w-12 md:-translate-y-1/2 md:opacity-0 md:group-hover/card:opacity-100";

  return (
    <li
      className="pj-card group/card relative transition-[filter] duration-500 md:[.pj-grid:hover_&:not(:hover)]:brightness-[0.55] md:[.pj-grid:hover_&:not(:hover)]:grayscale"
      hidden={hidden}
      data-flip-id={p.slug}
      onMouseEnter={() => setWoken(true)}
      onTouchStart={(e) => {
        setWoken(true);
        const t = e.changedTouches[0];
        touch.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > 1.3 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="pj-frame relative aspect-[4/5] overflow-hidden rounded-[22px] bg-linen/5 md:aspect-[16/11] md:rounded-[28px]">
        <div className="pj-par absolute inset-x-0 -bottom-[8%] -top-[8%]">
          <div className="relative h-full w-full transition-transform duration-[1.4s] ease-[cubic-bezier(0.19,1,0.22,1)] md:group-hover/card:scale-[1.04]">
            {shots.map((src, i) =>
              i === 0 || woken ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={src}
                  src={src}
                  alt={i === 0 ? p.name : ""}
                  loading={i === 0 ? "lazy" : "eager"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
                  style={{
                    clipPath:
                      i === shot
                        ? "inset(0% 0% 0% 0%)"
                        : i > shot
                          ? "inset(0% 0% 0% 100%)"
                          : "inset(0% 100% 0% 0%)",
                    zIndex: i === shot ? 2 : 1,
                  }}
                />
              ) : null,
            )}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-ink/30 transition-colors duration-700 md:group-hover/card:bg-ink/50" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/30" />

        <SmartLink
          href={`/projects/${p.slug}`}
          aria-label={`${p.name} — view project`}
          className="absolute inset-0 z-[5] rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-linen"
        />

        <div
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 text-[0.64rem] ${LABEL} text-linen/80 md:p-7 md:text-[0.68rem]`}
        >
          <span>{p.index}</span>
          <span className="tabular-nums transition-opacity duration-500 md:opacity-0 md:group-hover/card:opacity-100">
            {pad(shot + 1)} / {pad(shots.length)}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-14 text-center text-linen md:px-20">
          <h2 className="pj-cap text-[8.4vw] leading-[1.02] tracking-[-0.035em] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] md:text-[2.6vw] md:group-hover/card:-translate-y-5">
            {p.name}
          </h2>
          <p
            className={`pj-cap mt-3 text-[0.62rem] ${LABEL} text-linen/75 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] md:text-[0.68rem] md:group-hover/card:-translate-y-5`}
          >
            {p.type}
          </p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 transition duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] md:translate-y-4 md:p-7 md:opacity-0 md:group-hover/card:translate-y-0 md:group-hover/card:opacity-100">
          <dl
            className={`grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[0.6rem] ${LABEL} md:flex md:gap-x-7 md:text-[0.64rem]`}
          >
            {(
              [
                [projectsPage.index.cardCategory, p.category],
                [projectsPage.index.cardLocation, p.location],
                [projectsPage.index.cardYear, p.year],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="contents md:block">
                <dt className="text-linen/55">{k}</dt>
                <dd className="text-linen md:mt-1.5">{v}</dd>
              </div>
            ))}
          </dl>
          <span
            className={`hidden shrink-0 items-center gap-2 rounded-full bg-linen px-5 py-2.5 text-[0.64rem] ${LABEL} text-moss md:flex`}
          >
            {projectsPage.index.cardButton} <span aria-hidden>→</span>
          </span>
        </div>

        {shots.length > 1 && (
          <>
            <button
              type="button"
              aria-label={`Previous photo of ${p.name}`}
              onClick={() => step(-1)}
              className={`${navBtn} right-[4.25rem] md:left-5 md:right-auto`}
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              aria-label={`Next photo of ${p.name}`}
              onClick={() => step(1)}
              className={`${navBtn} right-5`}
            >
              <span aria-hidden>→</span>
            </button>
          </>
        )}
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */

export default function ProjectsPage() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const [view, setView] = useState<View>("grid");
  const [hovered, setHovered] = useState<string | null>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const gridHeight = useRef(0);
  const float = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null);

  const names: Record<Filter, string> = {
    All: projectsPage.index.filterAll,
    Architecture: projectsPage.index.filterArchitecture,
    Interior: projectsPage.index.filterInterior,
    Landscape: projectsPage.index.filterLandscape,
  };

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    gsap.set(q(".pj-line"), { y: 0, yPercent: 110 });
    gsap.set(q(".pj-fade"), { autoAlpha: 0, y: 18 });

    const intro = gsap
      .timeline({ paused: true })
      .to(q(".pj-line"), {
        yPercent: 0,
        duration: 1.3,
        stagger: 0.1,
        ease: "expo.out",
        clearProps: "transform",
      })
      .to(
        q(".pj-fade"),
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
        },
        0.35,
      );

    gsap.set(q(".pj-frame"), { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(q(".pj-par"), { scale: 1.25 });
    gsap.set(q(".pj-cap"), { autoAlpha: 0, y: 24 });

    ScrollTrigger.batch(q(".pj-card"), {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        batch.forEach((card, i) => {
          const delay = 0.12 * i;
          gsap.to(card.querySelector(".pj-frame"), {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            delay,
            ease: "expo.inOut",
          });
          gsap.to(card.querySelector(".pj-par"), {
            scale: 1,
            duration: 1.8,
            delay,
            ease: "expo.out",
          });
          gsap.to(card.querySelectorAll(".pj-cap"), {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            delay: delay + 0.45,
            stagger: 0.06,
            ease: "expo.out",
          });
        });
      },
    });

    (q(".pj-card") as HTMLElement[]).forEach((card) =>
      gsap.fromTo(
        card.querySelector(".pj-par"),
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        },
      ),
    );

    // The word-shaped pill in the headline cycles through every cover.
    const pills = q(".pj-pill img") as HTMLElement[];
    let pill = 0;
    let depth = pills.length;
    gsap.set(pills, { clipPath: "inset(0% 0% 0% 100%)" });
    gsap.set(pills[0], { clipPath: "inset(0% 0% 0% 0%)", zIndex: depth });

    const cyclePill = () => {
      pill = (pill + 1) % pills.length;
      gsap.set(pills[pill], { zIndex: ++depth });
      gsap.fromTo(
        pills[pill],
        { clipPath: "inset(0% 0% 0% 100%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" },
      );
      gsap.fromTo(pills[pill], { scale: 1.3 }, { scale: 1, duration: 1.3, ease: "expo.out" });
      gsap.delayedCall(1.9, cyclePill);
    };
    gsap.delayedCall(2.4, cyclePill);

    return onPageReady(() => intro.play());
  }, root);

  /* Sliding indicators behind the active chip / view button. */
  const moveIndicator = (group: string, pill: string, animate: boolean) => {
    const wrap = root.current?.querySelector(group);
    const ind = wrap?.querySelector(pill) as HTMLElement | null | undefined;
    const on = wrap?.querySelector('button[aria-pressed="true"]') as HTMLElement | null | undefined;
    if (!ind || !on) return;
    const box = { x: on.offsetLeft, y: on.offsetTop, width: on.offsetWidth, height: on.offsetHeight };
    if (animate) gsap.to(ind, { ...box, duration: 0.7, ease: "expo.out", overwrite: true });
    else gsap.set(ind, box);
  };

  const moved = useRef(false);
  useLayoutEffect(() => {
    moveIndicator(".pj-chips", ".pj-ind", moved.current);
    moveIndicator(".pj-views", ".pj-vind", moved.current);
    moved.current = true;
    const onResize = () => {
      moveIndicator(".pj-chips", ".pj-ind", false);
      moveIndicator(".pj-views", ".pj-vind", false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [filter, view]);

  /* Grid ⇄ list cross-fade. */
  const switching = useRef(false);
  const firstView = useRef(false);
  useLayoutEffect(() => {
    if (!firstView.current) {
      firstView.current = true;
      return;
    }
    switching.current = false;
    const pane = root.current?.querySelector(view === "grid" ? ".pj-grid" : ".pj-list");
    if (!pane) return;
    gsap.set(pane, { autoAlpha: 1, y: 0 });
    const items = [
      ...pane.querySelectorAll<HTMLElement>(view === "grid" ? ".pj-card" : ".pj-row"),
    ].filter((n) => !n.hidden);

    if (view === "grid") {
      items.forEach((card) => {
        gsap.set(card.querySelector(".pj-frame"), { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(card.querySelector(".pj-par"), { scale: 1 });
        gsap.set(card.querySelectorAll(".pj-cap"), { autoAlpha: 1, y: 0 });
      });
    }
    gsap.fromTo(
      items,
      { autoAlpha: 0, y: 50 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: "expo.out",
        clearProps: "opacity,visibility,transform",
      },
    );
    ScrollTrigger.refresh();
  }, [view]);

  /* Filtering re-flows the grid with Flip. */
  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state) return;
    flipState.current = null;

    if (view === "list") {
      const rows = root.current?.querySelectorAll(".pj-row:not([hidden])");
      if (rows)
        gsap.fromTo(
          rows,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.05,
            ease: "expo.out",
            clearProps: "opacity,visibility,transform",
          },
        );
      ScrollTrigger.refresh();
      return;
    }

    const cards = root.current?.querySelectorAll<HTMLElement>(".pj-card");
    const grid = root.current?.querySelector<HTMLElement>(".pj-grid");
    if (!cards || !grid) return;

    gsap.fromTo(
      grid,
      { height: gridHeight.current },
      { height: grid.offsetHeight, duration: 0.9, ease: "expo.inOut", clearProps: "height" },
    );
    cards.forEach((card) => {
      if (card.hidden) return;
      gsap.set(card.querySelector(".pj-frame"), { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(card.querySelector(".pj-par"), { scale: 1 });
      gsap.set(card.querySelectorAll(".pj-cap"), { autoAlpha: 1, y: 0 });
    });

    Flip.from(state, {
      targets: cards,
      duration: 0.9,
      ease: "expo.inOut",
      absolute: true,
      nested: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { autoAlpha: 0, scale: 0.92 },
          { autoAlpha: 1, scale: 1, duration: 0.7, delay: 0.25, ease: "expo.out" },
        ),
      onLeave: (els) =>
        gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: 0.45, ease: "power2.in" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filter, view]);

  const pickFilter = (next: Filter) => {
    if (next === filter) return;
    const cards = root.current?.querySelectorAll(".pj-card");
    if (cards) flipState.current = Flip.getState(cards);
    gridHeight.current = root.current?.querySelector<HTMLElement>(".pj-grid")?.offsetHeight ?? 0;
    setFilter(next);
  };

  const pickView = (next: View) => {
    if (next === view || switching.current) return;
    const pane = root.current?.querySelector(view === "grid" ? ".pj-grid" : ".pj-list");
    if (!pane) return setView(next);
    switching.current = true;
    gsap.to(pane, {
      autoAlpha: 0,
      y: 30,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => setView(next),
    });
  };

  const hoverFloat = (on: boolean, container: HTMLElement) => {
    const card = container.querySelector(".pj-float");
    if (!card) return;
    gsap.to(card, {
      scale: on ? 1 : 0.6,
      autoAlpha: on ? 1 : 0,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <main ref={root} className="text-ink">
      <section id="projects-intro" className="px-5 pb-10 pt-32 md:px-10 md:pb-14 md:pt-44">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="pj-fade label mb-5 text-olive md:mb-7">
              {projectsPage.hero.eyebrow} — {pad(projects.length)}{" "}
              {projectsPage.hero.eyebrowCount}
            </p>
            <h1 className="text-[14vw] leading-[0.95] tracking-[-0.045em] md:text-[7.4vw]">
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="pj-line block">
                  {projectsPage.hero.titleBefore}{" "}
                  <span
                    className="pj-pill relative inline-block h-[0.74em] w-[1.55em] overflow-hidden rounded-full bg-ink/10 align-[-0.04em]"
                    aria-hidden
                  >
                    {projects.map((p) => (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        key={p.slug}
                        src={p.cover}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ))}
                  </span>{" "}
                  {projectsPage.hero.titleAfter}
                </span>
              </span>
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="pj-line block font-medium italic text-olive">
                  {projectsPage.hero.titleItalic}
                </span>
              </span>
            </h1>
          </div>
          <p className="pj-fade max-w-sm text-[0.98rem] leading-relaxed text-ink/70 md:pb-4 md:text-right md:text-[1.05rem]">
            {projectsPage.hero.intro}
          </p>
        </div>
      </section>

      <FeaturedCarousel />

      <section id="index" className="px-3 pb-20 pt-20 md:px-4 md:pb-28 md:pt-28">
        <div
          className="rounded-[28px] bg-ink p-3 text-linen md:rounded-[40px] md:p-6"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at top right, rgba(118,128,80,0.35), transparent 55%)",
          }}
        >
          <div className="mb-6 flex items-end justify-between gap-6 px-2 pt-4 md:mb-8 md:px-4 md:pt-6">
            <h2 className="display text-[11vw] leading-[0.95] tracking-[-0.04em] md:text-[4.6vw]">
              {projectsPage.index.title}
              <span className="text-sage">.</span>
            </h2>
            <p
              className={`hidden max-w-[16rem] pb-2 text-right text-[0.66rem] ${LABEL} leading-relaxed text-linen/50 md:block`}
            >
              {projectsPage.index.note}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-[20px] border border-linen/10 bg-linen/[0.04] p-2 md:flex-row md:items-center md:justify-between md:rounded-full md:pr-6">
            <div className="pj-chips relative flex flex-wrap gap-1.5 md:gap-2" role="group" aria-label="Filter projects">
              <span aria-hidden className="pj-ind absolute left-0 top-0 rounded-full bg-linen" />
              {FILTERS.map((f) => {
                const on = f === filter;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => pickFilter(f)}
                    aria-pressed={on}
                    className={`relative flex items-center gap-2 rounded-full border px-4 py-2.5 text-[0.68rem] ${LABEL} transition-colors duration-500 md:px-5 md:text-[0.72rem] ${
                      on
                        ? "border-transparent text-moss"
                        : "border-linen/15 text-linen/70 hover:border-linen/50 hover:text-linen"
                    }`}
                  >
                    {names[f]}
                    <span className={on ? "text-moss/55" : "text-linen/35"}>
                      {pad(
                        f === "All"
                          ? projects.length
                          : projects.filter((p) => p.category === f).length,
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 px-1 md:justify-end md:gap-6 md:px-0">
              <p className={`pl-2 text-[0.64rem] ${LABEL} text-linen/50 md:p-0 md:text-[0.68rem]`}>
                {projectsPage.index.showing}{" "}
                <span className="tabular-nums text-linen">{pad(shown.length)}</span>{" "}
                {projectsPage.index.of} {pad(projects.length)}
              </p>

              <div
                className="pj-views relative flex rounded-full border border-linen/15 p-1"
                role="group"
                aria-label="View as"
              >
                <span aria-hidden className="pj-vind absolute left-0 top-0 rounded-full bg-linen" />
                {VIEWS.map((v) => {
                  const on = v === view;
                  return (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pickView(v)}
                      className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.64rem] ${LABEL} transition-colors duration-500 md:px-4 md:text-[0.68rem] ${
                        on ? "text-moss" : "text-linen/60 hover:text-linen"
                      }`}
                    >
                      {v === "grid" ? (
                        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
                          <rect x="0" y="0" width="5" height="5" fill="currentColor" />
                          <rect x="7" y="0" width="5" height="5" fill="currentColor" />
                          <rect x="0" y="7" width="5" height="5" fill="currentColor" />
                          <rect x="7" y="7" width="5" height="5" fill="currentColor" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
                          <rect x="0" y="1" width="12" height="2" fill="currentColor" />
                          <rect x="0" y="5" width="12" height="2" fill="currentColor" />
                          <rect x="0" y="9" width="12" height="2" fill="currentColor" />
                        </svg>
                      )}
                      {v === "grid" ? projectsPage.index.grid : projectsPage.index.list}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <ol
            className="pj-grid mt-3 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-6"
            hidden={view !== "grid"}
          >
            {projects.map((p) => (
              <Card key={p.slug} p={p} hidden={!shown.includes(p)} />
            ))}
          </ol>

          <div
            className="pj-list relative mt-3 md:mt-6"
            hidden={view !== "list"}
            onMouseMove={(e) => {
              const host = e.currentTarget;
              const card = host.querySelector<HTMLElement>(".pj-float");
              if (!card) return;
              if (!float.current)
                float.current = {
                  x: gsap.quickTo(card, "x", { duration: 0.6, ease: "power3.out" }),
                  y: gsap.quickTo(card, "y", { duration: 0.6, ease: "power3.out" }),
                };
              const box = host.getBoundingClientRect();
              float.current.x(e.clientX - box.left - card.offsetWidth / 2);
              float.current.y(e.clientY - box.top - card.offsetHeight / 2);
            }}
            onMouseEnter={(e) => hoverFloat(true, e.currentTarget)}
            onMouseLeave={(e) => {
              hoverFloat(false, e.currentTarget);
              setHovered(null);
            }}
          >
            <ol>
              {projects.map((p) => (
                <li
                  key={p.slug}
                  className="pj-row border-b border-linen/12 transition-opacity duration-500 first:border-t md:[.pj-list:hover_&:not(:hover)]:opacity-35"
                  hidden={!shown.includes(p)}
                  onMouseEnter={() => setHovered(p.slug)}
                >
                  <SmartLink
                    href={`/projects/${p.slug}`}
                    className="group/r grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-4 px-2 py-4 md:grid-cols-[4rem_minmax(0,1fr)_11rem_12rem_4rem_3.25rem] md:gap-6 md:px-4 md:py-7"
                  >
                    <span className="aspect-square overflow-hidden rounded-[10px] md:hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.cover} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </span>
                    <span className={`hidden text-[0.7rem] ${LABEL} text-linen/45 md:block`}>
                      {p.index}
                    </span>
                    <span className="min-w-0">
                      <span className="display block truncate text-[6.4vw] leading-[1.05] tracking-[-0.035em] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] md:text-[2.9vw] md:group-hover/r:translate-x-4">
                        {p.name}
                      </span>
                      <span className={`mt-1.5 block text-[0.6rem] ${LABEL} text-linen/50 md:hidden`}>
                        {p.category} · {p.year}
                      </span>
                    </span>
                    <span className={`hidden text-[0.68rem] ${LABEL} text-linen/65 md:block`}>
                      {p.category}
                    </span>
                    <span className={`hidden text-[0.68rem] ${LABEL} text-linen/65 md:block`}>
                      {p.location}
                    </span>
                    <span className={`hidden text-[0.68rem] ${LABEL} text-linen/45 md:block`}>
                      {p.year}
                    </span>
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-linen/25 transition-colors duration-500 group-hover/r:border-linen group-hover/r:bg-linen group-hover/r:text-moss md:h-12 md:w-12">
                      <span
                        aria-hidden
                        className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/r:translate-x-[300%]"
                      >
                        →
                      </span>
                      <span
                        aria-hidden
                        className="absolute -translate-x-[300%] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/r:translate-x-0"
                      >
                        →
                      </span>
                    </span>
                  </SmartLink>
                </li>
              ))}
            </ol>

            <div
              aria-hidden
              className="pj-float pointer-events-none invisible absolute left-0 top-0 z-10 hidden aspect-[4/3] w-[22vw] overflow-hidden rounded-[18px] opacity-0 shadow-2xl md:block"
            >
              {projects.map((p) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={p.slug}
                  src={p.cover}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ${
                    hovered === p.slug ? "scale-100 opacity-100" : "scale-110 opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer cta />
    </main>
  );
}
