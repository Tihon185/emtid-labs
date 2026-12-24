import React from 'react';

const FEATURED_SCREENS = [
  {
    src: '/assets/amp/amp-train.webp',
    label: 'Train',
    position: 'amp-project-cover__device--left',
  },
  {
    src: '/assets/amp/amp-home.webp',
    label: 'Home',
    position: 'amp-project-cover__device--center',
  },
  {
    src: '/assets/amp/amp-stats.webp',
    label: 'Stats',
    position: 'amp-project-cover__device--right',
  },
] as const;

/**
 * A lightweight, CSS-animated product cover built from real Amp app screens.
 * No WebGL, canvas or remote visual assets are required.
 */
export const AmpProjectCover: React.FC = () => (
  <div className="amp-project-cover absolute inset-0 overflow-hidden" aria-hidden="true">
    <div className="amp-project-cover__backdrop" />
    <div className="amp-project-cover__grid" />
    <div className="amp-project-cover__halo" />
    <div className="amp-project-cover__orbit amp-project-cover__orbit--outer" />
    <div className="amp-project-cover__orbit amp-project-cover__orbit--inner" />

    {FEATURED_SCREENS.map((screen) => (
      <div
        key={screen.label}
        className={`amp-project-cover__device ${screen.position}`}
      >
        <div className="amp-project-cover__speaker" />
        <img src={screen.src} alt="" loading="lazy" decoding="async" />
      </div>
    ))}

    <div className="amp-project-cover__data amp-project-cover__data--top">
      <span>TRAINING LOG</span>
      <span>01 / 03</span>
    </div>
    <div className="amp-project-cover__data amp-project-cover__data--bottom">
      <span className="amp-project-cover__pulse" />
      <span>SESSION · HISTORY · PROGRESS</span>
    </div>
  </div>
);
