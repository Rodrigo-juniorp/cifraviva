/**
 * Núcleo musical do CifraViva.
 * Tudo aqui é determinístico e sem dependências: notas, tons, transposição e capo.
 */

export const SHARP_NOTES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
] as const;

export const FLAT_NOTES = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
] as const;

const NOTE_TO_INDEX: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  "E#": 5,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
  Cb: 11,
  "B#": 0,
};

const FLAT_KEYS = new Set([
  "F",
  "Bb",
  "Eb",
  "Ab",
  "Db",
  "Gb",
  "Cb",
  "Dm",
  "Gm",
  "Cm",
  "Fm",
  "Bbm",
  "Ebm",
]);

export type Key = { root: string; minor: boolean };

/** "Bb" -> { root: "Bb", minor: false }; "F#m" -> { root: "F#", minor: true } */
export function parseKey(key: string): Key {
  const trimmed = key.trim();
  const minor = /m(?!aj)/.test(trimmed) && !trimmed.includes("maj");
  const root = trimmed.replace(/m(?!aj).*$/, "").replace(/maj.*$/, "");
  const safeRoot = isNote(root) ? root : "C";
  return { root: safeRoot, minor };
}

export function isNote(value: string): boolean {
  return Object.prototype.hasOwnProperty.call(NOTE_TO_INDEX, value);
}

export function keyName(key: Key): string {
  return key.root + (key.minor ? "m" : "");
}

export function preferFlats(key: Key): boolean {
  return FLAT_KEYS.has(keyName(key));
}

export function noteToSemitone(note: string): number | null {
  if (!isNote(note)) return null;
  return NOTE_TO_INDEX[note];
}

export function semitoneToNote(semitone: number, flats: boolean): string {
  const index = ((semitone % 12) + 12) % 12;
  return flats ? FLAT_NOTES[index] : SHARP_NOTES[index];
}

/** Distância mínima entre dois tons, no intervalo [-6, +6]. */
export function keyDistance(from: Key, to: Key): number {
  const a = noteToSemitone(from.root);
  const b = noteToSemitone(to.root);
  if (a === null || b === null) return 0;
  let d = (b - a + 12) % 12;
  if (d > 6) d -= 12;
  return d;
}

const FLAT_SEMITONES = new Set([1, 3, 8, 10]);

export function transposeKey(key: Key, steps: number): Key {
  const semitone = noteToSemitone(key.root);
  if (semitone === null) return key;
  const target = ((semitone + steps) % 12 + 12) % 12;
  // A grafia do tom de destino é que decide entre sustenidos e bemóis.
  const root = semitoneToNote(target, FLAT_SEMITONES.has(target));
  return { root, minor: key.minor };
}

export function transposeNote(note: string, steps: number, flats: boolean): string {
  const semitone = noteToSemitone(note);
  if (semitone === null) return note;
  return semitoneToNote(semitone + steps, flats);
}

/**
 * Transpõe um acorde preservando a qualidade e a baixo invertido.
 * Ex.: transposeChord("F#m7/C#", 2, false) -> "G#m7/D#"
 */
export function transposeChord(chord: string, steps: number, flats: boolean): string {
  if (!chord || steps === 0) return chord;
  const trimmed = chord.trim();
  if (/^(N\.?C\.?|-|\/|\|+|%|x+)$/i.test(trimmed)) return chord;

  const match = trimmed.match(/^([A-G][#b]?)([^/]*)(?:\/([A-G][#b]?))?$/);
  if (!match) return chord;

  const [, root, quality, bass] = match;
  const newRoot = transposeNote(root, steps, flats);
  const newBass = bass ? "/" + transposeNote(bass, steps, flats) : "";
  return newRoot + quality + newBass;
}

/** Transpõe apenas os acordes dentro de uma linha ChordPro. */
export function transposeChordLine(line: string, steps: number, flats: boolean): string {
  if (steps === 0) return line;
  return line.replace(/\[([^\]]*)\]/g, (_full, chord: string) => {
    return "[" + transposeChord(chord, steps, flats) + "]";
  });
}

export type CapoSuggestion = { capo: number; shapeKey: Key };

/**
 * Sugere uma casa de capotraste entre 0 e 7 que deixe o tom em uma
 * tonalidade mais confortável para violão (poucos acidentes).
 */
export function suggestCapo(key: Key): CapoSuggestion {
  let best: CapoSuggestion = { capo: 0, shapeKey: key };
  let bestScore = Number.POSITIVE_INFINITY;

  for (let capo = 0; capo <= 7; capo++) {
    const shapeKey = transposeKey(key, -capo);
    let score = 0;
    if (shapeKey.root.includes("#") || shapeKey.root.includes("b")) score += 3;
    if (shapeKey.minor) score += 1;
    // Preferir formas abertas clássicas de violão.
    score -= ["G", "C", "D", "A", "E", "Em", "Am", "Dm"].includes(keyName(shapeKey)) ? 2 : 0;
    // Pequeno empate a favor de capo baixo.
    score += capo * 0.1;

    if (score < bestScore) {
      bestScore = score;
      best = { capo, shapeKey };
    }
  }

  return best;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const min = Math.floor(safe / 60);
  const sec = safe % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
