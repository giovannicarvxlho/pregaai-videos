// Bloco 5: a pausa rápida, com a chamada do app (frases 47 a 50). De LIMITES[4] (at(47)) a LIMITES[5] (at(51)).
// Planos: a cena anterior congela com o sinal de pausa; a pessoa de hoje, de dia, no sofá, pega o celular; o
// celular de perto, com o app PregaAI montando o plano de leitura; o celular desce e uma seta aponta para baixo
// ("o link tá na descrição"); dois cartões, as duas frases que faltam: a igreja com olhares e o cadeado (a principal).
const BLOCO_5 = (() => {
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // A sala de dia: parede clara, janela com o céu, uma planta, o sofá. Chão a partir de y 820.
  function sala(t) {
    let s = rect(-600, -500, 3120, 1400, '#E8DCCB') + rect(-600, 820, 3120, 800, '#B98A62') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#9A6E4A" stroke-width="4" opacity="0.6"/>`;
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="#BFE0F8" ${stk(7)}/><line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>` + cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5);
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#C9744A" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25, 'jzGlowW');
    s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
    // o sofá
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

  // ---------------------------------------------------------------- 47. "Mas antes, uma pausa rápida."
  // A última cena do bloco 4 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo.
  function scPausa(t) {
    const t0 = LIMITES[4], congela = typeof BLOCO_4 === 'undefined' ? null : BLOCO_4.cenas.find((c) => c.a <= t0 - 0.05 && c.b > t0 - 0.05);
    const k = E.out(prog(t, t0, t0 + 0.35)), ic = EZ.over(prog(t, t0 + 0.15, t0 + 0.45));
    const fundo = congela ? congela.f(t0 - 0.05).svg : '';
    let s = `<g filter="url(#jzSepia)">${fundo}</g>` + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic)})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: s, html: '' };
  }

  // ---------------------------------------------------------------- 48. o celular e o app
  // Plano médio: no sofá, ele tira o celular do bolso e olha; corte para o celular de perto, com o plano montando.
  const T48 = wt(48, 'aplicativo') - 0.2;
  function scSofa(t) {
    const tira = E.inOut(prog(t, at(48), at(48) + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 50, tira), lerp(-120, -236, tira)];
    const L = fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } });
    s += L.tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, at(48), T48)), { vig: 0.9 });
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    // a mão segurando o celular grande no centro
    s += `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    s += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    s += celular(960, 470, 2.55, telaApp(t, T48 + 0.1), Math.sin(t * 1.3) * 1.5);
    s += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T48, at(49))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 49. "O link tá na descrição."
  // O celular sai por baixo e fica a sala desfocada; uma seta grossa, de traço, aponta para baixo e quica.
  function scLink(t) {
    const t0 = at(49), sai = E.in(prog(t, t0, t0 + 0.3)), seta = pop(t, t0 + 0.2, 0.35), q = Math.abs(Math.sin((t - t0) * 7)) * 22;
    let s = `<g filter="url(#jzBlur7)">${sala(t)}</g>` + rect(-600, -500, 3120, 2100, '#1E2430', 'opacity="0.45"');
    s += celular(960, 470 + 900 * sai, 2.55, telaApp(t, T48 + 0.1));
    s += `<g transform="translate(960 ${f1(380 - q)}) rotate(180) scale(${r3(seta)})"><path d="M -40 -200 L 40 -200 L 40 20 L 110 20 L 0 150 L -110 20 L -40 20 Z" fill="#FFE600" ${stk(10)}/></g>`;
    return out(s, { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 50. "Agora faltam duas frases..."
  // Dois cartões viram de costas para a frente: o primeiro, a igreja com olhos nas janelas ("o pessoal da
  // igreja"); o segundo, o cadeado brilhando ("a principal"), que fica mais pesado e afunda em "a que mais pesa".
  function cartao(x, y, w, h, vira, inner, o = {}) {
    const sx = Math.cos((1 - clamp(vira)) * PI);
    const frente = sx >= 0;
    let g = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${frente ? '#FFF6E8' : '#8E2F45'}" ${stk(8)}/>`;
    if (frente) g += inner; else g += `<circle r="${f1(w * 0.2)}" fill="none" stroke="#E4B750" stroke-width="10"/><text y="${f1(w * 0.09)}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(w * 0.26)}" fill="#E4B750">?</text>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${r3(Math.max(0.02, Math.abs(sx)))} 1)">${g}</g>`;
  }
  const IGREJA = `<path d="M -150 140 L -150 -10 L 0 -130 L 150 -10 L 150 140 Z" fill="#D9CFC0" ${stk(7)}/><rect x="-8" y="-210" width="16" height="80" fill="#E8E2D6" ${stk(4)}/><rect x="-30" y="-186" width="60" height="16" fill="#E8E2D6" ${stk(4)}/>` +
    [-80, 80].map((x) => `<path d="M ${x - 34} 70 L ${x - 34} 0 A 34 34 0 0 1 ${x + 34} 0 L ${x + 34} 70 Z" fill="#FFFFFF" ${stk(5)}/><circle cx="${x + 8}" cy="30" r="13" fill="${OL}"/>`).join('') +
    `<path d="M -40 140 L -40 40 A 40 40 0 0 1 40 40 L 40 140 Z" fill="#6B3E2A" ${stk(5)}/>`;
  const CADEADO = (g) => `<circle r="160" fill="url(#jzGlow)" opacity="${r3(0.5 * g)}"/><path d="M -60 -10 L -60 -60 C -60 -140 60 -140 60 -60 L 60 -10" fill="none" stroke="${OL}" stroke-width="40"/><path d="M -60 -10 L -60 -60 C -60 -140 60 -140 60 -60 L 60 -10" fill="none" stroke="#B8BDC6" stroke-width="22"/>` +
    `<rect x="-96" y="-20" width="192" height="160" rx="24" fill="url(#jzGold)" ${stk(8)}/><circle cx="0" cy="44" r="20" fill="${OL}"/><rect x="-8" y="44" width="16" height="50" rx="4" fill="${OL}"/>`;
  function scDuas(t) {
    const tI = wordTime(50, 'igreja'), tP = wordTime(50, 'principal'), tM = wordTime(50, 'pesa');
    const v1 = E.inOut(prog(t, tI - 0.6, tI - 0.1)), v2 = E.inOut(prog(t, tP - 0.6, tP - 0.1)), pesa = EZ.over(prog(t, tM - 0.1, tM + 0.4));
    const entra = E.out(prog(t, at(50), at(50) + 0.5));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 900, 0.22);
    const r = rng(17);
    for (let i = 0; i < 36; i++) s += `<circle cx="${f1(r() * 1920)}" cy="${f1(r() * 1080 - (t - at(50)) * 10 * r())}" r="${f1(1.5 + r() * 2.5)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * r())}"/>`;
    s += OP(entra, cartao(620, 440 - 40 * (1 - entra), 520, 600, v1, IGREJA, { rot: -3 }));
    s += OP(entra, cartao(1300, 440 + 50 * pesa - 40 * (1 - entra), 520, 600, v2, CADEADO(v2), { rot: 3 }));
    const [tx, ty] = tremor(t, tM, 8, 0.35);
    return out(cam(s, 960, 470, 1 + 0.03 * prog(t, at(50), LIMITES[5]), tx, ty), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[4], b: at(48), f: scPausa, ref: null, cut: true, dark: true },
    { a: at(48), b: T48, f: scSofa, ref: null, cut: true },
    { a: T48, b: at(49), f: scTela, ref: null, cut: true, dark: true },
    { a: at(49), b: at(50), f: scLink, ref: null, cut: true, dark: true },
    { a: at(50), b: LIMITES[5], f: scDuas, ref: null, cut: true, dark: true },
  ];
  const som = [
    [LIMITES[4] + 0.15, 'sugada', 0.3], [LIMITES[4] + 0.3, 'toque', 0.5],
    [at(48) + 0.1, 'pano', 0.35], [at(48) + 0.7, 'toque', 0.4],
    [T48, 'whoosh2', 0.35], [T48 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T48 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(49) + 0.2, 'whoosh2', 0.3],
    [pw(50, 'igreja', -0.5), 'whoosh2', 0.35], [pw(50, 'principal', -0.5), 'whoosh2', 0.35], [pw(50, 'pesa', -0.02), 'tambor', 0.5],
  ];
  return { cenas, som };
})();
