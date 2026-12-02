// Miniaturas (16:9) do longo "Me afastei de Deus" e a capa vertical do Short, desenhadas em código (sem IA de imagem).
// Regras: AGENTS.md ("Capa e miniatura" e "Estilo da miniatura do vídeo longo") e o manual de thumbnail do curso
// (MARK1, projetos/pregaai-pesquisa/manual-thumbnail.md): um herói grande com emoção legível, luz quente atrás,
// até 4 palavras em Gasoek One que completam o título sem repetir, canto de baixo à direita livre.
// Título do vídeo: ME AFASTEI DE DEUS. AINDA DÁ PRA VOLTAR? (Lucas 15).
//   A, espetáculo/emoção: o pai abraça o filho em trapos, chorando de alegria, no fim de tarde dourado. "O PAI CORREU"
//   B, confronto: o irmão mais velho de braços cruzados, do lado de fora da porta da festa, à noite. "NÃO QUIS ENTRAR"
//   C, curiosidade/medo: o filho no chiqueiro, com vergonha, os porcos atrás. "PERDI A SALVAÇÃO?"
//   D, distância: o filho chorando, olhando para a casa do pai lá longe. "LONGE DEMAIS?"
// No Testar e comparar vão C (miniatura-a.html) e D (miniatura-b.html); A e B ficaram de reserva (Giovanni, 2026-12-02).
//   Capa do Short: o pai põe o anel na mão do filho. "O FILHO QUE VOLTOU"
// As cores dos personagens são as do cenas/comum.js (a miniatura não carrega o scenes.js).
const P_PAI = { skin: '#C08A5C', hair: '#E8E2D6', robe: '#7A3B3B', sash: '#E8D9B0' };
const P_FILHO = { skin: '#D7A577', hair: '#2A1D16', robe: '#7E7062' };          // em trapos
const P_FESTA = { skin: '#D7A577', hair: '#2A1D16', robe: '#F3EAD3' };          // a melhor roupa
const P_IRMAO = { skin: '#C68B59', hair: '#2F2622', robe: '#5E6B3C', cloth: '#D8C3A0' };
const INK = CAPA.ink;
const stc = (w = 13, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// ------------------------------------------------------------------ rosto: o retrato do capa-lib com dois humores a mais
// 'alegria': olhos fechados em arco, lágrimas, boca aberta num sorriso (o pai no abraço)
// 'vergonha': olhar para baixo, pálpebra pesada, sobrancelha triste, boca fechada caída (o filho nos porcos)
function olhosExtra(mood, ex, ey, fy, st, skin, hair, o) {
  if (mood !== 'alegria' && mood !== 'vergonha') return '';
  let g = '';
  const sob = o.sobrancelha || shade(hair, 0.8);
  [-1, 1].forEach((d) => {
    const cx = d * ex;
    if (mood === 'alegria') {
      g += `<path d="M ${cx - 56} ${ey + 12} Q ${cx} ${ey - 46} ${cx + 56} ${ey + 12}" fill="none" ${st(16)}/>`;
      g += `<path d="M ${cx - 44} ${ey + 34} Q ${cx} ${ey + 52} ${cx + 44} ${ey + 34}" fill="none" ${st(7)} opacity="0.5"/>`;
      // sobrancelha erguida e curva (alegria, alívio)
      g += `<path d="M ${d * (ex + 64)} ${ey - 64} Q ${d * ex} ${ey - 112} ${d * (ex - 52)} ${ey - 80}" fill="none" ${st(22, sob)}/>`;
      // lágrima de alegria escorrendo
      const lx = cx + d * 40, ly = ey + 30;
      g += `<path d="M ${lx - 12} ${ly} C ${lx - 18} ${ly + 50} ${lx - 6} ${ly + 80} ${lx} ${ly + 96} C ${lx + 14} ${ly + 76} ${lx + 14} ${ly + 40} ${lx + 10} ${ly} Z" fill="#8FD0FF" ${st(7)}/><ellipse cx="${lx - 2}" cy="${ly + 60}" rx="4" ry="9" fill="#fff" opacity="0.8"/>`;
    } else {
      const rx = 56, ry = 46, cid = 'vg' + (++_capaId);
      g += `<clipPath id="${cid}"><ellipse cx="${cx}" cy="${ey + 6}" rx="${rx}" ry="${ry}"/></clipPath><ellipse cx="${cx}" cy="${ey + 6}" rx="${rx}" ry="${ry}" fill="#fff"/>`;
      g += `<g clip-path="url(#${cid})"><circle cx="${cx + d * 4}" cy="${ey + 30}" r="26" fill="#3B2314"/><circle cx="${cx + d * 4}" cy="${ey + 32}" r="14" fill="#0B0705"/><circle cx="${cx - 6}" cy="${ey + 22}" r="7" fill="#fff"/>`;
      g += `<rect x="${cx - rx - 6}" y="${ey - ry - 10}" width="${rx * 2 + 12}" height="${ry + 12}" fill="${shade(skin, 0.86)}"/><line x1="${cx - rx - 6}" y1="${ey + 8}" x2="${cx + rx + 6}" y2="${ey + 8}" ${st(13)}/></g>`;
      g += `<ellipse cx="${cx}" cy="${ey + 6}" rx="${rx}" ry="${ry}" fill="none" ${st(10)}/>`;
      // sobrancelha triste: o lado de dentro sobe
      g += `<path d="M ${d * (ex + 62)} ${ey - 40} Q ${d * (ex + 10)} ${ey - 64} ${d * (ex - 52)} ${ey - 96}" fill="none" ${st(22, sob)}/>`;
    }
  });
  return g;
}
function bocaExtra(mood, my, st) {
  if (mood === 'alegria') {
    return `<path d="M -70 ${my - 14} Q 0 ${my - 4} 70 ${my - 14} Q 62 ${my + 66} 0 ${my + 70} Q -62 ${my + 66} -70 ${my - 14} Z" fill="#3A0D12" ${st(11)}/>` +
      `<path d="M -60 ${my - 10} Q 0 ${my - 2} 60 ${my - 10} L 54 ${my + 10} Q 0 ${my + 18} -54 ${my + 10} Z" fill="#fff"/>` +
      `<ellipse cx="0" cy="${my + 50}" rx="34" ry="14" fill="#E0564A"/>`;
  }
  return `<path d="M -44 ${my + 18} Q 0 ${my - 4} 44 ${my + 18}" fill="none" ${st(13)}/>`;
}
const rosto = (() => {
  let s = retrato.toString().replace('function retrato(o = {}) {', 'function rosto(o = {}) {');
  const troca = (a, b) => { if (!s.includes(a)) throw new Error('capas.js: âncora do retrato não achada: ' + a.slice(0, 40)); s = s.replace(a, b); };
  troca("  [-1, 1].forEach((d) => {\n    const cx = d * ex, cid", "  (mood === 'alegria' || mood === 'vergonha' ? [] : [-1, 1]).forEach((d) => {\n    const cx = d * ex, cid");
  troca('  // boca\n', '  g += olhosExtra(mood, ex, ey, fy, st, skin, hair, o);\n  // boca\n');
  troca('  if (big) {', "  if (mood === 'alegria' || mood === 'vergonha') { g += bocaExtra(mood, my, st); } else if (big) {");
  return (0, eval)('(' + s + ')');
})();

// ------------------------------------------------------------------ peças
// mão grande, de frente (palma para cima quando aberta). (x, y) no punho; s = 1: ~170 px de largura.
function mao(x, y, s, skin, o = {}) {
  const sk = skin, dk = shade(skin, 0.78);
  let g = '';
  if (o.manga) g += `<path d="M -110 140 L -90 -10 L 90 -10 L 110 140 Z" fill="${o.manga}" ${stc(12)}/><path d="M -96 6 L 96 6" stroke="${shade(o.manga, 0.75)}" stroke-width="10"/>`;
  // palma
  g += `<path d="M -80 -10 C -96 -70 -92 -130 -70 -170 L 76 -170 C 96 -130 98 -70 80 -10 Z" fill="${sk}" ${stc(11)}/>`;
  // dedos (palma para cima, dedos para o alto)
  [[-60, -170, 74], [-20, -178, 92], [20, -176, 88], [58, -166, 70]].forEach(([dx, dy, h]) => {
    g += `<rect x="${dx - 18}" y="${dy - h}" width="36" height="${h + 20}" rx="18" fill="${sk}" ${stc(10)}/>`;
  });
  // polegar
  g += `<path d="M 74 -90 C 120 -110 150 -150 144 -186 C 138 -206 114 -204 106 -184 C 98 -154 84 -138 66 -126 Z" fill="${sk}" ${stc(10)}/>`;
  g += `<path d="M -54 -60 Q 0 -40 54 -66" fill="none" stroke="${dk}" stroke-width="7" stroke-linecap="round"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${o.rot || 0}) scale(${(o.flip ? -1 : 1) * s} ${s})">${g}</g>`;
}
// anel de ouro com pedra, de lado (x, y é o centro), s = 1: ~90 px
function anelOuro(x, y, s, rot = 0) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${s})">` +
    `<ellipse cx="0" cy="0" rx="46" ry="30" fill="none" stroke="${INK}" stroke-width="30"/><ellipse cx="0" cy="0" rx="46" ry="30" fill="none" stroke="url(#jzGold)" stroke-width="16"/>` +
    `<path d="M -30 -40 L 30 -40 L 18 -64 L -18 -64 Z" fill="url(#jzGold)" ${stc(8)}/><path d="M -22 -64 L 22 -64 L 12 -92 L -12 -92 Z" fill="#2383E2" ${stc(8)}/><path d="M -6 -86 L 2 -70" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`;
}
// porco de lado, simples, no traço de tinta (pés em x, base)
function porcoCapa(x, base, s, look = 1) {
  const r = '#E39AA4', d = '#C97A86';
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${look * s} ${s})">` +
    [-46, -20, 22, 46].map((lx) => `<rect x="${lx - 9}" y="-40" width="18" height="40" rx="7" fill="${d}" ${stc(6)}/>`).join('') +
    `<ellipse cx="0" cy="-70" rx="84" ry="50" fill="${r}" ${stc(7)}/><circle cx="78" cy="-74" r="36" fill="${r}" ${stc(7)}/>` +
    `<ellipse cx="110" cy="-66" rx="14" ry="18" fill="${d}" ${stc(5)}/><circle cx="106" cy="-70" r="3" fill="${INK}"/><circle cx="114" cy="-62" r="3" fill="${INK}"/>` +
    `<path d="M 60 -106 l 12 -26 l 14 22 Z" fill="${d}" ${stc(5)}/><circle cx="86" cy="-84" r="5" fill="${INK}"/>` +
    `<path d="M -84 -78 q -24 -8 -14 -30" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
}
// casa com a porta aberta e a luz da festa saindo (porta centrada em x, chão em base)
function portaFesta(x, base, s, t = 0) {
  let g = capaLuz(x, base - 200 * s, 700 * s, '#FFB84A', 0.85, 1, 0.9);
  g += `<rect x="${x - 560 * s}" y="${base - 620 * s}" width="${1120 * s}" height="${640 * s}" fill="#3A2A30" ${stc(12)}/>`;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) g += `<rect x="${f1(x - 556 * s + c * 124 * s + (r % 2) * 62 * s)}" y="${f1(base - 616 * s + r * 104 * s)}" width="${f1(120 * s)}" height="${f1(100 * s)}" fill="none" stroke="#2A1E24" stroke-width="5"/>`;
  g += `<path d="M ${x - 160 * s} ${base} L ${x - 160 * s} ${base - 330 * s} A ${160 * s} ${160 * s} 0 0 1 ${x + 160 * s} ${base - 330 * s} L ${x + 160 * s} ${base} Z" fill="#FFD97A" ${stc(12)}/>`;
  // gente dançando lá dentro, em silhueta
  [[-80, 1], [10, -1], [96, 1]].forEach(([dx, fl], i) => {
    const hx = x + dx * s, hy = base - 230 * s;
    g += `<g opacity="0.55"><circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(30 * s)}" fill="#8A4A1A"/><path d="M ${f1(hx - 34 * s)} ${f1(hy + 30 * s)} L ${f1(hx + 34 * s)} ${f1(hy + 30 * s)} L ${f1(hx + 46 * s)} ${f1(base)} L ${f1(hx - 46 * s)} ${f1(base)} Z" fill="#8A4A1A"/><path d="M ${f1(hx - 30 * s)} ${f1(hy + 50 * s)} L ${f1(hx - 76 * s * fl)} ${f1(hy - 40 * s)} M ${f1(hx + 30 * s)} ${f1(hy + 50 * s)} L ${f1(hx + 70 * s * fl)} ${f1(hy - 30 * s)}" stroke="#8A4A1A" stroke-width="${f1(16 * s)}" stroke-linecap="round"/></g>`;
  });
  // a luz que sai da porta e deita no chão
  g += `<path d="M ${x - 160 * s} ${base} L ${x + 160 * s} ${base} L ${x + 520 * s} ${base + 420 * s} L ${x - 520 * s} ${base + 420 * s} Z" fill="#FFD97A" opacity="0.35"/>`;
  return g;
}
// notas de música no ar (a festa)
function notasCapa(x, y, n, seed) {
  const r = rng(seed); let g = '';
  for (let i = 0; i < n; i++) {
    const nx = x + (r() - 0.5) * 420, ny = y - r() * 260, sc = 0.8 + r() * 0.7, rot = (r() - 0.5) * 30;
    g += `<g transform="translate(${f1(nx)} ${f1(ny)}) rotate(${f1(rot)}) scale(${f1(sc)})"><ellipse cx="0" cy="0" rx="18" ry="13" fill="#FFE45C" ${stc(5)} transform="rotate(-20)"/><line x1="16" y1="-4" x2="16" y2="-62" ${stc(7)}/><line x1="16" y1="-4" x2="16" y2="-62" stroke="#FFE45C" stroke-width="3"/><path d="M 16 -62 q 20 6 22 28" fill="none" ${stc(6)}/></g>`;
  }
  return g;
}
// braço com manga (do ombro sx,sy até a mão hx,hy), grosso, para o abraço
function bracoAbraco(sx, sy, hx, hy, w, manga, skin) {
  const mx = (sx + hx) / 2, my = Math.min(sy, hy) - 60;
  return `<path d="M ${sx} ${sy} Q ${mx} ${my} ${hx} ${hy}" fill="none" stroke="${INK}" stroke-width="${w + 24}" stroke-linecap="round"/>` +
    `<path d="M ${sx} ${sy} Q ${mx} ${my} ${hx} ${hy}" fill="none" stroke="${manga}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<circle cx="${hx}" cy="${hy}" r="${w * 0.55}" fill="${skin}" ${stc(11)}/>` +
    [-1, 0, 1].map((k) => `<path d="M ${hx + k * w * 0.22} ${hy - w * 0.3} q ${w * 0.05} ${w * 0.3} 0 ${w * 0.55}" stroke="${shade(skin, 0.7)}" stroke-width="5" fill="none"/>`).join('');
}

// ------------------------------------------------------------------ A: o pai correu (emoção)
function miniA() {
  let s = capaFundo([[0, '#3A1E2E'], [0.45, '#C2652E'], [0.8, '#F3B04A'], [1, '#6A3A1E']]);
  s += capaRaios(1180, 380, 1700, 22, '#FFE7A8', 0.28, 3);
  s += capaLuz(1180, 420, 900, '#FFD36B', 0.9);
  s += capaMotas(600, 80, 1300, 800, 70, 31, '#FFE7B0', 0.7);
  // o chão do caminho, ao longe
  s += `<path d="M -400 900 C 300 820 1300 840 2400 880 L 2400 1500 L -400 1500 Z" fill="#7A4A26" ${stc(10)}/>`;
  // o filho em trapos, de costas para a câmera, a cabeça no ombro do pai (à esquerda do pai)
  s += rosto({ x: 860, y: 640, s: 0.95, skin: P_FILHO.skin, hair: P_FILHO.hair, robe: P_FILHO.robe, mood: 'choro', look: [0.6, -0.2], lado: 1, luz: '#FFD36B', flip: true, contorno: 10 });
  // remendos e rasgos na roupa do filho
  s += `<path d="M 560 980 l 40 -50 l 30 40 l 36 -60 l 26 70" fill="none" ${stc(9)}/><rect x="700" y="1000" width="90" height="70" fill="#9A8A74" ${stc(8)}/>`;
  // o pai, rosto grande, chorando de alegria
  s += rosto({ x: 1260, y: 470, s: 1.2, skin: P_PAI.skin, hair: P_PAI.hair, robe: P_PAI.robe, beard: true, mood: 'alegria', lado: -1, luz: '#FFE08A', contorno: 12 });
  // os braços do pai em volta do filho
  // o braço do pai por cima das costas do filho, a mão aberta no ombro dele
  s += `<path d="M 1080 780 C 980 700 800 690 700 760 L 740 840 C 820 790 960 800 1040 880 Z" fill="${P_PAI.robe}" ${stc(13)}/>`;
  s += `<path d="M 1060 800 C 980 740 840 740 760 790" fill="none" stroke="${shade(P_PAI.robe, 0.75)}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<path d="M 720 760 C 660 740 600 760 590 800 C 584 836 620 858 660 850 L 700 836 Z" fill="${P_PAI.skin}" ${stc(11)}/>` +
    [[612, 778], [600, 802], [604, 828]].map(([x, y]) => `<path d="M ${x + 30} ${y} l -34 0" stroke="${shade(P_PAI.skin, 0.7)}" stroke-width="6" stroke-linecap="round"/>`).join('');
  s += capaVinheta(0.55);
  // texto à esquerda, em cima (o canto de baixo à direita fica livre)
  s += capaTexto([{ t: 'O PAI', w: 500 }, { t: 'CORREU', w: 580, fill: 'ouro' }], { x: 150, y: 135, rot: -4 });
  return s;
}

// ------------------------------------------------------------------ B: não quis entrar (confronto)
function miniB() {
  let s = capaFundo([[0, '#0E1230'], [0.6, '#232A55'], [1, '#141428']]);
  s += capaMotas(0, 0, 1920, 500, 60, 7, '#F3EEDC', 0.6);
  s += `<circle cx="300" cy="150" r="56" fill="#F3EBD2"/><circle cx="322" cy="138" r="56" fill="#232A55"/>`;
  // o chão e a casa da festa à direita, com a porta aberta e a luz
  s += `<path d="M -400 860 L 2400 860 L 2400 1500 L -400 1500 Z" fill="#2A2238"/>`;
  s += portaFesta(1340, 860, 1.0);
  s += notasCapa(1340, 420, 7, 5);
  // o irmão mais velho, de braços cruzados, do lado de fora, a cara fechada
  const rot = rosto({ x: 620, y: 470, s: 1.15, skin: P_IRMAO.skin, hair: P_IRMAO.hair, robe: P_IRMAO.robe, beard: true, cover: P_IRMAO.cloth, mood: 'raiva', look: [0.7, 0], lado: 1, luz: '#FFB84A', contorno: 12 });
  s += rot;
  // braços cruzados na frente do peito
  const sk = P_IRMAO.skin, rb = shade(P_IRMAO.robe, 1.08);
  s += `<path d="M 330 900 C 420 800 760 790 900 880 L 900 960 C 760 900 420 910 330 990 Z" fill="${rb}" ${stc(13)}/>`;
  s += `<path d="M 910 860 C 800 940 470 950 340 900 L 330 980 C 480 1040 820 1020 930 940 Z" fill="${shade(P_IRMAO.robe, 0.92)}" ${stc(13)}/>`;
  s += `<circle cx="330" cy="940" r="46" fill="${sk}" ${stc(11)}/><circle cx="915" cy="900" r="46" fill="${sk}" ${stc(11)}/>`;
  s += capaVinheta(0.6);
  s += capaTexto([{ t: 'NÃO QUIS', w: 600 }, { t: 'ENTRAR', w: 580, fill: 'ouro' }], { x: 1770, y: 165, anchor: 'end', rot: 3 });
  return s;
}

// ------------------------------------------------------------------ C: perdi a salvação? (curiosidade/medo)
function miniC() {
  let s = capaFundo([[0, '#1A1E2A'], [0.55, '#3A3A3E'], [1, '#2A2018']]);
  s += capaLuz(700, 420, 760, '#FF8A3D', 0.75);
  // a cerca do chiqueiro e a lama
  s += `<path d="M -400 760 L 2400 760 L 2400 1500 L -400 1500 Z" fill="#5A4030" ${stc(10)}/>`;
  for (let i = 0; i < 9; i++) s += `<ellipse cx="${-200 + i * 300}" cy="${900 + (i % 3) * 60}" rx="140" ry="22" fill="#4A3426" opacity="0.8"/>`;
  [[1180, 790, 1.1, -1], [1560, 820, 1.25, 1], [1820, 780, 0.9, -1]].forEach(([x, b, sc, lk]) => { s += porcoCapa(x, b, sc, lk); });
  s += `<rect x="-400" y="600" width="2800" height="26" fill="#7A5A3A" ${stc(8)}/><rect x="-400" y="690" width="2800" height="26" fill="#7A5A3A" ${stc(8)}/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="${-300 + i * 200}" y="560" width="34" height="230" fill="#6A4A2E" ${stc(8)}/>`;
  // o filho, sentado na lama, com vergonha, olhando para baixo
  s += rosto({ x: 640, y: 480, s: 1.25, skin: P_FILHO.skin, hair: P_FILHO.hair, robe: P_FILHO.robe, mood: 'vergonha', lado: -1, luz: '#FF9A4A', contorno: 12 });
  s += `<path d="M 330 1000 l 50 -60 l 34 46 l 40 -70 l 30 80 M 860 990 l 30 -50 l 28 40" fill="none" ${stc(9)}/>`;
  s += `<ellipse cx="460" cy="770" rx="26" ry="16" fill="#4A3426"/><ellipse cx="800" cy="740" rx="20" ry="12" fill="#4A3426"/>`;
  s += capaVinheta(0.65);
  s += capaTexto([{ t: 'PERDI A', w: 580 }, { t: 'SALVAÇÃO?', w: 690, fill: 'ouro' }], { x: 1770, y: 120, anchor: 'end', rot: -3 });
  return s;
}

// ------------------------------------------------------------------ D: longe demais? (distância; substitui a A, 2026-12-02)
// O filho em primeiro plano, à direita, chorando e olhando para trás, para a casa do pai, pequena e acesa lá longe, no fim
// do caminho. Entardecer roxo e laranja (a B é marrom-escura com o herói à esquerda). O texto é a 2ª frase do vídeo, que
// completa o título sem repeti-lo.
function casaLonge(x, base, s) {
  const w = 300 * s, h = 170 * s;
  let g = `<path d="M ${x - w / 2} ${base} L ${x - w / 2} ${base - h} L ${x + w / 2} ${base - h} L ${x + w / 2} ${base} Z" fill="#3A2A3A" ${stc(9)}/>`;
  g += `<path d="M ${x - w / 2 - 20 * s} ${base - h} L ${x + w / 2 + 20 * s} ${base - h} L ${x + w / 2 + 10 * s} ${base - h - 30 * s} L ${x - w / 2 - 10 * s} ${base - h - 30 * s} Z" fill="#2A1E2C" ${stc(9)}/>`;
  g += capaLuz(x, base - h * 0.45, 260 * s, '#FFC85A', 0.9);
  g += `<rect x="${x - 95 * s}" y="${base - 115 * s}" width="${55 * s}" height="${50 * s}" fill="#FFD66B" ${stc(7)}/>`;
  g += `<path d="M ${x + 25 * s} ${base} L ${x + 25 * s} ${base - 100 * s} Q ${x + 60 * s} ${base - 130 * s} ${x + 95 * s} ${base - 100 * s} L ${x + 95 * s} ${base} Z" fill="#FFE08A" ${stc(7)}/>`;
  // o pai, pequeno, na porta
  g += `<circle cx="${x + 60 * s}" cy="${base - 78 * s}" r="${11 * s}" fill="${P_PAI.hair}" ${stc(4)}/><path d="M ${x + 46 * s} ${base} L ${x + 50 * s} ${base - 64 * s} L ${x + 70 * s} ${base - 64 * s} L ${x + 74 * s} ${base} Z" fill="${P_PAI.robe}" ${stc(4)}/>`;
  return g;
}
function miniD() {
  let s = capaFundo([[0, '#1C1638'], [0.42, '#5A2E5A'], [0.62, '#D8703A'], [0.72, '#F2A64A'], [1, '#3A2230']]);
  s += capaLuz(430, 700, 700, '#FFB84A', 0.7);
  s += capaMotas(0, 0, 1920, 560, 50, 17, '#F3EEDC', 0.5);
  // os morros e o caminho que sai da casa e vem até a frente
  s += `<path d="M -400 760 C 100 700 600 720 1000 770 C 1400 820 1800 760 2400 790 L 2400 1500 L -400 1500 Z" fill="#4A2E3A" ${stc(10)}/>`;
  s += `<path d="M 470 778 C 560 850 760 920 1000 1000 C 1150 1050 1250 1080 1300 1100 L 1600 1100 C 1400 1020 900 900 520 776 Z" fill="#8A5A48" opacity="0.85"/>`;
  s += casaLonge(430, 780, 0.9);
  // o filho, grande, chorando, olhando para trás (para a casa)
  s += rosto({ x: 1380, y: 520, s: 1.2, skin: P_FILHO.skin, hair: P_FILHO.hair, robe: P_FILHO.robe, mood: 'choro', look: [-0.85, 0.05], lado: -1, luz: '#FFB84A', contorno: 12 });
  s += `<path d="M 1080 1000 l 40 -50 l 30 40 l 36 -60 l 26 70" fill="none" ${stc(9)}/>`;
  s += capaVinheta(0.6);
  s += capaTexto([{ t: 'LONGE', w: 560 }, { t: 'DEMAIS?', w: 640, fill: 'ouro' }], { x: 150, y: 140, rot: -3 });
  return s;
}

// ------------------------------------------------------------------ capa do Short (1080×1920): o anel
function capaCurto1() {
  let s = capaFundo([[0, '#2A1420'], [0.5, '#8A3A2A'], [0.8, '#E59A3E'], [1, '#5A2A18']]);
  s += capaRaios(540, 1300, 1600, 20, '#FFE7A8', 0.24, 4);
  s += capaLuz(540, 1260, 760, '#FFD36B', 0.95);
  s += capaMotas(60, 500, 960, 1100, 70, 13, '#FFE7B0', 0.7);
  // o rosto do filho, chorando, olhando para a mão
  s += rosto({ x: 540, y: 780, s: 0.95, skin: P_FILHO.skin, hair: P_FILHO.hair, robe: P_FILHO.robe, mood: 'choro', look: [0, 0.8], lado: -1, luz: '#FFD36B', contorno: 10 });
  // a mão aberta do filho e a mão do pai pondo o anel
  s += mao(470, 1560, 1.35, P_FILHO.skin, { manga: P_FILHO.robe, rot: 8 });
  s += mao(760, 1250, 1.2, P_PAI.skin, { manga: P_PAI.robe, rot: 200, flip: true });
  s += anelOuro(520, 1290, 1.35, -10);
  s += capaLuz(520, 1270, 160, '#FFF4C8', 0.8);
  s += capaVinheta(0.55);
  s += capaTexto([{ t: 'O FILHO', w: 880 }, { t: 'QUE VOLTOU', w: 940, fill: 'ouro' }], { x: 540, y: 250, anchor: 'middle' });
  return s;
}
