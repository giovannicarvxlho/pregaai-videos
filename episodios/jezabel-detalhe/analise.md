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
