// Por que Pilatos lavou as mãos? Vídeo longo, 1920×1080, no padrão do boneco articulado (boneco-lib.js), como
// jezabel-historia e me-afastei-de-deus. Por enquanto, só o gancho (parte 1 do roteiro).
// Jesus na cruz sempre em silhueta; sem sangue em close; mãos sem dedos.
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda fica em y 920 a ~990.

const PI = Math.PI;
const pw = (i, w, d = 0) => wordTime(i, w) + d;
// câmera: o ponto (wx, wy) do cenário vai para o centro do quadro, com zoom z e tremor (sx, sy)
const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
const hex2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
// sombra embaixo, para a legenda ler em cima de qualquer cena
const PE_LEGENDA = `<defs><linearGradient id="plPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.55" stop-color="#000" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect x="0" y="790" width="${W}" height="${H - 790}" fill="url(#plPeLeg)"/>`;
// silhueta (escura) e contorno de luz (claro) para quem está no monte
const PL_DEFS = `<defs><filter id="plSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.07  0 0 0 0 0.05  0 0 0 0 0.06  0 0 0 1 0"/></filter><filter id="plRim" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.52  0 0 0 0 0.56  0 0 0 0 0.66  0 0 0 1 0"/></filter></defs>`;

// ---------------------------------------------------------------------- personagens
// Pilatos, governador romano: sem barba, cabelo curto, túnica clara e toga com a barra vinho.
const PILATOS = { skin: '#DDA869', hair: '#6A625C', hairType: 'short', robe: '#D9CBB2', costume: 'romano', toga: '#FBF7EE', listra: '#8E2F45', sleeve: '#F1EADC', trim: '#8E2F45', shoe: '#7A4A2E', browCol: '#3F3632', browW: 11.5, blush: 0.13 };
const SOLDADO = (i) => ({ skin: '#C68B59', hair: '#2A1D16', hairType: null, beard: i % 2 === 0, helmet: true, faceDy: 8, robe: '#8E2F3A', costume: 'guerreiro', sleeve: '#7A2A34', trim: '#C9A45A', shoe: '#4A3222' });
const POVO = (i) => ({ skin: '#C68B59', hair: '#2A1D16', hairType: 'cloth', cloth: '#D8C3A0', band: '#7B7471', robe: ['#8A6A5A', '#7E8A6A', '#A88A6A'][i % 3], sash: '#7B6A52', shoe: '#4A3222' });
const HERODES = { skin: '#C68B59', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 14, robe: '#5B3F7A', costume: 'rei', trim: '#E4B750', shoe: '#4A3222' };
// Jesus: só de longe e pequeno (ou em silhueta); túnica clara
const JESUS = { skin: '#B97A4A', hair: '#2F2622', hairType: 'wild', beard: true, beardLen: 16, robe: '#EFE6D6', sash: '#C9A45A', shoe: '#5A3A22' };

// Texto do gancho no 1º quadro, no terço de cima (Anton, branco com borda preta), até ~2 s.
function ganchoTxt(t, txt) {
  const op = 1 - prog(t, 1.9, 2.15);
  if (op <= 0) return '';
  const y = 150 + 14 * (1 - E.out(prog(t, 0, 0.35)));
  return `<g opacity="${r3(op)}" font-family="Anton" font-size="104" text-anchor="middle" letter-spacing="1">
    <text x="960" y="${f1(y + 8)}" fill="#000" opacity="0.35">${txt}</text>
    <text x="960" y="${f1(y)}" fill="none" stroke="#111" stroke-width="18" stroke-linejoin="round">${txt}</text>
    <text x="960" y="${f1(y)}" fill="#fff">${txt}</text></g>`;
}

// ====================================================================== 1. O GANCHO: a sacada do palácio
// Terceira pessoa, de dentro do palácio do governador: Pilatos lava as mãos numa sacada e, lá longe, depois da cidade,
// o monte da crucificação (montagem: Mateus 27:24, Lucas 23:44-45 e João 19:34). Poucos elementos: o arco, a
// balaustrada, Pilatos e a bacia; fora, o céu, a cidade e o monte.
const T_MEIO = () => pw(2, 'meio'), T_BRILHAR = () => pw(2, 'brilhar'), T_PERF = () => pw(3, 'perfurou');
// o monte é desenhado num espaço próprio (topo em (960, 560)) e entra no cenário pequeno e longe
const GX = 1235, GY = 452, GS = 0.3;
const gw = (x, y) => [GX + (x - 960) * GS, GY + (y - 560) * GS]; // ponto do monte -> cenário
const noMonte = (inner) => `<g transform="translate(${f1(GX - 960 * GS)} ${f1(GY - 560 * GS)}) scale(${GS})">${inner}</g>`;
const CRUZ = { x: 960, base: 574, s: 0.64 }, LADO = [CRUZ.x + 30 * CRUZ.s, CRUZ.base - 330 * CRUZ.s]; // o lado do corpo, no espaço do monte

// céu de fora: dia claro que escurece (d de 0 a 1), sol que deixa de brilhar, nuvens
function ceuFora(t, d) {
  let s = `<rect x="-1200" y="-1000" width="4320" height="3100" fill="url(#jzSkyDay)"/>`;
  s += cloud(((260 + t * 7) % 2700) - 300, 250, 0.9, '#FFFFFF', '#E3E7EE') + cloud(((1180 + t * 5) % 2700) - 300, 130, 0.65, '#FFFFFF', '#E3E7EE');
  if (d > 0.004) {
    const id = 'plNoite' + (UID++);
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171A2A"/><stop offset="0.45" stop-color="#363A50"/><stop offset="0.62" stop-color="#5C5F74"/><stop offset="1" stop-color="#4A4C5E"/></linearGradient>` +
      OP(d, `<rect x="-1200" y="-1000" width="4320" height="3100" fill="url(#${id})"/>`);
  }
  const sx = 1500, sy = 205;
  s += brilho(sx, sy, 380, 0.85 * (1 - d), 'jzGlowW') + `<circle cx="${sx}" cy="${sy}" r="60" fill="${mix('#FFF6D6', '#3C3F54', d)}"/>`;
  return s;
}
// serras ao fundo e a cidade em duas faixas, clareadas pela distância
function cidadeFora(dark) {
  const c = dark ? { serra: '#3F4254', a: '#2E303C', b: '#262832', c: '#1F2029', jan: '#15161C', ol: '#101116' } : { serra: '#C9CBC6', a: '#E9DFCC', b: '#DCCDB3', c: '#CDBB9C', jan: '#9C8A6E', ol: '#A8977C' };
  let s = `<path d="M -900 640 C -500 520 -200 560 100 540 C 400 520 560 580 820 560 C 1700 520 2100 500 2900 640 L 2900 1200 L -900 1200 Z" fill="${c.serra}"/>`;
  const R = rng(47);
  s += `<rect x="-900" y="612" width="3800" height="600" fill="${c.a}"/>`;
  for (let x = -860; x < 2860;) { const w = 36 + R() * 60, h = 10 + R() * 30; s += `<rect x="${f1(x)}" y="${f1(614 - h)}" width="${f1(w)}" height="${f1(h + 4)}" fill="${R() > 0.5 ? c.a : c.b}"/>`; x += w + R() * 10; }
  // a faixa de perto: casas de teto reto, uma ou outra cúpula, janelinhas
  s += `<rect x="-900" y="668" width="3800" height="600" fill="${c.b}"/>`;
  for (let x = -880; x < 2880;) {
    const w = 70 + R() * 110, h = 26 + R() * 52, q = R(), col = q > 0.5 ? c.b : c.c;
    s += `<rect x="${f1(x)}" y="${f1(672 - h)}" width="${f1(w)}" height="${f1(h + 6)}" fill="${col}" stroke="${c.ol}" stroke-width="2.5"/>`;
    if (q < 0.16) s += `<path d="M ${f1(x + w * 0.2)} ${f1(672 - h)} A ${f1(w * 0.3)} ${f1(w * 0.3)} 0 0 1 ${f1(x + w * 0.8)} ${f1(672 - h)} Z" fill="${col}" stroke="${c.ol}" stroke-width="2.5"/>`;
    if (h > 40) s += `<rect x="${f1(x + w * 0.3)}" y="${f1(672 - h + 14)}" width="9" height="14" rx="3" fill="${c.jan}"/>` + (w > 120 ? `<rect x="${f1(x + w * 0.62)}" y="${f1(672 - h + 14)}" width="9" height="14" rx="3" fill="${c.jan}"/>` : '');
    x += w + R() * 6;
  }
  return s;
}
// o chão do monte (espaço do monte)
function monteChao(dark) {
  const c = dark ? ['#2D2E3A', '#22232D', '#3B3D4C', '#0E0E13'] : ['#CBB896', '#B29E7C', '#DCCBAA', '#8A7658'];
  let s = `<path d="M -700 1300 C 100 700 640 568 960 560 C 1280 568 1820 700 2620 1300 Z" fill="${c[0]}" stroke="${c[3]}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M 960 560 C 1280 568 1820 700 2620 1300 L 1560 1300 C 1500 900 1260 660 960 560 Z" fill="${c[1]}" opacity="0.75"/>`;
  s += `<path d="M 520 640 Q 700 590 900 574" fill="none" stroke="${c[2]}" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`;
  s += `<path d="M 300 800 Q 620 690 860 664 M 1120 668 Q 1400 720 1640 830 M 620 760 Q 760 730 880 720" fill="none" stroke="${c[3]}" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`;
  [[610, 664, 30], [1340, 668, 36], [1010, 632, 22], [800, 700, 26], [1460, 742, 30]].forEach(([x, y, r]) => { s += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="${c[1]}"/><path d="M ${x - r * 0.6} ${y - r * 0.35} q ${r * 0.4} ${-r * 0.3} ${r * 0.9} -2" fill="none" stroke="${c[2]}" stroke-width="4" stroke-linecap="round"/>`; });
  return s;
}
// cruz com o corpo em silhueta, nas proporções do boneco (cabeça grande e redonda, caída)
function cruzSil(x, base, s, col, o = {}) {
  const b = o.bow ?? 0.6;
  let g = `<rect x="-17" y="-560" width="34" height="566" rx="4" fill="${col}"/><rect x="-178" y="-464" width="356" height="32" rx="4" fill="${col}"/>`;
  if (o.placa) g += `<rect x="-50" y="-552" width="100" height="36" rx="4" fill="${col}"/>`;
  g += `<line x1="-36" y1="-396" x2="-158" y2="-448" stroke="${col}" stroke-width="26" stroke-linecap="round"/><line x1="36" y1="-396" x2="158" y2="-448" stroke="${col}" stroke-width="26" stroke-linecap="round"/>`;
  g += `<path d="M -46 -408 Q 0 -420 46 -408 L 36 -250 Q 32 -160 15 -92 L -15 -92 Q -32 -160 -36 -250 Z" fill="${col}"/>`;
  g += `<circle cx="${f1(b * 24)}" cy="${f1(-454 + b * 24)}" r="50" fill="${col}"/>`;
  return G(x, base, s, g);
}
// quem está no monte: as três cruzes, o soldado da lança, outro de guarda e três pessoas olhando de longe (Lucas 23:49).
// col: cor da silhueta das cruzes; filt: filtro que pinta os bonecos da mesma cor
function monteGente(t, col, filt) {
  let s = cruzSil(690, 600, 0.5, col) + cruzSil(1230, 600, 0.5, col, { bow: -0.6 }) + cruzSil(CRUZ.x, CRUZ.base, CRUZ.s, col, { placa: true });
  // o soldado da lança, à direita da cruz do meio: a lança em pé; ele ergue, aponta e perfura o lado (João 19:34)
  const S = { x: 1130, y: 607, s: 0.36 }, T = T_PERF();
  const alvo = [(S.x - LADO[0]) / S.s, (LADO[1] - S.y) / S.s]; // no espaço do soldado (espelhado)
  const om = [84, -292], dA = Math.hypot(alvo[0] - om[0], alvo[1] - om[1]), u0 = [(alvo[0] - om[0]) / dA, (alvo[1] - om[1]) / dA], aT = Math.atan2(u0[1], u0[0]);
  const mira = [alvo[0] - u0[0] * 440, alvo[1] - u0[1] * 440], fura = [alvo[0] - u0[0] * 330, alvo[1] - u0[1] * 330];
  const mao = kf2(t, [[seg(3) + 0.15, [128, -190]], [T - 0.2, mira], [T - 0.02, mira], [T + 0.12, fura, EZ.snap]]);
  const ang = kf(t, [[seg(3) + 0.15, -PI / 2], [T - 0.3, aT]]), u = [Math.cos(ang), Math.sin(ang)];
  const ponta = [mao[0] + u[0] * 330, mao[1] + u[1] * 330], cabo = [mao[0] - u[0] * 190, mao[1] - u[1] * 190];
  const sobe = prog(t, seg(3) + 0.15, T - 0.3);
  const apoio = [lerp(-108, mao[0] - u[0] * 120, sobe), lerp(-128, mao[1] - u[1] * 120, sobe)];
  let gente = fig({ ...S, c: SOLDADO(0), t, flip: true, noShadow: true, armR: { to: mao, hand: 'fist' }, armL: { to: apoio, hand: 'fist' } }).tudo;
  gente += `<g transform="translate(${S.x} ${S.y}) scale(${-S.s} ${S.s})"><line x1="${f1(cabo[0])}" y1="${f1(cabo[1])}" x2="${f1(ponta[0])}" y2="${f1(ponta[1])}" stroke="#000" stroke-width="15" stroke-linecap="round"/>` +
    `<path d="M ${f1(ponta[0] - u[1] * 17)} ${f1(ponta[1] + u[0] * 17)} L ${f1(ponta[0] + u[0] * 62)} ${f1(ponta[1] + u[1] * 62)} L ${f1(ponta[0] + u[1] * 17)} ${f1(ponta[1] - u[0] * 17)} Z" fill="#000"/></g>`;
  // o outro soldado, de guarda, com a lança em pé
  const S2 = { x: 812, y: 612, s: 0.34 };
  gente += fig({ ...S2, c: SOLDADO(1), t, noShadow: true, armR: { to: [128, -200], hand: 'fist' } }).tudo + `<g transform="translate(${S2.x} ${S2.y}) scale(${S2.s})"><line x1="128" y1="0" x2="128" y2="-560" stroke="#000" stroke-width="15" stroke-linecap="round"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#000"/></g>`;
  // três pessoas olhando de longe, mais abaixo na encosta
  [[452, 700, 0.3], [512, 716, 0.32], [398, 722, 0.31]].forEach(([x, y, k], i) => { gente += fig({ x, y, s: k, c: POVO(i), t, noShadow: true }).tudo; });
  return s + `<g filter="url(#${filt})">${gente}</g>`;
}
// o que se vê de fora da sacada: céu, cidade e o monte. d: escuridão (0 a 1); perto: a câmera já está no monte
function fora(t, d, perto = 0) {
  let s = ceuFora(t, d) + brilho(GX, GY - 50, 300, 0.42 * d, 'jzGlowW');
  s += OP(lerp(0.86, 1, Math.max(d, perto)), noMonte(monteChao(false)));
  if (d > 0.004) s += OP(d, noMonte(monteChao(true)));
  // contorno de luz fria quando escurece, e as silhuetas por cima
  if (d > 0.05) s += OP(d * 0.9, `<g transform="translate(-1.6 -1.3)">${noMonte(monteGente(t, '#858FA9', 'plRim'))}</g>`);
  s += OP(lerp(0.84, 1, Math.max(d, perto)), noMonte(monteGente(t, '#120D0F', 'plSil')));
  if (perto < 0.98) { s += cidadeFora(false); if (d > 0.004) s += OP(d, cidadeFora(true)); }
  return s;
}
// a sacada: balaustrada de pedra e o piso
function sacada() {
  const st = '#F1E8DA', sd = '#D9CBB5', hi = '#FFFBF2';
  let s = '';
  for (let x = 30; x < 1960; x += 84) {
    s += `<path d="M ${x - 14} 866 L ${x - 14} 838 Q ${x - 26} 800 ${x - 11} 760 L ${x - 11} 716 L ${x + 11} 716 L ${x + 11} 760 Q ${x + 26} 800 ${x + 14} 838 L ${x + 14} 866 Z" fill="${st}" ${stk(4.5)}/>` +
      `<path d="M ${x + 3} 720 L ${x + 3} 760 Q ${x + 16} 800 ${x + 6} 838 L ${x + 6} 862 L ${x + 11} 862 L ${x + 11} 838 Q ${x + 22} 800 ${x + 8} 760 L ${x + 8} 720 Z" fill="#000" opacity="0.13"/>` +
      `<path d="M ${x - 7} 724 L ${x - 7} 758 Q ${x - 17} 798 ${x - 8} 834" fill="none" stroke="${hi}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`;
  }
  s += `<rect x="-200" y="686" width="2320" height="36" rx="7" fill="${st}" ${stk(5)}/><rect x="-200" y="691" width="2320" height="8" fill="${hi}" opacity="0.8"/><rect x="-200" y="722" width="2320" height="10" fill="#000" opacity="0.12"/>`;
  s += `<rect x="-200" y="858" width="2320" height="28" fill="${sd}" ${stk(5)}/><rect x="-200" y="862" width="2320" height="6" fill="${hi}" opacity="0.6"/>`;
  // piso: lajes em perspectiva e a sombra da balaustrada vindo para a câmera (o sol está atrás)
  s += `<rect x="-200" y="886" width="2320" height="500" fill="#E6DAC6"/>`;
  for (let i = -9; i <= 9; i++) s += `<line x1="${960 + i * 150}" y1="886" x2="${960 + i * 360}" y2="1400" stroke="#C7B79C" stroke-width="3.5"/>`;
  [930, 1000, 1110].forEach((y) => { s += `<line x1="-200" y1="${y}" x2="2120" y2="${y}" stroke="#C7B79C" stroke-width="3.5"/>`; });
  s += `<rect x="-200" y="886" width="2320" height="46" fill="#000" opacity="0.14"/><line x1="-200" y1="886" x2="2120" y2="886" ${stk(5)}/>`;
  return s;
}
// a parede de dentro do palácio, com a abertura em arco para a sacada: blocos de pedra, moldura do arco e cortinas
const arcoD = (m) => `M ${170 - m} 2000 L ${170 - m} 330 C ${170 - m} ${90 - m} ${524 - m * 0.4} ${-70 - m} 960 ${-70 - m} C ${1396 + m * 0.4} ${-70 - m} ${1750 + m} ${90 - m} ${1750 + m} 330 L ${1750 + m} 2000 Z`;
function arcoPalacio(t) {
  const pal = { base: '#8A7460', line: '#62503F' }, id = 'plArco' + (UID++), id2 = 'plMold' + (UID++);
  const fora4 = 'M -1300 -1100 L 3220 -1100 L 3220 2000 L -1300 2000 Z';
  let s = `<clipPath id="${id}"><path d="${fora4} ${arcoD(0)}" clip-rule="evenodd"/></clipPath><g clip-path="url(#${id})">` + muro(-1300, -1100, 3220, 2000, pal, 31, 104) +
    `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#22130F" opacity="0.34"/></g>`;
  // moldura do arco, com as juntas das pedras
  s += `<path d="${arcoD(50)} ${arcoD(0)}" fill-rule="evenodd" fill="#B49C80" ${stk(6)}/>`;
  s += `<clipPath id="${id2}"><path d="${arcoD(50)} ${arcoD(0)}" clip-rule="evenodd"/></clipPath><g clip-path="url(#${id2})">`;
  for (let a = 186; a < 360; a += 9) { const c = Math.cos(a * PI / 180), sn = Math.sin(a * PI / 180); s += `<line x1="${f1(960 + c * 740)}" y1="${f1(330 + sn * 360)}" x2="${f1(960 + c * 900)}" y2="${f1(330 + sn * 470)}" stroke="#7A6450" stroke-width="4"/>`; }
  for (let y = 420; y < 1300; y += 118) s += `<line x1="100" y1="${y}" x2="180" y2="${y}" stroke="#7A6450" stroke-width="4"/><line x1="1740" y1="${y}" x2="1820" y2="${y}" stroke="#7A6450" stroke-width="4"/>`;
  s += `<path d="${arcoD(6)}" fill="none" stroke="#F4E2C4" stroke-width="9" opacity="0.75"/></g><path d="${arcoD(0)}" fill="none" ${stk(6)}/>`;
  // cortinas presas dos dois lados
  s += cortina(-70, -160, 200, 1300, t, '#6E1F2A', 1) + cortina(1790, -160, 200, 1300, t + 1.3, '#6E1F2A', -1);
  return s;
}
// a bacia de bronze num pedestal de pedra, no espaço do boneco (centro em x 50, borda em y -190)
function baciaTras(t, agito = 1) {
  let s = `<ellipse cx="50" cy="-190" rx="114" ry="23" fill="#6E4A1E" ${stk(5.5)}/><ellipse cx="50" cy="-186" rx="100" ry="17" fill="#6FB1E8"/><ellipse cx="34" cy="-190" rx="52" ry="7" fill="#BFE0FA" opacity="0.7"/>`;
  for (let i = 0; i < 2; i++) { const ph = (t * 1.3 + i / 2) % 1; s += `<ellipse cx="50" cy="-186" rx="${f1(20 + 76 * ph)}" ry="${f1(3 + 12 * ph)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3((1 - ph) * 0.7 * agito)}"/>`; }
  return s;
}
function baciaFrente() {
  let s = `<path d="M -20 -84 L 120 -84 L 120 -62 L -20 -62 Z" fill="#EFE6D8" ${stk(5)}/><path d="M -4 -62 L 104 -62 L 104 4 L -4 4 Z" fill="#E3D7C4" ${stk(5)}/>` +
    [18, 40, 62, 84].map((x) => `<line x1="${x}" y1="-56" x2="${x}" y2="0" stroke="#C7B79C" stroke-width="5" stroke-linecap="round"/>`).join('') +
    `<rect x="62" y="-62" width="42" height="66" fill="#000" opacity="0.1"/><path d="M -22 4 L 122 4 L 122 26 L -22 26 Z" fill="#EFE6D8" ${stk(5)}/>`;
  s += `<path d="M 20 -100 L 80 -100 L 90 -84 L 10 -84 Z" fill="url(#jzBronze)" ${stk(5)}/>`;
  s += `<path d="M -64 -190 Q 50 -144 164 -190 Q 152 -112 86 -100 L 14 -100 Q -52 -112 -64 -190 Z" fill="url(#jzBronze)" ${stk(5.5)}/>`;
  s += `<path d="M -44 -164 Q -36 -128 4 -114" fill="none" stroke="#F8E2AE" stroke-width="8" stroke-linecap="round" opacity="0.7"/><path d="M -40 -150 Q 50 -116 140 -150" fill="none" stroke="#7A4E1E" stroke-width="4" opacity="0.6"/>`;
  return s;
}
// gotas que saltam ou caem de um ponto do quadro
function gotas(t, x, y, n, k, seed, cair = false, op = 1) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ph = (t * 1.5 + i / n + seed) % 1, a = (i % 2 ? 1 : -1) * (0.3 + (i % 4) * 0.22);
    const px = cair ? x + Math.sin(i * 2.3 + seed) * 12 * k : x + Math.sin(a) * 78 * k * ph, py = cair ? y + ph * ph * 150 * k : y - 62 * k * Math.sin(PI * Math.min(1, ph * 1.25));
    s += `<path d="M ${f1(px)} ${f1(py - 9 * k)} q ${f1(-6 * k)} ${f1(10 * k)} 0 ${f1(15 * k)} q ${f1(6 * k)} ${f1(-5 * k)} 0 ${f1(-15 * k)} Z" fill="#AAD1FF" stroke="${OL}" stroke-width="${f1(2.2 * k)}" opacity="${r3((1 - ph) * op)}"/>`;
  }
  return s;
}
// Pilatos na bacia. P: { x, y, s }. Devolve o desenho inteiro (corpo, água, braços, frente da bacia, gotas).
//   m: { maoL, maoR, face, tilt, lean, bob, agito, pingam (0 a 1: gotas caindo das mãos erguidas) }
function pilatosBacia(t, P, m) {
  const L = fig({ ...P, c: PILATOS, t, bob: m.bob || 0, lean: m.lean || 0, tilt: m.tilt || 0, hx: m.hx || 0, face: m.face, armL: { to: m.maoL, hand: 'open' }, armR: { to: m.maoR, hand: 'open' } });
  const loc = (inner) => `<g transform="translate(${f1(P.x)} ${f1(P.y)}) scale(${r3(P.s)})">${inner}</g>`;
  const q = (p) => [P.x + p[0] * P.s, P.y + p[1] * P.s];
  let s = L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + loc(baciaTras(t, m.agito ?? 1)) + L.bracoL + L.bracoR + loc(baciaFrente());
  const [bx, by] = q([50, -196]);
  if ((m.agito ?? 1) > 0.05) s += gotas(t, bx, by, 7, P.s, 0, false, m.agito ?? 1);
  if (m.pingam > 0.02) { const a = q(m.maoL), b = q(m.maoR); s += gotas(t, a[0], a[1] + 22 * P.s, 3, P.s, 0.2, true, m.pingam) + gotas(t, b[0], b[1] + 22 * P.s, 3, P.s, 0.6, true, m.pingam); }
  return s;
}
const PP = { x: 500, y: 948, s: 1.04 };
function scPalacio(t) {
  const tM = T_MEIO(), tb = T_BRILHAR(), T = T_PERF(), tE = pw(1, 'estou'), tF = fim(1);
  const d = E.inOut(prog(t, tM, tb + 0.5));
  const zIn = E.inOut(prog(t, seg(3) - 0.1, T + 0.22));
  let s = fora(t, d, zIn);
  if (zIn >= 0.97 && d > 0.004) s += `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#0A0C18" opacity="${r3(d * 0.16)}"/>`;
  if (zIn < 0.97) {
    // Pilatos: lava as mãos; em "Estou inocente", tira as mãos da água e mostra; volta a lavar; quando escurece, para e olha o céu
    const para = E.inOut(prog(t, tM + 0.2, tM + 0.9)), ag = 1 - para;
    const rub = Math.sin(t * 9) * ag, rub2 = Math.cos(t * 9) * ag;
    const bL = [22 + 9 * rub, -178 - 4 * rub2], bR = [78 - 9 * rub, -176 + 4 * rub2];
    const t0 = tE - 0.5, t1 = tF + 0.25;
    const maoL = kf2(t, [[t0, bL], [t0 + 0.22, [-128, -190]], [t0 + 0.48, [-172, -332], EZ.over], [t1, [-172, -332]], [t1 + 0.3, [-128, -190]], [t1 + 0.6, bL]]);
    const maoR = kf2(t, [[t0, bR], [t0 + 0.22, [146, -190]], [t0 + 0.48, [178, -328], EZ.over], [t1, [178, -328]], [t1 + 0.3, [146, -190]], [t1 + 0.6, bR]]);
    const mostra = kf(t, [[t0, 0], [t0 + 0.48, 1], [t1, 1], [t1 + 0.6, 0]]);
    const look = kf2(t, [[t0 - 0.1, [0.35, 0.9]], [t0 + 0.35, [-0.25, 0.05]], [t1, [-0.25, 0.05]], [t1 + 0.5, [0.35, 0.9]], [tM + 0.3, [0.35, 0.9]], [tM + 0.9, [0.95, -0.7]]]);
    const susto = para;
    const ba = -0.5 - 0.15 * mostra - 0.1 * susto, bu = 0.3 + 0.4 * mostra + 0.5 * susto, voz = falar(t, tE, tF);
    const face = { look, lid: 0.3 * (1 - mostra) * (1 - susto), wide: 0.42 * susto, mouth: voz > 0.2 ? 'o' : null, blink: susto > 0.5 ? 0 : piscar(t, 0.4),
      open: Math.max(voz * 0.7, 0.14 * susto), curve: -0.4, mw: lerp(27, 21, Math.max(mostra, susto)), brow: [[ba, bu], [ba, bu]] };
    const frente = sacada() + pilatosBacia(t, PP, { maoL, maoR, face, agito: ag * (1 - mostra), pingam: mostra * ag,
      tilt: 4 - 7 * mostra * (1 - susto) - 9 * susto, hx: 4 * (1 - mostra), lean: 1.5 * (1 - mostra), bob: Math.sin(t * 2.2) * 2 + rub * 1.5 * (1 - mostra) });
    s += frente + arcoPalacio(t) + OP(0.5 * (1 - d), ciscos(t, 260, 100, 1400, 700, 16, 5));
    // a escuridão chega até a sacada (Lucas 23:44: "trevas sobre toda a terra")
    if (d > 0.004) s += `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#0A0C18" opacity="${r3(d * lerp(0.5, 0.16, zIn))}"/>`;
  }
  // câmera: abre na sacada; quando o sol apaga, vai para o monte; na lança, voa até a cruz do meio
  const [mx, my] = gw(1010, 400);
  const p1 = E.inOut(prog(t, 0, seg(2))), p2 = E.inOut(prog(t, seg(2), seg(3) - 0.1)), p3 = prog(t, T + 0.22, fim(3) + 0.4);
  const cx = lerp(lerp(lerp(960, 950, p1), 1030, p2), mx, zIn), cy = lerp(lerp(lerp(540, 546, p1), 506, p2), my, zIn);
  const z = lerp(lerp(lerp(1.0, 1.06, p1), 1.24, p2), 5.2, zIn) + 0.35 * p3;
  const [sx, sy] = tremor(t, T + 0.08, 22, 0.5);
  let svg = PL_DEFS + olhar(s, cx, cy, z, sx, sy);
  const flash = prog(t, T + 0.06, T + 0.1) * (1 - prog(t, T + 0.1, T + 0.45));
  if (flash > 0) svg += `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.4)}"/>`;
  const black = E.inOut(prog(t, fim(3) - 0.3, fim(3) + 0.3));
  if (black > 0) svg += `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(black)}"/>`;
  const r = out(svg, { vig: 0.9 + 0.5 * d });
  return { svg: r.svg + PE_LEGENDA + ganchoTxt(t, 'POR QUE PILATOS LAVOU AS MÃOS?'), html: '' };
}

// ====================================================================== 2. A LACUNA: cada evangelho guardou um pedaço
// Fundo escuro e quente (uma mesa do palácio, à luz de lamparina). Primeiro, a bacia sozinha ("essa água só aparece em
// Mateus"); depois, os quatro rolos, e o que cada um guardou aparece no seu.
function fundoMesa(t, luz = 1) {
  const id = 'plMesa' + (UID++);
  let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1A1E"/><stop offset="1" stop-color="#40261F"/></linearGradient><rect x="-800" y="-700" width="3520" height="2500" fill="url(#${id})"/>`;
  s += `<g opacity="0.5">${muro(-800, -700, 2720, 800, { base: '#3A2422', line: '#22130F' }, 12, 112)}</g>`;
  s += brilho(960, 380, 900, 0.55 * luz) + `<rect x="-800" y="800" width="3520" height="1000" fill="#5A3826"/><rect x="-800" y="800" width="3520" height="16" fill="#8A5E3C"/><line x1="-800" y1="800" x2="2720" y2="800" ${stk(6)}/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M ${-700 + i * 420} ${850 + (i % 3) * 60} q 160 -14 330 4" fill="none" stroke="#3E2618" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  s += ciscos(t, 300, 100, 1320, 640, 14, 9);
  return s;
}
// a bacia grande, de perto (centro em (0, 0) na borda)
function baciaGrande(t, o = {}) {
  let s = `<ellipse cx="0" cy="252" rx="330" ry="34" fill="#000" opacity="0.3"/>`;
  s += `<path d="M -80 190 L 80 190 L 108 246 L -108 246 Z" fill="url(#jzBronze)" ${stk(8)}/>`;
  s += `<ellipse cx="0" cy="0" rx="380" ry="74" fill="#6E4A1E" ${stk(8)}/><ellipse cx="0" cy="12" rx="344" ry="58" fill="#5FA3DC"/><ellipse cx="-70" cy="0" rx="180" ry="24" fill="#BFE0FA" opacity="0.6"/>`;
  for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; s += `<ellipse cx="0" cy="12" rx="${f1(26 + 300 * ph)}" ry="${f1(5 + 48 * ph)}" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="${r3((1 - ph) * 0.65)}"/>`; }
  s += `<path d="M -380 0 Q 0 148 380 0 Q 340 170 110 192 L -110 192 Q -340 170 -380 0 Z" fill="url(#jzBronze)" ${stk(8)}/>`;
  s += `<path d="M -320 70 Q -280 150 -150 172" fill="none" stroke="#F8E2AE" stroke-width="14" stroke-linecap="round" opacity="0.7"/><path d="M -300 40 Q 0 150 300 40" fill="none" stroke="#7A4E1E" stroke-width="6" opacity="0.6"/>`;
  // a gota que cai no meio
  const dp = (t * 0.5) % 1;
  if (dp > 0.72) { const k = (dp - 0.72) / 0.28; s += `<path d="M 0 ${f1(-420 + k * k * 400)} q -12 20 0 30 q 12 -10 0 -30 Z" fill="#AAD1FF" ${stk(4)}/>`; }
  return s;
}
const ROLOS = [{ nome: 'Mateus', x: 330 }, { nome: 'Marcos', x: 750 }, { nome: 'Lucas', x: 1170 }, { nome: 'João', x: 1590 }];
const ROLO = { w: 306, h: 470, y: 470 }; // centro em y
// um rolo aberto, em pé: papel, as duas varetas com pontas de bronze, o nome e as linhas de escrita. dentro: o desenho
function rolo(x, y, k, nome, dentro, o = {}) {
  if (k <= 0.01) return '';
  const w = ROLO.w, h = ROLO.h, hl = o.hl || 0, dim = o.dim || 0;
  let g = brilho(0, 0, 420, 0.75 * hl);
  g += `<rect x="${-w / 2 + 8}" y="${-h / 2 + 14}" width="${w}" height="${h}" rx="10" fill="#000" opacity="0.3"/>`;
  g += `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#F3E6C8" ${stk(6)}/><rect x="${-w / 2 + 3}" y="${-h / 2 + 3}" width="${w - 6}" height="${h - 6}" fill="url(#jzShBody)"/>`;
  g += `<path d="M ${-w / 2 + 3} ${-h / 2 + 40} l 18 -6 M ${w / 2 - 3} ${h / 2 - 90} l -22 5 M ${-w / 2 + 3} ${h / 2 - 150} l 14 4" stroke="#C9B48E" stroke-width="4" stroke-linecap="round"/>`;
  [-1, 1].forEach((sd) => {
    const yy = sd * (h / 2);
    g += `<rect x="${-w / 2 - 22}" y="${yy - 20}" width="${w + 44}" height="40" rx="20" fill="#E3D2AC" ${stk(6)}/><rect x="${-w / 2 - 16}" y="${yy - 14}" width="${w + 32}" height="9" rx="4" fill="#FFF6DE" opacity="0.8"/>` +
      `<circle cx="${-w / 2 - 30}" cy="${yy}" r="17" fill="url(#jzBronze)" ${stk(5)}/><circle cx="${w / 2 + 30}" cy="${yy}" r="17" fill="url(#jzBronze)" ${stk(5)}/>`;
  });
  g += `<text x="0" y="${-h / 2 + 96}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="50" letter-spacing="-0.5" fill="#3A2A1C">${nome}</text><path d="M -70 ${-h / 2 + 116} L 70 ${-h / 2 + 116}" stroke="#8E2F45" stroke-width="6" stroke-linecap="round"/>`;
  const esc = 1 - (o.cheio || 0);
  if (esc > 0.02) for (let i = 0; i < 6; i++) g += `<path d="M ${-w / 2 + 44} ${-h / 2 + 168 + i * 42} l ${w - 88 - (i % 3) * 46} 0" stroke="#B8A27A" stroke-width="7" stroke-linecap="round" opacity="${r3(0.75 * esc)}"/>`;
  g += dentro || '';
  if (dim > 0.02) g += `<rect x="${-w / 2 - 50}" y="${-h / 2 - 24}" width="${w + 100}" height="${h + 48}" rx="20" fill="#1C100F" opacity="${r3(0.55 * dim)}"/>`;
  return G(x, y + (o.dy || 0), k * (1 + 0.07 * hl), g, o.rot || 0);
}
// os desenhos de dentro dos rolos (centro em (0, 40))
const pp = (t, t0, d = 0.4) => (t < t0 ? 0 : EZ.over(prog(t, t0, t0 + d)));
const miniBacia = (k) => (k <= 0.01 ? '' : G(0, 0, 0.3 * k, baciaGrande(0.55) + `<path d="M -40 -150 q -16 26 0 40 q 16 -14 0 -40 Z M 60 -220 q -12 20 0 30 q 12 -10 0 -30 Z" fill="#AAD1FF" ${stk(5)}/>`));
const miniRecado = (k) => (k <= 0.01 ? '' : G(0, 0, k, `<g transform="rotate(-6)"><rect x="-64" y="-42" width="128" height="84" rx="6" fill="#FBF3DC" ${stk(5)}/><path d="M -64 -42 L 0 10 L 64 -42" fill="none" ${stk(5)}/><circle cx="0" cy="14" r="17" fill="#B23A3A" ${stk(4.5)}/><circle cx="-4" cy="10" r="5" fill="#E07A7A"/></g>`));
function busto(c, s, o = {}) {
  const id = 'plBu' + (UID++), L = fig({ x: 0, y: 400 * s, s, c, t: o.t || 0, noShadow: true, crown: o.crown, flip: o.flip, face: o.face || {} });
  return `<clipPath id="${id}"><rect x="-150" y="-140" width="300" height="${f1(140 + 196 * s)}" rx="14"/></clipPath><g clip-path="url(#${id})">${L.tudo}</g>`;
}
function scEvangelhos(t) {
  const tMat = pw(4, 'mateus'), junta = E.inOut(prog(t, seg(9) + 0.1, seg(9) + 1.1));
  let s = fundoMesa(t, 1);
  // 1º a bacia sozinha; some quando o rolo de Mateus chega
  const solo = (1 - prog(t, tMat - 0.25, tMat + 0.1));
  if (solo > 0.01) { const z = 1 + 0.1 * E.inOut(prog(t, seg(4) - 0.2, tMat)); s += OP(E.out(prog(t, seg(4) - 0.15, seg(4) + 0.35)) * solo, G(960, 560, z, brilho(0, 60, 620, 0.5 + 0.25 * pp(t, pw(4, 'água'), 0.3)) + baciaGrande(t))); }
  const vez = [[tMat - 0.1, seg(5) - 0.1], [seg(6), seg(7) - 0.2], null, [seg(7), seg(8) - 0.2], [seg(8), seg(9) - 0.1]];
  const ativo = (a) => (a ? E.inOut(prog(t, a[0] - 0.05, a[0] + 0.3)) * (1 - E.inOut(prog(t, a[1], a[1] + 0.3))) : 0);
  const hlAll = [Math.max(ativo(vez[0]), ativo(vez[1])), 0, ativo(vez[3]), ativo(vez[4])];
  const algum = Math.max(...hlAll) * (1 - junta);
  ROLOS.forEach((b, i) => {
    const k = pp(t, i === 0 ? tMat - 0.15 : seg(5) + 0.05 + i * 0.13, 0.45), hl = hlAll[i] * (1 - junta);
    let dentro = '', cheio = 0;
    if (i === 0) { const a = pp(t, tMat + 0.05), b2 = pp(t, pw(6, 'recado', -0.05)); cheio = a; dentro = G(-10 - 50 * b2, 60 - 10 * b2, 1, miniBacia(a * (1 - 0.18 * b2))) + G(84, 150, 1, miniRecado(b2 * 0.95)); }
    if (i === 2) { const a = pp(t, pw(7, 'herodes', -0.1)); cheio = a; if (a > 0.01) dentro = G(0, 20, a, busto(HERODES, 0.62, { crown: true, t, face: { look: [-0.5, 0], smirk: 0.6, lid: 0.3, brow: [[0.4, 0.2], [-0.2, 0.6]] } })); }
    if (i === 3) {
      const a = pp(t, pw(8, 'conversa', -0.1)); cheio = a;
      if (a > 0.01) dentro = G(0, 190, a, fig({ x: -78, y: 0, s: 0.34, c: PILATOS, t, noShadow: true, face: { look: [0.9, 0], brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 }, armR: { to: [150, -230], hand: 'open' } }).tudo +
        fig({ x: 80, y: 0, s: 0.34, c: JESUS, t, noShadow: true, flip: true, face: { look: [0.8, 0], curve: 0 } }).tudo);
    }
    // "juntando os quatro": os rolos vêm para o meio e se empilham em leque
    const x = lerp(b.x, 960 + (i - 1.5) * 70, junta), rot = lerp(0, (i - 1.5) * 7, junta), dy = lerp(0, Math.abs(i - 1.5) * 16, junta);
    s += rolo(x, ROLO.y, k, b.nome, dentro, { hl, dim: algum * (1 - hlAll[i]), cheio, rot, dy });
  });
  if (junta > 0.3) s += brilho(960, ROLO.y, 700, 0.5 * E.inOut(prog(t, seg(9) + 0.8, seg(9) + 1.6)));
  const z = 1.0 + 0.04 * prog(t, seg(4), seg(9)) + 0.08 * junta;
  const fade = prog(t, sub(9, 2)[0] - 0.45, sub(9, 2)[0] - 0.22);
  const r = out(olhar(s, 960, 540, z) + (fade > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(fade)}"/>` : ''), { vig: 1.3 });
  return { svg: r.svg + PE_LEGENDA, html: '' };
}

// ====================================================================== 3. "tentou se livrar dele sete vezes"
// Pilatos de perto, na sala do julgamento, inquieto; as sete marcas acendem em cima dele, uma por uma.
function salaJulgamento(t) {
  const pal = { base: '#9A7E64', line: '#6E5644' };
  let s = muro(-800, -700, 2720, 1900, pal, 5, 118) + `<rect x="-800" y="-700" width="3520" height="2600" fill="#2A1612" opacity="0.3"/>`;
  // janela alta com o dia lá fora e a faixa de luz
  s += `<path d="M 1380 620 L 1380 200 A 150 150 0 0 1 1680 200 L 1680 620 Z" fill="url(#jzSkyDay)" ${stk(8)}/><rect x="1352" y="612" width="356" height="34" rx="8" fill="#C9AE8A" ${stk(6)}/>`;
  s += `<path d="M 1384 220 L 1676 220 L 1300 1500 L 620 1500 Z" fill="url(#jzBeam)" opacity="0.4"/>`;
  // coluna e o estandarte romano
  s += `<rect x="150" y="-200" width="150" height="1500" fill="#C9B090" ${stk(7)}/><rect x="244" y="-196" width="52" height="1492" fill="#000" opacity="0.14"/>` + [-40, 0, 40].map((dx) => `<line x1="${225 + dx}" y1="-190" x2="${225 + dx}" y2="1290" stroke="#A98E6C" stroke-width="6"/>`).join('');
  s += bandeira(520, 120, 300, t, '#8E2F45');
  return s;
}
function marca(x, y, n, k) {
  if (k <= 0.01) return '';
  return G(x, y, k, brilho(0, 0, 120, 0.6) + `<circle cy="8" r="54" fill="#000" opacity="0.3"/><circle r="54" fill="url(#jzGold)" ${stk(6)}/><circle r="41" fill="#8E2F45" ${stk(4.5)}/><text y="19" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#FFF3D6">${n}</text>`);
}
function scSete(t) {
  const t0 = sub(9, 2)[0], tT = pw(9, 'tentou'), t7 = pw(9, 'sete');
  let s = `<g filter="url(#jzBlur3)">${salaJulgamento(t)}</g>`;
  // olhos de um lado para o outro, sem saída; quando as marcas acendem, ele olha para cima
  const conta = prog(t, tT, fim(9));
  const lx = Math.sin((t - t0) * 2.6) * 0.8 * (1 - conta), look = [lx, lerp(0.1, -0.85, E.inOut(prog(t, tT - 0.1, tT + 0.5)))];
  const P = { x: 960, y: 1300, s: 1.9 };
  const aperta = Math.sin(t * 7) * 6;
  const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 2.4) * 3, tilt: lx * 3,
    face: { look, wide: 0.45 + 0.3 * conta, blink: piscar(t, 0.7), sweat: true, curve: -0.6, mw: 24, brow: [[-0.75, 0.55], [-0.75, 0.55]] },
    armL: { to: [-30 + aperta, -236], hand: 'fist', front: true }, armR: { to: [30 - aperta, -240], hand: 'fist', front: true } });
  s += brilho(P.x, 540, 760, 0.3) + L.tudo;
  // as sete marcas, em arco por cima da cabeça
  for (let n = 1; n <= 7; n++) {
    const a = (n - 4) / 3, x = 960 + a * 660, y = 130 + a * a * 170, tn = lerp(tT + 0.1, t7 + 0.35, (n - 1) / 6);
    s += marca(x, y, n, t < tn ? 0 : EZ.elastic(prog(t, tn, tn + 0.5)));
  }
  const z = lerp(1.0, 1.07, E.inOut(prog(t, t0 - 0.2, fim(9) + 0.4)));
  const abre = 1 - prog(t, t0 - 0.22, t0 + 0.05);
  const r = out(olhar(s, 960, 520, z) + (abre > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(abre)}"/>` : ''), { vig: 1.2 });
  return { svg: r.svg + PE_LEGENDA, html: '' };
}

// ====================================================================== 4. "por que aquela água não lavou nada"
// De volta à sacada, já no escuro e mais de perto: Pilatos olha as mãos molhadas; atrás dele, lá longe, as cruzes.
function scAgua(t) {
  const tA = pw(10, 'água'), tN = pw(10, 'não');
  let fundo = fora(t, 1, 0) + sacada() + `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#0A0C18" opacity="0.4"/>`;
  let s = olhar(fundo, 1080, 560, 1.5);
  // ele tira as mãos da água e olha para elas; em "não lavou nada", as mãos tremem e ele ergue o olhar
  const P = { x: 560, y: 1130, s: 1.6 };
  const sobe = E.inOut(prog(t, seg(10) + 0.1, seg(10) + 0.9)), treme = prog(t, tN, tN + 0.3) * Math.sin(t * 38) * 4;
  const maoL = kf2(t, [[seg(10) + 0.1, [22, -178]], [seg(10) + 0.9, [-34, -236]]]), maoR = kf2(t, [[seg(10) + 0.1, [78, -176]], [seg(10) + 0.9, [132, -232]]]);
  const olha = E.inOut(prog(t, tN + 0.5, tN + 1.1));
  const face = { look: [lerp(0.25, 0.1, olha), lerp(0.95, -0.1, olha)], wide: 0.35 + 0.35 * prog(t, tN, tN + 0.4), blink: piscar(t, 0.2), curve: -0.6, mw: 24, brow: [[-0.8, 0.6], [-0.8, 0.6]] };
  s += `<g>${pilatosBacia(t, P, { maoL: [maoL[0] + treme, maoL[1]], maoR: [maoR[0] - treme, maoR[1]], face, agito: 0.25 * (1 - sobe), pingam: sobe, tilt: lerp(7, 0, olha), bob: Math.sin(t * 2) * 2.5 })}</g>`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#0A0C18" opacity="0.36"/>`;
  // a luz fria que vem do monte pega no contorno dele
  s += brilho(1330, 380, 620, 0.22, 'jzGlowW');
  const k = E.inOut(prog(t, seg(10) - 0.2, fim(10) + 0.7));
  const fadeIn = 1 - prog(t, seg(10) - 0.2, seg(10) + 0.2), fadeOut = prog(t, fim(10) + 0.25, fim(10) + 0.7);
  const r = out(PL_DEFS + cam(s, 1050, 520, lerp(1.0, 1.12, k)) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(Math.max(fadeIn, fadeOut))}"/>`, { vig: 1.5 });
  return { svg: r.svg + PE_LEGENDA, html: '' };
}

const SCENES = [
  { a: 0, b: seg(4) - 0.15, f: scPalacio, ref: [[seg(1), 'Mateus 27:24'], [seg(2), 'Lucas 23:44-45'], [seg(3), 'João 19:34']], dark: true },
  { a: seg(4) - 0.15, b: sub(9, 2)[0] - 0.22, f: scEvangelhos, ref: null, dark: true },
  { a: sub(9, 2)[0] - 0.22, b: seg(10) - 0.2, f: scSete, ref: null, dark: true },
  { a: seg(10) - 0.2, b: DURATION + 1, f: scAgua, ref: null, dark: true },
];
