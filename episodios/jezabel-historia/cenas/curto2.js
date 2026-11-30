// ====================================================================== curto 2: frases 103 a 126 (só no curto)
// "O que Elias pediu depois do fogo", roteiro aprovado pelo Giovanni em 2026-11-30 (curto-2-roteiro.md), narrado na
// parte 10, depois do fim do curto 1. Cada frase usa um trecho do próprio longo (as mesmas cenas, no mesmo traço),
// tocado no tempo da frase nova: [frase do curto (0 a 23), início e fim do trecho no longo, referência].
const BLOCO_CURTO2 = (() => {
  if (typeof CURTO2_INI === 'undefined') return { cenas: [], fim: null };
  const P = 103;
  const todas = [BLOCO_1, BLOCO_2, BLOCO_3, BLOCO_4, BLOCO_5, BLOCO_6, BLOCO_7].flatMap((b) => b.cenas);
  const fonte = (ts) => todas.find((c) => c.a <= ts && c.b > ts) || todas[todas.length - 1];
  const MAPA = [
    [0, 94.3, 98.9, null],             // Um profeta pediu fogo do céu. E o fogo caiu.
    [1, 137.7, 140.1, null],           // Mas o mais estranho não foi isso...
    [2, 146.0, 151.2, null],           // Você já ganhou uma batalha enorme...
    [3, 76.4, 83.0, '1 Reis 18:22'],   // Era Elias. No monte Carmelo...
    [4, 83.1, 88.4, '1 Reis 18:24'],   // O deus que respondesse com fogo...
    [5, 88.6, 92.4, '1 Reis 18:26'],   // Eles gritaram a manhã inteira...
    [6, 84.6, 86.4, '1 Reis 18:27'],   // Ao meio-dia, Elias até começou a tirar sarro deles:
    [7, 86.0, 88.4, null],             // "Gritem mais alto! ..."
    [8, 92.5, 94.0, null],             // Eles gritaram até a tarde e nada.
    [9, 94.2, 103.6, '1 Reis 18:38'],  // Então chegou a vez de Elias... a água da valeta.
    [10, 109.9, 113.2, '1 Reis 19:2'], // Porém, depois chegou um recado da rainha Jezabel:
    [11, 113.3, 121.4, null],          // "Que os deuses me castiguem..."
    [12, 121.5, 125.5, null],          // Traduzindo: amanhã, a esta hora, você morre.
    [13, 125.7, 131.4, '1 Reis 19:3'], // E o homem que desafiou... teve medo. E fugiu.
    [14, 137.7, 143.4, '1 Reis 19:4'], // Andou um dia inteiro deserto adentro...
    [15, 143.5, 145.6, null],          // "Já tive o bastante, Senhor. Tira a minha vida."
    [16, 145.8, 151.2, null],          // Esse foi o pedido. Mas... a resposta.
    [17, 151.3, 154.2, '1 Reis 19:5'], // Não veio bronca. Elias dormiu. E um anjo acordou ele.
    [18, 154.0, 154.9, null],          // Do lado, tinha pão quente e um jarro de água.
    [19, 154.6, 155.7, '1 Reis 19:7'], // Depois, o anjo voltou e disse...
    [20, 137.8, 139.8, null],          // Se você chegou no seu limite...
    [21, 155.9, 162.2, null],          // E Jezabel? Ela ainda ia mandar outro recado...
  ];
  const ini = (k) => SEGS[P + k][0] - 0.12;
  const fimK = (k) => (P + k + 1 < SEGS.length ? SEGS[P + k + 1][0] - 0.12 : CURTO2_FIM + 0.2);
  const cenas = MAPA.map(([k, s0, s1, ref]) => {
    const a = ini(k), b = fimK(k);
    const f = (t) => { const ts = s0 + (Math.min(Math.max(t, a), b) - a) * (s1 - s0) / (b - a); return fonte(ts).f(ts); };
    return { a, b, f, ref, dark: true, cut: true };
  });
  // 22 "Tá no vídeo completo, aqui no perfil." e 23, o app: as mesmas cenas do curto 1, no tempo das frases novas
  const [, cCompleto, cApp] = BLOCO_CURTO.cenas;
  const a22 = ini(22), a23 = ini(23);
  cenas.push({ a: a22, b: a23, f: (t) => cCompleto.f(cCompleto.a + (t - a22)), ref: null, dark: true, cut: true });
  cenas.push({ a: a23, b: CURTO2_FIM + 0.2, f: (t) => cApp.f(cApp.a + (t - a23)), ref: null, dark: true, cut: true, semCta: true });
  return {
    cenas,
    fim: { a: CURTO2_FIM + 0.2, b: CURTO2_FIM + 9, f: (t) => endCard(t, CURTO2_FIM + 0.2, ['1 Reis 18', '1 Reis 19']), ref: null, end: true, cut: true },
  };
})();
