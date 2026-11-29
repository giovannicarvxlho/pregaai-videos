# jezabel-detalhe: episódio de teste

Teste pedido pelo Giovanni em 28/11/2026: refazer "A morte de Jezabel" com mais detalhe por quadro (referência de traço: OverSimplified) e com trilha no nível da referência que ele mandou (Bible Chronicles Animation, "The Story of Jezebel"). Mesmo roteiro e mesma narração de `episodios/morte-de-jezabel`. **Aprovado por ele em 28/11/2026 ("ficou top demais, tipo muito mesmo"); publicar esta versão e adotar o padrão em todo episódio são decisões dele, ainda abertas.** Com a aprovação, as peças reutilizáveis subiram para `boneco-lib.js` (boneco, cavalo, carro, cenário; o `data.js` pede com `BONECO = true`) e os efeitos para `assets/sons/`, a biblioteca de todos os episódios. A música e a mixagem continuam no episódio.

## Como refazer

```
python3 episodios/jezabel-detalhe/pausa.py          # narração com a pausa da queda + data.js + curva da boca
N=4 bash build.sh jezabel-detalhe                   # out/jezabel-detalhe.mp4 (só a voz)
node episodios/jezabel-detalhe/tempos_som.cjs       # o instante de cada ação, lido do scenes.js
python3 episodios/jezabel-detalhe/som.py            # out/jezabel-detalhe-som.mp4 (música, efeitos, mixagem)
```

## Imagem

- **Boneco articulado** (`fig`, no `boneco-lib.js`): o mesmo desenho serve para close e plano aberto; braço de dois ossos com cotovelo, mãos, pernas à mostra quando o corpo sai do chão (`legs`), boca que abre no ritmo da voz (`BOCA`, medida na narração), piscar, sobrancelhas, fantasias. Capacete e coroa são desenhados depois do rosto, então olho e sobrancelha nunca passam por cima deles (defeito apontado pelo Giovanni na versão anterior).
- **14 cenas, 16 planos.** A queda são três planos (`QD` no `scenes.js`): na janela, eles a agarram, puxam para trás e a tombam por cima do parapeito; do pátio, ela cai rodando, a câmera desce junto e o cavalo se assusta; o baque fica fora de quadro, no rosto de Jeú, e a coroa chega depois. A versão anterior, em que ela subia e descia de frente, foi a que ele reprovou ("as animações deles jogando ela da janela não está legal").
- **Pausa de 1,6 s** depois de "E eles jogaram." (`pausa.py`), para a queda acontecer sem fala por cima. O vídeo ficou com 43,2 s.
- Revisão: o vídeo pronto é extraído a 4 quadros por segundo e olhado folha a folha; a queda, quadro a quadro.

## Som

- **Música:** duas peças da ElevenLabs Music (`sons/musica_tensao.mp3`, `sons/musica_final.mp3`; o pedido de cada uma está no `.json` ao lado), editadas na imagem pelo `som.py`. A de tensão toca 6,8% mais lenta para os compassos caírem nos cortes: a orquestra entra no corte para o rei morto e o último tempo forte cai no instante em que soltam Jezabel. Depois dele, a peça para e fica só a sala soando até o baque. A do final toca 15% mais lenta, da noite no pátio até o cartão; na noite, três batidas do mesmo bumbo que abre o vídeo marcam o passo, como tambor fúnebre.
- **Efeitos:** 28 sons da ElevenLabs Sound Effects (`assets/sons/efeitos.tsv` tem o pedido de cada um), no quadro da ação (`tempos_som.json`). Queda e chama apagando são sintetizadas no `som.py`: as versões geradas vieram com voz humana dentro.
- **Mixagem:** voz na frente; música de 10 a 11 LU abaixo dela enquanto fala (a referência medida fica de 9 a 15), abaixando só nas faixas em que a voz mora e voltando nas pausas; volume final em -14 LUFS. Quando voz e fundo somados passariam do teto, quem abaixa é o fundo.
- **Celular:** alto-falante de celular não toca abaixo de ~250 Hz. Bumbo, golpes e o registro grave da música final ganham harmônicos, e os golpes, uma camada de estalo, para existirem no celular; conferido com o áudio filtrado (mono, sem nada abaixo de 250 Hz). Ponto fraco que sobrou: na noite (24 a 30 s) a música é um bordão com sopro lento e, no celular, fica discreta; a própria referência, no mesmo filtro, só tem música claramente audível em ~30% do tempo.
- **Como foi escolhido:** quem monta não ouve. Cada som e cada mixagem passaram por um modelo que ouve áudio (Gemini, pelo OpenRouter), com perguntas fechadas: o que é isto, tem voz ou música dentro, onde a música some, a parada soa a erro ou a intenção. Das 9 músicas geradas ficaram 2; dos cerca de 60 efeitos, 28. As notas desse ouvido variam de uma rodada para outra (música entre 7 e 8,5; mixagem entre 6,5 e 8): servem para achar defeito, não para dizer que ficou no nível da referência. Quem decide isso é o Giovanni, ouvindo.
- **Custo (28/11/2026):** 4.317 créditos da ElevenLabs (música 3.098, efeitos 1.219), 14% do plano do mês, quase tudo em tentativas descartadas; refazer a mixagem não gasta nada, porque os sons já estão guardados (`sons/` e `assets/sons/`). US$ 0,40 de OpenRouter nas escutas.
- **Licença:** música da ElevenLabs no plano Starter, pelo que a busca mostrou em 28/11/2026, vale para post orgânico e não para anúncio pago; conferir na página de termos do Eleven Music antes de impulsionar.

## Capa e miniatura (29/11/2026; amostra do padrão de capa em teste, espera o ok do Giovanni)

Pedido dele: refazer a capa com o método do vídeo (referências com dado, desenho, conferência de fora, repetir). Os arquivos são `capas.js` (as peças), `miniatura-a.html` e `-b.html` (16:9, a mesma arte com duas frases) e `capa.html` (vertical). O sistema está no topo do `capas.js`.

**De onde veio**
- CTR de terceiros não é público. O que dá para ler é quantas vezes um vídeo passou da mediana do próprio canal (páginas públicas do YouTube, 29/11/2026). Nos canais de traço simples (OverSimplified, Kurzgesagt, Sam O'Nella, Simple History, Academia Play, CuriosaMente, TED-Ed), as miniaturas dos vídeos fora da curva têm texto grande de 1 a 4 palavras, um rosto enorme com emoção (ou duas cabeças em confronto), um objeto ou uma ação concreta e fundo chapado e saturado; as dos vídeos fracos são avisos, bastidores e grupos sem emoção.
- Na busca "jezabel história bíblia" (15 primeiros resultados, sem login), 14 de 15 são retrato realista escuro, em âmbar, com o nome em dourado. Por isso o fundo azul: é a única cor que ninguém usa ali.

**Como foi testado.** Folha de feed com os 15 resultados da busca e a nossa no meio, lida às cegas por leitores sem contexto (três perfis: 30 e poucos anos no celular, 40 e poucos no computador, 22 anos no celular). Cada um diz onde o olho para, em qual clicaria primeiro e dá nota de 0 a 10 para atenção e vontade de clicar. É leitura simulada, não dado de clique: serve para achar defeito e comparar versões, não para prever CTR.

**O que cada rodada mostrou**
1. *A queda pela janela, com o boneco do vídeo:* atenção 9 e nenhum primeiro clique. "Parece desenho para criança, e eu busquei uma história pesada"; "QUEM JOGOU?" foi lido como jogo.
2. *A rainha de perto, retrato próprio, "MAQUIADA PRA MORRER":* primeira no olhar nos três; cliques em 1º, 2º e 3º. "É a única promessa específica da tela." Ressalva: cães "meio fofos".
3. *Cães em silhueta, com dentes e olho em fenda:* cliques em 1º, 1º e 2º. Ressalvas: cães escuros demais, rosto sem emoção, não se entende o que ela segura; dois leitores acharam que a frase soa como piada com uma morte.
4. *Duas frases na mesma arte (quatro leitores):* "MAQUIADA PRA MORRER" e "A ÚLTIMA MAQUIAGEM" empataram (1º clique no celular, 3º no computador, mesmas notas). Só a primeira recebeu "ar de comédia" e "pode ser canal de humor"; o meio sorriso da rainha pesou junto.
5. *Expressão grave, cães de rua em vez de lobo, "A ÚLTIMA MAQUIAGEM" em bloco:* cliques em 3º, 3º e 2º. A frase sóbria perdeu força: "quem não conhece o episódio pode achar maquiagem assunto fútil".

**Placar das 13 leituras do conceito novo (rodadas 2 a 5), numa folha de 16 miniaturas**
- Olhar: a nossa foi a primeira em que o olho parou nas 13.
- Clique: 1º em 5, 2º em 3 e 3º em 5; nunca fora das três primeiras. Notas de vontade de clicar entre 6 e 8.
- Por frase: "MAQUIADA PRA MORRER", 1º clique em 4 de 8 leituras (três leitores acharam o tom de piada); "A ÚLTIMA MAQUIAGEM", 1º em 1 de 5 (uma queixa de tom, ligada ao desenho e não à frase). A arte também mudou entre as rodadas, então a comparação entre as frases não é limpa.
- Por perfil: os dois do celular deram o 1º clique em 5 de 8 leituras; a do computador, que procura "a história inteira, com cara de documentário", ficou sempre em 2º ou 3º.

**O que ficou**
- A cor do fundo ganha o olhar.
- Quem ganha o clique é a frase específica, e ela precisa carregar o que está em jogo: "morrer" puxou mais que "última". "A pior mulher da Bíblia" aparece em 4 das 15 e já não diferencia ninguém.
- O traço de desenho custa confiança de "vídeo sério" para quem busca documentário, e isso não sumiu com retoque de arte: da rodada 3 em diante, mexer em expressão e em cães não mudou a posição. Diminui com rosto adulto e ameaça de verdade; sorriso na capa de uma morte aumenta a dúvida.
- A versão entregue junta a arte da rodada 5 (expressão grave, cães sem a língua de fora) com a frase de melhor histórico, "MAQUIADA PRA MORRER". Essa combinação exata não passou por leitura cega.
- O boneco do vídeo, de perto, não serve de rosto de capa: lê como infantil. A capa pede um retrato próprio, com as cores do episódio.

**Limites.** O episódio é um curto: no YouTube Shorts não sobe miniatura, e a 16:9 fica como amostra do padrão para os longos. A capa vertical vale para o TikTok e o Instagram. O texto da capa é texto para o público e espera a aprovação do Giovanni. As peças (`rainhaRetrato`, `caoRosnando`, `capaGrao`) estão no `capas.js` do episódio; se o padrão for aprovado, o retrato vira peça geral no `capa-lib.js` e a regra de capa do `AGENTS.md` é reescrita.
