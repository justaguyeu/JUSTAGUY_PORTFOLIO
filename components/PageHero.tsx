"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

import Nav from "./Nav";

export default function PageHero({ lines, intro, children }: { lines: string[]; intro: string[]; children: ReactNode }) {
  return (
    <header className="relative">
      <div aria-hidden className="absolute right-0 top-0 h-full w-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-60 lg:w-1/2" />
      <Nav />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:min-h-[75svh] lg:grid-cols-2">
        <div className="min-w-0">
          <h1 aria-label={lines.join(" ")} className="text-[clamp(3.25rem,9vw,7rem)] font-bold leading-[0.9] tracking-tighter">
            {lines.map((line, i) => (
              <span key={line} aria-hidden className="block overflow-hidden pb-[0.12em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15 + i * 0.2, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <span className={i === lines.length - 1 ? "grad-text" : undefined}>{line}</span>
                </motion.span>
              </span>
            ))}
          </h1>
          {intro.map((text) => (
            <p key={text} className="mt-5 max-w-md text-lg leading-relaxed">{text}</p>
          ))}
        </div>
        <motion.div className="min-w-0" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}>
          {children}
        </motion.div>
      </div>
    </header>
  );
}
