import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSongBySlug, getAllSongs } from "@/lib/songs";
import { SongViewer } from "@/components/song-viewer";
import { CategoryBadge } from "@/components/category-badge";
import { IconArrowRight, IconClock, IconMusic } from "@/components/icons";
import { CATEGORY_LABELS } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const song = getSongBySlug(slug);
  if (!song) return { title: "Cifra não encontrada" };

  return {
    title: `${song.title} — cifra e letra`,
    description: `Cifra de ${song.title} (${song.artist}) no tom de ${song.key}, ${song.bpm} bpm. Transponha, veja o capotraste e imprima.`,
    openGraph: {
      title: `${song.title} — cifra`,
      description: `${song.artist} · tom ${song.key}`,
    },
  };
}

export default async function SongPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const song = getSongBySlug(slug);
  if (!song) notFound();

  const related = getAllSongs()
    .filter((item) => item.slug !== song.slug)
    .map((item) => ({
      song: item,
      score:
        item.tags.filter((tag) => song.tags.includes(tag)).length +
        (item.category === song.category ? 1 : 0),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.song);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicComposition",
    name: song.title,
    composer: { "@type": "Person", name: song.artist },
    inLanguage: song.language === "la" ? "la" : song.language === "en" ? "en" : "pt-BR",
    genre: song.tags.slice(0, 3).join(", "),
  };

  return (
    <div className="container-page py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="no-print flex flex-wrap items-center gap-2 text-xs text-muted" aria-label="Trilha">
        <Link href="/musicas" className="hover:text-gold">Músicas</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/musicas?categoria=${song.category}`} className="hover:text-gold">
          {CATEGORY_LABELS[song.category]}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink-soft">{song.title}</span>
      </nav>

      <header className="mt-5 flex flex-col gap-4 border-b border-sand pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={song.category} />
            <span className="badge">
              {song.language === "la" ? "Latim" : song.language === "en" ? "Inglês" : "Português"}
            </span>
          </div>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{song.title}</h1>
          <p className="mt-2 text-base text-muted">{song.artist}</p>
        </div>

        <dl className="no-print flex flex-wrap gap-2 text-xs">
          <div className="rounded-lg border border-sand bg-paper px-3 py-2">
            <dt className="text-[10px] uppercase tracking-wider text-muted">Tom original</dt>
            <dd className="mt-0.5 font-mono text-sm font-bold text-gold">{song.key}</dd>
          </div>
          <div className="rounded-lg border border-sand bg-paper px-3 py-2">
            <dt className="text-[10px] uppercase tracking-wider text-muted">Andamento</dt>
            <dd className="mt-0.5 font-semibold">{song.bpm} bpm</dd>
          </div>
          <div className="rounded-lg border border-sand bg-paper px-3 py-2">
            <dt className="text-[10px] uppercase tracking-wider text-muted">Compasso</dt>
            <dd className="mt-0.5 font-semibold">{song.meter}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div>
          <SongViewer song={song} />
        </div>

        <aside className="no-print space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <h2 className="flex items-center gap-2 font-display text-lg">
              <IconMusic className="h-4 w-4 text-gold" />
              Sobre esta música
            </h2>
            {song.notes ? (
              <p className="prose-note mt-3">{song.notes}</p>
            ) : (
              <p className="prose-note mt-3">Sem observações de arranjo para esta cifra.</p>
            )}

            {song.source ? (
              <p className="mt-4 border-t border-sand pt-3 text-[11px] leading-relaxed text-muted">
                <span className="font-semibold uppercase tracking-wider">Fonte: </span>
                {song.source}
              </p>
            ) : null}
          </div>

          <div className="card p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Tags</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {song.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/musicas?tag=${encodeURIComponent(tag)}`}
                  className="rounded-full bg-cream px-2.5 py-1 text-[11px] text-ink-soft transition-colors hover:bg-sand"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-forest/15 bg-forest p-5 text-paper">
            <h2 className="flex items-center gap-2 font-display text-lg">
              <IconClock className="h-4 w-4 text-gold-light" />
              No palco
            </h2>
            <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-paper/75">
              <li>Ajuste o tom com − / + e o capotraste sem perder a cifra.</li>
              <li>Ative “Só letra” para quem canta e imprima uma via limpa.</li>
              <li>Use “Zerar” para voltar ao tom original rapidamente.</li>
            </ul>
          </div>

          {related.length > 0 ? (
            <div className="card p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Pode combinar com
              </h2>
              <ul className="mt-3 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/musicas/${item.slug}`}
                      className="group flex items-start justify-between gap-3"
                    >
                      <span>
                        <span className="block text-sm font-semibold leading-snug group-hover:text-gold">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-muted">
                          {item.artist} · {item.key}
                        </span>
                      </span>
                      <span className="mt-1 shrink-0 rounded bg-cream px-1.5 py-0.5 font-mono text-[10px] font-bold text-gold">
                        {item.key}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/medley"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
              >
                Montar um medley com estas
                <IconArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
