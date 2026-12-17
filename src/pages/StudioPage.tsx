import React from 'react';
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
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777] mb-6">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#EDEDED] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-[#A3A3A3]">Studio</span>
          </div>

          <span className="eyebrow-rule">Who we are</span>
          <h1 className="font-display font-medium text-[clamp(48px,8vw,106px)] leading-[0.9] tracking-[-0.075em] text-[#EDEDED] mt-5 max-w-[980px]">
            A small studio.
            <br />
            <span className="outline-stroke">Hands-on by design.</span>
          </h1>
          <p className="mt-6 max-w-[580px] text-[14px] leading-[1.9] text-[#999999]">
            EMTID Labs is an independent software studio founded by {STUDIO_INFO.founder}. We design and build websites, mobile apps and practical AI tools — keeping the team small, communication direct and the work close to the problem.
          </p>
        </div>
      </section>

      {/* Origin Grid */}
      <section className="py-20 sm:py-24">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-24 items-start">
          <div>
            <span className="eyebrow-rule">01 — Why the studio exists</span>
            <h2 className="font-display font-medium text-[clamp(38px,5.4vw,72px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] mt-5">
              Start with the problem. <span className="text-[#C8C3C0]">Build around people.</span>
            </h2>
          </div>

          <div className="space-y-5 text-[13px] leading-[1.95] text-[#999999]">
            <p>
              We started EMTID Labs because software should make a task easier, not become another task to figure out. Too often, products grow complicated before they become useful. We prefer to understand the problem first and build only what helps solve it.
            </p>
            <p>
              We keep product thinking, design and development connected. That applies to our own work — including Amp, our completed workout diary — and to the projects we build with founders and small teams.
            </p>

            <div className="pt-5 mt-8 border-t border-[#353535] flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
              <span>FOUNDER · {STUDIO_INFO.founder}</span>
              <span>{STUDIO_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Giant Editorial Quote Band */}
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <div className="max-w-[880px] ml-auto mt-20 pt-9 border-t border-[#353535]">
            <span className="block font-mono text-[9px] tracking-[0.15em] uppercase text-[#777777]">
              STUDIO THESIS
            </span>
            <p className="mt-5 font-display font-medium text-[clamp(24px,3.6vw,42px)] leading-[1.15] tracking-[-0.045em] text-[#DEDEDE]">
              “The person who understands the problem should stay close to the product while it’s being made. That’s how small decisions stay sensible and the finished thing still solves the original problem.”
            </p>
          </div>
        </div>
      </section>

      {/* Studio Principles */}
      <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <span className="eyebrow-rule">02 — Operating principles</span>
          <h2 className="font-display font-medium text-[clamp(34px,4.8vw,58px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED] mt-4 mb-10">
            What guides the work.
          </h2>

          <div className="border-t border-[#353535]">
            {[
              {
                num: '01',
                title: 'Start with the task',
                detail:
                  'We ask what the person actually needs to do, then decide what belongs in the first useful version — and what can wait.',
              },
              {
                num: '02',
                title: 'Make the interface clear',
                detail:
                  'We care about clear screens, readable content and interactions that feel natural. Motion and 3D belong where they help explain or improve the experience.',
              },
              {
                num: '03',
                title: 'Build for everyday use',
                detail:
                  'A product has to work outside a presentation: on an ordinary phone, with an ordinary connection, during the moments people need it.',
              },
              {
                num: '04',
                title: 'Keep communication direct',
                detail:
                  'We share progress, explain trade-offs and raise problems early. You should know what’s happening without having to chase updates.',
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
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-10 items-end">
          <div>
            <span className="eyebrow-rule">03 — Availability</span>
            <h2 className="font-display font-medium text-[clamp(40px,6vw,72px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] mt-5">
              Selective bandwidth.
              <br />
              <span className="outline-stroke">Full ownership.</span>
            </h2>
          </div>

          <div className="space-y-4 text-[12px] leading-[1.9] text-[#999999]">
            <p>
              We keep the number of active projects manageable. It gives us room to stay involved, pay attention to details and give each build the time it needs.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-4 min-h-[48px] px-6 rounded-full bg-[#E8E6E3] text-[#111111] text-[11px] font-semibold hover:bg-white transition-all cursor-pointer"
            >
              <span>Talk through a project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
