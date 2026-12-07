// Bloco 8: a 4ª tentativa, castigar e soltar (frases 61 a 70; Lucas 23:16; João 19:1-6; Mateus 27:27-30).
// Planos: o cartão da 4ª tentativa; Pilatos no estrado diz aos sacerdotes "eu o castigarei" e a câmera afasta para
// mostrar a cara deles; ele vira o rosto e, no pátio, só a sombra do soldado com o chicote (o açoite fora de quadro);
// as mãos do soldado trançando o ramo de espinhos; a coroa descendo na cabeça de Jesus; a capa de púrpura chegando;
// os soldados chegando perto e se curvando de deboche ("Salve, rei dos judeus!"); o tapa fora de quadro (um soldado
// rindo e a sombra do braço na parede); a porta escura do Pretório, Pilatos sai e Jesus atrás, de coroa e capa;
// Pilatos fala à praça apontando Jesus; o contracampo dos sacerdotes; "Eis o homem!" em plano aberto, parado e depois
// um empurrão lento; Pilatos esperançoso, que murcha em "não deu certo"; os sacerdotes e guardas começando a gritar e o
// grito "Crucifica-o!" com a multidão de braços para cima.
const BLOCO_8 = (() => {
  const T0 = LIMITES[7], T1 = LIMITES[8];
  const V = olhar;
  const SH_DEF = `<defs><filter id="pl8Sh" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.06  0 0 0 0 0.03  0 0 0 0 0.03  0 0 0 1 0"/><feGaussianBlur stdDeviation="3"/></filter></defs>`;
  const sombraFig = (inner, op = 0.5) => `${SH_DEF}<g filter="url(#pl8Sh)" opacity="${r3(op)}">${inner}</g>`;
  const riso = (t, seed = 0, k = 1) => k * (0.45 + 0.35 * Math.abs(Math.sin(t * 13 + seed)));
  const JC = { ...JESUS_PURPURA }; // Jesus de coroa e capa: face { espinhos: true } + a capa
  const calmo = (t, seed, o = {}) => ({ look: [0, 0.55], lid: 0.28, curve: 0, blink: piscar(t, seed), brow: [[-0.15, 0.1], [-0.15, 0.1]], espinhos: true, ...o });

  // o pátio de dentro do palácio (Mateus 27:27): muro de pedra escura, uma tocha na parede e o piso
  function patio(t, o = {}) {
    let s = muro(-800, -700, 2720, 1100, { base: o.base || '#6A5650', line: '#3E302C' }, 61, 104) + `<rect x="-800" y="-700" width="3520" height="1800" fill="#1A0E10" opacity="${r3(o.esc ?? 0.35)}"/>`;
    const tx = o.tx ?? 1500, fl = 1 + Math.sin(t * 17) * 0.06 + Math.sin(t * 7.3) * 0.05;
    s += brilho(tx, 320, 760 * fl, 0.5);
    s += `<rect x="${tx - 14}" y="330" width="28" height="120" rx="6" fill="#5A3A22" ${stk(5)}/><path d="M ${tx - 34} 330 L ${tx + 34} 330 L ${tx + 22} 300 L ${tx - 22} 300 Z" fill="#3A2A22" ${stk(5)}/>` +
      `<path d="M ${tx - 24} 300 C ${tx - 30} ${f1(260 - 30 * fl)} ${tx - 4} ${f1(240 - 40 * fl)} ${tx} ${f1(200 - 50 * fl)} C ${tx + 10} ${f1(240 - 30 * fl)} ${tx + 32} 262 ${tx + 24} 300 Z" fill="#FFB43C" ${stk(4)}/><path d="M ${tx - 10} 300 C ${tx - 12} 280 ${tx} 262 ${tx} ${f1(244 - 20 * fl)} C ${tx + 6} 266 ${tx + 14} 282 ${tx + 10} 300 Z" fill="#FFF2B0"/>`;
    s += rect(-800, 1100, 3520, 800, '#3A2C2A') + `<line x1="-800" y1="1100" x2="2720" y2="1100" ${stk(6)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 180}" y1="1100" x2="${960 + i * 420}" y2="1900" stroke="#2A1E1C" stroke-width="5"/>`;
    return s + ciscos(t, tx - 300, 0, 600, 500, 10, 8, '#FFD27A');
  }
  // braço que entra de fora do quadro (só o antebraço com a manga e a mão redonda, sem dedos): de (x0, y0) a (x1, y1)
  const antebraco = (x0, y0, x1, y1, w, c) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${f1(w + 14)}" stroke-linecap="round"/>` +
    `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${c.sleeve || c.robe}" stroke-width="${f1(w)}" stroke-linecap="round"/>` +
    `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="${f1(w * 0.62)}" fill="${c.skin}" ${stk(6)}/>`;
  // o ramo de espinhos, de perto: dois ramos trançados num anel visto de lado (rx × ry), desenhados até k (0 a 1)
  function ramo(t, k, rx, ry, rot = 0) {
    let g = '';
    const N = 64, n = Math.max(2, Math.round(N * clamp(k)));
    [0, 1].forEach((q) => {
      let d = '';
      for (let i = 0; i <= n; i++) { const a = (i / N) * 2 * PI + rot, w = Math.sin(i * 0.9 + q * PI) * 12; d += `${i ? 'L' : 'M'} ${f1(Math.cos(a) * (rx + w))} ${f1(Math.sin(a) * (ry + w * 0.5))} `; }
      g += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${q ? '#8A6440' : '#6A4A2C'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    for (let i = 2; i < n; i += 3) {
      const a = (i / N) * 2 * PI + rot, x = Math.cos(a) * rx, y = Math.sin(a) * ry, ox = Math.cos(a), oy = Math.sin(a) * (ry / rx) - 0.6 * (i % 2);
      const L = Math.hypot(ox, oy) || 1, ex = ox / L * 50, ey = oy / L * 50;
      g += `<path d="M ${f1(x - oy / L * 13)} ${f1(y + ox / L * 13)} L ${f1(x + ex)} ${f1(y + ey)} L ${f1(x + oy / L * 13)} ${f1(y - ox / L * 13)} Z" fill="#5E3F24" ${stk(4.5)}/>`;
    }
    return g;
  }

  // ---------------------------------------------------------------- 61. o cartão
  const scTentativa = (t) => tentativa(t, T0, 4, 'CASTIGAR|E SOLTAR');

  // ---------------------------------------------------------------- 62. "Eu o castigarei e depois o soltarei."
  // Pilatos no estrado, de perto, com a mão aberta para o lado dos sacerdotes; em "depois o soltarei" a câmera afasta e
  // mostra os sacerdotes na praça, de braços cruzados, desconfiados.
  const T62 = { eu: pw(62, 'eu'), dep: pw(62, 'depois') };
  function sacerdotesPraca(t, o = {}) {
    let s = '';
    const xs = o.xs || [1240, 1420, 1600, 1780];
    xs.forEach((x, i) => {
      const nega = o.nega ? Math.sin(t * 7 + i) * 4 * o.nega : 0;
      s += fig({ x, y: o.y || 1010, s: o.s || 0.78, c: SACERDOTE(i), t, flip: true, tilt: nega,
        face: { look: o.look || [0.55, -0.7], blink: piscar(t, i * 0.7 + 0.3), brow: [[0.55, 0.15], [0.55, 0.15]], curve: -0.35, mw: 22, open: o.boca ? o.boca(i) : 0, ...(o.face || {}) },
        armL: { to: [-18, -186], hand: 'fist', front: true }, armR: { to: [22, -192], hand: 'fist', front: true } }).tudo;
    });
    return s;
  }
  function scCastigar(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const fala = falaEntre(t, T62.eu, fim(62));
    const abre = E.inOut(prog(t, T62.eu - 0.1, T62.eu + 0.35)), solta = E.inOut(prog(t, T62.dep - 0.1, T62.dep + 0.4));
    // a mão aberta vai para o lado dos sacerdotes, na frente do corpo; em "soltarei", as duas mãos se abrem para fora
    const mR = kf2(t, [[at(62), [100, -150]], [T62.eu + 0.3, [238, -228], EZ.over], [T62.dep, [232, -224]], [T62.dep + 0.45, [242, -214]]]);
    const mL = kf2(t, [[T62.dep - 0.05, [-104, -140]], [T62.dep + 0.2, [-60, -200]], [T62.dep + 0.5, [-238, -214], EZ.over]]);
    s += fig({ x: 760, y: PRET.ESTRADO, s: 0.7, c: PILATOS, t, bob: Math.sin(t * 2.2) * 2, tilt: -3 + 4 * abre,
      face: { look: [0.75, 0.55], open: fala, blink: piscar(t, 0.4), brow: [[0.15, 0.25], [0.15, 0.25]], curve: -0.15, mw: 23 },
      armR: { to: mR, hand: 'open' }, armL: { to: mL, hand: 'open' } }).tudo;
    s += sacerdotesPraca(t);
    const z = lerp(1.62, 1.12, solta) + 0.04 * abre * (1 - solta), cx = lerp(800, 1040, solta), cy = lerp(420, 600, solta);
    return out(V(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 63. "E mandou açoitar Jesus."
  // Pilatos de perto vira o rosto e fecha os olhos; corte para o pátio: na parede, só a sombra do soldado com o braço
  // erguido e o chicote descendo (nenhuma vítima à vista: uma coluna escura na frente cobre o lado de onde ele bate).
  const T63 = { vira: pw(63, 'mandou'), corte: pw(63, 'jesus') - 0.3 };
  function scVira(t) {
    let s = `<g filter="url(#jzBlur7)">${pretorioFora(t, { hora: 'dia' })}</g><rect x="-800" y="-600" width="3520" height="2400" fill="#1A1014" opacity="0.18"/>`;
    const vira = E.inOut(prog(t, T63.vira - 0.05, T63.vira + 0.45));
    s += fig({ x: 980, y: 1330, s: 1.7, c: PILATOS, t, noShadow: true, tilt: -9 * vira, hx: -10 * vira,
      face: { look: [lerp(0.2, -0.95, vira), lerp(0.3, 0.55, vira)], lid: 0.55 * vira, blink: vira > 0.6 ? 0.85 : piscar(t, 0.4), brow: [[-0.55, 0.35], [-0.55, 0.35]], curve: -0.45, mw: 22 },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    const z = 1.0 + 0.06 * E.out(prog(t, at(63), T63.corte));
    return out(V(s, 960, 640, z), { vig: 1.3 });
  }
  // a sombra do soldado na parede: braço sobe com o chicote e desce em tA (o golpe sai do quadro à esquerda)
  function sombraChicote(t, tA, x, y, k) {
    const sobe = E.inOut(prog(t, tA - 0.65, tA - 0.12)), desce = EZ.snap(prog(t, tA - 0.08, tA + 0.08)), volta = E.inOut(prog(t, tA + 0.35, tA + 0.9));
    const alto = [-200, -450], baixo = [-215, -120];
    let mao = kf2(t, [[tA - 0.75, [-120, -150]], [tA - 0.45, [-190, -330]], [tA - 0.25, alto], [tA - 0.1, [-206, -440]]]);
    if (t > tA - 0.08) mao = [lerp(alto[0], baixo[0], desce), lerp(alto[1], baixo[1], desce)];
    if (t > tA + 0.35) mao = [lerp(baixo[0], -120, volta), lerp(baixo[1], -150, volta)];
    // o chicote: uma tira que segue a mão com atraso
    const ang = lerp(-PI * 0.62, PI * 0.95, desce) - 0.6 * volta, len = 330;
    const p1 = [mao[0] + Math.cos(ang) * len * 0.5, mao[1] + Math.sin(ang) * len * 0.5 - 40 * (1 - desce)], p2 = [mao[0] + Math.cos(ang + 0.3 * (1 - desce)) * len, mao[1] + Math.sin(ang + 0.3 * (1 - desce)) * len];
    const ch = `<path d="M ${f1(mao[0])} ${f1(mao[1])} Q ${f1(p1[0])} ${f1(p1[1])} ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="#000" stroke-width="12" stroke-linecap="round"/>`;
    const L = fig({ x: 0, y: 0, s: 1, c: SOLDADO(0), t, noShadow: true, lean: -6 * desce + 3 * sobe * (1 - desce), armR: { to: [130, -170], hand: 'fist' }, armL: { to: mao, hand: 'fist' } });
    return `<g transform="translate(${x} ${y}) skewX(-14) scale(${k * 1.12} ${k * 1.3})">${sombraFig(L.tudo + ch, 0.72)}</g>`;
  }
  function scSombra(t) {
    const tA = pw(63, 'jesus') + 0.12;
    let s = patio(t, { tx: 1640, esc: 0.42 });
    s += sombraChicote(t, tA, 1150, 1100, 0.95);
    // a coluna escura em primeiro plano, à esquerda: é onde o golpe cai, fora da vista
    s += `<rect x="180" y="-700" width="420" height="2600" fill="#120A0C" ${stk(8)}/><rect x="540" y="-700" width="60" height="2600" fill="#2A1A1C"/>`;
    const [sx, sy] = tremor(t, tA + 0.02, 18, 0.4), z = 1.05 + 0.08 * prog(t, T63.corte, at(64));
    const fl = prog(t, tA, tA + 0.03) * (1 - prog(t, tA + 0.03, tA + 0.25));
    return out(V(s, 1080, 620, z, sx, sy) + (fl > 0 ? `<rect width="${W}" height="${H}" fill="#FFF2E0" opacity="${r3(0.28 * fl)}"/>` : ''), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 64. a coroa e a capa
  // De perto: as mãos de um soldado trançam o ramo de espinhos (o anel vai se fechando); corte para Jesus em plano
  // médio, calmo, e a coroa descendo das mãos do soldado até a cabeça; corte para um plano mais aberto, e a capa de
  // púrpura chega aos ombros (um soldado põe a mão no ombro dele, de deboche).
  const T64 = { mao: pw(64, 'puseram') - 0.15, cab: pw(64, 'cabeça'), capa: pw(64, 'vestiram') - 0.2, pur: pw(64, 'púrpura') };
  function scTranca(t) {
    let s = patio(t, { tx: 1500, esc: 0.5 }) + `<rect x="-800" y="-700" width="3520" height="2600" fill="#000" opacity="0.25"/>`;
    const k = 0.25 + 0.75 * E.inOut(prog(t, at(64) + 0.1, T64.mao - 0.4));
    const gira = (t - at(64)) * 0.5;
    const c = SOLDADO(0);
    const tw = (sd) => Math.sin(t * 5 + (sd > 0 ? PI : 0)) * 16; // as mãos torcem o ramo, uma de cada vez
    s += G(960, 520, 1, ramo(t, k, 300, 96, -PI * 0.15 + gira * 0.3));
    s += antebraco(240, 1200, 680 + tw(-1), 540 + tw(-1) * 0.6, 92, c) + antebraco(1680, 1200, 1240 - tw(1), 520 + tw(1) * 0.6, 92, c);
    const z = 1.12 + 0.12 * prog(t, at(64), T64.mao), rot = Math.sin(t * 0.8) * 1.5;
    return out(`<g transform="rotate(${f1(rot)} 960 540)">${V(s, 960, 560, z)}</g>`, { vig: 1.5 });
  }
  const PJ = { x: 860, y: 1240, s: 1.3 };
  const cabecaJ = (P) => [P.x, P.y - 398 * P.s];
  function scCoroa(t) {
    let s = patio(t, { tx: 1450, esc: 0.42 });
    const [hx, hy] = cabecaJ(PJ), chega = E.inOut(prog(t, T64.mao + 0.05, T64.cab + 0.1)), assentou = t >= T64.cab + 0.1;
    s += fig({ ...PJ, c: JESUS, t, face: calmo(t, 1.3, { espinhos: assentou, look: [0.05, 0.7] }) }).tudo;
    if (!assentou) s += G(hx, hy + lerp(-200, 0, chega), PJ.s, coroaEspinhos());
    // as mãos do soldado descem com a coroa (vêm de cima, de fora do quadro) e soltam
    const solta = E.inOut(prog(t, T64.cab + 0.15, T64.cab + 0.7)), dy = lerp(-200, 0, chega) - 320 * solta;
    const yM = hy - 64 * PJ.s + dy, c = SOLDADO(1);
    s += antebraco(hx - 330, -400, hx - 140 * PJ.s, yM - 6, 74, c) + antebraco(hx + 340, -400, hx + 140 * PJ.s, yM - 6, 74, c);
    const z = 1.42 + 0.08 * E.inOut(prog(t, T64.mao, T64.capa)), [sx, sy] = tremor(t, T64.cab + 0.1, 5, 0.25);
    return out(V(s, 880, 770, z, sx, sy), { vig: 1.4 });
  }
  function scCapa(t) {
    let s = patio(t, { tx: 1560, esc: 0.4 });
    const P = { x: 980, y: 1180, s: 1.1 }, k = E.inOut(prog(t, T64.capa + 0.1, T64.pur + 0.25));
    const sh = [P.x - 84 * P.s, P.y - 292 * P.s];
    // o soldado do lado põe a mão no ombro dele (a mão dele vai na frente do peito para o lado de fora: ombro de Jesus)
    const S = { x: 560, y: 1180, s: 1.05 };
    const alvo = [(sh[0] - S.x) / S.s + 10, (sh[1] - S.y) / S.s - 8];
    const mS = kf2(t, [[T64.capa, [106, -140]], [T64.capa + 0.35, [150, -250]], [T64.capa + 0.75, alvo, EZ.over]]);
    s += fig({ ...S, c: SOLDADO(0), t, lean: 4, face: { look: [0.8, 0.1], eyes: 'feliz', smirk: 0.7, curve: 0.3, open: 0, brow: [[0.3, 0.3], [-0.2, 0.5]] }, armR: { to: mS, hand: 'open' }, armL: { to: [-104, -140] } }).tudo;
    // a capa: a mesma figura com e sem a capa; a capa aparece de cima para baixo, como se caísse nos ombros
    const id = 'pl8Cp' + (UID++), yR = lerp(P.y - 330 * P.s, P.y + 40, k);
    const face = calmo(t, 2.2, { look: [0.1, 0.65] });
    const L0 = fig({ ...P, c: JESUS, t, face }), L1 = fig({ ...P, c: JC, t, face, cloakWind: 0.08 * (1 - k) });
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + yR)}"/></clipPath>`;
    const aba = G(P.x, P.y, P.s, [-1, 1].map((sd) => `<path d="M ${sd * 100} -334 Q ${sd * 122} -250 ${sd * 84} -150 L ${sd * 52} -156 Q ${sd * 70} -250 ${sd * 40} -334 Z" fill="${JC.cloak}" ${stk(5.5)}/>`).join(''));
    s += clip + L1.sombra + L0.tras + `<g clip-path="url(#${id})">${L1.tras}</g>` + L1.pes + L1.corpo + `<g clip-path="url(#${id})">${aba}</g>` + L1.bracoL + L1.bracoR + L1.cabeca;
    const z = lerp(1.38, 1.18, E.inOut(prog(t, T64.capa, at(65)))), [sx, sy] = tremor(t, T64.capa + 0.15, 4, 0.3);
    return out(V(s, 860, 760, z, sx, sy), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 65. "Salve, rei dos judeus!" e os tapas
  // Os soldados chegam dos dois lados e se curvam de deboche, rindo, com a mão estendida para ele; Jesus no meio,
  // calmo. Em "batiam no rosto dele", corte seco para um soldado rindo de perto, e na parede atrás dele a sombra do braço
  // que bate (o tapa fica fora de quadro).
  const T65 = { salve: pw(65, 'salve'), judeus: fim(65) - 2.3, bat: pw(65, 'batiam') - 0.15, rosto: pw(65, 'rosto') + 0.05 };
  function scSalve(t) {
    let s = patio(t, { tx: 960, esc: 0.38 });
    const chega = E.out(prog(t, at(65), T65.salve - 0.2)), curva = EZ.over(prog(t, T65.salve - 0.15, T65.salve + 0.3)) * (1 - 0.6 * E.inOut(prog(t, T65.salve + 1.3, T65.salve + 1.8)));
    const anda = chega < 0.99 ? t * 10 : null, fala = falaEntre(t, T65.salve, T65.salve + 1.3);
    const solds = [[lerp(180, 500, chega), 0, false], [lerp(1760, 1420, chega), 2, true]];
    // um terceiro soldado ao fundo, rindo
    s += fig({ x: 1600, y: 1040, s: 0.82, c: SOLDADO(1), t, flip: true, face: { look: [0.4, 0.2], eyes: 'feliz', open: riso(t, 2), curve: 0.4, mw: 24 }, armL: { to: [-30, -190], hand: 'fist', front: true }, armR: { to: [36, -196], hand: 'fist', front: true }, bob: -Math.abs(Math.sin(t * 9)) * 6 }).tudo;
    s += fig({ x: 960, y: 1150, s: 1.08, c: JC, t, face: calmo(t, 0.9) }).tudo;
    solds.forEach(([x, i, fl]) => {
      // a mão estendida para ele, para fora do corpo (do lado dele); a outra no peito, fazendo a reverência
      const mF = kf2(t, [[T65.salve - 0.3, [110, -150]], [T65.salve + 0.1, [236, -222], EZ.over]]);
      s += fig({ x, y: 1150, s: 1.08, c: SOLDADO(i), t, flip: fl, walk: anda, lean: (fl ? -1 : 1) * 16 * curva, bob: 10 * curva,
        face: { look: [0.75, 0.25], eyes: 'feliz', open: Math.max(fala, riso(t, i, 0.7 * curva)), curve: 0.45, mw: 25, brow: [[-0.2, 0.5], [-0.2, 0.5]] },
        armR: { to: mF, hand: 'open' }, armL: { to: [-24, -224], hand: 'fist', front: true } }).tudo;
    });
    const z = lerp(1.0, 1.14, E.inOut(prog(t, T65.salve - 0.3, T65.salve + 0.5))) + 0.03 * prog(t, T65.salve + 0.5, T65.bat);
    return out(V(s, 960, 760, z), { vig: 1.3 });
  }
  function scTapa(t) {
    let s = patio(t, { tx: 520, esc: 0.45 });
    const tA = T65.rosto;
    // o tapa fica fora de quadro: só um risco rápido passando atrás dele, o tremor e o riso que aumenta
    const sw = prog(t, tA - 0.12, tA + 0.04);
    if (sw > 0 && sw < 1) s += `<g opacity="${r3(0.45 * Math.sin(PI * sw))}">` + [0, 1, 2].map((i) => `<rect x="${f1(lerp(1900, 700, sw) - i * 60)}" y="${380 + i * 46}" width="${420 - i * 80}" height="${10 - i * 2}" rx="5" fill="#FFF2E0"/>`).join('') + '</g>';
    // o soldado rindo de perto, olhando para fora do quadro, à direita
    const ri = riso(t, 1, 1) + 0.25 * prog(t, tA, tA + 0.2);
    s += fig({ x: 780, y: 1460, s: 1.9, c: SOLDADO(3), t, noShadow: true, tilt: 6 + Math.sin(t * 11) * 2, bob: -Math.abs(Math.sin(t * 9)) * 8,
      face: { look: [0.9, 0.1], eyes: 'feliz', open: clamp(ri), curve: 0.5, mw: 27, brow: [[0.25, 0.4], [0.25, 0.4]] },
      armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
    const [sx, sy] = tremor(t, tA, 22, 0.35), z = 1.0 + 0.05 * prog(t, T65.bat, at(66)) + 0.04 * EZ.snap(prog(t, tA, tA + 0.1)) * (1 - prog(t, tA + 0.1, tA + 0.6));
    return out(V(s, 960, 560, z, sx, sy), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 66. Pilatos leva Jesus para fora
  // A porta escura do Pretório: Pilatos sai andando para a esquerda; Jesus aparece atrás, saindo do escuro da porta.
  const PORTA_D = 'M 810 620 L 810 330 Q 810 250 960 250 Q 1110 250 1110 330 L 1110 620 Z';
  const T66 = { sai: at(66) + 0.15, jesus: pw(66, 'levou') - 0.2 };
  function jesusPorta(t, k, x = 990, o = {}) {
    // k: 0 dentro do escuro da porta, 1 na luz do estrado
    const id = 'pl8Pt' + (UID++), y = lerp(PRET.ESTRADO - 8, PRET.ESTRADO, k), s = lerp(0.56, 0.62, k);
    let g = fig({ x, y, s, c: JC, t, face: calmo(t, 1.1, o.face || {}), walk: o.walk }).tudo;
    if (k < 0.99) g += `<clipPath id="${id}"><path d="${PORTA_D}"/></clipPath><rect x="700" y="200" width="520" height="440" fill="#1E1412" opacity="${r3(0.92 * (1 - k))}" clip-path="url(#${id})"/>`;
    return g;
  }
  function scPorta(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const anda = E.inOut(prog(t, T66.sai, T66.sai + 1.8)), xP = lerp(960, 700, anda), kJ = E.inOut(prog(t, T66.jesus, T66.jesus + 1.4));
    // Pilatos sai primeiro (do escuro também)
    const kP = E.out(prog(t, at(66), T66.sai + 0.5));
    s += jesusPorta(t, kJ, 990, { walk: kJ > 0.05 && kJ < 0.95 ? t * 8 : null });
    const idP = 'pl8Pp' + (UID++);
    s += fig({ x: xP, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, walk: anda > 0.02 && anda < 0.98 ? t * 9 : null, face: { look: [-0.4, 0.4], blink: piscar(t, 0.4), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.3 } }).tudo;
    if (kP < 0.99) s += `<clipPath id="${idP}"><path d="${PORTA_D}"/></clipPath><rect x="700" y="200" width="520" height="440" fill="#1E1412" opacity="${r3(0.85 * (1 - kP))}" clip-path="url(#${idP})"/>`;
    const p = E.inOut(prog(t, at(66), at(67)));
    return out(V(s, lerp(960, 900, p), lerp(440, 470, p), lerp(1.55, 1.3, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 67. "Vejam, eu o estou trazendo a vocês..."
  // Pilatos fala à praça e aponta Jesus com o braço para fora do corpo; contracampo: os sacerdotes olhando para cima,
  // de cara fechada, um deles negando com a cabeça.
  const T67 = { para: pw(67, 'para') - 0.2, vejam: pw(67, 'vejam'), trazendo: pw(67, 'trazendo') };
  function scVejam(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const aponta = kf2(t, [[T67.vejam - 0.1, [100, -150]], [T67.vejam + 0.35, [246, -236], EZ.over], [T67.trazendo, [246, -236]], [T67.trazendo + 0.3, [240, -222]]]);
    s += jesusPorta(t, 1, 1000);
    s += fig({ x: 720, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, tilt: Math.sin(t * 3) * 1.5,
      face: { look: [0.15, 0.65], open: bocaDe(t, 67), blink: piscar(t, 0.4), brow: [[0.1, 0.35], [0.1, 0.35]], curve: -0.1 },
      armR: { to: aponta, hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    // a multidão de costas, embaixo (só as cabeças), para a câmera estar na praça
    s += multidao(t, { x0: 200, x1: 1720, y0: 1010, y1: 1090, fileiras: 2, n: 9, s0: 0.85, s1: 1.0, c: (i) => (i % 3 === 0 ? SACERDOTE(i % 4) : POVO(i)), seed: 67, sil: '#2A2024', silFileiras: 2 });
    const p = E.inOut(prog(t, at(67), T67.para));
    return out(V(s, lerp(820, 860, p), lerp(470, 480, p), lerp(1.32, 1.45, p)), { vig: 1.1 });
  }
  function fundoPraca(t, k = 0) {
    // o outro lado da praça (contracampo): céu, a cidade e o povo atrás
    let s = `<rect x="-800" y="-700" width="3520" height="1400" fill="url(#jzSkyDay)"/>` + cloud(((400 + t * 6) % 2900) - 400, 120, 0.8, '#FFFFFF', '#EBE3DA') + cidadeFora(false);
    s += rect(-800, 700, 3520, 1400, '#E0CDAE');
    if (k > 0) s += `<rect x="-800" y="-700" width="3520" height="2800" fill="#2A1A20" opacity="${r3(k)}"/>`;
    return s;
  }
  function scOlhamCima(t) {
    let s = fundoPraca(t);
    s += multidao(t, { x0: -300, x1: 2200, y0: 860, y1: 900, fileiras: 2, n: 14, s0: 0.55, s1: 0.65, c: POVO, seed: 68, olhar: 0 });
    s += sacerdotesPraca(t, { xs: [560, 860, 1160, 1460], y: 1300, s: 1.18, look: [0.2, -0.85], nega: 1, face: { curve: -0.5 } });
    const p = E.inOut(prog(t, T67.para, at(68)));
    return out(V(s, lerp(860, 1120, p), 640, lerp(1.08, 1.16, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 68. "Eis o homem!"
  // Plano aberto, de trás da multidão: o Pretório inteiro, Jesus no estrado de coroa e capa, Pilatos ao lado apontando.
  // A câmera fica parada um instante e, em "Eis o homem", empurra devagar. Ninguém se mexe.
  const T68 = pw(68, 'eis');
  function multidaoCostas(t, o = {}) {
    return multidao(t, { x0: -500, x1: 2420, y0: 960, y1: 1250, fileiras: 3, n: 15, s0: 0.62, s1: 1.15, c: (i) => (i % 4 === 1 ? SACERDOTE(i % 4) : POVO(i)), seed: 70, sil: '#24181C', silFileiras: o.sil ?? 2, ...o });
  }
  function scEis(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    s += jesusPorta(t, 1, 1000, { face: { look: [0, 0.35] } });
    const aponta = kf2(t, [[at(68), [150, -200]], [T68 - 0.1, [150, -200]], [T68 + 0.25, [250, -244], EZ.over]]);
    s += fig({ x: 760, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, face: { look: [0.1, 0.6], open: falaEntre(t, T68, fim(68)), blink: piscar(t, 0.4), brow: [[-0.1, 0.4], [-0.1, 0.4]] }, armR: { to: aponta, hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    s += multidaoCostas(t);
    const z = 1.0 + 0.12 * E.inOut(prog(t, T68, at(69) + 0.3));
    return out(V(s, 960, lerp(560, 500, prog(t, T68, at(69) + 0.3)), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 69-70. "O plano era castigar e soltar. Não deu certo."
  // Pilatos de perto, olhando a multidão com esperança (sobrancelhas para cima, quase um sorriso, as mãos abertas na
  // frente do peito); em "Não deu certo", empurrão rápido e o rosto murcha.
  const T70 = { nao: pw(70, 'não'), os: pw(70, 'os') - 0.2, cruc: pw(70, 'crucificao') - 0.15, cruc2: SEGS[70][4][SEGS[70][4].length - 1] };
  function scEsperanca(t) {
    let s = `<g filter="url(#jzBlur7)">${pretorioFora(t, { hora: 'dia' })}</g>`;
    const murcha = E.inOut(prog(t, T70.nao, T70.nao + 0.5)), abre = E.inOut(prog(t, at(69) + 0.1, at(69) + 0.7));
    const mL = [lerp(-60, -86, abre) + 20 * murcha, lerp(-170, -224, abre) + 50 * murcha], mR = [lerp(66, 92, abre) - 20 * murcha, lerp(-170, -228, abre) + 50 * murcha];
    s += fig({ x: 900, y: 1250, s: 1.7, c: PILATOS, t, noShadow: true, tilt: 3 - 5 * murcha, bob: Math.sin(t * 2) * 3,
      face: { look: [0.55, 0.45], blink: piscar(t, 0.9), brow: [[lerp(-0.35, -0.75, murcha), lerp(0.75, 0.5, murcha)], [lerp(-0.35, -0.75, murcha), lerp(0.75, 0.5, murcha)]], curve: lerp(0.28, -0.55, murcha), mw: 24, wide: 0.25 * murcha },
      armL: { to: mL, hand: 'open', front: true }, armR: { to: mR, hand: 'open', front: true } }).tudo;
    const soco = t < T70.nao ? 0 : 0.12 * EZ.snap(prog(t, T70.nao, T70.nao + 0.14));
    const z = 1.0 + 0.06 * E.inOut(prog(t, at(69), T70.nao)) + soco;
    return out(V(s, 960, 620, z), { vig: 1.2 });
  }
  // os sacerdotes e dois guardas na praça, olhando para cima, começando a gritar; a câmera passa por eles
  function linhaGrito(t, k, o = {}) {
    let s = '';
    const quem = [[SOLDADO(0), 520], [SACERDOTE(0), 790], [SACERDOTE(1), 1060], [SACERDOTE(2), 1330], [SOLDADO(1), 1600]];
    quem.forEach(([c, x], i) => {
      const fl = x > 960, b = clamp(k * 1.2 - i * 0.05), grita = o.grita ? o.grita(i) : 0;
      const punho = [lerp(40, 150, b), lerp(-180, -330, b)];
      s += fig({ x, y: o.y || 1120, s: o.s || 0.96, c, t, flip: fl, bob: -Math.abs(Math.sin(t * 8 + i)) * 10 * b, tilt: (fl ? -1 : 1) * 3 * b,
        face: { look: [fl ? 0.3 : -0.3, -0.8], blink: b > 0.5 ? 0 : piscar(t, i * 0.6), brow: [[0.8, 0.1], [0.8, 0.1]], open: Math.max(grita, 0.15 * b), mw: 24, wide: 0.2 * b, curve: -0.3 },
        armR: { to: punho, hand: 'fist' }, armL: { to: [-104, -150] } }).tudo;
    });
    return s;
  }
  function scGritam(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.16"/>`;
    s += multidaoCostas(t, { y0: 900, y1: 940, fileiras: 2, s0: 0.55, s1: 0.62, sil: 0, bracos: 0.25, olhar: 0 });
    const k = E.inOut(prog(t, pw(70, 'gritaram') - 0.4, T70.cruc));
    s += linhaGrito(t, k, { grita: (i) => (t > pw(70, 'gritaram') ? 0.3 + 0.3 * Math.abs(Math.sin(t * 10 + i)) : 0) });
    const p = E.inOut(prog(t, T70.os, T70.cruc));
    return out(V(s, lerp(700, 1260, p), 640, lerp(1.35, 1.45, p)), { vig: 1.2 });
  }
  function scCrucifica(t) {
    const g1 = T70.cruc + 0.15, g2 = T70.cruc2;
    const voz = Math.max(falaEntre(t, g1, g2 - 0.1), falaEntre(t, g2, fim(70)));
    let s = pretorioFora(t, { hora: 'meiodia' }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.24"/>`;
    s += multidao(t, { x0: -500, x1: 2420, y0: 900, y1: 1000, fileiras: 3, n: 16, s0: 0.6, s1: 0.8, c: POVO, seed: 71, bracos: (i, tt) => 0.7 + 0.3 * Math.sin(tt * 6 + i), pula: 14, olhar: 0, boca: (i, tt) => 0.5 + 0.4 * Math.abs(Math.sin(tt * 9 + i)) });
    s += raios(t, 960, 560, { r0: 520, n: 18, c: '#FFFFFF' }).replace(/<path /g, '<path opacity="0.35" ');
    // o sacerdote da frente, grande, gritando, com o punho para cima (do lado de fora do corpo)
    const punho = kf2(t, [[g1 - 0.2, [120, -200]], [g1 + 0.1, [172, -360], EZ.over], [g2 - 0.1, [160, -330]], [g2 + 0.1, [176, -370], EZ.over]]);
    s += fig({ x: 760, y: 1480, s: 1.75, c: SACERDOTE(0), t, noShadow: true, bob: -Math.abs(Math.sin(t * 9)) * 8, tilt: -4,
      face: { look: [0.35, -0.65], wide: 0.3, brow: [[0.85, 0.1], [0.85, 0.1]], open: Math.max(voz, 0.2), mw: 28, curve: -0.2 },
      armR: { to: punho, hand: 'fist' }, armL: { to: [-104, -150] } }).tudo;
    s += fig({ x: 1380, y: 1420, s: 1.45, c: SOLDADO(2), t, flip: true, noShadow: true, bob: -Math.abs(Math.sin(t * 8 + 1)) * 8,
      face: { look: [0.3, -0.7], brow: [[0.8, 0.1], [0.8, 0.1]], open: Math.max(voz * 0.9, 0.15), mw: 26 },
      armR: { to: kf2(t, [[g1 - 0.1, [110, -190]], [g1 + 0.2, [160, -340], EZ.over]]), hand: 'fist' }, armL: { to: [-104, -150] } }).tudo;
    const z = 1.0 + 0.08 * EZ.snap(prog(t, g1, g1 + 0.12)) + 0.1 * (t >= g2 ? EZ.snap(prog(t, g2, g2 + 0.12)) : 0) + 0.04 * prog(t, T70.cruc, T1);
    const sh = [tremor(t, g1, 16, 0.5), tremor(t, g2, 20, 0.5)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    return out(V(s, 1000, 600, z, sh[0], sh[1]), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: at(62), f: scTentativa, ref: null, cut: true },
    { a: at(62), b: at(63), f: scCastigar, ref: [[seg(62), 'Lucas 23:16']], cut: true },
    { a: at(63), b: T63.corte, f: scVira, ref: [[seg(63), 'João 19:1']], cut: true },
    { a: T63.corte, b: at(64), f: scSombra, ref: null, cut: true },
    { a: at(64), b: T64.mao, f: scTranca, ref: [[seg(64), 'João 19:2']], cut: true },
    { a: T64.mao, b: T64.capa, f: scCoroa, ref: null, cut: true },
    { a: T64.capa, b: at(65), f: scCapa, ref: null, cut: true },
    { a: at(65), b: T65.bat, f: scSalve, ref: [[seg(65), 'João 19:3']], cut: true },
    { a: T65.bat, b: at(66), f: scTapa, ref: null, cut: true },
    { a: at(66), b: at(67), f: scPorta, ref: [[seg(66), 'João 19:4-5']], cut: true },
    { a: at(67), b: T67.para, f: scVejam, ref: null, cut: true },
    { a: T67.para, b: at(68), f: scOlhamCima, ref: null, cut: true },
    { a: at(68), b: at(69), f: scEis, ref: [[seg(68), 'João 19:5']], cut: true },
    { a: at(69), b: T70.os, f: scEsperanca, ref: null, cut: true },
    { a: T70.os, b: T70.cruc, f: scGritam, ref: [[seg(70) + 1, 'João 19:6']], cut: true },
    { a: T70.cruc, b: T1, f: scCrucifica, ref: null, cut: true },
  ];
  const tA63 = pw(63, 'jesus') + 0.12;
  const som = [
    [T0 + 0.3, 'marca', 0.5], [T0 + 0.3, 'tambor', 0.45],
    [at(62), 'whoosh2', 0.3], [at(62), 'brisa', 0.25, at(63) - at(62)], [T62.dep, 'whoosh2', 0.22],
    [T63.vira, 'pano', 0.3], [T63.corte, 'tocha', 0.4, at(64) - T63.corte], [tA63 - 0.12, 'whoosh2', 0.3], [tA63, 'chicote_a', 0.7],
    [at(64), 'tocha', 0.35, T64.capa - at(64)], [at(64) + 0.3, 'folhas', 0.35], [at(64) + 1.3, 'folhas', 0.3],
    [T64.cab + 0.1, 'baque', 0.25], [T64.capa + 0.15, 'pano', 0.5],
    [at(65), 'passos_b', 0.4], [T65.salve - 0.1, 'whoosh2', 0.25], [T65.salve + 0.2, 'multidao', 0.18, 1.6],
    [T65.rosto, 'baque', 0.6], [T65.rosto - 0.08, 'whoosh2', 0.3],
    [at(66), 'porta', 0.35], [T66.sai + 0.1, 'passos_b', 0.4], [T66.jesus + 0.2, 'passos_b', 0.3],
    [at(67), 'multidao', 0.22, at(69) - at(67)], [T67.para, 'whoosh2', 0.2],
    [T68, 'sino_grave', 0.32],
    [T70.nao, 'whoosh2', 0.3], [pw(70, 'gritaram') - 0.3, 'multidao', 0.4, T70.cruc - pw(70, 'gritaram') + 0.3],
    [T70.cruc, 'clamor', 0.6, T1 - T70.cruc], [T70.cruc + 0.15, 'tambor', 0.45], [T70.cruc2, 'tambor', 0.5],
  ];
  return { cenas, som };
})();
