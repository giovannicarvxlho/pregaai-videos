// Planos 6: a pedra (frases 93 a 101; 1 Samuel 17:48-49), com o ator de corpo inteiro e o vale em camadas (cine.js).
// Mundo: Israel à esquerda, filisteus à direita. Davi olha para a direita; Golias, para a esquerda. Chão dos atores em y = 930.
const CH6 = 930;
const SOL6 = [1480, 250, 900, 0.42];
// quanto o ator anda por ciclo do passo (para o pé não escorregar)

// ================================================================ 93. "O gigante começa a andar na direção dele."
// (a) de perto, as caneleiras de bronze pisando o chão; (b) o gigante inteiro vindo
const T93B = pw(93, 'andar') - 0.1;
const F93 = F_GOL;
P(at(93), T93B, (t) => {
  const ph = 0.02 + (t - at(93)) * F93, s = 1.25, x = 1500 - (ph - 0.02) * porCiclo(108, s, 0.58);
  const L = valeC(t, { foco: 'perto', tropas: false });
  // batida de cada pé no chão: quando o ciclo passa por 0 e por 0,5
  let po = '', tr = [0, 0];
  for (let k = 0; k < 4; k++) { const tb = at(93) + (k * 0.5 - 0.02) / F93; if (tb > at(93) - 0.3) { const xb = 1500 - (k * 0.5) * porCiclo(108, s, 0.58) - 80; po += poC(t, tb, xb, CH6 + 4, { n: 5, r: 46, seed: k + 2, abre: 2.2, op: 0.7 }); const q = tremer(t, tb, 9, 0.4); tr = [tr[0] + q[0], tr[1] + q[1]]; } }
  L.push(atores(goliasC({ x, y: CH6, s, dir: -1, pose: GOL_ANDA(ph), propT: lancaG, propAtras: true, rosto: { giro: 0.6 } }) + po));
  L.push(primeiroPlano(4));
  const p = prog(t, at(93), T93B);
  return acabar(filmar(L, x - 60 + p * 30, 800, 2.35, tr), { sol: SOL6 });
}, '1 Samuel 17:48');
P(T93B, at(94), (t) => {
  const ph = 0.02 + (t - at(93)) * F93, s = 1.05, x = 1560 - (ph - 0.02) * porCiclo(108, s, 0.58) * 0.9;
  const L = valeC(t, {});
  L.push(atores(goliasC({ x, y: CH6, s, dir: -1, pose: GOL_ANDA(ph), propT: lancaG, propAtras: true, rosto: { giro: 0.6, sobr: [0.9, -0.1] } })));
  L.push(primeiroPlano(5));
  const p = E.out(prog(t, T93B, at(94)));
  return acabar(filmar(L, x - 180, lerp(610, 580, p), lerp(1.16, 1.02, p)), { sol: SOL6 });
});

// ================================================================ 94. "E Davi corre." o rosto decidido; ele se abaixa e dispara
const T94C = pw(94, 'corre') - 0.12;
const DAVI_PRONTO = { quadril: [0, 0], tronco: 3, cab: 0, brN: { ang: [6, 30] }, brT: { ang: [-8, 14] }, peN: [-26, 0, 0], peT: [30, 0, 0] };
const DAVI_AGACHA = { quadril: [-18, 34], tronco: 26, cab: -10, brN: { ang: [-40, 50] }, brT: { ang: [44, 110] }, peN: [-70, 0, 14], peT: [44, 0, 0] };
const fundaMao = (ang = 18) => atiradeiraC(ang, false, 96);
P(at(94), at(95), (t) => {
  const L = valeC(t, { foco: 'perto' });
  const corre = t >= T94C + 0.22, ph = 0.3 + (t - (T94C + 0.22)) * 2.6;
  const x = 700 + (corre ? (ph - 0.3) * porCiclo(118, 1.2, 0.36) * 0.86 : 0);
  const pose = corre ? mixPose(DAVI_AGACHA, passo(ph, { corre: true }), E.out(prog(t, T94C + 0.22, T94C + 0.4))) : poseKf(t, [[T94C - 0.12, DAVI_PRONTO], [T94C + 0.2, DAVI_AGACHA, E.inOut]]);
  L.push(atores(daviC({ x, y: CH6, s: 1.2, pose, vento: corre ? 1 : 0, propN: fundaMao(corre ? 26 : 10), rosto: { giro: 0.78, sobr: [0.75, -0.2], olhar: [0.5, 0], piscar: piscar(t, 3), boca: 'reta' } }) +
    (corre ? poC(t, T94C + 0.24, 660, CH6, { n: 5, r: 40, seed: 9, vx: -80, op: 0.75 }) : '')));
  L.push(primeiroPlano(6));
  const p = prog(t, at(94), at(95));
  // fecha no rosto; quando ele dispara, a câmera fica para trás por um instante e depois vai atrás
  const cx = corre ? lerp(740, x - 80, E.inOut(prog(t, T94C + 0.22, at(95)))) : lerp(760, 740, p);
  return acabar(filmar(L, cx, lerp(590, 620, E.inOut(prog(t, T94C, at(95)))), lerp(2.3, 1.45, E.inOut(prog(t, T94C - 0.1, at(95))))), { sol: SOL6 });
}, '1 Samuel 17:48');

// ================================================================ 95. "Não pra trás." os soldados de Israel acompanham com os olhos
P(at(95), at(96), (t) => {
  const L = valeC(t, { foco: 'perto', tropas: false });
  const k = E.out(prog(t, at(95), at(95) + 0.5)), olho = [lerp(0.2, 0.9, k), 0];
  let a = '';
  [[560, 1.02, 2, 0.6], [900, 1.12, 0, 0.72], [1270, 1.0, 1, 0.66]].forEach(([x, s, i, g], n) => {
    a += soldadoIsrC({ x, y: CH6 + 40 + n * 6, s: s * 1.25, pose: { ...POSE.firme, cab: -3 * k, tronco: 2 + k * 3, brT: { to: [86, -250] }, brN: { ang: [4, 24] } }, propT: lancaC({ ang: 3, emb: 250, cima: 330 }), propAtras: true,
      rosto: { giro: g, arreg: 0.75 * k, olhar: olho, abre: n === 1 ? 0.35 * k : 0.12 * k, boca: 'o', sobr: [-0.5, 0.7 * k], piscar: n === 2 ? piscar(t, 1) : 0 } }, i);
  });
  L.push(atores(a));
  const p = prog(t, at(95), at(96));
  return acabar(filmar(L, lerp(900, 960, p), 560, lerp(1.5, 1.62, p)), { sol: SOL6 });
});

// ================================================================ 96. "Pra frente, na direção da linha de batalha." o vale aberto: Davi corre e o gigante vem
const D96 = { s: 0.62, f: 2.3 }, G96 = { s: 0.66 };
const daviX96 = (t) => 300 + (t - at(96)) * 380;
P(at(96), at(97), (t) => {
  const L = valeC(t, {});
  const ph = (t - at(96)) * D96.f, x = daviX96(t);
  const gph = 0.1 + (t - at(96)) * F93, gx = 2250 - (gph - 0.1) * porCiclo(108, G96.s, 0.58);
  let po = '';
  for (let k = 0; k < 16; k++) { const tb = at(96) + (k * 0.5) / D96.f; po += poC(t, tb, daviX96(tb) - 30, CH6 - 30, { n: 3, r: 22, seed: k, vx: -40, dur: 0.9, op: 0.6 }); }
  L.push(atores(po + daviC({ x, y: CH6 - 34, s: D96.s, pose: passo(ph, { corre: true }), vento: 1, propN: fundaMao(28), rosto: { giro: 0.9, sobr: [0.7, -0.2] } }) +
    goliasC({ x: gx, y: CH6 - 30, s: G96.s, dir: -1, pose: GOL_ANDA(gph), propT: lancaG, propAtras: true, rosto: { giro: 0.7 } })));
  L.push(primeiroPlano(7, { k: 1.7 }));
  const p = prog(t, at(96), at(97));
  return acabar(filmar(L, lerp(700, 1560, E.inOut(p)), 600, lerp(1.0, 1.08, p)), { sol: SOL6 });
}, '1 Samuel 17:48');

// ================================================================ 97. "Enfia a mão na bolsa e tira uma pedra." de perto, correndo: a mão entra na bolsa e sai com a pedra
const T97M = pw(97, 'mão') - 0.1, T97T = pw(97, 'tira') - 0.05, T97P = pw(97, 'pedra');
P(at(97), at(98), (t) => {
  const L = valeC(t, { foco: 'perto', tropas: false });
  const ph = (t - at(97)) * 2.5, base = passo(ph, { corre: true, S: 100 });
  // a mão da frente: balanço da corrida -> dentro da bolsa -> levantada com a pedra
  const naBolsa = { to: [34, -150 + (base.quadril[1] || 0)] }, mostra = { to: [128, -214] };
  const kIn = E.inOut(prog(t, T97M - 0.2, T97M + 0.12)), kOut = E.out(prog(t, T97T, T97T + 0.32));
  let brN = mixPose({ to: [40 - base.brN.ang[0] * 1.0, -190] }, naBolsa, kIn);
  if (t >= T97T) brN = mixPose(naBolsa, mostra, kOut);
  const temPedra = t >= T97T + 0.02, x = 900;
  const dv = daviC({ x, y: CH6, s: 1.5, pose: { ...base, brN, tronco: base.tronco - 5 }, vento: 1, bolsaAbre: kIn * (1 - kOut), propN: temPedra ? (hx, hy) => pedraC(hx + 4, hy - 16, 0.6, 12) : null,
    rosto: { giro: 0.85, sobr: [0.7, -0.2], olhar: [0.5, t > T97T ? -0.1 : 0.5] } });
  L.push(atores(dv));
  L.push(primeiroPlano(8, { k: 1.9 }));
  const corre = (t - at(97)) * 520, ia = L.length - 2, A = ULT.dv;
  const kc = E.inOut(prog(t, T97T - 0.15, T97P + 0.25));
  return acabar(filmar(L.map((c, i) => (i !== ia && c.k > 0 ? { ...c, svg: `<g transform="translate(${f1(-corre * c.k)} 0)">${c.svg}</g>` } : c)), x + 60, lerp(A.cint[1] - 70, A.cint[1] - 150, kc), lerp(1.75, 1.55, kc)), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 98. "E arremessa com a atiradeira." ele firma o pé, gira a atiradeira por cima da cabeça e solta
// O braço que gira é o de trás (passa por trás da cabeça, nunca na frente do rosto); o da frente aponta para o alvo.
const T98S = pw(98, 'atiradeira') + 0.38;   // a pedra sai
const GIRA = { quadril: [-12, 14], tronco: -9, cab: 5, brN: { ang: [62, 78] }, peN: [-78, 0, 0], peT: [72, 0, 0] };
const SOLTA = { quadril: [30, 22], tronco: 26, cab: -8, brT: { to: [176, -238] }, brN: { ang: [-46, -14] }, peN: [-100, 0, 28], peT: [88, 0, 0] };
const voltas98 = (t) => { const p = prog(t, at(98), T98S); return 80 + 360 * 3.25 * (0.35 * p + 0.65 * p * p); };
P(at(98), T98S + 0.16, (t) => {
  const L = valeC(t, { foco: 'perto' });
  const x = 760, s = 1.15, solto = t >= T98S, RX = 150, RY = 46;
  const ar = radC(voltas98(Math.min(t, T98S)));
  const mao = [-46 + Math.sin(ar) * 20, -424 - Math.cos(ar) * 9];
  const chega = E.out(prog(t, at(98), at(98) + 0.25));
  let pose = mixPose(passo(0.2, { corre: true }), { ...GIRA, brT: { to: mao, dobra: 1 } }, chega);
  if (solto) pose = mixPose({ ...GIRA, brT: { to: mao, dobra: 1 } }, SOLTA, E.out(prog(t, T98S, T98S + 0.13)));
  const cordas = (hx, hy, ex, ey) => `<path d="M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey - 5)} M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey + 5)}" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey - 5)} M ${f1(hx)} ${f1(hy)} L ${f1(ex)} ${f1(ey + 5)}" stroke="#8A6440" stroke-width="2.8" stroke-linecap="round"/>`;
  // a atiradeira gira deitada, por cima da cabeça; o rastro do couro some atrás dela
  const funda = (hx, hy) => {
    if (solto) return atiradeiraC(60, false, 120)(hx, hy);
    let g = '';
    for (let k = 7; k >= 1; k--) { const a2 = radC(voltas98(t - k * 0.011)); g += `<ellipse cx="${f1(hx + Math.sin(a2) * RX)}" cy="${f1(hy + Math.cos(a2) * RY)}" rx="15" ry="8" fill="#8A6440" opacity="${r3(0.3 * (1 - k / 8))}"/>`; }
    const ex = hx + Math.sin(ar) * RX, ey = hy + Math.cos(ar) * RY;
    return g + cordas(hx, hy, ex, ey) + `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="17" ry="10" fill="#8A6440" ${stk(4)}/>` + pedraC(ex, ey - 3, 0.5);
  };
  const dvo = { x, y: CH6, s, pose };
  let pedra = '';
  if (solto) { const q = (t - T98S) / 0.16, p0 = doAtor(dvo, 190, -300); pedra = `<path d="M ${f1(p0[0] + q * 640)} ${f1(p0[1] - q * 30)} L ${f1(p0[0] + q * 900)} ${f1(p0[1] - q * 46)}" stroke="#A9A49A" stroke-width="12" stroke-linecap="round" opacity="0.5"/>` + pedraC(p0[0] + q * 900, p0[1] - q * 46, 0.6, q * 60); }
  L.push(atores(poC(t, at(98) + 0.05, x + 60, CH6, { n: 6, r: 44, seed: 4, vx: 120, op: 0.8 }) + daviC({ ...dvo, braco: 1.16, vento: 1 - chega, propT: funda, rosto: { giro: 0.8, sobr: [0.9, -0.3], olhar: [0.6, -0.1], abre: solto ? 0.5 : 0.14, boca: 'dentes' } }) + pedra));
  L.push(primeiroPlano(9));
  const p = prog(t, at(98), T98S + 0.16);
  return acabar(filmar(L, lerp(790, 860, p), lerp(590, 570, p), lerp(1.35, 1.6, E.in(p)), solto ? tremer(t, T98S, 8, 0.2) : [0, 0]), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ a pedra no ar: a câmera vai com ela e o vale passa borrado
const T99H = pw(99, 'acerta') + 0.1;   // a pedra acerta
const T99C = T99H - 0.55;              // corte para o rosto do gigante
P(T98S + 0.16, T99C, (t) => {
  const p = prog(t, T98S + 0.16, T99C), xw = lerp(900, 2300, p);
  const L = valeC(t, { tropas: false }).map((c) => (c.k > 0.05 ? { ...c, filtro: 'dcBlurX' } : c));
  L.push(atores(`<path d="M ${f1(xw - 330)} 596 Q ${f1(xw - 150)} 590 ${f1(xw - 10)} 600" stroke="#F4EBDD" stroke-width="16" stroke-linecap="round" fill="none" opacity="0.55"/><path d="M ${f1(xw - 200)} 604 L ${f1(xw - 20)} 604" stroke="#A9A49A" stroke-width="22" stroke-linecap="round" opacity="0.4"/>` + pedraC(xw, 600, 1.5, 8 + Math.sin(t * 40) * 6)));
  return acabar(filmar(L, xw - 80, 600, lerp(1.5, 1.9, p)), { sol: SOL6 });
});

// ================================================================ 99. "A pedra acerta o filisteu na testa." o rosto do gigante de perto; a pedra entra e a cabeça vai para trás
// a pedra presa na testa (coordenadas da cabeça): na pele, logo abaixo da aba do capacete
const naTesta = (giro) => { const cx = giro * 27; return `<ellipse cx="${f1(cx + 1)}" cy="-33" rx="15" ry="10" fill="#6A3E2A" opacity="0.55"/>` + pedraC(cx + 1, -34, 0.46, -8) + `<path d="M ${f1(cx - 15)} -28 l -8 5 M ${f1(cx + 17)} -28 l 8 4" stroke="#6A3E2A" stroke-width="3" stroke-linecap="round"/>`; };
const GX99 = 1180, GS99 = 1.35, GIRO99 = 0.5;
P(T99C, at(100), (t) => {
  const L = valeC(t, { foco: 'perto' });
  const hit = t >= T99H, k = hit ? E.out(prog(t, T99H, T99H + 0.14)) : 0, volta = hit ? E.inOut(prog(t, T99H + 0.18, T99H + 1.4)) : 0, rec = k * (1 - volta * 0.5);
  const pose = { ...POSE.firme, tronco: 4 - rec * 15, cab: -rec * 28, quadril: [-rec * 24, 0], brT: { to: [120 - rec * 20, -330] }, brN: { ang: [-10 - rec * 30, 14 - rec * 20] } };
  const desdem = t < T99H - 0.1;
  const gol = goliasC({ x: GX99, y: CH6 + 260, s: GS99, dir: -1, pose, propT: lancaG, propAtras: true, naTesta: hit ? naTesta : null,
    rosto: { giro: GIRO99, sobr: hit ? [-0.6, 0.9] : [0.95, -0.1], arreg: hit ? 1 : desdem ? 0 : 0.5, olhar: hit ? [0, -0.6 * volta] : [0.6, 0.1], abre: hit ? 0.6 - volta * 0.2 : 0.3, boca: hit ? 'o' : 'dentes' } });
  const C = ULT.gl.cab, alvo = [C[0] - (GIRO99 * 27 + 1) * 1.5 * GS99, C[1] - 34 * 1.5 * GS99];
  let pedra = '';
  if (!hit && t > T99C + 0.3) { const q = prog(t, T99C + 0.3, T99H), xx = lerp(alvo[0] - 760, alvo[0], q), yy = lerp(alvo[1] - 26, alvo[1], q); pedra = `<path d="M ${f1(xx - 230)} ${f1(yy - 8)} L ${f1(xx)} ${f1(yy)}" stroke="#A9A49A" stroke-width="15" stroke-linecap="round" opacity="0.45"/>` + pedraC(xx, yy, 0.8, 6); }
  L.push(atores(gol + pedra));
  const tr = tremer(t, T99H, 26, 0.5), kk = E.out(prog(t, T99H, T99H + 0.5)), p = prog(t, T99C, at(100));
  // a câmera fica presa no lugar onde a cabeça estava (para a cabeça ir para trás dentro do quadro)
  return acabar(filmar(L, 1000 + p * 24 + kk * 34, 350 - p * 10, lerp(1.42, 1.54, p) + kk * 0.1, tr), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 100. "E fica encravada." bem de perto: a pedra na testa, os olhos fechando
P(at(100), at(101), (t) => {
  const L = valeC(t, { foco: 'perto', tropas: false });
  const fecha = E.inOut(prog(t, seg(100) + 0.45, fim(100) + 0.4));
  const pose = { ...POSE.firme, tronco: -4 + fecha * 6, cab: -12 + fecha * 14, quadril: [-10 + fecha * 14, fecha * 10], brT: { to: [110, -330 + fecha * 40] }, brN: { ang: [-20, 0] } };
  L.push(atores(goliasC({ x: GX99, y: CH6 + 260, s: GS99, dir: -1, pose, naTesta,
    rosto: { giro: GIRO99, sobr: [-0.7, 0.8 - fecha * 0.6], arreg: 1 - fecha, olhar: [0, -0.8], piscar: fecha, abre: 0.5 - fecha * 0.25, boca: 'o' } })));
  const C = ULT.gl.cab, p = prog(t, at(100), at(101));
  return acabar(filmar(L, C[0] - 16, C[1] + 26, lerp(2.5, 3.1, E.out(p))), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 101. "O gigante cai com o rosto no chão." o vale aberto: ele balança, os joelhos cedem e ele tomba para a frente
const T101Q = pw(101, 'cai') - 0.25, T101B = pw(101, 'chão') - 0.02;   // começa a tombar; bate no chão
P(at(101), at(102), (t) => {
  const L = valeC(t, {});
  const gx = 1330, gs = 0.92;
  const bal = Math.sin((t - at(101)) * 7) * 2.2 * (1 - prog(t, T101Q - 0.1, T101Q + 0.1));
  const q = prog(t, T101Q, T101B), cai = q * q * (0.35 + 0.65 * q), caido = t >= T101B;
  const quica = caido ? Math.sin(prog(t, T101B, T101B + 0.3) * Math.PI) * -3 * (1 - prog(t, T101B, T101B + 0.3)) : 0;
  const pose = mixPose({ ...POSE.firme, tronco: -2, cab: 8, brT: { ang: [10, 30] }, brN: { ang: [-12, 4] } }, { quadril: [0, 8], tronco: 6, cab: 14, brT: { ang: [60, 80] }, brN: { ang: [50, 70] }, peN: [-30, 0, 30], peT: [20, 0, 30] }, E.out(q));
  const gol = goliasC({ x: gx, y: CH6 - 20, s: gs, dir: -1, pose, rot: bal + cai * 88 + quica, naTesta, semDardo: false, sombra: !caido, sombraK: 1.5 + cai * 1.5, sombraDx: -cai * 300,
    rosto: { giro: 0.7, piscar: 1, sobr: [-0.4, 0.2], abre: 0.25, boca: 'o' } });
  // a lança escapa da mão e cai para o outro lado
  const lq = prog(t, T101Q - 0.25, T101B + 0.1), lang = -3 + 96 * lq * lq;
  const lan = `<g transform="translate(${f1(gx + 60)} ${f1(CH6 - 20)}) rotate(${f1(lang)}) scale(${gs * 1.1})">${lancaC({ grossa: true, emb: 0, cima: 760 })(0, 0)}</g>`;
  const dx = 560;
  const dav = daviC({ x: dx, y: CH6 - 20, s: 0.7, pose: mixPose(SOLTA, { ...POSE.pe, brT: { ang: [10, 30] }, tronco: 3 }, E.inOut(prog(t, at(101), at(101) + 0.9))), propT: atiradeiraC(6, false, 110), rosto: { giro: 0.8, sobr: [0.3, 0.1], olhar: [0.5, caido ? 0.5 : 0] } });
  const po = poC(t, T101B, gx - 520, CH6 - 10, { n: 16, r: 110, seed: 3, abre: 2.6, sobe: 60, dur: 2.2, op: 0.9 }) + poC(t, T101B + 0.05, gx - 250, CH6 - 10, { n: 10, r: 90, seed: 5, abre: 2.2, dur: 1.8, op: 0.8 });
  L.push(atores(lan + dav + gol + po));
  L.push(primeiroPlano(10));
  const tr = tremer(t, T101B, 38, 0.9), p = prog(t, at(101), at(102));
  return acabar(filmar(L, lerp(1000, 940, E.inOut(p)), lerp(600, 620, p), lerp(1.12, 1.0, E.out(p)), tr), { sol: SOL6 });
}, '1 Samuel 17:49');

// ================================================================ 102 a 107: depois da pedra (1 Samuel 17:50-52)
const GXC = 1330, GSC = 0.92;
const CAIDO = { quadril: [0, 8], tronco: 6, cab: 14, brT: { ang: [60, 80] }, brN: { ang: [50, 70] }, peN: [-30, 0, 30], peT: [20, 0, 30] };
const golCaido = (o = {}) => goliasC({ x: GXC, y: CH6 - 20, s: GSC, dir: -1, pose: CAIDO, rot: 88, naTesta, sombra: false, rosto: { giro: 0.7, piscar: 1, boca: 'reta' }, ...o });
const lancaChao = `<g transform="translate(${GXC + 60} ${CH6 - 20}) rotate(93) scale(${GSC * 1.1})">${lancaC({ grossa: true, emb: 0, cima: 760 })(0, 0)}</g>`;
// 102. "Sem espada na mão, com uma atiradeira e uma pedra, Davi derrubou o filisteu."
Pl(at(102), at(103), {
  set: (t) => valeC(t, {}),
  at: (t) => lancaChao + daviC({ x: 560, y: CH6 - 20, s: 0.7, pose: { ...POSE.pe, tronco: 3 + Math.sin(t * 3) * 1.2, brT: { ang: [10, 30] } }, propT: atiradeiraC(6 + Math.sin(t * 2) * 5, false, 110), vento: 0.4, rosto: { giro: 0.8, olhar: [0.5, 0.5], sobr: [0.3, 0.1] } }) + golCaido() + poC(t, at(102) - 1.6, GXC - 420, CH6 - 10, { n: 10, r: 110, seed: 3, abre: 2.6, sobe: 60, dur: 3.4, op: 0.5 }),
  cam: (t, p) => { const k = E.inOut(prog(t, at(102), pw(102, 'atiradeira'))); return [lerp(940, 640, k), lerp(620, 700, k), lerp(1.0, 1.9, k)]; }, pp: 10,
}, '1 Samuel 17:50');
// 103. "Ele corre, sobe em cima do gigante, tira a espada da bainha do próprio Golias, e acaba com ele usando a arma dele."
const T103S = pw(103, 'sobe') - 0.3, T103T = pw(103, 'tira') - 0.3, T103A = pw(103, 'acaba') - 0.45;
Pl(at(103), T103S, {
  set: (t) => valeC(t, {}),
  at: (t, p, u) => { const ph = u * 2.5, x = Math.min(400, 0 + ph * porCiclo(118, 0.8, 0.36) * 0.8); return lancaChao + golCaido() + daviC({ x, y: CH6 - 10, s: 0.8, pose: passo(ph, { corre: true }), vento: 1, rosto: { giro: 0.8, sobr: [0.8, -0.1] } }); },
  cam: (t, p) => [ULT.dv.cab[0] + 200, 720, 1.25], pp: 9,
}, '1 Samuel 17:51');
// a subida: agacha (antecipação), salta em arco com as pernas recolhidas, pousa amortecendo em cima das costas do gigante e se ergue
// ele corre pela frente do gigante caído e sobe com um passo: os pés pisam DENTRO da silhueta das costas, com sombra de contato
const SOBE_X0 = 730, SOBE_Y0 = CH6 + 36, EM_CIMA = [880, CH6 - 78];
const sombraPe = (op) => `<ellipse cx="${EM_CIMA[0] + 4}" cy="${EM_CIMA[1] + 6}" rx="74" ry="13" fill="#201018" opacity="${r3(0.3 * op)}"/>`;
const S_AGACHA = { quadril: [0, 44], tronco: 24, cab: -6, brN: { ang: [-46, 10] }, brT: { ang: [-36, 20] }, peN: [-26, 0, 0], peT: [30, 0, 0] };
const S_AR = { quadril: [0, 30], tronco: 14, cab: -4, brN: { ang: [70, 120] }, brT: { ang: [50, 100] }, peN: [34, -8, 10], peT: [-30, -4, 40] };
const S_POUSO = { quadril: [0, 46], tronco: 20, cab: 4, brN: { ang: [40, 80] }, brT: { ang: [-30, 30] }, peN: [-22, 0, 0], peT: [30, 0, 0] };
const S_EMPE = { ...POSE.firme, brN: { ang: [8, 26] }, brT: { ang: [-8, 14] } };
Pl(T103S, T103T, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => {
    const a = T103S, sai = a + 0.18, cai = a + 0.5, k = prog(t, sai, cai), arco = Math.sin(k * Math.PI) * 52;
    const pose = poseKf(t, [[a, passo(0.2, { corre: true })], [sai, S_AGACHA, E.out], [lerp(sai, cai, 0.45), S_AR, E.inOut], [cai, S_AR], [cai + 0.12, S_POUSO, E.out], [cai + 0.5, S_EMPE, E.inOut]]);
    return lancaChao + golCaido() + sombraPe(k) + daviC({ x: lerp(SOBE_X0, EM_CIMA[0], E.sine(k)), y: lerp(SOBE_Y0, EM_CIMA[1], E.out(k)) - arco, s: 0.8, sombra: false, vento: 0.6 * Math.sin(k * Math.PI), pose, rosto: { giro: 0.75, olhar: [0.5, 0.7], sobr: [0.8, -0.1] } });
  },
  cam: [[820, 740, 1.36], [880, 730, 1.46]],
}, '1 Samuel 17:51');
const espadaG = (ang) => espadaC(ang, 250);
Pl(T103T, T103A, {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const desce = E.inOut(prog(t, T103T, T103T + 0.4)), k = E.inOut(prog(t, T103T + 0.5, pw(103, 'bainha') + 0.25)), d = desce * (1 - k);
    return lancaChao + golCaido({ semEspada: true }) + sombraPe(1) + daviC({ x: EM_CIMA[0], y: EM_CIMA[1], s: 0.8, sombra: false, pose: { ...POSE.firme, quadril: [0, d * 26], tronco: lerp(2, 34, d) - k * 4, cab: d * 8, brN: { to: [lerp(60, 118, Math.max(d, k)), lerp(-150, -60, d) - k * 250], dobra: 1 }, brT: { ang: [lerp(-8, 40, d) - k * 30, lerp(14, 70, d) - k * 30] } }, propN: desce > 0.9 ? espadaG(lerp(150, 6, k)) : null, rosto: { giro: 0.75, olhar: [0.5, lerp(0.8, -0.3, k)], sobr: [0.8, -0.1], boca: 'dentes', abre: 0.2 * k } }); },
  cam: [[880, 730, 1.46], [900, 690, 1.55]],
}, '1 Samuel 17:51');
// em silhueta contra o sol; a câmera sobe para o céu antes do golpe (sem sangue, sem mostrar)
P(T103A, at(104), (t) => {
  const p = prog(t, T103A, at(104)), k = E.inOut(prog(t, T103A, pw(103, 'acaba') + 0.1)), desce = E.inOut(prog(t, pw(103, 'arma') - 0.5, pw(103, 'arma') - 0.2));
  const L = valeC(t, { ceu: 'dcCeuTarde', sol: [1060, 330], tropas: false });
  const a = golCaido({ semEspada: true }) + daviC({ x: EM_CIMA[0], y: EM_CIMA[1], s: 0.8, sombra: false, pose: { ...POSE.firme, tronco: lerp(-2, -8, k) + desce * 20, brN: { to: [lerp(124, 60, k) + desce * 60, lerp(-300, -420, k) + desce * 120], dobra: 1 }, brT: { to: [lerp(140, 80, k) + desce * 60, lerp(-276, -400, k) + desce * 120], dobra: 1 } }, propN: espadaG(lerp(8, -14, k) + desce * 50), rosto: { giro: 0.75 } });
  L.push(camada(1, a, 'dcSilhueta'));
  const sobe = E.inOut(prog(t, pw(103, 'usando') - 0.3, pw(103, 'arma') - 0.25));
  return acabar(filmar(L, EM_CIMA[0], lerp(640, 40, sobe), lerp(1.25, 1.4, p)), { sol: [960, lerp(380, 700, sobe), 900, 0.6], tom: '#F08A3C', tomOp: 0.4 });
}, '1 Samuel 17:51');
// 104. "Do outro lado do vale, os filisteus veem que o campeão deles está morto."
const FIL_F = [[560, 1.2, 0, 0.62, 30], [900, 1.3, 1, 0.7, 44], [1240, 1.2, 2, 0.66, 34], [1560, 1.26, 3, 0.62, 40]];
Pl(at(104), at(105), {
  set: (t) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => fileiraFil(t, FIL_F, { medo: E.out(prog(t, pw(104, 'veem') - 0.2, pw(104, 'veem') + 0.4)) }),
  cam: [[1000, 560, 1.36], [1060, 550, 1.6]],
}, '1 Samuel 17:51');
// 105. "E fogem."
Pl(at(105), at(106), {
  set: (t, p, u) => valeC(t, { fuga: Math.min(1, u * 0.6) }),
  at: (t, p, u) => { let s = ''; FIL_F.forEach(([x, k, i], n) => { const ph = u * 2.5 + n * 0.3; s += soldadoFilC({ x: x + ph * porCiclo(118, 0.8, 0.36) * 0.8 - n * 80, y: 930 + n * 8, s: 0.8, pose: passo(ph, { corre: true }), rosto: { giro: 0.8, arreg: 0.9, boca: 'o', abre: 0.5, sobr: [-0.5, 0.8] } }, i); }); return s; },
  cam: (t, p, u) => [1100 + u * 160, 590, 1.05], pp: 5,
}, '1 Samuel 17:51');
// 106. "Os homens de Israel e de Judá dão o grito de guerra." lanças para o alto
Pl(at(106), at(107), {
  set: (t, p) => valeC(t, { foco: 'perto', tropas: false }),
  at: (t, p) => { const k = EZ.over(prog(t, pw(106, 'grito') - 0.3, pw(106, 'grito'))); return fileiraIsr(t, ISR_F, { olhar: [0.8, 0], abre: (n) => k * (0.55 + Math.sin(t * 10 + n) * 0.25), rosto: { boca: 'dentes', sobr: [0.8, 0] }, pose: { tronco: 4, brT: { to: [70, -250 - k * 150] }, brN: { ang: [k * 24, 24 + k * 100] } } }); },
  cam: (t, p) => [900, 540, lerp(1.3, 1.42, p), tremer(t, pw(106, 'grito') - 0.05, 8, 0.5)],
}, '1 Samuel 17:52');
// 107. "O mesmo exército que fugia de medo agora corre atrás dos filisteus, até a entrada de Gate."
const T107G = pw(107, 'até') - 0.3;
Pl(at(107), T107G, {
  set: (t, p, u) => valeC(t, { grito: Math.min(1, u * 0.35), fuga: 1 }),
  at: (t, p, u) => { let s = ''; for (let i = 0; i < 6; i++) { const ph = u * 1.9 + i * 0.37, x = -900 + i * 230 + u * 1.9 * porCiclo(118, 0.9, 0.36) * 0.8; s += soldadoIsrC({ x, y: 920 + (i % 3) * 12, s: 0.9, pose: { ...passo(ph, { corre: true }), brT: { to: [100, -290] } }, propT: lancaC({ ang: 16, emb: 250, cima: 330 }), propAtras: true, rosto: { giro: 0.8, abre: 0.5, boca: 'dentes', sobr: [0.8, 0] } }, i); } return s; },
  cam: (t, p, u) => [-250 + u * 1.9 * porCiclo(118, 0.9, 0.36) * 0.8, 600, lerp(1.15, 1.05, p)],
}, '1 Samuel 17:52');
const gateC = (t, u) => { const L = ceuC({ ceu: 'dcCeuTarde', sol: [1500, 420] });
  L.push(camada(0.1, memo('serra1', () => serras(11, 520, 110, '#B9B7C6') + serras(12, 570, 80, '#C9C1BE'))));
  L.push(camada(0.5, memo('gate', () => `<clipPath id="dcClipGate"><rect x="900" y="360" width="1800" height="340"/></clipPath><g clip-path="url(#dcClipGate)">` + muro(900, 360, 2700, 700, MURO, 13, 60) + `</g>` + `<rect x="900" y="360" width="1800" height="340" fill="none" ${stk(6)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<rect x="${900 + i * 150}" y="320" width="90" height="46" fill="#E2CBB0" ${stk(5)}/>`).join('') + `<rect x="1560" y="250" width="480" height="450" fill="#D9C2A6" ${stk(6)}/><path d="M 1680 700 L 1680 500 Q 1800 400 1920 500 L 1920 700 Z" fill="#2A1D18" ${stk(6)}/>` + [0, 1, 2, 3].map((i) => `<rect x="${1560 + i * 130}" y="206" width="90" height="48" fill="#D9C2A6" ${stk(5)}/>`).join('') + `<rect x="-3000" y="560" width="8000" height="160" fill="url(#dcNevoa)" opacity="0.5"/>`)));
  L.push(camada(0.8, tropaLonge(1250 + u * 60, 1800, () => 742, 26, 7, 1, { h: 40, pulo: t * 11, dx: (i) => u * (30 + i * 4) }) + tropaLonge(-200 + u * 170, 900 + u * 170, () => 760, 30, 5, 0, { h: 44, pulo: t * 10, inclina: 18 })));
  L.push(atores(memo('terrenoG', () => terreno(33, 700, {}))));
  return L; };
P(T107G, at(108), (t) => { const p = prog(t, T107G, at(108)); return acabar(filmar(gateC(t, t - T107G), lerp(1150, 1500, E.out(p)), lerp(560, 520, p), lerp(0.95, 1.2, E.out(p))), { sol: [1500, 420, 900, 0.5], tom: '#F08A3C', tomOp: 0.3 }); }, '1 Samuel 17:52');
