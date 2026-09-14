import { Navigate, useParams } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { AnimatedPage } from '../components/AnimatedPage';
import { BackLink } from '../components/BackLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MetricCard } from '../components/MetricCard';
import { PageContainer } from '../components/PageContainer';
import { PageMeta } from '../components/PageMeta';
import { ProjectVisual } from '../components/ProjectVisual';
import { SkillChip } from '../components/SkillChip';
import { projectBySlug } from '../data/projects';
import type { ProjectCategory } from '../types/content';

const categoryContext: Record<ProjectCategory, { label: string; to: string; back: string }> = {
  professional: {
    label: 'Professional Work',
    to: '/work/professional',
    back: 'Back to Professional Work',
  },
  personal: {
    label: 'Personal Projects',
    to: '/work/personal',
    back: 'Back to Personal Projects',
  },
  'open-source': {
    label: 'Open Source & Libraries',
    to: '/work/open-source',
    back: 'Back to Open Source & Libraries',
  },
};

function CaseStudy({ project, navigation }: { project: NonNullable<ReturnType<typeof projectBySlug>>; navigation: ReactNode }) {
  if (project.detail.kind !== 'case-study') return null;
  const detail = project.detail;
  const metadata = [
    ['Role', detail.role],
    ['Timeline', detail.timeline],
    ['Platform', detail.platform],
    ...(detail.team ? [['Team', detail.team]] : []),
  ];

  return (
    <>
      <header className="space-y-8">
        <div>{navigation}</div>
        <p className="eyebrow">{project.type}</p>
        <h1 className="text-4xl font-bold leading-tight tracking-tighter md:text-6xl">{detail.title}</h1>
        <p className="text-xl leading-relaxed text-muted-foreground">{detail.summary}</p>
        {project.storeUrl ? (
          <a className="button-secondary" href={project.storeUrl} rel="noreferrer" target="_blank">
            View on Google Play <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        ) : null}
        <dl className="grid grid-cols-2 gap-6 border-y border-white/[0.08] py-6 text-sm md:grid-cols-4">
          {metadata.map(([label, value]) => (
            <div key={label}>
              <dt className="mb-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        {project.artwork ? <ProjectVisual project={project} /> : null}
      </header>

      <div className="case-study">
        <h2>The Challenge</h2>
        <p>{detail.challenge}</p>
        <h2>Architecture & Technical Decisions</h2>
        <p>
          {detail.approach.includes('ComposeView') ? (
            <>
              {detail.approach.split('ComposeView')[0]}
              <code>ComposeView</code>
              {detail.approach.split('ComposeView')[1]}
            </>
          ) : detail.approach}
        </p>
        <ul>
          {detail.decisions.map((decision) => (
            <li key={decision.title}>
              <strong>{decision.title}: </strong>
              <span>{decision.description}</span>
            </li>
          ))}
        </ul>
        <h2>Implementation Highlights</h2>
        <p>{detail.implementation}</p>
        <div aria-label={detail.diagramLabel} className="not-prose relative my-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8" role="img">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.05] to-transparent" />
          {detail.architectureLayers?.length ? (
            <div className="relative flex flex-col items-stretch justify-center gap-3 lg:flex-row lg:items-center">
              {detail.architectureLayers.map((layer, index) => (
                <div className="contents" key={layer}>
                  <div className="flex min-h-20 flex-1 items-center justify-center rounded-xl border border-white/[0.1] bg-black/70 px-4 py-5 text-center font-mono text-[0.68rem] uppercase leading-5 tracking-[0.12em] text-neutral-300">
                    {layer}
                  </div>
                  {index < detail.architectureLayers!.length - 1 ? (
                    <span aria-hidden="true" className="text-center font-mono text-neutral-600">
                      <span className="lg:hidden">↓</span>
                      <span className="hidden lg:inline">→</span>
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <span className="relative flex aspect-[16/9] items-center justify-center font-mono text-sm text-muted-foreground">{detail.diagramLabel} Placeholder</span>
          )}
        </div>
        <h2>Impact & Results</h2>
        <p>{detail.results}</p>
        <div className="not-prose my-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {detail.metrics.map((metric) => (
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6" key={metric.label}>
              <div className="mb-2 text-3xl font-bold tracking-tighter text-primary">{metric.value}</div>
              <div className="text-sm font-medium text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
        <h2>Lessons Learned</h2>
        <p>{detail.lessons}</p>
      </div>
    </>
  );
}

function SummaryDetail({ project }: { project: NonNullable<ReturnType<typeof projectBySlug>> }) {
  if (project.detail.kind !== 'summary') return null;
  const detail = project.detail;
  const metricColumns =
    detail.metrics?.length === 1
      ? 'sm:grid-cols-1'
      : detail.metrics?.length === 2
        ? 'sm:grid-cols-2'
        : 'sm:grid-cols-3';

  return (
    <>
      <header className="grid gap-10 pb-20 pt-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow mb-5">{project.type}</p>
          <h1 className="mb-6 break-words text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">{project.title}</h1>
          <p className="mb-4 max-w-2xl text-lg leading-8 text-muted-foreground">{detail.overview}</p>
          {project.role ? <p className="mb-7 text-sm font-medium text-neutral-300">{project.role}</p> : <div className="mb-7" />}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
          </div>
          {project.storeUrl ? (
            <a className="button-secondary mt-8" href={project.storeUrl} rel="noreferrer" target="_blank">
              View on Google Play <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          ) : null}
        </div>
        <ProjectVisual project={project} />
      </header>

      <div className="grid gap-10 pb-32 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow mb-4">Project Details</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white">Engineering Highlights</h2>
        </div>
        <div>
          <ul className="mb-10 divide-y divide-border rounded-2xl border border-border bg-card px-6">
            {detail.highlights.map((highlight, index) => (
              <li className="flex gap-4 py-5 text-sm leading-6 text-muted-foreground" key={highlight}>
                <span className="font-mono text-xs text-neutral-600">0{index + 1}</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          {detail.metrics?.length ? (
            <div className={`mb-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border ${metricColumns}`}>
              {detail.metrics.map((metric) => <MetricCard key={metric.label} metric={metric} solid />)}
            </div>
          ) : null}
          {detail.codeSnippet ? (
            <pre aria-label={`${project.title} code example`} className="overflow-x-auto rounded-2xl border border-border bg-card p-6 font-mono text-xs leading-6 text-neutral-400" tabIndex={0}><code>{detail.codeSnippet}</code></pre>
          ) : null}
        </div>
      </div>
    </>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectBySlug(slug);

  if (!project) return <Navigate replace to="/not-found" />;

  const context = categoryContext[project.category];
  const navigation = (
    <>
      <BackLink to={context.to}>{context.back}</BackLink>
      <Breadcrumbs
        className={project.detail.kind === 'case-study' ? '' : undefined}
        items={[
          { label: 'Work', to: '/work' },
          { label: context.label, to: context.to },
          { label: project.title },
        ]}
      />
    </>
  );
  return (
    <AnimatedPage>
      <PageMeta description={project.description} path={`/work/${project.slug}`} title={`${project.title} | Norberto Taveras`} type="article" />
      <PageContainer className={project.detail.kind === 'case-study' ? 'mx-auto max-w-3xl space-y-16 pb-10' : 'space-y-8'}>
        {project.detail.kind === 'case-study' ? (
          <CaseStudy navigation={navigation} project={project} />
        ) : (
          <>
            <div>{navigation}</div>
            <SummaryDetail project={project} />
          </>
        )}
      </PageContainer>
    </AnimatedPage>
  );
}
