// Bloco 3: o 1º selo, o cavalo branco (parte 3 do roteiro, Ap 6:1-2; 19:11-15), de LIMITES[2] a LIMITES[3].
// O cartão do 1º selo; o céu escuro com a luz do trono e o relâmpago no "Venha!" (o ser vivente não aparece: é a voz);
// o cavalo branco sai da névoa em silhueta e ganha cor; o arco na mão; a coroa desce da luz e pousa na cabeça; o galope;
// o cavaleiro parado em silhueta ("o texto não diz"); o céu aberto de Ap 19:11 com um cavalo branco ao longe; a
// comparação dos objetos (cap. 19 contra cap. 6) e o laço "FOI DADA".
const BLOCO_3 = (() => {
  const K = 3;
  const L = (j) => PARTS[K - 1] + j;          // frase j desta parte
  const T = {
    rompe: pw(L(0), 'rompe'),
    com: pw(L(1), 'com'), trovao: pw(L(1), 'trovão'), venha: pw(L(1), 'venha'),
    aparece: pw(L(2), 'aparece'), cavalo: pw(L(2), 'cavalo'), branco: pw(L(2), 'branco'),
    empunha: pw(L(3), 'empunha'), arco: pw(L(3), 'arco'), foi: pw(L(3), 'foilhe'), dada: pw(L(3), 'dada'), coroa: pw(L(3), 'coroa'),
    e3: pw(L(3), 'e'), sai: pw(L(3), 'sai'), vencedor: pw(L(3), 'vencedor'), vencer: pw(L(3), 'vencer'),
    quem: pw(L(4), 'quem'), texto: pw(L(4), 'texto'), nao: pw(L(4), 'não'),
    jesus: pw(L(5), 'jesus'), capitulo: pw(L(5), 'capítulo'), o5: pw(L(5), 'o'), fiel: pw(L(5), 'fiel'), cavalo5: pw(L(5), 'cavalo'),
    la: pw(L(6), 'lá'), muitas: pw(L(6), 'muitas'), coroas: pw(L(6), 'coroas'), espada: pw(L(6), 'espada'),
    aqui: pw(L(6), 'aqui'), arco6: pw(L(6), 'arco'), coroa6: pw(L(6), 'coroa'), so: pw(L(6), 'só'),
    responde: pw(L(7), 'responde'), mas: pw(L(7), 'mas'), foi7: pw(L(7), 'foi'), dada7: pw(L(7), 'dada'),
  };
  T.pousa = T.coroa + 0.25;                       // a coroa chega na cabeça
  const C = [LIMITES[K - 1], at(L(1)), T.com - 0.1, at(L(2)), at(L(3)), T.foi - 0.12, T.e3 - 0.1, at(L(4)), at(L(5)), T.o5 - 0.1,
    at(L(6)), T.la - 0.1, T.aqui - 0.12, at(L(7)), T.mas - 0.12, LIMITES[K]];

  // ---------------------------------------------------------------- peças deste bloco
  const RS = 0.54;                                // escala do cavaleiro no lombo (a mesma do cavaleiro() do comum.js)
  // ponto P (coordenadas do boneco do cavaleiro) no quadro, para o cavaleiro o: [x, y, giro, escala]
  function ptCav(o, P) {
    const t = o.t || 0, run = o.galope != null, bob = run ? Math.sin(o.galope * 2) * 7 : Math.sin(t * 1.7) * 1.5, inc = run ? 8 : 0;
    let x = P[0] * RS, y = P[1] * RS;
    const a = (inc * PI) / 180, dx = x, dy = y + 150;
    x = dx * Math.cos(a) - dy * Math.sin(a); y = -150 + dx * Math.sin(a) + dy * Math.cos(a);
    x += 6; y += -286 + 150 * RS + bob;
    let rot = inc;
    if (o.empina) { const b = (-o.empina * PI) / 180, ex = x + 84, ey = y; x = -84 + ex * Math.cos(b) - ey * Math.sin(b); y = ex * Math.sin(b) + ey * Math.cos(b); rot -= o.empina; }
    const S = o.s || 1, fx = o.flip ? -1 : 1;
    return [o.x + x * S * fx, o.y + y * S, rot * fx, RS * S];
  }
  // o cavaleiro sem capuz e sem a coroa de silhueta (a coroa de ouro é desenhada à parte, por cima)
  const semCoroa = (svg) => svg.replace(/<g transform="translate\(0 -90\) rotate\(0\)">[\s\S]*?<\/g>/g, '');
  const cav = (o) => semCoroa(cavaleiro({ ...o, coroa: true }));
  // a coroa de ouro na cabeça do cavaleiro o; dy: quanto ela ainda está acima (px do quadro); glow: o brilho em volta
  function coroaOuro(o, dy = 0, glow = 0.4, op = 1) {
    const [x, y, rot, sc] = ptCav(o, [0, -488]);
    return OP(op, `<g style="mix-blend-mode:screen">${brilho(x, y - 44 * sc + dy, 230 * sc, glow, 'jzGlowW')}</g>` + G(x, y + dy, sc, crownSvg(), rot));
  }
  // relâmpago em zigue-zague de (x, y0) até y1, aceso com força k (0 a 1)
  function raio(x, y0, y1, k, seed) {
    if (k <= 0.01) return '';
    const r = rng(seed), p = [[x, y0]];
    let xx = x;
    for (let i = 1; i <= 9; i++) { xx += (r() - 0.5) * 150; p.push([xx, lerp(y0, y1, i / 9)]); }
    const b = p[4], c = p[6];
    const ramo = M_([b, [b[0] + 80, b[1] + 60], [b[0] + 70, b[1] + 150], [b[0] + 150, b[1] + 240]]) + ' ' + M_([c, [c[0] - 90, c[1] + 50], [c[0] - 110, c[1] + 140]]);
    return `<g style="mix-blend-mode:screen" opacity="${r3(k)}"><path d="${M_(p)}" fill="none" stroke="#9FB4FF" stroke-width="46" opacity="0.4" filter="url(#njBlur)"/>` +
      `<path d="${M_(p)} ${ramo}" fill="none" stroke="#DDE6FF" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="${M_(p)}" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/></g>`;
  }
  // acende, pisca e apaga em ~0,5 s
  const pisca = (t, t0) => { const u = t - t0; if (u < 0 || u > 0.55) return 0; return (u < 0.07 ? 1 : u < 0.12 ? 0.2 : 1) * (1 - u / 0.55); };
  // nuvens escuras de tempestade numa faixa em torno de y, com a barriga acesa pela luz de trás (luz 0 a 1)
  function nuvensEscuras(t, y, seed, o = {}) {
    const r = rng(seed), n = o.n || 13, lz = o.luz ?? 0.4, abre = o.abre || 0;
    let s = '';
    for (let i = 0; i < n; i++) {
      let x = -500 + (i + 0.5) * (2920 / n) + (r() - 0.5) * 160 + Math.sin(t * 0.25 + i) * 30;
      x += (x < 960 ? -1 : 1) * abre * (700 + r() * 300);
      const yy = y + (r() - 0.5) * (o.alt || 220), rx = 230 + r() * 240, ry = 80 + r() * 70;
      s += `<ellipse cx="${f1(x)}" cy="${f1(yy + 14)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#3A2E56" opacity="${r3(lz)}"/><ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${i % 2 ? '#15101F' : '#1D1629'}"/>`;
    }
    return `<g filter="url(#njBlur)">${s}</g>`;
  }
  // chão escuro da planície, com um morro longe; (y: a linha do chão)
  function planicie(t, y, o = {}) {
    let s = `<path d="M -800 ${y - 90} C -200 ${y - 170} 300 ${y - 120} 700 ${y - 150} C 1100 ${y - 180} 1600 ${y - 110} 2700 ${y - 160} L 2700 1600 L -800 1600 Z" fill="${o.longe || '#1E1828'}"/>`;
    s += `<rect x="-800" y="${y}" width="3500" height="900" fill="${o.cor || '#151019'}"/><path d="M -800 ${y} L 2700 ${y}" stroke="${o.linha || '#4A3E5E'}" stroke-width="4" opacity="0.7"/>`;
    const r = rng(o.seed || 4);
    for (let i = 0; i < 26; i++) { const x = -700 + r() * 3300, yy = y + 20 + r() * 200; s += `<path d="M ${f1(x)} ${f1(yy)} q 14 -24 22 0 q 10 -18 18 0" fill="none" stroke="#2C2438" stroke-width="5" stroke-linecap="round"/>`; }
    return s;
  }
  // névoa baixa que passa (op 0 a 1)
  function nevoa(t, y, op, seed = 3) {
    if (op <= 0.01) return '';
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < 9; i++) { const x = ((r() * 3200 + t * (30 + r() * 40)) % 3400) - 700; s += `<ellipse cx="${f1(x)}" cy="${f1(y + (r() - 0.5) * 160)}" rx="${f1(300 + r() * 260)}" ry="${f1(60 + r() * 50)}" fill="#B8B0CC" opacity="0.5"/>`; }
    return `<g filter="url(#qcBlur)" opacity="${r3(op)}">${s}</g>`;
  }

  // ---------------------------------------------------------------- 0. "O Cordeiro rompe o primeiro selo."
  // O cartão do 1º selo: o selo racha em "rompe" e o nome aparece.
  const scSelo = (t) => seloCartao(t, T.rompe - 0.3, 1, 'O CAVALO BRANCO');

  // ---------------------------------------------------------------- 1a. "Um dos seres viventes diz,"
  // O ser vivente não aparece: de longe, a luz do trono no escuro, com o mar de vidro, pulsando enquanto a voz fala.
  function scTrono(t) {
    const t0 = C[1];
    let s = ceuApoc(t, { cor: '#4A3A7A', estrelas: 0.8, nevoa: 0.55 });
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="420" r="${f1(700 + 40 * Math.sin(t * 4))}" fill="url(#qcTrono)" opacity="0.7"/></g>`;
    // só a luz (sem o desenho do trono): o clarão, o arco-íris cor de esmeralda em volta (Ap 4:3) e os raios
    const pl = 1 + 0.06 * Math.sin(t * 5) * prog(t, t0 + 0.2, t0 + 1);
    s += `<ellipse cx="960" cy="440" rx="${f1(470 * pl)}" ry="${f1(440 * pl)}" fill="url(#qcEsm)" opacity="0.75"/>` + raiosLuz(t, 960, 420, 0.5, 6.2, 14, 1100);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="420" r="${f1(330 * pl)}" fill="url(#qcTrono)"/><circle cx="960" cy="420" r="${f1(120 * pl)}" fill="#FFFFFF" opacity="0.9"/></g>`;
    s += nuvensEscuras(t, 60, 7, { luz: 0.45 }) + nuvensEscuras(t, 860, 8, { luz: 0.4, n: 14, alt: 160 });
    const z = lerp(0.98, 1.18, E.inOut(prog(t, t0, C[2] + 0.3)));
    return QC(olhar(s, 960, lerp(520, 480, prog(t, t0, C[2])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1b. "com voz de trovão: Venha!"
  // Mais perto: a luz por trás das nuvens escuras; no "Venha!" o relâmpago rasga o céu, a tela fica branca e treme.
  function scVenha(t) {
    const t0 = C[2], fl = pisca(t, T.venha);
    let s = ceuApoc(t, { cor: '#3A2E66', estrelas: 0.4, nevoa: 0.4, luz: [960, 420, 640, 0.55 + 0.4 * fl] });
    s += nuvensEscuras(t, 300, 11, { luz: 0.45 + 0.5 * fl, n: 12, alt: 300 }) + nuvensEscuras(t, 760, 12, { luz: 0.3 + 0.5 * fl });
    s += raio(1180, -300, 900, fl, 5) + raio(620, -300, 700, pisca(t, T.venha + 0.12) * 0.7, 9);
    s += clarao(0.7 * fl, '#E8ECFF');
    const [sx, sy] = tremor(t, T.venha, 26, 0.7);
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, T.venha))) + empurra(t, T.venha, 0.12, 1.2);
    return QC(olhar(s, 960, 520, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2. "E aparece um cavalo branco."
  // O cavalo sai da névoa em silhueta, só com o contorno de luz; no "branco" a cor aparece. A câmera afasta devagar.
  function scBranco(t) {
    const t0 = C[3], vem = E.out(prog(t, t0, T.branco + 0.2)), cor = E.inOut(prog(t, T.cavalo, T.branco + 0.35));
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.6, nevoa: 0.6, luz: [1300, 380, 700, 0.55] });
    s += planicie(t, 800);
    s += nevoa(t, 640, 0.9 * (1 - 0.6 * vem), 2);
    const o = { x: lerp(700, 900, vem), y: 800, s: lerp(0.85, 1.0, vem), t, cor: 'branco', sil: 1 - cor * 0.92, rim: 'pnRimF' };
    s += OP(clamp(prog(t, t0 - 0.2, T.aparece + 0.25)), cav(o));
    s += nevoa(t + 7, 780, 0.8 * (1 - vem), 6);
    if (cor > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(o.x + 40, 560, 420, 0.25 * pulso(t, T.branco - 0.05, 0.9), 'jzGlowW')}</g>`;
    const z = lerp(1.22, 1.04, E.inOut(prog(t, t0, C[4])));
    return QC(olhar(s, lerp(860, 920, vem), lerp(560, 540, vem), z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 3a. "O cavaleiro empunha um arco."
  // Perto: o braço do cavaleiro sobe e mostra o arco contra a luz.
  function scArco(t) {
    const t0 = C[4];
    const mao = kf2(t, [[t0, [70, -165]], [T.empunha - 0.1, [70, -165]], [T.empunha + 0.25, [140, -250]], [T.empunha + 0.55, [175, -385], EZ.snap]]);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.5, luz: [1120, 380, 640, 0.75] });
    s += planicie(t, 800);
    const o = { x: 900, y: 800, s: 1.0, t, cor: 'branco', sil: 0.08, item: 'arco', braco: mao, rim: 'pnRimQ' };
    s += cav(o);
    // o arco em cor por cima da silhueta, para ler de perto
    const [hx, hy, hr, hs] = ptCav(o, mao);
    s += G(hx, hy, hs, arco(0, 0, 1), hr);
    const [fx, fy] = ptCav(o, [130, -300]);
    const z = lerp(1.6, 1.85, E.inOut(prog(t, t0, C[5]))) + empurra(t, T.arco, 0.07);
    return QC(olhar(s, fx, fy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3b. "Foi-lhe dada uma coroa."
  // A coroa desce de cima, de dentro da luz, e pousa na cabeça do cavaleiro. A câmera sobe com ela e afasta no fim.
  function scCoroa(t) {
    const t0 = C[5], desce = E.inOut(prog(t, T.dada - 0.1, T.pousa)), bate = pulso(t, T.pousa, 0.6);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.5, luz: [960, -40, 600, 0.5 + 0.4 * prog(t, t0, T.dada)] });
    s += raiosLuz(t, 960, -200, 0.5 + 0.3 * prog(t, t0, T.dada), 1.4, 7, 1400);
    s += planicie(t, 800);
    const o = { x: 900, y: 800, s: 1.0, t, cor: 'branco', sil: 0.08, item: 'arco', rim: 'pnRimQ' };
    s += cav(o);
    s += coroaOuro(o, lerp(-640, 0, desce), 0.35 + 0.6 * bate);
    const [cx, cy] = ptCav(o, [0, -488]);
    const z = lerp(1.9, 1.55, E.inOut(prog(t, T.pousa, C[6] + 0.3))), yy = lerp(cy - 60, cy + 40, E.inOut(prog(t, T.dada, T.pousa + 0.3)));
    const [sx, sy] = tremor(t, T.pousa, 5, 0.3);
    return QC(olhar(s, cx + 40, yy, z, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 3c. "E ele sai como vencedor, determinado a vencer."
  // O galope atravessa a planície; a câmera acompanha mais devagar do que o cavalo, que cruza o quadro.
  function scGalope(t) {
    const t0 = C[6], k = prog(t, t0, C[7]), arr = E.out(prog(t, t0, T.sai + 0.3));
    const hx = lerp(-100, 2050, k * 0.92 + 0.08 * arr * 0), ph = (t - t0) * 11;
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.5, luz: [1500, 360, 760, 0.55] });
    s += planicie(t, 800, { seed: 8 });
    s += rastro(hx - 170, 800, t, { dir: -1, c: '#3A3046', s: 0.9, len: 600, rate: 2.2 });
    const o = { x: hx, y: 800, s: 0.92, t, cor: 'branco', sil: 0.08, item: 'arco', galope: ph, rim: 'pnRimQ' };
    s += cav(o) + coroaOuro(o, 0, 0.3);
    s += riscos(t, { y0: 820, y1: 1100, n: 8, sp: 1500, c: '#8A7AA8', op: 0.35, seed: 6 });
    const cx = lerp(560, 1500, k), z = lerp(1.12, 1.0, E.inOut(k)) + empurra(t, T.vencedor, 0.05);
    return QC(olhar(s, cx, 540, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 4. "Quem é esse cavaleiro? O texto não diz."
  // Parado no alto do morro, de perfil, em silhueta contra a luz; a câmera chega perto do rosto escondido e a luz cai.
  function scQuem(t) {
    const t0 = C[7], apaga = E.inOut(prog(t, T.nao - 0.2, T.nao + 0.6));
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.6, nevoa: 0.5, luz: [1000, 420, 820, 0.85 * (1 - 0.5 * apaga)] });
    s += `<path d="M -800 1600 L -800 820 C -200 800 400 720 900 700 C 1300 690 1800 760 2700 820 L 2700 1600 Z" fill="#0E0B12"/>`;
    const o = { x: 860, y: 712, s: 0.95, t, cor: 'branco', sil: 1, coroa: true, item: 'arco', rim: 'pnRimF', olhar: [0.8, 0.1] };
    s += cavaleiro(o);
    s += escurece(0.4 * apaga);
    const [hx, hy] = ptCav(o, [0, -398]);
    const z = lerp(1.05, 1.9, E.inOut(prog(t, t0, C[8]))), cx = lerp(900, hx, E.inOut(prog(t, t0, C[8]))), cy = lerp(500, hy + 60, E.inOut(prog(t, t0, C[8])));
    return QC(olhar(s, cx, cy, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 5a. "Tem quem leia que é Jesus, porque, no capítulo 19,"
  // O céu escuro se abre ao meio (Ap 19:11) e a luz desce; a câmera sobe.
  function scCeuAberto(t) {
    const t0 = C[8], abre = E.inOut(prog(t, T.jesus - 0.3, T.capitulo + 0.6));
    let s = ceuApoc(t, { cor: '#4A3A7A', estrelas: 0.4, nevoa: 0.4 });
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="420" rx="${f1(200 + 700 * abre)}" ry="${f1(300 + 200 * abre)}" fill="url(#qcTrono)" opacity="${r3(0.2 + 0.8 * abre)}"/></g>`;
    s += raiosLuz(t, 960, 120, 0.2 + 0.7 * abre, 1.5, 9, 1500);
    s += nuvensEscuras(t, 380, 21, { n: 16, alt: 520, luz: 0.3 + 0.5 * abre, abre });
    s += nuvensEscuras(t, 960, 22, { n: 12, alt: 200, luz: 0.25 });
    const z = lerp(1.2, 1.0, E.inOut(prog(t, t0, C[9]))), cy = lerp(620, 460, E.inOut(prog(t, t0, C[9])));
    return QC(olhar(s, 960, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 5b. "o cavaleiro chamado Fiel e Verdadeiro também vem num cavalo branco."
  // No céu aberto, longe, contra a luz: um cavalo branco e o cavaleiro sem rosto (é a leitura de alguns, não se afirma).
  function scFiel(t) {
    const t0 = C[9], k = prog(t, t0, C[10]), ve = E.out(prog(t, T.fiel - 0.4, T.fiel + 0.4));
    let s = ceuApoc(t, { cor: '#4A3A7A', estrelas: 0.3, nevoa: 0.3 });
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="430" rx="900" ry="520" fill="url(#qcTrono)" opacity="0.95"/></g>` + raiosLuz(t, 960, 120, 0.85, 1.5, 9, 1500);
    s += nuvensEscuras(t, 380, 21, { n: 16, alt: 520, luz: 0.8, abre: 1 });
    // o banco de nuvens claras onde o cavalo corre
    s += `<g filter="url(#njBlur)"><ellipse cx="960" cy="${f1(700)}" rx="1300" ry="110" fill="#E9DDF2" opacity="0.55"/><ellipse cx="${f1(700 - t * 40 % 400)}" cy="690" rx="500" ry="60" fill="#FFFFFF" opacity="0.4"/></g>`;
    const o = { x: lerp(820, 1000, k), y: 680, s: 0.42, t, cor: 'branco', galope: (t - t0) * 9, sil: 0.45, rim: 'pnRimQ' };
    s += OP(ve, cav(o));
    s += riscos(t, { y0: 560, y1: 760, n: 6, sp: 900, c: '#FFFFFF', op: 0.35, seed: 9 });
    const z = lerp(1.0, 1.45, E.inOut(k)) + empurra(t, T.cavalo5, 0.05);
    return QC(olhar(s, lerp(930, o.x, k), lerp(500, 560, k), z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 6. a comparação: cap. 19 contra cap. 6
  // Um cartão inteiro, só com objetos e dois rótulos: à esquerda (cap. 19) muitas coroas e uma espada, à direita (cap. 6)
  // um arco e uma coroa só. Nenhuma espada saindo de boca: a espada aparece sozinha, como objeto.
  function cartaoComp(t) {
    const T0 = t - C[10];
    let s = _fundoCartao(t, T0, 73);
    s += `<line x1="960" y1="170" x2="960" y2="760" stroke="#E4B750" stroke-width="4" opacity="0.35" stroke-dasharray="14 14"/>`;
    const rot = (txt, x, op) => `<text x="${x}" y="250" text-anchor="middle" font-family="Gasoek One" font-size="66" letter-spacing="6" fill="#E4B750" opacity="${r3(op)}">${txt}</text>`;
    s += rot('CAP. 19', 500, clamp(prog(t, C[10] + 0.1, C[10] + 0.5))) + rot('CAP. 6', 1420, clamp(prog(t, C[10] + 0.3, C[10] + 0.7)));
    const pop = (t0) => EZ.over(clamp(prog(t, t0, t0 + 0.35)));
    // à esquerda: muitas coroas em leque (uma a uma, entre "muitas" e "coroas") e a espada
    for (let i = 0; i < 7; i++) {
      const a = (i - 3) * 0.3, x = 500 + Math.sin(a) * 360, y = 480 - Math.cos(a) * 130 + 40, p = pop(lerp(T.muitas, T.coroas + 0.15, i / 6));
      if (p > 0.01) s += coroinha(x, y, 1.3 * p);
    }
    const pe = pop(T.espada);
    if (pe > 0.01) s += G(500, 640, 1.25 * pe, espada(0, 0.6 * pulso(t, T.espada + 0.2, 0.6))(-150, 0, 0));
    // à direita: uma coroa e o arco (deitado)
    const pc = pop(T.coroa6), pa = pop(T.arco6), so = pulso(t, T.so, 0.7);
    if (pc > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(1420, 430, 180, 0.3 + 0.5 * so)}</g>` + coroinha(1420, 470, 2.2 * pc * (1 + 0.15 * so));
    if (pa > 0.01) s += G(1420, 680, 1.5 * pa, arco(60, 0, 1), -90);
    return s;
  }
  function scComp(t) {
    const s = cartaoComp(t);
    let cx, cy, z;
    if (t < C[11]) [cx, cy, z] = cmv(t, C[10], C[11], [960, 470, 1.0], [960, 470, 1.05]);
    else if (t < C[12]) { [cx, cy, z] = cmv(t, C[11], T.espada + 0.4, [560, 480, 1.22], [520, 500, 1.3]); z += empurra(t, C[11], 0.05); }
    else { [cx, cy, z] = cmv(t, T.so - 0.1, T.so + 0.7, [1420, 500, 1.28], [960, 470, 1.0]); z += empurra(t, C[12], 0.05); }
    return QC(olhar(s, cx, cy, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7a. "O Apocalipse não responde."
  // O rolo no escuro, com o primeiro selo já rompido; a luz em volta dele cai e a câmera afasta.
  function scRolo(t) {
    const t0 = C[13], cai = E.inOut(prog(t, T.responde - 0.2, C[14]));
    let s = ceuApoc(t, { cor: '#3A2E5A', estrelas: 0.5, nevoa: 0.45 });
    s += livroSelado(960, 470, 1.45, t, { rompidos: 1, brilho: 0.45 * (1 - 0.7 * cai) });
    s += escurece(0.35 * cai);
    const z = lerp(1.3, 1.05, E.inOut(prog(t, t0, C[14])));
    return QC(olhar(s, lerp(760, 900, prog(t, t0, C[14])), 470, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7b. "Mas guarda duas palavras desse versículo: foi dada."
  // O laço: no escuro, a coroa desce da luz devagar; "FOI DADA" aparece em ouro, palavra por palavra, e pulsa no "dada".
  function scFoiDada(t) {
    const t0 = C[14], desce = E.out(prog(t, t0, T.foi7 + 0.2)), bate = pulso(t, T.dada7, 0.6);
    let s = ceuApoc(t, { cor: '#3A2E5A', estrelas: 0.5, nevoa: 0.4, luz: [960, -120, 700, 0.7] });
    s += raiosLuz(t, 960, -260, 0.45, 1.0, 7, 1300);
    const cy = lerp(-160, 330, desce);
    s += `<g style="mix-blend-mode:screen">${brilho(960, cy - 60, 260, 0.45 + 0.4 * bate, 'jzGlowW')}</g>` + G(960, cy, 2.2 * (1 + 0.06 * bate), crownSvg());
    const pf = EZ.over(clamp(prog(t, T.foi7 - 0.05, T.foi7 + 0.3))), pd = EZ.over(clamp(prog(t, T.dada7 - 0.05, T.dada7 + 0.3)));
    const pal = (txt, x, p) => (p > 0.01 ? `<g transform="translate(${x} 700) scale(${r3(p * (1 + 0.08 * bate))})" opacity="${r3(clamp(p))}"><text text-anchor="middle" font-family="Anton" font-size="230" stroke="#0B0B0B" stroke-width="22" stroke-linejoin="round" fill="none">${txt}</text><text text-anchor="middle" font-family="Anton" font-size="230" fill="url(#qcOuro)">${txt}</text></g>` : '');
    s += pal('FOI', 740, pf) + pal('DADA', 1190, pd);
    const z = lerp(1.0, 1.08, E.inOut(prog(t, t0, C[15]))) + empurra(t, T.dada7, 0.05);
    return QC(olhar(s, 960, 500, z), { vig: 1.35 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:1']], cut: true },
    { a: C[1], b: C[2], f: scTrono, ref: null, cut: true },
    { a: C[2], b: C[3], f: scVenha, ref: null, cut: true },
    { a: C[3], b: C[4], f: scBranco, ref: [[seg(L(2)), 'Apocalipse 6:2']], cut: true },
    { a: C[4], b: C[5], f: scArco, ref: null, cut: true },
    { a: C[5], b: C[6], f: scCoroa, ref: null, cut: true },
    { a: C[6], b: C[7], f: scGalope, ref: null, cut: true },
    { a: C[7], b: C[8], f: scQuem, ref: null, cut: true },
    { a: C[8], b: C[9], f: scCeuAberto, ref: [[T.capitulo, 'Apocalipse 19:11']], cut: true },
    { a: C[9], b: C[10], f: scFiel, ref: null, cut: true },
    { a: C[10], b: C[11], f: scComp, ref: null, cut: true },
    { a: C[11], b: C[12], f: scComp, ref: [[T.muitas, 'Apocalipse 19:12'], [T.espada, 'Apocalipse 19:15']], cut: true },
    { a: C[12], b: C[13], f: scComp, ref: [[T.aqui, 'Apocalipse 6:2']], cut: true },
    { a: C[13], b: C[14], f: scRolo, ref: null, cut: true },
    { a: C[14], b: C[15], f: scFoiDada, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.rompe, 'vidro', 0.4], [T.rompe, 'tambor', 0.45],
    // 1. a voz: o trono ao longe, depois o trovão no "Venha!"
    [C[1] - 0.1, 'whoosh2', 0.28], [C[1], 'vento_a', 0.22, C[3] - C[1]], [T.venha, 'trovao', 0.55],
    // 2. o cavalo sai da névoa
    [C[3] - 0.1, 'whoosh2', 0.25], [T.aparece, 'bufo_a', 0.3], [T.branco, 'relincho', 0.45],
    // 3. o arco, a coroa, o galope
    [C[4] - 0.1, 'whoosh2', 0.3], [T.empunha + 0.1, 'arco', 0.4],
    [T.dada - 0.15, 'riser', 0.3], [T.pousa, 'tinido_a', 0.4],
    [C[6] - 0.1, 'whoosh2', 0.38], [C[6], 'corrida', 0.5, C[7] - C[6]],
    // 4. parado no escuro
    [C[7] - 0.1, 'whoosh2', 0.25], [C[7], 'vento_a', 0.25, C[8] - C[7]],
    // 5. o céu aberto e o cavalo branco ao longe
    [T.jesus - 0.2, 'ceu_abre', 0.45], [C[9] - 0.1, 'whoosh2', 0.3], [T.fiel - 0.3, 'corrida', 0.22, C[10] - T.fiel + 0.3],
    // 6. a comparação
    [C[10] - 0.1, 'whoosh2', 0.3], [C[11] - 0.1, 'whoosh2', 0.3], [T.coroas, 'tinido_a', 0.35], [T.espada, 'espada', 0.4],
    [C[12] - 0.1, 'whoosh2', 0.32], [T.arco6, 'arco', 0.35], [T.coroa6, 'tinido_a', 0.35], [T.so - 0.05, 'whoosh2', 0.25],
    // 7. o rolo e o laço "FOI DADA"
    [C[13] - 0.1, 'whoosh2', 0.25], [C[13], 'vento_a', 0.2, C[15] - C[13]], [T.mas - 0.1, 'riser', 0.28], [T.dada7, 'sino_grave', 0.5],
  ];
  return { cenas, som };
})();
