import { generateMedley } from "@/lib/medley";
import { getAllSongs } from "@/lib/songs";
import { saveMedley } from "@/lib/medleys";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Corpo inválido." }, { status: 400 });
  }

  const payload = body as { message?: unknown; history?: unknown } | null;
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";

  if (message.length < 3) {
    return Response.json(
      { error: "Descreva o medley com pelo menos algumas palavras." },
      { status: 400 },
    );
  }

  const history = Array.isArray(payload?.history)
    ? payload.history.filter((item): item is string => typeof item === "string").slice(-10)
    : [];

  const songs = getAllSongs();
  if (songs.length === 0) {
    return Response.json({ error: "O catálogo está vazio." }, { status: 500 });
  }

  try {
    const medley = await generateMedley({ message: message.slice(0, 800), history, songs });
    saveMedley(medley);
    return Response.json({ medley });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Erro desconhecido";
    return Response.json({ error: `Não foi possível montar o medley. ${detail}` }, { status: 500 });
  }
}
