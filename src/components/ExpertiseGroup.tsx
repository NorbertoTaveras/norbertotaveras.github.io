import type { ExpertiseGroup as ExpertiseGroupType } from '../types/content';
import { SkillChip } from './SkillChip';

export function ExpertiseGroup({ group }: { group: ExpertiseGroupType }) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
      <h3 className="mb-4 text-lg font-semibold tracking-tight">
        {group.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <SkillChip key={skill}>{skill}</SkillChip>
        ))}
      </div>
    </div>
  );
}
