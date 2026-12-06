"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { workExperience } from "@/data";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const title = "text-4xl sm:text-6xl font-bold tracking-tight leading-none";
const lead = "mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]";
const solid = "rounded-full bg-[var(--fg)] px-6 py-3 font-medium text-[var(--bg)] transition-transform hover:scale-105";
const outline = "rounded-full border border-[var(--fg)] px-6 py-3 font-medium transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]";

const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export const AboutPreview = () => (
  <section className={`${wrap} py-24`}>
    <div className="grid items-center gap-12 lg:grid-cols-[2fr_3fr]">
      <Reveal>
        <img
          src="/portrait.jpg"
          alt="Portrait of Always"
          width={900}
          height={1124}
          loading="lazy"
          className="mx-auto w-full max-w-xs rounded-3xl border border-[var(--line)]"
        />
      </Reveal>
      <Reveal delay={0.1} className="min-w-0">
        <h2 className={title}>About me</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          I&apos;m Always, also known as JustAGuy. I&apos;m a designer and developer in Tanzania who enjoys turning ideas into reliable software.
        </p>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          I work across frontend, backend and design, so I think about how something looks, how it feels to use and how it holds up behind the scenes.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/about" className={solid}>More about me</Link>
          <Link href="/contact" className={outline}>Say hello</Link>
        </div>
      </Reveal>
    </div>
  </section>
);

export const CareerJourney = () => (
  <section className={`${wrap} py-24`}>
    <Reveal>
      <h2 className={title}>Work experience</h2>
      <p className={lead}>The roles I have worked in, from building interfaces to fixing computers.</p>
    </Reveal>
    <ol className="relative mt-12 ml-3 border-l-2 border-[var(--line)] pl-8 sm:ml-4 sm:pl-12">
      {workExperience.map((w, i) => (
        <motion.li
          key={w.id}
          className="relative pb-12 last:pb-0"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
        >
          <span aria-hidden className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] sm:-left-[57px]" />
          <h3 className="text-2xl font-bold">{w.title}</h3>
          <p className="mt-2 max-w-xl text-[var(--muted)]">{w.desc}</p>
        </motion.li>
      ))}
    </ol>
  </section>
);
