export interface CollectionItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspectRatioClass?: string;
  hasWatermark?: boolean;
  column: 1 | 2 | 3;
  description?: string;
}
