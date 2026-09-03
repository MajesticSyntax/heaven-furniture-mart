import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FEATURES } from '../data/heavenData';
import { ChaiseShowcase } from './ChaiseShowcase';
import { TimelineFeatures } from './TimelineFeatures';

export const WhyChooseHeaven: React.FC = () => {
  const [activeFeatureId, setActiveFeatureId] = useState<string>('consultation');

  return (
    <section
      id="why-choose-heaven-section"
      className="relative w-full min-h-screen flex flex-col justify-center items-center py-12 px-4 sm:px-6 md:px-8 lg:px-12 bg-white overflow-hidden selection:bg-orange-500/20"
    >
      {/* Background Subtle Gradient Grid Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center">
        <div className="w-[600px] h-[600px] bg-gradient-to-tr from-emerald-50/40 via-orange-50/20 to-slate-50/30 blur-3xl rounded-full opacity-70" />
      </div>

      {/* Main Container */}
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Header: Why Choose Heaven */}
        <motion.div
          id="section-header"
          initial={{ opacity: 0, y: -24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          <h2
            id="main-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-normal text-[#0f172a] font-['Faculty_Glyphic',sans-serif]"
            style={{ fontFamily: "'Faculty Glyphic', sans-serif" }}
          >
            Why Choose Heaven
          </h2>

          <motion.p
            id="main-subheading"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mt-3 text-base sm:text-lg text-[#64748b] font-normal"
          >
            Three reasons homeowners trust us with their space.
          </motion.p>
        </motion.div>

        {/* 2-Column Content Grid: Left Showcase & Right Timeline */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-14 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Chaise Lounge Showcase (Mint card + floating badge) */}
          <div className="lg:col-span-6 xl:col-span-6 w-full flex justify-center lg:justify-end">
            <ChaiseShowcase
              activeFeatureId={activeFeatureId}
            />
          </div>

          {/* Right Column: 3 Connected Timeline Features */}
          <div className="lg:col-span-6 xl:col-span-6 w-full flex justify-center lg:justify-start lg:pl-4 xl:pl-8">
            <TimelineFeatures
              features={FEATURES}
              activeFeatureId={activeFeatureId}
              onSelectFeature={(id) => setActiveFeatureId(id)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
