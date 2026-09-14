import { CircleCheck } from 'lucide-react';
import type { ExperienceRole } from '../types/content';
import { SkillChip } from './SkillChip';

export function ExperienceEntry({ company, roles }: { company: string; roles: ExperienceRole[] }) {
  return (
    <article className="group relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse">
      <div className="absolute left-0 z-10 mt-8 flex size-5 -translate-x-1/2 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_0_8px_var(--color-background)] md:order-1 md:left-1/2 md:group-even:translate-x-1/2 md:group-odd:-translate-x-1/2" />
      <div className="ml-12 w-[calc(100%-3rem)] rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 transition-colors hover:border-primary/30 md:ml-0 md:w-[calc(50%-2rem)]">
        <div className="mb-8 border-b border-white/[0.08] pb-6">
          <h3 className="mb-1 text-3xl font-bold tracking-tight">{company}</h3>
        </div>
        <div className="space-y-10">
          {roles.map((role, roleIndex) => (
            <div className="relative" key={`${role.company}-${role.title}`}>
              {roleIndex > 0 ? <div className="absolute -top-6 inset-x-0 h-px bg-white/[0.05]" /> : null}
              <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h4 className="text-xl font-semibold tracking-tight text-primary">{role.title}</h4>
                <time className="shrink-0 whitespace-nowrap rounded-full bg-white/[0.03] px-3 py-1 font-mono text-sm text-muted-foreground">
                  {role.previewPeriod ?? role.period}
                </time>
              </div>
              <ul className="mb-6 space-y-3">
                {role.responsibilities.map((responsibility) => (
                  <li className="flex items-start leading-relaxed text-muted-foreground" key={responsibility}>
                    <CircleCheck aria-hidden="true" className="mr-3 mt-0.5 size-5 shrink-0 text-white/20" />
                    <span className="text-sm">{responsibility}</span>
                  </li>
                ))}
              </ul>
              <div className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <div className="mb-2 font-mono text-xs uppercase tracking-wider text-primary">Measurable Impact</div>
                <p className="text-sm font-medium leading-relaxed text-primary/90">{role.impact}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {role.technologies.map((technology) => <SkillChip key={technology}>{technology}</SkillChip>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
