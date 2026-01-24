export type GameCategory =
  | "strategy"
  | "family"
  | "party"
  | "cooperative"
  | "card"
  | "adventure"
  | "puzzle"
  | "euro"
  | "war"
  | "thematic";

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
  inStock: boolean;
  publisher: string;
  releaseYear: number;
  mechanics: string[];
  tags: string[];
  isPromoted?: boolean;
  isFeatured?: boolean;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  url: string;
  type: "brand" | "game";
  description?: string;
}

export interface FilterState {
  search: string;
  priceRange: {
    min: number;
    max: number;
  };
  rating: number;
  categories: GameCategory[];
}
