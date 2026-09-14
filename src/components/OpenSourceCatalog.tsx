import { CodeXml, ExternalLink, GitBranch, Star } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useGitHubRepository } from '../hooks/useGitHubRepository';
import type { Project } from '../types/content';
import { SkillChip } from './SkillChip';

function RepositoryStats({ project }: { project: Project }) {
  return (
    <div className="flex gap-4 font-mono text-sm text-muted-foreground">
      <span aria-label={`${project.title} stars`} className="flex items-center gap-1.5"><Star aria-hidden="true" className="size-4" /> {project.stars}</span>
      <span aria-label={`${project.title} forks`} className="flex items-center gap-1.5"><GitBranch aria-hidden="true" className="size-4" /> {project.forks}</span>
    </div>
  );
}

export function OpenSourceCatalog({ projects }: { projects: Project[] }) {
  const location = useLocation();
  const lantern = useGitHubRepository();
  const resolvedProjects = projects.map((project) => (
    project.slug === 'lantern'
      ? {
          ...project,
          version: lantern.version,
          stars: lantern.stars.toLocaleString(),
          forks: lantern.forks.toLocaleString(),
        }
      : project
  ));
  const [featured, ...rest] = resolvedProjects;
  if (!featured) return null;

  return (
    <div className="space-y-8">
      <article className="flex flex-col gap-12 rounded-3xl border border-white/[0.08] border-l-[4px] border-l-primary bg-white/[0.02] p-8 md:p-12 xl:flex-row">
        <div className="flex-1">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <CodeXml aria-hidden="true" className="size-6 text-primary" />
            <h2 className="break-words text-3xl font-bold tracking-tight">{featured.title}</h2>
            <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">{featured.version}</span>
          </div>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">{featured.description}</p>
          <div className="mb-8 flex flex-wrap gap-3">
            {featured.technologies.map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <RepositoryStats project={featured} />
            <div className="flex flex-wrap gap-3">
              {featured.documentationUrl ? (
                <a aria-label={`View ${featured.title} documentation`} className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90" href={featured.documentationUrl} rel="noreferrer" target="_blank">
                  Documentation <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              ) : (
                <Link className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90" state={{ from: location.pathname }} to={`/work/${featured.slug}`}>Documentation</Link>
              )}
              <a aria-label={`View ${featured.title} on GitHub`} className="flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-5 py-2.5 text-sm font-medium transition-all hover:bg-white/[0.1] hover:text-primary" href={featured.repositoryUrl ?? 'https://github.com/NorbertoTaveras'} rel="noreferrer" target="_blank">GitHub <ExternalLink aria-hidden="true" className="size-4" /></a>
            </div>
          </div>
        </div>
        <pre aria-label={`${featured.title} usage example`} className="overflow-x-auto rounded-xl border border-white/[0.08] bg-black/50 p-6 font-mono text-sm leading-relaxed text-primary/80 shadow-inner xl:w-5/12" tabIndex={0}><code>{featured.detail.kind === 'summary' ? featured.detail.codeSnippet : ''}</code></pre>
      </article>

      {rest.map((project) => (
        <article className="flex flex-col justify-between gap-8 rounded-2xl border border-white/[0.08] border-l-[3px] border-l-primary bg-white/[0.02] p-8 transition-colors hover:bg-white/[0.04] md:flex-row md:items-center" key={project.slug}>
          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <CodeXml aria-hidden="true" className="size-5 text-muted-foreground" />
              <h3 className="break-words text-xl font-semibold tracking-tight">{project.title}</h3>
              <span className="rounded-full border border-white/[0.1] bg-white/[0.05] px-2 py-0.5 font-mono text-xs">{project.version}</span>
            </div>
            <p className="mb-6 max-w-2xl leading-relaxed text-muted-foreground">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {['Kotlin', 'Library'].map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
            </div>
          </div>
          <div className="flex items-center gap-6 md:flex-col md:items-end md:gap-4">
            <RepositoryStats project={project} />
            {project.repositoryUrl ? (
              <a className="flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-5 py-2.5 text-sm font-medium transition-all hover:bg-white/[0.1] hover:text-primary" href={project.repositoryUrl} rel="noreferrer" target="_blank">View Repository <ExternalLink aria-hidden="true" className="size-4" /></a>
            ) : (
              <Link className="flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-5 py-2.5 text-sm font-medium transition-all hover:bg-white/[0.1] hover:text-primary" state={{ from: location.pathname }} to={`/work/${project.slug}`}>View Repository <ExternalLink aria-hidden="true" className="size-4" /></Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
