import { randomUUID } from "node:crypto";
import type { Medley, MedleySection, Song } from "./types";
import { keyDistance, parseKey, isNote, keyName, formatDuration, transposeKey } from "./music";

/* -------------------------------------------------------------------------- */
/*  Utilidades                                                                */
/* -------------------------------------------------------------------------- */

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

type Mood = {
  id: string;
  label: string;
  pattern: RegExp;
  tags: string[];
  tempo: "slow" | "mid" | "fast";
};

const MOODS: Mood[] = [
  {
    id: "adoracao",
    label: "Adoração",
    pattern: /adorac|adorar|santo|gloria|exalt|entrega/,
    tags: ["adoração", "santo", "glória", "consagração"],
    tempo: "mid",
  },
  {
    id: "festivo",
    label: "Festa",
    pattern: /festiv|alegr|animad|celebrac|festa|pascoa|ressurrei/,
    tags: ["alegre", "festivo", "celebração", "páscoa", "ressurreição"],
    tempo: "fast",
  },
  {
    id: "contemplativo",
    label: "Contemplação",
    pattern: /contempl|silen|meditac|oracao|quiet|suave|calm|noite/,
    tags: ["contemplativo", "silêncio", "meditação", "oração", "noite"],
    tempo: "slow",
  },
  {
    id: "penitencial",
    label: "Penitencial",
    pattern: /penitenc|perdao|quaresma|arrepend|misericord|confiss/,
    tags: ["penitencial", "perdão", "misericórdia"],
    tempo: "slow",
  },
  {
    id: "comunhao",
    label: "Comunhão",
    pattern: /comunhao|eucarist|hora santa|altar/,
    tags: ["comunhão", "eucaristia"],
    tempo: "slow",
  },
  {
    id: "pentecostes",
    label: "Pentecostes",
    pattern: /espirito|pentecost|consolador|invoca/,
    tags: ["espírito santo", "pentecostes", "invocação"],
    tempo: "mid",
  },
  {
    id: "mariano",
    label: "Mariano",
    pattern: /\bmaria\b|\bmarian[oa]s?\b|nossa senhora|\bave\b/,
    tags: ["mariano", "maria"],
    tempo: "slow",
  },
  {
    id: "palavra",
    label: "Palavra",
    pattern: /palavra|leitura|salmo/,
    tags: ["palavra", "salmo"],
    tempo: "mid",
  },
  {
    id: "louvor",
    label: "Louvor",
    pattern: /louvor|louvar|cantar|salmo/,
    tags: ["louvor", "celebração"],
    tempo: "fast",
  },
  {
    id: "consagracao",
    label: "Consagração",
    pattern: /consagr|entrega|apelo|resposta|chamado/,
    tags: ["consagração", "entrega", "resposta"],
    tempo: "slow",
  },
  {
    id: "confianca",
    label: "Confiança",
    pattern: /confian|consolo|consolac|descans|esperanc|provac|tribulac|fiel/,
    tags: ["confiança", "consolação", "fé", "esperança", "descanso"],
    tempo: "mid",
  },
];

// Pedidos que apontam para a hinódia brasileira (Frida Vingren, João Gomes da Rocha,
// Harpa Cristã, Cantor Cristão). O texto já chega normalizado, sem acentos.
const BRAZIL_PATTERN =
  /brasil|brasileir|nacional|harpa crist|hinodia brasileira|frida vingren|joao gomes da rocha|cantor cristao/;

const DEFAULT_MOOD: Mood = {
  id: "adoracao",
  label: "Adoração",
  pattern: /.*/,
  tags: ["adoração", "louvor", "comunhão"],
  tempo: "mid",
};

const COUNT_WORDS: Array<[RegExp, number]> = [
  [/\bduas?\b/, 2],
  [/\btres\b/, 3],
  [/\bquatro\b/, 4],
  [/\bcinco\b/, 5],
  [/\bseis\b/, 6],
];

function parseCount(text: string): number {
  const digits = text.match(/(\d+)\s*(m[uú]sicas?|louvores?|can[cç][oõ]es?|hinos?|faixas?|cantos?)/i);
  if (digits) return clamp(Number(digits[1]), 2, 6);
  for (const [pattern, value] of COUNT_WORDS) {
    if (pattern.test(text)) return value;
  }
  return 3;
}

function hasCountExpression(text: string): boolean {
  return (
    /(\d+)\s*(m[uú]sicas?|louvores?|can[cç][oõ]es?|hinos?|faixas?|cantos?)/i.test(text) ||
    COUNT_WORDS.some(([pattern]) => pattern.test(text))
  );
}

function parseTotalMinutes(text: string): number | null {
  const match = text.match(/(\d+)\s*(?:min|minutos?)/);
  if (match) return clamp(Number(match[1]), 3, 40);
  if (/meia hora/.test(text)) return 30;
  return null;
}

function detectMoods(text: string): Mood[] {
  const matches = MOODS.filter((mood) => mood.pattern.test(text));
  const seen = new Set<string>();
  const unique = matches.filter((mood) => {
    if (seen.has(mood.id)) return false;
    seen.add(mood.id);
    return true;
  });
  return unique.slice(0, 3);
}

function detectCategory(text: string): "catolico" | "protestante" | null {
  if (/catolic|liturgi|missa|eucarist/.test(text)) return "catolico";
  if (/protestant|evangelic|hinario|\bculto\b/.test(text)) return "protestante";
  return null;
}

function scoreSong(
  song: Song,
  moods: Mood[],
  tempo: "slow" | "mid" | "fast",
  brazil = false,
): number {
  const tagSet = new Set(song.tags.map(normalize));
  const haystack = normalize(`${song.title} ${song.artist} ${song.tags.join(" ")}`);
  let score = 0;

  for (const mood of moods) {
    for (const tag of mood.tags) {
      if (tagSet.has(normalize(tag))) score += 6;
    }
    if (mood.pattern.test(haystack)) score += 2;
  }

  if (brazil && tagSet.has("brasil")) score += 8;

  if (tempo === "fast") score += song.bpm / 30;
  else if (tempo === "slow") score += (140 - song.bpm) / 25;
  else score += 3 - Math.abs(song.bpm - 80) / 30;

  return score;
}

function orderForArc(songs: Song[], tempo: "slow" | "mid" | "fast"): Song[] {
  if (songs.length <= 2) return [...songs].sort((a, b) => b.bpm - a.bpm);

  const asc = [...songs].sort((a, b) => a.bpm - b.bpm);

  // Em contextos festivos ou contemplativos, ordem de energia é direta.
  if (tempo !== "mid") return asc.reverse();

  // Arco de montanha: começa no meio, sobe ao clímax, desce para o silêncio.
  const peak = asc.pop();
  if (!peak) return asc;
  const firstIndex = Math.floor(asc.length / 2);
  const first = asc.splice(firstIndex, 1)[0] ?? peak;
  const rest = asc.reverse();
  return [first, peak, ...rest];
}

const INTERVAL_LABEL = new Map<number, string>([
  [0, "sem mudança de tom"],
  [1, "subindo meio tom"],
  [2, "subindo um tom"],
  [3, "subindo uma terça menor"],
  [4, "subindo uma terça maior"],
  [5, "subindo uma quarta, para a subdominante"],
  [6, "subindo um trítono"],
  [-1, "descendo meio tom"],
  [-2, "descendo um tom"],
  [-3, "descendo uma terça menor"],
  [-4, "descendo uma terça maior"],
  [-5, "descendo uma quarta, para a dominante"],
  [-6, "descendo um trítono"],
]);

function transitionText(previous: MedleySection, next: MedleySection): string {
  const steps = keyDistance(parseKey(previous.key), parseKey(next.key));
  if (steps === 0) {
    return `De "${previous.title}" para "${next.title}": mesmo tom (${next.key}). Emende direto, sem pausa.`;
  }
  const interval = INTERVAL_LABEL.get(steps) ?? `${Math.abs(steps)} semitons`;
  return `De "${previous.title}" para "${next.title}": ${interval} (${previous.key} → ${next.key}).`;
}

/* -------------------------------------------------------------------------- */
/*  Planejador local (funciona sem nenhuma chave de API)                      */
/* -------------------------------------------------------------------------- */

export function buildLocalMedley(message: string, history: string[], songs: Song[]): Medley {
  const text = normalize([...history, message].join(" \n "));
  const moods = detectMoods(text);
  const primary = moods[0] ?? DEFAULT_MOOD;
  const category = detectCategory(text);
  const brazil = BRAZIL_PATTERN.test(text);

  let pool = songs;
  let brazilPool = false;
  if (category) {
    const filtered = songs.filter((song) => song.category === category || song.category === "comum");
    if (filtered.length >= 2) pool = filtered;
  }
  if (brazil) {
    const national = songs.filter((song) => song.tags.some((tag) => normalize(tag) === "brasil"));
    if (national.length >= 2) {
      pool = national;
      brazilPool = true;
    }
  }
  if (pool.length === 0) pool = songs;

  const explicit = songs.filter((song) => {
    const title = normalize(song.title);
    return title.length >= 6 && text.includes(title);
  });

  const requestedCount = hasCountExpression(text)
    ? parseCount(text)
    : explicit.length >= 2
      ? explicit.length
      : 3;

  const count = clamp(
    Math.max(requestedCount, explicit.length, 2),
    2,
    Math.min(6, Math.max(2, pool.length)),
  );

  const scored = pool
    .filter((song) => !explicit.some((item) => item.slug === song.slug))
    .map((song) => ({
      song,
      score: scoreSong(song, moods.length ? moods : [primary], primary.tempo, brazil),
    }))
    .sort((a, b) => b.score - a.score || a.song.title.localeCompare(b.song.title))
    .map((item) => item.song);

  const selection = [...explicit, ...scored].slice(0, count);
  const ordered = explicit.length === count ? explicit : orderForArc(selection, primary.tempo);

  const totalMinutes = parseTotalMinutes(text);
  const totalSeconds = totalMinutes ? totalMinutes * 60 : ordered.length * 200;
  const secondsEach = clamp(Math.round(totalSeconds / ordered.length), 90, 420);

  const firstKey = parseKey(ordered[0].key);
  const sections: MedleySection[] = ordered.map((song, index) => {
    const original = parseKey(song.key);
    let target = original;
    let semitones = 0;

    // O encerramento volta ao tom de abertura, fechando o círculo do medley.
    // Só transpomos entre tons do mesmo modo (maior com maior, menor com menor).
    if (
      index === ordered.length - 1 &&
      ordered.length >= 3 &&
      original.minor === firstKey.minor
    ) {
      const distance = keyDistance(original, firstKey);
      if (distance !== 0 && Math.abs(distance) <= 5) {
        target = transposeKey(original, distance);
        semitones = distance;
      }
    }

    const isLast = index === ordered.length - 1;
    const isPeak = song.bpm >= Math.max(...ordered.map((item) => item.bpm)) - 3 && index > 0;

    return {
      songSlug: song.slug,
      title: song.title,
      artist: song.artist,
      role: index === 0 ? "Abertura" : isLast ? "Encerramento" : isPeak ? "Clímax" : "Condução",
      originalKey: song.key,
      key: keyName(target),
      semitones,
      bpm: song.bpm,
      seconds: secondsEach,
      transition: "",
    };
  });

  for (let i = 1; i < sections.length; i++) {
    sections[i].transition = transitionText(sections[i - 1], sections[i]);
  }

  const uniqueLabels = [...new Set(moods.map((mood) => mood.label))].slice(0, 2);
  const themeLabel = uniqueLabels.length ? uniqueLabels.join(" e ") : "Adoração";

  const titlePrefix: Record<string, string> = {
    Mariano: "Medley Mariano",
    Penitencial: "Medley Penitencial",
    Palavra: "Medley da Palavra",
  };
  const primaryLabel = uniqueLabels[0] ?? "Adoração";
  const baseTitle = titlePrefix[primaryLabel]
    ? `${titlePrefix[primaryLabel]}${uniqueLabels[1] ? ` e ${uniqueLabels[1]}` : ""}`
    : `Medley de ${themeLabel}`;
  const title = brazil ? `Medley Brasil — ${themeLabel}` : baseTitle;

  const total = sections.reduce((sum, section) => sum + section.seconds, 0);

  const script = [
    `Abertura — "${sections[0].title}" em ${sections[0].key}, ${sections[0].bpm} bpm.`,
    ...sections.slice(1).map((section) => `Transição — ${section.transition}`),
    `Encerramento — "${sections[sections.length - 1].title}" em ${
      sections[sections.length - 1].key
    }. Deixe o último acorde soar antes de falar.`,
    totalMinutes
      ? `Duração estimada: ${formatDuration(total)} (pedido de ${totalMinutes} min).`
      : `Duração estimada: ${formatDuration(total)}.`,
  ];

  return {
    id: randomUUID().slice(0, 8),
    title,
    summary: `${sections.length} canções, cerca de ${formatDuration(
      total,
    )}, começando em ${sections[0].key} e fechando em ${
      sections[sections.length - 1].key
    }. ${
      brazilPool
        ? "Seleção restrita à coleção Brasil (hinódia brasileira em domínio público). "
        : brazil
          ? "Não há hinos brasileiros suficientes no catálogo; a seleção usa o repertório geral. "
          : ""
    }Planejado pelo modo local do CifraViva.`,
    themeTags: brazilPool
      ? [...(moods.length ? moods.map((mood) => mood.label) : ["Adoração"]), "Brasil"]
      : moods.length
        ? moods.map((mood) => mood.label)
        : ["Adoração"],
    sections,
    script,
    totalSeconds: total,
    mode: "local",
    createdAt: new Date().toISOString(),
  };
}

/* -------------------------------------------------------------------------- */
/*  Integração com IA (qualquer provedor compatível com a API da OpenAI)      */
/* -------------------------------------------------------------------------- */

type AIConfig = { baseUrl: string; apiKey: string; model: string };

function aiConfig(): AIConfig | null {
  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) return null;
  return {
    baseUrl: (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, ""),
    apiKey,
    model: process.env.AI_MODEL || "gpt-4o-mini",
  };
}

export function isAIEnabled(): boolean {
  return aiConfig() !== null;
}

const SYSTEM_PROMPT = `Você é um diretor musical experiente de igrejas cristãs no Brasil.
Monta medleys (sequências de canções emendadas) para missas, cultos e momentos de oração.

Regras:
1. Use EXCLUSIVAMENTE músicas do catálogo fornecido, identificadas pelo campo "slug".
2. Respeite o pedido do usuário: tema, quantidade de canções, andamento, tradição (católica/protestante) e duração. Se o pedido mencionar Brasil, hinódia brasileira, Harpa Cristã, Frida Vingren, João Gomes da Rocha ou Cantor Cristão, priorize as músicas com a tag "brasil".
3. Construa um arco musical coerente (abertura, desenvolvimento, clímax, encerramento).
4. Escolha o tom de cada seção pensando em transições suaves. Use os tons originais quando fizer sentido.
5. As transições devem ser curtas e práticas para quem está no palco.
6. Não invente letras, acordes ou músicas fora do catálogo.
7. Responda em português do Brasil.

Responda SOMENTE com um objeto JSON válido, exatamente neste formato:
{
  "title": "título do medley",
  "summary": "1 a 2 frases explicando a proposta",
  "themeTags": ["tema1", "tema2"],
  "sections": [
    {
      "songSlug": "slug-do-catalogo",
      "key": "tom alvo, ex: G ou Em",
      "role": "Abertura | Condução | Clímax | Encerramento",
      "seconds": 210,
      "transition": "como emendar da música anterior para esta (vazio na primeira)"
    }
  ],
  "script": [
    "Abertura — ...",
    "Transição — ...",
    "Encerramento — ..."
  ]
}
Não use blocos de código. Não escreva nada antes ou depois do JSON.`;

type RawAISection = {
  songSlug?: string;
  title?: string;
  key?: string;
  role?: string;
  seconds?: number;
  transition?: string;
};

type RawAIMedley = {
  title?: string;
  summary?: string;
  themeTags?: string[];
  sections?: RawAISection[];
  script?: string[];
};

function findSong(raw: RawAISection, songs: Song[]): Song | undefined {
  if (raw.songSlug) {
    const bySlug = songs.find((song) => song.slug === raw.songSlug);
    if (bySlug) return bySlug;
  }
  if (raw.title) {
    const target = normalize(raw.title);
    return songs.find((song) => normalize(song.title) === target);
  }
  return undefined;
}

function sanitizeAIMedley(raw: RawAIMedley, songs: Song[]): Medley {
  if (!raw.sections || !Array.isArray(raw.sections)) {
    throw new Error("A IA não retornou seções.");
  }

  const sections: MedleySection[] = [];
  const seen = new Set<string>();

  for (const item of raw.sections.slice(0, 8)) {
    const song = findSong(item, songs);
    if (!song || seen.has(song.slug)) continue;
    seen.add(song.slug);

    const original = parseKey(song.key);
    const requested = (item.key ?? "").trim();
    const semitones = isNote(requested.replace(/m(?!aj).*$/, ""))
      ? keyDistance(original, parseKey(requested))
      : 0;
    // Transpor preserva o modo (maior/menor); o rótulo acompanha o resultado real.
    const target = semitones === 0 ? original : transposeKey(original, semitones);
    const role = ["Abertura", "Condução", "Clímax", "Encerramento"].includes(item.role ?? "")
      ? (item.role as string)
      : "Condução";

    sections.push({
      songSlug: song.slug,
      title: song.title,
      artist: song.artist,
      role,
      originalKey: song.key,
      key: keyName(target),
      semitones,
      bpm: song.bpm,
      seconds: clamp(Math.round(Number(item.seconds) || 210), 60, 480),
      transition: typeof item.transition === "string" ? item.transition.trim() : "",
    });
  }

  if (sections.length < 2) throw new Error("A IA escolheu menos de duas músicas válidas.");

  for (let i = 1; i < sections.length; i++) {
    if (!sections[i].transition) {
      sections[i].transition = transitionText(sections[i - 1], sections[i]);
    }
  }

  const total = sections.reduce((sum, section) => sum + section.seconds, 0);

  return {
    id: randomUUID().slice(0, 8),
    title: (raw.title ?? "Medley").trim().slice(0, 100) || "Medley",
    summary: (raw.summary ?? "").trim().slice(0, 400),
    themeTags: Array.isArray(raw.themeTags)
      ? raw.themeTags.filter((tag) => typeof tag === "string").slice(0, 6)
      : [],
    sections,
    script: Array.isArray(raw.script)
      ? raw.script.filter((line) => typeof line === "string").slice(0, 20)
      : [],
    totalSeconds: total,
    mode: "ia",
    createdAt: new Date().toISOString(),
  };
}

async function buildWithAI(
  config: AIConfig,
  message: string,
  history: string[],
  songs: Song[],
): Promise<Medley> {
  const catalog = songs
    .map(
      (song) =>
        `- slug: ${song.slug} | "${song.title}" — ${song.artist} | tom ${song.key} | ${song.bpm} bpm | ` +
        `tags: ${song.tags.join(", ")} | categoria: ${song.category}`,
    )
    .join("\n");

  const conversation = history
    .filter((line) => line.trim())
    .slice(-10)
    .map((line) => ({ role: "user" as const, content: line }));

  const response = await fetch(`${config.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      temperature: 0.7,
      max_tokens: 1600,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "system", content: `Catálogo disponível:\n${catalog}` },
        ...conversation,
        { role: "user", content: message },
      ],
    }),
    signal: AbortSignal.timeout(45_000),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Provedor de IA respondeu ${response.status}. ${detail.slice(0, 200)}`);
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = payload.choices?.[0]?.message?.content;
  if (!content) throw new Error("Resposta vazia do provedor de IA.");

  const cleaned = content
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  const parsed = JSON.parse(cleaned) as RawAIMedley;
  return sanitizeAIMedley(parsed, songs);
}

export async function generateMedley(input: {
  message: string;
  history: string[];
  songs: Song[];
}): Promise<Medley> {
  const config = aiConfig();

  if (config) {
    try {
      return await buildWithAI(config, input.message, input.history, input.songs);
    } catch (error) {
      const local = buildLocalMedley(input.message, input.history, input.songs);
      const detail = error instanceof Error ? error.message.slice(0, 180) : "";
      return {
        ...local,
        notice:
          `A IA não respondeu${detail ? ` (${detail})` : ""}. ` +
          "Usei o planejador local. Verifique AI_BASE_URL, AI_API_KEY e AI_MODEL no .env.local.",
      };
    }
  }

  return buildLocalMedley(input.message, input.history, input.songs);
}
