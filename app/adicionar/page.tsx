import type { Metadata } from "next";
import { AddSongForm } from "@/components/add-song-form";

export const metadata: Metadata = {
  title: "Adicionar cifra",
  description:
    "Publique uma cifra no repertório do CifraViva. Cole a letra com acordes ou peça à IA para harmonizar.",
};

export default function AddSongPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Contribua</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Adicionar cifra</h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          Tem uma música que a sua comunidade canta e ainda não está aqui? Publique a cifra. Ela
          fica disponível na busca e entra no repertório dos medleys.
        </p>
      </header>

      <div className="mt-8">
        <AddSongForm />
      </div>
    </div>
  );
}
