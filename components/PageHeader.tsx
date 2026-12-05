export default function PageHeader({ title, intro }: { title: string; intro: string[] }) {
  return (
    <header className="mx-auto max-w-6xl px-5 pb-4 pt-12 sm:px-8 sm:pt-20">
      <h1 className="text-6xl font-bold leading-none tracking-tighter sm:text-8xl">{title}</h1>
      {intro.map((text) => (
        <p key={text} className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{text}</p>
      ))}
    </header>
  );
}
