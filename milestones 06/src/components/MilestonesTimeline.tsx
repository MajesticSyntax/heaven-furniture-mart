import React, { useState, useEffect, useCallback } from 'react';
import { motion, Variants } from 'motion/react';
import { milestonesData } from '../data/milestones';
import { Milestone } from '../types';
import { TimelineNode } from './TimelineNode';
import { MilestoneModal } from './MilestoneModal';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const headingVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const lineVariants: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0.3,
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 1.15,
      ease: [0.25, 1, 0.5, 1],
      delay: 0.08,
    },
  },
};

const beamVariants: Variants = {
  hidden: {
    left: '0%',
    opacity: 0,
  },
  visible: {
    left: '100%',
    opacity: [0, 1, 1, 0],
    transition: {
      duration: 1.2,
      ease: [0.25, 1, 0.5, 1],
      delay: 0.08,
    },
  },
};

export const MilestonesTimeline: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(milestonesData.length - 1); // default to 2026 (current)

  // Step navigation
  const handleSelectMilestone = (milestone: Milestone) => {
    const idx = milestonesData.findIndex((m) => m.id === milestone.id);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
    setSelectedMilestone(milestone);
  };

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      const newIdx = activeIndex - 1;
      setActiveIndex(newIdx);
      if (selectedMilestone) {
        setSelectedMilestone(milestonesData[newIdx]);
      }
    }
  }, [activeIndex, selectedMilestone]);

  const handleNext = useCallback(() => {
    if (activeIndex < milestonesData.length - 1) {
      const newIdx = activeIndex + 1;
      setActiveIndex(newIdx);
      if (selectedMilestone) {
        setSelectedMilestone(milestonesData[newIdx]);
      }
    }
  }, [activeIndex, selectedMilestone]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedMilestone) {
        if (e.key === 'ArrowLeft') handlePrev();
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'Escape') setSelectedMilestone(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMilestone, handlePrev, handleNext]);

  return (
    <motion.div
      id="milestones-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      variants={containerVariants}
      className="w-full min-h-screen bg-[#f8f9fa] flex flex-col justify-center py-12 px-6 sm:px-12 md:px-16 lg:px-24 selection:bg-red-100 selection:text-red-900"
    >
      <div className="max-w-7xl w-full mx-auto">
        {/* Main Heading matching the exact screen */}
        <motion.div
          variants={headingVariants}
          className="mb-14 sm:mb-20 md:mb-24"
        >
          <h1
            id="milestones-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-normal font-serif text-[#111111] tracking-tight"
          >
            Milestones
          </h1>
        </motion.div>

        {/* Horizontal Timeline Container */}
        <div className="relative w-full overflow-x-auto pb-8 scrollbar-thin scrollbar-thumb-neutral-300">
          <div className="min-w-[850px] relative px-2">
            {/* Timeline Connecting Line Track */}
            <div className="absolute top-4 left-3 right-3 h-[1.5px] bg-[#e5e5e5] z-0 overflow-hidden">
              {/* Relay Progress Line Fill */}
              <motion.div
                variants={lineVariants}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-linear-to-r from-neutral-900 via-neutral-800 to-red-600"
              />

              {/* Relay Traveling Spark / Lead Beam */}
              <motion.div
                variants={beamVariants}
                className="absolute top-0 -mt-[1px] h-[3.5px] w-12 bg-linear-to-r from-transparent via-red-500 to-white -translate-x-full blur-[1px] pointer-events-none"
              />
            </div>

            {/* Grid of 5 Milestone Nodes in Relay Chain */}
            <div
              className="relative z-10 grid grid-cols-5 gap-4 sm:gap-6 lg:gap-8"
            >
              {milestonesData.map((milestone, index) => (
                <TimelineNode
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                  isSelected={activeIndex === index}
                  onSelect={handleSelectMilestone}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Detail Modal when clicked */}
      <MilestoneModal
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={activeIndex > 0}
        hasNext={activeIndex < milestonesData.length - 1}
      />
    </motion.div>
  );
};

