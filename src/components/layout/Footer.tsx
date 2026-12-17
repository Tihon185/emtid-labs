import React from 'react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { RoutePath } from '../../types/studio';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer
      aria-label="EMTID Labs site footer"
      className="border-t border-[#262626] pt-[76px] pb-7 bg-[radial-gradient(ellipse_55%_60%_at_50%_110%,rgba(255,255,255,0.028),transparent_72%)]"
    >
      <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto">
        {/* Top Conversion CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-[#262626]">
          <div>
            <span className="eyebrow-rule">Have a product in mind?</span>
            <h2 className="font-display font-medium text-[clamp(40px,6.2vw,74px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] max-w-[680px] mt-5">
              Ideas worth shipping?
            </h2>
          </div>

          <div className="max-w-[280px] text-[12px] leading-[1.8] text-[#888888]">
            Need a website, a mobile app or a workflow that could be simpler? Tell us what you’re working on. We’ll help work out what to build — and what you can leave out.
            <div>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="mt-4 inline-flex items-center justify-center gap-4 min-h-[46px] px-5 rounded-full bg-[#E8E6E3] text-[#111111] text-[11px] font-semibold transition-all duration-300 hover:bg-white hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Start a conversation</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 5-Column Studio Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-10 py-14">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2.5 font-display text-[17px] font-bold tracking-[-0.055em] text-[#EDEDED] cursor-pointer"
            >
              <span className="w-[26px] h-[26px] grid place-items-center rounded-full border border-white/25 text-[#DEDBD9] text-[12px] font-semibold">
                E
              </span>
              <span>
                EMTID<span className="text-[#FFB7C5]">.</span>Labs
              </span>
            </button>
            <p className="text-[12px] leading-[1.8] text-[#888888] max-w-[270px]">
              We build websites, mobile apps and practical AI tools. Small studio, direct communication and careful work from the first idea to release.
            </p>
            <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#6E6E6E]">
              {STUDIO_INFO.location}
            </span>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="inline-block font-display text-[14px] text-[#EDEDED] hover:text-[#FFB7C5] transition-colors"
            >
              {STUDIO_INFO.email} ↗
            </a>
          </div>

          <nav aria-label="Explore" className="flex flex-col gap-2.5">
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#666666] mb-1">
              EXPLORE
            </span>
            <button type="button" onClick={() => onNavigate('/')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => onNavigate('/work')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Work
            </button>
            <button type="button" onClick={() => onNavigate('/capabilities')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Capabilities
            </button>
            <button type="button" onClick={() => onNavigate('/studio')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Studio
            </button>
          </nav>

          <nav aria-label="Products" className="flex flex-col gap-2.5">
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#666666] mb-1">
              PRODUCTS
            </span>
            <button type="button" onClick={() => onNavigate('/work/amp')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#C8FF00] cursor-pointer">
              Amp
            </button>
            <button type="button" onClick={() => onNavigate('/work/zenith')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#A89BFF] cursor-pointer">
              Zenith
            </button>
            <button type="button" onClick={() => onNavigate('/work/vitalis')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#DFA16F] cursor-pointer">
              Vitalis
            </button>
          </nav>

          <nav aria-label="Connect" className="flex flex-col gap-2.5">
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#666666] mb-1">
              CONNECT
            </span>
            <button type="button" onClick={() => onNavigate('/contact')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Contact
            </button>
            <a href={`mailto:${STUDIO_INFO.email}`} className="text-[12px] text-[#9A9A9A] hover:text-[#EDEDED]">
              Email
            </a>
            {STUDIO_INFO.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-[#9A9A9A] hover:text-[#FFB7C5]"
              >
                {s.label}
              </a>
            ))}
          </nav>

          <nav aria-label="Legal" className="flex flex-col gap-2.5">
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#666666] mb-1">
              LEGAL
            </span>
            <button type="button" onClick={() => onNavigate('/privacy')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Privacy policy
            </button>
            <button type="button" onClick={() => onNavigate('/terms')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Terms of use
            </button>
            <button type="button" onClick={() => onNavigate('/cookies')} className="text-left text-[12px] text-[#9A9A9A] hover:text-[#EDEDED] cursor-pointer">
              Cookie notice
            </button>
          </nav>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#262626] flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#777777]">
            © {year} EMTID Labs
          </span>
          <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#777777]">
            A small independent software studio
          </span>
        </div>
      </div>
    </footer>
  );
};
