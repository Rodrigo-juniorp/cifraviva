"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChordSheet } from "./chord-sheet";
import { IconArrowRight, IconCheck, IconCopy, IconPrinter } from "./icons";
import { formatDuration, parseKey, preferFlats } from "@/lib/music";
import { extractLyrics } from "@/lib/chordpro";
import type { Medley, Song } from "@/lib/types";

export function MedleySheetView({ medley, songs }: { medley: Medley; songs: Song[] }) {
  const [showChords, setShowChords] = useState(true);
  const [copied, setCopied] = useState<"none" | "roteiro" | "letra">("none");

  const bySlug = useMemo(() => new Map(songs.map((song) => [song.slug, song])), [songs]);

  async function copy(kind: "roteiro" | "letra") {
    let text = "";
    if (kind === "roteiro") {
      text = [
        medley.title,
        `${formatDuration(medley.totalSeconds)} · ${medley.sections.length} músicas`,
        "",
        ...medley.script,
      ].join("\n");
    } else {
      text = [
        medley.title,
        "",
        ...medley.sections.map((section) => {
          const song = bySlug.get(section.songSlug);
          const lyrics = song ? extractLyrics(song.chordpro) : "";
          return `— ${section.title} (${section.key})\n\n${lyrics}`;
        }),
      ].join("\n\n");
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied("none"), 2000);
    } catch {
      setCopied("none");
    }
  }

  return (
    <div>
      <header className="no-print flex flex-col gap-5 border-b border-sand pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/medley" className="text-xs font-semibold text-gold hover:underline">
            ← voltar ao assistente
          </Link>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={`badge ${medley.mode === "ia" ? "badge-forest" : "badge-gold"}`}>
              {medley.mode === "ia" ? "montado com IA" : "planejador local"}
            </span>
            <span className="badge">{formatDuration(medley.totalSeconds)}</span>
            {medley.themeTags.slice(0, 4).map((tag) => (
              <span key={tag} className="badge">{tag}</span>
            ))}
          </div>
          <h1 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{medley.title}</h1>
          {medley.summary ? (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">{medley.summary}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowChords((value) => !value)}
            className={`btn ${showChords ? "btn-outline" : "btn-primary"}`}
            aria-pressed={!showChords}
          >
            {showChords ? "Só letra" : "Com acordes"}
          </button>
          <button type="button" onClick={() => copy("letra")} className="btn btn-outline">
            {copied === "letra" ? <IconCheck className="h-4 w-4" /> : <IconCopy className="h-4 w-4" />}
            Copiar letra
          </button>
          <button type="button" onClick={() => window.print()} className="btn btn-gold">
            <IconPrinter className="h-4 w-4" />
            Imprimir
          </button>
        </div>
      </header>

      <div className="no-print mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted">
        <span>
          <strong className="font-semibold text-ink">{medley.sections.length}</strong> músicas em sequência
        </span>
        <span>
          Entrada em <strong className="font-semibold text-ink">{medley.sections[0]?.key}</strong>
        </span>
        <span>
          Saída em{" "}
          <strong className="font-semibold text-ink">
            {medley.sections[medley.sections.length - 1]?.key}
          </strong>
        </span>
        <Link href="/medley" className="ml-auto inline-flex items-center gap-1 font-semibold text-gold hover:underline">
          Montar outro medley <IconArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {medley.notice ? (
        <p className="no-print mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[12px] leading-relaxed text-amber-900">
          {medley.notice}
        </p>
      ) : null}

      <div className="mt-8 space-y-8">
        {medley.sections.map((section, index) => {
          const song = bySlug.get(section.songSlug);
          if (!song) return null;

          return (
            <section
              key={`${section.songSlug}-${index}`}
              className={`card print-plain overflow-hidden ${index > 0 ? "print-page-break" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-sand bg-cream/40 px-5 py-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest font-mono text-xs font-bold text-paper">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <Link
                    href={`/musicas/${song.slug}`}
                    className="font-display text-lg leading-tight text-ink hover:text-gold"
                  >
                    {song.title}
                  </Link>
                  <p className="text-[11px] text-muted">
                    {section.role} · {song.artist}
                  </p>
                </div>
                <div className="ml-auto flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="rounded bg-paper px-2 py-1 font-mono font-bold text-gold">
                    {section.key}
                  </span>
                  {section.semitones !== 0 ? (
                    <span className="rounded bg-paper px-2 py-1 text-muted">
                      original {section.originalKey}
                    </span>
                  ) : null}
                  <span className="rounded bg-paper px-2 py-1 text-muted">{section.bpm} bpm</span>
                  <span className="rounded bg-paper px-2 py-1 text-muted">
                    {formatDuration(section.seconds)}
                  </span>
                </div>
              </div>

              {section.transition ? (
                <p className="no-print border-b border-dashed border-sand px-5 py-2 text-[12px] italic leading-relaxed text-muted">
                  {section.transition}
                </p>
              ) : null}

              <div className="px-5 py-5 md:px-7">
                <ChordSheet
                  chordpro={song.chordpro}
                  steps={section.semitones}
                  flats={preferFlats(parseKey(section.key))}
                  showChords={showChords}
                />
              </div>
            </section>
          );
        })}
      </div>

      {medley.script.length > 0 ? (
        <section className="card mt-8 overflow-hidden">
          <div className="flex items-center justify-between border-b border-sand bg-cream/50 px-5 py-3">
            <h2 className="font-display text-lg">Roteiro de palco</h2>
            <button type="button" onClick={() => copy("roteiro")} className="btn btn-outline h-8 text-xs">
              {copied === "roteiro" ? <IconCheck className="h-3.5 w-3.5" /> : <IconCopy className="h-3.5 w-3.5" />}
              Copiar roteiro
            </button>
          </div>
          <ol className="space-y-2.5 px-5 py-5 text-sm leading-relaxed text-ink-soft">
            {medley.script.map((line, index) => (
              <li key={index} className="flex gap-2.5">
                <span className="mt-0.5 font-mono text-[11px] font-bold text-gold">{index + 1}.</span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </div>
  );
}
