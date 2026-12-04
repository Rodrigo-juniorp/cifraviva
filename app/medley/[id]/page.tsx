import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MedleySheetView } from "@/components/medley-sheet-view";
import { getMedley } from "@/lib/medleys";
import { getAllSongs } from "@/lib/songs";
import type { Song } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const medley = getMedley(id);
  if (!medley) return { title: "Medley não encontrado" };
  return {
    title: medley.title,
    description: medley.summary || "Medley cifrado montado no CifraViva.",
  };
}

export default async function MedleyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const medley = getMedley(id);
  if (!medley) notFound();

  const allSongs = getAllSongs();
  const songs: Song[] = medley.sections
    .map((section) => allSongs.find((song) => song.slug === section.songSlug))
    .filter((song): song is Song => Boolean(song));

  return (
    <div className="container-page py-8 md:py-12">
      <MedleySheetView medley={medley} songs={songs} />
    </div>
  );
}
