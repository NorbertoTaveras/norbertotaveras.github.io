export function PageHeader({ title, description, className = 'mb-8 max-w-2xl' }: { title: string; description: string; className?: string }) {
  return (
    <div className={className}>
      <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
      <p className="text-xl leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
