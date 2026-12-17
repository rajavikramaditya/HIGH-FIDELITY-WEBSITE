# Merakk Studios — high-fidelity recreation

A pixel-faithful recreation of **https://merakkstudios.vercel.app/**, rebuilt from a
first-principles audit of the live site: layout, typography, colour, imagery, scroll
choreography and interaction behaviour.

## Stack

| Piece | Version | Why |
| --- | --- | --- |
| Next.js (App Router) | 15.5 | Matches the reference's architecture; static routes, RSC, server actions |
| React | 19.1 | — |
| TypeScript | 5.9 | strict |
| Tailwind CSS | 4.1 (`@theme`) | The reference's own token model |
| GSAP + ScrollTrigger + SplitText + Flip | 3.13 | Every scroll timeline, pin, split reveal and filter re-flow |
| Lenis | 1.3 | Smooth scrolling, driven from GSAP's ticker |
| lucide-react | 0.54 | A handful of icons |

## Routes

| Route | What it is |
| --- | --- |
| `/` | Hero film → "step into the screen" transition → services → process → pinned horizontal work gallery → pinned studio ring → pinned testimonial arc → FAQ |
| `/services` | Arched rotating hero, 8-chapter sticky rail, ways to work, consultation card |
| `/projects` | Word-pill hero, auto-playing featured carousel, filterable grid/list index with Flip re-flow |
| `/projects/[slug]` | 15 statically generated project pages: hero reveal, idea, details, before/after sliders, masonry gallery + lightbox, next project |
| `/studio` | Pinned collage hero, drifting statement photos, discipline accordion, full story section, stacked principle cards, founders, testimonials |
| `/contact` | Enquiry form (server action), studio details, hours, phones |

## Running it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build && npm start
```

Checks: `npm run typecheck`, `npm run lint`.

## Environment variables

Everything renders and deploys with **no** environment variables. One feature needs them:

| Variable | Needed for | If missing |
| --- | --- | --- |
| `RESEND_API_KEY` | Delivering enquiries by email — both the `/contact` form and the 3-step "Enquire us" dialog | Both validate, reject spam and then report that the send failed — neither shows a thank-you for a message nobody received |
| `ENQUIRY_TO` | Inbox that receives enquiries | same |
| `ENQUIRY_FROM` | Verified sender address | same |

Copy `.env.example` to `.env.local` for local work, or set the three in the Vercel
project. Nothing else is required, and no secret is committed.

## Accessibility and motion

`prefers-reduced-motion` is honoured: smooth scrolling is switched off (Lenis runs at
`lerp: 1` with no wheel smoothing), the preloader is skipped, the hero film never plays,
the grain, marquees, ticker dot and WhatsApp animations stop, the mobile work rail stops
drifting, the before/after sliders skip their sweep, and — beyond what the reference does —
CSS animations and transitions are reduced to near-zero. The CAD cursor only exists for fine
pointers. Every gallery tile, slider, dialog and lightbox is keyboard operable.

## Documentation

- `docs/REFERENCE-AUDIT.md` — the audit the build was made from
- `docs/content-model.json` — copy and media extracted from the reference
