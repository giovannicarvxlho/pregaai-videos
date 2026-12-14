// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 14), de LIMITES[0] = 0 a LIMITES[1].
// Padrão do Pilatos e do Pedro: a pergunta falada escrita na tela do quadro 0 até o fim da 1ª frase (ganchoTxt), a
// imagem fazendo o que a voz diz, e a música subindo até o fim da pergunta.
// 0: João chorando, em close, na luz dourada do céu (a coisa estranha no 1º segundo); em "quatro cavaleiros", corte para
//    os quatro em silhueta no monte, revelados pelos relâmpagos. 1: João de costas, o trono se abre em luz; em "chorava",
//    de volta ao rosto, chorando mais. 2: o livro aparece na luz do trono e a câmera corre pelos sete selos. 3: os quatro
//    primeiros selos racham um atrás do outro; em "saem", os quatro cavaleiros saem da luz a galope. 4: "Venha!" com
//    trovão. 5: um plano por cavalo, na palavra da cor. 6: o amarelo, a Morte e o Hades. 7: a sombra de um guerreiro
//    some; entra o Cordeiro. 8: o último selo rompe e tudo para (silêncio). 9: os quatro viram gravura antiga (memória).
//    10-12: Zacarias: as quatro carruagens entre os montes de bronze (Zc 6:1-5), a pergunta ao anjo, a luz de onde saem.
//    13: os quatro parados, esperando a ordem. 14: a fumaça dourada sobe no escuro até a luz (a promessa, sem entregar).
// Fica fora do IIFE só o que o tempos_som.cjs lê.
const T_CORDEIRO = () => pw(7, 'cordeiro');                         // o impacto da abertura (o Cordeiro, não um anjo)
const T_SILENCIO = () => pw(8, 'silêncio');                         // a música cai no silêncio do céu
const T_FIM1 = () => fim(14) + 0.14;

const BLOCO_1 = (() => {
  const T = {
    chorou: pw(0, 'chorou'), ceu0: pw(0, 'céu'), quatro0: pw(0, 'quatro'), cav0: pw(0, 'cavaleiros'),
    trono1: pw(1, 'trono'), deus1: pw(1, 'deus'), chorava: pw(1, 'chorava'), muito: pw(1, 'muito'),
    mao: pw(2, 'mão'), trono2: pw(2, 'trono'), livro2: pw(2, 'livro'), fechado: pw(2, 'fechado'), sete: pw(2, 'sete'), selos2: pw(2, 'selos'),
    selos3: pw(3, 'selos'), abrem: pw(3, 'abrem'), saem: pw(3, 'saem'), quatro3: pw(3, 'quatro'), cav3: pw(3, 'cavaleiros'),
    nenhum: pw(4, 'nenhum'), venha: pw(4, 'venha'),
    branco: pw(5, 'branco'), arco: pw(5, 'arco'), vermelho: pw(5, 'vermelho'), espada: pw(5, 'espada'), preto: pw(5, 'preto'), balanca: pw(5, 'balança'),
    amarelo: pw(6, 'amarelo'), morte: pw(6, 'morte'), hades: pw(6, 'hades'),
    anjo: pw(7, 'anjo'), guerra: pw(7, 'guerra'), cord4: T_CORDEIRO(),
    rompe5: pw(8, 'rompe'), ultimo: pw(8, 'último'), ceu5: pw(8, 'céu'), silencio: T_SILENCIO(),
    detalhe: pw(9, 'detalhe'), novidade: pw(9, 'novidade'),
    zac: pw(10, 'zacarias'), carr: pw(10, 'carruagens'), verm7: pw(10, 'vermelhos'), pret7: pw(10, 'pretos'), bran7: pw(10, 'brancos'), malh7: pw(10, 'malhados'),
    perg: pw(11, 'perguntou'), repr: pw(11, 'representavam'),
    sair: pw(12, 'sair'), soberano: pw(12, 'soberano'),
    propria: pw(13, 'própria'), contra: pw(13, 'conta'),
    subiu: pw(14, 'subiu'), deus: pw(14, 'deus'), silencio11: pw(14, 'silêncio'),
  };
  // N: cortes das cenas novas (frases 0 a 3); C: cortes das cenas de "Venha!" em diante (a numeração antiga das cenas)
  const N = [0, T.quatro0 - 0.08, at(1), T.chorava - 0.3, at(2), at(3), T.saem - 0.08, at(4)];
  const C = [0, 0, at(4), at(5), T.vermelho - 0.1, T.preto - 0.1, at(6), at(7), at(8), at(9), at(10), at(11), at(12), at(13), at(14), LIMITES[1]];
  const GANCHO = 'POR QUE JOÃO|CHOROU NO CÉU?';
  const txt = (t) => ganchoTxt(t, GANCHO, T.chorou, fim(0));
  const ZAC = { skin: '#B98256', hair: '#D8D2C8', browCol: '#A8A096', hairType: 'cloth', cloth: '#CDBFA6', band: '#7E6A4A', beard: true, beardLen: 30, robe: '#7E6A52', cloak: '#5E5446', sash: '#B49A6A', shoe: '#4A3222' };
  const CORES = ['branco', 'vermelho', 'preto', 'amarelo'];

  // relâmpago: picos curtos nos instantes dados (0 a 1)
  const raio = (t, ts) => ts.reduce((m, x) => Math.max(m, clamp(1 - Math.abs(t - x) / 0.07) * (t >= x - 0.07 ? 1 : 0), 0.55 * clamp(1 - Math.abs(t - x - 0.16) / 0.06)), 0);
  const clarão = (op) => (op > 0.01 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#DCD6FF" opacity="${r3(op)}" style="mix-blend-mode:screen"/>` : '');
  // monte escuro onde os cavaleiros ficam (topo em y)
  const monte = (y, cor = '#120E1A') => `<path d="M -700 1500 L -700 ${y + 60} C -300 ${y + 20} 100 ${y - 10} 500 ${y} C 900 ${y + 10} 1300 ${y - 14} 1700 ${y + 4} C 2100 ${y + 20} 2400 ${y + 50} 2600 ${y + 70} L 2600 1500 Z" fill="${cor}"/>`;
  // os quatro parados no alto do monte; rev (0 a 1): quanto a cor aparece (o resto é silhueta)
  function osQuatro(t, y, s, rev, o = {}) {
    let g = '';
    CORES.forEach((c, i) => {
      const x = (o.x0 ?? 450) + i * (o.dx ?? 340), inq = o.inquieto ? Math.sin(t * 5 + i * 1.7) * o.inquieto : 0;
      g += cavaleiro({ x, y, s, t, cor: c, item: ['arco', 'espada', 'balanca', null][i], coroa: i === 0 && o.coroa, sil: clamp(1 - rev), nod: inq * 6, empina: o.empina ? o.empina * (0.7 + 0.3 * Math.sin(i * 2.1)) : 0 });
    });
    return g;
  }
  // carruagem de Zacarias (Zc 6:1-3): carro sem condutor, puxado por um cavalo; roda no chão em (x, y)
  function carruagem(x, y, s, t, col, ph, malhado = false, flip = false) {
    const car = carro({ spin: ph * 1.4, fast: true });
    let h = horse({ gallop: ph, t, col });
    if (malhado) { const r = rng(7); let m = ''; for (let i = 0; i < 9; i++) m += `<ellipse cx="${f1(-100 + r() * 200)}" cy="${f1(-270 + r() * 110)}" rx="${f1(10 + r() * 12)}" ry="${f1(8 + r() * 8)}" fill="#6A5A4A" opacity="0.55"/>`; h += m; }
    const pole = `<line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>`;
    const sombra = `<ellipse cx="180" cy="4" rx="300" ry="20" fill="#000" opacity="0.18"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(flip ? -s : s)} ${r3(s)})">${sombra + car.tras + pole + G(350, 0, 1, h) + car.frente}</g>`;
  }
  // os dois montes de bronze (Zc 6:1)
  function montesBronze(t, k = 1) {
    let g = `<rect x="-600" y="-500" width="3120" height="2100" fill="#3A2A2A"/>`;
    g += `<circle cx="960" cy="420" r="900" fill="url(#qcTrono)" opacity="${r3(0.55 * k)}"/>`;
    g += `<path d="M -700 1500 L -700 760 C -300 520 100 300 420 260 C 600 250 700 420 760 760 L 780 1500 Z" fill="#8A5A2E" ${stk(7)}/><path d="M 420 260 C 560 260 660 420 720 700 L 600 760 C 560 560 500 400 420 260 Z" fill="#B57A3A" opacity="0.8"/>`;
    g += `<path d="M 2620 1500 L 2620 760 C 2220 520 1820 300 1500 260 C 1320 250 1220 420 1160 760 L 1140 1500 Z" fill="#7A4E28" ${stk(7)}/><path d="M 1500 260 C 1380 260 1280 420 1220 700 L 1320 760 C 1360 560 1420 400 1500 260 Z" fill="#A86E34" opacity="0.8"/>`;
    g += `<path d="M -700 1500 L -700 820 C 200 800 1700 800 2620 820 L 2620 1500 Z" fill="#5A3A26"/>`;
    return g;
  }

  // ---------------------------------------------------------------- peças das cenas novas
  // luz do trono (círculo dourado em modo tela) e o céu do trono (o escuro do Apocalipse com névoa quente), como no bloco 2
  const luzT = (x, y, r, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#qcTrono)" opacity="${r3(Math.min(1, op))}"/></g>` : '');
  const ceuT = (t, o = {}) => `<rect x="-2000" y="-2400" width="6000" height="6000" fill="#07060F"/>` + ceuApoc(t, { cor: '#6A4A3A', nevoa: 0.45, estrelas: 0.7, ...o });
  // João de frente em close, chorando; k (0 a 1): quanto o choro já tomou o rosto
  function joaoChora(t, x, y, s, k) {
    const sol = 0.5 + 0.5 * Math.sin(t * 3.1);
    const o = { x, y, s, c: JOAO_V, t, bob: Math.sin(t * 19) * 2.5 * sol * k, cloakWind: 0.12,
      face: { look: [0.05, 0.4], blink: piscar(t, 4), lid: 0.35 + 0.15 * k, brow: [[-0.7 * k, 0.25], [-0.7 * k, 0.25]], curve: -0.55 * k, open: 0.14 * sol * k },
      armL: { to: [-104, -128] }, armR: { to: [104, -128] } };
    return fig(o).tudo + lagrima(o, t, k);
  }

  // ---------------------------------------------------------------- 0a. João chorando no céu
  // "Por que João chorou no céu..." Do 1º quadro: o velho João em close, as lágrimas descendo, na luz dourada que vem do
  // alto (o trono fora do quadro); a câmera empurra devagar e dá um empurrão em "chorou".
  function scJoao(t) {
    let s = ceuT(t, { cor: '#5A4A6A', nevoa: 0.4 }) + luzT(1500, 80, 900, 0.75) + raiosLuz(t, 1500, 0, 0.5, 0.9, 7, 1400);
    s += joaoChora(t, 960, 1110, 1.45, 0.55 + 0.45 * E.out(prog(t, 0, T.chorou + 0.3)));
    const z = lerp(0.92, 1.0, E.inOut(prog(t, 0, N[1]))) + empurra(t, T.chorou, 0.04);
    return QC(olhar(s, 960, 430, z) + txt(t), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 0b. os quatro no alto do monte, no escuro
  // "...antes dos quatro cavaleiros do Apocalipse?" Corte seco: escuro quase total; cada relâmpago revela os quatro por
  // um instante; a câmera dá um empurrão em "cavaleiros".
  function scMonte(t) {
    const fl = raio(t, [N[1] + 0.06, T.cav0 + 0.5]);
    let s = ceuApoc(t, { cor: '#3A2A6A', estrelas: 0.5, nevoa: 0.6, seed: 4, luz: [960, 180, 700, 0.12 + 0.35 * fl] });
    s += monte(760) + osQuatro(t, 764, 0.72, 0.15 + 0.75 * fl, { x0: 400, dx: 380 });
    s += `<rect x="-600" y="680" width="3120" height="200" fill="#0E0A14" opacity="0.6" filter="url(#njBlur)"/>`;
    s += clarão(0.35 * fl);
    const z = 1.06 + 0.06 * E.inOut(prog(t, N[1], N[2])) + empurra(t, T.cav0, 0.06);
    const [sx, sy] = tremor(t, N[1] + 0.04, 8, 0.4);
    return QC(olhar(s, 1000, 600, z, sx, sy) + txt(t), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 1a. ele tinha acabado de ver o trono
  // "Ele tinha acabado de ver o trono de Deus." João de costas no alto da rocha, de noite; em "trono" o céu se abre em
  // luz: o trono é só luz (Deus não aparece como figura). A câmera sobe com o olhar dele.
  function scTrono(t) {
    const t0 = N[2], ab = E.out(prog(t, T.trono1 - 0.45, T.trono1 + 0.6));
    let s = ceuT(t, { cor: '#3A3A7A', nevoa: 0.4, estrelas: 1 });
    s += OP(ab, raiosLuz(t, 1080, 260, 0.9, 1.3, 11, 1500));
    s += OP(0.12 + 0.88 * ab, tronoLuz(1080, 270, 0.5, t, { mar: 0, luz: 0.2 + 0.8 * ab }));
    s += `<path d="M -800 1600 L -800 900 C -300 860 200 840 560 860 C 800 875 1000 900 1300 960 C 1700 1040 2200 1060 2700 1050 L 2700 1600 Z" fill="#2A2436" ${stk(6)}/>`;
    s += costas({ x: 600, y: 872, s: 0.62, c: JOAO_V, t, cloakWind: 0.3, noShadow: true, luz: [0.6, 0.8 * ab], armR: { to: [100, -140] }, armL: { to: [-100, -140] } }).tudo;
    const [cx, cy, z] = cmv(t, t0, T.trono1 + 0.4, [700, 640, 1.3], [930, 470, 1.0]);
    const [sx, sy] = tremor(t, T.trono1, 6, 0.4);
    return QC(olhar(s, cx, cy, z - 0.03 * prog(t, T.trono1 + 0.4, N[3]), sx, sy) + clarao(0.4 * pulso(t, T.trono1 - 0.1, 0.6), '#FFF6D8'), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 1b. e chorava muito
  // De volta ao rosto, mais perto e mais frio (a luz do trono ficou atrás): o choro tomou o rosto todo.
  function scChora(t) {
    const t0 = N[3];
    let s = ceuT(t, { cor: '#2A3A6A', nevoa: 0.4 }) + luzT(1560, 160, 520, 0.35) + tinta('#2A3A70', 0.18);
    s += joaoChora(t, 960, 1110, 1.45, 1);
    const [cx, cy, z] = cmv(t, t0, N[4], [960, 540, 1.12], [960, 500, 1.3]);
    return QC(olhar(s, cx, cy, z + empurra(t, T.muito, 0.03)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 2. o livro fechado com sete selos
  // "Na mão de quem estava no trono, havia um livro fechado com sete selos." A luz do trono; em "livro" o livro surge na
  // luz, à direita de quem está sentado (sem mão desenhada); a câmera vai até ele e, em "sete selos", corre pelos selos,
  // cada um acendendo quando ela passa.
  function scLivroTrono(t) {
    const t0 = N[4], ap = E.out(prog(t, T.livro2 - 0.15, T.livro2 + 0.35));
    const p = E.inOut(prog(t, T.sete - 0.05, N[5] - 0.1)), sxL = (i) => 660 + (-270 + 90 * i) * 0.42;
    let s = ceuT(t) + tronoLuz(980, 470, 1.0, t, { mar: 0.7 });
    s += OP(ap, luzT(660, 560, 300, 0.9) + livroSelado(660, 560 + 24 * (1 - ap), 0.42, t, { brilho: 0.6, aceso: t >= T.sete - 0.05 ? Math.round(p * 6) : -1 }));
    const cx = kf(t, [[t0, 980], [T.mao, 960], [T.livro2, 760], [T.fechado, 660], [T.sete - 0.05, sxL(0)], [N[5] - 0.1, sxL(6)]]);
    const cy = kf(t, [[t0, 470], [T.livro2, 520], [T.fechado, 560]]);
    const z = kf(t, [[t0, 1.0], [T.mao, 1.05], [T.livro2, 1.4], [T.fechado, 2.1], [T.sete - 0.05, 3.2], [N[5], 3.35]]);
    return QC(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3a. quando esses selos se abrem
  // O livro grande na luz; em "abrem" os quatro primeiros selos racham um atrás do outro (só os quatro: são os dos
  // cavaleiros), e a luz vaza de cada um.
  function scAbrem(t) {
    const t0 = N[5], q = prog(t, T.abrem - 0.1, T.saem - 0.1) * 4, n = Math.min(4, Math.floor(q)), fr = q - n;
    let s = ceuT(t, { estrelas: 0.4 }) + luzT(960, 500, 1100, 0.5 + 0.12 * n);
    s += livroSelado(960, 500, 1.5, t, { brilho: 0.35 + 0.1 * n, rompidos: n, quebra: n < 4 && t >= T.abrem - 0.1 ? [n, clamp(fr * 1.4)] : null });
    for (let i = 0; i < n; i++) s += luzT(960 + (-270 + 90 * i) * 1.5, 500, 120 + 40 * pulso(t, T.abrem - 0.1 + (i + 1) * (T.saem - T.abrem) / 4, 0.4), 0.8);
    const cx = lerp(960, 960 + (-270 + 90 * 1.5) * 1.5 * 0.5, E.inOut(prog(t, t0, T.saem))), z = lerp(1.0, 1.18, E.inOut(prog(t, t0, T.saem)));
    const [sx, sy] = tremor(t, T.abrem, 6, 0.5);
    return QC(olhar(s, cx, 500, z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3b. saem quatro cavaleiros
  // A luz do selo enche o quadro; os quatro saem dela a galope, de frente, crescendo e se abrindo para os lados.
  function scSaem(t) {
    const t0 = N[6], fl = raio(t, [t0 + 0.05, T.cav3]);
    let s = ceuApoc(t, { cor: '#5A3A6A', estrelas: 0.3, nevoa: 0.6, seed: 17, luz: [960, 420, 900, 0.5 + 0.3 * fl] });
    s += luzT(960, 520, 520, 0.9) + monte(800, '#140F1C');
    [['branco', 'arco', -1.5], ['vermelho', 'espada', -0.5], ['preto', 'balanca', 0.5], ['amarelo', null, 1.5]].forEach(([cor, item, k], i) => {
      const p = prog(t, t0 - 0.5 + i * 0.12, N[7] + 0.1), sc = lerp(0.35, 1.0, E.in(p));
      s += OP(clamp(p * 5), cavaleiro({ x: 960 + k * lerp(80, 470, E.in(p)) - 120 * sc, y: lerp(800, 900, p), s: sc, t, cor, item, galope: t * 9 + i, sil: 0.5 - 0.4 * p }));
    });
    s += clarão(0.6 * clamp(1 - prog(t, t0, t0 + 0.25)) + 0.3 * fl);
    const z = lerp(1.2, 1.02, E.out(prog(t, t0, N[7]))), [sx, sy] = tremor(t, t0, 12, 0.5);
    return QC(olhar(s, 960, 560, z, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 1. os cavalos inquietos e o "Venha!"
  // "E nenhum deles sai antes de ouvir uma palavra: Venha!" Close no branco e no vermelho, parados, cabeças baixando,
  // patas inquietas; em "Venha!" o trovão: clarão, tremor, os cavalos empinam.
  function scVenha(t) {
    const fl = raio(t, [T.venha]), emp = 18 * Math.sin(PI * prog(t, T.venha, T.venha + 0.9));
    let s = ceuApoc(t, { cor: '#4A2A5A', estrelas: 0.4, nevoa: 0.6, seed: 12, luz: [1400, 120, 600, 0.2 + 0.5 * fl] });
    s += monte(760) + osQuatro(t, 764, 0.85, 0.55 + 0.4 * fl, { x0: 330, dx: 430, inquieto: 1, empina: emp });
    s += clarão(0.45 * fl);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, C[2], T.venha))) - 0.08 * E.out(prog(t, T.venha, T.venha + 0.5));
    const [sx, sy] = tremor(t, T.venha, 22, 0.6);
    return QC(olhar(s, lerp(900, 1060, prog(t, C[2], C[3])), 540, z, sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 2-3. um plano por cavalo, na palavra da cor
  // O cavalo atravessa o quadro a galope, da esquerda para a direita, com a câmera acompanhando; o objeto é o da fala.
  function planoCavalo(t, t0, t1, cor, item, o = {}) {
    const p = prog(t, t0, t1), x = lerp(o.x0 ?? 500, o.x1 ?? 1350, E.out(p)), ph = t * 9;
    let s = ceuApoc(t, { cor: o.nev || '#4A3A6A', estrelas: 0.3, nevoa: 0.7, seed: o.seed || 3, luz: o.luz });
    s += monte(780, o.chao || '#16121E');
    if (o.ciscos !== false) s += ciscos(t, -200, 600, 2400, 300, 18, o.seed || 3, '#C9B9A0');
    if (o.hades) s += o.hades;
    s += cavaleiro({ x, y: 790, s: 1.05, t, cor, item, galope: o.parado ? null : ph, sil: o.sil ?? 0, coroa: o.coroa });
    s += o.frente || '';
    const z = lerp(1.2, 1.08, E.out(p)) + empurra(t, o.bate ?? t0 + 0.6, 0.05);
    return QC(olhar(s, lerp(860, 1180, E.out(p)), 520, z), { vig: 1.15 });
  }
  const scBranco = (t) => planoCavalo(t, C[3], C[4], 'branco', 'arco', { nev: '#6A6A9A', seed: 5, bate: T.arco, luz: [1300, 200, 500, 0.3] });
  const scVermelho = (t) => planoCavalo(t, C[4], C[5], 'vermelho', 'espada', { nev: '#8A2A2A', seed: 6, bate: T.espada, luz: [1300, 300, 600, 0.15] });
  const scPreto = (t) => planoCavalo(t, C[5], C[6], 'preto', 'balanca', { nev: '#5A5A6A', seed: 7, bate: T.balanca, luz: [1200, 250, 700, 0.35] });

  // ---------------------------------------------------------------- 3. o amarelo, a Morte e o Hades atrás
  // "E um amarelo. O cavaleiro se chamava Morte, e o Hades vinha logo atrás." O cavalo amarelo anda devagar na névoa
  // esverdeada; em "Morte" a câmera empurra no capuz; em "Hades" uma massa de sombra cresce atrás dele.
  function scAmarelo(t) {
    const t0 = C[6], hd = E.inOut(prog(t, T.hades - 0.2, T.hades + 0.9));
    const sombra = `<g filter="url(#njBlur)" opacity="${r3(0.9 * hd)}"><ellipse cx="${f1(560 - 40 * hd)}" cy="560" rx="${f1(420 * hd + 40)}" ry="${f1(300 * hd + 30)}" fill="#05040A"/><ellipse cx="${f1(360 + Math.sin(t * 2) * 20)}" cy="430" rx="${f1(220 * hd + 20)}" ry="${f1(260 * hd + 20)}" fill="#0A0812"/></g>`;
    let s = ceuApoc(t, { cor: '#5A6A3A', estrelas: 0.2, nevoa: 0.9, seed: 8 });
    s += monte(780, '#14160E') + sombra;
    s += cavaleiro({ x: lerp(820, 1080, prog(t, t0, C[7])), y: 790, s: 1.05, t, cor: 'amarelo', galope: t * 3.2, sil: 0.25 });
    s += `<rect x="-600" y="700" width="3120" height="240" fill="#2A3020" opacity="0.5" filter="url(#njBlur)"/>`;
    const k = E.inOut(prog(t, T.morte - 0.25, T.morte + 0.3));
    const z = lerp(1.05, 1.45, k) - 0.25 * E.inOut(prog(t, T.hades - 0.1, C[7])), cx = lerp(960, 1040, k), cy = lerp(540, 400, k) + 60 * E.inOut(prog(t, T.hades - 0.1, C[7]));
    const [sx, sy] = tremor(t, T.morte, 10, 0.4);
    return QC(olhar(s, cx - 120 * E.inOut(prog(t, T.hades - 0.1, C[7])), cy, z, sx, sy), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 4. não é um anjo de guerra: é um Cordeiro
  // O livro selado na luz; a sombra enorme de um guerreiro com espada se ergue atrás dele em "anjo de guerra" e se
  // desfaz em "selos"; em "Cordeiro" o Cordeiro entra andando pela esquerda e para diante do livro. Impacto.
  function scNaoAnjo(t) {
    const t0 = C[7], sb = Math.sin(PI * clamp(prog(t, T.anjo - 0.2, T.guerra + 0.5))), ent = E.out(prog(t, T.cord4 - 0.5, T.cord4 + 0.5));
    let s = ceuApoc(t, { cor: '#6A4A2A', estrelas: 0.3, nevoa: 0.5, seed: 10, luz: [1150, 420, 800, 0.35 + 0.35 * ent] });
    if (sb > 0.01) {
      const W_ = fig({ x: 1180, y: 900, s: 1.3, c: { ...ANJO, robe: '#2A2230', sash: '#3A3040', trim: null }, t, noShadow: true, face: { look: [0, 0], blink: 0 },
        armR: { to: [120, -500], hand: 'fist', bend: 1, prop: espada(-80), front: true }, armL: { to: [-110, -220], hand: 'mitt' } });
      s += OP(0.9 * sb, sil(W_.tudo, { op: 1, rim: 'pnRimF' }));
    }
    s += livroSelado(1150, 700, 0.95, t, { brilho: 0.4 + 0.4 * ent });
    s += cordeiro(lerp(-200, 520, ent), 830, 0.95, t, { luz: ent, marca: 0.8, anda: ent < 0.98 ? t * 9 : null, olha: -0.2 });
    const z = lerp(1.0, 1.08, prog(t, t0, T.cord4)) + empurra(t, T.cord4, 0.08), cx = lerp(1100, 860, E.inOut(prog(t, T.cord4 - 0.3, C[8])));
    const [sx, sy] = tremor(t, T.cord4, 10, 0.4);
    return QC(olhar(s, cx, 600, z, sx, sy), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 5. o último selo e o silêncio
  // "E quando esse Cordeiro rompe o último selo, o céu fica em silêncio." Close no sétimo selo (os
  // outros seis já rompidos), que racha em "rompe"; em "silêncio" a câmera afasta até o céu inteiro e tudo para.
  function scSilencio(t) {
    const t0 = C[8], q = prog(t, T.rompe5, T.rompe5 + 1.2), af = E.inOut(prog(t, T.ceu5 - 0.2, T.silencio + 0.8));
    const tt = t < T.silencio ? t : T.silencio + (t - T.silencio) * 0.05;          // no silêncio, até as estrelas param
    let s = ceuApoc(tt, { cor: '#3A2A5A', estrelas: 0.8, nevoa: 0.5, seed: 14, luz: [960, 380, 900, 0.3 + 0.2 * q] });
    s += livroSelado(960, 520, 0.9, tt, { rompidos: 6, quebra: [6, lerp(0, 0.7, q)], brilho: 0.3 });
    const sx7 = 960 + 270 * 0.9, z = lerp(2.2, 0.62, af), cx = lerp(sx7, 960, af), cy = lerp(520, 460, af);
    const [sx, sy] = tremor(t, T.rompe5 + 0.1, 12, 0.45);
    return QC(olhar(s, cx, cy, z, sx, sy), { vig: 1.2 + 0.3 * af });
  }

  // ---------------------------------------------------------------- 6. o detalhe: os cavalos não eram novidade
  // Os quatro de novo, parados no monte; a câmera afasta e, em "novidade", a imagem vira gravura antiga (memória).
  function scDetalhe(t) {
    const t0 = C[9], fl = raio(t, [t0 + 0.3]);
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.4, nevoa: 0.6, seed: 4, luz: [960, 200, 700, 0.3 + 0.3 * fl] });
    s += monte(720) + osQuatro(t, 724, 0.66, 0.85, { x0: 420, dx: 360 });
    const z = lerp(1.25, 1.0, E.inOut(prog(t, t0, C[10]))), inner = olhar(s, 960, 560, z);
    if (t >= T.novidade - 0.05) return memoria(QC_DEFS + PN_DEFS + NJ_DEFS + inner, t, T.novidade - 0.05);
    return QC(inner, { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 7. Zacarias: as quatro carruagens
  // "...o profeta Zacarias viu quatro carruagens puxadas por cavalos vermelhos, pretos, brancos e malhados." O velho
  // profeta de costas, pequeno, olhando o vale entre os dois montes de bronze; as carruagens saem do meio dos montes, uma
  // por palavra de cor, e passam pela câmera.
  function scZacarias(t) {
    const t0 = C[10];
    let s = montesBronze(t, 1);
    const cores = [['#B23A2E', T.verm7 - 0.2], ['#24202A', T.pret7 - 0.2], ['#ECE6DA', T.bran7 - 0.2], ['#D8CCB4', T.malh7 - 0.2, true]];
    cores.forEach(([col, ta, ml], i) => {
      const p = prog(t, ta, ta + 1.8); if (p <= 0 || p >= 1) return;
      const ld = i % 2 ? 1 : -1, sc = lerp(0.16, 0.85, E.in(p)), x = lerp(960, 960 + ld * 820, E.in(p)) - ld * 260 * sc, y = lerp(790, 860, E.in(p));
      s += OP(clamp(p * 4), carruagem(x, y, sc, t, col, t * 10 + i, ml, ld < 0));
    });
    const Z = costas({ x: lerp(560, 600, prog(t, t0, C[11])), y: 900, s: 0.62, c: ZAC, t, cloakWind: 0.3, noShadow: true });
    s += Z.tudo;
    const z = lerp(1.1, 1.0, E.inOut(prog(t, t0, T.carr))) + empurra(t, T.malh7, 0.04), cx = lerp(760, 960, E.inOut(prog(t, t0, T.carr)));
    return QC(olhar(s, cx, 560, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 8. a pergunta ao anjo
  // "Ele perguntou ao anjo o que aqueles cavalos representavam." Zacarias e o anjo frente a frente; Zacarias aponta para as
  // carruagens ao fundo (pequenas) e fala; a câmera vai de um para o outro.
  function scPergunta(t) {
    const t0 = C[11], fala = bocaDe(t, 11), ap = E.inOut(prog(t, T.repr - 0.4, T.repr + 0.2));
    let s = montesBronze(t, 0.8);
    s += carruagem(840, 700, 0.22, t, '#B23A2E', t * 6, false) + carruagem(1020, 712, 0.22, t, '#ECE6DA', t * 6 + 1, false);
    const Zf = fig({ x: 560, y: 1000, s: 1.05, c: ZAC, t, face: { look: [0.6, -0.1], blink: piscar(t, 2), mouth: fala, curve: 0 },
      armR: { to: [lerp(60, 160, ap), lerp(-160, -330, ap)], hand: 'mitt' }, armL: { to: [-70, -150], hand: 'mitt' } });
    const A = fig({ x: 1300, y: 1000, s: 1.1, c: ANJO, t, flip: true, face: { look: [0.6, 0], blink: piscar(t, 3), curve: 0.2 },
      armR: { to: [80, -170], hand: 'mitt' }, armL: { to: [-80, -170], hand: 'mitt' } });
    s += brilho(1300, 560, 380, 0.5, 'qcTrono') + A.tudo + Zf.tudo;
    const k = E.inOut(prog(t, t0, C[12])), z = lerp(1.22, 1.1, k), cx = lerp(680, 930, k);
    return QC(olhar(s, cx, 520, z), { vig: 1.05 });
  }

  // ---------------------------------------------------------------- 9. saíram da presença do Soberano
  // "E ouviu que eles acabavam de sair da presença do Soberano de toda a terra." A luz grande no meio dos montes; em
  // "sair" as quatro carruagens saem dela, de frente para a câmera, e se espalham; em "Soberano" a luz pulsa.
  function scPresenca(t) {
    const t0 = C[12], ps = pulso(t, T.soberano, 0.7);
    let s = montesBronze(t, 1.3 + 0.6 * ps);
    s += `<g style="mix-blend-mode:screen"><circle cx="960" cy="620" r="${f1(420 + 120 * ps)}" fill="url(#qcTrono)" opacity="${r3(0.9)}"/></g>`;
    [['#B23A2E', -1], ['#24202A', 1], ['#ECE6DA', -1], ['#D8CCB4', 1, true]].forEach(([col, ld, ml], i) => {
      const p = prog(t, T.sair - 0.2 + i * 0.35, T.sair + 2.6 + i * 0.35); if (p <= 0) return;
      const sc = lerp(0.12, 0.5, E.in(p)), x = 960 + ld * lerp(40, 900, E.in(p)) - 260 * sc * ld, y = lerp(700, 980, E.in(p));
      s += OP(clamp(p * 3), carruagem(x, y, sc, t, col, t * 10 + i, ml, ld < 0));
    });
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[13]))) + 0.04 * ps;
    return QC(olhar(s, 960, 560, z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 10. cavalos assim não andam por conta própria
  // De volta ao escuro: os quatro do Apocalipse parados, esperando; um fio de luz no alto. A câmera desce devagar do fio
  // de luz até eles.
  function scOrdem(t) {
    const t0 = C[13], k = E.inOut(prog(t, t0, C[14]));
    let s = ceuApoc(t, { cor: '#4A3A6A', estrelas: 0.5, nevoa: 0.6, seed: 4, luz: [960, 60, 520, 0.6] });
    s += `<rect x="955" y="-500" width="10" height="${f1(lerp(200, 640, k))}" fill="#FFF2C8" opacity="0.5" filter="url(#njBlur)"/>`;
    s += monte(720) + osQuatro(t, 724, 0.66, 0.85, { x0: 420, dx: 360 });
    const z = lerp(1.3, 1.05, k), cy = lerp(240, 560, k) + empurra(t, T.propria, 14);
    return QC(olhar(s, 960, cy, z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 11. a promessa: o que subiu depois do silêncio
  // "E, no fim, você vai ver o que subiu diante de Deus logo depois daquele silêncio." No escuro, um fio de fumaça
  // dourada sobe; a câmera sobe com ele até uma luz que não se vê inteira. Não mostra de onde vem (é a promessa).
  function scPromessa(t) {
    const t0 = C[14], k = E.inOut(prog(t, t0, C[15])), luz = E.inOut(prog(t, T.deus - 0.4, C[15]));
    let s = ceuApoc(t, { cor: '#4A3A2A', estrelas: 0.6, nevoa: 0.4, seed: 22, luz: [960, -420, 900, 0.25 + 0.6 * luz] });
    s += `<g style="mix-blend-mode:screen">${fumaca(960, 980, t, 1, 2.6)}${fumaca(940, 900, t + 3, 0.8, 2.2)}</g>` + `<g style="mix-blend-mode:screen" opacity="0.5"><ellipse cx="960" cy="${f1(lerp(900, 200, prog(t, C[14], C[15])))}" rx="120" ry="420" fill="url(#qcVela)"/></g>`;
    s += brilho(960, 1000, 260, 0.35, 'qcVela');
    const cy = lerp(760, 60, k), z = lerp(1.2, 1.05, k) + empurra(t, T.silencio11, 0.04);
    return QC(olhar(s, 960, cy, z), { vig: 1.25 });
  }


  const cenas = [
    { a: N[0], b: N[1], f: scJoao, ref: null, cut: true },
    { a: N[1], b: N[2], f: scMonte, ref: null, cut: true },
    { a: N[2], b: N[3], f: scTrono, ref: [[seg(1), 'Apocalipse 4:2']], cut: true },
    { a: N[3], b: N[4], f: scChora, ref: [[N[3], 'Apocalipse 5:4']], cut: true },
    { a: N[4], b: N[5], f: scLivroTrono, ref: [[seg(2), 'Apocalipse 5:1']], cut: true },
    { a: N[5], b: N[6], f: scAbrem, ref: [[seg(3), 'Apocalipse 6:1']], cut: true },
    { a: N[6], b: N[7], f: scSaem, ref: null, cut: true },
    { a: C[2], b: C[3], f: scVenha, ref: null, cut: true },
    { a: C[3], b: C[4], f: scBranco, ref: [[seg(5), 'Apocalipse 6:2']], cut: true },
    { a: C[4], b: C[5], f: scVermelho, ref: [[T.vermelho, 'Apocalipse 6:4']], cut: true },
    { a: C[5], b: C[6], f: scPreto, ref: [[T.preto, 'Apocalipse 6:5']], cut: true },
    { a: C[6], b: C[7], f: scAmarelo, ref: [[seg(6), 'Apocalipse 6:8']], cut: true },
    { a: C[7], b: C[8], f: scNaoAnjo, ref: [[seg(7), 'Apocalipse 5:5']], cut: true },
    { a: C[8], b: C[9], f: scSilencio, ref: [[seg(8), 'Apocalipse 8:1']], cut: true },
    { a: C[9], b: C[10], f: scDetalhe, ref: null, cut: true },
    { a: C[10], b: C[11], f: scZacarias, ref: [[seg(10), 'Zacarias 6:1']], cut: true },
    { a: C[11], b: C[12], f: scPergunta, ref: [[seg(11), 'Zacarias 6:4']], cut: true },
    { a: C[12], b: C[13], f: scPresenca, ref: [[seg(12), 'Zacarias 6:5']], cut: true },
    { a: C[13], b: C[14], f: scOrdem, ref: null, cut: true },
    { a: C[14], b: C[15], f: scPromessa, ref: null, cut: true },
  ];
  const som = [
    // 0. o choro (um soluço abafado sob a luz); o corte para os quatro: trovão e relincho
    [0, 'vento_a', 0.2, N[1]], [T.chorou - 0.05, 'sino_grave', 0.3], [N[1] - 0.04, 'trovao', 0.5], [N[1] + 0.1, 'tambor', 0.45], [T.cav0 + 0.4, 'relincho', 0.25],
    // 1. o trono se abre; o choro
    [T.trono1 - 0.3, 'ceu_abre', 0.4], [N[3] - 0.05, 'whoosh2', 0.2],
    // 2. o livro surge; a câmera corre pelos selos
    [T.livro2 - 0.1, 'tinido_a', 0.3], [T.sete - 0.05, 'riser', 0.2],
    // 3. os quatro selos racham; saem a galope
    ...[0, 1, 2, 3].map((i) => [T.abrem - 0.1 + (i + 1) * (T.saem - T.abrem) / 4 - 0.15, 'carimbo', 0.35]), [T.abrem, 'vidro', 0.3],
    [N[6] - 0.05, 'trovao', 0.5], [N[6], 'corrida', 0.45, N[7] - N[6]], [T.cav3, 'relincho', 0.3],
    // 4. inquietos; "Venha!"
    [C[2], 'bufo_a', 0.35], [C[2] + 1.2, 'passos_terra', 0.25], [T.venha - 0.04, 'trovao', 0.6], [T.venha + 0.15, 'relincho', 0.45],
    // 5. um por cor
    [C[3] - 0.08, 'whoosh2', 0.35], [C[3], 'corrida', 0.4, C[6] - C[3]], [T.arco, 'arco', 0.35],
    [C[4] - 0.08, 'whoosh2', 0.35], [T.espada, 'espada', 0.4], [C[5] - 0.08, 'whoosh2', 0.35], [T.balanca, 'tinido_a', 0.3],
    // 6. o amarelo, a Morte, o Hades
    [C[6], 'vento_a', 0.3, C[7] - C[6]], [T.morte - 0.04, 'tambor', 0.5], [T.morte, 'sino_grave', 0.35], [T.hades - 0.1, 'sugada', 0.4],
    // 7. a sombra do guerreiro; o Cordeiro
    [T.anjo - 0.1, 'espada', 0.3], [T.guerra + 0.2, 'sugada', 0.3], [T.cord4 - 0.3, 'ovelha', 0.2], [T.cord4, 'sino_grave', 0.45],
    // 8. o último selo; depois nada (o silêncio)
    [T.rompe5 + 0.05, 'vidro', 0.4], [T.rompe5 + 0.1, 'carimbo', 0.45], [T.ceu5 - 0.2, 'riser', 0.25],
    // 9. vira gravura
    [T.novidade - 0.05, 'projetor', 0.35],
    // 10. as carruagens, uma por cor
    [C[10], 'brisa', 0.25, C[13] - C[10]], [T.verm7, 'biga', 0.35], [T.pret7, 'biga', 0.3], [T.bran7, 'biga', 0.3], [T.malh7, 'biga', 0.35],
    // 11. a pergunta
    [C[11] - 0.1, 'whoosh2', 0.25], [T.repr - 0.2, 'pano', 0.25],
    // 12. a luz de onde saem
    [C[12], 'ceu_abre', 0.4], [T.sair, 'corrida', 0.35, 2.2], [T.soberano, 'sino_grave', 0.3],
    // 13. parados, esperando
    [C[13] - 0.1, 'whoosh2', 0.25], [C[13] + 0.3, 'bufo_a', 0.25],
    // 14. a fumaça sobe
    [C[14], 'riser', 0.3], [T.silencio11 + 0.2, 'sino_grave', 0.25],
  ];
  return { cenas, som };
})();
