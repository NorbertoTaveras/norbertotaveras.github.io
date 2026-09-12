import { AnimatedPage } from '../components/AnimatedPage';
import { ExperienceEntry } from '../components/ExperienceEntry';
import { PageContainer } from '../components/PageContainer';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';
import { experience } from '../data/site';

export function ExperiencePage() {
  const grouped = experience.reduce<Array<{ company: string; roles: typeof experience }>>((groups, role) => {
    const existing = groups.find((group) => group.company === role.company);
    if (existing) existing.roles.push(role);
    else groups.push({ company: role.company, roles: [role] });
    return groups;
  }, []);

  return (
    <AnimatedPage>
      <PageMeta path="/experience" />
      <PageContainer className="mx-auto max-w-5xl space-y-16">
        <PageHeader
          description="A timeline of my professional journey, focusing on technical leadership and measurable impact."
          title="Experience"
        />
        <section aria-label="Professional experience" className="relative space-y-12 before:absolute before:inset-0 before:ml-2.5 before:h-full before:w-px before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-white/[0.1] before:to-transparent md:before:mx-auto md:before:translate-x-0">
          {grouped.map((group) => (
            <ExperienceEntry company={group.company} key={group.company} roles={group.roles} />
          ))}
        </section>
      </PageContainer>
    </AnimatedPage>
  );
}
