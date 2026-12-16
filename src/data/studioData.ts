import { CapabilityItem, EngagementModel, ProductSpec } from '../types/studio';

export const STUDIO_INFO = {
  brand: 'EMTID Labs',
  founder: 'Tihon Mateushuk',
  email: 'hello@emtidlabs.com',
  location: 'Based in Europe · Working Worldwide',
  availability: 'Booking selected client projects for 2027',
  socials: [
    { label: 'X / Twitter', href: 'https://x.com/emtidlabs' },
    { label: 'GitHub', href: 'https://github.com/Tihon185' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/emtidlabs' },
  ],
};

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'amp',
    route: '/work/amp',
    name: 'Amp',
    tagline: 'A faster, clearer workout diary for people who train with intent.',
    category: 'Fitness · Native Android',
    stage: 'Closed beta preparation',
    platform: 'Android · Kotlin & Jetpack Compose',
    accentHex: '#C8FF00',
    summary:
      'Amp is a workout diary built around the moments that matter in the gym: recording sets quickly, remembering previous working weights, and seeing how training changes over time. Its direction is to make progress easier to understand—not reduce every decision to adding more weight.',
    clientProof:
      'A founder-built product study in fast input, clear training history, useful statistics, and an offline-capable mobile experience.',
    highlights: [
      { label: 'Core stack', value: 'Kotlin · Jetpack Compose' },
      { label: 'Product focus', value: 'Fast set logging & training history' },
      { label: 'Data direction', value: 'Local-first with offline support' },
    ],
    architecturePillars: [
      {
        title: 'Training context',
        detail:
          'Previous weights and reps are kept close to the active logging flow, reducing the need to search through old sessions between sets.',
      },
      {
        title: 'Progress you can read',
        detail:
          'Session history and statistics are designed to make changes over time easier to notice and compare.',
      },
      {
        title: 'Better training decisions',
        detail:
          'The product direction looks beyond simply lifting heavier: it aims to help people spot areas that receive too much or too little attention.',
      },
    ],
  },
  {
    id: 'zenith',
    route: '/work/zenith',
    name: 'Zenith',
    tagline: 'A quieter focus tool built around one clear intention at a time.',
    category: 'Productivity · Focus concept',
    stage: 'In development',
    platform: 'Digital product experiment',
    accentHex: '#A89BFF',
    summary:
      'Zenith explores a more deliberate focus session: choose one intention, protect a stretch of attention, and leave a useful note for the next session. AI is considered as a supporting layer—not another chat surface competing for attention.',
    clientProof:
      'A product-thinking study in narrowing a complex productivity problem into a simple, understandable core loop.',
    highlights: [
      { label: 'Product focus', value: 'Single-task focus sessions' },
      { label: 'Core loop', value: 'Intention · Focus · Continuity' },
      { label: 'Stage', value: 'In development' },
    ],
    architecturePillars: [
      {
        title: 'One active intention',
        detail:
          'The experience starts with one chosen priority, keeping the active session clear instead of showing another large task dashboard.',
      },
      {
        title: 'AI with a defined role',
        detail:
          'The concept explores where contextual assistance can reduce friction without interrupting the work itself.',
      },
      {
        title: 'A clean return',
        detail:
          'A short next-step note is intended to make it easier to resume work after a break or on another day.',
      },
    ],
  },
  {
    id: 'vitalis',
    route: '/work/vitalis',
    name: 'Vitalis',
    tagline: 'A more practical approach to everyday nutrition awareness.',
    category: 'Nutrition · Product prototype',
    stage: 'Early prototype',
    platform: 'Product exploration',
    accentHex: '#DFA16F',
    summary:
      'Vitalis explores lightweight meal capture and useful nutrition patterns without turning every meal into a demanding data-entry task. The prototype direction puts consistency and understandable feedback ahead of obsessive precision.',
    clientProof:
      'An early product exploration in simplifying personal data and presenting AI-assisted insights in a more approachable interface.',
    highlights: [
      { label: 'Product focus', value: 'Lightweight nutrition tracking' },
      { label: 'Design goal', value: 'Patterns over perfection' },
      { label: 'Stage', value: 'Early prototype' },
    ],
    architecturePillars: [
      {
        title: 'Lightweight capture',
        detail:
          'The concept looks for ways to record meals with less effort than detailed manual food diaries.',
      },
      {
        title: 'Patterns over single entries',
        detail:
          'The experience is oriented around recurring habits and trends rather than judging an isolated meal.',
      },
      {
        title: 'Understandable assistance',
        detail:
          'AI-supported summaries should make their reasoning clear and remain grounded in the information a person has logged.',
      },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Product Discovery & MVP Scoping',
    headline: 'Turn an early idea into a clear first release.',
    description:
      'Clarify the user, the problem, and the smallest useful version of the product. Map the core journeys and agree what belongs in the first release before implementation begins.',
    deliverables: [
      'Product brief & success criteria',
      'User journeys and feature priorities',
      'MVP scope and technical direction',
      'Prototype or implementation outline',
    ],
    timeline: 'Defined per project',
    accentHex: '#FFB7C5',
  },
  {
    id: 'design',
    index: '02',
    title: 'Web Design & Development',
    headline: 'A thoughtful website with a clear job to do.',
    description:
      'Design and build marketing websites, product pages, and custom web experiences with a consistent visual system, responsive layouts, and motion that supports the message.',
    deliverables: [
      'Website structure & page content',
      'Responsive UI and design system',
      'React frontends and custom interactions',
      'Motion, 3D details & deployment support',
    ],
    timeline: 'Scope agreed before start',
    accentHex: '#A89BFF',
  },
  {
    id: 'android',
    index: '03',
    title: 'Native Android Applications',
    headline: 'Mobile products designed for real daily use.',
    description:
      'Plan and build Android applications with Kotlin and Jetpack Compose, focusing on clear interaction patterns, maintainable architecture, and thoughtful handling of offline and loading states.',
    deliverables: [
      'Kotlin & Jetpack Compose interfaces',
      'Navigation and core user flows',
      'Local persistence and API integration',
      'Device testing and release preparation',
    ],
    timeline: 'Milestones agreed per scope',
    accentHex: '#C8FF00',
  },
  {
    id: 'ai',
    index: '04',
    title: 'AI Integrations & Automations',
    headline: 'Use AI where it removes real, repetitive work.',
    description:
      'Identify workflows that are slow or repetitive, then explore focused AI integrations and automations. The aim is practical assistance with clear inputs, outputs, review points, and operating limits.',
    deliverables: [
      'Workflow review and automation map',
      'LLM/API integration plan',
      'Structured extraction and summaries',
      'Human review and failure-state design',
    ],
    timeline: 'Defined after discovery',
    accentHex: '#83CBC3',
  },
];

export const ENGAGEMENTS: EngagementModel[] = [
  {
    id: 'sprint',
    index: '01',
    title: 'Discovery & Prototype',
    duration: 'CLEAR SCOPE',
    idealFor: 'Founders who need to validate an idea before committing to a full build',
    description:
      'Work through the problem, target user, core flow, and first-release boundaries. Depending on the project, the outcome can be a product brief, clickable prototype, or a practical build plan.',
    outcomes: [
      'A focused product definition',
      'Prioritized first-release scope',
      'Prototype or technical direction',
    ],
  },
  {
    id: 'mvp',
    index: '02',
    title: 'Website or Product Build',
    duration: 'PROJECT DELIVERY',
    idealFor: 'Small teams ready to launch a website, Android app, or focused digital product',
    description:
      'Design and build the agreed experience with clear milestones and regular reviews. The scope, dependencies, and delivery plan are set before implementation begins.',
    outcomes: [
      'A defined and documented scope',
      'Design and implementation in one workflow',
      'Testing, deployment, and handover',
    ],
  },
  {
    id: 'partner',
    index: '03',
    title: 'Ongoing Product Support',
    duration: 'CONTINUOUS WORK',
    idealFor: 'Teams that need help improving an existing product after launch',
    description:
      'Continue with feature development, interface improvements, integrations, or technical refinement through an agreed set of priorities and working capacity.',
    outcomes: [
      'A shared, prioritized backlog',
      'Incremental improvements and releases',
      'Direct communication with the builder',
    ],
  },
];

export const CLIENT_OUTCOMES = [
  {
    metric: 'Direct',
    label: 'Work with the founder',
    detail: 'You speak with the person shaping the scope and building the product—without account-management layers.',
  },
  {
    metric: 'Focused',
    label: 'Scope before software',
    detail: 'The problem, priorities, and first-release boundaries are made clear before implementation starts.',
  },
  {
    metric: 'Practical',
    label: 'Built around real use',
    detail: 'Design and engineering decisions are tied to the people using the product and the job it needs to do.',
  },
];
