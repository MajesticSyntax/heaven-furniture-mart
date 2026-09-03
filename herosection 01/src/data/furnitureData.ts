import { FurnitureHotspot, ReviewItem, MoodboardSlide, CatalogProduct } from '../types';

import sofa1 from '../assets/images/495648208_1285606330237530_3350905066840032091_n.jpg';
import sofa2 from '../assets/images/496935338_1289388033192693_548382114468686643_n.jpg';
import sofa3 from '../assets/images/497800555_1289388029859360_1969623856561336004_n.jpg';
import sofa4 from '../assets/images/497875087_1290514139746749_440313404435449804_n.jpg';
import sofa5 from '../assets/images/616671266_1518889716909189_8963410869246835221_n.jpg';
import sofa6 from '../assets/images/616832766_1518889686909192_1217977169722905876_n.jpg';
import sofa7 from '../assets/images/627502321_1531394075658753_8242442025463263980_n.jpg';
import sofa8 from '../assets/images/629727059_1536163848515109_459938590676472708_n.jpg';

import table1 from '../assets/images/495872163_1285535163577980_4431308998043149418_n.jpg';
import table2 from '../assets/images/496818398_1285405260257637_2196298059087393673_n.jpg';
import table3 from '../assets/images/501005990_1302226181908878_8025499976124785547_n.jpg';
import table4 from '../assets/images/617857010_1518889753575852_5347154341331807000_n.jpg';
import table5 from '../assets/images/619214348_1521400643324763_6864259885572379718_n.jpg';
import table6 from '../assets/images/619299166_1518889763575851_1631760281036652669_n.jpg';
import table7 from '../assets/images/632001234_1537146381750189_2870029270847023173_n.jpg';

import bed1 from '../assets/images/487171450_1241309371333893_1676895647074399691_n.jpg';
import bed2 from '../assets/images/489023407_1253429953455168_9205600825055356241_n.jpg';
import bed3 from '../assets/images/489911297_1256435993154564_5554048396309063675_n.jpg';
import bed4 from '../assets/images/496938467_1289388326525997_9198490806618074613_n.jpg';
import bed5 from '../assets/images/497018041_1288719106592919_8794456566033685393_n.jpg';
import bed6 from '../assets/images/498158806_1291260873005409_1550412438002136855_n.jpg';

import ns1 from '../assets/images/513065882_1328936862571143_6341625458514331986_n.jpg';
import ns2 from '../assets/images/532511249_1372615104869985_1375843460662578621_n.jpg';
import ns3 from '../assets/images/595618726_1479273464204148_5291355084675239529_n.jpg';
import ns4 from '../assets/images/649263091_1563373149127512_1007082963303441319_n.jpg';

import ac1 from '../assets/images/497761908_1289274406537389_816625625451827219_n.jpg';
import ac2 from '../assets/images/617975832_1518889546909206_8894490353968158499_n.jpg';
import ac3 from '../assets/images/618727717_1518889916909169_5623006297825388214_n.jpg';
import ac4 from '../assets/images/630419727_1535307258600768_7891563338356434443_n.jpg';
import ac5 from '../assets/images/636980972_1543176821147145_1635413925540387136_n.jpg';
import ac6 from '../assets/images/637080232_1543176857813808_7850783013431005839_n.jpg';
import ac7 from '../assets/images/649896568_1565230985608395_9022020628590887292_n.jpg';

import set1 from '../assets/images/495528793_1285404193591077_4066077210241346365_n.jpg';
import set2 from '../assets/images/495661547_1285526726912157_1180918577517477195_n.jpg';
import set3 from '../assets/images/496938521_1289388026526027_5803831500181912231_n.jpg';
import set4 from '../assets/images/497516037_1289388019859361_5911880247076960864_n.jpg';
import set5 from '../assets/images/498026939_1290514503080046_2692814194212131690_n.jpg';
import set6 from '../assets/images/510319265_1328935192571310_6649435164701378991_n.jpg';
import set7 from '../assets/images/513978595_1328935195904643_126702876493505019_n.jpg';
import set8 from '../assets/images/616477672_1518889466909214_200799634583521477_n.jpg';

import ch1 from '../assets/images/736601104_1672336861564473_7570338895148197172_n.jpg';
import ch2 from '../assets/images/736989787_1672336724897820_6637246498013831067_n.jpg';
import ch3 from '../assets/images/Gemini_Generated_Image_5jqweq5jqweq5jqw.jpg';

export const MOODBOARD_SLIDES: MoodboardSlide[] = [
  {
    id: 0,
    title: 'Sofas',
    subtitle: 'Handcrafted & Bespoke',
    tag: 'Classic Modern',
    images: [sofa1, sofa2, sofa3, sofa4, sofa5, sofa6, sofa7, sofa8],
  },
  {
    id: 1,
    title: 'Tables',
    subtitle: 'Terracotta & Linen',
    tag: 'Mediterranean Minimal',
    images: [table1, table2, table3, table4, table5, table6, table7],
  },
  {
    id: 2,
    title: 'Beds',
    subtitle: 'Ash, Oat & Glass',
    tag: 'Scandi Craft',
    images: [bed1, bed2, bed3, bed4, bed5, bed6],
  },
  {
    id: 3,
    title: 'Nightstands',
    subtitle: 'Warm Wood & Craft',
    tag: 'Bedroom Essentials',
    images: [ns1, ns2, ns3, ns4],
  },
  {
    id: 4,
    title: 'Armchairs',
    subtitle: 'Elegant & Refined',
    tag: 'Lounge Seating',
    images: [ac1, ac2, ac3, ac4, ac5, ac6, ac7],
  },
  {
    id: 5,
    title: 'Sets',
    subtitle: 'Complete Living Suites',
    tag: 'Curated Collections',
    images: [set1, set2, set3, set4, set5, set6, set7, set8],
  },
  {
    id: 6,
    title: 'Chairs',
    subtitle: 'Form Meets Function',
    tag: 'Seating Solutions',
    images: [ch1, ch2, ch3],
  },
];


export const HOTSPOTS_DATA: FurnitureHotspot[] = [
  {
    id: 'sofa',
    title: 'The Royal Heritage 3-Seater Sofa',
    category: 'Seating',
    price: '$1,850',
    description: 'Masterfully carved solid Burmese teak with high-resilience foam and woven golden jacquard linen.',
    material: 'Burmese Teak & French Damask Fabric',
    dimensions: '88"W × 36"D × 38"H',
    x: 48,
    y: 36,
  },
  {
    id: 'table',
    title: 'Geometric Lattice Coffee Table',
    category: 'Tables',
    price: '$640',
    description: 'Precision fretwork carving with tempered ultra-clear glass top and lower display tier.',
    material: 'Seasoned Dark Walnut & 10mm Tempered Glass',
    dimensions: '48"W × 24"D × 18"H',
    x: 52,
    y: 48,
  },
  {
    id: 'armchair-right',
    title: 'Crown Crest Lounge Armchair',
    category: 'Seating',
    price: '$590',
    description: 'Ergonomic lumbar-curved back with padded armrests and matching ornamental crest.',
    material: 'Solid Walnut & Oatmeal Jacquard',
    dimensions: '32"W × 34"D × 40"H',
    x: 73,
    y: 42,
  },
  {
    id: 'armchair-left',
    title: 'Artisan Accent Twin Armchairs',
    category: 'Seating',
    price: '$1,120 (Pair)',
    description: 'Twin companion armchairs featuring handcrafted fluted legs and durable double-welt piping.',
    material: 'Solid Walnut & Heavy Cotton-Linen',
    dimensions: '30"W × 32"D × 38"H each',
    x: 25,
    y: 50,
  },
  {
    id: 'rug',
    title: 'Hand-Tufted Berber Flatweave Rug',
    category: 'Textiles',
    price: '$420',
    description: 'Naturally dyed organic New Zealand wool with hand-knotted fringe edges and dirt-resistant weave.',
    material: '100% Organic Wool & Jute Base',
    dimensions: '8\' × 10\'',
    x: 44,
    y: 57,
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Elena Rostova',
    role: 'Interior Architect, Milan Studio',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    date: 'August 24, 2026',
    comment: 'The woodwork finish on the Heritage Sofa exceeded every expectation. The joinery is invisible and the golden cushions have a sublime tactile feel.',
    product: 'Royal Heritage 3-Seater Sofa',
  },
  {
    id: 'rev-2',
    name: 'Marcus Vance',
    role: 'Homeowner, San Francisco',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    date: 'August 18, 2026',
    comment: 'HEAVEN made custom delivery so straightforward. Sitting on this set every evening brings an undeniable warmth to our living room.',
    product: 'Complete Living Suite (5 Pieces)',
  },
  {
    id: 'rev-3',
    name: 'Sophia Chen',
    role: 'Design Director',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    date: 'August 12, 2026',
    comment: 'Exceptional craftsmanship at a price point that genuinely makes bespoke luxury accessible. The coffee table fretwork is a genuine work of art.',
    product: 'Geometric Lattice Coffee Table',
  },
  {
    id: 'rev-4',
    name: 'Julian Montgomery',
    role: 'Art Collector',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    date: 'July 29, 2026',
    comment: 'Timeless curves. It blends mid-century proportion with classical timber richness seamlessly. 10/10 purchase.',
    product: 'Crown Crest Lounge Armchair',
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'cat-1',
    name: 'The Royal Heritage 3-Seater Sofa',
    category: 'Sofas & Couches',
    price: 1850,
    rating: 4.9,
    reviewsCount: 68,
    dimensions: '88"W × 36"D × 38"H',
    woodType: 'Burmese Solid Teak',
    fabric: 'French Damask / Linen blend',
    description: 'A monument of timeless living room dignity. Featuring hand-carved acanthus crest rail, serpentine apron, and pocket-coil cushioning.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80',
    features: ['Solid wood tenon joinery', 'Stain-resistant nano coating', 'Gold accent brocade pillows included', 'Lifetime frame warranty'],
  },
  {
    id: 'cat-2',
    name: 'Crown Crest Lounge Armchair',
    category: 'Armchairs',
    price: 590,
    rating: 4.8,
    reviewsCount: 42,
    dimensions: '32"W × 34"D × 40"H',
    woodType: 'Kiln-Dried Walnut',
    fabric: 'Oatmeal Weave Jacquard',
    description: 'Engineered for ergonomic bliss with high arched backrest and gentle curved mahogany-toned armrests.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80',
    features: ['Reinforced solid hardwood core', 'Dense multi-layer foam', 'Non-scratch brass foot glides'],
  },
  {
    id: 'cat-3',
    name: 'Geometric Lattice Coffee Table',
    category: 'Coffee Tables',
    price: 640,
    rating: 5.0,
    reviewsCount: 37,
    dimensions: '48"W × 24"D × 18"H',
    woodType: 'Solid Walnut & Glass',
    fabric: 'N/A',
    description: 'Mesmerizing Moroccan & neoclassical inspired open fretwork base capped with shatter-resistant bevelled crystal glass.',
    image: 'https://images.unsplash.com/photo-1533779283484-8da4940aa3c8?w=600&auto=format&fit=crop&q=80',
    features: ['10mm tempered safety glass', 'Hand-filed lattice geometry', 'Two-tier storage shelf'],
  },
  {
    id: 'cat-4',
    name: 'Complete Sovereign 5-Piece Living Suite',
    category: 'Sets & Suites',
    price: 3890,
    rating: 5.0,
    reviewsCount: 94,
    dimensions: 'Full Room Setup (approx. 14\' × 12\')',
    woodType: 'Burmese Teak & Walnut Accents',
    fabric: 'Customizable Jacquard / Velvet',
    description: 'The signature ensemble as seen in our hero showcase. Includes the 3-Seater Sofa, 3 Companion Armchairs, Lattice Coffee Table, and Wool Berber Rug.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80',
    features: ['Full room harmony guarantee', 'White-glove assembly included', 'Complimentary fabric protection kit'],
  },
];
