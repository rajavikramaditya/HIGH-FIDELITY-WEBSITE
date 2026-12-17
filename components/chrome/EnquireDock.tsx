"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { enquireNeeds, enquireProperties } from "@/lib/site";
import { sendQuickEnquiry } from "@/app/contact/actions";
import { useSite } from "./SiteProvider";

export const ENQUIRE_OPEN = "enquire:open";
/** Any part of the site can raise the dialog without prop drilling. */
export const openEnquire = () => window.dispatchEvent(new Event(ENQUIRE_OPEN));

const LABEL = "font-semibold uppercase tracking-[0.14em]";
const copy = {
  button: "Enquire us",
  title: "Tell us about your project",
  step1: "What is the property?",
  step2: "What do you need?",
  step3: "Where can we reach you?",
  locationLabel: "City or area (optional)",
  locationPlaceholder: "e.g. Kamla Nagar, Agra",
  nameLabel: "Your name",
  namePlaceholder: "Full name",
  phoneLabel: "Mobile number",
  phonePlaceholder: "98765 43210",
  next: "Next",
  back: "Back",
  send: "Send enquiry",
  sending: "Sending…",
  thanksTitle: "Thank you.",
  thanksText: "We have your details and will call you within a day to talk it through.",
  close: "Close",
  errorName: "Please write your name.",
  errorPhone: "Please give a 10-digit mobile number.",
  errorFailed: "That did not go through. Please try again, or message us on WhatsApp.",
};

export default function EnquireDock({ hidden }: { hidden?: boolean }) {
  const { lenis } = useSite();
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [property, setProperty] = useState("");
  const [need, setNeed] = useState("");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const openedAt = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const potRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();

  // Show the pill once the first screen is behind you, but never over the
  // contact section — there is a form there already.
  useEffect(() => {
    let atContact = false;
    let frame = 0;
    const read = () => {
      frame = 0;
      setPast(window.scrollY > window.innerHeight * 0.8 && !atContact);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    const contact = document.getElementById("contact");
    const io = new IntersectionObserver(
      ([e]) => {
        atContact = e.isIntersecting;
        read();
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    if (contact) io.observe(contact);
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const show = useCallback(() => {
    openedAt.current = Date.now();
    setStep(0);
    setError(null);
    setSent(false);
    setOpen(true);
  }, []);

  useEffect(() => {
    window.addEventListener(ENQUIRE_OPEN, show);
    return () => window.removeEventListener(ENQUIRE_OPEN, show);
  }, [show]);

  const close = useCallback(() => {
    if (!panelRef.current || !scrimRef.current) return setOpen(false);
    gsap.to(panelRef.current, { y: 40, autoAlpha: 0, duration: 0.35, ease: "power2.in" });
    gsap.to(scrimRef.current, { autoAlpha: 0, duration: 0.35, onComplete: () => setOpen(false) });
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    gsap.fromTo(scrimRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
    gsap.fromTo(
      panelRef.current,
      { y: 60, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out" },
    );
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
      lenis?.start();
    };
  }, [open, lenis, close]);

  // Each step slides in and takes focus.
  useEffect(() => {
    if (!open || !bodyRef.current) return;
    gsap.fromTo(
      bodyRef.current,
      { x: 24, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" },
    );
    bodyRef.current
      .querySelector<HTMLElement>("input, button[aria-pressed='true'], button")
      ?.focus({ preventScroll: true });
  }, [step, sent, open]);

  const go = (next: number) => {
    setError(null);
    setStep(next);
  };

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (sending) return;
    if (!name.trim()) return setError(copy.errorName);
    if (phone.replace(/\D/g, "").length < 10) return setError(copy.errorPhone);
    setSending(true);
    setError(null);
    const url = new URL(window.location.href);
    const res = await sendQuickEnquiry({
      name,
      phone,
      property,
      service: need,
      location,
      page: window.location.pathname,
      referrer: document.referrer || undefined,
      utmSource: url.searchParams.get("utm_source") ?? undefined,
      utmMedium: url.searchParams.get("utm_medium") ?? undefined,
      utmCampaign: url.searchParams.get("utm_campaign") ?? undefined,
      website: potRef.current?.value ?? "",
      openedAt: openedAt.current || Date.now() - 60000,
    }).catch(() => ({ ok: false as const, error: "failed" as const }));
    setSending(false);
    if (res.ok) {
      setSent(true);
      setName("");
      setPhone("");
      setLocation("");
    } else {
      setError(res.error === "invalid" ? copy.errorPhone : copy.errorFailed);
    }
  };

  const option = (on: boolean) =>
    `flex min-h-[3.25rem] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-[0.92rem] leading-snug transition-[background-color,border-color,color] duration-300 md:text-[0.96rem] ${
      on ? "border-moss bg-moss text-linen" : "border-ink/15 bg-white/40 text-ink hover:border-ink/40"
    }`;
  const field =
    "w-full rounded-2xl border border-ink/15 bg-white/50 px-4 py-3.5 text-[1rem] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-moss";

  const pill = (
    <div
      className={`fixed bottom-6 left-1/2 z-[67] hidden -translate-x-1/2 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] md:block ${
        past && !hidden && !open
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={show}
        className="btn-sweep flex h-[52px] items-center gap-3 rounded-full bg-moss pl-6 pr-2 text-linen shadow-[0_18px_40px_-14px_rgba(28,35,29,0.7)] ring-1 ring-linen/15 [--sweep:var(--olive)]"
      >
        <span className="label text-[0.72rem]">{copy.button}</span>
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full bg-linen text-moss"
          aria-hidden
        >
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      </button>
    </div>
  );

  const head = (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className={`text-[0.62rem] ${LABEL} text-olive`}>
          {sent ? copy.button : `Step ${step + 1} of 3`}
        </p>
        <p className="display mt-2 text-[1.45rem] leading-tight tracking-[-0.02em] md:text-[1.7rem]">
          {copy.title}
        </p>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label={copy.close}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-linen"
      >
        <svg
          viewBox="0 0 14 14"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M2 2l10 10M12 2L2 12" />
        </svg>
      </button>
    </div>
  );

  const progress = (
    <div className="mt-5 grid grid-cols-3 gap-1.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1 overflow-hidden rounded-full bg-ink/10">
          <span
            className="block h-full origin-left rounded-full bg-moss transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${sent || i < step ? 1 : i === step ? 0.5 : 0})` }}
          />
        </span>
      ))}
    </div>
  );

  const body = sent ? (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-moss text-linen">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <p className="display mt-6 text-[2rem] leading-none tracking-[-0.03em]">{copy.thanksTitle}</p>
      <p className="mt-3 max-w-xs text-[0.98rem] leading-relaxed text-ink/65">{copy.thanksText}</p>
      <button
        type="button"
        onClick={close}
        className="label mt-7 rounded-full bg-moss px-7 py-3.5 text-[0.72rem] text-linen"
      >
        {copy.close}
      </button>
    </div>
  ) : step === 0 ? (
    <>
      <p className="text-[1.05rem] font-semibold">{copy.step1}</p>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {enquireProperties.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={property === p}
            onClick={() => {
              setProperty(p);
              go(1);
            }}
            className={option(property === p)}
          >
            {p}
          </button>
        ))}
      </div>
    </>
  ) : step === 1 ? (
    <>
      <p className="text-[1.05rem] font-semibold">{copy.step2}</p>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {enquireNeeds.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={need === n}
            onClick={() => setNeed(n)}
            className={option(need === n)}
          >
            {n}
          </button>
        ))}
      </div>
      <label className="mt-5 block">
        <span className={`mb-2 block text-[0.6rem] ${LABEL} text-ink/55`}>{copy.locationLabel}</span>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder={copy.locationPlaceholder}
          maxLength={160}
          className={field}
          onKeyDown={(e) => e.key === "Enter" && need && go(2)}
        />
      </label>
    </>
  ) : (
    <form onSubmit={submit} id="enquire-form" className="space-y-4">
      <p className="text-[1.05rem] font-semibold">{copy.step3}</p>
      <label className="block">
        <span className={`mb-2 block text-[0.6rem] ${LABEL} text-ink/55`}>{copy.nameLabel}</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={copy.namePlaceholder}
          autoComplete="name"
          maxLength={120}
          className={field}
        />
      </label>
      <label className="block">
        <span className={`mb-2 block text-[0.6rem] ${LABEL} text-ink/55`}>{copy.phoneLabel}</span>
        <span className="flex items-stretch gap-2">
          <span className="flex items-center rounded-2xl border border-ink/15 bg-white/50 px-3.5 text-[1rem] text-ink/60">
            +91
          </span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/[^\d\s+-]/g, ""))}
            placeholder={copy.phonePlaceholder}
            inputMode="tel"
            autoComplete="tel-national"
            maxLength={16}
            className={field}
          />
        </span>
      </label>
      <input
        ref={potRef}
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
    </form>
  );

  const canAdvance = step === 0 ? !!property : step !== 1 || !!need;
  const foot = !sent && (
    <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-5">
      {step > 0 ? (
        <button
          type="button"
          onClick={() => go(step - 1)}
          className="label flex items-center gap-2 text-[0.7rem] text-ink/60 transition-colors hover:text-ink"
        >
          ← {copy.back}
        </button>
      ) : (
        <span />
      )}
      {step < 2 ? (
        <button
          type="button"
          disabled={!canAdvance}
          onClick={() => go(step + 1)}
          className="label rounded-full bg-moss px-7 py-3.5 text-[0.72rem] text-linen transition-opacity disabled:opacity-30"
        >
          {copy.next} →
        </button>
      ) : (
        <button
          type="submit"
          form="enquire-form"
          disabled={sending}
          className="label rounded-full bg-moss px-7 py-3.5 text-[0.72rem] text-linen transition-opacity disabled:opacity-60"
        >
          {sending ? copy.sending : `${copy.send} →`}
        </button>
      )}
    </div>
  );

  return (
    <>
      {pill}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[1000] flex items-end justify-center md:items-center"
            role="dialog"
            aria-modal="true"
            aria-label={copy.title}
            data-lenis-prevent
          >
            <div
              ref={scrimRef}
              className="absolute inset-0 bg-ink/55 backdrop-blur-[3px]"
              onClick={close}
            />
            <div
              ref={panelRef}
              className="relative w-full max-w-[34rem] rounded-t-[28px] bg-linen px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-6 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] md:mx-4 md:rounded-[28px] md:px-8 md:pb-7 md:pt-7"
            >
              {head}
              {progress}
              <div ref={bodyRef} className="mt-6 h-[17.5rem]">
                {body}
              </div>
              {error && (
                <p className="mt-3 text-[0.86rem] text-[#b42318]" role="alert">
                  {error}
                </p>
              )}
              {foot}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
