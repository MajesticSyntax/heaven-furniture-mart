import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { MOODBOARD_SLIDES } from '../data/furnitureData';

interface ExploreCardProps {
  onOpenLookbook: () => void;
}

export const ExploreCard: React.FC<ExploreCardProps> = ({ onOpenLookbook }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through moodboard themes smoothly if not hovered
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % MOODBOARD_SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const slide = MOODBOARD_SLIDES[currentSlide];

  return (
    <motion.div
      id="explore-card-container"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative z-20"
    >
      <motion.div
        id="explore-floating-card"
        whileHover={{ y: -4, transition: { duration: 0.25 } }}
        className="bg-white/80 backdrop-blur-md pb-3.5 rounded-[28px] shadow-[0_12px_32px_rgba(0,0,0,0.06)] border border-neutral-200/50 flex flex-col cursor-pointer transition-shadow hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] px-4 w-[192px]"
        style={{ height: '187.925px' }}
        onClick={onOpenLookbook}
      >
        {/* Top-Right Arrow */}
        <div className="w-full flex justify-end mb-2">
          <motion.button
            id="explore-card-arrow-btn"
            whileHover={{ scale: 1.15, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="text-neutral-500 hover:text-neutral-950 transition-colors p-1"
            title="Open Lookbook"
          >
            <ArrowUpRight className="w-4 h-4 md:w-4.5 md:h-4.5 stroke-[2]" />
          </motion.button>
        </div>

        {/* 8-Image Moodboard Grid */}
        <div className="relative w-full h-[105px] overflow-hidden rounded-xl bg-neutral-100 mb-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-4 grid-rows-2 gap-1 w-full h-full p-0.5"
            >
              {slide.images.slice(0, 8).map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="w-full h-full overflow-hidden rounded-[4px] bg-neutral-200"
                >
                  <img
                    src={imgUrl}
                    alt={`Moodboard ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-115"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Explore More Label */}
        <span 
          id="explore-more-label"
          className="text-xs md:text-[13px] font-semibold text-neutral-900 text-center tracking-tight mb-2.5 hover:text-amber-950 transition-colors"
        >
          Explore More
        </span>

        {/* 4 Pagination Dots */}
        <div 
          id="explore-pagination-dots" 
          className="flex items-center justify-center space-x-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          {MOODBOARD_SLIDES.map((s, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={s.id}
                id={`explore-dot-${index}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`View theme ${s.title}`}
                className="group p-1 focus:outline-none cursor-pointer"
              >
                <div
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-2 h-2 bg-neutral-900 scale-110'
                      : 'w-1.5 h-1.5 bg-neutral-300 group-hover:bg-neutral-500'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};
