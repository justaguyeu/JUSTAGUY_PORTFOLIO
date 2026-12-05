import type { Metadata } from "next";

import Nav from "@/components/Nav";
import PageHeader from "@/components/PageHeader";
import { Footer, Work } from "@/components/Sections";

export const metadata: Metadata = { title: "Work | JustAGuy" };

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="overflow-x-clip">
        <PageHeader
          title="Work"
          intro={[
            "Here is everything I'm showing right now: websites and web applications for businesses, brands and a foundation.",
            "Each one started with a conversation about what the owner needed and who would use it. From there I designed the screens, built them and kept the client updated along the way. Select a project to visit the live site.",
          ]}
        />
        <Work />
      </main>
      <Footer />
    </>
  );
}
