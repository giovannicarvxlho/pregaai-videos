// Bloco 10: 6ª tentativa, César (frases 81 a 86; João 19:12-15). Planos: o cartão da 6ª tentativa; Pilatos andando de
// um lado para o outro no estrado; um sacerdote se adianta na praça, com meio sorriso; ele fala ("não és amigo de
// César") e o contracampo de Pilatos com o estandarte romano batendo atrás; a virada, de baixo, com os braços da praça
// apontando para Pilatos sozinho no estrado; Jesus trazido para fora; Pilatos senta na cadeira de juiz; a câmera desce
// pelo Pavimento de Pedra; "Devo crucificar o rei de vocês?"; os chefes dos sacerdotes em coro: "Não temos rei, senão César".
const BLOCO_10 = (() => {
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const desfoca = (svg, id = 'jzBlur3') => `<g filter="url(#${id})">${svg}</g>`;
  const gira = (svg, a, x = 960, y = 540) => `<g transform="rotate(${f1(a)} ${x} ${y})">${svg}</g>`;
  const T = {
    a: LIMITES[9], anda: sub(81, 2)[0] - 0.25, carta: at(82), fala: at(83), cesar: pw(83, 'no', -0.2), reu: at(84),
    traz: at(85), senta: sub(85, 1)[0] - 0.25, chao: sub(85, 2)[0] - 0.25, pergunta: sub(85, 3)[0] - 0.25, coro: at(86), b: LIMITES[10],
  };
  const tCesar = pw(83, 'caesar'), tNao = pw(86, 'no'), tCesar2 = pw(86, 'caesar'), tDevo = pw(85, 'shall');

  // ---------------------------------------------------------------- peças deste bloco
  // o estandarte romano (vexilo): mastro com a ponta dourada, a travessa e o pano vinho com franja, que balança com o
  // vento (v de 0 a 1). Pés do mastro em (x, y); h = altura do mastro.
  function estandarte(x, y, h, t, v = 0.3) {
    const top = y - h, w = 150, ph = 210, bal = Math.sin(t * 2.3) * (4 + 10 * v) + Math.sin(t * 5.7) * 5 * v;
    let s = `<line x1="${x}" y1="${y}" x2="${x}" y2="${top}" ${stk(14)}/><line x1="${x}" y1="${y}" x2="${x}" y2="${top}" stroke="#7A5A3A" stroke-width="7"/>`;
    s += `<path d="M ${x - 14} ${top} L ${x} ${top - 50} L ${x + 14} ${top} Z" fill="url(#jzGold)" ${stk(4)}/>`;
    s += `<rect x="${x - w / 2 - 14}" y="${top + 34}" width="${w + 28}" height="14" rx="7" fill="url(#jzGold)" ${stk(4.5)}/>`;
    const y0 = top + 48, sx = bal, k = (u) => Math.sin(t * 6.3 + u * 4) * 7 * v;
    s += `<g transform="rotate(${f1(bal * 0.5)} ${x} ${y0})"><path d="M ${x - w / 2} ${y0} L ${x + w / 2} ${y0} L ${f1(x + w / 2 + sx * 0.6 + k(0))} ${f1(y0 + ph)} Q ${f1(x + sx * 0.8)} ${f1(y0 + ph - 26 + k(1))} ${f1(x - w / 2 + sx * 0.6 + k(2))} ${f1(y0 + ph)} Z" fill="#8E2F45" ${stk(5.5)}/>`;
    s += `<path d="M ${x - w / 2 + 16} ${y0 + 34} L ${x + w / 2 - 16} ${y0 + 34}" stroke="#E4B750" stroke-width="10" stroke-linecap="round"/><circle cx="${f1(x + sx * 0.3)}" cy="${y0 + 104}" r="30" fill="none" stroke="#E4B750" stroke-width="8"/>`;
    for (let i = 0; i < 7; i++) { const u = i / 6, fx = lerp(x - w / 2 + sx * 0.6 + k(2), x + w / 2 + sx * 0.6 + k(0), u), fy = y0 + ph - 13 * Math.sin(PI * u) + 6; s += `<line x1="${f1(fx)}" y1="${f1(fy - 8)}" x2="${f1(fx + sx * 0.1)}" y2="${f1(fy + 14)}" stroke="#E4B750" stroke-width="6" stroke-linecap="round"/>`; }
    return s + '</g>';
  }
  // braço de quem acusa, entrando de fora do quadro: a manga de (ox, oy) até a mão em (hx, hy); sem dedos
  function bracoP(ox, oy, hx, hy, c, w = 70) {
    const a = Math.atan2(hy - oy, hx - ox), dx = Math.cos(a), dy = Math.sin(a);
    let g = `<line x1="${f1(ox)}" y1="${f1(oy)}" x2="${f1(hx - dx * 20)}" y2="${f1(hy - dy * 20)}" stroke="${OL}" stroke-width="${w + 14}" stroke-linecap="round"/>`;
    g += `<line x1="${f1(ox)}" y1="${f1(oy)}" x2="${f1(hx - dx * 20)}" y2="${f1(hy - dy * 20)}" stroke="${c.robe}" stroke-width="${w}" stroke-linecap="round"/>`;
    g += `<line x1="${f1(ox - dy * w * 0.25)}" y1="${f1(oy + dx * w * 0.25)}" x2="${f1(hx - dx * 60 - dy * w * 0.25)}" y2="${f1(hy - dy * 60 + dx * w * 0.25)}" stroke="${shade(c.robe, 1.3)}" stroke-width="9" stroke-linecap="round" opacity="0.45"/>`;
    g += `<line x1="${f1(hx - dx * 40 - dy * w * 0.4)}" y1="${f1(hy - dy * 40 + dx * w * 0.4)}" x2="${f1(hx - dx * 40 + dy * w * 0.4)}" y2="${f1(hy - dy * 40 - dx * w * 0.4)}" stroke="${c.trim || c.sash || shade(c.robe, 0.7)}" stroke-width="12"/>`;
    g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(w * 0.48)}" fill="${c.skin}" ${stk(6)}/>`;
    return g;
  }
  // a praça vista do estrado (o lado de quem acusa): céu de meio-dia, a cidade ao fundo, as lajes e o povo atrás
  function pracaVista(t, o = {}) {
    const id = 'pl10c' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86BDEE"/><stop offset="0.6" stop-color="#C9E2F7"/><stop offset="1" stop-color="#EEF2F4"/></linearGradient><rect x="-800" y="-600" width="3520" height="1400" fill="url(#${id})"/>`;
    s += cloud(((420 + t * 6) % 2900) - 400, 150, 0.8, '#FFFFFF', '#E3E7EE') + cidadeFora(false);
    s += `<rect x="-800" y="672" width="3520" height="1100" fill="#E8D6B8"/><line x1="-800" y1="672" x2="2720" y2="672" ${stk(5)}/>`;
    for (let i = -12; i <= 12; i++) s += `<line x1="${960 + i * 140}" y1="672" x2="${960 + i * 520}" y2="1600" stroke="#C9B391" stroke-width="4"/>`;
    [720, 800, 920, 1100, 1360].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#C9B391" stroke-width="4"/>`; });
    s += multidao(t, { x0: -300, x1: 2220, y0: 770, y1: 900, fileiras: 3, n: 16, s0: 0.42, s1: 0.62, c: (i) => (i % 5 === 2 ? SACERDOTE(i) : POVO(i)), seed: 101,
      bracos: o.bracos || 0, pula: o.pula || 0, olhar: 0, boca: o.boca });
    return s;
  }
  // os quatro chefes dos sacerdotes na frente da praça (índices 0 a 3); o 0 é quem fala
  function sacerdotes(t, o = {}) {
    const P = o.pos || [[600, 1030, 0.95, 1], [1290, 1040, 0.95, 2], [1500, 1010, 0.88, 3]];
    let s = '';
    P.forEach(([x, y, k, i]) => {
      const boca = o.boca ? o.boca(i) : 0;
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, bob: Math.sin(t * 2 + i) * 2, flip: x > 960,
        face: { look: o.look || [0, -0.25], blink: piscar(t, i * 1.3), brow: o.brow || [[0.6, 0.1], [0.6, 0.1]], curve: o.curve ?? -0.2, mw: 24, open: boca, mouth: boca > 0.3 ? 'o' : null, ...(o.face || {}) },
        armL: o.armL ? o.armL(i) : { to: [-20, -172], hand: 'fist', front: true }, armR: o.armR ? o.armR(i) : { to: [22, -168], hand: 'fist', front: true } }).tudo;
    });
    return s;
  }
  // Pilatos de pé no estrado (Pretório por fora); devolve o desenho
  const pilatosDePe = (t, o) => fig({ x: o.x ?? 960, y: o.y ?? PRET.ESTRADO, s: o.s ?? 0.62, c: PILATOS, t, walk: o.walk, flip: o.flip, bob: o.bob || 0, tilt: o.tilt || 0, lean: o.lean || 0, face: o.face, armL: o.armL, armR: o.armR }).tudo;

  // ---------------------------------------------------------------- 1. o cartão
  const scCartao = (t) => tentativa(t, T.a, 6, 'TRIED TO|RELEASE HIM');

  // ---------------------------------------------------------------- 2. Pilatos andando no estrado (João 19:12)
  // vai até a coluna da direita, para, vira e volta; a câmera vai junto, um pouco atrás
  const X_ANDA = [[T.anda, 800], [T.anda + 1.9, 1130], [T.anda + 2.4, 1130], [T.anda + 4.3, 830], [T.b, 830]];
  function scAnda(t) {
    const x = kf(t, X_ANDA.map(([a, v]) => [a, v, E.sine]));
    const vai = t < T.anda + 1.9, volta = t > T.anda + 2.4 && t < T.anda + 4.3, andando = vai || volta;
    const dir = t < T.anda + 2.15 ? 1 : -1;
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true });
    const pensa = prog(t, T.anda + 1.8, T.anda + 2.2) * (1 - prog(t, T.anda + 2.4, T.anda + 2.8));
    s += pilatosDePe(t, { x, walk: andando ? (t - T.anda) * 8.6 : null, flip: dir < 0,
      face: { look: [lerp(0.65, 0.2, pensa), lerp(0.25, -0.5, pensa)], blink: piscar(t, 0.4), brow: [[-0.6, 0.45], [-0.6, 0.45]], curve: -0.4, mw: 24, sweat: false },
      armL: { to: [-58, -166], hand: 'fist', back: true }, armR: { to: [58, -166], hand: 'fist', back: true }, tilt: -4 * pensa, bob: 3 * pensa });
    const cx = lerp(960, x, 0.7), z = 1.62 + 0.08 * prog(t, T.anda, T.carta);
    return out(olhar(s, cx, 440, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 3. a carta mais forte: um sacerdote se adianta
  function scCarta(t) {
    let s = pracaVista(t);
    const p = E.inOut(prog(t, T.carta + 0.1, T.carta + 2.2)), andando = p > 0.02 && p < 0.98;
    s += sacerdotes(t, { look: [lerp(0, 0.4, p), -0.2], brow: [[0.5, 0.15], [0.5, 0.15]] });
    const x = lerp(760, 960, p), y = lerp(1060, 1130, p), k = lerp(1.0, 1.12, p);
    const sorri = E.inOut(prog(t, T.carta + 1.0, T.carta + 2.0));
    s += fig({ x, y, s: k, c: SACERDOTE(0), t, walk: andando ? (t - T.carta) * 5.2 : null,
      face: { look: [lerp(0.5, 0.05, p), -0.25], blink: piscar(t, 0.9), lid: 0.2 + 0.18 * sorri, smirk: 0.15 + 0.6 * sorri, curve: 0.1 * sorri, mw: 22, brow: [[0.45, 0.1], [lerp(0.4, -0.25, sorri), lerp(0.1, 0.55, sorri)]] },
      armL: { to: [-24, -176], hand: 'fist', front: true }, armR: { to: [26, -172], hand: 'fist', front: true } }).tudo;
    // câmera: aproxima devagar até o rosto dele
    const q = E.inOut(prog(t, T.carta, T.fala + 0.2));
    return out(olhar(s, lerp(930, 960, q), lerp(600, 700, q), zl(q, 1.0, 1.55)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 4. "Se deixares esse homem livre..." (João 19:12)
  function scFala(t) {
    let s = desfoca(pracaVista(t), 'jzBlur7');
    const voz = falaEntre(t, seg(83), fim(83)), tL = pw(83, 'release');
    // a mão aberta sobe para o lado de fora em "livre" e volta para a frente do peito
    const mao = kf2(t, [[T.fala, [30, -172]], [tL - 0.35, [30, -172]], [tL - 0.1, [96, -212]], [tL + 0.18, [134, -262], EZ.over], [T.cesar + 0.2, [134, -262]]]);
    s += fig({ x: 960, y: 1130, s: 1.12, c: SACERDOTE(0), t, tilt: -3 + Math.sin(t * 3) * 1.5,
      face: { look: [0.05, -0.2], blink: piscar(t, 0.9), lid: 0.28, smirk: 0.5, curve: 0.05, mw: 24, open: voz, mouth: voz > 0.5 ? 'o' : null, brow: [[0.5, 0.1], [-0.2, 0.5]] },
      armL: { to: [-26, -176], hand: 'fist', front: true }, armR: { to: mao, hand: 'open', front: true } }).tudo;
    const q = E.inOut(prog(t, T.fala, T.cesar));
    return out(olhar(s, 975 + 10 * Math.sin(t * 0.9), lerp(690, 670, q), zl(q, 1.7, 1.95)), { vig: 1.2 });
  }
  // contracampo: Pilatos no estrado, o estandarte de Roma batendo atrás dele; em "César", o tranco
  function scCesar(t) {
    const vento = 0.35 + 0.65 * E.inOut(prog(t, T.cesar, tCesar + 0.2));
    let s = pretorioFora(t, { hora: 'meiodia', bandeiras: false });
    s += estandarte(1075, 620, 420, t, vento);
    const medo = E.inOut(prog(t, T.cesar + 0.2, tCesar + 0.1)), engole = prog(t, tCesar + 0.05, tCesar + 0.25) * (1 - prog(t, tCesar + 0.4, tCesar + 0.7));
    s += pilatosDePe(t, { x: 930, bob: -3 * engole, tilt: 2 - 3 * medo,
      face: { look: [lerp(-0.2, 0.3, medo), lerp(0.2, -0.1, medo)], blink: medo > 0.4 ? 0 : piscar(t, 0.4), wide: 0.2 + 0.5 * medo, sweat: medo > 0.5, curve: -0.5, mw: lerp(26, 20, medo), brow: [[-0.4 - 0.4 * medo, 0.35 + 0.35 * medo], [-0.4 - 0.4 * medo, 0.35 + 0.35 * medo]] },
      armL: { to: [-30, -186], hand: 'fist', front: true }, armR: { to: [32, -190], hand: 'fist', front: true } });
    const soco = t < tCesar ? 0 : 0.16 * EZ.snap(prog(t, tCesar, tCesar + 0.12)) * (1 - 0.4 * prog(t, tCesar + 0.12, tCesar + 0.8));
    const [sx, sy] = tremor(t, tCesar, 14, 0.4);
    return out(olhar(s, lerp(990, 960, prog(t, T.cesar, T.reu)), 430, 2.1 + 0.06 * prog(t, T.cesar, T.reu) + soco, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 5. a virada: quem estava em julgamento era Pilatos
  // de baixo, do meio da praça: Pilatos sozinho no estrado, pequeno, e os braços da praça subindo e apontando para ele
  function scReu(t) {
    let s = pretorioFora(t, { hora: 'meiodia', bandeiras: true });
    const q = E.inOut(prog(t, T.reu, T.traz)), sobe = (k) => EZ.over(prog(t, T.reu + 0.15 + k * 0.22, T.reu + 0.6 + k * 0.22));
    const olhaL = Math.sin((t - T.reu) * 2.2);
    s += pilatosDePe(t, { x: 960, tilt: olhaL * 3,
      face: { look: [olhaL * 0.8, 0.35], blink: 0, wide: 0.7, sweat: true, curve: -0.55, mw: 21, brow: [[-0.8, 0.6], [-0.8, 0.6]] },
      armL: { to: [-44, -214], hand: 'open', front: true }, armR: { to: [50, -210], hand: 'open', front: true } });
    s += tinta('#7C8CB0', 0.35) + brilho(960, 430, 260, 0.35, 'jzGlowW');
    let svg = olhar(s, 960, 470, zl(q, 1.2, 1.7));
    // a praça de perto da câmera (coordenadas do quadro): cabeças em silhueta e os braços apontando
    const alvo = [960, 540 + (500 - 470) * zl(q, 1.2, 1.7)];
    const bracos = [[-120, 1200, SACERDOTE(0), 0], [380, 1290, POVO(1), 2], [1560, 1290, SACERDOTE(2), 1], [2040, 1190, SACERDOTE(1), 3], [740, 1340, POVO(0), 4], [1200, 1350, SACERDOTE(3), 5]];
    let fr = '';
    bracos.forEach(([ox, oy, c, k]) => {
      const u = sobe(k), dd = Math.hypot(alvo[0] - ox, alvo[1] - oy), L = dd * lerp(0.3, 0.6 + (k % 2) * 0.06, u), a = Math.atan2(alvo[1] - oy, alvo[0] - ox), bal = Math.sin(t * 3 + k) * 0.03;
      fr += bracoP(ox, oy, ox + Math.cos(a + bal) * L, oy + Math.sin(a + bal) * L, c, 118);
    });
    [[90, 1290, 1.7], [480, 1330, 1.8], [1440, 1330, 1.8], [1840, 1290, 1.7], [960, 1420, 1.8]].forEach(([x, y, k], i) => { fr += figP(x, y + Math.sin(t * 4 + i) * 6, k, POVO(i), t, { sil: '#1A1216' }); });
    svg += fr;
    return out(gira(svg, lerp(-6, 3, q)), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 6. o Pavimento de Pedra (João 19:13-15)
  const CAD = PRET.CADEIRA, SEAT = CAD[1] - 150 * 0.62, PX = CAD[0] - 10 * 0.62;
  const SENTA = [T.senta + 0.25, T.senta + 0.95];
  // Jesus de coroa e capa de púrpura, com os pulsos amarrados (calmo, olhar baixo)
  const jesusRei = (t, o) => jesusPreso({ x: o.x, y: o.y ?? PRET.ESTRADO, s: o.s ?? 0.62, c: JESUS_PURPURA, t, walk: o.walk, bob: o.bob || 0,
    face: { espinhos: true, look: o.look || [0.1, 0.55], lid: 0.25, curve: 0, mw: 22, blink: piscar(t, 2.2), brow: [[-0.1, 0.1], [-0.1, 0.1]] } }).tudo;
  // Pilatos: de pé na frente da cadeira e sentando (k de 0 a 1)
  function pilatosCadeira(t, o = {}) {
    const k = E.inOut(prog(t, SENTA[0], SENTA[1]));
    const face = o.face || { look: [-0.4, 0.2], blink: piscar(t, 0.4), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.35, mw: 24 };
    const aL = o.armL || { to: [-60, -150], hand: 'open' }, aR = o.armR || { to: [64, -148], hand: 'open' };
    if (k <= 0.001) return pilatosDePe(t, { x: PX, y: CAD[1], face, armL: aL, armR: aR });
    const dip = Math.sin(PI * k) * 10;
    const L = sentado({ x: PX, y: SEAT + 93 * (1 - k) + dip * (1 - k), s: 0.62, k, c: PILATOS, t, lean: -4 * Math.sin(PI * k), face, armL: aL, armR: aR });
    return L.tudo;
  }
  function scTraz(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true, soldados: true });
    // Jesus sai da porta escura com um soldado; Pilatos, de lado, mostra com a mão aberta
    const p = E.out(prog(t, T.traz - 0.1, T.traz + 1.5)), anda = p < 0.97;
    const jx = lerp(960, 800, p), jy = lerp(600, 620, p), js = lerp(0.56, 0.62, p);
    s += fig({ x: jx + 140, y: jy - 4, s: js, c: SOLDADO(1), t, walk: anda ? t * 7 : null, flip: true, face: { blink: piscar(t, 3), look: [-0.5, 0.2] }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    s += jesusRei(t, { x: jx, y: jy, s: js, walk: anda ? t * 7 + 1 : null });
    const mostra = EZ.over(prog(t, T.traz + 0.5, T.traz + 0.95));
    s += pilatosDePe(t, { x: 1240, face: { look: [-0.7, 0.15], blink: piscar(t, 0.4), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.3, mw: 24 },
      armL: { to: kf2(t, [[T.traz + 0.45, [-60, -150]], [T.traz + 0.7, [-110, -200]], [T.traz + 0.95, [-178, -244]]]), hand: 'open' }, armR: { to: [62, -150], hand: 'open' } });
    const q = E.inOut(prog(t, T.traz, T.senta));
    return out(olhar(s, lerp(1000, 1030, q), lerp(430, 450, q), zl(q, 1.35, 1.6)), { vig: 1.1 });
  }
  function scSenta(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true });
    s += jesusRei(t, { x: 980 });
    s += pilatosCadeira(t, { face: { look: [-0.3, 0.5], blink: piscar(t, 0.4), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.3, mw: 24, lid: 0.15 } });
    const k = E.inOut(prog(t, SENTA[0], SENTA[1]));
    const q = E.inOut(prog(t, T.senta, T.chao));
    return out(olhar(s, lerp(1150, 1130, q), lerp(410, 450, k), zl(q, 2.0, 2.2)), { vig: 1.15 });
  }
  // a panorâmica desce do estrado pela escadaria até as lajes da praça; um brilho passa pelas pedras
  function scChao(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true });
    s += jesusRei(t, { x: 980 }) + pilatosCadeira(t, { face: { look: [-0.2, 0.6], blink: piscar(t, 0.4), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.3, mw: 24 } });
    const q = E.inOut(prog(t, T.chao - 0.05, T.pergunta + 0.1)), sw = prog(t, T.chao + 0.3, T.pergunta + 0.1);
    // o brilho que corre pelas lajes (a câmera mostra o chão)
    const id = 'pl10l' + (UID++), bx = lerp(-200, 2100, sw);
    s += `<clipPath id="${id}"><rect x="-600" y="882" width="3120" height="700"/></clipPath><g clip-path="url(#${id})"><path d="M ${f1(bx - 160)} 880 L ${f1(bx + 40)} 880 L ${f1(bx + 300)} 1500 L ${f1(bx - 60)} 1500 Z" fill="#FFF8E6" opacity="0.45"/></g>`;
    return out(olhar(s, lerp(1080, 930, q), lerp(470, 1080, q), lerp(1.95, 1.45, q)), { vig: 1.15 });
  }
  function scPergunta(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true });
    s += jesusRei(t, { x: 980, look: [0.15, 0.45] });
    const voz = falaEntre(t, tDevo, fim(85)), tR = pw(85, 'king');
    // a mão aberta vai para o lado de fora, mostrando Jesus, e sobe um pouco em "rei"
    const mao = kf2(t, [[tDevo - 0.5, [-60, -150]], [tDevo - 0.25, [-112, -196]], [tDevo, [-176, -238], EZ.over], [tR - 0.1, [-176, -238]], [tR + 0.15, [-190, -256], EZ.over], [fim(85) + 0.2, [-190, -256]], [fim(85) + 0.6, [-170, -232]]]);
    const ironia = prog(t, tDevo, tDevo + 0.4);
    s += pilatosCadeira(t, { face: { look: [lerp(-0.6, 0.2, prog(t, tR, tR + 0.4)), lerp(0.2, 0.55, prog(t, tR, tR + 0.4))], blink: piscar(t, 0.4), lid: 0.2 * ironia, open: voz, mouth: voz > 0.5 ? 'o' : null, curve: -0.25, mw: 24, brow: [[0.2, 0.45], [-0.3, 0.4]] },
      armL: { to: mao, hand: 'open' }, armR: { to: [64, -148], hand: 'open' } });
    const q = E.inOut(prog(t, T.pergunta, T.coro));
    return out(olhar(s, lerp(1080, 1140, q), lerp(430, 400, q), zl(q, 1.75, 2.15)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 7. "Não temos rei, senão César" (João 19:15)
  function scCoro(t) {
    const grita = (i) => (i === 9 ? 0 : 1) * falaEntre(t, tNao - 0.05, fim(86)) * (0.75 + 0.25 * Math.sin(i * 1.7));
    let s = pracaVista(t, { bracos: (i, tt) => (tt > tNao ? 0.55 + 0.35 * Math.sin(tt * 6 + i) : 0.1), pula: t > tNao ? 8 : 0, boca: (i, tt) => (tt > tNao ? 0.3 + 0.5 * Math.abs(Math.sin(tt * 7 + i)) : 0) });
    const punho = EZ.over(prog(t, tNao - 0.1, tNao + 0.25));
    const pos = [[520, 1050, 1.0, 1], [800, 1110, 1.1, 0], [1110, 1110, 1.1, 2], [1400, 1060, 1.0, 3]];
    s += sacerdotes(t, { pos, boca: grita, look: [0, -0.45], curve: -0.4, brow: [[1.0, -0.1], [1.0, -0.1]], face: { wide: 0.25 },
      armL: (i) => (i === 0 || i === 3 ? { to: [lerp(-24, -96, punho), lerp(-176, -290, punho)], hand: 'fist', front: true } : { to: [-24, -176], hand: 'fist', front: true }),
      armR: (i) => (i === 2 ? { to: [lerp(26, 98, punho), lerp(-172, -292, punho)], hand: 'fist', front: true } : { to: [26, -172], hand: 'fist', front: true }) });
    const soco = t < tNao ? 0 : 0.14 * EZ.snap(prog(t, tNao, tNao + 0.14));
    const soco2 = t < tCesar2 ? 0 : 0.12 * EZ.snap(prog(t, tCesar2, tCesar2 + 0.12));
    const [ax, ay] = tremor(t, tNao, 10, 0.35), [bx, by] = tremor(t, tCesar2, 18, 0.5);
    const q = E.inOut(prog(t, T.coro, tNao));
    return out(olhar(s, 960, lerp(640, 660, q), lerp(1.08, 1.2, q) + soco + soco2 + 0.04 * prog(t, tCesar2, T.b), ax + bx, ay + by), { vig: 1.25 });
  }

  const cenas = [
    { a: T.a, b: T.anda, f: scCartao, ref: null, cut: true },
    { a: T.anda, b: T.carta, f: scAnda, ref: [[sub(81, 2)[0], 'John 19:12']], cut: true },
    { a: T.carta, b: T.fala, f: scCarta, ref: null, cut: true },
    { a: T.fala, b: T.cesar, f: scFala, ref: null, cut: true },
    { a: T.cesar, b: T.reu, f: scCesar, ref: null, cut: true },
    { a: T.reu, b: T.traz, f: scReu, ref: null, cut: true },
    { a: T.traz, b: T.senta, f: scTraz, ref: [[seg(85), 'John 19:13-15']], cut: true },
    { a: T.senta, b: T.chao, f: scSenta, ref: null, cut: true },
    { a: T.chao, b: T.pergunta, f: scChao, ref: null },
    { a: T.pergunta, b: T.coro, f: scPergunta, ref: null, cut: true },
    { a: T.coro, b: T.b, f: scCoro, ref: null, cut: true },
  ];
  const som = [
    [T.a + 0.3, 'marca', 0.5],
    [T.anda - 0.1, 'whoosh2', 0.3], [T.anda + 0.1, 'passos_b', 0.35, 1.8], [T.anda + 2.4, 'passos_b', 0.35, 1.9],
    [T.carta + 0.1, 'passos_b', 0.28, 2.1], [T.carta + 1.0, 'pano', 0.25],
    [pw(83, 'release') - 0.1, 'pano', 0.25],
    [T.cesar + 0.2, 'vento_a', 0.3, T.reu - T.cesar], [tCesar, 'baque', 0.55], [tCesar + 0.15, 'coracao', 0.45],
    [T.reu - 0.1, 'whoosh2', 0.4], [T.reu + 0.1, 'multidao', 0.4, T.traz - T.reu], [T.reu + 0.2, 'coracao', 0.4], [T.reu + 1.4, 'coracao', 0.4],
    [T.traz, 'porta', 0.3], [T.traz + 0.1, 'passos_b', 0.35, 1.4],
    [SENTA[0] + 0.1, 'pano', 0.35], [SENTA[1] - 0.05, 'baque', 0.25],
    [T.chao, 'whoosh2', 0.25], [T.chao + 0.3, 'pedras', 0.2],
    [T.coro + 0.1, 'multidao', 0.35, tNao - T.coro], [tNao - 0.05, 'clamor', 0.6, T.b - tNao + 0.2], [tNao, 'baque', 0.45], [tCesar2, 'tambor', 0.55],
  ];
  return { cenas, som };
})();
