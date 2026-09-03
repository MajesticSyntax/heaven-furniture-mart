import { FeatureItem, Hotspot, Reviewer } from '../types';

export const FEATURES: FeatureItem[] = [
  {
    id: 'consultation',
    number: 1,
    title: 'Free Design Consultation',
    description: 'Start with a conversation, not a catalog our team maps out your space and needs before any design work begins.',
    iconType: 'pen',
    highlightColor: '#f48a56',
    details: {
      tagline: 'Personalized space mapping tailored to your floorplan & lifestyle.',
      points: [
        '30-minute 1-on-1 session with a senior interior architect',
        '3D photorealistic render of your room before ordering',
        'Custom fabric swatches and wood finish samples delivered to your door'
      ],
      actionLabel: 'Schedule 30-min Consultation'
    }
  },
  {
    id: 'craftsmanship',
    number: 2,
    title: 'Premium Materials & Craftsmanship',
    description: 'Premium wood and materials, shaped by skilled in-house craftsmen nothing outsourced, nothing rushed.',
    iconType: 'cube',
    highlightColor: '#1e293b',
    details: {
      tagline: 'Generations of artisanal woodcraft, hand-turned and hand-tufted.',
      points: [
        'FSC®-certified kiln-dried teak & American walnut frames',
        'High-density 45D memory foam with Belgian linen upholstery',
        '10-year structural integrity guarantee on all joints'
      ],
      actionLabel: 'Explore Material Standards'
    }
  },
  {
    id: 'delivery',
    number: 3,
    title: 'Delivery & Installation Included',
    description: 'From our workshop to your home, fully installed — no separate logistics to arrange.',
    iconType: 'chat',
    highlightColor: '#1e293b',
    details: {
      tagline: 'White-glove room-of-choice placement and debris removal.',
      points: [
        'Scheduled 2-hour appointment window of your choice',
        'Professional assembly, levelling, and felt floor protectors applied',
        'All packaging materials removed and 100% recycled'
      ],
      actionLabel: 'Check Delivery Coverage'
    }
  }
];

export const SOFA_HOTSPOTS: Hotspot[] = [
  {
    id: 'tufting',
    title: 'Hand-Tufted Diamond Back',
    detail: 'Deep diamond button-tufted craftsmanship for ergonomic lumbar comfort and vintage charm.',
    x: 24,
    y: 42
  },
  {
    id: 'cushion',
    title: 'High-Density Ergonomic Cushion',
    detail: 'Layered 45D high-resilience foam core wrapped in soft down feathers.',
    x: 58,
    y: 52
  },
  {
    id: 'fabric',
    title: 'Heritage Velvet Fabric',
    detail: 'Mustard gold velvet with stain-resistant treatment and 80,000 double-rub rating.',
    x: 44,
    y: 35
  },
  {
    id: 'legs',
    title: 'Solid Ash Wood Turned Legs',
    detail: 'Hand-turned solid ash wood feet with non-marking brass floor glides.',
    x: 72,
    y: 65
  }
];

export const HAPPY_HOMEOWNERS: Reviewer[] = [
  {
    id: '1',
    name: 'Eleanor Vance',
    location: 'Brooklyn, NY',
    rating: 5,
    comment: 'The chaise lounge transformed our sunroom into our favorite reading nook. The craftsmanship is breathtaking.',
    furniture: 'Custom Tufted Chaise in Saffron Gold',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: '2',
    name: 'David Chen',
    location: 'San Francisco, CA',
    rating: 5,
    comment: 'Design consultation was super helpful. They brought fabric swatches and adjusted the length to fit my exact alcove.',
    furniture: 'Signature Chaise & Walnut Accent Table',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: '3',
    name: 'Sophia Miller',
    location: 'Austin, TX',
    rating: 5,
    comment: 'Delivery crew was polite, took off their shoes, placed it gently, and took all boxes with them. 10/10 experience!',
    furniture: 'Heaven Lounger in Mustard Velvet',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: '4',
    name: 'Marcus Sterling',
    location: 'Chicago, IL',
    rating: 5,
    comment: 'The wood frame feels indestructible and the velvet color matches the photos 100%. Worth every single penny.',
    furniture: 'Custom Chaise Suite',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  }
];
