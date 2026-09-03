import React from 'react';

export const WatermarkBadge: React.FC = () => {
  return (
    <div 
      id="brand-watermark-badge"
      className="absolute bottom-3 left-3.5 sm:bottom-4 sm:left-4 z-10 flex flex-col items-start select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
    >
      <div className="flex items-center tracking-[0.2em] font-bold text-[11px] sm:text-[12px] text-white leading-none uppercase drop-shadow-sm font-sans">
        <span>HE</span>
        <span className="relative inline-flex items-center justify-center mx-[1px]">
          <span>A</span>
          <span className="absolute -top-[3px] text-[7px] text-amber-300 select-none">✦</span>
        </span>
        <span>VEN</span>
      </div>
      <span className="text-[7.5px] sm:text-[8.5px] tracking-[0.24em] font-medium text-white/95 uppercase leading-tight mt-0.5">
        FURNITURE MART
      </span>
    </div>
  );
};
