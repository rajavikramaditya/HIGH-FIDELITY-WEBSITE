"use client";

import { useRef } from "react";
import { useGsap, gsap, prefersReducedMotion, onPageReady } from "@/lib/gsap";

/** Natural size of each hero film, used to map the screen quad onto the frame. */
const DESKTOP_FILM: [number, number] = [1600, 900];
const PHONE_FILM: [number, number] = [608, 1080];

/** Corners of the screen inside the film, as fractions of the frame. */
const QUAD_DESKTOP: [number, number][] = [
  [0.8068, 0.3491],
  [0.9313, 0.2889],
  [0.9313, 0.5472],
  [0.8068, 0.5324],
];
const QUAD_PHONE: [number, number][] = [
  [0.3888, 0.3491],
  [0.7825, 0.2889],
  [0.7825, 0.5472],
  [0.3888, 0.5324],
];

const lines = (text: string, className = "") =>
  text.split("\n").map((line, i) => (
    <span key={`${i}-${line}`} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <span className={`hs-line block ${className}`}>{line}</span>
    </span>
  ));

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    const video = el.querySelector<HTMLVideoElement>(".hs-video");
    const cam = el.querySelector<HTMLElement>(".hs-cam");
    const screen = el.querySelector<HTMLElement>(".hs-screen");
    const screenIn = el.querySelector<HTMLElement>(".hs-screen-in");
    const glare = el.querySelector<HTMLElement>(".hs-glare");
    const cue = el.querySelector<HTMLElement>(".hs-cue");
    if (!video || !cam || !screen || !screenIn || !glare || !cue) return;

    const phone = window.matchMedia("(max-width: 767px)").matches;
    const [filmW, filmH] = phone ? PHONE_FILM : DESKTOP_FILM;
    const quad = phone ? QUAD_PHONE : QUAD_DESKTOP;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const still = prefersReducedMotion() || !!connection?.saveData;
    const html = document.documentElement;
    const lenis = () => window.__lenis as { stop?: () => void; start?: () => void; scrollTo?: (t: number, o?: object) => void } | undefined;

    const block = (e: Event) => e.preventDefault();
    let locked = false;
    const unlock = () => {
      if (!locked) return;
      locked = false;
      html.style.overflow = "";
      window.removeEventListener("touchmove", block);
      lenis()?.start?.();
    };

    const state = { p: 0 };
    const clamp = gsap.utils.clamp(0, 1);
    const easeCam = gsap.parseEase("power2.inOut");
    const easeFlat = gsap.parseEase("power3.inOut");

    /** Drives the camera push: the frame scales until the screen fills the viewport. */
    const draw = () => {
      const p = state.p;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (p <= 0) {
        cam.style.transform = "";
        cam.style.visibility = "";
        screen.style.visibility = "hidden";
        return;
      }
      const cover = Math.max(w / filmW, h / filmH);
      const offX = (w - filmW * cover) / 2;
      const offY = (h - filmH * cover) / 2;
      const pts = quad.map(([x, y]) => [offX + x * filmW * cover, offY + y * filmH * cover]);
      const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4;
      const cy = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4;
      const qw = (pts[1][0] - pts[0][0] + pts[2][0] - pts[3][0]) / 2;
      const qh = (pts[3][1] - pts[0][1] + pts[2][1] - pts[1][1]) / 2;

      const t = easeCam(clamp((p - 0.06) / 0.94));
      const scale = (1.12 * Math.max(w / qw, h / qh)) ** t;
      const tx = gsap.utils.clamp(w - scale * w, 0, cx + (w / 2 - cx) * t - scale * cx);
      const ty = gsap.utils.clamp(h - scale * h, 0, cy + (h / 2 - cy) * t - scale * cy);
      cam.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${scale})`;

      const flat = easeFlat(clamp((t - 0.3) / 0.7));
      const rect: [number, number][] = [
        [0, 0],
        [w, 0],
        [w, h],
        [0, h],
      ];
      screen.style.visibility = "visible";
      screen.style.opacity = String(clamp(p / 0.06));
      screen.style.clipPath = `polygon(${pts
        .map(([x, y], i) => {
          const px = scale * x + tx;
          const py = scale * y + ty;
          return `${(px + (rect[i][0] - px) * flat).toFixed(1)}px ${(py + (rect[i][1] - py) * flat).toFixed(1)}px`;
        })
        .join(",")})`;

      const fit = Math.min(1, Math.min((scale * qw) / w, (scale * qh) / h));
      screenIn.style.transform = `translate3d(${(scale * cx + tx - w / 2) * (1 - flat)}px,${
        (scale * cy + ty - h / 2) * (1 - flat)
      }px,0) scale(${fit + (1 - fit) * flat})`;
      glare.style.opacity = String(1 - flat);
      cam.style.visibility = flat >= 1 ? "hidden" : "";
    };

    const radiusOf = (node: Element) => parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;

    let stepping = false;
    let stepTween: gsap.core.Tween | null = null;

    /** Lands on the services section once the camera has pushed all the way in. */
    const land = () => {
      const services = document.getElementById("services");
      const target = services
        ? services.getBoundingClientRect().top + window.scrollY + radiusOf(services)
        : window.innerHeight;
      lenis()?.scrollTo?.(target, { immediate: true, force: true });
      window.scrollTo(0, target);
      unlock();
      requestAnimationFrame(() => {
        state.p = 0;
        draw();
        screenIn.replaceChildren();
        gsap.set(cue, { autoAlpha: 1 });
        stepping = false;
      });
    };

    /** Mirrors the services section inside the screen, then pushes the camera in. */
    const stepIn = () => {
      if (stepping) return;
      stepping = true;
      if (!locked) {
        locked = true;
        lenis()?.stop?.();
        html.style.overflow = "hidden";
        window.addEventListener("touchmove", block, { passive: false });
      }

      const services = document.getElementById("services");
      if (services) {
        gsap.set(services.querySelectorAll(".sv-line"), { yPercent: 0 });
        gsap.set(services.querySelectorAll(".sv-fade"), { autoAlpha: 1, y: 0 });
        const clone = services.cloneNode(true) as HTMLElement;
        clone.removeAttribute("id");
        clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
        clone.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("inert", "");
        Object.assign(clone.style, {
          position: "absolute",
          left: "0",
          top: `${-radiusOf(services)}px`,
          width: "100%",
          margin: "0",
          pointerEvents: "none",
        });
        screenIn.replaceChildren(clone);
      }

      gsap.to([".hs-copy", cue], { autoAlpha: 0, duration: 0.35, overwrite: "auto" });
      stepTween = gsap.to(state, {
        p: 1,
        duration: 2.2,
        ease: "none",
        onUpdate: draw,
        onComplete: land,
      });
    };

    let ended = false;
    const armed = () => ended && !stepping && window.scrollY < 0.08 * window.innerHeight;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY <= 0 || !armed()) return;
      e.preventDefault();
      e.stopPropagation();
      stepIn();
    };
    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!armed() || touchY - (e.touches[0]?.clientY ?? touchY) < 8) return;
      e.preventDefault();
      stepIn();
    };
    const onKey = (e: KeyboardEvent) => {
      if (!["ArrowDown", "PageDown", " ", "Spacebar"].includes(e.key) || !armed()) return;
      e.preventDefault();
      stepIn();
    };

    let bound = false;
    const bind = (on: boolean) => {
      if (on === bound) return;
      bound = on;
      const fn = on ? window.addEventListener : window.removeEventListener;
      fn("wheel", onWheel as EventListener, { capture: true, passive: false });
      fn("touchstart", onTouchStart as EventListener, { passive: true });
      fn("touchmove", onTouchMove as EventListener, { passive: false });
      fn("keydown", onKey as EventListener);
    };
    const syncBinding = () => bind(ended && window.scrollY < 0.08 * window.innerHeight);
    window.addEventListener("scroll", syncBinding, { passive: true });

    let introPlayed = false;
    let sourceReady = false;
    let started = false;
    let objectUrl = "";
    const abort = new AbortController();

    const tryPlay = () => {
      if (still || !introPlayed || !sourceReady || started) return;
      if (window.scrollY > 0.25 * window.innerHeight) return;
      started = true;
      video.currentTime = 0;
      void video.play().catch(() => {});
    };

    const onPlaying = () => gsap.to(video, { opacity: 1, duration: 0.5, ease: "power1.out" });
    const onTime = () => {
      if (video.duration && video.currentTime > video.duration - 1.6) {
        gsap.to(".hs-copy", { autoAlpha: 0, duration: 0.6, overwrite: "auto" });
      }
    };
    const onEnded = () => {
      ended = true;
      gsap.to(cue, { autoAlpha: 1, duration: 0.8, delay: 0.3 });
      syncBinding();
    };

    const io = new IntersectionObserver(([entry]) => {
      if (!started || ended) return;
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    io.observe(el);
    video.addEventListener("playing", onPlaying, { once: true });
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("ended", onEnded, { once: true });

    if (!still) {
      const src = phone ? "/hero/hero-m.mp4" : "/hero/hero-d.mp4";
      const use = (url: string) => {
        video.src = url;
        sourceReady = true;
        tryPlay();
      };
      fetch(src, { signal: abort.signal })
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.blob();
        })
        .then((blob) => {
          objectUrl = URL.createObjectURL(blob);
          use(objectUrl);
        })
        .catch(() => {
          if (!abort.signal.aborted) use(src);
        });
    }

    gsap.set(".hs-line", { y: 0, yPercent: 110 });
    gsap.set(".hs-fade", { autoAlpha: 0, y: 14 });
    gsap.set(cue, { autoAlpha: 0 });

    const intro = gsap
      .timeline({ paused: true, defaults: { ease: "expo.out" } })
      .fromTo(".hs-stage", { scale: 1.12 }, { scale: 1, duration: 2.4, clearProps: "transform" }, 0)
      .to(".hs-line", { yPercent: 0, duration: 1.4, stagger: 0.12, clearProps: "transform" }, 0.25)
      .to(
        ".hs-fade",
        { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, clearProps: "transform" },
        0.7,
      );

    const offReady = onPageReady(() => {
      introPlayed = true;
      tryPlay();
      intro.play();
    });

    gsap.to(".hs-copy", {
      yPercent: -18,
      autoAlpha: 0,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "75% top", scrub: true },
    });

    return () => {
      offReady();
      abort.abort();
      stepTween?.kill();
      unlock();
      bind(false);
      io.disconnect();
      window.removeEventListener("scroll", syncBinding);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("ended", onEnded);
      video.pause();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, root);

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[100svh] w-full overflow-hidden bg-ink text-bone"
      aria-label="Space, shaped by purpose"
    >
      <div className="hs-stage absolute inset-0">
        <div className="hs-cam absolute inset-0 origin-top-left">
          <picture>
            <source media="(max-width: 767px)" srcSet="/hero/poster-m.webp" />
            <img
              src="/hero/poster-d.webp"
              alt=""
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          <video
            className="hs-video absolute inset-0 h-full w-full object-cover opacity-0"
            muted
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden
          />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />

      <div className="hs-copy absolute inset-x-5 bottom-14 md:inset-x-10 md:bottom-16 md:max-w-[62rem]">
        <p className="hs-fade label mb-5 tracking-[0.18em] text-bone/80 md:mb-7">
          Merakk Studios · Est. 2024 · Agra
        </p>
        <h1 className="text-[13vw] leading-[0.98] tracking-[-0.035em] md:text-[7vw]">
          {lines("Space, shaped")}
          {lines("by purpose.", "font-medium italic text-pale")}
        </h1>
        <p className="hs-fade mt-6 max-w-md text-[0.98rem] leading-relaxed text-bone/80 md:mt-9 md:text-[1.06rem]">
          Architecture, interiors and landscape — designed and built under one roof.
        </p>
      </div>

      <div className="hs-cue pointer-events-none invisible absolute bottom-8 left-1/2 z-[55] flex -translate-x-1/2 flex-col items-center gap-3 md:bottom-10">
        <span className="label text-[0.66rem] text-bone/85">Scroll to step in</span>
        <span className="relative block h-12 w-px overflow-hidden bg-bone/30">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[hs-drip_1.8s_ease-in-out_infinite] bg-bone" />
        </span>
      </div>

      <div
        aria-hidden
        className="hs-screen bg-wash pointer-events-none invisible absolute inset-0 z-[60] text-ink"
      >
        <div className="hs-screen-in absolute inset-0 overflow-hidden" />
        <div className="hs-glare absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_38%,rgba(28,35,29,0.18)_100%)]" />
      </div>
    </section>
  );
}
