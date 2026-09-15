import { Cpu, Smartphone, Terminal } from 'lucide-react';
import { AnimatedPage } from '../components/AnimatedPage';
import { PageContainer } from '../components/PageContainer';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { expertise } from '../data/site';

const philosophy = [
  {
    icon: Cpu,
    title: 'Architecture First',
    description: 'Designing modular, testable systems that scale with the team and the product. Clean architecture is a baseline, not an afterthought.',
  },
  {
    icon: Smartphone,
    title: 'UI Craftsmanship',
    description: 'Pushing Jetpack Compose to its limits to deliver fluid, stable 60fps experiences with pixel-perfect attention to design.',
  },
  {
    icon: Terminal,
    title: 'Developer Tooling',
    description: 'Automating the mundane. I build scripts, plugins, and CI/CD pipelines to keep the engineering team moving fast and safely.',
  },
];

const progression = [
  ['2019', 'Professional Android career begins'],
  ['2022', 'Senior engineering ownership'],
  ['2024', 'Platform, architecture, SDK and CI/CD ownership'],
  ['Today', 'Senior Android / Mobile Engineering'],
];

const interests = [
  'Kotlin Multiplatform (iOS & Web)',
  'On-device AI / Local LLMs',
  'Design Systems at Scale',
  'Advanced Compose Animations',
];

export function AboutPage() {
  return (
    <AnimatedPage>
      <PageMeta path="/about" />
      <PageContainer className="mx-auto max-w-4xl space-y-24">
        <section className="pt-8">
          <div className="flex flex-col items-center gap-12 md:flex-row md:items-start">
            <div className="flex-1 space-y-6">
            <h1 className="text-5xl font-bold leading-[1.1] tracking-tighter md:text-7xl">
              Building Reliable<br />
              <span className="bg-gradient-to-r from-primary to-white/60 bg-clip-text text-transparent">Android Systems</span>
            </h1>
            <p className="text-xl leading-relaxed text-muted-foreground">
              I am a Senior Android Engineer with a deep focus on architecture, performance, and developer experience. I believe in writing code that is not just functional, but maintainable and elegant.
            </p>
            <p className="leading-relaxed text-muted-foreground">Over the past 8 years, I&apos;ve built mobile products across fintech, HVAC distribution, sports and live venues, and agency environments, scaling applications and leading major architectural migrations.</p>
            </div>
            <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/[0.08] bg-black md:w-1/3">
              <img
                alt="NT monogram logo for Norberto Taveras"
                className="h-full w-full object-contain"
                decoding="async"
                height="1024"
                src="/nt-logo-rounded.png"
                width="1024"
              />
            </div>
          </div>
        </section>

        <section>
          <SectionHeading title="Career Progression" />
          <ol className="space-y-4">
            {progression.map(([year, label]) => (
              <li className="group flex items-center justify-between border-b border-white/[0.05] py-4 last:border-0" key={year}>
                <p className="text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">{label}</p>
                <p className="rounded-full bg-white/[0.03] px-3 py-1 font-mono text-sm text-muted-foreground">{year}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <SectionHeading title="Engineering Philosophy" />
          <div className="grid gap-6 md:grid-cols-3">
            {philosophy.map(({ icon: Icon, title, description }) => (
              <article className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 transition-colors hover:bg-white/[0.04]" key={title}>
                <Icon aria-hidden="true" className="mb-6 size-8 text-primary" />
                <h3 className="mb-3 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 md:p-12" data-testid="expertise-section">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">Expertise</h2>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            {expertise.map((group) => (
              <div className="flex flex-col" key={group.title}>
                <h3 className="mb-6 border-b border-white/[0.08] pb-3 font-mono text-sm uppercase tracking-widest text-primary">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => <span className="cursor-default rounded-md border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 font-mono text-sm text-foreground" key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section data-testid="current-interests-section">
          <SectionHeading title="Current Interests" />
          <ul className="flex flex-wrap gap-4">
            {interests.map((interest) => (
              <li
                className="cursor-default rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-muted-foreground"
                key={interest}
              >
                {interest}
              </li>
            ))}
          </ul>
        </section>
      </PageContainer>
    </AnimatedPage>
  );
}
