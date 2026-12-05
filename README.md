# CifraViva

Cifras, letras e medleys para músicos de igreja — católicos e protestantes no mesmo repertório.

O site reúne o catálogo, transpõe e sugere capotraste, monta medleys por conversa (com IA opcional ou planejador local) e entrega cada música cifrada ou só com a letra, pronta para imprimir.

## Rodando localmente

Requisitos: Node.js 20+ e npm.

```powershell
npm install
npm run dev
```

Abra http://localhost:3000. No Windows, se o PowerShell bloquear `npm`, use `npm.cmd`.

Build de produção:

```powershell
npm run build
npm start
```

## O que está pronto

- **Repertório** (`/musicas`): busca instantânea por título, autor e tema, filtros por tradição (católico, protestante, comum) e tags.
- **Cifra** (`/musicas/[slug]`): transposição por meio tom, sugestão de capotraste, modo só letra, tamanho de fonte, copiar e imprimir. Metadados e JSON-LD para busca.
- **Medley** (`/medley`): conversa em linguagem natural; o assistente devolve sequência, tons, andamentos, transições, tempo estimado e roteiro de palco. O resultado fica salvo e ganha uma página própria (`/medley/[id]`) com todas as cifras transpostas.
- **Adicionar cifra** (`/adicionar`): formulário ChordPro com pré-visualização e harmonização de letra por IA.
- **Configuração de IA** (`/ia`): status do modo atual, passo a passo e provedores compatíveis.
- **Sobre** (`/sobre`): direitos autorais, organização do catálogo e privacidade.
- `sitemap.xml`, `robots.txt` e página 404.

## Catálogo

O catálogo inicial tem 41 músicas: dois textos litúrgicos latinos (`Pange Lingua` e `Ave Maria`) e 39 hinos protestantes históricos em domínio público — 25 em português e 14 em inglês. Dezesseis vêm do **Cantor Cristão** (1891), transcritos do Wikisource. Nove formam a coleção **Brasil**: textos em português de **Frida Vingren** na Harpa Cristã (falecida em 1940), versões e um hino original de **João Gomes da Rocha** no Salmos e Hinos (falecido em 1947) e uma oração pela pátria de **William Edwin Entzminger** (falecido em 1930). Os outros 14 são textos originais em inglês de hinários tradicionais. As harmonizações e cifras foram editoradas para o CifraViva; letra, tradução e autoria aparecem no campo `source` de cada música.

Não é possível reunir “todas as músicas protestantes”: existem milhões de composições e boa parte do repertório moderno é protegida por direito autoral. Em vez de inventar letras ou publicar conteúdo sem licença, o projeto começa por uma seleção verificável de domínio público e cresce por contribuição, sempre com a fonte declarada. Hinos como “Sou Feliz com Jesus”, “Coroai”, “Noite de Paz”, “Ressurgiu” e “Ebenézer” estão no catálogo com texto histórico. A coleção Brasil traz autores que escreveram ou verteram hinos no país e já estão em domínio público; louvores brasileiros contemporâneos entram apenas com autorização expressa de autores ou editoras.

## IA opcional

Sem chave, tudo funciona: o **planejador local** interpreta momento, tema, clima, quantidade e duração e monta o medley de forma determinística. Pedidos que citam Brasil, hinódia brasileira, Harpa Cristã, Frida Vingren, João Gomes da Rocha ou Cantor Cristão são restritos à coleção Brasil. O selo no chat mostra `modo local`.

Para ativar a IA generativa, crie `.env.local` a partir de `.env.example`:

```env
AI_BASE_URL=https://api.openai.com/v1
AI_API_KEY=sua-chave
AI_MODEL=gpt-4o-mini
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Qualquer provedor compatível com `/chat/completions` serve (OpenAI, Groq, Gemini, OpenRouter, Ollama). Reinicie o `npm run dev` depois de alterar. A chave fica só no servidor; as rotas de API nunca a expõem ao navegador. `NEXT_PUBLIC_SITE_URL` alimenta sitemap, robots e Open Graph — troque pelo domínio em produção.

Se o provedor falhar, o medley cai automaticamente no planejador local e mostra um aviso na interface.

## Estrutura

```
app/                 rotas (App Router) e API
components/          UI (header, cards, cifra, chat, formulários)
lib/music.ts         notas, tons, transposição, capotraste, duração
lib/chordpro.ts      parser e transformação ChordPro
lib/medley.ts        planejador local + chamada de IA
lib/songs.ts         leitura, busca e gravação do catálogo
lib/medleys.ts       persistência dos medleys
data/songs.json      catálogo de hinos em domínio público
data/medleys.json    medleys gerados
```

O catálogo usa arquivos JSON com escrita atômica para rodar sem dependências nativas. Para produção com vários usuários, migre `lib/songs.ts` e `lib/medleys.ts` para Postgres/Supabase mantendo a mesma interface.

## Formato ChordPro

Acordes entre colchetes, colados na sílaba onde entram:

```
{comment: Verso 1}
[G]Santo é o Se[D]nhor
[Em]Toda a cria[C]ção
```

`{comment: …}` cria títulos de seção. Uma linha só de acordes vira introdução instrumental. O parser aceita texto fora de acordes, acordes compostos (`F#m7/C#`) e ignora diretivas desconhecidas.

## Direitos autorais

Letras e composições são obras protegidas. O catálogo deste projeto usa hinos históricos em domínio público, com fonte e tradução creditadas, e cifras editoradas pelo CifraViva. Ao publicar uma cifra, o usuário declara ter direito de usá-la. O CifraViva não substitui licenças de execução/reprodução (CCLI, ECAD e similares) — veja `/sobre`.

## Limitações conhecidas

- Persistência em JSON é adequada para demonstração e uso de uma comunidade pequena; não é multi-instância.
- A harmonização por IA é uma proposta: revise os acordes antes de publicar.
- Não há autenticação nem moderação de contribuições.
