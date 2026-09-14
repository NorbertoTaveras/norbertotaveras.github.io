import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Project } from '../types/content';
import { SkillChip } from './SkillChip';

export function ProjectCard({ project, catalog = false }: { project: Project; catalog?: boolean }) {
  const location = useLocation();
  const description = catalog ? project.catalogDescription ?? project.description : project.description;
  const technologies = catalog ? project.catalogTechnologies ?? project.technologies : project.technologies;
  const visualLabel = catalog ? project.catalogVisualLabel ?? project.visualLabel : project.visualLabel;
  const artworkAccent = project.artwork
    ? {
        cyan: 'from-cyan-400/20',
        orange: 'from-orange-500/20',
        pink: 'from-pink-400/25',
        blue: 'from-blue-500/25',
        gold: 'from-amber-400/25',
        green: 'from-emerald-400/25',
        purple: 'from-violet-500/25',
        red: 'from-red-500/25',
      }[project.artwork.accent]
    : '';

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:bg-white/[0.04]">
      <div className={`relative flex items-center justify-center overflow-hidden border-b border-white/[0.08] bg-white/[0.03] ${catalog ? 'h-40' : 'h-32'}`}>
        {project.artwork ? (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${artworkAccent} via-white/[0.02] to-transparent`} />
            <img
              alt={project.artwork.alt}
              className="absolute left-1/2 top-2 h-[112%] w-auto -translate-x-1/2 rounded-[1rem] border border-white/15 object-cover object-top shadow-2xl transition-transform duration-500 group-hover:scale-[1.025]"
              decoding="async"
              height={project.artwork.height ?? 296}
              loading="lazy"
              src={project.artwork.screen}
              width={project.artwork.width ?? 166}
            />
            <img
              alt=""
              aria-hidden="true"
              className="absolute bottom-3 right-3 size-10 rounded-lg border border-white/15 shadow-xl"
              decoding="async"
              height="240"
              loading="lazy"
              src={project.artwork.icon}
              width="240"
            />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="z-10 font-mono text-xs text-muted-foreground">{visualLabel}</span>
          </>
        )}
      </div>
      <div className="flex flex-grow flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-primary">{project.type}</div>
          {project.version ? <span className="font-mono text-[10px] text-muted-foreground">{project.version}</span> : null}
        </div>
        <h3 className="mb-1 text-lg font-semibold tracking-tight">{project.title}</h3>
        {project.role ? <div className="mb-4 text-sm text-muted-foreground">{project.role}</div> : null}
        <p className="mb-6 flex-grow text-sm leading-relaxed text-muted-foreground">{description}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <SkillChip key={technology}>{technology}</SkillChip>
          ))}
        </div>
        <div className={catalog || project.storeUrl ? 'flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4' : ''}>
          <Link className="flex shrink-0 items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary group-hover:text-foreground" state={{ from: location.pathname }} to={`/work/${project.slug}`}>
            {catalog && project.detail.kind === 'case-study' ? 'View Case Study' : 'View Project'}
            <ArrowRight aria-hidden="true" className="ml-1.5 size-3.5" />
          </Link>
          {project.storeUrl ? (
            <a
              aria-label={`View ${project.title} on Google Play`}
              className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              href={project.storeUrl}
              rel="noreferrer"
              target="_blank"
            >
              Google Play <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
