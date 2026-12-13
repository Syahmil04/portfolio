import { TopBar, BottomNav } from "@/components/Nav";
import { Hero, Marquee, Work, Skills, Achievements, About, Contact, Footer } from "@/components/sections";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Skills />
        <Achievements />
        <About />
        <Contact />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
