export type Category = "catolico" | "protestante" | "comum";

export type Song = {
  slug: string;
  title: string;
  artist: string;
  category: Category;
  tags: string[];
  key: string;
  bpm: number;
  meter: string;
  language: "pt" | "la" | "en";
  chordpro: string;
  notes?: string;
  source?: string;
  createdAt: string;
};

export type SongInput = Omit<Song, "slug" | "createdAt"> & {
  slug?: string;
  createdAt?: string;
};

export type SongListItem = Pick<
  Song,
  "slug" | "title" | "artist" | "category" | "tags" | "key" | "bpm" | "meter"
>;

export type MedleySection = {
  songSlug: string;
  title: string;
  artist: string;
  role: string;
  originalKey: string;
  key: string;
  semitones: number;
  bpm: number;
  seconds: number;
  transition: string;
};

export type Medley = {
  id: string;
  title: string;
  summary: string;
  themeTags: string[];
  sections: MedleySection[];
  script: string[];
  totalSeconds: number;
  mode: "local" | "ia";
  notice?: string;
  createdAt: string;
};

export const CATEGORY_LABELS: Record<Category, string> = {
  catolico: "Católico",
  protestante: "Protestante",
  comum: "Comum às igrejas",
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  catolico: "Missa, liturgia, santos e devoções",
  protestante: "Louvor, adoração e hinário evangélico",
  comum: "Repertório que circula nas duas tradições",
};
