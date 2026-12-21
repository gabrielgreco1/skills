# Motion: especificação e construção das transições

## 0. Movimento que prova o mecanismo (a régua de qualidade)

Animação “barata” é a que não tem relação com o assunto: caixas genéricas que entram com fade, um pulso decorativo, setas que aparecem inteiras. O aluno vê movimento e não aprende nada com ele. A régua desta skill: **se tapar a frase do passo, o movimento sozinho ainda conta o que aconteceu**.

Para cada passo, escreva antes de desenhar (coluna “o que se move” do roteiro):

```text
o que viaja         → a coisa real, com o nome verdadeiro (pedido #42, a linha do banco, o pacote DNS)
de onde → para onde → partes nomeadas do sistema, com direção
o que muda          → o estado que o movimento causa (contador, “vazia → 1 pedido”, cor, acende/apaga)
quem age            → a parte que acende enquanto age (glow); as outras ficam neutras
ordem               → no máximo um evento causal por passo
```

Regras:
- Objetos reais, nunca formas genéricas: componentes com nome (`LessonKit.node`), conexões com direção que se desenham (`edge`), a coisa que viaja carrega seu conteúdo real (`packet`), filas e buffers que enchem e esvaziam (`queue`). Veja `examples/fluxo.html`.
- Todo deslocamento segue o caminho da conexão (curva ou reta), com ease-in-out, saída com pequeno pop e chegada com pulso; rastro leve só enquanto viaja.
- O estado muda **por causa** do movimento: o contador sobe quando o pacote chega, não antes. Texto e desenho derivam do mesmo modelo.
- Proibido como única animação do passo: fade-in de caixas, pulso sem causa, setas que surgem prontas, “brilho” decorativo. Entradas calmas servem para apresentar as partes uma vez, no primeiro passo; depois os passos são movimento causal.
- Um passo, um evento. Dois eventos viram dois passos, cada um com sua frase.
- Marque o que o olho deve seguir (`data-qa-focal`) e use câmera quando o desenho passar de ~8 partes.
- Revise os frames de movimento em tamanho real e reprove qualquer cena que pareça “diagrama de slide com fade”.

## 1. Atribuir significado ao movimento

Antes de escolher uma curva, escreva o que a mudança visual significa. O aluno deve conseguir apontar a causa e a consequência na cena.

| Movimento | Significado possível | Risco de interpretação |
|---|---|---|
| Translação | Uma entidade percorre um caminho | Sugerir transporte quando só houve comunicação de estado |
| Crescimento | Uma quantidade aumenta | Mudar largura e altura e exagerar a percepção de volume |
| Conexão desenhada | Uma dependência se torna relevante | Sugerir causalidade não estabelecida |
| Expansão de componentes | Revelar estrutura interna | Inventar separação física de uma estrutura lógica |
| Destaque | Direcionar atenção | Parecer mudança de estado quando é só foco |
| Zoom | Inspecionar um detalhe | Perder a orientação do conjunto |
| Mudança de cor | Estado ou categoria | Codificar dois significados na mesma cor |

A mera aparição de um elemento pode servir à leitura, mas não substitui a animação do mecanismo central.

## 2. Definir o contrato da transição

Para cada transição, registre:

```text
estado anterior
estado de destino
propriedades contínuas
propriedades discretas
instante de cada mudança discreta
texto durante o movimento
momento de conclusão
estado que permanecerá após a pausa
```

Uma task “running” é discreta; a posição de um token na aresta é contínua. Um volume é contínuo; o feedback “transferência completa” só aparece quando o destino foi alcançado.

Ao pausar em 40%, todos os elementos precisam concordar com 40%. Não use um contador independente para fingir progresso.

## 3. Tempo local, eventos e easing

Use segundos de tempo local da etapa. Normalize cada segmento:

```js
const u = clamp((time - begin) / (end - begin), 0, 1);
const p = easeInOutCubic(u);
const x = lerp(startX, endX, p);
```

Cada segmento tem limites explícitos. Não derive a posição acumulando diferenças a cada frame: uma busca direta precisaria repetir o passado e erros numéricos se acumulariam.

Escolha a curva pela propriedade:

- **Linear:** passagem uniforme de tempo, transferência com taxa constante, comparação física que exige taxa constante.
- **Ease in/out:** deslocamento de um foco ou entidade entre posições sem promessa de velocidade constante.
- **Ease out:** entrada de uma anotação que precisa assentar rapidamente.
- **Spring:** apenas para ênfase que tolere overshoot; nunca para quantidade negativa, probabilidade fora de [0,1] ou geometria que sairia do quadro.

Não use easing em um fenômeno cuja taxa é o próprio conteúdo sem explicar a diferença. Se ensina velocidade constante, animar a posição com ease-in/out ensina outra coisa.

## 4. Movimento natural

O aluno deve sentir calma e continuidade:

- Entradas com `M.enter(t, início, 0.5)`: fade + subida de ~14 px. Grupos com `M.stagger` (60–180 ms entre itens).
- Deslocamentos com `easeInOutCubic` em 0,8–1,4 s; a entidade mantém forma e cor durante o caminho.
- Chegada marcada com `M.pulse` (anel ou leve aumento) ou `M.spring` (≤ 4% de overshoot, só ênfase).
- Câmera (`M.camera`) acompanha o foco quando o desenho é grande; mova a câmera e o objeto juntos, com a mesma curva.
- Mocks: `M.typed` a ~30 caracteres/s; linhas de saída entram uma a uma com `enter` curto.
- Depois da revelação, o passo para. Nada pisca, gira ou se repete em loop.

## 5. Pacing de referência

Comece com um ritmo calmo de estudo:

| Evento | Referência inicial |
|---|---|
| Destaque de atenção | 0,20–0,35 s |
| Entrada de rótulo curto | 0,35–0,55 s |
| Deslocamento legível | 0,80–1,60 s |
| Comparação ou expansão estrutural | 1,50–2,50 s |
| Assentamento após a mudança | 0,40–0,80 s |

Ajuste pela distância, densidade e necessidade de leitura. Esses tempos são decisões de design, não leis de aprendizagem.

Uma entrada de 0,4 s não dá 0,4 s para ler um parágrafo. O texto deve permanecer no endpoint. Se houver reprodução contínua, adicione hold suficiente ou deixe o parágrafo fora da faixa que será substituída.

Evite dois movimentos grandes simultâneos quando a pessoa precisa comparar seus significados. Se a simultaneidade for o conteúdo — por exemplo, conservação de quantidade — preserve-a e dê foco ao vínculo.

## 6. Antecipação, ação e consequência

Uma transição didática costuma ter:

1. Orientação do olhar para a entidade relevante.
2. Ação que muda o modelo.
3. Consequência acompanhada pelos rótulos.
4. Destaque da relação que deve ser compreendida.
5. Pausa estável para inspeção.

Não force essa sequência quando ela falsificar o fenômeno. Em uma transação atômica, mostrar publicação parcial como se fosse observável pode ser enganoso. Use um estado de preparação e uma troca no instante do commit.

## 7. Identidade e trajetórias

A mesma entidade mantém ID, rótulo e papel semântico. Quando precisar mudar a forma, preserve âncoras reconhecíveis.

Uma trajetória deve evitar texto e controles. Use linha reta quando ela explicar o caminho; use uma curva para desviar de conteúdo ou representar uma rota documentada. Não faça arcos decorativos em toda transição.

Para uma curva cúbica:

```js
const point = cubicBezier(P0, P1, P2, P3, p);
```

Parametrização por `p` não garante velocidade espacial constante. Se a velocidade for importante, use amostragem por comprimento de arco ou uma trajetória simples com comprimento conhecido. A receita incluída não deve ser apresentada como simulação física de velocidade constante.

## 8. Entradas, saídas e troca de texto

Componha os blocos de texto antes da animação. Não adicione palavra a palavra ao DOM se isso fizer as palavras existentes mudarem de posição.

Quando um título substitui outro na mesma região:

```text
0,00–0,20: título anterior sai
0,20–0,25: região fica livre
0,25–0,65: título novo entra
```

Em uma comparação lado a lado, os dois textos podem coexistir em regiões distintas. Sobreposição espacial sem intenção é um defeito, mesmo que dure apenas dois frames.

Anotações numéricas precisam de largura reservada, unidades e arredondamento consistente. O valor exato do modelo continua disponível mesmo que a exibição seja arredondada.

## 9. Estado, foco e tempo de leitura

Foco visual e estado são camadas diferentes. Uma borda azul para “elemento em foco” não pode ser confundida com a cor que significa “executando”. Mostre o estado em texto quando necessário.

A voz do passo (sob o desenho) deve acompanhar o que está acontecendo. Há três estratégias:

- Descrição da ação contínua: “A transfere quantidade para B”.
- Texto derivado: “Foram transferidas 4 de 10 unidades”.
- Revelação no fim: “Transferência concluída” aparece apenas no endpoint.

Evite um texto final fixo enquanto a geometria ainda mostra o estado anterior.

## 10. Movimento reduzido

Use os mesmos estados e entradas. Troque a transição por um salto controlado ao endpoint, com a explicação pertinente. O botão de etapa avança uma etapa, inclusive com movimento reduzido; ele não pode avançar duas porque o código aplicou a preferência depois da navegação.

Se um movimento comunica informação essencial que some no salto, ofereça uma sequência de estados ou comparação estática equivalente.

## 11. Determinismo e inspeção

A função de renderização recebe estado e produz imagem. O player pode usar `requestAnimationFrame` para fornecer o tempo; a cena não pode consultar o relógio por conta própria.

Proíba dentro do render:

- `Date.now()` e tempo de rede para decidir o conteúdo.
- `Math.random()` sem seed explícita.
- `setTimeout` para mudar entidades.
- Transições CSS que não respondem ao seek.
- Incrementos acumulados como `x += velocidade`.

Calcule o frame completo a cada chamada. Se não reconstruir o DOM, restaure explicitamente cada propriedade alterável, incluindo visibilidade, conteúdo, posição e classes.

Revise instantes antes e depois de eventos, mais os frames intermediários. Um endpoint perfeito pode esconder um rótulo que cruza o diagrama ou um número que salta. Consulte [captura e revisão](08-captura-e-revisao.md).
