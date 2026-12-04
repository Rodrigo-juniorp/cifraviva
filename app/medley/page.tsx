import type { Metadata } from "next";
import { MedleyBuilder } from "@/components/medley-builder";
import { isAIEnabled } from "@/lib/medley";
import { getAllSongs } from "@/lib/songs";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Medley com IA",
  description:
    "Descreva o momento da celebração e receba um medley cifrado com tons, transições e tempo estimado. Funciona com catálogo católico e protestante.",
};

export default function MedleyPage() {
  const songs = getAllSongs();
  const aiEnabled = isAIEnabled();

  return (
    <div className="container-page py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          <span className="h-px w-6 bg-gold/60" />
          Assistente de repertório
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
          Monte o medley conversando.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Diga o momento, o tema e o clima. O assistente escolhe entre {songs.length} cifras do
          repertório, propõe os tons e escreve as transições. Depois você abre tudo cifrado ou só
          com a letra.
        </p>
      </header>

      <div className="mt-8">
        <MedleyBuilder aiEnabled={aiEnabled} />
      </div>
    </div>
  );
}
