import type { Project } from '../types/content';

const initials = (title: string) =>
  title
    .split(/\s|-|_/)
    .filter(Boolean)
    .slice(0, 3)
    .map((word) => word[0])
    .join('');

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  if (project.artwork) {
    const accent = {
      cyan: 'from-cyan-400/20 via-cyan-400/[0.04]',
      orange: 'from-orange-500/20 via-orange-500/[0.04]',
      pink: 'from-pink-400/20 via-pink-400/[0.04]',
      blue: 'from-blue-500/20 via-blue-500/[0.04]',
      gold: 'from-amber-400/20 via-amber-400/[0.04]',
      green: 'from-emerald-400/20 via-emerald-400/[0.04]',
      purple: 'from-violet-500/20 via-violet-500/[0.04]',
      red: 'from-red-500/20 via-red-500/[0.04]',
    }[project.artwork.accent];

    const screenClassName =
      project.artwork.detailFit === 'contain'
        ? 'absolute left-1/2 top-1/2 h-[86%] w-auto -translate-x-1/2 -translate-y-1/2 rounded-[1.35rem] border border-white/15 object-contain shadow-2xl'
        : 'absolute left-1/2 top-8 h-[125%] w-auto -translate-x-1/2 rotate-[3deg] rounded-[1.7rem] border border-white/15 object-cover object-top shadow-2xl';

    return (
      <div className={`relative isolate overflow-hidden rounded-xl border border-border bg-gradient-to-br ${accent} to-black ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}>
        <div aria-hidden="true" className="absolute -left-16 -top-20 size-64 rounded-full border border-white/[0.06]" />
        <div aria-hidden="true" className="absolute -bottom-24 right-10 size-72 rounded-full border border-white/[0.06]" />
        <img
          alt={project.artwork.alt}
          className={screenClassName}
          decoding="async"
          height={project.artwork.height ?? (project.artwork.detailFit === 'contain' ? 296 : 2992)}
          src={project.artwork.screen}
          width={project.artwork.width ?? (project.artwork.detailFit === 'contain' ? 166 : 1344)}
        />
        <img
          alt=""
          aria-hidden="true"
          className="absolute bottom-5 right-5 size-16 rounded-2xl border border-white/15 shadow-xl sm:size-20"
          decoding="async"
          height="240"
          src={project.artwork.icon}
          width="240"
        />
      </div>
    );
  }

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
