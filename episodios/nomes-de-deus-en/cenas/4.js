// Bloco 4: o 2º nome, "Deus Todo-poderoso" (parte 4 do roteiro, frases 25 a 34; Gênesis 12, 17, 18 e 21).
// A tenda ao entardecer e Abrão sentado esperando; a noite das estrelas e a promessa aos 75 anos; "Dez anos. Vinte.
// Vinte e quatro.": a mesma tenda, o céu mudando a cada número e Abrão ficando mais velho e mais curvado; aos 99 anos a
// luz desce e ele levanta os olhos; o cartão do 2º nome; os nomes mudando (ABRÃO ganha um A, SARAI perde o I); Abraão
// cai com o rosto em terra e ri (Gn 17:17); Sara ri na entrada da tenda (Gn 18:12); a voz pergunta e a câmera afasta
// até a luz (Gn 18:14); Sara com o bebê e Abraão rindo (Gn 21:2); Isaque menino, e depois de costas olhando um monte.
const BLOCO_4 = (() => {
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // Abrão envelhecendo: k = 0 aos 75 anos (barba grisalha), 1 aos 99 (toda branca e mais comprida)
  const abr = (k) => ({ ...ABRAAO, hair: mix('#7E7266', ABRAAO.hair, k), browCol: mix('#5E554C', ABRAAO.browCol, k), beardLen: lerp(16, 34, k) });
  // cajado em pé, desenhado no mundo (de (x, y0) no alto até o chão em y1), antes do boneco, para a mão ficar por cima
  const cajado = (x, y0, y1) => `<line x1="${f1(x)}" y1="${f1(y0)}" x2="${f1(x + 6)}" y2="${f1(y1)}" ${stk(18)}/><line x1="${f1(x)}" y1="${f1(y0)}" x2="${f1(x + 6)}" y2="${f1(y1)}" stroke="#8A5A33" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M ${f1(x)} ${f1(y0)} Q ${f1(x - 2)} ${f1(y0 - 40)} ${f1(x + 30)} ${f1(y0 - 42)} Q ${f1(x + 52)} ${f1(y0 - 38)} ${f1(x + 46)} ${f1(y0 - 14)}" fill="none" ${stk(18)}/><path d="M ${f1(x)} ${f1(y0)} Q ${f1(x - 2)} ${f1(y0 - 40)} ${f1(x + 30)} ${f1(y0 - 42)} Q ${f1(x + 52)} ${f1(y0 - 38)} ${f1(x + 46)} ${f1(y0 - 14)}" fill="none" stroke="#8A5A33" stroke-width="9" stroke-linecap="round"/>`;
  // o bebê enrolado no pano (Gn 21:2): centro em (x, y), cabeça para a direita; s = 1: ~150 px
  const bebe = (x, y, s, t) => G(x, y, s, `<ellipse cx="-10" cy="4" rx="78" ry="40" fill="#F4EEE0" ${stk(6)}/><path d="M -60 -10 Q -20 10 30 -18 M -66 18 Q -20 36 26 14" fill="none" stroke="#D9CFBC" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M 30 -40 Q 90 -46 92 6 Q 88 44 34 40 Z" fill="#E8E0CE" ${stk(5)}/><circle cx="52" cy="0" r="30" fill="#D7A577" ${stk(5)}/>` +
    `<path d="M 40 -2 q 5 4 10 0 M 58 -2 q 5 4 10 0" fill="none" stroke="${C.d1}" stroke-width="3.5" stroke-linecap="round"/><path d="M 48 12 q 5 ${f1(3 + 2 * Math.sin(t * 3))} 10 0" fill="none" stroke="${C.d1}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="38" cy="10" rx="7" ry="4" fill="#E0606E" opacity="0.35"/>`, -8 + 3 * Math.sin(t * 2));
  // rostos
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.2, ...o });
  const riso = (t, abre = 0.6, o = {}) => ({ blink: 0, eyes: 'feliz', curve: 0.85, open: abre, mw: 30, brow: [[-0.2, 0.5], [-0.2, 0.5]], ...o });

  // ------------------------------------------------------------------ a tenda (cenário das frases 25, 27 e 33)
  const TD = { x: 720, y: 880, s: 1.6 };
  function tendaCena(t, hora, o = {}) {
    let s = deserto(t, { hora, y: 600, seed: 52, solX: hora === 'dia' ? 1640 : 1560, solY: hora === 'dia' ? 170 : 430, lua: hora === 'noite' ? undefined : false, luaX: 1600, luaY: 160, tufos: true, pedras: false });
    if (hora === 'noite') s += estrelasN(t, { n: 170, yMax: 520, op: 0.8, seed: 44 });
    s += tenda(TD.x, TD.y, TD.s, t, { luz: o.luz ?? 0, noite: hora === 'noite' ? 1 : 0 });
    return s;
  }
  // Abrão sentado na frente da tenda, olhando o horizonte à direita. k: idade (0 a 1); o.lean, o.cajado
  function abraoSentado(t, k, o = {}) {
    const x = 940, y = 900, s = 0.74;
    let s_ = '';
    if (o.cajado) s_ += cajado(x + 150 * s, y - 230 * s, y + 6);
    const A = sentado({ x, y, s, c: abr(k), t, lean: o.lean || 0, tilt: o.tilt || 0, bob: Math.sin(t * 1.3) * 2,
      face: calmo(t, 2, { look: o.look || [0.75, -0.05], lid: lerp(0.15, 0.45, k), brow: [[-0.15 * k, 0.1], [-0.15 * k, 0.1]] }),
      armR: { to: o.cajado ? [150, -200] : [104, -214], hand: o.cajado ? 'fist' : 'mitt' }, armL: { to: [-96, -206] } });
    return s_ + A.tudo;
  }

  // ------------------------------------------------------------------ frase 25: "O segundo nome nasce de uma espera."
  function scEspera(t) {
    const t0 = at(25), t1 = at(26), p = E.inOut(prog(t, t0, t1 + 0.3));
    const s = tendaCena(t, 'tarde', { luz: 0.25 }) + abraoSentado(t, 0.05);
    return quadro(olhar(s, lerp(880, 960, p), lerp(620, 700, p), lerp(1.0, 1.32, p)), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 26: a promessa aos 75 anos, sob as estrelas (Gn 12:2, 4; 15:5)
  function scPromessa(t) {
    const t0 = at(26), tP = pw(26, 'nation'), tG = pw(26, 'great'), tE = pw(26, 'and'), tF = fim(26);
    const ceuK = E.inOut(prog(t, tG - 0.2, tP + 0.5)) * (1 - 0.5 * E.inOut(prog(t, tE - 0.3, tF)));
    let s = deserto(t, { hora: 'noite', y: 700, seed: 61, lua: false, pedras: false });
    s += estrelasN(t, { n: 260, yMax: 640, op: 0.55 + 0.45 * ceuK, seed: 26 });
    s += brilho(1180, -100, 700 + 300 * ceuK, 0.18 + 0.3 * ceuK, 'jzGlowW');
    s += tenda(420, 900, 1.5, t, { luz: 0.7, noite: 1 });
    // o braço sobe apontando as estrelas em "grande povo" e desce em "E ele esperou" (contorna o ombro por fora)
    const R = kf2(t, [[t0, [96, -150]], [tG - 0.3, [96, -150]], [tG + 0.05, [190, -270]], [tP + 0.2, [150, -440]], [tE - 0.3, [150, -440]], [tE + 0.05, [190, -270]], [tF, [100, -150]]]);
    const olha = kf(t, [[t0, -0.2], [tG - 0.2, -0.3], [tP, -0.95], [tE - 0.2, -0.9], [tF, 0.2]]);
    const a = fig({ x: 1120, y: 910, s: 0.8, c: abr(0), t, bob: Math.sin(t * 1.4) * 2, tilt: -6 * ceuK,
      face: calmo(t, 1, { look: [0.35, olha], lid: 0.1, wide: 0.25 * ceuK, curve: 0.2 * ceuK }), armR: { to: R, hand: 'mitt' }, armL: { to: [-100, -150] } });
    s += a.tudo;
    const cx = kf(t, [[t0, 1100], [tG - 0.2, 1100], [tP + 0.6, 1060], [tE - 0.3, 1060], [tF + 0.4, 1120]]);
    const cy = kf(t, [[t0, 600], [tG - 0.2, 590], [tP + 0.6, 420], [tE - 0.3, 430], [tF + 0.4, 600]]);
    const z = kf(t, [[t0, 1.28], [tG - 0.2, 1.34], [tP + 0.6, 0.96], [tE - 0.3, 1.0], [tF + 0.4, 1.3]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  // ------------------------------------------------------------------ frase 27: "Dez anos. Vinte. Vinte e quatro."
  // a mesma tenda; a cada número o céu troca (dia, tarde, noite), a câmera dá um empurrão e Abrão fica mais velho
  function scAnos(t) {
    const t0 = at(27), T = [pw(27, 'ten'), pw(27, 'twenty'), wtn(27, 'twentyfour', 1, -0.04)];
    const f = t < T[1] ? 0 : t < T[2] ? 1 : 2, tf = T[f], horas = ['dia', 'tarde', 'noite'];
    const k = [0.35, 0.68, 1][f];
    let s = tendaCena(t, horas[f], { luz: [0, 0.3, 0.85][f] });
    s += abraoSentado(t, k, { lean: [2, 6, 10][f], tilt: [0, 4, 10][f], look: [[0.75, -0.05], [0.7, 0.15], [0.55, 0.45]][f], cajado: f === 2 });
    const p = prog(t, tf, tf + 1.2), z = [1.02, 1.14, 1.28][f] + 0.06 * E.out(p) + 0.05 * (1 - EZ.snap(prog(t, tf, tf + 0.25)));
    const flash = t >= T[0] ? 0.55 * (1 - prog(t, tf, tf + 0.18)) : 0;
    return quadro(olhar(s, [900, 930, 950][f], [640, 680, 700][f], z) + (flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF6E0" opacity="${r3(flash)}"/>` : ''), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 28: aos 99 anos, Deus apareceu (Gn 17:1)
  function scNoventa(t) {
    const t0 = at(28), tA = pw(28, 'appeared'), tD = pw(28, 'said'), tEu = pw(28, 'I');
    const luz = E.inOut(prog(t, tA - 0.3, tA + 0.5)), fala = Math.sin(PI * prog(t, tD - 0.1, tEu + 0.2)) * 0.7;
    let s = deserto(t, { hora: 'dia', y: 580, seed: 71, solX: 300, solY: 160, pedras: false });
    s += tenda(420, 860, 1.5, t, {});
    s += luzDoCeu(t, 1300, { op: luz, fala, y: 900 });
    const x = 1000, y = 940, sc = 0.82, tr = 3 * luz * Math.sin(t * 23);
    s += cajado(x + 150 * sc + tr, y - 210 * sc, y + 6);
    const a = fig({ x, y, s: sc, c: abr(1), t, lean: lerp(9, 3, luz), bob: Math.sin(t * 1.2) * 2, tilt: lerp(10, -8, luz),
      face: { blink: luz > 0.3 ? 0 : piscar(t, 3), lid: 0.4 * (1 - luz), look: L2([0.1, 0.55], [0.7, -0.75], luz), wide: 0.75 * luz, open: 0.25 * luz, mouth: luz > 0.5 ? 'o' : undefined, brow: [[-0.2, 0.6 * luz], [-0.2, 0.6 * luz]] },
      armR: { to: [150 + tr / sc, -210], hand: 'fist' }, armL: { to: L2([-96, -150], [-130, -230], luz) } });
    s += a.tudo;
    const p = E.inOut(prog(t, t0, tA - 0.2)), q = E.inOut(prog(t, tA - 0.2, tEu));
    const cx = lerp(lerp(980, 1010, p), 1140, q), cy = lerp(lerp(640, 600, p), 470, q), z = lerp(lerp(1.3, 1.42, p), 1.02, q);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 29: ABRÃO ganha um A, SARAI perde o I (Gn 17:5, 15)
  function retrato(c, x, y, r, t, face, k = 1) {
    if (k <= 0.01) return '';
    const id = 'nd4R' + (UID++), s = (0.6 * r) / 100;
    const L = fig({ x: 0, y: 0.14 * r + 398 * s, s, c, t, noShadow: true, face });
    return G(x, y, k, `<circle r="${f1(r + 16)}" fill="#000" opacity="0.3" transform="translate(6 10)"/><circle r="${f1(r + 14)}" fill="url(#jzGold)" ${stk(6)}/>` +
      `<clipPath id="${id}"><circle r="${f1(r)}"/></clipPath><circle r="${f1(r)}" fill="#4A3440"/><g clip-path="url(#${id})">${brilho(0, -0.3 * r, 1.4 * r, 0.45)}${L.tudo}</g><circle r="${f1(r)}" fill="none" ${stk(6)}/>`);
  }
  function scNomes(t) {
    const t0 = pw(29, 'changed'), tA = pw(29, 'abram'), tA2 = pw(29, 'abraham'), tS = pw(29, 'sarai'), tS2 = pw(29, 'sarah');
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1C1620"/>` + brilho(960, 470, 900, 0.22 + 0.04 * Math.sin(t * 2));
    const fs = 150, nome = (y, t1, pre, tsp, pos, sty) => {
      const k = EZ.over(prog(t, t1 - 0.1, t1 + 0.25)); if (k <= 0.01) return '';
      return G(1180, y, k, `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" fill="#FFF6E8" stroke="#1C1620" stroke-width="14" paint-order="stroke">${pre}<tspan ${sty}>${tsp}</tspan>${pos}</text>`);
    };
    // o A novo cresce dourado no meio do nome e empurra as letras; o I cai e some
    const kA = EZ.over(prog(t, tA2 - 0.05, tA2 + 0.35)), kI = E.inOut(prog(t, tS2 - 0.05, tS2 + 0.4));
    s += retrato(abr(1), 520, 330, 130, t, { blink: piscar(t, 2), look: [0.5, 0], curve: 0.3 + 0.4 * kA, eyes: kA > 0.6 ? 'feliz' : undefined }, EZ.over(prog(t, t0, t0 + 0.35)));
    s += nome(400, tA, 'ABRA', 'HA', 'M', `font-size="${f1(Math.max(0.1, fs * kA))}" fill="#FFD45C" opacity="${r3(clamp(kA * 2))}"`);
    s += retrato(SARA, 520, 650, 130, t, { blink: piscar(t, 5), look: [0.5, 0], curve: 0.3 + 0.4 * kI, eyes: kI > 0.6 ? 'feliz' : undefined }, EZ.over(prog(t, tS - 0.4, tS - 0.05)));
    s += nome(720, tS, 'SARA', 'I', `<tspan font-size="${f1(Math.max(0.1, fs * kI))}" fill="#FFD45C" opacity="${r3(clamp(kI * 2))}">H</tspan>`, `font-size="${f1(Math.max(0.1, fs * (1 - kI)))}" dy="${f1(90 * kI)}" fill="${mix('#FFF6E8', '#8A7A80', kI)}" opacity="${r3(1 - kI)}"`);
    const [tx, ty] = tremor(t, tA2, 8, 0.3), [ux, uy] = tremor(t, tS2, 6, 0.3);
    const z = lerp(1.0, 1.06, prog(t, t0, at(30))) + 0.03 * EZ.snap(prog(t, tA2, tA2 + 0.2)) * (1 - prog(t, tA2 + 0.2, tA2 + 0.8));
    return quadro(olhar(s, lerp(900, 930, prog(t, t0, at(30))), kf(t, [[t0, 450], [tS - 0.5, 450], [tS + 0.2, 520]]), z, tx + ux, ty + uy), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ frase 30: Abraão ouve, cai com o rosto em terra e ri (Gn 17:17)
  const AB = { x: 860, y: 930, s: 0.82 };
  function campoDia(t) {
    let s = deserto(t, { hora: 'dia', y: 560, seed: 83, solX: 200, solY: 150, pedras: false });
    s += tenda(260, 800, 1.2, t, {});
    return s;
  }
  function scOuve(t) {
    const t0 = at(30), tS = pw(30, 'know'), tC = pw(30, 'fell'), fala = t > seg(30) && t < pw(30, 'sarah') + 0.4 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 7)) : 0.15;
    let s = campoDia(t) + luzDoCeu(t, 1420, { op: 1, fala: t < tS ? fala : 0.15, y: 900 });
    const sur = E.inOut(prog(t, pw(30, 'son') - 0.1, pw(30, 'sarah') + 0.3));
    const a = fig({ x: AB.x, y: AB.y, s: AB.s, c: abr(1), t, lean: 4, bob: Math.sin(t * 1.2) * 2, tilt: -5,
      face: { blink: sur > 0.4 ? 0 : piscar(t, 4), look: L2([0.8, -0.5], [0.6, -0.2], sur), wide: 0.3 + 0.5 * sur, open: 0.15 + 0.25 * sur, mouth: 'o', brow: [[-0.25, 0.4 + 0.4 * sur], [-0.25, 0.4 + 0.4 * sur]] },
      armR: { to: L2([96, -150], [150, -230], sur), hand: 'open' }, armL: { to: L2([-96, -150], [-120, -220], sur) } });
    s += a.tudo;
    // "sabe o que Abraão fez?": a câmera empurra até o rosto
    const p = E.inOut(prog(t, tS - 0.2, tC - 0.2));
    const cx = lerp(lerp(1060, 1000, prog(t, t0, tS)), AB.x + 40, p), cy = lerp(560, AB.y - 330, p), z = lerp(lerp(1.0, 1.08, prog(t, t0, tS)), 1.75, p);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // prostrado: ajoelhado e curvado até o chão, girando no quadril (ang 0 = ajoelhado de pé, ~80 = rosto em terra)
  function prostrado(o, chao, ang) {
    const s = o.s, x = o.x, q = clamp(ang / 80, 0, 1), px = x + 6 * s, py = chao - 52 * s - 24 * s * q;
    const L = fig({ ...o, y: chao + 118 * s, noShadow: true }), id = 'b4pr' + (UID++);
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + py + 22 * s)}"/></clipPath>`;
    const rot = (inner) => `<g transform="rotate(${f1(ang)} ${f1(px)} ${f1(py)})">${inner}</g>`;
    const corpo = rot(`<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`);
    const hp = 40 * s + 85 * s * q, xb = x - 175 * s, xp = px - 25 * s * q, xf = px + (60 + 40 * q) * s;
    const barra = `<path d="M ${f1(xb)} ${f1(chao + 4 * s)} C ${f1(xb)} ${f1(chao - hp * 0.7)} ${f1(xp - 110 * s)} ${f1(chao - hp)} ${f1(xp)} ${f1(chao - hp)} C ${f1(xp + 50 * s)} ${f1(chao - hp)} ${f1(xf - 20 * s)} ${f1(chao - hp * 0.75)} ${f1(xf)} ${f1(chao - hp * 0.45 * (1 - q) - 30 * s * q)} L ${f1(xf)} ${f1(chao + 4 * s)} Z" fill="${shade(o.c.robe, 0.94)}" ${stk(6.5 * s)}/>`;
    const sombra = `<ellipse cx="${f1(x + 60 * s * q)}" cy="${f1(chao + 4 * s)}" rx="${f1((180 + 120 * q) * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
    return clip + sombra + corpo + barra + rot(L.cabeca + L.bracoL + L.bracoR);
  }
  function scCai(t) {
    const tC = pw(30, 'fell'), tT = pw(30, 'facedown'), tR = pw(30, 'laughed'), tF = at(31);
    const cv = E.inOut(prog(t, tC, tC + 0.55)), ri = prog(t, tR - 0.1, tR + 0.15);
    const sac = ri > 0 ? Math.abs(Math.sin((t - tR) * 15)) * ri : 0;
    let s = campoDia(t) + luzDoCeu(t, 1420, { op: 0.8, fala: 0.15, y: 900 });
    const X = 820, CH = 930, S = 0.82;
    s += prostrado({ x: X, s: S, c: abr(1), t, bob: -6 * sac,
      face: ri > 0.3 ? riso(t, 0.5 + 0.4 * sac, { look: [0.6, 0.6] }) : { blink: cv > 0.5 ? 1 : piscar(t, 5), wide: 0.4 * (1 - cv), look: [0.6, -0.3] },
      armR: { to: kf2(cv, [[0, [96, -150]], [0.5, [150, -320]], [1, [108, -468]]]), hand: 'mitt' }, armL: { to: kf2(cv, [[0, [-96, -150]], [0.5, [-175, -320]], [1, [-112, -466]]]), hand: 'mitt' } }, CH, 80 * cv - 4 * sac);
    // a poeira onde as mãos e o rosto batem no chão
    const pp = prog(t, tC + 0.45, tC + 1.4);
    if (pp > 0 && pp < 1) for (let i = 0; i < 4; i++) s += puff(X + 260 * S + i * 70 + pp * 70 * (i - 1.5), CH - 10 - pp * 30, 26 + 40 * pp, 0.7 * (1 - pp), t, i, '#E8D6B4');
    const [tx, ty] = tremor(t, tC + 0.45, 10, 0.35);
    const z = kf(t, [[tC, 1.25], [tC + 0.5, 1.12, EZ.snap], [tT + 0.4, 1.2], [tR, 1.26], [tF, 1.42]]);
    const cx = kf(t, [[tC, 900], [tC + 0.6, 1000], [tF, 1060]]), cy = kf(t, [[tC, 640], [tC + 0.6, 720], [tF, 740]]);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frases 31 e 32: Sara ri na entrada da tenda; a voz pergunta (Gn 18:10-14)
  const TS = { x: 900, y: 880, s: 1.6 }, SA = { x: 905, y: 880, s: 0.62 };
  function tendaSara(t, o = {}) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 91, solX: 1700, solY: 380, pedras: false });
    s += tenda(TS.x, TS.y, TS.s, t, { luz: 0.2 });
    s += luzDoCeu(t, 1520, { op: o.luz || 0, fala: o.fala || 0, y: 860 });
    const ri = o.ri || 0, sac = Math.abs(Math.sin(t * 15)) * ri, mao = o.mao ?? ri, sp = o.susto || 0;
    const R = L2([92, -150], [30, -330], mao);
    const a = fig({ x: SA.x, y: SA.y, s: SA.s, c: SARA, t, lean: -3 * sac, bob: -5 * sac, tilt: 4 * sac + 6 * ri * (1 - sp),
      face: ri > 0.3 && sp < 0.5 ? riso(t, 0.3 + 0.3 * sac, { look: [0.6, 0.1] }) : { blink: sp > 0.3 ? 0 : piscar(t, 6), look: L2([0.6, 0.1], [0.75, -0.6], sp), wide: 0.8 * sp, open: 0.2 * sp, mouth: sp > 0.5 ? 'o' : undefined, brow: [[-0.2, 0.7 * sp], [-0.2, 0.7 * sp]] },
      armR: { to: R, hand: 'mitt', front: true }, armL: { to: [-92, -150] } });
    return s + a.tudo;
  }
  function scSara(t) {
    const t0 = at(31), tR = pw(31, 'laugh'), p = E.inOut(prog(t, t0, at(32) + 0.2));
    const ri = E.inOut(prog(t, tR - 0.25, tR + 0.25));
    const s = tendaSara(t, { ri });
    return quadro(olhar(s, lerp(960, SA.x + 20, p), lerp(620, SA.y - 250, p), lerp(1.05, 1.8, p)), { vig: 1.3 });
  }
  function scImpossivel(t) {
    const t0 = at(32), tP = pw(32, 'asked'), tX = pw(32, 'anything'), tF = fim(32);
    const sp = E.inOut(prog(t, tP - 0.2, tP + 0.4)), ri = 1 - sp;
    const fala = falaEntre(t, tX, tF) > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 7)) : 0.1;
    const luz = E.inOut(prog(t, tP - 0.3, tX));
    const s = tendaSara(t, { ri, mao: ri, susto: sp, luz, fala: fala * luz });
    // começa no rosto dela e afasta até a luz aparecer inteira
    const p = E.inOut(prog(t, tP - 0.1, tF + 0.3));
    return quadro(olhar(s, lerp(SA.x + 20, 1200, p), lerp(SA.y - 250, 470, p), lerp(1.8, 1.0, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 33: "No ano seguinte, nasceu Isaque." (Gn 21:2)
  function scIsaque(t) {
    const t0 = at(33), tN = pw(33, 'born'), tI = pw(33, 'isaac'), p = E.inOut(prog(t, t0 + 0.2, at(34) + 0.2));
    let s = deserto(t, { hora: 'aurora', y: 600, seed: 33, solX: 1560, solY: 470, pedras: false });
    s += tenda(520, 820, 1.3, t, {});
    const x = 900, y = 880, sc = 0.72;
    const S = sentado({ x, y, s: sc, c: SARA, t, tilt: 10, face: riso(t, 0.15, { look: [0.1, 0.6], curve: 0.6, open: 0 }),
      armR: { to: [56, -190], hand: 'mitt', front: true }, armL: { to: [-60, -214], hand: 'mitt', front: true } });
    const by = y + 140 * sc - 214 * sc;
    s += S.sombra + S.corpo + S.cabeca + S.joelhos + bebe(x - 4, by, 0.75 * sc * 1.25, t) + S.bracoL + S.bracoR;
    const ri = prog(t, tI - 0.2, tI + 0.2), sac = Math.abs(Math.sin(t * 13)) * ri;
    s += fig({ x: 1190, y: 900, s: 0.8, c: abr(1), t, lean: -8 - 2 * sac, tilt: -8, bob: -3 * sac,
      face: riso(t, 0.35 + 0.35 * sac, { look: [-0.7, 0.5] }), armR: { to: [104, -160] }, armL: { to: L2([-110, -160], [-170, -250], ri), hand: 'open' } }).tudo;
    s += brilho(x, by, 260, 0.35 * prog(t, tN - 0.2, tN + 0.6), 'jzGlowW');
    return quadro(olhar(s, lerp(x, 1030, p), lerp(by - 20, 620, p), lerp(2.1, 1.1, p)), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 34: "Guarda esse menino. Ele ainda vai subir um monte."
  function scMenino(t) {
    const t0 = at(34), t1 = pw(34, 'hes'), p = E.out(prog(t, t0, t1));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 13, solX: 1600, solY: 170, pedras: false });
    s += tenda(380, 840, 1.3, t, {});
    const x = lerp(860, 960, p), vira = E.inOut(prog(t, t0 + 0.3, t0 + 0.8));
    s += fig({ x, y: 920, s: 0.66, c: ISAQUE, t, walk: p < 0.95 ? t * 9 : null, bob: Math.sin(t * 2) * 2,
      face: { ...riso(t, 0.25, { look: L2([0.8, 0], [0.1, 0.05], vira) }), eyes: vira > 0.5 ? undefined : 'feliz', blink: piscar(t, 8), curve: 0.7 },
      armR: { to: L2([110, -130], [120, -170], vira) }, armL: { to: [-110, -130] } }).tudo;
    return quadro(olhar(s, lerp(900, x, p), lerp(640, 920 - 0.66 * 360, p), lerp(1.25, 1.85, E.inOut(prog(t, t0, t1)))), { vig: 1.2 });
  }
  function scMonte(t) {
    const t0 = pw(34, 'hes'), tM = pw(34, 'mountain'), t1 = LIMITES[4], p = E.inOut(prog(t, t0, t1));
    let s = ceu('tarde', t, { solX: 1700, solY: 520 });
    // o monte ao longe, maior que os outros, escurecendo devagar
    const esc = prog(t, tM - 0.3, t1);
    s += montanhas(t, { hora: 'tarde', y: 640, alto: 0.5, seed: 8, vales: [1300] });
    s += `<path d="M 700 660 Q 980 560 1180 340 Q 1290 236 1400 330 Q 1600 520 1900 660 Z" fill="${mix('#8C6A5C', '#4A3640', esc)}" ${stk(6, shade('#4A3640', 0.7))}/>`;
    s += `<path d="M 1290 252 Q 1250 330 1180 400 M 1330 270 Q 1380 340 1460 400" fill="none" stroke="${mix('#B08A78', '#5E4652', esc)}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    const A = areia('tarde');
    s += `<path d="M -700 700 Q 300 660 1000 720 Q 1800 780 2620 700 L 2620 1600 L -700 1600 Z" fill="${A[1]}" ${stk(5, shade(A[1], 0.8))}/>`;
    s += `<path d="M -700 860 Q 400 780 960 820 Q 1500 860 2620 800 L 2620 1600 L -700 1600 Z" fill="${A[2]}" ${stk(5, shade(A[2], 0.75))}/>`;
    s += costas({ x: 900, y: 880, s: 0.56, c: ISAQUE, t, bob: Math.sin(t * 1.5) * 2, tilt: 4, luz: [1, 0.6], armL: { to: [-104, -140] }, armR: { to: [104, -140] } }).tudo;
    s += tinta('#5A3A50', 0.25 * esc);
    return quadro(olhar(s, lerp(930, 1120, p), lerp(700, 520, p), lerp(1.55, 1.0, p)), { vig: 1.4 });
  }

  const som = [
    [at(25), 'vento_a', 0.25, at(26) - at(25)],
    [at(26), 'grilos', 0.2, at(27) - at(26)], [pw(26, 'nation') - 0.2, 'ceu_abre', 0.35],
    [pw(27, 'ten'), 'whoosh2', 0.35], [pw(27, 'twenty'), 'whoosh2', 0.35], [wtn(27, 'twentyfour', 1, -0.04), 'whoosh2', 0.35], [wtn(27, 'twentyfour', 1), 'grilos', 0.2, at(28) - wtn(27, 'twentyfour', 1)],
    [at(28), 'vento_a', 0.2, pw(28, 'I') - at(28)], [pw(28, 'appeared') - 0.3, 'ceu_abre', 0.45],
    [pw(28, 'I') + 0.3, 'carimbo', 0.45], [pw(28, 'I') + 0.3, 'sino_grave', 0.3],
    [pw(29, 'abram') - 0.1, 'whoosh2', 0.25], [pw(29, 'abraham'), 'tinido_a', 0.35], [pw(29, 'sarai') - 0.1, 'whoosh2', 0.25], [pw(29, 'sarah'), 'tinido_a', 0.3],
    [at(30), 'brisa', 0.2, pw(30, 'fell') - at(30)], [pw(30, 'fell') + 0.45, 'baque', 0.45],
    [at(31), 'pano', 0.3],
    [pw(32, 'asked') - 0.3, 'ceu_abre', 0.4],
    [at(33), 'passaros', 0.25, at(34) - at(33)], [pw(33, 'born'), 'sino_grave', 0.25],
    [pw(34, 'hes'), 'vento_a', 0.3, LIMITES[4] - pw(34, 'hes')], [pw(34, 'mountain'), 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: at(25), b: at(26), f: scEspera, ref: null, cut: true },
    { a: at(26), b: at(27), f: scPromessa, ref: [[at(26), 'Genesis 12:4']], cut: true, dark: true },
    { a: at(27), b: at(28), f: scAnos, ref: null, cut: true },
    { a: at(28), b: pw(28, 'I'), f: scNoventa, ref: [[at(28), 'Genesis 17:1']], cut: true },
    { a: pw(28, 'I'), b: pw(29, 'changed'), f: (t) => nomeCard(t, pw(28, 'I'), 2, { heb: pw(28, 'el'), tempos: [pw(28, 'god'), pw(28, 'almighty')] }), ref: null, cut: true, dark: true },
    { a: pw(29, 'changed'), b: at(30), f: scNomes, ref: [[pw(29, 'changed'), 'Genesis 17:5']], cut: true, dark: true },
    { a: at(30), b: pw(30, 'fell'), f: scOuve, ref: [[at(30), 'Genesis 17:17']], cut: true },
    { a: pw(30, 'fell'), b: at(31), f: scCai, ref: null, cut: true },
    { a: at(31), b: at(32), f: scSara, ref: [[at(31), 'Genesis 18:12']], cut: true },
    { a: at(32), b: at(33), f: scImpossivel, ref: [[at(32), 'Genesis 18:14']] },
    { a: at(33), b: at(34), f: scIsaque, ref: [[at(33), 'Genesis 21:2']], cut: true },
    { a: at(34), b: pw(34, 'hes'), f: scMenino, ref: null, cut: true },
    { a: pw(34, 'hes'), b: LIMITES[4], f: scMonte, ref: null, cut: true },
  ] };
})();
