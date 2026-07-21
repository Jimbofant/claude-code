# Perfect-lap frame sequence

This is the recommended way to get smooth scroll-scrubbing through your real
onboard lap footage (the same technique Apple's product pages use).

1. Record or obtain your perfect-lap onboard video.
2. Extract frames with ffmpeg:

   ```
   ffmpeg -i perfect-lap.mp4 -vf "fps=24,scale=1920:-1" public/track-frames/frame-%04d.jpg
   ```

3. Count how many frames were produced and update `components/ScrollScrubTrack.tsx`:

   ```ts
   const MODE: Mode = "frames";
   const FRAME_COUNT = 288; // however many frame-XXXX.jpg files you got
   ```

4. Adjust `lib/track.ts` — `pathD` (trace your real track's outline) and the
   `corners` array (progress 0-1 of where each corner actually falls in your
   footage, plus real speeds if you have telemetry) so the mini-map and HUD
   line up with the real lap.

More frames = smoother scrubbing but a bigger repo/slower load — 20-30fps of
a 45-60s lap (roughly 150-350 frames) is a good balance. Consider hosting the
frames on a CDN/blob store instead of committing them if the set gets large.
