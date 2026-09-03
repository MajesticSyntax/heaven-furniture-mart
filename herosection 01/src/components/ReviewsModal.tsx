import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Quote, CheckCircle2 } from 'lucide-react';
import { REVIEWS_DATA } from '../data/furnitureData';

interface ReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewsModal: React.FC<ReviewsModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div id="reviews-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            id="reviews-modal-content"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[85vh] bg-[#fbf8f3] rounded-[32px] shadow-2xl border border-neutral-200/80 overflow-hidden flex flex-col z-10"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 py-6 border-b border-neutral-200 flex items-center justify-between bg-white/70 backdrop-blur-md">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-900/10 text-amber-950 flex items-center justify-center font-bold text-xl">
                  4.9
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                    Verified Customer Reviews
                  </h2>
                  <div className="flex items-center space-x-1 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                    <span className="text-xs text-neutral-500 font-medium ml-1">
                      Over 150+ bespoke installations completed
                    </span>
                  </div>
                </div>
              </div>

              <button
                id="close-reviews-btn"
                onClick={onClose}
                className="p-2 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Reviews List */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-4">
              {REVIEWS_DATA.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white p-5 rounded-2xl border border-neutral-200/80 shadow-sm relative group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <img
                        src={rev.avatar}
                        alt={rev.name}
                        className="w-11 h-11 rounded-full object-cover ring-2 ring-amber-900/10"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h4 className="text-sm font-bold text-neutral-900">{rev.name}</h4>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        </div>
                        <p className="text-xs text-neutral-500">{rev.role}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center justify-end space-x-0.5 mb-1">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                      <span className="text-[11px] text-neutral-400">{rev.date}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed italic mb-3">
                    "{rev.comment}"
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px] text-neutral-500">
                    <span><strong>Purchased:</strong> {rev.product}</span>
                    <span className="text-amber-900 font-medium">Verified Custom Order</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 sm:px-8 py-4 bg-white/60 border-t border-neutral-200 text-center text-xs text-neutral-600">
              Every piece is hand-inspected and sealed with our master craftsman stamp of authenticity.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
