"use client";

import { motion } from "framer-motion";

// Drop a real clip at public/videos/hero-kart.mp4 and set
// NEXT_PUBLIC_HERO_VIDEO_SRC="/videos/hero-kart.mp4" in .env.local to replace
// this procedural placeholder with real go-kart footage. See README.md.
const HERO_VIDEO_SRC = process.env.NEXT_PUBLIC_HERO_VIDEO_SRC;

const streaks = [
  { top: "18%", width: "38%", delay: 0, dur: 1.6 },
  { top: "32%", width: "55%", delay: 0.4, dur: 1.3 },
  { top: "48%", width: "30%", delay: 0.9, dur: 1.8 },
  { top: "63%", width: "48%", delay: 0.2, dur: 1.5 },
  { top: "76%", width: "36%", delay: 1.1, dur: 1.4 },
];

export default function Hero() {
  return (
    <section id="top" className="relative h-screen w-full overflow-hidden bg-asphalt">
      {/* Placeholder "hero video": animated asphalt + motion streaks + drifting kart silhouette. */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-asphalt via-asphalt-light to-asphalt" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(115deg, transparent 0 40px, rgba(255,255,255,0.03) 40px 42px)",
          }}
        />
        {streaks.map((s, i) => (
          <span
            key={i}
            className="absolute h-[2px] bg-chalk/70 rounded-full"
            style={{
              top: s.top,
              width: s.width,
              left: 0,
              animation: `speed-streak ${s.dur}s linear ${s.delay}s infinite`,
            }}
          />
        ))}
        <motion.div
          className="absolute bottom-[18%] left-1/2 -translate-x-1/2 text-[7rem] sm:text-[10rem] select-none"
          style={{ ["--r" as string]: "-2deg" }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          🏎️
        </motion.div>
      </div>

      {HERO_VIDEO_SRC && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
        />
      )}

      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -6 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.2 }}
          className="bg-paper paper-texture torn-both px-8 py-10 sm:px-14 sm:py-12 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] max-w-2xl"
        >
          <p className="font-hand text-2xl sm:text-3xl text-racing mb-1 rotate-[-2deg]">
            web developer · guitarist · karter
          </p>
          <h1 className="font-display text-5xl sm:text-7xl font-medium tracking-tight text-ink">
            Jim Elliot
          </h1>
          <p className="mt-4 font-body text-ink/70 text-sm sm:text-base">
            I build things for the web, chase clean licks on six strings, and
            chase clean lines around the local kart track.
          </p>
        </motion.div>

        <motion.a
          href="#kart"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-10 font-hand text-xl text-chalk/90"
        >
          scroll to drive the lap ↓
        </motion.a>
      </div>
    </section>
  );
}
