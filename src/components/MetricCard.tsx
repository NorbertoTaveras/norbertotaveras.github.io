import type { Metric } from '../types/content';

export function MetricCard({ metric, solid = false }: { metric: Metric; solid?: boolean }) {
  return (
    <article className={`rounded-2xl border border-white/[0.08] p-6 ${solid ? 'bg-background' : 'bg-white/[0.02]'}`}>
      {metric.eyebrow ? <p className="mb-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">{metric.eyebrow}</p> : null}
      <p className="mb-3 text-4xl font-bold tracking-tighter text-foreground">{metric.value}</p>
      {metric.description ? <p className="text-sm leading-relaxed text-muted-foreground">{metric.label} {metric.description}</p> : <p className="text-sm text-muted-foreground">{metric.label}</p>}
    </article>
  );
}
