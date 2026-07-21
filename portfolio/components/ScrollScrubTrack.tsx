"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { activeCorner, corners, pathD, speedAt } from "@/lib/track";

type Mode = "procedural" | "frames" | "video";

// --- Swap in real onboard footage here -------------------------------------
// Right now this renders a procedurally-drawn placeholder lap so the
// scroll-scrubbing mechanism works end-to-end without any binary assets.
//
// Option A — frame sequence (recommended, smoothest scroll-scrub):
//   ffmpeg -i perfect-lap.mp4 -vf fps=24,scale=1920:-1 public/track-frames/frame-%04d.jpg
//   then set MODE = "frames" and FRAME_COUNT to the number of frames produced.
//
// Option B — native video scrubbing (simpler, less smooth on fast scrolls):
//   drop the clip at public/videos/perfect-lap.mp4 and set MODE = "video".
const MODE: Mode = "procedural";
const FRAME_COUNT = 120;
const FRAME_PATH = (i: number) => `/track-frames/frame-${String(i).padStart(4, "0")}.jpg`;
const VIDEO_PATH = "/videos/perfect-lap.mp4";
const LAP_TIME_SECONDS = 47.812;
// -----------------------------------------------------------------------------

function curveAt(progress: number) {
  let curve = 0;
  corners.forEach((c, i) => {
    const d = progress - c.progress;
    const influence = Math.exp(-((d / 0.05) ** 2));
    const dir = i % 2 === 0 ? 1 : -1;
    curve += dir * influence;
  });
  return Math.max(-1, Math.min(1, curve));
}

function formatLapTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds - m * 60;
  return `${m}:${s.toFixed(3).padStart(6, "0")}`;
}

function drawProcedural(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  ctx.clearRect(0, 0, width, height);

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#201f22");
  sky.addColorStop(0.45, "#38373c");
  sky.addColorStop(1, "#151417");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const curve = curveAt(progress);
  const horizonY = height * 0.4;
  const vanishX = width / 2 + curve * width * 0.09;
  const roadHalfTop = width * 0.015;
  const roadHalfBottom = width * 0.42;
  const bottomShift = curve * width * 0.16;

  // Horizon line + ground beneath it, so the road reads against something
  const ground = ctx.createLinearGradient(0, horizonY, 0, height);
  ground.addColorStop(0, "#232025");
  ground.addColorStop(1, "#141316");
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizonY, width, height - horizonY);
  ctx.strokeStyle = "rgba(246,242,231,0.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.lineTo(width, horizonY);
  ctx.stroke();

  // Road surface
  ctx.beginPath();
  ctx.moveTo(vanishX - roadHalfTop, horizonY);
  ctx.lineTo(vanishX + roadHalfTop, horizonY);
  ctx.lineTo(width / 2 + bottomShift + roadHalfBottom, height);
  ctx.lineTo(width / 2 + bottomShift - roadHalfBottom, height);
  ctx.closePath();
  const road = ctx.createLinearGradient(0, horizonY, 0, height);
  road.addColorStop(0, "#57565c");
  road.addColorStop(1, "#2f2e33");
  ctx.fillStyle = road;
  ctx.fill();

  // Curbs
  ctx.save();
  ctx.clip();
  const dashOffset = (progress * 4000) % 40;
  for (let side = -1; side <= 1; side += 2) {
    ctx.beginPath();
    ctx.moveTo(vanishX + side * roadHalfTop, horizonY);
    ctx.lineTo(width / 2 + bottomShift + side * roadHalfBottom, height);
    ctx.lineWidth = Math.max(2, width * 0.006);
    ctx.setLineDash([16, 16]);
    ctx.lineDashOffset = -dashOffset;
    ctx.strokeStyle = "#c81d25";
    ctx.stroke();
  }
  // Centerline
  ctx.beginPath();
  ctx.moveTo(vanishX, horizonY);
  ctx.lineTo(width / 2 + bottomShift, height);
  ctx.lineWidth = Math.max(2, width * 0.006);
  ctx.setLineDash([26, 30]);
  ctx.lineDashOffset = -dashOffset * 2.2;
  ctx.strokeStyle = "rgba(246,242,231,0.55)";
  ctx.stroke();
  ctx.restore();

  // Speed streak lines either side, intensity scaled with speed
  const speed = speedAt(progress);
  const intensity = Math.min(1, Math.max(0, (speed - 25) / 55));
  ctx.save();
  ctx.globalAlpha = 0.25 + intensity * 0.35;
  for (let i = 0; i < 14; i++) {
    const t = (i / 14 + progress * 3) % 1;
    const y = horizonY + t * (height - horizonY);
    const spread = (t * t) * width * 0.9;
    const lx = width / 2 - spread - 10;
    const rx = width / 2 + spread + 10;
    const len = 20 + t * 90 * intensity;
    ctx.strokeStyle = "rgba(246,242,231,0.8)";
    ctx.lineWidth = 1.5 + t * 2;
    ctx.beginPath();
    ctx.moveTo(lx, y);
    ctx.lineTo(lx - len, y);
    ctx.moveTo(rx, y);
    ctx.lineTo(rx + len, y);
    ctx.stroke();
  }
  ctx.restore();

  // Vignette
  const vg = ctx.createRadialGradient(width / 2, height * 0.6, height * 0.2, width / 2, height * 0.6, height);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, width, height);
}

export default function ScrollScrubTrack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const pendingRef = useRef(false);
  const latestProgress = useRef(0);

  const [hud, setHud] = useState({
    progress: 0,
    speed: speedAt(0),
    lapTime: formatLapTime(0),
    corner: corners[0],
  });
  const [dot, setDot] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (MODE !== "frames") return;
    framesRef.current = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image();
      img.src = FRAME_PATH(i + 1);
      return img;
    });
  }, []);

  const draw = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;

    if (MODE === "frames" && framesRef.current.length) {
      const idx = Math.min(
        framesRef.current.length - 1,
        Math.floor(progress * (framesRef.current.length - 1))
      );
      const img = framesRef.current[idx];
      if (img?.complete) {
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
      }
      return;
    }
    drawProcedural(ctx, width, height, progress);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      const ctx = canvas.getContext("2d");
      ctx?.scale(dpr, dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      draw(latestProgress.current);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    latestProgress.current = latest;

    if (MODE === "video" && videoRef.current?.duration) {
      videoRef.current.currentTime = latest * videoRef.current.duration;
    }

    if (svgPathRef.current) {
      const len = svgPathRef.current.getTotalLength();
      const pt = svgPathRef.current.getPointAtLength(latest * len);
      setDot({ x: pt.x, y: pt.y });
    }

    if (pendingRef.current) return;
    pendingRef.current = true;
    requestAnimationFrame(() => {
      draw(latestProgress.current);
      setHud({
        progress: latestProgress.current,
        speed: speedAt(latestProgress.current),
        lapTime: formatLapTime(latestProgress.current * LAP_TIME_SECONDS),
        corner: activeCorner(latestProgress.current),
      });
      pendingRef.current = false;
    });
  });

  return (
    <section id="kart" ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-asphalt">
        {MODE === "video" ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={VIDEO_PATH}
            muted
            playsInline
            preload="auto"
          />
        ) : (
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        )}

        {/* HUD */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-10">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-hand text-2xl sm:text-3xl text-chalk rotate-[-2deg]">
                the perfect lap
              </p>
              <p className="font-mono text-xs sm:text-sm text-chalk/60 mt-1">
                scroll to drive · local kart track
              </p>
            </div>

            {/* Mini-map */}
            <div className="relative h-28 w-28 sm:h-36 sm:w-36 bg-paper/90 paper-texture rounded-sm shadow-lg p-2">
              <svg viewBox="0 0 360 260" className="h-full w-full">
                <path
                  ref={svgPathRef}
                  d={pathD}
                  fill="none"
                  stroke="#1c1712"
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={0.75}
                />
                <circle cx={dot.x} cy={dot.y} r={9} fill="#c81d25" stroke="#f6f2e7" strokeWidth={2} />
              </svg>
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={hud.corner.id}
                initial={{ opacity: 0, y: 12, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                exit={{ opacity: 0, y: -8, rotate: 4 }}
                transition={{ duration: 0.35 }}
                className="bg-paper paper-texture torn-both px-4 py-3 sm:px-5 sm:py-4 shadow-xl max-w-[70vw] sm:max-w-xs"
              >
                <p className="font-display text-lg sm:text-xl text-ink">{hud.corner.label}</p>
                <p className="font-hand text-base sm:text-lg text-racing">{hud.corner.note}</p>
              </motion.div>
            </AnimatePresence>

            <div className="bg-ink/80 backdrop-blur px-4 py-3 sm:px-5 sm:py-4 rounded-sm text-right shrink-0">
              <p className="font-mono text-2xl sm:text-4xl text-chalk tabular-nums">{hud.speed} km/h</p>
              <p className="font-mono text-xs sm:text-sm text-chalk/60 mt-1 tabular-nums">
                lap {hud.lapTime}
              </p>
            </div>
          </div>

          {/* Progress rail */}
          <div className="h-1 w-full bg-chalk/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-racing"
              style={{ width: `${hud.progress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
