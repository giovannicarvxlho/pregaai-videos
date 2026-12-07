// Bloco 12: a placa e a lança (frases 100 a 109; João 19:19-22, 30-34; Lucas 23:44-46; Mateus 27:45, 50).
// Planos: Pilatos de perto, mandando; a placa sendo pintada em três escritas (traços, sem letra de verdade); as três
// linhas acendem; os chefes dos sacerdotes na praça protestam (geral, campo no que fala, contracampo em Pilatos);
// Pilatos de braços cruzados, firme, "O que escrevi, escrevi"; a memória a sós (sépia) que funde na placa no alto da
// cruz; o monte de longe escurecendo; a cruz do meio no vento e a cabeça que cai; os soldados subindo; a lança de
// longe; uma gota caindo num espelho de água escuro (a ponte para o bloco 13).
const BLOCO_12 = (() => {
  const K0 = LIMITES[11], K1 = LIMITES[12];
  const wi = (i, k) => SEGS[i][4][k];                       // início da k-ésima palavra da frase i (palavra repetida)
  // ---------------------------------------------------------------- tempos
  const T_PLACA = pw(101, 'placa') - 0.12;                  // corte para a tábua
  const T_L = [pw(101, 'na', -0.02), pw(101, 'jesus', 0.06), pw(101, 'o', -0.02), fim(101) - 0.05]; // as três linhas sendo pintadas
  const T_LUZ = [pw(102, 'aramaico'), pw(102, 'latim'), pw(102, 'grego')];
  const T_PROT = pw(103, 'não') - 0.15, T_MAS = pw(103, 'mas') - 0.15;
  const T_NAO = pw(104, 'não'), T_FALA = pw(104, 'o') - 0.2, T_ESC2 = wi(104, 14) - 0.04;
  const T_FUSAO = pw(105, 'virou') - 0.1;
  const T_TREVAS = pw(106, 'e') - 0.22;
  const T_BRADO = pw(107, 'bradou'), T_ENTREGA = pw(107, 'entregou'), T_ESP = pw(107, 'espírito');
  const T_PERF12 = pw(109, 'perfurou'), T_GOTA = pw(109, 'sangue') - 0.12, T_BATE = pw(109, 'água') + 0.02;

  // ---------------------------------------------------------------- a placa (João 19:19-20)
  // Tábua de madeira, centro em (0, 0), 900 × 330. Três linhas de traços em três estilos (não são letras de verdade):
  // a 1ª quadrada e pintada da direita para a esquerda (aramaico), a 2ª de traços retos com serifa (latim) e a 3ª de
  // traços curvos (grego). k[i]: quanto da linha i já foi pintado (0 a 1); luz[i]: a linha acesa em dourado.
  const PLW = 900, PLH = 330, LY = [-100, 0, 100];
  const MOLDE = [
    ['M 0 -20 H 34 V 22', 'M 0 -20 H 34 M 30 -20 V 22 M 0 22 H 30', 'M 4 -20 V 8 M 4 -20 H 32', 'M 0 -20 H 34 V 4 M 14 -20 V 22', 'M 2 -20 H 32 V 4 H 10', 'M 8 -20 H 30 M 22 -20 V 22'],
    ['M 18 -26 V 26 M 8 -26 H 28 M 8 26 H 28', 'M 2 -26 L 18 26 M 34 -26 L 26 0', 'M 4 26 V -26 L 32 8', 'M 4 -26 V 26 H 30 M 4 0 H 22', 'M 4 -26 H 32 M 18 -26 V 26 M 10 26 H 26', 'M 32 -26 L 4 26 M 4 -26 L 14 -6'],
    ['M 30 -8 Q 18 -22 6 -8 Q 0 8 16 14 Q 30 16 30 0', 'M 2 -20 Q 18 -30 18 -8 Q 18 14 34 20', 'M 4 20 L 4 -10 Q 4 -22 18 -22 Q 32 -22 32 -8 L 32 20', 'M 2 -4 Q 10 -22 18 -4 Q 26 14 34 -4', 'M 6 -22 L 30 20 M 30 -22 Q 10 0 6 20', 'M 18 -26 V 26 M 4 -8 Q 18 -24 32 -8'],
  ];
  // os glifos de cada linha (fixos): x do glifo e o desenho; espaço maior entre "palavras"
  const LINHAS = [0, 1, 2].map((e) => {
    const r = rng(71 + e * 13), g = [];
    let x = -380;
    while (x < 340) { g.push({ x, d: MOLDE[e][Math.floor(r() * 6)] }); x += 50 + (r() < 0.2 ? 34 : 0); }
    if (e === 0) g.reverse(); // da direita para a esquerda
    return g;
  });
  const pontaLinha = (i, k) => { const g = LINHAS[i], n = g.length, u = clamp(k) * n, j = Math.min(n - 1, Math.floor(u)), a = g[j]; const x = a.x + 18 + (i === 0 ? -1 : 1) * (u - j - 0.5) * 30; return [x, LY[i] + 8 * Math.sin(u * 7)]; };
  function placa(t, k, luz = [0, 0, 0], o = {}) {
    let s = `<rect x="${-PLW / 2 + 14}" y="${-PLH / 2 + 18}" width="${PLW}" height="${PLH}" rx="14" fill="#000" opacity="0.3"/>`;
    s += `<rect x="${-PLW / 2}" y="${-PLH / 2}" width="${PLW}" height="${PLH}" rx="14" fill="#C08A52" ${stk(9)}/>`;
    s += `<rect x="${-PLW / 2 + 14}" y="${-PLH / 2 + 12}" width="${PLW - 28}" height="18" rx="9" fill="#DDAE72" opacity="0.6"/>`;
    const r = rng(5);
    for (let i = 0; i < 9; i++) { const y = -PLH / 2 + 26 + i * 36 + r() * 10; s += `<path d="M ${-PLW / 2 + 20} ${f1(y)} C -200 ${f1(y - 10 + r() * 20)} 160 ${f1(y + 12 - r() * 20)} ${PLW / 2 - 20} ${f1(y + r() * 8)}" fill="none" stroke="#9A6634" stroke-width="4" opacity="0.5"/>`; }
    s += `<ellipse cx="250" cy="-40" rx="34" ry="14" fill="none" stroke="#9A6634" stroke-width="4" opacity="0.6"/>`;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { s += `<circle cx="${a * (PLW / 2 - 30)}" cy="${b * (PLH / 2 - 28)}" r="11" fill="#5E5A58" ${stk(4)}/><circle cx="${a * (PLW / 2 - 30) - 3}" cy="${b * (PLH / 2 - 28) - 3}" r="3.5" fill="#B9B4AE"/>`; });
    [0, 1, 2].forEach((i) => {
      const g = LINHAS[i], n = g.length, u = clamp(k[i]) * n, L = clamp(luz[i]);
      let d = '';
      g.forEach((a, j) => { const op = clamp((u - j) * 2.5); if (op > 0.02) d += `<path d="${a.d}" transform="translate(${a.x} ${LY[i]})" opacity="${r3(op)}"/>`; });
      if (!d) return;
      if (L > 0.01) s += `<ellipse cx="0" cy="${LY[i]}" rx="440" ry="44" fill="#FFE2A0" opacity="${r3(0.35 * L)}" filter="url(#jzBlur16)"/>`;
      s += `<g fill="none" stroke="${mix('#2B1B14', '#7A4A12', L)}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
      if (L > 0.01) s += `<g fill="none" stroke="#FFD86A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(L)}">${d}</g>`;
    });
    return s;
  }
  // o pincel na mão do escriba (a manga entra de cima, à direita, de fora do quadro); ponta em (x, y), coordenadas da placa
  function pincel(x, y, t) {
    const a = -1.05 + 0.08 * Math.sin(t * 9), ux = Math.cos(a), uy = Math.sin(a), m = [x + ux * 150, y + uy * 150];
    let s = `<line x1="${f1(m[0])}" y1="${f1(m[1])}" x2="${f1(m[0] + 520)}" y2="${f1(m[1] - 900)}" stroke="${OL}" stroke-width="86" stroke-linecap="round"/><line x1="${f1(m[0])}" y1="${f1(m[1])}" x2="${f1(m[0] + 520)}" y2="${f1(m[1] - 900)}" stroke="#A88E6A" stroke-width="72" stroke-linecap="round"/>`;
    s += `<line x1="${f1(x + ux * 30)}" y1="${f1(y + uy * 30)}" x2="${f1(x + ux * 250)}" y2="${f1(y + uy * 250)}" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><line x1="${f1(x + ux * 30)}" y1="${f1(y + uy * 30)}" x2="${f1(x + ux * 250)}" y2="${f1(y + uy * 250)}" stroke="#8A5A33" stroke-width="13" stroke-linecap="round"/>`;
    s += `<line x1="${f1(x + ux * 26)}" y1="${f1(y + uy * 26)}" x2="${f1(x + ux * 56)}" y2="${f1(y + uy * 56)}" stroke="#9EA2AA" stroke-width="22" ${stk(4)}/>`;
    s += `<path d="M ${f1(x + ux * 28 - uy * 12)} ${f1(y + uy * 28 + ux * 12)} Q ${f1(x - ux * 4)} ${f1(y - uy * 4)} ${f1(x)} ${f1(y)} Q ${f1(x - ux * 4)} ${f1(y - uy * 4)} ${f1(x + ux * 28 + uy * 12)} ${f1(y + uy * 28 - ux * 12)} Z" fill="#2B1B14" ${stk(4)}/>`;
    s += `<circle cx="${f1(m[0])}" cy="${f1(m[1])}" r="34" fill="#B98256" ${stk(6)}/>`;
    return s;
  }

  // ---------------------------------------------------------------- o monte (do gancho), com o instante da lança
  // Igual ao fora() do comum, mas com o T da lança dado pela cena (o fora usa o T do gancho, e a lança já estaria no lado).
  function paisagem(t, d, T = 1e9) {
    let s = ceuFora(t, d) + brilho(GX, GY - 50, 300, 0.42 * d, 'jzGlowW');
    s += OP(lerp(0.86, 1, d), noMonte(monteChao(false)));
    if (d > 0.004) s += OP(d, noMonte(monteChao(true)));
    if (d > 0.05) s += OP(d * 0.9, `<g transform="translate(-1.6 -1.3)">${noMonte(monteGente(t, '#858FA9', 'plRim', T))}</g>`);
    s += OP(lerp(0.84, 1, d), noMonte(monteGente(t, '#120D0F', 'plSil', T)));
    s += cidadeFora(false); if (d > 0.004) s += OP(d, cidadeFora(true));
    return s;
  }
  // o monte de perto, no espaço do monte (topo em (960, 560)): céu escuro, nuvens, o chão e as três cruzes
  function ceuEscuro(t, o = {}) {
    const id = 'pl12c' + (UID++), c = o.cor || ['#11131F', '#2A2D42', '#4A4C5E'];
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="0.55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><rect x="-900" y="-900" width="3720" height="2600" fill="url(#${id})"/>`;
    const v = o.vento || 0;
    if (!o.semNuvem) for (let i = 0; i < 4; i++) s += cloud(((300 + i * 700 + t * (12 + 160 * v)) % 3200) - 700, 40 + (i % 2) * 150, 1.3, '#2C2F44', '#1E2032');
    return s + brilho(960, 330, 560, o.luz ?? 0.22, 'jzGlowW');
  }
  const cruzes = (col, bow = 0.6) => cruzSil(690, 600, 0.5, col) + cruzSil(1230, 600, 0.5, col, { bow: -0.6 }) + cruzSil(CRUZ.x, CRUZ.base, CRUZ.s, col, { placa: true, bow });
  // as três pessoas olhando de longe (as mesmas do monteGente)
  const olhando = (t) => [[452, 700, 0.3], [512, 716, 0.32], [398, 722, 0.31]].map(([x, y, k], i) => fig({ x, y, s: k, c: POVO(i), t, noShadow: true }).tudo).join('');
  // silhueta escura com o contorno frio (a luz que vem de trás)
  const comAro = (svg, dx = -3, dy = -2.4) => `<g filter="url(#plRim)" transform="translate(${dx} ${dy})">${svg}</g><g filter="url(#plSil)">${svg}</g>`;

  // ---------------------------------------------------------------- 100. Pilatos de perto, mandando
  function scPilatos(t) {
    const tM = pw(101, 'mandou');
    let s = `<g filter="url(#jzBlur3)">${olhar(salaJulgamento(t), 1180, 560, 1.05)}</g><rect width="${W}" height="${H}" fill="#140A08" opacity="0.28"/>`;
    const P = { x: 820, y: 1330, s: 1.75 };
    const mao = kf2(t, [[tM - 0.15, [108, -128]], [tM + 0.12, [150, -200]], [tM + 0.45, [196, -262], EZ.over]]);
    const vira = E.inOut(prog(t, tM - 0.3, tM + 0.25));
    const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 2.1) * 2.5, hx: 7 * vira, tilt: 2 - 5 * vira,
      face: { look: [lerp(-0.1, 0.75, vira), lerp(0.5, 0, vira)], lid: lerp(0.35, 0.15, vira), blink: piscar(t, 0.9), curve: -0.35, mw: 24, brow: [[lerp(-0.1, 0.35, vira), 0.15], [lerp(-0.1, 0.35, vira), 0.15]] },
      armR: { to: mao, hand: 'open' } });
    s += brilho(1500, 300, 700, 0.25) + L.tudo;
    const z = 1 + 0.08 * EZ.snap(prog(t, K0, K0 + 0.4)) + 0.04 * prog(t, K0 + 0.4, T_PLACA) + 0.04 * EZ.snap(prog(t, tM, tM + 0.3));
    return out(cam(s, 860, 700, z, 100, -160), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 101 e 102. a placa sendo pintada e as três linhas
  const PC = [960, 630]; // centro da placa no cenário (em pé na mesa, encostada na parede)
  function pintado(t) { return [0, 1, 2].map((i) => clamp(prog(t, T_L[i] + (i ? 0.12 : 0), T_L[i + 1] - 0.06))); }
  function pontaPincel(t) {
    const k = pintado(t);
    for (let i = 0; i < 3; i++) {
      if (t < T_L[i + 1] - 0.06 || i === 2) {
        if (i > 0 && t < T_L[i] + 0.12) { const a = pontaLinha(i - 1, 1), b = pontaLinha(i, 0), p = E.inOut(prog(t, T_L[i] - 0.06, T_L[i] + 0.12)); return [lerp(a[0], b[0], p), lerp(a[1], b[1], p) - 60 * Math.sin(PI * p)]; }
        return pontaLinha(i, k[i]);
      }
    }
    return pontaLinha(2, 1);
  }
  function scPintando(t) {
    let s = fundoMesa(t, 0.8);
    const k = pintado(t), ent = EZ.snap(prog(t, T_PLACA, T_PLACA + 0.3));
    const [px, py] = pontaPincel(t), lev = t < T_L[0] ? 1 - prog(t, T_PLACA + 0.2, T_L[0]) : prog(t, T_L[3] - 0.1, T_L[3] + 0.3);
    s += G(PC[0], PC[1] + 30 * (1 - ent), 1, placa(t, k) + pincel(px + 40 * lev, py - 120 * lev, t));
    // a câmera acompanha o pincel e abre aos poucos
    const p = prog(t, T_PLACA, T_L[3]), cx = PC[0] + px * lerp(0.6, 0.25, p), cy = PC[1] + py * 0.5 - 20;
    const z = lerp(1.75, 1.3, E.inOut(p)) + 0.08 * (1 - ent);
    return out(olhar(s, cx, cy, z), { vig: 1.25 });
  }
  function scLinhas(t) {
    let s = fundoMesa(t, 0.6 + 0.3 * prog(t, T_LUZ[0], T_LUZ[2] + 0.4));
    const luz = T_LUZ.map((tl) => E.out(prog(t, tl - 0.05, tl + 0.3)));
    s += G(PC[0], PC[1], 1, placa(t, [1, 1, 1], luz));
    const [sx, sy] = T_LUZ.reduce((a, tl) => { const v = tremor(t, tl, 5, 0.25); return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]);
    // aproxima de linha em linha
    const foco = kf(t, [[at(102), 0], [T_LUZ[0] - 0.1, LY[0] * 0.5], [T_LUZ[1] - 0.1, LY[1] * 0.5], [T_LUZ[2] - 0.1, LY[2] * 0.5], [T_LUZ[2] + 0.5, 0]]);
    const z = 1.2 + 0.1 * E.inOut(prog(t, at(102), T_LUZ[2] + 0.2)) + 0.02 * luz.reduce((a, b) => a + b * 0, 0);
    return out(olhar(s, PC[0], PC[1] + foco - 10, z, sx, sy), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 103. os chefes dos sacerdotes protestam (João 19:21)
  // Pilatos na porta, no estrado; ao lado dele, um soldado segura a placa na frente do peito; os líderes na praça.
  const SAC = [[330, 1070, 0.88, 2], [650, 1080, 0.92, 0], [480, 1110, 0.92, 1], [170, 1125, 0.95, 3]]; // x, y, escala, índice
  function placaNoPeito(t, x, y, s) {
    const L = fig({ x, y, s, c: SOLDADO(0), t, face: { blink: piscar(t, 3.1), look: [-0.2, 0.2] }, armL: { to: [-150, -236], hand: 'fist' }, armR: { to: [150, -236], hand: 'fist' } });
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + L.bracoR + G(x, y - 236 * s, s * 0.33, placa(t, [1, 1, 1]));
  }
  function praca(t, o = {}) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const tP = pw(103, 'protestaram');
    // Pilatos na porta, olhando para baixo, para eles; endurece no fim
    const dura = E.inOut(prog(t, T_MAS + 1.2, fim(103)));
    s += fig({ x: 960, y: 620, s: 0.62, c: PILATOS, t, face: { look: [-0.55, 0.65], lid: 0.3, blink: piscar(t, 0.3), curve: -0.3, mw: 24, brow: [[lerp(0, 0.45, dura), 0.1], [lerp(0, 0.45, dura), 0.1]] } }).tudo;
    s += placaNoPeito(t, 1200, 620, 0.6);
    // os líderes: o da frente fala e aponta a placa; os outros reclamam
    const ord = [...SAC].sort((a, b) => a[1] - b[1]);
    ord.forEach(([x, y, k, i]) => {
      const fala = i === 0, voz = fala ? falaEntre(t, T_PROT + 0.15, fim(103)) : 0;
      const aponta = fala ? E.inOut(prog(t, tP - 0.1, tP + 0.35)) : 0, enfase = fala ? Math.sin(PI * prog(t, pw(103, 'dizia') - 0.1, pw(103, 'dizia') + 0.5)) : 0;
      const mao = fala ? [lerp(108, 176, aponta) + 12 * enfase, lerp(-128, -436, aponta) - 20 * enfase] : i === 1 ? kf2(t, [[tP - 0.2, [108, -128]], [tP + 0.3, [150, -330], EZ.over], [T_MAS, [150, -330]], [T_MAS + 0.5, [130, -240]]]) : [108, -128];
      const outra = i === 1 ? [-108, -128] : i === 0 ? [-108 + 30 * enfase, -128 - 70 * enfase] : [-60, -190];
      const bravo = 0.45 + 0.2 * prog(t, tP, tP + 0.5);
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, bob: fala ? -voz * 3 : Math.sin(t * 2 + i) * 2,
        face: { look: [0.55, -0.7], blink: piscar(t, i * 0.8), open: voz * 0.8, curve: -0.5, mw: 24, brow: [[bravo, 0.25], [bravo, 0.25]] },
        armR: { to: mao, hand: fala ? 'point' : 'fist' }, armL: { to: outra, hand: 'fist', front: i > 1 } }).tudo;
    });
    return s;
  }
  function scProtGeral(t) {
    const z = lerp(1.0, 1.08, E.inOut(prog(t, at(103), T_PROT)));
    return out(olhar(praca(t), lerp(860, 820, prog(t, at(103), T_PROT)), 700, z), { vig: 1.1 });
  }
  function scProtCampo(t) {
    const z = 1.75 + 0.12 * E.inOut(prog(t, T_PROT, T_MAS)) + 0.05 * EZ.snap(prog(t, T_PROT, T_PROT + 0.3));
    return out(olhar(praca(t), 700, 660, z), { vig: 1.2 });
  }
  function scProtContra(t) {
    const z = 2.0 + 0.16 * E.inOut(prog(t, T_MAS, at(104)));
    return out(olhar(praca(t), 1060, lerp(470, 440, prog(t, T_MAS, at(104))), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 104. "O que escrevi, escrevi." (João 19:22)
  // Pilatos firme pela primeira vez: cruza os braços em "não cedeu" (as mãos na frente do peito) e fala.
  function scFirme(t, perto) {
    let s = `<g filter="url(#jzBlur7)">${olhar(pretorioFora(t, { hora: 'dia' }), 1180, 420, 1.5)}</g><rect width="${W}" height="${H}" fill="#120C0A" opacity="0.2"/>`;
    const P = { x: 960, y: 1340, s: 1.8 };
    const cruza = E.inOut(prog(t, T_NAO - 0.05, T_NAO + 0.45));
    const mL = kf2(t, [[T_NAO - 0.05, [-112, -132]], [T_NAO + 0.2, [-40, -168]], [T_NAO + 0.45, [52, -200], EZ.over]]);
    const mR = kf2(t, [[T_NAO + 0.02, [112, -132]], [T_NAO + 0.27, [40, -172]], [T_NAO + 0.52, [-50, -212], EZ.over]]);
    const voz = falaEntre(t, pw(104, 'o'), fim(104)), olha = E.inOut(prog(t, pw(104, 'dessa') - 0.1, pw(104, 'dessa') + 0.4));
    const bate = t > T_ESC2 ? Math.exp(-(t - T_ESC2) * 7) : 0;
    const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 1.8) * 2 + 6 * bate, tilt: lerp(5, -1, olha) - 3 * bate,
      face: { look: [lerp(-0.2, 0.05, olha), lerp(0.75, 0.05, olha)], lid: lerp(0.4, 0.05, olha), blink: olha > 0.5 && t > T_NAO ? 0 : piscar(t, 0.4), open: voz * 0.85, curve: lerp(-0.2, -0.45, cruza), mw: 25,
        brow: [[lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)], [lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)]] },
      armL: { to: mL, hand: 'fist' }, armR: { to: mR, hand: 'fist', front: true } });
    s += brilho(1400, 240, 760, 0.3, 'jzGlowW') + L.tudo;
    let z, cy;
    if (!perto) { z = 1.0 + 0.06 * EZ.snap(prog(t, at(104), at(104) + 0.35)) + 0.06 * EZ.snap(prog(t, T_NAO + 0.25, T_NAO + 0.55)); cy = 760; }
    else { z = 1.22 + 0.05 * prog(t, T_FALA, T_ESC2) + 0.16 * EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16)); cy = lerp(700, 660, EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16))); }
    const [sx, sy] = tremor(t, T_ESC2 + 0.02, 10, 0.35);
    return out(olhar(s, 960, cy, z, sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 105. a pergunta a sós (memória) vira a placa da cruz
  function scASos(t) {
    let s = salaJulgamento(t);
    const voz = falaEntre(t, seg(105), pw(105, 'virou') - 0.1);
    s += jesusPreso({ x: 700, y: 1010, s: 1.0, t, face: { look: [0.75, 0.1], lid: 0.25, blink: piscar(t, 1.4), curve: 0, mw: 22 } }).tudo;
    const ges = E.inOut(prog(t, seg(105) + 0.1, seg(105) + 0.6));
    s += fig({ x: 1210, y: 1010, s: 1.0, c: PILATOS, t, flip: true, face: { look: [0.7, 0.15], blink: piscar(t, 0.6), open: voz * 0.8, curve: -0.3, mw: 24, brow: [[-0.3, 0.45], [-0.3, 0.45]] },
      armR: { to: [lerp(108, 168, ges), lerp(-128, -232, ges)], hand: 'open' } }).tudo;
    const z = lerp(1.05, 1.2, E.inOut(prog(t, at(105), T_FUSAO + 0.3)));
    return memoria(olhar(s, lerp(930, 1000, prog(t, at(105), T_FUSAO)), 600, z), t, at(105));
  }
  function scPlacaCruz(t) {
    let s = ceuEscuro(t, { cor: ['#9FB0C6', '#CBD3DC', '#E6DFD2'], luz: 0.4, semNuvem: true }) + monteChao(false);
    s += `<g filter="url(#plSil)">${cruzes('#000', 0.6)}${olhando(t)}</g>`;
    // a placa no alto da cruz (a madeira clara aparece contra o céu)
    s += G(CRUZ.x, CRUZ.base - 534 * CRUZ.s, (CRUZ.s * 100) / PLW, placa(t, [1, 1, 1], [0.7, 0.7, 0.7]));
    const p = E.inOut(prog(t, T_FUSAO - 0.1, at(106) + 0.15));
    return out(PL_DEFS + olhar(s, CRUZ.x, lerp(CRUZ.base - 534 * CRUZ.s, 430, p), lerp(3.7, 1.25, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 106. as trevas (Lucas 23:44-45; Mateus 27:45)
  const escuro = (t) => 0.62 * E.inOut(prog(t, pw(106, 'sol') - 0.1, pw(106, 'brilhar') + 0.5)) + 0.38 * E.inOut(prog(t, T_TREVAS + 0.2, fim(106) - 0.3));
  function scSol(t) {
    const d = escuro(t);
    const z = lerp(1.5, 1.62, E.inOut(prog(t, at(106), T_TREVAS)));
    return out(PL_DEFS + olhar(paisagem(t, d), lerp(1320, 1290, prog(t, at(106), T_TREVAS)), 360, z), { vig: 0.9 + 0.5 * d });
  }
  function scTrevas(t) {
    const d = escuro(t), p = E.inOut(prog(t, T_TREVAS, fim(106) + 0.1));
    let s = PL_DEFS + olhar(paisagem(t, d), lerp(1240, 1000, p), lerp(420, 520, p), lerp(1.45, 1.0, p));
    // a escuridão chega até a borda do quadro, primeiro do lado do sol
    const id = 'pl12t' + (UID++), k = 0.45 * d;
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0A0C18" stop-opacity="${r3(k * prog(d, 0.5, 1))}"/><stop offset="1" stop-color="#0A0C18" stop-opacity="${r3(k)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
    return out(s, { vig: 1.0 + 0.6 * d });
  }

  // ---------------------------------------------------------------- 107. o brado e o espírito entregue (Lucas 23:46)
  function scBrado(t) {
    const vento = Math.sin(PI * prog(t, T_BRADO - 0.05, T_ENTREGA + 0.4)) * (0.8 + 0.2 * Math.sin(t * 5));
    const bow = kf(t, [[at(107), 0.15], [T_BRADO - 0.05, 0.15], [T_BRADO + 0.25, -0.35, EZ.over], [T_ENTREGA - 0.05, -0.3], [T_ESP + 0.35, 0.72], [T_ESP + 0.7, 0.6]]);
    let s = ceuEscuro(t, { vento, luz: 0.2 + 0.06 * Math.sin(t * 3) }) + monteChao(true);
    s += riscos(t, { n: 18, y0: 100, y1: 900, sp: 1500, c: '#8E94AE', op: 0.35 * vento, seed: 7 });
    s += comAro(cruzes('#000', bow) + olhando(t));
    const [sx, sy] = tremor(t, T_BRADO + 0.05, 14, 0.6);
    const z = 1.0 + 0.05 * prog(t, at(107), at(108)) + 0.05 * EZ.snap(prog(t, T_BRADO, T_BRADO + 0.2)) * (1 - prog(t, T_BRADO + 0.2, T_ENTREGA));
    return out(PL_DEFS + olhar(s, 960, 410, z, sx, sy), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 108. os soldados chegam (João 19:33)
  // O soldado da lança e o de guarda sobem a encosta até onde ficam no monteGente (a lança em pé na mão)
  const lancaEmPe = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 190)}" x2="${f1(x)}" y2="${f1(y - 330)}" stroke="#000" stroke-width="15" stroke-linecap="round"/><path d="M ${f1(x - 17)} ${f1(y - 330)} L ${f1(x)} ${f1(y - 392)} L ${f1(x + 17)} ${f1(y - 330)} Z" fill="#000"/>`;
  function soldadoSobe(t, de, ate, k, i, flip, t0, t1) {
    const p = E.inOut(prog(t, t0, t1)), anda = t > t0 && t < t1;
    return fig({ x: lerp(de[0], ate[0], p), y: lerp(de[1], ate[1], p), s: k, c: SOLDADO(i), t, flip, noShadow: true, walk: anda ? (t - t0) * 9 : null,
      armR: { to: [128, -190], hand: 'fist', prop: (x, y) => lancaEmPe(x, y), propBack: true } }).tudo;
  }
  function scSoldados(t) {
    let s = ceuEscuro(t, { luz: 0.2 }) + monteChao(true);
    const t0 = at(108) + 0.05, t1 = pw(108, 'ele') - 0.05;
    const gente = olhando(t) + soldadoSobe(t, [600, 800], [812, 612], 0.34, 1, false, t0 + 0.15, t1) + soldadoSobe(t, [1600, 780], [1130, 607], 0.36, 0, true, t0, t1 + 0.1);
    s += comAro(cruzes('#000', 0.6) + gente);
    const p = E.inOut(prog(t, at(108), at(109)));
    return out(PL_DEFS + olhar(s, lerp(1120, 1000, p), lerp(480, 450, p), lerp(1.05, 1.2, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 109. a lança, de longe (João 19:34)
  // O monteGente faz o golpe; ele começa a erguer a lança em seg(3) + 0,15 (o tempo do gancho), por isso o relógio
  // dele é deslocado para o erguer começar no começo desta frase.
  const DESL = seg(109) + 0.1 - (seg(3) + 0.15);
  function scLanca(t) {
    const T = T_PERF12;
    let s = ceuEscuro(t, { luz: 0.22 }) + monteChao(true);
    s += `<g transform="translate(-3 -2.4)">${monteGente(t - DESL, '#858FA9', 'plRim', T - DESL)}</g>` + monteGente(t - DESL, '#120D0F', 'plSil', T - DESL);
    const soco = t < T + 0.02 ? 0 : 0.28 * EZ.snap(prog(t, T + 0.02, T + 0.14)) * (1 - 0.6 * E.inOut(prog(t, T + 0.14, T + 0.9)));
    const z = 1.42 + 0.06 * prog(t, at(109), T) + soco + 0.08 * prog(t, T + 0.14, T_GOTA);
    const [sx, sy] = tremor(t, T + 0.1, 20, 0.5);
    let svg = PL_DEFS + olhar(s, lerp(1060, 1010, prog(t, at(109), T)), 420, z, sx, sy);
    const flash = prog(t, T + 0.08, T + 0.12) * (1 - prog(t, T + 0.12, T + 0.5));
    if (flash > 0) svg += `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.35)}"/>`;
    return out(svg, { vig: 1.5 });
  }

  // ---------------------------------------------------------------- "e saiu sangue e água": uma gota de água no escuro
  // Nada de sangue: corte para uma gota caindo num espelho de água escuro (a ponte para a bacia do bloco 13).
  const NIVEL = 690;
  function gotaCai(x, y, k) { return G(x, y, k, `<path d="M 0 -46 q -30 50 0 76 q 30 -26 0 -76 Z" fill="#BFE0FF" ${stk(5)}/><path d="M -8 0 q -4 12 4 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`); }
  function scGota(t) {
    const id = 'pl12g' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070C"/><stop offset="1" stop-color="#0C1320"/></linearGradient><rect x="-600" y="-600" width="3120" height="2300" fill="url(#${id})"/>`;
    s += brilho(960, 200, 700, 0.12, 'jzGlowW');
    // o espelho de água
    s += `<rect x="-600" y="${NIVEL}" width="3120" height="900" fill="#070B14"/><path d="M -600 ${NIVEL} L 2520 ${NIVEL}" stroke="#2A3A55" stroke-width="3" opacity="0.8"/>`;
    s += `<ellipse cx="960" cy="${NIVEL + 6}" rx="520" ry="28" fill="#5C7FA8" opacity="0.12"/>`;
    const tq = T_BATE - 0.55, p = prog(t, tq, T_BATE);
    if (t >= tq && t < T_BATE) { const y = lerp(-80, NIVEL - 28, E.in(p)); s += brilho(960, y, 90, 0.4, 'jzGlowW') + gotaCai(960, y, 1.3) + OP(0.25, `<g transform="translate(0 ${f1(2 * NIVEL + 40)}) scale(1 -0.35) translate(0 0)">${gotaCai(960, y, 1.3)}</g>`); }
    if (t >= T_BATE) {
      for (let i = 0; i < 4; i++) { const q = prog(t, T_BATE + i * 0.22, T_BATE + i * 0.22 + 1.3); if (q > 0 && q < 1) s += `<ellipse cx="960" cy="${NIVEL + 4}" rx="${f1(20 + 520 * E.out(q))}" ry="${f1(4 + 46 * E.out(q))}" fill="none" stroke="#CFE6FF" stroke-width="${f1(6 - 4 * q)}" opacity="${r3((1 - q) * 0.8)}"/>`; }
      const c = prog(t, T_BATE, T_BATE + 0.45);
      if (c < 1) for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.38; s += `<circle cx="${f1(960 + Math.sin(a) * 150 * c)}" cy="${f1(NIVEL - 140 * Math.sin(PI * c) * Math.cos(a * 0.7))}" r="${f1(9 - 5 * c)}" fill="#CFE6FF" ${stk(3)} opacity="${r3(1 - c * 0.6)}"/>`; }
      const j = prog(t, T_BATE + 0.12, T_BATE + 0.75); // a gotinha que pula de volta
      if (j > 0 && j < 1) s += gotaCai(960, NIVEL - 160 * Math.sin(PI * j), 0.55);
    }
    const z = 1.0 + 0.1 * E.inOut(prog(t, T_GOTA, K1 + 0.2));
    return out(olhar(s, 960, lerp(500, 600, E.inOut(prog(t, T_GOTA, T_BATE))), z), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_PLACA, f: scPilatos, ref: null, cut: true },
    { a: T_PLACA, b: at(102), f: scPintando, ref: [[seg(101), 'João 19:19']], cut: true },
    { a: at(102), b: at(103), f: scLinhas, ref: [[seg(102), 'João 19:20']], cut: true },
    { a: at(103), b: T_PROT, f: scProtGeral, ref: [[seg(103), 'João 19:21']], cut: true },
    { a: T_PROT, b: T_MAS, f: scProtCampo, ref: null, cut: true },
    { a: T_MAS, b: at(104), f: scProtContra, ref: null, cut: true },
    { a: at(104), b: T_FALA, f: (t) => scFirme(t, false), ref: [[seg(104), 'João 19:22']], cut: true },
    { a: T_FALA, b: at(105), f: (t) => scFirme(t, true), ref: null, cut: true },
    { a: at(105), b: T_FUSAO, f: scASos, ref: null, cut: true },
    { a: T_FUSAO, b: at(106), f: scPlacaCruz, ref: null },
    { a: at(106), b: T_TREVAS, f: scSol, ref: [[seg(106), 'Lucas 23:44-45']], cut: true },
    { a: T_TREVAS, b: at(107), f: scTrevas, ref: null, cut: true },
    { a: at(107), b: at(108), f: scBrado, ref: [[seg(107), 'Lucas 23:46']], cut: true },
    { a: at(108), b: at(109), f: scSoldados, ref: [[seg(108), 'João 19:33']], cut: true },
    { a: at(109), b: T_GOTA, f: scLanca, ref: [[seg(109), 'João 19:34']], cut: true },
    { a: T_GOTA, b: K1, f: scGota, ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons, no quadro em que a coisa acontece
  const som = [
    [K0, 'whoosh2', 0.32], [pw(101, 'mandou'), 'pano', 0.34],
    [T_PLACA + 0.05, 'baque', 0.4],
    [T_L[0] + 0.02, 'pincel', 0.42], [T_L[0] + 0.5, 'pincel', 0.3], [T_L[1] + 0.14, 'pincel', 0.42], [T_L[1] + 0.6, 'pincel', 0.3], [T_L[2] + 0.14, 'pincel', 0.42], [T_L[2] + 0.6, 'pincel', 0.3],
    ...T_LUZ.map((tl, i) => [tl, 'tinido_a', 0.3 + 0.04 * i]),
    [at(103), 'multidao', 0.2, at(104) - at(103)], [pw(103, 'protestaram'), 'pano', 0.3],
    [T_NAO + 0.1, 'pano', 0.45], [T_ESC2, 'tambor', 0.62],
    [at(105), 'projetor', 0.28, T_FUSAO - at(105) + 0.3], [T_FUSAO, 'vento_a', 0.3, at(106) - T_FUSAO + 0.3],
    [at(106), 'rajada', 0.42, at(107) - at(106)], [pw(106, 'brilhar') - 0.3, 'sugada', 0.36], [T_TREVAS + 0.22, 'sino_grave', 0.4],
    [at(107), 'vento_a', 0.38, at(108) - at(107)], [T_BRADO, 'rajada', 0.7, T_ENTREGA - T_BRADO + 0.4], [T_ESP + 0.35, 'sino_grave', 0.44],
    [at(108) + 0.1, 'passos_terra', 0.42],
    [seg(109) + 0.15, 'whoosh2', 0.26], [T_PERF12 + 0.02, 'lanca', 0.8], [T_PERF12 + 0.1, 'golpe', 1],
    [T_BATE, 'gota', 0.75],
  ];
  return { cenas, som };
})();
