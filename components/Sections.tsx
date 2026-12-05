import { useState } from "react";

import { companies, projects, socialMedia, testimonials, workExperience } from "@/data";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const title = "text-4xl sm:text-6xl font-bold tracking-tight leading-none";
const button =
  "inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition-colors";
const EMAIL = "justaguyeu@gmail.com";

export const Work = () => (
  <section id="work" className={`${wrap} py-24`}>
    <h2 className={title}>Selected work</h2>
    <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
      {projects.map((p) => (
        <a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer" className="group block">
          <div className="flex aspect-[4/3] items-end justify-center overflow-hidden rounded-2xl bg-[var(--cobalt)] px-6 pt-6 transition-colors group-hover:bg-[var(--sun)]">
            <img src={p.img} alt={`${p.title.trim()} website`} loading="lazy" className="w-full" />
          </div>
          <h3 className="mt-5 text-2xl font-bold underline-offset-4 group-hover:underline">{p.title}</h3>
          <p className="mt-2 max-w-md text-[var(--ink)]/70">{p.des}</p>
        </a>
      ))}
    </div>
  </section>
);

export const About = () => (
  <section id="about" className="bg-white py-24">
    <div className={`${wrap} grid gap-12 lg:grid-cols-[2fr_3fr]`}>
      <div>
        <h2 className={title}>What I do</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed">
          I&apos;m Always, a designer and frontend developer based in Tanzania. I design clear
          interfaces and build responsive websites and apps that turn ideas into working products.
        </p>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          I&apos;m flexible across time zones. If you&apos;re a backend developer, let&apos;s work together.
        </p>
      </div>
      <ul className="divide-y divide-[var(--ink)]/15 border-y border-[var(--ink)]/15">
        {workExperience.map((w) => (
          <li key={w.id} className="py-6">
            <h3 className="text-2xl font-bold">{w.title}</h3>
            <p className="mt-2 text-[var(--ink)]/70">{w.desc}</p>
          </li>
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
    <h2 className={title}>How we&apos;ll work</h2>
    <ol className="mt-12 grid gap-10 md:grid-cols-3">
      {steps.map(([name, text], i) => (
        <li key={name} className="border-t-4 border-[var(--cobalt)] pt-5">
          <h3 className="text-2xl font-bold">
            {i + 1}. {name}
          </h3>
          <p className="mt-3 leading-relaxed text-[var(--ink)]/70">{text}</p>
        </li>
      ))}
    </ol>
  </section>
);

export const Testimonials = () => (
  <section className="bg-[var(--sun)] py-24">
    <div className={wrap}>
      <h2 className={title}>What clients say</h2>
      <div className="mt-12 gap-6 md:columns-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="mb-6 break-inside-avoid rounded-2xl bg-white p-7">
            <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
            <figcaption className="mt-5">
              <span className="block font-bold">{t.name}</span>
              <span className="text-sm text-[var(--ink)]/70">{t.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-8">
        {companies.map((c) => (
          <div key={c.id} className="flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3">
            <img src={c.img} alt="" className="h-6" />
            <img src={c.nameImg} alt={c.name} className="h-5" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Contact = () => {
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
    <footer id="contact" className="bg-[var(--ink)] py-24 text-white">
      <div className={wrap}>
        <h2 className={`${title} max-w-3xl`}>Have an idea? Let&apos;s build it.</h2>
        <a href={`mailto:${EMAIL}`} className="mt-10 block break-all text-2xl font-medium underline underline-offset-8 sm:text-4xl">
          {EMAIL}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <button onClick={copy} className={`${button} bg-[var(--sun)] text-[var(--ink)] hover:bg-white`}>
            {copied ? "Email copied" : "Copy email"}
          </button>
          <a href="https://wa.me/255734705036" target="_blank" rel="noopener noreferrer" className={`${button} border border-white/40 hover:bg-white hover:text-[var(--ink)]`}>
            Message on WhatsApp
          </a>
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-8">
          <p className="text-white/70">© 2026 JustAGuy</p>
          <div className="flex gap-3">
            {socialMedia.map((s) => (
              <a key={s.id} href={s.link} target="_blank" rel="noopener noreferrer" aria-label={s.link.includes("github") ? "GitHub" : "Instagram"} className="grid h-11 w-11 place-items-center rounded-full border border-white/30 hover:bg-white/10">
                <img src={s.img} alt="" width={20} height={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
