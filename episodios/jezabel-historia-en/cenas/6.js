// ====================================================================== bloco 6: a janela (frases 77 a 92)
// 2 Kings 9:30-37 e 1 Kings 16:9-18 (Zinri). Adaptado do episodios/jezabel-detalhe (o espelho, o portão, a provocação,
// os funcionários, a ordem, a queda em três planos, a noite), refeito para 16:9.
const BLOCO_6 = (() => {
  // câmera que põe o ponto (fx, fy) do mundo no ponto (sx, sy) da tela, com zoom z
  const camF = (svg, fx, fy, z, sx = 960, sy = 540, tx = 0, ty = 0) => cam(svg, fx, fy, z, sx - fx + tx, sy - fy + ty);
  const borra = (s, n = 3) => `<g filter="url(#jzBlur${n})">${s}</g>`;
  // hora de uma palavra (como o wordTime, mas lida direto do SEGS: os CHUNKS ainda não existem quando o bloco carrega)
  const pal = (i, w, d = 0) => {
    const ws = SEGS[i][2].split('|').join(' ').split(/\s+/).filter(Boolean), tt = SEGS[i][4];
    const k = ws.findIndex((x) => x.replace(/[^\p{L}]/gu, '').toLowerCase() === w.toLowerCase());
    if (k < 0 || !tt || tt.length !== ws.length) { console.error(`bloco 6: palavra "${w}" não achada na frase ${i}`); return SEGS[i][0] + d; }
    return tt[k] - 0.04 + d;
  };
  const fadeTela = (op, cor = '#000') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');

  // ------------------------------------------------------------------ os cortes
  const K = {
    a: LIMITES[5],
    jan: pal(77, 'The', -0.1),            // "A da janela."
    quarto: at(78),                     // "Quando soube que Jeú..."
    espelho: wt(78, 'Jezebel') - 0.2,       // "Jezabel pintou os olhos"
    fora: pal(78, 'looked', 0.45),        // "...ficou olhando de uma janela do palácio."
    portao: seg(79) - 0.12,             // "Quando ele passou pelo portão"
    provoca: pal(79, 'Have', -0.3),      // "Como vai, Zinri..."
    zinri: at(80), zinri2: pal(80, 'who', -0.1), zinri3: wt(80, 'to') - 0.1,
    close: at(81), close2: wt(81, 'They') - 0.2,
    jeu: at(82), servos: at(83), ordem: at(84), jogam: at(85),
    corte: seg(85) + 0.52, baque: seg(85) + 1.42, coroa: seg(85) + 1.87,
    chao: at(86), olham: wt(86, 'And') - 0.15,
    entra: at(87), come: pal(87, 'ate', -0.3), manda: at(88),
    noite: at(89), param: wt(89, 'And') - 0.15, rostos: wt(89, 'her#3') - 0.12,
    conta: at(90), diz: at(91), elias: wt(91, 'servant') - 0.12, diz2: wt(91, 'will') - 0.12,
    cova: at(92), cova2: pal(92, 'But', -0.15), b: LIMITES[6],
  };

  // personagens só deste bloco: Elá, o rei que Zinri matou (1 Kings 16:8-10), e Zinri, oficial dos carros
  const ELA = { skin: '#C08A5C', hair: '#3A2A22', hairType: 'short', beard: true, beardLen: 6, robe: '#7A5A2A', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#BB515E', '#E4B750'], shoe: '#4A3222' };
  const ZINRI = { skin: '#B98256', hair: '#2A1D16', hairType: null, beard: true, beardLen: 2, helmet: true, faceDy: 8, robe: '#4C5A6B', costume: 'guerreiro', cloak: '#34405A', sleeve: '#3E4A5A', trim: '#C9A45A', shoe: '#2A2A30' };
  const bigaJeu = (o) => biga({ ...o, rider: { c: JEU, ...(o.rider || {}) } });

  // ------------------------------------------------------------------ peças do bloco
  // tocha na mão (x, y = a mão)
  const tocha = (t) => (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 110)}" ${stk(17)}/><line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 110)}" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(x - 20)} ${f1(y - 100)} L ${f1(x + 20)} ${f1(y - 100)} L ${f1(x + 14)} ${f1(y - 130)} L ${f1(x - 14)} ${f1(y - 130)} Z" fill="#3A2618" ${stk(5)}/><path d="M ${f1(x)} ${f1(y - 126)} C ${f1(x - 30)} ${f1(y - 160)} ${f1(x - 4)} ${f1(y - 196)} ${f1(x + Math.sin(t * 9) * 6)} ${f1(y - 236 + Math.sin(t * 15) * 10)} C ${f1(x + 24)} ${f1(y - 186)} ${f1(x + 32)} ${f1(y - 156)} ${f1(x)} ${f1(y - 126)} Z" fill="#FFB43C" ${stk(5)}/><path d="M ${f1(x)} ${f1(y - 132)} C ${f1(x - 12)} ${f1(y - 152)} ${f1(x)} ${f1(y - 172)} ${f1(x + 2)} ${f1(y - 190)} C ${f1(x + 12)} ${f1(y - 168)} ${f1(x + 12)} ${f1(y - 150)} ${f1(x)} ${f1(y - 132)} Z" fill="#FFF0B3"/>`;
  // pá (cabo inclinado, lâmina embaixo); x, y = o meio do cabo
  const pa = (x, y, s, rot) => G(x, y, s, `<line x1="0" y1="-150" x2="0" y2="120" ${stk(16)}/><line x1="0" y1="-150" x2="0" y2="120" stroke="#9A6A3A" stroke-width="8" stroke-linecap="round"/><path d="M -30 116 L 30 116 L 26 196 Q 0 222 -26 196 Z" fill="#8A8C93" ${stk(5)}/><path d="M -14 128 L -12 190" stroke="#C9CBD2" stroke-width="5" stroke-linecap="round"/>`, rot);
  // pano de enterro dobrado (de lado: uma trouxa branca)
  const panoDobrado = (x, y, s, rot = 0) => G(x, y, s, `<path d="M -90 -30 Q -94 -56 -60 -58 L 70 -58 Q 96 -56 92 -30 L 96 26 Q 96 40 80 40 L -80 40 Q -96 40 -94 26 Z" fill="#EFE6DA" ${stk(6)}/><path d="M -88 -12 L 90 -12 M -90 12 L 92 12" stroke="#C9BBAE" stroke-width="5"/>`, rot);
  // flâmula comprida pendurada no muro (cauda de andorinha), balançando
  function flamula(x, y, h, t, cor) {
    const w = 120, sw = Math.sin(t * 1.4) * 8, sw2 = Math.sin(t * 1.4 + 0.8) * 14;
    return `<rect x="${x - w / 2 - 16}" y="${y - 14}" width="${w + 32}" height="22" rx="10" fill="#6B4A33" ${stk(5)}/>` +
      `<path d="M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${f1(x + w / 2 + sw)} ${f1(y + h)} L ${f1(x + sw2)} ${f1(y + h - 70)} L ${f1(x - w / 2 + sw)} ${f1(y + h)} Z" fill="${cor}" ${stk(6)}/>` +
      `<path d="M ${x - w / 2 + 18} ${y + 60} L ${f1(x - w / 2 + 18 + sw * 0.6)} ${f1(y + h - 40)} M ${x + w / 2 - 18} ${y + 60} L ${f1(x + w / 2 - 18 + sw * 0.6)} ${f1(y + h - 40)}" stroke="#E4B750" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="${f1(x + sw * 0.4)}" cy="${f1(y + h * 0.4)}" r="34" fill="none" stroke="#E4B750" stroke-width="9"/>`;
  }
  // trepadeira subindo o muro
  function trepadeira(x, y0, y1) {
    let s = `<path d="M ${x} ${y0} C ${x - 40} ${f1(y0 - (y0 - y1) * 0.3)} ${x + 50} ${f1(y0 - (y0 - y1) * 0.6)} ${x - 10} ${y1}" fill="none" stroke="#4E6B3A" stroke-width="12" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const u = i / 8, yy = lerp(y0, y1, u), xx = x + Math.sin(u * 7) * 26 + (i % 2 ? 26 : -24); s += `<ellipse cx="${f1(xx)}" cy="${f1(yy)}" rx="28" ry="15" fill="${i % 2 ? '#5F7F45' : '#6E8A4A'}" ${stk(4)} transform="rotate(${i % 2 ? 30 : -30} ${f1(xx)} ${f1(yy)})"/>`; }
    return s;
  }

  // ------------------------------------------------------------------ A. a janela de perto (sempre a mesma moldura)
  // Arco com o centro em JP.x, raio JP.r, topo em JP.apex e soleira em JP.sill. Ela fica em JW; os funcionários em SV.
  const JP = { x: 960, r: 340, apex: 30, sill: 760 };
  const JW = { x: 960, s: 1.3, cabeca: 409 };
  const SV = [{ x: 742, s: 1.18, cab: 282 }, { x: 1178, s: 1.18, cab: 282 }, { x: 1112, s: 1.0, cab: 170 }];
  const ESC = JW.s / 1.7;                         // escala das contas copiadas do jezabel-detalhe (lá a janela tinha ela em 1,7)
  const vao = (r = JP.r, ex = 0) => `M ${JP.x - r} ${JP.sill + 20} L ${JP.x - r} ${JP.apex + JP.r - ex} A ${r} ${r} 0 0 1 ${JP.x + r} ${JP.apex + JP.r - ex} L ${JP.x + r} ${JP.sill + 20} Z`;
  function janelaPerto(t, dentro = '', frente = '', o = {}) {
    let s = muro(-500, -400, 2420, 1480, MURO, 78, 96);
    // luz quente da tarde vindo da esquerda, sombra do outro lado
    s += `<circle cx="-200" cy="200" r="1300" fill="url(#jzGlowW)" opacity="0.32"/><rect x="1400" y="-400" width="1100" height="1900" fill="#3A1E14" opacity="0.08"/>`;
    s += flamula(300, -40, 700, t, '#8E2F45') + flamula(1620, -40, 700, t + 1.3, '#8E2F45') + trepadeira(1460, 1480, 120);
    s += `<path d="${vao(JP.r + 58, 58)}" fill="${shade(MURO.base, 0.86)}" ${stk(9)}/>`;
    for (let i = 1; i < 9; i++) { const a = Math.PI + (i / 9) * Math.PI, cy = JP.apex + JP.r; s += `<line x1="${f1(JP.x + Math.cos(a) * (JP.r + 2))}" y1="${f1(cy + Math.sin(a) * (JP.r + 2))}" x2="${f1(JP.x + Math.cos(a) * (JP.r + 56))}" y2="${f1(cy + Math.sin(a) * (JP.r + 56))}" stroke="${MURO.line}" stroke-width="5"/>`; }
    const id = 'j6v' + (UID++);
    s += `<clipPath id="${id}"><path d="${vao()}"/></clipPath><path d="${vao()}" fill="#3A2228"/><g clip-path="url(#${id})">`;
    s += `<rect x="${JP.x - JP.r}" y="0" width="${JP.r * 2}" height="900" fill="url(#jzFade)" opacity="0.5"/>`;
    s += cortina(JP.x - JP.r, 30, 150, 760, t + (o.vento || 0) * t * 0.6, '#7A2A3C') + cortina(JP.x + JP.r - 150, 30, 150, 760, t + 1.4 + (o.vento || 0) * t * 0.6, '#7A2A3C', -1);
    s += (o.fundo || '') + `<rect x="${JP.x - JP.r}" y="560" width="${JP.r * 2}" height="220" fill="url(#jzFade)"/><rect x="${JP.x - JP.r}" y="690" width="${JP.r * 2}" height="100" fill="#1A0E14"/>` + dentro + `</g>`;
    s += `<path d="${vao()}" fill="none" ${stk(11)}/>`;
    // pano pendurado e parapeito
    s += `<path d="M ${JP.x - JP.r + 20} ${JP.sill + 40} L ${JP.x + JP.r - 20} ${JP.sill + 40} L ${JP.x + JP.r - 20} 1500 L ${JP.x - JP.r + 20} 1500 Z" fill="#8E2F45" ${stk(9)}/><circle cx="${JP.x}" cy="${JP.sill + 230}" r="70" fill="none" stroke="#E4B750" stroke-width="16"/>`;
    s += `<rect x="${JP.x - JP.r - 80}" y="${JP.sill}" width="${JP.r * 2 + 160}" height="56" rx="14" fill="${shade(MURO.base, 0.8)}" ${stk(9)}/><rect x="${JP.x - JP.r - 80}" y="${JP.sill + 40}" width="${JP.r * 2 + 160}" height="16" rx="8" fill="#000" opacity="0.14"/>`;
    return s + frente;
  }
  function servoJan(i, t, o = {}) {
    const v = SV[i];
    return fig({ x: v.x + (o.dx || 0), y: v.cab + 398 * v.s + (o.dy || 0), s: v.s, c: SERVO(i), noShadow: true, t, bob: Math.sin(t * 2.6 + i) * 2, ...o });
  }
  const jezJanela = (t, o = {}) => fig({ x: JW.x, y: JW.cabeca + 398 * JW.s, s: JW.s, c: JEZ, crown: true, noShadow: true, t, ...o });

  // ------------------------------------------------------------------ B. o quarto dela, aberto
  // penteadeira com espelho à esquerda, janela no meio (com a estrada de Jezreel lá fora), porta à direita
  const QJ = { jx: 1060, jw: 300, jtopo: 250, jbase: 650, porta: 1640, chao: 800 };
  function quartoRainha(t, o = {}) {
    const P = '#8A4A44';
    let s = rect(-500, -400, 2920, 1900, P);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 19; c++) { const x = c * 150 - (r % 2) * 75 - 300, y = 90 + r * 96; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#9A5450" opacity="0.8"/>`; }
    s += rect(-500, -400, 2920, 440, '#6A3236') + rect(-500, 36, 2920, 24, 'url(#jzGold)', stk(4.5));
    // tapeçaria atrás da penteadeira
    s += rect(80, 130, 460, 520, '#7E2E36', stk(7));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 160 + c * 150, y = 200 + r * 120; s += `<path d="M ${x} ${y - 40} L ${x + 40} ${y} L ${x} ${y + 40} L ${x - 40} ${y} Z" fill="${(r + c) % 2 ? '#A2464C' : '#C68A3A'}" stroke="#5A1F25" stroke-width="3"/>`; }
    s += rect(80, 130, 460, 28, 'url(#jzGold)', stk(5)) + rect(80, 622, 460, 28, 'url(#jzGold)', stk(5));
    // janela: o céu da tarde, os morros e a estrada que vem para Jezreel
    const d = arcoW(QJ.jx, QJ.jw, QJ.jtopo, QJ.jbase), id = 'j6q' + (UID++);
    s += `<path d="${arcoW(QJ.jx, QJ.jw + 50, QJ.jtopo - 26, QJ.jbase)}" fill="#B9894A" ${stk(7)}/>`;
    let fora = `<rect x="${QJ.jx - 200}" y="${QJ.jtopo - 20}" width="400" height="460" fill="url(#jzSkyGold)"/><circle cx="${QJ.jx + 70}" cy="${QJ.jtopo + 130}" r="110" fill="url(#jzGlowW)" opacity="0.8"/><circle cx="${QJ.jx + 70}" cy="${QJ.jtopo + 130}" r="26" fill="#FFF6D6"/>`;
    fora += hills(560, 22, 0.012, 5, '#C8A07A', 0, QJ.jx - 200, QJ.jx + 200) + hills(600, 14, 0.02, 7, '#B98E66', 0, QJ.jx - 200, QJ.jx + 200);
    fora += `<path d="M ${QJ.jx - 200} 612 Q ${QJ.jx} 596 ${QJ.jx + 200} 604" fill="none" stroke="#E6CDA4" stroke-width="7"/>`;
    if (o.poeira > 0) { const px = lerp(QJ.jx + 190, QJ.jx - 90, o.poeira); fora += rastro(px + 14, 604, t, { n: 7, len: 130, s: 0.34, rate: 2.2, dir: 1, c: '#F2E4C8' }) + bigaJeu({ x: px, y: 610, s: 0.14, gallop: t * 15, spin: t * 26, t, flip: true }); }
    s += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${fora}</g><path d="${d}" fill="none" ${stk(8)}/><rect x="${QJ.jx - QJ.jw / 2 - 26}" y="${QJ.jbase - 8}" width="${QJ.jw + 52}" height="30" rx="8" fill="#B9894A" ${stk(6)}/>`;
    s += `<path d="M ${QJ.jx - 140} 290 L ${QJ.jx + 140} 290 L ${QJ.jx + 380} 1480 L ${QJ.jx - 520} 1480 Z" fill="url(#jzBeam)" opacity="0.5"/>` + ciscos(t, QJ.jx - 300, 300, 600, 600, 18, 9);
    s += cortina(QJ.jx - QJ.jw / 2 - 90, 200, 110, 520, t, '#C68A3A') + cortina(QJ.jx + QJ.jw / 2 - 20, 200, 110, 520, t + 1, '#C68A3A', -1);
    // porta
    const p = QJ.porta;
    s += `<path d="M ${p - 150} ${QJ.chao + 70} L ${p - 150} 460 C ${p - 150} 340 ${p + 150} 340 ${p + 150} 460 L ${p + 150} ${QJ.chao + 70} Z" fill="#B9894A" ${stk(7)}/><path d="M ${p - 118} ${QJ.chao + 70} L ${p - 118} 470 C ${p - 118} 376 ${p + 118} 376 ${p + 118} 470 L ${p + 118} ${QJ.chao + 70} Z" fill="#2A1A1E" ${stk(6)}/>`;
    s += `<path d="M ${p + 118} ${QJ.chao + 70} L ${p + 118} 470 L ${p + 210} 430 L ${p + 210} ${QJ.chao + 110} Z" fill="#7A563C" ${stk(7)}/>` + [0, 1, 2].map((i) => `<line x1="${p + 140 + i * 24}" y1="${462 - i * 10}" x2="${p + 140 + i * 24}" y2="${QJ.chao + 78 + i * 12}" stroke="#5A3E2A" stroke-width="5"/>`).join('');
    // chão
    s += rect(-500, QJ.chao, 2920, 700, 'url(#jzPiso)') + `<line x1="-500" y1="${QJ.chao}" x2="2420" y2="${QJ.chao}" ${stk(7)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 170}" y1="${QJ.chao}" x2="${960 + i * 520}" y2="1480" stroke="#22141A" stroke-width="4" opacity="0.5"/>`;
    s += `<path d="M 380 900 L 1460 900 L 1700 1480 L 140 1480 Z" fill="#8E2F45" ${stk(6)}/><path d="M 410 900 L 440 900 L 220 1480 L 170 1480 Z M 1400 900 L 1430 900 L 1660 1480 L 1610 1480 Z" fill="#E4B750" opacity="0.85"/>`;
    // penteadeira: mesa, espelho em pé, potes e a coroa na almofada
    s += `<path d="M 170 ${QJ.chao - 140} L 170 380 A 120 120 0 0 1 410 380 L 410 ${QJ.chao - 140} Z" fill="url(#jzBronze)" ${stk(8)}/><path d="M 196 ${QJ.chao - 150} L 196 384 A 94 94 0 0 1 384 384 L 384 ${QJ.chao - 150} Z" fill="#CFE3F7" ${stk(6)}/><path d="M 220 600 L 330 330 L 360 330 L 250 600 Z" fill="#FFFFFF" opacity="0.3"/>`;
    s += rect(110, QJ.chao - 150, 400, 40, '#6B4A33', stk(7)) + rect(130, QJ.chao - 110, 30, 180, '#5A3E2A', stk(6)) + rect(460, QJ.chao - 110, 30, 180, '#5A3E2A', stk(6));
    s += potinho(160, QJ.chao - 150, 0.85) + potinho(470, QJ.chao - 150, 0.7) + lamparina(250, QJ.chao - 150, 0.55, t);
    if (o.coroa !== false) s += `<path d="M 340 ${QJ.chao - 150} C 340 ${QJ.chao - 186} 470 ${QJ.chao - 186} 470 ${QJ.chao - 150} Z" fill="#2383E2" ${stk(5)}/>` + G(405, QJ.chao - 172, 0.6, crownSvg(JEZ.gems, 0.4 + 0.4 * Math.sin(t * 3)));
    s += lampPe(820, QJ.chao + 80, 0.9, t);
    return s;
  }

  // ------------------------------------------------------------------ C. o espelho (o vidro é a câmera)
  const VD = 'M 520 1300 L 520 520 A 440 440 0 0 1 1400 520 L 1400 1300 Z';
  function reflexo(t) {
    let s = rect(-200, -200, 2400, 1600, '#8A4A44');
    s += rect(260, 200, 520, 760, '#7E2E36', stk(8));
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const x = 360 + c * 160, y = 300 + r * 140; s += `<path d="M ${x} ${y - 46} L ${x + 46} ${y} L ${x} ${y + 46} L ${x - 46} ${y} Z" fill="${(r + c) % 2 ? '#A2464C' : '#C68A3A'}"/>`; }
    s += `<path d="M 1050 1300 L 1050 420 A 170 170 0 0 1 1390 420 L 1390 1300 Z" fill="url(#jzSkyGold)" ${stk(8)}/><circle cx="1000" cy="800" r="420" fill="url(#jzGlow)" opacity="0.45"/>`;
    return borra(s, 7);
  }
  function molduraEspelho() {
    const fora = 'M -500 -400 L 2420 -400 L 2420 1480 L -500 1480 Z';
    let s = `<path fill-rule="evenodd" d="${fora} ${VD}" fill="#6A3236"/>`;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 18; c++) { const x = c * 150 - (r % 2) * 75 - 300, y = 40 + r * 120; if (x < 470 || x > 1450) s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="#7E3E40" opacity="0.8"/>`; }
    s += `<path fill-rule="evenodd" d="M 450 1300 L 450 520 A 510 510 0 0 1 1470 520 L 1470 1300 Z ${VD}" fill="url(#jzBronze)"/><path fill-rule="evenodd" d="M 450 1300 L 450 520 A 510 510 0 0 1 1470 520 L 1470 1300 Z ${VD}" fill="#3A2214" opacity="0.3"/>`;
    s += `<path d="M 450 1300 L 450 520 A 510 510 0 0 1 1470 520 L 1470 1300" fill="none" ${stk(10)}/><path d="${VD}" fill="none" ${stk(12)}/><path d="M 486 1300 L 486 520 A 474 474 0 0 1 1434 520 L 1434 1300" fill="none" stroke="#F2C24E" stroke-width="7" opacity="0.8"/>`;
    for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI; s += `<circle cx="${f1(960 + Math.cos(a) * 492)}" cy="${f1(520 + Math.sin(a) * 492)}" r="11" fill="url(#jzGold)" ${stk(4)}/>`; }
    for (let y = 600; y < 1100; y += 120) s += `<circle cx="468" cy="${y}" r="11" fill="url(#jzGold)" ${stk(4)}/><circle cx="1452" cy="${y}" r="11" fill="url(#jzGold)" ${stk(4)}/>`;
    return s;
  }
  const brilhoVidro = () => { const id = 'j6vd' + (UID++); return `<clipPath id="${id}"><path d="${VD}"/></clipPath><g clip-path="url(#${id})"><path d="M 520 860 L 900 80 L 1010 80 L 630 860 Z M 1180 1100 L 1400 620 L 1400 760 L 1240 1100 Z" fill="#FFFFFF" opacity="0.07"/></g>`; };

  // ------------------------------------------------------------------ D. o palácio por fora, alto (a janela lá em cima, o portão embaixo)
  // A mesma arquitetura do palacioFora do comum.js, com a janela mais alta, para a queda ter altura.
  const FA = { x: 1180, w: 380, topo: -720, base: -300, portao: 560, chao: 960 };
  function fachadaAlta(t, dentro = '', o = {}) {
    let s = `<rect x="-600" y="-1900" width="3120" height="3700" fill="url(#jzSkyGold)"/><circle cx="260" cy="-1320" r="520" fill="url(#jzGlowW)" opacity="0.55"/>`;
    s += muro(-500, -1120, 2420, FA.chao, MURO, 77);
    for (let i = 0; i < 16; i++) s += rect(-460 + i * 180, -1190, 100, 74, MURO.base, stk(7));
    s += `<rect x="-500" y="-1124" width="2920" height="34" fill="${shade(MURO.base, 0.86)}" ${stk(7)}/><rect x="-500" y="-1090" width="2920" height="160" fill="#000" opacity="0.07"/><rect x="-500" y="${FA.chao - 140}" width="2920" height="140" fill="#000" opacity="0.08"/>`;
    // uma janelinha fechada mais adiante e as bandeiras
    s += `<path d="${arcoW(260, 150, -760, -500)}" fill="${shade(MURO.base, 0.88)}" ${stk(6)}/><path d="${arcoW(260, 110, -740, -510)}" fill="#7A563C" ${stk(5)}/><line x1="260" y1="-680" x2="260" y2="-510" stroke="#5A3E2A" stroke-width="5"/>`;
    s += bandeira(620, -980, 150, t, '#8E2F45') + bandeira(1720, -980, 150, t + 1.2, '#8E2F45') + trepadeira(1520, FA.chao, -420);
    // a janela dela
    const d = arcoW(FA.x, FA.w, FA.topo, FA.base), id = 'j6f' + (UID++);
    s += `<path d="${arcoW(FA.x, FA.w + 56, FA.topo - 28, FA.base)}" fill="${shade(MURO.base, 0.88)}" ${stk(7)}/>`;
    s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#3A2228"/><g clip-path="url(#${id})">${cortina(FA.x - FA.w / 2, FA.topo + 10, 80, 420, t, '#7A2A3C') + cortina(FA.x + FA.w / 2 - 80, FA.topo + 10, 80, 420, t + 1.4, '#7A2A3C', -1)}${dentro}</g><path d="${d}" fill="none" ${stk(8)}/>`;
    // o portão
    const p = FA.portao;
    s += `<path d="M ${p - 170} ${FA.chao} L ${p - 170} 640 C ${p - 170} 500 ${p + 170} 500 ${p + 170} 640 L ${p + 170} ${FA.chao} Z" fill="${shade(MURO.base, 0.8)}" ${stk(7)}/>`;
    s += `<path d="${portaoVao()}" fill="#3A2A22" ${stk(6)}/><path d="M ${p - 130} ${FA.chao} L ${p - 130} 660 C ${p - 130} 590 ${p - 60} 560 ${p - 20} 556 L ${p - 20} ${FA.chao} Z" fill="#F3E3C0" opacity="0.22"/>`;
    s += `<path d="M ${p + 150} ${FA.chao} L ${p + 150} 700 L ${p + 250} 676 L ${p + 250} ${FA.chao + 20} Z" fill="#7A563C" ${stk(7)}/>` + [0, 1, 2].map((i) => `<line x1="${p + 172 + i * 26}" y1="${696 - i * 7}" x2="${p + 172 + i * 26}" y2="${FA.chao + 6 + i * 6}" stroke="#5A3E2A" stroke-width="5"/>`).join('');
    s += patio(FA.chao) + palmeira(90, FA.chao + 30, 1.2, t) + palmeira(1800, FA.chao + 40, 1.3, t + 1.5);
    return s;
  }
  const portaoVao = () => { const p = FA.portao; return `M ${p - 130} ${FA.chao} L ${p - 130} 660 C ${p - 130} 550 ${p + 130} 550 ${p + 130} 660 L ${p + 130} ${FA.chao} Z`; };
  function parapeitoFA() {
    const x0 = FA.x - FA.w / 2 - 40, w = FA.w + 80, b = FA.base;
    return `<path d="M ${x0 + 44} ${b + 24} L ${x0 + w - 44} ${b + 24} L ${x0 + w - 44} ${b + 250} L ${FA.x} ${b + 306} L ${x0 + 44} ${b + 250} Z" fill="#8E2F45" ${stk(6)}/><path d="M ${x0 + 44} ${b + 230} L ${FA.x} ${b + 286} L ${x0 + w - 44} ${b + 230}" fill="none" stroke="#E4B750" stroke-width="10"/><circle cx="${FA.x}" cy="${b + 140}" r="34" fill="none" stroke="#E4B750" stroke-width="8"/>` +
      `<rect x="${x0}" y="${b - 6}" width="${w}" height="38" rx="10" fill="${shade(MURO.base, 0.82)}" ${stk(6)}/>`;
  }
  function patio(y0) {
    let s = `<rect x="-500" y="${y0}" width="2920" height="900" fill="#DCC8A8"/><line x1="-500" y1="${y0}" x2="2420" y2="${y0}" ${stk(7)}/>`;
    for (let r = 0; r < 7; r++) { const y = y0 + 12 + r * r * 12 + r * 26, h = 18 + r * 10, w = 150 + r * 36; for (let c = -4; c < 20; c++) { const x = c * w - (r % 2) * w / 2 - 80; if ((c * 7 + r * 3) % 4 === 0) s += `<rect x="${f1(x + 6)}" y="${f1(y + 4)}" width="${f1(w - 12)}" height="${f1(h)}" rx="8" fill="#E6D4B6"/>`; s += `<path d="M ${f1(x)} ${f1(y)} l 0 ${f1(h + 8)}" stroke="#B9A27E" stroke-width="3.5"/>`; } s += `<line x1="-500" y1="${f1(y)}" x2="2420" y2="${f1(y)}" stroke="#B9A27E" stroke-width="3.5"/>`; }
    return s;
  }
  // Jezabel na janela alta (a escala do plano aberto)
  const JFs = 0.78;
  const jezAlta = (t, o = {}) => fig({ x: FA.x + (o.dx || 0), y: FA.base + 182 * (JFs / 0.78) + (o.dy || 0), s: JFs, c: JEZ, crown: true, noShadow: true, t, ...o });

  // ------------------------------------------------------------------ E. Jeú de perto, no carro (de baixo da janela)
  const JU = { x: 960, s: 1.45, cabeca: 400 };
  function fundoPatio(t) {
    let s = `<rect x="-400" y="-400" width="2720" height="1900" fill="url(#jzSkyGold)"/>` + cloud(((300 + t * 14) % 2400) - 300, 120, 1.4, '#FFF4E4', '#EBCFB0') + cloud(((1500 + t * 9) % 2400) - 300, 60, 1.0, '#FFF4E4', '#EBCFB0');
    s += muro(-400, 280, 2320, 860, MURO, 81, 110) + `<rect x="-400" y="256" width="2720" height="40" fill="${shade(MURO.base, 0.84)}"/>`;
    for (let i = 0; i < 11; i++) s += rect(-360 + i * 250, 180, 150, 84, MURO.base);
    s += `<path d="M 120 860 L 120 560 A 180 180 0 0 1 480 560 L 480 860 Z" fill="#2B1E1E"/>` + bandeira(1560, 380, 200, t, '#8E2F45') + bandeira(380, 330, 170, t + 1, '#8E2F45');
    s += `<rect x="-400" y="860" width="2720" height="700" fill="#DCC8A8"/>`;
    return borra(s, 7);
  }
  function frenteCarro() {
    const d = `M ${JU.x - 380} 1200 L ${JU.x - 380} 820 Q ${JU.x} 700 ${JU.x + 380} 820 L ${JU.x + 380} 1200 Z`;
    let s = `<path d="${d}" fill="#8A6642" ${stk(10)}/><path d="${d}" fill="url(#jzShBody)"/><path d="M ${JU.x - 380} 820 Q ${JU.x} 700 ${JU.x + 380} 820" fill="none" stroke="#E4B750" stroke-width="16" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, x = JU.x - 380 + 760 * u, y = 820 - 240 * u * (1 - u) + 36; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="8" fill="#E4B750" ${stk(3)}/>`; }
    s += `<path d="M ${JU.x - 300} 980 L ${JU.x + 300} 980" stroke="#6B4A33" stroke-width="7" stroke-linecap="round"/>`;
    return s;
  }
  function jeuPlano(t, o) {
    const jf = fig({ x: JU.x + (o.dx || 0), y: JU.cabeca + 398 * JU.s + (o.dy || 0), s: JU.s, c: JEU, noShadow: true, t, cloakWind: 0.12, bob: Math.sin(t * 2.4) * 2.5, ...o,
      face: { plume: Math.sin(t * 3) * 6, ...(o.face || {}) },
      armL: { to: [-76, -168], hand: 'fist', ...(o.armL || {}) }, armR: { to: [76, -168], hand: 'fist', ...(o.armR || {}) } });
    const redeas = `<path d="M ${JU.x - 120} 760 Q ${JU.x - 150} 930 ${JU.x - 90} 1120 M ${JU.x + 120} 760 Q ${JU.x + 150} 930 ${JU.x + 90} 1120" fill="none" ${stk(8)}/>`;
    return fundoPatio(t) + (o.atras || '') + jf.tras + jf.corpo + jf.ombros + (o.armR && o.armR.alto ? jf.bracoR : '') + jf.cabeca + frenteCarro() + redeas + jf.bracoL + (o.armR && o.armR.alto ? '' : jf.bracoR) + (o.frente || '');
  }

  // ------------------------------------------------------------------ F. o salão: Jeú à mesa (2 Kings 9:34)
  // a mesa na frente do trono; "sentado", Jeú fica atrás da mesa, mais baixo (MS.senta), e a toalha cobre o resto
  const MS = { x0: 560, x1: 1360, topo: 740, senta: 950, pe: 880, s: 0.86 };
  const naMesa = (sen = 1) => (MS.topo - 4 - lerp(MS.pe, MS.senta, sen)) / MS.s;   // y (no boneco) da mão apoiada na mesa
  function mesa(t, o = {}) {
    let s = `<path d="M ${MS.x0 - 30} ${MS.topo} L ${MS.x1 + 30} ${MS.topo} L ${MS.x1 + 60} ${MS.topo + 200} L ${MS.x0 - 60} ${MS.topo + 200} Z" fill="#EDE4D2" ${stk(7)}/><path d="M ${MS.x0 - 50} ${MS.topo + 150} L ${MS.x1 + 50} ${MS.topo + 150}" stroke="#8E2F45" stroke-width="16"/><path d="M ${MS.x0 - 54} ${MS.topo + 176} L ${MS.x1 + 54} ${MS.topo + 176}" stroke="#E4B750" stroke-width="6"/>`;
    s += `<rect x="${MS.x0 - 40}" y="${MS.topo - 16}" width="${MS.x1 - MS.x0 + 80}" height="26" rx="8" fill="#F6F1E4" ${stk(6)}/>`;
    // a comida da rainha
    s += `<ellipse cx="${MS.x0 + 140}" cy="${MS.topo - 10}" rx="110" ry="20" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(MS.x0 + 110, MS.topo - 30, 0.9) + paoSvg(MS.x0 + 170, MS.topo - 40, 0.8);
    if (o.uvas !== false) s += [[0, 0], [-16, -18], [16, -18], [-8, -36], [8, -36], [0, -54], [-24, 0], [24, 0]].map(([a, b]) => `<circle cx="${MS.x1 - 160 + a}" cy="${MS.topo - 22 + b}" r="14" fill="#6B4A7A" ${stk(3)}/>`).join('') + `<path d="M ${MS.x1 - 160} ${MS.topo - 76} q 8 -20 22 -24" stroke="#5A4630" stroke-width="5" fill="none"/>`;
    s += jarroSvg(MS.x1 - 60, MS.topo - 8, 0.9);
    if (o.taca !== false) s += tacaSvg(o.tacaX || MS.x0 + 330, MS.topo - 6, 0.95);
    return s;
  }
  // salão com Jeú e a mesa. o: jeu {opções do fig}, sentado (0 em pé a 1 sentado), extra (atrás da mesa), frente, fundoBorra
  function salaoJeu(t, o = {}) {
    let bg = salaoW(t, { lampAcesa: true });
    if (o.fundoBorra) bg = borra(bg, o.fundoBorra);
    const sen = o.sentado ?? 1;
    const jx = o.jx ?? 960, jy = lerp(MS.pe, MS.senta, sen) + (o.jdy || 0);
    const jf = fig({ x: jx, y: jy, s: MS.s, c: JEU, t, noShadow: true, bob: Math.sin(t * 2.2) * 2, cloakWind: 0.05, ...(o.jeu || {}) });
    return bg + (o.atras || '') + jf.sombra + jf.tras + jf.pes + jf.corpo + jf.ombros + jf.cabeca + (o.bracosAtras ? jf.bracoL + jf.bracoR : '') + mesa(t, o.mesa) + (o.bracosAtras ? '' : jf.bracoL + jf.bracoR) + (o.frente || '');
  }

  // ------------------------------------------------------------------ G. memória: Zinri (1 Kings 16:9-18)
  function casaArsa(t) {
    let s = rect(-500, -400, 2920, 1900, '#6A4A3A') + rect(-500, -400, 2920, 380, '#5A3C30') + rect(-500, -26, 2920, 20, '#8A6642', stk(4));
    s += `<path d="M 1500 700 L 1500 300 A 130 130 0 0 1 1760 300 L 1760 700 Z" fill="#22223A" ${stk(7)}/><circle cx="1680" cy="330" r="30" fill="#F3EBD2"/><circle cx="1696" cy="322" r="27" fill="#22223A"/>`;
    s += rect(-500, 740, 2920, 740, '#4A3428') + `<line x1="-500" y1="740" x2="2420" y2="740" ${stk(7)}/>`;
    for (let i = -6; i <= 7; i++) s += `<line x1="${960 + i * 200}" y1="740" x2="${960 + i * 520}" y2="1480" stroke="#2E1E18" stroke-width="4" opacity="0.6"/>`;
    s += lampPe(300, 860, 0.9, t) + lampPe(1300, 860, 0.8, t + 2);
    return s;
  }

  // ------------------------------------------------------------------ H. o campo junto ao muro, à noite e de madrugada
  const mato = (x, y, k, cor) => `<path d="M ${f1(x - 60 * k)} ${f1(y)} q ${f1(10 * k)} ${f1(-140 * k)} ${f1(-40 * k)} ${f1(-230 * k)} q ${f1(70 * k)} ${f1(80 * k)} ${f1(80 * k)} ${f1(220 * k)} q ${f1(20 * k)} ${f1(-170 * k)} ${f1(90 * k)} ${f1(-250 * k)} q ${f1(-30 * k)} ${f1(150 * k)} ${f1(-6 * k)} ${f1(250 * k)} q ${f1(40 * k)} ${f1(-120 * k)} ${f1(110 * k)} ${f1(-170 * k)} q ${f1(-50 * k)} ${f1(90 * k)} ${f1(-40 * k)} ${f1(180 * k)} Z" fill="${cor}" ${stk(4 * k)}/>`;
  // o alto do morro (as duas curvas do desenho), para os cães pisarem nele
  const MORRO = [[[980, 760], [1200, 600], [1500, 560], [1760, 600]], [[1760, 600], [1960, 630], [2200, 700], [2420, 760]]];
  const morroY = (x) => {
    for (const [p0, p1, p2, p3] of MORRO) {
      if (x < p0[0] || x > p3[0]) continue;
      let a = 0, b = 1;
      for (let k = 0; k < 24; k++) { const m = (a + b) / 2, u = 1 - m, bx = u * u * u * p0[0] + 3 * u * u * m * p1[0] + 3 * u * m * m * p2[0] + m * m * m * p3[0]; if (bx < x) a = m; else b = m; }
      const m = (a + b) / 2, u = 1 - m;
      return u * u * u * p0[1] + 3 * u * u * m * p1[1] + 3 * u * m * m * p2[1] + m * m * m * p3[1];
    }
    return 760;
  };
  function campoAurora(t, o = {}) {
    let s = ceu('aurora', t);
    s += `<circle cx="1620" cy="520" r="520" fill="url(#jzGlowW)" opacity="0.55"/><circle cx="1620" cy="560" r="70" fill="#FFF3D8"/>`;
    s += hills(560, 40, 0.003, 15, '#B48A88', 0, 900, 2420) + hills(640, 50, 0.0045, 17, '#94707A', t * 0.5, 900, 2420);
    // o morro onde os cães somem
    s += `<path d="M 980 760 C 1200 600 1500 560 1760 600 C 1960 630 2200 700 2420 760 L 2420 1480 L 980 1480 Z" fill="#6E5560" ${stk(6)}/>`;
    if (o.caes) s += o.caes;
    // o muro de Jezreel termina numa torre
    const pal = { base: '#A88A86', line: '#7A5E5E' };
    const idm = 'j6m' + (UID++), idt = 'j6t' + (UID++);
    s += `<clipPath id="${idm}"><rect x="-500" y="270" width="1500" height="490"/></clipPath><clipPath id="${idt}"><rect x="900" y="120" width="220" height="640"/></clipPath>`;
    s += `<g clip-path="url(#${idm})">${muro(-500, 270, 1000, 760, pal, 61, 76)}</g>` + `<path d="M -500 270 L 1000 270" ${stk(7)}/>`;
    for (let i = 0; i < 9; i++) s += rect(-480 + i * 150, 216, 92, 58, pal.base, stk(6));
    s += `<g clip-path="url(#${idt})">${muro(900, 120, 1120, 760, pal, 63, 70)}</g>` + `<rect x="900" y="120" width="220" height="640" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(890 + i * 84, 70, 56, 54, pal.base, stk(5))).join('') + `<rect x="1000" y="120" width="120" height="640" fill="#2A1A2A" opacity="0.18"/>`;
    s += rect(-500, 760, 2920, 760, '#9A7E70') + `<line x1="-500" y1="760" x2="980" y2="760" ${stk(6)}/>`;
    const r = rng(29);
    for (let i = 0; i < 34; i++) { const x = -400 + r() * 2720, y = 780 + r() * 660, k = 0.5 + (y - 760) / 700; s += r() < 0.5 ? `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-22 * k)} ${f1(-6 * k)} ${f1(-38 * k)} M ${f1(x + 8 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-18 * k)} ${f1(12 * k)} ${f1(-30 * k)}" stroke="#6A6A4A" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 * k)}" ry="${f1(8 * k)}" fill="#B09080" ${stk(2.5 * k)}/>`; }
    // a cova aberta e vazia, a terra amontoada, a pá largada e o pano que não foi usado
    const cx = 560, cy = 900;
    s += `<path d="M ${cx - 260} ${cy - 30} C ${cx - 220} ${cy - 120} ${cx + 200} ${cy - 130} ${cx + 270} ${cy - 30} Z" fill="#7A5A48" ${stk(6)}/>` + [[-150, -70], [-40, -95], [80, -88], [180, -60]].map(([a, b]) => `<ellipse cx="${cx + a}" cy="${cy + b}" rx="16" ry="9" fill="#5E4436"/>`).join('');
    s += `<path d="M ${cx - 230} ${cy - 10} L ${cx + 230} ${cy - 10} L ${cx + 260} ${cy + 70} L ${cx - 260} ${cy + 70} Z" fill="#2A1C1C" ${stk(6)}/><path d="M ${cx - 230} ${cy - 10} L ${cx + 230} ${cy - 10} L ${cx + 220} ${cy + 18} L ${cx - 220} ${cy + 18} Z" fill="#4A3230"/>`;
    s += `<ellipse cx="${cx}" cy="${cy + 80}" rx="300" ry="14" fill="#000" opacity="0.15"/>`;
    s += pa(cx + 350, cy - 40, 0.9, 64) + panoDobrado(cx - 400, cy + 30, 0.9, -4 + Math.sin(t * 3) * (o.vento || 0) * 3);
    // pegadas de cão saindo da beira da cova, rumo ao morro
    const rp = rng(41);
    for (let x = cx + 300, i = 0; x < cx + 1200; x += 70, i++) { const yy = cy + 40 - i * 10 + (i % 2) * 26, k = 0.8; s += `<g transform="translate(${f1(x)} ${f1(yy)}) scale(${k}) rotate(${f1(70 + rp() * 16)})" fill="#5E4436" opacity="0.75"><ellipse cx="0" cy="6" rx="11" ry="9"/><circle cx="-11" cy="-8" r="4.5"/><circle cx="-4" cy="-13" r="4.5"/><circle cx="4" cy="-13" r="4.5"/><circle cx="11" cy="-8" r="4.5"/></g>`; }
    // a poeira que o vento leva rente ao chão
    if (o.vento) { const k = o.vento; let po = ''; for (let i = 0; i < 9; i++) { const u = ((t * 0.45 + i / 9) % 1); po += `<ellipse cx="${f1(cx - 700 + u * 1700)}" cy="${f1(cy - 10 - (i % 3) * 34 - u * 30)}" rx="${f1(120 + u * 90)}" ry="${f1(14 + (i % 2) * 6)}" fill="#E8D0C0" opacity="${r3(0.4 * k * Math.sin(u * PI))}"/>`; } s += borra(po, 7); }
    return s;
  }
  // os cães, em silhueta contra a aurora, indo embora pelo alto do morro
  function caesIndo(t, t0) {
    const d = t - t0;
    let s = '';
    [[0, 0.42, 0], [1, 0.38, 0.5], [2, 0.36, 0.9]].forEach(([i, k, atr]) => {
      const x = 1300 + (d - atr) * 150 - i * 40, y = morroY(x) + 4;
      if (x < 2300) s += cao({ x, y: y - Math.abs(Math.sin(t * 9 + i)) * 3, s: k, walk: t * 9 + i, t, col: '#2A1E2A', rim: '#E8A88A', wag: 0.3 });
    });
    return s;
  }

  // ====================================================================== os planos
  // ---------------------------------------------------- 77. "A da janela.": a janela vazia, a cortina no vento
  function scJanelaVazia(t) {
    const u = prog(t, K.jan, K.quarto);
    let s = janelaPerto(t, '', passaros(t, 3, 40, 11), { vento: 1 });
    return out(camF(s, 960, 400, lerp(1.0, 1.08, E.inOut(u)), 960, 440), { vig: 1.15 });
  }

  // ---------------------------------------------------- 78a. "Quando soube que Jeú tinha entrado em Jezreel": o recado
  function scQuarto(t) {
    const T0 = K.quarto, tJ = pal(78, 'Jehu'), tZ = pal(78, 'Jezreel'), tF = wt(78, 'Jezebel') - 0.55;
    const corre = prog(t, T0 + 0.2, tJ + 0.1);
    const curva = EZ.over(prog(t, tJ + 0.05, tJ + 0.3)), sai = E.inOut(prog(t, tF + 0.1, tF + 0.6));
    const vxS = lerp(2160, 1420, E.out(corre)) + sai * 160;
    const olhaJan = E.inOut(prog(t, tZ - 0.45, tZ - 0.25)) * (1 - E.inOut(prog(t, tF - 0.2, tF + 0.05)));
    let s = quartoRainha(t, { poeira: prog(t, tZ - 0.6, tF + 0.6) });
    s += fig({ x: vxS, y: 890, s: 0.9, c: SERVO(2), t, walk: (corre > 0 && corre < 1) || (sai > 0 && sai < 1) ? t * 12 : null, lean: -16 * curva * (1 - sai) + 6 * sai,
      face: { look: [lerp(-1, -0.6, olhaJan), lerp(0, -0.4, olhaJan)], wide: 0.7, brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.4, sweat: true, blink: piscar(t, 1.1) },
      armL: curva > 0 && sai < 0.5 ? { to: [lerp(-108, -230, curva), lerp(-128, -360, curva)], hand: 'point' } : null, armR: curva > 0 && sai < 0.5 ? { to: [60, -220], hand: 'open', front: true } : null }).tudo;
    // ela, na penteadeira: ouve, olha a janela e não se assusta; um gesto de mão manda o servo embora
    const ouve = EZ.snap(prog(t, tJ - 0.05, tJ + 0.12)), volta = E.inOut(prog(t, tF - 0.25, tF + 0.1)), aceno = prog(t, tF + 0.05, tF + 0.55);
    const ac = aceno > 0 && aceno < 1, ajeita = Math.sin(t * 3) * 6 * (1 - ouve);
    const lk = ouve < 1 ? [lerp(-0.95, 1, ouve), 0] : olhaJan > 0.01 ? [lerp(1, 0.7, olhaJan), lerp(0, -0.5, olhaJan)] : [lerp(1, -0.9, E.inOut(prog(t, tF + 0.4, tF + 0.7))), 0];
    s += fig({ x: 640, y: 890, s: 0.95, c: JEZ, t, crown: false, tilt: lerp(-6, 0, ouve) + 4 * volta * (1 - prog(t, tF + 0.5, tF + 0.8)), bob: Math.sin(t * 2) * 2,
      face: { look: lk, lid: lerp(0.3, 0.05, ouve) + 0.4 * volta, brow: [[0, 0.6 * ouve * (1 - volta)], [-0.4 * volta, 0.6 * ouve + 0.4 * volta]], smirk: volta, curve: lerp(0.1, 0.4, volta), blink: piscar(t, 0.4) * (1 - ouve), ear: Math.sin(t * 6) * 4 },
      armL: { to: [lerp(-70 + ajeita, -96, ouve), lerp(-250, -200, ouve)], hand: 'fist', front: true, prop: (x, y) => potinho(x + 4, y + 40, 0.55) },
      armR: { to: ac ? [lerp(120, 190, Math.sin(aceno * PI)), lerp(-240, -300, Math.sin(aceno * PI))] : [108, -130], hand: ac ? 'open' : 'mitt' } }).tudo;
    return out(camF(s, 900, 560, 1.0 + 0.05 * prog(t, T0, K.espelho), 960, 540), { vig: 1 });
  }

  // ---------------------------------------------------- 78b. o espelho: pintou os olhos, arrumou o cabelo, a coroa, e sai
  function scEspelho(t) {
    const B = pal(78, 'painted', -0.06), p2 = wt(78, 'adorned'), tSai = K.fora - 0.5;
    const pinc = (dx) => (x, y) => `<line x1="${f1(x - dx * 4)}" y1="${f1(y - 4)}" x2="${f1(x - dx * 46)}" y2="${f1(y - 46)}" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><line x1="${f1(x - dx * 4)}" y1="${f1(y - 4)}" x2="${f1(x - dx * 44)}" y2="${f1(y - 44)}" stroke="#2A2030" stroke-width="7" stroke-linecap="round"/>`;
    const tipR = kf2(t, [[B - 0.3, [200, -30]], [B + 0.02, [20, -402], EZ.snap], [B + 0.34, [72, -422], E.inOut], [B + 0.40, [78, -408], E.out], [B + 0.70, [240, -20], E.in]]);
    const tipL = kf2(t, [[B + 0.24, [-240, -20]], [B + 0.48, [-20, -402], EZ.snap], [B + 0.78, [-72, -422], E.inOut], [B + 0.86, [-78, -400], E.out], [B + 1.18, [-240, -20], E.in]]);
    const lin = [E.out(prog(t, B + 0.48, B + 0.78)), E.out(prog(t, B + 0.02, B + 0.34))];
    const fecha = [kf(t, [[B + 0.38, 0], [B + 0.46, 0.85], [B + 0.80, 0.85], [B + 0.88, 0]]), kf(t, [[B - 0.1, 0], [B - 0.02, 0.85], [B + 0.36, 0.85], [B + 0.44, 0]])];
    const pisca2 = Math.max(kf(t, [[B + 0.92, 0], [B + 0.97, 1], [B + 1.03, 0], [B + 1.09, 1], [B + 1.16, 0]]), t > p2 + 1.4 ? piscar(t, 0.4) : 0);
    const tC = p2 + 0.5, tL = tC + 0.46;
    const cy = kf(t, [[tC, 150], [tC + 0.3, -524, EZ.snap], [tL, -488, E.in]]);
    const maos = (sx) => kf2(t, [[B + 1.18, [sx * 286, 26]], [p2 + 0.1, [sx * 128, -392], EZ.snap], [p2 + 0.4, [sx * 152, -236], E.inOut], [tC, [sx * 78, 160], E.in], [tC + 0.3, [sx * 78, -508], EZ.snap], [tL, [sx * 78, -472], E.in], [tL + 0.34, [sx * 110, -140], E.inOut]]);
    const pousou = t >= tL, dep = Math.max(0, t - tL);
    const sorri = E.out(prog(t, tL + 0.12, tL + 0.4));
    const sai = prog(t, tSai, K.fora), corre = E.in(clamp((sai - 0.2) / 0.8)), xs = 960 + (sai > 0 ? lerp(0, -24, E.out(Math.min(1, sai * 4))) + corre * 1100 : 0);
    const cab = Math.sin(prog(t, p2 + 0.1, p2 + 0.5) * PI * 2) * 5 * (t < p2 + 0.5 ? 1 : 0) - corre * 22;
    const X = 960, S = 1.95, Y = 540 + 398 * S;
    const sob = kf(t, [[B - 0.05, 0], [B + 0.05, 0.7], [B + 0.85, 0.7], [B + 0.95, 0.1]]);
    const jz = fig({ x: xs, y: Y, s: S, c: { ...JEZ, semFaixa: true }, t, crown: pousou, noShadow: true,
      lean: corre * 9, hy: kf(t, [[tL, 0], [tL + 0.06, 9, E.out], [tL + 0.22, 0, E.inOut]]) + Math.sin(t * 2.2) * 1.5, tilt: kf(t, [[K.espelho, 3], [B, -3], [B + 0.46, 4], [B + 0.88, 0], [tL + 0.1, 0], [tL + 0.4, 5]]),
      face: { liner: lin, blink: [Math.max(fecha[0], pisca2), Math.max(fecha[1], pisca2)], lid: 0.45 * sorri, smirk: sorri, curve: lerp(0.1, 0.55, sorri), mouth: t > B - 0.02 && t < B + 0.84 ? 'o' : null, open: 0, sway: cab, ear: pousou ? Math.sin(dep * 18) * 12 * Math.exp(-dep * 5) : cab,
        look: [kf(t, [[B - 0.1, 0], [B + 0.02, 0.25], [B + 0.38, 0.25], [B + 0.5, -0.25], [B + 0.82, -0.25], [B + 0.92, 0]]), 0],
        brow: [[0.15 * sorri, sob + 0.2 * sorri], [-0.35 * sorri, sob + 0.75 * sorri]],
        crownDy: kf(t, [[tL, 8], [tL + 0.06, -7, E.out], [tL + 0.18, 0, E.inOut]]), glint: Math.sin(prog(t, tL + 0.02, tL + 0.5) * PI) },
      armR: t < B + 0.70 ? { to: [tipR[0] + 46, tipR[1] + 46], front: true, prop: pinc(1), propBack: true } : { to: maos(1), front: true, l1: 100, l2: 98 },
      armL: t < B + 1.18 ? { to: [tipL[0] - 46, tipL[1] + 46], front: true, prop: t > B + 0.24 ? pinc(-1) : null, propBack: true } : { to: maos(-1), front: true, l1: 100, l2: 98 } });
    const idv = 'j6e' + (UID++);
    let s = `<clipPath id="${idv}"><path d="${VD}"/></clipPath><g clip-path="url(#${idv})">` + reflexo(t) + jz.tras + jz.corpo + jz.ombros + jz.cabeca;
    if (t > tC - 0.02 && !pousou) s += G(xs, Y + cy * S, S, crownSvg(JEZ.gems, 0), kf(t, [[tC, -8], [tL, 0]]));
    s += jz.bracoL + jz.bracoR + `</g>` + brilhoVidro() + molduraEspelho();
    // fora do espelho: a lamparina e os potes da penteadeira (a mesa em primeiro plano, fora de foco)
    s += lamparina(260, 900, 1.1, t) + G(1660, 900, 1, `<rect x="-120" y="-150" width="240" height="150" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="-100" y="-130" width="200" height="40" fill="#8A6642" ${stk(5)}/><circle cx="0" cy="-110" r="12" fill="url(#jzGold)" ${stk(4)}/>`);
    s += `<rect x="-500" y="900" width="2920" height="600" fill="#5E4030" ${stk(9)}/><rect x="-500" y="900" width="2920" height="24" fill="#7A563C"/>` + borra(potinho(560, 912, 1.9) + potinho(1380, 912, 1.5) + `<circle cx="1180" cy="892" r="26" fill="url(#jzGold)" ${stk(6)}/><circle cx="1240" cy="898" r="18" fill="#2383E2" ${stk(5)}/>`, 3);
    const z = kf(t, [[K.espelho, 1.05], [wt(78, 'adorned'), 1.0, E.out], [tL, 1.0], [tL + 0.12, 1.035, E.out], [tL + 0.5, 1.02]]);
    return out(camF(s, 960, 520, z, 960, 520), { vig: 0.95 });
  }

  // ---------------------------------------------------- 78c. "...ficou olhando de uma janela do palácio.": ela chega à janela
  function scNaJanela(t) {
    const T0 = K.fora, chega = E.out(prog(t, T0 + 0.05, T0 + 0.55)), debr = E.inOut(prog(t, T0 + 0.5, T0 + 0.95));
    const jz = jezAlta(t, { dx: lerp(-170, 0, chega), hy: debr * 14, tilt: debr * 5, bob: Math.sin(t * 2) * 2, walk: chega < 0.9 ? t * 10 : null,
      face: { liner: [1, 1], lid: 0.35, smirk: 1, curve: 0.35, look: [lerp(0.6, -0.6, debr), lerp(0, 0.85, debr)], blink: piscar(t, 0.3), brow: [[0.2, 0.2], [-0.3, 0.5]] },
      armL: { to: [lerp(-108, -70, debr), lerp(-128, -232, debr)] }, armR: { to: [lerp(108, 70, debr), lerp(-128, -236, debr)] } });
    const dentroB = chega < 0.98;
    let s = fachadaAlta(t, jz.tras + jz.corpo + jz.cabeca + (dentroB ? jz.bracoL + jz.bracoR : '')) + parapeitoFA() + (dentroB ? '' : jz.bracoL + jz.bracoR);
    return out(camF(s, FA.x - 60, -470, lerp(1.48, 1.56, prog(t, T0, K.portao)), 960, 450), { vig: 1 });
  }

  // ---------------------------------------------------- 79a. "Quando ele passou pelo portão, ela gritou:": o carro entra; a câmera sobe
  function scPortao(t) {
    const T0 = K.portao, tPara = T0 + 1.25;
    const chega = kf(t, [[T0 + 0.05, 0], [tPara, 1, E.out]]), bx = lerp(260, 880, chega), parado = chega >= 1;
    const rear = kf(t, [[tPara - 0.2, 0], [tPara + 0.08, 12, E.out], [tPara + 0.55, 0, E.inOut]]);
    const debr = E.inOut(prog(t, pal(79, 'called') - 0.1, pal(79, 'called') + 0.4));
    const jz = jezAlta(t, { hy: 14 + debr * 10, tilt: 5 + debr * 4, bob: Math.sin(t * 2) * 2,
      face: { liner: [1, 1], lid: 0.4, smirk: 1, curve: 0.3 + 0.2 * debr, look: [-0.5, 0.9], blink: piscar(t, 0.3), brow: [[0.2, 0.2], [-0.3, 0.3 + 0.4 * debr]] },
      armL: { to: [-70, -232] }, armR: { to: [70, -236] } });
    let s = fachadaAlta(t, jz.tras + jz.corpo + jz.cabeca) + parapeitoFA() + jz.bracoL + jz.bracoR;
    const car = bigaJeu({ x: bx, y: FA.chao + 2, s: 0.8, gallop: parado ? null : t * 14, spin: parado ? 0 : t * 22 * (1 - chega * 0.7), rear, t, fast: chega < 0.7,
      rider: { lean: parado ? kf(t, [[tPara, -9], [tPara + 0.5, 0]]) : 5 - chega * 12, cloakWind: 0.8 * (1 - chega), face: { brow: [[0.9, 0], [0.9, 0]], look: parado ? [0.4, -1] : [0.8, 0], blink: piscar(t, 1.3) }, armR: { to: [parado ? 120 : 150, parado ? -250 : -236] } } });
    const p = FA.portao, idc = 'j6c' + (UID++);
    s += `<clipPath id="${idc}"><path d="${portaoVao()} M ${p + 130} -2000 L 2500 -2000 L 2500 2600 L ${p + 130} 2600 Z"/></clipPath><g clip-path="url(#${idc})">${chega < 1 ? rastro(bx - 60, FA.chao - 20, t, { n: 7, len: 420, s: 0.9, rate: 2 }) : ''}${car}</g>`;
    if (t > tPara - 0.1 && t < tPara + 1.1) for (let i = 0; i < 6; i++) s += puff(bx + 80 + i * 90, FA.chao - 10 - (t - tPara) * 40, 30 + (t - tPara) * 50 + i * 4, 0.6 * (1 - prog(t, tPara - 0.1, tPara + 1.1)), t, i);
    // a câmera, baixa no pátio, sobe até a janela quando ela grita
    const sobe = E.inOut(prog(t, pal(79, 'called') - 0.25, K.provoca + 0.05));
    const fx = lerp(lerp(900, 1000, chega), FA.x - 40, sobe), fy = lerp(640, -470, sobe), z = lerp(1.0, 1.42, sobe);
    return out(camF(s, fx, fy, z, 960, lerp(560, 470, sobe)), { vig: 0.95 });
  }

  // ---------------------------------------------------- 79b. "Como vai, Zinri, assassino do seu senhor?"
  function scProvoca(t) {
    const T0 = K.provoca, a = wt(79, 'Have'), b = fim(79), tA = pal(79, 'murderer'), tZ = pal(79, 'Zimri');
    const boca = falaEntre(t, a, b), entra = E.out(prog(t, T0, T0 + 0.3));
    const aceno = prog(t, tA - 0.05, b + 0.25), ac = aceno > 0 && aceno < 1;
    const mao = ac ? [150 + Math.sin(t * 22) * 16, lerp(-200, -330, EZ.snap(Math.min(1, aceno * 4)))] : [-46, -188];
    const jz = jezJanela(t, { hy: lerp(-10, 12, entra) + boca * 5, hx: 10, tilt: lerp(0, 8, entra) + Math.sin(t * 3) * 1.2, bob: Math.sin(t * 2.2) * 2,
      face: { liner: [1, 1], lid: kf(t, [[T0, 0.3], [tZ, 0.3], [tZ + 0.15, 0.55], [tA, 0.45], [tA + 0.15, 0.7]]), smirk: 1, curve: 0.5, open: boca, mw: 29, look: [-0.5, 0.85], blink: piscar(t, 2.2),
        brow: [[0.25, 0.2], [-0.45, 0.8]], ear: Math.sin(t * 6) * 5 },
      armL: { to: [44, -190] }, armR: { to: mao, hand: ac && aceno > 0.2 ? 'open' : 'mitt' } });
    const s = janelaPerto(t, jz.tras + jz.corpo + jz.cabeca, jz.bracoL + jz.bracoR);
    return out(camF(s, 960, 470, lerp(1.32, 1.24, entra) + 0.04 * prog(t, a, K.zinri), 960, 470), { vig: 0.9 });
  }

  // ---------------------------------------------------- 80. a memória de Zinri: o oficial, o rei caído (fora de quadro), o trono, sete dias
  function scZinri1(t) {
    const T0 = K.zinri, anda = prog(t, T0 + 0.05, T0 + 0.75), parou = anda >= 1, tO = pal(80, 'officer');
    const zx = lerp(1760, 1300, E.out(anda)), mao = E.inOut(prog(t, tO - 0.1, tO + 0.25));
    let s = casaArsa(t);
    // o rei Elá, bêbado, dormindo debruçado na mesa (1 Kings 16:9); a mesa esconde as pernas
    const ronco = Math.sin(t * 2.2);
    const ela = fig({ x: 770, y: 1010, s: 0.95, c: ELA, t, noShadow: true, lean: -19 + ronco * 1.2, tilt: -18, hy: ronco * 2,
      face: { blink: 1, mouth: 'o', open: 0.25 + 0.12 * ronco, curve: 0, crownRot: -24, crownDy: -4, brow: [[0, 0.2], [0, 0.2]] },
      armL: { to: [-250, -236], hand: 'open', front: true }, armR: { to: [150, -250], hand: 'fist', front: true, prop: (x, y) => `<g transform="translate(${f1(x + 30)} ${f1(y + 10)}) rotate(-100)">${tacaSvg(0, 30, 0.8)}</g>` } });
    s += ela.tras + ela.corpo + ela.ombros + ela.cabeca;
    s += `<rect x="440" y="776" width="660" height="34" rx="10" fill="#8A6642" ${stk(7)}/><path d="M 456 810 L 1084 810 L 1100 1100 L 440 1100 Z" fill="#6E4A3A" ${stk(7)}/><path d="M 450 850 L 1090 850" stroke="#B9894A" stroke-width="10"/>`;
    s += jarroSvg(980, 782, 0.85) + jarroSvg(1056, 784, 0.65, 14) + paoSvg(890, 770, 0.6);
    s += ela.bracoL + ela.bracoR;
    // Zinri, oficial dos carros, entra e para junto do rei: olha a coroa e leva a mão ao cabo da espada
    const zf = fig({ x: zx, y: 920, s: 0.92, c: ZINRI, t, walk: parou ? null : t * 9, lean: parou ? -4 * mao : 3,
      face: { look: parou ? [-1, 0.45] : [-1, 0.1], lid: parou ? 0.45 : 0.15, smirk: parou ? 0.9 * mao : 0, curve: parou ? 0.2 * mao : 0, brow: [[0.7, 0], [0.7, 0]], blink: piscar(t, 0.6), plume: Math.sin(t * 3) * 4 },
      armL: { to: [-118, -150] }, armR: { to: [lerp(108, 96, mao), lerp(-128, -160, mao)], hand: 'fist', prop: mao > 0.5 ? (x, y) => `<rect x="${f1(x - 9)}" y="${f1(y - 56)}" width="18" height="50" rx="6" fill="#5A3A22" ${stk(4)}/><rect x="${f1(x - 30)}" y="${f1(y - 10)}" width="60" height="14" rx="5" fill="url(#jzBronze)" ${stk(4)}/>` : null, propBack: true } });
    const bainha = G(zx + 88 * 0.92, 920 - 150 * 0.92, 0.92, `<path d="M -15 0 L 15 0 L 11 104 Q 0 118 -11 104 Z" fill="#6B4A33" ${stk(5)}/><rect x="-24" y="-8" width="48" height="14" rx="5" fill="url(#jzBronze)" ${stk(4)}/>` + (mao > 0.5 ? '' : `<rect x="-9" y="-56" width="18" height="50" rx="6" fill="#5A3A22" ${stk(4)}/>`), -22);
    s += zf.sombra + zf.tras + zf.pes + zf.corpo + bainha + zf.ombros + zf.cabeca + zf.bracoL + zf.bracoR;
    const inner = camF(s, 1000, 600, 1.04 + 0.06 * prog(t, T0, K.zinri2), 960, 520);
    return memoria(inner, t, T0);
  }
  function scZinri2(t) {
    const T0 = K.zinri2, tT = T0 + 0.1, tC = T0 + 0.28, tM = T0 + 0.75;
    let s = rect(-500, -400, 2920, 1900, '#4A3428') + `<path d="M -500 300 L 2420 300 L 2420 1480 L -500 1480 Z" fill="#8E2F45"/><path d="M -500 360 L 2420 360 M -500 1180 L 2420 1180" stroke="#E4B750" stroke-width="16"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M ${i * 260 - 300} 760 l 60 -60 l 60 60 l -60 60 Z" fill="#6B2434"/>`;
    // a sombra dele cresce no chão
    const sb = E.out(prog(t, tM - 0.45, tM + 0.1));
    s += borra(`<ellipse cx="${f1(1300 - 200 * sb)}" cy="660" rx="${f1(720 * sb)}" ry="${f1(300 * sb)}" fill="#100810" opacity="${r3(0.42 * sb)}"/><circle cx="${f1(1460 - 200 * sb)}" cy="420" r="${f1(170 * sb)}" fill="#100810" opacity="${r3(0.42 * sb)}"/>`, 16);
    // a taça cai e rola
    const dT = t - tT, tx = dT < 0 ? 1460 : 1460 + Math.min(dT, 0.6) * 260, ty = dT < 0 ? 700 + dT * 2600 : 700 - Math.abs(Math.sin(Math.min(dT, 0.5) * 12)) * 60 * Math.exp(-dT * 6);
    if (dT > -0.3) s += `<g transform="translate(${f1(tx)} ${f1(Math.min(ty, 700))}) rotate(${f1(dT > 0 ? 90 + Math.min(dT, 0.6) * 300 : 30)})">${tacaSvg(0, 40, 1.4)}</g>`;
    // a coroa cai, quica e para (o rei caiu fora de quadro)
    const dC = t - tC, pega = E.inOut(prog(t, tM + 0.22, tM + 0.55));
    let cx = 860, cy = 660, cr = -18;
    if (dC < 0) { cy = 660 + dC * 2600; cr = dC * 300; } else { cx = 860 + Math.min(dC, 0.35) * 160; cy = 660 - Math.abs(Math.sin(Math.min(dC, 0.32) * 10)) * 80 * Math.exp(-dC * 7); cr = -18 + Math.min(dC, 0.35) * 60; }
    cy -= E.in(pega) * 900;
    if (dC > -0.5) s += `<ellipse cx="${f1(cx)}" cy="702" rx="${f1(120 * (1 - pega))}" ry="16" fill="#000" opacity="0.3"/>` + G(cx, cy, 1.7, crownSvg(ELA.gems, 0.3), cr);
    // a mão de Zinri desce de cima e fecha na coroa
    const mh = E.out(prog(t, tM, tM + 0.2));
    if (mh > 0) {
      const k = 2.3, S = [1760 / k, -420 / k], T = [lerp(1500, cx + 30, mh) / k, lerp(-120, cy - 40, mh) / k];
      s += G(0, 0, k, arm(S, T, ZINRI, { hand: mh >= 1 ? 'fist' : 'open', l1: 330, l2: 330, bend: -1 }));
    }
    const inner = camF(s, 960, 600, 1.0 + 0.04 * prog(t, T0, K.zinri3), 960, 520);
    return memoria(inner, t, T0, { semClarao: true });
  }
  // a janela do salão com o sol ou a lua atravessando (os dias passando)
  function janelaDias(jx, dia, u) {
    const d = `M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z`, id = 'j6d' + (UID++);
    const x = jx - 150 + 300 * u, y = 560 - 330 * Math.sin(u * PI);
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="${jx - 130}" y="120" width="260" height="530" fill="${dia ? '#BFE0F8' : '#22223A'}"/>` +
      (dia ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="80" fill="#FFF6DC" opacity="0.6"/><circle cx="${f1(x)}" cy="${f1(y)}" r="36" fill="#FFF3C4"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="30" fill="#F3EBD2"/><circle cx="${f1(x + 12)}" cy="${f1(y - 8)}" r="27" fill="#22223A"/>`) + `</g><path d="${d}" fill="none" ${stk(8)}/>`;
  }
  const ZREI = { ...ZINRI, helmet: false, hairType: 'short', faceDy: 0, crown: true, gems: ELA.gems };
  function scZinri3(t) {
    const T0 = K.zinri3, tP = T0 + 0.1, tL = T0 + 0.5, tS = pal(80, 'throne') - 0.05, tD = wt(80, 'He') + 0.1, tFim = K.close - 0.45;
    // os dias e as noites passam rápido nas janelas atrás dele: sete vezes
    const ND = 7, dd = prog(t, tD, tFim - 0.1), k = dd * ND, f = k % 1, corre = dd > 0 && dd < 1, dia = corre ? f < 0.5 : true, u = corre ? (dia ? f * 2 : (f - 0.5) * 2) : 0.62;
    let bg = salaoW(t, { noite: !dia, janelas: dia ? 'dia' : 'noite' }) + janelaDias(300, dia, u) + janelaDias(1620, dia, u);
    const ergue = EZ.snap(prog(t, tP, tP + 0.2)), pousa = t >= tL, senta = E.inOut(prog(t, tS, tS + 0.3));
    const medo = E.inOut(prog(t, tD + 0.4, tFim));
    const zy = lerp(880, 930, senta), cy = kf(t, [[tP, -60], [tP + 0.2, -560, EZ.snap], [tL, -492, E.in]]);
    const zf = fig({ x: 960, y: zy, s: 0.95, c: ZREI, t, crown: pousa, noShadow: true, bob: Math.sin(t * 2) * 2, cloakWind: 0.05, hy: kf(t, [[tL, 0], [tL + 0.06, 7, E.out], [tL + 0.2, 0]]),
      face: { look: [medo > 0.2 ? 0.6 * Math.sin(t * 7) * medo : 0, lerp(-0.25, 0, senta)], lid: lerp(0.45, 0, medo), smirk: 1 - medo, curve: lerp(0.5, -0.45, medo), wide: 0.6 * medo, sweat: medo > 0.5, brow: [[lerp(0.3, -0.6, medo), lerp(0, 0.6, medo)], [lerp(-0.3, -0.6, medo), lerp(0.5, 0.6, medo)]], blink: piscar(t, 1.7), glint: Math.sin(prog(t, tL, tL + 0.5) * PI), crownDy: kf(t, [[tL, 8], [tL + 0.06, -6, E.out], [tL + 0.18, 0]]) },
      armL: pousa ? { to: [lerp(-120, -190, senta), lerp(-200, -170, senta)], hand: 'mitt' } : { to: [-78, lerp(-200, -470, ergue)], front: true }, armR: pousa ? { to: [lerp(120, 190, senta), lerp(-200, -170, senta)] } : { to: [78, lerp(-200, -470, ergue)], front: true } });
    let s = bg + zf.tras + zf.corpo + zf.ombros + zf.cabeca;
    if (!pousa && t > tP - 0.05) s += G(960, zy + cy * 0.95, 0.95, crownSvg(ELA.gems, 0.2), kf(t, [[tP, -10], [tL, 0]]));
    s += zf.bracoL + zf.bracoR;
    // no fim, as lamparinas se apagam e a cena some no escuro
    const apaga = E.in(prog(t, tFim, K.close - 0.02));
    const inner = camF(s, 960, 520, 1.0 + 0.06 * prog(t, T0, K.close), 960, 500) + fadeTela(corre && !dia ? 0.22 : 0, '#0E0A18') + fadeTela(apaga);
    return memoria(inner, t, T0, { semClarao: true });
  }

  // ---------------------------------------------------- 81. a última frase dela: uma provocação. Close, queixo erguido
  function scQueixo(t, perto) {
    const T0 = perto ? K.close2 : K.close, tPv = pal(81, 'taunt');
    const ri = perto ? Math.sin(prog(t, tPv + 0.1, tPv + 0.9) * PI) : 0;
    const jz = jezJanela(t, { hy: 6 + Math.sin(t * 14) * 3 * ri, hx: 8, tilt: perto ? -6 : lerp(2, -4, prog(t, T0, T0 + 1)), bob: Math.sin(t * 2) * 2,
      face: { liner: [1, 1], lid: perto ? 0.5 : 0.4, smirk: 1, curve: perto ? 0.6 + 0.2 * ri : 0.35, look: [-0.45, 0.85], blink: piscar(t, 1.4), brow: perto ? [[0.3, 0.1], [-0.5, 1.0]] : [[0.2, 0.2], [-0.3, 0.5]], ear: Math.sin(t * 5) * 5, eyes: ri > 0.4 ? 'feliz' : null },
      armL: { to: [-64, -186] }, armR: { to: [64, -186] } });
    const s = janelaPerto(t, jz.tras + jz.corpo + jz.cabeca, jz.bracoL + jz.bracoR);
    if (perto) return out(camF(s, 965, 400, lerp(1.75, 1.82, prog(t, T0, K.jeu)), 960, 460), { vig: 1 });
    return out(camF(s, 960, 440, lerp(1.12, 1.3, E.inOut(prog(t, T0, K.close2))), 960, 470), { vig: 0.95 });
  }

  // ---------------------------------------------------- 82. "Quem de vocês está do meu lado?"
  function scJeuGrita(t) {
    const q1 = sub(82, 0), qO = pal(82, 'looked') - 0.05, tG = pal(82, 'shouted'), a = wt(82, 'Who'), b = fim(82);
    const olha = EZ.snap(prog(t, qO - 0.02, qO + 0.14)), vira = E.inOut(prog(t, qO + 0.1, qO + 0.45));
    const insp = E.inOut(prog(t, tG - 0.05, a - 0.08)), grita = t >= a - 0.08, g = EZ.over(prog(t, a - 0.08, a + 0.1));
    const boca = falaEntre(t, a, b);
    const [sx, sy] = tremor(t, a - 0.04, 18, 0.5);
    const punho = grita ? [150 + Math.sin(t * 40) * 5, lerp(-230, -548, g)] : [76, -168];
    const s = jeuPlano(t, { dy: lerp(0, -12, insp) * (1 - g) + g * 8, hx: g * 8, hy: -vira * 8 - insp * 12 * (1 - g) + boca * 6, tilt: -vira * 5 - insp * 6 * (1 - g) + g * 3, squash: -0.03 * insp * (1 - g),
      cloakWind: 0.12 + 0.3 * g * (0.6 + 0.4 * Math.sin(t * 30)),
      face: { look: t < qO ? [0.1, -0.2] : [lerp(0, 0.75, olha), lerp(-0.2, -0.95, olha)], lid: t < qO ? 0.35 : 0, blink: t < qO ? piscar(t, 0.8) : 0,
        brow: grita ? [[1.15, 0], [1.15, 0]] : [[lerp(0.6, 0.7, vira), 0], [lerp(0.6, -0.3, olha), lerp(0, 0.7, olha)]],
        curve: -0.25, mw: grita ? 36 : 22, open: grita ? Math.max(boca, 0.25) : 0, mouth: !grita && insp > 0.5 ? 'o' : null },
      armR: grita ? { to: punho, hand: 'fist', l1: 110, l2: 104, alto: true } : null,
      atras: grita ? raios(t, 960, 420, { op: 0.4, n: 22, r0: 420 }) : '' });
    return out(camF(s, 960, 520, kf(t, [[K.jeu, 1.0], [qO, 1.03, EZ.lin], [a - 0.08, 1.05], [a + 0.06, 1.16, E.out], [K.servos, 1.2, EZ.lin]]), 960, 520, sx, sy), { vig: 0.9 });
  }

  // ---------------------------------------------------- 83. "Dois ou três funcionários do palácio olharam pra ele."
  function scServos(t) {
    const t1 = pal(83, 'Two') - 0.06, t2 = t1 + 0.3, t3 = pal(83, 'three') + 0.1, tA = pal(83, 'looked');
    const sobe = (t0, d = 0.3) => (1 - EZ.over(prog(t, t0, t0 + d))) * 700;
    const perc = E.out(prog(t, t2 + 0.1, t2 + 0.3)), aflita = E.inOut(prog(t, tA - 0.1, tA + 0.35));
    const olhoX = kf(t, [[t1, -0.5], [t2 + 0.1, -0.5], [t2 + 0.2, -1, EZ.snap], [tA, -1], [tA + 0.1, 1, EZ.snap], [tA + 0.5, 1], [tA + 0.6, 0, EZ.snap]]);
    const cara = (i) => ({ look: [i === 0 ? lerp(1, 0.7, prog(t, tA - 0.2, tA)) : lerp(-1, -0.7, prog(t, tA - 0.2, tA)), lerp(-0.2, 0.9, prog(t, tA - 0.2, tA + 0.1))], wide: 0.75, mouth: i === 2 ? 'o' : null, curve: -0.3, brow: [[-0.5, 0.5], [-0.5, 0.5]], blink: piscar(t, i * 1.3 + 0.5), sweat: i === 2 });
    // antes de olharem pra baixo, os dois da frente se entreolham
    const v0 = servoJan(0, t, { dy: sobe(t1), face: cara(0), squash: 0.05 * Math.sin(prog(t, t1 + 0.2, t1 + 0.45) * PI) });
    const v1 = servoJan(1, t, { dy: sobe(t2), face: cara(1), squash: 0.05 * Math.sin(prog(t, t2 + 0.2, t2 + 0.45) * PI) });
    const v2 = servoJan(2, t, { dy: (1 - E.out(prog(t, t3, t3 + 0.5))) * 320, face: { ...cara(2), look: [-0.4, 0.9] } });
    const jz = jezJanela(t, { hy: 12 - perc * 8, hx: 8, tilt: lerp(8, 0, perc), bob: Math.sin(t * 2.2) * 2,
      face: { liner: [1, 1], lid: lerp(0.5, 0, perc), smirk: 1 - aflita, curve: lerp(0.5, -0.35, aflita), look: [olhoX, lerp(0.85, 0, perc)], wide: 0.5 * aflita, blink: piscar(t, 2.2) * (1 - perc),
        brow: [[lerp(0.25, -0.6, aflita), lerp(0.2, 0.7, aflita)], [lerp(-0.45, -0.6, aflita), lerp(0.8, 0.7, aflita)]], sweat: aflita > 0.6, ear: Math.sin(t * 9) * 8 * perc },
      armL: { to: [-58, -138] }, armR: { to: [58, -136] } });
    const fundo = v2.tudo + v1.tudo + v0.tudo + `<rect x="0" y="0" width="1920" height="1080" fill="#1A0E14" opacity="0.2"/>`;
    return out(camF(janelaPerto(t, jz.tras + jz.corpo + jz.cabeca, jz.bracoL + jz.bracoR, { fundo }), 960, 430, 1.04 + 0.04 * prog(t, K.servos, K.ordem), 960, 460), { vig: 0.9 });
  }

  // ---------------------------------------------------- 84. "Joguem essa mulher para baixo!"
  function scOrdem(t) {
    const a = seg(84), b = fim(84), tL = pal(84, 'down') - 0.06, boca = bocaDe(t, 84);
    const sobe = EZ.over(prog(t, a - 0.12, a + 0.1)), desce = EZ.over(prog(t, tL, tL + 0.14));
    const mao = [lerp(lerp(120, 196, sobe), 136, desce), lerp(lerp(-200, -560, sobe), -204, desce)];
    const [sx, sy] = tremor(t, tL + 0.1, 16, 0.4);
    const s = jeuPlano(t, { hy: boca * 6 + desce * 8, hx: 6, tilt: lerp(-4, 4, desce), cloakWind: 0.2,
      face: { look: [lerp(0.7, 0.2, desce), lerp(-0.95, -0.3, desce)], brow: [[1.2, 0], [1.2, 0]], curve: -0.4, mw: 34, open: Math.max(boca, t > a && t < b ? 0.2 : 0) },
      armR: { to: mao, hand: 'point', l1: 110, l2: 104, alto: true } });
    return out(camF(s, 960, 520, kf(t, [[K.ordem, 1.12], [tL, 1.15, EZ.lin], [tL + 0.14, 1.22, E.out], [K.jogam, 1.24, EZ.lin]]), 960, 520, sx, sy), { vig: 1 });
  }

  // ---------------------------------------------------- 85. "E eles jogaram.": três planos
  // (1) na janela, de perto: pegam, puxam para trás e a tombam por cima do parapeito
  function scJogaram(t) {
    const T0 = K.jogam, tP = seg(85) - 0.06, tR = tP + 0.06, tE = tP + 0.2, tQ = seg(85) + 0.31;
    const pega = EZ.over(prog(t, tP, tP + 0.1)), cai = prog(t, tQ, K.corte);
    const k = ESC;
    const pose = (recua, ergue, cai) => ({ rot: 30 * ergue + 90 * cai, sc: JW.s * (1 - 0.05 * recua + 0.05 * ergue + 0.22 * cai),
      px: JW.x + 10 * k * ergue + 150 * k * cai, py: JW.cabeca + 208 * JW.s + 34 * k * recua - 180 * k * ergue + 680 * k * E.in(cai) });
    const recua = Math.sin(prog(t, tR, tE + 0.04) * PI), ergue = E.inOut(prog(t, tE, tQ));
    const P = pose(recua, ergue, cai), PQ = pose(0, 1, 0);
    const ponto = (p, gx, gy) => { const an = p.rot * PI / 180; return [p.px + (gx * Math.cos(an) - gy * Math.sin(an)) * p.sc, p.py + (gx * Math.sin(an) + gy * Math.cos(an)) * p.sc]; };
    const fl = Math.sin(t * 38);
    const jz = figGira({ s: P.sc, c: JEZ, crown: t < tQ, t, legs: ergue > 0.02 ? t * 30 : null, tilt: -8 * ergue + fl * 5 * cai, squash: 0.06 * recua - 0.05 * Math.sin(ergue * PI), hx: 10 * (1 - pega),
      face: { liner: [1, 1], wide: lerp(0.5, 1, pega), mouth: 'o', open: pega, look: [kf(t, [[T0, 0], [T0 + 0.1, -1, EZ.snap], [tP - 0.08, 1, EZ.snap], [tP, 0]]), 0.5 * cai - 0.3 * ergue], brow: [[-0.8, 1], [-0.8, 1]], sweat: true,
        crownRot: 14 * pega + 22 * ergue, crownDy: 14 * ergue, sway: 14 * ergue - 30 * cai, ear: Math.sin(t * 30) * 14 },
      armL: { to: [lerp(-58, -176, pega) - 30 * cai, lerp(-138, -330 - 50 * ergue, pega) + fl * 34 * cai], hand: 'open', front: true },
      armR: { to: [lerp(58, 176, pega) + 40 * cai, lerp(-136, -330 - 50 * ergue, pega) - fl * 34 * cai], hand: 'open', front: true } }, P.rot, P.px, P.py);
    const alvo = (i, p) => { const v = SV[i], [wx, wy] = ponto(p, i === 0 ? -100 : 100, -34); return [(wx - v.x - (i === 0 ? 1 : -1) * 14 * k * ergue) / v.s, (wy - (v.cab + 398 * v.s) - 16 * k * recua + 40 * k * ergue) / v.s]; };
    const empurra = E.out(prog(t, tQ, tQ + 0.07)), solta = E.inOut(prog(t, tQ + 0.09, tQ + 0.24)), PE = pose(0, 1, 0.3), espia = E.inOut(prog(t, tQ + 0.04, tQ + 0.22));
    const braco = (i) => (pega > 0 ? { to: t >= tQ ? [lerp(lerp(alvo(i, PQ)[0], alvo(i, PE)[0], empurra), i === 0 ? 150 : -150, solta), lerp(lerp(alvo(i, PQ)[1], alvo(i, PE)[1], empurra), -196, solta)] : alvo(i, P), hand: t >= tQ ? 'open' : 'fist', front: true, bend: 'dentro', l1: 104, l2: 100 } : null);
    const caraS = (i) => ({ look: [i === 0 ? lerp(1, 0.5, pega) : lerp(-1, -0.5, pega), lerp(-0.4 * ergue, 1, espia)], wide: 0.6, curve: -0.5, brow: [[0.6 * pega, 0.2], [0.6 * pega, 0.2]], blink: 0, mouth: ergue > 0.3 && solta < 0.5 ? 'o' : null, open: ergue > 0.3 && solta < 0.5 ? 0.5 : 0 });
    const corpoS = (i) => ({ dy: (16 * recua - 40 * ergue * (1 - solta)) * k, dx: (i === 0 ? 1 : -1) * 14 * k * ergue * (1 - solta), lean: (i === 0 ? 1 : -1) * (7 * ergue * (1 - solta) - 4 * recua), hy: espia * 46 + Math.sin(prog(t, T0 + 0.04 + i * 0.06, T0 + 0.24 + i * 0.06) * PI) * 14 });
    const v0 = servoJan(0, t, { face: caraS(0), armR: braco(0), ...corpoS(0) });
    const v1 = servoJan(1, t, { face: caraS(1), armL: braco(1), ...corpoS(1) });
    const tapa = E.out(prog(t, tP, tP + 0.2));
    const v2 = servoJan(2, t, { face: { blink: 1, curve: -0.6, brow: [[-0.7, 0.4], [-0.7, 0.4]] }, armL: { to: [lerp(-108, -40, tapa), lerp(-128, -404, tapa)], front: true, hand: 'open' }, armR: { to: [lerp(108, 40, tapa), lerp(-128, -404, tapa)], front: true, hand: 'open' } });
    const sombra = `<rect x="0" y="0" width="1920" height="1080" fill="#1A0E14" opacity="0.2"/>`;
    const naJanela = t < tQ, pg = pega > 0;
    let coroa = '';
    if (t >= tQ) { const d = t - tQ, [cx0, cy0] = ponto(PQ, 0, -344); coroa = G(cx0 - 150 * k * d, cy0 - 520 * k * d + 2600 * k * d * d, JW.s, crownSvg(JEZ.gems, 0.6), -36 - d * 640); }
    let risc = '';
    if (cai > 0.08) for (let i = 0; i < 6; i++) { const [rx, ry] = ponto(P, -150 + i * 60, -420 - (i % 2) * 50); risc += `<line x1="${f1(rx)}" y1="${f1(ry)}" x2="${f1(rx - 100 * cai)}" y2="${f1(ry - 260 * cai)}" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="${r3(0.55 * cai)}"/>`; }
    const fundo = v2.tudo + v1.tras + v1.pes + v1.corpo + v1.ombros + v1.bracoR + (pg ? '' : v1.bracoL) + v1.cabeca + v0.tras + v0.pes + v0.corpo + v0.ombros + v0.bracoL + (pg ? '' : v0.bracoR) + v0.cabeca + sombra;
    const dentro = (naJanela ? jz.tras + jz.corpo : '') + (pg ? v0.bracoR + v1.bracoL : '') + (naJanela ? jz.cabeca + jz.bracoL + jz.bracoR : '');
    const frente = (naJanela ? '' : risc + jz.tudo) + coroa;
    const [sx, sy] = tremor(t, tQ, 12, 0.3);
    return out(camF(janelaPerto(t, dentro, frente, { fundo }), 960, 430, 1.0 + 0.05 * prog(t, T0, tQ), 860, 470, sx, sy - 90 * E.in(cai)), { vig: 0.9 });
  }
  // (2) do pátio: ela sai da janela já tombando, cai rodando e passa na frente do cavalo; a câmera desce junto
  function scQueda(t) {
    const T0 = K.corte, D = K.baque - T0, d = clamp(t - T0, 0, D + 0.2), u = d / D;
    const y0 = FA.base + 30, yF = FA.chao - 300, acel = (yF - y0 - 480 * D) / (D * D);
    const x = FA.x + 40 + 210 * u, y = y0 + 480 * d + acel * d * d, rot = 120 + 390 * u;
    const fl = Math.sin(t * 34), fl2 = Math.cos(t * 29);
    const jz = figGira({ s: JFs, c: JEZ, crown: false, t, legs: t * 26, tilt: fl * 9, hx: fl2 * 6, squash: 0.04 * Math.sin(t * 21),
      face: { liner: [1, 1], wide: 1, mouth: 'o', open: 1, look: [0, 0.4], brow: [[-0.8, 1], [-0.8, 1]], sweat: true, sway: fl * 24, ear: fl * 16 },
      armL: { to: [-190 + fl * 50, -330 + fl2 * 60], hand: 'open', front: true }, armR: { to: [190 + fl2 * 50, -330 - fl * 60], hand: 'open', front: true } }, rot, x, y);
    // os dois que jogaram, debruçados no parapeito, vendo cair; o de trás de olhos tapados
    const sv = (i, dx) => fig({ x: FA.x + dx, y: FA.base + 200, s: 0.8, c: SERVO(i), noShadow: true, t, hy: 26, tilt: dx < 0 ? 8 : -8, bob: Math.sin(t * 3 + i) * 2,
      face: { look: [lerp(0.2, 0.8, u), 1], wide: 0.7, curve: -0.5, brow: [[-0.5, 0.5], [-0.5, 0.5]] }, armL: { to: [-64, -236] }, armR: { to: [64, -236] } });
    const s0 = sv(0, -96), s1 = sv(1, 96);
    const s2 = fig({ x: FA.x + 6, y: FA.base + 136, s: 0.7, c: SERVO(2), noShadow: true, t, face: { blink: 1, curve: -0.6, brow: [[-0.7, 0.4], [-0.7, 0.4]] }, armL: { to: [-40, -404], front: true, hand: 'open' }, armR: { to: [40, -404], front: true, hand: 'open' } });
    let s = fachadaAlta(t, s2.tudo + s1.tras + s1.corpo + s1.cabeca + s0.tras + s0.corpo + s0.cabeca) + parapeitoFA() + s0.bracoL + s0.bracoR + s1.bracoL + s1.bracoR;
    // Jeú acompanha a queda com os olhos; o cavalo empina quando ela passa na frente dele
    const rear = kf(t, [[T0 + D * 0.5, 0], [T0 + D * 0.92, 16, E.out]]);
    s += bigaJeu({ x: 880, y: FA.chao + 2, s: 0.8, gallop: null, spin: 0, rear, t, fast: false,
      rider: { lean: -3 - 5 * (rear / 16), cloakWind: 0.1, face: { brow: [[0.9, 0], [0.9, 0]], look: [lerp(0.5, 1, u), lerp(-1, 0.3, E.in(u))] }, armR: { to: [120 - 20 * (rear / 16), -250 - 16 * (rear / 16)] } } });
    s += G(x - 20 - 60 * u, y - 280 - 200 * u, JFs, crownSvg(JEZ.gems, 0.5 + 0.5 * Math.sin(t * 20)), t * 520);
    const vx = 210 / D, vy = 480 + 2 * acel * d, vm = Math.hypot(vx, vy), nx = vx / vm, ny = vy / vm, len = 90 + vm * 0.1;
    for (let i = 0; i < 6; i++) { const o = (i - 2.5) * 44, x0 = x - ny * o - nx * (190 + (i % 2) * 50), y1 = y + nx * o - ny * (190 + (i % 2) * 50);
      s += `<line x1="${f1(x0)}" y1="${f1(y1)}" x2="${f1(x0 - nx * len)}" y2="${f1(y1 - ny * len)}" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="${r3(0.18 + 0.4 * u)}"/>`; }
    s += jz.tudo;
    const k = Math.pow(u, 1.5);
    return out(camF(s, lerp(FA.x + 40, FA.x - 40, k), lerp(-260, 640, k), lerp(1.02, 0.92, u), 960, lerp(400, 560, k)), { vig: 0.9 });
  }
  // (3) o baque fica fora de quadro, no rosto de Jeú; a poeira vem do lado onde ela caiu; a coroa bate no carro e quica
  function scBaque(t) {
    const tB = K.baque, tC = K.coroa;
    const [sx, sy] = tremor(t, tB, 26, 0.55), [cx, cy] = tremor(t, tC, 9, 0.25);
    const susto = Math.sin(prog(t, tB, tB + 0.4) * PI);
    let coroa = '';
    if (t > tC - 0.28) {
      const d = t - tC, X0 = JU.x + 300, Y0 = 790;
      const p = d < 0 ? [X0 + d * 90, Y0 + d * 2600, 200 + d * 700] : [X0 + d * 380, Y0 - 760 * d + 2700 * d * d, 200 + d * 900];
      coroa = G(p[0], p[1], 1.35, crownSvg(JEZ.gems, d > 0 && d < 0.2 ? 1 : 0.3), p[2]);
      if (d >= 0 && d < 0.14) coroa += `<path d="M ${X0} ${Y0 - 14} l -40 -32 M ${X0} ${Y0 - 14} l 0 -52 M ${X0} ${Y0 - 14} l 40 -32" fill="none" stroke="#FFF6CF" stroke-width="9" stroke-linecap="round" opacity="${r3(1 - d / 0.14)}"/>`;
    }
    let po = '', poF = '';
    for (let i = 0; i < 5; i++) { const dt = t - tB; poF += puff(1500 - i * 70 - dt * 120, 1050 - dt * 420 - (i % 2) * 60, 100 + dt * 200 + i * 8, 0.75 * Math.min(1, dt * 14) * (1 - prog(t, tB, tB + 1.2)), t, i + 20, '#C8AC86'); }
    for (let i = 0; i < 10; i++) { const dt = t - tB, lado = i < 7; po += puff(lado ? 1560 - i * 80 - dt * 160 : 300 + (i - 7) * 90, (lado ? 820 : 900) - dt * 360 - (i % 3) * 50, 100 + dt * 190 + i * 6, (lado ? 0.9 : 0.5) * Math.min(1, dt * 14) * (1 - prog(t, tB, tB + 1.4)), t, i, lado ? '#C8AC86' : '#EAD8BE'); }
    const veCoroa = t > tC - 0.2;
    const s = jeuPlano(t, { dy: susto * 16, squash: 0.08 * susto, hy: susto * 20, tilt: 3 - 7 * susto, hx: -8 * susto,
      face: { look: [veCoroa ? 0.9 : 0.85, veCoroa ? kf(t, [[tC - 0.2, 0.2], [tC, 0.6, EZ.lin], [tC + 0.3, 1]]) : 0.8], brow: [[lerp(0.9, 0.3, susto), 0.3 * susto], [lerp(0.9, 0.3, susto), 0.3 * susto]], curve: -0.3 - 0.4 * susto, mw: 22, blink: prog(t, tB, tB + 0.06) * (1 - prog(t, tB + 0.3, tB + 0.42)), plume: Math.sin(t * 30) * 14 * susto },
      atras: po, frente: poF + coroa });
    return out(camF(s, 960, 520, 1.16 + 0.04 * E.out(prog(t, tB, tB + 0.25)), 960, 520, sx + cx, sy + cy), { vig: 1 });
  }

  // ---------------------------------------------------- 86a. "Ela se arrumou como rainha.": a coroa no chão do pátio
  function scCoroaChao(t) {
    const T0 = K.chao, u = prog(t, T0, K.olham), dt = t - T0;
    // ao fundo, fora de foco, o pé do muro e o portão; na frente, o chão de pedra em perspectiva
    let s = borra(camF(fachadaAlta(t), 760, 900, 1.6, 960, 560), 7);
    const HZ = 420, VP = [960, -700];
    s += `<rect x="-500" y="${HZ}" width="2920" height="1100" fill="#DCC8A8"/><line x1="-500" y1="${HZ}" x2="2420" y2="${HZ}" stroke="#B9A27E" stroke-width="5"/>`;
    for (let k = 0, y = HZ; y < 1500; k++) { const h = 26 + k * k * 9 + k * 16; y += h; s += `<line x1="-500" y1="${f1(y)}" x2="2420" y2="${f1(y)}" stroke="#B9A27E" stroke-width="${f1(3 + k * 0.8)}"/>`; }
    for (let i = -14; i <= 14; i++) { const xb = 960 + i * 240, a0 = (HZ - VP[1]) / (1500 - VP[1]); s += `<line x1="${f1(VP[0] + (xb - VP[0]) * a0)}" y1="${HZ}" x2="${xb}" y2="1500" stroke="#B9A27E" stroke-width="4"/>`; }
    s += `<rect x="-500" y="${HZ}" width="2920" height="1100" fill="url(#jzFade)" opacity="0.18"/>`;
    // a coroa caída, o brilho que se apaga; um brinco dela mais adiante; a poeira assentando
    s += `<ellipse cx="900" cy="768" rx="260" ry="30" fill="#000" opacity="0.25"/>` + G(900, 730, 2.3, crownSvg(JEZ.gems, Math.max(0.08, 0.9 * (1 - prog(t, T0, T0 + 1.3)))), -20);
    s += `<ellipse cx="1330" cy="712" rx="40" ry="9" fill="#000" opacity="0.2"/><ellipse cx="1330" cy="700" rx="26" ry="14" fill="none" stroke="${OL}" stroke-width="16"/><ellipse cx="1330" cy="700" rx="26" ry="14" fill="none" stroke="#F2C24E" stroke-width="7"/>`;
    for (let i = 0; i < 7; i++) s += puff(420 + i * 190 + dt * 40, 700 - dt * 26 - (i % 2) * 70, 80 + dt * 40 + i * 6, 0.42 * (1 - u), t, i, '#D8C0A0');
    return out(camF(s, 980, 640, lerp(1.0, 1.1, E.inOut(u)), 960, 560), { vig: 1.15 });
  }
  // ---------------------------------------------------- 86b. "E foi jogada por gente da própria casa.": os funcionários olhando de cima
  function scOlhamBaixo(t) {
    const T0 = K.olham, u = prog(t, T0, K.entra), tG = pal(86, 'people'), tC = pal(86, 'house');
    const vira1 = E.inOut(prog(t, tG - 0.1, tG + 0.3)), cobre0 = E.inOut(prog(t, tC - 0.5, tC - 0.1));
    const SIL = JP.sill + 6, ap = (y, s) => (SIL - y) / s;
    // os três debruçados no parapeito, olhando para baixo, onde ela caiu
    const y0 = 470 + 398 * 1.3, y1 = 470 + 398 * 1.3, y2 = 330 + 398 * 1.05;
    const v2 = fig({ x: 980, y: y2, s: 1.05, c: SERVO(2), noShadow: true, t, bob: Math.sin(t * 2.4) * 2, hy: 20,
      face: { look: [0, 1], wide: 0.8, mouth: 'o', curve: -0.6, brow: [[-0.8, 0.6], [-0.8, 0.6]] }, armL: { to: [-20, -330], front: true, hand: 'open' }, armR: { to: [90, -160] } });
    const v1 = fig({ x: 1170, y: y1, s: 1.3, c: SERVO(1), noShadow: true, t, bob: Math.sin(t * 2.6 + 1) * 2, hy: 26, tilt: -8 - 16 * vira1,
      face: { look: [lerp(-0.2, 0.95, vira1), lerp(1, 0.1, vira1)], wide: 0.6 * (1 - vira1), lid: 0.55 * vira1, curve: -0.55, brow: [[-0.6, 0.4], [-0.6, 0.4]], blink: piscar(t, 1.2) },
      armL: { to: [-96, ap(y1, 1.3)], hand: 'mitt' }, armR: { to: [96, ap(y1, 1.3)], hand: 'mitt' } });
    const v0 = fig({ x: 750, y: y0, s: 1.3, c: SERVO(0), noShadow: true, t, bob: Math.sin(t * 2.6) * 2, hy: 26 + 10 * cobre0, tilt: 8,
      face: { look: [0.2, 1], wide: 0.7, curve: -0.6, brow: [[-0.7, 0.5], [-0.7, 0.5]], blink: Math.max(piscar(t, 0.3), cobre0 > 0.6 ? 1 : 0) },
      armL: { to: [lerp(-96, -34, cobre0), lerp(ap(y0, 1.3), -400, cobre0)], hand: cobre0 > 0.3 ? 'open' : 'mitt', front: true }, armR: { to: [lerp(96, 34, cobre0), lerp(ap(y0, 1.3), -400, cobre0)], hand: cobre0 > 0.3 ? 'open' : 'mitt', front: true } });
    const dentro = v2.tudo + v1.tras + v1.corpo + v1.ombros + v1.cabeca + v0.tras + v0.corpo + v0.ombros + v0.cabeca + (cobre0 > 0.15 ? v0.bracoL + v0.bracoR : '');
    const s = janelaPerto(t, dentro, v1.bracoL + v1.bracoR + (cobre0 > 0.15 ? '' : v0.bracoL + v0.bracoR));
    return out(camF(s, 960, 440, lerp(1.2, 1.06, E.out(u)), 960, 450), { vig: 1 });
  }

  // ---------------------------------------------------- 87. "Jeú entrou, comeu, bebeu e só então deu a ordem:"
  function scEntra(t) {
    const T0 = K.entra, anda = prog(t, T0 + 0.05, T0 + 0.75), senta = E.inOut(prog(t, T0 + 0.72, K.come - 0.02));
    const jx = lerp(1780, 960, E.inOut(anda));
    const poe = E.inOut(prog(t, T0 + 0.75, K.come)), my = naMesa(senta);
    const s = salaoJeu(t, { jx, sentado: senta, bracosAtras: poe < 0.3, jeu: { walk: anda > 0 && anda < 1 ? t * 9 : null, cloakWind: anda < 1 ? 0.3 : 0.05, face: { look: [anda < 1 ? -0.8 : 0, 0.3], brow: [[0.5, 0], [0.5, 0]], curve: -0.1, lid: 0.2, blink: piscar(t, 0.5) },
      armL: poe > 0 ? { to: [lerp(-108, -150, poe), lerp(-128, my, poe)], hand: 'mitt' } : null, armR: poe > 0 ? { to: [lerp(108, 150, poe), lerp(-128, my, poe)], hand: 'mitt' } : null } });
    return out(camF(s, 960, 560, lerp(1.0, 1.06, prog(t, T0, K.come)), 960, 540), { vig: 1 });
  }
  function scCome(t) {
    const T0 = K.come, tC = pal(87, 'ate'), tB = pal(87, 'drank'), tS = pal(87, 'only'), tO = pal(87, 'order');
    // o pão: pega, morde, mastiga
    const pao = kf2(t, [[T0, [150, naMesa()]], [tC - 0.2, [90, -330], E.inOut], [tC + 0.05, [40, -360], EZ.snap], [tC + 0.3, [130, -270], E.inOut], [tB + 0.6, [150, naMesa()], E.inOut]]);
    const morde = t > tC - 0.02 && t < tC + 0.08 ? 0.7 : 0, mast = t > tC + 0.08 && t < tC + 0.55 ? Math.abs(Math.sin((t - tC) * 22)) * 0.18 : 0;
    // a taça: pega, vira a cabeça para trás e bebe; bate a taça na mesa
    const tacaOn = t > tB - 0.25 && t < tB + 0.72;
    const taca = kf2(t, [[tB - 0.25, [-84, naMesa() + 8]], [tB, [-60, -300], E.inOut], [tB + 0.08, [-30, -350], E.out], [tB + 0.5, [-30, -350]], [tB + 0.72, [-84, naMesa() + 8], E.in]]);
    const bebe = E.inOut(prog(t, tB, tB + 0.1)) * (1 - E.inOut(prog(t, tB + 0.45, tB + 0.6)));
    // a mão limpa a boca
    const limpa = prog(t, tB + 0.78, tB + 1.08), lp = limpa > 0 && limpa < 1;
    const recosta = E.inOut(prog(t, tS - 0.1, tS + 0.3)), olha = E.inOut(prog(t, tO - 0.35, tO));
    const armR = lp ? { to: [lerp(-20, 120, limpa), -370 + Math.sin(limpa * PI) * 10], hand: 'fist', front: true } : t < tB + 0.7 ? { to: pao, hand: 'fist', front: true, prop: (x, y) => paoSvg(x - 4, y - 10, 0.8) } : { to: [lerp(150, 140, recosta), naMesa()], hand: 'mitt' };
    const armL = tacaOn ? { to: taca, hand: 'fist', front: true, prop: (x, y) => tacaSvg(x, y + 28, 0.8) } : { to: [-150, naMesa()], hand: 'mitt' };
    const s = salaoJeu(t, { fundoBorra: 3, mesa: { taca: !tacaOn }, jdy: -recosta * 4,
      jeu: { tilt: -14 * bebe + 3 * recosta, hy: -bebe * 6 + recosta * 4, lean: -2 * recosta,
        face: { look: [lerp(0, 0.85, olha), lerp(0.25, -0.1, olha) - 0.6 * bebe], blink: bebe > 0.5 ? 1 : piscar(t, 1.1), lid: 0.3 * recosta, curve: lerp(0, 0.25, recosta), brow: [[0.4, 0], [0.4, 0]], mouth: morde > 0 ? 'o' : null, open: morde || mast, mw: 24 },
        armR, armL } });
    return out(camF(s, 960, 560, lerp(1.55, 1.62, prog(t, T0, K.manda)), 960, 500), { vig: 1 });
  }

  // ---------------------------------------------------- 88. "Peguem aquela maldita e sepultem-na, afinal era filha de rei."
  function scManda(t) {
    const T0 = K.manda, boca = bocaDe(t, 88), tM = pal(88, 'cursed'), tA = pal(88, 'for'), tR = pal(88, 'king');
    const aponta = EZ.over(prog(t, seg(88) - 0.1, seg(88) + 0.15)) * (1 - E.inOut(prog(t, tA - 0.25, tA)));
    const ombro = Math.sin(prog(t, tA - 0.05, tR + 0.35) * PI);
    const vao = E.inOut(prog(t, tR + 0.05, tR + 0.45));
    const armR = ombro > 0.05 ? { to: [lerp(140, 210, ombro), lerp(naMesa(), -330, ombro)], hand: 'open' } : { to: [lerp(140, 270, aponta), lerp(naMesa(), -430, aponta)], hand: aponta > 0.3 ? 'point' : 'mitt', l1: 100, l2: 98 };
    const armL = ombro > 0.05 ? { to: [lerp(-150, -210, ombro), lerp(naMesa(), -330, ombro)], hand: 'open' } : { to: [-150, naMesa()], hand: 'mitt', prop: (x, y) => paoSvg(x + 6, y - 8, 0.7) };
    // dois funcionários de pé, à direita, recebem a ordem; no fim, curvam-se e saem
    const v = (i, x) => { const sai = prog(t, tR + 0.15 + i * 0.12, K.noite), xx = x + E.in(sai) * 700; return fig({ x: xx, y: 900, s: 0.86, c: SERVO(i), t, walk: sai > 0 ? t * 11 : null, lean: sai > 0 ? 8 : -10 * Math.sin(prog(t, tR - 0.1, tR + 0.3) * PI), face: { look: [-1, 0.2], wide: 0.4, curve: -0.3, brow: [[-0.4, 0.3], [-0.4, 0.3]], blink: piscar(t, i + 0.3) }, armL: { to: [-60, -200], front: true }, armR: { to: [60, -200], front: true } }).tudo; };
    const s = salaoJeu(t, { fundoBorra: 3, atras: v(1, 1720) + v(0, 1540),
      jeu: { hy: boca * 5 - ombro * 12, tilt: lerp(-3, 6, ombro) + Math.sin(t * 2.4) * 1.5, lean: -2,
        face: { look: [lerp(0.7, 0.3, ombro), lerp(0.1, -0.1, ombro)], brow: ombro > 0.3 ? [[-0.3, 0.8], [-0.3, 0.8]] : [[0.9, 0], [0.9, 0]], curve: ombro > 0.3 ? 0.15 : -0.3, lid: 0.35 + 0.2 * vao, mw: 26, open: boca, blink: piscar(t, 0.9) },
        armR, armL } });
    return out(camF(s, 1190, 560, lerp(1.36, 1.44, prog(t, T0, K.noite)), 960, 500), { vig: 1 });
  }

  // ---------------------------------------------------- 89. "Foram sepultar. E só encontraram o crânio, os pés e as mãos."
  // A mesma cena do começo do vídeo: os dois com a tocha e o pano, junto ao muro, à noite. O que sobrou fica atrás do mato.
  function noiteCampo(t, o) {
    const { ax, bx, fy, ve, vira, anda, baixa, solta } = o;
    let s = campoMuro(t, { hora: 'noite', seed: 31, luaX: 1700, luaY: 110 });
    const S = 0.9;
    const tm = [lerp(-150, -200, baixa), lerp(-390, -200, baixa)];
    const tx = ax + tm[0] * S, ty = fy + tm[1] * S - 150 * S;
    const fl = Math.sin(t * 16) * 0.08 + Math.sin(t * 7.1) * 0.06;
    s += `<circle cx="${f1(tx)}" cy="${f1(ty + 80)}" r="${f1(560 * (1 + fl))}" fill="url(#jzGlow)" opacity="0.62"/>`;
    if (baixa > 0) s += `<ellipse cx="${f1(lerp(ax, bx, 0.5) - 120)}" cy="${fy + 150}" rx="${f1(420 * (1 + fl))}" ry="90" fill="url(#jzGlow)" opacity="${r3(0.7 * baixa)}"/>`;
    // um cão, em silhueta, se afasta junto ao muro
    if (o.cao != null) s += cao({ x: lerp(700, 180, o.cao), y: 712 - Math.abs(Math.sin(t * 11)) * 3, s: 0.55, flip: true, walk: t * 11, t, col: '#141018', rim: '#7C90CC', wag: 0.2, head: -6 });
    s += fig({ x: ax, y: fy, s: S, c: SERVO(0), t, walk: anda ? t * 9 : null, bob: 20 * ve * (1 - vira), lean: -6 * ve * (1 - vira) + 5 * vira, hy: 10 * ve * (1 - vira),
      face: { look: [lerp(-0.6, -0.5, ve), lerp(0.2, 0.95, ve)], wide: 0.8 * ve, curve: -0.5 * ve, brow: [[-0.7 * ve, 0.6 * ve], [-0.7 * ve, 0.6 * ve]], blink: piscar(t, 0.7) * (1 - ve), sweat: ve > 0.8 },
      armL: { to: tm, hand: 'fist', prop: tocha(t), front: true, l1: 104, l2: 100 }, armR: o.tapa ? { to: [lerp(108, 20, o.tapa), lerp(-128, -360, o.tapa)], hand: 'open', front: true } : null }).tudo;
    const sb = fig({ x: bx, y: fy, s: S, c: SERVO(1), t, walk: anda ? t * 9 + 1.5 : null, lean: vira * 6,
      face: { look: [lerp(-0.6, lerp(-0.6, 0.9, vira), ve), lerp(0.2, lerp(0.95, 0, vira), ve)], wide: 0.8 * ve * (1 - vira), blink: Math.max(piscar(t, 1.9) * (1 - ve), vira), curve: -0.6 * ve, brow: [[-0.8 * ve, 0.5 * ve], [-0.8 * ve, 0.5 * ve]] },
      armL: { to: [-40, -196], front: true }, armR: { to: [44, -190], front: true } });
    // o pano dobrado nos braços dele (escorrega quando ele recua) e a pá no ombro
    const pano = solta > 0 ? panoDobrado(bx + 20 * solta, fy - 190 * S + solta * 150, S * 0.95, solta * 40) : panoDobrado(bx, fy - 190 * S, S * 0.95);
    s += sb.tras + pa(bx + 118 * S, fy - 400 * S, S * 0.9, 162) + sb.pes + sb.corpo + sb.ombros + sb.cabeca + pano + sb.bracoL + sb.bracoR;
    // o mato na frente, que esconde o que eles veem
    s += mato(lerp(ax, bx, 0.5) - 330, fy + 140, 1.3, '#1A161E') + mato(lerp(ax, bx, 0.5) - 120, fy + 160, 1.1, '#221C26') + mato(lerp(ax, bx, 0.5) + 160, fy + 150, 1.2, '#1A161E');
    const idn = 'j6n' + (UID++);
    s += `<radialGradient id="${idn}" gradientUnits="userSpaceOnUse" cx="${f1(tx)}" cy="${f1(ty + 100)}" r="1000"><stop offset="0.3" stop-color="#0F1030" stop-opacity="0"/><stop offset="1" stop-color="#0F1030" stop-opacity="0.55"/></radialGradient><rect x="-800" y="-600" width="3600" height="2600" fill="url(#${idn})"/>`;
    return { s, tx, ty };
  }
  function scNoiteAnda(t) {
    const T0 = K.noite, u = prog(t, T0, K.param);
    const ax = lerp(1900, 1150, u), bx = ax + 210;
    const { s } = noiteCampo(t, { ax, bx, fy: 880, ve: 0, vira: 0, anda: true, baixa: 0, solta: 0 });
    return out(camF(s, lerp(1500, 1180, u), 600, 1.0, 960, 540), { vig: 1.1 });
  }
  function scNoitePara(t) {
    const T0 = K.param, ve = E.out(prog(t, T0 + 0.25, T0 + 0.55)), baixa = E.inOut(prog(t, T0 + 0.1, T0 + 0.5));
    const vira = E.inOut(prog(t, pal(89, 'skull') - 0.1, pal(89, 'skull') + 0.3));
    const { s } = noiteCampo(t, { ax: 1150 + 30 * E.out(prog(t, T0, T0 + 0.2)), bx: 1360 + 40 * vira, fy: 880, ve, vira, anda: t < T0 + 0.12, baixa, solta: 0, cao: prog(t, T0 + 0.2, K.rostos + 0.2) });
    return out(camF(s, 1180, 600, lerp(1.05, 1.12, prog(t, T0, K.rostos)), 960, 540), { vig: 1.1 });
  }
  function scNoiteRostos(t) {
    const T0 = K.rostos, tapa = E.out(prog(t, T0 + 0.15, T0 + 0.45)), solta = E.in(prog(t, pal(89, 'hands') - 0.05, pal(89, 'hands') + 0.45));
    const { s } = noiteCampo(t, { ax: 1180, bx: 1400, fy: 880, ve: 1, vira: 1, anda: false, baixa: 1, solta, tapa: tapa * 0.95 });
    return out(camF(s, 1290, 500, lerp(1.75, 1.85, prog(t, T0, K.conta)), 960, 470), { vig: 1.2 });
  }

  // ---------------------------------------------------- 90. "Voltaram e contaram a Jeú. E ele disse:"
  function scConta(t) {
    const T0 = K.conta, chega = E.out(prog(t, T0 + 0.05, T0 + 0.7)), tJ = pal(90, 'Jehu'), tD = wt(90, 'And#2');
    const gesto = Math.sin(prog(t, T0 + 0.8, tJ + 0.4) * PI), levanta = E.inOut(prog(t, tD - 0.05, tD + 0.45)), para = E.out(prog(t, tJ - 0.3, tJ));
    const v = (i, x0, x1) => { const xx = lerp(x0, x1, chega); return fig({ x: xx, y: 900, s: 0.86, c: SERVO(i), t, walk: chega < 0.95 ? t * 12 + i : null, lean: chega < 0.95 ? -6 : -12 + 6 * gesto,
      face: { look: [-1, 0.1], wide: 0.7, curve: -0.6, brow: [[-0.7, 0.6], [-0.7, 0.6]], sweat: true, blink: piscar(t, i * 2.1) },
      armL: i === 0 ? { to: [lerp(-108, -200, gesto), lerp(-128, -260, gesto)], hand: 'open' } : { to: [-60, -200], front: true }, armR: i === 0 ? { to: [lerp(108, 30, gesto), lerp(-128, -260, gesto)], hand: 'open', front: true } : { to: [60, -200], front: true } }); };
    const v0 = v(0, 1900, 1440), v1 = v(1, 2120, 1660);
    const pano = panoDobrado(lerp(2120, 1660, chega), 900 - 190 * 0.86, 0.82);
    // Jeú, ainda comendo uvas; para de mastigar, e em "E ele disse:" se levanta
    const uva = t < tJ ? Math.abs(Math.sin(t * 12)) * 0.15 : 0;
    const s = salaoJeu(t, { sentado: 1 - levanta, atras: v1.tudo + pano + v0.tudo,
      jeu: { tilt: -3 * para, hy: 0,
        face: { look: [lerp(0.2, 0.9, para), lerp(0.4, 0, para)], brow: [[lerp(0.2, 0.7, para), 0], [lerp(0.2, 0.7, para), 0]], curve: lerp(0.15, -0.35, para), lid: lerp(0.3, 0, para), open: uva, mw: 22, blink: piscar(t, 1.5) },
        armR: { to: t < tJ ? [lerp(60, 140, para), lerp(-330, naMesa(1 - levanta), para)] : [140, naMesa(1 - levanta)], hand: 'fist', prop: t < tJ ? (x, y) => `<circle cx="${f1(x + 4)}" cy="${f1(y - 30)}" r="13" fill="#6B4A7A" ${stk(3)}/><circle cx="${f1(x + 22)}" cy="${f1(y - 18)}" r="12" fill="#6B4A7A" ${stk(3)}/>` : null },
        armL: { to: [-150, naMesa(1 - levanta)], hand: 'mitt' } } });
    return out(camF(s, 1150, 560, lerp(1.22, 1.28, prog(t, T0, K.diz)), 960, 520), { vig: 1 });
  }

  // ---------------------------------------------------- 91. "Cumpriu-se a palavra do Senhor..." (Jeú, sério) e a memória de Elias na vinha
  function scDiz(t, parte) {
    const boca = bocaDe(t, 91), T0 = parte ? K.diz2 : K.diz, tS = pal(91, 'Lord');
    const dedo = parte ? 0 : EZ.over(prog(t, tS - 0.2, tS + 0.1)) * (1 - E.inOut(prog(t, K.elias - 0.5, K.elias - 0.1)));
    const baixa = parte ? E.inOut(prog(t, pal(91, 'flesh') - 0.2, pal(91, 'Jezebel'))) : 0;
    const s = salaoJeu(t, { sentado: 0, fundoBorra: 4, bracosAtras: false,
      jeu: { hy: boca * 5 + 6 * baixa, tilt: Math.sin(t * 1.8) * 1.2 + 3 * baixa, bob: Math.sin(t * 2) * 1.5,
        face: { look: [parte ? 0.15 : -0.1, lerp(0, 0.55, baixa)], brow: [[0.45, 0.1], [0.45, 0.1]], curve: -0.2, lid: 0.25 + 0.25 * baixa, mw: 25, open: boca, blink: piscar(t, 2.7) },
        armR: dedo > 0.02 ? { to: [lerp(130, 150, dedo), lerp(-170, -480, dedo)], hand: 'point', l1: 100, l2: 98 } : { to: [130, -170], hand: 'mitt' },
        armL: parte ? { to: [lerp(-130, -170, baixa), lerp(-170, -210, baixa)], hand: baixa > 0.4 ? 'point' : 'mitt' } : { to: [-130, -170], hand: 'mitt' } } });
    const z = parte ? lerp(2.0, 2.12, prog(t, T0, K.cova)) : lerp(1.85, 2.0, prog(t, T0, K.elias));
    return out(camF(s, 960, 470, z, 960, 440), { vig: 1.1 });
  }
  function scElias(t) {
    const T0 = K.elias, a = wt(91, 'On'), b = wt(91, 'will'), boca = falaEntre(t, a, b), tC = pal(91, 'Jezreel', 0.35);
    const aponta = EZ.over(prog(t, T0 + 0.1, T0 + 0.35)), vira = E.inOut(prog(t, a - 0.1, a + 0.5));
    const recua = E.out(prog(t, T0 + 0.2, T0 + 0.7)), treme = Math.sin(t * 34) * 2 * recua;
    let s = vinhaW(t, { hora: 'dia' });
    // os cães junto ao muro do palácio (em silhueta)
    const vc = E.out(prog(t, tC - 0.25, tC + 0.25));
    if (vc > 0) s += OP(vc, cao({ x: 260 + (t - tC) * 90, y: 880, s: 0.75, walk: t * 10, t, col: '#2A2228', rim: '#8A7A6A' }) + cao({ x: 60 + (t - tC) * 110, y: 900, s: 0.85, walk: t * 10 + 1, t, col: '#2A2228', rim: '#8A7A6A' }));
    s += fig({ x: lerp(740, 690, recua) + treme, y: 900, s: 0.92, c: ACABE, t, lean: -6 * recua, hy: recua * 6,
      face: { wide: 0.5 + 0.5 * recua, look: [1, -0.1], curve: -0.8, mw: 22, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: true, crownRot: -10 * recua },
      armL: { to: [lerp(-108, -170, recua), lerp(-128, -350, recua)], hand: 'open' }, armR: { to: [lerp(108, 70, recua), lerp(-128, -236, recua)], hand: 'open', front: true } }).tudo;
    // Elias aponta para Acabe e, na sentença, para o muro
    const alvo = [lerp(-250, -260, vira), lerp(-300, -380, vira)];
    s += fig({ x: 1290, y: 900, s: 0.92, c: ELIAS, t, lean: -3, hy: boca * 5, bob: Math.sin(t * 2.4) * 2, tilt: lerp(-4, -8, vira),
      face: { look: [-1, lerp(0.1, -0.2, vira)], brow: [[1.1, 0], [1.1, 0]], open: Math.max(boca, t > a && t < b ? 0.12 : 0), curve: -0.4, mw: 32 },
      armL: { to: [lerp(-108, alvo[0], aponta), lerp(-128, alvo[1] + Math.sin(t * 12) * 6 * boca, aponta)], hand: 'point', front: true, l1: 104, l2: 100 }, armR: { to: [112, -150], hand: 'fist' } }).tudo;
    const pan = E.inOut(prog(t, a, tC + 0.2));
    const inner = camF(s, lerp(1010, 760, pan), 600, lerp(1.1, 1.04, pan), 960, 540);
    return memoria(inner, t, T0);
  }

  // ---------------------------------------------------- 92. a cova aberta e vazia, de madrugada; os cães vão embora pelo morro
  function scCova(t) {
    const T0 = K.cova, u = prog(t, T0, K.cova2);
    const s = campoAurora(t, { vento: 0.4 });
    return out(camF(s, 560, 840, lerp(1.45, 1.55, E.inOut(u)), 960, 560), { vig: 1.1 });
  }
  function scCovaAberta(t) {
    const T0 = K.cova2, u = prog(t, T0, K.b), tN = pal(92, 'no');
    const vento = 0.4 + 0.6 * E.out(prog(t, tN - 0.2, tN + 0.4));
    const s = campoAurora(t, { vento, caes: caesIndo(t, T0 - 0.2) }) + passaros(t, 4, 140, 17, '#4A3440');
    return out(camF(s, lerp(900, 980, E.inOut(u)), lerp(700, 640, E.inOut(u)), lerp(1.0, 0.94, E.inOut(u)), 960, 540), { vig: 1.05 });
  }

  // ====================================================================== linha do tempo
  const cenas = [
    { a: K.a, b: K.jan, f: (t) => selo(t, at(77), 4), ref: null, cut: true, dark: true },
    { a: K.jan, b: K.quarto, f: scJanelaVazia, ref: null, cut: true, dark: true },
    { a: K.quarto, b: K.espelho, f: scQuarto, ref: '2 Kings 9:30', cut: true, dark: true },
    { a: K.espelho, b: K.fora, f: scEspelho, ref: null, cut: true, dark: true },
    { a: K.fora, b: K.portao, f: scNaJanela, ref: null, cut: true, dark: true },
    { a: K.portao, b: K.provoca, f: scPortao, ref: '2 Kings 9:31', cut: true, dark: (t) => t > pal(79, 'called') + 0.15 },
    { a: K.provoca, b: K.zinri, f: scProvoca, ref: null, cut: true, dark: true },
    { a: K.zinri, b: K.zinri2, f: scZinri1, ref: '1 Kings 16:10', cut: true, dark: true },
    { a: K.zinri2, b: K.zinri3, f: scZinri2, ref: null, cut: true, dark: true },
    { a: K.zinri3, b: K.close, f: scZinri3, ref: [[wt(80, 'He'), '1 Kings 16:15']], cut: true, dark: true },
    { a: K.close, b: K.close2, f: (t) => scQueixo(t, false), ref: '2 Kings 9:31', cut: true, dark: true },
    { a: K.close2, b: K.jeu, f: (t) => scQueixo(t, true), ref: null, cut: true, dark: true },
    { a: K.jeu, b: K.servos, f: scJeuGrita, ref: '2 Kings 9:32', cut: true, dark: true },
    { a: K.servos, b: K.ordem, f: scServos, ref: null, cut: true, dark: true },
    { a: K.ordem, b: K.jogam, f: scOrdem, ref: '2 Kings 9:33', cut: true, dark: true },
    { a: K.jogam, b: K.corte, f: scJogaram, ref: null, cut: true, dark: true },
    { a: K.corte, b: K.baque, f: scQueda, ref: null, cut: true },
    { a: K.baque, b: K.chao, f: scBaque, ref: null, cut: true, dark: true },
    { a: K.chao, b: K.olham, f: scCoroaChao, ref: null, cut: true },
    { a: K.olham, b: K.entra, f: scOlhamBaixo, ref: null, cut: true, dark: true },
    { a: K.entra, b: K.come, f: scEntra, ref: '2 Kings 9:34', cut: true, dark: true },
    { a: K.come, b: K.manda, f: scCome, ref: null, cut: true, dark: true },
    { a: K.manda, b: K.noite, f: scManda, ref: null, cut: true, dark: true },
    { a: K.noite, b: K.param, f: scNoiteAnda, ref: '2 Kings 9:35', cut: true, dark: true },
    { a: K.param, b: K.rostos, f: scNoitePara, ref: null, cut: true, dark: true },
    { a: K.rostos, b: K.conta, f: scNoiteRostos, ref: null, cut: true, dark: true },
    { a: K.conta, b: K.diz, f: scConta, ref: '2 Kings 9:36', cut: true, dark: true },
    { a: K.diz, b: K.elias, f: (t) => scDiz(t, 0), ref: null, cut: true, dark: true },
    { a: K.elias, b: K.diz2, f: scElias, ref: '1 Kings 21:23', cut: true, dark: true },
    { a: K.diz2, b: K.cova, f: (t) => scDiz(t, 1), ref: '2 Kings 9:36', cut: true, dark: true },
    { a: K.cova, b: K.cova2, f: scCova, ref: null, cut: true, dark: true },
    { a: K.cova2, b: K.b, f: scCovaAberta, ref: [[pal(92, 'no') - 0.2, '2 Kings 9:10']], cut: true, dark: true },
  ];

  // efeitos sonoros, no quadro da animação: [t, 'nome', volume, duração para ambiente]
  const som = [
    [at(77) + 0.35, 'carimbo', 0.8],
    [K.jan, 'vento_a', 0.3, 1.3],
    [K.quarto + 0.3, 'passos_b', 0.45], [pal(78, 'Jezreel') - 0.5, 'biga', 0.15],
    [pal(78, 'painted', -0.04), 'pincel', 0.6], [pal(78, 'painted', 0.42), 'pincel', 0.55], [wt(78, 'adorned') + 0.12, 'pano', 0.35], [wt(78, 'adorned') + 0.96, 'tinido_a', 0.45], [K.fora - 0.45, 'whoosh2', 0.3],
    [K.fora, 'brisa', 0.25, 2.1],
    [K.portao + 0.05, 'biga', 0.75], [K.portao + 1.2, 'relincho', 0.55],
    [K.zinri, 'whoosh2', 0.3], [K.zinri2 + 0.12, 'taca', 0.5], [K.zinri2 + 0.3, 'tinido_a', 0.55], [K.zinri3 + 0.5, 'tinido_a', 0.3], [wt(80, 'He') + 0.1, 'whoosh2', 0.35], [K.close - 0.45, 'sino_grave', 0.4],
    [wt(82, 'Who') - 0.06, 'tambor', 0.55], [wt(82, 'Who'), 'relincho', 0.25],
    [pal(83, 'Two') - 0.06, 'pano', 0.35], [pal(83, 'Two') + 0.24, 'pano', 0.3], [pal(83, 'three') + 0.1, 'pano', 0.25],
    [pal(84, 'down') + 0.08, 'tambor', 0.6],
    [seg(85) - 0.06, 'agarra', 0.75], [seg(85) + 0.31, 'pano', 0.6], [K.corte, 'whoosh2', 0.55], [K.corte + 0.75, 'relincho', 0.6], [K.baque, 'baque', 0.9], [K.coroa, 'tinido_a', 0.65],
    [K.chao, 'vento_a', 0.25, 1.8],
    [K.entra + 0.05, 'passos_b', 0.45], [pal(87, 'ate'), 'comer', 0.7], [pal(87, 'drank') + 0.06, 'gole', 0.7], [pal(87, 'drank') + 0.72, 'taca', 0.45],
    [K.manda + 4.0, 'passos_b', 0.3],
    [K.noite, 'grilos', 0.4, 5.6], [K.noite, 'tocha', 0.3, 5.6], [K.noite + 0.1, 'passos_terra', 0.45], [K.param + 0.6, 'rosnado', 0.25], [pal(89, 'hands') + 0.4, 'pano', 0.4],
    [K.conta + 0.05, 'passos_b', 0.5],
    [K.elias, 'whoosh2', 0.3], [pal(91, 'Jezreel', 0.3), 'rosnado', 0.35],
    [K.cova, 'vento_a', 0.35, 7.3], [K.cova2 + 0.4, 'corvos', 0.2], [pal(92, 'no') - 0.1, 'vento_a', 0.45, 2.0],
  ].filter((x) => x[2] > 0);
  return { cenas, som };
})();
