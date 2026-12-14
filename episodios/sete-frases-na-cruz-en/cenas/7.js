// Bloco 7: a pausa do app (frases 71 e 72; sem passagem bíblica). De LIMITES[6] (at(71)) a LIMITES[7] (at(73)).
// Mesmo desenho da pausa aprovada no Pilatos em inglês (pilatos-lavou-as-maos-en/cenas/7.js), com o texto deste longo.
// Planos: a última cena do bloco 6 (o Gólgota, Jesus em silhueta) congela com o sinal de pausa (sem o bloco 6, o Gólgota
// de dia com Jesus virado para o criminoso que pediu); a pessoa de hoje, na sala, tira o celular do bolso; o celular de
// perto, com o app montando o plano de leitura; o celular de lado, a barra de busca digita "PregaAI" e, em "App Store" e
// "Google Play", os dois selos oficiais em inglês entram (App Store primeiro, a mesma altura visível; pelo html da cena).
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  // ---------------------------------------------------------------- tempos
  const T_SOFA = pw(71, 'every') - 0.1;          // corte para a sala
  const T_APP = pw(71, 'pregaai') - 0.2;           // corte para o celular de perto, com o app
  const T_BUSCA = at(72);                        // o celular vai para o lado e a busca entra
  const T_AS = pw(72, 'app'), T_GP = pw(72, 'google');
  // a pessoa de hoje (a mesma da tempestade e do Pilatos)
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
  // a tela do app: o peixe e o nome, "Your plan" e os dias do plano marcando, um a um, a partir de t0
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

  // ---------------------------------------------------------------- 71. a pausa
  // A última cena do bloco 6 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo. Sem o bloco 6
  // (revisão só deste bloco), congela o Gólgota de dia, com Jesus em silhueta virado para o criminoso que pediu, que é
  // como o bloco 6 termina ("And he heard: today.").
  function neutro(t) {
    const g = golgota(t, { d: 0.05, jesus: { cabeca: 0.3, olha: 0.7 }, ladrao: [{}, { face: { look: [-0.8, -0.4], brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: 0.2 }, hx: -12, tilt: -6 }] });
    return out(PL_DEFS + olhar(g.tudo, 1240, 420, 1.35), { vig: 1.2 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_6 === 'undefined' ? null : BLOCO_6.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    // um empurrão lento no quadro parado, para a imagem não morrer
    const z = 1 + 0.035 * E.inOut(prog(t, T0, T_SOFA));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 71. a sala e o celular
  // Plano médio: na sala, a pessoa tira o celular do bolso e olha ("every day and don't know where to start");
  // corte para o celular de perto, com o plano montando ("the PregaAI app builds a Bible reading plan").
  function scSofa(t) {
    const tira = E.inOut(prog(t, T_SOFA, T_SOFA + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)]; // o celular fica na altura do peito, abaixo do queixo
    s += fig({ ...P, c: HOJE7, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, T_SOFA, T_APP)), { vig: 0.9 });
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
    s += maoCelular(t, 960, 470, 1, telaApp(t, T_APP + 0.1));
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T_APP, T_BUSCA)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 72. "Just search PregaAI on the App Store or Google Play."
  // O celular vai para o lado; a barra de busca entra com um estalo e digita "PregaAI", letra por letra, junto com a voz
  // (na fala, "Prega A.I."; na tela, PregaAI); o cursor pisca no fim. Embaixo dela, os dois selos oficiais em inglês, pelo
  // html da cena (como a telaFinal do comum): "Download on the App Store" em "App", "Get it on Google Play" em "Google",
  // com a mesma altura visível (o PNG da Google Play tem margem transparente: 1,5 × a altura e margem negativa).
  function busca(t) {
    const txt = 'PregaAI', ini = pw(72, 'search') + 0.15, fimDig = Math.max(ini + 0.5, pw(72, 'pregaai') + 1.1);
    const n = Math.round(clamp(prog(t, ini, fimDig)) * txt.length), cursor = Math.sin(t * 10) > 0 || n < txt.length;
    let g = `<rect x="-330" y="-62" width="660" height="124" rx="62" fill="#FFFFFF" stroke="${OL}" stroke-width="10"/>`;
    g += `<circle cx="-245" cy="-8" r="26" fill="none" stroke="#6B7280" stroke-width="10"/><path d="M -226 11 L -204 33" stroke="#6B7280" stroke-width="11" stroke-linecap="round"/>`;
    const w = n * 34;
    g += `<text x="-170" y="22" font-family="Geist" font-weight="800" font-size="62" fill="#1F2937">${txt.slice(0, n)}</text>`;
    if (cursor) g += `<rect x="${-168 + w}" y="-32" width="6" height="64" fill="${C.b500}"/>`;
    return g;
  }
  const BX = 1370, BY = 400, SELO_Y = 640, SELO_H = 104; // a busca (centro) e os selos (centro e altura visível), no quadro
  function selos(t) {
    const as = pop(t, T_AS - 0.05, 0.42), gp = pop(t, T_GP - 0.05, 0.42);
    const st = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
    return `<div style="position:absolute;left:${BX}px;top:${SELO_Y}px;transform:translate(-50%,-50%);display:flex;align-items:center;gap:34px">` +
      `<img src="assets/app-store-badge-en.svg" style="height:${SELO_H}px;width:auto;${st(as)}">` +
      `<img src="assets/google-play-badge-en.png" style="height:${f1(SELO_H * 1.5)}px;width:auto;margin:${f1(-SELO_H * 0.2467)}px;${st(gp)}"></div>`;
  }
  function scBusca(t) {
    const t0 = T_BUSCA, vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4);
    const pulsa = 1 + 0.04 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9)) * (1 - clamp(prog(t, T_AS - 0.3, T_AS)));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T_APP + 0.1));
    // a luz atrás da busca e, depois, atrás dos selos
    const ls = E.out(prog(t, T_AS - 0.1, T_AS + 0.4));
    if (lk > 0.01) s += brilho(BX, BY, 380, 0.55 * clamp(lk)) + G(BX, BY, Math.min(1, lk) * 0.95 * pulsa, OP(clamp(lk * 2), busca(t)));
    if (ls > 0.01) s += brilho(BX, SELO_Y, 520, 0.45 * ls, 'jzGlowW');
    // a câmera recua devagar e, nos selos, empurra um pouco
    const z = 1.05 - 0.04 * E.out(prog(t, t0, T_AS)) + 0.03 * E.inOut(prog(t, T_AS, T1));
    return { svg: out(cam(s, 960, 520, z), { vig: 1.1 }).svg, html: selos(t) };
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: T_SOFA, f: scPausa, ref: null, cut: true },
    { a: T_SOFA, b: T_APP, f: scSofa, ref: null, cut: true },
    { a: T_APP, b: T_BUSCA, f: scTela, ref: null, cut: true },
    { a: T_BUSCA, b: T1, f: scBusca, ref: null },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [T_SOFA + 0.1, 'pano', 0.35], [T_SOFA + 0.7, 'toque', 0.4],
    [T_APP, 'whoosh2', 0.35], [T_APP + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T_APP + 1.2 + i * 0.35, 'toque', 0.28]),
    [T_BUSCA + 0.05, 'whoosh2', 0.3], [T_BUSCA + 0.3, 'toque', 0.45],
    [T_AS, 'toque', 0.45], [T_GP, 'toque', 0.45],
  ];
  return { cenas, som };
})();
