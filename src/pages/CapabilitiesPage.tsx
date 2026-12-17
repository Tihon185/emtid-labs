import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { handleSpotlightLeave, handleSpotlightMove } from '../components/interactive/ProductSimulators';
import { CapabilitiesConstellation3D } from '../components/three/CapabilitiesConstellation3D';
import { CAPABILITIES, ENGAGEMENTS } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface CapabilitiesPageProps {
  onNavigate: (route: RoutePath) => void;
}

const PROCESS_STEPS = [
  {
    index: '01 / DISCOVER',
    title: 'Understand the problem',
    detail: 'Understand who the product is for, what they need to do and where the current process gets in their way.',
    note: 'Week 1 · Alignment',
  },
  {
    index: '02 / ARCHITECT',
    title: 'Plan the first version',
    detail: 'Map the key screens and steps, decide what belongs in the first release and choose a practical technical approach.',
    note: 'Week 1–2 · Blueprint',
  },
  {
    index: '03 / ENGINEER',
    title: 'Design and build',
    detail: 'Build the interface and the underlying functionality together, checking the experience as the product takes shape.',
    note: 'Weeks 2–7 · Execution',
  },
  {
    index: '04 / LAUNCH',
    title: 'Prepare for real use',
    detail: 'Test the important flows, fix rough edges and prepare the product for release or for your team to continue working on it.',
    note: 'Final Week · Release',
  },
];

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const activeCap = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <div>
      {/* Page Hero */}
      <section className="pt-36 sm:pt-40 pb-16 sm:pb-20 border-b border-[#262626] bg-[radial-gradient(ellipse_58%_50%_at_78%_12%,rgba(225,220,216,0.035),transparent_72%)]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777] mb-6">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#EDEDED] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-[#A3A3A3]">Capabilities</span>
          </div>

          <span className="eyebrow-rule">What we can help with</span>
          <h1 className="font-display font-medium text-[clamp(48px,8vw,106px)] leading-[0.9] tracking-[-0.075em] text-[#EDEDED] mt-5 max-w-[980px]">
            From first idea
            <br />
            <span className="outline-stroke">to working software.</span>
          </h1>
          <p className="mt-6 max-w-[580px] text-[14px] leading-[1.9] text-[#999999]">
            We help turn a clear problem into a product people can use. That might be a website, an Android app, an AI feature or a process that needs automating. We choose the simplest reliable way to build it.
          </p>
        </div>
      </section>

      {/* Interactive Discipline Ledger + 3D Constellation */}
      <section className="py-20 sm:py-24">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-start">
          <div>
            <div className="border-t border-[#353535]">
              {CAPABILITIES.map((cap) => {
                const selected = cap.id === activeId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveId(cap.id)}
                    onMouseEnter={() => setActiveId(cap.id)}
                    className={`w-full text-left py-7 border-b border-[#353535] grid grid-cols-[54px_1fr_auto] gap-4 sm:gap-6 items-start transition-colors cursor-pointer ${
                      selected ? 'bg-white/[0.025] px-4 -mx-4' : 'hover:bg-white/[0.01]'
                    }`}
                  >
                    <span
                      className="font-mono text-[10px] pt-1.5"
                      style={{ color: selected ? cap.accentHex : '#777777' }}
                    >
                      {cap.index}
                    </span>

                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.045em] text-[#EDEDED]">
                        {cap.title}
                      </h2>
                      <p className="mt-2 text-[12px] leading-[1.8] text-[#9A9A9A] max-w-[540px]">
                        {cap.description}
                      </p>

                      {selected && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {cap.deliverables.map((item) => (
                            <span
                              key={item}
                              className="px-2.5 py-1.5 border border-[#333333] text-[9px] font-mono tracking-[0.06em] uppercase text-[#C8C8C8]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#888888] pt-1.5 whitespace-nowrap">
                      {cap.timeline}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 space-y-5">
            <CapabilitiesConstellation3D activeId={activeId} />
            <div className="border border-[#262626] rounded-[4px] bg-[#111111] p-5 flex items-center justify-between gap-4">
              <div>
                <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
                  SELECTED DISCIPLINE · {activeCap.timeline}
                </span>
                <strong className="block font-display text-lg font-medium text-[#EDEDED] mt-1">
                  {activeCap.headline}
                </strong>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="shrink-0 w-10 h-10 grid place-items-center rounded-full border border-white/25 text-[#EDEDED] hover:border-[#FFB7C5] hover:text-[#FFB7C5] transition-colors cursor-pointer"
                aria-label="Inquire about this capability"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Line */}
      <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <span className="eyebrow-rule">Execution rhythm</span>
          <h2 className="font-display font-medium text-[clamp(34px,4.8vw,58px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED] mt-4 mb-12">
            A straightforward way to get from idea to release.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <article key={step.index} className="pt-5 border-t border-[#454545] flex flex-col justify-between min-h-[210px]">
                <div>
                  <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
                    {step.index}
                  </span>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.045em] text-[#EDEDED] mt-7 mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-[12px] leading-[1.8] text-[#999999]">{step.detail}</p>
                </div>
                <span className="mt-6 block font-mono text-[9px] tracking-[0.12em] uppercase text-[#6E6E6E]">
                  {step.note}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Fit */}
      <section className="py-20 sm:py-24 border-t border-[#262626]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="eyebrow-rule">Ways to engage</span>
              <h2 className="font-display font-medium text-[clamp(34px,4.8vw,58px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED] mt-4">
                Clear scope. Regular progress.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-4 min-h-[46px] px-6 rounded-full bg-[#E8E6E3] text-[#111111] text-[11px] font-semibold hover:bg-white transition-all cursor-pointer"
            >
              <span>Talk through your project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ENGAGEMENTS.map((eng) => (
              <div
                key={eng.id}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="card-spotlight border border-[#2C2C2C] rounded-[4px] bg-[#111111] p-7"
              >
                <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-[#FFB7C5]">
                  {eng.duration}
                </span>
                <h3 className="font-display text-2xl font-medium tracking-[-0.045em] text-[#EDEDED] mt-4 mb-2">
                  {eng.title}
                </h3>
                <p className="text-[11px] text-[#777777] mb-3">{eng.idealFor}</p>
                <p className="text-[12px] leading-[1.8] text-[#969696]">{eng.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
