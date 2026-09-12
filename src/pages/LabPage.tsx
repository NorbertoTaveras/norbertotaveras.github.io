import { AnimatedPage } from '../components/AnimatedPage';
import { PageContainer } from '../components/PageContainer';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';
import { SkillChip } from '../components/SkillChip';
import { labExperiments } from '../data/site';

export function LabPage() {
  return (
    <AnimatedPage>
      <PageMeta path="/lab" />
      <PageContainer className="space-y-16">
        <PageHeader
          description="Experiments with emerging tech: Kotlin Multiplatform, AI integrations, and experimental UI concepts."
          title="The Lab"
        />
        <div className="grid gap-8 md:grid-cols-2">
          {labExperiments.map((experiment, index) => (
            <article className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition-colors hover:border-primary/40" key={experiment.code}>
              <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-white/[0.08] bg-white/[0.02]">
                <div className={`absolute inset-0 from-primary/5 to-transparent ${index === 0 ? 'bg-gradient-to-tr' : 'bg-gradient-to-bl'}`} />
                <div className="z-10 font-mono text-xl tracking-widest text-primary transition-transform group-hover:scale-110">{experiment.code}</div>
              </div>
              <div className="p-8">
                <h2 className="mb-3 text-2xl font-bold tracking-tight">{experiment.title}</h2>
                <p className="mb-6 leading-relaxed text-muted-foreground">{experiment.description}</p>
                <SkillChip>{experiment.technology}</SkillChip>
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </AnimatedPage>
  );
}
