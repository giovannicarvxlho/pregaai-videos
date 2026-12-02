// Bloco 3: a 2ª frase, "eu fui longe demais" (frases 20 a 31; de LIMITES[2] a LIMITES[3]).
// A pessoa de hoje e a distância; o mapa até a região distante (Lucas 15:13); o pai que vê primeiro e corre
// (Lucas 15:20); a ovelha perdida (Lucas 15:4-6): as noventa e nove no campo, a procura até escurecer, a ovelha nos
// ombros. Fecha com o filho dando o passo de volta e o pai cobrindo o último trecho correndo.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const hx2 = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { k = clamp(k); const A = hx2(a), B = hx2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const glow = (x, y, r, op, id = 'jzGlow') => OP(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})"/>`);
  const tela = (op, c = '#0E0A16') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(Math.min(1, op))}"/>` : '');
  function escuro(x, y, r, cor, op, r0 = 0.25) {
    const id = 'b3e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="${r0}" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${r3(op)}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  function gradV(stops, y1 = -500, y2 = 1100) {
    const id = 'b3g' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // o céu do dia que vai escurecendo: k = 0 tarde, 1 noite
  const ceuHora = (k) => gradV([[0, mix('#EFA765', '#141526', k)], [0.5, mix('#F7D29C', '#2A2238', k)], [1, mix('#FBEBD0', '#5A3440', k)]]);
  const DEFS3 = `<defs>
    <filter id="b3Sil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 1 0"/></filter>
    <linearGradient id="b3Mapa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1E2BE"/><stop offset="1" stop-color="#DCC394"/></linearGradient>
  </defs>`;
  const O = (svg, o = {}) => out(DEFS3 + svg, o);
  const SIL = (inner) => `<g filter="url(#b3Sil)">${inner}</g>`;

  // ================================================================ peças deste bloco
  function chaoTerra(y, cor = '#C9AE82', x0 = -1500, x1 = 3500, seed = 7, o = {}) {
    let s = rect(x0, y, x1 - x0, 1600, cor) + `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" ${stk(6)}/>`;
    const r = rng(seed);
    for (let i = 0; i < (o.n || 30); i++) { const x = x0 + r() * (x1 - x0), yy = y + 30 + r() * 400; s += r() < 0.5 ? `<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(10 + r() * 16)}" ry="${f1(6 + r() * 6)}" fill="${shade(cor, 0.86)}" stroke="${shade(cor, 0.6)}" stroke-width="3"/>` : `<path d="M ${f1(x)} ${f1(yy)} q 4 -20 0 -32 M ${f1(x + 10)} ${f1(yy)} q 2 -22 8 -36" stroke="${o.relva || '#7E8A4A'}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // a casa do pai (a mesma do bloco 2, mais simples aqui): pé em (x, base)
  function casa(x, base, s, t, o = {}) {
    const P = '#E2CBA4', Pd = shade(P, 0.82), ab = o.porta ?? 0;
    let g = `<path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" ${stk(26)}/><path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" stroke="#6B5238" stroke-width="16" stroke-linecap="round"/>`;
    [[300, -420, 120], [400, -380, 100], [230, -360, 90], [360, -470, 80]].forEach(([cx, cy, r], i) => { g += `<circle cx="${cx + Math.sin(t * 1.3 + i) * 3}" cy="${cy}" r="${r}" fill="${['#7E8A5A', '#8E9A66', '#6E7A4E', '#9AA672'][i]}" ${stk(6)}/>`; });
    g += `<rect x="-300" y="-360" width="600" height="360" fill="${P}" ${stk(7)}/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const bx = -290 + c * 100 + (r % 2) * 50, by = -350 + r * 60; if (bx > 270) continue; g += `<rect x="${bx}" y="${by}" width="88" height="50" rx="8" fill="none" stroke="${Pd}" stroke-width="4"/>`; }
    g += `<rect x="-330" y="-400" width="660" height="50" rx="8" fill="${Pd}" ${stk(6)}/>`;
    g += `<path d="M 130 -270 L 130 -190 L 230 -190 L 230 -270 A 50 50 0 0 0 130 -270 Z" fill="#3A2A22" ${stk(6)}/>`;
    g += `<path d="M -150 0 L -150 -200 A 75 75 0 0 1 0 -200 L 0 0 Z" fill="#2A1C16" ${stk(7)}/><path d="M -150 0 L -150 -200 A 75 75 0 0 1 ${f1(lerp(0, -120, ab))} ${f1(-200 - 20 * ab)} L ${f1(lerp(0, -120, ab))} ${f1(-6 * ab)} Z" fill="#7A5236" ${stk(6)}/>`;
    g += `<rect x="-200" y="-12" width="250" height="24" rx="6" fill="${Pd}" ${stk(5)}/>` + jarroSvg(80, 0, 0.7);
    return G(x, base, s, g);
  }
  // a estrada que sai da porta e some no horizonte (visão do pai, de cima da casa)
  function estrada(t, o = {}) {
    let s = (o.ceu || ceu('tarde', t, { solX: 400, solY: 360 })) + hills(600, 70, 0.0024, 71, '#D2B488', 0, -900, 2820) + hills(680, 40, 0.004, 73, '#C9A87A', 0, -900, 2820) + chaoTerra(780, '#D9BE90', -900, 2820, 71);
    s += `<path d="M 700 1480 C 760 1200 900 980 920 860 C 935 820 950 800 960 782 L 968 782 C 980 800 1000 830 1020 860 C 1080 980 1220 1200 1300 1480 Z" fill="#E6D2AC" ${stk(5)}/>`;
    return s;
  }
  // a pessoa de hoje
  const pessoa = (t, o) => fig({ x: o.x, y: o.y, s: o.s, c: HOJE, t, flip: o.flip, tilt: o.tilt ?? -3, walk: o.walk,
    face: { look: o.olha || [0.3, 0.3], brow: o.brow || [[-0.5, 0.4], [-0.5, 0.4]], curve: o.curve ?? -0.3, lid: o.lid ?? 0.25, blink: piscar(t, 4.2) }, armL: o.armL || { to: [-100, -150] }, armR: o.armR || { to: [100, -150] } });
  // o pastor com a ovelha nos ombros (Lucas 15:5): a ovelha atrás da cabeça, as mãos seguram as patas
  function pastorOvelha(t, o) {
    const sc = o.s, P = fig({ x: o.x, y: o.y, s: sc, c: PASTOR, t, walk: o.walk, lean: o.lean || 0, flip: o.flip,
      face: { eyes: 'feliz', curve: 0.8, open: o.ri || 0.3, mw: 28, brow: [[-0.3, 0.7], [-0.3, 0.7]] },
      armL: { to: [-150, -380], hand: 'open' }, armR: { to: [150, -380], hand: 'open' } });
    const ov = sheep(o.x - (o.flip ? -40 : 40) * sc, o.y - 300 * sc - (o.walk != null ? Math.abs(Math.sin(o.walk)) * 13 * sc : 0), 2.3 * sc, t, o.flip ? -1 : 1);
    return P.sombra + P.tras + P.pes + P.corpo + ov + P.cabeca + P.bracoL + P.bracoR;
  }
  // pasto com pedras e espinheiros
  function pasto(t, o = {}) {
    let s = (o.ceu || ceu('dia', t)) + hills(600, 70, 0.0025, 91, o.noite ? '#3A3A4A' : '#9AA66E', 0, -1200, 3200) + hills(690, 40, 0.004, 93, o.noite ? '#2E2E3E' : '#8A9A5E', 0, -1200, 3200);
    s += chaoTerra(780, o.noite ? '#3A4030' : '#A8B07A', -1200, 3200, 91, { relva: o.noite ? '#2A3020' : '#6E7A3E' });
    return s;
  }
  const pedra = (x, y, s, cor = '#A89C88') => G(x, y, s, `<path d="M -90 0 C -100 -60 -50 -110 10 -100 C 70 -96 104 -50 96 0 Z" fill="${cor}" ${stk(6)}/><path d="M -40 -70 Q -10 -92 30 -84" fill="none" stroke="${shade(cor, 1.2)}" stroke-width="6" stroke-linecap="round"/>`);
  function espinheiro(x, y, s, t, cor = '#6E5A3A') {
    let g = '';
    const r = rng(17);
    for (let i = 0; i < 14; i++) { const a = -PI / 2 + (r() - 0.5) * 2.6, L = 80 + r() * 90, x1 = Math.cos(a) * L, y1 = Math.sin(a) * L; g += `<path d="M 0 0 Q ${f1(x1 * 0.5 + 10)} ${f1(y1 * 0.6)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M 0 0 Q ${f1(x1 * 0.5 + 10)} ${f1(y1 * 0.6)} ${f1(x1)} ${f1(y1)}" fill="none" stroke="${cor}" stroke-width="5" stroke-linecap="round"/>`; for (let k = 1; k < 4; k++) { const px = x1 * k / 4, py = y1 * k / 4; g += `<path d="M ${f1(px)} ${f1(py)} l ${f1(10 * (k % 2 ? 1 : -1))} -10" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`; } }
    return G(x, y, s, g);
  }

  // ================================================================ tempos
  const T = {
    cap: LIMITES[2], rua: at(21), linha: sub(21, 2)[0] - 0.15, tempo: sub(21, 3)[0] - 0.15, coisa: sub(21, 4)[0] - 0.15,
    mapa: at(22), ve: at(23), olha: at(24), prim: sub(24, 2)[0] - 0.15, cor: at(25), corre: sub(25, 1)[0] + 0.3,
    reb: at(26), perde: sub(26, 2)[0] - 0.15, sai: at(27), proc: at(28), esc: sub(28, 1)[0] - 0.2,
    acha: at(29), ombro: sub(29, 1)[0] + 0.2, casa: sub(29, 2)[0] - 0.1,
    sozinha: at(30), dono: sub(30, 2)[0] - 0.15, passo: at(31), trecho: sub(31, 1)[0] - 0.2, fim: LIMITES[3],
  };

  // ================================================================ 21. a distância
  // (a) a pessoa de hoje no ponto de ônibus à noite, olhando a rua comprida
  function scRua(t) {
    const t0 = T.rua;
    let s = gradV([[0, '#0E1024'], [0.6, '#232544'], [1, '#3E3550']]);
    // a rua em perspectiva, os postes indo embora até o ponto de fuga
    s += rect(-900, 640, 3800, 1000, '#2A2632') + `<path d="M 700 1480 L 940 640 L 980 640 L 1220 1480 Z" fill="#3A3542"/>`;
    for (let i = 0; i < 8; i++) { const k = Math.pow(0.72, i), x = lerp(960, 1700, k), y = lerp(640, 1180, k), h = 520 * k; s += `<rect x="${f1(x - 6 * k)}" y="${f1(y - h)}" width="${f1(12 * k + 2)}" height="${f1(h)}" fill="#2A2A34" ${stk(3)}/>` + glow(x, y - h, 140 * k + 10, 0.5, 'jzGlowW'); }
    for (let i = 0; i < 6; i++) { const k = Math.pow(0.7, i); s += `<rect x="${f1(960 - 6 * k)}" y="${f1(lerp(640, 1400, k) - 30 * k)}" width="${f1(12 * k)}" height="${f1(60 * k)}" fill="#E8E2D6" opacity="0.6"/>`; }
    s += `<line x1="-900" y1="640" x2="2900" y2="640" ${stk(5)}/>`;
    s += pessoa(t, { x: 560, y: 960, s: 1.05, olha: [0.9, -0.2], brow: [[-0.6, 0.4], [-0.6, 0.4]], curve: -0.35, armL: { to: [-60, -150] }, armR: { to: [60, -150] } }).tudo;
    return O(V(s, 960, 600, lerp(1.0, 1.08, prog(t, t0, T.linha))), { vig: 1.3 });
  }
  // (b) "não dá mais pra voltar": a linha da estrada estica até sumir
  function scLinha(t) {
    const t0 = T.linha, k = E.inOut(prog(t, t0, T.tempo));
    let s = gradV([[0, '#1A1830'], [1, '#4A3448']]) + rect(-900, 560, 3800, 1000, '#2A2632') + `<line x1="-900" y1="560" x2="2900" y2="560" ${stk(5)}/>`;
    const x = lerp(1300, 4200, k);
    s += `<path d="M 300 760 L ${f1(x)} 760" stroke="#E8E2D6" stroke-width="14" stroke-dasharray="60 40" stroke-linecap="round"/>`;
    s += pessoa(t, { x: 560, y: 900, s: 0.72, olha: [1, 0], curve: -0.4 }).tudo;
    return O(V(s, lerp(960, 1500, k), 600, lerp(1.0, 0.92, k)), { vig: 1.4 });
  }
  // (c) "faz tempo demais": as folhas do calendário caindo
  function scTempo(t) {
    const t0 = T.tempo, u = t - t0;
    let s = rect(-600, -500, 3200, 2100, '#2E2638') + glow(960, 480, 700, 0.3);
    s += `<rect x="760" y="200" width="400" height="460" rx="20" fill="#E8E2D6" ${stk(8)}/><rect x="760" y="200" width="400" height="110" rx="20" fill="#B8343A" ${stk(8)}/>`;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) s += `<rect x="${800 + i * 70}" y="${350 + j * 70}" width="50" height="50" rx="8" fill="#C9C2B6"/>`;
    for (let i = 0; i < 10; i++) { const p = prog(t, t0 + i * 0.13, t0 + i * 0.13 + 1.2); if (p <= 0 || p >= 1) continue; const x = 960 + Math.sin(i * 2.1 + p * 4) * (100 + p * 300), y = 420 + p * 600, rot = (i % 2 ? 1 : -1) * p * 260; s += G(x, y, 0.7, `<rect x="-200" y="-230" width="400" height="460" rx="20" fill="#F3EEE4" ${stk(8)}/><rect x="-200" y="-230" width="400" height="110" rx="20" fill="#B8343A" ${stk(8)}/>`, rot); }
    s += pessoa(t, { x: 380, y: 1000, s: 1.0, olha: [0.8, -0.4], curve: -0.4 }).tudo;
    return O(V(s, 900, 520, 1.0 + 0.03 * u), { vig: 1.4 });
  }
  // (d) "já fez coisa demais": o rastro de pegadas indo embora no chão escuro
  function scCoisa(t) {
    const t0 = T.coisa, u = t - t0;
    let s = gradV([[0, '#1E1A2A'], [1, '#3A2E3A']]) + rect(-900, 500, 3800, 1200, '#2E2834') + `<line x1="-900" y1="500" x2="2900" y2="500" ${stk(5)}/>`;
    for (let i = 0; i < 24; i++) { const k = i / 24, x = lerp(300, 1700, k) + (i % 2 ? 26 : -26), y = lerp(1000, 560, k), sc = lerp(1, 0.35, k), a = clamp((u * 14 - i) / 2); if (a <= 0) continue; s += OP(a * 0.8, G(x, y, sc, `<ellipse cx="0" cy="0" rx="22" ry="34" fill="#4A4250"/><circle cx="-14" cy="-40" r="7" fill="#4A4250"/><circle cx="0" cy="-46" r="7" fill="#4A4250"/><circle cx="14" cy="-40" r="7" fill="#4A4250"/>`, -20)); }
    s += pessoa(t, { x: 1720, y: 560, s: 0.32, walk: t * 7, flip: false, olha: [1, 0] }).tudo;
    return O(V(s, 960, 640, lerp(1.0, 1.06, prog(t, t0, T.mapa))), { vig: 1.4 });
  }

  // ================================================================ 22. o mapa: da casa à região distante
  function scMapa(t) {
    const t0 = T.mapa, p = E.inOut(prog(t, t0 + 0.4, wt(22, 'distante') + 0.2));
    let s = rect(-600, -500, 3200, 2100, '#5A3E2C');
    s += `<g transform="rotate(-2 960 540)"><rect x="300" y="150" width="1320" height="780" fill="url(#b3Mapa)" ${stk(8)}/>`;
    // morros, rio e as duas marcas: a casa (esquerda) e a região distante (direita)
    s += [[600, 380], [880, 300], [1120, 420], [1380, 330]].map(([x, y]) => `<path d="M ${x - 70} ${y} l 70 -80 l 70 80" fill="none" stroke="#8A6A4A" stroke-width="8" stroke-linejoin="round"/>`).join('');
    s += `<path d="M 700 920 C 760 760 900 700 980 600 C 1060 500 1060 380 1120 160" fill="none" stroke="#6AA0C8" stroke-width="14" stroke-linecap="round"/>`;
    s += G(460, 700, 0.35, `<rect x="-150" y="-180" width="300" height="180" fill="#E2CBA4" ${stk(14)}/><path d="M -60 0 L -60 -90 A 40 40 0 0 1 20 -90 L 20 0 Z" fill="#3A2A22" ${stk(10)}/>`);
    s += G(1480, 560, 0.6, `<circle r="70" fill="#B8343A" opacity="0.25"/><circle r="40" fill="#B8343A" ${stk(8)}/>`);
    // o caminho pontilhado que vai crescendo
    const pts = [[500, 690], [650, 640], [800, 700], [980, 640], [1150, 560], [1300, 600], [1460, 560]];
    let d = '', L = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    let alvo = L * p, acc = 0; d = `M ${pts[0][0]} ${pts[0][1]}`; let fim = pts[0];
    for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] <= alvo) { d += ` L ${pts[i][0]} ${pts[i][1]}`; fim = pts[i]; acc += seg[i - 1]; } else { const k = (alvo - acc) / seg[i - 1]; fim = lerp2(pts[i - 1], pts[i], k); d += ` L ${f1(fim[0])} ${f1(fim[1])}`; break; } }
    s += `<path d="${d}" fill="none" stroke="#3A2410" stroke-width="10" stroke-dasharray="22 18" stroke-linecap="round"/>`;
    s += G(fim[0], fim[1] + 10, 0.32, fig({ x: 0, y: 0, s: 1, c: FILHO, t, walk: p < 1 ? t * 9 : null, noShadow: true }).tudo);
    s += `</g>`;
    return O(V(s, lerp(700, 1150, p), 560, lerp(1.25, 1.35, prog(t, t0, T.ve))));
  }

  // ================================================================ 23-24. o pai vê primeiro
  // (a) de trás do pai, no alto da casa: a estrada e, lá longe, um pontinho
  function scVe(t) {
    const t0 = T.ve, aparece = prog(t, wt(23, 'filho') - 0.3, wt(23, 'filho'));
    let s = estrada(t);
    s += OP(aparece, fig({ x: 960, y: 800, s: 0.08, c: FILHO_TRAPO, t, walk: t * 6, noShadow: true }).tudo);
    // o pai de costas, em silhueta contra o céu, no primeiro plano
    s += SIL(fig({ x: 360, y: 1230, s: 1.15, c: PAI, t, tilt: 4, face: { look: [0.6, 0] }, armR: { to: [-30, -440], hand: 'open' } }).tudo);
    return O(V(s, lerp(780, 900, prog(t, t0, T.olha)), 640, lerp(1.0, 1.12, prog(t, t0, T.olha))), { vig: 1.2 });
  }
  // (b) os olhos do pai: firmes na estrada; no "primeiro", se abrem
  function scOlha(t) {
    const t0 = T.olha, tp = wt(24, 'primeiro') - 0.1, ab = E.out(prog(t, tp, tp + 0.3));
    let s = ceu('tarde', t, { solX: 1500, solY: 300 }) + hills(680, 40, 0.004, 73, '#C9A87A', 0, -900, 2820) + chaoTerra(780, '#D9BE90', -900, 2820, 71);
    s += casa(1500, 900, 0.9, t);
    s += fig({ x: 900, y: 1120, s: 1.9, c: PAI, t, tilt: -2, face: { look: [-0.9, -0.15], wide: 0.6 * ab, lid: 0.3 * (1 - ab), brow: [[lerp(0.1, -0.4, ab), lerp(0, 0.8, ab)], [lerp(0.1, -0.4, ab), lerp(0, 0.8, ab)]], curve: lerp(-0.1, 0.35, ab), blink: t < tp ? piscar(t, 2) : 0 },
      armR: { to: [-20, -440], hand: 'open' } }).tudo;
    return O(V(s, 880, 380, kf(t, [[t0, 1.7], [tp, 1.85], [tp + 0.3, 2.05, E.out], [T.cor, 2.1]])), { vig: 1.2 });
  }

  // ================================================================ 25. não esperou: passa pela porta correndo
  function scPorta(t) {
    const t0 = T.cor, ph = t * 15, x = lerp(1250, 360, E.in(prog(t, t0 + 0.4, T.reb)));
    let s = ceu('tarde', t, { solX: 300, solY: 340 }) + hills(640, 50, 0.003, 17, '#C9C7A0', 0, -900, 2820) + chaoTerra(800, '#D9BE90', -900, 2820, 17);
    s += casa(1450, 820, 1.05, t, { porta: 1 });
    s += rastro(x + 80, 900, t, { n: 7, len: 300, s: 0.6, rate: 2.4, c: '#C2A47C' });
    s += fig({ x, y: 900, s: 0.9, c: PAI, t, flip: true, walk: ph, legs: ph, lean: -11, tilt: 3, face: { look: [-1, 0], eyes: 'feliz', open: 0.3, curve: 0.6, brow: [[-0.4, 0.8], [-0.4, 0.8]] },
      armL: { to: [-96 + 30 * Math.sin(ph), -210 - 44 * Math.sin(ph)], hand: 'open' }, armR: { to: [96 + 30 * Math.sin(ph), -210 + 44 * Math.sin(ph)], hand: 'open' } }).tudo;
    s += riscos(t, { seed: 8, n: 7, y0: 380, y1: 900, sp: -1400, c: '#FFF4DA', op: 0.25 * prog(t, t0 + 0.4, t0 + 0.8) });
    return O(V(s, lerp(1150, 700, prog(t, t0, T.reb)), 600, lerp(1.2, 1.1, prog(t, t0, T.reb)), [Math.sin(ph * 2) * 3 * prog(t, t0 + 0.4, t0 + 0.6), 0]));
  }

  // ================================================================ 26-28. a ovelha perdida
  // (a) o rebanho no pasto; o pastor conta; uma ovelha some atrás do morro
  function scRebanho(t) {
    const t0 = T.reb, tp = T.perde, vai = E.in(prog(t, tp, tp + 1.2));
    let s = pasto(t);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = 160 + c * 120 + (r % 2) * 60, y = 820 + r * 50; s += sheep(x, y, 0.62 + r * 0.06, t + r * 3 + c, (r + c) % 3 ? 1 : -1); }
    s += sheep(lerp(1500, 1900, vai), lerp(830, 770, vai), 0.62, t, 1);
    s += fig({ x: 1320, y: 960, s: 0.85, c: PASTOR, t, flip: true, face: { look: [-0.9, 0.3], curve: 0.3, blink: piscar(t, 1), open: 0 },
      armR: { to: [150, -230], hand: 'point' }, armL: { to: [-120, -150], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx)}" y1="${f1(hy - 260)}" x2="${f1(hx)}" y2="${f1(hy + 160)}" ${stk(14)}/><line x1="${f1(hx)}" y1="${f1(hy - 260)}" x2="${f1(hx)}" y2="${f1(hy + 160)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` } }).tudo;
    return O(V(s, lerp(860, 1100, prog(t, tp, T.sai)), 640, lerp(1.0, 1.08, prog(t, t0, T.sai))));
  }
  // (b) deixa as noventa e nove e vai atrás: sobe o caminho de pedras
  function scSai(t) {
    const t0 = T.sai, p = prog(t, t0, T.proc);
    let s = pasto(t, { ceu: ceu('tarde', t, { solX: 1600, solY: 320 }) });
    s += `<path d="M -1200 1480 L -1200 760 C 0 720 600 560 1400 420 C 1800 360 2400 300 3200 280 L 3200 1480 Z" fill="#B8A07E" ${stk(6)}/>`;
    s += pedra(500, 900, 1.2) + pedra(1400, 640, 0.9) + pedra(2000, 520, 0.8) + espinheiro(1100, 700, 0.8, t);
    for (let c = 0; c < 6; c++) s += sheep(-900 + c * 110, 900 + (c % 2) * 30, 0.6, t + c, 1);
    const x = lerp(200, 1250, p), y = lerp(990, 760, p);
    s += fig({ x, y, s: 0.8, c: PASTOR, t, walk: t * 8, lean: 6, flip: false, face: { look: [0.9, -0.2], brow: [[0.3, 0.3], [0.3, 0.3]], curve: 0.1, blink: piscar(t, 1) },
      armL: { to: [-130, -230], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" ${stk(14)}/><line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` } }).tudo;
    return O(V(s, lerp(700, 1150, p), lerp(640, 560, p), 1.05));
  }
  // (c) "até encontrar. Não é até cansar. Não é até escurecer.": procura entre as pedras, o céu vai escurecendo
  function scProcura(t) {
    const t0 = T.proc, k = E.inOut(prog(t, t0, T.acha)), noite = E.inOut(prog(t, T.esc - 0.3, T.acha));
    let s = ceuHora(noite) + hills(640, 60, 0.003, 97, mix('#B8A07E', '#3A3448', noite), 0, -1200, 3200) + chaoTerra(800, mix('#B8A07E', '#3E3A44', noite), -1200, 3200, 97);
    if (noite > 0.4) { const r = rng(5); for (let i = 0; i < 50; i++) s += `<circle cx="${f1(-400 + r() * 2720)}" cy="${f1(-300 + r() * 800)}" r="${f1(1.2 + r() * 2)}" fill="#F3EEDC" opacity="${r3((noite - 0.4) * 1.4 * (0.4 + 0.6 * r()))}"/>`; }
    s += pedra(300, 900, 1.6, mix('#A89C88', '#4A4656', noite)) + pedra(1650, 880, 1.4, mix('#A89C88', '#4A4656', noite)) + espinheiro(1300, 860, 1, t, mix('#6E5A3A', '#2A2430', noite));
    const ph = t * 7, x = lerp(500, 1150, k), olha = Math.sin(t * 2.2);
    s += fig({ x, y: 960, s: 0.95, c: { ...PASTOR, robe: mix(PASTOR.robe, '#4A4452', noite * 0.6) }, t, walk: ph, lean: 4, tilt: 4 * olha, face: { look: [olha, 0.3], brow: [[-0.3, 0.5], [-0.3, 0.5]], curve: -0.1, sweat: noite > 0.2, blink: piscar(t, 1) },
      armL: { to: [-130, -230], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" ${stk(14)}/><line x1="${f1(hx + 20)}" y1="${f1(hy - 250)}" x2="${f1(hx - 10)}" y2="${f1(hy + 170)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` }, armR: { to: [170, -330 + 30 * olha], hand: 'open' } }).tudo;
    s += tela(0.25 * noite, '#0E0A1E');
    return O(V(s, lerp(800, 1100, k), 600, lerp(1.1, 1.2, k)), { vig: 1.2 + 0.3 * noite });
  }

  // ================================================================ 29. encontra, não briga, põe nos ombros, leva pra casa
  function scAcha(t) {
    const t0 = T.acha, ta = wt(29, 'encontra') - 0.1, ach = E.out(prog(t, ta, ta + 0.4)), ombro = E.inOut(prog(t, T.ombro - 0.2, T.ombro + 0.5));
    let s = ceuHora(1) + hills(640, 60, 0.003, 97, '#3A3448', 0, -1200, 3200) + chaoTerra(800, '#3E3A44', -1200, 3200, 97);
    s += glow(1100, 500, 600, 0.35, 'jzGlowW') + `<circle cx="1500" cy="160" r="54" fill="#F3EBD2"/>`;
    s += espinheiro(1200, 900, 1.2, t, '#2A2430');
    if (ombro < 0.5) {
      s += sheep(1200, 900 - 120 * ombro, 1.1, t, -1);
      s += fig({ x: 860, y: 960, s: 1.05, c: PASTOR, t, lean: 6 * ombro, face: { look: [0.9, 0.3], eyes: ach > 0.5 ? 'feliz' : undefined, wide: 0.4 * (1 - ach), curve: lerp(0, 0.8, ach), open: 0.3 * ach, brow: [[-0.3, 0.7], [-0.3, 0.7]] },
        armR: { to: lerp2([140, -200], [300, -160], ach), hand: 'open' }, armL: { to: [-120, -160] } }).tudo;
    } else s += pastorOvelha(t, { x: lerp(980, 1010, ombro), y: 960, s: 1.05, ri: 0.4 });
    return O(V(s, 1030, 560, lerp(1.25, 1.35, prog(t, t0, T.casa))), { vig: 1.3 });
  }
  // (b) volta pra casa de noite, alegre, a ovelha nos ombros; a casa e o rebanho com luz ao fundo
  function scLeva(t) {
    const t0 = T.casa, p = prog(t, t0, T.sozinha);
    let s = ceuHora(1) + hills(640, 60, 0.003, 97, '#3A3448', 0, -1200, 3200) + chaoTerra(800, '#3E3A44', -1200, 3200, 97);
    s += `<circle cx="300" cy="160" r="54" fill="#F3EBD2"/>` + glow(1600, 700, 500, 0.6) + G(1600, 800, 0.5, `<rect x="-200" y="-260" width="400" height="260" fill="#8A7868" ${stk(10)}/><rect x="-60" y="-160" width="100" height="160" fill="#FFD98A" ${stk(8)}/>`);
    s += pastorOvelha(t, { x: lerp(500, 1150, p), y: 960, s: 0.95, walk: t * 8, ri: 0.4 + 0.2 * Math.abs(Math.sin(t * 6)) });
    return O(V(s, lerp(700, 1150, p), 580, 1.1), { vig: 1.3 });
  }

  // ================================================================ 30. a ovelha não achou o caminho; quem foi atrás foi o dono
  function scSozinha(t) {
    const t0 = T.sozinha, u = t - t0;
    let s = ceuHora(0.8) + hills(640, 60, 0.003, 97, '#4A4256', 0, -1200, 3200) + chaoTerra(800, '#4A4450', -1200, 3200, 97);
    s += espinheiro(800, 900, 1.3, t, '#2A2430') + pedra(1300, 900, 1.5, '#5A5466');
    const vira = Math.sin(t * 1.8);
    s += sheep(1000, 920, 1.5, t, vira > 0 ? 1 : -1);
    s += escuro(1000, 760, 900, '#06060F', 0.55, 0.3);
    return O(V(s, 1000, 700, lerp(1.4, 1.5, prog(t, t0, T.dono))), { vig: 1.5 });
  }
  function scDono(t) {
    const t0 = T.dono, p = prog(t, t0, T.passo);
    let s = ceuHora(0.9) + hills(640, 60, 0.003, 97, '#3A3448', 0, -1200, 3200) + chaoTerra(800, '#3E3A44', -1200, 3200, 97) + glow(960, 600, 600, 0.3, 'jzGlowW');
    s += pastorOvelha(t, { x: 960, y: 1060, s: 1.5, walk: t * 7, ri: 0.45 });
    return O(V(s, 960, 520, lerp(1.0, 1.06, p)), { vig: 1.3 });
  }

  // ================================================================ 31. o filho deu o passo de volta; o último trecho, o pai cobriu correndo
  // (a) os pés do filho, descalço e sujo, no primeiro passo de volta
  function scPasso(t) {
    const t0 = T.passo, p = prog(t, t0, T.trecho);
    let s = estrada(t, { ceu: ceu('tarde', t, { solX: 960, solY: 500 }) });
    s += fig({ x: 960, y: lerp(1500, 1320, p), s: 2.2, c: FILHO_TRAPO, t, walk: t * 5, tilt: 6, face: { look: [0, -0.2], brow: [[-0.4, 0.6], [-0.4, 0.6]], curve: -0.2, lid: 0.2 } }).tudo;
    return O(V(s, 960, 700, lerp(1.0, 1.05, p)), { vig: 1.2 });
  }
  // (b) de cima e de longe: o filho vem andando pela estrada, o pai vem correndo e cobre o último trecho
  function scTrecho(t) {
    const t0 = T.trecho, run = E.inOut(prog(t, wt(31, 'cobriu') - 0.4, T.fim - 0.2)), ph = t * 15;
    let s = ceu('tarde', t, { solX: 1700, solY: 260 }) + hills(560, 50, 0.003, 61, '#D2B488', 0, -900, 2820) + chaoTerra(640, '#D9BE90', -900, 2820, 61);
    s += `<path d="M -900 920 C 0 900 600 820 960 800 C 1320 780 1800 760 2820 740 L 2820 790 C 1800 810 1320 830 960 850 C 600 870 0 960 -900 980 Z" fill="#E6D2AC" ${stk(5)}/>`;
    s += casa(1950, 760, 0.5, t, { porta: 1 });
    // o caminho que o filho já andou (pegadas)
    const fx = lerp(420, 640, prog(t, t0, T.fim));
    for (let i = 0; i < 12; i++) { const x = -300 + i * 60; if (x > fx - 40) break; s += `<ellipse cx="${x}" cy="${f1(lerp(960, 900, (x + 900) / 1860))}" rx="12" ry="7" fill="#B89A6A"/>`; }
    s += fig({ x: fx, y: lerp(920, 880, (fx + 900) / 1860), s: 0.42, c: FILHO_TRAPO, t, walk: t * 6, tilt: 6 }).tudo;
    const px = lerp(1820, 760, run);
    s += rastro(px + 50, 840, t, { n: 6, len: 200, s: 0.4, rate: 2.4, c: '#C2A47C' });
    s += fig({ x: px, y: lerp(770, 860, run), s: 0.45, c: PAI, t, flip: true, walk: run > 0 && run < 1 ? ph : null, legs: run > 0 && run < 1 ? ph : null, lean: -10 * Math.sin(run * PI), face: { eyes: 'feliz', curve: 0.6 } }).tudo;
    return O(V(s, 1100, 640, lerp(1.0, 1.1, prog(t, t0, T.fim))));
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.rua, f: (t) => capitulo(t, at(20), 2, 'Eu fui | longe demais'), ref: null, cut: true, dark: true },
    { a: T.rua, b: T.linha, f: scRua, ref: null, cut: true, dark: true },
    { a: T.linha, b: T.tempo, f: scLinha, ref: null, cut: true, dark: true },
    { a: T.tempo, b: T.coisa, f: scTempo, ref: null, cut: true, dark: true },
    { a: T.coisa, b: T.mapa, f: scCoisa, ref: null, cut: true, dark: true },
    { a: T.mapa, b: T.ve, f: scMapa, ref: 'Lucas 15:13', cut: true, dark: true },
    { a: T.ve, b: T.olha, f: scVe, ref: 'Lucas 15:20', cut: true },
    { a: T.olha, b: T.cor, f: scOlha, ref: null, cut: true },
    { a: T.cor, b: T.reb, f: scPorta, ref: null, cut: true },
    { a: T.reb, b: T.sai, f: scRebanho, ref: 'Lucas 15:3-4', cut: true },
    { a: T.sai, b: T.proc, f: scSai, ref: null, cut: true },
    { a: T.proc, b: T.acha, f: scProcura, ref: null, cut: true, dark: (t) => t > T.esc },
    { a: T.acha, b: T.casa, f: scAcha, ref: 'Lucas 15:5-6', cut: true, dark: true },
    { a: T.casa, b: T.sozinha, f: scLeva, ref: null, cut: true, dark: true },
    { a: T.sozinha, b: T.dono, f: scSozinha, ref: null, cut: true, dark: true },
    { a: T.dono, b: T.passo, f: scDono, ref: null, cut: true, dark: true },
    { a: T.passo, b: T.trecho, f: scPasso, ref: 'Lucas 15:20', cut: true },
    { a: T.trecho, b: T.fim, f: scTrecho, ref: null, cut: true },
  ];
  const som = [
    [at(20) + 0.3, 'tambor', 0.55],
    [T.rua, 'grilos', 0.25, 4.6], [T.rua, 'vento_a', 0.25, 4.6], [T.linha + 0.2, 'whoosh2', 0.35],
    [T.tempo + 0.05, 'pergaminho', 0.4], [T.tempo + 0.6, 'pergaminho', 0.3], [T.coisa, 'passos_terra', 0.35],
    [T.mapa + 0.2, 'pergaminho', 0.5], [T.mapa + 0.5, 'escrita', 0.35],
    [T.ve, 'brisa', 0.3, 4.6], [wt(24, 'primeiro') - 0.1, 'coracao', 0.5], [T.cor + 0.4, 'porta', 0.5], [T.cor + 0.45, 'corrida', 0.6],
    [T.reb, 'ovelha', 0.45], [T.reb, 'passaros', 0.3, 4.8], [T.perde, 'ovelha', 0.35], [T.sai, 'passos_terra', 0.4],
    [T.proc, 'vento_a', 0.35, 4.4], [T.esc, 'grilos', 0.3, 2.5],
    [wt(29, 'encontra') - 0.05, 'ovelha', 0.5], [wt(29, 'encontra'), 'ceu_abre', 0.4], [T.ombro, 'pano', 0.4], [T.casa, 'passos_terra', 0.35],
    [T.sozinha + 0.3, 'ovelha', 0.45], [T.sozinha, 'vento_a', 0.3, 2.5], [T.dono, 'passos_terra', 0.35],
    [T.passo, 'passos_terra', 0.45], [wt(31, 'cobriu') - 0.3, 'corrida', 0.55], [T.fim - 0.6, 'riser', 0.3],
  ];
  return { cenas, som };
})();
