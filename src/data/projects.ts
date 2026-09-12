import type { Project, ProjectCategory } from '../types/content';

const summary = (
  overview: string,
  highlights: string[],
  extras: Pick<Extract<Project['detail'], { kind: 'summary' }>, 'metrics' | 'codeSnippet'> = {},
): Extract<Project['detail'], { kind: 'summary' }> => ({
  kind: 'summary',
  overview,
  highlights,
  ...extras,
});

export const projects: Project[] = [
  {
    slug: 'fintech-app',
    title: 'Global Fintech App',
    category: 'professional',
    type: 'Android App',
    role: 'Lead Android Engineer',
    period: '2023 - Present',
    description:
      'Complete migration to Jetpack Compose and Coroutines/Flow, serving over 10M daily active users. Improved build times by 40% and established a new modular architecture.',
    technologies: ['Compose', 'Coroutines', 'Dagger/Hilt', 'Clean Architecture'],
    visualLabel: 'FintechApp Visuals',
    impact: '-40% Build Time',
    detail: {
      kind: 'case-study',
      title: 'Global Fintech App Migration',
      summary:
        'Modernizing a massive legacy codebase to Jetpack Compose while maintaining a weekly release cadence across 5 feature teams.',
      role: 'Lead Android Engineer',
      timeline: '2023 - 2024 (18 mos)',
      platform: 'Android (Native)',
      team: '12 Engineers',
      challenge:
        'The existing app was built on a fragmented MVC/MVP architecture from 2016. Build times were exceeding 15 minutes locally, and adding new features was error-prone due to massive XML layouts and tight coupling across God objects. We needed to migrate to Compose and modularize the app without halting product development or impacting our 10M+ MAUs.',
      approach:
        'We adopted an iterative Strangler Fig pattern. New features were built in Compose using Unidirectional Data Flow (MVI), while legacy screens were wrapped in ComposeView where feasible.',
      decisions: [
        {
          title: 'Modularization',
          description:
            'Broke the monolith into 40+ feature modules and core libraries using Gradle convention plugins.',
        },
        {
          title: 'Design System',
          description:
            'Introduced a strict, token-based design system leveraging Compose Material 3 to ensure consistency.',
        },
        {
          title: 'Concurrency',
          description:
            'Migrated legacy RxJava chains to Kotlin Coroutines and Flow for all new reactive streams.',
        },
        {
          title: 'Dependency Injection',
          description:
            'Transitioned from manual DI and legacy Dagger to Hilt for scoped component management.',
        },
      ],
      implementation:
        'One of the biggest hurdles was navigation. We had to bridge the legacy XML Navigation component with Compose Navigation. We built a custom bridging layer that allowed us to seamlessly route between Fragment-based legacy screens and pure Compose screens while preserving shared element transitions.',
      diagramLabel: 'Architecture Diagram',
      results:
        'The migration fundamentally changed how we build Android software. Feature velocity increased, and engineer onboarding time dropped from 3 weeks to 1 week.',
      metrics: [
        { value: '-40%', label: 'Local Build Time' },
        { value: '99.98%', label: 'Crash-free Rate' },
        { value: '+15fps', label: 'Scroll Performance' },
      ],
      lessons:
        "Don't rewrite everything at once. The hybrid Fragment/Compose approach was painful but necessary for business continuity. Investing heavily in Gradle tooling upfront paid massive dividends throughout the migration.",
    },
  },
  {
    slug: 'health-sdk',
    title: 'Health Monitoring SDK',
    category: 'professional',
    type: 'SDK',
    role: 'Android Engineer',
    period: '2021 - 2023',
    description:
      'A zero-UI background processing SDK focused on battery efficiency. Handled complex Bluetooth LE device connections and offline data caching.',
    technologies: ['Kotlin', 'BLE', 'WorkManager', 'Room'],
    visualLabel: 'HealthSDK Visuals',
    impact: '99.9% Crash-free',
    detail: summary(
      'Built a robust background SDK for collecting biometric data with minimal battery impact, currently used by 3 partner apps.',
      [
        'Processed more than 1M background synchronization events daily with WorkManager.',
        'Handled Bluetooth LE device connections and resilient offline caching with Room.',
        'Established a CI/CD pipeline using GitHub Actions and fastlane for automated releases.',
      ],
      {
        metrics: [
          { value: '1M+', label: 'Events Daily' },
          { value: '99.9%', label: 'Crash-free Sessions' },
          { value: '3', label: 'Partner Apps' },
        ],
      },
    ),
  },
  {
    slug: 'e-commerce-app',
    title: 'E-Commerce App',
    category: 'professional',
    type: 'Android App',
    role: 'Android Engineer',
    description:
      'Architected the cart and checkout flows. Integrated Stripe SDK and improved conversion rates.',
    technologies: ['Java', 'MVP', 'Stripe'],
    visualLabel: 'E-Commerce App Screenshot',
    impact: '+12% Conversion',
    detail: summary(
      'A production commerce application focused on reliable cart and checkout experiences.',
      [
        'Architected the cart and checkout flows.',
        'Integrated Stripe SDK for payments.',
        'Improved conversion rates by 12%.',
      ],
      { metrics: [{ value: '+12%', label: 'Conversion' }] },
    ),
  },
  {
    slug: 'iot-controller-app',
    title: 'IoT Controller App',
    category: 'professional',
    type: 'Tablet Dashboard',
    role: 'Lead Developer',
    description:
      'Built realtime dashboard for smart home devices using WebSockets and MQTT protocols.',
    technologies: ['Kotlin', 'MVVM', 'WebSockets'],
    visualLabel: 'IoT Controller App Screenshot',
    detail: summary(
      'A tablet-first realtime control dashboard for connected smart-home devices.',
      ['Built realtime device state updates.', 'Integrated WebSockets and MQTT protocols.', 'Led the mobile implementation.'],
    ),
  },
  {
    slug: 'social-feed-app',
    title: 'Social Feed App',
    category: 'professional',
    type: 'Android App',
    role: 'Android Engineer',
    description:
      'Implemented infinite scrolling feed with complex media playback and ExoPlayer.',
    technologies: ['Kotlin', 'ExoPlayer', 'Paging 3'],
    visualLabel: 'Social Feed App Screenshot',
    detail: summary(
      'A media-rich Android feed designed for smooth playback and efficient pagination.',
      ['Implemented an infinite scrolling feed.', 'Integrated complex media playback with ExoPlayer.', 'Used Paging 3 for efficient loading.'],
    ),
  },
  {
    slug: 'agency-client-app',
    title: 'Agency Client App',
    category: 'professional',
    type: 'Android App',
    role: 'Mobile Developer',
    description:
      'Delivered V1 of a rewards tracking application from scratch under tight deadlines.',
    technologies: ['Java', 'Retrofit'],
    visualLabel: 'Agency Client App Screenshot',
    detail: summary(
      'A zero-to-one rewards tracking application delivered for an agency client.',
      ['Built the Android application from scratch.', 'Delivered the first release under a tight timeline.', 'Integrated network data using Retrofit.'],
    ),
  },
  ...Array.from({ length: 6 }, (_, index): Project => {
    const number = String(index + 1).padStart(2, '0');
    return {
      slug: `sideapp-${number}`,
      title: `SideApp ${number}`,
      category: 'personal',
      type: 'Mobile Experiment',
      description:
        'A productivity tool built to test the limits of Compose animations and local state management with Room.',
      technologies: ['Kotlin', 'Compose'],
      visualLabel: `Screenshot_${number}`,
      detail: summary(
        'An experimental mobile application focused on offline-first capabilities, Compose animation, and local state.',
        [
          'Explores fluid Jetpack Compose interactions.',
          'Uses local-first state management with Room.',
          'Built as a focused nights-and-weekends experiment.',
        ],
      ),
    };
  }),
  {
    slug: 'compose-nav-transitions',
    title: 'compose-nav-transitions',
    category: 'open-source',
    type: 'Jetpack Compose Library',
    version: 'v2.1.0',
    description:
      'Seamless shared element transitions for Jetpack Compose navigation. Handles complex edge cases with interruption and gestures, acting as a drop-in replacement for standard NavHost.',
    technologies: ['Jetpack Compose', 'Animation', 'Navigation'],
    visualLabel: 'OSS_01',
    stars: '845',
    forks: '42',
    detail: summary(
      'A focused Compose navigation library for seamless shared-element transitions.',
      [
        'Handles interruption and gesture edge cases.',
        'Designed as a drop-in replacement for a standard NavHost.',
        'Provides a concise sharedComposable API.',
      ],
      {
        metrics: [
          { value: '845', label: 'Stars' },
          { value: '42', label: 'Forks' },
        ],
        codeSnippet: `SharedTransitionNavHost(
  navController = navController,
  startDestination = "list"
) {
  sharedComposable("list") {
    ListScreen(
      onItemClick = { id ->
        navController.navigate("details/$id")
      }
    )
  }
  sharedComposable("details/{id}") {
    DetailsScreen(...)
  }
}`,
      },
    ),
  },
  {
    slug: 'room-inspector',
    title: 'room-inspector',
    category: 'open-source',
    type: 'Kotlin Library',
    version: 'v1.0.4',
    description:
      'On-device debugging tool for Room databases. View and edit tables directly from your debug builds without rooting.',
    technologies: ['Kotlin', 'Room', 'Debug Tooling'],
    visualLabel: 'OSS_02',
    stars: '320',
    forks: '12',
    detail: summary(
      'An on-device database inspector built specifically for Android debug builds.',
      ['View Room tables directly on-device.', 'Edit records without rooting.', 'Keeps tooling isolated to debug builds.'],
      {
        metrics: [
          { value: '320', label: 'Stars' },
          { value: '12', label: 'Forks' },
        ],
      },
    ),
  },
  {
    slug: 'ktor-auth-bearer',
    title: 'ktor-auth-bearer',
    category: 'open-source',
    type: 'Kotlin Library',
    version: 'v0.9.1',
    description:
      'A Ktor client plugin for seamless OAuth2 bearer token refresh and authentication state management.',
    technologies: ['Kotlin', 'Ktor', 'OAuth2'],
    visualLabel: 'OSS_03',
    stars: '156',
    forks: '8',
    detail: summary(
      'A Ktor client plugin that centralizes bearer-token refresh and authentication state.',
      ['Refreshes OAuth2 bearer tokens.', 'Coordinates authentication state.', 'Integrates with Ktor client pipelines.'],
      {
        metrics: [
          { value: '156', label: 'Stars' },
          { value: '8', label: 'Forks' },
        ],
      },
    ),
  },
];

export const projectsByCategory = (category: ProjectCategory) =>
  projects.filter((project) => project.category === category);

export const projectBySlug = (slug?: string) =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) =>
  ['fintech-app', 'health-sdk'].includes(project.slug),
);
