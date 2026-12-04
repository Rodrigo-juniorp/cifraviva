import { searchSongs } from "@/lib/songs";
import type { Category } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") ?? "";
  const category = (url.searchParams.get("categoria") ?? "todas") as Category | "todas";
  const tag = url.searchParams.get("tag") ?? undefined;

  const songs = searchSongs({ q, category, tag }).slice(0, 30).map((song) => ({
    slug: song.slug,
    title: song.title,
    artist: song.artist,
    category: song.category,
    key: song.key,
    bpm: song.bpm,
    tags: song.tags,
  }));

  return Response.json({ count: songs.length, songs });
}
