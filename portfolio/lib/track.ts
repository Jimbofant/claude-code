// Placeholder circuit data for the "perfect lap" scroll-scrubber.
//
// `pathD` is a generic kart-track outline used for the mini-map. Swap it for
// your real track by tracing its layout (e.g. from a satellite photo) into an
// SVG path — https://yqnn.github.io/svg-path-editor/ works well for this.
//
// `corners` places labelled paper tags along the lap at given scroll
// progress values (0 = start/finish, 1 = back to start/finish). Adjust the
// `progress` numbers to match where each corner actually falls in your real
// onboard footage once you've swapped in real frames/video.
export const pathD =
  "M 60,180 C 40,110 70,40 150,30 C 230,20 290,55 280,100 C 272,136 224,140 210,110 " +
  "C 196,80 230,55 270,70 C 320,88 340,140 300,175 C 260,210 190,205 175,175 " +
  "C 160,145 195,130 215,150 C 235,170 210,200 170,205 C 100,214 76,246 60,180 Z";

export const pathLength = 900; // approximate, used as a fallback before measuring in-browser

export type Corner = {
  id: string;
  progress: number;
  label: string;
  note: string;
  speed: number; // km/h, for the telemetry HUD
};

export const corners: Corner[] = [
  { id: "start", progress: 0.0, label: "Start / Finish", note: "Lights out.", speed: 68 },
  { id: "t1", progress: 0.1, label: "Turn 1", note: "Late brake, trail into the apex.", speed: 41 },
  { id: "t2", progress: 0.22, label: "Turn 2–3", note: "Quick left–right, stay light on the wheel.", speed: 52 },
  { id: "hp", progress: 0.38, label: "Hairpin", note: "Slowest point on track — nail the exit.", speed: 28 },
  { id: "bs", progress: 0.55, label: "Back Straight", note: "Flat out, tuck in.", speed: 74 },
  { id: "chi", progress: 0.7, label: "Chicane", note: "Left–right–left, don't clip the curb.", speed: 45 },
  { id: "sw", progress: 0.85, label: "Final Sweeper", note: "Carry momentum onto the straight.", speed: 58 },
  { id: "finish", progress: 0.98, label: "Finish Line", note: "Perfect lap. 47.812s.", speed: 66 },
];

// Cheap synthetic speed curve so the HUD has something lively to show even
// before real telemetry/video exists. Dips near each corner, climbs on the
// straights between them.
export function speedAt(progress: number): number {
  let base = 70;
  for (const c of corners) {
    const d = Math.abs(progress - c.progress);
    const influence = Math.max(0, 1 - d / 0.09);
    base = base * (1 - influence) + c.speed * influence;
  }
  return Math.round(base);
}

export function activeCorner(progress: number): Corner {
  let closest = corners[0];
  let best = Infinity;
  for (const c of corners) {
    const d = Math.abs(progress - c.progress);
    if (d < best) {
      best = d;
      closest = c;
    }
  }
  return closest;
}
