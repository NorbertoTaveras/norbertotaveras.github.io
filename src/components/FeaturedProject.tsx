import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Project } from '../types/content';
import { SkillChip } from './SkillChip';

interface FeaturedProjectProps {
  project: Project;
  reverse?: boolean;
  compact?: boolean;
}

function ProjectArtwork({ project }: { project: Project }) {
  if (!project.artwork) {
    return <div className="absolute inset-0 flex items-center justify-center font-mono text-sm text-muted-foreground">{project.visualLabel}</div>;
  }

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

  return (
    <div className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${accent} to-transparent`}>
      <div aria-hidden="true" className="absolute -left-16 -top-16 size-52 rounded-full border border-white/[0.08]" />
      <div aria-hidden="true" className="absolute -bottom-24 -right-16 size-64 rounded-full border border-white/[0.08]" />
      <img
        alt={project.artwork.alt}
        className="absolute left-1/2 top-10 h-[115%] w-auto -translate-x-1/2 rotate-[3deg] rounded-[1.7rem] border border-white/15 object-cover object-top shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.025]"
        decoding="async"
        height={project.artwork.height ?? 2992}
        loading="lazy"
        src={project.artwork.screen}
        width={project.artwork.width ?? 1344}
      />
      <img
        alt=""
        aria-hidden="true"
        className="absolute bottom-5 right-5 size-16 rounded-2xl border border-white/15 shadow-xl sm:size-20"
        decoding="async"
        height="240"
        loading="lazy"
        src={project.artwork.icon}
        width="240"
      />
    </div>
  );
}

export function FeaturedProject({ project, reverse = false, compact = false }: FeaturedProjectProps) {
  const location = useLocation();
  const detailState = { from: location.pathname };

  if (compact) {
    const description = project.homeDescription ?? project.description;
    const technologies = project.homeTechnologies ?? project.technologies.slice(0, 3);
    return (
      <div className="group block rounded-2xl border border-white/[0.08] bg-white/[0.02] p-2 transition-all hover:-translate-y-1 hover:border-primary/30">
        <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.04] bg-white/[0.02]">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <ProjectArtwork project={project} />
        </div>
        <div className="px-4 pb-4">
          <h3 className="mb-2 text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">{project.title}</h3>
          <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {technologies.map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
          </div>
          <div className="flex items-center justify-between gap-4">
            <Link className="inline-flex items-center text-sm font-semibold text-foreground transition-colors group-hover:text-primary" state={detailState} to={`/work/${project.slug}`}>
              View Case Study <ArrowRight aria-hidden="true" className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {project.storeUrl ? (
              <a
                aria-label={`View ${project.title} on Google Play`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                href={project.storeUrl}
                rel="noreferrer"
                target="_blank"
              >
                Google Play <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link className="group grid gap-0 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:border-primary/30 md:grid-cols-2" state={detailState} to={`/work/${project.slug}`}>
      <div className={`relative aspect-[4/3] overflow-hidden border-b border-white/[0.08] bg-white/[0.02] md:aspect-auto md:border-b-0 md:border-r ${reverse ? 'md:order-last' : ''}`}>
        <div className={`absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${reverse ? 'bg-gradient-to-bl' : ''}`} />
        <ProjectArtwork project={project} />
      </div>
      <div className="flex flex-col justify-center p-8 md:p-12">
        {project.period ? <div className="mb-4 font-mono text-sm text-primary">{project.period}</div> : null}
        <h2 className="mb-4 text-3xl font-bold tracking-tight transition-colors group-hover:text-primary">{project.title}</h2>
        <p className="mb-8 leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mb-8 flex flex-wrap gap-2">
          {project.technologies.map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
        </div>
        <div className="mt-auto inline-flex items-center text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
          Read Case Study <ArrowRight aria-hidden="true" className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
