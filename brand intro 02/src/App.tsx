/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import chairFeatured from './assets/images/regenerated_image_1788264306117.png';
import chairTopPerspective from './assets/images/regenerated_image_1788264307919.png';
import chairBottomPerspective from './assets/images/regenerated_image_1788264309612.png';

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string>(chairFeatured);

  return (
    <div
      id="main-container"
      className="min-h-screen w-full bg-[#F3EFE6] flex items-center justify-center p-6 md:p-12 lg:p-16 select-none font-sans"
    >
      <div
        id="content-wrapper"
        className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* Left Section: Featured Large Chair */}
        <div
          id="featured-chair-section"
          className="md:col-span-4 flex items-center justify-center lg:justify-start"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] aspect-square flex items-center justify-center opacity-100">
            <img
              id="main-chair-image"
              src={selectedImage}
              alt="Charcoal Corner Chair - Active View"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain opacity-100 drop-shadow-sm pointer-events-none transition-opacity duration-200"
            />
          </div>
        </div>

        {/* Center Section: Title and Description */}
        <div
          id="product-info-section"
          className="md:col-span-5 flex flex-col justify-center px-2 sm:px-4 lg:px-8 text-left"
        >
          <h1
            id="product-title"
            className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F1E2E] tracking-tight mb-6 leading-tight"
          >
            Charcoal Corner Chair
          </h1>
          <p
            id="product-description"
            className="text-base sm:text-[17px] text-[#2D3748] leading-[1.75] max-w-lg font-normal mb-8"
          >
            Elegant and refined this charcoal-white customized corner chair
            brings an air of sophistication to any home, room, office, or
            studio. Visit our showroom to design your own.
          </p>
          <div>
            <button
              type="button"
              id="see-more-collection-btn"
              className="inline-flex items-center gap-3 px-8 py-3.5 text-sm font-medium tracking-wide text-[#F3EFE6] bg-[#0F1E2E] hover:bg-[#1B2D40] rounded-full shadow-md shadow-[#0F1E2E]/15 hover:shadow-xl hover:shadow-[#0F1E2E]/20 active:scale-[0.98] transition-all duration-200 cursor-pointer group"
            >
              <span>See More Collection</span>
              <ArrowRight className="w-4 h-4 text-[#F3EFE6]/80 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Right Section: Alternate Angle Views */}
        <div
          id="chair-perspectives-section"
          className="md:col-span-3 flex flex-row md:flex-col items-center justify-center md:justify-between gap-8 md:gap-16 lg:gap-20"
        >
          {/* Top Right: Front Perspective */}
          <button
            type="button"
            id="top-perspective-card"
            onClick={() => setSelectedImage(chairTopPerspective)}
            aria-label="Select front perspective view"
            className={`w-36 sm:w-44 lg:w-48 aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-150 p-2 focus:outline-none opacity-100 ${
              selectedImage === chairTopPerspective
                ? 'ring-2 ring-[#0F1E2E]/40 bg-black/5'
                : 'hover:bg-black/5'
            }`}
          >
            <img
              id="thumbnail-front-image"
              src={chairTopPerspective}
              alt="Charcoal Corner Chair - Straight Perspective"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain opacity-100 pointer-events-none"
            />
          </button>

          {/* Bottom Right: Angled Perspective */}
          <button
            type="button"
            id="bottom-perspective-card"
            onClick={() => setSelectedImage(chairBottomPerspective)}
            aria-label="Select angled perspective view"
            className={`w-36 sm:w-44 lg:w-48 aspect-square flex items-center justify-center cursor-pointer rounded-lg transition-all duration-150 p-2 focus:outline-none opacity-100 ${
              selectedImage === chairBottomPerspective
                ? 'ring-2 ring-[#0F1E2E]/40 bg-black/5'
                : 'hover:bg-black/5'
            }`}
          >
            <img
              id="thumbnail-angle-image"
              src={chairBottomPerspective}
              alt="Charcoal Corner Chair - Angled Perspective"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain opacity-100 pointer-events-none"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

