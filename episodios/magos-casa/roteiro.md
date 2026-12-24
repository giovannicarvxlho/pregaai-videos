# A visita dos magos não é como você imagina (curto, Natal)

**Status:** aprovado pelo Giovanni em 21/12/2026; gancho trocado com o ok dele em 24/12/2026 (a 3ª frase passou a ser "Os magos nem estavam lá.", no lugar de "Todo Natal a gente vê ela montada no presépio. Mas, se você ler Mateus devagar, a visita dos magos não é como você imagina."). Refeito em 24/12/2026 no estilo novo de animação (o do `davi-golias`). Data do post: a definir com ele.

## Aposta
- **Gancho:** "Estrebaria, manjedoura, três reis magos. A Bíblia não conta essa cena desse jeito. Os magos nem estavam lá." (tipo: mito desfeito), espelhado no outlier
- **Origem do tema:** garimpo (https://www.youtube.com/watch?v=02wO5eJJDWA, Cumprindo a Palavra, 174 mil contra mediana de 1 mil, ~174x, medido em 21/12/2026)
- **O que muda em relação ao último vídeo do mesmo formato:** a animação (ator articulado de corpo inteiro e cenário em camadas, como no `davi-golias`) e a 3ª frase do gancho
- **Previsão:** a preencher no MARK1
- **Para quem a pessoa manda:** alguém que se sente longe de Deus no Natal
- **Momento para mandar a alguém:** "Eles também vieram de longe. E encontraram."
- **Se errar, o que isso ensina:** se "desmontar o presépio" funciona num curto nosso

Base bíblica: Lc 2:7-8; Mt 2:1-16. O que o outlier diz e a NVI não diz (pagãos, Pérsia, "vamos lá pra casa") ficou de fora. O texto está em `narracao.txt`.

## Produção (22/12/2026)

- Estilo original do traço, no molde do `salmo-22-novo` (boneco do `boneco-lib.js`, legenda Anton, cartão final dos curtos).
- Mesma narração aprovada, gravada uma vez só (`narration.mp3`), a 1,25x.
- Trilha contínua do começo ao fim, montada com peças que já existem do `nomes-de-deus` (hagar, gideao e final, copiadas em `sons/`), emendadas com fusões longas, sem virada. Nada de música ou efeito novo gerado.
- Chamada falada do cartão final: o CTA do plano bíblico de 2027 ("Comece 2027 com um plano bíblico feito sob medida pra você. Baixe o aplicativo Prega aí.", 88 caracteres), gerado uma vez só em `episodios/_epoca/cta-voz/` e usado nos dois curtos de Natal, sobre o `cartaoPlano` do `stories-2027-constancia`.
- Aprovado pelo Giovanni em 22/12/2026.

## Refeito no estilo novo (24/12/2026)

- Animação refeita com as peças do `davi-golias` (`cenas/pecas.js` e `cenas/cine.js` de lá), adaptadas ao quadro em pé em `cenas/pecas.js` daqui. O `scenes.js` é gerado: `node episodios/magos-casa/montar.cjs`.
- Narração: a mesma de 21/12, com as frases 3 e 4 antigas trocadas por uma frase só, gravada à parte com a mesma voz e os mesmos ajustes, e emendada.
- Trilha e chamada final: as mesmas da versão de 22/12.
- A versão de 22/12 (estilo antigo) continua no histórico do git e no arquivo `magos-nao-e-como-voce-imagina.mp4`.
