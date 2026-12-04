"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Medley } from "@/lib/types";
import { formatDuration } from "@/lib/music";
import { MedleyPlan } from "./medley-plan";
import { IconArrowRight, IconSparkles, IconWand } from "./icons";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

const SUGGESTIONS = [
  "Abertura festiva de culto, três louvores, terminando suave",
  "Comunhão contemplativa, 3 músicas, cerca de 10 minutos",
  "Medley de Páscoa bem animado, para toda a igreja",
  "Encerramento em silêncio, 2 músicas, só violão e voz",
  "Adoração para vigília, 4 músicas, começando devagar",
];

const WELCOME =
  "Olá! Sou o assistente de repertório do CifraViva. Descreva o momento da celebração, o tema, quantas músicas e o clima. Eu escolho as canções, sugiro os tons e entrego tudo cifrado — ou só a letra.";

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2);
}

export function MedleyBuilder({ aiEnabled }: { aiEnabled: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", text: WELCOME },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [medley, setMedley] = useState<Medley | null>(null);
  const [error, setError] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, loading]);

  async function send(rawText: string) {
    const text = rawText.trim();
    if (!text || loading) return;

    const history = messages.filter((message) => message.role === "user").map((message) => message.text);
    setMessages((current) => [...current, { id: newId(), role: "user", text }]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/medley", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Não foi possível montar o medley.");
      }

      const next = data.medley as Medley;
      setMedley(next);
      setMessages((current) => [
        ...current,
        {
          id: newId(),
          role: "assistant",
          text: `${next.title} pronto: ${next.sections.length} músicas, ${formatDuration(
            next.totalSeconds,
          )}, de ${next.sections[0].key} a ${next.sections[next.sections.length - 1].key}.${
            next.mode === "local" ? " (planejador local)" : ""
          }`,
        },
      ]);
    } catch (caught) {
      const message =
        caught instanceof Error ? caught.message : "Erro inesperado ao montar o medley.";
      setError(message);
      setMessages((current) => [
        ...current,
        {
          id: newId(),
          role: "assistant",
          text: "Não consegui montar agora. Tente descrever de outro jeito ou verifique a configuração da IA.",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    setMessages([{ id: "welcome", role: "assistant", text: WELCOME }]);
    setMedley(null);
    setError("");
    setInput("");
  }

  const showSuggestions = messages.filter((message) => message.role === "user").length === 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
      {/* Chat */}
      <div className="card flex flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-sand bg-cream/50 px-5 py-3">
          <span className="flex items-center gap-2 text-sm font-semibold text-ink-soft">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest text-gold-light">
              <IconSparkles className="h-4 w-4" />
            </span>
            Assistente de repertório
          </span>
          <div className="flex items-center gap-2">
            <span className={`badge ${aiEnabled ? "badge-forest" : ""}`}>
              {aiEnabled ? "IA ativa" : "modo local"}
            </span>
            <button type="button" onClick={reset} className="text-[11px] font-semibold text-muted hover:text-gold">
              nova conversa
            </button>
          </div>
        </div>

        {!aiEnabled ? (
          <div className="border-b border-sand bg-cream/40 px-5 py-2.5 text-[11px] leading-relaxed text-ink-soft">
            O planejador local está ativo e funciona sem chave. Para respostas mais criativas,{" "}
            <Link href="/ia" className="font-semibold text-gold underline">
              configure a IA
            </Link>
            .
          </div>
        ) : null}

        <div
          ref={logRef}
          className="h-[22rem] space-y-3 overflow-y-auto px-4 py-4 md:h-[26rem]"
          aria-live="polite"
        >
          {messages.map((message) =>
            message.role === "user" ? (
              <div
                key={message.id}
                className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-forest px-4 py-2.5 text-sm leading-relaxed text-paper"
              >
                {message.text}
              </div>
            ) : (
              <div
                key={message.id}
                className="max-w-[92%] rounded-2xl rounded-bl-sm bg-cream px-4 py-2.5 text-sm leading-relaxed text-ink-soft"
              >
                {message.text}
              </div>
            ),
          )}

          {loading ? (
            <div className="flex w-16 items-center gap-1 rounded-2xl rounded-bl-sm bg-cream px-3 py-3">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:-0.2s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:-0.1s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
            </div>
          ) : null}
        </div>

        {showSuggestions ? (
          <div className="border-t border-sand px-4 py-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Comece por aqui
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => send(suggestion)}
                  className="rounded-full border border-sand bg-paper px-2.5 py-1.5 text-left text-[11px] leading-snug text-ink-soft transition-colors hover:border-gold-light hover:bg-cream"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <form
          className="border-t border-sand p-3"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <div className="flex items-end gap-2 rounded-xl border border-sand bg-paper p-2 focus-within:border-gold-light">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  send(input);
                }
              }}
              rows={2}
              placeholder="Ex.: missa de domingo, entrada alegre e comunhão suave…"
              className="max-h-32 min-h-[2.5rem] flex-1 resize-none bg-transparent px-1.5 py-1.5 text-sm text-ink placeholder:text-muted focus:outline-none"
              disabled={loading}
              aria-label="Descreva o medley"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn btn-gold h-9 w-9 shrink-0 p-0 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Enviar"
            >
              <IconArrowRight className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 px-1 text-[10px] text-muted">
            Enter envia · Shift + Enter quebra linha. Você pode refinar depois: “troca a segunda”,
            “mais lento”, “menos músicas”.
          </p>
        </form>

        {error ? (
          <div className="border-t border-red-200 bg-red-50 px-4 py-2.5 text-[11px] leading-relaxed text-red-800">
            {error}
          </div>
        ) : null}
      </div>

      {/* Resultado */}
      <div className="lg:sticky lg:top-24">
        {medley ? (
          <div className="space-y-3">
            <MedleyPlan medley={medley} />
            <p className="flex items-center gap-2 px-1 text-[11px] text-muted">
              <IconWand className="h-3.5 w-3.5 text-gold" />
              Quer ajustar? Continue a conversa — o próximo pedido substitui este plano.
            </p>
          </div>
        ) : (
          <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-gold">
              <IconWand className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-display text-2xl">Seu medley aparece aqui</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Conte o momento, o tema e o clima. O assistente devolve a sequência com tons,
              andamentos, transições e o tempo estimado.
            </p>
            <div className="mt-6 grid w-full max-w-sm gap-2 text-left">
              {[
                "Escolhe músicas do catálogo",
                "Sugere tons e modulações",
                "Entrega cifra e só letra",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-lg bg-cream/70 px-3 py-2 text-[12px] text-ink-soft">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-forest text-[9px] font-bold text-paper">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
