"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, motion, useInView } from "framer-motion";

import { projects, testimonials, workExperience } from "@/data";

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

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref}>{n}</span>;
}

const stats: [number, string, string][] = [
  [projects.length, "Live projects", "Websites and platforms you can open and use today."],
  [testimonials.length, "Client reviews", "Words from the people I have built for."],
  [10, "Tools and technologies", "From React and Django to Figma and Adobe."],
];

export const Achievements = () => (
  <section className="border-y border-[var(--line)] py-24">
    <div className={wrap}>
      <Reveal>
        <h2 className={title}>In numbers</h2>
        <p className={lead}>A quick look at the work so far.</p>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {stats.map(([n, label, text], i) => (
          <Reveal key={label} delay={i * 0.1} className="rounded-2xl border border-[var(--line)] p-7">
            <p className="text-6xl font-bold tracking-tighter sm:text-7xl" style={{ color: "var(--accent)" }}>
              <Count to={n} />
            </p>
            <h3 className="mt-4 text-xl font-bold">{label}</h3>
            <p className="mt-2 text-[var(--muted)]">{text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
