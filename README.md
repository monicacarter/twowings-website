# TwoWings — Cinematic Scrollytelling Homepage

Single-page, scroll-controlled landing page for **TwoWings**, an education
charity. The hero experience is a full-screen background flight film whose
playhead is driven by scroll progress — one continuous bird flight from
pre-dawn to a golden horizon — with narrative sections layered on top.

## Stack

- **Vite** + **React** (JavaScript)
- **GSAP** + **ScrollTrigger** — scroll-driven animation & video scrubbing
- **Lenis** — smooth scrolling, bound to GSAP's ticker
- **CSS variables** — the entire design system (`src/styles/tokens.css`)

## Run

```bash
cd website
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the build
```

## How the scroll-controlled video works

- `public/video/flight-scrub.mp4` is encoded **all-intra** (every frame is a
  keyframe) so `video.currentTime` seeking is frame-accurate and smooth.
- `FlightVideo.jsx` pins the muted video full-screen behind the content and
  uses a ScrollTrigger spanning the whole page (`top top` → `bottom bottom`).
  Scroll progress is mapped onto the video timeline with `scrub`, and a warm
  "golden horizon" color grade fades in over the journey.
- `useSmoothScroll.js` boots Lenis and feeds its scroll position into
  ScrollTrigger so both share one timeline. `prefers-reduced-motion` is
  respected (Lenis is skipped; reveals resolve to their end state).

## Structure

```
src/
  App.jsx                 layout + hook wiring
  hooks/
    useSmoothScroll.js     Lenis ⇄ GSAP/ScrollTrigger
    useReveal.js           [data-reveal] fade/slide-in on scroll
  components/
    FlightVideo.jsx/.css   scroll-scrubbed background film
    SiteNav, Hero, Concept, Mission, Impact, DonateCTA, SiteFooter
  styles/
    tokens.css             design tokens (colors, type, spacing, motion)
    global.css             reset + shared primitives
    sections.css           section/component styling
```

See `ASSUMPTIONS.md` for placeholder content and decisions to confirm.
