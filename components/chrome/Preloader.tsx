"use client";

import { useRef } from "react";
import { useGsap, gsap, prefersReducedMotion, setPageReady } from "@/lib/gsap";
import { loader } from "@/lib/site";
import LoaderArt from "./LoaderArt";

/** Counter value (0–100) at which each stage label takes over. */
const STAGE_AT = [0, 14, 36, 46, 60, 74, 84, 94];
/** Counter value at which each dimension callout is drawn. */
const CALLOUT_AT = [38, 64, 88];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLSpanElement>(null);

  useGsap(() => {
    const el = root.current;
    if (!el) return;

    const finish = () => {
      gsap.set(el, { display: "none" });
      document.documentElement.dataset.introDone = "1";
      window.dispatchEvent(new Event("mk:intro-done"));
      setPageReady(true);
    };

    if (document.documentElement.dataset.intro === "skip" || prefersReducedMotion()) {
      finish();
      return;
    }

    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("lenis-stopped");

    // Prime every drawn path with a dash offset equal to its length.
    el.querySelectorAll<SVGPathElement>(".pl-draw").forEach((p) => {
      const len = p.getTotalLength();
      const dash = (p as SVGPathElement & { dataset: DOMStringMap }).dataset.dash;
      p.style.strokeDasharray = dash ?? `${len}`;
      if (!dash) p.style.strokeDashoffset = `${len}`;
    });

    gsap.set(".pl-draw[data-dash]", { autoAlpha: 0 });
    gsap.set(".pl-rise", { scaleY: 0, transformOrigin: "50% 100%" });
    gsap.set(".pl-drop", { y: -26, autoAlpha: 0 });
    gsap.set(".pl-fill, .pl-tree, .pl-shadow, .pl-dimtxt, .pl-pen, .pl-call, .pl-stamp", {
      autoAlpha: 0,
    });
    gsap.set(".pl-tree", { scale: 0, transformOrigin: "50% 100%" });
    gsap.set(".pl-house", { visibility: "visible" });
    gsap.set(".pl-win", { clipPath: "circle(0% at 50% 45%)" });

    /** Maps a 0–100 progress value to a timeline position. */
    const at = (v: number) => 0.35 + (v / 100) * 3.4;

    const count = { v: 0 };
    let lastStage = -1;

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        document.documentElement.classList.remove("lenis-stopped");
        finish();
      },
    });

    tl.from(
      ".pl-head",
      { yPercent: 110, duration: 0.8, ease: "expo.out", stagger: 0.06 },
      0,
    )
      .to(
        count,
        {
          v: 100,
          duration: 3.4,
          ease: "none",
          onUpdate: () => {
            const v = Math.round(count.v);
            if (counter.current) counter.current.textContent = String(v).padStart(3, "0");
            const i = STAGE_AT.filter((s) => v >= s).length - 1;
            if (i !== lastStage && stage.current) {
              lastStage = i;
              stage.current.textContent = loader.stages[i];
              gsap.fromTo(
                stage.current,
                { yPercent: 100 },
                { yPercent: 0, duration: 0.3, ease: "power3.out" },
              );
            }
            gsap.set(".pl-bar", { scaleX: count.v / 100 });
          },
        },
        0.35,
      )
      .to(".pl-grid", { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, at(0))
      .fromTo(".pl-art", { scale: 0.96 }, { scale: 1.02, duration: 3.4, ease: "none" }, 0.35)
      .to(".pl-draw[data-dash]", { autoAlpha: 1, duration: 0.4, stagger: 0.1 }, at(20))
      .to(
        ".pl-dim",
        { strokeDashoffset: 0, duration: 0.3, ease: "power2.out", stagger: 0.05 },
        at(28),
      )
      .to(".pl-dimtxt", { autoAlpha: 1, duration: 0.3 }, at(33));

    // A pen head traces each hard edge as it is drawn.
    const pen = el.querySelector<SVGGElement>(".pl-pen");
    const edges = gsap.utils.toArray<SVGPathElement>(".pl-edge");
    if (pen) {
      tl.set(pen, { autoAlpha: 1 }, at(12));
      edges.forEach((edge, i) => {
        const len = edge.getTotalLength();
        tl.to(
          edge,
          {
            strokeDashoffset: 0,
            duration: 0.19,
            ease: "none",
            onUpdate(this: gsap.core.Tween) {
              const pt = edge.getPointAtLength(len * this.progress());
              pen.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
            },
          },
          at(12) + 0.19 * i,
        );
      });
      tl.to(pen, { autoAlpha: 0, duration: 0.2 }, at(12) + 0.19 * edges.length);
    }

    CALLOUT_AT.forEach((v, i) => {
      tl.to(`.pl-call-${i}`, { autoAlpha: 1, duration: 0.2 }, at(v)).to(
        `.pl-call-${i} .pl-draw`,
        { strokeDashoffset: 0, duration: 0.35, ease: "power2.out" },
        at(v),
      );
    });

    tl.to(".pl-plinth", { autoAlpha: 1, duration: 0.3 }, at(36))
      .to(".pl-hidden", { autoAlpha: 0, duration: 0.4 }, at(44))
      .to(".pl-ground", { autoAlpha: 1, duration: 0.05 }, at(46))
      .to(
        ".pl-ground .pl-rise",
        { scaleY: 1, duration: 0.45, ease: "power3.out", stagger: 0.05 },
        at(46),
      )
      .to(".pl-col", { autoAlpha: 1, duration: 0.2 }, at(56))
      .to(".pl-upper", { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, at(60))
      .to(".pl-grid", { opacity: 0.4, duration: 0.6 }, at(70))
      .to(".pl-roof", { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }, at(74))
      .to(".pl-glass", { fill: "#fff3d9", duration: 0.35, stagger: 0.07 }, at(84))
      .to(".pl-louver", { strokeDashoffset: 0, duration: 0.35 }, at(86))
      .to(".pl-shadow", { autoAlpha: 1, duration: 0.5 }, at(86))
      .to(
        ".pl-tree",
        { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", stagger: 0.08 },
        at(90),
      )
      .fromTo(
        ".pl-stamp",
        { autoAlpha: 0, scale: 1.9, rotate: -4 },
        { autoAlpha: 0.9, scale: 1, rotate: -11, duration: 0.32, ease: "power3.out" },
        at(92),
      )
      .fromTo(
        ".pl-art",
        { x: 0 },
        { x: 2, duration: 0.05, yoyo: true, repeat: 3, ease: "none" },
        at(92) + 0.18,
      );

    // Iris open onto the hero still.
    const end = at(100);
    tl.to(".pl-ui, .pl-stamp", { autoAlpha: 0, duration: 0.4 }, end + 0.55)
      .to(".pl-art", { scale: 0.96, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, end + 0.7)
      .to(
        ".pl-win",
        { clipPath: "circle(75% at 50% 45%)", duration: 1.2, ease: "expo.inOut" },
        end + 0.65,
      )
      .fromTo(
        ".pl-win img",
        { scale: 1.15 },
        { scale: 1, duration: 1.3, ease: "expo.inOut" },
        end + 0.65,
      )
      .to(".pl-win", { autoAlpha: 0, duration: 0.5 }, end + 1.6);

    return () => {
      document.body.style.overflow = "";
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, root);

  return (
    <div ref={root} className="preloader fixed inset-0 z-[85] overflow-hidden bg-linen text-ink">
      <div className="pl-art absolute inset-x-0 top-[45%] flex -translate-y-1/2 justify-center">
        <LoaderArt />
        <div className="pl-stamp pointer-events-none absolute left-[calc(50%+min(18vw,110px))] top-[calc(50%+min(10vw,48px))] rounded-[3px] border-2 border-[#4a5634] px-3 py-1.5 text-center text-[#4a5634] outline outline-1 outline-offset-2 outline-[#4a5634]">
          <span className="block text-sm font-bold uppercase leading-none tracking-[0.28em] md:text-base">
            {loader.stamp}
          </span>
          <span className="mt-1 block text-[0.5rem] font-semibold uppercase tracking-[0.2em] md:text-[0.55rem]">
            {loader.stampLine}
          </span>
        </div>
      </div>

      <div className="pl-win absolute inset-0 overflow-hidden bg-[#c8ccd0]">
        <picture>
          <source media="(max-width: 767px)" srcSet="/hero/poster-m.webp" />
          <img
            src="/hero/poster-d.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        </picture>
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/25 to-transparent" />
      </div>

      <div className="pl-ui pointer-events-none absolute inset-0">
        <div className="absolute inset-2.5 border border-ink/15 md:inset-4" />

        <div className="absolute inset-x-4 top-5 flex justify-between gap-6 md:inset-x-8 md:top-8">
          <span className="block overflow-hidden">
            <span className="pl-head label block">MERAKK / STUDIOS</span>
          </span>
          <span className="block overflow-hidden text-right">
            <span className="pl-head label block opacity-50">{loader.sheet}</span>
          </span>
        </div>

        <div className="absolute inset-x-0 top-[calc(45%+min(30vw,165px)+24px)] flex flex-col items-center gap-2">
          <span className="block overflow-hidden">
            <span
              ref={counter}
              className="pl-head block font-serif text-4xl leading-none tabular-nums md:text-5xl"
            >
              000
            </span>
          </span>
          <span className="relative block h-4 overflow-hidden">
            <span ref={stage} className="label block opacity-60">
              {loader.stages[0]}
            </span>
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-5 md:inset-x-8 md:bottom-8">
          <div className="mb-3 flex items-end justify-between gap-4">
            <span className="block overflow-hidden">
              <span className="pl-head label block opacity-45">
                Architecture · Interior · Landscape
              </span>
            </span>
            <span className="block overflow-hidden md:hidden">
              <span className="pl-head label block opacity-45">Est. 2024 · Agra</span>
            </span>
            <span className="block overflow-hidden">
              <span className="pl-head hidden grid-cols-4 border border-ink/15 text-left md:grid">
                {loader.meta.map((m, i) => (
                  <span key={m.k} className={`block px-3 py-1.5 ${i ? "border-l border-ink/15" : ""}`}>
                    <span className="block text-[0.5rem] uppercase tracking-[0.18em] opacity-50">
                      {m.k}
                    </span>
                    <span className="block text-[0.7rem] font-semibold">{m.v}</span>
                  </span>
                ))}
              </span>
            </span>
          </div>
          <div className="relative h-px w-full bg-ink/10">
            <div className="pl-bar absolute inset-0 origin-left scale-x-0 bg-ink" />
          </div>
        </div>
      </div>
    </div>
  );
}
