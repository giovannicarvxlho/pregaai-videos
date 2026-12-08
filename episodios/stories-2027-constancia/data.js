// Narração da ElevenLabs. Tempos de cada palavra devolvidos pela própria API (tools/tempos.py --novo);
// confira os blocos "|" da legenda (até ~28 letras) e marque "!" ou "*" onde precisar.
// Índice da primeira frase de cada parte do roteiro.
const PARTS = [0, 6, 9, 12];
const SEGS = [
  [0.00, 2.48, 'O Mateus prometeu ler | a Bíblia todo dia.', [[0.0, 1.15], [1.2, 2.48]], [0.0, 0.08, 0.56, 1.0, 1.2, 1.28, 1.92, 2.16]],
  [2.96, 6.88, 'Então por que, em março, | o marcador ainda | tava em Gênesis três?', [[2.96, 4.48], [4.68, 5.44], [5.6, 6.88]], [2.96, 3.2, 3.44, 3.88, 4.12, 4.68, 4.8, 5.28, 5.6, 5.84, 5.96, 6.48]],
  [7.44, 10.64, 'Ele abria numa página | qualquer e não sabia | por onde seguir.', [[7.44, 8.48], [8.6, 10.0], [10.04, 10.64]], [7.44, 7.6, 7.92, 8.16, 8.6, 9.12, 9.36, 9.6, 10.04, 10.16, 10.4]],
  [11.24, 14.48, 'No domingo, o pastor | pregou uma mensagem | que mexeu com ele.', [[11.24, 12.48], [12.56, 13.44], [13.52, 14.48]], [11.24, 11.36, 12.05, 12.16, 12.56, 12.8, 13.16, 13.52, 13.68, 14.16, 14.36]],
  [15.04, 17.76, 'Na segunda, ele não | lembrava nem do versículo.', [[15.04, 16.24], [16.32, 17.76]], [15.04, 15.2, 16.0, 16.16, 16.32, 16.85, 17.0, 17.12]],
  [18.40, 21.20, 'Em 2027, ele mudou duas coisas.', [[18.4, 21.2]], [18.4, 18.52, 19.84, 19.96, 20.4, 20.72]],
  [22.16, 28.00, 'A primeira: contou | pro PregaAI que tinha | quinze minutos de manhã, | e ganhou um plano só pra ele.', [[22.16, 23.6], [23.68, 24.88], [24.96, 26.08], [26.4, 28.0]], [22.16, 22.24, 22.8, 23.68, 23.84, 24.48, 24.6, 24.96, 25.28, 25.68, 25.76, 26.4, 26.56, 26.8, 26.92, 27.28, 27.52, 27.84]],
  [28.56, 31.76, 'Cada dia que termina, aparece | um peixe novo no aquário.', [[28.56, 30.24], [30.32, 31.76]], [28.56, 28.88, 29.08, 29.2, 29.92, 30.32, 30.48, 30.88, 31.16, 31.28]],
  [32.32, 35.68, 'No fim de janeiro, | a tela dizia: um mês com Deus.', [[32.32, 33.12], [33.32, 35.68]], [32.32, 32.43, 32.56, 32.68, 33.32, 33.44, 33.68, 34.56, 34.8, 35.12, 35.28]],
  [36.64, 39.52, 'A segunda: no culto, | ele aperta gravar.', [[36.64, 38.32], [38.48, 39.52]], [36.64, 36.72, 37.68, 37.76, 38.48, 38.64, 39.12]],
  [40.00, 44.40, 'O PregaAI devolve o texto base, | os pontos principais | e como aplicar.', [[40.0, 41.92], [42.24, 43.44], [43.52, 44.4]], [40.0, 40.16, 40.72, 41.16, 41.36, 41.72, 42.24, 42.4, 42.8, 43.52, 43.76, 44.0]],
  [44.96, 46.56, 'Na segunda-feira, ele lembra.', [[44.96, 46.56]], [44.96, 45.12, 46.04, 46.24]],
  [47.60, 52.56, 'Se 2026 foi assim pra você, | 2027 não precisa ser.', [[47.6, 49.84], [50.24, 52.56]], [47.6, 47.76, 47.92, 48.96, 49.28, 49.44, 50.24, 51.52, 51.76, 52.32]],
  [53.12, 55.12, 'Baixa o PregaAI | e monta o seu plano.', [[53.12, 53.92], [54.08, 55.12]], [53.12, 53.4, 53.52, 54.08, 54.24, 54.53, 54.6, 54.8]],
];
const AUDIO_END = 55.12;
const DURATION = 62.20; // fala + cartão final (5,9 s no vídeo final); o Reel fica com ~51,8 s
// Acelera o vídeo inteiro no fim do build (a voz mantém o tom).
const SPEED = 1.2;
// Texto do gancho no 1º quadro (teste desde 2026-12-05); o trecho entre * fica em azul.
const GANCHO = 'POR QUE ELE PAROU EM *GÊNESIS 3*?';
// Sem o banner do app durante o vídeo (regra de 30/11/2026).
const CTA_CICLO = false;
const LEGENDA_ANTON = true;
// Boneco articulado e peças do boneco-lib.js.
const BONECO = true;
