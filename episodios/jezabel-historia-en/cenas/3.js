// Bloco 3: o recado, o deserto e a vinha (frases 25 a 40; de LIMITES[2] a LIMITES[3]).
// 1 Kings 19:2-6 (a ameaça, a fuga, a giesta, o anjo) e 1 Kings 21:1-4 (a vinha de Nabote, a oferta, a recusa, o rei emburrado).
const BLOCO_3 = (() => {
  // ---------------------------------------------------------------- tempos (cortes no ritmo da fala)
  const T = {
    a25: LIMITES[2], c25: wt(25, 'if') - 0.12, v25: wt(25, 'like') - 0.15,
    a26: at(26), b26: wt(26, 'this') - 0.12,
    a27: at(27), m27: wt(27, 'afraid') - 0.1, f27: wt(27, 'And#2') - 0.15,
    a28: at(28), b28: wt(28, 'One') - 0.2,
    a29: at(29), b29: wt(29, 'sat') - 0.42,
    a30: at(30), a31: at(31), a32: at(32), b32: wt(32, 'An') - 0.2,
    a33: at(33), b33: wt(33, 'Only') - 0.15, a34: at(34),
    a35: at(35), b35: wt(35, 'there') - 0.15, a36: at(36),
    a37: at(37), b37: wt(37, 'He') - 0.15, c37: wt(37, 'Or') - 0.12,
    a38: at(38), b38: wt(38, 'The') - 0.12, a39: at(39),
    a40: at(40), b40: wt(40, 'lay') - 0.3, c40: wt(40, 'and#2') - 0.1, fim: LIMITES[3],
  };

  // ---------------------------------------------------------------- peças deste bloco
  // Elias com a capa (1 Kings 18:46 e 19:13): a mesma cor do manto, mais escura
  const ELM = { ...ELIAS, cloak: shade(ELIAS.robe, 0.68) };
  const ELIAS_DEITA = ELIAS;                                            // deitado, a capa vira caixa: sem ela
  // a família de Nabote na memória: o avô e o pai com o mesmo pano e a mesma faixa; o menino
  const AVO = { ...NABOTE, hair: '#E8E2D6', browCol: '#B8B2A8', beardLen: 30 };
  const PAI = { ...NABOTE, hair: '#3A2A22', browCol: '#2A1D16', beardLen: 10, robe: '#7A6A44' };
  const MENINO = { ...NABOTE, hair: '#2A1D16', browCol: '#2A1D16', beard: false, robe: '#8A7A4A' };
  // Acabe de costas (virado para a parede): sem barba e sem o enfeite da frente do manto
  const ACABE_COSTAS = { ...ACABE, beard: false, costume: null, sash: '#E4B750' };

  // centra o ponto (px, py) na tela, com zoom z
  const olha = (s, px, py, z, tx = 0, ty = 0) => cam(s, px, py, z, 960 - px + tx, 540 - py + ty);
  const tela = (cor, op) => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="7000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
  // céu em degradê vertical (cores calculadas no quadro: o dia passando)
  function gradV(stops, y1 = -500, y2 = 1100) {
    const id = 'b3g' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // luz de um lado (cor a, de xa) e sombra do outro (cor b, até xb)
  function luzLado(xa, xb, ca, oa, cb, ob) {
    const id = 'b3l' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${xa}" y1="0" x2="${xb}" y2="0"><stop offset="0" stop-color="${ca}" stop-opacity="${oa}"/><stop offset="0.45" stop-color="${ca}" stop-opacity="0"/><stop offset="0.55" stop-color="${cb}" stop-opacity="0"/><stop offset="1" stop-color="${cb}" stop-opacity="${ob}"/></linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // escuridão em volta de uma luz (x, y, raio): o que está perto da luz fica claro
  function escuro(x, y, r, cor, op, r0 = 0.25) {
    const id = 'b3e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="${r0}" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${op}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // desfoque com a região do filtro presa ao quadro (o fundo desenha muito além da tela e o desfoque custa pela área)
  const borra = (inner, n = 7, R = [-260, -260, 2440, 1600]) => { const id = 'b3b' + (UID++); return `<filter id="${id}" filterUnits="userSpaceOnUse" x="${R[0]}" y="${R[1]}" width="${R[2]}" height="${R[3]}"><feGaussianBlur stdDeviation="${n}"/></filter><g filter="url(#${id})">${inner}</g>`; };
  // um ponto do boneco (coordenadas dele) na tela, para o boneco girado (figGira) e para o de pé
  const giraPt = (o, rot, px, py, gx, gy, kx = 1, ky = 1) => { const s = o.s || 1, a = rot * PI / 180, lx = gx * s * kx, ly = (190 * s + gy * s) * ky; return [px + lx * Math.cos(a) - ly * Math.sin(a), py + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (x, y, s, lean, X, Y) => { const a = -(lean || 0) * PI / 180, dx = X - x, dy = Y - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / s, (dx * Math.sin(a) + dy * Math.cos(a)) / s]; };
  // brilho de estrela (o reflexo no ouro e na uva)
  const estrela = (x, y, r, op) => (op > 0.02 ? `<path d="M ${f1(x)} ${f1(y - r)} L ${f1(x + r * 0.22)} ${f1(y - r * 0.22)} L ${f1(x + r)} ${f1(y)} L ${f1(x + r * 0.22)} ${f1(y + r * 0.22)} L ${f1(x)} ${f1(y + r)} L ${f1(x - r * 0.22)} ${f1(y + r * 0.22)} L ${f1(x - r)} ${f1(y)} L ${f1(x - r * 0.22)} ${f1(y - r * 0.22)} Z" fill="#FFFBE6" opacity="${r3(op)}"/>` : '');

  // Sentado no chão, de frente, abraçando os joelhos (o boneco só fica de pé): o corpo desce até o quadril tocar o
  // chão, os joelhos dobrados cobrem a barriga e os pés ficam na frente. y = chão.
  function sentado(o) {
    const s = o.s || 1, c = o.c, D = 140, k = o.k ?? 1;                // k: 0 de pé, 1 sentado (para a transição)
    const L = fig({ ...o, y: o.y + D * s * k, noShadow: true });
    const id = 'b3s' + (UID++);
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + o.y + 2)}"/></clipPath>`;
    const ky = -112, kx = 50, rob = shade(c.robe, 0.94);
    const perna = (sd) => `<path d="M ${sd * kx - 50} 2 L ${sd * kx - 56} ${ky + 34} Q ${sd * kx} ${ky - 34} ${sd * kx + 56} ${ky + 34} L ${sd * kx + 50} 2 Z" fill="${rob}" ${stk(6)}/><path d="M ${sd * kx - 36} ${ky + 20} Q ${sd * kx} ${ky - 6} ${sd * kx + 36} ${ky + 20}" fill="none" stroke="${shade(rob, 0.8)}" stroke-width="5" stroke-linecap="round"/>`;
    const pes = [-1, 1].map((sd) => `<ellipse cx="${sd * (kx + 16)}" cy="-8" rx="34" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/>`).join('');
    const sombra = `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 4 * s)}" rx="${f1(160 * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
    const joelhos = G(o.x, o.y, s, `<g transform="scale(1 ${r3(Math.max(0.02, k))})">${pes + perna(-1) + perna(1)}</g>`);
    const corpo = `${clip}<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`;
    return { ...L, sombra, corpo, joelhos, tudo: sombra + corpo + L.cabeca + joelhos + L.bracoL + L.bracoR };
  }
  // Deitado de lado: como o figGira, mas o corpo fica mais fino na largura (kx) e um pouco mais comprido (ky), para
  // não virar uma caixa (o tronco do boneco é tão largo quanto comprido); a cabeça não muda. extra: svg no mesmo
  // sistema do boneco (antes de girar, já afinado), desenhado por cima do corpo e antes do braço da frente.
  function deita(o, rot, px, py, kx = 1, ky = 1, extra = '') {
    const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true });
    const fino = (x) => (x ? `<g transform="scale(${r3(kx)} ${r3(ky)})">${x}</g>` : '');
    const gira = (x) => (x ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${x}</g>` : '');
    const ex = extra ? fino(`<g transform="translate(0 ${f1(190 * s)}) scale(${r3(s)})">${extra}</g>`) : '';
    const R = { tras: gira(fino(L.tras)), pes: gira(fino(L.pes)), corpo: gira(fino(L.corpo)), ombros: gira(fino(L.ombros)), bracoL: gira(fino(L.bracoL)), bracoR: gira(fino(L.bracoR)), cabeca: gira(L.cabeca), extra: gira(ex) };
    const bk = (a) => a && a.back, fr = (a) => a && a.front;
    R.tudo = R.tras + (bk(o.armL) ? R.bracoL : '') + (bk(o.armR) ? R.bracoR : '') + R.pes + R.corpo + (!bk(o.armL) && !fr(o.armL) ? R.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? R.bracoR : '') + R.ombros + R.cabeca + R.extra + (fr(o.armL) ? R.bracoL : '') + (fr(o.armR) ? R.bracoR : '');
    return R;
  }
  // a nuca e a coroa de quem está de costas (cobre o rosto do boneco): mesmo lugar da cabeça do fig
  function nuca(c, glint = 0, crownRot = 0) {
    let g = `<circle r="101" fill="${c.hair}" ${stk(6.5)}/><path d="M -70 -60 Q -20 -96 40 -84" fill="none" stroke="${shade(c.hair, 1.6)}" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`;
    g += [-1, 1].map((sx) => `<path d="M ${sx * 96} -10 q ${sx * 22} 14 ${sx * 2} 40" fill="${c.skin}" ${stk(5)}/>`).join('');
    g += `<g transform="translate(0 -90) rotate(${f1(crownRot)})">${crownSvg(c.gems, glint)}</g>`;
    return g;
  }

  // giesta (1 Kings 19:4): arbusto do deserto, muitos galhos finos e retos que saem da base, folhinhas e flor branca
  function giesta(x, base, s, t, o = {}) {
    const r = rng(o.seed || 31), cor = o.cor || '#7E8A5A', dk = shade(cor, 0.78);
    let tr = '', fo = '';
    for (let i = 0; i < 24; i++) {
      const a = -PI / 2 + (r() - 0.5) * 2.3, L = 230 + r() * 210, bend = (r() - 0.5) * 70, sw = Math.sin(t * 1.2 + i * 0.7) * 5;
      const x0 = (r() - 0.5) * 34, x1 = Math.cos(a) * L * 1.15 + sw, y1 = Math.sin(a) * L, cx = x1 * 0.45 + bend, cy = y1 * 0.55, w = 6 + r() * 4;
      const d = `M ${f1(x0)} 0 Q ${f1(cx)} ${f1(cy)} ${f1(x1)} ${f1(y1)}`;
      tr += `<path d="${d}" fill="none" stroke="${o.ol || OL}" stroke-width="${f1(w + 7)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.galho || '#6B5238'}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
      for (let k = 0; k < 5; k++) {
        const u = 0.42 + k * 0.13, px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, py = 2 * (1 - u) * u * cy + u * u * y1;
        const la = a + (k % 2 ? 0.7 : -0.7);
        fo += `<ellipse cx="${f1(px + Math.cos(la) * 16)}" cy="${f1(py + Math.sin(la) * 16)}" rx="20" ry="8" transform="rotate(${f1(la * 180 / PI)} ${f1(px + Math.cos(la) * 16)} ${f1(py + Math.sin(la) * 16)})" fill="${k % 2 ? cor : dk}" stroke="${o.ol || OL}" stroke-width="3"/>`;
        if (o.flor !== false && r() < 0.35) fo += `<circle cx="${f1(px + (r() - 0.5) * 20)}" cy="${f1(py - 6)}" r="6" fill="${o.florCor || '#F4EFE2'}" stroke="${o.ol || OL}" stroke-width="2"/>`;
      }
    }
    return G(x, base, s, `<ellipse cx="0" cy="6" rx="300" ry="34" fill="#000" opacity="0.16"/>` + tr + fo);
  }
  // pão assado sobre brasas (1 Kings 19:6)
  function paoBrasas(x, y, s, t) {
    let g = `<ellipse cx="0" cy="8" rx="70" ry="16" fill="#2A1A14" ${stk(4)}/>`;
    for (let i = 0; i < 9; i++) { const bx = -52 + i * 13, by = 2 - (i % 3) * 5, k = 0.6 + 0.4 * Math.sin(t * 7 + i * 1.9); g += `<circle cx="${bx}" cy="${by}" r="${9 + (i % 2) * 3}" fill="${mix('#7A1E10', '#FF8A2A', k)}" stroke="#2A1A14" stroke-width="2.5"/>`; }
    g += [-60, 60].map((sx) => `<ellipse cx="${sx}" cy="4" rx="16" ry="11" fill="#6A625A" ${stk(3.5)}/>`).join('');
    g += `<g transform="translate(0 -18)">${paoSvg(0, 0, 0.95)}</g>`;
    for (let i = 0; i < 2; i++) { const ph = ((t * 0.6 + i * 0.5) % 1); g += `<path d="M ${-14 + i * 26} ${f1(-40 - ph * 60)} q 10 -14 0 -28 q -10 -14 0 -28" fill="none" stroke="#F3EEE4" stroke-width="5" stroke-linecap="round" opacity="${r3(0.5 * (1 - ph))}"/>`; }
    return brilho(x, y - 10 * s, 120 * s, 0.5) + G(x, y, s, g);
  }
  // folha de videira (cinco pontas) e cacho de uva
  function folhaVide(x, y, s, rot, cor) {
    const d = 'M 0 0 C -30 -10 -70 -10 -84 -40 C -70 -48 -56 -46 -50 -52 C -74 -76 -70 -106 -48 -118 C -36 -100 -24 -96 -16 -100 C -20 -128 -6 -150 0 -158 C 6 -150 20 -128 16 -100 C 24 -96 36 -100 48 -118 C 70 -106 74 -76 50 -52 C 56 -46 70 -48 84 -40 C 70 -10 30 -10 0 0 Z';
    return G(x, y, s, `<path d="${d}" fill="${cor}" ${stk(5)}/><path d="M 0 0 L 0 -140 M 0 -30 L -64 -46 M 0 -30 L 64 -46 M 0 -60 L -46 -104 M 0 -60 L 46 -104" fill="none" stroke="${shade(cor, 0.75)}" stroke-width="4" stroke-linecap="round"/>`, rot);
  }
  function cacho(x, y, s, t, cor = '#6B4A7A', gl = 0) {
    const rows = [5, 5, 4, 4, 3, 2, 1];
    let g = `<path d="M 0 -30 Q 6 -60 -10 -84" fill="none" ${stk(8)}/><path d="M 0 -30 Q 6 -60 -10 -84" fill="none" stroke="#5A4630" stroke-width="4"/>`;
    rows.forEach((n, ri) => { for (let k = 0; k < n; k++) { const bx = (k - (n - 1) / 2) * 26 + (ri % 2) * 3, by = -20 + ri * 22; g += `<circle cx="${bx}" cy="${by}" r="15" fill="${cor}" ${stk(3.5)}/><circle cx="${bx - 5}" cy="${by - 5}" r="4" fill="#FFFFFF" opacity="0.35"/>`; } });
    if (gl > 0.02) g += estrela(-20, 0, 26, gl);
    return G(x, y, s, g, Math.sin(t * 1.3 + x * 0.01) * 3);
  }
  // mureta de pedra (primeiro plano)
  function mureta(x0, x1, y, h, seed = 5) {
    const r = rng(seed);
    let s = rect(x0, y, x1 - x0, h, '#CDB38E', stk(6));
    for (let yy = y, row = 0; yy < y + h - 10; yy += 54, row++) { let x = x0 - (row % 2) * 60; while (x < x1) { const w = 110 + r() * 80; const ww = Math.min(w, x1 - x) - 10 - Math.max(0, x0 - x); if (ww > 8) s += `<rect x="${f1(Math.max(x0, x) + 5)}" y="${f1(yy + 5)}" width="${f1(ww)}" height="44" rx="10" fill="${r() < 0.5 ? '#D9C29C' : '#C4A884'}" stroke="#A88E6A" stroke-width="3"/>`; x += w; } }
    return s + `<rect x="${x0 - 10}" y="${y - 18}" width="${x1 - x0 + 20}" height="30" rx="10" fill="#D9C4A2" ${stk(6)}/>`;
  }
  // o recado enrolado: o rolo, a fita e a cera vermelha
  function rolo(x, y, s, rot = 0) {
    return G(x, y, s, `<rect x="-74" y="-24" width="148" height="48" rx="22" fill="#EBDCB8" ${stk(5)}/><path d="M -60 -10 L 60 -10" stroke="#D9C79E" stroke-width="6" stroke-linecap="round"/><ellipse cx="72" cy="0" rx="11" ry="23" fill="#D9C79E" ${stk(4)}/><ellipse cx="72" cy="0" rx="4" ry="9" fill="#B9A67E"/><path d="M -34 -24 L -34 24" stroke="#8E2F45" stroke-width="10"/><circle cx="-34" cy="2" r="15" fill="#B8343A" ${stk(4)}/><circle cx="-38" cy="-2" r="4" fill="#E8787A" opacity="0.7"/>`, rot);
  }
  // relógio de sol: uma estaca com pedrinhas em arco no chão
  function estaca(x, y, s) {
    return G(x, y, s, `<rect x="-9" y="-200" width="18" height="206" rx="6" fill="#7A5A3A" ${stk(5)}/><ellipse cx="0" cy="4" rx="34" ry="10" fill="#6A625A" ${stk(4)}/>`);
  }
  // mesa do palácio (o pergaminho em cima)
  const lamp = (x, y, s, t, ap = 0) => lamparina(x, y, s, t, ap);

  // ================================================================ 25. "Que os deuses me castiguem..."
  function fundoNoite(t, k = 1.5, cy = 420, junto = '') {
    // o salão desfocado; junto: o que vai desfocado com ele (a lamparina da frente), num desfoque só
    return borra(`<g transform="translate(960 ${cy}) scale(${k}) translate(-960 ${-cy})">${salaoW(t, { noite: true, trono: false })}</g>` + tela('#1A0610', 0.4) + junto);
  }
  // close de Jezabel com a luz vermelha da lamparina de lado. fase 0: começo da frase; fase 1: o fim ("com a deles")
  function scJez(t, fase) {
    const boca = bocaDe(t, 25), X = 860, S = 2.0, HY = 430, Y = HY + 398 * S;
    const tC = wt(25, 'deal'), tR = wt(25, 'severely'), tD = wt(25, 'killed'), tV = wt(25, 'your');
    let armR, hy = boca * 7, tilt = Math.sin(t * 1.7) * 1.5, look = [0.1, 0.05], brow = [[0.75, 0.05], [0.55, 0.2]], lid = 0.32, smirk = 0.35, curve = -0.05;
    if (fase === 0) {
      const sobe = EZ.over(prog(t, tC - 0.16, tC + 0.12)), aperta = prog(t, tR - 0.1, tR + 0.5);
      const sh = Math.sin(aperta * PI * 5) * 10 * (1 - aperta);
      armR = { to: [lerp(112, 170, sobe) + sh, lerp(-120, -378, sobe) + sh * 0.6], hand: sobe > 0.3 ? 'fist' : 'mitt', l1: 100, l2: 96 };
      hy += -8 * E.out(prog(t, tC - 0.1, tC + 0.2));
      tilt += -3 * sobe;
      brow = [[lerp(0.5, 0.85, sobe), 0.05], [lerp(0.4, 0.6, sobe), 0.2]];
    } else {
      const fecha = EZ.over(prog(t, tD - 0.12, tD + 0.08)), sobe = E.out(prog(t, T.v25, T.v25 + 0.35));
      armR = { to: [lerp(150, 162, sobe) - 8 * fecha, lerp(-160, -340, sobe) - 12 * fecha], hand: fecha > 0.4 ? 'fist' : 'open', l1: 100, l2: 96 };
      const fimS = prog(t, tD + 0.05, fim(25) + 0.25);
      smirk = lerp(0.4, 1, E.inOut(fimS)); curve = lerp(-0.05, 0.5, E.inOut(fimS)); lid = lerp(0.32, 0.52, fimS);
      look = [lerp(0.1, -0.08, prog(t, tV, tV + 0.3)), 0.05];
      brow = [[0.65, 0.1], [lerp(0.45, -0.35, fimS), lerp(0.2, 0.7, fimS)]];
      tilt += 4 * E.inOut(fimS);
    }
    const jz = fig({ x: X, y: Y, s: S, c: JEZ, crown: true, noShadow: true, t, hy, tilt, bob: Math.sin(t * 2.1) * 2.5,
      face: { liner: [1, 1], lid, smirk, curve, open: boca, mw: 28, look, brow, blink: boca > 0.05 ? 0 : piscar(t, 1.4), ear: Math.sin(t * 5) * 4, glint: 0.3 + 0.3 * Math.sin(t * 2.3) },
      armL: { to: [-104, -140] }, armR });
    let s = fundoNoite(t, 1.5, 420, lamp(330, 1040, 2.4, t));
    s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR;
    s += luzLado(250, 1750, '#FF3A1E', 0.34, '#08030A', 0.62);
    const z = fase === 0 ? kf(t, [[T.a25, 1.0], [tC - 0.14, 1.025, EZ.lin], [tC + 0.1, 1.06, E.out], [T.c25, 1.08, EZ.lin]]) : kf(t, [[T.v25, 1.1], [T.a26, 1.16, EZ.lin]]);
    return out(olha(s, X, HY + 40, z), { vig: 1.35 });
  }

  // o entardecer perto de Jezreel (Elias depois do Carmelo, 1 Kings 18:46)
  function crepusculo(t, o = {}) {
    let s = ceu('sangue', t, { solX: o.solX ?? 380, solY: o.solY ?? 600 });
    s += hills(660, 46, 0.003, 71, '#7A3B33', 0, -600, 2520);
    if (o.cidade !== false) s += jezreel(o.jx ?? 380, 668, 0.5, t, { wall: '#9A5A4A', shade: '#7A4038', hill: '#6A3430', ol: '#3A1A1A', janela: 0.9 });
    s += hills(730, 36, 0.0046, 73, '#5F2E29', 0, -600, 2520);
    s += rect(-600, 780, 3120, 900, '#6E3C30') + `<line x1="-600" y1="780" x2="2520" y2="780" stroke="#3A1A18" stroke-width="5"/>`;
    const r = rng(o.seed || 17);
    for (let i = 0; i < 22; i++) { const x = -500 + r() * 2900, y = 800 + r() * 500, k = 0.6 + (y - 780) / 600; s += r() < 0.5 ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(18 * k)}" ry="${f1(9 * k)}" fill="#5A3028" stroke="#3A1A18" stroke-width="3"/>` : `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-24 * k)} ${f1(-6 * k)} ${f1(-40 * k)} M ${f1(x + 8 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-18 * k)} ${f1(12 * k)} ${f1(-30 * k)}" stroke="#4A2A22" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // o mensageiro chega sem fôlego e lê o recado; Elias escuta (o texto diz que ela mandou o mensageiro "para dizer-lhe")
  function scRecado(t) {
    const t0 = T.c25, boca = bocaDe(t, 25), tN = wt(25, 'not'), tV = wt(25, 'life');
    const abre = EZ.over(prog(t, t0, t0 + 0.28));
    const ms = fig({ x: 730, y: 930, s: 0.96, c: MENSAGEIRO, t, bob: Math.sin(t * 9) * 4, hy: boca * 4, lean: 2,
      face: { look: [kf(t, [[t0, 0.1], [117.2, 0.1], [117.35, 0.85, EZ.snap], [117.9, 0.85], [118.05, 0.1, EZ.snap]]), kf(t, [[t0, 0.75], [117.2, 0.75], [117.35, -0.1, EZ.snap], [117.9, -0.1], [118.05, 0.75, EZ.snap]])], open: boca, mw: 24, sweat: true, brow: [[-0.3, 0.4], [-0.3, 0.4]], blink: piscar(t, 0.6) },
      armL: { to: [-96, -214], front: true }, armR: { to: [96, -214], front: true } });
    const susto = E.out(prog(t, tN - 0.1, tN + 0.3)), mao = EZ.over(prog(t, tV - 0.25, tV + 0.05));
    const el = fig({ x: 1190, y: 930, s: 1.0, c: ELM, t, bob: Math.sin(t * 2) * 2, hy: -susto * 8, lean: -2 * susto, cloakWind: 0.15 + 0.05 * Math.sin(t * 3),
      face: { look: [-0.85, lerp(0.35, 0.55, susto)], wide: susto * 0.7, brow: [[lerp(0.1, -0.6, susto), lerp(0, 0.8, susto)], [lerp(0.1, -0.6, susto), lerp(0, 0.8, susto)]], curve: -0.2 - 0.3 * susto, blink: piscar(t, 1.9) * (1 - susto) },
      armL: { to: [-108, -128] }, armR: { to: [lerp(108, 26, mao), lerp(-128, -300, mao)], hand: 'open', front: mao > 0.5 } });
    let s = crepusculo(t);
    s += el.sombra + el.tras + el.pes + el.corpo + (mao > 0.5 ? '' : el.bracoR) + el.bracoL + el.ombros + el.cabeca + (mao > 0.5 ? el.bracoR : '');
    s += ms.sombra + ms.tras + ms.pes + ms.corpo + ms.ombros + ms.cabeca;
    s += pergaminho(730, 930 - 214 * 0.96, 0.52, { aberto: abre, h: 250 }) + ms.bracoL + ms.bracoR;
    s += tela('#2A0E1A', 0.18);
    return out(olha(s, 960, 640, 1.0 + 0.06 * prog(t, t0, T.v25)), { vig: 1.2 });
  }

  // ================================================================ 26. "Traduzindo: amanhã, a esta hora, você morre."
  function scLe(t) {
    const X = 960, S = 2.0, HY = 390, Y = HY + 398 * S, tA = wt(26, 'tomorrow');
    const susto = EZ.over(prog(t, tA - 0.06, tA + 0.18));
    const lx = Math.sin((t - T.a26) * 7.5) * 0.35 * (1 - susto);
    const el = fig({ x: X, y: Y, s: S, c: ELM, noShadow: true, t, hy: 6 - susto * 16, bob: Math.sin(t * 2) * 2, cloakWind: 0.1,
      face: { look: [lx, lerp(0.8, 0.3, susto)], wide: susto * 0.8, brow: [[lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)], [lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)]], mouth: susto > 0.5 ? 'o' : null, curve: -0.2, blink: piscar(t, 2.2) * (1 - susto) },
      armL: { to: [-86, -208], front: true, hand: 'mitt' }, armR: { to: [86, -208], front: true, hand: 'mitt' } });
    let s = borra(`<g transform="translate(960 540) scale(1.4) translate(-960 -540)">${crepusculo(t, { solX: 1500, solY: 640, jx: 1500 })}</g>`);
    s += el.tras + el.corpo + el.ombros + el.cabeca;
    const treme = susto * Math.sin(t * 50) * 3;
    s += pergaminho(X + treme, Y - 208 * S, 0.96, { aberto: 1, h: 230, rot: -2 + treme * 0.3 });
    s += el.bracoL + el.bracoR;
    s += luzLado(-200, 1900, '#FF7A3A', 0.0, '#14060C', 0.45) + brilho(1600, 500, 700, 0.35);
    return out(olha(s, X, 520, kf(t, [[T.a26, 1.0], [tA - 0.06, 1.03, EZ.lin], [tA + 0.12, 1.08, E.out], [T.b26, 1.1, EZ.lin]])), { vig: 1.3 });
  }
  // o sol desce e a sombra da estaca anda até a marca; Elias engole em seco
  function scSombra(t) {
    const t0 = T.b26, tM = wt(26, 'dead'), p = E.inOut(prog(t, t0, tM));
    const solY = lerp(470, 676, p), solX = lerp(430, 360, p);
    let s = crepusculo(t, { solX, solY, cidade: false });
    s += tela('#1A0610', 0.25 * p);
    const GX = 700, GY = 900, MX = 1250;
    // as pedrinhas das horas, em fila no chão; a última, vermelha e riscada, é a marca
    for (let i = 0; i < 5; i++) { const mx = 860 + i * 97.5, my = 904 + i * 3, ult = i === 4; s += `<ellipse cx="${f1(mx)}" cy="${f1(my)}" rx="${ult ? 30 : 17}" ry="${ult ? 12 : 8}" fill="${ult ? '#B8564A' : '#8A6A5A'}" ${stk(3.5)}/>`; }
    s += `<path d="M ${MX - 22} 924 l 44 -8" stroke="#2A1014" stroke-width="5" stroke-linecap="round"/>`;
    // a sombra da estaca: cresce com o sol baixando, até a ponta tocar a marca
    const L = lerp(130, MX - GX, p), tx = GX + L, ty = GY + 3 + L * 0.024;
    s += `<path d="M ${GX} ${GY - 9} L ${f1(tx)} ${f1(ty - 3)} L ${f1(tx + 6)} ${f1(ty + 1)} L ${f1(tx)} ${f1(ty + 5)} L ${GX} ${GY + 9} Z" fill="#1A080C" opacity="0.72"/>`;
    if (t > tM) s += brilho(MX, 906, 120, 0.5 * Math.sin(prog(t, tM, tM + 0.5) * PI));
    s += estaca(GX, GY, 1.0);
    // Elias olha a sombra chegando; na palavra, engole em seco
    const g = prog(t, tM - 0.05, tM + 0.35), engole = Math.sin(g * PI);
    const el = fig({ x: 1420, y: 930, s: 1.02, c: ELM, t, bob: Math.sin(t * 2) * 2, squash: 0.05 * engole, hy: 8 * engole, cloakWind: 0.2,
      face: { look: [lerp(-0.75, -0.45, p), 0.85], wide: lerp(0.3, 0.85, prog(t, tM - 0.1, tM + 0.1)), brow: [[-0.6, 0.6], [-0.6, 0.6]], mouth: g > 0 && g < 0.45 ? 'o' : null, curve: g >= 0.45 ? -0.6 : -0.3, mw: g >= 0.45 ? 18 : 24, sweat: t > tM, blink: piscar(t, 0.8) * (t < tM - 0.3 ? 1 : 0) },
      armL: { to: [-112, -150], hand: 'fist', prop: (x, y) => rolo(x + 2, y + 6, 0.62, 78) }, armR: { to: [lerp(108, 40, engole), lerp(-128, -280, engole)], hand: 'open' } });
    s += `<path d="M 1420 934 L 2500 990 L 2500 1060 L 1420 944 Z" fill="#1E0C10" opacity="0.32"/>`;
    s += el.tudo;
    const [sx, sy] = tremor(t, tM, 12, 0.35);
    return out(olha(s, 1080, 660, 1.04 + 0.06 * prog(t, t0, T.a27), sx, sy), { vig: 1.25 });
  }

  // ================================================================ 27. o fogo que ele tinha visto; o medo; a fuga
  function altarCarmelo(x, y, t, fogo = 0) {
    let s = `<ellipse cx="${x}" cy="${y + 16}" rx="250" ry="40" fill="#5A7A8A" ${stk(5)}/><ellipse cx="${x}" cy="${y + 12}" rx="200" ry="28" fill="#B8A07E"/>`;
    const fila = (n, yy, w) => { let g = ''; for (let i = 0; i < n; i++) g += `<rect x="${f1(x - (n * w) / 2 + i * w + 3)}" y="${yy}" width="${w - 6}" height="44" rx="12" fill="${(i + n) % 2 ? '#B9AE9A' : '#A89C88'}" ${stk(5)}/>`; return g; };
    s += fila(5, y - 44, 70) + fila(4, y - 88, 70) + fila(3, y - 132, 70);
    s += [[-80, -150, 8], [0, -158, -4], [80, -150, -10], [-40, -170, 14], [40, -172, -12]].map(([dx, dy, r]) => `<rect x="${x + dx - 70}" y="${y + dy}" width="140" height="22" rx="10" fill="#8A6642" ${stk(5)} transform="rotate(${r} ${x + dx} ${y + dy + 11})"/>`).join('');
    s += [[-50, -186], [10, -192], [60, -184]].map(([dx, dy]) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="34" ry="20" fill="#9A4A3A" ${stk(5)}/>`).join('');
    if (fogo > 0) s += flames(x - 80, y - 140, 3.0 * fogo, t, 3) + flames(x + 80, y - 140, 2.8 * fogo, t + 0.5, 7) + flames(x, y - 170, 3.6 * fogo, t + 1, 11) + embers(x, y - 160, t, 24, 5, 420);
    return s;
  }
  function scFogo(t) {
    const t0 = T.a27, tF = wt(27, 'fire') - 0.12, k = E.out(prog(t, tF, tF + 0.3));
    let s = ceu('tarde', t, { solX: 1650, solY: 260 });
    s += tela('#2A2430', 0.62 * prog(t, t0, tF - 0.3)) + hills(600, 60, 0.0028, 81, '#C8B48C', 0, -600, 2520) + rect(-600, 700, 3120, 900, '#B8A07E') + `<line x1="-600" y1="700" x2="2520" y2="700" ${stk(5)}/>`;
    // a luz que se abre no céu e a coluna de fogo
    s += brilho(760, -60, 360 + 300 * prog(t, t0 + 0.6, tF), 0.3 + 0.6 * prog(t, t0 + 0.6, tF), 'jzGlowW');
    if (t > tF) {
      const w = 170 + 90 * k + Math.sin(t * 30) * 10, id = 'b3f' + (UID++);
      s += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF7A1E" stop-opacity="0"/><stop offset="0.3" stop-color="#FFB43C" stop-opacity="0.9"/><stop offset="0.5" stop-color="#FFF6D6"/><stop offset="0.7" stop-color="#FFB43C" stop-opacity="0.9"/><stop offset="1" stop-color="#FF7A1E" stop-opacity="0"/></linearGradient>`;
      s += `<path d="M ${f1(760 - w * 0.7)} -500 L ${f1(760 + w * 0.7)} -500 L ${f1(760 + w)} 700 L ${f1(760 - w)} 700 Z" fill="url(#${id})" opacity="${r3(0.85 * (1 - 0.45 * prog(t, tF + 0.4, tF + 1)))}"/>` + brilho(760, 680, 520, 0.4);
    }
    s += tela('#2A2430', 0.3 * prog(t, t0, tF - 0.3) * (1 - k)) + altarCarmelo(760, 860, t, k);
    // Elias de joelhos, braços erguidos (as pedras da frente escondem as pernas)
    const recua = E.out(prog(t, tF, tF + 0.2));
    s += fig({ x: 1330, y: 990, s: 0.96, c: ELM, t, lean: -4 * recua, hy: -6 * recua, cloakWind: 0.05 + 0.25 * k,
      face: { look: [-0.4, -0.85], wide: 0.3 + 0.6 * recua, brow: [[-0.4, 0.7], [-0.4, 0.7]], mouth: t > tF ? 'o' : null, open: 0.4, blink: t > tF ? 0 : 1 },
      armL: { to: [lerp(-150, -170, recua), -540], hand: 'open' }, armR: { to: [lerp(150, 170, recua), -540], hand: 'open' } }).tudo;
    s += `<path d="M 1060 1100 Q 1080 880 1220 870 Q 1330 820 1450 876 Q 1600 880 1620 1100 Z" fill="#A89C88" ${stk(6)}/><path d="M 1150 940 q 60 -20 120 0 M 1420 920 q 50 -14 100 4" fill="none" stroke="#8A7E6A" stroke-width="5" stroke-linecap="round"/>`;
    s += tela('#FFF8E8', 0.9 * (1 - prog(t, tF + 0.02, tF + 0.45)) * (t > tF ? 1 : 0));
    const [sx, sy] = tremor(t, tF + 0.05, 26, 0.7);
    return memoria(olha(s, 1000, 560, kf(t, [[t0, 1.0], [tF, 1.06, EZ.lin], [tF + 0.2, 1.12, E.out], [T.m27, 1.14, EZ.lin]]), sx, sy), t, t0);
  }
  function scMedo(t) {
    const t0 = T.m27, X = 960, S = 2.1, HY = 420, Y = HY + 398 * S;
    const tr = Math.sin(t * 46) * 3, tras = kf(t, [[t0, 0.2], [t0 + 0.1, -0.95, EZ.snap], [t0 + 0.5, -0.95], [t0 + 0.6, 0.9, EZ.snap]]);
    const el = fig({ x: X + tr, y: Y, s: S, c: ELM, noShadow: true, t, hy: -6, hx: tr * 0.5, bob: Math.sin(t * 11) * 2, tilt: tras * -4, cloakWind: 0,
      face: { look: [tras, 0.1], wide: 0.95, brow: [[-0.85, 0.9], [-0.85, 0.9]], mouth: 'o', open: 0.1, mw: 18, sweat: true },
      armL: { to: [-78, -330], hand: 'open', front: true }, armR: { to: [78, -334], hand: 'open', front: true } });
    let s = borra(`<g transform="translate(960 540) scale(1.5) translate(-960 -540)">${crepusculo(t, { solX: 1500, solY: 700, jx: 560 })}</g>`) + tela('#14081A', 0.35);
    s += el.tudo;
    const bat = (a) => Math.sin(prog(t, a, a + 0.22) * PI);
    s += escuro(960, 500, 900, '#3A0610', 0.5 + 0.3 * Math.max(bat(t0 + 0.04), bat(t0 + 0.42)), 0.4);
    return out(olha(s, X, 520, kf(t, [[t0, 1.1], [t0 + 0.12, 1.18, E.out], [T.f27, 1.22, EZ.lin]])), { vig: 1.4 });
  }
  function scFuga(t) {
    const t0 = T.f27, u = t - t0, ph = t * 15.5, sw = Math.sin(ph);
    let s = ceu('noite', t, { luaX: 1500, luaY: 150, seed: 11, yMax: 560 });
    s += hills(610, 70, 0.0026, 91, '#2E2A40', u * 120, -600, 2520) + hills(700, 60, 0.0036, 93, '#262236', u * 340, -600, 2520);
    s += rect(-600, 800, 3120, 900, '#2A2430') + `<line x1="-600" y1="800" x2="2520" y2="800" stroke="#14101A" stroke-width="5"/>`;
    for (let i = 0; i < 9; i++) { const x = (((i * 360 - u * 1300) % 3240) + 3240) % 3240 - 600, y = 830 + (i % 3) * 40; s += i % 2 ? `<ellipse cx="${f1(x)}" cy="${y}" rx="36" ry="16" fill="#3A3240" stroke="#14101A" stroke-width="4"/>` : `<path d="M ${f1(x)} ${y} q 10 -50 -12 -86 M ${f1(x + 14)} ${y} q 6 -40 30 -66 M ${f1(x - 10)} ${y} q -10 -30 -34 -44" stroke="#3A3A2E" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
    // a fuga: corre olhando para trás, a capa voando
    const tras = kf(t, [[t0, 0.85], [t0 + 0.55, 0.85], [t0 + 0.66, -1, EZ.snap], [t0 + 1.15, -1], [t0 + 1.26, 0.85, EZ.snap]]);
    const x = 880 + Math.sin(u * 2.4) * 14;
    s += rastro(x - 60, 890, t, { n: 7, len: 380, s: 0.6, rate: 2.4, c: '#4A4250' });
    s += fig({ x, y: 900 - 58 * 0.96, s: 0.96, c: ELM, t, walk: ph, legs: ph, lean: 11, cloakWind: 0.5 + 0.08 * Math.sin(t * 9), tilt: tras < 0 ? -8 : 4,
      face: { look: [tras, 0], wide: 0.6, brow: [[-0.7, 0.7], [-0.7, 0.7]], open: 0.25 + 0.15 * Math.abs(sw), mw: 20, sweat: true },
      armL: { to: [-96 + 30 * sw, -210 - 44 * sw], hand: 'fist' }, armR: { to: [96 + 30 * sw, -210 + 44 * sw], hand: 'fist' } }).tudo;
    s += riscos(t, { seed: 4, n: 8, y0: 300, y1: 900, sp: 1600, c: '#9FB3E6', op: 0.25 });
    let mato = '';
    for (let i = 0; i < 5; i++) { const mx = (((i * 560 - u * 3000) % 2800) + 2800) % 2800 - 500; mato += `<path d="M ${f1(mx)} 1180 q 20 -120 -24 -190 q 70 70 84 190 q 24 -110 80 -150 q -24 90 -8 150 Z" fill="#17141C"/>`; }
    s += `<g filter="url(#jzBlurH)">${mato}</g>` + escuro(960, 600, 1300, '#06060F', 0.45, 0.35);
    return out(olha(s, 960, 600, 1.02 + 0.04 * prog(t, t0, T.a28), 0, Math.sin(ph * 2) * 4), { vig: 1.35 });
  }

  // ================================================================ 28. os 450 não fizeram Elias recuar; um recado dela fez
  function scCarmelo(t) {
    const t0 = T.a28, tN = wt(28, 'couldnt') - 0.05, av = EZ.over(prog(t, tN, tN + 0.35)), tE = wt(28, 'Elijah');
    let s = ceu('tarde', t, { solX: 1700, solY: 260 }) + hills(600, 60, 0.0028, 81, '#C8B48C', 0, -800, 2720) + rect(-800, 700, 3520, 900, '#B8A07E') + `<line x1="-800" y1="700" x2="2720" y2="700" ${stk(5)}/>`;
    // o altar de Baal atrás deles
    s += `<rect x="120" y="560" width="300" height="140" rx="14" fill="#A89C88" ${stk(6)}/>` + [0, 1, 2].map((i) => `<rect x="${150 + i * 90}" y="530" width="70" height="40" rx="10" fill="#B9AE9A" ${stk(5)}/>`).join('');
    s += `<g transform="translate(${f1(70 * av)} 0)">` + multidao(t, { x0: -700, x1: 1150, y0: 700, y1: 960, fileiras: 4, n: 15, s0: 0.34, s1: 0.78, c: BAALITA, seed: 33, pula: 14 + 10 * av, olhar: 0.8,
      bracos: (i, tt) => clamp(0.55 + 0.35 * Math.sin(tt * 6 + i) - 0.55 * av), boca: (i, tt) => 0.4 + 0.5 * Math.abs(Math.sin(tt * 7 + i * 1.3)) }) + `</g>`;
    // Elias sozinho, firme: não recua um passo; o vento da multidão mexe a capa
    const firme = E.out(prog(t, tE - 0.2, tE + 0.3));
    s += fig({ x: 1700, y: 950, s: 0.96, c: ELM, t, lean: -1 + 3 * firme, cloakWind: 0.08 + 0.22 * av + 0.04 * Math.sin(t * 9), hy: -4 * firme, tilt: -3 * firme,
      face: { look: [-0.9, -0.1], brow: [[0.7, 0], [0.7, 0]], curve: -0.15, lid: 0.15, blink: piscar(t, 3.1), sway: 6 * av },
      armL: { to: [30, -196], hand: 'fist', front: true }, armR: { to: [-24, -210], hand: 'fist', front: true } }).tudo;
    const pan = E.inOut(prog(t, 132.9, tE + 0.1));
    return memoria(olha(s, lerp(520, 1480, pan), lerp(640, 620, pan), lerp(1.12, 1.08, pan) + 0.04 * prog(t, tE, T.b28)), t, t0);
  }
  function scEncolhido(t) {
    const t0 = T.b28, tD = wt(28, 'her'), tF = wt(28, 'did');
    let s = ceu('noite', t, { luaX: 1640, luaY: 130, seed: 29, yMax: 480 }) + hills(640, 60, 0.003, 95, '#332E46', 0, -600, 2520) + hills(700, 40, 0.0044, 97, '#2A2638', 0, -600, 2520);
    s += rect(-600, 760, 3120, 900, '#2E2830') + `<line x1="-600" y1="760" x2="2520" y2="760" stroke="#14101A" stroke-width="5"/>`;
    const r = rng(61);
    for (let i = 0; i < 18; i++) { const x = -500 + r() * 2900, y = 790 + r() * 450; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 + r() * 16)}" ry="${f1(7 + r() * 5)}" fill="#3A3240" stroke="#14101A" stroke-width="3"/>`; }
    // a pedra atrás dele
    s += `<path d="M 1330 930 Q 1320 700 1450 660 Q 1580 630 1650 720 Q 1720 800 1700 930 Z" fill="#4A4250" ${stk(6)}/><path d="M 1420 700 q 60 -30 130 -10" fill="none" stroke="#625A6A" stroke-width="8" stroke-linecap="round"/>`;
    // Elias encolhido, abraçando os joelhos, tremendo; no "fez" se encolhe mais
    const enc = E.out(prog(t, tF - 0.04, tF + 0.14)), tr = Math.sin(t * 52) * (2.5 + 3 * enc);
    s += sentado({ x: 1250 + tr, y: 930, s: 1.05, c: ELIAS, t, hy: 12 + 14 * enc, squash: 0.03 * enc, tilt: -4,
      face: { look: [-0.95, 0.6], wide: 0.95, brow: [[-0.9, 0.9], [-0.9, 0.9]], mouth: 'o', open: 0.1 + 0.3 * enc, mw: 16, sweat: true },
      armL: { to: [-8, -238 + 10 * enc], hand: 'mitt', front: true }, armR: { to: [8, -232 + 10 * enc], hand: 'mitt', front: true } }).tudo;
    // o recado: um rolinho no chão, que o vento mexe e empurra um pouco
    const rola = E.out(prog(t, tF - 0.22, tF + 0.08)) * 40;
    s += `<ellipse cx="${f1(560 + rola)}" cy="930" rx="80" ry="12" fill="#000" opacity="0.35"/>` + rolo(560 + rola, 905 - Math.abs(Math.sin(rola * 0.12)) * 6, 0.72, Math.sin(t * 3) * 2);
    s += brilho(560 + rola, 895, 190, 0.3, 'jzGlowW');
    const vai = E.inOut(prog(t, tD - 0.42, tD - 0.05));
    const [sx, sy] = tremor(t, tF, 12, 0.3);
    return out(olha(s, lerp(600, 1060, vai), lerp(860, 700, vai), lerp(2.2, 1.2, vai), sx, sy), { vig: 1.35 });
  }

  // ================================================================ 29. um dia inteiro deserto adentro; a giesta
  const AURORA = ['#2A3050', '#C98A7A', '#F6D3A0'], DIA = ['#8EC3EE', '#D5E8F7', '#F6EEDC'], TARDE = ['#E8955A', '#F4C88E', '#FBE6C4'];
  function ceuDia(p) {
    const A = p < 0.5 ? AURORA : DIA, B = p < 0.5 ? DIA : TARDE, k = p < 0.5 ? p * 2 : (p - 0.5) * 2;
    return gradV([[0, mix(A[0], B[0], k)], [0.55, mix(A[1], B[1], k)], [1, mix(A[2], B[2], k)]], -400, 900);
  }
  function areia(t, ox = 0, o = {}) {
    let s = hills(600, 70, 0.0022, 101, o.c1 || '#E4C59A', ox * 0.2, -600, 2520) + hills(680, 54, 0.0034, 103, o.c2 || '#D8B486', ox * 0.45, -600, 2520);
    s += rect(-600, 760, 3120, 900, 'url(#jzAreia)') + hills(800, 30, 0.004, 105, o.c3 || '#E9D3AE', ox, -600, 2520);
    const r = rng(o.seed || 41);
    for (let i = 0; i < 14; i++) { const x = (((r() * 3100 - ox) % 3100) + 3100) % 3100 - 600, y = 840 + r() * 360; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(12 + r() * 14)}" ry="${f1(6 + r() * 4)}" fill="#C9A878" stroke="#9A7E5A" stroke-width="3"/>`; }
    return s;
  }
  function scDeserto(t) {
    const t0 = T.a29, D = T.b29 - t0, u = clamp(t - t0, 0, D + 0.3), p = clamp(u / D);
    const v0 = 520, off = v0 * (u - 0.32 * u * u / D);                       // ele anda cada vez mais devagar
    let s = ceuDia(p);
    const sa = PI * (0.08 + 0.84 * p), sx = 960 - Math.cos(sa) * 900, sy = 720 - Math.sin(sa) * 560;
    s += brilho(sx, sy, 300, 0.55, 'jzGlowW') + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="62" fill="#FFF6D6"/>`;
    s += areia(t, off);
    // as pegadas que ficam para trás
    for (let k = 0; k < 14; k++) { const wx = Math.floor(off / 70) * 70 - k * 70, x = 900 + (wx - off) - 40; if (x < 860 && x > -600) s += `<ellipse cx="${f1(x)}" cy="${f1(935 + (k % 2) * 16)}" rx="16" ry="6" fill="#B8956A" opacity="0.7"/>`; }
    // o calor tremendo no horizonte
    for (let i = 0; i < 5; i++) { const y = 640 + i * 26, ph = t * 3 + i; s += `<path d="M -600 ${y} ${Array.from({ length: 28 }, (_, k) => `Q ${-600 + k * 120 + 30} ${f1(y + Math.sin(ph + k) * 6)} ${-600 + k * 120 + 60} ${y}`).join(' ')}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3(0.12 + 0.1 * p)}"/>`; }
    const cans = p, ph = off / 34;
    s += fig({ x: 900, y: 940, s: 0.92, c: ELM, t, walk: ph, lean: 3 + 5 * cans, hy: 10 * cans, tilt: 5 * cans, cloakWind: 0.15,
      face: { look: [0.6, 0.2 + 0.6 * cans], lid: 0.2 + 0.45 * cans, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 - 0.3 * cans, sweat: cans > 0.4, blink: piscar(t, 1.2), mouth: cans > 0.55 ? 'o' : null, open: 0.1 } }).tudo;
    return out(olha(s, 960, 600, 1.0 + 0.05 * p), { vig: 1.1 });
  }
  function scGiesta(t) {
    const t0 = T.b29, tS = wt(29, 'sat'), tP = wt(29, 'prayed'), chega = E.out(prog(t, t0, tS - 0.02));
    let s = gradV([[0, TARDE[0]], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1520, 560, 360, 0.6, 'jzGlowW') + `<circle cx="1520" cy="560" r="64" fill="#FFE8B8"/>`;
    s += areia(t, 800, { seed: 43 });
    s += giesta(1120, 900, 1.0, t);
    const senta = E.inOut(prog(t, tS - 0.02, tS + 0.34)), baixa = E.inOut(prog(t, tP - 0.1, tP + 0.5));
    const x = lerp(560, 1010, chega), anda = chega < 1;
    if (senta <= 0) {
      s += fig({ x, y: 935, s: 0.9, c: ELM, t, walk: anda ? t * 7 : null, lean: 6, hy: 12, tilt: 6, cloakWind: 0.1,
        face: { look: [0.5, 0.7], lid: 0.6, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.6, sweat: true, blink: piscar(t, 0.7) } }).tudo;
    } else {
      // desce até o chão (o corpo afunda e os joelhos sobem)
      const sd = sentado({ x: 1010, y: 935, k: senta, s: 0.9, c: ELM, t, hy: 10 + 18 * baixa, tilt: 6 - 2 * baixa, cloakWind: 0.05,
        face: { look: [0.2, 0.7 + 0.25 * baixa], lid: 0.55 + 0.3 * baixa, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.7, sweat: true, blink: baixa > 0.7 ? 1 : piscar(t, 0.7) },
        armL: { to: [-26, -236], front: true }, armR: { to: [26, -232], front: true } });
      s += sd.tudo;
    }
    s += `<g filter="url(#jzBlur7)">${giesta(1780, 1180, 0.75, t + 2, { seed: 37, flor: false })}</g>`;
    return out(olha(s, lerp(900, 1050, E.inOut(prog(t, t0, T.a30))), lerp(600, 660, prog(t, t0, T.a30)), kf(t, [[t0, 1.0], [tS, 1.04], [T.a30, 1.18, E.inOut]])), { vig: 1.15 });
  }

  // ================================================================ 30. "Já tive o bastante, Senhor."
  function scBastante(t) {
    const boca = bocaDe(t, 30), tS = wt(30, 'Lord'), abre = E.out(prog(t, tS - 0.25, tS + 0.2));
    let s = gradV([[0, '#D9844E'], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1640, 520, 520, 0.6, 'jzGlowW') + `<circle cx="1640" cy="520" r="70" fill="#FFE8B8"/>`;
    s += borra(`<g transform="translate(960 700) scale(1.35) translate(-960 -700)">${areia(t, 800, { seed: 43 })}</g>`, 3);
    s += giesta(1040, 1010, 1.5, t);
    const sd = sentado({ x: 900, y: 1010, s: 1.45, c: ELM, t, hy: -8 + boca * 5, tilt: -6 + Math.sin(t * 1.4) * 1.5, cloakWind: 0,
      face: { look: [0.25, -0.9], lid: 0.42, brow: [[-0.75, 0.65], [-0.75, 0.65]], curve: -0.45, open: boca, mw: 22, blink: boca > 0.05 ? 0 : piscar(t, 0.4) },
      armL: { to: [-14, -232], front: true }, armR: { to: [lerp(14, 160, abre), lerp(-228, -330, abre)], hand: abre > 0.3 ? 'open' : 'mitt', front: true } });
    s += sd.tudo;
    s += luzLado(-200, 2000, '#3A1A10', 0.32, '#FFB060', 0.22);
    return out(olha(s, 930, 600, 1.0 + 0.05 * prog(t, T.a30, T.a31)), { vig: 1.2 });
  }

  // ================================================================ 31 e 32. deita e dorme; a noite; a luz; o anjo
  const ELD = { s: 0.8, c: ELIAS_DEITA };                                       // Elias deitado (figGira)
  const ELX = 1060, ELY = 884;                                          // cintura dele deitado, debaixo da giesta
  function elDeitado(t, o = {}) {
    const rot = o.rot ?? -90, b = Math.sin(t * 2.2) * 5, cor = ELM.cloak;
    // a capa por cima, dos ombros aos pés: alta no ombro e no quadril, baixa na cintura e nas pernas (a forma de quem dorme)
    const capa = `M -128 -300 Q 0 ${-322 + b} 118 ${-300 + b} C 142 ${-260 + b} 112 ${-200 + b} 98 ${-170 + b} C 88 ${-140 + b} 126 ${-130 + b} 120 ${-100 + b} C 114 -70 92 -60 90 -40 C 90 -20 86 0 74 8 C 20 16 -60 12 -130 8 C -136 -100 -134 -200 -128 -300 Z`;
    const dobras = `M 60 ${-286 + b} Q 30 -230 50 -180 M 70 ${-110 + b} Q 20 -70 40 -10 M -60 -280 Q -40 -150 -70 -20`;
    const extra = `<path d="${capa}" fill="${cor}" ${stk(6.5)}/><path d="${dobras}" fill="none" stroke="${shade(cor, 0.76)}" stroke-width="6" stroke-linecap="round"/>`;
    return deita({ ...ELD, t, hy: 4, cloakWind: 0, ...o.fig,
      face: { blink: 1, curve: -0.2, look: [0, 0], brow: [[-0.2, 0.2], [-0.2, 0.2]], ...(o.face || {}) },
      armL: { to: [-40, -440], hand: 'mitt', back: true }, armR: { to: [80, -160], hand: 'mitt', front: true, ...(o.armR || {}) } }, rot, ELX, ELY, 0.62, 1.08, extra);
  }
  function noiteDeserto(t, k = 1) {
    // k: 0 = fim de tarde, 1 = noite
    let s = gradV([[0, mix('#D9844E', '#141526', k)], [0.55, mix('#F4C88E', '#2A2238', k)], [1, mix('#FBE6C4', '#4A3448', k)]], -900, 900);
    if (k > 0.3) s += OP(prog(k, 0.3, 1), ceu('noite', 0, { seed: 13, yMax: 600, lua: false }).replace(/<rect[^>]*url\(#jzSkyNight\)[^>]*\/>/, ''));
    s += OP(1 - k, brilho(1700, 640, 400, 0.5, 'jzGlowW'));
    s += areia(0, 800, { seed: 43, c1: mix('#E4C59A', '#3A3446', k), c2: mix('#D8B486', '#332E40', k), c3: mix('#E9D3AE', '#3E3848', k) });
    return s;
  }
  function scDorme(t) {
    const t0 = T.a31, k = E.inOut(prog(t, t0, t0 + 3.6)), sobe = E.inOut(prog(t, t0 + 1.4, T.a32 - 0.1));
    let s = noiteDeserto(t, k);
    s += tela('#141428', 0.35 * k);
    s += giesta(1120, 900, 1.0, t, { cor: mix('#7E8A5A', '#3A4436', k), galho: mix('#6B5238', '#3A2E28', k) });
    const L = elDeitado(t, { face: { blink: kf(t, [[t0, 0.6], [t0 + 0.6, 1]]) } });
    s += L.tudo;
    s += tela('#0E1030', 0.3 * k);
    // estrelas por cima (a câmera sobe até elas)
    s += OP(k, stars(t, 60, 77, 400, 0.9).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${f1(+y - 520)}"`));
    return out(olha(s, lerp(1060, 1000, sobe), lerp(700, 130, sobe), lerp(1.12, 1.0, sobe)), { vig: 1.2 });
  }
  function scLuz(t) {
    const t0 = T.a32, chega = E.inOut(prog(t, t0 + 0.2, T.b32 + 0.4)), lx = lerp(1700, 1300, chega), ly = lerp(380, 600, chega);
    let s = noiteDeserto(t, 1) + giesta(1120, 900, 1.0, t, { cor: '#3A4436', galho: '#3A2E28' });
    { const [hx] = giraPt(ELD, -90, ELX, ELY, 0, -398); s += paoBrasas(hx - 120, 912, 0.62, t) + jarroSvg(hx - 222, 914, 0.64); }
    s += elDeitado(t).tudo;
    s += escuro(lx, ly + 150, lerp(600, 900, chega), '#080A20', 0.6, 0.12);
    s += brilho(lx, ly, lerp(200, 460, chega), lerp(0.35, 0.7, chega), 'jzGlowW') + brilho(lx, ly, 70, 0.7 * chega, 'jzGlowW') + ciscos(t, lx - 200, ly - 200, 400, 400, 12, 5);
    return out(olha(s, 1080, 620, 1.04 + 0.04 * prog(t, t0, T.b32)), { vig: 1.3 });
  }
  function scAnjo(t) {
    const t0 = T.b32, tA = wt(32, 'woke'), tM = wt(32, 'told'), tC = wt(32, 'eat');
    const toca = EZ.over(prog(t, tA - 0.3, tA)), acorda = E.out(prog(t, tA + 0.08, tA + 0.35)), ergue = E.inOut(prog(t, tA + 0.25, tA + 0.75));
    const aponta = EZ.over(prog(t, tM - 0.2, tM + 0.1)), olhaPao = E.inOut(prog(t, tC - 0.15, tC + 0.15));
    const rot = lerp(-90, -76, ergue);
    let s = noiteDeserto(t, 1) + giesta(1120, 900, 1.0, t, { cor: '#4A5640', galho: '#4A3A2E' });
    // o pão sobre as brasas e o jarro de água, junto à cabeça dele (1 Kings 19:6)
    const [hx, hy] = giraPt(ELD, -90, ELX, ELY, 0, -398);
    s += paoBrasas(hx - 120, 912, 0.62, t) + jarroSvg(hx - 222, 914, 0.64);
    // o anjo, sem asas, ajoelhado atrás dele; a luz é a da cena
    const AX = ELX - 20, AY = 870, AS = 0.86, lean = -6 - 6 * toca * (1 - aponta * 0.5);
    const [ox, oy] = giraPt(ELD, rot, ELX, ELY, 84, -292, 0.62, 1.08);
    const toque = local(AX, AY, AS, lean, ox + 6, oy - 8);
    const alvo = local(AX, AY, AS, lean, hx - 260, 640);
    const mR = [lerp(108, toque[0], toca), lerp(-128, toque[1], toca)];
    const dir = Math.atan2(alvo[1] - -292, alvo[0] - -84), mL = [lerp(-100, -84 + Math.cos(dir) * 170, aponta), lerp(-150, -292 + Math.sin(dir) * 170, aponta)];
    const an = fig({ x: AX, y: AY, s: AS, c: ANJO, t, lean, hy: 6, bob: Math.sin(t * 1.6) * 2, noShadow: true,
      face: { look: [lerp(-0.6, -0.9, aponta), 0.75], curve: 0.25, brow: [[-0.35, 0.35], [-0.35, 0.35]], blink: piscar(t, 2.6) },
      armL: { to: mL, hand: aponta > 0.3 ? 'point' : 'mitt', front: aponta > 0.2 }, armR: { to: mR, hand: 'open', front: true, l1: 96, l2: 92 } });
    s += brilho(AX, AY - 300, 560, 0.55, 'jzGlowW') + brilho(AX, AY - 330, 260, 0.35);
    s += an.tras + an.corpo + (aponta > 0.2 ? '' : an.bracoL) + an.ombros + an.cabeca;
    const L = elDeitado(t, { rot, face: { blink: 1 - acorda, wide: acorda * 0.5 * (1 - olhaPao * 0.4), look: [lerp(0.85, 0.15, olhaPao), lerp(-0.2, -0.95, olhaPao)], brow: [[-0.4, 0.6 * acorda], [-0.4, 0.6 * acorda]], curve: -0.1, mouth: acorda > 0.3 && olhaPao < 0.5 ? 'o' : null, open: 0.1 } });
    s += L.tudo + an.bracoR + (aponta > 0.2 ? an.bracoL : '');
    s += escuro(AX, 640, 1000, '#080A20', 0.55, 0.25);
    const z = kf(t, [[t0, 1.45], [T.a33, 1.55, EZ.lin]]);
    return out(olha(s, 1000, 700, z), { vig: 1.25 });
  }

  // ================================================================ 33. o anel do rei e a cera
  function scAnel(t) {
    const t0 = T.a33, tR = wt(33, 'message'), X = 760, S = 1.85, HY = 400, Y = HY + 398 * S;
    const baixa = E.inOut(prog(t, tR, tR + 0.4)), gira = Math.sin((t - t0) * 3.2) * 28 * (1 - baixa), gl = Math.max(0, Math.sin((t - t0) * 2.4)) * (1 - baixa);
    const mao = [lerp(168, 150, baixa), lerp(-392, -300, baixa)];
    const jz = fig({ x: X, y: Y, s: S, c: JEZ, crown: true, noShadow: true, t, hy: 0, tilt: lerp(4, -3, baixa), bob: Math.sin(t * 2) * 2,
      face: { liner: [1, 1], look: [lerp(0.75, 0.15, baixa), lerp(-0.1, 0.05, baixa)], lid: lerp(0.3, 0.5, baixa), smirk: 1, curve: 0.45, brow: [[0.3, 0.2], [-0.35, 0.65]], blink: piscar(t, 0.8), glint: 0.4 },
      armL: { to: [-104, -140] }, armR: { to: mao, hand: 'open', prop: (x, y) => anelSelo(x + 6, y - 40, 0.9, gira) + estrela(x + 18, y - 92, 28, gl) } });
    let s = fundoNoite(t, 1.4, 420, lamp(1480, 1020, 2.0, t)) + brilho(1600, 700, 600, 0.5);
    s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR;
    s += luzLado(-100, 1900, '#08030A', 0.55, '#FF8A3A', 0.18);
    return out(olha(s, 900, 500, 1.0 + 0.06 * prog(t, t0, T.b33)), { vig: 1.3 });
  }
  // a mão com o anel, de lado: desce, carimba a cera, sobe; o leão fica marcado
  function maoAnel(x, y, s, rot = 0) {
    let g = `<path d="M -70 -700 L -66 -110 L 66 -110 L 70 -700 Z" fill="${JEZ.robe}" ${stk(7)}/><path d="M -70 -150 L 70 -150" stroke="#E4B750" stroke-width="16"/>`;
    g += `<path d="M -76 -120 C -96 -30 -70 40 -10 52 C 50 60 92 20 80 -60 C 76 -100 64 -120 50 -120 Z" fill="${JEZ.skin}" ${stk(7)}/>`;
    g += [-40, -6, 28].map((xx) => `<path d="M ${xx} 30 q 8 -26 6 -60" stroke="${OL}" stroke-width="5" fill="none" opacity="0.35" stroke-linecap="round"/>`).join('');
    g += `<rect x="-58" y="34" width="116" height="40" rx="10" fill="url(#jzGold)" ${stk(6)}/><rect x="-50" y="70" width="100" height="16" rx="5" fill="#C98F2B" ${stk(4)}/><circle cx="0" cy="54" r="12" fill="#BB515E" ${stk(4)}/>`;
    return G(x, y, s, g, rot);
  }
  function scCera(t) {
    const t0 = T.b33, tS = wt(33, 'seal') + 0.02, tO = wt(33, 'kings');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#2A1C16"/>` + borra(lamp(1560, 520, 2.2, t), 16, [1000, -100, 1200, 900]) + brilho(1600, 400, 700, 0.55);
    // a mesa e o pergaminho, de lado (em perspectiva)
    s += `<path d="M -600 620 L 2520 620 L 2520 1600 L -600 1600 Z" fill="#5A3E2C" ${stk(7)}/>` + [0, 1, 2, 3].map((i) => `<path d="M -600 ${700 + i * 110} C 400 ${690 + i * 110} 1400 ${720 + i * 110} 2520 ${700 + i * 110}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
    s += `<path d="M 300 700 L 1620 690 L 1760 960 L 160 980 Z" fill="#EADBB8" ${stk(7)}/>`;
    const r = rng(9);
    for (let i = 0; i < 5; i++) { const y = 726 + i * 30; s += `<path d="M ${f1(330 + i * -14)} ${y} l ${f1(420 + r() * 300)} -2" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.5"/>`; }
    // a vela de cera pinga: as gotas caem e a poça cresce
    const gotas = [158.75, 159.12, 159.45, 159.78];
    const cai = gotas.filter((g) => t > g + 0.22).length, poca = cai === 0 ? 0 : lerp(26, 92, cai / 4) * (1 + 0.15 * Math.sin(prog(t, gotas[Math.max(0, cai - 1)] + 0.22, gotas[Math.max(0, cai - 1)] + 0.4) * PI));
    const bate = t >= tS, sobe = E.out(prog(t, tO - 0.1, tO + 0.35));
    if (poca > 0 && !bate) s += `<ellipse cx="960" cy="860" rx="${f1(poca)}" ry="${f1(poca * 0.34)}" fill="#9E2A2E" ${stk(5)}/><ellipse cx="${f1(960 - poca * 0.3)}" cy="${f1(860 - poca * 0.1)}" rx="${f1(poca * 0.25)}" ry="${f1(poca * 0.08)}" fill="#E8787A" opacity="0.6"/>`;
    if (bate) s += `<ellipse cx="960" cy="868" rx="110" ry="22" fill="#000" opacity="0.18"/><g transform="translate(960 860) scale(1 0.36) translate(-960 -860)">${seloCera(960, 860, 1.25, { rot: 0 })}</g>` + estrela(1010, 800, 46, Math.sin(prog(t, tO, tO + 0.6) * PI));
    if (t < 160.1) {
      const vx = kf(t, [[t0, 1300], [t0 + 0.25, 1010, E.out]]), vy = 380;
      s += `<g transform="rotate(-28 ${vx} ${vy})"><rect x="${vx - 22}" y="${vy - 320}" width="44" height="320" rx="10" fill="#B8343A" ${stk(6)}/><path d="M ${vx - 22} ${vy - 8} q 10 26 22 10 q 12 22 22 -10" fill="#9E2A2E" ${stk(4)}/></g>`;
      gotas.forEach((g) => { const d = t - g; if (d > 0 && d < 0.22) { const yy = 400 + 2000 * d * d * 9; s += G(970, yy, 1.7, `<path d="M 0 -18 C -10 0 -8 10 0 10 C 8 10 10 0 0 -18 Z" fill="#B8343A" ${stk(2.5)}/>`); } });
    }
    // o anel desce (antecipa um pouco para cima), carimba e sobe
    const desce = kf(t, [[160.0, -700], [tS - 0.32, -760, E.out], [tS, -6, E.in]]), mY = bate ? lerp(-6, -560, sobe) + 6 * Math.sin(prog(t, tS, tS + 0.12) * PI) : desce;
    if (t > 159.95) s += maoAnel(960 + (bate ? 140 * sobe : 0), 860 + mY - 90, 1.0, bate ? 8 * sobe : 0);
    const [sx, sy] = tremor(t, tS, 18, 0.4);
    return out(olha(s, 960, 640, kf(t, [[t0, 1.0], [tS - 0.05, 1.08, EZ.lin], [tS + 0.08, 1.14, E.out], [T.a34, 1.16, EZ.lin]]), sx, sy), { vig: 1.3 });
  }

  // ================================================================ 35 e 36. a vinha ao lado do palácio; Nabote
  function scVinha(t) {
    const t0 = T.a35, tV = wt(35, 'vineyard'), p = E.inOut(prog(t, t0 + 0.3, tV + 0.2));
    let s = vinhaW(t, { hora: 'dia' }) + passaros(t, 4, -260, 19) + passaros(t + 4, 3, 120, 23);
    const cx = lerp(470, 1180, p), cy = lerp(10, 690, p), z = lerp(1.5, 1.06, p) + 0.05 * prog(t, tV, T.b35);
    return out(olha(s, cx + 60 * prog(t, tV, T.b35), cy, z), { vig: 0.8 });
  }
  function scUvas(t) {
    const t0 = T.b35, u = prog(t, t0, T.a36);
    let s = borra(`<g transform="translate(960 600) scale(1.8) translate(-960 -600)">${vinhaW(t, { hora: 'dia', semPalacio: true })}</g>`, 7);
    s += brilho(1500, 200, 700, 0.5, 'jzGlowW');
    // a parreira de perto: estaca, arame, folhas e cachos
    s += `<rect x="330" y="-200" width="60" height="1500" fill="#7A5A3A" ${stk(7)}/><path d="M -300 250 L 2300 230" stroke="#5A4630" stroke-width="6"/><path d="M 360 260 C 700 200 1100 300 1500 230 C 1800 180 2000 260 2300 220" fill="none" ${stk(18)}/><path d="M 360 260 C 700 200 1100 300 1500 230 C 1800 180 2000 260 2300 220" fill="none" stroke="#6B5238" stroke-width="10"/>`;
    const fol = [[520, 300, 1.6, 170, '#6E8A4A'], [900, 260, 1.9, 200, '#5F7F45'], [1300, 300, 1.7, 160, '#6E8A4A'], [1700, 250, 1.8, 196, '#5F7F45'], [700, 330, 1.3, 210, '#7E9A54'], [1500, 320, 1.2, 150, '#7E9A54']];
    s += fol.map(([x, y, k, r, c]) => folhaVide(x, y, k, r + Math.sin(t * 1.3 + x) * 3, c)).join('');
    const gl = (i) => Math.max(0, Math.sin(t * 2.2 + i * 2.1)) ** 6;
    s += cacho(760, 420, 2.4, t, '#6B4A7A', gl(0)) + cacho(1180, 440, 2.8, t + 1, '#5E3E70', gl(1)) + cacho(1620, 400, 2.3, t + 2, '#6B4A7A', gl(2));
    s += `<path d="M 1000 280 q 30 -40 10 -70 q -20 -26 6 -46" fill="none" stroke="#5F7F45" stroke-width="7" stroke-linecap="round"/><path d="M 1420 270 q -26 -36 0 -60 q 26 -22 6 -50" fill="none" stroke="#5F7F45" stroke-width="7" stroke-linecap="round"/>`;
    return out(olha(s, lerp(1000, 1200, u), 500, 1.0 + 0.04 * u), { vig: 0.9 });
  }
  function scNabote(t) {
    const t0 = T.a36, tC = t0 + 0.55, ergue = E.out(prog(t, tC + 0.12, tC + 0.5)), alcanca = E.inOut(prog(t, t0, tC));
    let s = vinhaW(t, { hora: 'dia' });
    // a parreira da frente, de onde ele colhe
    const PX = 1380;
    s += `<rect x="${PX - 10}" y="420" width="22" height="760" fill="#5A4630" ${stk(5)}/>`;
    const tem = t < tC;
    const sw = Math.sin(t * 7) * (t > tC + 0.6 ? 1 : 0);
    // cantarola: a cabeça balança no ritmo, olhos fechados de gosto
    const ritmo = t > tC + 0.6 ? Math.sin((t - tC) * 7.5) : 0;
    const nb = fig({ x: 1020, y: 1190, s: 1.28, c: NABOTE, t, tilt: 6 * ritmo, hx: 4 * ritmo, bob: -Math.abs(ritmo) * 6, lean: 2 * ritmo,
      face: { look: [lerp(0.8, 0.4, ergue), lerp(-0.5, -0.2, ergue)], eyes: t > tC + 0.6 ? 'feliz' : null, curve: lerp(0.3, 0.75, ergue), brow: [[-0.1, 0.4], [-0.1, 0.4]], blink: piscar(t, 1.7), mouth: null },
      armR: { to: [lerp(lerp(108, 250, alcanca), 150, ergue), lerp(lerp(-128, -330, alcanca), -380, ergue)], hand: 'fist', prop: (x, y) => (tem ? '' : cacho(x + 4, y + 40, 1.0, t)) },
      armL: { to: [lerp(-108, 210, alcanca) * (1 - ergue) + -108 * ergue, lerp(-128, -300, alcanca) * (1 - ergue) + -128 * ergue], hand: 'fist', prop: (x, y) => `<path d="M ${f1(x + 10)} ${f1(y - 8)} q 30 -26 18 -56" fill="none" stroke="#C9C2B6" stroke-width="9" stroke-linecap="round"/><path d="M ${f1(x + 10)} ${f1(y - 8)} q 30 -26 18 -56" fill="none" ${stk(3)}/>` } });
    s += nb.tudo;
    if (tem) s += cacho(1020 + 250 * 1.28 + 6, 1190 - 330 * 1.28 + 44, 1.28, t);
    s += folhaVide(PX - 40, 600, 1.5, 200, '#5F7F45') + folhaVide(PX + 120, 520, 1.6, 160, '#6E8A4A') + folhaVide(PX + 60, 760, 1.4, 190, '#7E9A54');
    s += cacho(PX + 140, 700, 1.3, t + 3);
    return out(olha(s, 1120, 640, 1.06 + 0.05 * prog(t, t0, T.a37)), { vig: 0.85 });
  }

  // ================================================================ 37 e 38. a oferta de Acabe e a recusa
  // o fundo da conversa: a vinha, vista do caminho (o palácio à esquerda, longe)
  function fundoConversa(t) { return vinhaW(t, { hora: 'dia' }); }
  function scHorta(t) {
    const t0 = T.a37, tQ = wt(37, 'wanted'), tH = wt(37, 'for'), tFim = wt(37, 'He');
    const aponta = EZ.over(prog(t, tQ - 0.1, tQ + 0.15)) * (1 - E.inOut(prog(t, tH - 0.2, tH + 0.1)));
    const sonha = prog(t, tH - 0.05, tH + 0.3), some = E.in(prog(t, tFim + 0.05, tFim + 0.3)), bol = EZ.over(sonha) * (1 - some);
    let s = fundoConversa(t);
    const X = 640, Y = 1160, S = 1.15;
    const ac = fig({ x: X, y: Y, s: S, c: ACABE, t, lean: 5, hy: 6 - 8 * bol, tilt: -4 * bol, bob: Math.sin(t * 2) * 2,
      face: { look: bol > 0.1 ? [0.75, -0.7] : [0.9, -0.05], eyes: bol > 0.4 ? 'feliz' : null, curve: lerp(0.1, 0.65, bol), brow: [[lerp(0.1, -0.3, bol), 0.3 + 0.4 * bol], [lerp(0.1, -0.3, bol), 0.3 + 0.4 * bol]], blink: piscar(t, 2.4), crownRot: 4 },
      armL: { to: [60, -232], hand: 'mitt', front: true }, armR: { to: aponta > 0.01 ? [lerp(130, 260, aponta), lerp(-232, -360, aponta)] : [lerp(150, 120, bol), lerp(-232, -380, bol)], hand: aponta > 0.3 ? 'point' : 'mitt', front: true } });
    s += ac.tudo + mureta(160, 1120, 900, 260, 7);
    // o sonho dele: a vinha virada horta (1 Kings 21:2)
    if (bol > 0.01) {
      const bx = 1260, by = 360, w = 560 * bol, h = 330 * bol, id = 'b3h' + (UID++);
      const nuvem = `M ${bx - w / 2} ${by} ${Array.from({ length: 12 }, (_, i) => { const a0 = PI + (i / 12) * 2 * PI, a1 = PI + ((i + 1) / 12) * 2 * PI, am = (a0 + a1) / 2; return `Q ${f1(bx + Math.cos(am) * w * 0.62)} ${f1(by + Math.sin(am) * h * 0.66)} ${f1(bx + Math.cos(a1) * w / 2)} ${f1(by + Math.sin(a1) * h / 2)}`; }).join(' ')} Z`;
      s += [[820, 600, 16], [900, 530, 24], [990, 470, 32]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${f1(r * bol)}" fill="#FFFFFF" ${stk(5)}/>`).join('');
      let horta = rect(bx - 400, by - 300, 800, 600, '#BFE0F8') + rect(bx - 400, by - 40, 800, 400, '#B8875A');
      for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = bx - 290 + c * 72 + (r % 2) * 30, y = by - 10 + r * 42, k = 0.6 + r * 0.14; horta += r % 2 ? `<path d="M ${x} ${y} l -12 -${f1(30 * k)} M ${x} ${y} l 0 -${f1(36 * k)} M ${x} ${y} l 12 -${f1(30 * k)}" stroke="#4E7A3A" stroke-width="${f1(6 * k)}" stroke-linecap="round"/><circle cx="${x}" cy="${y + 4}" r="${f1(9 * k)}" fill="#E8D6B0" ${stk(2.5)}/>` : `<circle cx="${x}" cy="${f1(y - 8 * k)}" r="${f1(22 * k)}" fill="#7EB04A" ${stk(3)}/><path d="M ${x - 10 * k} ${f1(y - 8 * k)} q ${f1(10 * k)} -${f1(10 * k)} ${f1(20 * k)} 0" stroke="#5A8A3A" stroke-width="3" fill="none"/>`; }
      horta += `<circle cx="${bx + 250}" cy="${by - 110}" r="38" fill="#FFF3C4"/>` + cloud(bx - 300, by - 150, 0.5);
      s += `<clipPath id="${id}"><path d="${nuvem}"/></clipPath><path d="${nuvem}" fill="#FFFFFF"/><g clip-path="url(#${id})">${horta}</g><path d="${nuvem}" fill="none" ${stk(7)}/>`;
    }
    return out(olha(s, 980, 620, 1.04 + 0.05 * prog(t, t0, T.b37)), { vig: 0.85 });
  }
  // os dois na vinha: Acabe à esquerda, Nabote à direita (modo: 0 oferta, 1 dinheiro, 2 devolve)
  const AC = { x: 760, y: 1210, s: 1.2 }, NB = { x: 1400, y: 1210, s: 1.2 };
  function doisNaVinha(t, modo) {
    let s = fundoConversa(t), armAR, armAL, armNL, armNR, faceA = {}, faceN = {}, bolsa = null, hyA = 0, tiltN = 0, hyN = 0;
    if (modo === 0) {
      const tO = wt(37, 'offered'), tV = wt(37, 'vineyard'), tT = wt(37, 'exchange');
      const abre = EZ.over(prog(t, tO - 0.1, tO + 0.25)), longe = EZ.over(prog(t, tV - 0.15, tV + 0.12)), troca = EZ.over(prog(t, tT - 0.12, tT + 0.18));
      armAL = { to: longe > 0.01 ? [lerp(-160, -250, longe), lerp(-300, -440, longe)] : [lerp(-108, -160, abre), lerp(-128, -300, abre)], hand: longe > 0.3 ? 'point' : 'open', l1: 100, l2: 96 };
      armAR = { to: [lerp(108, 210, troca), lerp(-128, -250, troca)], hand: 'open' };
      faceA = { look: longe > 0.3 && troca < 0.5 ? [-0.8, -0.6] : [0.85, -0.05], curve: 0.55, brow: [[-0.3, 0.75], [-0.3, 0.75]], wide: 0.2, blink: piscar(t, 1.3) };
      faceN = { look: longe > 0.3 && troca < 0.5 ? [-1, -0.5] : [-0.8, 0], curve: lerp(0.3, 0.05, troca), brow: [[-0.2, 0.4 + 0.3 * longe], [-0.2, 0.4 + 0.3 * longe]], blink: piscar(t, 2.7) };
      hyA = -6 * longe;
    } else if (modo === 1) {
      const tD = wt(37, 'money'), tira = EZ.over(prog(t, T.c37, T.c37 + 0.3)), sacode = t > tD ? Math.sin((t - tD) * 30) * 10 * (1 - prog(t, tD + 0.6, tD + 0.9)) : 0;
      armAR = { to: [lerp(60, 200, tira) + sacode, lerp(-150, -330, tira) + sacode * 0.4], hand: 'fist', front: true };
      bolsa = (x, y) => bolsaMoedas(x + 4, y + 52, 0.9, t, t > tD - 0.05 ? 1 : 0);
      armAL = { to: [-108, -128] };
      faceA = { look: [0.85, -0.1], curve: 0.6, smirk: 0.5, brow: [[-0.3, 0.6 + 0.3 * Math.abs(Math.sin(t * 14))], [-0.3, 0.6 + 0.3 * Math.abs(Math.sin(t * 14 + 1))]], blink: piscar(t, 1.3) };
      faceN = { look: [-0.7, 0.25], lid: 0.35, curve: -0.05, brow: [[0.1, 0.1], [0.1, 0.1]], blink: piscar(t, 0.3) };
    } else {
      const tN = wt(38, 'answered'), empurra = E.inOut(prog(t, T.a38 + 0.15, tN + 0.2)), nega = prog(t, tN, T.b38);
      const mx = lerp(200, 130, empurra), my = lerp(-330, -300, empurra);
      armAR = { to: [mx, my], hand: 'fist', front: true };
      bolsa = (x, y) => bolsaMoedas(x + 4, y + 52, 0.9, t, 0);
      armAL = { to: [-108, -128] };
      // a mão de Nabote encosta na bolsa e a empurra de volta
      const [bx, by] = [AC.x + mx * AC.s, AC.y + my * AC.s + 30];
      const alvo = local(NB.x, NB.y, NB.s, 0, bx + 60, by + 10);
      armNL = { to: [lerp(-108, alvo[0], E.out(prog(t, T.a38, T.a38 + 0.3))), lerp(-128, alvo[1], E.out(prog(t, T.a38, T.a38 + 0.3)))], hand: 'open', front: true };
      faceA = { look: [0.85, -0.1], curve: lerp(0.6, -0.25, empurra), smirk: 0.5 * (1 - empurra), brow: [[lerp(-0.3, 0.4, empurra), 0.5], [lerp(-0.3, 0.4, empurra), 0.5]], blink: piscar(t, 1.3) };
      faceN = { look: [-0.75, 0.05], curve: 0.15, brow: [[-0.15, 0.4], [-0.15, 0.4]], blink: piscar(t, 0.3) };
      tiltN = Math.sin(nega * PI * 4) * 6 * (nega > 0 ? 1 : 0);
    }
    const ac = fig({ x: AC.x, y: AC.y, s: AC.s, c: ACABE, t, hy: hyA, bob: Math.sin(t * 2.1) * 2, face: faceA, armL: armAL, armR: bolsa ? { ...armAR, prop: bolsa } : armAR });
    const nb = fig({ x: NB.x, y: NB.y, s: NB.s, c: NABOTE, t, tilt: tiltN, hy: hyN, bob: Math.sin(t * 1.9 + 1) * 2, face: faceN, armL: armNL || { to: [-108, -128] }, armR: armNR || { to: [-30, -250], hand: 'mitt', front: true } });
    s += ac.tudo + nb.tudo;
    const z = modo === 1 ? kf(t, [[T.c37, 1.26], [T.a38, 1.32, EZ.lin]]) : 1.08 + 0.04 * prog(t, modo === 0 ? T.b37 : T.a38, modo === 0 ? T.c37 : T.b38);
    const cx = modo === 1 ? 1060 : 1080, cy = modo === 1 ? 650 : 690;
    if (modo === 1 && t > wt(37, 'money') - 0.05) s += estrela(AC.x + 230 * AC.s, AC.y - 420 * AC.s, 30, Math.sin(prog(t, wt(37, 'money'), wt(37, 'money') + 0.5) * PI));
    return out(olha(s, cx, cy, z), { vig: 0.85 });
  }
  function scNaboteFala(t) {
    const a = wt(38, 'The'), boca = falaEntre(t, a, fim(38)), tL = wt(38, 'forbid'), tH = wt(38, 'inheritance');
    const nega = prog(t, tL - 0.05, tL + 0.55), abre = EZ.over(prog(t, tH - 0.15, tH + 0.15));
    const X = 1000, S = 1.95, HY = 400, Y = HY + 398 * S;
    let s = borra(`<g transform="translate(1300 600) scale(1.6) translate(-1300 -600)">${vinhaW(t, { hora: 'dia' })}</g>`) + brilho(1700, 300, 700, 0.45, 'jzGlowW');
    const nb = fig({ x: X, y: Y, s: S, c: NABOTE, noShadow: true, t, hy: boca * 6, tilt: Math.sin(nega * PI * 4) * 5 * (nega > 0 && nega < 1 ? 1 : 0) + Math.sin(t * 1.5) * 1.2, bob: Math.sin(t * 2) * 2,
      face: { look: [-0.7, 0.05], open: boca, mw: 24, curve: 0.05, brow: [[lerp(0.35, -0.2, abre), lerp(0.15, 0.55, abre)], [lerp(0.35, -0.2, abre), lerp(0.15, 0.55, abre)]], blink: boca > 0.05 ? 0 : piscar(t, 1.1) },
      armR: { to: [-14, -214], hand: 'open', front: true }, armL: { to: [lerp(-108, -230, abre), lerp(-128, -250, abre)], hand: 'open' } });
    s += nb.tudo;
    return out(olha(s, X - 40, 520, 1.0 + 0.06 * prog(t, T.b38, T.a39)), { vig: 1.0 });
  }

  // ================================================================ 39. a terra da família: o avô, o pai e o menino plantando
  function scFamilia(t) {
    const t0 = T.a39;
    let s = ceu('dia', t, { nuvens: false }) + `<circle cx="1500" cy="200" r="70" fill="#FFF6D6"/>` + hills(560, 60, 0.0028, 11, '#C8B48C', 0, -600, 2520) + rect(-600, 640, 3120, 900, '#C9A878') + `<line x1="-600" y1="640" x2="2520" y2="640" ${stk(5)}/>`;
    // as mudas novas, em fila
    for (let i = 0; i < 9; i++) { const x = 160 + i * 200, y = 760 + (i % 2) * 8; s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 90}" ${stk(9)}/><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 90}" stroke="#7A5A3A" stroke-width="5"/>` + folhaVide(x + 8, y - 70, 0.35, 30, '#6E8A4A') + folhaVide(x - 8, y - 82, 0.3, -40, '#7E9A54'); }
    s += rect(-600, 880, 3120, 40, '#B8956A');
    const cava = (Math.sin((t - t0) * 6.5 + 1) + 1) / 2, plantaAvo = Math.sin((t - t0) * 3) * 0.5 + 0.5;  // cava: 0 lâmina no chão, 1 erguida
    const ang = lerp(118, -104, cava) * PI / 180, cs = Math.cos(ang), sn = Math.sin(ang);
    const enxada = (x, y) => { const ex = x + cs * 250, ey = y + sn * 250, bx = x - cs * 40, by = y - sn * 40, nx = -sn, ny = cs; return `<line x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(ex)}" y2="${f1(ey)}" ${stk(15)}/><line x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(ex)}" y2="${f1(ey)}" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(ex)} ${f1(ey)} L ${f1(ex + nx * 56 - cs * 10)} ${f1(ey + ny * 56 - sn * 10)} L ${f1(ex + nx * 50 + cs * 26)} ${f1(ey + ny * 50 + sn * 26)} L ${f1(ex + cs * 20)} ${f1(ey + sn * 20)} Z" fill="#9A9CA3" ${stk(4)}/>`; };
    s += fig({ x: 1060, y: 960, s: 0.95, c: PAI, t, lean: -4 + 6 * cava, hy: 8 - 6 * cava,
      face: { look: [-0.5, lerp(0.8, 0.2, cava)], curve: 0.2, brow: [[0.2, 0.1], [0.2, 0.1]], blink: piscar(t, 0.5) },
      armL: { to: [lerp(-120, -150, cava), lerp(-176, -410, cava)], hand: 'fist', prop: enxada },
      armR: { to: [lerp(-70, -96, cava), lerp(-150, -350, cava)], hand: 'fist', front: true } }).tudo;
    // o avô firma a muda com as mãos
    s += fig({ x: 560, y: 960, s: 0.9, c: AVO, t, lean: -10, hy: 22, tilt: 6,
      face: { look: [0.3, 0.9], eyes: 'feliz', curve: 0.4, brow: [[-0.1, 0.3], [-0.1, 0.3]] },
      armL: { to: [10, -150 - 10 * plantaAvo], hand: 'open' }, armR: { to: [120, -150 + 10 * plantaAvo], hand: 'open' } }).tudo;
    // o menino rega com o jarro
    const rega = E.inOut(prog(t, t0 + 0.4, t0 + 0.9));
    s += fig({ x: 1460, y: 960, s: 0.58, c: MENINO, t, bob: Math.sin(t * 4) * 3,
      face: { look: [-0.6, 0.5], curve: 0.5, wide: 0.2, blink: piscar(t, 1.6) },
      armL: { to: [-150, -250], hand: 'fist', prop: (x, y) => jarroSvg(x - 20, y + 60, 0.7, -60 * rega) + (rega > 0.5 ? `<path d="M ${f1(x - 80)} ${f1(y + 10)} q -30 40 -20 110" fill="none" stroke="#8EC3EE" stroke-width="8" stroke-linecap="round" opacity="0.8"/>` : '') }, armR: { to: [-100, -230], hand: 'mitt' } }).tudo;
    return memoria(olha(s, 1000, 600, 1.04 + 0.05 * prog(t, t0, T.a40)), t, t0);
  }

  // ================================================================ 40. o rei emburrado: entra, se joga na cama, vira para a parede, recusa a comida
  // a porta do quarto: o vão escuro (atrás de quem entra) e a folha, que gira (abre: 0 fechada, 1 aberta)
  function portaVao(x, y, w, h) { return `<path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#2A1A16" ${stk(7)}/>`; }
  function portaFolha(x, y, w, h, abre) {
    const k = Math.cos(abre * PI * 0.48);
    return `<g transform="translate(${x} 0) scale(${r3(Math.max(0.04, k))} 1) translate(${-x} 0)"><path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#8A6642" ${stk(6)}/>` + [0.25, 0.5, 0.75].map((u) => `<line x1="${f1(x + w * u)}" y1="${f1(y - h + 40)}" x2="${f1(x + w * u)}" y2="${y}" stroke="#6B4A33" stroke-width="5"/>`).join('') + `<circle cx="${x + w - 30}" cy="${y - h / 2}" r="10" fill="url(#jzGold)" ${stk(4)}/></g>`;
  }
  function scEntra(t) {
    const t0 = T.a40, tA = t0 + 0.08, tB = t0 + 0.95, abre = kf(t, [[tA, 0], [tA + 0.18, 1, E.out], [tB - 0.12, 1], [tB, 0, E.in]]);
    const q = quartoW(t);
    let s = q.fundo + portaVao(140, 920, 230, 520);
    const anda = E.inOut(prog(t, t0 + 0.15, T.b40 - 0.15)), x = lerp(255, 860, anda), ph = (t - t0) * 9.5, pisa = Math.abs(Math.sin(ph));
    const [sx, sy] = tremor(t, tB, 9, 0.25);
    const ac = fig({ x, y: 930, s: 0.95, c: ACABE, t, walk: anda > 0 && anda < 1 ? ph : null, bob: -pisa * 10 + 8, squash: 0.05 * (1 - pisa) * (anda < 1 ? 1 : 0), lean: anda < 1 ? 3 : 0, tilt: Math.sin(ph) * 3,
      face: { look: [0.7, 0.1], lid: 0.3, curve: -0.7, mw: 20, brow: [[0.9, 0], [0.9, 0]], blink: piscar(t, 1.7), crownRot: -10 + Math.sin(ph) * 5 },
      armL: { to: [-118, -132 + pisa * 8], hand: 'fist' }, armR: { to: [118, -132 + pisa * 8], hand: 'fist' } }).tudo;
    // enquanto está no vão, a folha da porta passa na frente dele; depois, ele passa na frente da cama
    const folha = portaFolha(140, 920, 230, 520, abre);
    const aparece = t > tA + 0.08;                                      // só depois que a porta começa a abrir
    s += x < 420 ? (aparece ? ac : '') + folha + q.frente : folha + q.frente + ac;
    return out(olha(s, lerp(700, 900, anda), 560, 1.1 + 0.03 * prog(t, t0, T.b40), sx, sy), { vig: 0.95 });
  }
  // a cama: perto = 0 (plano aberto: joga-se, quica, vira de costas; o criado traz a bandeja) ou 1 (de perto: empurra a bandeja)
  const AS = 0.86, AWX = 952, AWY = 612;                              // cintura de Acabe deitado
  function scCama(t, perto) {
    const tJ = T.b40, tL = tJ + 0.36, tV = wt(40, 'turned') - 0.04, tN = wt(40, 'refused') + 0.02;
    const q = quartoW(t);
    let s = q.fundo, frente = q.frente;
    // 1) de pé ao lado da cama, toma impulso e se joga (gira até deitar)
    const imp = Math.sin(prog(t, tJ, tJ + 0.1) * PI), voo = prog(t, tJ + 0.08, tL), cai = E.in(voo);
    const deitado = t >= tL;
    const quica = deitado ? Math.abs(Math.sin((t - tL) * 15)) * 26 * Math.exp(-(t - tL) * 7) : 0;
    const colchao = deitado ? Math.sin((t - tL) * 15) * 8 * Math.exp(-(t - tL) * 7) : 0;
    const rot = deitado ? -90 : lerp(0, -90, cai);
    const px = deitado ? AWX : lerp(960, AWX, cai), py = deitado ? AWY - quica : lerp(930 - 190 * AS, AWY, cai) - Math.sin(voo * PI) * 70 + imp * 14;
    // 2) vira de costas (para a parede): o corpo achata e volta já de costas
    const vira = prog(t, tV, tV + 0.28), costas = t > tV + 0.14, ach = 1 - 0.92 * Math.sin(vira * PI);
    // 3) a coroa salta quando ele cai e volta torta
    const cr = deitado ? kf(t, [[tL, 0], [tL + 0.14, 46, E.out], [tL + 0.3, 0, E.in]]) : 0;
    const emb = Math.sin(t * 3) * 2;                                    // respira bufando
    // a mão que empurra a bandeja (de costas, o braço de cima vem para trás)
    const emp = EZ.over(prog(t, tN - 0.12, tN + 0.12)) * (1 - E.inOut(prog(t, tN + 0.35, tN + 0.7)));
    const o = { s: AS, c: costas ? ACABE_COSTAS : ACABE, t, crown: costas ? false : true, squash: deitado ? colchao * 0.004 : 0,
      face: { look: deitado ? [0.4, -0.6] : [0.6, -0.2], lid: 0.3, curve: -0.75, mw: 20, brow: [[0.9, 0], [0.9, 0]], blink: piscar(t, 0.9), crownRot: 14 + cr * 0.3, crownDy: cr, wide: !deitado ? 0.3 * cai : 0 },
      armL: deitado ? (costas ? { to: [lerp(-60, -160, emp), lerp(-226, -110, emp)], hand: 'open', front: true } : { to: [40, -236], hand: 'mitt', front: true }) : { to: [lerp(-118, -190, cai), lerp(-132, -330, cai)], hand: 'open' },
      armR: deitado ? (costas ? { to: [96, -140], hand: 'mitt' } : { to: [-36, -226], hand: 'mitt', front: true }) : { to: [lerp(118, 190, cai), lerp(-132, -330, cai)], hand: 'open' } };
    const kx = lerp(1, 0.64, cai), L = deita(o, rot, px, py + emb * (deitado ? 1 : 0), kx, lerp(1, 1.06, cai));
    let corpo = L.tudo, bracoCima = '';
    if (costas) {
      // de costas: a nuca cobre o rosto; o braço que empurra a bandeja passa por cima do cobertor
      const hc = giraPt(o, 0, 0, 0, 0, -398);                           // centro da cabeça antes de girar
      corpo = L.tras + L.pes + L.corpo + L.bracoR + L.ombros + L.cabeca + `<g transform="translate(${f1(px)} ${f1(py + emb)}) rotate(${f1(rot)})">${G(hc[0], hc[1], AS, nuca(ACABE, 0.3, 14))}</g>`;
      bracoCima = L.bracoL;
    }
    const achata = (x) => `<g transform="translate(0 ${f1(py)}) scale(1 ${r3(ach)}) translate(0 ${f1(-py)})">${x}</g>`;
    corpo = achata(corpo); bracoCima = bracoCima ? achata(bracoCima) : '';
    // a bandeja: o criado traz e oferece; Acabe empurra sem olhar; o criado recua e dá de ombros
    const tS = tV + 0.36, tOf = tS + 0.62;
    const chegaS = E.out(prog(t, tS, tOf - 0.12)), oferece = E.inOut(prog(t, tOf - 0.16, tOf + 0.16));
    const recua = E.out(prog(t, tN + 0.02, tN + 0.3)), ombro = E.out(prog(t, tN + 0.32, tN + 0.5));
    const SX = lerp(2150, 1270, chegaS) + 70 * recua, SY = 960;
    let bx = lerp(SX - 50, 1092, oferece) + 70 * recua, by = lerp(SY - 236, 702, oferece) + 6 * recua;
    const incl = t > tN ? Math.sin(prog(t, tN, tN + 0.45) * PI) * 14 : 0;
    const bandeja = G(bx, by, 0.9, `<ellipse cx="0" cy="0" rx="92" ry="18" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(-36, -12, 0.75) + `<circle cx="18" cy="-14" r="13" fill="#6B4A7A" ${stk(3)}/><circle cx="34" cy="-10" r="12" fill="#6B4A7A" ${stk(3)}/><circle cx="26" cy="-26" r="12" fill="#6B4A7A" ${stk(3)}/>` + `<g transform="rotate(${f1(incl * 1.6)} 62 -2)">${tacaSvg(62, -2, 0.62)}</g>`, incl);
    let criado = '';
    if (t > tS) {
      const lean = -8 * oferece * (1 - recua) + 4 * recua;
      const [hlx, hly] = local(SX, SY, 0.9, lean, bx - 84, by + 10), [hrx, hry] = local(SX, SY, 0.9, lean, bx + 84, by + 10);
      const cv = fig({ x: SX, y: SY, s: 0.9, c: SERVO(2), t, walk: chegaS < 1 || (recua > 0 && recua < 1) ? t * 9 : null, lean, hy: -12 * ombro,
        face: { look: t > tN ? [lerp(-0.9, 0.3, ombro), lerp(0.3, -0.4, ombro)] : [-0.9, 0.3], brow: [[-0.2, 0.3 + 0.7 * ombro], [-0.2, 0.3 + 0.7 * ombro]], curve: t > tN ? -0.25 : 0.2, wide: t > tN ? 0.5 * (1 - ombro) : 0, mouth: t > tN && ombro < 0.5 ? 'o' : null, blink: piscar(t, 2.1) },
        armL: { to: [hlx, hly + 14 * ombro], hand: 'mitt', front: true }, armR: { to: [hrx, hry + 14 * ombro], hand: 'mitt', front: true } });
      criado = cv.tudo;
    }
    if (deitado || rot < -50) s += corpo + frente + bracoCima;
    else s += frente + corpo;
    s += criado + bandeja;
    const z = perto ? 1.42 + 0.04 * prog(t, T.c40, T.fim) : kf(t, [[tJ, 1.1], [tL, 1.14, EZ.lin], [tL + 0.08, 1.18, E.out], [T.c40, 1.2, EZ.lin]]);
    const [sx, sy] = tremor(t, tL, 14, 0.35);
    return out(olha(s, perto ? 1080 : 1000, perto ? 640 : 600, z, sx, sy), { vig: 0.95 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T.a25, b: T.c25, f: (t) => scJez(t, 0), ref: '1 Kings 19:2', cut: true, dark: true },
    { a: T.c25, b: T.v25, f: scRecado, ref: null, cut: true, dark: true },
    { a: T.v25, b: T.a26, f: (t) => scJez(t, 1), ref: null, cut: true, dark: true },
    { a: T.a26, b: T.b26, f: scLe, ref: null, cut: true, dark: true },
    { a: T.b26, b: T.a27, f: scSombra, ref: null, cut: true, dark: true },
    { a: T.a27, b: T.m27, f: scFogo, ref: null, cut: true },
    { a: T.m27, b: T.f27, f: scMedo, ref: null, cut: true, dark: true },
    { a: T.f27, b: T.a28, f: scFuga, ref: '1 Kings 19:3', cut: true, dark: true },
    { a: T.a28, b: T.b28, f: scCarmelo, ref: '1 Kings 18:22', cut: true },
    { a: T.b28, b: T.a29, f: scEncolhido, ref: null, cut: true, dark: true },
    { a: T.a29, b: T.b29, f: scDeserto, ref: null, cut: true },
    { a: T.b29, b: T.a30, f: scGiesta, ref: '1 Kings 19:4', cut: true },
    { a: T.a30, b: T.a31, f: scBastante, ref: null, cut: true, dark: true },
    { a: T.a31, b: T.a32, f: scDorme, ref: '1 Kings 19:5', dark: (t) => t > T.a31 + 1.2 },
    { a: T.a32, b: T.b32, f: scLuz, ref: null, cut: true, dark: true },
    { a: T.b32, b: T.a33, f: scAnjo, ref: '1 Kings 19:6', cut: true, dark: true },
    { a: T.a33, b: T.b33, f: scAnel, ref: null, cut: true, dark: true },
    { a: T.b33, b: T.a34, f: scCera, ref: null, cut: true, dark: true },
    { a: T.a34, b: T.a35, f: (t) => selo(t, at(34), 3), ref: null, cut: true, dark: true },
    { a: T.a35, b: T.b35, f: scVinha, ref: '1 Kings 21:1', cut: true, dark: (t) => t > T.a35 + 1.4 },
    { a: T.b35, b: T.a36, f: scUvas, ref: null, cut: true, dark: true },
    { a: T.a36, b: T.a37, f: scNabote, ref: null, cut: true, dark: true },
    { a: T.a37, b: T.b37, f: scHorta, ref: '1 Kings 21:2', cut: true },
    { a: T.b37, b: T.c37, f: (t) => doisNaVinha(t, 0), ref: null, cut: true, dark: true },
    { a: T.c37, b: T.a38, f: (t) => doisNaVinha(t, 1), ref: null, cut: true, dark: true },
    { a: T.a38, b: T.b38, f: (t) => doisNaVinha(t, 2), ref: null, cut: true, dark: true },
    { a: T.b38, b: T.a39, f: scNaboteFala, ref: '1 Kings 21:3', cut: true, dark: true },
    { a: T.a39, b: T.a40, f: scFamilia, ref: null, cut: true },
    { a: T.a40, b: T.b40, f: scEntra, ref: '1 Kings 21:4', cut: true, dark: true },
    { a: T.b40, b: T.c40, f: (t) => scCama(t, 0), ref: null, cut: true, dark: true },
    { a: T.c40, b: T.fim, f: (t) => scCama(t, 1), ref: null, cut: true, dark: true },
  ];

  // ---------------------------------------------------------------- efeitos sonoros, no quadro da ação
  const som = [
    [T.a25 + 0.05, 'sino_grave', 0.4], [T.a25, 'tocha', 0.3, T.c25 - T.a25],
    [T.c25 + 0.03, 'pergaminho', 0.5], [T.c25, 'vento_a', 0.25, T.v25 - T.c25],
    [fim(25) + 0.05, 'tambor', 0.55],
    [wt(26, 'tomorrow') - 0.05, 'pergaminho', 0.3],
    [T.b26, 'vento_a', 0.25, T.a27 - T.b26], [wt(26, 'dead'), 'tambor', 0.7],
    [wt(27, 'fire') - 0.12, 'fogo_cai', 0.85], [wt(27, 'fire') + 0.15, 'fogo', 0.5, 0.8],
    [T.m27 + 0.04, 'coracao', 0.6],
    [T.f27, 'passos_terra', 0.55, T.a28 - T.f27], [T.f27, 'vento_a', 0.3, T.a28 - T.f27],
    [T.a28, 'multidao', 0.45, T.b28 - T.a28], [wt(28, 'couldnt') - 0.05, 'clamor', 0.5],
    [wt(28, 'did') - 0.2, 'pergaminho', 0.3], [wt(28, 'did'), 'tambor', 0.5],
    [T.a29, 'vento_a', 0.35, T.b29 - T.a29], [T.a29, 'passos_terra', 0.3, T.b29 - T.a29],
    [T.b29, 'brisa', 0.25, T.a31 - T.b29], [wt(29, 'sat'), 'pano', 0.4],
    [T.a31 + 0.8, 'grilos', 0.35, T.b32 - T.a31 - 0.8],
    [T.a32 + 0.3, 'ceu_abre', 0.35],
    [T.b32, 'brasas', 0.35, T.a33 - T.b32], [wt(32, 'woke') - 0.02, 'pano', 0.3],
    [T.a33 + 0.25, 'tinido_a', 0.3],
    [wt(33, 'seal') + 0.02, 'carimbo', 0.8],
    [at(34) + 0.35, 'carimbo', 0.8],
    [T.a35, 'passaros', 0.35, T.a38 - T.a35], [T.a35, 'brisa', 0.22, T.a39 - T.a35], [wt(35, 'vineyard'), 'folhas', 0.3],
    [T.a36 + 0.55, 'folhas', 0.45],
    [wt(37, 'for') - 0.05, 'whoosh2', 0.3],
    [wt(37, 'money') - 0.02, 'moedas', 0.7],
    [T.a38 + 0.3, 'moedas', 0.25],
    [T.a39 + 0.05, 'whoosh2', 0.25],
    [T.a40 + 0.08, 'porta', 0.6], [T.a40 + 0.2, 'passos_b', 0.55, T.b40 - T.a40 - 0.3], [T.a40 + 0.95, 'slam', 0.5],
    [T.b40 + 0.36, 'baque', 0.4], [T.b40 + 0.38, 'pano', 0.4], [wt(40, 'turned') - 0.02, 'pano', 0.35],
    [wt(40, 'refused') + 0.02, 'taca', 0.5],
  ];
  // peças deste bloco, para as cenas verticais do curto 2 (cenas/vertical2.js)
  const pecas = { olha, tela, mix, gradV, luzLado, escuro, brilho, borra, giraPt, local, estrela, sentado, deita, giesta, paoBrasas, crepusculo, fundoNoite, ceuDia, areia, elDeitado, noiteDeserto, maoAnel, ELM, ELD, ELX, ELY, AURORA, DIA, TARDE };
  return { cenas, som, pecas };
})();
