import React from 'react';
import { motion } from 'motion/react';
import { REVIEWS_DATA } from '../data/furnitureData';

interface CustomerProofProps {
  onOpenReviews: () => void;
}

export const CustomerProof: React.FC<CustomerProofProps> = ({ onOpenReviews }) => {
  return (
    <motion.div
      id="customer-proof-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center sm:items-start cursor-pointer group"
      onClick={onOpenReviews}
    >
      {/* 150+ Stat */}
      <div 
        id="customer-stat-number"
        className="font-extrabold text-neutral-900 tracking-tight mb-3 group-hover:text-amber-950 transition-colors"
        style={{
          lineHeight: '33px',
          fontSize: '28px',
        }}
      >
        150+
      </div>

      {/* Overlapping Avatar Stack */}
      <div id="customer-avatar-stack" className="flex items-center -space-x-2.5 mb-2.5">
        {REVIEWS_DATA.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 + index * 0.08, duration: 0.4 }}
            whileHover={{ scale: 1.15, zIndex: 10 }}
            className="relative inline-block w-8 h-8 md:w-9 md:h-9 rounded-full ring-2 ring-[#f5efe6] overflow-hidden bg-neutral-200 shadow-sm"
          >
            <img
              src={review.avatar}
              alt={review.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>

      {/* Description Text */}
      <p 
        id="customer-proof-caption" 
        className="text-neutral-600 font-normal max-w-[210px] group-hover:text-neutral-900 transition-colors"
        style={{
          fontSize: '12px',
          lineHeight: '15.5px',
        }}
      >
        Customers are satisfied with our furniture collection
      </p>
    </motion.div>
  );
};
