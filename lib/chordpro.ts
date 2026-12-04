import { transposeChord } from "./music";

export type ChordSegment = { chord: string | null; text: string };

export type SheetBlock =
  | { type: "section"; label: string }
  | { type: "line"; segments: ChordSegment[] }
  | { type: "blank" };

export type ParsedSheet = {
  meta: Record<string, string>;
  blocks: SheetBlock[];
  plainLyrics: string;
};

const SECTION_DIRECTIVES: Record<string, string> = {
  soc: "Refrão",
  start_of_chorus: "Refrão",
  eoc: "",
  end_of_chorus: "",
  sov: "Verso",
  start_of_verse: "Verso",
  eov: "",
  end_of_verse: "",
  sob: "Ponte",
  start_of_bridge: "Ponte",
  eob: "",
  end_of_bridge: "",
  sot: "Solo",
  start_of_tab: "Solo",
  eot: "",
  end_of_tab: "",
  start_of_intro: "Intro",
  end_of_intro: "",
  start_of_outro: "Final",
  end_of_outro: "",
};

const META_KEYS = new Set([
  "title",
  "t",
  "subtitle",
  "st",
  "artist",
  "composer",
  "lyricist",
  "key",
  "k",
  "capo",
  "tempo",
  "time",
  "duration",
  "album",
  "year",
  "copyright",
]);

/** Divide uma linha ChordPro em segmentos de acorde + texto. */
export function parseLine(line: string): ChordSegment[] {
  const segments: ChordSegment[] = [];
  const regex = /\[([^\]]*)\]/g;
  let lastIndex = 0;
  let pendingChord: string | null = null;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    const text = line.slice(lastIndex, match.index);
    if (text.length > 0 || pendingChord !== null) {
      segments.push({ chord: pendingChord, text });
    }
    pendingChord = match[1];
    lastIndex = match.index + match[0].length;
  }

  const tail = line.slice(lastIndex);
  if (tail.length > 0 || pendingChord !== null) {
    segments.push({ chord: pendingChord, text: tail });
  }

  if (segments.length === 0) segments.push({ chord: null, text: "" });
  return segments;
}

/** Converte o corpo ChordPro em blocos prontos para renderização. */
export function parseChordPro(source: string): ParsedSheet {
  const meta: Record<string, string> = {};
  const blocks: SheetBlock[] = [];
  const lyrics: string[] = [];

  const lines = source.replace(/\r\n/g, "\n").split("\n");

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const directive = line.match(/^\{\s*([a-zA-Z_]+)\s*(?::\s*(.*?))?\s*\}$/);

    if (directive) {
      const name = directive[1].toLowerCase();
      const value = (directive[2] ?? "").trim();

      if (name === "comment" || name === "c") {
        if (value) blocks.push({ type: "section", label: value });
        continue;
      }
      if (SECTION_DIRECTIVES[name] !== undefined) {
        const label = value || SECTION_DIRECTIVES[name];
        if (label) blocks.push({ type: "section", label });
        continue;
      }
      if (META_KEYS.has(name) && value) {
        meta[name] = value;
        continue;
      }
      // Diretivas desconhecidas são ignoradas com segurança.
      continue;
    }

    if (line.trim() === "") {
      blocks.push({ type: "blank" });
      continue;
    }

    const chordOnly = line.match(/^(?:\s*\[[^\]]*\]\s*)+$/);
    if (chordOnly) {
      blocks.push({ type: "line", segments: parseLine(line) });
      continue;
    }

    const segments = parseLine(line);
    blocks.push({ type: "line", segments });
    lyrics.push(segments.map((segment) => segment.text).join(""));
  }

  return {
    meta,
    blocks,
    plainLyrics: lyrics.join("\n").replace(/\n{3,}/g, "\n\n").trim(),
  };
}

/** Aplica transposição em todo o corpo ChordPro, opcionalmente removendo acordes. */
export function transformChordPro(
  source: string,
  steps: number,
  flats: boolean,
  showChords: boolean,
): string {
  if (steps === 0 && showChords) return source;

  return source
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => {
      if (!showChords) return line.replace(/\[[^\]]*\]/g, "");
      return line.replace(/\[([^\]]*)\]/g, (_full, chord: string) => {
        return "[" + transposeChord(chord, steps, flats) + "]";
      });
    })
    .join("\n");
}

/** Extrai só a letra (sem acordes e sem diretivas). */
export function extractLyrics(source: string): string {
  return parseChordPro(source).plainLyrics;
}
