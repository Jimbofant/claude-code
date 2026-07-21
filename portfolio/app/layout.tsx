import type { Metadata } from "next";
import { Fraunces, Inter, Caveat, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import PaperGrain from "@/components/PaperGrain";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Jim Elliot — Developer / Guitarist / Karter",
  description:
    "Portfolio of Jim Elliot: web developer, guitar player, and kart racer. Scroll through a perfect lap.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${caveat.variable} ${plexMono.variable}`}
    >
      <body className="bg-kraft text-ink antialiased">
        <PaperGrain />
        {children}
      </body>
    </html>
  );
}
