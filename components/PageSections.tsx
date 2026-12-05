"use client";

import { FormEvent, ReactNode, useState } from "react";
import { motion } from "framer-motion";

import { projects } from "@/data";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const title = "text-4xl sm:text-6xl font-bold tracking-tight leading-none";
const EMAIL = "justaguyeu@gmail.com";
const WHATSAPP = "255734705036";
const solid = "rounded-full bg-[var(--fg)] px-6 py-3 font-medium text-[var(--bg)] transition-transform hover:scale-105";
const outline = "rounded-full border border-[var(--fg)] px-6 py-3 font-medium transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]";

const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
    {children}
  </motion.div>
);

/* Work */

export const WorkCollage = () => (
  <div className="grid grid-cols-2 gap-4">
    {projects.map((p, i) => (
      <a key={p.id} href={`#project-${p.id}`} className={`block overflow-hidden rounded-2xl bg-black px-3 pt-3 transition-transform hover:-rotate-2 ${i % 2 ? "translate-y-6" : ""}`}>
        <img src={p.img} alt={p.title.trim()} className="aspect-[4/3] w-full object-cover object-top grayscale" />
      </a>
    ))}
  </div>
);

export const ProjectRows = () => (
  <section className={`${wrap} space-y-24 py-24`}>
    {projects.map((p, i) => (
      <Reveal key={p.id}>
        <article id={`project-${p.id}`} className="grid scroll-mt-8 items-center gap-8 lg:grid-cols-5">
          <a href={p.link} target="_blank" rel="noopener noreferrer" className={`group block overflow-hidden rounded-2xl border border-[var(--line)] bg-black px-6 pt-6 lg:col-span-3 ${i % 2 ? "lg:order-2" : ""}`}>
            <img src={p.img} alt={`${p.title.trim()} website`} loading="lazy" className="w-full grayscale transition duration-500 group-hover:scale-105" />
          </a>
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold sm:text-4xl">{p.title.trim()}</h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">{p.des}</p>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className={`${outline} mt-6 inline-block`}>Visit site</a>
          </div>
        </article>
      </Reveal>
    ))}
  </section>
);

const services = [
  ["Websites", "Responsive sites for businesses, brands and organisations that work well on phones and computers."],
  ["Web applications", "Interfaces in React and Next.js, backed by APIs and databases where the project needs them."],
  ["Mobile apps", "Apps taken from the first concept through to the app stores."],
  ["UI/UX and graphics", "Screens, visual identities and layouts designed in Figma, Illustrator or Adobe XD."],
];

export const Services = () => (
  <section className="bg-[var(--fg)] py-24 text-[var(--bg)]">
    <div className={wrap}>
      <Reveal><h2 className={title}>What I can make for you</h2></Reveal>
      <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {services.map(([name, text]) => (
          <Reveal key={name}>
            <h3 className="border-t border-current pt-5 text-2xl font-bold">{name}</h3>
            <p className="mt-3 max-w-md leading-relaxed opacity-70">{text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* About */

export const Portrait = () => (
  <img src="/portrait.jpg" alt="Portrait of Always" width={900} height={1124} className="mx-auto w-full max-w-sm rounded-3xl border border-[var(--line)]" />
);

const toolbox = [
  ["Frontend", ["React", "Next.js", "HTML", "CSS", "JavaScript", "TypeScript"]],
  ["Backend", ["Django", "Node.js", "REST APIs"]],
  ["Databases", ["PostgreSQL", "MySQL"]],
  ["Design", ["Figma", "Adobe Creative Suite"]],
] as const;

export const Toolbox = () => (
  <section className={`${wrap} py-24`}>
    <Reveal><h2 className={title}>My toolbox</h2></Reveal>
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {toolbox.map(([group, tools]) => (
        <Reveal key={group} className="rounded-2xl border border-[var(--line)] p-6">
          <h3 className="text-2xl font-bold">{group}</h3>
          <ul className="mt-4 space-y-2 text-[var(--muted)]">
            {tools.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Reveal>
      ))}
    </div>
  </section>
);

const values = [
  ["Clean code", "Readable and maintainable, so it can be changed later without pain."],
  ["Room to grow", "Systems arranged so they can scale as your needs do."],
  ["Speed and safety", "Performance and security matter from the start."],
  ["People first", "User experience over unnecessary complexity."],
  ["Purposeful design", "Every design choice should have a clear job."],
];

export const Values = () => (
  <section className="bg-[var(--fg)] py-24 text-[var(--bg)]">
    <div className={wrap}>
      <Reveal><h2 className={title}>What I care about</h2></Reveal>
      <ul className="mt-12">
        {values.map(([name, text]) => (
          <li key={name} className="grid gap-2 border-t border-current py-6 md:grid-cols-2">
            <h3 className="text-2xl font-bold sm:text-3xl">{name}</h3>
            <p className="text-lg opacity-70">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* Contact */

export const ReachCards = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-[var(--fg)] p-7 text-[var(--bg)]">
        <h2 className="text-2xl font-bold">Email</h2>
        <a href={`mailto:${EMAIL}`} className="mt-2 block break-all text-xl underline underline-offset-4">{EMAIL}</a>
        <button onClick={copy} className="mt-5 rounded-full bg-[var(--bg)] px-5 py-2 font-medium text-[var(--fg)]">
          {copied ? "Email copied" : "Copy email"}
        </button>
      </div>
      <div className="rounded-3xl border border-[var(--fg)] bg-[var(--bg)] p-7">
        <h2 className="text-2xl font-bold">WhatsApp</h2>
        <p className="mt-2 text-xl">+255 734 705 036</p>
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className={`${outline} mt-5 inline-block`}>Message on WhatsApp</a>
      </div>
    </div>
  );
};

const field = "mt-2 w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 focus:border-[var(--fg)]";

export const MessageForm = () => {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const subject = `${data.get("kind")} for ${data.get("name")}`;
    const body = `Hi, I'm ${data.get("name")}.\n\n${data.get("idea")}`;
    if (via === "whatsapp") {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };
  return (
    <section className={`${wrap} grid gap-12 py-24 lg:grid-cols-2`}>
      <Reveal>
        <h2 className={title}>Tell me about your project</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--muted)]">
          Fill this in and choose how to send it. It opens a ready-written message in your email app or WhatsApp, and you press send there.
        </p>
      </Reveal>
      <form onSubmit={send} className="space-y-5">
        <label className="block font-medium">Your name<input name="name" required className={field} /></label>
        <label className="block font-medium">What do you need?
          <select name="kind" className={`${field} bg-[var(--bg)]`}>
            <option>A website</option>
            <option>A web application</option>
            <option>A mobile app</option>
            <option>A design</option>
            <option>Computer repair</option>
          </select>
        </label>
        <label className="block font-medium">Your idea<textarea name="idea" required rows={5} className={field} /></label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" value="email" className={solid}>Send by email</button>
          <button type="submit" value="whatsapp" className={outline}>Send on WhatsApp</button>
        </div>
      </form>
    </section>
  );
};

const next = [
  ["Tell me about it", "Share your idea, who it's for and what you want it to do."],
  ["We plan together", "We agree on the goals, features and content before any building starts."],
  ["You follow along", "I keep you updated from the first sketches to the finished product."],
];

export const NextSteps = () => (
  <section className="border-y border-[var(--line)] py-24">
    <div className={wrap}>
      <Reveal><h2 className={title}>What happens next</h2></Reveal>
      <ol className="mt-12 grid gap-10 md:grid-cols-3">
        {next.map(([name, text], i) => (
          <li key={name} className="border-t-4 border-[var(--fg)] pt-5">
            <h3 className="text-xl font-bold">{i + 1}. {name}</h3>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
