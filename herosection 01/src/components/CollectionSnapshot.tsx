import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface CollectionItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspectRatioClass?: string;
  hasWatermark?: boolean;
  column: 1 | 2 | 3;
  description?: string;
}

// ─── Local image paths (copied into project assets) ──────────────────────────
const goldRococoSofa      = '/src/assets/images/gold_rococo_sofa_1788238336368.jpg';
const ivoryCarvedChairs   = '/src/assets/images/ivory_carved_chairs_1788238348549.jpg';
const tallWoodWardrobe    = '/src/assets/images/tall_wood_wardrobe_1788238362481.jpg';
const navyVanityMirror    = '/src/assets/images/navy_vanity_mirror_1788238375741.jpg';
const beigeSofaSet        = '/src/assets/images/beige_sofa_set_1788238395547.jpg';
const beigeWingbackChairs = '/src/assets/images/beige_wingback_chairs_1788238409116.jpg';
const blueModernCouch     = '/src/assets/images/blue_modern_couch_1788238425759.jpg';
const modernStudyDesk     = '/src/assets/images/modern_study_desk_1788238443877.jpg';

// ─── Data ─────────────────────────────────────────────────────────────────────
const column1Items: CollectionItem[] = [
  {
    id: 'gold-rococo-sofa',
    title: 'Victorian Rococo Chaise Lounge',
    category: 'Royal Living',
    image: goldRococoSofa,
    aspectRatioClass: 'aspect-[4/2.75]',
    column: 1,
    description: 'Gold-gilded French ornate carving with floral tapestry and silk cushions.',
  },
  {
    id: 'navy-vanity-mirror',
    title: 'Luxe Navy Vanity Dresser',
    category: 'Dresser & Vanity',
    image: navyVanityMirror,
    aspectRatioClass: 'aspect-[4/3.7]',
    column: 1,
    description: 'Contemporary geometric navy console with integrated LED halo mirror.',
  },
  {
    id: 'beige-wingback-chairs',
    title: 'Classic Beige Wingback Duo',
    category: 'Accent Seating',
    image: beigeWingbackChairs,
    aspectRatioClass: 'aspect-[4/3.8]',
    column: 1,
    description: 'Linen channel-tufted high back armchairs with fluted wooden pedestal table.',
  },
];

const column2Items: CollectionItem[] = [
  {
    id: 'ivory-carved-chairs',
    title: 'Signature Ivory Carved Chairs',
    category: 'Lounge Seating',
    image: ivoryCarvedChairs,
    aspectRatioClass: 'aspect-[4/3.7]',
    hasWatermark: true,
    column: 2,
    description: 'Handcrafted ivory wooden armchairs against fluted oak wall paneling.',
  },
  {
    id: 'beige-sofa-set',
    title: 'Palatial Tufted Living Suite',
    category: 'Living Room Suites',
    image: beigeSofaSet,
    aspectRatioClass: 'aspect-[4/2.95]',
    column: 2,
    description: 'High-density tufted upholstery sofa with matching armchairs and centerpiece.',
  },
  {
    id: 'blue-modern-couch',
    title: 'Nordic Sky Velvet Sofa',
    category: 'Contemporary Living',
    image: blueModernCouch,
    aspectRatioClass: 'aspect-[4/3.2]',
    column: 2,
    description: 'Curved silhouette plush velvet sofa on solid hardwood structural base.',
  },
];

const column3Items: CollectionItem[] = [
  {
    id: 'tall-wood-wardrobe',
    title: 'Heritage Mahogany Wardrobe & Almirah',
    category: 'Storage & Bedroom',
    image: tallWoodWardrobe,
    aspectRatioClass: 'aspect-[4/7.1]',
    column: 3,
    description: 'Full-length mirrored vanity wardrobe with display showcase and solid timber craftsmanship.',
  },
  {
    id: 'modern-study-desk',
    title: 'Acoustic Slat Study & Vanity Suite',
    category: 'Home Office & Study',
    image: modernStudyDesk,
    aspectRatioClass: 'aspect-[4/3.65]',
    hasWatermark: true,
    column: 3,
    description: 'Minimalist integrated study workstation with warm ambient under-shelf illumination.',
  },
];

// ─── WatermarkBadge ───────────────────────────────────────────────────────────
const WatermarkBadge: React.FC = () => (
  <div
    id="brand-watermark-badge"
    className="absolute bottom-3 left-3.5 sm:bottom-4 sm:left-4 z-10 flex flex-col items-start select-none pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
  >
    <div className="flex items-center tracking-[0.2em] font-bold text-[11px] sm:text-[12px] text-white leading-none uppercase drop-shadow-sm font-sans">
      <span>HE</span>
      <span className="relative inline-flex items-center justify-center mx-[1px]">
        <span>A</span>
        <span className="absolute -top-[3px] text-[7px] text-amber-300 select-none">✦</span>
      </span>
      <span>VEN</span>
    </div>
    <span className="text-[7.5px] sm:text-[8.5px] tracking-[0.24em] font-medium text-white/95 uppercase leading-tight mt-0.5">
      FURNITURE MART
    </span>
  </div>
);

// ─── CollectionCard ───────────────────────────────────────────────────────────
interface CardProps {
  item: CollectionItem;
  onSelect: (item: CollectionItem) => void;
  delay?: number;
  isInView: boolean;
}
const CollectionCard: React.FC<CardProps> = ({ item, onSelect, delay = 0, isInView }) => (
  <motion.div
    id={`collection-card-${item.id}`}
    initial={{ opacity: 0, y: 24 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    onClick={() => onSelect(item)}
    className={`group relative w-full overflow-hidden rounded-[22px] sm:rounded-[26px] md:rounded-[28px] bg-[#EBE4D8] shadow-[0_2px_14px_rgba(0,0,0,0.05)] cursor-pointer select-none transition-transform duration-200 hover:scale-[1.01] ${item.aspectRatioClass || 'aspect-square'}`}
  >
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-full object-cover block"
      loading="eager"
      referrerPolicy="no-referrer"
    />
    {item.hasWatermark && <WatermarkBadge />}
  </motion.div>
);

// ─── ImageModal ───────────────────────────────────────────────────────────────
interface ModalProps {
  item: CollectionItem | null;
  onClose: () => void;
}
const ImageModal: React.FC<ModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      id="collection-image-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        id="collection-image-modal-container"
        className="relative max-w-4xl max-h-[90vh] w-full bg-[#181614] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="modal-close-button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full overflow-hidden flex-1 min-h-0 bg-neutral-900 flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-auto max-h-[75vh] object-contain select-none"
            referrerPolicy="no-referrer"
          />
          {item.hasWatermark && <WatermarkBadge />}
        </div>

        <div className="p-4 sm:p-6 bg-[#1F1C18] text-white border-t border-white/10 flex items-center justify-between">
          <h3 id="modal-item-title" className="text-lg sm:text-xl font-medium tracking-tight text-white">
            Crafted for Luxury Living
          </h3>
        </div>
      </div>
    </div>
  );
};

// ─── Main Section ─────────────────────────────────────────────────────────────
export const CollectionSnapshot: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView   = useInView(sectionRef, { once: true, margin: '-60px' });

  return (
    <section
      id="collections-snapshot-app"
      ref={sectionRef}
      className="w-full bg-[#F6F1E9] flex flex-col items-center px-4 sm:px-6 md:px-8 lg:px-12 pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 md:pb-24"
    >
      {/* Header */}
      <motion.header
        id="collections-header"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-2xl mx-auto mb-8 sm:mb-11 md:mb-14"
      >
        <h2
          id="collections-title"
          className="text-3xl sm:text-4xl md:text-[46px] lg:text-[50px] font-normal tracking-[-0.025em] text-[#171412] leading-tight"
        >
          Collections Snapshot
        </h2>
        <p
          id="collections-subtitle"
          className="text-sm sm:text-base md:text-[16.5px] text-[#4F4B45] font-normal tracking-[-0.01em] mt-2.5 sm:mt-3"
        >
          Explore a selection of our signature collections.
        </p>
      </motion.header>

      {/* 3-Column Mosaic Grid */}
      <div
        id="collections-mosaic-grid"
        className="w-full max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 items-start"
      >
        {/* Column 1 */}
        <div id="column-left" className="flex flex-col gap-4 sm:gap-5 md:gap-6 w-full">
          {column1Items.map((item, i) => (
            <CollectionCard key={item.id} item={item} onSelect={setSelectedItem} delay={0.1 + i * 0.08} isInView={isInView} />
          ))}
        </div>

        {/* Column 2 */}
        <div id="column-center" className="flex flex-col gap-4 sm:gap-5 md:gap-6 w-full">
          {column2Items.map((item, i) => (
            <CollectionCard key={item.id} item={item} onSelect={setSelectedItem} delay={0.2 + i * 0.08} isInView={isInView} />
          ))}
        </div>

        {/* Column 3 */}
        <div id="column-right" className="hidden md:flex flex-col gap-4 sm:gap-5 md:gap-6 w-full">
          {column3Items.map((item, i) => (
            <CollectionCard key={item.id} item={item} onSelect={setSelectedItem} delay={0.3 + i * 0.08} isInView={isInView} />
          ))}
        </div>
      </div>

      {/* Footer Explore More CTA */}
      <motion.footer
        id="collections-footer"
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className="mt-12 sm:mt-16 text-center flex flex-col items-center gap-3"
      >
        <a
          id="explore-more-footer-link"
          href="https://www.facebook.com/HeavenFurnitureMart"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-500 ease-out border border-[#8C7A6B]/30 hover:border-[#8C7A6B] bg-[#EFE9DF]/80 hover:bg-[#FAF7F2] text-[#2C2723] hover:text-[#000] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(140,122,107,0.15)] active:scale-[0.98] overflow-hidden"
        >
          {/* shimmer sweep */}
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
          <span className="relative font-medium tracking-wide transition-transform duration-300 ease-out group-hover:translate-x-0.5">
            Explore More
          </span>
          <ArrowRight className="w-4 h-4 text-[#7A6B5D] group-hover:text-[#1F1C18] transition-all duration-300 ease-out transform group-hover:translate-x-1.5" />
        </a>
      </motion.footer>

      {/* Image Preview Modal */}
      <ImageModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
};
