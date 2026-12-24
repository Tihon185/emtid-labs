import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { handleSpotlightLeave, handleSpotlightMove } from '../components/interactive/ProductSimulators';
import { ProductCanvas3D } from '../components/three/ProductCanvas3D';
import { PRODUCTS } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface WorkPageProps {
  onNavigate: (route: RoutePath) => void;
}

type FilterKey = 'all' | 'android' | 'concepts';

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const amp = PRODUCTS.find((p) => p.id === 'amp')!;
  const zenith = PRODUCTS.find((p) => p.id === 'zenith')!;
  const vitalis = PRODUCTS.find((p) => p.id === 'vitalis')!;

  const showAmp = filter === 'all' || filter === 'android';
  const showZenith = filter === 'all' || filter === 'concepts';
  const showVitalis = filter === 'all' || filter === 'concepts';

  return (
    <div>
      {/* Page Hero */}
      <section className="pt-36 sm:pt-40 pb-16 sm:pb-20 border-b border-[#262626] bg-[radial-gradient(ellipse_58%_50%_at_78%_12%,rgba(225,220,216,0.035),transparent_72%)]">
        <div className="site-container">
          <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777] mb-6">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#EDEDED] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-[#A3A3A3]">Work</span>
          </div>

          <span className="eyebrow-rule">Our work &amp; studio projects</span>
          <h1 className="font-display font-medium text-[clamp(40px,8vw,106px)] leading-[0.9] tracking-[-0.075em] text-[#EDEDED] mt-5 max-w-[980px]">
            Products shaped
            <br />
            <span className="outline-stroke">for daily use.</span>
          </h1>
          <p className="mt-6 max-w-[560px] text-[14px] leading-[1.9] text-[#999999]">
            These are products I’m building inside the studio. Amp is in closed beta; Zenith and Vitalis are earlier explorations. Each project page shows what exists today, not just the original idea.
          </p>

          {/* Architectural Filter Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: 'All projects (03)' },
                { key: 'android', label: 'Android' },
                { key: 'concepts', label: 'Product concepts' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={filter === tab.key}
                className={`min-h-[44px] px-4 py-2 font-mono text-[10px] tracking-[0.12em] uppercase border rounded-[2px] transition-colors cursor-pointer ${
                  filter === tab.key
                    ? 'border-[#FFB7C5]/70 bg-[#FFB7C5]/10 text-[#EDEDED]'
                    : 'border-[#2E2E2E] text-[#888888] hover:text-[#EDEDED] hover:border-[#4A4A4A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured & Secondary Portfolio Index */}
      <section className="py-20 sm:py-24">
        <div className="site-container space-y-14">
          {showAmp && (
            <article className="group">
              <button
                type="button"
                onClick={() => onNavigate(amp.route)}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="card-spotlight w-full text-left relative min-h-[340px] sm:min-h-[440px] border border-white/10 rounded-[4px] bg-[#131510] overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0">
                  <div className="absolute inset-0 flex items-end justify-center gap-3 px-5 pt-8 sm:gap-6 sm:px-12">
                    <img src="/assets/amp/amp-train.webp" alt="" className="hidden h-[72%] max-w-[25%] -translate-y-4 rounded-t-[14px] border border-white/10 object-contain opacity-60 shadow-2xl sm:block" />
                    <img src="/assets/amp/amp-home.webp" alt="" className="h-[88%] max-w-[33%] rounded-t-[16px] border border-white/10 object-contain shadow-2xl" />
                    <img src="/assets/amp/amp-stats.webp" alt="" className="hidden h-[72%] max-w-[25%] -translate-y-4 rounded-t-[14px] border border-white/10 object-contain opacity-60 shadow-2xl sm:block" />
                  </div>
                </div>
                <div className="relative z-10 h-full min-h-[340px] sm:min-h-[440px] p-6 sm:p-10 flex flex-col justify-between bg-gradient-to-b from-black/15 via-transparent to-black/75 pointer-events-none">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-white/80">
                      01 / IN-HOUSE PRODUCT · {amp.stage}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#C8FF00]">
                      APP BUILD COMPLETE ↗
                    </span>
                  </div>
                  <div className="font-display font-medium text-[clamp(62px,11vw,140px)] leading-[0.8] tracking-[-0.085em] text-[#C8FF00]">
                    amp.
                  </div>
                </div>
              </button>

              <div className="pt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
                    {amp.category}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.05em] text-[#EDEDED] mt-2">
                    {amp.name} — {amp.tagline}
                  </h2>
                  <p className="mt-2.5 max-w-[680px] text-[12px] leading-[1.85] text-[#929292]">
                    {amp.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(amp.route)}
                  className="studio-button shrink-0"
                >
                  <span>View project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {showZenith && (
              <article className="group">
                <button
                  type="button"
                  onClick={() => onNavigate(zenith.route)}
                  onPointerMove={handleSpotlightMove}
                  onPointerLeave={handleSpotlightLeave}
                  className="card-spotlight w-full text-left relative aspect-[1.42] border border-white/10 rounded-[4px] bg-[#121118] overflow-hidden cursor-pointer"
                >
                  <div className="absolute inset-0">
                    <ProductCanvas3D productId="zenith" intensity={0.6} />
                  </div>
                  <div className="relative z-10 h-full p-6 flex flex-col justify-between bg-gradient-to-b from-black/15 via-transparent to-black/75 pointer-events-none">
                    <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-white/80">
                      02 / {zenith.stage}
                    </span>
                    <span className="font-display text-5xl font-medium tracking-[-0.07em] text-[#E1DEFF]">
                      ZENITH
                    </span>
                  </div>
                </button>
                <div className="pt-5">
                  <span className="font-mono text-[8px] tracking-[0.14em] uppercase text-[#777777]">
                    {zenith.category}
                  </span>
                  <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-[#EDEDED] mt-1.5">
                    {zenith.name}
                  </h2>
                  <p className="mt-2 text-[12px] leading-[1.8] text-[#929292]">{zenith.summary}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate(zenith.route)}
                    className="mt-4 studio-button"
                  >
                    <span>View project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            )}

            {showVitalis && (
              <article className="group">
                <button
                  type="button"
                  onClick={() => onNavigate(vitalis.route)}
                  onPointerMove={handleSpotlightMove}
                  onPointerLeave={handleSpotlightLeave}
                  className="card-spotlight w-full text-left relative aspect-[1.42] border border-white/10 rounded-[4px] bg-[#171310] overflow-hidden cursor-pointer"
                >
                  <div className="absolute inset-0">
                    <ProductCanvas3D productId="vitalis" intensity={0.55} />
                  </div>
                  <div className="relative z-10 h-full p-6 flex flex-col justify-between bg-gradient-to-b from-black/15 via-transparent to-black/75 pointer-events-none">
                    <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-white/80">
                      03 / {vitalis.stage}
                    </span>
                    <span className="font-display text-5xl font-medium tracking-[-0.07em] text-[#F2D6B7]">
                      vitalis
                    </span>
                  </div>
                </button>
                <div className="pt-5">
                  <span className="font-mono text-[8px] tracking-[0.14em] uppercase text-[#777777]">
                    {vitalis.category}
                  </span>
                  <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-[#EDEDED] mt-1.5">
                    {vitalis.name}
                  </h2>
                  <p className="mt-2 text-[12px] leading-[1.8] text-[#929292]">{vitalis.summary}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate(vitalis.route)}
                    className="mt-4 studio-button"
                  >
                    <span>View project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* Engineering Principles Index */}
      <section className="py-20 border-t border-[#262626] bg-white/[0.012]">
        <div className="site-container">
          <span className="eyebrow-rule">Engineering standard</span>
          <h2 className="font-display font-medium text-[clamp(34px,4.6vw,56px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED] mt-4 mb-10">
            What carries over to your build.
          </h2>

          <div className="border-t border-[#333333]">
            {[
              {
                num: '01',
                title: 'Clear, task-led mobile interaction',
                detail:
                  'We focus on the main task first: readable information, understandable controls, and a flow that does not make everyday actions feel like work.',
              },
              {
                num: '02',
                title: 'Web experiences with a point of view',
                detail:
                  'A considered visual system, responsive layout, and purposeful motion. 3D is used when it strengthens the story rather than as decoration.',
              },
              {
                num: '03',
                title: 'AI that fits the workflow',
                detail:
                  'Integrations and automations are planned around the actual process, with clear outputs, review points, and sensible failure handling.',
              },
            ].map((row) => (
              <div
                key={row.num}
                className="grid grid-cols-1 md:grid-cols-[60px_0.75fr_1fr] gap-4 md:gap-8 py-6 border-b border-[#333333] items-baseline"
              >
                <span className="font-mono text-[10px] text-[#777777]">{row.num}</span>
                <h3 className="font-display text-xl font-medium tracking-[-0.04em] text-[#EDEDED]">
                  {row.title}
                </h3>
                <p className="text-[12px] leading-[1.8] text-[#929292] max-w-[520px]">
                  {row.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
