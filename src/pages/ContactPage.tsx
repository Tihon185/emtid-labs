import React, { useState } from 'react';
import { Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const SCOPES = [
  'Website / Web App',
  'Native Android App',
  'AI Integration / Automation',
  'Product Discovery / Prototype',
] as const;

const TIMELINES = ['Exploring', 'Next 1–3 months', 'Flexible'] as const;

const FAQS = [
  {
    q: 'How do we get started?',
    a: 'We begin with a conversation about your users, goals, constraints, and current stage. If the project looks like a fit, I’ll outline a possible scope and next steps before you commit.',
  },
  {
    q: 'Can you handle both design and development?',
    a: 'Yes. I can handle product definition, interface design, website development, native Android work, and practical AI integrations in one connected process. The exact scope depends on the project.',
  },
  {
    q: 'How is a project priced?',
    a: 'The site lists introductory budgets in USD so you can judge the range before getting in touch. The final estimate depends on scope, integrations and delivery constraints, and is confirmed in writing before work begins.',
  },
];

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<string>('');
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const compiledBrief = [
    `Project Brief — EMTID Labs`,
    `Name: ${name || 'Not specified'}`,
    `Reply Email: ${email || 'Not specified'}`,
    `Focus Area: ${scope || 'Not decided yet'}`,
    `Target Timeline: ${timeline}`,
    `Goal / Context: ${details || 'Initial scoping inquiry'}`,
  ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter your name and a valid email address.');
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
    `[Project Inquiry] ${scope || 'New project'} — ${name || 'New Client'}`
  )}&body=${encodeURIComponent(compiledBrief)}`;

  return (
    <section className="pt-36 sm:pt-40 pb-24">
      <div className="site-container grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-14 lg:gap-24 items-start">
        {/* Left Editorial Lead & FAQ */}
        <div>
          <span className="eyebrow-rule">Start a project · {STUDIO_INFO.availability}</span>
          <h1 className="font-display font-medium text-[clamp(40px,8vw,104px)] leading-[0.88] tracking-[-0.075em] text-[#EDEDED] mt-5">
            Let&apos;s scope
            <br />
            <span className="outline-stroke">your build.</span>
          </h1>
          <p className="mt-6 max-w-[460px] text-[13px] leading-[1.9] text-[#999999]">
            Tell us what you are trying to build, who it is for, and what stage you are at. The brief is prepared in your email app for you to review and send.
          </p>

          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="inline-flex min-h-[44px] items-center mt-4 font-display text-[20px] sm:text-[24px] font-medium text-[#E5E3E1] underline decoration-[#555555] underline-offset-8 hover:text-white hover:decoration-[#FFB7C5] transition-colors"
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
              DIRECT TO STUDIO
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
                autoComplete="name"
                required
                className="studio-field"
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
                autoComplete="email"
                required
                className="studio-field"
              />
            </div>
          </div>

          <div>
            <span className="block mb-2.5 text-[11px] text-[#C9C9C9]">Primary focus</span>
            <div role="group" aria-label="Primary focus" className="contact-scope-options grid grid-cols-2 gap-2">
              {SCOPES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setScope(item)}
                  aria-pressed={scope === item}
                  className={`min-h-[44px] py-2.5 px-3 text-left font-mono text-[10px] tracking-[0.06em] uppercase border rounded-[2px] transition-colors cursor-pointer ${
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
            <div role="group" aria-label="Target timeline" className="contact-timeline-options grid grid-cols-3 gap-2">
              {TIMELINES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTimeline(item)}
                  aria-pressed={timeline === item}
                  className={`min-h-[44px] py-2.5 px-2 text-center font-mono text-[9px] tracking-[0.08em] uppercase border rounded-[2px] transition-colors cursor-pointer ${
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
              className="studio-field"
            />
          </div>

          <label className="flex items-start gap-3 text-[11px] leading-[1.75] text-[#8F8F8F] cursor-pointer">
            <input
              type="checkbox"
              checked={privacyAcknowledged}
              onChange={(e) => setPrivacyAcknowledged(e.target.checked)}
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#FFB7C5] cursor-pointer"
            />
            <span>
              I have read the{' '}
              <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EDEDED] underline decoration-[#777777] underline-offset-4 hover:decoration-[#FFB7C5] transition-colors"
              >
                Privacy Policy
              </a>
              {' '}and understand that this form prepares an email draft for me to review and send.
            </span>
          </label>

          {error && <p role="alert" className="text-[11px] text-[#FFB7C5]">{error}</p>}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              className="studio-button"
            >
              Prepare email draft
            </button>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="studio-text-link justify-center"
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
                  <span>Open email draft ↗</span>
                </a>
              </div>
              <pre className="text-[11px] font-mono text-[#9A9A9A] whitespace-pre-wrap leading-relaxed">
                {compiledBrief}
              </pre>
            </div>
          )}

          <p className="text-[10px] leading-[1.7] text-[#777777]">
            Your email app opens with the brief filled in. The message is not sent until you review it and press Send.
          </p>
        </form>
      </div>
    </section>
  );
};
