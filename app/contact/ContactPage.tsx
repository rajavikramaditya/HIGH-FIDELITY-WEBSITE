"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGsap, onPageReady } from "@/lib/gsap";
import { Magnetic } from "@/components/ui/motion";
import Footer from "@/components/chrome/Footer";
import { contactPage } from "@/lib/contact";
import { site } from "@/lib/site";
import { sendEnquiry } from "./actions";

const SERVICES = ["Architecture", "Interior", "Landscape", "Consultation", "Other"];
const SCOPES = ["Design only", "Design + execution", "Turnkey", "Not sure yet"];
const FIELD = "w-full bg-transparent py-3 text-lg outline-none placeholder:text-ink/35 md:text-xl";

export default function ContactPage() {
  const copy = contactPage;
  const root = useRef<HTMLElement>(null);
  const openedAt = useRef(0);
  const [service, setService] = useState(SERVICES[0]);
  const [scope, setScope] = useState(SCOPES[1]);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useGsap(() => {
    const title = SplitText.create(".cv-title", { type: "lines,chars", mask: "lines" });
    const intro = gsap
      .timeline({ paused: true })
      .from(title.chars, { yPercent: 120, rotate: 6, duration: 1.4, stagger: 0.035 })
      .from(".cv-fade", { autoAlpha: 0, y: 30, duration: 1.1, stagger: 0.07 }, 0.4)
      .fromTo(
        ".cv-img",
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" },
        0.2,
      )
      .from(".cv-line", { scaleX: 0, duration: 1.4, stagger: 0.06, ease: "expo.inOut" }, 0.5);

    return onPageReady(() => intro.play());
  }, root);

  const showThanks = () => {
    gsap.to(".cv-form", {
      autoAlpha: 0,
      y: -20,
      duration: 0.6,
      ease: "expo.in",
      onComplete: () => {
        setSent(true);
        requestAnimationFrame(() =>
          gsap.fromTo(".cv-thanks", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2 }),
        );
      },
    });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");
    const url = new URL(location.href);
    setBusy(true);
    setError(null);
    const result = await sendEnquiry({
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      service,
      scope,
      location: get("site"),
      message: get("message"),
      page: location.pathname,
      referrer: document.referrer || undefined,
      utmSource: url.searchParams.get("utm_source") ?? undefined,
      utmMedium: url.searchParams.get("utm_medium") ?? undefined,
      utmCampaign: url.searchParams.get("utm_campaign") ?? undefined,
      website: get("website"),
      openedAt: openedAt.current || Date.now() - 60000,
    }).catch(() => ({ ok: false, error: "failed" }) as const);
    setBusy(false);
    if (result.ok) showThanks();
    else setError(copy.errors[result.error]);
  };

  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
      on ? "border-ink bg-ink text-bone" : "border-ink/25 hover:border-ink"
    }`;

  return (
    <main ref={root} className="text-ink">
      <section
        id="hello"
        className="px-4 pb-20 pt-32 md:px-8 md:pb-28 md:pt-[max(7.5rem,min(11rem,18svh))]"
      >
        <p className="cv-fade label mb-6 text-stone">{copy.intro.label}</p>
        <h1 className="cv-title display text-[24vw] leading-[0.85] md:text-[min(13vw,24svh)]">
          {copy.intro.title}
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-14 md:mt-[min(5rem,8svh)] md:grid-cols-12">
          <div id="details" className="md:col-span-5">
            <Magnetic strength={0.2}>
              <a
                href={`mailto:${site.email}`}
                className="cv-fade link-line from-zero display block max-w-full break-all text-[6.4vw] leading-tight md:break-normal md:text-[3.4vw] md:leading-none"
              >
                {site.email}
              </a>
            </Magnetic>

            <div className="cv-img mt-10 aspect-[4/3] w-full overflow-hidden rounded-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={copy.details.photo}
                alt={copy.details.photoAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 text-sm">
              <div className="cv-fade">
                <p className="label mb-2 text-stone">{copy.details.studio}</p>
                <p>
                  {site.address.line1} {site.address.line2}
                </p>
                <a
                  href={site.address.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="link-line mt-2 inline-block"
                >
                  {copy.details.maps}
                </a>
              </div>
              <div className="cv-fade">
                <p className="label mb-2 text-stone">{copy.details.hours}</p>
                {site.hours.map((h) => (
                  <p key={h.d}>
                    {h.d}: {h.t}
                  </p>
                ))}
                <p className="label mb-2 mt-4 text-stone">{copy.details.call}</p>
                {[site.phoneDisplay, site.phoneSecondaryDisplay].map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="link-line from-zero block"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div id="enquiry" className="md:col-span-6 md:col-start-7">
            {sent ? (
              <div className="cv-thanks flex h-full flex-col justify-center">
                <h2 className="display text-[14vw] leading-none md:text-[6vw]">
                  {copy.thanks.title}
                </h2>
                <p className="mt-6 max-w-sm text-ink/75">{copy.thanks.text}</p>
              </div>
            ) : (
              <form className="cv-form space-y-8" onSubmit={submit}>
                <label
                  aria-hidden
                  className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
                >
                  Website
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>

                <div className="cv-fade">
                  <p className="label mb-3 text-stone">{copy.form.interested}</p>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((s) => (
                      <button key={s} type="button" onClick={() => setService(s)} className={chip(service === s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {[
                  { name: "name", label: copy.form.name, type: "text", ph: copy.form.namePlaceholder },
                  { name: "email", label: copy.form.email, type: "email", ph: copy.form.emailPlaceholder },
                  { name: "phone", label: copy.form.phone, type: "tel", ph: copy.form.phonePlaceholder },
                  { name: "site", label: copy.form.location, type: "text", ph: copy.form.locationPlaceholder },
                ].map((f) => (
                  <label key={f.name} className="cv-fade block">
                    <span className="label text-stone">{f.label}</span>
                    <input
                      name={f.name}
                      type={f.type}
                      required={f.name === "name" || f.name === "email"}
                      placeholder={f.ph}
                      className={FIELD}
                    />
                    <span className="cv-line block h-px w-full origin-left bg-ink/30" />
                  </label>
                ))}

                <div className="cv-fade">
                  <p className="label mb-3 text-stone">{copy.form.scope}</p>
                  <div className="flex flex-wrap gap-2">
                    {SCOPES.map((s) => (
                      <button key={s} type="button" onClick={() => setScope(s)} className={chip(scope === s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="cv-fade block">
                  <span className="label text-stone">{copy.form.message}</span>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder={copy.form.messagePlaceholder}
                    className={`${FIELD} resize-none`}
                  />
                  <span className="cv-line block h-px w-full origin-left bg-ink/30" />
                </label>

                <div className="cv-fade pt-4">
                  {error && (
                    <p role="alert" className="mb-5 max-w-md text-sm text-[#8f2c25]">
                      {error}
                    </p>
                  )}
                  <Magnetic>
                    <button
                      type="submit"
                      disabled={busy}
                      className="btn-sweep rounded-full label inline-flex items-center justify-center bg-moss px-8 py-4 text-linen disabled:opacity-60"
                    >
                      <span className="roll">
                        <span>{busy ? copy.form.sending : copy.form.send}</span>
                        <span aria-hidden>{busy ? copy.form.sending : copy.form.send}</span>
                      </span>
                    </button>
                  </Magnetic>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer cta={false} />
    </main>
  );
}
