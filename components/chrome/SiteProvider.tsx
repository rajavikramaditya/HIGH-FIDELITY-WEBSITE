"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  refreshSorted,
  setPageReady,
} from "@/lib/gsap";
import { site } from "@/lib/site";

type SiteCtx = {
  lenis: Lenis | null;
  navigate: (href: string) => void;
};

const Ctx = createContext<SiteCtx>({ lenis: null, navigate: () => {} });

export const useSite = () => useContext(Ctx);

export default function SiteProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const leaving = useRef(false);
  const pendingHash = useRef<string | null>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    ScrollTrigger.clearScrollMemory("manual");
    window.scrollTo(0, 0);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const instance = new Lenis({
      lerp: reduced ? 1 : 0.09,
      smoothWheel: !reduced && !ScrollTrigger.isTouch,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      syncTouch: false,
      autoResize: true,
    });

    lenisRef.current = instance;
    instance.scrollTo(0, { immediate: true, force: true });
    window.__lenis = instance;
    setLenis(instance);
    if (!ScrollTrigger.isTouch) instance.on("scroll", ScrollTrigger.update);

    const raf = (t: number) => instance.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => refreshSorted();
    refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("load", refresh);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      const instance = lenisRef.current;

      if (url.pathname === window.location.pathname) {
        if (url.hash) instance?.scrollTo(url.hash, { duration: 1.6 });
        else instance?.scrollTo(0, { duration: 1.6 });
        return;
      }
      if (leaving.current) return;

      leaving.current = true;
      pendingHash.current = url.hash || null;
      setPageReady(false);
      instance?.stop();

      if (prefersReducedMotion()) {
        router.push(url.pathname + url.search, { scroll: false });
        return;
      }

      gsap
        .timeline()
        .set(curtain.current, { display: "flex", clipPath: "inset(100% 0% 0% 0%)" })
        .set(label.current, { yPercent: 110 })
        .to(curtain.current, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
          ease: "expo.inOut",
        })
        .to(label.current, { yPercent: 0, duration: 0.6, ease: "expo.out" }, "-=0.35")
        .add(() => router.push(url.pathname + url.search, { scroll: false }));
    },
    [router],
  );

  useEffect(() => {
    const instance = lenisRef.current;

    if (!leaving.current) {
      if (!instance) return;
      window.scrollTo(0, 0);
      instance.scrollTo(0, { immediate: true, force: true });
      const id = requestAnimationFrame(() => refreshSorted());
      return () => cancelAnimationFrame(id);
    }

    window.scrollTo(0, 0);
    instance?.scrollTo(0, { immediate: true, force: true });
    instance?.start();

    const el = curtain.current;
    const id = requestAnimationFrame(() => {
      refreshSorted();
      if (prefersReducedMotion()) {
        leaving.current = false;
        gsap.set(el, { display: "none" });
        setPageReady(true);
        return;
      }
      gsap
        .timeline({
          onComplete: () => {
            leaving.current = false;
            gsap.set(el, { display: "none" });
            if (pendingHash.current) {
              instance?.scrollTo(pendingHash.current, { duration: 1.6 });
              pendingHash.current = null;
            }
          },
        })
        .to(label.current, { yPercent: -110, duration: 0.5, ease: "expo.in" })
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "expo.inOut" }, "-=0.1")
        .add(() => setPageReady(true), "-=0.6");
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <Ctx.Provider value={{ lenis, navigate }}>
      {children}
      <div
        ref={curtain}
        aria-hidden
        className="fixed inset-0 z-[80] hidden items-center justify-center bg-night text-bone"
      >
        <div className="overflow-hidden">
          <div ref={label} className="label tracking-[0.3em]">
            {site.wordmarkFull}
          </div>
        </div>
      </div>
    </Ctx.Provider>
  );
}
