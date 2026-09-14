import { ExternalLink, Star } from 'lucide-react';
import { AnimatedPage } from '../components/AnimatedPage';
import { FeaturedProject } from '../components/FeaturedProject';
import { PageContainer } from '../components/PageContainer';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { GitHubIcon } from '../components/SocialIcons';
import { featuredProjects, moreProfessionalProjects } from '../data/projects';
import { useGitHubRepository } from '../hooks/useGitHubRepository';

export function WorkPage() {
  const lantern = useGitHubRepository();

  return (
    <AnimatedPage>
      <PageMeta path="/work" />
      <PageContainer className="space-y-32">
        <PageHeader
          description="Professional projects, case studies, and complex engineering challenges solved at scale."
          title="Work"
        />
        <section>
          <SectionHeading title="Featured Professional Work" />
          <div className="space-y-6">
            {featuredProjects.map((project, index) => (
              <FeaturedProject key={project.slug} project={project} reverse={index % 2 === 1} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading cta="View All Professional Work" title="More Professional Work" to="/work/professional" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {moreProfessionalProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>

        <section>
          <SectionHeading cta="View All Open Source" title="Open Source & Libraries" to="/work/open-source" />
          <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] border-l-[3px] border-l-primary bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.04] md:flex-row md:items-center">
            <div>
              <h3 className="flex flex-wrap items-center gap-3 text-lg font-semibold tracking-tight">
                <GitHubIcon aria-hidden="true" className="size-5 text-muted-foreground" />
                lantern
                <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary" aria-live="polite">
                  {lantern.version}
                </span>
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                A modular Android foundation SDK for common app infrastructure.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-6 md:mt-0">
              <div aria-label="Lantern stars" aria-live="polite" className="flex items-center gap-1 font-mono text-sm text-muted-foreground">
                <Star aria-hidden="true" className="size-4" /> {lantern.stars.toLocaleString()}
              </div>
              <a
                aria-label="View Lantern on GitHub"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.1]"
                href="https://github.com/NorbertoTaveras/lantern"
                rel="noreferrer"
                target="_blank"
              >
                View Repo
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </article>
        </section>

      </PageContainer>
    </AnimatedPage>
  );
}
