import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import chaiseImg from '../assets/images/yellow_chaise_lounge_1788346961670.jpg';
import homeownersGridImg from '../assets/images/homeowners_grid_1788346981904.jpg';

interface ChaiseShowcaseProps {
  activeFeatureId: string;
}

export const ChaiseShowcase: React.FC<ChaiseShowcaseProps> = ({
  activeFeatureId
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      id="chaise-showcase-container"
      initial={{ opacity: 0, x: -30, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[540px] mx-auto lg:max-w-none"
    >
      {/* Mint / Pale Seafoam Rounded Container */}
      <motion.div
        id="chaise-card-backdrop"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative aspect-[1.12/1] w-full rounded-[32px] sm:rounded-[36px] bg-[#f0faf5] p-6 sm:p-8 flex items-center justify-center shadow-[0_16px_40px_-12px_rgba(20,50,30,0.06)] overflow-visible group"
      >
        {/* Soft Background Atmosphere Radial Effect */}
        <div className="absolute inset-0 rounded-[32px] sm:rounded-[36px] bg-gradient-to-tr from-[#e8f7ee] via-[#f2fbf7] to-[#e4f6eb] opacity-90 -z-10" />

        {/* The Chaise Lounge Sofa Image Presentation */}
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.div
            id="chaise-sofa-wrapper"
            animate={{
              y: isHovered ? -6 : [0, -4, 0],
              rotate: isHovered ? 0.5 : 0
            }}
            transition={{
              y: isHovered
                ? { duration: 0.3 }
                : { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 0.4 }
            }}
            className="relative w-[96%] sm:w-[94%] flex items-center justify-center"
          >
            {/* Soft ground shadow underneath sofa */}
            <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-7 bg-emerald-950/[0.08] blur-md rounded-full pointer-events-none" />

            <img
              id="chaise-sofa-image"
              src={chaiseImg}
              alt="Heaven Mustard Yellow Tufted Chaise Lounge Sofa"
              className="w-full h-auto object-contain max-h-[340px] drop-shadow-md select-none pointer-events-auto transition-transform duration-500 group-hover:scale-[1.02]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Feature active indicator pulse glow */}
        {activeFeatureId === 'craftsmanship' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.2, 0.4, 0.2] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-2 rounded-[30px] border-2 border-amber-400/40 pointer-events-none"
          />
        )}
      </motion.div>

      {/* Floating "Trusted by 150+ Happy Homeowners" Badge Card */}
      {/* Matches the exact card overlapping bottom-right of the mint container */}
      <motion.div
        id="trusted-homeowners-card"
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -5, scale: 1.03 }}
        className="absolute -bottom-6 sm:-bottom-8 right-2 sm:right-4 md:right-6 z-30 bg-white rounded-2xl sm:rounded-[20px] p-3.5 sm:p-4 shadow-[0_20px_40px_-8px_rgba(15,23,42,0.12)] border border-slate-100/90 w-[145px] sm:w-[165px] transition-shadow hover:shadow-[0_24px_48px_-10px_rgba(15,23,42,0.18)]"
      >
        <div className="flex flex-col items-center text-center">
          {/* Headline Text */}
          <div className="text-[11px] sm:text-[12px] font-bold text-[#0f172a] leading-tight tracking-tight mb-2.5">
            Trusted by 150+ Happy Homeowners
          </div>

          {/* Mosaic Avatar Grid Visual Image */}
          <div className="relative w-full aspect-[1.15/1] rounded-lg overflow-hidden bg-slate-50 border border-slate-100 shadow-inner mb-2 group/mosaic">
            <img
              id="homeowners-grid-img"
              src={homeownersGridImg}
              alt="Grid of satisfied homeowners"
              className="w-full h-full object-cover transition-transform duration-500 group-hover/mosaic:scale-110"
              referrerPolicy="no-referrer"
            />
            {/* Subtle overlay with 5-star rating hint */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover/mosaic:opacity-100 transition-opacity flex items-end justify-center pb-1">
              <span className="text-[10px] text-white font-medium flex items-center gap-0.5">
                <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" /> 4.98 / 5.0
              </span>
            </div>
          </div>

          {/* Horizontal scroll / pill indicator bar */}
          <div className="w-7 sm:w-8 h-1 bg-slate-800 rounded-full transition-all group-hover:w-10" />
        </div>
      </motion.div>
    </motion.div>
  );
};
