import React from 'react';
import { MotionTitle } from '../brand/MotionTitle';

type VisualVariant = 'studio' | 'capabilities';

interface ProjectImageBandProps {
  variant: VisualVariant;
}

const STUDIO_VISUALS = [
  {
    image: '/assets/detailing/hero-workshop.webp',
    alt: 'A car in the TWins Detailing workshop',
    eyebrow: 'CLIENT PROJECT / WARSAW',
    title: 'TWins Detailing',
    className: 'project-image-band__feature',
  },
  {
    image: '/assets/amp/amp-home.webp',
    alt: 'Amp workout diary Android app home screen',
    eyebrow: 'IN-HOUSE PRODUCT',
    title: 'Amp / Workout diary',
    className: 'project-image-band__device',
    device: true,
  },
  {
    image: '/assets/detailing/paint-correction.webp',
    alt: 'A technician carrying out paint correction',
    eyebrow: 'SERVICE EXPERIENCE',
    title: 'A clearer first impression',
    className: 'project-image-band__detail',
  },
] as const;

const CAPABILITY_VISUALS = [
  {
    image: '/assets/amp/amp-stats.webp',
    alt: 'Amp training statistics and muscle balance screen',
    eyebrow: 'ANDROID / PRODUCT DESIGN',
    title: 'Useful at a glance',
    className: 'project-image-band__device',
    device: true,
  },
  {
    image: '/assets/detailing/ppf-installation.webp',
    alt: 'Protective film being installed on a vehicle',
    eyebrow: 'WEB / CUSTOMER JOURNEY',
    title: 'Make specialist work clear',
    className: 'project-image-band__feature',
  },
  {
    image: '/assets/detailing/interior-detailing.webp',
    alt: 'Interior detailing work in progress',
    eyebrow: 'CONTENT / REAL CONTEXT',
    title: 'Show the work, not just the promise',
    className: 'project-image-band__detail',
  },
] as const;

export const ProjectImageBand: React.FC<ProjectImageBandProps> = ({ variant }) => {
  const visuals = variant === 'studio' ? STUDIO_VISUALS : CAPABILITY_VISUALS;
  const title = variant === 'studio' ? 'Projects, in their real setting.' : 'Different work. One clear standard.';
  const intro =
    variant === 'studio'
      ? 'A look at two sides of the studio: in-house product work and a website built around a real service business.'
      : 'Interfaces and customer-facing experiences should be grounded in the context where people actually use them.';

  return (
    <section className="project-image-band border-y border-[#292929] bg-[#0D0D0D] py-16 sm:py-20 lg:py-24">
      <div className="site-container">
        <div className="project-image-band__heading mb-9 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-[740px]">
            <span className="eyebrow-rule">
              {variant === 'studio' ? 'Selected work / 2026' : 'Work in context'}
            </span>
            <MotionTitle
              as="h2"
              className="mt-4 max-w-[740px] font-display text-[clamp(34px,5.2vw,64px)] font-medium leading-[0.94] tracking-[-0.065em] text-[#EDEDED]"
              lines={[{ text: title }]}
            />
          </div>
          <p className="max-w-[370px] text-[12px] leading-[1.85] text-[#929292]">
            {intro}
          </p>
        </div>

        <div className="project-image-band__grid">
          {visuals.map((visual, index) => (
            <figure
              key={visual.image}
              className={`project-image-band__item ${visual.className}`}
              style={{ '--band-index': index } as React.CSSProperties}
            >
              <div className="project-image-band__media">
                {'device' in visual && visual.device ? (
                  <div className="project-image-band__device-shell">
                    <div className="project-image-band__device-screen">
                      <img src={visual.image} alt={visual.alt} loading="lazy" decoding="async" />
                    </div>
                  </div>
                ) : (
                  <img src={visual.image} alt={visual.alt} loading="lazy" decoding="async" />
                )}
                <div className="project-image-band__shade" aria-hidden="true" />
                <span className="project-image-band__index">0{index + 1}</span>
                <figcaption className="project-image-band__caption">
                  <span>{visual.eyebrow}</span>
                  <strong>{visual.title}</strong>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
