const BLOCO_4 = (() => {
  // ====================================================================== bloco 4: a 3ª frase, "quero me corrigir antes de voltar"
  // Frases 32 a 46 (Lucas 15:17-24), de LIMITES[3] a LIMITES[4].
  // Peças próprias: o quarto de hoje com o caderno da lista, o chiqueiro (cerca, cocho, lama, porcos), a casa do pai
  // por fora (de dia e com a festa), o balão de pensamento, o pergaminho do texto (as linhas e o vazio), o novilho e
  // os closes da roupa, do anel e das sandálias.
  // Fidelidade: o pai não interrompe nem tapa a boca do filho (o texto só não registra a parte do empregado); na
  // chegada, o filho fala de cabeça baixa e o pai já se vira para os servos.

  // ---------------------------------------------------------------- atalhos
  const V = (svg, x, y, z, tx = 0, ty = 0) => cam(`<g transform="translate(${f1(960 - x)} ${f1(540 - y)})">${svg}</g>`, 960, 540, z, tx, ty);
  const resp = (t, k = 0, a = 2) => Math.sin(t * 2.2 + k) * a;
  const BIG = 'x="-3000" y="-3000" width="8000" height="7000"';
  const veu = (op, c = '#0E0A18') => (op <= 0.004 ? '' : `<rect ${BIG} fill="${c}" opacity="${r3(Math.min(1, op))}"/>`);
  const brilhoC = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  const TRISTE = { look: [0.1, 0.7], brow: [[-0.55, 0.85], [-0.55, 0.85]], curve: -0.55 };
  const bocaQ = (t, i, w) => falaEntre(t, wt(i, w) - 0.05, fim(i));   // boca só no trecho entre aspas

  // ---------------------------------------------------------------- cenários
  // campo aberto: céu, morros e chão a partir de y 640. o.seco: a região da fome (terra pálida, capim seco)
  function campo4(t, hora = 'dia', o = {}) {
    const noite = hora === 'noite', seco = !!o.seco;
    let s = ceu(hora, t, o);
    s += hills(520, 60, 0.0026, o.seed || 7, noite ? '#3A3446' : seco ? '#D7C49A' : '#BFB58A', 0, -500, 2420);
    s += hills(590, 40, 0.004, (o.seed || 7) + 4, noite ? '#332E3C' : seco ? '#C9B184' : '#A9A274', t * 2, -500, 2420);
    s += rect(-500, 640, 2920, 900, noite ? '#3A3036' : seco ? '#D9C49C' : '#CFC08E') + `<path d="M -500 640 L 2420 640" stroke="${noite ? '#2A2228' : '#A8955E'}" stroke-width="5"/>`;
    const r = rng((o.seed || 7) * 3);
    for (let i = 0; i < 26; i++) { const x = -400 + r() * 2720, y = 680 + r() * 520, d = 0.6 + r(); s += `<path d="M ${f1(x - 10 * d)} ${f1(y)} q ${f1(4 * d)} ${f1(-16 * d)} 0 ${f1(-26 * d)} M ${f1(x)} ${f1(y)} q ${f1(2 * d)} ${f1(-20 * d)} ${f1(6 * d)} ${f1(-32 * d)} M ${f1(x + 10 * d)} ${f1(y)} q 0 ${f1(-14 * d)} ${f1(8 * d)} ${f1(-22 * d)}" stroke="${noite ? '#2A2420' : seco ? '#B39A72' : '#7E8A4A'}" stroke-width="${f1(4 * d)}" fill="none" stroke-linecap="round"/>`; }
    if (noite) s += veu(0.25, '#0E0E24');
    return s;
  }
  // casa do pai por fora, pé em (x, base). o.luz (0..1): porta e janelas acesas (a festa). o.porta: 0 fechada, 1 aberta
  function casaPai(x, base, s, t, o = {}) {
    const luz = o.luz || 0, noite = !!o.noite, par = noite ? '#8A7468' : '#E7D6B8', lado = noite ? '#6A564C' : '#CDB794', ol = OL;
    let g = '';
    if (luz > 0) g += brilhoC(0, -200, 760, 0.55 * luz);
    g += `<rect x="-330" y="-380" width="660" height="380" fill="${par}" ${stk(7)}/><rect x="170" y="-376" width="156" height="372" fill="${lado}"/>`;
    g += `<rect x="-356" y="-410" width="712" height="40" rx="8" fill="${noite ? '#5A4636' : '#A8784E'}" ${stk(6)}/>`;
    // vigas do telhado plano e a escada externa (casa da época)
    g += [-280, -160, -40, 80, 200].map((vx) => `<rect x="${vx}" y="-402" width="26" height="22" fill="#6B4A33" ${stk(3)}/>`).join('');
    g += `<path d="M 330 0 L 330 -40 L 380 -40 L 380 -80 L 430 -80 L 430 -120 L 480 -120 L 480 0 Z" fill="${lado}" ${stk(5)}/>`;
    // pedras desenhadas na parede
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const px = -300 + r() * 560, py = -350 + r() * 320; g += `<path d="M ${f1(px)} ${f1(py)} q 18 -8 36 0" stroke="${shade(par, 0.82)}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    const vao = noite ? '#1A1512' : '#4A3526';
    const portaD = 'M -70 0 L -70 -190 C -70 -250 70 -250 70 -190 L 70 0 Z';
    g += `<path d="${portaD}" fill="${luz > 0 ? '#FFE3A3' : vao}" ${stk(6)}/>`;
    if (luz > 0) g += `<path d="${portaD}" fill="#FFD27A" opacity="${r3(0.5 * luz)}"/>`;
    const ab = o.porta ?? 0;
    if (ab < 0.98) g += `<path d="M -70 0 L ${f1(-70 + 140 * (1 - ab))} 0 L ${f1(-70 + 140 * (1 - ab))} -226 C ${f1(-70 + 100 * (1 - ab))} -246 -70 -250 -70 -190 Z" fill="#7A5236" ${stk(5)}/>`;
    [-220, 160].forEach((dx) => { g += `<rect x="${dx}" y="-300" width="70" height="80" rx="8" fill="${luz > 0 ? '#F9D779' : vao}" ${stk(5)}/>`; });
    if (luz > 0) g += `<path d="M -70 0 L 70 0 L ${f1(220 + 80 * luz)} 260 L ${f1(-220 - 80 * luz)} 260 Z" fill="#FFE3A3" opacity="${r3(0.35 * luz)}"/>`;
    // oliveira ao lado
    g += `<path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="${ol}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M -470 0 C -476 -80 -440 -150 -470 -230" stroke="#6B5238" stroke-width="18" fill="none" stroke-linecap="round"/>`;
    g += [[-520, -260, 80], [-430, -290, 70], [-480, -330, 66], [-400, -230, 54]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${noite ? '#2E3A2A' : '#7E8A5A'}" ${stk(5)}/>`).join('');
    return G(x, base, s, g);
  }
  // o chiqueiro: cerca de madeira, cocho com as vagens, lama e porcos (Lucas 15:15-16). sempre de média distância
  function chiqueiro(t, o = {}) {
    let s = campo4(t, o.hora || 'tarde', { seco: true, seed: 19, sol: o.sol });
    s += `<ellipse cx="1100" cy="820" rx="980" ry="150" fill="#8A7458" opacity="0.6"/><ellipse cx="1200" cy="860" rx="560" ry="80" fill="#6E5A44" opacity="0.6"/>`;
    // porcos ao fundo e no meio
    const P = o.porcos || [[1240, 760, 0.85, 1], [1520, 790, 0.95, -1], [1820, 740, 0.75, 1], [980, 800, 0.9, -1], [1680, 860, 1.05, 1]];
    P.forEach(([x, y, k, d], i) => { s += porco(x + Math.sin(t * 0.7 + i) * 18, y, k, t + i, d); });
    // cocho com as vagens de alfarrobeira
    s += `<path d="M ${o.cx ?? 1300} 880 l 260 0 l -20 60 l -220 0 Z" fill="#7A5236" ${stk(5)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M ${(o.cx ?? 1300) + 30 + i * 36} 878 q 14 -18 30 -4" stroke="#5A3A22" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('');
    // cerca
    s += [-200, 140, 480, 820].map((x) => `<rect x="${x}" y="660" width="26" height="250" rx="6" fill="#8A6642" ${stk(5)}/>`).join('');
    s += `<rect x="-300" y="700" width="1180" height="22" rx="8" fill="#9A7650" ${stk(5)}/><rect x="-300" y="790" width="1180" height="22" rx="8" fill="#9A7650" ${stk(5)}/>`;
    return s;
  }
  // o quarto de hoje: parede, janela de noite, mesa com abajur. A pessoa de hoje fica em pé em (x, 900)
  function quartoHoje(t, o = {}) {
    let s = rect(-500, -400, 2920, 1900, '#3E4A5E') + rect(-500, 760, 2920, 760, '#5A4A40') + `<line x1="-500" y1="760" x2="2420" y2="760" ${stk(6)}/>`;
    s += `<rect x="1280" y="180" width="420" height="320" rx="10" fill="#1E2438" ${stk(8)}/><line x1="1490" y1="180" x2="1490" y2="500" ${stk(6)}/><line x1="1280" y1="340" x2="1700" y2="340" ${stk(6)}/>`;
    s += `<circle cx="1610" cy="250" r="26" fill="#F3EBD2"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${1320 + i * 90}" cy="${300 + (i % 2) * 120}" r="3" fill="#F3EEDC"/>`).join('');
    s += brilhoC(420, 560, 560, 0.45) + `<rect x="160" y="620" width="560" height="26" rx="6" fill="#8A6642" ${stk(6)}/><rect x="190" y="646" width="22" height="240" fill="#6B4A33" ${stk(4)}/><rect x="668" y="646" width="22" height="240" fill="#6B4A33" ${stk(4)}/>`;
    s += `<path d="M 380 620 L 400 470 L 440 470 L 460 620 Z" fill="#E4B750" ${stk(5)}/><path d="M 360 470 L 480 470 L 450 400 L 390 400 Z" fill="#F4EEE2" ${stk(5)}/>`;
    if (!o.semVeu) s += veu(0.15, '#0E0A18');
    return s;
  }
  // balão de pensamento, centro (x, y), raio r, de quem pensa em (px, py): bolinhas que sobem até o balão
  function balao(x, y, rx, ry, px, py, op, inner = '') {
    if (op <= 0.01) return '';
    const id = 'b4c' + (UID++);
    const bol = [0.25, 0.5, 0.72].map((k, i) => `<circle cx="${f1(lerp(px, x, k))}" cy="${f1(lerp(py, y + ry, k))}" r="${10 + i * 7}" fill="#FFFDF6" ${stk(4)}/>`).join('');
    const b = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FFFDF6" ${stk(7)}/><clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${rx - 8}" ry="${ry - 8}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
    const k = EZ.over(clamp(op));
    return `<g opacity="${r3(clamp(op * 1.4))}" transform="translate(${f1(x)} ${f1(y)}) scale(${r3(k)}) translate(${f1(-x)} ${f1(-y)})">${bol + b}</g>`;
  }
  // novilho (Lucas 15:23), de lado, pé em (x, y), olhando para a direita (d = -1 vira)
  function novilho(x, y, s, t, d = 1, walk = null) {
    const b = walk == null ? 0 : Math.sin(walk) * 4, pe = (lx, k) => { const a = walk == null ? 0 : Math.sin(walk + k) * 16; return `<g transform="rotate(${f1(a)} ${lx} -70)"><rect x="${lx - 11}" y="-74" width="22" height="74" rx="9" fill="#8A5A33" ${stk(4)}/><rect x="${lx - 12}" y="-12" width="24" height="14" rx="4" fill="#2A1D16"/></g>`; };
    let g = pe(-70, 0) + pe(-40, PI) + pe(46, PI) + pe(76, 0);
    g += `<ellipse cx="0" cy="${f1(-110 + b)}" rx="120" ry="58" fill="#9A6A40" ${stk(5)}/><ellipse cx="-30" cy="${f1(-120 + b)}" rx="40" ry="26" fill="#F4EEE2" opacity="0.8"/>`;
    g += `<path d="M -118 ${f1(-120 + b)} q -26 10 -18 48" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    g += `<g transform="translate(118 ${f1(-136 + b)})"><ellipse cx="22" cy="0" rx="44" ry="36" fill="#9A6A40" ${stk(5)}/><ellipse cx="52" cy="14" rx="22" ry="16" fill="#D9A58A" ${stk(4)}/><circle cx="20" cy="-8" r="5" fill="${OL}"/><path d="M -2 -30 q -8 -20 6 -26 M 34 -32 q 4 -22 18 -18" stroke="#E8DFC8" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
    return G(x, y, s * d, g, 0, s);
  }
  // pergaminho com o texto: n linhas escritas, depois o vazio. vazio (0..1) marca o espaço onde a frase não aparece
  function pergTexto(t, linhas, vazio = 0) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#5A3E2C"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M -500 ${i * 200 - 100} C 400 ${i * 200 - 140} 1400 ${i * 200 - 60} 2420 ${i * 200 - 110}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
    s += `<g transform="rotate(-2 960 520)"><rect x="420" y="90" width="1080" height="780" fill="#EADBB8" ${stk(7)}/>`;
    const r = rng(9);
    for (let i = 0; i < 9; i++) {
      const k = clamp(linhas - i);
      if (k <= 0) continue;
      const w = (i === 8 ? 420 : 760 + r() * 160) * k;
      s += `<path d="M 500 ${150 + i * 52} l ${f1(w)} 0" stroke="#5A4A3A" stroke-width="9" stroke-linecap="round" stroke-dasharray="22 9 36 8 14 10" opacity="0.75"/>`;
    }
    if (vazio > 0.01) {
      const p = 0.55 + 0.45 * Math.sin(t * 5);
      s += `<rect x="490" y="${150 + 9 * 52 - 22}" width="900" height="150" rx="14" fill="none" stroke="#B67700" stroke-width="6" stroke-dasharray="18 14" opacity="${r3(vazio * (0.5 + 0.4 * p))}"/>`;
    }
    s += `</g>`;
    return s;
  }

  // ---------------------------------------------------------------- personagens nesta parte
  const FT = FILHO_TRAPO, FF = FILHO_FESTA;
  // sujeira no rosto e na roupa (de quem saiu do chiqueiro): manchas por cima do boneco, no sistema dele
  const sujo = (x, y, s, op = 1) => (op <= 0.01 ? '' : G(x, y, s, `<g opacity="${r3(op)}"><ellipse cx="-40" cy="-120" rx="26" ry="16" fill="#6E5A44" opacity="0.55"/><ellipse cx="50" cy="-210" rx="20" ry="12" fill="#6E5A44" opacity="0.5"/><ellipse cx="-20" cy="-60" rx="34" ry="12" fill="#6E5A44" opacity="0.45"/><circle cx="-46" cy="-376" r="10" fill="#6E5A44" opacity="0.45"/></g>`));

  // ---------------------------------------------------------------- 32. o cartão da 3ª frase
  const scCap = (t) => capitulo(t, at(32), 3, 'Quero me corrigir | antes de voltar');

  // ---------------------------------------------------------------- 33. a lista de hoje: o que consertar antes; "volto pra Deus" vai pro fim
  function scLista(t) {
    const T0 = at(33), t1 = wt(33, 'primeiro'), t2 = sub(33, 2)[0], t3 = sub(33, 3)[0];
    const bloco = clamp(prog(t, T0 + 0.1, T0 + 0.6));
    // o caderno: a cada "primeiro" entra uma linha nova; depois a lista cresce sozinha e empurra o último item
    const n = kf(t, [[t1 - 0.2, 0], [t1 + 0.3, 1, EZ.snap], [t2 - 0.1, 1], [t2 + 0.3, 2, EZ.snap], [t3 - 0.1, 2], [t3 + 1.3, 7, E.inOut]]);
    const fimLista = E.inOut(prog(t, t3 + 0.2, fim(33)));
    const olha = kf2(t, [[T0, [0.4, 0.5]], [t1, [0.5, 0.6]], [t3, [0.2, 0.2]], [fim(33), [-0.3, -0.2]]]);
    const hoje = fig({ x: 760, y: 900, s: 0.92, c: HOJE, t, bob: resp(t), tilt: -4 + 6 * fimLista, lean: 3,
      face: { look: olha, brow: [[-0.3, 0.5 + 0.3 * fimLista], [-0.3, 0.5 + 0.3 * fimLista]], curve: -0.25 - 0.2 * fimLista, blink: piscar(t, 3) },
      armL: { to: [-30, -230], hand: 'mitt', front: true }, armR: { to: [120, -250], hand: 'point', front: true } });
    // caderno na mão esquerda (coordenadas da tela)
    let cad = `<g transform="translate(1180 520) rotate(${f1(-4 + 2 * Math.sin(t))})"><rect x="-210" y="-300" width="420" height="560" rx="16" fill="#FFFDF6" ${stk(7)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<line x1="-180" y1="${-240 + i * 52}" x2="180" y2="${-240 + i * 52}" stroke="#AAD1FF" stroke-width="3"/>`).join('');
    for (let i = 0; i < 8; i++) {
      const k = clamp(n - i);
      if (k <= 0) continue;
      cad += `<rect x="-176" y="${-262 + i * 52}" width="26" height="26" rx="5" fill="none" stroke="${OL}" stroke-width="4"/><path d="M -136 ${-248 + i * 52} l ${f1(240 * k + (i % 3) * 30 * k)} 0" stroke="#37352F" stroke-width="7" stroke-linecap="round" stroke-dasharray="20 8 30 8 12 9"/>`;
    }
    // o "volto pra Deus": uma igrejinha no pé da página, cada vez mais pra baixo e menor
    const igY = 230 + 260 * fimLista, igS = lerp(0.55, 0.28, fimLista), igOp = clamp(prog(t, t3, t3 + 0.3));
    cad += OP(igOp, G(0, igY, igS, `<path d="M -70 0 L -70 -90 L 0 -150 L 70 -90 L 70 0 Z" fill="#F3EAD3" ${stk(7)}/><path d="M -20 0 L -20 -50 Q 0 -70 20 -50 L 20 0 Z" fill="#7A5236" ${stk(5)}/><path d="M 0 -150 L 0 -210 M -22 -186 L 22 -186" ${stk(9)}/>`));
    cad += `</g>`;
    const s = quartoHoje(t) + hoje.tudo + OP(bloco, cad);
    return out(V(s, lerp(980, 1020, prog(t, T0, fim(33))), 520, lerp(1.05, 1.16, prog(t, T0, fim(33)))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 34. "O filho também tinha um plano assim": sentado na cerca, pensando
  function scPlano(t) {
    const T0 = at(34), k = prog(t, T0, at(35));
    const pensa = E.inOut(prog(t, wt(34, 'plano') - 0.3, wt(34, 'plano') + 0.2));
    const fl = fig({ x: 560, y: 720, s: 0.82, c: FT, t, bob: resp(t, 1, 1.5), tilt: 6 * pensa,
      face: { look: [lerp(0.2, 0.7, pensa), lerp(0.5, -0.4, pensa)], brow: [[-0.3, 0.6], [0.1, 0.4 + 0.4 * pensa]], curve: -0.3, blink: piscar(t, 1) },
      armL: { to: [-70, -150] }, armR: { to: [lerp(108, 30, pensa), lerp(-128, -330, pensa)], hand: 'fist', front: true } });
    const s = chiqueiro(t) + fl.tudo + sujo(560, 720, 0.82, 0.9);
    return out(V(s, lerp(760, 720, k), lerp(560, 520, k), lerp(1.12, 1.24, k)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 35. a fome; no balão, os empregados do pai comendo; "e eu aqui"
  function scFome(t) {
    const T0 = at(35), tF = wt(35, 'fome'), tQ = sub(35, 2)[0], tE = sub(35, 4)[0], boca = bocaQ(t, 35, 'quantos');
    const bal = kf(t, [[tQ - 0.25, 0], [tQ + 0.15, 1, E.out], [tE - 0.1, 1], [tE + 0.2, 0, E.in]]);
    const ronca = Math.sin(prog(t, tF - 0.1, tF + 0.5) * PI);
    const olhaCocho = E.inOut(prog(t, tE - 0.05, tE + 0.4));
    const fl = fig({ x: 760, y: 900, s: 0.95, c: FT, t, bob: resp(t, 2, 1.5), squash: 0.04 * ronca, hy: boca * 4,
      tilt: lerp(-4, 10, olhaCocho), lean: -3 * ronca,
      face: { look: kf2(t, [[T0, [0.3, 0.6]], [tQ, [0.7, -0.6]], [tE, [0.7, -0.6]], [tE + 0.3, [0.8, 0.7]]]), ...{ brow: [[-0.6, 0.9], [-0.6, 0.9]] }, curve: -0.6, open: boca, mw: 24, wide: 0.3 * olhaCocho, blink: piscar(t, 4) },
      armL: { to: [lerp(-108, -40, ronca), lerp(-128, -150, ronca)], front: ronca > 0.2 }, armR: { to: [lerp(108, 40, ronca), lerp(-128, -140, ronca)], front: ronca > 0.2 } });
    // dentro do balão: a casa do pai, mesa farta, empregados comendo
    const dentro = (() => {
      let g = rect(940, 0, 1000, 520, '#F6E7C6') + brilhoC(1440, 260, 400, 0.6);
      g += `<rect x="1080" y="330" width="720" height="40" rx="10" fill="#8A6642" ${stk(6)}/><rect x="1110" y="370" width="660" height="60" fill="#6B4A33" ${stk(5)}/>`;
      [0, 1, 2].forEach((i) => { g += figP(1180 + i * 230, 340, 0.55, SERVO(i), t, { bracos: 0.25 + 0.2 * Math.sin(t * 6 + i), boca: 0.4 + 0.4 * Math.sin(t * 9 + i) }); });
      g += paoSvg(1250, 330, 0.9) + paoSvg(1490, 330, 0.9) + jarroSvg(1380, 330, 0.55) + paoSvg(1660, 330, 0.8);
      return g;
    })();
    let s = chiqueiro(t, { cx: 1050, porcos: [[1380, 820, 0.9, -1], [1680, 790, 0.85, 1], [1920, 760, 0.7, -1]] }) + fl.tudo + sujo(760, 900, 0.95, 1);
    s += balao(1440, 250, 470, 230, 900, 430, bal, dentro);
    const [tx, ty] = tremor(t, tF, 5, 0.4);
    return out(V(s, lerp(1000, 980, olhaCocho), lerp(500, 560, olhaCocho), lerp(1.02, 1.18, olhaCocho), tx, ty), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 36-37. o ensaio: voltar como empregado; no balão, a roupa de filho some e fica a de servo
  function scEnsaio(t) {
    const T0 = at(36), tT = wt(36, 'tratame'), tF = wt(37, 'filho'), tS = wt(37, 'só'), boca = bocaQ(t, 36, 'tratame');
    const curva = EZ.over(prog(t, tT - 0.2, tT + 0.35)) * (1 - E.inOut(prog(t, fim(36), fim(36) + 0.5)));
    const fl = fig({ x: 720, y: 900, s: 0.95, c: FT, t, bob: resp(t, 1, 1.5), lean: -16 * curva, hy: 30 * curva + boca * 3, tilt: -6 * curva,
      face: { look: [0.2, lerp(0.3, 0.9, curva)], brow: [[-0.5, 0.8], [-0.5, 0.8]], curve: -0.35, open: boca, mw: 22, blink: piscar(t, 1.5) },
      armL: { to: [lerp(-108, -20, curva), lerp(-128, -190, curva)], front: curva > 0.2 }, armR: { to: [lerp(108, 20, curva), lerp(-128, -180, curva)], front: curva > 0.2 } });
    // balão (37): duas roupas penduradas; a de filho apaga, a de empregado fica
    const bal = kf(t, [[at(37) - 0.1, 0], [at(37) + 0.25, 1, E.out]]);
    const apaga = E.inOut(prog(t, tF - 0.1, tF + 0.5)), destaca = EZ.over(prog(t, tS - 0.1, tS + 0.4));
    const roupa = (x, cor, faixa, k) => G(x, 300, k, `<path d="M -10 -150 L 10 -150 L 10 -130" ${stk(6)}/><path d="M -70 -120 L 70 -120 L 100 120 L -100 120 Z" fill="${cor}" ${stk(6)}/>` + (faixa ? `<rect x="-86" y="-10" width="172" height="20" fill="${faixa}" ${stk(4)}/>` : '') + `<path d="M -70 -120 L -110 -40 L -84 -30 L -56 -80 Z M 70 -120 L 110 -40 L 84 -30 L 56 -80 Z" fill="${cor}" ${stk(5)}/>`);
    const dentro = rect(960, 0, 1000, 560, '#F6EFE0') + `<line x1="1080" y1="140" x2="1800" y2="140" stroke="#8A6642" stroke-width="8"/>` +
      OP(1 - apaga * 0.85, roupa(1260, FILHO.robe, FILHO.sash, 1)) + (apaga > 0.5 ? `<path d="M 1170 200 L 1350 420 M 1350 200 L 1170 420" stroke="#BB515E" stroke-width="14" stroke-linecap="round" opacity="${r3(apaga - 0.5)}"/>` : '') +
      roupa(1600, SERVO(0).robe, null, lerp(1, 1.12, destaca));
    const s = chiqueiro(t, { cx: 1500, porcos: [[1320, 820, 0.8, 1], [1660, 780, 0.75, -1]] }) + fl.tudo + sujo(720, 900, 0.95, 1) + balao(1450, 300, 450, 240, 860, 420, bal, dentro);
    return out(V(s, lerp(860, 1040, bal), 520, lerp(1.16, 1.04, bal)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 38. "Mas olha o que acontece.": a câmera vira rápida para a estrada
  function scOlha(t) {
    const T0 = at(38), k = E.inOut(prog(t, T0, fim(38)));
    const s = chiqueiro(t) + fig({ x: 600, y: 900, s: 0.95, c: FT, t, bob: resp(t), face: { look: [0.9, 0], brow: [[-0.2, 0.6], [-0.2, 0.6]], curve: -0.2, blink: piscar(t) } }).tudo + sujo(600, 900, 0.95);
    const borr = Math.sin(k * PI);
    return out(V(s, lerp(700, 1500, k), 520, lerp(1.1, 1.0, k), -60 * borr, 0) + (borr > 0.05 ? `<rect x="0" y="0" width="1920" height="1080" fill="#FFF4DA" opacity="${r3(0.08 * borr)}"/>` : ''), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 39. sai do meio dos porcos, levanta e vai, do jeito que estava
  function scLevanta(t) {
    const T0 = at(39), tS = wt(39, 'saiu'), tL = wt(39, 'levantou'), tF = wt(39, 'foi');
    const sobe = EZ.over(prog(t, tL - 0.15, tL + 0.35)), anda = prog(t, tF - 0.2, LIMITES[3] + 999) > 0 ? t - (tF - 0.2) : 0;
    const x = 760 + Math.max(0, anda) * 190;
    // antes de levantar ele está agachado entre os porcos (o corpo desce)
    const ag = 1 - sobe;
    const fl = fig({ x, y: 900 + 70 * ag, s: 0.95, c: FT, t, walk: anda > 0 ? t * 9 : null, bob: anda > 0 ? 0 : resp(t), squash: 0.18 * ag, lean: anda > 0 ? 5 : -6 * ag,
      face: { look: [lerp(0.2, 0.9, sobe), lerp(0.6, 0, sobe)], brow: [[-0.4, 0.7], [-0.4, 0.7]], curve: -0.3 + 0.15 * sobe, blink: piscar(t, 2) } });
    const lama = `<ellipse cx="${f1(x - 60)}" cy="905" rx="40" ry="8" fill="#6E5A44" opacity="${r3(anda > 0 ? 0.5 : 0)}"/>`;
    const s = chiqueiro(t, { porcos: [[520, 870, 0.95, 1], [1060, 860, 1.05, -1], [1380, 800, 0.9, 1], [1700, 830, 0.8, -1]] }) + lama + fl.tudo + sujo(x, 900 + 70 * ag, 0.95, 1);
    const k = prog(t, T0, at(40));
    return out(V(s, lerp(900, x + 120, E.inOut(prog(t, tF - 0.3, at(40)))), lerp(540, 520, k), lerp(1.12, 1.0, prog(t, tS, at(40)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 40. a chegada: o filho, de cabeça baixa, diz o discurso; o pai segura os ombros dele
  // (o abraço já aconteceu, na 1ª frase; aqui é o depois do abraço, os dois ainda juntos na estrada)
  function scDiscurso(t) {
    const T0 = at(40), tN = wt(40, 'não'), boca = falaEntre(t, tN - 0.05, fim(40));
    const fl = fig({ x: 1060, y: 900, s: 0.95, c: FT, t, bob: resp(t, 1, 1.2), lean: 8, hy: 18 + boca * 3, tilt: 10,
      face: { look: [-0.3, 0.9], ...TRISTE, open: boca, mw: 20, blink: piscar(t, 5) },
      armL: { to: [-40, -170], front: true }, armR: { to: [40, -170], front: true } });
    const pai = fig({ x: 760, y: 900, s: 1.0, c: PAI, t, bob: resp(t, 3, 1.5), lean: 6, tilt: 6,
      face: { look: [0.8, 0.4], brow: [[-0.25, 0.4], [-0.25, 0.4]], curve: 0.25, lid: 0.2, blink: piscar(t, 0.7) },
      armL: { to: [230, -300], hand: 'open', front: true }, armR: { to: [300, -280], hand: 'open', front: true } });
    const s = campo4(t, 'tarde', { seed: 23 }) + casaPai(320, 640, 0.55, t) + pai.tudo + fl.tudo + sujo(1060, 900, 0.95, 0.9);
    const k = prog(t, T0, tN);
    return out(V(s, lerp(860, 940, k), lerp(540, 470, k), lerp(1.08, 1.4, E.inOut(k))), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 40 (o texto registra só até...) e 41: o pergaminho; a parte do empregado não aparece
  function scPergaminho(t) {
    const T0 = wt(40, 'mas') - 0.15, tS = wt(40, 'só'), tN = wt(40, 'não');
    const lin = kf(t, [[T0, 4], [tS, 6, E.inOut], [fim(40), 9, E.inOut]]);
    const vazio = clamp(prog(t, at(41), at(41) + 0.4));
    const s = pergTexto(t, lin, vazio);
    const z = lerp(1.02, 1.3, E.inOut(prog(t, T0, fim(41))));
    return out(V(s, 960, lerp(520, 640, E.inOut(prog(t, tN, fim(41)))), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 42. o pai se vira para os servos: "Depressa!"; eles correm; roupa, anel, sandálias
  function scDepressa(t) {
    const T0 = at(42), tD = wt(42, 'depressa'), tR = wt(42, 'roupa'), tA = wt(42, 'anel'), tC = wt(42, 'calçados'), boca = bocaQ(t, 42, 'depressa');
    const vira = E.inOut(prog(t, T0 + 0.2, tD));
    const pai = fig({ x: 960, y: 900, s: 1.0, c: PAI, t, bob: resp(t, 3), flip: vira > 0.5, hy: boca * 4, lean: -4 * vira,
      face: { look: [vira > 0.5 ? 0.8 : 0.6, 0], brow: [[0.2, 0.6], [0.2, 0.6]], curve: 0.35, open: boca, mw: 28, wide: 0.3 * Math.sin(prog(t, tD - 0.1, tD + 0.4) * PI), blink: piscar(t, 2) },
      armR: { to: [lerp(108, 280, EZ.over(prog(t, tD - 0.15, tD + 0.2))), lerp(-128, -380, EZ.over(prog(t, tD - 0.15, tD + 0.2)))], hand: 'open' } });
    const fl = fig({ x: 1300, y: 900, s: 0.92, c: FT, t, bob: resp(t, 1, 1.2), tilt: 8, face: { look: [-0.6, 0.6], ...TRISTE, blink: piscar(t, 5) } });
    // servos entram correndo da casa (à esquerda) depois do "Depressa"
    const corr = (i) => { const p = prog(t, tD + 0.1 + i * 0.25, tD + 1.4 + i * 0.25); return p > 0 ? fig({ x: lerp(200, 520 - i * 120, E.out(p)), y: 900, s: 0.82, c: SERVO(i), t, walk: p < 1 ? t * 14 + i : null, lean: p < 1 ? 10 : 0, face: { look: [0.8, 0], curve: 0.3, blink: piscar(t, i) } }).tudo : ''; };
    const s = campo4(t, 'tarde', { seed: 23 }) + casaPai(80, 640, 0.6, t, { porta: 1 }) + corr(1) + corr(0) + pai.tudo + fl.tudo + sujo(1300, 900, 0.92, 0.9);
    const k = prog(t, T0, tR);
    return out(V(s, lerp(1000, 760, E.inOut(prog(t, tD, tR))), 520, lerp(1.15, 1.0, E.inOut(k))), { vig: 1.1 });
  }
  // a roupa: um servo veste a melhor roupa por cima dele (a cor passa de trapo a festa, de cima para baixo)
  function scRoupa(t) {
    const T0 = wt(42, 'roupa') - 0.2, k = E.inOut(prog(t, T0 + 0.1, wt(42, 'vistam') + 0.4));
    const id = 'b4r' + (UID++);
    const base = fig({ x: 960, y: 900, s: 1.0, c: FT, t, bob: resp(t), face: { look: [0.2, -0.2], brow: [[-0.3, 0.7], [-0.3, 0.7]], curve: lerp(-0.3, 0.1, k), wide: 0.3 * k, blink: piscar(t, 3) } });
    const nova = fig({ x: 960, y: 900, s: 1.0, c: FF, t, bob: resp(t), face: { look: [0.2, -0.2], brow: [[-0.3, 0.7], [-0.3, 0.7]], curve: lerp(-0.3, 0.1, k), wide: 0.3 * k, blink: piscar(t, 3) } });
    const yC = lerp(300, 920, k);
    const servo = fig({ x: 700, y: 900, s: 0.9, c: SERVO(0), t, bob: resp(t, 2), lean: 6, face: { look: [0.8, -0.2], curve: 0.4, blink: piscar(t, 1) }, armR: { to: [300, lerp(-420, -150, k)], hand: 'open', front: true } });
    let s = campo4(t, 'tarde', { seed: 23 }) + casaPai(-200, 640, 0.6, t, { porta: 1 }) + servo.tudo + base.tudo +
      `<clipPath id="${id}"><rect x="0" y="0" width="1920" height="${f1(yC)}"/></clipPath><g clip-path="url(#${id})">${nova.tudo}</g>` +
      `<path d="M 760 ${f1(yC)} L 1160 ${f1(yC)}" stroke="#E4B750" stroke-width="10" stroke-linecap="round" opacity="${r3(Math.sin(k * PI))}"/>`;
    s += brilhoC(960, 600, 360, 0.25 * k);
    return out(V(s, 900, 560, lerp(1.05, 1.15, k)), { vig: 1.1 });
  }
  // o anel: close das mãos (no traço do boneco: manga grossa, mão redonda); o pai põe o anel no dedo do filho
  const capsula = (x0, y0, x1, y1, w, cor) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${f1(w + 14)}" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${cor}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
  function scAnel(t) {
    const T0 = wt(42, 'anel') - 0.3, k = E.inOut(prog(t, T0 + 0.1, wt(42, 'dedo') + 0.1));
    let s = rect(-500, -400, 2920, 1900, '#4A3428') + brilhoC(960, 520, 760, 0.55);
    // a mão do filho: manga clara vindo da esquerda, mão aberta e o dedo esticado para a direita
    s += capsula(-300, 760, 700, 620, 150, FF.robe) + capsula(560, 640, 700, 620, 150, FF.trim);
    s += `<circle cx="790" cy="610" r="92" fill="${FF.skin}" ${stk(8)}/>` + capsula(860, 588, 1080, 560, 46, FF.skin) + capsula(760, 530, 800, 490, 40, FF.skin) + `<path d="M 840 640 q 40 10 60 -20 M 830 670 q 40 8 56 -18" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    // a mão do pai desce de cima à direita, segurando o anel entre os dedos
    const ax = lerp(1240, 1000, k), ay = lerp(240, 560, k);
    s += capsula(ax + 520, ay - 620, ax + 130, ay - 150, 170, PAI.robe) + capsula(ax + 200, ay - 230, ax + 130, ay - 150, 170, PAI.sash);
    s += `<circle cx="${f1(ax + 70)}" cy="${f1(ay - 80)}" r="96" fill="${PAI.skin}" ${stk(8)}/>` + capsula(ax + 20, ay - 40, ax + 6, ay + 4, 40, PAI.skin) + capsula(ax + 70, ay - 20, ax + 56, ay + 20, 40, PAI.skin);
    s += `<ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="24" ry="30" fill="none" stroke="${OL}" stroke-width="22"/><ellipse cx="${f1(ax)}" cy="${f1(ay)}" rx="24" ry="30" fill="none" stroke="url(#jzGold)" stroke-width="13"/>`;
    const brilha = Math.sin(prog(t, wt(42, 'dedo'), wt(42, 'dedo') + 0.6) * PI);
    s += brilhoEstrela(ax + 46, ay - 40, 1.3, brilha) + brilhoC(ax, ay, 170, 0.6 * brilha, 'jzGlowW');
    return out(V(s, 980, 520, lerp(1.0, 1.1, k)), { vig: 1.3 });
  }
  // as sandálias: a barra da roupa nova, as canelas e os pés descalços; um servo calça as sandálias
  function scSandalias(t) {
    const T0 = wt(42, 'calçados') - 0.25, k = E.inOut(prog(t, T0 + 0.1, fim(42) - 0.1));
    let s = rect(-500, -400, 2920, 1900, '#CFC08E') + rect(-500, 640, 2920, 900, '#BFAE7E') + `<line x1="-500" y1="640" x2="2420" y2="640" stroke="#A8955E" stroke-width="5"/>` + brilhoC(960, 600, 720, 0.3);
    [[790, 0], [1130, 1]].forEach(([x, i]) => { s += capsula(x, 300, x + (i ? 10 : -10), 690, 96, FF.skin); });
    s += `<path d="M 560 -200 L 1360 -200 L 1420 360 Q 960 420 500 360 Z" fill="${FF.robe}" ${stk(8)}/><path d="M 512 340 Q 960 400 1408 340" stroke="${FF.trim}" stroke-width="18" fill="none"/>`;
    [[780, 730], [1140, 730]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y}" rx="120" ry="56" fill="${FF.skin}" ${stk(8)}/><ellipse cx="${x - 30}" cy="${y - 6}" rx="40" ry="14" fill="#6E5A44" opacity="${r3(0.5 * (1 - k))}"/>`; });
    const sy = lerp(1000, 760, k);
    [[780, sy], [1140, sy + 24 * (1 - k)]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${f1(y + 20)}" rx="140" ry="34" fill="#8A5A33" ${stk(7)}/><path d="M ${x - 96} ${f1(y - 4)} Q ${x} ${f1(y - 64)} ${x + 96} ${f1(y - 4)}" fill="none" stroke="#6B4224" stroke-width="22" stroke-linecap="round"/>`; });
    // as mãos do servo, trazendo as sandálias de baixo
    s += capsula(200, sy + 260, 620, sy + 90, 130, SERVO(0).robe) + `<circle cx="660" cy="${f1(sy + 70)}" r="70" fill="${SERVO(0).skin}" ${stk(7)}/>`;
    return out(V(s, 960, 520, lerp(1.0, 1.06, k)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 43. "Tragam o novilho... festa e comemorar": o novilho vem, as luzes acendem, o pai abre os braços
  function scNovilho(t) {
    const T0 = at(43), tN = wt(43, 'novilho'), tV = wt(43, 'vamos'), tC = wt(43, 'comemorar'), boca = bocaQ(t, 43, 'tragam');
    const nv = prog(t, tN - 0.3, tV + 0.4);
    const luz = E.inOut(prog(t, tV - 0.1, tC + 0.3));
    const abre = EZ.over(prog(t, tC - 0.25, tC + 0.25));
    const pai = fig({ x: 1180, y: 900, s: 0.95, c: PAI, t, bob: resp(t, 1), hy: boca * 4, tilt: 4 * abre,
      face: { look: [-0.5, -0.1], brow: [[0.1, 0.7], [0.1, 0.7]], curve: 0.5 + 0.3 * abre, open: boca, mw: 28, eyes: abre > 0.6 && boca < 0.2 ? 'feliz' : null, blink: piscar(t, 2) },
      armL: { to: [lerp(-108, -300, abre), lerp(-128, -420, abre)], hand: 'open' }, armR: { to: [lerp(108, 300, abre), lerp(-128, -420, abre)], hand: 'open' } });
    const servo = fig({ x: lerp(-200, 480, E.out(nv)), y: 900, s: 0.82, c: SERVO(2), t, walk: nv > 0 && nv < 1 ? t * 9 : null, face: { look: [0.6, 0], curve: 0.4, blink: piscar(t, 3) }, armR: { to: [170, -200], hand: 'fist' } });
    const nvx = lerp(-480, 220, E.out(nv));
    const corda = `<path d="M ${f1(lerp(-200, 480, E.out(nv)) + 140)} 720 Q ${f1(nvx + 330)} 790 ${f1(nvx + 230)} 760" stroke="#8A6642" stroke-width="6" fill="none"/>`;
    let s = campo4(t, 'tarde', { seed: 23, sol: true }) + veu(0.25 * luz, '#2A1830') + casaPai(1500, 660, 0.62, t, { luz, porta: 1 });
    s += [[1100, 640], [1900, 650]].map(([x, y], i) => lampPe(x, y, 0.6, t + i, luz < 0.3)).join('');
    s += novilho(nvx, 900, 0.9, t, 1, nv > 0 && nv < 1 ? t * 8 : null) + corda + servo.tudo + pai.tudo + notas(1500, 380, t, luz, 5);
    return out(V(s, lerp(860, 1040, E.inOut(prog(t, T0, tC))), 520, lerp(1.0, 1.06, prog(t, T0, fim(43)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 44. o contraste: no chiqueiro, ninguém dava nada; em casa, roupa, anel, sandália e festa
  function scContraste(t) {
    const T0 = at(44), tE = wt(44, 'em'), div = E.inOut(prog(t, tE - 0.3, tE + 0.3));
    const tR = wt(44, 'roupa'), tA = wt(44, 'anel'), tS = wt(44, 'sandália'), tF = wt(44, 'festa');
    // metade de cima, à esquerda: o chiqueiro, ele sozinho
    const L = chiqueiro(t, { hora: 'tarde' }) + fig({ x: 760, y: 900, s: 0.95, c: FT, t, bob: resp(t), tilt: 6, face: { ...TRISTE, blink: piscar(t, 2) } }).tudo + sujo(760, 900, 0.95);
    // à direita: a casa com a festa, ele vestido
    const pop = (tt) => EZ.over(prog(t, tt - 0.1, tt + 0.25));
    const icones = [[tR, (x, y, k) => G(x, y, k, `<path d="M -50 -70 L 50 -70 L 70 70 L -70 70 Z" fill="${FF.robe}" ${stk(5)}/><rect x="-60" y="-6" width="120" height="14" fill="${FF.sash}" ${stk(3)}/>`)],
      [tA, (x, y, k) => G(x, y, k, `<ellipse cx="0" cy="0" rx="40" ry="44" fill="none" stroke="${OL}" stroke-width="22"/><ellipse cx="0" cy="0" rx="40" ry="44" fill="none" stroke="url(#jzGold)" stroke-width="13"/>`)],
      [tS, (x, y, k) => G(x, y, k, `<ellipse cx="-30" cy="10" rx="30" ry="56" fill="#8A5A33" ${stk(5)}/><ellipse cx="34" cy="0" rx="30" ry="56" fill="#8A5A33" ${stk(5)}/>`)],
      [tF, (x, y, k) => G(x, y, k, `<circle cx="0" cy="0" r="56" fill="url(#jzGold)" ${stk(5)}/><path d="M -20 -20 l 0 40 m 20 -50 l 0 50 m 20 -40 l 0 40" ${stk(8)}/>`)]];
    let R = campo4(t, 'tarde', { seed: 31 }) + veu(0.2, '#2A1830') + casaPai(1450, 660, 0.6, t, { luz: 1, porta: 1 }) + notas(1450, 380, t, 1, 4);
    R += fig({ x: 1200, y: 900, s: 0.95, c: FF, t, bob: resp(t, 1), face: { look: [0.3, -0.2], curve: 0.3, brow: [[-0.1, 0.6], [-0.1, 0.6]], blink: piscar(t, 4) } }).tudo;
    R += fig({ x: 980, y: 900, s: 0.98, c: PAI, t, bob: resp(t, 3), face: { look: [0.6, 0], curve: 0.5, blink: piscar(t, 1) }, armR: { to: [200, -250], hand: 'open', front: true } }).tudo;
    icones.forEach(([tt, f], i) => { const k = pop(tt); if (k > 0.01) R += OP(clamp(k * 1.5), f(780 + i * 190, 190, k * 0.85)); });
    const id = 'b4d' + (UID++), xd = lerp(1920, 960, div);
    const s = V(L, 900, 540, 1.05) + `<clipPath id="${id}"><rect x="${f1(xd)}" y="0" width="1920" height="1080"/></clipPath><g clip-path="url(#${id})">${V(R, 600, 540, 1.0)}</g>` +
      (div > 0.01 ? `<line x1="${f1(xd)}" y1="0" x2="${f1(xd)}" y2="1080" stroke="#FFF6E8" stroke-width="10"/>` : '');
    return out(s, { vig: 1 });
  }

  // ---------------------------------------------------------------- 45. "Tudo antes de qualquer conserto.": o pai abraçando o filho de roupa nova, ainda abatido
  function scAntes(t) {
    const T0 = at(45), k = prog(t, T0, at(46));
    const fl = fig({ x: 1010, y: 900, s: 0.98, c: FF, t, bob: resp(t, 1), tilt: -6, face: { look: [-0.4, 0.3], brow: [[-0.4, 0.7], [-0.4, 0.7]], curve: -0.05, lid: 0.3, blink: piscar(t, 3) } });
    const pai = fig({ x: 820, y: 900, s: 1.0, c: PAI, t, bob: resp(t, 2), tilt: 8, lean: 4, face: { look: [0.6, 0.2], curve: 0.45, lid: 0.25, blink: piscar(t, 1) }, armR: { to: [260, -300], hand: 'open', front: true } });
    const s = campo4(t, 'tarde', { seed: 31 }) + veu(0.2, '#2A1830') + casaPai(1550, 660, 0.6, t, { luz: 1, porta: 1 }) + notas(1550, 380, t, 0.7, 4) + pai.tudo + fl.tudo + sujo(1010, 900, 0.98, 0.4);
    return out(V(s, 920, lerp(560, 480, E.inOut(k)), lerp(1.12, 1.45, E.inOut(k))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 46. arrependido, mas não consertado; e a festa não esperou o conserto
  function scConserto(t) {
    const T0 = at(46), tM = wt(46, 'mas'), tE = wt(46, 'e'), tN = wt(46, 'esperou');
    const curva = EZ.over(prog(t, T0 + 0.1, T0 + 0.6)) * (1 - E.inOut(prog(t, tE - 0.2, tE + 0.4)));
    const festa = E.inOut(prog(t, tE - 0.1, tN + 0.3));
    const fl = fig({ x: 960, y: 900, s: 1.0, c: FF, t, bob: resp(t, 1), lean: -12 * curva, hy: 24 * curva, tilt: -6 * curva,
      face: { look: [0, lerp(0.2, 0.8, curva)], brow: [[-0.5, 0.8], [-0.5, 0.8]], curve: lerp(-0.3, 0.2, festa), lid: 0.3 * curva, blink: piscar(t, 2) },
      armL: { to: [-30, -250], hand: 'open', front: true }, armR: { to: [lerp(108, 30, curva), lerp(-128, -260, curva)], front: curva > 0.2 } });
    // a festa entra em volta dele: os servos, as lamparinas, as notas
    const svc = (i, x, d) => OP(festa, fig({ x, y: 900, s: 0.8, c: SERVO(i), t, flip: d < 0, bob: -Math.abs(Math.sin(t * 6 + i)) * 10, face: { curve: 0.5, eyes: 'feliz', blink: 0 }, armL: { to: [-200, -380], hand: 'open' }, armR: { to: [200, -380], hand: 'open' } }).tudo);
    let s = campo4(t, 'noite', { seed: 31, lua: false }) + brilhoC(960, 500, 900, 0.35 + 0.4 * festa) + casaPai(960, 640, 0.55, t, { luz: lerp(0.3, 1, festa), porta: 1, noite: true });
    s += [[300, 660], [1620, 660]].map(([x, y], i) => lampPe(x, y, 0.65, t + i, festa < 0.4)).join('') + svc(0, 520, 1) + svc(1, 1400, -1) + fl.tudo + sujo(960, 900, 1.0, 0.35) + notas(960, 330, t, festa, 6);
    return out(V(s, 960, lerp(520, 540, festa), lerp(1.35, 1.0, E.inOut(prog(t, tM, tN + 0.4)))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[3], b: at(33), f: scCap, ref: null, cut: true, dark: true },
    { a: at(33), b: at(34), f: scLista, ref: null, cut: true, dark: true },
    { a: at(34), b: at(35), f: scPlano, ref: 'Lucas 15:17-19', cut: true, dark: false },
    { a: at(35), b: at(36), f: scFome, ref: null, cut: true, dark: false },
    { a: at(36), b: at(38), f: scEnsaio, ref: null, cut: true, dark: false },
    { a: at(38), b: at(39), f: scOlha, ref: null, cut: true, dark: false },
    { a: at(39), b: at(40), f: scLevanta, ref: 'Lucas 15:20', cut: true, dark: false },
    { a: at(40), b: wt(40, 'mas') - 0.15, f: scDiscurso, ref: 'Lucas 15:21', cut: true, dark: false },
    { a: wt(40, 'mas') - 0.15, b: at(42), f: scPergaminho, ref: null, cut: true, dark: true },
    { a: at(42), b: wt(42, 'roupa') - 0.2, f: scDepressa, ref: 'Lucas 15:22', cut: true, dark: false },
    { a: wt(42, 'roupa') - 0.2, b: wt(42, 'anel') - 0.3, f: scRoupa, ref: null, cut: true, dark: false },
    { a: wt(42, 'anel') - 0.3, b: wt(42, 'calçados') - 0.25, f: scAnel, ref: null, cut: true, dark: true },
    { a: wt(42, 'calçados') - 0.25, b: at(43), f: scSandalias, ref: null, cut: true, dark: false },
    { a: at(43), b: at(44), f: scNovilho, ref: 'Lucas 15:23', cut: true, dark: false },
    { a: at(44), b: at(45), f: scContraste, ref: null, cut: true, dark: false },
    { a: at(45), b: at(46), f: scAntes, ref: null, cut: true, dark: false },
    { a: at(46), b: LIMITES[4], f: scConserto, ref: null, cut: true, dark: true },
  ];

  // ---------------------------------------------------------------- efeitos sonoros, no quadro da animação
  const som = [
    [at(32) + 0.3, 'tambor', 0.55],
    [wt(33, 'primeiro') + 0.05, 'escrita', 0.4, 1.2], [sub(33, 2)[0] + 0.05, 'escrita', 0.4, 1.2], [sub(33, 3)[0] + 0.2, 'escrita', 0.45, 1.6],
    [at(34) + 0.05, 'porcos', 0.35, 3.0],
    [wt(35, 'fome') - 0.05, 'coracao', 0.4], [sub(35, 2)[0] - 0.1, 'whoosh2', 0.35], [sub(35, 2)[0] + 0.4, 'comer', 0.3], [sub(35, 4)[0] + 0.1, 'porcos', 0.4, 2.0],
    [wt(37, 'filho') + 0.1, 'whoosh2', 0.3],
    [at(38) + 0.05, 'whoosh2', 0.5],
    [wt(39, 'saiu') + 0.1, 'porcos', 0.35, 1.5], [wt(39, 'levantou') - 0.05, 'pano', 0.45], [wt(39, 'foi') - 0.1, 'passos_terra', 0.4, 2.0],
    [wt(40, 'mas') - 0.1, 'pergaminho', 0.5], [at(41) + 0.1, 'coracao', 0.35],
    [wt(42, 'depressa') - 0.05, 'corrida', 0.5], [wt(42, 'roupa') - 0.05, 'pano', 0.6], [wt(42, 'dedo') - 0.05, 'tinido_a', 0.5], [wt(42, 'calçados') + 0.1, 'pano', 0.35],
    [wt(43, 'novilho') - 0.2, 'passos_terra', 0.35, 1.6], [wt(43, 'vamos') - 0.1, 'festa', 0.35, 3.0], [wt(43, 'comemorar'), 'ceu_abre', 0.35],
    [wt(44, 'em') - 0.25, 'whoosh2', 0.45], [wt(44, 'roupa'), 'tinido_a', 0.25], [wt(44, 'anel'), 'tinido_a', 0.3], [wt(44, 'sandália'), 'tinido_a', 0.25], [wt(44, 'festa'), 'festa', 0.4, 2.0],
    [wt(46, 'e') - 0.05, 'festa', 0.45, 4.0],
  ];
  return { cenas, som };
})();
