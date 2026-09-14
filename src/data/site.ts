import type {
  ExperienceRole,
  ExpertiseGroup,
  LabExperiment,
  Metric,
  NavigationItem,
  PageDefinition,
} from '../types/content';
import { projects } from './projects';

export const site = {
  name: 'Norberto Taveras',
  role: 'Senior Android Engineer',
  email: 'nmtaveras@outlook.com',
  github: 'https://github.com/NorbertoTaveras',
  linkedIn: 'https://www.linkedin.com/in/norberto-taveras',
  resume: '/resume.pdf',
  url: 'https://norbertotaveras.github.io',
  socialImage: '/og-image.png',
} as const;

export const navigation: NavigationItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Experience', to: '/experience' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const heroMetrics: Metric[] = [
  { value: '8+', label: 'Years Exp.' },
  { value: '531K+', label: 'Active Installs' },
  { value: '8+', label: 'Production Apps' },
  { value: '4+', label: 'SDKs / Libraries' },
];

export const impactMetrics: Metric[] = [
  {
    eyebrow: 'Performance',
    value: '-40%',
    label: 'Reduced local build times',
    description: 'through Gradle/module optimization.',
  },
  {
    eyebrow: 'Reliability',
    value: '-30%',
    label: 'Reduced crash rate',
    description: 'through architecture and stability improvements.',
  },
  {
    eyebrow: 'Delivery',
    value: '+40%',
    label: 'Improved release cadence',
    description: 'through CI/CD and engineering workflow improvements.',
  },
];

export const expertise: ExpertiseGroup[] = [
  {
    title: 'Android Platform',
    skills: ['Kotlin', 'Java', 'Jetpack Compose', 'Coroutines', 'Flow', 'Navigation'],
  },
  {
    title: 'Architecture',
    skills: ['Clean Architecture', 'MVI / MVVM', 'Modularization', 'Dagger / Hilt', 'Koin'],
  },
  {
    title: 'SDK & Framework Development',
    skills: ['WorkManager', 'Room', 'BLE', 'MediaPipe', 'KMP', 'ExoPlayer'],
  },
  {
    title: 'Infrastructure & CI/CD',
    skills: ['Gradle', 'GitHub Actions', 'Fastlane', 'Baseline Profiles', 'Azure DevOps', 'Sonatype Nexus', 'Jenkins'],
  },
  {
    title: 'iOS Platform',
    skills: ['Swift', 'SwiftUI', 'UIKit', 'Combine', 'async/await', 'Xcode', 'Swift Package Manager'],
  },
  {
    title: 'Web Platform',
    skills: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML', 'CSS'],
  },
  {
    title: 'Cross-Platform',
    skills: ['Kotlin Multiplatform', 'Compose Multiplatform', 'React Native'],
  },
  {
    title: 'Backend / APIs',
    skills: ['REST APIs', 'Ktor', 'JSON', 'API Integration'],
  },
  {
    title: 'Testing & Quality',
    skills: ['JUnit', 'Espresso', 'UI Testing', 'Static Analysis', 'Crash Monitoring'],
  },
];

export const homeExpertise: ExpertiseGroup[] = [
  {
    title: 'Android Platform',
    skills: ['Kotlin', 'Jetpack Compose', 'Android Views', 'Coroutines', 'Flow', 'Navigation'],
  },
  {
    title: 'Architecture',
    skills: ['Clean Architecture', 'MVI / MVVM', 'Dagger/Hilt', 'Modularization'],
  },
  {
    title: 'SDK/Frameworks',
    skills: ['WorkManager', 'Room', 'BLE', 'MediaPipe', 'KMP', 'CMP'],
  },
  {
    title: 'CI/CD & Tooling',
    skills: ['Gradle', 'GitHub Actions', 'Fastlane', 'Azure DevOps', 'Sonatype Nexus', 'Jenkins'],
  },
];

export const experience: ExperienceRole[] = [
  {
    company: 'Everi Holdings Inc.',
    title: 'Senior Android Engineer',
    period: 'Jul. 2022 - Present',
    previewPeriod: '2022 - Present',
    responsibilities: [
      'Led the technical integration of Venuetize Android applications following an acquisition, aligning multiple products with Everi’s mobile platform architecture, dependencies, and release processes.',
      'Built and supported production Android applications for venue navigation, mobile engagement, ticketing, gaming, and event experiences.',
      'Modernized legacy codebases using Kotlin, Jetpack Compose, MVVM/MVI, Hilt, modularization, and state-driven UI patterns.',
      'Developed reusable Android frameworks, shared modules, and design-system components used across multiple mobile applications.',
      'Owned integrations with Ticketmaster Retail, Ticketmaster Ignite, AXS, SeatGeek, Airship, and internal platform services.',
      'Diagnosed complex production issues involving SDK integrations, navigation, application lifecycle, background processing, and release configuration.',
      'Collaborated with product, design, backend, QA, and DevOps teams to define technical solutions and deliver reliable Android releases.',
    ],
    impact:
      'Integrated multiple Venuetize Android products with Everi’s mobile architecture and release processes while supporting reliable production releases.',
    technologies: ['Kotlin', 'Jetpack Compose', 'MVVM/MVI', 'Hilt', 'Modularization', 'Ticketmaster', 'Airship'],
  },
  {
    company: 'Watsco',
    title: 'Software Engineer - Android',
    period: 'Aug. 2019 - Jul. 2022',
    previewPeriod: '2019 - 2022',
    responsibilities: [
      'Developed and maintained Kotlin and Java features for a production Android application used by HVAC contractors for inventory access, ordering, and field-service workflows.',
      'Improved inventory search and ordering performance by optimizing REST API interactions, local data access, and application logic.',
      'Refactored legacy Android components into reusable architectural layers, improving maintainability and reducing recurring defects.',
      'Collaborated with product, backend, design, and QA teams throughout feature development, testing, and production releases.',
    ],
    impact:
      'Improved inventory search and ordering performance while refactoring legacy components to improve maintainability and reduce recurring defects.',
    technologies: ['Kotlin', 'Java', 'REST APIs', 'Local Data', 'Android Views'],
  },
];

export const labExperiments: LabExperiment[] = [
  {
    code: 'KMP_WASM',
    title: 'Compose for Web (Wasm)',
    description:
      'Porting a complex mobile dashboard to the web using Kotlin Wasm and Compose Multiplatform. Testing performance benchmarks against React.',
    technology: 'Kotlin Multiplatform',
  },
  {
    code: 'ON_DEVICE_AI',
    title: 'On-Device LLM via MediaPipe',
    description:
      'Running a quantized Gemma model entirely on-device for a smart journaling app prototype. Achieving zero server latency and total privacy.',
    technology: 'MediaPipe',
  },
];

const staticPages: PageDefinition[] = [
  {
    path: '/',
    header: 'full',
    title: 'Norberto Taveras — Senior Android Engineer',
    description: 'Senior Android Engineer building scalable mobile experiences used by millions.',
  },
  {
    path: '/work',
    header: 'full',
    title: 'Work | Norberto Taveras',
    description: 'Professional projects, case studies, and complex engineering challenges solved at scale.',
  },
  {
    path: '/work/professional',
    header: 'compact',
    title: 'Professional Work | Norberto Taveras',
    description: 'Production Android applications, platforms, and mobile systems built and evolved at scale.',
  },
  {
    path: '/work/personal',
    header: 'compact',
    title: 'Personal Projects | Norberto Taveras',
    description: 'Explorations in mobile technology, UI experiments, and utility applications.',
  },
  {
    path: '/work/open-source',
    header: 'compact',
    title: 'Open Source | Norberto Taveras',
    description: 'Libraries, SDKs, and contributions to the Android developer ecosystem.',
  },
  {
    path: '/experience',
    header: 'full',
    title: 'Experience | Norberto Taveras',
    description: 'A professional journey focused on technical leadership and measurable impact.',
  },
  {
    path: '/about',
    header: 'full',
    title: 'About | Norberto Taveras',
    description: 'Android architecture, performance, developer experience, and engineering philosophy.',
  },
  {
    path: '/lab',
    header: 'compact',
    title: 'Lab | Norberto Taveras',
    description: 'Experiments with Kotlin Multiplatform, AI integrations, and emerging UI technology.',
  },
  {
    path: '/contact',
    header: 'full',
    title: 'Contact | Norberto Taveras',
    description: 'Get in touch about Android engineering, mobile platforms, SDKs, and technical leadership.',
  },
];

export const pageDefinitions: PageDefinition[] = [
  ...staticPages,
  ...projects.map((project) => ({
    path: `/work/${project.slug}`,
    header: 'compact' as const,
    title: `${project.title} | Norberto Taveras`,
    description: project.description,
  })),
];

export const pageDefinitionForPath = (path: string) =>
  pageDefinitions.find((page) => page.path === path);

export function headerVariantForPath(path: string): 'full' | 'compact' {
  const normalizedPath = path.length > 1 ? path.replace(/\/$/, '') : path;
  const definition = pageDefinitionForPath(normalizedPath);
  if (definition) return definition.header;

  return normalizedPath.split('/').filter(Boolean).length > 1 ? 'compact' : 'full';
}
