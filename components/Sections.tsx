"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { motion, useScroll } from "framer-motion";

import ProjectCover from "./ProjectCover";
import { companies, projects, socialMedia, testimonials, workExperience } from "@/data";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const title = "text-4xl sm:text-6xl font-bold tracking-tight leading-none";
const button =
  "inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition-colors";
const EMAIL = "justaguyeu@gmail.com";
const lead = "mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]";

const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 48 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const stack = ["React", "Next.js", "TypeScript", "JavaScript", "Django", "Node.js", "PostgreSQL", "MySQL", "Figma", "Adobe Creative Suite"];

export const Skills = () => {
  const { scrollYProgress } = useScroll();
  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-[var(--accent)]" style={{ scaleX: scrollYProgress }} />
      {/* Left-edge rail: the tools I use, falling from top to bottom while you scroll */}
      <aside aria-label="Tools I use" className="tool-rail fixed bottom-0 left-0 top-[72px] z-30 overflow-hidden bg-[var(--fg)] text-[var(--bg)] sm:top-20">
        <div className="tool-rail-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex flex-col items-center">
              {stack.map((s) => (
                <li key={s} className="tool-rail-item py-5 text-lg font-bold sm:text-2xl">{s}</li>
              ))}
            </ul>
          ))}
        </div>
      </aside>
    </>
  );
};

const faqs = [
  ["What can you help me with?", "Website and app interfaces, UI/UX design in Figma, Illustrator or Adobe XD, graphic design, and computer maintenance and repair."],
  ["Do you work with clients in other countries?", "Yes, I'm flexible with time zones. Send me an email or a WhatsApp message and we'll find a time that works."],
  ["What should I send you to get started?", "A few lines about your idea, who it's for and what you want it to do. Examples of sites you like help too."],
  ["Will I see progress while you build?", "Yes. I keep you updated at every step, from the first sketches to the finished code."],
];

export const Faq = () => (
  <section className={`${wrap} py-24`}>
    <Reveal>
      <h2 className={title}>Good to know</h2>
    </Reveal>
    <div className="mt-12 border-t border-[var(--line)]">
      {faqs.map(([q, a]) => (
        <details key={q} className="group border-b border-[var(--line)] py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold sm:text-2xl">
            {q}
            <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">{a}</p>
        </details>
      ))}
    </div>
  </section>
);

export const Work = ({ limit }: { limit?: number }) => (
  <section className={`${wrap} ${limit ? "py-24" : "pb-24"}`}>
    {limit && (
      <Reveal>
        <h2 className={title}>Sample work</h2>
        <p className={lead}>Real websites and platforms I have built, all live right now. Open any project to see it for yourself.</p>
      </Reveal>
    )}
    {limit ? (
      <>
        {/* Home page: all client logos drifting left to right in a wave */}
        <div className="logo-wave mt-14 overflow-hidden py-10" aria-label="Logos of the projects I have built">
          <div className="logo-wave-track">
            {[...projects, ...projects].map((p, i) => (
              <a
                key={`${p.id}-${i}`}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={i >= projects.length ? true : undefined}
                tabIndex={i >= projects.length ? -1 : undefined}
                className="wave-item group mx-8 flex h-20 shrink-0 items-center sm:mx-14 sm:h-28"
                style={{ ["--i" as string]: i }}
              >
                {p.logo ? (
                  <img src={p.logo} alt={`${p.title.trim()} logo`} loading="lazy" className="logo-mono h-14 w-auto max-w-none object-contain transition-transform duration-300 group-hover:scale-110 sm:h-20" />
                ) : (
                  <span className="text-2xl font-bold">{p.title.trim()}</span>
                )}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-6 text-center">
          <Link href="/work" className={`${button} border border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]`}>
            Have a look
          </Link>
        </div>
      </>
    ) : (
      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.15}>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="group block">
              <ProjectCover project={p} />
              <h3 className="mt-5 text-2xl font-bold underline-offset-4 group-hover:underline">{p.title.trim()}</h3>
              <p className="mt-2 max-w-md text-[var(--muted)]">{p.des}</p>
            </a>
          </Reveal>
        ))}
      </div>
    )}
  </section>
);

export const About = () => (
  <section id="about" className="border-y border-[var(--line)] py-24">
    <div className={`${wrap} grid gap-12 lg:grid-cols-[2fr_3fr]`}>
      <Reveal>
        <h2 className={title}>What I do</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed">
          I&apos;m flexible across time zones. If you&apos;re a backend developer, let&apos;s work together.
        </p>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          I care about clean, readable code, good performance and design that serves a clear purpose.
          Simple code, thoughtful design, real-world impact.
        </p>
      </Reveal>
      <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {workExperience.map((w) => (
          <motion.li key={w.id} className="py-6" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h3 className="text-2xl font-bold">{w.title}</h3>
            <p className="mt-2 text-[var(--muted)]">{w.desc}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

const steps = [
  ["Plan", "We map out your website's goals, audience and key features, including structure, navigation and content."],
  ["Build", "Once we agree on the plan, I cue my lofi playlist and start coding, keeping you updated at every step."],
  ["Launch", "I turn the approved design into working code and build your website from the ground up."],
];

export const Process = () => (
  <section className={`${wrap} py-24`}>
    <Reveal>
      <h2 className={title}>How we&apos;ll work</h2>
      <p className={lead}>Three steps, with you involved in each one, so there are no surprises at the end.</p>
    </Reveal>
    <ol className="mt-12 grid gap-10 md:grid-cols-3">
      {steps.map(([name, text], i) => (
        <motion.li key={name} className="border-t-4 border-[var(--fg)] pt-5" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.2 }}>
          <h3 className="text-2xl font-bold">
            {i + 1}. {name}
          </h3>
          <p className="mt-3 leading-relaxed text-[var(--muted)]">{text}</p>
        </motion.li>
      ))}
    </ol>
  </section>
);

export const Testimonials = () => (
  <section className="border-y border-[var(--line)] py-24">
    <div className={wrap}>
      <Reveal>
        <h2 className={title}>What clients say</h2>
      </Reveal>
      <div className="mt-12 gap-6 md:columns-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="mb-6 break-inside-avoid rounded-2xl border border-[var(--line)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--fg)]">
            <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
            <figcaption className="mt-5">
              <span className="block font-bold">{t.name}</span>
              <span className="text-sm text-[var(--muted)]">{t.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-8">
        {companies.map((c) => (
          <div key={c.id} className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-black px-5 py-3 grayscale">
            <img src={c.img} alt="" className="h-6" />
            <img src={c.nameImg} alt={c.name} className="h-5" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Footer = ({ cta = true }: { cta?: boolean }) => (
  <footer className="border-t border-[var(--line)] py-16">
    <div className={wrap}>
      {cta && (
        <div className="mb-16">
          <h2 className={`${title} max-w-3xl`}>Have an idea? <span className="grad-text">Let&apos;s build it.</span></h2>
          <Link href="/contact" className={`${button} mt-8 bg-[var(--fg)] text-[var(--bg)] hover:opacity-80`}>
            Get in touch
          </Link>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <p className="text-[var(--muted)]">© 2026 JustAGuy</p>
        <div className="flex gap-3">
          {socialMedia.map((s) => (
            <a key={s.id} href={s.link} target="_blank" rel="noopener noreferrer" aria-label={s.link.includes("github") ? "GitHub" : "Instagram"} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] hover:border-[var(--fg)]">
              <img src={s.img} alt="" width={20} height={20} className="brightness-0 dark:invert" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);
