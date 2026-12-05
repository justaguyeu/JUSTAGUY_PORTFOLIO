import Hero from "@/components/Hero";
import { Footer, Skills, Testimonials, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Skills />
        <Work limit={2} />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
