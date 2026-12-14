// Bloco 6: a 3ª tentativa, Barrabás (frases 42 a 56; Mateus 27:15-23; Marcos 15:6-14). Planos: o cartão da 3ª
// tentativa; a praça cheia de gente na festa; Pilatos no estrado sobre as cabeças da multidão; os dois nomes (Pilatos
// entre Jesus, de manto claro, e Barrabás, amarrado), com a câmera passando de um para o outro; Pilatos olhando de lado
// e os sacerdotes de olhar torto (a inveja); Pilatos sentado na cadeira de juiz e o mensageiro chegando com o recado; a
// memória da mulher dele acordando assustada no quarto, à noite; Pilatos lendo o recado; o rolo de Mateus com o recado
// aceso; a palavra "inocente" no recado, de perto, em ouro; os sacerdotes convencendo a multidão; o diálogo com a
// multidão, uma fala por plano ("Barrabás!", "Crucifica-o!"), e no fim a multidão inteira gritando, a câmera tremendo e
// afastando (o último quadro fica congelado na pausa do bloco 7).
const BLOCO_6 = (() => {
  // ================================================================ utilidades
  const V = olhar;
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const escurece = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const F = (o) => fig(o).tudo;
  const calmoJ = (t, seed, o = {}) => ({ blink: piscar(t, seed), curve: 0.05, lid: 0.22, look: [0, 0.35], mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.7 * k, 0.15], [0.7 * k, 0.15]], curve: -0.45 * k, lid: 0.15, ...o });
  const grita = (t, seed, k = 1, o = {}) => ({ blink: 0, brow: [[0.85, 0.3], [0.85, 0.3]], curve: -0.35, open: clamp(0.55 + 0.4 * Math.abs(Math.sin(t * 9 + seed))) * k, mw: 30, ...o });
  // o manto esplêndido de Herodes (Lucas 23:11) com a barra dourada, como no bloco 5
  const BARRA = 'M -150 -214 C -168 -150 -162 -96 -156 -66 L 150 -66 C 160 -110 162 -160 146 -214';
  function jesusManto(o) {
    const L = jesusPreso({ ...o, c: JESUS_MANTO }), s = o.s || 1, fx = o.flip ? -1 : 1;
    const barra = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(o.lean || 0)}) scale(${r3(s * fx)} ${r3(s)}) translate(0 ${f1(o.bob || 0)})"><path d="${BARRA}" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${BARRA}" fill="none" stroke="#E4B750" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return L.sombra + L.tras + barra + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + L.bracoR;
  }

  // ================================================================ tempos
  const T = {
    a0: LIMITES[5], festa: pw(42, 'custom', -0.15), gov: pw(42, 'the#3', -0.12), dois: at(43), jesus: at(44), inveja: at(45),
    sac: pw(45, 'handed', -0.2), trib: at(46), mem: at(47), le: pw(47, 'suffered', -0.15), mat: at(48), ino: at(49),
    conv: at(50), qual: at(51), barr: at(52), que: at(53), cruc: at(54), pq: at(55), grit: at(56), fim: LIMITES[6],
  };
  const tJ = pw(44, 'jesus'), tB = pw(44, 'barabbas'), tPos = pw(43, 'put');
  const tRec = pw(46, 'got'), tMul = pw(46, 'wife');
  const tHoje = pw(47, 'today'), tSonho = pw(47, 'dream');
  const tPal = pw(49, 'word'), tIno = pw(49, 'innocent');
  const tConv = pw(50, 'working');
  const tB2 = seg(52), tC2 = seg(54);

  // ================================================================ peças deste bloco
  // o estrado com os três: Jesus (de manto claro) à esquerda, Pilatos no meio, Barrabás amarrado à direita
  const EJ = { x: 700, y: PRET.ESTRADO, s: 0.5 }, EP = { x: 960, y: PRET.ESTRADO, s: 0.5 }, EB = { x: 1220, y: PRET.ESTRADO, s: 0.5 };
  const faceBarrabas = (t, o = {}) => ({ blink: piscar(t, 2.2), brow: [[0.8, 0.05], [0.55, 0.2]], lid: 0.32, smirk: 0.55, curve: -0.1, mw: 22, look: [-0.3, 0.55], ...o });
  function estrado(t, o = {}) {
    let s = '';
    s += jesusManto({ ...EJ, t, face: calmoJ(t, 1, { look: [0.1, 0.5] }) });
    s += F({ ...EP, c: PILATOS, t, face: { blink: piscar(t, 0.3), ...(o.pface || {}) }, armL: o.pL || { to: [-60, -210], hand: 'fist', front: true }, armR: o.pR || { to: [56, -214], hand: 'fist', front: true }, tilt: o.ptilt || 0 });
    s += jesusPreso({ ...EB, c: BARRABAS, t, face: faceBarrabas(t, o.bface || {}), bob: Math.sin(t * 2.3) * 2 }).tudo;
    return s;
  }
  // cabeças da multidão de costas, em silhueta, no pé do quadro (coordenadas do quadro; px: quanto anda com a câmera)
  function cabecas(t, px = 0, o = {}) {
    let s = ''; const R = rng(o.seed || 61);
    for (let i = 0; i < 11; i++) { const x = -120 + i * 205 + (R() - 0.5) * 60 - px, k = 1.35 + R() * 0.35, b = (o.bracos || 0) * (0.5 + 0.5 * Math.sin(t * 6 + i * 1.7));
      s += figP(x, 1160 + R() * 70, k, POVO(i), t, { sil: '#1E1614', bracos: b, bob: -Math.abs(Math.sin(t * 5 + i)) * 6 * (o.pula || 0) }); }
    return s;
  }
  // a multidão de frente (o que Pilatos vê do estrado): céu, a cidade lá atrás, fileiras de gente; na frente, dois
  // sacerdotes. k: o quanto gritam (0 a 1); festa: o dia de festa (sem grito, acenando)
  function multidaoFrente(t, k, o = {}) {
    const id = 'pl6Mf' + (UID++), frio = o.frio || 0;
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#86BDEE', '#6C7C96', frio)}"/><stop offset="0.7" stop-color="${mix('#D5E8F7', '#B8BFC9', frio)}"/><stop offset="1" stop-color="#EEE6D6"/></linearGradient><rect x="-800" y="-600" width="3600" height="1400" fill="url(#${id})"/>`;
    s += cloud(((400 + t * 6) % 3000) - 500, 120, 0.8, '#FFFFFF', '#E3E7EE');
    s += cidadeFora(false);
    if (k > 0.05) s += raios(t, 960, 200, { r0: 420, c: '#FFFFFF', op: 0.28 * k, n: 18, seed: 4 });
    s += `<rect x="-800" y="690" width="3600" height="900" fill="#D9C4A0"/>`;
    s += multidao(t, { x0: -560, x1: 2480, y0: 740, y1: 1060, fileiras: 5, n: 15, s0: 0.42, s1: 0.92, c: (i) => POVO(i), seed: o.seed || 12,
      bracos: (i, tt) => (o.festa ? 0.35 * (0.5 + 0.5 * Math.sin(tt * 3 + i)) * (i % 3 === 0 ? 1 : 0) : k * (0.65 + 0.35 * Math.sin(tt * 8 + i * 1.3))),
      pula: o.festa ? 2 : 10 * k, boca: (i, tt) => (o.festa ? 0.3 * (i % 4 === 0 ? 1 : 0) : k * (0.55 + 0.45 * Math.abs(Math.sin(tt * 9 + i)))) });
    if (o.sac !== false) {
      [[520, 1170, 0, false], [1400, 1180, 1, true]].forEach(([x, y, i, fl], j) => {
        const g = Math.abs(Math.sin(t * 7.5 + j * 1.9)), up = k;
        s += F({ x, y, s: 1.0, c: SACERDOTE(i), t, flip: fl, bob: -10 * g * k, tilt: 4 * Math.sin(t * 7 + j),
          face: k > 0.1 ? grita(t, j, k, { look: [0.1, -0.2] }) : bravo(t, j, 0.6, { look: [0.2, -0.2] }),
          armL: { to: [lerp(-112, -168, up), lerp(-150, -470 - 30 * g, up)], hand: 'fist' }, armR: { to: [lerp(112, 168, up), lerp(-150, -470 - 30 * g, up)], hand: 'fist' } });
      });
    }
    return s + tinta('#6C7C9A', 0.18 * frio);
  }
  // a cadeira de juiz no estrado e Pilatos sentado nela (Mateus 27:19). o: face, armL, armR
  const CJ = { x: PRET.CADEIRA[0], y: PRET.CADEIRA[1], s: 0.62 };
  const pilSentado = (t, o = {}) => sentado({ x: CJ.x - 10 * CJ.s, y: CJ.y - 150 * CJ.s, s: 0.5, c: PILATOS, t, face: o.face || {}, armL: o.armL, armR: o.armR, lean: o.lean || 0, tilt: o.tilt || 0 }).tudo;
  // o recado: uma folha com o selo vermelho partido (k: escala). Centro em (0, 0), ~150 de largura em k = 1
  const recado = (k, aberto = 1) => G(0, 0, k, `<g transform="rotate(-4)"><rect x="-76" y="-54" width="152" height="108" rx="6" fill="#FBF3DC" ${stk(5)}/>` +
    [-26, -6, 14, 34].map((y, i) => `<path d="M -54 ${y} l ${[108, 92, 104, 70][i]} 0" stroke="#9C8662" stroke-width="6" stroke-linecap="round" opacity="${r3(0.8 * aberto)}"/>`).join('') +
    `<circle cx="58" cy="-34" r="14" fill="#B23A3A" ${stk(4)}/><path d="M 52 -44 l 10 18" stroke="#7A1E1E" stroke-width="3.5"/></g>`);
  // o quarto do palácio, à noite (a memória do sonho): parede, janela com a lua cheia da Páscoa, a cama baixa, a lamparina
  function quarto(t) {
    let s = `<rect x="-400" y="-300" width="2720" height="1700" fill="#2A3150"/>` + `<g opacity="0.5">${muro(-400, -300, 2320, 760, { base: '#2A3150', line: '#1A1F36' }, 31, 104)}</g>`;
    s += `<path d="M 1320 560 L 1320 260 A 130 130 0 0 1 1580 260 L 1580 560 Z" fill="#141A32" ${stk(7)}/><circle cx="1470" cy="300" r="56" fill="#F4EBCB"/><circle cx="1470" cy="300" r="140" fill="url(#jzGlowW)" opacity="0.35"/><rect x="1300" y="552" width="300" height="26" rx="6" fill="#4A5274" ${stk(5)}/>`;
    s += `<path d="M 1320 560 L 1080 1100 L 1820 1100 L 1580 560 Z" fill="#C9D4F0" opacity="0.08"/>`;
    s += cortina(1220, 200, 120, 400, t, '#5A3A5A', 1);
    s += `<rect x="-400" y="760" width="2720" height="700" fill="#1E2238"/><line x1="-400" y1="760" x2="2320" y2="760" ${stk(5)}/>`;
    // a mesinha e a lamparina quase apagada
    s += `<rect x="1660" y="700" width="200" height="22" rx="6" fill="#6A4A32" ${stk(5)}/><path d="M 1680 722 L 1690 880 M 1840 722 L 1830 880" ${stk(12)}/>` + lamparina(1740, 700, 0.75, t, 0.35);
    return s;
  }
  // a cama (fundo: cabeceira e colchão; frente: o cobertor, que desce quando ela senta). sk: 0 deitada, 1 sentada
  const camaTras = () => `<rect x="300" y="580" width="60" height="300" rx="12" fill="#6A4A32" ${stk(6)}/><rect x="290" y="790" width="1240" height="80" rx="16" fill="#E6DCC6" ${stk(6)}/><rect x="300" y="860" width="1220" height="70" rx="10" fill="#6A4A32" ${stk(6)}/>` +
    `<ellipse cx="460" cy="770" rx="110" ry="40" fill="#F2EBDD" ${stk(6)}/>`;
  function cobertor(sk) {
    const yt = lerp(620, 742, sk), xl = lerp(640, 600, sk);
    return `<path d="M ${f1(xl)} ${f1(yt + 30)} C ${f1(xl + 40)} ${f1(yt - 6)} ${f1(xl + 160)} ${f1(yt - 10)} 880 ${f1(yt + 4)} C 1020 ${f1(lerp(650, 700, sk))} 1220 690 1400 716 C 1480 730 1520 770 1530 830 L 1530 880 L ${f1(xl - 20)} 880 Z" fill="#7C8FC0" ${stk(6)}/>` +
      `<path d="M ${f1(xl + 60)} ${f1(yt + 40)} C ${f1(xl + 200)} ${f1(yt + 20)} 980 760 1100 790 M 1060 740 C 1200 740 1320 760 1440 800" fill="none" stroke="#5E6F9E" stroke-width="6" stroke-linecap="round"/>`;
  }

  // ================================================================ cenas
  // 1. o cartão da 3ª tentativa
  const scTent = (t) => tentativa(t, T.a0, 3, 'BARABBAS');
  // 2. o costume da festa: a praça cheia, gente acenando; a câmera afasta para mostrar quanta gente (Mateus 27:15)
  function scFesta(t) {
    const t0 = T.festa, p = E.out(prog(t, t0, T.gov + 0.2));
    const w = multidaoFrente(t, 0, { festa: true, sac: false, seed: 7 });
    const z = lerp(1.75, 1.08, p), cy = lerp(760, 600, p);
    return out(V(w, lerp(820, 960, p), cy, z), { vig: 1 });
  }
  // 3. "o governador soltava um preso": a câmera sobe da multidão até Pilatos no estrado
  function scGov(t) {
    const t0 = T.gov, p = E.inOut(prog(t, t0, T.dois));
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += F({ ...EP, c: PILATOS, t, face: { blink: piscar(t, 0.3), look: [0, 0.6], lid: 0.2 }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += multidao(t, { x0: -500, x1: 2420, y0: 930, y1: 1240, fileiras: 4, n: 16, s0: 0.62, s1: 0.95, c: (i) => POVO(i), seed: 5, bracos: 0.15, pula: 1, olhar: 0 });
    const z = lerp(1.15, 1.55, p), cy = lerp(820, 500, p);
    return out(V(w, 960, cy, z), { vig: 1 });
  }
  // 4. dois nomes na frente do povo: Pilatos entre os dois, sobre as cabeças da multidão (Mateus 27:16-17)
  function scDois(t) {
    const t0 = T.dois, p = prog(t, t0, T.jesus), ab = E.inOut(prog(t, tPos - 0.25, tPos + 0.3));
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += estrado(t, { pface: { look: [0, 0.5], brow: [[-0.1, 0.3], [-0.1, 0.3]] }, pL: { to: L2([-60, -210], [-190, -300], ab), hand: 'open', front: ab < 0.4 }, pR: { to: L2([56, -214], [190, -300], ab), hand: 'open', front: ab < 0.4 } });
    const cx = 960, cy = lerp(520, 500, p), z = lerp(1.3, 1.45, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, cx, cy, z) + cabecas(t, 0), { vig: 1.05 });
  }
  // 5. "Jesus." e "E Barrabás": a câmera está em Jesus e corre (borrada) até Barrabás, e aproxima dele
  function scNomes(t) {
    const t0 = T.jesus, pan = E.inOut(prog(t, tB - 0.32, tB + 0.08)), vel = Math.sin(PI * pan);
    const ap = E.inOut(prog(t, tB + 0.1, T.inveja));
    const pL = { to: L2([-180, -300], [-60, -210], pan), hand: 'open' }, pR = { to: L2([56, -214], [184, -300], pan), hand: 'open' };
    let w = pretorioFora(t, { hora: 'dia' });
    w += estrado(t, { pface: { look: [lerp(-0.9, 0.9, pan), 0.2] }, pL, pR, bface: { look: [lerp(-0.6, 0.2, ap), 0.5] } });
    const cx = lerp(EJ.x, EB.x, pan), z = lerp(2.35, 2.3, pan) + 0.25 * ap + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    let s = V(w, cx, 450, z);
    if (vel > 0.25) s = `<g filter="url(#jzBlurH)" opacity="${r3(1 - 0.15 * vel)}">${s}</g>` + V(w, cx, 450, z).replace(/^/, `<g opacity="${r3(0.35 * (1 - vel))}">`) + '</g>';
    return out(s, { vig: 1.2 });
  }
  // 6. ele sabia que era inveja (Mateus 27:18): Pilatos olha de lado, para baixo
  function scSabia(t) {
    const t0 = T.inveja, p = prog(t, t0, T.sac), ol = E.inOut(prog(t, t0 + 0.2, t0 + 0.8));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 900, 380, 2.0), 'jzBlur16') + escurece(0.18, '#101828');
    const face = { look: [lerp(0, -0.9, ol), lerp(0.2, 0.75, ol)], blink: piscar(t, 0.4), lid: 0.42 * ol, curve: -0.3, mw: 20, brow: [[0.45 * ol, 0.05], [-0.1, 0.45 * ol]] };
    const w = F({ x: 1080, y: 1500, s: 2.1, c: PILATOS, t, noShadow: true, tilt: -5 * ol, hx: -8 * ol, face, armL: { to: [-110, -160], hand: 'mitt' }, armR: { to: [110, -160], hand: 'mitt' } });
    const z = lerp(1.0, 1.1, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(bg + V(w, lerp(1060, 1000, p), 560, z), { vig: 1.35 });
  }
  // 7. os sacerdotes, de olhar torto, olhando para o estrado
  function scInveja(t) {
    const t0 = T.sac, p = prog(t, t0, T.trib);
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 960, 420, 1.4));
    let w = '';
    [[600, 1180, 1, 0.98, false], [1000, 1160, 0, 1.05, false], [1400, 1185, 2, 0.98, true]].forEach(([x, y, i, k, fl], j) => {
      w += F({ x, y, s: k, c: SACERDOTE(i), t, flip: fl, bob: Math.sin(t * 2 + j) * 2,
        face: { blink: piscar(t, j + 0.5), look: [fl ? 0.55 : -0.55, -0.65], lid: 0.45, brow: [[0.85, 0], [0.5, 0.15]], smirk: 0.45, curve: -0.2, mw: 22 },
        armL: { to: [-30 + j * 4, -200], hand: 'fist', front: true }, armR: { to: [34, -204], hand: 'fist', front: true } });
    });
    const z = lerp(1.18, 1.06, E.inOut(p));
    return out(bg + V(w, lerp(940, 1000, p), 640, z), { vig: 1.25 });
  }
  // 8. sentado no tribunal (Mateus 27:19): Pilatos na cadeira de juiz; o mensageiro chega correndo com o recado
  function scTribunal(t) {
    const t0 = T.trib, p = prog(t, t0, T.mem), corre = prog(t, tRec - 1.3, tRec - 0.1), xm = lerp(520, 1000, E.out(corre)), wk = corre < 0.99 ? t * 14 : null;
    const entrega = E.inOut(prog(t, tRec - 0.15, tRec + 0.35)), pega = E.inOut(prog(t, tRec + 0.25, tRec + 0.7));
    let w = pretorioFora(t, { hora: 'dia', cadeira: true });
    const maoP = L2([-110, -170], [-164, -246], Math.max(entrega * 0.6, pega));
    w += pilSentado(t, { face: { blink: piscar(t, 0.3), look: [lerp(0.1, -0.8, prog(t, tRec - 0.9, tRec - 0.4)), 0.3], curve: -0.15, brow: [[0, 0.1 + 0.3 * entrega], [0, 0.1 + 0.3 * entrega]] },
      armL: { to: maoP, hand: 'open' }, armR: { to: [100, -170], hand: 'mitt' } });
    // o mensageiro: corre inclinado, freia, se curva e estende o recado
    const maoM = L2([118, -170], [196, -252], entrega);
    const leva = pega < 0.6;
    w += F({ x: xm, y: PRET.ESTRADO, s: 0.5, c: MENSAGEIRO, t, walk: wk, lean: corre < 0.99 ? 9 : 6 * entrega, face: { blink: piscar(t, 1.1), look: [0.85, 0.1], open: corre < 0.99 ? 0.35 : 0.15, mouth: corre < 0.99 ? 'o' : null },
      armL: { to: [-100, -160], hand: 'fist' }, armR: { to: maoM, hand: 'fist', prop: leva ? (x, y) => G(x + 10, y - 26, 1, recado(0.62, 0)) : null } });
    if (!leva) w += G(CJ.x - 10 * CJ.s + maoP[0] * 0.5 + 6, CJ.y - 150 * CJ.s + 70 + maoP[1] * 0.5 - 14, 0.5, recado(0.62, 0));
    const z = lerp(1.9, 2.15, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    const cx = lerp(1140, 1110, E.inOut(prog(t, tRec - 1.3, tRec))), cy = lerp(440, 470, p);
    return out(V(w, cx, cy, z), { vig: 1.15 });
  }
  // 9. a memória: a mulher dele, à noite, se debatendo no sonho; acorda assustada e senta, a mão no peito
  function scSonho(t) {
    const t0 = T.mem, tw = tHoje - 0.12, sk = EZ.snap(prog(t, tw, tw + 0.4)), ofega = prog(t, tw + 0.35, tw + 0.6);
    let w = quarto(t) + camaTras();
    const rot = lerp(-84, -6, sk) + Math.sin(t * 3.1) * 2 * (1 - sk), mexe = Math.sin(t * 2.4) * (1 - sk);
    const face = sk < 0.5 ? { blink: 1, brow: [[-0.85, 0.5], [-0.85, 0.5]], curve: -0.55, mw: 22, open: 0.12 * Math.abs(Math.sin(t * 2)) }
      : { blink: 0, wide: 0.85, brow: [[-0.8, 0.75], [-0.8, 0.75]], mouth: 'o', open: 0.4 + 0.3 * Math.abs(Math.sin(t * 7)) * ofega, look: [0.3, -0.1] };
    const L = figGira({ s: 0.9, c: MULHER, t, noShadow: true, tilt: 10 * mexe, hx: 0, bob: -6 * Math.abs(Math.sin(t * 6)) * ofega, face,
      armL: sk < 0.5 ? { to: [-120, -150], hand: 'mitt' } : { to: [-170, -80], hand: 'mitt' },
      armR: sk < 0.5 ? { to: [110, -150], hand: 'mitt' } : { to: L2([110, -150], [26, -236], prog(t, tw + 0.25, tw + 0.6)), hand: 'mitt', front: true } }, rot, 760, 712);
    w += L.tras + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + (sk < 0.5 ? L.bracoR + cobertor(sk) : cobertor(sk) + L.bracoR);
    const z = lerp(1.25, 1.42, E.inOut(prog(t, t0, tw))) + 0.16 * EZ.snap(prog(t, tw, tw + 0.3)), cx = lerp(900, 760, sk), cy = lerp(660, 560, sk);
    const [sx, sy] = tremor(t, tw + 0.05, 8, 0.3);
    return memoria(V(w, cx, cy, z, sx, sy), t, t0);
  }
  // 10. Pilatos lendo o recado, sentado: "sofri muito por causa dele"
  function scLe(t) {
    const t0 = T.le, p = prog(t, t0, T.mat), pe = E.inOut(prog(t, t0 + 0.3, T.mat));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 1220, 380, 2.0), 'jzBlur16') + escurece(0.2, '#101828');
    const P = { x: 960, y: 1360, s: 1.75 };
    let w = F({ ...P, c: PILATOS, t, noShadow: true, tilt: 3 * pe, face: { look: [0, 0.85], blink: 0, wide: 0.3 * pe, curve: -0.35 - 0.3 * pe, mw: 20, open: 0.08 * pe, brow: [[-0.6 * pe, 0.35 + 0.3 * pe], [-0.6 * pe, 0.35 + 0.3 * pe]] },
      armL: { to: [-70, -214], hand: 'mitt', front: true }, armR: { to: [74, -212], hand: 'mitt', front: true } });
    w += G(P.x, P.y - 236 * P.s + Math.sin(t * 14) * 2 * pe, P.s * 1.15, recado(1, 1));
    const z = lerp(1.0, 1.12, E.inOut(p));
    return out(bg + V(w, 960, 560, z), { vig: 1.35 });
  }
  // 11. "Só Mateus conta esse recado": o rolo de Mateus com o recado aceso dentro
  function scMateus(t) {
    const t0 = T.mat, p = prog(t, t0, T.ino), k = pp(t, t0 + 0.05, 0.3), abre = EZ.over(prog(t, t0 + 0.1, t0 + 0.55)), rk = pp(t, pw(48, 'tells', -0.2), 0.4), hl = E.inOut(prog(t, pw(48, 'matthew'), pw(48, 'matthew') + 0.4));
    const dentro = rk > 0.01 ? brilho(0, 60, 170, 0.9 * rk) + G(0, 60, 1.5, miniRecado(rk)) : '';
    const w = fundoMesa(t, 1) + rolo(960, ROLO.y, k, 'Matthew', dentro, { abre, hl, cheio: rk });
    const z = lerp(1.1, 1.38, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, 960, lerp(470, 500, p), z), { vig: 1.3 });
  }
  // 12. "Guarda essa palavra: inocente.": o recado de perto; as outras linhas apagam e a palavra acende em ouro
  function scInocente(t) {
    const t0 = T.ino, p = prog(t, t0, T.conv), apaga = E.inOut(prog(t, tPal - 0.1, tIno)), ouro = EZ.snap(prog(t, tIno - 0.05, tIno + 0.25));
    let w = fundoMesa(t, 0.7);
    let g = `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="#000" opacity="0.3" transform="translate(14 18)"/><rect x="-560" y="-300" width="1120" height="600" rx="14" fill="#FBF3DC" ${stk(8)}/><rect x="-560" y="-300" width="1120" height="600" fill="url(#jzShBody)" opacity="0.5"/>`;
    // as linhas de escrita (ilegíveis), que apagam
    [[-200, 860], [-110, 700], [90, 760], [180, 520]].forEach(([y, wd], i) => { g += `<path d="M ${-wd / 2 - 40} ${y} q 60 -10 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0" stroke="#6A5636" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${wd} 2000" opacity="${r3(0.7 * (1 - 0.75 * apaga))}"/>`; });
    // a palavra
    const cor = mix('#3A2A1C', '#E4A72A', ouro);
    g += brilho(0, -10, 520, 0.85 * ouro);
    g += `<text x="0" y="30" text-anchor="middle" font-family="Gasoek One" font-size="150" letter-spacing="6" fill="${cor}" stroke="${ouro > 0.5 ? '#5A3A12' : 'none'}" stroke-width="5" paint-order="stroke">INNOCENT</text>`;
    g += OP(0.9 * ouro * (1 - prog(t, tIno + 0.2, tIno + 0.9)), `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="#FFF3C8" opacity="0.5" style="mix-blend-mode:screen"/>`);
    w += G(960, 470, 1, g, -2);
    const z = lerp(1.02, 1.12, E.inOut(prog(t, t0, tPal))) + 0.18 * E.inOut(prog(t, tPal, tIno + 0.4)) + 0.05 * EZ.snap(prog(t, tIno, tIno + 0.15)) * (1 - prog(t, tIno + 0.15, tIno + 0.6));
    return out(V(w, 960, 470, z), { vig: 1.4 });
  }
  // 13. os chefes dos sacerdotes convencendo a multidão (Mateus 27:20): cochicham no ouvido e apontam o estrado
  function scConvencem(t) {
    const t0 = T.conv, p = prog(t, t0, T.qual), ap = E.inOut(prog(t, tConv - 0.2, tConv + 0.3));
    let w = pretorioFora(t, { hora: 'meiodia', soldados: true });
    w += F({ ...EP, c: PILATOS, t, face: { blink: piscar(t, 0.3), look: [0, 0.6] }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += multidao(t, { x0: -500, x1: 2420, y0: 920, y1: 1010, fileiras: 2, n: 16, s0: 0.58, s1: 0.68, c: (i) => POVO(i + 1), seed: 19, olhar: 0.3, bracos: 0 });
    const ch = (k) => Math.sin(t * 9 + k) > 0 ? 0.35 : 0.1;
    // cochicho 1 (esquerda)
    w += F({ x: 340, y: 1160, s: 0.92, c: POVO(0), t, bob: Math.sin(t * 3) * 3, tilt: 6, face: { blink: piscar(t, 3), look: [0.6, 0.1], brow: [[-0.2, 0.3], [-0.2, 0.3]] } });
    w += F({ x: 560, y: 1170, s: 0.95, c: SACERDOTE(1), t, flip: true, lean: -7, hx: -14, tilt: -8, face: { blink: piscar(t, 1), look: [0.8, 0.2], lid: 0.35, open: ch(0), mw: 18, brow: [[0.5, 0.1], [0.5, 0.1]] },
      armR: { to: [150, -230], hand: 'mitt' }, armL: { to: [-40, -200], hand: 'fist', front: true } });
    // o que aponta o estrado (no meio)
    w += F({ x: 1000, y: 1180, s: 0.98, c: SACERDOTE(0), t, face: { blink: piscar(t, 2), look: [-0.6, -0.7], lid: 0.2, open: ch(1), brow: [[0.7, 0.1], [0.7, 0.1]] },
      armL: { to: L2([-112, -160], [-200, -440], ap), hand: 'point' }, armR: { to: [40, -200], hand: 'fist', front: true } });
    w += F({ x: 1240, y: 1170, s: 0.92, c: POVO(1), t, flip: true, bob: Math.sin(t * 3 + 1) * 3, face: { blink: piscar(t, 4), look: [0.7, -0.5 * ap], brow: [[0.3 * ap, 0.2], [0.3 * ap, 0.2]] } });
    // cochicho 2 (direita)
    w += F({ x: 1500, y: 1170, s: 0.95, c: SACERDOTE(3), t, lean: 7, hx: 14, tilt: 8, face: { blink: piscar(t, 5), look: [0.8, 0.2], lid: 0.35, open: ch(2), mw: 18, brow: [[0.5, 0.1], [0.5, 0.1]] },
      armR: { to: [150, -230], hand: 'mitt' }, armL: { to: [-40, -200], hand: 'fist', front: true } });
    w += F({ x: 1720, y: 1160, s: 0.92, c: POVO(2), t, flip: true, bob: Math.sin(t * 3 + 2) * 3, tilt: -6, face: { blink: piscar(t, 6), look: [0.6, 0.1], brow: [[0.4, 0.2], [0.4, 0.2]] } });
    const z = lerp(1.32, 1.22, E.inOut(p)), cx = lerp(700, 1220, E.inOut(p));
    return out(V(w, cx, 640, z), { vig: 1.1 });
  }
  // 14. "Qual dos dois vocês querem que eu solte?": Pilatos no estrado, os braços abertos para os dois (Mateus 27:21)
  function scQual(t) {
    const t0 = T.qual, p = prog(t, t0, T.barr), v = falaEntre(t, seg(51), fim(51)), ab = E.inOut(prog(t, t0 + 0.1, t0 + 0.6));
    let w = pretorioFora(t, { hora: 'meiodia', soldados: true });
    w += estrado(t, { pface: { look: [0, 0.6], open: v, mw: 22, brow: [[-0.25, 0.45], [-0.25, 0.45]], curve: -0.1 }, pL: { to: L2([-60, -210], [-196, -300], ab), hand: 'open' }, pR: { to: L2([56, -214], [196, -300], ab), hand: 'open' } });
    const z = lerp(1.55, 1.78, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.25)));
    return out(V(w, 960, lerp(470, 450, p), z) + cabecas(t, 0, { seed: 63 }), { vig: 1.1 });
  }
  // 15, 17, 19. a multidão grita: "Barrabás!", "Crucifica-o!" e "gritavam ainda mais alto"
  function cenaGrito(a, b, k, z0, z1, frio, o = {}) {
    return (t) => {
      const p = prog(t, a, b), sobe = EZ.snap(prog(t, a, a + 0.18));
      const kk = k * lerp(0.6, 1, sobe);
      let w = multidaoFrente(t, kk, { frio, seed: o.seed || 12 });
      const soco = 0.08 * EZ.snap(prog(t, a + 0.02, a + 0.14)) * (1 - E.inOut(prog(t, a + 0.14, a + 0.6)));
      const z = (o.afasta ? lerp(z0, z1, E.inOut(prog(t, a, b - 0.3))) : lerp(z0, z1, E.inOut(p))) + soco;
      const amp = (o.treme || 10) * kk, sx = Math.sin(t * 47) * amp + tremor(t, a + 0.05, 16 * k, 0.35)[0], sy = Math.cos(t * 39) * amp * 0.7;
      return out(V(w, 960, o.cy || 560, z, sx, sy), { vig: 1.2 + 0.4 * frio });
    };
  }
  // 16. "Que farei então com Jesus?": Pilatos, mais perto, mostra Jesus com a mão (Mateus 27:22)
  function scQue(t) {
    const t0 = T.que, p = prog(t, t0, T.cruc), v = falaEntre(t, seg(53), fim(53)), mo = E.inOut(prog(t, t0 + 0.05, t0 + 0.5));
    let w = pretorioFora(t, { hora: 'meiodia' });
    w += estrado(t, { pface: { look: [lerp(-0.2, -0.85, mo), 0.35], open: v, mw: 22, brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3 }, ptilt: -5 * mo,
      pL: { to: L2([-60, -210], [-206, -290], mo), hand: 'open' }, pR: { to: [56, -214], hand: 'fist', front: true } });
    const z = lerp(2.3, 2.5, E.inOut(p)), cx = lerp(880, 860, p);
    return out(V(w, cx, 450, z) + tinta('#6C7C9A', 0.08), { vig: 1.25 });
  }
  // 18. "Por quê? Que crime ele cometeu?": Pilatos quase pedindo, as mãos abertas (Mateus 27:23)
  function scPorque(t) {
    const t0 = T.pq, p = prog(t, t0, T.grit), v = falaEntre(t, seg(55), fim(55)), g = Math.sin(t * 6.5);
    let bg = desfoca(V(pretorioFora(t, { hora: 'meiodia' }), 960, 380, 1.6), 'jzBlur16') + escurece(0.22, '#101828');
    const P = { x: 960, y: 1090, s: 1.2 };
    const w = F({ ...P, c: PILATOS, t, noShadow: true, tilt: 3 * g, bob: 3 * g, lean: -2,
      face: { look: [0, 0.15], blink: 0, wide: 0.25, open: v, mw: 22, curve: -0.45, brow: [[-0.85, 0.75], [-0.85, 0.75]] },
      armL: { to: [-158 - 8 * g, -236 - 10 * g], hand: 'open' }, armR: { to: [162 + 8 * g, -236 - 10 * g], hand: 'open' } });
    const z = lerp(1.04, 1.16, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.25)));
    return out(bg + V(w, 960, 560, z) + tinta('#6C7C9A', 0.1), { vig: 1.4 });
  }

  const cenas = [
    { a: T.a0, b: T.festa, f: scTent, ref: null, cut: true },
    { a: T.festa, b: T.gov, f: scFesta, ref: [[seg(42) + 1.2, 'Matthew 27:15']], cut: true },
    { a: T.gov, b: T.dois, f: scGov, ref: null, cut: true },
    { a: T.dois, b: T.jesus, f: scDois, ref: [[seg(43), 'Matthew 27:16-17']], cut: true },
    { a: T.jesus, b: T.inveja, f: scNomes, ref: null, cut: true },
    { a: T.inveja, b: T.sac, f: scSabia, ref: [[seg(45), 'Matthew 27:18']], cut: true },
    { a: T.sac, b: T.trib, f: scInveja, ref: null, cut: true },
    { a: T.trib, b: T.mem, f: scTribunal, ref: [[seg(46), 'Matthew 27:19']], cut: true },
    { a: T.mem, b: T.le, f: scSonho, ref: null, cut: true },
    { a: T.le, b: T.mat, f: scLe, ref: null, cut: true },
    { a: T.mat, b: T.ino, f: scMateus, ref: null, cut: true },
    { a: T.ino, b: T.conv, f: scInocente, ref: null, cut: true },
    { a: T.conv, b: T.qual, f: scConvencem, ref: [[seg(50), 'Matthew 27:20']], cut: true },
    { a: T.qual, b: T.barr, f: scQual, ref: [[seg(51), 'Matthew 27:21']], cut: true },
    { a: T.barr, b: T.que, f: cenaGrito(T.barr, T.que, 0.85, 1.18, 1.26, 0.2), ref: null, cut: true },
    { a: T.que, b: T.cruc, f: scQue, ref: [[seg(53), 'Matthew 27:22']], cut: true },
    { a: T.cruc, b: T.pq, f: cenaGrito(T.cruc, T.pq, 1, 1.42, 1.5, 0.45, { seed: 14, cy: 600, treme: 13 }), ref: null, cut: true },
    { a: T.pq, b: T.grit, f: scPorque, ref: [[seg(55), 'Matthew 27:23']], cut: true },
    { a: T.grit, b: T.fim, f: cenaGrito(T.grit, T.fim, 1, 1.6, 1.15, 0.6, { seed: 12, afasta: true, treme: 12, cy: 610 }), ref: null, cut: true },
  ];

  // ================================================================ sons (o instante vem da animação)
  const som = [
    [T.a0 + 0.3, 'marca', 0.5], [T.a0 + 0.3, 'tambor', 0.42],
    [T.festa, 'festa', 0.3, T.gov - T.festa + 0.6], [T.festa, 'multidao', 0.3, T.qual - T.festa],
    [T.gov, 'whoosh2', 0.3], [tPos - 0.2, 'pano', 0.3],
    [tB - 0.34, 'whoosh2', 0.55],
    [T.sac, 'whoosh2', 0.2],
    [tRec - 1.3, 'corrida', 0.42], [tRec + 0.3, 'pergaminho', 0.4],
    [T.mem, 'projetor', 0.3, T.le - T.mem], [T.mem, 'grilos', 0.3, T.le - T.mem], [tHoje - 0.1, 'coracao', 0.6],
    [T.le + 0.1, 'pergaminho', 0.3],
    [T.mat + 0.1, 'pergaminho', 0.45], [pw(48, 'tells', -0.2), 'pena', 0.32],
    [tPal - 0.6, 'riser', 0.32], [tIno - 0.05, 'ceu_abre', 0.38], [tIno, 'sino_grave', 0.3],
    [T.conv, 'multidao', 0.38, T.barr - T.conv],
    [T.barr, 'clamor', 0.62, 1.3], [T.barr + 0.05, 'tambor', 0.32],
    [T.cruc, 'clamor', 0.75, 1.0], [T.cruc + 0.05, 'tambor', 0.5],
    [T.grit, 'clamor', 0.85, T.fim - T.grit], [T.grit + 0.05, 'tambor', 0.4],
  ];
  return { cenas, som };
})();
