// Bloco 10: o fechamento (parte 10 do roteiro, frases 106 a 157), de LIMITES[9] a LIMITES[10] (= AUDIO_END + 0,2).
// A volta para a pergunta do começo (rebobina até o gancho); a resposta (espírito pronto, carne fraca) com memórias dos
// blocos anteriores em sépia; "negar a si mesmo" x "negou Jesus"; o pátio ao amanhecer; o túmulo e o recado "e a Pedro";
// a pesca, a rede cheia, "É o Senhor!", o salto; as brasas com peixe; as duas fogueiras; as três perguntas; "cuide das
// minhas ovelhas"; jovem e velho (sem crucificação: os braços abertos e alguém que o leva); "darei a minha vida";
// "siga-me"; o jantar; "e quanto a ele?"; Pentecostes e os batismos; a pessoa de hoje; o envio; o app.
const BLOCO_10 = (() => {
  const T0 = LIMITES[9], T1 = LIMITES[10];
  const p = (i, w, n) => (n ? pwn(i, w, n) : pw(i, w));
  const T = {
    volta: p(106, 'volta'), negou107: p(107, 'negou'), o108: p(108, 'o'), pedro109: p(109, 'pedro'), jurou: p(110, 'jurou'), lutou: p(110, 'lutou'),
    vigiar: p(111, 'vigiar'), dormiu: p(111, 'dormiu'), carne112: p(112, 'carne'), diante: p(112, 'diante'),
    negar113: p(113, 'negar'), si: p(113, 'si'), negou114: p(114, 'negou'), jesus114: p(114, 'jesus'),
    termina: p(115, 'termina'), patio115: p(115, 'pátio'),
    tumulo: p(116, 'túmulo'), mulheres: p(116, 'mulheres'), recado: p(116, 'recado'), vao: p(116, 'vão'), pedro116: p(116, 'pedro'),
    pedro117: p(117, 'pedro'), nome: p(118, 'nome'),
    disse119: p(119, 'disse'), vou: p(119, 'vou'), pescar: p(119, 'pescar'), barco: p(120, 'barco'),
    amanhecer: p(121, 'amanhecer'), homem121: p(121, 'homem'), lancar: p(121, 'lançar'), direito: p(121, 'direito'),
    encheu: p(122, 'encheu'), alguem: p(123, 'alguém'), senhor123: p(123, 'senhor'), jogou: p(123, 'jogou'), mar: p(123, 'mar'),
    fogueira124: p(124, 'fogueira'), peixe: p(124, 'peixe'), pao: p(124, 'pão'),
    livro: p(125, 'livro'), palavra125: p(125, 'palavra'), fogueira125: p(125, 'fogueira'), duas125: p(125, 'duas'), vezes125: p(125, 'vezes'),
    noite126: p(126, 'noite'), negou126: p(126, 'negou'), praia127: p(127, 'praia'),
    fogo128: p(128, 'fogo'), perguntou128: p(128, 'perguntou'), simao: p(128, 'simão'), ama: p(128, 'ama'),
    magoado: p(132, 'magoado'), respondeu133: p(133, 'respondeu'), sabes: p(133, 'sabes'), amo: p(133, 'amo'),
    tres134: p(134, 'três'), tres135: p(135, 'três'),
    cuide: p(136, 'cuide'), ovelhas: p(136, 'ovelhas'),
    esperava: p(137, 'esperava'), jovem: p(137, 'jovem'), vestia: p(137, 'vestia-se'), queria: p(137, 'queria'),
    velho: p(138, 'velho'), estendera: p(138, 'estenderá'), maos: p(138, 'mãos'), outra: p(138, 'outra'), vestira: p(138, 'vestirá'), levara: p(138, 'levará'), deseja: p(138, 'deseja'),
    explica: p(139, 'explica'), morte139: p(139, 'morte'), glorificar: p(139, 'glorificar'),
    promessa: p(140, 'promessa'), darei: p(141, 'darei'), nao142: p(142, 'não'), cumpriu: p(142, 'cumpriu'), cumprir: p(143, 'cumprir'),
    siga144: p(144, 'siga-me'), jantar145: p(145, 'jantar'), seguirao: p(146, 'seguirão'),
    olhou147: p(147, 'olhou'), outro147: p(147, 'outro'), ele147: p(147, 'ele'),
    respondeu148: p(148, 'respondeu'), importa: p(148, 'importa'), siga149: p(149, 'siga-me'),
    levantou: p(150, 'levantou'), voz: p(150, 'voz'), multidao: p(150, 'multidão'), batizadas: p(151, 'batizadas'), mil: p(151, 'mil'),
    caiu152: p(152, 'caiu'), amava153: p(153, 'amava'), siga154: p(154, 'siga-me'),
    falhou: p(155, 'falhou'), nunca155: p(155, 'nunca'), palavra155: p(155, 'palavra'), siga155: p(155, 'siga-me'),
    manda: p(156, 'manda'), alguem156: p(156, 'alguém'), ouvir: p(156, 'ouvir'), pregaai: p(157, 'pregaai'),
  };

  // ================================================================ quadros dos blocos anteriores (memórias)
  const BLOCOS = () => [typeof BLOCO_1 !== 'undefined' ? BLOCO_1 : null, typeof BLOCO_2 !== 'undefined' ? BLOCO_2 : null, typeof BLOCO_3 !== 'undefined' ? BLOCO_3 : null,
    typeof BLOCO_4 !== 'undefined' ? BLOCO_4 : null, typeof BLOCO_5 !== 'undefined' ? BLOCO_5 : null, typeof BLOCO_6 !== 'undefined' ? BLOCO_6 : null,
    typeof BLOCO_7 !== 'undefined' ? BLOCO_7 : null, typeof BLOCO_8 !== 'undefined' ? BLOCO_8 : null, typeof BLOCO_9 !== 'undefined' ? BLOCO_9 : null];
  // o quadro do vídeo no instante tm (de qualquer bloco anterior); sem o bloco, um pátio à noite
  function quadro(tm) {
    tm = Math.min(tm, T0 - 0.05);
    for (const b of BLOCOS()) if (b) { const c = b.cenas.find((c) => c.a <= tm && c.b > tm); if (c) return c.f(tm).svg; }
    const { fundo, chao, fogo } = patioDentro(tm, { fx: 960, fy: 880 });
    return BONECO_DEFS + PN_DEFS + fundo + chao + fogo;
  }
  // montagem de memórias em sépia: lista de [t0, tm0, tm1] (cada trecho vai até o t0 do próximo; tm corre de tm0 a tm1)
  function montagem(t, lista, fimT, o = {}) {
    let k = 0;
    for (let i = 0; i < lista.length; i++) if (t >= lista[i][0]) k = i;
    const [a, tm0, tm1] = lista[k], b = k + 1 < lista.length ? lista[k + 1][0] : fimT;
    const tm = lerp(tm0, tm1, clamp((t - a) / Math.max(0.01, b - a)));
    const z = (o.z || 1.04) + 0.03 * prog(t, a, b);
    const M = memoria(cam(quadro(tm), 960, 540, z), t, lista[0][0], { semClarao: true });
    const fl = 0.8 * (1 - prog(t, a, a + 0.22));
    return { svg: M.svg + clarao(fl), html: '' };
  }
  // ================================================================ a praia (João 21)
  function praiaCena(t, hora = 'aurora', o = {}) {
    const fundo = ceu(hora, t, hora === 'noite' ? { lua: false, estrelas: 0.7, yMax: 520 } : { solX: o.solX ?? 1500, solY: o.solY ?? 470 }) + (hora === 'noite' ? luaCheia(1500, 160, 50) : '') +
      marGal(t, { y: 560, bravo: 0.06, hora, reflexo: o.solX ?? 1500, seed: 71 });
    const chao = praia(t, { lado: 'baixo', y: o.y ?? 760, hora, seed: 85 });
    return { fundo, chao };
  }
  // Jesus e Pedro sentados perto das brasas (João 21:9-15); o.j / o.p: rosto e braços
  function fogoPraia(t, o = {}) {
    const { fundo, chao } = praiaCena(t, 'aurora');
    let s = chao + luzFogo(960, 940, 560, t, 0.7);
    s += sentado({ x: 680, y: 980, s: 1.0, c: JESUS, t, face: { look: [0.85, 0.1], blink: piscar(t, 4), lid: 0.15, curve: 0.1, mw: 18, ...(o.j || {}) }, armL: { to: [-100, -140] }, armR: { to: o.jBraco || [104, -140], hand: 'open' } }).tudo;
    s += sentado({ x: 1260, y: 990, s: 1.02, c: PEDRO, t, pedro: true, flip: true, face: caraPedro(t, { look: [0.85, 0.1], lid: 0.2, curve: -0.1, ...(o.p || {}) }), armL: o.pBracoL || { to: [-100, -140] }, armR: o.pBracoR || { to: [104, -140] } }).tudo;
    if (o.lagrima) s += lagrima({ x: 1260, y: 990 + 140 * 1.02, s: 1.02, c: PEDRO, flip: true, face: { look: [0.85, 0.1] } }, t, o.lagrima);
    s += brasasPeixe(960, 1010, 0.9, t) + ciscos(t, 760, 600, 400, 300, 8, 128, '#FFC46A');
    s += `<g style="mix-blend-mode:screen">${brilho(1500, 470, 900, 0.25, 'jzGlow')}</g>`;
    return { fundo, s };
  }
  const ANJO = { skin: '#E0AC69', hair: '#3A2A22', hairType: 'short', robe: '#FFFFFF', sash: '#F2E6C8', shoe: '#E8E2D6' };
  const pt = (t, a, b) => prog(t, a, b);

  // ---------------------------------------------------------------- 106. "Agora volta pra pergunta do começo." (rebobina)
  function scRebobina(t) {
    const r = E.in(pt(t, at(106) + 0.05, at(106) + 1.5));
    if (r < 1) {
      const tr = lerp(T0 - 0.5, 1.6, r);
      const q = quadro(tr);
      let linhas = '';
      const R = rng(Math.floor(t * 30));
      for (let i = 0; i < 5; i++) linhas += `<rect x="0" y="${f1(R() * H)}" width="${W}" height="${f1(4 + R() * 10)}" fill="#FFFFFF" opacity="${r3(0.15 + R() * 0.2)}"/>`;
      return { svg: `<g filter="url(#jzSepia)"><g transform="translate(${f1((R() - 0.5) * 30)} 0)">${q}</g></g>` + linhas + clarao(0.3 * pulso(t, at(106), 0.3)), html: '' };
    }
    const q = quadro(1.6);
    return { svg: cam(q, 960, 540, 1 + 0.03 * pt(t, at(106) + 1.5, at(107))) + clarao(0.6 * (1 - pt(t, at(106) + 1.5, at(106) + 1.8))), html: '' };
  }
  // ---------------------------------------------------------------- 107. "Por que o homem da espada negou Jesus?"
  function scPergunta(t) {
    const tc = T.negou107 - 0.1;
    if (t < tc) return { svg: cam(quadro(lerp(pw(2, 'cortou') - 0.5, pw(2, 'cortou') + 0.5, pt(t, at(107), tc))), 960, 540, 1.04), html: '' };
    return { svg: cam(quadro(lerp(pw(3, 'não') - 0.15, pw(3, 'homem') + 0.2, pt(t, tc, at(108)))), 960, 540, 1.04) + clarao(0.5 * (1 - pt(t, tc, tc + 0.2))), html: '' };
  }
  // ---------------------------------------------------------------- 108. "Jesus tinha respondido no jardim: O espírito está pronto, mas a carne é fraca."
  const scJardim = (t) => montagem(t, [[at(108), seg(41) + 0.2, fim(41) - 0.2], [T.o108 - 0.05, seg(42), fim(42) + 0.2]], at(109));
  // ---------------------------------------------------------------- 109-112. espírito pronto, carne fraca: memórias
  const scResposta = (t) => montagem(t, [
    [at(109), pw(27, 'darei'), fim(27) + 0.2],
    [T.jurou - 0.1, pw(33, 'mesmo'), pw(33, 'negarei')],
    [T.lutou - 0.1, pw(45, 'feriu') - 0.35, pw(45, 'feriu') + 0.6],
    [at(111), pw(41, 'vigiem'), fim(41)],
    [T.dormiu - 0.15, pw(39, 'três'), fim(39) + 0.3],
    [at(112), pw(67, 'não') - 0.2, fim(67) + 0.2],
    [T.diante - 0.1, pw(69, 'moça') - 0.3, fim(69) + 0.2],
  ], at(113));
  // ---------------------------------------------------------------- 113-114. "negar a si mesmo" / "Pedro negou Jesus"
  const scNegar = (t) => pista(t, at(113), [['NEGAR', T.negar113], ['A SI MESMO', T.si], ['JESUS', T.jesus114, '#FF8A7A']], { coluna: true, tam: 120, risca: [1, T.negou114], seed: 113 });
  // ---------------------------------------------------------------- 115. "Mas a história de Pedro não termina no pátio." (amanhece)
  function scAmanhece(t) {
    const k = E.inOut(pt(t, at(115), T.patio115 + 0.5));
    const fundo = ceu('aurora', t, { solX: 1300, solY: lerp(760, 560, k) });
    let s = muroPatio(t, { y: 760, topo: 470, fx: 960, porta: 1500, luz: 0.2 });
    s += tinta('#FFB070', 0.12 * k) + `<ellipse cx="960" cy="880" rx="150" ry="36" fill="#1E1612" ${stk(5)}/>` + tora(810, 850, 950, 840, 30, t, 1) + tora(1110, 852, 970, 838, 30, t, 2) + smoke(960, 840, t, 4, 115, 0.5, '#8A8480');
    return O_(V2(fundo, s + escurece(0.35 * (1 - k)), 960, 600, lerp(1.15, 1.0, k), 0, 0, 0.3), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 116. o túmulo vazio e o recado (Marcos 16:7)
  function scTumulo(t) {
    const fundo = ceu('aurora', t, { solX: 1600, solY: 520 });
    let s = `<path d="M -700 800 C 0 770 900 820 2620 790 L 2620 1600 L -700 1600 Z" fill="#8A7A6A" ${stk(5)}/>`;
    s += sepulcro(1250, 820, 1.25, { rola: 1, luz: 0.9, tom: 'amanhecer', id: 'pnSep' });
    const fala = pt(t, T.vao - 0.2, T.vao + 0.1);
    s += brilho(1200, 650, 260, 0.6) + fig({ x: 1200, y: 830, s: 0.55, c: ANJO, t, flip: true, noShadow: true, face: { look: [-0.7, 0.2], blink: piscar(t, 5), curve: 0.2, open: 0.3 * bocaDe(t, 116) * fala }, armR: { to: L2([104, -140], [200, -250], fala), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    [[560, 0], [700, 1], [840, 2]].forEach(([x, i]) => { s += fig({ x, y: 960 - i * 10, s: 0.8, c: MULHER(i), t, noShadow: true, walk: t < T.mulheres ? t * 6 + i : null, face: { look: [0.8, 0], blink: piscar(t, i + 2), wide: 0.4 * fala, brow: [[-0.3, 0.5], [-0.3, 0.5]] }, armL: { to: [-40, -230], hand: 'mitt', front: true }, armR: { to: [40, -230], hand: 'mitt', front: true } }).tudo; });
    const [cx, cy, z] = cmv(t, at(116), T.pedro116, [960, 600, 1.0], [1000, 560, 1.15]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.pedro116, 0.05), 0, 0, 0.3), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 117-118. "E a Pedro. Pelo nome."
  // Pedro sentado no escuro, cabisbaixo; em "Pedro" a luz da manhã entra e ele levanta o rosto.
  function scNome(t) {
    const luz = E.out(pt(t, T.pedro117 - 0.15, T.pedro117 + 0.4));
    let s = rect(-600, -500, 3120, 2100, mix('#1A1622', '#5A4436', luz * 0.6));
    s += `<path d="M 1700 -200 L 1200 -200 L 600 1300 L 1500 1300 Z" fill="#FFE2A8" opacity="${r3(0.35 * luz)}"/>`;
    const o = { x: 960, y: 980, s: 1.45, c: PEDRO, t, pedro: true, tilt: lerp(12, 0, luz), bob: resp(t) * 2,
      face: caraPedro(t, { look: L2([0, 0.9], [0.35, -0.35], luz), lid: lerp(0.6, 0.05, luz), wide: 0.3 * luz, brow: [[-0.7, 0.7], [-0.7, 0.7]], curve: lerp(-0.6, 0, luz) }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } };
    s += sentado(o).tudo + calor(1150, 500, 500, 0.5 * luz);
    const z = lerp(1.1, 1.3, E.inOut(pt(t, at(117), at(119)))) + empurra(t, T.nome, 0.04);
    return O_(olhar(s, 960, 720, z), { vig: 1.7 - 0.3 * luz });
  }
  // ---------------------------------------------------------------- 119. "Vou pescar." (João 21:3)
  function scPescar(t) {
    const { fundo, chao } = praiaCena(t, 'noite', { y: 780 });
    let s = chao;
    const bl = balanco(t, 0.1, 0.5);
    s += barcoGal(t, { x: 1500, y: 790 + bl.dy, s: 0.42, rot: bl.rot, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.1 }).tudo('');
    [[380, 1], [560, 2], [1250, 5]].forEach(([x, i]) => { s += fig({ x, y: 1000, s: 0.85, c: DISC(i), t, noShadow: true, face: { look: [x < 900 ? 0.8 : -0.8, 0.1], blink: piscar(t, i) } }).tudo; });
    const fala = pt(t, T.vou - 0.3, T.vou);
    s += figPedro({ x: 860, y: 1060, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0.7, -0.1], lid: 0.3, curve: -0.2, open: 0.35 * bocaDe(t, 119) }), armR: { to: L2([104, -140], [250, -240], fala), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    return O_(V2(fundo, s, 960, 620, 1.05 + 0.06 * pt(t, at(119), at(120)), 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 120. "E voltou pro barco." (a noite no mar, a lamparina)
  function scNoiteMar(t) {
    const fundo = ceu('noite', t, { lua: false, estrelas: 0.7, yMax: 520 }) + luaCheia(500, 160, 46) + marGal(t, { y: 560, bravo: 0.1, hora: 'noite', seed: 120 });
    const bl = balanco(t, 0.15, 1);
    const B = barcoGal(t, { x: 960, y: 800 + bl.dy, s: 0.55, rot: bl.rot, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.1 });
    const gente = [[-300, 1], [400, 2]].map(([x, i]) => fig({ x, y: BARCO.PISO, s: 1, c: DISC(i), t, noShadow: true, face: { look: [0, 0.6], lid: 0.4, blink: piscar(t, i) } }).tudo).join('') + figPedro({ x: 50, y: BARCO.PISO, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.7], lid: 0.45 }) }).tudo;
    const s = B.tudo(gente) + ondaFrente(t, { y: 860, hora: 'noite', d: 0.85 });
    return O_(V2(fundo, s, 960, 600, lerp(1.2, 1.08, pt(t, at(120), at(121))), 0, 0, 0.35), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 121-122. o homem na praia, a rede do lado direito, a rede cheia
  function scRede(t) {
    const fundo = ceu('aurora', t, { solX: 300, solY: 480 }) + marGal(t, { y: 560, bravo: 0.05, hora: 'aurora', reflexo: 300, seed: 121 });
    let s = praia(t, { lado: 'esq', yh: 560, topo: 260, base: -200, hora: 'aurora', seed: 21 });
    s += fig({ x: 140, y: 640, s: 0.3, c: JESUS, t, noShadow: true, face: { look: [0.8, 0] }, armR: { to: L2([104, -140], [220, -230], pulso(t, T.lancar - 0.2, 1.4)), hand: 'open' } }).tudo;
    const cheia = E.out(pt(t, T.encheu - 0.3, T.encheu + 0.5)), lanca = E.out(pt(t, T.lancar, T.direito + 0.3));
    const bl = balanco(t, 0.06, 1.3), BX = 1050, BY = 790 + bl.dy + 12 * cheia;
    const B = barcoGal(t, { x: BX, y: BY, s: 0.5, rot: bl.rot + 4 * cheia, vela: 'enrolada', hora: 'aurora', remos: false, agua: 0.1 });
    const puxa = cheia > 0;
    const gente = [[-250, 1], [300, 2]].map(([x, i]) => fig({ x, y: BARCO.PISO, s: 1, c: DISC(i), t, noShadow: true, lean: puxa ? 10 : 0, face: { look: [0.8, 0.4], wide: 0.5 * cheia, blink: piscar(t, i) }, armR: { to: [200, -150 + 50 * cheia], hand: 'mitt' }, armL: { to: [-60, -180] } }).tudo).join('') +
      figPedro({ x: 650, y: BARCO.PISO, s: 1.05, c: PEDRO, t, noShadow: true, lean: puxa ? 14 : 0, face: caraPedro(t, { look: [0.8, 0.4], wide: 0.5 * cheia, curve: 0.3 * cheia }), armR: { to: [210, -120], hand: 'mitt' }, armL: { to: [120, -140], hand: 'mitt' } }).tudo;
    s += B.tudo(gente);
    if (lanca > 0) s += rede(BX + 300, BY - 60, BX + 300 + 420 * lanca, BY - 40, 60 + 160 * cheia, Math.round(26 * cheia), { t, seed: 122, id: 'pnRede' });
    s += ondaFrente(t, { y: 880, hora: 'aurora', d: 0.85 });
    const [cx, cy, z] = cmv(t, T.lancar + 0.2, T.encheu, [800, 620, 1.0], [1250, 640, 1.2]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.encheu, 0.05), 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 123. "É o Senhor!" e Pedro se joga no mar
  function scSalto(t) {
    const fundo = ceu('aurora', t, { solX: 300, solY: 480 }) + marGal(t, { y: 560, bravo: 0.05, hora: 'aurora', reflexo: 300, seed: 123 });
    const bl = balanco(t, 0.06, 1.3), BX = 1180, BY = 820 + bl.dy;
    const B = barcoGal(t, { x: BX, y: BY, s: 0.62, rot: bl.rot, vela: 'enrolada', hora: 'aurora', remos: false, agua: 0.1 });
    const ap = E.out(pt(t, T.senhor123 - 0.35, T.senhor123));
    const pul = pt(t, T.jogou - 0.15, T.mar);
    let gente = fig({ x: -100, y: BARCO.PISO, s: 1, c: JOAO, t, flip: true, noShadow: true, face: { look: [0.9, 0], wide: 0.5 * ap, curve: 0.4 * ap, open: 0.4 * bocaDe(t, 123) * (t < T.jogou ? 1 : 0) }, armR: { to: L2([104, -140], [280, -280], ap), hand: 'point' }, armL: { to: [-100, -140] } }).tudo;
    if (pul <= 0) gente += figPedro({ x: -500, y: BARCO.PISO, s: 1.05, c: PEDRO, t, flip: true, noShadow: true, face: caraPedro(t, { look: [0.9, 0], wide: 0.6 * ap, lid: 0, curve: 0.3 * ap }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
    // o salto é desenhado dentro do barco (atrás do casco): enquanto está baixo, o casco cobre as pernas, como antes do salto
    if (pul > 0 && pul < 1) {
      const bq = E.out(clamp(pul / 0.22)), k = 0.62;
      const x = lerp(-500, -760 / k, pul), y = lerp(BARCO.PISO, 120 / k, pul) - (260 / k) * Math.sin(PI * pul);
      gente += figPedro({ x, y, s: 1.05, c: PEDRO, t, flip: true, noShadow: true, lean: -60 * pul, face: caraPedro(t, { look: [0.9, 0.3], wide: 0.6, curve: 0.4 }), armL: { to: L2([-100, -140], [-230, -400], bq), hand: 'open' }, armR: { to: L2([104, -140], [230, -400], bq), hand: 'open' } }).tudo;
    }
    let s = B.tudo(gente);
    s += respingo(t, T.mar, BX - 760, BY + 110, { s: 1.1 }) + ondaFrente(t, { y: 900, hora: 'aurora', d: 0.85 });
    const [cx, cy, z] = cmv(t, at(123), T.jogou, [1150, 600, 1.2], [880, 640, 1.05]);
    return O_(V2(fundo, s, cx, cy, z + empurra(t, T.mar, 0.05), ...tremor(t, T.mar, 6, 0.3), 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 124. as brasas, o peixe e o pão (João 21:9)
  function scBrasas(t) {
    const { fundo, chao } = praiaCena(t, 'aurora');
    let s = chao + luzFogo(960, 900, 600, t, 0.75);
    s += sentado({ x: 1350, y: 960, s: 0.95, c: JESUS, t, flip: true, face: { look: [0.8, 0.4], blink: piscar(t, 4), curve: 0.25 }, armR: { to: [150, -200], hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += brasasPeixe(960, 960, 1.4, t) + ciscos(t, 700, 500, 500, 400, 12, 124, '#FFC46A');
    const [cx, cy, z] = cmv(t, at(124), at(125), [960, 820, 1.5], [1080, 780, 1.1]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 125. a palavra "fogueira" aparece duas vezes em João (cena inteira)
  function scLivro(t) {
    let s = _fundoCartao(t, t - at(125), 125);
    const ab = EZ.over(pt(t, at(125), at(125) + 0.5));
    let g = `<rect x="-520" y="${f1(-330 * ab)}" width="1040" height="${f1(660 * ab)}" fill="#EFE2C4" ${stk(7)}/>`;
    g += `<rect x="-560" y="${f1(-330 * ab - 40)}" width="1120" height="48" rx="24" fill="#8A6A3A" ${stk(6)}/><rect x="-560" y="${f1(330 * ab - 8)}" width="1120" height="48" rx="24" fill="#8A6A3A" ${stk(6)}/>`;
    if (ab > 0.9) {
      for (let l = 0; l < 11; l++) { const y = -270 + l * 52; g += `<rect x="-460" y="${y}" width="${780 + (l % 4) * 40}" height="12" rx="6" fill="#C2B190"/>`; }
      [[T.fogueira125, -180, -166], [T.duas125, 170, 194]].forEach(([tw, x, y]) => { const k = pt(t, tw - 0.1, tw + 0.25); if (k <= 0) return;
        g += `<rect x="${x - 110}" y="${y - 36}" width="220" height="56" rx="12" fill="#FFB43C" opacity="${r3(0.85 * k)}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Gasoek One" font-size="36" fill="#3A2410" opacity="${r3(k)}">FOGUEIRA</text>` + brilho(x, y, 220, 0.4 * k * (1 - pt(t, tw, tw + 1))); });
    }
    g += `<text x="0" y="${f1(330 * ab + 110)}" text-anchor="middle" font-family="Gasoek One" font-size="54" fill="#E4B750" opacity="${r3(clamp(ab))}">JOÃO</text>`;
    s += G(960, 420, 0.9, g);
    return O_(cam(s, 960, 480, 1 + 0.04 * pt(t, at(125), at(126))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 126-127. as duas fogueiras, lado a lado
  function scDuas(t) {
    const dir = E.inOut(pt(t, at(127) - 0.2, at(127) + 0.3)), ent = E.out(pt(t, at(126), at(126) + 0.5));
    const esq = cam(quadro(seg(72) + 0.9 + (t - at(126)) * 0.3), 960, 540, 1.0);
    const fp = fogoPraia(t, {});
    const dirS = V2(fp.fundo, fp.s, 1100, 640, 1.15, 0, 0, 0.35);
    const id = 'pnDuas' + (UID++), dx = lerp(-200, 0, ent);
    const L = `M -10 -10 L ${1060 + dx} -10 L ${860 + dx} 1090 L -10 1090 Z`, R = `M ${1060 + dx} -10 L 1930 -10 L 1930 1090 L ${860 + dx} 1090 Z`;
    let s = `<clipPath id="${id}a"><path d="${L}"/></clipPath><clipPath id="${id}b"><path d="${R}"/></clipPath>`;
    s += `<g clip-path="url(#${id}a)"><g transform="translate(-260 0)">${esq}</g>${escurece(0.6 * dir)}</g>`;
    s += `<g clip-path="url(#${id}b)"><g transform="translate(420 0)">${dirS}</g>${escurece(0.6 * (1 - dir))}</g>`;
    s += `<path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="${OL}" stroke-width="22"/><path d="M ${1060 + dx} -10 L ${860 + dx} 1090" stroke="#E4B750" stroke-width="10"/>`;
    return O_(s, { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 128-131. "Simão, filho de João, você me ama?" Uma vez. Duas. Pela terceira vez.
  function scPerguntas(t) {
    const fala = t < at(129);
    const { fundo, s } = fogoPraia(t, { j: { open: fala ? 0.32 * bocaDe(t, 128) : 0.12 * pulso(t, at(129), 0.6) + 0.12 * pulso(t, at(130), 0.6) + 0.12 * pulso(t, at(131), 0.6) }, jBraco: [150, -220] });
    const passo = (a) => EZ.snap(pt(t, a - 0.05, a + 0.2));
    const k = passo(at(129)) + passo(at(130)) + passo(at(131));
    const [cx0, cy0, z0] = cmv(t, at(128), at(129), [960, 640, 1.0], [960, 620, 1.08]);
    const cx = lerp(cx0, 1290, k / 3), cy = lerp(cy0, 640, k / 3), z = z0 + 0.22 * k;
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.35 + 0.1 * k });
  }
  // ---------------------------------------------------------------- 132-133. "Pedro ficou magoado." "Senhor, tu sabes todas as coisas..."
  function scMagoado(t) {
    const fala = t >= at(133);
    const mao = E.out(pt(t, T.sabes - 0.3, T.sabes + 0.2));
    const { fundo, s } = fogoPraia(t, { p: { look: fala ? [0.8, 0.1] : [0.5, 0.8], lid: fala ? 0.25 : 0.55, brow: [[-0.8, 0.7], [-0.8, 0.7]], curve: -0.5, open: fala ? 0.35 * bocaDe(t, 133) : 0 },
      pBracoR: { to: L2([104, -140], [-20, -260], mao), hand: 'mitt', front: true }, lagrima: pt(t, T.magoado, T.magoado + 0.5) });
    const z = lerp(1.75, 1.9, pt(t, at(132), at(134)));
    return O_(V2(fundo, s, 1260, 990 + 140 - 398 * 1.02 + 40, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 134-135. "Três negações. Três perguntas."
  const scTres = (t) => pista(t, at(134), [['3 NEGAÇÕES', T.tres134, '#FF8A7A'], ['3 PERGUNTAS', T.tres135]], { coluna: true, tam: 130, seed: 134 });
  // ---------------------------------------------------------------- 136. "Cuide das minhas ovelhas." (João 21:17)
  function scOvelhas(t) {
    if (t >= T.ovelhas - 0.05) {
      const fundo = ceu('dia', t, { yMax: 520 }) + montanhas(t, { y: 640, hora: 'dia', alto: 0.5 });
      let s = `<path d="M -700 650 C 200 620 1200 680 2620 640 L 2620 1600 L -700 1600 Z" fill="#9AB878" ${stk(5)}/>`;
      [[520, 820, 1.2], [760, 860, 1.4], [1050, 830, 1.25], [1320, 870, 1.5], [900, 760, 0.9], [1500, 780, 1.0]].forEach(([x, y, k], i) => { s += sheep(x + Math.sin(t + i) * 8, y, k, t, i % 2 ? 1 : -1); });
      return O_(V2(fundo, s, 960, 620, 1.05 + 0.05 * pt(t, T.ovelhas, at(137)), 0, 0, 0.35), { vig: 1.3 });
    }
    const { fundo, s } = fogoPraia(t, { j: { open: 0.32 * bocaDe(t, 136), curve: 0.15 }, jBraco: L2([104, -140], [250, -268], E.inOut(pt(t, T.cuide - 0.35, T.cuide))) });
    return O_(V2(fundo, s, 760, 640, 1.45, 0, 0, 0.35), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 137. "Quando você era mais jovem, vestia-se e ia para onde queria."
  function scJovem(t) {
    const { fundo, chao } = praiaCena(t, 'dia', { solX: 1600, solY: 300 });
    const cinto = E.inOut(pt(t, T.vestia - 0.2, T.vestia + 0.5)), anda = pt(t, T.vestia + 0.6, at(138) + 1);
    const vai = anda > 0;
    let s = chao + figPedro({ x: lerp(800, 1500, E.in(anda)), y: 1000, s: 1.0, c: PEDRO, t, noShadow: true, walk: vai ? (t - T.vestia) * 7 : null, flip: false,
      face: caraPedro(t, { look: vai ? [0.9, 0] : [0.2, 0.7], lid: 0.1, curve: 0.45, brow: [[0.2, 0.3], [0.2, 0.3]] }),
      armL: { to: vai ? [-100, -140] : L2([-100, -140], [20, -190], cinto), hand: 'mitt', front: !vai }, armR: { to: vai ? [104, -140] : L2([104, -140], [-20, -190], cinto), hand: 'mitt', front: !vai } }).tudo;
    return O_(memoria(V2(fundo, s, 1000, 600, 1.1, 0, 0, 0.35), t, at(137), { semClarao: false }).svg.replace(/filter="url\(#jzSepia\)"/, ''), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 138. "...estenderá as mãos, e outra pessoa o vestirá e o levará..."
  // De costas, ao amanhecer: Pedro velho abre os braços; um vulto chega, amarra o cinto dele e o leva pela mão.
  function scVelho(t) {
    const fundo = ceu('aurora', t, { solX: 960, solY: 620 });
    let s = `<path d="M -700 820 C 0 790 900 840 2620 810 L 2620 1600 L -700 1600 Z" fill="#5A4A4E" ${stk(5)}/>`;
    const abre = E.out(pt(t, T.estendera - 0.2, T.maos + 0.3)), chega = E.inOut(pt(t, T.outra - 0.3, T.vestira)), leva = pt(t, T.levara - 0.1, at(139) + 0.5);
    const lx = -260 * E.in(leva);
    // os braços abrem num arco a partir do ombro (sem passar pela pose de asa); ao ser levado, o direito vai para a mão do vulto
    const arco = (sd, k) => { const a = lerp(1.45, -0.05, k), r = lerp(168, 174, k); return [sd * (84 + r * Math.cos(a)), -292 + r * Math.sin(a)]; };
    const pega = E.inOut(clamp(leva / 0.35));
    s += sil(costas({ x: 960 + lx, y: 1150, s: 1.15, c: PEDRO_VELHO, t, noShadow: true, walk: leva > 0 ? (t - T.levara) * 5 : null, armL: { to: arco(-1, abre * (1 - pega)), hand: 'open' }, armR: { to: L2(arco(1, abre), [230, -205], pega), hand: 'open' }, luz: [0, 0.5] }).tudo, { op: 0.55, rim: 'pnRimQ', dx: 0, dy: -6 });
    const passo = (chega > 0 && chega < 1) || leva > 0 ? 10 * Math.abs(Math.sin(t * 9)) : 0;
    if (chega > 0) s += OP(clamp(chega * 2), figP(lerp(1560, 1180, chega) + lx, 1150, 1.75, POVO(4), t, { flip: true, sil: '#1A1418', bracos: 0.3, bob: -passo }));
    if (chega > 0.9) s += `<path d="M ${f1(870 + lx)} ${f1(1150 - 120 * 1.15)} q 90 ${f1(16)} 180 0" stroke="#3A2A22" stroke-width="16" fill="none" stroke-linecap="round" opacity="${r3((chega - 0.9) * 10)}"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 620, 900, 0.35, 'jzGlow')}</g>`;
    return O_(V2(fundo, s, 960, 640, lerp(1.0, 1.1, pt(t, at(138), at(139))), 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 139. "...o tipo de morte com a qual Pedro iria glorificar a Deus."
  function scGlorifica(t) {
    const fundo = ceu('aurora', t, { solX: 1400, solY: 360 });
    let s = raios(t, 1400, 360, { n: 18, op: 0.12 * pt(t, T.glorificar - 0.4, T.glorificar + 0.6), c: '#FFF2CC', r0: 200 });
    const o = { x: 900, y: 1350, s: 1.6, c: PEDRO_VELHO, t, noShadow: true, bob: resp(t) * 2,
      face: caraPedro(t, { look: [0.6, -0.5], lid: 0.2, curve: 0.35, brow: [[0.1, 0.3], [0.1, 0.3]], blink: piscar(t, 6) }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } };
    s += figPedro({ ...o, c: { ...PEDRO_VELHO, beardLen: 12 } }).tudo + calor(1100, 500, 520, 0.55);
    const z = lerp(1.0, 1.12, E.inOut(pt(t, at(139), at(140))));
    return O_(V2(fundo, s, 960, 620, z, 0, 0, 0.3), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 140-143. a promessa: "Darei a minha vida por ti." não cumpriu / ainda ia cumprir
  function scPromessa(t) {
    if (t >= at(141) && t < at(142)) return montagem(t, [[at(141), pw(27, 'darei') - 0.05, fim(27) + 0.3]], at(142));
    const t0 = t < at(141) ? at(140) : at(142);
    if (t < at(141)) return pista(t, t0, [['DAR A VIDA', T.promessa]], { tam: 170, seed: 140 });
    const tira = E.inOut(pt(t, T.cumprir - 0.4, T.cumprir + 0.2));
    const r1 = pista(t, t0 - 0.6, [['DAR A VIDA', t0 - 0.6]], { tam: 170, seed: 140, risca: [0, T.cumpriu] });
    if (tira <= 0) return r1;
    const r2 = pista(t, t0 - 0.6, [['DAR A VIDA', t0 - 0.6, '#FFD866']], { tam: 170, seed: 140 });
    return { svg: r1.svg + OP(tira, r2.svg + brilho(960, 440, 700, 0.35 * tira)), html: '' };
  }
  // ---------------------------------------------------------------- 144. "E logo depois falou: Siga-me!"
  function scSigaMe(t) {
    const { fundo, chao } = praiaCena(t, 'aurora');
    const vira = E.out(pt(t, T.siga144 - 0.4, T.siga144));
    let s = chao + brasasPeixe(500, 980, 0.8, t);
    const chegou = E.out(pt(t, at(144), T.siga144 - 0.4));
    s += fig({ x: lerp(1330, 1150, chegou), y: 1000, s: 1.1, c: JESUS, t, flip: true, noShadow: true, walk: chegou < 1 ? t * 7 : null, face: { look: [0.85, 0.1], blink: piscar(t, 3), curve: 0.2, open: 0.3 * bocaDe(t, 144) * vira },
      armR: { to: L2([104, -140], [245, -290], vira), hand: 'open' }, armL: { to: [-100, -140] } }).tudo;
    s += sil(costas({ x: 650, y: 1250, s: 1.3, c: PEDRO, t, noShadow: true, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [1, 0.5] }).tudo, { op: 0.4, rim: 'pnRimQ', dx: 6, dy: -4 });
    return O_(V2(fundo, s, 960, 620, 1.05 + 0.06 * vira, 0, 0, 0.35), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 145-146. o jantar: "Vocês me seguirão mais tarde." (João 13:36)
  const scJantar = (t) => montagem(t, [[at(145), seg(24) + 0.3, fim(24)], [at(146), pw(25, 'seguirão') - (T.seguirao - at(146)), pw(25, 'seguirão') + (at(147) - T.seguirao)]], at(147));
  // ---------------------------------------------------------------- 147-149. "Senhor, e quanto a ele?" "...o que lhe importa? Siga-me você."
  function andando(t, o = {}) {
    const { fundo, chao } = praiaCena(t, 'aurora', { solX: 1700 });
    const andam = o.andam ?? 1, k = (t - at(147)) * 30 * andam;
    let s = chao;
    s += fig({ x: 320 + k * 0.5, y: 900, s: 0.7, c: JOAO, t, noShadow: true, walk: andam ? t * 6 : null, face: { look: [0.8, 0], blink: piscar(t, 5) } }).tudo;
    s += figPedro({ x: 860 + k * 0.5, y: 1000, s: 1.0, c: PEDRO, t, noShadow: true, flip: !!o.olhaTras, walk: andam ? t * 6 + 1 : null, face: caraPedro(t, { look: [0.85, 0], lid: 0.15, curve: 0, open: o.pBoca || 0 }), armR: o.pBraco || { to: [104, -140] }, armL: { to: [-100, -140] } }).tudo;
    s += fig({ x: 1180 + k * 0.5, y: 1000, s: 1.05, c: JESUS, t, flip: !!o.jVira, noShadow: true, walk: andam ? t * 6 + 2 : null, face: { look: [o.jVira ? 0.85 : 0.8, 0.05], blink: piscar(t, 3), curve: 0.05, open: o.jBoca || 0 }, armR: o.jBraco || { to: [104, -140] }, armL: { to: [-100, -140] } }).tudo;
    return { fundo, s, k };
  }
  function scQuantoAEle(t) {
    const olha = t > T.olhou147 - 0.2;
    const ap = E.out(pt(t, T.ele147 - 0.4, T.ele147));
    const { fundo, s, k } = andando(t, { olhaTras: olha, pBoca: 0.35 * bocaDe(t, 147) * (t > T.olhou147 + 1 ? 1 : 0), pBraco: { to: L2([104, -140], [250, -230], ap), hand: 'point' } });
    return O_(V2(fundo, s, 860 + k * 0.5, 620, 1.1, 0, 0, 0.35), { vig: 1.35 });
  }
  function scImporta(t) {
    const fala = t < at(149);
    const { fundo, s, k } = andando(t, { andam: 0, jVira: true, jBoca: 0.32 * bocaDe(t, fala ? 148 : 149), jBraco: fala ? { to: L2([104, -140], [240, -262], E.inOut(pt(t, at(148) + 0.2, at(148) + 0.7))), hand: 'open' } : { to: L2([240, -262], [245, -275], E.inOut(pt(t, T.siga149 - 0.3, T.siga149))), hand: 'point' } });
    const z = fala ? lerp(1.3, 1.4, pt(t, at(148), at(149))) : 1.85 + empurra(t, T.siga149, 0.06);
    return O_(V2(fundo, s, fala ? 1020 : 1180, fala ? 600 : 1000 - 398 * 1.05 + 40, z, 0, 0, 0.35), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 150. Pentecostes (Atos 2:14): Pedro fala em alta voz à multidão
  function scPentecostes(t) {
    const fundo = ceu('dia', t, { yMax: 560 }) + sil(city(960, 620, 1.6, t), { op: 0.25, rim: 'pnRimF', dx: 0, dy: 0 });
    let s = `<path d="M -700 620 L 2620 620 L 2620 1600 L -700 1600 Z" fill="#C9B08A" ${stk(5)}/>`;
    for (let i = 0; i < 4; i++) s += `<rect x="${760 - i * 60}" y="${620 + i * 40}" width="${400 + i * 120}" height="40" fill="${shade('#D8C3A0', 1 - i * 0.05)}" ${stk(5)}/>`;
    const fala = E.out(pt(t, T.levantou - 0.2, T.levantou + 0.3));
    s += figPedro({ x: 960, y: 640, s: 0.8, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.3], lid: 0, curve: 0.2, brow: [[0.4, 0.2], [0.4, 0.2]], open: 0.4 * bocaDe(t, 150) * fala }), armR: { to: L2([104, -140], [200, -380], fala), hand: 'open' }, armL: { to: L2([-100, -140], [-180, -260], fala), hand: 'open' } }).tudo;
    s += multidao(t, { x0: -300, x1: 2220, y0: 900, y1: 1220, fileiras: 3, n: 11, s0: 0.7, s1: 1.2, c: POVO, seed: 150, bracos: 0.15, olhar: 0 });
    const [cx, cy, z] = cmv(t, at(150), T.multidao, [960, 470, 1.6], [960, 640, 1.0]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 151. cerca de três mil batizados (Atos 2:41)
  function scBatismo(t) {
    const fundo = ceu('dia', t, { yMax: 560 }) + montanhas(t, { y: 600, hora: 'dia', alto: 0.4 });
    let s = `<path d="M -700 600 L 2620 600 L 2620 760 L -700 760 Z" fill="#B8A07A" ${stk(5)}/>`;
    s += multidao(t, { x0: -300, x1: 2220, y0: 660, y1: 740, fileiras: 2, n: 14, s0: 0.35, s1: 0.45, c: POVO, seed: 151, bracos: 0.3 });
    let gente = '';
    [[500, 3], [800, 6], [1100, 1], [1400, 7]].forEach(([x, i], j) => { const dip = pulso(t, at(151) + 0.4 + j * 0.8, 0.9); gente += fig({ x, y: 1120 + 160 * dip, s: 0.9, c: POVO(i), t, noShadow: true, face: { look: [0, 0.2], blink: piscar(t, i), curve: 0.4 }, armL: { to: [-60, -230], hand: 'mitt', front: true }, armR: { to: [60, -230], hand: 'mitt', front: true } }).tudo; });
    s += gente + `<rect x="-700" y="900" width="3320" height="700" fill="#4C8FB8" opacity="0.88"/><path d="M -700 900 Q 0 885 700 900 T 2100 900 T 2620 900" stroke="#EEF8FF" stroke-width="8" fill="none"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M ${-600 + i * 400 + ((t * 40) % 400)} ${960 + (i % 3) * 60} q 40 -10 80 0" stroke="#EEF8FF" stroke-width="5" fill="none" opacity="0.6"/>`;
    return O_(V2(fundo, s, 960, 640, lerp(1.0, 1.1, pt(t, at(151), at(152))), 0, 0, 0.35), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 152-153. "Jesus não perguntou por que Pedro caiu. Perguntou se Pedro o amava."
  function scNaoPerguntou(t) {
    const { fundo, s } = fogoPraia(t, { j: { open: t >= at(153) ? 0.25 * bocaDe(t, 153) : 0 }, p: { look: [0.85, 0.1], lid: 0.1, curve: 0.1 } });
    const [cx, cy, z] = t < at(153) ? cmv(t, at(152), at(153), [960, 640, 1.0], [960, 640, 1.06]) : cmv(t, at(153), at(154), [970, 980 + 140 - 398, 1.35], [970, 980 + 140 - 398, 1.42]);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 154. "E depois disse: siga-me." Os dois andando pela praia ao sol
  function scCaminham(t) {
    const { fundo, chao } = praiaCena(t, 'aurora', { solX: 1300, solY: 440 });
    const anda = (t - at(154)) * 0.9, px = (k) => 900 + 70 * k + 30 * anda;
    let s = chao;
    for (let i = 0; i < 9; i++) { const x = 640 + i * 34 + 18 * anda * (i / 9), y = 842 + (i % 2) * 8; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="10" ry="4.5" fill="#A88A6A" opacity="${r3(0.5 - i * 0.03)}"/>`; }
    s += costas({ x: px(3), y: 840, s: 0.42, c: JESUS, t, noShadow: true, walk: anda * 6 }).tudo + costas({ x: px(0), y: 850, s: 0.43, c: PEDRO, t, noShadow: true, walk: anda * 6 + 1.3 }).tudo;
    s += `<g style="mix-blend-mode:screen">${brilho(1300, 440, 900, 0.35, 'jzGlow')}</g>`;
    return O_(V2(fundo, s, 1000, 600, lerp(1.15, 1.05, pt(t, at(154), at(155))), 0, 0, 0.35), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 155. a pessoa de hoje: "...essa ainda é a palavra dele pra você: siga-me."
  function scHoje(t) {
    const luz = E.out(pt(t, T.siga155 - 0.4, T.siga155 + 0.6)), ouve = E.inOut(pt(t, T.palavra155 - 0.3, T.siga155));
    let s = salaHoje(t, { noite: 1 - 0.5 * luz });
    s += `<path d="M 1280 160 L 1700 160 L 1300 1300 L 500 1300 Z" fill="#FFE2A8" opacity="${r3(0.35 * luz)}"/>`;
    s += fig({ x: 900, y: 900, s: 1.1, c: HOJE, t, noShadow: true, tilt: lerp(14, 0, ouve), lean: lerp(6, 0, ouve), bob: resp(t) * 2,
      face: { look: L2([0, 0.9], [0.5, -0.3], ouve), lid: lerp(0.55, 0.05, ouve), blink: piscar(t, 4), brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: lerp(-0.45, 0.1, luz), mw: 18 },
      armL: { to: [-40, -220], hand: 'mitt', front: true }, armR: { to: [40, -220], hand: 'mitt', front: true } }).tudo + calor(1100, 500, 520, 0.5 * luz);
    const [cx, cy, z] = cmv(t, at(155), T1, [960, 560, 1.05], [940, 520, 1.25]);
    return O_(olhar(s, cx, cy, z), { vig: 1.3 + 0.4 * (1 - luz) });
  }
  // ---------------------------------------------------------------- 156. "...manda pra alguém que precisa ouvir."
  function telaEnvia(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><text x="-54" y="-100" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}">Enviar para</text>`;
    ['#E0AC69', '#8D5524', '#C68B59', '#D7A577'].forEach((cor, i) => { const y = -70 + i * 44, k = E.out(prog(lt, 0.1 + i * 0.12, 0.4 + i * 0.12)), sel = i === 1 && lt > 1.0;
      g += `<g opacity="${r3(k)}"><rect x="-56" y="${y}" width="112" height="36" rx="10" fill="${sel ? '#DCEBFF' : '#FFFFFF'}" stroke="#D9D3C8" stroke-width="2"/><circle cx="-38" cy="${y + 18}" r="11" fill="${cor}"/><rect x="-20" y="${y + 13}" width="${46 + (i % 2) * 10}" height="8" rx="4" fill="#B9B2A6"/>` +
        `<circle cx="40" cy="${y + 18}" r="9" fill="${sel ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/></g>`; });
    const env = E.out(prog(lt, 1.3, 1.6));
    g += `<g opacity="${r3(env)}"><rect x="-40" y="104" width="80" height="16" rx="8" fill="${C.b500}"/><path d="M -8 108 l 16 4 l -16 4 z" fill="#FFFFFF"/></g>`;
    return g;
  }
  function scEnvia(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaEnvia(t, T.manda - 0.6));
    const voa = pt(t, T.ouvir - 0.2, at(157));
    if (voa > 0 && voa < 1) s += G(lerp(1150, 1900, E.in(voa)), lerp(380, 60, E.in(voa)), 1.4, `<path d="M -40 0 L 40 -24 L 10 30 L 0 6 Z" fill="#FFFFFF" ${stk(5)}/><path d="M 0 6 L 40 -24" stroke="${OL}" stroke-width="4"/>`, -20);
    return O_(cam(s, 960, 520, 1 + 0.05 * pt(t, at(156), at(157))), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 157. o app: "...o PregaAI monta um plano de leitura sob medida pra você."
  function scApp(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T.pregaai - 0.1));
    return O_(cam(s, 960, 520, 1 + 0.06 * pt(t, at(157), T1)), { vig: 1.1 });
  }

  const cenas = [
    { a: T0, b: at(107), f: scRebobina, ref: null, cut: true },
    { a: at(107), b: at(108), f: scPergunta, ref: null, cut: true },
    { a: at(108), b: at(109), f: scJardim, ref: [[seg(108), 'Mateus 26:41']], cut: true },
    { a: at(109), b: at(113), f: scResposta, ref: null, cut: true },
    { a: at(113), b: at(115), f: scNegar, ref: [[seg(113), 'Mateus 16:24']], cut: true, dark: true },
    { a: at(115), b: at(116), f: scAmanhece, ref: null, cut: true },
    { a: at(116), b: at(117), f: scTumulo, ref: [[seg(116), 'Marcos 16:7']], cut: true },
    { a: at(117), b: at(119), f: scNome, ref: null, cut: true },
    { a: at(119), b: at(120), f: scPescar, ref: [[seg(119), 'João 21:3']], cut: true },
    { a: at(120), b: at(121), f: scNoiteMar, ref: null, cut: true },
    { a: at(121), b: at(123), f: scRede, ref: [[seg(121), 'João 21:4-6']], cut: true },
    { a: at(123), b: at(124), f: scSalto, ref: [[seg(123), 'João 21:7']], cut: true },
    { a: at(124), b: at(125), f: scBrasas, ref: [[seg(124), 'João 21:9']], cut: true },
    { a: at(125), b: at(126), f: scLivro, ref: [[seg(125), 'João 18:18; 21:9']], cut: true, dark: true },
    { a: at(126), b: at(128), f: scDuas, ref: null, cut: true },
    { a: at(128), b: at(132), f: scPerguntas, ref: [[seg(128), 'João 21:15-17']], cut: true },
    { a: at(132), b: at(134), f: scMagoado, ref: null, cut: true },
    { a: at(134), b: at(136), f: scTres, ref: null, cut: true, dark: true },
    { a: at(136), b: at(137), f: scOvelhas, ref: [[seg(136), 'João 21:17']], cut: true },
    { a: at(137), b: at(138), f: scJovem, ref: [[seg(137), 'João 21:18']], cut: true },
    { a: at(138), b: at(139), f: scVelho, ref: null, cut: true },
    { a: at(139), b: at(140), f: scGlorifica, ref: [[seg(139), 'João 21:19']], cut: true },
    { a: at(140), b: at(144), f: scPromessa, ref: null, cut: true, dark: true },
    { a: at(144), b: at(145), f: scSigaMe, ref: [[seg(144), 'João 21:19']], cut: true },
    { a: at(145), b: at(147), f: scJantar, ref: [[seg(145), 'João 13:36']], cut: true },
    { a: at(147), b: at(148), f: scQuantoAEle, ref: [[seg(147), 'João 21:21-22']], cut: true },
    { a: at(148), b: at(150), f: scImporta, ref: null, cut: true },
    { a: at(150), b: at(151), f: scPentecostes, ref: [[seg(150), 'Atos 2:14']], cut: true },
    { a: at(151), b: at(152), f: scBatismo, ref: [[seg(151), 'Atos 2:41']], cut: true },
    { a: at(152), b: at(154), f: scNaoPerguntou, ref: null, cut: true },
    { a: at(154), b: at(155), f: scCaminham, ref: null, cut: true },
    { a: at(155), b: at(156), f: scHoje, ref: null, cut: true },
    { a: at(156), b: at(157), f: scEnvia, ref: null, cut: true },
    { a: at(157), b: T1, f: scApp, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.05, 'sugada', 0.4], [T0 + 0.1, 'projetor', 0.35, 1.5], [at(106) + 1.5, 'toque', 0.4],
    [at(107) - 0.05, 'whoosh2', 0.3], [T.negou107 - 0.1, 'baque', 0.4],
    [at(108) - 0.05, 'whoosh2', 0.4], [at(108), 'projetor', 0.3, at(113) - at(108)], [T.o108, 'whoosh2', 0.3],
    [at(109), 'whoosh2', 0.35], [T.jurou - 0.1, 'whoosh2', 0.35], [T.lutou - 0.1, 'espada', 0.4], [at(111), 'whoosh2', 0.35], [T.dormiu - 0.15, 'whoosh2', 0.35], [at(112), 'whoosh2', 0.35], [T.diante - 0.1, 'whoosh2', 0.35],
    [at(113) - 0.05, 'whoosh2', 0.3], [T.negar113, 'marca', 0.45], [T.si, 'marca', 0.45], [T.negou114, 'corte', 0.45], [T.jesus114, 'tambor', 0.5],
    [at(115) - 0.1, 'whoosh2', 0.3], [at(115), 'passaros', 0.25], [at(115), 'brisa', 0.25, at(116) - at(115)],
    [at(116) - 0.1, 'whoosh2', 0.3], [at(116), 'brisa', 0.2, at(117) - at(116)], [T.vao, 'ceu_abre', 0.3], [T.pedro116, 'sino_grave', 0.35],
    [at(117) - 0.1, 'whoosh2', 0.3], [T.pedro117 - 0.1, 'ceu_abre', 0.4], [T.nome, 'coracao', 0.35],
    [at(119) - 0.1, 'whoosh2', 0.3], [at(119), 'ondas', 0.3, at(121) - at(119)],
    [at(120) - 0.1, 'whoosh2', 0.3], [at(120), 'agua', 0.2, at(121) - at(120)],
    [at(121) - 0.1, 'whoosh2', 0.3], [at(121), 'passaros', 0.25], [at(121), 'ondas', 0.25, at(124) - at(121)], [T.lancar, 'pano', 0.35], [T.direito, 'agua', 0.3], [T.encheu - 0.2, 'agua', 0.45], [T.encheu, 'baque', 0.3],
    [T.senhor123, 'toque', 0.35], [T.jogou - 0.15, 'whoosh2', 0.45], [T.mar, 'agua', 0.6],
    [at(124) - 0.1, 'whoosh2', 0.3], [at(124), 'brasas', 0.35, at(125) - at(124)], [at(124), 'fogo', 0.2, at(125) - at(124)],
    [at(125) - 0.05, 'pergaminho', 0.4], [T.fogueira125, 'marca', 0.45], [T.duas125, 'marca', 0.5],
    [at(126) - 0.05, 'whoosh2', 0.4], [at(126), 'fogo', 0.25, at(128) - at(126)], [at(127) - 0.2, 'whoosh2', 0.4],
    [at(128) - 0.1, 'whoosh2', 0.3], [at(128), 'ondas', 0.2, at(134) - at(128)], [at(128), 'brasas', 0.3, at(134) - at(128)],
    [at(129), 'marca', 0.45], [at(130), 'marca', 0.5], [at(131), 'marca', 0.55], [at(132) - 0.05, 'whoosh2', 0.3], [T.magoado, 'coracao', 0.35],
    [at(134) - 0.05, 'whoosh2', 0.3], [T.tres134, 'tambor', 0.45], [T.tres135, 'tambor', 0.45],
    [at(136) - 0.1, 'whoosh2', 0.3], [T.ovelhas - 0.05, 'whoosh2', 0.35], [T.ovelhas + 0.1, 'ovelha', 0.35],
    [at(137) - 0.05, 'whoosh2', 0.35], [at(137), 'passaros', 0.25], [T.vestia, 'pano', 0.35], [T.vestia + 0.6, 'passos_terra', 0.3],
    [at(138) - 0.1, 'whoosh2', 0.3], [at(138), 'vento_a', 0.25, at(140) - at(138)], [T.estendera, 'pano', 0.3], [T.vestira, 'pano', 0.35], [T.levara, 'passos_terra', 0.25],
    [at(139) - 0.1, 'whoosh2', 0.3], [T.glorificar, 'ceu_abre', 0.4],
    [at(140) - 0.05, 'whoosh2', 0.3], [T.promessa, 'marca', 0.5], [at(141) - 0.05, 'whoosh2', 0.4], [at(141), 'projetor', 0.3, at(142) - at(141)],
    [at(142) - 0.05, 'whoosh2', 0.3], [T.cumpriu, 'corte', 0.45], [T.cumprir - 0.1, 'ceu_abre', 0.45], [T.cumprir + 0.1, 'sino_grave', 0.35],
    [at(144) - 0.1, 'whoosh2', 0.3], [at(144), 'ondas', 0.2, at(145) - at(144)], [T.siga144, 'toque', 0.35],
    [at(145) - 0.05, 'whoosh2', 0.4], [at(145), 'projetor', 0.3, at(147) - at(145)],
    [at(147) - 0.05, 'whoosh2', 0.4], [at(147), 'ondas', 0.2, at(150) - at(147)], [at(147), 'passos_terra', 0.25], [T.siga149, 'toque', 0.4],
    [at(150) - 0.1, 'whoosh2', 0.35], [at(150), 'multidao', 0.3, at(151) - at(150)], [T.voz, 'riser', 0.3],
    [at(151) - 0.1, 'whoosh2', 0.3], [at(151), 'agua', 0.3], [at(151) + 1.2, 'agua', 0.25], [at(151), 'festa', 0.15, at(152) - at(151)],
    [at(152) - 0.1, 'whoosh2', 0.3], [at(152), 'brasas', 0.25, at(154) - at(152)], [at(153) - 0.05, 'whoosh2', 0.25],
    [at(154) - 0.1, 'whoosh2', 0.3], [at(154), 'passaros', 0.25], [at(154), 'ondas', 0.2, at(155) - at(154)],
    [at(155) - 0.1, 'whoosh2', 0.3], [T.siga155 - 0.3, 'ceu_abre', 0.45],
    [at(156) - 0.1, 'whoosh2', 0.3], [T.manda + 0.4, 'toque', 0.35], [T.ouvir - 0.2, 'whoosh2', 0.4], [T.ouvir, 'notificacao', 0.35],
    [at(157) - 0.05, 'whoosh2', 0.3], [T.pregaai, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T.pregaai + 1.1 + i * 0.35, 'toque', 0.28]),
  ];
  return { cenas, som };
})();
