"use client";

const links = [
  { href: "#work", label: "Web Dev" },
  { href: "#guitar", label: "Guitar" },
  { href: "#kart", label: "The Lap" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-10 py-4">
      <a
        href="#top"
        className="font-hand text-2xl sm:text-3xl text-chalk drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)] rotate-[-3deg] inline-block"
      >
        Jim Elliot
      </a>
      <nav className="hidden sm:flex gap-2">
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            className="bg-paper paper-texture torn-both text-ink text-sm font-medium px-4 py-2 shadow-[0_6px_14px_-6px_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-transform"
            style={{ rotate: `${i % 2 === 0 ? -2 : 2}deg` }}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <a
        href="#kart"
        className="sm:hidden bg-racing text-chalk text-sm font-semibold px-3 py-2 rounded-sm shadow"
      >
        The Lap
      </a>
    </header>
  );
}
