// ====================================================================== curto: a frase 89 (só no curto)
// "Um filho gastou a herança e voltou pedindo pra ser empregado. O pai mandou trazer um anel." É a abertura
// própria do Short (aprovada pelo Giovanni em 2026-12-02), que fica depois do fim do longo (preparar.py, parte 10).
// O longo não chega aqui (o build.sh e o som.py param no DURATION); o curto pega estas cenas pelo corte.json.
// Tudo o que importa fica na janela vertical do layout foco (x de 656 a 1264 da cena 16:9) e acima da faixa da
// legenda do vertical (y < ~700 da cena).
const BLOCO_CURTO = (() => {
  if (typeof CURTO_FIM === 'undefined') return { cenas: [], fim: null };
  const a89 = at(89), tPed = wt(89, 'pedindo') - 0.15, tPai = wt(89, 'pai') - 0.3;
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // o campo da fome, seco, ao entardecer; porcos dos lados
  function campoSeco(t) {
    let s = ceu('sangue', t, { solX: 960, solY: 420 }) + hills(560, 50, 0.004, 9, '#8A5A44') + rect(-600, 620, 3120, 900, '#B08A5E') + `<line x1="-600" y1="620" x2="2520" y2="620" stroke="#7A5A3E" stroke-width="4"/>`;
    const r = rng(5);
    for (let i = 0; i < 26; i++) s += `<path d="M ${f1(r() * 2000 - 40)} ${f1(640 + r() * 420)} q 6 -18 2 -30" stroke="#7A5A3E" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    return s;
  }

  // ---------------------------------------------------------------- "Um filho gastou a herança e voltou"
  // O filho em trapos, no meio dos porcos, vira a bolsa de cabeça para baixo e sacode: não cai nada. A câmera
  // aproxima do rosto.
  function scBolsa(t) {
    const tG = wt(89, 'gastou'), sac = prog(t, tG, tG + 1.0), sh = Math.sin(t * 28) * 10 * Math.sin(sac * PI);
    let s = campoSeco(t);
    s += porco(700, 760, 0.9, t, 1) + porco(1240, 780, 0.95, t + 1, -1) + porco(1150, 690, 0.7, t + 2, -1);
    const P = { x: 960, y: 820, s: 0.92 };
    const L = fig({ ...P, c: FILHO_TRAPO, t, bob: Math.sin(t * 2) * 2, hy: 8,
      face: { look: [0.6, 0.3], curve: -0.6, brow: [[-0.8, 0.6], [-0.8, 0.6]], lid: 0.2, blink: piscar(t, 0.4) },
      armR: { to: [150 + sh, -250], hand: 'fist', front: true, prop: (x, y) => G(x + 4, y + 18, 0.75, `<g transform="rotate(180)">${bolsaMoedas(0, 0, 1, t, 0)}</g>`) },
      armL: { to: [-60, -170], hand: 'open', front: true } });
    s += L.tudo;
    // uma mosca dá voltas
    s += `<circle cx="${f1(960 + Math.cos(t * 5) * 140)}" cy="${f1(400 + Math.sin(t * 7) * 60)}" r="5" fill="${OL}"/>`;
    return out(cam(s, 960, 520, 1.0 + 0.1 * prog(t, a89, tPed)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- "pedindo pra ser empregado."
  // Diante da porta de casa: o filho curvado, mãos juntas, cabeça baixa; o pai de frente para ele, a mão no peito.
  function scPede(t) {
    let s = ceu('tarde', t, { solX: 1300, solY: 320 }) + rect(-600, 640, 3120, 900, '#C9A878') + `<line x1="-600" y1="640" x2="2520" y2="640" stroke="#9A7A52" stroke-width="4"/>`;
    s += `<rect x="1060" y="180" width="700" height="470" fill="#B89A74" ${stk(7)}/><rect x="1190" y="330" width="170" height="320" fill="#5A3A2A" ${stk(6)}/>` + brilho(1275, 520, 200, 0.4);
    const curva = E.inOut(prog(t, tPed, tPed + 0.5));
    const F = { x: 800, y: 800, s: 0.86 }, Pp = { x: 1135, y: 800, s: 0.92 };
    const LF = fig({ ...F, c: FILHO_TRAPO, t, lean: 16 * curva, hy: 10 * curva, bob: Math.sin(t * 2) * 1.5,
      face: { look: [0.6, lerp(0, 0.9, curva)], lid: 0.35 * curva, curve: -0.5, brow: [[-0.7, 0.5], [-0.7, 0.5]], blink: piscar(t, 1.3), open: falar(t, wt(89, 'pedindo'), wt(89, 'empregado') + 0.5) * 0.5 },
      armL: { to: [10, -240], hand: 'mitt', front: true }, armR: { to: [30, -230], hand: 'mitt', front: true } });
    const LP = fig({ ...Pp, c: PAI, t, flip: true, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.7, 0.5], curve: -0.1, brow: [[-0.4, 0.4], [-0.4, 0.4]], blink: piscar(t, 2.6) },
      armL: { to: [-40, -280], hand: 'mitt', front: true }, armR: { to: [100, -170] } });
    s += LP.tudo + LF.tudo;
    return out(cam(s, 960, 540, 1.05 + 0.05 * prog(t, tPed, tPai)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- "O pai mandou trazer um anel."
  // Close das mãos: a mão do filho, suja, estendida; a do pai segura o anel e o coloca no dedo; brilho.
  function scAnel(t) {
    const tA = wt(89, 'anel'), poe = E.inOut(prog(t, tA - 0.5, tA + 0.15)), luz = E.out(prog(t, tA, tA + 0.5));
    let s = rect(-600, -500, 3120, 2100, '#3A2622') + brilho(960, 420, 700, 0.35 + 0.3 * luz);
    // a mão do filho, vindo de baixo à esquerda, palma para baixo, dedos estendidos
    s += `<path d="M 560 1100 L 760 560 L 900 600 L 760 1100 Z" fill="#7E7062" ${stk(7)}/>`;
    s += `<path d="M 760 560 C 800 500 900 470 980 490 L 1120 500 C 1150 502 1150 540 1120 542 L 1000 548 L 1100 560 C 1130 563 1128 600 1098 600 L 990 596 L 1080 612 C 1108 617 1102 652 1074 650 L 970 636 C 960 660 900 680 840 660 Z" fill="${FILHO.skin}" ${stk(7)}/>`;
    s += `<path d="M 830 560 q 20 10 40 0 M 850 620 q 20 6 36 -4" stroke="#6A5A4A" stroke-width="5" fill="none" opacity="0.5"/>`;
    // o anel vai até o dedo do meio (x ~1060, y ~ 580)
    const ax = lerp(1330, 1062, poe), ay = lerp(380, 580, poe);
    s += `<ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="14" ry="26" fill="none" stroke="${OL}" stroke-width="16"/><ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="14" ry="26" fill="none" stroke="url(#jzGold)" stroke-width="9"/>`;
    // a mão do pai, vindo de cima à direita, com a manga vinho
    const hx = ax + 60, hy = ay - 70;
    s += `<path d="M ${f1(hx + 140)} ${f1(hy - 380)} L ${f1(hx + 300)} ${f1(hy - 360)} L ${f1(hx + 120)} ${f1(hy + 40)} L ${f1(hx - 10)} ${f1(hy - 20)} Z" fill="${PAI.robe}" ${stk(7)}/>`;
    s += `<path d="M ${f1(hx - 10)} ${f1(hy - 20)} C ${f1(hx - 70)} ${f1(hy + 10)} ${f1(hx - 80)} ${f1(hy + 60)} ${f1(hx - 40)} ${f1(hy + 76)} C ${f1(hx - 10)} ${f1(hy + 86)} ${f1(hx + 50)} ${f1(hy + 70)} ${f1(hx + 120)} ${f1(hy + 40)} Z" fill="${PAI.skin}" ${stk(7)}/>`;
    if (luz > 0.02) {
      s += brilhoEstrela(1090, 540, 1.3, luz) + brilhoEstrela(1030, 520, 0.8, luz * 0.7);
      const r = rng(3);
      for (let i = 0; i < 10; i++) { const a = r() * 2 * PI, d = 60 + 140 * luz; s += `<circle cx="${f1(1062 + Math.cos(a) * d)}" cy="${f1(580 + Math.sin(a) * d)}" r="${f1(4 + r() * 5)}" fill="#FFE9B8" opacity="${r3(1 - luz * 0.8)}"/>`; }
    }
    return out(cam(s, 980, 540, 1.0 + 0.06 * prog(t, tPai, CURTO_FIM)), { vig: 1.3 });
  }

  return {
    cenas: [
      { a: a89, b: tPed, f: scBolsa, ref: 'Lucas 15:13-14', dark: true, cut: true },
      { a: tPed, b: tPai, f: scPede, ref: 'Lucas 15:19', cut: true },
      { a: tPai, b: CURTO_FIM + 0.2, f: scAnel, ref: 'Lucas 15:22', dark: true, cut: true },
    ],
    // depois da fala, a tela final dos curtos (o app), até o fim do vídeo
    fim: { a: CURTO_FIM + 0.2, b: CURTO_FIM + 9, f: (t) => cartaoPlano(t, CURTO_FIM + 0.2), ref: null, end: true, cut: true },
    som: [
      [a89, 'porcos', 0.35, tPed - a89], [wt(89, 'gastou', 0.1), 'moedas', 0.25], [wt(89, 'gastou', 0.5), 'vento_a', 0.25, 1.4],
      [tPed, 'whoosh2', 0.3], [tPed + 0.3, 'pano', 0.35],
      [tPai, 'whoosh2', 0.3], [wt(89, 'anel', 0.0), 'tinido_a', 0.45], [wt(89, 'anel', 0.05), 'ceu_abre', 0.3],
    ],
  };
})();

// Tela final dos curtos (pedido do Giovanni em 2026-11-30), copiada de jezabel-historia/cenas/curto.js: o logo do
// PregaAI uma vez só, "Faça seu plano sob medida", o selo oficial da Google Play e o endereço do iPhone.
function cartaoPlano(t, t0, o = {}) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), ip = E.out(prog(lt, 1.6, 2.0)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px${o.titulo ? ';text-align:center' : ''}">${o.titulo || 'Faça seu plano sob medida'}</div>
    <img class="play" src="assets/google-play-badge.png" style="margin-top:70px;width:560px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <div class="end-web" style="${up(ip)};margin-top:44px">No iPhone: <b>app.pregaai.com</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Google Play e o logotipo do Google Play são marcas da Google LLC.</div>`;
  if (!o.janela) return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: corpo };
  return {
    svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="${C.paper}"/>`,
    html: `<div style="position:absolute;left:656.25px;top:0;width:1080px;height:1920px;transform:scale(0.5625);transform-origin:0 0">${corpo}</div>`,
  };
}
