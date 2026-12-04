import Link from "next/link";
import { IconArrowRight, IconMusic } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-gold">
        <IconMusic className="h-7 w-7" />
      </span>
      <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-gold">404</p>
      <h1 className="mt-2 font-display text-4xl">Essa cifra não está no repertório.</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        O endereço pode ter mudado ou a música ainda não foi publicada. Volte ao catálogo ou peça
        um medley ao assistente.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/musicas" className="btn btn-primary">
          Ver repertório
          <IconArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/medley" className="btn btn-outline">
          Montar medley
        </Link>
      </div>
    </div>
  );
}
