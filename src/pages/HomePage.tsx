import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { handleSpotlightLeave, handleSpotlightMove } from '../components/interactive/ProductSimulators';
import { HeroParticleField } from '../components/three/HeroParticleField';
import { ProductCanvas3D } from '../components/three/ProductCanvas3D';
import { CAPABILITIES, ENGAGEMENTS, PRODUCTS, STUDIO_INFO } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
}

const MANIFESTO_WORDS =
  'We start with the problem, not a feature list. What needs to become easier, and what is the simplest thing that will make it happen?'.split(
    ' '
  );

const STUDIO_FACTS = [
  {
    value: '01',
    label: 'Direct contact',
    detail: 'You speak directly with the person shaping and building the product, from first scope to final details.',
  },
  {
    value: '04',
    label: 'Service areas',
    detail: 'Product strategy, websites, Android apps, and practical AI automation.',
  },
  {
    value: '03',
    label: 'In-house products',
    detail: 'Amp, Zenith, and Vitalis — each shown at its actual stage of development.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const manifestoRef = useRef<HTMLElement | null>(null);
  const [wordRevealRatio, setWordRevealRatio] = useState(0.38);

  useEffect(() => {
    const onScroll = () => {
      const el = manifestoRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.85 - rect.top) / (vh * 0.72 + rect.height * 0.35);
      setWordRevealRatio(Math.max(0.18, Math.min(1, progress)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const amp = PRODUCTS.find((p) => p.id === 'amp')!;
  const zenith = PRODUCTS.find((p) => p.id === 'zenith')!;
  const vitalis = PRODUCTS.find((p) => p.id === 'vitalis')!;

  return (
    <div>
      {/* Hero: the particle field is the canvas, not a side illustration. */}
      <section className="relative isolate flex min-h-[min(920px,100svh)] flex-col justify-center overflow-hidden bg-[#0A0A0A] pt-28 pb-8 sm:pt-32 sm:pb-10">
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <HeroParticleField />
        </div>
        <div className="hero-field-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

        <div className="site-container relative z-10 flex w-full flex-1 flex-col justify-between">
          <div className="flex items-center justify-between gap-6">
            <span className="eyebrow-rule">
              Independent software studio · {STUDIO_INFO.availability}
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-[#777777] sm:block">
              SMALL STUDIO / HANDS-ON WORK
            </span>
          </div>

          <div className="relative my-auto py-16 sm:py-20 lg:py-24">
            <div className="absolute right-0 top-5 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#777777] lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB7C5]" aria-hidden="true" />
              Less noise. More use.
            </div>

            <h1 className="font-display text-[clamp(58px,12.4vw,168px)] font-medium leading-[0.81] tracking-[-0.085em] text-[#F2F0EF]">
              <span className="block">Software that</span>
              <span className="hero-outline-type block">
                does its job<span className="hero-title-period">.</span>
              </span>
            </h1>

            <div className="mt-8 flex items-start gap-4 sm:mt-10 sm:gap-5">
              <span className="mt-1 h-11 w-px shrink-0 bg-[#FFB7C5]/70" aria-hidden="true" />
              <p className="max-w-[510px] text-[13px] leading-[1.85] text-[#B9B7B6] sm:text-[15px]">
                We’re EMTID Labs, an independent software studio. We build websites, Android apps and practical AI automations that solve everyday problems — and keep things simple for the people using them.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="studio-button"
              >
                <span>Tell us what you need</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="studio-text-link"
              >
                <span>See what we’ve built</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="max-w-[260px] font-mono text-[9px] uppercase leading-[1.8] tracking-[0.14em] text-[#777777] sm:text-right">
              <span className="text-[#EDEDED]">Direct contact</span>
              <br />
              From the first brief to the finished build
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#303030]/80 pt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#777777] sm:mt-12 sm:text-[9px]">
            <span>Product strategy / Web / Android / AI</span>
            <span className="text-[#AAAAAA]">Move through the field ↓</span>
            <span className="hidden sm:inline">Independent · Founder-led · Hands-on</span>
          </div>
        </div>
      </section>

      {/* Index */}
      <section aria-label="Studio overview" className="border-y border-[#262626] bg-[#0A0A0A] py-4">
        <div className="site-container flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[#777777]">
          <span>EMTID LABS / INDEPENDENT SOFTWARE STUDIO</span>
          <a href="#services" className="text-[#AAAAAA] transition-colors hover:text-[#FFB7C5]">
            WHAT WE CAN HELP WITH ↓
          </a>
          <span className="hidden sm:inline">ONE SMALL STUDIO · FOUR SERVICES · THREE PRODUCTS</span>
        </div>
      </section>

      {/* Brand point of view */}
      <section id="statement" ref={manifestoRef} className="py-24 sm:py-32">
        <div className="site-container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <span className="eyebrow-rule">01 — How we work</span>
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
              We want the result to make something easier for the person using it. So we work out what matters, agree what can wait, and build the simplest version that does the job properly.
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

      {/* Services */}
      <section id="services" className="py-24 sm:py-28">
        <div className="site-container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">02 — What we do</span>
              <h2 className="mt-4 font-display text-[clamp(40px,5.8vw,76px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]">
                Four ways we can help.
              </h2>
            </div>
            <p className="max-w-[360px] text-[12px] leading-[1.85] text-[#929292]">
              Bring us an idea, a product that needs work, or a process that wastes your time. We’ll work out the right scope before anything gets built.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {CAPABILITIES.map((service) => (
              <article key={service.id} className="border-t border-[#303030] py-7 sm:py-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#777777]">
                    {service.index} / SERVICE
                  </span>
                  <span className="h-px flex-1 bg-[#282828]" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#777777]">
                    {service.timeline}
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
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[10px] leading-[1.6] text-[#B0B0B0]">
                      <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#777777]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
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

      {/* In-house projects now follow the point of view and services. */}
      <section id="work" className="border-t border-[#262626] py-24 sm:py-28">
        <div className="site-container">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">03 — Our own products</span>
              <h2 className="mt-4 font-display text-[clamp(40px,5.8vw,74px)] font-medium leading-[0.95] tracking-[-0.065em] text-[#EDEDED]">
                Our own products.
              </h2>
            </div>
            <p className="max-w-[370px] text-[12px] leading-[1.85] text-[#929292]">
              Amp is complete. Zenith and Vitalis are still in development. Each project page shows what exists today, so it’s clear what’s ready and what is still taking shape.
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
                <div className="absolute inset-0">
                  <ProductCanvas3D productId="amp" intensity={0.62} />
                </div>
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
                { product: zenith, idx: '02', accentClass: 'hover:text-[#A89BFF]' },
                { product: vitalis, idx: '03', accentClass: 'hover:text-[#DFA16F]' },
              ].map(({ product, idx, accentClass }) => (
                <article key={product.id} className="flex flex-1 items-center border-b border-[#2E2E2E] py-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(product.route)}
                    className="group grid w-full cursor-pointer grid-cols-[120px_1fr] items-center gap-5 text-left sm:grid-cols-[150px_1fr]"
                  >
                    <div className="aspect-[1.15] overflow-hidden rounded-[2px] border border-white/10 bg-[#131316]">
                      <ProductCanvas3D productId={product.id} intensity={0.5} />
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
                        <span>See project</span>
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

      {/* Ways of working */}
      <section className="border-t border-[#262626] bg-white/[0.012] py-24 sm:py-28">
        <div className="site-container">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">04 — Working together</span>
              <h2 className="mt-4 font-display text-[clamp(40px,5.8vw,72px)] font-medium leading-[0.95] tracking-[-0.065em] text-[#EDEDED]">
                Start where you are.
              </h2>
            </div>
            <p className="max-w-[360px] text-[12px] leading-[1.85] text-[#929292]">
              You don’t need a perfect specification. Bring us the problem or the rough idea — we’ll help define a sensible first step.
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

      {/* Final invitation */}
      <section className="border-t border-[#262626] bg-[radial-gradient(ellipse_52%_100%_at_20%_50%,rgba(255,255,255,0.03),transparent_72%)] py-24">
        <div className="site-container flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow-rule">05 — About EMTID Labs</span>
            <h2 className="mt-5 font-display text-[clamp(40px,6vw,72px)] font-medium leading-[0.94] tracking-[-0.07em] text-[#EDEDED]">
              Have something
              <br />
              worth building<span className="text-[#FFB7C5]">?</span>
            </h2>
            <p className="mt-5 max-w-[540px] text-[13px] leading-[1.85] text-[#999999]">
              We’re EMTID Labs, a small independent software studio. Tell us what you’re trying to improve or bring to life. We’ll help work out a sensible first step.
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
