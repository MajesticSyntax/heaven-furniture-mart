import { CollectionItem } from '../types';

import goldRococoSofa from '../assets/images/gold_rococo_sofa_1788238336368.jpg';
import ivoryCarvedChairs from '../assets/images/ivory_carved_chairs_1788238348549.jpg';
import tallWoodWardrobe from '../assets/images/tall_wood_wardrobe_1788238362481.jpg';
import navyVanityMirror from '../assets/images/navy_vanity_mirror_1788238375741.jpg';
import beigeSofaSet from '../assets/images/beige_sofa_set_1788238395547.jpg';
import beigeWingbackChairs from '../assets/images/beige_wingback_chairs_1788238409116.jpg';
import blueModernCouch from '../assets/images/blue_modern_couch_1788238425759.jpg';
import modernStudyDesk from '../assets/images/modern_study_desk_1788238443877.jpg';

export const column1Items: CollectionItem[] = [
  {
    id: 'gold-rococo-sofa',
    title: 'Victorian Rococo Chaise Lounge',
    category: 'Royal Living',
    image: goldRococoSofa,
    aspectRatioClass: 'aspect-[4/2.75]',
    column: 1,
    description: 'Gold-gilded French ornate carving with floral tapestry and silk cushions.'
  },
  {
    id: 'navy-vanity-mirror',
    title: 'Luxe Navy Vanity Dresser',
    category: 'Dresser & Vanity',
    image: navyVanityMirror,
    aspectRatioClass: 'aspect-[4/3.7]',
    column: 1,
    description: 'Contemporary geometric navy console with integrated LED halo mirror.'
  },
  {
    id: 'beige-wingback-chairs',
    title: 'Classic Beige Wingback Duo',
    category: 'Accent Seating',
    image: beigeWingbackChairs,
    aspectRatioClass: 'aspect-[4/3.8]',
    column: 1,
    description: 'Linen channel-tufted high back armchairs with fluted wooden pedestal table.'
  }
];

export const column2Items: CollectionItem[] = [
  {
    id: 'ivory-carved-chairs',
    title: 'Signature Ivory Carved Chairs',
    category: 'Lounge Seating',
    image: ivoryCarvedChairs,
    aspectRatioClass: 'aspect-[4/3.7]',
    hasWatermark: true,
    column: 2,
    description: 'Handcrafted ivory wooden armchairs against fluted oak wall paneling.'
  },
  {
    id: 'beige-sofa-set',
    title: 'Palatial Tufted Living Suite',
    category: 'Living Room Suites',
    image: beigeSofaSet,
    aspectRatioClass: 'aspect-[4/2.95]',
    column: 2,
    description: 'High-density tufted upholstery sofa with matching armchairs and centerpiece.'
  },
  {
    id: 'blue-modern-couch',
    title: 'Nordic Sky Velvet Sofa',
    category: 'Contemporary Living',
    image: blueModernCouch,
    aspectRatioClass: 'aspect-[4/3.2]',
    column: 2,
    description: 'Curved silhouette plush velvet sofa on solid hardwood structural base.'
  }
];

export const column3Items: CollectionItem[] = [
  {
    id: 'tall-wood-wardrobe',
    title: 'Heritage Mahogany Wardrobe & Almirah',
    category: 'Storage & Bedroom',
    image: tallWoodWardrobe,
    aspectRatioClass: 'aspect-[4/7.1]',
    column: 3,
    description: 'Full-length mirrored vanity wardrobe with display showcase and solid timber craftsmanship.'
  },
  {
    id: 'modern-study-desk',
    title: 'Acoustic Slat Study & Vanity Suite',
    category: 'Home Office & Study',
    image: modernStudyDesk,
    aspectRatioClass: 'aspect-[4/3.65]',
    hasWatermark: true,
    column: 3,
    description: 'Minimalist integrated study workstation with warm ambient under-shelf illumination.'
  }
];
