# Build assumptions & decisions to confirm

This cut was built from the **existing bird video + your brief**, since the
TwoWings project skill, brand guide, and planning files weren't present in the
workspace. Everything below is a documented default — flag anything to change.

## Source of truth
- **No `TwoWings` project skill** was found (installed skills were only
  `21st-registry` and `prospect-site`). Build proceeded from the brief.
- If the skill/brand guide exists elsewhere, point me to it and I'll reconcile
  copy, palette, type, and structure against it.

## Video
- Using the only clip present: `..._visible_invisible.mp4` (15s, 1280×720, 25fps).
- Re-encoded to **all-intra** `public/video/flight-scrub.mp4` for smooth
  scroll scrubbing; `flight-poster.jpg` is the first frame.
- The brief describes "pre-dawn → golden horizon." The source clip reads as
  sunrise already; a warm color-grade overlay fades in across scroll to push
  the golden-horizon feeling. Swap in the real continuous flight film when
  ready — just replace `flight-scrub.mp4` (keep it all-intra) and the poster.
- Audio is dropped (background video is muted by design / autoplay policy).

## Brand (placeholders)
- **Name lockup:** "Two**Wings**" wordmark + a simple inline SVG wing mark.
  Replace with the real logo when available.
- **Palette** (`src/styles/tokens.css`): pre-dawn indigo + horizon gold, pulled
  from the film. Adjust tokens to match official brand colors.
- **Type:** Cormorant Garamond (display) + Inter (body) via Google Fonts.
  Swap for the brand typefaces if specified.

## Copy & content (placeholders — needs charity sign-off)
- Headlines adapt the film's on-screen lines ("When equality takes flight,
  humanity soars", the two-wings metaphor, "Empowered together, it rises").
- **Mission pillars** (Education / Opportunity / Equality) are invented framing.
- **Impact stats** in `Impact.jsx` (48,000+ children, 320 classrooms, 27
  communities, 94% retention) are **placeholder numbers** — replace with
  verified figures.
- **Donate amounts** (€25/€60/€150) and the tax-deductibility note are
  placeholders. Currency assumed EUR from the account locale — confirm.
- The **Donate** button is a stub anchor; wire it to the real donation
  provider (e.g. Stripe/Donorbox/charity platform) when chosen.

## Scope
- English homepage only, as requested. No i18n layer added (can be added later).
- Single page, no routing.

## Accessibility / performance notes
- `prefers-reduced-motion` disables Lenis and resolves reveals immediately.
- Scroll-scrubbed video is heavy on low-end mobile; consider a lighter
  fallback (static poster + reveals) under a small-screen / low-power check
  before launch.
