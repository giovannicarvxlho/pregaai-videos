// Stories do PregaAI: "2027 não precisa ser igual" (o Mateus e o app). Vertical escrito do zero, boneco articulado do
// boneco-lib.js. Uma narração, duas saídas: o Reel inteiro e o mesmo vídeo cortado em 3 stories, um por parte.
// Roteiro v3 (2026-12-08): só o plano de leitura da Bíblia inteira; o gravador de culto vira um vídeo à parte.
// As telas do app são redesenhadas no traço, com o texto e a estrutura reais do app (conferidos no repo pregaai em
// 2026-12-08: StreakAquariumCard.tsx e o plano cronológico da DemoScreen.tsx). Nenhum número de resultado na tela.

const _CHUNKS = buildChunks(SEGS);
const wtp = (i, word) => { for (const c of _CHUNKS) if (c.seg === i) for (const x of c.words) if (x.w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase() === word.toLowerCase()) return x.t; throw new Error(`palavra não achada: ${i} ${word}`); };

// ====================================================================== personagens
const MATEUS = { skin: '#C68B59', hair: '#2A1E18', hairType: 'short', robe: '#2E6B9E', costume: 'moderno', tee: '#F1E9DC', jeans: '#2E3A52', shoe: '#2A2A2A' };

// ====================================================================== peças
const AZUL = C.b500, UI_INK = '#37352F', UI_MUT = '#9B9A97', UI_SURF = '#F1F1EF';
const txt = (x, y, s, size, cor, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${o.font || 'Geist'}" font-weight="${o.w || 700}" font-size="${size}" fill="${cor}" text-anchor="${o.anchor || 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.op != null ? ` opacity="${r3(o.op)}"` : ''}>${s}</text>`;

// Bíblia fechada, de lado (capa de couro, cruz dourada), com a fita marcadora saindo das primeiras páginas
function biblia(x, y, s, o = {}) {
  let g = `<rect x="-200" y="-56" width="400" height="56" rx="10" fill="#F3ECDD" ${stk(6)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-186" y1="${-46 + i * 9}" x2="186" y2="${-46 + i * 9}" stroke="#D8CFBF" stroke-width="3"/>`;
  g += `<path d="M -214 -66 L 214 -66 Q 224 -66 224 -56 L 224 -50 L -214 -50 Z" fill="#5A2A2A" ${stk(6)}/><rect x="-214" y="0" width="438" height="16" rx="6" fill="#5A2A2A" ${stk(6)}/>`;
  if (o.marcador) {
    // fita perto da capa: o marcador está no começo do livro
    const ty = o.fita ?? 1;
    g += `<path d="M -170 -6 L -176 ${f1(20 + 130 * ty)} L -158 ${f1(4 + 130 * ty)} L -140 ${f1(20 + 130 * ty)} L -146 -6 Z" fill="#B5484E" ${stk(5)}/>`;
  }
  if (o.poeira) { const r = rng(9); for (let i = 0; i < 26; i++) g += `<circle cx="${f1(-200 + r() * 420)}" cy="${f1(-70 - r() * 8)}" r="${f1(3 + r() * 4)}" fill="#BFB6A6" opacity="${r3(0.7 * o.poeira)}"/>`; }
  return G(x, y, s, g);
}
// Bíblia na mão: fechada (capa com cruz) ou aberta (páginas)
const bibliaMao = (aberta = 0, folha = 0) => (x, y) => {
  if (!aberta) return `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-62" y="-86" width="124" height="172" rx="10" fill="#5A2A2A" ${stk(5)}/><path d="M 0 -50 L 0 40 M -30 -18 L 30 -18" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/></g>`;
  let g = `<g transform="translate(${f1(x - 10)} ${f1(y - 50)})"><path d="M -150 -70 Q -76 -90 0 -66 Q 76 -90 150 -70 L 150 60 Q 76 40 0 64 Q -76 40 -150 60 Z" fill="#5A2A2A" ${stk(5)}/>`;
  g += `<path d="M -140 -64 Q -70 -82 0 -60 L 0 56 Q -70 34 -140 52 Z" fill="#FBF7EE" ${stk(4)}/><path d="M 140 -64 Q 70 -82 0 -60 L 0 56 Q 70 34 140 52 Z" fill="#FBF7EE" ${stk(4)}/>`;
  for (let i = 0; i < 5; i++) g += `<line x1="-120" y1="${-40 + i * 18}" x2="-20" y2="${-34 + i * 18}" stroke="#C9C2B6" stroke-width="4"/><line x1="20" y1="${-34 + i * 18}" x2="120" y2="${-40 + i * 18}" stroke="#C9C2B6" stroke-width="4"/>`;
  if (folha > 0 && folha < 1) { const k = Math.cos(folha * Math.PI); g += `<path d="M 0 -60 Q ${f1(70 * k)} ${f1(-80 + 10 * Math.abs(k))} ${f1(140 * k)} -64 L ${f1(140 * k)} 52 Q ${f1(70 * k)} 34 0 56 Z" fill="#FFFFFF" ${stk(4)}/>`; }
  return g + '</g>';
};
// celular pequeno na mão (tela clara com o peixe da marca)
const celMao = (gravando = 0) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y - 70)}) rotate(-6)"><rect x="-58" y="-104" width="116" height="208" rx="20" fill="#1E1E24" ${stk(5)}/><rect x="-48" y="-92" width="96" height="184" rx="12" fill="#FFFFFF"/>` +
  (gravando ? `<circle cx="0" cy="10" r="${f1(26 + 4 * Math.sin(gravando * 9))}" fill="#E5484D"/>` : `<g transform="translate(-34 -60) scale(0.17)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + [0, 1, 2].map((i) => `<rect x="-34" y="${-6 + i * 24}" width="${i === 1 ? 50 : 68}" height="10" rx="5" fill="#D9D8D4"/>`).join('')) + '</g>';
const caneca = (x, y) => `<g transform="translate(${f1(x)} ${f1(y - 40)})"><rect x="-38" y="-46" width="76" height="92" rx="12" fill="#FFFFFF" ${stk(5)}/><path d="M 36 -24 q 34 0 34 22 q 0 22 -34 22" fill="none" ${stk(14)}/><path d="M 36 -24 q 34 0 34 22 q 0 22 -34 22" fill="none" stroke="#FFFFFF" stroke-width="6"/><rect x="-30" y="-36" width="60" height="12" rx="6" fill="#7A4A2E"/></g>`;

// calendário de parede: faixa vermelha com o mês, número grande; virar = a folha sobe e some
function calendario(x, y, s, mes, num, o = {}) {
  let g = `<rect x="-150" y="-10" width="300" height="300" rx="16" fill="#FFFFFF" ${stk(6)}/><rect x="-150" y="-10" width="300" height="84" rx="16" fill="#E5484D" ${stk(6)}/><rect x="-147" y="50" width="294" height="22" fill="#E5484D"/>`;
  g += `<circle cx="-80" cy="-10" r="10" fill="${OL}"/><circle cx="80" cy="-10" r="10" fill="${OL}"/>`;
  g += txt(0, 50, mes, 46, '#FFFFFF', { anchor: 'middle', w: 800 }) + txt(0, 232, num, o.numSize || 150, UI_INK, { anchor: 'middle', w: 800 });
  return G(x, y, s, g, o.rot || 0);
}
// folha que vira para cima
const folhaVira = (x, y, s, p, mes, num) => (p <= 0 || p >= 1 ? '' : G(x, y, s, `<g transform="scale(1 ${r3(Math.cos(p * Math.PI / 2))})" opacity="${r3(1 - p * 0.6)}">${calendario(0, 0, 1, mes, num)}</g>`));

// quarto à noite (janela com fogos) / de manhã
function quarto(t, o = {}) {
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="${o.dia ? '#E9DCC6' : '#3B3A52'}"/>`;
  const jx = o.janX ?? 640, jy = o.janY ?? 300;
  s += `<rect x="${jx}" y="${jy}" width="340" height="420" rx="16" fill="${o.dia ? '#BFE0F7' : '#141526'}" ${stk(8)}/>`;
  s += `<clipPath id="stJan${o.id || ''}"><rect x="${jx}" y="${jy}" width="340" height="420" rx="16"/></clipPath><g clip-path="url(#stJan${o.id || ''})">`;
  if (o.dia) s += `<circle cx="${jx + 250}" cy="${jy + 330}" r="70" fill="#FFE3A3"/><circle cx="${jx + 250}" cy="${jy + 330}" r="160" fill="url(#jzGlow)" opacity="0.6"/>`;
  else { s += stars(t, 26, 3, jy + 420, 0.8); if (o.fogos) s += fogos(t, jx + 170, jy + 180, o.fogos); }
  s += `</g><line x1="${jx + 170}" y1="${jy}" x2="${jx + 170}" y2="${jy + 420}" ${stk(7)}/><line x1="${jx}" y1="${jy + 210}" x2="${jx + 340}" y2="${jy + 210}" ${stk(7)}/>`;
  s += `<rect x="-300" y="1180" width="1700" height="900" fill="${o.dia ? '#B9946E' : '#4A3F52'}"/><line x1="-300" y1="1180" x2="1400" y2="1180" ${stk(7)}/>`;
  return s;
}
// fogos de artifício: estouros em laço
function fogos(t, cx, cy, k = 1) {
  let g = '';
  [[0, -80, -60, '#FFD27A'], [0.7, 90, -10, '#6FB1FC'], [1.4, -20, 60, '#F07A6E']].forEach(([fase, dx, dy, cor], i) => {
    const p = ((t * 0.7 + fase) % 2.1) / 1.4; if (p > 1) return;
    const r = 30 + 110 * E.out(p), op = (1 - p) * k;
    for (let j = 0; j < 12; j++) { const a = (j / 12) * Math.PI * 2; g += `<line x1="${f1(cx + dx + Math.cos(a) * r * 0.55)}" y1="${f1(cy + dy + Math.sin(a) * r * 0.55)}" x2="${f1(cx + dx + Math.cos(a) * r)}" y2="${f1(cy + dy + Math.sin(a) * r)}" stroke="${cor}" stroke-width="7" stroke-linecap="round" opacity="${r3(op)}"/>`; }
  });
  return g;
}
const mesa = (x, y, w = 760) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="40" rx="10" fill="#8A6440" ${stk(7)}/><rect x="${x - w / 2 + 40}" y="${y + 40}" width="30" height="${1960 - y}" fill="#6B4A33" ${stk(6)}/><rect x="${x + w / 2 - 70}" y="${y + 40}" width="30" height="${1960 - y}" fill="#6B4A33" ${stk(6)}/>`;
// balão de pensamento
function balao(x, y, s, inner, p = 1) {
  if (p <= 0) return '';
  let g = `<circle cx="-150" cy="190" r="16" fill="#FFFFFF" ${stk(5)}/><circle cx="-110" cy="140" r="26" fill="#FFFFFF" ${stk(5)}/>`;
  g += `<path d="M -150 40 C -230 40 -230 -80 -150 -80 C -140 -160 -20 -170 10 -110 C 60 -170 190 -150 180 -60 C 260 -40 240 90 160 80 C 130 140 -10 140 -30 90 C -80 130 -170 110 -150 40 Z" fill="#FFFFFF" ${stk(6)}/>`;
  return G(x, y, s * E.back(clamp(p)), g + inner);
}
const interrogacao = (x, y, s, p) => (p <= 0 ? '' : G(x, y, s * E.back(clamp(p)), `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="150" fill="${AZUL}" stroke="${OL}" stroke-width="8" paint-order="stroke">?</text>`));
// selo numerado (A primeira / A segunda)
const selo = (x, y, n, p) => (p <= 0 ? '' : G(x, y, E.back(clamp(p)), `<circle r="78" fill="${AZUL}" ${stk(8)}/><text x="0" y="40" text-anchor="middle" font-family="Gasoek One" font-size="116" fill="#FFFFFF">${n}</text>`));

// ====================================================================== o celular grande e as telas do app
// Tela em coordenadas próprias: 0..520 × 0..1080, fundo branco do app.
function celularGrande(cx, cy, sc, tela, o = {}) {
  const id = 'stTela' + (UID++);
  let g = `<rect x="0" y="0" width="560" height="1120" rx="70" fill="#1E1E24" ${stk(8)}/><rect x="20" y="20" width="520" height="1080" rx="52" fill="#FFFFFF"/>`;
  g += `<clipPath id="${id}"><rect x="20" y="20" width="520" height="1080" rx="52"/></clipPath><g clip-path="url(#${id})"><g transform="translate(20 20)">${tela}</g></g>`;
  g += `<rect x="210" y="34" width="140" height="34" rx="17" fill="#1E1E24"/>`;
  return `<g transform="translate(${f1(cx - 280 * sc)} ${f1(cy - 560 * sc)}) rotate(${f1(o.rot || 0)} 280 560) scale(${r3(sc)})">${g}</g>`;
}
const barraApp = (titulo) => `<rect x="0" y="0" width="520" height="150" fill="#FFFFFF"/><g transform="translate(34 86) scale(0.16)">${fishGlyph(AZUL, '#FFFFFF')}</g>` + txt(104, 126, titulo, 42, UI_INK, { w: 800 }) + `<line x1="0" y1="150" x2="520" y2="150" stroke="#EDECE9" stroke-width="3"/>`;
// bolha de conversa (app à esquerda, cinza; pessoa à direita, azul)
function bolha(y, linhas, lado, p, fs = 42) {
  if (p <= 0) return '';
  const w = 440, h = 36 + linhas.length * (fs + 14), x = lado === 'eu' ? 520 - 30 - w : 30, a = E.out(clamp(p));
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${lado === 'eu' ? AZUL : UI_SURF}"/>`;
  linhas.forEach((l, i) => { g += txt(x + 30, y + 24 + fs + i * (fs + 14), l, fs, lado === 'eu' ? '#FFFFFF' : UI_INK, { w: 600 }); });
  return `<g opacity="${r3(a)}" transform="translate(0 ${f1((1 - a) * 30)})">${g}</g>`;
}
const digitando = (t, y) => `<rect x="30" y="${y}" width="120" height="64" rx="26" fill="${UI_SURF}"/>` + [0, 1, 2].map((i) => `<circle cx="${62 + i * 28}" cy="${y + 32}" r="9" fill="${UI_MUT}" opacity="${r3(0.4 + 0.6 * Math.max(0, Math.sin(t * 9 - i)))}"/>`).join('');
function telaConversa(t, t0, tEu, tPlano) {
  let s = barraApp('PregaAI');
  s += bolha(200, ['Quanto tempo você', 'tem por dia?'], 'app', prog(t, t0, t0 + 0.35));
  s += bolha(400, ['15 minutos por dia.', 'Quero ler a Bíblia', 'inteira no ano.'], 'eu', prog(t, tEu, tEu + 0.35), 38);
  if (t > tEu + 0.4 && t < tPlano - 0.1) s += digitando(t, 640);
  return s;
}
// plano: lista de dias com o que ler, como no app (o plano da demo do app: 365 dias, pouco mais de 3 capítulos por dia)
function telaPlano(t, t0, t3) {
  let s = barraApp('Meu plano');
  s += txt(34, 214, '365 dias · 15 min por dia', 34, UI_MUT, { w: 600 });
  s += `<rect x="34" y="240" width="452" height="14" rx="7" fill="${UI_SURF}"/><rect x="34" y="240" width="${f1(452 * 0.02 * E.out(prog(t, t0 + 1.2, t0 + 2)))}" height="14" rx="7" fill="${AZUL}"/>`;
  const dias = [['Dia 1', 'Gênesis 1 a 3', 'hoje'], ['Dia 2', 'Gênesis 4 a 6', ''], ['Dia 3', 'Gênesis 7 a 9', ''], ['Dia 4', 'Gênesis 10 a 12', ''], ['Dia 5', 'Gênesis 13 a 15', '']];
  const real = pop(t, t3, 0.5);
  dias.forEach(([d, l, st], i) => {
    const p = E.out(prog(t, t0 + 0.15 + i * 0.12, t0 + 0.5 + i * 0.12)), y = 290 + i * 150;
    let g = `<rect x="34" y="${y}" width="452" height="130" rx="18" fill="${i === 0 ? '#EAF3FD' : UI_SURF}" ${i === 0 ? `stroke="${AZUL}" stroke-width="${f1(4 + 4 * real)}"` : ''}/>`;
    g += txt(64, y + 50, d, 32, i === 0 ? AZUL : UI_MUT, { w: 700 }) + txt(64, y + 104, l, 44, UI_INK, { w: 800 });
    if (st) g += `<rect x="352" y="${y + 36}" width="104" height="44" rx="22" fill="${AZUL}"/>` + txt(404, y + 68, 'Hoje', 30, '#FFFFFF', { anchor: 'middle' });
    s += `<g opacity="${r3(p)}" transform="translate(${f1((1 - p) * 60)} 0)">${g}</g>`;
  });
  s += txt(260, 1048, 'Bíblia inteira em um ano', 32, UI_MUT, { anchor: 'middle', w: 600 });
  return s;
}
// aquário da ofensiva: água com ondas, peixes que aparecem um a um, bolinhas da semana e a frase do app
function peixe(x, y, s, cor, flip, t, i) {
  const w = Math.sin(t * 6 + i) * 8;
  return G(x, y + Math.sin(t * 1.7 + i) * 6, s, `<path d="M -44 0 L -74 ${f1(-26 + w)} L -74 ${f1(26 + w)} Z" fill="${shade(cor, 0.85)}" ${stk(4)}/><ellipse cx="0" cy="0" rx="50" ry="30" fill="${cor}" ${stk(4)}/><circle cx="26" cy="-6" r="6" fill="${C.d1}"/>`, 0, flip ? -s : null) ;
}
const COR_PEIXE = ['#F2A65A', '#6FB1FC', '#F07A6E', '#F9D779', '#76C382', '#E3858F', '#AAD1FF'];
function aquario(t, n, o = {}) {
  // card 452 × 560, em (34, y0)
  const y0 = o.y0 ?? 200, wv = (k) => { let d = `M 0 ${110 + Math.sin(t * 2 + k) * 6}`; for (let x = 0; x <= 452; x += 26) d += ` L ${x} ${f1(110 + Math.sin(t * 2.4 + x / 40 + k) * 9)}`; return d + ' L 452 560 L 0 560 Z'; };
  const id = 'stAq' + (UID++);
  let g = `<clipPath id="${id}"><rect x="0" y="0" width="452" height="560" rx="26"/></clipPath><g clip-path="url(#${id})"><rect width="452" height="560" fill="#EAF3FD"/>`;
  g += `<path d="${wv(0)}" fill="#9CCBF3" opacity="0.6"/><path d="${wv(2)}" fill="#6FB1FC" opacity="0.55"/>`;
  const r = rng(4);
  for (let i = 0; i < 40; i++) {
    const px = 50 + r() * 350, py = 200 + r() * 300, k = 0.38 + r() * 0.3, fl = r() < 0.5, cor = COR_PEIXE[i % 7];
    if (i >= Math.floor(n)) break;
    const sp = (t * (14 + r() * 18) * (fl ? -1 : 1) + px) % 452, x = ((sp % 452) + 452) % 452;
    const nasce = o.nasce && i === Math.floor(n) - 1 ? o.nasce : 1;
    g += G(0, 0, 1, peixe(x, py, k * E.back(clamp(nasce)), cor, fl, t, i));
    if (o.nasce && i === Math.floor(n) - 1 && nasce < 1) g += `<circle cx="${f1(x)}" cy="${f1(py)}" r="${f1(90 * nasce)}" fill="#FFFFFF" opacity="${r3(0.6 * (1 - nasce))}"/>`;
  }
  for (let i = 0; i < 8; i++) { const p = (t * 0.5 + i / 8) % 1, bx = 40 + ((i * 97) % 380); g += `<circle cx="${f1(bx + Math.sin(p * 9) * 8)}" cy="${f1(540 - p * 420)}" r="${f1(5 + (i % 3) * 3)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3(1 - p)}"/>`; }
  g += `</g><rect x="0" y="0" width="452" height="560" rx="26" fill="none" stroke="#D9E8F7" stroke-width="4"/>`;
  return `<g transform="translate(34 ${y0})">${g}</g>`;
}
function telaAquario(t, n, frase, o = {}) {
  let s = barraApp('Ofensiva');
  s += txt(34, 206, `${o.dias ?? Math.floor(n)} ${(o.dias ?? Math.floor(n)) === 1 ? 'dia' : 'dias'}`, 56, UI_INK, { w: 800 });
  s += aquario(t, n, { y0: 236, nasce: o.nasce });
  s += txt(260, 870, frase, frase.length > 20 ? 34 : 42, UI_INK, { anchor: 'middle', w: 800, op: o.fraseOp ?? 1 });
  const sem = o.semana ?? 0;
  ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].forEach((d, i) => {
    const on = i < sem, x = 64 + i * 66;
    s += `<circle cx="${x}" cy="960" r="28" fill="${on ? AZUL : UI_SURF}"/>` + txt(x, 971, d, 28, on ? '#FFFFFF' : UI_MUT, { anchor: 'middle' });
  });
  return s;
}
// fundo atrás do celular grande: azul claro da marca, com luz
const fundoApp = (t, cor = '#DCEBFA') => `<rect x="-300" y="-200" width="1700" height="2400" fill="${cor}"/><circle cx="540" cy="760" r="${f1(640 + 20 * Math.sin(t * 1.5))}" fill="#FFFFFF" opacity="0.55"/>`;

// ====================================================================== cenas
// ------------------------------------------------------------------ 0. "O Mateus prometeu ler a Bíblia todo dia."
// Réveillon: fogos na janela, calendário em 1º de janeiro de 2026, Mateus levanta a Bíblia, decidido.
function scPromessa(t) {
  let s = quarto(t, { fogos: 1, id: 'a', janY: 620, janX: 690 });
  s += calendario(200, 650, 0.85, 'JAN 2026', '1');
  const lev = EZ.over(prog(t, wtp(0, 'prometeu') - 0.1, wtp(0, 'prometeu') + 0.3));
  s += mesa(540, 1260, 900);
  s += fig({ x: 540, y: 1620, s: 1.55, c: MATEUS, t, bob: Math.sin(t * 2.4) * 3, tilt: lerp(0, -4, lev),
    face: { look: [0.2, lerp(0, -0.6, lev)], curve: 0.7, brow: [[0.3, 0.3], [0.3, 0.3]], blink: piscar(t, 1) },
    armR: { to: [lerp(110, 150, lev), lerp(-140, -470, lev)], hand: 'mitt', front: true, prop: bibliaMao(0) }, armL: { to: [-110, -150] } }).tudo;
  s += `<rect x="-300" y="1260" width="1700" height="60" fill="#8A6440" ${stk(7)}/>`;
  return out(cam(s, 540, 820, 1.0 + 0.05 * prog(t, 0, at(1))), { vig: 0.9 });
}

// ------------------------------------------------------------------ 1. "Então por que, em março, o marcador ainda tava em Gênesis três?"
// A Bíblia na mesa, com poeira; o calendário vira JAN, FEV, MAR; em "Gênesis", a câmera desce até a fita marcadora.
function scMarco(t) {
  const T0 = at(1), tM = wtp(1, 'março'), tG = wtp(1, 'gênesis');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#3B3A52"/><rect x="-300" y="1100" width="1700" height="900" fill="#8A6440"/><line x1="-300" y1="1100" x2="1400" y2="1100" ${stk(7)}/>`;
  s += `<circle cx="540" cy="1000" r="700" fill="url(#jzGlow)" opacity="0.25"/>`;
  // calendário na parede
  const f1t = T0 + 0.3, f2t = tM - 0.45, f3t = tM - 0.05;
  const mes = t < f2t ? ['JAN 2026', '1'] : t < f3t ? ['FEV 2026', '1'] : ['MAR 2026', '1'];
  s += calendario(540, 300, 1.25, mes[0], mes[1]);
  if (t >= f2t && t < f2t + 0.35) s += folhaVira(540, 300, 1.25, prog(t, f2t, f2t + 0.35), 'JAN 2026', '1');
  if (t >= f3t && t < f3t + 0.35) s += folhaVira(540, 300, 1.25, prog(t, f3t, f3t + 0.35), 'FEV 2026', '1');
  s += biblia(540, 1100, 1.6, { marcador: true, poeira: 1 - 0.0 * f1t, fita: 1 });
  // etiqueta da fita: GÊNESIS 3
  const pe = pop(t, tG - 0.1, 0.45);
  if (pe > 0) s += `<path d="M 330 1000 Q 300 1080 270 1120" fill="none" ${stk(7)} opacity="${r3(clamp(pe))}"/>` + G(420, 900, pe, `<rect x="-210" y="-60" width="420" height="120" rx="22" fill="#FFFFFF" ${stk(7)}/><text x="0" y="26" text-anchor="middle" font-family="Gasoek One" font-size="70" fill="#B5484E">GÊNESIS 3</text>`, -4);
  const desce = E.inOut(prog(t, tG - 0.3, tG + 0.5));
  return out(cam(s, lerp(540, 470, desce), lerp(820, 1000, desce), lerp(1.0, 1.25, desce)), { vig: 1.1 });
}

// ------------------------------------------------------------------ 2. "Ele abria numa página qualquer e não sabia por onde seguir."
function scQualquer(t) {
  const T0 = at(2), tA = wtp(2, 'abria'), tQ = wtp(2, 'qualquer'), tN = wtp(2, 'não');
  let s = quarto(t, { id: 'b' });
  s += mesa(540, 1300, 900);
  const folha = ((t - tA) * 2.2) % 1, vira = t > tA && t < tN ? folha : 0;
  s += fig({ x: 540, y: 1640, s: 1.6, c: MATEUS, t, tilt: Math.sin(t * 1.5) * 3,
    face: { look: [t > tN ? 0.6 : 0, t > tN ? -0.7 : 0.6], brow: t > tN ? [[-0.6, 0.4], [-0.6, 0.4]] : [[0, 0], [0, 0]], curve: t > tN ? -0.3 : 0, mouth: t > tN + 0.3 ? 'o' : null, open: t > tN + 0.3 ? 0.15 : 0, blink: piscar(t, 2) },
    armR: { to: [50, -150], hand: 'mitt', front: true, prop: bibliaMao(1, vira) }, armL: { to: [-70, -150], hand: 'mitt', front: true } }).tudo;
  s += `<rect x="-300" y="1300" width="1700" height="60" fill="#8A6440" ${stk(7)}/>`;
  s += interrogacao(300, 640, 1, prog(t, tN, tN + 0.35)) + interrogacao(790, 560, 0.8, prog(t, tN + 0.25, tN + 0.6)) + interrogacao(560, 500, 0.6, prog(t, tN + 0.5, tN + 0.85));
  return out(cam(s, 540, 900, 1.05 + 0.06 * prog(t, T0, at(3))), { vig: 0.9 });
}

// ------------------------------------------------------------------ 3. "Em 2027, ele vai fazer diferente."
// A folha de 2026 cai do calendário grande e aparece 2027, com fogos; em "diferente", a Bíblia sem poeira, de fita nova.
function scVirada(t) {
  const T0 = at(3), tA = wtp(3, '2027'), tD = wtp(3, 'diferente');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#1E2240"/>` + stars(t, 50, 8, 1900, 0.9) + fogos(t, 540, 380, 1) + fogos(t + 0.8, 260, 900, 0.8) + fogos(t + 1.6, 830, 860, 0.8);
  s += calendario(540, 430, 2.0, 'JANEIRO', '2027', { numSize: 104 });
  const cai = E.in(prog(t, tA - 0.2, tA + 0.5));
  if (cai < 1) s += G(540 + 120 * cai, 430 + 900 * cai, 2.0, calendario(0, 0, 1, 'DEZEMBRO', '2026', { numSize: 104 }), 25 * cai);
  const b = pop(t, tD - 0.1, 0.45);
  if (b > 0) s += `<circle cx="540" cy="1120" r="${f1(260 * b)}" fill="url(#jzGlow)" opacity="0.7"/>` + biblia(540, 1170, 1.2 * b, { marcador: true, fita: 0.6 });
  return out(cam(s, 540, kf(t, [[T0, 860], [tD - 0.2, 860], [tD + 0.5, 920]]), kf(t, [[T0, 1.0], [tD - 0.2, 1.05], [tD + 0.5, 1.12]])), { vig: 1.0 });
}

// ------------------------------------------------------------------ 4. "Ele contou pro aplicativo PregaAI que tinha quinze minutos por dia e queria ler a Bíblia inteira no ano."
const T_TELA6 = () => wtp(4, 'contou') + 0.1;
function scPrimeira(t) {
  const T0 = at(4);
  let s = quarto(t, { dia: true, id: 'c' });
  s += mesa(540, 1300, 900) + caneca(240, 1300);
  s += fig({ x: 560, y: 1640, s: 1.6, c: MATEUS, t, bob: Math.sin(t * 2) * 2,
    face: { look: [0.3, 0.9], curve: 0.4, blink: piscar(t, 1) },
    armR: { to: [100, -150], hand: 'mitt', front: true, prop: celMao(0) }, armL: { to: [-110, -150] } }).tudo;
  s += `<rect x="-300" y="1300" width="1700" height="60" fill="#8A6440" ${stk(7)}/>`;
  const z = E.in(prog(t, T_TELA6() - 0.35, T_TELA6()));
  return out(cam(s, lerp(540, 600, z), lerp(900, 1100, z), 1.0 + 2.2 * z), { vig: 0.8 });
}
// 5. "E ganhou um plano só pra ele: uns três capítulos por dia." (a tela do plano, no mesmo plano do celular)
function scConversa(t) {
  const tEu = wtp(4, 'quinze') - 0.15, tPl = wtp(5, 'ganhou') - 0.1, t3 = wtp(5, 'três') - 0.1;
  const tela = t < tPl ? telaConversa(t, T_TELA6() + 0.1, tEu, tPl) : telaPlano(t, tPl, t3);
  let s = fundoApp(t) + celularGrande(540, 760, 0.98, tela);
  // em "três capítulos", a câmera chega perto do Dia 1
  const z = E.inOut(prog(t, t3 - 0.2, t3 + 0.5));
  return out(cam(s, lerp(540, 500, z), lerp(760, 600, z), lerp(1.0 + 0.03 * prog(t, T_TELA6(), t3), 1.25, z)), { vig: 0.4 });
}

// ------------------------------------------------------------------ 6. "Cada dia lido, a ofensiva cresce e aparece um peixe novo no aquário."
// Os peixes entram um a um no aquário (um por dia), o número da ofensiva sobe e as bolinhas da semana enchem.
function scAquario(t) {
  const T0 = at(6), t1 = wtp(6, 'cresce') - 0.1, dias = 1 + Math.floor(clamp(prog(t, t1, fim(6) + 0.2)) * 6.999);
  const nasce = prog(t, t1 + (dias - 1) * ((fim(6) + 0.2 - t1) / 7), t1 + (dias - 1) * ((fim(6) + 0.2 - t1) / 7) + 0.35);
  const frase = t < t1 ? 'Conquiste seu primeiro peixe hoje' : dias >= 7 ? 'Uma semana no aquário' : 'Peixe diário conquistado';
  let s = fundoApp(t) + celularGrande(540, 760, 0.98, telaAquario(t, t < t1 ? 0 : dias, frase, { semana: t < t1 ? 0 : dias, nasce, dias: t < t1 ? 0 : dias }));
  return out(cam(s, 540, 760, 1.03 + 0.05 * prog(t, T0, at(7))), { vig: 0.4 });
}

// ------------------------------------------------------------------ 7. "A meta é chegar em dezembro tendo lido do Gênesis ao Apocalipse."
// Um caminho do GÊNESIS (embaixo) à bandeira do APOCALIPSE (no alto), com o calendário de dezembro de 2027 junto da
// bandeira. É a meta, não o resultado: o traço azul só desenha o caminho, ninguém chega.
const CAMINHO = 'M 260 1000 C 960 940 100 800 520 720 S 800 640 790 600';
function scMeta(t) {
  const T0 = at(7), tM = wtp(7, 'meta'), tD = wtp(7, 'dezembro'), tG = wtp(7, 'gênesis'), tAp = wtp(7, 'apocalipse');
  let s = `<rect x="-300" y="-200" width="1700" height="2400" fill="#DCEBFA"/><circle cx="790" cy="480" r="${f1(420 + 20 * Math.sin(t * 1.5))}" fill="#FFFFFF" opacity="0.6"/>`;
  s += `<rect x="-300" y="1180" width="1700" height="900" fill="#B9D7F2"/>`;
  s += `<path d="${CAMINHO}" fill="none" stroke="#FFFFFF" stroke-width="64" stroke-linecap="round"/><path d="${CAMINHO}" fill="none" stroke="#C6DDF3" stroke-width="10" stroke-dasharray="4 30" stroke-linecap="round"/>`;
  const d = E.inOut(prog(t, tG - 0.1, tAp + 0.5));
  if (d > 0) s += `<path d="${CAMINHO}" pathLength="1" fill="none" stroke="${AZUL}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${r3(d)} 1"/>`;
  // começo: a Bíblia e GÊNESIS
  s += biblia(260, 1010, 0.55, { marcador: true, fita: 0.5 });
  const g = pop(t, tG - 0.1, 0.45);
  s += G(260, 1110, 0.9 + 0.15 * g, `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="64" fill="${g > 0 ? AZUL : UI_INK}" stroke="#FFFFFF" stroke-width="10" paint-order="stroke">GÊNESIS</text>`);
  // fim: a bandeira (meta), o APOCALIPSE e o calendário de dezembro de 2027
  const b = pop(t, tM - 0.05, 0.5), w = Math.sin(t * 5) * 6;
  if (b > 0) s += G(790, 600, b, `<line x1="0" y1="0" x2="0" y2="-260" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M 0 -256 Q 70 ${f1(-276 + w)} 150 -236 Q 90 ${f1(-206 - w)} 0 -176 Z" fill="${AZUL}" ${stk(6)}/>`);
  const c = pop(t, tD - 0.1, 0.45);
  if (c > 0) s += G(300, 380, 0.7 * c, calendario(0, 0, 1, 'DEZEMBRO', '2027', { numSize: 104 }), -4);
  const a = pop(t, tAp - 0.1, 0.45);
  if (a > 0) s += G(760, 680, a, `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="64" fill="${AZUL}" stroke="#FFFFFF" stroke-width="10" paint-order="stroke">APOCALIPSE</text>`);
  return out(cam(s, kf(t, [[T0, 540], [tG, 520], [tAp, 560]]), kf(t, [[T0, 820], [tG, 830], [tAp, 780]]), kf(t, [[T0, 1.0], [tG, 1.02], [tAp + 0.6, 1.06]])), { vig: 0.5 });
}

// ------------------------------------------------------------------ 8. "Se 2026 foi assim pra você, 2027 não precisa ser."
// Mateus de frente, perto; em "você", a mão aberta para quem assiste; atrás, o calendário de 2027.
function scVoce(t) {
  const T0 = at(8), tV = wtp(8, 'você') - 0.15;
  let s = quarto(t, { dia: true, id: 'd' });
  s += calendario(230, 330, 1.0, 'JAN 2027', '1');
  const m = E.out(prog(t, tV, tV + 0.4));
  s += fig({ x: 540, y: 1900, s: 2.15, c: MATEUS, t, bob: Math.sin(t * 2) * 3,
    face: { look: [0, 0.1], curve: 0.7, brow: [[0.1, 0.3], [0.1, 0.3]], blink: piscar(t, 1) },
    armR: { to: [lerp(110, 215, m), lerp(-140, -250, m)], hand: 'open', front: true }, armL: { to: [-110, -150] } }).tudo;
  return out(cam(s, 540, 960, 1.0 + 0.06 * prog(t, T0, AUDIO_END)), { vig: 0.7 });
}

// ------------------------------------------------------------------ cartão final dos curtos (regra de 2026-11-30)
function cartaoPlano(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), ip = E.out(prog(lt, 1.6, 2.0)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const corpo = `<div class="end" style="top:330px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:70px">Faça seu plano sob medida</div>
    <img class="play" src="assets/google-play-badge.png" style="margin-top:70px;width:560px;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
    <div class="end-web" style="${up(ip)};margin-top:44px">No iPhone: <b>app.pregaai.com</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Google Play e o logotipo do Google Play são marcas da Google LLC.</div>`;
  return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: corpo };
}
const T_APP = wtp(9, 'baixa') - 0.12;
const scApp = (t) => cartaoPlano(t, T_APP);
const PRELOAD = ['assets/google-play-badge.png'];

// ------------------------------------------------------------------ linha do tempo (corte seco entre os planos)
// Os stories são cortados nos intervalos entre as partes (fim da frase 3 e 7): nenhuma cena atravessa esses pontos.
const T_TELA = T_TELA6();
// pontos de corte dos stories (no meio da pausa entre as partes); a cena de cada parte já começa ali
const CORTES = [3, 7].map((i) => (fim(i) + seg(i + 1)) / 2);
const SCENES = [
  { a: 0, b: at(1), f: scPromessa, ref: null, dark: true },
  { a: at(1), b: at(2), f: scMarco, ref: null, cut: true, dark: true },
  { a: at(2), b: at(3), f: scQualquer, ref: null, cut: true, dark: true },
  { a: at(3), b: CORTES[0], f: scVirada, ref: null, cut: true, dark: true },
  { a: CORTES[0], b: T_TELA, f: scPrimeira, ref: null, cut: true, dark: true },
  { a: T_TELA, b: at(6), f: scConversa, ref: null, cut: true, dark: true },
  { a: at(6), b: at(7), f: scAquario, ref: null, cut: true, dark: true },
  { a: at(7), b: CORTES[1], f: scMeta, ref: null, cut: true, dark: true },
  { a: CORTES[1], b: T_APP, f: scVoce, ref: null, cut: true, dark: true },
  { a: T_APP, b: AUDIO_END + 0.2, f: scApp, ref: null, cut: true, dark: false, semCta: true },
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scApp, ref: null, end: true, cut: true },
];

// ------------------------------------------------------------------ efeitos sonoros: [t (narração), 'nome' de assets/sons, volume, duração se for ambiente]
const SOM = [
  [0.0, 'abertura', 0.6], [0.2, 'festa', 0.35, at(1) - 0.2], [wtp(0, 'prometeu') - 0.1, 'whoosh2', 0.45],
  [at(1), 'whoosh2', 0.45], [wtp(1, 'março') - 0.5, 'pergaminho', 0.5], [wtp(1, 'março') - 0.1, 'pergaminho', 0.5], [wtp(1, 'gênesis') - 0.1, 'toque', 0.65],
  [at(2), 'pano', 0.4], [wtp(2, 'abria'), 'pergaminho', 0.45], [wtp(2, 'não'), 'toque', 0.5], [wtp(2, 'não') + 0.3, 'toque', 0.4],
  [at(3), 'riser', 0.45], [wtp(3, '2027') - 0.2, 'pergaminho', 0.55], [wtp(3, '2027'), 'festa', 0.4, 1.6], [wtp(3, 'diferente') - 0.1, 'ceu_abre', 0.35],
  [at(4) + 0.2, 'toque', 0.55], [T_TELA - 0.35, 'whoosh2', 0.5], [T_TELA + 0.1, 'notificacao', 0.45], [wtp(4, 'quinze') - 0.15, 'toque', 0.5],
  [wtp(5, 'ganhou') - 0.1, 'whoosh2', 0.4], [wtp(5, 'três') - 0.1, 'toque', 0.55],
  [at(6), 'agua', 0.3, at(7) - at(6)], [wtp(6, 'cresce') - 0.1, 'potinho_a', 0.45],
  [at(7), 'whoosh2', 0.4], [wtp(7, 'meta') - 0.05, 'toque', 0.55], [wtp(7, 'dezembro') - 0.1, 'pergaminho', 0.45], [wtp(7, 'gênesis') - 0.1, 'riser', 0.35], [wtp(7, 'apocalipse') - 0.1, 'tinido_a', 0.5],
  [at(8), 'whoosh2', 0.4],
  [T_APP, 'notificacao', 0.5], [T_APP + 1.2, 'toque', 0.45],
];
