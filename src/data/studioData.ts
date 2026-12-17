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
    tagline: 'A workout diary that remembers your last session.',
    category: 'Android · Kotlin & Jetpack Compose',
    stage: 'Completed Product',
    platform: 'Native Android',
    accentHex: '#C8FF00',
    summary:
      'Amp is a workout diary for Android. It helps people log sets quickly, see the weights and reps from their last session, review progress through training statistics and keep nutrition notes close. It is built for quick use between sets, with offline support.',
    clientProof:
      'Amp is our test of everyday mobile craft: quick set logging, useful training history and an offline-first experience that stays practical in the gym.',
    highlights: [
      { label: 'Core Stack', value: 'Kotlin · Jetpack Compose · Room' },
      { label: 'Logging Flow', value: 'Previous set visible while logging' },
      { label: 'Architecture', value: 'Offline-first · Zero network lag' },
    ],
    architecturePillars: [
      {
        title: 'Previous session, in view',
        detail:
          'Last session volume and top working sets sit directly inline beside current input fields—no digging through history tabs between sets.',
      },
      {
        title: 'Quick set logging',
        detail:
          'Custom spring physics and haptic feedback confirm every logged set without modal popups or interrupted rest timers.',
      },
      {
        title: 'Easy to read mid-workout',
        detail:
          'Tabular numerals and deliberate negative space keep weights, reps, and progression deltas legible at arm’s length.',
      },
    ],
  },
  {
    id: 'zenith',
    route: '/work/zenith',
    name: 'Zenith',
    tagline: 'A focus timer built around one task at a time.',
    category: 'AI & Productivity · Deep Work System',
    stage: 'In Active Development',
    platform: 'Mobile & Spatial Web',
    accentHex: '#A89BFF',
    summary:
      'Zenith is a focus timer for people who want to work on one thing at a time. It pairs a simple focus session with optional AI check-ins that help users notice distractions and return to the task — without turning work into another dashboard.',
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
    tagline: 'A lighter way to understand everyday nutrition.',
    category: 'Health & Habits · Applied AI',
    stage: 'Interactive Prototype',
    platform: 'Android & AI Backend',
    accentHex: '#DFA16F',
    summary:
      'Vitalis is an early nutrition-tracking concept. Instead of asking people to measure every gram, it explores a simpler way to record meals and notice everyday patterns with help from AI.',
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
    title: 'Product Planning & MVP Scope',
    headline: 'Know what to build before you spend on it.',
    description:
      'We help define the real user problem, the first useful version and what can wait. You get clear user flows, a realistic feature scope and a technical plan you can act on.',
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
    title: 'Websites & Interface Design',
    headline: 'A website that explains what you do and makes the next step clear.',
    description:
      'We design and build focused websites and product interfaces. Clear structure, responsive layouts and considered motion come first; interactive 3D is added when it helps explain the product or improve the experience.',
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
    title: 'Android App Development',
    headline: 'Android apps made for everyday use.',
    description:
      'We build native Android apps with Kotlin and Jetpack Compose. We pay attention to the everyday details: quick input, reliable local data, clear screens and behaviour that holds up outside a demo.',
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
    title: 'AI & Business Automation',
    headline: 'Let software take care of repetitive work.',
    description:
      'We connect AI and automation to real workflows — from sorting information and preparing summaries to handling repetitive data entry. We start with the task and keep human review where it matters.',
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
    title: 'Idea & Prototype Sprint',
    duration: '2 Weeks',
    idealFor: 'Founders validating a new product or pitching investors',
    description:
      'A focused engagement to define the first useful version, map the key flows and shape an interactive prototype you can put in front of users. You leave with clear next steps and a realistic plan for building v1.',
    outcomes: [
      'Validated user flows & technical architecture',
      'Interactive web or mobile prototype',
      'Fixed-scope engineering estimate for v1',
    ],
  },
  {
    id: 'mvp',
    index: '02',
    title: 'Website or App Build',
    duration: '4–8 Weeks',
    idealFor: 'Teams ready to ship a native Android app, AI tool, or flagship site',
    description:
      'We design and build the product from the first structure to a release-ready version. Scope stays visible, progress is shared along the way and the people making the product stay close to the decisions.',
    outcomes: [
      'Production Kotlin/Compose or WebGL/React codebase',
      'Bespoke design system & motion polish',
      'Deployment, analytics readiness & handoff',
    ],
  },
  {
    id: 'partner',
    index: '03',
    title: 'Ongoing Product Support',
    duration: 'Monthly Retainer',
    idealFor: 'Growing startups needing senior design + engineering velocity',
    description:
      'Ongoing help for teams that need to improve an existing product, add features or make a workflow work better. We agree on priorities and work through them in a steady, visible way.',
    outcomes: [
      'Direct Slack & async loom collaboration',
      'Weekly production releases & UX refinement',
      'Architecture reviews & AI workflow expansion',
    ],
  },
];

export const CLIENT_OUTCOMES = [
  {
    metric: '01',
    label: 'Direct contact',
    detail: 'You work directly with the person planning and building the product.',
  },
  {
    metric: '03',
    label: 'Ways we help',
    detail: 'Websites, mobile apps and practical AI — chosen around the problem, not a trend.',
  },
  {
    metric: '01',
    label: 'One connected process',
    detail: 'Product thinking, design and development stay connected from the first brief to release.',
  },
];
