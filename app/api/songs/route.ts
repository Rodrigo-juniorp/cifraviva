import type { Category } from "@/lib/types";
import { addSong } from "@/lib/songs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((tag): tag is string => typeof tag === "string");
  }
  if (typeof value === "string") {
    return value.split(",").map((tag) => tag.trim());
  }
  return [];
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const categories: Category[] = ["catolico", "protestante", "comum"];
  const category = categories.includes(body.category as Category)
    ? (body.category as Category)
    : "comum";

  const result = addSong({
    title: typeof body.title === "string" ? body.title : "",
    artist: typeof body.artist === "string" ? body.artist : "",
    category,
    tags: parseTags(body.tags),
    key: typeof body.key === "string" ? body.key : "C",
    bpm: Number(body.bpm) || 72,
    meter: typeof body.meter === "string" ? body.meter : "4/4",
    language: body.language === "la" || body.language === "en" ? body.language : "pt",
    chordpro: typeof body.chordpro === "string" ? body.chordpro : "",
    notes: typeof body.notes === "string" ? body.notes : undefined,
    source: typeof body.source === "string" ? body.source : undefined,
  });

  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 400 });
  }

  return Response.json({ song: result.song }, { status: 201 });
}
