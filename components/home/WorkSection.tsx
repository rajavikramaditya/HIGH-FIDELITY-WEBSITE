"use client";

import Image from "next/image";
import SmartLink from "@/components/ui/SmartLink";
import { useRef } from "react";
import { useGsap, gsap, ScrollTrigger, refreshOnImagesLoaded } from "@/lib/gsap";
import { featuredHome, getProject } from "@/lib/projects";

const count = String(featuredHome.length).padStart(2, "0");

const featured = featuredHome.map((f) => {
  const p = getProject(f.slug)!;
  return { ...f, project: p };
});

export default function WorkSection() {
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    gsap.set(q(".sw-hline"), { y: 0, yPercent: 110 });
    gsap.set(q(".sw-hfade"), { autoAlpha: 0, y: 16 });
    q(".sw-head").forEach((head) =>
      gsap
        .timeline({ scrollTrigger: { trigger: head, start: "top 80%", once: true } })
        .to(head.querySelectorAll(".sw-hline"), {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "expo.out",
        })
        .to(
          head.querySelectorAll(".sw-hfade"),
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power2.out" },
          0.3,
        ),
    );

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const pin = el.querySelector<HTMLElement>(".sw-pin");
      const track = el.querySelector<HTMLElement>(".sw-track");
      if (!pin || !track) return;
      const panels = gsap.utils.toArray<HTMLElement>(".sw-panel", el);
      const step = -100 / featured.length;
      const cleanup = refreshOnImagesLoaded(el, [...q(".sw-img")]);

      const scrub = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(q(".sw-bar"), { scaleX: self.progress }),
        },
      });

      panels.forEach((panel, i) => {
        const frame = panel.querySelector(".sw-frame");
        const img = panel.querySelector(".sw-img");

        gsap.fromTo(
          frame,
          { clipPath: "inset(0% 0% 0% 72%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrub,
              start: "left 100%",
              end: "left 45%",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          img,
          { xPercent: 7, scale: 1.12 },
          {
            xPercent: -7,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrub,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          panel.querySelectorAll(".sw-cap"),
          { autoAlpha: 0, x: 40 },
          {
            autoAlpha: 1,
            x: 0,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrub,
              start: "left 85%",
              end: "left 50%",
              scrub: true,
            },
          },
        );

        ScrollTrigger.create({
          trigger: panel,
          containerAnimation: scrub,
          start: "left 55%",
          end: "right 55%",
          onToggle: (self) =>
            self.isActive &&
            gsap.to(q(".sw-num"), {
              y: 0,
              yPercent: step * i,
              duration: 0.8,
              ease: "expo.out",
              overwrite: true,
            }),
        });
      });

      return cleanup;
    });

    mm.add("(max-width: 767px)", () => {
      const rail = el.querySelector<HTMLElement>(".sw-rail");
      if (!rail) return;
      const cards = gsap.utils.toArray<HTMLElement>(".sw-card", el);
      const n = featured.length;
      const bar = el.querySelector<HTMLElement>(".sw-mbar");
      const num = el.querySelector<HTMLElement>(".sw-mnum");
      if (!bar || !num || cards.length < n * 2) return;
      const setBar = gsap.quickSetter(bar, "scaleX");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.fromTo(
        rail,
        { autoAlpha: 0, x: 90 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: rail, start: "top 85%", once: true },
        },
      );

      // One set's width and one card's step, measured from the cloned sets.
      let span = 0;
      let step = 1;
      let pos = 0;
      // Keep the scroll position inside the middle set so the rail loops seamlessly.
      const wrap = (x: number) => (x < span * 0.5 ? x + span : x >= span * 1.5 ? x - span : x);

      const sync = () => {
        const i = ((((rail.scrollLeft - span) / step) % n) + n) % n;
        setBar(Math.max(0.04, (i + 1) / n));
        const label = String((Math.round(i) % n) + 1).padStart(2, "0");
        if (num.textContent !== label) num.textContent = label;
      };

      let held = false;
      let visible = false;
      let release = 0;

      const drift = (_t: number, dt: number) => {
        if (held || !visible || reduced) return;
        pos = wrap(pos + (30 * Math.min(dt, 50)) / 1000);
        rail.scrollLeft = pos;
      };
      const letGo = () => {
        window.clearTimeout(release);
        release = window.setTimeout(() => {
          held = false;
          rail.classList.remove("snap-x", "snap-mandatory");
          pos = wrap(rail.scrollLeft);
          rail.scrollLeft = pos;
        }, 2200);
      };
      const hold = () => {
        held = true;
        window.clearTimeout(release);
        rail.classList.add("snap-x", "snap-mandatory");
      };
      const onScroll = () => {
        sync();
        if (held) letGo();
      };
      const measure = () => {
        span = cards[n].offsetLeft - cards[0].offsetLeft;
        step = cards[1].offsetLeft - cards[0].offsetLeft;
        pos = span;
        rail.scrollLeft = pos;
        sync();
      };

      measure();
      window.addEventListener("resize", measure);
      rail.addEventListener("scroll", onScroll, { passive: true });
      rail.addEventListener("touchstart", hold, { passive: true });
      rail.addEventListener("pointerdown", hold, { passive: true });
      rail.addEventListener("touchend", letGo, { passive: true });
      rail.addEventListener("pointerup", letGo, { passive: true });

      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
        threshold: 0.15,
      });
      io.observe(rail);
      gsap.ticker.add(drift);

      return () => {
        gsap.ticker.remove(drift);
        io.disconnect();
        window.clearTimeout(release);
        window.removeEventListener("resize", measure);
        rail.removeEventListener("scroll", onScroll);
        rail.removeEventListener("touchstart", hold);
        rail.removeEventListener("pointerdown", hold);
        rail.removeEventListener("touchend", letGo);
        rail.removeEventListener("pointerup", letGo);
      };
    });

    return () => mm.revert();
  }, root);

  return (
    <section
      id="work"
      ref={root}
      className="relative z-20 overflow-hidden rounded-t-[32px] bg-moss text-bone md:rounded-t-[56px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--olive-glow)", opacity: 0.45 }}
      />

      {/* Desktop: pinned horizontal gallery */}
      <div className="sw-pin relative hidden h-[100svh] md:block">
        <div className="sw-track flex h-full items-center gap-[4.5vw] pl-10 pr-[6vw] will-change-transform lg:pl-14">
          <div className="w-[30vw] shrink-0">
            <p className="sw-hfade label mb-6 text-bone/60">Selected work — {count}</p>
            <h2 className="text-[5.6vw] leading-[0.98] tracking-[-0.04em]">
              <span className="mask-line">
                <span className="sw-hline block">Work that</span>
              </span>
              <span className="mask-line">
                <span className="sw-hline block font-medium italic text-pale">speaks</span>
              </span>
              <span className="mask-line">
                <span className="sw-hline block">for itself.</span>
              </span>
            </h2>
            <p className="sw-hfade mt-8 max-w-sm text-[1rem] leading-relaxed text-bone/70">
              Homes, restaurants, resorts and public parks — designed in Agra, built across India,
              the US and Africa.
            </p>
            <p className="sw-hfade mt-10 flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-bone/55">
              Keep scrolling <span className="inline-block h-px w-12 bg-bone/40" />
            </p>
          </div>

          {featured.map(({ project: p, width }) => (
            <SmartLink key={p.slug} href={`/projects/${p.slug}`} className={`sw-panel group block shrink-0 ${width}`}>
              <div className="sw-frame relative h-[60svh] overflow-hidden rounded-b-[44px] bg-ink">
                <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.05]">
                  <Image
                    src={p.cover}
                    alt={p.name}
                    fill
                    sizes="46vw"
                    className="sw-img h-full w-full object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                <span className="absolute bottom-6 left-6 flex translate-y-3 items-center gap-2 rounded-full bg-linen px-5 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-moss opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  View project <span aria-hidden>→</span>
                </span>
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-6 border-t border-bone/15 pt-5">
                <div className="sw-cap min-w-0">
                  <h3 className="truncate text-[1.9vw] leading-[1.1] tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-bone/50">
                    {p.category} · {p.location}
                  </p>
                </div>
                <span className="sw-cap shrink-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-bone/40">
                  {p.index}
                </span>
              </div>
            </SmartLink>
          ))}

          <div className="w-[34vw] shrink-0">
            <p className="font-serif text-[3.6vw] font-semibold leading-[1.02] tracking-[-0.035em]">
              Your project
              <span className="block font-medium italic text-pale">could be next.</span>
            </p>
            <p className="mt-6 max-w-xs text-[1rem] leading-relaxed text-bone/70">
              Tell us about the plot, the people and the budget — we will take it from there.
            </p>
            <SmartLink
              href="/contact"
              className="btn-sweep label mt-9 inline-flex items-center gap-2.5 rounded-full bg-linen px-7 py-4 text-moss"
              style={{ ["--sweep" as string]: "var(--pale)" }}
            >
              Start a project <span className="btn-arrow" aria-hidden>→</span>
            </SmartLink>
            <SmartLink href="/projects" className="group label mt-8 flex w-fit items-center gap-4 text-bone">
              <span className="transition-transform duration-500 group-hover:-translate-x-1">
                All projects
              </span>
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-bone/35 transition-colors duration-500 group-hover:border-linen group-hover:bg-linen group-hover:text-moss">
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
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-10 bottom-8 flex items-center gap-6 lg:inset-x-14">
          <span className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-bone/70">
            <span className="relative inline-block h-[1.2em] overflow-hidden">
              <span className="sw-num block">
                {featured.map(({ project: p }) => (
                  <span key={p.slug} className="block h-[1.2em] leading-[1.2em]">
                    {p.index}
                  </span>
                ))}
              </span>
            </span>
            <span className="opacity-50">/ 07</span>
          </span>
          <span className="relative h-px flex-1 bg-bone/15">
            <span className="sw-bar absolute inset-0 origin-left scale-x-0 bg-bone/80" />
          </span>
        </div>
      </div>

      {/* Mobile: swipeable rail */}
      <div className="py-20 md:hidden">
        <div className="sw-head px-5">
          <p className="sw-hfade label mb-4 text-bone/60">Selected work — {count}</p>
          <h2 className="text-[11vw] leading-[1] tracking-[-0.04em]">
            <span className="mask-line">
              <span className="sw-hline block">Work that</span>
            </span>
            <span className="mask-line">
              <span className="sw-hline block">
                <span className="font-medium italic text-pale">speaks</span> for itself.
              </span>
            </span>
          </h2>
          <p className="sw-hfade mt-5 max-w-[19rem] text-[0.92rem] leading-relaxed text-bone/70">
            Homes, restaurants, resorts and parks — across India, the US and Africa.
          </p>
        </div>

        {/* Three copies of the set: the rail parks on the middle one and wraps, so it loops. */}
        <div className="sw-rail mt-10 flex gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[0, 1, 2].flatMap((copy) =>
            featured.map(({ project: p }) => (
              <SmartLink
                key={`${copy}-${p.slug}`}
                href={`/projects/${p.slug}`}
                aria-hidden={copy !== 1 || undefined}
                tabIndex={copy !== 1 ? -1 : undefined}
                className="sw-card block w-[62vw] shrink-0 snap-start"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-b-[28px] bg-ink">
                  <Image
                    src={p.cover}
                    alt={p.name}
                    fill
                    sizes="62vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-4 truncate text-[5vw] leading-[1.15] tracking-[-0.03em]">
                  {p.name}
                </h3>
                <p className="mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-bone/50">
                  {p.category} · {p.location}
                </p>
              </SmartLink>
            )),
          )}
        </div>

        <div className="mt-7 flex items-center gap-4 px-5">
          <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-bone/70">
            <span className="sw-mnum">01</span>{" "}
            <span className="opacity-50">/ {count}</span>
          </span>
          <span className="relative h-px flex-1 bg-bone/15">
            <span
              className="sw-mbar absolute inset-0 origin-left bg-bone/80"
              style={{ transform: "scaleX(0.04)" }}
            />
          </span>
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-bone/50">
            Swipe
          </span>
        </div>

        <div className="mt-12 px-5">
          <p className="font-serif text-[8vw] font-semibold leading-[1.05] tracking-[-0.035em]">
            Your project <span className="font-medium italic text-pale">could be next.</span>
          </p>
          <SmartLink
            href="/contact"
            className="btn-sweep rounded-full label mt-6 inline-flex items-center gap-2.5 bg-linen px-6 py-3.5 text-moss [--sweep:var(--pale)]"
          >
            Start a project{" "}
            <span className="btn-arrow" aria-hidden>
              →
            </span>
          </SmartLink>
          <SmartLink
            href="/projects"
            className="group label mt-6 flex w-fit items-center gap-4 text-bone"
          >
            <span className="transition-transform duration-500 group-hover:-translate-x-1">
              All projects
            </span>
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-bone/35 transition-colors duration-500 group-hover:border-linen group-hover:bg-linen group-hover:text-moss">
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
        </div>
      </div>
    </section>
  );
}
