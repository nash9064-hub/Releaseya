export type Platform =
  | "PC"
  | "PS5"
  | "PS4"
  | "Xbox Series X|S"
  | "Xbox One"
  | "Nintendo Switch"
  | "Nintendo Switch 2"
  | "Mobile";

export type Genre =
  | "Action"
  | "RPG"
  | "Shooter"
  | "Adventure"
  | "Strategy"
  | "Sports"
  | "Horror"
  | "Racing"
  | "Simulation"
  | "Puzzle"
  | "Fighting"
  | "Platformer"
  | "Open World"
  | "Indie"
  | "MMO"
  | "Souls-like"
  | "Survival"
  | "Co-op"
  | "Stealth"
  | "Metroidvania";

export type ReleaseStatus = "released" | "upcoming" | "tbd";

export type LeakCredibility = "confirmed" | "credible" | "rumor";

export type RatingSource = "Steam" | "Google" | "Metacritic" | "OpenCritic";

export interface LeakEntry {
  date: string;
  source: string;
  content: string;
  credibility: LeakCredibility;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface Quote {
  author: string;
  role: string;
  text: string;
}

export interface OfficialLinks {
  website?: string;
  steam?: string;
  playstation?: string;
  xbox?: string;
  nintendo?: string;
  twitter?: string;
  youtube?: string;
}

export interface Game {
  id: string;
  slug: string;
  title: string;
  originalTitle?: string;
  description: string;
  longDescription?: string;
  developer: string;
  publisher: string;
  platforms: Platform[];
  genres: Genre[];
  releaseDate: string; // ISO "YYYY-MM-DD" or "Q1 2026" / "2027" for TBD
  releaseStatus: ReleaseStatus;
  coverImage: string;
  bannerImage?: string;
  screenshots?: string[];
  trailerUrl?: string;
  trailerUrls?: string[];
  // Rating (released games only)
  rating?: number; // 1-5 scale with half-star precision
  ratingSource?: RatingSource;
  ratingCount?: number;
  metacriticScore?: number;
  // Hype (upcoming games)
  hypeScore?: number; // 1-100
  anticipatedRank?: number;
  // Rich content
  confirmedFeatures?: string[];
  leaks?: LeakEntry[];
  faq?: FaqEntry[];
  quotes?: Quote[];
  officialLinks?: OfficialLinks;
  // Metadata
  engine?: string;
  modes?: string[];
  ageRating?: string;
  tags?: string[];
  rawgSlug?: string;
  lastUpdated?: string;
}
