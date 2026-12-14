// Bloco 3: do Getsêmani a Pilatos (frases 21 a 36; Lucas 22:44; Mateus 26:39, 47-49; João 18:10; Lucas 22:51;
// Mateus 27:1-2; João 18:38, 19:4, 6; Mateus 27:21; Lucas 23:25; Mateus 27:24). De LIMITES[2] a LIMITES[3].
// Planos: a noite no jardim, a câmera desce da lua até as oliveiras; Jesus ajoelhado atrás de uma pedra, orando; o suor
// (gotas claras) caindo até o chão; ele ora olhando para cima, contra a lua ("let this cup pass"); a câmera afasta e a
// luz da lua cai nele ("as You will"); as tochas aparecendo entre as árvores; Judas à frente da multidão com espadas e
// porretes; Judas de perto (o sinal); o beijo, de lado; Pedro saca a espada e golpeia (sem sangue: a ponta para na
// orelha); o servo com a mão na orelha; Jesus toca a orelha e cura (luz suave); o servo de perto, e a câmera abre e
// mostra os que vieram prender; de manhã, no Pretório, Jesus diante de Pilatos; Pilatos diz três vezes que não acha
// culpa (três batidas); a multidão pede Barrabás; Barrabás solto e Jesus condenado (dois planos espelhados); Pilatos
// lava as mãos diante da multidão e diz "I am innocent of this man's blood".
// Peças novas, só deste bloco: o jardim à noite (céu, lua, oliveiras, chão), a oliveira, Jesus ajoelhado atrás da
// pedra, as gotas de suor, as tochas e os guardas (da pedro-negou-jesus), a espada e o porrete, a multidão gritando.
const BLOCO_3 = (() => {
  const K0 = LIMITES[2], K1 = LIMITES[3];
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const pulso = (t, t0, d = 0.4) => Math.sin(PI * prog(t, t0, t0 + d));
  const empurra = (t, t0, k, d = 0.9) => k * EZ.snap(prog(t, t0, t0 + 0.14)) * (1 - 0.6 * E.inOut(prog(t, t0 + 0.14, t0 + d)));
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const resp = (t, ph = 0) => Math.sin(t * 1.7 + ph);
  const F = (o) => fig(o).tudo;
  const tela = (op, cor) => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  // câmera com paralaxe: o fundo (céu, lua, morros) anda e aproxima menos que a frente
  const V2 = (fundo, frente, cx, cy, z, sx = 0, sy = 0, d = 0.4) =>
    olhar(fundo, 960 + (cx - 960) * d, 540 + (cy - 540) * d, 1 + (z - 1) * d, sx * d, sy * d) + olhar(frente, cx, cy, z, sx, sy);
  // luz quente de fogo e luz fria da lua (somam por cima: mix-blend-mode screen)
  const calor = (x, y, r, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen">${brilho(x, y, r, op, 'b3LuzQ')}</g>` : '');
  const luar = (x, y, r, op) => (op > 0.01 ? `<g style="mix-blend-mode:screen">${brilho(x, y, r, op, 'b3Lua')}</g>` : '');
  const B3_DEFS = `<defs>
  <linearGradient id="b3Noite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A0F24"/><stop offset="0.55" stop-color="#1A2448"/><stop offset="1" stop-color="#34446E"/></linearGradient>
  <radialGradient id="b3LuzQ" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF9A3C" stop-opacity="0.6"/><stop offset="1" stop-color="#FF7A20" stop-opacity="0"/></radialGradient>
  <radialGradient id="b3Lua" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#C9D8FF" stop-opacity="0.55"/><stop offset="1" stop-color="#9DB4F0" stop-opacity="0"/></radialGradient>
  <radialGradient id="b3Fogo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4C8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFB040" stop-opacity="0.6"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></radialGradient>
  <linearGradient id="b3Feixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4ECFF" stop-opacity="0.5"/><stop offset="1" stop-color="#E4ECFF" stop-opacity="0.12"/></linearGradient>
  <filter id="b3Sil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.05  0 0 0 0 0.08  0 0 0 1 0"/></filter>
</defs>`;
  const O3 = (svg, o = {}) => out(B3_DEFS + svg, o);
  // a noite: tinge de azul tudo o que já foi desenhado (multiplica); o fogo e a lua entram depois, por cima
  const NOITE = '#5A6AA8';

  // ================================================================ tempos (das palavras)
  const T = {
    noite: K0, ora: at(22), suor: pw(22, 'sweat'), gota: pw(22, 'falling'), copo: at(23), fim24: at(24), prisao: at(25), judas: at(26),
    sinal: at(27), beijo: at(28), pedro: at(29), servo: pw(29, 'the#2'), cura: at(30), um: at(31),
    manha: at(32), tres: at(33), multi: at(34), solto: at(35), conden: pw(35, 'an'), lava: at(36), diz: pw(36, 'and'), fim: K1,
  };
  const tAngustia = pw(22, 'anguish'), tCai = pw(22, 'falling'), tChao = pw(22, 'ground');
  const tPai = pw(23, 'my'), tVoce = pw(24, 'you'), tYet = pw(24, 'yet');
  const tArrest = pw(25, 'arrest'), tCame = pw(25, 'came');
  const tCrowd = pw(26, 'crowd'), tSwords = pw(26, 'swords'), tClubs = pw(26, 'clubs');
  const tArranged = pw(27, 'arranged'), tKiss = pw(27, 'kiss');
  const tGreet = pw(28, 'greetings'), tRabbi = pw(28, 'rabbi'), tKissed = pw(28, 'kissed');
  const tDrew = pw(29, 'drew'), tG = pw(29, 'cut') + 0.06;
  const tTouched = pw(30, 'touched'), tHealed = pw(30, 'healed');
  const tWho = pw(31, 'who');
  const tPilate = pw(32, 'pilate'), tGov = pw(32, 'roman');
  const BATE = [pw(33, 'times'), pw(33, 'found'), pw(33, 'charge')];
  const tAsked = pw(34, 'asked'), tBarr = pw(34, 'barabbas');
  const tSet = pw(35, 'set'), tFree = pw(35, 'free'), tCond = pw(35, 'condemned');
  const tWashed = pw(36, 'washed'), tCrowd36 = pw(36, 'crowd'), tSaid = pw(36, 'said'), tI = pw(36, 'i'), tInoc = pw(36, 'innocent'), tBlood = pw(36, 'blood');

  // ================================================================ o jardim à noite (Getsêmani, Mateus 26:36)
  // céu com estrelas e a lua cheia (a Páscoa caía na lua cheia); os morros ao longe
  function ceuNoite(t, o = {}) {
    let s = `<rect x="-900" y="-800" width="3720" height="2600" fill="url(#b3Noite)"/>`;
    const r = rng(o.seed || 23);
    for (let i = 0; i < 90; i++) { const x = -700 + r() * 3300, y = -600 + r() * 1150, k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.3 + r() * 2.2)}" fill="#F3EEDC" opacity="${r3(0.3 + 0.55 * k * r())}"/>`; }
    const lx = o.luaX ?? 1480, ly = o.luaY ?? 170;
    s += brilho(lx, ly, 360, 0.42, 'jzGlowW') + `<circle cx="${lx}" cy="${ly}" r="58" fill="#F3EBD2"/><circle cx="${lx - 17}" cy="${ly - 9}" r="13" fill="#E2D6B8" opacity="0.7"/><circle cx="${lx + 19}" cy="${ly + 17}" r="9" fill="#E2D6B8" opacity="0.6"/>`;
    // os morros ao longe (o vale do Cedrom e o outro lado)
    s += `<path d="M -900 700 C -400 610 100 660 520 600 C 900 550 1300 640 1700 590 C 2100 545 2500 620 2820 600 L 2820 1500 L -900 1500 Z" fill="#1A2240" stroke="#10152A" stroke-width="5"/>`;
    s += `<path d="M -900 740 C -300 690 300 720 800 680 C 1300 650 1900 720 2820 670 L 2820 1500 L -900 1500 Z" fill="#202A42"/>`;
    return s;
  }
  // a oliveira: tronco torcido em dois fios, galhos abertos e a copa larga e baixa em tufos achatados; a lua clareia o
  // alto dos tufos. (x, base): o pé do tronco; s = 1: ~430 de altura e ~460 de largura
  function oliveira(x, base, s, t, seed = 1) {
    const r = rng(seed), sw = Math.sin(t * 0.8 + seed) * 1.2, tr = '#3A3230', cA = '#2C3F36', cB = '#22322B', cL = '#4E6C62';
    let g = `<path d="M -46 0 C -34 -50 -76 -100 -40 -160 C -22 -192 -40 -226 -26 -262 L 24 -266 C 22 -226 54 -196 42 -150 C 32 -100 76 -54 52 0 Z" fill="${tr}" ${stk(6)}/>`;
    g += `<path d="M -16 -8 C -8 -62 -44 -112 -8 -176 M 18 -16 C 12 -74 44 -116 18 -206" fill="none" stroke="#24201E" stroke-width="5" stroke-linecap="round"/>`;
    g += `<path d="M -30 -248 Q -96 -276 -160 -300 M 22 -252 Q 96 -286 164 -292 M 0 -260 Q 4 -310 -14 -350" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/>` +
      `<path d="M -30 -248 Q -96 -276 -160 -300 M 22 -252 Q 96 -286 164 -292 M 0 -260 Q 4 -310 -14 -350" fill="none" stroke="${tr}" stroke-width="13" stroke-linecap="round"/>`;
    const tufos = [[-186, -318, 112, 54], [-74, -372, 136, 64], [68, -366, 136, 62], [188, -316, 116, 52], [-128, -282, 96, 42], [128, -280, 100, 42], [0, -320, 150, 60]]
      .map(([tx, ty, rx, ry]) => [tx + (r() - 0.5) * 16, ty + (r() - 0.5) * 12, rx, ry]);
    let copa = tufos.map(([tx, ty, rx, ry]) => `<ellipse cx="${f1(tx)}" cy="${f1(ty)}" rx="${f1(rx + 6)}" ry="${f1(ry + 6)}" fill="${OL}"/>`).join('');
    copa += tufos.map(([tx, ty, rx, ry], i) => `<ellipse cx="${f1(tx)}" cy="${f1(ty)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${i % 2 ? cB : cA}"/>`).join('');
    copa += tufos.map(([tx, ty, rx, ry]) => `<ellipse cx="${f1(tx + rx * 0.22)}" cy="${f1(ty - ry * 0.42)}" rx="${f1(rx * 0.62)}" ry="${f1(ry * 0.34)}" fill="${cL}" opacity="0.55"/>`).join('');
    for (let i = 0; i < 26; i++) { const [tx, ty, rx, ry] = tufos[i % tufos.length], a = r() * 2 * PI, d = r() * 0.8; copa += `<path d="M ${f1(tx + Math.cos(a) * rx * d)} ${f1(ty + Math.sin(a) * ry * d)} l ${f1(10 + r() * 8)} ${f1(-4 - r() * 4)}" stroke="#6E8C80" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`; }
    g += `<g transform="rotate(${f1(sw)} 0 -260)">${copa}</g>`;
    return G(x, base, s, g);
  }
  // a pedra (traço de tinta): base em (x, y), largura w, altura h; a lua clareia a borda de cima
  function rocha(x, y, w, h, cor = '#4A4A56', seed = 1) {
    const r = rng(seed), P = [];
    for (let i = 0; i <= 12; i++) { const a = PI + (i / 12) * PI; P.push([x + Math.cos(a) * w * (0.5 + 0.06 * r()), y + Math.sin(a) * h * (0.86 + 0.2 * r())]); }
    return `<path d="${suave(P)} L ${f1(x + w * 0.5)} ${f1(y)} Z" fill="${cor}" ${stk(6)}/>` +
      `<path d="M ${f1(x - w * 0.3)} ${f1(y - h * 0.8)} Q ${f1(x)} ${f1(y - h * 1.02)} ${f1(x + w * 0.32)} ${f1(y - h * 0.78)}" fill="none" stroke="#8A90AA" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M ${f1(x + w * 0.18)} ${f1(y - h * 0.45)} l 18 26 l -10 22" fill="none" stroke="#2E2E38" stroke-width="4" stroke-linecap="round"/>`;
  }
  // o chão do jardim: terra escura com tufos de capim
  function chaoJardim(Y = 760, seed = 5) {
    let s = `<path d="M -900 ${Y} C 100 ${Y - 26} 1200 ${Y + 18} 2820 ${Y - 12} L 2820 1700 L -900 1700 Z" fill="#1E2A28" ${stk(5, '#0C100F')}/>`;
    const R = rng(seed);
    for (let i = 0; i < 30; i++) { const x = -700 + R() * 3300, yy = Y + 26 + R() * 700; s += `<path d="M ${f1(x)} ${f1(yy)} q 3 -16 -2 -26 M ${f1(x + 8)} ${f1(yy)} q 2 -18 7 -28" stroke="#33443C" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // o jardim inteiro: { fundo, chao } (fundo: céu e morros, para a paralaxe; chao: chão e oliveiras)
  function jardim(t, o = {}) {
    const Y = o.y ?? 760;
    const fundo = ceuNoite(t, o);
    let chao = '';
    (o.longe || [[-260, 720, 0.8, 3], [620, 712, 0.72, 4], [1260, 704, 0.66, 5], [2160, 716, 0.8, 6]]).forEach(([x, b, k, sd]) => { chao += oliveira(x, b, k, t, sd); });
    chao += chaoJardim(Y, o.seed || 5);
    (o.arvores || [[230, 830, 1.55, 1], [1720, 812, 1.7, 2]]).forEach(([x, b, k, sd]) => { chao += oliveira(x, b, k, t, sd); });
    return { fundo, chao };
  }

  // ================================================================ peças: Jesus ajoelhado, o suor
  // Jesus ajoelhado atrás de uma pedra (Lucas 22:41): o boneco desce 90·s (as coxas dobradas) e é cortado na linha do
  // chão; a pedra na frente esconde o resto; as mãos (juntas) ficam por cima da pedra. o: as opções do fig (x, y = chão)
  function ajoelhado(o, pedra = {}) {
    const s = o.s || 1, id = 'b3Aj' + (UID++);
    const L = fig({ ...o, c: o.c || JESUS, y: o.y + 90 * s, noShadow: true, armL: { to: o.maoL || [-22, -206], hand: 'mitt' }, armR: { to: o.maoR || [22, -202], hand: 'mitt' } });
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + o.y)}"/></clipPath>`;
    const corpo = `${clip}<g clip-path="url(#${id})">${L.tras}${L.pes}${L.corpo}${L.ombros}${L.cabeca}</g>`;
    const pd = rocha(o.x + (pedra.dx || 0), o.y + 14 * s, (pedra.w || 400) * s, (pedra.h || 122) * s, pedra.cor || '#4A4A56', pedra.seed || 3);
    return corpo + pd + L.bracoL + L.bracoR;
  }
  // centro da cabeça do boneco no mundo (sem contar lean e tilt)
  const cabecaEm = (P, o = {}) => [P.x + (o.hx || 0) * P.s * (P.flip ? -1 : 1), P.y + (-398 + (o.hy || 0) + (o.bob || 0)) * P.s];
  // uma gota (lágrima de água clara, com traço), ponta para cima; k: tamanho
  const gotaSvg = (x, y, k, op = 1) => (op < 0.02 ? '' : `<path d="M ${f1(x)} ${f1(y - 12 * k)} Q ${f1(x - 8 * k)} ${f1(y + 2 * k)} ${f1(x)} ${f1(y + 7 * k)} Q ${f1(x + 8 * k)} ${f1(y + 2 * k)} ${f1(x)} ${f1(y - 12 * k)} Z" fill="#DCEEFF" stroke="#2A3550" stroke-width="${f1(2.6 * k / 1.4)}" opacity="${r3(op)}"/><circle cx="${f1(x - 2 * k)}" cy="${f1(y)}" r="${f1(1.6 * k)}" fill="#FFFFFF" opacity="${r3(0.9 * op)}"/>`);
  // o suor (Lucas 22:44): gotas claras escorrem da testa pelo rosto e caem até o chão (yChao), onde fazem um anel
  // pequeno. Nada vermelho. H: centro da cabeça; s: escala do boneco; k: quantas aparecem (0 a 1)
  function suor(t, H, s, yChao, k = 1) {
    if (k <= 0.01) return '';
    let g = '';
    const N = 6, per = 1.7;
    for (let i = 0; i < N; i++) {
      const sd = i % 2 ? 1 : -1, ph = ((t / per + i / N + 0.13 * i) % 1 + 1) % 1;
      // nasce na testa (abaixo do cabelo), escorre pela bochecha e cai do queixo
      const x0 = H[0] + sd * (30 + (i % 3) * 12) * s, y0 = H[1] - (34 - (i % 3) * 6) * s, x1 = H[0] + sd * (66 + (i % 3) * 6) * s, y1 = H[1] + 70 * s;
      const tam = 1.25 * s * (0.85 + 0.15 * (i % 3));
      if (ph < 0.5) { const u = E.in(ph / 0.5); g += gotaSvg(lerp(x0, x1, u), lerp(y0, y1, u), tam * (0.7 + 0.3 * u) * 1.4, k * clamp(ph * 8)); }
      else if (ph < 0.78) { const u = (ph - 0.5) / 0.28; g += gotaSvg(x1, lerp(y1, yChao, u * u), tam * 1.4, k); }
      else { const u = (ph - 0.78) / 0.22; g += `<ellipse cx="${f1(x1)}" cy="${f1(yChao)}" rx="${f1((8 + 40 * u) * s)}" ry="${f1((3 + 9 * u) * s)}" fill="none" stroke="#DCEEFF" stroke-width="${f1(4 * s)}" opacity="${r3(k * 0.8 * (1 - u))}"/>`; }
    }
    return g;
  }
  // rosto de Jesus no jardim: calmo, a sobrancelha aflita (leve)
  const rostoOra = (t, o = {}) => ({ blink: piscar(t, 1.3), brow: [[-0.45, 0.05], [-0.45, 0.05]], lid: 0.3, curve: -0.12, mw: 20, ...o });
  // a boca de quem fala orando: pequena e redonda (a boca aberta comum parece sorriso)
  const bocaOra = (v) => ({ open: v * 0.5, mouth: v > 0.22 ? 'o' : null });

  // ================================================================ peças: tochas, guardas, espada, porrete
  const PELE = ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'];
  // os da multidão que veio prender (Mateus 26:47): pano escuro na cabeça, túnica escura
  const GUARDA = (i) => ({ skin: PELE[(i + 2) % 6], hair: '#241A14', hairType: 'cloth', cloth: '#5A5246', band: '#3A342E', beard: i % 2 === 0, beardLen: 6, robe: ['#5A5248', '#4E4A42', '#625A4C'][i % 3], sash: '#2E2A24', shoe: '#2A2018' });
  const chamaTocha = (x, y, t, k = 1) => `<path d="M ${f1(x)} ${f1(y)} C ${f1(x - 30 * k)} ${f1(y - 34 * k)} ${f1(x - 4 * k)} ${f1(y - 70 * k)} ${f1(x + Math.sin(t * 9) * 6 * k)} ${f1(y - (110 + Math.sin(t * 15) * 10) * k)} C ${f1(x + 24 * k)} ${f1(y - 60 * k)} ${f1(x + 32 * k)} ${f1(y - 30 * k)} ${f1(x)} ${f1(y)} Z" fill="#FFB43C" ${stk(5 * k)}/><path d="M ${f1(x)} ${f1(y - 6 * k)} C ${f1(x - 12 * k)} ${f1(y - 26 * k)} ${f1(x)} ${f1(y - 46 * k)} ${f1(x + 2 * k)} ${f1(y - 64 * k)} C ${f1(x + 12 * k)} ${f1(y - 42 * k)} ${f1(x + 12 * k)} ${f1(y - 24 * k)} ${f1(x)} ${f1(y - 6 * k)} Z" fill="#FFF0B3"/>`;
  const tocha = (x, y, t, k = 1, h = 150) => brilho(x, y - 50 * k, 240 * k, 0.75, 'b3Fogo') + `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - 6 * k)}" y2="${f1(y + h * k)}" stroke="${OL}" stroke-width="${f1(16 * k)}" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - 6 * k)}" y2="${f1(y + h * k)}" stroke="#6B4426" stroke-width="${f1(8 * k)}" stroke-linecap="round"/>` + chamaTocha(x, y, t, k);
  // guarda de longe, em silhueta, com a tocha erguida
  const guardaTocha = (x, y, s, t, i, o = {}) => figP(x, y, s, GUARDA(i), t, { bracos: 0.5, sil: o.sil || '#120E14', flip: !!o.flip, bob: o.bob || 0 }) + tocha(x + (o.flip ? -106 : 106) * s, y - 190 * s + (o.bob || 0), t + i, s * 1.6, 70);
  // a espada curta (prop do braço): a lâmina segue o ângulo ang (graus), ou o do antebraço (ang null). Sem sangue.
  const espada = (ang = null, br = 0) => (x, y, fa) => {
    const a = ang == null ? fa : (ang * PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    const p0 = [x - dx * 26, y - dy * 26], p1 = [x + dx * 36, y + dy * 36], p2 = [x + dx * 250, y + dy * 250];
    let g = `<path d="M ${f1(p1[0] + nx * 13)} ${f1(p1[1] + ny * 13)} L ${f1(p2[0] - dx * 20 + nx * 8)} ${f1(p2[1] - dy * 20 + ny * 8)} L ${f1(p2[0])} ${f1(p2[1])} L ${f1(p2[0] - dx * 20 - nx * 8)} ${f1(p2[1] - dy * 20 - ny * 8)} L ${f1(p1[0] - nx * 13)} ${f1(p1[1] - ny * 13)} Z" fill="#C9CCD2" ${stk(5)}/>`;
    g += `<line x1="${f1(p1[0] + dx * 10)}" y1="${f1(p1[1] + dy * 10)}" x2="${f1(p2[0] - dx * 30)}" y2="${f1(p2[1] - dy * 30)}" stroke="#F4F6FA" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`;
    g += `<line x1="${f1(p1[0] + nx * 30)}" y1="${f1(p1[1] + ny * 30)}" x2="${f1(p1[0] - nx * 30)}" y2="${f1(p1[1] - ny * 30)}" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><line x1="${f1(p1[0] + nx * 30)}" y1="${f1(p1[1] + ny * 30)}" x2="${f1(p1[0] - nx * 30)}" y2="${f1(p1[1] - ny * 30)}" stroke="#8A6A3A" stroke-width="8" stroke-linecap="round"/>`;
    g += `<line x1="${f1(p0[0])}" y1="${f1(p0[1])}" x2="${f1(p1[0])}" y2="${f1(p1[1])}" stroke="${OL}" stroke-width="18" stroke-linecap="round"/><line x1="${f1(p0[0])}" y1="${f1(p0[1])}" x2="${f1(p1[0])}" y2="${f1(p1[1])}" stroke="#5A3A22" stroke-width="9" stroke-linecap="round"/>`;
    if (br > 0.02) g += `<path d="M ${f1(p2[0] - dx * 60)} ${f1(p2[1] - dy * 60 - 28)} l 7 22 l 22 7 l -22 7 l -7 22 l -7 -22 l -22 -7 l 22 -7 Z" fill="#FFFFFF" opacity="${r3(br)}"/>`;
    return g;
  };
  // o porrete (prop do braço), no ângulo ang (graus)
  const porrete = (ang) => (x, y) => { const a = (ang * PI) / 180, x2 = x + Math.cos(a) * 230, y2 = y + Math.sin(a) * 230; return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${OL}" stroke-width="34" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#6A4A2E" stroke-width="20" stroke-linecap="round"/><circle cx="${f1(x2)}" cy="${f1(y2)}" r="22" fill="#6A4A2E" ${stk(6)}/>`; };
  // a multidão das tochas ao fundo (silhuetas), andando de x0 para a direita (anda: px)
  function tochasFundo(t, x0, y, n, s, o = {}) {
    let g = '';
    for (let i = 0; i < n; i++) { const x = x0 + i * (o.passo || 120) + Math.sin(i * 2.1) * 30, yy = y + (i % 3) * 22 * s / 0.6, bob = o.anda ? -Math.abs(Math.sin(t * 6 + i)) * 8 * s : 0; g += guardaTocha(x, yy, s * (1 + (i % 3) * 0.06), t + i * 0.3, i, { bob, flip: !!o.flip }); }
    return g;
  }

  // ================================================================ 21. "The night before was long."
  // A câmera desce da lua até o jardim; lá embaixo, pequeno, Jesus ajoelhado junto da pedra.
  const JJ = { x: 960, y: 800, s: 0.95 };
  function scNoite(t) {
    const { fundo, chao } = jardim(t);
    let s = chao + ajoelhado({ ...JJ, t, face: rostoOra(t, { look: [0, 0.7], lid: 0.5 }), bob: resp(t) * 2 });
    s += tela(0, '#000') + tinta(NOITE, 0.42);
    const k = E.inOut(prog(t, T.noite, T.noite + 1.5));
    const cx = lerp(1420, 960, k), cy = lerp(240, 570, k), z = zl(k, 1.55, 1.06) + 0.05 * prog(t, T.noite + 1.5, T.ora);
    return O3(V2(fundo, s, cx, cy, z, 0, 0, 0.35) + luar(960, 480, 520, 0.3), { vig: 1.5 });
  }

  // ================================================================ 22. "In Gethsemane, Jesus prayed in such anguish that his..."
  function cenaOra(t, o = {}) {
    const { fundo, chao } = jardim(t);
    const ang = E.inOut(prog(t, tAngustia - 0.2, tAngustia + 0.4));
    const face = rostoOra(t, { look: [0, 0.55 + 0.2 * ang], lid: 0.42 + 0.2 * ang, brow: [[-0.4 - 0.25 * ang, 0.05], [-0.4 - 0.25 * ang, 0.05]], ...(o.face || {}) });
    const bob = resp(t) * 2 + (o.balanca || 0) * Math.sin(t * 2.4) * 3;
    let s = chao + ajoelhado({ ...JJ, t, face, bob, tilt: (o.tilt ?? -3) - 3 * ang, lean: 1.5 * Math.sin(t * 1.2) });
    s += tinta(NOITE, 0.42);
    return { fundo, s, face, bob };
  }
  function scOra(t) {
    const { fundo, s } = cenaOra(t);
    const k = E.inOut(prog(t, T.ora, T.suor));
    const [cx, cy, z] = [960, lerp(570, 548, k), zl(k, 1.12, 1.5) + empurra(t, tAngustia, 0.05)];
    return O3(V2(fundo, s + luar(1020, 480, 420, 0.35), cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }
  // 22. "...his sweat became like drops...": mais perto; as gotas escorrem pelo rosto e caem
  const Y_GOTA = JJ.y + 40;
  function scSuor(t) {
    const { fundo, s, bob } = cenaOra(t, { balanca: 0.4 });
    const H = cabecaEm(JJ, { bob });
    const g = suor(t, H, JJ.s, Y_GOTA, clamp(prog(t, T.suor - 0.1, T.suor + 0.4)));
    const k = E.inOut(prog(t, T.suor, tCai));
    return O3(V2(fundo, s + g + luar(1000, 460, 380, 0.35), 960, lerp(566, 572, k), lerp(1.8, 2.02, k), 0, 0, 0.35), { vig: 1.55 });
  }
  // 22. "...falling to the ground.": corte para o pé da pedra; as gotas entram por cima e caem na terra
  function scGota(t) {
    const { fundo, s, bob } = cenaOra(t, { balanca: 0.4 });
    const H = cabecaEm(JJ, { bob });
    const g = suor(t, H, JJ.s, Y_GOTA, 1) + suor(t + 0.55, H, JJ.s, Y_GOTA, 1);
    const k = E.inOut(prog(t, tCai, T.copo));
    return O3(V2(fundo, s + g + luar(980, 760, 420, 0.3), lerp(975, 965, k), lerp(735, 765, k), lerp(2.35, 2.6, k), 0, 0, 0.35), { vig: 1.55 });
  }

  // ================================================================ 23. He prayed, "My Father, if it is possible, let this cup pass from Me."
  // Contra a lua: Jesus olha para cima e fala; a câmera aproxima devagar
  function scCopo(t) {
    const { fundo, chao } = jardim(t, { luaX: 1520, luaY: 200 });
    const v = falaEntre(t, tPai, fim(23)), sobe = E.inOut(prog(t, T.copo, tPai));
    const face = rostoOra(t, { look: [0.35 * sobe, lerp(0.5, -0.8, sobe)], lid: lerp(0.4, 0.05, sobe), ...bocaOra(v), brow: [[-0.55, 0.08], [-0.55, 0.08]], curve: -0.15 });
    let s = chao + ajoelhado({ ...JJ, t, face, tilt: 5 * sobe, bob: resp(t) * 2 });
    s += tinta(NOITE, 0.42);
    const k = E.inOut(prog(t, T.copo, T.fim24));
    const cx = lerp(1080, 1000, k), cy = lerp(520, 566, k), z = zl(k, 1.42, 1.8);
    return O3(V2(fundo, s + luar(1100, 420, 520, 0.4), cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }

  // ================================================================ 24. And he finished, "Yet not as I will, but as You will."
  // A câmera afasta; em "You will" a luz da lua cai nele e ele baixa a cabeça
  function scVontade(t) {
    const { fundo, chao } = jardim(t);
    const v = falaEntre(t, tYet, fim(24)), cede = E.inOut(prog(t, tVoce - 0.2, tVoce + 0.6));
    const face = rostoOra(t, { look: [0.1 * (1 - cede), lerp(-0.4, 0.75, cede)], lid: lerp(0.1, 0.5, cede), ...bocaOra(v), brow: [[lerp(-0.5, -0.15, cede), 0.06], [lerp(-0.5, -0.15, cede), 0.06]], curve: lerp(-0.15, 0.02, cede), blink: cede > 0.5 ? piscar(t, 2.2) : 0 });
    let s = chao + ajoelhado({ ...JJ, t, face, tilt: lerp(3, -6, cede), bob: resp(t) * 2 + 4 * cede });
    s += tinta(NOITE, 0.42);
    // o feixe da lua (de cima, à direita) sobre ele
    const fx = 0.25 + 0.75 * E.inOut(prog(t, tVoce - 0.3, tVoce + 0.8));
    s += `<g style="mix-blend-mode:screen" opacity="${r3(0.8 * fx)}"><path d="M 1380 -400 L 1640 -400 L 1140 840 L 780 840 Z" fill="url(#b3Feixe)"/></g>` + luar(960, 560, 520, 0.35 + 0.35 * fx);
    const k = E.out(prog(t, T.fim24, T.prisao));
    const cx = lerp(985, 1000, k), cy = lerp(566, 480, k), z = zl(k, 1.9, 1.05);
    return O3(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }

  // ================================================================ 25. "Then came the arrest."
  // Jesus de pé (em primeiro plano, à direita) vira o rosto: lá atrás, entre as oliveiras, as tochas vêm chegando
  function scPrisao(t) {
    const { fundo, chao } = jardim(t, { arvores: [[-120, 840, 1.5, 1], [2150, 820, 1.6, 2]], longe: [[-200, 720, 0.8, 3], [520, 712, 0.72, 4], [980, 706, 0.6, 7], [1300, 704, 0.66, 5]] });
    const vira = E.inOut(prog(t, tCame - 0.2, tCame + 0.35)), ap = clamp(prog(t, T.prisao, T.prisao + 0.6));
    let s = chao;
    s += OP(ap, tochasFundo(t, lerp(80, 240, prog(t, T.prisao, T.judas)), 740, 7, 0.36, { anda: true, passo: 90 }));
    s += F({ x: 1500, y: 1180, s: 1.35, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 2,
      face: { blink: piscar(t, 0.7), look: [lerp(0.1, 0.85, vira), lerp(0.5, 0.05, vira)], lid: lerp(0.35, 0.1, vira), curve: -0.05, mw: 20, brow: [[-0.2, 0.25], [-0.2, 0.25]] },
      armL: { to: [-100, -140] }, armR: { to: [104, -140] } });
    s += tinta(NOITE, 0.45) + OP(ap, calor(380, 640, 620, 0.55) + calor(1380, 700, 420, 0.15 * ap));
    const p = EZ.snap(prog(t, tArrest - 0.1, tArrest + 0.35));
    const cx = lerp(1180, 760, p), cy = lerp(590, 620, p), z = lerp(1.08, 1.3, p) + 0.02 * prog(t, T.prisao, T.judas);
    return O3(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.5 });
  }

  // ================================================================ 26. "Judas arrived with a crowd armed with swords and clubs."
  // Judas na frente; atrás, a multidão com tochas; os da frente erguem a espada em "swords" e o porrete em "clubs".
  function scJudas(t) {
    const { fundo, chao } = jardim(t, { arvores: [[-260, 850, 1.6, 1], [2200, 830, 1.6, 2]] });
    const u = prog(t, T.judas - 0.3, tSwords + 0.2), xJ = lerp(420, 980, E.out(u)), anda = u < 0.98;
    let s = chao + tochasFundo(t, -380 + 300 * E.out(u), 800, 11, 0.5, { anda, passo: 110 });
    const ergue = (tt) => E.out(prog(t, tt - 0.2, tt + 0.15));
    [[xJ - 330, 960, 0, espada, -55, tSwords], [xJ - 560, 940, 1, porrete, -70, tClubs], [xJ - 790, 965, 2, espada, -45, tSwords + 0.12], [xJ - 1010, 945, 3, porrete, -62, tClubs + 0.1]].forEach(([x, y, i, pr, a, tt], j) => {
      const e = ergue(tt);
      s += F({ x, y, s: 0.86, c: GUARDA(i), t, noShadow: true, walk: anda ? (t - T.judas) * 6.5 + j : null, face: { look: [0.8, 0], blink: piscar(t, i + 1), brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.3 },
        armR: { to: L2([108, -140], [150, -310], e), hand: 'fist', prop: pr(lerp(70, a, e)) }, armL: { to: [-100, -140] } });
    });
    s += F({ x: xJ, y: 990, s: 0.95, c: JUDAS, t, noShadow: true, walk: anda ? (t - T.judas) * 6.5 + 3 : null, face: { look: [0.85, 0.05], blink: piscar(t, 0.4), lid: 0.2, brow: [[0.3, 0.1], [0.1, 0.2]], curve: -0.1 } });
    s += tinta(NOITE, 0.45) + calor(xJ - 600, 700, 900, 0.6) + calor(xJ, 640, 380, 0.3);
    const ab = E.inOut(prog(t, tCrowd - 0.25, tCrowd + 0.6));
    const cx = lerp(xJ + 40, xJ - 320, ab), cy = lerp(600, 600, ab), z = lerp(1.5, 1.05, ab) + empurra(t, tSwords, 0.05) + empurra(t, tClubs, 0.04);
    return O3(V2(fundo, s, cx, cy, z, 0, 0, 0.35), { vig: 1.45 });
  }

  // ================================================================ 27. "The signal they had arranged was a kiss."
  // Judas de perto, à luz das tochas; um guarda atrás dele concorda com a cabeça; em "kiss" a câmera empurra
  function scSinal(t) {
    const { fundo, chao } = jardim(t, { arvores: [[-200, 850, 1.6, 1], [2150, 830, 1.6, 2]] });
    const bg = desfoca(V2(fundo, chao + tochasFundo(t, -200, 800, 12, 0.5, { passo: 180 }) + tinta(NOITE, 0.45) + calor(700, 650, 1000, 0.55), 960, 520, 1.25, 0, 0, 0.35), 'jzBlur7');
    const nod = Math.sin(PI * 2 * prog(t, tArranged, tArranged + 0.7)) * 5, olha = E.inOut(prog(t, tKiss - 0.3, tKiss + 0.1));
    let s = F({ x: 520, y: 1330, s: 1.55, c: GUARDA(1), t, noShadow: true, tilt: nod, face: { look: [0.7, 0.1], blink: piscar(t, 2.4), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.25 } });
    s += F({ x: 1010, y: 1400, s: 2.0, c: JUDAS, t, noShadow: true, bob: resp(t) * 2, tilt: lerp(-3, 2, olha),
      face: { look: [lerp(-0.3, 0.85, olha), 0.05], blink: piscar(t, 0.4), lid: lerp(0.2, 0.38, olha), brow: [[0.45, 0.05], [lerp(0.1, -0.1, olha), 0.25]], smirk: 0.25 * olha, curve: -0.1, mw: 22 } });
    s += tinta('#7A6A9A', 0.3) + calor(700, 520, 700, 0.45);
    const z = lerp(1.0, 1.08, prog(t, T.sinal, tKiss)) + empurra(t, tKiss, 0.16, 1.2);
    return O3(bg + olhar(s, lerp(900, 980, olha), lerp(560, 520, olha), z), { vig: 1.5 });
  }

  // ================================================================ 28. He said, "Greetings, Rabbi!" and kissed Jesus.
  // De lado: Judas chega por esquerda, fala, e em "kissed" encosta o rosto no rosto de Jesus; Jesus calmo
  function scBeijo(t) {
    const { fundo, chao } = jardim(t, { arvores: [[-220, 850, 1.6, 1], [2160, 830, 1.6, 2]] });
    let s = chao + tochasFundo(t, -160, 800, 10, 0.48, { passo: 150 });
    const chega = E.out(prog(t, T.beijo - 0.1, tGreet)), passo = E.inOut(prog(t, tKissed - 0.35, tKissed + 0.05)), bj = E.inOut(prog(t, tKissed - 0.05, tKissed + 0.35));
    const xJd = lerp(560, 780, chega) + 90 * passo, v = falaEntre(t, tGreet, tRabbi + 0.55);
    const anda = (chega > 0.02 && chega < 0.98) || (passo > 0.02 && passo < 0.98);
    const JE = { x: 1120, y: 1040, s: 1.0 };
    s += F({ ...JE, c: JESUS, t, flip: true, noShadow: true, bob: resp(t, 1) * 1.5,
      face: { look: [lerp(0.55, 0.8, chega), 0.15], blink: piscar(t, 2.2), lid: 0.28, curve: -0.08, mw: 20, brow: [[-0.15, 0.2], [-0.15, 0.2]] }, armL: { to: [-100, -140] }, armR: { to: [104, -140] } });
    const maoR = kf2(t, [[tGreet - 0.2, [104, -140]], [tGreet + 0.2, [150, -210]], [tKissed - 0.2, [150, -230]], [tKissed + 0.2, [196, -300]]]);
    s += F({ x: xJd, y: 1050, s: 1.0, c: JUDAS, t, noShadow: true, walk: anda ? (t - T.beijo) * 7 : null, lean: 7 * bj, hx: 26 * bj, tilt: 8 * bj,
      face: { look: [0.85, lerp(0, 0.1, bj)], blink: bj > 0.6 ? 1 : piscar(t, 0.4), open: v * 0.8, lid: 0.15, brow: [[0.15, 0.25], [0.15, 0.25]], curve: v > 0.1 ? 0.2 : 0.1, mw: 22 },
      armR: { to: maoR, hand: 'open' }, armL: { to: [-100, -140] } });
    s += tinta(NOITE, 0.45) + calor(500, 640, 1000, 0.55) + calor(980, 600, 360, 0.25);
    const k = E.inOut(prog(t, T.beijo, tKissed)), z = lerp(1.28, 1.42, k) + 0.22 * bj;
    return O3(V2(fundo, s, lerp(880, 1010, k), lerp(600, 590, k), z, 0, 0, 0.35), { vig: 1.45 });
  }

  // ================================================================ 29. "Peter drew a sword and cut off the ear of the high priest's servant."
  // De lado: Pedro (à esquerda) saca a espada e golpeia; o servo (à direita) leva a mão à orelha e recua. Sem sangue:
  // a ponta para na orelha; um clarão branco no impacto.
  const PP3 = { x: 717, y: 1092, s: 1.05 }, MS = { x: 1180, y: 1092, s: 1.0 };
  function golpe(t) {
    const t0 = tDrew;
    const mao = kf2(t, [[t0 - 0.05, [70, -150]], [t0 + 0.25, [150, -300], EZ.snap], [tG - 0.32, [120, -470]], [tG - 0.06, [110, -468]], [tG + 0.06, [100, -330], EZ.snap], [tG + 0.6, [110, -300]], [tG + 1.6, [120, -250]]]);
    const ang = kf(t, [[t0 - 0.05, 75], [t0 + 0.25, -40, EZ.snap], [tG - 0.32, -100], [tG - 0.06, -108], [tG + 0.06, -10, EZ.snap], [tG + 0.6, 10], [tG + 1.6, 45]]);
    const lean = kf(t, [[tG - 0.3, -3], [tG + 0.06, 6, EZ.snap], [tG + 1.2, 2]]);
    return { mao, ang, lean };
  }
  function cenaGolpe(t) {
    const { fundo, chao } = jardim(t, { arvores: [[-220, 850, 1.6, 1], [2160, 830, 1.6, 2]] });
    const m = golpe(t), dor = E.out(prog(t, tG + 0.04, tG + 0.3));
    let s = chao + tochasFundo(t, 140, 800, 9, 0.46, { passo: 190 });
    // o servo do sumo sacerdote (João 18:10)
    s += F({ x: MS.x + 50 * dor, y: MS.y, s: MS.s, c: SERVO, t, flip: true, noShadow: true, lean: 10 * dor, bob: resp(t, 3) * 2,
      face: { look: [lerp(0.8, 0.2, dor), 0.05], blink: dor > 0.5 ? 0 : piscar(t, 5), wide: lerp(0.15, 0.65, dor), brow: [[-0.6 * dor, 0.3 + 0.35 * dor], [-0.6 * dor, 0.3 + 0.35 * dor]], curve: -0.5 * dor, mouth: dor > 0.5 ? 'o' : null, open: 0.3 * dor, mw: 22 },
      armR: { to: L2([112, -150], [96, -418], E.out(dor)), hand: 'open' }, armL: { to: L2([-100, -150], [-160, -240], dor), hand: 'open' } });
    // Pedro, com a espada (o brilho da lâmina quando sai da bainha)
    const br = pulso(t, tDrew + 0.2, 0.45);
    // antes de "drew", a mão no punho da espada, na bainha do quadril; a lâmina aparece já saindo, no meio do gesto
    const saca = t >= tDrew + 0.03, pbob = resp(t) * 3 + 8 * pulso(t, tG - 0.3, 0.3);
    const LP = fig({ ...PP3, c: PEDRO, t, noShadow: true, lean: m.lean, bob: pbob, tilt: kf(t, [[tG - 0.3, -4], [tG + 0.06, 6, EZ.snap], [tG + 1, 2]]),
      face: { look: [0.85, 0], blink: piscar(t, 1.7), brow: [[0.75, 0.1], [0.75, 0.1]], curve: -0.4, open: 0.25 * pulso(t, tG, 0.5), mw: 22 },
      armR: { to: m.mao, hand: 'fist', prop: saca ? espada(m.ang, br * 0.9) : null }, armL: { to: kf2(t, [[tG - 0.3, [-110, -150]], [tG + 0.06, [-160, -220], EZ.snap], [tG + 1.2, [-120, -160]]]) } });
    const bainha = `<g transform="translate(${PP3.x} ${PP3.y}) rotate(${f1(m.lean)}) scale(${PP3.s}) translate(0 ${f1(pbob)})"><path d="M 50 -128 L 70 -136 L 118 -18 Q 112 -4 100 -10 Z" fill="#5A3A22" ${stk(5)}/>` +
      (saca ? '' : `<line x1="44" y1="-146" x2="84" y2="-130" ${stk(14)}/><line x1="44" y1="-146" x2="84" y2="-130" stroke="#8A6A3A" stroke-width="7" stroke-linecap="round"/>`) + `</g>`;
    s += LP.tras + LP.pes + LP.corpo + bainha + LP.bracoL + LP.bracoR + LP.ombros + LP.cabeca;
    s += tinta(NOITE, 0.45) + calor(760, 560, 520, 0.4) + calor(1180, 580, 420, 0.35) + calor(1000, 700, 1100, 0.3);
    // o impacto: uma estrela branca de luz na orelha
    const imp = pulso(t, tG + 0.05, 0.22), ix = MS.x - 100 * MS.s + 4, iy = MS.y - 398 * MS.s + 6;
    if (imp > 0.01) s += brilho(ix, iy, 170, 0.9 * imp, 'jzGlowW') + `<path d="M ${f1(ix)} ${f1(iy - 70 * imp)} L ${f1(ix + 14)} ${f1(iy - 14)} L ${f1(ix + 70 * imp)} ${f1(iy)} L ${f1(ix + 14)} ${f1(iy + 14)} L ${f1(ix)} ${f1(iy + 70 * imp)} L ${f1(ix - 14)} ${f1(iy + 14)} L ${f1(ix - 70 * imp)} ${f1(iy)} L ${f1(ix - 14)} ${f1(iy - 14)} Z" fill="#FFFFFF" opacity="${r3(imp)}"/>`;
    return { fundo, s };
  }
  function scGolpe(t) {
    const { fundo, s } = cenaGolpe(t);
    const k = E.inOut(prog(t, T.pedro, tG - 0.1));
    const flash = prog(t, tG + 0.05, tG + 0.08) * (1 - prog(t, tG + 0.08, tG + 0.35));
    const z = lerp(1.05, 1.18, k) + empurra(t, tG + 0.02, 0.1), [sx, sy] = tremor(t, tG + 0.06, 20, 0.45);
    return O3(V2(fundo, s, lerp(920, 940, k), lerp(620, 610, k), z, sx, sy, 0.35) + tela(flash * 0.3, '#FFFFFF'), { vig: 1.45 });
  }
  // o servo de perto, com a mão na orelha
  function scServo(t) {
    const { fundo, s } = cenaGolpe(t);
    const k = E.inOut(prog(t, T.servo, T.cura));
    return O3(V2(fundo, s, lerp(1130, 1170, k), lerp(640, 610, k), lerp(1.6, 1.78, k), 0, 0, 0.35), { vig: 1.5 });
  }

  // ================================================================ 30. "Jesus touched the man's ear and healed him." (Lucas 22:51)
  function scCura(t) {
    const { fundo, chao } = jardim(t, { arvores: [[-220, 850, 1.6, 1], [2160, 830, 1.6, 2]] });
    let s = chao + tochasFundo(t, -100, 800, 10, 0.46, { passo: 200 });
    const toca = E.inOut(prog(t, tTouched - 0.5, tTouched + 0.05)), cura = E.out(prog(t, tHealed - 0.1, tHealed + 0.5)), luz = pulso(t, tTouched, 1.7);
    const J3 = { x: 840, y: 1100, s: 1.05 }, M3 = { x: 1200, y: 1100, s: 1.05 };
    s += F({ ...J3, c: JESUS, t, noShadow: true, bob: resp(t, 1) * 2, face: { look: [0.8, -0.1], blink: piscar(t, 1.1), curve: 0.08, lid: 0.15, mw: 20, brow: [[-0.15, 0.25], [-0.15, 0.25]] },
      armR: { to: L2([104, -140], [228, -396], toca), hand: 'open' }, armL: { to: [-100, -140] } });
    const w = lerp(0.35, 0.75, cura), bw = [[lerp(-0.6, -0.1, cura), lerp(0.55, 0.8, cura)], [lerp(-0.6, -0.1, cura), lerp(0.55, 0.8, cura)]];
    s += F({ ...M3, c: SERVO, t, flip: true, noShadow: true, bob: resp(t, 3) * 2, tilt: lerp(6, 0, cura), lean: lerp(4, -3, cura),
      face: { look: [lerp(-0.2, 0.75, cura), lerp(0.1, -0.05, cura)], blink: 0, wide: w, brow: bw, curve: lerp(-0.45, 0.05, cura), mouth: cura > 0.5 ? 'o' : null, open: 0.25 * cura, mw: 22 },
      armR: { to: L2([96, -418], [140, -230], toca), hand: 'open' }, armL: { to: L2([-100, -150], [-140, -200], cura), hand: 'open' } });
    s += tinta(NOITE, 0.45) + calor(500, 620, 900, 0.5) + calor(1000, 600, 420, 0.22);
    const ox = M3.x - 100 * M3.s, oy = M3.y - 398 * M3.s;
    if (luz > 0.01) s += luar(ox, oy, 300, 0.9 * luz) + `<g style="mix-blend-mode:screen">${brilho(ox, oy, 200, 0.7 * luz, 'jzGlowW')}</g>` + OP(luz, ciscos(t, ox - 120, oy - 160, 240, 260, 9, 30, '#FFF6D0'));
    const k = E.inOut(prog(t, T.cura, T.um));
    return O3(V2(fundo, s, lerp(1000, 1060, k), lerp(560, 520, k), lerp(1.15, 1.38, k), 0, 0, 0.35), { vig: 1.45 });
  }

  // ================================================================ 31. "He healed one of the men who had come to arrest him."
  // O servo de perto, espantado, a mão na orelha curada, olhando para Jesus (fora do quadro); em "who had come" a câmera
  // abre e mostra, atrás dele, os guardas com as tochas e os porretes.
  function scUm(t) {
    const { fundo, chao } = jardim(t, { arvores: [[-260, 850, 1.6, 1], [2200, 830, 1.6, 2]] });
    let s = chao + tochasFundo(t, -300, 800, 14, 0.5, { passo: 175 });
    [[280, 1010, 0, -62], [610, 990, 1, -50], [1580, 995, 2, -58], [1870, 1015, 3, -66]].forEach(([x, y, i, a], j) => {
      s += F({ x, y, s: 0.86, c: GUARDA(i), t, noShadow: true, flip: x > 960, bob: resp(t, j) * 2, face: { look: [x > 960 ? 0.6 : 0.7, 0], blink: piscar(t, j + 3), brow: [[0.55, 0.1], [0.55, 0.1]], curve: -0.3 },
        armR: { to: [150, -300], hand: 'fist', prop: j % 2 ? porrete(a) : espada(a) }, armL: { to: [-100, -140] } });
    });
    s += tinta(NOITE, 0.45) + calor(960, 640, 1300, 0.5);
    s += F({ x: 1150, y: 1300, s: 1.5, c: SERVO, t, noShadow: true, bob: resp(t, 3) * 3, tilt: -3,
      face: { look: [-0.85, -0.05], blink: piscar(t, 4.1), wide: 0.55, brow: [[-0.15, 0.7], [-0.15, 0.7]], curve: 0, mouth: 'o', open: 0.12, mw: 22 },
      armL: { to: [-96, -412], hand: 'open' }, armR: { to: [104, -150] } }) + tinta('#6A74A8', 0.22) + calor(900, 600, 600, 0.35);
    const ab = E.inOut(prog(t, tWho - 0.25, T.manha - 0.2));
    return O3(V2(fundo, s, lerp(1110, 960, ab), lerp(650, 560, ab), zl(ab, 1.5, 1.0) + 0.03 * prog(t, T.um, tWho), 0, 0, 0.35), { vig: 1.45 });
  }

  // ================================================================ 32. "By morning, Jesus was standing before Pilate, the Roman governor."
  // O Pretório no amanhecer; a câmera desce do céu e mostra Jesus amarrado, de pé no estrado, diante de Pilatos
  const EJ3 = { x: 800, y: PRET.ESTRADO, s: 0.56 }, EP3 = { x: 1120, y: PRET.ESTRADO, s: 0.56 };
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  function scManha(t) {
    let s = pretorioFora(t, { hora: 'manha' }) + passaros(t, 4, 40, 7, '#5A3A30');
    // os chefes dos sacerdotes no pé da escada (João 18:28)
    [[330, 905, 0], [500, 915, 1], [1720, 910, 2]].forEach(([x, y, i], j) => { s += F({ x, y, s: 0.62, c: SACERDOTE(i), t, flip: x > 960, face: { look: [x > 960 ? 0.5 : -0.5, -0.7], blink: piscar(t, j + 0.6), brow: [[0.55, 0.1], [0.55, 0.1]], curve: -0.3 } }); });
    const olha = E.inOut(prog(t, tPilate - 0.3, tPilate + 0.3));
    s += F({ x: EJ3.x - 190, y: PRET.ESTRADO, s: 0.56, c: SOLDADO(0), t, face: { look: [0.6, 0], blink: piscar(t, 2) }, armR: { to: [128, -200], hand: 'fist' } }) + lanca(EJ3.x - 190, PRET.ESTRADO, 0.56 * 0.92, false);
    s += jesusPreso({ ...EJ3, t, face: { look: [0.75, 0.15], blink: piscar(t, 1.4), lid: 0.22, curve: 0.02, mw: 20 } }).tudo;
    s += F({ ...EP3, c: PILATOS, t, flip: true, face: { look: [lerp(0.2, 0.8, olha), lerp(0.4, 0.15, olha)], blink: piscar(t, 0.3), brow: [[0.15, 0.1], [0.15, 0.1]], curve: -0.15, mw: 22 },
      armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    const k = E.inOut(prog(t, T.manha, tPilate + 0.2)), g = E.inOut(prog(t, tGov - 0.3, T.tres));
    const cx = lerp(lerp(1180, 960, k), 1040, g), cy = lerp(lerp(150, 470, k), 440, g), z = lerp(zl(k, 1.45, 1.28), 1.6, g);
    return out(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ================================================================ 33. "Three times Pilate said he found no basis for a charge against him."
  // De frente, sobre as cabeças da praça: Pilatos abre as mãos ("nada aqui") e fala, três vezes; a cada vez a câmera
  // chega mais perto, com um empurrão seco e o tambor.
  const EP33 = { x: 1010, y: PRET.ESTRADO, s: 0.62 }, EJ33 = { x: 740, y: PRET.ESTRADO, s: 0.58 };
  function cabecas(t, o = {}) {
    let s = ''; const R = rng(o.seed || 61);
    for (let i = 0; i < 11; i++) { const x = -120 + i * 205 + (R() - 0.5) * 60, k = 1.35 + R() * 0.35, b = (o.bracos || 0) * (0.5 + 0.5 * Math.sin(t * 6 + i * 1.7)); s += figP(x, 1160 + R() * 70, k, POVO(i), t, { sil: '#1E1614', bracos: b }); }
    return s;
  }
  function scTres(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    s += jesusPreso({ ...EJ33, t, face: { look: [0.4, 0.4], blink: piscar(t, 1.4), lid: 0.25, curve: 0.02, mw: 20 } }).tudo;
    // o gesto de cada vez: as mãos saem da frente do peito e abrem para os lados, com a cabeça negando
    const ab = BATE.reduce((m, b) => Math.max(m, E.out(prog(t, b - 0.12, b + 0.18)) * (1 - E.inOut(prog(t, b + 0.62, b + 1.0)))), 0);
    const nega = BATE.reduce((m, b) => m + Math.sin((t - b) * 14) * 3 * pulso(t, b, 0.6), 0);
    const v = BATE.reduce((m, b) => Math.max(m, falaEntre(t, b - 0.05, b + 0.6)), 0);
    s += F({ ...EP33, c: PILATOS, t, tilt: nega, hx: nega * 0.6,
      face: { look: [0, 0.35], blink: piscar(t, 0.3), open: v * 0.85, mw: 22, curve: -0.2, brow: [[-0.2, 0.4 + 0.2 * ab], [-0.2, 0.4 + 0.2 * ab]] },
      armL: { to: L2([-40, -206], [-160, -262], ab), hand: 'open', front: ab < 0.3 }, armR: { to: L2([44, -210], [166, -258], ab), hand: 'open', front: ab < 0.3 } });
    const nB = BATE.filter((b) => t >= b - 0.06).length, zz = [1.25, 1.5, 1.8, 2.15];
    const z0 = nB === 0 ? zz[0] : lerp(zz[nB - 1], zz[nB], EZ.snap(prog(t, BATE[nB - 1] - 0.06, BATE[nB - 1] + 0.12)));
    const z = z0 + 0.03 * prog(t, nB ? BATE[nB - 1] : T.tres, nB < 3 ? BATE[nB] : T.multi);
    const cy = lerp(520, 432, (z - 1.25) / 0.9), cx = lerp(930, EP33.x, (z - 1.25) / 0.9);
    const [sx, sy] = nB ? tremor(t, BATE[nB - 1], 7, 0.25) : [0, 0];
    return out(olhar(s, cx, cy, z, sx, sy) + cabecas(t, { seed: 63 }), { vig: 1.15 });
  }

  // ================================================================ 34. "Even so, the crowd asked for Barabbas."
  // A multidão de frente (o que Pilatos vê do estrado), gritando, os braços erguidos; dois sacerdotes na frente
  function multidaoGrita(t, k) {
    const id = 'b3Mf' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CBDEA"/><stop offset="0.7" stop-color="#D2E4F2"/><stop offset="1" stop-color="#EEE6D6"/></linearGradient><rect x="-800" y="-600" width="3600" height="1400" fill="url(#${id})"/>`;
    s += cloud(((400 + t * 6) % 3000) - 500, 120, 0.8, '#FFFFFF', '#E3E7EE') + cidadeFora(false);
    s += `<rect x="-800" y="690" width="3600" height="900" fill="#D9C4A0"/>`;
    s += multidao(t, { x0: -560, x1: 2480, y0: 740, y1: 1060, fileiras: 5, n: 15, s0: 0.42, s1: 0.92, c: (i) => POVO(i), seed: 12,
      bracos: (i, tt) => k * (0.65 + 0.35 * Math.sin(tt * 8 + i * 1.3)), pula: 10 * k, boca: (i, tt) => k * (0.55 + 0.45 * Math.abs(Math.sin(tt * 9 + i))) });
    [[520, 1170, 0, false], [1400, 1180, 1, true]].forEach(([x, y, i, fl], j) => {
      const g = Math.abs(Math.sin(t * 7.5 + j * 1.9));
      s += F({ x, y, s: 1.0, c: SACERDOTE(i), t, flip: fl, bob: -10 * g * k, tilt: 4 * Math.sin(t * 7 + j),
        face: { blink: 0, brow: [[0.85, 0.3], [0.85, 0.3]], curve: -0.35, open: clamp(0.55 + 0.4 * Math.abs(Math.sin(t * 9 + j))) * k, mw: 30, look: [0.1, -0.2] },
        armL: { to: [lerp(-112, -170, k), lerp(-150, -470 - 30 * g, k)], hand: 'fist' }, armR: { to: [lerp(112, 170, k), lerp(-150, -470 - 30 * g, k)], hand: 'fist' } });
    });
    return s;
  }
  function scMulti(t) {
    const sobe = E.out(prog(t, T.multi - 0.05, tAsked + 0.1)), k = lerp(0.45, 1, sobe);
    const w = multidaoGrita(t, k);
    const soco = empurra(t, tBarr, 0.1, 0.7);
    const amp = 9 * k, sx = Math.sin(t * 47) * amp + tremor(t, tBarr + 0.05, 16, 0.35)[0], sy = Math.cos(t * 39) * amp * 0.7;
    return out(olhar(w, 960, 580, lerp(1.2, 1.36, E.inOut(prog(t, T.multi, T.solto))) + soco, sx, sy), { vig: 1.2 });
  }

  // ================================================================ 35. "A bandit was set free. An innocent man was condemned."
  // Dois planos espelhados no estrado: Barrabás à esquerda, a corda cai dos pulsos e ele ergue os braços, a câmera
  // sobe na luz; Jesus à direita, amarrado, o soldado põe a mão no ombro dele, a luz esfria e a câmera desce.
  const PB35 = { x: 760, y: PRET.ESTRADO, s: 0.62 }, PJ35 = { x: 1160, y: PRET.ESTRADO, s: 0.62 };
  // a corda caindo (três voltas que caem até o piso do estrado e somem)
  function cordaCai(P, u) {
    if (u >= 1) return '';
    const cx = P.x, cy = P.y - 170 * P.s + (P.y - 6 - (P.y - 170 * P.s)) * u * u, r = (k) => 38 * P.s * k;
    let g = '';
    [-9, 3, 15].forEach((dy, i) => { const yy = cy + dy * P.s * (1 - 0.6 * u), rot = (i - 1) * 14 * u; g += `<g transform="rotate(${f1(rot)} ${f1(cx)} ${f1(yy)})"><path d="M ${f1(cx - r(1))} ${f1(yy - 6 * P.s)} Q ${f1(cx)} ${f1(yy + 10 * P.s)} ${f1(cx + r(1))} ${f1(yy - 6 * P.s)}" fill="none" stroke="${OL}" stroke-width="${f1(12 * P.s)}" stroke-linecap="round"/><path d="M ${f1(cx - r(1))} ${f1(yy - 6 * P.s)} Q ${f1(cx)} ${f1(yy + 10 * P.s)} ${f1(cx + r(1))} ${f1(yy - 6 * P.s)}" fill="none" stroke="#C9A06A" stroke-width="${f1(5.5 * P.s)}" stroke-linecap="round"/></g>`; });
    return OP(1 - prog(u, 0.85, 1), g);
  }
  const cordaNoChao = (P, op) => OP(op, `<path d="M ${f1(P.x - 60 * P.s)} ${f1(P.y - 4)} q ${f1(30 * P.s)} ${f1(-14 * P.s)} ${f1(60 * P.s)} 0 t ${f1(60 * P.s)} 0" fill="none" stroke="${OL}" stroke-width="${f1(12 * P.s)}" stroke-linecap="round"/><path d="M ${f1(P.x - 60 * P.s)} ${f1(P.y - 4)} q ${f1(30 * P.s)} ${f1(-14 * P.s)} ${f1(60 * P.s)} 0 t ${f1(60 * P.s)} 0" fill="none" stroke="#C9A06A" stroke-width="${f1(5.5 * P.s)}" stroke-linecap="round"/>`);
  function scSolto(t) {
    let s = pretorioFora(t, { hora: 'dia' });
    const solta = prog(t, tSet - 0.05, tSet + 0.45), ergue = E.inOut(prog(t, tFree - 0.25, tFree + 0.35));
    s += F({ x: 560, y: PRET.ESTRADO, s: 0.6, c: SOLDADO(1), t, face: { look: [0.7, 0.2], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }) + lanca(560, PRET.ESTRADO, 0.6 * 0.92, false);
    const rosto = { blink: piscar(t, 2.2), brow: [[lerp(0.8, 0.1, ergue), 0.05 + 0.3 * ergue], [lerp(0.55, 0.1, ergue), 0.2 + 0.2 * ergue]], lid: lerp(0.32, 0, ergue), smirk: lerp(0.55, 0, ergue), curve: lerp(-0.1, 0.85, ergue), mw: lerp(22, 28, ergue), open: 0.3 * ergue, look: [lerp(-0.3, 0.4, solta), lerp(0.55, -0.3, ergue)] };
    if (t < tSet - 0.05) s += jesusPreso({ ...PB35, c: BARRABAS, t, face: rosto }).tudo;
    else {
      const br = Math.sin(t * 12) * 8 * ergue;
      const maoL = kf2(t, [[tSet, [-16, -170]], [tSet + 0.35, [-70, -150]], [tFree - 0.25, [-90, -150]], [tFree, [-176, -240]], [tFree + 0.35, [-150 + br, -420]]]);
      const maoR = kf2(t, [[tSet, [16, -168]], [tSet + 0.35, [72, -150]], [tFree - 0.25, [92, -150]], [tFree, [178, -240]], [tFree + 0.35, [150 - br, -420]]]);
      s += F({ ...PB35, c: BARRABAS, t, bob: -4 * ergue * Math.abs(Math.sin(t * 9)), face: rosto, armL: { to: maoL, hand: 'fist' }, armR: { to: maoR, hand: 'fist' } });
      s += cordaCai(PB35, solta) + cordaNoChao(PB35, prog(solta, 0.85, 1));
    }
    s += tinta('#FFE7B8', 0.15 * ergue);
    const k = E.inOut(prog(t, T.solto, T.conden));
    return out(olhar(s, lerp(740, 760, k), lerp(450, 400, k), lerp(1.72, 1.95, k) + empurra(t, tFree, 0.05)), { vig: 1.15 });
  }
  function scConden(t) {
    let s = pretorioFora(t, { hora: 'dia' });
    const pega = E.inOut(prog(t, tCond - 0.3, tCond + 0.15)), frio = E.inOut(prog(t, tCond - 0.1, T.lava));
    s += jesusPreso({ ...PJ35, t, face: { look: [-0.25, lerp(0.35, 0.6, frio)], blink: piscar(t, 1.6), lid: lerp(0.22, 0.4, frio), curve: 0, mw: 20, brow: [[-0.15, 0.15], [-0.15, 0.15]] }, lean: -1.5 * pega }).tudo;
    // o soldado chega por trás, à direita, e põe a mão no ombro dele
    const S = { x: 1330, y: PRET.ESTRADO, s: 0.62 };
    s += F({ ...S, c: SOLDADO(0), t, flip: true, lean: -3 * pega, face: { look: [0.75, 0.15], blink: piscar(t, 0.8), brow: [[0.4, 0], [0.4, 0]], curve: -0.25 },
      armR: { to: kf2(t, [[tCond - 0.3, [110, -150]], [tCond - 0.05, [170, -230]], [tCond + 0.15, [196, -268], EZ.over]]), hand: 'fist' }, armL: { to: [-110, -150], hand: 'fist' } }) + lanca(S.x, S.y, 0.62 * 0.92, true);
    s += tinta('#6A7AA8', 0.35 * frio);
    const k = E.inOut(prog(t, T.conden, T.lava));
    return out(olhar(s, lerp(1180, 1160, k), lerp(400, 450, k), lerp(1.72, 1.95, k) + empurra(t, tCond, 0.05)), { vig: 1.15 + 0.3 * frio });
  }

  // ================================================================ 36. Pilate washed his hands before the crowd and said, "I am innocent of this man's blood."
  // As mãos na água, de perto; em "before the crowd" a câmera abre e mostra a multidão embaixo; em "said" as mãos
  // saem molhadas, ele fala, e a câmera aproxima em "innocent".
  const PB = { x: 930, y: PRET.ESTRADO, s: 0.62 };
  const praca = (t, br = 0.2) => multidao(t, { x0: 200, x1: 1700, y0: 960, y1: 1110, fileiras: 2, n: 9, s0: 0.8, s1: 0.95, c: POVO, seed: 77, sil: '#2A2026', silFileiras: 2, bracos: br, pula: 4, olhar: 0 });
  function scLava(t) {
    let s = pretorioFora(t, { hora: 'dia' }) + praca(t);
    const ent = E.out(prog(t, tWashed - 0.05, tWashed + 0.3)), mL = lavaL(t, ent), mR = lavaR(t, ent);
    s += pilatosBacia(t, PB, { maoL: [lerp(-56, mL[0], ent), lerp(-158, mL[1], ent)], maoR: [lerp(66, mR[0], ent), lerp(-156, mR[1], ent)], agito: 0.3 + 0.7 * ent,
      face: { look: [0.1, 0.92], lid: 0.32, blink: piscar(t, 0.4), curve: -0.45, mw: 23, brow: [[-0.5, 0.4], [-0.5, 0.4]] }, tilt: 5, lean: 1.5, bob: Math.sin(t * 2.2) * 1.5 + Math.sin(t * 8.2) * 1.2 * ent });
    const ab = E.inOut(prog(t, pw(36, 'before') - 0.1, tCrowd36 + 0.4));
    return out(olhar(s, lerp(945, 950, ab), lerp(500, 640, ab), zl(ab, 3.3, 1.55)), { vig: 1.2 });
  }
  function scDiz(t) {
    let s = pretorioFora(t, { hora: 'dia' }) + praca(t, 0.15);
    const t0 = tSaid - 0.15, bL = lavaL(t, 1), bR = lavaR(t, 1);
    const maoL = t < t0 ? bL : kf2(t, [[t0, bL], [t0 + 0.14, [bL[0], bL[1] + 9]], [t0 + 0.55, MAO.mostraL, EZ.over], [tInoc - 0.06, MAO.mostraL], [tInoc + 0.14, MAO.acentoL, EZ.over], [tBlood, MAO.mostraL]]);
    const maoR = t < t0 + 0.04 ? bR : kf2(t, [[t0 + 0.04, bR], [t0 + 0.18, [bR[0], bR[1] + 9]], [t0 + 0.59, MAO.mostraR, EZ.over], [tInoc - 0.06, MAO.mostraR], [tInoc + 0.14, MAO.acentoR, EZ.over], [tBlood, MAO.mostraR]]);
    const mostra = kf(t, [[t0, 0], [t0 + 0.5, 1]]), voz = falaEntre(t, tI, fim(36));
    const nega = Math.sin((t - tI) * 8.5) * 2 * prog(t, tI, tI + 0.3) * (1 - prog(t, tBlood - 0.2, tBlood + 0.2));
    const face = { look: [0, lerp(0.6, 0.1, mostra)], blink: piscar(t, 0.4), open: voz * 0.75, mouth: voz > 0.2 ? 'o' : null, curve: -0.4, mw: 24,
      brow: [[-0.55 - 0.1 * mostra, 0.4 + 0.3 * mostra], [-0.55 - 0.1 * mostra, 0.4 + 0.3 * mostra]] };
    s += pilatosBacia(t, PB, { maoL, maoR, face, agito: 1 - mostra, pingam: mostra, tilt: 4 - 7 * mostra + nega, hx: nega * 0.8, lean: -2 * mostra, bob: Math.sin(t * 2.2) * 2 });
    const perto = E.inOut(prog(t, tInoc - 0.4, tInoc + 0.2));
    const z = lerp(1.9, 2.3, E.inOut(prog(t, T.diz, tI))) + 0.45 * perto + 0.03 * prog(t, tInoc, T.fim);
    return out(olhar(s, 945, lerp(lerp(470, 440, E.inOut(prog(t, T.diz, tI))), 410, perto), z), { vig: 1.2 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: K0, b: T.ora, f: scNoite, ref: null, cut: true },
    { a: T.ora, b: T.suor, f: scOra, ref: [[seg(22), 'Luke 22:44']], cut: true },
    { a: T.suor, b: T.gota, f: scSuor, ref: null, cut: true },
    { a: T.gota, b: T.copo, f: scGota, ref: null, cut: true },
    { a: T.copo, b: T.fim24, f: scCopo, ref: [[seg(23), 'Matthew 26:39']], cut: true },
    { a: T.fim24, b: T.prisao, f: scVontade, ref: null, cut: true },
    { a: T.prisao, b: T.judas, f: scPrisao, ref: null, cut: true },
    { a: T.judas, b: T.sinal, f: scJudas, ref: [[seg(26), 'Matthew 26:47']], cut: true },
    { a: T.sinal, b: T.beijo, f: scSinal, ref: [[seg(27), 'Matthew 26:48-49']], cut: true },
    { a: T.beijo, b: T.pedro, f: scBeijo, ref: null, cut: true },
    { a: T.pedro, b: T.servo, f: scGolpe, ref: [[seg(29), 'John 18:10']], cut: true },
    { a: T.servo, b: T.cura, f: scServo, ref: null, cut: true },
    { a: T.cura, b: T.um, f: scCura, ref: [[seg(30), 'Luke 22:51']], cut: true },
    { a: T.um, b: T.manha, f: scUm, ref: null, cut: true },
    { a: T.manha, b: T.tres, f: scManha, ref: [[seg(32), 'Matthew 27:1-2']], cut: true },
    { a: T.tres, b: T.multi, f: scTres, ref: [[seg(33), 'John 18:38; 19:4, 6']], cut: true },
    { a: T.multi, b: T.solto, f: scMulti, ref: [[seg(34), 'Matthew 27:21']], cut: true },
    { a: T.solto, b: T.conden, f: scSolto, ref: [[seg(35), 'Luke 23:25']], cut: true },
    { a: T.conden, b: T.lava, f: scConden, ref: null, cut: true },
    { a: T.lava, b: T.diz, f: scLava, ref: [[seg(36), 'Matthew 27:24']], cut: true },
    { a: T.diz, b: K1, f: scDiz, ref: null, cut: true },
  ];

  // ================================================================ sons (o instante vem da animação)
  const som = [
    [K0, 'grilos', 0.32, T.prisao - K0], [K0, 'folhas', 0.16, T.copo - K0], [K0 + 0.1, 'sino_grave', 0.22],
    [tCai, 'gota', 0.3], [tCai + 0.45, 'gota', 0.26], [tChao + 0.2, 'gota', 0.3],
    [tVoce - 0.2, 'ceu_abre', 0.26],
    [T.prisao, 'tocha', 0.4, T.manha - T.prisao], [tArrest - 0.12, 'whoosh2', 0.4], [T.prisao + 0.2, 'passos_terra', 0.3, T.judas - T.prisao],
    [T.judas, 'passos_b', 0.42, tSwords - T.judas + 0.3], [T.judas, 'multidao', 0.24, T.beijo - T.judas], [tSwords - 0.1, 'espada', 0.45],
    [tKiss, 'whoosh2', 0.25], [tKiss + 0.05, 'coracao', 0.4],
    [tGreet - 0.6, 'passos_terra', 0.3], [tKissed + 0.05, 'pano', 0.3],
    [tDrew + 0.05, 'espada', 0.62], [tG - 0.12, 'whoosh2', 0.55], [tG + 0.05, 'baque', 0.5], [tG + 0.12, 'agarra', 0.45],
    [T.servo - 0.05, 'whoosh2', 0.25],
    [tTouched, 'ceu_abre', 0.3],
    [tWho - 0.25, 'whoosh2', 0.22],
    [T.manha, 'passaros', 0.32, T.tres - T.manha], [T.manha, 'brisa', 0.28, T.multi - T.manha], [T.manha + 0.1, 'sino_grave', 0.26],
    ...BATE.map((b) => [b - 0.06, 'tambor', 0.38]),
    [T.multi, 'clamor', 0.6, T.solto - T.multi + 0.4], [tBarr, 'tambor', 0.3],
    [tSet + 0.35, 'baque', 0.28], [tFree, 'clamor', 0.32, T.conden - tFree],
    [tCond - 0.05, 'agarra', 0.45], [tCond + 0.05, 'sino_grave', 0.3],
    [T.lava, 'multidao', 0.3, K1 - T.lava], [tWashed, 'entra_agua', 0.5], [tWashed + 0.05, 'lavar', 0.55, tSaid - tWashed],
    [tSaid - 0.05, 'sai_agua', 0.5], [tSaid + 0.6, 'gota', 0.4], [tSaid + 1.3, 'gota', 0.32], [tInoc + 0.1, 'sino_grave', 0.3],
  ];
  return { cenas, som };
})();
