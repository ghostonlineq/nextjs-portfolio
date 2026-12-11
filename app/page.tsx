import Hero from "@/modules/home/components/Hero";
import AboutSection from "@/modules/home/components/About";
import Projects from "@/modules/home/components/Project";

export default function Home() {
  return (
    <>
      <main className="relative">
        <Hero />
        <AboutSection />
        <Projects />
      </main>
    </>
  );
}
