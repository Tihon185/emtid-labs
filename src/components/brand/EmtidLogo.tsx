import React from 'react';

interface EmtidLogoProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
}

export const EmtidLogo: React.FC<EmtidLogoProps> = ({
  className = '',
  markClassName = 'w-[30px] h-[30px]',
  wordmarkClassName = '',
}) => (
  <span className={`inline-flex items-center gap-[10px] ${className}`}>
    <img
      src="/assets/brand/emtid-mark.svg"
      alt=""
      aria-hidden="true"
      className={`block shrink-0 object-contain ${markClassName}`}
      width="32"
      height="32"
    />
    <span className={`inline-flex flex-col items-start leading-none ${wordmarkClassName}`}>
      <span className="font-display text-[15px] sm:text-[16px] font-semibold tracking-[0.19em] text-[#F2F0EE]">
        EMTID
      </span>
      <span className="mt-[4px] self-end font-mono text-[8px] font-medium tracking-[0.34em] text-[#FFB7C5]">
        LABS
      </span>
    </span>
  </span>
);
