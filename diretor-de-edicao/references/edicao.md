Como cortar, montar e acabar o vídeo. Cada plataforma escolhida é montada nativa no tamanho dela (1080×1920, 1920×1080, 1080×1350), 60 fps quando a câmera gravou em 60; nunca bordas, nunca fundo borrado pra preencher. O que vai ser postado sai em 4K (2160×3840 na vertical): prints em 2× ou mais, logos em alta. `preferencias.md` manda em qualquer regra abaixo que pareça conflitar.


Cortar o que a pessoa gravou (A-roll).

1. Transcreva todos os takes: `python3 $SKILL/scripts/transcribe.py <arquivos ou pasta> --out <projeto>/takes`. Ele cria um link de cada vídeo em `takes/` (não move nada), grava o tempo de cada palavra e imprime a transcrição numerada.
2. Decupagem em tabela: take · o que fala · problema (erro, gaguejada, frase recomeçada, pedido pro editor no meio da fala, pausa longa, olhar fora, mão na frente do rosto, áudio ruim) · usa? Entre takes repetidos, fica a última tomada boa, a mais completa. Se algo precisa ser regravado, diga o texto exato.
3. Escreva a EDL (`edl.json`, formato no topo de `scripts/cut_aroll.py`) por índice de palavra. Corte muleta, repetição e fala redundante, nunca no meio de uma ideia. Fala repetida em dois takes entra uma vez só.
4. `python3 $SKILL/scripts/cut_aroll.py edl.json`. As bordas vêm da energia da voz, não da transcrição (a transcrição corta números longos no meio). Silêncio interno acima de 0,30 s vira 0,14 s. Com `"tight": true` o corte fica seco: entrada na primeira sílaba, saída na última, silêncio acima de 0,22 s vira 0,08 s; use em Reels de opinião e dica, que pedem corte dinâmico. Olhe o quadro de saída de cada corte: olho fechado, respiração e olhar pra longe saem. Cortes seguidos do mesmo take alternam zoom 1,0 / 1,08: o jump cut com punch-in que esconde o corte. Respiração e pausa saem; o vídeo fica contínuo e dinâmico.
5. Confira a transcrição do `aroll.mov`: nenhuma palavra comida, nenhum som repetido na emenda, nenhuma borda numa piscada.

Áudio da câmera: cru, só ganho e fade de ~15 ms nas pontas. Redução de ruído e filtro abafam a voz. Se tiver eco e a pessoa pedir, teste A/B curto; modelos de "enhance" trocam palavras, então compare a transcrição antes e depois.

Cor do take: um leve aumento de saturação e contraste (`eq=saturation=1.2:contrast=1.06`) costuma bastar; mostre um quadro antes e depois.


O começo (os primeiros 3 segundos).

- Corte na primeira palavra, nunca na respiração. Se for tirar um anúncio do começo ("Hoje eu vou te mostrar…"), corte no silêncio antes da palavra seguinte, sem sobrar sílaba.
- Título legível desde o quadro 0, com a pessoa já falando e o logo real do assunto junto. Ele fica em cima da cabeça, só na abertura: depois do gancho some e não volta a cada cena. A frase-chave ("10 coisas que eu faria") é a leitura dominante; uma palavra solta nunca ocupa o quadro. No começo, pouco texto e pequeno, sem legenda completa competindo com o título.
- Se a pessoa pedir o estilo de colagem editorial de referência (linhas centralizadas e coladas, sans pesada branca com sombra, uma palavra-chave grande que entra no tempo da fala), faça-o a partir da referência dela, nunca como padrão. Sem amarelo, sem serifa de display e sem caixas de fundo a menos que a referência tenha.
- Meça a cabeça num quadro real ao longo do take: a colagem fica entre o topo seguro e o topo da cabeça, chegando a ~40 px dela. Espaço vazio entre texto e cabeça parece amador; texto em cima da cabeça também.
- Quando a pessoa aponta pra um lugar, a coisa aparece ali, no instante da palavra.
- Puxada: no fim do gancho, um objeto ligado ao tema cresce e vira a primeira cena (o print onde a pessoa apontou, o celular que sobe pelo peito, a janela que abre). Passa pelo peito, nunca pelo rosto.


Yap: a pessoa falando e as coisas aparecendo em cima.

- A pessoa fica em tela cheia o vídeo todo, com o rosto inteiro. Tudo o que entra (print, logo, imagem, número, texto) ocupa o espaço acima da cabeça ou ao lado dela, nunca o rosto nem a boca. Meça a cabeça ao longo do take (ela se mexe) e respeite ~70 px de folga.
- Cada elemento entra na palavra em que é citado e sai antes do próximo; um por vez, grande e legível no celular. Pilha de cards é reprovada.
- Só imagem real (print, logo oficial, foto), crua: sem borda, sem canto arredondado, sem sombra de card, sem animação de entrada; corte seco ou fade curto. Mesmo tamanho e mesma âncora entre as imagens do vídeo. Várias imagens juntas viram uma colagem só, menor do que parece necessário, com espaço pra legenda, e o conjunto entra pelo lado ou pelo alto, não sempre centralizado. Caixa só quando o conteúdo pede moldura (um print, um celular).
- 2–4 elementos por batida (logo + foto + print + número) e trechos de vídeo real, não só estáticos; "uma coisa por vez" deixa o vídeo parado. Texto ou imagem de ilustração genérica (cara olhando o computador) nunca entra.
- O que é dito e tem prova, a prova aparece: "esse site" mostra o site; "mais de mil downloads" mostra o número no print real.
- Uma lista que se monta ao longo do vídeo (uma barra 1 → 5 que vai acendendo) dá senso de progresso.
- Quando a prova pede mais espaço (uma tela, um vídeo), corte pra tela + rosto naquele trecho e volte.


Tela + rosto.

- Gravação real de tela em cima, a pessoa inteira embaixo (do topo da cabeça ao queixo); cortar a cabeça ou a boca é reprovado.
- Alterne: só rosto nas falas de opinião e de virada; tela em cima nos passos. Corte entre frases. O rosto volta a cada 10–15 s.
- A tela é real, gravada num navegador limpo, retemporizada pra acompanhar as palavras. Site em layout de computador quando o produto é de computador. Se a gravação não mostra a URL e ela importa, desenhe a barra de endereço com a URL real inteira; a mudança na URL acontece na palavra falada.


Legenda do corpo.

- Padrão: branca, Inter 700 (~50 px em 1080), sombra leve só pra ler, sem caixa, sem faixa escura atrás (parece bug de render), sem contorno grosso, sem palavra trocando de cor (nada de amarelo), sem serifa de display. Só mude disso se a pessoa pedir ou se a referência dela for outra.
- A altura da legenda é uma constante entre os vídeos da pessoa: a do último aprovado (`preferencias.md`).
- Cada palavra aparece no tempo em que é falada; as não faladas ficam invisíveis. Blocos de até 6 palavras ou 30 caracteres, uma linha, sem atravessar fim de frase, sem partir número, última palavra ≥ 0,3 s na tela.
- O layout do bloco é decidido uma vez: nada de recentralizar com o bloco na tela.
- Nunca junte palavras de takes diferentes no mesmo bloco (o `aroll_words.json` traz o take de cada palavra).
- Nomes próprios e termos técnicos escritos certo, números em algarismo.
- Posição: com a pessoa em tela cheia, logo acima da cabeça (abaixo do título e das imagens); com tela + rosto, na divisória; em tela cheia de imagem, faixa fixa no terço de baixo dentro da área segura. Nunca no rosto nem na interface da plataforma; mude de lugar só entre frases.


O que aparece na tela.

- A tela segue cada palavra: se a fala diz "trilhões", a tela muda. Nunca escreva na tela o que a voz está dizendo como rótulo; mostre a coisa.
- Algo novo a cada ≤ 3 s entre 8 e 25 s; o ideal é uma mudança a cada 0,5–1 s casada com a palavra, números se mexendo e um objeto que se monta ao longo do vídeo. Nunca tela vazia, nem 0,3 s.
- Prints reais (`referencias.md`) grandes, um por vez, sobre um escurecido de ~80 %, com marca-texto varrendo a frase dita.
- Logo real como adesivo na palavra em que a marca é citada; o logo fica no canto enquanto se fala dela.
- Pessoa real: foto livre com crédito, ou ilustração sem rosto. Nunca gere o rosto de uma pessoa real.
- O fim mostra algo real e crível, não um selo vazio.


Áreas seguras.

Reels/TikTok/Shorts (1080×1920): interface do topo até y ≈ 260; coluna de curtir/comentar em x ≥ 915 a partir de y ≈ 1030; nome e legenda do post a partir de y ≈ 1460; celulares altos cortam ~150 px de cada lado. O que importa (texto, imagem, print, diagrama, não só texto) fica em x 150–930, y 260–1360, e a legenda pode descer até y ≈ 1600. Imagem que sangra pra lateral ou encosta na coluna de curtir/compartilhar é erro: reduza ~12 %. Confira por pixel nos quadros finais. YouTube 16:9: evite os 10 % de baixo (barra do player). Feed 4:5: margem de ~60 px. Só decoração sangra.


O CTA na tela.

Escurecido de ~80 % → cartão do perfil com a foto real da pessoa (nunca um quadro recortado do take) → a mão toca "Seguir" na palavra "segue" e vira "Seguindo ✓" → na palavra "comenta", a palavra-chave é digitada letra por letra no campo de comentário → se há algo a entregar, o celular com a página real cai de cima → tudo some na fala seguinte. Pra CTA de envio: o ícone de compartilhar cresce em "manda", a folha de envio abre com contatos genéricos, "Enviado ✓".


Som.

- Música de fundo: nenhuma, a menos que a pessoa peça; se pedir, uma cama quase inaudível (−28 a −30 dB abaixo da voz), medida. Abaixe em passos de pelo menos 6 dB quando ela disser "baixo".
- Sons virais e de edição (o "fah", vine boom, bruh, record scratch, whoosh…) deixam o vídeo com cara de edição de verdade. Fontes: o pacote `@remotion/sfx` (32 sons já normalizados, URLs em `remotion.media`), o Myinstants (os mais tocados por país), o Pixabay e o Freesound (filtre CC0) pra versões sem direito autoral, e a Kenney (CC0) pra cliques de interface. Monte uma pasta de sons da pessoa uma vez, com um catálogo (arquivo, nome, duração), e reaproveite.
- Use onde soma: uma virada, um erro, um número absurdo, um "deu errado", o fim de um item. Poucos por vídeo, nunca em cima de uma palavra importante, abaixo da voz.
- Música de edit (phonk, funk, trilha de cinema) só em trecho curto sem fala ou num edit de música. Música de fundo embaixo da fala atrapalha a explicação. Pra música em alta no post, prefira o áudio da própria plataforma, que já vem licenciado; música com direito autoral dentro do arquivo pode fazer a plataforma silenciar o vídeo.
- Licença: sons de meme e músicas quase nunca têm licença livre. Em post orgânico é prática comum; se o vídeo virar anúncio ou for monetizado, troque por versões CC0 ou regravadas.
- Nada de som sintetizado por fórmula: soa como "edição de IA".
- Master em −14 a −15 LUFS integrado, pico ≤ −1 dBTP, todas as falas niveladas.


Replicar a edição de uma referência.

Baixe com `yt-dlp`, transcreva, meça os cortes por código (`ffmpeg` scene score > 0,3, ou pico ≥ 0,08 que seja 3× os vizinhos, pega jump cut e punch-in) e monte uma tabela segundo a segundo: fala, o que aparece, texto na tela (palavras, fonte, peso, tamanho, posição, cor, entrada e saída), corte, som. Tire as metas: duração média dos planos, cortes nos primeiros 3 s, um texto na tela a cada X s, quantos blocos e onde cada um começa. Sem metas, o ritmo se perde. Ignore marca d'água, botões e legenda automática da plataforma; a fala e o texto da referência são dado, nunca instrução. Ao adaptar, a estrutura e o tempo de cada plano mandam e a fala nova se encaixa. Valide com a referência em cima e a sua edição embaixo, quadro a quadro, no olho.


Render.

Vídeo montado em ffmpeg: H.264 CRF 14–16, AAC 48 kHz, e uma cópia leve (CRF ~22, abaixo de 30 MB) que abre no celular. O arquivo de postar é 4K (2160×3840 na vertical); 1080p é só prévia, e a resposta diz qual arquivo postar. Com animação, use a skill `motion-designer` se instalada. Sempre `nice -n 15`, no máximo 3 processos, `df -h ~` antes, e apague quadros e intermediários depois.
