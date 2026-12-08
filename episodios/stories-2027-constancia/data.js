// Narração da ElevenLabs. Tempos de cada palavra devolvidos pela própria API (tools/tempos.py --novo);
// confira os blocos "|" da legenda (até ~28 letras) e marque "!" ou "*" onde precisar.
// Índice da primeira frase de cada parte do roteiro.
const PARTS = [0, 4, 8];
const SEGS = [
  [0.00, 3.60, 'O Mateus prometeu ler | a Bíblia inteira em 2026.', [[0.0, 1.07], [1.12, 3.6]], [0.0, 0.08, 0.48, 0.92, 1.12, 1.2, 1.68, 2.4, 2.52]],
  [4.12, 7.28, 'Então por que, em março, | ele ainda tava em Gênesis três?', [[4.12, 5.52], [5.6, 7.28]], [4.12, 4.4, 4.72, 4.96, 5.16, 5.6, 5.76, 6.04, 6.24, 6.36, 6.88]],
  [7.84, 10.80, 'Ele abria numa página | qualquer e não sabia | por onde seguir.', [[7.84, 8.8], [8.88, 10.08], [10.16, 10.8]], [7.84, 8.0, 8.32, 8.56, 8.88, 9.44, 9.57, 9.76, 10.16, 10.32, 10.48]],
  [11.52, 14.08, 'Em 2027, ele vai | fazer diferente.', [[11.52, 13.2], [13.28, 14.08]], [11.52, 11.64, 12.96, 13.09, 13.28, 13.48]],
  [15.04, 21.04, 'Ele contou pro | aplicativo PregaAI | que tinha quinze minutos | por dia e queria ler | a Bíblia inteira no ano.', [[15.04, 15.67], [15.68, 16.96], [17.04, 18.24], [18.32, 19.52], [19.56, 21.04]], [15.04, 15.2, 15.6, 15.68, 16.32, 17.04, 17.2, 17.6, 17.92, 18.32, 18.48, 18.96, 19.12, 19.44, 19.56, 19.68, 20.08, 20.64, 20.8]],
  [21.56, 25.04, 'E ganhou um plano | só pra ele: uns três | capítulos por dia.', [[21.56, 22.4], [22.44, 23.92], [24.0, 25.04]], [21.56, 21.68, 21.92, 22.04, 22.44, 22.64, 22.92, 23.56, 23.76, 24.0, 24.64, 24.8]],
  [25.64, 29.68, 'Cada dia lido, | a ofensiva cresce e aparece | um peixe novo no aquário.', [[25.64, 26.4], [26.68, 28.32], [28.4, 29.68]], [25.64, 25.92, 26.12, 26.68, 26.8, 27.32, 27.88, 28.0, 28.4, 28.52, 28.88, 29.16, 29.32]],
  [30.20, 34.08, 'A meta é chegar | em dezembro tendo lido | do Gênesis ao Apocalipse.', [[30.2, 31.2], [31.24, 32.4], [32.44, 34.08]], [30.2, 30.32, 30.84, 30.96, 31.24, 31.4, 31.84, 32.19, 32.44, 32.56, 33.24, 33.36]],
  [37.54, 42.42, 'Se 2026 foi assim pra você, | 2027 não precisa ser.', [[37.54, 39.78], [40.18, 42.42]], [37.54, 37.7, 37.86, 38.78, 39.22, 39.38, 40.18, 41.38, 41.62, 42.18]],
  [42.98, 45.54, 'Baixa o aplicativo PregaAI | e monta o seu plano.', [[42.98, 44.34], [44.5, 45.54]], [42.98, 43.18, 43.26, 43.86, 44.5, 44.66, 44.98, 45.09, 45.22]],
];
const AUDIO_END = 45.54;
const DURATION = 51.24; // fala + 5,7 s de cartão final: o Reel fica com ~48,8 s (a caminhada sem fala caiu de 5 s para 3 s a pedido do Giovanni, 2026-12-08)
// Entre as partes 2 e 3 há 3,3 s sem fala (partes/pausas.json): a caminhada do Gênesis ao Apocalipse, só imagem e música.
// 1,05 e não 1,2: com este texto, mais velocidade tiraria o Reel da faixa de 50 a 60 s; abaixo disso, o gancho
// (fim de "três" em 7,28 s de fala) passaria dos 7 s.
const SPEED = 1.05;
// Texto do gancho no 1º quadro (teste desde 2026-12-05); o trecho entre * fica em azul.
const GANCHO = 'POR QUE ELE PAROU EM *GÊNESIS 3*?';
// Sem o banner do app durante o vídeo (regra de 30/11/2026).
const CTA_CICLO = false;
const LEGENDA_ANTON = true;
// Boneco articulado e peças do boneco-lib.js.
const BONECO = true;
