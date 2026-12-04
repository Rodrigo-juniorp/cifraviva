import { isAIEnabled } from "./medley";

type ChordifyInput = { lyrics: string; key?: string; style?: string };

function aiConfig() {
  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) return null;
  return {
    baseUrl: (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, ""),
    apiKey,
    model: process.env.AI_MODEL || "gpt-4o-mini",
  };
}

const PROMPT = `Você é um músico e arranjador de igreja no Brasil.
Receba uma letra e devolva a cifra em formato ChordPro.

Regras:
- Coloque os acordes entre colchetes imediatamente antes da sílaba onde entram, assim: [G]Santo é o Se[D]nhor.
- Use seções com {comment: Intro}, {comment: Verso 1}, {comment: Refrão}, {comment: Ponte}.
- Escolha os acordes dentro do tom pedido. Se não houver tom, escolha um tom confortável para violão.
- Harmonize de forma simples e cantável. Não invente letra nova e não altere a letra recebida.
- Devolva SOMENTE o ChordPro, sem explicações e sem blocos de código.`;

export async function chordifyLyrics({ lyrics, key, style }: ChordifyInput): Promise<string> {
  const config = aiConfig();
  if (!config) {
    throw new Error(
      "A geração de cifra precisa de uma chave de IA. Configure em .env.local e veja /ia.",
    );
  }

  const response = await fetch(`${config.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      temperature: 0.4,
      max_tokens: 1800,
      messages: [
        { role: "system", content: PROMPT },
        {
          role: "user",
          content: `Tom: ${key || "escolha o mais confortável"}\nEstilo: ${
            style || "violão e voz, linguagem congregacional"
          }\n\nLetra:\n${lyrics}`,
        },
      ],
    }),
    signal: AbortSignal.timeout(45_000),
  });

  if (!response.ok) {
    throw new Error(`O provedor de IA respondeu ${response.status}.`);
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const content = payload.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error("A IA não retornou conteúdo.");

  return content
    .replace(/^```(?:chordpro|text)?\s*/i, "")
    .replace(/```$/i, "")
    .trim();
}

export { isAIEnabled };
