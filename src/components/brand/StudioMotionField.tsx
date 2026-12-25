import React, { useEffect, useRef } from 'react';

export const StudioMotionField: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const update = () => {
      frame = 0;
      root.style.setProperty('--field-shift-x', `${(pointerX * 24).toFixed(1)}px`);
      root.style.setProperty('--field-shift-y', `${(pointerY * 18).toFixed(1)}px`);
    };
    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
      pointerY = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const reset = () => {
      pointerX = 0;
      pointerY = 0;
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', reset);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="studio-motion-field absolute inset-0" aria-hidden="true">
      <div className="studio-motion-field__wash" />
      <svg className="studio-motion-field__svg" viewBox="0 0 1600 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="emtid-ribbon-main" x1="180" y1="790" x2="1390" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFB7C5" stopOpacity="0.03" />
            <stop offset="0.28" stopColor="#FFB7C5" stopOpacity="0.62" />
            <stop offset="0.56" stopColor="#F2F0EE" stopOpacity="0.86" />
            <stop offset="1" stopColor="#FFB7C5" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="emtid-ribbon-edge" x1="260" y1="160" x2="1350" y2="850" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F2F0EE" stopOpacity="0.04" />
            <stop offset="0.46" stopColor="#FFB7C5" stopOpacity="0.82" />
            <stop offset="0.72" stopColor="#F2F0EE" stopOpacity="0.55" />
            <stop offset="1" stopColor="#F2F0EE" stopOpacity="0.08" />
          </linearGradient>
          <radialGradient id="emtid-ribbon-glow" cx="0" cy="0" r="1" gradientTransform="matrix(520 0 0 430 1080 500)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFB7C5" stopOpacity="0.22" />
            <stop offset="1" stopColor="#FFB7C5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="emtid-core" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#F2F0EE" stopOpacity="0.94" />
            <stop offset="1" stopColor="#FFB7C5" stopOpacity="0.62" />
          </linearGradient>
          <filter id="emtid-soft-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>

        <ellipse cx="1080" cy="500" rx="560" ry="435" fill="url(#emtid-ribbon-glow)" />

        <g className="studio-motion-field__layer studio-motion-field__layer--far">
          <path d="M245 895C365 450 555 145 822 280C1090 415 1115 850 1490 704" stroke="rgba(242,240,238,.18)" strokeWidth="1" />
          <path d="M285 930C405 485 590 184 850 315C1110 447 1155 880 1530 740" stroke="rgba(255,183,197,.22)" strokeWidth="1" />
          <path d="M330 965C450 520 630 220 878 350C1130 480 1190 910 1570 778" stroke="rgba(242,240,238,.12)" strokeWidth="1" />
          <path d="M375 995C495 555 675 260 910 390C1150 514 1230 940 1600 815" stroke="rgba(255,183,197,.12)" strokeWidth="1" />
        </g>

        <g className="studio-motion-field__layer studio-motion-field__layer--main">
          <path d="M185 835C305 360 550 70 820 260C1090 450 1100 820 1480 675" stroke="url(#emtid-ribbon-main)" strokeWidth="112" strokeLinecap="round" opacity="0.12" filter="url(#emtid-soft-glow)" />
          <path className="studio-motion-field__draw studio-motion-field__draw--wide" pathLength={1} d="M185 835C305 360 550 70 820 260C1090 450 1100 820 1480 675" stroke="url(#emtid-ribbon-main)" strokeWidth="30" strokeLinecap="round" opacity="0.3" />
          <path className="studio-motion-field__draw" pathLength={1} d="M185 835C305 360 550 70 820 260C1090 450 1100 820 1480 675" stroke="url(#emtid-ribbon-edge)" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M224 858C345 395 580 125 844 298C1106 470 1140 846 1515 710" stroke="rgba(242,240,238,.4)" strokeWidth="1.3" />
          <path d="M262 883C380 430 610 160 866 335C1122 495 1180 874 1550 745" stroke="rgba(255,183,197,.28)" strokeWidth="1.2" />
          <path d="M302 908C415 465 640 195 890 370C1140 523 1218 900 1585 780" stroke="rgba(242,240,238,.2)" strokeWidth="1" />
        </g>

        <g className="studio-motion-field__layer studio-motion-field__layer--near">
          <path d="M350 70C555 205 640 420 850 525C1080 640 1260 575 1515 340" stroke="url(#emtid-ribbon-edge)" strokeWidth="2" />
          <path d="M315 122C525 250 665 470 880 575C1090 682 1290 632 1550 395" stroke="rgba(242,240,238,.26)" strokeWidth="1.2" />
          <path d="M285 175C500 300 692 515 908 623C1110 724 1320 690 1580 455" stroke="rgba(255,183,197,.26)" strokeWidth="1.1" />
          <path d="M415 25C615 160 710 360 920 455C1120 550 1300 490 1510 270" stroke="rgba(255,183,197,.2)" strokeWidth="1" />
          <path d="M470 -10C665 120 755 315 965 410C1160 500 1340 440 1555 220" stroke="rgba(242,240,238,.16)" strokeWidth="1" />
        </g>

        <g className="studio-motion-field__layer studio-motion-field__layer--orbit">
          <ellipse cx="1030" cy="500" rx="510" ry="244" transform="rotate(-24 1030 500)" stroke="rgba(255,183,197,.32)" strokeWidth="1" strokeDasharray="2 13" />
          <ellipse cx="1030" cy="500" rx="590" ry="292" transform="rotate(18 1030 500)" stroke="rgba(242,240,238,.19)" strokeWidth="1" />
          <ellipse cx="1030" cy="500" rx="410" ry="180" transform="rotate(62 1030 500)" stroke="rgba(255,183,197,.22)" strokeWidth="1" strokeDasharray="3 10" />
          <circle cx="520" cy="700" r="5" fill="#FFB7C5" fillOpacity=".9" />
          <circle cx="1518" cy="300" r="4" fill="#F2F0EE" fillOpacity=".9" />
        </g>

        <g className="studio-motion-field__core">
          <circle cx="1050" cy="500" r="132" fill="#0A0A0A" fillOpacity=".44" stroke="rgba(242,240,238,.2)" strokeWidth="1" />
          <circle cx="1050" cy="500" r="112" stroke="url(#emtid-core)" strokeWidth="1.4" strokeDasharray="2 7" />
          <circle cx="1050" cy="500" r="83" fill="rgba(10,10,10,.5)" stroke="rgba(255,183,197,.24)" strokeWidth="1" />
          <path d="M1010 460H1078V478H1030V491H1068V509H1030V522H1078V540H1010V460Z" fill="#F2F0EE" fillOpacity=".88" />
          <path d="M1062 460H1110V478H1095V540H1077V478H1062V460Z" fill="#FFB7C5" fillOpacity=".95" />
          <circle cx="1050" cy="500" r="156" stroke="rgba(255,183,197,.1)" strokeWidth="1" />
        </g>

        <g className="studio-motion-field__orbit-fast">
          <circle cx="1050" cy="344" r="5" fill="#FFB7C5" />
          <circle cx="1050" cy="656" r="3" fill="#F2F0EE" />
          <path d="M1050 320V292M1050 680V708" stroke="rgba(242,240,238,.38)" strokeWidth="1" />
        </g>
      </svg>
      <div className="studio-motion-field__tag">
        <span>EMTID / 01</span>
        <i />
        <span>IDEA → INTERFACE → IMPACT</span>
      </div>
    </div>
  );
};
