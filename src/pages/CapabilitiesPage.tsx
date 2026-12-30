import React from 'react';
import { MotionTitle } from '../components/brand/MotionTitle';
import { ProjectImageBand } from '../components/projects/ProjectImageBand';
import { ArrowRight, ArrowUpRight, Check, Minus } from 'lucide-react';
import { handleSpotlightLeave, handleSpotlightMove } from '../components/interactive/ProductSimulators';
import { CAPABILITIES, ENGAGEMENTS } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface CapabilitiesPageProps {
  onNavigate: (route: RoutePath) => void;
}

const PROCESS_STEPS = [
  {
    index: '01 / ALIGN',
    title: 'Understand the job',
    detail: 'We clarify the audience, the problem and what a useful result should look like. No build starts on a vague brief.',
  },
  {
    index: '02 / SCOPE',
    title: 'Agree the boundary',
    detail: 'You get a written scope, deliverables, exclusions, milestones and a price before implementation begins.',
  },
  {
    index: '03 / BUILD',
    title: 'Review as it takes shape',
    detail: 'I share working progress, collect consolidated feedback and flag changes that affect scope or budget early.',
  },
  {
    index: '04 / HAND OVER',
    title: 'Leave with the work',
    detail: 'The agreed build, source files and practical handover notes are delivered. Further support is arranged separately.',
  },
];

const SCOPE_FAQS = [
  {
    question: 'Are the prices fixed for every project?',
    answer: 'No. They are starting prices for the specific starter scope shown on this page. After a short conversation I confirm the deliverables, exclusions, timeline and final price in writing.',
  },
  {
    question: 'What happens when I need something outside the scope?',
    answer: 'I explain the change and its impact on price and timing before doing the extra work. Nothing is silently added to the project.',
  },
  {
    question: 'Do I pay for hosting, APIs or subscriptions through EMTID Labs?',
    answer: 'No. Third-party accounts and usage fees are separate. Where possible, services are registered in your name so you keep control of them.',
  },
];

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-w-0 overflow-x-clip">
      <section className="relative overflow-hidden border-b border-[#262626] bg-[#0B0B0B] pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-40 -top-32 h-[420px] w-[420px] rounded-full bg-[#FFB7C5]/[0.045] blur-[90px]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.2),transparent_65%)]" />
        </div>
        <div className="site-container relative">
          <div className="mb-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#777777]">
            <button type="button" onClick={() => onNavigate('/')} className="cursor-pointer hover:text-[#EDEDED]">Home</button>
            <span>/</span>
            <span className="text-[#A3A3A3]">Capabilities</span>
          </div>
          <span className="eyebrow-rule">What I can help with</span>
          <MotionTitle
            as="h1"
            className="mt-5 max-w-[980px] font-display text-[clamp(39px,8.5vw,104px)] font-medium uppercase leading-[0.88] tracking-[-0.075em] text-[#EDEDED]"
            lines={[
              { text: 'Useful work.' },
              { text: 'Clear boundaries.', className: 'outline-stroke' },
            ]}
          />
          <div className="mt-7 flex flex-col gap-7 border-t border-white/15 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[570px] text-[13px] leading-[1.9] text-[#A6A6A6] sm:text-[14px]">
              Four focused services for founders and small businesses. Each starting price has a defined scope, a clear list of inclusions and an honest list of what sits outside it.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => onNavigate('/contact')} className="studio-button">
                <span>Discuss a project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#777777]">USD · Introductory rates</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="site-container">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">01 — Service catalogue</span>
              <h2 className="mt-4 max-w-[740px] font-display text-[clamp(34px,5.5vw,66px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]">
                What the starting price actually covers.
              </h2>
            </div>
            <p className="max-w-[340px] text-[12px] leading-[1.85] text-[#8F8F8F]">
              These are intentionally narrow starting packages, not promises to build an unlimited product for a fixed fee.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {CAPABILITIES.map((service) => (
              <article
                key={service.id}
                onPointerMove={handleSpotlightMove}
                onPointerLeave={handleSpotlightLeave}
                className="capability-service-card card-spotlight min-w-0 border border-[#303030] bg-[#101010] p-5 sm:p-7 lg:p-8"
                style={{ borderTopColor: service.accentHex, borderTopWidth: '2px' }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#777777]">{service.index} / SERVICE</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D8D5D3]">From {service.startingPrice}</span>
                </div>

                <h2 className="mt-5 font-display text-[clamp(25px,3vw,34px)] font-medium leading-[1.04] tracking-[-0.05em] text-[#EDEDED]">
                  {service.title}
                </h2>
                <p className="mt-3 font-display text-[18px] leading-[1.3] tracking-[-0.03em] text-[#FFB7C5]">
                  {service.headline}
                </p>
                <p className="mt-3 max-w-[620px] text-[12px] leading-[1.85] text-[#999999]">
                  {service.description}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 border-y border-[#2B2B2B] py-4 sm:grid-cols-[0.72fr_1.28fr] sm:gap-6">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#777777]">A good fit for</span>
                    <p className="mt-2 text-[11px] leading-[1.75] text-[#C3C0BE]">{service.bestFor}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#777777]">Starting scope</span>
                    <p className="mt-2 text-[11px] leading-[1.75] text-[#C3C0BE]">{service.scopeNote}</p>
                    {service.priceNote && <p className="mt-2 text-[10px] leading-[1.7] text-[#777777]">{service.priceNote}</p>}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5">
                  <div className="min-w-0">
                    <div className="mb-3 flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#FFB7C5]" aria-hidden="true" />
                      <h3 className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#D9D5D3]">Included</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[11px] leading-[1.65] text-[#AFAFAF]">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#777777]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="min-w-0 border-t border-[#282828] pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                    <div className="mb-3 flex items-center gap-2">
                      <Minus className="h-3.5 w-3.5 text-[#777777]" aria-hidden="true" />
                      <h3 className="font-mono text-[9px] uppercase tracking-[0.13em] text-[#777777]">Not included</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {service.notIncluded.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[11px] leading-[1.65] text-[#777777]">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#444444]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-[#2B2B2B] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[420px] text-[10px] leading-[1.7] text-[#777777]">{service.timeline}</p>
                  <button type="button" onClick={() => onNavigate('/contact')} className="studio-text-link shrink-0">
                    <span>Discuss this service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-7 max-w-[900px] text-[10px] leading-[1.8] text-[#777777]">
            All prices are introductory estimates in USD for the written starter scope. Taxes, hosting, domains, email, paid software, API usage, AI model usage and other third-party costs are separate. The final scope and price are confirmed in writing before work begins.
          </p>
        </div>
      </section>

      <ProjectImageBand variant="capabilities" />

      <section className="border-t border-[#262626] bg-[#0E0E0E] py-16 sm:py-20">
        <div className="site-container">
          <span className="eyebrow-rule">02 — How a project moves</span>
          <h2 className="mb-10 mt-4 max-w-[760px] font-display text-[clamp(34px,5vw,58px)] font-medium leading-[0.95] tracking-[-0.06em] text-[#EDEDED]">
            A clear route from brief to handover.
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <article key={step.index} className="flex min-w-0 flex-col border-t border-[#454545] pt-5">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#FFB7C5]">{step.index}</span>
                <h3 className="mb-2 mt-6 font-display text-[23px] font-medium tracking-[-0.045em] text-[#EDEDED]">{step.title}</h3>
                <p className="text-[12px] leading-[1.8] text-[#929292]">{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#262626] py-16 sm:py-20">
        <div className="site-container">
          <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-rule">03 — Working together</span>
              <h2 className="mt-4 font-display text-[clamp(34px,5vw,58px)] font-medium leading-[0.95] tracking-[-0.06em] text-[#EDEDED]">
                Clear scope. Steady progress.
              </h2>
            </div>
            <button type="button" onClick={() => onNavigate('/contact')} className="studio-button">
              <span>Discuss a project</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {ENGAGEMENTS.map((eng) => (
              <article key={eng.id} className="min-w-0 border border-[#2C2C2C] bg-[#111111] p-6 sm:p-7">
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#FFB7C5]">{eng.duration}</span>
                <h3 className="mb-2 mt-4 font-display text-[23px] font-medium tracking-[-0.045em] text-[#EDEDED]">{eng.title}</h3>
                <p className="mb-3 text-[11px] leading-[1.7] text-[#777777]">{eng.idealFor}</p>
                <p className="text-[12px] leading-[1.8] text-[#969696]">{eng.description}</p>
                <ul className="mt-5 space-y-2 border-t border-[#2A2A2A] pt-4">
                  {eng.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-[11px] leading-[1.65] text-[#B6B6B6]">
                      <span className="text-[#FFB7C5]" aria-hidden="true">—</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#262626] bg-[radial-gradient(ellipse_55%_100%_at_20%_50%,rgba(255,183,197,0.055),transparent_72%)] py-20">
        <div className="site-container flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow-rule">04 — Start with a conversation</span>
            <h2 className="mt-5 font-display text-[clamp(38px,6vw,70px)] font-medium leading-[0.94] tracking-[-0.07em] text-[#EDEDED]">
              A clear first step.
              <br />
              <span className="outline-stroke">No vague promises.</span>
            </h2>
            <p className="mt-5 max-w-[560px] text-[13px] leading-[1.85] text-[#999999]">
              Tell me what you are trying to build or improve. I’ll help identify the right starting scope and explain the trade-offs before you commit.
            </p>
          </div>
          <button type="button" onClick={() => onNavigate('/contact')} className="studio-button shrink-0">
            <span>Tell me about your project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      <section className="border-t border-[#262626] bg-[#101010] py-14">
        <div className="site-container">
          <span className="eyebrow-rule">Common questions</span>
          <div className="mt-6 grid grid-cols-1 gap-0 border-t border-[#333333] md:grid-cols-3 md:gap-7">
            {SCOPE_FAQS.map((item) => (
              <article key={item.question} className="border-b border-[#333333] py-5 md:border-b-0 md:py-6">
                <h3 className="font-display text-[18px] font-medium tracking-[-0.035em] text-[#EDEDED]">{item.question}</h3>
                <p className="mt-3 text-[11px] leading-[1.8] text-[#929292]">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
