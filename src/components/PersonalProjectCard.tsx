import { ExternalLink } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Project } from '../types/content';
import { SkillChip } from './SkillChip';

export function PersonalProjectCard({ project }: { project: Project }) {
  const location = useLocation();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:border-primary/40">
      <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-white/[0.08] bg-white/[0.02]">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="z-10 font-mono text-sm text-muted-foreground">{project.visualLabel}</span>
      </div>
      <div className="flex flex-grow flex-col p-6">
        <h3 className="mb-3 text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">{project.title}</h3>
        <p className="mb-8 flex-grow text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
          </div>
          <Link className="flex shrink-0 items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary group-hover:text-foreground" state={{ from: location.pathname }} to={`/work/${project.slug}`}>
            View Project <ExternalLink aria-hidden="true" className="ml-1.5 size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
