const BLOCO_8 = (() => {
  // ====================================================================== bloco 8: a festa
  // Frases 81 a 85 (Lucas 15:1-2, 25-32 e 20), de LIMITES[7] a LIMITES[8].
  // Peças próprias: o campo e a casa do pai (cópia das do bloco 4, para o bloco valer sozinho), a mesa de Jesus com
  // publicanos e "pecadores", os religiosos de braços cruzados, a festa à noite com o pai insistindo com o mais velho,
  // a porta de hoje e a corrida do pai, mais curta, que fecha no abraço.

  // ---------------------------------------------------------------- atalhos
  const V = (svg, x, y, z, tx = 0, ty = 0) => cam(`<g transform="translate(${f1(960 - x)} ${f1(540 - y)})">${svg}</g>`, 960, 540, z, tx, ty);
  const resp = (t, k = 0, a = 2) => Math.sin(t * 2.2 + k) * a;
  const BIG = 'x="-3000" y="-3000" width="8000" height="7000"';
  const veu = (op, c = '#0E0A18') => (op <= 0.004 ? '' : `<rect ${BIG} fill="${c}" opacity="${r3(Math.min(1, op))}"/>`);
  const brilhoC = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const bocaQ = (t, i, w) => falaEntre(t, wt(i, w) - 0.05, fim(i));
  const CRUZA = { armL: { to: [70, -200], front: true }, armR: { to: [-70, -214], front: true } };   // braços cruzados
  const TRISTE = { look: [0.1, 0.7], brow: [[-0.55, 0.85], [-0.55, 0.85]], curve: -0.55 };

  // ---------------------------------------------------------------- cenários
  // campo aberto: céu, morros e chão a partir de y 640. o.seco: a região da fome (terra pálida, capim seco)
  function campo8(t, hora = 'dia', o = {}) {
    const noite = hora === 'noite', seco = !!o.seco;
    let s = ceu(hora, t, o);
    s += hills(520, 60, 0.0026, o.seed || 7, noite ? '#3A3446' : seco ? '#D7C49A' : '#BFB58A', 0, -500, 2420);
    s += hills(590, 40, 0.004, (o.seed || 7) + 4, noite ? '#332E3C' : seco ? '#C9B184' : '#A9A274', t * 2, -500, 2420);
    s += rect(-500, 640, 2920, 900, noite ? '#3A3036' : seco ? '#D9C49C' : '#CFC08E') + `<path d="M -500 640 L 2420 640" stroke="${noite ? '#2A2228' : '#A8955E'}" stroke-width="5"/>`;
    const r = rng((o.seed || 7) * 3);
    for (let i = 0; i < 26; i++) { const x = -400 + r() * 2720, y = 680 + r() * 520, d = 0.6 + r(); s += `<path d="M ${f1(x - 10 * d)} ${f1(y)} q ${f1(4 * d)} ${f1(-16 * d)} 0 ${f1(-26 * d)} M ${f1(x)} ${f1(y)} q ${f1(2 * d)} ${f1(-20 * d)} ${f1(6 * d)} ${f1(-32 * d)} M ${f1(x + 10 * d)} ${f1(y)} q 0 ${f1(-14 * d)} ${f1(8 * d)} ${f1(-22 * d)}" stroke="${noite ? '#2A2420' : seco ? '#B39A72' : '#7E8A4A'}" stroke-width="${f1(4 * d)}" fill="none" stroke-linecap="round"/>`; }
    if (noite) s += veu(0.25, '#0E0E24');
    return s;
  }
  // casa do pai por fora, pé em (x, base). o.luz (0..1): porta e janelas acesas (a festa). o.porta: 0 fechada, 1 aberta
  function casa8(x, base, s, t, o = {}) {
    const luz = o.luz || 0, noite = !!o.noite, par = noite ? '#8A7468' : '#E7D6B8', lado = noite ? '#6A564C' : '#CDB794', ol = OL;
    let g = '';
    if (luz > 0) g += brilhoC(0, -200, 760, 0.55 * luz);
    g += `<rect x="-330" y="-380" width="660" height="380" fill="${par}" ${stk(7)}/><rect x="170" y="-376" width="156" height="372" fill="${lado}"/>`;
    g += `<rect x="-356" y="-410" width="712" height="40" rx="8" fill="${noite ? '#5A4636' : '#A8784E'}" ${stk(6)}/>`;
    // vigas do telhado plano e a escada externa (casa da época)
    g += [-280, -160, -40, 80, 200].map((vx) => `<rect x="${vx}" y="-402" width="26" height="22" fill="#6B4A33" ${stk(3)}/>`).join('');
    g += `<path d="M 330 0 L 330 -40 L 380 -40 L 380 -80 L 430 -80 L 430 -120 L 480 -120 L 480 0 Z" fill="${lado}" ${stk(5)}/>`;
    // pedras desenhadas na parede
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const px = -300 + r() * 560, py = -350 + r() * 320; g += `<path d="M ${f1(px)} ${f1(py)} q 18 -8 36 0" stroke="${shade(par, 0.82)}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    const vao = noite ? '#1A1512' : '#4A3526';
    const portaD = 'M -70 0 L -70 -190 C -70 -250 70 -250 70 -190 L 70 0 Z';
    g += `<path d="${portaD}" fill="${luz > 0 ? '#FFE3A3' : vao}" ${stk(6)}/>`;
    if (luz > 0) g += `<path d="${portaD}" fill="#FFD27A" opacity="${r3(0.5 * luz)}"/>`;
    const ab = o.porta ?? 0;
    if (ab < 0.98) g += `<path d="M -70 0 L ${f1(-70 + 140 * (1 - ab))} 0 L ${f1(-70 + 140 * (1 - ab))} -226 C ${f1(-70 + 100 * (1 - ab))} -246 -70 -250 -70 -190 Z" fill="#7A5236" ${stk(5)}/>`;
    [-220, 160].forEach((dx) => { g += `<rect x="${dx}" y="-300" width="70" height="80" rx="8" fill="${luz > 0 ? '#F9D779' : vao}" ${stk(5)}/>`; });
    if (luz > 0) g += `<path d="M -70 0 L 70 0 L ${f1(220 + 80 * luz)} 260 L ${f1(-220 - 80 * luz)} 260 Z" fill="#FFE3A3" opacity="${r3(0.35 * luz)}"/>`;
    // oliveira ao lado
    g += `<path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="${ol}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="#6B5238" stroke-width="18" fill="none" stroke-linecap="round"/>`;
    g += [[-520, -260, 80], [-430, -290, 70], [-480, -330, 66], [-400, -230, 54]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${noite ? '#2E3A2A' : '#7E8A5A'}" ${stk(5)}/>`).join('');
    return G(x, base, s, g);
  }
  // pátio de uma casa de Cafarnaum, de tarde: parede de pedra, porta, uma parreira. A mesa baixa fica em y ~820
  function patio(t) {
    let s = rect(-500, -400, 2920, 1900, '#E2CDA8') + rect(-500, 700, 2920, 900, '#CDB38E') + `<line x1="-500" y1="700" x2="2420" y2="700" ${stk(6)}/>`;
    const r = rng(31);
    for (let i = 0; i < 40; i++) { const x = -400 + r() * 2720, y = 40 + r() * 620; s += `<path d="M ${f1(x)} ${f1(y)} q 22 -10 44 0" stroke="#C4AD86" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    s += `<path d="M 1500 700 L 1500 360 C 1500 290 1680 290 1680 360 L 1680 700 Z" fill="#5A3E2C" ${stk(7)}/>`;
    s += `<path d="M -500 120 C 0 60 400 160 900 90" stroke="#6B5238" stroke-width="16" fill="none"/>` + [[-300, 110], [0, 90], [300, 120], [600, 100], [820, 92]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 20}" r="${48 + (i % 2) * 12}" fill="#7E8A5A" ${stk(5)}/>`).join('');
    s += brilhoC(1100, 200, 900, 0.35);
    return s;
  }
  // mesa baixa de comer, com tampo em y, do x0 ao x1, com pão, jarro e taças
  function mesa(x0, x1, y) {
    let s = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="40" rx="10" fill="#8A6642" ${stk(7)}/><rect x="${x0 + 20}" y="${y + 40}" width="${x1 - x0 - 40}" height="70" fill="#6B4A33" ${stk(6)}/>`;
    const n = Math.floor((x1 - x0) / 200);
    for (let i = 0; i < n; i++) { const x = x0 + 100 + i * 200; s += i % 3 === 1 ? jarroSvg(x, y + 4, 0.5) : i % 3 === 2 ? tacaSvg(x, y + 4, 0.8) : paoSvg(x, y - 8, 0.9); }
    return s;
  }
  // a porta de hoje: parede de rua à noite, porta de madeira com luz pelas frestas. abre (0..1)
  function portaHoje(t, abre) {
    let s = rect(-500, -400, 2920, 1900, '#2A3042') + rect(-500, 820, 2920, 700, '#3A3A40') + `<line x1="-500" y1="820" x2="2420" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 22; j++) s += `<rect x="${-500 + j * 140 + (i % 2) * 70}" y="${i * 92}" width="134" height="86" fill="none" stroke="#232838" stroke-width="5"/>`;
    s += brilhoC(1160, 480, 600 + 500 * abre, 0.25 + 0.6 * abre);
    s += `<rect x="960" y="160" width="400" height="660" fill="#FFE3A3"/><rect x="960" y="160" width="400" height="660" fill="url(#jzGlowW)" opacity="${r3(0.5 * abre)}"/>`;
    const w = 400 * (1 - abre * 0.85);
    s += `<rect x="960" y="160" width="${f1(w)}" height="660" fill="#7A5236" ${stk(7)}/>` + (w > 60 ? `<circle cx="${f1(960 + w - 40)}" cy="500" r="14" fill="url(#jzGold)" ${stk(4)}/>` : '');
    s += `<rect x="940" y="140" width="440" height="690" fill="none" ${stk(9)}/>`;
    if (abre > 0.05) s += `<path d="M ${f1(960 + w)} 820 L 1360 820 L ${f1(1560 + 300 * abre)} 1200 L ${f1(900 + w)} 1200 Z" fill="#FFE3A3" opacity="${r3(0.45 * abre)}"/>`;
    return s;
  }

  // ---------------------------------------------------------------- 81. "Este homem recebe pecadores e come com eles": Jesus à mesa; os religiosos de braços cruzados
  function scReclama(t) {
    const T0 = LIMITES[7], tE = wt(81, 'este'), boca = bocaQ(t, 81, 'este');
    const aponta = EZ.over(prog(t, tE - 0.1, tE + 0.3));
    const RX = 330;
    const rel0 = fig({ x: RX, y: 900, s: 0.95, c: RELIGIOSO(0), t, bob: resp(t, 1), hy: boca * 4, lean: -3 * aponta,
      face: { look: [0.8, 0.1], brow: [[0.55, 0.3], [0.55, 0.3]], curve: -0.4, lid: 0.3, open: boca, mw: 24, blink: piscar(t, 2) },
      armL: { to: [70, -200], front: true }, armR: aponta > 0.05 ? { to: [lerp(-70, 300, aponta), lerp(-214, -330, aponta)], hand: 'point', front: true } : { to: [-70, -214], front: true } });
    const rel1 = fig({ x: RX - 230, y: 910, s: 0.9, c: RELIGIOSO(1), t, bob: resp(t, 3), face: { look: [0.8, 0], brow: [[0.5, 0.2], [0.5, 0.2]], curve: -0.35, lid: 0.35, blink: piscar(t, 4) }, ...CRUZA });
    // a mesa: Jesus no meio, publicanos e "pecadores" dos lados, comendo e rindo (corpo cortado pela mesa)
    const conv = [[860, PECADOR(0)], [1080, PECADOR(1)], [1500, PECADOR(2)], [1720, PECADOR(3)]];
    let s = patio(t);
    conv.forEach(([x, c], i) => { s += fig({ x, y: 900, s: 0.82, c, t, bob: resp(t, i), tilt: 4 * Math.sin(t * 1.5 + i), face: { look: [i < 2 ? 0.6 : -0.6, 0.1], curve: 0.45, open: 0.25 * Math.max(0, Math.sin(t * 7 + i * 2)), eyes: i === 1 && Math.sin(t * 2) > 0.6 ? 'feliz' : null, blink: piscar(t, i + 1) }, armR: { to: [i < 2 ? 160 : -160, -170 + 20 * Math.sin(t * 5 + i)], hand: 'mitt', front: true } }).tudo; });
    s += fig({ x: 1290, y: 900, s: 0.88, c: JESUS, t, bob: resp(t, 5), tilt: -3, face: { look: [-0.4, 0.1], curve: 0.4, brow: [[-0.1, 0.4], [-0.1, 0.4]], blink: piscar(t, 6) }, armL: { to: [-160, -170], hand: 'open', front: true } }).tudo;
    s += mesa(700, 1900, 760) + rel1.tudo + rel0.tudo;
    const k = prog(t, T0, tE);
    return out(V(s, lerp(520, 980, E.inOut(prog(t, tE - 0.2, fim(81) - 0.2))), 520, lerp(1.25, 1.0, E.inOut(prog(t, tE - 0.2, fim(81) - 0.2))) + 0.02 * k), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 82. o centro da história: a festa, a comida, o pai insistindo com o mais velho
  function scCentro(t) {
    const T0 = at(82), tU = wt(82, 'uma'), tC = wt(82, 'comida'), tP = wt(82, 'pai'), tI = wt(82, 'insistindo');
    const luz = 1, ins = Math.sin(prog(t, tI - 0.1, fim(82)) * PI * 3);
    let s = campo8(t, 'noite', { seed: 41, lua: false }) + brilhoC(1100, 520, 1000, 0.5) + casa8(1100, 660, 0.7, t, { luz, porta: 1, noite: true });
    s += [[560, 680], [1640, 680]].map(([x, y], i) => lampPe(x, y, 0.7, t + i)).join('') + notas(1100, 320, t, 1, 6);
    // dança no pátio: servos e convidados em roda
    for (let i = 0; i < 5; i++) { const a = t * 1.4 + i * 1.25, x = 1100 + Math.cos(a) * 260, y = 760 + Math.sin(a) * 30; s += figP(x, y, 0.42, SERVO(i), t, { bracos: 0.7, bob: -Math.abs(Math.sin(t * 6 + i)) * 10, flip: Math.sin(a) < 0, boca: 0.4 }); }
    // a mesa com comida na frente
    s += mesa(880, 1320, 860);
    // à esquerda, do lado de fora da luz: o mais velho de braços cruzados e o pai insistindo
    const pai = fig({ x: 470, y: 900, s: 0.92, c: PAI, t, bob: resp(t, 2), lean: 6, tilt: 6 + 3 * ins,
      face: { look: [-0.8, 0.1], brow: [[-0.4, 0.7], [-0.4, 0.7]], curve: 0.15, open: 0.25 * Math.max(0, ins), blink: piscar(t, 1) },
      armL: { to: [-230 - 30 * ins, -300 + 20 * ins], hand: 'open', front: true }, armR: { to: [200, -330], hand: 'open' } });
    const irm = fig({ x: 190, y: 900, s: 0.95, c: IRMAO, t, flip: true, bob: resp(t, 4), face: { look: [0.6, 0.2], brow: [[0.6, 0.2], [0.6, 0.2]], curve: -0.5, lid: 0.3, blink: piscar(t, 3) }, ...CRUZA });
    s += veu(0.2, '#0E0E24') + irm.tudo + pai.tudo;
    const cx = kf(t, [[T0, 1100], [tU, 1100], [tC + 0.2, 1100, E.inOut], [tP - 0.1, 1100], [tP + 0.6, 420, E.inOut]]);
    const cy = kf(t, [[T0, 480], [tC - 0.1, 480], [tC + 0.3, 720, E.inOut], [tP - 0.1, 720], [tP + 0.6, 560, E.inOut]]);
    const z = kf(t, [[T0, 0.95], [tU + 0.3, 1.0, E.out], [tC - 0.1, 1.0], [tC + 0.3, 1.45, E.inOut], [tP - 0.1, 1.45], [tP + 0.6, 1.3, E.inOut]]);
    return out(V(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 83. "era um defeito de Jesus" / "é assim que o Pai faz": Jesus se vira para eles
  function scDefeito(t) {
    const T0 = at(83), tJ = wt(83, 'respondeu') - 0.2, tA = wt(83, 'assim'), boca = falaEntre(t, tJ, fim(83));
    const vira = E.inOut(prog(t, tJ - 0.2, tJ + 0.3)), mostra = EZ.over(prog(t, tA - 0.2, tA + 0.3));
    let s = patio(t);
    // a visão do pai correndo: um clarão na parede, ao fundo (é o que a história mostra)
    const vis = clamp(prog(t, tA - 0.3, tA + 0.4));
    if (vis > 0.01) {
      const id = 'b8v' + (UID++);
      let dentro = rect(1180, 150, 660, 440, '#F7D29C') + `<rect x="1180" y="430" width="660" height="160" fill="#D9C49C"/>` + brilhoC(1510, 380, 400, 0.6);
      dentro += fig({ x: 1440, y: 560, s: 0.42, c: PAI, t, lean: 8, face: { curve: 0.5, eyes: 'feliz' }, armL: { to: [180, -300], front: true }, armR: { to: [220, -260], front: true } }).tudo + fig({ x: 1580, y: 560, s: 0.4, c: FILHO_TRAPO, t, flip: true, tilt: 8, face: { curve: -0.2, lid: 0.4 } }).tudo;
      s += OP(vis, `<ellipse cx="1510" cy="370" rx="340" ry="230" fill="#FFF6E8" ${stk(7)}/><clipPath id="${id}"><ellipse cx="1510" cy="370" rx="330" ry="220"/></clipPath><g clip-path="url(#${id})">${dentro}</g>`);
    }
    const rel = [0, 1].map((i) => fig({ x: 300 - i * 220, y: 900 + i * 10, s: 0.95 - i * 0.05, c: RELIGIOSO(i), t, bob: resp(t, i), face: { look: [0.8, 0], brow: [[0.5, 0.25], [0.5, 0.25]], curve: -0.4, lid: 0.3, blink: piscar(t, i + 2) }, ...CRUZA }).tudo).reverse().join('');
    const jes = fig({ x: 880, y: 900, s: 0.98, c: JESUS, t, bob: resp(t, 5), flip: vira < 0.5, hy: boca * 3,
      face: { look: [vira < 0.5 ? 0.5 : -0.7, 0], curve: 0.35, brow: [[-0.1, 0.5], [-0.1, 0.5]], open: boca, mw: 22, blink: piscar(t, 3) },
      armR: { to: [lerp(108, 280, mostra), lerp(-128, -320, mostra)], hand: 'open' } });
    s += mesa(1000, 1900, 780) + rel + jes.tudo;
    return out(V(s, lerp(640, 900, vis), 520, lerp(1.15, 1.0, vis)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 84. a porta de hoje: não precisa chegar consertado... só precisa voltar
  function scPorta(t) {
    const T0 = at(84), t1 = wt(84, 'consertado'), t2 = wt(84, 'vergonha'), t3 = wt(84, 'respostas'), tS = wt(84, 'só'), tC = wt(84, 'como');
    const abre = E.inOut(prog(t, tS - 0.1, tS + 0.8)), entra = E.inOut(prog(t, tC - 0.1, fim(84) + 0.3));
    const olhaSi = Math.sin(prog(t, t1 - 0.3, t1 + 0.6) * PI), baixa = Math.sin(prog(t, t2 - 0.3, t2 + 0.6) * PI), ombro = Math.sin(prog(t, t3 - 0.3, t3 + 0.6) * PI);
    const x = lerp(700, 1160, entra);
    const hoje = fig({ x, y: 880, s: 0.95, c: HOJE, t, walk: entra > 0.02 && entra < 0.98 ? t * 9 : null, bob: resp(t), tilt: 8 * baixa - 4 * olhaSi,
      face: { look: [lerp(0.5, 0.8, abre), 0.7 * olhaSi + 0.6 * baixa - 0.3 * abre], brow: [[-0.4, 0.6 + 0.3 * baixa], [-0.4 + 0.5 * ombro, 0.6]], curve: lerp(-0.3, 0.3, abre), wide: 0.4 * abre, blink: piscar(t, 4) },
      armL: { to: [lerp(-108, -150, ombro), lerp(-128, -280, ombro)], hand: ombro > 0.3 ? 'open' : 'mitt' }, armR: { to: [lerp(108, 150, ombro), lerp(-128, -280, ombro)], hand: ombro > 0.3 ? 'open' : 'mitt' } });
    let s = portaHoje(t, abre) + hoje.tudo;
    // ao entrar, a luz de dentro cobre a silhueta
    s += OP(clamp((entra - 0.6) * 2.5), `<rect x="960" y="160" width="400" height="660" fill="#FFE9B8" opacity="0.7"/>`);
    return out(V(s, lerp(860, 1120, abre), 500, lerp(1.08, 1.0, abre) + 0.15 * entra), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 85. com fome, dos porcos, com o discurso ensaiado. E o pai correu.
  function scCorre(t) {
    const T0 = at(85), tE = wt(85, 'e'), tP = wt(85, 'correu');
    const p = prog(t, tE - 0.2, tP + 1.1);
    const xp = lerp(-260, 1080, E.inOut(p)), xf = lerp(1500, 1260, E.inOut(prog(t, T0, tP + 1.1)));
    const junto = prog(t, tP + 0.9, tP + 1.3) > 0;
    const corre = p > 0.02 && p < 0.98;
    const fl = fig({ x: xf, y: 900, s: 0.92, c: FILHO_TRAPO, t, flip: true, walk: !junto ? t * 7 : null, bob: resp(t, 1, 1.2), tilt: junto ? -8 : 6,
      face: { look: [0.5, junto ? 0.2 : 0.6], ...(junto ? { brow: [[-0.5, 0.9], [-0.5, 0.9]], curve: -0.2, lid: 0.6 } : TRISTE), blink: junto ? 0 : piscar(t, 3) },
      armL: junto ? { to: [150, -290], front: true } : null, armR: junto ? { to: [190, -250], front: true } : null });
    const pai = fig({ x: xp, y: 900, s: 1.0, c: PAI, t, walk: corre ? t * 15 : null, lean: corre ? 12 : 4, bob: corre ? 0 : resp(t, 2), tilt: junto ? 10 : 0,
      face: { look: [0.8, 0.1], brow: junto ? [[-0.2, 0.4], [-0.2, 0.4]] : [[-0.5, 0.9], [-0.5, 0.9]], curve: junto ? 0.6 : 0.2, wide: corre ? 0.3 : 0, eyes: junto ? 'feliz' : null, blink: junto ? 0 : piscar(t, 1) },
      armL: junto ? { to: [260, -290], hand: 'open', front: true } : corre ? { to: [-90 + 60 * Math.sin(t * 15), -160] } : null,
      armR: junto ? { to: [300, -250], hand: 'open', front: true } : corre ? { to: [90 - 60 * Math.sin(t * 15), -160] } : null });
    let s = campo8(t, 'tarde', { seed: 47 }) + casa8(220, 660, 0.55, t, { porta: 1 }) + brilhoC(lerp(1300, 1170, prog(t, tP, tP + 1.4)), 600, 700, 0.15 + 0.45 * clamp(prog(t, tP + 0.9, tP + 1.6)), 'jzGlowW');
    s += `<path d="M -500 980 C 300 880 900 900 2420 920" stroke="#E0CBA0" stroke-width="80" fill="none" opacity="0.6"/>` + fl.tudo + pai.tudo;
    if (corre) s += puff(xp - 120, 900, 30, 0.5 * (1 - p), t, 1);
    const zx = kf(t, [[T0, 1420], [tE - 0.1, 1380], [tE + 0.4, 1000, E.inOut], [tP + 1.1, 1170, E.inOut]]), z = kf(t, [[T0, 1.25], [tE - 0.1, 1.15], [tE + 0.4, 0.82, E.inOut], [tP + 0.4, 0.9, E.inOut], [tP + 1.5, 1.3, E.inOut], [LIMITES[8], 1.38, EZ.lin]]);
    return out(V(s, zx, kf(t, [[T0, 520], [tP + 1.5, 470, E.inOut]]), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[7], b: at(82), f: scReclama, ref: 'Lucas 15:1-2', cut: true, dark: false },
    { a: at(82), b: at(83), f: scCentro, ref: 'Lucas 15:25-28', cut: true, dark: true },
    { a: at(83), b: at(84), f: scDefeito, ref: null, cut: true, dark: false },
    { a: at(84), b: at(85), f: scPorta, ref: null, cut: true, dark: true },
    { a: at(85), b: LIMITES[8], f: scCorre, ref: 'Lucas 15:20', cut: true, dark: false },
  ];

  // ---------------------------------------------------------------- efeitos sonoros
  const tP = wt(85, 'correu');
  const som = [
    [LIMITES[7] + 0.1, 'multidao', 0.25, 5.5], [wt(81, 'come') + 0.1, 'comer', 0.35],
    [at(82) + 0.05, 'festa', 0.5, 6.5], [wt(82, 'comida') + 0.05, 'taca', 0.35], [wt(82, 'insistindo'), 'passos_terra', 0.3, 1.2],
    [wt(83, 'assim') - 0.2, 'ceu_abre', 0.35],
    [wt(84, 'só') - 0.05, 'porta', 0.5], [wt(84, 'como'), 'ceu_abre', 0.4],
    [at(85) + 0.1, 'passos_terra', 0.3, 2.0], [wt(85, 'e') - 0.05, 'corrida', 0.55], [tP + 1.0, 'pano', 0.55], [tP + 1.05, 'coracao', 0.45],
  ];
  return { cenas, som };
})();
