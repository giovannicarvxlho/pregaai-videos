// Bloco 5: a primeira frase (frases 49 a 59; Marcos 15:25; Lucas 23:33-34; João 19:19-24; Salmo 22:18).
// Planos: o céu da manhã e a câmera desce do sol até as três cruzes já de pé; o monte visto da cidade, a câmera chega
// nele; a câmera passa de um criminoso ao outro; de baixo, a cabeça em silhueta e a placa que assenta no alto (as
// batidas sem martelo à vista); o cartão com o título da placa; a placa de perto, as três escritas acendendo uma por
// uma; gente embaixo olhando para cima e lendo; os chefes dos sacerdotes protestam na praça do Pretório e Pilatos, de
// braços cruzados, "What I have written, I have written" (do bloco 12 de pilatos-lavou-as-maos-en); o cartão da 1ª
// frase; a câmera chega devagar na cruz e Jesus, em silhueta, ergue a cabeça e fala; a câmera desce até os soldados
// sentados no chão, rindo, sem perceber; eles dividem as roupas e lançam as pedrinhas da sorte no pano; o rolo de João
// e a linha marcada; o rolo velho do Salmo 22 se abrindo; o cartão de João 19:24; o rolo se fecha com a fita marcando.
const BLOCO_5 = (() => {
  const K0 = LIMITES[4], K1 = LIMITES[5];
  // ---------------------------------------------------------------- tempos
  const T_JESUS49 = pw(49, 'jesus'), T_GOL = pw(49, 'gólgota') - 0.12;
  const T_NAIL = pw(51, 'pregaram'), T_TITULO = pw(51, 'jesus') - 0.32, PASSO_T = (wt(51, 'judeus') - wt(51, 'jesus')) / 5;
  const T_LUZ = [pw(52, 'aramaico'), pw(52, 'latim'), pw(52, 'grego')], T_MANY = pw(52, 'muita') - 0.12;
  const T_CHIEF = pw(53, 'chefes') - 0.1, T_PROT = pw(53, 'protestaram'), T_AND = pw(53, 'e') - 0.12;
  const T_CRUZA = pw(53, 'respondeu') - 0.1, T_FALA = pw(53, 'que') - 0.2, T_ESC2 = pw(53, 'escrevi#2');
  const T_CARD1 = at(54), T_IS = pw(54, 'é') - 0.1, T_FATHER = pw(55, 'pai'), T_FOR = pw(55, 'pois') - 0.12, T_DESCE = pw(55, 'sabem') - 0.15;
  const T_DIV = pw(56, 'dividiram'), T_CAST = pw(56, 'tirando') - 0.12, T_LOTS = pw(56, 'sortes');
  const T_FULF = pw(57, 'cumpriu'), T_PSALM = pw(57, 'salmo') - 0.12, T_CENT = pw(57, 'séculos');
  const T_V0 = wt(58, 'dividiram') - 0.35, PASSO_V = (wt(58, 'vestes') - wt(58, 'dividiram')) / 12;
  const T_REM = pw(59, 'guarda'), T_COMING = pw(59, 'voltar');

  // ---------------------------------------------------------------- peças
  const SOL = [1760, 150]; // o sol das nove da manhã
  const gol = (t, o = {}) => golgota(t, { sol: SOL, ...o });
  const riso = (t, i, k = 1) => k * (0.3 + 0.3 * Math.abs(Math.sin(t * 9 + i * 1.7)));
  // a placa no alto da cruz do meio, desenhada à parte (para assentar e acender): dy no espaço da cruz
  const placaNaCruz = (t, dy = 0, luz = [0, 0, 0]) => G(GOL.J.x, GOL.J.y, GOL.J.s, G(0, -566 + dy, 0.2, placaTres(t, [1, 1, 1], luz)));
  const PLACA_Y = GOL.J.y - 566 * GOL.J.s; // centro da placa no cenário (y ~136)

  // ---------------------------------------------------------------- 49. a manhã: do sol até as três cruzes
  function scManha(t) {
    const g = gol(t);
    const p = E.inOut(prog(t, K0, T_JESUS49 + 0.3)), q = prog(t, T_JESUS49 + 0.3, T_GOL);
    const cx = lerp(1720, 960, p), cy = lerp(-60, 470, p), z = lerp(1.5, 0.95, p) + 0.04 * q;
    return out(PL_DEFS + olhar(g.tudo, cx, cy, z), { vig: 1.05 });
  }
  // "at Golgotha, the Place of the Skull": o monte visto de longe, por cima da cidade; a câmera chega nele
  function scLugar(t) {
    const p = E.inOut(prog(t, T_GOL, at(50)));
    return out(PL_DEFS + olhar(fora(t, 0, 0), lerp(1060, GX, p), lerp(500, 420, p), lerp(1.12, 2.1, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 50. um criminoso de cada lado
  function scLados(t) {
    const g = gol(t, { ladrao: [{ face: { look: [0.2, 0.25], blink: piscar(t, 0.4), curve: -0.4, brow: [[-0.4, 0.3], [-0.4, 0.3]] } }, { face: { look: [-0.3, 0.2], blink: piscar(t, 1.9), curve: -0.35, brow: [[-0.5, 0.35], [-0.5, 0.35]] } }] });
    const p = E.inOut(prog(t, pw(50, 'um') - 0.05, pw(50, 'lado') + 0.15));
    const z = 1.72 + 0.06 * prog(t, at(50), at(51));
    return out(PL_DEFS + olhar(g.tudo, lerp(390, 1530, p), lerp(410, 400, p), z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 51. "Above his head, they nailed a sign"
  // De baixo: a câmera sobe da cabeça em silhueta até a placa, que desce e assenta com duas batidas (sem martelo à
  // vista: o tremor e o som). A placa do crucificado é desenhada à parte, para poder assentar.
  function scPlacaSobe(t) {
    const g = gol(t, { jesus: { placa: false } });
    const desce = t < T_NAIL ? lerp(-90, -24, E.inOut(prog(t, at(51), T_NAIL))) : t < T_NAIL + 0.36 ? -24 * (1 - EZ.snap(prog(t, T_NAIL, T_NAIL + 0.08))) : 0;
    const bate = (t > T_NAIL + 0.36 ? -6 * Math.exp(-(t - T_NAIL - 0.36) * 22) : 0);
    let s = g.tudo + placaNaCruz(t, desce + bate);
    const p = E.inOut(prog(t, at(51), T_NAIL + 0.1));
    const [sx, sy] = tremor(t, T_NAIL, 9, 0.3), [sx2, sy2] = tremor(t, T_NAIL + 0.36, 6, 0.25);
    const z = lerp(2.2, 3.0, p) + 0.06 * EZ.snap(prog(t, T_NAIL, T_NAIL + 0.12)) * (1 - prog(t, T_NAIL + 0.12, T_TITULO)) + 0.1 * prog(t, T_NAIL + 0.4, T_TITULO);
    return out(PL_DEFS + olhar(s, 960, lerp(300, PLACA_Y + 40, p), z, sx + sx2, sy + sy2), { vig: 1.2 });
  }
  // o título da placa, em cartão (João 19:19 na BSB)
  const scTitulo = (t) => cartaoVersiculo(t, T_TITULO, 'JESUS NAZARENO, | O REI DOS JUDEUS.', 'JOÃO 19:19 · NVI', { passo: PASSO_T, tam: 92 });

  // ---------------------------------------------------------------- 52. as três escritas acendem
  function scLinhas(t) {
    const luz = T_LUZ.map((tl) => E.out(prog(t, tl - 0.05, tl + 0.3)));
    const g = gol(t, { jesus: { placa: false } });
    const s = g.tudo + placaNaCruz(t, 0, luz) + brilho(960, PLACA_Y, 160, 0.35 * luz.reduce((a, b) => a + b, 0) / 3, 'jzGlowW');
    const [sx, sy] = T_LUZ.reduce((a, tl) => { const v = tremor(t, tl, 5, 0.25); return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]);
    // a câmera vai de linha em linha (PL_LY: -100, 0, 100 no espaço da placa, que tem escala 0,2 · 0,82)
    const k = 0.2 * GOL.J.s, foco = kf(t, [[at(52), -60 * k], [T_LUZ[0] - 0.1, PL_LY[0] * k], [T_LUZ[1] - 0.1, PL_LY[1] * k], [T_LUZ[2] - 0.1, PL_LY[2] * k], [T_MANY, 0]]);
    const z = lerp(4.4, 4.9, E.inOut(prog(t, at(52), T_MANY)));
    return out(PL_DEFS + olhar(s, lerp(940, 980, prog(t, at(52), T_MANY)), PLACA_Y + foco, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 52. "Many people read it."
  const LEITORES = [[600, 1090, 0.86, POVO(0), [0.45, -0.9], false], [790, 1110, 0.9, MULHER_J(1), [0.25, -0.95], false], [1130, 1100, 0.88, POVO(2), [-0.25, -0.95], true], [1330, 1085, 0.84, POVO(1), [-0.45, -0.9], true]];
  function scLeem(t) {
    const g = gol(t);
    let s = g.tudo;
    const aponta = E.inOut(prog(t, pw(52, 'leu') - 0.25, pw(52, 'leu') + 0.2));
    LEITORES.forEach(([x, y, k, c, lk, fl], i) => {
      const fala = i === 1 ? falaEntre(t, pw(52, 'gente'), fim(52)) * 0.4 : 0;
      const armR = i === 1 ? { to: kf2(t, [[pw(52, 'muita'), [108, -128]], [pw(52, 'leu') - 0.1, [150, -300]], [pw(52, 'leu') + 0.25, [176, -440], EZ.over]]), hand: 'point' } : undefined;
      s += fig({ x, y, s: k, c, t, flip: fl, tilt: -6 * (fl ? -1 : 1) + Math.sin(t * 1.3 + i) * 1.5, bob: Math.sin(t * 1.8 + i) * 2,
        face: { look: lk, blink: piscar(t, i * 0.9), open: fala, curve: -0.1, mw: 22, brow: [[-0.2, 0.3], [-0.2, 0.3]] }, ...(armR ? { armR } : {}) }).tudo;
    });
    const p = E.inOut(prog(t, T_MANY, at(53)));
    return out(PL_DEFS + olhar(s, lerp(880, 1010, p), 560, lerp(1.0, 1.07, p) + 0 * aponta), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 53. os chefes dos sacerdotes protestam (João 19:21)
  // Do bloco 12 de pilatos-lavou-as-maos-en: Pilatos na porta, no estrado; os líderes na praça, o da frente fala e
  // aponta para ele, os outros reclamam de punho fechado. A placa já está na cruz, então ninguém segura placa aqui.
  const SAC = [[330, 1070, 0.88, 2], [650, 1080, 0.92, 0], [480, 1110, 0.92, 1], [170, 1125, 0.95, 3]]; // x, y, escala, índice
  function praca(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const dura = E.inOut(prog(t, T_PROT + 0.4, T_AND));
    s += fig({ x: 960, y: 620, s: 0.62, c: PILATOS, t, face: { look: [-0.55, 0.65], lid: 0.3, blink: piscar(t, 0.3), curve: -0.3, mw: 24, brow: [[lerp(0, 0.45, dura), 0.1], [lerp(0, 0.45, dura), 0.1]] } }).tudo;
    const ord = [...SAC].sort((a, b) => a[1] - b[1]);
    ord.forEach(([x, y, k, i]) => {
      const fala = i === 0, voz = fala ? falaEntre(t, T_CHIEF + 0.1, T_AND + 0.3) : i === 1 ? falaEntre(t, T_PROT, T_AND) * 0.6 : 0;
      const aponta = fala ? E.inOut(prog(t, T_PROT - 0.25, T_PROT + 0.2)) : 0, enfase = fala ? Math.sin(PI * prog(t, T_PROT + 0.3, T_PROT + 0.8)) : 0;
      const mao = fala ? [lerp(108, 176, aponta) + 12 * enfase, lerp(-128, -436, aponta) - 20 * enfase] : i === 1 ? kf2(t, [[T_PROT - 0.3, [108, -128]], [T_PROT + 0.2, [150, -330], EZ.over]]) : [108, -128];
      const outra = i === 1 ? [-108, -128] : i === 0 ? [-108 + 30 * enfase, -128 - 70 * enfase] : [-60, -190];
      const bravo = 0.45 + 0.2 * prog(t, T_PROT, T_PROT + 0.5);
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, bob: fala ? -voz * 3 : Math.sin(t * 2 + i) * 2,
        face: { look: [0.55, -0.7], blink: piscar(t, i * 0.8), open: voz * 0.8, curve: -0.5, mw: 24, brow: [[bravo, 0.25], [bravo, 0.25]] },
        armR: { to: mao, hand: fala ? 'point' : 'fist' }, armL: { to: outra, hand: 'fist', front: i > 1 } }).tudo;
    });
    return s;
  }
  function scProt(t) {
    // geral e, quando ele diz "protested", o empurrão até quem fala
    const k = EZ.snap(prog(t, T_PROT - 0.05, T_PROT + 0.3));
    const z = lerp(1.0, 1.05, prog(t, at(53), T_PROT)) + 0.65 * k + 0.06 * prog(t, T_PROT + 0.3, T_AND);
    return out(olhar(praca(t), lerp(lerp(880, 840, prog(t, at(53), T_PROT)), 700, k), lerp(700, 660, k), z), { vig: 1.15 });
  }
  // Pilatos firme: cruza os braços em "answered" (as mãos na frente do peito) e fala; de perto, o empurrão no 2º "written"
  function scFirme(t, perto) {
    let s = `<g filter="url(#jzBlur7)">${olhar(pretorioFora(t, { hora: 'dia' }), 1180, 420, 1.5)}</g><rect width="${W}" height="${H}" fill="#120C0A" opacity="0.2"/>`;
    const P = { x: 960, y: 1340, s: 1.8 };
    const cruza = E.inOut(prog(t, T_CRUZA - 0.05, T_CRUZA + 0.45));
    const mL = kf2(t, [[T_CRUZA - 0.05, [-112, -132]], [T_CRUZA + 0.2, [-40, -168]], [T_CRUZA + 0.45, [52, -200], EZ.over]]);
    const mR = kf2(t, [[T_CRUZA + 0.02, [112, -132]], [T_CRUZA + 0.27, [40, -172]], [T_CRUZA + 0.52, [-50, -212], EZ.over]]);
    const voz = falaEntre(t, pw(53, 'que'), fim(53)), olha = E.inOut(prog(t, T_FALA - 0.1, T_FALA + 0.35));
    const bate = t > T_ESC2 ? Math.exp(-(t - T_ESC2) * 7) : 0;
    const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 1.8) * 2 + 6 * bate, tilt: lerp(5, -1, olha) - 3 * bate,
      face: { look: [lerp(-0.2, 0.05, olha), lerp(0.75, 0.05, olha)], lid: lerp(0.4, 0.05, olha), blink: olha > 0.5 ? 0 : piscar(t, 0.4), open: voz * 0.85, curve: lerp(-0.2, -0.45, cruza), mw: 25,
        brow: [[lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)], [lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)]] },
      armL: { to: mL, hand: 'fist' }, armR: { to: mR, hand: 'fist', front: true } });
    s += brilho(1400, 240, 760, 0.3, 'jzGlowW') + L.tudo;
    let z, cy;
    if (!perto) { z = 1.0 + 0.06 * EZ.snap(prog(t, T_AND, T_AND + 0.35)) + 0.06 * EZ.snap(prog(t, T_CRUZA + 0.25, T_CRUZA + 0.55)); cy = 760; }
    else { z = 1.22 + 0.05 * prog(t, T_FALA, T_ESC2) + 0.16 * EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16)); cy = lerp(700, 660, EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16))); }
    const [sx, sy] = tremor(t, T_ESC2 + 0.02, 10, 0.35);
    return out(olhar(s, 960, cy, z, sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 54 e 55. "Father, forgive them"
  const scCartao1 = (t) => capitulo(t, T_CARD1, 1, 'Pai, perdoa-lhes', { aspas: true });
  // a cabeça da silhueta: baixa; ergue antes de "Father" e fala; continua falando na frase toda
  const cabecaJ = (t) => kf(t, [[T_FATHER - 0.6, 0.5], [T_FATHER - 0.1, 0]]);
  function scPerdoa(t) {
    const g = gol(t, { jesus: { cabeca: cabecaJ(t), boca: bocaDe(t, 55) } });
    const luz = 0.25 * E.inOut(prog(t, T_FATHER, T_FOR));
    const s = g.ceu + brilho(960, 280, 520, luz, 'jzGlowW') + g.chao + g.cruzes;
    const p = E.inOut(prog(t, T_IS, T_FOR + 0.2));
    return out(PL_DEFS + olhar(s, 960, lerp(400, 300, p), lerp(1.25, 2.05, p)), { vig: 1.2 });
  }
  // "for they do not know what they are doing": a câmera desce da cruz até os soldados sentados no chão, rindo
  // ---- os soldados no chão, ao pé da cruz, com as roupas dele num pano (João 19:23-24)
  const PANO = [960, 1066];
  const SOLD = [ // x, y (chão), escala, índice, flip, x do pedaço de roupa que ele pega
    [820, 1004, 0.78, 0, false, 870], [1110, 1002, 0.78, 3, true, 1050], [560, 1082, 0.9, 1, false, 760], [1370, 1080, 0.9, 2, true, 1170],
  ];
  const PECA_COR = ['#EFE6D6', '#E4D8C2', '#EFE6D6', '#D9CBB2'];
  function roupa(x, y, k, rot, cor) {
    return G(x, y, k, `<path d="M -62 -10 Q -30 -26 4 -18 Q 40 -28 64 -8 Q 70 10 50 18 Q 0 30 -50 18 Q -72 8 -62 -10 Z" fill="${cor}" ${stk(5)}/><path d="M -40 -4 Q 0 6 40 -6 M -20 10 Q 10 14 36 8" fill="none" stroke="${shade(cor, 0.8)}" stroke-width="4" stroke-linecap="round"/>`, rot);
  }
  // a túnica dobrada (sem costura, João 19:23), no meio do pano
  const tunica = (x, y, k) => G(x, y, k, `<rect x="-70" y="-34" width="140" height="56" rx="14" fill="#F4EEE0" ${stk(5)}/><path d="M -60 -12 L 60 -12 M -54 6 L 56 6" stroke="#D9CBB2" stroke-width="4" stroke-linecap="round"/><path d="M -70 -6 Q -82 4 -70 16" fill="none" ${stk(4)}/>`);
  // as pedrinhas da sorte: saem da mão do soldado da direita, sobem, caem no pano e param
  const PEDRAS = [[-46, 8, '#D9CDB8'], [18, 14, '#C9B89C'], [58, -4, '#E6DCCB']];
  function pedrinhas(t, mao) {
    if (t < T_CAST + 0.28) return '';
    let s = '';
    PEDRAS.forEach(([dx, dy, cor], i) => {
      const t0 = T_CAST + 0.28 + i * 0.05, t1 = T_LOTS + 0.02 + i * 0.07, p = prog(t, t0, t1), q = E.out(p);
      const x = lerp(mao[0], PANO[0] + dx, q), y = lerp(mao[1], PANO[1] + dy, p) - 120 * Math.sin(PI * p);
      const pula = t > t1 ? 10 * Math.abs(Math.sin((t - t1) * 14)) * Math.exp(-(t - t1) * 8) : 0;
      s += `<ellipse cx="${f1(x)}" cy="${f1(y - pula)}" rx="18" ry="14" fill="${cor}" ${stk(4.5)} transform="rotate(${f1(p * 300 + i * 40)} ${f1(x)} ${f1(y - pula)})"/><circle cx="${f1(x - 4)}" cy="${f1(y - pula - 3)}" r="3.6" fill="#3A2A1E"/>`;
    });
    return s;
  }
  function chaoSoldados(t) {
    const g = gol(t, { jesus: { cabeca: t < T_FOR + 1 ? cabecaJ(t) : 0.2, boca: bocaDe(t, 55) } });
    let s = g.ceu + g.chao + g.cruzes;
    s += `<ellipse cx="${PANO[0]}" cy="${PANO[1] + 8}" rx="250" ry="46" fill="#000" opacity="0.18"/><path d="M ${PANO[0] - 240} ${PANO[1]} Q ${PANO[0] - 120} ${PANO[1] - 52} ${PANO[0]} ${PANO[1] - 46} Q ${PANO[0] + 130} ${PANO[1] - 52} ${PANO[0] + 236} ${PANO[1] + 2} Q ${PANO[0] + 120} ${PANO[1] + 46} ${PANO[0]} ${PANO[1] + 44} Q ${PANO[0] - 130} ${PANO[1] + 46} ${PANO[0] - 240} ${PANO[1]} Z" fill="#8A7458" ${stk(5)}/>`;
    // os pedaços de roupa: começam juntos no meio e cada um vai para um soldado
    const pecas = SOLD.map(([x, y, k, i, fl, px], j) => {
      const p = E.inOut(prog(t, T_DIV + j * 0.12, T_DIV + j * 0.12 + 0.55));
      return [lerp(PANO[0] + (j - 1.5) * 34, px, p), lerp(PANO[1] - 6 + (j % 2) * 10, PANO[1] - 4 + (j < 2 ? -18 : 14), p), p];
    });
    const olhaPano = E.inOut(prog(t, T_CAST, T_CAST + 0.3));
    const atras = [], frente = [];
    SOLD.forEach(([x, y, k, i, fl], j) => {
      const [px, py, p] = pecas[j];
      // a mão vai até o meio do pano antes de "divided" e volta com o pedaço (no espaço do boneco, que senta: o chão
      // fica em y -140)
      const loc = (wx, wy) => [(fl ? -1 : 1) * (wx - x) / k, (wy - (y + 140 * k)) / k];
      const descanso = [108, -150], alcance = loc(PANO[0] + (j - 1.5) * 34, PANO[1] - 10);
      let mao = kf2(t, [[T_DIV - 0.5 + j * 0.1, descanso], [T_DIV + j * 0.1, alcance]]);
      if (t > T_DIV + j * 0.1) mao = loc(px, py - 6);
      const joga = j === 3;
      if (joga) mao = kf2(t, [[T_DIV + 0.3 + j * 0.1, loc(px, py - 6)], [T_DIV + 0.9, descanso], [T_CAST - 0.05, [150, -330]], [T_CAST + 0.28, [196, -230], EZ.snap], [T_CAST + 0.7, [150, -170]]]);
      const rindo = t < T_DIV - 0.2 ? riso(t, j, 0.9) : t > T_LOTS + 0.15 ? riso(t, j, 0.6) * (j === 1 ? 1 : 0.4) : 0;
      const lk = olhaPano > 0.01 || (t > T_DIV - 0.6 && t < T_DIV + 1) ? [(PANO[0] - x) / 320 * (fl ? -1 : 1), 0.8] : [(fl ? 0.6 : -0.6) * (j % 2 ? 1 : -1), 0.3];
      const L = sentado({ x, y, s: k, c: SOLDADO(i), t, flip: fl, tilt: (PANO[0] - x) * 0.012 * (fl ? -1 : 1) + Math.sin(t * 2 + j) * 1.5,
        face: { look: lk, eyes: rindo > 0.05 ? 'feliz' : undefined, open: rindo, curve: rindo > 0.05 ? 0.45 : 0, mw: 24, blink: piscar(t, j * 0.7 + 0.2) },
        armR: { to: mao, hand: 'mitt' }, armL: { to: [-100, -150], hand: 'mitt' } });
      (j < 2 ? atras : frente).push(L.tudo);
    });
    s += atras.join('');
    s += tunica(PANO[0], PANO[1] - 6, 0.85);
    pecas.forEach(([px, py], j) => { s += roupa(px, py, 0.8, (j - 1.5) * 12, PECA_COR[j]); });
    s += frente.join('');
    // a mão do soldado da direita (espaço do cenário), de onde saem as pedrinhas
    const [x3, y3, k3] = SOLD[3], m3 = [x3 - 196 * k3, y3 + 140 * k3 - 230 * k3];
    s += pedrinhas(t, m3);
    return s;
  }
  function scNaoSabem(t) {
    // segura em Jesus em "for they do not know" e desce depressa em "what they are doing"
    const p = E.inOut(prog(t, T_DESCE, T_DESCE + 0.85)), z = lerp(1.7, 1.24, p) + 0.04 * prog(t, T_DESCE + 0.85, at(56));
    return out(PL_DEFS + olhar(chaoSoldados(t), 960, lerp(320 - 20 * prog(t, T_FOR, T_DESCE), 860, p), z), { vig: 1.2 });
  }
  // 56. "the soldiers divided his garments by casting lots": de perto, e o empurrão rápido nas pedrinhas
  function scDividem(t) {
    // começa perto do pano (as mãos chegando), abre para os quatro quando as roupas se separam e empurra nas pedrinhas
    const k = EZ.snap(prog(t, T_CAST - 0.05, T_CAST + 0.3)), ab = E.inOut(prog(t, T_DIV - 0.2, T_DIV + 0.8));
    const z = lerp(1.6, 1.36, ab) + 0.04 * prog(t, T_DIV + 0.8, T_CAST) + 0.5 * k + 0.08 * prog(t, T_CAST + 0.3, at(57));
    const [sx, sy] = tremor(t, T_LOTS + 0.05, 5, 0.25);
    return out(PL_DEFS + olhar(chaoSoldados(t), lerp(960, 1010, k), lerp(lerp(965, 915, ab), 985, k), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 57. o rolo de João e o rolo do Salmo 22
  const linhaMarca = (p, y = 17) => (p <= 0.01 ? '' : `<rect x="-112" y="${y - 14}" width="${f1(214 * p)}" height="26" rx="8" fill="#FFD86A" opacity="0.6"/>`);
  function scJoao(t) {
    let s = fundoMesa(t, 0.85);
    const ent = EZ.over(prog(t, at(57), at(57) + 0.45)), marca = E.inOut(prog(t, T_FULF - 0.05, T_FULF + 0.5));
    s += rolo(960, 470, 1.05 * Math.max(0.02, ent), 'João', linhaMarca(marca), { hl: 0.5 * marca });
    const z = lerp(1.18, 1.32, E.inOut(prog(t, at(57), T_PSALM)));
    return out(olhar(s, 960, lerp(470, 500, marca), z), { vig: 1.3 });
  }
  // o rolo velho (sépia), com a fita vermelha de marcador (o bloco 9 reabre este mesmo rolo: rolo(..., 'Salmo 22', ...))
  function fita(x, y, k, abre, comp) {
    if (comp <= 0.01) return '';
    // pende da vareta de cima, do lado direito (sem cobrir o nome), e passa da vareta de baixo
    const hh = ROLO.h * lerp(0.1, 1, abre), y0 = -hh / 2 + 12, y1 = y0 + comp * (hh + 130);
    const d = `M 118 ${f1(y0)} L 146 ${f1(y0)} L 146 ${f1(y1)} L 132 ${f1(y1 - 18)} L 118 ${f1(y1)} Z`;
    return G(x, y, k, `<path d="${d}" fill="#A3283A" ${stk(5)}/><path d="M 125 ${f1(y0 + 4)} L 125 ${f1(y1 - 16)}" stroke="#D0566A" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`);
  }
  const SAL = [960, 470];
  function roloSalmo(t, abre, k = 1, hl = 0, comp = 0) {
    return `<g filter="url(#jzSepia)">${rolo(SAL[0], SAL[1], k, 'Salmo 22', '', { abre, hl })}${fita(SAL[0], SAL[1], k, abre, comp)}</g>`;
  }
  function scSalmo(t) {
    let s = fundoMesa(t, 0.7) + ciscos(t, 500, 120, 920, 700, 22, 31, '#F6D9A0');
    const abre = E.inOut(prog(t, T_PSALM + 0.1, T_PSALM + 1.1));
    s += roloSalmo(t, lerp(0.1, 1, abre), lerp(0.9, 1.05, abre), 0.4 * prog(t, T_CENT, T_CENT + 0.6));
    const z = lerp(1.5, 1.2, E.inOut(prog(t, T_PSALM, at(58))));
    return out(olhar(s, 960, 480, z), { vig: 1.4 });
  }
  // 58. o cartão (a voz cita João 19:24, que cita o Salmo 22:18)
  const scVersiculo = (t) => cartaoVersiculo(t, T_V0, 'Dividiram as minhas roupas | entre si, e tiraram sortes | pelas minhas vestes.', 'JOÃO 19:24 · NVI', { passo: PASSO_V });
  // 59. "Remember that psalm. It's coming back.": a fita entra e o rolo se fecha; a câmera chega na fita
  function scLembre(t) {
    let s = fundoMesa(t, 0.7) + ciscos(t, 500, 120, 920, 700, 22, 31, '#F6D9A0');
    const comp = E.out(prog(t, T_REM, T_REM + 0.6)), fecha = E.inOut(prog(t, T_COMING - 0.35, T_COMING + 0.45));
    s += roloSalmo(t, lerp(1, 0.14, fecha), 1.05, 0.35 * (1 - fecha), comp);
    const z = lerp(1.18, 1.3, prog(t, at(59), T_COMING)) + 0.55 * E.inOut(prog(t, T_COMING, K1));
    return out(olhar(s, lerp(960, 1040, E.inOut(prog(t, T_COMING, K1))), lerp(470, 560, E.inOut(prog(t, T_COMING, K1))), z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_GOL, f: scManha, ref: 'Marcos 15:25', cut: true },
    { a: T_GOL, b: at(50), f: scLugar, ref: null, cut: true },
    { a: at(50), b: at(51), f: scLados, ref: 'Lucas 23:33', cut: true },
    { a: at(51), b: T_TITULO, f: scPlacaSobe, ref: 'João 19:19', cut: true },
    { a: T_TITULO, b: at(52), f: scTitulo, ref: null, cut: true },
    { a: at(52), b: T_MANY, f: scLinhas, ref: 'João 19:20', cut: true },
    { a: T_MANY, b: at(53), f: scLeem, ref: null, cut: true },
    { a: at(53), b: T_AND, f: scProt, ref: 'João 19:21-22', cut: true },
    { a: T_AND, b: T_FALA, f: (t) => scFirme(t, false), ref: null, cut: true },
    { a: T_FALA, b: T_CARD1, f: (t) => scFirme(t, true), ref: null, cut: true },
    { a: T_CARD1, b: T_IS, f: scCartao1, ref: null, cut: true },
    { a: T_IS, b: T_FOR, f: scPerdoa, ref: 'Lucas 23:34', cut: true },
    { a: T_FOR, b: at(56), f: scNaoSabem, ref: null, cut: true },
    { a: at(56), b: at(57), f: scDividem, ref: null, cut: true },
    { a: at(57), b: T_PSALM, f: scJoao, ref: 'João 19:24', cut: true },
    { a: T_PSALM, b: at(58), f: scSalmo, ref: 'Salmo 22:18', cut: true },
    { a: at(58), b: at(59), f: scVersiculo, ref: null, cut: true },
    { a: at(59), b: K1, f: scLembre, ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons, no quadro em que a coisa acontece
  const som = [
    [K0, 'vento_a', 0.2, at(51) - K0], [T_GOL, 'whoosh2', 0.22],
    [T_NAIL, 'baque', 0.42], [T_NAIL + 0.36, 'baque', 0.3],
    [T_TITULO + 0.35, 'tambor', 0.42], [T_TITULO + 0.35 + 2 * PASSO_T, 'baque', 0.2],
    ...T_LUZ.map((tl, i) => [tl, 'tinido_a', 0.26 + 0.04 * i]),
    [T_MANY, 'multidao', 0.16, at(53) - T_MANY],
    [at(53), 'multidao', 0.22, T_AND - at(53)], [T_PROT, 'pano', 0.3],
    [T_CRUZA + 0.1, 'pano', 0.42], [T_ESC2, 'tambor', 0.6],
    [T_CARD1 + 0.3, 'tambor', 0.55],
    [T_IS, 'vento_a', 0.18, at(56) - T_IS],
    [T_DIV, 'pano', 0.4], [T_DIV + 0.3, 'pano', 0.3], [T_CAST + 0.28, 'whoosh2', 0.18], [T_LOTS + 0.02, 'pedras', 0.32],
    [at(57) + 0.1, 'pergaminho', 0.3], [T_FULF, 'escrita', 0.18],
    [T_PSALM + 0.1, 'pergaminho', 0.42],
    [T_V0 + 0.35, 'tambor', 0.4], [T_V0 + 0.35 + 6 * PASSO_V, 'baque', 0.2],
    [T_REM, 'pano', 0.22], [T_COMING - 0.3, 'pergaminho', 0.4],
  ];
  return { cenas, som };
})();
