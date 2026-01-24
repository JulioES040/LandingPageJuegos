export interface Game {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: GameCategory;
  players: {
    min: number;
    max: number;
  };
  playTime: {
    min: number;
    max: number;
  };
  age: number;
  image: string;
  images?: string[];
  isPromoted?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  publisher: string;
  releaseYear: number;
  mechanics: string[];
  tags: string[];
}

export type GameCategory =
  | "strategy"
  | "family"
  | "party"
  | "cooperative"
  | "card"
  | "adventure"
  | "puzzle"
  | "war"
  | "euro"
  | "thematic";

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  url: string;
  type: "brand" | "game";
  description?: string;
  featuredGame?: string;
}

export interface FilterOptions {
  priceRange: {
    min: number;
    max: number;
  };
  rating: number;
  categories: GameCategory[];
  search: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
  total: number;
}
