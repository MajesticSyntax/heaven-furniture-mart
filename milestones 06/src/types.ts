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
