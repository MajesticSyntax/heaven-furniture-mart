import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { CollectionItem } from '../types';
import { WatermarkBadge } from './WatermarkBadge';

interface ImageModalProps {
  item: CollectionItem | null;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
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
