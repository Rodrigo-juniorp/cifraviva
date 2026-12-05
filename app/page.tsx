import Link from "next/link";
import { ChordSheet } from "@/components/chord-sheet";
import { SongCard } from "@/components/song-card";
import { IconArrowRight, IconBook, IconChurch, IconSparkles, IconWand } from "@/components/icons";
import { getAllSongs } from "@/lib/songs";
import { isAIEnabled } from "@/lib/medley";
import { CATEGORY_DESCRIPTIONS, CATEGORY_LABELS, type Category } from "@/lib/types";

export const dynamic = "force-dynamic";

const SAMPLE = `{comment: Refrão}
[C]Santo, [G]santo, [D]santo é o Se[Em]nhor
[C]Céu e [G]terra cantam [D]seu louvor
[C]Glória ao [G]Pai, ao [D]Filho e ao Es[Em]pírito
[C]Hoje e [D]sempre, a[G]mém`;

const CATEGORIES: Category[] = ["catolico", "protestante", "comum"];

export default function HomePage() {
  const songs = getAllSongs();
  const aiEnabled = isAIEnabled();
  const featured = [
    "deus-vai-te-guiar",
    "coroai",
    "sou-feliz-com-jesus",
    "o-pao-da-vida",
    "ressurgiu",
    "amazing-grace",
  ]
    .map((slug) => songs.find((song) => song.slug === slug))
    .filter((song): song is NonNullable<typeof song> => Boolean(song));

  const counts = CATEGORIES.reduce<Record<Category, number>>(
    (accumulator, category) => {
      accumulator[category] = songs.filter((song) => song.category === category).length;
      return accumulator;
    },
    { catolico: 0, protestante: 0, comum: 0 },
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest text-paper">
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(60rem 32rem at 78% -10%, rgba(199,154,75,0.22), transparent 60%), radial-gradient(40rem 30rem at 10% 110%, rgba(44,83,71,0.9), transparent 65%)",
          }}
        />
        <div className="container-page relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              <span className="h-px w-8 bg-gold-light/70" />
              Cifras · Letras · Medleys
            </p>
            <h1 className="mt-5 max-w-xl font-display text-4xl leading-[1.06] md:text-6xl">
              Cante com a sua comunidade.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/75 md:text-lg">
              Um repertório que atravessa tradições: missa, culto, adoração e oração. Transponha
              na hora, ache o capotraste e peça à IA um medley que faça sentido para o seu
              momento.
            </p>

            <form action="/musicas" className="mt-8 flex max-w-lg gap-2">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  type="search"
                  name="q"
                  placeholder="Busque por música, autor ou tema…"
                  className="h-12 w-full rounded-xl border border-transparent bg-paper pl-10 pr-3 text-sm text-ink placeholder:text-muted focus:border-gold-light focus:outline-none"
                  aria-label="Buscar música"
                />
              </div>
              <button type="submit" className="btn btn-gold h-12 px-5">
                Buscar
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-paper/60">
              <span className="uppercase tracking-wider">Tente:</span>
              <Link href="/musicas?tag=adora%C3%A7%C3%A3o" className="rounded-full border border-paper/20 px-2.5 py-1 transition-colors hover:border-gold-light hover:text-gold-light">
                adoração
              </Link>
              <Link href="/musicas?tag=comunh%C3%A3o" className="rounded-full border border-paper/20 px-2.5 py-1 transition-colors hover:border-gold-light hover:text-gold-light">
                comunhão
              </Link>
              <Link href="/musicas?tag=p%C3%A1scoa" className="rounded-full border border-paper/20 px-2.5 py-1 transition-colors hover:border-gold-light hover:text-gold-light">
                páscoa
              </Link>
              <Link href="/musicas?tag=salmo" className="rounded-full border border-paper/20 px-2.5 py-1 transition-colors hover:border-gold-light hover:text-gold-light">
                salmos
              </Link>
              <Link href="/musicas?tag=brasil" className="rounded-full border border-paper/20 px-2.5 py-1 transition-colors hover:border-gold-light hover:text-gold-light">
                Brasil
              </Link>
            </div>
          </div>

          {/* Cartão de amostra */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rotate-2 rounded-2xl border border-gold-light/20 bg-paper/5" aria-hidden="true" />
            <div className="relative rounded-2xl bg-paper p-6 text-ink shadow-2xl md:p-7">
              <div className="mb-4 flex items-center justify-between border-b border-sand pb-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                    Cifra · Tom G
                  </p>
                  <p className="font-display text-lg">Cifra de exemplo</p>
                </div>
                <span className="badge badge-forest">Exemplo</span>
              </div>
              <ChordSheet chordpro={SAMPLE} />
              <div className="mt-5 flex items-center justify-between border-t border-sand pt-3 text-[11px] text-muted">
                <span>72 bpm · 4/4</span>
                <span className="font-semibold text-gold">transponha em 1 toque</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tradições */}
      <section className="container-page py-14 md:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Duas tradições, uma casa</p>
            <h2 className="mt-2 max-w-xl font-display text-3xl md:text-4xl">
              Repertório para toda a comunidade cristã.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
            O catálogo é organizado por tradição, mas as músicas são livres para circular. Um
            mesmo medley pode começar no hinário e terminar na missa.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/musicas?categoria=${category}`}
              className="card group flex flex-col gap-3 p-6 transition-all hover:-translate-y-0.5 hover:border-gold-light"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cream text-gold">
                {category === "catolico" ? (
                  <IconChurch className="h-5 w-5" />
                ) : category === "protestante" ? (
                  <IconBook className="h-5 w-5" />
                ) : (
                  <IconSparkles className="h-5 w-5" />
                )}
              </span>
              <div>
                <h3 className="font-display text-xl">{CATEGORY_LABELS[category]}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {CATEGORY_DESCRIPTIONS[category]}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-2 text-xs text-muted">
                <span>{counts[category]} cifras</span>
                <span className="inline-flex items-center gap-1 font-semibold text-gold">
                  Explorar <IconArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Destaques */}
      <section className="border-y border-sand bg-cream/40">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Para começar hoje</p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl">Cifras em destaque</h2>
            </div>
            <Link href="/musicas" className="btn btn-outline">
              Ver todas as {songs.length} cifras
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((song) => (
              <SongCard key={song.slug} song={song} />
            ))}
          </div>
        </div>
      </section>

      {/* Medley */}
      <section className="container-page py-14 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <IconWand className="h-4 w-4" />
              Medley com IA
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
              Converse. A IA monta o medley e entrega tudo cifrado.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
              Diga o tema, o momento da celebração, quantas músicas e o clima. O assistente
              escolhe o repertório, sugere os tons, escreve as transições e devolve a cifra
              completa — ou só a letra, para quem vai cantar.
            </p>
            <ol className="mt-7 space-y-4">
              {[
                ["Descreva o momento", "“Abertura festiva de culto, três louvores, terminando suave.”"],
                ["Receba o plano", "Sequência, tons, andamento, transições e tempo estimado."],
                ["Leve para o palco", "Cifra transposta, só letra e versão para imprimir."],
              ].map(([title, description], index) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest font-mono text-xs font-bold text-paper">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{title}</p>
                    <p className="text-sm leading-relaxed text-muted">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/medley" className="btn btn-primary mt-8">
              Montar meu medley
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mock do chat */}
          <div className="card overflow-hidden p-0 shadow-xl">
            <div className="flex items-center justify-between border-b border-sand bg-cream/60 px-5 py-3">
              <span className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-forest text-gold-light">
                  <IconSparkles className="h-3.5 w-3.5" />
                </span>
                Assistente de repertório
              </span>
              <span className="badge badge-forest">{aiEnabled ? "modo IA" : "modo local"}</span>
            </div>
            <div className="space-y-3 p-5">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-forest px-4 py-2.5 text-sm text-paper">
                Quero um medley de comunhão, bem contemplativo, com 3 músicas. Começa com violão
                e termina em silêncio.
              </div>
              <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-cream px-4 py-3 text-sm text-ink-soft">
                <p className="font-semibold text-ink">Medley de Comunhão · 10:30</p>
                <ul className="mt-2 space-y-1.5 text-[13px]">
                  <li><span className="font-mono text-gold">1.</span> Teu Coração Me Chama · C</li>
                  <li><span className="font-mono text-gold">2.</span> Salmo 23 · D</li>
                  <li><span className="font-mono text-gold">3.</span> No Silêncio Desta Noite · Em</li>
                </ul>
                <div className="mt-3 flex gap-2">
                  <span className="badge badge-gold">cifra pronta</span>
                  <span className="badge">só letra</span>
                </div>
              </div>
            </div>
            <div className="border-t border-sand px-4 py-3">
              <div className="flex items-center gap-2 rounded-xl border border-sand bg-paper px-3 py-2 text-sm text-muted">
                Refine: “deixa a segunda mais animada…”
                <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-lg bg-gold text-paper">
                  <IconArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa final */}
      <section className="container-page pb-16 md:pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-forest px-6 py-10 text-paper md:px-12 md:py-14">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(30rem 18rem at 90% 0%, rgba(199,154,75,0.25), transparent 60%)",
            }}
          />
          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="max-w-xl font-display text-3xl md:text-4xl">
                Sua próxima celebração começa com uma boa sequência.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-paper/70">
                Sem cadastro. Descreva o momento e receba um medley cifrado em segundos.
              </p>
            </div>
            <Link href="/medley" className="btn btn-gold shrink-0">
              Montar medley agora
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
