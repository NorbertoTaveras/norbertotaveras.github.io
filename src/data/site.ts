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
  { label: 'Lab', to: '/lab' },
  { label: 'Contact', to: '/contact' },
];

export const heroMetrics: Metric[] = [
  { value: '8+', label: 'Years Exp.' },
  { value: '50M+', label: 'Active Installs' },
  { value: '99.9%', label: 'Crash-free' },
  { value: '12', label: 'OSS Contribs' },
];

export const impactMetrics: Metric[] = [
  {
    eyebrow: 'Performance',
    value: '-40%',
    label: 'Reduced local build times',
    description: 'by optimizing Gradle modules and applying convention plugins.',
  },
  {
    eyebrow: 'Reliability',
    value: '99.98%',
    label: 'Crash-free sessions',
    description: 'achieved by establishing strict CI/CD gates and MVI architecture.',
  },
  {
    eyebrow: 'User Experience',
    value: '60fps',
    label: 'Fluid scrolling',
    description: 'across low-end devices via Baseline Profiles and Compose optimizations.',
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
    skills: ['JUnit', 'Espresso', 'Gradle', 'GitHub Actions', 'Fastlane', 'Baseline Profiles', 'Detekt'],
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

export const homeExpertise = expertise.slice(0, 4);

export const experience: ExperienceRole[] = [
  {
    company: 'Fintech Global',
    title: 'Lead Android Engineer',
    period: '2023 - Present',
    responsibilities: [
      'Led the architecture and migration of 100+ screens to Jetpack Compose, establishing a new token-based design system.',
      'Architected a scalable MVI presentation layer using Kotlin Flow, reducing state-related bugs by 60%.',
      'Mentored 4 mid-level engineers in Kotlin idioms and reactive programming.',
    ],
    impact: 'Reduced app launch time by 25% through baseline profiles and lazy initialization.',
    technologies: ['Kotlin', 'Compose', 'Coroutines', 'Hilt'],
  },
  {
    company: 'Fintech Global',
    title: 'Senior Android Engineer',
    period: '2022 - 2023',
    responsibilities: [
      'Modularized the monolithic legacy codebase into 40+ feature modules.',
      'Integrated complex third-party KYC and document scanning SDKs.',
    ],
    impact: 'Improved local build times by 40% utilizing Gradle convention plugins.',
    technologies: ['Java to Kotlin', 'Gradle', 'Modularization'],
  },
  {
    company: 'HealthTech Inc.',
    title: 'Android Engineer',
    period: '2019 - 2022',
    responsibilities: [
      'Built background synchronization SDK using WorkManager, processing 1M+ events daily.',
      'Implemented real-time biometric charts using custom Canvas drawing.',
      'Established CI/CD pipeline using GitHub Actions and fastlane, automating Play Store releases.',
    ],
    impact: 'SDK adopted by 3 major hospital partner apps, running with 99.9% crash-free sessions.',
    technologies: ['Kotlin', 'RxJava', 'Room', 'BLE'],
  },
  {
    company: 'Agency Studio',
    title: 'Mobile Developer',
    period: '2016 - 2019',
    responsibilities: [
      'Delivered 12+ apps across e-commerce, IoT, and social domains from 0 to 1.',
      'Transitioned the entire Android team from Java to Kotlin in early 2017.',
      'Integrated complex third-party SDKs including Stripe, Mapbox, and Firebase.',
    ],
    impact: 'Maintained a 4.8/5 average rating across 5 launched Google Play applications.',
    technologies: ['Java', 'Kotlin', 'MVP', 'Retrofit'],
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
    title: 'Norberto Taveras — Senior Android Engineer',
    description: 'Senior Android Engineer building scalable mobile experiences used by millions.',
  },
  {
    path: '/work',
    title: 'Work | Norberto Taveras',
    description: 'Professional projects, case studies, and complex engineering challenges solved at scale.',
  },
  {
    path: '/work/professional',
    title: 'Professional Work | Norberto Taveras',
    description: 'Production Android applications, platforms, and mobile systems built and evolved at scale.',
  },
  {
    path: '/work/personal',
    title: 'Personal Projects | Norberto Taveras',
    description: 'Explorations in mobile technology, UI experiments, and utility applications.',
  },
  {
    path: '/work/open-source',
    title: 'Open Source | Norberto Taveras',
    description: 'Libraries, SDKs, and contributions to the Android developer ecosystem.',
  },
  {
    path: '/experience',
    title: 'Experience | Norberto Taveras',
    description: 'A professional journey focused on technical leadership and measurable impact.',
  },
  {
    path: '/about',
    title: 'About | Norberto Taveras',
    description: 'Android architecture, performance, developer experience, and engineering philosophy.',
  },
  {
    path: '/lab',
    title: 'Lab | Norberto Taveras',
    description: 'Experiments with Kotlin Multiplatform, AI integrations, and emerging UI technology.',
  },
  {
    path: '/contact',
    title: 'Contact | Norberto Taveras',
    description: 'Get in touch about Android engineering, mobile platforms, SDKs, and technical leadership.',
  },
];

export const pageDefinitions: PageDefinition[] = [
  ...staticPages,
  ...projects.map((project) => ({
    path: `/work/${project.slug}`,
    title: `${project.title} | Norberto Taveras`,
    description: project.description,
  })),
];

export const pageDefinitionForPath = (path: string) =>
  pageDefinitions.find((page) => page.path === path);
