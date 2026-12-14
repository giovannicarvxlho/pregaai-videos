// Bloco 12: o fechamento, de LIMITES[11] a LIMITES[12] (= AUDIO_END + 0,2; o cartão final entra depois, pelo montar).
// Volta ao começo: os cavaleiros em silhueta andando para trás; o Cordeiro diante do livro rompe um selo; ninguém mais
// foi achado digno (o Cordeiro na luz); o céu canta (os anciãos com as harpas); ele foi morto (a marca, sem sangue); e
// comprou gente de toda tribo, língua, povo e nação (Ap 5:9: um grupo a cada palavra). Os cavaleiros recebem tudo; o
// Cordeiro é quem abre. Hoje: alguém orando de noite; o fio de luz sobe da janela até a luz do trono, e de outras
// janelas também (as orações de todos os santos). Fim: manda para alguém (a bolha aparece, sem digitar) e o app.
const BLOCO_12 = (() => {
  const K = 12;
  const L = (j) => PARTS[K - 1] + j;
  const T = {
    volta: pw(L(0), 'volta'), comeco: pw(L(0), 'começo'),
    cordeiro1: pw(L(1), 'cordeiro'), rompe: pw(L(1), 'rompe'), selos: pw(L(1), 'selos'),
    digno: pw(L(2), 'digno'), e2: pw(L(2), 'e'), ceu2: pw(L(2), 'céu'), canta: pw(L(2), 'canta'), ele: pw(L(2), 'ele'), morto: pw(L(2), 'morto'),
    sangue: pw(L(2), 'sangue'), comprou: pw(L(2), 'comprou'), tribo: pw(L(2), 'tribo'), lingua: pw(L(2), 'língua'), povo: pw(L(2), 'povo'), nacao: pw(L(2), 'nação'),
    cavaleiros: pw(L(3), 'cavaleiros'), recebem: pw(L(3), 'recebem'), tudo: pw(L(3), 'tudo'), cordeiro3: pw(L(3), 'cordeiro'), abre: pw(L(3), 'abre'),
    ora: pw(L(4), 'ora'), ninguem: pw(L(4), 'ninguém'), ouvindo: pw(L(4), 'ouvindo'), repara: pw(L(4), 'repara'),
    ceu5: pw(L(5), 'céu'), silencio: pw(L(5), 'silêncio'), sobe: pw(L(5), 'sobe'), deus: pw(L(5), 'deus'), oracoes: pw(L(5), 'orações'), santos: pw(L(5), 'santos'),
    manda: pw(L(6), 'manda'), ate: pw(L(6), 'até'), e6: pw(L(6), 'e'), biblia: pw(L(6), 'bíblia'), todo: pw(L(6), 'todo'), pregaai: pw(L(6), 'pregaai'), plano: pw(L(6), 'plano'),
  };
  const Q = [LIMITES[K - 1], at(L(1)), at(L(2)), T.e2 - 0.15, T.ele - 0.15, T.comprou - 0.15, at(L(3)), at(L(4)), at(L(5)), at(L(6)), T.e6 - 0.15, LIMITES[K]];

  // ---------------------------------------------------------------- peças locais
  // o horizonte do entardecer, com o chão escuro em y
  function horizonte(t, y = 760, cor = '#8A4A3A') {
    let s = ceuApoc(t, { cor, nevoa: 0.55, estrelas: 0.3, seed: 81, luz: [960, y, 1000, 0.45] });
    s += `<path d="M -700 ${y} C 200 ${y - 20} 1100 ${y + 10} 2620 ${y - 10} L 2620 1600 L -700 1600 Z" fill="#1E161E" ${stk(6)}/>`;
    return s;
  }
  // o fio de luz dourado que sobe de (x0, y0) até (x1, y1), revelado até k (0 a 1); g: o brilho extra
  function fio(t, x0, y0, x1, y1, k, g = 0, seed = 1) {
    if (k <= 0.001) return '';
    const mx = lerp(x0, x1, 0.35) - 120, my = lerp(y0, y1, 0.5) + 40 * Math.sin(t * 1.2 + seed);
    const d = `M ${f1(x0)} ${f1(y0)} Q ${f1(mx)} ${f1(my)} ${f1(x1)} ${f1(y1)}`, dash = `pathLength="1" stroke-dasharray="${r3(k)} 2"`;
    const P = (u) => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1];
    const [hx, hy] = P(Math.min(k, 1));
    let s = `<path d="${d}" ${dash} fill="none" stroke="#FFC860" stroke-width="${f1(30 + 16 * g)}" stroke-linecap="round" opacity="${r3(0.3 + 0.2 * g)}" filter="url(#njBlur)"/>` +
      `<path d="${d}" ${dash} fill="none" stroke="#FFF0C0" stroke-width="${f1(6 + 3 * g)}" stroke-linecap="round" opacity="0.95"/>`;
    if (k < 1) s += brilho(hx, hy, 46, 0.9, 'jzGlowW');
    return `<g style="mix-blend-mode:screen">${s}</g>`;
  }
  // casinha de noite com a janela acesa; o centro da janela em (x, y)
  function casa(x, y, s, luz = 1) {
    const g = `<path d="M -150 -40 L 0 -170 L 150 -40 Z" fill="#2A2232" ${stk(6)}/><rect x="-120" y="-50" width="240" height="190" fill="#3A3040" ${stk(6)}/>` +
      `<rect x="-46" y="-36" width="92" height="76" rx="4" fill="${mix('#3A3444', '#FFD27A', luz)}" ${stk(5)}/><line x1="0" y1="-36" x2="0" y2="40" ${stk(4)}/><line x1="-46" y1="2" x2="46" y2="2" ${stk(4)}/>`;
    return G(x, y, s, g) + `<g style="mix-blend-mode:screen">${brilho(x, y, 90 * s, 0.45 * luz, 'pnLuzQ')}</g>`;
  }

  // ---------------------------------------------------------------- 0. "Agora volta pro começo."
  // Os quatro cavaleiros em silhueta no horizonte, andando para trás (rebobinando); a câmera se afasta.
  function scVolta(t) {
    const t0 = Q[0], rw = E.inOut(prog(t, T.volta - 0.2, T.volta + 0.5));
    let s = horizonte(t, 760, '#8A4A3A');
    const u = t - t0, back = rw * (t - T.volta + 0.2);
    const cav = [['branco', 'arco', true], ['vermelho', 'espada', false], ['preto', 'balanca', false], ['amarelo', null, false]];
    cav.forEach(([cor, item, coroa], i) => {
      const x = 1500 - i * 330 + u * 120 * (1 - rw) - Math.max(0, back) * 520;
      s += cavaleiro({ x, y: 760, s: 0.5, t, cor, galope: t * 6 * (1 - 2 * rw) + i, item, coroa, sil: 1, rim: 'pnRimQ' });
    });
    // riscos de rebobinar: linhas horizontais claras que passam rápido
    if (rw > 0.05) { const r = rng(3); for (let i = 0; i < 5; i++) { const y = ((r() * 1080 + t * 900 * (0.6 + r())) % 1180) - 50; s += `<rect x="-600" y="${f1(y)}" width="3120" height="${f1(3 + r() * 4)}" fill="#FFE8C8" opacity="${r3(0.12 * rw)}"/>`; } }
    const z = 1.25 - 0.22 * E.inOut(prog(t, t0, Q[1]));
    return QC(olhar(s, 1000, 560, z), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 1. "Por que é um Cordeiro que rompe os selos?"
  function scRompe(t) {
    const t0 = Q[1], lz = E.out(prog(t, T.cordeiro1 - 0.2, T.cordeiro1 + 0.5)), k = prog(t, T.rompe - 0.05, T.selos + 0.4);
    let s = ceuApoc(t, { cor: '#3A2A6A', nevoa: 0.45, estrelas: 0.6, seed: 91, luz: [960, 300, 800, 0.3] });
    s += `<g style="mix-blend-mode:screen">${brilho(1180, 420, 520, 0.3, 'jzGlowW')}</g>`;
    s += livroSelado(1180, 420, 0.95, t, { quebra: [0, k], brilho: 0.4 * lz });
    s += `<path d="M -700 860 C 200 840 1100 870 2620 850 L 2620 1600 L -700 1600 Z" fill="#241C2E" ${stk(6)}/>`;
    s += cordeiro(640, 860, 0.95, t, { luz: lz, marca: 1, olha: -0.4 });
    s += clarao(0.35 * pulso(t, T.rompe, 0.5), '#FFF6D8');
    const [cx, cy, z] = t < T.rompe - 0.2 ? cmv(t, t0, T.rompe - 0.2, [820, 620, 1.05], [880, 600, 1.15]) : cmv(t, T.rompe - 0.2, Q[2], [880, 600, 1.15], [960, 400, 1.7], EZ.snap);
    const [tx, ty] = tremor(t, T.rompe + 0.05, 8, 0.3);
    return QC(olhar(s, cx, cy, z, tx, ty), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 2a. "Porque ninguém mais foi achado digno."
  // O Cordeiro sozinho no meio, a luz cresce no "digno".
  function scDigno(t) {
    const t0 = Q[2], lz = 0.5 + 0.5 * E.out(prog(t, T.digno - 0.2, T.digno + 0.6));
    let s = ceuApoc(t, { cor: '#2A2A5A', nevoa: 0.5, estrelas: 0.7, seed: 92, luz: [960, 600, 700, 0.25 + 0.2 * lz] });
    s += `<path d="M -700 860 C 200 850 1100 870 2620 855 L 2620 1600 L -700 1600 Z" fill="#221A2C" ${stk(6)}/>`;
    s += cordeiro(960, 860, 1.15, t, { luz: lz, marca: 1, olha: 0 });
    const z = 1.0 + 0.12 * E.inOut(prog(t, t0, Q[3])) + empurra(t, T.digno, 0.04);
    return QC(olhar(s, 960, 600, z), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 2b. "E o céu canta o motivo:"
  // Os anciãos com as harpas, cantando (a boca abre e fecha), diante da luz do trono.
  function scCanta(t) {
    const t0 = Q[3], cn = E.out(prog(t, T.canta - 0.1, T.canta + 0.3));
    let s = ceuApoc(t, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 0.8, seed: 41 });
    s += tronoLuz(960, 300, 0.7, t, { mar: 0.8, arco: 0.8 });
    const r = rng(23);
    for (let j = 0; j < 9; j++) {
      const x = 300 + j * 165 + (r() - 0.5) * 20, y = 800 + Math.abs(j - 4) * 6, sc = 0.62, lado = x < 960 ? -1 : 1;
      s += harpa(x + lado * 70 * sc, y, 0.5 * sc, lado * -10) + figP(x, y, sc, ANCIAO(j), t, { olhar: -lado * 0.5, flip: lado > 0, boca: cn * (0.45 + 0.45 * Math.sin(t * 7 + j)) }) + coroinha(x, y - 286 * sc, sc * 0.95);
    }
    const z = 1.05 + 0.1 * E.inOut(prog(t, t0, Q[4]));
    return QC(olhar(s, 960, lerp(560, 500, prog(t, t0, Q[4])), z), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 2c. "ele foi morto e, com o próprio sangue,"
  // O Cordeiro de perto, a marca no pescoço na luz (sem sangue na tela).
  function scMarca(t) {
    const t0 = Q[4];
    let s = ceuApoc(t, { cor: '#2A2A5A', nevoa: 0.5, estrelas: 0.6, seed: 93, luz: [960, 500, 700, 0.35] });
    s += `<path d="M -700 860 C 200 850 1100 870 2620 855 L 2620 1600 L -700 1600 Z" fill="#221A2C" ${stk(6)}/>`;
    s += cordeiro(900, 860, 1.15, t, { luz: 0.9, marca: 1, olha: 0.3 });
    const [cx, cy, z] = cmv(t, t0, Q[5], [940, 620, 1.35], [1000, 560, 1.7]);
    return QC(olhar(s, cx, cy, z + empurra(t, T.morto, 0.04)), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 2d. "comprou gente de toda tribo, língua, povo e nação."
  // O Cordeiro na luz, no alto do morro; um grupo diferente entra a cada palavra; a câmera abre.
  function scNacoes(t) {
    const t0 = Q[5];
    let s = ceuApoc(t, { cor: '#3A3A6A', nevoa: 0.45, estrelas: 0.6, seed: 94, luz: [960, 520, 900, 0.35] });
    s += `<path d="M -700 640 C 300 600 700 560 960 560 C 1220 560 1620 600 2620 640 L 2620 1600 L -700 1600 Z" fill="#2E2638" ${stk(6)}/>`;
    s += cordeiro(960, 572, 0.62, t, { luz: 1, marca: 1, olha: 0 });
    const grupos = [[T.tribo, 380, 0], [T.lingua, 1540, 1], [T.povo, 700, 2], [T.nacao, 1220, 3]];
    grupos.forEach(([tw, gx, g]) => {
      const k = E.out(prog(t, tw - 0.1, tw + 0.35));
      if (k <= 0.01) return;
      const PAL = [['#B8483A', '#E0B84A'], ['#3A6A8E', '#E8E2D6'], ['#5A8A4A', '#C9744A'], ['#8A4A8A', '#F0C870']][g];
      const r = rng(30 + g);
      let gs = '';
      for (let j = 0; j < 6; j++) {
        const f = j < 3 ? 0 : 1, x = gx + (j % 3 - 1) * 110 + (f ? 55 : 0) + (r() - 0.5) * 20, y = f ? 760 : 700, sc = f ? 0.62 : 0.52;
        const c = { ...POVO(g * 7 + j), skin: PELE[(g * 2 + j) % 6], robe: j % 2 ? mix(PAL[0], '#E8E2D6', 0.35) : PAL[0], sash: PAL[1] };
        gs += figP(x, y, sc, c, t, { olhar: (960 - x) / 800, bracos: 0.3 + 0.25 * Math.sin(t * 3 + j), flip: x > 960 });
      }
      s += OP(k, `<g transform="translate(0 ${f1((1 - k) * 40)})">${gs}</g>`);
    });
    const [cx, cy, z] = cmv(t, t0, T.nacao + 0.4, [960, 500, 1.45], [960, 470, 1.0]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 3. "Os cavaleiros recebem tudo o que têm. O Cordeiro é quem abre."
  // Os cavaleiros pequenos no fundo, parados; o que cada um tem brilha no "recebem"; a câmera vem para o Cordeiro na
  // frente, ao lado do livro, e um selo abre no "abre".
  function scAbre(t) {
    const t0 = Q[6], br = pulso(t, T.recebem, 1.0), k = prog(t, T.abre - 0.05, T.abre + 0.5);
    let s = horizonte(t, 640, '#6A3A4A');
    const cav = [['branco', 'arco', true], ['vermelho', 'espada', false], ['preto', 'balanca', false], ['amarelo', null, false]];
    cav.forEach(([cor, item, coroa], i) => {
      const x = 1000 + i * 230;
      s += cavaleiro({ x, y: 640, s: 0.34, t, cor, item, coroa, sil: 0.35, rim: 'pnRimQ' });
      s += `<g style="mix-blend-mode:screen">${brilho(x + 30, 640 - 230 * 0.34 * 2.3, 80, 0.7 * br * E.out(prog(t, T.recebem - 0.1 + i * 0.12, T.recebem + 0.2 + i * 0.12)), 'jzGlowW')}</g>`;
    });
    s += `<path d="M -700 820 C 200 800 900 820 2620 810 L 2620 1600 L -700 1600 Z" fill="#1A141E" ${stk(6)}/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(560, 520, 360, 0.3, 'jzGlowW')}</g>` + livroSelado(560, 520, 0.6, t, { rompidos: 1, quebra: [1, k], brilho: 0.4 });
    s += cordeiro(400, 822, 0.85, t, { luz: E.out(prog(t, T.cordeiro3 - 0.2, T.cordeiro3 + 0.4)), marca: 1, olha: -0.3 });
    s += clarao(0.3 * pulso(t, T.abre + 0.1, 0.5), '#FFF6D8');
    const [cx, cy, z] = t < T.cordeiro3 - 0.25 ? cmv(t, t0, T.tudo + 0.3, [1300, 520, 1.7], [1330, 500, 1.85]) : t < T.abre - 0.1 ? cmv(t, T.cordeiro3 - 0.25, T.cordeiro3 + 0.5, [1330, 500, 1.85], [800, 600, 1.2], EZ.snap) : cmv(t, T.abre - 0.1, T.abre + 0.4, [800, 600, 1.2], [640, 540, 1.6], EZ.snap);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 4. "Se você ora há muito tempo e acha que ninguém está ouvindo, repara nesse capítulo."
  // De noite, alguém sentado orando, de mãos juntas e olhos fechados; no "ninguém", a testa franze; no "repara", abre os
  // olhos e olha para a janela.
  function quarto(t, o) {
    let s = salaHoje(t, { noite: 1 });
    if (o.fio) s += o.fio;
    const rp = o.rp || 0, tr = o.triste || 0;
    const B = sentado({ x: 960, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2, tilt: lerp(8, 0, rp),
      face: { look: L2([0, 0.8], [0.6, -0.5], rp), blink: rp > 0.4 ? piscar(t, 2) : 1, brow: [[-0.5 * tr, 0.5 * tr], [-0.5 * tr, 0.5 * tr]], curve: lerp(-0.1 - 0.2 * tr, 0.1, rp) },
      armL: { to: [-22, -262], hand: 'mitt', front: true }, armR: { to: [22, -262], hand: 'mitt', front: true } });
    return s + B.tudo;
  }
  function scOra(t) {
    const t0 = Q[7], tr = E.inOut(prog(t, T.ninguem - 0.1, T.ouvindo + 0.3)) * (1 - E.inOut(prog(t, T.repara - 0.1, T.repara + 0.5))), rp = E.inOut(prog(t, T.repara - 0.1, T.repara + 0.6));
    const s = quarto(t, { triste: tr, rp });
    const [cx, cy, z] = cmv(t, t0, T.repara, [1000, 560, 1.1], [980, 480, 1.6]);
    return QC(olhar(s, cx + 120 * rp, cy - 30 * rp, z), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 5. "O céu inteiro fica em silêncio. E o que sobe diante de Deus são as orações de todos os santos."
  // Por fora: a casa de noite com a janela acesa, tudo parado; no "sobe", um fio de luz dourado sai da janela e sobe até a
  // luz do trono no alto; nas "orações", brilha; em "todos os santos", outros fios sobem de outras janelas.
  function scFio(t) {
    const t0 = Q[8], k = E.inOut(prog(t, T.sobe - 0.1, T.deus + 0.3)), g = E.out(prog(t, T.oracoes - 0.1, T.oracoes + 0.5));
    let s = ceuApoc(t0, { cor: '#24245A', nevoa: 0.35, estrelas: 1, seed: 95 });
    s += tronoLuz(1380, 60, 0.42, t, { mar: 0, arco: 0.6, luz: 0.7 + 0.3 * g });
    s += montanhas(t0, { hora: 'noite', y: 760, alto: 0.8, seed: 23 });
    s += `<path d="M -700 780 C 200 760 1100 790 2620 770 L 2620 1600 L -700 1600 Z" fill="#1C1824" ${stk(6)}/>`;
    const outras = [[260, 760, 0.55], [1640, 770, 0.6], [1180, 750, 0.42], [1900, 760, 0.45], [-60, 770, 0.5]];
    outras.forEach(([x, y, sc], i) => { s += casa(x, y - 60 * sc, sc, 0.85); });
    s += casa(700, 700, 1.0, 1);
    s += fio(t, 700, 680, 1380, 60, k, g, 1);
    outras.forEach(([x, y, sc], i) => {
      const ki = E.inOut(prog(t, T.santos - 0.5 + i * 0.12, T.santos + 0.6 + i * 0.12));
      s += fio(t, x, y - 60 * sc, 1380, 60, ki, 0.5, i + 2);
    });
    const [cx, cy, z] = t < T.sobe ? cmv(t, t0, T.sobe, [760, 600, 1.45], [760, 590, 1.47]) : cmv(t, T.sobe, T.deus + 0.5, [760, 590, 1.47], [1060, 360, 1.15]);
    const z2 = z - 0.15 * E.inOut(prog(t, T.santos - 0.4, Q[9]));
    return QC(olhar(s, cx, cy + 60 * E.inOut(prog(t, T.santos - 0.4, Q[9])), Math.max(1, z2)), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 6a. "Se essa história falou com você, manda pra alguém que vive perguntando 'até quando'."
  // A pessoa no sofá, de noite, com o celular; no "manda", a bolha com o vídeo aparece (sem teclado, sem dedo digitando).
  function telaChat(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#EEF2F6"/><rect x="-64" y="-128" width="128" height="30" fill="#DDE5EE"/><circle cx="-46" cy="-113" r="9" fill="#9CB3C9"/><rect x="-32" y="-117" width="50" height="7" rx="3.5" fill="#7A8A9A"/>`;
    g += `<rect x="-56" y="-80" width="70" height="20" rx="8" fill="#FFFFFF"/><rect x="-50" y="-74" width="50" height="5" rx="2.5" fill="#C0C8D0"/>`;
    const k = E.out(prog(t, T.manda - 0.05, T.manda + 0.35));
    if (k > 0.01) {
      const y = lerp(60, -40, k);
      g += `<g opacity="${r3(k)}"><rect x="-10" y="${f1(y)}" width="66" height="76" rx="10" fill="${C.b500}"/><rect x="-4" y="${f1(y + 6)}" width="54" height="40" rx="5" fill="#2A2232"/>` +
        `<path d="M 16 ${f1(y + 16)} l 14 10 l -14 10 Z" fill="#FFFFFF"/><rect x="-4" y="${f1(y + 52)}" width="40" height="5" rx="2.5" fill="#FFFFFF" opacity="0.8"/><rect x="-4" y="${f1(y + 61)}" width="26" height="5" rx="2.5" fill="#FFFFFF" opacity="0.6"/></g>`;
      const v = prog(t, T.ate, T.ate + 0.2);
      g += `<path d="M 34 ${f1(y + 84)} l 4 4 l 7 -8 M 42 ${f1(y + 84)} l 4 4 l 7 -8" stroke="${v > 0.5 ? C.b500 : '#9AA4AE'}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="${r3(k)}"/>`;
    }
    return g;
  }
  function scManda(t) {
    const t0 = Q[9];
    let s = salaHoje(t, { noite: 1 });
    const B = sentado({ x: 960, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2, tilt: 6,
      face: { look: [0, 0.7], blink: piscar(t, 4), curve: 0.15 },
      armL: { to: [-56, -176], hand: 'mitt', front: true }, armR: { to: [56, -176], hand: 'mitt', front: true } });
    s += B.tudo;
    const px = 960, py = 840 - 176 - 50, ps = 0.55;
    s += celular(px, py, ps, telaChat(t), -4);
    s += [-1, 1].map((sd) => `<ellipse cx="${f1(px + sd * 50)}" cy="${f1(py + 40)}" rx="24" ry="36" fill="${HOJE.skin}" ${stk(5)}/>`).join('');
    s += `<g style="mix-blend-mode:screen">${brilho(px, py, 240, 0.35, 'pnLuzQ')}</g>`;
    const [cx, cy, z] = t < T.manda - 0.3 ? cmv(t, t0, T.manda - 0.3, [980, 540, 1.1], [970, 540, 1.2]) : cmv(t, T.manda - 0.3, T.manda + 0.3, [970, 540, 1.2], [px, py - 60, 1.75], EZ.snap);
    return QC(olhar(s, cx, cy, z + 0.04 * prog(t, T.manda, Q[10])), { vig: 1.4 });
  }
  // ---------------------------------------------------------------- 6b. "E se você quer ler a Bíblia todo dia, o PregaAI monta um plano de leitura sob medida pra você."
  // As duas mãos com o celular de perto: primeiro a Bíblia aberta e os dias da semana acendendo no "todo dia"; no "PregaAI",
  // o app abre e o plano vai marcando.
  function telaBiblia(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<g transform="translate(0 -30)"><path d="M 0 -30 C -20 -40 -44 -40 -54 -34 L -54 30 C -44 24 -20 24 0 34 Z" fill="#FFFFFF" stroke="${C.ink}" stroke-width="3"/><path d="M 0 -30 C 20 -40 44 -40 54 -34 L 54 30 C 44 24 20 24 0 34 Z" fill="#FFFFFF" stroke="${C.ink}" stroke-width="3"/>` +
      [-18, -6, 6].map((yy) => `<path d="M -44 ${yy} L -10 ${yy + 3} M 10 ${yy + 3} L 44 ${yy}" stroke="#B9B2A6" stroke-width="2.5"/>`).join('') + `</g>`;
    for (let i = 0; i < 7; i++) {
      const on = prog(t, T.todo + i * 0.1, T.todo + i * 0.1 + 0.15);
      g += `<circle cx="${-48 + i * 16}" cy="50" r="6" fill="${on > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2"/>`;
    }
    return g;
  }
  function scApp(t) {
    const t0 = Q[10], a = E.inOut(prog(t, T.pregaai - 0.3, T.pregaai + 0.1));
    let s = salaHoje(t, { noite: 1 });
    const tela = a < 0.5 ? telaBiblia(t) : telaApp(t, T.pregaai - 0.1);
    s += maoCelular(t, 960, 470, 1, tela);
    s += `<g style="mix-blend-mode:screen">${brilho(960, 470, 420, 0.25 + 0.2 * pulso(t, T.pregaai, 0.6), 'pnLuzQ')}</g>`;
    const z = 1.0 + 0.06 * E.inOut(prog(t, t0, Q[11])) + empurra(t, T.pregaai, 0.04);
    return QC(olhar(s, 960, 480, z), { vig: 1.35 });
  }

  const cenas = [
    { a: Q[0], b: Q[1], f: scVolta, ref: null, cut: true },
    { a: Q[1], b: Q[2], f: scRompe, ref: null, cut: true },
    { a: Q[2], b: Q[3], f: scDigno, ref: [[seg(L(2)), 'Apocalipse 5:9']], cut: true },
    { a: Q[3], b: Q[4], f: scCanta, ref: null, cut: true },
    { a: Q[4], b: Q[5], f: scMarca, ref: null, cut: true },
    { a: Q[5], b: Q[6], f: scNacoes, ref: null, cut: true },
    { a: Q[6], b: Q[7], f: scAbre, ref: null, cut: true },
    { a: Q[7], b: Q[8], f: scOra, ref: null, cut: true },
    { a: Q[8], b: Q[9], f: scFio, ref: null, cut: true },
    { a: Q[9], b: Q[10], f: scManda, ref: null, cut: true },
    { a: Q[10], b: Q[11], f: scApp, ref: null, cut: true },
  ];
  const som = [
    // 0. rebobinar
    [T.volta - 0.2, 'whoosh2', 0.35], [T.volta, 'vento_a', 0.2, 1.2],
    // 1. o selo rompe
    [T.cordeiro1 - 0.2, 'ceu_abre', 0.25], [T.rompe, 'carimbo', 0.4], [T.rompe + 0.1, 'vidro', 0.25],
    // 2. digno, o céu canta, a marca, as nações
    [T.digno, 'sino_grave', 0.3], [Q[3] - 0.05, 'whoosh2', 0.25], [T.canta, 'ceu_abre', 0.3], [T.ele, 'sino_grave', 0.25],
    [T.tribo, 'multidao', 0.22, T.nacao + 1 - T.tribo], [T.tribo, 'tambor', 0.25], [T.lingua, 'tambor', 0.25], [T.povo, 'tambor', 0.25], [T.nacao, 'tambor', 0.35],
    // 3. os cavaleiros recebem; o Cordeiro abre
    [T.recebem, 'tinido_a', 0.25], [T.cordeiro3 - 0.25, 'whoosh2', 0.3], [T.abre, 'carimbo', 0.4], [T.abre + 0.1, 'ceu_abre', 0.25],
    // 4. o quarto de noite
    [Q[7], 'grilos', 0.12, Q[8] - Q[7]],
    // 5. o fio de luz sobe
    [T.sobe - 0.1, 'riser', 0.25], [T.deus, 'sino_grave', 0.3], [T.santos, 'ceu_abre', 0.3],
    // 6. a bolha e o app
    [T.manda, 'notificacao', 0.35], [T.pregaai, 'toque', 0.3],
  ];
  return { cenas, som };
})();
