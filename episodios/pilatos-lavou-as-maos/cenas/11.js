// Bloco 11: 7ª tentativa, a água (frases 87 a 99; Mateus 27:24-26, Marcos 15:15, Deuteronômio 21:6-7). O clímax.
// Planos: o cartão da 7ª tentativa (a marca bate com o tambor); Pilatos de perto, olhando para baixo; a multidão em
// tumulto; o servo traz a água (visto de trás da multidão); as mãos na água, de perto, e a câmera abre para a multidão;
// "Estou inocente...": as mãos molhadas erguidas e, em "vocês", abertas para a praça; o recado com a palavra INOCENTE;
// a tela dividida (a mulher e o sonho com Jesus à esquerda, em sépia; Pilatos à direita) e a palavra passando de um lado
// para o outro; o rolo da Lei e, na memória, as autoridades lavando as mãos no ribeiro do vale; Pilatos sozinho na luz,
// com a cruz ao longe; o rolo de Marcos; Pilatos cede à multidão; Barrabás solto; o açoite fora de quadro (só a sombra
// do soldado na parede); Jesus levado para fora do quadro; as sete marcas acesas; as marcas racham e apagam uma a uma
// sobre Pilatos sozinho no estrado vazio, e a câmera se afasta em silêncio.
const BLOCO_11 = (() => {
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const desfoca = (svg, id = 'jzBlur3') => `<g filter="url(#${id})">${svg}</g>`;
  const T = {
    a: LIMITES[10], perto: at(88), tumulto: at(89), agua: at(90), lava: pw(90, 'lavou', -0.2), diz: at(91), recado: at(92), divide: at(93),
    lei: at(94), anciaos: sub(94, 2)[0] - 0.25, decisao: at(95), marcos: at(96), cede: pw(96, 'pilatos', -0.25), barrabas: at(97),
    acoite: pw(97, 'mandou', -0.2), leva: pw(97, 'e', -0.2), sete: at(98), nao: at(99), b: LIMITES[11],
  };
  const tEstou = pw(91, 'estou'), tInoc = pw(91, 'inocente'), tResp = pw(91, 'responsabilidade'), tVoces = pw(91, 'vocês');
  const tRecInoc = pw(92, 'inocente'), tPassa = sub(93, 2)[0] - 0.1, tDecl = pw(94, 'declaravam'), tCita = sub(94, 3)[0];
  const tDecisao = pw(95, 'decisão'), tQuis = pw(96, 'quis');
  const LASH = [pw(97, 'açoitar') + 0.05, pw(97, 'jesus') + 0.15];
  const T_MARCA7 = (n) => T.sete + 0.12 + (n - 1) * 0.14;               // "Sete tentativas": as marcas batem em fila
  const T_APAGA = (n) => lerp(pw(99, 'nenhuma') - 0.05, pw(99, 'não') - 0.05, (n - 1) / 6); // e apagam uma a uma

  // ---------------------------------------------------------------- peças deste bloco
  // Pilatos de pé no estrado, e Pilatos na bacia no estrado (escala do Pretório)
  const PB = { x: 930, y: PRET.ESTRADO, s: 0.62 };
  const pilatosDePe = (t, o) => fig({ x: o.x ?? 960, y: o.y ?? PRET.ESTRADO, s: o.s ?? 0.62, c: PILATOS, t, walk: o.walk, flip: o.flip, bob: o.bob || 0, tilt: o.tilt || 0, lean: o.lean || 0, hx: o.hx || 0, face: o.face, armL: o.armL, armR: o.armR, noShadow: o.noShadow }).tudo;
  // a praça de perto da câmera (coordenadas do quadro): cabeças em silhueta, de costas, e braços erguidos
  function frentePraca(t, o = {}) {
    let s = '';
    const br = o.bracos || 0, y0 = o.y ?? 1330, k = o.k ?? 1.7;
    [[90, 0], [480, 1], [870, 2], [1250, 3], [1640, 4], [2000, 5]].forEach(([x, i]) => {
      s += figP(x + Math.sin(t * 1.3 + i) * 8, y0 + (i % 2) * 40 - Math.abs(Math.sin(t * 5 + i)) * (o.pula || 0), k, POVO(i), t, { sil: o.cor || '#1A1216', bracos: typeof br === 'function' ? br(i) : br * (0.6 + 0.4 * Math.sin(t * 5 + i * 1.7)) });
    });
    return s;
  }
  // o jarro de barro (bico para a esquerda); rot em graus (positivo inclina o bico para baixo)
  const jarro = (x, y, s, rot) => G(x, y, s, `<path d="M -40 -50 Q -60 0 -30 52 L 30 52 Q 60 0 40 -50 Z" fill="#C98A52" ${stk(6)}/><path d="M -40 -50 L -70 -64 L -64 -40 Z" fill="#C98A52" ${stk(5)}/><ellipse cx="0" cy="-50" rx="42" ry="11" fill="#6A3A22" ${stk(5)}/><path d="M -28 -20 Q -36 10 -22 36" fill="none" stroke="#F0C08A" stroke-width="7" stroke-linecap="round" opacity="0.7"/><path d="M 40 -40 Q 74 -20 46 14" fill="none" ${stk(8)}/>`, -rot);
  // o recado (carta) com a palavra INOCENTE; g de 0 a 1: a palavra acesa
  function carta(g, ox = 0) {
    let s = `<rect x="-380" y="-220" width="760" height="440" rx="10" fill="#000" opacity="0.3" transform="translate(14 18)"/><rect x="-380" y="-220" width="760" height="440" rx="10" fill="#F6EBD0" ${stk(7)}/>`;
    s += `<rect x="-376" y="-216" width="752" height="432" fill="url(#jzShBody)" opacity="0.6"/>`;
    const lin = (y, w, op) => `<path d="M -300 ${y} l ${w} 0" stroke="#B8A27A" stroke-width="9" stroke-linecap="round" opacity="${r3(op)}"/>`;
    s += lin(-140, 560, 0.8 - 0.4 * g) + lin(-92, 470, 0.8 - 0.4 * g) + lin(100, 520, 0.8 - 0.4 * g) + lin(148, 380, 0.8 - 0.4 * g);
    const k = 1 + 0.16 * Math.sin(PI * clamp(g * 1.6)) + 0.06 * g;
    s += brilho(ox, 20, 460, 0.9 * g);
    s += `<g transform="translate(${ox} 46) scale(${r3(k)})"><text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="118" fill="${mix('#3A2A1C', '#FFC83A', g)}" stroke="${mix('#F6EBD0', '#3A1E10', g)}" stroke-width="${f1(2 + 12 * g)}" paint-order="stroke">INOCENTE</text></g>`;
    return s;
  }
  // a palavra solta (para a tela dividida)
  const palavra = (x, y, k, op = 1) => (op < 0.01 ? '' : `<g opacity="${r3(op)}">${brilho(x, y - 30, 300 * k, 0.6)}<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(86 * k)}" fill="#FFC83A" stroke="#3A1E10" stroke-width="${f1(11 * k)}" paint-order="stroke">INOCENTE</text></g>`);
  // as autoridades da cidade (Deuteronômio 21:6): homens velhos de barba branca
  const ANCIAO = (i) => ({ ...POVO(i), beard: true, beardLen: [22, 18, 26][i % 3], hair: ['#D9D3C8', '#BFB8AE', '#E8E2D8'][i % 3], browCol: '#7A726A', robe: ['#7A5A48', '#5E6A52', '#8A6E50'][i % 3] });

  // ---------------------------------------------------------------- 1. o cartão
  const scCartao = (t) => tentativa(t, T.a, 7, 'A ÁGUA');

  // ---------------------------------------------------------------- 2. "Era pra soltar a si mesmo": Pilatos de perto
  function scPerto(t) {
    let s = olhar(desfoca(pretorioFora(t, { hora: 'meiodia' }), 'jzBlur7'), 960, 360, 2.3) + tinta('#6C7898', 0.35);
    const k = prog(t, T.perto, T.tumulto);
    s += brilho(960, 520, 640, 0.35, 'jzGlowW');
    s += fig({ x: 960, y: 1270, s: 1.72, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 1.6) * 3, tilt: 3,
      face: { look: [0.05, 0.95], lid: 0.42, blink: piscar(t, 1.1), curve: -0.5, mw: 22, sweat: true, brow: [[-0.75, 0.5], [-0.75, 0.5]] } }).tudo;
    return out(cam(s, 960, 560, lerp(1.0, 1.1, E.inOut(k))), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 3. o tumulto (Mateus 27:24)
  function scTumulto(t) {
    const tT = pw(89, 'tumulto'), sobe = prog(t, T.tumulto, tT + 0.3);
    const id = 'pl11c' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB4D8"/><stop offset="1" stop-color="#E6EAEC"/></linearGradient><rect x="-800" y="-600" width="3520" height="1400" fill="url(#${id})"/>`;
    s += cidadeFora(false) + `<rect x="-800" y="672" width="3520" height="1100" fill="#E0CDAE"/>`;
    s += multidao(t, { x0: -300, x1: 2220, y0: 700, y1: 1240, fileiras: 5, n: 11, s0: 0.5, s1: 1.25, seed: 211,
      c: (i) => ((i * 7) % 5 === 1 ? SACERDOTE(i) : POVO(i)), bracos: (i, tt) => clamp(0.25 + 0.75 * sobe) * (0.5 + 0.5 * Math.sin(tt * (5 + (i % 3)) + i)),
      pula: 6 + 14 * sobe, olhar: 0, boca: (i, tt) => (0.3 + 0.7 * sobe) * Math.abs(Math.sin(tt * 6 + i * 1.3)) });
    s += tinta('#9AA6C0', 0.25 * sobe);
    const [ax, ay] = tremor(t, tT, 16, 0.5), mao = Math.sin(t * 7.3) * 4 * sobe;
    const z = lerp(1.05, 1.22, E.inOut(prog(t, T.tumulto, T.agua))) + (t > tT ? 0.06 * EZ.snap(prog(t, tT, tT + 0.15)) : 0);
    return out(olhar(s, 960 + Math.sin(t * 0.8) * 20, 700, z, ax + mao, ay + mao * 0.6), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 4. "Mandou trazer água": de trás da multidão
  const SERVO = (t) => {
    const p = E.inOut(prog(t, T.agua + 0.05, T.agua + 0.85));
    return { x: lerp(1010, 1165, p), y: lerp(608, 620, p), anda: p > 0.02 && p < 0.98, despeja: E.inOut(prog(t, T.agua + 0.95, T.agua + 1.3)) };
  };
  function servoJarro(t, S, s = 0.62) {
    // a mão do servo segura o jarro na beira da bacia; o jarro inclina e a água cai na bacia
    const mao = kf2(t, [[T.agua, [40, -170]], [T.agua + 0.85, [90, -214]], [T.agua + 1.2, [190, -252]]]);
    let g = fig({ x: S.x, y: S.y, s, c: MENSAGEIRO, t, flip: true, walk: S.anda ? (t - T.agua) * 9 : null,
      face: { look: [0.6, 0.45], blink: piscar(t, 2.6), curve: 0, mw: 22 }, armR: { to: mao, hand: 'fist', front: true }, armL: { to: [-40, -160], hand: 'fist' } }).tudo;
    const hx = S.x - mao[0] * s, hy = S.y + mao[1] * s, rot = 70 * S.despeja;
    g += jarro(hx - 10 * s, hy + 6 * s, s * 0.8, rot);
    if (S.despeja > 0.5) {
      const bx = hx - 70 * s * 0.8, by = hy - 20 * s, tx = PB.x + (BCX - 30) * PB.s, ty = PB.y - 186 * PB.s, w = Math.sin(t * 30) * 2;
      g += `<path d="M ${f1(bx)} ${f1(by)} Q ${f1(bx - 18 + w)} ${f1((by + ty) / 2)} ${f1(tx)} ${f1(ty)}" fill="none" stroke="${OL}" stroke-width="${f1(15 * s)}" stroke-linecap="round"/><path d="M ${f1(bx)} ${f1(by)} Q ${f1(bx - 18 + w)} ${f1((by + ty) / 2)} ${f1(tx)} ${f1(ty)}" fill="none" stroke="#8CC4F2" stroke-width="${f1(8 * s)}" stroke-linecap="round"/>`;
    }
    return g;
  }
  function scAgua(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + tinta('#8C98B4', 0.18);
    const S = SERVO(t);
    s += pilatosBacia(t, PB, { maoL: [-56, -158], maoR: [66, -156], agito: 0.15 + 0.6 * S.despeja, pingam: 0,
      face: { look: [lerp(0.3, 0.7, S.despeja), lerp(-0.1, 0.5, S.despeja)], blink: piscar(t, 0.4), curve: -0.45, mw: 23, brow: [[-0.5, 0.4], [-0.5, 0.4]] }, tilt: 2, bob: Math.sin(t * 2) * 1.5 });
    s += servoJarro(t, S);
    const q = E.inOut(prog(t, T.agua, T.lava));
    let svg = olhar(s, lerp(960, 990, q), 470, zl(q, 1.35, 1.6));
    svg += frentePraca(t, { bracos: 0.35, pula: 6 });
    return out(svg, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5. as mãos na água, diante da multidão
  const MAO_ABRE = { L: [-80, -240], R: [86, -236] };
  function pilatosNoEstrado(t, o) {
    return pilatosBacia(t, PB, o);
  }
  function scLava(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#8C98B4', 0.2);
    s += multidao(t, { x0: 200, x1: 1700, y0: 960, y1: 1110, fileiras: 2, n: 9, s0: 0.8, s1: 0.95, c: POVO, seed: 77, sil: '#2A2026', silFileiras: 2, bracos: 0.25, pula: 4, olhar: 0 });
    const ent = E.out(prog(t, T.lava - 0.05, T.lava + 0.3));
    const mL = lavaL(t, ent), mR = lavaR(t, ent);
    s += pilatosNoEstrado(t, { maoL: [lerp(-56, mL[0], ent), lerp(-158, mL[1], ent)], maoR: [lerp(66, mR[0], ent), lerp(-156, mR[1], ent)], agito: 0.3 + 0.7 * ent,
      face: { look: [0.1, 0.92], lid: 0.32, blink: piscar(t, 0.4), curve: -0.45, mw: 23, brow: [[-0.5, 0.4], [-0.5, 0.4]] }, tilt: 5, lean: 1.5, bob: Math.sin(t * 2.2) * 1.5 + Math.sin(t * 8.2) * 1.2 });
    // de perto nas mãos; depois a câmera abre e mostra a multidão embaixo
    const ab = E.inOut(prog(t, T.lava + 0.9, T.diz + 0.1));
    return out(olhar(s, lerp(945, 950, ab), lerp(502, 640, ab), zl(ab, 3.7, 1.55)), { vig: 1.2 });
  }
  // "Estou inocente do sangue deste homem; a responsabilidade é de vocês" (Mateus 27:24): o gesto do gancho
  function scDiz(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#8C98B4', 0.22);
    s += multidao(t, { x0: 200, x1: 1700, y0: 960, y1: 1110, fileiras: 2, n: 9, s0: 0.8, s1: 0.95, c: POVO, seed: 77, sil: '#2A2026', silFileiras: 2,
      bracos: t > tVoces ? 0.45 : 0.15, pula: t > tVoces ? 8 : 3, olhar: 0 });
    const t0 = T.diz + 0.1, bL = lavaL(t, 1), bR = lavaR(t, 1);
    const maoL = kf2(t, [[t0, bL], [t0 + 0.14, [bL[0], bL[1] + 9]], [t0 + 0.55, MAO.mostraL, EZ.over], [tInoc - 0.06, MAO.mostraL], [tInoc + 0.14, MAO.acentoL, EZ.over], [tResp - 0.1, MAO.mostraL], [tResp + 0.1, [-60, -238]], [tVoces + 0.05, MAO_ABRE.L, EZ.over], [T.recado, [-68, -222]]]);
    const maoR = kf2(t, [[t0 + 0.04, bR], [t0 + 0.18, [bR[0], bR[1] + 9]], [t0 + 0.59, MAO.mostraR, EZ.over], [tInoc - 0.06, MAO.mostraR], [tInoc + 0.14, MAO.acentoR, EZ.over], [tResp - 0.06, MAO.mostraR], [tResp + 0.14, [70, -234]], [tVoces + 0.09, MAO_ABRE.R, EZ.over], [T.recado, [76, -218]]]);
    const mostra = kf(t, [[t0, 0], [t0 + 0.5, 1]]), voz = falaEntre(t, tEstou, fim(91)), abre = prog(t, tResp, tVoces + 0.2);
    const nega = Math.sin((t - tEstou) * 8.5) * 2 * prog(t, tEstou, tEstou + 0.3) * (1 - prog(t, tResp - 0.3, tResp));
    const face = { look: [lerp(-0.1, 0, abre), lerp(0.05, 0.4, abre)], lid: 0.08 * abre, blink: piscar(t, 0.4), open: voz * 0.75, mouth: voz > 0.2 ? 'o' : null, curve: -0.4, mw: 24,
      brow: [[-0.55 - 0.1 * mostra + 0.35 * abre, 0.4 + 0.3 * mostra - 0.2 * abre], [-0.55 - 0.1 * mostra + 0.35 * abre, 0.4 + 0.3 * mostra - 0.2 * abre]] };
    s += pilatosNoEstrado(t, { maoL, maoR, face, agito: 1 - mostra, pingam: mostra * (1 - 0.5 * prog(t, tVoces, T.recado)), tilt: 4 - 7 * mostra + nega, hx: nega * 0.8, lean: -2 * mostra, bob: Math.sin(t * 2.2) * 2 });
    // câmera: plano médio; aproxima em "inocente"; em "vocês" abre e mostra a multidão embaixo
    const perto = E.inOut(prog(t, tInoc - 0.4, tInoc + 0.2)) * (1 - E.inOut(prog(t, tResp - 0.2, tVoces + 0.3)));
    const longe = E.inOut(prog(t, tResp - 0.2, tVoces + 0.3));
    const z = zl(longe, lerp(2.3, 2.85, perto) + 0.03 * prog(t, T.diz, tInoc), 1.75) + 0.03 * prog(t, tVoces, T.recado);
    return out(olhar(s, lerp(945, 950, longe), lerp(lerp(430, 405, perto), 580, longe), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 6. "Lembra da palavra do recado? Inocente."
  function scRecado(t) {
    let s = fundoMesa(t, 0.9);
    const sai = E.inOut(prog(t, T.recado + 0.25, T.recado + 1.1)), g = E.inOut(prog(t, tRecInoc - 0.08, tRecInoc + 0.35));
    // o envelope com o lacre desce e some; a carta sobe e abre
    const ex = 960, ey = lerp(560, 1150, E.in(prog(t, T.recado + 0.5, T.recado + 1.3)));
    s += G(960, lerp(700, 470, sai), lerp(0.7, 1, sai), carta(g), lerp(-4, -2, sai));
    if (ey < 1140) s += G(ex, ey, 4.6, miniRecado(1) .replace('<circle cx="0" cy="14" r="17" fill="#B23A3A"', `<circle cx="0" cy="14" r="${f1(17 * (1 - prog(t, T.recado + 0.1, T.recado + 0.3)))}" fill="#B23A3A"`));
    const z = 1.0 + 0.05 * prog(t, T.recado, tRecInoc) + (t > tRecInoc ? 0.16 * EZ.snap(prog(t, tRecInoc, tRecInoc + 0.25)) : 0);
    return out(olhar(s, 960, lerp(560, 500, sai), z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 7. a mesma palavra, dos dois lados
  function ladoMulher(t) {
    // a mulher de Pilatos e o sonho (Mateus 27:19): Jesus atrás dela, numa luz suave, sem halo
    let s = `<rect x="-200" y="-200" width="1400" height="1500" fill="#6E5A4A"/>` + `<g opacity="0.55">${muro(-200, -200, 1200, 1300, { base: '#8A7460', line: '#62503F' }, 41, 110)}</g>`;
    s += brilho(700, 420, 520, 0.6, 'jzGlowW');
    s += OP(0.78, jesusPreso({ x: 700, y: 920, s: 0.82, t, face: { look: [-0.2, 0.3], lid: 0.2, curve: 0, mw: 22, blink: piscar(t, 2.2) } }).tudo);
    s += fig({ x: 330, y: 990, s: 1.02, c: MULHER, t, noShadow: true, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.85, -0.2], blink: piscar(t, 0.8), curve: -0.35, mw: 22, brow: [[-0.6, 0.45], [-0.6, 0.45]] }, armL: { to: [-30, -200], hand: 'fist', front: true }, armR: { to: [34, -206], hand: 'fist', front: true } }).tudo;
    return s;
  }
  function ladoPilatos(t) {
    let s = desfoca(olhar(pretorioFora(t, { hora: 'meiodia' }), 960, 380, 2.4), 'jzBlur7') + tinta('#6C7898', 0.4);
    s += pilatosBacia(t, { x: 1430, y: 1050, s: 1.12 }, { maoL: MAO.mostraL, maoR: MAO.mostraR, agito: 0, pingam: 1, tilt: -2,
      face: { look: [-0.1, 0.1], blink: piscar(t, 0.4), curve: -0.4, mw: 23, brow: [[-0.5, 0.45], [-0.5, 0.45]] }, bob: Math.sin(t * 2) * 2 });
    return s;
  }
  function scDivide(t) {
    const passa = E.inOut(prog(t, tPassa, tPassa + 0.7)), aE = 1 - 0.55 * passa, aD = 0.55 + 0.45 * passa;
    const abre = E.out(prog(t, T.divide, T.divide + 0.5));
    const idL = 'pl11L' + (UID++), idR = 'pl11R' + (UID++);
    const zE = 1 + 0.05 * prog(t, T.divide, T.lei), zD = 1 + 0.08 * prog(t, tPassa, T.lei);
    let s = `<clipPath id="${idL}"><rect x="0" y="0" width="${f1(955 * abre + 4)}" height="1080"/></clipPath><clipPath id="${idR}"><rect x="${f1(1920 - 955 * abre)}" y="0" width="960" height="1080"/></clipPath>`;
    s += `<rect width="${W}" height="${H}" fill="#0E0A0C"/>`;
    s += `<g clip-path="url(#${idL})"><g filter="url(#jzSepia)">${cam(ladoMulher(t), 480, 560, zE)}</g><rect width="960" height="1080" fill="#000" opacity="${r3(1 - aE)}"/></g>`;
    s += `<g clip-path="url(#${idR})">${cam(ladoPilatos(t), 1440, 560, zD)}<rect x="960" width="960" height="1080" fill="#000" opacity="${r3(1 - aD)}"/></g>`;
    s += `<rect x="952" y="0" width="16" height="1080" fill="#120C0E"/>`;
    // a palavra: em cima de Jesus, à esquerda; em "Pilatos usou", faz um arco e cai em cima de Pilatos
    const ent = EZ.over(prog(t, T.divide + 0.5, T.divide + 0.9));
    const x = lerp(680, 1440, passa), y = lerp(250, 250, passa) - 140 * Math.sin(PI * passa), k = (0.9 + 0.1 * ent) * (1 + 0.15 * Math.sin(PI * passa));
    s += palavra(x, y, k * ent, ent);
    return out(s, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 8. a lei de Moisés (Deuteronômio 21:6-7)
  function scLei(t) {
    let s = fundoMesa(t, 1);
    const k = pp(t, T.lei + 0.05, 0.3), abre = t < T.lei ? 0 : EZ.over(prog(t, T.lei + 0.15, T.lei + 0.7)), cheio = pp(t, T.lei + 0.7, 0.4);
    let dentro = `<text x="0" y="-139" text-anchor="middle" font-family="Geist" font-weight="800" font-size="37" letter-spacing="-0.5" fill="#3A2A1C">Deuteronômio</text>`;
    if (cheio > 0.01) {
      const mx = Math.sin(t * 8) * 6;
      let d = `<path d="M -120 150 q 30 -12 60 0 t 60 0 t 60 0 t 60 0" fill="none" stroke="#5FA3DC" stroke-width="14" stroke-linecap="round"/>`;
      d += `<circle cx="${f1(-26 + mx)}" cy="30" r="30" fill="#C68B59" ${stk(5)}/><circle cx="${f1(26 - mx)}" cy="34" r="30" fill="#B98256" ${stk(5)}/>`;
      d += gotas(t, 0, 66, 4, 0.8, 0.3, true);
      dentro += G(0, 0, cheio, d);
    }
    s += rolo(960, 480, k, '', dentro, { abre, cheio, hl: 0.6 * abre });
    // no fim, a câmera mergulha no rolo e a memória começa
    const mergulha = E.in(prog(t, T.anciaos - 0.45, T.anciaos));
    const z = 1.0 + 0.06 * prog(t, T.lei, T.anciaos) + 1.6 * mergulha;
    return out(olhar(s, 960, lerp(500, 520, mergulha), z) + (mergulha > 0.4 ? `<rect width="${W}" height="${H}" fill="#FFF3D6" opacity="${r3((mergulha - 0.4) * 1.2)}"/>` : ''), { vig: 1.3 });
  }
  function scAnciaos(t) {
    // o vale com o ribeiro (Deuteronômio 21:4, 6): as autoridades lavam as mãos e declaram
    let s = `<rect x="-400" y="-300" width="2720" height="1700" fill="#E9D7B4"/>` + brilho(1300, 160, 600, 0.7, 'jzGlowW');
    s += `<path d="M -400 560 C 100 300 500 360 860 640 L -400 1400 Z" fill="#B49A72" ${stk(6)}/><path d="M 2320 520 C 1800 300 1300 380 1000 640 L 2320 1400 Z" fill="#A88E68" ${stk(6)}/>`;
    s += `<path d="M -400 700 C 400 620 1500 620 2320 700 L 2320 1500 L -400 1500 Z" fill="#C7B28A" ${stk(6)}/>`;
    const ag = prog(t, T.anciaos, tDecl - 0.1), fala = (i) => falaEntre(t, tCita + i * 0.03, fim(94));
    const mostra = E.inOut(prog(t, tDecl - 0.1, tDecl + 0.35));
    [[560, 860, 0.86, 0], [900, 850, 0.9, 1], [1240, 862, 0.86, 2]].forEach(([x, y, k, i]) => {
      const ph = i * 1.3, lL = [-22 + 10 * Math.sin(t * 8 + ph), -186 - 5 * Math.cos(t * 8 + ph)], lR = [26 - 10 * Math.sin(t * 8 + ph + 0.7), -184 + 5 * Math.cos(t * 8 + ph + 0.7)];
      const mL = [lerp(lL[0], -48, mostra), lerp(lL[1], -250, mostra)], mR = [lerp(lR[0], 56, mostra), lerp(lR[1], -246, mostra)];
      const v = fala(i);
      s += fig({ x, y, s: k, c: ANCIAO(i), t, bob: Math.sin(t * 2 + i) * 2, tilt: lerp(6, -2, mostra) * (i === 1 ? -1 : 1),
        face: { look: [lerp(0, 0, mostra), lerp(0.85, 0.05, mostra)], lid: lerp(0.25, 0, mostra), blink: piscar(t, i * 1.4), curve: -0.15, mw: 22, open: v, mouth: v > 0.5 ? 'o' : null, brow: [[-0.2, 0.3], [-0.2, 0.3]] },
        armL: { to: mL, hand: 'open', front: true }, armR: { to: mR, hand: 'open', front: true } }).tudo;
      s += gotas(t, x + 2 * k, y - 160 * k, 4, k, i * 0.3, true, 1 - 0.6 * mostra);
    });
    // o ribeiro na frente
    const w = (k) => Math.sin(t * 2 + k) * 6;
    s += `<path d="M -400 ${f1(930 + w(0))} C 300 ${f1(900 + w(1))} 1200 ${f1(960 + w(2))} 2320 ${f1(910 + w(3))} L 2320 1080 C 1200 1110 300 1060 -400 1080 Z" fill="#6FAEDF" ${stk(6)}/>`;
    for (let i = 0; i < 5; i++) { const ph = ((t * 0.4 + i / 5) % 1); s += `<path d="M ${f1(-200 + ph * 2400 + i * 37)} ${990 + (i % 3) * 22} q 30 -10 60 0" fill="none" stroke="#DDF0FF" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`; }
    const q = prog(t, T.anciaos, T.decisao);
    const inner = olhar(s, lerp(820, 1000, E.sine(q)), 600, lerp(1.18, 1.3, q) + (t > tDecl ? 0.06 * EZ.snap(prog(t, tDecl, tDecl + 0.2)) : 0));
    return memoria(inner, t, T.anciaos);
  }

  // ---------------------------------------------------------------- 9. "A decisão continuava sendo dele"
  function scDecisao(t) {
    const id = 'pl11d' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060A"/><stop offset="0.55" stop-color="#151827"/><stop offset="1" stop-color="#0A0A10"/></linearGradient><rect x="-800" y="-600" width="3520" height="2400" fill="url(#${id})"/>`;
    // o monte ao longe com a cruz em silhueta
    s += `<path d="M 1100 690 Q 1520 560 1940 690 Z" fill="#1E2130"/>` + cruzSil(1520, 608, 0.26, '#2C3046') + `<rect x="-800" y="688" width="3520" height="1000" fill="#0B0B12"/>`;
    // a luz de cima: um cone sobre Pilatos
    s += `<path d="M 640 -200 L 880 -200 L 1080 1040 L 440 1040 Z" fill="url(#jzBeam)" opacity="0.5"/>` + brilho(760, 620, 520, 0.42, 'jzGlowW') + `<ellipse cx="760" cy="1010" rx="260" ry="34" fill="#FFF1CF" opacity="0.16"/>`;
    const tD = tDecisao, olha = E.inOut(prog(t, tD - 0.1, tD + 0.4));
    s += fig({ x: 760, y: 1010, s: 1.0, c: PILATOS, t, bob: Math.sin(t * 1.8) * 2, tilt: lerp(5, 0, olha),
      face: { look: [lerp(0.15, 0.6, olha), lerp(0.9, 0.05, olha)], lid: lerp(0.35, 0, olha), wide: 0.3 * olha, blink: olha > 0.3 ? 0 : piscar(t, 0.4), curve: -0.5, mw: 22, sweat: olha > 0.5, brow: [[-0.7, 0.5], [-0.7, 0.5]] },
      armL: { to: [-44, -226], hand: 'open', front: true }, armR: { to: [52, -222], hand: 'open', front: true } }).tudo;
    s += gotas(t, 716, 1010 - 200, 3, 1, 0.2, true, 0.8) + gotas(t, 812, 1010 - 196, 3, 1, 0.7, true, 0.8);
    const q = E.inOut(prog(t, T.decisao, tD)), soco = t < tD ? 0 : 0.22 * EZ.snap(prog(t, tD, tD + 0.3));
    return out(olhar(s, lerp(1000, 940, q), lerp(560, 600, q), zl(q, 1.0, 1.25) + soco + 0.04 * prog(t, tD, T.marcos)), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- 10. Marcos 15:15: "quis agradar a multidão"
  function scMarcos(t) {
    let s = fundoMesa(t, 1);
    const k = pp(t, T.marcos + 0.05, 0.3), abre = t < T.marcos ? 0 : EZ.over(prog(t, T.marcos + 0.15, T.marcos + 0.7)), cheio = pp(t, T.marcos + 0.6, 0.4);
    let dentro = '';
    if (cheio > 0.01) {
      let d = fig({ x: 60, y: 200, s: 0.32, c: PILATOS, t, noShadow: true, flip: true, face: { look: [0.8, 0.3], curve: -0.4, brow: [[-0.5, 0.4], [-0.5, 0.4]], blink: piscar(t, 0.4) }, armR: { to: [120, -200], hand: 'open' } }).tudo;
      for (let i = 0; i < 5; i++) d += figP(-110 + (i % 3) * 30, 200 + Math.floor(i / 3) * 14, 0.28, POVO(i), t, { bracos: 0.4 + 0.4 * Math.sin(t * 5 + i), olhar: 0.6 });
      dentro = G(0, 0, cheio, d);
    }
    s += rolo(960, 480, k, 'Marcos', dentro, { abre, cheio, hl: 0.6 * abre });
    return out(olhar(s, 960, 500, 1.0 + 0.1 * E.inOut(prog(t, T.marcos, T.cede))), { vig: 1.3 });
  }
  function scCede(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + tinta('#8C98B4', 0.22);
    const cede = E.inOut(prog(t, tQuis - 0.1, tQuis + 0.5)), festa = prog(t, tQuis + 0.4, tQuis + 0.9);
    const nod = Math.sin(PI * 2 * prog(t, tQuis + 0.1, tQuis + 0.9)) * 5;
    s += pilatosDePe(t, { x: 960, tilt: lerp(0, 8, cede) + nod, lean: lerp(0, 2, cede), bob: 4 * cede,
      face: { look: [lerp(-0.3, 0.1, cede), lerp(0.4, 0.95, cede)], lid: 0.35 * cede, blink: piscar(t, 0.4), curve: -0.45, mw: 22, brow: [[-0.6, 0.4], [-0.6, 0.4]] },
      armL: { to: [-46, -178], hand: 'fist', front: true }, armR: { to: kf2(t, [[tQuis - 0.1, [52, -176]], [tQuis + 0.25, [104, -196]], [tQuis + 0.55, [150, -210], EZ.over]]), hand: 'open' } });
    let svg = olhar(s, 960, 455, zl(E.inOut(prog(t, T.cede, T.barrabas)), 1.55, 1.85));
    svg += frentePraca(t, { bracos: (i) => lerp(0.35, 0.95, festa) * (0.6 + 0.4 * Math.sin(t * 6 + i * 1.7)), pula: lerp(4, 16, festa) });
    return out(svg, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 11. Mateus 27:26: Barrabás solto, o açoite, Jesus levado
  function scBarrabas(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#8C98B4', 0.15);
    s += multidao(t, { x0: -500, x1: 700, y0: 930, y1: 1130, fileiras: 2, n: 7, s0: 0.75, s1: 0.95, c: POVO, seed: 33, bracos: (i, tt) => 0.7 + 0.3 * Math.sin(tt * 7 + i), pula: 14, olhar: 0.7,
      boca: (i, tt) => 0.4 + 0.5 * Math.abs(Math.sin(tt * 6 + i)) });
    const p = prog(t, T.barrabas + 0.05, T.acoite + 0.2), x = lerp(1180, 560, p), y = p < 0.35 ? lerp(620, 660, p / 0.35) : lerp(660, 900, prog(p, 0.35, 1)), k = lerp(0.62, 0.86, p);
    const br = Math.sin(t * 14) * 10;
    s += fig({ x, y, s: k, c: BARRABAS, t, flip: true, walk: (t - T.barrabas) * 15, lean: -4,
      face: { look: [0.7, -0.3], wide: 0.3, curve: 0.85, mw: 28, open: 0.35, blink: 0, brow: [[0.2, 0.4], [0.2, 0.4]] },
      armL: { to: [-140 + br, -400], hand: 'fist' }, armR: { to: [140 - br, -400], hand: 'fist' } }).tudo;
    const cx = lerp(1050, 700, E.inOut(p));
    return out(olhar(s, cx, lerp(500, 640, E.inOut(p)), 1.55), { vig: 1.15 });
  }
  function scAcoite(t) {
    // uma parede de pedra com a luz batendo; na parede, só a sombra do soldado erguendo o chicote e descendo
    let s = muro(-400, -300, 2320, 1500, { base: '#B49C80', line: '#8A7460' }, 57, 120) + `<rect x="-400" y="-300" width="2720" height="1800" fill="#2A1612" opacity="0.25"/>`;
    s += brilho(760, 420, 900, 0.5) + `<rect x="1380" y="-300" width="240" height="1800" fill="#000" opacity="0.28" transform="skewX(-10)"/>`;
    const a1 = LASH[0], a2 = LASH[1];
    const mao = kf2(t, [[T.acoite, [70, -200]], [a1 - 0.32, [190, -330]], [a1 - 0.12, [180, -470], EZ.over], [a1, [270, -170], EZ.snap], [a1 + 0.2, [250, -170]], [a2 - 0.34, [190, -330]], [a2 - 0.12, [180, -470], EZ.over], [a2, [270, -170], EZ.snap], [a2 + 0.3, [250, -176]]]);
    // o chicote acompanha com atraso
    const atraso = (tl) => (t < tl - 0.12 ? 0 : t < tl ? -1.3 * prog(t, tl - 0.12, tl) : -1.3 + 1.6 * EZ.snap(prog(t, tl, tl + 0.25)));
    const lag = t < (a1 + a2) / 2 ? atraso(a1) : atraso(a2);
    const chicote = (x, y, fa) => { const a = fa + 0.4 + lag, b = a + 0.5; return `<path d="M ${f1(x)} ${f1(y)} Q ${f1(x + Math.cos(a) * 170)} ${f1(y + Math.sin(a) * 170)} ${f1(x + Math.cos(b) * 380)} ${f1(y + Math.sin(b) * 380)}" fill="none" stroke="#000" stroke-width="14" stroke-linecap="round"/>`; };
    const L = fig({ x: 520, y: 1040, s: 1.15, c: SOLDADO(0), t, noShadow: true, lean: -2, face: {}, armR: { to: mao, hand: 'fist', prop: chicote }, armL: { to: [-100, -150], hand: 'fist' } });
    s += `<g opacity="0.62" transform="translate(150 0) skewX(-8)"><g filter="url(#plSil)">${L.tudo}</g></g>`;
    const [ax, ay] = tremor(t, a1, 14, 0.35), [bx, by] = tremor(t, a2, 14, 0.35);
    const z = 1.05 + 0.1 * prog(t, T.acoite, T.leva) + (t > a1 ? 0.04 * EZ.snap(prog(t, a1, a1 + 0.1)) : 0) + (t > a2 ? 0.04 * EZ.snap(prog(t, a2, a2 + 0.1)) : 0);
    const flash = Math.max(0, 1 - Math.abs(t - a1) / 0.06) + Math.max(0, 1 - Math.abs(t - a2) / 0.06);
    return out(PL_DEFS + olhar(s, 960, 520, z, ax + bx, ay + by) + (flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(0.25 * flash)}"/>` : ''), { vig: 1.5 });
  }
  function scLeva(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#7C88A8', 0.3);
    const p = prog(t, T.leva + 0.05, T.sete - 0.1), jx = lerp(760, 1960, p), w = (t - T.leva) * 8;
    const SX = jx + 190, hm = [-150, -186];
    s += fig({ x: jx - 180, y: 620, s: 0.62, c: SOLDADO(0), t, walk: w + 1.6, face: { look: [0.8, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    s += jesusPreso({ x: jx, y: 620, s: 0.62, c: JESUS_PURPURA, t, walk: w, ponta: [(SX + hm[0] * 0.62 - jx) / 0.62, hm[1]],
      face: { espinhos: true, look: [0.3, 0.5], lid: 0.25, curve: 0, mw: 22, blink: piscar(t, 2.2), brow: [[-0.1, 0.1], [-0.1, 0.1]] } }).tudo;
    s += fig({ x: SX, y: 620, s: 0.62, c: SOLDADO(1), t, walk: w + 0.8, face: { look: [0.9, 0], blink: piscar(t, 4) }, armL: { to: hm, hand: 'fist' } }).tudo;
    return out(olhar(s, lerp(1020, 1180, p), 440, 1.65), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 12. "Sete tentativas."
  function fundoCartao(t) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
    const r = rng(77);
    for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.2 * k)}"/>`; }
    return s;
  }
  const MX = (n) => 960 + (n - 4) * 220;
  function scSete(t) {
    let s = fundoCartao(t);
    for (let n = 1; n <= 7; n++) {
      const tn = T_MARCA7(n), b = t < tn ? 0 : Math.exp(-(t - tn) * 9);
      s += marca(MX(n), 470, n, 1.45 * (1 + 0.35 * b), t < tn ? 1 : prog(t, tn, tn + 0.5));
    }
    const z = 1.0 + 0.06 * prog(t, T.sete, T.nao);
    return out(olhar(s, 960, 500, z), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 13. "E em nenhuma delas ele disse não."
  function scNenhuma(t) {
    let s = pretorioFora(t, { hora: 'meiodia', bandeiras: false }) + tinta('#3A4560', 0.62);
    s += brilho(960, 470, 300, 0.3, 'jzGlowW');
    s += pilatosDePe(t, { x: 960, tilt: 6, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.05, 0.9], lid: 0.4, blink: piscar(t, 0.4), curve: -0.5, mw: 22, brow: [[-0.7, 0.45], [-0.7, 0.45]] },
      armL: { to: [-56, -150], hand: 'open' }, armR: { to: [64, -148], hand: 'open' } });
    const q = E.out(prog(t, T.nao - 0.1, T.b));
    let svg = olhar(s, 960, lerp(430, 470, q), zl(q, 2.6, 1.15));
    // as sete marcas, em cima: racham e apagam uma a uma
    for (let n = 1; n <= 7; n++) {
      const tn = T_APAGA(n), x = 960 + (n - 4) * 150, y = 150, k = 0.78;
      const ap = prog(t, tn, tn + 0.35), cai = E.in(prog(t, tn + 0.1, tn + 0.7));
      if (cai >= 1) continue;
      let g = '';
      if (ap < 1) g += OP(1 - ap, marca(x, y, n, k, 1));
      g += OP(ap, G(x, y, k, `<circle r="54" fill="#3A3438" ${stk(6)}/><circle r="41" fill="#2A2428"/><text y="19" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#6A6266">${n}</text>`));
      if (t >= tn) g += G(x, y, k, `<path d="M -10 -56 L 6 -20 L -8 4 L 10 30 L -2 56" fill="none" stroke="#120C0E" stroke-width="${f1(7 * prog(t, tn, tn + 0.08) + 0.01)}" stroke-linejoin="round"/>`);
      svg += `<g transform="translate(0 ${f1(60 * cai)})" opacity="${r3(1 - cai)}">${g}</g>`;
    }
    return out(svg, { vig: 1.5 + 0.3 * prog(t, pw(99, 'não'), T.b) });
  }

  const cenas = [
    { a: T.a, b: T.perto, f: scCartao, ref: null, cut: true },
    { a: T.perto, b: T.tumulto, f: scPerto, ref: null, cut: true },
    { a: T.tumulto, b: T.agua, f: scTumulto, ref: [[seg(89), 'Mateus 27:24']], cut: true },
    { a: T.agua, b: T.lava, f: scAgua, ref: null, cut: true },
    { a: T.lava, b: T.diz, f: scLava, ref: null, cut: true },
    { a: T.diz, b: T.recado, f: scDiz, ref: null, cut: true },
    { a: T.recado, b: T.divide, f: scRecado, ref: [[seg(92), 'Mateus 27:19']], cut: true },
    { a: T.divide, b: T.lei, f: scDivide, ref: null, cut: true },
    { a: T.lei, b: T.anciaos, f: scLei, ref: [[seg(94), 'Deuteronômio 21:6-7']], cut: true },
    { a: T.anciaos, b: T.decisao, f: scAnciaos, ref: null, cut: true },
    { a: T.decisao, b: T.marcos, f: scDecisao, ref: null, cut: true },
    { a: T.marcos, b: T.cede, f: scMarcos, ref: [[seg(96), 'Marcos 15:15']], cut: true },
    { a: T.cede, b: T.barrabas, f: scCede, ref: null, cut: true },
    { a: T.barrabas, b: T.acoite, f: scBarrabas, ref: [[seg(97), 'Mateus 27:26']], cut: true },
    { a: T.acoite, b: T.leva, f: scAcoite, ref: null, cut: true },
    { a: T.leva, b: T.sete, f: scLeva, ref: null, cut: true },
    { a: T.sete, b: T.nao, f: scSete, ref: null, cut: true },
    { a: T.nao, b: T.b, f: scNenhuma, ref: null, cut: true },
  ];
  const som = [
    [T.a + 0.3, 'marca', 0.62], [T.a + 0.3, 'tambor', 0.85], [T.a + 0.34, 'sino_grave', 0.4],
    [T.perto + 0.1, 'coracao', 0.45], [T.perto + 1.0, 'coracao', 0.42],
    [T.tumulto - 0.05, 'whoosh2', 0.35], [T.tumulto + 0.05, 'clamor', 0.55, T.agua - T.tumulto + 0.3], [pw(89, 'tumulto'), 'baque', 0.45],
    [T.agua, 'multidao', 0.3, T.diz - T.agua], [T.agua + 0.1, 'passos_b', 0.3, 0.8], [T.agua + 1.0, 'agua', 0.55],
    [T.lava + 0.05, 'entra_agua', 0.5], [T.lava + 0.1, 'lavar', 0.55, T.diz - T.lava],
    [T.diz + 0.18, 'sai_agua', 0.5], [T.diz + 0.75, 'gota', 0.4], [T.diz + 1.4, 'gota', 0.32], [tInoc + 0.1, 'sino_grave', 0.3], [tVoces, 'whoosh2', 0.3], [tVoces + 0.1, 'multidao', 0.35, T.recado - tVoces],
    [T.recado + 0.1, 'pergaminho', 0.5], [tRecInoc, 'tinido_a', 0.42],
    [T.divide, 'projetor', 0.2, tPassa - T.divide], [tPassa, 'whoosh2', 0.4],
    [T.lei + 0.1, 'pergaminho', 0.5], [T.anciaos - 0.4, 'whoosh2', 0.3],
    [T.anciaos, 'projetor', 0.2, T.decisao - T.anciaos], [T.anciaos + 0.1, 'agua', 0.28], [tDecl, 'toque', 0.3],
    [T.decisao, 'sino_grave', 0.35], [T.decisao, 'vento_a', 0.2, T.marcos - T.decisao], [tDecisao, 'coracao', 0.5], [tDecisao + 0.85, 'coracao', 0.45],
    [T.marcos + 0.1, 'pergaminho', 0.45], [T.marcos + 0.65, 'pena', 0.35],
    [T.cede, 'multidao', 0.4, T.barrabas - T.cede], [tQuis + 0.45, 'clamor', 0.45, T.barrabas - tQuis - 0.3],
    [T.barrabas - 0.05, 'whoosh2', 0.35], [T.barrabas + 0.05, 'corrida', 0.4], [T.barrabas + 0.1, 'clamor', 0.5, T.acoite - T.barrabas],
    [LASH[0], 'chicote_a', 0.7], [LASH[1], 'chicote_a', 0.7],
    [T.leva + 0.05, 'passos_b', 0.4, T.sete - T.leva - 0.1],
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_MARCA7(n), 'marca', 0.3 + 0.04 * n]),
    [T.nao, 'vento_a', 0.18, T.b - T.nao], [pw(99, 'não') + 0.05, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();
