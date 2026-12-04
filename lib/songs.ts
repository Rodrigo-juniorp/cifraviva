import fs from "node:fs";
import path from "node:path";
import type { Category, Song, SongInput } from "./types";
import { slugify } from "./music";
import { extractLyrics } from "./chordpro";

const DATA_DIR = path.join(process.cwd(), "data");
const SONGS_FILE = path.join(DATA_DIR, "songs.json");

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function readAll(): Song[] {
  try {
    const raw = fs.readFileSync(SONGS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Song[];
  } catch {
    return [];
  }
}

function writeAll(songs: Song[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${SONGS_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(songs, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, SONGS_FILE);
}

export function getAllSongs(): Song[] {
  return readAll();
}

export function getSongBySlug(slug: string): Song | undefined {
  return readAll().find((song) => song.slug === slug);
}

export function songExists(slug: string): boolean {
  return readAll().some((song) => song.slug === slug);
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const song of readAll()) {
    for (const tag of song.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function searchSongs(options?: {
  q?: string;
  category?: Category | "todas";
  tag?: string;
}): Song[] {
  let songs = readAll();
  const q = (options?.q ?? "").trim();

  if (q) {
    const terms = normalize(q).split(/\s+/).filter(Boolean);
    songs = songs.filter((song) => {
      const haystack = normalize(
        [song.title, song.artist, song.tags.join(" "), extractLyrics(song.chordpro)].join(" "),
      );
      const inMeta = normalize([song.title, song.artist, song.tags.join(" ")].join(" "));
      // Título/autor/tags valem mais: exigimos que ao menos um termo esteja neles,
      // e todos os termos estejam em algum lugar do conteúdo.
      return terms.every((term) => haystack.includes(term)) && terms.some((term) => inMeta.includes(term));
    });
  }

  if (options?.category && options.category !== "todas") {
    songs = songs.filter((song) => song.category === options.category);
  }

  if (options?.tag) {
    songs = songs.filter((song) => song.tags.includes(options.tag as string));
  }

  return songs;
}

export function addSong(input: SongInput): { ok: true; song: Song } | { ok: false; error: string } {
  const title = input.title?.trim();
  const chordpro = input.chordpro?.trim();

  if (!title || title.length < 2) {
    return { ok: false, error: "Informe o título da música." };
  }
  if (!chordpro || chordpro.length < 10) {
    return { ok: false, error: "Cole a cifra ou a letra com acordes entre colchetes, como [G]." };
  }

  const baseSlug = slugify(input.slug || title) || `musica-${Date.now()}`;
  const existing = readAll();
  let slug = baseSlug;
  let counter = 2;
  while (existing.some((song) => song.slug === slug)) {
    slug = `${baseSlug}-${counter++}`;
  }

  const song: Song = {
    slug,
    title,
    artist: input.artist?.trim() || "Autor desconhecido",
    category: (["catolico", "protestante", "comum"] as Category[]).includes(input.category)
      ? input.category
      : "comum",
    tags: (input.tags ?? [])
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 12),
    key: input.key?.trim() || "C",
    bpm: Number.isFinite(input.bpm) ? Math.min(240, Math.max(30, Math.round(input.bpm))) : 72,
    meter: input.meter?.trim() || "4/4",
    language: (["pt", "la", "en"] as const).includes(input.language) ? input.language : "pt",
    chordpro,
    notes: input.notes?.trim(),
    source: input.source?.trim(),
    createdAt: new Date().toISOString(),
  };

  writeAll([...existing, song]);
  return { ok: true, song };
}

/** Remove as diretivas de metadados que já vivem na ficha da música. */
export function bodyOnly(chordpro: string): string {
  return chordpro
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter((line) => !/^\{(title|t|artist|key|k|tempo|capo)\s*:/i.test(line.trim()))
    .join("\n")
    .trim();
}
