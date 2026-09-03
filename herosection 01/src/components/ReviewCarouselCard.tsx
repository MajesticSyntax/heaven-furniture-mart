import React from 'react';
import { motion } from 'motion/react';
import { Testimonial } from '../types';
import { Avatar } from './Avatar';

interface ReviewCarouselCardProps {
  testimonial: Testimonial;
  isActive: boolean;
  position: number;
  onClick?: () => void;
}

export const ReviewCarouselCard: React.FC<ReviewCarouselCardProps> = ({
  testimonial,
  isActive,
  position,
  onClick,
}) => {
  // Clear visibility for central and neighboring cards
  const isFar = Math.abs(position) > 2;

  return (
    <motion.div
      id={`testimonial-card-${testimonial.id}`}
      animate={{
        opacity: isFar ? 0.4 : 1,
        scale: isActive ? 1.03 : 0.97,
        y: isActive ? -3 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 220,
        damping: 24,
        mass: 0.8,
      }}
      onClick={onClick}
      className={`relative w-full bg-white rounded-2xl transition-shadow duration-300 cursor-pointer select-none ${
        isActive
          ? 'shadow-[0_20px_45px_-12px_rgba(0,0,0,0.12)] z-20 border border-white'
          : 'shadow-[0_8px_20px_-4px_rgba(0,0,0,0.06)] z-10 border border-slate-100/60 hover:shadow-md'
      } p-6 pt-9 flex flex-col justify-start min-h-[225px]`}
    >
      {/* Floating Avatar over top border */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30">
        <Avatar
          avatar={testimonial.avatar}
          avatarType={testimonial.avatarType}
          name={testimonial.name}
          isActive={isActive}
        />
      </div>

      {/* Background quotation mark watermark on the left */}
      <span
        aria-hidden="true"
        className="absolute left-3.5 top-8 text-3xl font-serif text-slate-200/80 select-none pointer-events-none leading-none"
      >
        “
      </span>

      {/* Bottom right watermark quotation mark for center card */}
      {isActive && (
        <span
          aria-hidden="true"
          className="absolute right-5 bottom-4 text-3xl font-serif text-slate-200/80 select-none pointer-events-none leading-none"
        >
          ”
        </span>
      )}

      {/* Header: Name and optional location/role */}
      <div className="relative z-10 mb-2">
        <h3 className="text-[#101b33] font-bold text-base sm:text-[17px] tracking-tight">
          {testimonial.name}
        </h3>
        {testimonial.roleOrLocation && (
          <p className="text-xs text-slate-400 font-normal mt-0.5">
            {testimonial.roleOrLocation}
          </p>
        )}
      </div>

      {/* Body text / Review */}
      <div className="relative z-10 flex-1">
        <p className="text-[#475569] text-[13px] sm:text-[13.5px] leading-relaxed font-normal">
          {testimonial.review}
        </p>
      </div>
    </motion.div>
  );
};
