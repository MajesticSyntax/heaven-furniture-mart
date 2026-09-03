import React from 'react';
import { motion, Variants } from 'motion/react';
import { Milestone } from '../types';

interface TimelineNodeProps {
  milestone: Milestone;
  index: number;
  isSelected: boolean;
  onSelect: (milestone: Milestone) => void;
}

const nodeVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: 0.15 + index * 0.22, // Relay stagger as line connects
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const dotVariants: Variants = {
  hidden: {
    scale: 0,
    opacity: 0,
  },
  visible: (index: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 420,
      damping: 22,
      delay: 0.12 + index * 0.22,
    },
  }),
};

export const TimelineNode: React.FC<TimelineNodeProps> = ({
  milestone,
  index,
  isSelected,
  onSelect,
}) => {
  const isCurrent = milestone.isCurrent;

  return (
    <motion.div
      id={`milestone-item-${milestone.id}`}
      custom={index}
      variants={nodeVariants}
      className="group relative flex flex-col items-start cursor-pointer focus:outline-none"
      onClick={() => onSelect(milestone)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(milestone);
        }
      }}
    >
      {/* Node Dot Wrapper */}
      <div className="relative flex items-center justify-center w-8 h-8 -ml-1">
        {/* Relay Arrival Ripple Effect */}
        <motion.div
          custom={index}
          variants={{
            hidden: { scale: 0.4, opacity: 0 },
            visible: (i: number) => ({
              scale: [0.6, 1.8, 2.2],
              opacity: [0.8, 0.4, 0],
              transition: {
                delay: 0.12 + i * 0.22,
                duration: 0.8,
                ease: 'easeOut',
              },
            }),
          }}
          className={`absolute inset-0 rounded-full ${
            isCurrent ? 'bg-red-500/40' : 'bg-neutral-800/25'
          }`}
        />

        {/* Active Node Ambient Pulse Ring */}
        {isCurrent && (
          <motion.div
            className="absolute inset-0 rounded-full bg-red-500/20"
            animate={{
              scale: [1, 1.45, 1],
              opacity: [0.7, 0.15, 0.7],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.3,
            }}
          />
        )}

        {/* Hover Highlight Ring */}
        <motion.div
          className={`absolute inset-0 rounded-full transition-all duration-200 ${
            isSelected
              ? 'ring-2 ring-offset-2 ring-neutral-400'
              : 'group-hover:scale-125 group-hover:bg-neutral-200/50'
          }`}
        />

        {/* The Actual Dot */}
        {isCurrent ? (
          <motion.div
            id={`node-dot-${milestone.id}`}
            custom={index}
            variants={dotVariants}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 w-7 h-7 rounded-full border-2 border-red-600 bg-[#f8f9fa] flex items-center justify-center transition-transform shadow-xs"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
          </motion.div>
        ) : (
          <motion.div
            id={`node-dot-${milestone.id}`}
            custom={index}
            variants={dotVariants}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            className="relative z-10 w-3.5 h-3.5 rounded-full bg-black transition-transform"
          />
        )}
      </div>

      {/* Content Block */}
      <motion.div
        className="mt-6 flex flex-col items-start pr-2 transition-transform duration-200 group-hover:translate-y-[-2px]"
      >
        {/* Year */}
        <motion.span
          id={`milestone-year-${milestone.id}`}
          custom={index}
          variants={{
            hidden: { opacity: 0, x: -6 },
            visible: (i: number) => ({
              opacity: 1,
              x: 0,
              transition: {
                delay: 0.2 + i * 0.22,
                duration: 0.45,
                ease: 'easeOut',
              },
            }),
          }}
          className={`text-base font-semibold tracking-normal transition-colors ${
            isCurrent
              ? 'text-red-600'
              : 'text-[#111111] group-hover:text-neutral-900'
          }`}
        >
          {milestone.year}
        </motion.span>

        {/* Title */}
        <motion.h2
          id={`milestone-title-${milestone.id}`}
          custom={index}
          variants={{
            hidden: { opacity: 0, y: 6 },
            visible: (i: number) => ({
              opacity: 1,
              y: 0,
              transition: {
                delay: 0.24 + i * 0.22,
                duration: 0.45,
                ease: 'easeOut',
              },
            }),
          }}
          className="mt-1.5 text-lg font-bold text-[#111111] tracking-tight leading-snug group-hover:text-black transition-colors"
        >
          {milestone.title}
        </motion.h2>

        {/* Description */}
        <motion.p
          id={`milestone-desc-${milestone.id}`}
          custom={index}
          variants={{
            hidden: { opacity: 0, y: 6 },
            visible: (i: number) => ({
              opacity: 1,
              y: 0,
              transition: {
                delay: 0.28 + i * 0.22,
                duration: 0.5,
                ease: 'easeOut',
              },
            }),
          }}
          className="mt-2.5 text-sm text-[#555555] font-normal leading-relaxed group-hover:text-[#333333] transition-colors max-w-[200px] sm:max-w-[220px]"
        >
          {milestone.description}
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

