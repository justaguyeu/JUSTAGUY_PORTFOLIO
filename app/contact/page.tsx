import type { Metadata } from "next";

import Nav from "@/components/Nav";
import PageHeader from "@/components/PageHeader";
import { Contact, Footer } from "@/components/Sections";

export const metadata: Metadata = { title: "Contact | JustAGuy" };

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <PageHeader
          title="Contact"
          intro={[
            "Have a website, an app or a design in mind? Tell me about it. It's fine if the idea is still rough, we can shape it together.",
            "Send an email if you'd like to explain things in detail, or message me on WhatsApp for a quick chat. I'm flexible with time zones.",
          ]}
        />
        <Contact />
      </main>
      <Footer cta={false} />
    </>
  );
}
