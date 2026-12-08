// Bloco 1: o gancho (frases 0 a 7; de LIMITES[0] = 0 a LIMITES[1] = at(8)).
// Já no quadro 0: noite, mar bravo, o barco jogado pelas ondas, chuva; a câmera corre até a popa e mostra Jesus
// dormindo com a água espirrando em volta (a coisa estranha, clara antes dos 3 s); a onda enorme e o raio em
// "tempestade mortal". Depois o tempo congela e a lupa acha os outros barcos (Marcos 4:36); o pergaminho de Marcos 4
// esconde quatro selos; cada selo bate no escuro e abre como uma janela redonda para a sua pergunta (os outros barcos,
// o sono no meio do pânico, o grito que acusa, o mar que calou e a pessoa de hoje); por fim os quatro selos em fila,
// na ordem em que Marcos registrou.
const BLOCO_1 = (() => {
  // ================================================================ utilidades
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escurece = (op, cor = '#05070C') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const clarao = (op, cor = '#E6EEFF') => escurece(op, cor);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const DEFS1 = `<defs><filter id="b1Gelo" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0.3"/></filter></defs>`;
  const O = (svg, o = {}) => out(DEFS1 + svg, o);

  // ================================================================ tempos
  const T = {
    raio0: 0.1, perto: 1.2, borrifo: wt(0, 'afundava') - 0.05, raio1: wt(0, 'meio') - 0.3,
    onda: wt(0, 'de') - 0.12, raio2: wt(0, 'tempestade'), cai: wt(0, 'mortal') - 0.1,
    para: at(1), gelo: wt(1, 'detalhe') - 0.05, lupa: wt(1, 'nessa') - 0.25, varre: wt(1, 'que') - 0.25, acha: wt(1, 'quase'),
    perg: at(2), selos: wt(2, 'quatro') - 0.05, pula: wt(2, 'costuma') - 0.1,
    q1: at(3), s1: wt(3, 'Primeiro'), a1: wt(3, 'por') - 0.1, ra3: wt(3, 'barcos'),
    q2: at(4), s2: wt(4, 'Segundo'), a2: wt(4, 'por') - 0.1, pesc: wt(4, 'pescadores') - 0.2, morrer: wt(4, 'morrer') - 0.1,
    q3: at(5), s3: wt(5, 'Terceiro'), a3: wt(5, 'por') - 0.1, acusa: wt(5, 'acusaram') - 0.1,
    q4: at(6), s4: wt(6, 'quarto'), a4: wt(6, 'a') - 0.05, calou: wt(6, 'calou'), hoje: wt(6, 'muda', -0.2), crise: wt(6, 'crise') - 0.05,
    ordem: at(7), cada: wt(7, 'cada') - 0.05, exata: wt(7, 'ordem') - 0.1, marcos: wt(7, 'Marcos') - 0.15, fim: LIMITES[1],
  };

  // ================================================================ peças deste bloco
  // o mar da tempestade (céu e mar); o.Y: horizonte, o.fl: a luz do relâmpago nas nuvens
  const marTempestade = (t, o = {}) => ceuTempestade(t, { y: o.Y ?? 560, flash: o.fl || 0, seed: o.seed || 23, vento: 90 }) +
    marGal(t, { y: o.Y ?? 560, bravo: o.bravo ?? 1, hora: 'tempestade', ox: o.ox || 0, seed: o.seed || 41 });
  // rosto de medo (boca fechada: quem não fala uma frase citada não mexe a boca)
  const medo = (t, i, o = {}) => ({ blink: piscar(t, i), wide: 0.75, brow: [[-0.7, 0.55], [-0.7, 0.55]], curve: -0.5, mw: 20, ...o });
  // agarrado ao mastro (coordenadas do barco): de pé à esquerda do mastro, as duas mãos nele
  const noMastro = (t, c, i, o = {}) => fig({ x: BARCO.MASTRO[0] - 175, y: BARCO.PISO, s: 1, c, t, lean: 2 * Math.sin(t * 2.3 + i), face: medo(t, i, { look: [-0.6, -0.4] }),
    armL: { to: [-120, -200], hand: 'open' }, armR: { to: [192, -420], hand: 'fist' }, ...o }).tudo;
  // balde de madeira pendurado pela alça de corda na mão (a mão em (0, 0), o balde embaixo); inc gira em volta da mão
  const balde = (x, y, inc = 0, cheio = 1) => G(x, y, 1, `<path d="M -40 34 Q 0 -6 40 34" fill="none" stroke="#5A3A22" stroke-width="7"/><path d="M -46 34 L -36 108 Q 0 118 36 108 L 46 34 Z" fill="#8A5A36" ${stk(5.5)}/>` +
    `<path d="M -42 60 L 42 60 M -39 86 L 39 86" stroke="#5A3A22" stroke-width="6"/><ellipse cx="0" cy="34" rx="46" ry="13" fill="${cheio > 0.3 ? '#5E8EA0' : '#3A2416'}" ${stk(5)}/>`, inc);
  // Pescador tirando água com o balde, de pé no piso (coordenadas do barco): enche lá embaixo, ergue para o lado e
  // despeja para fora; a outra mão firma na borda. fase: o ritmo de cada um; o.flip: despeja para a esquerda.
  // Devolve { fig, agua } (a água voando vai por cima do casco).
  function tiraAgua(t, c, x, i, fase = 0, o = {}) {
    const ph = (((t * (o.ritmo || 0.95) + fase) % 1) + 1) % 1, fx = o.flip ? -1 : 1;
    const hx = kf(ph, [[0, 70], [0.3, 70], [0.58, 185, E.out], [0.82, 185], [1, 70, E.inOut]]);
    const hy = kf(ph, [[0, -170], [0.3, -170], [0.58, -370, E.out], [0.82, -370], [1, -170, E.inOut]]);
    const inc = kf(ph, [[0.55, 0], [0.7, -125, E.out], [0.84, -125], [1, 0]]);
    const lean = fx * kf(ph, [[0, 12], [0.3, 12], [0.6, -5], [0.85, -5], [1, 12]]);
    const F = fig({ x, y: BARCO.PISO, s: 1, c, t, lean, flip: o.flip, face: medo(t, i, { look: [0.7, -0.2], sweat: true }),
      armL: { to: [-150, -175], hand: 'open' }, armR: { to: [hx, hy], hand: 'fist' } });
    const ln = (lean * PI) / 180, lx = fx * hx, px = x + lx * Math.cos(ln) - hy * Math.sin(ln), py = BARCO.PISO + lx * Math.sin(ln) + hy * Math.cos(ln);
    const bal = balde(px, py, lean - fx * inc, ph < 0.68 ? 1 : 0);
    // a água despejada: um jorro em arco para fora, por cima da borda
    let ag = '';
    const q = prog(ph, 0.64, 0.98);
    if (q > 0 && q < 1) {
      for (let k = 0; k < 9; k++) { const u = clamp(q * 1.4 - k * 0.06); if (u <= 0 || u >= 1) continue; const ax = px + fx * (70 + u * 240), ay = py + 20 - 90 * u + 420 * u * u; ag += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(22 - k * 1.5)}" fill="#BFD8E2" stroke="#3E6A80" stroke-width="4" opacity="${r3(1 - u * 0.6)}"/>`; }
    }
    return { fig: F.tras + F.pes + F.bracoL + F.corpo + F.ombros + F.cabeca + bal + F.bracoR, agua: ag };
  }
  // O selo n bate no meio do quadro escuro em tS (som 'carimbo') e, de tA a tA + 0,45 s, voa para cima de quem olha:
  // o miolo dele vira uma janela redonda que cresce até a tela inteira, mostrando a cena (cena: svg no quadro).
  function seloJanela(t, tS, tA, n, cenaF) {
    const k = E.in(prog(t, tA, tA + 0.45));
    if (k >= 1) return cenaF(t);
    const bate = EZ.over(prog(t, tS - 0.2, tS + 0.1)), [tx, ty] = tremor(t, tS, 12, 0.3), cx = 960 + tx, cy = 470 + ty;
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/>` + brilho(960, 470, 900, 0.24 + 0.05 * Math.sin(t * 2));
    s += ciscos(t, 0, 0, 1920, 1080, 30, 5 + n, '#F6D9A0');
    const sc = lerp(2.4, 1.3, bate), R0 = 92 * sc, R = R0 * Math.pow(1500 / R0, k);
    s += brilho(cx, cy, 260 * sc, 0.5 * (1 - k));
    if (k <= 0) return s + seloN(cx, cy, sc, n, clamp(prog(t, tS - 0.2, tS - 0.08)));
    // abrindo: a medalha cresce (o número some por baixo da janela) e se apaga
    s += OP(1 - k * k, G(cx, cy, R / 92, medalha(String(n), 128)));
    const id = 'b1Jn' + (UID++);
    s += `<clipPath id="${id}"><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}"/></clipPath><g clip-path="url(#${id})">${cam(cenaF(t), 960, 540, lerp(1.25, 1, E.out(k)))}</g>`;
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" fill="none" stroke="${OL}" stroke-width="${f1(14 * (1 - k) + 2)}" opacity="${r3(1 - k)}"/>`;
    return s;
  }
  // a mesa escura de madeira, com a luz quente no meio (fundo do pergaminho)
  function mesa(t) {
    let s = rect(-600, -500, 3120, 2100, '#2E1F16');
    for (let i = 0; i < 12; i++) s += `<path d="M -600 ${i * 160 - 300} C 300 ${i * 160 - 340} 1500 ${i * 160 - 260} 2520 ${i * 160 - 310}" stroke="#23170F" stroke-width="7" fill="none" opacity="0.7"/>`;
    return s + brilho(960, 470, 1100, 0.32 + 0.03 * Math.sin(t * 3)) + ciscos(t, -200, -200, 2300, 1400, 24, 3, '#F6D9A0');
  }

  // ================================================================ 0. Jesus dormia enquanto o barco afundava
  // (a) quadro 0: o barco jogado na tempestade; a câmera corre até a popa: Jesus dormindo, a água espirrando nele
  function scAbre(t) {
    const bl = balanco(t, 1, 0.4), Y = 600, by = 800 + bl.dy;
    const fl = Math.max(luzRelampago(t, T.raio0), 0.7 * luzRelampago(t, T.raio1));
    const B = barcoGal(t, { x: 1010, y: by, s: 0.56, rot: bl.rot, vela: 'batendo', agua: lerp(0.42, 0.62, prog(t, 0, T.onda)), hora: 'tempestade', remos: false, lamparina: 1 });
    const tira = tiraAgua(t, MOLHADO(DISC(1)), 660, 1, 0.45, { ritmo: 1.1 });
    const gente = jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3) + tira.fig;
    let s = marTempestade(t, { Y, fl }) + relampago(t, T.raio0, { x: 1560, y1: Y, seed: 3, flash: 0 });
    s += B.tudo(gente) + B.dentro(tira.agua) + ondaFrente(t, { y: by + 10, bravo: 1, hora: 'tempestade' });
    // a onda que já está batendo na proa no quadro 0, e a que espirra na popa, perto dele (sem cobrir o rosto)
    s += respingo(t, -0.35, ...B.pos(1150, -150), { s: 0.75, dir: 0.3, altura: 420, seed: 2 });
    s += respingo(t, T.borrifo, ...B.pos(-1230, -170), { s: 0.42, dir: -0.45, altura: 380, seed: 5 }) + respingo(t, T.raio1 - 0.1, ...B.pos(300, -200), { s: 0.55, dir: -0.3, seed: 9 });
    s += brilho(...B.pos(-900, -380), 260, 0.6 * fl, 'jzGlowW');
    // câmera: do plano aberto até o rosto dele, acompanhando um pouco o balanço
    const k = E.inOut(prog(t, 0.2, T.perto)), P = B.pos(-860, -360), P0 = [1010 - 0.56 * 860, 800 - 0.56 * 360];
    const alvo = L2([980, 560], L2(P0, P, 0.7), k), z = lerp(1.02, 2.5, k) + 0.12 * prog(t, T.perto, T.onda);
    const sh = tremor(t, T.raio0, 14, 0.4);
    s = V(s, alvo[0], alvo[1], z, sh);
    s += chuva(t, { n: 240, op: 0.55, ang: 18 }) + vento(t, { op: 0.22, n: 6 }) + clarao(0.5 * luzRelampago(t, T.raio0) + 0.25 * luzRelampago(t, T.raio1));
    return O(s, { vig: 1.45 });
  }
  // Uma vaga enorme (o morro de água em que o barco sobe): perfil em sino, mais íngreme na frente, de x -600 a 2520.
  // xc: x da crista; yc: altura da crista; Y: o pé dela (o mar em volta). Devolve { svg, y(x) }.
  function vaga(t, xc, yc, Y, o = {}) {
    const wl = o.wl ?? 560, wr = o.wr ?? 420, P = HORAS.tempestade;
    const y = (x) => { const w = x < xc ? wl : wr, u = (x - xc) / w; return Y - (Y - yc) * Math.exp(-u * u) + 9 * Math.sin(x * 0.02 + t * 3); };
    const pts = []; for (let x = -640; x <= 2560; x += 20) pts.push([x, y(x)]);
    const id = 'b1Vg' + (UID++);
    let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(yc)}" x2="0" y2="${f1(Y + 260)}"><stop offset="0" stop-color="#55686C"/><stop offset="0.5" stop-color="#2A3A40"/><stop offset="1" stop-color="#0C161A"/></linearGradient>`;
    s += `<path d="${M_(pts)} L 2560 1600 L -640 1600 Z" fill="url(#${id})" ${stk(6)}/>`;
    // riscos de espuma que correm pela face da vaga
    for (let k = 1; k <= 4; k++) {
      const off = k * 70 + 20 * Math.sin(t * 2 + k), q = []; for (let x = xc - wl * 1.3; x <= xc + wr * 1.3; x += 30) q.push([x + ((t * 60 * k) % 60), y(x) + off]);
      s += `<path d="${M_(q)}" fill="none" stroke="${P.linha}" stroke-width="${7 - k}" stroke-linecap="round" stroke-dasharray="${60 + k * 30} ${40 + k * 20}" opacity="${r3(0.45 - k * 0.07)}"/>`;
    }
    // a crista branca, com a barra de baixo em gomos, e o borrifo que o vento arranca
    const c1 = [], c2 = [];
    for (let x = xc - wl * 0.7; x <= xc + wr * 0.6; x += 24) { const k = Math.exp(-Math.pow((x - xc) / (wl * 0.5), 2)); c1.push([x, y(x) - 2]); c2.push([x, y(x) + 10 + 34 * k * (0.6 + 0.4 * Math.abs(Math.sin(x * 0.05 + t * 4)))]); }
    s += `<path d="${M_(c1)} ${c2.reverse().map(([x, yy]) => `L ${f1(x)} ${f1(yy)}`).join(' ')} Z" fill="${P.espuma}" ${stk(5, '#5A6A6E')}/>`;
    const r = rng(7);
    for (let i = 0; i < 22; i++) { const q = (((t * 0.9 + r()) % 1) + 1) % 1, x0 = xc - wl * 0.5 + r() * (wl * 0.5 + wr * 0.6); s += `<circle cx="${f1(x0 + q * 300)}" cy="${f1(y(x0) - 20 - q * 120 + q * q * 160)}" r="${f1((6 + r() * 8) * (1 - q * 0.6))}" fill="${P.espuma}" opacity="${r3(1 - q)}"/>`; }
    return { svg: s, y };
  }
  // (b) "de uma tempestade mortal": de baixo, o barco no alto de uma vaga enorme contra o céu, o raio cai atrás; em
  // "mortal" a vaga passa e o barco despenca pela frente dela
  function scOnda(t) {
    const t0 = T.onda, Y = 700, fl = luzRelampago(t, T.raio2);
    const cai = E.in(prog(t, T.cai, T.cai + 0.75)), sobe = E.out(prog(t, t0, T.raio2));
    const xc = lerp(1010, 520, cai), yc = lerp(lerp(500, 430, sobe), 560, cai);
    const V1 = vaga(t, xc, yc, Y + 120, { wl: 620, wr: 430 });
    const bx = 960, yb = V1.y(bx) + 26, inc = (Math.atan2(V1.y(bx + 70) - V1.y(bx - 70), 140) * 180) / PI;
    const bl = balanco(t, 0.6, 2.1);
    const B = barcoGal(t, { x: bx, y: yb + bl.dy * 0.3, s: 0.33, rot: inc * 0.85 + bl.rot * 0.4, vela: 'batendo', agua: 0.62, hora: 'tempestade', remos: false, lamparina: 1 });
    let s = marTempestade(t, { Y, fl, seed: 31 }) + relampago(t, T.raio2, { x: 1350, y0: -250, y1: Y + 30, seed: 11, flash: 0 });
    s += B.tras + B.dentro(jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3)) + B.casco + B.frente + V1.svg;
    s += ondaFrente(t, { y: 900, bravo: 1, hora: 'tempestade', d: 0.9, seed: 91 });
    s += respingo(t, T.cai + 0.5, ...B.pos(900, -40), { s: 0.9, dir: 0.5, altura: 420, seed: 13 });
    const sh = tremor(t, T.raio2, 22, 0.5), z = lerp(1.0, 1.08, prog(t, t0, T.para));
    s = V(s, 960, lerp(520, 560, cai), z, sh) + chuva(t, { n: 260, op: 0.6, ang: 20 }) + vento(t, { op: 0.25, n: 7, seed: 4 }) + clarao(0.55 * fl);
    return O(s, { vig: 1.5 });
  }

  // ================================================================ 1. o detalhe que quase ninguém percebe: o tempo para
  function scCongela(t) {
    const tc = T.gelo, tf = Math.min(t, tc), tr = tc - 0.17, Y = 560, gelo = t >= tc;
    const fl = luzRelampago(tf, tr);
    const bl = balanco(tf, 1, 1.2), by = 780 + bl.dy;
    const B = barcoGal(tf, { x: 560, y: by, s: 0.42, rot: bl.rot, vela: 'batendo', agua: 0.6, hora: 'tempestade', remos: false, lamparina: 1 });
    let s = marTempestade(tf, { Y, fl, seed: 23 }) + relampago(tf, tr, { x: 1560, y1: Y + 20, seed: 21, flash: 0 });
    // os outros barcos, à direita, com as lamparinas acesas
    const outros = [[1280, 588, 0.32, 0.2], [1880, 592, 0.3, 2.7], [1480, 625, 0.5, 1.4], [1740, 668, 0.64, 3.3]];
    outros.forEach(([x, y, k, ph]) => { s += barquinho(x, y, k, tf + ph, { bravo: 1, vela: 'batendo', cor: '#141A20', aro: mix('#5A6A74', '#E6EEFF', fl) }); });
    s += B.tudo(jesusNaPopa(tf) + noMastro(tf, MOLHADO(DISC(3)), 3)) + ondaFrente(tf, { y: by + 10, bravo: 1, hora: 'tempestade' });
    s += chuva(tf, { n: 220, op: 0.55, ang: 18, parada: prog(t, tc, tc + 0.15) });
    // câmera: parada no congelamento; depois que a lupa acha os barcos, empurra para eles
    const ir = E.inOut(prog(t, T.acha - 0.1, T.perg)), z = lerp(1, 1.18, ir), cx = lerp(960, 1250, ir);
    const cor = V(s, cx, 540, z, tremor(t, tr, 10, 0.3));
    let cena = gelo ? `<g filter="url(#b1Gelo)">${cor}</g>` : cor;
    // a lupa: aparece no barco deles e corre até os outros barcos; dentro dela, a cena aumentada
    const ap = E.out(prog(t, T.lupa, T.lupa + 0.3)), vai = E.inOut(prog(t, T.varre, T.acha));
    const sx = (x) => 960 + (x - cx) * z, sy = (y) => 540 + (y - 540) * z;
    const [wx, wy] = L2(B.pos(-120, -330), [1610, 600], vai), lx = sx(wx), ly = sy(wy);
    const lr = lerp(230, 280, vai) * z * lerp(0.6, 1, ap) * (1 + 0.025 * Math.sin(t * 6) * prog(t, T.acha, T.acha + 0.2));
    let lente = '';
    if (ap > 0) {
      const id = 'b1Lt' + (UID++);
      lente = lupa(lx, ly, lr, ap, { aro: false, escuro: 0.62 }) + OP(ap, `<clipPath id="${id}"><circle cx="${f1(lx)}" cy="${f1(ly)}" r="${f1(lr)}"/></clipPath><g clip-path="url(#${id})">${cam(cor, lx, ly, 1.55)}</g>`) + lupa(lx, ly, lr, ap, { escuro: 0 });
    }
    cena += lente + clarao(0.5 * luzRelampago(t, tr) + 0.6 * (1 - prog(t, tc, tc + 0.12)) * (gelo ? 1 : 0), '#F4F8FF');
    return O(cena, { vig: 1.5 });
  }

  // ================================================================ 2. o pergaminho de Marcos 4 e os quatro selos escondidos
  function scPergaminho(t) {
    const t0 = T.perg, ab = prog(t, t0 + 0.05, t0 + 0.75), sel = clamp((t - T.selos) / 0.3, 0, 4);
    // "costuma pular na leitura": o marca-texto corre umas linhas e salta outras
    const pul = [2, 5, 9, 16, 20, 25], q = (t - T.pula) / 0.24, li = Math.floor(q);
    const dest = q >= 0 && li < pul.length ? pul[li] : null, dp = q - li;
    let s = mesa(t) + pergaminhoMarcos(t, { y: 450, aberto: ab, selos: sel, destaque: dest, destaqueP: E.out(clamp(dp * 1.6)), seloS: 0.55 });
    // câmera: chega de perto, abre; no fim empurra para o 1º selo (a próxima cena começa nele)
    const [x1, y1] = [960 - 330, 450 + 292];
    const fe = E.in(prog(t, fim(2) - 0.05, T.q1)), z = lerp(1.18, 1.0, E.out(prog(t, t0, t0 + 1.2))) + 0.03 * prog(t, t0, fim(2)) + 1.6 * fe;
    return O(V(s, lerp(960, x1, fe), lerp(480, y1, fe), z), { vig: 1.4 });
  }

  // ================================================================ 3. 1º selo: por que outros barcos entraram naquele mar?
  function janelaBarcos(t) {
    const Y = 520, fl = luzRelampago(t, T.ra3);
    let s = marTempestade(t, { Y, fl, bravo: 0.85, seed: 7, ox: (t - T.q1) * 40 });
    const frota = [[1520, 560, 0.3, 0.3], [1150, 575, 0.36, 1.1], [1790, 600, 0.5, 2.2], [1320, 655, 0.62, 2.9], [880, 565, 0.26, 3.7], [1700, 548, 0.2, 4.4]];
    frota.forEach(([x, y, k, ph]) => { s += barquinho(x, y, k, t + ph, { bravo: 0.9, vela: 'batendo', cor: '#141A20', aro: mix('#5A6A74', '#E6EEFF', fl) }); });
    const bl = balanco(t, 0.9, 0.7), by = 820 + bl.dy;
    const B = barcoGal(t, { x: 470, y: by, s: 0.36, rot: bl.rot, vela: 'batendo', agua: 0.4, hora: 'tempestade', remos: false, lamparina: 1 });
    s += B.tudo(jesusNaPopa(t)) + ondaFrente(t, { y: by + 10, bravo: 0.9, hora: 'tempestade', d: 0.85 });
    const p = E.inOut(prog(t, T.a1, T.q2));
    return V(s, lerp(860, 1150, p), 560, lerp(1.08, 1.0, p), tremor(t, T.ra3, 8, 0.3)) + chuva(t, { n: 200, op: 0.5, ang: 16 }) + clarao(0.4 * fl);
  }
  const scBarcos = (t) => O(seloJanela(t, T.s1, T.a1, 1, janelaBarcos), { vig: 1.45 });

  // ================================================================ 4. 2º selo: Jesus dormindo na popa; os pescadores tirando água
  function janelaSono(t) {
    const Y = 470, fl = luzRelampago(t, T.morrer + 0.1);
    const bl = balanco(t, 0.8, 1.6), by = 900 + bl.dy * 0.6;
    const B = barcoGal(t, { x: 1150, y: by, s: 0.8, rot: bl.rot * 0.55, vela: 'batendo', agua: lerp(0.5, 0.66, prog(t, T.q2, T.q3)), hora: 'tempestade', remos: false, lamparina: 1 });
    const pes = [tiraAgua(t, MOLHADO(DISC(1)), 250, 1, 0.1), tiraAgua(t, MOLHADO(DISC(6)), 600, 6, 0.55), tiraAgua(t, MOLHADO(DISC(4)), 950, 4, 0.8, { ritmo: 1.1 })];
    const gente = jesusNaPopa(t) + noMastro(t, MOLHADO(DISC(3)), 3) + pes.map((p) => p.fig).join('');
    let s = marTempestade(t, { Y, fl, seed: 17 }) + B.tudo(gente) + B.dentro(pes.map((p) => p.agua).join('')) + ondaFrente(t, { y: by + 20, bravo: 0.9, hora: 'tempestade', d: 0.85 });
    s += respingo(t, T.morrer, ...B.pos(820, -220), { s: 1.0, dir: -0.3, altura: 460, seed: 3 }) + respingo(t, T.pesc + 1.0, ...B.pos(-1150, -200), { s: 0.8, dir: 0.4, seed: 8 });
    s += brilho(...B.pos(-900, -380), 300, 0.5 * fl, 'jzGlowW');
    // câmera: em Jesus (empurra devagar); em "pescadores" corre para os que tiram água; em "morrer", abre os dois
    const J = B.pos(-760, -400), P = B.pos(560, -400);
    const vai = E.inOut(prog(t, T.pesc, T.pesc + 0.45)), abre = E.inOut(prog(t, T.morrer - 0.5, T.morrer + 0.3));
    const alvo = L2(L2([J[0] + 60, J[1] + 40], [P[0], P[1] + 60], vai), [1000, 560], abre);
    const z = lerp(lerp(1.5, 1.62, prog(t, T.a2, T.pesc)), 1.35, vai) * (1 - abre) + 1.0 * abre;
    return V(s, alvo[0], alvo[1], z, tremor(t, T.morrer, 14, 0.4)) + chuva(t, { n: 200, op: 0.5, ang: 18 }) + vento(t, { op: 0.2, n: 6 }) + clarao(0.45 * fl);
  }
  const scSono = (t) => O(seloJanela(t, T.s2, T.a2, 2, janelaSono), { vig: 1.45 });

  // ================================================================ 5. 3º selo: em vez de pedir socorro, sacodem Jesus e acusam
  function janelaAcusa(t) {
    const Y = 520, fl = luzRelampago(t, T.acusa + 0.05);
    const bl = balanco(t, 0.8, 1), by = 1010 + bl.dy * 0.4;
    const B = barcoGal(t, { x: 1500, y: by, s: 1.0, rot: bl.rot * 0.4, vela: 'batendo', agua: 0.5, hora: 'tempestade', lamparina: 1, remos: false });
    const [px0, py] = BARCO.POPA, px = px0 + 40, [ox, oy] = BARCO.OMBRO;
    const ac = E.out(prog(t, T.acusa, T.acusa + 0.3)), sac = 1 - ac;
    // sacudindo: as duas mãos no ombro dele; em "acusaram": recua e aponta com a mão esquerda (do lado da popa)
    const mao = (k) => [ox - px + k, oy - py + k * 0.4];
    const d = fig({ x: px, y: py, s: 1, c: MOLHADO(DISC(0)), t, lean: lerp(-9, -2, ac) + sac * 3 * Math.sin(t * 26),
      face: { blink: piscar(t, 7), wide: lerp(0.8, 0.45, ac), look: [-0.8, 0.25], brow: ac > 0.5 ? [[0.8, 0.1], [0.8, 0.1]] : [[-0.7, 0.5], [-0.7, 0.5]], curve: -0.55, mw: 22 },
      armL: { to: ac > 0.5 ? [-200, -330] : mao(0), hand: ac > 0.5 ? 'point' : 'open' },
      armR: { to: L2(mao(90), [110, -150], ac), hand: ac > 0.5 ? 'fist' : 'open', front: ac < 0.5 } }).tudo;
    const atras = noMastro(t, MOLHADO(DISC(2)), 2, { face: medo(t, 2, { look: [-0.9, 0] }) });
    let s = marTempestade(t, { Y, fl, seed: 29 }) + B.tudo(jesusNaPopa(t, null, { sacode: sac }) + atras + d) + ondaFrente(t, { y: by + 30, bravo: 0.9, hora: 'tempestade', d: 0.95 });
    s += brilho(...B.pos(-880, -380), 260, 0.4 * fl, 'jzGlowW');
    // em "acusaram": a câmera dá um soco para o dedo apontado
    const z = lerp(1.08, 1.12, prog(t, T.a3, T.acusa)) + 0.22 * E.out(prog(t, T.acusa, T.acusa + 0.25));
    const alvo = L2([760, 560], [700, 520], E.out(prog(t, T.acusa, T.acusa + 0.25)));
    return V(s, alvo[0], alvo[1], z, tremor(t, T.acusa, 10, 0.3)) + chuva(t, { n: 170, op: 0.45 }) + clarao(0.35 * fl);
  }
  const scAcusa = (t) => O(seloJanela(t, T.s3, T.a3, 3, janelaAcusa), { vig: 1.4 });

  // ================================================================ 6. 4º selo: o mar calou; Jesus de pé faz a pergunta
  function janelaCalma(t) {
    const Y = 600, B = barcoGal(t, { x: 900, y: 790, s: 0.5, vela: 'enrolada', hora: 'noite', remos: false, agua: 0.25 });
    const sentado = (i, x, lk) => fig({ x, y: BARCO.PISO + 120, s: 1, c: MOLHADO(DISC(i)), t, face: { blink: piscar(t, i), look: lk, wide: 0.3, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.2 } }).tudo;
    const gente = sentado(1, 80, [-0.8, -0.3]) + sentado(5, 380, [-0.9, -0.3]) + sentado(2, 700, [-0.9, -0.25]) +
      fig({ x: -380, y: BARCO.PISO, s: 1, c: MOLHADO(JESUS), t, face: { blink: piscar(t, 11), look: [0.8, 0.1], curve: 0.1 }, armR: { to: [170, -300], hand: 'open' } }).tudo;
    let s = ceu('noite', t, { luaX: 1560, luaY: 190 }) + montanhas(t, { y: Y, hora: 'noite', alto: 0.6 }) + marGal(t, { y: Y, bravo: 0, hora: 'noite', reflexo: 1560, estrelas: 30 });
    s += B.tudo(gente) + ondaFrente(t, { y: 790, bravo: 0, hora: 'noite' });
    const p = E.inOut(prog(t, T.a4, T.hoje));
    return V(s, lerp(800, 900, p), lerp(610, 580, p), lerp(1.75, 1.35, p));
  }
  const scCalma = (t) => O(seloJanela(t, T.s4, T.a4, 4, janelaCalma), { vig: 1.3 });
  // (b) "qualquer crise até hoje": a pessoa de hoje no quarto, a chuva na janela, o relâmpago em "crise"
  function scHoje(t) {
    const t0 = T.hoje, fl = luzRelampago(t, T.crise), Q = quartoHoje(t, { flash: fl });
    const olha = E.inOut(prog(t, T.crise + 0.1, T.crise + 0.5));
    const p = sentado({ x: 700, y: 690, s: 0.9, c: HOJE, t, face: { blink: piscar(t, 3), look: L2([0.1, 0.5], [0.9, -0.5], olha), brow: [[-0.5, 0.4], [-0.5, 0.4]], curve: -0.3, lid: 0.2 * (1 - olha), wide: 0.3 * olha },
      armL: { to: [-60, -170] }, armR: { to: [70, -170] } });
    const s = Q.fundo + p.tudo + Q.frente;
    return O(V(s, lerp(860, 900, prog(t, t0, T.ordem)), 520, lerp(1.05, 1.15, prog(t, t0, T.ordem)), tremor(t, T.crise, 6, 0.3)), { vig: 1.4 });
  }

  // ================================================================ 7. os quatro selos em fila, na ordem em que Marcos registrou
  function scOrdem(t) {
    const t0 = T.ordem, PY = 460, POS = (i) => [960 - 375 + i * 250, PY + 40], SS = 0.72;
    // o marca-texto corre uma linha em "Marcos registrou"
    let s = mesa(t) + pergaminhoMarcos(t, { y: PY, destaque: 3, destaqueP: E.inOut(prog(t, T.marcos, T.marcos + 1.1)) });
    // o fio dourado que liga 1, 2, 3, 4 em "na ordem exata" (por trás dos selos)
    const fio = E.inOut(prog(t, T.exata, T.exata + 0.9)), [xa, ya] = POS(0), xb = POS(3)[0];
    if (fio > 0) s += `<path d="M ${xa} ${ya} L ${f1(lerp(xa, xb, fio))} ${ya}" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><path d="M ${xa} ${ya} L ${f1(lerp(xa, xb, fio))} ${ya}" stroke="#E8B84A" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 26"/>`;
    // os quatro selos: um lugar vazio cada; batem um a um em "cada uma dessas quatro"; pulsam na ordem quando o fio passa
    for (let i = 0; i < 4; i++) {
      const [x, y] = POS(i), ta = T.cada + i * 0.37, p = prog(t, ta - 0.12, ta + 0.18), k = EZ.over(p);
      const pu = Math.sin(PI * prog(t, T.exata + i * 0.27, T.exata + i * 0.27 + 0.4));
      if (p < 0.6) s += `<circle cx="${x}" cy="${y}" r="${f1(118 * SS)}" fill="#C9A874" fill-opacity="0.25" stroke="#8A6A42" stroke-width="5" stroke-dasharray="14 12"/>`;
      if (p > 0) s += brilho(x, y, 170 * SS * (1 + pu) * k, 0.5 * (1 - p) + 0.7 * pu) + seloN(x, y, SS * lerp(1.6, 1, k) * (1 + 0.22 * pu), i + 1, clamp(p * 3));
    }
    const z = lerp(1.3, 1.0, E.inOut(prog(t, t0, T.cada + 0.6))) + 0.05 * prog(t, T.exata, T.fim);
    return O(V(s, 960, lerp(500, 470, prog(t, t0, T.fim)), z), { vig: 1.4 });
  }


  // Texto do gancho no 1º quadro, no padrão do longo de Pilatos (Giovanni, 2026-12-08: "quero que mude o gancho dessa
  // história do barco tempestade, para colocar o texto"): pergunta de "por que" sobre o contraste, branca em cima e a
  // linha principal em dourado, inclinada, sobre um degradê escuro no alto; fica até o fim da 1ª frase e sobe ao sair.
  // Soma à fala ("Jesus dormiu enquanto o barco afundava...") sem repeti-la.
  const GANCHO_TXT = 'POR QUE JESUS DORMIU|NA TEMPESTADE?';
  function ganchoTxt(t) {
    const sai = prog(t, fim(0) + 0.05, fim(0) + 0.35), op = 1 - sai;
    if (op <= 0) return '';
    const [l1, l2] = GANCHO_TXT.split('|'), tT = wt(0, 'tempestade');
    const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, tT - 0.05, tT + 0.3)));
    const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt) =>
      `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt}</text>` +
      `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt}</text>` +
      `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt}</text>`;
    return `<defs><linearGradient id="jdOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
      `<linearGradient id="jdTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
      `<rect width="${W}" height="430" fill="url(#jdTopo)" opacity="${r3(op)}"/>` +
      `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
      `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 86, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#jdOuro)', l2)}</g></g>`;
  }
  // as cenas que estão na tela durante a 1ª frase ganham o texto por cima
  const comGancho = (c) => (c.a < fim(0) + 0.35 ? { ...c, f: (t) => { const r = c.f(t); return { ...r, svg: r.svg + ganchoTxt(t) }; } } : c);

  // ================================================================ linha do tempo
  const cenas = [
    { a: LIMITES[0], b: T.onda, f: scAbre, ref: null, cut: true },
    { a: T.onda, b: T.para, f: scOnda, ref: null, cut: true },
    { a: T.para, b: T.perg, f: scCongela, ref: null, cut: true },
    { a: T.perg, b: T.q1, f: scPergaminho, ref: null, cut: true },
    { a: T.q1, b: T.q2, f: scBarcos, ref: null, cut: true },
    { a: T.q2, b: T.q3, f: scSono, ref: null, cut: true },
    { a: T.q3, b: T.q4, f: scAcusa, ref: null, cut: true },
    { a: T.q4, b: T.hoje, f: scCalma, ref: null, cut: true },
    { a: T.hoje, b: T.ordem, f: scHoje, ref: null, cut: true },
    { a: T.ordem, b: T.fim, f: scOrdem, ref: null, cut: true },
  ].map(comGancho);
  // efeitos no instante da animação: [t, nome, volume] e camas de ambiente [t, nome, volume, duração]
  const som = [
    [0, 'abertura', 0.6], [T.raio0, 'trovao', 0.8], [0, 'chuva', 0.5, T.gelo], [0, 'vento_a', 0.45, T.gelo],
    [T.borrifo, 'agua', 0.55], [T.raio2, 'trovao', 0.9], [T.cai + 0.45, 'agua', 0.6], [T.cai + 0.3, 'whoosh2', 0.35],
    [T.gelo - 1.35, 'sugada', 0.5], [T.varre, 'whoosh2', 0.4],
    [T.perg + 0.05, 'pergaminho', 0.55], [T.selos, 'carimbo', 0.45], [T.selos + 0.3, 'carimbo', 0.4], [T.selos + 0.6, 'carimbo', 0.4], [T.selos + 0.9, 'carimbo', 0.45], [T.pula, 'whoosh2', 0.2],
    [T.s1, 'carimbo', 0.55], [T.a1, 'whoosh2', 0.4], [T.a1 + 0.3, 'chuva', 0.4, T.q2 - T.a1 - 0.3], [T.a1 + 0.3, 'vento_a', 0.35, T.q2 - T.a1 - 0.3], [T.ra3, 'trovao', 0.6],
    [T.s2, 'carimbo', 0.55], [T.a2, 'whoosh2', 0.4], [T.a2 + 0.3, 'chuva', 0.4, T.q3 - T.a2 - 0.3], [T.a2 + 0.3, 'vento_a', 0.35, T.q3 - T.a2 - 0.3],
    [T.pesc, 'whoosh2', 0.35], [T.pesc + 0.6, 'agua', 0.35], [T.pesc + 1.6, 'agua', 0.3], [T.morrer, 'agua', 0.6], [T.morrer + 0.1, 'trovao', 0.7],
    [T.s3, 'carimbo', 0.55], [T.a3, 'whoosh2', 0.4], [T.a3 + 0.3, 'chuva', 0.35, T.q4 - T.a3 - 0.3], [T.a3 + 0.3, 'agarra', 0.5], [T.a3 + 1.0, 'pano', 0.35],
    [T.acusa, 'whoosh2', 0.4], [T.acusa + 0.05, 'trovao', 0.45],
    [T.s4, 'carimbo', 0.55], [T.a4, 'whoosh2', 0.35], [T.a4 + 0.3, 'ceu_abre', 0.3],
    [T.hoje, 'chuva', 0.4, T.ordem - T.hoje], [T.crise, 'trovao', 0.5],
    [T.ordem, 'pergaminho', 0.35], [T.cada, 'carimbo', 0.4], [T.cada + 0.37, 'carimbo', 0.4], [T.cada + 0.74, 'carimbo', 0.4], [T.cada + 1.11, 'carimbo', 0.45],
    [T.exata, 'tinido_a', 0.3], [T.marcos, 'escrita', 0.4],
  ];
  return { cenas, som };
})();
