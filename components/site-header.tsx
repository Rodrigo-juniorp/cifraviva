import Link from "next/link";
import { IconMenu, IconMusic } from "./icons";

const links = [
  { href: "/musicas", label: "Músicas" },
  { href: "/medley", label: "Medley com IA" },
  { href: "/adicionar", label: "Adicionar cifra" },
  { href: "/ia", label: "Configurar IA" },
];

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-sand/70 bg-paper/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="CifraViva — início">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-gold-light shadow-sm">
            <IconMusic className="h-5 w-5" />
          </span>
          <span className="font-display text-xl tracking-tight text-ink">
            Cifra<span className="text-gold">Viva</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {links.slice(0, 3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-cream hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/medley" className="btn btn-primary hidden sm:inline-flex">
            Montar medley
          </Link>

          <details className="group relative md:hidden">
            <summary
              className="btn btn-outline h-9 w-9 cursor-pointer list-none p-0 [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menu"
            >
              <IconMenu className="h-4.5 w-4.5" />
            </summary>
            <nav
              className="absolute right-0 mt-2 w-56 rounded-xl border border-sand bg-paper p-2 shadow-xl"
              aria-label="Menu"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-soft hover:bg-cream hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
