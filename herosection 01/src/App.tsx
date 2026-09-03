/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Header } from './components/Header';
import { FurnitureHero } from './components/FurnitureHero';
import { CustomerProof } from './components/CustomerProof';
import { Tagline } from './components/Tagline';
import { ExploreCard } from './components/ExploreCard';
import { CatalogModal } from './components/CatalogModal';
import { ContactModal } from './components/ContactModal';
import { LookbookModal } from './components/LookbookModal';
import { BrandIntro } from './components/BrandIntro';
import { CollectionSnapshot } from './components/CollectionSnapshot';
import { CatalogSection } from './components/CatalogSection';
import { WhyChooseHeaven } from './components/WhyChooseHeaven';
import { MilestonesTimeline } from './components/MilestonesTimeline';
import { TestimonialCard } from './components/TestimonialCard';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CTASection } from './components/CTASection';
import { FooterSection } from './components/FooterSection';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);
  const [selectedProductForCatalog, setSelectedProductForCatalog] = useState<string | null>(null);
  const [lookbookInitialSlide, setLookbookInitialSlide] = useState<string | number>(0);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.pushState(null, '', href);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const handleOpenProduct = (productName: string) => {
    setSelectedProductForCatalog(productName);
    setIsCatalogOpen(true);
  };

  const handleOpenLookbook = (categoryOrSlide: string | number = 0) => {
    setLookbookInitialSlide(categoryOrSlide);
    setIsLookbookOpen(true);
  };

  return (
    <div className="w-full bg-[#f5efe6] text-neutral-900 overflow-x-hidden selection:bg-amber-900/20 selection:text-neutral-900 relative" style={{ scrollBehavior: 'smooth' }}>
      
      {/* Subtle Background Glow/Texture (Very soft warm ambient lighting) */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-[15%] left-[20%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-br from-amber-100/40 via-orange-50/20 to-transparent blur-3xl opacity-70" />
        <div className="absolute -bottom-[20%] right-[10%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full bg-gradient-to-tl from-stone-200/40 via-amber-50/20 to-transparent blur-3xl opacity-60" />
      </div>

      {/* ── SECTION 01 · Hero ─────────────────────────────────────── */}
      <div className="min-h-screen flex flex-col relative z-10">
        {/* Top Header Navigation */}
        <Header
          activeNav={activeNav}
          onOpenSnapshot={() => handleOpenLookbook(0)}
          onOpenCatalog={() => {
            setSelectedProductForCatalog(null);
            setIsCatalogOpen(true);
          }}
          onOpenContact={() => setIsContactOpen(true)}
        />

        {/* Center Main Hero (Furniture Arrangement + Big Headline) */}
        <main id="main-content" className="flex-1 w-full flex items-center justify-center relative z-10 py-2 sm:py-4 lg:py-8">
          <FurnitureHero
            onSelectProduct={handleOpenProduct}
            onOpenCatalog={() => setIsCatalogOpen(true)}
          />
        </main>

        {/* Bottom Row Information & Interactive Elements */}
        <footer 
          id="page-footer"
          className="w-full px-4 sm:px-8 md:px-14 lg:px-20 pb-6 sm:pb-8 pt-2 sm:pt-4 relative z-20"
        >
          <div className="w-full flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
            
            {/* Bottom Left: 150+ Stat and Customer Avatar Stack */}
            <div className="flex justify-center sm:justify-start">
              <CustomerProof onOpenReviews={() => {}} />
            </div>

            {/* Bottom Center: Tagline Poetry */}
            <div className="flex justify-center pb-1">
              <Tagline />
            </div>

            {/* Bottom Right: Explore More Moodboard Floating Card — hidden on small mobile */}
            <div className="hidden sm:flex justify-end">
              <ExploreCard onOpenLookbook={() => handleOpenLookbook(0)} />
            </div>

          </div>
        </footer>
      </div>

      {/* ── SECTION 02 · Brand Intro ─────────────────────────────── */}
      <BrandIntro onOpenLookbook={() => handleOpenLookbook(0)} />

      {/* ── SECTION 03 · Collection Snapshot ─────────────────────── */}
      <CollectionSnapshot />

      {/* ── SECTION 04 · Catalog Section ─────────────────────────── */}
      <CatalogSection onSelectCategory={(category) => handleOpenLookbook(category)} />

      {/* ── SECTION 05 · Why Choose Heaven ───────────────────────── */}
      <WhyChooseHeaven />

      {/* ── SECTION 06 · Milestones Timeline ─────────────────────── */}
      <MilestonesTimeline />

      {/* ── SECTION 07 · Message from Managing Director ──────────── */}
      <TestimonialCard />

      {/* ── SECTION 08 · Customer Reviews Carousel ───────────────── */}
      <TestimonialsSection />

      {/* ── SECTION 09 · CTA ───────────────────────────────────── */}
      <CTASection />

      {/* ── SECTION 10 · Footer ───────────────────────────────── */}
      <FooterSection />

      {/* Modals & Dialog Overlays */}
      <CatalogModal
        isOpen={isCatalogOpen}
        onClose={() => setIsCatalogOpen(false)}
        selectedProductName={selectedProductForCatalog}
        onOpenContact={() => {
          setIsCatalogOpen(false);
          setIsContactOpen(true);
        }}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <LookbookModal
        isOpen={isLookbookOpen}
        onClose={() => setIsLookbookOpen(false)}
        initialSlide={lookbookInitialSlide}
      />

    </div>
  );
}
