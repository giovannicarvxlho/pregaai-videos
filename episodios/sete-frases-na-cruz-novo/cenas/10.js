// Bloco 10: a quinta e a sexta frase (frases 90 a 97; João 19:28-30). De LIMITES[9] (at(90)) a LIMITES[10] (at(98)).
// Planos: o Gólgota no escuro, de longe; a cabeça baixa na silhueta; o cartão da 5ª frase; a cabeça erguendo um pouco,
// "I am thirsty" fraco; o jarro no chão e a esponja mergulhando (mão e manga, de fora do quadro); alguém ao pé da cruz
// ergue a esponja na haste de hissopo até a boca (a câmera sobe com ela); a esponja na boca e saindo; o cartão da 6ª
// frase; a silhueta fala "It is finished", câmera quase parada; o pergaminho com uma palavra só (ΤΕΤΕΛΕΣΤΑΙ, o grego de
// João 19:30, em maiúsculas como nos manuscritos antigos) desenhada traço a traço e acesa; a cruz de baixo, cabeça
// erguida, a luz atrás crescendo ("não é desistir"); a câmera afasta até as três cruzes, com a luz voltando atrás.
const BLOCO_10 = (() => {
  const K0 = LIMITES[9], K1 = LIMITES[10];
  // ---------------------------------------------------------------- tempos
  const T_BEEN = pw(90, 'concluído');                 // corte para a cabeça baixa
  const T_C5 = pw(90, 'disse');                   // cartão da 5ª frase (a medalha bate perto de "fifth")
  const T_PUT = pw(92, 'puseram');                   // corte para a haste
  const T_SOBE = pw(92, 'levaram') - 0.1, T_BOCA = pw(92, 'lábios') - 0.05;
  const T_REC = pw(93, 'provou'), T_C6 = pw(93, 'disse');
  const T_WORD = pw(95, 'palavra'), T_SINGLE = pw(95, 'só');
  const D = 0.72;                                // escuridão (o meio-dia às três; Mateus 27:45)

  // ---------------------------------------------------------------- peças deste bloco
  // ponto (px, py) da cabeça da silhueta (espaço da cabeça do crucificado(): centro (0, 0), raio 100) -> cenário.
  // Mesmas contas do crucificado() do comum (hx, hy, tilt), para a esponja chegar na boca.
  function cabecaPt(t, k, ol, px, py, P = GOL.J) {
    const rs = Math.sin(t * 1.5) * 3, hx = lerp(0, 16, k) + ol * 12, hy = lerp(-6, 34, k) + rs * 0.4, tl = (lerp(-4, 24, k) + ol * 7) * PI / 180;
    const x = px * Math.cos(tl) - (py - 92) * Math.sin(tl), y = 92 + px * Math.sin(tl) + (py - 92) * Math.cos(tl);
    return [P.x + (hx + x) * P.s, P.y + (-398 + hy + y) * P.s];
  }
  const bocaPt = (t, k, ol) => cabecaPt(t, k, ol, -62 + ol * 40, 52);
  // luz fria atrás da cabeça, nos planos de perto: separa a silhueta do céu escuro
  const atras = (op = 1) => brilho(960, 300, 440, 0.34 * op, 'jzGlowW');
  // esponja (João 19:29): bolota com furinhos; seca (clara) ou encharcada (escura). Nada vermelho.
  function esponja(x, y, r, mol, rot = 0) {
    const cor = mix('#D9B86C', '#3C2E2A', mol), R = rng(17);
    let d = '';
    for (let i = 0; i <= 12; i++) { const a = (i / 12) * 2 * PI, rr = r * (0.86 + 0.22 * Math.sin(i * 2.7)) * (i % 2 ? 1 : 0.92); d += `${i ? 'L' : 'M'} ${f1(Math.cos(a) * rr * 1.25)} ${f1(Math.sin(a) * rr)} `; }
    let g = `<path d="${d}Z" fill="${cor}" ${stk(4.5)}/>`;
    for (let i = 0; i < 7; i++) g += `<ellipse cx="${f1((R() - 0.5) * r * 1.6)}" cy="${f1((R() - 0.5) * r * 1.1)}" rx="${f1(r * 0.12)}" ry="${f1(r * 0.09)}" fill="${shade(cor, 0.6)}"/>`;
    return G(x, y, 1, g, rot);
  }
  // o jarro de vinho azedo (João 19:29: "um jarro estava ali"); base em (x, y). boca = y - 150 s.
  function jarro(x, y, s) {
    const corpo = 'M -50 0 Q -80 -40 -66 -92 Q -56 -122 -30 -130 L -27 -148 L 27 -148 L 30 -130 Q 56 -122 66 -92 Q 80 -40 50 0 Z';
    return G(x, y, s, `<ellipse cx="0" cy="2" rx="70" ry="12" fill="#000" opacity="0.25"/>` +
      `<path d="M -30 -124 Q -64 -128 -58 -100 Q -54 -86 -42 -92 M 30 -124 Q 64 -128 58 -100 Q 54 -86 42 -92" fill="none" ${stk(14)}/><path d="M -30 -124 Q -64 -128 -58 -100 Q -54 -86 -42 -92 M 30 -124 Q 64 -128 58 -100 Q 54 -86 42 -92" fill="none" stroke="#A8673A" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="${corpo}" fill="#B0703E" ${stk(6)}/><path d="${corpo}" fill="url(#jzShBody)"/>` +
      `<path d="M -62 -70 Q 0 -58 62 -70" fill="none" stroke="#8A5230" stroke-width="5" opacity="0.7"/><path d="M -40 -108 Q -46 -70 -36 -30" fill="none" stroke="#E2A672" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
      `<ellipse cx="0" cy="-150" rx="35" ry="10" fill="#C98450" ${stk(5.5)}/><ellipse cx="0" cy="-150" rx="24" ry="6" fill="#1C1418"/>`);
  }
  // a haste de hissopo da mão (H) até a ponta (P), com folhinhas perto da mão e a esponja na ponta
  function haste(H, P, mol, folhas = true) {
    const dx = P[0] - H[0], dy = P[1] - H[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L], B = [H[0] - u[0] * 60, H[1] - u[1] * 60];
    let s = `<line x1="${f1(B[0])}" y1="${f1(B[1])}" x2="${f1(P[0])}" y2="${f1(P[1])}" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><line x1="${f1(B[0])}" y1="${f1(B[1])}" x2="${f1(P[0])}" y2="${f1(P[1])}" stroke="#8C7C46" stroke-width="6" stroke-linecap="round"/>`;
    if (folhas) [0.16, 0.24, 0.31, 0.4].forEach((k, i) => { const x = B[0] + dx * k * 1.1, y = B[1] + dy * k * 1.1, sd = i % 2 ? 1 : -1, a = Math.atan2(dy, dx) * 180 / PI + sd * 38; s += `<ellipse cx="${f1(x - u[1] * sd * 9)}" cy="${f1(y + u[0] * sd * 9)}" rx="13" ry="5.5" fill="#6E7A3E" ${stk(3)} transform="rotate(${f1(a)} ${f1(x - u[1] * sd * 9)} ${f1(y + u[0] * sd * 9)})"/>`; });
    return s + esponja(P[0], P[1], 17, mol, Math.atan2(dy, dx) * 180 / PI);
  }
  // quem dá a esponja (Mateus 27:48: "um deles"; João: "eles"): alguém de roupa comum, sem marca de soldado
  const QUEM = POVO(1);

  // ---------------------------------------------------------------- 90. o escuro, de longe, e a cabeça baixa
  function scEscuro(t) {
    const g = golgota(t, { d: D, vento: 0.15, jesus: { cabeca: 0.72 } });
    const p = E.inOut(prog(t, K0, T_BEEN));
    return out(PL_DEFS + olhar(g.tudo, 960, lerp(520, 450, p), lerp(0.96, 1.14, p)), { vig: 1.35 });
  }
  function scBaixa(t) {
    const g = golgota(t, { d: D, vento: 0.15, jesus: { cabeca: 0.72 } });
    const p = E.inOut(prog(t, T_BEEN, T_C5 + 0.2));
    return out(PL_DEFS + olhar(g.ceu + atras(0.8) + g.chao + g.cruzes, lerp(940, 958, p), lerp(420, 380, p), lerp(1.45, 1.68, p)), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 91. "I am thirsty." (fraco)
  function scSede(t) {
    const k = lerp(0.72, 0.42, E.inOut(prog(t, at(91), seg(91) + 0.15)));
    const g = golgota(t, { d: D, vento: 0.1, ladroes: false, jesus: { cabeca: k, boca: bocaDe(t, 91) * 0.55 } });
    const p = E.inOut(prog(t, at(91), at(92)));
    return out(PL_DEFS + olhar(g.ceu + atras() + g.chao + g.jesus, 962, lerp(318, 300, p), lerp(2.45, 2.7, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 92. o jarro e a esponja mergulhando
  const JX = 740, JY = 1010, JS = 1, BOCA_J = JY - 150 * JS;
  function scJarro(t) {
    const g = golgota(t, { d: D, ladroes: false, jesus: { cabeca: 0.42 } });
    const t0 = at(92), tDip = pw(92, 'esponja') - 0.12, tSai = pw(92, 'vinagre') - 0.05;
    const H = kf2(t, [[t0, [690, 560]], [t0 + 0.4, [728, 770], EZ.snap], [tDip, [736, 780]], [tDip + 0.35, [742, BOCA_J - 6]], [tSai, [744, BOCA_J - 4]], [tSai + 0.4, [722, 744]], [T_PUT, [716, 736]]]);
    const mergulha = H[1] > BOCA_J - 30 ? Math.sin(t * 13) * 3 : 0;
    const mol = E.inOut(prog(t, tDip + 0.4, tSai));
    // a esponja fica embaixo da mão; recortada na boca do jarro (some lá dentro)
    const id = 'sf10j' + (UID++), ex = H[0] + 4 + mergulha, ey = H[1] + 50;
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + BOCA_J)}"/><ellipse cx="${JX}" cy="${BOCA_J}" rx="${24 * JS}" ry="${6 * JS}"/></clipPath>`;
    let gota = '';
    const pg = ((t - tSai - 0.35) % 0.5) / 0.4;
    if (t > tSai + 0.35 && pg < 1) gota = `<path d="M ${f1(ex + 6)} ${f1(ey + 30 + pg * pg * 120)} q -6 9 0 14 q 6 -5 0 -14 Z" fill="#2E2226" ${stk(2.5)}/>`;
    const S = [610, 540], A = 1.35; // ombro fora do quadro, em cima; o braço desce de lá (desenhado um pouco maior: está perto da câmera)
    const braco = G(S[0], S[1], A, arm([0, 0], [(H[0] - S[0]) / A, (H[1] - S[1]) / A], QUEM, { l1: 128, l2: 122, w: 40, hand: 'mitt', bend: 1 }));
    let s = jarro(JX, JY, JS) + clip + `<g clip-path="url(#${id})">${esponja(ex, ey, 31, mol)}</g>` + gota + braco;
    s = g.ceu + g.chao + g.jesus + escurece(s, 0.5 * D);
    const p = E.inOut(prog(t, t0, T_PUT));
    return out(PL_DEFS + olhar(s, lerp(770, 748, p), lerp(905, 880, p), lerp(1.95, 2.2, p)), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 92. a haste de hissopo erguida até a boca
  const QP = { x: 600, y: 1062, s: 1.0 };
  const K_ESP = 0.58, OL_ESP = -0.34; // a cabeça (baixa, virada para quem dá a esponja)
  function esponjaNaHaste(t) {
    // a mão (espaço do boneco): no peito; sobe contornando o ombro por fora; fica no alto
    const Hf = kf2(t, [[T_PUT, [70, -210]], [T_SOBE, [80, -220]], [T_SOBE + 0.45, [176, -330]], [T_BOCA, [118, -452]], [at(93) + 0.6, [118, -452]], [T_REC + 0.55, [124, -430]], [T_C6, [150, -300]]]);
    const H = [QP.x + Hf[0] * QP.s, QP.y + Hf[1] * QP.s];
    const M = bocaPt(t, kf(t, [[T_REC, K_ESP], [T_C6, 0.46]]), kf(t, [[T_REC + 0.4, OL_ESP], [T_C6, -0.1]]));
    // a haste: antes de subir, quase deitada; sobe e a ponta encosta na boca; depois desce e sai
    const ang0 = -16 * PI / 180, angM = Math.atan2(M[1] - H[1], M[0] - H[0]);
    const vai = E.inOut(prog(t, T_SOBE, T_BOCA)), sai = E.inOut(prog(t, T_REC + 0.5, T_C6));
    const ang = lerp(ang0, angM, vai) + 0.5 * sai, len = lerp(330, Math.hypot(M[0] - H[0], M[1] - H[1]) - 8, vai) - 160 * sai;
    return { Hf, H, P: [H[0] + Math.cos(ang) * len, H[1] + Math.sin(ang) * len] };
  }
  function scHissopo(t) {
    const g = golgota(t, { d: D, ladroes: [{}, {}], jesus: { cabeca: K_ESP, olha: OL_ESP } });
    const { Hf, H, P } = esponjaNaHaste(t);
    const L = fig({ ...QP, c: QUEM, t, bob: Math.sin(t * 2) * 2, tilt: -6,
      face: { look: [0.55, -0.95], blink: piscar(t, 0.4), curve: -0.15, brow: [[-0.3, 0.3], [-0.3, 0.3]] },
      armR: { to: Hf, hand: 'fist' }, armL: { to: [-112, -136], hand: 'mitt' } });
    const gente = jarro(790, 1084, 0.72) + L.sombra + L.tras + L.pes + L.bracoL + L.corpo + L.ombros + L.cabeca + haste(H, P, 1) + L.bracoR;
    const s = g.ceu + g.chao + g.cruzes + escurece(gente, 0.5 * D);
    const p = E.inOut(prog(t, T_SOBE - 0.1, T_BOCA + 0.25)), q = E.inOut(prog(t, T_PUT, T_SOBE));
    const cx = lerp(lerp(830, 870, q), 935, p), cy = lerp(lerp(770, 740, q), 322, p), z = lerp(lerp(1.45, 1.55, q), 2.2, p);
    return out(PL_DEFS + olhar(s, cx, cy, z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 93. "He received it." A esponja sai; a cabeça ergue
  function scRecebe(t) {
    const k = kf(t, [[T_REC, K_ESP], [T_C6, 0.46]]), ol = kf(t, [[T_REC + 0.4, OL_ESP], [T_C6, -0.1]]);
    const g = golgota(t, { d: D, ladroes: false, jesus: { cabeca: k, olha: ol } });
    const { H, P } = esponjaNaHaste(t);
    const s = g.ceu + atras() + g.chao + g.jesus + escurece(haste(H, P, 1, false), 0.5 * D);
    const p = E.inOut(prog(t, at(93), T_C6));
    return out(PL_DEFS + olhar(s, lerp(945, 958, p), lerp(282, 266, p), lerp(2.6, 2.85, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 94. "It is finished." Câmera quase parada
  function scConsumado(t) {
    const k = lerp(0.46, 0.22, E.inOut(prog(t, at(94), seg(94) + 0.1)));
    const g = golgota(t, { d: D - 0.04, ladroes: false, jesus: { cabeca: k, boca: bocaDe(t, 94) * 0.85 } });
    const p = E.inOut(prog(t, at(94), at(95)));
    return out(PL_DEFS + olhar(g.ceu + atras(1 + 0.4 * p) + g.chao + g.jesus, 960, lerp(300, 292, p), lerp(2.3, 2.42, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 95. a palavra única: ΤΕΤΕΛΕΣΤΑΙ (João 19:30)
  // Maiúsculas do grego (como nos manuscritos antigos), desenhadas traço a traço com tinta; acendem em dourado em "word".
  // Cada letra numa caixa de 44 × 64; cada traço é um path separado (para o traço se desenhar do começo ao fim).
  const LETRA = {
    T: ['M 0 0 H 44', 'M 22 0 V 64'],
    E: ['M 40 0 H 4 V 64 H 40', 'M 4 32 H 32'],
    L: ['M 0 64 L 22 0 L 44 64'],                  // lambda
    S: ['M 42 0 H 2 L 24 32 L 2 64 H 42'],         // sigma
    A: ['M 0 64 L 22 0 L 44 64', 'M 9 40 H 35'],
    I: ['M 6 0 V 64'],
  };
  const PALAVRA = 'TETELESTAI'.split(''), PASSO_L = 64, LARG = PALAVRA.length * PASSO_L - 50;
  const TRACOS = [];
  PALAVRA.forEach((c, i) => LETRA[c].forEach((d) => TRACOS.push({ d, x: i * PASSO_L })));
  function palavra(k, luz) {
    const n = TRACOS.length, u = clamp(k) * n, w0 = LARG;
    let d = '';
    TRACOS.forEach((tr, j) => { const a = clamp(u - j); if (a > 0.005) d += `<path d="${tr.d}" transform="translate(${tr.x} 0)" pathLength="1" stroke-dasharray="${r3(a)} 1"/>`; });
    if (!d) return '';
    let s = '';
    if (luz > 0.01) s += `<ellipse cx="${w0 / 2}" cy="32" rx="${w0 * 0.6}" ry="70" fill="#FFE2A0" opacity="${r3(0.45 * luz)}" filter="url(#jzBlur16)"/>`;
    s += `<g fill="none" stroke="${mix('#2B1B14', '#7A4A12', luz)}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
    if (luz > 0.01) s += `<g fill="none" stroke="#FFD86A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(luz)}">${d}</g>`;
    return `<g transform="translate(${-w0 / 2} -32)">${s}</g>`;
  }
  // o pergaminho aberto na horizontal (rolos dos dois lados), centro em (0, 0), 1240 × 340
  function pergaminho(abre) {
    const w = lerp(120, 1240, abre), h = 340, id = 'sf10p' + (UID++);
    let s = `<rect x="${f1(-w / 2 + 10)}" y="${-h / 2 + 18}" width="${f1(w)}" height="${h}" rx="8" fill="#000" opacity="0.3"/>`;
    s += `<rect x="${f1(-w / 2)}" y="${-h / 2}" width="${f1(w)}" height="${h}" fill="#F1E2C0" ${stk(6)}/>`;
    s += `<clipPath id="${id}"><rect x="${f1(-w / 2)}" y="${-h / 2}" width="${f1(w)}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect x="-620" y="-170" width="1240" height="340" fill="url(#jzShBody)" opacity="0.6"/>` +
      `<path d="M -600 -120 l 22 -6 M 560 110 l -26 6 M -520 140 l 18 4 M 380 -140 l 14 8" stroke="#CDB68C" stroke-width="5" stroke-linecap="round"/></g>`;
    [-1, 1].forEach((sd) => {
      const x = sd * w / 2;
      s += `<rect x="${f1(x - 26)}" y="${-h / 2 - 22}" width="52" height="${h + 44}" rx="26" fill="#E3D2AC" ${stk(6)}/><rect x="${f1(x - 16)}" y="${-h / 2 - 14}" width="10" height="${h + 28}" rx="5" fill="#FFF6DE" opacity="0.8"/>` +
        `<circle cx="${f1(x)}" cy="${-h / 2 - 34}" r="18" fill="url(#jzBronze)" ${stk(5)}/><circle cx="${f1(x)}" cy="${h / 2 + 34}" r="18" fill="url(#jzBronze)" ${stk(5)}/>`;
    });
    return s;
  }
  function scPalavra(t) {
    const t0 = at(95), abre = EZ.snap(prog(t, t0 + 0.05, t0 + 0.55)), k = prog(t, t0 + 0.55, T_SINGLE + 0.25), luz = E.out(prog(t, T_WORD - 0.05, T_WORD + 0.35));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 1000, 0.22 + 0.05 * Math.sin(t * 2)) + ciscos(t, -300, -300, 2500, 1600, 30, 95, '#F6D9A0');
    s += brilho(960, 470, 700, 0.5 * luz);
    s += G(960, 470, 1, pergaminho(abre) + (abre > 0.95 ? G(0, 4, 1.45, palavra(k, luz)) : ''));
    const z = lerp(0.98, 1.1, E.inOut(prog(t, t0, at(96)))) + 0.025 * EZ.snap(prog(t, T_WORD, T_WORD + 0.2));
    return out(olhar(s, 960, 480, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 96. "It's not the sentence of someone giving up."
  // A câmera sobe do pé da cruz até a cabeça erguida, contra a luz que cresce atrás dela.
  function scFirme(t) {
    const p = E.inOut(prog(t, at(96), at(97)));
    const g = golgota(t, { d: D - 0.08 - 0.04 * p, vento: 0.3, sol: false, jesus: { cabeca: 0.2, olha: 0.12 } });
    const luz = brilho(960, 280, 700, 0.16 + 0.26 * p) + atras(0.6 + 0.6 * p);
    return out(PL_DEFS + olhar(g.ceu + luz + g.chao + g.cruzes, 960, lerp(720, 330, p), lerp(1.35, 1.75, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 97. "...someone who finished the work he came to do."
  // A câmera afasta da cabeça até as três cruzes; a luz quente volta atrás da cruz do meio.
  function scObra(t) {
    const p = E.inOut(prog(t, at(97), K1));
    const g = golgota(t, { d: lerp(D - 0.12, D - 0.22, p), vento: 0.2, sol: false, jesus: { cabeca: 0.28 } });
    const luz = brilho(960, 330, 900, 0.18 + 0.3 * p) + brilho(960, 820, 1300, 0.15 * p);
    return out(PL_DEFS + olhar(g.ceu + luz + g.chao + g.cruzes, 960, lerp(330, 470, p), lerp(1.75, 0.98, p)), { vig: 1.3 - 0.15 * p });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_BEEN, f: scEscuro, ref: 'João 19:28' },
    { a: T_BEEN, b: T_C5, f: scBaixa, ref: null },
    { a: T_C5, b: at(91), f: (t) => capitulo(t, T_C5, 5, 'Tenho sede', { aspas: true }), ref: null, cut: true },
    { a: at(91), b: at(92), f: scSede, ref: null, cut: true },
    { a: at(92), b: T_PUT, f: scJarro, ref: 'João 19:29', cut: true },
    { a: T_PUT, b: at(93), f: scHissopo, ref: null, cut: true },
    { a: at(93), b: T_C6, f: scRecebe, ref: 'João 19:30', cut: true },
    { a: T_C6, b: at(94), f: (t) => capitulo(t, T_C6, 6, 'Está consumado!', { aspas: true }), ref: null, cut: true },
    { a: at(94), b: at(95), f: scConsumado, ref: null, cut: true },
    { a: at(95), b: at(96), f: scPalavra, ref: null, cut: true },
    { a: at(96), b: at(97), f: scFirme, ref: null, cut: true },
    { a: at(97), b: K1, f: scObra, ref: null },
  ];
  const som = [
    [K0, 'vento_a', 0.16, T_C5 - K0],
    [T_C5 + 0.3, 'tambor', 0.5],
    [at(91), 'brisa', 0.15, at(92) - at(91)],
    [at(92) + 0.3, 'whoosh2', 0.16], [pw(92, 'esponja') + 0.2, 'agua', 0.32], [pw(92, 'vinagre') + 0.3, 'gota', 0.26],
    [T_SOBE + 0.05, 'whoosh2', 0.2],
    [T_C6 + 0.3, 'tambor', 0.5],
    [at(95) + 0.05, 'pergaminho', 0.42], [at(95) + 0.6, 'escrita', 0.3], [T_WORD, 'marca', 0.4],
    [at(96), 'vento_a', 0.18, K1 - at(96)], [at(97) + 0.3, 'riser', 0.2],
  ];
  return { cenas, som };
})();
