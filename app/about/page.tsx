import type { Metadata } from "next";

import PageHero from "@/components/PageHero";
import { Portrait, Toolbox, Values } from "@/components/PageSections";
import { About, Faq, Footer, Process, Skills, Testimonials } from "@/components/Sections";

export const metadata: Metadata = { title: "About | JustAGuy" };

export default function AboutPage() {
  return (
    <>
      <main className="overflow-x-clip">
        <PageHero
          lines={["hi, I'm", "Always"]}
          intro={[
            "I go by JustAGuy. I'm a designer and developer based in Tanzania who enjoys turning ideas into reliable software.",
            "I work across frontend, backend and design, so I can think about how something looks, how it feels to use and how it holds up behind the scenes.",
          ]}
        >
          <Portrait />
        </PageHero>
        <Skills />
        <About />
        <Toolbox />
        <Values />
        <Process />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
