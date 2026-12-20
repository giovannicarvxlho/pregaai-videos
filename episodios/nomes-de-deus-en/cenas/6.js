// Bloco 6: o 4º nome, "o Senhor é minha bandeira" (parte 6 do roteiro, frases 43 a 51; Êxodo 17:8-15).
// Poeira e pontas de lança no horizonte; os amalequitas correndo para o ataque; Josué de espada e escudo; Moisés subindo
// a colina com Arão e Hur atrás; Moisés de costas olhando o vale; a batalha que muda com os braços dele (erguidos: Israel
// avança; abaixados: os amalequitas avançam), sem sangue e sem ninguém caindo; os braços cansados; a pedra, Arão e Hur
// segurando as mãos dele; a silhueta dos três no pôr do sol; Israel comemorando; o altar de pedras; o cartão do 4º nome;
// e de novo o altar, com a placa do nome, a câmera fechando.
const BLOCO_6 = (() => {
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // armas, no traço de tinta (coordenadas locais, mão em (0, 0))
  const lancaSvg = `<line x1="0" y1="80" x2="0" y2="-200" ${stk(15)}/><line x1="0" y1="80" x2="0" y2="-200" stroke="#8A5A33" stroke-width="7" stroke-linecap="round"/><path d="M -13 -196 L 0 -246 L 13 -196 Z" fill="#C9CCD2" ${stk(4.5)}/>`;
  const espadaSvg = `<rect x="-11" y="-190" width="22" height="170" rx="4" fill="#D9DCE2" ${stk(5)}/><path d="M 0 -186 L 0 -30" stroke="#FFFFFF" stroke-width="4" opacity="0.6"/><rect x="-36" y="-24" width="72" height="16" rx="6" fill="#C9A45A" ${stk(4.5)}/><rect x="-9" y="-10" width="18" height="34" rx="5" fill="#5A3A22" ${stk(4)}/>`;
  const escudoSvg = `<ellipse cx="0" cy="0" rx="58" ry="74" fill="#8A6A44" ${stk(6)}/><ellipse cx="0" cy="0" rx="44" ry="58" fill="none" stroke="#6B4E30" stroke-width="5"/><circle r="13" fill="#C9A45A" ${stk(4)}/>`;
  const naMaoFixo = (svg, rot = 0, k = 1) => (x, y) => G(x, y, k, svg, rot);
  // soldado leve (figP) com lança e escudo. o: bracos (0 a 1), bob, flip (olha para a esquerda), sil
  function soldado(x, y, s, c, t, o = {}) {
    const b = o.bracos || 0, fl = o.flip ? -1 : 1, bob = o.bob || 0;
    const mao = (sd) => { const a = ((20 + b * 140) * PI) / 180; return [sd * (46 + Math.sin(a) * 60), -172 + Math.cos(a) * 74]; };
    const [rx, ry] = mao(1), [lx, ly] = mao(-1), tr = `translate(${f1(x)} ${f1(y + bob)}) scale(${r3(s * fl)} ${r3(s)})`;
    const cor = (g) => (o.sil ? g.replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${o.sil}"`).replace(/stroke="#8A5A33"/g, `stroke="${o.sil}"`) : g);
    const lanca = `<g transform="${tr}">${G(rx, ry, 0.62, cor(lancaSvg), 8)}</g>`, escudo = `<g transform="${tr}">${G(lx - 4, ly + 10, 0.55, cor(escudoSvg))}</g>`;
    return lanca + figP(x, y, s, c, t, { bracos: b, bob, olhar: 0.8, flip: o.flip, boca: o.boca || 0, sil: o.sil }) + escudo;
  }
  // os dois exércitos frente a frente, com a linha da frente em F (Israel à esquerda, os amalequitas à direita).
  // fileiras: [y, s, n]; o.gap; o.sil (só os do fundo); o.ganha (-1 a 1: quem empurra; muda o ímpeto)
  function batalha(t, F, o = {}) {
    let s = '';
    const fil = o.fileiras || [[780, 0.42, 6], [840, 0.5, 6], [900, 0.58, 5]];
    fil.forEach(([y, sc, n], f) => {
      [-1, 1].forEach((lado) => {
        for (let j = 0; j < n; j++) {
          const i = f * 20 + j + (lado > 0 ? 7 : 0), ph = i * 1.37 + f, gp = (o.gap || 105) * sc / 0.5;
          const golpe = Math.abs(Math.sin(t * 4.2 + ph)), forca = 1 + 0.6 * (o.ganha || 0) * -lado;
          const x = F + lado * (55 * sc / 0.5 + j * gp + (f % 2) * gp * 0.4) - lado * golpe * 16 * forca;
          s += soldado(x, y, sc, lado < 0 ? POVO(i) : GUERREIRO(i), t, { bracos: 0.3 + 0.45 * golpe, bob: -golpe * 5 * sc, flip: lado > 0, boca: golpe > 0.6 ? 0.5 : 0, sil: f === 0 ? o.silFundo : null });
        }
      });
      // poeira na linha da frente
      for (let k = 0; k < 2; k++) { const ph = (t * 0.9 + k * 0.5 + f * 0.3) % 1; s += puff(F + Math.sin(t * 2 + f + k) * 30, y - 10 - ph * 40, (30 + 50 * ph) * sc / 0.5, 0.5 * (1 - ph), t, f * 3 + k, '#E8D6B4'); }
    });
    return s;
  }
  // colina em forma de sino: topo em (xt, yt), base com meia largura hw no chão gy
  const colinaY = (x, xt, yt, hw, gy) => yt + (gy - yt) * (1 - Math.cos(PI * Math.min(1, Math.abs(x - xt) / hw))) / 2;
  function colina(xt, yt, hw, gy, cor = '#CFA878') {
    let d = '';
    for (let x = xt - hw; x <= xt + hw; x += 20) d += `${d ? ' L' : 'M'} ${f1(x)} ${f1(colinaY(x, xt, yt, hw, gy))}`;
    return `<path d="${d} L ${f1(xt + hw)} ${f1(gy + 600)} L ${f1(xt - hw)} ${f1(gy + 600)} Z" fill="${cor}"/><path d="${d}" fill="none" ${stk(6)}/><path d="M ${f1(xt - hw * 0.45)} ${f1(colinaY(xt - hw * 0.45, xt, yt, hw, gy) + 30)} q 60 -10 120 6 M ${f1(xt + hw * 0.2)} ${f1(colinaY(xt + hw * 0.2, xt, yt, hw, gy) + 40)} q 50 -8 100 4" fill="none" stroke="${shade(cor, 0.8)}" stroke-width="5" stroke-linecap="round"/>`;
  }
  // a vara de Deus em pé na mão (ângulo fixo em relação ao corpo)
  const varaMao = (rot = 0) => naMaoFixo(vara(), rot, 0.8);
  // pedra para Moisés sentar (Êx 17:12): base em (x, y), topo a h acima
  const pedra = (x, y, w, h) => `<path d="M ${f1(x - w / 2)} ${f1(y)} C ${f1(x - w / 2 - 10)} ${f1(y - h * 0.7)} ${f1(x - w * 0.3)} ${f1(y - h)} ${f1(x)} ${f1(y - h)} C ${f1(x + w * 0.32)} ${f1(y - h)} ${f1(x + w / 2 + 12)} ${f1(y - h * 0.65)} ${f1(x + w / 2)} ${f1(y)} Z" fill="#9A8A72" ${stk(6)}/><path d="M ${f1(x - w * 0.25)} ${f1(y - h * 0.82)} q ${f1(w * 0.2)} -14 ${f1(w * 0.4)} -4" fill="none" stroke="#C9B89A" stroke-width="7" stroke-linecap="round" opacity="0.7"/>`;
  const cansado = (t, o = {}) => ({ blink: piscar(t, 4), lid: 0.4, sweat: 1, curve: -0.35, brow: [[-0.5, 0.35], [-0.5, 0.35]], ...o });

  // ------------------------------------------------------------------ frase 43: "O quarto nome nasce numa batalha."
  function scPoeira(t) {
    const t0 = LIMITES[5], tB = pw(43, 'battle'), tF = at(44), k = E.out(prog(t, t0, tF));
    let s = deserto(t, { hora: 'dia', y: 620, seed: 61, pedras: false });
    // pontas de lança subindo atrás do horizonte, e a poeira na frente delas
    const r = rng(43);
    for (let i = 0; i < 16; i++) { const x = 1280 + i * 26 + r() * 14, h = (34 + r() * 34) * k, y = 628 + Math.sin(t * 6 + i) * 2; s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x)}" y2="${f1(y - h)}" stroke="#3A2C24" stroke-width="4.5"/><path d="M ${f1(x - 6)} ${f1(y - h)} L ${f1(x)} ${f1(y - h - 14)} L ${f1(x + 6)} ${f1(y - h)} Z" fill="#3A2C24"/>`; }
    for (let i = 0; i < 9; i++) { const ph = (t * 0.5 + i / 9) % 1; s += puff(1250 + i * 55, 636 - ph * 40, (50 + 50 * ph) * (0.7 + 0.6 * k), 0.9 * (1 - ph * 0.5), t, i, '#D9BE94'); }
    const z = kf(t, [[t0, 1.0], [tB - 0.15, 1.35], [tB + 0.15, 1.6, EZ.snap], [tF, 1.66]]), cx = kf(t, [[t0, 960], [tB - 0.15, 1300], [tF, 1440]]), cy = kf(t, [[t0, 560], [tB - 0.15, 600], [tF, 610]]);
    const [tx, ty] = tremor(t, tB, 8, 0.3);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 44: os amalequitas atacam em Refidim; Josué vai lutar (Êx 17:8-9)
  function scAtaque(t) {
    const t0 = at(44), tF = pw(44, 'joshua'), u = t - t0;
    let s = deserto(t, { hora: 'dia', y: 600, seed: 62, pedras: false });
    // os de trás correndo, menores
    for (let f = 0; f < 2; f++) for (let j = 0; j < 7; j++) {
      const i = 40 + f * 10 + j, sc = 0.36 + f * 0.08, x = 1500 + j * 120 + f * 50 - (230 + f * 30) * u, y = 740 + f * 50, ph = i * 1.9;
      s += soldado(x, y, sc, GUERREIRO(i), t, { bracos: 0.55 + 0.2 * Math.sin(t * 5 + ph), bob: -Math.abs(Math.sin(t * 9 + ph)) * 10 * sc, flip: true });
    }
    for (let k = 0; k < 6; k++) { const ph = (t * 1.1 + k / 6) % 1; s += puff(1700 + k * 90 - 230 * u + ph * 120, 780 - ph * 20, 40 + 60 * ph, 0.6 * (1 - ph), t, k, '#E6D2AE'); }
    // três na frente, de corpo inteiro, gritando
    [[1240, 960, 0.86, 1], [1560, 920, 0.74, 2], [1880, 890, 0.66, 5]].forEach(([x0, y, sc, i], j) => {
      const x = x0 - 260 * u;
      s += fig({ x, y, s: sc, c: GUERREIRO(i), t, walk: t * 8 + j, lean: -7,
        face: { blink: 0, look: [-0.8, 0], brow: [[0.7, 0], [0.7, 0]], open: 0.45 + 0.2 * Math.sin(t * 7 + j), curve: -0.2 },
        armR: { to: [150, -330], hand: 'fist', prop: naMaoFixo(lancaSvg, -14, 1) }, armL: { to: [-120, -220], hand: 'fist', prop: naMaoFixo(escudoSvg, 0, 0.9), front: true } }).tudo;
    });
    const p = E.inOut(prog(t, t0, tF));
    return quadro(olhar(s, lerp(1320, 980, p), lerp(640, 660, p), lerp(1.2, 1.1, p)), { vig: 1.1 });
  }
  function scJosue(t) {
    const t0 = pw(44, 'joshua'), tL = pw(44, 'fight'), tF = at(45), up = E.inOut(prog(t, tL - 0.3, tL + 0.15));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 63, pedras: false });
    for (let j = 0; j < 8; j++) s += soldado(560 + j * 120, 770, 0.48, POVO(j + 3), t, { bracos: 0.35 + 0.3 * up, bob: -Math.abs(Math.sin(t * 3 + j)) * 3 });
    s += fig({ x: 960, y: 960, s: 0.9, c: JOSUE, t, tilt: -4 * up,
      face: { blink: piscar(t, 6), look: [0.5, -0.1], brow: [[0.6, 0.1], [0.6, 0.1]], open: 0.5 * up, curve: 0.1 },
      armR: { to: kf2(up, [[0, [110, -170]], [0.5, [200, -290]], [1, [150, -440]]]), hand: 'fist', prop: naMaoFixo(espadaSvg, lerp(30, 0, up), 1) }, armL: { to: [-130, -220], hand: 'fist', front: true, prop: naMaoFixo(escudoSvg, 0, 1) } }).tudo;
    const p = E.inOut(prog(t, t0, tF + 0.2));
    return quadro(olhar(s, 960, lerp(640, 600, p), lerp(1.12, 1.42, p) + 0.04 * EZ.snap(prog(t, tL, tL + 0.2))), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 45: Moisés sobe a colina com a vara de Deus (Êx 17:9-10)
  const CS = { xt: 1480, yt: 440, hw: 900, gy: 1000 };
  function scSobe(t) {
    const t0 = at(45), tV = pw(45, 'staff'), tF = at(46), u = E.inOut(prog(t, t0, tF + 0.4));
    let s = deserto(t, { hora: 'dia', y: 640, seed: 64, pedras: false });
    // lá embaixo no vale, à esquerda, a batalha pequena
    s += batalha(t, 380, { fileiras: [[760, 0.2, 4], [790, 0.23, 4]] });
    s += colina(CS.xt, CS.yt, CS.hw, CS.gy);
    const ergue = E.inOut(prog(t, tV - 0.2, tV + 0.3));
    [[ARAO, -360, 3], [HUR, -180, 5], [MOISES, 0, 1]].forEach(([c, dx, sd]) => {
      const x = lerp(820, 1340, u) + dx, y = colinaY(x, CS.xt, CS.yt, CS.hw, CS.gy) + 4, ehM = c === MOISES;
      s += fig({ x, y, s: 0.6, c, t, walk: u < 0.98 ? t * 4 + sd : null, lean: 6, face: { blink: piscar(t, sd), look: [0.7, -0.2], lid: 0.15 },
        armR: ehM ? { to: L2([86, -170], [140, -300], ergue), hand: 'fist', prop: varaMao(0) } : { to: [92, -150] }, armL: { to: [-90, -150] } }).tudo;
    });
    return quadro(olhar(s, lerp(980, 1060, u), lerp(680, 600, u), lerp(1.2, 1.0, u)), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 46: "Aí aconteceu uma coisa estranha." Moisés de costas, o vale lá embaixo
  function scEstranha(t) {
    const t0 = at(46), tF = at(47), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'dia', y: 520, seed: 65, pedras: false });
    s += batalha(t, 960 + 30 * Math.sin(t * 0.8), { fileiras: [[700, 0.2, 5], [730, 0.23, 5], [760, 0.26, 4]] });
    s += `<path d="M -600 1500 L -600 1010 Q 300 930 960 950 Q 1600 940 2520 1010 L 2520 1500 Z" fill="#CFA878" ${stk(6)}/>`;
    const m = costas({ x: 760, y: 1060, s: 1.0, c: MOISES, t, tilt: 6 * Math.sin(PI * prog(t, pw(46, 'something'), tF)), armR: { to: [86, -170], hand: 'fist', prop: varaMao(0) }, armL: { to: [-90, -150] } });
    s += m.tudo;
    return quadro(olhar(s, lerp(860, 960, p), lerp(640, 620, p), lerp(1.0, 1.22, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 47: mãos erguidas, Israel vence; mãos baixas, os amalequitas vencem (Êx 17:11)
  const C47 = { xt: 330, yt: 520, hw: 700, gy: 960 };
  const T47 = () => ({ m: pw(47, 'hands'), e: pw(47, 'up'), i: pw(47, 'israel'), q: pw(47, 'when'), b: pw(47, 'lowered'), a: pw(47, 'amalekites'), f: at(48) });
  // braço de Moisés (direito; o esquerdo é o espelho): sobe em "erguidas", desce em "abaixava" (contorna o ombro)
  const braco47 = (t, T) => kf2(t, [[at(47), [140, -240]], [T.m - 0.1, [140, -240]], [T.e, [200, -320]], [T.e + 0.3, [150, -440]], [T.b - 0.1, [150, -440]], [T.b + 0.15, [200, -320]], [T.b + 0.45, [120, -190]]]);
  // a linha da frente acompanha os braços: avança para a direita (Israel) e depois volta para a esquerda
  const frente47 = (t, T) => kf(t, [[T.i - 0.3, 1300], [T.q - 0.1, 1540], [T.a - 0.2, 1520], [T.f, 1100]]);
  function campo47(t) {
    const T = T47();
    let s = deserto(t, { hora: 'dia', y: 600, seed: 66, pedras: false });
    s += colina(C47.xt, C47.yt, C47.hw, C47.gy);
    const R = braco47(t, T), up = clamp((-R[1] - 240) / 200);
    s += fig({ x: C47.xt, y: C47.yt + 4, s: 0.55, c: MOISES, t, tilt: -4 * up, face: { blink: piscar(t, 3), look: [0.7, 0.45], lid: 0.1, open: 0.2 * up },
      armR: { to: R, hand: 'fist', prop: varaMao(0) }, armL: { to: [-R[0], R[1]], hand: 'fist' } }).tudo;
    const F = frente47(t, T), ganha = clamp((F - 1300) / 220, -1, 1);
    s += batalha(t, F, { ganha });
    return s;
  }
  function scErguidas(t) {
    const T = T47();
    const p = E.inOut(prog(t, T.i - 0.3, T.i + 0.4));
    return quadro(olhar(campo47(t), lerp(lerp(470, 500, prog(t, at(47), T.i)), 1060, p), lerp(470, 600, p), lerp(1.45, 1.0, p)), { vig: 1.1 });
  }
  function scAbaixa(t) {
    const T = T47();
    const p = E.inOut(prog(t, T.a - 0.25, T.a + 0.35));
    return quadro(olhar(campo47(t), lerp(480, 1180, p), lerp(480, 720, p), lerp(1.4, 1.22, p) + 0.06 * prog(t, T.a + 0.35, T.f)), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 48: "Só que braço cansa." Os braços tremem e caem
  function scCansa(t) {
    const t0 = at(48), tC = pw(48, 'heavy'), tF = at(49);
    const fad = prog(t, t0, tC), cai = E.inOut(prog(t, tC - 0.05, tC + 0.5));
    const tr = Math.sin(t * 23) * 6 * fad + Math.sin(t * 31) * 3 * fad;
    const R = kf2(cai, [[0, [150 + tr, -440 + 12 * fad + tr]], [0.5, [205, -310]], [1, [140, -200]]]);
    let s = deserto(t, { hora: 'tarde', y: 640, seed: 67, solX: 1520, solY: 420, pedras: false });
    s += `<path d="M -600 1500 L -600 1000 Q 400 960 960 975 Q 1500 965 2520 1000 L 2520 1500 Z" fill="#C79A6A" ${stk(6)}/>`;
    s += fig({ x: 960, y: 1000, s: 0.9, c: MOISES, t, tilt: -5 * (1 - cai) + 6 * cai, lean: 3 * cai,
      face: cansado(t, { look: [0.3, -0.5 + 0.8 * cai], open: 0.3 + 0.15 * Math.abs(Math.sin(t * 3)), blink: cai > 0.5 ? 0.7 : piscar(t, 4) }),
      armR: { to: R, hand: 'fist', prop: varaMao(0) }, armL: { to: [-R[0], R[1]], hand: 'fist' } }).tudo;
    const z = kf(t, [[t0, 1.25], [tC, 1.6], [tC + 0.4, 1.5, EZ.snap], [tF, 1.55]]), cy = kf(t, [[t0, 600], [tC, 560], [tF, 640]]);
    return quadro(olhar(s, 960, cy, z), { vig: 1.25 });
  }

  // ------------------------------------------------------------------ frase 49: Arão e Hur seguram as mãos dele até o pôr do sol (Êx 17:12)
  // os três: Moisés sentado na pedra, Arão e Hur chegando e segurando as mãos dele. Coordenadas de (960, 960), s 0.82
  function trio(t) {
    const T = { a: pw(49, 'aaron'), h: pw(49, 'hur'), g: pw(49, 'held') }, S = 0.82, GY = 960, TOPO = 820;
    const k = E.inOut(prog(t, T.g - 0.1, T.g + 0.6));
    let s = pedra(960, GY, 300, GY - TOPO);
    const MR = kf2(k, [[0, [150, -250]], [0.5, [215, -330]], [1, [175, -400]]]);
    s += sentado({ x: 960, y: TOPO, s: S, c: MOISES, t, tilt: -3 * k,
      face: cansado(t, { look: [0.2, -0.3 - 0.4 * k], curve: lerp(-0.35, 0.15, k), sweat: 1 - 0.5 * k }),
      armR: { to: MR, hand: 'fist', prop: varaMao(0) }, armL: { to: [-MR[0], MR[1]], hand: 'fist' } }).tudo;
    const xa = kf(t, [[at(49), 300], [T.a + 0.35, 651]]), xh = kf(t, [[at(49), 1640], [T.h + 0.35, 1269]]);
    const BR = kf2(k, [[0, [96, -150]], [0.5, [200, -270]], [1, [202, -430]]]);
    s += fig({ x: xa, y: GY, s: S, c: ARAO, t, walk: t < T.a + 0.35 ? t * 4.5 : null, face: { blink: piscar(t, 2), look: [0.7, -0.3 * k], lid: 0.1 },
      armR: { to: BR, hand: 'mitt' }, armL: { to: [-90, -150] } }).tudo;
    s += fig({ x: xh, y: GY, s: S, c: HUR, t, walk: t < T.h + 0.35 ? t * 4.5 + 1 : null, face: { blink: piscar(t, 6), look: [-0.7, -0.3 * k], lid: 0.1 },
      armL: { to: [-BR[0], BR[1]], hand: 'mitt' }, armR: { to: [90, -150] } }).tudo;
    return s;
  }
  function scSeguram(t) {
    const t0 = at(49), T = { h: pw(49, 'hur'), g: pw(49, 'held') }, tF = pw(49, 'until', -0.35);
    let s = deserto(t, { hora: 'tarde', y: 640, seed: 68, solX: 1560, solY: 470, pedras: false });
    s += `<path d="M -600 1500 L -600 985 Q 400 950 960 960 Q 1500 955 2520 985 L 2520 1500 Z" fill="#C79A6A" ${stk(6)}/>`;
    s += trio(t);
    const z = kf(t, [[t0, 1.3], [T.h + 0.3, 1.0], [T.g + 0.6, 1.02], [tF, 1.12]]), cy = kf(t, [[t0, 640], [T.h + 0.3, 640], [tF, 650]]);
    return quadro(olhar(s, 960, cy, z), { vig: 1.2 });
  }
  function scSol(t) {
    const t0 = pw(49, 'until', -0.35), tF = at(50), p = E.inOut(prog(t, t0, tF + 0.3));
    let s = ceu('sangue', t, { solX: 960, solY: lerp(560, 640, p) });
    s += montanhas(t, { hora: 'tarde', y: 760, alto: 0.5, seed: 70 });
    s += `<path d="M -600 1500 L -600 1000 Q 400 950 960 960 Q 1500 955 2520 1000 L 2520 1500 Z" fill="#7A4030" ${stk(6)}/>`;
    s += `<path d="M 300 1500 L 300 1000 Q 700 790 960 780 Q 1220 790 1620 1000 L 1620 1500 Z" fill="#5E3024"/>`;
    s += `<g transform="translate(960 790) scale(0.55) translate(-960 -960)">${sil(trio(at(49) + 20), { op: 1, rim: 'pnRimQ', dx: 5, dy: -4 })}</g>`;
    return quadro(olhar(s, 960, lerp(600, 580, p), lerp(1.2, 0.98, p)), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 50: Israel vence; Moisés constrói um altar (Êx 17:13-15)
  function scVence(t) {
    const t0 = at(50), tF = pw(50, 'and'), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'sangue', y: 620, seed: 69, solX: 1500, solY: 600, pedras: false });
    for (let k = 0; k < 4; k++) s += puff(1700 + k * 70 + (t - t0) * 60, 640, 40, 0.35, t, k, '#E6B08A');
    [[740, 0.44, 8], [820, 0.52, 7], [900, 0.6, 6]].forEach(([y, sc, n], f) => {
      for (let j = 0; j < n; j++) { const i = f * 10 + j, ph = i * 1.3, x = 260 + j * 200 + (f % 2) * 90; s += soldado(x, y, sc, POVO(i), t, { bracos: 0.75 + 0.25 * Math.sin(t * 6 + ph), bob: -Math.abs(Math.sin(t * 6 + ph)) * 16 * sc, boca: 0.6 + 0.3 * Math.sin(t * 8 + ph) }); }
    });
    return quadro(olhar(s, 960, lerp(620, 660, p), lerp(1.05, 1.3, p)), { vig: 1.2 });
  }
  function scConstroi(t) {
    const t0 = pw(50, 'and'), tF = pw(50, 'called'), k = prog(t, t0 + 0.1, tF - 0.15), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'sangue', y: 620, seed: 69, solX: 1500, solY: 640, pedras: false });
    s += altar(1080, 920, 0.95, t, { k });
    const poe = Math.abs(Math.sin((t - t0) * 5.5));
    s += fig({ x: 700, y: 930, s: 0.84, c: MOISES, t, lean: 6 * poe, face: { blink: piscar(t, 5), look: [0.7, 0.4], lid: 0.2 },
      armR: { to: kf2(poe, [[0, [110, -180]], [0.5, [170, -230]], [1, [200, -200]]]), hand: 'mitt' }, armL: { to: [-92, -150], hand: 'fist', prop: varaMao(-8) } }).tudo;
    return quadro(olhar(s, lerp(880, 920, p), lerp(660, 700, p), lerp(1.15, 1.38, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 51: "Repara: esse nome é de um altar."
  function scAltar(t) {
    const t0 = at(51), tN = pw(51, 'name'), tF = LIMITES[6], p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'sangue', y: 620, seed: 71, solX: 1560, solY: 700, pedras: false });
    s += tinta('#3A2040', 0.18);
    s += altar(1100, 900, 1.0, t, { k: 1 });
    s += placa(700, 930, 'THE LORD IS|MY BANNER', prog(t, tN - 0.3, tN + 0.2), { s: 0.8 });
    return quadro(olhar(s, lerp(960, 910, p), lerp(640, 760, p), lerp(1.0, 1.45, p)), { vig: 1.35 });
  }

  const som = [
    [LIMITES[5], 'vento_a', 0.25, at(44) - LIMITES[5]], [LIMITES[5] + 0.5, 'trompa_a', 0.35], [pw(43, 'battle'), 'tambor', 0.45],
    [at(44), 'corrida', 0.35], [at(44), 'clamor', 0.3, pw(44, 'joshua') - at(44)], [pw(44, 'fight') - 0.2, 'espada', 0.45],
    [at(45), 'passos_terra', 0.3, at(46) - at(45)], [pw(45, 'staff'), 'whoosh2', 0.2],
    [at(46), 'vento_a', 0.25, at(47) - at(46)], [pw(46, 'something'), 'sino_grave', 0.2],
    [at(47), 'clamor', 0.22, at(48) - at(47)], [pw(47, 'up'), 'whoosh2', 0.3], [pw(47, 'israel'), 'espada', 0.25],
    [pw(47, 'lowered'), 'whoosh2', 0.3], [pw(47, 'amalekites'), 'tambor', 0.3],
    [at(48), 'brisa', 0.2, at(49) - at(48)], [pw(48, 'heavy'), 'pano', 0.35],
    [at(49), 'passos_terra', 0.3, pw(49, 'held') - at(49)], [pw(49, 'held'), 'agarra', 0.4],
    [pw(49, 'until', -0.35), 'vento_a', 0.25, at(50) - pw(49, 'until', -0.35)],
    [at(50), 'clamor', 0.35, pw(50, 'and') - at(50)], [pw(50, 'and') + 0.1, 'pedras', 0.4],
    [pw(50, 'called') + 0.3, 'carimbo', 0.45], [pw(50, 'called') + 0.3, 'sino_grave', 0.3],
    [at(51), 'brisa', 0.2, LIMITES[6] - at(51)], [pw(51, 'name') + 0.1, 'baque', 0.25],
  ];
  return { som, cenas: [
    { a: LIMITES[5], b: at(44), f: scPoeira, ref: null, cut: true },
    { a: at(44), b: pw(44, 'joshua'), f: scAtaque, ref: [[at(44), 'Exodus 17:8']], cut: true },
    { a: pw(44, 'joshua'), b: at(45), f: scJosue, ref: [[pw(44, 'joshua'), 'Exodus 17:9']], cut: true },
    { a: at(45), b: at(46), f: scSobe, ref: [[at(45), 'Exodus 17:10']], cut: true },
    { a: at(46), b: at(47), f: scEstranha, ref: null, cut: true },
    { a: at(47), b: pw(47, 'when'), f: scErguidas, ref: [[at(47), 'Exodus 17:11']], cut: true },
    { a: pw(47, 'when'), b: at(48), f: scAbaixa, ref: null, cut: true },
    { a: at(48), b: at(49), f: scCansa, ref: [[at(48), 'Exodus 17:12']], cut: true },
    { a: at(49), b: pw(49, 'until', -0.35), f: scSeguram, ref: null, cut: true },
    { a: pw(49, 'until', -0.35), b: at(50), f: scSol, ref: null, cut: true },
    { a: at(50), b: pw(50, 'and'), f: scVence, ref: [[at(50), 'Exodus 17:13']], cut: true },
    { a: pw(50, 'and'), b: pw(50, 'called'), f: scConstroi, ref: [[pw(50, 'and'), 'Exodus 17:15']], cut: true },
    { a: pw(50, 'called'), b: at(51), f: (t) => nomeCard(t, pw(50, 'called'), 4, { sub: 'THE NAME OF AN ALTAR', heb: pw(50, 'jehovah'), trad: pw(50, 'lord', -0.2), dur: 1.5 }), ref: null, dark: true, cut: true },
    { a: at(51), b: LIMITES[6], f: scAltar, ref: null, cut: true },
  ] };
})();
