"use client";

import { useRef } from "react";
import { useGsap, gsap } from "@/lib/gsap";
import { nav, site, whatsappHref } from "@/lib/site";
import SmartLink from "@/components/ui/SmartLink";
import Roll from "@/components/ui/Roll";
import { Magnetic, Marquee, SplitReveal } from "@/components/ui/motion";
import {
  PhoneGlyph,
  WhatsAppGlyph,
  InstagramGlyph,
  LinkedInGlyph,
  FacebookGlyph,
} from "@/components/ui/Glyphs";

const CARD_BG = {
  backgroundImage:
    "linear-gradient(rgba(244,241,232,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,232,0.05) 1px, transparent 1px), linear-gradient(rgba(244,241,232,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,232,0.025) 1px, transparent 1px), radial-gradient(ellipse at top right, rgba(118,128,80,0.55), transparent 60%), linear-gradient(160deg, #2e3a2f, #4a5634)",
  backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px, 100% 100%, 100% 100%",
  backgroundPosition: "-1px -1px",
};

const WORDMARK_MASK =
  "linear-gradient(to bottom, #000 40%, rgba(28,35,29,0.35) 70%, transparent 96%)";

const ICON =
  "relative flex h-11 w-11 items-center justify-center rounded-full border border-linen/25 text-linen transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-linen hover:bg-linen hover:text-moss";

/** @param cta  Renders the scrolling invitation banner above the card. */
export default function Footer({ cta = true }: { cta?: boolean }) {
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".ft-schedule",
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      })
      .from(".ft-hline", { scaleX: 0, duration: 1.2, ease: "expo.inOut", stagger: 0.1 }, 0)
      .from(
        ".ft-cell",
        { autoAlpha: 0, y: 20, duration: 0.8, ease: "power2.out", stagger: 0.05 },
        0.25,
      );

    gsap.from(".ft-cta-btn", {
      autoAlpha: 0,
      y: 16,
      duration: 1.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".ft-cta-row",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  }, root);

  return (
    <footer
      id="contact"
      ref={root}
      className={`relative z-30 text-ink ${cta ? "" : "-mt-[28px] md:-mt-[44px]"}`}
    >
      {cta && (
        <div className="overflow-hidden border-t border-ink/15 py-8 md:py-11">
          <Marquee speed={38} className="display text-[11vw] leading-none md:text-[5.6vw]">
            <span className="px-[0.2em]">Let’s build something quiet</span>
            <span className="px-[0.2em] italic text-stone">—</span>
          </Marquee>
        </div>
      )}

      <div
        className="ft-card relative overflow-hidden rounded-t-[28px] bg-moss text-linen md:rounded-t-[44px]"
        style={CARD_BG}
      >
        <div className="ft-cta-row grid grid-cols-1 items-end gap-7 px-5 pt-10 md:grid-cols-12 md:gap-10 md:px-10 md:pt-14">
          <div className="md:col-span-8">
            <div className="mb-6 flex items-center gap-4 md:mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo-full-light.png"
                alt="Merakk Studios"
                className="h-10 w-auto md:h-12"
              />
              <span aria-hidden className="hidden h-6 w-px bg-linen/25 sm:block" />
              <p className="label hidden text-pale/70 sm:block">{site.tagline}</p>
            </div>

            <p className="label mb-3 text-pale/70">Have a site in mind?</p>
            <SplitReveal
              as="h2"
              type="chars"
              className="display text-[10vw] leading-[0.95] md:text-[4.6vw]"
            >
              Let’s draw your next space.
            </SplitReveal>
          </div>

          <div className="flex md:col-span-4 md:justify-end [&>*]:w-full md:[&>*]:w-auto">
            <Magnetic>
              <SmartLink
                href="/contact"
                className="ft-cta-btn label flex w-full items-center justify-center rounded-full bg-linen px-8 py-4 text-moss md:inline-flex md:w-auto"
              >
                <Roll>Start a project →</Roll>
              </SmartLink>
            </Magnetic>
          </div>
        </div>

        <div className="ft-schedule relative mx-5 mt-10 md:mx-10 md:mt-14">
          <span className="ft-hline absolute inset-x-0 top-0 h-px origin-left bg-linen/30" />
          <div className="grid grid-cols-2 gap-x-6 md:grid-cols-[1fr_1.3fr_0.75fr_1fr] md:gap-x-0">
            <div className="ft-cell col-span-2 py-6 md:col-span-1 md:border-r md:border-linen/15 md:pr-6">
              <p className="label mb-3 text-pale/70">Studio</p>
              <a
                href={site.address.maps}
                target="_blank"
                rel="noreferrer"
                className="block max-w-[18rem] text-sm leading-relaxed transition-colors hover:text-pale/80"
              >
                {site.address.line1} {site.address.line2}
              </a>
            </div>

            <div className="ft-cell col-span-2 border-t border-linen/15 py-6 md:col-span-1 md:border-r md:border-t-0 md:px-6">
              <p className="label mb-3 text-pale/70">Get in touch</p>
              <a
                href={`mailto:${site.email}`}
                className="link-line from-zero break-words text-sm md:text-[0.95rem]"
              >
                {site.email}
              </a>
              <ul className="mt-4 flex flex-wrap items-center gap-2.5">
                <li>
                  <IconLink href={`tel:${site.phonePrimary}`} label={`Call ${site.phoneDisplay}`}>
                    <PhoneGlyph />
                  </IconLink>
                </li>
                <li>
                  <IconLink
                    href={`tel:${site.phoneSecondary}`}
                    label={`Call ${site.phoneSecondaryDisplay}`}
                    badge="2"
                  >
                    <PhoneGlyph />
                  </IconLink>
                </li>
                <li>
                  <IconLink href={whatsappHref()} label="WhatsApp" external>
                    <WhatsAppGlyph />
                  </IconLink>
                </li>
                <li aria-hidden className="mx-1 h-6 w-px bg-linen/20" />
                <li>
                  <IconLink href={site.socials[0].href} label="Instagram" external>
                    <InstagramGlyph />
                  </IconLink>
                </li>
                <li>
                  <IconLink href={site.socials[1].href} label="LinkedIn" external>
                    <LinkedInGlyph />
                  </IconLink>
                </li>
                <li>
                  <IconLink href={site.socials[2].href} label="Facebook" external>
                    <FacebookGlyph />
                  </IconLink>
                </li>
              </ul>
            </div>

            <div className="ft-cell border-t border-linen/15 py-6 md:border-r md:border-linen/15 md:border-t-0 md:px-6">
              <p className="label mb-3 text-pale/70">Pages</p>
              <ul className="space-y-1.5 text-sm">
                {nav.map((n) => (
                  <li key={n.href}>
                    <SmartLink className="link-line from-zero" href={n.href}>
                      {n.name}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ft-cell border-t border-linen/15 py-6 md:border-t-0 md:pl-6">
              <p className="label mb-3 text-pale/70">Hours</p>
              {site.hours.map((h) => (
                <p key={h.d} className="text-sm leading-6">
                  <span className="block text-linen/55 md:inline">{h.d}</span>
                  <span className="md:float-right">{h.t}</span>
                </p>
              ))}
            </div>
          </div>
          <span className="ft-hline absolute inset-x-0 bottom-0 h-px origin-left bg-linen/30" />
        </div>

        <div className="relative pt-6 md:pt-8">
          <div
            className="relative overflow-hidden"
            style={{ WebkitMaskImage: WORDMARK_MASK, maskImage: WORDMARK_MASK }}
          >
            <h2
              className="flex select-none justify-center font-serif text-[19vw] font-bold uppercase leading-[0.82] tracking-[-0.045em] text-linen md:text-[13vw]"
              aria-label={site.name}
            >
              <span aria-hidden>{site.wordmark}</span>
            </h2>
          </div>
        </div>

        <div className="mx-5 flex flex-col items-start gap-2 border-t border-linen/15 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pr-20 pt-5 text-left md:mx-10 md:flex-row md:items-center md:justify-between md:gap-6 md:py-5 md:pr-16">
          <p className="label text-pale/70">{site.copyright} · Agra, India</p>
          <p className="inline-flex items-center gap-[0.4em] text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-linen/50">
            Crafted with
            <FireGlyph />
            by
            <a
              href={site.credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line from-zero text-linen"
            >
              {site.credit.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function IconLink({
  href,
  label,
  children,
  external,
  badge,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
  badge?: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={ICON}
    >
      <Roll>{children}</Roll>
      {badge && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-pale text-[0.55rem] font-bold text-moss">
          {badge}
        </span>
      )}
    </a>
  );
}

function FireGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[1.35em] w-[1.35em] -translate-y-[0.06em]"
      role="img"
      aria-label="fire"
    >
      <defs>
        <linearGradient id="ft-fire" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E8501E" />
          <stop offset="0.6" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#FCD34D" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ft-fire)"
        d="M12 22c-4.1 0-7-2.8-7-6.6 0-2.7 1.5-4.9 3.2-6.6.4-.4 1.1-.1 1.1.5 0 1.3.6 2.4 1.6 2.9C10.4 8.6 11.6 5 14.6 2.3c.4-.4 1.1-.1 1.1.5-.1 2.6 1 4.4 2.1 6C19.1 10.6 19 13 19 15.4 19 19.2 16.1 22 12 22Z"
      />
      <path
        fill="#FDE68A"
        d="M12 21c-1.7 0-3-1.2-3-2.9 0-1.6 1.1-2.7 2.2-3.7.3-.3.8-.1.8.3 0 .8.4 1.3 1 1.5.2-1 .7-1.8 1.4-2.3.3-.2.7 0 .7.4 0 .9.9 1.6.9 3 0 2.1-1.5 3.7-4 3.7Z"
      />
    </svg>
  );
}
