import { ArrowRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AnimatedPage } from '../components/AnimatedPage';
import { ExpertiseGroup } from '../components/ExpertiseGroup';
import { FeaturedProject } from '../components/FeaturedProject';
import { MetricCard } from '../components/MetricCard';
import { PageContainer } from '../components/PageContainer';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { experience, heroMetrics, homeExpertise, impactMetrics, site } from '../data/site';
import { featuredProjects } from '../data/projects';

export function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatedPage>
      <PageMeta path="/" />
      <PageContainer className="space-y-32">
        <section className="pt-10 md:pt-20" aria-labelledby="home-title">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            transition={{ delay: reduceMotion ? 0 : 0.2, duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-sm text-muted-foreground">
              <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-primary" />
              Available for new opportunities
            </div>
            <h1 className="hero-title mb-8 bg-gradient-to-b from-white to-white/70 bg-clip-text text-5xl font-bold leading-[1.1] tracking-tighter text-transparent md:text-7xl" id="home-title">
              Senior Android Engineer building scalable mobile experiences used by millions.
            </h1>
            <p className="mb-12 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Specializing in performance tuning, Clean Architecture, and crafting fluid UIs. Currently exploring the frontiers of Kotlin Multiplatform and Compose.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link className="button-primary" to="/work">
                View My Work <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a className="flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-6 py-3 font-medium text-foreground transition-colors hover:bg-white/[0.1]" href={site.resume}>
                <Download aria-hidden="true" className="size-4" /> Download Resume
              </a>
            </div>
          </motion.div>
          <motion.div
            animate={{ opacity: 1 }}
            className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-4"
            initial={reduceMotion ? false : { opacity: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.4, duration: reduceMotion ? 0 : 0.5 }}
          >
            {heroMetrics.map((metric) => (
              <div className="flex flex-col items-center justify-center bg-background p-8 text-center" key={metric.label}>
                <p className="mb-2 text-4xl font-bold tracking-tighter text-foreground">{metric.value}</p>
                <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">{metric.label}</p>
              </div>
            ))}
          </motion.div>
        </section>

        <section aria-labelledby="featured-work">
          <SectionHeading cta="All Projects" title="Featured Work" to="/work" />
          <div className="grid gap-6 md:grid-cols-2" id="featured-work">
            {featuredProjects.map((project) => (
              <FeaturedProject compact key={project.slug} project={project} />
            ))}
          </div>
        </section>

        <section aria-labelledby="engineering-impact">
          <SectionHeading title="Engineering Impact" />
          <div className="grid gap-6 md:grid-cols-3" id="engineering-impact">
            {impactMetrics.map((metric) => (
              <MetricCard key={metric.eyebrow} metric={metric} />
            ))}
          </div>
        </section>

        <section aria-labelledby="core-expertise">
          <SectionHeading title="Core Expertise" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4" id="core-expertise">
            {homeExpertise.map((group) => (
              <ExpertiseGroup group={group} key={group.title} />
            ))}
          </div>
        </section>

        <section aria-labelledby="experience-preview">
          <SectionHeading cta="Full Experience" title="Experience Preview" to="/experience" />
          <div className="space-y-4" id="experience-preview">
            {experience.slice(0, 3).map((role) => (
              <Link
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all hover:border-primary/30 hover:bg-white/[0.04] sm:flex-row sm:items-center"
                key={`${role.company}-${role.title}`}
                to="/experience"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">{role.title}</h3>
                  <p className="text-sm text-muted-foreground">{role.company}</p>
                </div>
                <div className="mt-2 font-mono text-sm text-muted-foreground sm:mt-0">{role.previewPeriod ?? role.period}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-white/[0.08] py-20 text-center" aria-labelledby="home-cta">
          <div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight" id="home-cta">
              Ready to build something great?
            </h2>
            <Link className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 font-medium text-background transition-transform hover:bg-foreground/90 active:scale-95" to="/contact">
              Let&apos;s talk <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>
      </PageContainer>
    </AnimatedPage>
  );
}
