import React from 'react';
import { STUDIO_INFO } from '../data/studioData';
import { RoutePath } from '../types/studio';

interface LegalPageProps {
  kind: 'privacy' | 'terms' | 'cookies';
  onNavigate: (route: RoutePath) => void;
}

const LEGAL_COPY = {
  privacy: {
    eyebrow: 'Legal / Privacy',
    title: 'Privacy policy',
    intro:
      'You choose what information you share with the studio. The contact form prepares an email draft in your email app; it does not submit data to EMTID Labs by itself.',
    sections: [
      {
        heading: 'Contact brief builder',
        body: `The contact brief builder runs in your browser. Details entered there are used to prepare an email draft addressed to ${STUDIO_INFO.email}; the form itself does not send or store those details on EMTID Labs servers. If you choose to send the email from your email app, the studio receives the message and uses the information only to review and respond to your inquiry.`,
      },
      {
        heading: 'No third-party ad brokers',
        body: 'We never sell, rent, or syndicate client inquiry data or website traffic information to advertising networks.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal / Terms',
    title: 'Terms of use',
    intro:
      'Information published on EMTID Labs showcases our independent studio capabilities and product explorations.',
    sections: [
      {
        heading: 'Intellectual property',
        body: 'All brand marks, product concepts (Amp, Zenith, Vitalis), custom 3D shaders, and copy remain the intellectual property of EMTID Labs unless expressly assigned under a client agreement.',
      },
      {
        heading: 'Project engagements',
        body: 'Client work is governed by separate written statements of work detailing scope, deliverables, milestones, and IP transfer terms.',
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal / Cookies',
    title: 'Cookie notice',
    intro:
      'This website operates cleanly without invasive cross-site tracking cookies or advertising pixels.',
    sections: [
      {
        heading: 'Essential browser state',
        body: 'Only lightweight local state required for responsive interaction and routing is used during your session.',
      },
    ],
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({ kind, onNavigate }) => {
  const doc = LEGAL_COPY[kind];

  return (
    <section className="pt-36 sm:pt-40 pb-24">
      <div className="w-[min(920px,calc(100%-40px))] mx-auto">
        <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777] mb-6">
          <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#EDEDED] cursor-pointer">
            Home
          </button>
          <span>/</span>
          <span className="text-[#A3A3A3]">{doc.title}</span>
        </div>

        <span className="eyebrow-rule">{doc.eyebrow}</span>
        <h1 className="font-display font-medium text-[clamp(40px,6vw,78px)] leading-[0.94] tracking-[-0.07em] text-[#EDEDED] mt-5">
          {doc.title}
        </h1>
        <p className="mt-5 text-[14px] leading-[1.9] text-[#999999] max-w-[600px]">{doc.intro}</p>

        <div className="mt-12 border-t border-[#262626] divide-y divide-[#262626]">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="py-7">
              <h2 className="font-display text-xl font-medium tracking-[-0.03em] text-[#EDEDED] mb-2">
                {sec.heading}
              </h2>
              <p className="text-[13px] leading-[1.85] text-[#929292]">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
