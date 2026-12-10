// Bloco 5: a terceira coisa, as portas (parte 5 do roteiro, frases 31 a 37), de LIMITES[4] a LIMITES[5].
// O cartão "AS PORTAS"; a cidade vista de cima, as doze portas acendendo três de cada lado; uma porta de perto com o
// nome gravado; o arco de uma pérola só com uma pessoa pequena embaixo (a câmera afasta para mostrar o tamanho); gente
// entrando e saindo pela porta aberta; o céu de fora escurece e a luz da cidade empurra a noite; o sol e a lua somem, a
// cidade brilha sozinha e, em "candeia", a chama de uma lamparina.
const BLOCO_5 = (() => {
  const T0 = LIMITES[4], T1 = LIMITES[5];
  const T = {
    doze: pw(32, 'doze'), portas32: pw(32, 'portas'), tres: pw(32, 'três'), lado: pw(32, 'lado'),
    nomes: pw(33, 'nomes'), tribos: pw(33, 'tribos'), israel: pw(33, 'israel'),
    unica: pw(34, 'única'), perola: pw(34, 'pérola'),
    nunca: pw(35, 'nunca'), fechar: pw(35, 'fechar'),
    nao36: pw(36, 'não'), noite: pw(36, 'noite'),
    sol: pw(37, 'sol'), lua: pw(37, 'lua'), gloria: pw(37, 'glória'), ilumina: pw(37, 'ilumina'), cordeiro: pw(37, 'cordeiro'), candeia: pw(37, 'candeia'),
  };
  const C = [T0, at(32), at(33), at(34), at(35), at(36), at(37), T.cordeiro - 0.35, T1];

  // ---------------------------------------------------------------- 31. o cartão
  const scCartao = (t) => coisa(t, at(31), 3, 'AS PORTAS');

  // ---------------------------------------------------------------- 32. a cidade de cima: três portas de cada lado
  // "Doze portas, três de cada lado." A planta quadrada: o ouro da cidade por dentro, a muralha de jaspe em volta, a terra
  // nova lá fora; as portas de pérola acendem três de cada vez, um lado depois do outro; a planta gira de leve.
  const LADO_T = () => [T.doze, T.portas32, T.tres, T.lado];
  function planta(t) {
    const Lp = 560, h = Lp / 2, cx = 960, cy = 440;
    let g = `<rect x="-800" y="-900" width="3520" height="2900" fill="#7FAE5E"/>`;
    const r = rng(41);
    for (let i = 0; i < 60; i++) { const x = -600 + r() * 3100, y = -500 + r() * 2000; g += `<path d="M ${f1(x)} ${f1(y)} q 6 -10 12 0" fill="none" stroke="#5E8A44" stroke-width="4" stroke-linecap="round"/>`; }
    g += `<circle cx="${cx}" cy="${cy}" r="900" fill="url(#njLuz)" opacity="0.75"/>`;
    // o ouro de dentro, com as ruas de luz
    g += `<rect x="${cx - h}" y="${cy - h}" width="${Lp}" height="${Lp}" fill="url(#njOuro)"/>`;
    for (let i = 1; i < 6; i++) g += `<line x1="${f1(cx - h + (Lp * i) / 6)}" y1="${cy - h}" x2="${f1(cx - h + (Lp * i) / 6)}" y2="${cy + h}" stroke="#FFF6D0" stroke-width="5" opacity="0.6"/><line x1="${cx - h}" y1="${f1(cy - h + (Lp * i) / 6)}" x2="${cx + h}" y2="${f1(cy - h + (Lp * i) / 6)}" stroke="#FFF6D0" stroke-width="5" opacity="0.6"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="220" fill="url(#njLuz)" opacity="${r3(0.8 + 0.1 * Math.sin(t * 2))}"/>`;
    // a muralha
    g += `<rect x="${cx - h}" y="${cy - h}" width="${Lp}" height="${Lp}" fill="none" stroke="${OL}" stroke-width="62"/><rect x="${cx - h}" y="${cy - h}" width="${Lp}" height="${Lp}" fill="none" stroke="#BFE2CC" stroke-width="48"/>`;
    g += `<rect x="${cx - h - 24}" y="${cy - h - 24}" width="${Lp + 48}" height="${Lp + 48}" fill="none" stroke="#8CC2A8" stroke-width="5"/>`;
    // as portas: lado k (0 cima, 1 direita, 2 baixo, 3 esquerda), três por lado
    LADO_T().forEach((tl, k) => {
      [0.25, 0.5, 0.75].forEach((u, j) => {
        const ta = tl + j * 0.09, ac = E.out(prog(t, ta, ta + 0.3)), bate = pulso(t, ta, 0.45);
        const along = -h + Lp * u;
        const [x, y] = [[cx + along, cy - h], [cx + h, cy + along], [cx - along, cy + h], [cx - h, cy - along]][k];
        const rot = [0, 90, 180, 270][k];
        if (ac > 0.01) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(70 + 40 * bate)}" fill="url(#njLuz)" opacity="${r3(0.9 * ac)}"/>`;
        g += G(x, y, 1 + 0.25 * bate, `<ellipse cx="0" cy="0" rx="38" ry="24" fill="url(#njPerola)" ${stk(5)}/><ellipse cx="0" cy="0" rx="20" ry="11" fill="${ac > 0.5 ? '#FFF8D8' : '#E8E2EC'}"/>`, rot);
      });
    });
    return g;
  }
  function scPlanta(t) {
    const t0 = C[1], rot = lerp(-10, 3, E.inOut(prog(t, t0, C[2]))), z = lerp(1.18, 0.98, E.out(prog(t, t0, C[2])));
    const s = `<g transform="rotate(${f1(rot)} 960 440)">${planta(t)}</g>`;
    return NJ(olhar(s, 960, 470, z), { vig: 0.9 });
  }

  // a muralha de jaspe continua para cima, atrás da porta (a portaPerola desenha 1000 * s acima do chão)
  const muroAlto = (py, ps) => `<rect x="-800" y="-900" width="3520" height="${f1(py - 1000 * ps + 905)}" fill="#E4F4EA"/>` + [1, 2, 3].map((j) => `<line x1="-800" y1="${f1(py - 1000 * ps - j * 200 * ps)}" x2="2720" y2="${f1(py - 1000 * ps - j * 200 * ps)}" stroke="#7FB89C" stroke-width="4" opacity="0.5"/>`).join('');

  // ---------------------------------------------------------------- 33. o nome gravado na porta
  // "Nelas, os nomes das doze tribos de Israel." Uma porta de perto; a faixa no alto ganha o nome gravado entre "nomes" e
  // "Israel"; a câmera sobe até a faixa.
  function scNome(t) {
    const t0 = C[2], nm = E.inOut(prog(t, T.nomes, T.israel + 0.3)), sobe = E.inOut(prog(t, t0, T.tribos));
    let s = muroAlto(1080, 0.92) + portaPerola(960, 1080, 0.92, t, { nome: nm });
    if (nm > 0.05) s += `<g style="mix-blend-mode:screen">${brilho(960, 418, 260, 0.35 * nm * (0.8 + 0.2 * Math.sin(t * 5)), 'jzGlowW')}</g>`;
    const z = lerp(0.98, 1.4, sobe) + 0.03 * prog(t, T.tribos, C[3]);
    return NJ(olhar(s, 960, lerp(600, 440, sobe), z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 34. uma pérola só: o tamanho
  // "E cada porta era feita de uma única pérola." Começa perto de uma pessoa pequena andando embaixo do arco; a câmera
  // afasta até o arco inteiro aparecer; em "pérola" o nácar corre e brilha.
  function scPerola(t) {
    const t0 = C[3], af = E.inOut(prog(t, t0 + 0.15, T.perola + 0.2)), bate = pulso(t, T.perola, 0.6);
    let s = muroAlto(800, 1.0);
    s += portaPerola(960, 800, 1.0, t, { luz: 1 + 0.35 * bate });
    s += `<rect x="-800" y="800" width="3520" height="800" fill="url(#njRua)"/><line x1="-800" y1="800" x2="2720" y2="800" ${stk(6)}/>`;
    s += `<path d="M 755 800 L 1165 800 L 1500 1500 L 420 1500 Z" fill="#FFF6D0" opacity="0.35"/>`;
    const px = lerp(870, 1050, prog(t, t0, C[4]));
    s += fig({ x: px, y: 800, s: 0.2, c: POVO(2), t, walk: t * 6.5, noShadow: true }).tudo;
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(960, 470, 520, 0.45 * bate, 'jzGlowW')}</g>`;
    const z = lerp(2.0, 0.84, af), cx = lerp(px, 960, af), cy = lerp(735, 520, af);
    return NJ(olhar(s, cx, cy, z), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 35. as portas nunca vão se fechar
  // "Essas portas nunca vão se fechar." A porta aberta, a luz de dentro; gente entrando (de costas, sumindo na luz) e
  // saindo (de frente, vindo para cá); em "nunca" a luz bate.
  function portaGente(t, t0, o = {}) {
    const px = o.x ?? 960, py = o.y ?? 790, ps = o.s ?? 0.85, bate = o.bate || 0;
    let s = muroAlto(py, ps);
    s += portaPerola(px, py, ps, t, { luz: 1 + 0.4 * bate });
    s += `<rect x="-800" y="${py}" width="3520" height="900" fill="url(#njRua)"/><line x1="-800" y1="${py}" x2="2720" y2="${py}" ${stk(6)}/>`;
    s += `<path d="M ${px - 175 * ps / 0.85} ${py} L ${px + 175 * ps / 0.85} ${py} L ${px + 640} 1500 L ${px - 640} 1500 Z" fill="#FFF6D0" opacity="0.4"/>`;
    const gente = [];
    for (let i = 0; i < 4; i++) {
      // entrando: da esquerda da frente até a passagem, de costas
      const pe = ((t - t0) * 0.2 + i / 4) % 1, xe = lerp(px - 760, px - 30 + i * 18, pe), ye = lerp(py + 100, py + 4, pe), se = lerp(0.34, 0.22, pe);
      const ope = clamp((1 - pe) * 6) * clamp(pe * 8);
      gente.push([ye, OP(ope, costas({ x: xe, y: ye, s: se, c: POVO(i * 2 + 1), t: t + i, walk: t * 7 + i, noShadow: true }).tudo)]);
      // saindo: da passagem para a direita da frente, de frente
      const ps_ = ((t - t0) * 0.2 + i / 4 + 0.12) % 1, xs = lerp(px + 30 - i * 18, px + 780, ps_), ys = lerp(py + 4, py + 100, ps_), ss = lerp(0.22, 0.34, ps_);
      const ops = clamp(ps_ * 6) * clamp((1 - ps_) * 8);
      gente.push([ys, OP(ops, fig({ x: xs, y: ys, s: ss, c: POVO(i * 2 + 4), t: t + i, walk: t * 7 + i + 1, noShadow: true, face: { curve: 0.4, look: [0.3, 0] } }).tudo)]);
    }
    gente.sort((a, b) => a[0] - b[0]).forEach(([, g]) => (s += g));
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(px, py - 300, 520, 0.4 * bate, 'jzGlowW')}</g>`;
    return s;
  }
  function scAberta(t) {
    const t0 = C[4], s = portaGente(t, t0 - 3, { bate: pulso(t, T.nunca, 0.7) });
    const z = lerp(0.9, 1.04, E.inOut(prog(t, t0, C[5])));
    return NJ(olhar(s, 960, 560, z), { vig: 0.85 });
  }

  // ---------------------------------------------------------------- 36. ali não vai ter noite
  // "Porque ali não vai ter noite." Fora da cidade o céu passa de dia a fim de tarde e a noite; a cidade continua
  // acesa e, em "noite", a luz dela empurra o escuro para longe.
  function scNoite(t) {
    const t0 = C[5], n = E.inOut(prog(t, t0, T.noite)), empurraLuz = E.out(prog(t, T.noite - 0.1, C[6] + 0.3));
    let s = ceu('dia', t, { nuvens: false });
    s += OP(clamp(n * 2) * (1 - clamp(n * 2 - 1)), ceu('tarde', t, { sol: false }));
    s += OP(clamp(n * 2 - 1), ceu('noite', t, { lua: false, estrelas: 1, yMax: 700 }));
    s += montanhas(t, { y: 880, hora: 'dia', alto: 0.5, seed: 23 });
    // o escuro da noite por cima de tudo (menos da cidade), aberto pela luz dela
    s += tinta('#1A2244', 0.75 * n);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="560" r="${f1(lerp(520, 1500, empurraLuz))}" fill="url(#njLuz)" opacity="${r3(0.55 + 0.35 * n)}"/></g>`;
    s += cidade(960, 820, 480, t, { brilho: 1 + 0.3 * n, portas: 1, grade: 0.6 });
    s += ciscos(t, -100, -100, 2100, 1100, 16, 21, '#FFE6A0');
    const z = lerp(1.12, 0.96, E.inOut(prog(t, t0, C[6])));
    return NJ(olhar(s, 960, 540, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 37a. sem sol nem lua: a glória de Deus ilumina
  // "A cidade não precisa de sol nem de lua: a glória de Deus ilumina a cidade," O sol à esquerda e a lua à direita;
  // em "sol" o sol se apaga, em "lua" a lua se apaga; em "glória" a cidade acende sozinha e a luz enche o quadro.
  function scSolLua(t) {
    const t0 = C[6], sa = E.inOut(prog(t, T.sol - 0.05, T.sol + 0.45)), la = E.inOut(prog(t, T.lua - 0.05, T.lua + 0.45)), gl = E.inOut(prog(t, T.gloria - 0.1, T.ilumina + 0.4));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#2A2C4E"/>`;
    s += OP(1 - gl, `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#jzSkyGold)" opacity="0.35"/>`);
    s += OP(gl, `<rect x="-800" y="-900" width="3520" height="2900" fill="url(#njGloria)"/>`);
    s += montanhas(t, { y: 900, hora: gl > 0.5 ? 'dia' : 'tarde', alto: 0.45, seed: 37 });
    s += tinta('#2A2C4E', 0.45 * (1 - gl));
    // o sol e a lua apagando
    s += OP(1 - sa, `<circle cx="360" cy="260" r="230" fill="url(#jzGlowW)" opacity="0.7"/><circle cx="360" cy="260" r="${f1(84 * (1 - 0.4 * sa))}" fill="#FFE07A" ${stk(6)}/>`);
    s += OP(1 - la, luaCheia(1560, 250, 70 * (1 - 0.4 * la)));
    s += raiosLuz(t, 960, 380, 0.9 * gl, 5.5, 15, 1500);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="560" r="${f1(600 + 700 * gl)}" fill="url(#njLuz)" opacity="${r3(0.5 + 0.45 * gl)}"/></g>`;
    s += cidade(960, 820, 480, t, { brilho: 0.8 + 0.6 * gl, portas: 1, grade: 0.5 + 0.4 * gl });
    const z = lerp(0.96, 1.08, E.inOut(prog(t, t0, C[7])));
    return NJ(olhar(s, 960, 540, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 37b. o Cordeiro é a sua candeia
  // "e o Cordeiro é a sua candeia." A luz da cidade de perto, quente; no meio, uma lamparina acesa; em "candeia" a chama
  // sobe e a luz dela se junta à da cidade.
  function scCandeia(t) {
    const t0 = C[7], ap = E.out(prog(t, t0, t0 + 0.5)), bate = pulso(t, T.candeia, 0.8);
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#C98A4A"/>`;
    s += raiosLuz(t, 1120, 420, 0.6, 6, 15, 1400);
    s += `<circle cx="1120" cy="520" r="${f1(820 + 200 * bate)}" fill="url(#njLuz)" opacity="0.85"/>`;
    s += `<rect x="-800" y="760" width="3520" height="800" fill="url(#njRua)"/><line x1="-800" y1="760" x2="2720" y2="760" ${stk(6)}/>`;
    s += OP(ap, lamparina(940, 750, 2.4 + 0.1 * bate, t));
    s += `<g style="mix-blend-mode:screen">${brilho(1110, 520, 300 + 260 * bate, 0.45 + 0.4 * bate, 'jzGlow')}</g>`;
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, T1))) + empurra(t, T.candeia, 0.04);
    return NJ(olhar(s, 1060, 560, z), { vig: 1.1 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: null, cut: true },
    { a: C[1], b: C[2], f: scPlanta, ref: [[seg(32), 'Apocalipse 21:13']], cut: true },
    { a: C[2], b: C[3], f: scNome, ref: [[seg(33), 'Apocalipse 21:12']], cut: true },
    { a: C[3], b: C[4], f: scPerola, ref: [[seg(34), 'Apocalipse 21:21']], cut: true },
    { a: C[4], b: C[5], f: scAberta, ref: [[seg(35), 'Apocalipse 21:25']], cut: true },
    { a: C[5], b: C[6], f: scNoite, ref: null, cut: true },
    { a: C[6], b: C[7], f: scSolLua, ref: [[seg(37), 'Apocalipse 21:23']], cut: true },
    { a: C[7], b: C[8], f: scCandeia, ref: null, cut: true },
  ];
  const som = [
    // 31. o cartão
    [C[0] - 0.1, 'whoosh2', 0.35], [C[0] + 0.3, 'marca', 0.55], [C[0] + 0.3, 'tambor', 0.4],
    // 32. as portas acendendo, três de cada lado
    [C[1] - 0.1, 'whoosh2', 0.35], ...LADO_T().map((tl) => [tl, 'toque', 0.42]), [T.lado + 0.3, 'tinido_a', 0.3],
    // 33. o nome gravado
    [C[2] - 0.1, 'whoosh2', 0.3], [T.nomes, 'escrita', 0.4], [T.israel, 'carimbo', 0.3],
    // 34. a pérola
    [C[3] + 0.1, 'passos_b', 0.22], [C[3] + 0.6, 'passos_b', 0.22], [T.unica - 0.3, 'whoosh2', 0.3], [T.perola, 'tinido_a', 0.45], [T.perola + 0.05, 'sino_grave', 0.3],
    // 35. gente entrando e saindo
    [C[4], 'multidao', 0.16, C[5] - C[4]], [C[4] + 0.2, 'passos_b', 0.25], [C[4] + 0.9, 'passos_b', 0.25], [T.nunca, 'ceu_abre', 0.3],
    // 36. a noite que não vem
    [C[5], 'brisa', 0.2, C[6] - C[5]], [T.noite, 'ceu_abre', 0.45],
    // 37. sem sol nem lua; a glória; a candeia
    [T.sol, 'sugada', 0.3], [T.lua, 'sugada', 0.3], [T.gloria - 0.1, 'riser', 0.35], [T.ilumina, 'ceu_abre', 0.4],
    [C[7] - 0.1, 'whoosh2', 0.3], [C[7] + 0.1, 'tocha', 0.3, T1 - C[7]], [T.candeia, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();
