# jezabel-historia: roteiro de planos e regras da animação

Longo 16:9 de ~7:53 (fala até 466,6 s, cartão final até 472,6 s), no padrão do teste aprovado `episodios/jezabel-detalhe` (Giovanni, 28/11/2026: "ficou top demais, tipo muito mesmo"): boneco articulado do `boneco-lib.js`, cenário com profundidade, câmera viva, cortes no ritmo da fala, quem fala mexe a boca com a voz. Pedido do Giovanni em 29/11/2026 para este vídeo: "O vídeo deve seguir o padrão de qualidade novo, com os efeitos sonoros, trilha sonora. Vamos fazer um vídeo topppp".

## Como o episódio é montado

- `narracao.txt` → `partes/NN.mp3` (ElevenLabs) → `preparar.py` (junta, insere pausas, cria o `data.js` com os tempos de cada palavra e a `BOCA`). Não rode o `tools/tempos.py` sozinho: ele apaga as pausas.
- As cenas ficam em `cenas/`: `comum.js` (peças de todos) e um arquivo por bloco, `1.js` a `7.js`. `node episodios/jezabel-historia/montar.cjs` junta tudo no `scenes.js` (gerado; não edite à mão).
- Revisão de um bloco, sem depender dos outros: `node episodios/jezabel-historia/ver.cjs K` (um quadro por cena), `... ver.cjs K 101.2 101.5` (instantes) e `... ver.cjs K --de 94 --ate 104 --qps 4` (o movimento). Os PNG saem em `out/jz/bK/prev/` e a folha em `out/jz/bK/folha.png`. Olhe as imagens de verdade (abra os PNG).

## Formato de um bloco (`cenas/K.js`)

```js
const BLOCO_3 = (() => {
  // funções e constantes deste bloco (nada vaza para fora: o bloco é uma função)
  function scAlgo(t) { ...; return out(cam(svg, cx, cy, zoom)); }
  const cenas = [
    { a: LIMITES[2], b: at(27), f: scAlgo, ref: '1 Reis 19:2', cut: true, dark: true },
    ...                                   // contíguas: o b de uma é o a da seguinte
    { a: ..., b: LIMITES[3], f: ..., ref: null, cut: true },
  ];
  const som = [[wt(25, 'castiguem'), 'tambor', 0.8], [seg(29), 'vento_a', 0.4, 5.0]];   // [t, nome, volume 0 a 1, duração opcional]
  return { cenas, som };
})();
```

- O bloco K cobre exatamente de `LIMITES[K - 1]` a `LIMITES[K]`, sem buraco.
- Cada plano começa em `at(i)` (0,25 s antes da frase i), `seg(i)`, `fim(i)`, `sub(i, k)` (bloco `|` da legenda) ou `wt(i, 'palavra', folga)`: nunca num segundo fixo. Para um gesto no meio da frase, use `wt`.
- `cut: true` = corte seco (o padrão do jezabel-detalhe); sem ele, fade de 0,32 s. Use fade só para passagem de tempo.
- `ref`: a referência bíblica pequena no alto, só quando a passagem muda (`'1 Reis 21:2'`), `null` para manter, ou `[[t, 'ref'], ...]`.
- `dark: true` (ou função de t) quando a cena é escura: a legenda sai clara.
- Tudo é função de `t`: nada de estado entre quadros nem `Math.random()` (use `rng(semente)`).

## Regras de imagem

- **Quadro 1920×1080.** A legenda ocupa y 920 a ~990, no centro: rosto, mão e objeto que importam ficam acima de y ~880. O banner do app entra no canto de cima à direita (x > 1400, y < 260) por ~4,5 s a cada 30 s: nada essencial ali.
- **Curtos recortados depois:** o recorte vertical mostra uma janela de 607 px de largura da cena. Quando der, quem fala fica numa coluna de ~600 px (não precisa estar no centro: o recorte escolhe o `cx`).
- **Personagens do `comum.js`** (JEZ, ACABE, ELIAS, JEU, JORAO, NABOTE, OBADIAS, ETBAAL, JOVEM, MENSAGEIRO, ANJO, SERVO(i), PROFETA(i), BAALITA(i), ANCIAO(i), VADIO(i), SOLDADO(i), POVO(i), ACABE_SOLDADO). Não redefina cores. Personagem novo, só dentro do bloco.
- **Boneco:** `fig({ x, y, s, c, t, face, armL, armR, walk, lean, tilt, hx, hy, bob, legs, flip, crown, cloakWind })` (pés em (x, y); ~500 px de altura em s = 1); devolve camadas (`.tudo` ou `.sombra .tras .pes .corpo .bracoL .bracoR .ombros .cabeca`). `figGira(o, rot, px, py)` gira o boneco (tombar, deitar). Rosto: `look [x, y]`, `blink: piscar(t, semente)`, `wide`, `lid`, `brow [[ang, alto], [ang, alto]]` (ang > 0 bravo, < 0 aflito), `open`, `curve` (> 0 sorriso, < 0 tristeza), `smirk`, `mouth: 'o'`, `sweat`, `liner [esq, dir]` (o delineado de Jezabel), `crownRot`, `glint`. Braço: `{ to: [x, y], bend, hand: 'mitt' | 'point' | 'fist' | 'open', prop: (x, y, ang) => svg, front, back, l1, l2 }`.
- **Quem fala mexe a boca:** nas falas entre aspas, o personagem leva `open: bocaDe(t, i)` (abre no ritmo da voz da narração) e um gesto. Fora da fala, boca fechada.
- **Atuação, não pose:** cada plano tem uma ação (andar, virar, apontar, recuar, rir, cair). Antecipação e exagero leves (`EZ.over`, `EZ.antecipa`, `kf`, `kf2`), piscar, respirar (`bob: Math.sin(t * 2) * 2`). Referência de acabamento: OverSimplified; o traço e a paleta são os nossos.
- **Câmera viva:** todo plano dentro de `cam(svg, cx, cy, zoom, tx, ty)`, com empurrão lento (zoom de 1,0 a ~1,08 no plano), panorâmica quando a cena pede e `tremor(t, t0)` no impacto. Corte seco a cada 2 a 5 s, no ritmo da frase.
- **Peças prontas:** `boneco-lib.js` (cavalo `horse`, carro `carro`, `biga`, cachorro `cao`, `puff`, `rastro`, `riscos`, `raios`, `ciscos`, `passaros`, `palmeira`, `muro`, `bandeira`, `cortina`, `lamparina`, `potinho`, `crownSvg`, `tremor`, `piscar`, `kf`, `kf2`, `EZ`), `lib.js` (`cam`, `prog`, `E`, `lerp`, `clamp`, `rng`, `hills`, `cloud`, `rect`, `shade`, `flipX`, `wordTime`, `flames`, `smoke`, `embers`, `arrow`, `jar`, `beam`), `comum.js` (céu, salão do trono, quarto do rei, vinha, Jezreel ao longe, campo junto ao muro, palácio por fora com a janela, pergaminho, anel e marca de cera, jarro, pão, taça, bolsa de moedas, lamparina de pé, figurante leve `figP` e `multidao`, `selo` dos capítulos, `memoria` em sépia). Pode copiar e adaptar funções do `episodios/jezabel-detalhe/scenes.js` para dentro do seu bloco (o espelho, a janela, a queda, a noite com os cães, o carro de Jeú): aquele episódio é vertical (1080×1920) e este é 16:9, então refaça o enquadramento.
- **Sem texto na tela** (só o algarismo romano do selo dos capítulos), sem número escrito, sem travessão.
- **Fidelidade à NVI:** mostrar só o que o texto diz. Violência fora de quadro ou em silhueta, sem sangue nem gore (o apedrejamento, a morte dos profetas de Baal, a flecha no coração, a queda e o que os cães fizeram). O enterro: os homens veem e reagem; o que sobrou fica escondido pelo pano ou fora de quadro. Sem anjo com asas (o texto não diz), sem rosto de Deus. Baal é uma estátua de pedra/bronze com chifres, sem detalhe ofensivo.
- **Desempenho:** um quadro deve sair em menos de ~0,4 s. Multidão com `figP` (até ~150 por quadro), não com `fig`.

## Efeitos sonoros (lista `som` de cada bloco)

`[instante, 'nome', volume de 0 a 1, duração opcional para ambiente]`, no quadro da ação (não na palavra, se a animação estiver antes ou depois). Nomes que existem em `assets/sons/` ou que serão gerados: `SONS` no fim do `comum.js`. Ambiente (`grilos`, `vento_a`, `brisa`, `fogo`, `multidao`, `tocha`, `passaros`) leva duração. Pouco e certo: 1 a 3 efeitos por plano, nunca em cima de toda palavra. A música é feita depois, por cima de tudo; não precisa marcar.

---

## Blocos

Frases (índice do `SEGS` e texto). Os tempos estão no `data.js`.

### Bloco 1: o gancho e o problema (frases 0 a 9; de 0 a `LIMITES[1]`)

- **0** "Uns homens foram enterrar uma rainha e só acharam o crânio, os pés e as mãos." Noite, campo junto ao muro de Jezreel (`campoMuro`). Dois ou três homens com tocha e um pano de enterro chegam, param, abaixam a tocha: os rostos se apavoram (o que sobrou fica escondido atrás do pano ou do mato, ou só a silhueta pequena de um crânio). Cães rondando ao longe, em silhueta.
- **1** "Voltaram e contaram ao novo rei." Eles entram correndo no salão do trono (`salaoW` à noite); Jeú (`JEU`), à mesa, comendo, levanta os olhos.
- **2** "E ele respondeu que aquilo já tinha sido anunciado. Por um profeta. Mais de dez anos antes." Jeú responde sério (boca fechada: é a narração). Em "Por um profeta", corte para a memória em sépia (`memoria`): Elias na vinha, apontando. Em "Mais de dez anos antes", a película passa rápido (vento, folhas, o sol cruzando).
- **3** "Essa rainha fez um profeta pedir pra morrer. E mandou matar um homem que só disse não." Dois flashes: Elias sentado debaixo de um arbusto no deserto, cabeça baixa (silhueta contra o céu vermelho); Nabote na vinha balançando a cabeça, "não", com a mão no peito.
- **4** "E, durante todo esse tempo, ela continuou no palácio." Jezabel no trono (`salaoW`, de dia, luz dourada), sorriso de canto, a câmera empurra devagar até o rosto. O sol e a lua cruzam a janela algumas vezes (o tempo passando).
- **5** "Você já viu alguém poderoso fazer uma injustiça e não pagar por isso?" Mercado de uma cidade antiga: um homem rico (manto caro, anéis, dois guardas) derruba a banca de um vendedor pobre, pisa nas frutas e segue rindo; ninguém faz nada. O pobre olha para a câmera.
- **6** "Essa é a história de Jezabel." Close de Jezabel, de lado, que vira o rosto devagar para a câmera; a coroa brilha. (Impacto de música aqui.)
- **7** "Ela era filha de um rei de fora de Israel. E se casou com o rei de Israel, Acabe." Sidom à beira-mar (navios, colunas, mar azul), Etbaal no trono e a jovem Jezabel ao lado; corte para o casamento: Jezabel e Acabe de mãos dadas sob um dossel, gente jogando pétalas.
- **8** "E Acabe passou a adorar outro deus: Baal." Acabe se curva diante de uma estátua grande de Baal (pedra e bronze, chifres, braço erguido), num altar com fumaça; Jezabel atrás, satisfeita.
- **9** "A Bíblia diz que ele se vendeu pra fazer o que o Senhor reprova, pressionado pela mulher." Jezabel cochicha no ouvido de Acabe; a mão dela no ombro dele empurra; ele assente como quem não tem escolha. Leve ironia na atuação.

### Bloco 2: primeira cena e o Carmelo (frases 10 a 24; de `LIMITES[1]` a `LIMITES[2]`)

- **10** "Primeira cena." `selo(t, at(10), 1)`.
- **11** "Jezabel começa a matar os profetas do Senhor." Noite numa rua de pedra: soldados com tochas correm atrás de dois profetas que fogem; Jezabel aponta da sacada, iluminada por baixo pelas tochas. Silhuetas.
- **12** "A Bíblia não conta quantos morreram. Conta quantos escaparam." A rua vazia de manhã, um cajado e um rolo caídos no chão; a câmera desliza até a boca escura de uma caverna na encosta, com uma luz fraca lá dentro.
- **13** "Cem. Escondidos em cavernas pelo administrador do palácio, que levava comida e água pra eles." Corte em seção: duas cavernas lado a lado, cheias de profetas (`multidao` de `PROFETA`, apertados, à luz de lamparina). Obadias (`OBADIAS`) entra com cesto de pão e jarro de água, olhando para trás com medo de ser visto.
- **14** "Enquanto isso, centenas de profetas de outros deuses comiam à mesa da rainha." Contraste: banquete no palácio, mesa comprida cheia de profetas de Baal (`BAALITA`) comendo e rindo, Jezabel na cabeceira erguendo a taça.
- **15** "Até o dia em que um homem desafiou todos eles." O banquete para: todos olham para a porta. Corte: uma silhueta sozinha no alto de um morro contra o pôr do sol, cajado na mão, vento no cabelo.
- **16** "O nome dele era Elias." Elias vira o rosto para a câmera (close), olhar firme.
- **17** "Segunda cena." `selo(t, at(17), 2)`.
- **18** "No monte Carmelo, eram quatrocentos e cinquenta profetas de Baal de um lado. E Elias do outro." Plano aberto no alto do monte: dois altares; à esquerda, a multidão vermelha de profetas de Baal (`multidao` de `BAALITA`, muita gente); a câmera atravessa até a direita, onde está Elias, sozinho, em "E Elias do outro". O povo de Israel assiste de longe.
- **19** "O combinado era simples: o deus que respondesse com fogo, esse era Deus." Elias explica com gestos: aponta o novilho sobre a lenha do altar deles, depois o dele, depois o céu.
- **20** "Os profetas de Baal clamaram da manhã até a tarde. Ninguém respondeu." Os de Baal dançam e gritam em volta do altar, braços para cima (`multidao` com `bracos` e `pula`); o sol corre no céu da manhã até a tarde; vão cansando. "Ninguém respondeu.": silêncio, o altar frio, um corvo passa.
- **21** "Elias orou. E o fogo do Senhor caiu e queimou tudo: o sacrifício, a lenha e até as pedras do altar." Elias de joelhos, braços erguidos; o céu se abre e uma coluna de fogo desce sobre o altar dele (luz branca e laranja, tremor, poeira); o altar arde até as pedras brilharem. Há 0,9 s de pausa depois da frase: o fogo ruge sozinho.
- **22** "Naquele dia, os profetas de Baal foram mortos." Sem violência: a estátua de Baal tomba e se parte no chão; no fim da tarde, o riacho e mantos vermelhos largados na margem, corvos ao longe.
- **23** "Acabe contou tudo a Jezabel." No palácio, Acabe agitado conta com as mãos (o fogo caindo); Jezabel escuta, o rosto fechando.
- **24** "E ela mandou um mensageiro a Elias. Com um recado:" Jezabel enrola um pergaminho e entrega a um mensageiro (`MENSAGEIRO`), que sai correndo.

### Bloco 3: o recado, o deserto e a vinha (frases 25 a 40; de `LIMITES[2]` a `LIMITES[3]`)

- **25** "Que os deuses me castiguem com todo o rigor, caso amanhã nesta hora eu não faça com a sua vida o que você fez com a deles." Close de Jezabel falando a frase (boca com a voz, `bocaDe(t, 25)`), luz vermelha de lado; corte, no meio, para Elias lendo o pergaminho, de longe, à noite, e voltando a ela no fim.
- **26** "Traduzindo: amanhã, a esta hora, você morre." Elias com o pergaminho, a sombra do relógio de sol andando no chão até um risco (ou o sol descendo atrás dele); ele engole em seco.
- **27** "E o homem que tinha acabado de ver o fogo cair teve medo. E fugiu pra salvar a vida." Elias corre de noite pelos morros (`walk` rápido), olhando para trás, a capa voando.
- **28** "Quatrocentos e cinquenta profetas não fizeram Elias recuar. Um recado dela fez." Comparação em dois tempos: de um lado, a multidão vermelha e Elias firme (memória do Carmelo); do outro, um pergaminho pequeno no chão e Elias encolhido, tremendo.
- **29** "Ele andou um dia inteiro deserto adentro, sentou debaixo de um arbusto e pediu pra morrer:" Deserto (areia, calor, o sol cruzando o céu num dia inteiro), Elias andando cada vez mais devagar; senta debaixo de uma giesta (arbusto baixo) e baixa a cabeça.
- **30** "Já tive o bastante, Senhor." Elias fala (boca com a voz), olhando para o céu, exausto.
- **31** "Se você já deu tudo de si e mesmo assim quis desistir, você entende esse homem." Plano de respiro: Elias deita debaixo do arbusto; a câmera sobe devagar para o céu da noite, estrelas.
- **32** "Elias não morreu ali. Um anjo acordou ele e mandou ele comer." Uma luz suave se aproxima; o anjo (`ANJO`, sem asas) toca o ombro de Elias; ao lado da cabeça dele, um pão sobre brasas e um jarro de água (1 Reis 19:6). Elias acorda.
- **33** "E Jezabel ia usar um recado de novo. Só que, da próxima vez, com o selo do rei." No palácio, close das mãos de Jezabel girando o anel do rei (`anelSelo`) e pingando cera vermelha num pergaminho; o carimbo desce em "selo do rei" (som `carimbo`).
- **34** "Terceira cena." `selo(t, at(34), 3)`.
- **35** "Em Jezreel, ao lado do palácio de Acabe, tinha uma vinha: uma plantação de uvas." `vinhaW` de dia: a câmera desce do muro do palácio para as fileiras de parreiras carregadas de uva.
- **36** "O dono era um homem chamado Nabote." Nabote (`NABOTE`) entre as parreiras, colhendo um cacho, sorrindo, cantarolando.
- **37** "Acabe queria o terreno pra fazer uma horta. Ofereceu uma vinha melhor em troca. Ou dinheiro." Acabe se debruça na mureta, aponta a vinha, depois aponta para longe ("uma vinha melhor") e mostra uma bolsa de moedas (`bolsaMoedas`, som `moedas`) em "Ou dinheiro".
- **38** "Nabote respondeu: O Senhor me livre de dar a ti a herança dos meus pais!" Nabote fala (boca com a voz), firme mas educado, mão no peito, balança a cabeça.
- **39** "Era a terra da família dele." Memória em sépia: um avô e um pai plantando aquelas mesmas videiras, um menino ajudando.
- **40** "E o rei de Israel foi pra casa, deitou na cama, virou o rosto pra parede e não quis comer." Acabe entra emburrado no quarto (`quartoW`), se joga na cama (`figGira`), vira de costas para a câmera e empurra a bandeja de comida. Tom de comédia leve.

### Bloco 4: as cartas, Nabote e as sentenças (frases 41 a 58; de `LIMITES[3]` a `LIMITES[4]`)

- **41** "Jezabel entrou e, quando soube o motivo, disse:" Jezabel abre a porta do quarto, mãos na cintura; olha Acabe emburrado, revira os olhos.
- **42** "É assim que você age como rei de Israel? Levante-se e coma! Anime-se. Conseguirei para você a vinha de Nabote." Jezabel fala (boca com a voz): debocha, puxa o cobertor, aponta a bandeja; em "Conseguirei", close com o sorriso de canto.
- **43** "Ela escreveu cartas em nome de Acabe. E pôs nelas o selo do rei." À noite, à mesa: Jezabel escreve rápido (som `escrita`), tira o anel do rei da mão de Acabe, que dorme ou olha sem entender, e carimba as cartas uma a uma (som `carimbo`).
- **44** "O plano estava nas cartas." Close de uma carta aberta; a câmera mergulha no pergaminho e o que está escrito vira a cena seguinte (transição).
- **45** "Reunir o povo e pôr Nabote sentado num lugar de destaque." A praça de Jezreel: o povo reunido; as autoridades (`ANCIAO`) põem Nabote, confuso, num banco alto na frente de todos.
- **46** "Na frente dele, dois homens sem caráter, pra testemunhar que ele tinha amaldiçoado a Deus e ao rei." Dois homens (`VADIO(0)`, `VADIO(1)`) sentam na frente de Nabote, trocam um olhar e uma moeda; depois se levantam apontando para ele, falsos. O povo murmura.
- **47** "E a última linha: Levem-no para fora e apedrejem-no até a morte." Volta ao pergaminho, a última linha; o selo de cera em close; batida grave.
- **48** "A mulher que matava os profetas de Deus mandou acusar um homem de amaldiçoar a Deus." Jezabel, metade do rosto na luz, metade na sombra; atrás dela, em sépia rápida, as tochas da primeira cena.
- **49** "E as autoridades da cidade fizeram exatamente o que estava escrito." As autoridades leem a carta e assentem; o povo leva Nabote para fora do portão da cidade. Há 0,9 s de pausa depois: fora de quadro, silhuetas erguendo os braços contra o céu vermelho, corte antes de qualquer pedra acertar (som `pedras`, abafado).
- **50** "Nabote não tinha feito nada. Só tinha dito não." A vinha vazia, ao entardecer; a faca de podar e o pano da cabeça dele no chão entre as parreiras; o vento mexe as folhas.
- **51** "Quando Jezabel soube, disse ao marido: Levante-se e tome posse da vinha." Jezabel fala (boca com a voz) para Acabe, que pula da cama contente.
- **52** "Ela não jogou uma pedra. Bastou o selo." Close das mãos limpas de Jezabel girando o anel; um brilho no anel.
- **53** "E Acabe foi tomar posse." Acabe entra na vinha sorrindo, abre os braços, pega um cacho de uva.
- **54** "Foi lá, na vinha, que Elias apareceu de novo." Atrás dele, entre as parreiras, Elias surge; o vento muda; Acabe se vira e deixa cair as uvas.
- **55** "Você assassinou um homem e ainda se apossou de sua propriedade?" Elias fala (boca com a voz), apontando; Acabe recua.
- **56** "E vieram duas sentenças." Elias ergue dois dedos ou os dois braços; trovão ao longe.
- **57** "Pra Acabe: No local onde os cães lamberam o sangue de Nabote, lamberão também o seu sangue." Elias fala apontando para Acabe; sombras de cães (`cao`, silhueta) passam no chão da vinha; Acabe suando, a coroa torta.
- **58** "Pra Jezabel: Os cães devorarão Jezabel junto ao muro de Jezreel." Elias aponta para o muro do palácio; corte rápido para a janela de Jezabel ao longe, e cães em silhueta junto ao muro, ao entardecer.

### Bloco 5: o tempo passa, o app, Jeú e o filho dela (frases 59 a 76; de `LIMITES[4]` a `LIMITES[5]`)

- **59** "A sentença de Acabe se cumpriu primeiro." Duas lamparinas acesas lado a lado numa mesa escura do palácio (uma com o desenho de Acabe na base, outra com o de Jezabel, ou uma coroa e um véu ao lado de cada). A de Acabe se apaga (fumaça).
- **60** "A de Jezabel demorou." A dela continua acesa, a chama firme.
- **61** "E, antes de eu contar quanto: se você quer estudar a Bíblia com um plano feito sob medida pra você, o PregaAI monta o seu." A chamada do app, rápida. A câmera recua da lamparina e mostra que ela está numa mesa de hoje: uma Bíblia aberta, uma xícara, e um celular com a tela do app (o peixe azul e o nome PregaAI, como no cartão final: `fishGlyph`, `wordmark` do `lib.js`; sem inventar telas nem números). Tom de quem pausa a história por um instante.
- **62** "O link tá na descrição." Uma seta discreta aponta para baixo, ou o celular desliza para baixo do quadro. Volta direto à história no corte seguinte.
- **63** "Acabe morreu. E ela continuou no palácio, agora como mãe do rei." Rápido: o carro vazio de Acabe voltando da batalha ao entardecer (sem corpo à mostra); corte para o salão: o jovem Jorão (`JORAO`) no trono e Jezabel de pé atrás dele, a mão no ombro do filho.
- **64** "O filho dela reinou doze anos." Passagem de tempo: dias e noites rápidos na janela do salão, Jorão sempre ali, Jezabel sempre atrás.
- **65** "Até que um jovem profeta procurou um comandante do exército chamado Jeú." Um acampamento militar (tendas, fogueira, soldados); o jovem profeta (`JOVEM`) chega correndo com um frasco; Jeú (`JEU`) entre os comandantes.
- **66** "Chamou ele pra dentro de casa, derramou óleo na cabeça dele e disse que Deus estava fazendo dele o rei de Israel." Dentro de uma casa: o rapaz derrama o óleo do frasco na cabeça de Jeú (som `oleo`); um raio de luz entra pela janela; Jeú arregala os olhos.
- **67** "E repetiu a sentença de Jezabel, com um detalhe a mais: ninguém a sepultará." O rapaz fala (boca com a voz) a última parte; depois abre a porta e sai correndo (2 Reis 9:10), deixando Jeú parado com o óleo escorrendo.
- **68** "Jeú foi pra Jezreel. E o rei, filho de Jezabel, saiu ao encontro dele." O carro de Jeú em disparada (`biga`, poeira; dá para adaptar a `corrida` do jezabel-detalhe); corte: Jorão sai de Jezreel no carro dele.
- **69** "Os dois se encontraram no terreno que tinha sido de Nabote." Os dois carros param frente a frente na vinha de Nabote, agora largada (`vinhaW` com `seca`).
- **70** "Você vem em paz, Jeú?" Jorão fala (boca com a voz), desconfiado.
- **71** "Como pode haver paz, enquanto continua toda a idolatria e as feitiçarias de sua mãe Jezabel?" Jeú fala (boca com a voz), bravo, apontando para o palácio.
- **72** "O rei deu meia-volta e fugiu. Jeú atirou. A flecha atravessou o coração." Jorão vira o carro e foge; Jeú puxa o arco e atira; a flecha voa em câmera lenta; corte antes do impacto: o carro de Jorão segue sem condutor, a coroa cai na terra. 0,7 s de pausa depois.
- **73** "Jeú mandou jogar o corpo ali mesmo. E disse por quê." Jeú, de pé no carro, aponta o chão da vinha para o oficial (sem mostrar corpo: o oficial vai para fora de quadro).
- **74** "Ele lembrava de uma sentença dita contra Acabe, anos antes: Ontem, vi o sangue de Nabote, declara o Senhor." Memória em sépia: Elias na vinha falando a Acabe; atrás de Acabe, na comitiva, um Jeú mais jovem a cavalo, ouvindo. A frase entre aspas vem com Elias falando (boca com a voz).
- **75** "E a conta ia ser cobrada naquele mesmo terreno." De volta ao presente: o terreno de Nabote, o carro tombado de Jorão, a coroa no chão (como a cena do rei morto do jezabel-detalhe).
- **76** "Faltava a mãe." Jeú olha para o palácio; corte para a janela dela ao longe (`jezreel` com `janela`), um vulto. Batida grave.

### Bloco 6: a janela (frases 77 a 92; de `LIMITES[5]` a `LIMITES[6]`)

Adapte as cenas do `jezabel-detalhe` (são a mesma história) para 16:9.

- **77** "Quarta cena. A da janela." `selo(t, at(77), 4)`.
- **78** "Quando soube que Jeú tinha entrado em Jezreel, Jezabel pintou os olhos, arrumou o cabelo e ficou olhando de uma janela do palácio." O espelho: ela pinta os olhos (`liner`), ajeita o cabelo, põe a coroa e vai para a janela.
- **79** "Quando ele passou pelo portão, ela gritou: Como vai, Zinri, assassino do seu senhor?" O carro de Jeú passa o portão (`palacioFora`); a câmera sobe até a janela; ela fala a frase (boca com a voz), debochada.
- **80** "Zinri foi um oficial que matou o próprio rei pra ficar com o trono. E durou sete dias." Memória em sépia: um oficial pega a coroa de um rei caído (fora de quadro), senta no trono; sete dias e noites passam rápido na janela atrás dele; a cena se apaga.
- **81** "A última frase que a Bíblia registra dela não foi um pedido. Foi uma provocação." Close de Jezabel na janela, queixo erguido, sem medo.
- **82** "Jeú olhou pra cima e gritou: Quem de vocês está do meu lado?" Jeú, de baixo, grita (boca com a voz).
- **83** "Dois ou três funcionários do palácio olharam pra ele." Dois ou três rostos aparecem atrás dela, na janela, se entreolhando.
- **84** "Joguem essa mulher para baixo!" Jeú fala (boca com a voz).
- **85** "E eles jogaram." A queda em três planos, como no `jezabel-detalhe` (agarram e tombam pelo parapeito; do pátio, ela cai e a câmera desce junto, o cavalo se assusta; o baque fica fora de quadro, no rosto de Jeú, e a coroa chega rolando depois). Há 1,6 s de pausa depois da frase: a queda acontece sem fala.
- **86** "Ela se arrumou como rainha. E foi jogada por gente da própria casa." A coroa no chão do pátio; os funcionários olhando de cima.
- **87** "Jeú entrou, comeu, bebeu e só então deu a ordem:" Jeú à mesa no salão: come (som `comer`), bebe (som `gole`), limpa a boca.
- **88** "Peguem aquela maldita e sepultem-na, afinal era filha de rei." Jeú fala (boca com a voz), com um gesto de mão de quem não liga.
- **89** "Foram sepultar. E só encontraram o crânio, os pés e as mãos." A mesma cena do começo do vídeo (frase 0), agora entendida: os homens com a tocha no campo junto ao muro, o pano, o susto. O que sobrou fica escondido.
- **90** "Voltaram e contaram a Jeú. E ele disse:" Eles contam a Jeú no salão.
- **91** "Cumpriu-se a palavra do Senhor, anunciada por meio do seu servo Elias: num terreno em Jezreel, cães devorarão a carne de Jezabel." Jeú fala (boca com a voz), sério; no meio, memória em sépia de Elias apontando na vinha.
- **92** "O novo rei tinha mandado sepultar. Mas a sentença dizia outra coisa: ninguém a sepultará." Amanhecer no campo junto ao muro: a cova aberta e vazia, a pá largada; cães em silhueta no alto do morro, indo embora.

### Bloco 7: o fecho e o próximo vídeo (frases 93 a 99; de `LIMITES[6]` a `LIMITES[7]`)

- **93** "Ela usou o selo de um rei pra tirar a terra de um homem. E terminou sem túmulo, no chão da mesma cidade." O anel do rei caído na poeira (close), a câmera sobe e mostra o campo junto ao muro e, ao lado, a vinha de Nabote, ao nascer do sol.
- **94** "Por mais de dez anos, pareceu que ninguém tinha visto." A vinha de Nabote abandonada, o tempo passando nela (estações, folhas caindo e voltando).
- **95** "Mas a sentença que Jeú lembrou começava assim: Ontem, vi o sangue de Nabote." Memória em sépia curta de Elias falando na vinha (boca com a voz na frase entre aspas); volta à vinha de hoje, com uma luz do céu sobre o chão onde Nabote trabalhava.
- **96** "Se fizeram uma injustiça com você, e parece que ninguém viu, Deus viu." O momento mais quente do vídeo: a luz do sol nasce sobre a vinha, um broto novo numa videira seca; a câmera sobe devagar para o céu aberto. 0,9 s de pausa depois.
- **97** "E a sentença de Acabe?" Corte seco: um campo de batalha ao longe (poeira, estandartes).
- **98** "Ele entrou numa batalha disfarçado. E o inimigo tinha ordem de atacar só o rei." Acabe (`ACABE_SOLDADO`) no meio dos soldados, olhando para os lados; do outro lado, um comandante inimigo aponta: "só o rei"; os carros inimigos procuram.
- **99** "O que aconteceu com ele tá no vídeo que aparece agora na tela." Um arqueiro inimigo puxa a corda sem mirar direito; a flecha sai; corte para preto antes de acertar qualquer um. (Depois vem o cartão final do app, que o `montar.cjs` põe.)
