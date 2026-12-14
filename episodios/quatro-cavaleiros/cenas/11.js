// Bloco 11: o sétimo selo (Ap 8:1-5), de LIMITES[10] a LIMITES[11]. O clímax: o último selo racha em close e a luz sai;
// montagem rápida do que veio antes (trovão, os quatro cavalos, o terremoto, as estrelas caindo) que desacelera até
// parar; o céu do trono parado, sem som; os anciãos com as harpas abaixadas; o cartão "silêncio no céu" (só em Ap 8:1);
// a luz do altar acende; o anjo com o incensário junto ao altar; o incenso; a fumaça sobe com as orações até a luz do
// trono; as taças de ouro (Ap 5:8) e o "até quando" debaixo do altar (Ap 6:10) em memória; a fumaça brilha na luz; o
// anjo enche o incensário com fogo do altar e lança sobre a terra: trovões, vozes, relâmpagos e um terremoto (Ap 8:5).
const BLOCO_11 = (() => {
  const K = 11;
  const L = (j) => PARTS[K - 1] + j;
  const T = {
    rompe: pw(L(0), 'rompe'), setimo: pw(L(0), 'sétimo'), selo: pw(L(0), 'selo'),
    trovao: pw(L(1), 'trovão'), quatro: pw(L(1), 'quatro'), terremoto1: pw(L(1), 'terremoto'), estrelas: pw(L(1), 'estrelas'),
    vem: pw(L(1), 'vem'), isto: pw(L(1), 'isto'),
    silencio2: pw(L(2), 'silêncio'), nada: pw(L(3), 'nada'),
    silencio4: pw(L(4), 'silêncio'), ceu4: pw(L(4), 'céu'), aqui: pw(L(4), 'aqui'),
    calou: pw(L(5), 'calou'),
    diz6: pw(L(6), 'diz'), acontece: pw(L(6), 'acontece'),
    anjo7: pw(L(7), 'anjo'), incensario7: pw(L(7), 'incensário'), pe: pw(L(7), 'pé'), altar7: pw(L(7), 'altar'), diante7: pw(L(7), 'diante'),
    recebe: pw(L(8), 'recebe'), incenso8: pw(L(8), 'incenso'), oracoes8: pw(L(8), 'orações'), santos8: pw(L(8), 'santos'),
    sobe: pw(L(9), 'sobe'), deus9: pw(L(9), 'deus'), fumaca9: pw(L(9), 'fumaça'), oracoes9: pw(L(9), 'orações'),
    tacas: pw(L(10), 'taças'), ate: pw(L(10), 'até'), debaixo: pw(L(10), 'debaixo'),
    sumido: pw(L(11), 'sumido'), estavam: pw(L(11), 'estavam'), trono11: pw(L(11), 'trono'),
    enche: pw(L(12), 'enche'), fogo: pw(L(12), 'fogo'), lanca: pw(L(12), 'lança'), terra: pw(L(12), 'terra'),
    trovoes: pw(L(12), 'trovões'), vozes: pw(L(12), 'vozes'), relampagos: pw(L(12), 'relâmpagos'), terremoto: pw(L(12), 'terremoto'),
  };
  const C = [LIMITES[K - 1], at(L(1)), T.quatro, T.terremoto1, T.estrelas, at(L(2)), at(L(3)), at(L(4)), at(L(5)), at(L(6)),
    at(L(7)), at(L(8)), at(L(9)), at(L(10)), pw(L(10), 'e', -0.15), at(L(11)), at(L(12)), pw(L(12), 'sobre'), T.trovoes,
    T.relampagos, T.terremoto, LIMITES[K]];

  // ---------------------------------------------------------------- peças locais
  // relâmpago em zigue-zague de (x0, y0) a (x1, y1); op: o clarão (0 a 1)
  function raio(x0, y0, x1, y1, seed, op, w = 1) {
    if (op <= 0.01) return '';
    const r = rng(seed), P = [], n = 9;
    for (let i = 0; i <= n; i++) { const u = i / n; P.push([lerp(x0, x1, u) + (i && i < n ? (r() - 0.5) * 140 : 0), lerp(y0, y1, u)]); }
    const br = [P[4], [P[4][0] + 120 + r() * 80, P[4][1] + 120], [P[4][0] + 170 + r() * 60, P[4][1] + 240]];
    const d = M_(P), d2 = M_(br);
    return OP(op, `<g style="mix-blend-mode:screen"><path d="${d}" fill="none" stroke="#9FB8FF" stroke-width="${f1(40 * w)}" opacity="0.35" filter="url(#njBlur)" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${f1(8 * w)}" stroke-linejoin="round"/><path d="${d2}" fill="none" stroke="#FFFFFF" stroke-width="${f1(4 * w)}" stroke-linejoin="round"/></g>`);
  }
  // chão escuro da terra com os morros; crack (0 a 1): a fenda do terremoto abrindo no meio
  function terraNoite(t, o = {}) {
    let s = ceuApoc(t, { cor: o.cor || '#5A2A3A', nevoa: 0.55, estrelas: o.estrelas ?? 0.5, seed: o.seed || 33 });
    s += `<g style="mix-blend-mode:screen"><ellipse cx="960" cy="640" rx="1500" ry="170" fill="${o.cor || '#5A2A3A'}" opacity="0.55" filter="url(#qcBlur)"/></g>`;
    s += montanhas(t, { hora: 'noite', y: 640, alto: 1.1, seed: 71 });
    s += `<path d="M -700 640 C 0 620 900 660 2620 630 L 2620 1600 L -700 1600 Z" fill="#2A2430" ${stk(6)}/>`;
    const cr = o.crack || 0;
    if (cr > 0.01) {
      const P = [[260, 730], [480, 690], [680, 735], [860, 670], [1030, 720], [1210, 660], [1390, 710], [1640, 675]];
      const w = 26 * cr, n = Math.max(2, Math.ceil(cr * P.length)), p = P.slice(0, n);
      const top = p.map(([x, y]) => [x, y - w]), bot = p.map(([x, y]) => [x, y + w]).reverse();
      s += `<path d="${M_(top.concat(bot))} Z" fill="#0A0608" ${stk(5)}/>`;
      s += `<g style="mix-blend-mode:screen">${p.map(([x, y]) => brilho(x, y, 60 * cr, 0.25 * cr, 'pnLuzQ')).join('')}</g>`;
    }
    return s;
  }
  // as pedras que pulam no tremor
  function pedrinhas(t, t0, n, seed, x0, x1, y) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = lerp(x0, x1, r()), d = r() * 0.5, h = 40 + r() * 90, u = (t - t0 - d) * 2.2;
      const yy = u > 0 ? y - Math.abs(Math.sin(u * PI)) * h * Math.exp(-u * 0.8) : y;
      s += `<ellipse cx="${f1(x)}" cy="${f1(yy - 10)}" rx="${f1(12 + r() * 16)}" ry="${f1(8 + r() * 10)}" fill="#5A5060" ${stk(4)}/>`;
    }
    return s;
  }
  // coluna de fumaça (com as orações) de (x0, y0) até (x1, y1); k (0 a 1): até onde já subiu; ouro (0 a 1): o brilho dourado
  function coluna(t, x0, y0, x1, y1, k, ouro = 0) {
    if (k <= 0.01) return '';
    const P = [];
    for (let i = 0; i <= 8; i++) { const u = i / 8; P.push([lerp(x0, x1, u) + Math.sin(t * 1.1 + u * 7) * 26 * (0.4 + u), lerp(y0, y1, u)]); }
    const d = suave(P), cor = mix('#EDE6F2', '#FFE7A0', ouro);
    let g = `<path d="${d}" pathLength="1" stroke-dasharray="${r3(k)} 2" fill="none" stroke="${cor}" stroke-width="96" stroke-linecap="round" opacity="${r3(0.38 + 0.2 * ouro)}" filter="url(#qcBlur)"/>`;
    g += `<path d="${d}" pathLength="1" stroke-dasharray="${r3(k)} 2" fill="none" stroke="${cor}" stroke-width="30" stroke-linecap="round" opacity="${r3(0.6 + 0.3 * ouro)}" filter="url(#njBlur)"/>`;
    g += `<path d="${d}" pathLength="1" stroke-dasharray="${r3(k)} 2" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.35 + 0.4 * ouro)}"/>`;
    // pontos de luz subindo dentro da fumaça (as orações)
    for (let i = 0; i < 10; i++) {
      const u = ((t * 0.12 + i / 10) % 1) * k, x = lerp(x0, x1, u) + Math.sin(t * 1.1 + u * 7) * 26 * (0.4 + u), y = lerp(y0, y1, u);
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + 3 * ouro)}" fill="#FFE9A8" opacity="${r3((0.25 + 0.6 * ouro) * Math.sin(PI * (u / Math.max(k, 0.01))))}"/>`;
    }
    return g;
  }
  // o céu do trono (a sala do trono, de longe): a luz no meio e os anciãos em volta, com as harpas apoiadas no chão.
  // tt: o tempo (no silêncio, parado); canta (0 a 1): harpas erguidas e bocas abertas
  function salaTrono(tt, o = {}) {
    let s = ceuApoc(tt, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 0.8, seed: 41 });
    s += tronoLuz(960, 330, 0.78, tt, { mar: 0.9, arco: 0.8 });
    const r = rng(17);
    for (const lado of [-1, 1]) for (let f = 0; f < 2; f++) for (let j = 0; j < 6; j++) {
      const i = (lado > 0 ? 12 : 0) + f * 6 + j, sc = f ? 0.4 : 0.33, y = f ? 790 : 705;
      const x = 960 + lado * (440 + j * (f ? 92 : 80) + (f ? 20 : 0)) + (r() - 0.5) * 10;
      s += figP(x, y, sc, ANCIAO(i), tt, { olhar: -lado * 0.6, flip: lado > 0 }) + coroinha(x, y - 286 * sc, sc * 0.95);
      s += harpa(x + lado * 74 * sc, y, 0.48 * sc, lado * -8);
    }
    return s;
  }
  // a cena do altar: o céu, a luz do trono atrás, o altar de ouro e (o.anjo) o anjo com o incensário.
  // o: luz (do trono), brasa, anjo (0 a 1), mao ([x, y] da mão no boneco), ang (inclinação do incensário), fumo, fogo,
  // tt (tempo das peças), extra (svg por cima do altar e embaixo do anjo)
  const AX = 820, AY = 840, AS = 0.8, IS = 0.62;
  function cenaAltar(t, o = {}) {
    const tt = o.tt ?? t;
    let s = ceuApoc(tt, { cor: '#4A3A7A', nevoa: 0.45, estrelas: 0.8, seed: 51, luz: [1150, 250, 900, 0.3 * (o.luz ?? 1)] });
    s += tronoLuz(1150, 250, 0.55, tt, { mar: 0.6, arco: 0.7, luz: o.luz ?? 1 });
    s += altarOuro(1150, 860, 0.62, tt, { brasa: o.brasa || 0 });
    s += o.extra || '';
    if ((o.anjo ?? 0) > 0.01) {
      const mao = o.mao || [190, -240], ang = o.ang || 0;
      const prop = (x, y) => `<g transform="rotate(${f1(ang)} ${f1(x)} ${f1(y)})">${incensario(x, y, IS, tt, { balanco: o.balanco ?? 0.4, fumo: o.fumo || 0, fogo: o.fogo || 0 })}</g>`;
      const A = fig({ x: AX, y: AY + Math.sin(tt * 1.5) * 5, s: AS, c: ANJO, t: tt, bob: resp(tt, 1) * 2,
        face: { look: o.olhar || [0.75, 0.1], blink: piscar(tt, 7), curve: 0.2 },
        armR: { to: mao, hand: 'fist', front: true, prop }, armL: { to: [-104, -130] } });
      s += OP(o.anjo, `<g style="mix-blend-mode:screen">${brilho(AX, AY - 230, 330, 0.7, 'jzGlowW')}</g>` + A.tudo);
    }
    return s;
  }
  // onde fica a tigela do incensário no quadro (para a fumaça e o fogo)
  const tigela = (mao, ang = 0) => { const a = ang * PI / 180, d = 250 * IS; return [AX + (mao[0] - Math.sin(a) * d) * AS, AY + (mao[1] + Math.cos(a) * d) * AS]; };

  // ---------------------------------------------------------------- 0. o sétimo selo racha em close
  function scSelo(t) {
    const t0 = C[0], k = prog(t, T.rompe - 0.05, T.selo + 0.5), ab = E.in(clamp((k - 0.5) / 0.5));
    let s = ceuApoc(t, { cor: '#4A2A6A', nevoa: 0.5, seed: 61, luz: [960, 260, 700, 0.35] });
    s += tronoLuz(960, 260, 0.5, t, { mar: 0, arco: 0.5, luz: 0.45 });
    s += cordeiro(470, 860, 0.8, t, { luz: 0.5, marca: 1, olha: -0.5 });
    s += `<g style="mix-blend-mode:screen">${brilho(1150, 520, 520, 0.35, 'jzGlowW')}</g>`;
    s += livroSelado(1150, 520, 1.15, t, { rompidos: 6, quebra: [6, k] });
    s += clarao(0.75 * Math.sin(PI * prog(t, T.selo - 0.05, T.selo + 0.5)), '#FFF6D8');
    const sx = 1150 + 270 * 1.15, ap = EZ.snap(prog(t, T.rompe - 0.45, T.rompe + 0.15));
    const z = lerp(1.0, 2.9, ap) + 0.5 * E.out(prog(t, T.selo, C[1])) + 0.04 * prog(t, t0, T.rompe);
    const [tx, ty] = tremor(t, T.selo, 14, 0.4);
    return QC(olhar(s, lerp(880, sx, ap), lerp(600, 520, ap) - 40 * ab, z, tx, ty), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1. montagem: trovão
  function scTrovao(t) {
    const t0 = C[1], fl = pulso(t, T.trovao - 0.05, 0.5);
    let s = terraNoite(t, { cor: '#2A2A5A', estrelas: 0.2 });
    s += cloud(-300 + t * 30, 80, 3.2, '#2E2C40', '#1C1A28') + cloud(900 - t * 20, 30, 3.8, '#34324A', '#1C1A28');
    s += raio(1180, -200, 1060, 650, 7, fl * 1.2, 1.2);
    s += clarao(0.55 * fl, '#DDE6FF');
    const [tx, ty] = tremor(t, T.trovao, 18, 0.5);
    const z = 1.05 + 0.12 * E.in(prog(t, t0, C[2])) + empurra(t, T.trovao, 0.06);
    return QC(olhar(s, 1000, 420, z, tx, ty), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 2. montagem: os quatro cavalos passando
  function scCavalos(t) {
    const t0 = C[2], u = t - t0;
    let s = ceuApoc(t, { cor: '#7A3A3A', nevoa: 0.6, estrelas: 0.3, seed: 12, luz: [960, 760, 900, 0.35] });
    s += `<path d="M -700 760 C 200 740 1100 770 2620 750 L 2620 1600 L -700 1600 Z" fill="#241C24" ${stk(6)}/>`;
    const cav = [['branco', 'arco', true], ['vermelho', 'espada', false], ['preto', 'balanca', false], ['amarelo', null, false]];
    cav.forEach(([cor, item, coroa], i) => {
      const x = -420 + u * 1500 - i * 560;
      if (x < -500 || x > 2500) return;
      s += cavaleiro({ x, y: 760, s: 0.62, t, cor, galope: t * 13 + i, item, coroa, sil: 0.2, rim: 'pnRimQ' });
    });
    s += vento(t, { n: 7, op: 0.25, y0: 300, y1: 740, ang: 0, sp: -2400, cor: '#FFD8B0', seed: 5 });
    const z = 1.0 + 0.1 * E.in(prog(t, t0, C[3])) + empurra(t, t0, 0.05);
    return QC(olhar(s, 760 + u * 260, 520, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 3. montagem: o terremoto
  function scTerremotoA(t) {
    const t0 = C[3], cr = E.out(prog(t, t0 + 0.05, t0 + 0.7));
    let s = terraNoite(t, { cor: '#7A2A2A', crack: cr, estrelas: 0.2, seed: 8 });
    s += pedrinhas(t, t0, 9, 3, 200, 1700, 700);
    const [tx, ty] = tremor(t, t0, 34, 1.1);
    const z = 1.08 + 0.1 * E.in(prog(t, t0, C[4]));
    return QC(olhar(s, 960, 640, z, tx, ty), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 4. montagem: as estrelas caindo, e tudo para
  function scEstrelas(t) {
    const t0 = C[4], a = T.vem - 0.1, b = T.isto + 0.25, v0 = 1;
    // distância percorrida: velocidade constante até a, cai até zero em b (as estrelas param antes do silêncio)
    const p = prog(t, a, b), dist = t < a ? v0 * (t - t0) : v0 * (a - t0) + v0 * (b - a) * (p - p * p / 2);
    let s = ceuApoc(t0, { cor: '#3A2A5A', nevoa: 0.4, estrelas: 0.5, seed: 4 });
    const r = rng(29);
    for (let i = 0; i < 44; i++) {
      const x = -300 + r() * 2500, y0 = -900 + r() * 1300, sp = 700 + r() * 600, y = y0 + dist * sp, vel = (1 - p) * sp;
      const tail = 30 + vel * 0.28;
      s += `<line x1="${f1(x - tail * 0.25)}" y1="${f1(y - tail)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFF2C8" stroke-width="${f1(3 + r() * 3)}" stroke-linecap="round" opacity="0.7"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(6 + r() * 6)}" fill="#FFFBEA"/>` + brilho(x, y, 30, 0.5, 'jzGlowW');
    }
    s += `<path d="M -700 900 C 100 840 900 880 1400 850 C 1800 830 2200 860 2620 850 L 2620 1600 L -700 1600 Z" fill="#14101A"/>`;
    const z = 1.0 + 0.16 * E.out(prog(t, t0, a)) + empurra(t, t0, 0.05) - 0.02 * prog(t, a, b);
    return QC(olhar(s, 960, 480, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5. silêncio no céu: tudo parado
  // O céu do trono inteiro, parado (as peças desenhadas num instante fixo); só uma partícula de luz desce devagar.
  function particula(t, t0) { const u = t - t0; return `<circle cx="${f1(760 + u * 14)}" cy="${f1(250 + u * 9)}" r="5" fill="#FFF4D8" opacity="0.75"/>` + brilho(760 + u * 14, 250 + u * 9, 26, 0.5, 'jzGlowW'); }
  function scSilencio(t) {
    const t0 = C[5];
    let s = salaTrono(t0) + particula(t, t0);
    const z = 1.0 + 0.04 * E.inOut(prog(t, t0, C[6]));
    return QC(olhar(s, 960, 470, z), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 6. "Nenhum Venha! Nenhum cântico. Nada."
  // Três anciãos de perto, parados, de olhos baixos, a harpa apoiada no chão. A câmera desliza devagar e para no "Nada".
  function scAnciaos(t) {
    const t0 = C[5];
    let s = ceuApoc(t0, { cor: '#3A3A7A', nevoa: 0.45, estrelas: 0.6, seed: 43, luz: [1500, 200, 900, 0.5] });
    [[560, 0.86, 1, 0.3], [960, 0.92, 4, 0], [1370, 0.86, 7, -0.3]].forEach(([x, sc, i, lk]) => {
      const F = fig({ x, y: 900, s: sc, c: ANCIAO(i), t: t0, face: { look: [lk, 0.6], lid: 0.55, curve: 0 }, armR: { to: [110, -112] }, armL: { to: [-104, -128] } });
      s += harpa(x + 128 * sc, 900, 0.5 * sc, -6) + F.tudo;
    });
    s += particula(t, C[5]);
    const k = E.out(prog(t, C[6], T.nada + 0.2));
    return QC(olhar(s, lerp(880, 1000, k), lerp(520, 540, k), lerp(1.12, 1.18, k)), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 7. cartão: "silêncio no céu" só em Apocalipse 8:1
  // Uma página aberta (cena inteira): "APOCALIPSE 8:1" no alto, linhas de texto apagadas e a expressão no meio, que o
  // sublinhado dourado risca em "silêncio no céu"; em "aqui" a luz bate nela.
  function scCartao(t) {
    const t0 = C[7], T_ = t - t0, ap = E.out(prog(t, t0, t0 + 0.5));
    let s = _fundoCartao(t0, 0, 88);
    let g = `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="url(#qcPerg)" ${stk(8)}/><path d="M 0 -290 L 0 290" stroke="#A88A5A" stroke-width="4" opacity="0.6"/>`;
    g += `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="none" stroke="#7A5A32" stroke-width="3" opacity="0.4" transform="translate(10 10)"/>`;
    for (let i = 0; i < 9; i++) for (const lado of [-1, 1]) {
      const y = -170 + i * 46; if (y > -30 && y < 60) continue;
      g += `<path d="M ${lado < 0 ? -500 : 40} ${y} l ${420 - (i * 37 % 90)} 0" stroke="#6A4A2A" stroke-width="7" stroke-dasharray="${18 + (i % 3) * 8} 10" stroke-linecap="round" opacity="0.3"/>`;
    }
    g += `<text x="0" y="-215" text-anchor="middle" font-family="Anton" font-size="54" letter-spacing="4" fill="#7A4E12">APOCALIPSE 8:1</text>`;
    const hl = pulso(t, T.aqui - 0.1, 0.9);
    g += `<g style="mix-blend-mode:multiply"><rect x="-460" y="-48" width="920" height="120" rx="20" fill="#FFE07A" opacity="${r3(0.25 + 0.35 * hl)}"/></g>`;
    g += `<text x="0" y="45" text-anchor="middle" font-family="Gasoek One" font-size="104" fill="#2A1A10">“silêncio no céu”</text>`;
    const sub = E.inOut(prog(t, T.silencio4 - 0.05, T.ceu4 + 0.4));
    if (sub > 0.01) g += `<path d="M -430 82 L ${f1(-430 + 860 * sub)} 82" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M -430 82 L ${f1(-430 + 860 * sub)} 82" stroke="#E4B750" stroke-width="13" stroke-linecap="round"/>`;
    s += `<g style="mix-blend-mode:screen">${brilho(960, 520, 520, 0.4 * hl, 'jzGlowW')}</g>`;
    s += OP(ap, G(960, 470 + 30 * (1 - ap), 1, g));
    const z = 1.0 + 0.06 * E.inOut(prog(T_, 0, C[8] - t0)) + empurra(t, T.aqui, 0.05);
    return QC(cam(s, 960, 470, z), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 8. "O texto não diz por que o céu calou." (recua)
  function scRecua(t) {
    const t0 = C[8];
    let s = salaTrono(C[5]) + particula(t, C[5] - 2);
    const z = lerp(1.32, 1.0, E.inOut(prog(t, t0, C[9] + 0.2)));
    return QC(olhar(s, 960, lerp(420, 480, prog(t, t0, C[9])), z), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 9. "Mas diz o que acontece logo depois." (o altar acende)
  function scAcende(t) {
    const t0 = C[9], tt = Math.max(t, T.diz6), br = E.out(prog(t, T.acontece - 0.1, T.acontece + 0.6));
    let s = cenaAltar(t, { tt, brasa: br, luz: 0.7 + 0.3 * br });
    s += ciscos(tt, 700, 300, 900, 500, 10, 7, '#FFE6B0');
    const z = 1.0 + 0.12 * E.inOut(prog(t, T.diz6, C[10] + 0.4));
    return QC(olhar(s, lerp(1060, 1120, prog(t, T.diz6, C[10])), lerp(470, 560, prog(t, T.diz6, C[10])), z), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 10. o anjo com o incensário junto ao altar
  // Aparece na luz em "anjo"; a câmera começa perto dele e do incensário e abre em "altar" e "diante do trono".
  function scAnjo(t) {
    const t0 = C[10], ap = E.out(prog(t, T.anjo7 - 0.2, T.anjo7 + 0.45));
    let s = cenaAltar(t, { brasa: 1, anjo: ap });
    s += clarao(0.35 * pulso(t, T.anjo7 - 0.15, 0.5), '#FFF6E0');
    const [cx, cy, z] = t < T.altar7 - 0.2 ? cmv(t, t0, T.incensario7 + 0.3, [860, 560, 1.55], [930, 620, 1.75])
      : cmv(t, T.altar7 - 0.2, T.diante7 + 0.6, [930, 620, 1.75], [1010, 470, 1.04]);
    return QC(olhar(s, cx, cy, z + 0.02 * prog(t, T.diante7, C[11])), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 11. o incenso no incensário
  // De perto: grãos de incenso caem da luz dentro da tigela em "incenso"; a fumaça cresce; em "orações" pontos de luz
  // sobem de baixo e entram na fumaça, e a câmera sobe com ela.
  function scIncenso(t) {
    const t0 = C[11], mao = [190, -240], [bx, by] = tigela(mao), gr = prog(t, T.incenso8 - 0.35, T.incenso8 + 0.8);
    const fumo = 0.25 + 0.75 * E.out(prog(t, T.incenso8, T.oracoes8 + 0.4)), or = E.out(prog(t, T.oracoes8 - 0.2, T.santos8 + 0.6));
    let ex = '';
    if (gr > 0 && gr < 1) { const r = rng(9); for (let i = 0; i < 12; i++) { const d = r() * 0.5, u = clamp((gr - d) / 0.5); if (u <= 0 || u >= 1) continue; ex += `<ellipse cx="${f1(bx - 30 + r() * 60)}" cy="${f1(lerp(by - 420, by - 10, E.in(u)))}" rx="6" ry="4" fill="#E8D2A0" ${stk(2)}/>`; } }
    let pts = '';
    if (or > 0.01) { const r = rng(14); for (let i = 0; i < 14; i++) { const ph = (t * 0.35 + r()) % 1, x = bx + (r() - 0.5) * 700 * (1 - ph), y = by + 260 - ph * 420; pts += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(4 + r() * 3)}" fill="#FFE9A8" opacity="${r3(or * Math.sin(PI * ph) * 0.9)}"/>`; } }
    let s = cenaAltar(t, { brasa: 1, anjo: 1, mao, fumo });
    s += ex + `<g style="mix-blend-mode:screen">${pts}${brilho(bx, by - 40, 200, 0.3 * or, 'jzGlowW')}</g>`;
    const cyA = by - 110, [cx, cy, z] = cmv(t, T.oracoes8 - 0.3, C[12], [bx + 40, cyA, 1.9], [bx + 60, cyA - 170, 1.75]);
    return QC(olhar(s, cx, cy, z + 0.05 * prog(t, t0, T.oracoes8) + empurra(t, T.incenso8, 0.06)), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 12. a fumaça sobe diante de Deus (a câmera sobe com ela)
  const colunaK = (t) => E.inOut(prog(t, T.sobe - 0.2, T.deus9 + 0.6));
  function scSobe(t) {
    const t0 = C[12], mao = [190, -240], [bx, by] = tigela(mao), k = colunaK(t), or = E.out(prog(t, T.oracoes9 - 0.3, T.oracoes9 + 0.6));
    let s = cenaAltar(t, { brasa: 1, anjo: 1, mao, fumo: 1 });
    s += `<g style="mix-blend-mode:screen">${coluna(t, bx, by - 60, 1150, 260, k, 0.35 * or)}</g>`;
    const [cx, cy, z] = t < T.deus9 + 0.4 ? cmv(t, t0, T.deus9 + 0.4, [bx + 40, by - 160, 1.6], [1110, 370, 1.35]) : cmv(t, T.deus9 + 0.4, C[13], [1110, 370, 1.35], [1040, 450, 1.0]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 13 e 14. memórias: as taças de ouro e o "até quando"
  function memTacas(t) {
    let s = ceuApoc(t, { cor: '#4A3A6A', nevoa: 0.4, seed: 52, luz: [960, 140, 700, 0.5] });
    [[520, 0.8, 2], [960, 0.88, 5], [1400, 0.8, 8]].forEach(([x, sc, i]) => {
      const prop = (hx, hy) => tacaOuro(hx, hy + 6, 0.95, t, 1);
      const F = fig({ x, y: 880, s: sc, c: ANCIAO(i), t, bob: resp(t, i) * 2, face: { look: [0, -0.3], blink: piscar(t, i), curve: 0.2 },
        armR: { to: [40, -236], hand: 'fist', front: true, prop }, armL: { to: [-104, -128] } });
      s += harpa(x - 150 * sc, 880, 0.55 * sc, 6) + F.tudo;
    });
    const z = 1.0 + 0.08 * E.inOut(prog(t, C[13], C[14]));
    return QC(olhar(s, 960, 500, z)).svg;
  }
  function memAte(t) {
    const cl = E.out(prog(t, T.ate - 0.15, T.ate + 0.4));
    let s = ceuApoc(t, { cor: '#4A3A6A', nevoa: 0.4, seed: 53, luz: [960, 200, 700, 0.4] });
    s += altarOuro(960, 520, 1.0, t, { brasa: 0.6 });
    const almas = multidao(t, { x0: 420, x1: 1500, y0: 660, y1: 760, fileiras: 2, n: 6, s0: 0.52, s1: 0.62, seed: 61, c: (i) => ({ ...POVO(i), robe: '#E8E2D6', sash: null }),
      bracos: (i) => cl * (0.7 + 0.3 * Math.sin(t * 4 + i)), olhar: 0, boca: (i, tt) => cl * (0.5 + 0.5 * Math.sin(tt * 9 + i)) });
    s += almas;
    const [cx, cy, z] = cmv(t, C[14], T.debaixo + 0.4, [960, 400, 1.02], [960, 540, 1.12]);
    return QC(olhar(s, cx, cy, z)).svg;
  }
  const scTacas = (t) => memoria(memTacas(t), t, C[13]);
  const scAte = (t) => memoria(memAte(t), t, C[14]);
  // ---------------------------------------------------------------- 15. as orações diante do trono (a fumaça brilha)
  function scTrono(t) {
    const t0 = C[15], [bx, by] = tigela([190, -240]), ouro = E.inOut(prog(t, T.estavam - 0.3, T.trono11 + 0.4));
    let s = cenaAltar(t, { brasa: 1, anjo: 1, fumo: 1, luz: 1 + 0.2 * ouro });
    s += `<g style="mix-blend-mode:screen">${coluna(t, bx, by - 60, 1150, 260, 1, ouro)}${brilho(1150, 260, 600, 0.5 * ouro, 'jzGlowW')}</g>`;
    const [cx, cy, z] = cmv(t, t0, C[16] + 0.3, [1110, 400, 1.35], [1150, 400, 1.6]);
    return QC(olhar(s, cx, cy, z), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 16. o anjo enche o incensário com fogo do altar e lança
  function scLanca(t) {
    const t0 = C[16];
    const mao = kf2(t, [[t0, [190, -240]], [T.enche, [210, -250]], [T.lanca - 0.15, [170, -280]], [T.lanca + 0.2, [230, -150], EZ.snap]]);
    const ang = kf(t, [[t0, 0], [T.lanca - 0.15, 12], [T.lanca + 0.2, -75, EZ.snap], [C[17], -60]]);
    const fogo = E.out(prog(t, T.fogo - 0.2, T.fogo + 0.4)), [bx, by] = tigela(mao, ang);
    // brasas que saltam do altar para a tigela
    let ex = '';
    const ea = T.enche, eb = T.fogo + 0.3, r = rng(4);
    for (let i = 0; i < 9; i++) {
      const d = r() * 0.6, u = prog(t, ea + d, ea + d + 0.7); if (u <= 0 || u >= 1) continue;
      const x = lerp(1150 + (r() - 0.5) * 120, bx, u), y = lerp(620, by - 20, u) - Math.sin(PI * u) * 140;
      ex += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(7 + r() * 5)}" fill="#FFB040" stroke="#7A2A10" stroke-width="2"/>` + brilho(x, y, 30, 0.6, 'pnLuzQ');
    }
    // o fogo lançado: faíscas que saem da tigela para baixo e para a frente
    let fx = '';
    const lu = prog(t, T.lanca + 0.05, T.lanca + 0.6);
    if (lu > 0 && t < C[17]) { const r2 = rng(6); for (let i = 0; i < 16; i++) { const vx = 300 + r2() * 600, vy = 200 + r2() * 500, u = lu * (0.6 + r2() * 0.4); const x = bx + vx * u, y = by + vy * u + 900 * u * u; fx += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(9 + r2() * 8)}" fill="#FFD27A"/>` + brilho(x, y, 46, 0.7, 'pnLuzQ'); } }
    let s = cenaAltar(t, { brasa: 1, anjo: 1, mao, ang, fogo: fogo * (1 - 0.8 * lu), fumo: 0.6 * (1 - fogo), balanco: 0, extra: ex });
    s += `<g style="mix-blend-mode:screen">${fx}</g>`;
    const [cx, cy, z] = t < T.lanca ? cmv(t, t0, T.fogo, [1010, 520, 1.3], [1060, 640, 1.65]) : cmv(t, T.lanca, C[17], [1060, 640, 1.65], [1150, 820, 1.4], EZ.snap);
    const [tx, ty] = tremor(t, T.lanca + 0.1, 8, 0.3);
    return QC(olhar(s, cx, cy, z, tx, ty), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 17. o fogo cai sobre a terra
  function scFogoCai(t) {
    const t0 = C[17], u = E.in(prog(t, t0, T.trovoes - 0.25)), x = lerp(1500, 1020, u), y = lerp(-300, 740, u), hit = pulso(t, T.trovoes - 0.3, 0.6);
    let s = terraNoite(t, { cor: '#5A2A2A', estrelas: 0.3, seed: 19 });
    if (u < 1) s += `<g style="mix-blend-mode:screen"><line x1="${f1(x + 200)}" y1="${f1(y - 420)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFB040" stroke-width="46" stroke-linecap="round" opacity="0.35" filter="url(#njBlur)"/><line x1="${f1(x + 90)}" y1="${f1(y - 190)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFF2C8" stroke-width="16" stroke-linecap="round"/>${brilho(x, y, 140, 0.9, 'pnFogo')}</g>`;
    s += `<g style="mix-blend-mode:screen">${brilho(1020, 740, 500 * hit + 10, 0.8 * hit, 'pnFogo')}</g>`;
    const [tx, ty] = tremor(t, T.trovoes - 0.3, 16, 0.4);
    const z = 1.0 + 0.1 * E.in(prog(t, t0, T.trovoes)) + empurra(t, t0, 0.05);
    return QC(olhar(s, lerp(1160, 1040, u), lerp(420, 560, u), z, tx, ty), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 18. trovões e vozes: o céu ronca e acende em ondas
  function scTrovoes(t) {
    const t0 = C[18], f1_ = pulso(t, T.trovoes - 0.05, 0.45), onda = prog(t, T.vozes - 0.05, T.vozes + 0.8);
    let s = terraNoite(t, { cor: '#2A2A4A', estrelas: 0.1, seed: 23 });
    const nv = [[-200, 120, 3.2], [400, 40, 3.8], [1100, 100, 3.5], [1700, 30, 3.2]];
    nv.forEach(([x, y, sc], i) => {
      const lz = Math.max(f1_ * (i === 2 ? 1 : 0.5), Math.sin(PI * clamp(onda * 4 - i * 0.6)) * 0.9);
      s += cloud(x + Math.sin(t * 0.4 + i) * 20, y, sc, mix('#2E2C40', '#C8C4E8', lz), '#1C1A28');
    });
    s += clarao(0.3 * f1_, '#DDE6FF');
    const [tx, ty] = tremor(t, T.trovoes, 16, 0.5), [ux, uy] = tremor(t, T.vozes, 10, 0.7);
    const z = 1.0 + 0.08 * E.out(prog(t, t0, C[19])) + empurra(t, T.vozes, 0.04);
    return QC(olhar(s, 960, lerp(500, 420, prog(t, t0, C[19])), z, tx + ux, ty + uy), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 19. relâmpagos
  function scRelampagos(t) {
    const t0 = C[19];
    let s = terraNoite(t, { cor: '#2A2A5A', estrelas: 0.1, seed: 27 });
    s += cloud(-300, 40, 3.6, '#2A2838', '#16141E') + cloud(1000, 20, 4.0, '#2E2C40', '#16141E');
    let fl = 0;
    [[0, 520, 380, 3], [0.32, 1400, 1180, 11], [0.6, 900, 980, 5]].forEach(([d, x0, x1, sd]) => {
      const p = pulso(t, t0 + d, 0.35); fl = Math.max(fl, p);
      s += raio(x0, -150, x1, 660, sd, p * 1.2, 1.1);
    });
    s += clarao(0.35 * fl, '#DDE6FF');
    const [tx, ty] = tremor(t, t0, 12, 0.9);
    const z = 1.06 - 0.06 * E.out(prog(t, t0, C[20])) + empurra(t, t0, 0.05);
    return QC(olhar(s, 960, 460, z, tx, ty), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 20. e um terremoto
  function scTerremotoB(t) {
    const t0 = C[20], cr = E.out(prog(t, t0, t0 + 0.8));
    let s = terraNoite(t, { cor: '#4A2A3A', crack: cr, estrelas: 0.2, seed: 31 });
    s += pedrinhas(t, t0, 12, 8, 150, 1750, 705);
    const [tx, ty] = tremor(t, t0, 40, 1.4);
    const z = lerp(1.2, 1.0, E.out(prog(t, t0, C[21])));
    return QC(olhar(s, 960, 640, z, tx, ty), { vig: 1.3 });
  }

  const ap = (j, ref) => [[seg(L(j)), ref]];
  const cenas = [
    { a: C[0], b: C[1], f: scSelo, ref: ap(0, 'Apocalipse 8:1'), cut: true },
    { a: C[1], b: C[2], f: scTrovao, ref: null, cut: true },
    { a: C[2], b: C[3], f: scCavalos, ref: null, cut: true },
    { a: C[3], b: C[4], f: scTerremotoA, ref: null, cut: true },
    { a: C[4], b: C[5], f: scEstrelas, ref: null, cut: true },
    { a: C[5], b: C[6], f: scSilencio, ref: ap(2, 'Apocalipse 8:1'), cut: true },
    { a: C[6], b: C[7], f: scAnciaos, ref: null, cut: true },
    { a: C[7], b: C[8], f: scCartao, ref: null, cut: true },
    { a: C[8], b: C[9], f: scRecua, ref: null, cut: true },
    { a: C[9], b: C[10], f: scAcende, ref: null, cut: true },
    { a: C[10], b: C[11], f: scAnjo, ref: ap(7, 'Apocalipse 8:3'), cut: true },
    { a: C[11], b: C[12], f: scIncenso, ref: null, cut: true },
    { a: C[12], b: C[13], f: scSobe, ref: ap(9, 'Apocalipse 8:4'), cut: true },
    { a: C[13], b: C[14], f: scTacas, ref: ap(10, 'Apocalipse 5:8'), cut: true },
    { a: C[14], b: C[15], f: scAte, ref: [[C[14] + 0.2, 'Apocalipse 6:10']], cut: true },
    { a: C[15], b: C[16], f: scTrono, ref: ap(11, 'Apocalipse 8:4'), cut: true },
    { a: C[16], b: C[17], f: scLanca, ref: ap(12, 'Apocalipse 8:5'), cut: true },
    { a: C[17], b: C[18], f: scFogoCai, ref: null, cut: true },
    { a: C[18], b: C[19], f: scTrovoes, ref: null, cut: true },
    { a: C[19], b: C[20], f: scRelampagos, ref: null, cut: true },
    { a: C[20], b: C[21], f: scTerremotoB, ref: null, cut: true },
  ];
  const som = [
    // 0. o sétimo selo: a luz cresce, a cera racha, as metades abrem
    [T.rompe - 0.7, 'riser', 0.3], [T.rompe + 0.1, 'carimbo', 0.4], [T.selo + 0.2, 'vidro', 0.35], [T.selo + 0.25, 'tambor', 0.5],
    // 1 a 4. montagem: trovão, galope, terremoto, estrelas (o vento para antes do silêncio)
    [T.trovao, 'trovao', 0.5], [C[2] - 0.05, 'corrida', 0.45], [C[2] + 0.25, 'relincho', 0.3], [C[3], 'pedras', 0.45], [C[3] + 0.05, 'baque', 0.4],
    [C[4] - 0.05, 'whoosh2', 0.3], [C[4], 'vento_a', 0.28, T.isto - C[4]],
    // 5 a 8. silêncio: só um sino muito baixo no começo, e nada até o altar acender
    [C[5] + 0.3, 'sino_grave', 0.16],
    // 9. o altar acende
    [T.acontece, 'brasas', 0.25],
    // 10. o anjo e o incensário
    [T.anjo7 - 0.2, 'ceu_abre', 0.3], [T.incensario7, 'tinido_a', 0.22],
    // 11. o incenso cai na tigela
    [T.incenso8, 'tinido_a', 0.2], [T.oracoes8, 'brisa', 0.2],
    // 12. a fumaça sobe
    [T.sobe - 0.2, 'riser', 0.22], [T.deus9, 'ceu_abre', 0.25],
    // 13 e 14. memórias
    [C[13] - 0.05, 'whoosh2', 0.3], [C[13], 'projetor', 0.22, C[15] - C[13]], [T.ate, 'clamor', 0.28],
    // 15. as orações diante do trono
    [C[15] - 0.08, 'whoosh2', 0.28], [T.estavam, 'sino_grave', 0.35],
    // 16. o fogo do altar e o lançamento
    [T.enche, 'brasas', 0.35], [T.fogo, 'fogo', 0.4], [T.lanca, 'fogo_cai', 0.5],
    // 17 a 20. sobre a terra: o impacto, trovões, vozes, relâmpagos e o terremoto
    [T.trovoes - 0.3, 'baque', 0.45], [T.trovoes, 'trovao', 0.55], [T.vozes, 'trovao', 0.3], [T.relampagos, 'trovao', 0.5],
    [T.terremoto, 'pedras', 0.5], [T.terremoto + 0.05, 'baque', 0.5],
  ];
  return { cenas, som };
})();
