// Bloco 4: a pausa rápida, com a chamada do app (frases 31 a 34; texto aprovado pelo Giovanni em 2026-12-04). De
// LIMITES[3] (at(31)) a LIMITES[4] (at(35)). Mesmo desenho da pausa aprovada em me-afastei-de-deus (cenas/5.js).
// Planos: a última cena do bloco 3 (Jesus dormindo) congela com o sinal de pausa; a pessoa de hoje, de dia, na sala,
// tira o celular do bolso; o celular de perto, com o app PregaAI montando o plano de leitura; o celular de lado e o
// símbolo de link ("o link tá na descrição", e na versão do TikTok "na bio": o desenho serve para as duas); o
// pergaminho com os selos 1 e 2 e os lugares vazios do 3 e do 4, que batem em "grito" e em "pergunta".
const BLOCO_4 = (() => {
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(Math.min(1, op))}"/>` : '');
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
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Seu plano</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }

  // ---------------------------------------------------------------- 31. "Mas antes, uma pausa rápida."
  // A última cena do bloco 3 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo.
  function scPausa(t) {
    const t0 = LIMITES[3], congela = typeof BLOCO_3 === 'undefined' ? null : BLOCO_3.cenas.find((c) => c.a <= t0 - 0.05 && c.b > t0 - 0.05);
    const k = E.out(prog(t, t0, t0 + 0.35)), ic = EZ.over(prog(t, t0 + 0.15, t0 + 0.45));
    const fundo = congela ? congela.f(t0 - 0.05).svg : '';
    let s = `<g filter="url(#jzSepia)">${fundo}</g>` + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic)})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: s, html: '' };
  }

  // ---------------------------------------------------------------- 32. o celular e o app
  // Plano médio: na sala, ele tira o celular do bolso e olha; corte para o celular de perto, com o plano montando.
  const T32 = wt(32, 'aplicativo') - 0.2;
  function scSofa(t) {
    const tira = E.inOut(prog(t, at(32), at(32) + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)]; // o celular fica na altura do peito, abaixo do queixo
    s += fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, at(32), T32)), { vig: 0.9 });
  }
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T32 + 0.1));
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T32, at(33))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 33. "O link tá na descrição." (TikTok: "na bio.")
  // A mão com o celular vai para a esquerda e encolhe; à direita, o símbolo de link (dois elos) entra com um estalo e
  // pulsa. Sem seta: o mesmo desenho serve para a descrição do YouTube e para a bio do TikTok.
  function elos(op) {
    const elo = (rot) => `<g transform="rotate(${rot})"><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${OL}" stroke-width="58"/><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${C.b500}" stroke-width="34"/></g>`;
    return OP(op, `<g transform="rotate(-35)"><g transform="translate(-50 0)">${elo(0)}</g><g transform="translate(50 0) rotate(180)">${elo(0)}</g></g>`);
  }
  function scLink(t) {
    const t0 = at(33), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T32 + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, lk * pulsa, elos(clamp(lk * 2)));
    return out(s, { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 34. "Agora faltam duas respostas..."
  // O pergaminho de Marcos 4 na mesa, com os selos 1 e 2 e os lugares vazios do 3 e do 4 (círculos tracejados);
  // o selo 3 bate em "grito" (um relâmpago curto no fundo) e o 4 em "pergunta". A câmera desce devagar até os selos.
  function mesa(t) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, 0.32 + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }
  const PY = 430, T34 = { g: wt(34, 'grito', -0.12), p: wt(34, 'pergunta', -0.12) };
  function scDuas(t) {
    const p3 = prog(t, T34.g, T34.g + 0.5), p4 = prog(t, T34.p, T34.p + 0.5);
    const seloPos = (i) => [-330 + i * 220, 292];
    let s = mesa(t) + pergaminhoMarcos(t, { y: PY, selos: 2 + p3 + (p3 >= 1 ? p4 : 0), seloS: 0.55 });
    // os lugares vazios do 3 e do 4, que somem quando o selo bate
    for (const [i, p] of [[2, p3], [3, p4]]) {
      const [x, y] = seloPos(i), op = 1 - clamp(p * 3);
      if (op > 0.01) s += `<circle cx="${960 + x}" cy="${PY + y}" r="66" fill="#000" opacity="${r3(0.18 * op)}"/><circle cx="${960 + x}" cy="${PY + y}" r="66" fill="none" stroke="#E4B750" stroke-width="6" stroke-dasharray="14 12" opacity="${r3(0.85 * op * (0.75 + 0.25 * Math.sin(t * 5 + i)))}"/>`;
    }
    const z = lerp(1.0, 1.16, E.inOut(prog(t, at(34), LIMITES[4]))), cy = lerp(470, 560, E.inOut(prog(t, at(34), LIMITES[4])));
    const sh = [tremor(t, T34.g + 0.15, 7, 0.3), tremor(t, T34.p + 0.15, 7, 0.3)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    const fl = clamp(1 - prog(t, T34.g + 0.1, T34.g + 0.45)) * (t >= T34.g + 0.1 ? 1 : 0);
    return out(V(s, 960, cy, z, sh) + (fl > 0.01 ? `<rect width="${W}" height="${H}" fill="#E6EEFF" opacity="${r3(0.22 * fl)}"/>` : ''), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[3], b: at(32), f: scPausa, ref: null, cut: true, dark: true },
    { a: at(32), b: T32, f: scSofa, ref: null, cut: true },
    { a: T32, b: at(33), f: scTela, ref: null, cut: true, dark: true },
    { a: at(33), b: at(34), f: scLink, ref: null, dark: true },
    { a: at(34), b: LIMITES[4], f: scDuas, ref: null, cut: true, dark: true },
  ];
  const som = [
    [LIMITES[3] + 0.15, 'sugada', 0.3], [LIMITES[3] + 0.3, 'toque', 0.5],
    [at(32) + 0.1, 'pano', 0.35], [at(32) + 0.7, 'toque', 0.4],
    [T32, 'whoosh2', 0.35], [T32 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T32 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(33) + 0.05, 'whoosh2', 0.3], [at(33) + 0.3, 'toque', 0.45],
    [at(34) + 0.05, 'whoosh2', 0.3], [T34.g + 0.12, 'carimbo', 0.5], [T34.g + 0.15, 'trovao', 0.22], [T34.p + 0.12, 'carimbo', 0.5],
  ];
  return { cenas, som };
})();
