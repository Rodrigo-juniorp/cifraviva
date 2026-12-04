import Link from "next/link";
import type { SongListItem } from "@/lib/types";
import { CategoryBadge } from "./category-badge";
import { IconArrowRight } from "./icons";

export function SongCard({ song }: { song: SongListItem }) {
  return (
    <Link
      href={`/musicas/${song.slug}`}
      className="card group flex flex-col gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-gold-light hover:shadow-[0_10px_30px_-18px_rgba(120,85,20,0.45)]"
    >
      <div className="flex items-start justify-between gap-3">
        <CategoryBadge category={song.category} />
        <span className="rounded-md bg-cream px-2 py-1 font-mono text-xs font-bold text-gold">
          {song.key}
        </span>
      </div>

      <div>
        <h3 className="font-display text-lg leading-snug text-ink group-hover:text-forest">
          {song.title}
        </h3>
        <p className="mt-1 text-sm text-muted">{song.artist}</p>
      </div>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {song.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full bg-cream/80 px-2 py-0.5 text-[11px] text-ink-soft">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-sand/70 pt-3 text-xs text-muted">
        <span>{song.bpm} bpm · {song.meter}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-gold">
          Abrir cifra
          <IconArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
