import Hero from "@/modules/home/components/Hero";
import AboutSection from "@/modules/home/components/About";
import Projects from "@/modules/home/components/Project";
import Experience from "@/modules/home/components/Experience";
import Contact from "@/modules/home/components/Contact";

export default function Home() {
  return (
    <main className="relative min-w-0">
      <Hero />
      <AboutSection />
      <Projects />
      <Experience />
      <Contact />
    </main>
  );
}
