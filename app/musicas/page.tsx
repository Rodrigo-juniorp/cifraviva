import type { Metadata } from "next";
import { SongLibrary } from "@/components/song-library";
import { getAllSongs } from "@/lib/songs";
import type { Category, SongListItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Repertório de cifras",
  description:
    "Busque cifras e letras de músicas católicas e protestantes por título, autor, tema ou momento da celebração.",
};

const VALID: Array<Category | "todas"> = ["todas", "catolico", "protestante", "comum"];

export default async function SongsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoria?: string; tag?: string }>;
}) {
  const params = await searchParams;
  const songs = getAllSongs();

  const items: SongListItem[] = songs.map((song) => ({
    slug: song.slug,
    title: song.title,
    artist: song.artist,
    category: song.category,
    tags: song.tags,
    key: song.key,
    bpm: song.bpm,
    meter: song.meter,
  }));

  const initialCategory = VALID.includes(params.categoria as Category)
    ? (params.categoria as Category | "todas")
    : "todas";

  return (
    <div className="container-page py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Repertório</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Todas as cifras</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Católico, protestante ou comum às duas tradições. Filtre por tema, momento da
          celebração ou busque pelo nome da música. A coleção <strong>Brasil</strong> reúne hinos
          de Frida Vingren e versões de João Gomes da Rocha; use a tag Brasil para vê-los.
        </p>
      </header>

      <div className="mt-8">
        <SongLibrary
          songs={items}
          initialQuery={params.q ?? ""}
          initialCategory={initialCategory}
          initialTag={params.tag ?? ""}
        />
      </div>
    </div>
  );
}
