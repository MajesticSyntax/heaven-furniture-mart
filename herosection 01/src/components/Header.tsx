import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenCatalog: () => void;
  onOpenReviews: () => void;
  onOpenContact: () => void;
  onOpenSnapshot: () => void;
  activeNav: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCatalog,
  onOpenReviews,
  onOpenContact,
  onOpenSnapshot,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'nav-collection-snapshot', href: '#collections-snapshot-app', label: 'Collection Snapshot' },
    { id: 'nav-full-catalog',        href: '#catalog-section',           label: 'full catalog' },
    { id: 'nav-reviews',             href: '#customer-reviews',          label: 'Reviews' },
    { id: 'nav-contact-us',          href: '#cta-section',               label: 'contact us' },
  ];

  return (
    <motion.header
      id="main-nav"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full px-5 sm:px-8 md:px-14 lg:px-20 pt-6 sm:pt-8 pb-4 flex items-center justify-between z-30 select-none relative"
    >
      {/* Brand Logo */}
      <a
        id="brand-logo"
        href="/"
        className="flex flex-col cursor-pointer group no-underline"
      >
        <span className="text-xl md:text-2xl font-black tracking-tight text-neutral-900 leading-none group-hover:text-amber-950 transition-colors">
          HEAVEN
        </span>
        <span className="text-[8px] md:text-[9px] font-bold tracking-[0.28em] text-neutral-700 uppercase mt-1">
          FURNITURE MART
        </span>
      </a>

      {/* Center Nav Links — desktop only */}
      <nav id="nav-links" className="hidden sm:flex items-center space-x-8 md:space-x-12 text-[14px] md:text-[15px] font-medium text-neutral-800">
        <a id="nav-collection-snapshot" href="#collections-snapshot-app" className="relative text-neutral-800 hover:text-neutral-950 transition-colors group cursor-pointer no-underline">
          <span>Collection Snapshot</span>
          <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-neutral-900 transition-all duration-300 group-hover:w-full" />
        </a>
        <a id="nav-full-catalog" href="#catalog-section" className="relative text-neutral-800 hover:text-neutral-950 transition-colors group cursor-pointer no-underline">
          <span>full catalog</span>
          <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-neutral-900 transition-all duration-300 group-hover:w-full" />
        </a>
        <a id="nav-reviews" href="#customer-reviews" className="relative text-neutral-800 hover:text-neutral-950 transition-colors group cursor-pointer no-underline">
          <span>Reviews</span>
          <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-neutral-900 transition-all duration-300 group-hover:w-full" />
        </a>
      </nav>

      {/* Right Contact Us — desktop only */}
      <div id="nav-right" className="hidden sm:flex items-center">
        <a
          id="nav-contact-us"
          href="#cta-section"
          className="text-[14px] md:text-[15px] font-medium text-neutral-800 hover:text-neutral-950 transition-colors relative group cursor-pointer py-1 no-underline"
        >
          <span>contact us</span>
          <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-neutral-900 transition-all duration-300 group-hover:w-full" />
        </a>
      </div>

      {/* Hamburger button — mobile only */}
      <button
        id="mobile-menu-toggle"
        className="sm:hidden p-2 rounded-lg text-neutral-800 hover:bg-neutral-100 transition-colors"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-dropdown"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden absolute top-full left-0 right-0 bg-[#F5EFE6]/95 backdrop-blur-md border-b border-neutral-200/60 shadow-md z-50 flex flex-col py-4 px-5 gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`mobile-${link.id}`}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[15px] font-medium text-neutral-800 hover:text-neutral-950 transition-colors no-underline py-1 border-b border-neutral-200/40 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
