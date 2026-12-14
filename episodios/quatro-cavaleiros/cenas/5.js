// Bloco 5: o 3º selo, o cavalo preto e a balança (parte 5 do roteiro), de LIMITES[4] a LIMITES[5].
// Ap 6:5-6; Mt 20:2. O cartão do 3º selo racha em "selo"; em "preto", o cavalo preto sai do escuro (contorno de luz);
// close na mão erguida com a balança; a voz como luz e trovão; a banca de feira de dia (um saquinho de trigo contra uma
// moeda; três de cevada contra uma moeda); a vinha ao amanhecer (o dono combina um denário e paga na mão do trabalhador);
// o sol cruza o céu sobre o trabalhador colhendo, e no fim a moeda vira um saquinho pequeno de trigo; os dois jarros
// (azeite e vinho) com a luz por cima e o cavaleiro parando ao fundo; o cavaleiro parado baixa a balança.
const BLOCO_5 = (() => {
  const K = 5, L = (j) => PARTS[K - 1] + j;           // frase j desta parte
  const T = {
    selo: pw(L(0), 'selo'), preto: pw(L(0), 'preto'),
    arma: pw(L(1), 'arma'), aparece2: pwn(L(1), 'aparece', 2), balanca: pw(L(1), 'balança'),
    voz: pw(L(2), 'voz'), feira: pw(L(2), 'feira'), trigo: pw(L(2), 'trigo'), den1: pw(L(2), 'denário'),
    tres: pw(L(2), 'três'), quilos: pw(L(2), 'quilos'), cevada: pw(L(2), 'cevada'), den2: pwn(L(2), 'denário', 2),
    tabela: pw(L(3), 'tabela'), preco: pw(L(3), 'preço'),
    dono: pw(L(4), 'dono'), vinha: pw(L(4), 'vinha'), combina: pw(L(4), 'combina'), pagar: pw(L(4), 'pagar'),
    den4: pw(L(4), 'denário'), trabalho: pw(L(4), 'trabalho'),
    inteiro: pw(L(5), 'inteiro'), servico: pw(L(5), 'serviço'), pra5: pw(L(5), 'pra'), comprar: pw(L(5), 'comprar'),
    quilo5: pw(L(5), 'quilo'), trigo5: pw(L(5), 'trigo'),
    ordem: pw(L(6), 'ordem'), nao: pw(L(6), 'não'), danifique: pw(L(6), 'danifique'), azeite: pw(L(6), 'azeite'), vinho: pw(L(6), 'vinho'),
    fome7: pw(L(7), 'fome'), recebe: pw(L(7), 'recebe'), ordem7: pw(L(7), 'ordem'),
  };
  const C = [LIMITES[K - 1], T.preto, T.aparece2, at(L(2)), T.feira, T.tres, at(L(3)), at(L(4)), T.pagar, at(L(5)), T.pra5,
    at(L(6)), T.nao, at(L(7)), LIMITES[K]];

  // ---------------------------------------------------------------- peças do bloco
  // a mão do cavaleiro (coordenadas do boneco) no mundo, com as mesmas contas do cavaleiro() do comum.js
  function maoMundo(o, bx) {
    const s = o.s || 1, run = o.galope != null, t = o.t || 0, rs = 0.54;
    const bob = run ? Math.sin(o.galope * 2) * 7 : Math.sin(t * 1.7) * 1.5, inc = (run ? 8 : 0) * PI / 180;
    const S = [84, -292]; let dx = bx[0] - S[0], dy = bx[1] - S[1]; const d = Math.hypot(dx, dy); if (d > 179) { dx *= 179 / d; dy *= 179 / d; }
    const px = S[0] + dx, py = S[1] + dy + 150;
    const rx = px * Math.cos(inc) - py * Math.sin(inc), ry = px * Math.sin(inc) + py * Math.cos(inc) - 150;
    return [o.x + s * (6 + rs * rx), o.y + s * (-286 + 150 * rs + bob + rs * ry)];
  }
  // o cavaleiro do cavalo preto; a balança é desenhada por cima, em ouro (não vira silhueta). o.bal: false = sem balança
  function preto(o) {
    const bx = o.braco || [130, -200];
    let g = cavaleiro({ ...o, cor: 'preto', item: null, braco: bx, sil: o.sil ?? 0.45, rim: 'pnRimF' });
    if (o.bal !== false) { const [hx, hy] = maoMundo(o, bx); g += OP(o.balOp ?? 1, balanca(hx, hy, (o.s || 1) * 0.54 * 0.9 * (o.bs || 1), o.t)); }
    return g;
  }
  // chão escuro do Apocalipse, horizonte em Y
  const chaoApoc = (Y, cor = '#17131E') => `<path d="M -700 ${Y} C 200 ${Y - 24} 1300 ${Y + 18} 2620 ${Y - 10} L 2620 1600 L -700 1600 Z" fill="${cor}" ${stk(5, '#07050A')}/>`;
  // saquinho amarrado, fundo em (x, y); tipo 'trigo' (espigas douradas) ou 'cevada' (pano mais escuro, espiga com barba)
  function saco(x, y, s, tipo = 'trigo') {
    const pano = tipo === 'trigo' ? '#EFE0B8' : '#D9C48E';
    let g = `<path d="M -40 0 C -52 -20 -50 -52 -30 -66 L -16 -74 L 16 -74 L 30 -66 C 50 -52 52 -20 40 0 Z" fill="${pano}" ${stk(5)}/>`;
    g += `<path d="M -18 -74 C -20 -84 -10 -90 0 -86 C 10 -90 20 -84 18 -74" fill="${pano}" ${stk(4.5)}/><path d="M -20 -72 L 20 -72" stroke="#8A5A2E" stroke-width="7" stroke-linecap="round"/>`;
    g += `<path d="M -22 -40 q 8 -6 16 0" fill="none" stroke="${shade(pano, 0.8)}" stroke-width="4" stroke-linecap="round"/>`;
    // as espigas saindo da boca do saco
    for (const [a, l] of [[-18, 46], [4, 54], [22, 44]]) {
      const rad = (a - 90) * PI / 180, ex = Math.cos(rad) * l, ey = -84 + Math.sin(rad) * l;
      g += `<line x1="0" y1="-84" x2="${f1(ex)}" y2="${f1(ey)}" stroke="#A8782E" stroke-width="3.5"/>`;
      for (let k = 0; k < 4; k++) { const u = 0.55 + k * 0.13, gx = Math.cos(rad) * l * u, gy = -84 + Math.sin(rad) * l * u; g += `<ellipse cx="${f1(gx)}" cy="${f1(gy)}" rx="4.5" ry="7.5" fill="${tipo === 'trigo' ? '#E8B840' : '#C9A85A'}" ${stk(2)} transform="rotate(${a} ${f1(gx)} ${f1(gy)})"/>`; }
      if (tipo === 'cevada') g += `<line x1="${f1(ex)}" y1="${f1(ey)}" x2="${f1(ex * 1.5)}" y2="${f1(-84 + (ey + 84) * 1.5)}" stroke="#C9A85A" stroke-width="2.5"/>`;
    }
    return G(x, y, s, g);
  }
  // o denário: moeda de prata, centro em (x, y), raio r
  const moeda = (x, y, r = 22, rot = 0) => G(x, y, 1, `<ellipse cx="0" cy="0" rx="${r}" ry="${r}" fill="#D9DCE4" ${stk(Math.max(2.5, r * 0.18))}/><circle cx="0" cy="0" r="${f1(r * 0.66)}" fill="none" stroke="#9EA4B2" stroke-width="${f1(r * 0.1)}"/><path d="M ${f1(-r * 0.2)} ${f1(-r * 0.32)} C ${f1(r * 0.2)} ${f1(-r * 0.36)} ${f1(r * 0.28)} ${f1(r * 0.1)} ${f1(-r * 0.05)} ${f1(r * 0.34)}" fill="none" stroke="#8A90A0" stroke-width="${f1(r * 0.12)}" stroke-linecap="round"/><ellipse cx="${f1(-r * 0.35)}" cy="${f1(-r * 0.4)}" rx="${f1(r * 0.2)}" ry="${f1(r * 0.1)}" fill="#FFFFFF" opacity="0.7" transform="rotate(-35 ${f1(-r * 0.35)} ${f1(-r * 0.4)})"/>`, rot);
  // queda até o prato: deslocamento em y (de -h até 0) e opacidade, chegando em tc
  const cai = (t, tc, h = 360, d = 0.32) => { const p = prog(t, tc - d, tc); return [-h * (1 - p * p), t < tc - d ? 0 : 1]; };
  // balança grande da feira, pendurada em (x, y) (o gancho); itens: (lado, t) => svg no prato (prato em (0, 0)).
  // ang: inclinação do braço (graus, positivo = o prato esquerdo desce)
  function balFeira(x, y, s, t, ang, itemE, itemD) {
    const a = ang * PI / 180, Lb = 240, hP = 200;
    let g = `<line x1="0" y1="-40" x2="0" y2="30" stroke="${OL}" stroke-width="8"/><circle cx="0" cy="-44" r="10" fill="none" ${stk(6)}/>`;
    g += `<path d="M -16 30 L 16 30 L 0 70 Z" fill="#C9A45A" ${stk(5)}/>`;
    const ex = Math.cos(a) * Lb, ey = Math.sin(a) * Lb;
    g += `<line x1="${f1(-ex)}" y1="${f1(30 + ey)}" x2="${f1(ex)}" y2="${f1(30 - ey)}" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><line x1="${f1(-ex)}" y1="${f1(30 + ey)}" x2="${f1(ex)}" y2="${f1(30 - ey)}" stroke="#C9A45A" stroke-width="8" stroke-linecap="round"/>`;
    for (const sd of [-1, 1]) {
      const px = sd * ex, py = 30 - sd * ey, sw = Math.sin(t * 1.6 + sd) * 2;
      g += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(sw)})"><path d="M 0 0 L -66 ${hP} M 0 0 L 66 ${hP}" stroke="${OL}" stroke-width="4"/>`;
      g += `<g transform="translate(0 ${hP})">${(sd < 0 ? itemE : itemD) || ''}<path d="M -86 0 L 86 0 C 76 34 -76 34 -86 0 Z" fill="#D9B45A" ${stk(6)}/></g></g>`;
    }
    return G(x, y, s, g);
  }
  // a banca de feira de dia: toldo listrado em duas estacas, mesa de madeira, dois sacos abertos de grão
  function banca(t) {
    let s = ceu('dia', t, { solX: 1640, solY: 150 });
    s += montanhas(t, { y: 600, hora: 'dia', alto: 0.45, seed: 55 });
    s += `<path d="M -700 600 C 300 586 1300 610 2620 596 L 2620 1600 L -700 1600 Z" fill="#DCC08E" ${stk(5)}/>`;
    // muro de casas ao fundo
    s += [[-300, 380], [260, 420], [1560, 400], [2060, 370]].map(([x, h], i) => `<rect x="${x}" y="${600 - h * 0.6}" width="${420 + i * 20}" height="${h * 0.6}" fill="${['#E8D2AC', '#DDC49A', '#E4CDA4', '#D8BE92'][i]}" ${stk(5)}/><rect x="${x + 150}" y="${600 - h * 0.6 + 50}" width="60" height="70" rx="6" fill="#8A6A4A" ${stk(4)}/>`).join('');
    // estacas e toldo
    for (const x of [400, 1520]) s += `<rect x="${x - 14}" y="230" width="28" height="600" fill="#8A5A33" ${stk(5)}/>`;
    let tol = `<path d="M 360 240 L 1560 240 L 1560 330 ` + Array.from({ length: 12 }, (_, i) => { const x0 = 1560 - i * 100; return `Q ${x0 - 50} ${f1(372 + Math.sin(t * 2 + i) * 3)} ${x0 - 100} 330`; }).join(' ') + ` Z" fill="#F2E4C4" ${stk(6)}/>`;
    for (let i = 0; i < 6; i++) tol += `<path d="M ${380 + i * 200} 242 L ${480 + i * 200} 242 L ${480 + i * 200} 330 L ${380 + i * 200} 330 Z" fill="#C9583A" opacity="0.92"/>`;
    s += tol + `<path d="M 360 240 L 1560 240" stroke="${OL}" stroke-width="7"/>`;
    // mesa
    s += `<rect x="330" y="690" width="1260" height="42" rx="6" fill="#A8743E" ${stk(6)}/><rect x="350" y="732" width="1220" height="110" fill="#8A5A33" ${stk(6)}/>` + [520, 900, 1280].map((x) => `<line x1="${x}" y1="740" x2="${x}" y2="836" stroke="#6A4224" stroke-width="5"/>`).join('');
    // sacos abertos com grão
    for (const [x, c] of [[520, '#E8B840'], [1400, '#C9A85A']]) s += `<path d="M ${x - 90} 692 C ${x - 100} 640 ${x - 80} 600 ${x - 70} 590 L ${x + 70} 590 C ${x + 80} 600 ${x + 100} 640 ${x + 90} 692 Z" fill="#E6D4A6" ${stk(5)}/><ellipse cx="${x}" cy="592" rx="72" ry="16" fill="${c}" ${stk(4)}/><path d="M ${x - 70} 590 q -16 -6 -10 -18 M ${x + 70} 590 q 16 -6 10 -18" fill="none" ${stk(5)}/>`;
    return s;
  }
  // fileira de parreiras (estacas, arame, folhas e cachos), na altura Y, escala k
  function parreiras(t, Y, k, seed, cachos = 1) {
    const r = rng(seed);
    let s = `<path d="M -700 ${f1(Y - 150 * k)} L 2620 ${f1(Y - 150 * k)}" stroke="#5A3A22" stroke-width="${f1(4 * k)}"/>`;
    for (let x = -640; x < 2600; x += 220 * k) s += `<rect x="${f1(x - 6 * k)}" y="${f1(Y - 190 * k)}" width="${f1(12 * k)}" height="${f1(190 * k)}" fill="#6A4426" ${stk(3 * k)}/>`;
    let fol = '';
    for (let x = -660; x < 2620; x += 70 * k) {
      const yy = Y - 150 * k + (r() - 0.5) * 50 * k, rr = (34 + r() * 20) * k, sw = Math.sin(t * 1.3 + x * 0.01) * 3 * k;
      fol += `<circle cx="${f1(x + sw)}" cy="${f1(yy)}" r="${f1(rr + 5 * k)}" fill="${OL}"/>`;
      s += `<circle cx="${f1(x + sw)}" cy="${f1(yy)}" r="${f1(rr)}" fill="${r() < 0.5 ? '#5E8A3E' : '#6E9A4A'}"/>`;
      if (cachos && r() < 0.4) s += [[0, 0], [-8, 10], [8, 10], [0, 20], [-5, 30], [5, 30], [0, 40]].map(([dx, dy]) => `<circle cx="${f1(x + sw + dx * k)}" cy="${f1(yy + rr * 0.5 + dy * k)}" r="${f1(8 * k)}" fill="#5A2E5E" ${stk(2.5 * k)}/>`).join('');
    }
    return fol + s;
  }
  const DONO = { skin: '#C08A5C', hair: '#4A3A30', hairType: 'cloth', cloth: '#F2EAD8', band: '#C9A45A', beard: true, beardLen: 18, robe: '#5A3A6E', cloak: '#8A2E3A', sash: '#C9A45A', trim: '#E4B750', shoe: '#3A2A1E' };
  const TRAB = { ...POVO(1), bare: true };
  // céu da vinha: k de 0 (amanhecer) a 1 (fim da tarde), passando pelo meio-dia; o sol cruza em arco
  function ceuDiaInteiro(t, k) {
    const id = 'qcDi' + (UID++), top = mix3(['#3A4A7A', '#7FB4EA', '#5C6CA8'], k), mid = mix3(['#C98A7A', '#BCDDF6', '#C98C8C'], k), bot = mix3(['#F6D3A0', '#F4EEDC', '#FFD08A'], k);
    const sx = lerp(-100, 2020, k), sy = 620 - Math.sin(k * PI) * 560;
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="0.55" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="330" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="62" fill="#FFF4D2"/>`;
  }
  const chaoVinha = (Y, cor = '#9A8A4E') => `<path d="M -700 ${Y} C 200 ${Y - 16} 1300 ${Y + 14} 2620 ${Y - 6} L 2620 1600 L -700 1600 Z" fill="${cor}" ${stk(5)}/>`;
  // jarro de barro (ânfora), fundo em (x, y); o.liq: cor do líquido no gargalo; o.lado: o enfeite (oliveira ou uva)
  function jarro(x, y, s, cor, liq, enfeite) {
    let g = `<path d="M -70 -40 C -110 -100 -110 -200 -60 -250 L -40 -290 L 40 -290 L 60 -250 C 110 -200 110 -100 70 -40 C 50 -10 -50 -10 -70 -40 Z" fill="${cor}" ${stk(7)}/>`;
    g += `<path d="M -50 -300 L 50 -300 L 46 -286 L -46 -286 Z" fill="${shade(cor, 0.85)}" ${stk(6)}/><ellipse cx="0" cy="-300" rx="50" ry="12" fill="${liq}" ${stk(5)}/>`;
    g += `<path d="M -46 -270 C -100 -280 -110 -220 -82 -196" fill="none" ${stk(14)}/><path d="M -46 -270 C -100 -280 -110 -220 -82 -196" fill="none" stroke="${cor}" stroke-width="6"/>`;
    g += `<path d="M 46 -270 C 100 -280 110 -220 82 -196" fill="none" ${stk(14)}/><path d="M 46 -270 C 100 -280 110 -220 82 -196" fill="none" stroke="${cor}" stroke-width="6"/>`;
    g += `<path d="M -84 -150 C -40 -130 40 -130 84 -150" fill="none" stroke="${shade(cor, 0.75)}" stroke-width="7"/><ellipse cx="-44" cy="-190" rx="14" ry="40" fill="#FFFFFF" opacity="0.2"/>`;
    g += `<path d="M 30 -298 C 36 -280 34 -262 40 -250" fill="none" stroke="${liq}" stroke-width="9" stroke-linecap="round"/>`;
    g += `<ellipse cx="0" cy="-12" rx="90" ry="14" fill="#000" opacity="0.25"/>`;
    return G(x, y, s, g + (enfeite || ''));
  }
  const ramoOliveira = `<path d="M 80 -20 C 110 -60 130 -110 150 -150" fill="none" stroke="#5A4A2E" stroke-width="7" stroke-linecap="round"/>` + [[100, -50, -30], [118, -86, 30], [130, -110, -40], [144, -138, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="26" fill="#7E9A5A" ${stk(3.5)} transform="rotate(${r} ${x} ${y})"/>`).join('') + [[112, -66], [136, -122]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="11" fill="#2E3A22" ${stk(3)}/>`).join('');
  const cacho = `<path d="M 110 -60 C 108 -80 112 -96 124 -104" fill="none" stroke="#5A4A2E" stroke-width="6" stroke-linecap="round"/>` + [[100, -40], [120, -40], [110, -22], [90, -22], [130, -22], [100, -4], [120, -4], [110, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y - 20}" r="13" fill="#5A2E5E" ${stk(3.5)}/>`).join('') + `<path d="M 124 -104 C 140 -116 156 -110 160 -96 C 146 -92 134 -96 124 -104 Z" fill="#6E9A4A" ${stk(3.5)}/>`;

  // ---------------------------------------------------------------- 0. o 3º selo (o selo racha em "selo")
  const scSelo = (t) => seloCartao(t, T.selo - 0.3, 3, 'O CAVALO PRETO');

  // ---------------------------------------------------------------- 1. o cavalo preto sai do escuro
  // "preto. Esse cavaleiro não carrega arma." O cavalo anda devagar para a direita, saindo do escuro: a luz atrás dele
  // acende e o contorno de luz desenha a silhueta. A câmera recua um pouco enquanto ele aparece.
  function scCavalo(t) {
    const t0 = C[1], k = E.out(prog(t, t0, t0 + 1.4)), x = lerp(640, 900, E.inOut(prog(t, t0, C[2] + 0.3)));
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.6, seed: 51, luz: [1060, 430, 820, 0.18 + 0.32 * k] });
    s += chaoApoc(800);
    s += preto({ x, y: 800, s: 1.0, t, galope: (t - t0) * 3.2, bal: false, braco: [130, -210] });
    s += escurece(0.92 * (1 - k));
    const z = lerp(1.32, 1.1, E.out(prog(t, t0, C[2]))) + empurra(t, t0, 0.04), cx = x + 60;
    return QC(olhar(s, cx, lerp(500, 470, k), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 2. close: a mão erguida com a balança
  // "Carrega uma balança." A mão sobe com a balança de ouro na frente do capuz; os pratos balançam; a câmera aproxima.
  function scMao(t) {
    const t0 = C[2], sb = E.out(prog(t, t0, T.balanca + 0.1));
    const bx = kf2(t, [[t0, [130, -210]], [t0 + 0.25, [190, -300]], [T.balanca + 0.1, [205, -390], EZ.over]]);
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.5, seed: 52, luz: [1080, 380, 700, 0.45] });
    s += chaoApoc(980);
    s += preto({ x: 880, y: 980, s: 1.25, t, braco: bx, bs: 1.5 });
    const [hx, hy] = maoMundo({ x: 880, y: 980, s: 1.25, t }, bx);
    const z = lerp(1.45, 1.95, E.inOut(prog(t, t0, C[3]))) + empurra(t, T.balanca, 0.05);
    return QC(olhar(s, lerp(930, hx - 10, sb), lerp(470, hy + 60, sb), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 3. a voz do meio dos seres viventes
  // Os seres viventes não são desenhados: a voz é luz e trovão. O cavaleiro pequeno no campo escuro; a câmera sobe
  // até a luz do trono, que pulsa em "voz" com um tremor.
  function scVoz(t) {
    const t0 = C[3], up = E.inOut(prog(t, t0, T.voz)), pv = pulso(t, T.voz - 0.05, 0.9);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.8, seed: 53 });
    s += tronoLuz(960, 80, 0.36, t, { arco: 0.7, mar: 0, luz: 0.75 + 0.25 * pv });
    if (pv > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="80" r="${f1(380 + 360 * pv)}" fill="url(#qcTrono)" opacity="${r3(0.6 * pv)}"/></g>`;
    s += chaoApoc(820);
    s += preto({ x: 900, y: 820, s: 0.62, t, braco: [150, -300], bs: 1.2, olhar: [0.2, -0.8] });
    const [sx, sy] = tremor(t, T.voz, 12, 0.6);
    const z = lerp(1.15, 1.0, up) + 0.04 * prog(t, T.voz, C[4]);
    return QC(olhar(s, 960, lerp(600, 300, up), z, sx, sy) + clarao(0.25 * pv, '#FFF1D0'), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4. a feira: um quilo de trigo por um denário
  // A banca de dia; a câmera empurra até a balança: o saquinho de trigo cai no prato da esquerda (o braço pende), a
  // moeda cai no da direita em "denário" e a balança volta ao nível.
  function anguloFeira(t, tE, tD, nE = 1) {
    const e = tE == null ? 0 : E.out(prog(t, tE, tE + 0.35)), d = tD == null ? 0 : E.out(prog(t, tD, tD + 0.45));
    const bal = tD == null ? 0 : Math.sin(prog(t, tD, tD + 1.2) * PI * 3) * 4 * (1 - prog(t, tD, tD + 1.2));
    return 11 * e * Math.min(1, nE) * (1 - d) + bal;
  }
  function scTrigo(t) {
    const t0 = C[4], tE = T.trigo + 0.05, tD = T.den1 + 0.05;
    const [ye, oe] = cai(t, tE), [yd, od] = cai(t, tD);
    const itE = OP(oe, saco(0, ye, 0.95, 'trigo')), itD = OP(od, moeda(0, yd - 22, 26));
    let s = banca(t) + balFeira(960, 330, 1.0, t, anguloFeira(t, tE, tD), itE, itD);
    const k = E.inOut(prog(t, t0, T.trigo + 0.1));
    const z = lerp(1.0, 1.55, k) + empurra(t, tD, 0.04), cx = lerp(960, 960, k), cy = lerp(530, 470, k);
    return QC(olhar(s, cx, cy, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 5. três quilos de cevada por um denário
  // Mais perto, a balança vazia: caem três saquinhos de cevada, um por palavra; a moeda cai em "denário". A câmera vai
  // do prato da esquerda para o da direita.
  function scCevada(t) {
    const t0 = C[5], tsC = [T.tres + 0.12, T.quilos + 0.05, T.cevada + 0.05], tD = T.den2 + 0.05;
    let itE = '';
    tsC.forEach((tc, i) => { const [yy, op] = cai(t, tc, 320, 0.28); itE += OP(op, saco([-40, 40, 0][i], yy - (i === 2 ? 60 : 0), 0.82, 'cevada')); });
    const nE = tsC.reduce((n, tc) => n + E.out(prog(t, tc, tc + 0.3)), 0) / 3;
    const [yd, od] = cai(t, tD), itD = OP(od, moeda(0, yd - 22, 26));
    const ang = 13 * nE * (1 - E.out(prog(t, tD, tD + 0.45))) + (Math.sin(prog(t, tD, tD + 1.2) * PI * 3) * 4 * (1 - prog(t, tD, tD + 1.2)));
    let s = banca(t) + balFeira(960, 330, 1.0, t, ang, itE, itD);
    const cx = kf(t, [[t0, 760], [T.cevada + 0.2, 760], [tD, 1150]]), z = 1.75 + 0.06 * prog(t, t0, C[6]) + empurra(t, t0, 0.05) + empurra(t, tD, 0.03);
    return QC(olhar(s, cx, 560, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 6. "Parece só uma tabela de preço."
  // A câmera recua devagar e mostra a banca inteira, comum, com a balança parada no nível.
  function scTabela(t) {
    const t0 = C[6];
    let itE = [-40, 40, 0].map((dx, i) => saco(dx, i === 2 ? -60 : 0, 0.82, 'cevada')).join(''), itD = moeda(0, -22, 26);
    let s = banca(t) + balFeira(960, 330, 1.0, t, 0, itE, itD);
    s += figP(1720, 660, 0.55, POVO(4), t, { olhar: -0.6 }) + figP(160, 650, 0.5, MULHER(1), t, { olhar: 0.5, flip: true });
    const z = lerp(1.5, 0.98, E.out(prog(t, t0, C[7] + 0.2)));
    return QC(olhar(s, 960, lerp(520, 540, prog(t, t0, C[7])), z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 7. a vinha ao amanhecer: o dono combina
  // "Mas numa parábola de Jesus, o dono da vinha combina..." O dono (roupa melhor, manto) e o trabalhador entre as
  // parreiras; em "vinha" o dono mostra a vinha com o braço; em "combina" os dois estendem a mão.
  function scVinha(t) {
    const t0 = C[7], mostra = Math.sin(PI * prog(t, T.vinha - 0.25, T.combina - 0.05)), comb = E.inOut(prog(t, T.combina - 0.1, T.combina + 0.35));
    let s = ceu('aurora', t, { solX: 380, solY: 520 });
    s += montanhas(t, { y: 560, hora: 'aurora', alto: 0.5, seed: 72 });
    s += chaoVinha(560, '#8A8A52');
    s += parreiras(t, 600, 0.55, 3) + parreiras(t, 690, 0.75, 4);
    s += chaoVinha(760, '#9A8A4E');
    const mE = kf2(t, [[t0, [-108, -128]], [T.vinha - 0.25, [-150, -200]], [T.vinha + 0.2, [-250, -330], EZ.over], [T.combina - 0.05, [-150, -200]], [T.combina + 0.3, [-108, -128]]]);
    const mDd = [lerp(108, 220, comb), lerp(-128, -230, comb)];
    const D = fig({ x: 780, y: 830, s: 0.86, c: DONO, t, bob: resp(t) * 2, cloakWind: 0.2, face: { look: [0.6 - 0.9 * mostra, 0.05], blink: piscar(t, 2), curve: 0.25 }, armL: { to: mE }, armR: { to: mDd } });
    const W_ = fig({ x: 1180, y: 830, s: 0.84, c: TRAB, t, bob: resp(t, 1) * 2, face: { look: [-0.7, 0.05], blink: piscar(t, 5), curve: 0.2 + 0.2 * comb }, armL: { to: [lerp(-108, -220, comb), lerp(-128, -230, comb)] }, armR: { to: [108, -128] } });
    s += D.tudo + W_.tudo;
    s += passaros(t, 3, 160, 7, '#3A2F3A');
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[8]))) + empurra(t, t0, 0.04);
    return QC(olhar(s, lerp(900, 980, prog(t, t0, C[8])), 520, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 8. close: um denário pelo dia de trabalho
  // As duas mãos: o dono põe a moeda na mão aberta do trabalhador em "denário"; ele fecha a mão e a leva ao peito.
  function scMoeda(t) {
    const t0 = C[8], tD = T.den4;
    let s = ceu('aurora', t, { solX: 380, solY: 520 }) + montanhas(t, { y: 560, hora: 'aurora', alto: 0.5, seed: 72 }) + chaoVinha(560, '#8A8A52') + parreiras(t, 690, 0.75, 4) + chaoVinha(760, '#9A8A4E');
    const xD = 780, xW = 1180, sc = 0.86;
    const mD = kf2(t, [[t0, [150, -200]], [tD - 0.25, [222, -236]], [tD + 0.35, [222, -236]], [tD + 0.8, [120, -150]]]);
    const mW = kf2(t, [[t0, [-160, -170]], [tD - 0.3, [-216, -226]], [tD + 0.35, [-216, -226]], [tD + 0.9, [-150, -262]]]);
    const D = fig({ x: xD, y: 830, s: sc, c: DONO, t, cloakWind: 0.2, face: { look: [0.6, 0.25], blink: piscar(t, 2), curve: 0.25 }, armR: { to: mD, hand: 'fist' }, armL: { to: [-108, -128] } });
    const W_ = fig({ x: xW, y: 830, s: sc, c: TRAB, t, face: { look: [-0.5 + 0.2 * prog(t, tD + 0.4, tD + 0.9), 0.35], blink: piscar(t, 5), curve: 0.15 + 0.3 * prog(t, tD, tD + 0.5) }, armL: { to: mW, hand: t < tD + 0.3 ? 'open' : 'fist', front: true }, armR: { to: [108, -128] } });
    s += D.tudo + W_.tudo;
    const pD = [xD + sc * mD[0], 830 + sc * mD[1]], pW = [xW + sc * mW[0], 830 + sc * mW[1]], k = E.inOut(prog(t, tD - 0.1, tD + 0.25));
    const cx_ = lerp(pD[0], pW[0], k), cy_ = lerp(pD[1] - 6, pW[1] - 12, k) - Math.sin(PI * k) * 26;
    if (t < tD + 0.5) s += moeda(cx_, cy_, 23) + brilho(cx_, cy_, 50, 0.4 * pulso(t, tD + 0.2, 0.5), 'jzGlowW');
    const z = lerp(1.6, 1.85, E.inOut(prog(t, t0, C[9]))) + empurra(t, tD + 0.2, 0.06);
    return QC(olhar(s, lerp(980, 1000, k), 560, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 9. um dia inteiro de serviço (o sol cruza o céu)
  // O trabalhador colhe uva o dia inteiro: o sol atravessa o céu rápido, a luz vai do amanhecer ao fim da tarde, a
  // sombra gira e o cesto enche. A câmera aproxima devagar.
  function scDia(t) {
    const t0 = C[9], k = E.inOut(prog(t, t0 + 0.2, C[10] + 0.1)), cyc = (t - t0) * 7;
    let s = ceuDiaInteiro(t, k) + montanhas(t, { y: 560, hora: 'dia', alto: 0.5, seed: 72 }) + chaoVinha(560, '#8A8A52');
    s += parreiras(t, 800, 1.05, 6);
    s += tinta(mix3(['#7A5A8A', '#FFFFFF', '#C9784A'], k), 0.18 * (1 - Math.sin(k * PI)));
    const sx = -lerp(-1, 1, k) * 160;
    s += `<ellipse cx="${f1(900 + sx)}" cy="840" rx="${f1(120 + Math.abs(sx) * 0.6)}" ry="16" fill="#3A2A1A" opacity="0.3"/>`;
    const sobe = 0.5 + 0.5 * Math.sin(cyc);
    const W_ = fig({ x: 900, y: 836, s: 0.86, c: TRAB, t, noShadow: true, bob: -4 * sobe, face: { look: [0.3 + 0.4 * sobe, -0.2], blink: piscar(t, 5), curve: 0, brow: [[0.1, 0.1], [0.1, 0.1]] }, armR: { to: [lerp(150, 215, sobe), lerp(-110, -250, sobe)], hand: 'fist' }, armL: { to: [lerp(-190, -150, sobe), lerp(-250, -200, sobe)], hand: 'fist' } });
    s += W_.tudo;
    // o cesto enchendo
    const ench = prog(t, t0, C[10]);
    s += `<path d="M 1060 760 L 1260 760 L 1236 840 L 1084 840 Z" fill="#B88A4A" ${stk(6)}/>` + Array.from({ length: Math.round(2 + ench * 9) }, (_, i) => `<circle cx="${1090 + (i % 5) * 34}" cy="${f1(756 - Math.floor(i / 5) * 18 - (i % 2) * 6)}" r="17" fill="#5A2E5E" ${stk(3)}/>`).join('') + `<path d="M 1060 760 L 1260 760" ${stk(8)}/>`;
    const z = lerp(1.02, 1.2, prog(t, t0, C[10])) + empurra(t, t0, 0.04);
    return QC(olhar(s, 980, 500, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 10. pra comprar um quilo de trigo
  // Fim da tarde: o trabalhador olha a moeda na mão; em "quilo" ela vira um saquinho pequeno de trigo. A câmera aproxima.
  function scSaquinho(t) {
    const t0 = C[10], tv = T.quilo5, v = E.out(prog(t, tv - 0.05, tv + 0.3)), mao = [120, -250];
    let s = ceuDiaInteiro(t, 1) + montanhas(t, { y: 560, hora: 'tarde', alto: 0.5, seed: 72 }) + chaoVinha(560, '#8A7A52') + parreiras(t, 760, 0.95, 6) + tinta('#C9784A', 0.22);
    const prop = (x, y) => (v < 0.5 ? moeda(x, y - 4, 22) : saco(x, y + 100, 0.85 * (0.6 + 0.4 * EZ.over(clamp((v - 0.5) * 2))), 'trigo'));
    const W_ = fig({ x: 900, y: 836, s: 0.86, c: TRAB, t, bob: resp(t) * 2, face: { look: [0.35, -0.2], blink: piscar(t, 5), curve: lerp(0.1, -0.25, v), brow: [[0.2 * v, 0.1], [0.2 * v, 0.1]] }, armR: { to: kf2(t, [[t0, [110, -170]], [T.comprar, mao, EZ.over]]), hand: 'fist', front: true, prop }, armL: { to: [-108, -128] } });
    s += W_.tudo;
    const hx = 900 + 0.86 * mao[0], hy = 836 + 0.86 * mao[1];
    s += `<g style="mix-blend-mode:screen">${brilho(hx, hy + 40, 120, 0.5 * pulso(t, tv, 0.6), 'jzGlowW')}</g>`;
    const z = lerp(1.25, 1.85, E.inOut(prog(t, t0, C[11]))) + empurra(t, tv, 0.06);
    return QC(olhar(s, lerp(930, hx, prog(t, t0, tv)), lerp(520, hy + 10, prog(t, t0, tv)), z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 11. "E a voz termina com uma ordem:"
  // O cavaleiro preto galopa pelo campo escuro com a balança; em "ordem" a luz do alto pisca e o trovão rola.
  function scGalope(t) {
    const t0 = C[11], x = lerp(380, 1320, prog(t, t0, C[12] + 0.3)), lz = pulso(t, T.ordem, 0.8);
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.6, seed: 54, luz: [960, -200, 900, 0.3 + 0.5 * lz] });
    s += chaoApoc(780);
    s += preto({ x, y: 780, s: 0.9, t, galope: (t - t0) * 9, braco: [170, -300] });
    s += `<g opacity="0.4">${[0, 1, 2].map((i) => `<ellipse cx="${f1(x - 220 - i * 90)}" cy="${770 - i * 8}" rx="${60 + i * 30}" ry="${18 + i * 6}" fill="#3A3040" opacity="${r3(0.6 - i * 0.15)}"/>`).join('')}</g>`;
    const [sx, sy] = tremor(t, T.ordem, 10, 0.5);
    const z = 1.12 - 0.08 * prog(t, t0, C[12]) + empurra(t, t0, 0.05);
    return QC(olhar(s, x + 120, 500, z, sx, sy) + clarao(0.2 * lz, '#FFF1D0'), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 12. "Não danifique o azeite e o vinho!"
  // Os dois jarros em primeiro plano; ao fundo, o cavaleiro preto vem e para em "Não" (o cavalo empina); em "danifique"
  // uma luz quente cobre os jarros. A câmera vai do azeite ao vinho conforme a voz fala.
  function scJarros(t) {
    const t0 = C[12], para = E.out(prog(t, t0 - 0.2, t0 + 0.5)), rx = lerp(1160, 1500, para), emp = 14 * Math.sin(PI * prog(t, t0 + 0.1, t0 + 0.9));
    const lz = E.out(prog(t, T.danifique - 0.05, T.danifique + 0.45));
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.6, seed: 55, luz: [1500, 380, 600, 0.3] });
    s += chaoApoc(640, '#1E1826');
    s += preto({ x: rx, y: 650, s: 0.42, t, galope: para < 0.98 ? (t - t0) * 9 * (1 - para) : null, empina: emp, braco: [170, -300] });
    s += chaoApoc(760, '#2A2230');
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="640" rx="${f1(420 + 30 * Math.sin(t * 2))}" ry="${f1(300 * lz)}" fill="url(#qcTrono)" opacity="${r3(0.55 * lz)}"/></g>`;
    s += jarro(760, 800, 0.95, '#C98A4A', '#C9B84A', ramoOliveira) + jarro(1160, 800, 0.95, '#A8603A', '#6A1E3A', cacho);
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen">${raiosLuz(t, 960, 120, 0.9 * lz, 0.5, 7, 760)}<ellipse cx="960" cy="560" rx="460" ry="${f1(260 * lz)}" fill="url(#qcTrono)" opacity="${r3(0.35 * lz)}"/></g>`;
    const cx = kf(t, [[t0, 960], [T.azeite - 0.1, 820], [T.vinho - 0.1, 1100, EZ.snap]]);
    const z = kf(t, [[t0, 1.0], [T.azeite - 0.1, 1.25], [C[13], 1.32]]) + empurra(t, T.danifique, 0.04);
    return QC(olhar(s, cx, 580, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 13. "Até a fome recebe ordem."
  // O cavaleiro preto parado; a balança, erguida, desce devagar ao lado do corpo; a câmera recua.
  function scFome(t) {
    const t0 = C[13], bx = kf2(t, [[t0, [205, -390]], [T.fome7, [205, -390]], [T.ordem7 + 0.2, [190, -300]], [T.ordem7 + 0.8, [130, -200]]]);
    let s = ceuApoc(t, { cor: '#3A3050', estrelas: 0.7, seed: 56, luz: [960, 420, 760, 0.4] });
    s += chaoApoc(800);
    s += preto({ x: 900, y: 800, s: 1.05, t, braco: bx, bs: 1.3 });
    const z = lerp(1.5, 1.1, E.inOut(prog(t, t0, C[14]))), cy = lerp(420, 480, prog(t, t0, C[14]));
    return QC(olhar(s, 960, cy, z), { vig: 1.35 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:5']], cut: true },
    { a: C[1], b: C[2], f: scCavalo, ref: null, cut: true },
    { a: C[2], b: C[3], f: scMao, ref: null, cut: true },
    { a: C[3], b: C[4], f: scVoz, ref: [[seg(L(2)), 'Apocalipse 6:6']], cut: true },
    { a: C[4], b: C[5], f: scTrigo, ref: null, cut: true },
    { a: C[5], b: C[6], f: scCevada, ref: null, cut: true },
    { a: C[6], b: C[7], f: scTabela, ref: null, cut: true },
    { a: C[7], b: C[8], f: scVinha, ref: [[seg(L(4)), 'Mateus 20:2']], cut: true },
    { a: C[8], b: C[9], f: scMoeda, ref: null, cut: true },
    { a: C[9], b: C[10], f: scDia, ref: null, cut: true },
    { a: C[10], b: C[11], f: scSaquinho, ref: null, cut: true },
    { a: C[11], b: C[12], f: scGalope, ref: [[seg(L(6)), 'Apocalipse 6:6']], cut: true },
    { a: C[12], b: C[13], f: scJarros, ref: null, cut: true },
    { a: C[13], b: C[14], f: scFome, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.selo, 'vidro', 0.4], [T.selo, 'tambor', 0.45],
    // 1. o cavalo sai do escuro
    [C[1] - 0.1, 'whoosh2', 0.3], [C[1] + 0.1, 'passos_terra', 0.3, C[2] - C[1]], [C[1] + 0.9, 'bufo_a', 0.35],
    // 2. a balança sobe
    [C[2] - 0.1, 'whoosh2', 0.28], [T.balanca + 0.1, 'tinido_a', 0.3],
    // 3. a voz
    [T.voz - 0.05, 'trovao', 0.45],
    // 4 e 5. a feira: o saco, a moeda
    [C[4] - 0.1, 'whoosh2', 0.3], [C[4], 'multidao', 0.12, C[7] - C[4]], [T.trigo + 0.05, 'baque', 0.25], [T.den1 + 0.05, 'moeda_cai', 0.4],
    [C[5] - 0.08, 'whoosh2', 0.25], [T.tres + 0.12, 'baque', 0.22], [T.den2 + 0.05, 'moeda_cai', 0.4],
    // 7 e 8. a vinha: o denário na mão
    [C[7] - 0.1, 'whoosh2', 0.3], [C[7], 'brisa', 0.22, C[11] - C[7]], [T.den4 + 0.2, 'moedas', 0.3],
    // 9 e 10. o dia passa; a moeda vira trigo
    [C[9] - 0.1, 'whoosh2', 0.35], [C[9] + 0.2, 'folhas', 0.25], [T.quilo5, 'pano', 0.3],
    // 11. o galope e a ordem
    [C[11] - 0.1, 'whoosh2', 0.3], [C[11], 'corrida', 0.3], [T.ordem, 'trovao', 0.4],
    // 12. o cavalo para; a luz sobre os jarros
    [C[12] + 0.1, 'relincho', 0.4], [T.danifique, 'ceu_abre', 0.35],
    // 13. a balança desce
    [T.ordem7, 'sino_grave', 0.4],
  ];
  return { cenas, som };
})();
