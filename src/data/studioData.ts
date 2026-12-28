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
    id: 'detailing',
    route: '/work/detailing',
    name: 'TWins Detailing',
    tagline: 'A premium detailing website that turns service interest into a clearer quote.',
    category: 'Automotive · Client website',
    stage: 'Client project · MVP',
    platform: 'Website · React, TypeScript & Vite',
    accentHex: '#F0161D',
    summary:
      'A dark, editorial website for a Warsaw detailing studio. The experience brings paint correction, PPF, ceramic coating and interior care into a structured service catalogue, pairs the offer with before/after case material, and guides visitors through a vehicle-aware estimate instead of leaving them to ask for every price manually.',
    clientProof:
      'Prepared for a Polish detailing studio and translated into English for this portfolio. The source project includes EN, PL and RU content. The current repository is an MVP/demo: calculator interactions and lead records are local to the browser; live server-side lead delivery, notifications and calendar booking are identified as future production work.',
    highlights: [
      { label: 'Market', value: 'Warsaw · Poland' },
      { label: 'Languages', value: 'English · Polish · Russian' },
      { label: 'Core interaction', value: 'Vehicle-aware quote estimator' },
      { label: 'Stack', value: 'React · TypeScript · Vite' },
    ],
    architecturePillars: [
      {
        title: 'Make specialist services easy to compare',
        detail:
          'The service catalogue separates paint correction, PPF, ceramic coating, interior detailing and add-ons. Each service explains who it is for, what is included and which limitations may affect the final scope.',
      },
      {
        title: 'Turn interest into a useful estimate',
        detail:
          'The calculator combines vehicle class, paint condition, selected services and optional add-ons to produce a preliminary range or an inspection-led estimate.',
      },
      {
        title: 'Give the studio context with the enquiry',
        detail:
          'The MVP models a lead workflow with a service snapshot, vehicle details, preferred period and status tracking. In this portfolio preview, request submission remains disabled and no live enquiry is sent.',
      },
    ],
  },
];

export const STARTING_BUDGETS = [
  {
    id: 'discovery',
    index: '01',
    name: 'Product scope & MVP plan',
    price: '$120',
    detail: 'One discovery session, a concise product brief, the core user journey and a prioritised first-release scope.',
  },
  {
    id: 'landing',
    index: '02',
    name: 'Landing page',
    price: '$250',
    detail: 'One page with up to six sections, responsive build, clear contact path and basic on-page SEO. Content and brand assets supplied by you.',
  },
  {
    id: 'website',
    index: '03',
    name: 'Business website',
    price: '$550',
    detail: 'Up to five pages, a consistent visual system, responsive layouts, contact paths and basic on-page SEO.',
  },
  {
    id: 'automation',
    index: '04',
    name: 'Workflow automation',
    price: '$180',
    detail: 'One simple workflow, one trigger, up to two existing tools, basic testing and a short handover. No ongoing monitoring or usage fees.',
  },
  {
    id: 'android',
    index: '05',
    name: 'Native Android MVP',
    price: '$3,000',
    detail: 'Android-only first release of around 5–7 screens, a defined core flow, local data and an installable test build. Custom backend work is separate.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Product Strategy & MVP',
    headline: 'Get clear on what is worth building first.',
    description: 'For founders with an idea, a rough brief or too many possible features. I help turn the uncertainty into a first version with a clear user, purpose and boundary.',
    bestFor: 'An early-stage product idea that needs a sensible first-release plan before development starts.',
    scopeNote: 'One discovery session (up to 90 minutes), one primary user journey, a concise product brief and a prioritised MVP scope.',
    deliverables: ['Product brief and success criteria', 'Core user journey and key assumptions', 'Prioritised first-release feature list'],
    includes: [
      'One discovery call of up to 90 minutes.',
      'A concise problem, audience and product-outcome brief.',
      'One primary user journey with key decision points.',
      'A prioritised Now / Next / Later feature list.',
      'A short first-release scope and initial technical direction.',
      'One review round to clarify the delivered brief.',
    ],
    notIncluded: [
      'Full market research, surveys or customer interviews.',
      'Detailed UI design or a high-fidelity clickable prototype.',
      'Software development or implementation.',
      'Financial modelling, investor materials or ongoing product management.',
    ],
    timeline: 'The exact delivery date is agreed after the discovery call.',
    startingPrice: '$120',
    accentHex: '#FFB7C5',
  },
  {
    id: 'design',
    index: '02',
    title: 'Websites & Web Products',
    headline: 'Make your offer clear — and the next step obvious.',
    description: 'I design and build responsive websites for small businesses and early products. The focus is on clear information, a distinct visual direction, fast pages and a straightforward path to contact.',
    bestFor: 'A business that needs a credible online presence, a focused landing page or a small marketing website.',
    scopeNote: 'Landing page: one page with up to six sections from $250. Business website: up to five pages from $550.',
    priceNote: 'The starting price assumes supplied copy, logos and brand assets. Extra pages, complex motion and integrations are quoted separately.',
    deliverables: ['Page structure and clear content hierarchy', 'Responsive design and implementation', 'Contact path and basic on-page SEO'],
    includes: [
      'A short brief and page structure for the agreed scope.',
      'A tailored visual direction using your supplied brand assets.',
      'Responsive implementation for mobile, tablet and desktop.',
      'Up to six sections for a one-page landing page, or up to five agreed pages in the $550 website scope.',
      'Navigation, clear calls to action and contact links.',
      'Basic page titles, meta descriptions and semantic heading structure.',
      'Performance and key-layout checks before handover.',
      'Two consolidated feedback rounds within the agreed scope.',
    ],
    notIncluded: [
      'Full brand identity, logo design or professional photography.',
      'Full copywriting, translation or ongoing content creation.',
      'E-commerce, checkout, membership areas or a custom CMS.',
      'Custom backend, database or complex third-party integrations.',
      'Domain, hosting, email, paid fonts, plugins or other third-party fees.',
      'Ongoing maintenance or new pages after handover.',
    ],
    timeline: 'Schedule is confirmed after the page list and content are agreed.',
    startingPrice: '$250',
    accentHex: '#A89BFF',
  },
  {
    id: 'android',
    index: '03',
    title: 'Native Android Apps',
    headline: 'Build a focused first release people can use.',
    description: 'I build native Android applications with Kotlin and Jetpack Compose. The starter scope is deliberately narrow: one platform, one clear core journey and the essential states needed to use it.',
    bestFor: 'A founder or small team validating a mobile product with a clearly defined first use case.',
    scopeNote: 'Android only · approximately 5–7 screens · one agreed core flow · from $3,000.',
    deliverables: ['Kotlin and Jetpack Compose interface', 'Navigation and one core user journey', 'Local data, basic testing and handover'],
    includes: [
      'A short scope and acceptance-criteria review before development.',
      'Android interface built with Kotlin and Jetpack Compose.',
      'Approximately 5–7 screens for one agreed core journey.',
      'Navigation, input validation and agreed empty, loading and error states.',
      'Local data persistence for the agreed use case.',
      'Connection to one existing API where the endpoint and access are supplied.',
      'Basic testing on agreed Android device sizes.',
      'An installable test build and source-code handover.',
    ],
    notIncluded: [
      'iOS or a second mobile platform.',
      'A new custom backend, server infrastructure or API development.',
      'Complex authentication, payments, chat, maps or real-time systems.',
      'Large-scale data migration or integrations beyond the agreed API.',
      'Play Store account fees, store listing assets or guaranteed store approval.',
      'Ongoing hosting, monitoring, maintenance or feature work after handover.',
    ],
    timeline: 'Milestones and delivery schedule are agreed after the core flow is defined.',
    startingPrice: '$3,000',
    accentHex: '#C8FF00',
  },
  {
    id: 'ai',
    index: '04',
    title: 'AI & Workflow Automation',
    headline: 'Remove a repetitive step from the working day.',
    description: 'I connect existing tools so routine information moves to the right place with less manual work. AI can be added when it solves a clearly defined task, rather than being included just for the label.',
    bestFor: 'A small team repeating the same hand-off, data-entry or notification process every day.',
    scopeNote: 'One simple trigger-to-action workflow, up to two existing tools and basic testing from $180.',
    priceNote: 'AI model usage, paid platform plans and API charges are not included. More advanced AI logic is scoped separately.',
    deliverables: ['A mapped workflow and agreed trigger', 'Connection between up to two existing tools', 'Basic test run and handover notes'],
    includes: [
      'A short walkthrough of one repetitive process.',
      'A simple workflow map with one trigger.',
      'Connection of up to two existing services with working access supplied.',
      'Up to three straightforward actions with basic field mapping.',
      'A test run using sample data.',
      'A short handover note explaining how the flow works.',
    ],
    notIncluded: [
      'Advanced branching, multi-agent systems or complex decision logic.',
      'Custom dashboards, a new database or a standalone software platform.',
      'Bulk data cleanup, migration or historical data processing.',
      'Paid automation subscriptions, AI model usage or external API fees.',
      '24/7 monitoring, support or ongoing workflow changes.',
      'Security/compliance certification or handling of regulated data without a separate review.',
    ],
    timeline: 'The schedule is confirmed once the tools, access and workflow are reviewed.',
    startingPrice: '$180',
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
      'I start with the actual problem, who it affects, and which part is worth solving first. Together, we turn that into a clear brief and a realistic first-release scope.',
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
      'I design and build the agreed website or product in clear stages. You see the work as it takes shape, give feedback early, and get a working build plus a clear handover.',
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
      'Once the first version is live, I can help with the next useful improvements: new features, integrations, interface fixes, or technical cleanup.',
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
