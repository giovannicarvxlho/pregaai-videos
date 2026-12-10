// Bloco 7: a pausa rápida, com a chamada do app (frases 57 a 60). De LIMITES[6] (at(57)) a LIMITES[7] (at(61)).
// Mesmo desenho da pausa aprovada no longo da tempestade (jesus-dormiu-na-tempestade/cenas/4.js).
// Planos: a última cena do bloco 6 congela com o sinal de pausa (sem o bloco 6, uma praça do Pretório com a multidão);
// a pessoa de hoje, na sala, tira o celular do bolso; o celular de perto, com o app montando o plano de leitura; o
// celular de lado e o símbolo de link ("o link tá na descrição", e no TikTok "na bio": o desenho serve para as duas);
// as sete marcas numa fila: 1, 2 e 3 acesas, 4 a 7 vazias pulsando; em "água", a 7ª ganha a bacia e brilha.
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  // a pessoa de hoje (a mesma da tempestade)
  const HOJE7 = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
  // A sala de dia: parede clara, janela com o céu, uma planta, o sofá. Chão a partir de y 820.
  function sala(t) {
    let s = rect(-600, -500, 3120, 1400, '#E8DCCB') + rect(-600, 820, 3120, 800, '#B98A62') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#9A6E4A" stroke-width="4" opacity="0.6"/>`;
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="#BFE0F8" ${stk(7)}/><line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>` + cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5);
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#C9744A" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25, 'jzGlowW');
    s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
    s += `<rect x="560" y="560" width="900" height="200" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="520" y="660" width="980" height="180" rx="36" fill="#6A8A9E" ${stk(7)}/>` +
      `<rect x="500" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="1400" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/>` + rect(560, 840, 30, 50, '#3A2A22', stk(4)) + rect(1430, 840, 30, 50, '#3A2A22', stk(4));
    return s;
  }
  // a tela do app: o peixe e o nome, "Seu plano" e os dias do plano marcando, um a um, a partir de t0
  function telaApp(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    const lg = E.out(prog(lt, 0, 0.4));
    g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Your plan</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }

  // ---------------------------------------------------------------- 57. "Mas antes, uma pausa rápida."
  // A última cena do bloco 6 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo. Sem o bloco 6
  // (revisão só deste bloco), congela uma praça do Pretório com a multidão gritando, que é como o bloco 6 termina.
  function neutro(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, face: { look: [0, 0.5], wide: 0.3, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.4 }, armL: { to: [-150, -200], hand: 'open' }, armR: { to: [150, -200], hand: 'open' } }).tudo;
    s += multidao(t, { x0: -200, x1: 2120, y0: 1010, y1: 1240, fileiras: 2, n: 11, s0: 0.95, s1: 1.25, c: POVO, seed: 57, bracos: 0.9, pula: 10, olhar: 0, boca: () => 0.8 });
    return out(olhar(s, 960, 560, 1.05));
  }
  function scPausa(t) {
    const congela = typeof BLOCO_6 === 'undefined' ? null : BLOCO_6.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    // um empurrão lento no quadro parado, para a imagem não morrer
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(58)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 58. o celular e o app
  // Plano médio: na sala, a pessoa tira o celular do bolso e olha; corte para o celular de perto, com o plano montando.
  const T58 = wt(58, 'app') - 0.2;
  function scSofa(t) {
    const tira = E.inOut(prog(t, at(58), at(58) + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)]; // o celular fica na altura do peito, abaixo do queixo
    s += fig({ ...P, c: HOJE7, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, at(58), T58)), { vig: 0.9 });
  }
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE7.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE7.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE7.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T58 + 0.1));
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T58, at(59))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 59. "Just search PregaAI on the App Store or Google Play."
  // Versão em inglês: no lugar do símbolo de link, uma barra de busca entra com um estalo e digita "PregaAI", letra
  // por letra, junto com a voz; o cursor pisca no fim. Os selos das lojas ficam para a tela final.
  function busca(t, t0) {
    const txt = 'PregaAI', ini = pw(59, 'search') + 0.15, fimDig = Math.max(ini + 0.5, pw(59, 'pregaai') + 0.45);
    const n = Math.round(clamp(prog(t, ini, fimDig)) * txt.length), cursor = Math.sin(t * 10) > 0 || n < txt.length;
    let g = `<rect x="-330" y="-62" width="660" height="124" rx="62" fill="#FFFFFF" stroke="${OL}" stroke-width="10"/>`;
    g += `<circle cx="-245" cy="-8" r="26" fill="none" stroke="#6B7280" stroke-width="10"/><path d="M -226 11 L -204 33" stroke="#6B7280" stroke-width="11" stroke-linecap="round"/>`;
    const w = n * 34;
    g += `<text x="-170" y="22" font-family="Geist" font-weight="800" font-size="62" fill="#1F2937">${txt.slice(0, n)}</text>`;
    if (cursor) g += `<rect x="${-168 + w}" y="-32" width="6" height="64" fill="${C.b500}"/>`;
    return g;
  }
  function scLink(t) {
    const t0 = at(59), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T58 + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, Math.min(1, lk) * 0.95 * pulsa, OP(clamp(lk * 2), busca(t, t0)));
    return out(cam(s, 960, 520, 1.05 - 0.04 * E.out(prog(t, t0, at(60)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 60. "Agora faltam quatro tentativas. E a última é a da água."
  // As sete marcas numa fila, no fundo escuro e quente: 1, 2 e 3 entram acesas (já foram); 4 a 7 são círculos
  // tracejados que pulsam, um por um, em "quatro"; em "água", a 7ª ganha a bacia pequena, uma gota cai nela e ela
  // brilha. A câmera desce devagar até a fila.
  const T60 = { q: wt(60, 'four', -0.06), a: wt(60, 'water', -0.08) };
  const MY = 470, MK = 1.3, mx = (n) => 960 + (n - 4) * 220;
  const tAcende = (n) => at(60) + 0.15 + (n - 1) * 0.16;
  function fundoMarcas(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, MY, 1000, 0.24 + 0.04 * Math.sin(t * 2));
    return s + ciscos(t, -300, -300, 2500, 1600, 34, 21, '#F6D9A0');
  }
  function bacinha(t, k, brilha) {
    // a bacia de bronze bem pequena, dentro do círculo da 7ª, com a água azul e a gota caindo nela
    let g = brilho(0, 0, 150, 0.7 * brilha, 'jzGlowW') + `<circle r="56" fill="#2A3A5A" opacity="${r3(0.85 * k)}"/><circle r="56" fill="none" stroke="#AAD1FF" stroke-width="6" opacity="${r3(k)}"/>`;
    g += G(0, 8, 0.11 * EZ.over(clamp(k)), baciaGrande(t));
    const gq = prog(t, T60.a - 0.35, T60.a); // a gota cai do alto e toca a água em "água"
    if (gq > 0 && gq < 1) g += `<path d="M 0 ${f1(-120 + 118 * gq * gq - 12)} q -8 13 0 20 q 8 -7 0 -20 Z" fill="#AAD1FF" ${stk(3)}/>`;
    const an = prog(t, T60.a, T60.a + 0.6);
    if (an > 0 && an < 1) g += `<ellipse cx="0" cy="2" rx="${f1(10 + 40 * an)}" ry="${f1(3 + 9 * an)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3(1 - an)}"/>`;
    return g;
  }
  function scMarcas(t) {
    let s = fundoMarcas(t);
    for (let n = 1; n <= 7; n++) {
      const x = mx(n);
      if (n <= 3) { const ta = tAcende(n), k = t < ta ? 0 : lerp(1.6, 1, EZ.snap(prog(t, ta, ta + 0.16))); s += marca(x, MY, n, k * MK, prog(t, ta + 0.05, ta + 0.5)); continue; }
      // os lugares vazios: pulsam em "quatro", um atrás do outro, e continuam respirando
      const tq = T60.q + (n - 4) * 0.12, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.18), resp = 0.75 + 0.25 * Math.sin(t * 4 + n);
      const r = 54 * MK * (1 + 0.16 * bate);
      s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(5 + 3 * bate)}" stroke-dasharray="12 10" opacity="${r3(Math.min(1, 0.5 * resp + 0.5 * bate))}"/>`;
      if (n === 7) { const k = prog(t, T60.a - 0.45, T60.a - 0.1), br = prog(t, T60.a, T60.a + 0.3) * (0.85 + 0.15 * Math.sin(t * 6)); if (k > 0) s += G(x, MY, MK * (1 + 0.12 * Math.max(0, 1 - Math.abs(t - T60.a - 0.05) / 0.25)), bacinha(t, k, br)); }
    }
    const p = E.inOut(prog(t, at(60), T1));
    const z = lerp(1.0, 1.08, p), cy = lerp(400, 500, p), cx = lerp(960, 990, prog(t, T60.a - 0.3, T1) * p);
    const [sx, sy] = tremor(t, T60.a + 0.02, 6, 0.3);
    return out(olhar(s, cx, cy, z, sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: at(58), f: scPausa, ref: null, cut: true },
    { a: at(58), b: T58, f: scSofa, ref: null, cut: true },
    { a: T58, b: at(59), f: scTela, ref: null, cut: true },
    { a: at(59), b: at(60), f: scLink, ref: null },
    { a: at(60), b: T1, f: scMarcas, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(58) + 0.1, 'pano', 0.35], [at(58) + 0.7, 'toque', 0.4],
    [T58, 'whoosh2', 0.35], [T58 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T58 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(59) + 0.05, 'whoosh2', 0.3], [at(59) + 0.3, 'toque', 0.45],
    [at(60) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3].map((n) => [tAcende(n), 'marca', 0.36 + 0.04 * n]),
    ...[4, 5, 6, 7].map((n) => [T60.q + (n - 4) * 0.12 + 0.08, 'toque', 0.22]),
    [T60.a, 'gota', 0.6], [T60.a + 0.02, 'marca', 0.5],
  ];
  return { cenas, som };
})();
