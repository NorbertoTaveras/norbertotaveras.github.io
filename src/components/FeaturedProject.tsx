import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types/content';
import { SkillChip } from './SkillChip';

interface FeaturedProjectProps {
  project: Project;
  reverse?: boolean;
  compact?: boolean;
}

export function FeaturedProject({ project, reverse = false, compact = false }: FeaturedProjectProps) {
  if (compact) {
    return (
      <Link className="group block rounded-2xl border border-white/[0.08] bg-white/[0.02] p-2 transition-all hover:-translate-y-1 hover:border-primary/30" to={`/work/${project.slug}`}>
        <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.04] bg-white/[0.02]">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-0 flex items-center justify-center font-mono text-muted-foreground">{project.visualLabel}</div>
        </div>
        <div className="px-4 pb-4">
          <h3 className="mb-2 text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">{project.title}</h3>
          <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{project.detail.kind === 'summary' ? project.detail.overview : project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link className="group grid gap-0 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:border-primary/30 md:grid-cols-2" to={`/work/${project.slug}`}>
      <div className={`relative aspect-[4/3] overflow-hidden border-b border-white/[0.08] bg-white/[0.02] md:aspect-auto md:border-b-0 md:border-r ${reverse ? 'md:order-last' : ''}`}>
        <div className={`absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${reverse ? 'bg-gradient-to-bl' : ''}`} />
        <div className="absolute inset-0 flex items-center justify-center font-mono text-muted-foreground">{project.visualLabel}</div>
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
