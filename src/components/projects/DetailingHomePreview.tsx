import React from 'react';

/** Compact portfolio artwork for the narrow project rail on the home page. */
export const DetailingHomePreview: React.FC = () => (
  <div className="detailing-home-preview absolute inset-0 overflow-hidden bg-[#090909]">
    <img
      src="/assets/detailing/hero-workshop.webp"
      alt="Car inside the TWins Detailing workshop"
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/24 to-black/20" />
    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
      <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/85 sm:text-[8px]">
        Warsaw · Poland
      </span>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F0161D]" />
    </div>
    <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
      <span className="mb-1 block font-mono text-[7px] uppercase tracking-[0.14em] text-[#FF777B] sm:text-[8px]">
        Automotive / Client website
      </span>
      <span className="block font-display text-[clamp(15px,1.7vw,22px)] font-semibold uppercase leading-[0.88] tracking-[-0.055em] text-white">
        TWins<span className="text-[#F0161D]">.</span>
      </span>
      <span className="mt-1 block font-mono text-[7px] uppercase tracking-[0.17em] text-white/85 sm:text-[8px]">
        Detailing
      </span>
    </div>
    <div className="pointer-events-none absolute inset-0 border border-white/10" />
  </div>
);
