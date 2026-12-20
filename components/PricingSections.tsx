"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const title = "text-4xl sm:text-6xl font-bold tracking-tight leading-none";

const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
    {children}
  </motion.div>
);

type Item = { name: string; price: string; note?: string; features?: string[]; recommended?: boolean };
type Category = { id: string; label: string; blurb: string; items: Item[]; extras?: { title: string; list: string[] } };

const categories: Category[] = [
  {
    id: "websites",
    label: "Websites",
    blurb: "Sites that present your business, work on phones and computers, and are built to be easy to use. The final price depends on the number of pages and the features you need.",
    items: [
      { name: "Landing page", price: "250,000 – 450,000", note: "One page", features: ["One focused page", "Clear call to action", "Contact or WhatsApp button", "Responsive design", "Basic SEO setup"] },
      { name: "Personal or portfolio website", price: "300,000 – 600,000", features: ["Up to 5 pages", "Project or work gallery", "Contact form", "Responsive design", "Basic SEO setup"] },
      { name: "Small business website", price: "500,000 – 900,000", note: "Standard price: 650,000", recommended: true, features: ["Up to 8 pages", "Services and about pages", "Contact form and WhatsApp button", "Google Maps and social links", "Basic SEO setup"] },
      { name: "Professional company website", price: "900,000 – 1,800,000", note: "Standard price: 1,200,000", features: ["Up to 15 pages", "Custom design", "Blog or news section", "Content you can manage yourself", "SEO setup"] },
      { name: "Corporate website", price: "1,800,000 – 3,500,000", note: "Standard price: 2,500,000", features: ["Multi-section structure", "Team, services and careers pages", "Multi-language option", "Advanced SEO and analytics", "Content management"] },
      { name: "Premium custom website", price: "3,500,000 – 6,000,000", note: "Standard price: 4,000,000", features: ["Fully custom design", "Animations and interactions", "Custom features and integrations", "Performance and speed tuning", "Training and handover"] },
      { name: "E-commerce website", price: "1,500,000 – 4,000,000", features: ["Product catalogue and categories", "Shopping cart and checkout", "Mobile money and card payments", "Order management", "Admin dashboard"] },
      { name: "Advanced e-commerce platform", price: "4,000,000 – 8,000,000", features: ["Everything in E-commerce", "Customer accounts and order history", "Stock and variant management", "Discounts and coupons", "Reports and analytics"] },
      { name: "Website redesign", price: "300,000 – 1,500,000", features: ["Review of your current site", "Fresh, modern design", "Faster and mobile-friendly", "Content moved across", "SEO kept intact"] },
    ],
  },
  {
    id: "tourism",
    label: "Tourism",
    blurb: "Tourism websites need more than an ordinary company site: tour packages, destinations, enquiries and sometimes full bookings. Choose the level that fits your business.",
    items: [
      { name: "Tourism Starter", price: "800,000 – 1,200,000", features: ["Home, About and Contact", "Tour packages", "Destinations", "WhatsApp enquiry", "Responsive design"] },
      { name: "Professional Safari", price: "1,500,000 – 2,500,000", recommended: true, features: ["Everything in Starter", "Detailed safari itineraries", "Tour categories and filters", "Gallery and testimonials", "Enquiry forms", "SEO setup", "Multi-currency display", "Manageable content"] },
      { name: "Advanced Tourism", price: "3,000,000 – 5,000,000", features: ["Advanced booking system", "Dynamic tour pricing", "Adult and child pricing", "Single supplement calculation", "Booking management", "Admin dashboard", "Email notifications", "Payment integration"] },
      { name: "Complete Tourism Platform", price: "5,000,000 – 12,000,000+", features: ["Full booking management", "Customer accounts", "Reservation management", "Dynamic pricing engine", "Invoices and payments", "Agent management", "Reports and analytics", "Backend management system"] },
    ],
  },
  {
    id: "mobile",
    label: "Mobile apps",
    blurb: "Android and iOS apps built with modern tools such as Flutter and React Native, from a simple information app to a large platform.",
    items: [
      { name: "Simple informational app", price: "2M – 3.5M", features: ["Up to 5 screens", "Information and contact pages", "Android or iOS build", "Clean, simple design"] },
      { name: "Basic business app", price: "3.5M – 5M", features: ["Up to 10 screens", "User login", "Business information and contact", "Push notifications", "Android build"] },
      { name: "Customer application", price: "5M – 8M", features: ["Customer accounts", "Profile and history screens", "Push notifications", "Connects to a backend", "Store-ready build"] },
      { name: "Booking application", price: "6M – 12M", features: ["Browse and book services", "Booking calendar", "Booking confirmations", "Admin dashboard", "Payment option"] },
      { name: "E-commerce mobile app", price: "8M – 15M", features: ["Product catalogue", "Cart and checkout", "Mobile money and card payments", "Order tracking", "Admin dashboard"] },
      { name: "Delivery application", price: "10M – 18M", features: ["Customer, rider and admin roles", "Live order status", "Map and location tracking", "Push notifications", "Payments"] },
      { name: "Advanced business application", price: "15M – 25M", features: ["Multiple user roles", "Offline support", "Reports and exports", "API integrations", "Admin dashboard"] },
      { name: "Large-scale mobile platform", price: "25M – 50M+", features: ["Android and iOS apps", "Scalable backend", "Complex features and integrations", "Admin and analytics tools", "Ongoing support plan"] },
    ],
    extras: {
      title: "These can be quoted separately",
      list: ["Android and iOS deployment", "Backend and API development", "Admin dashboard", "Payment integration", "Push notifications", "Google Play and App Store preparation", "Maintenance and updates"],
    },
  },
  {
    id: "webapps",
    label: "Web apps",
    blurb: "A web application is more than a website. It has logins, a database, different user roles, business rules and dashboards, so it takes more design, building and testing.",
    items: [
      { name: "Simple web application", price: "1.5M – 3M", features: ["Login and user accounts", "One main feature", "Database", "Responsive design"] },
      { name: "User registration and login system", price: "2M – 4M", features: ["Sign up and sign in", "Password reset by email", "User roles", "Profile management", "Secure sessions"] },
      { name: "Customer management portal", price: "3M – 6M", features: ["Customer records", "Notes and history", "Search and filters", "Staff accounts", "Basic reports"] },
      { name: "Booking management system", price: "4M – 8M", features: ["Online booking form", "Calendar and availability", "Email notifications", "Admin dashboard", "Booking reports"] },
      { name: "Inventory management system", price: "4M – 8M", features: ["Products and stock levels", "Stock in and out", "Low-stock alerts", "Supplier records", "Stock reports"] },
      { name: "School management system", price: "5M – 10M", features: ["Students and teachers", "Classes and results", "Attendance", "Fees tracking", "Reports and printouts"] },
      { name: "HR management system", price: "5M – 12M", features: ["Employee records", "Leave and attendance", "Payroll basics", "Roles and permissions", "HR reports"] },
      { name: "Sales and POS system", price: "5M – 12M", features: ["Fast sales screen", "Products and stock", "Receipts", "Daily sales reports", "Multiple staff accounts"] },
      { name: "Accounting or finance system", price: "6M – 15M", features: ["Income and expenses", "Invoices and payments", "Ledgers and balances", "Financial reports", "Audit trail"] },
      { name: "Multi-vendor marketplace", price: "10M – 20M", features: ["Seller and buyer accounts", "Product listings per seller", "Cart, checkout and payments", "Commission handling", "Admin control panel"] },
      { name: "Enterprise web application", price: "15M – 40M+", features: ["Complex business logic", "Advanced roles and permissions", "Integrations with other systems", "Advanced reporting", "Security and scalable hosting"] },
    ],
  },
  {
    id: "systems",
    label: "Business systems",
    blurb: "Software that runs how your company works: sales, stock, staff, money and reports. These are built, tested and deployed as complete systems, not prototypes.",
    items: [
      { name: "Basic business system", price: "3M – 5M", features: ["Login and authentication", "User management", "Basic dashboard", "Create, read, update and delete records", "Basic reports"] },
      { name: "Professional management system", price: "6M – 12M", recommended: true, features: ["Multiple user roles", "Admin dashboard", "Sales and expenses", "Inventory management", "Customer management", "Reports and PDF exports", "Notifications"] },
      { name: "Advanced business ERP system", price: "15M – 30M", features: ["Multiple departments", "HR and payroll", "Accounting", "Stock management", "Sales and procurement", "Financial reporting", "Approval workflows", "Advanced permissions", "API integrations"] },
      { name: "Enterprise software", price: "30M – 70M+", features: ["Multiple branches", "Multi-company management", "Advanced financial operations", "Complex automation", "Integrations with external systems", "Advanced analytics", "Scalable architecture"] },
    ],
  },
];

export const PriceSummary = () => (
  <div className="rounded-3xl bg-[var(--fg)] p-5 text-[var(--bg)] sm:p-7">
    <p className="text-lg opacity-70">Prices start from, in Tanzanian shillings</p>
    <ul className="mt-4 divide-y divide-current/20">
      {[
        ["Websites", "250,000"],
        ["Tourism websites", "800,000"],
        ["Mobile apps", "2,000,000"],
        ["Web applications", "1,500,000"],
        ["Business systems", "3,000,000"],
      ].map(([n, p]) => (
        <li key={n} className="flex items-baseline justify-between gap-3 py-3">
          <span className="min-w-0 text-base sm:text-lg">{n}</span>
          <span className="shrink-0 text-lg font-bold sm:text-xl">{p}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const Packages = () => {
  const [active, setActive] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === active)!;
  const cards = cat.items.some((i) => i.features);

  return (
    <section id="packages" className={`${wrap} scroll-mt-8 py-24`}>
      <Reveal>
        <h2 className={title}>Choose what you need</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
          Pick a category to see what each level includes and what it costs. All prices are in Tanzanian shillings (TZS). Where you see a range, your exact price depends on the size and details of your project.
        </p>
      </Reveal>

      <div role="tablist" aria-label="Price categories" className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={c.id === active}
            aria-controls="price-panel"
            onClick={() => setActive(c.id)}
            className={`rounded-full border border-[var(--fg)] px-5 py-2.5 font-medium transition-colors ${c.id === active ? "bg-[var(--fg)] text-[var(--bg)]" : "hover:bg-[var(--line)]"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <motion.div key={cat.id} role="tabpanel" id="price-panel" aria-labelledby={`tab-${cat.id}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-10">
        <p className="max-w-2xl text-lg leading-relaxed">{cat.blurb}</p>

        {cards ? (
          <div className={`mt-10 grid gap-5 sm:grid-cols-2 ${cat.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {cat.items.map((i) => (
              <div key={i.name} className={`flex flex-col rounded-3xl border p-6 ${i.recommended ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]" : "border-[var(--line)]"}`}>
                <p className={`h-6 text-sm font-medium ${i.recommended ? "" : "invisible"}`}>Most popular choice</p>
                <h3 className="text-2xl font-bold sm:min-h-16">{i.name}</h3>
                <p className="mt-4 text-sm opacity-70">TZS</p>
                <p className="text-3xl font-bold leading-tight tracking-tight">{i.price}</p>
                <p className="mt-1 min-h-5 text-sm opacity-70">{i.note}</p>
                <ul className="mb-8 mt-6 space-y-2 border-t border-current/20 pt-6">
                  {i.features?.map((f) => (
                    <li key={f} className="flex gap-2"><span aria-hidden>✓</span>{f}</li>
                  ))}
                </ul>
                <Link href="/contact" className={`mt-auto inline-block rounded-full px-5 py-3 text-center font-medium transition-transform hover:scale-105 ${i.recommended ? "bg-[var(--bg)] text-[var(--fg)]" : "border border-[var(--fg)]"}`}>
                  Ask about this
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <ul className="mt-10 border-t border-[var(--line)]">
            {cat.items.map((i) => (
              <li key={i.name} className="grid items-baseline gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                <div>
                  <h3 className="text-xl font-bold sm:text-2xl">{i.name}</h3>
                  {i.note && <p className="mt-1 text-[var(--muted)]">{i.note}</p>}
                </div>
                <p className="text-xl font-bold sm:text-right sm:text-2xl">TZS {i.price}</p>
              </li>
            ))}
          </ul>
        )}

        {cat.extras && (
          <div className="mt-10 rounded-3xl border border-[var(--line)] p-6">
            <h3 className="text-xl font-bold">{cat.extras.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {cat.extras.list.map((e) => (
                <li key={e} className="rounded-full border border-[var(--line)] px-4 py-2">{e}</li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>
    </section>
  );
};

const addons = [
  ["Domain registration setup", "30,000 – 80,000"],
  ["Hosting setup", "50,000 – 150,000"],
  ["Website hosting management", "150,000 – 350,000 per year"],
  ["Business email setup", "50,000 – 150,000"],
  ["Professional email configuration", "30,000 – 100,000"],
  ["SEO setup", "150,000 – 500,000"],
  ["Advanced SEO", "500,000 – 1,500,000"],
  ["Website content updates", "50,000 – 200,000"],
  ["Website maintenance", "100,000 – 300,000 per month"],
  ["Web application maintenance", "300,000 – 800,000 per month"],
  ["Software maintenance", "500,000 – 1,500,000 per month"],
  ["Staff training", "100,000 – 300,000"],
  ["Data migration", "150,000 – 1,000,000+"],
  ["New feature development", "Quoted separately"],
];

export const Addons = () => (
  <section className="border-y border-[var(--line)] py-24">
    <div className={`${wrap} grid gap-12 lg:grid-cols-[2fr_3fr]`}>
      <Reveal>
        <h2 className={title}>Extras</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--muted)]">
          Hosting, domains, email and upkeep are priced on their own, so you only pay for what you need and always see where the money goes. Third-party charges such as hosting, domain renewals, paid APIs, SMS, email services and payment gateways are billed separately from my development fee, unless the quotation says they are included.
        </p>
      </Reveal>
      <Reveal>
        <dl className="border-t border-[var(--line)]">
          {addons.map(([n, p]) => (
            <div key={n} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-[var(--line)] py-4">
              <dt className="text-lg">{n}</dt>
              <dd className="font-bold">{p === "Quoted separately" ? p : `TZS ${p}`}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);

const factors = [
  ["Size", "The number of pages or app screens."],
  ["People", "How many types of users there are, such as customers, staff and admins."],
  ["Data", "How complex the database is."],
  ["Behind the scenes", "Backend and API development."],
  ["Design", "How much UI and UX design the project needs."],
  ["Payments", "Payment gateway integrations."],
  ["Reports", "Reporting and PDF generation."],
  ["Quality", "Security and testing."],
  ["Launch", "Deployment and training."],
  ["Time", "Your delivery deadline."],
];

export const Factors = () => (
  <section className="bg-[var(--fg)] py-24 text-[var(--bg)]">
    <div className={wrap}>
      <Reveal>
        <h2 className={title}>Why prices have a range</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-70">
          A system that manages sales, stock, debts, expenses, salaries and reports for a whole company is more than a dashboard. It is the software your business runs on, so it is priced for the work it takes to build, test and deploy it properly. These are the things that decide where in a range your project lands.
        </p>
      </Reveal>
      <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
        {factors.map(([n, t]) => (
          <li key={n} className="border-t border-current/30 py-5">
            <h3 className="text-xl font-bold">{n}</h3>
            <p className="mt-1 opacity-70">{t}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const Payment = () => (
  <section className={`${wrap} py-24`}>
    <Reveal>
      <h2 className={title}>How payment works</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">Two simple payments, so we both know where the project stands.</p>
    </Reveal>
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      {[
        ["50%", "Advance payment", "Paid before development begins."],
        ["50%", "Final payment", "Paid before final delivery and handover."],
      ].map(([pct, name, text]) => (
        <Reveal key={name} className="rounded-3xl border border-[var(--line)] p-8">
          <p className="text-7xl font-bold tracking-tighter sm:text-8xl">{pct}</p>
          <h3 className="mt-4 text-2xl font-bold">{name}</h3>
          <p className="mt-2 text-lg text-[var(--muted)]">{text}</p>
        </Reveal>
      ))}
    </div>
    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
      For larger projects we can use milestone payments instead, for example 40% upfront, 30% after the main development stage and 30% before delivery.
    </p>
  </section>
);

const terms = [
  "The quotation is valid for 5 days.",
  "A 50% advance payment is required to start the project.",
  "The remaining 50% is payable on completion, before final handover.",
  "The development timeline begins after I receive the advance payment and the project materials I need.",
  "Advance payments are non-refundable if the client cancels the project.",
  "Features outside the agreed scope are charged separately.",
  "Hosting, domain renewals and third-party services are billed separately unless they are included in the quotation.",
];

const faqs = [
  ["Why is there a price range and not one price?", "Projects of the same type can differ a lot in size. The range covers a simple version up to a larger one with more pages, features or users. After you tell me about your idea, I'll give you a quotation for your exact project."],
  ["Are hosting and a domain name included?", "Not unless your quotation says so. They are billed separately, along with other third-party services, so you can see each cost clearly."],
  ["What if I want something that isn't listed?", "Send me the details. New features and custom requests are quoted separately, based on the work involved."],
  ["How long is a quotation valid?", "Five days. After that, the price may need to be confirmed again."],
];

export const Terms = () => (
  <section className="border-t border-[var(--line)] py-24">
    <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
      <Reveal>
        <h2 className={title}>Terms</h2>
        <ol className="mt-8 list-decimal space-y-3 pl-6 text-lg leading-relaxed marker:font-bold">
          {terms.map((t) => <li key={t}>{t}</li>)}
        </ol>
      </Reveal>
      <Reveal>
        <h2 className={title}>Questions</h2>
        <div className="mt-8 border-t border-[var(--line)]">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b border-[var(--line)] py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                {q}
                <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
