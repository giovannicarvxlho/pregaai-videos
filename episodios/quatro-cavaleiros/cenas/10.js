// Bloco 10: o sexto selo (Ap 6:12-17) e a grande multidão (Ap 7:9-14), parte 10 do roteiro, de LIMITES[9] a LIMITES[10].
// O cartão do 6º selo; o terremoto na planície (a cidade pequena ao fundo, o chão rachando); o sol que vira um disco
// preto com o contorno de luz; a lua que fica vermelha; as estrelas riscando o céu e a figueira no vento forte; o céu
// que se enrola como um rolo; os montes e a ilha saindo do lugar; a gente correndo para as cavernas; a fila dos reis,
// príncipes, generais, ricos, poderosos, escravos e livres; dentro da caverna, os braços para a rocha e, lá fora, a
// luz do trono; o Cordeiro na luz e os poderosos encolhidos; o rei com medo ("Quem poderá suportar?"); depois a virada:
// João vê a multidão de branco, de todas as nações, de pé diante do trono e do Cordeiro; o ancião explica; e o fecho
// em dois tempos (os reis escondidos no escuro, a multidão de pé na luz).
const BLOCO_10 = (() => {
  const K = 10, L = (j) => PARTS[K - 1] + j;
  // a n-ésima vez que a palavra aparece na frase (o pw só acha a primeira)
  const nth = (i, w, n = 2, d = 0) => {
    const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
    const nn = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = nn(w);
    let c = 0;
    if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nn(ws[k]) === alvo && ++c === n) return ts[k] + d - 0.04;
    return pw(i, w, d);
  };
  const T = {
    selo: pw(L(0), 'selo'),
    grande: pw(L(1), 'grande'), terremoto: pw(L(1), 'terremoto'),
    sol: pw(L(2), 'sol'), escuro: pw(L(2), 'escuro'), crina: pw(L(2), 'crina'), negra: pw(L(2), 'negra'),
    lua: pw(L(3), 'lua'), inteira: pw(L(3), 'inteira'), vermelha: pw(L(3), 'vermelha'), sangue: pw(L(3), 'sangue'),
    estrelas: pw(L(4), 'estrelas'), caem: pw(L(4), 'caem'), terra4: pw(L(4), 'terra'), figos: pw(L(4), 'figos'), caem2: nth(L(4), 'caem', 2),
    figueira: pw(L(4), 'figueira'), vento: pw(L(4), 'vento'), forte: pw(L(4), 'forte'),
    ceu: pw(L(5), 'céu'), enrola: pw(L(5), 'enrola'), pergaminho: pw(L(5), 'pergaminho'), montanhas: pw(L(5), 'montanhas'),
    ilhas: pw(L(5), 'ilhas'), saem: pw(L(5), 'saem'), lugar: pw(L(5), 'lugar'),
    aparece: pw(L(6), 'aparece'), gente: pw(L(6), 'gente'),
    reis: pw(L(7), 'reis'), principes: pw(L(7), 'príncipes'), generais: pw(L(7), 'generais'), ricos: pw(L(7), 'ricos'),
    poderosos: pw(L(7), 'poderosos'), escravos: pw(L(7), 'escravos'), livres: pw(L(7), 'livres'),
    todos: pw(L(8), 'todos'), escondem: pw(L(8), 'escondem'), cavernas: pw(L(8), 'cavernas'), gritam: pw(L(8), 'gritam'),
    caiam: pw(L(8), 'caiam'), nos: pw(L(8), 'nós'), da8: pw(L(8), 'da'), face: pw(L(8), 'face'), trono8: pw(L(8), 'trono'),
    ira: pw(L(8), 'ira'), cordeiro8: pw(L(8), 'cordeiro'),
    cordeiro9: pw(L(9), 'cordeiro'), homens: pw(L(9), 'homens'), poderosos9: pw(L(9), 'poderosos'), pedindo: pw(L(9), 'pedindo'),
    montanha9: pw(L(9), 'montanha'), esconder: pw(L(9), 'esconder'),
    perguntam: pw(L(10), 'perguntam'), quem: pw(L(10), 'quem'), suportar: pw(L(10), 'suportar'),
    joao: pw(L(11), 'joão'), ve: pw(L(11), 'vê'), uma: pw(L(11), 'uma'), multidao: pw(L(11), 'multidão'), ninguem: pw(L(11), 'ninguém'),
    contar: pw(L(11), 'contar'), de11: pw(L(11), 'de'), nacoes: pw(L(11), 'nações'), tribos: pw(L(11), 'tribos'), povos: pw(L(11), 'povos'),
    linguas: pw(L(11), 'línguas'), de2: nth(L(11), 'de', 2), trono11: pw(L(11), 'trono'), cordeiro11: pw(L(11), 'cordeiro'),
    vestes11: pw(L(11), 'vestes'), brancas: pw(L(11), 'brancas'),
    anciao: pw(L(12), 'ancião'), explica: pw(L(12), 'explica'), quem12: pw(L(12), 'quem'), os12: pw(L(12), 'os'), lavaram: pw(L(12), 'lavaram'),
    vestes12: pw(L(12), 'vestes'), branquearam: pw(L(12), 'branquearam'), cordeiro12: pw(L(12), 'cordeiro'),
    reis13: pw(L(13), 'reis'), escondem13: pw(L(13), 'escondem'), cordeiro13: pw(L(13), 'cordeiro'), essa: pw(L(13), 'essa'),
    multidao13: pw(L(13), 'multidão'), pe13: pw(L(13), 'pé'), frente: pw(L(13), 'frente'),
  };
  const C = [LIMITES[K - 1], T.grande, at(L(2)), at(L(3)), at(L(4)), T.figos, at(L(5)), T.montanhas, at(L(6)), at(L(7)),
    T.ricos, T.escravos, at(L(8)), T.gritam, T.da8, at(L(9)), T.homens, T.pedindo, at(L(10)), at(L(11)), T.uma, T.de11, T.de2,
    at(L(12)), T.os12, T.branquearam, at(L(13)), T.essa, LIMITES[K]];

  // ---------------------------------------------------------------- peças deste bloco
  const D10 = `<defs>
    <radialGradient id="qc10Rubro" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF5A3A" stop-opacity="0.75"/><stop offset="0.5" stop-color="#B0201A" stop-opacity="0.3"/><stop offset="1" stop-color="#6A0A0A" stop-opacity="0"/></radialGradient>
    <linearGradient id="qc10Vazio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05040A"/><stop offset="0.7" stop-color="#140E1E"/><stop offset="1" stop-color="#2A1624"/></linearGradient>
    <linearGradient id="qc10Rolo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1230"/><stop offset="0.35" stop-color="#3C4A88"/><stop offset="0.55" stop-color="#26305E"/><stop offset="1" stop-color="#080A1C"/></linearGradient>
    <linearGradient id="qc10Feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D0" stop-opacity="0.75"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></linearGradient>
    <linearGradient id="qc10Gloria" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E6"/><stop offset="0.5" stop-color="#FFE9B6"/><stop offset="1" stop-color="#F6D08C"/></linearGradient>
    <path id="qc10Folha" d="${suave([[0, 0], [-16, -10], [-46, -22], [-30, -38], [-50, -66], [-20, -62], [0, -92], [20, -62], [50, -66], [30, -38], [46, -22], [16, -10]], true)}"/>
  </defs>`;
  const Q = (s, o = {}) => QC(D10 + s, o);
  const HZ = 640; // horizonte da planície

  // céu da planície: k = 0 fim de tarde quente, k = 1 frio e escuro
  function ceuTerra(k) {
    const id = 'qc10c' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#C9774A', '#06070E', k)}"/><stop offset="0.62" stop-color="${mix('#EBA868', '#151A2C', k)}"/><stop offset="1" stop-color="${mix('#F6D49C', '#2E3248', k)}"/></linearGradient><rect x="-1000" y="-900" width="4000" height="${HZ + 1000}" fill="url(#${id})"/>`;
  }
  // estrelas fixas piscando; op 0 a 1
  function estrelas(t, n, seed, op, y1 = HZ) {
    if (op < 0.01) return '';
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) { const x = -900 + r() * 3800, y = -700 + r() * (y1 + 700), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2.5) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2 + r() * 2.4)}" fill="#F6F0DC" opacity="${r3(op * (0.3 + 0.6 * k * r()))}"/>`; }
    return s;
  }
  // o sol: k = 0 brilhante; k = 1 um disco preto com só o contorno de luz (Ap 6:12)
  function sol(x, y, r, k) {
    let s = OP(1 - k, `<circle cx="${x}" cy="${y}" r="${f1(r * 4.2)}" fill="url(#jzGlowW)" opacity="0.85"/>`);
    if (k > 0.04) s += `<g style="mix-blend-mode:screen" opacity="${r3(k)}"><circle cx="${x}" cy="${y}" r="${f1(r * 1.25)}" fill="none" stroke="#FFDDA0" stroke-width="${f1(r * 0.4)}" filter="url(#qcBlur)"/></g>`;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${mix('#FFF6D8', '#060508', k)}"/>`;
    if (k > 0.04) s += `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="none" stroke="#FFEBC0" stroke-width="5" opacity="${r3(k)}"/>`;
    return s;
  }
  // a lua cheia: k = 0 clara; k = 1 vermelha escura (Ap 6:12)
  function lua(x, y, r, k) {
    let s = OP(1 - k, `<circle cx="${x}" cy="${y}" r="${f1(r * 3.6)}" fill="url(#jzGlowW)" opacity="0.38"/>`);
    s += OP(k, `<circle cx="${x}" cy="${y}" r="${f1(r * 3.8)}" fill="url(#qc10Rubro)"/>`);
    const cor = mix('#F3EBD2', '#8E1C16', k), cr = mix('#E2D6B8', '#6A1210', k);
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}"/><circle cx="${f1(x - r * 0.32)}" cy="${f1(y - r * 0.2)}" r="${f1(r * 0.22)}" fill="${cr}" opacity="0.75"/><circle cx="${f1(x + r * 0.34)}" cy="${f1(y + r * 0.28)}" r="${f1(r * 0.16)}" fill="${cr}" opacity="0.7"/><circle cx="${f1(x + r * 0.1)}" cy="${f1(y - r * 0.48)}" r="${f1(r * 0.1)}" fill="${cr}" opacity="0.6"/>`;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${mix('#FFF8E8', '#FF7A5A', k)}" stroke-width="3" opacity="0.6"/>`;
    return s;
  }
  // a cordilheira do horizonte; dx: quanto ela saiu do lugar; rim: o contorno de luz em cima
  function montes(o = {}) {
    const dx = o.dx || 0, sk = o.sk || 0, P = [];
    for (let x = -1000; x <= 3000; x += 55) { const h = 150 + 90 * Math.sin(x * 0.004 + 1.3) + 60 * Math.sin(x * 0.011 + 0.4) + 26 * Math.sin(x * 0.031); P.push([x + dx + sk * (h / 300) * 60, HZ - Math.max(30, h)]); }
    const d = `M ${-1000 + dx} ${HZ + 60} ` + P.map(([x, y]) => `L ${f1(x)} ${f1(y)}`).join(' ') + ` L ${3000 + dx} ${HZ + 60} Z`;
    let s = `<path d="${d}" fill="${o.cor || '#6A5A6A'}" ${stk(5)}/>`;
    if ((o.rim || 0) > 0.01) s += `<path d="${P.map(([x, y], i) => `${i ? 'L' : 'M'} ${f1(x)} ${f1(y + 4)}`).join(' ')}" fill="none" stroke="${o.rimCor || '#E8B8A0'}" stroke-width="4" opacity="${r3(o.rim)}"/>`;
    for (let i = 0; i < 26; i++) { const x = -900 + i * 150 + dx, h = 40 + (i % 4) * 18; s += `<path d="M ${x} ${HZ - h} q 18 ${f1(h * 0.5)} 10 ${h}" fill="none" stroke="${shade(o.cor || '#6A5A6A', 0.75)}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`; }
    return s;
  }
  // a cidade antiga, pequena, base em (x, y); tr: quanto ela treme
  function cidade(x, y, s, t, tr = 0) {
    const casas = [[-150, 70, 60], [-90, 90, 46], [-30, 110, 70], [50, 80, 56], [110, 120, 50], [170, 70, 64]];
    let g = `<path d="M -220 0 L -220 -40 L 240 -40 L 240 0 Z" fill="#B49A78" ${stk(5)}/>`;
    casas.forEach(([cx, h, w], i) => {
      const j = tr * Math.sin(t * 40 + i * 2.1) * 4, ro = tr * Math.sin(t * 27 + i) * 2;
      g += `<g transform="translate(${f1(cx + j)} -40) rotate(${f1(ro)})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${['#D8C09A', '#C9AE86', '#E2CCA6'][i % 3]}" ${stk(5)}/><rect x="-8" y="${f1(-h * 0.6)}" width="16" height="20" fill="#5A4636"/></g>`;
    });
    g += `<g transform="translate(${f1(tr * Math.sin(t * 33) * 5)} -40) rotate(${f1(tr * Math.sin(t * 21) * 3)})"><rect x="-10" y="-190" width="44" height="190" fill="#CDB48C" ${stk(5)}/><path d="M -14 -190 L 12 -222 L 38 -190 Z" fill="#9A6A4A" ${stk(5)}/></g>`;
    return G(x, y, s, g);
  }
  // a ilha no mar, base em (x, y)
  const ilha = (x, y, s, cor = '#5A5A4A') => G(x, y, s, `<path d="M -180 0 C -140 -40 -70 -86 -10 -82 C 50 -80 110 -40 190 0 Z" fill="${cor}" ${stk(5)}/><path d="M -60 -60 q 20 20 10 50 M 40 -60 q 10 20 30 40" fill="none" stroke="${shade(cor, 0.75)}" stroke-width="4" stroke-linecap="round"/><path d="M -200 4 Q 0 14 210 4" fill="none" stroke="#C8D4E8" stroke-width="4" opacity="0.5"/>`);
  // a planície com o mar à direita: chão, mar, ilha; o.racha (0 a 1): o chão abrindo; o.ilhaDx; o.cores
  function planicie(t, o = {}) {
    const ch = o.chao || '#9A8460', mar = o.mar || '#3A5070';
    let s = `<rect x="1100" y="${HZ - 2}" width="1900" height="320" fill="${mar}"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M ${1300 + i * 260 + Math.sin(t + i) * 20} ${HZ + 30 + (i % 3) * 30} l 90 0" stroke="#C8D4E8" stroke-width="3" opacity="0.4" stroke-linecap="round"/>`;
    s += ilha(2200 + (o.ilhaDx || 0), HZ + 70 + (o.ilhaDy || 0), 1, o.ilhaCor);
    s += `<path d="M -1000 ${HZ} L 1250 ${HZ} C 1400 ${HZ + 60} 1600 ${HZ + 140} 1900 ${HZ + 165} L 3000 ${HZ + 180} L 3000 1700 L -1000 1700 Z" fill="${ch}" ${stk(5)}/>`;
    s += `<path d="M -1000 ${HZ + 120} C -200 ${HZ + 90} 600 ${HZ + 140} 1500 ${HZ + 230}" fill="none" stroke="${shade(ch, 0.85)}" stroke-width="5" opacity="0.6"/>`;
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const x = -800 + r() * 2600, y = HZ + 60 + r() * 600; s += `<path d="M ${f1(x)} ${f1(y)} l -8 -18 M ${f1(x + 8)} ${f1(y)} l 2 -22 M ${f1(x + 16)} ${f1(y)} l 10 -16" stroke="${shade(ch, 0.7)}" stroke-width="4" stroke-linecap="round"/>`; }
    s += pedra(-260, HZ + 420, 260, 110, shade(ch, 0.8), 4) + pedra(1500, HZ + 520, 300, 120, shade(ch, 0.78), 8);
    const k = o.racha || 0;
    if (k > 0.01) {
      const rr = rng(19), pts = [];
      for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([lerp(1150, 640, u) + (rr() - 0.5) * 70 * (1 - u * 0.6), lerp(1500, HZ + 30, Math.pow(u, 0.7))]); }
      const n = Math.max(2, Math.ceil(k * pts.length)), P = pts.slice(0, n), w = (i) => lerp(40, 4, i / 12) * clamp(k * 1.4);
      const esq = P.map(([x, y], i) => [x - w(i), y]), dir = P.map(([x, y], i) => [x + w(i), y]).reverse();
      s += `<path d="${M_(esq.concat(dir))} Z" fill="#150C10" ${stk(4)}/>`;
      s += `<path d="${M_(dir)}" fill="none" stroke="${shade(ch, 1.25)}" stroke-width="4" opacity="0.7"/>`;
    }
    return s;
  }
  // poeira subindo do chão (no tremor)
  function poeira(t, t0, op, seed = 3, y = HZ + 40, cr = 1) {
    if (op < 0.01) return '';
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < 12; i++) { const x = -600 + r() * 2900, dt = Math.max(0, t - t0 - r() * 0.4), rad = (40 + dt * 160 + r() * 40) * cr; s += puff(x, y + r() * 120 - dt * 60, rad, op * clamp(dt * 3) * (0.55 - 0.2 * clamp(dt / 2)), t, i, '#B49A80'); }
    return s;
  }

  // ---------------------------------------------------------------- 0. o cartão do 6º selo
  // "Aí vem o sexto selo." O selo racha em "selo"; o nome entra enquanto a voz diz "Um grande".
  function scCartao(t) { return seloCartao(t, T.selo - 0.3, 6, 'O GRANDE TERREMOTO'); }

  // ---------------------------------------------------------------- 1. o grande terremoto
  // A planície ao fim da tarde, os montes e a cidade pequena ao fundo; o chão começa a tremer em "grande" e em
  // "terremoto" a câmera sacode forte, a cidade balança, a poeira sobe e o chão racha na direção da cidade.
  function scTerremoto(t) {
    const t0 = C[1], tr = clamp(prog(t, t0, T.terremoto)) * 0.4 + (t > T.terremoto ? 1 : 0) * (1 - 0.5 * prog(t, T.terremoto, C[2] + 0.4));
    let s = ceuTerra(0.25) + sol(1500, 230, 62, 0) + montes({ cor: '#8A6A6A' }) + cidade(640, HZ + 18, 0.9, t, tr);
    s += planicie(t, { racha: E.out(prog(t, T.terremoto - 0.05, T.terremoto + 0.7)) });
    s += poeira(t, T.terremoto, 1, 3) + poeira(t, T.terremoto + 0.2, 0.8, 9, HZ + 300);
    const [ax, ay] = tremor(t, T.terremoto, 34, 0.9), lx = Math.sin(t * 61) * 4 * clamp(prog(t, t0, T.terremoto)), ly = Math.cos(t * 53) * 3 * clamp(prog(t, t0, T.terremoto));
    const z = lerp(1.0, 1.08, E.inOut(prog(t, t0, C[2]))) + empurra(t, T.terremoto, 0.06);
    return Q(olhar(s, 900, lerp(600, 640, prog(t, t0, C[2])), z, ax + lx, ay + ly), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 2. o sol escuro como tecido de crina negra
  // A câmera sobe da planície até o sol; em "escuro" o disco escurece até virar preto, com só o contorno de luz, e o
  // céu esfria; a câmera aproxima do disco.
  function scSol(t) {
    const t0 = C[2], k = E.inOut(prog(t, T.escuro - 0.15, T.negra + 0.35));
    let s = ceuTerra(0.25 + 0.75 * k) + estrelas(t, 70, 5, 0.6 * k) + sol(1300, 260, 90, k) + montes({ cor: mix('#8A6A6A', '#3A3444', k) }) + cidade(640, HZ + 18, 0.9, t, 0);
    s += planicie(t, { racha: 1, chao: mix('#9A8460', '#4A4450', k) });
    s += tinta('#2A3050', 0.5 * k);
    const [cx, cy, z] = cmv(t, t0, T.escuro + 0.3, [960, 520, 1.0], [1260, 330, 1.45]);
    return Q(olhar(s, cx, cy, z + 0.25 * E.inOut(prog(t, T.escuro + 0.3, C[3]))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 3. a lua inteira fica vermelha
  // Noite fria: a lua cheia grande sobre os montes; em "vermelha" ela fica vermelha escura e a terra embaixo pega o
  // tom; empurrão na palavra.
  function scLua(t) {
    const t0 = C[3], k = E.inOut(prog(t, T.vermelha - 0.25, T.vermelha + 0.7));
    let s = ceuTerra(1) + estrelas(t, 120, 6, 0.8) + sol(-600, -600, 1, 1) + lua(820, 300, 120, k);
    s += `<g>${montes({ cor: '#3A3444', rim: 0.4, rimCor: mix('#C8D0E8', '#E05A40', k) })}${cidade(640, HZ + 18, 0.9, t, 0)}${planicie(t, { racha: 1, chao: '#4A4450' })}${tinta('#7A2A2A', 0.45 * k)}</g>`;
    const z = lerp(1.15, 1.35, E.inOut(prog(t, t0, C[4]))) + empurra(t, T.vermelha, 0.06);
    return Q(olhar(s, lerp(920, 860, prog(t, t0, C[4])), lerp(430, 360, prog(t, t0, C[4])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4a. as estrelas caem sobre a terra
  // O céu estrelado com a lua vermelha; em "caem" as estrelas riscam o céu e descem até o horizonte; a câmera desce
  // junto com elas.
  const QUEDA = Array.from({ length: 18 }, (_, i) => { const r = rng(400 + i * 7); return { x: -100 + r() * 2300, y: -250 + r() * 520, t0: 0.1 + r() * 1.3 + (i % 3) * 0.25, v: 0.8 + r() * 0.6, a: -0.4 + r() * 0.3, r: 4 + r() * 4 }; });
  function scEstrelas(t) {
    const t0 = C[4], tc = T.caem - 0.15;
    let s = ceuTerra(1) + estrelas(t, 120, 7, 1 - 0.6 * prog(t, tc, C[5])) + lua(820, 250, 90, 1);
    let rs = '';
    QUEDA.forEach((q) => {
      const ts = tc + q.t0 - 0.1, dt = t - ts;
      if (dt <= 0) { rs += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="${f1(q.r * 0.8)}" fill="#FFF8E0"/>${brilho(q.x, q.y, q.r * 5, 0.4, 'jzGlowW')}`; return; }
      const dist = 260 * dt * q.v + 900 * dt * dt * q.v, ux = Math.sin(q.a), uy = Math.cos(q.a);
      let x = q.x + ux * dist, y = q.y + uy * dist;
      const chega = (HZ - 10 - q.y) / uy;
      if (dist >= chega) { const tb = dt - (Math.sqrt(260 * 260 * q.v * q.v + 4 * 900 * q.v * chega) - 260 * q.v) / (2 * 900 * q.v), fl = 1 - clamp(tb / 0.5); x = q.x + ux * chega; y = HZ - 10; if (fl > 0) rs += brilho(x, y, 90 * fl + 20, 0.8 * fl, 'jzGlowW'); return; }
      const len = Math.min(dist, 60 + 420 * dt), x0 = x - ux * len, y0 = y - uy * len;
      rs += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFE6B0" stroke-width="${f1(q.r * 2.6)}" stroke-linecap="round" opacity="0.25"/><line x1="${f1(x0 + ux * len * 0.4)}" y1="${f1(y0 + uy * len * 0.4)}" x2="${f1(x)}" y2="${f1(y)}" stroke="#FFF8E8" stroke-width="${f1(q.r * 1.1)}" stroke-linecap="round" opacity="0.9"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(q.r * 1.3)}" fill="#FFFFFF"/>`;
    });
    s += `<g style="mix-blend-mode:screen">${rs}</g>`;
    s += montes({ cor: '#3A3444', rim: 0.35, rimCor: '#E05A40' }) + cidade(640, HZ + 18, 0.9, t, 0) + planicie(t, { racha: 1, chao: '#4A4450' }) + tinta('#7A2A2A', 0.3);
    const [cx, cy, z] = cmv(t, tc, tc + 2.2, [960, 300, 1.12], [960, 470, 1.0]);
    return Q(olhar(s, cx, cy, z - 0.04 * prog(t, t0, tc)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 4b. como figos verdes caem da figueira
  // Corte em "figos": uma figueira num morro, no vento forte; os galhos balançam, as folhas viram e os figos verdes se
  // soltam e caem; a câmera acompanha a queda e afasta com o tranco do vento em "vento forte".
  const FIGOS = Array.from({ length: 16 }, (_, i) => { const r = rng(900 + i * 5); const a = r() * 2 * PI, d = Math.sqrt(r()); return { x: Math.cos(a) * 250 * d, y: -380 + Math.sin(a) * 120 * d + 40, cai: i < 12 ? 0.05 + i * 0.17 + r() * 0.1 : 99, rot: r() * 6 }; });
  const FOLHAS = Array.from({ length: 38 }, (_, i) => { const r = rng(1300 + i * 3); const a = r() * 2 * PI, d = Math.sqrt(r()); return { x: Math.cos(a) * 290 * d, y: -390 + Math.sin(a) * 150 * d, s: 0.8 + r() * 0.5, rot: -60 + r() * 120, cor: ['#3E6E36', '#4E8040', '#355E2E', '#5A8E46'][i % 4], ph: r() * 6, voa: i % 5 === 0 }; });
  function figueira(t, x, y, s, vt) {
    const sw = vt * (3 + 2.5 * Math.sin(t * 5.3)) + Math.sin(t * 2) * 1.2;
    let g = `<path d="M -26 0 C -20 -80 -34 -160 -16 -250 L 14 -250 C 6 -170 24 -90 28 0 Z" fill="#6A4E3A" ${stk(6)}/>`;
    g += `<path d="M -6 -230 C -60 -280 -120 -300 -190 -330 M 4 -240 C 60 -300 130 -320 200 -340 M 0 -250 C -6 -320 10 -380 -10 -440" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M -6 -230 C -60 -280 -120 -300 -190 -330 M 4 -240 C 60 -300 130 -320 200 -340 M 0 -250 C -6 -320 10 -380 -10 -440" fill="none" stroke="#6A4E3A" stroke-width="12" stroke-linecap="round"/>`;
    let folhas = '';
    FOLHAS.forEach((f, i) => {
      let fx = f.x, fy = f.y, rot = f.rot + vt * 18 * Math.sin(t * 9 + f.ph), op = 1;
      if (f.voa && t > T.vento) { const d = t - T.vento; fx += 700 * d; fy += -120 * d + 300 * d * d; rot += 400 * d; op = 1 - clamp(d / 1.2); }
      folhas += OP(op, `<use href="#qc10Folha" transform="translate(${f1(fx)} ${f1(fy)}) rotate(${f1(rot)}) scale(${r3(f.s)})" fill="${f.cor}" ${stk(4)}/>`);
    });
    let presos = '';
    FIGOS.forEach((f) => { if (t < T.figos + f.cai) presos += `<ellipse cx="${f1(f.x + Math.sin(t * 8 + f.rot) * 4 * vt)}" cy="${f1(f.y)}" rx="14" ry="17" fill="#8DB24E" ${stk(4)}/>`; });
    return G(x, y, s, g + `<g transform="rotate(${f1(sw)} 0 -250)">${folhas}${presos}</g>`);
  }
  function figosCaindo(t, x, y, s, chao) {
    let g = '';
    FIGOS.forEach((f) => {
      const ts = T.figos + f.cai, d = t - ts;
      if (d <= 0) return;
      let fx = x + f.x * s + 220 * d, fy = y + f.y * s + 0.5 * 2600 * d * d, rot = f.rot * 50 + d * 500;
      if (fy > chao) { fy = chao; fx = x + f.x * s + 220 * Math.sqrt((2 * (chao - y - f.y * s)) / 2600) + 30; rot = f.rot * 50; }
      g += `<ellipse cx="${f1(fx)}" cy="${f1(fy - 14 * s)}" rx="${f1(14 * s)}" ry="${f1(17 * s)}" fill="#8DB24E" ${stk(4 * s)} transform="rotate(${f1(rot)} ${f1(fx)} ${f1(fy - 14 * s)})"/>`;
    });
    return g;
  }
  function scFigueira(t) {
    const t0 = C[5], vt = 0.6 + 0.8 * clamp(prog(t, T.vento - 0.2, T.forte + 0.2));
    let s = ceuTerra(0.92) + estrelas(t, 60, 8, 0.4) + `<rect x="-1000" y="${HZ - 2}" width="4000" height="600" fill="#2E3248"/>` + montes({ cor: '#34303E' });
    s += `<path d="M -1000 860 C -300 800 500 760 960 770 C 1400 780 2200 820 3000 860 L 3000 1700 L -1000 1700 Z" fill="#4E5A3E" ${stk(6)}/>`;
    s += figueira(t, 960, 790, 1.15, vt) + figosCaindo(t, 960, 790, 1.15, 800);
    s += vento(t, { n: 9, op: 0.18 + 0.25 * clamp(prog(t, T.vento - 0.2, T.forte)), y0: 0, y1: 900, ang: 8, sp: 1700, cor: '#E6EEF8', seed: 23 });
    s += tinta('#3A3A5A', 0.3);
    const [cx, cy, z] = cmv(t, t0, T.caem2 + 0.6, [960, 330, 1.45], [1060, 600, 1.3]);
    const [sx, sy] = tremor(t, T.forte, 10, 0.6);
    const zz = z - 0.28 * E.inOut(prog(t, T.vento - 0.1, C[6] + 0.3));
    return Q(olhar(s, lerp(cx, 1000, prog(t, T.vento, C[6])), lerp(cy, 520, E.inOut(prog(t, T.vento, C[6]))), zz, sx, sy), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 5a. o céu se enrola como um pergaminho
  // O céu estrelado (com a lua vermelha) se enrola de cima para baixo: um rolo azul-escuro desce e atrás dele fica o
  // vazio; a câmera desce junto.
  function scRolo(t) {
    const t0 = C[6], k = E.inOut(prog(t, T.ceu + 0.1, T.pergaminho + 0.55)), ry = lerp(-480, HZ - 150, k), rr = lerp(34, 110, k);
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Vazio)"/>`;
    const cl = 'qc10Cl' + (UID++);
    s += `<clipPath id="${cl}"><rect x="-1000" y="${f1(ry)}" width="4000" height="2000"/></clipPath><g clip-path="url(#${cl})">${ceuTerra(1)}${estrelas(t, 140, 9, 1)}${lua(820, 250, 90, 1)}</g>`;
    s += montes({ cor: '#3A3444', rim: 0.35, rimCor: '#E05A40' }) + cidade(640, HZ + 18, 0.9, t, 0) + planicie(t, { racha: 1, chao: '#4A4450' }) + tinta('#7A2A2A', 0.25);
    // o rolo
    let rolo = `<rect x="-1000" y="${f1(ry - rr)}" width="4000" height="${f1(rr * 2)}" rx="${f1(rr)}" fill="url(#qc10Rolo)" ${stk(7)}/>`;
    for (let i = 1; i < 4; i++) rolo += `<path d="M -1000 ${f1(ry - rr + (rr * 2 * i) / 4)} L 3000 ${f1(ry - rr + (rr * 2 * i) / 4)}" stroke="#6A78B8" stroke-width="3" opacity="0.35"/>`;
    const r = rng(31);
    for (let i = 0; i < 40; i++) { const x = -900 + r() * 3800, ph = r() * 6 + t * 7, yy = ry + Math.sin(ph) * rr * 0.85; if (Math.cos(ph) > 0) rolo += `<circle cx="${f1(x)}" cy="${f1(yy)}" r="${f1(1.5 + r() * 2)}" fill="#F6F0DC" opacity="${r3(0.7 * Math.cos(ph))}"/>`; }
    rolo += `<path d="M -1000 ${f1(ry + rr + 4)} L 3000 ${f1(ry + rr + 4)}" stroke="#000" stroke-width="16" opacity="0.35"/>`;
    s += k > 0.001 ? rolo : '';
    const cy = lerp(260, 470, E.inOut(prog(t, T.ceu, T.pergaminho + 0.6))), z = lerp(1.1, 0.98, prog(t, t0, C[7]));
    return Q(olhar(s, 960, cy, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5b. montanhas e ilhas saem do lugar
  // Sem céu, só o vazio. Em "montanhas" a cordilheira inteira escorrega de lado, com tremor e poeira; em "ilhas" a
  // câmera corre para o mar e a ilha desliza para longe.
  function scMontes(t) {
    const t0 = C[7], km = E.inOut(prog(t, T.montanhas, T.montanhas + 1.3)), ki = E.inOut(prog(t, T.ilhas, T.lugar + 0.3));
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Vazio)"/>`;
    s += `<ellipse cx="960" cy="${HZ}" rx="2400" ry="220" fill="#5A2A3A" opacity="0.35" filter="url(#qcBlur)"/>`;
    s += montes({ cor: '#4A3E52', rim: 0.6, rimCor: '#E8A0A0', dx: -320 * km, sk: Math.sin(km * PI) * 0.6 });
    s += poeira(t, T.montanhas, 0.45, 5, HZ - 30, 0.4);
    s += cidade(640, HZ + 18, 0.9, t, 0.6 * (1 - km * 0.5)) + planicie(t, { racha: 1, chao: '#3E3846', ilhaDx: 520 * ki, ilhaDy: -10 * Math.sin(ki * PI), ilhaCor: '#4A4A42', mar: '#26304A' });
    const [ax, ay] = tremor(t, T.montanhas, 24, 1.0), [bx, by] = tremor(t, T.saem, 18, 0.8), lx = Math.sin(t * 57) * 3, ly = Math.cos(t * 49) * 3;
    const [cx, cy, z] = cmv(t, T.ilhas - 0.25, T.ilhas + 0.35, [700, 470, 1.22], [2150, 640, 1.38], EZ.snap);
    return Q(olhar(s, cx + 60 * ki, cy, z, ax + bx + lx, ay + by + ly), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 6. e aí aparece gente
  // No escuro, a encosta de pedra com as bocas das cavernas; em "gente" aparecem as silhuetas correndo para elas.
  const BOCAS = [[430, 560, 120, 140], [1010, 500, 140, 160], [1560, 590, 110, 130]];
  const CORRE = Array.from({ length: 8 }, (_, i) => { const r = rng(700 + i * 11), b = BOCAS[i % 3]; return { de: i % 2 ? 2400 + r() * 300 : -500 - r() * 300, para: b[0] + (r() - 0.5) * 60, by: b[1] + b[3] * 0.6, t0: -0.5 + i * 0.2 + r() * 0.15, s: 0.4 + r() * 0.06, c: POVO(i * 3 + 1) }; });
  function encosta(t) {
    let s = `<path d="M -1000 ${HZ + 140} C -400 300 200 140 900 120 C 1500 110 2200 240 3000 420 L 3000 1700 L -1000 1700 Z" fill="#3A3240" ${stk(7)}/>`;
    s += `<path d="M -400 500 q 80 -40 160 -20 M 700 260 q 70 -30 150 -10 M 1700 330 q 90 -10 170 30 M 200 720 q 60 -30 140 0" fill="none" stroke="#5A4E62" stroke-width="6" stroke-linecap="round"/>`;
    BOCAS.forEach(([x, y, rx, ry], i) => { s += `<path d="${suave([[x - rx, y + ry * 0.6], [x - rx * 0.95, y - ry * 0.2], [x - rx * 0.5, y - ry * 0.85], [x + rx * 0.1, y - ry], [x + rx * 0.7, y - ry * 0.7], [x + rx, y], [x + rx * 0.9, y + ry * 0.6]], true)}" fill="#07050A" ${stk(7)}/>`; });
    s += `<path d="M -1000 860 C -300 820 600 830 1300 850 C 1900 870 2400 860 3000 840 L 3000 1700 L -1000 1700 Z" fill="#2A2430" ${stk(6)}/>`;
    return s;
  }
  function scGente(t) {
    const t0 = C[8], ta = T.aparece;
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Vazio)"/><ellipse cx="960" cy="200" rx="1600" ry="200" fill="#6A2A3A" opacity="0.3" filter="url(#qcBlur)"/>`;
    s += encosta(t);
    let g = '';
    CORRE.forEach((c, i) => {
      const ts = ta + c.t0, p = prog(t, ts, ts + 1.6);
      if (t < ts || p >= 1) return;
      const x = lerp(c.de, c.para, E.inOut(Math.min(1, p * 1.25))), sobe = clamp((p - 0.7) / 0.3), y = lerp(860, c.by, E.inOut(sobe)), sc = c.s * (1 - 0.35 * sobe);
      g += OP(1 - clamp((p - 0.85) / 0.15), fig({ x, y, s: sc, c: c.c, t, walk: t * 15 + i, flip: c.de > c.para, noShadow: true, face: { look: [c.de > c.para ? -0.6 : 0.6, -0.2], wide: 0.3 } }).tudo);
    });
    s += sil(g, { op: 1, rim: 'pnRimF', dx: 4, dy: -3 });
    s += tinta('#2A2440', 0.25);
    const z = lerp(1.0, 1.16, E.inOut(prog(t, t0, C[9]))) + empurra(t, T.gente, 0.04);
    return Q(olhar(s, lerp(960, 1000, prog(t, t0, C[9])), lerp(560, 600, prog(t, t0, C[9])), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 7. a fila: reis, príncipes, generais, ricos, poderosos, escravos e livres
  // Uma fila de figuras andando para a esquerda, para as cavernas, no escuro; a câmera corre de lado e para em cada uma
  // na palavra dela. No fim, o escravo e o livre lado a lado, e a câmera afasta e mostra todos indo para o mesmo lugar.
  const REI = { skin: '#C08A5C', hair: '#3A2A22', hairType: 'short', beard: true, beardLen: 18, robe: '#7A2436', sash: '#E0B84A', trim: '#E0B84A', shoe: '#3A2A1E', costume: 'rei', crown: true };
  const PRINCIPE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'cloth', cloth: '#3A5AA0', band: '#E0B84A', robe: '#2E4C8E', sash: '#E0B84A', trim: '#E0B84A', shoe: '#3A2A1E', costume: 'rei' };
  const GENERAL = { skin: '#A86B3C', hair: '#241A14', hairType: 'short', beard: true, beardLen: 8, robe: '#6A3A2A', sash: '#3A2A1E', shoe: '#2A2018', costume: 'guerreiro', helmet: true };
  const RICO = { skin: '#E0AC69', hair: '#5A4636', hairType: 'cloth', cloth: '#F2E6C8', band: '#E0B84A', beard: true, beardLen: 12, robe: '#5A2E6A', sash: '#E0B84A', trim: '#E0B84A', shoe: '#3A2A1E', costume: 'rainha', earrings: true };
  const PODEROSO = { skin: '#B98256', hair: '#8A8278', browCol: '#6A645C', hairType: 'short', robe: '#E8E0CC', toga: '#F4EEE0', listra: '#8E2F45', shoe: '#3A2A1E', costume: 'romano' };
  const ESCRAVO = { skin: '#8D5524', hair: '#1E1612', hairType: 'short', robe: '#8A7A62', sash: '#5A4A3A', shoe: '#8D5524', bare: true };
  const LIVRE = { skin: '#C68B59', hair: '#3A2A22', hairType: 'cloth', cloth: '#D8C3A0', band: '#6E5A3A', beard: true, beardLen: 10, robe: '#6E7444', sash: '#8A5A33', shoe: '#4A3222' };
  const FILA = [['rei', REI, 1000], ['principe', PRINCIPE, 1550], ['general', GENERAL, 2100], ['rico', RICO, 2650], ['poderoso', PODEROSO, 3200], ['escravo', ESCRAVO, 3700], ['livre', LIVRE, 3960]];
  const XF = Object.fromEntries(FILA.map(([n, , x]) => [n, x]));
  function fundoFila(t) {
    let s = `<rect x="-2000" y="-1400" width="7600" height="3600" fill="url(#qc10Vazio)"/><ellipse cx="1800" cy="300" rx="3000" ry="260" fill="#5A2A3A" opacity="0.3" filter="url(#qcBlur)"/>`;
    s += `<path d="M -2000 720 L -1200 380 L -700 300 L -200 360 L 300 460 L 700 560 L 1300 600 C 2400 610 3600 600 5600 590 L 5600 1800 L -2000 1800 Z" fill="#2E2836" ${stk(6)}/>`;
    s += [[-900, 520, 110], [-380, 470, 100], [180, 560, 95]].map(([x, y, r]) => `<path d="${suave([[x - r, y + r * 0.6], [x - r, y - r * 0.3], [x - r * 0.3, y - r], [x + r * 0.5, y - r * 0.8], [x + r, y], [x + r * 0.9, y + r * 0.6]], true)}" fill="#050307" ${stk(6)}/>`).join('');
    s += `<path d="M -2000 900 C 0 880 2000 900 5600 890 L 5600 1800 L -2000 1800 Z" fill="#24202A"/>`;
    return s;
  }
  function fila(t, t0, so) {
    let s = '';
    FILA.forEach(([n, c, x0], i) => {
      if (so && !so.includes(n)) return;
      const x = x0 - 28 * (t - t0) - (n === 'livre' ? 0 : 0), medo = 0.3 + 0.2 * Math.sin(t * 2 + i);
      s += fig({ x, y: 940, s: 0.8, c, t, walk: t * 6.5 + i * 1.3, flip: true, bob: 0,
        face: { look: [-0.55, -0.35], wide: medo, brow: [[-0.5, 0.4], [-0.5, 0.4]], blink: piscar(t, i + 2), curve: -0.2 } }).tudo;
    });
    return s;
  }
  function luzFila(s) { return s + tinta('#5A5478', 0.32) + `<g style="mix-blend-mode:screen"><ellipse cx="2400" cy="560" rx="2600" ry="500" fill="#4A4A7A" opacity="0.15"/></g>`; }
  function scFila1(t) {
    const t0 = C[9];
    let s = luzFila(fundoFila(t) + fila(t, C[9]));
    const cx = kf(t, [[t0, XF.rei - 260], [T.reis + 0.1, XF.rei - 40, EZ.snap], [T.principes - 0.1, XF.rei - 10], [T.principes + 0.2, XF.principe - 40, EZ.snap], [T.generais - 0.1, XF.principe - 10], [T.generais + 0.2, XF.general - 40, EZ.snap], [C[10], XF.general - 20]]) - 28 * (t - C[9]);
    const z = 1.32 + empurra(t, T.reis, 0.04) + empurra(t, T.principes, 0.04) + empurra(t, T.generais, 0.04);
    return Q(olhar(s, cx, 600, z), { vig: 1.15 });
  }
  function scFila2(t) {
    const t0 = C[10];
    let s = luzFila(fundoFila(t) + fila(t, C[9]));
    const cx = kf(t, [[t0, XF.rico - 120], [T.ricos + 0.15, XF.rico - 40, EZ.snap], [T.poderosos - 0.1, XF.rico - 10], [T.poderosos + 0.2, XF.poderoso - 40, EZ.snap], [C[11], XF.poderoso - 20]]) - 28 * (t - C[9]);
    const z = 1.45 + empurra(t, T.ricos, 0.04) + empurra(t, T.poderosos, 0.04);
    return Q(olhar(s, cx, 640, z), { vig: 1.15 });
  }
  function scFila3(t) {
    const t0 = C[11], k = E.inOut(prog(t, T.livres - 0.1, C[12] + 0.2));
    let s = luzFila(fundoFila(t) + fila(t, C[9]));
    const meio = (XF.escravo + XF.livre) / 2 - 28 * (t - C[9]);
    const [cx, cy, z] = [lerp(meio, 2050, k), lerp(620, 520, k), lerp(1.45, 0.52, k)];
    return Q(olhar(s, cx, cy, z + empurra(t, T.escravos, 0.04)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 8. dentro da caverna
  // A boca da caverna recortada na rocha (fill evenodd); lá fora, o vazio escuro e uma luz (o.luz) em (o.lx, o.ly).
  // a boca em arco: o chão reto em fy = my + 0.72 ry, a abóbada irregular por cima
  function boca(mx, my, rx, ry, seed = 3) {
    const r = rng(seed), fy = my + ry * 0.72, P = [[mx - rx, fy]];
    for (let i = 1; i < 12; i++) { const a = PI + (i / 12) * PI; P.push([mx + Math.cos(a) * rx * (0.9 + 0.16 * r()), fy + Math.sin(a) * ry * 1.6 * (0.86 + 0.16 * r())]); }
    P.push([mx + rx, fy]);
    return suave(P, false) + ' Z';
  }
  function caverna(t, o) {
    const { mx, my, rx, ry } = o, lz = o.luz || 0, bd = boca(mx, my, rx, ry, o.seed || 3), id = 'qc10R' + (UID++);
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="#090A18"/>` + estrelas(t, 50, 41, 0.9, my + ry);
    s += `<ellipse cx="${mx}" cy="${my + ry * 0.4}" rx="${rx * 2}" ry="${ry * 0.5}" fill="#5A2030" opacity="0.45" filter="url(#qcBlur)"/>`;
    s += `<path d="M -1000 ${my + ry * 0.45} L ${mx - 500} ${my + ry * 0.1} L ${mx - 150} ${my + ry * 0.3} L ${mx + 250} ${my - ry * 0.05} L ${mx + 700} ${my + ry * 0.3} L 3000 ${my + ry * 0.2} L 3000 1700 L -1000 1700 Z" fill="#0E0A12" ${stk(5)}/>`;
    if (o.fora) s += o.fora;
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen"><circle cx="${o.lx ?? mx}" cy="${o.ly ?? my - ry * 0.5}" r="${f1(ry * 2.2)}" fill="url(#qcTrono)" opacity="${r3(lz)}"/></g>`;
    s += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${mx}" cy="${my}" r="${f1(rx * 2.6)}"><stop offset="0.3" stop-color="${mix('#3A3040', '#6A5A50', lz * 0.6)}"/><stop offset="1" stop-color="#0E0A10"/></radialGradient>`;
    s += `<path d="M -1000 -900 H 3000 V 1700 H -1000 Z ${bd}" fill-rule="evenodd" fill="url(#${id})" ${stk(9)}/>`;
    s += `<path d="${bd}" fill="none" stroke="#FFE0A0" stroke-width="8" opacity="${r3(0.15 + 0.6 * lz)}"/>`;
    const fy = my + ry * 0.72;
    s += `<path d="M ${mx - rx} ${fy} L ${mx + rx} ${fy} L ${mx + rx * 2.6} 1600 L ${mx - rx * 2.6} 1600 Z" fill="#2E2634" ${stk(5)}/>`;
    s += `<path d="M ${mx - rx * 0.4} ${fy + 60} l -60 30 M ${mx + rx * 0.5} ${fy + 140} l 90 20 M ${mx - rx * 1.1} ${fy + 300} l -80 10" stroke="#463C4E" stroke-width="6" stroke-linecap="round"/>`;
    const r = rng(o.seed || 3);
    for (let i = 0; i < 14; i++) { const a = r() * 2 * PI, d = 1.25 + r() * 0.9, x = mx + Math.cos(a) * rx * d, y = my + Math.sin(a) * ry * d; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(30 + r() * 40)} ${f1(-10 + r() * 30)} ${f1(70 + r() * 60)} ${f1(10 + r() * 20)}" fill="none" stroke="#4A3E4E" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`; }
    // chão iluminado na frente da boca
    if (lz > 0.01) s += `<g style="mix-blend-mode:screen"><path d="M ${mx - rx * 0.8} ${fy} L ${mx + rx * 0.8} ${fy} L ${mx + rx * 2.0} 1500 L ${mx - rx * 2.0} 1500 Z" fill="url(#qc10Feixe)" opacity="${r3(0.5 * lz)}"/></g>`;
    return s;
  }
  const medo = (t, i, o = {}) => ({ look: o.look || [0, -0.6], wide: o.wide ?? 0.5, brow: [[-0.6, 0.5], [-0.6, 0.5]], blink: piscar(t, i + 1), curve: -0.3, open: o.open || 0, mouth: o.mouth, sweat: o.sweat });
  // 8a. "Todos se escondem nas cavernas": vistos de dentro, eles entram correndo pela boca e se encolhem nas paredes
  const ENTRAM = [[REI, 560, 0.0], [RICO, 1360, 0.25], [GENERAL, 760, 0.5], [ESCRAVO, 1180, 0.7], [PODEROSO, 420, 0.9]];
  function scEntram(t) {
    const t0 = C[12];
    let s = caverna(t, { mx: 960, my: 430, rx: 420, ry: 300, luz: 0.08, lx: 960, ly: 260 });
    let g = '';
    ENTRAM.forEach(([c, xf, d], i) => {
      const ts = T.todos - 0.2 + d, p = E.in(prog(t, ts, ts + 1.0));
      if (t < ts) return;
      const x = lerp(960 + (xf - 960) * 0.15, xf, p), y = lerp(640, 980, p), sc = lerp(0.24, 0.74, p), ag = E.out(prog(t, ts + 1.0, ts + 1.4));
      g += fig({ x, y, s: sc, c, t, walk: p < 1 ? t * 13 + i : null, squash: 0.14 * ag, lean: (xf < 960 ? -6 : 6) * ag, noShadow: true,
        face: medo(t, i, { look: [xf < 960 ? 0.6 : -0.6, -0.3] }), armL: ag > 0 ? { to: [-90, -200] } : undefined, armR: ag > 0 ? { to: [90, -200] } : undefined }).tudo;
    });
    s += sil(g, { op: 0.55, rim: 'pnRimQ', dx: 0, dy: -5, rimOp: 0.8 });
    s += tinta('#2A2440', 0.25);
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, C[13]))) + empurra(t, T.cavernas, 0.03);
    return Q(olhar(s, 960, lerp(520, 580, prog(t, t0, C[13])), z), { vig: 1.25 });
  }
  // 8b. "e gritam pras montanhas: Caiam sobre nós e escondam-nos": debaixo da rocha baixa, os braços para cima,
  // as bocas abertas no grito
  const GRITAM = [[REI, 620, 0.88, 0], [RICO, 980, 0.82, 0.12], [GENERAL, 1330, 0.88, 0.22]];
  function scGritam(t) {
    const t0 = C[13];
    let s = caverna(t, { mx: 960, my: 400, rx: 300, ry: 190, luz: 0.1, seed: 5 });
    s += `<path d="M -1000 -900 L 3000 -900 L 3000 220 C 2400 300 1800 150 1300 210 C 900 260 500 130 0 220 C -400 290 -800 200 -1000 240 Z" fill="#251E2A" ${stk(9)}/>`;
    s += `<path d="M -200 200 q 80 30 160 10 M 600 190 q 90 40 180 0 M 1500 180 q 70 30 150 10" fill="none" stroke="#4A3E4E" stroke-width="6" stroke-linecap="round"/>`;
    let g = '';
    GRITAM.forEach(([c, x, sc, d], i) => {
      const ts = T.gritam + d, sh = Math.sin(t * 13 + i) * 6;
      const mL = kf2(t, [[t0, [-104, -130]], [ts + 0.2, [-210, -280]], [ts + 0.55, [-140 + sh, -468]]]), mR = kf2(t, [[t0, [104, -130]], [ts + 0.2, [210, -280]], [ts + 0.55, [140 - sh, -468]]]);
      const grito = t > T.caiam - 0.05 ? 0.3 + 0.55 * bocaDe(t, L(8)) : 0.35 * clamp(prog(t, ts, ts + 0.3));
      g += fig({ x, y: 990, s: sc, c, t, squash: 0.04, lean: Math.sin(t * 3 + i) * 2, noShadow: true,
        face: medo(t, i, { look: [0, -0.85], open: grito, wide: 0.6 }), armL: { to: mL, hand: 'mitt' }, armR: { to: mR, hand: 'mitt' } }).tudo;
    });
    s += sil(g, { op: 0.35, rim: 'pnRimQ', dx: 0, dy: -5, rimOp: 0.7 });
    s += tinta('#2A2440', 0.2);
    const [sx, sy] = tremor(t, T.caiam, 8, 0.5);
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, C[14]))) + empurra(t, T.caiam, 0.04);
    return Q(olhar(s, 960, lerp(560, 520, prog(t, t0, C[14])), z, sx, sy), { vig: 1.25 });
  }
  // 8c. "da face daquele que está assentado no trono e da ira do Cordeiro!": de dentro, olhando para fora por trás
  // deles: a luz do trono sobe no céu em "trono", entra pela boca e cai sobre eles; em "Cordeiro", o Cordeiro pequeno
  // na luz; eles se encolhem.
  function scFace(t) {
    const t0 = C[14], kt = E.inOut(prog(t, T.face - 0.2, T.trono8 + 0.4)), ki = pulso(t, T.ira, 0.9), kc = E.out(prog(t, T.cordeiro8 - 0.2, T.cordeiro8 + 0.4));
    const fora = tronoLuz(960, 150, 0.26, t, { luz: kt, arco: kt, mar: 0 }) + OP(kc, cordeiro(960, 450, 0.2, t, { luz: 0.9 }));
    let s = caverna(t, { mx: 960, my: 330, rx: 470, ry: 300, luz: 0.2 + 0.6 * kt + 0.3 * ki, lx: 960, ly: 150, fora, seed: 8 });
    let g = '';
    [[REI, 560, 0], [GENERAL, 1000, 1], [RICO, 1400, 2]].forEach(([c, x, i]) => {
      const enc = 0.1 + 0.12 * kt + 0.06 * ki;
      g += costas({ x, y: 1110, s: 0.95, c, t, squash: enc, lean: (x - 960) * 0.008, noShadow: true, armL: { to: [-150, -250] }, armR: { to: [150, -250] } }).tudo;
      if (c.crown) g += coroinha(x, 1110 - 0.95 * (1 - enc) * 398 - 82, 1.9);
      if (c.helmet) g += G(x, 1110 - 0.95 * (1 - enc) * 398, 0.95, `<path d="M -110 -46 C -112 -132 -62 -166 0 -166 C 62 -166 112 -132 110 -46 Z" fill="url(#jzBronze)" ${stk(6.5)}/>`);
    });
    s += sil(g, { op: 0.75, rim: 'pnRimQ', dx: 0, dy: -6 });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 900, 900, 0.25 * kt + 0.3 * ki, 'jzGlowW')}</g>`;
    const [sx, sy] = tremor(t, T.ira, 14, 0.7);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, C[15]))) + empurra(t, T.trono8, 0.03);
    return Q(olhar(s, 960, lerp(560, 470, E.inOut(prog(t, t0, C[15]))), z, sx, sy) + clarao(0.35 * ki, '#FFF4D8'), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 9. um Cordeiro, e os poderosos escondidos dele
  // O mesmo lugar em três planos: o Cordeiro na luz, à direita; a montanha escura à esquerda, com a caverna e os
  // poderosos encolhidos lá dentro. A câmera vai do Cordeiro para a caverna e depois afasta e mostra a montanha.
  function mundoCordeiro(t) {
    let s = `<rect x="-1400" y="-1400" width="4800" height="3400" fill="url(#qc10Vazio)"/>`;
    s += `<g style="mix-blend-mode:screen"><circle cx="1500" cy="640" r="${f1(760 + 30 * Math.sin(t * 1.3))}" fill="url(#qcTrono)" opacity="0.75"/></g>`;
    s += `<path d="M -1400 850 C 0 830 1000 840 3400 860 L 3400 2000 L -1400 2000 Z" fill="#3A3240" ${stk(6)}/>`;
    s += `<g style="mix-blend-mode:screen"><ellipse cx="1500" cy="860" rx="700" ry="80" fill="#FFE6A8" opacity="0.35" filter="url(#qcBlur)"/></g>`;
    s += cordeiro(1500, 850, 0.78, t, { luz: 1, marca: 0.6, olha: -0.2 });
    // a montanha e a caverna
    s += `<path d="M -1400 860 L -1400 300 L -700 -100 L -250 -320 L 150 -260 L 520 40 L 860 480 L 1060 860 Z" fill="#2A2232" ${stk(8)}/>`;
    s += `<path d="M -250 -320 L 150 -260 L 520 40 L 360 20 L 120 -180 Z" fill="#3E344A"/><path d="M -250 -320 L 150 -260 L 520 40 L 860 480" fill="none" stroke="#FFD99A" stroke-width="6" opacity="0.4"/>`;
    const bd = suave([[180, 860], [170, 700], [260, 580], [420, 550], [580, 600], [660, 720], [670, 860]], true);
    s += `<path d="${bd}" fill="#0A070C" ${stk(7)}/>`;
    let g = '';
    [[REI, 300, 0], [GENERAL, 430, 1], [RICO, 555, 2]].forEach(([c, x, i]) => {
      g += fig({ x, y: 858, s: 0.42, c, t, squash: 0.18, lean: 4, noShadow: true, face: medo(t, i, { look: [0.8, -0.1], wide: 0.55 }), armL: { to: [-60, -230] }, armR: { to: [60, -230] } }).tudo;
    });
    s += `<g>${g}${tinta('#1A1626', 0.55)}</g>`;
    s += `<g style="mix-blend-mode:screen"><ellipse cx="640" cy="720" rx="200" ry="150" fill="#FFD99A" opacity="0.18" filter="url(#qcBlur)"/></g>`;
    return s;
  }
  function scCordeiro(t) {
    const t0 = C[15];
    const z = lerp(1.55, 1.72, E.inOut(prog(t, t0, C[16]))) + empurra(t, T.cordeiro9, 0.05);
    return Q(olhar(mundoCordeiro(t), 1480, 680, z), { vig: 1.1 });
  }
  function scPoderosos(t) {
    const t0 = C[16], k = EZ.snap(prog(t, t0, t0 + 0.45));
    const cx = lerp(1480, 430, k), cy = lerp(680, 720, k), z = lerp(1.72, 1.6, k) + 0.12 * E.inOut(prog(t, t0 + 0.45, C[17])) + empurra(t, T.poderosos9, 0.04);
    return Q(olhar(mundoCordeiro(t), cx, cy, z), { vig: 1.15 });
  }
  function scMontanha(t) {
    const t0 = C[17];
    const [cx, cy, z] = cmv(t, t0, T.esconder + 0.3, [430, 720, 1.72], [700, 380, 0.62]);
    return Q(olhar(mundoCordeiro(t), cx, cy, z - 0.03 * prog(t, T.esconder + 0.3, C[18])), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 10. "Quem poderá suportar?"
  // Close no rei na caverna, a luz de fora batendo de lado; os olhos para cima, suando; a boca pergunta com a voz.
  function scRei(t) {
    const t0 = C[18];
    let s = `<rect x="-1000" y="-900" width="4000" height="2600" fill="#1A1420"/>`;
    s += `<path d="M -1000 -900 L 3000 -900 L 3000 1700 L -1000 1700 Z" fill="#2A2230"/><path d="M 200 -100 q 120 60 260 20 M 1300 100 q 100 80 230 40 M 300 800 q 140 -40 280 10" fill="none" stroke="#3E3446" stroke-width="10" stroke-linecap="round"/>`;
    s += `<g style="mix-blend-mode:screen"><circle cx="1900" cy="300" r="900" fill="url(#qcTrono)" opacity="0.45"/></g>`;
    const fala = t > T.quem - 0.05 ? 0.5 * bocaDe(t, L(10)) : 0;
    const R = fig({ x: 960, y: 1060, s: 1.55, c: REI, t, bob: resp(t) * 2, lean: -2 + Math.sin(t * 9) * 0.6, noShadow: true,
      face: { look: [0.35, -0.9], wide: 0.55, brow: [[-0.7, 0.6], [-0.7, 0.6]], blink: piscar(t, 3) * 0.6, curve: -0.35, open: fala, sweat: true },
      armL: { to: [-40, -215] }, armR: { to: [40, -215] } });
    s += R.tudo + calor(1160, 420, 380, 0.45);
    s += tinta('#2A2440', 0.18);
    const z = lerp(1.0, 1.16, E.inOut(prog(t, t0, C[19]))) + empurra(t, T.quem, 0.05);
    return Q(olhar(s, 960, lerp(470, 430, prog(t, t0, C[19])), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 11a. João vê
  // A virada para a luz: João no escuro, e uma luz branca cresce no rosto dele; em "vê" os olhos abrem.
  function scJoao(t) {
    const t0 = C[19], k = E.inOut(prog(t, T.joao - 0.4, T.ve + 0.5)), ab = E.out(prog(t, T.ve - 0.1, T.ve + 0.3));
    let s = ceuApoc(t, { cor: '#5A4A8A', estrelas: 1 - k, nevoa: 0.4 });
    s += `<g style="mix-blend-mode:screen"><circle cx="1700" cy="200" r="${f1(700 + 500 * k)}" fill="url(#qcTrono)" opacity="${r3(0.15 + 0.8 * k)}"/></g>`;
    s += `<rect x="-1000" y="-900" width="4000" height="2600" fill="url(#qc10Gloria)" opacity="${r3(0.55 * k)}"/>`;
    const J = fig({ x: 860, y: 1020, s: 1.2, c: JOAO_V, t, bob: resp(t) * 2, cloakWind: 0.2 + 0.25 * k, lean: -1 - 2 * ab, noShadow: true,
      face: { look: [0.6, -0.45], wide: 0.45 * ab, brow: [[0.1, 0.5 * ab], [0.1, 0.5 * ab]], blink: piscar(t, 4) * (1 - ab), lid: 0.35 * (1 - ab), curve: 0.15 * ab, open: 0.12 * ab },
      armL: { to: [-104, -130] }, armR: { to: [104, -130] } });
    s += J.tudo + `<g style="mix-blend-mode:screen">${brilho(1000, 500, 420, 0.25 + 0.4 * k, 'jzGlowW')}</g>`;
    s += tinta('#2A2850', 0.35 * (1 - k));
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, C[20]))) + empurra(t, T.ve, 0.04);
    return Q(olhar(s, lerp(960, 920, prog(t, t0, C[20])), lerp(540, 500, prog(t, t0, C[20])), z), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 11b a 14. a grande multidão de branco
  // Fileiras em perspectiva: as da frente com o figurante (de frente) ou de costas, as do meio simples, e o fundo como
  // uma faixa de gente miúda (pattern). Todos de veste branca, peles diferentes, palmas na mão (Ap 7:9).
  const VESTE = ['#FBF8F0', '#F6F2E8', '#FFFFFF'];
  const PESSOA = (i) => { const p = POVO(i); return { ...p, robe: VESTE[i % 3], sash: '#EDE6D6', cloth: ['#FFFFFF', '#F2EDE2', '#EAE4D8'][i % 3], band: ['#D8CFC0', '#C9B48E', '#E0B84A'][i % 3], skin: PELE[(i * 7 + 3) % 6], hairType: ['cloth', 'short', 'wild', 'short', 'cloth'][i % 5] }; };
  const palma = (x, y, s, rot = 0) => {
    let fl = '';
    for (let k = 0; k < 7; k++) { const yy = -36 - k * 18, l = 30 - k * 3; fl += `M ${f1(2 - k * 0.8)} ${yy} l ${-l} ${-l * 0.55} M ${f1(2 - k * 0.8)} ${yy} l ${l} ${-l * 0.55} `; }
    return G(x, y, s, `<path d="M 0 0 C 6 -60 4 -120 -6 -170 ${fl}" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M 0 0 C 6 -60 4 -120 -6 -170 ${fl}" fill="none" stroke="#5E9A3E" stroke-width="6" stroke-linecap="round"/>`, rot);
  };
  // de costas: veste, cabeça (cabelo ou pano), braços levantados com b (0 a 1) e a palma na mão direita
  function pessoaC(x, y, s, c, b, palm, t, i) {
    const a = (20 + b * 140) * PI / 180, hx = 46 + Math.sin(a) * 60, hy = -172 + Math.cos(a) * 74;
    let g = `<path d="M -50 -186 Q -50 -200 -30 -200 L 30 -200 Q 50 -200 50 -186 L 64 -12 Q 64 0 52 0 L -52 0 Q -64 0 -64 -12 Z" fill="${c.robe}" ${stk(5)}/>`;
    for (const sd of [-1, 1]) g += `<line x1="${sd * 46}" y1="-170" x2="${f1(sd * hx)}" y2="${f1(hy)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${sd * 46}" y1="-170" x2="${f1(sd * hx)}" y2="${f1(hy)}" stroke="#ECE6DA" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(sd * hx)}" cy="${f1(hy)}" r="13" fill="${c.skin}" ${stk(4)}/>`;
    const hc = c.hairType === 'cloth' ? c.cloth : c.hair;
    g += `<circle cx="0" cy="-238" r="46" fill="${hc}" ${stk(5)}/>`;
    if (c.hairType === 'cloth') g += `<path d="M -46 -226 C -20 -214 20 -214 46 -226" stroke="${c.band}" stroke-width="7" fill="none"/>`;
    if (palm) g += palma(hx, hy, 1, 8 + Math.sin(t * 1.5 + i) * 6);
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)})">${g}</g>`;
  }
  function pessoaF(x, y, s, c, b, palm, t, i) {
    let g = figP(x, y, s, c, t, { bracos: b, olhar: Math.sin(i * 1.7) * 0.6 });
    if (palm) { const a = (20 + b * 140) * PI / 180; g += palma(x + (46 + Math.sin(a) * 60) * s, y + (-172 + Math.cos(a) * 74) * s, s, 8 + Math.sin(t * 1.5 + i) * 6); }
    return g;
  }
  const padrao = (id, sc, costas) => `<pattern id="${id}" width="40" height="34" patternUnits="userSpaceOnUse" patternTransform="scale(${sc})"><path d="M 3 34 L 6 16 L 16 16 L 19 34 Z" fill="#FBF8F0"/><circle cx="11" cy="11" r="6" fill="${costas ? '#3A2A22' : '#B98256'}"/><path d="M 23 31 L 26 13 L 36 13 L 39 31 Z" fill="#F2EEE4"/><circle cx="31" cy="8" r="6" fill="${costas ? '#5A4636' : '#E0AC69'}"/><path d="M 31 13 l 4 -12" stroke="#5E9A3E" stroke-width="3"/></pattern>`;
  // o.costas, o.hz (onde termina a multidão), o.yf (fileira da frente), o.ver: [xmin, xmax], o.bracos (0 a 1),
  // o.dmin (pula as fileiras mais perto), o.brilho (veste brilhando, 0 a 1)
  function povo(t, o) {
    const hz = o.hz, yf = o.yf, [x0, x1] = o.ver, cos = !!o.costas, b = o.bracos ?? 0.45, dmin = o.dmin || 1;
    const yd = (d) => hz + (yf - hz) / d;
    const id1 = 'qc10P' + (UID++), id2 = 'qc10P' + (UID++);
    let s = padrao(id1, 0.55, cos) + padrao(id2, 0.9, cos);
    s += `<rect x="-3000" y="${f1(hz - 6)}" width="9000" height="${f1(yd(9) - hz + 30)}" fill="url(#${id1})"/>`;
    s += `<rect x="-3000" y="${f1(yd(9) - 14)}" width="9000" height="${f1(yd(6.5) - yd(9) + 30)}" fill="url(#${id2})"/>`;
    // fileiras do meio (simples) e da frente (detalhadas), de trás para a frente
    const fil = [6.5, 5.3, 4.3, 3.5, 2.85, 2.3, 1.9, 1.55, 1.27, 1.04].filter((d) => d >= dmin - 0.001);
    fil.forEach((d, fi) => {
      const y = yd(d), sc = 1 / d, sp = 150 * sc, off = (fi * 53) % sp, detalhe = d < 2.6;
      const k0 = Math.floor((x0 - 960 - off) / sp) - 1, k1 = Math.ceil((x1 - 960 - off) / sp) + 1;
      for (let k = k0; k <= k1; k++) {
        const i = Math.abs(k * 13 + fi * 7) + fi * 31, x = 960 + off + k * sp + Math.sin(i * 2.3) * sp * 0.2, yy = y + Math.sin(i * 1.3) * 6 * sc, c = PESSOA(i);
        const br = typeof b === 'function' ? b(i) : b * (0.7 + 0.3 * Math.sin(i * 0.9)), pm = i % 3 !== 1;
        if (detalhe) s += cos ? pessoaC(x, yy, sc, c, br, pm, t, i) : pessoaF(x, yy, sc, c, br, pm, t, i);
        else s += `<g transform="translate(${f1(x)} ${f1(yy)}) scale(${r3(sc)})"><path d="M -52 0 L -46 -190 L 46 -190 L 52 0 Z" fill="${c.robe}" ${stk(6)}/><circle cx="0" cy="-236" r="48" fill="${cos ? (c.hairType === 'cloth' ? c.cloth : c.hair) : c.skin}" ${stk(6)}/>${pm ? `<path d="M 60 -150 L 70 -330" stroke="#5E9A3E" stroke-width="14" stroke-linecap="round"/>` : ''}</g>`;
      }
      if ((o.brilho || 0) > 0.01 && d < 3) s += `<g style="mix-blend-mode:screen"><rect x="-3000" y="${f1(y - 200 * sc)}" width="9000" height="${f1(200 * sc)}" fill="#FFFFFF" opacity="${r3(0.18 * o.brilho)}"/></g>`;
    });
    return s;
  }
  const vista = (cx, z) => [cx - 960 / z - 150, cx + 960 / z + 150];
  // de frente: o céu de glória atrás deles (a luz do trono vem de onde está a câmera)
  function mundoFrente(t, cx, z, o = {}) {
    let s = `<rect x="-3000" y="-2000" width="9000" height="5000" fill="url(#qc10Gloria)"/>`;
    s += `<g style="mix-blend-mode:screen">${raiosLuz(t, 960, -900, 0.8, 1.4, 11, 2200)}</g>`;
    s += povo(t, { hz: 470, yf: 1150, ver: vista(cx, z), bracos: o.bracos, brilho: o.brilho, dmin: o.dmin });
    s += `<g style="mix-blend-mode:screen"><rect x="-3000" y="-2000" width="9000" height="5000" fill="#FFE9B0" opacity="0.08"/></g>`;
    return s;
  }
  // de costas: o trono de luz e o Cordeiro lá na frente, a multidão de pé diante deles
  function mundoTrono(t, cx, z, o = {}) {
    let s = `<rect x="-3000" y="-2000" width="9000" height="5000" fill="url(#qc10Gloria)"/>`;
    s += tronoLuz(960, 240, 0.6, t, { luz: 1, arco: 0.9, mar: 0.8 });
    s += cordeiro(960, 455, 0.4, t, { luz: 0.6 + 0.4 * (o.cord || 0), marca: 0.5 });
    s += povo(t, { hz: 540, yf: 1180, ver: vista(cx, z), costas: true, bracos: o.bracos, brilho: o.brilho });
    return s;
  }
  // 11b. "uma grande multidão que ninguém podia contar": a câmera começa perto de alguns e afasta muito
  function scMultidao(t) {
    const t0 = C[20], k = E.inOut(prog(t, t0 + 0.1, T.contar + 0.35));
    const cx = 960, cy = lerp(800, 560, k), z = Math.exp(lerp(Math.log(2.1), Math.log(0.5), k));
    return Q(olhar(mundoFrente(t, cx, z), cx, cy, z), { vig: 0.9 });
  }
  // 11c. "de todas as nações, tribos, povos e línguas": a câmera corre de lado pelos rostos da frente
  function scNacoes(t) {
    const t0 = C[21], k = E.inOut(prog(t, t0, C[22]));
    const cx = lerp(200, 1750, k), z = 1.65 + empurra(t, T.nacoes, 0.03) + empurra(t, T.tribos, 0.03) + empurra(t, T.povos, 0.03) + empurra(t, T.linguas, 0.03);
    return Q(olhar(mundoFrente(t, cx, z, { bracos: 0.5 }), cx, 850, z), { vig: 0.9 });
  }
  // 11d. "de pé diante do trono e do Cordeiro, com vestes brancas": por trás da multidão, a câmera sobe até o trono
  function scDiante(t) {
    const t0 = C[22], kc = pulso(t, T.cordeiro11, 0.9);
    const [cx, cy, z] = cmv(t, t0, T.trono11 + 0.3, [960, 880, 1.45], [960, 470, 1.0]);
    const zz = z + empurra(t, T.cordeiro11, 0.06) - 0.08 * E.inOut(prog(t, T.vestes11 - 0.2, C[23]));
    return Q(olhar(mundoTrono(t, cx, zz, { cord: kc, brilho: E.inOut(prog(t, T.vestes11 - 0.2, T.brancas + 0.4)) }), cx, cy, zz), { vig: 0.9 });
  }
  // 12a. "Um ancião explica quem são:": o ancião (veste branca e coroa de ouro) fala ao João, com a multidão atrás
  function scAnciao(t) {
    const t0 = C[23];
    const [cx, cy, z] = cmv(t, t0, T.quem12, [780, 600, 1.25], [990, 590, 1.08]);
    let s = mundoFrente(t, cx, z, { dmin: 2.3 });
    const fala = t > T.explica - 0.05 ? 0.4 * bocaDe(t, L(12)) : 0;
    const mao = kf2(t, [[t0, [104, -136]], [T.explica, [200, -220]], [T.quem12 + 0.3, [205, -300]], [C[24], [190, -280]]]);
    const A = fig({ x: 700, y: 960, s: 0.84, c: ANCIAO(0), t, bob: resp(t) * 2, lean: 1,
      face: { look: [0.8, 0], blink: piscar(t, 6), curve: 0.15, open: fala }, armR: { to: mao, hand: 'mitt' }, armL: { to: [-104, -130] } });
    const J = fig({ x: 1260, y: 960, s: 0.84, c: JOAO_V, t, bob: resp(t, 1) * 2, cloakWind: 0.15,
      face: { look: [-0.8, 0.05], blink: piscar(t, 2), wide: 0.15, curve: 0.05 }, armL: { to: [-104, -130] }, armR: { to: [104, -130] } });
    s += A.tudo + J.tudo;
    return Q(olhar(s, cx, cy, z + empurra(t, T.anciao, 0.03)), { vig: 0.95 });
  }
  // 12b. "os que lavaram as suas vestes": perto das vestes brancas da frente, que vão clareando
  function scVestes(t) {
    const t0 = C[24], k = E.inOut(prog(t, T.lavaram - 0.2, C[25] + 0.3));
    const cx = lerp(700, 1150, E.inOut(prog(t, t0, C[25]))), z = lerp(1.35, 1.5, prog(t, t0, C[25]));
    return Q(olhar(mundoFrente(t, cx, z, { bracos: 0.35, brilho: k }), cx, lerp(960, 920, prog(t, t0, C[25])), z), { vig: 0.9 });
  }
  // 12c. "e as branquearam no sangue do Cordeiro": por trás, as vestes brilham brancas e a câmera sobe até o Cordeiro
  function scBranquearam(t) {
    const t0 = C[25], kb = E.out(prog(t, T.branquearam - 0.1, T.branquearam + 0.6)), kc = pulso(t, T.cordeiro12, 1.0);
    const [cx, cy, z] = cmv(t, t0 + 0.3, T.cordeiro12 + 0.2, [960, 900, 1.4], [960, 370, 1.5]);
    return Q(olhar(mundoTrono(t, cx, z, { cord: kc, brilho: 1 + kb, bracos: 0.4 }), cx, cy, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 13. o fecho em dois tempos
  // 13a. "Os reis se escondem do Cordeiro.": no escuro da caverna, o rei e o príncipe cobrem o rosto; lá fora, a luz.
  function scEscondidos(t) {
    const t0 = C[26];
    let s = caverna(t, { mx: 960, my: 300, rx: 330, ry: 210, luz: 0.55, lx: 960, ly: 260, seed: 12, fora: cordeiro(960, 400, 0.2, t, { luz: 1 }) });
    let g = '';
    [[REI, 720, 0], [PRINCIPE, 1210, 1]].forEach(([c, x, i]) => {
      const ts = T.escondem13 - 0.3 + i * 0.15;
      const mL = kf2(t, [[t0, [-120, -200]], [ts, [-190, -260]], [ts + 0.5, [-34, -392]]]), mR = kf2(t, [[t0, [120, -200]], [ts, [190, -260]], [ts + 0.5, [34, -392]]]);
      g += fig({ x, y: 860, s: 0.82, c, t, squash: 0.12 + 0.05 * E.inOut(prog(t, ts, ts + 0.5)), lean: (x < 960 ? 3 : -3), noShadow: true,
        face: medo(t, i, { look: [0, 0.3], wide: 0.3 }), armL: { to: mL, hand: 'mitt', front: true }, armR: { to: mR, hand: 'mitt', front: true } }).tudo;
    });
    s += sil(g, { op: 0.6, rim: 'pnRimQ', dx: 0, dy: -5 });
    s += tinta('#1A1626', 0.35);
    const z = lerp(1.04, 1.16, E.inOut(prog(t, t0, C[27])));
    return Q(olhar(s, 960, lerp(560, 600, prog(t, t0, C[27])), z), { vig: 1.35 });
  }
  // 13b. "Essa multidão fica de pé na frente dele.": a multidão de pé na luz, as palmas sobem em "pé"; a câmera sobe
  // até o Cordeiro e o trono e abre.
  function scDePe(t) {
    const t0 = C[27], kp = E.out(prog(t, T.pe13 - 0.2, T.pe13 + 0.5));
    const [cx, cy, z] = cmv(t, t0, T.frente + 0.4, [960, 820, 1.35], [960, 470, 0.92]);
    const zz = z - 0.04 * prog(t, T.frente + 0.4, C[28]) + empurra(t, T.essa, 0.04);
    return Q(olhar(mundoTrono(t, cx, zz, { bracos: lerp(0.3, 0.75, kp), cord: pulso(t, T.frente, 1.0) }), cx, cy, zz), { vig: 0.85 });
  }

  const cenas = [
    { a: C[0], b: C[1], f: scCartao, ref: [[seg(L(0)), 'Apocalipse 6:12']], cut: true },
    { a: C[1], b: C[2], f: scTerremoto, ref: null, cut: true },
    { a: C[2], b: C[3], f: scSol, ref: null, cut: true },
    { a: C[3], b: C[4], f: scLua, ref: null, cut: true },
    { a: C[4], b: C[5], f: scEstrelas, ref: [[seg(L(4)), 'Apocalipse 6:13']], cut: true },
    { a: C[5], b: C[6], f: scFigueira, ref: null, cut: true },
    { a: C[6], b: C[7], f: scRolo, ref: [[seg(L(5)), 'Apocalipse 6:14']], cut: true },
    { a: C[7], b: C[8], f: scMontes, ref: null, cut: true },
    { a: C[8], b: C[9], f: scGente, ref: [[seg(L(6)), 'Apocalipse 6:15']], cut: true },
    { a: C[9], b: C[10], f: scFila1, ref: null, cut: true },
    { a: C[10], b: C[11], f: scFila2, ref: null, cut: true },
    { a: C[11], b: C[12], f: scFila3, ref: null, cut: true },
    { a: C[12], b: C[13], f: scEntram, ref: [[seg(L(8)), 'Apocalipse 6:16']], cut: true },
    { a: C[13], b: C[14], f: scGritam, ref: null, cut: true },
    { a: C[14], b: C[15], f: scFace, ref: null, cut: true },
    { a: C[15], b: C[16], f: scCordeiro, ref: null, cut: true },
    { a: C[16], b: C[17], f: scPoderosos, ref: null, cut: true },
    { a: C[17], b: C[18], f: scMontanha, ref: null, cut: true },
    { a: C[18], b: C[19], f: scRei, ref: [[seg(L(10)), 'Apocalipse 6:17']], cut: true },
    { a: C[19], b: C[20], f: scJoao, ref: [[seg(L(11)), 'Apocalipse 7:9']], cut: true },
    { a: C[20], b: C[21], f: scMultidao, ref: null, cut: true },
    { a: C[21], b: C[22], f: scNacoes, ref: null, cut: true },
    { a: C[22], b: C[23], f: scDiante, ref: null, cut: true },
    { a: C[23], b: C[24], f: scAnciao, ref: [[seg(L(12)), 'Apocalipse 7:14']], cut: true },
    { a: C[24], b: C[25], f: scVestes, ref: null, cut: true },
    { a: C[25], b: C[26], f: scBranquearam, ref: null, cut: true },
    { a: C[26], b: C[27], f: scEscondidos, ref: null, cut: true },
    { a: C[27], b: C[28], f: scDePe, ref: null, cut: true },
  ];
  const som = [
    // 0. o selo racha
    [T.selo, 'carimbo', 0.45], [T.selo + 0.05, 'tambor', 0.45],
    // 1. o terremoto
    [C[1] - 0.05, 'trovao', 0.4], [T.terremoto, 'pedras', 0.55], [T.terremoto + 0.05, 'baque', 0.4],
    // 2. o sol escurece
    [T.escuro - 0.3, 'riser', 0.3], [T.negra, 'sino_grave', 0.38],
    // 3. a lua vermelha
    [T.vermelha, 'coracao', 0.4],
    // 4. as estrelas e a figueira
    [T.caem - 0.1, 'whoosh2', 0.35], [T.terra4, 'baque', 0.3],
    [C[5], 'vento_a', 0.4, C[6] - C[5]], [T.figos + 0.1, 'folhas', 0.4], [T.vento, 'whoosh2', 0.3],
    // 5. o céu se enrola; os montes e as ilhas
    [T.enrola - 0.15, 'pergaminho', 0.5], [T.montanhas, 'pedras', 0.5], [T.montanhas + 0.05, 'trovao', 0.35], [T.ilhas, 'agua', 0.35],
    // 6. a gente correndo
    [T.aparece, 'passos_terra', 0.4],
    // 7. a fila andando
    [C[9], 'passos_terra', 0.22, C[12] - C[9]], [C[9] - 0.1, 'whoosh2', 0.25], [T.livres, 'whoosh2', 0.28],
    // 8. a caverna: o grito, o trono, a ira
    [T.escondem, 'passos_b', 0.35], [T.gritam, 'clamor', 0.5], [T.trono8 - 0.2, 'ceu_abre', 0.4], [T.ira, 'trovao', 0.45],
    // 9. o Cordeiro e os poderosos
    [T.cordeiro9, 'sino_grave', 0.3], [C[16], 'whoosh2', 0.38], [T.montanha9, 'pedras', 0.25],
    // 10. "Quem poderá suportar?"
    [T.quem, 'coracao', 0.45],
    // 11. a virada para a luz e a multidão
    [T.joao - 0.3, 'riser', 0.3], [T.ve, 'ceu_abre', 0.45], [T.multidao, 'multidao', 0.38, C[23] - T.multidao], [T.trono11, 'sino_grave', 0.3],
    // 12. o ancião
    [T.explica, 'pano', 0.28], [T.branquearam, 'tinido_a', 0.35],
    // 13. os reis no escuro; a multidão de pé
    [C[26] - 0.1, 'whoosh2', 0.3], [T.escondem13, 'pano', 0.3], [T.essa - 0.1, 'ceu_abre', 0.45], [T.pe13, 'multidao', 0.35, C[28] - T.pe13],
  ];
  return { cenas, som };
})();
