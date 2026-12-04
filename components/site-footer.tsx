import Link from "next/link";
import { IconMusic } from "./icons";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-sand bg-cream/60">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-gold-light">
              <IconMusic className="h-4.5 w-4.5" />
            </span>
            <span className="font-display text-xl text-ink">
              Cifra<span className="text-gold">Viva</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
            Cifras, letras e medleys para quem canta na igreja. Um repertório que circula entre
            católicos e protestantes, com o cuidado de servir à comunidade e não ao palco.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Navegue</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li><Link href="/musicas" className="hover:text-gold">Todas as músicas</Link></li>
            <li><Link href="/musicas?categoria=catolico" className="hover:text-gold">Repertório católico</Link></li>
            <li><Link href="/musicas?categoria=protestante" className="hover:text-gold">Repertório protestante</Link></li>
            <li><Link href="/medley" className="hover:text-gold">Montar um medley</Link></li>
            <li><Link href="/adicionar" className="hover:text-gold">Adicionar uma cifra</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Sobre</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li><Link href="/ia" className="hover:text-gold">Como a IA funciona</Link></li>
            <li><Link href="/sobre" className="hover:text-gold">Direitos autorais</Link></li>
            <li><Link href="/sobre#privacidade" className="hover:text-gold">Privacidade</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand/80">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CifraViva. Feito para a igreja.</p>
          <p>
            Hinos históricos em domínio público, com cifras editoradas para a comunidade.
          </p>
        </div>
      </div>
    </footer>
  );
}
