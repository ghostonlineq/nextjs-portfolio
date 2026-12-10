import Hero from "@/modules/home/components/Hero";
import AboutSection from "@/modules/home/components/About";

export default function Home() {
  return (
    <>
      <main className="relative">
        <Hero />
        <AboutSection />
      </main>
    </>
  );
}
