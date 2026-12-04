"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChordSheet } from "./chord-sheet";
import { IconArrowRight, IconCheck, IconSparkles, IconWand } from "./icons";
import type { Category } from "@/lib/types";

const KEYS = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B", "Am", "Bm", "Cm", "Dm", "Em", "Fm", "Gm"];
const METERS = ["4/4", "3/4", "6/8", "2/4", "12/8"];

const EXAMPLE = `{comment: Verso 1}
[G]Escreva a letra com os acordes entre colchetes
[D]Bem colados na sílaba onde entram
[Em]Cada linha pode ter vários [C]acordes`;

export function AddSongForm() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [category, setCategory] = useState<Category>("comum");
  const [key, setKey] = useState("G");
  const [bpm, setBpm] = useState("72");
  const [meter, setMeter] = useState("4/4");
  const [language, setLanguage] = useState<"pt" | "la" | "en">("pt");
  const [tags, setTags] = useState("");
  const [source, setSource] = useState("");
  const [notes, setNotes] = useState("");
  const [chordpro, setChordpro] = useState("");

  const [lyrics, setLyrics] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedSlug, setSavedSlug] = useState<string | null>(null);

  const preview = useMemo(() => (chordpro.trim() ? chordpro : EXAMPLE), [chordpro]);

  async function harmonize() {
    if (lyrics.trim().length < 30) {
      setError("Cole a letra completa (pelo menos algumas linhas) para a IA harmonizar.");
      return;
    }
    setAiLoading(true);
    setError("");
    try {
      const response = await fetch("/api/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "chordify", lyrics, key }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Não foi possível harmonizar.");
      setChordpro(data.chordpro);
      if (!title.trim()) setTitle("Nova música");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Erro ao harmonizar a letra.");
    } finally {
      setAiLoading(false);
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/songs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          artist,
          category,
          key,
          bpm: Number(bpm),
          meter,
          language,
          tags,
          source,
          notes,
          chordpro,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Não foi possível salvar.");
      setSavedSlug(data.song.slug as string);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Erro ao salvar a cifra.");
    } finally {
      setSaving(false);
    }
  }

  if (savedSlug) {
    return (
      <div className="card mx-auto max-w-xl p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest text-paper">
          <IconCheck className="h-6 w-6" />
        </span>
        <h2 className="mt-4 font-display text-2xl">Cifra publicada no repertório.</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Ela já aparece na busca e pode ser usada em qualquer medley montado a partir de agora.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href={`/musicas/${savedSlug}`} className="btn btn-primary">
            Abrir cifra
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setSavedSlug(null);
              setTitle("");
              setArtist("");
              setChordpro("");
              setLyrics("");
              setTags("");
              setSource("");
              setNotes("");
            }}
            className="btn btn-outline"
          >
            Adicionar outra
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
      <div className="space-y-6">
        <div className="card space-y-4 p-5 md:p-6">
          <h2 className="font-display text-xl">Dados da música</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="title" className="label">Título *</label>
              <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="Ex.: Santo é o Senhor" required />
            </div>
            <div>
              <label htmlFor="artist" className="label">Autor / compositor</label>
              <input id="artist" value={artist} onChange={(e) => setArtist(e.target.value)} className="input" placeholder="Quem compôs ou onde circula" />
            </div>
            <div>
              <label htmlFor="category" className="label">Tradição</label>
              <select id="category" value={category} onChange={(e) => setCategory(e.target.value as Category)} className="input">
                <option value="comum">Comum às igrejas</option>
                <option value="catolico">Católico</option>
                <option value="protestante">Protestante</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="key" className="label">Tom</label>
                <select id="key" value={key} onChange={(e) => setKey(e.target.value)} className="input">
                  {KEYS.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="bpm" className="label">BPM</label>
                <input id="bpm" type="number" min={30} max={240} value={bpm} onChange={(e) => setBpm(e.target.value)} className="input" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="meter" className="label">Compasso</label>
                <select id="meter" value={meter} onChange={(e) => setMeter(e.target.value)} className="input">
                  {METERS.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="language" className="label">Idioma</label>
                <select id="language" value={language} onChange={(e) => setLanguage(e.target.value as "pt" | "la" | "en")} className="input">
                  <option value="pt">Português</option>
                  <option value="la">Latim</option>
                  <option value="en">Inglês</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="tags" className="label">Tags (separadas por vírgula)</label>
              <input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} className="input" placeholder="adoração, comunhão, páscoa" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="source" className="label">Fonte / direitos</label>
              <input id="source" value={source} onChange={(e) => setSource(e.target.value)} className="input" placeholder="Ex.: domínio público, CCLI nº …, autorização do autor" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="label">Observações de arranjo</label>
              <input id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="input" placeholder="Ex.: começar só com violão, subir no refrão" />
            </div>
          </div>
        </div>

        <div className="card p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl">Cifra em ChordPro *</h2>
              <p className="mt-1 text-[12px] text-muted">
                Acordes entre colchetes, colados na sílaba: <code className="rounded bg-cream px-1">[G]Santo é o Se[D]nhor</code>
              </p>
            </div>
            <details className="relative">
              <summary className="btn btn-outline h-8 cursor-pointer text-xs">Como escrever</summary>
              <div className="mt-2 w-72 rounded-lg border border-sand bg-paper p-3 text-[12px] leading-relaxed text-ink-soft shadow-lg">
                <p><code className="text-gold">[C]</code> antes da sílaba onde o acorde entra.</p>
                <p className="mt-1.5"><code className="text-gold">{"{comment: Refrão}"}</code> cria um título de seção.</p>
                <p className="mt-1.5"><code className="text-gold">[G] [D] [Em]</code> sozinho na linha vira intro instrumental.</p>
              </div>
            </details>
          </div>

          <textarea
            id="chordpro"
            value={chordpro}
            onChange={(e) => setChordpro(e.target.value)}
            rows={14}
            className="input mt-4 font-mono text-[13px] leading-relaxed"
            placeholder={EXAMPLE}
            required
          />

          <details className="mt-4 rounded-xl border border-dashed border-gold-light/70 bg-cream/40 p-4">
            <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink">
              <IconSparkles className="h-4 w-4 text-gold" />
              Tenho só a letra — harmonizar com IA
            </summary>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              Cole a letra sem acordes. A IA devolve uma proposta de cifra no tom escolhido, que
              você pode revisar antes de publicar.{" "}
              <Link href="/ia" className="font-semibold text-gold underline">
                Como ativar a IA
              </Link>
              .
            </p>
            <textarea
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              rows={7}
              className="input mt-3 text-[13px] leading-relaxed"
              placeholder="Cole aqui a letra da música…"
            />
            <button
              type="button"
              onClick={harmonize}
              disabled={aiLoading}
              className="btn btn-gold mt-3 disabled:opacity-50"
            >
              <IconWand className="h-4 w-4" />
              {aiLoading ? "Harmonizando…" : "Gerar cifra com IA"}
            </button>
          </details>
        </div>

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={saving} className="btn btn-primary disabled:opacity-50">
            {saving ? "Publicando…" : "Publicar cifra"}
          </button>
          <p className="text-[11px] leading-relaxed text-muted">
            Ao publicar, confirme que você tem direito de usar esta letra. Veja{" "}
            <Link href="/sobre" className="font-semibold text-gold underline">direitos autorais</Link>.
          </p>
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24">
        <div className="card overflow-hidden">
          <div className="border-b border-sand bg-cream/50 px-5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Pré-visualização</p>
            <p className="font-display text-lg">{title || "Título da música"}</p>
            <p className="text-[11px] text-muted">{artist || "Autor"} · {key} · {bpm} bpm</p>
          </div>
          <div className="max-h-[28rem] overflow-y-auto px-5 py-5">
            <ChordSheet chordpro={preview} />
          </div>
        </div>

        <div className="rounded-xl border border-forest/15 bg-forest p-5 text-paper">
          <h2 className="font-display text-lg">Antes de publicar</h2>
          <ul className="mt-3 space-y-2 text-[12px] leading-relaxed text-paper/75">
            <li>Revise a pré-visualização: os acordes devem cair sobre a sílaba certa.</li>
            <li>Confira o tom (o transpositor ajusta depois, mas o original deve estar correto).</li>
            <li>Prefira letras próprias, domínio público ou com licença da comunidade.</li>
          </ul>
        </div>
      </aside>
    </form>
  );
}
