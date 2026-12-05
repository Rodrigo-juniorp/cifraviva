import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Sobre, direitos autorais e privacidade",
  description:
    "Como o CifraViva trata letras, cifras e direitos autorais, e o que acontece com os seus dados.",
};

export default function AboutPage() {
  return (
    <div className="container-page py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Sobre</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">
          Um repertório a serviço da comunidade.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          O CifraViva nasceu para resolver uma cena comum: o músico da igreja precisa montar uma
          sequência que faça sentido, no tom certo, e ainda entregar a letra para quem canta. O
          site reúne cifras, transposição, capotraste e um assistente de medley.
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="font-display text-2xl">Direitos autorais</h2>
            <div className="prose-note mt-3 space-y-3">
              <p>
                Letras e composições musicais são obras protegidas por direito autoral. Publicar a
                letra de uma música de terceiros sem autorização não é permitido, mesmo em um site
                sem fins lucrativos. A execução pública em missas e cultos também pode exigir
                licenciamento, dependendo do país e do uso.
              </p>
              <p>
                No Brasil, o uso de repertório protegido costuma envolver órgãos de gestão coletiva
                e editoras. Igrejas e ministérios frequentemente contratam licenças próprias para
                reprodução de letras e projeção. O CifraViva não substitui essas licenças.
              </p>
              <p>
                O catálogo deste projeto reúne hinos históricos em domínio público, com autoria,
                tradução e fonte identificadas em cada música, além das cifras editoradas para o
                site. Não publicamos letras de composições protegidas sem autorização. Ao enviar
                uma cifra, você declara ter direito de usá-la.
              </p>
            </div>
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] leading-relaxed text-amber-900">
              Se você é autor ou titular e encontrou conteúdo indevido, entre em contato para
              remoção imediata.
            </div>
          </section>

          <section className="card p-6">
            <h2 className="font-display text-2xl">Como o catálogo é organizado</h2>
            <div className="prose-note mt-3 space-y-3">
              <p>
                Cada música pertence a uma tradição — católica, protestante ou comum às igrejas —
                e recebe tags de tema e momento: adoração, comunhão, penitencial, páscoa, salmo,
                mariano, entre outras. As tags alimentam a busca e o planejador de medley.
              </p>
              <p>
                A cifra é armazenada em formato ChordPro, com acordes entre colchetes. Isso permite
                transpor, sugerir capotraste e gerar a versão só letra sem perder a formatação.
              </p>
              <p>
                O catálogo inicial é uma seleção de 39 hinos protestantes históricos em domínio
                público — 25 em português e 14 em inglês — além de dois textos litúrgicos latinos.
                Dezesseis vêm do <em>Cantor Cristão</em>. Os outros nove formam a coleção{" "}
                <strong>Brasil</strong>, com textos em português de Frida Vingren na{" "}
                <em>Harpa Cristã</em>, versões e um hino original de João Gomes da Rocha no{" "}
                <em>Salmos e Hinos</em> e uma oração pela pátria de W. E. Entzminger. Não é “todas
                as músicas protestantes”: existem milhões de composições, e uma parte do repertório
                moderno é protegida. O critério é incluir apenas o que pode ser verificado e
                creditado, ampliando o catálogo por contribuição.
              </p>
            </div>
          </section>

          <section id="privacidade" className="card scroll-mt-24 p-6">
            <h2 className="font-display text-2xl">Privacidade</h2>
            <div className="prose-note mt-3 space-y-3">
              <p>
                O CifraViva não exige cadastro. As descrições de medley são processadas para gerar
                o plano e o resultado fica salvo apenas no armazenamento local do site para que
                você possa compartilhar o link.
              </p>
              <p>
                Com a IA ativa, o texto que você escreve e o catálogo de músicas são enviados ao
                provedor configurado pelo administrador do site. Sem chave de IA, nada sai do
                servidor: o planejador local é determinístico.
              </p>
              <p>
                Não envie informações pessoais, dados de saúde ou qualquer conteúdo sensível nas
                descrições de medley.
              </p>
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="rounded-xl border border-forest/15 bg-forest p-5 text-paper">
            <h2 className="font-display text-lg">Um pedido</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-paper/75">
              Antes de publicar uma cifra, confirme a origem da letra. Preferir material próprio,
              domínio público ou licenciado mantém o projeto saudável para todos.
            </p>
          </div>
          <Link href="/adicionar" className="btn btn-outline w-full">
            Adicionar uma cifra
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/ia" className="btn btn-ghost w-full">
            Como a IA funciona
          </Link>
        </aside>
      </div>
    </div>
  );
}
