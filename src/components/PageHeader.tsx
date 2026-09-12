export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
      <p className="text-xl leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
