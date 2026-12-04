"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SongCard } from "./song-card";
import { IconSearch } from "./icons";
import { CATEGORY_LABELS, type Category, type SongListItem } from "@/lib/types";

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

const CATEGORIES: Array<Category | "todas"> = ["todas", "comum", "catolico", "protestante"];

export function SongLibrary({
  songs,
  initialQuery = "",
  initialCategory = "todas",
  initialTag = "",
}: {
  songs: SongListItem[];
  initialQuery?: string;
  initialCategory?: Category | "todas";
  initialTag?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category | "todas">(initialCategory);
  const [tag, setTag] = useState(initialTag);

  const counts = useMemo(() => {
    const result: Record<string, number> = { todas: songs.length };
    for (const item of songs) {
      result[item.category] = (result[item.category] ?? 0) + 1;
    }
    return result;
  }, [songs]);

  const topTags = useMemo(() => {
    const map = new Map<string, number>();
    for (const song of songs) {
      for (const item of song.tags) map.set(item, (map.get(item) ?? 0) + 1);
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 10)
      .map(([value]) => value);
  }, [songs]);

  const filtered = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);

    return songs.filter((song) => {
      if (category !== "todas" && song.category !== category) return false;
      if (tag && !song.tags.includes(tag)) return false;
      if (terms.length === 0) return true;

      const meta = normalize(`${song.title} ${song.artist} ${song.tags.join(" ")}`);
      const haystack = normalize(
        `${song.title} ${song.artist} ${song.tags.join(" ")} ${CATEGORY_LABELS[song.category]}`,
      );
      return terms.every((term) => haystack.includes(term)) && terms.some((term) => meta.includes(term));
    });
  }, [songs, query, category, tag]);

  const hasFilters = query.trim() !== "" || category !== "todas" || tag !== "";

  function clear() {
    setQuery("");
    setCategory("todas");
    setTag("");
  }

  return (
    <div>
      <div className="card p-4 md:p-5">
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
            <IconSearch className="h-4 w-4" />
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busque por título, autor ou tema…"
            className="input h-11 pl-10"
            aria-label="Buscar no repertório"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === item
                  ? "bg-forest text-paper"
                  : "border border-sand bg-paper text-ink-soft hover:border-gold-light"
              }`}
              aria-pressed={category === item}
            >
              {item === "todas" ? "Todas" : CATEGORY_LABELS[item]}
              <span className={`ml-1.5 ${category === item ? "text-paper/60" : "text-muted"}`}>
                {counts[item] ?? 0}
              </span>
            </button>
          ))}

          {hasFilters ? (
            <button type="button" onClick={clear} className="ml-auto text-xs font-semibold text-gold hover:underline">
              Limpar filtros
            </button>
          ) : null}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {topTags.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag((current) => (current === item ? "" : item))}
              className={`rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                tag === item
                  ? "bg-gold text-paper"
                  : "bg-cream/80 text-ink-soft hover:bg-cream"
              }`}
              aria-pressed={tag === item}
            >
              #{item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-baseline justify-between">
        <p className="text-sm text-muted">
          <span className="font-semibold text-ink">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "cifra encontrada" : "cifras encontradas"}
        </p>
        <Link href="/adicionar" className="text-xs font-semibold text-gold hover:underline">
          + Adicionar cifra
        </Link>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((song) => (
            <SongCard key={song.slug} song={song} />
          ))}
        </div>
      ) : (
        <div className="card mt-4 flex flex-col items-center gap-3 px-6 py-14 text-center">
          <p className="font-display text-xl">Nenhuma cifra com esses filtros.</p>
          <p className="max-w-sm text-sm text-muted">
            Tente outro termo ou limpe os filtros. Se a música ainda não existe aqui, você pode
            adicioná-la ao repertório.
          </p>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={clear} className="btn btn-outline">
              Limpar filtros
            </button>
            <Link href="/adicionar" className="btn btn-primary">
              Adicionar cifra
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
