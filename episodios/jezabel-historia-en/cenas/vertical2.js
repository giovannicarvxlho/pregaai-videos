// ====================================================================== curto 2, cenas verticais (frases 103 a 126)
// "O que Elias pediu depois do fogo" (curto-2-roteiro.md), desenhado para a tela em pé, pedido do Giovanni em
// 2026-11-30 ("a animação parece que nunca está centralizada ... poderia gerar exclusivo para vertical?").
// Mesmos personagens, cenários e peças do longo (BLOCO_2.pecas e BLOCO_3.pecas), mas cada cena é composta para a
// janela vertical que o layout foco mostra: x de 656 a 1264 e y de 0 a 1080 da cena 16:9 (o corte.json fixa a
// janela no centro, z 1, sem empurrar). Dentro dela a câmera de cada cena (V) escolhe o ponto do mundo e o zoom.
// Na janela: o gancho do 1º quadro fica em y ~160 a 320, a legenda em y ~725 a 815; rosto e mão que importam ficam
// fora dessas faixas. Os tempos saem das palavras da narração nova (SEGS 103 a 126).
const BLOCO_V2 = (() => {
  if (typeof CURTO2_INI === 'undefined') return { cenas: [], som: [] };
  const P = 103, A = BLOCO_2.pecas, B = BLOCO_3.pecas;
  const { V, O, glow, clarao, carmelo, altarSenhor, altarBaal, MD, fileiraP, ajoelha, colunaFogo, fogueira, centelhas, fumaca, corvo, cajadoP, SIL, blur, mix } = A;
  const { tela, gradV, luzLado, brilho, borra, giraPt, local, estrela, sentado, giesta, paoBrasas, crepusculo, fundoNoite, areia, elDeitado, noiteDeserto, maoAnel, ELM, ELD, ELX, ELY, TARDE, DIA } = B;
  const esc3 = B.escuro;
  const sI = (k) => SEGS[P + k][0], sF = (k) => SEGS[P + k][1];
  const w = (k, pal, d = 0) => { const s = SEGS[P + k], ps = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); const i = ps.findIndex((p) => p.replace(/[^\p{L}]/gu, '').toLowerCase() === pal); if (i < 0) console.error(`curto 2: "${pal}" não está na frase ${P + k}`); return (i >= 0 ? s[4][i] : s[0]) + d; };
  const ini = (k) => (k === 0 ? sI(0) - 1.4 : sI(k) - 0.12);
  const fimK = (k) => (P + k + 1 < SEGS.length ? SEGS[P + k + 1][0] - 0.12 : CURTO2_FIM + 0.2);
  const boca = (t, k) => falar(t, sI(k), sF(k));
  const FOGO1 = w(0, 'fell'), FOGO2 = w(9, 'fell');
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const cena = (k0, k1, f, ref = null) => ({ a: ini(k0), b: fimK(k1), f, ref, dark: true, cut: true });

  // ---------------------------------------------------------------- 0 e 1. o fogo cai; "o mais estranho não foi isso"
  // Elias de joelhos embaixo, o altar no meio, o céu se abre em cima e a coluna de fogo desce na vertical
  function vFogoGancho(t) {
    const a = ini(0), tP = w(0, 'asked') - 0.3, ergue = EZ.over(prog(t, tP, tP + 0.45)), bateu = t >= FOGO1, d = t - FOGO1;
    const tM = sI(1), apaga = E.inOut(prog(t, tM, tM + 1.6)), tD = w(1, 'after') - 0.2, baixa = E.inOut(prog(t, tD - 0.6, tD + 0.3));
    const ab = E.out(prog(t, tP, tP + 0.8)), desce = Math.pow(prog(t, tP + 0.3, FOGO1), 1.6);
    const AX = 960, AY = 690, AS = 0.62;
    let s = carmelo(t, { tarde: 1, sangue: 0.55 + 0.3 * apaga, sol: [-400, 800], hz: 640, mar: false, nuvens: false });
    s += `<rect x="-1000" y="-800" width="3920" height="2000" fill="#1E1028" opacity="${r3(0.55 * (1 - ab * 0.3) + 0.25 * apaga)}"/>`;
    s += glow(AX, -60, 200 + 600 * ab, 0.8 * ab * (1 - apaga * 0.7), 'jzGlowW') + raios(t, AX, -60, { c: '#FFE6B0', op: 0.35 * ab * (1 - apaga), r0: 160 + 160 * ab, n: 14 });
    s += altarSenhor(AX, AY, AS, t, { agua: 1, brasa: bateu ? 0.25 * clamp(d * 2) : 0, lenha: bateu ? clamp(d * 0.5) : 0, boi: bateu ? clamp(d * 0.6) : 0 });
    const yb = bateu ? AY - 190 * AS : lerp(-300, AY - 190 * AS, desce);
    s += colunaFogo(AX, -700, yb, bateu ? 210 : 150, t, (t > tP + 0.3 ? 1 : 0) * (1 - apaga));
    if (bateu) {
      const q = E.out(prog(t, FOGO1, FOGO1 + 0.6));
      s += `<ellipse cx="${AX}" cy="${AY + 6}" rx="${f1(60 + 700 * q)}" ry="${f1(10 + 60 * q)}" fill="none" stroke="#FFF2C8" stroke-width="${f1(20 * (1 - q) + 2)}" opacity="${r3(0.85 * (1 - q))}"/>`;
      s += fogueira(AX, AY - 190 * AS, 330 * (1 - 0.5 * apaga), 300 * clamp(d * 4) * (1 - 0.55 * apaga), t, 7, { n: 6 }) + centelhas(AX, AY - 100, t, 22, 5, 300, 600, 1 - apaga);
    }
    const el = ajoelha({ x: 960, s: 1.3, c: ELM, t, bob: Math.sin(t * 1.6) * 1.5, tilt: lerp(0, -3, ergue) + 6 * baixa, hy: -6 * ergue + 10 * baixa,
      face: { look: [0, lerp(lerp(0.2, -0.95, ergue), 0.9, baixa)], blink: ergue > 0.5 && baixa < 0.3 ? 1 : piscar(t, 2), brow: [[-0.2 * ergue - 0.5 * baixa, 0.4 * ergue + 0.5 * baixa], [-0.2 * ergue - 0.5 * baixa, 0.4 * ergue + 0.5 * baixa]], curve: -0.4 * baixa, lid: 0.45 * baixa },
      armL: { to: lerp2(lerp2([-90, -170], [-190, -560], ergue), [-80, -180], baixa), hand: ergue > 0.4 && baixa < 0.5 ? 'open' : 'mitt', l1: 104, l2: 100 },
      armR: { to: lerp2(lerp2([90, -170], [190, -560], ergue), [80, -180], baixa), hand: ergue > 0.4 && baixa < 0.5 ? 'open' : 'mitt', l1: 104, l2: 100 } }, 1350);
    s += el.tudo;
    const [sx, sy] = tremor(t, FOGO1, 26, 0.6);
    // a câmera: o quadro todo (céu, altar e Elias) e, no "mais estranho", desce até o rosto dele
    const M2 = tM + 1.7, wy = kf(t, [[a, 560], [FOGO1 + 0.6, 560], [tM + 0.4, 600, E.inOut], [M2, 1018, E.inOut], [fimK(1), 1030]]), z = kf(t, [[a, 1.0], [FOGO1, 1.0], [FOGO1 + 0.15, 1.04, E.out], [tM + 0.4, 1.06], [M2, 1.95, E.inOut], [fimK(1), 2.1]]);
    return O(V(s, 960, wy, z, [sx, sy]) + clarao(t, FOGO1, 0.3, 0.9), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2. "batalha enorme ... fundo do poço": a noite no deserto
  function vPoco(t) {
    const a = ini(2), b = fimK(2), p = E.inOut(prog(t, a, b));
    let s = noiteDeserto(t, 1) + tela('#141428', 0.3);
    s += OP(1, stars(t, 70, 61, 900, 0.95).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${f1(+y - 560)}"`));
    s += giesta(1000, 905, 0.95, t, { cor: '#3A4436', galho: '#3A2E28' });
    s += sentado({ x: 930, y: 905, s: 0.85, c: ELM, t, hy: 22, tilt: 8, cloakWind: 0, face: { look: [0.1, 0.95], lid: 0.8, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.7, blink: 1 }, armL: { to: [-26, -236], front: true }, armR: { to: [26, -232], front: true } }).tudo;
    s += tela('#0E1030', 0.22);
    return O(V(s, 960, lerp(120, 760, p), lerp(1.0, 1.35, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 3. "Era Elias ... sozinho contra 450 profetas de Baal"
  // em pé: Elias sozinho no alto da pedra e, embaixo, o mar vermelho dos profetas de Baal
  function vSozinho(t) {
    const a = ini(3), tQ = w(3, 'four') - 0.3, desce = E.inOut(prog(t, tQ, tQ + 1.2));
    let s = carmelo(t, { sol: [1180, 120], hz: 420 });
    // a pedra onde ele está
    s += `<path d="M 760 470 C 780 420 1140 410 1170 470 L 1230 620 L 700 620 Z" fill="#B49A74" ${stk(7)}/><path d="M 800 500 Q 960 470 1120 505" fill="none" stroke="#9A8060" stroke-width="6"/>`;
    const el = fig({ x: 960, y: 480, s: 0.62, c: ELM, t, bob: Math.sin(t * 2) * 2, cloakWind: 0.2 + 0.05 * Math.sin(t * 3),
      face: { look: [0, 0.8], brow: [[0.5, 0], [0.5, 0]], blink: piscar(t, 0.8), curve: -0.1 }, armR: { to: [120, -210], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } });
    s += el.tudo;
    // os 450, em fileiras, do pé da pedra até a frente
    s += MD(t, { x0: 380, x1: 1540, y0: 660, y1: 1260, fileiras: 6, n: 14, s0: 0.32, s1: 0.92, c: BAALITA, seed: 19, olhar: 0, bracos: (i, tt) => 0.1 + 0.12 * Math.max(0, Math.sin(tt * 2 + i)), pula: 0 });
    s += ciscos(t * 4, 600, 200, 800, 800, 8, 3, '#FFF4DA');
    return O(V(s, 960, lerp(330, 760, desce), lerp(1.25, 1.0, desce)), { vig: 1 });
  }

  // ---------------------------------------------------------------- 4. "O deus que respondesse com fogo, esse era Deus."
  function vCombinado(t) {
    const a = ini(4), tF = w(4, 'fire') - 0.2, tD = w(4, 'he') - 0.05, pC = EZ.over(prog(t, tF, tF + 0.25)), acena = t > tD ? Math.sin(prog(t, tD, tD + 0.5) * PI * 2) * 6 : 0;
    let s = borra(carmelo(t, { sol: [1300, 130] }) + altarBaal(700, 860, 0.7, t) + altarSenhor(1250, 880, 0.55, t, { ruina: true }), 5);
    const el = fig({ x: 960, y: 1100, s: 1.55, c: ELM, t, bob: Math.sin(t * 2.2) * 2, tilt: -2 * pC, hy: acena * 0.8,
      face: { look: [0, lerp(0.15, -0.9, pC)], brow: [[0.5 + 0.3 * pC, 0.2 * pC], [0.5 + 0.3 * pC, 0.2 * pC]], blink: piscar(t, 1.4), curve: -0.05 },
      armL: { to: [-110, -150], hand: 'mitt', l1: 104, l2: 100 }, armR: { to: [lerp(116, 110, pC), lerp(-150, -560, pC) + acena], hand: pC > 0.3 ? 'point' : 'mitt', l1: 106, l2: 102 } });
    s += el.tudo;
    return O(V(s, 960, lerp(470, 420, pC), 1.0 + 0.04 * prog(t, a, fimK(4))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 5. "Eles gritaram a manhã inteira e nada aconteceu."
  function vClamor(t) {
    const a = ini(5), b = fimK(5), u = prog(t, a, b), cansa = E.inOut(prog(t, a + 1.6, b));
    const sol = [lerp(760, 1180, u), lerp(170, 110, Math.sin(u * PI))];
    let s = carmelo(t, { tarde: 0.3 * u, sol, mar: false, hz: 520 });
    const pula = lerp(26, 8, cansa), br = lerp(1, 0.4, cansa);
    s += MD(t, { x0: 600, x1: 1320, y0: 620, y1: 700, fileiras: 2, n: 8, s0: 0.34, s1: 0.44, c: BAALITA, seed: 43, bracos: (i, tt) => br * (0.7 + 0.3 * Math.sin(tt * 7 + i)), pula, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 8 + i)) });
    s += altarBaal(960, 790, 0.78, t);
    s += MD(t, { x0: 560, x1: 1360, y0: 900, y1: 1120, fileiras: 2, n: 5, s0: 0.8, s1: 1.05, c: (i) => BAALITA(i + 7), seed: 47, bracos: (i, tt) => br * (0.75 + 0.25 * Math.sin(tt * 6 + i * 1.3)), pula: pula * 1.2, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 9 + i)) });
    const [sx, sy] = [Math.sin(t * 23) * 4 * br, Math.abs(Math.sin(t * 12)) * 5 * br];
    return O(V(s, 960, 520, lerp(1.0, 1.06, u), [sx, sy]), { vig: 1 });
  }

  // ---------------------------------------------------------------- 6 e 7. a zombaria de Elias (1 Kings 18:27)
  function vZomba(t) {
    const a = ini(6), tG = w(7, 'shout') - 0.2, tV = w(7, 'journey') - 0.2, tD = w(7, 'sleeping') - 0.25;
    const mao = EZ.over(prog(t, tG, tG + 0.3)) * (1 - E.inOut(prog(t, tV - 0.3, tV))), dorme = E.inOut(prog(t, tD, tD + 0.35)), viaja = E.inOut(prog(t, tV - 0.2, tV + 0.3)) * (1 - dorme);
    const fala = t >= sI(7) ? boca(t, 7) : 0, ri = E.inOut(prog(t, a + 0.4, a + 1.2));
    let s = borra(carmelo(t, { tarde: 0.4, sol: [1250, 150], mar: false }) + MD(t, { x0: 560, x1: 1360, y0: 700, y1: 820, fileiras: 2, n: 8, s0: 0.5, s1: 0.7, c: BAALITA, seed: 51, bracos: (i, tt) => 0.8 + 0.2 * Math.sin(tt * 7 + i), pula: 14, olhar: 0 }), 6);
    const armR = dorme > 0.01 ? { to: lerp2([100, -200], [36, -400], dorme), hand: 'open', front: true } : viaja > 0.01 ? { to: lerp2([110, -160], [230, -330], viaja), hand: 'point' } : { to: lerp2([110, -160], [70, -380], mao), hand: mao > 0.3 ? 'open' : 'mitt', front: mao > 0.3 };
    const el = fig({ x: 960, y: 1180, s: 1.9, c: ELM, t, bob: Math.sin(t * 2) * 2, tilt: lerp(0, -5, ri) + 9 * dorme, hy: fala * 6,
      face: { look: [lerp(0, -0.5, ri), 0.1], smirk: 0.9 * ri, curve: 0.25 * ri, lid: lerp(0.1, 0.35, ri), brow: [[lerp(0.2, 0.7, ri), 0.1], [lerp(0.2, -0.3, ri), 0.5 * ri]], open: fala, mw: 22, blink: fala > 0.05 ? 0 : piscar(t, 1.1) },
      armL: { to: [-104, -140] }, armR });
    s += el.tras + el.corpo + el.bracoL + el.ombros + el.cabeca + el.bracoR;
    return O(V(s, 960, 470, 1.0 + 0.04 * prog(t, a, fimK(7))), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 8. "Eles gritaram até a tarde e nada."
  function vNada(t) {
    const a = ini(8), b = fimK(8), u = prog(t, a, b);
    let s = carmelo(t, { tarde: 1, sol: [1180, lerp(300, 380, u)], mar: false, nuvens: false, hz: 540 });
    s += altarBaal(960, 760, 1.0, t);
    const p1 = ajoelha({ x: 800, s: 0.95, c: BAALITA(2), t, tilt: -8, hy: 18, face: { lid: 0.65, curve: -0.5, mouth: 'o', open: 0.4 + 0.2 * Math.sin(t * 6), sweat: true, look: [0.3, 0.6], brow: [[-0.6, 0.3], [-0.6, 0.3]] }, armL: { to: [-118, -60] }, armR: { to: [118, -60] } }, 1060);
    const p2 = ajoelha({ x: 1130, s: 0.85, c: BAALITA(5), t, tilt: 10, hy: 22, face: { blink: 1, curve: -0.4, sweat: true }, armL: { to: [-40, -330], hand: 'open', front: true }, armR: { to: [110, -80] } }, 1050);
    s += p1.tudo + p2.tudo;
    const cx = lerp(600, 1400, u);
    s += corvo(cx, 230 - Math.sin(u * PI) * 60, 0.8, t * 13) + corvo(cx - 150, 280 - Math.sin(u * PI) * 40, 0.6, t * 12 + 1);
    return O(V(s, 960, 520, lerp(1.0, 1.05, u)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 9. "Então chegou a vez de Elias. Ele orou, e o fogo caiu ... até a água da valeta."
  function vFogo(t) {
    const a = ini(9), tO = w(9, 'prayed') - 0.35, ergue = EZ.over(prog(t, tO, tO + 0.4)), bateu = t >= FOGO2, d = t - FOGO2;
    const tS = w(9, 'sacrifice'), tL = w(9, 'wood'), tPe = w(9, 'stones'), tA = w(9, 'water');
    const ab = E.out(prog(t, tO + 0.2, tO + 0.9)), desce = Math.pow(prog(t, tO + 0.5, FOGO2), 1.6);
    const AX = 960, AY = 760, AS = 0.75;
    let s = carmelo(t, { tarde: 1, sangue: 0.55, sol: [-400, 800], hz: 640, mar: false, nuvens: false });
    s += `<rect x="-1000" y="-800" width="3920" height="2000" fill="#1E1028" opacity="${r3(0.6 * (1 - ab * 0.25))}"/>`;
    s += glow(AX, -60, 220 + 700 * ab, 0.85 * ab, 'jzGlowW') + raios(t, AX, -60, { c: '#FFE6B0', op: 0.4 * ab, r0: 160 + 200 * ab, n: 16 });
    const boi = bateu ? clamp(0.3 + 0.7 * prog(t, tS - 0.2, tS + 0.8)) : 0, len = bateu ? clamp(0.25 + 0.75 * prog(t, tL - 0.3, tL + 0.5)) : 0;
    const ped = bateu ? E.inOut(prog(t, tPe - 0.3, tPe + 0.6)) : 0, agua = bateu ? 1 - E.inOut(prog(t, tA - 0.3, tA + 0.7)) : 1;
    s += altarSenhor(AX, AY, AS, t, { agua, brasa: bateu ? 0.2 + 0.6 * ped : 0, lenha: len, boi });
    const yb = bateu ? AY - 190 * AS : lerp(-300, AY - 190 * AS, desce);
    s += colunaFogo(AX, -700, yb, bateu ? 250 : 170, t, (t > tO + 0.5 ? 1 : 0) * (1 - prog(t, FOGO2 + 1.2, FOGO2 + 3)));
    if (bateu) {
      const q = E.out(prog(t, FOGO2, FOGO2 + 0.7));
      s += `<ellipse cx="${AX}" cy="${AY + 8}" rx="${f1(60 + 900 * q)}" ry="${f1(10 + 70 * q)}" fill="none" stroke="#FFF2C8" stroke-width="${f1(22 * (1 - q) + 2)}" opacity="${r3(0.85 * (1 - q))}"/>`;
      s += fogueira(AX, AY - 190 * AS, 420 + 120 * ped, (300 + 160 * ped) * clamp(d * 4), t, 11, { n: 8, halo: 1.3 }) + fumaca(AX, AY - 500, t, 8, 3, 360, 0.3) + centelhas(AX, AY - 160, t, 34, 9, 420, 800);
      // a água da valeta ferve e some em vapor
      if (tA - 0.4 < t) s += fumaca(AX, AY + 10, t, 6, 21, 460, 0.45 * (1 - agua), '#EDE6E0');
    }
    const el = ajoelha({ x: 960, s: 1.25, c: ELM, t, bob: Math.sin(t * 1.6) * 1.5, tilt: lerp(0, -3, ergue), hy: -6 * ergue,
      face: { look: [0, lerp(0.2, -0.95, ergue)], blink: ergue > 0.5 ? 1 : piscar(t, 2), brow: [[-0.2 * ergue, 0.4 * ergue], [-0.2 * ergue, 0.4 * ergue]], curve: 0 },
      armL: { to: lerp2([-90, -170], [-190, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 }, armR: { to: lerp2([90, -170], [190, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 } }, 1380);
    s += bateu ? SIL(el.tudo) : el.tudo;
    const [sx, sy] = tremor(t, FOGO2, 30, 0.7);
    // câmera: Elias orando (embaixo) -> o céu se abrindo -> o altar engolido pelo fogo, cada vez mais perto
    const wy = kf(t, [[a, 640], [tO + 0.3, 640], [FOGO2 - 0.2, 420, E.inOut], [FOGO2 + 0.6, 560, E.out], [tPe, 640, E.inOut], [fimK(9), 700, E.inOut]]);
    const z = kf(t, [[a, 1.15], [tO + 0.3, 1.15], [FOGO2 - 0.2, 1.0, E.inOut], [FOGO2 + 0.15, 1.05, E.out], [tS, 1.15, E.inOut], [tPe, 1.45, E.inOut], [fimK(9), 1.7, E.inOut]]);
    return O(V(s, 960, wy, z, [sx, sy]) + clarao(t, FOGO2, 0.3, 0.95), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 10. "Porém, depois chegou um recado da rainha Jezabel:"
  function vRainha(t) {
    const a = ini(10), b = fimK(10), tJ = w(10, 'jezebel') - 0.3, vira = E.inOut(prog(t, tJ, tJ + 0.4));
    let s = salaoW(t, { noite: true });
    const jz = fig({ x: 960, y: 1010, s: 1.2, c: JEZ, crown: true, t, bob: Math.sin(t * 2) * 2, tilt: -2 + 3 * vira,
      face: { liner: [1, 1], look: [lerp(0.8, 0, vira), lerp(0.2, 0.05, vira)], lid: 0.45, smirk: lerp(0.3, 0.9, vira), curve: lerp(0, 0.35, vira), brow: [[0.5, 0], [-0.2, 0.4]], blink: piscar(t, 1.7), glint: 0.4 },
      armL: { to: [-60, -190], front: true }, armR: { to: [lerp(150, 230, vira), lerp(-170, -330, vira)], hand: 'fist', l1: 106, l2: 102, prop: (x, y) => pergaminho(x, y - 30, 0.32, { aberto: 0, rot: 80 }) } });
    s += jz.tudo + luzLado(400, 1500, '#08030A', 0.45, '#FF6A3A', 0.15);
    return O(V(s, 960, lerp(560, 470, E.inOut(prog(t, a, b))), lerp(1.0, 1.2, E.inOut(prog(t, a, b)))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 11. o recado, na boca dela (1 Kings 19:2)
  function vRecado(t) {
    const k = 11, a = ini(k), b = fimK(k), fala = boca(t, k), tC = w(k, 'deal') - 0.16, tR = w(k, 'severely'), tD = w(k, 'killed');
    const sobe = EZ.over(prog(t, tC, tC + 0.28)), aperta = prog(t, tR - 0.1, tR + 0.5), sh = Math.sin(aperta * PI * 5) * 10 * (1 - aperta), fimS = E.inOut(prog(t, tD, b));
    const jz = fig({ x: 960, y: 1240, s: 2.0, c: JEZ, crown: true, noShadow: true, t, hy: fala * 7, tilt: Math.sin(t * 1.7) * 1.5 - 3 * sobe + 4 * fimS, bob: Math.sin(t * 2.1) * 2.5,
      face: { liner: [1, 1], lid: lerp(0.32, 0.52, fimS), smirk: lerp(0.35, 1, fimS), curve: lerp(-0.05, 0.5, fimS), open: fala, mw: 28, look: [0.05, 0.05], brow: [[lerp(0.5, 0.85, sobe), 0.05], [lerp(0.4, -0.3, fimS), lerp(0.2, 0.7, fimS)]], blink: fala > 0.05 ? 0 : piscar(t, 1.4), glint: 0.3 + 0.3 * Math.sin(t * 2.3) },
      armL: { to: [-104, -140] }, armR: { to: [lerp(112, 170, sobe) + sh, lerp(-120, -378, sobe) + sh * 0.6], hand: sobe > 0.3 ? 'fist' : 'mitt', l1: 100, l2: 96 } });
    let s = fundoNoite(t, 1.5, 420, lamparina(700, 1040, 2.2, t));
    s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR + luzLado(600, 1400, '#FF3A1E', 0.3, '#08030A', 0.55);
    return O(V(s, 960, 460, kf(t, [[a, 1.0], [tC, 1.04], [tC + 0.3, 1.1, E.out], [b, 1.16]])), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 12. "Traduzindo: amanhã, a esta hora, você morre."
  function vLe(t) {
    const k = 12, a = ini(k), b = fimK(k), tA = w(k, 'tomorrow'), tM = w(k, 'dead') - 0.1, susto = EZ.over(prog(t, tA - 0.06, tA + 0.18)), gela = EZ.over(prog(t, tM, tM + 0.2));
    const lx = Math.sin((t - a) * 7.5) * 0.35 * (1 - susto);
    const el = fig({ x: 960, y: 1230, s: 2.0, c: ELM, noShadow: true, t, hy: 6 - susto * 16, bob: Math.sin(t * 2) * 2, cloakWind: 0.1,
      face: { look: [lx, lerp(0.8, 0.3, susto)], wide: susto * 0.8 + 0.2 * gela, brow: [[lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)], [lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)]], mouth: susto > 0.5 ? 'o' : null, curve: -0.2, sweat: gela > 0.3, blink: piscar(t, 2.2) * (1 - susto) },
      armL: { to: [-86, -208], front: true, hand: 'mitt' }, armR: { to: [86, -208], front: true, hand: 'mitt' } });
    let s = borra(`<g transform="translate(960 540) scale(1.4) translate(-960 -540)">${crepusculo(t, { solX: 1150, solY: 620, jx: 760 })}</g>`);
    s += el.tras + el.corpo + el.ombros + el.cabeca;
    const treme = susto * Math.sin(t * 50) * 3;
    s += pergaminho(960 + treme, 1230 - 208 * 2.0, 0.9, { aberto: 1, h: 230, rot: -2 + treme * 0.3 }) + el.bracoL + el.bracoR;
    s += luzLado(400, 1500, '#FF7A3A', 0.0, '#14060C', 0.45);
    return O(V(s, 960, 470, kf(t, [[a, 1.0], [tA - 0.06, 1.03], [tA + 0.12, 1.08, E.out], [b, 1.12]])), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 13. "E o homem que desafiou 450 ... teve medo. E fugiu."
  function vMedo(t) {
    const k = 13, a = ini(k), b = fimK(k), tT = w(k, 'was') - 0.15, tF = w(k, 'ran') - 0.35;
    if (t < tT) {
      // a lembrança do Carmelo, em sépia: ele de braços erguidos diante do fogo
      const u = prog(t, a, tT);
      let s = carmelo(t, { tarde: 1, sol: [-400, 800], mar: false, nuvens: false, hz: 620 }) + fogueira(960, 640, 380, 360, t, 7, { n: 6 }) + altarSenhor(960, 760, 0.62, t, { brasa: 0.6, lenha: 1, boi: 1, agua: 0 });
      s += fig({ x: 960, y: 1130, s: 1.3, c: ELM, t, face: { look: [0, -0.9], blink: 1 }, armL: { to: [-200, -560], hand: 'open' }, armR: { to: [200, -560], hand: 'open' } }).tudo;
      s = `<g filter="url(#jzSepia)">${s}</g>` + tela('#2A2016', 0.25);
      return O(V(s, 960, 560, lerp(1.0, 1.08, u)), { vig: 1.3 });
    }
    if (t < tF) {
      const t0 = tT, tr = Math.sin(t * 46) * 3, tras = kf(t, [[t0, 0.2], [t0 + 0.1, -0.95, EZ.snap], [t0 + 0.5, -0.95], [t0 + 0.6, 0.9, EZ.snap]]);
      const el = fig({ x: 960 + tr, y: 1260, s: 2.1, c: ELM, noShadow: true, t, hy: -6, hx: tr * 0.5, bob: Math.sin(t * 11) * 2, tilt: tras * -4, cloakWind: 0,
        face: { look: [tras, 0.1], wide: 0.95, brow: [[-0.85, 0.9], [-0.85, 0.9]], mouth: 'o', open: 0.1, mw: 18, sweat: true },
        armL: { to: [-78, -330], hand: 'open', front: true }, armR: { to: [78, -334], hand: 'open', front: true } });
      let s = borra(`<g transform="translate(960 540) scale(1.5) translate(-960 -540)">${crepusculo(t, { solX: 1150, solY: 700, jx: 760 })}</g>`) + tela('#14081A', 0.35) + el.tudo;
      s += esc3(960, 500, 900, '#3A0610', 0.5, 0.4);
      return O(V(s, 960, 470, kf(t, [[t0, 1.1], [t0 + 0.12, 1.18, E.out], [tF, 1.22]])), { vig: 1.4 });
    }
    // a fuga, de noite: corre olhando para trás
    const u = t - tF, ph = t * 15.5, sw = Math.sin(ph);
    let s = ceu('noite', t, { luaX: 1150, luaY: 150, seed: 11, yMax: 560 });
    s += hills(610, 70, 0.0026, 91, '#2E2A40', u * 120, -600, 2520) + hills(700, 60, 0.0036, 93, '#262236', u * 340, -600, 2520);
    s += rect(-600, 800, 3120, 900, '#2A2430') + `<line x1="-600" y1="800" x2="2520" y2="800" stroke="#14101A" stroke-width="5"/>`;
    const tras = kf(t, [[tF, 0.85], [tF + 0.5, 0.85], [tF + 0.62, -1, EZ.snap], [tF + 1.1, -1], [tF + 1.22, 0.85, EZ.snap]]);
    s += rastro(900, 890, t, { n: 7, len: 380, s: 0.6, rate: 2.4, c: '#4A4250' });
    s += fig({ x: 960, y: 900 - 56, s: 1.0, c: ELM, t, walk: ph, legs: ph, lean: 11, cloakWind: 0.5 + 0.08 * Math.sin(t * 9), tilt: tras < 0 ? -8 : 4,
      face: { look: [tras, 0], wide: 0.6, brow: [[-0.7, 0.7], [-0.7, 0.7]], open: 0.25 + 0.15 * Math.abs(sw), mw: 20, sweat: true },
      armL: { to: [-96 + 30 * sw, -210 - 44 * sw], hand: 'fist' }, armR: { to: [96 + 30 * sw, -210 + 44 * sw], hand: 'fist' } }).tudo;
    s += riscos(t, { seed: 4, n: 8, y0: 300, y1: 900, sp: 1600, c: '#9FB3E6', op: 0.25 }) + esc3(960, 600, 1300, '#06060F', 0.45, 0.35);
    return O(V(s, 960, 560, 1.12, [0, Math.sin(ph * 2) * 4]), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 14. "Andou um dia inteiro deserto adentro, sentou debaixo de uma árvore e pediu:"
  function vDeserto(t) {
    const k = 14, a = ini(k), b = fimK(k), tS = w(k, 'sat') - 0.35, tP = w(k, 'prayed') - 0.1;
    const D = tS - a, u = clamp(t - a, 0, D), p = clamp(u / D), off = 520 * (u - 0.32 * u * u / Math.max(D, 0.1));
    let s = B.ceuDia ? B.ceuDia(p * 0.9 + 0.05) : '';
    const sx = lerp(760, 1180, p), sy = lerp(260, 200, Math.sin(p * PI));
    s += brilho(sx, sy, 260, 0.55, 'jzGlowW') + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="56" fill="#FFF6D6"/>`;
    if (t < tS) {
      s += areia(t, off);
      for (let i = 0; i < 4; i++) { const y = 640 + i * 26, ph = t * 3 + i; s += `<path d="M -600 ${y} ${Array.from({ length: 28 }, (_, q) => `Q ${-600 + q * 120 + 30} ${f1(y + Math.sin(ph + q) * 6)} ${-600 + q * 120 + 60} ${y}`).join(' ')}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.18"/>`; }
      const cans = p;
      s += fig({ x: 960, y: 940, s: 0.95, c: ELM, t, walk: off / 34, lean: 3 + 5 * cans, hy: 10 * cans, tilt: 5 * cans, cloakWind: 0.15,
        face: { look: [0.6, 0.2 + 0.6 * cans], lid: 0.2 + 0.45 * cans, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 - 0.3 * cans, sweat: cans > 0.4, blink: piscar(t, 1.2) } }).tudo;
      return O(V(s, 960, 560, 1.05 + 0.05 * p), { vig: 1.1 });
    }
    // a giesta: ele chega, senta e abaixa a cabeça
    const senta = E.inOut(prog(t, tS, tS + 0.4)), baixa = E.inOut(prog(t, tP - 0.1, tP + 0.5));
    s = gradV([[0, TARDE[0]], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1180, 560, 300, 0.6, 'jzGlowW') + `<circle cx="1180" cy="560" r="56" fill="#FFE8B8"/>`;
    s += areia(t, 800, { seed: 43 }) + giesta(1010, 900, 1.0, t);
    s += sentado({ x: 930, y: 935, k: Math.max(0.02, senta), s: 0.95, c: ELM, t, hy: 10 + 18 * baixa, tilt: 6 - 2 * baixa, cloakWind: 0.05,
      face: { look: [0.2, 0.7 + 0.25 * baixa], lid: 0.55 + 0.3 * baixa, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.7, sweat: true, blink: baixa > 0.7 ? 1 : piscar(t, 0.7) },
      armL: { to: [-26, -236], front: true }, armR: { to: [26, -232], front: true } }).tudo;
    return O(V(s, 960, lerp(600, 640, senta), lerp(1.1, 1.3, E.inOut(prog(t, tS, b)))), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 15. "Já tive o bastante, Senhor. Tira a minha vida."
  function vBastante(t) {
    const k = 15, a = ini(k), b = fimK(k), fala = boca(t, k), tS = w(k, 'lord'), abre = E.out(prog(t, tS - 0.25, tS + 0.2)), tV = w(k, 'life'), fecha = E.inOut(prog(t, tV, tV + 0.6));
    let s = gradV([[0, '#D9844E'], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1200, 480, 420, 0.6, 'jzGlowW') + `<circle cx="1200" cy="480" r="60" fill="#FFE8B8"/>`;
    s += borra(`<g transform="translate(960 700) scale(1.35) translate(-960 -700)">${areia(t, 800, { seed: 43 })}</g>`, 3);
    s += giesta(1080, 1080, 1.5, t);
    s += sentado({ x: 960, y: 1080, s: 1.45, c: ELM, t, hy: -8 + fala * 5 + 10 * fecha, tilt: -6 + Math.sin(t * 1.4) * 1.5 + 8 * fecha, cloakWind: 0,
      face: { look: [0.1, lerp(-0.9, 0.8, fecha)], lid: lerp(0.42, 0.75, fecha), brow: [[-0.75, 0.65], [-0.75, 0.65]], curve: -0.45, open: fala, mw: 22, blink: fala > 0.05 ? 0 : piscar(t, 0.4) },
      armL: { to: [-14, -232], front: true }, armR: { to: [lerp(lerp(14, 150, abre), 20, fecha), lerp(lerp(-228, -330, abre), -232, fecha)], hand: abre > 0.3 && fecha < 0.5 ? 'open' : 'mitt', front: true } }).tudo;
    s += luzLado(400, 1500, '#3A1A10', 0.32, '#FFB060', 0.22);
    return O(V(s, 960, 640, 1.0 + 0.06 * prog(t, a, b)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 16. "Esse foi o pedido. Mas o que quase ninguém repara é a resposta."
  function vNoite(t) {
    const k = 16, a = ini(k), b = fimK(k), kk = E.inOut(prog(t, a, a + 2.4)), sobe = E.inOut(prog(t, w(k, 'but') - 0.2, b));
    let s = noiteDeserto(t, kk) + tela('#141428', 0.35 * kk);
    s += giesta(1120, 900, 1.0, t, { cor: mix('#7E8A5A', '#3A4436', kk), galho: mix('#6B5238', '#3A2E28', kk) });
    s += elDeitado(t, { face: { blink: kf(t, [[a, 0.6], [a + 0.8, 1]]) } }).tudo + tela('#0E1030', 0.3 * kk);
    s += OP(kk, stars(t, 70, 77, 400, 0.9).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${f1(+y - 520)}"`));
    return O(V(s, 1040, lerp(720, 140, sobe), lerp(1.3, 1.0, sobe)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 17 a 19. o anjo, o pão e o jarro, "Levante-se e coma"
  const [HX] = giraPt(ELD, -90, ELX, ELY, 0, -398);
  function anjoCena(t, o) {
    // o anjo ajoelhado atrás de Elias (deitado debaixo da giesta), a luz é a da cena; o pão e o jarro junto à cabeça dele
    const rot = lerp(-90, -76, o.ergue || 0), AX = ELX - 20, AY = 870, AS = 0.86, lean = -6 - 6 * (o.toca || 0);
    const [ox, oy] = giraPt(ELD, rot, ELX, ELY, 84, -292, 0.62, 1.08);
    const toque = local(AX, AY, AS, lean, ox + 6, oy - 8), alvo = local(AX, AY, AS, lean, HX - 260, 640);
    const toca = o.toca || 0, aponta = o.aponta || 0;
    const mR = [lerp(108, toque[0], toca), lerp(-128, toque[1], toca)];
    const dir = Math.atan2(alvo[1] - -292, alvo[0] - -84), mL = [lerp(-100, -84 + Math.cos(dir) * 170, aponta), lerp(-150, -292 + Math.sin(dir) * 170, aponta)];
    let s = noiteDeserto(t, 1) + giesta(1120, 900, 1.0, t, { cor: '#4A5640', galho: '#4A3A2E' });
    s += paoBrasas(HX - 120, 912, 0.62, t) + jarroSvg(HX - 222, 914, 0.64);
    if (o.anjo !== false) {
      const an = fig({ x: AX, y: AY, s: AS, c: ANJO, t, lean, hy: 6 + (o.fala || 0) * 4, bob: Math.sin(t * 1.6) * 2, noShadow: true,
        face: { look: [lerp(-0.6, -0.9, aponta), 0.75], curve: 0.25, brow: [[-0.35, 0.35], [-0.35, 0.35]], open: o.fala || 0, mw: 20, blink: (o.fala || 0) > 0.05 ? 0 : piscar(t, 2.6) },
        armL: { to: mL, hand: aponta > 0.3 ? 'point' : 'mitt', front: aponta > 0.2 }, armR: { to: mR, hand: 'open', front: true, l1: 96, l2: 92 } });
      s += brilho(AX, AY - 300, 520 * (o.luz ?? 1), 0.55 * (o.luz ?? 1), 'jzGlowW') + brilho(AX, AY - 330, 240, 0.35 * (o.luz ?? 1));
      s += OP(o.luz ?? 1, an.tras + an.corpo + (aponta > 0.2 ? '' : an.bracoL) + an.ombros + an.cabeca);
      s += elDeitado(t, { rot, face: o.rosto || {} }).tudo + OP(o.luz ?? 1, an.bracoR + (aponta > 0.2 ? an.bracoL : ''));
    } else s += elDeitado(t, { rot, face: o.rosto || {} }).tudo;
    return s + esc3(AX, 640, 1000, '#080A20', 0.5, 0.25);
  }
  function vAnjo(t) {
    const k = 17, a = ini(k), b = fimK(k), tD = w(k, 'slept') - 0.2, tA = w(k, 'woke') - 0.3;
    const luz = E.inOut(prog(t, tD + 0.2, tA)), toca = EZ.over(prog(t, tA, tA + 0.3)), acorda = E.out(prog(t, tA + 0.38, tA + 0.65));
    const s = anjoCena(t, { luz, toca, rosto: { blink: 1 - acorda, wide: acorda * 0.5, look: [0.85, -0.2], brow: [[-0.4, 0.6 * acorda], [-0.4, 0.6 * acorda]], mouth: acorda > 0.3 ? 'o' : null } });
    return O(V(s, 940, lerp(640, 620, luz), lerp(1.1, 1.25, E.inOut(prog(t, a, b)))), { vig: 1.25 });
  }
  function vPao(t) {
    const k = 18, a = ini(k), b = fimK(k), olha = E.inOut(prog(t, a, a + 0.6));
    const s = anjoCena(t, { toca: 1 - olha, aponta: olha, rosto: { blink: 0, look: [lerp(0.85, 0.15, olha), lerp(-0.2, -0.95, olha)], brow: [[-0.4, 0.6], [-0.4, 0.6]] } });
    return O(V(s, lerp(990, HX - 120, olha), lerp(640, 820, olha), lerp(1.3, 2.0, E.inOut(prog(t, a, b)))), { vig: 1.25 });
  }
  function vLevanta(t) {
    const k = 19, a = ini(k), b = fimK(k), tL = w(k, 'get') - 0.3, fala = t >= tL ? falar(t, tL + 0.3, sF(k)) : 0, ergue = E.inOut(prog(t, a, a + 1.2));
    const s = anjoCena(t, { ergue, aponta: E.inOut(prog(t, tL, tL + 0.4)), fala, rosto: { blink: piscar(t, 1.3), look: [0.6, -0.5], brow: [[-0.2, 0.4], [-0.2, 0.4]] } });
    return O(V(s, 1010, 560, kf(t, [[a, 1.5], [tL, 1.7, E.inOut], [b, 1.8]])), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 20. "Se você chegou no seu limite ... começou com pão e descanso."
  function vAmanhece(t) {
    const k = 20, a = ini(k), b = fimK(k), u = E.inOut(prog(t, a, b)), tP = w(k, 'bread') - 0.3, come = E.inOut(prog(t, tP, tP + 0.5));
    let s = noiteDeserto(t, lerp(0.7, 0.15, u));
    s += brilho(1160, 620, 520, 0.5 * u, 'jzGlowW') + giesta(1100, 905, 0.95, t, { cor: mix('#4A5640', '#7E8A5A', u), galho: mix('#4A3A2E', '#6B5238', u) });
    s += paoBrasas(1080, 935, 0.55, t) + jarroSvg(1180, 935, 0.6);
    const mao = come * (0.6 + 0.4 * Math.sin(t * 3));
    s += sentado({ x: 920, y: 935, s: 0.95, c: ELM, t, hy: 4, tilt: -3, cloakWind: 0,
      face: { look: [0.5, 0.4], lid: 0.3, brow: [[0.1, 0.2], [0.1, 0.2]], curve: 0.15 * u, blink: piscar(t, 1.8), mouth: mao > 0.7 ? 'o' : null },
      armL: { to: [-26, -236], front: true }, armR: { to: [lerp(26, 40, mao), lerp(-232, -360, mao)], hand: mao > 0.3 ? 'fist' : 'mitt', front: true, prop: mao > 0.3 ? (x, y) => paoSvg(x, y - 10, 0.4) : null } }).tudo;
    return O(V(s, 980, 650, lerp(1.25, 1.4, u)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 21. "E Jezabel? Ela ainda ia mandar outro recado. Dessa vez, com o selo do rei."
  function vSelo(t) {
    const k = 21, a = ini(k), b = fimK(k), tS = w(k, 'seal') + 0.02;
    if (t < tS - 0.5) {
      const tR = w(k, 'message'), baixa = E.inOut(prog(t, tR, tR + 0.4)), gira = Math.sin((t - a) * 3.2) * 28 * (1 - baixa), gl = Math.max(0, Math.sin((t - a) * 2.4)) * (1 - baixa);
      const jz = fig({ x: 960, y: 1180, s: 1.85, c: JEZ, crown: true, noShadow: true, t, tilt: lerp(4, -3, baixa), bob: Math.sin(t * 2) * 2,
        face: { liner: [1, 1], look: [lerp(0.75, 0.15, baixa), lerp(-0.1, 0.05, baixa)], lid: lerp(0.3, 0.5, baixa), smirk: 1, curve: 0.45, brow: [[0.3, 0.2], [-0.35, 0.65]], blink: piscar(t, 0.8), glint: 0.4 },
        armL: { to: [-104, -140] }, armR: { to: [lerp(168, 150, baixa), lerp(-392, -300, baixa)], hand: 'open', prop: (x, y) => anelSelo(x + 6, y - 40, 0.9, gira) + estrela(x + 18, y - 92, 28, gl) } });
      let s = fundoNoite(t, 1.4, 420, lamparina(1200, 1020, 2.0, t)) + brilho(1200, 700, 500, 0.5);
      s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR + luzLado(500, 1400, '#08030A', 0.5, '#FF8A3A', 0.18);
      return O(V(s, 960, 470, 1.0 + 0.06 * prog(t, a, tS)), { vig: 1.3 });
    }
    // a mão com o anel desce e carimba a cera no pergaminho
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#2A1C16"/>` + brilho(1100, 300, 600, 0.5);
    s += `<path d="M -600 620 L 2520 620 L 2520 1600 L -600 1600 Z" fill="#5A3E2C" ${stk(7)}/>` + `<path d="M 660 700 L 1260 694 L 1320 980 L 600 990 Z" fill="#EADBB8" ${stk(7)}/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M ${700 - i * 6} ${726 + i * 30} l ${300 + (i % 3) * 60} -2" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.5"/>`;
    const bate = t >= tS, sobe = E.out(prog(t, tS + 0.25, tS + 0.7));
    s += `<ellipse cx="960" cy="868" rx="90" ry="20" fill="#000" opacity="0.18"/>` + (bate ? `<g transform="translate(960 860) scale(1 0.36) translate(-960 -860)">${seloCera(960, 860, 1.25, { rot: 0 })}</g>` + estrela(1010, 800, 46, Math.sin(prog(t, tS + 0.3, tS + 0.9) * PI)) : `<ellipse cx="960" cy="860" rx="88" ry="30" fill="#9E2A2E" ${stk(5)}/>`);
    const mY = bate ? lerp(-6, -560, sobe) + 6 * Math.sin(prog(t, tS, tS + 0.12) * PI) : kf(t, [[tS - 0.5, -700], [tS - 0.3, -760, E.out], [tS, -6, E.in]]);
    s += maoAnel(960 + (bate ? 80 * sobe : 0), 860 + mY - 90, 1.0, bate ? 8 * sobe : 0);
    const [sx, sy] = tremor(t, tS, 18, 0.4);
    return O(V(s, 960, 640, kf(t, [[tS - 0.5, 1.15], [tS, 1.22, EZ.lin], [tS + 0.1, 1.3, E.out], [b, 1.32]]), [sx, sy]), { vig: 1.3 });
  }

  const cenas = [
    cena(0, 1, vFogoGancho), cena(2, 2, vPoco), cena(3, 3, vSozinho, '1 Kings 18:22'), cena(4, 4, vCombinado, '1 Kings 18:24'),
    cena(5, 5, vClamor, '1 Kings 18:26'), cena(6, 7, vZomba, '1 Kings 18:27'), cena(8, 8, vNada), cena(9, 9, vFogo, '1 Kings 18:38'),
    cena(10, 10, vRainha, '1 Kings 19:2'), cena(11, 11, vRecado), cena(12, 12, vLe), cena(13, 13, vMedo, '1 Kings 19:3'),
    cena(14, 14, vDeserto, '1 Kings 19:4'), cena(15, 15, vBastante), cena(16, 16, vNoite), cena(17, 17, vAnjo, '1 Kings 19:5'),
    cena(18, 18, vPao), cena(19, 19, vLevanta, '1 Kings 19:7'), cena(20, 20, vAmanhece), cena(21, 21, vSelo),
  ];
  // efeitos sonoros no instante da animação: [t, 'nome', volume, duração]
  const som = [
    [w(0, 'asked') - 0.3, 'ceu_abre', 0.7], [FOGO1 - 0.5, 'riser', 0.5], [FOGO1, 'fogo_cai', 1], [FOGO1, 'trovao', 0.7], [FOGO1 + 0.1, 'fogo', 0.7, 4.5],
    [ini(2), 'grilos', 0.35, fimK(2) - ini(2)], [ini(3), 'vento_a', 0.35, 3], [w(3, 'four') - 0.2, 'multidao', 0.4, fimK(3) - w(3, 'four')],
    [ini(5), 'clamor', 0.6, fimK(5) - ini(5)], [ini(5) + 0.1, 'tambor', 0.45], [ini(8), 'vento_a', 0.3, fimK(8) - ini(8)], [ini(8) + 0.5, 'corvos', 0.45],
    [w(9, 'prayed') - 0.3, 'brisa', 0.3, 1.5], [w(9, 'prayed') + 0.2, 'ceu_abre', 0.75], [FOGO2 - 0.6, 'riser', 0.6], [FOGO2, 'fogo_cai', 1], [FOGO2, 'trovao', 0.8], [FOGO2 + 0.1, 'fogo', 0.75, fimK(9) - FOGO2],
    [w(9, 'sacrifice') - 0.1, 'brasas', 0.5], [w(9, 'stones') - 0.1, 'pedras', 0.55], [w(9, 'water') - 0.1, 'agua', 0.45, 1.6],
    [ini(10), 'tocha', 0.3, fimK(11) - ini(10)], [w(10, 'jezebel') - 0.2, 'pergaminho', 0.5], [w(11, 'deal') - 0.1, 'sino_grave', 0.4],
    [w(12, 'dead') - 0.1, 'tambor', 0.6], [ini(13), 'fogo', 0.35, w(13, 'was') - ini(13)], [w(13, 'was') - 0.1, 'coracao', 0.6], [w(13, 'ran') - 0.35, 'passos_terra', 0.55, fimK(13) - w(13, 'ran')],
    [ini(14), 'vento_a', 0.3, fimK(14) - ini(14)], [ini(14), 'passos_terra', 0.3, w(14, 'sat') - ini(14)], [w(14, 'sat') - 0.3, 'pano', 0.4],
    [ini(16), 'grilos', 0.35, fimK(19) - ini(16)], [w(17, 'woke') - 0.6, 'ceu_abre', 0.35], [ini(18), 'brasas', 0.35, fimK(18) - ini(18)], [ini(20), 'passaros', 0.35, fimK(20) - ini(20)],
    [w(21, 'seal') + 0.02, 'carimbo', 0.8],
  ];
  return { cenas, som };
})();
