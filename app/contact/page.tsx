import type { Metadata } from "next";

import PageHero from "@/components/PageHero";
import { MessageForm, NextSteps, ReachCards } from "@/components/PageSections";
import { Faq, Footer, Skills } from "@/components/Sections";

export const metadata: Metadata = { title: "Contact | JustAGuy" };

export default function ContactPage() {
  return (
    <>
      <main className="overflow-x-clip">
        <PageHero
          lines={["let's", "talk"]}
          intro={[
            "Have a website, an app or a design in mind? It's fine if the idea is still rough, we can shape it together.",
            "Email me with the details or message me on WhatsApp for a quick chat. I'm flexible with time zones.",
          ]}
        >
          <ReachCards />
        </PageHero>
        <Skills />
        <MessageForm />
        <NextSteps />
        <Faq />
      </main>
      <Footer cta={false} />
    </>
  );
}
