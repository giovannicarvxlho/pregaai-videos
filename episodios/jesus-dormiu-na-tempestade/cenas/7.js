// Bloco 7: o fim (frases 53 a 57; de LIMITES[6] = at(53) a LIMITES[7] = AUDIO_END + 0,2; o cartão final vem depois,
// pelo montar.cjs). Marcos 4:41 e a memória de Marcos 2:11-12.
// Os discípulos olham para Jesus, apavorados, e depois uns para os outros, cochichando a pergunta (bocas); a memória em
// sépia de Jesus curando um doente que se levanta da maca; o céu de estrelas descendo até o mar parado; os quatro
// selos que se juntam no pergaminho; a pessoa de hoje vendo a chuva parar na janela; o barco no mar calmo ao
// amanhecer, Jesus sentado entre os discípulos, o silêncio dele; e o sol nascendo, o barco chegando à outra margem.
const BLOCO_7 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');

  // ================================================================ tempos
  const T = {
    ini: LIMITES[6], apav: wt(53, 'apavorados'), olhando: wt(53, 'olhando') - 0.25, quem: wt(53, 'Quem') - 0.3,
    cura: at(54), curar: wt(54, 'curar'), mas: wt(54, 'mas') - 0.25,
    selos: at(55), junta: wt(55, 'junta'), quatro: wt(55, 'quatro'), entende: wt(55, 'entende') - 0.25, claro: wt(55, 'noite') - 0.3,
    aurora: at(56), com: wt(56, 'com') - 0.25, silencio: wt(56, 'o') - 0.3,
    sol: at(57), chega: wt(57, 'palavra'),
    fim: LIMITES[7],
  };

  // ================================================================ peças deste bloco
  // o reflexo do barco no mar liso (o desenho espelhado na linha d'água, recortado abaixo dela)
  function reflexo(svg, yw, op = 0.32, o = {}) {
    const id = 'b7rf' + (UID++), r = rng(o.seed || 3);
    let s = `<clipPath id="${id}"><rect x="-3000" y="${f1(yw + 2)}" width="8000" height="4000"/></clipPath>`;
    s += `<g clip-path="url(#${id})"><g opacity="${r3(op)}" transform="translate(0 ${f1(2 * yw)}) scale(1 -1)">${svg}</g>`;
    for (let i = 0; i < 14; i++) { const y = yw + 8 + i * 22, x = (o.x0 ?? 300) + r() * (o.w ?? 1300), wd = 80 + r() * 220; s += `<line x1="${f1(x + Math.sin((o.t || 0) * 1.5 + i) * 8)}" y1="${f1(y)}" x2="${f1(x + wd)}" y2="${f1(y)}" stroke="${o.cor || '#9AA8C8'}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`; }
    return s + '</g>';
  }
  // rosto de quem acabou de ver o mar obedecer: olho arregalado, sobrancelha lá em cima, boca fechada
  const pasmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), wide: 1, brow: [[-0.35, 0.9], [-0.35, 0.9]], curve: -0.12, mw: 16, ...o });
  // o barco parado na noite calma (o mesmo lugar do bloco 6): os quatro sentados e Jesus de pé na proa, olhando o mar.
  // o.d(k): opções de cada discípulo (face, lean, armR, boca...)
  const SENTADOS = [{ i: 3, x: -700 }, { i: 0, x: -400 }, { i: 2, x: -100 }, { i: 1, x: 200 }];
  const PERTO = { x: 760, y: 930, s: 0.85 };
  function barcoNoite(t, o = {}) {
    const B = barcoGal(t, { x: o.x ?? PERTO.x, y: o.y ?? PERTO.y, s: o.s ?? PERTO.s, vela: 'cheia', vento: 0.05, agua: 0.4, hora: 'noite', lamparina: 1, remos: false });
    let gente = '';
    SENTADOS.forEach((d, k) => {
      const e = o.d ? o.d(k) : {};
      gente += fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: MOLHADO(DISC(d.i)), t, lean: e.lean || 0, tilt: e.tilt || 0, face: pasmo(t, d.i + 2, e.face || {}),
        armL: e.armL || { to: [-60, -150], hand: 'mitt' }, armR: e.armR || { to: [70, -150], hand: 'mitt' } }).tudo;
    });
    gente += fig({ x: BARCO.PROA[0] - 60, y: BARCO.PROA[1], s: 1, c: MOLHADO(JESUS), t, cloakWind: 0, face: { blink: piscar(t, 5), look: [0.9, -0.05], brow: [[0, 0.18], [0, 0.18]], curve: 0.18, lid: 0.04, mw: 22 } }).tudo;
    return { B, barco: B.tudo(gente) };
  }
  const noiteCalma = (t, o = {}) => ceu('noite', t, { luaX: o.luaX ?? 300, luaY: o.luaY ?? 170 }) + montanhas(t, { y: o.y ?? 560, hora: 'noite', alto: 0.55 }) + marGal(t, { y: o.y ?? 560, bravo: 0, hora: 'noite', reflexo: o.luaX ?? 300, estrelas: 50 });
  // a mesa de madeira escura sob o pergaminho (a mesma do bloco 1)
  function mesa(t) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, 0.32 + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }

  // ================================================================ 53. "Quem é este que até o vento e o mar lhe obedecem?"
  // (a) "Logo depois, os discípulos ficaram apavorados": começa em Jesus, de pé, olhando o mar parado; a câmera corre
  // até os discípulos, que não tiram os olhos dele
  function scApavorados(t) {
    const { barco } = barcoNoite(t, { d: (k) => ({ face: { look: [0.85, -0.45 - 0.08 * k] } }) });
    const s = noiteCalma(t) + barco;
    const p = E.inOut(prog(t, T.ini + 0.5, T.apav + 0.2));
    return out(V(s, lerp(1440, 760, p), lerp(560, 610, p), lerp(1.7, 1.5, p) + 0.04 * prog(t, T.apav, T.olhando)), { vig: 1.45 });
  }
  // (b) "olhando uns para os outros e perguntando": os olhos saem de Jesus e vão de um para o outro
  function scUnsOutros(t) {
    const q = (dt) => E.inOut(prog(t, T.olhando + dt, T.olhando + dt + 0.25));
    const aJesus = [0.85, -0.45];
    const olhar = [
      L2(aJesus, [0.9, 0.05], q(0.25)),                                                  // 3 olha para o 0
      L2(L2(aJesus, [0.9, 0.05], q(0.25)), [-0.9, 0.05], q(1.1)),                        // 0: para o 2, depois para o 3
      L2(L2(aJesus, [-0.9, 0.05], q(0.35)), [0.9, 0.05], q(1.3)),                        // 2: para o 0, depois para o 1
      L2(aJesus, [-0.9, 0.05], q(0.5)),                                                  // 1 olha para o 2
    ];
    const { barco } = barcoNoite(t, { d: (k) => ({ face: { look: olhar[k] }, tilt: olhar[k][0] * 5 }) });
    const s = noiteCalma(t) + barco;
    return out(V(s, lerp(620, 660, prog(t, T.olhando, T.quem)), 600, lerp(1.55, 1.62, prog(t, T.olhando, T.quem))), { vig: 1.45 });
  }
  // (c) "Quem é este...?": dois deles cochicham, de perto; o mais novo pergunta com a mão do lado da boca, o mais velho
  // completa, os dois espiando Jesus (fora do quadro, à direita)
  function scCochicho(t) {
    const bA = falaEntre(t, wt(53, 'Quem'), wt(53, 'até') - 0.05), bB = falaEntre(t, wt(53, 'até'), fim(53));
    const espia = Math.sin(PI * prog(t, wt(53, 'vento') - 0.1, wt(53, 'mar') + 0.5));
    const { B, barco } = barcoNoite(t, { d: (k) => {
      if (k === 2) return { lean: -4, tilt: -5, face: { look: L2([-0.9, 0.1], [0.9, -0.4], espia), open: bA, brow: [[-0.3, 0.8], [-0.3, 0.8]] }, armL: { to: [-118, -335], hand: 'open' } };
      if (k === 1) return { lean: 3, tilt: 5, face: { look: L2([0.9, 0.1], [0.9, -0.4], espia), open: bB, brow: [[-0.3, 0.8], [-0.3, 0.8]] } };
      return { face: { look: [0.85, -0.45] } };
    } });
    const s = noiteCalma(t) + barco;
    const [hx, hy] = B.pos(-250, BARCO.PISO + 120 - 398);
    return out(V(s, hx, hy + 40, lerp(2.0, 2.1, prog(t, T.quem, T.cura))), { vig: 1.5 });
  }

  // ================================================================ 54. já tinham visto Jesus curar doentes
  // (a) memória em sépia: o doente sentado na maca; Jesus estende a mão aberta e ele se levanta (Marcos 2:11-12)
  const DOENTE = { skin: '#C68B59', hair: '#3A2A22', hairType: 'short', beard: true, beardLen: 10, robe: '#9A8E7A', sash: '#6A5E4A', shoe: '#5A3A22' };
  function scCura(t) {
    const u = prog(t, T.cura, T.mas), k = 1 - E.inOut(prog(t, T.curar - 0.2, T.curar + 0.45)), alegria = E.out(prog(t, T.curar + 0.2, T.curar + 0.7));
    let s = ceu('dia', t, { nuvens: false }) + rect(-600, 560, 3120, 1100, '#D9BE8E');
    // a casa de fundo e o povo olhando
    s += `<rect x="200" y="210" width="760" height="380" fill="#E2CDA4" ${stk(6)}/><rect x="180" y="190" width="800" height="36" fill="#B89A6A" ${stk(5)}/><rect x="470" y="380" width="150" height="210" rx="70" fill="#5A4636" ${stk(5)}/><rect x="760" y="300" width="90" height="80" fill="#5A4636" ${stk(5)}/>`;
    s += `<rect x="1320" y="260" width="620" height="330" fill="#E8D6B0" ${stk(6)}/><rect x="1300" y="240" width="660" height="34" fill="#B89A6A" ${stk(5)}/>`;
    s += multidao(t, { x0: 100, x1: 1900, y0: 620, y1: 660, fileiras: 2, n: 9, s0: 0.42, s1: 0.5, c: POVO, olhar: 0.2, seed: 21, bracos: (i, tt) => alegria * (i % 3 === 0 ? 0.7 + 0.2 * Math.sin(tt * 6 + i) : 0) });
    // a maca (pano entre duas varas)
    s += `<line x1="1000" y1="836" x2="1460" y2="836" stroke="#6A4A2A" stroke-width="14" stroke-linecap="round"/><path d="M 1030 812 L 1430 812 L 1420 842 L 1040 842 Z" fill="#E8DFD3" ${stk(5)}/><line x1="1000" y1="806" x2="1460" y2="806" stroke="#6A4A2A" stroke-width="14" stroke-linecap="round"/>`;
    // o doente: sentado na maca (fraco) e, na palavra de Jesus, de pé, de braços para cima
    const face = { blink: piscar(t, 4), look: L2([-0.8, -0.2], [-0.7, -0.4], alegria), lid: 0.35 * (1 - alegria), wide: 0.7 * alegria, brow: [[-0.4 + 0.2 * alegria, 0.3 + 0.5 * alegria], [-0.4 + 0.2 * alegria, 0.3 + 0.5 * alegria]], curve: lerp(-0.15, 0.45, alegria), mw: 20 };
    const bracos = { armL: { to: L2([-70, -120], [-170, -470], alegria), hand: alegria > 0.5 ? 'open' : 'mitt' }, armR: { to: L2([70, -120], [170, -470], alegria), hand: alegria > 0.5 ? 'open' : 'mitt' } };
    const D = k > 0.03 ? sentado({ x: 1230, y: 812, s: 0.9, k, c: DOENTE, t, flip: true, face, ...bracos }).tudo : fig({ x: 1230, y: 812, s: 0.9, c: DOENTE, t, flip: true, face, ...bracos, bob: -Math.abs(Math.sin(t * 7)) * 10 * alegria }).tudo;
    // Jesus de pé, a mão aberta estendida para ele (sem luz nenhuma saindo da mão)
    const J = fig({ x: 700, y: 860, s: 0.95, c: JESUS, t, face: { blink: piscar(t, 5), look: [0.9, 0.2], curve: 0.3, brow: [[0.05, 0.2], [0.05, 0.2]], lid: 0.05 }, armR: { to: L2([110, -150], [250, -300], E.out(prog(t, T.cura + 0.2, T.cura + 0.7))), hand: 'open' } }).tudo;
    s += J + D;
    return memoria(V(s, lerp(980, 1000, u), lerp(560, 580, u), lerp(1.12, 1.2, E.inOut(u))), t, T.cura);
  }
  // (b) "mas nunca tinham visto ele mandar na natureza": do céu de estrelas a câmera desce até o mar parado e o barco
  function scNatureza(t) {
    const u = E.inOut(prog(t, T.mas, T.selos)), yw = 760;
    const B = barcoGal(t, { x: 960, y: yw, s: 0.32, vela: 'cheia', vento: 0.05, agua: 0.4, hora: 'noite', lamparina: 1, remos: false });
    const gente = SENTADOS.map((d) => fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: MOLHADO(DISC(d.i)), t }).tudo).join('') + fig({ x: BARCO.PROA[0] - 60, y: BARCO.PROA[1], s: 1, c: MOLHADO(JESUS), t, cloakWind: 0 }).tudo;
    const barco = B.tudo(gente);
    const s = ceu('noite', t, { luaX: 1380, luaY: 40 }) + montanhas(t, { y: 600, hora: 'noite', alto: 0.55 }) + marGal(t, { y: 600, bravo: 0, hora: 'noite', reflexo: 1380, estrelas: 50 }) + reflexo(barco, yw, 0.33, { x0: 500, w: 900, t }) + barco;
    return out(V(s, 960, lerp(120, 600, u), lerp(1.05, 1.0, u)), { vig: 1.35 });
  }

  // ================================================================ 55. as quatro respostas juntas
  // (a) "Quando você junta essas quatro respostas": os quatro selos, cada um num canto do pergaminho, correm para o meio
  const CANTO = [[-440, -200], [440, -200], [-440, 210], [440, 210]], JUNTO = [[-86, -86], [86, -86], [-86, 86], [86, 86]];
  function scJuntas(t) {
    const k = E.inOut(prog(t, T.junta - 0.15, T.junta + 0.45)), bate = prog(t, T.junta + 0.45, T.junta + 1.2), PY = 460;
    let s = mesa(t) + pergaminhoMarcos(t, { y: PY, selos: 4, seloPos: (i) => L2(CANTO[i], JUNTO[i], k), seloS: lerp(0.5, 0.64, k) });
    if (bate > 0 && bate < 1) s += brilho(960, PY, 420 + 200 * bate, 0.7 * (1 - bate)) + `<circle cx="960" cy="${PY}" r="${f1(200 + 300 * E.out(bate))}" fill="none" stroke="#E8B84A" stroke-width="${f1(10 * (1 - bate) + 2)}" opacity="${r3(1 - bate)}"/>`;
    s += brilho(960, PY, 330, 0.35 * prog(t, T.junta + 0.45, T.quatro + 0.3) * (1 + 0.1 * Math.sin(t * 4)));
    const z = lerp(1.0, 1.28, E.inOut(prog(t, T.junta, T.entende)));
    return out(V(s, 960, lerp(470, PY, prog(t, T.selos, T.entende)), z, tremor(t, T.junta + 0.45, 7, 0.3)), { vig: 1.4 });
  }
  // (b) "entende o que aquela noite ensina para sua vida até hoje": a pessoa de hoje no quarto; no "noite" a chuva da
  // janela para, as nuvens abrem e aparece a lua; ela levanta os olhos e o rosto se acalma
  function janelaClara(t, k, jx = 1420) {
    if (k <= 0.01) return '';
    const x0 = jx - 230, x1 = jx + 230, y0 = 150, y1 = 640, id = 'b7jn' + (UID++), r = rng(17);
    let g = rect(x0, y0, x1 - x0, y1 - y0, '#1A2448');
    for (let i = 0; i < 26; i++) g += `<circle cx="${f1(x0 + r() * 460)}" cy="${f1(y0 + r() * 380)}" r="${f1(1.5 + r() * 2.5)}" fill="#F3EEDC" opacity="${r3(0.4 + 0.5 * r())}"/>`;
    g += `<circle cx="${jx + 90}" cy="260" r="150" fill="url(#jzGlowW)" opacity="0.4"/><circle cx="${jx + 90}" cy="260" r="40" fill="#F3EBD2"/><circle cx="${jx + 106}" cy="251" r="35" fill="#1A2448"/>`;
    g += `<path d="M ${x0} 560 L ${x0 + 90} 520 L ${x0 + 150} 540 L ${x0 + 240} 500 L ${x0 + 330} 530 L ${x1} 510 L ${x1} ${y1} L ${x0} ${y1} Z" fill="#070A12"/>`;
    let s = `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath><g clip-path="url(#${id})" opacity="${r3(k)}">${g}</g>`;
    // o caixilho por cima de novo
    s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="#3A3A44" stroke-width="22"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" ${stk(6)}/><line x1="${jx}" y1="${y0}" x2="${jx}" y2="${y1}" stroke="#3A3A44" stroke-width="16"/><line x1="${x0}" y1="${(y0 + y1) / 2}" x2="${x1}" y2="${(y0 + y1) / 2}" stroke="#3A3A44" stroke-width="16"/>`;
    // o luar entrando no quarto
    s += `<path d="M ${x0} ${y1 + 26} L ${x1} ${y1 + 26} L ${x1 + 260} 1500 L ${x0 - 420} 1500 Z" fill="#C8D6F0" opacity="${r3(0.1 * k)}"/>`;
    return s;
  }
  function scHoje(t) {
    const Q = quartoHoje(t), claro = E.inOut(prog(t, T.claro, T.claro + 1.4)), olha = E.inOut(prog(t, T.entende + 0.5, T.entende + 1.1));
    const face = { blink: piscar(t, 3), look: L2([0.1, 0.5], [0.9, -0.5], olha), brow: [[lerp(-0.5, -0.1, claro), lerp(0.4, 0.2, claro)], [lerp(-0.5, -0.1, claro), lerp(0.4, 0.2, claro)]], curve: lerp(-0.3, 0.2, claro), lid: lerp(0.25, 0.1, olha) };
    const p = sentado({ x: 700, y: 690, s: 0.9, c: HOJE, t, face, armL: { to: [-60, -170] }, armR: { to: [70, -170] } });
    const s = Q.fundo + janelaClara(t, claro) + p.tudo + Q.frente;
    const u = prog(t, T.entende, T.aurora);
    return out(V(s, lerp(900, 980, E.inOut(u)), lerp(520, 500, u), lerp(1.08, 1.2, E.inOut(u))), { vig: 1.4 });
  }

  // ================================================================ 56. ao amanhecer: Jesus no barco, com eles
  // o barco ao amanhecer, com os discípulos remando devagar e Jesus sentado no meio deles
  const REMAM = [{ i: 0, x: -660 }, { i: 2, x: -330 }, { i: 1, x: 330 }, { i: 4, x: 640 }];
  function barcoAurora(t, o = {}) {
    const rem = t * 2.2;
    const B = barcoGal(t, { x: o.x, y: o.y, s: o.s, rot: balanco(t, 0.06, 2).rot, vela: 'cheia', vento: 0.4, agua: 0.12, hora: 'aurora', remos: o.remos !== false, remada: rem, lamparina: 0.5 });
    let gente = '';
    REMAM.forEach((d, k) => {
      const ph = o.remos === false ? 0 : Math.sin(rem + k), mao = o.remos === false ? [130, -150] : [95 + 45 * ph, -190 + 18 * ph];
      gente += fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: DISC(d.i), t, lean: 5 * ph, face: { blink: piscar(t, d.i + 1), look: d.x < 0 ? [0.9, 0.1] : [-0.9, 0.1], curve: 0.12 }, flip: d.x > 0, armL: { to: [mao[0] - 150, mao[1]], hand: 'fist' }, armR: { to: mao, hand: 'fist' } }).tudo;
    });
    gente += fig({ x: 0, y: BARCO.PISO + 120, s: 1, c: JESUS, t, face: { blink: piscar(t, 5), look: o.look || [0.7, 0.2], curve: 0.25, brow: [[-0.1, 0.15], [-0.1, 0.15]], lid: 0.15, mw: 22, ...(o.face || {}) }, armL: { to: [-70, -150], hand: 'mitt' }, armR: { to: [80, -150], hand: 'mitt' } }).tudo;
    return { B, barco: B.tudo(gente) };
  }
  const manha = (t, o = {}) => ceu('aurora', t, { solX: o.solX ?? 1500, solY: o.solY ?? 640 }) + montanhas(t, { y: o.y ?? 600, hora: 'aurora', alto: 0.5 }) + marGal(t, { y: o.y ?? 600, bravo: 0, hora: 'aurora', reflexo: o.solX ?? 1500, reflexoOp: o.reflexoOp ?? 0.6 });
  // (a) "Se Jesus mandou você atravessar e está": o barco atravessa o lago parado na primeira luz
  function scAurora(t) {
    const u = prog(t, T.aurora, T.com), yw = 790;
    const { barco } = barcoAurora(t, { x: lerp(760, 960, u), y: yw, s: 0.36 });
    const s = manha(t) + reflexo(barco, yw, 0.3, { x0: 500, w: 900, t, cor: '#FFE8CC' }) + barco;
    return out(V(s, lerp(900, 1020, u), 520, lerp(1.0, 1.06, u)), { vig: 1.3 });
  }
  // (b) "com você no barco": de perto, ele sentado no meio deles
  const PERTO_A = { x: 960, y: 940, s: 0.8, remos: false };
  function scEntre(t) {
    const u = prog(t, T.com, T.silencio);
    const { barco } = barcoAurora(t, PERTO_A);
    const s = manha(t, { y: 560, solX: 1700 }) + barco;
    return out(V(s, 960, 600, lerp(1.2, 1.26, u)), { vig: 1.35 });
  }
  // (c) "o silêncio dele não é abandono": o rosto dele, calado e sereno, olhando para eles (boca fechada)
  function scSilencio(t) {
    const u = prog(t, T.silencio, T.sol);
    const { B, barco } = barcoAurora(t, { ...PERTO_A, look: L2([0.6, 0.3], [-0.6, 0.35], E.inOut(prog(t, T.silencio + 0.9, T.silencio + 1.5))), face: { curve: 0.42, brow: [[0, 0.32], [0, 0.32]], lid: 0 } });
    const s = manha(t, { y: 560, solX: 1700 }) + barco;
    const [hx, hy] = B.pos(0, BARCO.PISO + 120 - 398);
    return out(V(s, hx + 40, hy + 40, lerp(2.3, 2.45, E.inOut(u))), { vig: 1.45 });
  }

  // ================================================================ 57. o sol nasce e o barco chega à outra margem
  function scChegada(t) {
    const u = prog(t, T.sol, T.fim), sobe = E.out(prog(t, T.sol, T.sol + 3.4)), vai = E.out(prog(t, T.sol, T.chega)), yw = 800;
    const solY = lerp(640, 330, sobe), bx = lerp(520, 1120, vai);
    const B = barcoGal(t, { x: bx, y: yw, s: 0.42, rot: balanco(t, 0.04, 3).rot, vela: 'cheia', vento: 0.3, agua: 0.1, hora: 'aurora', remada: t * 2.2 * (1 - prog(t, T.chega - 0.4, T.chega)), lamparina: 0.3 });
    const gente = REMAM.map((d) => fig({ x: d.x, y: BARCO.PISO + 120, s: 1, c: DISC(d.i), t, flip: d.x > 0 }).tudo).join('') + fig({ x: 0, y: BARCO.PISO + 120, s: 1, c: JESUS, t, face: { look: [0.9, -0.1], curve: 0.25 } }).tudo;
    const barco = B.tudo(gente);
    let s = ceu('aurora', t, { solX: 1560, solY }) + montanhas(t, { y: 600, hora: 'aurora', alto: 0.5 }) + marGal(t, { y: 600, bravo: 0, hora: 'aurora', reflexo: 1560, reflexoOp: 0.4 + 0.6 * sobe });
    s += praia(t, { lado: 'dir', yh: 600, topo: 1750, base: 1100, hora: 'aurora' }) + reflexo(barco, yw, 0.28, { x0: 200, w: 1000, t, cor: '#FFE8CC' }) + barco;
    s += passaros(t, 4, 240, 7);
    return out(V(s, lerp(1180, 1140, E.inOut(u)), lerp(400, 560, E.inOut(prog(t, T.sol, T.chega))), lerp(1.08, 1.0, E.inOut(u))), { vig: 1.25 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.ini, b: T.olhando, f: scApavorados, ref: 'Marcos 4:41', cut: true },
    { a: T.olhando, b: T.quem, f: scUnsOutros, ref: null, cut: true },
    { a: T.quem, b: T.cura, f: scCochicho, ref: null, cut: true },
    { a: T.cura, b: T.mas, f: scCura, ref: 'Marcos 2:11-12', cut: true },
    { a: T.mas, b: T.selos, f: scNatureza, ref: null, cut: true },
    { a: T.selos, b: T.entende, f: scJuntas, ref: null, cut: true },
    { a: T.entende, b: T.aurora, f: scHoje, ref: null, cut: true },
    { a: T.aurora, b: T.com, f: scAurora, ref: null },
    { a: T.com, b: T.silencio, f: scEntre, ref: null, cut: true },
    { a: T.silencio, b: T.sol, f: scSilencio, ref: null, cut: true },
    { a: T.sol, b: T.fim, f: scChegada, ref: null },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [T.apav - 0.1, 'coracao', 0.35],                                                   // o susto de quem viu o mar obedecer
    [T.olhando + 0.25, 'pano', 0.25],                                                  // as cabeças virando
    [T.cura, 'projetor', 0.3], [T.curar - 0.2, 'pano', 0.35], [T.curar + 0.25, 'multidao', 0.3], // a memória da cura
    [T.mas + 0.1, 'whoosh2', 0.2],                                                     // a câmera desce do céu
    [T.selos, 'pergaminho', 0.35], [T.junta - 0.1, 'whoosh2', 0.35], [T.junta + 0.45, 'carimbo', 0.5], [T.quatro, 'ceu_abre', 0.3],
    [T.entende, 'chuva', 0.3, T.claro + 0.8 - T.entende], [T.claro + 0.3, 'ceu_abre', 0.25], // a chuva da janela para
    [T.aurora, 'brisa', 0.3, T.fim - T.aurora], [T.aurora + 0.2, 'passaros', 0.25],   // o amanhecer
    [T.sol + 0.3, 'ceu_abre', 0.35], [T.sol + 0.6, 'passaros', 0.3], [T.chega - 0.05, 'baque', 0.25], // o sol; o barco encosta na areia
  ];
  return { cenas, som };
})();
