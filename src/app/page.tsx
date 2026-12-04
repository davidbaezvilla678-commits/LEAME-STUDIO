import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ToneShift from "@/components/ToneShift";
import Services from "@/components/Services";
import Proposals from "@/components/Proposals";
import Marquee from "@/components/Marquee";
import Process from "@/components/Process";
import Conversemos from "@/components/Conversemos";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <ToneShift />
      <main id="contenido" tabIndex={-1} className="relative z-[1]">
        <Hero />
        <Services />
        <Proposals />
        <Marquee />
        <Process />
        <Conversemos />
        <Contact />
      </main>
    </>
  );
}
