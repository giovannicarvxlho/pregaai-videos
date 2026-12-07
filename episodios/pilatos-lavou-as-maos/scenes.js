// Por que Pilatos lavou as mãos? Vídeo longo, 1920×1080, no traço do viral das 7 frases (lib.js).
// Prévia do gancho (parte 1). Jesus na cruz sempre em silhueta; sem sangue em close.

const at = (i) => SEGS[i][0] - 0.2;
const seg = (i) => SEGS[i][0];
const fim = (i) => SEGS[i][1];
const SIL = '#16110F';
const PILATOS = { robe: '#F4F1EC', skin: '#E0AC69', hair: '#3A2A20', beard: false };
const TOGA = '#F4F1EC', FAIXA = '#8E2F3A';

// Texto do gancho no 1º quadro, no terço de cima (Anton, branco com borda preta), até ~3 s.
function ganchoTxt(t, txt) {
  const op = 1 - prog(t, 1.9, 2.15);
  if (op <= 0) return '';
  const y = 150 + 14 * (1 - E.out(prog(t, 0, 0.35)));
  return `<g opacity="${f1(op * 100) / 100}" font-family="Anton" font-size="104" text-anchor="middle" letter-spacing="1">
    <text x="960" y="${f1(y + 8)}" fill="#000" opacity="0.35">${txt}</text>
    <text x="960" y="${f1(y)}" fill="none" stroke="#111" stroke-width="18" stroke-linejoin="round">${txt}</text>
    <text x="960" y="${f1(y)}" fill="#fff">${txt}</text></g>`;
}

// ================================================================ 1. GANCHO
// O monte com as três cruzes em silhueta, a multidão e os soldados ao pé (a imagem do viral).
// O sol deixa de brilhar (Lucas 23:44-45); depois, já morto, a lança no lado (João 19:33-34).
function golgota(t, o = {}) {
  const dark = o.dark, ol = dark ? '#060708' : C.ink, fill = dark ? '#1B1E22' : '#D6CCC1', cf = dark ? '#050505' : SIL, rim = dark ? '#3A3F47' : null;
  let s = dark ? '' : city(330, 622, 0.5, t);
  s += hill(960, 560, 1150, fill, ol);
  s += crossFig(690, 592, 0.5, { fill: cf, rim, bow: 0.35 }) + crossFig(1230, 592, 0.5, { fill: cf, rim, bow: 0.35 });
  s += crossFig(960, 572, 0.64, { fill: cf, rim, plaque: true, bow: o.bow || 0 });
  return s;
}
const T_SOL = () => wordTime(2, 'sol'), T_BRILHAR = () => wordTime(2, 'brilhar');
const T_PERF = () => wordTime(3, 'perfurou'), T_LANCA = () => wordTime(3, 'lança');
function soldadoLanca(t, dark) {
  // soldado à direita da cruz do meio: a lança em pé; ele ergue, aponta e perfura o lado
  const x = 1075, y = 606, sc = 0.62, sil = dark ? '#040404' : '#1A1714', rimC = dark ? '#5A606A' : null;
  const up = E.inOut(prog(t, seg(3) + 0.2, T_PERF() - 0.05)), thrust = E.out(prog(t, T_PERF() - 0.05, T_PERF() + 0.3));
  let s = person({ x, y, s: sc, sil, rim: rimC, flip: true, noShadow: true, gear: { helmet: 'rom', armor: true }, armL: lerp(24, 75, up), armR: lerp(22, 60, up) });
  const gx = x - 46 * sc, gy = y - 120 * sc - 40 * sc * up;
  const target = [970, 572 - 0.64 * 320];
  const aT = Math.atan2(target[1] - gy, target[0] - gx), aRest = -Math.PI / 2 - 0.08;
  const ang = lerp(aRest, aT, up), ux = Math.cos(ang), uy = Math.sin(ang);
  const len = Math.hypot(target[0] - gx, target[1] - gy);
  const reach = lerp(170, lerp(len - 70, len - 2, thrust), up);
  const tip = [gx + ux * reach, gy + uy * reach], tail = [gx - ux * 120, gy - uy * 120];
  const lanceCol = dark ? '#050505' : SIL;
  s += `<line x1="${f1(tail[0])}" y1="${f1(tail[1])}" x2="${f1(tip[0])}" y2="${f1(tip[1])}" stroke="${rimC || lanceCol}" stroke-width="13" stroke-linecap="round"/>
    <line x1="${f1(tail[0])}" y1="${f1(tail[1])}" x2="${f1(tip[0])}" y2="${f1(tip[1])}" stroke="${lanceCol}" stroke-width="8" stroke-linecap="round"/>
    <path d="M ${f1(tip[0] + uy * 10)} ${f1(tip[1] - ux * 10)} L ${f1(tip[0] + ux * 32)} ${f1(tip[1] + uy * 32)} L ${f1(tip[0] - uy * 10)} ${f1(tip[1] + ux * 10)} Z" fill="${lanceCol}"/>`;
  return s;
}
function multidao(t, dark) {
  // gente na encosta, em silhueta, olhando para o alto (Lucas 23:35: "o povo ficou observando")
  const sil = dark ? '#060606' : '#2A2420';
  let s = '';
  const P = [[260, 840, 0.7], [380, 860, 0.74], [520, 830, 0.66], [640, 870, 0.78], [1290, 860, 0.76], [1420, 835, 0.68], [1560, 870, 0.8], [1690, 845, 0.7], [470, 900, 0.86], [1500, 905, 0.88]];
  P.forEach(([x, y, k], i) => (s += person({ x, y, s: k, sil, noShadow: true, flip: x > 960, armL: 10 + (i % 3) * 4, armR: 12 + (i % 2) * 6 })));
  // dois soldados ao pé da cruz da esquerda
  s += person({ x: 820, y: 640, s: 0.56, sil: dark ? '#040404' : '#1A1714', noShadow: true, gear: { helmet: 'rom', armor: true, spear: 'r' }, armR: 22 });
  return s;
}
// A cena do gancho, em terceira pessoa: o terraço do palácio do governador, Pilatos lavando as mãos em primeiro plano
// e, ao fundo, depois dos telhados e da muralha, o monte da crucificação (montagem: Mateus 27:24 e João 19:17-18).
const GX = 1230, GY = 470, GS = 0.52; // onde o monte de golgota() fica no quadro, e a escala
const gw = (x, y) => [GX + (x - 960) * GS, GY + (y - 560) * GS]; // coordenada do golgota() -> quadro
function casas(seed, y0, rows) {
  const R = rng(seed);
  let s = '';
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * 46, h0 = 50 + r * 10;
    for (let x = -60 + (r % 2) * 40; x < W + 60;) {
      const w = 70 + R() * 70, h = h0 + R() * 40, c = ['#E7DCCB', '#DCCDB6', '#EFE6D8', '#D2C1A8'][Math.floor(R() * 4)];
      s += `<rect x="${f1(x)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h + 40)}" fill="${c}" stroke="${C.ink}" stroke-width="4"/>
        <rect x="${f1(x + w * 0.7)}" y="${f1(y - h + 2)}" width="${f1(w * 0.3 - 2)}" height="${f1(h + 38)}" fill="#000" opacity="0.08"/>`;
      if (R() > 0.45) s += `<rect x="${f1(x + w * 0.22)}" y="${f1(y - h + 16)}" width="12" height="16" rx="3" fill="${C.g700}"/>`;
      x += w + 6 + R() * 10;
    }
  }
  return s;
}
function muralha(y) {
  let s = `<rect x="-60" y="${y - 70}" width="${W + 120}" height="90" fill="#CDBB9F" stroke="${C.ink}" stroke-width="5"/>`;
  for (let x = -40; x < W + 40; x += 56) s += `<rect x="${x}" y="${y - 96}" width="32" height="30" fill="#CDBB9F" stroke="${C.ink}" stroke-width="5"/>`;
  return s;
}
function terraco(t) {
  // piso de pedra e o parapeito do terraço, com uma coluna à esquerda
  let s = `<rect x="-80" y="830" width="${W + 160}" height="400" fill="#E3D5BF" stroke="${C.ink}" stroke-width="6"/>`;
  s += `<rect x="-80" y="760" width="${W + 160}" height="74" fill="#EDE3D2" stroke="${C.ink}" stroke-width="6"/><rect x="-80" y="760" width="${W + 160}" height="16" fill="#fff" opacity="0.4"/>`;
  for (let x = 40; x < W; x += 170) s += `<line x1="${x}" y1="834" x2="${x - 120}" y2="1100" stroke="#CDBDA4" stroke-width="4"/>`;
  s += `<rect x="40" y="-60" width="150" height="900" fill="#EFE6D8" stroke="${C.ink}" stroke-width="6"/><rect x="150" y="-60" width="40" height="900" fill="#000" opacity="0.08"/>
    <rect x="20" y="790" width="190" height="50" fill="#E3D5BF" stroke="${C.ink}" stroke-width="6"/>`;
  return s;
}
function pilatosLavando(t, x, y, k) {
  // Pilatos de frente, as duas mãos juntas sobre a bacia; um servo derrama a água da jarra (mãos sem dedos)
  const rub = Math.sin(t * 8);
  const bx = x + 55 * k, by = y - 70 * k;
  // suporte e bacia atrás das mãos
  let s = `<rect x="${f1(bx - 9 * k)}" y="${f1(by)}" width="${f1(18 * k)}" height="${f1(70 * k)}" fill="#8C6A3E" stroke="${C.ink}" stroke-width="5"/>
    <path d="M ${f1(bx - 62 * k)} ${f1(by - 12 * k)} Q ${f1(bx)} ${f1(by + 36 * k)} ${f1(bx + 62 * k)} ${f1(by - 12 * k)} Z" fill="#C08A3E" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="${f1(bx)}" cy="${f1(by - 12 * k)}" rx="${f1(62 * k)}" ry="${f1(11 * k)}" fill="${C.b400}" stroke="${C.ink}" stroke-width="5"/>`;
  s += person({ ...PILATOS, x, y, s: k, look: 1, t, armL: -32 + 5 * rub, armR: 42 - 5 * rub });
  s += `<path d="M ${f1(x - 30 * k)} ${f1(y - 166 * k)} L ${f1(x + 42 * k)} ${f1(y - 40 * k)}" stroke="${FAIXA}" stroke-width="${f1(13 * k)}" stroke-linecap="round"/>`;
  // servo à direita da bacia, a jarra erguida
  const sx = x + 200 * k;
  s += person({ ...man(6), robe: C.g500, x: sx, y, s: k * 0.92, look: -1, t, armL: 150, armR: 25 });
  const jx = sx - 75 * k, jy = y - 222 * k;
  s += `<g transform="translate(${f1(jx)} ${f1(jy)}) rotate(-40) scale(${f1(k * 0.42)})"><path d="M -60 -55 Q -72 35 -35 80 L 35 80 Q 72 35 60 -55 Q 0 -80 -60 -55 Z" fill="#B87548" stroke="${C.ink}" stroke-width="11"/><path d="M -60 -40 L -118 -24 L -110 0 L -60 -8 Z" fill="#B87548" stroke="${C.ink}" stroke-width="11" stroke-linejoin="round"/></g>`;
  const wob = Math.sin(t * 14) * 3, sp = [jx - 44 * k, jy - 6 * k], hit = [x + 52 * k, y - 96 * k];
  s += `<path d="M ${f1(sp[0])} ${f1(sp[1])} Q ${f1(sp[0] - 8 * k + wob)} ${f1((sp[1] + hit[1]) / 2)} ${f1(hit[0])} ${f1(hit[1])}" fill="none" stroke="${C.b300}" stroke-width="${f1(7 * k)}" stroke-linecap="round"/>`;
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.8 + i * 0.2) % 1, a = (i % 2 ? 1 : -1) * (0.5 + i * 0.2);
    s += `<circle cx="${f1(hit[0] + Math.sin(a) * 50 * k * ph)}" cy="${f1(hit[1] - 18 * k * (1 - ph) + ph * ph * 40 * k)}" r="${f1(4 * k * (1 - ph))}" fill="${C.b300}"/>`;
  }
  return s;
}
function scPalacio(t) {
  const tb = T_BRILHAR(), sunOp = 1 - 0.85 * E.inOut(prog(t, wordTime(2, 'meio') - 0.2, tb + 0.4));
  const d = E.inOut(prog(t, wordTime(2, 'meio'), tb + 0.5));
  // fundo: céu, o monte com as cruzes (com a lança), a multidão, a muralha e os telhados
  let s = bgGloom(t, { seed: 801 }) + `<g opacity="${f1(sunOp * 100) / 100}">${sun(1640, 170, 56, t)}</g>`;
  const ghill = (dark) => `<g transform="translate(${f1(GX - 960 * GS)} ${f1(GY - 560 * GS)}) scale(${GS})">${golgota(t, { dark })}${multidao(t, dark)}${soldadoLanca(t, dark)}</g>`;
  s += ghill(false);
  if (d > 0) s += `<g opacity="${f1(d * 100) / 100}">${bgDark(t)}${ghill(true)}</g>`;
  s += muralha(640) + casas(31, 700, 3);
  s += terraco(t) + pilatosLavando(t, 420, 1010, 1.45);
  // escuridão sobre a cidade e o terraço (as trevas cobriram toda a terra, Lucas 23:44)
  if (d > 0) s += `<defs><linearGradient id="trevaBaixo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0D12" stop-opacity="0"/><stop offset="0.03" stop-color="#0B0D12" stop-opacity="1"/></linearGradient></defs>
    <rect x="-600" y="490" width="${W + 1200}" height="${H + 600}" fill="url(#trevaBaixo)" opacity="${f1(d * 0.8 * 100) / 100}"/>`;
  // câmera: abre no terraço, empurra devagar para o monte; na lança, voa até a cruz do meio
  const push = E.inOut(prog(t, 2.0, seg(3) - 0.2)), zIn = E.inOut(prog(t, seg(3) - 0.1, T_PERF() + 0.25));
  const [cx1, cy1] = gw(990, 430);
  const cx = lerp(lerp(960, 1080, push), cx1, zIn), cy = lerp(lerp(540, 500, push), cy1, zIn);
  const z = lerp(1.0 + 0.22 * push, 3.1, zIn);
  const shake = prog(t, T_PERF() + 0.05, T_PERF() + 0.12) * (1 - prog(t, T_PERF() + 0.12, T_PERF() + 0.6));
  let svg = cam(s, cx, cy, z, Math.sin(t * 60) * 10 * shake, Math.cos(t * 53) * 7 * shake);
  const flash = prog(t, T_PERF() + 0.08, T_PERF() + 0.12) * (1 - prog(t, T_PERF() + 0.12, T_PERF() + 0.45));
  if (flash > 0) svg += `<rect width="${W}" height="${H}" fill="#fff" opacity="${f1(flash * 0.35 * 100) / 100}"/>`;
  const black = E.inOut(prog(t, fim(3) + 0.05, fim(3) + 0.35));
  if (black > 0) svg += `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(black * 100) / 100}"/>`;
  return { svg: svg + ganchoTxt(t, 'POR QUE PILATOS LAVOU AS MÃOS?'), html: '' };
}

// ================================================================ A LACUNA: cada evangelho guardou um pedaço
const BOOKS = [
  { name: 'Mateus', ref: '27:19, 24', x: 330 },
  { name: 'Marcos', ref: '15:1-15', x: 750 },
  { name: 'Lucas', ref: '23:6-12', x: 1170 },
  { name: 'João', ref: '18:33-38', x: 1590 },
];
const CARD = { top: 300, w: 360, h: 420 };
function bookCard(b, t, k) {
  const { pin, hl, dim } = k;
  if (pin <= 0) return '';
  const x = b.x - CARD.w / 2, y = CARD.top, sc = pin * (1 + 0.06 * hl);
  const edge = hl > 0.01 ? C.b500 : C.border, sw = hl > 0.01 ? 7 : 4;
  return `<g opacity="${f1(clamp(pin) * (1 - 0.6 * dim) * 100) / 100}" transform="translate(${b.x} ${CARD.top + CARD.h / 2}) scale(${f1(sc * 1000) / 1000}) translate(${-b.x} ${-(CARD.top + CARD.h / 2)})">
    <rect x="${x}" y="${y + 12}" width="${CARD.w}" height="${CARD.h}" rx="36" fill="${edge}"/>
    <rect x="${x}" y="${y}" width="${CARD.w}" height="${CARD.h}" rx="36" fill="#fff" stroke="${edge}" stroke-width="${sw}"/>
    <text x="${b.x}" y="${y + 82}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="46" letter-spacing="-0.5" fill="${C.inkDeep}">${b.name}</text>
    <text x="${b.x}" y="${y + 385}" text-anchor="middle" font-family="Geist Mono" font-weight="500" font-size="28" fill="${C.muted}">${b.ref}</text></g>`;
}
// ícones dentro dos cartões (centro em x, y)
const icBacia = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${f1(k * 100) / 100})"><path d="M -80 -10 Q 0 80 80 -10 Z" fill="#C08A3E" stroke="${C.ink}" stroke-width="7"/><ellipse cx="0" cy="-10" rx="80" ry="16" fill="${C.b400}" stroke="${C.ink}" stroke-width="7"/><path d="M -20 -80 Q -10 -45 0 -22" fill="none" stroke="${C.b400}" stroke-width="10" stroke-linecap="round"/></g>`;
const icRecado = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${f1(k * 100) / 100})"><rect x="-55" y="-40" width="110" height="80" rx="8" fill="#F3E6C8" stroke="${C.ink}" stroke-width="7"/><path d="M -55 -40 L 0 8 L 55 -40" fill="none" stroke="${C.ink}" stroke-width="6"/><path d="M 30 -62 q 10 -14 22 -4 q 12 -10 18 6 q -6 18 -20 22 q -14 -4 -20 -24 Z" fill="${C.b300}" opacity="0.0"/></g>`;
const icCoroa = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${f1(k * 100) / 100})"><path d="M -70 40 L -70 -30 L -35 5 L 0 -50 L 35 5 L 70 -30 L 70 40 Z" fill="${C.a400}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><circle cx="0" cy="10" r="10" fill="${C.r600}"/></g>`;
const icDois = (x, y, k, t) => `<g transform="translate(${x} ${y + 95}) scale(${f1(k * 100) / 100})">${person({ ...PILATOS, x: -60, y: 0, s: 0.62, look: 1, noShadow: true, t })}${person({ robe: '#E9E1D8', skin: '#B97A4A', hair: '#2F2622', beard: true, x: 60, y: 0, s: 0.62, look: -1, noShadow: true, t })}</g>`;
function scEvangelhos(t) {
  let s = `<rect x="-600" y="-600" width="${W + 1200}" height="${H + 1200}" fill="${C.paper}"/>`;
  const tMat = wordTime(4, 'mateus'), TI = { 0: seg(6), 2: seg(7), 3: seg(8) };
  // 1º a bacia sozinha (a água só aparece em Mateus), depois os quatro cartões
  const solo = pop(t, seg(4) + 0.1, 0.45) * (1 - prog(t, tMat - 0.1, tMat + 0.3));
  if (solo > 0) s += icBacia(960, 560, 2.6 * solo);
  BOOKS.forEach((b, i) => {
    const pin = pop(t, (i === 0 ? tMat - 0.15 : seg(5) + 0.05 + i * 0.12), 0.45);
    const hl = i === 0 ? pop(t, tMat, 0.3) * (1 - prog(t, seg(5), seg(5) + 0.3)) + (t > TI[0] && t < TI[2] ? 1 : 0) : (TI[i] && t > TI[i] && t < (TI[i + 1] || seg(9)) ? 1 : 0);
    const dim = i === 1 ? prog(t, seg(6), seg(6) + 0.4) : 0;
    s += bookCard(b, t, { pin, hl, dim });
  });
  // o que cada um guardou
  const cy = CARD.top + 230;
  s += icBacia(330, cy - 40, pop(t, tMat - 0.15, 0.45) * 0.9) + icRecado(330, cy + 80, pop(t, wordTime(6, 'recado'), 0.4) * 0.8);
  s += icCoroa(1170, cy, pop(t, wordTime(7, 'herodes'), 0.4));
  s += icDois(1590, cy, pop(t, wordTime(8, 'conversa'), 0.4), t);
  const z = 1.0 + 0.03 * prog(t, seg(4), seg(9));
  return { svg: cam(s, 960, 520, z), html: '' };
}

// "Tentou se livrar dele sete vezes": Pilatos no meio e as 7 bolinhas do viral.
function scSete(t) {
  let s = `<rect x="-600" y="-600" width="${W + 1200}" height="${H + 1200}" fill="${C.paper}"/>`;
  s += `<rect x="0" y="880" width="${W}" height="400" fill="#E9E3DA"/>`;
  const tH = wordTime(9, 'homem'), t7 = wordTime(9, 'sete');
  const pin = pop(t, tH - 0.1, 0.5);
  if (pin > 0) s += `<g opacity="${f1(clamp(pin) * 100) / 100}">${person({ ...PILATOS, x: 960, y: 900, s: 1.7, look: 0, mood: 'fear', t, armL: 18, armR: 18, gear: {} })}</g>`;
  // faixa vermelha da toga
  if (pin > 0) s += `<path d="M ${f1(960 - 30 * 1.7)} ${f1(900 - 166 * 1.7)} L ${f1(960 + 40 * 1.7)} ${f1(900 - 40 * 1.7)}" stroke="${FAIXA}" stroke-width="22" stroke-linecap="round" opacity="${f1(clamp(pin) * 100) / 100}"/>`;
  for (let n = 1; n <= 7; n++) {
    const x = 960 + (n - 4) * 150, y = 190;
    s += dot(x, y, n, pop(t, t7 - 0.05 + (n - 1) * 0.09, 0.4));
  }
  const z = 1.0 + 0.06 * E.inOut(prog(t, seg(9), fim(9) + 0.4));
  return { svg: cam(s, 960, 560, z), html: '' };
}

// "Por que aquela água não lavou nada": a bacia sozinha, a água parada, a luz caindo.
function scAgua(t) {
  const k = prog(t, seg(10), fim(10) + 0.6);
  let s = `<rect x="-600" y="-600" width="${W + 1200}" height="${H + 1200}" fill="#2A211B"/>`;
  s += `<circle cx="960" cy="420" r="${f1(760 - 200 * k)}" fill="${C.a300}" opacity="${f1((0.28 - 0.14 * k) * 100) / 100}"/>`;
  s += `<path d="M 560 600 Q 960 960 1360 600 Z" fill="#B07C38" stroke="#0E0D0C" stroke-width="10" stroke-linejoin="round"/>
    <ellipse cx="960" cy="600" rx="400" ry="70" fill="#5C7FA6" stroke="#0E0D0C" stroke-width="10"/>`;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.45 + i / 3) % 1;
    s += `<ellipse cx="960" cy="600" rx="${f1(30 + 340 * ph)}" ry="${f1(5 + 58 * ph)}" fill="none" stroke="#fff" stroke-width="4" opacity="${f1((1 - ph) * 0.5 * 100) / 100}"/>`;
  }
  // a gota que cai no meio
  const dp = (t * 0.45) % 1;
  if (dp < 0.35) s += `<circle cx="960" cy="${f1(120 + dp / 0.35 * 470)}" r="12" fill="${C.b300}"/>`;
  return { svg: cam(s, 960, 600, 1.05 + 0.12 * E.inOut(k)), html: '' };
}

const SCENES = [
  { a: 0, b: seg(4) - 0.15, f: scPalacio, ref: [[seg(1), 'Mateus 27:24'], [seg(2), 'Lucas 23:44-45'], [seg(3), 'João 19:34']], dark: (t) => t > (wordTime(2, 'meio') + T_BRILHAR()) / 2 },
  { a: seg(4) - 0.15, b: seg(9) - 0.2, f: scEvangelhos, ref: null },
  { a: seg(9) - 0.2, b: seg(10) - 0.2, f: scSete, ref: null },
  { a: seg(10) - 0.2, b: DURATION + 1, f: scAgua, ref: null, dark: true },
];
