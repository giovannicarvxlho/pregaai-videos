// ====================================================================== curto 2: frases 103 a 126 (só no curto)
// "O que Elias pediu depois do fogo", roteiro aprovado pelo Giovanni em 2026-11-30 (curto-2-roteiro.md), narrado na
// parte 10, depois do fim do curto 1. Cada frase usa um trecho do próprio longo (as mesmas cenas, no mesmo traço),
// tocado no tempo da frase nova: [frase do curto (0 a 23), início e fim do trecho no longo, referência].
const BLOCO_CURTO2 = (() => {
  if (typeof CURTO2_INI === 'undefined') return { cenas: [], fim: null };
  const P = 103;
  const todas = [BLOCO_1, BLOCO_2, BLOCO_3, BLOCO_4, BLOCO_5, BLOCO_6, BLOCO_7].flatMap((b) => b.cenas);
  const fonte = (ts) => todas.find((c) => c.a <= ts && c.b > ts) || todas[todas.length - 1];
  // [frase do curto (0 a 21), trechos do longo tocados em sequência ([início, fim] no longo), referência, âncora]
  // âncora [instante no longo, palavra da frase]: aquele instante do longo cai na palavra (o fogo bate no "caiu").
  // Os trechos têm quase a duração da frase, para a animação não ficar em câmera lenta.
  const MAPA = [
    [0, [[94.3, 98.9]], null, [97.12, 'caiu']],                  // Um profeta pediu fogo do céu. E o fogo caiu.
    [1, [[137.7, 141.0]], null],                                 // Mas o mais estranho não foi isso...
    [2, [[125.7, 128.5], [146.0, 148.4]], null],                 // Você já ganhou uma batalha enorme...
    [3, [[76.4, 83.0]], '1 Kings 18:22'],                         // Era Elias. No monte Carmelo...
    [4, [[83.1, 86.5]], '1 Kings 18:24'],                         // O deus que respondesse com fogo...
    [5, [[88.6, 92.4]], '1 Kings 18:26'],                         // Eles gritaram a manhã inteira...
    [6, [[83.1, 85.5]], '1 Kings 18:27'],                         // Ao meio-dia, Elias até começou a tirar sarro deles:
    [7, [[85.5, 90.5]], null],                                   // "Gritem mais alto! ..."
    [8, [[91.0, 94.0]], null],                                   // Eles gritaram até a tarde e nada.
    [9, [[94.2, 103.6]], '1 Kings 18:38', [97.12, 'caiu']],       // Então chegou a vez de Elias... a água da valeta.
    [10, [[109.9, 113.2]], '1 Kings 19:2'],                       // Porém, depois chegou um recado da rainha Jezabel:
    [11, [[113.3, 121.4]], null],                                // "Que os deuses me castiguem..."
    [12, [[121.5, 125.5]], null],                                // Traduzindo: amanhã, a esta hora, você morre.
    [13, [[131.6, 133.6], [125.7, 131.4]], '1 Kings 19:3'],       // E o homem que desafiou 450 profetas... E fugiu.
    [14, [[137.7, 143.4]], '1 Kings 19:4'],                       // Andou um dia inteiro deserto adentro...
    [15, [[142.5, 145.7]], null],                                // "Já tive o bastante, Senhor. Tira a minha vida."
    [16, [[145.8, 151.2]], null],                                // Esse foi o pedido. Mas... a resposta.
    [17, [[148.5, 154.2]], '1 Kings 19:5'],                       // Não veio bronca. Elias dormiu. E um anjo acordou ele.
    [18, [[152.9, 155.7]], null],                                // Do lado, tinha pão quente e um jarro de água.
    [19, [[151.6, 155.7], [137.6, 140.2]], '1 Kings 19:7'],       // Depois, o anjo voltou e disse... (e a viagem)
    [20, [[148.4, 151.3], [152.9, 155.0]], null],                // Se você chegou no seu limite... pão e descanso.
    [21, [[155.9, 162.2]], null],                                // E Jezabel? Ela ainda ia mandar outro recado...
  ];
  // a 1ª cena começa antes da fala (o curto abre 1 s antes da narração, pedido do Giovanni em 2026-11-30)
  const ini = (k) => (k === 0 ? SEGS[P][0] - 1.4 : SEGS[P + k][0] - 0.12);
  const fimK = (k) => (P + k + 1 < SEGS.length ? SEGS[P + k + 1][0] - 0.12 : CURTO2_FIM + 0.2);
  // pontos [instante do curto, instante do longo] de cada frase: trechos em sequência, repartidos pela duração
  const pontos = (k, trechos, ancora) => {
    const a = ini(k), b = fimK(k), tot = trechos.reduce((x, [u, v]) => x + v - u, 0);
    if (ancora) { const [s0, s1] = trechos[0], tw = palavra(P + k, ancora[1]); return [[[a, s0], [tw, ancora[0]], [b, s1]]]; }
    let t = a; return trechos.map(([u, v]) => { const d = (v - u) / tot * (b - a), r = [[t, u], [t + d, v]]; t += d; return r; });
  };
  // tempo de uma palavra direto do SEGS (o wordTime do lib.js só existe depois que as cenas carregam)
  const palavra = (i, w) => { const pal = SEGS[i][2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); const k = pal.findIndex((p) => p.toLowerCase().replace(/[.,:"!?]/g, '') === w); return SEGS[i][4][k]; };
  const MAPA_TEMPO = [];
  const cenas = [];
  for (const [k, trechos, ref, ancora] of MAPA) {
    for (const pts of pontos(k, trechos, ancora)) {
      const a = pts[0][0], b = pts[pts.length - 1][0];
      MAPA_TEMPO.push(pts);
      const f = (t) => {
        const tt = Math.min(Math.max(t, a), b);
        let i = 0; while (i < pts.length - 2 && tt > pts[i + 1][0]) i++;
        const [[t0, s0], [t1, s1]] = [pts[i], pts[i + 1]], ts = s0 + (tt - t0) * (s1 - s0) / (t1 - t0);
        return fonte(ts).f(ts);
      };
      cenas.push({ a, b, f, ref: cenas.length && cenas[cenas.length - 1].ref === ref ? null : ref, dark: true, cut: true });
    }
  }
  // desde 2026-11-30 (pedido do Giovanni), as frases 0 a 21 usam as cenas desenhadas para a vertical (cenas/vertical2.js);
  // os trechos do longo acima ficam só como reserva e para o mapa do som antigo
  if (typeof BLOCO_V2 !== 'undefined' && BLOCO_V2.cenas.length) { cenas.length = 0; cenas.push(...BLOCO_V2.cenas); }
  // 22 "Tá no vídeo completo, aqui no perfil." (a mesma cena do curto 1) e 23, a chamada do app, já na tela final
  const [, cCompleto] = BLOCO_CURTO.cenas;
  const a22 = ini(22), a23 = ini(23);
  cenas.push({ a: a22, b: a23, f: (t) => cCompleto.f(cCompleto.a + (t - a22)), ref: null, dark: true, cut: true });
  cenas.push({ a: a23, b: CURTO2_FIM + 0.2, f: (t) => cartaoPlano(t, a23), ref: null, dark: true, cut: true, semCta: true, end: true, plano: true });
  // 127, só na versão do TikTok (pedido do Giovanni em 2026-12-01): a chamada do plano de Elias, com a tela final do
  // plano já durante a fala e parada depois dela (o cartão do corte.json começa em PLANO_FIM + 0.25)
  // (ficam em `plano`, que o montar.cjs põe depois do `fim`: o cartão do fim fica na tela até a próxima cena com cut)
  const plano = [];
  if (typeof PLANO_INI !== 'undefined') {
    const aP = PLANO_INI - 0.12, oP = { titulo: 'Plano bíblico de 7 dias<br>no link do perfil' };
    plano.push({ a: aP, b: PLANO_FIM + 0.2, f: (t) => cartaoPlano(t, aP, oP), ref: null, dark: true, cut: true, semCta: true, end: true, plano: true });
    plano.push({ a: PLANO_FIM + 0.2, b: PLANO_FIM + 9, f: (t) => cartaoPlano(t, aP, oP), ref: null, dark: true, cut: true, semCta: true, end: true });
  }
  // 128 e 129, o gancho novo da versão do TikTok (pedido do Giovanni em 2026-12-01; no lugar das frases 103 e 104):
  // a 128 ("Já tive o bastante...") reusa a cena vertical do pedido no deserto (a da frase 118, onde a boca já fala
  // essas palavras); a 129 reusa a cena do fogo do gancho antigo, com o fogo caindo na palavra "fogo".
  const somGancho = [];
  if (typeof GANCHO_INI !== 'undefined' && typeof BLOCO_V2 !== 'undefined' && BLOCO_V2.cenas.length) {
    const V = BLOCO_V2.cenas, emV = (ts) => V.find((c) => ts >= c.a && ts < c.b) || V[0];
    const reusa = (a, b, de, ref) => {
      const src = (t) => de + (t - a), c0 = emV(src(a));
      return { a, b, f: (t) => { const ts = src(t); return emV(ts).f(ts); }, ref, dark: c0.dark, cut: true };
    };
    const a128 = SEGS[128][0] - 0.12, a129 = SEGS[129][0] - 0.12;
    const fogoNovo = palavra(129, 'fire'), fogoVelho = palavra(103, 'fell'), D = fogoNovo - fogoVelho;
    plano.push(reusa(a128, a129, SEGS[118][0] - 0.12, null));   // sem a referência: no 1º quadro ela caía no rosto
    plano.push(reusa(a129, GANCHO_FIM + 1, fogoVelho - (fogoNovo - a129), null));
    // os efeitos do fogo do gancho antigo, no mesmo lugar da animação
    for (const c of (BLOCO_V2.som || [])) if (c[0] >= SEGS[103][0] - 1.5 && c[0] < SEGS[105][0] - 0.5 && c[1] !== 'grilos') somGancho.push([c[0] + D, ...c.slice(1)]);
  }
  return {
    cenas,
    fim: { a: CURTO2_FIM + 0.2, b: CURTO2_FIM + 9, f: (t) => cartaoPlano(t, a23), ref: null, end: true, cut: true },
    plano,
    mapaTempo: MAPA_TEMPO,
    som: [...(typeof BLOCO_V2 !== 'undefined' ? BLOCO_V2.som : []), ...somGancho],
  };
})();
