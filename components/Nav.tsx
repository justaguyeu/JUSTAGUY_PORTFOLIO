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
    <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-6 sm:px-8">
      <Link href="/" className="text-lg font-bold">JustAGuy</Link>
      <div className="flex items-center gap-2 text-sm font-medium sm:gap-6 sm:text-base">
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
