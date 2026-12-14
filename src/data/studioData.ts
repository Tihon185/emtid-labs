import { CapabilityItem, EngagementModel, ProductSpec } from '../types/studio';

export const STUDIO_INFO = {
  brand: 'EMTID Labs',
  founder: 'Tihon Mateushuk',
  email: 'hello@emtidlabs.com',
  location: 'Based in Europe · Working Worldwide',
  availability: 'Booking Q1–Q2 2027 Client Sprints',
  socials: [
    { label: 'X / Twitter', href: 'https://x.com/emtidlabs' },
    { label: 'GitHub', href: 'https://github.com/emtidlabs' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/emtidlabs' },
  ],
};

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'amp',
    route: '/work/amp',
    name: 'Amp',
    tagline: 'Zero-friction training memory for serious lifters.',
    category: 'Android · Kotlin & Jetpack Compose',
    stage: 'Flagship Product',
    platform: 'Native Android',
    accentHex: '#C8FF00',
    summary:
      'Amp eliminates mid-workout friction. Previous set weights, rep history, and progression targets surface automatically the instant an exercise opens—built natively in Kotlin and Jetpack Compose for sub-frame responsiveness.',
    clientProof:
      'Demonstrates our native Android craft: offline-first local architecture, instant gesture logging, and calm typography built for bright gym lighting.',
    highlights: [
      { label: 'Core Stack', value: 'Kotlin · Jetpack Compose · Room' },
      { label: 'Interaction Target', value: 'Under 2 taps per logged set' },
      { label: 'Architecture', value: 'Offline-first · Zero network lag' },
    ],
    architecturePillars: [
      {
        title: 'Contextual Training Memory',
        detail:
          'Last session volume and top working sets sit directly inline beside current input fields—no digging through history tabs between sets.',
      },
      {
        title: 'Tactile Compose Motion',
        detail:
          'Custom spring physics and haptic feedback confirm every logged set without modal popups or interrupted rest timers.',
      },
      {
        title: 'High-Contrast Scannability',
        detail:
          'Tabular numerals and deliberate negative space keep weights, reps, and progression deltas legible at arm’s length.',
      },
    ],
  },
  {
    id: 'zenith',
    route: '/work/zenith',
    name: 'Zenith',
    tagline: 'Intentional focus architecture with calm AI guardrails.',
    category: 'AI & Productivity · Deep Work System',
    stage: 'In Active Development',
    platform: 'Mobile & Spatial Web',
    accentHex: '#A89BFF',
    summary:
      'Most productivity tools create more surfaces to check. Zenith pairs a single-task focus window with adaptive AI boundary checks so deep work starts cleanly and closes with clear continuity.',
    clientProof:
      'Showcases how we integrate LLM workflows without noisy chatboxes—turning context awareness into quiet, user-controlled focus momentum.',
    highlights: [
      { label: 'Intelligence Layer', value: 'Context-aware session framing' },
      { label: 'Core Loop', value: 'Intention · Focus · Clean Return' },
      { label: 'Design Ethos', value: 'Single-task visual restraint' },
    ],
    architecturePillars: [
      {
        title: 'One-Task Commitment',
        detail:
          'Replaces sprawling Kanban boards during work hours with a single active intention and calibrated focus timer.',
      },
      {
        title: 'Transparent AI Guardrails',
        detail:
          'Adaptive distraction summaries and gentle check-ins remain fully inspectable and pausable by the user.',
      },
      {
        title: 'Frictionless Session Handoff',
        detail:
          'Captures one-line next-step context at session end so picking up tomorrow takes seconds instead of twenty minutes.',
      },
    ],
  },
  {
    id: 'vitalis',
    route: '/work/vitalis',
    name: 'Vitalis',
    tagline: 'Human-centered nutrition intelligence without burnout.',
    category: 'Health & Habits · Applied AI',
    stage: 'Interactive Prototype',
    platform: 'Android & AI Backend',
    accentHex: '#DFA16F',
    summary:
      'People abandon nutrition apps because weighing every gram feels punitive. Vitalis replaces obsessive micro-logging with lightweight meal capture and clear AI-assisted pattern synthesis.',
    clientProof:
      'Illustrates our ability to turn complex health data into warm, trustworthy consumer interfaces that sustain long-term retention.',
    highlights: [
      { label: 'Input Model', value: 'Lightweight capture & voice/text' },
      { label: 'Synthesis', value: 'Weekly rhythm & habit trends' },
      { label: 'Retention Focus', value: 'Consistency over perfection' },
    ],
    architecturePillars: [
      {
        title: 'Low-Friction Capture',
        detail:
          'Natural-language meal logging and quick portion estimates reduce daily entry time from minutes to seconds.',
      },
      {
        title: 'Pattern Over Noise',
        detail:
          'Surfaces energy, hydration, and meal timing rhythms across days rather than shaming single-meal deviations.',
      },
      {
        title: 'Explainable Insights',
        detail:
          'Every AI summary cites the exact logged patterns behind it, keeping trust and clarity intact.',
      },
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Product Strategy & MVP Scoping',
    headline: 'Turn an ambitious idea into a buildable launch plan.',
    description:
      'Before writing production code, we sharpen the value proposition, map critical user journeys, and cut scope bloat so your first release hits the market fast and proves traction.',
    deliverables: [
      'Product Architecture & Technical Spec',
      'Lean MVP Feature Boundary',
      'Interactive Clickable Prototype',
      'Launch & Iteration Roadmap',
    ],
    timeline: '1–2 Weeks',
    accentHex: '#FFB7C5',
  },
  {
    id: 'design',
    index: '02',
    title: 'Interface Craft & 3D Web Systems',
    headline: 'Distinctive digital flagships that win trust on sight.',
    description:
      'Generic templates lose enterprise and consumer buyers in seconds. We design bespoke design systems, expressive editorial typography, and WebGL / Three.js 3D interactions engineered for 60fps conversion.',
    deliverables: [
      'Bespoke UI/UX & Design System',
      'Interactive Three.js / WebGL 3D Scenes',
      'High-Converting Marketing Sites',
      'Motion Choreography & Micro-interactions',
    ],
    timeline: '2–4 Weeks',
    accentHex: '#A89BFF',
  },
  {
    id: 'android',
    index: '03',
    title: 'Native Android Engineering',
    headline: 'Fast, tactile Kotlin & Jetpack Compose applications.',
    description:
      'We build native Android software with clean architecture, offline resilience, smooth Compose animations, and meticulous attention to everyday edge cases—from initial build to Play Store release.',
    deliverables: [
      'Kotlin & Jetpack Compose Apps',
      'Offline-First Local Persistence',
      'Custom Gesture & Chart Surfaces',
      'Performance Profiling & Release QA',
    ],
    timeline: '4–8 Weeks',
    accentHex: '#C8FF00',
  },
  {
    id: 'ai',
    index: '04',
    title: 'Applied AI Integration',
    headline: 'Intelligent features that remove real user effort.',
    description:
      'Instead of bolting on generic chat drawers, we integrate structured LLM pipelines, smart capture, and semantic search directly into product workflows with strict latency and reliability guardrails.',
    deliverables: [
      'Structured LLM & Multimodal Flows',
      'Natural-Language Capture & Parsing',
      'Grounded Summaries & Automation',
      'Cost, Latency & Safety Guardrails',
    ],
    timeline: '2–5 Weeks',
    accentHex: '#83CBC3',
  },
];

export const ENGAGEMENTS: EngagementModel[] = [
  {
    id: 'sprint',
    index: '01',
    title: 'Concept & Prototype Sprint',
    duration: '2 Weeks',
    idealFor: 'Founders validating a new product or pitching investors',
    description:
      'Walk away with a sharp product definition, high-craft UI direction, and an interactive prototype or 3D launch showcase ready for user testing or fundraising.',
    outcomes: [
      'Validated user flows & technical architecture',
      'Interactive web or mobile prototype',
      'Fixed-scope engineering estimate for v1',
    ],
  },
  {
    id: 'mvp',
    index: '02',
    title: 'Zero-to-One Product Build',
    duration: '4–8 Weeks',
    idealFor: 'Teams ready to ship a native Android app, AI tool, or flagship site',
    description:
      'End-to-end design and engineering handled directly by senior leadership. No junior handoffs—daily momentum from first architecture commit to production launch.',
    outcomes: [
      'Production Kotlin/Compose or WebGL/React codebase',
      'Bespoke design system & motion polish',
      'Deployment, analytics readiness & handoff',
    ],
  },
  {
    id: 'partner',
    index: '03',
    title: 'Embedded Product Partner',
    duration: 'Monthly Retainer',
    idealFor: 'Growing startups needing senior design + engineering velocity',
    description:
      'Dedicated weekly bandwidth to ship major features, integrate AI capabilities, and continuously elevate product quality alongside your internal team.',
    outcomes: [
      'Direct Slack & async loom collaboration',
      'Weekly production releases & UX refinement',
      'Architecture reviews & AI workflow expansion',
    ],
  },
];

export const CLIENT_OUTCOMES = [
  {
    metric: '100%',
    label: 'Senior Founder Execution',
    detail: 'Every pixel and architectural decision is crafted directly by Tihon Mateushuk—never outsourced to junior layers.',
  },
  {
    metric: '2–8 wks',
    label: 'Idea to Shipped Product',
    detail: 'Focused sprints eliminate agency bloat so you reach real users, pilots, or investors in weeks instead of quarters.',
  },
  {
    metric: '3',
    label: 'In-House Flagship Labs',
    detail: 'Amp, Zenith, and Vitalis serve as living engineering proving grounds for mobile UX, Compose, and applied AI.',
  },
];
