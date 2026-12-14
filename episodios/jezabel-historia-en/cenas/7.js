// Bloco 7: o fecho e o próximo vídeo (frases 93 a 99). De LIMITES[6] (at(93)) a LIMITES[7] (AUDIO_END + 0.2).
// Planos: o anel do rei caído na poeira; a câmera sobe e mostra o campo junto ao muro (a cova vazia) e a vinha de
// Nabote ao nascer do sol; a vinha largada com o tempo passando; Jeú lembrando; a memória de Elias ("Ontem, vi o
// sangue de Nabote"); o broto na videira seca; o sol nascendo e o céu aberto; a batalha ao longe; Acabe disfarçado;
// o rei da Síria dá a ordem; o arqueiro atira ao acaso; a flecha voa; corte para preto antes de acertar.
const BLOCO_7 = (() => {
  // ---------------------------------------------------------------- peças deste bloco
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);                 // = wordTime do lib.js (que tira 0,04 s), já na carga do bloco
  const arco = (p, x0, x1, yb, yt) => [lerp(x0, x1, p), yb - (yb - yt) * Math.sin(p * PI)];
  function escuro(x, y, r, op = 0.55, cor = '#0F1030') {
    const id = 'b7e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="0.25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${op}"/></radialGradient><rect x="-1600" y="-1400" width="5200" height="4000" fill="url(#${id})"/>`;
  }
  // desfoque com a região presa à área visível (o do boneco-lib mede a caixa do cenário inteiro, ~3000 px, e fica pesado)
  const DESF = `<defs>${[3, 7, 16].map((d) => `<filter id="b7q${d}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="2240" height="1400"><feGaussianBlur stdDeviation="${d}"/></filter>`).join('')}</defs>`;
  // câmera que põe o ponto (wx, wy) do cenário no centro do quadro (o cam do lib.js fixa o ponto onde ele está)
  const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
  // silhueta de uma cor só (em sRGB, para a cor sair como pedida)
  const silF = (id, hex) => { const c = [1, 3, 5].map((k) => r3(parseInt(hex.slice(k, k + 2), 16) / 255)); return `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 ${c[0]}  0 0 0 0 ${c[1]}  0 0 0 0 ${c[2]}  0 0 0 1 0"/></filter>`; };
  // tufos de mato crescendo (h de 0 a 1)
  function capim(x0, x1, y, h, seed, cor = '#8A8A5A') {
    const r = rng(seed);
    let s = '';
    for (let x = x0; x < x1; x += 30 + r() * 50) { const k = (0.6 + r() * 0.8) * h, dy = r() * 30; if (k > 0.05) s += `<path d="M ${f1(x)} ${f1(y + dy)} q ${f1(6 * k)} ${f1(-40 * k)} ${f1(-10 * k)} ${f1(-70 * k)} M ${f1(x + 10)} ${f1(y + dy)} q ${f1(4 * k)} ${f1(-34 * k)} ${f1(20 * k)} ${f1(-56 * k)} M ${f1(x - 8)} ${f1(y + dy)} q ${f1(-6 * k)} ${f1(-26 * k)} ${f1(-24 * k)} ${f1(-44 * k)}" stroke="${cor}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // anel do rei deitado no chão (achatado pela perspectiva) e o brilho de estrela
  const anelDeitado = (x, y, s, rot = -10) => `<ellipse cx="${f1(x + 40 * s)}" cy="${f1(y + 14 * s)}" rx="${f1(80 * s)}" ry="${f1(16 * s)}" fill="#2A1A14" opacity="0.35"/>` + G(x, y, s,
    `<ellipse cx="0" cy="0" rx="52" ry="20" fill="none" stroke="${OL}" stroke-width="22"/><ellipse cx="0" cy="0" rx="52" ry="20" fill="none" stroke="url(#jzGold)" stroke-width="12"/><path d="M -40 -6 Q 0 -22 40 -6" fill="none" stroke="#FFF6CF" stroke-width="4" opacity="0.8"/>` +
    `<ellipse cx="56" cy="-8" rx="30" ry="20" fill="url(#jzGold)" ${stk(5)}/><ellipse cx="58" cy="-10" rx="16" ry="11" fill="#BB515E" ${stk(3)}/><ellipse cx="54" cy="-14" rx="5" ry="3" fill="#FFFFFF" opacity="0.7"/>`, rot);
  const estrela = (x, y, k, rot = 0) => (k > 0.02 ? `<path d="M 0 -40 L 8 -8 L 40 0 L 8 8 L 0 40 L -8 8 L -40 0 L -8 -8 Z" fill="#FFFBE6" opacity="${r3(Math.min(1, k * 1.2))}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(0.3 + 0.9 * k)})"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(60 * k)}" fill="url(#jzGlowW)" opacity="${r3(0.7 * k)}"/>` : '');
  // poeira que o vento leva rente ao chão
  function poeiraVento(t, n, seed, y0, y1, sp = 320, cor = '#E8CDB0', op = 0.6) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) { const y = y0 + r() * (y1 - y0), v = sp * (0.6 + r() * 0.8), x = ((r() * 2600 + t * v) % 2600) - 400, rr = 2 + r() * 4; s += `<ellipse cx="${f1(x)}" cy="${f1(y + Math.sin(t * 3 + i) * 6)}" rx="${f1(rr * 2)}" ry="${f1(rr)}" fill="${cor}" opacity="${r3(op * (0.4 + 0.6 * r()))}"/>`; }
    return s;
  }

  // ---------------------------------------------------------------- 93. "Ela usou o selo de um rei pra tirar a terra de um homem."
  // Close no chão, de madrugada: o anel do rei caído na poeira. Brilha no "selo"; no "terra" o vento cobre de pó.
  const TA = wt(93, 'And') - 0.12;                                  // corte: "E terminou sem túmulo"
  function scAnel(t) {
    const a = LIMITES[6], tS = pw(93, 'seal'), tT = pw(93, 'land');
    let fundo = ceu('aurora', t) + muro(-500, 90, 2420, 430, MURO, 61, 76) + rect(-500, 40, 2920, 56, MURO.base);
    fundo += `<circle cx="-100" cy="380" r="700" fill="url(#jzGlow)" opacity="0.55"/>`;
    let s = DESF + `<g filter="url(#b7q16)">${fundo}</g>`;
    s += rect(-500, 410, 2920, 1100, '#A88A76') + `<rect x="-500" y="410" width="2920" height="200" fill="#C7A68E" opacity="0.6" filter="url(#jzBlur16)"/>`;
    // pedrinhas com luz rasante da esquerda (sombras compridas para a direita)
    const r = rng(19);
    for (let i = 0; i < 70; i++) {
      const x = -300 + r() * 2500, y = 450 + Math.pow(r(), 0.8) * 650, k = 0.4 + (y - 450) / 650 * 1.4, w = (10 + r() * 22) * k, h = w * 0.55;
      if (Math.abs(x - 980) < 140 && Math.abs(y - 700) < 60) continue;
      s += `<ellipse cx="${f1(x + w * 1.6)}" cy="${f1(y + h * 0.4)}" rx="${f1(w * 1.9)}" ry="${f1(h * 0.5)}" fill="#5A4034" opacity="0.32"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(h)}" fill="${['#B89880', '#9C7E6A', '#C9AE96'][i % 3]}" ${stk(2.5 * k)}/><ellipse cx="${f1(x - w * 0.35)}" cy="${f1(y - h * 0.3)}" rx="${f1(w * 0.4)}" ry="${f1(h * 0.3)}" fill="#F2D6BA" opacity="0.5"/>`;
    }
    for (let i = 0; i < 6; i++) { const x = 200 + i * 330, y = 800 + (i % 3) * 70; s += `<path d="M ${x} ${y} l 40 10 l 30 -12 l 46 16" fill="none" stroke="#7A6050" stroke-width="4" opacity="0.6"/>`; }
    // o anel, meio enterrado
    s += anelDeitado(960, 700, 2.6) + `<path d="M 800 740 Q 860 704 940 738 Q 880 760 800 740 Z" fill="#A88A76"/><path d="M 800 740 Q 860 704 940 738" fill="none" stroke="#C9AE96" stroke-width="4"/>`;
    const gl = Math.sin(prog(t, tS - 0.08, tS + 0.55) * PI);
    s += estrela(1130, 664, gl, 20 * prog(t, tS, tS + 0.6));
    // o vento: grãos de poeira; no "terra" uma rajada cobre o anel de pó
    const raj = E.inOut(prog(t, tT - 0.2, tT + 0.9));
    s += poeiraVento(t, 50 + Math.round(40 * raj), 5, 480, 1060, 300 + 500 * raj);
    s += `<ellipse cx="${f1(800 + 500 * raj)}" cy="720" rx="${f1(500 * raj)}" ry="120" fill="#D9BDA3" opacity="${r3(0.35 * raj * (1 - prog(t, tT + 0.7, TA)))}" filter="url(#jzBlur16)"/>`;
    // capim seco em primeiro plano, desfocado
    s += `<g filter="url(#jzBlur7)">${capim(-200, 600, 1110, 3.2, 4, '#6A5A3A')}${capim(1500, 2200, 1100, 3.0, 8, '#6A5A3A')}</g>`;
    return out(cam(s, 980, 650, 1.0 + 0.09 * prog(t, a, TA)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 93. "E terminou sem túmulo, no chão da mesma cidade."
  // A câmera sobe do chão: o anel pequeno, a cova aberta e vazia com a pá, o muro de Jezreel e, à direita da torre,
  // a vinha de Nabote, com o sol nascendo atrás dos morros.
  function scRevela(t) {
    const a = TA, b = at(94);
    let s = campoMuro(t, { hora: 'aurora', seed: 23 });
    // à direita da torre do canto, a vinha (o mesmo céu de madrugada)
    const id = 'b7v' + (UID++);
    s += `<clipPath id="${id}"><rect x="1250" y="-500" width="1300" height="2100"/></clipPath><g clip-path="url(#${id})">${vinhaW(t, { hora: 'aurora', semPalacio: true, seca: 0.55 })}</g>`;
    const ids = 'b7so' + (UID++);
    s += `<clipPath id="${ids}"><rect x="1320" y="-500" width="1300" height="1000"/></clipPath><g clip-path="url(#${ids})"><circle cx="1760" cy="500" r="330" fill="url(#jzGlow)" opacity="0.75"/><circle cx="1760" cy="${f1(520 - 30 * prog(t, a, b))}" r="64" fill="#FFE9B0"/></g>`;
    // a torre do canto e a mureta que separa o campo da vinha
    s += muro(1170, 120, 1330, 790, MURO, 13, 70) + `<rect x="1170" y="120" width="160" height="670" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(1162 + i * 62, 70, 42, 54, MURO.base, stk(5))).join('') + `<rect x="1290" y="124" width="36" height="660" fill="#000" opacity="0.12"/>`;
    s += `<path d="M 1330 790 L 1300 1500 L 1220 1500 L 1250 790 Z" fill="#C9AE90" ${stk(6)}/>` + [880, 990, 1110, 1250].map((y) => `<line x1="${1250 - (y - 790) * 0.04}" y1="${y}" x2="${1330 - (y - 790) * 0.04}" y2="${y + 8}" stroke="#9A8068" stroke-width="4"/>`).join('');
    // a cova aberta, vazia, e a pá largada no monte de terra
    s += `<ellipse cx="860" cy="890" rx="170" ry="38" fill="#3A2A26" ${stk(6)}/><ellipse cx="860" cy="884" rx="150" ry="28" fill="#2A1E1C"/>`;
    s += `<path d="M 1010 900 Q 1080 830 1170 900 Z" fill="#8A6A5A" ${stk(6)}/>` + G(1090, 850, 1, `<line x1="0" y1="0" x2="0" y2="-200" ${stk(14)}/><line x1="0" y1="0" x2="0" y2="-200" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/><path d="M -24 0 L 24 0 L 18 50 Q 0 64 -18 50 Z" fill="#9A9CA3" ${stk(5)}/>`, 24);
    s += anelDeitado(640, 1010, 0.55) + estrela(646, 986, 0.25 + 0.2 * Math.sin(t * 3), 0);
    s += passaros(t, 4, 140, 41, '#4A3A44') + poeiraVento(t, 30, 9, 740, 1100, 260, '#D9BDA3', 0.45);
    const p = E.inOut(prog(t, a, b - 0.2));
    return out(olhar(s, lerp(700, 960, p), lerp(975, 540, p), lerp(2.6, 1.0, p)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 94. "Por mais de dez anos, pareceu que ninguém tinha visto."
  // A vinha largada, com o tempo passando: folhas caem e voltam, os dias piscam, o mato cresce no caminho.
  // Em "pareceu que ninguém tinha visto" tudo desacelera e fica parado, seco e vazio.
  function scVinhaTempo(t) {
    const a = at(94), b = at(95), tP = pw(94, 'looked');
    const vel = 1 - E.inOut(prog(t, tP - 0.3, tP + 0.6));                       // o lapso para no "pareceu"
    const L = (tP - a) * 1 + (t > tP - 0.3 ? 0 : 0);
    // tempo do lapso: corre rápido e depois quase para
    const tl = t < tP - 0.3 ? (t - a) : (tP - 0.3 - a) + (t - (tP - 0.3)) * lerp(0.15, 1, vel);
    const ciclos = tl / 0.6, f = ciclos % 1, noite = vel > 0.05 ? (Math.floor(ciclos) % 2 === 1 ? Math.sin(f * PI) : 0) * vel : 0;
    const estacao = 0.55 + 0.38 * Math.sin(tl * 3.2);
    const seca = lerp(0.88, estacao, vel);
    let s = vinhaW(a + tl * 6, { hora: 'dia', seca, nuvens: false });
    // o sol e as nuvens correndo (só no céu, à direita da torre)
    const id = 'b7c' + (UID++);
    let ceuL = '';
    const dia = Math.floor(ciclos) % 2 === 0, [sx, sy] = arco(f, 600, 2100, 520, 100);
    if (vel > 0.05 && dia) ceuL += `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="200" fill="url(#jzGlowW)" opacity="${r3(0.7 * vel)}"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="52" fill="#FFF6D6" opacity="${r3(vel)}"/>`;
    for (let i = 0; i < 4; i++) ceuL += cloud(((i * 700 + tl * 1700 * vel + (t - a) * 20) % 2900) - 500, 90 + i * 60, 0.9 - i * 0.12);
    s += `<clipPath id="${id}"><rect x="580" y="-500" width="2000" height="960"/></clipPath><g clip-path="url(#${id})">${ceuL}</g>`;
    // o mato tomando o caminho do meio da vinha
    s += capim(-300, 2300, 900, 0.5 + 1.1 * prog(t, a, tP), 31, '#8A8A5A') + capim(-300, 2300, 1060, 0.4 + 1.3 * prog(t, a, tP), 33, '#7A7A4A');
    // folhas secas caindo no lapso
    const r = rng(12);
    for (let i = 0; i < 26; i++) { const x0 = r() * 2200 - 200, sp = 300 + r() * 300, y = ((r() * 1200 + tl * sp * 3) % 1300) - 150, x = x0 + Math.sin(tl * 6 + i) * 60; s += `<ellipse cx="0" cy="0" rx="13" ry="7" fill="${i % 2 ? '#B8943A' : '#9A6A3A'}" ${stk(2.5)} opacity="${r3(vel)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(tl * 500 + i * 40)})"/>`; }
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#0E1430" opacity="${r3(0.5 * noite)}"/>`;
    const bate = vel > 0.05 ? `<rect x="-600" y="-500" width="3200" height="2200" fill="#000" opacity="${r3(0.08 * Math.abs(Math.sin(t * 41)) * vel)}"/>` : '';
    return out(cam(s + bate, 1000, 620, 1.02 + 0.08 * E.inOut(prog(t, a, b))), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 95. "Mas a sentença que Jeú lembrou começava assim:"
  // Close de Jeú de madrugada, o olhar baixo, depois longe; em "começava assim" a imagem vira película (sépia).
  const TD = pw(95, 'yesterday', -0.25);
  function jeuClose(t) {
    const a = at(95), tL = pw(95, 'remembered'), tC = pw(95, 'began');
    const ergue = E.inOut(prog(t, tL - 0.2, tL + 0.5)), longe = E.inOut(prog(t, tC, tC + 0.6));
    const idf = 'b7f' + (UID++);
    let s = ceu('aurora', t) + `<linearGradient id="${idf}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B89878" stop-opacity="0"/><stop offset="0.25" stop-color="#B89878"/><stop offset="1" stop-color="#8A7060"/></linearGradient><radialGradient id="${idf}v"><stop offset="0" stop-color="#7A7048" stop-opacity="0.8"/><stop offset="1" stop-color="#7A7048" stop-opacity="0"/></radialGradient><linearGradient id="${idf}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9B094"/><stop offset="0.8" stop-color="#C9B094"/><stop offset="1" stop-color="#C9B094" stop-opacity="0"/></linearGradient>`;
    s += `<rect x="-600" y="380" width="3200" height="1400" fill="url(#${idf}m)"/><rect x="-600" y="-200" width="1000" height="1100" fill="url(#${idf}w)"/>`;
    const r = rng(7);
    for (let i = 0; i < 26; i++) { const row = i % 3, x = -300 + (i * 157) % 2400, y = 600 + row * 120; s += `<ellipse cx="${x}" cy="${y}" rx="${90 + row * 40}" ry="${50 + row * 24}" fill="url(#${idf}v)" opacity="${r3(0.6 + 0.3 * r())}"/>`; }
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#2A1A24" opacity="0.2"/>`;
    s += `<circle cx="1500" cy="420" r="900" fill="url(#jzGlow)" opacity="0.4"/>`;
    const S = 2.1;
    s += fig({ x: 820, y: 470 + 398 * S, s: S, c: JEU, t, noShadow: true, bob: Math.sin(t * 2) * 2, cloakWind: 0.15, hy: lerp(14, 0, ergue), tilt: lerp(4, -3, ergue),
      face: { look: [lerp(0.2, 0.7, ergue), lerp(0.85, lerp(0, -0.25, longe), ergue)], lid: lerp(0.45, 0.25, ergue), brow: [[lerp(0.3, -0.2, longe), lerp(0, 0.35, longe)], [lerp(0.3, -0.2, longe), lerp(0, 0.35, longe)]], curve: -0.2, blink: t > tC ? 0 : piscar(t, 1.1), plume: Math.sin(t * 2.6) * 6 },
      armL: { to: [-112, -140], hand: 'fist' }, armR: { to: [112, -140], hand: 'fist' } }).tudo;
    s += `<g transform="translate(0 0)">${ciscos(t, 1100, 200, 800, 700, 18, 5, '#FFE4B8')}</g>`;
    return s;
  }
  function scJeuLembra(t) {
    const a = at(95), tC = pw(95, 'began'), vira = E.in(prog(t, tC - 0.1, TD));
    const s = cam(jeuClose(t), 900, 520, 1.0 + 0.05 * prog(t, a, TD));
    if (vira <= 0.01) return out(s, { vig: 1.1 });
    return { svg: BONECO_DEFS + s + `<g opacity="${r3(vira)}" filter="url(#jzSepia)">${s}</g>` + `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.5 * Math.pow(vira, 3))}"/>` + vig(1.1 + 0.4 * vira), html: '' };
  }

  // ---------------------------------------------------------------- 95. memória: "Ontem, vi o sangue de Nabote."
  // Elias, na vinha, diz a frase a Acabe (a boca com a voz); Acabe recua; atrás dele, no carro, o jovem Jeú ouve.
  function scMemoria(t) {
    const a = TD, b = at(96), tO = pw(95, 'yesterday'), tSg = pw(95, 'blood'), boca = falaEntre(t, tO, fim(95));
    let s = vinhaW(t, {});
    // o jovem Jeú no carro, parado, ouvindo (2 Kings 9:25)
    s += biga({ x: 170, y: 880, s: 0.78, gallop: null, spin: 0, t, rider: { c: JEU, face: { look: [1, 0.05], lid: 0.2, brow: [[0.2, 0.1], [0.2, 0.1]], blink: piscar(t, 2.0) } } });
    // Acabe recua, suando, a coroa entortando
    const recua = E.out(prog(t, tO - 0.1, tO + 0.5)), treme = Math.sin(t * 34) * 2.5 * recua;
    s += fig({ x: lerp(800, 740, recua) + treme, y: 990, s: 1.1, c: ACABE, t, lean: -8 * recua, hy: 6 * recua,
      face: { wide: 0.4 + 0.5 * recua, look: [1, 0], curve: -0.7, mw: 22, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: recua > 0.4, crownRot: -12 * recua, blink: 0 },
      armL: { to: [lerp(-108, -160, recua), lerp(-128, -330, recua)], hand: 'open' }, armR: { to: [lerp(108, 80, recua), lerp(-128, -240, recua)], hand: 'open', front: true } }).tudo;
    // Elias fala: aponta Acabe e, no "sangue de Nabote", aponta o chão
    const aponta = EZ.over(prog(t, a + 0.15, a + 0.4)), chao = E.inOut(prog(t, tSg - 0.15, tSg + 0.2));
    s += fig({ x: 1260, y: 990, s: 1.12, c: ELIAS, t, lean: -3, hy: boca * 5, bob: Math.sin(t * 2.4) * 2, tilt: -4 + 3 * chao,
      face: { look: [lerp(-1, -0.6, chao), lerp(0.05, 0.7, chao)], brow: [[1.1, 0], [1.1, 0]], open: boca, curve: -0.4, mw: 30, blink: boca > 0 ? 0 : piscar(t, 0.6) },
      armL: { to: [lerp(lerp(-108, -255, aponta), -200, chao), lerp(lerp(-128, -300, aponta), -60, chao) + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 }, armR: { to: [112, -150], hand: 'fist' } }).tudo;
    return memoria(cam(s, 900, 560, 1.04 + 0.05 * prog(t, a, b)), t, a);
  }

  // ---------------------------------------------------------------- 96. "Se fizeram uma injustiça com você, e parece que ninguém viu,"
  // Close num toco de videira seca, ao amanhecer: a luz chega e um broto verde sai do toco e abre uma folha.
  const TF = wt(96, 'no') - 0.13;
  function folhaUva(x, y, s, rot) {
    return G(x, y, s, `<path d="M 0 0 C -30 -10 -60 -40 -52 -70 C -70 -84 -56 -112 -30 -104 C -24 -130 24 -130 30 -104 C 56 -112 70 -84 52 -70 C 60 -40 30 -10 0 0 Z" fill="#7EA84A" ${stk(5)}/><path d="M 0 -4 L 0 -100 M 0 -40 L -36 -74 M 0 -40 L 36 -74" stroke="#5E8A36" stroke-width="5" fill="none" stroke-linecap="round"/>`, rot);
  }
  function scBroto(t) {
    const a = at(96), b = TF, tCo = pw(96, 'you'), tPa = pw(96, 'feels');
    const luz = E.inOut(prog(t, a, tCo + 0.4)), cresce = E.out(prog(t, tCo, tPa + 0.1)), abre = EZ.over(prog(t, tPa - 0.35, tPa + 0.2)), abre2 = EZ.over(prog(t, tPa, tPa + 0.4));
    let fundo = ceu('aurora', t) + hills(560, 50, 0.003, 11, '#9A7E70') + rect(-500, 600, 2920, 900, '#B89880');
    for (let i = 0; i < 9; i++) { const x = -300 + i * 300, k = 0.9; fundo += `<line x1="${x}" y1="760" x2="${x}" y2="600" stroke="#5A4630" stroke-width="16"/><circle cx="${x - 30}" cy="610" r="34" fill="#9A8A5A"/><circle cx="${x + 30}" cy="600" r="30" fill="#8A7A4A"/>`; }
    let s = DESF + `<g filter="url(#b7q16)">${fundo}</g>`;
    s += `<circle cx="300" cy="200" r="${f1(800 + 500 * luz)}" fill="url(#jzGlow)" opacity="${r3(0.3 + 0.6 * luz)}"/><circle cx="200" cy="120" r="${f1(300 + 200 * luz)}" fill="url(#jzGlowW)" opacity="${r3(0.5 * luz)}"/>`;
    // o arame e o toco retorcido, seco
    s += `<line x1="-400" y1="430" x2="2400" y2="420" stroke="#4A3A2A" stroke-width="6"/>`;
    const tronco = 'M 760 1200 C 740 1000 820 900 790 760 C 770 660 840 600 860 520 C 870 470 900 440 940 430 L 1700 420 L 1700 448 L 960 462 C 920 470 910 520 900 560 C 880 640 850 700 870 800 C 890 920 840 1020 880 1200 Z';
    s += `<path d="${tronco}" fill="#6A5038" ${stk(7)}/><path d="${tronco}" fill="url(#jzShBody)"/>`;
    s += `<path d="M 800 1100 C 790 1000 830 940 815 840 M 830 760 C 820 700 860 650 870 600 M 1000 440 L 1300 432 M 1400 436 L 1650 430 M 845 1160 C 830 1060 870 980 850 880 M 812 700 Q 820 660 840 640" stroke="#4A3626" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/><path d="M 790 760 C 770 660 840 600 860 520" fill="none" stroke="#C9A070" stroke-width="5" opacity="${r3(0.6 * luz)}" stroke-linecap="round"/>`;
    s += `<path d="M 1300 440 q 30 40 0 70 q -30 30 6 60 M 1560 430 q -26 44 6 70" stroke="#6A5038" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="880" cy="600" r="22" fill="#5A4430" ${stk(5)}/>`;
    // o broto: o caule cresce do nó e as folhas abrem
    if (cresce > 0) {
      const L = 190 * cresce, ex = 880 + Math.sin(cresce * 1.2) * L * 0.55, ey = 600 - L * 0.95;
      s += `<path d="M 880 600 Q ${f1(880 + L * 0.15)} ${f1(600 - L * 0.6)} ${f1(ex)} ${f1(ey)}" fill="none" ${stk(14)}/><path d="M 880 600 Q ${f1(880 + L * 0.15)} ${f1(600 - L * 0.6)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#8ABA54" stroke-width="7" stroke-linecap="round"/>`;
      if (abre2 > 0) s += folhaUva(880 + L * 0.12, 600 - L * 0.45, 0.6 * abre2, -60);
      if (abre > 0) s += folhaUva(ex, ey, 0.95 * abre, 20 + Math.sin(t * 1.5) * 3);
      s += `<path d="M ${f1(ex)} ${f1(ey)} q 18 -20 6 -36 q -10 -10 -16 2" fill="none" stroke="#8ABA54" stroke-width="5" stroke-linecap="round" opacity="${r3(cresce)}"/>`;
    }
    // o raio de sol que chega até o broto, com poeira na luz
    s += `<path d="M ${f1(-200 + 500 * luz)} -400 L ${f1(300 + 500 * luz)} -400 L ${f1(1050)} 700 L ${f1(800)} 700 Z" fill="url(#jzBeam)" opacity="${r3(0.5 * luz)}"/>` + ciscos(t, 400, 0, 700, 700, 24, 3, '#FFF1CF');
    if (abre > 0) s += `<circle cx="960" cy="420" r="${f1(160 + 80 * abre)}" fill="url(#jzGlowW)" opacity="${r3(0.35 * abre)}"/>`;
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#FFB84A" opacity="${r3(0.14 * luz)}"/><rect x="-600" y="-500" width="3200" height="2200" fill="#1A0E1A" opacity="${r3(0.35 * (1 - luz))}"/>`;
    return out(cam(s, 900, 560, 1.0 + 0.1 * E.inOut(prog(t, a, b))), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 96. "...Deus viu." (e 0,9 s de silêncio)
  // A vinha inteira ao nascer do sol: o sol aparece atrás dos morros no "Deus viu", a luz toma tudo e a câmera
  // sobe devagar para o céu aberto.
  function scCeu(t) {
    const a = TF, b = at(97), tD = pw(96, 'God');
    const nasce = E.out(prog(t, tD - 0.7, tD + 0.6)), luz = E.inOut(prog(t, tD - 0.2, tD + 1.2));
    let s = vinhaW(t, { hora: 'aurora', seca: 0.7 });
    // o sol nasce atrás dos morros (a máscara tem a forma dos morros e do chão do vinhaW)
    const idm = 'b7m' + (UID++), SX = 1120;
    const mask = `<mask id="${idm}" maskUnits="userSpaceOnUse" x="-600" y="-500" width="3200" height="2200"><rect x="-600" y="-500" width="3200" height="2200" fill="#fff"/>${hills(470, 60, 0.0026, 11, '#000', 0, -500, 2420)}${hills(530, 40, 0.004, 13, '#000', t * 2, -500, 2420)}<rect x="-600" y="560" width="3200" height="1200" fill="#000"/><rect x="-600" y="-500" width="1160" height="1400" fill="#000"/></mask>`;
    const sy = lerp(600, 380, nasce);
    s += mask + `<g mask="url(#${idm})"><circle cx="${SX}" cy="${f1(sy)}" r="${f1(260 + 200 * luz)}" fill="url(#jzGlowW)" opacity="0.9"/><circle cx="${SX}" cy="${f1(sy)}" r="78" fill="#FFF3C8"/></g>`;
    // raios de luz que giram devagar
    let rs = '';
    for (let i = 0; i < 14; i++) { const an = (i / 14) * PI * 2 + t * 0.05, a2 = an + 0.05; rs += `<path d="M ${SX} ${f1(sy)} L ${f1(SX + Math.cos(an) * 2200)} ${f1(sy + Math.sin(an) * 2200)} L ${f1(SX + Math.cos(a2) * 2200)} ${f1(sy + Math.sin(a2) * 2200)} Z" fill="#FFF1CF"/>`; }
    s += `<g opacity="${r3(0.16 * luz)}">${rs}</g>`;
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#FFD9A0" opacity="${r3(0.22 * luz)}"/>` + ciscos(t, 200, 100, 1600, 800, 30, 7, '#FFF4DA');
    s += passaros(t, 5, 120, 43, '#4A3A44');
    const sobe = E.inOut(prog(t, tD - 0.1, b + 0.2));
    return out(olhar(s, lerp(1000, 1080, sobe), lerp(560, 200, sobe), lerp(1.06, 1.0, sobe)), { vig: lerp(0.9, 0.5, luz) });
  }

  // ---------------------------------------------------------------- 97. "E a sentença de Acabe?"
  // Corte seco: um campo de batalha ao longe, na poeira: os dois exércitos, estandartes e carros.
  const ARAMEU = (i) => ({ ...SOLDADO(i), robe: ['#3E4A6B', '#4A3E5E', '#3A4A5A'][i % 3], sleeve: '#2E3A52', trim: '#A9B0C0' });
  const REI_ARA = { skin: '#B37B50', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 22, robe: '#2E3E6E', costume: 'rei', trim: '#C9C2B6', crown: true, gems: ['#2383E2', '#E4B750'], cloak: '#1E2A4E', shoe: '#22283A' };
  function campoBatalha(t, o = {}) {
    let s = ceu('tarde', t, { solX: 1300, solY: 260 }) + `<rect x="-600" y="-500" width="3200" height="2200" fill="#E8C9A0" opacity="0.35"/>`;
    s += hills(560, 70, 0.002, 81, '#C9A882', t * 2) + hills(640, 50, 0.003, 83, '#B8946E', t * 4);
    s += rect(-600, 680, 3200, 900, '#C9A47A') + `<rect x="-600" y="660" width="3200" height="80" fill="#E8C9A0" opacity="0.5" filter="url(#b7q16)"/>`;
    return DESF + s;
  }
  function exercito(t, x0, x1, y0, y1, c, sil, seed, o = {}) {
    let s = multidao(t, { x0, x1, y0, y1, fileiras: o.fileiras || 4, n: o.n || 18, s0: o.s0 || 0.16, s1: o.s1 || 0.26, c, seed, sil, silFileiras: o.fileiras || 4, olhar: o.olhar || 0, pula: o.pula || 0, bracos: (i, tt) => 0.92 + 0.08 * Math.sin(tt * 2 + i) });   // bracos do figP: 1 = baixos
    const r = rng(seed + 5);
    for (let i = 0; i < (o.lancas || 26); i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0) * 0.6, h = 90 + r() * 60; s += `<line x1="${f1(x)}" y1="${f1(y - 30)}" x2="${f1(x + 6)}" y2="${f1(y - 30 - h)}" stroke="${sil}" stroke-width="4"/>`; }
    return s;
  }
  function scBatalha(t) {
    const a = at(97), b = at(98);
    let s = campoBatalha(t);
    const SA = '#5A4A50', SB = '#4A4458';
    s += exercito(t, -350, 780, 700, 770, SOLDADO, SA, 3) + exercito(t, 1180, 2300, 700, 770, ARAMEU, SB, 7);
    [[-100, 0], [200, 1], [520, 2]].forEach(([x, k]) => { s += bandeira(x, 520, 70, t + k, '#8C6A4A'); });
    [[1300, 0], [1650, 1], [2000, 2]].forEach(([x, k]) => { s += bandeira(x, 520, 70, t + k, '#4A5A7A'); });
    // carros sírios pequenos, levantando poeira
    s += `<defs>${silF('b7sil', SB)}</defs><g filter="url(#b7sil)">${[0, 1, 2].map((i) => biga({ x: 1250 + i * 260 - (t - a) * 60, y: 800 + i * 10, s: 0.16, gallop: t * 14 + i, spin: t * 20, t, flip: true, rider: { c: ARAMEU(i) } })).join('')}</g>`;
    for (let i = 0; i < 10; i++) s += puff(-200 + i * 260 + Math.sin(i) * 60, 740 - ((t - a) * 30 + i * 13) % 60, 60 + i * 9, 0.35, t, i, '#E8CDA8');
    s += passaros(t, 3, 160, 51, '#3A2E2A');
    return out(cam(s, 960, 560, 1.0 + 0.04 * prog(t, a, b)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 98. "Ele entrou numa batalha disfarçado."
  // Acabe, vestido de soldado, no meio dos seus homens: olha para os lados, suando, e puxa o elmo para baixo.
  const TI = pw(98, 'And', -0.23);
  function scDisfarce(t) {
    const a = at(98), b = TI, tDi = pw(98, 'disguise');
    let s = `<g filter="url(#b7q3)">${campoBatalha(t)}${exercito(t, -500, 2400, 760, 830, SOLDADO, '#6A5A5A', 11, { n: 22, s0: 0.3, s1: 0.42, lancas: 40 })}</g>`;
    s += bandeira(200, 300, 110, t, '#8C6A4A') + bandeira(1700, 320, 110, t + 1, '#8C6A4A');
    const lanca = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 160)}" x2="${f1(x)}" y2="${f1(y - 360)}" ${stk(13)}/><line x1="${f1(x)}" y1="${f1(y + 160)}" x2="${f1(x)}" y2="${f1(y - 360)}" stroke="#8A6642" stroke-width="6"/><path d="M ${f1(x - 14)} ${f1(y - 350)} L ${f1(x)} ${f1(y - 410)} L ${f1(x + 14)} ${f1(y - 350)} Z" fill="#C9CCD2" ${stk(4)}/>`;
    [[560, 1000, 1.05, 1], [1370, 1000, 1.05, 2], [300, 960, 0.9, 0], [1640, 960, 0.9, 1]].forEach(([x, y, sc, k], j) => {
      s += fig({ x, y, s: sc, c: SOLDADO(k), t, bob: Math.sin(t * 2 + j) * 2, face: { look: [j % 2 ? -0.2 : 0.2, 0], brow: [[0.6, 0], [0.6, 0]], curve: -0.1, blink: piscar(t, j * 0.7) }, armR: { to: [100, -250], hand: 'fist', prop: lanca, propBack: true } }).tudo;
    });
    // Acabe: olha para um lado e para o outro; no "disfarçado" leva a mão ao elmo e encolhe
    const olhar = kf(t, [[a + 0.1, 0], [a + 0.25, -1, EZ.snap], [a + 0.75, -1], [a + 0.9, 1, EZ.snap], [tDi - 0.3, 1], [tDi - 0.15, 0, EZ.snap]]);
    const puxa = EZ.over(prog(t, tDi - 0.15, tDi + 0.15)), encolhe = E.inOut(prog(t, tDi - 0.1, tDi + 0.3));
    s += fig({ x: 960, y: 1030, s: 1.18, c: ACABE_SOLDADO, t, bob: Math.sin(t * 2.4) * 2, hy: 14 * encolhe, squash: 0.03 * encolhe, tilt: olhar * 4,
      face: { look: [olhar, lerp(0, -0.5, encolhe)], wide: 0.35, curve: -0.35, brow: [[-0.5, 0.5], [-0.5, 0.5]], sweat: true, blink: piscar(t, 1.4) * (1 - encolhe) },
      armL: { to: [-100, -250], hand: 'fist', prop: lanca, propBack: true }, armR: puxa > 0 ? { to: [lerp(110, 70, puxa), lerp(-150, -462, puxa)], hand: 'mitt', front: true, l1: 100, l2: 96 } : { to: [110, -150] } }).tudo;
    return out(cam(s, 960, 560, 1.06 + 0.05 * prog(t, a, b)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 98. "E o inimigo tinha ordem de atacar só o rei."
  // O rei da Síria dá a ordem aos chefes dos carros (1 Kings 22:31): ergue o braço, aponta o campo e, no "só o rei",
  // levanta um dedo e toca a própria coroa (o que usa coroa). Os chefes assentem; os carros começam a andar.
  function scOrdem(t) {
    const a = TI, b = at(99), tOr = pw(98, 'orders'), tAt = pw(98, 'attack'), tSo = pw(98, 'only'), tRe = pw(98, 'king');
    let s = `<g filter="url(#b7q3)">${campoBatalha(t)}</g>`;
    // os carros atrás começam a andar no "atacar"
    const anda = E.in(prog(t, tAt, b + 0.5)) * 500;
    s += `<g filter="url(#b7q3)">${[0, 1, 2, 3].map((i) => biga({ x: 1100 + i * 330 + anda, y: 800 - i * 8, s: 0.42, gallop: t > tAt ? t * 14 + i : null, spin: t > tAt ? t * 20 : 0, t, rider: { c: ARAMEU(i), face: { look: [-0.8, 0] } } })).join('')}</g>`;
    if (t > tAt) for (let i = 0; i < 6; i++) s += puff(1100 + i * 220 + anda - 100, 790, 50 + (t - tAt) * 100, 0.5 * Math.min(1, (t - tAt) * 3), t, i, '#E8CDA8');
    // os chefes dos carros, à direita, ouvindo
    const assente = Math.sin(prog(t, tRe, tRe + 0.4) * PI) * 10;
    [[1250, 1000, 1.0, 0], [1510, 980, 0.92, 1], [1740, 960, 0.85, 2]].forEach(([x, y, sc, k], j) => {
      s += fig({ x, y, s: sc, c: ARAMEU(k), t, bob: Math.sin(t * 2 + j) * 2, hy: assente, face: { look: [-1, 0], brow: [[0.7, 0], [0.7, 0]], curve: -0.15, smirk: t > tRe ? 0.6 : 0, blink: piscar(t, j + 0.3) }, armL: { to: [-100, -150], hand: 'fist' }, armR: { to: [100, -150], hand: 'fist' } }).tudo;
    });
    // o rei da Síria
    const ergue = EZ.over(prog(t, tOr - 0.1, tOr + 0.15)), aponta = EZ.over(prog(t, tAt - 0.1, tAt + 0.15)), dedo = EZ.over(prog(t, tSo - 0.12, tSo + 0.1)), coroa = E.inOut(prog(t, tRe - 0.08, tRe + 0.18));
    let mao, hand = 'fist';
    if (coroa > 0) { mao = [lerp(120, 40, coroa), lerp(-420, -500, coroa)]; hand = 'point'; }
    else if (dedo > 0) { mao = [lerp(240, 120, dedo), lerp(-300, -420, dedo)]; hand = 'point'; }
    else if (aponta > 0) { mao = [lerp(150, 250, aponta), lerp(-470, -300, aponta)]; hand = 'point'; }
    else mao = [lerp(110, 150, ergue), lerp(-150, -470, ergue)];
    const [tx, ty] = tremor(t, tAt, 6, 0.3);
    s += fig({ x: 760, y: 1010, s: 1.15, c: REI_ARA, t, bob: Math.sin(t * 2) * 2, cloakWind: 0.3, hy: -6 * ergue + 4 * coroa, tilt: -4 * aponta * (1 - dedo) + 3 * dedo,
      face: { look: [dedo > 0.5 ? 0.15 : 1, coroa > 0.5 ? -0.5 : 0], lid: 0.2 + 0.25 * dedo, brow: [[1, 0], [1, 0]], smirk: dedo, curve: -0.3 + 0.5 * dedo, blink: piscar(t, 0.8), glint: Math.sin(prog(t, tRe, tRe + 0.4) * PI) },
      armL: { to: [-108, -150], hand: 'fist' }, armR: { to: mao, hand, front: true, l1: 104, l2: 100 } }).tudo;
    return out(cam(s, 980, 560, 1.04 + 0.05 * prog(t, a, b), tx, ty), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 99. "O que aconteceu com ele tá no vídeo que aparece agora na tela."
  // Um arqueiro sírio puxa a corda sem mirar direito (1 Kings 22:34, "ao acaso"), atira e dá de ombros; a flecha voa
  // em câmera lenta sobre a batalha; corte para preto antes de acertar qualquer um.
  const TS = pw(99, 'video'), TL = pw(99, 'now', -0.28), TN = pw(99, 'screen', -0.02);
  function scArqueiro(t) {
    const a = at(99), b = TL, tP = a + 0.2;
    const ergue = E.inOut(prog(t, tP, tP + 0.4)), puxa = E.inOut(prog(t, tP + 0.35, tP + 0.85)), solta = t >= TS, ombros = Math.sin(prog(t, TS + 0.12, TS + 0.55) * PI);
    let s = `<g filter="url(#b7q7)">${campoBatalha(t)}${exercito(t, -500, 2400, 740, 820, ARAMEU, '#4A4458', 21, { n: 24, s0: 0.24, s1: 0.36 })}</g>`;
    const S = 1.35, X = 1060, Y = 470 + 398 * S, bob = Math.sin(t * 2) * 2;
    // a mão do arco vai para o alto à esquerda; a da corda puxa até o queixo (a flecha passa rente ao rosto)
    const mBow = [-200, -430], mDraw = [36, -334], d0 = [mBow[0] - mDraw[0], mBow[1] - mDraw[1]], dl = Math.hypot(d0[0], d0[1]), dir = [d0[0] / dl, d0[1] / dl], ang = Math.atan2(dir[1], dir[0]);
    const nock = [mBow[0] - dir[0] * 34, mBow[1] - dir[1] * 34];
    const bowH = [lerp(-140, mBow[0], ergue), lerp(-190, mBow[1], ergue)];
    const solt = solta ? E.out(prog(t, TS, TS + 0.14)) : 0;
    const drawH = solta ? [mDraw[0] + 60 * solt, mDraw[1] + 14 * solt] : puxa > 0 ? [lerp(nock[0], mDraw[0], puxa), lerp(nock[1], mDraw[1], puxa)] : [lerp(-60, nock[0], ergue), lerp(-200, nock[1], ergue)];
    const fA = fig({ x: X, y: Y, s: S, c: ARAMEU(0), t, noShadow: true, bob, hy: -14 * ombros, tilt: -2 + 5 * ombros,
      face: { look: solta ? [lerp(0.5, -0.9, prog(t, TS + 0.25, TS + 0.6)), -0.3] : [0.55, -0.35], lid: 0.45, curve: -0.05 + 0.15 * ombros, brow: [[0, 0.1 + 0.6 * ombros], [0, 0.1 + 0.6 * ombros]], blink: piscar(t, 1.6) },
      armL: { to: bowH, hand: 'fist', front: true, l1: 104, l2: 100 }, armR: { to: drawH, hand: 'fist', front: true, l1: 96, l2: 92 } });
    // o arco, a corda e a flecha (no quadro)
    const W2 = (p) => [X + p[0] * S, Y + (p[1] + bob) * S];
    const hb = W2(bowH), hd = W2(drawH);
    const ab = lerp(-PI / 2 - 0.3, ang, ergue), nx = -Math.sin(ab), ny = Math.cos(ab), L = 190 * S, curva = 80 * S;
    const p1 = [hb[0] + nx * L, hb[1] + ny * L], p2 = [hb[0] - nx * L, hb[1] - ny * L], ctl = [hb[0] + Math.cos(ab) * curva * 2, hb[1] + Math.sin(ab) * curva * 2];
    const arc = `M ${f1(p1[0])} ${f1(p1[1])} Q ${f1(ctl[0])} ${f1(ctl[1])} ${f1(p2[0])} ${f1(p2[1])}`;
    let arcoSvg = `<path d="${arc}" fill="none" ${stk(20)}/><path d="${arc}" fill="none" stroke="#8A5A33" stroke-width="10" stroke-linecap="round"/>`;
    const vib = solta ? Math.sin((t - TS) * 90) * 16 * Math.exp(-(t - TS) * 6) : 0;
    const meio = solta || puxa <= 0 ? [(p1[0] + p2[0]) / 2 - Math.cos(ab) * vib, (p1[1] + p2[1]) / 2 - Math.sin(ab) * vib] : hd;
    arcoSvg += `<path d="M ${f1(p1[0])} ${f1(p1[1])} L ${f1(meio[0])} ${f1(meio[1])} L ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="#EDE6D8" stroke-width="4"/>`;
    const deg = ang * 180 / PI, AS = 2.2, comp = 166 * AS;
    if (!solta && puxa > 0) arcoSvg += arrow(hd[0] + dir[0] * comp, hd[1] + dir[1] * comp, deg, AS);
    if (solta) { const d = t - TS, v = 2800, fx = hd[0] + dir[0] * (comp + v * d), fy = hd[1] + dir[1] * (comp + v * d); arcoSvg += arrow(fx, fy, deg, AS) + `<line x1="${f1(fx - dir[0] * 560)}" y1="${f1(fy - dir[1] * 560)}" x2="${f1(fx - dir[0] * 380)}" y2="${f1(fy - dir[1] * 380)}" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`; }
    s += fA.tras + fA.corpo + fA.ombros + fA.cabeca + arcoSvg + fA.bracoL + fA.bracoR;
    const [tx, ty] = tremor(t, TS, 6, 0.25);
    return out(cam(s, 960, 540, 1.0 + 0.05 * prog(t, a, b), tx, ty), { vig: 1.0 });
  }
  // a flecha em câmera lenta: a câmera acompanha; o campo passa embaixo; ela começa a descer
  function scFlecha(t) {
    const a = TL, b = TN, p = prog(t, a, b), d = t - a;
    let s = ceu('tarde', t, { solX: 1600, solY: 380 }) + `<rect x="-600" y="-500" width="3200" height="2200" fill="#E8C9A0" opacity="0.3"/>`;
    for (let i = 0; i < 4; i++) s += cloud(((i * 620 + d * 900) % 2400) - 300, 200 + i * 90, 1.3 - i * 0.15, '#FFF4E4', '#EBCFB0');
    s += `<g transform="translate(${f1(-1400 + d * 700)} 0)">${hills(900, 60, 0.002, 91, '#C9A882', 0, -600, 3600)}${rect(-600, 930, 4400, 600, '#C9A47A')}${exercito(t, 200, 3200, 930, 990, SOLDADO, '#6A5A50', 61, { n: 40, s0: 0.12, s1: 0.18, lancas: 50 })}</g>`;
    s += riscos(t, { seed: 4, n: 10, y0: 300, y1: 800, sp: -2400, op: 0.35 });
    const ang = lerp(196, 166, E.inOut(p));
    s += arrow(900, 470 + 60 * p, ang, 3.2);
    return out(cam(s, 960, 540, 1.0 + 0.06 * p), { vig: 1.1 });
  }
  const scPreto = () => ({ svg: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#000"/>`, html: '' });

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[6], b: TA, f: scAnel, ref: '2 Kings 9:37', cut: true, dark: true },
    { a: TA, b: at(94), f: scRevela, ref: null, cut: true, dark: true },
    { a: at(94), b: at(95), f: scVinhaTempo, ref: null, cut: true, dark: true },
    { a: at(95), b: TD, f: scJeuLembra, ref: '2 Kings 9:26', cut: true, dark: true },
    { a: TD, b: at(96), f: scMemoria, ref: null, cut: true, dark: true },
    { a: at(96), b: TF, f: scBroto, ref: null, cut: true, dark: true },
    { a: TF, b: at(97), f: scCeu, ref: null, cut: true, dark: true },
    { a: at(97), b: at(98), f: scBatalha, ref: '1 Kings 22:30', cut: true, dark: true },
    { a: at(98), b: TI, f: scDisfarce, ref: null, cut: true, dark: true },
    { a: TI, b: at(99), f: scOrdem, ref: '1 Kings 22:31', cut: true, dark: true },
    { a: at(99), b: TL, f: scArqueiro, ref: '1 Kings 22:34', cut: true, dark: true },
    { a: TL, b: TN, f: scFlecha, ref: null, cut: true, dark: true },
    { a: TN, b: LIMITES[7], f: scPreto, ref: null, cut: true, dark: true },
  ];
  // efeitos no instante da animação: [t, nome, volume, duração (ambiente)]
  const som = [
    [LIMITES[6], 'vento_a', 0.35, 3.6], [pw(93, 'land', -0.2), 'whoosh2', 0.3],
    [TA, 'passaros', 0.35, 3.4], [TA, 'brisa', 0.3, 3.4],
    [at(94), 'vento_a', 0.45, 1.8], [at(94), 'folhas', 0.45],
    [at(95), 'brisa', 0.25, 3.0], [TD - 1.4, 'sugada', 0.35],
    [TD, 'whoosh2', 0.4], [pw(95, 'blood'), 'trovao', 0.3],
    [at(96), 'brisa', 0.3, 2.7], [pw(96, 'feels', -0.3), 'folhas', 0.2],
    [TF, 'passaros', 0.35, 3.2], [pw(96, 'God', -0.1), 'ceu_abre', 0.6],
    [at(97), 'trompa_a', 0.55], [at(97), 'clamor', 0.35, 1.6],
    [at(98), 'clamor', 0.25, 2.3], [pw(98, 'disguise', -0.15), 'pano', 0.3],
    [TI, 'clamor', 0.2, 3.0], [pw(98, 'attack'), 'biga', 0.5],
    [at(99) + 0.55, 'arco', 0.55], [TS, 'flecha', 0.6], [TL, 'whoosh2', 0.45],
  ];
  return { cenas, som };
})();
