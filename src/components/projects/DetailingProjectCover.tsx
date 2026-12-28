import React from 'react';

export const DetailingProjectCover: React.FC = () => {
  return (
    <div className="detailing-project-cover absolute inset-0 overflow-hidden bg-[#070809]">
      <img
        src="/assets/detailing/hero-workshop.webp"
        alt="A premium car in a detailing studio"
        className="detailing-project-cover__image absolute inset-0 h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
      <div className="detailing-project-cover__shade absolute inset-0" />
      <div className="detailing-project-cover__grid absolute inset-0" aria-hidden="true" />
      <div className="detailing-project-cover__scan absolute inset-0" aria-hidden="true" />

      <div className="absolute inset-0 z-10 flex flex-col justify-between p-5 sm:p-8 lg:p-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-white/75 sm:text-[9px]">
            <span className="detailing-project-cover__mark" aria-hidden="true">T</span>
            <span>TWins Detailing / Warsaw</span>
          </div>
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/65 sm:text-[9px]">
            Client website · 2026
          </span>
        </div>

        <div className="max-w-[890px]">
          <span className="mb-4 inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-[#FF6266] sm:text-[9px]">
            <span className="h-px w-7 bg-[#F0161D]" />
            Automotive care / Digital experience
          </span>
          <div className="font-display text-[clamp(34px,7vw,100px)] font-black uppercase leading-[0.82] tracking-[-0.075em] text-white">
            <span className="block">Mirror gloss.</span>
            <span className="detailing-project-cover__outline block">Armor where</span>
            <span className="block">roads hit<span className="text-[#F0161D]">.</span></span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[8px] uppercase tracking-[0.15em] text-white/70 sm:mt-7 sm:text-[9px]">
            <span>Service catalogue</span>
            <span>Before / after cases</span>
            <span>Interactive estimator</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-4 border-t border-white/25 pt-4">
          <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-white/65">A website for a more informed first enquiry</span>
          <span className="font-display text-[clamp(34px,5vw,62px)] font-bold leading-none tracking-[-0.08em] text-[#F0161D]">TW<span className="text-white">.</span></span>
        </div>
      </div>
    </div>
  );
};
