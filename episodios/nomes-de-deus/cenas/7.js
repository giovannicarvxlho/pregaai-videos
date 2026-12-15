// Bloco 7: a pausa do app (parte 7 do roteiro, frases 52 a 55). De LIMITES[6] a LIMITES[7].
// Mesmo desenho da pausa aprovada no Pilatos (pilatos-lavou-as-maos/cenas/7.js): a última imagem do bloco 6 (o altar ao
// entardecer) congela em sépia com o sinal de pausa; a pessoa de hoje, na sala, olha a Bíblia fechada, coça a cabeça e
// tira o celular; o celular de perto, com a conversa do app (os três pontinhos e as bolhas, sem teclado e sem dedo) e o
// plano montando; os dois selos (App Store primeiro) em "iPhone"; o símbolo de link em "bio"; as sete marcas: quatro
// acesas, três tracejadas, e a câmera indo até a sétima, que brilha em "pessoa".
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];

  // ------------------------------------------------------------------ a sala, o celular e a tela do app
  // A sala de dia (chão a partir de y 820): parede clara, janela, planta e o sofá.
  function sala(t) {
    let s = rect(-600, -500, 3120, 1400, '#E8DCCB') + rect(-600, 820, 3120, 800, '#B98A62') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#9A6E4A" stroke-width="4" opacity="0.6"/>`;
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="#BFE0F8" ${stk(7)}/>` + cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5) + `<line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>`;
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#C9744A" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25, 'jzGlowW');
    s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
    s += `<rect x="560" y="560" width="900" height="200" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="520" y="660" width="980" height="180" rx="36" fill="#6A8A9E" ${stk(7)}/>` +
      `<rect x="500" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="1400" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/>` + rect(560, 840, 30, 50, '#3A2A22', stk(4)) + rect(1430, 840, 30, 50, '#3A2A22', stk(4));
    return s;
  }
  const biblia = (x, y, s) => G(x, y, s, `<rect x="-90" y="-26" width="180" height="52" rx="8" fill="#5A2E2A" ${stk(6)}/><rect x="-80" y="-18" width="160" height="10" fill="#EFE6D2"/><path d="M -10 -24 L -10 26 M 10 -24 L 10 26" stroke="#C9A45A" stroke-width="5"/>`);
  // o celular pequeno na mão (tela acesa com o peixe)
  const celMao = (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8);
  // as duas mãos segurando o celular de perto (a tela em 960, 470, escala 2,55: ocupa y ~144 a ~796, acima da legenda)
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  // A tela do app (coordenadas da tela: x -64 a 64, y -128 a 128): o peixe e o nome no alto; a conversa entra como
  // mensagens (os três pontinhos e depois a bolha: o app pergunta, a pessoa responde) e, em "plano", o plano monta e os
  // dias marcam um a um. T = { app, eu, plano } (instantes das bolhas e do plano).
  const AZ = C.b500, CINZA = '#ECE8E0', TINTA = C.ink;
  function pontinhos(t, x, y, lado) {
    const cor = lado === 'eu' ? '#DCEBFA' : CINZA, pt = lado === 'eu' ? AZ : '#9A948A';
    return `<rect x="${x}" y="${y}" width="34" height="18" rx="9" fill="${cor}"/>` + [0, 1, 2].map((i) => `<circle cx="${x + 9 + i * 8}" cy="${f1(y + 9 - 2.5 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="2.6" fill="${pt}"/>`).join('');
  }
  function bolhaApp(y, linhas, lado, p) {
    if (p <= 0) return '';
    const fs = 8.6, w = Math.min(100, 14 + Math.max(...linhas.map((l) => l.length)) * fs * 0.53), h = 10 + linhas.length * (fs + 3), x = lado === 'eu' ? 58 - w : -58, k = EZ.over(clamp(p));
    let g = `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="${lado === 'eu' ? AZ : CINZA}"/>`;
    linhas.forEach((l, i) => { g += `<text x="${f1(x + 7)}" y="${f1(y + 4 + fs + i * (fs + 3))}" font-family="Geist" font-weight="600" font-size="${fs}" fill="${lado === 'eu' ? '#FFFFFF' : TINTA}">${l}</text>`; });
    const ox = lado === 'eu' ? x + w : x, oy = y + h;
    return `<g opacity="${r3(Math.min(1, p * 3))}" transform="translate(${f1(ox)} ${f1(oy + (1 - k) * 8)}) scale(${r3(0.6 + 0.4 * k)}) translate(${f1(-ox)} ${f1(-oy)})">${g}</g>`;
  }
  function telaApp(t, T) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<svg x="-54" y="-120" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(AZ, C.paper)}</svg><svg x="-16" y="-117" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(TINTA)}</svg>`;
    g += `<line x1="-64" y1="-98" x2="64" y2="-98" stroke="#E2DDD4" stroke-width="1.5"/>`;
    if (t > T.app - 0.6 && t < T.app) g += pontinhos(t, -58, -90, 'app');
    g += bolhaApp(-90, ['Quanto tempo você', 'tem por dia?'], 'app', prog(t, T.app, T.app + 0.35));
    if (t > T.eu - 0.6 && t < T.eu) g += pontinhos(t, 24, -58, 'eu');
    g += bolhaApp(-58, ['15 minutos.'], 'eu', prog(t, T.eu, T.eu + 0.35));
    const tp = prog(t, T.plano, T.plano + 0.4);
    if (tp > 0) {
      g += `<g opacity="${r3(E.out(tp))}"><text x="-56" y="-24" font-family="Geist" font-weight="800" font-size="12" fill="${TINTA}">Seu plano</text></g>`;
      for (let i = 0; i < 4; i++) {
        const k = E.out(prog(t, T.plano + 0.25 + i * 0.3, T.plano + 0.55 + i * 0.3)), y = -14 + i * 33, ok = prog(t, T.plano + 0.75 + i * 0.3, T.plano + 0.9 + i * 0.3);
        if (k <= 0) continue;
        g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="27" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
          `<circle cx="-41" cy="${y + 13.5}" r="8" fill="${ok > 0.5 ? AZ : '#FFFFFF'}" stroke="${AZ}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -45 ${y + 13.5} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
          `<text x="-27" y="${y + 12}" font-family="Geist" font-weight="700" font-size="8" fill="${AZ}">Dia ${i + 1}</text><rect x="-27" y="${y + 16}" width="${44 + (i % 3) * 12}" height="4.5" rx="2.2" fill="#B9B2A6"/></g>`;
      }
    }
    return g;
  }
  // os dois selos (App Store primeiro), em HTML por cima do quadro, centrados em (x, y), com as linhas de marca embaixo
  function selosNoVideo(t, t0, x, y, h) {
    const lt = t - t0;
    if (lt < 0) return '';
    const lg = E.out(prog(lt, 0.5, 0.9));
    return `<div style="position:absolute;left:${f1(x - 600)}px;width:1200px;top:${f1(y - h * 0.65)}px;text-align:center">${selosLojas(lt, h)}` +
      `<div style="margin-top:16px;font:500 18px/1.35 Geist;color:#F4EEE2;text-shadow:0 1px 3px #000;opacity:${r3(lg)}">${LEGAL_LOJAS}</div></div>`;
  }
  // o símbolo de link (dois elos), centro em (0, 0)
  function elos(op) {
    const elo = `<rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${OL}" stroke-width="58"/><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${AZ}" stroke-width="34"/>`;
    return OP(op, `<g transform="rotate(-35)"><g transform="translate(-50 0)">${elo}</g><g transform="translate(50 0) rotate(180)">${elo}</g></g>`);
  }
  const fundoTela = () => rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');

  // ------------------------------------------------------------------ 52. "Mas antes, uma pausa rápida."
  // A última imagem do bloco 6 congela em sépia, escurece e o sinal de pausa entra com um estalo. Sem o bloco 6 (revisão
  // só deste bloco), congela o altar de pedras ao entardecer, que é como o bloco 6 termina.
  function neutro(t) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 61, solX: 1500, solY: 380 });
    s += altar(960, 900, 1.25, t, { k: 1 });
    return quadro(olhar(s, 960, 640, 1.1));
  }
  function scPausa(t) {
    const congela = typeof BLOCO_6 === 'undefined' ? null : BLOCO_6.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.04 * E.inOut(prog(t, T0, at(53)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + ND_DEFS + s, html: '' };
  }

  // ------------------------------------------------------------------ 53. a pessoa de hoje, o celular e o app
  const T = {
    sabe: pw(53, 'sabe'), comecar: pw(53, 'começar'), tela: pw(53, 'aplicativo', -0.15), monta: pw(53, 'monta'), plano: pw(53, 'plano'),
    agora: pw(53, 'agora', -0.1), iphone: pw(53, 'iPhone'),
  };
  const TA = { app: T.tela + 0.75, eu: T.monta + 0.05, plano: T.plano };
  // Na sala: olha a Bíblia fechada no sofá, coça a cabeça em "não sabe" (a mão contorna o ombro por fora) e tira o
  // celular em "começar". A câmera aproxima devagar.
  function scSofa(t) {
    const coca = E.inOut(prog(t, T.sabe - 0.45, T.sabe + 0.1)) * (1 - E.inOut(prog(t, T.comecar - 0.3, T.comecar + 0.1)));
    const tira = E.inOut(prog(t, T.comecar + 0.05, T.comecar + 0.55));
    let s = sala(t) + biblia(1290, 652, 0.9);
    const mao = L2([96, -120], [38, -196], tira);
    s += fig({ x: 1000, y: 880, s: 1.05, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: tira > 0.3 ? [lerp(0.6, 0.15, tira), lerp(0.4, 1, tira)] : [0.85, 0.55], lid: 0.2 * tira, curve: lerp(-0.25, 0.15, tira), brow: tira > 0.3 ? [[-0.2, 0.3], [-0.2, 0.3]] : [[0.4, 0.5], [-0.3, 0.2]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: tira > 0.05 ? celMao : null },
      armL: { to: coca < 0.5 ? L2([-70, -200], [-175, -330], coca * 2) : L2([-175, -330], [-112, -470], coca * 2 - 1), hand: 'mitt', front: true } }).tudo;
    return quadro(olhar(s, lerp(1060, 1010, prog(t, at(53), T.tela)), 560, 1.1 + 0.12 * E.inOut(prog(t, at(53), T.tela))), { vig: 0.9 });
  }
  // O celular de perto: a conversa e o plano; empurrão curto em "plano".
  function scTela(t) {
    const bate = Math.max(0, 1 - Math.abs(t - T.plano - 0.1) / 0.25);
    const s = fundoTela() + maoCelular(t, 960, 470, 1, telaApp(t, TA));
    return quadro(olhar(s, 960, 480, 1 + 0.06 * prog(t, T.tela, T.agora) + 0.025 * bate), { vig: 1.1 });
  }
  // "Agora também no iPhone.": o celular vai para a esquerda e os dois selos entram à direita (App Store primeiro).
  const TS = () => T.iphone - 0.3;
  function scLojas(t) {
    const t0 = T.agora, vai = E.inOut(prog(t, t0, t0 + 0.45));
    let s = fundoTela() + brilho(1330, 470, 520, 0.4 * E.out(prog(t, TS(), TS() + 0.5)), 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.76, vai), telaApp(t, TA));
    const r = quadro(olhar(s, 960, 520, 1.05 - 0.05 * E.out(prog(t, t0, at(54)))), { vig: 1.1 });
    r.html = selosNoVideo(t, TS(), 1330, 430, 112);
    return r;
  }

  // ------------------------------------------------------------------ 54. "O link tá na bio."
  function scLink(t) {
    const t0 = at(54), lk = pop(t, t0 + 0.1, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.5, t0 + 0.75));
    let s = fundoTela() + maoCelular(t, 600, 500, 0.76, telaApp(t, TA));
    if (lk > 0.01) s += brilho(1330, 470, 380, 0.55 * clamp(lk)) + G(1330, 470, lk * pulsa, elos(clamp(lk * 2)));
    return quadro(olhar(s, 960, 520, 1.0 + 0.05 * E.inOut(prog(t, t0, at(55)))), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ 55. "Faltam três nomes. E o último é o único que uma pessoa deu ao próprio Deus."
  // As sete marcas numa fila: 1 a 4 acesas (entram com um estalo), 5 a 7 tracejadas, que pulsam uma atrás da outra em
  // "três". Corte em "E o último": a câmera vai até a sétima e aproxima; em "pessoa" ela brilha (sem acender: o nome só
  // é dado no bloco 11).
  const MY = 470, MK = 1.15, mx = (n) => 960 + (n - 4) * 190 * MK;
  const T55 = { tres: pw(55, 'três'), e: pw(55, 'e'), ultimo: pw(55, 'último'), pessoa: pw(55, 'pessoa'), deus: pw(55, 'deus') };
  function fundoMarcas(t) {
    return `<rect x="-600" y="-500" width="3120" height="2100" fill="#1C1620"/>` + brilho(960, MY, 1000, 0.22 + 0.04 * Math.sin(t * 2)) + ciscos(t, -300, -300, 2500, 1600, 30, 55, '#F6D9A0');
  }
  // as três vazias: tracejadas, respirando; bate: pulso em "três" (uma atrás da outra)
  function vazias(t, o = {}) {
    let s = '';
    for (let n = 5; n <= 7; n++) {
      const x = mx(n), tq = T55.tres + (n - 5) * 0.13, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.2), resp = 0.75 + 0.25 * Math.sin(t * 4 + n);
      const r = 54 * MK * (1 + 0.18 * bate);
      s += `<circle cx="${f1(x)}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.22"/><circle cx="${f1(x)}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(5 + 3 * bate)}" stroke-dasharray="12 10" opacity="${r3(Math.min(1, 0.5 * resp + 0.5 * bate))}"/>`;
    }
    return s;
  }
  function acesas(t, t0) {
    let s = '';
    for (let n = 1; n <= 4; n++) { const ta = t0 + (n - 1) * 0.1, k = t < ta ? 0 : lerp(1.5, 1, EZ.snap(prog(t, ta, ta + 0.16))); s += marca(mx(n), MY, n, k * MK, prog(t, ta + 0.05, ta + 0.5)); }
    return s;
  }
  function scFaltam(t) {
    const t0 = at(55);
    const s = fundoMarcas(t) + acesas(t, t0 + 0.05) + vazias(t);
    const p = E.inOut(prog(t, t0, T55.e));
    return quadro(olhar(s, lerp(960, 1180, p), 470, lerp(1.0, 1.12, p)), { vig: 1.35 });
  }
  function scUltimo(t) {
    const t0 = T55.e, x7 = mx(7), b = prog(t, T55.pessoa - 0.1, T55.pessoa + 0.5), [tx, ty] = tremor(t, T55.pessoa, 7, 0.3);
    let s = fundoMarcas(t) + acesas(t, -99);
    // 5 e 6 tracejadas; a 7ª com o anel girando e a luz que abre em "pessoa"
    for (let n = 5; n <= 6; n++) s += `<circle cx="${f1(mx(n))}" cy="${MY}" r="${f1(54 * MK)}" fill="#000" opacity="0.22"/><circle cx="${f1(mx(n))}" cy="${MY}" r="${f1(54 * MK)}" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.5"/>`;
    s += brilho(x7, MY, 220 + 160 * b, 0.25 + 0.6 * b + 0.1 * Math.sin(t * 3), 'jzGlowW');
    s += `<circle cx="${f1(x7)}" cy="${MY}" r="${f1(54 * MK * (1 + 0.15 * EZ.over(b)))}" fill="#000" opacity="0.22"/><circle cx="${f1(x7)}" cy="${MY}" r="${f1(54 * MK * (1 + 0.15 * EZ.over(b)))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(6 + 2 * b)}" stroke-dasharray="14 11" transform="rotate(${f1(t * 20)} ${f1(x7)} ${MY})"/>`;
    // a câmera: da 6ª para a 7ª em "último", e aproxima até o fim; escurece no fim do bloco
    const cx = kf(t, [[t0, mx(5.6)], [T55.ultimo + 0.5, x7 - 60], [T1, x7]]), z = kf(t, [[t0, 1.25], [T55.ultimo + 0.5, 1.55], [T55.pessoa + 0.4, 1.75], [T1, 1.9]]);
    const escuro = prog(t, T1 - 0.4, T1);
    return quadro(olhar(s, cx, MY + 10, z, tx, ty) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.85 * escuro)}"/>`, { vig: 1.4 });
  }

  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [T.sabe - 0.3, 'pano', 0.25], [T.comecar + 0.1, 'pano', 0.3],
    [T.tela, 'whoosh2', 0.3], [TA.app, 'notificacao', 0.35], [TA.eu, 'toque', 0.3],
    ...[0, 1, 2, 3].map((i) => [TA.plano + 0.8 + i * 0.3, 'toque', 0.22]),
    [T.agora, 'whoosh2', 0.3], [TS() + 0.05, 'toque', 0.4], [TS() + 0.25, 'toque', 0.35],
    [at(54) + 0.12, 'toque', 0.45],
    [at(55) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3, 4].map((n) => [at(55) + 0.05 + (n - 1) * 0.1, 'carimbo', 0.2]),
    [T55.tres + 0.05, 'tinido_a', 0.3],
    [T55.e, 'riser', 0.25], [T55.pessoa, 'ceu_abre', 0.4],
  ];
  return { som, cenas: [
    { a: T0, b: at(53), f: scPausa, ref: null, cut: true, dark: true },
    { a: at(53), b: T.tela, f: scSofa, ref: null, cut: true },
    { a: T.tela, b: T.agora, f: scTela, ref: null, cut: true, dark: true },
    { a: T.agora, b: at(54), f: scLojas, ref: null, dark: true },
    { a: at(54), b: at(55), f: scLink, ref: null, dark: true },
    { a: at(55), b: T55.e, f: scFaltam, ref: null, cut: true, dark: true },
    { a: T55.e, b: T1, f: scUltimo, ref: null, cut: true, dark: true },
  ] };
})();
