import PaperCard from "./PaperCard";

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36 px-6 sm:px-16 bg-kraft">
      <div className="mx-auto max-w-4xl grid gap-10 sm:grid-cols-[1.1fr_0.9fr] items-start">
        <PaperCard from="left" rotate={-1.5} tone="chalk">
          <div className="p-8 sm:p-10">
            <p className="font-hand text-2xl text-racing mb-2 rotate-[-2deg]">about me</p>
            <h2 className="font-display text-3xl sm:text-4xl mb-4">
              Three throttles, one obsession with getting the line right.
            </h2>
            <p className="text-ink/75 leading-relaxed">
              By day I write software — mostly frontend, mostly obsessed with
              performance and small details nobody notices until they&apos;re
              missing. By night I&apos;m either behind a guitar chasing a tone
              I can&apos;t quite place, or behind the wheel of a kart chasing a
              tenth of a second I definitely can.
            </p>
          </div>
        </PaperCard>

        <div className="grid gap-6">
          <PaperCard from="right" rotate={2} delay={0.1} className="p-6">
            <p className="font-mono text-xs text-ink/50 mb-1">STACK</p>
            <p className="font-body text-sm text-ink/80">
              TypeScript · React · Next.js · Node · a healthy respect for CSS
            </p>
          </PaperCard>
          <PaperCard from="right" rotate={-1} delay={0.2} className="p-6">
            <p className="font-mono text-xs text-ink/50 mb-1">RIG</p>
            <p className="font-body text-sm text-ink/80">
              Strat, a tube amp that&apos;s louder than it should be, too many pedals
            </p>
          </PaperCard>
          <PaperCard from="right" rotate={1.5} delay={0.3} className="p-6">
            <p className="font-mono text-xs text-ink/50 mb-1">PERSONAL BEST</p>
            <p className="font-body text-sm text-ink/80">
              47.812s — the lap this page is built around
            </p>
          </PaperCard>
        </div>
      </div>
    </section>
  );
}
