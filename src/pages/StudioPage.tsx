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

          <span className="eyebrow-rule">About EMTID Labs</span>
          <h1 className="font-display font-medium text-[clamp(48px,8vw,106px)] leading-[0.9] tracking-[-0.075em] text-[#EDEDED] mt-5 max-w-[980px]">
            Small by choice.
            <br />
            <span className="outline-stroke">Built to care.</span>
          </h1>
          <p className="mt-6 max-w-[580px] text-[14px] leading-[1.9] text-[#999999]">
            EMTID Labs is an independent software and design practice founded by {STUDIO_INFO.founder}. We build digital products with the focus and taste usually lost inside large agencies.
          </p>
        </div>
      </section>

      {/* Origin Grid */}
      <section className="py-20 sm:py-24">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-24 items-start">
          <div>
            <span className="eyebrow-rule">01 — Why the studio exists</span>
            <h2 className="font-display font-medium text-[clamp(38px,5.4vw,72px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] mt-5">
              Design and code belong in the <span className="text-[#C8C3C0]">same hands.</span>
            </h2>
          </div>

          <div className="space-y-5 text-[13px] leading-[1.95] text-[#999999]">
            <p>
              Too many products break in the handoff between a slide deck and a repository. Visual polish gets simplified away, interaction details feel rushed, and the original user insight gets buried under unnecessary features.
            </p>
            <p>
              EMTID Labs keeps strategy, interface craft, 3D web architecture, and native mobile engineering tightly unified—whether we are shipping our own products like Amp or partnering directly with founders on a flagship launch.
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
              “You never hand off your product vision to a junior subcontractor. The person scoping the architecture writes the code and tunes the details.”
            </p>
          </div>
        </div>
      </section>

      {/* Studio Principles */}
      <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
        <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
          <span className="eyebrow-rule">02 — Operating principles</span>
          <h2 className="font-display font-medium text-[clamp(34px,4.8vw,58px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED] mt-4 mb-10">
            How we decide what ships.
          </h2>

          <div className="border-t border-[#353535]">
            {[
              {
                num: '01',
                title: 'First-principles scoping',
                detail:
                  'We identify the single highest-value loop first and cut everything that dilutes clarity or delays market feedback.',
              },
              {
                num: '02',
                title: 'Tactile craft as a conversion advantage',
                detail:
                  'Distinctive typography, crisp WebGL 3D accents, and responsive physics build immediate credibility with buyers and investors.',
              },
              {
                num: '03',
                title: 'Native performance standards',
                detail:
                  'From Jetpack Compose offline reliability to 60fps browser shaders, technical smoothness is treated as a core UX requirement.',
              },
              {
                num: '04',
                title: 'Direct senior cadence',
                detail:
                  'Async clarity, real staging previews every few days, and honest technical trade-offs—no padded timelines.',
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
              We intentionally take on only one or two external partner builds per sprint window so every client receives founder-level speed and focus.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-4 min-h-[48px] px-6 rounded-full bg-[#E8E6E3] text-[#111111] text-[11px] font-semibold hover:bg-white transition-all cursor-pointer"
            >
              <span>Check current sprint availability</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
