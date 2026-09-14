import { AnimatedPage } from '../components/AnimatedPage';
import { BackLink } from '../components/BackLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageContainer } from '../components/PageContainer';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';
import { OpenSourceCatalog } from '../components/OpenSourceCatalog';
import { PersonalProjectCard } from '../components/PersonalProjectCard';
import { ProjectCard } from '../components/ProjectCard';
import { projectsByCategory } from '../data/projects';
import type { ProjectCategory } from '../types/content';

const pageContent: Record<ProjectCategory, { title: string; breadcrumb: string; description: string }> = {
  professional: {
    title: 'Professional Work',
    breadcrumb: 'Professional Work',
    description: "Production Android applications, platforms, and mobile systems I've helped build and evolve.",
  },
  personal: {
    title: 'Personal Projects',
    breadcrumb: 'Personal Projects',
    description: 'Explorations in mobile tech, UI experiments, and utility apps built during nights and weekends.',
  },
  'open-source': {
    title: 'Open Source',
    breadcrumb: 'Open Source & Libraries',
    description: 'Libraries, SDKs, and contributions to the broader Android developer ecosystem.',
  },
};

export function CategoryPage({ category }: { category: ProjectCategory }) {
  const content = pageContent[category];
  const path = `/work/${category}`;
  const visibleProjects = projectsByCategory(category).filter((project) => !project.catalogHidden);

  return (
    <AnimatedPage>
      <PageMeta path={path} />
      <PageContainer className="space-y-16">
        <div className="max-w-2xl">
          <BackLink to="/work">Back to Work</BackLink>
          <Breadcrumbs items={[{ label: 'Work', to: '/work' }, { label: content.breadcrumb }]} />
          <PageHeader className="" description={content.description} title={content.title} />
        </div>
        {category === 'open-source' ? (
          <OpenSourceCatalog projects={visibleProjects} />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              category === 'personal'
                ? <PersonalProjectCard key={project.slug} project={project} />
                : <ProjectCard catalog key={project.slug} project={project} />
            ))}
          </div>
        )}
      </PageContainer>
    </AnimatedPage>
  );
}
