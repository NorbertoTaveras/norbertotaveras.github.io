import type { Project } from '../types/content';

const initials = (title: string) =>
  title
    .split(/\s|-|_/)
    .filter(Boolean)
    .slice(0, 3)
    .map((word) => word[0])
    .join('');

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div
      aria-label={project.visualLabel}
      className={`project-visual relative isolate overflow-hidden rounded-xl border border-border bg-black ${
        compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
      }`}
      role="img"
    >
      <div aria-hidden="true" className="absolute inset-x-6 top-5 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.16em] text-neutral-600">
        <span>{project.category.replace('-', ' ')}</span>
        <span>{project.version ?? 'Build 01'}</span>
      </div>
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <span className="font-mono text-5xl font-medium tracking-[-0.08em] text-neutral-800 sm:text-6xl">
          {initials(project.title)}
        </span>
      </div>
      <div aria-hidden="true" className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4">
        <span className="max-w-[70%] font-mono text-[0.62rem] uppercase tracking-[0.12em] text-neutral-500">
          {project.visualLabel}
        </span>
        <span className="size-2 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.7)]" />
      </div>
    </div>
  );
}
