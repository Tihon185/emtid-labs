import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { handleSpotlightLeave, handleSpotlightMove } from '../components/interactive/ProductSimulators';
import { HeroOpticsCanvas } from '../components/three/HeroOpticsCanvas';
import { ProductCanvas3D } from '../components/three/ProductCanvas3D';
import { CLIENT_OUTCOMES, ENGAGEMENTS, PRODUCTS, STUDIO_INFO } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
}

const MANIFESTO_WORDS =
  'Good software starts with a real problem. We keep the goal clear, remove unnecessary steps, and build products people can use without thinking twice.'.split(
    ' '
  );

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const manifestoRef = useRef<HTMLElement | null>(null);
  const [wordRevealRatio, setWordRevealRatio] = useState(0.38);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerTargetRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
    };
  };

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
      {/* 01. Seamless Unboxed Hero with Full-Stage Raymarched 3D Optics */}
      <section
        onPointerMove={handleHeroPointerMove}
        className="relative min-h-[min(900px,100svh)] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[radial-gradient(ellipse_52%_43%_at_75%_24%,rgba(220,215,212,0.035),transparent_72%)]"
      >
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-10 lg:gap-6">
          <div className="relative z-10">
            <div className="mb-8">
              <span className="eyebrow-rule">
                Independent software studio · {STUDIO_INFO.availability}
              </span>
            </div>

            <h1 className="font-display font-medium text-[clamp(54px,8.2vw,126px)] leading-[0.87] tracking-[-0.075em] text-[#F2F0EF] max-w-[820px]">
              <span className="block">Software that</span>
              <span className="block outline-stroke">makes sense.</span>
            </h1>

            <p className="mt-8 max-w-[460px] text-[14px] leading-[1.85] text-[#AAAAAA]">
              We’re EMTID Labs, an independent software studio. We design and build websites, mobile apps and practical AI tools. The goal is simple: make everyday tasks easier with products that are clear, fast and genuinely useful.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-4 min-h-[48px] px-6 rounded-full bg-[#E8E6E3] text-[#111111] text-[11px] font-semibold transition-all duration-300 hover:bg-white hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex items-center gap-2 text-[12px] text-[#A7A7A7] hover:text-[#FFB7C5] transition-colors cursor-pointer"
              >
                <span>See our work</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Unboxed 3D crystal stage integrated straight into obsidian canvas */}
          <div className="relative flex flex-col items-center">
            <HeroOpticsCanvas pointerTargetRef={pointerTargetRef} />
            <div className="w-full flex items-center justify-between px-2 mt-1 pointer-events-none select-none">
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#6E6E6E]">
                EMTID LABS / OPTICAL STUDY 001
              </span>
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#6E6E6E]">
                MOVE TO STEER THE LIGHT
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Index Bar */}
      <section aria-label="Studio details" className="border-y border-[#262626] py-4 bg-[#0A0A0A]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] tracking-[0.16em] uppercase text-[#777777]">
          <span>EMTID LABS / INDEPENDENT PRODUCT STUDIO</span>
          <a href="#statement" className="text-[#AAAAAA] hover:text-[#FFB7C5] transition-colors">
            SCROLL TO EXPLORE ↓
          </a>
          <span className="hidden sm:inline">STRATEGY · 3D WEB · ANDROID · APPLIED AI</span>
        </div>
      </section>

      {/* 01. Scroll-Driven Word-Fill Manifesto */}
      <section id="statement" ref={manifestoRef} className="py-24 sm:py-32">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <span className="eyebrow-rule">01 — A point of view</span>
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#6E6E6E]">
              CLEAR INTENT / CONSIDERED EXECUTION
            </span>
          </div>

          <h2 className="font-display font-medium text-[clamp(34px,5.2vw,68px)] leading-[1.04] tracking-[-0.055em] max-w-[1120px]">
            {MANIFESTO_WORDS.map((word, idx) => {
              const threshold = (idx + 1) / MANIFESTO_WORDS.length;
              const lit = wordRevealRatio >= threshold;
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`transition-colors duration-300 ${
                    lit ? 'text-[#EDEDED]' : 'text-[#3F3F3F]'
                  }`}
                >
                  {word}{' '}
                </span>
              );
            })}
          </h2>

          <div className="mt-14 pt-8 border-t border-[#262626] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="max-w-[500px] text-[13px] leading-[1.85] text-[#9A9A9A]">
              A product should feel straightforward to use. Getting there takes work: clear decisions, careful engineering and attention to the small moments people repeat every day.
            </p>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#777777] sm:text-right">
              Useful by nature. <span className="text-[#FFB7C5]">Precise by design.</span>
            </p>
          </div>
        </div>
      </section>

      {/* 02. Studio Snapshot Panel */}
      <section className="pb-24 sm:pb-28">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div
            onPointerMove={handleSpotlightMove}
            onPointerLeave={handleSpotlightLeave}
            className="card-spotlight border border-[#262626] rounded-[4px] bg-[#111111] p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center"
          >
            <div>
              <span className="eyebrow-rule">02 — Studio snapshot</span>
              <h2 className="font-display font-medium text-[clamp(38px,5vw,60px)] leading-[0.94] tracking-[-0.065em] text-[#EDEDED] mt-5">
                Independent
                <br />
                by design<span className="text-[#FFB7C5]">.</span>
              </h2>
              <p className="mt-5 text-[13px] leading-[1.85] text-[#9A9A9A] max-w-[440px]">
                We keep the studio small on purpose. You speak directly with the person shaping and building your product, so decisions stay clear and details don’t get lost between the first brief and the finished work.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5 border-t lg:border-t-0 lg:border-l border-[#262626] pt-7 lg:pt-0 lg:pl-10">
              {CLIENT_OUTCOMES.map((item, idx) => (
                <div key={item.label} className="space-y-2">
                  <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#666666]">
                    0{idx + 1} / PROOF
                  </span>
                  <strong className="block font-display text-[36px] sm:text-[40px] leading-none font-medium tracking-[-0.06em] text-[#EDEDED] tabular-nums">
                    {item.metric}
                  </strong>
                  <div className="text-[12px] font-medium text-[#D6D6D6]">{item.label}</div>
                  <p className="text-[11px] leading-[1.65] text-[#7E7E7E]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capability Ticker */}
      <section aria-label="EMTID Labs disciplines" className="border-y border-[#262626] py-5 overflow-hidden capability-ticker">
        <div className="capability-ticker-track font-mono text-[10px] tracking-[0.22em] uppercase text-[#888888] gap-10">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-10 shrink-0 pr-10">
              <span>WEB &amp; PRODUCT DESIGN</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFB7C5]/60" />
              <span>INTERACTIVE 3D WEB</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#A89BFF]/60" />
              <span>MOBILE APPS</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF00]/60" />
              <span>AI &amp; BUSINESS AUTOMATION</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFA16F]/60" />
            </div>
          ))}
        </div>
      </section>

      {/* 03. Asymmetric Product Portfolio Stage */}
      <section className="py-24 sm:py-28">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="eyebrow-rule">03 — Flagship labs & proof</span>
              <h2 className="font-display font-medium text-[clamp(40px,5.8vw,74px)] leading-[0.95] tracking-[-0.065em] text-[#EDEDED] mt-4">
                Products we’ve built.
                <br />
                Ideas we’re working on.
              </h2>
            </div>
            <p className="max-w-[340px] text-[12px] leading-[1.85] text-[#8D8D8D]">
              We build some of these products ourselves. Amp is ready; Zenith and Vitalis are still in development. Each project shows a different part of our work — from everyday mobile experiences to ideas that are still taking shape.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.16fr_0.84fr] gap-8 lg:gap-12 items-stretch">
            {/* Featured Amp Card */}
            <article className="group flex flex-col">
              <button
                type="button"
                onClick={() => onNavigate(amp.route)}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="card-spotlight relative text-left flex-1 min-h-[420px] sm:min-h-[490px] border border-white/10 rounded-[4px] bg-[#12140F] overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0">
                  <ProductCanvas3D productId="amp" intensity={0.62} />
                </div>
                <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-b from-black/15 via-transparent to-black/75 pointer-events-none">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-white/80">
                      {amp.stage} · {amp.platform}
                    </span>
                    <span className="font-mono text-[10px] text-white/70">01 / 03</span>
                  </div>
                  <div>
                    <span className="block font-display font-medium text-[clamp(48px,6vw,78px)] leading-[0.85] tracking-[-0.075em] text-[#C8FF00]">
                      amp.
                    </span>
                    <span className="block mt-2.5 font-mono text-[9px] tracking-[0.16em] uppercase text-white/80">
                      TRAINING MEMORY, MADE USEFUL
                    </span>
                  </div>
                </div>
              </button>

              <div className="pt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.035em] text-[#EDEDED]">
                    amp.
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-[1.7] text-[#888888] max-w-[460px]">
                    {amp.tagline}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(amp.route)}
                    className="mt-3 inline-flex items-center gap-2 text-[11px] text-[#A7A7A7] hover:text-[#C8FF00] transition-colors cursor-pointer"
                  >
                    <span>Explore Amp &amp; Live Console</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="Open Amp detail page"
                  onClick={() => onNavigate(amp.route)}
                  className="w-9 h-9 shrink-0 grid place-items-center rounded-full border border-[#383838] text-[#AAAAAA] group-hover:text-white group-hover:border-white/50 transition-all cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>

            {/* Right Stack: Zenith & Vitalis */}
            <div className="flex flex-col border-t border-[#2E2E2E]">
              {[
                { product: zenith, idx: '02', accentClass: 'hover:text-[#A89BFF]' },
                { product: vitalis, idx: '03', accentClass: 'hover:text-[#DFA16F]' },
              ].map(({ product, idx, accentClass }) => (
                <article
                  key={product.id}
                  className="flex-1 border-b border-[#2E2E2E] py-5 flex items-center"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate(product.route)}
                    className="w-full text-left grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr] gap-5 items-center group cursor-pointer"
                  >
                    <div className="aspect-[1.15] border border-white/10 rounded-[2px] bg-[#131316] overflow-hidden">
                      <ProductCanvas3D productId={product.id} intensity={0.5} />
                    </div>
                    <div>
                      <span className="block font-mono text-[8px] tracking-[0.14em] uppercase text-[#777777]">
                        {idx} / {product.stage}
                      </span>
                      <h3 className="font-display text-2xl font-medium tracking-[-0.045em] text-[#EDEDED] mt-2">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-[11px] leading-[1.7] text-[#929292]">
                        {product.tagline}
                      </p>
                      <span
                        className={`mt-3 inline-flex items-center gap-1.5 text-[10px] text-[#AAAAAA] transition-colors ${accentClass}`}
                      >
                        <span>See the project</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                </article>
              ))}

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/work')}
                  className="inline-flex items-center gap-2 text-[12px] text-[#AAAAAA] hover:text-[#FFB7C5] transition-colors cursor-pointer"
                >
                  <span>View complete product portfolio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Client Engagement Models */}
      <section className="py-24 sm:py-28 border-t border-[#262626] bg-white/[0.012]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="eyebrow-rule">04 — Working together</span>
              <h2 className="font-display font-medium text-[clamp(40px,5.8vw,72px)] leading-[0.95] tracking-[-0.065em] text-[#EDEDED] mt-4">
                A clear path
                <br />
                from idea to release.
              </h2>
            </div>
            <p className="max-w-[330px] text-[12px] leading-[1.85] text-[#8D8D8D]">
              Some projects need a clear plan; others need a full build or ongoing help. These are three straightforward ways to work with us. We agree on the scope up front and keep communication direct.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ENGAGEMENTS.map((eng) => (
              <article
                key={eng.id}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="card-spotlight border border-[#2C2C2C] rounded-[4px] bg-gradient-to-br from-white/[0.03] to-white/[0.006] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.15em] uppercase text-[#777777]">
                    <span>{eng.index} / ENGAGEMENT</span>
                    <span className="text-[#FFB7C5]">{eng.duration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.045em] text-[#EDEDED] mt-6 mb-3">
                    {eng.title}
                  </h3>
                  <p className="text-[12px] leading-[1.8] text-[#969696]">{eng.description}</p>
                </div>

                <ul className="mt-6 pt-5 border-t border-[#2A2A2A] space-y-2.5">
                  {eng.outcomes.map((outcome) => (
                    <li key={outcome} className="text-[11px] text-[#B6B6B6] flex items-start gap-2.5">
                      <span className="text-[#666666] select-none">—</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#262626] flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#777777]">
              FROM FIRST CONVERSATION TO RELEASE
            </span>
            <button
              type="button"
              onClick={() => onNavigate('/capabilities')}
              className="inline-flex items-center gap-2 text-[12px] text-[#AAAAAA] hover:text-[#FFB7C5] transition-colors cursor-pointer"
            >
              <span>Explore full capabilities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 05. Studio Bridge */}
      <section className="py-24 border-t border-[#262626] bg-[radial-gradient(ellipse_52%_100%_at_20%_50%,rgba(255,255,255,0.03),transparent_72%)]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="eyebrow-rule">05 — Founder-led studio</span>
            <h2 className="font-display font-medium text-[clamp(40px,6vw,72px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] mt-5">
              Small by choice.
              <br />
              <span className="outline-stroke">Close to the craft.</span>
            </h2>
            <p className="mt-5 max-w-[540px] text-[13px] leading-[1.85] text-[#999999]">
              EMTID Labs is led by {STUDIO_INFO.founder}. You work directly with the person making the product — from the first conversation to the details that make it feel finished.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/studio')}
              className="inline-flex items-center justify-center gap-4 min-h-[48px] px-6 rounded-full border border-white/25 text-[#EDEDED] text-[11px] font-medium hover:border-white/50 hover:bg-white/[0.05] transition-all cursor-pointer"
            >
              <span>Meet the studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-4 min-h-[48px] px-6 rounded-full bg-[#E8E6E3] text-[#111111] text-[11px] font-semibold hover:bg-white transition-all cursor-pointer"
            >
              <span>Tell us what you’re building</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
