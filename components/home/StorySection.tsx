"use client";

import SmartLink from "@/components/ui/SmartLink";
import { useRef } from "react";
import { useGsap, gsap, ScrollTrigger, motionScale, refreshOnImagesLoaded } from "@/lib/gsap";
import { storyNumbers, storyPhotos, storyValues, unsplash } from "@/lib/site";
import Roll from "@/components/ui/Roll";

const story = {
  eyebrow: "People & process",
  title: ["A studio built on", "honesty, accountability", "and precision."],
  foundTitle: ["2024 Year", "of Foundation"],
  foundText1:
    "Founded in Agra by Ar. Karan Lodhi, Ar. Khushboo Rajput and Ar. Avantika Lodhi, bringing more than a decade of practice under one roof.",
  foundText2:
    "From concept design to on-site execution, the studio takes complete responsibility for design intent, quality, timelines and budgets.",
  homeButton: "Meet the studio →",
};

const places = [
  "Agra", "Tanzania", "France", "Texas", "Ohio", "New Jersey",
  "Florida", "Hyderabad", "Pune", "Dubai", "Hawaii", "Denver",
];

const badgeSkins = [
  "bg-ink text-bone shadow-[0_18px_40px_-18px_rgba(28,35,29,0.55)]",
  "bg-paper text-ink ring-1 ring-inset ring-ink/15 shadow-[0_18px_40px_-20px_rgba(28,35,29,0.35)]",
  "bg-stone text-paper shadow-[0_18px_40px_-18px_rgba(28,35,29,0.45)]",
];

/** Eight radial spokes used by the values wheel on the studio page. */
const spokes = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
  const at = (r: number, t: number) =>
    [Math.cos(t) * r, Math.sin(t) * r].map((n) => +n.toFixed(1)) as [number, number];
  const [x1, y1] = at(175, a);
  const [cx1, cy1] = at(250, a + 0.42);
  const [cx2, cy2] = at(330, a + 0.1);
  const [x2, y2] = at(400, a + 0.3);
  const [lx, ly] = at(455, a + 0.32);
  let rot = ((a + 0.32) * 180) / Math.PI + 90;
  if (rot > 90 && rot < 270) rot -= 180;
  return { d: `M${x1} ${y1} C${cx1} ${cy1} ${cx2} ${cy2} ${x2} ${y2}`, lx, ly, rot: +rot.toFixed(1) };
});

export default function StorySection({ full = false }: { full?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const photos = [...storyPhotos, ...storyPhotos];

  useGsap(() => {
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(
      { desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" },
      (ctx) => {
        const isDesktop = !!ctx.conditions?.desktop;
        const box = { w: el.offsetWidth, h: el.offsetHeight, cy: 0 };
        const H = () => box.h;

        const photoEls = gsap.utils.toArray<HTMLElement>(".ss-photo", el);
        const badgeEls = gsap.utils.toArray<HTMLElement>(".ss-badge", el);
        const photoWrap = el.querySelector<HTMLElement>(".ss-photos");
        const awHead = el.querySelector<HTMLElement>(".ss-aw-head");

        // The three ring states: off-screen below, centred, then swung left.
        const stateA = () =>
          isDesktop
            ? { cx: 0.5 * box.w, cy: 0.66 * H() + box.w, R: box.w }
            : { cx: 0.5 * box.w, cy: 0.7 * H() + 1.25 * box.w, R: 1.25 * box.w };
        const stateB = () =>
          isDesktop
            ? { cx: 0.5 * box.w, cy: 0.5 * H(), R: 0.5 * H() }
            : { cx: 0.5 * box.w, cy: 0.46 * H(), R: 0.42 * H() };
        const stateC = () =>
          isDesktop
            ? { cx: 0.33 * box.w - 0.62 * H(), cy: 0.5 * H(), R: 0.62 * H() }
            : { cx: 0.24 * box.w - 0.75 * H(), cy: 0.5 * H(), R: 0.75 * H() };

        const measure = () => {
          box.w = el.offsetWidth;
          box.h = el.offsetHeight;
          box.cy = awHead ? awHead.offsetTop + awHead.offsetHeight / 2 + 0.02 * box.h : 0;
        };
        measure();

        const badgeSize = () => (isDesktop ? Math.max(84, 0.085 * box.w) : 0.17 * box.w);

        const ring = { ...stateA(), rot: 0, op: full ? 0 : 1 };
        const badges = { f: 1.8, size: badgeSize(), rot: 0, op: 0 };
        let drift = 0;

        const layoutBadges = () => {
          if (!badgeEls.length) return;
          const step = 360 / badgeEls.length;
          const cx = box.w / 2;
          const cy = box.cy;
          const rx = (isDesktop ? 0.35 * box.w : 0.42 * box.w) * badges.f;
          const ry = (isDesktop ? 0.3 * H() : 0.24 * H()) * badges.f;
          badgeEls.forEach((b, i) => {
            const a = ((i * step + badges.rot + drift) * Math.PI) / 180;
            const depth = -Math.cos(a);
            const t = (depth + 1) / 2;
            const x = cx + rx * Math.sin(a);
            const y = cy - ry * Math.cos(a);
            b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${(0.6 + 0.4 * t).toFixed(3)})`;
            if (b.dataset.s !== String(badges.size)) {
              b.dataset.s = String(badges.size);
              b.style.width = b.style.height = `${badges.size}px`;
            }
            b.style.zIndex = String((depth > 0 ? 101 : 1) + Math.round(98 * t));
            b.style.opacity = String(badges.op * (0.28 + 0.72 * t * t));
          });
        };

        const layout = () => {
          const step = 360 / photoEls.length;
          const size = Math.min(
            (2 * Math.PI * ring.R) / (1.32 * photoEls.length),
            box.w * (isDesktop ? 0.15 : 0.27),
          );
          photoEls.forEach((p, i) => {
            const deg = i * step + ring.rot;
            const a = (deg * Math.PI) / 180;
            const x = ring.cx + ring.R * Math.sin(a);
            const y = ring.cy - ring.R * Math.cos(a);
            p.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${deg}deg)`;
            if (p.dataset.s !== size.toFixed(1)) {
              p.dataset.s = size.toFixed(1);
              p.style.width = `${size}px`;
              p.style.height = `${0.78 * size}px`;
            }
          });
          if (photoWrap) photoWrap.style.opacity = String(ring.op);
          layoutBadges();
        };

        gsap.set(full ? ".ss-line, .ss-aw-line" : ".ss-line", { y: 0, yPercent: 110 });
        gsap.set(".ss-found, .ss-stats, .ss-cta", { autoAlpha: 0 });
        gsap.set(".ss-stat", { opacity: 0.2 });
        if (full) {
          gsap.set(".ss-spoke-line", { strokeDashoffset: 1 });
          gsap.set(".ss-spoke-label, .ss-values-center", { autoAlpha: 0 });
        }

        // Timeline beats, in scroll-seconds.
        const tValues = full ? 1.9 : 0;
        const tStatement = tValues + 1.3;
        const tFound = tStatement + 1.9;
        const tStats = tFound + 0.7 + 2.25 + 0.5;
        const tEnd = full ? tStats + 2.1 : tStats + 0.6;

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          onUpdate: layout,
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${H() * tEnd * 0.85 * motionScale()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(ring, { rot: -200, duration: tEnd, ease: "none" }, 0);

        if (full) {
          tl.to(".ss-spoke-line", { strokeDashoffset: 0, duration: 0.7, stagger: 0.06, ease: "power2.out" }, 0)
            .to(".ss-spoke-label", { autoAlpha: 1, duration: 0.3, stagger: 0.05 }, 0.3)
            .to(".ss-values-center", { autoAlpha: 1, duration: 0.4 }, 0.15)
            .fromTo(".ss-values", { rotation: 0 }, { rotation: 40, duration: tValues, ease: "none" }, 0)
            .to(
              ".ss-values-wrap",
              { autoAlpha: 0, scale: 0.7, y: () => -(0.25 * H()), duration: 0.6 },
              tValues - 0.45,
            )
            .to(ring, { op: 1, duration: 0.5 }, tValues - 0.2);
        }

        tl.to(".ss-line", { yPercent: 0, stagger: 0.07, duration: 0.6, ease: "expo.out" }, tValues)
          .fromTo(".ss-kicker", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, tValues)
          .to(".ss-statement", { autoAlpha: 0, y: () => -(0.12 * H()), duration: 0.5 }, tStatement)
          .fromTo(
            ring,
            { cx: () => stateA().cx, cy: () => stateA().cy, R: () => stateA().R },
            {
              cx: () => stateB().cx,
              cy: () => stateB().cy,
              R: () => stateB().R,
              duration: 1.4,
              ease: "power3.inOut",
            },
            tStatement,
          )
          .fromTo(
            ".ss-found",
            { autoAlpha: 0, scale: 0.92 },
            { autoAlpha: 1, scale: 1, duration: 0.5 },
            tStatement + 0.7,
          )
          .to(".ss-found", { autoAlpha: 0, scale: 1.05, duration: 0.4 }, tFound)
          .to(
            ring,
            {
              cx: () => stateC().cx,
              cy: () => stateC().cy,
              R: () => stateC().R,
              duration: 1.3,
              ease: "power3.inOut",
            },
            tFound,
          )
          .to(".ss-stats", { autoAlpha: 1, duration: 0.4 }, tFound + 0.4)
          .to(".ss-stat-0", { opacity: 1, duration: 0.3 }, tFound + 0.6);

        for (let i = 1; i < storyNumbers.length; i++) {
          const at = tFound + 0.7 + (i - 1) * 0.75;
          tl.to(".ss-list", { y: () => -i * H() * 0.3, duration: 0.6 }, at)
            .to(`.ss-stat-${i - 1}`, { opacity: 0.2, duration: 0.3 }, at)
            .to(`.ss-stat-${i}`, { opacity: 1, duration: 0.3 }, at + 0.3);
        }

        if (!full) {
          tl.to(".ss-cta", { autoAlpha: 1, duration: 0.4 }, tStats - 0.4);
        } else {
          tl.to(ring, { R: () => 1.8 * stateC().R, op: 0, duration: 0.8 }, tStats)
            .to(".ss-stats", { autoAlpha: 0, duration: 0.4 }, tStats)
            .to(".ss-aw-line", { yPercent: 0, stagger: 0.07, duration: 0.6, ease: "expo.out" }, tStats + 0.35)
            .fromTo(
              badges,
              { f: 1.8, size: badgeSize(), op: 0 },
              { f: 1, size: badgeSize(), op: 1, duration: 1, ease: "power3.out" },
              tStats + 0.2,
            )
            .to(badges, { rot: -150, duration: tEnd - tStats, ease: "none" }, tStats)
            .to(".ss-cta", { autoAlpha: 1, duration: 0.4 }, tStats + 1);
        }

        // Badges keep drifting gently while the section is on screen.
        const tick = (_t: number, dt: number) => {
          const st = tl.scrollTrigger;
          if (!st) return;
          const y = st.scroll();
          if (y < st.start - H() || y > st.end + H() || badges.op <= 0.01) return;
          drift -= 0.008 * Math.min(dt, 50);
          layoutBadges();
        };
        if (full) gsap.ticker.add(tick);

        const cleanup = refreshOnImagesLoaded(el, [...photoEls, ...badgeEls]);
        layout();
        ScrollTrigger.addEventListener("refreshInit", measure);
        ScrollTrigger.addEventListener("refresh", layout);

        return () => {
          cleanup();
          ScrollTrigger.removeEventListener("refreshInit", measure);
          ScrollTrigger.removeEventListener("refresh", layout);
          if (full) gsap.ticker.remove(tick);
        };
      },
    );

    return () => mm.revert();
  }, root);

  return (
    <section
      id="studio"
      ref={root}
      className="relative z-20 h-[100svh] w-full overflow-hidden bg-bone text-ink"
    >
      {full && (
        <div className="ss-values-wrap pointer-events-none absolute inset-0 flex items-center justify-center">
          <p className="label absolute left-4 top-20 text-stone md:left-8 md:top-24">Our approach</p>
          <div className="ss-values relative aspect-square w-[min(92vmin,96vw)]">
            <svg viewBox="-500 -500 1000 1000" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              {spokes.map((s, i) => (
                <path
                  key={i}
                  className="ss-spoke-line"
                  d={s.d}
                  pathLength={1}
                  fill="none"
                  stroke="rgba(28,35,29,0.45)"
                  strokeWidth={1.4}
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
                />
              ))}
            </svg>
            {spokes.map((s, i) => (
              <span
                key={i}
                className="ss-spoke-label label absolute whitespace-nowrap text-[0.5rem] text-ink/70 md:text-[0.6rem]"
                style={{
                  left: `${50 + s.lx / 10}%`,
                  top: `${50 + s.ly / 10}%`,
                  transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
                }}
              >
                {String(i + 1).padStart(2, "0")} {storyValues[i]}
              </span>
            ))}
            <h3 className="ss-values-center absolute inset-0 flex items-center justify-center text-center text-[7vw] font-medium leading-[1.02] tracking-[-0.03em] md:text-[2.6vw]">
              <span>
                Design as a long-term
                <br />
                responsibility
              </span>
            </h3>
          </div>
        </div>
      )}

      <div className="ss-photos pointer-events-none absolute inset-0">
        {photos.map((id, i) => (
          <div
            key={`${id}-${i}`}
            className="ss-photo absolute left-0 top-0 overflow-hidden rounded-[6px] shadow-[0_8px_24px_-12px_rgba(28,35,29,0.45)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={unsplash(id, 500)} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div className="ss-statement absolute left-4 right-4 top-[15%] md:left-8 md:right-auto md:top-[16%] md:w-[58vw]">
        <p className="ss-kicker label mb-4 text-stone">{story.eyebrow}</p>
        <h2 className="display text-[11vw] leading-[0.98] md:text-[5vw]">
          {story.title.map((line, i) => (
            <span key={i} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
              <span className="ss-line block">{line}</span>
            </span>
          ))}
        </h2>
      </div>

      <div className="ss-found absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <h3 className="text-[16vw] font-medium leading-[0.95] tracking-[-0.045em] md:text-[6.2vw]">
          {story.foundTitle[0]}
          <br />
          {story.foundTitle[1]}
        </h3>
        <div className="mt-6 grid max-w-xl grid-cols-1 gap-4 text-[0.7rem] leading-relaxed text-ink/70 md:mt-8 md:grid-cols-2 md:gap-10 md:text-left">
          <p>{story.foundText1}</p>
          <p>{story.foundText2}</p>
        </div>
      </div>

      <div className="ss-stats absolute inset-y-0 left-[40%] right-4 md:left-[52%] md:right-8">
        <div className="ss-list absolute inset-x-0 top-[35%]">
          {storyNumbers.map((s, i) => (
            <div key={s.n} className={`ss-stat ss-stat-${i} flex h-[30svh] flex-col`}>
              <span className="text-[13vw] font-medium leading-none tracking-[-0.04em] md:text-[4.8vw]">
                {s.n}
              </span>
              <span className="display mt-1 pl-[0.9em] text-[8.5vw] leading-[0.95] md:text-[3.3vw]">
                {s.l[0]}
                <br />
                <span className="-ml-[0.9em]">{s.l[1]}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {full && (
        <>
          <div className="ss-badges pointer-events-none absolute inset-0">
            {places.map((p, i) => (
              <div
                key={p}
                className={`ss-badge absolute left-0 top-0 flex items-center justify-center rounded-full p-2 text-center text-[0.55rem] font-semibold uppercase leading-tight tracking-[0.12em] md:text-[0.68rem] ${badgeSkins[i % badgeSkins.length]}`}
              >
                {p}
              </div>
            ))}
          </div>
          <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center">
            <h2 className="ss-aw-head display text-[10.5vw] leading-[1] md:text-[7vw]">
              {["Designing across", "India, the US,", "Africa and Europe."].map((line, i) => (
                <span key={i} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
                  <span className="ss-aw-line block">{line}</span>
                </span>
              ))}
            </h2>
          </div>
        </>
      )}

      <div className="ss-cta pointer-events-none absolute inset-x-0 bottom-[5svh] z-[300] flex justify-center">
        <SmartLink
          href={full ? "/contact" : "/studio"}
          className="btn-sweep label pointer-events-auto inline-flex items-center gap-3 rounded-full bg-moss px-8 py-4 text-linen"
        >
          <Roll>{full ? "Start a project →" : story.homeButton}</Roll>
        </SmartLink>
      </div>
    </section>
  );
}
