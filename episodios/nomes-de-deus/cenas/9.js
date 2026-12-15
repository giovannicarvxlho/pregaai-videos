// Bloco 9: o sexto nome, "O Senhor proverá" (parte 9 do roteiro, frases 69 a 82; Gênesis 22:1-14; 2 Crônicas 3:1;
// João 1:29). Planos: a subida de três dias (os dois de costas, a caminho do monte); a memória do menino; a voz de noite
// ("Tome seu filho"); Isaque à porta da tenda; Moriá ao longe; o rosto de Abraão; os dois andando com a lenha, as brasas
// e a faca (travelling); o diálogo andando ("Meu pai!" / "Sim, meu filho." / "onde está o cordeiro?" / "Deus mesmo há de
// prover"); os dois de costas subindo; o altar no alto; de longe, em silhueta, o filho sobre a lenha; a mão com a faca
// erguida e parada, e a luz do céu; "Não toque no rapaz" (o braço desce); o carneiro preso no arbusto; o lugar e o
// cartão do 6º nome; Salomão e o templo num monte; a memória da pergunta; João à beira do rio e Jesus chegando de longe.
// Sem violência: a faca nunca aparece perto de Isaque; no plano da faca, Isaque está fora do quadro.
const BLOCO_9 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const escurece = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const md = (v, m) => ((v % m) + m) % m;
  const A0 = LIMITES[8], A1 = LIMITES[9];

  // ================================================================ tempos
  const T = {
    subida: at(69), menino: at(70), ordem: at(71), isq: pw(71, 'Isaque', -0.12), va: pw(71, 'vá', -0.12), mandou: pw(71, 'mandou', -0.22),
    lenha: at(72), cam: at(73), pai: at(74), corde: at(75), resp: at(76), juntos: pw(76, 'e', -0.1),
    cume: at(77), amarrou: pw(77, 'Amarrou', -0.1), faca: pw(77, 'Pegou', -0.1), voz: pw(78, 'Abraão', -0.12),
    olhos: at(79), lugar: at(80), card: pw(80, 'de', -0.1), salomao: at(81), templo: pw(81, 'templo', -0.12),
    memo: at(82), volta: pw(82, 'volta', -0.12), joao: pw(82, 'disse', -0.12),
  };

  // ================================================================ peças deste bloco
  // passo de quem anda
  const passo = (t, v = 5.4, f0 = 0) => t * v + f0;
  // o pote de brasas pendurado na mão, sempre em pé (o pote fica atrás da mão, que segura a borda)
  const potMao = (t, k = 0.95) => (x, y) => G(x, y + 50 * k, k, brasas(t));
  // Isaque com a lenha nos ombros (Gn 22:6): o feixe atravessado atrás do pescoço, as duas mãos nas pontas
  function isaqueLenha(o) {
    const L = fig({ ...o, armL: { to: [-146, -318], hand: 'fist' }, armR: { to: [146, -318], hand: 'fist' } });
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    const feixe = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${G(0, bob - 318, 1.35, lenhaFeixe(-2))}</g>`;
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + feixe + L.cabeca + L.bracoL + L.bracoR;
  }
  // Abraão com as brasas (mão do lado de Isaque) e a faca (do outro lado, apontada para baixo)
  function abraaoAnda(t, o) {
    const sw = o.walk == null ? 0 : Math.sin(o.walk);
    return fig({ ...o, c: ABRAAO, t,
      armL: { to: [-104 - sw * 8, -150], hand: 'fist', prop: potMao(t), propBack: true },
      armR: { to: [100 + sw * 8, -150], hand: 'fist', prop: naMao(faca(), 0, 0.8) } }).tudo;
  }

  // o monte de Moriá ao longe (um pico mais alto que a cadeia); cor pela hora
  function picoLonge(x, y, s, hora) {
    const cor = { dia: '#9AA88C', aurora: '#8E7488', tarde: '#B98A74', noite: '#2C2A42' }[hora] || '#9AA88C';
    return G(x, y, s, `<path d="M -520 0 Q -330 -120 -180 -300 Q -60 -440 20 -430 Q 120 -420 220 -280 Q 360 -110 560 0 Z" fill="${cor}" ${stk(5, shade(cor, 0.6))}/>` +
      `<path d="M -40 -400 q 30 70 10 150 M 110 -330 q 20 60 -6 130 M -190 -250 q 16 50 -10 110" fill="none" stroke="${shade(cor, 0.72)}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`);
  }

  // o caminho (travelling): céu, a cadeia de montanhas e o pico de Moriá que passam devagar, e o chão que passa
  // na velocidade do passo (os dois andam parados no quadro; quem anda é o chão). Pés em y 960.
  const V = 70;
  function trilha(t, o = {}) {
    const hora = o.hora || 'dia', A = areia(hora), r = rng(o.seed || 91), Y = o.y ?? 690, u = t - A0;
    let s = ceu(hora, t, { solX: 1700, solY: hora === 'aurora' ? 470 : 210 });
    s += `<g transform="translate(${f1(-u * V * 0.04)} 0)">${montanhas(t, { hora, y: Y, alto: 0.55, seed: 64, vales: [200, 1900] })}</g>`;
    s += picoLonge(1520 - u * V * 0.07, Y + 6, 0.9, hora);
    s += `<rect x="-700" y="${Y}" width="3400" height="1000" fill="${A[1]}"/>`;
    s += `<path d="M -700 ${Y + 2} L 2700 ${Y + 2}" ${stk(4, shade(A[1], 0.7))}/>`;
    // a trilha batida em que eles andam
    s += `<path d="M -700 900 Q 960 870 2700 900 L 2700 1060 Q 960 1030 -700 1060 Z" fill="${A[0]}" stroke="${shade(A[0], 0.8)}" stroke-width="4"/>`;
    // pedras e tufos que passam
    for (let i = 0; i < 22; i++) {
      const x = md(r() * 3200 - u * V * (0.6 + 0.4 * (i % 2)), 3200) - 600, y = Y + 40 + r() * 140 + (i % 2) * 240, w = 18 + r() * 40;
      if (i % 3) s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x - w * 0.8)} ${f1(y - w * 0.7)} ${f1(x)} ${f1(y - w * 0.75)} Q ${f1(x + w * 0.9)} ${f1(y - w * 0.6)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(A[1], 0.82)}" ${stk(4)}/>`;
      else { let g = ''; for (let j = -3; j <= 3; j++) g += `<path d="M 0 0 Q ${j * 6} -20 ${j * 14} ${-30 - Math.abs(3 - Math.abs(j)) * 10}" fill="none" stroke="#8A7A4A" stroke-width="4" stroke-linecap="round"/>`; s += G(x, y, 0.8, g); }
    }
    for (let i = 0; i < 12; i++) { const x = md(r() * 3200 - u * V, 3200) - 600, y = 1080 + r() * 200; s += `<path d="M ${f1(x)} ${f1(y)} q 40 -10 80 0" fill="none" stroke="${shade(A[2], 0.85)}" stroke-width="5" stroke-linecap="round"/>`; }
    return s;
  }
  // os dois andando lado a lado (Isaque à esquerda, Abraão à direita); o: faces e opções extras
  const PAR = { ix: 800, ax: 1170, y: 960, is: 0.82, as: 0.88 };
  function par(t, o = {}) {
    let s = isaqueLenha({ x: PAR.ix, y: PAR.y, s: PAR.is, c: ISAQUE, t, walk: passo(t, 5.4, 1.3), face: { blink: piscar(t, 2), look: [0.85, -0.25], ...(o.fi || {}) } });
    s += abraaoAnda(t, { x: PAR.ax, y: PAR.y, s: PAR.as, walk: passo(t, 5.4), face: { blink: piscar(t, 0.4), look: [-0.85, 0.25], ...(o.fa || {}) } });
    return s;
  }
  const rostoI = (b = 0) => [PAR.ix, PAR.y - 398 * PAR.is + b];
  const rostoA = (b = 0) => [PAR.ax, PAR.y - 398 * PAR.as + b];

  // o alto do monte (tarde): céu, montanhas lá embaixo, névoa e a meseta de pedra. Chão em y ~900.
  function cume(t, o = {}) {
    const hora = o.hora || 'tarde';
    let s = ceu(hora, t, { solX: o.solX ?? 1560, solY: o.solY ?? 470 });
    s += montanhas(t, { hora, y: 840, alto: 0.4, seed: 77, vales: [300, 1700] });
    s += `<rect x="-700" y="780" width="3400" height="170" fill="#FFE6C8" opacity="0.28"/>`;
    const ch = hora === 'tarde' ? '#B08A6C' : '#A89474';
    s += `<path d="M -700 1500 L -700 930 Q -200 890 300 900 Q 960 878 1600 896 Q 2100 906 2700 940 L 2700 1500 Z" fill="${ch}" ${stk(7)}/>`;
    s += `<path d="M -500 960 Q 300 930 960 928 Q 1600 930 2400 970" fill="none" stroke="${shade(ch, 1.15)}" stroke-width="9" stroke-linecap="round" opacity="0.6"/>`;
    const r = rng(o.seed || 19);
    for (let i = 0; i < 9; i++) { const x = -400 + r() * 2900, y = 980 + r() * 300, w = 30 + r() * 50; s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x - w * 0.8)} ${f1(y - w * 0.7)} ${f1(x)} ${f1(y - w * 0.75)} Q ${f1(x + w * 0.9)} ${f1(y - w * 0.6)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(ch, 0.8)}" ${stk(4)}/>`; }
    return s;
  }

  // o rio (Jo 1:28-29, João batizando do outro lado do Jordão): dia, a margem de lá, a água correndo e a margem de cá
  function rio(t) {
    let s = ceu('dia', t, { solX: 1650, solY: 190 });
    s += montanhas(t, { hora: 'dia', y: 600, alto: 0.6, seed: 23, vales: [500, 1500] });
    s += `<path d="M -700 600 L 2700 600 L 2700 700 Q 960 690 -700 700 Z" fill="#C9B48E" ${stk(4)}/>`;
    s += `<path d="M -700 694 Q 960 684 2700 694 L 2700 800 Q 960 790 -700 806 Z" fill="url(#ndAgua)" ${stk(5)}/>`;
    for (let i = 0; i < 18; i++) { const r = rng(300 + i), x = md(r() * 3200 + t * 60, 3200) - 600, y = 712 + r() * 76; s += `<path d="M ${f1(x)} ${f1(y)} q 30 -7 60 0" fill="none" stroke="#E6F6FF" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`; }
    s += `<path d="M -700 800 Q 960 786 2700 798 L 2700 1500 L -700 1500 Z" fill="#DCC08E" ${stk(5)}/>`;
    // juncos na beira
    [[-160, 800], [260, 806], [1180, 796], [1880, 800], [2280, 804]].forEach(([x, y], i) => {
      let g = ''; for (let j = -3; j <= 3; j++) { const a = j * 9 + Math.sin(t * 1.5 + i + j) * 4; g += `<path d="M 0 0 Q ${f1(a * 0.5)} -50 ${f1(a * 1.6)} ${-110 - (3 - Math.abs(j)) * 18}" fill="none" stroke="#5E7A3C" stroke-width="7" stroke-linecap="round"/>`; }
      s += G(x, y, 0.9, g);
    });
    return s;
  }

  // ================================================================ 1. a subida de três dias (frase 69, Gn 22:4)
  // aurora; os dois de costas, pequenos, na trilha que leva ao pico; a câmera empurra para o monte
  function scSubida(t) {
    const t0 = T.subida, p = prog(t, t0, T.menino), tTres = pw(69, 'três');
    let s = ceu('aurora', t, { solX: 1500, solY: lerp(520, 470, p) }) + montanhas(t, { hora: 'aurora', y: 640, alto: 0.6, seed: 64 });
    s += picoLonge(1080, 650, 1.0, 'aurora');
    const A = areia('aurora');
    s += `<rect x="-700" y="640" width="3400" height="900" fill="${A[1]}"/><path d="M -700 642 L 2700 642" ${stk(4, shade(A[1], 0.7))}/>`;
    // a trilha que sobe até o pé do monte
    s += `<path d="M 700 1500 Q 860 900 1040 660 L 1080 660 Q 1060 900 1240 1500 Z" fill="${A[0]}" stroke="${shade(A[0], 0.8)}" stroke-width="4"/>`;
    const r = rng(8);
    for (let i = 0; i < 10; i++) { const x = -300 + r() * 2600, y = 700 + r() * 500, w = 20 + r() * 40; if (Math.abs(x - 960) < 260) continue; s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x)} ${f1(y - w)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(A[1], 0.82)}" ${stk(4)}/>`; }
    // os dois de costas, subindo (ficam menores)
    const y = lerp(960, 880, p), k = lerp(0.44, 0.36, p);
    s += costas({ x: lerp(890, 925, p), y, s: k * 0.92, c: ISAQUE, t, walk: passo(t, 5.2, 1.3), luz: [-1, 0.6] }).tudo;
    s += costas({ x: lerp(1020, 1030, p), y: y - 4, s: k, c: ABRAAO, t, walk: passo(t, 5.2), luz: [-1, 0.6] }).tudo;
    const z = lerp(1.0, 1.28, E.inOut(prog(t, t0, T.menino + 0.3))) + 0.03 * EZ.snap(prog(t, tTres - 0.1, tTres + 0.25));
    return quadro(olhar(s, lerp(960, 1000, p), lerp(560, 600, p), z), { vig: 1.3 });
  }

  // ================================================================ 2. a memória do menino (frase 70)
  // o menino Isaque, pequeno, de mão dada com Abraão à porta da tenda (película da memória)
  function scMenino(t) {
    const t0 = T.menino, tE = pw(70, 'esperou');
    let s = ND_DEFS + deserto(t, { hora: 'dia', y: 600, seed: 12, solX: 1600, solY: 200 });
    s += tenda(560, 900, 0.95, t, { luz: 0.3 });
    s += fig({ x: 1060, y: 930, s: 0.85, c: ABRAAO, t, face: { blink: piscar(t, 1), look: [0.7, 0.6], curve: 0.6, mw: 26 },
      armR: { to: [164, -156], hand: 'mitt' }, armL: { to: [-84, -150] } }).tudo;
    s += fig({ x: 1272, y: 930, s: 0.5, c: ISAQUE, t, bob: -Math.abs(Math.sin(t * 3)) * 6, face: { blink: piscar(t, 3), look: [-0.7, -0.7], curve: 0.7, open: 0.2 },
      armL: { to: [-156, -254], hand: 'mitt' }, armR: { to: [96, -150] } }).tudo;
    const z = lerp(1.08, 1.26, E.inOut(prog(t, t0, T.ordem))) + 0.03 * EZ.snap(prog(t, tE - 0.1, tE + 0.2));
    return memoria(olhar(s, lerp(1060, 1130, prog(t, t0, T.ordem)), 690, z), t, t0);
  }

  // ================================================================ 3. a voz, de noite (frase 71: "Um dia, Deus disse a Abraão: Tome seu filho...")
  // Abraão diante da tenda, de noite; a luz desce do céu na palavra "Deus" e pulsa com a voz; a câmera chega ao rosto
  const tVozI = pw(71, 'Tome'), tVozF = wt(71, 'moriá') + 0.5;
  const vozDe = (t) => Math.max(0.25 * EZ.over(prog(t, pw(71, 'Deus') - 0.05, pw(71, 'Deus') + 0.4)), falaEntre(t, tVozI, tVozF));
  function scVoz(t) {
    const t0 = T.ordem, tD = pw(71, 'Deus'), luz = EZ.over(prog(t, tD - 0.1, tD + 0.45)), fa = falaEntre(t, tVozI, tVozF);
    let s = deserto(t, { hora: 'noite', y: 640, seed: 5, lua: false });
    s += tenda(520, 900, 1.0, t, { luz: 0.5, noite: 1 });
    s += luzDoCeu(t, 1180, { y: 900, op: luz, fala: fa });
    const olha = EZ.snap(prog(t, tD, tD + 0.5));
    s += fig({ x: 1140, y: 950, s: 0.95, c: ABRAAO, t, face: { blink: piscar(t, 0.7) * (1 - olha), look: L2([-0.4, 0.2], [0.25, -1], olha), wide: 0.4 * olha, brow: [[-0.2 * olha, 0.5 * olha], [-0.2 * olha, 0.5 * olha]] },
      armL: { to: [-84, -150] }, armR: { to: [92, -150] } }).tudo;
    s += brilho(1160, 600, 520, 0.35 * luz, 'jzGlowW');
    const z = kf(t, [[t0, 1.0], [tD, 1.08], [tVozI, 1.45], [T.isq, 1.6]]) + 0.03 * fa;
    const cx = kf(t, [[t0, 940], [tVozI, 1140]]), cy = kf(t, [[t0, 560], [tVozI, 600]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  // ================================================================ 4. "Isaque, a quem você ama" (Isaque à porta da tenda, com a lamparina)
  function scIsaque(t) {
    const t0 = T.isq;
    let s = deserto(t, { hora: 'noite', y: 640, seed: 6, lua: false });
    s += tenda(960, 920, 1.25, t, { luz: 1, noite: 1 });
    s += brilho(980, 660, 460, 0.55, 'pnLuzQ');
    s += fig({ x: 1010, y: 960, s: 0.84, c: ISAQUE, t, face: { blink: piscar(t, 1.8), look: [0.15, 0.1], curve: 0.3, lid: 0.12 }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    s += tinta('#3A4A70', 0.12);
    const z = lerp(1.35, 1.62, E.inOut(prog(t, t0, T.va)));
    return quadro(olhar(s, 1010, lerp(640, 630, prog(t, t0, T.va)), z), { vig: 1.5 });
  }

  // ================================================================ 5. "e vá para a região de Moriá" (Abraão de costas; o pico ao longe, na aurora)
  function scMoria(t) {
    const t0 = T.va, p = prog(t, t0, T.mandou), tM = pw(71, 'Moriá');
    let s = ceu('aurora', t, { solX: 1320, solY: 560 }) + montanhas(t, { hora: 'aurora', y: 660, alto: 0.6, seed: 64 });
    s += picoLonge(1300, 670, 1.15, 'aurora');
    const A = areia('aurora');
    s += `<rect x="-700" y="660" width="3400" height="900" fill="${A[2]}"/><path d="M -700 662 L 2700 662" ${stk(4, shade(A[2], 0.7))}/>`;
    s += costas({ x: 560, y: 1160, s: 1.1, c: ABRAAO, t, bob: Math.sin(t * 1.4) * 2, luz: [1, 0.8], armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.0, 1.2, E.inOut(p)) + 0.03 * EZ.snap(prog(t, tM - 0.1, tM + 0.25));
    return quadro(olhar(s, lerp(860, 1040, E.inOut(p)), 560, z), { vig: 1.4 });
  }

  // ================================================================ 6. "E mandou sacrificar o menino ali." (o rosto de Abraão)
  function scRosto(t) {
    const t0 = T.mandou, tS = pw(71, 'sacrificar'), k = E.inOut(prog(t, tS - 0.1, tS + 0.7));
    let s = ceu('aurora', t, { solX: 1500, solY: 560 }) + montanhas(t, { hora: 'aurora', y: 820, alto: 0.6, seed: 64 });
    s += fig({ x: 960, y: 1100, s: 1.0, c: ABRAAO, t, face: { blink: piscar(t, 0.9), look: L2([0.3, -0.1], [0.1, 0.7], k), lid: 0.45 * k, brow: [[-0.45 * k, 0.45 * k], [-0.45 * k, 0.45 * k]], curve: -0.25 * k },
      armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.85, 2.15, E.inOut(prog(t, t0, T.lenha)));
    return quadro(olhar(s, 960, 690, z) + escurece(0.25 * k), { vig: 1.6 });
  }

  // ================================================================ 7. a lenha, as brasas e a faca (frase 72, Gn 22:6): travelling
  function scLenha(t) {
    const t0 = T.lenha, tA = pw(72, 'Abraão'), tF = pw(72, 'faca');
    const s = trilha(t, { hora: 'dia' }) + par(t);
    const [ix, iy] = rostoI(60), [ax, ay] = rostoA(120);
    const cx = kf(t, [[t0, ix], [tA - 0.3, ix + 20], [tA + 0.3, ax]]), cy = kf(t, [[t0, iy], [tA - 0.3, iy], [tA + 0.3, ay]]);
    const z = kf(t, [[t0, 1.5], [tA - 0.3, 1.6], [tA + 0.3, 1.45], [tF, 1.5], [T.cam, 1.62]]) + 0.03 * EZ.snap(prog(t, tF - 0.1, tF + 0.2));
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 8. o diálogo andando (frases 73 a 76, Gn 22:7-8)
  // 73: os dois lado a lado; em "Meu pai!" Isaque fala, virado para o pai
  function scCaminho(t) {
    const t0 = T.cam, tM = pw(73, 'Meu');
    const fi = { open: falaEntre(t, tM, fim(73)), look: tM - 0.2 < t ? [0.9, -0.35] : [0.2, -0.1] };
    const s = trilha(t, { hora: 'dia' }) + par(t, { fi, fa: { look: [0.2, 0.1] } });
    const z = lerp(1.12, 1.24, E.inOut(prog(t, t0, T.pai))) + 0.04 * EZ.snap(prog(t, tM - 0.1, tM + 0.2));
    return quadro(olhar(s, lerp(985, 940, E.inOut(prog(t, tM - 0.3, tM + 0.4))), 700, z), { vig: 1.2 });
  }
  // 74: Abraão, de perto: "Sim, meu filho."
  function scPai(t) {
    const t0 = T.pai, s = trilha(t, { hora: 'dia' }) + par(t, { fa: { open: bocaDe(t, 74), curve: 0.25, look: [-0.9, 0.35] } });
    const [x, y] = rostoA(40);
    return quadro(olhar(s, x - 40, y, lerp(1.85, 1.98, prog(t, t0, T.corde))), { vig: 1.3 });
  }
  // 75: Isaque, de perto, olhando para o pai: "As brasas e a lenha estão aqui, mas onde está o cordeiro?"
  function scCordeiro(t) {
    const t0 = T.corde, tC = pw(75, 'cordeiro');
    const fi = { open: bocaDe(t, 75), look: [0.9, -0.4], brow: [[-0.25, 0.35], [-0.25, 0.35]] };
    const s = trilha(t, { hora: 'dia' }) + par(t, { fi, fa: { look: [-0.9, 0.35] } });
    const [x, y] = rostoI(40);
    const z = lerp(1.75, 1.88, prog(t, t0, T.resp)) + 0.12 * E.inOut(prog(t, tC - 0.15, tC + 0.5));
    return quadro(olhar(s, x + 40, y, z), { vig: 1.3 });
  }
  // 76: Abraão responde (olha para o alto em "Deus mesmo" e volta para o filho em "meu filho")
  function scResposta(t) {
    const t0 = T.resp, tD = pw(76, 'Deus'), tMf = pw(76, 'meu');
    const up = E.inOut(prog(t, tD - 0.2, tD + 0.3)) * (1 - E.inOut(prog(t, tMf - 0.5, tMf)));
    const fa = { open: falaEntre(t, tD, T.juntos), look: L2([-0.9, 0.35], [-0.2, -0.9], up), curve: 0.15, lid: 0.15 * (1 - up) };
    const s = trilha(t, { hora: 'dia' }) + par(t, { fa, fi: { look: [0.9, -0.4] } });
    const [x, y] = rostoA(30);
    const z = lerp(1.7, 1.92, E.inOut(prog(t, t0, T.juntos)));
    return quadro(olhar(s, x - 60, y, z), { vig: 1.3 });
  }
  // "E os dois continuaram a caminhar juntos": os dois de costas, subindo o monte; a câmera se afasta
  function scJuntos(t) {
    const t0 = T.juntos, p = prog(t, t0, T.cume + 0.3);
    let s = ceu('dia', t, { solX: 1650, solY: 190 }) + montanhas(t, { hora: 'dia', y: 600, alto: 0.7, seed: 30 });
    const A = areia('dia');
    // a encosta que sobe para a direita
    s += `<path d="M -700 1500 L -700 1000 Q 300 940 1000 760 Q 1400 650 2700 560 L 2700 1500 Z" fill="${A[1]}" ${stk(7)}/>`;
    s += `<path d="M -500 1060 Q 300 990 1000 820 Q 1400 720 2600 620" fill="none" stroke="${A[0]}" stroke-width="60" stroke-linecap="round" opacity="0.8"/>`;
    const x = lerp(760, 1000, p), y = 1000 - (x - 760) * 0.62, k = lerp(0.62, 0.5, p);
    const I = costas({ x: x - 120 * k / 0.62, y: y + 22, s: k * 0.93, c: ISAQUE, t, walk: passo(t, 5.2, 1.3), luz: [1, 0.5], armL: { to: [-146, -318], hand: 'fist' }, armR: { to: [146, -318], hand: 'fist' } });
    s += I.tudo + G(x - 120 * k / 0.62, y + 22 - 318 * k * 0.93, 1.35 * k * 0.93, lenhaFeixe(-2));
    s += costas({ x: x + 120 * k / 0.62, y: y - 30, s: k, c: ABRAAO, t, walk: passo(t, 5.2), luz: [1, 0.5],
      armL: { to: [-104, -150], hand: 'fist', prop: potMao(t), propBack: true }, armR: { to: [100, -150], hand: 'fist', prop: naMao(faca(), 0, 0.8) } }).tudo;
    const z = lerp(1.4, 1.05, E.inOut(prog(t, t0, T.cume)));
    return quadro(olhar(s, lerp(880, 1020, p), lerp(800, 640, p), z), { vig: 1.2 });
  }

  // ================================================================ 9. o altar no alto (frase 77, Gn 22:9)
  // "Lá em cima, Abraão construiu um altar": as pedras sobem e a lenha fica em cima; Isaque olha
  const AL = { x: 980, y: 930 };
  function scAltar(t) {
    const t0 = T.cume, tA = pw(77, 'altar'), k = prog(t, t0 + 0.3, tA + 0.25), trab = 1 - prog(t, tA + 0.1, tA + 0.5);
    let s = cume(t);
    s += altar(AL.x, AL.y, 1.0, t, { k, lenha: true });
    const ph = Math.sin(t * 6.5) * trab;
    s += fig({ x: 1420, y: 950, s: 0.86, c: ABRAAO, t, lean: -6 * trab, face: { blink: piscar(t, 0.3), look: [-0.8, 0.5], lid: 0.2 },
      armL: { to: L2([-120, -150], [-180, -210 + 50 * ph], trab), hand: 'mitt' }, armR: { to: L2([84, -150], [-40, -150 + 40 * ph], trab), hand: 'mitt' } }).tudo;
    s += fig({ x: 520, y: 950, s: 0.8, c: ISAQUE, t, face: { blink: piscar(t, 2.2), look: [0.8, 0.3] }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, T.amarrou)));
    return quadro(olhar(s, lerp(960, 1000, prog(t, t0, T.amarrou)), 640, z), { vig: 1.3 });
  }
  // "Amarrou o filho.": de muito longe, em silhueta contra o céu da tarde: o altar, o filho deitado sobre a lenha e o pai
  function scAmarrou(t) {
    const t0 = T.amarrou;
    let s = ceu('tarde', t, { solX: 960, solY: 600 }) + montanhas(t, { hora: 'tarde', y: 840, alto: 0.45, seed: 77 });
    s += `<rect x="-700" y="760" width="3400" height="200" fill="#FFE6C8" opacity="0.3"/>`;
    let g = `<path d="M -700 1500 L -700 1040 Q 300 980 760 900 Q 960 870 1160 900 Q 1620 980 2700 1040 L 2700 1500 Z" fill="#6E5A50"/>`;
    g += altar(960, 900, 0.42, t, { lenha: true });
    g += deita({ x: 0, y: 0, s: 0.34, c: ISAQUE, t, face: { blink: 1 }, armL: { to: [-60, -150] }, armR: { to: [60, -150] } }, -90, 975, 790, 0.9, 1.05).tudo;
    g += fig({ x: 1110, y: 902, s: 0.36, c: ABRAAO, t, face: { look: [-0.8, 0.6] }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    s += sil(g, { op: 1, rim: 'pnRimQ', dx: 0, dy: -3 });
    s += brilho(960, 600, 700, 0.35, 'jzGlowW');
    const z = lerp(1.0, 1.08, prog(t, t0, T.faca));
    return quadro(olhar(s, 960, 700, z), { vig: 1.5 });
  }
  // "Pegou a faca." → a luz do céu: a mão de Abraão com a faca erguida e parada, contra o céu (Isaque fora do quadro);
  // em "Anjo" a luz desce e o rosto dele sai da sombra e olha para o alto; a câmera se afasta para mostrar a luz
  const tAnjo = pw(78, 'Anjo'), tChama = pw(78, 'chamou');
  function scFacaLuz(t) {
    const t0 = T.faca, sobe = prog(t, t0 + 0.05, t0 + 0.55), luz = EZ.over(prog(t, tAnjo - 0.1, tChama + 0.3));
    const fa = Math.max(0.3 * luz, falaEntre(t, tChama, fim(78)));
    let s = ceu('tarde', t, { solX: 1010, solY: 600 }) + montanhas(t, { hora: 'tarde', y: 900, alto: 0.45, seed: 77 });
    s += luzDoCeu(t, 1060, { y: 700, op: luz, fala: fa });
    const mao = kf2(sobe, [[0, [92, -150]], [0.5, [176, -300]], [1, [112, -462]]]);
    const olha = EZ.snap(prog(t, tAnjo, tAnjo + 0.5));
    const a = fig({ x: 980, y: 1080, s: 1.0, c: ABRAAO, t, face: { blink: 0, look: L2([0.2, -0.4], [0.3, -1], olha), wide: 0.5 * olha, lid: 0.3 * (1 - olha), brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.2 },
      armR: { to: mao, hand: 'fist', prop: naMao(faca(), 0, 0.9) }, armL: { to: [-84, -150] } });
    s += sil(a.tudo, { op: 1 - 0.85 * luz, rim: 'pnRimQ', dx: 5, dy: -4 });
    s += brilho(1060, 300, 600, 0.4 * luz, 'jzGlowW');
    const z = kf(t, [[t0, 1.42], [tAnjo - 0.1, 1.52], [tChama + 0.2, 1.22], [T.voz, 1.28]]);
    const cx = kf(t, [[t0, 1040], [tAnjo - 0.1, 1040], [tChama + 0.2, 1020]]), cy = kf(t, [[t0, 600], [tAnjo - 0.1, 600], [tChama + 0.2, 600]]);
    return quadro(olhar(s, cx, cy, z) + `<rect width="${W}" height="${H}" fill="#FFF6DC" opacity="${r3(0.45 * (t > tAnjo ? 1 - prog(t, tAnjo, tAnjo + 0.4) : 0))}"/>`, { vig: 1.4 });
  }
  // "Abraão! Abraão! Não toque no rapaz.": o rosto na luz, olhando para cima; em "Não toque" o braço da faca desce
  function scChamado(t) {
    const t0 = T.voz, tN = pw(78, 'Não'), tA2 = wtn(78, 'abraão', 2, -0.04), fa = falaEntre(t, t0, fim(78));
    const desce = prog(t, tN, tN + 1.0);
    let s = ceu('tarde', t, { solX: 1500, solY: 640 }) + montanhas(t, { hora: 'tarde', y: 900, alto: 0.45, seed: 77 });
    s += luzDoCeu(t, 1060, { y: 700, fala: fa });
    const mao = kf2(desce, [[0, [112, -462]], [0.5, [190, -300]], [1, [96, -150]]]);
    s += fig({ x: 980, y: 1080, s: 1.0, c: ABRAAO, t, face: { blink: 0, look: [0.3, -1], wide: 0.6 - 0.3 * desce, open: 0.15 * EZ.snap(prog(t, tN, tN + 0.3)), brow: [[-0.5, 0.6], [-0.5, 0.6]] },
      armR: { to: mao, hand: 'fist', prop: naMao(faca(), 0, 0.9) }, armL: { to: [-84, -150] } }).tudo;
    s += brilho(1060, 300, 600, 0.4 + 0.2 * fa, 'jzGlowW');
    const z = lerp(1.55, 1.78, E.inOut(prog(t, t0, T.olhos))) + 0.04 * EZ.snap(prog(t, tA2 - 0.1, tA2 + 0.2));
    return quadro(olhar(s, 1000, lerp(600, 640, prog(t, t0, T.olhos)), z), { vig: 1.4 });
  }

  // ================================================================ 10. o carneiro preso no arbusto (frase 79, Gn 22:13)
  function scCarneiro(t) {
    const t0 = T.olhos, tE = pw(79, 'ergueu'), tV = pw(79, 'viu'), tC = pw(79, 'carneiro'), tB = pw(79, 'arbusto');
    let s = cume(t, { seed: 21 });
    s += luzDoCeu(t, 1450, { y: 700, op: 0.35 });
    // o arbusto e o carneiro preso pelos chifres (a cabeça dele dentro dos galhos)
    s += arbusto(640, 930, 0.62, t, 4);
    s += carneiro(420, 950, 1.0, t, { preso: 1 });
    s += `<path d="M 548 808 q 26 -30 62 -16 M 560 840 q 30 4 50 -22 M 536 830 q -6 -30 18 -46" fill="none" stroke="#3A5E2C" stroke-width="8" stroke-linecap="round"/>`;
    const sobe = EZ.snap(prog(t, tE - 0.1, tE + 0.35)), vira = EZ.snap(prog(t, tV - 0.15, tV + 0.25));
    s += fig({ x: 1450, y: 960, s: 0.92, c: ABRAAO, t, face: { blink: piscar(t, 0.5) * (1 - sobe), look: L2([0, 0.6], [-1, -0.15], vira * 0.7 + sobe * 0.3), lid: 0.35 * (1 - sobe), wide: 0.5 * vira, open: 0.2 * vira },
      armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const cx = kf(t, [[t0, 1450], [tV - 0.1, 1450], [tC + 0.35, 620]]), cy = kf(t, [[t0, 620], [tV - 0.1, 610], [tC + 0.35, 790]]);
    const z = kf(t, [[t0, 1.75], [tV - 0.1, 1.85], [tC + 0.35, 1.45], [tB, 1.5], [T.lugar, 1.62]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.3 });
  }

  // ================================================================ 11. "E deu àquele lugar o nome..." (frase 80) e o cartão
  function scLugar(t) {
    const t0 = T.lugar, ab = EZ.over(prog(t, t0 + 0.1, t0 + 0.6));
    let s = cume(t, { seed: 22 });
    s += fig({ x: 1100, y: 950, s: 0.88, c: ABRAAO, t, face: { blink: piscar(t, 0.2), look: [0.9, -0.2], curve: 0.4, open: 0.1 },
      armR: { to: L2([84, -150], [196, -300], ab), hand: 'open' }, armL: { to: [-156, -250], hand: 'mitt' } }).tudo;
    s += fig({ x: 880, y: 950, s: 0.8, c: ISAQUE, t, face: { blink: piscar(t, 2.6), look: [0.9, -0.4], curve: 0.4 }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.38, 1.06, E.out(prog(t, t0, T.card)));
    return quadro(olhar(s, lerp(1020, 1060, prog(t, t0, T.card)), lerp(620, 600, prog(t, t0, T.card)), z), { vig: 1.3 });
  }
  const scCard = (t) => nomeCard(t, T.card, 6, { sub: 'NOME DE UM LUGAR', heb: pw(80, 'Jeová'), trad: pw(80, 'Senhor', -0.25), dur: 1.0 });

  // ================================================================ 12. Salomão e o templo (frase 81, 2 Crônicas 3:1)
  // "Muito tempo depois": as nuvens correm (o tempo passando); Salomão, de rei, estende o braço em "construiu"
  function scSalomao(t) {
    const t0 = T.salomao, tC = pw(81, 'construiu'), corre = 1 - E.out(prog(t, t0, t0 + 1.4));
    const tt = t - 300 * corre;
    let s = ceu('dia', tt, { solX: 1650, solY: 200 }) + montanhas(t, { hora: 'dia', y: 700, alto: 0.6, seed: 41 });
    const A = areia('dia');
    s += `<rect x="-700" y="700" width="3400" height="900" fill="${A[1]}"/><path d="M -700 702 L 2700 702" ${stk(4, shade(A[1], 0.7))}/>`;
    // pedras lavradas, prontas para a obra
    [[1380, 960, 1.0], [1560, 940, 0.8], [1470, 880, 0.75]].forEach(([x, y, k], i) => { s += G(x, y, k, `<rect x="-90" y="-80" width="180" height="80" fill="${['#E6D7BC', '#DCCAA8', '#EADCC2'][i]}" ${stk(6)}/><path d="M -70 -60 L 60 -60" stroke="#C9B48E" stroke-width="5"/>`); });
    const ab = EZ.over(prog(t, tC - 0.15, tC + 0.4));
    s += fig({ x: 900, y: 1000, s: 0.95, c: SALOMAO, t, face: { blink: piscar(t, 1.1), look: [0.8, -0.2], curve: 0.2 }, crown: true,
      armR: { to: L2([84, -150], [200, -290], ab), hand: 'open' }, armL: { to: [-84, -150] } }).tudo;
    const z = lerp(1.25, 1.45, E.inOut(prog(t, t0, T.templo)));
    return quadro(olhar(s, lerp(980, 1060, E.inOut(prog(t, tC - 0.2, T.templo))), 640, z), { vig: 1.3 });
  }
  // o templo no alto de um monte: ele se ergue de baixo para cima; a câmera se afasta para mostrar o monte e, em
  // "Moriá", volta um pouco, com a luz dourada em volta do templo
  function scTemplo(t) {
    const t0 = T.templo, tMo = pw(81, 'monte'), tMr = pw(81, 'Moriá'), sobe = E.out(prog(t, t0, t0 + 0.7)), luz = EZ.over(prog(t, tMr - 0.1, tMr + 0.5));
    let s = ceu('dia', t, { solX: 1650, solY: 190 }) + montanhas(t, { hora: 'dia', y: 760, alto: 0.55, seed: 44 });
    s += `<path d="M -300 1500 Q 300 1000 640 620 Q 760 500 860 492 L 1080 492 Q 1180 500 1300 620 Q 1640 1000 2240 1500 Z" fill="#B99A72" ${stk(7)}/>`;
    s += `<path d="M 700 640 q 30 80 6 170 M 1240 640 q -30 80 -4 170 M 940 600 q 20 60 0 120" fill="none" stroke="#8E7254" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    const id = 'nd9Tp' + (UID++);
    s += `<clipPath id="${id}"><rect x="700" y="${f1(lerp(494, 160, sobe))}" width="520" height="${f1(lerp(0, 334, sobe))}"/></clipPath><g clip-path="url(#${id})">${templo(960, 494, 0.95, { luz })}</g>`;
    const z = kf(t, [[t0, 1.9], [t0 + 0.6, 1.8], [tMo + 0.4, 1.12], [tMr - 0.1, 1.1], [tMr + 0.4, 1.28], [T.memo, 1.32]]);
    const cy = kf(t, [[t0, 380], [tMo + 0.4, 560], [tMr - 0.1, 560], [tMr + 0.4, 470]]);
    return quadro(olhar(s, 960, cy, z), { vig: 1.3 });
  }

  // ================================================================ 13. a pergunta do menino volta (frase 82)
  // memória: Isaque de perto, no caminho, perguntando "onde está o cordeiro?"
  function scMemoria(t) {
    const t0 = T.memo, tO = pw(82, 'onde'), tC = wt(82, 'cordeiro') + 0.45;
    const s = ND_DEFS + trilha(t, { hora: 'dia' }) + par(t, { fi: { open: falaEntre(t, tO, tC), look: [0.9, -0.4], brow: [[-0.25, 0.35], [-0.25, 0.35]] } });
    const [x, y] = rostoI(40);
    const z = lerp(1.75, 1.95, E.inOut(prog(t, t0, T.volta)));
    return memoria(olhar(s, x + 60, y, z), t, t0);
  }
  // o rio: João na margem; em "Jesus chegando" a câmera se afasta e mostra Jesus vindo de longe
  const JE = (t) => { const p = prog(t, T.volta, A1); return { x: lerp(1760, 1560, p), y: lerp(780, 792, p), s: lerp(0.27, 0.32, p) }; };
  function jesusLonge(t) { const j = JE(t); return fig({ x: j.x, y: j.y, s: j.s, c: JESUS, t, walk: passo(t, 4.2), face: { look: [-0.6, 0] } }).tudo; }
  function scRio(t) {
    const t0 = T.volta, tJo = pw(82, 'João'), tV = pw(82, 'viu'), tJ = pw(82, 'Jesus'), olha = EZ.snap(prog(t, tV - 0.1, tV + 0.3));
    let s = rio(t) + jesusLonge(t);
    s += fig({ x: 720, y: 980, s: 0.86, c: JOAO, t, face: { blink: piscar(t, 1.3), look: L2([-0.3, 0.2], [0.95, -0.1], olha) }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const cx = kf(t, [[t0, 1060], [tJo + 0.1, 760], [tJ, 780], [T.joao, 1160]]), cy = kf(t, [[t0, 600], [tJo + 0.1, 640], [tJ, 640], [T.joao, 640]]);
    const z = kf(t, [[t0, 1.0], [tJo + 0.1, 1.42], [tJ, 1.46], [T.joao, 1.16]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // "Vejam! É o Cordeiro de Deus...": João aponta para Jesus, que vem de longe; a câmera empurra
  function scVejam(t) {
    const t0 = T.joao, tV = pw(82, 'Vejam'), tC = pw(82, 'Cordeiro'), ap = prog(t, tV - 0.3, tV + 0.15);
    let s = rio(t) + jesusLonge(t);
    s += fig({ x: 720, y: 980, s: 0.86, c: JOAO, t, face: { blink: piscar(t, 1.3), look: [0.95, -0.15], open: falaEntre(t, tV, fim(82)), wide: 0.2 },
      armR: { to: kf2(ap, [[0, [84, -150]], [0.55, [200, -220]], [1, [262, -330]]]), hand: 'point' }, armL: { to: [-84, -150] } }).tudo;
    const z = lerp(1.18, 1.36, E.inOut(prog(t, t0, A1))) + 0.04 * EZ.snap(prog(t, tC - 0.1, tC + 0.2));
    return quadro(olhar(s, lerp(1150, 1100, prog(t, t0, A1)), 640, z), { vig: 1.2 });
  }

  const som = [
    [T.subida, 'vento_a', 0.25, T.menino - T.subida], [T.subida + 0.2, 'passos_terra', 0.25, T.menino - T.subida - 0.2],
    [T.menino, 'whoosh2', 0.3],
    [T.ordem, 'grilos', 0.2, T.va - T.ordem], [pw(71, 'Deus') - 0.1, 'ceu_abre', 0.4],
    [T.va, 'vento_a', 0.3, T.mandou - T.va], [pw(71, 'sacrificar'), 'coracao', 0.4],
    [T.lenha, 'passos_terra', 0.3, T.cume - T.lenha], [pw(72, 'brasas'), 'brasas', 0.3, 1.6],
    [T.cume + 0.3, 'pedras', 0.45], [pw(77, 'altar'), 'pedras', 0.35],
    [T.amarrou, 'vento_a', 0.25, T.faca - T.amarrou + 0.4],
    [T.faca + 0.15, 'espada', 0.3], [tAnjo - 0.1, 'ceu_abre', 0.5], [T.voz, 'sino_grave', 0.35],
    [pw(79, 'carneiro'), 'ovelha', 0.45], [pw(79, 'arbusto'), 'folhas', 0.3],
    [T.card + 0.3, 'carimbo', 0.45], [T.card + 0.3, 'sino_grave', 0.3],
    [T.salomao, 'whoosh2', 0.35], [pw(81, 'construiu'), 'pedras', 0.35],
    [T.templo, 'pedras', 0.35], [pw(81, 'Moriá'), 'brisa', 0.3, 1.5],
    [T.memo, 'whoosh2', 0.3],
    [T.volta, 'agua', 0.3, A1 - T.volta], [pw(82, 'Cordeiro'), 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: A0, b: T.menino, f: scSubida, ref: [[A0, 'Gênesis 22:4']] },
    { a: T.menino, b: T.ordem, f: scMenino, ref: null, cut: true },
    { a: T.ordem, b: T.isq, f: scVoz, ref: [[T.ordem, 'Gênesis 22:2']], cut: true, dark: true },
    { a: T.isq, b: T.va, f: scIsaque, ref: null, cut: true, dark: true },
    { a: T.va, b: T.mandou, f: scMoria, ref: null, cut: true },
    { a: T.mandou, b: T.lenha, f: scRosto, ref: null, cut: true },
    { a: T.lenha, b: T.cam, f: scLenha, ref: [[T.lenha, 'Gênesis 22:6']], cut: true },
    { a: T.cam, b: T.pai, f: scCaminho, ref: [[T.cam, 'Gênesis 22:7']], cut: true },
    { a: T.pai, b: T.corde, f: scPai, ref: null, cut: true },
    { a: T.corde, b: T.resp, f: scCordeiro, ref: null, cut: true },
    { a: T.resp, b: T.juntos, f: scResposta, ref: null, cut: true },
    { a: T.juntos, b: T.cume, f: scJuntos, ref: null, cut: true },
    { a: T.cume, b: T.amarrou, f: scAltar, ref: [[T.cume, 'Gênesis 22:9']], cut: true },
    { a: T.amarrou, b: T.faca, f: scAmarrou, ref: null, cut: true },
    { a: T.faca, b: T.voz, f: scFacaLuz, ref: [[at(78), 'Gênesis 22:11']], cut: true },
    { a: T.voz, b: T.olhos, f: scChamado, ref: null, cut: true },
    { a: T.olhos, b: T.lugar, f: scCarneiro, ref: [[T.olhos, 'Gênesis 22:13']], cut: true },
    { a: T.lugar, b: T.card, f: scLugar, ref: [[T.lugar, 'Gênesis 22:14']], cut: true },
    { a: T.card, b: T.salomao, f: scCard, ref: null, cut: true, dark: true },
    { a: T.salomao, b: T.templo, f: scSalomao, ref: [[T.salomao, '2 Crônicas 3:1']], cut: true },
    { a: T.templo, b: T.memo, f: scTemplo, ref: null, cut: true },
    { a: T.memo, b: T.volta, f: scMemoria, ref: null, cut: true },
    { a: T.volta, b: T.joao, f: scRio, ref: [[pw(82, 'Quando'), 'João 1:29']], cut: true },
    { a: T.joao, b: A1, f: scVejam, ref: null, cut: true },
  ] };
})();
