// Bloco 4: o açoite e o caminho da cruz (frases 37 a 48; Mateus 27:26-29; João 19:2, 17, 19; Marcos 15:20-21;
// Lucas 23:26-28). Planos: o açoite fora de quadro (só a sombra do soldado na parede); Pilatos entrega Jesus com um
// gesto e os soldados o levam para dentro do Pretório (Mateus 27:27); as mãos trançando o ramo de espinhos; a coroa
// descendo na cabeça; o manto escarlate caindo nos ombros; o bastão posto na mão direita dele; os soldados de joelhos,
// "Hail, King of the Jews!"; os soldados rindo de perto; a câmera vai do soldado de joelhos para Jesus, calmo; a placa
// das três escritas pregada no alto da madeira (o título que Pilatos ia pôr na cruz, João 19:19); Jesus sai pela porta
// da cidade com a cruz no ombro; um soldado para o homem que vem do campo; a cruz passa para o ombro de Simão; Simão de
// perto; o rolo de Marcos com "Alexander" e "Rufus" escritos na hora; os dois nomes de perto; a multidão seguindo; as
// mulheres chorando, com as mãos no rosto; Jesus para e se vira; Jesus fala a elas; as duas coisas juntas, aproximando.
// Peças novas, só deste bloco: patio, antebraco, ramo (do bloco 8 do pilatos-lavou-as-maos-en), ajoelha (da
// jezabel-historia-en), estrada (o muro de Jerusalém com a porta, o campo e a estrada), cruzOmbro/carrega (a cruz no
// ombro de quem carrega), bastao (o bastão da zombaria), nomesMarcos (os nomes no rolo).
const BLOCO_4 = (() => {
  const K0 = LIMITES[3], K1 = LIMITES[4];
  const V = olhar;
  const riso = (t, seed = 0, k = 1) => k * (0.45 + 0.35 * Math.abs(Math.sin(t * 13 + seed)));
  // Jesus calmo: olhar baixo, pálpebra um pouco caída, boca neutra (nunca expressão forte)
  const calmo = (t, seed, o = {}) => ({ look: [0, 0.55], lid: 0.28, curve: 0, blink: piscar(t, seed), brow: [[-0.15, 0.1], [-0.15, 0.1]], ...o });
  const JE = JESUS_ESCARLATE; // com face { espinhos: true }
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;

  // ---------------------------------------------------------------- tempos (todos das palavras)
  const T = {
    lash: pw(37, 'açoitar') + 0.06, entrega: pw(37, 'e'), handed: pw(37, 'entregou'), over: pw(37, 'pra'), cruc: pw(37, 'crucificado'),
    tranca: at(38), coroa: pw(38, 'espinhos'), set: pw(38, 'puseram'), cab: pw(38, 'cabeça'),
    capa: at(39), scarlet: pw(39, 'nele'), him: pw(39, 'vermelho'), canico: pw(39, 'puseram'), staff: pw(39, 'vara'), hand: pw(39, 'mão'),
    ajoelha: pw(39, 'e'), knelt: pw(39, 'se'), down: pw(39, 'ajoelharam'), hail: pw(39, 'salve'), king: pw(39, 'rei'),
    riem: at(40), sem: at(41), title: pw(41, 'título'), nailed: pw(41, 'pregar'), cross: pw(41, 'cruz'),
    sai: at(42), carrying: pw(42, 'levando'),
    chega: at(43), forced: pw(43, 'obrigaram'), man: pw(43, 'homem'), pega: pw(43, 'campo'), carry: pw(43, 'carregar'), jesus43: pw(43, 'atrás'),
    perto: at(44), simon: pw(44, 'simão'), cyrene: pw(44, 'cirene'),
    rolo: at(45), alex: pw(45, 'alexandre'), rufus: pw(45, 'rufo'),
    nomes: at(46), readers: pw(46, 'leitores'), knew: pw(46, 'sabiam'),
    seguem: at(47), followed: pw(47, 'seguia'), mulheres: pw(47, 'entre'), wailing: pw(47, 'choravam'),
    vira: at(48), turned: pw(48, 'virou'), daughters: pw(48, 'filhas'), weep: pw(48, 'chorem'), but: pw(48, 'chorem#2'), children: pw(48, 'filhos'),
  };

  // ---------------------------------------------------------------- peças do bloco
  // o pátio de dentro do palácio (Mateus 27:27): muro de pedra escura, uma tocha na parede e o piso
  function patio(t, o = {}) {
    let s = muro(-800, -700, 2720, 1100, { base: o.base || '#6A5650', line: '#3E302C' }, 61, 104) + `<rect x="-800" y="-700" width="3520" height="1800" fill="#1A0E10" opacity="${r3(o.esc ?? 0.35)}"/>`;
    const tx = o.tx ?? 1500, fl = 1 + Math.sin(t * 17) * 0.06 + Math.sin(t * 7.3) * 0.05;
    s += brilho(tx, 320, 760 * fl, 0.5);
    s += `<rect x="${tx - 14}" y="330" width="28" height="120" rx="6" fill="#5A3A22" ${stk(5)}/><path d="M ${tx - 34} 330 L ${tx + 34} 330 L ${tx + 22} 300 L ${tx - 22} 300 Z" fill="#3A2A22" ${stk(5)}/>` +
      `<path d="M ${tx - 24} 300 C ${tx - 30} ${f1(260 - 30 * fl)} ${tx - 4} ${f1(240 - 40 * fl)} ${tx} ${f1(200 - 50 * fl)} C ${tx + 10} ${f1(240 - 30 * fl)} ${tx + 32} 262 ${tx + 24} 300 Z" fill="#FFB43C" ${stk(4)}/><path d="M ${tx - 10} 300 C ${tx - 12} 280 ${tx} 262 ${tx} ${f1(244 - 20 * fl)} C ${tx + 6} 266 ${tx + 14} 282 ${tx + 10} 300 Z" fill="#FFF2B0"/>`;
    s += rect(-800, 1100, 3520, 800, '#3A2C2A') + `<line x1="-800" y1="1100" x2="2720" y2="1100" ${stk(6)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 180}" y1="1100" x2="${960 + i * 420}" y2="1900" stroke="#2A1E1C" stroke-width="5"/>`;
    return s + ciscos(t, tx - 300, 0, 600, 500, 10, 8, '#FFD27A');
  }
  // braço que entra de fora do quadro (só o antebraço com a manga e a mão redonda, sem dedos): de (x0, y0) a (x1, y1)
  const antebraco = (x0, y0, x1, y1, w, c) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${f1(w + 14)}" stroke-linecap="round"/>` +
    `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${c.sleeve || c.robe}" stroke-width="${f1(w)}" stroke-linecap="round"/>` +
    `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="${f1(w * 0.62)}" fill="${c.skin}" ${stk(6)}/>`;
  // o ramo de espinhos, de perto: dois ramos trançados num anel visto de lado (rx × ry), desenhados até k (0 a 1)
  function ramo(t, k, rx, ry, rot = 0) {
    let g = '';
    const N = 64, n = Math.max(2, Math.round(N * clamp(k)));
    [0, 1].forEach((q) => {
      let d = '';
      for (let i = 0; i <= n; i++) { const a = (i / N) * 2 * PI + rot, w = Math.sin(i * 0.9 + q * PI) * 12; d += `${i ? 'L' : 'M'} ${f1(Math.cos(a) * (rx + w))} ${f1(Math.sin(a) * (ry + w * 0.5))} `; }
      g += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${q ? '#8A6440' : '#6A4A2C'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    for (let i = 2; i < n; i += 3) {
      const a = (i / N) * 2 * PI + rot, x = Math.cos(a) * rx, y = Math.sin(a) * ry, ox = Math.cos(a), oy = Math.sin(a) * (ry / rx) - 0.6 * (i % 2);
      const L = Math.hypot(ox, oy) || 1, ex = ox / L * 50, ey = oy / L * 50;
      g += `<path d="M ${f1(x - oy / L * 13)} ${f1(y + ox / L * 13)} L ${f1(x + ex)} ${f1(y + ey)} L ${f1(x + oy / L * 13)} ${f1(y - ox / L * 13)} Z" fill="#5E3F24" ${stk(4.5)}/>`;
    }
    return g;
  }
  // de joelhos: o corpo desce, o que passa do chão some e a barra da túnica se espalha no chão (k: 0 de pé, 1 ajoelhado)
  function ajoelha(o, chao, k = 1) {
    const s = o.s, L = fig({ ...o, y: chao + 118 * s * k, noShadow: true }), id = 'b4aj' + (UID++), x = o.x, w = 150 * s, hk = 34 * s * k;
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + chao + 6 * s)}"/></clipPath>`;
    const barra = k > 0.05 ? `<path d="M ${f1(x - w)} ${f1(chao + 5 * s)} C ${f1(x - w)} ${f1(chao - hk)} ${f1(x - w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x)} ${f1(chao - hk * 1.15)} C ${f1(x + w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x + w)} ${f1(chao - hk)} ${f1(x + w)} ${f1(chao + 5 * s)} Z" fill="${shade(o.c.robe, 0.92)}" ${stk(6.5 * s)}/>` : '';
    const sombra = `<ellipse cx="${f1(x)}" cy="${f1(chao + 4 * s)}" rx="${f1(165 * s)}" ry="${f1(20 * s)}" fill="#000" opacity="0.2"/>`;
    const corpo = clip + `<g clip-path="url(#${id})">${L.tras}${k < 0.9 ? L.pes : ''}${L.corpo}${L.ombros}</g>`;
    return { ...L, sombra, corpo, barra, tudo: sombra + corpo + barra + L.cabeca + L.bracoL + L.bracoR };
  }
  // o bastão da zombaria (Mateus 27:29): uma vara fina e clara com nós, que passa pela mão (desenhada atrás dela)
  const bastao = (x, y, rot = 8, k = 1) => G(x, y, k, `<line x1="0" y1="230" x2="0" y2="-330" ${stk(17)}/><line x1="0" y1="230" x2="0" y2="-330" stroke="#CDB27A" stroke-width="9" stroke-linecap="round"/>` +
    [-250, -160, -70, 20, 110, 190].map((yy) => `<path d="M -8 ${yy} L 8 ${yy}" stroke="#8A6A3A" stroke-width="5" stroke-linecap="round"/>`).join(''), rot);

  // a estrada na saída da cidade (João 19:17: "ele saiu"): o muro de Jerusalém com a porta (em PORTA_X), à direita o
  // campo e os morros (de onde Simão vinha, Marcos 15:21) e a estrada de terra. Chão dos pés de y 900 para baixo.
  const PORTA_X = 520;
  const PORTA_D = `M ${PORTA_X - 125} 900 L ${PORTA_X - 125} 620 Q ${PORTA_X - 125} 500 ${PORTA_X} 500 Q ${PORTA_X + 125} 500 ${PORTA_X + 125} 620 L ${PORTA_X + 125} 900 Z`;
  function estrada(t, o = {}) {
    let s = `<rect x="-900" y="-700" width="3720" height="1700" fill="url(#jzSkyDay)"/>`;
    s += cloud(((300 + t * 8) % 3400) - 800, 40, 1.15, '#FFFFFF', '#E3E7EE') + cloud(((1700 + t * 6) % 3400) - 800, 170, 0.8, '#FFFFFF', '#E3E7EE');
    // o campo: dois planos de morros, verdes e secos, e uns poucos arbustos
    s += hills(690, 80, 0.0021, 11, '#BFC59C', 0, -900, 2820) + hills(780, 56, 0.0036, 23, '#A9B385', 0, -900, 2820);
    [[1500, 770], [1830, 790], [2240, 760]].forEach(([x, y], i) => { s += `<ellipse cx="${x}" cy="${y}" rx="${46 + i * 8}" ry="30" fill="#7E8E5A" ${stk(4)}/><ellipse cx="${x - 14}" cy="${y - 8}" rx="${20 + i * 4}" ry="12" fill="#98A872"/>`; });
    // o muro da cidade, com ameias, a torre do lado e a porta em arco
    const mp = { base: '#E2CBB0', line: '#B79B7A' };
    s += muro(-900, 330, 1120, 900, mp, 31, 86) + `<rect x="-900" y="330" width="2020" height="570" fill="#000" opacity="0.06"/>`;
    for (let x = -900; x < 1120; x += 70) s += `<rect x="${x}" y="292" width="40" height="44" fill="${mp.base}" ${stk(5)}/>`;
    s += `<line x1="-900" y1="333" x2="1120" y2="333" ${stk(6)}/>`;
    s += `<rect x="1060" y="200" width="200" height="700" fill="${shade(mp.base, 0.95)}" ${stk(7)}/>` + [1060, 1130, 1200].map((x) => `<rect x="${x}" y="164" width="40" height="40" fill="${shade(mp.base, 0.95)}" ${stk(5)}/>`).join('') +
      `<rect x="1144" y="320" width="30" height="74" rx="14" fill="#3A2820"/><rect x="1240" y="200" width="20" height="700" fill="#000" opacity="0.12"/>`;
    s += `<path d="M ${PORTA_X - 165} 900 L ${PORTA_X - 165} 610 Q ${PORTA_X - 165} 456 ${PORTA_X} 456 Q ${PORTA_X + 165} 456 ${PORTA_X + 165} 610 L ${PORTA_X + 165} 900 Z" fill="${shade(mp.base, 1.06)}" ${stk(7)}/>`;
    s += `<path d="${PORTA_D}" fill="#2A1C16" ${stk(7)}/>` + brilho(PORTA_X, 760, 160, 0.12);
    // o chão: terra, com a estrada que sai da porta e se abre para a frente
    s += `<rect x="-900" y="880" width="3720" height="900" fill="url(#jzAreia)"/><line x1="-900" y1="880" x2="2820" y2="880" ${stk(6)}/>`;
    s += `<path d="M ${PORTA_X - 140} 882 L ${PORTA_X + 140} 882 C 1100 900 1900 940 2820 960 L 2820 1500 L -900 1500 L -900 1040 C -200 980 200 920 ${PORTA_X - 140} 882 Z" fill="#E9D7B6" opacity="0.7"/>`;
    [[-300, 1080, 30], [260, 1210, 24], [1320, 1120, 26], [1960, 1180, 34], [2400, 1050, 22], [820, 1340, 30]].forEach(([x, y, r]) => {
      s += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="#BFA47C" ${stk(4)}/>`;
    });
    return s;
  }
  // escurece quem ainda está debaixo do arco da porta (k: 0 dentro do escuro, 1 já na luz)
  const sombraPorta = (k) => { if (k > 0.99) return ''; const id = 'b4Pt' + (UID++); return `<clipPath id="${id}"><path d="${PORTA_D}"/></clipPath><rect x="${PORTA_X - 200}" y="440" width="400" height="480" fill="#2A1C16" opacity="${r3(0.92 * (1 - k))}" clip-path="url(#${id})"/>`; };

  // a cruz no ombro (João 19:17; Lucas 23:26): a trave longa apoiada no ombro (à direita de quem vê), o pé arrastando
  // no chão atrás e a travessa perto do alto, nas cores da cruzMadeira. Espaço do boneco (pés em (0, 0)). C é o ponto
  // do ombro onde a trave apoia; a inclinação sai de o pé tocar o chão (y = 0).
  const CRZ = { L: 900, topo: 290, tr: 250, meia: 250 }, OMBRO = [64, -338];
  function cruzOmbro(C = OMBRO) {
    const atras = CRZ.L - CRZ.topo, ang = Math.asin(clamp(-C[1] / atras, 0.1, 0.95)) * 180 / PI, jx = CRZ.topo - CRZ.tr;
    let g = `<rect x="${-atras}" y="-22" width="${CRZ.L}" height="44" rx="5" fill="#7A5634" ${stk(6)}/>`;
    g += `<path d="M ${-atras + 30} -7 L ${CRZ.topo - 40} -9 M ${-atras + 90} 9 L ${CRZ.topo - 90} 8" fill="none" stroke="#5E3F24" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
    g += `<rect x="${jx - 20}" y="${-CRZ.meia}" width="40" height="${2 * CRZ.meia}" rx="5" fill="#86603C" ${stk(6)}/><path d="M ${jx - 6} ${-CRZ.meia + 26} L ${jx - 7} ${CRZ.meia - 30}" stroke="#5E3F24" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
    return `<g transform="translate(${f1(C[0])} ${f1(C[1])}) rotate(${f1(-ang)})">${g}</g>`;
  }
  // onde fica, no espaço do boneco, o ponto a d da trave (d > 0 para o alto, d < 0 para o pé)
  const naTrave = (d) => { const sa = clamp(-OMBRO[1] / (CRZ.L - CRZ.topo), 0.1, 0.95), ca = Math.sqrt(1 - sa * sa); return [OMBRO[0] + ca * d, OMBRO[1] - sa * d]; };
  const MAO_CRZ = { R: naTrave(100), L: naTrave(-315) };
  // o mesmo transform do fig (x, y, lean, escala, flip e o sobe-desce do passo), para desenhar no espaço do boneco
  function noBoneco(o, inner) {
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)}) translate(0 ${f1(bob)})">${inner}</g>`;
  }
  // quem carrega: a cruz atrás do corpo e as duas mãos segurando a trave (por cima dela). k: 1 segurando, 0 mãos soltas.
  // o.maos = [mL, mR]: as mãos em outro lugar (no espaço do boneco). o.semCruz: só o boneco (a cruz é desenhada à parte).
  // camadas(): as partes separadas, para pôr a cruz entre dois bonecos.
  function camadas(o, k = 1) {
    const solta = [[-102, -130], [104, -130]], M = o.maos || [MAO_CRZ.L, MAO_CRZ.R];
    const mL = [lerp(solta[0][0], M[0][0], k), lerp(solta[0][1], M[0][1], k)], mR = [lerp(solta[1][0], M[1][0], k), lerp(solta[1][1], M[1][1], k)];
    const L = fig({ ...o, armL: { to: mL, hand: 'fist', front: true }, armR: { to: mR, hand: 'fist', front: true } });
    return { sombra: L.sombra, cruz: o.semCruz ? '' : noBoneco(o, cruzOmbro()), corpo: L.tras + L.pes + L.corpo + L.ombros + L.cabeca, maos: L.bracoL + L.bracoR };
  }
  function carrega(o, k = 1) { const c = camadas(o, k); return c.sombra + c.cruz + c.corpo + c.maos; }
  // ponto do espaço do boneco o no cenário, e o contrário (o mesmo transform do noBoneco)
  function aMundo(o, p) {
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk), fx = o.flip ? -1 : 1;
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = ((o.lean || 0) + (wk == null ? 0 : sw * 4.5)) * PI / 180;
    const x = p[0] * s * fx, y = (p[1] + bob) * s;
    return [o.x + x * Math.cos(lean) - y * Math.sin(lean), o.y + x * Math.sin(lean) + y * Math.cos(lean)];
  }
  function doMundo(o, P) {
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk), fx = o.flip ? -1 : 1;
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = ((o.lean || 0) + (wk == null ? 0 : sw * 4.5)) * PI / 180;
    const dx = P[0] - o.x, dy = P[1] - o.y, x = dx * Math.cos(lean) + dy * Math.sin(lean), y = -dx * Math.sin(lean) + dy * Math.cos(lean);
    return [x / s / fx, y / s - bob];
  }
  // Jesus no caminho: a roupa dele de novo (Marcos 15:20) e a coroa de espinhos (o texto não diz que foi tirada)
  const jesusCaminho = (t, seed, o = {}) => calmo(t, seed, { espinhos: true, look: [0.45, 0.35], lid: 0.25, brow: [[-0.3, 0.15], [-0.3, 0.15]], ...o });
  // o mesmo transform da cabeça do fig (para desenhar por cima do rosto, antes dos braços da frente)
  const naCabeca = (o, inner) => noBoneco(o, `<g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g>`);
  // lágrimas escorrendo dos dois olhos (look: o mesmo olhar do rosto, para sair do lugar do olho)
  const lagrimas = (t, look, seed = 0) => [-1, 1].map((sx, i) => {
    const d = (t * 0.9 + i * 0.5 + seed) % 1, x = sx * 41 + look[0] * 13, y = 12 + look[1] * 9 + d * 40;
    return `<path d="M ${f1(x)} ${f1(y - 13)} C ${f1(x - 8)} ${f1(y)} ${f1(x - 8)} ${f1(y + 8)} ${f1(x)} ${f1(y + 8)} C ${f1(x + 8)} ${f1(y + 8)} ${f1(x + 8)} ${f1(y)} ${f1(x)} ${f1(y - 13)} Z" fill="#9CCBF0" stroke="${OL}" stroke-width="3.5" opacity="${r3(1 - d * 0.6)}"/>`;
  }).join('');
  // as mulheres chorando (Lucas 23:27: "mourned and wailed"): o véu cobre as sobrancelhas, então o choro fica na boca
  // triste, nas lágrimas, na cabeça caída e no gesto, diferente para cada uma (o.gesto: 0 as duas mãos nos olhos, 1 uma
  // mão enxugando o rosto e a outra no peito, 2 as mãos juntas no peito). modo 'ouve': as mãos juntas no peito, olhando
  // para ele.
  const GESTOS = [[[-30, -390], [30, -390]], [[-60, -354], [28, -238]], [[-16, -240], [16, -240]]];
  function mulherChora(o, t, i, modo = 'chora', extra = {}) {
    const g = o.gesto ?? 0, ouve = modo === 'ouve', M = ouve ? [[-22 - 4 * g, -226], [22 - 4 * g, -226]] : GESTOS[g];
    const solu = ouve ? 0 : Math.max(0, Math.sin(t * 5.2 + i * 1.7)); // o soluço: o corpo dá um tranco e a cabeça cai
    const f = { look: ouve ? [0.7, 0.05] : [0.1, 0.8], blink: ouve ? piscar(t, i * 0.9 + 0.2) : g === 1 ? 0.6 : 0, open: 0, curve: ouve ? -0.45 : -0.75, mw: 18, ...extra };
    const oo = { ...o, c: MULHER_J(i), t, tilt: (o.tilt || 0) + (ouve ? 3 : g === 2 ? 9 : 4) + solu * 3, bob: (o.bob || 0) - solu * 5 };
    const L = fig({ ...oo, face: f, armL: { to: M[0], hand: 'mitt', front: true }, armR: { to: M[1], hand: 'mitt', front: true } });
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + naCabeca(oo, lagrimas(t, f.look, i * 0.37)) + L.bracoL + L.bracoR;
  }

  // ---------------------------------------------------------------- 37. "Then he had Jesus flogged..."
  // Uma parede de pedra com a luz batendo; na parede, só a sombra do soldado erguendo o chicote e descendo em "flogged".
  // Ninguém apanhando à vista.
  function scAcoite(t) {
    let s = muro(-400, -300, 2320, 1500, { base: '#B49C80', line: '#8A7460' }, 57, 120) + `<rect x="-400" y="-300" width="2720" height="1800" fill="#2A1612" opacity="0.3"/>`;
    s += brilho(760, 420, 900, 0.5) + `<rect x="1380" y="-300" width="240" height="1800" fill="#000" opacity="0.28" transform="skewX(-10)"/>`;
    const a1 = T.lash;
    const mao = kf2(t, [[K0, [70, -200]], [a1 - 0.45, [190, -330]], [a1 - 0.14, [180, -470], EZ.over], [a1, [270, -170], EZ.snap], [a1 + 0.25, [250, -170]], [T.entrega, [215, -260]]]);
    const lag = t < a1 - 0.12 ? 0 : t < a1 ? -1.3 * prog(t, a1 - 0.12, a1) : -1.3 + 1.6 * EZ.snap(prog(t, a1, a1 + 0.25));
    const chicote = (x, y, fa) => { const a = fa + 0.4 + lag, b = a + 0.5; return `<path d="M ${f1(x)} ${f1(y)} Q ${f1(x + Math.cos(a) * 170)} ${f1(y + Math.sin(a) * 170)} ${f1(x + Math.cos(b) * 380)} ${f1(y + Math.sin(b) * 380)}" fill="none" stroke="#000" stroke-width="14" stroke-linecap="round"/>`; };
    const L = fig({ x: 520, y: 1040, s: 1.15, c: SOLDADO(0), t, noShadow: true, lean: -2, armR: { to: mao, hand: 'fist', prop: chicote }, armL: { to: [-100, -150], hand: 'fist' } });
    s += `<g opacity="0.62" transform="translate(150 0) skewX(-8)"><g filter="url(#plSil)">${L.tudo}</g></g>`;
    const [ax, ay] = tremor(t, a1, 14, 0.35);
    const z = 1.04 + 0.1 * prog(t, K0, T.entrega) + (t > a1 ? 0.05 * EZ.snap(prog(t, a1, a1 + 0.1)) : 0);
    const flash = Math.max(0, 1 - Math.abs(t - a1) / 0.06);
    return out(PL_DEFS + V(s, 960, 520, z, ax, ay) + (flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(0.22 * flash)}"/>` : ''), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 37. "...and handed him over to be crucified."
  // O estrado do Pretório: Pilatos abre a mão para o lado de Jesus (entregando) e, em "crucified", vira o rosto; um
  // soldado puxa a corda e leva Jesus para o escuro da porta (Mateus 27:27). A câmera vai de Pilatos para a porta.
  const PORTA_PRET = 'M 810 620 L 810 330 Q 810 250 960 250 Q 1110 250 1110 330 L 1110 620 Z';
  function scEntrega(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const vai = E.inOut(prog(t, T.over - 0.1, T.tranca)), vira = E.inOut(prog(t, T.cruc, T.cruc + 0.45));
    const sS = lerp(0.62, 0.56, vai), sJ = lerp(0.62, 0.57, vai);
    const SX = lerp(880, 960, vai), JX = lerp(1080, 1010, vai), y = lerp(PRET.ESTRADO, PRET.ESTRADO - 10, vai);
    const hm = [150, -186], andar = vai > 0.02 && vai < 0.98 ? t * 7 : null;
    // primeiro quem está mais para dentro (o soldado), depois Jesus
    s += fig({ x: SX, y, s: sS, c: SOLDADO(1), t, walk: andar, flip: true, face: { look: [0.6, 0.1], blink: piscar(t, 3) }, armL: { to: [-hm[0], hm[1]], hand: 'fist' } }).tudo;
    s += jesusPreso({ x: JX, y, s: sJ, c: JESUS, t, walk: andar == null ? null : andar + 1.4, ponta: [(SX + hm[0] * sS - JX) / sJ, hm[1]],
      face: calmo(t, 1.4, { look: [-0.4, 0.55] }) }).tudo;
    const idD = 'b4Pd' + (UID++);
    if (vai > 0.01) s += `<clipPath id="${idD}"><path d="${PORTA_PRET}"/></clipPath><rect x="700" y="200" width="520" height="440" fill="#1E1412" opacity="${r3(0.85 * vai)}" clip-path="url(#${idD})"/>`;
    // Pilatos: a mão direita (de quem vê) abre para o lado de Jesus em "handed"; depois ele vira o rosto
    const mR = kf2(t, [[T.entrega, [100, -150]], [T.handed - 0.05, [150, -200]], [T.handed + 0.35, [236, -226], EZ.over], [T.cruc, [232, -220]], [T.cruc + 0.5, [118, -160]]]);
    s += fig({ x: 600, y: PRET.ESTRADO, s: 0.64, c: PILATOS, t, bob: Math.sin(t * 2.2) * 2, tilt: -4 * vira, hx: -6 * vira,
      face: { look: [lerp(0.8, -0.9, vira), lerp(0.4, 0.55, vira)], lid: 0.45 * vira, blink: piscar(t, 0.4), brow: [[-0.35, 0.3], [-0.35, 0.3]], curve: -0.3, mw: 22 },
      armR: { to: mR, hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    const p = E.inOut(prog(t, T.handed - 0.1, T.cruc + 0.2));
    return out(V(s, lerp(700, 880, p), lerp(420, 440, p), lerp(1.75, 1.5, p) + 0.05 * prog(t, T.cruc, T.tranca)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 38. a coroa de espinhos
  // De perto: as mãos de um soldado trançam o ramo (o anel vai se fechando); corte para Jesus em plano médio, calmo, e
  // a coroa descendo das mãos do soldado até a cabeça em "head".
  function scTranca(t) {
    let s = patio(t, { tx: 1500, esc: 0.5 }) + `<rect x="-800" y="-700" width="3520" height="2600" fill="#000" opacity="0.25"/>`;
    const k = 0.25 + 0.75 * E.inOut(prog(t, T.tranca + 0.1, T.coroa - 0.25));
    const gira = (t - T.tranca) * 0.5, c = SOLDADO(0);
    const tw = (sd) => Math.sin(t * 5 + (sd > 0 ? PI : 0)) * 16; // as mãos torcem o ramo, uma de cada vez
    s += G(960, 520, 1, ramo(t, k, 300, 96, -PI * 0.15 + gira * 0.3));
    s += antebraco(240, 1200, 680 + tw(-1), 540 + tw(-1) * 0.6, 92, c) + antebraco(1680, 1200, 1240 - tw(1), 520 + tw(1) * 0.6, 92, c);
    const z = 1.08 + 0.16 * E.inOut(prog(t, T.tranca, T.coroa)), rot = Math.sin(t * 0.8) * 1.5;
    return out(`<g transform="rotate(${f1(rot)} 960 540)">${V(s, 960, 560, z)}</g>`, { vig: 1.5 });
  }
  const PJ = { x: 880, y: 1240, s: 1.3 };
  function scCoroa(t) {
    let s = patio(t, { tx: 1450, esc: 0.42 });
    const hx = PJ.x, hy = PJ.y - 398 * PJ.s, chega = E.inOut(prog(t, T.coroa + 0.05, T.cab + 0.1)), assentou = t >= T.cab + 0.1;
    s += fig({ ...PJ, c: JESUS, t, face: calmo(t, 1.3, { espinhos: assentou, look: [0.05, 0.7] }) }).tudo;
    if (!assentou) s += G(hx, hy + lerp(-220, 0, chega), PJ.s, coroaEspinhos());
    // as mãos do soldado descem com a coroa (vêm de cima, de fora do quadro) e soltam
    const solta = E.inOut(prog(t, T.cab + 0.15, T.cab + 0.7)), dy = lerp(-220, 0, chega) - 320 * solta;
    const yM = hy - 64 * PJ.s + dy, c = SOLDADO(1);
    s += antebraco(hx - 330, -400, hx - 140 * PJ.s, yM - 6, 74, c) + antebraco(hx + 340, -400, hx + 140 * PJ.s, yM - 6, 74, c);
    const z = 1.36 + 0.1 * E.inOut(prog(t, T.coroa, T.capa)), [sx, sy] = tremor(t, T.cab + 0.1, 5, 0.25);
    return out(V(s, 900, 760, z, sx, sy), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 39. o manto escarlate, o bastão e "Hail, King of the Jews!"
  // O manto cai nos ombros de cima para baixo enquanto um soldado põe a mão no ombro dele, de deboche.
  function scCapa(t) {
    let s = patio(t, { tx: 1560, esc: 0.4 });
    const P = { x: 980, y: 1180, s: 1.1 }, k = E.inOut(prog(t, T.scarlet, T.him + 0.2));
    const sh = [P.x - 84 * P.s, P.y - 292 * P.s];
    const S = { x: 560, y: 1180, s: 1.05 };
    const alvo = [(sh[0] - S.x) / S.s + 10, (sh[1] - S.y) / S.s - 8];
    const mS = kf2(t, [[T.capa, [106, -140]], [T.capa + 0.35, [150, -250]], [T.capa + 0.75, alvo, EZ.over]]);
    s += fig({ ...S, c: SOLDADO(0), t, lean: 4, face: { look: [0.8, 0.1], eyes: 'feliz', smirk: 0.7, curve: 0.3, open: 0, brow: [[0.3, 0.3], [-0.2, 0.5]] }, armR: { to: mS, hand: 'open' }, armL: { to: [-104, -140] } }).tudo;
    // a capa: a mesma figura com e sem ela; a capa aparece de cima para baixo, como se caísse nos ombros
    const id = 'b4Cp' + (UID++), yR = lerp(P.y - 330 * P.s, P.y + 40, k);
    const face = calmo(t, 2.2, { look: [0.1, 0.65], espinhos: true });
    const L0 = fig({ ...P, c: JESUS, t, face }), L1 = fig({ ...P, c: JE, t, face, cloakWind: 0.08 * (1 - k) });
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + yR)}"/></clipPath>`;
    const aba = G(P.x, P.y, P.s, [-1, 1].map((sd) => `<path d="M ${sd * 100} -334 Q ${sd * 122} -250 ${sd * 84} -150 L ${sd * 52} -156 Q ${sd * 70} -250 ${sd * 40} -334 Z" fill="${JE.cloak}" ${stk(5.5)}/>`).join(''));
    s += clip + L1.sombra + L0.tras + `<g clip-path="url(#${id})">${L1.tras}</g>` + L1.pes + L1.corpo + `<g clip-path="url(#${id})">${aba}</g>` + L1.bracoL + L1.bracoR + L1.cabeca;
    const z = lerp(1.4, 1.2, E.inOut(prog(t, T.capa, T.canico))), [sx, sy] = tremor(t, T.scarlet + 0.15, 4, 0.3);
    return out(V(s, 860, 760, z, sx, sy), { vig: 1.4 });
  }
  // O bastão: o braço de um soldado entra pela esquerda com a vara e a põe na mão direita dele (a da esquerda de quem
  // vê, Mateus 27:29); o braço sai. A câmera desce do rosto calmo para a mão.
  const PB = { x: 1060, y: 1330, s: 1.3 }, MAO_B = [-118, -214], ROT_B = -12;
  function scBastao(t) {
    let s = patio(t, { tx: 1640, esc: 0.42 });
    const pega = E.inOut(prog(t, T.canico + 0.05, T.staff + 0.3)), sai = E.inOut(prog(t, T.staff + 0.5, T.hand + 0.4));
    const segura = pega > 0.97;
    // a mão dele sobe um pouco para receber
    const mJ = [MAO_B[0] - 10 * (1 - pega), MAO_B[1] + 36 * (1 - pega)];
    const mw = [PB.x + mJ[0] * PB.s, PB.y + mJ[1] * PB.s]; // a mão dele no cenário
    const ks = PB.s * 0.82, ra = ROT_B * PI / 180;
    // onde o soldado segura a vara: no alto dela (ponto (0, -150) da vara), longe do rosto dele
    const pto = (vx, vy) => [vx + 150 * ks * Math.sin(ra), vy - 150 * ks * Math.cos(ra)];
    const vx = lerp(mw[0] - 430, mw[0], pega), vy = lerp(mw[1] - 70, mw[1], pega);
    if (!segura) s += bastao(vx, vy, ROT_B, ks); // atrás da mão dele, como quando ele já segura
    s += fig({ ...PB, c: JE, t, face: calmo(t, 0.8, { espinhos: true, look: [-0.15, 0.75] }),
      armL: { to: mJ, hand: 'fist', front: true, prop: segura ? (x, y) => bastao(x, y, ROT_B, 0.82) : null, propBack: true }, armR: { to: [102, -130] } }).tudo;
    const c = SOLDADO(2);
    if (!segura) {
      // a vara chega da esquerda, um pouco do alto, na mão do soldado, e desce até a mão dele
      const [gx, gy] = pto(vx, vy);
      s += antebraco(gx - 620, gy + 24, gx, gy, 76, c);
    } else if (sai < 0.98) {
      // o soldado solta e recolhe o braço para a esquerda
      const [gx, gy] = pto(mw[0], mw[1]), ax = gx - 520 * sai, ay = gy - 30 * sai;
      s += antebraco(ax - 620, ay + 24, ax, ay, 76, c);
    }
    const p = E.inOut(prog(t, T.canico, T.ajoelha));
    return out(V(s, lerp(1010, 960, p), lerp(910, 940, p), lerp(1.16, 1.26, p)), { vig: 1.4 });
  }
  // De joelhos: os dois soldados se ajoelham diante dele em "knelt down" e o da esquerda fala "Hail, King of the Jews!"
  // com o braço erguido para o alto (a saudação de deboche); o outro ri. Jesus em pé no meio, calmo, de manto, coroa e bastão.
  function scAjoelham(t) {
    let s = patio(t, { tx: 960, esc: 0.36 });
    const kn = E.inOut(prog(t, T.knelt - 0.05, T.down + 0.15)), fala = falaEntre(t, T.hail, fim(39));
    s += fig({ x: 960, y: 1150, s: 1.0, c: JE, t, face: calmo(t, 0.9, { espinhos: true, look: [0, 0.7] }),
      armL: { to: MAO_B, hand: 'fist', front: true, prop: (x, y) => bastao(x, y, ROT_B, 0.82), propBack: true }, armR: { to: [102, -130] } }).tudo;
    [[520, 0, false, 1], [1400, 2, true, 0]].forEach(([x, i, fl, fala1]) => {
      // a mão erguida para o alto (longe dele); a outra fechada no peito
      const ab = EZ.over(prog(t, T.hail - (fala1 ? 0.25 : 0.05), T.hail + (fala1 ? 0.15 : 0.4)));
      const mF = kf2(ab, [[0, [108, -150]], [0.5, [176, -250]], [1, [150, -446]]]);
      const L = ajoelha({ x, s: 1.0, c: SOLDADO(i), t, flip: fl, lean: (fl ? -1 : 1) * 8 * kn,
        face: { look: [0.8, -0.3], eyes: fala1 ? null : 'feliz', open: fala1 ? Math.max(fala, 0.1 * kn) : riso(t, i, 0.6 * kn), curve: 0.45, smirk: fala1 ? 0.5 : 0, mw: 25, brow: [[-0.2, 0.5], [-0.2, 0.5]], blink: 0 },
        armR: { to: mF, hand: 'open' }, armL: { to: [-24, -224], hand: 'fist', front: true } }, 1150, kn);
      s += L.tudo;
    });
    const snap = t < T.hail ? 0 : EZ.snap(prog(t, T.hail, T.hail + 0.2));
    const z = 1.04 + 0.04 * prog(t, T.ajoelha, T.hail) + 0.1 * snap + 0.03 * prog(t, T.hail, T.riem);
    return out(V(s, lerp(960, 860, snap), lerp(760, 720, snap), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 40. "It was mockery."
  // Dois soldados rindo de perto; Jesus fora de foco atrás, entre eles, parado.
  function scRiem(t) {
    let s = patio(t, { tx: 1200, esc: 0.42 });
    s += desfoca(fig({ x: 990, y: 1110, s: 0.92, c: JE, t, face: calmo(t, 0.5, { espinhos: true }) }).tudo, 'jzBlur7');
    s += fig({ x: 1360, y: 1380, s: 1.65, c: SOLDADO(2), t, flip: true, noShadow: true, tilt: -5 + Math.sin(t * 10) * 2, bob: -Math.abs(Math.sin(t * 9 + 1)) * 8,
      face: { look: [0.2, 0.1], eyes: 'feliz', open: clamp(riso(t, 3, 1)), curve: 0.5, mw: 26, brow: [[0.2, 0.4], [0.2, 0.4]] }, armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
    s += fig({ x: 640, y: 1400, s: 1.8, c: SOLDADO(0), t, noShadow: true, tilt: 6 + Math.sin(t * 11) * 2, bob: -Math.abs(Math.sin(t * 9)) * 8,
      face: { look: [0.6, 0.1], eyes: 'feliz', open: clamp(riso(t, 1, 1)), curve: 0.5, mw: 27, brow: [[0.25, 0.4], [0.25, 0.4]] }, armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
    const sn = EZ.snap(prog(t, T.riem, T.riem + 0.18)), z = 1.0 + 0.05 * sn + 0.04 * prog(t, T.riem, T.sem);
    return out(V(s, 980, 600, z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 41. "But without knowing it, they were using the very title..."
  // O soldado de joelhos, de perto, ainda com o braço erguido e o riso parado; a câmera passa dele para Jesus, calmo,
  // e a cena perde a cor devagar.
  function scSemSaber(t) {
    let s = patio(t, { tx: 1300, esc: 0.45 });
    const p = E.inOut(prog(t, T.sem + 0.3, T.title - 0.1));
    s += fig({ x: 1220, y: 1250, s: 1.05, c: JE, t, face: calmo(t, 1.7, { espinhos: true, look: [-0.2, 0.6], lid: 0.2 }),
      armL: { to: MAO_B, hand: 'fist', front: true, prop: (x, y) => bastao(x, y, ROT_B, 0.82), propBack: true }, armR: { to: [102, -130] } }).tudo;
    s += ajoelha({ x: 520, s: 1.6, c: SOLDADO(0), t, lean: 8, face: { look: [0.9, -0.5], curve: 0.4, smirk: 0.4, mw: 25, brow: [[-0.2, 0.5], [-0.2, 0.5]], blink: piscar(t, 1.1) },
      armR: { to: [150, -446], hand: 'open' }, armL: { to: [-24, -224], hand: 'fist', front: true } }, 1460, 1).tudo;
    s += tinta('#8C8AA0', 0.25 * p);
    return out(V(s, lerp(600, 1160, p), lerp(990, 870, p), lerp(1.22, 1.14, p)), { vig: 1.3 + 0.3 * p });
  }
  // A placa das três escritas (João 19:19-20) desce e é pregada no alto da madeira da cruz em "nailed" (o baque e um
  // tremor; os pregos são as cabeças nos cantos, sem martelo); em "cross", as três linhas acendem uma por uma e a câmera
  // se afasta. Ninguém na cruz: é o que ainda vai acontecer.
  function scPlaca(t) {
    const B = { x: 960, y: 2080, s: 3 };
    let s = `<rect x="-900" y="-700" width="3720" height="2600" fill="url(#jzSkyDay)"/>` + brilho(1380, 120, 700, 0.7, 'jzGlowW');
    s += cloud(((200 + t * 10) % 3000) - 600, 120, 1.3, '#FFFFFF', '#E3E7EE') + cloud(((1500 + t * 7) % 3000) - 600, 560, 0.9, '#FFFFFF', '#E3E7EE');
    s += G(B.x, B.y, B.s, cruzMadeira({ alta: true }));
    const desce = EZ.over(prog(t, T.title + 0.05, T.nailed)), bateu = t >= T.nailed;
    const luz = [0, 1, 2].map((i) => E.inOut(prog(t, T.cross - 0.3 + i * 0.28, T.cross + i * 0.28 + 0.1)));
    const py = B.y - 566 * B.s - lerp(520, 0, desce);
    s += G(B.x, py, 0.2 * B.s, placaTres(t, [1, 1, 1], luz), bateu ? 0 : lerp(-6, 0, desce));
    const [sx, sy] = tremor(t, T.nailed, 14, 0.35), afasta = E.inOut(prog(t, T.cross - 0.2, T.sai));
    const z = lerp(1.25, 0.86, afasta) + (bateu ? 0.05 * EZ.snap(prog(t, T.nailed, T.nailed + 0.1)) * (1 - prog(t, T.nailed + 0.1, T.nailed + 0.6)) : 0);
    return out(V(s, 960, lerp(400, 560, afasta), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 42. "Jesus went out carrying his own cross."
  // A porta da cidade: Jesus sai do escuro do arco com a cruz no ombro, devagar, com um soldado na frente; a câmera
  // acompanha e aproxima.
  const YE = 960; // chão da estrada (pés de quem anda no meio da estrada)
  function scSai(t) {
    let s = estrada(t);
    const u = t - T.sai, jx = PORTA_X + 40 + u * 70, sJ = 0.74;
    const k = E.inOut(prog(t, T.sai, T.sai + 1.2)), jy = lerp(905, YE, k);
    // o soldado na frente (já fora) e Jesus saindo do arco
    s += fig({ x: jx + 430, y: YE, s: 0.76, c: SOLDADO(1), t, walk: t * 6 + 1.5, face: { look: [0.7, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    const o = { x: jx, y: jy, s: lerp(0.66, sJ, k), c: JESUS, t, walk: t * 4.2, lean: 4, face: jesusCaminho(t, 2.1) };
    s += carrega(o) + sombraPorta(k);
    const p = E.inOut(prog(t, T.sai, T.chega));
    return out(V(s, lerp(640, jx + 60, p), lerp(640, 690, p), lerp(1.2, 1.42, p)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 43. Simão (Marcos 15:21; Lucas 23:26)
  // O campo: Simão vem pela estrada, da direita (do campo para a cidade); a procissão vem da esquerda. Em "forced", o
  // soldado da frente estica o braço e o segura pelo ombro; Simão para, assustado, e olha a cruz.
  function scSimaoChega(t) {
    let s = estrada(t);
    const u = t - T.chega, uF = T.forced - T.chega, para = E.out(prog(t, T.forced - 0.4, T.forced + 0.2));
    const jx = 690 + Math.min(u, uF) * 50 + Math.max(0, u - uF) * 8, andaJ = t < T.forced + 0.2 ? t * 4.2 : null;
    const sxS = lerp(1960, 1440, E.out(prog(t, T.chega, T.forced + 0.1))), andaS = t < T.forced ? t * 7 : null;
    // o soldado vai na frente de Jesus e, em "forced", dá dois passos até Simão
    const passo = E.inOut(prog(t, T.forced - 0.5, T.forced + 0.15)), solX = lerp(jx + 330, sxS - 196, passo);
    // a mão dele estica até o ombro de Simão (o ombro do lado do soldado)
    const alvo = [(sxS - 84 * 0.76 - solX) / 0.76 + 4, -284];
    const mS = kf2(t, [[T.forced - 0.35, [110, -150]], [T.forced - 0.1, [170, -240]], [T.forced + 0.2, alvo, EZ.over], [T.pega, alvo]]);
    s += carrega({ x: jx, y: YE, s: 0.74, c: JESUS, t, walk: andaJ, lean: 4, face: jesusCaminho(t, 2.4) });
    const andaSol = passo > 0.02 && passo < 0.98 ? t * 7 + 1.5 : t < T.forced - 0.5 ? t * 6 + 1.5 : null;
    s += fig({ x: solX, y: YE, s: 0.76, c: SOLDADO(1), t, walk: andaSol, lean: 4 * para,
      face: { look: [0.8, 0], blink: piscar(t, 3), brow: [[0.6, 0.1], [0.6, 0.1]], open: 0.25 * (prog(t, T.forced, T.forced + 0.1) - prog(t, T.forced + 0.6, T.forced + 0.8)), mw: 22 },
      armR: { to: mS, hand: 'open' }, armL: { to: [-104, -150] } }).tudo;
    const susto = E.out(prog(t, T.forced + 0.05, T.forced + 0.35)), olha = E.inOut(prog(t, T.man + 0.2, T.man + 0.8));
    s += fig({ x: sxS, y: YE, s: 0.76, c: SIMAO, t, walk: andaS, flip: true, lean: -4 * susto,
      face: { look: [lerp(0.5, 0.9, olha), lerp(0, 0.2, olha)], wide: 0.45 * susto, blink: susto > 0.3 ? 0 : piscar(t, 1.6), brow: [[-0.2, 0.2 + 0.5 * susto], [-0.2, 0.2 + 0.5 * susto]], curve: -0.15, mw: 20 },
      armL: { to: [-102, -130] }, armR: { to: [lerp(108, 96, susto), lerp(-150, -190, susto)] } }).tudo;
    const p = E.inOut(prog(t, T.chega, T.forced + 0.3));
    return out(V(s, lerp(1200, 1170, p), lerp(640, 690, p), lerp(1.0, 1.3, p)), { vig: 1.15 });
  }
  // A cruz passa do ombro de Jesus para o de Simão, atrás dele (Lucas 23:26: "to carry behind Jesus"), em "to carry the
  // cross of Jesus"; o soldado espera à direita. A câmera aproxima de Simão.
  function scSimaoPega(t) {
    let s = estrada(t);
    const pega = E.inOut(prog(t, T.pega + 0.1, T.carry)), k = E.inOut(prog(t, T.carry - 0.05, T.jesus43 + 0.3));
    const solta = E.inOut(prog(t, T.carry + 0.1, T.carry + 0.55));
    // Jesus atrás (mais longe), Simão na frente, entrando por baixo da trave
    const J = { x: 1210, y: YE - 15, s: 0.76, c: JESUS, t, lean: lerp(4, 1, solta), face: jesusCaminho(t, 2.6, { look: [lerp(0.45, -0.6, solta), lerp(0.35, 0.3, solta)], lid: lerp(0.25, 0, solta), brow: [[-0.35, 0.2], [-0.35, 0.2]], curve: -0.15, mw: 20 }) };
    const S = { x: 960, y: YE + 25, s: 0.82, c: SIMAO, t, lean: lerp(0, 4, k),
      face: { look: [0.6, lerp(-0.1, -0.3, pega)], blink: piscar(t, 1.6), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.2, mw: 20 } };
    s += fig({ x: 1580, y: YE - 20, s: 0.74, c: SOLDADO(1), t, flip: true, face: { look: [0.7, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    // a cruz: o mesmo desenho, levado do ombro dele ao de Simão (sobe um pouco no meio), atrás dos dois
    const C = { x: lerp(J.x, S.x, k), y: lerp(J.y, S.y, k), s: lerp(J.s, S.s, k), lean: lerp(J.lean, S.lean, k), bob: -40 * Math.sin(PI * k) };
    const naCruz = (o, d) => doMundo(o, aMundo(C, naTrave(d)));
    // as mãos dos dois seguem a trave enquanto seguram; as de Jesus soltam e descem
    const cj = camadas({ ...J, semCruz: true, maos: [naCruz(J, -315), naCruz(J, 100)] }, 1 - solta);
    const cs = camadas({ ...S, semCruz: true, maos: [naCruz(S, lerp(-330, -315, k)), naCruz(S, lerp(-200, 100, k))] }, pega);
    s += cs.sombra + cj.sombra + noBoneco(C, cruzOmbro()) + cj.corpo + cj.maos + cs.corpo + cs.maos;
    const p = E.inOut(prog(t, T.pega, T.perto));
    return out(V(s, lerp(1100, 1010, p), lerp(670, 650, p), lerp(1.22, 1.4, p)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 44. "His name was Simon, from Cyrene."
  // Simão de perto, andando com a cruz no ombro, sério, olhando para a frente (para Jesus); a câmera acompanha e aproxima.
  function scSimaoPerto(t) {
    const u = t - T.perto, x = 840 + u * 34;
    let s = `<g transform="translate(${f1(-u * 40)} 0)">${desfoca(estrada(t), 'jzBlur7')}</g>`;
    s += carrega({ x, y: 1300, s: 1.4, c: SIMAO, t, walk: t * 4.4, lean: 4,
      face: { look: [0.55, -0.05], blink: piscar(t, 1.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: -0.25, mw: 20, lid: 0.12 } });
    const p = E.inOut(prog(t, T.perto, T.rolo));
    return out(V(s, x + lerp(60, 20, p), lerp(890, 860, p), lerp(1.0, 1.12, p)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 45-46. "Mark even gives the names of his sons..."
  // O rolo de Marcos na mesa, à luz de lamparina; "Alexander" e "Rufus" se escrevem na hora em que a voz fala (Marcos
  // 15:21: "the father of Alexander and Rufus"); depois os dois nomes de perto, acesos.
  function nomesMarcos(t, o = {}) {
    let g = '';
    const linha = (y, w) => `<path d="M ${-w / 2} ${y} l ${w} 0" stroke="#B8A27A" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`;
    g += linha(-78, 210) + linha(-46, 170) + linha(152, 200) + linha(184, 150);
    [['Alexandre', 8, T.alex], ['Rufo', 96, T.rufus]].forEach(([nome, y, tw], i) => {
      const k = E.inOut(prog(t, tw, tw + 0.5)), id = 'b4Nm' + (UID++), L = clamp(o.luz != null ? o.luz : prog(t, tw + 0.4, tw + 0.9));
      if (k <= 0.01) { g += linha(y - 14, 180 - i * 60); return; }
      if (L > 0.01) g += `<ellipse cx="0" cy="${y - 14}" rx="${f1(140 - i * 40)}" ry="34" fill="#FFE2A0" opacity="${r3(0.7 * L)}" filter="url(#jzBlur7)"/>`;
      g += `<clipPath id="${id}"><rect x="-140" y="${y - 70}" width="${f1(280 * k)}" height="100"/></clipPath>`;
      g += `<text x="0" y="${y}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="46" fill="#3A2A1C" clip-path="url(#${id})">${nome}</text>`;
      if (L > 0.01) g += `<path d="M ${f1(-(100 - i * 40) * L)} ${y + 14} L ${f1((100 - i * 40) * L)} ${y + 14}" stroke="#C9952E" stroke-width="6" stroke-linecap="round"/>`;
    });
    return g;
  }
  function scRolo(t) {
    let s = fundoMesa(t, 1);
    s += lamparina(1560, 790, 1.0, t);
    const k = pp(t, T.rolo, 0.5), hl = 0.6 * prog(t, T.alex, T.rufus + 0.4);
    s += rolo(900, ROLO.y, k * 1.25, 'Marcos', nomesMarcos(t), { cheio: 1, abre: E.out(prog(t, T.rolo + 0.1, T.rolo + 0.7)), hl });
    const p = E.inOut(prog(t, T.rolo + 0.4, T.rufus + 0.4));
    return out(V(s, lerp(1000, 900, p), lerp(500, 520, p), lerp(1.0, 1.3, p)), { vig: 1.3 });
  }
  function scNomes(t) {
    let s = fundoMesa(t, 1.1);
    s += rolo(900, ROLO.y, 1.25, 'Marcos', nomesMarcos(t, { luz: 1 }), { cheio: 1, hl: 0.6 });
    const p = E.inOut(prog(t, T.nomes, T.seguem)), rot = lerp(-3, 2, p);
    return out(`<g transform="rotate(${f1(rot)} 960 540)">${V(s, lerp(860, 940, p), lerp(560, 600, p), lerp(2.3, 2.05, p))}</g>`, { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 47. "A great number of people followed Jesus..."
  // A estrada de longe: o soldado na frente, Jesus, Simão com a cruz atrás dele e a multidão saindo da porta da cidade
  // atrás deles; a câmera se afasta para mostrar quanta gente.
  function procissao(t, o = {}) {
    const u = t - (o.t0 ?? T.seguem), dx = u * 34;
    let s = '';
    // a multidão: figurantes saindo da porta e enchendo a estrada atrás
    s += `<g transform="translate(${f1(dx)} 0)">` + multidao(t, { x0: PORTA_X - 260, x1: PORTA_X + 520, y0: 920, y1: 1000, fileiras: 3, n: 7, s0: 0.56, s1: 0.7,
      c: (i) => (i % 3 === 1 ? MULHER_J(i) : POVO(i)), seed: 47, pula: 6, olhar: 0.5 }) + '</g>';
    s += sombraPorta(0.55);
    const jx = 1260 + dx;
    s += carrega({ x: jx - 330, y: YE + 6, s: 0.74, c: SIMAO, t, walk: t * 4.4 + 0.8, lean: 4, face: { look: [0.6, -0.05], blink: piscar(t, 1.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: -0.25, mw: 20 } });
    s += fig({ x: jx, y: YE, s: 0.74, c: JESUS, t, walk: t * 4.2, face: jesusCaminho(t, 2.4) }).tudo;
    s += fig({ x: jx + 320, y: YE - 6, s: 0.76, c: SOLDADO(1), t, walk: t * 6 + 1.5, face: { look: [0.7, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    return s;
  }
  function scSeguem(t) {
    const s = estrada(t) + procissao(t);
    const p = E.inOut(prog(t, T.seguem + 0.2, T.mulheres - 0.1));
    return out(V(s, lerp(1180, 900, p), lerp(650, 620, p), lerp(1.45, 0.96, p)), { vig: 1.15 });
  }
  // As mulheres de perto, andando devagar, chorando com as mãos no rosto; a câmera passa por elas.
  function scMulheres(t) {
    const u = t - T.mulheres;
    let s = desfoca(estrada(t) + `<g transform="translate(${f1(u * 30)} 0)">${multidao(t, { x0: -200, x1: 2100, y0: 930, y1: 980, fileiras: 2, n: 9, s0: 0.6, s1: 0.68, c: POVO, seed: 48, pula: 5, olhar: 0.6 })}</g>`, 'jzBlur7');
    [[540, 1300, 1.22, 0, 1], [960, 1330, 1.28, 1, 0], [1390, 1290, 1.18, 3, 2]].forEach(([x, y, k, i, g]) => {
      s += mulherChora({ x: x + u * 26, y, s: k, walk: t * 3.6 + i, gesto: g }, t, i);
    });
    const p = E.inOut(prog(t, T.mulheres, T.vira));
    return out(V(s, lerp(1260, 760, p), lerp(720, 700, p), lerp(1.16, 1.22, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 48. "Jesus turned to them and said..."
  // Jesus para e se vira para trás, para as mulheres (que vêm à esquerda); Simão com a cruz entre eles. A câmera começa
  // aberta, com todos, e aproxima dele enquanto ele se vira.
  // o rosto dele falando com elas: sereno, um pouco triste, sem expressão forte
  const sereno = (t, fala, o = {}) => ({ espinhos: true, look: [-0.55, 0.3], open: fala, lid: 0, blink: piscar(t, 2.4), brow: [[-0.35, 0.2], [-0.35, 0.2]], curve: -0.15, mw: 20, ...o });
  function scVira(t) {
    let s = estrada(t);
    const vira = E.inOut(prog(t, T.turned - 0.1, T.turned + 0.45)), anda = t < T.turned ? t * 4.2 : null, u = Math.min(t, T.turned) - T.vira;
    const jx = 1300 + u * 30;
    s += carrega({ x: 930 + u * 30, y: YE - 26, s: 0.7, c: SIMAO, t, walk: t < T.turned + 0.2 ? t * 4.4 + 0.8 : null, lean: 4,
      face: { look: [lerp(0.6, 0.3, vira), -0.05], blink: piscar(t, 1.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: -0.25, mw: 20 } });
    s += fig({ x: jx, y: YE, s: 0.8, c: JESUS, t, walk: anda, tilt: -3 * vira, hx: -8 * vira,
      face: jesusCaminho(t, 2.4, sereno(t, 0, { look: [lerp(0.45, -0.55, vira), lerp(0.35, 0.3, vira)], lid: lerp(0.35, 0, vira) })) }).tudo;
    [[300, 1110, 0.92, 0, 1], [560, 1130, 0.95, 1, 0], [780, 1100, 0.9, 3, 2]].forEach(([x, y, k, i, g]) => {
      const olha = g === 0 ? {} : { look: [lerp(0.15, 0.7, vira), lerp(0.75, 0.05, vira)] }; // a que cobre os olhos continua chorando
      s += mulherChora({ x, y, s: k, gesto: g, walk: t < T.turned + 0.3 ? t * 3.6 + i : null }, t, i, 'chora', olha);
    });
    const p = E.inOut(prog(t, T.vira, T.daughters));
    return out(V(s, lerp(900, 1120, p), lerp(700, 680, p), lerp(1.06, 1.3, p)), { vig: 1.15 });
  }
  // Jesus fala, de plano médio, com a mão aberta baixa para o lado delas (fora do quadro, à esquerda). A câmera aproxima
  // devagar.
  function scFala(t) {
    let s = desfoca(estrada(t), 'jzBlur3');
    const fala = falaEntre(t, T.daughters, fim(48)), ab = E.inOut(prog(t, T.daughters - 0.2, T.daughters + 0.5));
    s += fig({ x: 1160, y: 1080, s: 1.2, c: JESUS, t, tilt: -3,
      face: sereno(t, fala), armL: { to: [lerp(-102, -176, ab), lerp(-130, -150, ab)], hand: 'open' }, armR: { to: [102, -130] } }).tudo;
    const p = E.inOut(prog(t, T.daughters, T.but));
    return out(V(s, lerp(1000, 1080, p), lerp(660, 680, p), lerp(1.0, 1.14, p)), { vig: 1.2 });
  }
  // As duas coisas juntas: as mulheres à esquerda olham para ele, duas com as mãos no peito e uma ainda chorando; Jesus
  // à direita, falando. A câmera aproxima dele e delas até o fim do bloco.
  function scFalaJuntos(t) {
    let s = estrada(t);
    const fala = falaEntre(t, T.daughters, fim(48));
    s += fig({ x: 1300, y: 1010, s: 0.9, c: JESUS, t, tilt: -3,
      face: sereno(t, fala), armL: { to: [-176, -150], hand: 'open' }, armR: { to: [102, -130] } }).tudo;
    [[480, 1080, 0.95, 0, 'ouve', 2], [760, 1110, 1.0, 1, 'chora', 1], [980, 1070, 0.9, 3, 'ouve', 0]].forEach(([x, y, k, i, modo, g]) => {
      s += mulherChora({ x, y, s: k, gesto: g }, t, i, modo, modo === 'chora' ? { look: [0.7, 0.1], blink: 0 } : {});
    });
    const p = E.inOut(prog(t, T.but, K1));
    return out(V(s, lerp(900, 1000, p), lerp(720, 700, p), lerp(1.08, 1.32, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T.entrega, f: scAcoite, ref: 'Mateus 27:26', cut: true },
    { a: T.entrega, b: T.tranca, f: scEntrega, ref: null, cut: true },
    { a: T.tranca, b: T.coroa, f: scTranca, ref: 'João 19:2', cut: true },
    { a: T.coroa, b: T.capa, f: scCoroa, ref: null, cut: true },
    { a: T.capa, b: T.canico, f: scCapa, ref: 'Mateus 27:28-29', cut: true },
    { a: T.canico, b: T.ajoelha, f: scBastao, ref: null, cut: true },
    { a: T.ajoelha, b: T.riem, f: scAjoelham, ref: null, cut: true },
    { a: T.riem, b: T.sem, f: scRiem, ref: null, cut: true },
    { a: T.sem, b: T.title, f: scSemSaber, ref: null, cut: true },
    { a: T.title, b: T.sai, f: scPlaca, ref: 'João 19:19', cut: true },
    { a: T.sai, b: T.chega, f: scSai, ref: 'João 19:17', cut: true },
    { a: T.chega, b: T.pega, f: scSimaoChega, ref: 'Marcos 15:21', cut: true },
    { a: T.pega, b: T.perto, f: scSimaoPega, ref: null, cut: true },
    { a: T.perto, b: T.rolo, f: scSimaoPerto, ref: null, cut: true },
    { a: T.rolo, b: T.nomes, f: scRolo, ref: null, cut: true },
    { a: T.nomes, b: T.seguem, f: scNomes, ref: null, cut: true },
    { a: T.seguem, b: T.mulheres, f: scSeguem, ref: 'Lucas 23:27-28', cut: true },
    { a: T.mulheres, b: T.vira, f: scMulheres, ref: null, cut: true },
    { a: T.vira, b: T.daughters, f: scVira, ref: null, cut: true },
    { a: T.daughters, b: T.but, f: scFala, ref: null, cut: true },
    { a: T.but, b: K1, f: scFalaJuntos, ref: null, cut: true },
  ];
  const som = [
    [K0, 'tocha', 0.25, T.entrega - K0], [T.lash - 0.14, 'whoosh2', 0.25], [T.lash, 'chicote_a', 0.35],
    [T.entrega, 'multidao', 0.15, T.tranca - T.entrega], [T.over, 'passos_b', 0.3], [T.cruc + 0.6, 'porta', 0.25],
    [T.tranca, 'tocha', 0.3, T.capa - T.tranca], [T.tranca + 0.3, 'folhas', 0.35], [T.tranca + 1.4, 'folhas', 0.3], [T.cab + 0.1, 'baque', 0.25],
    [T.scarlet, 'pano', 0.5], [T.staff, 'whoosh2', 0.2], [T.staff + 0.3, 'agarra', 0.3],
    [T.knelt, 'pano', 0.35], [T.down, 'baque', 0.3], [T.hail + 0.2, 'multidao', 0.16, T.sem - T.hail - 0.2],
    [T.sem, 'whoosh2', 0.15], [T.title + 0.05, 'whoosh2', 0.3], [T.nailed, 'golpe', 0.5], [T.cross, 'sino_grave', 0.3],
    [T.sai, 'passos_terra', 0.35, T.chega - T.sai], [T.sai, 'brisa', 0.2, T.rolo - T.sai], [T.forced - 0.1, 'agarra', 0.4], [T.carry, 'pano', 0.3], [T.jesus43 + 0.25, 'baque', 0.35],
    [T.perto, 'passos_terra', 0.3, T.rolo - T.perto],
    [T.rolo + 0.1, 'pergaminho', 0.4], [T.alex, 'escrita', 0.35], [T.rufus, 'escrita', 0.35],
    [T.seguem, 'multidao', 0.28, T.vira - T.seguem], [T.seguem, 'passos_terra', 0.3, T.vira - T.seguem],
    [T.turned, 'pano', 0.25], [T.vira, 'brisa', 0.2, K1 - T.vira],
  ];
  return { cenas, som };
})();
