import type { Metadata } from "next";

import PageHero from "@/components/PageHero";
import { Addons, Factors, Packages, Payment, PriceSummary, Terms } from "@/components/PricingSections";
import { Footer, Skills } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Pricing | JustAGuy",
  description: "Clear prices in Tanzanian shillings for websites, tourism sites, mobile apps, web applications and business systems.",
};

export default function PricingPage() {
  return (
    <>
      <main className="overflow-x-clip">
        <PageHero
          lines={["clear", "pricing"]}
          intro={[
            "Websites, apps and business systems, with prices in Tanzanian shillings and a plain explanation of what you get.",
            "No hidden costs. You see what each level includes, what is charged separately and how payment works before we start.",
          ]}
        >
          <PriceSummary />
        </PageHero>
        <Skills />
        <Packages />
        <Addons />
        <Factors />
        <Payment />
        <Terms />
      </main>
      <Footer />
    </>
  );
}
