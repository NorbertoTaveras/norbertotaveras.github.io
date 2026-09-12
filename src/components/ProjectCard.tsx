import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types/content';
import { SkillChip } from './SkillChip';

export function ProjectCard({ project, catalog = false }: { project: Project; catalog?: boolean }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:bg-white/[0.04]">
      <div className={`relative flex items-center justify-center border-b border-white/[0.08] bg-white/[0.03] ${catalog ? 'h-40' : 'h-32'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="z-10 font-mono text-xs text-muted-foreground">{project.visualLabel}</span>
      </div>
      <div className="flex flex-grow flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-primary">{project.type}</div>
          {project.version ? <span className="font-mono text-[10px] text-muted-foreground">{project.version}</span> : null}
        </div>
        <h3 className="mb-1 text-lg font-semibold tracking-tight">{project.title}</h3>
        {project.role ? <div className="mb-4 text-sm text-muted-foreground">{project.role}</div> : null}
        <p className="mb-6 flex-grow text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        {catalog && project.impact ? (
          <div className="mb-6 rounded-lg border border-primary/10 bg-primary/5 p-3">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-primary">Impact</div>
            <div className="text-sm font-medium text-primary/90">{project.impact}</div>
          </div>
        ) : null}
        {(project.stars || project.forks) && (
          <div className="mb-5 flex gap-4 text-xs text-muted-foreground">
            {project.stars ? (
              <span className="flex items-center gap-1.5"><Star aria-hidden="true" className="size-3.5" />{project.stars}</span>
            ) : null}
            {project.forks ? (
              <span className="flex items-center gap-1.5"><GitFork aria-hidden="true" className="size-3.5" />{project.forks}</span>
            ) : null}
          </div>
        )}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <SkillChip key={technology}>{technology}</SkillChip>
          ))}
        </div>
        <Link className="mt-auto flex shrink-0 items-center gap-1.5 border-t border-white/[0.08] pt-4 text-sm font-medium text-muted-foreground transition-colors hover:text-primary group-hover:text-foreground" to={`/work/${project.slug}`}>
          {project.detail.kind === 'case-study' ? 'View Case Study' : 'View Project'}
          <ArrowUpRight aria-hidden="true" className="ml-1.5 size-3.5" />
        </Link>
      </div>
    </article>
  );
}
