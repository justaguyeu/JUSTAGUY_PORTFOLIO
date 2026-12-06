import type { Metadata } from "next";

import PageHero from "@/components/PageHero";
import { ProjectRows, Services, WorkCollage } from "@/components/PageSections";
import { Footer, Skills, Testimonials } from "@/components/Sections";

export const metadata: Metadata = { title: "Work | JustAGuy" };

export default function WorkPage() {
  return (
    <>
      <main className="overflow-x-clip">
        <PageHero
          lines={["things", "I've made"]}
          intro={[
            "Live websites and platforms for businesses and travel companies in Tanzania and across East Africa.",
            "Pick a project to jump to it, then visit the live site.",
          ]}
        >
          <WorkCollage />
        </PageHero>
        <Skills />
        <ProjectRows />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
