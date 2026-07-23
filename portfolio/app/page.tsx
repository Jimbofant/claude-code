import Nav from "@/components/Nav";
import ScrollHero from "@/components/ScrollHero";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WebDevSection from "@/components/WebDevSection";
import GuitarSection from "@/components/GuitarSection";
import ScrollScrubTrack from "@/components/ScrollScrubTrack";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <div id="top">
          <ScrollHero />
        </div>
        <Hero />
        <About />
        <WebDevSection />
        <GuitarSection />
        <ScrollScrubTrack />
        <Footer />
      </main>
    </>
  );
}
