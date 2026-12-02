// ====================================================================== curto 3: frases 130 e 131 (só no curto)
// "A vinha de Nabote", recorte do longo aprovado pelo Giovanni em 2026-12-01: o gancho novo (frase 130) e a chamada do
// app (frase 131), narrados na parte 13. O meio do curto são as frases do próprio longo (corte.json).
// O gancho reusa trechos do longo no tempo da frase nova: "Essa rainha foi comida por cães" na cena de Jezabel na
// janela (a da sentença, frase 58) e "por causa de uma plantação de uvas" na vinha e nas uvas (frase 35).
const BLOCO_CURTO3 = (() => {
  if (typeof CURTO3_INI === 'undefined') return { cenas: [], plano: [] };
  const todas = [BLOCO_1, BLOCO_2, BLOCO_3, BLOCO_4, BLOCO_5, BLOCO_6, BLOCO_7].flatMap((b) => b.cenas);
  const fonte = (ts) => todas.find((c) => c.a <= ts && c.b > ts) || todas[todas.length - 1];
  // [a, b] no curto tocam [s0, s1] do longo
  const reusa = (a, b, s0, s1, ref) => ({
    a, b, ref, dark: fonte(s0).dark, cut: true,
    f: (t) => { const ts = s0 + (Math.min(Math.max(t, a), b) - a) * (s1 - s0) / (b - a); return fonte(ts).f(ts); },
  });
  const palavra = (i, w, n = 1) => { const pal = SEGS[i][2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); let k = -1; for (let m = 0; m < n; m++) k = pal.findIndex((p, j) => j > k && p.toLowerCase().replace(/[.,:"!?]/g, '') === w); return SEGS[i][4][k]; };
  const a130 = SEGS[130][0] - 0.12, causa = palavra(130, 'por', 2) - 0.12, a131 = SEGS[131][0] - 0.12;
  const cenas = [
    reusa(a130, causa, 272.1, 274.3, null),        // Essa rainha foi comida por cães (sem a referência no 1º quadro)
    reusa(causa, a131, 167.6, 169.6, '1 Reis 21:1'), // por causa de uma plantação de uvas
  ];
  // 131, a chamada do app, já na tela final; depois da fala, a mesma tela parada (o cartão do corte.json começa em
  // CURTO3_FIM + 0.25)
  const plano = [
    { a: a131, b: CURTO3_FIM + 0.2, f: (t) => cartaoPlano(t, a131), ref: null, dark: true, cut: true, semCta: true, end: true, plano: true },
    { a: CURTO3_FIM + 0.2, b: CURTO3_FIM + 9, f: (t) => cartaoPlano(t, a131), ref: null, dark: true, cut: true, semCta: true, end: true },
  ];
  return { cenas, plano };
})();
