"use client";

import { useMemo, useState } from "react";
import { ChordSheet } from "./chord-sheet";
import {
  IconCheck,
  IconCopy,
  IconMinus,
  IconPlus,
  IconPrinter,
  IconWand,
} from "./icons";
import { keyName, parseKey, preferFlats, suggestCapo, transposeKey } from "@/lib/music";
import { extractLyrics } from "@/lib/chordpro";
import type { Song } from "@/lib/types";

const FONT_MIN = 14;
const FONT_MAX = 26;

export function SongViewer({ song }: { song: Song }) {
  const [semitones, setSemitones] = useState(0);
  const [capo, setCapo] = useState(0);
  const [showChords, setShowChords] = useState(true);
  const [fontSize, setFontSize] = useState(16);
  const [copied, setCopied] = useState(false);

  const originalKey = useMemo(() => parseKey(song.key), [song.key]);
  const effectiveKey = useMemo(() => transposeKey(originalKey, semitones), [originalKey, semitones]);
  const shapeKey = useMemo(() => transposeKey(effectiveKey, -capo), [effectiveKey, capo]);
  const flats = useMemo(() => preferFlats(effectiveKey), [effectiveKey]);
  const sheetSteps = semitones - capo;

  const capoSuggestion = useMemo(() => suggestCapo(effectiveKey), [effectiveKey]);

  async function copyLyrics() {
    const lyrics = extractLyrics(song.chordpro);
    const text = `${song.title} — ${song.artist}\nTom: ${keyName(effectiveKey)}\n\n${lyrics}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function applyCapoSuggestion() {
    setCapo(capoSuggestion.capo);
  }

  function reset() {
    setSemitones(0);
    setCapo(0);
    setShowChords(true);
    setFontSize(16);
  }

  return (
    <div>
      <div className="no-print sticky top-16 z-30 -mx-5 mb-6 border-y border-sand bg-paper/95 px-5 py-3 backdrop-blur-md md:mx-0 md:rounded-xl md:border md:px-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <div className="flex items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
              Tom
            </span>
            <button
              type="button"
              onClick={() => setSemitones((value) => value - 1)}
              className="btn btn-outline h-8 w-8 p-0"
              aria-label="Descer meio tom"
            >
              <IconMinus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[3.2rem] rounded-md bg-forest px-2 py-1.5 text-center font-mono text-sm font-bold text-paper">
              {keyName(effectiveKey)}
            </span>
            <button
              type="button"
              onClick={() => setSemitones((value) => value + 1)}
              className="btn btn-outline h-8 w-8 p-0"
              aria-label="Subir meio tom"
            >
              <IconPlus className="h-3.5 w-3.5" />
            </button>
            {semitones !== 0 ? (
              <span className="text-[11px] text-muted">
                {semitones > 0 ? `+${semitones}` : semitones} de {song.key}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
              Capo
            </span>
            <button
              type="button"
              onClick={() => setCapo((value) => Math.max(0, value - 1))}
              className="btn btn-outline h-8 w-8 p-0"
              aria-label="Diminuir capotraste"
            >
              <IconMinus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[2.2rem] px-1 text-center font-mono text-sm font-semibold">
              {capo}
            </span>
            <button
              type="button"
              onClick={() => setCapo((value) => Math.min(9, value + 1))}
              className="btn btn-outline h-8 w-8 p-0"
              aria-label="Aumentar capotraste"
            >
              <IconPlus className="h-3.5 w-3.5" />
            </button>
            {capo > 0 ? (
              <span className="text-[11px] text-muted">formas em {keyName(shapeKey)}</span>
            ) : (
              <button
                type="button"
                onClick={applyCapoSuggestion}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold hover:underline"
                title="Sugerir uma casa de capotraste mais confortável"
              >
                <IconWand className="h-3 w-3" />
                sugerir
              </button>
            )}
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <div className="flex items-center rounded-lg border border-sand">
              <button
                type="button"
                onClick={() => setFontSize((value) => Math.max(FONT_MIN, value - 1))}
                className="px-2 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream"
                aria-label="Diminuir fonte"
              >
                A−
              </button>
              <button
                type="button"
                onClick={() => setFontSize((value) => Math.min(FONT_MAX, value + 1))}
                className="border-l border-sand px-2 py-1.5 text-xs font-semibold text-ink-soft hover:bg-cream"
                aria-label="Aumentar fonte"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowChords((value) => !value)}
              className={`btn h-8 px-2.5 text-xs ${showChords ? "btn-outline" : "btn-primary"}`}
              aria-pressed={!showChords}
            >
              {showChords ? "Só letra" : "Com acordes"}
            </button>

            <button
              type="button"
              onClick={copyLyrics}
              className="btn btn-outline h-8 w-8 p-0"
              aria-label="Copiar letra"
              title="Copiar letra"
            >
              {copied ? <IconCheck className="h-4 w-4 text-forest" /> : <IconCopy className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-outline h-8 w-8 p-0"
              aria-label="Imprimir cifra"
              title="Imprimir"
            >
              <IconPrinter className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={reset}
              className="btn btn-ghost h-8 px-2 text-xs"
            >
              Zerar
            </button>
          </div>
        </div>
      </div>

      <article className="card print-plain px-5 py-6 md:px-8 md:py-8" style={{ fontSize }}>
        <header className="mb-5 border-b border-sand pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            {showChords ? "Cifra" : "Letra"} · {keyName(effectiveKey)}
            {capo > 0 ? ` · capo ${capo}` : ""}
          </p>
          <h2 className="mt-1 font-display text-2xl text-ink">{song.title}</h2>
          <p className="text-sm text-muted">{song.artist}</p>
        </header>

        <ChordSheet
          chordpro={song.chordpro}
          steps={sheetSteps}
          flats={flats}
          showChords={showChords}
        />
      </article>
    </div>
  );
}
