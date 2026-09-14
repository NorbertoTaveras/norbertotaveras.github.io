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
    slug: 'coop-live',
    title: 'Co-op Live',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official event companion for Co-op Live, bringing mobile tickets, event discovery, venue navigation, and live updates into one experience.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Ticketmaster', 'MVVM / MVI'],
    homeTechnologies: ['Kotlin', 'Compose', 'Ticketmaster'],
    visualLabel: 'Co-op Live Android app',
    impact: '100K+ Downloads',
    artwork: {
      screen: '/work/coop-live/screen.png',
      icon: '/work/coop-live/icon.png',
      alt: 'Co-op Live app showing featured events and venue services',
      accent: 'cyan',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.cooplive',
    detail: {
      kind: 'case-study',
      title: 'Co-op Live — Venue Experience Platform',
      summary:
        'Building and supporting the official Android companion for Co-op Live, connecting mobile ticketing, event discovery, venue navigation, and real-time guest information in one production experience.',
      role: 'Senior Android Engineer',
      timeline: 'Everi · 2022 — Present',
      platform: 'Android (Native)',
      team: 'Cross-functional',
      challenge:
        'A major live-entertainment venue needs its mobile experience to work across the entire guest journey: discovering an event, retrieving and transferring tickets, planning travel, navigating the arena, and receiving timely updates. Those flows depend on several external and internal services, so the Android application had to keep a coherent user experience while integrating ticketing, venue content, messaging, and account functionality.',
      approach:
        'The application was structured as a native Kotlin client with Jetpack Compose and state-driven MVVM/MVI patterns. Presentation, use-case, repository, and integration responsibilities were separated so product flows could evolve without coupling the UI directly to Ticketmaster or other platform SDKs.',
      decisions: [
        {
          title: 'State-driven Compose UI',
          description:
            'Modeled screens around observable state and explicit user actions, keeping event, ticket, and venue experiences predictable as asynchronous data changes.',
        },
        {
          title: 'Layered feature architecture',
          description:
            'Used MVVM/MVI, use cases, repositories, and dependency injection to separate presentation logic from data and platform integrations.',
        },
        {
          title: 'Isolated ticketing integration',
          description:
            'Kept Ticketmaster SDK concerns at the integration boundary so ticket access and account flows did not leak vendor-specific behavior throughout the app.',
        },
        {
          title: 'Reusable platform services',
          description:
            'Applied shared Android components and established integrations for networking, image loading, analytics, and guest messaging across the application.',
        },
      ],
      implementation:
        'The production implementation combines Kotlin and Jetpack Compose with Ticketmaster, Retrofit, Firebase, Coil, and Airship. The main user journeys cover mobile ticket access and transfer, event listings, travel and parking information, in-venue facilities, concessions and merchandise discovery, profile functionality, notifications, and exclusive event experiences.',
      diagramLabel: 'Co-op Live application architecture',
      architectureLayers: [
        'Jetpack Compose UI',
        'MVVM / MVI State',
        'Use Cases',
        'Repositories',
        'Ticketing · Venue · Engagement Services',
      ],
      results:
        'Co-op Live now has a single official Android destination for the full event journey, from pre-visit planning and mobile entry through in-venue information and post-purchase experiences. The public Google Play listing reports more than 100K downloads.',
      metrics: [
        { value: '100K+', label: 'Google Play Downloads' },
        { value: 'API 26+', label: 'Android Support' },
        { value: 'Official', label: 'Arena Companion' },
      ],
      lessons:
        'In venue applications, third-party integrations are part of the core product experience rather than peripheral dependencies. Keeping those SDK boundaries isolated, making UI state explicit, and building shared components creates room to modernize the product without destabilizing high-stakes ticket and event-day flows.',
    },
  },
  {
    slug: 'suns-matchup-center',
    title: 'Suns • Mercury • Matchup Center',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'A multi-mode sports and arena companion for Phoenix Suns, Phoenix Mercury, and Matchup Center fans, combining live content, tickets, wallet, and venue services.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Ticketmaster'],
    homeTechnologies: ['Kotlin', 'Compose', 'Hilt'],
    visualLabel: 'Suns, Mercury, and Matchup Center Android app',
    impact: '100K+ Downloads',
    artwork: {
      screen: '/work/suns/screen.png',
      icon: '/work/suns/icon.png',
      alt: 'Suns app home screen with live game information and team content',
      accent: 'orange',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.yinzcam.nba.suns',
    detail: {
      kind: 'case-study',
      title: 'Suns • Mercury • Matchup Center — Multi-Mode Fan Platform',
      summary:
        'Building and supporting a unified Android experience for Phoenix Suns basketball, Phoenix Mercury basketball, and live events at Mortgage Matchup Center—all within one configurable application.',
      role: 'Senior Android Engineer',
      timeline: 'Everi · 2022 — Present',
      platform: 'Android (Native)',
      team: 'Cross-functional',
      challenge:
        'The application serves three related but distinct experiences: an NBA team, a WNBA team, and a major event venue. Each mode needs its own identity, content, schedules, and calls to action while sharing account, ticketing, navigation, commerce, and platform foundations. The Android product therefore had to feel tailored in every mode without becoming three separate applications to build, release, and maintain.',
      approach:
        'The app was treated as a shared native platform with configurable experience modes. Kotlin and Jetpack Compose provide the UI foundation, while MVVM/MVI state management, use cases, repositories, and dependency injection separate reusable product capabilities from mode-specific content and presentation.',
      decisions: [
        {
          title: 'One app, three experience modes',
          description:
            'Used a shared application shell with mode-aware state and presentation so fans can move between Suns, Mercury, and Matchup Center experiences without duplicating core functionality.',
        },
        {
          title: 'State-driven Compose UI',
          description:
            'Represented live games, schedules, stories, team content, and account state through explicit UI models that Compose can render consistently as data changes.',
        },
        {
          title: 'Identity and ticketing boundaries',
          description:
            'Kept PHX ID and Ticketmaster Ignite integrations behind dedicated layers to support mobile ticket access, account linking, transfers, and event purchases without coupling vendor behavior to screens.',
        },
        {
          title: 'Composable engagement services',
          description:
            'Integrated messaging, location, interactive content, and storytelling capabilities as platform services that can be reused across team and venue modes.',
        },
      ],
      implementation:
        'The production Android stack combines Kotlin, Jetpack Compose, Hilt, Retrofit, Firebase, Ticketmaster Ignite, Airship, Rover, LiveLike, Storyteller, Bluedot, and image-loading libraries. User journeys include live scores and statistics, team and player content, schedules, mobile tickets, PHX ID and wallet functionality, in-venue purchasing, maps and concessions, notifications, rewards, and profile personalization.',
      diagramLabel: 'Suns, Mercury, and Matchup Center application architecture',
      architectureLayers: [
        'Compose Multi-Mode UI',
        'MVVM / MVI State',
        'Use Cases',
        'Repositories',
        'Ticketing · Content · Venue Services',
      ],
      results:
        'The result is one official Android destination spanning NBA, WNBA, and arena event experiences. Fans can switch modes while retaining access to shared identity, tickets, venue services, and personalized content. The public Google Play listing reports more than 100K downloads.',
      metrics: [
        { value: '100K+', label: 'Google Play Downloads' },
        { value: '3', label: 'Experience Modes' },
        { value: 'Official', label: 'Fan & Venue App' },
      ],
      lessons:
        'A multi-brand product stays maintainable when variation is modeled as configuration and state rather than duplicated screens. Shared architectural boundaries make core ticketing, identity, and venue capabilities reusable, while a flexible presentation layer preserves the distinct identity and priorities of each team and event experience.',
    },
  },
  {
    slug: 'inter-miami-nu-stadium',
    title: 'Inter Miami + Nu Stadium',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'An all-in-one club and stadium experience featuring live match coverage, exclusive content, mobile tickets, wallet, parking, and dedicated Nu Stadium event tools.',
    technologies: ['Android', 'Live Match Center', 'Mobile Ticketing'],
    catalogTechnologies: ['Android', 'Live Scores', 'Ticketing'],
    visualLabel: 'Inter Miami and Nu Stadium Android app',
    catalogVisualLabel: 'Inter Miami and Nu Stadium app preview',
    impact: '100K+ Downloads',
    artwork: {
      screen: '/work/inter-miami/screen.jpg',
      icon: '/work/inter-miami/icon.png',
      alt: 'Inter Miami and Nu Stadium app interface',
      accent: 'pink',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.intermiamicf.androidapp',
    detail: summary(
      'A unified mobile destination for Inter Miami CF supporters and visitors attending events at Nu Stadium.',
      [
        'Delivers live scores, fixtures, standings, match updates, and exclusive club content.',
        'Provides a dedicated Nu Stadium mode for events, parking, directions, and venue information.',
        'Supports mobile ticket purchase, management, transfer, wallet access, and matchday experiences.',
      ],
      { metrics: [{ value: '100K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'detroit-pistons',
    title: 'Detroit Pistons',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Detroit Pistons mobile experience, combining live game coverage, team content, season-ticket management, streaming, and fan benefits.',
    technologies: ['Android', 'Live Game Data', 'Mobile Ticketing'],
    catalogTechnologies: ['Android', 'Live Stats', 'Ticketing'],
    visualLabel: 'Detroit Pistons Android app',
    catalogVisualLabel: 'Detroit Pistons app preview',
    impact: '100K+ Downloads',
    artwork: {
      screen: '/work/detroit-pistons/screen.jpg',
      icon: '/work/detroit-pistons/icon.png',
      alt: 'Detroit Pistons app showing team content and schedule information',
      accent: 'blue',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.b3connect.dmf.pistons',
    detail: summary(
      'The official Android destination for Detroit Pistons game coverage, team content, tickets, and arena experiences.',
      [
        'Combines live radio, game updates, statistics, standings, and player information.',
        'Supports season-ticket access, mobile entry, ticket transfers, and account activity.',
        'Surfaces schedules, video, news, photo galleries, promotions, and personalized notifications.',
      ],
      { metrics: [{ value: '100K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'bruins-td-garden',
    title: 'Bruins+TD Garden',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'A combined mobile experience for the Boston Bruins, TD Garden, and The Hub on Causeway, bringing team news, exclusive content, and venue announcements together.',
    technologies: ['Android', 'Team Content', 'Venue Experience'],
    catalogTechnologies: ['Android', 'NHL Content', 'Venue Events'],
    visualLabel: 'Bruins and TD Garden Android app',
    catalogVisualLabel: 'Bruins and TD Garden app preview',
    impact: '50K+ Downloads',
    artwork: {
      screen: '/work/bruins-td-garden/screen.jpg',
      icon: '/work/bruins-td-garden/icon.png',
      alt: 'Bruins and TD Garden app showing hockey news and team content',
      accent: 'gold',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.tdgardenhub.android',
    detail: summary(
      'The official mobile home for Boston Bruins content, TD Garden announcements, and The Hub on Causeway.',
      [
        'Brings Boston Bruins news and exclusive team content into one mobile destination.',
        'Surfaces TD Garden concert announcements and venue information.',
        'Connects the NHL team, arena, and surrounding entertainment district in a shared experience.',
      ],
      { metrics: [{ value: '50K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'vegas-golden-knights',
    title: 'Vegas Golden Knights',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Vegas Golden Knights mobile home for live game coverage, team content, tickets, arena guidance, shopping, and interactive fan experiences.',
    technologies: ['Android', 'Live Game Data', 'Mobile Ticketing'],
    visualLabel: 'Vegas Golden Knights Android app',
    impact: '5K+ Downloads',
    artwork: {
      screen: '/work/vegas-golden-knights/screen.jpg',
      icon: '/work/vegas-golden-knights/icon.png',
      alt: 'Vegas Golden Knights app showing game and team content',
      accent: 'gold',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.vegasgoldenknights.mobile',
    detail: summary(
      'The official Android destination for Vegas Golden Knights news, game-day information, tickets, and fan engagement.',
      [
        'Follows games with live updates, notifications, schedules, rosters, statistics, and standings.',
        'Supports ticket management, parking, directions, arena maps, and other T-Mobile Arena game-day needs.',
        'Brings together team articles, video, merchandise, an interactive game center, and fan leaderboard.',
      ],
      { metrics: [{ value: '5K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 't-mobile-arena',
    title: 'T-Mobile Arena',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official venue companion for T-Mobile Arena, covering upcoming entertainment, tickets, premium seating, food and beverage, maps, and parking.',
    technologies: ['Android', 'Venue Events', 'Interactive Maps'],
    visualLabel: 'T-Mobile Arena Android app',
    impact: '1K+ Downloads',
    artwork: {
      screen: '/work/t-mobile-arena/screen.jpg',
      icon: '/work/t-mobile-arena/icon.png',
      alt: 'T-Mobile Arena app welcome screen and venue tools',
      accent: 'pink',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.lasvegasarena.TMobile',
    detail: summary(
      'The official Android guide to events and guest services at T-Mobile Arena on the Las Vegas Strip.',
      [
        'Surfaces current venue announcements, upcoming events, entertainment, and special offers.',
        'Provides access to event tickets and premium-seating information.',
        'Helps guests find food and beverage options, parking information, and destinations through interactive concourse maps.',
      ],
      { metrics: [{ value: '1K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'las-vegas-ballpark',
    title: 'Las Vegas Ballpark',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Las Vegas Ballpark and Aviators app for tickets, special events, digital wallet purchases, venue maps, team content, and merchandise.',
    technologies: ['Android', 'Mobile Ticketing', 'Digital Wallet'],
    visualLabel: 'Las Vegas Ballpark Android app',
    impact: '10K+ Downloads',
    artwork: {
      screen: '/work/las-vegas-ballpark/screen.png',
      icon: '/work/las-vegas-ballpark/icon.png',
      alt: 'Las Vegas Ballpark app promotional screen',
      accent: 'blue',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.lvballpark.android',
    detail: summary(
      'The official Android companion for Las Vegas Ballpark events and Las Vegas Aviators baseball.',
      [
        'Supports ticket purchase, mobile entry, ticket management, and transfers for games and special events.',
        'Includes a digital wallet for concession and retail purchases inside the ballpark.',
        'Combines the event calendar, interactive food and beverage map, exclusive content, and team-store access.',
      ],
      { metrics: [{ value: '10K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'churchill-downs',
    title: 'Churchill Downs',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'A race-day companion for Churchill Downs with mobile tickets, daily race schedules, contender content, live updates, and facility wayfinding.',
    technologies: ['Android', 'Mobile Ticketing', 'Wayfinding'],
    visualLabel: 'Churchill Downs Android app',
    impact: '10K+ Downloads',
    artwork: {
      screen: '/work/churchill-downs/screen.jpg',
      icon: '/work/churchill-downs/icon.png',
      alt: 'Churchill Downs app launch screen',
      accent: 'green',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.churchilldowns',
    detail: summary(
      'A streamlined Android experience for tickets, schedules, navigation, and race-day information at Churchill Downs.',
      [
        'Supports scanning, transferring, reselling, and saving race-day tickets to a mobile wallet.',
        'Provides the day’s race schedule and content about leading contenders.',
        'Includes facility wayfinding with turn-by-turn directions and essential live race-day updates.',
      ],
      { metrics: [{ value: '10K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'breeders-cup',
    title: 'Breeders’ Cup',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Breeders’ Cup companion for Championship race livestreams, results, breaking news, exclusive content, contests, and ticket management.',
    technologies: ['Android', 'Live Streaming', 'Mobile Ticketing'],
    visualLabel: 'Breeders’ Cup Android app',
    impact: '10K+ Downloads',
    artwork: {
      screen: '/work/breeders-cup/screen.png',
      icon: '/work/breeders-cup/icon.png',
      alt: 'Breeders’ Cup app promotional screen',
      accent: 'purple',
      detailFit: 'contain',
      width: 137,
      height: 296,
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.yinzcam.venues.breederscup',
    detail: summary(
      'The official Android destination for Breeders’ Cup Championship coverage, tickets, and race-day content.',
      [
        'Streams all Championship races with multiple viewing feeds and supporting live programming.',
        'Supports buying, managing, and transferring tickets through Account Manager.',
        'Delivers real-time news, race results, insider video, contests, and custom event notifications.',
      ],
      { metrics: [{ value: '10K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'santa-anita-park',
    title: 'Santa Anita Park',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'A mobile companion for Santa Anita Park with tickets, venue directions, dining, promotions, events, and optional on-site wagering access for eligible guests.',
    technologies: ['Android', 'Venue Guide', 'Mobile Ticketing'],
    visualLabel: 'Santa Anita Park Android app',
    impact: '5+ Downloads',
    artwork: {
      screen: '/work/santa-anita-park/screen.webp',
      icon: '/work/santa-anita-park/icon.webp',
      alt: 'Santa Anita Park app venue home screen',
      accent: 'cyan',
      detailFit: 'contain',
      width: 333,
      height: 592,
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.venue.santaanita',
    detail: summary(
      'An Android guide to the Santa Anita Park race-day and venue experience in Arcadia, California.',
      [
        'Provides mobile ticket access, directions, venue maps, events, and promotions.',
        'Helps guests discover restaurants, trackside dining, and other on-site destinations.',
        'Offers optional access to wagering services for eligible adults when physically located at the licensed California facility.',
      ],
      { metrics: [{ value: '5+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'lafc-bmo',
    title: 'LAFC | BMO',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'A two-mode experience for LAFC matchdays and BMO Stadium events, combining tickets, team content, live information, maps, concessions, and venue guidance.',
    technologies: ['Android', 'Experience Modes', 'Mobile Ticketing'],
    visualLabel: 'LAFC and BMO Stadium Android app',
    impact: '10K+ Downloads',
    artwork: {
      screen: '/work/lafc-bmo/screen.png',
      icon: '/work/lafc-bmo/icon.png',
      alt: 'LAFC and BMO Stadium app promotional screen',
      accent: 'gold',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.lafc',
    detail: summary(
      'A unified Android application with dedicated modes for LAFC supporters and BMO Stadium event guests.',
      [
        'Switches between LAFC matchday and BMO Stadium concerts, shows, and entertainment.',
        'Combines ticket management with club news, roster information, statistics, standings, and exclusive video.',
        'Uses interactive maps to guide guests to parking, seats, restrooms, merchandise, concessions, and retail checkout.',
      ],
      { metrics: [{ value: '10K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'islanders-ubs-arena',
    title: 'New York Islanders + UBS Arena',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Islanders and UBS Arena experience for team coverage, live scores and radio, tickets, member services, venue events, transportation, and parking.',
    technologies: ['Android', 'NHL Content', 'Arena Experience'],
    visualLabel: 'New York Islanders and UBS Arena Android app',
    impact: '10K+ Downloads',
    artwork: {
      screen: '/work/islanders-ubs-arena/screen.png',
      icon: '/work/islanders-ubs-arena/icon.png',
      alt: 'New York Islanders and UBS Arena app interface',
      accent: 'blue',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.islanders',
    detail: summary(
      'The official Android destination for New York Islanders fandom and trips to UBS Arena.',
      [
        'Delivers team news, video, schedules, rosters, standings, NHL scores, real-time statistics, and live game radio.',
        'Supports mobile tickets, Ticketmaster Account Manager, the Season Ticket Member Hub, shopping, and personalized notifications.',
        'Adds UBS Arena events, transportation, parking, maps, presales, and venue-specific announcements.',
      ],
      { metrics: [{ value: '10K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'red-bull-new-york',
    title: 'Red Bull New York',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Red Bull New York app for tickets, MLS club news, mobile ordering, and a dedicated Sports Illustrated Stadium matchday mode.',
    technologies: ['Android', 'MLS Content', 'Stadium Mode'],
    visualLabel: 'Red Bull New York Android app',
    impact: '10K+ Downloads',
    artwork: {
      screen: '/work/red-bull-new-york/screen.png',
      icon: '/work/red-bull-new-york/icon.png',
      alt: 'Red Bull New York app showing club news',
      accent: 'red',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.redbulls',
    detail: summary(
      'The official Android experience connecting Red Bull New York supporters with the club and Sports Illustrated Stadium.',
      [
        'Keeps supporters current with official club news and team content.',
        'Provides access to mobile tickets and matchday information.',
        'Adds mobile ordering and a dedicated stadium mode for an enhanced on-site experience.',
      ],
      { metrics: [{ value: '10K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'angel-city-fc',
    title: 'Angel City FC',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Angel City FC experience for club news, schedules, highlights, live scores, standings, mobile tickets, gear, and matchday information.',
    technologies: ['Android', 'Live Scores', 'Mobile Ticketing'],
    visualLabel: 'Angel City FC Android app',
    impact: '5K+ Downloads',
    artwork: {
      screen: '/work/angel-city-fc/screen.png',
      icon: '/work/angel-city-fc/icon.png',
      alt: 'Angel City FC app showing latest news and tickets',
      accent: 'pink',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.acfc',
    detail: summary(
      'The official Android home for Angel City FC news, match coverage, tickets, and supporter content.',
      [
        'Surfaces club news, schedules, match highlights, live scores, standings, and community initiatives.',
        'Supports digital ticket access and management for stadium entry.',
        'Provides matchday information, live notifications, merchandise, and app-exclusive promotions and sweepstakes.',
      ],
      { metrics: [{ value: '5K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'blue-bombers',
    title: 'Blue Bombers',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Winnipeg Blue Bombers experience for tickets, live scores, team news, statistics, podcasts, exclusive coverage, and game-day guidance.',
    technologies: ['Android', 'CFL Live Data', 'Mobile Ticketing'],
    visualLabel: 'Winnipeg Blue Bombers Android app',
    impact: '10K+ Downloads',
    artwork: {
      screen: '/work/blue-bombers/screen.jpg',
      icon: '/work/blue-bombers/icon.png',
      alt: 'Blue Bombers app showing team news and Ticket Central',
      accent: 'blue',
      detailFit: 'contain',
      width: 167,
      height: 296,
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.smoothpay.bluebombers',
    detail: summary(
      'The official Android home for Winnipeg Blue Bombers football, tickets, live coverage, and game-day information.',
      [
        'Supports buying, managing, and scanning tickets through Ticketmaster single sign-on.',
        'Delivers live scores, play-by-play action, real-time notifications, schedules, CFL standings, and player statistics.',
        'Combines news, video, highlights, podcasts, exclusive coverage, and a Princess Auto Stadium guide for directions, parking, and concessions.',
      ],
      { metrics: [{ value: '10K+', label: 'Google Play Downloads' }] },
    ),
  },
  {
    slug: 'belmont-park',
    title: 'Belmont Park',
    category: 'professional',
    type: 'Android App',
    role: 'Senior Android Engineer',
    description:
      'The official Belmont Park companion for racing, live entertainment, tickets, schedules, dining, venue navigation, and real-time event information.',
    technologies: ['Android', 'Live Racing', 'Venue Experience'],
    visualLabel: 'Belmont Park Android app',
    impact: '0+ Downloads',
    artwork: {
      screen: '/work/belmont-park/screen.jpg',
      icon: '/work/belmont-park/icon.png',
      alt: 'Belmont Park app promotional screen',
      accent: 'green',
      detailFit: 'contain',
    },
    storeUrl: 'https://play.google.com/store/apps/details?hl=en_US&id=com.nyra.belmontpark',
    detail: summary(
      'The official Android guide to racing, entertainment, hospitality, and live experiences at Belmont Park.',
      [
        'Supports buying and managing tickets for race days, concerts, festivals, and other live events.',
        'Surfaces race schedules, entries, results, event information, exclusive offers, and real-time notifications.',
        'Provides venue maps, parking and guest services, plus dining, hospitality, and premium-experience information.',
      ],
      { metrics: [{ value: '0+', label: 'Google Play Downloads' }] },
    ),
  },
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
    homeDescription:
      'Complete migration to Jetpack Compose, reducing app size by 15% and increasing frame rate to a stable 60fps across all devices.',
    homeTechnologies: ['Compose', 'Coroutines', 'Clean Arch'],
    catalogDescription: 'Complete migration to Jetpack Compose, establishing a new modular architecture.',
    catalogTechnologies: ['Compose', 'Coroutines', 'Clean Arch'],
    catalogVisualLabel: 'Global Fintech App Screenshot',
    catalogHidden: true,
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
            'Transitioned from manual DI / legacy Dagger to Hilt for scoped component management.',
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
    homeDescription:
      'Built a robust background SDK for collecting biometric data with minimal battery impact, currently used by 3 partner apps.',
    homeTechnologies: ['Kotlin', 'WorkManager', 'SDK'],
    catalogDescription: 'Built robust background SDK for collecting biometric data with minimal battery impact.',
    catalogTechnologies: ['Kotlin', 'WorkManager', 'BLE'],
    catalogVisualLabel: 'Health Monitoring SDK Screenshot',
    catalogHidden: true,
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
    catalogHidden: true,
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
    catalogHidden: true,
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
    catalogHidden: true,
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
    catalogHidden: true,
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
    slug: 'lantern',
    title: 'lantern',
    category: 'open-source',
    type: 'Android SDK',
    description: 'A modular Android foundation SDK for common app infrastructure.',
    technologies: ['Kotlin', 'Coroutines', 'Flow', 'Maven Central'],
    visualLabel: 'Modular Android Foundation SDK',
    version: 'v0.2.0',
    stars: '0',
    forks: '0',
    repositoryUrl: 'https://github.com/NorbertoTaveras/lantern',
    documentationUrl: 'https://norbertotaveras.github.io/lantern/',
    detail: summary(
      'A Kotlin-first collection of focused Android modules for reusable product infrastructure.',
      [
        'Keeps provider-neutral contracts separate from Firebase, Google, OkHttp, and WorkManager integrations.',
        'Provides small modules for authentication, storage, networking, configuration, notifications, analytics, and app utilities.',
        'Uses coroutines, Flow, typed models, and explicit result handling across its public APIs.',
        'Publishes stable releases to Maven Central with public guides and generated API documentation.',
      ],
      {
        codeSnippet: `implementation("io.github.norbertotaveras.lantern:lantern-core:<version>")`,
      },
    ),
  },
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
    catalogHidden: true,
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
    catalogHidden: true,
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
    catalogHidden: true,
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
  ['coop-live', 'suns-matchup-center'].includes(project.slug),
);

export const moreProfessionalProjects = projects.filter((project) =>
  ['inter-miami-nu-stadium', 'detroit-pistons', 'bruins-td-garden'].includes(project.slug),
);
