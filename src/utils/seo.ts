import type { RoutePath } from '../types/studio';

const SITE_ORIGIN = 'https://emtid-labs.pages.dev';
const SITE_NAME = 'EMTID Labs';

type PageSeo = { title: string; description: string; indexable?: boolean };

const PAGES: Record<RoutePath, PageSeo> = {
  '/': {
    title: 'Websites, Android Apps & AI Automation in Poland | EMTID Labs',
    description:
      'Founder-led software studio working with businesses in Poland and across Europe. Introductory custom website projects from $250, native Android apps and practical workflow automation.',
  },
  '/work': {
    title: 'Selected Work & Digital Product Builds | EMTID Labs',
    description:
      'Explore Amp, Zenith and TWins Detailing — a native Android product, a focus concept and a client website for a Warsaw automotive detailing studio.',
  },
  '/work/amp': {
    title: 'Amp Workout Diary — Native Android App | EMTID Labs',
    description:
      'See how Amp brings workout logging, training history, nutrition notes and progress statistics into one focused native Android app.',
  },
  '/work/zenith': {
    title: 'Zenith Focus App Concept | EMTID Labs',
    description:
      'A productivity product exploration focused on single-task sessions, protected focus time and a clear next step.',
  },
  '/work/detailing': {
    title: 'TWins Detailing — Automotive Website & Quote Estimator | EMTID Labs',
    description:
      'A client website project for a Warsaw detailing studio, combining service information, before-and-after work and a vehicle-aware preliminary quote estimator.',
  },
  '/capabilities': {
    title: 'Website Development, Android Apps & AI Automation | EMTID Labs',
    description:
      'Plan and build a business website, native Android MVP or practical AI workflow. Founder-led delivery for small businesses and teams in Poland and Europe.',
  },
  '/studio': {
    title: 'About EMTID Labs — Independent Software Studio',
    description:
      'Meet EMTID Labs, a small founder-led software studio connecting product thinking, design and development for useful digital products.',
  },
  '/contact': {
    title: 'Start a Website, App or Automation Project | EMTID Labs',
    description:
      'Tell EMTID Labs what you want to improve or build. Get a clear first scope and an honest starting estimate in USD before work begins.',
  },
  '/privacy': {
    title: 'Privacy Policy | EMTID Labs',
    description: 'How EMTID Labs handles information shared through this website.',
    indexable: false,
  },
  '/terms': {
    title: 'Terms of Use | EMTID Labs',
    description: 'Terms for using the EMTID Labs website.',
    indexable: false,
  },
  '/cookies': {
    title: 'Cookie Policy | EMTID Labs',
    description: 'Information about cookies and local storage used by EMTID Labs.',
    indexable: false,
  },
};

function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = value;
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = url;
}

export function applyRouteSeo(route: RoutePath) {
  const page = PAGES[route] ?? PAGES['/'];
  const canonicalUrl = `${SITE_ORIGIN}${route === '/' ? '/' : route}`;

  document.documentElement.lang = 'en';
  document.title = page.title;
  setMeta('name', 'description', page.description);
  setMeta(
    'name',
    'robots',
    page.indexable === false
      ? 'noindex,follow'
      : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'
  );

  setCanonical(canonicalUrl);
  setMeta('property', 'og:type', 'website');
  setMeta('property', 'og:site_name', SITE_NAME);
  setMeta('property', 'og:title', page.title);
  setMeta('property', 'og:description', page.description);
  setMeta('property', 'og:url', canonicalUrl);
  setMeta('property', 'og:locale', 'en_GB');
  setMeta('name', 'twitter:card', 'summary');
  setMeta('name', 'twitter:title', page.title);
  setMeta('name', 'twitter:description', page.description);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: SITE_NAME,
        url: SITE_ORIGIN,
        email: 'hello@emtidlabs.com',
        founder: { '@type': 'Person', name: 'Tihon Mateushuk' },
        areaServed: [
          { '@type': 'Country', name: 'Poland' },
          { '@type': 'Place', name: 'European Union' },
        ],
        sameAs: ['https://github.com/Tihon185'],
        knowsAbout: [
          'Website development',
          'Native Android app development',
          'Product discovery and MVP planning',
          'AI workflow automation',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        name: SITE_NAME,
        url: SITE_ORIGIN,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      {
        '@type': 'WebPage',
        name: page.title,
        description: page.description,
        url: canonicalUrl,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      },
    ],
  };

  let script = document.head.querySelector<HTMLScriptElement>('#emtid-structured-data');
  if (!script) {
    script = document.createElement('script');
    script.id = 'emtid-structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(structuredData);
}
