import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import { handleSpotlightLeave, handleSpotlightMove } from '../components/interactive/ProductSimulators';
import { ProductCanvas3D } from '../components/three/ProductCanvas3D';
import { AmpProjectCover } from '../components/projects/AmpProjectCover';
import { DetailingProjectCover } from '../components/projects/DetailingProjectCover';
import { StudioMotionField } from '../components/brand/StudioMotionField';
import { CAPABILITIES, ENGAGEMENTS, PRODUCTS, STARTING_BUDGETS } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
}

const MANIFESTO_WORDS =
  'I start with the problem, not a feature list. What needs to get easier, and what is the smallest useful thing we can build to make it happen?'.split(
    ' '
  );

const STUDIO_FACTS = [
  {
    value: '01',
    label: 'Direct contact',
    detail: 'You deal directly with the person shaping and building the product, from the first scope to the final details.',
  },
  {
    value: '04',
    label: 'Service areas',
    detail: 'Product strategy, websites, Android apps, and practical AI automation.',
  },
  {
    value: '03',
    label: 'Selected projects',
    detail: 'Amp and Zenith are in-house product work; TWins Detailing is a client website project.',
  },
];

const HOME_PROCESS = [
  {
    index: '01',
    title: 'Find the actual problem',
    detail: 'We start with the person using the product, the task they are trying to finish and the friction getting in the way.',
    output: 'A focused brief and a shared definition of done.',
  },
  {
    index: '02',
    title: 'Make the scope real',
    detail: 'I map the key journey, separate essentials from later ideas and make decisions about content, integrations and technical constraints.',
    output: 'A written scope, deliverables, exclusions and milestones.',
  },
  {
    index: '03',
    title: 'Build in visible steps',
    detail: 'The interface and functionality take shape in reviewable stages. Feedback is gathered against the agreed scope, not left until the end.',
    output: 'A working version with clear review points.',
  },
  {
    index: '04',
    title: 'Test and hand it over',
    detail: 'We check the agreed paths, resolve the in-scope issues and make sure you know where the project files, accounts and next steps live.',
    output: 'The agreed build, source files and handover notes.',
  },
];

const HOME_SCENARIOS = [
  {
    index: '01 / EARLY PRODUCT',
    title: 'You have an idea, but not a build plan.',
    problem: 'The concept is clear in your head, but the audience, core journey and first feature set are still moving targets.',
    startingPoint: 'Product discovery, user-flow mapping and a deliberately small MVP scope.',
    accent: '#FFB7C5',
  },
  {
    index: '02 / SMALL BUSINESS',
    title: 'Your website no longer reflects the business.',
    problem: 'Visitors cannot quickly understand what you offer, who it is for or how to take the next step.',
    startingPoint: 'Clear page structure, sharper messaging and a responsive website with a direct contact path.',
    accent: '#A89BFF',
  },
  {
    index: '03 / OPERATIONS',
    title: 'The same manual task keeps coming back.',
    problem: 'Information is copied between tools, routine updates are easy to miss and small admin tasks interrupt the work.',
    startingPoint: 'Map one repeatable process and automate a clearly defined trigger-to-action flow.',
    accent: '#83CBC3',
  },
];

const HOME_HANDOVER = [
  {
    title: 'Your files',
    detail: 'The agreed source files and project assets are handed over in an organised form.',
  },
  {
    title: 'Your accounts',
    detail: 'Domains, hosting, subscriptions and third-party services should remain under your ownership wherever possible.',
  },
  {
    title: 'A clear record',
    detail: 'You receive the agreed scope, key decisions and practical notes needed to understand what was delivered.',
  },
  {
    title: 'A next step',
    detail: 'Anything outside the original scope is listed separately, so future work can be prioritised without guesswork.',
  },
];

const HOME_FAQS = [
  {
    question: 'Do I need a complete specification before reaching out?',
    answer: 'No. A short description of the problem, audience and what you want to improve is enough for an initial conversation. If the idea is still unclear, product scoping can be the first paid step.',
  },
  {
    question: 'Are the prices on this site fixed quotes?',
    answer: 'They are introductory starting prices for the specific boundaries shown. The final deliverables, exclusions, timeline and price are confirmed in writing after the scope is understood.',
  },
  {
    question: 'Can you take on a project that needs more than the starter package?',
    answer: 'Yes, when the requirements and schedule are a good fit. Larger features, extra pages, custom backends, advanced integrations and ongoing support are scoped and priced separately.',
  },
  {
    question: 'Who owns the website or application after handover?',
    answer: 'The agreed source files and project materials are handed over. Third-party accounts and services should be created in your name where possible; recurring fees remain separate from the build price.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const manifestoRef = useRef<HTMLElement | null>(null);
  const [wordRevealRatio, setWordRevealRatio] = useState(0.38);

  useEffect(() => {
    let frame = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      const el = manifestoRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.85 - rect.top) / (vh * 0.72 + rect.height * 0.35);
      const next = Math.max(0.18, Math.min(1, progress));
      if (Math.abs(next - previous) > 0.012) {
        previous = next;
        setWordRevealRatio(next);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const amp = PRODUCTS.find((p) => p.id === 'amp')!;
  const zenith = PRODUCTS.find((p) => p.id === 'zenith')!;
  const detailing = PRODUCTS.find((p) => p.id === 'detailing')!;

  return (
    <div>
      {/* Editorial hero: layered animated ribbon field, grid and oversized type. */}
      <section className="home-hero relative isolate flex min-h-[min(960px,100svh)] flex-col overflow-hidden border-b border-[#262626] bg-[#0A0A0A]">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <div className="home-hero__ambient absolute inset-0" />
          <StudioMotionField />
          <div className="home-hero__veil absolute inset-0" />
          <div className="home-hero__grid absolute inset-0" />
        </div>

        <div className="site-container relative z-10 flex min-h-[min(960px,100svh)] w-full flex-1 flex-col pt-[96px] pb-5 sm:pt-32 sm:pb-8">
          <div className="flex items-start justify-between gap-5">
            <span className="eyebrow-rule">Independent software studio · Founder-led</span>
            <span className="hidden text-right font-mono text-[9px] uppercase leading-[1.7] tracking-[0.15em] text-[#A4A09F] sm:block">
              POLAND + EUROPE
              <br />
              PROJECT ENQUIRIES OPEN
            </span>
          </div>

          <div className="home-hero__services mt-6 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 sm:mt-16 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              'Product thinking & MVP scope',
              'Websites & native Android',
              'AI workflows & integrations',
            ].map((item, index) => (
              <div key={item} className={`home-hero__service flex items-center gap-3 py-2.5 text-[9px] uppercase tracking-[0.085em] text-[#D0CDCB] sm:px-5 sm:py-4 first:sm:pl-0 last:sm:pr-0 ${index === 0 ? 'home-hero__service--one' : index === 1 ? 'home-hero__service--two' : 'home-hero__service--three'}`}>
                <span className="font-mono text-[9px] text-[#FFB7C5]">0{index + 1}</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="my-auto py-8 sm:py-20 lg:py-24">
            <div className="home-hero__eyebrow mb-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#B0AAA8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB7C5]" aria-hidden="true" />
              Less busywork. Better tools.
            </div>

            <h1 className="home-hero__headline max-w-[1180px] font-display text-[clamp(36px,10.6vw,70px)] sm:text-[clamp(58px,10.2vw,142px)] font-medium uppercase leading-[0.82] tracking-[-0.075em] text-[#F2F0EF]">
              <span className="home-hero__headline-line home-hero__headline-line--one block">Software that</span>
              <span className="home-hero__headline-line home-hero__headline-line--two hero-outline-type block">
                does its job<span className="hero-title-period">.</span>
              </span>
            </h1>

            <div className="home-hero__intro mt-6 flex flex-col gap-5 border-t border-white/20 pt-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-[540px] text-[12px] leading-[1.8] text-[#C3BFBD] sm:text-[14px]">
                I’m Tihon, founder of EMTID Labs. I work directly with founders and small businesses in Poland and across Europe to build websites, Android apps and automations that save time and make the next step easier.
              </p>

              <div className="home-hero__actions flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="studio-button"
                >
                  <span>Tell me about your project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="studio-text-link"
                >
                  <span>Selected work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="home-hero__footer mt-auto flex flex-col items-start justify-between gap-2 border-t sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 border-white/15 pt-5 font-mono text-[8px] uppercase tracking-[0.15em] text-[#A09B99] sm:text-[9px]">
            <span>Clear scope / Direct contact / Careful build</span>
            <span className="text-[#E7E1DE]">Introductory rates · USD</span>
            <span>Independent · Founder-led · Hands-on</span>
          </div>
        </div>
      </section>


      {/* Index */}
      <section aria-label="Studio overview" className="border-y border-[#262626] bg-[#0A0A0A] py-4">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[#777777]">
          <span>EMTID LABS / INDEPENDENT SOFTWARE STUDIO</span>
          <a href="#services" className="text-[#AAAAAA] transition-colors hover:text-[#FFB7C5]">
            WHAT I CAN HELP WITH ↓
          </a>
          <span className="hidden sm:inline">ONE SMALL STUDIO · FOUR SERVICES · THREE SELECTED PROJECTS</span>
        </div>
      </section>

      {/* Brand point of view */}
      <section id="statement" ref={manifestoRef} className="py-24 sm:py-32">
        <div className="site-container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <span className="eyebrow-rule">01 — How I work</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6E6E6E]">
              NO LAYERS / NO BLIND HAND-OFFS
            </span>
          </div>

          <h2 className="max-w-[1160px] font-display text-[clamp(34px,5.2vw,70px)] font-medium leading-[1.05] tracking-[-0.055em]">
            {MANIFESTO_WORDS.map((word, idx) => {
              const threshold = (idx + 1) / MANIFESTO_WORDS.length;
              const lit = wordRevealRatio >= threshold;
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`transition-colors duration-300 ${lit ? 'text-[#EDEDED]' : 'text-[#3F3F3F]'}`}
                >
                  {word}{' '}
                </span>
              );
            })}
          </h2>

          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#262626] pt-7 sm:flex-row sm:items-end sm:gap-10">
            <p className="max-w-[560px] text-[13px] leading-[1.9] text-[#A3A3A3] sm:text-[14px]">
              I want the result to make something easier for the person using it. We work out what matters, agree what can wait, and build the simplest version that does the job properly.
            </p>
            <p className="font-mono text-[9px] uppercase leading-[1.8] tracking-[0.15em] text-[#777777] sm:text-right">
              Clear scope first.
              <br />
              <span className="text-[#FFB7C5]">Useful software after.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Honest numbers, not borrowed client metrics. */}
      <section aria-label="Studio facts" className="border-y border-[#262626] bg-[#101010] py-9 sm:py-12">
        <div className="site-container grid grid-cols-1 divide-y divide-[#2B2B2B] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STUDIO_FACTS.map((fact, idx) => (
            <div key={fact.label} className="py-5 sm:px-7 sm:py-1 first:sm:pl-0 last:sm:pr-0">
              <div className="flex items-baseline gap-3">
                <strong className="font-display text-[clamp(42px,5vw,62px)] font-medium leading-none tracking-[-0.07em] text-[#EDEDED] tabular-nums">
                  {fact.value}
                </strong>
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#FFB7C5]">
                  {fact.label}
                </span>
              </div>
              <p className="mt-3 max-w-[300px] text-[11px] leading-[1.75] text-[#929292]">
                {fact.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Starting budgets */}
      <section id="pricing" className="border-y border-[#262626] bg-[#101010] py-20 sm:py-24">
        <div className="site-container">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">02 — Starting budgets</span>
              <h2 className="mt-4 max-w-[760px] font-display text-[clamp(38px,5.4vw,68px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]">
                Clear starting prices.
              </h2>
            </div>
            <p className="max-w-[380px] text-[12px] leading-[1.85] text-[#929292]">
              I keep the scope clear and the pricing straightforward. These introductory rates are for clearly defined first projects. I’ll confirm the exact scope before you commit.
            </p>
          </div>

          <div className="border-t border-[#343434]">
            {STARTING_BUDGETS.map((item) => (
              <div key={item.id} className="grid grid-cols-[24px_minmax(0,1fr)_auto] items-start gap-2 border-b border-[#343434] py-5 sm:grid-cols-[48px_0.85fr_1.25fr_auto] sm:items-center sm:gap-6 sm:py-6">
                <span className="pt-1 font-mono text-[9px] text-[#FFB7C5]">{item.index}</span>
                <h3 className="font-display text-[17px] font-medium tracking-[-0.035em] text-[#EDEDED] sm:text-[19px]">
                  {item.name}
                </h3>
                <p className="col-start-2 text-[11px] leading-[1.7] text-[#929292] sm:col-start-auto">
                  {item.detail}
                </p>
                <strong className="row-start-1 whitespace-nowrap pt-0.5 text-right font-mono text-[10px] font-medium uppercase tracking-[0.05em] text-[#F0EDEB] sm:row-auto sm:text-[11px]">
                  from {item.price}
                </strong>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-[760px] text-[10px] leading-[1.75] text-[#777777]">
              Introductory prices in USD for the scope described. Any applicable taxes, hosting, paid APIs, subscriptions and third-party licences are separate and confirmed before work begins.
            </p>
            <button type="button" onClick={() => onNavigate('/contact')} className="studio-text-link shrink-0">
              <span>Ask about your scope</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 sm:py-28">
        <div className="site-container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">03 — What I do</span>
              <h2 className="mt-4 font-display text-[clamp(40px,5.8vw,76px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]">
                The work I take on.
              </h2>
            </div>
            <p className="max-w-[360px] text-[12px] leading-[1.85] text-[#929292]">
              Bring me an idea, a product that needs work, or a process that wastes your time. I’ll help define the right scope before anything gets built.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {CAPABILITIES.map((service) => (
              <article
                key={service.id}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="home-service-card card-spotlight min-w-0 border border-[#303030] bg-[#101010] px-5 py-7 sm:px-7 sm:py-8"
                style={{ borderTopColor: service.accentHex, borderTopWidth: '2px' }}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#777777]">
                    {service.index} / SERVICE
                  </span>
                  <span className="h-px flex-1 bg-[#282828]" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#777777]">
                    from {service.startingPrice}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[25px] font-medium leading-[1.05] tracking-[-0.045em] text-[#EDEDED]">
                  {service.title}
                </h3>
                <p className="mt-3 font-display text-[17px] leading-[1.35] tracking-[-0.025em] text-[#FFB7C5]">
                  {service.headline}
                </p>
                <p className="mt-3 max-w-[520px] text-[12px] leading-[1.85] text-[#969696]">
                  {service.description}
                </p>
                {service.priceNote && <p className="mt-2 text-[10px] leading-[1.7] text-[#777777]">{service.priceNote}</p>}
                <div className="mt-4 border-l border-[#454545] pl-3.5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#777777]">A good fit for</span>
                  <p className="mt-1 text-[11px] leading-[1.7] text-[#B5B5B5]">{service.bestFor}</p>
                  <p className="mt-2 text-[10px] leading-[1.7] text-[#777777]">{service.scopeNote}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <span key={item} className="border border-[#343434] px-2.5 py-1.5 text-[9px] leading-[1.5] text-[#B0B0B0]">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="home-service-card__scope mt-6 grid grid-cols-1 gap-5 border-t border-[#303030] pt-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <div className="mb-3 flex items-center gap-2">
                      <Check className="h-3 w-3 text-[#FFB7C5]" aria-hidden="true" />
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#D4D0CE]">Included in the starter</span>
                    </div>
                    <ul className="space-y-2">
                      {service.includes.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[10px] leading-[1.65] text-[#A6A6A6]">
                          <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#777777]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="min-w-0 border-t border-[#292929] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                    <div className="mb-3 flex items-center gap-2">
                      <Minus className="h-3 w-3 text-[#777777]" aria-hidden="true" />
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#777777]">Scoped separately</span>
                    </div>
                    <ul className="space-y-2">
                      {service.notIncluded.slice(0, 2).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[10px] leading-[1.65] text-[#777777]">
                          <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#444444]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-6">
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#777777]">
              SCOPE AND MILESTONES AGREED BEFORE THE BUILD
            </span>
            <button
              type="button"
              onClick={() => onNavigate('/capabilities')}
              className="studio-text-link"
            >
              <span>See all service details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      <section className="home-process-section border-y border-[#262626] bg-[#0F0F0F] py-20 sm:py-28">
        <div className="site-container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">04 — From first note to handover</span>
              <h2 className="mt-4 max-w-[780px] font-display text-[clamp(38px,5.7vw,72px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]">
                No mystery between brief and build.
              </h2>
            </div>
            <p className="max-w-[360px] text-[12px] leading-[1.85] text-[#929292]">
              A small, visible process keeps decisions moving and makes it easier to spot a scope change before it becomes a surprise.
            </p>
          </div>

          <div className="home-process-grid grid grid-cols-1 gap-0 sm:grid-cols-2 xl:grid-cols-4">
            {HOME_PROCESS.map((step) => (
              <article key={step.index} className="home-process-card group relative border-t border-[#454545] px-0 py-6 sm:px-5 sm:py-7 first:sm:pl-0 last:sm:pr-0">
                <div className="home-process-card__head flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#FFB7C5]">{step.index} / PROCESS</span>
                  <span className="home-process-card__node" aria-hidden="true" />
                </div>
                <h3 className="mt-7 max-w-[230px] font-display text-[24px] font-medium leading-[1.05] tracking-[-0.045em] text-[#EDEDED]">{step.title}</h3>
                <p className="mt-3 max-w-[280px] text-[11px] leading-[1.85] text-[#929292]">{step.detail}</p>
                <div className="mt-6 border-l border-[#FFB7C5]/40 pl-3">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#777777]">You leave this step with</span>
                  <p className="mt-1.5 text-[10px] leading-[1.7] text-[#C5C1BF]">{step.output}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* In-house projects now follow the point of view and services. */}
      <section id="work" className="border-t border-[#262626] py-24 sm:py-28">
        <div className="site-container">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">05 — Products & client work</span>
              <h2 className="mt-4 font-display text-[clamp(40px,5.8vw,74px)] font-medium leading-[0.95] tracking-[-0.065em] text-[#EDEDED]">
                Products & client work.
              </h2>
            </div>
            <p className="max-w-[370px] text-[12px] leading-[1.85] text-[#929292]">
              Amp is in closed beta, Zenith is in development, and TWins Detailing is a client website MVP for a Polish automotive studio. Each case shows the work at its actual stage.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.16fr_0.84fr] lg:gap-12">
            <article className="group flex flex-col">
              <button
                type="button"
                onClick={() => onNavigate(amp.route)}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="card-spotlight relative min-h-[420px] flex-1 cursor-pointer overflow-hidden rounded-[4px] border border-white/10 bg-[#12140F] text-left sm:min-h-[490px]"
              >
                <AmpProjectCover />
                <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between bg-gradient-to-b from-black/15 via-transparent to-black/75 p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/80">
                      {amp.stage} · {amp.platform}
                    </span>
                    <span className="font-mono text-[10px] text-white/70">01 / 03</span>
                  </div>
                  <div>
                    <span className="block font-display text-[clamp(48px,6vw,78px)] font-medium leading-[0.85] tracking-[-0.075em] text-[#C8FF00]">
                      amp.
                    </span>
                    <span className="mt-2.5 block font-mono text-[9px] uppercase tracking-[0.16em] text-white/80">
                      TRAINING HISTORY YOU CAN USE
                    </span>
                  </div>
                </div>
              </button>

              <div className="flex items-start justify-between gap-4 pt-5">
                <div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.035em] text-[#EDEDED]">amp.</h3>
                  <p className="mt-1.5 max-w-[460px] text-[12px] leading-[1.7] text-[#888888]">{amp.tagline}</p>
                  <button type="button" onClick={() => onNavigate(amp.route)} className="studio-text-link mt-3">
                    <span>Explore Amp</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="Open Amp detail page"
                  onClick={() => onNavigate(amp.route)}
                  className="studio-icon-button shrink-0"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>

            <div className="flex flex-col border-t border-[#2E2E2E]">
              {[
                { product: detailing, idx: '02', accentClass: 'hover:text-[#F0161D]' },
                { product: zenith, idx: '03', accentClass: 'hover:text-[#A89BFF]' },
              ].map(({ product, idx, accentClass }) => (
                <article key={product.id} className="flex flex-1 items-center border-b border-[#2E2E2E] py-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(product.route)}
                    className="group grid w-full cursor-pointer grid-cols-[120px_1fr] items-center gap-5 text-left sm:grid-cols-[150px_1fr]"
                  >
                    <div className="relative aspect-[1.15] overflow-hidden rounded-[2px] border border-white/10 bg-[#131316]">
                      {product.id === 'detailing' ? (
                        <DetailingProjectCover />
                      ) : (
                        <ProductCanvas3D productId={product.id} intensity={0.5} />
                      )}
                    </div>
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-[#777777]">
                        {idx} / {product.stage}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.045em] text-[#EDEDED]">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-[11px] leading-[1.7] text-[#929292]">{product.tagline}</p>
                      <span className={`mt-3 inline-flex items-center gap-1.5 text-[10px] text-[#AAAAAA] transition-colors ${accentClass}`}>
                        <span>{product.id === 'detailing' ? 'Try the interactive case' : 'See project'}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>
                  </button>
                </article>
              ))}

              <div className="pt-6">
                <button type="button" onClick={() => onNavigate('/work')} className="studio-text-link">
                  <span>View all projects</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#262626] py-20 sm:py-28">
        <div className="site-container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">06 — Where I can help</span>
              <h2 className="mt-4 max-w-[780px] font-display text-[clamp(38px,5.7vw,72px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]">
                Start with the problem you already have.
              </h2>
            </div>
            <p className="max-w-[360px] text-[12px] leading-[1.85] text-[#929292]">
              You do not need to know the technology or arrive with a finished specification. Start with the part that is unclear, slow or getting in the way.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {HOME_SCENARIOS.map((item) => (
              <article key={item.index} className="home-scenario-card group min-w-0 border border-[#303030] bg-[#101010] p-6 sm:p-7" style={{ '--scenario-accent': item.accent } as React.CSSProperties & { '--scenario-accent': string }}>
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#888888]">{item.index}</span>
                <div className="home-scenario-card__line my-7 h-px w-full bg-[#343434]" />
                <h3 className="max-w-[300px] font-display text-[25px] font-medium leading-[1.08] tracking-[-0.045em] text-[#EDEDED]">{item.title}</h3>
                <p className="mt-4 text-[11px] leading-[1.8] text-[#929292]">{item.problem}</p>
                <div className="mt-7 border-t border-[#303030] pt-5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#777777]">A sensible starting point</span>
                  <p className="mt-2 text-[11px] leading-[1.75] text-[#C4C0BE]">{item.startingPoint}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ways of working */}
      <section className="border-t border-[#262626] bg-white/[0.012] py-24 sm:py-28">
        <div className="site-container">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">07 — Working together</span>
              <h2 className="mt-4 font-display text-[clamp(40px,5.8vw,72px)] font-medium leading-[0.95] tracking-[-0.065em] text-[#EDEDED]">
                Start where you are.
              </h2>
            </div>
            <p className="max-w-[360px] text-[12px] leading-[1.85] text-[#929292]">
              You don’t need a perfect specification. Bring me the problem or a rough idea. I’ll help you define a sensible first step.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {ENGAGEMENTS.map((eng) => (
              <article
                key={eng.id}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="card-spotlight flex flex-col justify-between rounded-[4px] border border-[#2C2C2C] bg-gradient-to-br from-white/[0.03] to-white/[0.006] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.15em] text-[#777777]">
                    <span>{eng.index} / STARTING POINT</span>
                    <span className="text-[#FFB7C5]">{eng.duration}</span>
                  </div>
                  <h3 className="mb-3 mt-6 font-display text-2xl font-medium tracking-[-0.045em] text-[#EDEDED]">
                    {eng.title}
                  </h3>
                  <p className="text-[12px] leading-[1.8] text-[#969696]">{eng.description}</p>
                </div>
                <ul className="mt-6 space-y-2.5 border-t border-[#2A2A2A] pt-5">
                  {eng.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-[11px] text-[#B6B6B6]">
                      <span className="select-none text-[#666666]">—</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-handover-section border-t border-[#262626] bg-[#101010] py-20 sm:py-24">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="eyebrow-rule">08 — Ownership & handover</span>
            <h2 className="mt-4 max-w-[520px] font-display text-[clamp(38px,5.5vw,68px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]">
              The work should stay yours.
            </h2>
            <p className="mt-5 max-w-[440px] text-[12px] leading-[1.9] text-[#929292]">
              Handover is part of the project, not an afterthought. The exact files and access depend on the agreed service, but ownership and responsibilities are discussed before the build starts.
            </p>
            <button type="button" onClick={() => onNavigate('/capabilities')} className="studio-text-link mt-5">
              <span>Review service boundaries</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
            {HOME_HANDOVER.map((item, index) => (
              <article key={item.title} className="home-handover-item border-t border-[#393939] py-5 sm:px-5 sm:py-6 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono text-[9px] tracking-[0.15em] text-[#FFB7C5]">0{index + 1} / HANDOVER</span>
                <h3 className="mt-3 font-display text-[22px] font-medium tracking-[-0.04em] text-[#EDEDED]">{item.title}</h3>
                <p className="mt-2 max-w-[310px] text-[11px] leading-[1.8] text-[#929292]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#262626] py-20 sm:py-24">
        <div className="site-container">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-rule">09 — Before you reach out</span>
              <h2 className="mt-4 font-display text-[clamp(36px,5.2vw,62px)] font-medium leading-[0.95] tracking-[-0.06em] text-[#EDEDED]">
                A few useful answers.
              </h2>
            </div>
            <p className="max-w-[330px] text-[11px] leading-[1.8] text-[#888888]">
              Clear expectations make a better first conversation.
            </p>
          </div>
          <div className="home-faq-list border-t border-[#373737]">
            {HOME_FAQS.map((item, index) => (
              <details key={item.question} className="home-faq group border-b border-[#373737]">
                <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 py-4">
                  <span className="flex items-start gap-4 sm:items-center">
                    <span className="pt-1 font-mono text-[9px] text-[#FFB7C5] sm:pt-0">0{index + 1}</span>
                    <span className="font-display text-[17px] font-medium tracking-[-0.03em] text-[#E7E4E2] sm:text-[19px]">{item.question}</span>
                  </span>
                  <span className="home-faq__plus relative h-5 w-5 shrink-0" aria-hidden="true" />
                </summary>
                <div className="pb-5 pl-8 sm:pl-10">
                  <p className="max-w-[760px] text-[12px] leading-[1.85] text-[#929292]">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final invitation */}
      <section className="border-t border-[#262626] bg-[radial-gradient(ellipse_52%_100%_at_20%_50%,rgba(255,255,255,0.03),transparent_72%)] py-24">
        <div className="site-container flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow-rule">10 — About EMTID Labs</span>
            <h2 className="mt-5 font-display text-[clamp(40px,6vw,72px)] font-medium leading-[0.94] tracking-[-0.07em] text-[#EDEDED]">
              Have something
              <br />
              worth building<span className="text-[#FFB7C5]">?</span>
            </h2>
            <p className="mt-5 max-w-[540px] text-[13px] leading-[1.85] text-[#999999]">
              I’m Tihon, founder of EMTID Labs. Tell me what you’re trying to improve or bring to life. I’ll help work out a sensible first step.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => onNavigate('/studio')} className="studio-text-link">
              <span>More about the studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button type="button" onClick={() => onNavigate('/contact')} className="studio-button">
              <span>Start a conversation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
