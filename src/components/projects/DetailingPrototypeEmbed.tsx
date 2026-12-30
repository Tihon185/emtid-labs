import React, { useState } from 'react';
import { ArrowUpRight, Maximize2, Minimize2 } from 'lucide-react';

/**
 * Runs the original TWins Detailing application inside the case study on desktop.
 * On phones the same app opens as a normal page, avoiding a nested scrolling viewport.
 */
export const DetailingPrototypeEmbed: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="border-t border-[#262626] bg-[#0A0A0A] py-16 sm:py-20 lg:py-24">
      <div className="site-container">
        <div className="mb-7 flex flex-col gap-5 lg:mb-9 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <span className="eyebrow-rule">02 — The working prototype</span>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,62px)] font-medium leading-[0.94] tracking-[-0.06em] text-[#EDEDED]">
              The original site.
              <br />
              <span className="outline-stroke">Ready to explore.</span>
            </h2>
            <p className="mt-4 max-w-[620px] text-[13px] leading-[1.85] text-[#9A9A9A]">
              Explore the real TWins Detailing application: switch languages, browse services, build a vehicle-specific estimate and test the owner workspace.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-pressed={expanded}
            className="studio-button hidden shrink-0 md:inline-flex"
          >
            {expanded ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Reduce preview</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Expand preview</span>
              </>
            )}
          </button>
        </div>

        {/* Desktop: keep the full app inside the case study. */}
        <div className="hidden overflow-hidden rounded-[5px] border border-white/15 bg-[#060607] shadow-[0_28px_90px_rgba(0,0,0,0.42)] md:block">
          <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#111112] px-4 sm:px-5">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <i className="h-1.5 w-1.5 rounded-full bg-[#F0161D]" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#A0A0A0]">
                TWINS DETAILING / LIVE PROTOTYPE
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#F0161D]">
              LOCAL DEMO
            </span>
          </div>

          <iframe
            title="TWins Detailing original interactive website prototype"
            src="/demos/twins-detailing/"
            loading="lazy"
            sandbox="allow-forms allow-scripts allow-same-origin allow-downloads allow-modals"
            allow="clipboard-read; clipboard-write"
            className="block w-full border-0 bg-[#060607]"
            style={{
              height: expanded ? 'min(90vh, 1180px)' : 'min(78vh, 980px)',
              minHeight: expanded ? '760px' : '680px',
            }}
          />
        </div>

        {/* Mobile: open the prototype as a regular page so it uses the full device viewport. */}
        <div className="overflow-hidden rounded-[5px] border border-white/15 bg-[#101010] md:hidden">
          <div className="relative aspect-[1.18] overflow-hidden bg-[#08090A]">
            <img
              src="/assets/detailing/hero-workshop.webp"
              alt="TWins Detailing original website preview"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />
            <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/85">
                TWINS DETAILING / WARSAW
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#FF777B]">
                LIVE DEMO
              </span>
            </div>
            <div className="absolute inset-x-5 bottom-5">
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#FF777B]">
                Automotive care · Digital experience
              </span>
              <h3 className="mt-2 max-w-[330px] font-display text-[clamp(34px,10vw,52px)] font-bold uppercase leading-[0.88] tracking-[-0.07em] text-white">
                Mirror gloss.
                <br />
                <span className="text-white/65">Armor where</span>
                <br />
                roads hit<span className="text-[#F0161D]">.</span>
              </h3>
            </div>
          </div>

          <div className="p-5">
            <p className="text-[12px] leading-[1.8] text-[#A0A0A0]">
              Open the full website to use its original mobile layout. It works as a normal page instead of a small window inside the portfolio.
            </p>
            <a
              href="/demos/twins-detailing/"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-button mt-4 w-full"
            >
              <span>Open interactive prototype</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 border-l border-[#F0161D]/70 pl-4 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-[760px] text-[11px] leading-[1.8] text-[#888888]">
            Portfolio demo only. Estimates, settings and sample leads stay in this browser; no live booking is created and no WhatsApp or Telegram message is sent.
          </p>
          <a
            href="https://github.com/Tihon185/Detailing-mvp"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[32px] shrink-0 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-[#C2C2C2] transition-colors hover:text-white"
          >
            <span>Source repository</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
};
