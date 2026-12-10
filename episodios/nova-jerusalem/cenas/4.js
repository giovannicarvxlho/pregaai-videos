// Bloco 4: a segunda coisa, o tamanho (parte 4 do roteiro, frases 23 a 30), de LIMITES[3] a LIMITES[4].
// O cartão 2; o anjo encosta a vara de ouro na muralha e as marcas acendem de baixo para cima (Ap 21:15); a cidade e a
// seta do comprimento (2.200 km), depois a da largura e a da altura (Ap 21:16); a cidade ao lado da Terra, vista do
// espaço, com a órbita da Estação Espacial e quatro alturas dela empilhadas abaixo do alto da cidade; duas pessoas de
// hoje lendo a Bíblia (uma lê a medida, a outra lê o doze); o pergaminho com "12.000 estádios = 12 × 1.000"; a muralha
// em corte, com a espessura e uma pessoa minúscula em cima (Ap 21:17); as três medidas iguais acendendo juntas.
// A tela não escreve "cubo" (a NVI diz "quadrangular"; nota no roteiro).
const BLOCO_4 = (() => {
  // a n-ésima vez que a palavra w aparece na frase i (pw só acha a primeira)
  function pwN(i, w, n) {
    const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4], nm = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase();
    let c = 0;
    if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nm(ws[k]) === nm(w) && ++c === n) return ts[k] - 0.04;
    return pw(i, w);
  }
  const T = {
    mediu: pw(24, 'mediu'), vara: pw(24, 'vara'), ouro: pw(24, 'ouro'),
    dois: pw(25, 'dois'), km: pw(25, 'quilômetros'), comp25: pw(25, 'comprimento'),
    largura26: pw(26, 'largura'), altura26: pw(26, 'altura'), iguais26: pw(26, 'iguais'),
    altura27: pw(27, 'altura'), quatro: pw(27, 'quatro'), vezes27: pw(27, 'vezes'), orbita: pw(27, 'órbita'), estacao: pw(27, 'estação'),
    medidas28: pw(28, 'medidas'), letra: pw(28, 'letra'), e28: pw(28, 'e'), simbolo: pw(28, 'símbolo'), original: pw(28, 'original'),
    doze1: pw(28, 'doze'), doze2: pwN(28, 'doze', 2), estadios: pw(28, 'estádios'), vezes28: pw(28, 'vezes'),
    muralha: pw(29, 'muralha'), sessenta: pw(29, 'sessenta'), metros: pw(29, 'metros'), espessura: pw(29, 'espessura'),
    detalhe: pw(30, 'detalhe'), comp30: pw(30, 'comprimento'), largura30: pw(30, 'largura'), altura30: pw(30, 'altura'), iguais30: pw(30, 'iguais'),
  };
  const C = [LIMITES[3], at(24), at(25), at(26), at(27), at(28), T.original - 0.2, at(29), at(30), LIMITES[4]];

  // ---------------------------------------------------------------- peças do bloco
  const anton = (x, y, txt, fs, cor = '#FFD84A', anc = 'middle', sw = 14) =>
    `<text x="${f1(x)}" y="${f1(y)}" font-family="Anton" font-size="${fs}" text-anchor="${anc}" stroke="#0B0B0B" stroke-width="${sw}" stroke-linejoin="round" fill="none">${txt}</text>` +
    `<text x="${f1(x)}" y="${f1(y)}" font-family="Anton" font-size="${fs}" text-anchor="${anc}" fill="${cor}">${txt}</text>`;
  // a muralha de jaspe de perto, chão de ouro em y 830
  function muroJaspe() {
    let s = `<rect x="-800" y="-900" width="3520" height="1730" fill="url(#njJaspe)"/>`;
    for (let i = -6; i <= 14; i++) s += `<line x1="${i * 200}" y1="-900" x2="${i * 200}" y2="830" stroke="#FFFFFF" stroke-width="5" opacity="0.45"/>`;
    for (let j = 1; j < 8; j++) s += `<line x1="-800" y1="${830 - j * 150}" x2="2720" y2="${830 - j * 150}" stroke="#7FB89C" stroke-width="4" opacity="0.5"/>`;
    s += `<rect x="-800" y="830" width="3520" height="800" fill="url(#njOuro)" ${stk(6)}/>`;
    s += `<rect x="-800" y="830" width="3520" height="30" fill="#FFFFFF" opacity="0.35"/>`;
    return s;
  }
  // a vara de ouro de medir (Ap 21:15), de pé em (x, chão), altura h; k (0 a 1): as marcas acesas de baixo para cima
  function vara(x, chao, h, k, t) {
    let g = `<rect x="${x - 13}" y="${chao - h}" width="26" height="${h}" rx="10" fill="url(#jzGold)" ${stk(6)}/>`;
    g += `<rect x="${x - 5}" y="${chao - h + 12}" width="6" height="${h - 24}" fill="#FFF6CF" opacity="0.6"/>`;
    const n = 12;
    for (let i = 1; i < n; i++) {
      const y = chao - (h * i) / n, on = clamp((k * n - i + 1) * 2);
      g += `<line x1="${x - 13}" y1="${f1(y)}" x2="${x + 13}" y2="${f1(y)}" stroke="${OL}" stroke-width="4"/>`;
      if (on > 0) g += `<g style="mix-blend-mode:screen">${brilho(x, y, 60, 0.85 * on * (0.8 + 0.2 * Math.sin(t * 6 + i)), 'jzGlowW')}</g><line x1="${x - 32}" y1="${f1(y)}" x2="${x + 32}" y2="${f1(y)}" stroke="#FFF6CF" stroke-width="6" stroke-linecap="round" opacity="${r3(on)}"/>`;
    }
    return g;
  }
  // geometria da cidade (a mesma da cidade() do comum): pontos das três medidas
  function setasCidade(cx, base, L, kC, kL, kA, rotulo, o = {}) {
    const x0 = cx - L / 2, x1 = cx + L / 2, y1 = base - L, dx = L * 0.34, dy = -L * 0.22, off = L * 0.07, fs = o.fs || Math.max(40, L * 0.075);
    const cor = o.cor || '#FFFFFF';
    return {
      comp: medida([x0, base + off], [x1, base + off], kC, rotulo, { fs, dy: fs * 1.1, cor }),
      larg: medida([x0 - off * 0.3, y1 - off], [x0 + dx - off * 0.3, y1 + dy - off], kL, rotulo, { fs, dx: -fs * 1.9, dy: -fs * 0.2, cor }),
      alt: medida([x1 + dx + off * 0.7, base + dy], [x1 + dx + off * 0.7, y1 + dy], kA, rotulo, { fs, dx: fs * 1.9, dy: fs * 0.35, cor }),
      mC: [(x0 + x1) / 2, base + off], mL: [x0 + dx / 2, y1 + dy / 2 - off], mA: [x1 + dx + off * 0.7, base + dy - L / 2],
    };
  }
  // a Estação Espacial (silhueta simples: a treliça, os painéis e o módulo do meio), centro em (x, y), s = 1: ~220 px
  function estacao(x, y, s, t) {
    let g = `<rect x="-110" y="-6" width="220" height="12" fill="#C9CED6" ${stk(4)}/>`;
    [-92, -58, 58, 92].forEach((px) => [-1, 1].forEach((sd) => {
      g += `<rect x="${px - 14}" y="${sd < 0 ? -78 : 10}" width="28" height="68" fill="#2C4A8A" ${stk(4)}/>`;
      g += `<line x1="${px}" y1="${sd < 0 ? -78 : 10}" x2="${px}" y2="${sd < 0 ? -10 : 78}" stroke="#7FA6E8" stroke-width="2"/>`;
    }));
    g += `<rect x="-34" y="-16" width="68" height="32" rx="12" fill="#E8ECF2" ${stk(4)}/><rect x="-10" y="-26" width="20" height="52" rx="8" fill="#D6DCE6" ${stk(4)}/>`;
    return G(x, y + Math.sin(t * 1.4) * 3, s, g, -4);
  }
  // espaço: o fundo escuro com estrelas e a curva da Terra (o horizonte em y = chao no meio da tela)
  function espaco(t, chao) {
    const id = 'njEsp' + (UID++), idT = 'njTerra' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05081A"/><stop offset="0.7" stop-color="#0E1838"/><stop offset="1" stop-color="#22407A"/></linearGradient>`;
    s += `<radialGradient id="${idT}" cx="0.5" cy="0" r="0.03"><stop offset="0" stop-color="#4C8FD8"/><stop offset="1" stop-color="#1F4E92"/></radialGradient>`;
    s += `<rect x="-2000" y="-1600" width="6000" height="${chao + 1700}" fill="url(#${id})"/>`;
    const r = rng(71);
    for (let i = 0; i < 160; i++) { const x = -1600 + r() * 5000, y = -1500 + r() * (chao + 1300), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5 + r() * 2.5)}" fill="#FFFFFF" opacity="${r3(0.35 + 0.55 * k * r())}"/>`; }
    const R = 9000, cx = 1000, cy = chao + R;
    s += `<circle cx="${cx}" cy="${cy}" r="${R + 60}" fill="#7FC4FF" opacity="0.25" filter="url(#njBlur)"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R + 18}" fill="#A8DCFF" opacity="0.5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${idT})" ${stk(6)}/>`;
    [[-300, 40, 260], [700, 30, 180], [1500, 60, 320], [2300, 40, 200]].forEach(([x, dy, w]) => (s += `<ellipse cx="${x}" cy="${chao + dy}" rx="${w}" ry="${f1(w * 0.12)}" fill="#3F8A5A" opacity="0.8"/>`));
    s += `<path d="M -2000 ${chao + 4} Q 1000 ${chao - 6} 4000 ${chao + 4}" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.5"/>`;
    return s;
  }
  // uma Bíblia aberta segurada com as duas mãos (desenhada entre o corpo e os braços)
  function leitor(o, livroOp = 1) {
    const F = fig({ ...o, armL: { to: [-74, -178], front: true }, armR: { to: [74, -178], front: true } });
    const livro = G(o.x, o.y, o.s, `<g transform="translate(0 -182)"><path d="M -96 -54 L 0 -40 L 96 -54 L 96 46 L 0 60 L -96 46 Z" fill="#7A3A2E" ${stk(6)}/>` +
      `<path d="M -86 -48 L -2 -36 L -2 52 L -86 40 Z" fill="#F6EEDC" ${stk(4)}/><path d="M 86 -48 L 2 -36 L 2 52 L 86 40 Z" fill="#F6EEDC" ${stk(4)}/>` +
      [0, 1, 2, 3].map((i) => `<path d="M -74 ${-28 + i * 18} L -16 ${-20 + i * 18} M 16 ${-20 + i * 18} L 74 ${-28 + i * 18}" stroke="#B8A890" stroke-width="4" stroke-linecap="round"/>`).join('') + `</g>`);
    return F.sombra + F.tras + F.pes + F.corpo + F.ombros + F.cabeca + OP(livroOp, livro) + F.bracoL + F.bracoR;
  }
  const LEITOR2 = { ...HOJE, skin: '#8D5A3B', hair: '#1A1210', robe: '#B8574A', shoe: '#2A2A2A' };
  // a cidade de linhas (só as arestas, de luz), girando devagar: comprimento, largura e altura iguais
  function cidadeLinhas(cx, cy, h, t, ks, cheia) {
    const a = 0.62 + 0.12 * Math.sin(t * 0.35), p = 0.42, P = (x, y, z) => {
      const X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a), Y = y * Math.cos(p) - Z * Math.sin(p), Zp = y * Math.sin(p) + Z * Math.cos(p), f = 1 / (1 + Zp * 0.12);
      return [cx + X * h * f, cy + Y * h * f];
    };
    const V = [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1], [-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]].map(([x, y, z]) => P(x, -y, z));
    const E_ = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    let s = '';
    if (cheia > 0.01) [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [0, 3, 7, 4], [3, 2, 6, 7]].forEach((fc) => (s += `<path d="M ${fc.map((i) => V[i].map(f1).join(' ')).join(' L ')} Z" fill="#FFD866" opacity="${r3(0.18 * cheia)}"/>`));
    E_.forEach(([i, j]) => (s += `<line x1="${f1(V[i][0])}" y1="${f1(V[i][1])}" x2="${f1(V[j][0])}" y2="${f1(V[j][1])}" stroke="#FFE7A0" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`));
    // as três arestas que saem do canto da frente de baixo: comprimento (x), largura (z), altura (y)
    const canto = V[4], arestas = [[4, 5], [4, 7], [4, 0]];
    let rot = '';
    arestas.forEach(([i, j], n) => {
      const k = ks[n];
      if (k <= 0.01) return;
      const A = V[i], B = L2(V[i], V[j], E.out(clamp(k * 1.6)));
      s += `<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="#6FB1FC" stroke-width="11" stroke-linecap="round"/>`;
      // o rótulo: para fora do centro, sem descer abaixo de cy + 310 (a legenda fica embaixo); o da altura, à esquerda
      const m = L2(V[i], V[j], 0.5), out = [m[0] - cx, m[1] - cy], d = Math.hypot(out[0], out[1]) || 1;
      const [lx, ly, anc] = n === 2 ? [m[0] - 36, m[1] + 22, 'end'] : [m[0] + (out[0] / d) * 130, Math.min(m[1] + (out[1] / d) * 130, cy + 310) + 22, 'middle'];
      rot += OP(clamp((k - 0.4) * 2.5), anton(lx, ly, '2.200 KM', 62, '#FFD84A', anc));
    });
    s += `<circle cx="${f1(canto[0])}" cy="${f1(canto[1])}" r="14" fill="#6FB1FC" ${stk(5)}/>`;
    return s + rot;
  }

  // ---------------------------------------------------------------- 23. "A segunda: o tamanho."
  const scCartao = (t) => coisa(t, C[0], 2, 'O TAMANHO');

  // ---------------------------------------------------------------- 24. o anjo e a vara de ouro
  // A vara de pé encostada na muralha de jaspe; o anjo a segura e olha para cima enquanto as marcas acendem.
  function scVara(t) {
    const t0 = C[1], k = E.inOut(prog(t, T.mediu - 0.1, T.ouro + 0.3)), ent = E.out(prog(t, t0, t0 + 0.5));
    let s = muroJaspe();
    s += vara(960, 830, 660, k, t);
    s += `<g style="mix-blend-mode:screen">${brilho(740, 520, 320, 0.7, 'jzGlowW')}</g>`;
    const A = fig({ x: lerp(700, 740, ent), y: 830, s: 0.95, c: ANJO, t, bob: resp(t) * 2, face: { look: [0.6, lerp(0.1, -0.7, k)], blink: piscar(t, 4), curve: 0.15 },
      armR: { to: [232, -330], front: true }, armL: { to: [-70, -150] } });
    s += A.tudo;
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[2]))), cy = lerp(580, 430, k);
    return NJ(olhar(s, 900, cy, z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 25 e 26. as medidas da cidade
  // A cidade sobre a terra nova; a seta do comprimento cresce com "dois mil e duzentos quilômetros"; depois a da largura
  // e a da altura, cada uma na sua palavra, com o mesmo rótulo; em "iguais", as três pulsam juntas.
  const CID = { cx: 900, base: 700, L: 480 };
  function cenaMedidas(t, kC, kL, kA, pul) {
    let s = ceuDia(t, { raios: 0.5, rx: 900, nuvens: true });
    s += `<path d="M -800 700 C 0 670 1900 670 2700 700 L 2700 1600 L -800 1600 Z" fill="#8CC06A" ${stk(6)}/>`;
    s += cidade(CID.cx, CID.base, CID.L, t, { brilho: 0.8, portas: 0.6, grade: 0.5 });
    const S = setasCidade(CID.cx, CID.base, CID.L, kC, kL, kA, '2.200 KM', { fs: 60 });
    if (pul > 0.01) [S.mC, S.mL, S.mA].forEach((m) => (s += `<g style="mix-blend-mode:screen">${brilho(m[0], m[1], 170, 0.9 * pul, 'jzGlowW')}</g>`));
    return s + S.comp + S.larg + S.alt;
  }
  function scComprimento(t) {
    const t0 = C[2], kC = prog(t, T.dois, T.km + 0.3);
    const z = lerp(1.3, 1.12, E.out(prog(t, t0, C[3]))), cx = lerp(820, 900, prog(t, t0, C[3]));
    return NJ(olhar(cenaMedidas(t, kC, 0, 0, 0), cx, lerp(640, 560, prog(t, t0, C[3])), z), { vig: 0.7 });
  }
  function scIguais(t) {
    const t0 = C[3], kL = prog(t, T.largura26 - 0.05, T.largura26 + 0.55), kA = prog(t, T.altura26 - 0.05, T.altura26 + 0.55), pul = pulso(t, T.iguais26, 0.8);
    const z = lerp(0.98, 1.06, E.inOut(prog(t, t0, C[4])));
    return NJ(olhar(cenaMedidas(t, 1, kL, kA, pul), 960, 500, z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 27. a altura e a órbita da Estação Espacial
  // Escala: 0,5 px por km. A Terra embaixo (horizonte em y 900), a Estação a ~420 km (dentro da faixa de 370 a 460 km da
  // NASA; a tela não escreve esse número), a régua de 2.200 km ao lado da cidade e quatro alturas da órbita empilhadas,
  // que param bem abaixo do alto. A câmera começa na Estação e abre até o alto da cidade.
  function scOrbita(t) {
    const t0 = C[4], KM = 0.5, CH = 900, yE = CH - 420 * KM, topo = CH - 2200 * KM;
    let s = espaco(t, CH);
    s += `<path d="M -1200 ${yE} Q 300 ${yE - 6} 690 ${yE}" fill="none" stroke="#9CC8FF" stroke-width="4" stroke-dasharray="16 14" opacity="0.7"/>`;
    s += cidade(1250, CH, 1100, t, { brilho: 0.7, portas: 0.6, grade: 0.55 });
    const kR = prog(t, T.altura27 - 0.05, T.quatro - 0.1);
    s += regua(600, CH, topo, kR, '2.200 KM', { fs: 84, ladoTexto: -44 });
    for (let i = 0; i < 4; i++) {
      const ki = E.out(prog(t, T.quatro + i * 0.22, T.quatro + i * 0.22 + 0.3));
      if (ki <= 0.01) continue;
      const ya = CH - 420 * KM * i, yb = CH - 420 * KM * (i + 1), yk = lerp(ya, yb, ki);
      s += `<path d="M 520 ${ya} L 548 ${ya} M 534 ${ya} L 534 ${f1(yk)} M 520 ${f1(yk)} L 548 ${f1(yk)}" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/>`;
      s += `<path d="M 520 ${ya} L 548 ${ya} M 534 ${ya} L 534 ${f1(yk)} M 520 ${f1(yk)} L 548 ${f1(yk)}" fill="none" stroke="#9CC8FF" stroke-width="6" stroke-linecap="round"/>`;
      s += OP(ki, anton(494, (ya + yb) / 2 + 22, String(i + 1), 64, '#9CC8FF', 'end', 12));
    }
    const pe = pulso(t, T.estacao, 0.9), lb = E.out(prog(t, T.orbita, T.estacao + 0.2));
    s += `<g style="mix-blend-mode:screen">${brilho(100, yE, 200, 0.35 + 0.6 * pe, 'jzGlowW')}</g>`;
    s += estacao(100, yE, 0.62 * (1 + 0.12 * pe), t);
    s += OP(lb, anton(-80, yE - 84, 'ESTAÇÃO ESPACIAL', 64, '#FFFFFF', 'start', 14));
    const k = E.inOut(prog(t, T.altura27 - 0.1, T.quatro + 0.1));
    const z = lerp(1.15, 0.7, k), cx = lerp(170, 1250, k), cy = lerp(620, 300, k);
    return NJ(olhar(s, cx, cy, z), { vig: 0.6 });
  }

  // ---------------------------------------------------------------- 28. ao pé da letra ou como símbolo
  // Duas pessoas de hoje lendo a Bíblia, em duas metades: a da esquerda acende com "ao pé da letra" (a seta de 2.200 km
  // em cima dela), a da direita com "como símbolo" (o doze aceso em cima dela). A câmera passa de uma para a outra.
  function scLeituras(t) {
    const t0 = C[5], vira = E.inOut(prog(t, T.e28 - 0.1, T.e28 + 0.5)), kE = prog(t, T.medidas28 - 0.1, T.letra + 0.3), kD = E.out(prog(t, T.simbolo - 0.15, T.simbolo + 0.5));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#2A2232"/>`;
    s += `<rect x="-800" y="-900" width="1760" height="2900" fill="#22324E" opacity="${r3(lerp(1, 0.45, vira))}"/>`;
    s += `<rect x="960" y="-900" width="1760" height="2900" fill="#4A3424" opacity="${r3(lerp(0.45, 1, vira))}"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(560, 520, 600, lerp(0.5, 0.15, vira), 'jzGlowW')}${brilho(1360, 520, 600, lerp(0.1, 0.5, vira), 'jzGlow')}</g>`;
    s += `<line x1="960" y1="-900" x2="960" y2="1600" stroke="#FFFFFF" stroke-width="4" opacity="0.25"/>`;
    // esquerda: a medida ao pé da letra
    s += OP(lerp(1, 0.4, vira), medida([340, 250], [780, 250], kE, '2.200 KM', { fs: 76, dy: -34 }));
    // direita: o doze, como símbolo
    if (kD > 0.01) s += OP(kD, `<g transform="translate(1360 300) scale(${r3(lerp(1.4, 1, EZ.snap(kD)) * (1 + 0.03 * Math.sin(t * 3)))})"><g style="mix-blend-mode:screen">${brilho(0, -40, 260, 0.8, 'jzGlow')}</g>` +
      `<text y="40" font-family="Gasoek One" font-size="230" text-anchor="middle" fill="url(#jzGold)" stroke="#1E1418" stroke-width="16" paint-order="stroke">12</text></g>`);
    const rosto = (seed, alvo) => ({ look: [0, lerp(0.45, -0.5, alvo)], blink: piscar(t, seed), curve: 0.15 });
    s += OP(lerp(1, 0.55, vira), leitor({ x: 560, y: 930, s: 0.82, c: HOJE, t, bob: resp(t) * 1.5, face: rosto(2, kE) }));
    s += OP(lerp(0.55, 1, vira), leitor({ x: 1360, y: 930, s: 0.82, c: LEITOR2, t, bob: resp(t, 1) * 1.5, flip: true, face: rosto(5, kD) }));
    const z = 1.12 + 0.04 * prog(t, t0, C[6]), cx = lerp(640, 1280, vira);
    return NJ(olhar(s, cx, 520, z), { vig: 0.9 });
  }
  // "no original, são doze mil estádios, doze vezes mil": o pergaminho com a medida como está no grego
  function scOriginal(t) {
    const t0 = C[6], ab = E.out(prog(t, t0, t0 + 0.6)), k1 = E.out(prog(t, T.doze1 - 0.05, T.estadios + 0.3)), k2 = E.out(prog(t, T.doze2 - 0.05, T.vezes28 + 0.4));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#1E1612"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 460, 900, 0.45, 'jzGlow')}</g>`;
    s += rolo(960, 470, 3.6 * lerp(0.85, 1, ab), 0, 0);
    s += OP(k1, `<g transform="translate(960 420) scale(${r3(lerp(1.25, 1, EZ.snap(k1)))})">` +
      `<text y="0" font-family="Anton" font-size="132" text-anchor="middle" fill="#4A2E16">12.000 ESTÁDIOS</text></g>`);
    s += OP(k2, `<g transform="translate(960 610) scale(${r3(lerp(1.3, 1, EZ.snap(k2)) * (1 + 0.06 * pulso(t, T.vezes28 + 0.3, 0.6)))})">` + anton(0, 0, '12 × 1.000', 150, '#6FB1FC', 'middle', 18) + `</g>`);
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[7])));
    return NJ(olhar(s, 960, 500, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 29. a muralha de 65 metros
  // A muralha em corte (a ponta dela, de frente), indo para o fundo; a seta da espessura no alto; uma pessoa minúscula em
  // cima, para a escala (1,7 m contra 65 m). Em "espessura" a câmera chega perto da pessoa.
  function scMuralha(t) {
    const t0 = C[7], km = prog(t, T.sessenta - 0.05, T.metros + 0.3), ach = E.inOut(prog(t, T.espessura - 0.3, C[8] + 0.2));
    let s = ceuDia(t, { raios: 0.4, rx: 1400, nuvens: true });
    s += `<path d="M -800 860 C 0 840 1900 840 2700 860 L 2700 1600 L -800 1600 Z" fill="#8CC06A" ${stk(6)}/>`;
    const X0 = 560, X1 = 1280, Y0 = 360, DX = 560, DY = -190;
    // a muralha indo para o fundo (lado e topo), depois a face do corte
    s += `<path d="M ${X1} ${Y0} L ${X1 + DX} ${Y0 + DY} L ${X1 + DX} 860 L ${X1} 1100 Z" fill="#7FB89C" ${stk(6)}/>`;
    for (let j = 1; j < 6; j++) s += `<path d="M ${X1} ${Y0 + j * 130} L ${X1 + DX} ${Y0 + DY + j * 110}" stroke="#5E9A80" stroke-width="4" opacity="0.6"/>`;
    s += `<path d="M ${X0} ${Y0} L ${X1} ${Y0} L ${X1 + DX} ${Y0 + DY} L ${X0 + DX} ${Y0 + DY} Z" fill="#CDEBDC" ${stk(6)}/>`;
    s += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${1100 - Y0}" fill="url(#njJaspe)" ${stk(7)}/>`;
    for (let j = 1; j < 6; j++) s += `<line x1="${X0}" y1="${Y0 + j * 130}" x2="${X1}" y2="${Y0 + j * 130}" stroke="#7FB89C" stroke-width="4" opacity="0.55"/>`;
    for (let i = 1; i < 4; i++) s += `<line x1="${X0 + i * 180}" y1="${Y0}" x2="${X0 + i * 180}" y2="1100" stroke="#FFFFFF" stroke-width="4" opacity="0.4"/>`;
    // a pessoa em cima, perto da quina da frente (1,7 m em 65 m = 19 px em 720 px)
    const px = 930, py = Y0 + DY * 0.12;
    s += `<g style="mix-blend-mode:screen">${brilho(px, py - 12, 60, 0.5 + 0.4 * ach, 'jzGlowW')}</g>`;
    s += figP(px, py, 0.075, POVO(4), t, { olhar: 0 });
    if (ach > 0.05) s += `<circle cx="${px}" cy="${f1(py - 11)}" r="${f1(26 + 4 * Math.sin(t * 5))}" fill="none" stroke="#FFD84A" stroke-width="3" opacity="${r3(ach)}"/>`;
    s += medida([X0, Y0 - 70], [X1, Y0 - 70], km, '65 M', { fs: 96, dy: -40 });
    const z = lerp(1.0, 2.4, ach) + 0.04 * prog(t, t0, C[8]), cx = lerp(960, px, ach), cy = lerp(500, py + 20, ach);
    return NJ(olhar(s, cx, cy, z), { vig: 0.7 });
  }

  // ---------------------------------------------------------------- 30. "Guarda esse detalhe"
  // A cidade só em linhas de luz, girando devagar no escuro; as três arestas do mesmo canto acendem, cada uma na sua
  // palavra, com o mesmo rótulo; em "iguais" as faces se enchem de luz.
  function scDetalhe(t) {
    const t0 = C[8], ks = [prog(t, T.comp30 - 0.05, T.comp30 + 0.5), prog(t, T.largura30 - 0.05, T.largura30 + 0.5), prog(t, T.altura30 - 0.05, T.altura30 + 0.5)];
    const cheia = E.out(prog(t, T.iguais30 - 0.05, T.iguais30 + 0.5));
    let s = `<rect x="-800" y="-900" width="3520" height="2900" fill="#14101E"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 400, 700, 0.35 + 0.2 * cheia, 'jzGlow')}</g>`;
    s += ciscos(t, 200, 0, 1520, 900, 18, 61, '#FFE7A0');
    s += cidadeLinhas(960, 380, 180, t, ks, cheia);
    const z = lerp(0.95, 1.1, E.inOut(prog(t, t0, C[9]))) + 0.03 * pulso(t, T.iguais30, 0.6);
    return NJ(olhar(s, 960, 440, z), { vig: 1.0 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: null, cut: true },
    { a: C[1], b: C[2], f: scVara, ref: [[seg(24), 'Apocalipse 21:15']], cut: true },
    { a: C[2], b: C[3], f: scComprimento, ref: [[seg(25), 'Apocalipse 21:16']], cut: true },
    { a: C[3], b: C[4], f: scIguais, ref: null, cut: true },
    { a: C[4], b: C[5], f: scOrbita, ref: null, cut: true },
    { a: C[5], b: C[6], f: scLeituras, ref: null, cut: true },
    { a: C[6], b: C[7], f: scOriginal, ref: [[T.original, 'Apocalipse 21:16']], cut: true },
    { a: C[7], b: C[8], f: scMuralha, ref: [[seg(29), 'Apocalipse 21:17']], cut: true },
    { a: C[8], b: C[9], f: scDetalhe, ref: [[seg(30), 'Apocalipse 21:16']], cut: true },
  ];
  const som = [
    // 23. o cartão
    [C[0] - 0.1, 'whoosh2', 0.35], [C[0] + 0.3, 'marca', 0.55], [C[0] + 0.3, 'tambor', 0.45],
    // 24. a vara: as marcas acendem
    [C[1] - 0.1, 'whoosh2', 0.3], [T.mediu - 0.1, 'riser', 0.3], ...[0, 1, 2, 3, 4, 5].map((i) => [lerp(T.mediu, T.ouro + 0.2, i / 5), 'toque', 0.22]), [T.ouro, 'tinido_a', 0.35],
    // 25 e 26. as setas
    [C[2] - 0.1, 'whoosh2', 0.3], [T.dois, 'flecha', 0.35], [T.km, 'carimbo', 0.4],
    [T.largura26 - 0.05, 'flecha', 0.32], [T.altura26 - 0.05, 'flecha', 0.32], [T.iguais26, 'sino_grave', 0.35],
    // 27. o espaço
    [C[4] - 0.1, 'whoosh2', 0.3], [C[4], 'vento_a', 0.12, C[5] - C[4]], [T.altura27 - 0.1, 'riser', 0.4], ...[0, 1, 2, 3].map((i) => [T.quatro + i * 0.22, 'toque', 0.3]), [T.estacao, 'tinido_a', 0.35],
    // 28. as duas leituras e o original
    [C[5] - 0.1, 'whoosh2', 0.3], [C[5] + 0.1, 'pergaminho', 0.3], [T.letra, 'flecha', 0.3], [T.simbolo, 'tinido_a', 0.4],
    [C[6] - 0.1, 'pergaminho', 0.45], [T.doze1, 'carimbo', 0.45], [T.vezes28, 'tambor', 0.4],
    // 29. a muralha
    [C[7] - 0.1, 'whoosh2', 0.3], [C[7], 'pedras', 0.3], [T.sessenta, 'flecha', 0.35], [T.metros, 'carimbo', 0.4], [T.espessura, 'whoosh2', 0.25],
    // 30. guarda esse detalhe
    [C[8] - 0.1, 'ceu_abre', 0.3], [T.comp30, 'toque', 0.3], [T.largura30, 'toque', 0.3], [T.altura30, 'toque', 0.3], [T.iguais30, 'sino_grave', 0.4],
  ];
  return { cenas, som };
})();
