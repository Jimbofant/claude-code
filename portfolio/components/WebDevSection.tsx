import PaperCard from "./PaperCard";

const projects = [
  {
    title: "Project One",
    blurb: "Short description of a real project goes here — stack, problem, outcome.",
    tag: "React · Node",
    rotate: -3,
  },
  {
    title: "Project Two",
    blurb: "Short description of a real project goes here — stack, problem, outcome.",
    tag: "Next.js · Postgres",
    rotate: 2,
  },
  {
    title: "Project Three",
    blurb: "Short description of a real project goes here — stack, problem, outcome.",
    tag: "TypeScript · WebGL",
    rotate: -1.5,
  },
];

export default function WebDevSection() {
  return (
    <section id="work" className="relative py-28 sm:py-36 px-6 sm:px-16 bg-paper-dark">
      <div className="mx-auto max-w-5xl">
        <PaperCard from="top" rotate={-2} tone="chalk" className="inline-block px-6 py-3 mb-14">
          <h2 className="font-display text-3xl sm:text-4xl">Things I&apos;ve built</h2>
        </PaperCard>

        <div className="grid gap-8 sm:grid-cols-3">
          {projects.map((p, i) => (
            <PaperCard
              key={p.title}
              from={i % 2 === 0 ? "left" : "right"}
              rotate={p.rotate}
              delay={i * 0.1}
              pin
              className="p-6 pt-8"
            >
              <p className="font-mono text-xs text-racing mb-2">{p.tag}</p>
              <h3 className="font-display text-xl mb-2">{p.title}</h3>
              <p className="text-sm text-ink/70 leading-relaxed">{p.blurb}</p>
            </PaperCard>
          ))}
        </div>
      </div>
    </section>
  );
}
