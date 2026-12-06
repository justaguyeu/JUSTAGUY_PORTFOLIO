type Project = { title: string; tag: string; domain: string; logo?: string };

/**
 * Project card cover. Shows the client's logo in plain black (light mode) or white (dark mode).
 * Logos should be PNG or SVG files with a transparent background. Until a logo is added,
 * the project name is shown in text instead.
 */
export default function ProjectCover({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  const name = project.title.trim();
  const small = size === "sm";
  return (
    <div className={`flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)] transition-colors duration-300 group-hover:border-[var(--fg)] ${small ? "p-4" : "p-6 sm:p-8"}`}>
      <span className={`text-[var(--muted)] ${small ? "text-xs" : "text-sm"}`}>{project.tag}</span>
      <div className="flex flex-1 items-center justify-center py-3">
        {project.logo ? (
          <img
            src={project.logo}
            alt={`${name} logo`}
            loading="lazy"
            className={`w-auto max-w-[75%] object-contain brightness-0 transition-transform duration-500 group-hover:scale-105 dark:invert ${small ? "max-h-10" : "max-h-24 sm:max-h-28"}`}
          />
        ) : (
          <span className={`text-center font-bold leading-[0.95] tracking-tighter ${small ? "text-xl" : "text-4xl sm:text-5xl"}`}>{name}</span>
        )}
      </div>
      <span className={`flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3 text-[var(--muted)] ${small ? "text-xs" : "text-sm"}`}>
        <span className="truncate">{project.domain}</span>
        <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
      </span>
    </div>
  );
}
