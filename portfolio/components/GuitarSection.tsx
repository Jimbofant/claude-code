import PaperCard from "./PaperCard";

const tracks = [
  { title: "Live at The Basement", note: "original, blues-rock", rotate: -2 },
  { title: "Studio Session №4", note: "cover, fingerstyle", rotate: 3 },
  { title: "Open Mic Night", note: "original, acoustic", rotate: -1 },
];

export default function GuitarSection() {
  return (
    <section id="guitar" className="relative py-28 sm:py-36 px-6 sm:px-16 bg-asphalt text-chalk overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 26px, rgba(246,242,231,0.5) 26px 27px)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-5xl">
        <PaperCard from="top" rotate={2} tone="kraft" className="inline-block px-6 py-3 mb-14">
          <h2 className="font-display text-3xl sm:text-4xl text-ink">On six strings</h2>
        </PaperCard>

        <div className="grid gap-8 sm:grid-cols-3">
          {tracks.map((t, i) => (
            <PaperCard
              key={t.title}
              from="bottom"
              rotate={t.rotate}
              delay={i * 0.12}
              className="aspect-[4/5] p-5 flex flex-col justify-between"
            >
              <div className="flex-1 rounded-sm bg-ink/85 flex items-center justify-center">
                <span className="text-4xl">🎸</span>
              </div>
              <div className="pt-3">
                <h3 className="font-display text-lg text-ink">{t.title}</h3>
                <p className="font-hand text-lg text-guitar">{t.note}</p>
              </div>
            </PaperCard>
          ))}
        </div>

        <p className="font-hand text-xl text-chalk/70 mt-12 text-center">
          drop in real clips/photos here — see README.md
        </p>
      </div>
    </section>
  );
}
