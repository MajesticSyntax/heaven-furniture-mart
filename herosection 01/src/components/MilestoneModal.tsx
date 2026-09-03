import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Milestone } from '../types';

interface MilestoneModalProps {
  milestone: Milestone | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export const MilestoneModal: React.FC<MilestoneModalProps> = ({
  milestone,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  if (!milestone) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          id="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          id={`milestone-modal-${milestone.id}`}
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: 'spring', damping: 26, stiffness: 320 }}
          className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-neutral-100 overflow-hidden z-10"
        >
          {/* Header Accent Bar */}
          <div
            className={`h-2 w-full ${
              milestone.isCurrent ? 'bg-red-600' : 'bg-neutral-900'
            }`}
          />

          <div className="p-6 sm:p-8">
            {/* Top row: Year Pill & Close button */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
                    milestone.isCurrent
                      ? 'bg-red-50 text-red-600 border border-red-200'
                      : 'bg-neutral-100 text-neutral-800 border border-neutral-200'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  {milestone.year}
                </span>

                {milestone.isCurrent && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-600 text-white animate-pulse">
                    <Award className="w-3 h-3" />
                    Latest Milestone
                  </span>
                )}
              </div>

              <button
                id="close-modal-btn"
                onClick={onClose}
                className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title */}
            <h3
              id={`modal-title-${milestone.id}`}
              className="text-2xl font-bold text-neutral-900 tracking-tight"
            >
              {milestone.title}
            </h3>

            {/* Main Description */}
            <p className="mt-2.5 text-neutral-600 leading-relaxed font-normal">
              {milestone.description}
            </p>

            {/* Extended Details */}
            {milestone.extendedDetails && (
              <div className="mt-6 space-y-4 pt-5 border-t border-neutral-100">
                {milestone.extendedDetails.location && (
                  <div className="flex items-start gap-2.5 text-sm text-neutral-600">
                    <MapPin className="w-4 h-4 text-neutral-400 mt-0.5 shrink-0" />
                    <span>{milestone.extendedDetails.location}</span>
                  </div>
                )}

                {milestone.extendedDetails.keyAchievements && (
                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 block">
                      Highlights & Impact
                    </span>
                    <ul className="space-y-1.5">
                      {milestone.extendedDetails.keyAchievements.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-neutral-700"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              milestone.isCurrent ? 'text-red-500' : 'text-neutral-900'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {milestone.extendedDetails.significance && (
                  <div className="p-3.5 rounded-xl bg-neutral-50 text-neutral-600 text-xs leading-relaxed italic border border-neutral-100">
                    "{milestone.extendedDetails.significance}"
                  </div>
                )}
              </div>
            )}

            {/* Footer Navigation */}
            <div className="mt-8 flex items-center justify-between pt-4 border-t border-neutral-100">
              <div className="flex items-center gap-2">
                <button
                  id="modal-prev-btn"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    hasPrev
                      ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800'
                      : 'opacity-40 cursor-not-allowed text-neutral-400'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  id="modal-next-btn"
                  onClick={onNext}
                  disabled={!hasNext}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    hasNext
                      ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800'
                      : 'opacity-40 cursor-not-allowed text-neutral-400'
                  }`}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                id="modal-done-btn"
                onClick={onClose}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition-all shadow-sm ${
                  milestone.isCurrent
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-neutral-900 hover:bg-neutral-800'
                }`}
              >
                 Close View
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
