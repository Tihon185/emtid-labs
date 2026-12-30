import React from 'react';
import { MotionTitle } from '../components/brand/MotionTitle';
import { ProjectImageBand } from '../components/projects/ProjectImageBand';
import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface StudioPageProps {
  onNavigate: (route: RoutePath) => void;
}

export const StudioPage: React.FC<StudioPageProps> = ({ onNavigate }) => {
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
            <span className="text-[#A3A3A3]">Studio</span>
          </div>

          <span className="eyebrow-rule">About EMTID Labs</span>
          <MotionTitle
            as="h1"
            className="mt-5 max-w-[980px] font-display text-[clamp(40px,8vw,106px)] font-medium leading-[0.9] tracking-[-0.075em] text-[#EDEDED]"
            lines={[
              { text: 'A small studio.' },
              { text: 'Close to the work.', className: 'outline-stroke' },
            ]}
          />
          <p className="mt-6 max-w-[580px] text-[14px] leading-[1.9] text-[#999999]">
            EMTID Labs is an independent software studio founded by {STUDIO_INFO.founder}. I work with founders and small teams to plan and build websites, mobile apps, and practical AI automations.
          </p>
        </div>
      </section>

      {/* Origin Grid */}
      <section className="py-20 sm:py-24">
        <div className="site-container grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-24 items-start">
          <div>
            <span className="eyebrow-rule">01 — Why the studio exists</span>
            <h2 className="font-display font-medium text-[clamp(38px,5.4vw,72px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] mt-5">
              Good software starts with the <span className="text-[#C8C3C0]">right problem.</span>
            </h2>
          </div>

          <div className="space-y-5 text-[13px] leading-[1.95] text-[#999999]">
            <p>
              I started EMTID Labs with a simple idea: technology should make something easier, not add more steps, dashboards, or features people do not need.
            </p>
            <p>
              I keep product thinking, design, and development connected. That applies to my own products — including Amp, a workout diary now in closed beta — and to the websites, apps, and automations I build with founders and small teams.
            </p>

            <div className="pt-5 mt-8 border-t border-[#353535] flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
              <span>FOUNDER · {STUDIO_INFO.founder}</span>
              <span>{STUDIO_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Giant Editorial Quote Band */}
        <div className="site-container">
          <div className="max-w-[880px] ml-auto mt-20 pt-9 border-t border-[#353535]">
            <span className="block font-mono text-[9px] tracking-[0.15em] uppercase text-[#777777]">
              STUDIO THESIS
            </span>
            <p className="mt-5 font-display font-medium text-[clamp(24px,3.6vw,42px)] leading-[1.15] tracking-[-0.045em] text-[#DEDEDE]">
              “I stay close to the problem — from the first conversation to the small details people notice every day.”
            </p>
          </div>
        </div>
      </section>

      <ProjectImageBand variant="studio" />

      {/* Studio Principles */}
      <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
        <div className="site-container">
          <span className="eyebrow-rule">02 — Operating principles</span>
          <h2 className="font-display font-medium text-[clamp(34px,4.8vw,58px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED] mt-4 mb-10">
            How I decide what ships.
          </h2>

          <div className="border-t border-[#353535]">
            {[
              {
                num: '01',
                title: 'Start with the task',
                detail:
                  'I identify the single highest-value loop first and cut everything that dilutes clarity or delays market feedback.',
              },
              {
                num: '02',
                title: 'Design should make sense',
                detail:
                  'A clear visual system, considered interaction, and purposeful motion help a product communicate its value and feel coherent.',
              },
              {
                num: '03',
                title: 'Fit-for-purpose engineering',
                detail:
                  "The technology is chosen to fit the product: maintainable interfaces, dependable data flows, and performance appropriate to the user's real task.",
              },
              {
                num: '04',
                title: 'Keep communication direct',
                detail:
                  'I share progress, explain trade-offs, and raise questions early. You should know what is happening without having to chase updates.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="grid grid-cols-1 md:grid-cols-[70px_0.8fr_1fr] gap-4 md:gap-8 py-7 border-b border-[#353535] items-baseline"
              >
                <span className="font-mono text-[10px] text-[#777777]">{item.num}</span>
                <h3 className="font-display text-2xl font-medium tracking-[-0.04em] text-[#EDEDED]">
                  {item.title}
                </h3>
                <p className="text-[12px] leading-[1.85] text-[#929292] max-w-[520px]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Boundaries CTA */}
      <section className="py-20 sm:py-24 border-t border-[#262626] bg-[radial-gradient(ellipse_55%_100%_at_20%_50%,rgba(255,255,255,0.028),transparent_72%)]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-10 items-end">
          <div>
            <span className="eyebrow-rule">03 — Availability</span>
            <h2 className="font-display font-medium text-[clamp(40px,6vw,72px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] mt-5">
              Small on purpose.
              <br />
              <span className="outline-stroke">Close to the work.</span>
            </h2>
          </div>

          <div className="space-y-4 text-[12px] leading-[1.9] text-[#999999]">
            <p>
              Availability is agreed before work begins. The scope, responsibilities, milestones, and communication rhythm are made clear before implementation starts.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="studio-button"
            >
              <span>Discuss a project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
