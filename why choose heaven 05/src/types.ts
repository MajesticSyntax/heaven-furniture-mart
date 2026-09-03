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
