// Bloco 4: o 2º selo, o cavalo vermelho (parte 4 do roteiro, Ap 6:3-4), de LIMITES[3] a LIMITES[4].
// O cartão do 2º selo e o relâmpago no "Venha!"; o cavalo vermelho sai do escuro e empina; uma aldeia em paz ao
// entardecer e a sombra vermelha do cavaleiro passando por cima dela; homens em silhueta, ao longe, se enfrentando com
// espadas (sem sangue); a espada grande desce da luz até a mão erguida; a espada brilha e as luzes da aldeia se apagam.
const BLOCO_4 = (() => {
  const K = 4;
  const L = (j) => PARTS[K - 1] + j;          // frase j desta parte
  const T = {
    rompe: pw(L(0), 'rompe'), venha: pw(L(0), 'venha'),
    sai: pw(L(1), 'sai'), cavalo: pw(L(1), 'cavalo'), vermelho: pw(L(1), 'vermelho'),
    recebeu: pw(L(2), 'recebeu'), tirar: pw(L(2), 'tirar'), paz: pw(L(2), 'paz'), e2: pw(L(2), 'e'),
    homens: pw(L(2), 'homens'), matassem: pw(L(2), 'matassem'), outros: pw(L(2), 'outros'),
    foi3: pw(L(3), 'foi'), dada3: pw(L(3), 'dada'), grande: pw(L(3), 'grande'), espada3: pw(L(3), 'espada'),
    dada4: pw(L(4), 'dada'), paz4: pw(L(4), 'paz'), tirada: pw(L(4), 'tirada'),
  };
  T.pega = T.espada3 + 0.1;                       // a espada chega na mão
  const C = [LIMITES[K - 1], T.venha - 0.12, at(L(1)), at(L(2)), T.e2 - 0.1, at(L(3)), at(L(4)), LIMITES[K]];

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
  // a espada grande, em cor, com o punho em (x, y), apontando para cima (giro rot), escala s; br: o brilho da lâmina
  const espadaG = (x, y, s, rot, br = 0) => (br > 0.01 ? `<g style="mix-blend-mode:screen">${brilho(x + Math.sin((rot * PI) / 180) * 170 * s, y - 170 * s, 300 * s * (0.6 + br), 0.25 + 0.6 * br, 'jzGlowW')}</g>` : '') +
    G(x, y, s * 1.35, espada(-90, br)(0, 0, 0), rot);
  // relâmpago em zigue-zague de (x, y0) até y1, aceso com força k (0 a 1)
  function raio(x, y0, y1, k, seed) {
    if (k <= 0.01) return '';
    const r = rng(seed), p = [[x, y0]];
    let xx = x;
    for (let i = 1; i <= 9; i++) { xx += (r() - 0.5) * 150; p.push([xx, lerp(y0, y1, i / 9)]); }
    const b = p[4], c = p[6];
    const ramo = M_([b, [b[0] + 80, b[1] + 60], [b[0] + 70, b[1] + 150], [b[0] + 150, b[1] + 240]]) + ' ' + M_([c, [c[0] - 90, c[1] + 50], [c[0] - 110, c[1] + 140]]);
    return `<g style="mix-blend-mode:screen" opacity="${r3(k)}"><path d="${M_(p)}" fill="none" stroke="#FFB4A0" stroke-width="46" opacity="0.4" filter="url(#njBlur)"/>` +
      `<path d="${M_(p)} ${ramo}" fill="none" stroke="#FFE6DD" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="${M_(p)}" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/></g>`;
  }
  const pisca = (t, t0) => { const u = t - t0; if (u < 0 || u > 0.55) return 0; return (u < 0.07 ? 1 : u < 0.12 ? 0.2 : 1) * (1 - u / 0.55); };
  // nuvens escuras numa faixa em torno de y, com a barriga acesa (luz 0 a 1, cor da luz)
  function nuvensEscuras(t, y, seed, o = {}) {
    const r = rng(seed), n = o.n || 13, lz = o.luz ?? 0.4;
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = -500 + (i + 0.5) * (2920 / n) + (r() - 0.5) * 160 + Math.sin(t * 0.25 + i) * 30;
      const yy = y + (r() - 0.5) * (o.alt || 220), rx = 230 + r() * 240, ry = 80 + r() * 70;
      s += `<ellipse cx="${f1(x)}" cy="${f1(yy + 14)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${o.borda || '#5A2A3A'}" opacity="${r3(lz)}"/><ellipse cx="${f1(x)}" cy="${f1(yy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${i % 2 ? '#1A0F16' : '#22141C'}"/>`;
    }
    return `<g filter="url(#njBlur)">${s}</g>`;
  }
  // Uma aldeia simples, de casas de barro com teto plano e janelas acesas, centro em (x, y) (o chão), escala s.
  // luz (0 a 1): as janelas; cada janela apaga num instante diferente quando luz cai (apaga: 0 a 1); fumo: a fumaça.
  function aldeia(t, x, y, s, o = {}) {
    const lz = o.luz ?? 1, ap = o.apaga || 0, fm = o.fumo ?? 1;
    const casas = [[-560, 0.8, 150, 120], [-380, 1.0, 200, 150], [-160, 0.9, 170, 190], [60, 1.15, 230, 150], [300, 0.95, 180, 130], [500, 0.85, 160, 170], [-40, 0.7, 140, 100]];
    let g = '', fu = '';
    casas.forEach(([cx, k, w, h], i) => {
      const yy = i === 6 ? -60 : 0, ww = w * k, hh = h * k, x0 = cx - ww / 2;
      g += `<rect x="${f1(x0)}" y="${f1(yy - hh)}" width="${f1(ww)}" height="${f1(hh)}" fill="${i % 2 ? '#B98A5E' : '#A87B52'}" ${stk(5)}/>`;
      g += `<rect x="${f1(x0 - 8)}" y="${f1(yy - hh - 12)}" width="${f1(ww + 16)}" height="16" rx="4" fill="#8A6442" ${stk(4)}/>`;
      g += `<rect x="${f1(x0 + ww * 0.62)}" y="${f1(yy - hh * 0.55)}" width="${f1(ww * 0.2)}" height="${f1(hh * 0.55)}" fill="#3A2418" ${stk(3)}/>`;
      // a janela: acesa até a vez dela apagar
      const vez = (i * 0.37) % 1, ac = lz * (1 - clamp((ap - vez * 0.7) / 0.3));
      g += `<rect x="${f1(x0 + ww * 0.18)}" y="${f1(yy - hh * 0.72)}" width="${f1(ww * 0.24)}" height="${f1(hh * 0.24)}" fill="${mix('#2A1A14', '#FFC870', ac)}" ${stk(3)}/>`;
      if (ac > 0.02) g += `<g style="mix-blend-mode:screen">${brilho(x0 + ww * 0.3, yy - hh * 0.6, 70 * k, 0.55 * ac)}</g>`;
      if (i % 2 === 0 && fm > 0.02) fu += fumaca(x0 + ww * 0.8, yy - hh - 12, t + i * 0.7, fm, 0.5);
    });
    // chão com umas palmeiras baixas
    g = `<ellipse cx="0" cy="10" rx="820" ry="60" fill="#6A4A34" opacity="0.5"/>` + fu + g;
    for (const px of [-700, 680]) g += `<path d="M ${px} 0 C ${px + 6} -80 ${px - 4} -160 ${px + 12} -230" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M ${px} 0 C ${px + 6} -80 ${px - 4} -160 ${px + 12} -230" fill="none" stroke="#6A4A2A" stroke-width="8" stroke-linecap="round"/>` +
      [-1, -0.4, 0.4, 1].map((u) => `<path d="M ${px + 12} -230 q ${f1(u * 60)} -30 ${f1(u * 120)} ${f1(10 + Math.abs(u) * 30)}" fill="none" stroke="#4E6A3A" stroke-width="14" stroke-linecap="round"/>`).join('');
    return G(x, y, s, g);
  }
  // céu do entardecer com o sol baixo; vermelho (0 a 1) vira o céu de sangue
  function ceuTarde(t, vermelho = 0, sol = [1500, 560]) {
    return ceu('tarde', t, { solX: sol[0], solY: sol[1] }) + OP(vermelho, ceu('sangue', t, { solX: sol[0], solY: sol[1] }));
  }
  // morros do chão da aldeia (y: a base)
  const morros = (y, cor = '#8C6A54', cor2 = '#6E5242') => `<path d="M -800 ${y - 60} C -300 ${y - 160} 200 ${y - 90} 700 ${y - 130} C 1200 ${y - 170} 1700 ${y - 80} 2700 ${y - 140} L 2700 1600 L -800 1600 Z" fill="${cor}"/>` +
    `<path d="M -800 ${y} C 0 ${y - 40} 1000 ${y + 20} 2700 ${y - 30} L 2700 1600 L -800 1600 Z" fill="${cor2}"/>`;

  // ---------------------------------------------------------------- 0a. "O Cordeiro rompe o segundo selo."
  const scSelo = (t) => seloCartao(t, T.rompe - 0.3, 2, 'O CAVALO VERMELHO');

  // ---------------------------------------------------------------- 0b. "Venha!"
  // O céu escuro, já avermelhado; no "Venha!" o relâmpago, a tela clareia e treme.
  function scVenha(t) {
    const t0 = C[1], fl = pisca(t, T.venha);
    let s = ceuApoc(t, { cor: '#7A2A3A', estrelas: 0.3, nevoa: 0.5, luz: [960, 420, 640, 0.35 + 0.5 * fl] });
    s += nuvensEscuras(t, 280, 31, { luz: 0.4 + 0.5 * fl, n: 12, alt: 300 }) + nuvensEscuras(t, 780, 32, { luz: 0.3 + 0.5 * fl });
    s += raio(820, -300, 900, fl, 7) + raio(1360, -300, 650, pisca(t, T.venha + 0.1) * 0.7, 13);
    s += clarao(0.65 * fl, '#FFE6E0');
    const [sx, sy] = tremor(t, T.venha, 26, 0.7);
    const z = 1.06 + empurra(t, T.venha, 0.12, 1.0) - 0.04 * prog(t, t0, C[2]);
    return QC(olhar(s, 960, 520, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1. "Sai um cavalo vermelho."
  // Do escuro, com luz vermelha atrás: o cavalo sai em silhueta, ganha cor no "cavalo" e empina no "vermelho".
  function scVermelho(t) {
    const t0 = C[2], cor = E.inOut(prog(t, T.cavalo - 0.2, T.vermelho + 0.1));
    const emp = kf(t, [[T.vermelho - 0.15, 0], [T.vermelho + 0.3, 28, EZ.snap], [T.vermelho + 0.9, 24], [C[3] + 0.2, 6]]);
    let s = ceuApoc(t, { cor: '#8A2A2A', estrelas: 0.35, nevoa: 0.7, luz: [1100, 420, 760, 0.25 + 0.3 * cor] });
    s += `<g style="mix-blend-mode:screen"><circle cx="1050" cy="460" r="${f1(520 + 80 * cor)}" fill="#FF4A3A" opacity="${r3(0.18 + 0.22 * cor)}" filter="url(#qcBlur)"/></g>`;
    s += `<path d="M -800 1600 L -800 800 C 0 780 1000 790 2700 800 L 2700 1600 Z" fill="#1A0E12"/><path d="M -800 800 C 0 780 1000 790 2700 800" stroke="#7A2A2A" stroke-width="5" fill="none" opacity="0.7"/>`;
    const sai = E.out(prog(t, t0, T.cavalo + 0.2));
    const o = { x: lerp(620, 880, sai), y: 800, s: 0.98, t, cor: 'vermelho', sil: 1 - 0.85 * cor, empina: emp, rim: 'pnRimQ' };
    s += cavaleiro(o);
    const [sx, sy] = tremor(t, T.vermelho + 0.25, 8, 0.4);
    const z = lerp(1.15, 1.02, E.inOut(prog(t, t0, T.vermelho))) + empurra(t, T.vermelho, 0.08);
    return QC(olhar(s, lerp(820, 900, sai), 520, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2a. "O cavaleiro recebeu poder pra tirar a paz da terra"
  // Uma aldeia em paz ao entardecer, fumaça subindo; no "tirar a paz" a sombra vermelha do cavaleiro a galope passa por
  // cima dela e o céu fica vermelho.
  function scAldeia(t) {
    const t0 = C[3], sombra = prog(t, T.tirar - 0.45, T.paz + 0.6), vm = E.inOut(prog(t, T.tirar, T.paz + 0.8));
    let s = ceuTarde(t, vm);
    s += passaros(t, 3, 230, 5, '#5A3A3A');
    s += morros(760, mix('#B08868', '#7A4038', vm), mix('#8C6A54', '#5A2E2A', vm));
    s += aldeia(t, 960, 800, 0.95, { luz: 0.6 + 0.4 * (1 - vm), fumo: 1 });
    s += tinta('#C04030', 0.45 * vm);
    if (sombra > 0 && sombra < 1) {
      const o = { x: lerp(-900, 2900, sombra), y: 1100, s: 2.6, t, cor: 'vermelho', galope: t * 11, sil: 1 };
      s += `<g opacity="0.42" style="mix-blend-mode:multiply"><g filter="url(#njBlur)">${cavaleiro(o)}</g></g>`;
    }
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[4]))), cx = lerp(900, 1000, prog(t, t0, C[4]));
    const [sx, sy] = tremor(t, T.tirar, 5, 0.9);
    return QC(olhar(s, cx, 520, z, sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 2b. "e fazer que os homens se matassem uns aos outros."
  // Ao longe, no alto de um morro contra o céu vermelho: dois grupos de homens em silhueta vão um contra o outro com
  // espadas erguidas e se chocam no "matassem". Sem sangue: só as silhuetas e o tinir das espadas.
  function homem(x, y, s, t, i, fl, golpe) {
    const b = 0.55 + 0.3 * golpe, a = ((20 + b * 140) * PI) / 180, ex = 46 + Math.sin(a) * 60, ey = -172 + Math.cos(a) * 74;
    const hx = x + ex * s * fl, hy = y + ey * s, ang = (lerp(-70, 10, golpe) * PI) / 180;
    const p2 = [hx + Math.cos(ang) * 150 * s * fl, hy + Math.sin(ang) * 150 * s];
    let g = figP(x, y, s, POVO(i), t, { bracos: b, sil: '#140A0E', flip: fl < 0 });
    g += `<line x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(p2[0])}" y2="${f1(p2[1])}" stroke="#140A0E" stroke-width="${f1(12 * s)}" stroke-linecap="round"/>`;
    g += `<line x1="${f1(lerp(hx, p2[0], 0.3))}" y1="${f1(lerp(hy, p2[1], 0.3))}" x2="${f1(p2[0])}" y2="${f1(p2[1])}" stroke="#F0C8B8" stroke-width="${f1(3 * s)}" stroke-linecap="round" opacity="0.7"/>`;
    return g;
  }
  function scLuta(t) {
    const t0 = C[4], vai = E.inOut(prog(t, T.homens - 0.4, T.matassem + 0.1));
    let s = ceu('sangue', t, { solX: 960, solY: 650 });
    s += `<path d="M -800 1600 L -800 700 C -200 690 400 640 960 640 C 1500 640 2100 690 2700 700 L 2700 1600 Z" fill="#1E0E12"/>`;
    for (let i = 2; i >= 0; i--) {
      for (const fl of [1, -1]) {
        const x0 = 960 - fl * (330 + i * 120), x = lerp(x0, 960 - fl * (85 + i * 120), vai), ph = Math.sin(t * 7 + i * 1.3 + (fl > 0 ? 0 : 2));
        const golpe = vai > 0.85 ? 0.5 + 0.5 * ph : 0.15 * ph;
        s += homem(x, 652 + i * 3, 0.5 - i * 0.04, t, i + (fl > 0 ? 0 : 5), fl, golpe);
      }
    }
    const ch = pulso(t, T.matassem, 0.35);
    if (ch > 0.01) s += `<g style="mix-blend-mode:screen">${brilho(960, 560, 90, 0.8 * ch, 'jzGlowW')}</g>`;
    const [sx, sy] = tremor(t, T.matassem, 7, 0.4);
    const z = lerp(1.5, 1.2, E.inOut(prog(t, t0, C[5]))) + empurra(t, T.matassem, 0.06);
    return QC(olhar(s, 960, 570, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 3. "E lhe foi dada uma grande espada."
  // O cavaleiro do cavalo vermelho levanta o braço; a espada grande desce da luz e para na mão dele.
  function scEspada(t) {
    const t0 = C[5], desce = E.inOut(prog(t, T.dada3 - 0.05, T.pega)), bate = pulso(t, T.pega, 0.6);
    let s = ceu('sangue', t, { sol: false }) + `<g style="mix-blend-mode:screen"><circle cx="1000" cy="-60" r="620" fill="url(#qcTrono)" opacity="${r3(0.45 + 0.35 * prog(t, t0, T.dada3))}"/></g>`;
    s += raiosLuz(t, 1000, -220, 0.4 + 0.3 * prog(t, t0, T.dada3), 1.2, 7, 1400);
    s += `<path d="M -800 1600 L -800 820 C 0 800 1000 790 2700 820 L 2700 1600 Z" fill="#2A1216"/>`;
    // o braço sobe por fora (uma chave no meio), sem passar por cima do ombro
    const mao = kf2(t, [[t0, [96, -210]], [T.foi3 - 0.1, [96, -210]], [T.foi3 + 0.25, [170, -320]], [T.dada3 + 0.35, [160, -440], EZ.snap]]);
    const o = { x: 860, y: 820, s: 1.0, t, cor: 'vermelho', sil: 0.15, braco: mao, rim: 'pnRimQ', olhar: [0.4, -0.8] };
    s += cavaleiro(o);
    const [hx, hy, hr, hs] = ptCav(o, mao);
    s += espadaG(hx, hy + lerp(-760, 0, desce), hs, hr, 0.3 + 0.7 * bate);
    const [sx, sy] = tremor(t, T.pega, 7, 0.35);
    const z = lerp(1.25, 1.45, E.inOut(prog(t, t0, C[6]))) + empurra(t, T.pega, 0.05);
    return QC(olhar(s, 900, lerp(380, 430, E.inOut(prog(t, t0, C[6]))), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4. "A espada foi dada. A paz foi tirada."
  // O cavaleiro no alto do morro com a espada erguida, a aldeia lá embaixo. Em "dada" a espada brilha; em "tirada" as
  // janelas se apagam uma a uma, a fumaça some e o céu escurece; a câmera afasta.
  function scTirada(t) {
    const t0 = C[6], ap = E.inOut(prog(t, T.tirada - 0.15, T.tirada + 0.9)), br = pulso(t, T.dada4, 0.7);
    let s = ceu('sangue', t, { solX: 1560, solY: 520 });
    s += morros(760, '#5A2E2A', '#3E1E1C');
    s += aldeia(t, 1360, 740, 0.72, { luz: 1, apaga: ap, fumo: 1 - ap });
    s += escurece(0.4 * ap, '#12060A');
    // o morro do cavaleiro, à esquerda, na frente
    s += `<path d="M -800 1600 L -800 720 C -400 680 100 660 560 680 C 760 700 860 760 940 860 C 1020 960 1040 1200 1040 1600 Z" fill="#1A0C10"/>`;
    const o = { x: 380, y: 684, s: 0.8, t, cor: 'vermelho', sil: 0.55, braco: [160, -440], rim: 'pnRimQ', olhar: [0.7, 0.3] };
    s += cavaleiro(o);
    const [hx, hy, hr, hs] = ptCav(o, [160, -440]);
    s += espadaG(hx, hy, hs, hr, 0.25 + 0.75 * br);
    const z = lerp(1.45, 1.0, E.inOut(prog(t, t0 + 0.4, C[7]))) + empurra(t, T.dada4, 0.04), cx = lerp(480, 960, E.inOut(prog(t, t0 + 0.4, C[7])));
    return QC(olhar(s, cx, lerp(400, 520, E.inOut(prog(t, t0 + 0.4, C[7]))), z), { vig: 1.25 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: [[seg(L(0)), 'Apocalipse 6:3']], cut: true },
    { a: C[1], b: C[2], f: scVenha, ref: null, cut: true },
    { a: C[2], b: C[3], f: scVermelho, ref: [[seg(L(1)), 'Apocalipse 6:4']], cut: true },
    { a: C[3], b: C[4], f: scAldeia, ref: null, cut: true },
    { a: C[4], b: C[5], f: scLuta, ref: null, cut: true },
    { a: C[5], b: C[6], f: scEspada, ref: null, cut: true },
    { a: C[6], b: C[7], f: scTirada, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha; o trovão no "Venha!"
    [T.rompe, 'vidro', 0.4], [T.rompe, 'tambor', 0.45],
    [C[1] - 0.06, 'whoosh2', 0.3], [T.venha, 'trovao', 0.55],
    // 1. o cavalo vermelho empina
    [C[2] - 0.1, 'whoosh2', 0.28], [T.sai, 'bufo_a', 0.3], [T.vermelho, 'relincho', 0.5],
    // 2. a aldeia em paz; a sombra passa; os homens se enfrentam
    [C[3] - 0.1, 'whoosh2', 0.25], [C[3], 'passaros', 0.2, T.tirar - C[3]], [T.tirar - 0.4, 'corrida', 0.4, 1.4], [T.tirar - 0.1, 'whoosh2', 0.35],
    [C[4] - 0.1, 'whoosh2', 0.3], [T.homens - 0.3, 'clamor', 0.3, C[5] - T.homens + 0.3], [T.matassem, 'espada', 0.45],
    // 3. a espada desce até a mão
    [C[5] - 0.1, 'whoosh2', 0.3], [T.dada3 - 0.1, 'riser', 0.32], [T.pega, 'espada', 0.5],
    // 4. a espada brilha; as luzes se apagam
    [C[6] - 0.1, 'whoosh2', 0.28], [T.dada4, 'tinido_a', 0.35], [T.tirada, 'sino_grave', 0.42], [T.tirada, 'vento_a', 0.25, C[7] - T.tirada],
  ];
  return { cenas, som };
})();
