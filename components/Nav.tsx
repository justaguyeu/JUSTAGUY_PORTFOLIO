"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import ThemeToggle from "./ThemeToggle";
import ColorToggle from "./ColorToggle";

const links = [
  ["/work", "Work"],
  ["/about", "About"],
  ["/pricing", "Pricing"],
  ["/contact", "Contact"],
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-6 min-[360px]:px-4 sm:px-8">
      <Link href="/" aria-label="JustAGuy, home" className="shrink-0">
        <img src="/logo.svg" alt="" width={67} height={32} className="h-5 w-auto min-[360px]:h-6 sm:h-8 dark:invert" />
      </Link>
      <div className="flex items-center gap-1 text-[12px] font-medium min-[360px]:gap-1.5 min-[360px]:text-[13px] sm:gap-6 sm:text-base">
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
        <ColorToggle />
        <ThemeToggle />
      </div>
    </nav>
  );
}
