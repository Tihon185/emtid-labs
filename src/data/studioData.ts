import { CapabilityItem, EngagementModel, ProductSpec } from '../types/studio';

export const STUDIO_INFO = {
  brand: 'EMTID Labs',
  founder: 'Tihon Mateushuk',
  email: 'hello@emtidlabs.com',
  location: 'Independent · Founder-led',
  availability: 'Project enquiries welcome',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Tihon185' },
  ],
};

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'amp',
    route: '/work/amp',
    name: 'Amp',
    tagline: 'A workout diary that keeps the context of every session close.',
    category: 'Fitness · Native Android',
    stage: 'Closed beta',
    platform: 'Android · Kotlin & Jetpack Compose',
    accentHex: '#C8FF00',
    summary:
      'Amp is a native Android workout diary designed to make the full training loop easier to manage: start a session, log sets, keep previous weights and reps close, record meals, then review training balance and consistency. The current beta build brings these everyday tasks into one focused app.',
    clientProof:
      'A native Android product in closed beta, built by EMTID Labs. The supplied screens show the current Home, Train, Workout Setup, Fuel, Stats, and Workout Diary experiences.',
    highlights: [
      { label: 'Core stack', value: 'Kotlin · Jetpack Compose' },
      { label: 'Product focus', value: 'Fast set logging & training history' },
      { label: 'Data direction', value: 'Local-first with offline support' },
    ],
    architecturePillars: [
      {
        title: 'Keep the last session close',
        detail:
          'Previous weights and reps stay close to the active logging flow, so the lifter can refer to the last session without digging through old entries.',
      },
      {
        title: 'See the training pattern',
        detail:
          'The diary and statistics bring session history, training volume, consistency, and muscle-group distribution into view.',
      },
      {
        title: 'More than heavier weights',
        detail:
          'Training distribution across muscle groups helps make imbalances easier to notice and gives the next session more context.',
      },
    ],
  },
  {
    id: 'zenith',
    route: '/work/zenith',
    name: 'Zenith',
    tagline: 'Choose one task, protect your focus time, and leave yourself a clear next step.',
    category: 'Productivity · Focus concept',
    stage: 'In development',
    platform: 'Digital product experiment',
    accentHex: '#A89BFF',
    summary:
      'Zenith explores a simple focus routine: choose one task, stay with it for a focused session, and leave a useful note for when you return. AI only belongs if it supports that routine instead of interrupting it.',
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
    tagline: 'Log meals with less effort and spot patterns in your everyday eating.',
    category: 'Nutrition · Product prototype',
    stage: 'Early prototype',
    platform: 'Product exploration',
    accentHex: '#DFA16F',
    summary:
      'Vitalis is an early prototype for simpler meal logging. The idea is to make it easier to record what you eat and notice patterns over time, without turning every meal into a data-entry task.',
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

export const STARTING_BUDGETS = [
  {
    id: 'discovery',
    index: '01',
    name: 'Product scope & MVP plan',
    price: '900 PLN',
    detail: 'A focused discovery, key user flows and a practical first-release scope.',
  },
  {
    id: 'landing',
    index: '02',
    name: 'Landing page',
    price: '2,200 PLN',
    detail: 'One focused page, responsive design, a clear contact path and basic technical SEO.',
  },
  {
    id: 'website',
    index: '03',
    name: 'Business website',
    price: '4,500 PLN',
    detail: 'Up to five pages, a tailored visual direction, contact forms and technical SEO.',
  },
  {
    id: 'automation',
    index: '04',
    name: 'Workflow automation',
    price: '1,500 PLN',
    detail: 'One straightforward process with up to two integrations, testing and handover.',
  },
  {
    id: 'android',
    index: '05',
    name: 'Native Android MVP',
    price: '18,000 PLN',
    detail: 'One platform and a tightly scoped first release. Backend and complex integrations are scoped separately.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Product Strategy & MVP',
    headline: 'Know what to build first.',
    description:
      'We help you get clear on the user, the problem, and the smallest useful first release — before time and budget go into features that can wait.',
    deliverables: [
      'Product brief and success criteria',
      'Core user journeys and priorities',
      'First-release scope and technical direction',
      'Prototype or implementation outline',
    ],
    timeline: 'Scope and priorities agreed before work begins',
    startingPrice: '900 PLN',
    accentHex: '#FFB7C5',
  },
  {
    id: 'design',
    index: '02',
    title: 'Websites & Web Products',
    headline: 'Make it easy to see why someone should choose you.',
    description:
      'We design and build responsive websites and web interfaces that explain your offer clearly, load quickly, and make the next step obvious.',
    deliverables: [
      'Clear page structure and content',
      'Responsive interface and design system',
      'React frontend and custom interactions',
      'Motion, 3D details & deployment support',
    ],
    timeline: 'Up to five pages in the starting scope',
    startingPrice: '2,200 PLN',
    accentHex: '#A89BFF',
  },
  {
    id: 'android',
    index: '03',
    title: 'Native Android Apps',
    headline: 'Put the product in people’s hands.',
    description:
      'We build native Android apps with Kotlin and Jetpack Compose, with straightforward flows, reliable local data, and careful handling of offline and loading states.',
    deliverables: [
      'Kotlin and Jetpack Compose interfaces',
      'Navigation and core user flows',
      'Local data and API integration',
      'Device testing and release preparation',
    ],
    timeline: 'One platform · tightly scoped first release',
    startingPrice: '18,000 PLN',
    accentHex: '#C8FF00',
  },
  {
    id: 'ai',
    index: '04',
    title: 'AI & Workflow Automation',
    headline: 'Give repetitive work back to your team.',
    description:
      'We connect AI to specific tasks — like sorting requests, extracting details, and drafting summaries — so routine work takes less time without hiding important decisions.',
    deliverables: [
      'Workflow review and automation plan',
      'AI and API integration plan',
      'Structured data extraction and summaries',
      'Human review and clear failure handling',
    ],
    timeline: 'One workflow · up to two integrations',
    startingPrice: '1,500 PLN',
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
      'We start with the actual problem, who it affects, and which part is worth solving first. Together, we turn that into a clear brief and a realistic first-release scope.',
    outcomes: [
      'A clear product brief',
      'Priorities for the first release',
      'A prototype or practical build plan',
    ],
  },
  {
    id: 'mvp',
    index: '02',
    title: 'Website or Product Build',
    duration: 'PROJECT DELIVERY',
    idealFor: 'Small teams ready to launch a website, Android app, or focused digital product',
    description:
      'We design and build the agreed website or product in clear stages. You see the work as it takes shape, give feedback early, and get a working build plus a clear handover.',
    outcomes: [
      'Scope and milestones agreed upfront',
      'Design and development in one workflow',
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
      'Once the first version is live, we can help with the next useful improvements: new features, integrations, interface fixes, or technical cleanup.',
    outcomes: [
      'A prioritized list of next steps',
      'Small, reviewable improvements',
      'A direct line to the person building',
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
