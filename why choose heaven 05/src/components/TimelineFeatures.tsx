import React from 'react';
import { motion } from 'motion/react';
import { FeatureItem } from '../types';

interface TimelineFeaturesProps {
  features: FeatureItem[];
  activeFeatureId: string;
  onSelectFeature: (id: string) => void;
  onActionClick?: (feature: FeatureItem) => void;
}

export const TimelineFeatures: React.FC<TimelineFeaturesProps> = ({
  features,
  activeFeatureId,
  onSelectFeature,
  onActionClick
}) => {
  // Custom SVG icon renderers that exactly mirror the screenshot
  const renderIcon = (type: FeatureItem['iconType'], isActive: boolean, isFirst: boolean) => {
    switch (type) {
      case 'pen':
        // Fountain pen nib icon matching Item 1
        return (
          <svg
            className="w-5 h-5 text-slate-900 stroke-[1.75]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 19 7-7 3 3-7 7-3-3z" />
            <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="m2 2 7.586 7.586" />
            <circle cx="11" cy="11" r="1.5" fill="currentColor" />
          </svg>
        );
      case 'cube':
        // 3D isometric cube icon matching Item 2
        return (
          <svg
            className="w-5 h-5 text-slate-900 stroke-[1.75]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        );
      case 'chat':
        // Speech chat bubble icon matching Item 3
        return (
          <svg
            className="w-5 h-5 text-slate-900 stroke-[1.75]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div id="timeline-features-section" className="relative w-full max-w-xl mx-auto lg:max-w-none">
      <div className="relative flex flex-col space-y-9 sm:space-y-11">
        {features.map((feature, index) => {
          const isFirst = index === 0;
          const isLast = index === features.length - 1;
          const isSelected = activeFeatureId === feature.id;

          return (
            <motion.div
              key={feature.id}
              id={`feature-item-${feature.id}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectFeature(feature.id)}
              className="relative flex items-start gap-5 sm:gap-6 group cursor-pointer"
            >
              {/* Left Column: Icon Container + Connecting Line */}
              <div className="relative flex flex-col items-center flex-shrink-0">
                {/* The Icon Node */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className={`relative z-10 flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-2xl transition-all duration-300 ${
                    isFirst
                      ? 'bg-[#f48c5b] text-slate-950 shadow-[0_8px_20px_-4px_rgba(244,140,91,0.45)]'
                      : isSelected
                      ? 'bg-white border-2 border-slate-900 text-slate-950 shadow-md'
                      : 'bg-white border border-slate-200/90 text-slate-900 shadow-xs group-hover:border-slate-300 group-hover:shadow-sm'
                  }`}
                >
                  {renderIcon(feature.iconType, isSelected, isFirst)}

                  {/* Active highlight ring for 2nd/3rd items when clicked */}
                  {!isFirst && isSelected && (
                    <motion.div
                      layoutId="active-ring"
                      className="absolute -inset-1 rounded-[18px] border-2 border-slate-900/20 pointer-events-none"
                    />
                  )}
                </motion.div>

                {/* Connecting Vertical Line */}
                {!isLast && (
                  <div
                    className="w-[2px] bg-slate-900 group-hover:bg-slate-950 transition-colors"
                    style={{
                      height: 'calc(100% + 28px)',
                      marginTop: '0px',
                      marginBottom: '-28px'
                    }}
                  />
                )}
              </div>

              {/* Right Column: Title and Description Copy */}
              <div className="flex-1 pt-1.5 sm:pt-2">
                <h3
                  id={`feature-title-${feature.id}`}
                  className="text-lg sm:text-xl font-bold tracking-tight text-[#0f172a]"
                >
                  {feature.title}
                </h3>

                <p
                  id={`feature-desc-${feature.id}`}
                  className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#64748b] font-normal"
                >
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
