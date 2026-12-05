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
            "Websites and web applications for businesses, brands and a foundation.",
            "Pick a picture to jump to the project, then visit the live site.",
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
