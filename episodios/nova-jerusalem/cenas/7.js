// Bloco 7: a quarta coisa, o rio (parte 7 do roteiro, frases 44 a 55), de LIMITES[6] a LIMITES[7].
// O cartão "O RIO"; a luz do trono no fundo da rua e o rio de cristal saindo dela; a câmera desliza baixa pela rua de
// ouro como vidro; as árvores crescem dos dois lados do rio; a árvore da vida de perto, com doze frutos, um por mês, as
// folhas acendendo e gente de muitos povos embaixo; empurrão na copa e, em "começo", a memória do Éden em sépia: Adão e
// Eva saem do jardim, os querubins e a espada de fogo guardando o caminho até a árvore; de volta à cor, a rua vista de
// cima com a árvore dos dois lados do rio; a porta de pérola aberta, a árvore lá dentro; João escrevendo "Já não haverá
// maldição nenhuma"; a Bíblia aberta em Gênesis 3 e os espinhos crescendo; as páginas correm até Apocalipse 22 e os
// espinhos secam e caem.
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  const T = {
    trono: pw(45, 'trono'), cordeiro: pw(45, 'cordeiro'), sai: pw(45, 'sai'), vida45: pw(45, 'vida'), cristal: pw(45, 'cristal'),
    rua46: pw(46, 'rua'), ouro: pw(46, 'ouro'), vidro: pw(46, 'vidro'), transp: pw(46, 'transparente'),
    lado47: pw(47, 'lado'), vida47: pw(47, 'vida'),
    fruto: pw(48, 'fruto'), meses: pw(48, 'meses'), folhas: pw(48, 'folhas'), cura: pw(48, 'cura'), nacoes: pw(48, 'nações'),
    comeco: pw(49, 'começo'),
    deus50: pw(50, 'deus'), mandou: pw(50, 'mandou'), embora: pw(50, 'embora'), pos: pw(50, 'pôs'), querubins: pw(50, 'querubins'), espada: pw(50, 'espada'), fogo: pw(50, 'fogo'), guardando: pw(50, 'guardando'),
    dois: pw(51, 'dois'), lados: pw(51, 'lados'), rio51: pw(51, 'rio'), rua51: pw(51, 'rua'),
    nunca: pw(52, 'nunca'),
    maldicao53: pw(53, 'maldição'), nenhuma: pw(53, 'nenhuma'),
    maldicao54: pw(54, 'maldição'), aparece: pw(54, 'aparece'), terceiro: pw(54, 'terceiro'),
    joao55: pw(55, 'joão'), nao55: pw(55, 'não'), existir: pw(55, 'existir'), mais: pw(55, 'mais'),
  };
  const TM = T.comeco - 0.15;                                          // o corte para a memória do Éden
  const K = [T0, at(45), at(46), at(47), at(48), at(49), TM, at(51), at(52), at(53), at(54), at(55), T1];

  // câmera por pontos: [[t, x, y, z], ...], com E.inOut entre um ponto e o seguinte
  function trilho(t, P) {
    if (t <= P[0][0]) return P[0].slice(1);
    for (let i = 1; i < P.length; i++) if (t < P[i][0]) { const p = E.inOut(prog(t, P[i - 1][0], P[i][0])); return [1, 2, 3].map((j) => lerp(P[i - 1][j], P[i][j], p)); }
    return P[P.length - 1].slice(1);
  }
  const COR_F = ['#E2574C', '#F2A23A', '#C94A8A', '#F4D04A', '#8A5ACF', '#E86A3A'];

  // ---------------------------------------------------------------- 44. o cartão
  const scCartao = (t) => coisa(t, at(44), 4, 'O RIO');

  // ---------------------------------------------------------------- 45. o rio sai do trono
  // "Do trono de Deus e do Cordeiro sai o rio da água da vida, claro como cristal." A câmera começa no alto, na luz do
  // trono (sem figura), que pulsa em "trono" e "Cordeiro"; em "sai" o rio desce da luz pelo meio da rua e a câmera desce
  // junto; em "cristal" um brilho corre pela água.
  function scRio(t) {
    const t0 = K[1], rio = E.inOut(prog(t, T.sai - 0.15, T.vida45 + 0.35));
    const fala = Math.max(pulso(t, T.trono, 0.6), pulso(t, T.cordeiro, 0.6));
    let s = ruaOuro(t, { rio, portas: true });
    s += luzTrono(960, 330, 0.5, t, fala);
    const cr = prog(t, T.cristal - 0.1, T.cristal + 0.8);
    if (cr > 0 && cr < 1) {
      const y = 430 + 1070 * Math.pow(cr, 1.6), w = lerp(10, 520, (y - 430) / 1070);
      s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="${f1(y)}" rx="${f1(w * 0.9)}" ry="${f1(10 + 30 * cr)}" fill="#FFFFFF" opacity="${r3(0.85 * Math.sin(cr * PI))}"/></g>`;
    }
    const p = E.inOut(prog(t, t0, T.vida45 + 0.4));
    return NJ(olhar(s, 960, lerp(360, 560, p), lerp(1.7, 1.0, p) + 0.04 * prog(t, T.vida45, K[2])), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 46. pelo meio da rua de ouro, como vidro
  // "Ele corre pelo meio da rua principal, de ouro puro, como vidro transparente." Vista de lado, a câmera acompanhando a
  // água: o rio corre no meio da rua, com ouro nas duas margens e os prédios atrás; em "ouro" a rua esquenta; em "vidro
  // transparente" os prédios aparecem refletidos no chão, como num vidro, e uma faixa de brilho atravessa a rua.
  function predios(t) {
    const r = rng(46);
    let g = '';
    for (let i = 0; i < 15; i++) {
      const x = -900 + i * 280, h = 300 + r() * 220;
      g += `<rect x="${x}" y="${f1(560 - h)}" width="240" height="${f1(h)}" fill="${i % 2 ? '#F6D27A' : '#F0C460'}" ${stk(6)}/>` +
        `<path d="M ${x + 80} 560 L ${x + 80} 470 A 40 40 0 0 1 ${x + 160} 470 L ${x + 160} 560 Z" fill="#FFF9E2" ${stk(5)}/>` +
        `<rect x="${x + 40}" y="${f1(560 - h + 40)}" width="160" height="${f1(Math.max(40, h - 200))}" rx="8" fill="#FFE7A0" opacity="0.6"/>`;
    }
    return g;
  }
  function scRua(t) {
    const t0 = K[2], ouro = pulso(t, T.ouro, 0.8), vid = E.inOut(prog(t, T.vidro - 0.15, T.transp + 0.3));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/><circle cx="1100" cy="150" r="1300" fill="url(#njLuz)" opacity="0.8"/>`;
    const pr = predios(t);
    s += pr + `<rect x="-800" y="560" width="3520" height="1000" fill="url(#njRua)"/>`;
    // o reflexo dos prédios no chão (como vidro)
    const id = 'njRefl' + (UID++);
    s += `<clipPath id="${id}"><rect x="-800" y="560" width="3520" height="140"/><rect x="-800" y="820" width="3520" height="700"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(0.12 + 0.4 * vid)}" transform="translate(0 1120) scale(1 -1)">${pr}</g>`;
    if (ouro > 0.01) s += `<rect x="-800" y="560" width="3520" height="1000" fill="#FFE27A" opacity="${r3(0.4 * ouro)}" style="mix-blend-mode:screen"/>`;
    const sw = prog(t, T.transp - 0.1, T.transp + 0.9), xs = lerp(-200, 2800, sw);
    if (sw > 0 && sw < 1) s += `<path d="M ${f1(xs)} 560 L ${f1(xs + 140)} 560 L ${f1(xs - 320)} 1500 L ${f1(xs - 620)} 1500 Z" fill="#FFFFFF" opacity="0.4" style="mix-blend-mode:screen"/>`;
    s += `</g><line x1="-800" y1="560" x2="2720" y2="560" ${stk(6)}/>`;
    // o rio no meio da rua, correndo para a direita
    s += `<rect x="-800" y="700" width="3520" height="120" fill="url(#njRio)"/><line x1="-800" y1="700" x2="2720" y2="700" ${stk(5)}/><line x1="-800" y1="820" x2="2720" y2="820" ${stk(5)}/>`;
    for (let i = 0; i < 26; i++) { const x = -800 + (((i / 26) + t * 0.1) % 1) * 3520, y = 728 + (i % 3) * 32; s += `<path d="M ${f1(x)} ${y} q 22 -9 44 0 t 44 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`; }
    const p = E.inOut(prog(t, t0, K[3]));
    return NJ(olhar(s, lerp(700, 1300, p), 540, lerp(1.08, 1.16, p)), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 47. a árvore dos dois lados
  // "De cada lado do rio está a árvore da vida." As árvores crescem nas duas margens, de perto para longe, e a câmera
  // afasta para mostrar as duas fileiras.
  function scArvores(t) {
    const t0 = K[3], av = E.out(prog(t, T.lado47 - 0.25, T.vida47 + 0.3));
    const s = ruaOuro(t, { rio: 1, arvores: av, portas: true });
    const p = E.inOut(prog(t, t0, K[4]));
    return NJ(olhar(s, 960, lerp(600, 540, p), lerp(1.3, 1.0, p)), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 48. doze frutos, folhas que curam
  // "Ela dá fruto todos os meses, e as folhas servem para a cura das nações." A árvore da vida de perto, à margem do
  // rio; doze frutos aparecem um a um entre "fruto" e "meses" (doze vezes por ano, Ap 22:2); em "folhas" elas acendem;
  // em "cura das nações" a câmera afasta e gente de vários povos chega para debaixo da árvore, olhando para cima.
  const AX = 960, AY = 880, AS = 1.25, ASEED = 5;
  const FRUTOS = [[-190, -385], [-125, -305], [-60, -455], [0, -365], [55, -495], [115, -410], [190, -345], [135, -275], [-20, -285], [-150, -435], [65, -320], [-95, -375]];
  const tFruto = (i) => T.fruto - 0.1 + (i * (T.meses + 0.45 - T.fruto)) / 12;
  const NACOES = [[650, 0.6, 3, -1], [805, 0.55, 8, -1], [1115, 0.56, 13, 1], [1275, 0.6, 6, 1]];
  function nacoes(t, vem) {
    let s = '';
    NACOES.forEach(([x, sc, ci, sd], i) => {
      const k = clamp(vem * 1.3 - i * 0.1);
      if (k <= 0.01) return;
      const xx = lerp(x + sd * 420, x, E.out(k));
      s += OP(clamp(k * 3), fig({ x: xx, y: 1000, s: sc, c: POVO(ci), t: t + i, walk: k < 0.97 ? t * 7 + i : null, flip: sd > 0,
        face: { look: [-sd * 0.3, -0.7], curve: 0.45, blink: piscar(t, i + 2) } }).tudo);
    });
    return s;
  }
  function arvoreGrande(t, o = {}) {
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>` + raiosLuz(t, 960, 300, 0.5, 5, 13, 1500);
    s += `<circle cx="960" cy="420" r="1000" fill="url(#njLuz)" opacity="0.8"/>`;
    // a rua de ouro e o rio passando atrás da árvore
    s += `<rect x="-800" y="800" width="3520" height="900" fill="url(#njRua)"/><line x1="-800" y1="800" x2="2720" y2="800" ${stk(6)}/>`;
    s += `<path d="M -800 812 L 2720 812 L 2720 862 L -800 862 Z" fill="url(#njRio)" ${stk(4)}/>`;
    for (let i = 0; i < 12; i++) { const x = -800 + (((i / 12) + t * 0.05) % 1) * 3520; s += `<path d="M ${f1(x)} 836 q 30 -10 60 0 t 60 0" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.7"/>`; }
    s += arvoreVida(AX, AY, AS, t, { seed: ASEED, frutos: 0, folhas: o.folhas || 0 });
    // os doze frutos, no mesmo balanço da copa
    const bal = Math.sin(t * 0.9 + ASEED) * 3;
    let fr = '';
    FRUTOS.forEach(([fx, fy], i) => {
      const k = o.frutos == null ? pop(t, tFruto(i), 0.35) : o.frutos;
      if (k > 0.01) fr += `<circle cx="${fx}" cy="${fy}" r="${f1(19 * k)}" fill="${COR_F[i % 6]}" ${stk(4)}/><circle cx="${fx - 6}" cy="${fy - 6}" r="${f1(5 * k)}" fill="#FFFFFF" opacity="0.6"/>`;
    });
    s += G(AX, AY, AS, `<g transform="rotate(${f1(bal)} 0 -280)">${fr}</g>`);
    return s + nacoes(t, o.vem || 0);
  }
  function scFrutos(t) {
    const t0 = K[4], fo = E.inOut(prog(t, T.folhas - 0.1, T.folhas + 0.6)), vem = E.out(prog(t, T.cura - 0.3, T.nacoes + 0.7));
    const s = arvoreGrande(t, { folhas: fo, vem });
    const back = E.inOut(prog(t, T.cura - 0.4, T.nacoes + 0.5));
    const z = lerp(1.45 + 0.08 * prog(t, t0, T.cura), 1.0, back);
    return NJ(olhar(s, 960, lerp(430, 560, back), z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 49. "Essa árvore já tinha aparecido no começo da Bíblia."
  // A mesma árvore, com a gente embaixo; a câmera empurra para dentro da copa e, em "começo", clareia para a memória.
  function scVolta(t) {
    // empurrão rápido para a copa antes da fala (os rostos saem por baixo e não ficam sob a legenda), depois devagar
    const t0 = K[5], q = E.out(prog(t, t0, t0 + 0.38)), p = E.inOut(prog(t, t0 + 0.38, TM));
    const s = arvoreGrande(t, { folhas: 1, vem: 1, frutos: 1 });
    const cy = lerp(lerp(560, 380, q), 360, p), z = lerp(lerp(1.0, 1.78, q), 2.0, p);
    return NJ(olhar(s, 960, cy, z) + clarao(0.85 * E.in(prog(t, TM - 0.25, TM)), '#FFF8E8'), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 49-50. a memória do Éden
  // Película de memória (sépia). Primeiro a árvore da vida no jardim, com Adão e Eva perto dela, de costas; em "Deus" a
  // luz do jardim pulsa (nenhuma figura); em "mandou o homem embora" os dois saem andando para fora, a câmera vai com
  // eles; em "pôs querubins" a câmera volta para a entrada e os querubins se desenham dos dois lados do caminho; em
  // "espada de fogo" a espada entra entre eles, girando (a espada que se movia, Gn 3:24); em "guardando o caminho até
  // ela" a câmera avança pelo caminho, com a árvore lá atrás.
  const QX = [1400, 1980], SX = 1690, ARX = 1690;
  function eden(t) {
    let s = ceu('tarde', t, { solX: 1720, solY: 360 });
    s += montanhas(t, { y: 790, hora: 'tarde', alto: 0.3, seed: 71 });
    s += `<path d="M -900 790 C -200 760 600 782 1200 776 C 1800 768 2300 786 2900 796 L 2900 1700 L -900 1700 Z" fill="#6E9A4E" ${stk(6)}/>`;
    // o caminho até a árvore
    s += `<path d="M ${ARX - 26} 778 L ${ARX + 26} 778 L ${ARX + 250} 1100 L ${ARX + 420} 1700 L ${ARX - 420} 1700 L ${ARX - 250} 1100 Z" fill="#D8C49A" ${stk(5)}/>`;
    // o jardim: outra árvore e um arbusto ao fundo, a árvore da vida com a luz atrás
    s += arvoreVida(2330, 792, 0.7, t, { seed: 24, frutos: 0.6 }) + arbusto(2150, 830, 0.5, t, 3);
    const luzD = pulso(t, T.deus50, 0.9);
    s += `<g style="mix-blend-mode:screen">${brilho(ARX, 470, 520 + 120 * luzD, 0.55 + 0.35 * luzD, 'jzGlow')}</g>`;
    s += arvoreVida(ARX, 775, 0.85, t, { seed: 3, frutos: 1 });
    // os querubins e a espada de fogo na entrada
    const qp = E.inOut(prog(t, T.querubins - 0.1, T.querubins + 0.9));
    if (qp > 0.01) QX.forEach((x) => (s += `<g style="mix-blend-mode:screen">${brilho(x, 720, 300, 0.45 * qp, 'jzGlowW')}</g>` + querubim(x, 900, 1.6, { p: qp })));
    const ep = pop(t, T.espada - 0.05, 0.45);
    if (ep > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(SX, 700, 420, 0.75 * clamp(ep), 'pnLuzQ')}</g>` + espadaFogo(SX, 910, 1.05 * ep, t, 0);
    // Adão e Eva saindo, de costas, para a esquerda e para o fundo
    const wa = E.inOut(prog(t, T.mandou - 0.3, T.querubins + 0.3)), andando = t > T.mandou - 0.3 && wa < 0.98;
    s += costas({ x: lerp(1560, 520, wa), y: lerp(900, 828, wa), s: lerp(0.6, 0.42, wa), c: ADAO, t: t + 0.3, walk: andando ? t * 6.5 + 1.5 : null }).tudo;
    s += costas({ x: lerp(1440, 400, wa), y: lerp(905, 832, wa), s: lerp(0.58, 0.4, wa), c: EVA, t, walk: andando ? t * 6.5 : null }).tudo;
    const [cx, cy, z] = trilho(t, [
      [TM, ARX, 520, 1.25], [seg(50) + 0.1, ARX - 60, 540, 1.35], [T.mandou - 0.1, 1300, 600, 1.1], [T.pos, 900, 620, 1.05],
      [T.querubins + 0.5, SX, 600, 1.0], [T.guardando, SX, 600, 1.04], [K[7], ARX, 560, 1.4],
    ]);
    return olhar(s, cx, cy, z);
  }
  function scEden(t) {
    const M = memoria(eden(t), t, TM);
    return { svg: PN_DEFS + NJ_DEFS + M.svg, html: '' };
  }

  // ---------------------------------------------------------------- 51. dos dois lados do rio, na rua principal
  // De volta à cor, a rua principal vista de cima: o rio no meio, a árvore da vida numa fileira de cada lado; em "dois"
  // a fileira da esquerda pulsa, em "lados" a da direita; em "rio" a água brilha; em "rua" a borda da rua acende. A
  // câmera afasta, girando de leve.
  function planta(t, o) {
    let s = `<rect x="-900" y="-1000" width="3720" height="3100" fill="#E9BF5A"/>`;
    for (let j = -5; j <= 9; j++) [-1, 1].forEach((sd) => {
      for (let c = 0; c < 3; c++) {
        const x0 = sd < 0 ? 620 - (c + 1) * 300 : 1300 + c * 300, y0 = j * 280 - 120;
        s += `<rect x="${x0}" y="${y0}" width="240" height="220" rx="10" fill="#F6D27A" ${stk(5)}/><rect x="${x0 + 30}" y="${y0 + 30}" width="180" height="160" rx="6" fill="#FFE7A0" opacity="0.7"/>`;
      }
    });
    s += `<rect x="660" y="-1000" width="600" height="3100" fill="url(#njRua)" ${stk(7)}/>`;
    s += `<rect x="880" y="-1000" width="160" height="3100" fill="url(#njRio)" ${stk(5)}/>`;
    for (let i = 0; i < 18; i++) { const y = -1000 + (((i / 18) + t * 0.08) % 1) * 3100; s += `<path d="M 905 ${f1(y)} q 27 -14 55 0 t 55 0" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.7"/>`; }
    if (o.rio > 0.01) s += `<rect x="880" y="-1000" width="160" height="3100" fill="#FFFFFF" opacity="${r3(0.45 * o.rio)}"/>`;
    [-1, 1].forEach((sd) => {
      const bate = sd < 0 ? o.esq : o.dir;
      for (let j = -5; j <= 9; j++) {
        const x = 960 + sd * 170, y = j * 230 + 20, r = 78 * (1 + 0.14 * bate);
        if (bate > 0.01) s += brilho(x, y, 170, 0.6 * bate, 'jzGlowW');
        s += `<circle cx="${x + 10}" cy="${y + 14}" r="${f1(r)}" fill="#000" opacity="0.18"/><circle cx="${x}" cy="${y}" r="${f1(r + 5)}" fill="${OL}"/><circle cx="${x}" cy="${y}" r="${f1(r)}" fill="#5E9A4A"/><circle cx="${f1(x - r * 0.3)}" cy="${f1(y - r * 0.3)}" r="${f1(r * 0.5)}" fill="#8CC86A" opacity="0.55"/>`;
        for (let q = 0; q < 5; q++) { const a = q * 1.26 + j, d = r * 0.55; s += `<circle cx="${f1(x + Math.cos(a) * d)}" cy="${f1(y + Math.sin(a) * d)}" r="11" fill="${COR_F[(q + j + 12) % 6]}" ${stk(3)}/>`; }
      }
    });
    if (o.rua > 0.01) s += `<rect x="660" y="-1000" width="600" height="3100" fill="none" stroke="#FFF6C8" stroke-width="${f1(16 * o.rua)}" opacity="${r3(o.rua)}"/>`;
    return s;
  }
  function scDoisLados(t) {
    const t0 = K[7], p = E.inOut(prog(t, t0, K[8]));
    const s = planta(t, { esq: pulso(t, T.dois - 0.05, 0.7), dir: pulso(t, T.lados - 0.05, 0.7), rio: pulso(t, T.rio51, 0.7), rua: pulso(t, T.rua51, 0.9) });
    const rot = lerp(-24, -12, p), z = lerp(1.7, 0.95, p);
    return NJ(olhar(`<g transform="rotate(${f1(rot)} 960 540)">${s}</g>`, 960, 540, z) + clarao(0.7 * (1 - E.out(prog(t, t0, t0 + 0.4))), '#FFF4D8'), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 52. "E as portas nunca fecham."
  // A porta de pérola aberta; pela passagem se vê a árvore da vida na luz; gente entra de costas; em "nunca" a luz da
  // passagem pulsa; a câmera atravessa devagar na direção da árvore.
  const muro = (py, ps) => `<rect x="-800" y="-900" width="3520" height="${f1(py - 1000 * ps + 905)}" fill="#E4F4EA"/>` + [1, 2, 3].map((j) => `<line x1="-800" y1="${f1(py - 1000 * ps - j * 200 * ps)}" x2="2720" y2="${f1(py - 1000 * ps - j * 200 * ps)}" stroke="#7FB89C" stroke-width="4" opacity="0.5"/>`).join('');
  function scPorta(t) {
    const t0 = K[8], px = 960, py = 860, ps = 0.95, bate = pulso(t, T.nunca, 0.7), Ri = 205 * ps;
    let s = muro(py, ps) + portaPerola(px, py, ps, t, { luz: 1 + 0.4 * bate });
    const id = 'njVao' + (UID++);
    s += `<clipPath id="${id}"><path d="M ${f1(px - Ri)} ${py} L ${f1(px - Ri)} ${f1(py - 330 * ps)} A ${f1(Ri)} ${f1(Ri)} 0 0 1 ${f1(px + Ri)} ${f1(py - 330 * ps)} L ${f1(px + Ri)} ${py} Z"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><path d="M ${px - 30} ${py - 70} L ${px + 30} ${py - 70} L ${f1(px + Ri)} ${py} L ${f1(px - Ri)} ${py} Z" fill="url(#njRua)"/>` +
      `<path d="M ${px - 4} ${py - 70} L ${px + 4} ${py - 70} L ${px + 60} ${py} L ${px - 60} ${py} Z" fill="url(#njRio)"/>` +
      arvoreVida(px - 120, py - 62, 0.36, t, { seed: 9 }) + arvoreVida(px + 120, py - 62, 0.36, t, { seed: 10 }) +
      `<rect x="${f1(px - Ri)}" y="${f1(py - 600)}" width="${f1(2 * Ri)}" height="600" fill="#FFF6DC" opacity="${r3(0.3 + 0.2 * bate)}"/></g>`;
    s += `<rect x="-800" y="${py}" width="3520" height="900" fill="url(#njRua)"/><line x1="-800" y1="${py}" x2="2720" y2="${py}" ${stk(6)}/>`;
    s += `<path d="M ${f1(px - Ri)} ${py} L ${f1(px + Ri)} ${py} L ${px + 640} 1500 L ${px - 640} 1500 Z" fill="#FFF6D0" opacity="0.4"/>`;
    const gente = [];
    for (let i = 0; i < 3; i++) {
      const pe = ((t - t0) * 0.3 + i / 3) % 1, xe = lerp(px + [-520, 420, -180][i], px + [-40, 30, 0][i], pe), ye = lerp(py + 170, py + 6, pe), se = lerp(0.48, 0.25, pe);
      gente.push([ye, OP(clamp((1 - pe) * 5) * clamp(pe * 8), costas({ x: xe, y: ye, s: se, c: POVO(i * 3 + 2), t: t + i, walk: t * 7 + i, noShadow: true }).tudo)]);
    }
    gente.sort((a, b) => a[0] - b[0]).forEach(([, g]) => (s += g));
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(px, py - 280, 520, 0.4 * bate, 'jzGlowW')}</g>`;
    const p = E.inOut(prog(t, t0, K[9]));
    return NJ(olhar(s, px, lerp(560, py - 250 * ps, p), lerp(1.0, 1.75, p)), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 53. "Já não haverá maldição nenhuma."
  // João em Patmos, como no começo do vídeo, escrevendo; a câmera desce do rosto para o rolo; a linha de "maldição
  // nenhuma" acende; em "nenhuma" ele para, ergue os olhos e sorri.
  function scEscreve(t) {
    const t0 = K[9], ergue = E.inOut(prog(t, T.nenhuma - 0.1, T.nenhuma + 0.5)), esc = (1 - ergue) * Math.sin(t * 7) * 8;
    let s = patmos(t, { solY: 520, solX: 1560 }) + tinta('#3A3060', 0.25) + lamparina(1270, 760, 0.85, t);
    const J = sentado({ x: 900, y: 800, s: 0.95, c: JOAO_V, t, k: 1, bob: resp(t) * 2,
      face: { look: ergue > 0.5 ? [0.35, -0.25] : [0.55, 0.75], lid: 0.25 * (1 - ergue), brow: [[0, 0], [0, 0]], blink: piscar(t, 3), curve: lerp(0, 0.4, ergue) },
      armR: { to: [170 + esc, -130 + esc * 0.3], hand: 'mitt', front: true, prop: (x, y) => pena(x + 6, y - 6, 0.5, -20) },
      armL: { to: [70, -120], hand: 'mitt', front: true } });
    s += J.tudo + rolo(1040, 690, 0.62, clamp(prog(t, t0, T.nenhuma + 0.4)), 6);
    const gl = E.out(prog(t, T.maldicao53 - 0.1, T.nenhuma + 0.3));
    s += `<g style="mix-blend-mode:screen">${brilho(1040, 690, 220 + 80 * gl, 0.3 + 0.4 * gl, 'jzGlow')}</g>`;
    const [cx, cy, z] = trilho(t, [[t0, 950, 520, 1.3], [T.maldicao53 - 0.2, 1010, 630, 1.6], [T.nenhuma + 0.1, 1010, 640, 1.65], [K[10], 970, 560, 1.4]]);
    return NJ(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 54-55. do capítulo 3 ao último
  // A Bíblia aberta em cima da mesa. Em 54, em Gênesis 3 (as páginas da esquerda finas): em "maldição" a luz cai e, em
  // "aparece", espinhos crescem por cima das páginas (Gn 3:17-18); em "terceiro capítulo" o 3 pulsa. Em 55, em "último",
  // as páginas correm até o fim (a pilha passa para a esquerda) e abre Apocalipse 22; em "não vai existir mais" os
  // espinhos secam, caem e somem, e a página acende.
  const PAG_E = 'M 960 190 C 800 160 600 160 460 175 L 460 765 C 600 750 800 750 960 785 Z';
  const PAG_D = 'M 960 190 C 1120 160 1320 160 1460 175 L 1460 765 C 1320 750 1120 750 960 785 Z';
  // um ramo de espinhos: base (bx, by), altura h, fase ph; g (0 a 1): quanto cresceu; seca (0 a 1): cor e queda
  function espinhos(bx, by, h, ph, g, seca, t) {
    const n = 24, pts = [];
    for (let i = 0; i <= Math.floor(n * g); i++) { const u = i / n; pts.push([bx + Math.sin(u * 5 + ph) * 46 * u + Math.sin(t * 1.3 + ph) * 3 * u, by - h * u]); }
    if (pts.length < 2) return '';
    const d = 'M ' + pts.map((q) => `${f1(q[0])} ${f1(q[1])}`).join(' L '), cor = mix('#4A3222', '#9A938A', clamp(seca * 2.5));
    let g_ = `<path d="${d}" fill="none" stroke="${OL}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${cor}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (let i = 2; i < pts.length - 1; i += 2) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], tx = x1 - x0, ty = y1 - y0, L = Math.hypot(tx, ty) || 1, ux = tx / L, uy = ty / L, sd = (i / 2) % 2 ? 1 : -1, len = 40 * (1 - (i / n) * 0.5);
      g_ += `<path d="M ${f1(x0 - ux * 10)} ${f1(y0 - uy * 10)} L ${f1(x0 - uy * sd * len + ux * 12)} ${f1(y0 + ux * sd * len + uy * 12)} L ${f1(x0 + ux * 10)} ${f1(y0 + uy * 10)} Z" fill="${cor}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
    }
    const cai = clamp((seca - 0.35) / 0.65);
    return cai > 0 ? OP(1 - Math.pow(cai, 1.4), `<g transform="translate(${f1(sd0(ph) * 60 * cai)} ${f1(520 * cai * cai)}) rotate(${f1(sd0(ph) * 14 * cai)} ${bx} ${by})">${g_}</g>`) : g_;
  }
  const sd0 = (ph) => (Math.sin(ph * 3.7) > 0 ? 1 : -1);
  const RAMOS = [[500, 300, 0.2], [690, 380, 1.4], [880, 260, 2.6], [1060, 340, 3.3], [1260, 400, 4.1], [1440, 290, 5.0]];
  // o livro: k (0 a 1) onde está aberto (a pilha da esquerda engrossa); vira (0 a 1): n páginas virando; o.livro, o.cap:
  // o nome e o número no alto da página da direita (o.txt: 0 a 1); o.cresce(i): quanto o ramo i cresceu; o.seca; o.bate:
  // o número pulsa; o.luz: a página acende
  function livro(t, o) {
    const k = o.k, tl = lerp(5, 40, k), tr = lerp(40, 5, k);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#3A2A22"/>` + brilho(960, 470, 900, 0.5 * (1 - 0.6 * (o.escuro || 0)), 'jzGlowW');
    s += `<rect x="420" y="150" width="1080" height="660" rx="18" fill="#4A2420" ${stk(7)}/>`;
    const pilha = (d, th, sx) => [3, 2, 1].map((j) => `<path d="${d}" transform="translate(${f1(sx * th * 0.3 * j / 3)} ${f1(th * 0.55 * j / 3)})" fill="${j % 2 ? '#E3D7BC' : '#EFE6D2'}" stroke="#B9AA88" stroke-width="3"/>`).join('');
    s += pilha(PAG_E, tl, -1) + pilha(PAG_D, tr, 1);
    s += `<path d="${PAG_E}" fill="#F6EEDC" ${stk(6)}/><path d="${PAG_D}" fill="#F6EEDC" ${stk(6)}/>`;
    s += `<path d="M 960 192 L 960 783" stroke="#C9B48E" stroke-width="34" opacity="0.45"/><line x1="960" y1="190" x2="960" y2="785" ${stk(4)}/>`;
    for (let i = 0; i < 13; i++) s += `<line x1="510" y1="${240 + i * 40}" x2="${[905, 880, 900, 860][i % 4]}" y2="${240 + i * 40}" stroke="#B9AA88" stroke-width="7" stroke-linecap="round" stroke-dasharray="${[60, 14, 90, 14, 40, 14][i % 3]} 14"/>`;
    const tx = o.txt ?? 1;
    s += OP(tx, `<text x="1210" y="250" text-anchor="middle" font-family="Geist" font-weight="800" font-size="28" letter-spacing="5" fill="#8A6A4A">${o.livro}</text>` +
      `<text x="1210" y="${f1(392)}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(120 * (1 + 0.16 * (o.bate || 0)))}" fill="#5A2E2A">${o.cap}</text>`);
    for (let i = 0; i < 8; i++) s += `<line x1="1010" y1="${450 + i * 40}" x2="${[1410, 1390, 1420, 1370][i % 4]}" y2="${450 + i * 40}" stroke="#B9AA88" stroke-width="7" stroke-linecap="round" stroke-dasharray="${[70, 14, 50, 14, 90, 14][i % 3]} 14" opacity="${r3(0.4 + 0.6 * tx)}"/>`;
    // as páginas virando, da direita para a esquerda
    const vira = o.vira || 0, n = o.n || 8;
    for (let i = 0; i < n; i++) {
      const a = PI * E.inOut(clamp((vira * (n + 2) - i) / 3));
      if (a <= 0.01 || a >= PI - 0.01) continue;
      const xe = 960 + 500 * Math.cos(a), lift = 60 * Math.sin(a);
      s += `<path d="M 960 190 L ${f1(xe)} ${f1(175 - lift)} L ${f1(xe)} ${f1(765 - lift * 0.6)} L 960 785 Z" fill="${a < PI / 2 ? '#FBF5E8' : '#EFE6D2'}" ${stk(5)}/>`;
    }
    const luz = o.luz || 0;
    if (luz > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1210, 470, 300 + 500 * luz, 0.75 * luz, 'jzGlowW')}</g>`;
    s += tinta('#2A2438', 0.4 * (o.escuro || 0));
    RAMOS.forEach(([bx, h, ph], i) => (s += espinhos(bx, 812, h, ph, o.cresce(i), o.seca || 0, t)));
    return s;
  }
  function scLivro3(t) {
    const t0 = K[10];
    const s = livro(t, {
      k: 0.03, vira: prog(t, t0, t0 + 0.55), n: 2, livro: 'GÊNESIS', cap: '3', bate: pulso(t, T.terceiro, 0.6),
      escuro: E.inOut(prog(t, T.maldicao54 - 0.1, T.maldicao54 + 0.5)), cresce: (i) => E.out(prog(t, T.aparece - 0.1 + i * 0.12, T.aparece + 1.1 + i * 0.12)),
    });
    const [cx, cy, z] = trilho(t, [[t0, 960, 490, 1.0], [T.aparece, 960, 500, 1.06], [T.terceiro - 0.1, 1150, 440, 1.32], [K[11], 1160, 450, 1.38]]);
    return NJ(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  function scLivro22(t) {
    const t0 = K[11], vira = prog(t, t0 + 0.05, T.joao55 - 0.1), fim_ = vira >= 1;
    const seca = E.inOut(prog(t, T.nao55 - 0.1, T.mais + 0.4)), luz = E.out(prog(t, T.existir, T.mais + 0.5));
    const s = livro(t, {
      k: lerp(0.03, 0.97, E.inOut(vira)), vira, n: 9, livro: fim_ ? 'APOCALIPSE' : 'GÊNESIS', cap: fim_ ? '22' : '3',
      txt: vira < 0.05 ? 1 : E.out(prog(t, T.joao55 - 0.1, T.joao55 + 0.3)),
      escuro: 1 - E.inOut(prog(t, T.nao55, T.mais + 0.3)), cresce: () => 1, seca, luz,
    });
    const [cx, cy, z] = trilho(t, [[t0, 1150, 450, 1.3], [T.joao55, 960, 490, 1.0], [T.nao55, 1000, 480, 1.05], [T1, 1130, 450, 1.3]]);
    return NJ(olhar(s, cx, cy, z) + clarao(0.25 * pulso(t, T.mais, 0.8), '#FFF8E8'), { vig: 1.2 });
  }

  const cenas = [
    { a: K[0], b: K[1], f: scCartao, ref: null, cut: true },
    { a: K[1], b: K[2], f: scRio, ref: [[seg(45), 'Apocalipse 22:1']], cut: true },
    { a: K[2], b: K[3], f: scRua, ref: [[seg(46), 'Apocalipse 21:21']], cut: true },
    { a: K[3], b: K[4], f: scArvores, ref: [[seg(47), 'Apocalipse 22:2']], cut: true },
    { a: K[4], b: K[5], f: scFrutos, ref: null, cut: true },
    { a: K[5], b: K[6], f: scVolta, ref: null },
    { a: K[6], b: K[7], f: scEden, ref: [[seg(50), 'Gênesis 3:24']], cut: true },
    { a: K[7], b: K[8], f: scDoisLados, ref: [[seg(51), 'Apocalipse 22:2']], cut: true },
    { a: K[8], b: K[9], f: scPorta, ref: [[seg(52), 'Apocalipse 21:25']], cut: true },
    { a: K[9], b: K[10], f: scEscreve, ref: [[seg(53), 'Apocalipse 22:3']], cut: true },
    { a: K[10], b: K[11], f: scLivro3, ref: [[seg(54), 'Gênesis 3:17']], cut: true },
    { a: K[11], b: K[12], f: scLivro22, ref: [[seg(55), 'Apocalipse 22:3']] },
  ];
  const som = [
    // 44. o cartão
    [K[0] - 0.1, 'whoosh2', 0.35], [K[0] + 0.3, 'marca', 0.55], [K[0] + 0.3, 'tambor', 0.4],
    // 45. o rio sai do trono
    [K[1], 'brisa', 0.2, K[2] - K[1]], [T.trono, 'sino_grave', 0.3], [T.sai - 0.1, 'agua', 0.4, K[3] - T.sai], [T.cristal, 'tinido_a', 0.4],
    // 46. a rua de ouro como vidro
    [K[2] - 0.05, 'whoosh2', 0.3], [T.ouro, 'tinido_a', 0.3], [T.transp - 0.05, 'vidro', 0.35],
    // 47. as árvores crescendo
    [T.lado47 - 0.2, 'folhas', 0.4], [T.vida47, 'passaros', 0.25, K[5] - T.vida47],
    // 48. os doze frutos, as folhas, os povos
    ...[0, 2, 4, 6, 8, 10].map((i) => [tFruto(i), 'toque', 0.2]), [T.folhas, 'folhas', 0.35], [T.cura - 0.2, 'passos_b', 0.25], [T.nacoes, 'passos_b', 0.22],
    // 49. de volta ao começo
    [TM - 0.6, 'riser', 0.35], [TM, 'projetor', 0.25, K[7] - TM],
    // 50. o Éden fechado
    [T.deus50, 'brisa', 0.3], [T.mandou, 'passos_terra', 0.3], [T.embora + 0.2, 'passos_terra', 0.25], [T.querubins - 0.05, 'sino_grave', 0.4],
    [T.espada - 0.05, 'espada', 0.45], [T.fogo, 'fogo', 0.35, K[7] - T.fogo],
    // 51. de volta à cor: os dois lados do rio
    [K[7], 'ceu_abre', 0.35], [K[7] + 0.1, 'agua', 0.3, K[8] - K[7]], [T.dois, 'toque', 0.35], [T.lados, 'toque', 0.35],
    // 52. as portas nunca fecham
    [K[8] + 0.1, 'passos_b', 0.22], [T.nunca, 'ceu_abre', 0.35],
    // 53. João escreve
    [K[9] + 0.1, 'escrita', 0.35, T.nenhuma - K[9]], [T.nenhuma, 'sino_grave', 0.3],
    // 54. Gênesis 3: os espinhos
    [K[10], 'pergaminho', 0.4], [T.maldicao54, 'tambor', 0.35], [T.aparece, 'folhas', 0.35],
    // 55. até o último capítulo: os espinhos caem
    [K[11] + 0.05, 'pergaminho', 0.45], [K[11] + 0.3, 'whoosh2', 0.3], [T.nao55, 'folhas', 0.35], [T.existir, 'ceu_abre', 0.45], [T.mais, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();
