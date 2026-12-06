import Hero from "@/components/Hero";
import { Achievements, AboutPreview, CareerJourney } from "@/components/HomeSections";
import { Services, Toolbox } from "@/components/PageSections";
import { Footer, Skills, Testimonials, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Skills />
        <AboutPreview />
        <Toolbox />
        <Work limit={2} />
        <Services />
        <CareerJourney />
        <Achievements />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
