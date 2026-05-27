import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Affiliations from "@/components/Affiliations";
import Contact from "@/components/Contact";
import GsapSetup from "@/components/GsapSetup";
import ScrollProgress from "@/components/ScrollProgress";
import CursorFollower from "@/components/CursorFollower";
import ParallaxBackground from "@/components/ParallaxBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black">
      <ParallaxBackground />
      <ScrollProgress />
      <CursorFollower />
      <Navbar />
      <Hero />
      <GsapSetup>
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Testimonials />
        <Certifications />
        <Achievements />
        <Affiliations />
        <Contact />
      </GsapSetup>

      <footer className="border-t border-neutral-800 bg-black py-8 text-center text-neutral-400">
        <p>&copy; {new Date().getFullYear()} Salim Reza Joy. All rights reserved.</p>
      </footer>
    </main>
  );
}
