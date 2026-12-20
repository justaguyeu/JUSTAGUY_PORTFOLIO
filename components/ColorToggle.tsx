"use client";

import { useEffect, useState } from "react";
import { FaPalette } from "react-icons/fa6";

// Turns the white and emerald green look on or off. It works on top of light and dark mode.
export default function ColorToggle() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(document.documentElement.classList.contains("color")), []);

  const toggle = () => {
    const next = !on;
    document.documentElement.classList.toggle("color", next);
    try {
      localStorage.setItem("color-mode", next ? "on" : "off");
    } catch {}
    setOn(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn colour mode off" : "Turn colour mode on"}
      className={`grid h-7 w-7 min-[360px]:h-8 min-[360px]:w-8 place-items-center rounded-full border border-current transition-transform hover:rotate-12 sm:h-10 sm:w-10 ${on ? "bg-[var(--accent)] text-white" : ""}`}
    >
      <FaPalette />
    </button>
  );
}
