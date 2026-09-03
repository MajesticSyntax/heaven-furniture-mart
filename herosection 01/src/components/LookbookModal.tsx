import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOODBOARD_SLIDES } from '../data/furnitureData';

interface LookbookModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSlide?: number | string;
}

export const LookbookModal: React.FC<LookbookModalProps> = ({ isOpen, onClose, initialSlide = 0 }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  React.useEffect(() => {
    if (isOpen) {
      if (typeof initialSlide === 'number') {
        const targetIdx = Math.max(0, Math.min(initialSlide, MOODBOARD_SLIDES.length - 1));
        setActiveSlideIndex(targetIdx);
      } else {
        const query = String(initialSlide).toLowerCase();
        const foundIdx = MOODBOARD_SLIDES.findIndex(
          (s) => s.title.toLowerCase() === query
        );
        if (foundIdx !== -1) {
          setActiveSlideIndex(foundIdx);
        }
      }
    }
  }, [isOpen, initialSlide]);

  const slide = MOODBOARD_SLIDES[activeSlideIndex] || MOODBOARD_SLIDES[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="lookbook-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/45 backdrop-blur-sm"
          />

          <motion.div
            id="lookbook-modal-content"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-[#fbf8f3] rounded-[32px] shadow-2xl border border-neutral-200/80 overflow-hidden flex flex-col z-10"
          >
            {/* Top Bar */}
            <div className="px-6 sm:px-10 py-6 border-b border-neutral-200 flex items-center justify-between bg-white/70 backdrop-blur-md">
              <div>
                <span className="text-[10px] font-bold tracking-[0.25em] text-neutral-500 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-900" />
                  HEAVEN CURATED MOODBOARD & LOOKBOOK
                </span>
                <div className="flex items-center space-x-3 mt-1">
                  <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                    {slide.title}
                  </h2>
                  <span className="text-xs bg-amber-100/70 text-amber-900 px-3 py-1 rounded-full font-semibold">
                    {slide.tag}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1.5 mr-2">
                  <button
                    onClick={() => setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : MOODBOARD_SLIDES.length - 1))}
                    className="p-2 rounded-full bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-700 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveSlideIndex((prev) => (prev < MOODBOARD_SLIDES.length - 1 ? prev + 1 : 0))}
                    className="p-2 rounded-full bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-700 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <button
                  id="close-lookbook-btn"
                  onClick={onClose}
                  className="p-2 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lookbook Gallery Grid */}
            <div className="p-6 sm:p-10 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {slide.images.map((imgUrl, index) => (
                  <motion.div
                    key={`${slide.id}-${index}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative group overflow-hidden rounded-2xl bg-neutral-200 aspect-[4/5] shadow-sm"
                  >
                    <img
                      src={imgUrl}
                      alt={`Aesthetic interior scene ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-white text-xs font-medium">Style Concept #{index + 1}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 flex justify-center">
                <a 
                  href="https://facebook.com/heavenfurnituremart" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-[#111317] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-sm inline-flex items-center gap-2"
                >
                  See More
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Footer Navigation Tabs */}
            <div className="px-6 sm:px-10 py-4 bg-white/70 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                {MOODBOARD_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      idx === activeSlideIndex
                        ? 'bg-neutral-900 text-white shadow-sm'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              <span className="text-xs text-neutral-500">
                Curated by HEAVEN Architectural Styling Division
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
