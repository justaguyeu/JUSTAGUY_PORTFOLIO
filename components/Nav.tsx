"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import ThemeToggle from "./ThemeToggle";

const links = [
  ["/work", "Work"],
  ["/about", "About"],
  ["/pricing", "Pricing"],
  ["/contact", "Contact"],
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-6 sm:px-8">
      <Link href="/" aria-label="JustAGuy, home" className="shrink-0">
        <img src="/logo.svg" alt="" width={67} height={32} className="h-6 w-auto sm:h-8 dark:invert" />
      </Link>
      <div className="flex items-center gap-1.5 text-[13px] font-medium sm:gap-6 sm:text-base">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className="underline-offset-8 hover:underline aria-[current=page]:underline"
          >
            {label}
          </Link>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}
