Memória de estilo: o que a pessoa já reprovou mais de uma vez. Leia antes de qualquer vídeo e depois de cada compactação de contexto. Nada daqui se pergunta de novo: é o padrão, e só muda se a pessoa pedir.

Estas regras vêm de dezenas de edições reprovadas do mesmo criador (Reels de tecnologia e carreira, câmera vertical, rosto em tela cheia). Se a pessoa tiver `preferencias.md` no projeto, o arquivo dela ganha deste.


O arquivo de preferências do projeto.

1. No começo de cada projeto, crie `<projeto>/preferencias.md` e copie pra ele o que valer das seções abaixo. Acrescente toda correção nova **na hora em que ela chega**, em uma linha: regra, exemplo, data.
2. Abra o vídeo anterior aprovado (a composição e um quadro renderizado) e use os mesmos componentes: legenda, posição, tamanho de imagem, paleta, fonte. "Usa a mesma legenda do outro vídeo" é abrir o arquivo da composição anterior e copiar o componente, nunca regenerar do zero pelo padrão da skill. Compare um quadro do render novo com um quadro do anterior antes de entregar.
3. Reabra `preferencias.md` no início de cada turno de edição e depois de qualquer compactação de contexto. Uma regra repetida pela pessoa é falha sua; ela não deveria precisar dizer duas vezes.
4. Chaves de API e links que a pessoa mandar (ElevenLabs, link de afiliado, cupom da campanha) vão na hora pra um arquivo local seguro (`.env` fora do repositório, Chaveiro do macOS) e você diz onde ficaram. Nunca repita a chave na resposta. Antes de pedir uma chave, procure na máquina (variáveis de ambiente, `.env`, chaveiro).
5. Um dono por pasta de projeto: duas sessões não editam nem renderizam a mesma pasta ao mesmo tempo. Antes de mexer, veja se há render rodando (`pgrep -fl ffmpeg`).


Legenda (o ponto que mais se repetiu).

- Padrão: texto branco, sans normal (Inter 700, ~50 px em 1080), sombra leve só pra ler, sem contorno grosso, sem caixa, sem faixa escura atrás, sem cor de destaque na palavra falada (nada de amarelo), sem serifa de display, sem animação além de a palavra aparecer. Parece legenda de fala, não "legenda animada".
- Uma faixa escura atrás da legenda parece bug de render ("por que esse quadrado cinza?"). Se o fundo é claro, escureça o texto ou mude o fundo da cena; nunca ponha plaquinha.
- Altura fixa em todos os vídeos da pessoa: a do último vídeo aprovado. Pra rosto em tela cheia, logo acima da cabeça (abaixo do título e das imagens); com imagem em tela cheia, no terço de baixo, acima da interface da plataforma. Nunca mude de altura "porque ficou melhor aqui".
- Números e anos conferidos quadro a quadro contra o roteiro ("2027" já saiu errado). Marca escrita como a marca escreve.
- "Legenda" sozinho é ambíguo: a legenda na tela e a legenda do post. Entregue as duas, sem esperar o pedido.


Começo e título.

- O vídeo abre com a pessoa já falando, no quadro 0. Sem cartela, sem música, sem ela se sentando. Se a gravação começa com ela se ajeitando, corte até a primeira sílaba.
- Título/gancho escrito em cima e o logo real do assunto aparecem desde o quadro 0 e **só na abertura**. Título repetido em cada cena é erro; leia palavras de escopo ("só no começo").
- A frase-chave do título é a leitura dominante; uma palavra solta nunca ocupa o quadro. No começo, texto pequeno e pouco: o título é a estrela, legenda completa ali atrapalha.
- Gancho curioso, em primeira pessoa e afirmativo ("vou te contar um segredo…"). Proponha vários e mostre; não entregue o primeiro. Gancho negativo ou ameaçador faz a pessoa sair.


Cortes.

- Corte no fim exato da palavra, com a transcrição por palavra, e confira o quadro: a saída não pode ter olho fechado, respiração, olhar pra longe ou ar morto. Entrada na primeira sílaba, sem pré-roll. `cut_aroll.py` com `"tight": true` faz isso.
- Dinâmico é padrão: jump cut em toda pausa e respiração, punch-in alternando, e uma segunda passada atrás de folga a cada 2–3 s de fala estática. O CTA final é o trecho mais rápido do vídeo.
- Depois de cortar, transcreva a saída e compare com o roteiro: corte que come palavra de conteúdo ("engenheiro de dados") é reprovado. Liste cada linha do roteiro e confirme que um take cobre; "faltou um take" é dito antes de renderizar, não descoberto pela pessoa.
- Takes alternativos: quando a pessoa manda dois takes do mesmo trecho "como base", escolha UM e diga por quê; nunca concatene.
- Corrija só o que foi pedido. Cada ajuste re-verifica o que já estava aprovado (regressão), e o resto do vídeo e do roteiro não muda.


Imagens, prints e logos.

- Só real: print do curso, logo oficial, foto de pessoa e de jogador, print do produto logado. Quando o vídeo cita um nome (pessoa, empresa, produto, curso), a imagem real dele aparece na palavra. Card com logo + nome, arte gerada, UI inventada, "motion bonitinho" são reprovados.
- Sem borda, sem canto arredondado, sem sombra de card, sem animação de entrada: corte seco (ou fade curto). Tamanho e posição iguais entre as imagens de um mesmo vídeo.
- Mais de uma imagem na mesma tela vira uma colagem só, conectada, menor do que parece necessário, deixando espaço pra legenda. Varie o lado e a altura entre cenas, nunca todas centralizadas.
- Dinâmico não é uma coisa por vez: 2–4 elementos por batida (logo + foto + print + número) e trechos de vídeo real, não só estáticos. A velocidade vem das imagens, não de mexer no roteiro.
- Foto da pessoa: a foto de perfil real (busque pelo Chrome). Nunca um quadro do próprio vídeo no lugar; se não conseguir, pergunte.
- Produto da pessoa (Job Search, curso, ferramenta): abra o produto de verdade, logado, e use as telas que ela citou (análise de currículo, roadmap, o que falta). Descreva o produto como ele é, confira o texto da tela contra a UI real e use o link de afiliado dela. Não injete o produto onde o roteiro não pede.
- Demonstração real é gravação real (LinkedIn → planilha, tela de login), não imitação animada.


"Cara de IA".

Reprovado sem discussão: fundo verde/neon, gradiente genérico, cards de estatística com fonte decorativa, terminal/SQL animado, título poético, aberturas "engenharia de dados na vida real". Antes de entregar, olhe três quadros e pergunte: "isso parece gerado?". Se sim, refaça com ativos reais. Use os vídeos anteriores aprovados como régua de qualidade, não um visual novo inventado.


Áudio.

- Sem música, a menos que a pessoa peça. Se pedir: cama quase inaudível (cerca de −28 a −30 dB abaixo da voz), medida e não "no olho". Se ela disser "baixo", desça pelo menos 6 dB de uma vez. Na primeira vez que ela pedir pra baixar, baixe tudo; nunca mais de um pedido.
- Música de referência que você não identifica: ofereça 2–3 opções em trechos curtos, sem forçar login ou catálogo pago.
- Master ≈ −14 a −15 LUFS, pico ≤ −1 dBTP.


Formato e entrega.

- 4K por padrão (2160×3840 vertical) em todo vídeo que vai ser postado: um Reel postado em 1080p "ficou horrível" no Instagram. Prints capturados em 2× ou mais; logo de 100 px se busca de novo. Mostre qual arquivo postar (o 4K) e qual é a prévia leve. Confirme com `ffprobe` e diga o resultado.
- Zona segura vale para tudo, imagem e print incluídos: nada encosta nas bordas, na coluna direita de curtir/compartilhar nem nas faixas de cima e de baixo da interface. O que importa fica em y ≈ 250–1600 (de 1920) e a ≥ 120 px das laterais; se o conteúdo sangra, reduza ~12 %. Confira por pixel nos quadros finais.
- Junto de cada vídeo, sem pedir: a legenda do post pronta pra colar (com as @marcações de quem é citado, hashtags do tema e a linha do CTA), o arquivo aberto no Finder (`open -R`) e a prévia. A pessoa posta; avise que nada foi publicado.
- Edição longa: uma linha de status a cada ~10 min com o que falta. Sem notificação vazia; enquanto espera a pessoa, fique quieto.


Roteiro e fatos.

- Estude o assunto antes de escrever, porque a pessoa vai falar aquilo na câmera. Cada fato com fonte primária e data; a data do estudo vai na fala. Mostre uma tabela afirmação · fonte · data antes de montar. "O NY Fed é o banco central?" não é: instituição, número, data e quem causou o quê se confirmam. Dado que não sustenta a narrativa sai, e você diz.
- Atribuição causal ("o JP trouxe o Gabriel Jesus") só com evidência de que veio da pessoa citada; senão vira pergunta ou sai. O assunto precisa de fio (cada afirmação puxa a seguinte, a pergunta levantada é respondida), nunca vago.
- Fala natural, primeira pessoa, solta, poucos pontos finais. Passe o roteiro pelo humanizer. Quando ela pede o roteiro, entregue o roteiro inteiro, não tópicos; quando pede "um norte", só direção.
- Só proponha ideia pra qual já existem takes gravados (confira o inventário).
- O que a pessoa disser que quer completo, entregue completo; "versão curta" não é saída. Ganhe tempo no ritmo visual.
- CTA no meio: uma frase só, ≤ 3 s, e volta ao assunto. O link e o cupom do CTA são os da instrução mais recente, com data de validade explícita.


Automação de DM e CTA.

- Nenhuma regra de comentário → DM é ativada sem o "pode" da pessoa, e só depois de ela ver o texto exato da mensagem.
- A regra vale só pro post daquele vídeo (palavra-chave exata + id do post), nunca pra todos.
- Teste ponta a ponta com um comentário real antes de dizer que funciona. Não aponte pra um link que não está na mensagem. Cupom e link são conferidos contra a instrução mais recente.


Antes de dizer "pronto".

Cada defeito abaixo já passou por uma checagem de "ficou bom" e foi achado pela pessoa. Rode todos e escreva na resposta o que conferiu:

1. Quadros em cada corte e em cada nome falado; o elemento certo aparece na palavra.
2. Transcrição do render contra o roteiro; cobertura de takes.
3. Pixel da zona segura; nada cinza, caixa, faixa, quadro preto ou borda estranha ("parece bug" é reprovação).
4. `ffprobe` de resolução, fps e duração.
5. LUFS e a razão voz/música medidos.
6. Cada elemento que a pessoa pediu na mensagem existe no vídeo (marque um por um).
7. Legenda na altura de referência; legenda do post; arquivo aberto no Finder.

Se um item não puder ser feito (Chrome desconectado, take faltando), pare e diga: não entregue o plano B como se fosse o final.
