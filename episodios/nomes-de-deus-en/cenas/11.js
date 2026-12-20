// Bloco 11: o 7º nome, Hagar (parte 11 do roteiro, frases 87 a 103; Gênesis 16).
// A tenda de Abrão e Sarai; Hagar com o bebê ("antes dele, nasceu outro"); Sarai sem filhos; a serva egípcia; Sarai a
// entrega a Abrão; Hagar grávida, Sarai brava e ela foge; o deserto enorme; o caminho de Sur e o povo de "Que
// beberemos?" (outro tempo, em película); "minha serva", "sua serva"; a fonte e o Anjo do Senhor (figura de luz);
// "Hagar..." (ela levanta os olhos); Ismael, "porque o Senhor a ouviu" (as lágrimas); o cartão do 7º nome; Hagar junto
// à fonte, a luz quente e a câmera chegando no rosto dela.
const BLOCO_11 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

  // ---------------------------------------------------------------- luz e rosto (do piloto de 2026-12-16, cenas/_piloto.js)
  // Cada cena diz de onde vem a luz com luz(chave, contra): dois pontos no espaço da cena (o sol, o Anjo, a luz de
  // cima). O tarde() já põe as duas no sol dele; quem chama o deserto() direto, ou tem o Anjo, chama luz() depois.
  let LZ = { k: [1700, 330], r: [1700, 330] };
  const luz = (k, r = k) => { LZ = { k, r }; };
  // O volume de cada boneco, no espaço da cena: a silhueta desfocada e deslocada escurece com um tom frio o lado longe
  // da chave e clareia com um tom quente o lado dela (multiplicando a cor, para o preto da tinta e do cabelo não ficar cinza); um fio de luz por dentro do traço do lado da contraluz. L e R:
  // direções (unitárias) da cabeça para a chave e para a contraluz; sc: a escala do boneco (1 = o s 1,3 do piloto).
  const filtroLuz = (id, L, R, sc) => `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">` +
    `<feGaussianBlur in="SourceAlpha" stdDeviation="${f1(20 * sc)}" result="b"/>` +
    `<feOffset in="b" dx="${f1(30 * sc * L[0])}" dy="${f1(30 * sc * L[1])}" result="bs"/>` +
    `<feColorMatrix in="bs" type="matrix" values="0 0 0 0.5 0.5  0 0 0 0.56 0.44  0 0 0 0.32 0.68  0 0 0 0 1" result="M"/>` +
    `<feComposite in="M" in2="SourceAlpha" operator="in" result="M2"/>` +
    `<feBlend in="SourceGraphic" in2="M2" mode="multiply" result="sombra"/>` +
    `<feOffset in="b" dx="${f1(-27 * sc * L[0])}" dy="${f1(-27 * sc * L[1])}" result="bl"/>` +
    `<feColorMatrix in="bl" type="matrix" values="0 0 0 0 1  0 0 0 0 0.74  0 0 0 0 0.44  0 0 0 -0.26 0.26" result="H"/>` +
    `<feComposite in="H" in2="SourceAlpha" operator="in" result="H2"/>` +
    `<feMorphology in="SourceAlpha" operator="erode" radius="${f1(Math.max(1.5, 5 * sc))}" result="er"/>` +
    `<feOffset in="er" dx="${f1(-6 * sc * R[0])}" dy="${f1(-6 * sc * R[1])}" result="off"/>` +
    `<feComposite in="er" in2="off" operator="out" result="rimA"/>` +
    `<feGaussianBlur in="rimA" stdDeviation="${f1(1.3 * sc)}" result="rimB"/>` +
    `<feFlood flood-color="#FFB45C" flood-opacity="0.65"/><feComposite in2="rimB" operator="in" result="rim"/>` +
    `<feComposite in="sombra" in2="H2" operator="arithmetic" k1="1.1" k2="1" k3="0" k4="0" result="luz"/><feMerge><feMergeNode in="luz"/><feMergeNode in="rim"/></feMerge></filter>`;
  // o corpo e a cabeça (centro da cabeça em (hx, hy)), cada um no seu grupo com o filtro, para a cabeça ter volume próprio
  function volume(hx, hy, s, corpo, cabeca) {
    const dir = (p) => { const dx = p[0] - hx, dy = p[1] - hy, n = Math.hypot(dx, dy); return n < 1 ? [0, -1] : [dx / n, dy / n]; };
    const id = 'hgL' + (UID++);
    return `<defs>${filtroLuz(id, dir(LZ.k), dir(LZ.r), s / 1.3)}</defs><g filter="url(#${id})">${corpo}</g>` + (cabeca ? `<g filter="url(#${id})">${cabeca}</g>` : '');
  }
  // olhos vivos em todo rosto do bloco; molhado (0 a 1) junto com as lágrimas; na Hagar, o cabelo e os brincos balançam
  const viva = (o, mo = 0) => {
    const f = o.face || {}, t = o.t || 0, mexe = o.c === HAGAR ? { sway: Math.sin(t * 0.9) * 2.5 + 2, ear: Math.sin(t * 2.1) * 7 } : {};
    return { ...o, face: { olhos: 'vivos', ...mexe, ...f, molhado: Math.max(f.molhado || 0, mo) } };
  };
  // a cor da cena: sombras frias e altas luzes quentes, e a luz do sol (a contraluz) vazando na tela
  const GRADE = `<defs><linearGradient id="hgGrade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFAA60"/><stop offset="0.6" stop-color="#B08070"/><stop offset="1" stop-color="#4A4A70"/></linearGradient>` +
    `<radialGradient id="hgSol" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4D2" stop-opacity="1"/><stop offset="0.25" stop-color="#FFD58A" stop-opacity="0.75"/><stop offset="1" stop-color="#FF9A50" stop-opacity="0"/></radialGradient></defs>`;
  function fechar(s, cx, cy, z, vig = 1.2, por = '') {
    const px = 960 + (LZ.r[0] - cx) * z, py = 540 + (LZ.r[1] - cy) * z;
    return quadro(GRADE + olhar(s, cx, cy, z) + por + `<rect width="${W}" height="${H}" fill="url(#hgGrade)" opacity="0.22" style="mix-blend-mode:soft-light"/>` +
      `<circle cx="${f1(px)}" cy="${f1(py)}" r="900" fill="url(#hgSol)" opacity="0.2" style="mix-blend-mode:screen"/>`, { vig });
  }
  const bk = (a) => a && a.back, fr = (a) => a && a.front;
  // Abrão e Sarai de pé, com a luz (os braços da frente ficam embaixo da cabeça em todas as poses do bloco)
  function F(o) {
    o = viva(o);
    const L = fig(o), s = o.s || 1;
    const corpo = L.tras + L.pes + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo +
      (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '');
    return L.sombra + volume(o.x, o.y - 398 * s, s, corpo, L.cabeca);
  }
  // de costas, com a luz (corpo e nuca num grupo só)
  function costasL(o) {
    const C = costas(o), s = o.s || 1;
    return C.sombra + volume(o.x, o.y - 398 * s, s, C.tudo.slice(C.sombra.length), '');
  }
  // câmera por chaves: [[t, cx, cy, z, curva], ...] -> [cx, cy, z]
  const cmv = (t, K) => [1, 2, 3].map((j) => kf(t, K.map((k) => [k[0], k[j], k[4]])));
  // o mesmo transform que o fig usa para o corpo (pés em (0, 0)) e para a cabeça (centro em (0, 0))
  function noCorpo(o, inner) {
    const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})">${inner}</g></g>`;
  }
  const naCabeca = (o, inner) => noCorpo(o, `<g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g>`);
  // lágrimas (o boneco não tem): o olho molhado e um fio que escorre pela bochecha, com uma gota descendo. k: 0 a 1
  function lagrimas(o, k, t) {
    if (k <= 0.01) return '';
    const f = o.face || {}, lk = f.look || [0, 0], lx = lk[0] * 13, ly = lk[1] * 9, ey = -4 + (f.faceDy || 0) + ly;
    // nos olhos vivos o olho é maior e já tem a linha d'água (molhado): o fio sai de baixo da pálpebra de baixo
    const viv = f.olhos === 'vivos' && f.eyes !== 'feliz';
    let g = '';
    [-1, 1].forEach((sx, i) => {
      const ex = viv ? sx * 38 + lx * 0.35 : sx * 37 + lx, y0 = viv ? ey - ly * 0.35 + 19 + 7 * (f.wide || 0) : ey + 16, Lc = 34 + 46 * k;
      if (!viv) g += `<path d="M ${f1(ex - 13)} ${f1(ey + 13)} Q ${f1(ex)} ${f1(ey + 20)} ${f1(ex + 13)} ${f1(ey + 13)}" fill="none" stroke="#DDF2FF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.85 * k)}"/>`;
      g += `<path d="M ${f1(ex + sx * 6)} ${f1(y0)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round" opacity="${r3(0.35 * k)}"/>` +
        `<path d="M ${f1(ex + sx * 6)} ${f1(y0)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="#BFE6FF" stroke-width="6" stroke-linecap="round" opacity="${r3(0.9 * k)}"/>`;
      const p = (t * 0.75 + i * 0.47) % 1, gx = ex + sx * (6 + 6 * p), gy = y0 + 2 + p * (Lc + 16);
      g += `<path d="M ${f1(gx)} ${f1(gy - 13)} C ${f1(gx - 9)} ${f1(gy - 1)} ${f1(gx - 9)} ${f1(gy + 8)} ${f1(gx)} ${f1(gy + 8)} C ${f1(gx + 9)} ${f1(gy + 8)} ${f1(gx + 9)} ${f1(gy - 1)} ${f1(gx)} ${f1(gy - 13)} Z" fill="#BFE6FF" ${stk(3)} opacity="${r3(k * (1 - 0.7 * p))}"/>`;
    });
    return naCabeca(o, g);
  }
  // a barriga de grávida (Gn 16:4), no espaço do corpo: a túnica mais redonda embaixo da faixa
  function barriga(c, k) {
    if (k <= 0.01) return '';
    const rx = lerp(98, 126, k), ry = lerp(62, 86, k);
    return `<ellipse cx="0" cy="-124" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c.robe}" ${stk(6)}/>` +
      `<path d="M -70 -150 Q -30 -${f1(170 + 12 * k)} 34 -176" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.22"/>` +
      `<path d="M -118 -204 Q 0 -218 118 -204 L 116 -182 Q 0 -196 -116 -182 Z" fill="${c.sash}" ${stk(4)}/>`;
  }
  // o bebê enrolado no pano (Gn 16:15), no espaço do corpo (centro em (0, 0))
  const bebe = () => `<g transform="rotate(-12)"><ellipse cx="6" cy="0" rx="80" ry="40" fill="#EFE6D6" ${stk(6)}/>` +
    `<path d="M -20 -32 Q 10 -6 -2 34 M 30 -34 Q 50 0 40 36" fill="none" stroke="#C9BCA4" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-56" cy="-16" r="31" fill="${ISMAEL.skin}" ${stk(5)}/><path d="M -70 -18 q 5 -4 10 0 M -52 -18 q 5 -4 10 0" stroke="${C.d1}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
  // Hagar de pé, com as peças a mais: ex.barriga (0 a 1), ex.lagrimas (0 a 1), ex.colo (svg no espaço do corpo, entre o
  // corpo e os braços da frente)
  // (com a luz: o colo e os braços da frente entram no grupo do corpo, embaixo da cabeça)
  function figH(o, ex = {}) {
    o = viva(o, ex.lagrimas || 0);
    const L = fig(o), s = o.s || 1;
    const corpo = L.tras + L.pes + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo + (ex.barriga ? noCorpo(o, barriga(o.c, ex.barriga)) : '') +
      (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + (ex.colo ? noCorpo(o, ex.colo) : '') + (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '');
    return L.sombra + volume(o.x, o.y - 398 * s, s, corpo, L.cabeca) + (ex.lagrimas ? lagrimas(o, ex.lagrimas, o.t || 0) : '');
  }
  // sentada no chão (sentado do comum), com lágrimas
  function sitH(o, ex = {}) {
    o = viva(o, ex.lagrimas || 0);
    o = { ...o, face: { ...o.face, hairLen: 0.55 } }; // sentada, o cabelo para nas costas (não desce até o chão)
    const S = sentado(o), s = o.s || 1, oF = { ...o, y: o.y + 140 * s * (o.k ?? 1) };
    return S.sombra + volume(o.x, oF.y - 398 * s, s, S.corpo + S.joelhos + S.bracoL + S.bracoR, S.cabeca) + (ex.lagrimas ? lagrimas(oF, ex.lagrimas, o.t || 0) : '');
  }
  // rostos de Hagar
  const triste = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.55, 0.35], [-0.55, 0.35]], curve: -0.35, lid: 0.3, look: [0.2, 0.65], mw: 22, ...o });
  const calma = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.15, 0.2], [-0.15, 0.2]], curve: 0.25, mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.8 * k, 0.1], [0.8 * k, 0.1]], curve: -0.5 * k, lid: 0.12, ...o });
  // cenário do tempo de Abrão: o deserto à tarde, com a tenda
  // (e a luz da cena vem do sol dele)
  const tarde = (t, o = {}) => { const sx = o.solX ?? 1700, sy = o.solY ?? 330; luz([sx, sy]); return deserto(t, { hora: 'tarde', y: o.y ?? 600, seed: o.seed ?? 71, solX: sx, solY: sy, tufos: o.tufos ?? true, pedras: o.pedras ?? true }); };

  // ================================================================ tempos
  const tAntes = pw(87, 'before'), tOutro = pw(87, 'another');
  const tNao88 = pw(88, 'couldnt');
  const tUma89 = pw(89, 'an'), tHag89 = pw(89, 'hagar');
  const tAbr90 = pw(90, 'abram');
  const tGrav = pw(91, 'pregnant'), tE91 = pw(91, 'and'), tMal = pw(91, 'treated'), tFug = pw(91, 'ran');
  const tSoz = pw(92, 'alone'), tPelo = pw(92, 'through');
  const tMesmo = pw(93, 'same'), tMuito = pw(93, 'much'), tPovo = pw(93, 'nation'), tQue = pw(93, 'what');
  const tDet = pw(94, 'detail');
  const tEla95 = pw(95, 'she'), tMinha = pw(95, 'my'), tSua = pw(95, 'your');
  const tDes96 = pw(96, 'desert'), tApar = pw(96, 'appears'), tE96 = pw(96, 'its');
  const tHag97 = pw(97, 'hagar');
  const tFilho98 = pw(98, 'son'), tOuv98 = pw(98, 'heard');
  const tCard = pw(99, 'spoken') - 0.2;
  const tGrav101 = pw(101, 'pregnant'), tFug101 = pw(101, 'run'), tQue101 = pw(101, 'whose'), tNome101 = pw(101, 'name');
  const tVisto = pw(102, 'seen'), tEsc = pw(102, 'heard');
  const tO103 = pw(103, 'her'), tOuv103 = pw(103, 'heard'), tE103 = pw(103, 'and'), tVe = pw(103, 'sees');

  // ================================================================ 87: "Antes dele, nasceu outro."
  // a tenda à tarde com Abraão velho olhando o céu; em "Antes" a câmera corre para a esquerda e acha Hagar com o bebê
  function scAntes(t) {
    const a = LIMITES[10];
    let s = tarde(t) + tenda(1350, 860, 0.95, t, { luz: 0.25 });
    s += F({ x: 1720, y: 950, s: 0.86, c: ABRAAO, t, bob: Math.sin(t * 1.3) * 2, face: { blink: piscar(t, 1), look: [-0.35, -0.7], brow: [[-0.2, 0.3], [-0.2, 0.3]], curve: 0.05 },
      armL: { to: [-96, -150] }, armR: { to: [92, -150] } });
    const ninar = Math.sin(t * 2.2) * 4;
    s += figH({ x: 430, y: 955, s: 0.9, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 4 + ninar * 0.4,
      face: calma(t, 2, { look: [0.25, 0.75], curve: 0.45 + 0.15 * prog(t, tOutro, tOutro + 0.6), lid: 0.25 }),
      armL: { to: [-64, -196], front: true }, armR: { to: [86, -214], front: true } }, { colo: G(14, -222 + ninar * 0.5, 1, bebe()) });
    const [cx, cy, z] = cmv(t, [[a, 1460, 610, 1.08], [tAntes - 0.3, 1440, 600, 1.16], [tAntes + 0.55, 510, 640, 1.3, EZ.snap], [tOutro, 470, 650, 1.36], [at(88), 460, 660, 1.42]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 88: Abrão e Sarai; "E Sarai não conseguia ter filhos."
  function scSemFilhos(t) {
    const t0 = at(88), baixa = E.inOut(prog(t, tNao88 - 0.2, tNao88 + 0.7));
    let s = tarde(t) + tenda(960, 770, 1.05, t, { luz: 0.2 });
    s += F({ x: 1150, y: 985, s: 1.0, c: ABRAAO, t, bob: Math.sin(t * 1.3 + 1) * 2,
      face: { blink: piscar(t, 3), look: L2([-0.4, -0.1], [-0.75, 0.25], baixa), brow: [[-0.35 * baixa, 0.2], [-0.35 * baixa, 0.2]], curve: -0.15 * baixa },
      armL: { to: L2([-96, -150], [-150, -210], baixa) }, armR: { to: [94, -150] } });
    s += F({ x: 790, y: 980, s: 0.95, c: SARA, t, bob: Math.sin(t * 1.5) * 2, tilt: -7 * baixa,
      face: { blink: piscar(t, 0.6), look: L2([0.6, -0.15], [-0.05, 0.85], baixa), brow: [[-0.65 * baixa, 0.35 * baixa], [-0.65 * baixa, 0.35 * baixa]], curve: lerp(0, -0.5, baixa), lid: 0.3 * baixa, mw: 22 },
      armL: { to: L2([-90, -150], [-34, -150], baixa), front: baixa > 0.5 }, armR: { to: L2([90, -150], [40, -140], baixa), front: baixa > 0.5 } });
    const [cx, cy, z] = cmv(t, [[t0, 975, 620, 1.04], [tNao88 - 0.2, 940, 625, 1.12], [at(89), 800, 650, 1.34]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 89: "Ela tinha uma serva egípcia... chamada Hagar."
  // Sarai de costas em primeiro plano; Hagar ao fundo, de mãos juntas; em "Hagar" a câmera chega nela e ela levanta os olhos
  function scServa(t) {
    const t0 = at(89), ergue = E.inOut(prog(t, tHag89 - 0.1, tHag89 + 0.5));
    let s = tarde(t, { seed: 72 }) + tenda(1560, 800, 0.8, t, { luz: 0.2 });
    s += figH({ x: 1180, y: 960, s: 0.92, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2,
      face: { blink: piscar(t, 2), look: L2([0.1, 0.75], [-0.12, -0.05], ergue), lid: lerp(0.35, 0, ergue), brow: [[-0.3, lerp(0.1, 0.4, ergue)], [-0.3, lerp(0.1, 0.4, ergue)]], curve: lerp(-0.15, 0.05, ergue), mw: 20 },
      armL: { to: [-30, -168], front: true }, armR: { to: [34, -160], front: true } });
    s += costasL({ x: 420, y: 1270, s: 1.4, c: SARA, t, bob: Math.sin(t * 1.4) * 3, luz: [1, 0.6] });
    const [cx, cy, z] = cmv(t, [[t0, 760, 640, 1.0], [tUma89, 960, 630, 1.08], [tHag89 - 0.15, 1120, 620, 1.18], [tHag89 + 0.35, 1180, 610, 1.6, EZ.snap], [at(90), 1180, 605, 1.68]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 90: Sarai entrega Hagar a Abrão (Gn 16:3)
  function scEntrega(t) {
    const t0 = at(90), mostra = E.inOut(prog(t, tAbr90 - 0.3, tAbr90 + 0.3));
    let s = tarde(t, { seed: 73 }) + tenda(1640, 790, 0.78, t, { luz: 0.2 });
    s += F({ x: 1430, y: 975, s: 0.97, c: ABRAAO, t, bob: Math.sin(t * 1.3) * 2, face: { blink: piscar(t, 4), look: [-0.7, 0.15], brow: [[-0.1, 0.1], [-0.1, 0.1]] },
      armL: { to: [-96, -150] }, armR: { to: [92, -150] } });
    s += F({ x: 960, y: 980, s: 0.93, c: SARA, t, bob: Math.sin(t * 1.5) * 2,
      face: { blink: piscar(t, 0.8), look: L2([-0.5, 0.1], [0.75, -0.1], mostra), brow: [[0.15, 0.1], [0.15, 0.1]], curve: -0.1, mw: 22 },
      armL: { to: [-205, -170], hand: 'mitt' }, armR: { to: L2([94, -150], [168, -258], mostra), hand: 'open' } });
    s += figH({ x: 600, y: 985, s: 0.9, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 5,
      face: triste(t, 2, { look: [0.45, 0.8], curve: -0.2 }), armL: { to: [-88, -150] }, armR: { to: [188, -181], hand: 'mitt' } });
    const [cx, cy, z] = cmv(t, [[t0, 900, 650, 1.0], [tAbr90 - 0.3, 960, 645, 1.04], [at(91), 1100, 640, 1.14]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 91: "Hagar engravidou." e "Sarai maltratou tanto Hagar que ela fugiu."
  function scGravida(t) {
    const t0 = at(91), k = E.inOut(prog(t, t0, tGrav + 0.5));
    let s = tarde(t, { seed: 74 }) + tenda(1420, 790, 0.85, t, { luz: 0.25 });
    s += figH({ x: 900, y: 1000, s: 1.05, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 4,
      face: calma(t, 2, { look: [0.15, 0.8], lid: 0.3, curve: 0.2 + 0.3 * k, brow: [[-0.3, 0.3], [-0.3, 0.3]] }),
      armL: { to: L2([-90, -150], [-50, -132], k), front: true }, armR: { to: L2([90, -150], [56, -150], k), front: true } }, { barriga: k });
    s += brilho(900, 860, 300, 0.25 * k);
    const [cx, cy, z] = cmv(t, [[t0, 900, 730, 1.22], [tE91, 900, 715, 1.42]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scFoge(t) {
    const t0 = tE91, bronca = E.out(prog(t, tMal - 0.2, tMal + 0.2)), corre = prog(t, tFug - 0.05, tFug + 0.75), vira = corre > 0;
    let s = tarde(t, { seed: 74 }) + tenda(1420, 790, 0.85, t, { luz: 0.25 });
    const grita = bronca * (0.3 + 0.25 * Math.abs(Math.sin(t * 9))) * (1 - prog(t, tFug + 0.3, tFug + 0.6));
    s += F({ x: 1190, y: 990, s: 0.95, c: SARA, t, lean: -3 * bronca, bob: Math.sin(t * 1.5) * 2,
      face: bravo(t, 0.6, bronca, { look: [-0.75, 0.05], open: grita, mw: 24 }),
      armL: { to: L2([-90, -150], [-196, -286], bronca), hand: 'point' }, armR: { to: [92, -140], hand: 'fist' } });
    const hx = lerp(720, -420, E.in(corre));
    s += figH({ x: hx, y: 1000, s: 0.92, c: HAGAR, t, flip: vira, walk: vira ? t * 13 : null, lean: vira ? 8 : -6 * bronca, tilt: vira ? 0 : -5 * bronca,
      face: triste(t, 2, { look: vira ? [0.6, 0.1] : [0.55, 0.75], lid: vira ? 0.1 : 0.25, brow: [[-0.8 * bronca, 0.5], [-0.8 * bronca, 0.5]], curve: -0.5 }),
      armL: { to: vira ? [-110, -170] : [-60, -160], front: !vira }, armR: { to: vira ? [100, -180] : [60, -206], front: !vira } }, { barriga: 1 });
    const [cx, cy, z] = cmv(t, [[t0, 960, 650, 1.08], [tMal - 0.1, 1040, 640, 1.2, EZ.snap], [tFug - 0.1, 1000, 645, 1.18], [tFug + 0.7, 520, 650, 1.04, EZ.snap], [at(92), 440, 650, 1.02]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 92: "Grávida. Sozinha. Pelo deserto." (a câmera se afasta)
  function scSozinha(t) {
    const t0 = at(92), p = prog(t, t0, at(93)), x = lerp(880, 1010, p), y = 860, sc = 0.55;
    let s = deserto(t, { hora: 'dia', y: 560, seed: 83, solX: 1500, solY: 170 });
    luz([1500, 170]);
    s += figH({ x, y, s: sc, c: HAGAR, t, walk: t * 6.2, face: triste(t, 2, { look: [0.6, 0.25], lid: 0.2, sweat: 0.6 }),
      armL: { to: [-100, -150] }, armR: { to: [50, -150], front: true } }, { barriga: 1 });
    const cyH = y - sc * 240;
    const [cx0, cy, z] = cmv(t, [[t0, 0, cyH, 1.95], [tSoz - 0.1, 0, cyH - 10, 2.0], [tSoz + 0.25, 0, cyH - 30, 1.25, EZ.snap], [tPelo - 0.1, 0, cyH - 40, 1.2], [fim(92) + 0.35, 0, 570, 0.82], [at(93), 0, 565, 0.8]]);
    return fechar(s, x + 40 * (1 - z / 2), cy, z, 1.1);
  }

  // ================================================================ 93: o caminho de Sur, e o mesmo deserto em "Que beberemos?" (Êx 15:22-24)
  const caminho = (cor) => `<path d="M 260 1600 C 560 1180 860 960 1080 800 S 1460 650 1720 612" fill="none" stroke="${shade(cor, 0.82)}" stroke-width="150" stroke-linecap="round"/>` +
    `<path d="M 260 1600 C 560 1180 860 960 1080 800 S 1460 650 1720 612" fill="none" stroke="${shade(cor, 1.08)}" stroke-width="110" stroke-linecap="round"/>`;
  function scSur(t) {
    const t0 = at(93), p = prog(t, t0, tMuito + 0.2);
    let s = deserto(t, { hora: 'dia', y: 600, seed: 84, solX: 1500, solY: 200 }) + caminho(areia('dia')[2]);
    luz([1500, 200]);
    // ela anda pelo caminho, de costas, para o horizonte
    const x = lerp(820, 1010, p), y = lerp(930, 830, p), sc = lerp(0.58, 0.46, p);
    s += costasL({ x, y, s: sc, c: HAGAR, t, walk: t * 6, lean: 2, luz: [1, 0.5] });
    const [cx, cy, z] = cmv(t, [[t0, 900, 720, 1.3], [tMesmo, 980, 640, 1.08], [tMuito + 0.2, 1040, 600, 0.98]]);
    return fechar(s, cx, cy, z, 1.1);
  }
  function scMara(t) {
    const t0 = tMuito, povo = E.inOut(prog(t, tPovo - 0.3, tPovo + 0.6)), pede = E.out(prog(t, tQue - 0.1, tQue + 0.3));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 84, solX: 1500, solY: 200 });
    s += OP(povo, multidao(t, { x0: 260, x1: 1820, y0: 700, y1: 840, fileiras: 3, n: 9, s0: 0.36, s1: 0.58, c: POVO, seed: 6,
      bracos: (i, tt) => pede * (0.35 + 0.25 * Math.sin(tt * 5 + i)), boca: (i, tt) => pede * (0.4 + 0.4 * Math.abs(Math.sin(tt * 7 + i))), olhar: 0.1 }));
    s += fonte(1010, 930, 0.95, t, { amarga: true });
    const [cx, cy, z] = cmv(t, [[t0, 1000, 640, 1.0], [tQue - 0.1, 1000, 690, 1.1], [tQue + 0.3, 1000, 700, 1.2, EZ.snap], [at(94), 1000, 705, 1.24]]);
    return memoria(ND_DEFS + olhar(s, cx, cy, z), t, t0);
  }

  // ================================================================ 94 e 95: "um detalhe": nas falas, "minha serva", "sua serva"
  // a tenda; Sarai e Abrão na frente; Hagar de lado, de cabeça baixa
  function tendaTres(t, o = {}) {
    let s = tarde(t, { seed: 75 }) + tenda(900, 790, 1.0, t, { luz: 0.25 });
    const fS = o.falaS || 0, fA = o.falaA || 0, aponta = o.aponta || 0, mostraA = o.mostraA || 0;
    s += F({ x: 640, y: 985, s: 0.9, c: SARA, t, bob: Math.sin(t * 1.5) * 2, face: { blink: piscar(t, 0.6), look: L2([0.6, -0.1], [0.9, 0.05], aponta), brow: [[0.25, 0.1], [0.25, 0.1]], curve: -0.15, open: fS, mw: 22 },
      armL: { to: [-90, -150] }, armR: { to: L2([92, -150], [172, -252], aponta), hand: 'point' } });
    s += F({ x: 960, y: 990, s: 0.95, c: ABRAAO, t, bob: Math.sin(t * 1.3 + 1) * 2, face: { blink: piscar(t, 3), look: L2([-0.6, 0], [0.8, 0.1], mostraA), open: fA },
      armL: { to: [-94, -150] }, armR: { to: L2([92, -150], [160, -232], mostraA), hand: 'open' } });
    const enc = o.encolhe || 0;
    s += figH({ x: 1520, y: 980, s: 0.86, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 6 + 4 * enc,
      face: triste(t, 2, { look: [-0.3, 0.8], lid: 0.35 + 0.15 * enc }), armL: { to: [-34, -150], front: true }, armR: { to: [40, -144], front: true } }, { barriga: 1 });
    return s;
  }
  function scDetalhe(t) {
    const t0 = at(94);
    const s = tendaTres(t);
    const [cx, cy, z] = cmv(t, [[t0, 1080, 650, 0.96], [tDet - 0.05, 1100, 650, 1.0], [tDet + 0.25, 1180, 640, 1.1, EZ.snap], [at(95), 1260, 630, 1.16]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scMinhaServa(t) {
    const t0 = at(95), aponta = E.inOut(prog(t, tMinha - 0.25, tMinha + 0.15)) * (1 - E.inOut(prog(t, tSua, tSua + 0.4)));
    const mostraA = E.inOut(prog(t, tSua - 0.2, tSua + 0.2));
    const s = tendaTres(t, { falaS: falaEntre(t, wt(95, 'my') - 0.05, wt(95, 'your') - 0.15), falaA: falaEntre(t, wt(95, 'your') - 0.05, fim(95)), aponta, mostraA,
      encolhe: Math.max(aponta, mostraA) });
    const [cx, cy, z] = cmv(t, [[t0, 820, 640, 1.18], [tEla95 - 0.2, 820, 640, 1.2], [tEla95 + 0.35, 1500, 640, 1.55, EZ.snap], [tMinha - 0.35, 1500, 645, 1.6], [tMinha + 0.15, 980, 630, 1.22, EZ.snap], [tSua - 0.2, 1040, 630, 1.24], [tSua + 0.25, 1180, 630, 1.3, EZ.snap], [at(96), 1200, 630, 1.33]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 96: a fonte no deserto; aparece o Anjo do Senhor (Gn 16:7)
  function scFonte(t) {
    const t0 = at(96), ap = E.out(prog(t, tApar - 0.1, tApar + 0.7)), olha = E.inOut(prog(t, tApar + 0.15, tApar + 0.6));
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz(L2([380, 340], [1530, 615], ap), [380, 340]); // a luz vira para o Anjo quando ele aparece
    s += fonte(1060, 900, 0.85, t, { brilho: 0.25 * ap });
    s += sitH({ x: 700, y: 935, s: 0.8, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: lerp(-7, 2, olha), lean: -3 * olha,
      face: triste(t, 2, { look: L2([0.4, 0.65], [0.9, -0.35], olha), lid: lerp(0.4, 0, olha), wide: 0.45 * olha, brow: [[-0.5, lerp(0.3, 0.8, olha)], [-0.5, lerp(0.3, 0.8, olha)]], curve: lerp(-0.35, -0.1, olha), mouth: olha > 0.5 ? 'o' : null, open: 0.2 * olha }),
      armL: { to: [-48, -250], front: true }, armR: { to: [52, -248], front: true } });
    s += anjo(1530, 930, 0.85, t, { op: ap });
    const flash = ap > 0 ? 0.45 * (1 - prog(t, tApar, tApar + 0.45)) : 0;
    const [cx, cy, z] = cmv(t, [[t0, 1060, 850, 1.6], [tDes96 + 0.3, 1000, 640, 1.0], [tApar - 0.1, 1000, 640, 0.98], [tApar + 0.5, 1140, 620, 1.08, EZ.snap], [tE96, 1150, 615, 1.1]]);
    return fechar(s, cx, cy, z, 1.2, flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF6DC" opacity="${r3(flash)}"/>` : '');
  }
  // "É a primeira vez que a Bíblia fala do Anjo do Senhor": o anjo grande, Hagar pequena olhando para cima
  function scPrimeira(t) {
    const t0 = tE96;
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz([1180, 540], [380, 340]); // a chave é o Anjo; o sol, atrás, à esquerda
    s += fonte(760, 990, 0.7, t, { brilho: 0.4 });
    s += anjo(1180, 1000, 1.25, t, { fala: 0.25 + 0.15 * Math.sin(t * 3) });
    s += sitH({ x: 520, y: 990, s: 0.72, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2,
      face: { blink: piscar(t, 2), look: [0.85, -0.7], wide: 0.35, brow: [[-0.4, 0.8], [-0.4, 0.8]], mouth: 'o', open: 0.15 }, armL: { to: [-48, -250], front: true }, armR: { to: [52, -248], front: true } });
    const [cx, cy, z] = cmv(t, [[t0, 940, 600, 0.96], [at(97), 1060, 520, 1.12]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 97: "Hagar, serva de Sarai, de onde você vem?" (Gn 16:8)
  // o anjo a chama pelo nome: o brilho dele pulsa na fala, e ela levanta os olhos
  const HG = { x: 780, y: 1040, s: 1.3 }; // Hagar sentada, de perto (cabeça em y ~705)
  function anjoFala(t, i, a) { return Math.max(0, falaEntre(t, a, fim(i))) * 0.9; }
  function scNome(t) {
    const t0 = at(97), ergue = E.inOut(prog(t, tHag97 - 0.05, tHag97 + 0.5)), susto = Math.sin(PI * prog(t, tHag97, tHag97 + 1.2));
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz([1640, 650], [380, 340]);
    s += fonte(1220, 1080, 0.85, t, { brilho: 0.3 });
    s += anjo(1640, 1060, 1.1, t, { fala: anjoFala(t, 97, wt(97, 'hagar') - 0.05) });
    s += sitH({ ...HG, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: lerp(-6, 4, ergue), lean: 2 * ergue,
      face: { blink: ergue > 0.3 ? piscar(t, 2.5) * (1 - susto) : piscar(t, 2), look: L2([0.35, 0.75], [0.85, -0.55], ergue), lid: lerp(0.4, 0, ergue), wide: 0.4 * susto,
        brow: [[-0.5, lerp(0.3, 0.85, ergue)], [-0.5, lerp(0.3, 0.85, ergue)]], curve: lerp(-0.35, 0, ergue), open: 0.18 * susto, mw: 20 },
      armL: { to: [-48, -250], front: true }, armR: { to: [52, -248], front: true } });
    s += brilho(HG.x + 120, 640, 420, 0.25 * ergue, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 1200, 570, 1.0], [tHag97 - 0.15, 1160, 580, 1.04], [tHag97 + 0.55, HG.x + 40, 705, 1.6, EZ.snap], [at(98), HG.x + 50, 700, 1.72]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 98: Ismael, "porque o Senhor a ouviu em seu sofrimento" (Gn 16:11)
  function scIsmael(t) {
    const t0 = at(98), maos = E.inOut(prog(t, tFilho98 - 0.2, tFilho98 + 0.5)), chora = E.inOut(prog(t, tOuv98 - 0.2, tOuv98 + 0.9));
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz([1640, 650], [380, 340]);
    s += fonte(1220, 1080, 0.85, t, { brilho: 0.35 });
    s += anjo(1640, 1060, 1.1, t, { fala: anjoFala(t, 98, seg(98)) * 0.8 });
    const o = { ...HG, x: HG.x + 30, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2 + chora * Math.sin(t * 9) * 1.5, tilt: 4 - 3 * chora,
      face: { blink: piscar(t, 2.5), look: [0.85, -0.5], brow: [[-0.5 - 0.3 * chora, 0.6], [-0.5 - 0.3 * chora, 0.6]], curve: lerp(0.05, 0.3, chora), lid: 0.15 * chora, mw: 20, open: 0.08 * chora },
      armL: { to: L2([-48, -250], [-30, -262], maos), front: true }, armR: { to: L2([52, -248], [36, -258], maos), front: true } };
    s += sitH(o, { lagrimas: chora });
    s += brilho(o.x + 120, 640, 460, 0.3 + 0.15 * chora, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 1080, 620, 1.12], [tFilho98, 1020, 640, 1.2], [tOuv98, 900, 690, 1.45], [at(99), 860, 700, 1.58]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 99: "Este foi o nome que ela deu ao Senhor..." e o cartão do 7º nome
  function scDeuNome(t) {
    const t0 = at(99), luz = E.inOut(prog(t, t0, tCard));
    let s = tarde(t, { seed: 98, solX: 960, solY: 260 });
    s += raiosLuz(t, 960, -300, 0.5 + 0.4 * luz, 0.6, 9, 1500) + brilho(960, 200, 700, 0.4 + 0.3 * luz, 'jzGlowW');
    const o = { x: 960, y: 1110, s: 1.5, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: -2,
      face: { blink: piscar(t, 1.3), look: [0.05, -0.85], brow: [[-0.45, 0.7], [-0.45, 0.7]], curve: lerp(0.3, 0.55, luz), lid: 0.1, mw: 22 },
      armL: { to: [-30, -262], front: true }, armR: { to: [36, -258], front: true } };
    s += sitH(o, { lagrimas: lerp(1, 0.6, luz) });
    s += brilho(960, 700, 380, 0.25 + 0.2 * luz, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 960, 760, 1.2], [tCard, 960, 705, 1.48]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  const scCard = (t) => nomeCard(t, tCard, 7, { ouro: true, tempos: [wtn(99, 'the', 3, -0.04), pw(99, 'god'), wtn(99, 'who', 2, -0.04), pw(99, 'me'), pw(99, 'sees')] });

  // ================================================================ 100 a 103: Hagar junto à fonte, de pé, com a luz quente
  const fonteTarde = (t, o = {}) => tarde(t, { seed: 99, solX: o.solX ?? 1480, solY: o.solY ?? 390, y: o.y ?? 600 });
  function scNaoRei(t) {
    const t0 = at(100);
    let s = fonteTarde(t);
    s += fonte(1130, 905, 0.75, t, { brilho: 0.35 });
    s += figH({ x: 790, y: 900, s: 0.62, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, face: calma(t, 2, { look: [0.6, 0.5], lid: 0.2 }),
      armL: { to: [-60, -140], front: true }, armR: { to: [56, -150], front: true } }, { barriga: 1 });
    s += brilho(820, 700, 360, 0.35, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 1010, 630, 0.92], [at(101), 950, 640, 1.06]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scServa101(t) {
    const t0 = at(101), mao = E.inOut(prog(t, tGrav101 - 0.25, tGrav101 + 0.3)), olhaTras = Math.sin(PI * prog(t, tFug101 - 0.1, tQue101 + 0.15));
    let s = fonteTarde(t);
    s += fonte(1440, 960, 0.8, t, { brilho: 0.3 });
    const o = { x: 920, y: 1010, s: 1.0, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: -4 * olhaTras,
      face: calma(t, 2, { look: L2([0.5, 0.35], [-0.85, 0.05], olhaTras), lid: 0.15, curve: lerp(0.2, -0.15, olhaTras), brow: [[-0.3, 0.3], [-0.3, 0.3]] }),
      armL: { to: [-84, -150] }, armR: { to: L2([88, -150], [54, -146], mao), front: mao > 0.4 } };
    s += figH(o, { barriga: 1 }) + brilho(980, 640, 420, 0.3, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 1020, 650, 1.1], [tQue101, 930, 620, 1.3]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scPatroes(t) {
    const t0 = tQue101, baixa = E.inOut(prog(t, tNome101 - 0.3, tNome101 + 0.4));
    let s = fonteTarde(t, { solX: 500, solY: 380 });
    s += fonte(560, 1040, 0.8, t, { brilho: 0.2 });
    s += figH({ x: 1060, y: 1090, s: 1.35, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 5 * baixa,
      face: triste(t, 2.2, { look: L2([-0.5, 0.2], [-0.2, 0.85], baixa), lid: lerp(0.1, 0.4, baixa), curve: lerp(-0.1, -0.35, baixa), brow: [[-0.5 * baixa, 0.35], [-0.5 * baixa, 0.35]] }),
      armL: { to: [-40, -150], front: true }, armR: { to: [44, -146], front: true } }, { barriga: 1 });
    const [cx, cy, z] = cmv(t, [[t0, 1000, 590, 1.36], [at(102), 1030, 560, 1.5]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  // 102: "Lembra das duas palavras da sarça?" (Êx 3:7) e "Visto. Escutado." no rosto dela
  function scSarca(t) {
    const t0 = at(102), tS = pw(102, 'bush');
    let s = deserto(t, { hora: 'tarde', y: 560, seed: 9, solX: 500, solY: 300 });
    luz([500, 300]);
    s += sarca(1120, 860, 0.95, t, { fogo: 1, fala: 0.35 * Math.sin(PI * prog(t, tS - 0.1, tS + 0.7)) });
    const [cx, cy, z] = cmv(t, [[t0, 1060, 600, 1.02], [tVisto, 1110, 620, 1.22]]);
    return fechar(s, cx, cy, z, 1.3);
  }
  function scVisto(t) {
    const t0 = tVisto, p1 = Math.sin(PI * prog(t, tVisto - 0.05, tVisto + 0.7)), p2 = Math.sin(PI * prog(t, tEsc - 0.05, tEsc + 0.8)), fecha = E.inOut(prog(t, tEsc + 0.1, tEsc + 0.5));
    let s = fonteTarde(t, { solX: 960, solY: 300 }) + brilho(960, 260, 800, 0.35 + 0.35 * Math.max(p1, p2), 'jzGlowW');
    const o = { x: 960, y: 1160, s: 1.62, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2,
      face: { blink: fecha > 0.5 ? 0 : piscar(t, 2), eyes: fecha > 0.5 ? 'feliz' : null, look: [0.05, -0.55], wide: 0.35 * p1, brow: [[-0.35, 0.5 + 0.4 * p1], [-0.35, 0.5 + 0.4 * p1]], curve: lerp(0.1, 0.45, fecha), mw: 22 },
      armL: { to: [-84, -150] }, armR: { to: [84, -150] } };
    s += figH(o, { barriga: 1, lagrimas: 0.4 });
    const [cx, cy, z] = cmv(t, [[t0, 960, 545, 1.44], [tVisto + 0.2, 960, 540, 1.52, EZ.snap], [tEsc - 0.05, 960, 540, 1.55], [tEsc + 0.2, 960, 535, 1.64, EZ.snap], [at(103), 960, 535, 1.68]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  // 103: "Muito antes de Moisés..." (afasta), "O filho, porque o Senhor ouviu." (as mãos na barriga), "o Deus que me vê"
  function scMuitoAntes(t) {
    const t0 = at(103);
    let s = fonteTarde(t, { solX: 1500, solY: 420 }) + raiosLuz(t, 1500, 420, 0.35, 1, 7, 1100);
    s += fonte(1080, 900, 0.75, t, { brilho: 0.4 });
    s += figH({ x: 760, y: 895, s: 0.6, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, face: calma(t, 2, { look: [0.6, -0.3], curve: 0.35 }),
      armL: { to: [-60, -140], front: true }, armR: { to: [56, -150], front: true } }, { barriga: 1 });
    s += brilho(780, 700, 340, 0.35, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 860, 680, 1.28], [tO103, 980, 620, 0.98]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scFilho(t) {
    const t0 = tO103, sobe = E.inOut(prog(t, t0 + 0.4, tOuv103 + 0.2));
    let s = fonteTarde(t, { solX: 1400, solY: 380 }) + brilho(1200, 500, 900, 0.4, 'jzGlowW');
    const o = { x: 960, y: 1100, s: 1.25, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 4 - 4 * sobe,
      face: calma(t, 2, { look: L2([0.1, 0.85], [0.35, -0.45], sobe), lid: lerp(0.3, 0, sobe), curve: lerp(0.35, 0.5, sobe), brow: [[-0.3, 0.35], [-0.3, 0.35]] }),
      armL: { to: [-48, -134], front: true }, armR: { to: [54, -150], front: true } };
    s += figH(o, { barriga: 1, lagrimas: 0.35 }) + brilho(1020, 900, 240, 0.35, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 960, 930, 1.6], [t0 + 0.4, 960, 925, 1.62], [tOuv103 + 0.2, 960, 650, 1.55], [tE103, 960, 640, 1.58]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scMeVe(t) {
    const t0 = tE103, luz = E.inOut(prog(t, t0, tVe + 0.4)), pico = Math.sin(PI * prog(t, tVe - 0.1, tVe + 0.9));
    let s = fonteTarde(t, { solX: 960, solY: 240 }) + raiosLuz(t, 960, -300, 0.4 + 0.5 * luz, 0.6, 9, 1500) + brilho(960, 200, 800, 0.35 + 0.35 * luz + 0.2 * pico, 'jzGlowW');
    const o = { x: 960, y: 1160, s: 1.62, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: -2,
      face: { blink: piscar(t, 1.7), look: [0.05, lerp(-0.4, -0.85, luz)], brow: [[-0.4, 0.6], [-0.4, 0.6]], curve: lerp(0.35, 0.65, luz), lid: 0.05, mw: 24, open: 0.12 * luz },
      armL: { to: [-48, -134], front: true }, armR: { to: [54, -150], front: true } };
    s += figH(o, { barriga: 1, lagrimas: 0.5 }) + brilho(960, 560, 420, 0.2 + 0.25 * luz + 0.2 * pico, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 960, 560, 1.46], [tVe + 0.3, 960, 545, 1.66], [LIMITES[11], 960, 540, 1.7]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ som
  const som = [
    [LIMITES[10], 'brisa', 0.3, at(89) - LIMITES[10]], [tAntes - 0.25, 'whoosh2', 0.25],
    [tHag89, 'tinido_a', 0.25], [at(90) + 0.2, 'passos_terra', 0.2, 1.6],
    [tGrav, 'coracao', 0.3], [tMal, 'tambor', 0.3], [tFug, 'whoosh2', 0.35], [tFug + 0.1, 'passos_b', 0.35, 1.2],
    [at(92), 'vento_a', 0.35, at(94) - at(92)], [at(92), 'passos_terra', 0.22, at(93) - at(92)],
    [tMuito, 'whoosh2', 0.3], [tPovo, 'multidao', 0.3, at(94) - tPovo], [tQue, 'clamor', 0.3],
    [tDet, 'tinido_a', 0.3], [at(94), 'brisa', 0.25, at(96) - at(94)],
    [at(96), 'agua', 0.3, tE96 - at(96)], [tApar, 'ceu_abre', 0.45], [at(96), 'vento_a', 0.2, at(99) - at(96)],
    [tHag97 - 0.6, 'riser', 0.25], [tHag97, 'sino_grave', 0.3], [tOuv98, 'coracao', 0.3],
    [tCard + 0.3, 'carimbo', 0.45], [tCard + 0.3, 'sino_grave', 0.5], [pw(99, 'you'), 'ceu_abre', 0.4],
    [at(100), 'brisa', 0.3, at(102) - at(100)], [at(102), 'fogo', 0.4, tVisto - at(102)],
    [tVisto, 'tinido_a', 0.3], [tEsc, 'tinido_a', 0.3], [at(103), 'brisa', 0.3, LIMITES[11] - at(103)], [tVe, 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: LIMITES[10], b: at(88), f: scAntes, ref: null, cut: true },
    { a: at(88), b: at(89), f: scSemFilhos, ref: [[at(88), 'Genesis 16:1']], cut: true },
    { a: at(89), b: at(90), f: scServa, ref: null, cut: true },
    { a: at(90), b: at(91), f: scEntrega, ref: [[at(90), 'Genesis 16:3']], cut: true },
    { a: at(91), b: tE91, f: scGravida, ref: [[at(91), 'Genesis 16:4']], cut: true },
    { a: tE91, b: at(92), f: scFoge, ref: [[tE91, 'Genesis 16:6']], cut: true },
    { a: at(92), b: at(93), f: scSozinha, ref: null, cut: true },
    { a: at(93), b: tMuito, f: scSur, ref: [[at(93), 'Genesis 16:7']], cut: true },
    { a: tMuito, b: at(94), f: scMara, ref: [[tMuito, 'Exodus 15:24']], cut: true },
    { a: at(94), b: at(95), f: scDetalhe, ref: [[at(94), 'Genesis 16:2']], cut: true },
    { a: at(95), b: at(96), f: scMinhaServa, ref: [[at(95), 'Genesis 16:6']], cut: true },
    { a: at(96), b: tE96, f: scFonte, ref: [[at(96), 'Genesis 16:7']], cut: true },
    { a: tE96, b: at(97), f: scPrimeira, ref: null, cut: true },
    { a: at(97), b: at(98), f: scNome, ref: [[at(97), 'Genesis 16:8']], cut: true },
    { a: at(98), b: at(99), f: scIsmael, ref: [[at(98), 'Genesis 16:11']], cut: true },
    { a: at(99), b: tCard, f: scDeuNome, ref: [[at(99), 'Genesis 16:13']], cut: true },
    { a: tCard, b: at(100), f: scCard, ref: null, cut: true, dark: true },
    { a: at(100), b: at(101), f: scNaoRei, ref: null, cut: true },
    { a: at(101), b: tQue101, f: scServa101, ref: null, cut: true },
    { a: tQue101, b: at(102), f: scPatroes, ref: null, cut: true },
    { a: at(102), b: tVisto, f: scSarca, ref: [[at(102), 'Exodus 3:7']], cut: true },
    { a: tVisto, b: at(103), f: scVisto, ref: null, cut: true },
    { a: at(103), b: tO103, f: scMuitoAntes, ref: [[at(103), 'Genesis 16:11']], cut: true },
    { a: tO103, b: tE103, f: scFilho, ref: null, cut: true },
    { a: tE103, b: LIMITES[11], f: scMeVe, ref: [[tE103, 'Genesis 16:13']], cut: true },
  ] };
})();
