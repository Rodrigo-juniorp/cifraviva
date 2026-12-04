import { chordifyLyrics } from "@/lib/assist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Corpo inválido." }, { status: 400 });
  }

  if (body.action !== "chordify") {
    return Response.json({ error: "Ação não suportada." }, { status: 400 });
  }

  const lyrics = typeof body.lyrics === "string" ? body.lyrics.trim() : "";
  if (lyrics.length < 30) {
    return Response.json({ error: "Cole a letra completa para eu harmonizar." }, { status: 400 });
  }

  try {
    const chordpro = await chordifyLyrics({
      lyrics: lyrics.slice(0, 6000),
      key: typeof body.key === "string" ? body.key : undefined,
      style: typeof body.style === "string" ? body.style : undefined,
    });
    return Response.json({ chordpro });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao gerar a cifra.";
    return Response.json({ error: message }, { status: 503 });
  }
}
