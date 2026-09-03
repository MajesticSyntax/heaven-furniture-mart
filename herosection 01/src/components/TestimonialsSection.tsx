import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { testimonialsData } from '../data/testimonials';
import { ReviewCarouselCard } from './ReviewCarouselCard';

export const TestimonialsSection: React.FC = () => {
  const N = testimonialsData.length; // 5 items

  // Fixed dimensional step — on mobile use 85vw (capped at 310), on desktop fixed 310px
  const CARD_WIDTH = typeof window !== 'undefined' && window.innerWidth < 640
    ? Math.min(Math.floor(window.innerWidth * 0.82), 310)
    : 310;
  const GAP = 24;
  const STEP = CARD_WIDTH + GAP; // 334px

  // Triple buffer to ensure infinite seamless looping
  const repeatedItems = [
    ...testimonialsData.map((item, i) => ({ ...item, uniqueKey: `set1-${item.id}-${i}` })),
    ...testimonialsData.map((item, i) => ({ ...item, uniqueKey: `set2-${item.id}-${i}` })),
    ...testimonialsData.map((item, i) => ({ ...item, uniqueKey: `set3-${item.id}-${i}` })),
  ];

  // Start at index 6 (Set 2, index 1: Jamshed UI as in original design)
  const [currentIndex, setCurrentIndex] = useState(N + 1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [withTransition, setWithTransition] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Normalized index for pagination dots (0..N-1)
  const normalizedIndex = ((currentIndex % N) + N) % N;

  const resetTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, []);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setWithTransition(true);
    setCurrentIndex((prev) => prev + 1);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setWithTransition(true);
    setCurrentIndex((prev) => prev - 1);
  }, [isAnimating]);

  // Handle seamless wrap when animation finishes
  const handleAnimationComplete = () => {
    setIsAnimating(false);
    // If we passed into Set 3 (index >= 2 * N)
    if (currentIndex >= 2 * N) {
      setWithTransition(false);
      setCurrentIndex((prev) => prev - N);
    }
    // If we passed into Set 1 (index < N)
    else if (currentIndex < N) {
      setWithTransition(false);
      setCurrentIndex((prev) => prev + N);
    }
  };

  // Re-enable transitions on next tick after seamless reset
  useEffect(() => {
    if (!withTransition) {
      const raf = requestAnimationFrame(() => {
        setWithTransition(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [withTransition]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        resetTimer();
        nextSlide();
      }
      if (e.key === 'ArrowLeft') {
        resetTimer();
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, resetTimer]);

  // Controlled, gentle auto-advance timer (6.5 seconds for comfortable reading)
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 6500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide, currentIndex]);

  const goToDot = (dotIndex: number) => {
    if (isAnimating) return;
    resetTimer();
    setWithTransition(true);
    setIsAnimating(true);
    // Find closest target in set 2
    setCurrentIndex(N + dotIndex);
  };

  const handleCardClick = (idx: number) => {
    if (idx !== currentIndex && !isAnimating) {
      resetTimer();
      setWithTransition(true);
      setIsAnimating(true);
      setCurrentIndex(idx);
    }
  };

  return (
    <section id="customer-reviews" className="w-full bg-[#F3EEDE] px-4 sm:px-6 lg:px-8 py-12">
      <div
        id="testimonials-section-container"
        className="relative w-full max-w-6xl mx-auto bg-white rounded-[28px] sm:rounded-[32px] border border-[#e2eaf1]/90 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] px-4 sm:px-8 md:px-12 pt-8 sm:pt-12 pb-8 sm:pb-10 overflow-hidden select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Top Left Quote Icon — hidden on mobile to prevent overlap */}
        <div className="hidden sm:block absolute top-8 left-8 sm:top-10 sm:left-10 z-10 pointer-events-none">
          <svg
            className="w-12 h-10 sm:w-14 sm:h-11 text-[#566579] opacity-90"
            viewBox="0 0 54 42"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12.24 0C5.48 0 0 5.48 0 12.24C0 19 5.48 24.48 12.24 24.48C12.92 24.48 13.6 24.38 14.28 24.18C13.5 32.4 8.02 38.68 0.49 41.91L4.12 42C14.5 37.6 22.03 28.79 22.03 16.08V12.24C22.03 5.48 16.55 0 9.79 0H12.24ZM43.76 0C37 0 31.52 5.48 31.52 12.24C31.52 19 37 24.48 43.76 24.48C44.44 24.48 45.12 24.38 45.8 24.18C45.02 32.4 39.54 38.68 32.01 41.91L35.64 42C46.02 37.6 53.55 28.79 53.55 16.08V12.24C53.55 5.48 48.07 0 41.31 0H43.76Z" />
          </svg>
        </div>

        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-16 relative z-10 pointer-events-none">
          <h2 className="text-[#101b33] text-xl sm:text-3xl md:text-[32px] font-bold tracking-tight leading-snug">
            What our customers are saying
          </h2>

          {/* Coral Accent Line with Dot */}
          <div className="flex items-center justify-center gap-1.5 mt-2.5">
            <div className="h-[3px] w-14 sm:w-16 bg-[#ff6e6e] rounded-full" />
            <div className="h-[3px] w-[3.5px] bg-[#ff6e6e] rounded-full" />
          </div>
        </div>

        {/* Carousel Track Container (Selected Element) */}
        <div className="relative w-full overflow-hidden py-6">
          <div className="w-full relative flex items-center justify-center">
            {/* Continuous snake conveyor belt track */}
            <motion.div
              className="flex items-center"
              style={{ gap: `${GAP}px` }}
              animate={{
                x: `calc(50% - ${currentIndex * STEP + CARD_WIDTH / 2}px)`,
              }}
              transition={
                withTransition
                  ? { type: 'spring', stiffness: 180, damping: 24, mass: 0.9 }
                  : { duration: 0 }
              }
              onAnimationComplete={handleAnimationComplete}
            >
              {repeatedItems.map((testimonial, idx) => {
                const isActive = idx === currentIndex;
                const position = idx - currentIndex;
                return (
                  <div
                    key={testimonial.uniqueKey}
                    style={{ width: `${CARD_WIDTH}px`, flexShrink: 0 }}
                  >
                    <ReviewCarouselCard
                      testimonial={testimonial}
                      isActive={isActive}
                      position={position}
                      onClick={() => handleCardClick(idx)}
                    />
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-8 sm:mt-10">
          {[0, 1, 2].map((dotIndex) => {
            // 3 indicator dots matching the image
            const isDotActive = (normalizedIndex % 3) === dotIndex;
            return (
              <button
                key={dotIndex}
                id={`pagination-dot-${dotIndex}`}
                onClick={() => goToDot(dotIndex)}
                aria-label={`Go to slide ${dotIndex + 1}`}
                className="relative p-1.5 focus:outline-none group cursor-pointer"
              >
                <div
                  className={`transition-all duration-300 rounded-full ${
                    isDotActive
                      ? 'w-2.5 h-2.5 bg-[#ff6e6e] scale-110 shadow-sm'
                      : 'w-2 h-2 bg-[#cbd5e1] group-hover:bg-[#94a3b8]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
