// Bloco 2: a 1ª frase, "tenho vergonha de voltar" (frases 6 a 19; de LIMITES[1] a LIMITES[2]).
// A pessoa de hoje na porta da igreja; a história do filho (Lucas 15:11-20): a herança, a região distante, a fome,
// os porcos, o "caiu em si", o discurso ensaiado e a volta: o pai vê de longe, corre, abraça e beija antes de o filho
// falar. Fecha de volta na porta da igreja, com a pessoa de hoje empurrando a porta.
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  // câmera: o ponto (wx, wy) do mundo fica no centro do quadro, com zoom z e tremor sh
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const hx2 = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { k = clamp(k); const A = hx2(a), B = hx2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const glow = (x, y, r, op, id = 'jzGlow') => OP(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})"/>`);
  const tela = (op, c = '#0E0A16') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const clarao = (t, t0, d = 0.35, op = 0.9, c = '#FFF8E8') => { const k = op * (1 - prog(t, t0, t0 + d)); return t >= t0 && k > 0.005 ? tela(k, c) : ''; };
  const SIL = (inner) => `<g filter="url(#b2Sil)">${inner}</g>`;
  // escuridão em volta de uma luz (o que está perto dela fica claro)
  function escuro(x, y, r, cor, op, r0 = 0.25) {
    const id = 'b2e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="${r0}" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${r3(op)}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // céu em degradê vertical calculado no quadro (o dia passando)
  function gradV(stops, y1 = -500, y2 = 1100) {
    const id = 'b2g' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  const DEFS2 = `<defs>
    <filter id="b2Sil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 1 0"/></filter>
    <linearGradient id="b2Porta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE7B0" stop-opacity="0.9"/><stop offset="1" stop-color="#FFC870" stop-opacity="0"/></linearGradient>
    <linearGradient id="b2Feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A8" stop-opacity="0.7"/><stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/></linearGradient>
    <linearGradient id="b2Seca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C27A"/><stop offset="0.6" stop-color="#F7DDB0"/><stop offset="1" stop-color="#FBEBD0"/></linearGradient>
  </defs>`;
  const O = (svg, o = {}) => out(DEFS2 + svg, o);

  // ================================================================ peças deste bloco
  // A casa do pai, com o pé em (x, base): paredes de pedra clara, teto plano com mureta, porta em arco, janela,
  // escada de dois degraus e uma oliveira ao lado. o: luz (0 a 1, a porta e a janela acesas), noite, porta (0 a 1, aberta)
  function casaPai(x, base, s, t, o = {}) {
    const P = o.noite ? '#8A7868' : '#E2CBA4', Pd = shade(P, 0.82), luz = o.luz || 0;
    let g = '';
    if (luz > 0) g += glow(0, -200, 700, 0.5 * luz);
    // a oliveira atrás, à direita
    g += `<path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" ${stk(26)}/><path d="M 330 0 C 320 -80 350 -170 320 -250 C 300 -300 340 -330 360 -360" fill="none" stroke="#6B5238" stroke-width="16" stroke-linecap="round"/>`;
    [[300, -420, 120], [400, -380, 100], [230, -360, 90], [360, -470, 80]].forEach(([cx, cy, r], i) => { g += `<circle cx="${cx + Math.sin(t * 1.3 + i) * 3}" cy="${cy}" r="${r}" fill="${o.noite ? '#3E4A38' : ['#7E8A5A', '#8E9A66', '#6E7A4E', '#9AA672'][i]}" ${stk(6)}/>`; });
    // corpo da casa
    g += `<rect x="-300" y="-360" width="600" height="360" fill="${P}" ${stk(7)}/>`;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const bx = -290 + c * 100 + (r % 2) * 50, by = -350 + r * 60; if (bx > 270) continue; g += `<rect x="${bx}" y="${by}" width="88" height="50" rx="8" fill="none" stroke="${Pd}" stroke-width="4"/>`; }
    g += `<rect x="-330" y="-400" width="660" height="50" rx="8" fill="${Pd}" ${stk(6)}/><rect x="-310" y="-440" width="80" height="44" fill="${P}" ${stk(5)}/><rect x="230" y="-440" width="80" height="44" fill="${P}" ${stk(5)}/>`;
    // a janela e a porta
    const dentro = luz > 0 ? mix('#2A1C16', '#FFD98A', luz) : (o.noite ? '#1E1612' : '#3A2A22');
    g += `<path d="M 130 -270 L 130 -190 L 230 -190 L 230 -270 A 50 50 0 0 0 130 -270 Z" fill="${dentro}" ${stk(6)}/><path d="M 180 -310 L 180 -190 M 130 -240 L 230 -240" stroke="${OL}" stroke-width="5"/>`;
    g += `<path d="M -150 0 L -150 -200 A 75 75 0 0 1 0 -200 L 0 0 Z" fill="${dentro}" ${stk(7)}/>`;
    const ab = o.porta ?? 0;
    g += `<path d="M -150 0 L -150 -200 A 75 75 0 0 1 ${f1(lerp(0, -120, ab))} ${f1(-200 - 20 * ab)} L ${f1(lerp(0, -120, ab))} ${f1(-6 * ab)} Z" fill="#7A5236" ${stk(6)}/>`;
    g += `<rect x="-200" y="-12" width="250" height="24" rx="6" fill="${Pd}" ${stk(5)}/><rect x="-230" y="10" width="310" height="24" rx="6" fill="${shade(P, 0.74)}" ${stk(5)}/>`;
    // jarros na porta
    g += jarroSvg(80, 0, 0.7) + jarroSvg(140, 0, 0.55);
    return G(x, base, s, g);
  }
  // Chão de terra com relva e pedrinhas, de x0 a x1 a partir de y.
  function chaoTerra(y, cor = '#C9AE82', x0 = -1500, x1 = 3500, seed = 7, o = {}) {
    let s = rect(x0, y, x1 - x0, 1600, cor) + `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" ${stk(6)}/>`;
    const r = rng(seed);
    for (let i = 0; i < (o.n || 30); i++) { const x = x0 + r() * (x1 - x0), yy = y + 30 + r() * 400; s += r() < 0.5 ? `<ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(10 + r() * 16)}" ry="${f1(6 + r() * 6)}" fill="${shade(cor, 0.86)}" stroke="${shade(cor, 0.6)}" stroke-width="3"/>` : (o.seco ? `<path d="M ${f1(x)} ${f1(yy)} l 30 6 l 18 -10 l 26 12" fill="none" stroke="${shade(cor, 0.62)}" stroke-width="4"/>` : `<path d="M ${f1(x)} ${f1(yy)} q 4 -20 0 -32 M ${f1(x + 10)} ${f1(yy)} q 2 -22 8 -36" stroke="#7E8A4A" stroke-width="5" fill="none" stroke-linecap="round"/>`); }
    return s;
  }
  // A igreja de hoje à noite: fachada de alvenaria, telhado de duas águas, cruz, porta dupla de madeira com vidro,
  // dois degraus e um poste de luz na calçada. abre: 0 a 1 (a porta da direita abre e a luz de dentro sai).
  function igreja(t, o = {}) {
    const abre = o.abre || 0, chao = 880;
    let s = gradV([[0, '#0E1024'], [0.6, '#232544'], [1, '#3E3550']]);
    const r = rng(3);
    for (let i = 0; i < 60; i++) { const k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(-400 + r() * 2720)}" cy="${f1(-300 + r() * 700)}" r="${f1(1.2 + r() * 2)}" fill="#F3EEDC" opacity="${r3(0.3 + 0.5 * k)}"/>`; }
    // prédios atrás, apagados
    s += `<path d="M -500 ${chao} L -500 420 L -120 420 L -120 300 L 260 300 L 260 ${chao} Z" fill="#1C1C30" ${stk(5)}/><path d="M 1700 ${chao} L 1700 340 L 2100 340 L 2100 460 L 2500 460 L 2500 ${chao} Z" fill="#1C1C30" ${stk(5)}/>`;
    [[-420, 460], [-300, 560], [-200, 460], [60, 360], [160, 480], [1780, 400], [1900, 520], [2200, 520]].forEach(([x, y], i) => { s += `<rect x="${x}" y="${y}" width="50" height="64" fill="${i % 3 ? '#2A2A40' : '#C9A35A'}" opacity="${i % 3 ? 1 : 0.7}" ${stk(3)}/>`; });
    // a igreja
    const P = '#C9BFB0';
    s += `<path d="M 420 ${chao} L 420 330 L 960 40 L 1500 330 L 1500 ${chao} Z" fill="${P}" ${stk(8)}/><path d="M 380 350 L 960 10 L 1540 350" fill="none" stroke="#6A5A52" stroke-width="30" stroke-linejoin="round"/><path d="M 380 350 L 960 10 L 1540 350" fill="none" ${stk(8)} />`;
    s += `<rect x="940" y="-130" width="40" height="150" fill="#E8E2D6" ${stk(6)}/><rect x="900" y="-90" width="120" height="36" fill="#E8E2D6" ${stk(6)}/>`;
    s += `<circle cx="960" cy="230" r="64" fill="${mix('#3A3450', '#FFD98A', 0.5 + 0.5 * abre)}" ${stk(6)}/><path d="M 960 166 L 960 294 M 896 230 L 1024 230" stroke="${OL}" stroke-width="6"/>`;
    // janelas laterais acesas por dentro (culto lá dentro)
    [560, 1300].forEach((x) => { s += `<path d="M ${x} 700 L ${x} 470 A 60 60 0 0 1 ${x + 120} 470 L ${x + 120} 700 Z" fill="#E9B866" ${stk(6)}/><path d="M ${x + 60} 410 L ${x + 60} 700 M ${x} 560 L ${x + 120} 560" stroke="${OL}" stroke-width="5"/>` + glow(x + 60, 560, 220, 0.35); });
    // a porta dupla; a da direita abre para dentro e solta a luz
    s += `<rect x="760" y="400" width="400" height="${chao - 400}" fill="#1A1210" ${stk(8)}/>`;
    if (abre > 0) s += `<rect x="960" y="404" width="${f1(196 * abre)}" height="${chao - 404}" fill="#FFE3A8"/>` + `<path d="M 960 ${chao} L ${f1(960 + 196 * abre)} ${chao} L ${f1(960 + 700 * abre)} 1480 L 760 1480 Z" fill="url(#b2Feixe)" opacity="${r3(abre)}"/>` + glow(1060, 640, 620, 0.6 * abre);
    s += `<rect x="764" y="404" width="192" height="${chao - 404}" fill="#6E4A30" ${stk(6)}/><rect x="800" y="450" width="120" height="120" rx="8" fill="#F2C878" opacity="0.8" ${stk(4)}/>`;
    const pw = 192 * (1 - abre);
    if (pw > 4) s += `<rect x="964" y="404" width="${f1(pw)}" height="${chao - 404}" fill="#6E4A30" ${stk(6)}/>` + (pw > 60 ? `<rect x="${f1(964 + pw * 0.2)}" y="450" width="${f1(pw * 0.62)}" height="120" rx="8" fill="#F2C878" opacity="0.8" ${stk(4)}/>` : '');
    // a fresta de luz entre as portas
    if (abre < 0.05) s += `<rect x="955" y="410" width="10" height="${chao - 420}" fill="#FFE7B0"/>` + glow(960, 640, 160, 0.5 + 0.1 * Math.sin(t * 3));
    // maçanetas
    s += `<circle cx="935" cy="660" r="11" fill="url(#jzGold)" ${stk(4)}/>` + (pw > 30 ? `<circle cx="${f1(964 + Math.min(pw, 30))}" cy="660" r="11" fill="url(#jzGold)" ${stk(4)}/>` : '');
    // degraus e calçada
    s += `<rect x="700" y="${chao - 10}" width="520" height="34" rx="6" fill="#9A9088" ${stk(6)}/><rect x="660" y="${chao + 20}" width="600" height="34" rx="6" fill="#8A8078" ${stk(6)}/>`;
    s += rect(-600, chao + 50, 3200, 1000, '#3A3640') + `<line x1="-600" y1="${chao + 50}" x2="2600" y2="${chao + 50}" ${stk(6)}/>`;
    // o poste
    s += `<rect x="1720" y="300" width="22" height="${chao + 60 - 300}" fill="#2A2A34" ${stk(5)}/><path d="M 1731 300 Q 1731 240 1660 240" fill="none" ${stk(14)}/><path d="M 1731 300 Q 1731 240 1660 240" fill="none" stroke="#2A2A34" stroke-width="7"/><path d="M 1620 236 L 1700 236 L 1680 262 L 1640 262 Z" fill="#2A2A34" ${stk(4)}/>` + glow(1660, 300, 300, 0.45, 'jzGlowW') + `<path d="M 1640 262 L 1680 262 L 1820 ${chao + 60} L 1500 ${chao + 60} Z" fill="url(#jzBeam)" opacity="0.5"/>`;
    return s;
  }
  // a pessoa de hoje (HOJE), de pé; o: x, y, s, olha, brow, k (0 a 1 = estica a mão para a maçaneta), flip
  function pessoa(t, o) {
    const k = o.k || 0;
    return fig({ x: o.x, y: o.y, s: o.s, c: HOJE, t, flip: o.flip, lean: o.lean || 0, tilt: o.tilt ?? -4, hy: o.hy || 0, walk: o.walk, noShadow: o.noShadow,
      face: { look: o.olha || [0.4, 0.5], brow: o.brow || [[-0.6, 0.4], [-0.6, 0.4]], curve: o.curve ?? -0.35, lid: o.lid ?? 0.25, blink: piscar(t, 4.2), ...(o.face || {}) },
      armR: o.armR || { to: lerp2([96, -150], [190, -240], k), hand: k > 0.5 ? 'open' : 'mitt' }, armL: o.armL || { to: [-100, -150] } });
  }
  // a cerca do chiqueiro (de x0 a x1, base em y)
  function cerca(x0, x1, y, h = 150, cor = '#8A6642') {
    let s = '';
    for (let x = x0; x <= x1; x += 120) s += `<rect x="${x - 12}" y="${y - h}" width="24" height="${h + 20}" rx="5" fill="${cor}" ${stk(5)}/>`;
    s += [0.3, 0.7].map((k) => `<rect x="${x0 - 20}" y="${f1(y - h * (1 - k) - 10)}" width="${x1 - x0 + 40}" height="20" rx="6" fill="${shade(cor, 1.08)}" ${stk(5)}/>`).join('');
    return s;
  }
  // o cocho com as vagens de alfarroba (Lucas 15:16)
  function cocho(x, y, s) {
    let g = `<path d="M -150 -70 L 150 -70 L 126 0 L -126 0 Z" fill="#7A5236" ${stk(6)}/><path d="M -136 -70 L 136 -70" stroke="#5A3A22" stroke-width="10"/>`;
    for (let i = 0; i < 9; i++) g += `<path d="M ${-110 + i * 26} -66 q 14 -30 34 -26" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M ${-110 + i * 26} -66 q 14 -30 34 -26" fill="none" stroke="${i % 2 ? '#6B3A22' : '#7E4A2A'}" stroke-width="9" stroke-linecap="round"/>`;
    return G(x, y, s, g);
  }
  // os porcos do chiqueiro, de longe
  const porcada = (t, x0, y0, n, s) => { let g = ''; for (let i = 0; i < n; i++) g += porco(x0 + i * 170 * s + (i % 2) * 40, y0 + (i % 3) * 26 * s, s * (0.9 + 0.1 * (i % 2)), t + i, i % 2 ? -1 : 1); return g; };
  // a pessoa da história (FILHO e as roupas dele)
  const filho = (o) => fig({ c: FILHO, ...o });
  // gota de lágrima ou de suor na bochecha, em coordenadas do quadro
  const gota = (x, y, s, op = 1) => OP(op, `<path d="M ${f1(x)} ${f1(y - 16 * s)} C ${f1(x - 9 * s)} ${f1(y)} ${f1(x - 8 * s)} ${f1(y + 10 * s)} ${f1(x)} ${f1(y + 10 * s)} C ${f1(x + 8 * s)} ${f1(y + 10 * s)} ${f1(x + 9 * s)} ${f1(y)} ${f1(x)} ${f1(y - 16 * s)} Z" fill="#AAD1FF" stroke="${OL}" stroke-width="${f1(3 * s)}"/>`);

  // ================================================================ tempos
  const T = {
    cap: LIMITES[1], ig: at(7), mao: sub(7, 1)[0] - 0.1, rosto: sub(7, 3)[0] - 0.15,
    jes: at(8), her: at(9), herC: sub(9, 1)[0] - 0.15,
    bol: at(10), par: sub(10, 1)[0] - 0.15, gas: sub(10, 2)[0] - 0.12,
    vaz: at(11), fom: sub(11, 1)[0] - 0.15, chi: sub(11, 2)[0] - 0.15, von: sub(11, 3)[0] + 0.5, nin: sub(11, 5)[0] - 0.15,
    cai: at(12), ens: at(13), ens2: sub(13, 2)[0] - 0.15, verg: at(14), ord: at(15),
    ve: at(16), cor: sub(16, 2)[0] - 0.25, abr: sub(16, 3)[0] - 0.2,
    boca: at(17), ant: at(18), volta: at(19), empurra: wt(19, 'Volte') - 0.1, fim: LIMITES[2],
  };

  // ================================================================ 7. a pessoa de hoje na porta da igreja
  // (a) de longe: chega à porta e para
  function scIgreja(t) {
    const t0 = T.ig, anda = E.inOut(prog(t, t0, t0 + 1.2)), x = lerp(560, 840, anda);
    let s = igreja(t);
    s += pessoa(t, { x, y: 905, s: 0.62, walk: anda < 1 ? t * 9 : null, olha: [0.2, -0.3], brow: [[-0.3, 0.2], [-0.3, 0.2]] }).tudo;
    s += escuro(960, 600, 1100, '#06060F', 0.4, 0.4);
    return O(V(s, 960, 560, lerp(1.0, 1.08, prog(t, t0, T.mao))), { vig: 1.3 });
  }
  // (b) a mão na maçaneta, que não gira
  function scMao(t) {
    const t0 = T.mao, k = E.out(prog(t, t0, t0 + 0.7)), hes = Math.sin(prog(t, t0 + 0.9, T.rosto) * PI * 3) * 0.06;
    let s = igreja(t);
    s += pessoa(t, { x: 720, y: 905, s: 0.95, k: clamp(k - hes), olha: [0.7, 0.2], brow: [[-0.6, 0.5], [-0.6, 0.5]], armR: { to: lerp2([96, -150], [228, -260], clamp(k - hes)), hand: 'open' } }).tudo;
    s += escuro(935, 660, 700, '#06060F', 0.45, 0.3);
    return O(V(s, 900, 620, lerp(1.7, 1.9, prog(t, t0, T.rosto))), { vig: 1.4 });
  }
  // (c) o rosto, de perto: olha para baixo, a luz da fresta no rosto
  function scRostoHoje(t) {
    const t0 = T.rosto, baixa = E.inOut(prog(t, wt(7, 'vergonha') - 0.2, wt(7, 'vergonha') + 0.5));
    let s = igreja(t);
    s += pessoa(t, { x: 900, y: 905, s: 1.25, k: 0.9, tilt: lerp(-3, 6, baixa), hy: 8 * baixa, olha: lerp2([0.6, 0], [0.1, 0.95], baixa), brow: [[-0.8, 0.6], [-0.8, 0.6]], curve: -0.5, lid: lerp(0.2, 0.5, baixa), armR: { to: [228, -260], hand: 'open' } }).tudo;
    s += `<rect x="955" y="0" width="14" height="1100" fill="#FFE7B0" opacity="0.25"/>`;
    s += escuro(960, 400, 800, '#06060F', 0.5, 0.25);
    return O(V(s, 900, 420, lerp(2.1, 2.3, prog(t, t0, T.jes))), { vig: 1.5 });
  }

  // ================================================================ 8. Jesus contando
  function scJesus(t) {
    const t0 = T.jes;
    let s = ceu('tarde', t, { solX: 1650, solY: 260 }) + hills(640, 50, 0.003, 41, '#D8BE98', 0, -600, 2520) + chaoTerra(780, '#CDB088', -600, 2520, 41);
    s += `<path d="M -600 640 C 0 600 600 680 1200 640 C 1700 610 2200 660 2520 640 L 2520 790 L -600 790 Z" fill="#C2A47C" opacity="0.6"/>`;
    // quem ouve: os de perto (cobradores e "pecadores") e, de lado, os religiosos
    const ouv = [[360, 0], [560, 1], [210, 2], [1520, 0], [1700, 1]];
    ouv.forEach(([x, i], k) => { const rel = k >= 3; s += fig({ x, y: 900 + (k % 2) * 16, s: 0.62, c: rel ? RELIGIOSO(i) : PECADOR(i), t, flip: !rel, face: { look: [rel ? -0.9 : 0.9, 0], blink: piscar(t, k), brow: rel ? [[0.6, 0], [0.6, 0]] : [[0, 0.3], [0, 0.3]], curve: rel ? -0.3 : 0.2 }, armL: rel ? { to: [-40, -200] } : undefined, armR: rel ? { to: [40, -200] } : undefined }).tudo; });
    const gest = Math.sin(t * 2.6) * 0.5 + 0.5;
    s += fig({ x: 1000, y: 920, s: 0.86, c: JESUS, t, lean: Math.sin(t * 1.3) * 1.5, face: { look: [-0.4, 0], open: bocaDe(t, 8), blink: piscar(t, 1.3), curve: 0.25, brow: [[-0.1, 0.2], [-0.1, 0.2]] },
      armR: { to: [lerp(150, 230, gest), lerp(-230, -300, gest)], hand: 'open' }, armL: { to: [-130, -170], hand: 'open' } }).tudo;
    return O(V(s, 960, 560, lerp(1.0, 1.06, prog(t, t0, T.her))));
  }

  // ================================================================ 9. "Pai, quero a minha parte da herança"
  function quintal(t, o = {}) {
    let s = ceu('dia', t) + hills(640, 60, 0.003, 17, '#C9C7A0', 0, -900, 2820) + chaoTerra(800, '#D9BE90', -900, 2820, 17);
    s += casaPai(1250, 800, 1, t, o);
    s += muro(-900, 650, 540, 800, { base: '#CDB48A', line: '#8A7050' }, 77, 50) + `<path d="M -900 650 L 540 650 L 540 800" fill="none" ${stk(6)}/>`;
    return s;
  }
  // (a) o filho chega no pai
  function scHeranca(t) {
    const t0 = T.her, anda = E.inOut(prog(t, t0, t0 + 1.1)), x = lerp(420, 760, anda);
    let s = quintal(t);
    s += fig({ x: 1060, y: 905, s: 0.8, c: PAI, t, face: { look: [-0.7, 0], blink: piscar(t, 2), curve: 0.3 }, armL: { to: [-110, -150] }, armR: { to: [110, -150] } }).tudo;
    s += filho({ x, y: 910, s: 0.8, t, walk: anda < 1 ? t * 10 : null, face: { look: [0.8, 0], blink: piscar(t, 0.4), open: falar(t, wt(9, 'disse') - 0.05, wt(9, 'disse') + 0.25) }, armR: anda >= 1 ? { to: [150, -200], hand: 'open' } : undefined }).tudo;
    return O(V(s, 900, 560, lerp(1.0, 1.08, prog(t, t0, T.herC))));
  }
  // (b) de perto: a mão aberta; o rosto do pai cai
  function scHerancaC(t) {
    const t0 = T.herC, cai = E.inOut(prog(t, wt(9, 'herança') - 0.1, wt(9, 'herança') + 0.6));
    let s = quintal(t);
    s += fig({ x: 1080, y: 905, s: 1.2, c: PAI, t, tilt: 4 * cai, hy: 6 * cai, face: { look: [-0.6, lerp(0, 0.4, cai)], blink: piscar(t, 2), curve: lerp(0.2, -0.45, cai), brow: [[lerp(0, -0.7, cai), lerp(0, 0.5, cai)], [lerp(0, -0.7, cai), lerp(0, 0.5, cai)]], lid: 0.3 * cai } }).tudo;
    s += filho({ x: 720, y: 910, s: 1.2, t, face: { look: [0.6, -0.2], blink: piscar(t, 0.4), open: falar(t, seg(9), fim(9)), brow: [[0.2, 0], [0.2, 0]], curve: 0.1 }, armR: { to: [210, -240], hand: 'open' } }).tudo;
    return O(V(s, 900, 470, lerp(1.6, 1.75, prog(t, t0, T.bol))), { vig: 1.2 });
  }

  // ================================================================ 10. pegou tudo, foi, gastou tudo
  // (a) a bolsa de moedas passa da mão do pai para a do filho
  function scBolsa(t) {
    const t0 = T.bol, k = E.inOut(prog(t, t0 + 0.2, t0 + 1.1));
    let s = quintal(t);
    const bolsa = (x, y) => bolsaMoedas(x, y + 60, 0.9, t, 0);
    s += fig({ x: 1090, y: 905, s: 1.15, c: PAI, t, face: { look: [-0.7, 0.2], blink: piscar(t, 2), curve: -0.4, brow: [[-0.7, 0.4], [-0.7, 0.4]], lid: 0.3 }, armL: { to: lerp2([-200, -220], [-150, -150], k), hand: 'open', prop: k < 0.55 ? bolsa : null } }).tudo;
    s += filho({ x: 730, y: 910, s: 1.15, t, face: { look: [0.7, 0.3], blink: piscar(t, 0.4), curve: lerp(0.1, 0.6, k), eyes: k > 0.7 ? 'feliz' : undefined }, armR: { to: lerp2([210, -230], [110, -170], k), hand: 'open', prop: k >= 0.55 ? bolsa : null } }).tudo;
    return O(V(s, 900, 560, lerp(1.45, 1.55, prog(t, t0, T.par))));
  }
  // (b) a partida: o filho vai embora pela estrada; o pai fica na porta
  function scPartida(t) {
    const t0 = T.par, u = t - t0;
    let s = ceu('tarde', t, { solX: 300, solY: 300 }) + hills(620, 70, 0.0024, 23, '#D2B488', 0, -900, 2820) + hills(700, 40, 0.004, 29, '#C9A87A', 0, -900, 2820) + chaoTerra(800, '#D9BE90', -900, 2820, 23);
    // a estrada que vai para o horizonte à esquerda
    s += `<path d="M 700 1480 C 600 1100 360 900 120 820 C 0 790 -200 780 -400 776 L -380 770 C -150 772 60 780 160 800 C 420 860 760 1080 1100 1480 Z" fill="#E6D2AC" ${stk(5)}/>`;
    s += casaPai(1520, 820, 0.75, t, { porta: 1 });
    s += fig({ x: 1410, y: 830, s: 0.42, c: PAI, t, face: { look: [-1, 0], curve: -0.4, brow: [[-0.6, 0.4], [-0.6, 0.4]] }, armR: { to: [100, -220], hand: 'open' } }).tudo;
    const p = prog(t, t0, T.gas), x = lerp(780, 260, p), y = lerp(1000, 830, p), sc = lerp(0.62, 0.36, p);
    s += filho({ x, y, s: sc, t, flip: true, walk: t * 9, lean: -4, face: { look: [-1, 0], curve: 0.4 }, armR: { to: [130, -230], hand: 'fist', prop: (hx, hy) => bolsaMoedas(hx, hy + 40, 0.5, t, 0) } }).tudo;
    return O(V(s, 900, 620, lerp(1.0, 1.05, u / 2)));
  }
  // (c) gastou tudo: noite de festa na região distante, moedas voando
  function scGasta(t) {
    const t0 = T.gas, u = t - t0;
    let s = ceu('noite', t, { luaX: 1600, luaY: 120, seed: 5 });
    s += rect(-600, 780, 3200, 900, '#3A2A36') + `<line x1="-600" y1="780" x2="2600" y2="780" ${stk(6)}/>`;
    // lanternas penduradas e a luz quente
    for (let i = 0; i < 9; i++) { const x = -200 + i * 300, y = 220 + Math.sin(i * 1.7) * 30 + Math.sin(t * 2 + i) * 6; s += `<path d="M ${x - 150} ${y - 40} Q ${x} ${y + 30} ${x + 150} ${y - 40}" fill="none" stroke="#2A1C20" stroke-width="4"/>` + glow(x, y, 120, 0.55) + `<circle cx="${x}" cy="${y}" r="18" fill="${['#FFB43C', '#FF7A5A', '#FFE27A'][i % 3]}" ${stk(4)}/>`; }
    // os que dançam em volta, em silhueta
    s += SIL(multidao(t, { x0: -300, x1: 2200, y0: 760, y1: 820, fileiras: 2, n: 10, s0: 0.45, s1: 0.6, c: PECADOR, seed: 51, bracos: (i, tt) => 0.4 + 0.5 * Math.abs(Math.sin(tt * 5 + i)), pula: 18 }));
    // a mesa com taças
    s += `<rect x="1180" y="760" width="520" height="40" rx="10" fill="#6A4A3A" ${stk(6)}/>` + tacaSvg(1260, 760, 1) + tacaSvg(1420, 760, 1) + paoSvg(1580, 750, 1) + jarroSvg(1650, 760, 0.8);
    const dan = Math.sin(t * 7);
    s += filho({ x: 900, y: 905, s: 0.95, t, lean: dan * 4, bob: -Math.abs(dan) * 12, face: { eyes: 'feliz', open: 0.4 + 0.3 * Math.abs(dan), curve: 0.8, mw: 30 },
      armL: { to: [-170 + dan * 30, -380], hand: 'open', prop: (hx, hy) => tacaSvg(hx, hy - 10, 0.8) }, armR: { to: [200, -300 - dan * 40], hand: 'open' } }).tudo;
    s += moedasVoando(1060, 560, t, t0 + 0.1, 9) + moedasVoando(800, 520, t, t0 + 0.5, 7);
    s += escuro(960, 520, 1100, '#0A0612', 0.4, 0.4);
    return O(V(s, 960, 540, lerp(1.05, 1.15, prog(t, t0, T.vaz)), [Math.sin(t * 7) * 3, 0]), { vig: 1.35 });
  }

  // ================================================================ 11. a fome e os porcos
  // (a) a bolsa vazia: sacode e cai uma moeda só
  function scVazia(t) {
    const t0 = T.vaz, sac = Math.sin(t * 22) * prog(t, t0, t0 + 0.3) * (1 - prog(t, t0 + 0.7, t0 + 0.8));
    let s = `<rect x="-600" y="-500" width="3200" height="2100" fill="#2A1E1E"/>` + glow(960, 400, 700, 0.35);
    s += filho({ x: 960, y: 1040, s: 1.5, t, c: FILHO, face: { look: [0, 0.6], wide: 0.4, brow: [[-0.7, 0.6], [-0.7, 0.6]], curve: -0.4, open: 0.2 },
      armR: { to: [190 + sac * 20, -330], hand: 'fist', prop: (hx, hy) => G(hx, hy + 90, 1, bolsaMoedas(0, 0, 1.1, t, 0), sac * 20) } }).tudo;
    const cai = prog(t, t0 + 0.75, t0 + 1.2);
    if (cai > 0 && cai < 1) s += moeda(1060, lerp(640, 1000, cai * cai), 1.2, 0.4);
    return O(V(s, 960, 520, 1.05));
  }
  // (b) a fome grande: chão rachado, sol forte, árvore seca; ele caminha curvado, já em trapos
  function scFome(t) {
    const t0 = T.fom, u = t - t0;
    let s = `<rect x="-600" y="-500" width="3200" height="2100" fill="url(#b2Seca)"/>` + glow(1500, 230, 500, 0.7, 'jzGlowW') + `<circle cx="1500" cy="230" r="80" fill="#FFF6D6"/>`;
    s += hills(660, 40, 0.003, 61, '#E2C08A', 0, -900, 2820) + chaoTerra(780, '#D7B27A', -900, 2820, 61, { seco: true, n: 50 });
    s += `<path d="M 300 780 C 290 700 320 620 300 540 M 300 620 L 220 560 M 310 580 L 390 520 M 300 540 L 260 470" fill="none" ${stk(18)}/><path d="M 300 780 C 290 700 320 620 300 540 M 300 620 L 220 560 M 310 580 L 390 520 M 300 540 L 260 470" fill="none" stroke="#7A5A3A" stroke-width="9" stroke-linecap="round"/>`;
    s += `<g filter="url(#jzBlurH)" opacity="0.25">${rect(-600, 700, 3200, 60, '#FFFFFF')}</g>`;
    const x = lerp(700, 1150, prog(t, t0, T.chi));
    s += fig({ x, y: 910, s: 0.8, c: FILHO_TRAPO, t, walk: t * 6, lean: 8, tilt: 6, face: { look: [0.4, 0.6], lid: 0.45, brow: [[-0.6, 0.4], [-0.6, 0.4]], curve: -0.4, sweat: true }, armL: { to: [-40, -150] }, armR: { to: [40, -150] } }).tudo;
    return O(V(s, 960, 560, lerp(1.0, 1.05, u / 1.3)), { vig: 1.2 });
  }
  // (c) o chiqueiro, de longe: cerca, lama, porcos; ele lá dentro com um cajado
  function scChiqueiro(t) {
    const t0 = T.chi, u = t - t0;
    let s = ceu('dia', t, { nuvens: false }) + OP(0.6, `<rect x="-600" y="-500" width="3200" height="2100" fill="url(#b2Seca)"/>`) + hills(620, 50, 0.003, 63, '#D6B884', 0, -900, 2820) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += `<ellipse cx="960" cy="900" rx="900" ry="110" fill="#7A6044" opacity="0.7"/>`;
    s += porcada(t, 300, 900, 4, 1) + porcada(t, 1260, 930, 3, 1);
    s += fig({ x: 1060, y: 880, s: 0.62, c: FILHO_TRAPO, t, tilt: 6, face: { look: [-0.6, 0.6], lid: 0.5, brow: [[-0.5, 0.3], [-0.5, 0.3]], curve: -0.45 }, armR: { to: [120, -200], hand: 'fist', prop: (hx, hy) => `<line x1="${f1(hx + 20)}" y1="${f1(hy - 240)}" x2="${f1(hx - 10)}" y2="${f1(hy + 230)}" ${stk(14)}/><line x1="${f1(hx + 20)}" y1="${f1(hy - 240)}" x2="${f1(hx - 10)}" y2="${f1(hy + 230)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>` } }).tudo;
    s += cerca(-500, 2400, 1010, 170);
    return O(V(s, 960, 600, lerp(1.0, 1.08, prog(t, t0, T.von))));
  }
  // (d) a vontade de comer a comida dos porcos: o cocho, ele olhando
  function scVontade(t) {
    const t0 = T.von;
    let s = ceu('dia', t, { nuvens: false }) + OP(0.6, `<rect x="-600" y="-500" width="3200" height="2100" fill="url(#b2Seca)"/>`) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += cocho(1150, 950, 1.3) + porco(1420, 960, 1.1, t, -1) + porco(900, 990, 1, t, 1);
    s += fig({ x: 760, y: 920, s: 1.25, c: FILHO_TRAPO, t, tilt: 8, hy: 8, face: { look: [0.8, 0.8], lid: 0.35, brow: [[-0.8, 0.6], [-0.8, 0.6]], open: 0.15 + 0.1 * Math.sin(t * 3), curve: -0.3, sweat: true }, armL: { to: [-30, -170] }, armR: { to: [60, -170] } }).tudo;
    return O(V(s, 1000, 600, lerp(1.4, 1.55, prog(t, t0, T.nin))), { vig: 1.2 });
  }
  // (e) ninguém dava nada: o dono passa de largo com um cesto de pão
  function scNinguem(t) {
    const t0 = T.nin, x = lerp(1250, 1800, prog(t, t0, T.cai));
    let s = ceu('tarde', t, { sol: false }) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += cerca(-500, 2400, 1000, 170);
    s += fig({ x: 700, y: 930, s: 1.0, c: FILHO_TRAPO, t, tilt: 4, face: { look: [0.9, 0], brow: [[-0.8, 0.6], [-0.8, 0.6]], curve: -0.4, lid: 0.3 }, armR: { to: [180, -250], hand: 'open' } }).tudo;
    s += fig({ x, y: 900, s: 0.9, c: SERVO(2), t, flip: true, walk: t * 8, face: { look: [0.8, 0], curve: -0.1 }, armL: { to: [-150, -280], hand: 'open', prop: (hx, hy) => paoSvg(hx, hy - 30, 1) + paoSvg(hx + 30, hy - 50, 0.9) } }).tudo;
    s += escuro(700, 500, 1100, '#2A1410', 0.35, 0.35);
    return O(V(s, 960, 580, lerp(1.1, 1.15, prog(t, t0, T.cai))), { vig: 1.3 });
  }

  // ================================================================ 12. caiu em si
  function scCaiEmSi(t) {
    const t0 = T.cai, tc = wt(12, 'caiu') - 0.05, acorda = E.out(prog(t, tc, tc + 0.35));
    let s = ceu('tarde', t, { solX: 1500, solY: 300 }) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true }) + cerca(-500, 2400, 1000, 170);
    s += glow(1000, 380, 600, 0.35 * acorda, 'jzGlowW');
    s += fig({ x: 960, y: 1000, s: 1.7, c: FILHO_TRAPO, t, tilt: lerp(6, 0, acorda), hy: lerp(8, -4, acorda),
      face: { look: [lerp(0.3, 0, acorda), lerp(0.7, -0.1, acorda)], lid: lerp(0.5, 0, acorda), wide: 0.5 * acorda, brow: [[lerp(-0.7, -0.2, acorda), lerp(0.4, 0.9, acorda)], [lerp(-0.7, -0.2, acorda), lerp(0.4, 0.9, acorda)]], curve: lerp(-0.4, 0, acorda), blink: t < tc ? piscar(t, 3) : 0 } }).tudo;
    return O(V(s, 960, 430, kf(t, [[t0, 1.25], [tc, 1.3], [tc + 0.3, 1.5, E.out], [T.ens, 1.55]])), { vig: 1.3 });
  }

  // ================================================================ 13. ensaia o discurso
  // (a) sentado na cerca, falando sozinho, contando nos dedos
  function scEnsaia(t) {
    const t0 = T.ens, fala = falar(t, sub(13, 1)[0], fim(13));
    let s = ceu('tarde', t, { solX: 300, solY: 330 }) + chaoTerra(760, '#B89A6A', -900, 2820, 63, { seco: true });
    s += cerca(-500, 2400, 990, 200);
    s += porcada(t, 1300, 1040, 3, 0.8);
    const g = Math.sin(t * 3.2);
    s += fig({ x: 820, y: 860, s: 1.0, c: FILHO_TRAPO, t, tilt: -3, face: { look: [0.4, -0.2], brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.2, open: fala * 0.8, blink: piscar(t, 1) },
      armR: { to: [130 + g * 20, -260 + g * 20], hand: 'open' }, armL: { to: [-130, -190] } }).tudo;
    return O(V(s, 900, 560, lerp(1.15, 1.25, prog(t, t0, T.ens2))));
  }
  // (b) de perto: "pequei" (mão no peito) e "não sou mais digno" (olha para baixo)
  function scEnsaia2(t) {
    const t0 = T.ens2, peito = E.inOut(prog(t, wt(13, 'pequei') - 0.2, wt(13, 'pequei') + 0.3)), baixa = E.inOut(prog(t, wt(13, 'Não') - 0.2, wt(13, 'Não') + 0.5));
    let s = ceu('tarde', t, { solX: 300, solY: 330 }) + cerca(-500, 2400, 990, 200);
    s += fig({ x: 900, y: 1000, s: 1.7, c: FILHO_TRAPO, t, tilt: 6 * baixa, hy: 6 * baixa, face: { look: [0.2, lerp(0, 0.8, baixa)], brow: [[-0.8, 0.6], [-0.8, 0.6]], curve: -0.4, lid: 0.35 * baixa, open: falar(t, sub(13, 2)[0], fim(13)) * 0.8, blink: piscar(t, 1) },
      armR: { to: lerp2([110, -150], [20, -270], peito), hand: 'open' }, armL: { to: [-110, -150] } }).tudo;
    s += gota(960, 400, 1.2, 0.8 * baixa);
    return O(V(s, 900, 420, lerp(1.55, 1.65, prog(t, t0, T.verg))), { vig: 1.3 });
  }

  // ================================================================ 14. a vergonha toda ali: anda pela estrada, cabeça baixa
  function estradaVolta(t, o = {}) {
    let s = (o.ceu || ceu('tarde', t, { solX: 1500, solY: 380 })) + hills(600, 70, 0.0024, 71, '#D2B488', 0, -900, 2820) + hills(680, 40, 0.004, 73, '#C9A87A', 0, -900, 2820) + chaoTerra(780, '#D9BE90', -900, 2820, 71);
    s += `<path d="M 1100 1480 C 1000 1100 760 900 520 820 C 400 790 200 780 0 776 L 20 770 C 250 772 460 780 560 800 C 820 860 1160 1080 1500 1480 Z" fill="#E6D2AC" ${stk(5)}/>`;
    return s;
  }
  function scVergonha(t) {
    const t0 = T.verg, x = lerp(560, 860, prog(t, t0, T.ord));
    let s = estradaVolta(t);
    s += fig({ x, y: 920, s: 0.95, c: FILHO_TRAPO, t, walk: t * 6, tilt: 8, hy: 10, face: { look: [0.3, 0.9], lid: 0.5, brow: [[-0.8, 0.5], [-0.8, 0.5]], curve: -0.4, open: falar(t, seg(14), fim(14)) * 0.3 }, armL: { to: [-60, -150] }, armR: { to: [60, -150] } }).tudo;
    return O(V(s, 900, 560, lerp(1.2, 1.3, prog(t, t0, T.ord))));
  }

  // ================================================================ 15. "a ordem do que acontece quando ele chega": de longe, a estrada até a casa
  function scOrdem(t) {
    const t0 = T.ord;
    let s = estradaVolta(t, { ceu: ceu('tarde', t, { solX: 300, solY: 380 }) });
    s += casaPai(1450, 790, 0.6, t);
    const x = lerp(120, 200, prog(t, t0, T.ve));
    s += fig({ x, y: 790, s: 0.22, c: FILHO_TRAPO, t, walk: t * 6, tilt: 8, flip: true }).tudo;
    return O(V(s, lerp(700, 960, E.inOut(prog(t, t0, T.ve))), 600, 1.0));
  }

  // ================================================================ 16. o pai vê de longe, corre, abraça e beija
  // (a) o pai na porta, a mão na testa; no "viu", os olhos se abrem
  function scPaiVe(t) {
    const t0 = T.ve, tv = wt(16, 'viu') - 0.05, ve = E.out(prog(t, tv, tv + 0.3)), comp = E.inOut(prog(t, wt(16, 'compaixão') - 0.2, wt(16, 'compaixão') + 0.5));
    let s = quintal(t, { porta: 1 });
    s += fig({ x: 1000, y: 920, s: 1.35, c: PAI, t, tilt: -3, hy: -4 * ve, face: { look: [-0.9, -0.1], wide: 0.6 * ve - 0.3 * comp, brow: [[lerp(-0.1, -0.6, comp), lerp(0.2, 0.8, ve)], [lerp(-0.1, -0.6, comp), lerp(0.2, 0.8, ve)]], curve: lerp(-0.2, 0.3, comp), open: 0.25 * ve * (1 - comp), blink: t < tv ? piscar(t, 2) : 0 },
      armR: { to: lerp2([-40, -430], [110, -160], ve), hand: 'open' }, armL: { to: [-110, -150] } }).tudo;
    s += gota(1040, 430, 1.1, 0.8 * comp);
    return O(V(s, 980, 400, kf(t, [[t0, 1.6], [tv, 1.65], [tv + 0.3, 1.85, E.out], [T.cor, 1.9]])), { vig: 1.2 });
  }
  // (b) a corrida: o pai corre pela estrada, a câmera vai junto; ao fundo o filho chegando
  function scCorre(t) {
    const t0 = T.cor, u = t - t0, ph = t * 15;
    let s = estradaVolta(t, { ceu: ceu('tarde', t, { solX: 300, solY: 380 }) });
    const px = lerp(1250, 700, E.inOut(prog(t, t0, T.abr + 0.2))), fx = 520;
    s += fig({ x: fx, y: 850, s: 0.55, c: FILHO_TRAPO, t, walk: t * 5, tilt: 8, flip: false, face: { look: [0.9, 0], wide: 0.4 * prog(t, t0 + 0.5, t0 + 1), brow: [[-0.6, 0.6], [-0.6, 0.6]] } }).tudo;
    s += rastro(px + 70, 920, t, { n: 7, len: 300, s: 0.6, rate: 2.4, c: '#C2A47C' });
    s += fig({ x: px, y: 900, s: 0.9, c: PAI, t, flip: true, walk: ph, legs: ph, lean: -11, cloakWind: 0.4, tilt: 3, face: { look: [-1, 0], eyes: 'feliz', open: 0.35, curve: 0.6, brow: [[-0.4, 0.8], [-0.4, 0.8]] },
      armL: { to: [-96 + 30 * Math.sin(ph), -210 - 44 * Math.sin(ph)], hand: 'open' }, armR: { to: [96 + 30 * Math.sin(ph), -210 + 44 * Math.sin(ph)], hand: 'open' } }).tudo;
    s += riscos(t, { seed: 6, n: 7, y0: 380, y1: 900, sp: -1400, c: '#FFF4DA', op: 0.25 });
    return O(V(s, lerp(px - 60, 740, prog(t, t0, T.abr)), 600, lerp(1.25, 1.35, prog(t, t0, T.abr)), [Math.sin(ph * 2) * 3, 0]));
  }
  // (c) o abraço e o beijo: o pai chega, os dois se abraçam; a câmera gira devagar e a luz da tarde aquece
  function abraco(t, o = {}) {
    const k = o.k ?? 1, bj = o.beijo || 0, x0 = o.x || 960, y = o.y || 920, sc = o.s || 1.25;
    const fs = { x: x0 - lerp(170, 95, k), y: y + 6, s: sc * 0.96, c: FILHO_TRAPO, t, lean: 6 * k, tilt: lerp(0, 14, k), hx: 12 * k, flip: false,
      face: { look: [0.8, 0.2], blink: o.olhosF ? 1 : piscar(t, 3), brow: [[-0.8, 0.7], [-0.8, 0.7]], curve: o.curveF ?? -0.3, lid: 0.3, open: o.bocaF || 0 },
      armR: { to: lerp2([110, -150], [175, -285], k), hand: 'open' }, armL: { to: lerp2([-110, -150], [-60, -190], k), hand: 'open' } };
    const ps = { x: x0 + lerp(220, 70, k), y, s: sc, c: PAI, t, lean: -6 * k, tilt: lerp(0, -12, k) - 6 * bj, hx: -14 * k - 16 * bj,
      face: { eyes: k > 0.6 ? 'feliz' : undefined, curve: 0.6, brow: [[-0.5, 0.8], [-0.5, 0.8]], open: 0.15 * k },
      armL: { to: lerp2([-110, -150], [-205, -280], k), hand: 'open' }, armR: { to: lerp2([110, -150], [-30, -200], k), hand: 'open' } };
    const F = fig(fs), P = fig(ps);
    const tx = fs.x + 12 * k * fs.s - 40 * fs.s, ty = y - 372 * fs.s;
    return F.sombra + P.sombra + P.tras + F.tras + P.pes + F.pes + P.corpo + P.bracoR + P.cabeca + F.corpo + F.bracoL + F.cabeca + F.bracoR + P.bracoL + gota(tx, ty, 1.2 * sc, o.lagrima || 0);
  }
  function scAbraco(t) {
    const t0 = T.abr, k = EZ.over(prog(t, t0, t0 + 0.5)), bj = E.inOut(prog(t, wt(16, 'beijou') - 0.15, wt(16, 'beijou') + 0.35)) * (1 - E.inOut(prog(t, wt(16, 'beijou') + 0.8, wt(16, 'beijou') + 1.4)));
    let s = estradaVolta(t, { ceu: gradV([[0, '#E79A62'], [0.55, '#F5C98C'], [1, '#FBE7C4']]) });
    s += glow(960, 520, 900, 0.5 + 0.2 * k, 'jzGlowW');
    s += abraco(t, { k, beijo: bj, lagrima: prog(t, t0 + 0.8, t0 + 1.4), olhosF: k > 0.8 });
    s += ciscos(t, 400, 200, 1200, 600, 16, 21);
    return O(V(s, 960, 520, kf(t, [[t0, 1.15], [t0 + 0.4, 1.35, EZ.snap], [T.boca, 1.55]]), tremor(t, t0 + 0.32, 10, 0.3)), { vig: 1.1 });
  }

  // ================================================================ 17. só depois disso o filho abre a boca
  function scBoca(t) {
    const t0 = T.boca, tb = wt(17, 'abre') - 0.1, ab = E.out(prog(t, tb, tb + 0.3));
    let s = gradV([[0, '#E79A62'], [0.55, '#F5C98C'], [1, '#FBE7C4']]) + glow(960, 400, 800, 0.6, 'jzGlowW');
    s += abraco(t, { k: 1, s: 2.1, y: 1240, curveF: -0.1, bocaF: 0.35 * ab * (0.6 + 0.4 * Math.abs(Math.sin(t * 9))), lagrima: 1 });
    return O(V(s, 940, 360, lerp(1.0, 1.06, prog(t, t0, T.ant))), { vig: 1.2 });
  }

  // ================================================================ 18. o abraço veio antes do discurso: de longe, no pôr do sol
  function scAntes(t) {
    const t0 = T.ant;
    let s = gradV([[0, '#C9705A'], [0.5, '#F0B07A'], [1, '#F8DDB0']]) + glow(960, 640, 700, 0.8, 'jzGlowW') + `<circle cx="960" cy="640" r="110" fill="#FFF3D0"/>`;
    s += hills(700, 50, 0.003, 81, '#8A5A4A', 0, -900, 2820) + rect(-900, 780, 3800, 900, '#6A4038') + `<line x1="-900" y1="780" x2="2900" y2="780" ${stk(5)}/>`;
    s += SIL(abraco(t, { k: 1, s: 0.75, y: 800 }));
    return O(V(s, 960, 600, lerp(1.0, 1.12, prog(t, t0, T.volta))), { vig: 1.2 });
  }

  // ================================================================ 19. volte mesmo com vergonha: a pessoa de hoje empurra a porta
  function scVolta(t) {
    const t0 = T.volta, te = T.empurra, abre = E.inOut(prog(t, te, te + 1.1)), entra = E.inOut(prog(t, te + 0.8, T.fim));
    let s = igreja(t, { abre });
    s += pessoa(t, { x: lerp(820, 1010, entra), y: 905 - 12 * entra, s: lerp(0.95, 0.85, entra), k: 1, walk: entra > 0 && entra < 1 ? t * 8 : null,
      olha: [lerp(0.6, 0.9, abre), lerp(0.4, -0.1, abre)], brow: [[lerp(-0.6, -0.2, abre), lerp(0.4, 0.6, abre)], [lerp(-0.6, -0.2, abre), lerp(0.4, 0.6, abre)]], curve: lerp(-0.35, 0.1, abre), lid: lerp(0.3, 0, abre),
      armR: { to: lerp2([200, -250], [250, -230], abre), hand: 'open' } }).tudo;
    s += escuro(1060, 640, 1200, '#06060F', 0.45 * (1 - 0.6 * abre), 0.3);
    return O(V(s, lerp(880, 980, abre), 600, lerp(1.45, 1.25, abre)), { vig: 1.3 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.cap, b: T.ig, f: (t) => capitulo(t, at(6), 1, 'Tenho vergonha | de voltar'), ref: null, cut: true, dark: true },
    { a: T.ig, b: T.mao, f: scIgreja, ref: null, cut: true, dark: true },
    { a: T.mao, b: T.rosto, f: scMao, ref: null, cut: true, dark: true },
    { a: T.rosto, b: T.jes, f: scRostoHoje, ref: null, cut: true, dark: true },
    { a: T.jes, b: T.her, f: scJesus, ref: 'Lucas 15:1-3', cut: true },
    { a: T.her, b: T.herC, f: scHeranca, ref: 'Lucas 15:11-12', cut: true },
    { a: T.herC, b: T.bol, f: scHerancaC, ref: null, cut: true },
    { a: T.bol, b: T.par, f: scBolsa, ref: null, cut: true },
    { a: T.par, b: T.gas, f: scPartida, ref: 'Lucas 15:13', cut: true },
    { a: T.gas, b: T.vaz, f: scGasta, ref: null, cut: true, dark: true },
    { a: T.vaz, b: T.fom, f: scVazia, ref: 'Lucas 15:14-16', cut: true, dark: true },
    { a: T.fom, b: T.chi, f: scFome, ref: null, cut: true },
    { a: T.chi, b: T.von, f: scChiqueiro, ref: null, cut: true },
    { a: T.von, b: T.nin, f: scVontade, ref: null, cut: true },
    { a: T.nin, b: T.cai, f: scNinguem, ref: null, cut: true },
    { a: T.cai, b: T.ens, f: scCaiEmSi, ref: 'Lucas 15:17', cut: true },
    { a: T.ens, b: T.ens2, f: scEnsaia, ref: 'Lucas 15:18-19', cut: true },
    { a: T.ens2, b: T.verg, f: scEnsaia2, ref: null, cut: true },
    { a: T.verg, b: T.ord, f: scVergonha, ref: null, cut: true },
    { a: T.ord, b: T.ve, f: scOrdem, ref: null, cut: true },
    { a: T.ve, b: T.cor, f: scPaiVe, ref: 'Lucas 15:20', cut: true },
    { a: T.cor, b: T.abr, f: scCorre, ref: null, cut: true },
    { a: T.abr, b: T.boca, f: scAbraco, ref: null, cut: true },
    { a: T.boca, b: T.ant, f: scBoca, ref: 'Lucas 15:21', cut: true },
    { a: T.ant, b: T.volta, f: scAntes, ref: null, cut: true },
    { a: T.volta, b: T.fim, f: scVolta, ref: null, cut: true, dark: true },
  ];
  const som = [
    [at(6) + 0.3, 'tambor', 0.55],
    [T.ig, 'grilos', 0.3, 7.6], [T.ig + 0.1, 'passos_b', 0.35], [T.mao + 0.6, 'pano', 0.3], [wt(7, 'vergonha') - 0.1, 'coracao', 0.45],
    [T.jes, 'brisa', 0.3, 3.5], [T.jes + 0.2, 'whoosh2', 0.25],
    [T.her, 'passaros', 0.3, 4.5], [T.her + 0.1, 'passos_terra', 0.35], [wt(9, 'herança') - 0.05, 'coracao', 0.35],
    [T.bol + 0.5, 'moedas', 0.55], [T.par, 'passos_terra', 0.35], [T.par, 'vento_a', 0.25, 1.5],
    [T.gas, 'festa', 0.5, 1.6], [T.gas + 0.1, 'moedas', 0.5], [T.gas + 0.5, 'taca', 0.45],
    [T.vaz, 'moedas', 0.35], [T.vaz + 0.8, 'moeda_cai', 0.55], [T.fom, 'vento_a', 0.4, 1.4],
    [T.chi, 'porcos', 0.5, 3.2], [T.chi, 'corvos', 0.3], [T.von + 0.2, 'porcos', 0.35], [T.nin, 'passos_terra', 0.35],
    [wt(12, 'caiu') - 0.05, 'ceu_abre', 0.45], [wt(12, 'caiu'), 'coracao', 0.5],
    [T.ens, 'brisa', 0.25, 4.3], [wt(13, 'pequei') - 0.1, 'pano', 0.3], [T.verg, 'passos_terra', 0.35],
    [T.ord, 'vento_a', 0.3, 2.6], [wt(16, 'viu') - 0.05, 'whoosh2', 0.4], [T.cor, 'corrida', 0.6], [T.cor + 0.6, 'riser', 0.35],
    [T.abr + 0.3, 'pano', 0.55], [T.abr + 0.3, 'coracao', 0.6], [T.abr + 0.4, 'ceu_abre', 0.5],
    [T.ant, 'brisa', 0.3, 2.2], [T.volta, 'grilos', 0.25, 4.8], [T.empurra, 'porta', 0.6], [T.empurra + 0.3, 'ceu_abre', 0.45],
  ];
  return { cenas, som };
})();
