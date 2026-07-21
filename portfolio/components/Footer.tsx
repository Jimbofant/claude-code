import PaperCard from "./PaperCard";

export default function Footer() {
  return (
    <section id="contact" className="relative py-28 sm:py-36 px-6 sm:px-16 bg-kraft">
      <div className="mx-auto max-w-xl">
        <PaperCard from="bottom" rotate={-1.5} tone="chalk" pin className="p-8 sm:p-10 text-center">
          <p className="font-hand text-2xl text-racing mb-2 rotate-[-2deg]">get in touch</p>
          <h2 className="font-display text-3xl sm:text-4xl mb-4">Let&apos;s talk.</h2>
          <p className="text-ink/70 mb-6">
            Web work, band gigs, or a challenge to beat 47.812s — my inbox is open.
          </p>
          <a
            href="mailto:hello@example.com"
            className="inline-block bg-racing text-chalk font-medium px-6 py-3 rounded-sm shadow hover:-translate-y-0.5 transition-transform"
          >
            hello@example.com
          </a>
        </PaperCard>
      </div>
      <p className="text-center font-mono text-xs text-ink/40 mt-16">
        &copy; {new Date().getFullYear()} Jim Elliot
      </p>
    </section>
  );
}
