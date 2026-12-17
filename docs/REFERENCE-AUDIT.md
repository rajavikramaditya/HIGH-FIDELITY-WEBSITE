# Merakk Studios — Reference Website Audit

**Reference:** https://merakkstudios.vercel.app/
**Audited:** 2026-12-16 · Chromium 1440×900 (desktop), 834×1112 (tablet), 390×844 (mobile)
**Method:** Playwright navigation + full-page and scroll-sequence screenshots, DOM dumps with
Tailwind classes intact, computed-style probes, CSS bundle extraction, JS chunk de-minification,
and RSC payload parsing for the complete content model.

---

## 1. Platform

| Item | Finding |
|---|---|
| Framework | Next.js (App Router, RSC, Turbopack build) |
| Styling | Tailwind CSS v4 (`@theme` tokens exposed as CSS custom properties) |
| Animation | GSAP + ScrollTrigger (pinning, `containerAnimation`, `matchMedia`), custom rAF tickers |
| Smooth scroll | Lenis (`html.lenis` classes present) |
| Fonts | Montserrat (display) + Nunito (body), self-hosted via `next/font` |
| Hosting | Vercel |

## 2. Design tokens (verbatim from the CSS bundle)

```css
--moss:   #2e3a2f   /* dark green sections, footer */
--olive:  #4a5634   /* "stone" — secondary text, italic headings */
--sage:   #768050   /* accents, glow */
--pale:   #e0e0cd   /* "paper" — chips, muted surfaces */
--linen:  #f4f1e8   /* "bone" — light page background */
--ink:    #1c231d   /* near-black text */

--bone:  var(--linen);  --paper: var(--pale);
--night: var(--moss);   --stone: var(--olive);

--deep-olive: linear-gradient(160deg, #2e3a2f, #4a5634);
--olive-glow: radial-gradient(ellipse at top right, #768050bf, transparent 62%);
--wash: linear-gradient(90deg, #7680504d 0%, #848d6033 18%, #a0a67c1a 38%,
                        #f4f1e800 60%, #e0e0cd73 100%);
```

`html { background: var(--night) }` — the dark green shows through the rounded tops of light sections.

## 3. Typography

| Role | Spec (measured) |
|---|---|
| Display / headings | Montserrat 600, tracking `-0.035em` to `-0.04em`, leading `0.98`–`1.0` |
| Italic second line | Same face, `font-style: italic`, coloured `--stone` on light / `--paper` on dark |
| Body | Nunito 400, 15–17px, leading ~1.6 |
| `.label` (eyebrow) | Nunito 600, 13px, `letter-spacing: 0.14em`, uppercase |
| Nav links | Nunito 600, `0.68rem`, `tracking-[0.14em]`, uppercase |
| H1 (hero) | `text-[13vw] md:text-[7vw]` → 100.8px at 1440 |
| H2 (section) | `text-[11vw] md:text-[5.6vw]` / `md:text-[6.2vw]` |

Headings use fluid `vw` sizing, not fixed breakpoint steps.

## 4. Page inventory

| Route | Height @1440 | Notes |
|---|---|---|
| `/` | 21 357 px | 8 sections + footer, 2 pinned |
| `/projects` | 6 436 px | Featured carousel + filterable 15-project index (grid/list) |
| `/services` | 11 703 px | Sticky chapter rail + 8 service chapters + 3 ways-to-work |
| `/studio` | 20 893 px | Hero collage, statement, disciplines, full ring section, principles, founders |
| `/contact` | 2 151 px | Video hero + enquiry form + footer |
| `/projects/[slug]` × 15 | 3 900–6 900 px | Hero, idea + details, before/after sliders, masonry gallery, next-project |

## 5. Global chrome

1. **Preloader** — architectural axonometric villa drawn on a blueprint grid across 8 named
   stages (*Setting out → Drawing the plan → Plinth → Ground floor → Slab & cantilever → Roof →
   Glazing → Complete*) with dimension callouts, a rotating "Approved" stamp and a 0→100 counter.
   Shown once per browser; `localStorage['mk-intro']` sets `html[data-intro=skip]` afterwards.
2. **Ticker** — 28 px `--moss` strip above the header: a pulsing "live" dot pinned left,
   gradient masks at both ends, and two copies of the 5 phrases (separated by a four-point
   star) scrolling at `max(28s, 0.22 × characters)`; hover pauses it.
3. **Header** — floating pill under the ticker; it firms up (`data-top=0`) past 40 px.
   Left: logo mark + "MERAKK / ARCHITECTURE · INTERIOR · LANDSCAPE". Centre: nav pill with a
   GSAP-driven sliding indicator and a 200 px hover preview card (photo + note) that tracks the
   hovered item. Right: "START A PROJECT →" and, below `lg`, a 4-dot hamburger whose dots rotate
   into a cross. The menu is a full-screen `--moss` panel wiped in with `clip-path`, items rolling
   up behind it, a 4:5 preview photo per page and the studio's contact details.
   Below `md` a pill-shaped action bar (Enquire us + call) rides in past 60 % of the first screen.
4. **WhatsApp FAB** — bottom-right, green, with a dismissible "Have a project in mind?" bubble.
5. **Enquire dock** — bottom-centre "ENQUIRE US →" pill (desktop only, past 80 % of the first
   screen and never over `#contact`) opening a 3-step dialog in a portal: property type →
   needs + location → name + phone, with a 3-segment progress bar, honeypot field and a
   server action.
6. **Back to top** — a 46 px button with a scroll-progress ring, shown only while `#contact`
   is on screen.
7. **Footer** — marquee banner ("Let's build something quiet"), CTA, four columns
   (Studio / Get in touch / Pages / Hours), giant `MERAKK` wordmark with a gradient fill,
   and a "Crafted with ♥ by The Angaar Labs" credit.

## 6. Homepage sections, in order

| # | Section | Behaviour |
|---|---|---|
| 1 | **Hero** | Full-bleed looping video (`/hero/hero-d.mp4`, mobile `/hero/hero-m.mp4`) behind an ink scrim. Masked line-by-line headline reveal. Rounded `-mt-14 rounded-t-[56px]` next section overlaps it. |
| 2 | **Services — 08** | Left column: a stack of image cards, the top one swapping as you pass each service. Right column: 8 service blocks (number, title, copy, chips) that fade in/out by scroll proximity. |
| 3 | **Process** | Six numbered rows (title / description / duration) revealed on scroll. |
| 4 | **Selected work — 07** | *Pinned horizontal gallery.* `sw-track` translates by `scrollWidth - innerWidth`. Per panel: `clip-path: inset(0 0 0 72%) → inset(0)`, image parallax `xPercent 7→-7` with `scale 1.12→1`, caption stagger, and a rolling `01 / 07` counter. Ends on a "Your project could be next." CTA panel. Mobile: auto-scrolling infinite rail. |
| 5 | **Studio story** | *Pinned ring section.* 36 photos (18 × 2) positioned on a circle whose centre and radius are animated through three states while `rot: 0 → -200°`. Masked headline, then "2024 Year of Foundation", then four stats (10+ years, 150+ projects, 100+ clients, 24+ countries) that cross-fade as a list translates. |
| 6 | **Testimonials** | 3D arc/fan of project photos with client badges orbiting on an ellipse; quote cross-fades above. |
| 7 | **FAQ — 08** | Two-column: sticky heading + "Still have a question?" card on the left, accordion on the right. |
| 8 | **Footer** | As above. |

### Measured geometry of the ring (section 5), desktop

```
start  : cx = 0.50·w,  cy = 0.66·h + w,     R = w
middle : cx = 0.50·w,  cy = 0.50·h,         R = 0.50·h
end    : cx = 0.33·w − 0.62·h, cy = 0.50·h, R = 0.62·h
photo size = min(2πR / (1.32·n), w·0.15)
timeline  : rot 0 → −200°, scrub 1, pin, end = +=h·_·0.85
```

## 7. Assets

* **98 original assets** downloaded from the reference origin into `public/` (26 MB):
  * `hero/` — `hero-d.mp4` (3.6 MB), `hero-m.mp4` (1.7 MB), `poster-d.webp`, `poster-m.webp`
  * `brand/` — `logo-mark.png`, `logo-full-light.png`, favicons
  * `projects/` — 90 project photographs and renders, including per-project folders
    (`dharvendra-residence/`, `narendra-residence/`, `thakur-elevation/`, `kirti-apartment/`,
    `mrs-raagini-apartment/`, `dharmendra-residence/`, `rohit-jain-residence/`,
    `dr-bajaj-apartment/`) and loose files (`veer-*`, `kala-*`, `mani-*`, `raagini-*`,
    `verma-*`, `johari-*`, `kids-*`, `studio-*`, `gate-45`, `pavilion`, `towers`, `villa-pool`).
* **32 Unsplash photographs** are referenced by ID for the studio ring, the services image stack
  and the studio-page collages. The reference site hotlinks `images.unsplash.com`; this build
  references the same photo IDs so the imagery is identical.

No stock or placeholder imagery is substituted — every project photograph is the original.

## 8. Content model

The complete copy deck was recovered from the RSC payload (`docs/content-model.json`): six page
groups (`home`, `services`, `projects`, `studio`, `contact`, `site`) covering every string,
including the preloader stage names, ticker phrases, enquiry-form steps and error messages.
Project records (15), service chapters (8), FAQ entries (8) and testimonials (3) were scraped
from the rendered DOM.

## 9. Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| ≥768 px | Pinned horizontal work gallery; pinned ring; two-column services and FAQ; nav pill |
| <768 px | Work gallery becomes an auto-scrolling horizontal rail; ring shrinks (`R = 1.25·w` start, `0.42·h` middle); services stack; hamburger menu; fixed bottom dock with Enquire + call + WhatsApp |

GSAP `matchMedia` with `desktop: (min-width: 768px)` / `mobile: (max-width: 767px)` is the single
breakpoint that switches animation strategy.

## 10. Limitations and notes

* The reference's source is not public; all structure was recovered from the shipped DOM, CSS and
  de-minified JS. Timeline constants (durations, eases, offsets) are reproduced from the
  de-minified source where readable.
* The contact form on the reference posts to a server action whose backend is not observable.
  This build implements the form fully client-side with validation and a WhatsApp hand-off,
  and documents that no mail backend is wired.
* Unsplash images are referenced by their original IDs rather than redistributed.
