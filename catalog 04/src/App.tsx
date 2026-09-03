/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import nightstandImg from './assets/images/regenerated_image_1788186331626.png';
import armchairImg from './assets/images/catalog_armchair_1788185420478.jpg';
import sofaImg from './assets/images/regenerated_image_1788186324749.png';
import tableImg from './assets/images/catalog_table_1788185454838.jpg';
import bedImg from './assets/images/regenerated_image_1788186333820.png';
import setImg from './assets/images/regenerated_image_1788186194104.png';
import chairImg from './assets/images/catalog_chair_1788185511109.jpg';

interface CatalogItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  isTall?: boolean;
}

const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'nightstands',
    title: 'NIGHTSTANDS',
    image: nightstandImg,
    alt: 'Wooden three-drawer nightstand with textured pattern',
  },
  {
    id: 'armchairs',
    title: 'ARMCHAIRS',
    image: armchairImg,
    alt: 'Curved wooden shell armchair with cream upholstered cushion',
  },
  {
    id: 'sofas',
    title: 'SOFAS',
    image: sofaImg,
    alt: 'Contemporary cream sofa with accent pillows and low coffee table',
  },
  {
    id: 'chairs',
    title: 'CHAIRS',
    image: chairImg,
    alt: 'Black ergonomic mesh office chair with headrest and caster wheels',
    isTall: true,
  },
  {
    id: 'tables',
    title: 'TABLES',
    image: tableImg,
    alt: 'Round natural wood mid-century coffee table',
  },
  {
    id: 'beds',
    title: 'BEDS',
    image: bedImg,
    alt: 'Tufted upholstered beige bed with pillows and duvet',
  },
  {
    id: 'sets',
    title: 'SETS',
    image: setImg,
    alt: 'Scandinavian furniture set with shelving unit, coffee table and armchair',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4F0E8] text-neutral-900 flex flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-16 py-8 sm:py-12 lg:py-14">
      <div className="max-w-[1380px] w-full mx-auto">
        {/* Header Section */}
        <header className="mb-7 sm:mb-9 lg:mb-10">
          <h1
            id="catalog-title"
            className="text-[2rem] sm:text-[2.25rem] lg:text-[2.6rem] font-normal tracking-[0.06em] text-[#141414] leading-tight"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            CATALOG
          </h1>
          <p
            id="catalog-subtitle"
            className="text-[15px] sm:text-[17px] lg:text-[18.5px] text-[#2b2b2b] font-normal mt-2 tracking-[0.01em]"
          >
            Explore a collection shaped by craft, comfort, and character.
          </p>
        </header>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 auto-rows-fr">
          {/* Card 1: NIGHTSTANDS */}
          <div
            id="card-nightstands"
            className="group relative bg-[#1F1F21] rounded-[24px] sm:rounded-[26px] lg:rounded-[30px] overflow-hidden flex flex-col justify-between items-center p-5 sm:p-6 transition-transform duration-300 hover:scale-[1.015] aspect-square"
          >
            <div className="w-full flex-1 flex items-center justify-center pt-2">
              <img
                src={CATALOG_ITEMS[0].image}
                alt={CATALOG_ITEMS[0].alt}
                referrerPolicy="no-referrer"
                className="max-h-[160px] sm:max-h-[185px] lg:max-h-[195px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h2
              className="text-white text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[0.22em] uppercase text-center pt-3 pb-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {CATALOG_ITEMS[0].title}
            </h2>
          </div>

          {/* Card 2: ARMCHAIRS */}
          <div
            id="card-armchairs"
            className="group relative bg-[#1F1F21] rounded-[24px] sm:rounded-[26px] lg:rounded-[30px] overflow-hidden flex flex-col justify-between items-center p-5 sm:p-6 transition-transform duration-300 hover:scale-[1.015] aspect-square"
          >
            <div className="w-full flex-1 flex items-center justify-center pt-2">
              <img
                src={CATALOG_ITEMS[1].image}
                alt={CATALOG_ITEMS[1].alt}
                referrerPolicy="no-referrer"
                className="max-h-[160px] sm:max-h-[185px] lg:max-h-[195px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h2
              className="text-white text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[0.22em] uppercase text-center pt-3 pb-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {CATALOG_ITEMS[1].title}
            </h2>
          </div>

          {/* Card 3: SOFAS */}
          <div
            id="card-sofas"
            className="group relative bg-[#1F1F21] rounded-[24px] sm:rounded-[26px] lg:rounded-[30px] overflow-hidden flex flex-col justify-between items-center p-5 sm:p-6 transition-transform duration-300 hover:scale-[1.015] aspect-square"
          >
            <div className="w-full flex-1 flex items-center justify-center pt-2">
              <img
                src={CATALOG_ITEMS[2].image}
                alt={CATALOG_ITEMS[2].alt}
                referrerPolicy="no-referrer"
                className="max-h-[155px] sm:max-h-[175px] lg:max-h-[185px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h2
              className="text-white text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[0.22em] uppercase text-center pt-3 pb-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {CATALOG_ITEMS[2].title}
            </h2>
          </div>

          {/* Card 7: CHAIRS (Tall, spans 2 rows on lg) */}
          <div
            id="card-chairs"
            className="group relative bg-[#1F1F21] rounded-[24px] sm:rounded-[26px] lg:rounded-[30px] overflow-hidden flex flex-col justify-between items-center p-5 sm:p-6 lg:row-span-2 lg:col-start-4 lg:row-start-1 transition-transform duration-300 hover:scale-[1.015] min-h-[320px] lg:min-h-0"
          >
            <div className="w-full flex-1 flex items-center justify-center py-4 lg:py-6">
              <img
                src={CATALOG_ITEMS[3].image}
                alt={CATALOG_ITEMS[3].alt}
                referrerPolicy="no-referrer"
                className="max-h-[260px] sm:max-h-[300px] lg:max-h-[440px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h2
              className="text-white text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[0.22em] uppercase text-center pt-3 pb-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {CATALOG_ITEMS[3].title}
            </h2>
          </div>

          {/* Card 4: TABLES */}
          <div
            id="card-tables"
            className="group relative bg-[#1F1F21] rounded-[24px] sm:rounded-[26px] lg:rounded-[30px] overflow-hidden flex flex-col justify-between items-center p-5 sm:p-6 transition-transform duration-300 hover:scale-[1.015] aspect-square"
          >
            <div className="w-full flex-1 flex items-center justify-center pt-2">
              <img
                src={CATALOG_ITEMS[4].image}
                alt={CATALOG_ITEMS[4].alt}
                referrerPolicy="no-referrer"
                className="max-h-[160px] sm:max-h-[185px] lg:max-h-[195px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h2
              className="text-white text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[0.22em] uppercase text-center pt-3 pb-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {CATALOG_ITEMS[4].title}
            </h2>
          </div>

          {/* Card 5: BEDS */}
          <div
            id="card-beds"
            className="group relative bg-[#1F1F21] rounded-[24px] sm:rounded-[26px] lg:rounded-[30px] overflow-hidden flex flex-col justify-between items-center p-5 sm:p-6 transition-transform duration-300 hover:scale-[1.015] aspect-square"
          >
            <div className="w-full flex-1 flex items-center justify-center pt-2">
              <img
                src={CATALOG_ITEMS[5].image}
                alt={CATALOG_ITEMS[5].alt}
                referrerPolicy="no-referrer"
                className="max-h-[160px] sm:max-h-[185px] lg:max-h-[195px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h2
              className="text-white text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[0.22em] uppercase text-center pt-3 pb-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {CATALOG_ITEMS[5].title}
            </h2>
          </div>

          {/* Card 6: SETS */}
          <div
            id="card-sets"
            className="group relative bg-[#1F1F21] rounded-[24px] sm:rounded-[26px] lg:rounded-[30px] overflow-hidden flex flex-col justify-between items-center p-5 sm:p-6 transition-transform duration-300 hover:scale-[1.015] aspect-square"
          >
            <div className="w-full flex-1 flex items-center justify-center pt-2">
              <img
                src={CATALOG_ITEMS[6].image}
                alt={CATALOG_ITEMS[6].alt}
                referrerPolicy="no-referrer"
                className="max-h-[155px] sm:max-h-[175px] lg:max-h-[185px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h2
              className="text-white text-[15px] sm:text-[16px] lg:text-[17px] font-normal tracking-[0.22em] uppercase text-center pt-3 pb-1"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {CATALOG_ITEMS[6].title}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

