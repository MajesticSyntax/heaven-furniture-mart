import React from 'react';
import { motion } from 'motion/react';

export const Tagline: React.FC = () => {
  return (
    <motion.div
      id="bottom-tagline"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="text-neutral-700 text-sm md:text-[15px] font-normal leading-relaxed text-center sm:text-left select-none"
    >
      <p id="tagline-line-1" className="tracking-normal">comfort should be accessible.</p>
      <p id="tagline-line-2" className="tracking-normal text-neutral-800">we make it accessible to you.</p>
    </motion.div>
  );
};
