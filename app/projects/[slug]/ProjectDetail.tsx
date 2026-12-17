"use client";

import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, ScrollTrigger, useGsap, onPageReady } from "@/lib/gsap";
import { FadeUp, SplitReveal, WordWash } from "@/components/ui/motion";
import SmartLink from "@/components/ui/SmartLink";
import Footer from "@/components/chrome/Footer";
import BeforeAfter from "@/components/project/BeforeAfter";
import Lightbox from "@/components/project/Lightbox";
import { projectsPage, transformationsFor, type Project } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");
const LABEL = "font-semibold uppercase tracking-[0.14em]";
const LG = "(min-width: 1024px)";
const SM = "(min-width: 640px)";

const subscribeCols = (cb: () => void) => {
  const mqs = [window.matchMedia(LG), window.matchMedia(SM)];
  mqs.forEach((m) => m.addEventListener("change", cb));
  return () => mqs.forEach((m) => m.removeEventListener("change", cb));
};
const readCols = () =>
  window.matchMedia(LG).matches ? 3 : window.matchMedia(SM).matches ? 2 : 1;

export default function ProjectDetail({ project, next }: { project: Project; next: Project }) {
  const copy = projectsPage.detail;
  const ba = projectsPage.beforeAfter;
  const pairs = transformationsFor(project.slug);
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const refreshTimer = useRef<number | undefined>(undefined);

  const photos = useMemo(() => {
    const g = project.gallery.filter(Boolean);
    return [...new Set((g.length < 3 ? [...g, project.cover, project.hero] : g).filter(Boolean))];
  }, [project.gallery, project.cover, project.hero]);

  const cols = Math.max(1, Math.min(useSyncExternalStore(subscribeCols, readCols, () => 3), photos.length));

  const columns = useMemo(() => {
    const out: { src: string; i: number }[][] = Array.from({ length: cols }, () => []);
    photos.forEach((src, i) => out[i % cols].push({ src, i }));
    return out;
  }, [photos, cols]);

  const settle = () => {
    window.clearTimeout(refreshTimer.current);
    refreshTimer.current = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  };

  useGsap(() => {
    const title = SplitText.create(".rv-title", { type: "lines,chars", mask: "lines" });

    const intro = gsap
      .timeline({ paused: true })
      .fromTo(
        ".rv-hero",
        { clipPath: "inset(18% 22% 18% 22% round 12px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.8, ease: "expo.inOut" },
      )
      .fromTo(".rv-hero img", { scale: 1.4 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0)
      .from(title.chars, { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.03 }, 0.7)
      .from(".rv-meta > *", { autoAlpha: 0, y: 20, duration: 1, stagger: 0.07 }, 1);

    gsap.to(".rv-hero img", {
      yPercent: 15,
      ease: "none",
      scrollTrigger: { trigger: ".rv-hero", start: "top top", end: "bottom top", scrub: true },
    });

    gsap.set(".rv-gline", { yPercent: 110 });
    ScrollTrigger.create({
      trigger: ".rv-gallery",
      start: "top 80%",
      once: true,
      onEnter: () =>
        gsap.to(".rv-gline", { yPercent: 0, duration: 1.2, stagger: 0.08, ease: "expo.out" }),
    });

    gsap.utils.toArray<HTMLElement>(".rv-ba .ba-frame").forEach((frame) => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          duration: 1.4,
          ease: "expo.inOut",
          clearProps: "clipPath",
          scrollTrigger: { trigger: frame, start: "top 85%", once: true },
        },
      );
    });

    gsap.fromTo(
      ".rv-next-img",
      { clipPath: "inset(20% 30% 20% 30% round 12px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: ".rv-next", start: "top bottom", end: "top top", scrub: true },
      },
    );

    return onPageReady(() => intro.play());
  }, root);

  // Masonry tiles re-batch whenever the column count changes.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".rv-tile", { autoAlpha: 0, y: 60 });
      ScrollTrigger.batch(".rv-tile", {
        start: "top 94%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.09,
            ease: "expo.out",
            overwrite: true,
          }),
      });
    }, root.current ?? undefined);
    return () => ctx.revert();
  }, [project.slug, cols]);

  return (
    <main ref={root} className="text-ink">
      <section className="relative h-[100svh] w-full overflow-hidden bg-bone">
        <div className="rv-hero absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.hero} alt={project.name} className="h-[115%] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/30" />
        </div>
        <div className="relative flex h-full flex-col justify-end px-4 pb-6 text-bone md:px-8 md:pb-8">
          <p className="label mb-4 opacity-80">
            {project.category} — {project.index}
          </p>
          <h1 className="rv-title display text-[17vw] leading-[0.85] md:text-[9.5vw]">
            {project.name}
          </h1>
          <div className="rv-meta mt-8 grid grid-cols-2 gap-4 border-t border-bone/30 pt-5 md:grid-cols-4">
            {(
              [
                [copy.metaLocation, project.location],
                [copy.metaYear, project.year],
                [copy.metaCategory, project.category],
                [copy.metaType, project.type],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <p className="label opacity-60">{label}</p>
                <p className="mt-1 text-sm md:text-base">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 pt-20 md:px-8 md:pb-28 md:pt-32">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <p className="label text-stone md:col-span-2 md:pt-4">{copy.ideaLabel}</p>
          <WordWash as="h2" className="display text-[10.5vw] leading-[1] md:col-span-10 md:text-[4.8vw]">
            {project.statement}
          </WordWash>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
          <SplitReveal
            as="p"
            className="text-base leading-relaxed text-ink/80 md:col-span-5 md:col-start-3 md:text-[1.15rem]"
          >
            {project.intro}
          </SplitReveal>
          {project.details.length > 0 && (
            <FadeUp className="md:col-span-4 md:col-start-9">
              <p className="label mb-4 text-olive">{copy.detailsTitle}</p>
              <dl className="border-b border-ink/15">
                {project.details.map((d) => (
                  <div
                    key={d.label}
                    className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-t border-ink/15 py-4 md:py-5"
                  >
                    <dt className={`pt-0.5 text-[0.64rem] ${LABEL} text-stone`}>{d.label}</dt>
                    <dd className="text-[1rem] leading-snug md:text-[1.06rem]">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          )}
        </div>
      </section>

      {pairs.length > 0 && (
        <section className="rv-ba border-t border-ink/10 px-4 pb-20 pt-16 md:px-8 md:pb-32 md:pt-24">
          <div className="mb-10 grid grid-cols-1 gap-5 md:mb-16 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-8">
              <p className="label mb-4 text-olive">
                {ba.eyebrow} · {pad(pairs.length)}
              </p>
              <h2 className="display text-[13vw] leading-[0.95] tracking-[-0.04em] md:text-[5vw]">
                {ba.title} <span className="font-medium italic text-olive">{ba.titleItalic}</span>
              </h2>
            </div>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-ink/65 md:col-span-4 md:justify-self-end md:pb-2 md:text-right">
              {ba.intro}
            </p>
          </div>

          <div className="flex flex-col gap-16 md:gap-28">
            {pairs.map((pair, i) => (
              <div
                key={pair.before + pair.after}
                className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-10"
              >
                <div className={`md:col-span-4 ${i % 2 ? "md:order-2" : ""}`}>
                  <p className={`text-[0.64rem] ${LABEL} tabular-nums text-stone`}>
                    {pad(i + 1)} <span className="text-ink/25">—</span> {pair.beforeLabel} /{" "}
                    {pair.afterLabel}
                  </p>
                  <h3 className="display mt-4 text-[8vw] leading-[1.05] tracking-[-0.03em] md:text-[2.3vw]">
                    {pair.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-ink/70 md:mt-5 md:text-[1.04rem]">
                    {pair.note}
                  </p>
                  <p className={`mt-6 hidden items-center gap-3 text-[0.6rem] ${LABEL} text-ink/40 md:flex`}>
                    <span className="h-px w-10 bg-ink/25" /> ← {ba.drag} →
                  </p>
                </div>
                <div className={`md:col-span-8 ${i % 2 ? "md:order-1" : ""}`}>
                  <BeforeAfter pair={pair} drag={ba.drag} maxH={76} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="rv-gallery px-3 pb-24 md:px-6 md:pb-36">
        <div className="mb-8 flex flex-col gap-5 px-1 md:mb-12 md:flex-row md:items-end md:justify-between md:px-2">
          <div>
            <p className="label mb-4 text-olive">
              {copy.walkLabel} · {pad(photos.length)}
            </p>
            <h2 className="display text-[12vw] leading-[0.95] tracking-[-0.04em] md:text-[4.6vw]">
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="rv-gline block">{copy.walkTitle}</span>
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/65 md:pb-2 md:text-right md:text-[0.95rem]">
            {copy.galleryNote}
          </p>
        </div>

        <div
          className="grid items-start gap-3 md:gap-5"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {columns.map((column, c) => (
            <ul key={c} className="flex flex-col gap-3 md:gap-5">
              {column.map(({ src, i }) => (
                <li key={src + i} className="rv-tile">
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`${copy.viewLabel} ${pad(i + 1)}`}
                    data-cursor={copy.viewLabel}
                    className="group relative block w-full overflow-hidden rounded-[18px] bg-ink/5 md:rounded-[24px]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`${project.name} — ${copy.viewLabel} ${pad(i + 1)}`}
                      loading={i < 3 ? "eager" : "lazy"}
                      onLoad={settle}
                      className="block h-auto w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span
                      className={`absolute bottom-3 left-3 rounded-full bg-linen/90 px-3 py-1.5 text-[0.6rem] ${LABEL} tabular-nums text-moss backdrop-blur-sm md:bottom-4 md:left-4`}
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-linen text-moss opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:bottom-4 md:right-4">
                      <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden>
                        <path
                          d="M8.5 1.5h4v4M5.5 12.5h-4v-4M12.5 1.5L8 6M1.5 12.5L6 8"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <Lightbox
        photos={photos}
        index={open}
        name={project.name}
        viewLabel={copy.viewLabel}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
      />

      <section className="rv-next relative h-[100svh] overflow-hidden bg-bone">
        <SmartLink
          href={`/projects/${next.slug}`}
          data-cursor={copy.nextCursor}
          className="absolute inset-0 block"
        >
          <div className="rv-next-img absolute inset-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={next.cover}
              alt={next.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/40" />
          </div>
          <div className="relative flex h-full flex-col items-center justify-center px-4 text-center text-bone">
            <p className="label mb-4">
              {copy.nextLabel} — {next.index}
            </p>
            <h2 className="display text-[16vw] leading-none md:text-[9vw]">{next.name}</h2>
            <p className="label mt-6 opacity-80">
              {next.category} · {next.location}
            </p>
          </div>
        </SmartLink>
      </section>

      <Footer cta={false} />
    </main>
  );
}
