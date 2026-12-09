// Bloco 9: o 7º momento, "o galo" (parte 9 do roteiro, frases 94 a 105), de LIMITES[8] a LIMITES[9].
// Lucas 22:60-62, Marcos 14:72, Lucas 23:49, João 19:26: o galo canta (mudo: só a animação e os arcos), a segunda vez;
// Jesus se volta e olha para Pedro; Pedro se lembra, sai e chora. Horas depois, as três cruzes de longe; os conhecidos
// de longe; o discípulo amado perto da cruz (a cruz cortada no alto, sem nome); "E Pedro?": a fogueira apagada; os
// quatro evangelhos; a cruz ao longe e o lugar vazio.
const BLOCO_9 = (() => {
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const T = {
    falando: pw(94, 'falando'), quando: pw(94, 'quando'), galo: pw(94, 'galo'), cantou: pw(94, 'cantou'),
    marcos: pw(95, 'marcos'), preciso: pw(95, 'preciso'), segunda: pw(95, 'segunda'), como: pw(95, 'como'), dito: pw(95, 'dito'),
    lucas96: pw(96, 'lucas'), nenhum: pw(96, 'nenhum'), senhor: pw(96, 'senhor'), voltou: pw(96, 'voltou-se'), olhou: pw(96, 'olhou'), pedro96: pw(96, 'pedro'),
    lembrou: pw(97, 'lembrou'), palavra: pw(97, 'palavra'),
    saiu: pw(98, 'saiu'), chorou: pw(99, 'chorou'), amargamente: pw(99, 'amargamente'),
    horas: pw(100, 'horas'), crucificado: pw(100, 'crucificado'),
    todos101: pw(101, 'todos'), conheciam: pw(101, 'conheciam'), longe: pw(101, 'longe'),
    discipulo: pw(102, 'discípulo'), aquele: pw(102, 'aquele'), amava: pw(102, 'amava'), perto: pw(102, 'perto'), cruz102: pw(102, 'cruz'),
    epedro: pw(103, 'pedro'),
    nenhum104: pw(104, 'nenhum'), quatro: pw(104, 'quatro'), evangelhos: pw(104, 'evangelhos'), pedro104: pw(104, 'pedro'), ali: pw(104, 'ali'),
    prometeu: pw(105, 'prometeu'), morrer: pw(105, 'morrer'), nao105: pw(105, 'não'), aparece: pw(105, 'aparece'), morte: pw(105, 'morte'),
  };
  const C = { galo: T.quando - 0.1 };
  const TOPO = 450, GX = 1560, GY = TOPO - 18;
  const doBloco3 = (i, tm, alt) => (typeof BLOCO_3 !== 'undefined' && BLOCO_3.cenas[i] ? BLOCO_3.cenas[i].f(tm).svg : alt);
  const ceiaAlt = (t) => { const { fundo, mesa } = salaCeia(t); return fundo + sentado({ x: 960, y: 780, s: 0.86, c: JESUS, t, face: { look: [0.6, 0.1], blink: piscar(t, 3), open: 0.3 * (0.5 + 0.5 * Math.sin(t * 9)) } }).tudo + mesa; };
  // o rosto calmo de Jesus (Lucas 22:61): olha direto, sem raiva
  const rostoJesus = (t, o = {}) => ({ look: [0, 0.15], blink: piscar(t, 5), lid: 0.25, brow: [[-0.35, 0.35], [-0.35, 0.35]], curve: -0.05, mw: 18, ...o });

  const scCartao = (t) => momento(t, T0, 7, 'O GALO');

  // ---------------------------------------------------------------- 94. "...quando o galo cantou."
  // Pedro ainda de boca aberta, de costas, perto do fogo; o galo no alto do muro; em "galo" a câmera corre até ele, e
  // ele canta, mudo (os arcos).
  function scGalo(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 700, fy: 900, fs: 0.8 });
    let s = chao + galo(GX, GY, 1.0, t, { canta: T.galo });
    s += figP(380, 860, 0.62, POVO(9), t, { olhar: 0.6, sil: '#2A1E18' }) + figP(1020, 860, 0.62, POVO(10), t, { olhar: -0.6, flip: true, sil: '#2A1E18' }) + fogo;
    const congela = E.out(prog(t, T.galo, T.galo + 0.3));
    s += sil(costas({ x: 760, y: 1250, s: 1.3, c: PEDRO, t, noShadow: true, tilt: lerp(-4, 6, congela), bob: resp(t) * 3 * (1 - congela),
      armL: { to: L2([-180, -300], [-120, -180], congela), hand: 'fist' }, armR: { to: L2([180, -300], [120, -180], congela), hand: 'fist' }, luz: [-1, 0.5] }).tudo, { op: 0.65, rim: 'pnRimQ', dx: -6, dy: -4 });
    const vai = E.inOut(prog(t, T.galo - 0.35, T.galo + 0.1));
    const cx = lerp(820, GX, vai), cy = lerp(620, GY - 80, vai), z = lerp(1.05, 2.3, vai) + empurra(t, T.galo + 0.05, 0.08);
    return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 95. "Marcos é mais preciso: era a segunda vez, como Jesus tinha dito."
  // O galo de perto canta de novo em "segunda"; em "como Jesus tinha dito", a memória da ceia (bloco 3).
  function scSegunda(t) {
    const m0 = T.como - 0.05, m1 = at(96) - 0.05;
    return comMem(t, m0, m1, () => {
      const { fundo, chao } = patioDentro(t, { fx: 700, fy: 900, fs: 0.8 });
      const s = chao + galo(GX, GY, 1.0, t, { canta: T.segunda - 0.1 });
      const z = lerp(2.4, 2.7, prog(t, at(95), m0)) + empurra(t, T.segunda, 0.08);
      return O_(V2(fundo, s, GX - 20, GY - 90, z, 0, 0, 0.35), { vig: 1.6 });
    }, (tt) => olhar(doBloco3(5, lerp(pw(29, 'antes'), pw(29, 'vezes') + 0.3, prog(tt, m0, m1)), ceiaAlt(tt)), 1000, 540, 1.1));
  }
  // ---------------------------------------------------------------- 96. "...o Senhor voltou-se e olhou diretamente para Pedro."
  // Plano geral: Jesus levado pelos guardas, saindo pela porta do outro lado do pátio; em "voltou-se" ele para e vira a
  // cabeça; em "olhou", o rosto dele de perto, calmo; em "Pedro", o contraplano: Pedro, de frente, paralisado.
  function scOlhar(t) {
    const tc = T.olhou - 0.12, tp = T.pedro96 - 0.12;
    if (t < tc) {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 520, fy: 960, fs: 0.8, porta: 1500 });
      let s = chao;
      const anda = prog(t, at(96), T.voltou), para = t > T.voltou;
      const vira = E.inOut(prog(t, T.voltou - 0.1, T.voltou + 0.4));
      const jx = lerp(1560, 1330, E.out(anda));
      s += figP(jx + 170, 772, 0.62, GUARDA(2), t, { flip: true, sil: '#2A1E18' }) + guardaTocha(jx - 160, 772, 0.62, t, 3, { flip: true });
      s += fig({ x: jx, y: 780, s: 0.6, c: JESUS, t, flip: vira < 0.5, noShadow: true, walk: para ? null : t * 6, face: rostoJesus(t, { look: [vira > 0.5 ? -0.85 : 0.85, 0.2] }),
        armL: { to: [-30, -210], hand: 'mitt', front: true }, armR: { to: [30, -210], hand: 'mitt', front: true } }).tudo;
      s += fogo + sil(figPedro({ x: 700, y: 1180, s: 1.05, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0.8, -0.1] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo, { op: 0.45, rim: 'pnRimQ', dx: 6, dy: -4 });
      const [cx, cy, z] = cmv(t, at(96), T.voltou + 0.3, [1000, 620, 1.0], [1150, 560, 1.22]);
      return O_(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.55 });
    }
    if (t < tp) {
      // o rosto de Jesus, de perto, olhando para a câmera (para Pedro)
      const fundo = noiteCruz(t, { cx: 600, cy: 340, cs: 0.4, lado: 1 });
      let s = muroPatio(t, { y: 900, topo: 520, fx: 960, porta: null, luz: 0.5 });
      const o = { x: 960, y: 1420, s: 2.0, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: rostoJesus(t, { blink: 0 }), armL: { to: [-30, -210], hand: 'mitt', front: true }, armR: { to: [30, -210], hand: 'mitt', front: true } };
      s += fig(o).tudo + calor(700, 600, 520, 0.4);
      const z = lerp(1.0, 1.06, prog(t, tc, tp));
      return O_(V2(fundo, s, 960, 1420 - 398 * 2 + 40, z, 0, 0, 0.3), { vig: 1.7 });
    }
    // o contraplano: Pedro
    const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 900, fs: 0.8 });
    const s = chao + fogo + figPedro({ x: 960, y: 1300, s: 1.5, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.1], wide: 0.6, lid: 0, blink: 0, brow: [[-0.7, 0.7], [-0.7, 0.7]], curve: -0.2, open: 0.15 }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo + calor(800, 560, 420, 0.45);
    const z = lerp(1.05, 1.15, prog(t, tp, at(97)));
    return O_(V2(fundo, s, 960, 1300 - 398 * 1.5 + 30, z, 0, 0, 0.35), { vig: 1.65 });
  }
  // ---------------------------------------------------------------- 97. "Pedro se lembrou da palavra de Jesus."
  function scLembrou(t) {
    const m0 = T.lembrou - 0.05, m1 = at(98) - 0.1;
    return comMem(t, m0, m1, () => {
      const { fundo, chao, fogo } = patioDentro(t, { fx: 400, fy: 900, fs: 0.8 });
      const s = chao + fogo + figPedro({ x: 960, y: 1300, s: 1.5, c: PEDRO, t, noShadow: true, face: caraPedro(t, { look: [0, 0.3], wide: 0.4, brow: [[-0.8, 0.7], [-0.8, 0.7]] }), armL: { to: [-100, -140] }, armR: { to: [104, -140] } }).tudo;
      return O_(V2(fundo, s, 960, 730, 1.2, 0, 0, 0.35), { vig: 1.7 });
    }, (tt) => olhar(doBloco3(5, lerp(pw(28, 'você'), pw(28, 'mim') + 0.3, prog(tt, m0, m1)), ceiaAlt(tt)), 1020, 520, 1.18));
  }
  // ---------------------------------------------------------------- 98. "Saiu dali."
  function scSaiu(t) {
    const { fundo, chao, fogo } = patioDentro(t, { fx: 500, fy: 900, fs: 0.8, porta: 1420 });
    const u = E.in(prog(t, at(98), at(99) + 0.2));
    const s = chao + fogo + costas({ x: lerp(900, 1400, u), y: lerp(1250, 760, u), s: lerp(1.25, 0.55, u), c: PEDRO, t, noShadow: true, walk: (t - at(98)) * 9, lean: 6, armL: { to: [-100, -150] }, armR: { to: [100, -150] }, luz: [-1, 0.4] }).tudo;
    return O_(V2(fundo, s, 1100, 600, 1.05, 0, 0, 0.35), { vig: 1.6 });
  }
  // ---------------------------------------------------------------- 99. "E chorou amargamente."
  // Do lado de fora, de noite, encostado no muro: Pedro desce até o chão e chora (as lágrimas descem).
  function scChora(t) {
    const fundo = noiteCruz(t, { cx: 1450, cy: 300, cs: 0.5, lado: -1 });
    let s = muroPatio(t, { y: 860, topo: 420, fx: 960, porta: null, luz: 0.15 });
    const desce = E.inOut(prog(t, at(99) - 0.2, T.amargamente));
    const solu = Math.sin(t * 7) * prog(t, T.chorou, T.chorou + 0.4);
    const o = { x: 960, y: 1000, s: 1.3, c: PEDRO, t, k: desce, pedro: true, tilt: 8 * desce + 2 * solu, lean: 4 * desce, bob: 4 * solu,
      face: caraPedro(t, { look: [0, 0.8], lid: 0.6, blink: 0, brow: [[-0.9, 0.75], [-0.9, 0.75]], curve: -0.7, mw: 22, mouth: 'o', open: 0.25 + 0.1 * solu }),
      hy: 62 * desce, armL: { to: [-40, -300], hand: 'mitt' }, armR: { to: [40, -300], hand: 'mitt' } };   // a cabeça baixa até as mãos, antebraços em pé (antes os cotovelos abriam na altura do ombro)
    s += sentado(o).tudo + lagrima(o.k ? { ...o, y: o.y + 140 * o.s * o.k } : o, t, prog(t, T.chorou - 0.2, T.chorou + 0.3));
    s += escurece(0.2, '#0A1430');
    const z = lerp(1.05, 1.3, E.inOut(prog(t, at(99), T1)));
    return O_(V2(fundo, s, 960, 640, lerp(1.05, 1.28, prog(t, at(99), at(100))), 0, 0, 0.3), { vig: 1.75 });
  }
  // ---------------------------------------------------------------- 100-101. as três cruzes, de longe; os conhecidos de longe (Lucas 23:49)
  function golgota(t, o = {}) {
    const id = 'pnGol' + (UID++);
    let f = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2230"/><stop offset="0.6" stop-color="#5A3E3E"/><stop offset="1" stop-color="#8A5E4A"/></linearGradient><rect x="-600" y="-500" width="3120" height="1700" fill="url(#${id})"/>`;
    f += OP(0.5, cloud(400 + 20 * Math.sin(t * 0.2), 200, 2.2, '#3A2E36', '#2A2228') + cloud(1500, 160, 2.6, '#3A2E36', '#2A2228'));
    const cx = o.cx ?? 1300, cy = o.cy ?? 520, cs = o.cs ?? 0.42;
    f += G(cx - 250 * cs * 2, cy + 60 * cs, cs * 0.8, cruzMadeira(-1, 0.3)) + G(cx + 250 * cs * 2, cy + 60 * cs, cs * 0.8, cruzMadeira(-1, 0.3));
    f += cruzMonte(cx, cy, cs, { rim: 0.3, cor: '#241C24' });
    return f;
  }
  function scCruzes(t) {
    const f = golgota(t);
    const z = lerp(1.25, 1.1, E.out(prog(t, at(100), at(101))));
    return O_(olhar(f, 1260, 470, z + empurra(t, T.crucificado, 0.04)), { vig: 1.6 });
  }
  function scLonge(t) {
    const f = golgota(t, { cx: 1500, cy: 470, cs: 0.36 });
    let s = `<path d="M -700 860 C 0 820 900 880 2620 840 L 2620 1600 L -700 1600 Z" fill="#2A2026" ${stk(5)}/>`;
    // os conhecidos e as mulheres da Galileia, de pé, longe, olhando para as cruzes
    [[260, 0.95, MULHER(0)], [400, 1.0, POVO(2)], [540, 0.92, MULHER(1)], [680, 1.02, DISC(5)], [820, 0.9, MULHER(2)], [960, 0.98, DISC(8)]].forEach(([x, k, c], i) => {
      s += figP(x, 880 + (i % 2) * 14, k * 0.85, c, t, { olhar: 0.8, sil: '#1A1418' });
    });
    const [cx, cy, z] = cmv(t, at(101), at(102), [1300, 560, 1.15], [800, 620, 1.0]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.5), { vig: 1.5 });
  }
  // ---------------------------------------------------------------- 102. o discípulo amado perto da cruz (João 19:26)
  // Ao pé da cruz do meio (cortada no alto): o discípulo, jovem, ao lado das mulheres, olha para cima.
  function scPerto(t) {
    const id = 'pnPt' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A30"/><stop offset="1" stop-color="#7A4E40"/></linearGradient><rect x="-600" y="-500" width="3120" height="1700" fill="url(#${id})"/>`;
    s += `<path d="M -700 900 C 0 870 900 920 2620 880 L 2620 1600 L -700 1600 Z" fill="#3A2A2A" ${stk(5)}/>`;
    s += G(1180, 940, 2.6, `<path d="M -19 4 L -17 -428 L 17 -432 L 19 4 Z" fill="#2E2220" ${stk(5, '#0A080C')}/>`) + `<path d="M 1110 950 Q 1180 900 1250 950 Z" fill="#2A2026"/>`;
    const olha = E.out(prog(t, T.aquele - 0.3, T.amava));
    s += fig({ x: 860, y: 1080, s: 1.05, c: JOAO, t, noShadow: true, bob: resp(t, 1) * 2, face: { look: [0.5, lerp(0, -0.9, olha)], blink: piscar(t, 4), lid: 0.2, brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.4, mw: 18 },
      armL: { to: [-100, -150] }, armR: { to: [60, -220], hand: 'mitt', front: true } }).tudo;
    s += fig({ x: 620, y: 1060, s: 0.98, c: MULHER(0), t, noShadow: true, face: { look: [0.6, -0.8], blink: piscar(t, 6), lid: 0.3, brow: [[-0.7, 0.6], [-0.7, 0.6]], curve: -0.5 }, armL: { to: [-40, -230], hand: 'mitt', front: true }, armR: { to: [40, -230], hand: 'mitt', front: true } }).tudo;
    const [cx, cy, z] = cmv(t, at(102), at(103), [880, 640, 1.15], [860, 580, 1.25]);
    return O_(olhar(s, cx, cy, z), { vig: 1.55 });
  }
  // ---------------------------------------------------------------- 103. "E Pedro?" A fogueira do pátio apagada, fumaça.
  function scApagada(t) {
    const { fundo, chao } = patioDentro(t, { fx: 960, fy: 880, fs: 0.9 });
    let s = chao.replace(/opacity="0\.9[0-9]*"/, 'opacity="0.2"') + escurece(0.45);
    s += `<ellipse cx="960" cy="880" rx="150" ry="36" fill="#1E1612" ${stk(5)}/>` + tora(810, 850, 950, 840, 30, t, 1) + tora(1110, 852, 970, 838, 30, t, 2);
    for (let k = 0; k < 7; k++) s += `<circle cx="${f1(900 + k * 20)}" cy="${f1(860 + Math.sin(k * 2) * 6)}" r="9" fill="#E2541E" opacity="${r3(0.35 + 0.25 * Math.sin(t * 3 + k))}"/>`;
    s += smoke(960, 840, t, 5, 103, 0.5, '#6E6862');
    return O_(V2(fundo, s, 960, 700, lerp(1.4, 1.5, prog(t, at(103), at(104))), 0, 0, 0.35), { vig: 1.8 });
  }
  // ---------------------------------------------------------------- 104. "Nenhum dos quatro evangelhos coloca Pedro ali."
  // Quatro rolos abertos lado a lado (cena inteira, como um cartão); em "Pedro ali", um contorno tracejado vazio.
  function scRolos(t) {
    let s = _fundoCartao(t, t - at(104), 104);
    ['MATEUS', 'MARCOS', 'LUCAS', 'JOÃO'].forEach((nm, i) => {
      const x = 960 + (i - 1.5) * 400, ab = EZ.over(prog(t, T.quatro - 0.2 + i * 0.12, T.quatro + 0.2 + i * 0.12));
      if (ab <= 0) return;
      const h = 380 * ab;
      let g = `<rect x="-140" y="${f1(-h / 2)}" width="280" height="${f1(h)}" fill="#EFE2C4" ${stk(6)}/>`;
      for (let l = 0; l < 7; l++) { const y = -h / 2 + 60 + l * 42; if (y < h / 2 - 30) g += `<rect x="-104" y="${f1(y)}" width="${170 + (l % 3) * 20}" height="9" rx="4.5" fill="#B9A882"/>`; }
      g += `<rect x="-160" y="${f1(-h / 2 - 30)}" width="320" height="38" rx="19" fill="#8A6A3A" ${stk(5)}/><rect x="-160" y="${f1(h / 2 - 8)}" width="320" height="38" rx="19" fill="#8A6A3A" ${stk(5)}/>`;
      g += `<text x="0" y="${f1(h / 2 + 100)}" text-anchor="middle" font-family="Gasoek One" font-size="46" fill="#E4B750" opacity="${r3(clamp(ab))}">${nm}</text>`;
      s += G(x, 400, 1, g);
    });
    const vz = E.out(prog(t, T.pedro104 - 0.1, T.ali + 0.2));
    if (vz > 0) s += OP(vz * (0.6 + 0.2 * Math.sin(t * 4)), `<g transform="translate(960 400)"><circle cx="0" cy="-120" r="60" fill="none" stroke="#FFF6E8" stroke-width="7" stroke-dasharray="16 12"/><path d="M -90 120 L -70 -40 Q 0 -70 70 -40 L 90 120 Z" fill="none" stroke="#FFF6E8" stroke-width="7" stroke-dasharray="16 12"/></g>`);
    const z = 1 + 0.04 * prog(t, at(104), at(105));
    return O_(cam(s, 960, 480, z), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 105. "O homem que prometeu morrer com Jesus não aparece na morte de Jesus."
  // A cruz ao longe; na frente, o contorno tracejado de Pedro, que some em "não aparece".
  function scVazio(t) {
    const f = golgota(t, { cx: 1300, cy: 520, cs: 0.4 });
    let s = `<path d="M -700 880 C 0 850 900 900 2620 860 L 2620 1600 L -700 1600 Z" fill="#2A2026" ${stk(5)}/>`;
    const some = 1 - E.inOut(prog(t, T.nao105 - 0.1, T.aparece + 0.4));
    if (some > 0.01) s += OP(some * (0.7 + 0.15 * Math.sin(t * 3)), `<g transform="translate(600 960) scale(1.1)"><circle cx="0" cy="-400" r="96" fill="none" stroke="#FFF6E8" stroke-width="8" stroke-dasharray="18 14"/><path d="M -110 0 L -96 -280 Q 0 -320 96 -280 L 110 0 Z" fill="none" stroke="#FFF6E8" stroke-width="8" stroke-dasharray="18 14"/></g>`);
    const [cx, cy, z] = cmv(t, at(105), T1, [800, 600, 1.15], [1100, 520, 1.0]);
    return O_(V2(f, s, cx, cy, z, 0, 0, 0.5), { vig: 1.6 });
  }

  const cenas = [
    { a: T0, b: C.galo, f: scCartao, ref: null, cut: true, dark: true },
    { a: C.galo, b: at(95), f: scGalo, ref: [[seg(94), 'Lucas 22:60']], cut: true },
    { a: at(95), b: at(96), f: scSegunda, ref: [[seg(95), 'Marcos 14:72']], cut: true },
    { a: at(96), b: at(97), f: scOlhar, ref: [[seg(96), 'Lucas 22:61']], cut: true },
    { a: at(97), b: at(98), f: scLembrou, ref: null, cut: true },
    { a: at(98), b: at(99), f: scSaiu, ref: [[seg(98), 'Lucas 22:62']], cut: true },
    { a: at(99), b: at(100), f: scChora, ref: null, cut: true },
    { a: at(100), b: at(101), f: scCruzes, ref: null, cut: true },
    { a: at(101), b: at(102), f: scLonge, ref: [[seg(101), 'Lucas 23:49']], cut: true },
    { a: at(102), b: at(103), f: scPerto, ref: [[seg(102), 'João 19:26']], cut: true },
    { a: at(103), b: at(104), f: scApagada, ref: null, cut: true },
    { a: at(104), b: at(105), f: scRolos, ref: null, cut: true, dark: true },
    { a: at(105), b: T1, f: scVazio, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.64], [T0 + 0.3, 'tambor', 0.5],
    [C.galo - 0.1, 'whoosh2', 0.3], [C.galo, 'fogo', 0.25, at(96) - C.galo], [T.galo - 0.35, 'whoosh2', 0.5], [T.galo, 'sino_grave', 0.4],
    [at(95) - 0.05, 'whoosh2', 0.3], [T.segunda - 0.1, 'sino_grave', 0.35], [T.como - 0.15, 'whoosh2', 0.45], [T.como, 'projetor', 0.3, at(96) - T.como],
    [at(96) - 0.1, 'whoosh2', 0.35], [at(96), 'passos_b', 0.25], [T.voltou, 'pano', 0.3], [T.olhou - 0.12, 'whoosh2', 0.3], [T.olhou, 'coracao', 0.45], [T.pedro96 - 0.12, 'whoosh2', 0.3], [T.pedro96, 'coracao', 0.5],
    [T.lembrou - 0.15, 'whoosh2', 0.45], [T.lembrou, 'projetor', 0.3, at(98) - T.lembrou], [at(98) - 0.15, 'whoosh2', 0.45],
    [at(98), 'corrida', 0.4], [at(99) - 0.1, 'whoosh2', 0.3], [at(99), 'vento_a', 0.3, at(100) - at(99)], [T.chorou, 'pano', 0.25],
    [at(100) - 0.1, 'whoosh2', 0.35], [at(100), 'vento_a', 0.35, at(103) - at(100)], [T.crucificado + 0.1, 'baque', 0.45], [T.crucificado + 0.1, 'sino_grave', 0.4],
    [at(101) - 0.1, 'whoosh2', 0.25], [at(102) - 0.1, 'whoosh2', 0.25], [T.amava, 'coracao', 0.3],
    [at(103) - 0.1, 'whoosh2', 0.35], [at(103), 'brasas', 0.25, at(104) - at(103)],
    [at(104) - 0.05, 'whoosh2', 0.3], ...[0, 1, 2, 3].map((i) => [T.quatro + i * 0.12, 'pergaminho', 0.3]), [T.pedro104, 'sugada', 0.3],
    [at(105) - 0.1, 'whoosh2', 0.3], [at(105), 'vento_a', 0.3, T1 - at(105)], [T.aparece, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();
