# Hero video

Drop your go-karting hero clip here, e.g. `hero-kart.mp4` (short, loop-friendly,
no audio needed since it autoplays muted — 8-15s works best).

Then set in `.env.local`:

```
NEXT_PUBLIC_HERO_VIDEO_SRC=/videos/hero-kart.mp4
```

See `components/Hero.tsx` — until this is set, the hero renders a procedural
CSS placeholder (asphalt + motion streaks) instead.

If you'd rather use the perfect-lap footage for native `<video>` scrubbing
instead of the frame-sequence approach, also drop it here as
`perfect-lap.mp4` and flip `MODE` to `"video"` in
`components/ScrollScrubTrack.tsx`.
