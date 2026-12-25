import React, { useEffect, useRef } from 'react';

export const StudioMotionField: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      root.style.setProperty('--field-shift-x', `${(x * 20).toFixed(1)}px`);
      root.style.setProperty('--field-shift-y', `${(y * 14).toFixed(1)}px`);
    };
    const reset = () => {
      root.style.setProperty('--field-shift-x', '0px');
      root.style.setProperty('--field-shift-y', '0px');
    };
    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', reset, { passive: true });
    return () => {
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <div ref={rootRef} className="studio-motion-field absolute inset-0" aria-hidden="true">
      <div className="studio-motion-field__wash" />
      <svg className="studio-motion-field__svg" viewBox="0 0 1400 900" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="emtid-ribbon-main" x1="180" y1="720" x2="1260" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFB7C5" stopOpacity="0.05" />
            <stop offset="0.34" stopColor="#FFB7C5" stopOpacity="0.68" />
            <stop offset="0.62" stopColor="#F2F0EE" stopOpacity="0.52" />
            <stop offset="1" stopColor="#FFB7C5" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="emtid-ribbon-edge" x1="240" y1="160" x2="1190" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F2F0EE" stopOpacity="0.05" />
            <stop offset="0.5" stopColor="#FFB7C5" stopOpacity="0.8" />
            <stop offset="1" stopColor="#F2F0EE" stopOpacity="0.12" />
          </linearGradient>
          <radialGradient id="emtid-ribbon-glow" cx="0" cy="0" r="1" gradientTransform="matrix(490 0 0 380 820 450)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFB7C5" stopOpacity="0.15" />
            <stop offset="1" stopColor="#FFB7C5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="820" cy="455" rx="520" ry="390" fill="url(#emtid-ribbon-glow)" />

        <g className="studio-motion-field__layer studio-motion-field__layer--far">
          <path d="M165 760C300 350 470 135 670 270C880 411 930 750 1190 650" stroke="url(#emtid-ribbon-edge)" strokeWidth="1.2" />
          <path d="M205 805C340 390 505 185 694 314C892 450 955 790 1235 690" stroke="rgba(242,240,238,.3)" strokeWidth="1" />
          <path d="M240 850C380 440 540 235 716 356C905 486 983 828 1280 735" stroke="rgba(255,183,197,.22)" strokeWidth="1" />
          <path d="M285 884C420 493 575 285 738 398C930 530 1015 850 1320 775" stroke="rgba(242,240,238,.15)" strokeWidth="1" />
        </g>

        <g className="studio-motion-field__layer studio-motion-field__layer--main">
          <path d="M140 725C270 300 456 90 658 250C875 421 902 748 1205 642" stroke="url(#emtid-ribbon-main)" strokeWidth="78" strokeLinecap="round" opacity="0.18" />
          <path d="M140 725C270 300 456 90 658 250C875 421 902 748 1205 642" stroke="url(#emtid-ribbon-main)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M174 750C304 325 488 126 681 279C893 445 931 773 1233 670" stroke="url(#emtid-ribbon-edge)" strokeWidth="1.4" />
          <path d="M207 777C337 351 520 163 704 307C913 468 961 800 1260 697" stroke="rgba(242,240,238,.34)" strokeWidth="1.1" />
          <path d="M243 805C370 380 552 201 730 337C933 493 991 825 1287 724" stroke="rgba(255,183,197,.24)" strokeWidth="1" />
        </g>

        <g className="studio-motion-field__layer studio-motion-field__layer--near">
          <path d="M275 105C450 210 525 420 710 515C910 618 1080 570 1310 370" stroke="url(#emtid-ribbon-edge)" strokeWidth="1.5" />
          <path d="M250 145C430 245 540 455 728 548C920 642 1108 610 1340 410" stroke="rgba(242,240,238,.22)" strokeWidth="1" />
          <path d="M230 190C415 290 555 489 748 579C940 670 1130 650 1370 450" stroke="rgba(255,183,197,.2)" strokeWidth="1" />
          <path d="M310 65C490 170 590 360 775 455C965 553 1125 510 1330 300" stroke="rgba(255,183,197,.18)" strokeWidth="1" />
          <path d="M365 20C540 135 635 325 820 410C1005 495 1158 450 1360 250" stroke="rgba(242,240,238,.14)" strokeWidth="1" />
        </g>

        <g className="studio-motion-field__layer studio-motion-field__layer--orbit">
          <ellipse cx="780" cy="455" rx="520" ry="255" transform="rotate(-21 780 455)" stroke="rgba(255,183,197,.24)" strokeWidth="1" strokeDasharray="2 12" />
          <ellipse cx="790" cy="455" rx="585" ry="295" transform="rotate(18 790 455)" stroke="rgba(242,240,238,.13)" strokeWidth="1" />
          <circle cx="320" cy="610" r="5" fill="#FFB7C5" fillOpacity=".75" />
          <circle cx="1195" cy="280" r="3" fill="#F2F0EE" fillOpacity=".8" />
        </g>
      </svg>
    </div>
  );
};
