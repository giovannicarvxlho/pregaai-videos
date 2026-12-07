// Prévia do gancho (só a parte 1 do roteiro, partes/01.mp3), para o Giovanni ver o jogo de imagens antes do resto.
// Narração da ElevenLabs. Tempos de cada palavra devolvidos pela própria API (tools/tempos.py --novo);
// confira os blocos "|" da legenda (até ~28 letras) e marque "!" ou "*" onde precisar.
const FORMAT = 'wide';
const PARTS = [0];
const SEGS = [
  [0.00, 1.84, 'Por que Pilatos lavou as mãos?', [[0.0, 1.84]], [0.0, 0.16, 0.24, 0.88, 1.2, 1.44]],
  [2.24, 5.44, 'Ele disse: "Estou inocente | do sangue deste homem."', [[2.24, 4.32], [4.36, 5.44]], [2.24, 2.48, 3.28, 3.68, 4.36, 4.56, 4.92, 5.2]],
  [6.08, 10.40, 'Naquele mesmo dia, | perto do meio-dia, | o sol deixou de brilhar.', [[6.08, 7.2], [7.48, 8.48], [8.84, 10.4]], [6.08, 6.48, 6.88, 7.48, 7.8, 7.92, 8.84, 9.04, 9.36, 9.84, 9.92]],
  [10.80, 14.24, 'E um soldado romano | perfurou o lado | de Jesus com uma lança.', [[10.8, 11.84], [11.92, 12.8], [12.84, 14.24]], [10.8, 10.92, 11.04, 11.44, 11.92, 12.44, 12.52, 12.84, 12.96, 13.44, 13.6, 13.84]],
  [14.88, 20.08, 'Só que tem um detalhe | que quase ninguém percebe: | essa água só aparece em Mateus.', [[14.88, 15.76], [15.84, 17.36], [18.0, 20.08]], [14.88, 15.04, 15.16, 15.24, 15.44, 15.84, 16.04, 16.4, 16.88, 18.0, 18.24, 18.72, 18.88, 19.36, 19.64]],
  [20.64, 23.44, 'Cada evangelho guardou | um pedaço daquele julgamento.', [[20.64, 21.76], [21.84, 23.44]], [20.64, 20.88, 21.56, 21.84, 22.04, 22.48, 22.8]],
  [23.84, 27.20, 'Mateus guardou a água | e o recado da mulher de Pilatos.', [[23.84, 25.28], [25.44, 27.2]], [23.84, 24.48, 24.88, 24.96, 25.44, 25.52, 25.6, 26.12, 26.24, 26.52, 26.64]],
  [27.68, 30.40, 'Lucas guardou a ida | de Jesus até Herodes.', [[27.68, 28.96], [29.0, 30.4]], [27.68, 28.24, 28.6, 28.72, 29.0, 29.12, 29.6, 29.84]],
  [30.88, 34.24, 'João guardou a conversa | a sós entre Pilatos e Jesus.', [[30.88, 32.29], [32.35, 34.24]], [30.88, 31.44, 31.76, 31.84, 32.35, 32.48, 32.92, 33.08, 33.64, 33.76]],
  [34.64, 42.48, 'E é juntando os quatro | que aparece uma coisa estranha: | o homem que mandou | crucificar Jesus tentou | se livrar dele sete vezes.', [[34.64, 35.84], [35.92, 37.36], [37.88, 38.64], [38.72, 40.48], [40.52, 42.48]], [34.64, 34.76, 34.84, 35.28, 35.44, 35.92, 36.08, 36.48, 36.64, 36.92, 37.88, 38.0, 38.32, 38.4, 38.72, 39.44, 40.16, 40.52, 40.64, 41.04, 41.44, 41.92]],
  [42.88, 46.88, 'E, no fim, você vai | entender por que aquela | água não lavou nada.', [[42.88, 44.04], [44.08, 45.28], [45.36, 46.88]], [42.88, 43.01, 43.12, 43.72, 43.96, 44.08, 44.48, 44.8, 45.0, 45.36, 45.84, 46.0, 46.48]],
];
const AUDIO_END = 46.88;
const DURATION = 47.6; // prévia: sem cartão final
// Acelera o vídeo inteiro no fim do build (a voz mantém o tom).
const SPEED = 1;
