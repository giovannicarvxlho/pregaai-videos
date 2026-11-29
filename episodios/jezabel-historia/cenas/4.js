const BLOCO_4 = (() => {
  // ====================================================================== bloco 4: as cartas, Nabote e as sentenças
  // Frases 41 a 58 (1 Reis 21:5-23), de LIMITES[3] a LIMITES[4].
  // Peças próprias deste bloco: quarto4 (o quartoW do comum.js com a porta e o cobertor que sai da cama), vinha4 (a
  // vinhaW com as duas fileiras da frente separadas, para os bonecos ficarem entre as parreiras), a praça de Jezreel,
  // o portão da cidade, a mesa das cartas e as mãos de perto (closes do anel, do dedo e do selo).

  // ---------------------------------------------------------------- atalhos
  // V: põe o ponto (x, y) do mundo no centro do quadro, com zoom z (o mundo dos cenários vai de x -500 a 2420)
  const V = (svg, x, y, z, tx = 0, ty = 0) => cam(`<g transform="translate(${f1(960 - x)} ${f1(540 - y)})">${svg}</g>`, 960, 540, z, tx, ty);
  const resp = (t, k = 0, a = 2) => Math.sin(t * 2.2 + k) * a;
  const BIG = 'x="-3000" y="-3000" width="8000" height="7000"';
  const veu = (op, c = '#0E0A18') => (op <= 0.004 ? '' : `<rect ${BIG} fill="${c}" opacity="${r3(Math.min(1, op))}"/>`);
  const roda = (x, y, a, lx, ly) => { const c = Math.cos((a * PI) / 180), s = Math.sin((a * PI) / 180); return [x + lx * c - ly * s, y + lx * s + ly * c]; };
  // escuridão em volta de uma fonte de luz
  function luzEm(x, y, r, op = 0.6, c = '#0F0A1E', o0 = 0.25) {
    const id = 'b4l' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${r}"><stop offset="${o0}" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity="${op}"/></radialGradient><rect ${BIG} fill="url(#${id})"/>`;
  }
  // desfoque com a região do filtro presa ao que a câmera mostra (R = [x, y, largura, altura] no mundo): o jzBlur* sobre
  // um fundo que desenha muito além da tela pesa no render (aviso do bloco 3)
  const borra = (inner, n = 7, R = [-100, -100, 2120, 1280]) => { const id = 'b4b' + (UID++); return `<filter id="${id}" filterUnits="userSpaceOnUse" x="${R[0]}" y="${R[1]}" width="${R[2]}" height="${R[3]}"><feGaussianBlur stdDeviation="${n}"/></filter><g filter="url(#${id})">${inner}</g>`; };
  const QUAD = { L: [-122, -150], R: [122, -150] };   // mãos na cintura
  const bocaQ = (t, i, w) => falaEntre(t, wt(i, w) - 0.05, fim(i));   // a boca só na parte entre aspas

  // ---------------------------------------------------------------- objetos deste bloco
  // a pena de escrever, saindo da mão (coordenadas do boneco)
  const pena = (x, y) => G(x, y, 1, `<path d="M -14 26 L 44 -96" ${stk(9)}/><path d="M -14 26 L 44 -96" stroke="#EFE6DA" stroke-width="4" stroke-linecap="round"/><path d="M 14 -34 C 0 -70 18 -110 52 -128 C 64 -96 56 -60 30 -30 Z" fill="#F4EEE2" ${stk(4.5)}/><path d="M 22 -46 L 48 -112" stroke="#C9BBAE" stroke-width="3"/><circle cx="-14" cy="26" r="4" fill="#1A1420"/>`);
  // cacho de uva pendurado pelo cabo em (x, y)
  function cacho(x, y, s, rot = 0) {
    return G(x, y, s, `<path d="M 0 0 q 6 -14 -2 -26" fill="none" ${stk(6)}/><path d="M 0 -18 q 26 -16 40 4 q -22 10 -40 -4 Z" fill="#6E8A4A" ${stk(4)}/>` +
      [[0, 14], [-14, 26], [14, 26], [-22, 42], [0, 42], [22, 42], [-12, 58], [12, 58], [0, 74]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="12" fill="#6B4A7A" ${stk(3.5)}/>`).join('') + `<circle cx="-4" cy="22" r="4" fill="#9A7AAA"/>`, rot);
  }
  // faca de podar (cabo de madeira, lâmina curva)
  const facaPoda = (x, y, s, rot) => G(x, y, s, `<rect x="-80" y="-13" width="124" height="26" rx="11" fill="#8A6642" ${stk(5)}/><path d="M -60 -13 L -60 13 M -30 -13 L -30 13" stroke="#6B4A33" stroke-width="4"/><path d="M 44 -9 L 74 -9 C 128 -9 150 32 124 66 C 118 34 100 16 74 13 L 44 13 Z" fill="#B9BCC4" ${stk(5)}/><path d="M 78 -2 C 110 0 128 22 122 48" stroke="#EEF0F4" stroke-width="4" fill="none" opacity="0.8"/>`, rot);
  // rolo fechado, deitado (carta pronta)
  const rolo = (x, y, s, rot = 0) => G(x, y, s, `<rect x="-80" y="-18" width="160" height="36" rx="16" fill="#E2D0A8" ${stk(5)}/><path d="M -80 -6 L 80 -6" stroke="#C9B48A" stroke-width="4"/><rect x="-96" y="-12" width="18" height="24" rx="6" fill="#8A6642" ${stk(4)}/><rect x="78" y="-12" width="18" height="24" rx="6" fill="#8A6642" ${stk(4)}/>`, rot);
  // cera mole, ainda sem a marca
  const ceraMole = (x, y, s) => G(x, y, s, `<path d="M -92 6 C -100 -60 -50 -98 6 -96 C 70 -94 104 -50 96 8 C 92 66 46 100 -6 96 C -64 94 -86 56 -92 6 Z" fill="#9E2A2E" ${stk(6)}/><ellipse cx="-24" cy="-34" rx="34" ry="18" fill="#C8484E" opacity="0.7"/>`);
  const moeda = (x, y, s, gl = 0) => G(x, y, s, `<ellipse cx="0" cy="0" rx="16" ry="12" fill="url(#jzGold)" ${stk(4)}/><ellipse cx="0" cy="0" rx="8" ry="5" fill="none" stroke="#C98F2B" stroke-width="3"/>` + (gl > 0.02 ? `<path d="M 10 -26 l 4 -12 l 4 12 l 12 4 l -12 4 l -4 12 l -4 -12 l -12 -4 Z" fill="#FFFBE6" opacity="${r3(gl)}"/>` : ''));
  const brilho = (x, y, s, k) => (k > 0.02 ? G(x, y, s, `<path d="M 0 -40 l 8 32 l 32 8 l -32 8 l -8 32 l -8 -32 l -32 -8 l 32 -8 Z" fill="#FFFBE6" opacity="${r3(k)}"/>`, k * 40) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(60 * s)}" fill="url(#jzGlowW)" opacity="${r3(0.6 * k)}"/>` : '');
  // mão de perto (closes): pulso em (x, y), a mão aponta no ângulo ang (graus; 0 = para a direita), escala s.
  // dedo: 'aponta' (indicador esticado), 'pinca' (polegar e indicador; o.fecha de 0 a 1), 'aberta' (palma aberta)
  function maoPerto(x, y, s, ang, c, dedo = 'aponta', o = {}) {
    const sk = c.skin, sl = o.manga || c.sleeve || shade(c.robe, 0.84), tr = c.trim || shade(sl, 0.75);
    const cap = (x0, y0, x1, y1, w, col = sk) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${w + 11}" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    let g = cap(-560, 0, -34, 0, 100, sl) + `<line x1="-50" y1="-56" x2="-50" y2="56" stroke="${tr}" stroke-width="18"/>`;
    const fe = o.fecha || 0;
    if (dedo === 'aponta') g += cap(52, -14, 150, -18, 30) + [[92, 14], [84, 32], [70, 46]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="19" fill="${sk}" ${stk(5.5)}/>`).join('');
    if (dedo === 'pinca') g += cap(50, -22, 138, lerp(-46, -12, fe), 28) + [[88, 18], [78, 38]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="19" fill="${sk}" ${stk(5.5)}/>`).join('');
    if (dedo === 'aberta') g += [-0.55, -0.18, 0.18, 0.55].map((a) => cap(56, a * 50, 56 + Math.cos(a) * 96, a * 50 + Math.sin(a) * 96, 27)).join('');
    g += `<ellipse cx="30" cy="4" rx="62" ry="54" fill="${sk}" ${stk(6)}/>`;
    if (dedo === 'pinca') g += cap(24, 34, 128, lerp(30, -2, fe), 30);
    else if (dedo === 'aberta') g += cap(10, 40, 70, 100, 29);
    else g += `<circle cx="44" cy="-46" r="21" fill="${sk}" ${stk(5.5)}/>`;
    g += `<ellipse cx="18" cy="-8" rx="40" ry="30" fill="#FFFFFF" opacity="0.12"/>`;
    return G(x, y, s, g, ang);
  }
  // a mão dela vista de cima, com o anel do rei no dedo (a mesma do selo dos capítulos). Toca a mesa em y + 210 s.
  function maoAnel(x, y, rot = 0, s = 1) {
    let g = `<path d="M -150 -900 L -120 -40 L 120 -40 L 150 -900 Z" fill="${JEZ.robe}" ${stk(7)}/><path d="M -126 -110 L 126 -110" stroke="#E4B750" stroke-width="16"/>`;
    g += `<path d="M -110 -50 C -130 60 -96 150 0 152 C 96 150 130 60 110 -50 Z" fill="${JEZ.skin}" ${stk(7)}/>`;
    g += [-60, -20, 20, 60].map((x) => `<path d="M ${x} 120 q 0 30 ${x > 0 ? 6 : -6} 50" stroke="${OL}" stroke-width="5" fill="none" opacity="0.4"/>`).join('');
    g += `<rect x="-62" y="140" width="124" height="70" rx="18" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="175" r="18" fill="#BB515E" ${stk(4)}/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)})">${g}</g>`;
  }
  // folhas voando (rajada de vento): da direita para a esquerda, de x0 a x1
  function folhasVoando(t, t0, dur, x0, x1, y0, y1, n, seed) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const d = r(), ry = r(), rs = r(), rc = r(), rk = r();
      const p = prog(t, t0 + d * dur * 0.45, t0 + d * dur * 0.45 + dur * 0.55);
      if (p <= 0 || p >= 1) continue;
      const x = lerp(x0, x1, p) + Math.sin(p * 8 + i) * 30, y = lerp(y0, y1, ry) + Math.sin(p * 6 + i * 2) * 40 - p * 60;
      s += G(x, y, 0.7 + rk * 0.8, `<path d="M -22 0 Q 0 -16 22 0 Q 0 16 -22 0 Z" fill="${rc < 0.5 ? '#6E8A4A' : '#86A05A'}" ${stk(3.5)}/><line x1="-20" y1="0" x2="20" y2="0" stroke="#3E5A2E" stroke-width="2.5"/>`, p * 720 * (rs < 0.5 ? 1 : -1));
    }
    return s;
  }
  // raio ao longe
  function raio4(x, y0, y1, seed, op = 1) {
    const r = rng(seed);
    let d = `M ${x} ${y0}`, xx = x;
    for (let y = y0 + 40; y < y1; y += 40 + r() * 30) { xx += (r() - 0.5) * 80; d += ` L ${f1(xx)} ${f1(y)}`; }
    return OP(op, `<path d="${d}" fill="none" stroke="#CFE0FF" stroke-width="22" opacity="0.35" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/>`);
  }
  // sombra de cão (silhueta escura, translúcida)
  const sombraCao = (o, op = 0.42) => `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(1.3 0.8) translate(${f1(-o.x)} ${f1(-o.y)})"><g filter="url(#jzSil)" opacity="${r3(op)}">${cao(o)}</g></g>`;

  // ---------------------------------------------------------------- o quarto do rei
  // Continuidade com o bloco 3 (cenas/3.js), que termina com Acabe deitado de costas na cama, a coroa torta, e o criado
  // com a bandeja à direita, enquadrado em (1080, 640) com zoom 1,46. Daqui são cópias dele: a porta (portaVao e
  // portaFolha, base em y 920), ACABE_COSTAS, deita (o boneco deitado mais fino), nuca (cabeça de costas), giraPt e local.
  const ACABE_COSTAS = { ...ACABE, beard: false, costume: null, sash: '#E4B750' };
  const giraPt = (o, rot, px, py, gx, gy, kx = 1, ky = 1) => { const s = o.s || 1, a = rot * PI / 180, lx = gx * s * kx, ly = (190 * s + gy * s) * ky; return [px + lx * Math.cos(a) - ly * Math.sin(a), py + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (x, y, s, lean, X, Y) => { const a = -(lean || 0) * PI / 180, dx = X - x, dy = Y - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / s, (dx * Math.sin(a) + dy * Math.cos(a)) / s]; };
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
  function nuca(c, glint = 0, crownRot = 0) {
    let g = `<circle r="101" fill="${c.hair}" ${stk(6.5)}/><path d="M -70 -60 Q -20 -96 40 -84" fill="none" stroke="${shade(c.hair, 1.6)}" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`;
    g += [-1, 1].map((sx) => `<path d="M ${sx * 96} -10 q ${sx * 22} 14 ${sx * 2} 40" fill="${c.skin}" ${stk(5)}/>`).join('');
    g += `<g transform="translate(0 -90) rotate(${f1(crownRot)})">${crownSvg(c.gems, glint)}</g>`;
    return g;
  }
  function portaVao(x, y, w, h) { return `<path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#2A1A16" ${stk(7)}/>`; }
  function portaFolha(x, y, w, h, abre) {
    const k = Math.cos(abre * PI * 0.48);
    return `<g transform="translate(${x} 0) scale(${r3(Math.max(0.04, k))} 1) translate(${-x} 0)"><path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#8A6642" ${stk(6)}/>` + [0.25, 0.5, 0.75].map((u) => `<line x1="${f1(x + w * u)}" y1="${f1(y - h + 40)}" x2="${f1(x + w * u)}" y2="${y}" stroke="#6B4A33" stroke-width="5"/>`).join('') + `<circle cx="${x + w - 30}" cy="${y - h / 2}" r="10" fill="url(#jzGold)" ${stk(4)}/></g>`;
  }
  // a luz do corredor no vão aberto (só neste bloco: é por ali que ela entra)
  const portaLuz = (ab) => OP(ab, `<path d="M 140 920 L 140 515 A 115 115 0 0 1 370 515 L 370 920 Z" fill="#F1C98A"/><circle cx="255" cy="660" r="200" fill="url(#jzGlowW)" opacity="0.6"/><path d="M 140 920 L 370 920 L 660 1480 L 30 1480 Z" fill="url(#jzBeam)" opacity="0.8"/>`);
  // Cópia do quartoW (comum.js) com o cobertor separado, para ser puxado. o: noite, cob { dx, dy, rot, sx, sy }
  function quarto4(t, o = {}) {
    const parede = o.noite ? '#4A3040' : '#7E5A5E';
    let f = rect(-500, -400, 2920, 1900, parede) + rect(-500, -400, 2920, 260, shade(parede, 0.8)) + rect(-500, -144, 2920, 22, 'url(#jzGold)', stk(4));
    for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) f += `<circle cx="${c * 190 - 300 + (r % 2) * 95}" cy="${20 + r * 120}" r="9" fill="${shade(parede, 1.15)}"/>`;
    f += `<path d="M 1580 760 L 1580 300 A 140 140 0 0 1 1860 300 L 1860 760 Z" fill="${o.noite ? '#22223A' : 'url(#jzSkyGold)'}" ${stk(8)}/><rect x="1556" y="752" width="328" height="28" rx="8" fill="#B9894A" ${stk(6)}/>`;
    if (o.noite) f += `<circle cx="1700" cy="380" r="30" fill="#F3EBD2"/><circle cx="1716" cy="370" r="27" fill="#22223A"/>`;
    f += cortina(1530, 180, 130, 600, t, '#8E2F45') + cortina(1780, 180, 130, 600, t + 2, '#8E2F45', -1);
    f += rect(-500, 780, 2920, 700, '#5A3A30') + `<line x1="-500" y1="780" x2="2420" y2="780" ${stk(7)}/>`;
    for (let i = -6; i <= 8; i++) f += `<line x1="${960 + i * 200}" y1="780" x2="${960 + i * 520}" y2="1480" stroke="#3A241E" stroke-width="4" opacity="0.6"/>`;
    f += `<rect x="500" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><rect x="1380" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><path d="M 470 40 L 1450 40 L 1450 120 Q 960 190 470 120 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 470 120 Q 960 190 1450 120" fill="none" stroke="#E4B750" stroke-width="10"/>`;
    f += `<path d="M 540 700 L 540 360 Q 560 320 600 320 L 760 320 Q 800 320 800 360 L 800 700 Z" fill="#8A6642" ${stk(7)}/><circle cx="670" cy="420" r="34" fill="url(#jzGold)" ${stk(5)}/>`;
    f += `<rect x="560" y="640" width="840" height="80" rx="30" fill="#EDE4D2" ${stk(6)}/><path d="M 600 610 Q 590 560 650 556 L 770 556 Q 820 560 810 612 Q 760 640 700 636 Q 630 640 600 610 Z" fill="#F6F1E4" ${stk(6)}/>`;
    const cb = o.cob || {};
    const cob = `<g transform="translate(${f1(1115 + (cb.dx || 0))} ${f1(706 + (cb.dy || 0))}) rotate(${f1(cb.rot || 0)}) scale(${r3(cb.sx || 1)} ${r3(cb.sy || 1)}) translate(-1115 -706)"><path d="M 820 652 L 1400 652 L 1410 760 L 830 760 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 840 690 L 1396 690" stroke="#E4B750" stroke-width="9"/></g>`;
    const pe = `<rect x="520" y="720" width="900" height="70" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="540" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/><rect x="1360" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/>`;
    return { fundo: f + portaVao(140, 920, 230, 520), cob, pe };
  }
  // Acabe na cama (cintura em (952, 612), como no bloco 3). o: senta (0 deitado a 1 sentado), vira (0 de costas a 1 de
  // frente; troca no meio, com o corpo achatando, como no bloco 3), face, armL, armR (de frente), hy, tilt, squash.
  // Devolve { corpo, cima, L, oo, rot, px, py, kx, ky }: cima é o braço que passa por cima do cobertor quando está de costas.
  const AS = 0.86, AWX = 952, AWY = 612;
  function acabeCama(t, o = {}) {
    const sen = o.senta || 0, vira = o.vira ?? 1, costas = vira < 0.5;
    const rot = lerp(-90, 0, sen), kx = lerp(0.64, 1, sen), ky = lerp(1.06, 1, sen);
    const px = AWX, py = AWY + Math.sin(t * 3) * 2 * (1 - sen);
    const oo = { s: AS, c: costas ? ACABE_COSTAS : ACABE, t, crown: !costas, face: { crownRot: 14, ...(o.face || {}) }, hy: o.hy, tilt: o.tilt, squash: o.squash,
      armL: costas ? { to: [-60, -226], hand: 'open', front: true } : o.armL || { to: [40, -236], hand: 'mitt', front: true }, armR: costas ? { to: [96, -140], hand: 'mitt' } : o.armR || { to: [-36, -226], hand: 'mitt', front: true } };
    const L = deita(oo, rot, px, py, kx, ky);
    let corpo = L.tudo, cima = '';
    if (costas) {
      const hc = giraPt(oo, 0, 0, 0, 0, -398);
      corpo = L.tras + L.pes + L.corpo + L.bracoR + L.ombros + L.cabeca + `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${G(hc[0], hc[1], AS, nuca(ACABE, 0.3, 14))}</g>`;
      cima = L.bracoL;
    }
    const ach = vira > 0 && vira < 1 ? 1 - 0.92 * Math.sin(vira * PI) : 1;
    const achata = (x) => (ach > 0.999 || !x ? x : `<g transform="translate(0 ${f1(py)}) scale(1 ${r3(ach)}) translate(0 ${f1(-py)})">${x}</g>`);
    return { corpo: achata(corpo), cima: achata(cima), L, oo, rot, px, py, kx, ky };
  }
  // o criado com a bandeja, de pé à direita (a pose em que o bloco 3 o deixa). o: dx, lean, hy, bdx, bdy, face, walk
  function criado(t, o = {}) {
    const SX = 1340 + (o.dx || 0), SY = 960, lean = o.lean ?? 4, bx = 1162 + (o.dx || 0) + (o.bdx || 0), by = 708 + (o.bdy || 0);
    const [hlx, hly] = local(SX, SY, 0.9, lean, bx - 84, by + 24), [hrx, hry] = local(SX, SY, 0.9, lean, bx + 84, by + 24);
    const cv = fig({ x: SX, y: SY, s: 0.9, c: SERVO(2), t, lean, hy: o.hy ?? -12, walk: o.walk, face: { look: [0.3, -0.4], brow: [[-0.2, 1], [-0.2, 1]], curve: -0.25, blink: piscar(t, 2.1), ...(o.face || {}) },
      armL: { to: [hlx, hly], hand: 'mitt', front: true }, armR: { to: [hrx, hry], hand: 'mitt', front: true } });
    const bandeja = G(bx, by, 0.9, `<ellipse cx="0" cy="0" rx="92" ry="18" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(-36, -12, 0.75) + `<circle cx="18" cy="-14" r="13" fill="#6B4A7A" ${stk(3)}/><circle cx="34" cy="-10" r="12" fill="#6B4A7A" ${stk(3)}/><circle cx="26" cy="-26" r="12" fill="#6B4A7A" ${stk(3)}/>` + tacaSvg(62, -2, 0.62), o.incl || 0);
    return cv.tudo + bandeja;
  }
  const JQ = { x: 540, y: 900, s: 0.95 };   // Jezabel ao lado da cabeceira
  // o cobertor puxado em "Levante-se" (frase 42): sobe na mão dela até (760, 470) e cai no chão, atrás dela
  function cobC(t) {
    const tL = wt(42, 'levantese');
    const k1 = prog(t, tL - 0.04, tL + 0.16), k2 = prog(t, tL + 0.16, tL + 0.6);
    const a = EZ.snap(k1), b = E.in(k2), c = E.out(k2);
    return { dx: -67 * a - 493 * c, dy: -273 * a + 483 * b, rot: -18 * a + 10 * c, sx: 1 - 0.12 * c, sy: 1 - 0.5 * c, voa: k1 > 0 };
  }
  const pontaCob = (cb) => { const [x, y] = roda(0, 0, cb.rot, -285 * cb.sx, -54 * cb.sy); return [1115 + cb.dx + x, 706 + cb.dy + y]; };

  // ---------------------------------------------------------------- 41. Jezabel entra no quarto
  // Começa no enquadramento em que o bloco 3 termina; a porta abre fora de quadro e a câmera abre até a porta.
  function scEntra(t) {
    const T0 = LIMITES[3], tE = wt(41, 'e'), tD = wt(41, 'disse');
    const abre = kf(t, [[T0 + 0.05, 0], [T0 + 0.28, 1, E.out], [tE + 0.2, 1], [tE + 0.45, 0, E.in]]);
    const go = E.inOut(prog(t, T0 + 0.32, tE + 0.1)), anda = go > 0 && go < 1;
    const xj = lerp(255, JQ.x, go);
    const quad = E.inOut(prog(t, tE + 0.1, tE + 0.45));
    const olho = kf2(t, [[T0, [0.6, 0.1]], [tE + 0.3, [0.85, 0.45]], [tD - 0.06, [0.85, 0.45]], [tD + 0.06, [0.4, -1], EZ.snap], [tD + 0.42, [-0.4, -1]], [tD + 0.54, [0.8, 0.4], EZ.snap]]);
    const revira = Math.sin(prog(t, tD - 0.06, tD + 0.55) * PI);
    const q = quarto4(t);
    // ele continua de costas, emburrado; dá um tranco quando ouve a porta
    const ac = acabeCama(t, { vira: 0, squash: 0.05 * Math.sin(prog(t, T0 + 0.2, T0 + 0.45) * PI) });
    // o criado olha para a porta e se curva quando ela entra
    const k = E.inOut(prog(t, T0 + 0.3, T0 + 0.75));
    const cv = criado(t, { lean: lerp(4, -9, k), hy: lerp(-12, 14, k), bdy: 8 * k, face: { look: [lerp(0.3, -1, k), lerp(-0.4, 0.15, k)], brow: [[-0.2, lerp(1, 0.5, k)], [-0.2, lerp(1, 0.5, k)]], curve: lerp(-0.25, 0, k), wide: 0.4 * Math.sin(k * PI) } });
    const jz = fig({ x: xj, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, walk: anda ? t * 10 : null, bob: anda ? 0 : resp(t), lean: 2 * quad, tilt: 5 * revira - 3 * quad,
      face: { look: olho, lid: 0.25 + 0.3 * revira, smirk: 0.35, curve: 0.1, brow: [[0.15, 0.2 + 0.6 * revira], [-0.2, 0.4 + 0.6 * revira]], blink: revira > 0.1 ? 0 : piscar(t, 0.6) },
      armL: quad > 0 ? { to: [lerp(-108, QUAD.L[0], quad), lerp(-128, QUAD.L[1], quad)] } : null, armR: quad > 0 ? { to: [lerp(108, QUAD.R[0], quad), lerp(-128, QUAD.R[1], quad)] } : null });
    const ela = abre > 0.35 || go > 0.3 ? jz.tudo : '';            // ela só aparece com a porta aberta
    const folha = portaFolha(140, 920, 230, 520, abre);
    let s = q.fundo + portaLuz(abre) + (xj < 420 ? ela + folha : folha) + ac.corpo + q.cob + q.pe + ac.cima + cv + (xj < 420 ? '' : ela);
    const ab = E.inOut(prog(t, T0 + 0.12, T0 + 0.95));
    return out(V(s, lerp(1080, 800, ab), lerp(640, 540, ab), lerp(1.46, 1.04, ab) + 0.04 * prog(t, T0 + 0.95, at(42))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 42. "É assim que você age como rei de Israel?" (para as costas dele)
  function scDeboche(t) {
    const T0 = at(42), a = seg(42), boca = bocaDe(t, 42), tR = wt(42, 'rei');
    const ap = EZ.over(prog(t, a - 0.1, a + 0.22));
    const flick = Math.sin(prog(t, tR - 0.05, tR + 0.4) * PI);
    const q = quarto4(t);
    const ac = acabeCama(t, { vira: 0, squash: 0.04 * Math.sin(prog(t, tR, tR + 0.3) * PI) });
    const jz = fig({ x: JQ.x, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), lean: 6 * ap, hy: boca * 4, tilt: 7 * ap + flick * 3,
      face: { look: [0.85, 0.55], lid: 0.35, smirk: 0.75, curve: 0.25, open: boca, mw: 26, brow: [[0.1, 0.1], [-0.45, 0.95]], blink: piscar(t, 2.4) },
      armL: { to: QUAD.L }, armR: { to: [lerp(QUAD.R[0], 196, ap) + flick * 10, lerp(QUAD.R[1], -250, ap) - flick * 56], hand: ap > 0.3 ? 'open' : 'mitt' } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.cob + q.pe + ac.cima + criado(t) + jz.tudo;
    return out(V(s, 700, 560, lerp(1.45, 1.5, prog(t, T0, wt(42, 'levantese')))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 42. "Levante-se e coma!": puxa o cobertor; ele se vira, assustado; ela aponta a bandeja
  function scPuxa(t) {
    const T0 = wt(42, 'levantese') - 0.35, tL = wt(42, 'levantese'), tCo = wt(42, 'coma'), boca = bocaDe(t, 42);
    const cb = cobC(t), [gx, gy] = pontaCob(cb);
    const JX = lerp(JQ.x, 580, E.inOut(prog(t, T0, T0 + 0.3)));
    const loc = (x, y) => [(x - JX) / JQ.s, (y - JQ.y) / JQ.s];
    let armR;
    if (t < tL - 0.3) armR = { to: QUAD.R };
    else if (t < tL + 0.16) { const al = loc(gx, gy), k = E.out(prog(t, tL - 0.3, tL - 0.06)); armR = { to: [lerp(QUAD.R[0], al[0], k), lerp(QUAD.R[1], al[1], k)], hand: k > 0.9 ? 'fist' : 'open', front: true, l1: 100, l2: 98 }; }
    else { const so = loc(...pontaCob(cobC(tL + 0.16))), k = E.inOut(prog(t, tCo - 0.28, tCo - 0.02)); armR = { to: [lerp(so[0], 420, k), lerp(so[1], -170, k)], hand: k > 0.5 ? 'point' : 'open', front: true, l1: 100, l2: 98 }; }
    const puxa = E.out(prog(t, tL - 0.04, tL + 0.16)) * (1 - E.inOut(prog(t, tL + 0.2, tL + 0.5)));
    const vira = prog(t, tL + 0.04, tL + 0.32), susto = E.out(prog(t, tL + 0.2, tL + 0.34)), olhaB = E.inOut(prog(t, tCo - 0.05, tCo + 0.2));
    const q = quarto4(t, { cob: cb });
    const ac = acabeCama(t, { vira, face: { look: [lerp(0.4, 0.2, olhaB), lerp(-0.9, 1, olhaB)], wide: 0.85 * susto, mouth: olhaB < 0.5 ? 'o' : null, open: 0.4, curve: -0.6, brow: [[-0.6, 1], [-0.6, 1]], blink: 0 },
      squash: 0.08 * Math.sin(prog(t, tL + 0.3, tL + 0.5) * PI),
      armR: { to: [lerp(108, 250, susto), lerp(-128, -330, susto)], hand: 'open', front: true }, armL: { to: [lerp(-108, 40, susto), lerp(-128, -330, susto)], hand: 'open' } });
    const jz = fig({ x: JX, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), lean: 5 - 9 * puxa, hy: boca * 4 + 10 * puxa, tilt: -6 * puxa + 4 * olhaB, squash: -0.03 * puxa,
      face: { look: [0.9, lerp(0.4, 0.2, olhaB)], lid: 0.15, wide: 0.15 * puxa, smirk: 0.2, curve: -0.1, open: boca, mw: 28, brow: [[0.7, 0], [0.7, 0]], blink: 0 },
      armL: { to: QUAD.L }, armR });
    // o criado se encolhe com o grito e estende a bandeja quando ela aponta
    const oferece = EZ.over(prog(t, tCo + 0.05, tCo + 0.3)), enc = Math.sin(prog(t, tL, tL + 0.4) * PI);
    const cv = criado(t, { dx: -50 * oferece, lean: 4 - 10 * oferece, hy: -12 + 20 * enc, bdx: -30 * oferece, face: { look: [lerp(-0.9, -0.6, oferece), 0.2], wide: 0.7 * enc + 0.3 * oferece, brow: [[-0.5, 0.8], [-0.5, 0.8]], curve: -0.2 + 0.4 * oferece, blink: 0 } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + (cb.voa ? q.pe : q.cob + q.pe) + ac.cima + cv + (cb.voa ? q.cob : '') + jz.tudo;
    const [tx, ty] = tremor(t, tL + 0.12, 7, 0.3);
    return out(V(s, 900, 520, lerp(1.24, 1.3, prog(t, T0, wt(42, 'animese'))), tx, ty), { vig: 1 });
  }
  // ---------------------------------------------------------------- 42. "Anime-se. Conseguirei": close, o sorriso de canto
  function scConsigo(t) {
    const tC = wt(42, 'conseguirei'), boca = bocaDe(t, 42);
    const sorri = E.out(prog(t, tC - 0.05, tC + 0.35)), sobe = EZ.over(prog(t, tC - 0.3, tC + 0.02));
    const q = quarto4(t, { cob: cobC(t) });
    const ac = acabeCama(t, { face: { look: [0.6, -0.8], wide: 0.4, curve: -0.4, brow: [[-0.4, 0.6], [-0.4, 0.6]], blink: piscar(t, 0.2) } });
    const jz = fig({ x: 580, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), hy: boca * 4 + 8 * (1 - sorri), tilt: lerp(-7, 5, sorri), hx: 4,
      face: { look: [lerp(0.8, 0.5, sorri), lerp(0.55, 0.05, sorri)], lid: lerp(0.1, 0.55, sorri), smirk: lerp(0.15, 1, sorri), curve: lerp(0.5, 0.45, sorri), eyes: sorri < 0.02 && t < tC - 0.35 && boca < 0.2 ? 'feliz' : null, open: boca, mw: 26,
        brow: [[lerp(-0.25, 0.25, sorri), 0.45], [lerp(-0.25, -0.5, sorri), lerp(0.45, 1, sorri)]], blink: piscar(t, 1.1) * (1 - sorri), glint: Math.sin(prog(t, tC, tC + 0.6) * PI) },
      armL: { to: QUAD.L }, armR: { to: [lerp(QUAD.R[0], 150, sobe), lerp(QUAD.R[1], -366, sobe) + Math.sin(prog(t, tC + 0.02, tC + 0.3) * PI) * 12], hand: 'fist', front: true, l1: 98, l2: 96 } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.pe + q.cob + jz.tudo;
    return out(V(s, 600, 482, kf(t, [[wt(42, 'animese') - 0.1, 2.3], [tC - 0.05, 2.36, EZ.lin], [tC + 0.25, 2.62, E.out], [wt(42, 'para'), 2.66, EZ.lin]])), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 42. "para você a vinha de Nabote.": ele senta na cama, esperançoso
  function scSenta(t) {
    const T0 = wt(42, 'para') - 0.12, tV = wt(42, 'vinha'), tN = wt(42, 'nabote'), boca = bocaDe(t, 42);
    const sen = EZ.over(prog(t, T0 + 0.2, T0 + 0.55));
    const acena = t > tV && t < tN + 0.55 ? Math.sin(prog(t, tV, tN + 0.55) * PI * 4) : 0;
    const q = quarto4(t, { cob: cobC(t) });
    const ac = acabeCama(t, { senta: sen, face: { look: [lerp(0.6, -0.9, sen), lerp(-0.8, -0.2, sen)], wide: 0.55 * sen, curve: lerp(-0.6, 0.8, sen), mw: 24, brow: [[lerp(-0.35, -0.55, sen), lerp(0.3, 1, sen)], [lerp(-0.35, -0.55, sen), lerp(0.3, 1, sen)]], blink: piscar(t, 0.3) },
      hy: acena * 9, tilt: -4 * sen + acena * 3, squash: 0.06 * Math.sin(prog(t, T0 + 0.45, T0 + 0.75) * PI),
      armL: { to: [lerp(40, 34, sen), lerp(-236, -236, sen)], front: true }, armR: { to: [lerp(-36, -34, sen), lerp(-226, -236, sen)], front: true } });
    const baixa = E.inOut(prog(t, T0, T0 + 0.5)), da = Math.sin(prog(t, tN - 0.1, tN + 0.4) * PI);
    const jz = fig({ x: 580, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), hy: boca * 4 + da * 8, tilt: 4 + da * 4,
      face: { look: [0.95, lerp(0.15, -0.15, sen)], lid: 0.5, smirk: 1, curve: 0.4, open: boca, mw: 26, brow: [[0.25, 0.4], [-0.5, 0.9]], blink: piscar(t, 3.1) },
      armL: { to: QUAD.L }, armR: { to: [lerp(150, QUAD.R[0], baixa), lerp(-366, QUAD.R[1], baixa)], hand: baixa > 0.6 ? 'mitt' : 'fist' } });
    const cv = criado(t, { dx: -50, lean: -6, hy: 4, bdx: -30, face: { look: [-1, lerp(0.2, -0.2, sen)], brow: [[-0.3, 0.8], [-0.3, 0.8]], curve: 0.2, blink: piscar(t, 1.3) } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.pe + q.cob + cv + jz.tudo;
    return out(V(s, 800, 520, lerp(1.3, 1.36, prog(t, T0, at(43)))), { vig: 1 });
  }

  // ---------------------------------------------------------------- 43. à noite: ela escreve as cartas; ele dorme
  const MESA = { x0: 60, x1: 760, top: 790 };
  function mesaEscrever() {
    const { x0, x1, top } = MESA;
    return `<path d="M ${x0} ${top} L ${x1} ${top} L ${x1 + 26} ${top + 62} L ${x0 - 26} ${top + 62} Z" fill="#8A6642" ${stk(6)}/>` + rect(x0 - 26, top + 62, x1 - x0 + 52, 700, '#6B4A33', stk(7)) +
      `<line x1="${x0 - 26}" y1="${top + 96}" x2="${x1 + 26}" y2="${top + 96}" stroke="#4E3524" stroke-width="6"/>` + rect(x0 + 40, top + 130, x1 - x0 - 80, 170, '#5E4030', `rx="10" ${stk(5)}`) + `<circle cx="${(x0 + x1) / 2}" cy="${top + 215}" r="12" fill="url(#jzGold)" ${stk(4)}/>`;
  }
  // pergaminho deitado na mesa (achatado na vertical)
  const papelMesa = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(1 0.34) translate(${-x} ${-y})">${pergaminho(x, y, s, o)}</g>`;
  // o anel do rei na mão de Acabe (a mão pendurada para fora da cama)
  const anelMao = (x, y) => `<circle cx="${f1(x + 2)}" cy="${f1(y + 20)}" r="10" fill="none" stroke="${OL}" stroke-width="11"/><circle cx="${f1(x + 2)}" cy="${f1(y + 20)}" r="10" fill="none" stroke="url(#jzGold)" stroke-width="5"/><circle cx="${f1(x + 2)}" cy="${f1(y + 32)}" r="6" fill="#BB515E" ${stk(3)}/>`;
  // dormindo de frente, com o braço pendurado para fora da cama (o anel no dedo): o braço vai à parte, por cima do pé da cama
  function acabeDorme(t) {
    const ronco = Math.sin(t * 2.6);
    const A = acabeCama(t, { face: { blink: 1, mouth: 'o', open: 0.2 + 0.18 * ronco, curve: 0, brow: [[0, 0.1], [0, 0.1]] }, squash: 0.015 * ronco, armL: { to: [-40, -200], hand: 'mitt' } });
    const [sx, sy] = giraPt(A.oo, A.rot, A.px, A.py, -84, -292, A.kx, A.ky), hx = 872, hy = 800 + ronco * 3;
    const braco = G(sx, sy, AS, arm([0, 0], [(hx - sx) / AS, (hy - sy) / AS], ACABE, { hand: 'mitt', prop: anelMao }));
    const L = A.L;
    return { corpo: L.tras + L.pes + L.corpo + L.bracoR + L.ombros + L.cabeca, braco };
  }
  function scEscreve(t) {
    const T0 = at(43), tA = wt(43, 'em'), tF = wt(43, 'e') - 0.2;
    const q = quarto4(t, { noite: true });
    const ac = acabeDorme(t);
    const JX = 400, JY = 1000, S = 0.95;
    const olha = Math.sin(prog(t, tA - 0.05, tA + 0.62) * PI);
    const assina = prog(t, tF - 0.45, tF - 0.05);
    const ln = Math.floor((t - T0) * 1.8), u = ((t - T0) * 1.8) % 1;
    let px = 360 + 120 * u + Math.sin(t * 47) * 5, py = MESA.top + 22 + (ln % 4) * 6 + Math.sin(t * 61) * 3;
    if (assina > 0) { px = 410 + 60 * Math.sin(assina * PI * 3) * (1 - assina) + 50 * assina; py = MESA.top + 40 - 12 * Math.sin(assina * PI * 4); }
    const mao = [lerp(px, 470, olha), lerp(py, MESA.top - 30, olha)];
    const jz = fig({ x: JX, y: JY, s: S, c: JEZ, crown: true, t, bob: resp(t, 0, 1.5), lean: 3, tilt: lerp(7, -7, olha), hy: 12,
      face: { look: [lerp(-0.05, 1, olha), lerp(0.9, 0.15, olha)], lid: lerp(0.5, 0.35, olha), smirk: 0.25 + 0.75 * olha, curve: 0.15 + 0.2 * olha, brow: [[0.35, 0], [0.35 - 0.8 * olha, 0.7 * olha]], blink: olha > 0.1 ? 0 : piscar(t, 0.4) },
      armR: { to: [(mao[0] + 13 - JX) / S, (mao[1] - 25 - JY) / S], hand: 'fist', prop: pena, propBack: true, front: true },
      armL: { to: [(300 - JX) / S, (MESA.top + 28 - JY) / S], hand: 'open', front: true } });
    let s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.cob + q.pe + ac.braco;
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + mesaEscrever();
    s += rolo(640, MESA.top + 30, 0.7, -6) + rolo(690, MESA.top + 14, 0.7, 4) + papelMesa(430, MESA.top + 34, 0.62, { escrito: clamp((t - T0) / 2.1), rot: -3 });
    s += lamparina(170, MESA.top + 40, 0.95, t) + jz.bracoL + jz.bracoR;
    s += luzEm(250, 700, 1150, 0.62);
    return out(V(s, 660, 600, lerp(1.18, 1.25, prog(t, T0, tF))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 43. "E pôs nelas": tira o anel da mão dele
  // A mão dele pende reta da cama (dedo para baixo, o anel no dedo); a dela entra pela direita, pega o anel pela borda,
  // puxa até sair pela ponta do dedo e leva embora.
  function scAnel(t) {
    const T0 = wt(43, 'e') - 0.2, T1 = wt(43, 'selo') - 0.25;
    const entra = E.out(prog(t, T0, T0 + 0.26)), fe = E.out(prog(t, T0 + 0.22, T0 + 0.32)), slide = E.inOut(prog(t, T0 + 0.32, T0 + 0.58)), sai = E.in(prog(t, T0 + 0.62, T1));
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#2A1C26"/>`;
    s += borra(`<rect x="-200" y="-200" width="2000" height="420" rx="60" fill="#EDE4D2"/><path d="M -200 120 L 2200 90 L 2200 330 L -200 360 Z" fill="#4B3A6B"/><rect x="-300" y="330" width="2600" height="150" fill="#6B4A33"/><rect x="-300" y="480" width="2600" height="900" fill="#3A2420"/><circle cx="1500" cy="160" r="300" fill="#FFB24A" opacity="0.35"/>`, 16, [200, -100, 1500, 900]);
    s += `<circle cx="1560" cy="200" r="800" fill="url(#jzGlow)" opacity="0.3"/>`;
    // a mão dele, pendurada, respirando devagar; o dedo se mexe quando o anel passa pela junta
    const SA = 2.1, ANG = 90 + Math.sin(t * 2.6) * 1.5 + Math.sin(prog(t, T0 + 0.4, T0 + 0.6) * PI) * 5, HA = [820, 150];
    s += maoPerto(HA[0], HA[1], SA, ANG, ACABE, 'aponta');
    // o anel: no meio do dedo, desliza até sair pela ponta
    const noDedo = roda(HA[0], HA[1], ANG, 98 * SA, -16 * SA), naPonta = roda(HA[0], HA[1], ANG, 182 * SA, -18 * SA);
    let ring = [lerp(noDedo[0], naPonta[0], slide), lerp(noDedo[1], naPonta[1], slide)];
    if (sai > 0) ring = [naPonta[0] + 620 * sai, naPonta[1] - 220 * sai];
    // a mão dela segura o anel pela borda direita (a pinça fica 40 px à direita do centro do anel)
    const SJ = 2.0, angJ = 186 - 12 * sai, pin = roda(0, 0, angJ, 133 * SJ, -8 * SJ);
    const wx = ring[0] + 44 - pin[0] + 760 * (1 - entra), wy = ring[1] - pin[1] + 120 * (1 - entra);
    s += maoPerto(wx, wy, SJ, angJ, JEZ, 'pinca', { fecha: fe });
    s += `<g transform="translate(${f1(ring[0])} ${f1(ring[1])}) rotate(${f1(ANG - 90 + 20 * sai)})"><ellipse cx="0" cy="0" rx="46" ry="16" fill="none" stroke="${OL}" stroke-width="24"/><ellipse cx="0" cy="0" rx="46" ry="16" fill="none" stroke="url(#jzGold)" stroke-width="12"/><rect x="-24" y="-6" width="48" height="34" rx="9" fill="url(#jzGold)" ${stk(5)}/><circle cx="0" cy="11" r="9" fill="#BB515E" ${stk(3)}/></g>`;
    s += brilho(ring[0] + 30, ring[1] - 30, 1.3, Math.sin(prog(t, T0 + 0.5, T0 + 0.9) * PI));
    s += luzEm(1500, 200, 1500, 0.5);
    return out(V(s, 900, 350, lerp(1.5, 1.58, prog(t, T0, T1))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 43. "o selo do rei": carimba as cartas, uma a uma
  const CARTAS = [[560, -5], [960, 2], [1360, -3]];
  const batidas = () => { const T0 = wt(43, 'selo') - 0.25; return [T0 + 0.17, T0 + 0.53, T0 + 0.89]; };
  function scCarimba(t) {
    const T0 = wt(43, 'selo') - 0.25, B = batidas(), SY = 480, SC = 0.85, CY = SY + (150 - 34) * SC;
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#5A3E2C"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M -500 ${i * 190 - 120} C 400 ${i * 190 - 160} 1400 ${i * 190 - 80} 2420 ${i * 190 - 130}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
    CARTAS.forEach(([x, r], i) => {
      s += `<ellipse cx="${x + 14}" cy="${SY + 20}" rx="190" ry="160" fill="#000" opacity="0.18"/>` + pergaminho(x, SY, SC, { rot: r });
      const bateu = t >= B[i], esp = bateu ? EZ.over(prog(t, B[i], B[i] + 0.2)) : 0;
      const [cx, cy] = roda(x, SY, r, 0, CY - SY);
      s += bateu ? seloCera(cx, cy, SC * lerp(0.5, 0.56, esp) * 1.0, { rot: r }) : ceraMole(cx, cy, SC * 0.44);
    });
    // a mão desce em cada carta, bate e sobe
    const HS = 0.78, alto = -230;
    const xs = kf(t, [[T0, CARTAS[0][0] - 120], [B[0] - 0.08, CARTAS[0][0], EZ.snap], [B[0] + 0.12, CARTAS[0][0]], [B[1] - 0.08, CARTAS[1][0], E.inOut], [B[1] + 0.12, CARTAS[1][0]], [B[2] - 0.08, CARTAS[2][0], E.inOut], [B[2] + 0.12, CARTAS[2][0]], [at(44), CARTAS[2][0] + 160, E.in]]);
    const desce = (b) => { const d = t - b; return d < -0.16 ? 0 : d < 0 ? E.in((d + 0.16) / 0.16) : d < 0.06 ? 1 : 1 - E.out(clamp((d - 0.06) / 0.16)); };
    const k = Math.max(...B.map(desce));
    const contato = CY - 210 * HS;
    s += `<ellipse cx="${f1(xs)}" cy="${f1(CY + 30)}" rx="${f1(140 - 60 * k)}" ry="${f1(40 - 16 * k)}" fill="#000" opacity="${r3(0.12 + 0.18 * k)}"/>`;
    s += maoAnel(xs, lerp(contato + alto, contato, k), lerp(8, 0, k), HS);
    s += `<circle cx="300" cy="100" r="900" fill="url(#jzGlow)" opacity="0.22"/>` + luzEm(500, 300, 1400, 0.5, '#120A06', 0.3);
    const tr = B.map((b) => tremor(t, b, 12, 0.3)).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    const xc = kf(t, [[T0, CARTAS[0][0] + 40], [B[0] + 0.1, CARTAS[0][0] + 60], [B[1], CARTAS[1][0], E.inOut], [B[2], CARTAS[2][0] - 40, E.inOut], [at(44), CARTAS[2][0] - 20, EZ.lin]]);
    return out(V(s, xc, 560, 1.12, tr[0], tr[1]), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 44 e 47. a carta aberta na mesa (o plano)
  // a carta fica em (960, 540), escala 1,9; a última linha em y ~677 (x 713 a 960); a cera em y ~760
  const CARTA = { x: 960, y: 540, s: 1.9, ultima: 677, x0: 713, x1: 960, cera: 760 };
  function cartaMesa(t, o = {}) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#4A3222"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M -500 ${i * 170 - 160} C 400 ${i * 170 - 200} 1400 ${i * 170 - 120} 2420 ${i * 170 - 170}" stroke="#3A2618" stroke-width="7" fill="none" opacity="0.6"/>`).join('');
    s += `<ellipse cx="990" cy="580" rx="560" ry="460" fill="#000" opacity="0.25"/>` + pergaminho(CARTA.x, CARTA.y, CARTA.s, { aberto: o.aberto ?? 1, selo: true });
    s += `<circle cx="260" cy="160" r="900" fill="url(#jzGlow)" opacity="${r3(0.3 * (o.luz ?? 1))}"/>` + luzEm(500, 300, 1300, 0.6 + 0.3 * (1 - (o.luz ?? 1)), '#120A06', 0.15);
    return s;
  }
  // a praça já desenhada, para a transição (o que está escrito vira a cena)
  function scCarta(t) {
    const T0 = at(44), T1 = seg(45) - 0.5;
    const abre = E.out(prog(t, T0, T0 + 0.45));
    const z = kf(t, [[T0, 1.05], [T0 + 0.9, 1.15, E.out], [T1, 5.2, E.in]]);
    const cy = kf(t, [[T0, 540], [T0 + 0.9, 530], [T1, 520, E.in]]);
    let s = V(cartaMesa(t, { aberto: lerp(0.35, 1, abre) }), 960, cy, z);
    const k = prog(t, T1 - 0.42, T1);
    if (k > 0) s += OP(E.inOut(k), `<g filter="url(#jzSepia)">${V(pracaCena(t, { entra: 0 }), 960, 520, lerp(1.25, 1.06, E.out(k)))}</g>` + `<rect width="${W}" height="${H}" fill="#EBDCB8" opacity="${r3(0.35 * (1 - k))}"/>`);
    return out(s, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- a praça de Jezreel (1 Reis 21:12-13)
  const CASAS = [[-500, 300, 250], [-240, 250, 230], [0, 330, 260], [270, 230, 250], [530, 300, 230], [770, 210, 380], [1160, 290, 240], [1410, 230, 250], [1670, 320, 240], [1920, 250, 280], [2210, 310, 220]];
  function pracaFundo(t, o = {}) {
    let s = ceu(o.hora || 'dia', t, o);
    s += hills(430, 50, 0.003, 17, '#C8B48C', 0, -500, 2420);
    CASAS.forEach(([x, top, w], i) => {
      const wall = ['#EFE3D0', '#E6D2B4', '#F1E6D6'][i % 3], sh = shade(wall, 0.86), h = 660 - top, r = rng(i * 7 + 3);
      s += rect(x, top, w, h, wall, stk(6)) + rect(x + w * 0.68, top + 3, w * 0.32 - 3, h - 6, sh) + rect(x - 8, top - 20, w + 16, 24, shade(wall, 0.9), stk(5));
      if (i === 5) {
        // o prédio das autoridades, atrás do estrado: colunas e porta grande
        s += [x + 50, x + w - 90].map((cx) => rect(cx, top + 60, 40, h - 60, '#E2CBB0', stk(5))).join('') + `<path d="M ${x + 130} 660 L ${x + 130} 400 Q ${x + w / 2} 330 ${x + w - 130} 400 L ${x + w - 130} 660 Z" fill="#5A4636" ${stk(6)}/>` + bandeira(x + w / 2 - 48, top - 120, 70, t, '#8E2F45');
      } else {
        for (let k = 0; k < 2; k++) s += rect(x + 30 + k * w * 0.42, top + 50 + r() * 30, 34, 44, '#5A4636', `rx="8" ${stk(4)}`);
        if (i % 2 === 0) s += `<path d="M ${f1(x + w * 0.36)} 660 L ${f1(x + w * 0.36)} 590 Q ${f1(x + w * 0.36 + 28)} 560 ${f1(x + w * 0.36 + 56)} 590 L ${f1(x + w * 0.36 + 56)} 660 Z" fill="#5A4636" ${stk(5)}/>`;
        if (i % 3 === 1) s += `<path d="M ${x + 10} ${top + 140} L ${x + w - 10} ${top + 140} L ${x + w + 20} ${top + 200} L ${x - 20} ${top + 200} Z" fill="${['#8E2F45', '#56654A', '#B8643E'][i % 3]}" ${stk(5)}/>`;
      }
    });
    s += palmeira(150, 660, 0.9, t) + palmeira(1820, 660, 0.8, t + 1);
    s += rect(-500, 660, 2920, 820, '#D9C4A2') + `<line x1="-500" y1="660" x2="2420" y2="660" ${stk(6)}/>`;
    for (let i = -10; i <= 10; i++) s += `<line x1="${960 + i * 130}" y1="660" x2="${960 + i * 460}" y2="1480" stroke="#B9A27E" stroke-width="4" opacity="0.7"/>`;
    [700, 760, 840, 950, 1100, 1300].forEach((y) => { s += `<line x1="-500" y1="${y}" x2="2420" y2="${y}" stroke="#B9A27E" stroke-width="4" opacity="0.7"/>`; });
    s += passaros(t, 4, 60, 31);
    return s;
  }
  // o povo dos dois lados, olhando para o meio. o: entra (0 a 1: chegando dos lados), boca (i, t), lev (quanto ergue os
  // braços, 0 a 1, número ou (i, t) => número). O figP do comum.js desenha bracos: 0 com os braços para CIMA e 1 para
  // baixo (o contrário do comentário dele); aqui o valor vai invertido.
  const levP = (lev) => (i, tt) => 1 - (typeof lev === 'function' ? lev(i, tt) : lev || 0);
  function povo(t, o = {}) {
    const ent = o.entra ?? 1, dx = (1 - ent) * 760, pula = ent < 1 ? 10 : 0;
    const base = { y0: 700, y1: 880, fileiras: 3, n: 6, s0: 0.62, s1: 0.88, c: POVO, pula, boca: o.boca, bracos: levP(o.lev) };
    return multidao(t, { ...base, x0: -300 - dx, x1: 500 - dx, olhar: 1, seed: 41 }) + multidao(t, { ...base, x0: 1420 + dx, x1: 2220 + dx, olhar: -1, seed: 43 });
  }
  // o estrado de pedra e o assento alto de destaque (a convenção do episódio: quem senta fica de pé na frente do
  // assento, como no trono do salaoW). Nabote fica com os pés no alto do estrado, em y 625.
  const PL = { x0: 790, x1: 1130, top: 610, base: 780 };
  function estrado() {
    let s = `<path d="M ${PL.x0 + 24} ${PL.top} L ${PL.x1 - 24} ${PL.top} L ${PL.x1} ${PL.top + 30} L ${PL.x0} ${PL.top + 30} Z" fill="#E6D4B6" ${stk(6)}/>`;
    // encosto alto, assento largo e braços com pés até o estrado: uma cadeira de honra
    s += `<path d="M 858 560 L 858 210 Q 858 130 960 124 Q 1062 130 1062 210 L 1062 560 Z" fill="#8A6642" ${stk(7)}/><path d="M 884 552 L 884 226 Q 884 160 960 156 Q 1036 160 1036 226 L 1036 552 Z" fill="#6E7A4A" ${stk(5)}/>`;
    s += `<circle cx="960" cy="120" r="20" fill="url(#jzGold)" ${stk(4.5)}/>` + [0, 1, 2].map((r) => `<circle cx="960" cy="${250 + r * 100}" r="7" fill="#56654A"/>`).join('');
    s += `<rect x="806" y="528" width="308" height="30" rx="10" fill="#9A7650" ${stk(6)}/><rect x="820" y="556" width="30" height="70" fill="#6B4A33" ${stk(5)}/><rect x="1070" y="556" width="30" height="70" fill="#6B4A33" ${stk(5)}/>`;
    s += `<rect x="796" y="470" width="54" height="30" rx="12" fill="#8A6642" ${stk(5)}/><rect x="1070" y="470" width="54" height="30" rx="12" fill="#8A6642" ${stk(5)}/><rect x="808" y="496" width="26" height="40" fill="#6B4A33" ${stk(4.5)}/><rect x="1086" y="496" width="26" height="40" fill="#6B4A33" ${stk(4.5)}/>`;
    s += `<circle cx="823" cy="474" r="14" fill="url(#jzGold)" ${stk(4)}/><circle cx="1097" cy="474" r="14" fill="url(#jzGold)" ${stk(4)}/>`;
    return s;
  }
  const estradoFrente = () => `<rect x="${PL.x0}" y="${PL.top + 30}" width="${PL.x1 - PL.x0}" height="${PL.base - PL.top - 84}" fill="#CDB38E" ${stk(6)}/><rect x="${PL.x0 - 34}" y="${PL.base - 54}" width="${PL.x1 - PL.x0 + 68}" height="54" fill="#D7C2A4" ${stk(6)}/>`;
  const NS = { x: 960, y: 625, s: 0.85 };
  const nabSentado = (t, o = {}) => fig({ x: NS.x + (o.dx || 0), y: NS.y + (o.dy || 0), s: NS.s, c: NABOTE, t, bob: resp(t, 1, 1.5), ...o,
    armL: o.armL || { to: [-150, -176] }, armR: o.armR || { to: [150, -176] } });
  // as autoridades em pé, dos dois lados do estrado
  function anciaos(t, o = {}) {
    const a0 = fig({ x: o.x0 ?? 610, y: 780, s: 0.88, c: ANCIAO(0), t, bob: resp(t, 2, 1.5), face: { look: [0.7, -0.2], blink: piscar(t, 1.4), brow: [[0.3, 0], [0.3, 0]], ...(o.f0 || {}) }, ...(o.a0 || {}) });
    const a1 = fig({ x: 1310, y: 780, s: 0.88, c: ANCIAO(1), t, bob: resp(t, 3, 1.5), face: { look: [-0.7, -0.2], blink: piscar(t, 2.2), brow: [[0.3, 0], [0.3, 0]], ...(o.f1 || {}) }, ...(o.a1 || {}) });
    return { a0: a0.tudo, a1: a1.tudo };
  }
  // o banco da frente, onde os dois homens sentam (sentados: pés em y 1050; em pé: 900)
  const bancoFrente = () => rect(560, 872, 800, 34, '#8A6642', stk(6)) + rect(580, 906, 760, 700, '#7A563C', stk(7)) + `<path d="M 580 950 L 1340 950" stroke="#5A3E2A" stroke-width="6"/>`;
  const VAD = [700, 1220], VS = 0.92;
  const vadio = (i, t, o = {}) => fig({ x: VAD[i] + (o.dx || 0), y: lerp(1050, 900, o.ergue || 0), s: VS, c: VADIO(i), t, noShadow: true, bob: resp(t, i * 2, 1.5), ...o });
  // alvo da mão (coordenadas do boneco) para apontar de braço esticado na direção de (tx, ty)
  const apontaPara = (fx, fy, s, sd, tx, ty, len = 186) => { const sx = fx + sd * 84 * s, sy = fy - 292 * s, dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); return [sd * 84 + (dx / d) * len, -292 + (dy / d) * len]; };
  // a cena inteira da praça (para a transição da carta)
  function pracaCena(t, o = {}) {
    const an = anciaos(t);
    return pracaFundo(t) + povo(t, { entra: o.entra ?? 1 }) + estrado() + an.a1 + an.a0 + estradoFrente();
  }

  // ---------------------------------------------------------------- 45. "Reunir o povo": a praça enche
  function scReune(t) {
    const T0 = seg(45) - 0.5, T1 = wt(45, 'e') - 0.1;
    const ent = E.out(prog(t, T0, T1 + 0.2));
    const an = anciaos(t, { f0: { look: [-1, 0.1] }, f1: { look: [1, 0.1] } });
    let s = pracaFundo(t) + povo(t, { entra: ent }) + estrado() + an.a1 + an.a0 + estradoFrente();
    s = V(s, 960, 470, lerp(1.06, 1.1, prog(t, T0, T1)));
    const k = 1 - E.inOut(prog(t, T0, T0 + 0.45));
    if (k > 0) s += OP(k, `<g filter="url(#jzSepia)">${s}</g>`);
    return out(s, { vig: 0.9 });
  }
  // ---------------------------------------------------------------- 45. "e pôr Nabote sentado num lugar de destaque"
  function scSentam(t) {
    const T0 = wt(45, 'e') - 0.1, tS = wt(45, 'sentado'), tD = wt(45, 'destaque');
    const anda = prog(t, T0, tS - 0.3), sobe = prog(t, tS - 0.3, tS + 0.1), senta = prog(t, tS + 0.1, tS + 0.35);
    const susto = { look: [kf(t, [[T0, 0.8], [tS - 0.4, 0.8], [tS - 0.3, -0.6, EZ.snap], [tS + 0.4, -0.6], [tS + 0.5, 0.7, EZ.snap], [tD, 0.7], [tD + 0.1, -0.5, EZ.snap]]), 0.15], wide: 0.5, curve: -0.35, mouth: t > tS && t < tS + 0.6 ? 'o' : null, brow: [[-0.5, 0.7], [-0.5, 0.7]], blink: piscar(t, 0.5) };
    let nab;
    if (sobe <= 0) {
      const x = lerp(380, 700, E.out(anda));
      nab = fig({ x, y: 790, s: NS.s, c: NABOTE, t, walk: anda < 1 ? t * 9 : null, face: susto, armL: { to: [-150, -170] } }).tudo;
    } else {
      // sobe no estrado num pulinho e se acomoda no assento (afunda um pouco)
      const u = E.inOut(sobe), x = lerp(700, NS.x, u), y = lerp(790, NS.y, u) - Math.sin(u * PI) * 90;
      const afunda = Math.sin(senta * PI) * (1 - senta * 0.4);
      nab = nabSentado(t, { dx: x - NS.x, dy: y - NS.y, noShadow: sobe < 1, face: susto, squash: 0.07 * afunda, hy: 10 * afunda,
        armL: { to: [lerp(-150, -150, senta), lerp(-170, -176, senta)] }, armR: { to: [lerp(108, 150, senta), lerp(-128, -176, senta)] } }).tudo;
    }
    // a autoridade da esquerda vem trazendo Nabote; a da direita mostra o lugar
    const x0 = lerp(230, 560, E.out(anda)) + 50 * E.inOut(prog(t, tS - 0.4, tS));
    const mostra = EZ.over(prog(t, tS - 0.7, tS - 0.45));
    const an = anciaos(t, { x0, a0: { walk: anda > 0 && anda < 1 ? t * 9 + 1 : null, armR: sobe <= 0 ? { to: [170, -180], hand: 'open', front: true } : null }, f0: { look: [0.9, -0.2] },
      a1: { armL: { to: [lerp(-108, -230, mostra), lerp(-128, -270, mostra)], hand: 'open' } }, f1: { look: [-1, -0.2] } });
    const s = pracaFundo(t) + povo(t, { boca: (i, tt) => (Math.sin(tt * 9 + i * 1.7) > 0.4 ? 0.35 : 0) }) + estrado() + an.a1 + an.a0 + nab + estradoFrente();
    return out(V(s, 900, 470, lerp(1.08, 1.16, prog(t, T0, at(46)))), { vig: 0.9 });
  }
  // ---------------------------------------------------------------- 46. "Na frente dele, dois homens sem caráter": sentam, trocam um olhar e uma moeda
  function scVadios(t) {
    const T0 = at(46), tH = wt(46, 'homens'), tC = wt(46, 'caráter');
    const chega = (i) => E.out(prog(t, T0 + i * 0.15, T0 + 0.55 + i * 0.15)), senta = (i) => EZ.over(prog(t, T0 + 0.45 + i * 0.15, T0 + 0.7 + i * 0.15));
    const olhar = E.inOut(prog(t, tH - 0.1, tH + 0.15)), passa = prog(t, tC - 0.35, tC + 0.05), guarda = E.inOut(prog(t, tC + 0.15, tC + 0.5));
    const sorri = E.out(prog(t, tH, tH + 0.3));
    const nab = nabSentado(t, { face: { look: [kf(t, [[T0, 0], [T0 + 0.6, -0.5], [T0 + 1.2, 0.5], [tH, 0.2]]), 0.9], curve: -0.2, brow: [[-0.4, 0.5], [-0.4, 0.5]], blink: piscar(t, 0.8) } }).tudo;
    const an = anciaos(t, { f0: { look: [0.5, 0.9] }, f1: { look: [-0.5, 0.9] } });
    const estica = (a, b) => E.inOut(prog(t, a, b));
    const v0 = vadio(0, t, { dx: -420 * (1 - chega(0)), ergue: 0.2 * (1 - senta(0)), walk: chega(0) < 1 ? t * 9 : null,
      face: { look: [lerp(0.2, 1, olhar), lerp(-0.3, 0.1, olhar)], lid: 0.4, smirk: sorri, curve: 0.2 * sorri, brow: [[0.5, 0], [-0.2, 0.4 * sorri]], blink: piscar(t, 1.9) },
      armR: { to: [lerp(110, 210, estica(tC - 0.5, tC - 0.25)) - 110 * guarda, lerp(-128, -290, estica(tC - 0.5, tC - 0.25)) + 120 * guarda], hand: passa > 0.9 ? 'fist' : 'open', front: true }, armL: { to: [-110, -150] } });
    const v1 = vadio(1, t, { dx: 420 * (1 - chega(1)), ergue: 0.2 * (1 - senta(1)), walk: chega(1) < 1 ? t * 9 + 2 : null,
      face: { look: [lerp(-0.2, -1, olhar), lerp(-0.3, 0.1, olhar)], lid: 0.45, smirk: sorri, curve: 0.25 * sorri, brow: [[-0.2, 0.4 * sorri], [0.5, 0]], blink: piscar(t, 3.1) },
      armL: { to: [lerp(-110, -230, estica(tC - 0.6, tC - 0.35)) + 120 * guarda, lerp(-128, -300, estica(tC - 0.6, tC - 0.35)) + 150 * guarda], hand: passa < 0.1 ? 'fist' : 'open', front: true }, armR: { to: [110, -150] } });
    // a moeda passa da mão de um para a do outro, rente ao banco
    // a moeda passa da mão de um para a do outro, na altura do peito
    const pA = [VAD[1] - 230 * VS, 1050 - 318 * VS], pB = [VAD[0] + 210 * VS, 1050 - 308 * VS];
    const mx = lerp(pA[0], pB[0], E.inOut(passa)), my = lerp(pA[1], pB[1], passa) - Math.sin(passa * PI) * 60;
    const gl = Math.sin(prog(t, tC - 0.45, tC + 0.1) * PI);
    const coin = passa > 0 && passa < 1 ? moeda(mx, my, 1.7, gl) : passa <= 0 && t > tC - 0.55 ? moeda(pA[0], pA[1], 1.7, gl) : '';
    const s = pracaFundo(t) + povo(t, { boca: (i, tt) => (Math.sin(tt * 7 + i * 1.3) > 0.6 ? 0.3 : 0) }) + estrado() + an.a1 + an.a0 + nab + estradoFrente() + v0.tudo + v1.tudo + bancoFrente() + coin;
    return out(V(s, 960, 545, lerp(1.25, 1.3, prog(t, T0, wt(46, 'pra')))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 46. "pra testemunhar que ele tinha": levantam e apontam
  function scAcusam(t) {
    const T0 = wt(46, 'pra') - 0.15, tT = wt(46, 'testemunhar');
    const ergue = (i) => EZ.over(prog(t, T0 + 0.05 + i * 0.08, T0 + 0.3 + i * 0.08)), aponta = (i) => EZ.over(prog(t, tT - 0.1 + i * 0.08, tT + 0.12 + i * 0.08));
    const jab = Math.sin(t * 14) * 8;
    const recua = E.out(prog(t, tT, tT + 0.3));
    const nab = nabSentado(t, { hy: -8 * recua, tilt: lerp(0, 4, recua) + Math.sin(t * 30) * recua, face: { look: [kf(t, [[T0, 0], [tT, -0.6, EZ.snap], [tT + 0.5, -0.6], [tT + 0.6, 0.6, EZ.snap]]), 0.8], wide: 0.9 * recua, mouth: recua > 0.3 ? 'o' : null, open: 0.4, curve: -0.6, brow: [[-0.8, 1], [-0.8, 1]], sweat: recua > 0.5 },
      armL: { to: [lerp(-112, -180, recua), lerp(-146, -330, recua)], hand: 'open' }, armR: { to: [lerp(112, 180, recua), lerp(-146, -330, recua)], hand: 'open' } }).tudo;
    const an = anciaos(t, { f0: { look: [0.6, -0.2], wide: 0.4 * recua }, f1: { look: [-0.6, -0.2], wide: 0.4 * recua } });
    const cara = (i) => ({ look: [i ? -0.8 : 0.8, -0.8], brow: [[1.1, 0], [1.1, 0]], mouth: null, open: 0.55 * aponta(i) + 0.05 * Math.sin(t * 20 + i), curve: -0.5, mw: 32, blink: 0 });
    const vx = (i) => VAD[i] + (i ? 60 : -60) * ergue(i), vy = (i) => lerp(1050, 900, ergue(i));
    const alvo0 = apontaPara(vx(0), vy(0), VS, 1, 930, 440), alvo1 = apontaPara(vx(1), vy(1), VS, -1, 990, 440);
    const v0 = vadio(0, t, { dx: vx(0) - VAD[0], ergue: ergue(0), lean: -3, tilt: 5 * aponta(0), face: cara(0), armR: { to: [lerp(110, alvo0[0], aponta(0)) + jab * 0.5, lerp(-150, alvo0[1], aponta(0)) + jab], hand: aponta(0) > 0.3 ? 'point' : 'fist', front: true, l1: 104, l2: 100 }, armL: { to: [-130, -200], hand: 'fist' } });
    const v1 = vadio(1, t, { dx: vx(1) - VAD[1], ergue: ergue(1), lean: 3, tilt: -5 * aponta(1), face: cara(1), armL: { to: [lerp(-110, alvo1[0], aponta(1)) - jab * 0.5, lerp(-150, alvo1[1], aponta(1)) - jab], hand: aponta(1) > 0.3 ? 'point' : 'fist', front: true, l1: 104, l2: 100 }, armR: { to: [130, -200], hand: 'fist' } });
    const s = pracaFundo(t) + povo(t, { boca: (i, tt) => (tt > tT ? 0.5 + 0.3 * Math.sin(tt * 11 + i) : 0), lev: (i, tt) => (tt > tT + 0.1 && i % 2 ? 0.35 + 0.2 * Math.sin(tt * 6 + i) : 0) }) + estrado() + an.a1 + an.a0 + nab + estradoFrente() + v0.tudo + v1.tudo + bancoFrente();
    const [tx, ty] = tremor(t, tT - 0.05, 8, 0.3);
    return out(V(s, 960, 500, lerp(1.18, 1.25, prog(t, T0, wt(46, 'amaldiçoado'))), tx, ty), { vig: 1 });
  }
  // ---------------------------------------------------------------- 46 e 48. Nabote de perto, acusado (dedos apontando de todos os lados)
  function scNabPerto(t, modo) {
    const nega = modo === 'nega';
    const T0 = nega ? wt(46, 'amaldiçoado') - 0.15 : wt(48, 'um') - 0.1, T1 = nega ? at(47) : at(49), u = prog(t, T0, T1);
    const sacode = nega ? Math.sin((t - T0) * 15) * (t > T0 + 0.35 && t < T1 - 0.3 ? 1 : 0) : Math.sin((t - T0) * 6) * (t > T0 + 0.5 && t < T0 + 1.6 ? 0.6 : 0);
    const nab = nabSentado(t, { hx: sacode * 12, tilt: sacode * 6 + (nega ? 0 : 4), hy: nega ? 0 : 8,
      face: nega ? { look: [sacode * 0.4, 0.3], wide: 0.85, curve: -0.7, mw: 22, brow: [[-0.8, 1], [-0.8, 1]], sweat: true, blink: 0 } : { look: [-0.2, 0.9], lid: 0.45, curve: -0.6, mw: 20, brow: [[-0.7, 0.6], [-0.7, 0.6]], blink: piscar(t, 0.3) },
      armR: { to: [-6, -250], hand: 'open', front: true }, armL: nega ? { to: [-190, -320 + Math.sin(t * 15) * 6], hand: 'open' } : { to: [-112, -146] } }).tudo;
    let s = borra(pracaFundo(t) + povo(t, { boca: (i, tt) => 0.4 + 0.3 * Math.sin(tt * 10 + i), lev: (i) => (i % 2 ? 0.3 : 0) }), 7, [420, 0, 1080, 660]) + estrado() + nab + estradoFrente();
    // os braços que apontam, entrando pelas bordas: [ombro x, ombro y, personagem, lado, atraso, alvo x, alvo y]
    const dedos = nega ? [[560, 700, VADIO(0), 1, 0, 820, 420], [1360, 700, VADIO(1), -1, 0.1, 1100, 420]]
      : [[560, 700, POVO(1), 1, 0, 830, 440], [1360, 700, POVO(2), -1, 0.15, 1090, 440], [430, 300, POVO(3), 1, 0.3, 800, 260], [1490, 330, POVO(0), -1, 0.45, 1120, 290]];
    dedos.forEach(([x, y, c, sd, d, ax, ay]) => {
      const e = EZ.over(prog(t, T0 + d, T0 + d + 0.25)), j = Math.sin(t * 13 + x) * 6, k = 1.05;
      const ox = x - sd * 260 * (1 - e), oy = y + 160 * (1 - e);
      s += G(ox, oy, k, arm([0, 0], [(ax - ox) / k + j, (ay - oy) / k], c, { hand: 'point', l1: 124, l2: 120 }));
    });
    return out(V(s, 960, 330, lerp(2.0, nega ? 2.12 : 2.1, u)), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 47. "E a última linha:": o dedo dela corre a última linha
  function scLinha(t) {
    const T0 = at(47), T1 = wt(47, 'apedrejemno') - 0.15, tL = wt(47, 'levemno');
    const desce = E.inOut(prog(t, T0, tL - 0.1));
    const corre = E.inOut(prog(t, tL - 0.05, T1 - 0.1)), entra = E.out(prog(t, tL - 0.45, tL - 0.05));
    let s = cartaMesa(t);
    // a linha lida fica mais escura, por onde o dedo passa
    const lx = lerp(CARTA.x0, 870, corre);
    if (corre > 0) s += `<path d="M ${CARTA.x0} ${CARTA.ultima} L ${f1(lx)} ${CARTA.ultima}" stroke="#3A2A1A" stroke-width="12" stroke-linecap="round" opacity="0.55"/>`;
    const ang = -42, SM = 0.8, tip = roda(0, 0, ang, 152 * SM, -18 * SM);
    s += maoPerto(lx - tip[0] - 320 * (1 - entra), CARTA.ultima + 10 - tip[1] + 320 * (1 - entra), SM, ang, JEZ, 'aponta');
    return out(V(s, kf(t, [[T0, 960], [tL, 840, E.inOut], [T1, 850]]), lerp(520, CARTA.ultima + 10, desce), lerp(1.5, 2.3, desce) + 0.06 * corre), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 47. "e apedrejem-no até a morte.": a cera do selo; batida grave
  function scCera(t) {
    const T0 = wt(47, 'apedrejemno') - 0.15, tM = wt(47, 'morte');
    const bate = t > tM, cai = E.out(prog(t, tM, tM + 0.35));
    let s = cartaMesa(t, { luz: 1 - 0.55 * cai + 0.1 * Math.sin(t * 23) * (1 - cai) });
    s += `<circle cx="${CARTA.x}" cy="${CARTA.cera}" r="${f1(160 + 60 * cai)}" fill="#C02A2A" opacity="${r3(0.18 + 0.25 * Math.sin(prog(t, tM, tM + 0.8) * PI))}" filter="url(#jzBlur16)"/>`;
    const [tx, ty] = tremor(t, tM, 22, 0.55);
    const z = kf(t, [[T0, 3.0], [tM, 3.35, EZ.lin], [tM + 0.12, 3.7, E.out], [at(48), 3.78, EZ.lin]]);
    return out(V(s, CARTA.x, CARTA.cera - 6, z, tx, ty) + veu(0.25 * cai, '#1A0608'), { vig: 1.4 + 0.4 * cai });
  }
  // ---------------------------------------------------------------- 48. Jezabel, metade na luz e metade na sombra; atrás, as tochas da primeira cena
  function tochasMemoria(t, t0) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#22182A"/>` + [[-300, 300, 280], [40, 220, 240], [330, 330, 260], [640, 260, 300], [1000, 300, 240], [1290, 210, 260], [1600, 290, 260], [1900, 240, 300]].map(([x, top, w]) => rect(x, top, w, 900 - top, '#3A2C3C', stk(5)) + rect(x + 40, top + 60, 34, 46, '#FFC870', 'rx="6"')).join('');
    s += rect(-500, 900, 2920, 600, '#2E2430');
    const corre = (t - t0) * 210;   // os dois profetas fogem na frente; os soldados vêm atrás, entrando pela esquerda
    let fogo = '';
    [[0, PROFETA(0), 1], [130, PROFETA(1), 1], [520, SOLDADO(0), 0], [680, SOLDADO(1), 0], [860, SOLDADO(2), 0]].forEach(([d, c, prof]) => {
      const x = 560 + corre - d, toc = (xx, yy) => `<line x1="${f1(xx)}" y1="${f1(yy + 60)}" x2="${f1(xx)}" y2="${f1(yy - 100)}" ${stk(16)}/><line x1="${f1(xx)}" y1="${f1(yy + 60)}" x2="${f1(xx)}" y2="${f1(yy - 100)}" stroke="#8A5A33" stroke-width="8"/><path d="M ${f1(xx)} ${f1(yy - 96)} C ${f1(xx - 30)} ${f1(yy - 140)} ${f1(xx - 4)} ${f1(yy - 176)} ${f1(xx)} ${f1(yy - 210)} C ${f1(xx + 26)} ${f1(yy - 170)} ${f1(xx + 30)} ${f1(yy - 136)} ${f1(xx)} ${f1(yy - 96)} Z" fill="#FFB43C" ${stk(5)}/>`;
      // o fogo das tochas fica fora do sépia (é a única cor da memória)
      if (!prof) { const fx = x + 148, fy = 470 + Math.sin(t * 14 + d) * 4, fl = 1 + Math.sin(t * 17 + d) * 0.1; fogo += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1(150 * fl)}" fill="url(#jzGlow)" opacity="0.75"/><path d="M ${f1(fx)} ${f1(fy + 46)} C ${f1(fx - 30)} ${f1(fy + 6)} ${f1(fx - 6)} ${f1(fy - 30 * fl)} ${f1(fx + 2)} ${f1(fy - 62 * fl)} C ${f1(fx + 26)} ${f1(fy - 22)} ${f1(fx + 30)} ${f1(fy + 12)} ${f1(fx)} ${f1(fy + 46)} Z" fill="#FF9A2E" opacity="0.85"/><path d="M ${f1(fx)} ${f1(fy + 34)} C ${f1(fx - 12)} ${f1(fy + 14)} ${f1(fx)} ${f1(fy - 6)} ${f1(fx + 2)} ${f1(fy - 24)} C ${f1(fx + 12)} ${f1(fy - 4)} ${f1(fx + 12)} ${f1(fy + 16)} ${f1(fx)} ${f1(fy + 34)} Z" fill="#FFF0B3" opacity="0.9"/>`; }
      s += fig({ x, y: 900, s: 0.8, c, t, walk: t * 14 + d, lean: 6, face: { look: prof ? [-0.8, 0] : [1, 0], wide: prof ? 0.8 : 0, brow: prof ? [[-0.6, 0.8], [-0.6, 0.8]] : [[1, 0], [1, 0]] }, armR: prof ? null : { to: [150, -360], hand: 'fist', prop: toc, front: true } }).tudo;
    });
    return { s, fogo };
  }
  function scMetade(t) {
    const T0 = at(48), T1 = wt(48, 'um') - 0.1, tM = wt(48, 'mandou');
    const vira = E.inOut(prog(t, tM - 0.1, tM + 0.35));
    const id = 'b4m' + (UID++);
    const mem = tochasMemoria(t, T0);
    let s = `<g filter="url(#jzSepia)" opacity="0.9">${borra(mem.s, 3, [0, -80, 2000, 1200])}</g>${borra(mem.fogo, 3, [0, -80, 2000, 1200])}`;
    s += `<rect ${BIG} fill="#1A0E14" opacity="0.12"/>`;
    const jz = fig({ x: 1110, y: 1360, s: 2.0, c: JEZ, crown: true, t, noShadow: true, bob: resp(t, 0, 2), tilt: lerp(-4, 2, vira), hx: 0,
      face: { look: [lerp(0.8, 0, vira), lerp(0.1, 0.05, vira)], lid: lerp(0.45, 0.3, vira), smirk: 0.2 * vira, curve: lerp(-0.15, 0.05, vira), mw: 24, brow: [[0.45, 0], [0.45, 0.1 * vira]], blink: vira > 0.05 && vira < 0.95 ? 0 : piscar(t, 1.6), glint: 0.3 + 0.3 * Math.sin(t * 2) } });
    s += `<circle cx="500" cy="420" r="700" fill="url(#jzGlow)" opacity="0.25"/>` + jz.tudo;
    // a luz quente vem da esquerda; a metade direita do rosto fica na sombra
    s += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="1080" y1="0" x2="1190" y2="0"><stop offset="0" stop-color="#0A0610" stop-opacity="0"/><stop offset="1" stop-color="#0A0610" stop-opacity="0.72"/></linearGradient><rect ${BIG} fill="url(#${id})"/>`;
    return out(V(s, 1000, 500, lerp(1.0, 1.08, prog(t, T0, T1))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 49. "E as autoridades da cidade": leem a carta e assentem
  function scLeem(t) {
    const T0 = at(49), T1 = wt(49, 'fizeram') - 0.1, tC = wt(49, 'cidade');
    const abre = E.out(prog(t, T0, T0 + 0.35)), troca = E.inOut(prog(t, tC - 0.15, tC + 0.1));
    const assente = t > tC + 0.05 ? Math.sin(prog(t, tC + 0.05, T1 + 0.1) * PI * 2) * 10 : 0;
    let s = borra(pracaFundo(t) + povo(t), 7, [200, 100, 1520, 900]);
    const meio = fig({ x: 960, y: 900, s: 0.98, c: ANCIAO(2), t, bob: resp(t), hy: 10 + assente, tilt: 3,
      face: { look: [lerp(0, 0.6, troca), lerp(0.9, 0, troca)], lid: 0.3 * (1 - troca), brow: [[0.2, 0.3 * troca], [0.2, 0.3 * troca]], blink: piscar(t, 0.4) },
      armL: { to: [-128, -214], hand: 'fist' }, armR: { to: [128, -214], hand: 'fist' } });
    const lado = (i, x, sd) => fig({ x, y: 910, s: 0.95, c: ANCIAO(i), t, bob: resp(t, i), lean: sd * 7 * (1 - troca), hy: 6 + assente * 0.8, tilt: sd * 8 * (1 - troca),
      face: { look: [lerp(sd * 0.8, sd * 0.3, troca), lerp(0.7, 0.05, troca)], brow: [[0.3, 0], [0.3, 0]], blink: piscar(t, i + 0.7) } }).tudo;
    s += lado(0, 660, 1) + lado(1, 1260, -1) + meio.tras + meio.bracoL + meio.bracoR + meio.corpo + meio.ombros + meio.cabeca;
    const by = 900 + resp(t) - 214 * 0.98, punho = (x) => `<circle cx="${f1(x)}" cy="${f1(by)}" r="23" fill="${ANCIAO(2).skin}" ${stk(5.5)}/><path d="M ${f1(x - 10)} ${f1(by - 8)} l 0 16 M ${f1(x)} ${f1(by - 10)} l 0 18 M ${f1(x + 10)} ${f1(by - 8)} l 0 16" stroke="${OL}" stroke-width="3.5" opacity="0.5"/>`;
    s += pergaminho(960, 900 - 214, 0.62, { aberto: lerp(0.3, 1, abre), selo: true }) + punho(960 - 128 * 0.98) + punho(960 + 128 * 0.98);
    return out(V(s, 960, 540, lerp(1.32, 1.38, prog(t, T0, T1))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 49. "fizeram exatamente o que estava escrito": levam Nabote para fora do portão
  function scPortao(t) {
    const T0 = wt(49, 'fizeram') - 0.1, T1 = fim(49) + 0.15, u = prog(t, T0, T1);
    const PX = 520, PW = 400, PT = 330, CH = 790;
    const arcoP = `M ${PX - PW / 2} ${CH} L ${PX - PW / 2} ${PT + PW / 2} A ${PW / 2} ${PW / 2} 0 0 1 ${PX + PW / 2} ${PT + PW / 2} L ${PX + PW / 2} ${CH} Z`;
    const id = 'b4p' + (UID++);
    // lá fora, pelo vão do portão: o fim da tarde e um morro de pedra
    const fora = ceu('sangue', t, { solX: 560, solY: 600 }) + hills(700, 50, 0.006, 51, '#7A3B33', 0, -500, 2420) + hills(760, 30, 0.009, 53, '#5F2E29', 0, -500, 2420);
    let s = muro(-500, 120, 2420, CH, MURO, 57, 82) + `<path d="M -500 120 L 2420 120" ${stk(7)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => rect(-480 + i * 190, 64, 100, 60, MURO.base, stk(6))).join('');
    s = ceu('tarde', t) + s;
    s += `<path d="M ${PX - PW / 2 - 50} ${CH} L ${PX - PW / 2 - 50} ${PT + PW / 2} A ${PW / 2 + 50} ${PW / 2 + 50} 0 0 1 ${PX + PW / 2 + 50} ${PT + PW / 2} L ${PX + PW / 2 + 50} ${CH} Z" fill="${shade(MURO.base, 0.86)}" ${stk(8)}/>`;
    s += `<clipPath id="${id}"><path d="${arcoP}"/></clipPath><g clip-path="url(#${id})">${fora}</g><path d="${arcoP}" fill="none" ${stk(8)}/>`;
    s += rect(-500, CH, 2920, 700, '#D9C4A2') + `<line x1="-500" y1="${CH}" x2="2420" y2="${CH}" ${stk(7)}/>` + [840, 920, 1040, 1220].map((y) => `<line x1="-500" y1="${y}" x2="2420" y2="${y}" stroke="#B9A27E" stroke-width="4" opacity="0.7"/>`).join('');
    // o povo que vem atrás, e as autoridades olhando
    const xn = lerp(1380, 700, E.inOut(u)), passo = t * 8;
    s += multidao(t, { x0: xn + 260, x1: xn + 1100, y0: 820, y1: 880, fileiras: 2, n: 6, s0: 0.7, s1: 0.82, c: POVO, olhar: -1, pula: 8, seed: 61, bracos: levP((i, tt) => (i % 3 === 0 ? 0.45 + 0.25 * Math.sin(tt * 5 + i) : 0)) });
    s += fig({ x: 1760, y: 850, s: 0.85, c: ANCIAO(0), t, face: { look: [-1, 0.1], brow: [[0.4, 0], [0.4, 0]], blink: piscar(t, 2) } }).tudo + fig({ x: 1900, y: 860, s: 0.85, c: ANCIAO(1), t, face: { look: [-1, 0.1], blink: piscar(t, 1) } }).tudo;
    // Nabote, levado pelos braços, olha para trás; os dois homens ficam um pouco atrás dele
    const NY = 875, HY = 860, HS = 0.86, NSc = 0.9;
    const braco = (sd) => [xn + sd * 120 * NSc, NY - 250 * NSc];   // o braço de Nabote, onde eles seguram
    const h0 = fig({ x: xn - 175, y: HY, s: HS, c: POVO(2), t, walk: passo + 1, face: { look: [-1, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, 0.5) }, armR: { to: [(braco(-1)[0] - (xn - 175)) / HS, (braco(-1)[1] - HY) / HS], hand: 'fist', front: true } });
    const h1 = fig({ x: xn + 175, y: HY, s: HS, c: POVO(4), t, walk: passo + 2.5, face: { look: [-1, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, 1.5) }, armL: { to: [(braco(1)[0] - (xn + 175)) / HS, (braco(1)[1] - HY) / HS], hand: 'fist', front: true } });
    const nab = fig({ x: xn, y: NY, s: NSc, c: NABOTE, t, walk: passo, lean: -4, face: { look: [0.95, -0.1], wide: 0.7, curve: -0.6, brow: [[-0.8, 0.9], [-0.8, 0.9]], sweat: true, blink: 0 }, armL: { to: [-130, -170] }, armR: { to: [130, -170] } });
    const sem = (L, k) => L.sombra + L.tras + L.pes + L.corpo + (k === 'R' ? L.bracoL : L.bracoR) + L.ombros + L.cabeca;
    s += sem(h0, 'R') + sem(h1, 'L') + nab.tudo + h0.bracoR + h1.bracoL;
    return out(V(s, lerp(1150, 860, E.inOut(u)), 560, lerp(1.06, 1.12, u)), { vig: 1 });
  }
  // ---------------------------------------------------------------- 49 (pausa). Fora da cidade: silhuetas erguem os braços contra o céu; corta antes
  function scPedras(t) {
    const T0 = fim(49) + 0.15, T1 = at(50);
    let s = ceu('sangue', t, { solX: 1200, solY: 640 }) + hills(760, 60, 0.004, 71, '#5F2E29', 0, -500, 2420);
    s += rect(-500, 380, 880, 460, '#2A1820') + [0, 1, 2, 3, 4].map((i) => rect(-480 + i * 170, 330, 96, 56, '#2A1820')).join('');
    const P = [[560, 1.05, 0.05], [720, 1.2, 0], [880, 1.1, 0.12], [1040, 1.28, 0.03], [1200, 1.12, 0.09], [1360, 1.22, 0.15], [1520, 1.06, 0.06]];
    P.forEach(([x, sc, d], i) => {
      const sobe = E.inOut(prog(t, T0 + 0.1 + d, T0 + 0.6 + d)), b = 1 - sobe, a = ((20 + b * 130) * PI) / 180;
      s += figP(x, 930, sc, POVO(i), t, { bracos: b, sil: '#1E1014' });
      [-1, 1].forEach((sd) => { if (sobe > 0.5 && (sd > 0 || i % 2)) { const ex = x + sc * (sd * 54 + sd * Math.sin(a) * 70), ey = 930 + sc * (-178 - Math.cos(a) * 70); s += `<ellipse cx="${f1(ex)}" cy="${f1(ey - 16 * sc)}" rx="${f1(17 * sc)}" ry="${f1(14 * sc)}" fill="#1E1014"/>`; } });
    });
    s += `<path d="M -500 1480 L -500 860 Q 300 800 960 830 Q 1600 860 2420 810 L 2420 1480 Z" fill="#1E1014"/>`;
    return out(V(s, 1000, 520, lerp(1.0, 1.05, prog(t, T0, T1))), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- a vinha (cópia da vinhaW do comum.js com as fileiras da frente separadas)
  // o: hora, seca, vento (multiplica o balanço), tempestade (0 a 1), cachos [[x, y], ...] (cachos extras na fileira 790)
  // Devolve { fundo, frente }: quem anda no caminho (y ~880) fica entre os dois.
  function ceuEscuro(t, k) {
    let s = `<rect x="-600" y="-500" width="3120" height="1100" fill="#2E3246" opacity="${r3(0.6 * k)}"/>`;
    [[-300, 40, 2.2], [300, 130, 2.6], [900, 30, 2.8], [1500, 120, 2.4], [2100, 40, 2.6]].forEach(([x, y, sc], i) => { s += OP(Math.min(1, k * 1.4), cloud((((x + t * (16 + i * 5)) % 2900) + 2900) % 2900 - 500, y, sc, '#555A6E', '#40445A')); });
    return s;
  }
  function vinha4(t, o = {}) {
    const hora = o.hora || 'dia', seca = o.seca || 0, vt = o.vento ?? 1;
    const folha = seca > 0.5 ? '#9A8A5A' : '#6E8A4A', folhaDk = shade(folha, 0.82), uva = '#6B4A7A';
    const terra = hora === 'sangue' ? '#9A5A44' : '#D9BE90', terraDk = shade(terra, 0.86);
    let s = ceu(hora, t, o);
    if (o.tempestade) s += ceuEscuro(t, o.tempestade);
    s += hills(470, 60, 0.0026, 11, hora === 'sangue' ? '#7A3B33' : '#C8B48C', 0, -500, 2420);
    s += hills(530, 40, 0.004, 13, hora === 'sangue' ? '#6A3430' : '#B9A27A', t * 2, -500, 2420);
    s += rect(-500, 560, 2920, 920, terra) + `<path d="M -500 560 L 2420 560" stroke="${terraDk}" stroke-width="5"/>`;
    const pal = MURO;
    s += rect(-500, 60, 820, 140, '#D7C2A4', stk(6)) + `<path d="M -500 60 L 320 60 L 280 0 L -460 0 Z" fill="#B8865A" ${stk(6)}/>`;
    s += muro(-500, 200, 560, 860, pal, 41, 74) + `<path d="M -500 200 L 560 200 L 560 860 L -500 860" fill="none" ${stk(7)}/>`;
    for (let i = 0; i < 7; i++) s += rect(-480 + i * 150, 150, 90, 56, pal.base, stk(6));
    s += muro(380, -60, 560, 860, pal, 43, 70) + `<rect x="380" y="-60" width="180" height="920" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(372 + i * 66, -104, 44, 50, pal.base, stk(5))).join('');
    s += `<path d="M 440 120 L 440 60 A 30 30 0 0 1 500 60 L 500 120 Z" fill="${o.janela ? '#FFC870' : '#3A2228'}" ${stk(5)}/>`;
    s += bandeira(470, -190, 56, t, '#8E2F45');
    s += `<rect x="560" y="200" width="20" height="660" fill="#000" opacity="0.12"/>`;
    s += `<path d="M 580 860 L 600 620 L 2420 620 L 2420 650 L 640 650 L 620 880 Z" fill="#CDB38E" ${stk(5)}/>`;
    s += G(1700, 600, 0.7, `<path d="M -70 0 L -70 -110 L 70 -110 L 70 0 Z" fill="#D9C4A2" ${stk(6)}/><path d="M -90 -106 L 0 -170 L 90 -106 Z" fill="#A8784E" ${stk(6)}/><rect x="-18" y="-60" width="36" height="60" fill="#5A4636" ${stk(5)}/>`);
    let fr = '';
    const fil = [[640, 0.42], [700, 0.58], [790, 0.8], [960, 1.12], [1130, 1.5]];
    fil.forEach(([y, k], fi) => {
      let r_ = '';
      if (y === 960) s += `<path d="M -500 910 Q 960 860 2420 900" fill="none" stroke="${terraDk}" stroke-width="70" opacity="0.35"/>` + (o.chao || '');
      const passo = 150 * k, x0 = fi % 2 ? -480 : -400;
      r_ += `<path d="M ${x0} ${f1(y - 96 * k)} L 2420 ${f1(y - 96 * k)}" stroke="#5A4630" stroke-width="${f1(3 * k)}" opacity="0.7"/>`;
      for (let x = x0, j = 0; x < 2460; x += passo, j++) {
        if (x < 600 && y < 900) continue;
        const r = rng(fi * 100 + j), bal = Math.sin(t * 1.4 * (vt > 1.5 ? 2.2 : 1) + j * 0.7 + fi) * 2 * k * vt;
        r_ += `<line x1="${f1(x)}" y1="${y}" x2="${f1(x + bal * 0.4)}" y2="${f1(y - 104 * k)}" stroke="#5A4630" stroke-width="${f1(9 * k)}" stroke-linecap="round"/>`;
        const nf = seca > 0.7 ? 1 : 3;
        for (let q = 0; q < nf; q++) { const fx = x + (q - 1) * 34 * k + bal, fy = y - (96 + (q % 2) * 18) * k; r_ += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1((30 - seca * 10) * k)}" fill="${q % 2 ? folha : folhaDk}" ${stk(3.5 * k)}/>`; }
        if (seca < 0.4 && r() < 0.8) { const ux = x + (r() - 0.5) * 50 * k + bal, uy = y - 66 * k; r_ += [[0, 0], [-9, -10], [9, -10], [-5, -20], [5, -20], [0, 10]].map(([a, b]) => `<circle cx="${f1(ux + a * k)}" cy="${f1(uy - b * k)}" r="${f1(8.5 * k)}" fill="${uva}"/>`).join(''); }
      }
      if (fi < 3) s += r_; else fr += r_;
    });
    if (o.cachos) o.cachos.forEach(([x, y]) => { s += cacho(x, y, 0.8); });
    return { fundo: s, frente: fr };
  }
  // escurece a cena inteira (a tempestade chegando com as sentenças)
  const sombraTempo = (k) => veu(0.32 * k, '#141A2E');

  // ---------------------------------------------------------------- 50. "Nabote não tinha feito nada.": a vinha vazia, ao entardecer
  function scVinhaVazia(t) {
    const T0 = at(50), T1 = wt(50, 'só') - 0.15;
    const v = vinha4(t, { hora: 'tarde', solX: 1700, solY: 420, vento: 2.2 });
    const s = v.fundo + v.frente + folhasVoando(t, T0, 2.4, 2200, 200, 300, 800, 7, 81);
    return out(V(s, lerp(980, 1080, prog(t, T0, T1)), 500, lerp(1.0, 1.05, prog(t, T0, T1))), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 50. "Só tinha dito não.": no chão, a faca de podar e o pano dele
  function scFaca(t) {
    const T0 = wt(50, 'só') - 0.15, T1 = at(51);
    const bal = (k) => Math.sin(t * 2.6 + k) * 6;
    let s = ceu('tarde', t, { solX: 1500, solY: 200 });
    s += borra([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const x = -300 + i * 330; return `<line x1="${x}" y1="560" x2="${x}" y2="320" stroke="#5A4630" stroke-width="24"/>` + [[-60, 300], [10, 260], [70, 310]].map(([a, b]) => `<circle cx="${x + a + bal(i)}" cy="${b}" r="70" fill="${(i + a) % 2 ? '#6E8A4A' : '#5A7A3E'}"/>`).join(''); }).join(''), 7, [-100, 0, 2100, 640]);
    s += rect(-500, 520, 2920, 1000, '#D9BE90') + `<path d="M -500 520 L 2420 520" stroke="#B9A27A" stroke-width="5"/>`;
    const r = rng(91);
    for (let i = 0; i < 40; i++) { const x = -400 + r() * 2720, y = 560 + r() * 700, k = 0.6 + (y - 520) / 600; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(16 * k)}" ry="${f1(7 * k)}" fill="#C4A878" ${stk(2.5 * k)}/>`; }
    // os troncos das videiras em primeiro plano, dos lados
    [[150, 1.6], [1780, 1.8]].forEach(([x, k], i) => { s += `<path d="M ${x} 1480 C ${x - 20 * k} 1100 ${x + 30 * k} 900 ${x} 620" fill="none" ${stk(48 * k)}/><path d="M ${x} 1480 C ${x - 20 * k} 1100 ${x + 30 * k} 900 ${x} 620" fill="none" stroke="#6B4E36" stroke-width="${f1(36 * k)}"/>` + [[-90, 560], [10, 500], [100, 580], [-20, 640]].map(([a, b]) => `<circle cx="${f1(x + a * k + bal(i + 3))}" cy="${f1(b)}" r="${f1(80 * k)}" fill="${(a + b) % 3 ? '#6E8A4A' : '#5A7A3E'}" ${stk(5)}/>`).join(''); });
    // o cesto com o pano dobrado por cima, e a faca de podar largada
    s += `<ellipse cx="1180" cy="800" rx="170" ry="30" fill="#000" opacity="0.15"/><path d="M 1040 800 L 1060 690 L 1300 690 L 1320 800 Z" fill="#B8925A" ${stk(6)}/>` + [710, 740, 770].map((y) => `<path d="M 1052 ${y} L 1308 ${y}" stroke="#8A6A3A" stroke-width="5"/>`).join('');
    s += `<path d="M 1030 700 Q 1100 640 1190 676 Q 1280 650 1330 700 Q 1300 740 1250 726 Q 1180 760 1110 730 Q 1060 740 1030 700 Z" fill="${NABOTE.cloth}" ${stk(6)}/><path d="M 1060 700 Q 1180 690 1300 702" stroke="${NABOTE.band}" stroke-width="9" fill="none"/>`;
    s += `<ellipse cx="790" cy="800" rx="150" ry="18" fill="#000" opacity="0.15"/>` + facaPoda(780, 780, 1.6, -8);
    s += folhasVoando(t, T0 + 0.2, 1.6, 1900, 400, 200, 500, 3, 93);
    s += `<circle cx="1500" cy="200" r="900" fill="url(#jzGlow)" opacity="0.18"/>`;
    return out(V(s, lerp(940, 900, prog(t, T0, T1)), 620, lerp(1.0, 1.1, E.inOut(prog(t, T0, T1)))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 51. "Quando Jezabel soube": o mensageiro cochicha
  function scSoube(t) {
    const T0 = at(51), T1 = wt(51, 'disse') - 0.15, tS = wt(51, 'soube');
    const chega = E.out(prog(t, T0, T0 + 0.45)), sorri = E.out(prog(t, tS, tS + 0.35));
    const ms = fig({ x: lerp(1320, 1050, chega), y: 920, s: 0.9, c: MENSAGEIRO, t, walk: chega < 1 ? t * 10 : null, lean: -12 * chega, hy: 18 * chega, tilt: -8 * chega,
      face: { look: [-1, 0.1], lid: 0.3, curve: 0, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 0.7) },
      armL: chega > 0.6 ? { to: [-96, -326], hand: 'open', front: true } : null });
    const jz = fig({ x: 760, y: 900, s: 0.98, c: JEZ, crown: true, t, bob: resp(t), tilt: lerp(0, 6, chega), hx: 4 * sorri,
      face: { look: [lerp(0.2, 0.9, chega) - 0.5 * sorri, lerp(0, 0.2, sorri)], lid: lerp(0.2, 0.55, sorri), smirk: sorri, curve: 0.45 * sorri, brow: [[0.15 + 0.15 * sorri, 0.2], [-0.2 - 0.3 * sorri, 0.4 + 0.5 * sorri]], blink: piscar(t, 1.2) },
      armL: { to: QUAD.L }, armR: { to: QUAD.R } });
    const s = salaoW(t) + jz.tudo + ms.tudo;
    return out(V(s, 860, 500, lerp(1.5, 1.56, prog(t, T0, T1))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 51. "Levante-se e tome posse da vinha.": ele se vira, senta e pula da cama
  function scPula(t) {
    const T0 = wt(51, 'disse') - 0.15, tL = wt(51, 'levantese');
    const boca = bocaQ(t, 51, 'levantese');
    const vira = prog(t, tL + 0.02, tL + 0.28), sen = EZ.over(prog(t, tL + 0.3, tL + 0.52)), salto = prog(t, tL + 0.58, tL + 1.05), pousou = t > tL + 1.05;
    const fora = E.out(prog(t, tL + 0.3, tL + 0.7));
    const q = quarto4(t, { cob: { dx: 420 * fora, dy: -160 * Math.sin(fora * PI) + 200 * fora, rot: 25 * fora, sx: 1, sy: 1 - 0.4 * fora } });
    const pula = pousou ? Math.abs(Math.sin((t - tL - 1.05) * 7)) : 0;
    const feliz = { eyes: 'feliz', curve: 1, open: 0.55, mw: 30, brow: [[-0.3, 0.9], [-0.3, 0.9]], crownRot: 6 };
    let ac = '', cima = '';
    if (salto <= 0) {
      const A = acabeCama(t, { vira, senta: sen, face: { look: [lerp(0.4, -0.9, sen), lerp(-0.9, -0.2, sen)], wide: 0.6, curve: 0.8, brow: [[-0.5, 1], [-0.5, 1]] },
        armL: { to: [lerp(40, -200, sen), lerp(-236, -330, sen)], hand: 'open', front: true }, armR: { to: [lerp(-36, 200, sen), lerp(-226, -330, sen)], hand: 'open', front: true } });
      ac = A.corpo; cima = A.cima;
    } else {
      // do meio da cama até o chão na frente dela, num arco
      const u = E.inOut(salto), sc = lerp(AS, 0.92, u), wx = lerp(AWX, 1160, u), wy = lerp(AWY, 905 - 190 * 0.92, u) - Math.sin(u * PI) * 150;
      ac = figGira({ s: sc, c: ACABE, t, face: feliz, squash: -0.06 * Math.sin(u * PI), armL: { to: [-200, -400], hand: 'open' }, armR: { to: [200, -400], hand: 'open' } }, -8 * Math.sin(u * PI), wx, wy).tudo;
    }
    const acPe = pousou ? fig({ x: 1160, y: 905, s: 0.92, c: ACABE, t, bob: -pula * 26, squash: 0.08 * Math.max(0, 1 - pula * 3), face: { ...feliz, crownDy: pula * 10 }, armL: { to: [-210, -420 + pula * 30], hand: 'open' }, armR: { to: [210, -420 + pula * 30], hand: 'open' } }).tudo : '';
    const jz = fig({ x: JQ.x, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), hy: boca * 4, tilt: lerp(3, -4, sen),
      face: { look: pousou ? [0.9, 0.05] : [0.85, 0.45], lid: 0.45, smirk: 1, curve: 0.35, open: boca, mw: 26, brow: [[0.2, 0.3], [-0.5, 0.95]], blink: piscar(t, 2.7) },
      armL: { to: QUAD.L }, armR: { to: QUAD.R } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + (pousou ? '' : ac) + (fora > 0 ? q.pe + q.cob : q.cob + q.pe) + cima + acPe + jz.tudo;
    return out(V(s, 900, 520, lerp(1.14, 1.2, prog(t, T0, at(52)))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 52. "Ela não jogou uma pedra. Bastou o selo.": as mãos limpas e o anel
  function scMaos(t) {
    const T0 = at(52), tB = wt(52, 'bastou'), tS = wt(52, 'selo');
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#3A1822"/>`;
    const r = rng(101);
    for (let i = 0; i < 14; i++) { const x = -200 + r() * 2300, y = -100 + r() * 1200, rr = 60 + r() * 120; s += `<circle cx="${f1(x)}" cy="${f1(y + Math.sin(t * 0.6 + i) * 10)}" r="${f1(rr)}" fill="#FFB24A" opacity="${r3(0.08 + r() * 0.1)}" filter="url(#jzBlur7)"/>`; }
    s += `<circle cx="960" cy="420" r="700" fill="url(#jzGlow)" opacity="0.22"/>`;
    // a mão esquerda se abre, vazia (palma para cima); depois a direita sobe com o anel entre os dedos
    const abre = E.out(prog(t, T0 + 0.1, T0 + 0.5)), sobe = E.out(prog(t, tB - 0.35, tB + 0.05)), afasta = E.inOut(prog(t, tB - 0.35, tB + 0.05));
    s += maoPerto(lerp(500, 600, abre) - 160 * afasta, lerp(900, 640, abre) + 60 * afasta, 2.1, lerp(-40, -70, abre), JEZ, 'aberta');
    // o anel fica preso pela base, entre o polegar e o indicador, e gira de leve nos dedos
    const gira = Math.sin(t * 3.1) * 18, SJ = 2.2, angJ = lerp(-150, -160, sobe), SR = 2.5;
    const pin = roda(0, 0, angJ, 133 * SJ, -8 * SJ), ring = [lerp(1500, 1120, sobe), lerp(1250, 500, sobe)];
    if (sobe > 0) {
      s += maoPerto(ring[0] - pin[0], ring[1] - pin[1], SJ, angJ, JEZ, 'pinca', { fecha: 1 });
      const [cx, cy] = roda(ring[0], ring[1], gira, 0, -30 * SR);
      s += anelSelo(cx, cy, SR, gira);
    }
    const [gx, gy] = roda(ring[0], ring[1], gira, 0, -76 * SR);
    s += brilho(gx + 10, gy, 2, Math.sin(prog(t, tS - 0.05, tS + 0.5) * PI));
    return out(V(s, 960, 540, lerp(1.0, 1.1, prog(t, T0, at(53)))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 53 e 54. Acabe toma posse da vinha; Elias aparece
  const PASSO_Y = 880, AV = 640, EV = 1320;   // o caminho; onde ficam Acabe e Elias no confronto
  const CACHO = [920, 726];                   // o cacho que ele pega (na fileira de trás)
  function scPosse(t) {
    const T0 = at(53), T1 = wt(54, 'que') - 0.2, tP = wt(53, 'posse');
    const anda = prog(t, T0, tP - 0.1), x = lerp(200, AV, E.out(anda));
    const abre = EZ.over(prog(t, tP - 0.15, tP + 0.15)) * (1 - E.inOut(prog(t, tP + 0.5, tP + 0.8)));
    const pega = E.inOut(prog(t, tP + 0.55, tP + 0.85)), pegou = t > tP + 0.85, come = E.inOut(prog(t, tP + 1.15, tP + 1.5));
    const loc = (wx, wy) => [(wx - x) / 1.0, (wy - PASSO_Y) / 1.0];
    const alvo = loc(CACHO[0], CACHO[1] + 10);
    const maoR = pegou ? [lerp(alvo[0], 40, come), lerp(alvo[1], -330, come)] : [lerp(lerp(108, 220, abre), alvo[0], pega), lerp(lerp(-128, -380, abre), alvo[1], pega)];
    const mastiga = come > 0.8 ? Math.abs(Math.sin(t * 14)) * 0.35 : 0;
    const v = vinha4(t, { cachos: pegou ? [] : [CACHO] });
    const ac = fig({ x, y: PASSO_Y, s: 1.0, c: ACABE, t, walk: anda < 1 ? t * 9 : null, bob: anda < 1 ? 0 : resp(t), tilt: -4 * abre + 4 * come, hy: -8 * abre,
      face: { look: pega > 0 && !pegou ? [0.8, -0.6] : come > 0.5 ? [0.2, 0.3] : [0.4, -0.2], eyes: abre > 0.5 || mastiga > 0 ? 'feliz' : null, curve: 0.85, open: abre > 0.3 ? 0.4 : mastiga, mw: 28, brow: [[-0.2, 0.6], [-0.2, 0.6]], blink: piscar(t, 1.1) },
      armL: { to: [lerp(-108, -230, abre), lerp(-128, -390, abre)], hand: 'open' }, armR: { to: maoR, hand: 'fist', front: true, prop: pegou ? (hx, hy) => cacho(hx, hy - 10, 0.8 / 1.0, 0) : null } });
    const s = v.fundo + ac.tudo + v.frente;
    return out(V(s, lerp(560, AV + 80, E.out(anda)), 520, lerp(1.12, 1.18, prog(t, T0, T1))), { vig: 1 });
  }
  // Elias de pé no caminho (vento no corpo); o: face, armL, armR, op
  const eliasV = (t, o = {}) => fig({ x: EV + (o.dx || 0), y: PASSO_Y, s: 1.0, c: ELIAS, t, bob: resp(t, 1, 1.5), lean: o.lean ?? -2, tilt: o.tilt ?? -3, hy: o.hy || 0, hx: Math.sin(t * 5) * 2 * (o.vento || 0),
    face: { look: [-1, 0.05], brow: [[1, 0], [1, 0]], curve: -0.35, mw: 30, blink: piscar(t, 2.6), ...(o.face || {}) }, armL: o.armL, armR: o.armR || { to: [112, -150], hand: 'fist' } });
  function scAparece(t) {
    const T0 = wt(54, 'que') - 0.2, tE = wt(54, 'elias'), T1 = at(55);
    const rajada = prog(t, tE - 0.35, tE + 0.5), visto = t > tE - 0.02;
    const vira = EZ.snap(prog(t, tE + 0.25, tE + 0.45)), larga = prog(t, tE + 0.5, tE + 0.95);
    const v = vinha4(t, { vento: 1 + 3 * Math.sin(rajada * PI), tempestade: 0.2 * prog(t, tE, T1) });
    const mastiga = vira < 0.1 ? Math.abs(Math.sin(t * 14)) * 0.35 : 0;
    // o cacho cai da mão dele
    const mao = [AV + 40, PASSO_Y - 330 + 60 * vira];
    let uvas = '';
    if (larga <= 0) uvas = '';
    else { const d = clamp(larga) * 0.45, y = Math.min(PASSO_Y - 20, mao[1] + 1800 * d * d); uvas = cacho(mao[0] + 40 * larga, y - 10, 0.8, 40 * larga); }
    const ac = fig({ x: AV, y: PASSO_Y, s: 1.0, c: ACABE, t, bob: resp(t), tilt: 4 - 9 * vira, hx: 8 * vira, hy: -6 * vira, squash: 0.04 * Math.sin(prog(t, tE + 0.25, tE + 0.55) * PI),
      face: { look: [lerp(0.2, 1, vira), lerp(0.3, -0.05, vira)], eyes: vira < 0.1 ? 'feliz' : null, wide: 0.9 * vira, curve: lerp(0.85, -0.5, vira), mouth: vira > 0.5 ? 'o' : null, open: vira > 0.5 ? 0.5 : mastiga, mw: 28, brow: [[lerp(-0.2, -0.7, vira), lerp(0.6, 1, vira)], [lerp(-0.2, -0.7, vira), lerp(0.6, 1, vira)]], blink: vira > 0 ? 0 : piscar(t, 1.1) },
      armL: { to: [-108, -128] }, armR: { to: [lerp(40, 150, vira), lerp(-330, -260, vira)], hand: larga > 0 ? 'open' : 'fist', front: true, prop: larga > 0 ? null : (hx, hy) => cacho(hx, hy - 10, 0.8, 0) } });
    const el = visto ? eliasV(t, { vento: 1 }).tudo : '';
    const s = v.fundo + el + ac.tudo + uvas + v.frente + folhasVoando(t, tE - 0.45, 1.2, 2300, 600, 300, 900, 34, 111) + sombraTempo(0.25 * prog(t, tE, T1));
    return out(V(s, 980, 520, lerp(1.06, 1.1, prog(t, T0, T1))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 55. "Você assassinou um homem...": Elias fala, apontando
  function scAcusa(t) {
    const T0 = at(55), T1 = wt(55, 'e') - 0.12, boca = bocaDe(t, 55), tA = wt(55, 'assassinou'), tH = wt(55, 'homem');
    const ap = EZ.over(prog(t, T0 + 0.05, T0 + 0.3)), jab = Math.sin(prog(t, tA - 0.05, tA + 0.25) * PI) + Math.sin(prog(t, tH - 0.05, tH + 0.25) * PI);
    const v = vinha4(t, { vento: 1.8, tempestade: 0.35 });
    const el = eliasV(t, { vento: 1, hy: boca * 5, lean: -4 - 3 * jab, tilt: -5, face: { open: Math.max(boca, 0.12), brow: [[1.15, 0], [1.15, 0]], curve: -0.4, mw: 32 },
      armL: { to: [lerp(-108, -262, ap) - 20 * jab, lerp(-128, -300, ap) + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    const s = v.fundo + el.tudo + v.frente + sombraTempo(0.35);
    return out(V(s, EV - 40, 470, lerp(1.72, 1.8, prog(t, T0, T1))), { vig: 1.1 });
  }
  function scRecua(t) {
    const T0 = wt(55, 'e') - 0.12, T1 = at(56), boca = bocaDe(t, 55), tP = wt(55, 'propriedade');
    const recua = E.out(prog(t, T0, T0 + 0.5)) + 0.5 * E.out(prog(t, tP - 0.1, tP + 0.3)), treme = Math.sin(t * 34) * 2 * Math.min(1, recua);
    const v = vinha4(t, { vento: 1.8, tempestade: 0.4, chao: cacho(AV + 110, PASSO_Y - 34, 0.8, 80) });
    const ac = fig({ x: AV - 70 * recua + treme, y: PASSO_Y, s: 1.0, c: ACABE, t, lean: -7 * Math.min(1, recua), hy: 6 * recua,
      face: { wide: 0.6 + 0.3 * Math.min(1, recua), look: [1, -0.1], curve: -0.8, mw: 22, mouth: recua > 1.2 ? 'o' : null, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: true, crownRot: -9 * Math.min(1.5, recua) },
      armL: { to: [lerp(-108, -170, Math.min(1, recua)), lerp(-128, -340, Math.min(1, recua))], hand: 'open' }, armR: { to: [lerp(108, 170, Math.min(1, recua)), lerp(-128, -330, Math.min(1, recua))], hand: 'open', front: true } });
    const el = eliasV(t, { vento: 1, hy: boca * 5, lean: -5, face: { open: Math.max(boca, 0.12), brow: [[1.15, 0], [1.15, 0]], curve: -0.4, mw: 32 },
      armL: { to: [-262, -300 + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    const s = v.fundo + ac.tudo + el.tudo + v.frente + sombraTempo(0.4);
    return out(V(s, 980, 500, lerp(1.15, 1.2, prog(t, T0, T1))), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 56. "E vieram duas sentenças.": dois dedos erguidos; trovão ao longe
  const doisDedos = (x, y, ang) => { const c1 = Math.cos(ang - 0.16), s1 = Math.sin(ang - 0.16), c2 = Math.cos(ang + 0.16), s2 = Math.sin(ang + 0.16); const cap = (cx, sy) => `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + cx * 50)}" y2="${f1(y + sy * 50)}" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + cx * 50)}" y2="${f1(y + sy * 50)}" stroke="${ELIAS.skin}" stroke-width="13" stroke-linecap="round"/>`; return cap(c1, s1) + cap(c2, s2); };
  function scDuas(t) {
    const T0 = at(56), tD = wt(56, 'duas'), T1 = at(57);
    const ergue = EZ.over(prog(t, tD - 0.25, tD + 0.02)), tR = tD + 0.08;
    const v = vinha4(t, { vento: 2.4, tempestade: 0.6 });
    const fl = Math.max(0, 1 - Math.abs(t - tR) / 0.12) + 0.6 * Math.max(0, 1 - Math.abs(t - tR - 0.22) / 0.08);
    let s = v.fundo + raio4(1900, -300, 520, 7, Math.min(1, fl * 1.5)) + veu(0.25 * fl, '#E8EEFF');
    const el = eliasV(t, { vento: 1.4, hy: -6 * ergue, tilt: -3 + 2 * ergue, face: { look: [lerp(-1, -0.2, ergue), lerp(0.05, -0.3, ergue)], brow: [[1.2, 0], [1.2, 0]], curve: -0.4 },
      armR: { to: [lerp(112, 120, ergue), lerp(-150, -560, ergue)], hand: 'fist', front: true, l1: 106, l2: 104, prop: ergue > 0.4 ? doisDedos : null } });
    s += el.tudo + v.frente + sombraTempo(0.55);
    const [tx, ty] = tremor(t, tR, 10, 0.5);
    return out(V(s, EV + 20, kf(t, [[T0, 520], [T1, 440]]), lerp(1.5, 1.62, prog(t, T0, T1)), tx, ty), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 57. "Pra Acabe: No local": Elias se vira para Acabe (por cima do ombro dele)
  function scPraAcabe(t) {
    const T0 = at(57), T1 = wt(57, 'onde') - 0.12, boca = bocaQ(t, 57, 'no');
    const ap = EZ.over(prog(t, wt(57, 'acabe') - 0.1, wt(57, 'acabe') + 0.15));
    const v = vinha4(t, { vento: 2, tempestade: 0.65 });
    const el = eliasV(t, { vento: 1.2, hy: boca * 5, lean: -4, face: { open: Math.max(boca, 0.1), brow: [[1.2, 0], [1.2, 0]], curve: -0.45, mw: 32 },
      armL: { to: [lerp(-108, -262, ap), lerp(-128, -300, ap) + Math.sin(t * 12) * 4 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    const ac = fig({ x: AV + 90, y: PASSO_Y + 60, s: 1.15, c: ACABE, t, lean: -5, face: { look: [1, -0.1], wide: 0.7, curve: -0.7, brow: [[-0.8, 0.8], [-0.8, 0.8]], sweat: true, crownRot: -14 }, armL: { to: [-170, -300], hand: 'open' }, armR: { to: [170, -300], hand: 'open' } });
    const s = v.fundo + el.tudo + v.frente + ac.tudo + sombraTempo(0.6);
    return out(V(s, EV - 120, 460, lerp(1.42, 1.48, prog(t, T0, T1))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 57. "onde os cães lamberam o sangue de Nabote": Acabe suando; sombras de cães no muro
  function scSombras(t) {
    const T0 = wt(57, 'onde') - 0.12, T1 = wt(57, 'lamberão') - 0.12, tC = wt(57, 'cães');
    const v = vinha4(t, { vento: 2, tempestade: 0.7 });
    const id = 'b4c' + (UID++);
    let sh = '';
    // dois cães em fila, um atrás do outro, passando no muro atrás dele
    [[0, 1.5, 0], [0.75, 1.35, 1]].forEach(([d, sc, k]) => { const p = prog(t, tC - 0.3 + d, tC + 1.9 + d), x = lerp(900, -420, p); if (p > 0 && p < 1) sh += sombraCao({ x, y: 640 + k * 20, s: sc, flip: true, walk: t * 11 + k * 2, t, head: 20 + Math.sin(t * 4 + k) * 6, wag: 0.9 }, 0.5); });
    const segue = E.inOut(prog(t, tC - 0.1, tC + 0.4));
    const ac = fig({ x: 720, y: PASSO_Y, s: 1.0, c: ACABE, t, bob: resp(t), hx: Math.sin(t * 40) * 2, tilt: -4,
      face: { look: [lerp(0.8, -0.9, segue), lerp(-0.1, -0.2, segue)], wide: 0.7, curve: -0.65, mw: 20, brow: [[-0.85, 0.9], [-0.85, 0.9]], sweat: true, crownRot: -16, crownDy: 6, blink: 0 },
      armL: { to: [-30 + Math.sin(t * 30) * 4, -250], hand: 'fist', front: true }, armR: { to: [40, -236], hand: 'open', front: true } });
    const s = v.fundo + `<clipPath id="${id}"><rect x="-500" y="200" width="1060" height="660"/></clipPath><g clip-path="url(#${id})">${sh}</g>` + ac.tudo + v.frente + sombraTempo(0.7);
    return out(V(s, 600, 450, lerp(1.72, 1.8, prog(t, T0, T1))), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 57. "lamberão também o seu sangue.": Elias de perto, mais forte
  function scSangue(t) {
    const T0 = wt(57, 'lamberão') - 0.12, T1 = at(58), boca = bocaQ(t, 57, 'no'), tS = wt(57, 'sangue');
    const jab = Math.sin(prog(t, wt(57, 'seu') - 0.05, wt(57, 'seu') + 0.3) * PI);
    const v = vinha4(t, { vento: 2.4, tempestade: 0.8 });
    const fl = Math.max(0, 1 - Math.abs(t - tS - 0.1) / 0.1);
    let s = v.fundo + raio4(200, -300, 420, 13, Math.min(1, fl * 1.5)) + veu(0.2 * fl, '#E8EEFF');
    const el = eliasV(t, { vento: 1.4, hy: boca * 6, lean: -6 - 4 * jab, tilt: -6, face: { open: Math.max(boca, 0.12), brow: [[1.3, 0], [1.3, 0]], curve: -0.5, mw: 34, look: [-1, 0.1] },
      armL: { to: [-262 - 20 * jab, -300 + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    s += el.tudo + v.frente + sombraTempo(0.75);
    const [tx, ty] = tremor(t, tS + 0.1, 8, 0.4);
    return out(V(s, EV - 30, 470, kf(t, [[T0, 1.9], [T1, 2.15, E.inOut]]), tx, ty), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 58. "Pra Jezabel: Os cães": aponta para o palácio
  function scPalacio(t) {
    const T0 = at(58), T1 = wt(58, 'devorarão') - 0.1, boca = bocaQ(t, 58, 'os'), tJ = wt(58, 'jezabel');
    const vira = E.inOut(prog(t, tJ - 0.25, tJ + 0.2));
    const v = vinha4(t, { vento: 2.2, tempestade: 0.85, janela: true });
    const el = eliasV(t, { vento: 1.3, hy: boca * 5, lean: -4, tilt: lerp(-4, -10, vira), face: { open: Math.max(boca, 0.1), brow: [[1.2, 0], [1.2, 0]], curve: -0.45, mw: 32, look: [-1, lerp(0.05, -0.6, vira)] },
      armL: { to: [lerp(-262, -210, vira), lerp(-300, -470, vira)], hand: 'point', front: true, l1: 106, l2: 104 } });
    const ac = fig({ x: AV - 70, y: PASSO_Y, s: 1.0, c: ACABE, t, lean: -6, face: { look: [lerp(1, -0.6, vira), lerp(-0.1, -0.9, vira)], wide: 0.7, curve: -0.7, brow: [[-0.85, 0.9], [-0.85, 0.9]], sweat: true, crownRot: -14 }, armL: { to: [-150, -250], hand: 'open' }, armR: { to: [150, -250], hand: 'open' } });
    const s = v.fundo + `<circle cx="470" cy="90" r="120" fill="url(#jzGlow)" opacity="0.7"/>` + ac.tudo + el.tudo + v.frente + sombraTempo(0.75);
    return out(V(s, 900, 440, lerp(1.0, 1.04, prog(t, T0, T1))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 58. "devorarão Jezabel junto ao muro de Jezreel.": a janela dela; os cães junto ao muro
  function scMuro(t) {
    const T0 = wt(58, 'devorarão') - 0.1, T1 = LIMITES[4], tJu = wt(58, 'junto');
    const desce = E.inOut(prog(t, tJu - 0.45, tJu + 0.7));
    const dentro = `<rect x="${JANW.x - 200}" y="0" width="400" height="500" fill="#C9763A"/><circle cx="${JANW.x - 90}" cy="200" r="220" fill="url(#jzGlow)" opacity="0.9"/>` + cortina(JANW.x - 150, 50, 90, 400, t, '#7A2A3C') + cortina(JANW.x + 60, 50, 90, 400, t + 1, '#7A2A3C', -1) +
      fig({ x: JANW.x + 10, y: 560, s: 0.62, c: JEZ, crown: true, t, noShadow: true, bob: resp(t), face: { look: [-0.6, 0.6], lid: 0.4, smirk: 0.8, curve: 0.3, brow: [[0.2, 0.2], [-0.4, 0.6]], blink: piscar(t, 0.5) }, armL: { to: [-70, -232] }, armR: { to: [70, -236] } }).tudo;
    let s = palacioFora(t, dentro) + parapeitoW();
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="#6A1E22" opacity="0.32"/>` + `<circle cx="${JANW.x}" cy="250" r="420" fill="url(#jzGlow)" opacity="0.5"/>`;
    // os cães, em silhueta, rondando junto ao muro
    const cor = '#1A1216', rim = '#C46A50';
    s += cao({ x: 1700 - ((t - T0) * 150) % 2400, y: JANW.chao + 6, s: 1.0, flip: true, walk: t * 10, t, col: cor, rim, eye: '#F2C24E' });
    s += cao({ x: 2100 - ((t - T0) * 120) % 2600, y: JANW.chao + 40, s: 1.15, flip: true, walk: t * 9 + 1, t, col: cor, rim, eye: '#F2C24E' });
    s += cao({ x: 640, y: JANW.chao + 20, s: 0.95, t, col: cor, rim, head: 22 + Math.sin(t * 2) * 6, wag: 0.6, eye: '#F2C24E' });
    s += luzEm(JANW.x, 260, 1500, 0.45, '#14080C', 0.35);
    return out(V(s, lerp(JANW.x, 1000, desce), lerp(250, 650, desce), lerp(2.0, 1.04, desce) + 0.04 * prog(t, tJu + 0.7, T1)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[3], b: at(42), f: scEntra, ref: '1 Reis 21:5', cut: true, dark: true },
    { a: at(42), b: wt(42, 'levantese') - 0.35, f: scDeboche, ref: null, cut: true, dark: true },
    { a: wt(42, 'levantese') - 0.35, b: wt(42, 'animese') - 0.1, f: scPuxa, ref: null, cut: true, dark: true },
    { a: wt(42, 'animese') - 0.1, b: wt(42, 'para') - 0.12, f: scConsigo, ref: null, cut: true, dark: true },
    { a: wt(42, 'para') - 0.12, b: at(43), f: scSenta, ref: null, cut: true, dark: true },
    { a: at(43), b: wt(43, 'e') - 0.2, f: scEscreve, ref: '1 Reis 21:8', cut: true, dark: true },
    { a: wt(43, 'e') - 0.2, b: wt(43, 'selo') - 0.25, f: scAnel, ref: null, cut: true, dark: true },
    { a: wt(43, 'selo') - 0.25, b: at(44), f: scCarimba, ref: null, cut: true, dark: true },
    { a: at(44), b: seg(45) - 0.5, f: scCarta, ref: '1 Reis 21:9', cut: true, dark: true },
    { a: seg(45) - 0.5, b: wt(45, 'e') - 0.1, f: scReune, ref: null, cut: true, dark: false },
    { a: wt(45, 'e') - 0.1, b: at(46), f: scSentam, ref: null, cut: true, dark: false },
    { a: at(46), b: wt(46, 'pra') - 0.15, f: scVadios, ref: '1 Reis 21:10', cut: true, dark: true },
    { a: wt(46, 'pra') - 0.15, b: wt(46, 'amaldiçoado') - 0.15, f: scAcusam, ref: null, cut: true, dark: true },
    { a: wt(46, 'amaldiçoado') - 0.15, b: at(47), f: (t) => scNabPerto(t, 'nega'), ref: null, cut: true, dark: true },
    { a: at(47), b: wt(47, 'apedrejemno') - 0.15, f: scLinha, ref: null, cut: true, dark: true },
    { a: wt(47, 'apedrejemno') - 0.15, b: at(48), f: scCera, ref: null, cut: true, dark: true },
    { a: at(48), b: wt(48, 'um') - 0.1, f: scMetade, ref: null, cut: true, dark: true },
    { a: wt(48, 'um') - 0.1, b: at(49), f: (t) => scNabPerto(t, 'triste'), ref: null, cut: true, dark: true },
    { a: at(49), b: wt(49, 'fizeram') - 0.1, f: scLeem, ref: '1 Reis 21:11', cut: true, dark: true },
    { a: wt(49, 'fizeram') - 0.1, b: fim(49) + 0.15, f: scPortao, ref: null, cut: true, dark: true },
    { a: fim(49) + 0.15, b: at(50), f: scPedras, ref: null, cut: true, dark: true },
    { a: at(50), b: wt(50, 'só') - 0.15, f: scVinhaVazia, ref: '1 Reis 21:13', cut: true, dark: true },
    { a: wt(50, 'só') - 0.15, b: at(51), f: scFaca, ref: null, cut: true, dark: false },
    { a: at(51), b: wt(51, 'disse') - 0.15, f: scSoube, ref: '1 Reis 21:15', cut: true, dark: true },
    { a: wt(51, 'disse') - 0.15, b: at(52), f: scPula, ref: null, cut: true, dark: true },
    { a: at(52), b: at(53), f: scMaos, ref: null, cut: true, dark: true },
    { a: at(53), b: wt(54, 'que') - 0.2, f: scPosse, ref: '1 Reis 21:16', cut: true, dark: true },
    { a: wt(54, 'que') - 0.2, b: at(55), f: scAparece, ref: '1 Reis 21:17', cut: true, dark: true },
    { a: at(55), b: wt(55, 'e') - 0.12, f: scAcusa, ref: '1 Reis 21:19', cut: true, dark: true },
    { a: wt(55, 'e') - 0.12, b: at(56), f: scRecua, ref: null, cut: true, dark: true },
    { a: at(56), b: at(57), f: scDuas, ref: null, cut: true, dark: true },
    { a: at(57), b: wt(57, 'onde') - 0.12, f: scPraAcabe, ref: null, cut: true, dark: true },
    { a: wt(57, 'onde') - 0.12, b: wt(57, 'lamberão') - 0.12, f: scSombras, ref: null, cut: true, dark: true },
    { a: wt(57, 'lamberão') - 0.12, b: at(58), f: scSangue, ref: null, cut: true, dark: true },
    { a: at(58), b: wt(58, 'devorarão') - 0.1, f: scPalacio, ref: '1 Reis 21:23', cut: true, dark: true },
    { a: wt(58, 'devorarão') - 0.1, b: LIMITES[4], f: scMuro, ref: null, cut: true, dark: true },
  ];

  // ---------------------------------------------------------------- efeitos sonoros, no quadro da animação
  const B = batidas(), tLv = wt(42, 'levantese'), tL51 = wt(51, 'levantese');
  const som = [
    [LIMITES[3] + 0.06, 'porta', 0.7], [LIMITES[3] + 0.4, 'passos_b', 0.4], [wt(41, 'e') + 0.25, 'porta', 0.35],
    [tLv - 0.02, 'pano', 0.8], [wt(42, 'conseguirei') + 0.02, 'tinido_a', 0.3],
    [at(43) + 0.1, 'escrita', 0.65, 2.2], [wt(43, 'e') + 0.26, 'tinido_a', 0.45],
    [B[0], 'carimbo', 0.8], [B[1], 'carimbo', 0.7], [B[2], 'carimbo', 0.85],
    [at(44) + 0.02, 'pergaminho', 0.55], [seg(45) - 0.9, 'whoosh2', 0.4],
    [seg(45) - 0.4, 'multidao', 0.3, 10.6], [wt(46, 'caráter') - 0.2, 'moedas', 0.4], [wt(46, 'testemunhar') - 0.05, 'clamor', 0.5],
    [wt(47, 'morte'), 'tambor', 0.85],
    [at(48) + 0.1, 'tocha', 0.35, 3.0],
    [wt(49, 'fizeram') - 0.05, 'passos_terra', 0.45, 2.4], [fim(49) + 0.65, 'pedras', 0.3],
    [at(50) + 0.05, 'brisa', 0.45, 3.6], [wt(50, 'só'), 'folhas', 0.3],
    [tL51 + 0.3, 'pano', 0.55], [tL51 + 1.05, 'baque', 0.35],
    [wt(52, 'selo') - 0.03, 'tinido_a', 0.6],
    [at(53) + 0.05, 'passos_terra', 0.35, 1.6], [wt(53, 'posse') + 0.62, 'folhas', 0.35], [wt(53, 'posse') + 1.5, 'comer', 0.45],
    [wt(54, 'elias') - 0.4, 'vento_a', 0.5, 6.5], [wt(54, 'elias') - 0.1, 'whoosh2', 0.55],
    [wt(56, 'duas') + 0.08, 'trovao', 0.65],
    [wt(57, 'cães') - 0.1, 'rosnado', 0.35], [wt(57, 'sangue') + 0.1, 'trovao', 0.45],
    [wt(58, 'devorarão'), 'vento_a', 0.35, 3.6], [wt(58, 'junto') + 0.3, 'rosnado', 0.45],
  ];
  return { cenas, som };
})();
