export type Hotel = {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
  };
};
