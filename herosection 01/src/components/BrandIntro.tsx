import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import chairFront from '../assets/images/regenerated_image_1788264306117.png';
import chairSideAngle from '../assets/images/regenerated_image_1788264309612.png';

const views = [
  { id: 'front', src: chairFront,     label: 'Front View'  },
  { id: 'angle', src: chairSideAngle, label: 'Side Angle'  },
];

interface BrandIntroProps {
  onOpenLookbook: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onOpenLookbook }) => {
  const [selectedView, setSelectedView] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView    = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <div
      id="brand-intro-section"
      ref={sectionRef}
      className="w-full min-h-screen flex items-center justify-center"
      style={{ backgroundColor: '#F3EFE6' }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-20"
      >

        {/* ── LEFT: Featured Chair Image ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="md:col-span-4 flex items-center justify-center lg:justify-start"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px] mx-auto md:mx-0 aspect-square flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedView}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                src={views[selectedView].src}
                alt={`Charcoal Corner Chair — ${views[selectedView].label}`}
                className="w-full h-full object-contain pointer-events-none"
                draggable={false}
              />
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ── CENTER: Product Info ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="md:col-span-5 flex flex-col justify-center px-2 sm:px-4 lg:px-8 text-left"
        >
          {/* Badge */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 text-[12px] font-medium text-neutral-700 bg-white/70 border border-neutral-200/60 px-3.5 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              New Arrival · Handcrafted
            </span>
          </div>

          {/* Title */}
          <h2
            id="brand-intro-title"
            className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F1E2E] tracking-tight mb-6 leading-tight"
          >
            Charcoal Corner Chair
          </h2>

          {/* Description */}
          <p
            id="brand-intro-description"
            className="text-[15px] sm:text-[16px] text-[#2D3748] leading-[1.75] max-w-lg font-normal mb-7"
          >
            Elegant and refined, this charcoal-white customised corner chair
            brings an air of sophistication to any home, room, office, or
            studio. Lovingly hand-carved from Burmese teak with a damask-weave
            seat cushion. Visit our showroom to design your own.
          </p>

          {/* Spec pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['Burmese Teak Frame', 'Damask Fabric', 'Gold Accents', 'Custom Order'].map((tag) => (
              <span
                key={tag}
                className="text-[12px] font-normal text-neutral-600 bg-transparent border border-neutral-300/80 px-3.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div>
            <button
              type="button"
              id="brand-intro-cta-btn"
              onClick={onOpenLookbook}
              className="inline-flex items-center gap-3 px-7 py-3.5 text-[13px] font-medium tracking-wide text-[#F3EFE6] bg-[#0F1E2E] hover:bg-[#1B2D40] rounded-full shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200 cursor-pointer group"
            >
              <span>See More Collection</span>
              <ArrowRight className="w-4 h-4 text-[#F3EFE6]/80 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>

        {/* ── RIGHT: Angle Thumbnails ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="md:col-span-3 flex flex-row md:flex-col items-center justify-center md:justify-start gap-5 md:gap-4"
        >
          {/* "VIEW ANGLES" label */}
          <p className="hidden md:block text-[10px] font-semibold tracking-[0.25em] text-neutral-400 uppercase mb-2 w-full text-right">
            VIEW ANGLES
          </p>

          {views.map((view, index) => {
            const isActive = selectedView === index;
            return (
              <button
                key={view.id}
                type="button"
                id={`chair-view-${view.id}`}
                onClick={() => setSelectedView(index)}
                aria-label={`Select ${view.label}`}
                className={`relative w-32 sm:w-36 md:w-full flex flex-col items-center justify-center cursor-pointer rounded-2xl transition-all duration-200 p-3 pb-2 focus:outline-none
                  ${isActive
                    ? 'bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)]'
                    : 'bg-white/50 hover:bg-white/80'
                  }`}
              >
                {/* Active orange dot */}
                {isActive && (
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-amber-500" />
                )}

                <div className="w-full aspect-square flex items-center justify-center">
                  <img
                    src={view.src}
                    alt={view.label}
                    className="w-full h-full object-contain pointer-events-none"
                    draggable={false}
                  />
                </div>

                <span className={`mt-1.5 text-[11px] font-medium transition-colors ${isActive ? 'text-neutral-800' : 'text-neutral-400'}`}>
                  {view.label}
                </span>
              </button>
            );
          })}
        </motion.div>

      </motion.div>
    </div>
  );
};
