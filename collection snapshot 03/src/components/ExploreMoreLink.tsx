import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ExploreMoreLinkProps {
  className?: string;
  variant?: 'header' | 'footer';
}

export const ExploreMoreLink: React.FC<ExploreMoreLinkProps> = ({ className = '', variant = 'header' }) => {
  return (
    <a
      id={variant === 'header' ? 'explore-more-header-link' : 'explore-more-footer-link'}
      href="https://www.facebook.com/HeavenFurnitureMart"
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-500 ease-out border border-[#8C7A6B]/30 hover:border-[#8C7A6B] bg-[#EFE9DF]/80 hover:bg-[#FAF7F2] text-[#2C2723] hover:text-[#000] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(140,122,107,0.15)] active:scale-[0.98] overflow-hidden ${className}`}
    >
      {/* Smooth book-shimmer background gradient sweep */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

      {/* Smooth text with subtle letter tracking animation */}
      <span className="relative font-medium tracking-wide transition-transform duration-300 ease-out group-hover:translate-x-0.5">
        Explore More
      </span>

      {/* Arrow with smooth slide animation */}
      <ArrowRight className="w-4 h-4 text-[#7A6B5D] group-hover:text-[#1F1C18] transition-all duration-300 ease-out transform group-hover:translate-x-1.5" />
    </a>
  );
};
