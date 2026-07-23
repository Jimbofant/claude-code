# Jim Elliot — Portfolio

Personal portfolio for a web developer / guitarist / kart racer. "Flying
papers" visual design (torn-edge paper cards, kraft/asphalt palette,
handwritten accents) built with Next.js, TypeScript, Tailwind CSS v4, and
Framer Motion.

The centerpiece is `components/ScrollScrubTrack.tsx` — a scroll-driven
"drive the perfect lap" section: as you scroll, a canvas redraws frame-by-frame
in sync with scroll position, a mini-map dot moves along the track outline,
and a lap-timer/speed HUD updates, with named corner tags fading in and out.

## Getting started

```
npm install
npm run dev
```

Open http://localhost:3000.

## Real video/photos are not included yet

This build ships with **procedurally-drawn placeholders** instead of real
footage, so the site works end-to-end with zero binary assets committed:

- **Scroll-expansion intro** (`components/ScrollHero.tsx`, above `Hero.tsx`):
  a wheel-driven "scroll to expand" media section — the box grows to full
  bleed as you scroll, then reveals a text block, before handing off to
  normal page scroll. Currently wired to a plain white placeholder image
  (`public/hero/white-placeholder.png`) in place of real video. To swap in
  real onboard footage: change `mediaType` to `"video"` and point `mediaSrc`
  (and optionally `bgImageSrc`) at a real clip in `components/ScrollHero.tsx`.
  The underlying primitive lives at `components/ui/scroll-expansion-hero.tsx`.

- **Hero** (`components/Hero.tsx`): an animated CSS/canvas "speed streaks on
  asphalt" placeholder. To use a real go-karting clip, drop it at
  `public/videos/hero-kart.mp4` and set
  `NEXT_PUBLIC_HERO_VIDEO_SRC=/videos/hero-kart.mp4` in `.env.local` — see
  `public/videos/README.md`.

- **The Lap** (`components/ScrollScrubTrack.tsx`): a procedurally-drawn
  perspective road that curves at the right moments and speeds up/slows down
  with a synthetic telemetry curve. To use your real onboard lap footage:
  1. Extract frames with ffmpeg (recommended, smoothest scrubbing) — see
     `public/track-frames/README.md` for the exact command.
  2. Flip `MODE` to `"frames"` (or `"video"` for simpler native
     `<video>.currentTime` scrubbing) at the top of `ScrollScrubTrack.tsx`.
  3. Update `lib/track.ts` — trace your real track's outline into `pathD`
     (the mini-map) and adjust `corners` so the labelled tags/HUD line up
     with where those corners actually fall in your footage.

- **Guitar section** (`components/GuitarSection.tsx`): swap the guitar emoji
  placeholders for real photos/video thumbnails of you playing.

- **Web Dev section** (`components/WebDevSection.tsx`): replace the three
  placeholder project cards with your real projects.

## Project structure

```
app/            Next.js App Router entry (layout, page, global styles)
components/     All UI: Hero, PaperCard, Nav, section components,
                ScrollScrubTrack (the scroll-scrub engine)
components/ui/  Third-party/registry-style primitives (shadcn convention) —
                currently just scroll-expansion-hero.tsx
lib/track.ts    Track outline (SVG path), corner labels, synthetic speed curve
public/         Static assets — videos/ and track-frames/ are placeholder
                directories with setup instructions in their own README
```

## Design system

Colors, fonts, and the paper-texture/torn-edge utilities live in
`app/globals.css` (Tailwind v4 `@theme inline` tokens: `paper`, `kraft`,
`racing`, `guitar`, `asphalt`, `chalk`) and `components/PaperCard.tsx` (the
reusable "flying paper" card — handles torn edges, rotation, and the
scroll-triggered fly-in animation).

## Deploy

Any Next.js host works (Vercel, Netlify, etc.) — this is a static/SSG-only
app (`npm run build` produces a fully static export-ready build).
