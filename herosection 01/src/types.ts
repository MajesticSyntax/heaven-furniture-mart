export interface FurnitureHotspot {
  id: string;
  title: string;
  category: string;
  price: string;
  description: string;
  material: string;
  dimensions: string;
  x: number; // percentage from left
  y: number; // percentage from top
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  product: string;
}

export interface MoodboardSlide {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  images: string[];
}

export interface CatalogProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  dimensions: string;
  woodType: string;
  fabric: string;
  description: string;
  image: string;
  features: string[];
}

export interface FeatureItem {
  id: string;
  number: number;
  title: string;
  description: string;
  iconType: 'pen' | 'cube' | 'chat';
  highlightColor?: string;
  details?: {
    tagline: string;
    points: string[];
    actionLabel: string;
  };
}

export interface Hotspot {
  id: string;
  title: string;
  detail: string;
  x: number; // percentage
  y: number; // percentage
}

export interface Reviewer {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  furniture: string;
  avatar: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  isCurrent?: boolean;
  category?: string;
  extendedDetails?: {
    location?: string;
    keyAchievements?: string[];
    significance?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  roleOrLocation?: string;
  avatar: string;
  avatarType: 'photo' | 'illustration';
  review: string;
  highlighted?: boolean;
}
