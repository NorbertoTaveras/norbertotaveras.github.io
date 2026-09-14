export type ProjectCategory = 'professional' | 'personal' | 'open-source';

export interface Metric {
  label: string;
  value: string;
  description?: string;
  eyebrow?: string;
}

export interface ProjectDecision {
  title: string;
  description: string;
}

export interface CaseStudyDetail {
  kind: 'case-study';
  title: string;
  summary: string;
  role: string;
  timeline: string;
  platform: string;
  team?: string;
  challenge: string;
  approach: string;
  decisions: ProjectDecision[];
  implementation: string;
  diagramLabel: string;
  architectureLayers?: string[];
  results: string;
  metrics: Metric[];
  lessons: string;
}

export interface SummaryDetail {
  kind: 'summary';
  overview: string;
  highlights: string[];
  metrics?: Metric[];
  codeSnippet?: string;
}

export type ProjectDetail = CaseStudyDetail | SummaryDetail;

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  type: string;
  role?: string;
  period?: string;
  description: string;
  technologies: string[];
  visualLabel: string;
  impact?: string;
  version?: string;
  stars?: string;
  forks?: string;
  detail: ProjectDetail;
  homeDescription?: string;
  homeTechnologies?: string[];
  catalogDescription?: string;
  catalogTechnologies?: string[];
  catalogVisualLabel?: string;
  catalogHidden?: boolean;
  artwork?: {
    screen: string;
    icon: string;
    alt: string;
    accent: 'cyan' | 'orange' | 'pink' | 'blue' | 'gold' | 'green' | 'purple' | 'red';
    detailFit?: 'contain';
    width?: number;
    height?: number;
  };
  storeUrl?: string;
  repositoryUrl?: string;
  documentationUrl?: string;
}

export interface ExperienceRole {
  company: string;
  title: string;
  period: string;
  previewPeriod?: string;
  responsibilities: string[];
  impact: string;
  technologies: string[];
}

export interface ExpertiseGroup {
  title: string;
  skills: string[];
}

export interface LabExperiment {
  code: string;
  title: string;
  description: string;
  technology: string;
}

export interface NavigationItem {
  label: string;
  to: string;
}

export interface PageDefinition {
  path: string;
  title: string;
  description: string;
  header: 'full' | 'compact';
}
