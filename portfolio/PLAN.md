# Portfolio Site — Build Plan

Planned by Fable 5 · built by Opus 4.8 (ponytail full). Grounded in the
`ui-ux-pro-max` design-system query (Immersive/Interactive pattern, 3D style)
and its GSAP motion presets.

## Goal

A single-page personal portfolio with a premium, immersive 3D feel:
persistent WebGL background, GSAP scroll-snapped full-viewport sections,
Framer Motion micro-interactions everywhere, placeholder images for every
section subhero.

## Stack

Vite + React (plain JSX, no TS ceremony) in `portfolio/`.
Deps: `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`,
`@gsap/react`, `motion` (Framer Motion v12+, import from `motion/react`).
All are explicitly requested capabilities — ponytail's "explicitly requested"
exemption applies; add nothing beyond these.

## Design system

- **Palette (dark, violet-tinted base — user override of skill default):**
  - Background `#0D0A14` (near-black violet), surface `#171226`
  - Primary accent: yellow `#FFD60A` (CTAs, highlights, 3D key light)
  - Secondary accent: light violet `#C4B5FD` / `#A78BFA` (headings, lines, 3D fill light)
  - Text `#F4F1FA` on dark (≥4.5:1), muted `#8B84A3`
  - **No pulsing/animated gradients.** Static subtle gradients OK. No AI purple-pink gradient wash.
- **Type:** Space Grotesk (display) / Archivo (body), Google Fonts, base 16px, line-height 1.5.
- **Icons:** inline SVG (Lucide-style paths), never emoji.

## Structure (full-viewport snap sections)

1. **Hero** — R3F canvas: floating icosahedron/torus cluster, yellow key +
   violet fill lighting, slow rotation, mouse parallax. Huge staggered
   headline (chars rise with GSAP), magnetic CTA button.
2. **About** — subhero placeholder image, split layout, scroll-reveal text.
3. **Work** — 3–4 project cards, placeholder images, framer-motion 3D tilt
   on hover, staggered entrance.
4. **Skills** — animated chips/bars, small 3D accent, stagger reveal.
5. **Contact** — big CTA, magnetic links, footer.

Placeholder images: `https://picsum.photos/seed/<name>/1200/800` per section subhero.

## Motion rules (from ui-ux-pro-max GSAP presets)

- One fixed R3F canvas behind everything; camera/scene subtly scrubbed by
  overall scroll progress (single ScrollTrigger, scrub 1).
- Scroll snap: `ScrollTrigger.create({ snap: 1/(sections-1) })` on the page
  (or `snap` in a sections timeline) — sections are 100vh.
- Pin at most the hero (skill rule: never pin more than 1–2 sections).
- Per-section reveals: `gsap.from(el.children, { opacity: 0, y: 24,
  stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: el, start:
  'top 85%' } })` via `useGSAP(..., { scope })` for auto-cleanup.
- Framer Motion for micro-interactions: whileHover/whileTap on buttons and
  cards, magnetic hover offsets, nav underline layout animation, initial
  page fade-in. Keep durations 150–300ms (micro) / 400–600ms (reveals).
- `prefers-reduced-motion`: disable snap scrubbing and heavy 3D motion,
  keep static layout usable.
- `ScrollTrigger.refresh()` after images load.

## Quality bar (pre-delivery checklist)

- Contrast ≥4.5:1, visible focus states, keyboard navigable
- cursor-pointer + hover transition on all interactive elements
- Responsive at 375/768/1024/1440 (3D degrades gracefully on mobile)
- No emojis as icons; no pulsing gradients; no horizontal scroll
- `npm run build` passes; verify rendered page

## Delivery

Work on branch `claude/portfolio-3d-animations-8xbdx0`, commit with clear
messages, push with `git push -u origin claude/portfolio-3d-animations-8xbdx0`.
