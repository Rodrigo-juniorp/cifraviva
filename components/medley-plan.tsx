import Link from "next/link";
import type { Medley } from "@/lib/types";
import { formatDuration } from "@/lib/music";
import { IconArrowRight, IconClock, IconSparkles } from "./icons";

export function MedleyPlan({ medley, showLink = true }: { medley: Medley; showLink?: boolean }) {
  return (
    <div className="card overflow-hidden">
      <div className="border-b border-sand bg-gradient-to-br from-forest to-forest-light px-5 py-4 text-paper">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge border-paper/20 bg-paper/10 text-paper">
            <IconSparkles className="h-3 w-3" />
            {medley.mode === "ia" ? "modo IA" : "modo local"}
          </span>
          <span className="badge border-paper/20 bg-paper/10 text-paper">
            <IconClock className="h-3 w-3" />
            {formatDuration(medley.totalSeconds)}
          </span>
          {medley.themeTags.slice(0, 3).map((tag) => (
            <span key={tag} className="badge border-paper/20 bg-paper/10 text-paper">
              {tag}
            </span>
          ))}
        </div>
        <h2 className="mt-3 font-display text-2xl leading-tight">{medley.title}</h2>
        {medley.summary ? <p className="mt-1 text-sm leading-relaxed text-paper/75">{medley.summary}</p> : null}
      </div>

      <div className="divide-y divide-sand/70">
        {medley.sections.map((section, index) => (
          <div key={`${section.songSlug}-${index}`} className="px-5 py-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream font-mono text-[11px] font-bold text-gold">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-clay">
                    {section.role}
                  </span>
                  <span className="text-[11px] text-muted">·</span>
                  <span className="font-mono text-[11px] font-bold text-gold">{section.key}</span>
                  <span className="text-[11px] text-muted">· {section.bpm} bpm · {formatDuration(section.seconds)}</span>
                </div>
                <p className="mt-0.5 font-semibold leading-snug text-ink">{section.title}</p>
                {section.transition ? (
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">{section.transition}</p>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      {medley.script.length > 0 ? (
        <div className="border-t border-sand bg-cream/50 px-5 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            Roteiro de palco
          </p>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink-soft">
            {medley.script.map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {medley.notice ? (
        <div className="border-t border-amber-200 bg-amber-50 px-5 py-3 text-[12px] leading-relaxed text-amber-900">
          {medley.notice}
        </div>
      ) : null}

      {showLink ? (
        <div className="border-t border-sand px-5 py-4">
          <Link href={`/medley/${medley.id}`} className="btn btn-primary w-full">
            Abrir medley cifrado
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
