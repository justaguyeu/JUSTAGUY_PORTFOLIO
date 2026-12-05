"use client";

import Hero from "@/components/Hero";
import { About, Contact, Process, Testimonials, Work } from "@/components/Sections";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Work />
      <About />
      <Process />
      <Testimonials />
      <Contact />
    </main>
  );
}
