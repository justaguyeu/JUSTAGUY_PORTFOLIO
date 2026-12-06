type Project = { title: string; tag: string; domain: string; img?: string };

/** Shows a screenshot when the project has one, otherwise a bold typographic cover. */
export default function ProjectCover({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  const name = project.title.trim();
  if (project.img) {
    return (
      <div className="flex aspect-[4/3] items-end justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--fg)] px-4 pt-4">
        <img src={project.img} alt={`${name} website`} loading="lazy" className="w-full grayscale transition duration-500 group-hover:scale-105" />
      </div>
    );
  }
  const small = size === "sm";
  return (
    <div className={`flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl bg-[var(--fg)] text-[var(--bg)] ${small ? "p-4" : "p-6 sm:p-8"}`}>
      <span className={`opacity-70 ${small ? "text-xs" : "text-sm"}`}>{project.tag}</span>
      <span className={`font-bold leading-[0.95] tracking-tighter transition-transform duration-500 group-hover:translate-x-2 ${small ? "text-xl" : "text-4xl sm:text-5xl"}`}>{name}</span>
      <span className={`flex items-center justify-between gap-2 border-t border-current/30 pt-3 ${small ? "text-xs" : "text-sm"}`}>
        <span className="truncate">{project.domain}</span>
        <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
      </span>
    </div>
  );
}
