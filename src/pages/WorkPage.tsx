import { ArrowRight, FlaskConical, GitFork, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedPage } from '../components/AnimatedPage';
import { FeaturedProject } from '../components/FeaturedProject';
import { PageContainer } from '../components/PageContainer';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { SkillChip } from '../components/SkillChip';
import { featuredProjects, projectsByCategory } from '../data/projects';

export function WorkPage() {
  const professional = projectsByCategory('professional').slice(2, 5);
  const personal = projectsByCategory('personal').slice(0, 2);
  const openSource = projectsByCategory('open-source').slice(0, 2);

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
            {professional.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>

        <section>
          <SectionHeading cta="View All Personal Projects" title="Personal Projects" to="/work/personal" />
          <div className="grid gap-6 md:grid-cols-2">
            {personal.map((project, index) => (
              <Link className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:border-primary/30" key={project.slug} to={`/work/${project.slug}`}>
                <div className="relative flex aspect-[21/9] items-center justify-center overflow-hidden border-b border-white/[0.08] bg-white/[0.02]">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="z-10 font-mono text-sm text-muted-foreground">Project_Preview_{index + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">{project.title}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">Experimental mobile application focusing on offline-first capabilities.</p>
                  <SkillChip>KMP</SkillChip>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading cta="View All Open Source" title="Open Source & Libraries" to="/work/open-source" />
          <div className="grid gap-6 md:grid-cols-2">
            {openSource.map((project) => (
              <article className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6" key={project.slug}>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <span className="font-mono text-xs text-neutral-600">{project.version}</span>
                </div>
                <p className="mb-6 text-sm leading-6 text-muted-foreground">{project.description}</p>
                <div className="mb-6 flex gap-4 font-mono text-xs text-neutral-500">
                  <span className="flex items-center gap-1.5"><Star aria-hidden="true" className="size-3.5" />{project.stars}</span>
                  <span className="flex items-center gap-1.5"><GitFork aria-hidden="true" className="size-3.5" />{project.forks}</span>
                </div>
                <Link className="inline-flex items-center gap-2 text-sm font-medium text-white" to={`/work/${project.slug}`}>
                  View Details <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading cta="View All Lab Projects" title="Experiments & Lab" to="/lab" />
          <Link className="group grid items-center gap-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 transition-colors hover:border-primary/30 md:grid-cols-[auto_1fr_auto]" to="/lab">
            <div className="grid size-14 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03]">
              <FlaskConical aria-hidden="true" className="size-6 text-white" />
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-white">Lab Explorations</h3>
              <p className="mb-4 max-w-3xl text-sm leading-6 text-muted-foreground">
                Diving into experimental APIs, Kotlin Wasm, and on-device MediaPipe models to push the boundaries of what mobile devices can do natively.
              </p>
              <div className="flex flex-wrap gap-2">
                {['KMP', 'Wasm', 'MediaPipe', 'AI'].map((item) => <SkillChip key={item}>{item}</SkillChip>)}
              </div>
            </div>
            <ArrowRight aria-hidden="true" className="size-5 text-neutral-600 transition-transform group-hover:translate-x-1 group-hover:text-white" />
          </Link>
        </section>
      </PageContainer>
    </AnimatedPage>
  );
}
