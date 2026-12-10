// Catálogo das peças da seção 13 (só para revisar o desenho): node episodios/nova-jerusalem/ver.cjs cat 0.5 1.5 2.5 ...
const BLOCO_cat = (() => {
  const P = [
    (t) => NJ(ceuDia(t, { raios: 0.8 }) + nuvemG(960, 640, 1, t) + fig({ x: 960, y: 600, s: 0.55, c: HOJE, t }).tudo + harpa(1130, 600, 0.6)),
    (t) => NJ(ceuDia(t, { raios: 1 }) + nuvemG(700, 900, 0.8, t, { desfaz: 0.5 }) + cidade(1200, 860, 560, t, {})),
    (t) => NJ(ceuDia(t, { nuvens: false }) + cidade(960, 900, 620, t, { medidas: 1, rotulo: '2.200 KM' }) + regua(300, 900, 280, 1, '2.200 KM')),
    (t) => NJ(portaPerola(960, 1000, 1.1, t, { nome: 1 })),
    (t) => NJ(ruaOuro(t, { rio: 1, arvores: 1, portas: true, folhas: 0.6 })),
    (t) => NJ(ruaOuro(t, { vazio: 1 })),
    (t) => NJ(patmos(t)),
    (t) => NJ(jardim(t) + arbusto(960, 860, 1, t) + espadaFogo(1500, 800, 1, t) + querubim(1300, 700, 1.4)),
    (t) => NJ(salaSantissima(t, { medidas: 1 })),
    (t) => NJ(salaSantissima(t, { veu: 1 })),
    (t) => NJ(`<rect x="-500" y="-500" width="3000" height="2000" fill="#2A1E18"/>` + livroVida(960, 480, 1, t, 0.6)),
    (t) => NJ(`<rect x="-500" y="-500" width="3000" height="2000" fill="#3A3040"/>` + luzTrono(960, 400, 1, t, 0.5)),
    (t) => NJ(ceuDia(t) + fig({ x: 500, y: 900, s: 0.8, c: JOAO_V, t }).tudo + fig({ x: 900, y: 900, s: 0.8, c: ANJO, t }).tudo + fig({ x: 1250, y: 900, s: 0.8, c: SUMO_SAC, t }).tudo + G(1250, 900, 0.8, peitoral()) + fig({ x: 1600, y: 900, s: 0.8, c: MOISES, t }).tudo + rolo(300, 400, 1, 0.6) + pena(560, 380, 1)),
    (t) => NJ(jardim(t) + fig({ x: 800, y: 900, s: 0.8, c: ADAO, t }).tudo + fig({ x: 1100, y: 900, s: 0.8, c: EVA, t }).tudo),
    (t) => telaFinal(t, 0),
  ];
  return { cenas: P.map((f, i) => ({ a: i, b: i + 1, f: i === 14 ? (t) => telaFinal(t - 14 + 3, 0) : f, ref: null })), som: [] };
})();
