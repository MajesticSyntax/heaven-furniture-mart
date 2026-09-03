import React, { useState } from 'react';
import { CollectionItem } from './types';
import { column1Items, column2Items, column3Items } from './data/collections';
import { CollectionCard } from './components/CollectionCard';
import { ImageModal } from './components/ImageModal';
import { ExploreMoreLink } from './components/ExploreMoreLink';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  return (
    <main 
      id="collections-snapshot-app"
      className="min-h-screen w-full bg-[#F6F1E9] flex flex-col items-center px-4 sm:px-6 md:px-8 lg:px-12 pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 md:pb-24"
    >
      {/* Header section matching exact typography and spacing */}
      <header id="collections-header" className="text-center max-w-2xl mx-auto mb-8 sm:mb-11 md:mb-14">
        <h1 
          id="collections-title"
          className="text-3xl sm:text-4xl md:text-[46px] lg:text-[50px] font-normal tracking-[-0.025em] text-[#171412] leading-tight"
        >
          Collections Snapshot
        </h1>
        <p 
          id="collections-subtitle"
          className="text-sm sm:text-base md:text-[16.5px] text-[#4F4B45] font-normal tracking-[-0.01em] mt-2.5 sm:mt-3"
        >
          Explore a selection of our signature collections.
        </p>
      </header>

      {/* 3-Column Showcase Grid */}
      <div 
        id="collections-mosaic-grid"
        className="w-full max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 items-start"
      >
        {/* Column 1: Left */}
        <div id="column-left" className="flex flex-col gap-4 sm:gap-5 md:gap-6 w-full">
          {column1Items.map((item) => (
            <CollectionCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
            />
          ))}
        </div>

        {/* Column 2: Center */}
        <div id="column-center" className="flex flex-col gap-4 sm:gap-5 md:gap-6 w-full">
          {column2Items.map((item) => (
            <CollectionCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
            />
          ))}
        </div>

        {/* Column 3: Right */}
        <div id="column-right" className="flex flex-col gap-4 sm:gap-5 md:gap-6 w-full">
          {column3Items.map((item) => (
            <CollectionCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      </div>

      {/* Footer Explore More CTA */}
      <footer id="collections-footer" className="mt-12 sm:mt-16 text-center flex flex-col items-center gap-3">
        <ExploreMoreLink variant="footer" />
      </footer>

      {/* Image Preview Modal */}
      <ImageModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </main>
  );
}
