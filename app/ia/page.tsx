import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight, IconCheck, IconSparkles, IconWand } from "@/components/icons";
import { isAIEnabled } from "@/lib/medley";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Como a IA funciona",
  description:
    "O CifraViva funciona sem chave de IA. Saiba como ativar a IA generativa, quais provedores usar e o que é enviado.",
};

export default function IAPage() {
  const enabled = isAIEnabled();
  const baseUrl = process.env.AI_BASE_URL || "https://api.openai.com/v1";
  const model = process.env.AI_MODEL || "gpt-4o-mini";

  return (
    <div className="container-page py-10 md:py-14">
      <header className="max-w-2xl">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
          <IconSparkles className="h-4 w-4" />
          Inteligência artificial
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
          A IA ajuda. O músico decide.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          O CifraViva tem duas camadas: um planejador local, que monta medleys coerentes sozinho, e
          uma camada de IA generativa opcional, que entende pedidos em linguagem natural e escreve
          transições com mais sensibilidade.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          O padrão do projeto é a API da OpenAI com o modelo <code className="rounded bg-cream px-1">gpt-4o-mini</code>.
          Não há fornecedor obrigatório: o administrador pode apontar para qualquer serviço
          compatível com <code className="rounded bg-cream px-1">/chat/completions</code>.
        </p>
      </header>

      <div className={`mt-8 card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${enabled ? "border-forest/25" : ""}`}>
        <div className="flex items-start gap-3">
          <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${enabled ? "bg-forest text-paper" : "bg-cream text-gold"}`}>
            {enabled ? <IconCheck className="h-5 w-5" /> : <IconWand className="h-5 w-5" />}
          </span>
          <div>
            <p className="font-semibold">
              {enabled ? "IA generativa ativa" : "Modo local ativo"}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">
              {enabled
                ? `Provedor: ${baseUrl} · modelo: ${model}.`
                : "O site funciona por completo sem chave. Para ativar a IA, siga os passos abaixo."}
            </p>
          </div>
        </div>
        <Link href="/medley" className="btn btn-primary shrink-0">
          Testar no medley
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-display text-2xl">O que a IA faz</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span><strong className="font-semibold text-ink">Conversa e sugestão.</strong> Interpreta tema, momento, tradição e clima para escolher o repertório.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span><strong className="font-semibold text-ink">Medley completo.</strong> Devolve a sequência com tom, andamento, transições e tempo estimado.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span><strong className="font-semibold text-ink">Cifra ou letra.</strong> Abre cada música cifrada e transposta, ou só a letra para quem canta.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span><strong className="font-semibold text-ink">Harmonização.</strong> Na página de adicionar cifra, a IA propõe acordes para uma letra que você já tem.</span>
            </li>
          </ul>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-2xl">O que ela não faz</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
              <span>Não inventa músicas fora do catálogo. O medley usa apenas as cifras publicadas.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
              <span>Não substitui o ouvido de quem lidera o louvor. Sempre revise tons e transições.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
              <span>Não publica letras de terceiros por você. Direitos autorais são responsabilidade de quem envia.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
              <span>Não guarda a sua chave no navegador. A chamada acontece só no servidor.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl md:text-3xl">Como ativar em três passos</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["1", "Crie uma chave", "Escolha um provedor compatível com a API da OpenAI e gere uma chave."],
            ["2", "Preencha o .env.local", "Copie o arquivo .env.example, informe a URL, a chave e o modelo."],
            ["3", "Reinicie o site", "Pare e rode npm run dev de novo. O selo “IA ativa” aparece no medley."],
          ].map(([step, title, description]) => (
            <div key={step} className="card p-5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest font-mono text-xs font-bold text-paper">
                {step}
              </span>
              <h3 className="mt-3 font-display text-lg">{title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{description}</p>
            </div>
          ))}
        </div>

        <div className="card mt-6 overflow-hidden">
          <div className="border-b border-sand bg-cream/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted">
            .env.local
          </div>
          <pre className="overflow-x-auto px-5 py-4 text-[12px] leading-relaxed text-ink-soft">
{`AI_BASE_URL=https://api.openai.com/v1
AI_API_KEY=sua-chave-aqui
AI_MODEL=gpt-4o-mini`}
          </pre>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl md:text-3xl">Provedores compatíveis</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Qualquer serviço com endpoint <code className="rounded bg-cream px-1">/chat/completions</code> funciona.
          Planos gratuitos mudam com o tempo — confira os limites atuais em cada site.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-sand text-[11px] uppercase tracking-wider text-muted">
                <th className="py-2 pr-4 font-semibold">Provedor</th>
                <th className="py-2 pr-4 font-semibold">AI_BASE_URL</th>
                <th className="py-2 font-semibold">Modelo de exemplo</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {[
                ["OpenAI", "https://api.openai.com/v1", "gpt-4o-mini"],
                ["Groq", "https://api.groq.com/openai/v1", "llama-3.3-70b-versatile"],
                ["Google Gemini", "https://generativelanguage.googleapis.com/v1beta/openai", "gemini-2.5-flash"],
                ["OpenRouter", "https://openrouter.ai/api/v1", "modelo/da-lista"],
                ["Ollama (local)", "http://localhost:11434/v1", "llama3.1"],
              ].map(([provider, url, modelName]) => (
                <tr key={provider} className="border-b border-sand/60">
                  <td className="py-3 pr-4 font-semibold text-ink">{provider}</td>
                  <td className="py-3 pr-4 font-mono text-[12px]">{url}</td>
                  <td className="py-3 font-mono text-[12px]">{modelName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-forest/15 bg-forest p-6 text-paper md:p-8">
        <h2 className="font-display text-2xl">Privacidade, em uma frase</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-paper/75">
          Quando a IA está ativa, a sua descrição do medley e o catálogo de músicas são enviados ao
          provedor que você configurou. Nada é enviado quando o modo local está ativo. Não inclua
          dados pessoais ou sensíveis nas descrições.
        </p>
        <Link href="/sobre#privacidade" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-light hover:underline">
          Ler a política completa
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
