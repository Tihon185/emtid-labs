import React, { useState } from 'react';
import { Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const SCOPES = [
  'Prototype Sprint',
  'Website / Web App',
  'Native Android App',
  'Applied AI Product',
  '3D Web Flagship',
  'AI & Business Automation',
] as const;

const TIMELINES = ['2 Weeks', '4–8 Weeks', 'Ongoing Partner'] as const;

const FAQS = [
  {
    q: 'How long does a typical project take?',
    a: 'A focused prototype usually takes 1–2 weeks. A scoped product build often takes 4–8 weeks. We’ll give you a realistic timeline after understanding what needs to be done.',
  },
  {
    q: 'Do you handle both design and production code?',
    a: 'Yes. We can take care of the interface and the implementation, so the design is shaped around what the product actually needs to do. We also work with existing products when a full rebuild isn’t necessary.',
  },
  {
    q: 'What does an engagement typically cost?',
    a: 'We price work around an agreed scope. Before starting, we outline what’s included, what isn’t and what might change the estimate.',
  },
];

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<string>(SCOPES[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const compiledBrief = [
    `Project Brief — EMTID Labs`,
    `Name: ${name || 'Not specified'}`,
    `Reply Email: ${email || 'Not specified'}`,
    `Focus Area: ${scope}`,
    `Target Timeline: ${timeline}`,
    `Goal / Context: ${details || 'Initial scoping inquiry'}`,
  ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address so we can reply.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(compiledBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const mailtoHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `[Project Inquiry] ${scope} — ${name || 'New Client'}`
  )}&body=${encodeURIComponent(compiledBrief)}`;

  return (
    <section className="pt-36 sm:pt-40 pb-24">
      <div className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-14 lg:gap-24 items-start">
        {/* Left Editorial Lead & FAQ */}
        <div>
          <span className="eyebrow-rule">Start a project · {STUDIO_INFO.availability}</span>
          <h1 className="font-display font-medium text-[clamp(48px,8vw,104px)] leading-[0.88] tracking-[-0.075em] text-[#EDEDED] mt-5">
            Tell us what
            <br />
            <span className="outline-stroke">you’re working on.</span>
          </h1>
          <p className="mt-6 max-w-[460px] text-[13px] leading-[1.9] text-[#999999]">
            Tell us what you’re trying to build, what you already have and what needs to work better. We’ll read it ourselves and reply with an honest view of the next sensible step.
          </p>

          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="inline-block mt-4 font-display text-[20px] sm:text-[24px] font-medium text-[#E5E3E1] underline decoration-[#555555] underline-offset-8 hover:text-white hover:decoration-[#FFB7C5] transition-colors"
          >
            {STUDIO_INFO.email}
          </a>

          {/* Architectural FAQ Rows */}
          <div className="mt-14 border-t border-[#353535]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-[#353535]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-[17px] font-medium tracking-[-0.03em] text-[#EDEDED]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#888888] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#FFB7C5]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[12px] leading-[1.8] text-[#929292] max-w-[520px]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Sharp Architectural Brief Builder */}
        <form
          onSubmit={handleSubmit}
          className="border border-[#303030] rounded-[4px] bg-[#121212] p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center justify-between border-b border-[#262626] pb-4">
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#888888]">
              PROJECT BRIEF BUILDER
            </span>
            <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#FFB7C5]">
              DIRECT TO FOUNDER
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block mb-2 text-[11px] text-[#C9C9C9]">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full border border-[#353535] rounded-[2px] px-3.5 py-3 bg-[#0D0D0D] text-[12px] text-[#EEEEEE] placeholder:text-[#656565] focus:border-[#FFB7C5]/60 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block mb-2 text-[11px] text-[#C9C9C9]">
                Work email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full border border-[#353535] rounded-[2px] px-3.5 py-3 bg-[#0D0D0D] text-[12px] text-[#EEEEEE] placeholder:text-[#656565] focus:border-[#FFB7C5]/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block mb-2.5 text-[11px] text-[#C9C9C9]">Primary focus</span>
            <div className="grid grid-cols-2 gap-2">
              {SCOPES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setScope(item)}
                  className={`py-2.5 px-3 text-left font-mono text-[10px] tracking-[0.06em] uppercase border rounded-[2px] transition-colors cursor-pointer ${
                    scope === item
                      ? 'border-[#FFB7C5]/75 bg-[#FFB7C5]/10 text-[#EDEDED]'
                      : 'border-[#2E2E2E] bg-[#0D0D0D] text-[#888888] hover:text-[#EDEDED]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block mb-2.5 text-[11px] text-[#C9C9C9]">Target timeline</span>
            <div className="grid grid-cols-3 gap-2">
              {TIMELINES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTimeline(item)}
                  className={`py-2.5 px-2 text-center font-mono text-[9px] tracking-[0.08em] uppercase border rounded-[2px] transition-colors cursor-pointer ${
                    timeline === item
                      ? 'border-[#EDEDED]/60 bg-white/[0.08] text-[#EDEDED]'
                      : 'border-[#2E2E2E] bg-[#0D0D0D] text-[#888888] hover:text-[#EDEDED]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="contact-details" className="block mb-2 text-[11px] text-[#C9C9C9]">
              What are you building?
            </label>
            <textarea
              id="contact-details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Outline the product, users, or launch milestone you are targeting..."
              className="w-full border border-[#353535] rounded-[2px] px-3.5 py-3 bg-[#0D0D0D] text-[12px] text-[#EEEEEE] placeholder:text-[#656565] focus:border-[#FFB7C5]/60 focus:outline-none resize-y"
            />
          </div>

          {error && <p className="text-[11px] text-[#FFB7C5]">{error}</p>}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 min-h-[48px] px-6 rounded-full bg-[#E8E6E3] text-[#111111] text-[11px] font-semibold hover:bg-white transition-all cursor-pointer"
            >
              Prepare &amp; review brief
            </button>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full border border-[#353535] text-[#C9C9C9] text-[11px] hover:border-white/40 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#C8FF00]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy brief'}</span>
            </button>
          </div>

          {submitted && (
            <div className="p-4 border border-[#FFB7C5]/40 bg-[#0D0D0D] space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#FFB7C5]">
                  BRIEF READY TO SEND
                </span>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#EDEDED] hover:text-[#FFB7C5] underline underline-offset-4"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Email Client ↗</span>
                </a>
              </div>
              <pre className="text-[11px] font-mono text-[#9A9A9A] whitespace-pre-wrap leading-relaxed">
                {compiledBrief}
              </pre>
            </div>
          )}

          <p className="text-[10px] leading-[1.7] text-[#777777]">
            No automated sales funnel. Your message goes straight to the studio inbox, and we’ll take it from there.
          </p>
        </form>
      </div>
    </section>
  );
};
