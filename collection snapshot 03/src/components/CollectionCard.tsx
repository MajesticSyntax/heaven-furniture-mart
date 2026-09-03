import React from 'react';
import { CollectionItem } from '../types';
import { WatermarkBadge } from './WatermarkBadge';

interface CollectionCardProps {
  item: CollectionItem;
  onSelect: (item: CollectionItem) => void;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({ item, onSelect }) => {
  return (
    <div
      id={`collection-card-${item.id}`}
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
    </div>
  );
};
