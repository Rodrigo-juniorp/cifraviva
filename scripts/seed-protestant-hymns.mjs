/**
 * Acrescenta ao catálogo um conjunto de hinos protestantes históricos em
 * domínio público. O script é idempotente: usa o slug como chave e substitui
 * a entrada existente em vez de duplicá-la.
 *
 * Uso: node scripts/seed-protestant-hymns.mjs
 */
import fs from "node:fs";
import path from "node:path";

const songsFile = path.join(process.cwd(), "data", "songs.json");

const hymns = [
  {
    slug: "noite-de-paz",
    title: "Noite de Paz",
    artist: "Joseph Mohr / Franz X. Gruber · trad. W. E. Entzminger",
    category: "comum",
    tags: ["natal", "adoração", "contemplativo", "noite", "silêncio", "hino tradicional", "domínio público"],
    key: "G",
    bpm: 76,
    meter: "3/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Joseph Mohr (1816); música: Franz Xaver Gruber (1818); tradução: William Edwin Entzminger (1859–1930).",
    notes: "Clássico da véspera de Natal. Funciona bem em voz e violão, com dinâmica baixa.",
    chordpro: `{comment: Estrofe 1}
[G]Tudo é paz! Tudo a[D]mor!
[G]Dormem todos em re[D]dor;
[G]Em Belém Je[C]sus nas[G]ceu,
[C]Rei da paz da [G]terra e [D]céu;
[G]Nosso Salva[C]dor;
[G]é Je[D7]sus Se[G]nhor.

{comment: Estrofe 2}
[G]"Glória a Deus! Glória a [D]Deus!"
[G]Cantam anjos lá nos [D]céus;
[G]Boas novas [C]de per[G]dão,
[C]Graça excelsa, [G]salva[D]ção;
[G]Prova deste a[C]mor
[G]dá o Re[D7]dent[G]or.

{comment: Estrofe 3}
[G]Rei da paz, Rei de a[D]mor,
[G]Deste mundo ao Cria[D]dor;
[G]Vinde todos [C]lhe pe[G]dir
[C]Que nos venha [G]condu[D]zir;
[G]Deste mundo a [C]luz
[G]é o Se[D7]nhor Je[G]sus.`,
  },
  {
    slug: "coroai",
    title: "Coroai",
    artist: "Edward Perronet / John Rippon · trad. Justus H. Nelson",
    category: "protestante",
    tags: ["adoração", "louvor", "cristo rei", "celebração", "hino tradicional", "domínio público"],
    key: "D",
    bpm: 96,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Edward Perronet (1780), com estrofe de John Rippon; tradução: Justus Henry Nelson.",
    notes: "Hino de exaltação a Cristo Rei. Bom para abertura de culto ou procissão de entrada.",
    chordpro: `{comment: Estrofe 1}
[D]Saudai o nome de Je[A]sus!
[D]Arcanjos, vos pros[G]tai!
[D]O Filho do glo[A]rioso Deus
[G]Com gló[D]ria coro[A]ai!

{comment: Estrofe 2}
[D]Ó escolhida gera[A]ção
[D]Do bom e eterno [G]Pai:
[D]O grande autor da sal[A]vação,
[G]Com gló[D]ria coro[A]ai!

{comment: Estrofe 3}
[D]Ó perdoados por Je[A]sus,
[D]Alegres ado[G]rai!
[D]O Deus de paz, o Deus de [A]luz,
[G]Com gló[D]ria coro[A]ai!

{comment: Estrofe 4}
[D]Ó raças, tribos e na[A]ções,
[D]O Rei divino hon[G]rai;
[D]A quem quebrou os vis gri[A]lhões
[G]Com gló[D]ria coro[A]ai!`,
  },
  {
    slug: "ressurgiu",
    title: "Ressurgiu",
    artist: "Charles Wesley · trad. Henry M. Wright",
    category: "protestante",
    tags: ["páscoa", "ressurreição", "festivo", "celebração", "alegre", "hino tradicional", "domínio público"],
    key: "C",
    bpm: 120,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Charles Wesley (1739); tradução: Henry Maxwell Wright.",
    notes: "Hino pascal. Pode entrar direto após a aclamação do Evangelho ou no início da celebração.",
    chordpro: `{comment: Estrofe 1}
[C]Cristo já ressusci[G]tou; Alelu[C]ia!
[C]Sobre a morte triun[G]fou; Alelu[C]ia!
[F]Tudo consuma[C]do es[G]tá; Alelu[C]ia!
[F]Salvação de [C]graça [G]dá; Alelu[C]ia!

{comment: Estrofe 2}
[C]Uma vez na cruz so[G]freu; Alelu[C]ia!
[C]Uma vez por nós mor[G]reu; Alelu[C]ia!
[F]Mas agora [C]vivo es[G]tá; Alelu[C]ia!
[F]E para sempre [C]reina[G]rá; Alelu[C]ia!

{comment: Estrofe 3}
[C]Gratos hinos ento[G]ai; Alelu[C]ia!
[C]A Jesus, o grande [G]Rei; Alelu[C]ia!
[F]Pois à morte [C]quis bai[G]xar; Alelu[C]ia!
[F]Pecadores [C]pra sal[G]var; Alelu[C]ia!`,
  },
  {
    slug: "ebenezer",
    title: "Ebenézer",
    artist: "Robert Robinson · trad. Justus H. Nelson",
    category: "protestante",
    tags: ["adoração", "graça", "consagração", "gratidão", "hino tradicional", "domínio público"],
    key: "D",
    bpm: 84,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto original: Robert Robinson (1758); tradução: Justus Henry Nelson.",
    notes: "Hino de gratidão e consagração. Bom para testemunho, ofertas ou resposta à Palavra.",
    chordpro: `{comment: Estrofe 1}
[D]Fonte tu de toda [A]bênção,
[D]Vem o canto me inspi[G]rar;
[D]Dons de Deus, que nunca [A]cessam,
[G]Quero em [D]alto som lou[A]var.
[D]Oh, ensina o novo [A]canto
[D]Dos remidos lá dos [G]céus
[D]Ao teu servo e ao povo [A]santo,
[G]Para lou[D]varmos-te, bom [A]Deus!

{comment: Estrofe 2}
[D]Cá meu "Ebené[A]zer" ergo,
[D]Pois Jesus me socor[G]reu;
[D]E, por sua graça, [A]espero
[G]Transpor[D]tar-me para o [A]céu.
[D]Eu, perdido, procu[A]rou-me,
[D]Longe do meu Deus, sem [G]luz,
[D]Maculado e vil, la[A]vou-me
[G]Com seu [D]sangue o bom Je[A]sus.

{comment: Estrofe 3}
[D]Devedor à tua [A]graça
[D]Cada dia e hora [G]sou;
[D]Teu desvelo sempre [A]faça
[G]Com que eu [D]ame a ti, Se[A]nhor.
[D]Eis minha alma vaci[A]lante:
[D]Toma-a, prende-a com a[G]mor,
[D]Para que ela, a todo ins[A]tante,
[G]Glorifi[D]que a ti, Se[A]nhor.`,
  },
  {
    slug: "o-pao-da-vida",
    title: "O Pão da Vida",
    artist: "Mary A. Lathbury · trad. Henry M. Wright",
    category: "comum",
    tags: ["palavra", "comunhão", "contemplativo", "oração", "hino tradicional", "domínio público"],
    key: "D",
    bpm: 76,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Mary Artemesia Lathbury (1877); tradução: Henry Maxwell Wright.",
    notes: "Adequado antes da leitura bíblica ou durante a distribuição da comunhão.",
    chordpro: `{comment: Estrofe 1}
[D]Enquanto, ó Senhor, teu [A]livro eu ler,
[D]Meus olhos vem a[G]brir, pois quero [A]ver
[D]Da mera letra, a[G]lém, a ti, Se[A]nhor;
[D]Eu venho a ti, Je[A]sus, meu Reden[D]tor.

{comment: Estrofe 2}
[D]À beira-mar, Je[A]sus, partiste o pão,
[D]Satisfazendo a[G]li a multid[A]ão;
[D]Da vida o pão és [G]tu; vem, pois, as[A]sim,
[D]Satisfazer, Se[A]nhor, a mim, a [D]mim!`,
  },
  {
    slug: "sou-feliz-com-jesus",
    title: "Sou Feliz com Jesus",
    artist: "Horatio G. Spafford / Philip P. Bliss · trad. W. E. Entzminger",
    category: "protestante",
    tags: ["confiança", "paz", "conforto", "consagração", "hino tradicional", "domínio público"],
    key: "G",
    bpm: 80,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Horatio Gates Spafford (1873); música: Philip Paul Bliss (1876); tradução: William Edwin Entzminger (1859–1930).",
    notes: "Hino de conforto em meio à dor. Bom para funeral, visita a enfermos ou momento de entrega.",
    chordpro: `{comment: Estrofe 1}
[G]Se paz a mais doce me [C]deres go[G]zar,
Se dor a mais forte so[D]frer,
[G]Oh! Seja o que for, tu me [C]fazes sa[G]ber
Que feliz com Je[D]sus sempre [G]sou!

{comment: Refrão}
[G]Sou feliz com Je[C]sus!
[G]Sou feliz com Je[D]sus, meu Se[G]nhor!
[G]Sou feliz com Je[C]sus!
[G]Sou feliz com Je[D]sus, meu Se[G]nhor!

{comment: Estrofe 2}
[G]Embora me assalte o cruel [C]Sata[G]nás,
E ataque com vis tenta[D]ções,
[G]Oh! Certo eu estou, apesar [C]de afli[G]ções,
Que feliz eu se[D]rei com Je[G]sus!

{comment: Estrofe 3}
[G]Meu triste pecado, por meu [C]Salva[G]dor,
Foi pago de um modo ca[D]bal:
[G]Valeu-me o Senhor, oh! mercê [C]sem i[G]gual!
Sou feliz! Graças [D]dou a Je[G]sus!

{comment: Estrofe 4}
[G]A vinda eu anseio do meu [C]Salva[G]dor;
Em breve virá me le[D]var
[G]Ao céu, onde vou para sempre [C]mo[G]rar
Com remidos na [D]luz do Se[G]nhor!`,
  },
  {
    slug: "so-no-sangue",
    title: "Só no Sangue",
    artist: "Robert Lowry · trad. James J. Taylor",
    category: "protestante",
    tags: ["cruz", "salvação", "comunhão", "penitencial", "perdão", "hino tradicional", "domínio público"],
    key: "G",
    bpm: 92,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto e música: Robert Lowry (1876); tradução: James Jackson Taylor.",
    notes: "Hino centrado na cruz. Bom para a Ceia do Senhor e momentos penitenciais.",
    chordpro: `{comment: Estrofe 1}
[G]Quem me poderá sal[C]var?
[G]Cristo, que verteu seu [D]sangue.
[G]Onde as manchas vou lim[C]par?
[G]Só no seu pre[D]cioso [G]sangue.

{comment: Refrão}
[G]Oh, que preciosa [C]paz,
[G]Que vem da sua [D]cruz!
[G]A qual me dá Je[C]sus
[G]Pelo seu pre[D]cioso [G]sangue!

{comment: Estrofe 2}
[G]Vejo a minha salva[C]ção
[G]Só no seu precioso [D]sangue.
[G]Deus concede-me per[C]dão
[G]Só no seu pre[D]cioso [G]sangue.

{comment: Estrofe 3}
[G]Dele vem perfeita [C]paz
[G]Pelo seu precioso [D]sangue;
[G]Infalível e efi[C]caz,
[G]Esse tão pre[D]cioso [G]sangue.

{comment: Estrofe 4}
[G]Minha justifica[C]ção
[G]Tenho no precioso [D]sangue;
[G]Gozo traz ao cora[C]ção
[G]Esse tão pre[D]cioso [G]sangue.

{comment: Estrofe 5}
[G]Entrarei no céu, en[C]fim,
[G]Pelo seu precioso [D]sangue;
[G]Louvarei, então, sem [C]fim,
[G]Esse tão pre[D]cioso [G]sangue.`,
  },
  {
    slug: "cantarei",
    title: "Cantarei",
    artist: "Philip P. Bliss · trad. Salomão L. Ginsburg e E. A. Barnes",
    category: "protestante",
    tags: ["louvor", "testemunho", "alegre", "salvação", "hino tradicional", "domínio público"],
    key: "G",
    bpm: 96,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto e música: Philip Paul Bliss (1877); tradução: Salomão Luiz Ginsburg e E. A. Barnes.",
    notes: "Testemunho animado. Bom para abertura de culto ou momento de ofertas.",
    chordpro: `{comment: Estrofe 1}
[G]Cantarei do amor de [C]Cristo,
[G]Nunca houve amor i[D]gual;
[G]Deu a vida para sal[C]var-nos
[G]Da conde[D]nação fa[G]tal.

{comment: Refrão}
[G]Cantarei de Jesus [C]Cristo,
[G]Poderoso Salva[D]dor;
[G]Pois transforma, rege[C]nera
[G]O perdido, [D]indigno malfei[G]tor.

{comment: Estrofe 2}
[G]Cantarei das suas pala[C]vras,
[G]Tão repletas de po[D]der,
[G]Que consolam e me inspi[C]ram
[G]A Jesus [D]obede[G]cer.

{comment: Estrofe 3}
[G]Cantarei da imensa [C]graça
[G]Do seu terno cora[D]ção;
[G]Pela fé que tenho [C]nele
[G]Garante-me [D]o meu per[G]dão.

{comment: Estrofe 4}
[G]O seu nome tão glo[C]rioso
[G]Com fervor proclama[D]rei;
[G]Junto com os seus remi[C]dos
[G]Esse nome [D]exalta[G]rei.`,
  },
  {
    slug: "a-ovelha-perdida",
    title: "A Ovelha Perdida",
    artist: "Elizabeth C. Clephane · trad. Sarah P. Kalley",
    category: "protestante",
    tags: ["misericórdia", "evangelização", "consagração", "contemplativo", "hino tradicional", "domínio público"],
    key: "G",
    bpm: 84,
    meter: "3/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Elizabeth Cecilia Clephane (1868); tradução: Sarah Poulton Kalley.",
    notes: "Parábola da ovelha perdida. Bom para apelo, evangelização ou encerramento.",
    chordpro: `{comment: Estrofe 1}
[G]Noventa e nove ovelhas [C]vão
[G]Seguras no cur[D]ral;
[G]Mas uma delas se afas[C]tou
[G]Do aprisco [D]pasto[G]ral.
[G]A errante nos montes de ter[C]ror,
[G]Distante do fiel pas[D]tor,
[G]Distante do fiel pas[G]tor.

{comment: Estrofe 2}
[G]"Com a grei submissa, ó bom Pas[C]tor,
[G]Não te conten[D]tarás?"
[G]"A errante é minha", repli[C]cou,
[G]"Pertence-[D]me a fu[G]gaz.
[G]Vou ao deserto procu[C]rar
[G]A ovelha que ouço em dor gri[D]tar,
[G]A ovelha que ouço em dor gri[G]tar."

{comment: Estrofe 3}
[G]Nenhum remido imagi[C]nou
[G]Quão negra escuri[D]dão,
[G]Quão fundas águas que pas[C]sou,
[G]Trazendo a [D]salva[G]ção.
[G]E quando foi pra socor[C]rer
[G]A errante estava a pere[D]cer,
[G]A errante estava a pere[G]cer.

{comment: Estrofe 4}
[G]"Por toda a estrada donde [C]vem,
[G]Que sangue enxergo a[D]li?"
[G]"Busquei a ovelha com a[C]mor,
[G]O sangue [D]meu ver[G]ti."
[G]"Ferida vejo a tua [C]mão."
[G]"A angústia encheu-me o cora[D]ção,
[G]A angústia encheu-me o cora[G]ção."

{comment: Estrofe 5}
[G]Vem da montanha aclama[C]ções!
[G]É a voz do bom Pas[D]tor!
[G]Ressoa em notas triun[C]fais
[G]O salmo [D]venced[G]or!
[G]E os anjos cantam lá nos [C]céus:
[G]A errante já voltou a [D]Deus,
[G]A errante já voltou a [G]Deus!`,
  },
  {
    slug: "desejo-da-alma",
    title: "Desejo da Alma",
    artist: "Fanny J. Crosby · trad. Sarah P. Kalley",
    category: "protestante",
    tags: ["espírito santo", "pentecostes", "invocação", "oração", "hino tradicional", "domínio público"],
    key: "C",
    bpm: 80,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Fanny Jane Crosby; tradução: Sarah Poulton Kalley.",
    notes: "Invocação ao Espírito Santo. Bom antes da Palavra ou em cultos de oração.",
    chordpro: `{comment: Estrofe 1}
[C]Vem, Espírito divi[F]no,
[C]Grande ensina[G]dor!
[C]Vem! Descobre às nossas al[F]mas
[C]Cristo, o Salva[G]dor!

{comment: Refrão}
[F]Cristo, Mestre, [C]ouve com fa[G]vor!
[F]Em poder e graça insigne
[C]Obre teu a[G]mor!

{comment: Estrofe 2}
[C]Vem! Demole os alicer[F]ces
[C]Da enganosa [G]paz,
[C]Aos errados conce[F]dendo
[C]Salvação ve[G]raz!

{comment: Estrofe 3}
[C]Vem! Reveste a tua i[F]greja
[C]De poder e [G]luz!
[C]Vem! Atrai os pecado[F]res
[C]Ao Senhor Je[G]sus!

{comment: Estrofe 4}
[C]Maravilhas sobera[F]nas
[C]Outros povos [G]vêem;
[C]Oh, derrama a mesma [F]bênção
[C]Sobre nós tam[G]bém!`,
  },
  {
    slug: "rei-da-gloria",
    title: "Rei da Glória",
    artist: "Henry F. Lyte · trad. Salomão L. Ginsburg",
    category: "protestante",
    tags: ["adoração", "cristo rei", "consolação", "fé", "salmo", "hino tradicional", "domínio público"],
    key: "D",
    bpm: 92,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Henry Francis Lyte; tradução: Salomão Luiz Ginsburg.",
    notes: "Hino de exaltação e consolo. Bom para abertura ou resposta à Palavra.",
    chordpro: `{comment: Estrofe 1}
[D]A Jesus, o Rei da [G]glória,
[D]Hinos de louvor can[A]tai;
[D]Aos seus pés, humilde[G]mente,
[D]Seu poder, pois, exal[A]tai.
[D]Perdoados, resgata[G]dos,
[D]Sua glória procla[A]mai!

{comment: Estrofe 2}
[D]Seu perdão e sua [G]graça
[D]Aos perdidos dispen[A]sou;
[D]Tão paciente e mui bon[G]doso
[D]Aos rebeldes se mos[A]trou;
[D]Libertou-os, transfor[G]mou-os,
[D]Dos castigos os sal[A]vou!

{comment: Estrofe 3}
[D]Nossas tentações co[G]nhece,
[D]Pois Satã o quis ven[A]cer;
[D]Triunfante, Cristo a[G]gora
[D]Aos tentados quer va[A]ler.
[D]Poderoso e tão bon[G]doso,
[D]Ele pode socor[A]rer!

{comment: Estrofe 4}
[D]Contemplando sua [G]face,
[D]Ó remidos, o ado[A]rai!
[D]Dedicados, consagra[G]dos,
[D]Sua fama public[A]ai.
[D]Oh, louvai-o, exal[G]tai-o,
[D]Seu amor anuncia[A]i!`,
  },
  {
    slug: "bendita-luz",
    title: "Bendita Luz",
    artist: "Eliza E. Hewitt · trad. W. E. Entzminger",
    category: "protestante",
    tags: ["alegria", "luz", "testemunho", "louvor", "hino tradicional", "domínio público"],
    key: "C",
    bpm: 104,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Eliza Edmund Hewitt; tradução: William Edwin Entzminger (1859–1930).",
    notes: "Hino alegre sobre a luz de Cristo. Bom para cultos de testemunho e escola bíblica.",
    chordpro: `{comment: Estrofe 1}
[C]Que bendita, que glo[F]riosa luz!
[C]É mais bela que a do [G]dia!
[C]Ilumina as almas a se[F]guir
[C]Cristo, o Mestre, o e[G]terno Gui[C]a.

{comment: Refrão}
[F]Luz bendita, luz glo[C]riosa,
[G]Concedida lá dos altos [C]céus,
[F]Só ao crente em Cristo, o Re[C]dentor.
[G]Ó bendita luz de [C]Deus!

{comment: Estrofe 2}
[C]Sempre canta, alegre, seu lou[F]vor,
[C]Quem possui a luz dos [G]céus;
[C]Goza afável e celeste [F]paz,
[C]Dom gracioso [G]só de [C]Deus.

{comment: Estrofe 3}
[C]Vida nova em santa reti[F]dão
[C]Hás de ter, ó peca[G]dor,
[C]Aceitando Cristo, nossa [F]Luz,
[C]Este dom do [G]Deus de a[C]mor!`,
  },
  {
    slug: "sangue-precioso",
    title: "Sangue Precioso",
    artist: "Henry M. Wright",
    category: "protestante",
    tags: ["cruz", "salvação", "comunhão", "perdão", "hino tradicional", "domínio público"],
    key: "G",
    bpm: 76,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto e música: Henry Maxwell Wright.",
    notes: "Hino eucarístico e contemplativo. Bom para a Ceia do Senhor.",
    chordpro: `{comment: Estrofe 1}
[G]Oh, que tão precioso [C]sangue
[G]Meu Senhor ver[D]teu,
[G]Quando para resga[C]tar-nos
[G]Pade[D]ceu!

{comment: Estrofe 2}
[G]Oh, que tão precioso [C]sangue!
[G]Fala-nos de [D]paz;
[G]Tudo quanto a lei e[C]xige
[G]Satisf[D]az!

{comment: Estrofe 3}
[G]Oh, que tão precioso [C]sangue!
[G]Traz-nos salva[D]ção;
[G]Deus por ele dá aos [C]crentes
[G]O per[D]dão!

{comment: Estrofe 4}
[G]Oh, que tão precioso [C]sangue
[G]Do meu Salva[D]dor!
[G]Pois a todos manifes[C]ta
[G]Seu a[D]mor!

{comment: Estrofe 5}
[G]Oh, que tão precioso [C]sangue,
[G]Que liberta os [D]réus!
[G]Podem ter por ele en[C]trada
[G]Lá nos [D]céus!`,
  },
  {
    slug: "salvacao",
    title: "Salvação",
    artist: "Tullius C. O'Kane · trad. Joseph James",
    category: "protestante",
    tags: ["salvação", "louvor", "alegre", "celebração", "hino tradicional", "domínio público"],
    key: "D",
    bpm: 100,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto e música: Tullius Clinton O'Kane; tradução: Joseph James.",
    notes: "Hino de gratidão pela salvação. Bom para abertura e momentos festivos.",
    chordpro: `{comment: Estrofe 1}
[D]Cantai a Cristo, Salva[G]dor,
[D]Que tanto nos a[A]mou;
[D]É, para nossa salva[G]ção,
[D]Seu sangue derra[A]mou.

{comment: Refrão}
[D]Salvação! Salva[A]ção!
[G]Que dimana do Filho de [D]Deus!
[D]Salvação! Salva[A]ção!
[G]Aleluia a Je[D]sus, nosso [A]Deus!

{comment: Estrofe 2}
[D]Mirai o amor que é pere[G]nal,
[D]O amor do grande [A]Deus;
[D]Tão vasto, profundo e ve[G]raz,
[D]Perdoa os erros [A]meus.

{comment: Estrofe 3}
[D]Louvor a Cristo, Reden[G]tor
[D]Devemos ento[A]ar,
[D]E dar a todos conhe[G]cer
[D]Que Cristo os quer sal[A]var.`,
  },
  {
    slug: "fidelidade",
    title: "Fidelidade",
    artist: "Isaac Watts · trad. John J. Ransom",
    category: "protestante",
    tags: ["fé", "confissão", "consagração", "cruz", "hino tradicional", "domínio público"],
    key: "C",
    bpm: 88,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto: Isaac Watts (1707); tradução: John J. Ransom.",
    notes: "Hino de confissão e firmeza na fé. Bom para Quaresma e apelo.",
    chordpro: `{comment: Estrofe 1}
[C]Por meus delitos ex[F]pirou
[C]Jesus, a Vida e [G]Luz;
[C]Ele o castigo meu le[F]vou
[C]Na ensanguen[G]tada [C]cruz.

{comment: Refrão}
[F]Oh, faz-me forte em confes[C]sar
[G]A ti, Jesus, Se[C]nhor!
[F]Oh, faz-me pronto a confi[C]ar
[G]Em teu excelso a[C]mor!

{comment: Estrofe 2}
[C]E eu hei de ter tão fra[F]ca voz,
[C]Que trema, ao confes[G]sar,
[C]A quem, com morte tão a[F]troz,
[C]Minha alma [G]quis sal[C]var?

{comment: Estrofe 3}
[C]Pois eu desejo aqui can[F]tar,
[C]Tão grande Salva[G]dor;
[C]E, quando for no céu mo[F]rar,
[C]Louvá-lo-[G]ei me[C]lhor.`,
  },
  {
    slug: "o-nome-de-jesus",
    title: "O Nome de Jesus",
    artist: "William E. Entzminger",
    category: "protestante",
    tags: ["nome de jesus", "adoração", "salvação", "louvor", "hino tradicional", "domínio público"],
    key: "D",
    bpm: 88,
    meter: "4/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto e música: William Edwin Entzminger (1859–1930).",
    notes: "Hino sobre o nome de Jesus. Bom para abertura, adoração ou encerramento.",
    chordpro: `{comment: Estrofe 1}
[D]Do Salvador o nome [G]traz
[D]Recordação que a mim me a[A]praz;
[D]Dos vis grilhões me liber[G]tou,
[D]E deu-me fé [A]que me sal[D]vou.

{comment: Refrão}
[D]Do Salvador o nome [G]traz
[D]Recordação que a mim me a[A]praz;
[D]A ti, Senhor, a ti lou[G]vor
[D]Sem fim eu [A]ergo com fer[D]vor.

{comment: Estrofe 2}
[D]Em ti, Senhor, eu gozo [G]paz
[D]E tudo mais que satis[A]faz;
[D]De bênçãos mil sou alvo, [G]sim,
[D]Que tu, Jesus, [A]dás sempre a [D]mim.

{comment: Estrofe 3}
[D]Desprezo, pois, o que é fa[G]laz,
[D]E ponho a fé no Deus ve[A]raz;
[D]Foi ele quem, por grande a[G]mor,
[D]Nos deu Jesus, [A]o Reden[D]tor.`,
  },
  {
    slug: "amazing-grace",
    title: "Amazing Grace",
    artist: "John Newton",
    category: "protestante",
    tags: ["graça", "salvação", "adoração", "conversão", "hino tradicional", "domínio público", "inglês"],
    key: "G",
    bpm: 72,
    meter: "3/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: John Newton (1779); estrofe final: John Rees (1829). Texto original em inglês.",
    notes: "Texto original em inglês. A melodia é conhecida no Brasil como “Maravilhosa Graça”.",
    chordpro: `{comment: Verse 1}
[G]Amazing grace! how sweet the [G7]sound,
That [C]saved a wretch like [G]me!
I [G]once was lost, but [Em]now am found,
Was [D]blind, but [D7]now I [G]see.

{comment: Verse 2}
[G]'Twas grace that taught my [G7]heart to fear,
And [C]grace my fears re[G]lieved;
How [G]precious did that [Em]grace appear
The [D]hour I [D7]first be[G]lieved!

{comment: Verse 3}
[G]Through many dangers, [G7]toils and snares,
I [C]have already [G]come;
'Tis [G]grace hath brought me [Em]safe thus far,
And [D]grace will [D7]lead me [G]home.

{comment: Verse 4}
[G]When we've been there ten [G7]thousand years,
Bright [C]shining as the [G]sun,
We've [G]no less days to [Em]sing God's praise
Than [D]when we'd [D7]first be[G]gun.`,
  },
  {
    slug: "holy-holy-holy",
    title: "Holy, Holy, Holy",
    artist: "Reginald Heber",
    category: "protestante",
    tags: ["adoração", "trindade", "santo", "louvor", "hino tradicional", "domínio público", "inglês"],
    key: "D",
    bpm: 84,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Reginald Heber (1826); música: John B. Dykes (1861). Texto original em inglês.",
    notes: "Texto original em inglês. Hino da Trindade, muito usado em abertura de culto.",
    chordpro: `{comment: Verse 1}
[D]Holy, holy, holy! [A]Lord God Al[D]mighty!
[D]Early in the morning our [A]song shall rise to [D]Thee;
[D]Holy, holy, holy! [A]Merciful and [D]mighty!
[D]God in three [G]Persons, [D]blessed Trin[A]i[D]ty!

{comment: Verse 2}
[D]Holy, holy, holy! [A]All the saints a[D]dore Thee,
[D]Casting down their golden crowns a[A]round the glassy [D]sea;
[D]Cherubim and seraphim [A]falling down be[D]fore Thee,
[D]Which wert, and [G]art, and [D]evermore shalt [A]be.

{comment: Verse 3}
[D]Holy, holy, holy! [A]Though the darkness [D]hide Thee,
[D]Though the eye of sinful man Thy [A]glory may not [D]see,
[D]Only Thou art holy; [A]there is none be[D]side Thee,
[D]Perfect in [G]power, in [D]love, and [A]pu[D]rity.

{comment: Verse 4}
[D]Holy, holy, holy! [A]Lord God Al[D]mighty!
[D]All Thy works shall praise Thy name, in [A]earth, and sky, and [D]sea;
[D]Holy, holy, holy! [A]Merciful and [D]mighty!
[D]God in three [G]Persons, [D]blessed Trin[A]i[D]ty!`,
  },
  {
    slug: "blessed-assurance",
    title: "Blessed Assurance",
    artist: "Fanny J. Crosby / Phoebe P. Knapp",
    category: "protestante",
    tags: ["segurança", "salvação", "testemunho", "alegre", "hino tradicional", "domínio público", "inglês"],
    key: "G",
    bpm: 96,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Fanny Jane Crosby (1873); música: Phoebe Palmer Knapp (1873). Texto original em inglês.",
    notes: "Texto original em inglês. Hino de testemunho e segurança da salvação.",
    chordpro: `{comment: Verse 1}
[G]Blessed assurance, [C]Jesus is [G]mine!
[G]O what a foretaste of [D]glory di[G]vine!
[G]Heir of salvation, [C]purchase of [G]God,
[G]Born of His Spirit, [D]washed in His [G]blood.

{comment: Refrain}
[G]This is my story, [C]this is my [G]song,
[G]Praising my Savior [D]all the day [G]long;
[G]This is my story, [C]this is my [G]song,
[G]Praising my Savior [D]all the day [G]long.

{comment: Verse 2}
[G]Perfect submission, [C]perfect de[G]light,
[G]Visions of rapture now [D]burst on my [G]sight;
[G]Angels descending, [C]bring from a[G]bove
[G]Echoes of mercy, [D]whispers of [G]love.

{comment: Verse 3}
[G]Perfect submission, [C]all is at [G]rest,
[G]I in my Savior am [D]happy and [G]blest;
[G]Watching and waiting, [C]looking a[G]bove,
[G]Filled with His goodness, [D]lost in His [G]love.`,
  },
  {
    slug: "what-a-friend",
    title: "What a Friend We Have in Jesus",
    artist: "Joseph M. Scriven / Charles C. Converse",
    category: "protestante",
    tags: ["oração", "conforto", "amizade", "fé", "hino tradicional", "domínio público", "inglês"],
    key: "F",
    bpm: 76,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Joseph Medlicott Scriven (1855); música: Charles Crozat Converse (1868). Texto original em inglês.",
    notes: "Texto original em inglês. Bom para momentos de oração e consolo.",
    chordpro: `{comment: Verse 1}
[F]What a friend we [Bb]have in Je[F]sus,
[F]All our sins and [C]griefs to [F]bear!
[F]What a privilege to [Bb]carry
[F]Everything to [C]God in [F]prayer!
[F]O what peace we [Bb]often for[F]feit,
[F]O what needless [C]pain we [F]bear,
[F]All because we [Bb]do not car[F]ry
[F]Everything to [C]God in [F]prayer!

{comment: Verse 2}
[F]Have we trials and [Bb]tempta[F]tions?
[F]Is there trouble [C]any[F]where?
[F]We should never be [Bb]discour[F]aged;
[F]Take it to the [C]Lord in [F]prayer.
[F]Can we find a [Bb]friend so [F]faithful
[F]Who will all our [C]sorrows [F]share?
[F]Jesus knows our [Bb]every weak[F]ness;
[F]Take it to the [C]Lord in [F]prayer.

{comment: Verse 3}
[F]Are we weak and [Bb]heavy [F]laden,
[F]Cumbered with a [C]load of [F]care?
[F]Precious Savior, [Bb]still our ref[F]uge—
[F]Take it to the [C]Lord in [F]prayer.
[F]Do thy friends despise, [Bb]forsake [F]thee?
[F]Take it to the [C]Lord in [F]prayer;
[F]In His arms He'll [Bb]take and shield [F]thee;
[F]Thou wilt find a [C]solace [F]there.`,
  },
  {
    slug: "rock-of-ages",
    title: "Rock of Ages",
    artist: "Augustus M. Toplady / Thomas Hastings",
    category: "protestante",
    tags: ["cruz", "salvação", "penitencial", "fé", "hino tradicional", "domínio público", "inglês"],
    key: "Bb",
    bpm: 72,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Augustus Montague Toplady (1763); música: Thomas Hastings (1830). Texto original em inglês.",
    notes: "Texto original em inglês. Hino penitencial e de confiança na cruz.",
    chordpro: `{comment: Verse 1}
[Bb]Rock of Ages, [Eb]cleft for [Bb]me,
[Bb]Let me hide my[F]self in [Bb]Thee;
[Bb]Let the water [Eb]and the [Bb]blood,
[Bb]From Thy wounded [F]side which [Bb]flowed,
[Bb]Be of sin the [Eb]double [Bb]cure,
[Bb]Save from wrath and [F]make me [Bb]pure.

{comment: Verse 2}
[Bb]Not the labors [Eb]of my [Bb]hands
[Bb]Can fulfill Thy [F]law's de[Bb]mands;
[Bb]Could my zeal no [Eb]respite [Bb]know,
[Bb]Could my tears for[F]ever [Bb]flow,
[Bb]All for sin could [Eb]not a[Bb]tone;
[Bb]Thou must save, and [F]Thou a[Bb]lone.

{comment: Verse 3}
[Bb]Nothing in my [Eb]hand I [Bb]bring,
[Bb]Simply to Thy [F]cross I [Bb]cling;
[Bb]Naked, come to [Eb]Thee for [Bb]dress,
[Bb]Helpless, look to [F]Thee for [Bb]grace;
[Bb]Foul, I to the [Eb]fountain [Bb]fly;
[Bb]Wash me, Savior, [F]or I [Bb]die.

{comment: Verse 4}
[Bb]While I draw this [Eb]fleeting [Bb]breath,
[Bb]When mine eyes shall [F]close in [Bb]death,
[Bb]When I soar to [Eb]worlds un[Bb]known,
[Bb]See Thee on Thy [F]judgment [Bb]throne,
[Bb]Rock of Ages, [Eb]cleft for [Bb]me,
[Bb]Let me hide my[F]self in [Bb]Thee.`,
  },
  {
    slug: "abide-with-me",
    title: "Abide with Me",
    artist: "Henry F. Lyte / William H. Monk",
    category: "protestante",
    tags: ["contemplativo", "noite", "conforto", "esperança", "hino tradicional", "domínio público", "inglês"],
    key: "Eb",
    bpm: 72,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Henry Francis Lyte (1847); música: William Henry Monk (1861). Texto original em inglês.",
    notes: "Texto original em inglês. Adequado para vigília, encerramento e funerais.",
    chordpro: `{comment: Verse 1}
[Eb]Abide with me; fast [Ab]falls the even[Eb]tide;
[Eb]The darkness deepens; [Bb]Lord, with me a[Eb]bide;
[Eb]When other helpers [Ab]fail and comforts [Eb]flee,
[Eb]Help of the helpless, [Bb]O abide with [Eb]me.

{comment: Verse 2}
[Eb]Swift to its close ebbs [Ab]out life's little [Eb]day;
[Eb]Earth's joys grow dim, its [Bb]glories pass a[Eb]way;
[Eb]Change and decay in [Ab]all around I [Eb]see;
[Eb]O Thou who changest [Bb]not, abide with [Eb]me.

{comment: Verse 3}
[Eb]I need Thy presence [Ab]every passing [Eb]hour;
[Eb]What but Thy grace can [Bb]foil the tempter's [Eb]power?
[Eb]Who like Thyself my [Ab]guide and stay can [Eb]be?
[Eb]Through cloud and sunshine, [Bb]O abide with [Eb]me.

{comment: Verse 4}
[Eb]I fear no foe, with [Ab]Thee at hand to [Eb]bless;
[Eb]Ills have no weight, and [Bb]tears no bitter[Eb]ness;
[Eb]Where is death's sting? [Ab]Where, grave, thy vic[Eb]tory?
[Eb]I triumph still, if [Bb]Thou abide with [Eb]me.`,
  },
  {
    slug: "to-god-be-the-glory",
    title: "To God Be the Glory",
    artist: "Fanny J. Crosby / William H. Doane",
    category: "protestante",
    tags: ["louvor", "salvação", "alegre", "celebração", "hino tradicional", "domínio público", "inglês"],
    key: "G",
    bpm: 100,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Fanny Jane Crosby (1875); música: William Howard Doane (1875). Texto original em inglês.",
    notes: "Texto original em inglês. Hino de louvor e gratidão.",
    chordpro: `{comment: Verse 1}
[G]To God be the glory, great [C]things He hath [G]done!
[G]So loved He the world that He [D]gave us His [G]Son,
[G]Who yielded His life an a[C]tonement for [G]sin,
[G]And opened the life-gate that [D]all may go [G]in.

{comment: Refrain}
[G]Praise the Lord, praise the Lord, let the [C]earth hear His [G]voice!
[G]Praise the Lord, praise the Lord, let the [D]people re[G]joice!
[G]O come to the Father through [C]Jesus the [G]Son,
[G]And give Him the glory, great [D]things He hath [G]done!

{comment: Verse 2}
[G]O perfect redemption, the [C]purchase of [G]blood!
[G]To every believer the [D]promise of [G]God;
[G]The vilest offender who [C]truly be[G]lieves,
[G]That moment from Jesus a [D]pardon re[G]ceives.

{comment: Verse 3}
[G]Great things He hath taught us, great [C]things He hath [G]done,
[G]And great our rejoicing through [D]Jesus the [G]Son;
[G]But purer, and higher, and [C]greater will [G]be
[G]Our wonder, our transport, when [D]Jesus we [G]see.`,
  },
  {
    slug: "my-hope-is-built",
    title: "My Hope Is Built (The Solid Rock)",
    artist: "Edward Mote / William B. Bradbury",
    category: "protestante",
    tags: ["fé", "esperança", "cruz", "confiança", "hino tradicional", "domínio público", "inglês"],
    key: "G",
    bpm: 88,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Edward Mote (1834); música: William Batchelder Bradbury (1863). Texto original em inglês.",
    notes: "Texto original em inglês. Hino de confiança em Cristo, a rocha firme.",
    chordpro: `{comment: Verse 1}
[G]My hope is built on [C]nothing [G]less
[G]Than Jesus' blood and [D]righteous[G]ness;
[G]I dare not trust the [C]sweetest [G]frame,
[G]But wholly lean on [D]Jesus' [G]name.

{comment: Refrain}
[G]On Christ, the solid [C]Rock, I [G]stand;
[G]All other ground is [D]sinking [G]sand,
[G]All other ground is [C]sinking [G]sand.

{comment: Verse 2}
[G]When darkness veils His [C]lovely [G]face,
[G]I rest on His un[D]changing [G]grace;
[G]In every high and [C]stormy [G]gale,
[G]My anchor holds with[D]in the [G]veil.

{comment: Verse 3}
[G]His oath, His covenant, [C]His [G]blood
[G]Support me in the [D]whelming [G]flood;
[G]When all around my [C]soul gives [G]way,
[G]He then is all my [D]hope and [G]stay.

{comment: Verse 4}
[G]When He shall come with [C]trumpet [G]sound,
[G]O may I then in [D]Him be [G]found;
[G]Dressed in His righteous[C]ness a[G]lone,
[G]Faultless to stand be[D]fore the [G]throne.`,
  },
  {
    slug: "just-as-i-am",
    title: "Just As I Am",
    artist: "Charlotte Elliott / William B. Bradbury",
    category: "protestante",
    tags: ["apelo", "consagração", "perdão", "fé", "hino tradicional", "domínio público", "inglês"],
    key: "E",
    bpm: 72,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Charlotte Elliott (1835); música: William Batchelder Bradbury (1849). Texto original em inglês.",
    notes: "Texto original em inglês. Hino de apelo e entrega, bom para encerramento.",
    chordpro: `{comment: Verse 1}
[E]Just as I am, with[A]out one [E]plea,
[E]But that Thy blood was [B]shed for [E]me,
[E]And that Thou bidst me [A]come to [E]Thee,
[E]O Lamb of God, I [B]come, I [E]come.

{comment: Verse 2}
[E]Just as I am, and [A]waiting [E]not
[E]To rid my soul of [B]one dark [E]blot,
[E]To Thee whose blood can [A]cleanse each [E]spot,
[E]O Lamb of God, I [B]come, I [E]come.

{comment: Verse 3}
[E]Just as I am, though [A]tossed a[E]bout
[E]With many a conflict, [B]many a [E]doubt,
[E]Fightings and fears with[A]in, with[E]out,
[E]O Lamb of God, I [B]come, I [E]come.

{comment: Verse 4}
[E]Just as I am, poor, [A]wretched, [E]blind;
[E]Sight, riches, healing [B]of the [E]mind,
[E]Yea, all I need in [A]Thee to [E]find,
[E]O Lamb of God, I [B]come, I [E]come.

{comment: Verse 5}
[E]Just as I am, Thou [A]wilt re[E]ceive,
[E]Wilt welcome, pardon, [B]cleanse, re[E]lieve;
[E]Because Thy promise [A]I be[E]lieve,
[E]O Lamb of God, I [B]come, I [E]come.`,
  },
  {
    slug: "i-surrender-all",
    title: "I Surrender All",
    artist: "Judson W. Van DeVenter / Winfield S. Weeden",
    category: "protestante",
    tags: ["consagração", "entrega", "resposta", "adoração", "hino tradicional", "domínio público", "inglês"],
    key: "D",
    bpm: 84,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Judson Wheeler Van DeVenter (1896); música: Winfield Scott Weeden (1896). Texto original em inglês.",
    notes: "Texto original em inglês. Bom para apelo e consagração.",
    chordpro: `{comment: Verse 1}
[D]All to Jesus I sur[G]render,
[D]All to Him I freely [A]give;
[D]I will ever love and [G]trust Him,
[D]In His presence [A]daily [D]live.

{comment: Refrain}
[D]I surrender [G]all,
[D]I surrender [A]all,
[D]All to Thee, my blessed [G]Savior,
[D]I surrender [A]all.

{comment: Verse 2}
[D]All to Jesus I sur[G]render,
[D]Humbly at His feet I [A]bow;
[D]Worldly pleasures all for[G]saken,
[D]Take me, Jesus, [A]take me [D]now.

{comment: Verse 3}
[D]All to Jesus I sur[G]render,
[D]Make me, Savior, wholly [A]Thine;
[D]Let me feel the Holy [G]Spirit,
[D]Truly know that [A]Thou art [D]mine.

{comment: Verse 4}
[D]All to Jesus I sur[G]render,
[D]Lord, I give myself to [A]Thee;
[D]Fill me with Thy love and [G]power,
[D]Let Thy blessing [A]fall on [D]me.

{comment: Verse 5}
[D]All to Jesus I sur[G]render,
[D]Now I feel the sacred [A]flame;
[D]O the joy of full sal[G]vation!
[D]Glory, glory [A]to His [D]name!`,
  },
  {
    slug: "softly-and-tenderly",
    title: "Softly and Tenderly",
    artist: "Will L. Thompson",
    category: "protestante",
    tags: ["apelo", "misericórdia", "conforto", "contemplativo", "hino tradicional", "domínio público", "inglês"],
    key: "G",
    bpm: 76,
    meter: "3/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto e música: Will Lamartine Thompson (1880). Texto original em inglês.",
    notes: "Texto original em inglês. Convite suave para o encerramento e o apelo.",
    chordpro: `{comment: Verse 1}
[G]Softly and tenderly [C]Jesus is [G]calling,
[G]Calling for you and for [D]me;
[G]See, on the portals He's [C]waiting and [G]watching,
[G]Watching for [D]you and for [G]me.

{comment: Refrain}
[G]Come home, come [C]home,
[G]You who are weary, come [D]home;
[G]Earnestly, tenderly, [C]Jesus is [G]calling,
[G]Calling, O [D]sinner, come [G]home!

{comment: Verse 2}
[G]Why should we tarry when [C]Jesus is [G]pleading,
[G]Pleading for you and for [D]me?
[G]Why should we linger and [C]heed not His [G]mercies,
[G]Mercies for [D]you and for [G]me?

{comment: Verse 3}
[G]Time is now fleeting, the [C]moments are [G]passing,
[G]Passing from you and from [D]me;
[G]Shadows are gathering, [C]deathbeds are [G]coming,
[G]Coming for [D]you and for [G]me.

{comment: Verse 4}
[G]O for the wonderful [C]love He has [G]promised,
[G]Promised for you and for [D]me!
[G]Though we have sinned, He has [C]mercy and [G]pardon,
[G]Pardon for [D]you and for [G]me.`,
  },
  {
    slug: "the-old-rugged-cross",
    title: "The Old Rugged Cross",
    artist: "George Bennard",
    category: "protestante",
    tags: ["cruz", "salvação", "comunhão", "contemplativo", "hino tradicional", "domínio público", "inglês"],
    key: "Bb",
    bpm: 76,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto e música: George Bennard (1913). Texto original em inglês.",
    notes: "Texto original em inglês. Hino da cruz, adequado para a Ceia e a Quaresma.",
    chordpro: `{comment: Verse 1}
[Bb]On a hill far away stood an [Eb]old rugged [Bb]cross,
[Bb]The emblem of [F]suffering and [Bb]shame;
[Bb]And I love that old cross where the [Eb]dearest and [Bb]best
[Bb]For a world of lost [F]sinners was [Bb]slain.

{comment: Refrain}
[Bb]So I'll cherish the old rugged [Eb]cross,
[Bb]Till my trophies at [F]last I lay [Bb]down;
[Bb]I will cling to the old rugged [Eb]cross,
[Bb]And exchange it some [F]day for a [Bb]crown.

{comment: Verse 2}
[Bb]O that old rugged cross, so des[Eb]pised by the [Bb]world,
[Bb]Has a wondrous at[F]traction for [Bb]me;
[Bb]For the dear Lamb of God left His [Eb]glory a[Bb]bove
[Bb]To bear it to [F]dark Calva[Bb]ry.

{comment: Verse 3}
[Bb]In that old rugged cross, stained with [Eb]blood so di[Bb]vine,
[Bb]A wondrous [F]beauty I [Bb]see,
[Bb]For 'twas on that old cross Jesus [Eb]suffered and [Bb]died,
[Bb]To pardon and [F]sanctify [Bb]me.

{comment: Verse 4}
[Bb]To the old rugged cross I will [Eb]ever be [Bb]true;
[Bb]Its shame and re[F]proach gladly [Bb]bear;
[Bb]Then He'll call me some day to my [Eb]home far a[Bb]way,
[Bb]Where His glory for[F]ever I'll [Bb]share.`,
  },
  {
    slug: "crown-him-with-many-crowns",
    title: "Crown Him with Many Crowns",
    artist: "Matthew Bridges / Godfrey Thring",
    category: "protestante",
    tags: ["adoração", "cristo rei", "louvor", "celebração", "hino tradicional", "domínio público", "inglês"],
    key: "D",
    bpm: 92,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto: Matthew Bridges (1851) e Godfrey Thring (1874); música: George J. Elvey (1868). Texto original em inglês.",
    notes: "Texto original em inglês. Hino de exaltação a Cristo Rei.",
    chordpro: `{comment: Verse 1}
[D]Crown Him with many crowns, the [G]Lamb upon His [D]throne;
[D]Hark! how the heavenly anthem drowns all [A]music but its [D]own!
[D]Awake, my soul, and sing of [G]Him who died for [D]thee,
[D]And hail Him as thy matchless King through [A]all e[D]ternity.

{comment: Verse 2}
[D]Crown Him the Lord of love! Be[G]hold His hands and [D]side,
[D]Those wounds yet visible above in [A]beauty glori[D]fied;
[D]No angel in the sky can [G]fully bear that [D]sight,
[D]But downward bends his burning eye at [A]mysteries so [D]bright.

{comment: Verse 3}
[D]Crown Him the Lord of peace, whose [G]power a scepter [D]sways
[D]From pole to pole, that wars may cease, and [A]all be prayer and [D]praise;
[D]His reign shall know no end, and [G]round His pierced [D]feet
[D]Fair flowers of paradise extend their [A]fragrance ever [D]sweet.

{comment: Verse 4}
[D]Crown Him the Lord of heaven, en[G]throned in worlds a[D]bove;
[D]Crown Him the King to whom is given the [A]wondrous name of [D]Love.
[D]Crown Him with many crowns, as [G]thrones before Him [D]fall;
[D]Crown Him, ye kings, with many crowns, for [A]He is King of [D]all.`,
  },
  {
    slug: "a-mighty-fortress",
    title: "A Mighty Fortress Is Our God",
    artist: "Martin Luther · trad. Frederick H. Hedge",
    category: "protestante",
    tags: ["fé", "confiança", "reforma", "celebração", "hino tradicional", "domínio público", "inglês"],
    key: "C",
    bpm: 88,
    meter: "4/4",
    language: "en",
    source:
      "Hino tradicional em domínio público. Texto e música: Martinho Lutero (1529); tradução inglesa: Frederick Henry Hedge (1853). Texto original em inglês.",
    notes: "Texto original em inglês. Hino da Reforma, bom para cultos de coragem e confiança.",
    chordpro: `{comment: Verse 1}
[C]A mighty fortress is our God, a [G]bulwark never [C]failing;
[C]Our helper He amid the flood of [G]mortal ills pre[C]vailing.
[F]For still our ancient [C]foe doth [G]seek to work us [C]woe;
[F]His craft and power are [C]great, and [G]armed with cruel [C]hate,
[F]On earth is [C]not his [G]e[C]qual.

{comment: Verse 2}
[C]Did we in our own strength confide, our [G]striving would be [C]losing;
[C]Were not the right Man on our side, the [G]Man of God's own [C]choosing.
[F]Dost ask who that may [C]be? Christ [G]Jesus, it is [C]He;
[F]Lord Sabaoth His [C]name, from [G]age to age the [C]same,
[F]And He must [C]win the [G]bat[C]tle.

{comment: Verse 3}
[C]And though this world, with devils filled, should [G]threaten to un[C]do us,
[C]We will not fear, for God hath willed His [G]truth to triumph [C]through us.
[F]The prince of darkness [C]grim, we [G]tremble not for [C]him;
[F]His rage we can en[C]dure, for [G]lo! his doom is [C]sure;
[F]One little [C]word shall [G]fell [C]him.

{comment: Verse 4}
[C]That word above all earthly powers, no [G]thanks to them, a[C]bideth;
[C]The Spirit and the gifts are ours through [G]Him who with us [C]sideth.
[F]Let goods and kindred [C]go, this [G]mortal life also;
[F]The body they may [C]kill; God's [G]truth abideth [C]still;
[F]His kingdom [C]is for[G]ev[C]er.`,
  },
  {
    slug: "deus-vai-te-guiar",
    title: "Deus Vai Te Guiar",
    artist: "Frida Vingren · Harpa Cristã 28",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "confiança", "consolação", "fé", "domínio público"],
    key: "G",
    bpm: 84,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Texto em português: Frida Vingren (1891–1940), que atuou no Brasil; Harpa Cristã nº 28. Frida Vingren faleceu em 1940; o texto está em domínio público.",
    notes:
      "Hino de consolo e confiança, muito cantado nas Assembleias de Deus. Bom para cultos de oração e momentos de provação.",
    chordpro: `{comment: Estrofe 1}
[G]Andas carregado de tris[C]teza e dor,
[G]Sem nenhum auxílio, nem um Sal[D]vador?
[G]Ouve a mensagem de teu bom Je[C]sus,
[G]E tem mais coragem, [D]leva a tua [G]cruz.

{comment: Coro}
[G]Deus vai te guiar com Sua forte [C]mão;
[G]Podes descansar na tribu[D]lação;
[G]Seja tua vida livre de pe[C]sar;
[G]Em tristeza e lida [D]Deus vai te gui[G]ar.

{comment: Estrofe 2}
[G]Toda carga por ti, Ele quer le[C]var;
[G]Alma dolorida, ouve o Seu fa[D]lar;
[G]Senda espinhosa Ele já an[C]dou,
[G]Morte afrontosa [D]por ti supor[G]tou.

{comment: Coro}
[G]Deus vai te guiar com Sua forte [C]mão;
[G]Podes descansar na tribu[D]lação;
[G]Seja tua vida livre de pe[C]sar;
[G]Em tristeza e lida [D]Deus vai te gui[G]ar.

{comment: Estrofe 3}
[G]Se estás tentado, Deus te ajuda[C]rá,
[G]Sempre confiando, te liberta[D]rá;
[G]As pisadas segue do teu Salva[C]dor,
[G]Crendo em Deus, prossegue, [D]seja como [G]for.

{comment: Coro}
[G]Deus vai te guiar com Sua forte [C]mão;
[G]Podes descansar na tribu[D]lação;
[G]Seja tua vida livre de pe[C]sar;
[G]Em tristeza e lida [D]Deus vai te gui[G]ar.`,
  },
  {
    slug: "se-cristo-comigo-vai",
    title: "Se Cristo Comigo Vai",
    artist: "Frida Vingren · Harpa Cristã 515",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "confiança", "missões", "fé", "domínio público"],
    key: "G",
    bpm: 92,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Texto em português: Frida Vingren (1891–1940), que atuou no Brasil; Harpa Cristã nº 515. Frida Vingren faleceu em 1940; o texto está em domínio público.",
    notes:
      "Hino de disposição para seguir Cristo. Bom para consagração, envio missionário e encerramento de culto.",
    chordpro: `{comment: Estrofe 1}
[G]Se, pelos vales, eu peregrino vou an[C]dar
Ou na luz gloriosa de Cristo habi[G]tar,
Irei com meu Senhor pra onde Ele [D]for.
Confiando na graça de meu Salva[G]dor.

{comment: Coro}
[G]Se Cristo comigo vai, eu ire[C]i
E não temerei, com gozo irei; comigo [G]vai;
E grato servir a Jesus, levar a [D]cruz;
Se Cristo comigo vai, eu ire[G]i.

{comment: Estrofe 2}
[G]Se lá para o deserto Jesus me quer man[C]dar;
Levando boas novas de salvação sem [G]par;
Eu lidarei, então, com paz no cora[D]ção.
A Cristo seguindo, sem mais dila[G]ção.

{comment: Coro}
[G]Se Cristo comigo vai, eu ire[C]i
E não temerei, com gozo irei; comigo [G]vai;
E grato servir a Jesus, levar a [D]cruz;
Se Cristo comigo vai, eu ire[G]i.

{comment: Estrofe 3}
[G]Será a minha sorte a dura cruz le[C]var,
Sua graça e Seu poder, quero sempre aqui con[G]tar.
Contente com Jesus, levando a minha [D]cruz.
Eu falo de Cristo que é minha [G]luz.

{comment: Coro}
[G]Se Cristo comigo vai, eu ire[C]i
E não temerei, com gozo irei; comigo [G]vai;
E grato servir a Jesus, levar a [D]cruz;
Se Cristo comigo vai, eu ire[G]i.

{comment: Estrofe 4}
[G]Ao Salvador Jesus eu desejo obede[C]cer,
Pois na Sua Palavra encontro o meu sa[G]ber;
Fiel a Deus serei, o mundo ven[D]cerei,
Jesus vai comigo, não mais teme[G]rei.

{comment: Coro}
[G]Se Cristo comigo vai, eu ire[C]i
E não temerei, com gozo irei; comigo [G]vai;
E grato servir a Jesus, levar a [D]cruz;
Se Cristo comigo vai, eu ire[G]i.`,
  },
  {
    slug: "maravilhoso-e-jesus",
    title: "Maravilhoso é Jesus",
    artist: "Frida Vingren · Harpa Cristã 121",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "alegria", "salvação", "louvor", "domínio público"],
    key: "C",
    bpm: 108,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Texto em português: Frida Vingren (1891–1940), que atuou no Brasil; Harpa Cristã nº 121. Frida Vingren faleceu em 1940; o texto está em domínio público.",
    notes:
      "Hino alegre de testemunho e louvor a Cristo. Bom para abertura de culto e escola bíblica.",
    chordpro: `{comment: Estrofe 1}
[C]Maravilhoso é Je[F]sus,
[C]Da minha vida a [G]luz,
[C]Pois me salvando, me perdo[F]ando,
[C]Para Sião me condu[G]z.

{comment: Coro}
[C]Maravilhoso, sim, maravi[F]lhoso!
[C]É Cristo, pois salvou-me a [G]mim!
[C]Maravilhoso e mui glor[F]ioso,
[C]É Cristo, que [G]vive em [C]mim.

{comment: Estrofe 2}
[C]Nunca podia sa[F]ber,
[C]Qual é o grande pra[G]zer,
[C]Dum que perdido, arrepen[F]dido,
[C]A graça vem rece[G]ber.

{comment: Coro}
[C]Maravilhoso, sim, maravi[F]lhoso!
[C]É Cristo, pois salvou-me a [G]mim!
[C]Maravilhoso e mui glor[F]ioso,
[C]É Cristo, que [G]vive em [C]mim.

{comment: Estrofe 3}
[C]Ele nas trevas me a[F]chou,
[C]Eternamente me a[G]mou;
[C]Vida abundante, gozo bas[F]tante,
[C]Tenho por quem me salv[G]ou.

{comment: Coro}
[C]Maravilhoso, sim, maravi[F]lhoso!
[C]É Cristo, pois salvou-me a [G]mim!
[C]Maravilhoso e mui glor[F]ioso,
[C]É Cristo, que [G]vive em [C]mim.

{comment: Estrofe 4}
[C]Cristo é tudo pra [F]mim,
[C]Também será para [G]ti;
[C]Vou caminhando, sempre O lou[F]vando,
[C]Pois Ele salvou-me a [G]mim!

{comment: Coro}
[C]Maravilhoso, sim, maravi[F]lhoso!
[C]É Cristo, pois salvou-me a [G]mim!
[C]Maravilhoso e mui glor[F]ioso,
[C]É Cristo, que [G]vive em [C]mim.`,
  },
  {
    slug: "seguir-a-cristo",
    title: "Seguir a Cristo",
    artist: "Frida Vingren · Harpa Cristã 320",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "discipulado", "decisão", "fé", "domínio público"],
    key: "D",
    bpm: 96,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Texto em português: Frida Vingren (1891–1940), que atuou no Brasil; Harpa Cristã nº 320. Frida Vingren faleceu em 1940; o texto está em domínio público.",
    notes:
      "Hino de apelo e discipulado, em sete estrofes. Bom para cultos de decisão e novos convertidos.",
    chordpro: `{comment: Estrofe 1}
[D]Queres tu seguir a Cristo,
[G]E andar na Sua [D]luz?
[G]Pelo mundo sempre [D]visto,
[A]Por levar a sua [D]cruz?

{comment: Estrofe 2}
[D]Queres hoje dar o passo,
[G]Para seres um cris[D]tão?
[G]Vem, quebranta triste [D]laço
[A]Do pecado e sedu[D]ção.

{comment: Estrofe 3}
[D]A cidade na montanha,
[G]Não se pode escon[D]der,
[G]E também, até ta[D]manha
[A]Que à vida deu po[D]der.

{comment: Estrofe 4}
[D]Amas tu a Jesus Cristo,
[G]Que por ti Sua vida [D]deu?
[G]Vem, então, declara [D]isto:
[A]Júbilo terás no [D]céu.

{comment: Estrofe 5}
[D]Ó vê bem o teu intento,
[G]Custa tua vida, [D]sim!
[G]Não resistas! Com a[D]lento,
[A]Vem a Cristo, a luz sem [D]fim.

{comment: Estrofe 6}
[D]Vem, confessa teus pecados
[G]Junto à cruz do Salva[D]dor;
[G]Pede graça de segui[D]Lo,
[A]Com coragem e a[D]mor.

{comment: Estrofe 7}
[D]Considera o grande gozo
[G]Que no céu espera, [D]sim;
[G]Aqui lutas, lá re[D]pouso,
[A]Galardão terás en[D]fim.`,
  },
  {
    slug: "eu-creio-sim",
    title: "Eu Creio, Sim",
    artist: "Frida Vingren · Harpa Cristã 59",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "fé", "salvação", "testemunho", "domínio público"],
    key: "G",
    bpm: 100,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Texto em português: Frida Vingren (1891–1940), que atuou no Brasil; Harpa Cristã nº 59. Frida Vingren faleceu em 1940; o texto está em domínio público.",
    notes:
      "Hino de testemunho pessoal de fé. Bom para cultos de testemunho e apelo evangelístico.",
    chordpro: `{comment: Estrofe 1}
[G]Te conhecer o amor sem [C]fim,
[G]Um pecador fui [D]eu;
[G]Em o meu pensar não houve lu[C]gar
[G]Para Cristo e o [D]céu.

{comment: Coro}
[G]Eu creio, sim, [C]Já creio, sim,
[G]Jesus morreu por [D]mim;
[G]Pelo sangue Seu, que Ele verte[C]u,
[G]Libertado fui por [D]fim.

{comment: Estrofe 2}
[G]Pois, quando vi Jesus por [C]mim,
[G]Sofrendo sobre a [D]cruz,
[G]O meu coração, sem hesita[C]ção,
[G]Recebeu o amor e a [D]luz.

{comment: Coro}
[G]Eu creio, sim, [C]Já creio, sim,
[G]Jesus morreu por [D]mim;
[G]Pelo sangue Seu, que Ele verte[C]u,
[G]Libertado fui por [D]fim.

{comment: Estrofe 3}
[G]Com lágrimas, pedi per[C]dão,
[G]E dor, também sen[D]ti;
[G]Veio, então, Jesus, e a mim fa[C]lou:
"Foi por ti que Eu mor[D]ri".

{comment: Coro}
[G]Eu creio, sim, [C]Já creio, sim,
[G]Jesus morreu por [D]mim;
[G]Pelo sangue Seu, que Ele verte[C]u,
[G]Libertado fui por [D]fim.

{comment: Estrofe 4}
[G]Eu sei que Deus, no Filho [C]Seu,
[G]Me vê perfeito e [D]são;
[G]Não há mais temor, só bendito a[C]mor,
[G]Gozo no meu cora[D]ção.

{comment: Coro}
[G]Eu creio, sim, [C]Já creio, sim,
[G]Jesus morreu por [D]mim;
[G]Pelo sangue Seu, que Ele verte[C]u,
[G]Libertado fui por [D]fim.`,
  },
  {
    slug: "o-salvador-me-achou",
    title: "O Salvador me Achou",
    artist: "Frida Vingren · Harpa Cristã 397",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "salvação", "evangelização", "apelo", "domínio público"],
    key: "G",
    bpm: 92,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Texto em português: Frida Vingren (1891–1940), que atuou no Brasil; Harpa Cristã nº 397. Frida Vingren faleceu em 1940; o texto está em domínio público.",
    notes:
      "Hino de apelo evangelístico. Bom para cultos de evangelização e decisão.",
    chordpro: `{comment: Estrofe 1}
[G]Em pecados e temor o Salvador me a[C]chou,
[G]Tão indigno pecador, sem ter do céu a [D]luz,
[G]No Calvário ao morrer minh'alma resga[C]tou;
[G]Meu perdão foi consu[D]mado lá na [G]cruz.

{comment: Coro}
[G]Vem ao Senhor, vem peca[C]dor:
[G]Ele é terno e mui fiel, vem peca[D]dor!
[G]Vem ao Senhor, Deus é a[C]mor;
[G]Ouve Sua terna voz [D]"Vem, peca[G]dor"!

{comment: Estrofe 2}
[G]Do sepulcro ressurgiu meu Redentor Je[C]sus;
[G]Ele a morte já venceu - também o nosso al[D]goz;
[G]Vida eterna o pecador goza por Sua [C]cruz
[G]Pois os mortos hão de ouvir [D]Sua terna [G]voz.

{comment: Coro}
[G]Vem ao Senhor, vem peca[C]dor:
[G]Ele é terno e mui fiel, vem peca[D]dor!
[G]Vem ao Senhor, Deus é a[C]mor;
[G]Ouve Sua terna voz [D]"Vem, peca[G]dor"!

{comment: Estrofe 3}
[G]Para o céu subiu Jesus, ganha a vitória [C]cá.
[G]E na dextra do bom Deus, tem-No por Media[D]dor,
[G]Intercede em teu favor, não te detenhas [C]lá.
[G]Não desprezes esta voz [D]de teu Se[G]nhor.

{comment: Coro}
[G]Vem ao Senhor, vem peca[C]dor:
[G]Ele é terno e mui fiel, vem peca[D]dor!
[G]Vem ao Senhor, Deus é a[C]mor;
[G]Ouve Sua terna voz [D]"Vem, peca[G]dor"!`,
  },
  {
    slug: "mais-perto-meu-deus-de-ti",
    title: "Mais Perto, Meu Deus, de Ti",
    artist: "Sarah F. Adams · versão João Gomes da Rocha · Harpa Cristã 187",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "salmos e hinos", "hinódia brasileira", "consagração", "oração", "domínio público"],
    key: "G",
    bpm: 76,
    meter: "3/4",
    language: "pt",
    source:
      "Hino tradicional em domínio público. Texto original: Sarah F. Adams (1841); versão brasileira: João Gomes da Rocha (1861–1947), em Salmos e Hinos e na Harpa Cristã nº 187.",
    notes:
      "Versão brasileira de um dos hinos mais conhecidos da hinódia cristã. Bom para oração, comunhão e encerramento.",
    chordpro: `{comment: Estrofe 1}
[G]Mais perto quero es[C]tar
[G]Meu Deus, de [D]Ti!
[G]Inda que seja a [C]dor
[G]Que me una a [D]Ti,
[G]Sempre hei de supli[C]car
[G]Mais perto quero es[D]tar
[G]Mais perto quero es[C]tar
[G]Meu [D]Deus, de [G]Ti!

{comment: Estrofe 2}
[G]Andando triste, a[C]qui
[G]Na soli[D]dão,
[G]Paz e descanso a [C]mim
[G]Teus braços [D]dão;
[G]Nas trevas vou so[C]nhar,
[G]Mais perto quero es[D]tar,
[G]Mais perto quero es[C]tar,
[G]Meu [D]Deus, de [G]Ti!

{comment: Estrofe 3}
[G]Minh'alma canta[C]rá
[G]A Ti, Se[D]nhor!
[G]E em Betel alça[C]rá
[G]Padrão de a[D]mor,
[G]Eu sempre hei de ro[C]gar
[G]Mais perto quero es[D]tar,
[G]Mais perto quero es[C]tar,
[G]Meu [D]Deus, de [G]Ti!

{comment: Estrofe 4}
[G]E, quando Cristo, en[C]fim,
[G]Me vier cha[D]mar,
[G]Nos céus com serafi[C]ns,
[G]Irei mo[D]rar.
[G]Então me alegra[C]rei
[G]Perto de Ti, meu [D]Rei.
[G]Perto de Ti, meu [C]Rei,
[G]Meu [D]Deus, de [G]Ti!`,
  },
  {
    slug: "por-nossa-patria-oramos",
    title: "Por Nossa Pátria Oramos",
    artist: "João Gomes da Rocha · Harpa Cristã 636",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "pátria", "oração", "intercessão", "domínio público"],
    key: "C",
    bpm: 84,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Letra: João Gomes da Rocha (1861–1947); Harpa Cristã nº 636.",
    notes:
      "Oração pela pátria, pela igreja e pela paz social. Bom para cultos cívicos e intercessão pelo Brasil.",
    chordpro: `{comment: Estrofe 1}
[C]Por nossa Pátria ora[F]mos
[C]A ti, supremo [G]Deus!
[C]Por nosso lar clama[F]mos
[C]A ti, ó Rei dos [G]céus!
[F]Bendize a vida pasto[C]ril,
[G]Governa o brio senho[C]ril,
[F]Modera a lida mercan[C]til!
[G]Deus salve a Pá[C]tria!

{comment: Estrofe 2}
[C]Da Pátria que nos des[F]te,
[C]Desvie tua [G]mão
[C]De desgraças, fome e [F]peste,
[C]Perfídia e sedi[G]ção!
[F]Sustenta a ordem nacio[C]nal,
[G]O bom governo impar[C]cial,
[F]E dá-nos graça divi[C]nal!
[G]Deus salve a Pá[C]tria!

{comment: Estrofe 3}
[C]Dá-nos real civis[F]mo,
[C]Fiel, constante, au[G]daz!
[C]Promove o cristianis[F]mo
[C]Do Príncipe da [G]paz!
[F]Da Pátria afasta crenças [C]vãs,
[G]Derrama bênçãos tempo[C]rãs!
[F]Dominem só doutrinas [C]sãs!
[G]Deus salve a Pá[C]tria!

{comment: Estrofe 4}
[C]A tua Igreja infla[F]ma
[C]Com zelo e terno a[G]mor,
[C]E seja o seu progra[F]ma
[C]Cumprido com vi[G]gor!
[F]Então, os salvos de Je[C]sus,
[G]Lutando firmes pela [C]Cruz,
[F]Difundirão de Cristo a [C]luz
[G]Por toda a Pá[C]tria! Amém.`,
  },
  {
    slug: "oracao-pela-patria",
    title: "Oração pela Pátria",
    artist: "William Edwin Entzminger · Harpa Cristã 634",
    category: "protestante",
    tags: ["brasil", "harpa cristã", "hinódia brasileira", "pátria", "oração", "intercessão", "domínio público"],
    key: "G",
    bpm: 100,
    meter: "4/4",
    language: "pt",
    source:
      "Hino da hinódia brasileira em domínio público. Letra: William Edwin Entzminger (1859–1930), escrita no Brasil; Harpa Cristã nº 634. Autor falecido em 1930.",
    notes:
      "Oração pela nação e pela evangelização do Brasil, com citação do Hino Nacional. Bom para cultos cívicos, Dia da Independência e intercessão pelo país.",
    chordpro: `{comment: Estrofe 1}
[G]Minha Pátria para [C]Cristo!
[G]Eis a minha peti[D]ção.
[G]Minha Pátria tão que[C]rida,
[G]Eu te dei meu cora[D]ção.
[C]Lar prezado, lar for[G]moso,
[C]É por ti o meu a[D]mor.
[G]Que o meu Deus de excelsa [C]graça
[G]Te dispense seu fa[D]vor!

{comment: Coro}
[G]Salve Deus a minha [C]Pátria,
[G]Minha Pátria varo[D]nil!
[G]Salve Deus a minha [C]terra,
[G]Esta terra do Bra[D]sil!

{comment: Estrofe 2}
[G]Quero, pois, com alegri[C]a,
[G]Ver feliz a mãe gen[D]til,
[G]Por vencer o Evange[C]lho
[G]Nesta terra do Bra[D]sil.
[C]Brava gente brasilei[G]ra,
[C]Longe vá temor ser[D]vil;
[G]Ou ficar a Pátria [C]salva,
[G]Ou morrer pelo Bra[D]sil!

{comment: Coro}
[G]Salve Deus a minha [C]Pátria,
[G]Minha Pátria varo[D]nil!
[G]Salve Deus a minha [C]terra,
[G]Esta terra do Bra[D]sil!`,
  },
];

const raw = fs.readFileSync(songsFile, "utf8");
const existing = JSON.parse(raw);
if (!Array.isArray(existing)) throw new Error("data/songs.json não contém um array");

const bySlug = new Map(existing.map((song) => [song.slug, song]));
let added = 0;
let updated = 0;

for (const hymn of hymns) {
  const song = {
    ...hymn,
    createdAt: bySlug.get(hymn.slug)?.createdAt ?? "2026-02-01T00:00:00.000Z",
  };
  if (bySlug.has(hymn.slug)) updated += 1;
  else added += 1;
  bySlug.set(hymn.slug, song);
}

// As composições de demonstração da primeira versão não fazem parte do
// repertório histórico. Pange Lingua e Ave Maria permanecem porque são textos
// litúrgicos reais em domínio público.
const demoSlugs = new Set([
  "santo-e-o-senhor",
  "vem-espirito-de-amor",
  "teu-coracao-me-chama",
  "cantarei-tua-bondade",
  "no-silencio-desta-noite",
  "aleluia-ressuscitou",
  "salmo-23-o-senhor-e-meu-pastor",
  "teu-somente-teu",
]);

const merged = [...bySlug.values()].filter((song) => !demoSlugs.has(song.slug));
const removed = bySlug.size - merged.length;
const tmp = `${songsFile}.${process.pid}.tmp`;
fs.writeFileSync(tmp, JSON.stringify(merged, null, 2) + "\n", "utf8");
fs.renameSync(tmp, songsFile);

console.log(
  `Catálogo atualizado: ${added} hinos adicionados, ${updated} atualizados, ${removed} demos removidos, ${merged.length} no total.`,
);
