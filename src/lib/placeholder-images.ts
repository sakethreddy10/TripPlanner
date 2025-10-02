import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  subtext?: string;
  imageUrl: string;
  imageHint: string;
  rating?: number;
  discount?: number;
  price?: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
