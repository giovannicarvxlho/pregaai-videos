// ====================================================================== curto 3: frases 130 e 131 (só no curto)
// "A vinha de Nabote", recorte do longo aprovado pelo Giovanni em 2026-12-01: o gancho novo (frase 130) e a chamada do
// app (frase 131), narrados na parte 13. O meio do curto são as frases do próprio longo (corte.json).
// O gancho reusa trechos do longo no tempo da frase nova: "Essa rainha foi comida por cães" na cena de Jezabel na
// janela (a da sentença, frase 58) e "por causa de uma plantação de uvas" na vinha e nas uvas (frase 35).
const BLOCO_CURTO3 = (() => {
  if (typeof CURTO3_INI === 'undefined') return { cenas: [], plano: [], virada: [] };
  const todas = [BLOCO_1, BLOCO_2, BLOCO_3, BLOCO_4, BLOCO_5, BLOCO_6, BLOCO_7].flatMap((b) => b.cenas);
  const fonte = (ts) => todas.find((c) => c.a <= ts && c.b > ts) || todas[todas.length - 1];
  // [a, b] no curto tocam [s0, s1] do longo
  const reusa = (a, b, s0, s1, ref) => ({
    a, b, ref, dark: fonte(s0).dark, cut: true,
    f: (t) => { const ts = s0 + (Math.min(Math.max(t, a), b) - a) * (s1 - s0) / (b - a); return fonte(ts).f(ts); },
  });
  const palavra = (i, w, n = 1) => { const pal = SEGS[i][2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); let k = -1; for (let m = 0; m < n; m++) k = pal.findIndex((p, j) => j > k && p.toLowerCase().replace(/[.,:"!?]/g, '') === w); return SEGS[i][4][k]; };
  // as cenas novas começam 0,3 s antes da fala: o trecho do corte começa 0,15 s antes dela (folga), e qualquer quadro
  // antes da cena mostrava a tela do app que ficou na lista (end: true)
  const a130 = SEGS[130][0] - 0.3, causa = palavra(130, 'by', 2) - 0.12, a131 = SEGS[131][0] - 0.12;
  const cenas = [
    reusa(a130, causa, 272.1, 274.3, null),        // Essa rainha foi comida por cães (sem a referência no 1º quadro)
    reusa(causa, a131, 167.6, 169.6, '1 Kings 21:1'), // por causa de uma plantação de uvas
  ];
  // 132 e 133 (parte 14, 2026-12-01): a virada do fim, no lugar das frases 58 e 96 do longo (o corte ficava seco).
  // "Só que alguém viu." na chegada de Elias à vinha; "E Deus mandou Elias até a vinha:" na acusação dele (frase 55);
  // a sentença na cena da própria sentença (frase 58: Elias apontando, Jezabel na janela e o cão).
  // (ficam em `virada`, que o montar.cjs põe depois do `plano`: a tela do app tem end: true e fica até a próxima cena
  // com cut na lista)
  const virada = [];
  if (typeof CURTO3B_INI !== 'undefined') {
    const a132 = SEGS[132][0] - 0.3, a133 = SEGS[133][0] - 0.12, os = palavra(133, 'the', 2) - 0.12;
    virada.push(reusa(a132, a133, 255.3, 256.5, '1 Kings 21:17'));
    virada.push(reusa(a133, os, 256.5, 260.4, null));
    virada.push(reusa(os, CURTO3B_FIM + 0.2, 269.8, 274.4, '1 Kings 21:23'));
  }
  // 131, a chamada do app, já na tela final; depois da fala, a mesma tela parada (o cartão do corte.json começa em
  // CURTO3_FIM + 0.25)
  const plano = [
    { a: a131, b: CURTO3_FIM + 0.2, f: (t) => cartaoPlano(t, a131), ref: null, dark: true, cut: true, semCta: true, end: true, plano: true },
    { a: CURTO3_FIM + 0.2, b: CURTO3_FIM + 9, f: (t) => cartaoPlano(t, a131), ref: null, dark: true, cut: true, semCta: true, end: true },
  ];
  return { cenas, plano, virada };
})();
