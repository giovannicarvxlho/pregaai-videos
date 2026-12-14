// Bloco 2: o que era uma cruz (frases 13 a 20; contexto romano, fora da Bíblia, como está no roteiro: a frase de Cícero,
// Contra Verres II.5.165; e João 19:17-18 no fim). Planos: uma cruz de madeira vazia no alto do morro, a câmera subindo
// pela trave; um soldado romano de guarda na estrada e, atrás dele, as cruzes ao longe em silhueta; gente passando na
// estrada e olhando (em público), um aponta; contra o muro escuro, três homens acendem um por um (o escravo amarrado, o
// rebelde, o bandido); um cidadão romano de toga passa reto pela estrada e faz o gesto de "não"; Cícero fala na tribuna
// do fórum; o cartão com a frase dele; o Gólgota de longe; a multidão em silhueta olhando para cima e o estandarte de Roma.
const BLOCO_2 = (() => {
  const K0 = LIMITES[1], K1 = LIMITES[2];
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const sil = (svg, id = 'plSil') => `<g filter="url(#${id})">${svg}</g>`;

  // ---------------------------------------------------------------- tempos (sempre das palavras)
  const T = {
    cruz: K0, cross13: pw(13, 'cross'), soldado: at(14), crucif: pw(14, 'crucifixion'), quickly: pw(14, 'quickly'),
    publico: at(15), slow: pw(15, 'slow'), public: pw(15, 'public'), humil: pw(15, 'humiliate'),
    tres: at(16), slaves: pw(16, 'slaves'), rebels: pw(16, 'rebels'), bandits: pw(16, 'bandits'),
    cidadao: at(17), spared: pw(17, 'spared'), cicero: at(18), orator: pw(18, 'orator'), called: pw(18, 'called'),
    cartao: pw(18, 'the#3'), golgota: at(19), ordinary: pw(19, 'ordinary'), vergonha: at(20), shameful: pw(20, 'shameful'), rome: pw(20, 'rome'),
  };

  // ---------------------------------------------------------------- personagens deste bloco
  const ESCRAVO = { skin: '#A86B3C', hair: '#1E1612', hairType: 'short', robe: '#9A8E78', sash: '#6E6450', shoe: '#4A3222', blush: 0.1 };
  const REBELDE = { skin: '#C68B59', hair: '#2A1D16', hairType: 'wild', beard: true, beardLen: 8, robe: '#7A3A2E', sash: '#3A2618', shoe: '#3A2A1E', browCol: '#1E1612', browW: 12 };
  const BANDIDO = { ...BARRABAS };
  // cidadão romano: toga branca simples, sem a barra de autoridade de Pilatos
  const CIDADAO = { skin: '#D9A06A', hair: '#4A3A2E', hairType: 'short', robe: '#E9E1D0', costume: 'romano', toga: '#FFFFFF', listra: '#C2AE88', sleeve: '#F1EADC', trim: '#C2AE88', shoe: '#7A4A2E', blush: 0.15 };
  // Cícero, o orador: cabelo curto grisalho, sem barba, toga com a barra púrpura de senador
  const CICERO = { skin: '#E0AC69', hair: '#9C958C', hairType: 'short', robe: '#EFE8DA', costume: 'romano', toga: '#FBF7EE', listra: '#5B3F7A', sleeve: '#F4EEE2', trim: '#5B3F7A', shoe: '#7A4A2E', browCol: '#6A625C', browW: 11, blush: 0.12 };
  // a lança em pé na mão do soldado (no espaço do boneco), como no Pilatos
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  const soldado = (x, y, s, i, t, fl = false, o = {}) => fig({ x, y, s, c: SOLDADO(i), t, flip: fl, armR: { to: [128, -200], hand: 'fist' }, armL: { to: [-108, -140], hand: 'fist' }, ...o,
    face: { blink: piscar(t, i + 0.3), brow: [[0.35, 0], [0.35, 0]], curve: -0.15, ...(o.face || {}) } }).tudo + lanca(x, y, s, fl);
  // cruz vazia (só as traves) e cruz com o corpo em silhueta (cruzSil do comum), as duas de longe
  const cruzVazia = (x, base, s, cor) => G(x, base, s, `<rect x="-17" y="-560" width="34" height="566" rx="4" fill="${cor}"/><rect x="-178" y="-464" width="356" height="32" rx="4" fill="${cor}"/>`);

  // ---------------------------------------------------------------- a estrada de fora da cidade, com as cruzes no morro
  // Céu de dia, a cidade de muralha à esquerda, o morro das execuções à direita com quatro cruzes em silhueta (duas
  // vazias, duas com o corpo, sem detalhe) e a estrada de terra atravessando a frente (pés em y 930 a 1010).
  const CRUZES = [[1290, 646, 0.3, 0], [1510, 592, 0.34, 1], [1740, 584, 0.34, 1], [1980, 618, 0.3, 0]];
  function campo(t, o = {}) {
    let s = `<rect x="-900" y="-700" width="3720" height="1500" fill="url(#jzSkyDay)"/>`;
    s += cloud(((240 + t * 9) % 3300) - 800, 120, 1.1, '#FFFFFF', '#E3E7EE') + cloud(((1650 + t * 6) % 3300) - 800, 30, 0.8, '#FFFFFF', '#E3E7EE') + cloud(((2600 + t * 7) % 3300) - 800, 210, 0.7, '#FFFFFF', '#E3E7EE');
    s += hills(610, 46, 0.004, 21, '#C9CCB9', 0, -900, 2820);
    // a cidade, de muralha, à esquerda (de longe)
    const cm = '#DCCDB0', cl = '#BBAA8C';
    s += `<rect x="-900" y="548" width="1420" height="140" fill="${cm}"/>`;
    for (let x = -900; x < 520; x += 40) s += `<rect x="${x}" y="536" width="22" height="16" fill="${cm}"/>`;
    s += `<rect x="120" y="470" width="110" height="220" fill="${cl}"/><rect x="420" y="490" width="100" height="200" fill="${cl}"/>` + [130, 154, 178, 202, 430, 454, 478, 502].map((x) => `<rect x="${x}" y="${x < 400 ? 458 : 478}" width="16" height="14" fill="${cl}"/>`).join('');
    s += `<path d="M 290 690 L 290 610 A 50 50 0 0 1 390 610 L 390 690 Z" fill="#6E5A48"/>`;
    // o chão e o morro das execuções
    s += `<rect x="-900" y="680" width="3720" height="1300" fill="#D9C4A0"/><path d="M -900 680 L 2820 680" stroke="#B8A27E" stroke-width="4"/>`;
    s += `<path d="M 860 700 C 1120 640 1420 562 1720 556 C 2020 552 2320 604 2820 676 L 2820 760 L 860 760 Z" fill="#CDB993" stroke="#A8916C" stroke-width="4"/>`;
    const cor = o.corCruz || '#3A2E34';
    CRUZES.forEach(([x, b, k, corpo], i) => { s += corpo ? cruzSil(x, b, k, cor, { bow: i % 2 ? 0.6 : -0.5 }) : cruzVazia(x, b, k, cor); });
    // a estrada
    s += `<path d="M -900 900 C 0 880 900 905 1700 890 C 2200 882 2500 890 2820 896 L 2820 1010 C 2200 1000 1500 1016 800 1004 C 200 996 -400 1010 -900 1012 Z" fill="#E8D7B6"/>`;
    s += `<path d="M -900 900 C 0 880 900 905 1700 890 C 2200 882 2500 890 2820 896 M -900 1012 C -400 1010 200 996 800 1004 C 1500 1016 2200 1000 2820 1010" fill="none" stroke="#BFA680" stroke-width="5"/>`;
    s += `<path d="M -600 940 Q 0 928 600 944 M 900 952 Q 1500 940 2200 950 M -300 978 Q 400 968 1100 982" fill="none" stroke="#CDB48C" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    [[-200, 1080, 26], [640, 1110, 20], [1320, 1070, 24], [2050, 1120, 30]].forEach(([x, y, r]) => { s += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="#BFA680" ${stk(3.5, '#9C8462')}/>`; });
    return s;
  }

  // ================================================================ 13. "First, understand what a cross was."
  // Uma cruz de madeira vazia no alto do morro, de dia. A câmera começa no pé da cruz e sobe pela trave; em "cross" dá
  // um empurrão.
  function scCruz(t) {
    let s = `<rect x="-900" y="-900" width="3720" height="2000" fill="url(#jzSkyDay)"/>` + cloud(((500 + t * 14) % 3000) - 600, 60, 1.2, '#FFFFFF', '#E3E7EE') + cloud(((1900 + t * 10) % 3000) - 600, 250, 0.9, '#FFFFFF', '#E3E7EE');
    s += hills(860, 40, 0.004, 31, '#C9CCB9', 0, -900, 2820);
    s += `<path d="M -900 1100 C -200 960 500 905 960 900 C 1420 905 2120 960 2820 1100 L 2820 1900 L -900 1900 Z" fill="#D2BC94" stroke="#A8916C" stroke-width="5"/>`;
    [[640, 960, 26], [1330, 950, 22], [380, 1030, 34], [1620, 1010, 30]].forEach(([x, y, r]) => { s += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="#BFA680" ${stk(3.5, '#9C8462')}/>`; });
    s += `<ellipse cx="960" cy="912" rx="230" ry="20" fill="#000" opacity="0.15"/>` + G(960, 560, 0.92, cruzMadeira({ alta: true }));
    const p = E.inOut(prog(t, T.cruz, T.cross13 + 0.1)), soco = t < T.cross13 ? 0 : 0.07 * EZ.snap(prog(t, T.cross13, T.cross13 + 0.14));
    const [sx, sy] = tremor(t, T.cross13, 6, 0.3);
    return out(olhar(s, 960, lerp(800, 400, p), lerp(1.55, 1.12, p) + soco + 0.03 * prog(t, T.cross13, T.soldado), sx, sy), { vig: 1.2 });
  }

  // ================================================================ 14. "The Romans didn't use crucifixion to kill quickly."
  // Um soldado romano de guarda na beira da estrada; em "crucifixion" a câmera passa dele para as cruzes no morro (o
  // soldado fica fora de foco).
  function scSoldado(t) {
    const bg = campo(t), k = E.inOut(prog(t, T.crucif - 0.35, T.quickly + 0.3));
    const S = { x: 470, y: 1190, s: 1.32 };
    const L = soldado(S.x, S.y, S.s, 0, t, false, { face: { look: [lerp(0.85, 0.6, k), lerp(-0.15, -0.4, k)], lid: 0.25 } });
    const s = bg + OP(1 - k, L) + OP(k, desfoca(L));
    return out(olhar(s, lerp(640, 1480, k), lerp(640, 560, k), lerp(1.22, 1.32, k) + 0.03 * prog(t, T.soldado, T.publico)), { vig: 1.2 });
  }

  // ================================================================ 15. "It was a slow death, in public, meant to humiliate."
  // Gente passando pela estrada e virando a cabeça para as cruzes; em "in public" a câmera abre e mostra mais gente; em
  // "humiliate" um homem para e aponta, com meio sorriso.
  const PASSA = [{ c: POVO(0), x0: 260, v: 120, s: 0.78, y: 960, ph: 0 }, { c: MULHER_J(1), x0: 520, v: 110, s: 0.74, y: 940, ph: 1.3 }, { c: POVO(2), x0: 830, v: 125, s: 0.8, y: 985, ph: 2.1 }];
  function scPublico(t) {
    let s = campo(t);
    const dt = t - T.publico;
    // ao fundo, gente pequena indo e vindo na estrada
    for (let i = 0; i < 6; i++) { const dir = i % 2 ? -1 : 1, x = 1200 + ((i * 337 + dir * dt * 60) % 1400 + 1400) % 1400 - 700; s += figP(x, 905 + (i % 3) * 6, 0.36, POVO(i), t, { flip: dir < 0, olhar: 0.6, bob: -Math.abs(Math.sin(t * 7 + i)) * 4 }); }
    const para = E.inOut(prog(t, T.humil - 0.5, T.humil - 0.1));
    PASSA.forEach((p, i) => {
      const fica = i === 2 ? para : 0, x = p.x0 + p.v * (dt - (i === 2 ? Math.max(0, t - (T.humil - 0.3)) : 0));
      const olha = E.inOut(prog(t, T.publico + 0.4 + i * 0.35, T.publico + 1.0 + i * 0.35));
      const face = { look: [lerp(0.2, 0.75, olha), lerp(0, -0.6, olha)], blink: piscar(t, i * 0.9), brow: [[-0.2 * olha, 0.3 * olha], [-0.2 * olha, 0.3 * olha]], curve: i === 2 ? 0.35 * fica : -0.15, smirk: i === 2 ? 0.6 * fica : 0 };
      const anda = fica < 0.99 ? (t * 8.5 + p.ph) * (1 - fica) : null;
      const o = { x, y: p.y, s: p.s, c: p.c, t, walk: anda, face, tilt: i === 1 ? 4 * olha : 2 * olha };
      if (i === 2) o.armR = { to: kf2(t, [[T.humil - 0.4, [108, -128]], [T.humil - 0.1, [160, -250]], [T.humil + 0.25, [210, -390], EZ.over]]), hand: fica > 0.3 ? 'point' : 'mitt' };
      s += fig(o).tudo;
    });
    const k = E.inOut(prog(t, T.public - 0.3, T.public + 0.8)), z2 = E.inOut(prog(t, T.humil - 0.2, T.humil + 0.6));
    return out(olhar(s, lerp(lerp(700, 1060, k), 1120, z2), lerp(lerp(700, 640, k), 620, z2), zl(k, 1.2, 0.9) + 0.12 * z2), { vig: 1.2 });
  }

  // ================================================================ 16. "It was reserved for slaves, rebels, and bandits."
  // Contra o muro, no escuro, três homens acendem um por um, cada um na palavra: o escravo de pulsos amarrados, o
  // rebelde de punhal erguido, o bandido de porrete. A câmera anda de um para o outro e no fim abre nos três.
  const TRES = [{ x: 520, w: () => T.slaves }, { x: 960, w: () => T.rebels }, { x: 1400, w: () => T.bandits }];
  const punhal = (x, y) => `<path d="M ${f1(x - 9)} ${f1(y - 24)} L ${f1(x)} ${f1(y - 132)} L ${f1(x + 9)} ${f1(y - 24)} Z" fill="#C9CDD4" ${stk(4.5)}/><rect x="${f1(x - 26)}" y="${f1(y - 30)}" width="52" height="11" rx="5" fill="#8A6A3A" ${stk(4)}/>`;
  const porrete = (x, y) => `<path d="M ${f1(x + 6)} ${f1(y + 20)} L ${f1(x + 52)} ${f1(y - 236)}" stroke="${OL}" stroke-width="34" stroke-linecap="round"/><path d="M ${f1(x + 6)} ${f1(y + 20)} L ${f1(x + 52)} ${f1(y - 236)}" stroke="#7A5634" stroke-width="22" stroke-linecap="round"/><circle cx="${f1(x + 54)}" cy="${f1(y - 244)}" r="30" fill="#7A5634" ${stk(5)}/>`;
  function scTres(t) {
    let s = muro(-900, -700, 2820, 1150, { base: '#5A4A44', line: '#3A2E2A' }, 17, 104) + `<rect x="-900" y="1150" width="3720" height="700" fill="#3A2E2A"/>` + escuro(0.45, '#0A0708');
    const Y = 1120, K = 1.02;
    TRES.forEach((f, i) => {
      const tw = f.w(), luz = E.out(prog(t, tw - 0.06, tw + 0.2)), bate = t < tw ? 0 : Math.exp(-(t - tw) * 8);
      s += OP(luz, `<path d="M ${f.x - 150} -400 L ${f.x + 150} -400 L ${f.x + 330} ${Y + 40} L ${f.x - 330} ${Y + 40} Z" fill="url(#jzBeam)" opacity="0.9"/>` + brilho(f.x, 760, 420, 0.5) + `<ellipse cx="${f.x}" cy="${Y + 8}" rx="190" ry="26" fill="#FFE9B8" opacity="0.25"/>`);
      let L;
      if (i === 0) L = jesusPreso({ x: f.x, y: Y, s: K, c: ESCRAVO, t, maos: [[-16, -236], [16, -234]], ponta: [70, -60], tilt: 4, bob: Math.sin(t * 1.7) * 2,
        face: { look: [0.1, 0.7], lid: 0.45, blink: piscar(t, 0.4), curve: -0.45, mw: 22, brow: [[-0.6, 0.45], [-0.6, 0.45]] } }).tudo;
      if (i === 1) L = fig({ x: f.x, y: Y, s: K, c: REBELDE, t, bob: Math.sin(t * 2.3) * 2, tilt: -3,
        face: { look: [-0.1, -0.1], blink: piscar(t, 1.4), brow: [[0.75, 0], [0.75, 0]], curve: -0.4, mw: 24, open: 0.15 },
        armR: { to: kf2(t, [[tw - 0.2, [120, -150]], [tw + 0.12, [138, -462], EZ.over]]), hand: 'fist', prop: (x, y) => punhal(x, y) }, armL: { to: [-104, -150], hand: 'fist' } }).tudo;
      if (i === 2) L = fig({ x: f.x, y: Y, s: K, c: BANDIDO, t, bob: Math.sin(t * 2) * 2, tilt: 3,
        face: { look: [-0.6, 0], lid: 0.35, blink: piscar(t, 2.2), brow: [[0.45, 0.1], [-0.1, 0.4]], smirk: 0.7, curve: 0.1 },
        armR: { to: [120, -158], hand: 'fist', prop: (x, y) => porrete(x, y), propBack: true }, armL: { to: [-100, -150], hand: 'fist' } }).tudo;
      s += OP(1 - luz, OP(0.7, sil(L))) + OP(luz, G(f.x, Y, 1 + 0.03 * bate, G(-f.x, -Y, 1, L)));
    });
    const cx = kf(t, [[T.slaves - 0.1, 520], [T.rebels - 0.12, 960, E.inOut], [T.bandits - 0.12, 1400, E.inOut], [T.bandits + 0.4, 1400], [T.cidadao, 960, E.inOut]]);
    const z = kf(t, [[T.tres, 1.36], [T.bandits + 0.4, 1.28], [T.cidadao, 1.0, E.inOut]]);
    const [sx, sy] = [0, 0].map((_, j) => TRES.reduce((a, f) => a + tremor(t, f.w(), 7, 0.25)[j], 0));
    return out(olhar(s, cx, lerp(690, 700, prog(t, T.bandits, T.cidadao)), z, sx, sy), { vig: 1.5 });
  }

  // ================================================================ 17. "A Roman citizen was spared from it."
  // Um cidadão romano de toga passa reto pela estrada, com as cruzes no morro atrás; em "spared" ele ergue a mão (o
  // gesto de "não") e balança a cabeça, sem parar; o soldado de guarda só olha.
  function scCidadao(t) {
    let s = campo(t);
    const dt = t - T.cidadao, x = 380 + 230 * dt, nao = E.inOut(prog(t, T.spared - 0.3, T.spared + 0.1)) * (1 - E.inOut(prog(t, fim(17) + 0.05, fim(17) + 0.45)));
    s += soldado(1560, 960, 0.82, 1, t, true, { face: { look: [lerp(-0.2, -0.8, prog(t, T.cidadao, T.spared)), 0] } });
    const mao = kf2(t, [[T.spared - 0.3, [108, -128]], [T.spared - 0.05, [176, -236]], [T.spared + 0.2, [196, -344], EZ.over], [fim(17) + 0.05, [196, -344]], [fim(17) + 0.45, [108, -128]]]);
    s += fig({ x, y: 1010, s: 1.0, c: CIDADAO, t, walk: dt * 8.5, tilt: Math.sin((t - T.spared) * 11) * 5 * nao,
      face: { look: [lerp(-0.25, 0.7, nao), lerp(0.05, -0.25, nao)], lid: 0.3, blink: piscar(t, 0.6), brow: [[0.15, 0.2], [0.15, 0.2]], curve: -0.1, mw: 24 },
      armR: { to: mao, hand: nao > 0.3 ? 'open' : 'mitt' } }).tudo;
    const p = prog(t, T.cidadao, T.cicero);
    return out(olhar(s, x + 120, lerp(680, 660, p), lerp(1.18, 1.26, E.inOut(p))), { vig: 1.2 });
  }

  // ================================================================ 18. "Cicero, the Roman orator, called the cross..."
  // O fórum: Cícero na tribuna, falando para a multidão (em silhueta, embaixo); a câmera sobe da multidão até ele e, em
  // "called", ele aponta com força.
  function forum(t) {
    let s = `<rect x="-900" y="-900" width="3720" height="2000" fill="url(#jzSkyDay)"/>` + cloud(((300 + t * 8) % 3000) - 600, 60, 1.0, '#FFFFFF', '#E3E7EE');
    // o templo ao fundo: escadaria, colunas e o frontão
    const pe = '#E6DAC2', li = '#BBA88A';
    s += `<rect x="520" y="640" width="880" height="80" fill="${pe}" stroke="${li}" stroke-width="4"/><path d="M 480 320 L 960 150 L 1440 320 Z" fill="${pe}" stroke="${li}" stroke-width="5"/><rect x="500" y="318" width="920" height="40" fill="${pe}" stroke="${li}" stroke-width="4"/>`;
    for (let i = 0; i < 7; i++) { const x = 560 + i * 133; s += `<rect x="${x}" y="358" width="54" height="282" fill="${pe}" stroke="${li}" stroke-width="4"/><path d="M ${x + 14} 368 L ${x + 14} 632 M ${x + 38} 368 L ${x + 38} 632" stroke="${li}" stroke-width="3" opacity="0.6"/>`; }
    s += `<rect x="-900" y="720" width="3720" height="1300" fill="#D8C6A6"/>`;
    // duas colunas grandes na frente, uma de cada lado
    [140, 1780].forEach((x) => { s += `<rect x="${x - 95}" y="-900" width="190" height="2200" fill="#E9DDC4" ${stk(7)}/><rect x="${x + 40}" y="-900" width="55" height="2200" fill="#000" opacity="0.12"/>` + [-50, 0, 50].map((d) => `<line x1="${x + d}" y1="-890" x2="${x + d}" y2="1290" stroke="#CDBE9E" stroke-width="6"/>`).join(''); });
    return s;
  }
  const TRIB = 840; // topo da tribuna
  function tribuna() {
    return `<path d="M 600 ${TRIB} L 1320 ${TRIB} L 1320 1500 L 600 1500 Z" fill="#D6C29E" ${stk(7)}/><rect x="570" y="${TRIB - 26}" width="780" height="40" rx="6" fill="#E8D8B6" ${stk(6)}/>` +
      `<path d="M 640 ${TRIB + 70} L 1280 ${TRIB + 70} M 640 ${TRIB + 210} L 1280 ${TRIB + 210}" stroke="#B49C76" stroke-width="6"/><rect x="600" y="${TRIB + 14}" width="720" height="26" fill="#000" opacity="0.12"/>`;
  }
  function scCicero(t) {
    let s = forum(t);
    const fala = Math.round(Math.max(0, Math.sin(t * 10.5)) * 0.55 * 4) / 4 * (t > T.cicero + 0.3 ? 1 : 0), aponta = EZ.snap(prog(t, T.called - 0.05, T.called + 0.15));
    const ges = Math.sin(t * 3.1) * 22;
    const maoR = kf2(t, [[T.cicero, [150, -250]], [T.cicero + 0.55, [212, -372], EZ.over], [T.called - 0.1, [216 + ges * 0.3, -372 + ges]], [T.called + 0.15, [246, -300], EZ.snap]]);
    const C = { x: 960, y: 1080, s: 1.12 };
    s += fig({ ...C, c: CICERO, t, noShadow: true, lean: -2 * aponta, tilt: -3 + 4 * aponta + Math.sin(t * 2.2) * 1.5,
      face: { look: [0.35, 0.15], blink: piscar(t, 0.9), open: fala, brow: [[0.25 + 0.4 * aponta, 0.35], [0.25 + 0.4 * aponta, 0.35]], curve: -0.15, mw: 25 },
      armR: { to: maoR, hand: aponta > 0.5 ? 'point' : 'open' }, armL: { to: [-128, (TRIB - C.y) / C.s - 6], hand: 'mitt' } }).tudo;
    s += tribuna();
    // a multidão embaixo, em silhueta
    const R = rng(7);
    for (let i = 0; i < 11; i++) { const x = -220 + i * 230 + R() * 60, k = 1.15 + R() * 0.25; s += figP(x, 1290 + R() * 60, k, POVO(i), t, { sil: '#2A2026', bracos: R() < 0.3 ? 0.35 + 0.15 * Math.sin(t * 3 + i) : 0, bob: Math.sin(t * 2 + i) * 4 }); }
    const p = E.inOut(prog(t, T.cicero, T.orator + 0.3)), soco = 0.05 * aponta;
    return out(olhar(s, 960, lerp(760, 600, p), zl(p, 0.86, 1.18) + soco + 0.03 * prog(t, T.orator, T.cartao)), { vig: 1.25 });
  }

  // ================================================================ 18. o cartão: "The cruelest and most hideous punishment"
  // Não é Bíblia: sem referência no alto; a assinatura CICERO no cartão. A 1ª palavra bate com "the" e a última com
  // "punishment" (o passo acompanha a voz).
  const C0 = pw(18, 'the#3') - 0.35 + 0.04, PASSO = (pw(18, 'punishment') - pw(18, 'the#3')) / 5;
  const scCartao = (t) => cartaoVersiculo(t, C0, 'The cruelest and most | hideous punishment', 'CICERO', { passo: PASSO });

  // ================================================================ 19. "So when Jesus went to the cross, he didn't receive an ordinary death."
  // O Gólgota de longe, de dia (João 19:17-18), com algumas pessoas olhando ao pé do monte; a câmera chega devagar.
  function scGolgota(t) {
    const g = golgota(t, { d: 0.15 });
    let gente = '';
    [[560, 980, 0.4, 0], [640, 1000, 0.42, 1], [1300, 990, 0.4, 2], [1390, 1006, 0.42, 3]].forEach(([x, y, k, i]) => { gente += figP(x, y, k, i % 2 ? MULHER_J(i) : POVO(i), t, { olhar: x < 960 ? 0.6 : -0.6, flip: x > 960 }); });
    const p = E.inOut(prog(t, T.golgota, T.vergonha));
    return out(PL_DEFS + olhar(g.tudo + gente, 960, lerp(600, 470, p), zl(p, 0.64, 0.86)), { vig: 1.3 });
  }

  // ================================================================ 20. "He received the most shameful one Rome knew."
  // De baixo: a multidão em silhueta na frente, olhando e apontando para as cruzes; à direita, um soldado com o
  // estandarte vermelho de Roma (sem letras). Em "shameful" a câmera empurra; em "Rome" o estandarte entra em foco.
  function vexilo(x, y, h, t) {
    const top = y - h, sw = Math.sin(t * 2.1) * 7, w = 150, ch = 200;
    let s = `<line x1="${x}" y1="${y}" x2="${x}" y2="${top}" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x}" y2="${top}" stroke="#7A5A3A" stroke-width="8" stroke-linecap="round"/>`;
    s += `<rect x="${x - w / 2 - 14}" y="${top + 26}" width="${w + 28}" height="14" rx="7" fill="url(#jzGold)" ${stk(4.5)}/>`;
    s += `<path d="M ${x - w / 2} ${top + 40} L ${x + w / 2} ${top + 40} L ${f1(x + w / 2 + sw)} ${top + 40 + ch} L ${f1(x - w / 2 + sw)} ${top + 40 + ch} Z" fill="#9A2A36" ${stk(5)}/>`;
    s += `<path d="M ${f1(x - w / 2 + 16 + sw * 0.5)} ${top + 80} L ${f1(x + w / 2 - 16 + sw * 0.5)} ${top + 80} M ${f1(x - w / 2 + 16 + sw * 0.8)} ${top + 200} L ${f1(x + w / 2 - 16 + sw * 0.8)} ${top + 200}" stroke="#E4B750" stroke-width="7" stroke-linecap="round"/>`;
    for (let i = 0; i < 6; i++) s += `<circle cx="${f1(x - w / 2 + 12 + i * 25 + sw)}" cy="${top + 46 + ch}" r="7" fill="#E4B750" ${stk(3)}/>`;
    s += `<circle cx="${x}" cy="${top - 6}" r="16" fill="url(#jzGold)" ${stk(4.5)}/>`;
    return s;
  }
  function scVergonha(t) {
    const g = golgota(t, { d: 0.22 });
    let s = g.tudo;
    // o soldado com o estandarte
    const S = { x: 1600, y: 1130, s: 0.98 };
    s += fig({ ...S, c: SOLDADO(1), t, flip: true, face: { look: [0.2, -0.5], blink: piscar(t, 1.2), brow: [[0.4, 0], [0.4, 0]], curve: -0.2, lid: 0.2 }, armR: { to: [110, -236], hand: 'fist', front: true }, armL: { to: [-104, -140], hand: 'fist' } }).tudo;
    s = s.replace('', '') + vexilo(S.x - 110 * S.s, S.y - 40, 900, t) + fig({ ...S, c: SOLDADO(1), t, flip: true, noShadow: true, armR: { to: [110, -236], hand: 'fist' } }).bracoR;
    // a multidão na frente, em silhueta, olhando para cima; alguns apontam
    const R = rng(23);
    for (let i = 0; i < 9; i++) { const x = -160 + i * 250 + R() * 70, k = 1.25 + R() * 0.3; s += figP(x, 1330 + R() * 50, k, POVO(i), t, { sil: '#1E161A', bracos: i % 3 === 1 ? 0.55 + 0.1 * Math.sin(t * 4 + i) : 0, bob: Math.sin(t * 2.4 + i) * 4 }); }
    const p = E.inOut(prog(t, T.vergonha, T.shameful + 0.3)), q = E.inOut(prog(t, T.rome - 0.1, K1));
    return out(PL_DEFS + olhar(s, lerp(960, 1080, q), lerp(560, 520, p), zl(p, 0.92, 1.08) + 0.06 * q), { vig: 1.4 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: K0, b: T.soldado, f: scCruz, ref: null, cut: true },
    { a: T.soldado, b: T.publico, f: scSoldado, ref: null, cut: true },
    { a: T.publico, b: T.tres, f: scPublico, ref: null, cut: true },
    { a: T.tres, b: T.cidadao, f: scTres, ref: null, cut: true },
    { a: T.cidadao, b: T.cicero, f: scCidadao, ref: null, cut: true },
    { a: T.cicero, b: T.cartao, f: scCicero, ref: null, cut: true },
    { a: T.cartao, b: T.golgota, f: scCartao, ref: null, cut: true },
    { a: T.golgota, b: T.vergonha, f: scGolgota, ref: [[seg(19), 'John 19:17-18']], cut: true },
    { a: T.vergonha, b: K1, f: scVergonha, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const palavras = 'The cruelest and most hideous punishment'.split(' ').length;
  const som = [
    [K0, 'brisa', 0.3, T.soldado - K0], [T.cross13 - 0.04, 'baque', 0.4],
    [T.soldado, 'vento_a', 0.24, T.publico - T.soldado], [T.crucif - 0.35, 'whoosh2', 0.22],
    [T.publico, 'passos_terra', 0.3, T.tres - T.publico], [T.publico, 'multidao', 0.16, T.tres - T.publico], [T.humil - 0.15, 'pano', 0.28],
    [T.slaves - 0.06, 'slam', 0.42], [T.rebels - 0.06, 'slam', 0.45], [T.bandits - 0.06, 'slam', 0.5],
    [T.cidadao, 'passos_b', 0.3, T.cicero - T.cidadao], [T.spared - 0.05, 'pano', 0.32],
    [T.cicero, 'multidao', 0.22, T.cartao - T.cicero], [T.called - 0.05, 'whoosh2', 0.22],
    [C0 + 0.35, 'tambor', 0.45], ...Array.from({ length: palavras - 1 }, (_, k) => [C0 + 0.35 + (k + 1) * PASSO, 'baque', 0.18]),
    [T.golgota, 'vento_a', 0.3, T.vergonha - T.golgota],
    [T.vergonha, 'multidao', 0.2, K1 - T.vergonha], [T.shameful - 0.04, 'sino_grave', 0.45], [T.rome - 0.05, 'trompa_a', 0.22],
  ];
  return { cenas, som };
})();
