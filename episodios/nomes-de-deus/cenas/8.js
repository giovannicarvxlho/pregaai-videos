// Bloco 8: o 5º nome, "O Senhor é Paz" (parte 8 do roteiro, frases 56 a 68; Juízes 6:1-24). De LIMITES[7] a LIMITES[8].
// Planos: o tanque de prensar uvas no meio do campo, e uma cabeça que espia da borda (o esconderijo); os midianitas
// passando no alto do morro, em silhueta; o povo nas cavernas (plano curto); Gideão malhando trigo dentro do tanque; a
// câmera afasta e ele espia por cima da borda; o Anjo do Senhor aparece sentado debaixo da grande árvore; "poderoso
// guerreiro" por cima do ombro de Gideão; o rosto dele (a ironia) e o plano de cima, pequeno no buraco; a queixa (os
// braços abertos, depois a cabeça baixa); "eu sou o menor" (a câmera sobe e ele encolhe no quadro); "Eu estarei com
// você" (o brilho do anjo pulsa); a carne e os pães sobre a rocha, o anjo toca com a ponta da vara e o fogo sobe da
// rocha; o anjo some; o medo de Gideão ("face a face"); a voz do céu ("Paz seja com você"); o altar subindo pedra por
// pedra; o cartão do 5º nome; o altar pronto ao entardecer.
const BLOCO_8 = (() => {
  const A0 = LIMITES[7], A1 = LIMITES[8];
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escuro = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');

  // ------------------------------------------------------------------ tempos
  const T = {
    esc: pw(56, 'esconderijo'), mid: pw(57, 'midianitas'), inv: pw(57, 'invadiram'), povo: pw(57, 'o'), cav: pw(57, 'cavernas'),
    gid: pw(58, 'Gideão'), malha: pw(58, 'malhando'), dentro: pw(58, 'dentro'), esconder: pw(58, 'esconder'),
    aparece: pw(59, 'aparece'), diz: pw(59, 'diz'), fala59: wtn(59, 'o', 2, -0.04), guerreiro: pw(59, 'guerreiro'),
    pra60: pw(60, 'pra'), escond60: pw(60, 'escondidas'),
    se61: pw(61, 'se'), porque: pw(61, 'por'), aband: wtn(61, 'o', 3, -0.04), abandonou: pw(61, 'abandonou'),
    menor: pw(62, 'menor'), eu63: pw(63, 'eu'), sinal: pw(64, 'sinal'), e64: pw(64, 'e'), fogo: pw(64, 'fogo'),
    entendeu: pw(65, 'entendeu'), vi: pw(65, 'vi'), face: pw(65, 'face'),
    paz: pw(66, 'paz', -0.2), nao: pw(66, 'não'), voce2: wtn(66, 'você', 2, -0.04),
    construiu: pw(67, 'construiu'), nome: pw(67, 'nome'), um68: pw(68, 'um'), altar68: pw(68, 'altar'),
  };

  // ------------------------------------------------------------------ peças deste bloco
  // o pau de malhar trigo (cabo em (0, 0), ponta para cima)
  const pau = (rot = 0) => `<g transform="rotate(${f1(rot)})"><line x1="0" y1="40" x2="0" y2="-230" ${stk(18)}/><line x1="0" y1="40" x2="0" y2="-230" stroke="#9A6A3E" stroke-width="10" stroke-linecap="round"/></g>`;
  // a lança dos midianitas
  const lanca = (rot = 0) => `<g transform="rotate(${f1(rot)})"><line x1="0" y1="120" x2="0" y2="-300" ${stk(13)}/><line x1="0" y1="120" x2="0" y2="-300" stroke="#6B4A33" stroke-width="6" stroke-linecap="round"/><path d="M -12 -296 L 0 -350 L 12 -296 Z" fill="#B8BCC4" ${stk(4)}/></g>`;
  // feixe de trigo (base em (0, 0))
  function feixe(x, y, s, t) {
    let g = '';
    for (let i = -5; i <= 5; i++) { const a = i * 6 + Math.sin(t * 1.5 + i) * 1.5, L = 150 - Math.abs(i) * 6; g += `<g transform="rotate(${f1(a)})"><line x1="0" y1="0" x2="0" y2="${-L}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="${-L}" stroke="#D9B85A" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="${-L - 14}" rx="8" ry="20" fill="#E8C66A" ${stk(3.5)}/></g>`; }
    g += `<rect x="-30" y="-60" width="60" height="14" rx="6" fill="#8A6A3A" ${stk(4)}/>`;
    return G(x, y, s, g);
  }
  // palha que voa a cada batida (tb: instante da batida; em (x, y))
  function palha(t, x, y, tb, seed) {
    const p = prog(t, tb, tb + 0.7);
    if (p <= 0 || p >= 1) return '';
    const r = rng(seed);
    let g = '';
    for (let i = 0; i < 9; i++) { const vx = (r() - 0.5) * 260, vy = -120 - r() * 200, px = x + vx * p, py = y + vy * p + 260 * p * p; g += `<path d="M ${f1(px)} ${f1(py)} l ${f1(8 + r() * 8)} ${f1(-4 - r() * 6)}" stroke="#E8C66A" stroke-width="5" stroke-linecap="round" opacity="${r3(1 - p)}"/>`; }
    return g;
  }
  // as batidas do pau: período fixo; bate(t) devolve a fase do braço (0 em cima, 1 batendo) e o instante da última batida
  const PER = 0.62;
  const bate = (t, t0) => { const u = Math.max(0, (t - t0) / PER), fr = u - Math.floor(u); return { k: fr < 0.68 ? 1 - E.inOut(fr / 0.68) : E.in((fr - 0.68) / 0.32), tb: t0 + Math.floor(u) * PER }; };
  // braço que malha: k = 0 (pau no alto) a 1 (pau no chão)
  const malhaBraco = (k) => ({ to: L2([175, -440], [215, -190], k), hand: 'fist', front: true, prop: naMao(pau(), lerp(-20, 10, k), 1) });
  // Gideão dentro do tanque: o fundo do tanque, ele e a borda da frente. o: as opções do fig (sem x, y, s, c). Pés em
  // y + 190·s (a borda da frente cobre da cintura para baixo).
  const PES = 190;
  function noTanque(t, x, y, s, sg, o = {}, extra = '') {
    const L = lagar(x, y, s, t), dx = o.dx || 0;
    const g = (o.costas ? costas : fig)({ t, c: GIDEAO, ...o, x: x + dx, y: y + PES * s, s: sg, noShadow: true });
    const id = 'nd8Tq' + (UID++);
    return L.fundo + `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + y + 200 * s)}"/></clipPath><g clip-path="url(#${id})">${g.tudo + extra}</g>` + L.frente;
  }
  // o campo onde fica o tanque: deserto (dia ou tarde) com a grande árvore
  function campo(t, hora = 'dia', o = {}) {
    let s = deserto(t, { hora, y: 560, seed: 66, solX: o.solX ?? 1600, solY: o.solY ?? 200, tufos: true });
    if (o.arvore !== false) s += arvore(o.ax ?? 1560, o.ay ?? 760, o.as ?? 0.85, t);
    return s;
  }
  // rosto de Gideão: medo
  const medo = (t, k = 1, o = {}) => ({ blink: piscar(t, 0.6), wide: 0.5 * k, brow: [[-0.5 * k, 0.6 * k], [-0.5 * k, 0.6 * k]], curve: -0.4 * k, sweat: 0.6 * k, ...o });
  const aflito = (t, o = {}) => ({ blink: piscar(t, 0.6), brow: [[-0.6, 0.4], [-0.6, 0.4]], curve: -0.35, ...o });

  // ------------------------------------------------------------------ 56. "O quinto nome nasce num esconderijo."
  // O campo de dia, o tanque no meio; a câmera aproxima devagar e, em "esconderijo", uma cabeça espia por cima da borda.
  const TQ = { x: 760, y: 820, s: 1.0 };
  function scEsconderijo(t) {
    const t0 = A0, sob = Math.sin(PI * clamp(prog(t, T.esc - 0.2, T.esc + 1.0))) ;
    let s = campo(t, 'dia');
    s += feixe(TQ.x + 330, TQ.y + 40, 0.7, t);
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.78, { dx: -40, hy: 0, face: { look: [-0.8, -0.2], blink: piscar(t, 1.1), brow: [[-0.4, 0.5], [-0.4, 0.5]] }, bob: lerp(260, 10, sob) });
    const z = kf(t, [[t0, 1.0], [T.esc, 1.3], [at(57), 1.4]]);
    return quadro(olhar(s, lerp(1080, TQ.x + 40, E.inOut(prog(t, t0, T.esc))), lerp(560, 700, prog(t, t0, at(57))), z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ 57. os midianitas e as cavernas
  // No alto do morro, contra o céu do entardecer, os midianitas passam em fila, em silhueta, com lanças. A câmera
  // acompanha; em "invadiram" ela treme de leve e aproxima.
  function scMidia(t) {
    const t0 = at(57);
    let s = ceu('sangue', t, { solX: 1500, solY: 520 }) + montanhas(t, { hora: 'tarde', y: 640, alto: 0.5, seed: 70 });
    s += `<path d="M -700 1500 L -700 760 Q 300 600 1100 640 Q 1800 680 2700 600 L 2700 1500 Z" fill="#3A2A2A" ${stk(6)}/>`;
    let g = '';
    for (let i = 0; i < 8; i++) {
      const x = -300 + i * 300 + (t - t0) * 140, y = 660 + Math.sin(x * 0.003) * 20 - (x > 1100 ? (x - 1100) * 0.02 : (1100 - x) * 0.04) * 0.3;
      const f = fig({ x, y: 650 + (i % 2) * 18, s: 0.62, c: GUERREIRO(i), t, walk: (t - t0) * 6.5 + i, lean: 4,
        armR: { to: [96, -200], hand: 'fist', prop: naMao(lanca(), -100 + (i % 3) * 8, 0.9), front: true } });
      g += sil(f.tudo, { op: 0.92, rim: 'pnRimQ', dx: 4, dy: -3 });
    }
    s += g + `<rect x="-700" y="720" width="3400" height="800" fill="#2A1E1E"/><path d="M -700 724 Q 300 690 1100 716 Q 1800 740 2700 700" fill="none" stroke="#1A1212" stroke-width="10"/>`;
    const [tx, ty] = tremor(t, T.inv, 6, 0.4);
    const z = kf(t, [[t0, 1.0], [T.inv, 1.08], [T.povo, 1.18]]);
    return quadro(olhar(s, lerp(760, 1180, prog(t, t0, T.povo)), 540, z, tx, ty), { vig: 1.4 });
  }
  // A encosta de pedra com três bocas de caverna; dentro, rostos do povo no escuro, olhando para fora. Plano curto,
  // afastando.
  function scCavernas(t) {
    const t0 = T.povo;
    let s = ceu('dia', t) + `<path d="M -700 1500 L -700 120 Q 200 40 960 90 Q 1700 30 2700 140 L 2700 1500 Z" fill="#A88A6A" ${stk(7)}/>`;
    const r = rng(71);
    for (let i = 0; i < 14; i++) { const x = -500 + r() * 2900, y = 180 + r() * 900; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(30 + r() * 40)} ${f1(10 + r() * 20)} ${f1(60 + r() * 60)} 0" fill="none" stroke="#7A6248" stroke-width="6" stroke-linecap="round"/>`; }
    const bocas = [[420, 520, 230, 200], [1060, 640, 260, 230], [1660, 470, 210, 190]];
    bocas.forEach(([bx, by, rw, rh], i) => {
      const id = 'nd8Cv' + i + '_' + (UID++);
      const d = `M ${bx - rw} ${by + rh * 0.4} Q ${bx - rw} ${by - rh} ${bx} ${by - rh} Q ${bx + rw} ${by - rh} ${bx + rw} ${by + rh * 0.4} Z`;
      s += `<path d="${d}" fill="#1A1210" ${stk(8)}/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`;
      [[-0.45, 0], [0.1, 1], [0.55, 2]].slice(0, i === 1 ? 3 : 2).forEach(([u, j]) => {
        const f = fig({ x: bx + u * rw, y: by + rh * 0.95, s: 0.42, c: POVO(i * 3 + j), t, bob: Math.sin(t * 1.3 + j) * 2, face: { look: [u < 0 ? 0.6 : -0.6, 0], blink: piscar(t, i + j * 0.7), brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.25 } });
        s += sil(f.tudo, { op: 0.45, rim: 'pnRimQ', dx: 2, dy: -2, rimOp: 0.4 });
      });
      s += `<rect x="${bx - rw}" y="${by - rh}" width="${rw * 2}" height="${rh * 2}" fill="#000" opacity="0.25"/></g>`;
      s += `<path d="M ${bx - rw - 30} ${by + rh * 0.4} Q ${bx} ${by + rh * 0.6} ${bx + rw + 30} ${by + rh * 0.4} L ${bx + rw + 40} ${by + rh * 0.4 + 40} Q ${bx} ${by + rh * 0.7 + 40} ${bx - rw - 40} ${by + rh * 0.4 + 40} Z" fill="#9A7C5E" ${stk(7)}/>`;
    });
    const z = lerp(1.35, 1.05, E.out(prog(t, t0, at(58))));
    return quadro(olhar(s, lerp(1060, 1000, prog(t, t0, at(58))), 520, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 58. Gideão malhando trigo dentro do tanque
  // Plano médio: ele bate o trigo com o pau, a palha voa; corte em "dentro": a câmera afasta e mostra o tanque inteiro;
  // em "esconder" ele para e espia por cima da borda, olhando para os lados.
  function scMalha(t) {
    const t0 = at(58), b = bate(t, t0 + 0.1);
    let s = campo(t, 'dia');
    const pal = palha(t, TQ.x + 150, TQ.y + 40, b.tb, Math.floor(b.tb * 10)) + palha(t, TQ.x + 150, TQ.y + 40, b.tb - PER, Math.floor(b.tb * 10) - 7);
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { lean: lerp(-2, 6, b.k), face: { look: [0.6, 0.6], blink: piscar(t, 0.4), brow: [[0.2, 0.2], [0.2, 0.2]], curve: -0.1 }, armR: malhaBraco(b.k), armL: { to: [-120, -190], hand: 'mitt' } }, pal);
    const z = lerp(1.6, 1.75, prog(t, t0, T.dentro)) + 0.015 * b.k;
    return quadro(olhar(s, TQ.x + 60, TQ.y - 200, z), { vig: 1.1 });
  }
  function scTanque(t) {
    const t0 = T.dentro, para = E.inOut(prog(t, T.esconder - 0.3, T.esconder + 0.2)), b = bate(t, at(58) + 0.1);
    const k = para > 0 ? lerp(b.k, 0.55, para) : b.k;
    let s = campo(t, 'dia');
    const pal = para < 0.5 ? palha(t, TQ.x + 150, TQ.y + 40, b.tb, Math.floor(b.tb * 10)) : '';
    // espia: olha para a esquerda, depois para a direita, e encolhe um pouco
    const olha = kf(t, [[T.esconder, 0.6], [T.esconder + 0.4, -0.9], [T.esconder + 1.1, -0.9], [T.esconder + 1.5, 0.9]]);
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 30 * para, lean: lerp(-2, 6, k) - 4 * para, face: { look: [olha, para > 0 ? -0.2 : 0.6], blink: piscar(t, 0.4), wide: 0.3 * para, brow: [[-0.4 * para, 0.4 * para], [-0.4 * para, 0.4 * para]], curve: -0.2 }, armR: malhaBraco(k), armL: { to: [-120, -190], hand: 'mitt' } }, pal);
    s += feixe(TQ.x + 330, TQ.y + 40, 0.7, t);
    const z = kf(t, [[t0, 1.45], [t0 + 0.9, 1.05, E.out], [T.esconder, 1.08], [at(59), 1.2]]);
    return quadro(olhar(s, lerp(TQ.x + 120, TQ.x + 80, prog(t, t0, at(59))), lerp(600, 640, prog(t, t0, at(59))), z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ 59. o Anjo do Senhor debaixo da árvore
  // Plano aberto: o tanque à esquerda e a grande árvore à direita; em "aparece" o anjo surge sentado debaixo dela, e
  // Gideão vira a cabeça. A câmera vai do tanque até a árvore.
  const AR = { x: 1560, y: 760, s: 0.85 }, AN = { x: 1560, y: 770, s: 0.62 };
  function scAparece(t) {
    const t0 = at(59), ap = E.out(prog(t, T.aparece - 0.1, T.aparece + 0.7)), vira = E.inOut(prog(t, T.aparece + 0.2, T.aparece + 0.7));
    let s = campo(t, 'dia', { arvore: false }) + arvore(AR.x, AR.y, AR.s, t);
    s += anjo(AN.x, AN.y, AN.s, t, { sentado: true, op: ap });
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 30, lean: 2, face: { look: [lerp(-0.9, 0.9, vira), -0.2], blink: piscar(t, 0.4), wide: 0.4 * vira, brow: [[-0.3, 0.5 * vira], [-0.3, 0.5 * vira]], curve: -0.1, open: 0.2 * vira, mouth: 'o' }, armR: malhaBraco(0.55), armL: { to: [-120, -190], hand: 'mitt' } });
    const cx = kf(t, [[t0, 900], [T.aparece, 1000], [T.diz + 0.4, 1250]]), z = kf(t, [[t0, 1.15], [T.aparece + 0.3, 1.0], [at(60), 1.08]]);
    return quadro(olhar(s, cx, 560, z), { vig: 1.1 });
  }
  // Por cima do ombro: Gideão de costas, grande, dentro do tanque (perto da câmera), e o anjo sentado sob a árvore,
  // falando (o brilho pulsa na fala). Empurrão lento até ele.
  function conversa(t, o = {}) {
    let s = campo(t, o.hora || 'dia', { arvore: false, solX: 300, solY: 260 });
    s += arvore(1380, 720, 0.75, t) + anjo(1380, 728, 0.56, t, { sentado: true, fala: o.fala || 0 });
    s += noTanque(t, 520, 900, 1.5, 1.2, { costas: true, bob: 20, lean: -3, luz: [1, 0.6], armR: { to: [130, -170], hand: 'mitt' }, armL: { to: [-120, -170], hand: 'mitt' }, ...(o.gid || {}) });
    return s;
  }
  function scSaudacao(t) {
    const t0 = T.fala59, fala = falaEntre(t, seg(59) + 0, fim(59)) > 0 && t > t0 ? 0.5 + 0.5 * Math.sin(t * 9) : 0;
    const bateG = Math.max(0, 1 - Math.abs(t - T.guerreiro - 0.1) / 0.3);
    const s = conversa(t, { fala: fala * 0.8 + 0.5 * bateG });
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, at(60)))) + 0.04 * EZ.snap(prog(t, T.guerreiro - 0.1, T.guerreiro + 0.2));
    return quadro(olhar(s, lerp(1000, 1180, prog(t, t0, at(60))), 520, z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 60. "Poderoso guerreiro. Pra quem estava malhando trigo às escondidas."
  // O rosto de Gideão de perto, dentro do tanque: espanto; ele olha para trás (será comigo?) e leva a mão ao peito.
  // Corte em "Pra quem": de cima, ele encolhido no buraco com o trigo e o pau.
  function scIronia(t) {
    const t0 = at(60), atras = Math.sin(PI * clamp(prog(t, t0 + 0.2, t0 + 1.3))), peito = E.inOut(prog(t, t0 + 1.0, t0 + 1.4));
    let s = campo(t, 'dia');
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 20, tilt: -6 * atras, face: { look: [lerp(0.8, -1, atras), -0.1], blink: piscar(t, 0.9), wide: 0.6, brow: [[-0.3, 0.8], [-0.3, 0.8]], curve: -0.15, open: 0.25, mouth: 'o' },
      armR: { to: L2([150, -200], [30, -240], peito), hand: 'mitt', front: true }, armL: { to: [-120, -190], hand: 'mitt' } });
    const z = lerp(2.2, 2.45, prog(t, t0, T.pra60));
    return quadro(olhar(s, TQ.x - 10, TQ.y - 85, z), { vig: 1.2 });
  }
  function scEscondido(t) {
    const t0 = T.pra60;
    let s = campo(t, 'dia');
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 80, lean: 8, tilt: 10, face: { look: [-0.6, -0.4], blink: piscar(t, 0.9), wide: 0.4, brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3 }, armR: { to: [150, -170], hand: 'fist', prop: naMao(pau(), 10, 1) }, armL: { to: [-130, -160], hand: 'mitt' } }, feixe(TQ.x + 150, TQ.y + 120, 0.6, t));
    const z = kf(t, [[t0, 1.7], [t0 + 1.2, 1.2, E.out], [at(61), 1.12]]);
    return quadro(olhar(s, TQ.x, lerp(TQ.y - 120, TQ.y - 40, prog(t, t0, at(61))), z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 61. a queixa: "O Senhor nos abandonou."
  // Os dois no quadro (Gideão no tanque, o anjo sob a árvore); Gideão franze a testa. Corte em "Se": ele, mais perto,
  // fala com os braços abertos; corte em "O Senhor nos abandonou": os braços caem e a cabeça baixa.
  const GT = (t, o = {}) => noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 20, ...o });
  function scDois(t) {
    const t0 = at(61);
    let s = campo(t, 'dia', { arvore: false }) + arvore(AR.x, AR.y, AR.s, t) + anjo(AN.x, AN.y, AN.s, t, { sentado: true });
    s += GT(t, { face: { look: [0.9, -0.3], blink: piscar(t, 0.2), brow: [[0.3, 0.2], [0.3, 0.2]], curve: -0.3 }, armR: { to: [130, -170], hand: 'mitt' }, armL: { to: [-120, -190], hand: 'mitt' } });
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, T.se61)));
    return quadro(olhar(s, lerp(1150, 1080, prog(t, t0, T.se61)), 560, z), { vig: 1.1 });
  }
  function scQueixa(t) {
    const t0 = T.se61, abre = E.inOut(prog(t, t0 + 0.1, t0 + 0.6)), por = Math.sin(PI * clamp(prog(t, T.porque - 0.1, T.aband)));
    let s = campo(t, 'dia');
    s += GT(t, { lean: -3, face: { look: [0.9, -0.4], blink: piscar(t, 0.2), brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3, open: bocaDe(t, 61) },
      armR: { to: kf2(t, [[t0, [130, -170]], [t0 + 0.6, [190, -250]], [T.porque, [190, -250]], [T.porque + 0.4, [200, -300]], [T.aband, [190, -260]]]), hand: 'open' },
      armL: { to: kf2(t, [[t0, [-120, -190]], [t0 + 0.6, [-190, -250]], [T.porque + 0.4, [-200, -300]], [T.aband, [-190, -260]]]), hand: 'open' } });
    const z = lerp(1.7, 1.85, prog(t, t0, T.aband)) + 0.03 * por * abre;
    return quadro(olhar(s, TQ.x + 40, TQ.y - 90, z), { vig: 1.2 });
  }
  function scAbandonou(t) {
    const t0 = T.aband, cai = E.inOut(prog(t, T.abandonou - 0.2, T.abandonou + 0.4));
    let s = campo(t, 'dia');
    s += GT(t, { bob: 20 + 30 * cai, tilt: 8 * cai, face: { look: [lerp(0.6, 0.2, cai), lerp(-0.2, 0.9, cai)], blink: piscar(t, 0.2), brow: [[-0.7, 0.6], [-0.7, 0.6]], curve: -0.6, mw: 19, open: 0.38 * bocaDe(t, 61) },
      armR: { to: L2([190, -260], [100, -150], cai), hand: 'open' }, armL: { to: L2([-190, -260], [-100, -150], cai), hand: 'open' } });
    const z = lerp(2.15, 2.35, prog(t, t0, at(62)));
    return quadro(olhar(s, TQ.x, TQ.y - 90, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 62. "Eu sou o menor da minha família."
  // Gideão de perto, a mão no peito, falando; a câmera sobe e afasta: ele fica pequeno no buraco.
  function scMenor(t) {
    const t0 = at(62), peito = E.inOut(prog(t, t0, t0 + 0.4)), enc = E.inOut(prog(t, T.menor - 0.2, at(63)));
    let s = campo(t, 'dia');
    s += GT(t, { bob: 20 + 40 * enc, face: { look: [0.7, -0.5], blink: piscar(t, 0.8), brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.4, mw: 20, open: 0.4 * bocaDe(t, 62) },
      armR: { to: L2([130, -170], [30, -240], peito), hand: 'mitt', front: true }, armL: { to: [-120, -180], hand: 'mitt' } });
    const z = lerp(2.0, 1.05, enc), cy = lerp(TQ.y - 85, TQ.y - 60, enc);
    return quadro(olhar(s, lerp(TQ.x, TQ.x + 60, enc), cy, z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 63. "Deus não discutiu. Disse só: 'Eu estarei com você.'"
  // Por cima do ombro de Gideão: o anjo fala e o brilho dele cresce e pulsa; a câmera empurra até ele.
  function scEstarei(t) {
    const t0 = at(63), fala = t > T.eu63 - 0.05 && t < fim(63) + 0.1 ? 0.6 + 0.4 * Math.sin(t * 9) : 0;
    const s = conversa(t, { fala, gid: { tilt: 4 * E.inOut(prog(t, T.eu63, fim(63))) } });
    const z = kf(t, [[t0, 1.05], [T.eu63 - 0.2, 1.12], [at(64), 1.45, E.out]]);
    return quadro(olhar(s, lerp(1050, 1320, E.inOut(prog(t, t0, at(64)))), lerp(520, 470, prog(t, T.eu63, at(64))), z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 64-66. o sinal: a rocha, o fogo e a voz
  // Ao entardecer. A rocha com a carne e os pães em cima (Jz 6:20); o anjo de pé ao lado, com a vara; Gideão à esquerda.
  const RO = { x: 1060, y: 920, s: 0.55 }, AP = { x: 1520, y: 940, s: 0.74 }, GD = { x: 520, y: 960, s: 0.86 };
  const TOPO = [RO.x - 10, RO.y - 462 * RO.s + 10];
  function comida(op) {
    const [x, y] = TOPO;
    return OP(op, `<ellipse cx="${x}" cy="${y + 4}" rx="120" ry="16" fill="#000" opacity="0.2"/>` +
      `<path d="M ${x - 90} ${y} Q ${x - 70} ${y - 50} ${x - 20} ${y - 46} Q ${x + 10} ${y - 30} ${x} ${y} Z" fill="#A8463A" ${stk(5)}/><path d="M ${x - 70} ${y - 20} Q ${x - 50} ${y - 36} ${x - 26} ${y - 30}" fill="none" stroke="#E8B0A0" stroke-width="5" stroke-linecap="round"/>` +
      [[x + 30, y - 10], [x + 80, y - 6], [x + 55, y - 30]].map(([bx, by]) => `<ellipse cx="${bx}" cy="${by}" rx="38" ry="14" fill="#E8C68A" ${stk(5)}/><path d="M ${bx - 18} ${by - 4} q 18 -6 36 0" fill="none" stroke="#C9A060" stroke-width="3"/>`).join(''));
  }
  // a mão de luz do anjo (o braço estendido para a esquerda) e a vara que sai dela até a ponta p (0 a 1: chega à rocha)
  function anjoVara(t, br, p, op = 1) {
    const fl = Math.sin(t * 1.4) * 8, ex = -lerp(90, 250, br), ey = lerp(-470 + 230, -470 + 160, br);
    const hx = AP.x + AP.s * ex, hy = AP.y + fl * AP.s * 0.3 + AP.s * (ey + fl);
    const tx = lerp(hx - 60, TOPO[0] + 40, p), ty = lerp(hy - 140, TOPO[1] - 20, p);
    const d = `M ${f1(hx + (hx - tx) * 0.25)} ${f1(hy + (hy - ty) * 0.25)} L ${f1(tx)} ${f1(ty)}`;
    return anjo(AP.x, AP.y, AP.s, t, { braco: br, lado: -1, op }) + OP(op, `<path d="${d}" ${stk(16)}/><path d="${d}" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/>`);
  }
  function rochaCena(t, o = {}) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 31, solX: 260, solY: 380 });
    s += arvore(1900, 780, 0.8, t) + rochedo(RO.x, RO.y, RO.s, o.luz || 0);
    return s;
  }
  function scSinal(t) {
    const t0 = at(64), br = E.inOut(prog(t, T.sinal - 0.2, T.sinal + 0.4)), p = E.inOut(prog(t, T.sinal + 0.2, T.e64 + 0.1));
    let s = rochaCena(t) + comida(1) + anjoVara(t, br, p);
    s += fig({ ...GD, c: GIDEAO, t, face: { look: [0.9, -0.2], blink: piscar(t, 0.4), brow: [[-0.2, 0.4], [-0.2, 0.4]], curve: 0, open: 0 }, armR: { to: [120, -200], hand: 'mitt' }, armL: { to: [-84, -150], hand: 'mitt' } }).tudo;
    const z = lerp(1.0, 1.15, E.inOut(prog(t, t0, T.e64)));
    return quadro(olhar(s, lerp(1000, 1180, prog(t, t0, T.e64)), 620, z), { vig: 1.2 });
  }
  // o fogo: a vara toca, o fogo sobe da rocha e queima a carne e os pães; clarão, tremor; Gideão recua
  const fogoK = (t) => EZ.over(prog(t, T.fogo - 0.05, T.fogo + 0.35)) * (1 - 0.45 * prog(t, T.vi, T.paz + 1));
  function fogoRocha(t, k) {
    if (k <= 0.01) return '';
    return fogueira(TOPO[0], TOPO[1] + 10, 330 * k, 430 * k, t, 21, { halo: 1.5 }) + centelhas(TOPO[0], TOPO[1] - 120, t, 16, 4, 260, 420, k);
  }
  function scFogo(t) {
    const t0 = T.e64, fk = fogoK(t), toque = E.inOut(prog(t, t0, T.fogo - 0.05)), cai = EZ.over(prog(t, T.fogo + 0.1, T.fogo + 0.55)), [tx, ty] = tremor(t, T.fogo, 14, 0.45);
    let s = rochaCena(t, { luz: fk }) + comida(1 - prog(t, T.fogo + 0.2, T.fogo + 0.9));
    s += anjoVara(t, 1, 1 - 0.15 * (1 - toque) + 0 * toque) + fogoRocha(t, fk);
    s += fig({ ...GD, x: GD.x - 50 * cai, c: GIDEAO, t, lean: -12 * cai, tilt: -8 * cai, face: medo(t, cai, { look: [0.9, -0.4], open: 0.3 * cai, mouth: 'o', blink: 0 }),
      armR: { to: L2([120, -200], [170, -380], cai), hand: 'open' }, armL: { to: L2([-84, -150], [-160, -360], cai), hand: 'open', back: true } }).tudo;
    const z = kf(t, [[t0, 1.15], [T.fogo - 0.05, 1.22], [T.fogo + 0.6, 1.0, E.out]]);
    const clarao = t > T.fogo ? 0.4 * (1 - prog(t, T.fogo, T.fogo + 0.3)) : 0;
    return quadro(olhar(s, lerp(1150, 960, prog(t, T.fogo, at(65))), 600, z, tx, ty) + `<rect width="${W}" height="${H}" fill="#FFE2A0" opacity="${r3(clarao)}"/>`, { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 65. o anjo some; "Vi o Anjo do Senhor face a face!"
  function scSome(t) {
    const t0 = at(65), some = E.inOut(prog(t, t0 + 0.2, T.entendeu + 0.5)), olha = E.inOut(prog(t, T.entendeu, T.entendeu + 0.5)), fk = fogoK(t);
    let s = rochaCena(t, { luz: fk }) + fogoRocha(t, fk);
    if (some < 1) s += anjo(AP.x, AP.y - 40 * some, AP.s * (1 - 0.2 * some), t, { op: 1 - some, fala: 0.3 }) + brilho(AP.x, AP.y - 250, 300 * (1 - some), 0.6 * (1 - some), 'jzGlowW');
    s += fig({ ...GD, x: GD.x - 50, c: GIDEAO, t, lean: -6, face: medo(t, 0.5 + 0.5 * olha, { look: [lerp(0.5, 1, olha), -0.3], open: 0.15 + 0.2 * olha, mouth: 'o' }),
      armR: { to: [150, -230], hand: 'open' }, armL: { to: [-110, -180], hand: 'open', back: true } }).tudo;
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, T.vi)));
    return quadro(olhar(s, lerp(1000, 860, prog(t, t0, T.vi)), 600, z), { vig: 1.3 });
  }
  function scFace(t) {
    const t0 = T.vi, fk = fogoK(t), [tx, ty] = tremor(t, T.face, 6, 0.4);
    let s = rochaCena(t, { luz: fk }) + fogoRocha(t, fk);
    s += fig({ ...GD, x: GD.x - 50, c: GIDEAO, t, lean: -4, face: medo(t, 1, { look: [0.8, -0.4], open: bocaDe(t, 65), blink: 0 }),
      armR: { to: kf2(t, [[t0, [150, -230]], [t0 + 0.35, [160, -330]], [T.face, [150, -380]]]), hand: 'open' }, armL: { to: kf2(t, [[t0, [-110, -180]], [t0 + 0.35, [-150, -320]], [T.face, [-150, -370]]]), hand: 'open' } }).tudo;
    const z = kf(t, [[t0, 1.7], [T.face, 2.0], [at(66), 2.1]]);
    return quadro(olhar(s, GD.x - 30, GD.y - 330, z, tx, ty), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 66. "Ele achou que ia morrer." / "Paz seja com você!..."
  // Gideão de joelhos, encolhido, tremendo, com o fogo baixando na rocha; corte em "Paz": a luz desce do céu sobre ele,
  // pulsando a cada frase da voz; ele ergue a cabeça e o rosto se acalma em "Você não morrerá".
  function joelhos(t, o = {}) {
    const tr = o.treme || 0;
    return sentado({ x: GD.x + Math.sin(t * 40) * 3 * tr, y: GD.y, s: GD.s, c: GIDEAO, t, k: 0.75, lean: o.lean ?? 8, tilt: o.tilt ?? 10, face: o.face, armR: o.armR, armL: o.armL }).tudo;
  }
  function scMorrer(t) {
    const t0 = at(66), fk = fogoK(t), cai = E.inOut(prog(t, t0, t0 + 0.5));
    let s = rochaCena(t, { luz: fk * 0.8 }) + fogoRocha(t, fk);
    s += joelhos(t, { treme: 1, lean: 10 * cai, tilt: 14 * cai, face: medo(t, 1, { look: [0.3, 0.8], lid: 0.2, blink: piscar(t, 0.5) }),
      armR: { to: L2([150, -230], [60, -350], cai), hand: 'mitt', front: true }, armL: { to: L2([-110, -180], [-50, -360], cai), hand: 'mitt', front: true } });
    s += escuro(0.18 * prog(t, t0, T.paz), '#2A1A30');
    const z = lerp(1.35, 1.55, E.inOut(prog(t, t0, T.paz)));
    return quadro(olhar(s, lerp(GD.x + 160, GD.x + 60, prog(t, t0, T.paz)), GD.y - 220, z), { vig: 1.4 });
  }
  function scPaz(t) {
    const t0 = T.paz, fk = fogoK(t);
    const fala = [[seg(66) + 0, 0], [pw(66, 'paz'), fim(66)]].length && (t > pw(66, 'paz') - 0.05 && t < fim(66) + 0.1) ? falaEntre(t, pw(66, 'paz'), fim(66)) : 0;
    const desce = E.out(prog(t, t0, t0 + 0.6)), ergue = E.inOut(prog(t, T.nao, T.nao + 0.6)), calma = E.inOut(prog(t, T.voce2 - 0.2, T.voce2 + 0.6));
    let s = rochaCena(t, { luz: fk * 0.7 }) + fogoRocha(t, fk) + escuro(0.18, '#2A1A30');
    s += luzDoCeu(t, GD.x, { y: GD.y - 120, op: desce, fala });
    s += joelhos(t, { treme: 1 - ergue, lean: lerp(10, 2, ergue), tilt: lerp(14, -6, ergue), face: { look: [lerp(0.3, 0.1, ergue), lerp(0.8, -1, ergue)], blink: piscar(t, 0.5), wide: lerp(0.5, 0.1, calma), brow: [[lerp(-0.5, -0.1, calma), lerp(0.6, 0.2, calma)], [lerp(-0.5, -0.1, calma), lerp(0.6, 0.2, calma)]], curve: lerp(-0.4, 0.25, calma), sweat: 0.6 * (1 - calma), lid: 0.15 * calma },
      armR: { to: L2([60, -350], [90, -160], ergue), hand: 'mitt', front: ergue < 0.5 }, armL: { to: L2([-50, -360], [-90, -160], ergue), hand: 'mitt', front: ergue < 0.5 } });
    s += brilho(GD.x, GD.y - 300, 260, 0.35 * desce * (0.7 + 0.3 * fala), 'jzGlowW');
    const z = kf(t, [[t0, 1.5], [T.nao, 1.35], [at(67), 1.15]]);
    return quadro(olhar(s, GD.x + 80, lerp(GD.y - 260, GD.y - 320, prog(t, t0, at(67))), z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ 67-68. o altar "O Senhor é Paz"
  // Gideão põe as pedras uma a uma (o altar sobe); o cartão do 5º nome em "nome"; depois, o altar pronto ao
  // entardecer, Gideão ao lado, e a câmera aproxima em "altar".
  const AL = { x: 1080, y: 930, s: 1.0 };
  function cenaAltar(t, k, o = {}) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 31, solX: 1500, solY: 470 }) + arvore(1900, 780, 0.8, t) + rochedo(RO.x - 900, RO.y, RO.s, 0);
    s += altar(AL.x, AL.y, AL.s, t, { k, seed: 23 });
    return s + (o.extra || '');
  }
  function scConstroi(t) {
    const t0 = at(67), k = prog(t, T.construiu - 0.1, T.nome + 0.05), ciclo = (t - t0) * 2.4, sobe = 0.5 - 0.5 * Math.cos(ciclo * 2 * PI);
    let s = cenaAltar(t, k);
    s += fig({ x: AL.x - 330, y: AL.y + 20, s: 0.85, c: GIDEAO, t, lean: 6 + 6 * sobe, face: { look: [0.8, 0.6], blink: piscar(t, 0.3), curve: 0.1, brow: [[0.1, 0.2], [0.1, 0.2]] },
      armR: { to: L2([150, -150], [175, -250], sobe), hand: 'mitt' }, armL: { to: L2([110, -140], [140, -250], sobe), hand: 'mitt', front: true } }).tudo;
    const z = lerp(1.1, 1.22, E.inOut(prog(t, t0, T.nome)));
    return quadro(olhar(s, lerp(880, 980, prog(t, t0, T.nome)), 700, z), { vig: 1.2 });
  }
  function scCartao(t) { return nomeCard(t, T.nome, 5, { sub: 'NOME DE UM ALTAR', heb: pw(67, 'Jeová'), trad: pw(67, 'Senhor', -0.25), dur: 1.2 }); }
  function scDeNovo(t) {
    const t0 = T.um68, bt = Math.max(0, 1 - Math.abs(t - T.altar68 - 0.1) / 0.3);
    let s = cenaAltar(t, 1) + brilho(AL.x, AL.y - 160, 420, 0.3 + 0.2 * bt, 'pnLuzQ');
    s += fig({ x: AL.x - 330, y: AL.y + 20, s: 0.85, c: GIDEAO, t, face: { look: [0.8, 0.2], blink: piscar(t, 0.3), curve: 0.3, lid: 0.15 }, armR: { to: [96, -140], hand: 'mitt' }, armL: { to: [-90, -140], hand: 'mitt' } }).tudo;
    const z = kf(t, [[t0, 1.0], [T.altar68, 1.12], [A1, 1.2]]);
    return quadro(olhar(s, lerp(960, AL.x - 40, prog(t, t0, A1)), 660, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ sons
  const batidas = (a, b, t0) => { const r = []; for (let k = 0; ; k++) { const tb = t0 + k * PER + PER * 0.99; if (tb >= b) break; if (tb > a) r.push([tb, 'baque', 0.18]); } return r; };
  const som = [
    [A0, 'brisa', 0.25, at(57) - A0], [T.esc, 'whoosh2', 0.22],
    [at(57), 'passos_b', 0.4, T.povo - at(57)], [T.mid, 'trompa_a', 0.35],
    [T.povo, 'vento_a', 0.25, at(58) - T.povo],
    ...batidas(at(58), T.esconder - 0.3, at(58) + 0.1).filter((_, i) => i % 2 === 0),
    [T.esconder, 'whoosh2', 0.2],
    [T.aparece, 'ceu_abre', 0.4], [T.fala59, 'sino_grave', 0.25],
    [at(60), 'whoosh2', 0.3], [T.pra60, 'whoosh2', 0.25],
    [T.se61, 'pano', 0.25],
    [T.menor, 'whoosh2', 0.25],
    [T.eu63, 'sino_grave', 0.3],
    [at(64), 'vento_a', 0.25, T.fogo - at(64)], [T.sinal + 0.2, 'pano', 0.2], [T.fogo - 0.05, 'toque', 0.3],
    [T.fogo, 'fogo_cai', 0.7], [T.fogo + 0.05, 'baque', 0.45], [T.fogo + 0.3, 'fogo', 0.4, T.paz + 1.2 - T.fogo],
    [T.entendeu - 0.2, 'sugada', 0.35], [T.vi, 'coracao', 0.4],
    [T.paz, 'ceu_abre', 0.45],
    ...[0, 1, 2, 3, 4, 5].map((i) => [lerp(T.construiu, T.nome, i / 6), 'pedras', 0.22]),
    [T.nome + 0.3, 'carimbo', 0.45], [T.nome + 0.3, 'sino_grave', 0.3],
    [T.um68, 'brisa', 0.25, A1 - T.um68],
  ];

  return { som, cenas: [
    { a: A0, b: at(57), f: scEsconderijo, ref: null, cut: true },
    { a: at(57), b: T.povo, f: scMidia, ref: [[at(57), 'Juízes 6:1-2']], cut: true, dark: true },
    { a: T.povo, b: at(58), f: scCavernas, ref: null, cut: true },
    { a: at(58), b: T.dentro, f: scMalha, ref: [[at(58), 'Juízes 6:11']], cut: true },
    { a: T.dentro, b: at(59), f: scTanque, ref: null, cut: true },
    { a: at(59), b: T.fala59, f: scAparece, ref: [[at(59), 'Juízes 6:12']], cut: true },
    { a: T.fala59, b: at(60), f: scSaudacao, ref: null, cut: true },
    { a: at(60), b: T.pra60, f: scIronia, ref: null, cut: true },
    { a: T.pra60, b: at(61), f: scEscondido, ref: null, cut: true },
    { a: at(61), b: T.se61, f: scDois, ref: [[at(61), 'Juízes 6:13']], cut: true },
    { a: T.se61, b: T.aband, f: scQueixa, ref: null, cut: true },
    { a: T.aband, b: at(62), f: scAbandonou, ref: null, cut: true },
    { a: at(62), b: at(63), f: scMenor, ref: [[at(62), 'Juízes 6:15']], cut: true },
    { a: at(63), b: at(64), f: scEstarei, ref: [[at(63), 'Juízes 6:16']], cut: true },
    { a: at(64), b: T.e64, f: scSinal, ref: [[at(64), 'Juízes 6:21']], cut: true },
    { a: T.e64, b: at(65), f: scFogo, ref: null, cut: true },
    { a: at(65), b: T.vi, f: scSome, ref: [[at(65), 'Juízes 6:22']], cut: true },
    { a: T.vi, b: at(66), f: scFace, ref: null, cut: true },
    { a: at(66), b: T.paz, f: scMorrer, ref: [[at(66), 'Juízes 6:23']], cut: true },
    { a: T.paz, b: at(67), f: scPaz, ref: null, cut: true },
    { a: at(67), b: T.nome, f: scConstroi, ref: [[at(67), 'Juízes 6:24']], cut: true },
    { a: T.nome, b: T.um68, f: scCartao, ref: null, cut: true, dark: true },
    { a: T.um68, b: A1, f: scDeNovo, ref: null, cut: true },
  ] };
})();
