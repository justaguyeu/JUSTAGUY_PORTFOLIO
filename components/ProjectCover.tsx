type Project = { title: string; tag: string; domain: string; logo?: string };

// Just the project's logo, no box. Black in light mode, white in dark mode, full colour in colour mode.
export default function ProjectCover({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  const name = project.title.trim();
  const small = size === "sm";
  return (
    <div className={`flex items-center justify-center ${small ? "h-14 p-1" : "aspect-[4/3] p-4 sm:p-8"}`}>
      {project.logo ? (
        <img
          src={project.logo}
          alt={`${name} logo`}
          loading="lazy"
          className={`w-auto max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-105 logo-mono ${small ? "max-h-12" : "max-h-28 sm:max-h-36"}`}
        />
      ) : (
        <span className={`text-center font-bold leading-[0.95] tracking-tighter ${small ? "text-xl" : "text-4xl sm:text-5xl"}`}>{name}</span>
      )}
    </div>
  );
}
