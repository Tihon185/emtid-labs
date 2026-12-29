import React, { useState } from 'react';
import { ArrowUpRight, Maximize2, Minimize2 } from 'lucide-react';

/**
 * Runs the real TWins Detailing app as a separately built, same-origin demo.
 * The sandbox keeps new-window messaging/contact links from escaping the frame,
 * while preserving the original app's client-side calculator and local demo state.
 */
export const DetailingPrototypeEmbed: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="border-t border-[#262626] bg-[#0A0A0A] py-20 sm:py-24">
      <div className="site-container">
        <div className="mb-8 flex flex-col gap-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <span className="eyebrow-rule">02 — The working prototype</span>
            <h2 className="mt-4 font-display text-[clamp(34px,5vw,62px)] font-medium leading-[0.94] tracking-[-0.06em] text-[#EDEDED]">
              Not a mockup.
              <br />
              <span className="outline-stroke">The actual website.</span>
            </h2>
            <p className="mt-5 max-w-[620px] text-[13px] leading-[1.9] text-[#9A9A9A]">
              This is the original TWins Detailing application running inside the case study. Switch languages, explore services, build an estimate, and try the owner workspace using the same interface and client-side logic as the project.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-pressed={expanded}
            className="studio-button shrink-0"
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

        <div className="overflow-hidden rounded-[5px] border border-white/15 bg-[#060607] shadow-[0_28px_90px_rgba(0,0,0,0.42)]">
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
            <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#777777]">
              <span>EN</span><span>PL</span><span>RU</span>
              <span className="text-[#F0161D]">LOCAL DEMO</span>
            </div>
          </div>

          <iframe
            title="TWins Detailing original interactive website prototype"
            src="/demos/twins-detailing/"
            loading="lazy"
            sandbox="allow-forms allow-scripts allow-same-origin allow-downloads allow-modals"
            allow="clipboard-read; clipboard-write"
            className="block w-full border-0 bg-[#060607]"
            style={{ height: expanded ? 'min(90vh, 1180px)' : 'min(78vh, 980px)', minHeight: expanded ? '760px' : '680px' }}
          />
        </div>

        <div className="mt-4 flex flex-col gap-2 border-l border-[#F0161D]/70 pl-4 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-[760px] text-[11px] leading-[1.8] text-[#888888]">
            Portfolio demo only. Estimates, settings and sample leads are kept in this browser; no live booking is created and WhatsApp / Telegram messages are not sent from the embedded preview.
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
