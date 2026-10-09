export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  price: number;
  rating?: ProductRating;
}

export type SortOrder = "default" | "asc" | "desc";
