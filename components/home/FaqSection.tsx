"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGsap } from "@/lib/gsap";
import { faqs, site, whatsappHref } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

function AskCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`max-w-sm rounded-b-[28px] bg-moss p-5 text-bone md:p-7 ${className}`}
    >
      <p className="font-serif text-[1.35rem] font-semibold leading-tight tracking-[-0.02em]">
        Still have a question?
      </p>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-bone/70">
        Talk to the architects directly — we usually reply the same day.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noreferrer"
          className="btn-sweep label inline-flex items-center gap-2 rounded-full bg-linen px-5 py-3 text-moss [--sweep:var(--pale)]"
        >
          WhatsApp{" "}
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </a>
        <a
          href={`tel:${site.phonePrimary}`}
          className="btn-sweep label inline-flex items-center gap-2 rounded-full border border-bone/40 px-5 py-3 text-bone [--sweep:var(--olive)]"
        >
          Call us
        </a>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useGsap(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    gsap.set(q(".fq-line"), { y: 0, yPercent: 110 });
    gsap.set(q(".fq-fade"), { autoAlpha: 0, y: 16 });

    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top 75%", once: true } })
      .to(q(".fq-line"), { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" })
      .to(q(".fq-fade"), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power2.out" }, 0.3);

    gsap.fromTo(
      q(".fq-item"),
      { autoAlpha: 0, y: 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: "expo.out",
        scrollTrigger: { trigger: q(".fq-list")[0], start: "top 80%", once: true },
      },
    );

    gsap.set(q(".fq-a"), { height: 0 });
    gsap.set(q(".fq-a-0"), { height: "auto" });
    gsap.set(q(".fq-icon-0"), { rotation: 45 });
  }, root);

  const toggle = (i: number) => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const next = open === i ? -1 : i;

    if (open >= 0) {
      gsap.to(q(`.fq-a-${open}`), {
        height: 0,
        duration: 0.55,
        ease: "power3.inOut",
        overwrite: true,
      });
      gsap.to(q(`.fq-icon-${open}`), {
        rotation: 0,
        duration: 0.5,
        ease: "power3.inOut",
        overwrite: true,
      });
    }
    if (next >= 0) {
      gsap.to(q(`.fq-a-${next}`), {
        height: "auto",
        duration: 0.65,
        ease: "power3.inOut",
        overwrite: true,
      });
      gsap.fromTo(
        q(`.fq-a-${next} p`),
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.15, ease: "power2.out", overwrite: true },
      );
      gsap.to(q(`.fq-icon-${next}`), {
        rotation: 45,
        duration: 0.5,
        ease: "power3.inOut",
        overwrite: true,
      });
    }
    setOpen(next);
    gsap.delayedCall(0.7, () => ScrollTrigger.refresh());
  };

  return (
    <section
      ref={root}
      id="faq"
      className="relative z-20 bg-bone px-5 py-16 text-ink md:px-10 md:py-36"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 lg:gap-24">
        <div>
          <div className="md:sticky md:top-28">
            <p className="fq-fade label mb-5 text-olive md:mb-7">FAQ — {pad(faqs.length)}</p>
            <h2 className="text-[9vw] leading-[1] tracking-[-0.04em] md:text-[4.6vw]">
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="fq-line block">Questions,</span>
              </span>
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="fq-line block font-medium italic text-olive">answered.</span>
              </span>
            </h2>
            <p className="fq-fade mt-4 max-w-sm text-[0.9rem] leading-relaxed text-ink/70 md:mt-8 md:text-[1rem]">
              The things clients usually ask us before we start. Anything else — just ask.
            </p>
            <AskCard className="fq-fade mt-12 hidden md:block" />
          </div>
        </div>

        <ol className="fq-list border-t border-ink/15">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="fq-item border-b border-ink/15">
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    className="group flex w-full items-start gap-3 py-4 text-left md:gap-6 md:py-7"
                  >
                    <span
                      className={`w-6 shrink-0 pt-[5px] text-[0.6rem] md:w-7 md:pt-1.5 md:text-[0.66rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isOpen ? "text-olive" : "text-ink/40"
                      }`}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={`flex-1 font-serif text-[1rem] font-semibold leading-[1.35] tracking-[-0.02em] transition-[color,transform] duration-500 group-hover:translate-x-1 md:text-[1.6vw] ${
                        isOpen ? "text-ink" : "text-ink/80 group-hover:text-ink"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 md:h-9 md:w-9 ${
                        isOpen
                          ? "border-moss bg-moss text-bone"
                          : "border-ink/25 text-ink group-hover:border-ink/60"
                      }`}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className={`fq-icon-${i} h-3 w-3 md:h-3.5 md:w-3.5`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        <path d="M8 2v12M2 8h12" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`fq-a fq-a-${i} overflow-hidden`}
                >
                  <p className="max-w-xl pb-5 pl-9 pr-2 text-[0.88rem] leading-relaxed text-ink/70 md:pb-7 md:pl-[3.25rem] md:pr-10 md:text-[1.02rem]">
                    {f.a}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <AskCard className="fq-fade md:hidden" />
      </div>
    </section>
  );
}
