import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, Info, Check, ShieldCheck, Ruler, Layers } from 'lucide-react';
import { HOTSPOTS_DATA } from '../data/furnitureData';
import { FurnitureHotspot } from '../types';
import heroImg from '../assets/images/regenerated_image_1788293494014.png';

interface FurnitureHeroProps {
  onSelectProduct: (productName: string) => void;
  onOpenCatalog: () => void;
}

export const FurnitureHero: React.FC<FurnitureHeroProps> = ({
  onSelectProduct,
  onOpenCatalog,
}) => {
  const [activeHotspot, setActiveHotspot] = useState<FurnitureHotspot | null>(null);
  const [showHotspots, setShowHotspots] = useState(false);
  const [selectedFabric, setSelectedFabric] = useState('Champagne Gold');

  const fabrics = [
    { name: 'Champagne Gold', color: '#D4AF37', border: '#B8972E' },
    { name: 'Oatmeal Linen', color: '#E3DAC9', border: '#C8BFA8' },
    { name: 'Caramel Leather', color: '#A0522D', border: '#804020' },
    { name: 'Emerald Velvet', color: '#2E5A44', border: '#1E3F2E' },
  ];

  return (
    <div id="furniture-hero-section" className="relative w-full flex-1 flex flex-col lg:flex-row items-center justify-between px-4 sm:px-8 lg:px-20 py-4 sm:py-6 gap-4 lg:gap-0">
      
      {/* LEFT: Main Furniture Showcase & Interactive Visuals */}
      <div className="relative w-full lg:w-[58%] xl:w-[56%] flex items-center justify-center min-h-[320px] md:min-h-[420px] lg:min-h-[460px] select-none">
        
        {/* Floating Visual Container with Parallax & Hover Physics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[650px] xl:max-w-[720px] flex items-center justify-center"
        >
          {/* Main Furniture Set Composition */}
          <div className="relative w-full group">
            <motion.div
              animate={{ 
                y: [0, -6, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full"
            >
              <img
                id="furniture-hero-image"
                src={heroImg}
                alt="Luxury Wooden Furniture Living Suite"
                className="object-contain drop-shadow-[0_20px_35px_rgba(50,30,15,0.14)] w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[620px] h-auto mx-auto"
                style={{ borderRadius: '21px' }}
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Interactive Hotspot Markers */}
            <AnimatePresence>
              {showHotspots &&
                HOTSPOTS_DATA.map((spot) => {
                  const isSelected = activeHotspot?.id === spot.id;
                  return (
                    <motion.div
                      key={spot.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      <button
                        id={`hotspot-btn-${spot.id}`}
                        onClick={() => setActiveHotspot(isSelected ? null : spot)}
                        className="relative group focus:outline-none cursor-pointer"
                        aria-label={`Inspect ${spot.title}`}
                      >
                        {/* Radar Pulse Effect */}
                        <span className="absolute -inset-2 rounded-full bg-neutral-900/20 animate-ping" />
                        
                        {/* Dot Pin */}
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 shadow-md ${
                            isSelected
                              ? 'bg-amber-900 text-white scale-125 ring-4 ring-amber-900/30'
                              : 'bg-neutral-900 text-white hover:scale-115 ring-2 ring-white'
                          }`}
                        >
                          <span className="text-[10px] font-bold">+</span>
                        </div>
                      </button>
                    </motion.div>
                  );
                })}
            </AnimatePresence>

            {/* Selected Hotspot Detail Card Popup */}
            <AnimatePresence>
              {activeHotspot && (
                <motion.div
                  id="hotspot-active-popup"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    left: `${Math.min(Math.max(activeHotspot.x, 20), 75)}%`,
                    top: `${Math.min(activeHotspot.y + 12, 75)}%`,
                  }}
                  className="absolute z-30 -translate-x-1/2 w-[260px] sm:w-[290px] bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-[0_16px_36px_rgba(0,0,0,0.12)] border border-neutral-200/80 text-left"
                >
                  <div className="flex items-start justify-between mb-1.5">
                    <span className="text-[10px] font-bold tracking-wider uppercase text-amber-900 bg-amber-50 px-2 py-0.5 rounded-full">
                      {activeHotspot.category}
                    </span>
                    <span className="text-sm font-extrabold text-neutral-900">
                      {activeHotspot.price}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-neutral-900 leading-tight mb-1">
                    {activeHotspot.title}
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                    {activeHotspot.description}
                  </p>

                  <div className="space-y-1.5 text-[11px] text-neutral-700 bg-neutral-50 p-2 rounded-lg mb-3">
                    <div className="flex items-center space-x-1.5">
                      <Layers className="w-3 h-3 text-neutral-500 shrink-0" />
                      <span className="truncate"><strong>Material:</strong> {activeHotspot.material}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Ruler className="w-3 h-3 text-neutral-500 shrink-0" />
                      <span><strong>Dimensions:</strong> {activeHotspot.dimensions}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        onSelectProduct(activeHotspot.title);
                        setActiveHotspot(null);
                      }}
                      className="flex-1 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg text-center transition-colors"
                    >
                      View in Catalog
                    </button>
                    <button
                      onClick={() => setActiveHotspot(null)}
                      className="px-2.5 py-1.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-medium rounded-lg transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* RIGHT: Big Hero Headline Typography */}
      <div className="w-full lg:w-[42%] xl:w-[44%] lg:mt-0 flex flex-col items-center lg:items-start lg:pl-6 xl:pl-10 select-none px-2 sm:px-6 lg:px-0 pb-6 sm:pb-8 lg:pb-0">
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          {/* Main Headline */}
          <h1
            id="hero-main-headline"
            className="text-neutral-900 text-center lg:text-left m-0 p-0 text-[1.85rem] sm:text-[2.5rem] lg:text-[3.5rem] xl:text-[3.75rem] leading-tight font-normal"
            style={{ fontFamily: "'Faculty Glyphic', sans-serif" }}
          >
            Built Around You, Not the Other Way Around
          </h1>
        </motion.div>
      </div>

    </div>
  );
};
