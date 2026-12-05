import type { Metadata } from "next";

import Nav from "@/components/Nav";
import PageHeader from "@/components/PageHeader";
import { About, Faq, Footer, Process } from "@/components/Sections";

export const metadata: Metadata = { title: "About | JustAGuy" };

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <PageHeader
          title="About"
          intro={[
            "I go by JustAGuy, and you can call me Always. I'm a designer and developer based in Tanzania who enjoys turning ideas into reliable software.",
            "I work across frontend, backend and design. That means I can think about how something looks, how it feels to use and how it holds up behind the scenes, all at the same time.",
            "On the frontend I build with React and Next.js. On the backend I work with Django, Node.js, REST APIs, PostgreSQL and MySQL. For design I use Figma and Adobe Creative Suite.",
          ]}
        />
        <About />
        <Process />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
