"use client";

import { MotionConfig } from "framer-motion";

import Hero from "@/components/Hero";
import { About, Contact, Faq, Process, Skills, Testimonials, Work } from "@/components/Sections";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
      <Hero />
        <Skills />
      <Work />
      <About />
      <Process />
      <Testimonials />
      <Faq />
        <Contact />
    </main>
    </MotionConfig>
  );
}
