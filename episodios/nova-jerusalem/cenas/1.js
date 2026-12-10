// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 10), de LIMITES[0] = 0 a LIMITES[1].
// A imagem faz o que a voz diz, frase a frase (leitura 33): o boneco sentado numa nuvem com a harpa (a imagem que muita
// gente faz); a nuvem se desfaz; a cidade desce do céu; a câmera afasta e a régua sobe até 2.200 km; empurrão até uma
// porta de pérola; João velho escrevendo em Patmos; a rua de ouro com o centro vazio (o contorno de um templo aparece e
// some); as três medidas iguais na cidade; o véu de uma sala onde só um homem entra, uma vez por ano; a cidade ao longe.
// Texto do gancho (ganchoTxt) do quadro 0 até o fim da 2ª frase.
// Fica fora do IIFE só o que o tempos_som.cjs lê.
const T_PEROLA = () => pw(4, 'pérola');                              // o impacto da abertura
const T_SILENCIO = () => seg(5) + 2.2;                               // a música cai antes de "Não vi templo algum"
const T_FIM1 = () => fim(10) + 0.14;

const BLOCO_1 = (() => {
  const T = {
    ceu: pw(0, 'céu'), nao: pw(1, 'não'), nuvem: pw(1, 'nuvem'),
    cidade: pw(2, 'cidade'), descendo: pw(2, 'descendo'),
    dois: pw(3, 'dois'), altura: pw(3, 'altura'),
    porta: pw(4, 'porta'), perola: T_PEROLA(),
    homem: pw(5, 'homem'), escreveu: pw(5, 'escreveu'), naovi: pw(5, 'não'), templo5: pw(5, 'templo'),
    sem: pw(6, 'sem'), templo6: pw(6, 'templo'),
    detalhe: pw(7, 'detalhe'), medidas7: pw(7, 'medidas'),
    comp: pw(8, 'comprimento'), larg: pw(8, 'largura'), alt: pw(8, 'altura'), iguais: pw(8, 'iguais'), como: pw(8, 'como'), so: pw(8, 'só'), entrar: pw(8, 'entrar'),
    vez: pw(9, 'vez'), ano: pw(9, 'ano'),
    fim10: pw(10, 'fim'), entender: pw(10, 'entender'), templo10: pw(10, 'templo'),
  };
  const C = [0, at(2), at(3), at(4), at(5), at(6), at(7), at(8), T.como - 0.12, at(9), at(10), LIMITES[1]];

  // ---------------------------------------------------------------- 0-1. a nuvem com o boneco e a harpa, que se desfaz
  // "Como vai ser o céu? A Bíblia não promete eternidade numa nuvem." O boneco balança os pés, olha em volta, dedilha a
  // harpa; em "não" a nuvem começa a se desfazer e o boneco some junto, como névoa; a câmera sobe para o céu aberto.
  function scNuvem(t) {
    const d = E.inOut(prog(t, T.nao, fim(1) + 0.05)), sobe = E.inOut(prog(t, T.nuvem - 0.3, C[1]));
    let s = ceuDia(t, { raios: 0.35 + 0.5 * sobe, rx: 1200, ry: -500 });
    const by = 690 + Math.sin(t * 1.1) * 8;
    s += nuvemG(960, by + 70, 0.86, t, { desfaz: d, seed: 4 });
    // o boneco sentado na nuvem, balançando os pés, com a harpa do lado; dedilha em "céu"
    if (d < 0.98) {
      const ded = Math.sin(t * 9) * 10 * clamp(prog(t, T.ceu - 0.4, T.ceu) * (1 - prog(t, T.nao, T.nao + 0.4)));
      const B = sentado({ x: 880, y: by + 20, s: 0.7, c: HOJE, t, k: 1, bob: Math.sin(t * 2.2) * 3,
        face: { look: [lerp(0.5, -0.2, prog(t, 0.2, 0.9)), -0.3], curve: 0.4, blink: piscar(t, 2) },
        armR: { to: [190 + ded, -190], hand: 'mitt', front: true }, armL: { to: [-118, -150], hand: 'mitt' } });
      const pe = Math.sin(t * 4.2) * 10;
      s += OP(1 - d, harpa(1150, by + 26, 0.7, 8) + B.tudo);
    }
    s += ciscos(t, -100, -100, 2100, 900, 14, 5, '#FFFFFF');
    const z = lerp(1.18, 1.06, E.out(prog(t, 0, T.nao))), cy = lerp(600, 360, sobe);
    return NJ(olhar(s, 960, cy, z + 0.04 * Math.sin(t * 0.7)) + ganchoTxt(t, 'SE NÃO É NUMA NUVEM,|COMO VAI SER O CÉU?', T.ceu, fim(1)), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 2. a cidade descendo do céu
  // A luz abre as nuvens no alto e a cidade desce, dourada, devagar; a câmera acompanha a descida.
  function scDesce(t) {
    const t0 = C[1], k = E.inOut(prog(t, t0 - 0.1, C[2] + 0.6)), abre = E.out(prog(t, t0, T.cidade + 0.2));
    let s = ceuDia(t, { raios: 0.5 + 0.5 * abre, rx: 960, ry: -500, abre: 0.6 + 0.6 * abre });
    // as nuvens que abrem dos dois lados
    s += cloud(lerp(560, -200, abre), -60, 2.4) + cloud(lerp(1180, 1900, abre), -20, 2.2);
    s += `<circle cx="960" cy="-200" r="${f1(700 + 300 * abre)}" fill="url(#njLuz)" opacity="${r3(0.7 * abre)}"/>`;
    const cyC = lerp(-260, 820, k);
    s += cidade(960, cyC, 640, t, { brilho: 1, portas: 1, grade: 0.6 });
    // a parte de baixo da cidade sai de uma névoa clara
    s += `<rect x="-600" y="${f1(cyC - 20)}" width="3120" height="140" fill="#FFFFFF" opacity="0.25" filter="url(#njBlur)"/>`;
    s += ciscos(t, -100, -100, 2100, 1100, 22, 9, '#FFF2C0');
    const z = 0.9 + 0.06 * prog(t, t0, C[2]), cy = lerp(360, 560, k);
    return NJ(olhar(s, 960, cy, z), { vig: 0.75 });
  }

  // ---------------------------------------------------------------- 3. o tamanho: a câmera afasta e a régua sobe
  // "Com dois mil e duzentos quilômetros de altura." A cidade pousa sobre a linha do horizonte (os montes da terra, bem
  // pequenos embaixo); a câmera afasta rápido; uma régua fina sobe do chão até o topo; o rótulo aparece em "altura".
  function scAltura(t) {
    const t0 = C[2], af = E.out(prog(t, t0, t0 + 0.7)), rg = E.inOut(prog(t, T.dois, T.altura + 0.25));
    let s = ceuDia(t, { raios: 0.7, rx: 960, ry: -900, nuvens: false });
    s += cloud(-200 + t * 6, 300, 0.7) + cloud(1700 - t * 5, 520, 0.5);
    // a terra embaixo: montes pequenos
    s += montanhas(t, { y: 980, hora: 'dia', alto: 0.35, seed: 12 });
    s += cidade(960, 960, 860, t, { brilho: 1, portas: 1 });
    s += regua(300, 960, 100, rg, '2.200 KM', { fs: 96 });
    const z = lerp(1.6, 0.9, af) - 0.02 * prog(t, t0 + 0.7, C[3]), cy = lerp(780, 520, af);
    const [sx, sy] = tremor(t, T.altura + 0.2, 6, 0.3);
    return NJ(olhar(s, 960, cy, z, sx, sy), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 4. a porta de pérola
  // "Cada porta, uma pérola só." Empurrão rápido até uma porta; o nácar corre; em "pérola" o brilho bate.
  function scPorta(t) {
    const t0 = C[3], vai = E.inOut(prog(t, t0 - 0.05, t0 + 0.55)), bate = pulso(t, T.perola, 0.6);
    let s = portaPerola(960, 1020, 1.05, t, { luz: 1 + 0.4 * bate });
    s += ciscos(t, 200, 0, 1500, 1000, 18, 4, '#FFFFFF');
    if (bate > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="560" r="${f1(300 + 300 * bate)}" fill="url(#njLuz)" opacity="${r3(0.7 * bate)}"/></g>`;
    const z = lerp(0.55, 1.0, vai) + empurra(t, T.perola, 0.06), [sx, sy] = tremor(t, T.perola, 5, 0.3);
    return NJ(olhar(s, 960, lerp(400, 560, vai), z, sx, sy), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 5. João em Patmos, escrevendo
  // "E o homem que viu tudo escreveu uma frase estranha: 'Não vi templo algum na cidade.'" João velho, sentado numa
  // pedra na ilha, o mar atrás, escreve num rolo à luz de uma lamparina; em "Não vi templo" ele para e olha para cima.
  function scJoao(t) {
    const t0 = C[4], para = E.inOut(prog(t, T.naovi - 0.3, T.naovi + 0.3)), esc = (1 - para) * Math.sin(t * 7) * 8;
    let s = patmos(t, { solY: 520, solX: 1560 });
    s += tinta('#3A3060', 0.25);
    s += lamparina(1270, 760, 0.85, t);
    const J = sentado({ x: 900, y: 800, s: 0.95, c: JOAO_V, t, k: 1, bob: resp(t) * 2,
      face: { look: para > 0.5 ? [0.2, -0.85] : [0.55, 0.75], lid: 0.25 * (1 - para), brow: para > 0.5 ? [[-0.2, 0.4], [-0.2, 0.4]] : [[0, 0], [0, 0]], blink: piscar(t, 3), curve: 0 },
      armR: { to: [170 + esc, -130 + esc * 0.3], hand: 'mitt', front: true, prop: (x, y) => pena(x + 6, y - 6, 0.5, -20) },
      armL: { to: [70, -120], hand: 'mitt', front: true } });
    s += J.tudo + rolo(1040, 690, 0.62, clamp(prog(t, t0, T.naovi + 0.8)), 6);
    s += `<g style="mix-blend-mode:screen">${brilho(1150, 640, 320, 0.4 + 0.05 * Math.sin(t * 9), 'jzGlow')}</g>`;
    const z = lerp(1.05, 1.22, E.inOut(prog(t, t0, C[5]))), cx = lerp(1000, 960, prog(t, t0, C[5]));
    return NJ(olhar(s, cx, lerp(600, 520, E.inOut(prog(t, t0, C[5]))), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 6. a cidade sem templo
  // "Uma cidade de Deus sem templo." A rua de ouro de dentro; no centro, o contorno tracejado de um templo aparece em
  // "Deus" e se desfaz em "sem templo": no lugar dele, só a luz.
  function temploFantasma(x, y, s, op) {
    if (op <= 0.01) return '';
    let g = `<path d="M -260 0 L -260 -300 L 0 -440 L 260 -300 L 260 0 Z M -200 0 L -200 -290 M -100 0 L -100 -290 M 0 0 L 0 -290 M 100 0 L 100 -290 M 200 0 L 200 -290 M -290 -300 L 290 -300" fill="none" stroke="#7A5A20" stroke-width="10" stroke-dasharray="26 18" stroke-linecap="round" stroke-linejoin="round"/>`;
    return OP(op, G(x, y, s, g));
  }
  function scSemTemplo(t) {
    const t0 = C[5], ap = E.out(prog(t, t0 + 0.1, t0 + 0.6)), some = E.inOut(prog(t, T.sem, T.templo6 + 0.3));
    let s = ruaOuro(t, { vazio: some, portas: true });
    s += temploFantasma(960, 470, 0.75 + 0.15 * some, ap * (1 - some));
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, C[6])));
    return NJ(olhar(s, 960, 470, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 7-8a. as medidas iguais
  // "E tem um detalhe nas medidas dela que quase ninguém percebe." A cidade de perto, as bordas acendendo devagar.
  // "Ela tem comprimento, largura e altura iguais," uma seta por palavra, as três do mesmo tamanho.
  function bordas(cx, base, L, k) {
    if (k <= 0.01) return '';
    const x0 = cx - L / 2, x1 = cx + L / 2, y1 = base - L, dx = L * 0.34, dy = -L * 0.22;
    const d = `M ${x0} ${base} L ${x1} ${base} L ${x1 + dx} ${base + dy} L ${x1 + dx} ${y1 + dy} L ${x0 + dx} ${y1 + dy} L ${x0} ${y1} Z M ${x1} ${base} L ${x1} ${y1} L ${x0} ${y1} M ${x1} ${y1} L ${x1 + dx} ${y1 + dy}`;
    return `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${r3(1 - k)}" opacity="0.9"/>`;
  }
  function scMedidas(t) {
    const t0 = C[6];
    let s = ceuDia(t, { raios: 0.5, rx: 960, ry: -800, nuvens: false }) + cloud(-100 + t * 8, 200, 0.8) + cloud(1600 - t * 6, 120, 0.6);
    s += cidade(900, 790, 560, t, { brilho: 0.9, portas: 1, grade: 0.4 });
    s += bordas(900, 790, 560, E.inOut(prog(t, T.detalhe, T.medidas7 + 1.2)));
    // as três setas, uma por palavra (o rótulo "=" vem em "iguais")
    const L = 560, x0 = 900 - L / 2, x1 = 900 + L / 2, base = 790, y1 = base - L, dx = L * 0.34, dy = -L * 0.22, off = 40;
    const ig = pop(t, T.iguais, 0.35);
    s += medida([x0, base + off], [x1, base + off], prog(t, T.comp - 0.1, T.comp + 0.45), '', {});
    s += medida([x1 + dx + off, base + dy], [x1 + dx + off, y1 + dy], prog(t, T.alt - 0.1, T.alt + 0.45), '', {});
    s += medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], prog(t, T.larg - 0.1, T.larg + 0.45), '', {});
    // em "iguais" as três setas acendem juntas em ouro
    if (ig > 0.01) { const cor = '#FFD84A'; s += OP(clamp(ig), medida([x0, base + off], [x1, base + off], 1, '', { cor }) + medida([x1 + dx + off, base + dy], [x1 + dx + off, y1 + dy], 1, '', { cor }) + medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], 1, '', { cor })); }
    const z = lerp(0.98, 1.06, E.inOut(prog(t, t0, C[8]))), cx = lerp(940, 1000, prog(t, t0, C[8]));
    return NJ(olhar(s, cx, 520, z), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 8b-9. o lugar onde só um homem entrava
  // "como um lugar onde só um homem podia entrar. Uma vez por ano." Escuro; um véu grande, a luz atrás dele; um homem
  // de costas, sozinho, anda até o véu; em "uma vez" ele passa pela fresta e o véu fecha; a luz some.
  function scVeu(t) {
    const t0 = C[8], anda = E.inOut(prog(t, t0, T.entrar + 0.2)), entra = E.inOut(prog(t, T.vez - 0.2, T.ano + 0.1)), apaga = E.inOut(prog(t, T.ano + 0.1, C[10] + 0.3));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#140E0A"/><rect x="-800" y="880" width="3520" height="700" fill="#2A1E14"/>`;
    s += `<circle cx="960" cy="540" r="900" fill="url(#njLuz)" opacity="${r3(0.35 * (1 - apaga))}"/>`;
    s += OP(1, veil(0, 520, 1400, 90, 880, { id: 'njV1', querubins: 1, linho: true }));
    // a fresta de luz no meio do véu quando o homem passa
    const fr = Math.sin(PI * entra);
    if (fr > 0.01) s += `<rect x="${f1(960 - 30 * fr)}" y="90" width="${f1(60 * fr)}" height="790" fill="#FFF4C8" opacity="${r3(0.9 * fr)}"/><g style="mix-blend-mode:screen">${brilho(960, 520, 520 * fr, 0.7 * fr, 'jzGlowW')}</g>`;
    const H_ = costas({ x: lerp(1500, 980, anda), y: 860, s: 0.56, c: SUMO_SAC, t, walk: anda < 0.98 ? t * 7 : null, noShadow: true });
    s += OP(1 - entra, sil(H_.tudo, { op: 0.8, rim: 'pnRimQ', dx: -6, dy: -3 }));
    s += escurece(0.55 * apaga);
    const z = lerp(1.05, 1.15, E.inOut(prog(t, t0, C[10]))) + empurra(t, T.vez, 0.04);
    return NJ(olhar(s, 960, 540, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 10. a promessa
  // "No fim, você vai entender por que essa cidade não precisa de templo." A cidade ao longe, sobre a terra, com a luz;
  // a câmera afasta devagar; em "templo" a luz da cidade bate uma vez.
  function scPromessa(t) {
    const t0 = C[10], bate = pulso(t, T.templo10, 0.7);
    let s = ceu('tarde', t, { solX: 1600, solY: 560 }) + raiosLuz(t, 960, -400, 0.5, 1, 9, 1600);
    s += montanhas(t, { y: 900, hora: 'tarde', alto: 0.6, seed: 31 });
    s += cidade(960, 820, 520, t, { brilho: 1 + 0.4 * bate, portas: 1, grade: 0.5 });
    s += ciscos(t, -100, -100, 2100, 1000, 18, 12, '#FFE6A0');
    const z = lerp(1.25, 1.0, E.out(prog(t, t0, C[11])));
    return NJ(olhar(s, 960, 520, z), { vig: 0.9 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scNuvem, ref: null, cut: true },
    { a: C[1], b: C[2], f: scDesce, ref: [[seg(2), 'Apocalipse 21:2']], cut: true },
    { a: C[2], b: C[3], f: scAltura, ref: [[seg(3), 'Apocalipse 21:16']], cut: true },
    { a: C[3], b: C[4], f: scPorta, ref: [[seg(4), 'Apocalipse 21:21']], cut: true },
    { a: C[4], b: C[5], f: scJoao, ref: [[seg(5), 'Apocalipse 21:22']], cut: true },
    { a: C[5], b: C[6], f: scSemTemplo, ref: null, cut: true },
    { a: C[6], b: C[8], f: scMedidas, ref: [[seg(8), 'Apocalipse 21:16']], cut: true },
    { a: C[8], b: C[10], f: scVeu, ref: [[seg(9), 'Levítico 16:34']], cut: true },
    { a: C[10], b: C[11], f: scPromessa, ref: null, cut: true },
  ];
  const som = [
    // 0-1. a nuvem: brisa, a harpa (toque leve), a nuvem que se desfaz
    [0, 'brisa', 0.35, C[1] + 0.3], [T.ceu - 0.2, 'tinido_a', 0.3], [T.nao, 'sugada', 0.35], [T.nuvem, 'vento_a', 0.25, 1.4],
    // 2. a cidade descendo
    [C[1] - 0.1, 'ceu_abre', 0.5], [C[1] + 0.2, 'riser', 0.35],
    // 3. a régua e a altura
    [C[2] - 0.12, 'whoosh2', 0.45], [T.dois, 'riser', 0.3], [T.altura + 0.2, 'baque', 0.45],
    // 4. a porta de pérola (o impacto da abertura)
    [C[3] - 0.15, 'whoosh2', 0.5], [T.perola - 0.05, 'tambor', 0.6], [T.perola, 'sino_grave', 0.45], [T.perola + 0.05, 'tinido_a', 0.4],
    // 5. João escrevendo
    [C[4], 'brisa', 0.25, C[5] - C[4]], [C[4] + 0.3, 'pena', 0.35], [C[4] + 1.6, 'escrita', 0.3], [T.naovi - 0.3, 'pergaminho', 0.3],
    // 6. sem templo
    [C[5], 'whoosh2', 0.3], [T.sem, 'sugada', 0.35],
    // 7-8. as medidas
    [C[6] - 0.1, 'whoosh2', 0.35], [T.detalhe, 'riser', 0.25], [T.comp, 'toque', 0.45], [T.larg, 'toque', 0.45], [T.alt, 'toque', 0.45], [T.iguais, 'marca', 0.5],
    // 8b-9. o véu
    [C[8] - 0.1, 'whoosh2', 0.3], [C[8], 'tocha', 0.22, C[10] - C[8]], ...[0, 1, 2, 3, 4].map((i) => [C[8] + 0.2 + i * 0.45, 'passos_b', 0.28]), [T.vez - 0.1, 'pano', 0.4], [T.ano + 0.1, 'baque', 0.35],
    // 10. a promessa
    [C[10] - 0.1, 'ceu_abre', 0.35], [T.templo10, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();
