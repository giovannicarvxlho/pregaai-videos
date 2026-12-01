// Arte das capas e miniaturas do episódio (carregada depois de data.js, lib.js, capa-lib.js e scenes.js), com as
// peças das cenas. Só o que o vídeo mostra; Jesus bebê na manjedoura, na luz, e na cruz só em silhueta.
// Miniaturas do longo (três motivos e três layouts, 12/11/2026):
// A (espetáculo): a estrela que para sobre a casa em Belém, com os magos em silhueta (Mateus 2:9). Texto à esquerda:
//   O NATAL EM / 7 CENAS.
// B (confronto): Herodes de perto, com raiva, e o menino na manjedoura, na luz, do outro lado (Mateus 2:16). Texto à direita:
//   HERODES / X JESUS.
// C (curiosidade): a manjedoura acesa e, do outro lado, a cruz com a placa (Mateus 2:2; 27:37). Texto embaixo à esquerda:
//   DO BERÇO / À CRUZ.
// Capas verticais (TikTok e Instagram): o nome no terço de cima, sempre na mesma posição; o herói no miolo 3:4.
const CHUNKS = buildChunks(SEGS);
const T = 2.0;
const coroaCapa = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M -150 60 L -170 -120 L -80 -20 L 0 -150 L 80 -20 L 170 -120 L 150 60 Z" fill="#FFD21E" stroke="${CAPA.ink}" stroke-width="16" stroke-linejoin="round"/><circle cx="0" cy="10" r="22" fill="#C0392B" stroke="${CAPA.ink}" stroke-width="8"/></g>`;

// A: a estrela grande, com raios, sobre a casa de Belém; os magos em silhueta embaixo.
function estrelaGrande(o = {}) {
  const X = o.x ?? 1300, Y = o.y ?? 330, S = o.s ?? 2.6;
  let s = capaFundo([[0, '#04060C'], [0.55, '#0C1424'], [0.85, '#1C2538'], [1, '#2A2A34']]);
  s += stars(T, 120, 11, 900, 0.9);
  s += capaLuz(X, Y, 900, '#FFB347', 0.55) + capaRaios(X, Y, 1600, 18, '#FFE6B0', 0.22, 4);
  s += capaLuz(X, Y, 360, '#FFF1C8', 0.95) + estrela(X, Y, S, T, { glow: 0.9, ol: CAPA.ink });
  s += beam(X, Y + 80, X, 900, 40, 320, 0.5);
  s += hills(760, 60, 0.004, 9, '#0E1118') + `<rect x="-200" y="820" width="2400" height="400" fill="#0B0D12"/>`;
  s += vila(X - 40, 860, 1.0, { noite: true, luzes: true, casas: [[-260, 140, 150], [-90, 190, 150], [80, 150, 160], [250, 120, 130]] });
  MAGOS.forEach((m, i) => (s += person({ ...m, x: (o.mx ?? 540) - i * 190, y: 1010 - i * 10, s: 1.35 - i * 0.06, look: 1, sil: '#05060A', rim: '#C9A35A', noShadow: true })));
  return s;
}
function artA() {
  let s = estrelaGrande({ x: 1330, y: 330, s: 2.7, mx: 820 });
  s += capaVinheta(0.55, '65%', '35%', '85%');
  s += capaTexto([{ t: 'O NATAL EM', w: 760 }, { t: '7 CENAS', w: 820, fill: 'ouro' }], { x: 60, y: 90, gap: 0.1, rot: -2 });
  return s;
}
// A manjedoura acesa, de perto (o herói das capas verticais e das miniaturas B e C).
function berco(x, base, s, luz = 1) {
  let g = capaLuz(x, base - 260 * s, 760 * s, '#FFB347', 0.85 * luz) + capaLuz(x, base - 240 * s, 330 * s, '#FFF1C8', 0.9 * luz);
  g += capaRaios(x, base - 260 * s, 1100 * s, 14, '#FFE6B0', 0.16 * luz, 3);
  g += manjedoura(x, base, s, { bebe: true, ol: CAPA.ink });
  return g;
}
// B: Herodes de perto, com raiva; do outro lado, o menino na manjedoura, na luz.
function artB() {
  let s = capaFundo([[0, '#07060B'], [0.55, '#1A0F14'], [1, '#3A1A0E']]);
  s += berco(1450, 930, 1.55);
  s += capaMotas(1050, 100, 850, 600, 22, 31, '#FFC98A', 0.6);
  s += retrato({ ...HERODES, robe: '#7A2E3A', cover: null, x: 560, y: 600, s: 1.5, mood: 'raiva', look: [0.8, 0.1], lado: 1, luz: '#FF9A4A', id: 'b1' });
  s += coroaCapa(560, 600 - 200 * 1.5 - 40, 1.25);
  s += capaVinheta(0.5, '50%', '45%', '85%');
  s += capaTexto([{ t: 'HERODES', w: 800 }, { t: 'X JESUS', w: 760, fill: 'ouro' }], { x: 1870, y: 40, anchor: 'end', gap: 0.1, rot: 2 });
  return s;
}
// C: a manjedoura acesa no meio; a cruz com a placa no alto, à direita; o texto à esquerda, no alto.
function artC() {
  let s = capaFundo([[0, '#0A0706'], [0.55, '#1E140E'], [1, '#2E1C10']]);
  s += capaLuz(1640, 260, 480, '#FF6A13', 0.6) + hill(1640, 560, 520, '#0A0605', '#000');
  s += crossFig(1640, 610, 0.85, { plaque: true, fill: '#030202', rim: '#FF8A3C', bow: 0.2 });
  s += berco(1080, 1000, 1.6);
  s += capaMotas(200, 80, 1500, 700, 30, 12, '#FFE3A8', 0.6);
  s += capaVinheta(0.55, '55%', '50%', '85%');
  s += capaTexto([{ t: 'DO BERÇO', w: 720 }, { t: 'À CRUZ', w: 640, fill: 'ouro' }], { x: 110, y: 100, gap: 0.1, rot: -2 });
  return s;
}

// D (amostra pelas regras do curso TubeClub, aulas 03.2 e 03.5, 28/11/2026): o mesmo confronto da B, recomposto.
//   Fundo claro e saturado (azul, a cor oposta ao âmbar do nicho) com uma área escura atrás do personagem;
//   paleta de 3 cores (azul 60, o personagem 30, amarelo 10); olhos perto do terço de cima; Herodes voltado para
//   dentro, olhando para a manjedoura; texto curto com margem, nada atrás dele, e box na palavra-chave.
function caixaTexto(t, x, y, w, o = {}) {
  // palavra-chave num box chapado: (x, y) é o canto de cima à direita do box (com o.centro, o meio do lado de cima);
  // w, a largura do texto; o.ponta, a altura de uma ponta embaixo, que liga a palavra ao que está sob ela
  const sz = Math.round((w / measure(t, "100px 'Gasoek One'")) * 100), px = sz * 0.2, h = sz * 1.12, W = w + px * 2;
  const x0 = o.centro ? -W / 2 : -W, cx = x0 + W / 2, cor = o.cor || CAPA.ouro, pt = o.ponta || 0;
  const ponta = (dx, dy) => `M ${f1(cx - 38 + dx)} ${f1(h - 6 + dy)} L ${f1(cx + dx)} ${f1(h + pt + dy)} L ${f1(cx + 38 + dx)} ${f1(h - 6 + dy)} Z`;
  let g = `<rect x="${f1(x0 + 12)}" y="14" width="${f1(W)}" height="${f1(h)}" rx="20" fill="${CAPA.ink}"/>`;
  if (pt) g += `<path d="${ponta(12, 14)}" fill="${CAPA.ink}" stroke="${CAPA.ink}" stroke-width="12" stroke-linejoin="round"/><path d="${ponta(0, 0)}" fill="${cor}" stroke="${CAPA.ink}" stroke-width="12" stroke-linejoin="round"/>`;
  g += `<rect x="${f1(x0)}" y="0" width="${f1(W)}" height="${f1(h)}" rx="20" fill="${cor}" stroke="${CAPA.ink}" stroke-width="12" stroke-linejoin="round"/>`;
  if (pt) g += `<rect x="${f1(cx - 27)}" y="${f1(h - 12)}" width="54" height="16" fill="${cor}"/>`;
  g += o.centro ? `<text x="${f1(cx)}" y="${f1(h * 0.5 + sz * 0.36)}" text-anchor="middle" font-family="'Gasoek One'" font-size="${sz}" fill="${CAPA.ink}">${esc(t)}</text>`
    : `<text x="${f1(-px)}" y="${f1(h * 0.5 + sz * 0.36)}" text-anchor="end" font-family="'Gasoek One'" font-size="${sz}" fill="${CAPA.ink}">${esc(t)}</text>`;
  return `<g transform="translate(${x} ${y}) rotate(${o.rot || 0})">${g}</g>`;
}
function artD() {
  const HX = 610, HY = 440, HS = 1.3; // cabeça de Herodes: olhos em y ≈ 410 (38% da altura), perto da linha de cima dos terços
  const MX = 1440, MB = 1000, MS = 1.3; // manjedoura, na interseção de baixo à direita; o canto da duração fica livre
  let s = capaFundo([[0, '#1470EA'], [1, '#35BFF8']]);
  // a luz da manjedoura: disco amarelo chapado (lê em 168×94) com um halo claro em volta
  s += capaLuz(MX, MB - 235, 520, '#EAF8FF', 0.85);
  s += `<circle cx="${MX}" cy="${MB - 235}" r="272" fill="${CAPA.ouro}" stroke="${CAPA.ink}" stroke-width="12"/>`;
  s += `<circle cx="${MX}" cy="${MB - 235}" r="194" fill="#FFE98A"/>`;
  s += manjedoura(MX, MB, MS, { bebe: true, ol: CAPA.ink });
  // área escura atrás do personagem (contraste personagem × fundo), em diagonal: o corte do "versus"
  s += `<path d="M -40 -40 L 1030 -40 L 800 1120 L -40 1120 Z" fill="#081A44"/>`;
  s += capaLuz(HX + 40, HY - 20, 620, '#2456B8', 0.75);
  s += `<path d="M 1030 -40 L 800 1120" fill="none" stroke="${CAPA.ink}" stroke-width="26"/><path d="M 1030 -40 L 800 1120" fill="none" stroke="#FFFFFF" stroke-width="10"/>`;
  s += retrato({ ...HERODES, cover: null, x: HX, y: HY, s: HS, mood: 'raiva', look: [0.85, 0.3], lado: 1, luz: '#FFE45C', id: 'd1' });
  s += `<g transform="rotate(-5 ${HX} ${HY - 200 * HS})">${coroaCapa(HX, HY - 200 * HS - 6, 0.85)}</g>`;
  s += capaTexto([{ t: 'HERODES', w: 730, traco: 0.16 }], { x: 1826, y: 58, anchor: 'end' });
  s += caixaTexto('X JESUS', 1822, 256, 580, { rot: -3 });
  return s;
}

// E (amostra pelo manual de thumbnail do curso, 29/11/2026; o manual está no MARK1, projetos/pregaai-pesquisa/manual-thumbnail.md).
//   Promessa: para quem conhece o Natal pelo presépio, o vídeo conta o nascimento em 7 cenas; a miniatura mostra o que
//   o presépio não mostra e que abre o vídeo: um rei perturbado com o nascimento de outro rei (Mateus 2:1-3, 13, 16).
//   Foco (um só): a manjedoura na luz, sob a estrela. Apoio: o rosto do rei, na sombra, olhando para ela.
//   Texto: DOIS REIS (Mateus chama Herodes de rei e os magos chamam o menino de rei); não repete o título.
//   Paleta em 60-30-10: azul (a noite), o rei, amarelo (estrela, luz, coroa e box). Divisão A/B: o conflito.
//   O rosto é um retrato adulto próprio da capa, como na amostra da Jezabel: o boneco de perto lê como desenho infantil.
//   1ª rodada de leitura cega (PROCURADO num balão, rei com dentes cerrados, fundo chapado): vista primeiro pela cor,
//   mas lida como desenho cômico, com o menino pequeno demais. Esta é a 2ª.

// Retrato do rei Herodes (só para capa): rosto adulto, de frente, com raiva. Centro do rosto em (0, 0); o rosto tem
// ~300 de largura e os olhos ficam em y = -38. o: fria (luz de borda, à esquerda), quente (a luz da manjedoura, à direita),
// olhar [x, y] de -1 a 1.
function reiRetrato(o = {}) {
  const INK = CAPA.ink, sk = HERODES.skin, skD = shade(sk, 0.62), skL = shade(sk, 1.1), hair = HERODES.hair, robe = HERODES.robe;
  const fria = o.fria || '#9BE0FF', quente = o.quente || '#FFD76A', id = 'rei' + (o.id || ++_capaId);
  const [lx, ly] = o.olhar || [0, 0];
  const st = (w, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const ROSTO = 'M -150 -60 C -156 -190 -92 -252 0 -252 C 92 -252 156 -190 150 -60 C 150 50 130 136 74 192 C 40 220 -40 220 -74 192 C -130 136 -150 50 -150 -60 Z';
  let g = `<defs><linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE45C"/><stop offset="1" stop-color="#F2A200"/></linearGradient>`;
  g += `<radialGradient id="${id}g" cx="66%" cy="30%" r="80%"><stop offset="0" stop-color="${skL}"/><stop offset="0.45" stop-color="${sk}"/><stop offset="1" stop-color="${shade(sk, 0.8)}"/></radialGradient></defs>`;
  // cabelo de trás, curto e cheio dos lados, com as luzes de borda
  g += `<path d="M -184 -30 C -208 -240 -110 -288 0 -288 C 110 -288 208 -240 184 -30 C 190 40 176 96 160 128 L -160 128 C -176 96 -190 40 -184 -30 Z" fill="${hair}" ${st(13)}/>`;
  g += `<path d="M 170 -20 C 178 30 168 80 154 112" fill="none" stroke="${quente}" stroke-width="8" stroke-linecap="round" opacity="0.6"/>`;
  // ombros e manto, com a gola de ouro
  g += `<path d="M -356 640 C -346 436 -226 318 -96 292 L 96 292 C 226 318 346 436 356 640 Z" fill="${robe}" ${st(13)}/>`;
  g += `<path d="M -136 302 C -250 326 -336 432 -350 640 L -226 640 C -222 490 -196 376 -136 302 Z" fill="#000" opacity="0.22"/>`;
  g += `<path d="M 126 302 C 236 326 326 432 346 620" fill="none" stroke="${quente}" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`;
  g += `<path d="M -70 150 L -78 302 Q 0 346 78 302 L 70 150 Z" fill="${skD}" ${st(12)}/>`;
  g += `<path d="M -150 292 Q 0 396 150 292 L 134 350 Q 0 450 -134 350 Z" fill="url(#${id}o)" ${st(11)}/>` + [-92, -46, 0, 46, 92].map((x, i) => `<circle cx="${x}" cy="${f1(368 - Math.abs(x) * 0.33)}" r="13" fill="${i % 2 ? '#2383E2' : '#C0392B'}" ${st(5)}/>`).join('');
  // orelhas (atrás do rosto)
  [-1, 1].forEach((sx) => { g += `<ellipse cx="${sx * 156}" cy="-14" rx="24" ry="42" fill="${sx < 0 ? skD : sk}" ${st(10)}/>`; });
  // rosto: a luz quente vem da direita (a manjedoura); o lado esquerdo fica na sombra, com luz fria na borda
  g += `<clipPath id="${id}"><path d="${ROSTO}"/></clipPath><path d="${ROSTO}" fill="url(#${id}g)"/>`;
  g += `<g clip-path="url(#${id})"><path d="M -64 -260 C -26 -110 -44 70 4 230 L -220 230 L -220 -260 Z" fill="${skD}" opacity="0.58"/>` +
    `<path d="M -160 -262 L 160 -262 L 160 -160 Q 0 -120 -160 -160 Z" fill="#000" opacity="0.22"/>` +
    `<ellipse cx="-74" cy="-30" rx="64" ry="42" fill="#000" opacity="0.1"/><ellipse cx="74" cy="-30" rx="64" ry="42" fill="#000" opacity="0.06"/>` +
    `<path d="M -150 -60 C -150 50 -130 136 -74 192" fill="none" stroke="${fria}" stroke-width="18" opacity="0.8"/>` +
    `<path d="M 150 -60 C 150 50 130 136 74 192" fill="none" stroke="${quente}" stroke-width="20" opacity="0.85"/></g>`;
  g += `<path d="${ROSTO}" fill="none" ${st(11)}/>`;
  // barba cheia, com fios claros e as duas luzes de borda
  g += `<path d="M -154 -70 C -172 40 -160 170 -100 238 C -56 286 56 286 100 238 C 160 170 172 40 154 -70 C 146 -8 126 44 92 68 C 64 84 34 68 0 68 C -34 68 -64 84 -92 68 C -126 44 -146 -8 -154 -70 Z" fill="${hair}" ${st(12)}/>`;
  g += `<path d="M -118 130 C -106 178 -78 218 -40 244 M 118 130 C 106 178 78 218 40 244 M -30 206 Q 0 220 30 206" fill="none" stroke="${shade(hair, 2.1)}" stroke-width="7" stroke-linecap="round" opacity="0.45"/>`;
  g += `<path d="M 158 -30 C 168 60 154 168 100 232" fill="none" stroke="${quente}" stroke-width="9" stroke-linecap="round" opacity="0.55"/><path d="M -158 -30 C -168 60 -154 168 -100 232" fill="none" stroke="${fria}" stroke-width="8" stroke-linecap="round" opacity="0.35"/>`;
  // boca fechada e tensa, cantos para baixo (dentes cerrados liam como birra no teste cego de 29/11)
  g += `<path d="M -56 144 Q 0 118 56 144" fill="none" ${st(11)}/><path d="M -26 158 Q 0 150 26 158" fill="none" ${st(6, shade(hair, 2.1))} opacity="0.5"/>`;
  // bigode
  g += `<path d="M -96 96 C -62 62 -24 66 0 82 C 24 66 62 62 96 96 C 72 116 30 104 0 106 C -30 104 -72 116 -96 96 Z" fill="${hair}" ${st(10)}/>`;
  // nariz
  g += `<path d="M 12 -8 C 20 24 28 44 18 60 M -22 64 Q 0 82 28 64" fill="none" ${st(7, shade(sk, 0.46))}/><path d="M -6 -12 L -8 46" fill="none" stroke="${skL}" stroke-width="9" stroke-linecap="round" opacity="0.45"/>`;
  // olhos apertados pela sobrancelha, olhando para o lado da manjedoura
  [-1, 1].forEach((sx) => {
    const cx = sx * 74, cy = -38, ic = id + (sx < 0 ? 'l' : 'r'), xin = cx - sx * 60, xout = cx + sx * 60;
    const e = `M ${cx - 52} ${cy + 2} Q ${cx} ${cy - 44} ${cx + 52} ${cy + 2} Q ${cx} ${cy + 34} ${cx - 52} ${cy + 2} Z`;
    g += `<clipPath id="${ic}"><path d="${e}"/></clipPath><path d="${e}" fill="#FFFFFF"/><g clip-path="url(#${ic})">` +
      `<circle cx="${f1(cx + lx * 20)}" cy="${f1(cy + 2 + ly * 9)}" r="24" fill="#5A3418"/><circle cx="${f1(cx + lx * 20)}" cy="${f1(cy + 2 + ly * 9)}" r="24" fill="none" stroke="#1E1008" stroke-width="5"/><circle cx="${f1(cx + lx * 20)}" cy="${f1(cy + 2 + ly * 9)}" r="11" fill="#0B0705"/><circle cx="${f1(cx + lx * 20 - 9)}" cy="${f1(cy - 8 + ly * 9)}" r="7" fill="#FFFFFF"/>` +
      `<path d="M ${xout} ${cy - 60} L ${xin} ${cy - 60} L ${xin} ${cy - 10} L ${xout} ${cy - 30} Z" fill="${shade(sk, 0.74)}"/></g>`;
    g += `<path d="M ${cx + sx * 50} ${cy - 24} L ${cx - sx * 50} ${cy - 8}" fill="none" ${st(11)}/><path d="M ${cx - 52} ${cy + 2} Q ${cx} ${cy + 34} ${cx + 52} ${cy + 2}" fill="none" ${st(7)}/>`;
    g += `<path d="M ${cx - 40} ${cy + 42} Q ${cx} ${cy + 56} ${cx + 40} ${cy + 42}" fill="none" ${st(5, shade(sk, 0.5))} opacity="0.6"/>`;
    g += `<path d="M ${cx - sx * 60} ${cy - 22} Q ${cx + sx * 10} ${cy - 58} ${cx + sx * 82} ${cy - 74} Q ${cx + sx * 6} ${cy - 94} ${cx - sx * 62} ${cy - 54} Z" fill="${INK}" ${st(5)}/>`;
  });
  g += `<path d="M -8 -104 L -5 -76 M 8 -104 L 5 -76" fill="none" ${st(6, shade(sk, 0.5))}/>`;
  // cabelo da frente e a coroa
  g += `<path d="M 0 -256 C -90 -256 -160 -196 -156 -50 C -140 -150 -90 -200 0 -206 C 90 -200 140 -150 156 -50 C 160 -196 90 -256 0 -256 Z" fill="${hair}" ${st(12)}/>`;
  g += `<path d="M -126 -200 L -146 -296 L -76 -248 L 0 -312 L 76 -248 L 146 -296 L 126 -200 Z" fill="url(#${id}o)" ${st(13)}/><path d="M -126 -200 L -132 -236 L 132 -236 L 126 -200 Z" fill="#C98F2B" ${st(9)}/>`;
  g += `<path d="M -106 -244 L -116 -276" fill="none" stroke="#FFF6CF" stroke-width="9" stroke-linecap="round" opacity="0.85"/>`;
  g += `<circle cx="0" cy="-268" r="14" fill="#C0392B" ${st(6)}/><circle cx="-72" cy="-218" r="9" fill="#2383E2"/><circle cx="72" cy="-218" r="9" fill="#2383E2"/><circle cx="0" cy="-218" r="9" fill="#C0392B"/>`;
  g += [[-146, -296], [0, -312], [146, -296]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#FFF2B8" ${st(7)}/>`).join('');
  return g;
}
// Monte de palha por cima da borda da manjedoura (só para capa): (x, y) é o meio da borda de cima; s, a escala da manjedoura.
function palhaCapa(x, y, s) {
  const r = rng(41); let g = `<path d="M -206 6 C -170 -56 -70 -74 0 -72 C 70 -74 170 -56 206 6 C 150 26 -150 26 -206 6 Z" fill="#EBCB6A" stroke="${CAPA.ink}" stroke-width="6" stroke-linejoin="round"/>`;
  for (let i = 0; i < 16; i++) { const px = -190 + i * 25 + r() * 10, a = -0.5 + r(); g += `<line x1="${f1(px)}" y1="4" x2="${f1(px + 26 * Math.sin(a))}" y2="${f1(34 + 22 * r())}" stroke="#D9B040" stroke-width="7" stroke-linecap="round"/>`; }
  for (let i = 0; i < 9; i++) { const px = -160 + i * 40 + r() * 12; g += `<path d="M ${f1(px)} -30 q 10 -22 ${f1(18 + 10 * r())} -40" fill="none" stroke="#C99A2E" stroke-width="5" stroke-linecap="round"/>`; }
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${g}</g>`;
}
function artE() {
  const RX = 500, RY = 480, RS = 1.32;    // o rei, à esquerda, na sombra: olhos em y ≈ 430 (40% da altura), no terço da esquerda
  const MX = 1384, MB = 962, MS = 1.56;   // a manjedoura, o foco: na luz, sob a estrela, no terço da direita; o canto da duração fica livre
  const EX = MX, EY = 214;                // a estrela
  // noite azul saturada (a cor que a busca do assunto não usa), mais clara no horizonte, com chão: dá lugar e clima
  let s = capaFundo([[0, '#07196E'], [0.42, '#1247C8'], [0.8, '#1E6BFA'], [1, '#1E6BFA']]);
  s += stars(T, 70, 23, 620, 0.75);
  s += capaLuz(MX, 560, 980, '#5FB8FF', 0.7);
  s += hills(872, 46, 0.0042, 9, '#0C2C96') + `<rect x="-200" y="930" width="2400" height="300" fill="#0A2380"/>`;
  // a estrela e o facho que desce até o menino
  s += capaLuz(EX, EY, 330, '#FFF6CF', 0.8) + capaRaios(EX, EY, 420, 12, '#FFFFFF', 0.22, 15);
  s += beam(EX, EY + 60, MX, MB - 300, 36, 430, 0.42);
  s += estrela(EX, EY, 1.55, T, { glow: 0.9, ol: CAPA.ink });
  // a luz da manjedoura (o acento amarelo) e o menino, maior que no vídeo para ler no celular
  s += `<defs><radialGradient id="eLuz"><stop offset="0" stop-color="#FFE680"/><stop offset="0.42" stop-color="#FFD84A" stop-opacity="0.92"/><stop offset="0.74" stop-color="#FFF6CF" stop-opacity="0.4"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient></defs><circle cx="${MX}" cy="${MB - 250}" r="470" fill="url(#eLuz)"/>`;
  s += manjedoura(MX, MB, MS, { ol: CAPA.ink }) + palhaCapa(MX, MB - 190 * MS, MS) + bebe(MX - 22, MB - 236 * MS, MS * 1.9, { ol: CAPA.ink });
  // o rei: o lado de fora afunda na noite e o lado de dentro recebe a luz do menino (é ela que liga as duas metades)
  s += capaLuz(RX - 80, RY - 40, 760, '#06145C', 0.85);
  s += `<defs><linearGradient id="eSomb" gradientUnits="userSpaceOnUse" x1="-230" y1="0" x2="150" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="0.45" stop-color="#888"/><stop offset="1" stop-color="#000"/></linearGradient>` +
    `<mask id="eMask" maskUnits="userSpaceOnUse" x="-700" y="-500" width="1400" height="1300"><rect x="-700" y="-500" width="1400" height="1300" fill="url(#eSomb)"/></mask>` +
    `<filter id="eNoite" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values="0 0 0 0 0.015  0 0 0 0 0.04  0 0 0 0 0.2  0 0 0 1 0"/></filter></defs>`;
  s += `<g transform="translate(${RX} ${RY}) rotate(3) scale(${RS})" filter="drop-shadow(14px 18px 22px rgba(2,6,40,0.55))">${reiRetrato({ olhar: [1, 0.55], id: 'e1' })}` +
    `<g mask="url(#eMask)" opacity="0.7"><g filter="url(#eNoite)">${reiRetrato({ olhar: [1, 0.55], id: 'e2' })}</g></g></g>`;
  s += capaVinheta(0.4, '62%', '50%', '86%');
  // o texto, no meio, entre os dois: uma palavra em branco e a palavra-chave no box
  s += capaTexto([{ t: 'DOIS', w: 350, traco: 0.16 }], { x: 960, y: 64, anchor: 'middle' });
  s += caixaTexto('REIS', 960, 226, 330, { rot: -3, centro: true });
  return s;
}

// ---------- capas verticais (desenho na janela do meio, x 656 a 1264) ----------
// Longo no TikTok: a manjedoura acesa e a estrela em cima.
function vNatal() {
  let s = capaFundo([[0, '#04060C'], [0.55, '#0C1424'], [1, '#1E1A22']]);
  s += stars(T, 60, 13, 700, 0.8);
  s += capaLuz(960, 560, 360, '#FFF1C8', 0.5) + estrela(960, 560, 1.05, T, { glow: 0.8 });
  s += berco(960, 1000, 1.1);
  return s + capaVinheta(0.45, '50%', '55%', '85%');
}
// Curto 1: a cruz com a placa e a estrela em cima.
function vRei() {
  let s = capaFundo([[0, '#05060B'], [0.6, '#121722'], [1, '#3A1A0E']]);
  s += capaLuz(960, 560, 300, '#FFF1C8', 0.5) + estrela(960, 560, 0.9, T, { glow: 0.7 });
  s += capaLuz(960, 820, 520, '#FF6A13', 0.6) + hill(960, 1010, 900, '#0A0605', '#000');
  s += crossFig(960, 1060, 0.85, { plaque: true, fill: '#030202', rim: '#FF8A3C', bow: 0.2 });
  return s + capaVinheta(0.45, '50%', '55%', '85%');
}
// Curto 2: só a manjedoura, na luz (Lucas não descreve o lugar).
function vLugar() {
  let s = capaFundo([[0, '#0A0706'], [0.6, '#1E140E'], [1, '#2E1C10']]);
  s += berco(960, 1000, 1.25);
  return s + capaVinheta(0.5, '50%', '55%', '85%');
}
// Curto 3: Simeão com o menino no colo, olhando para cima, na luz.
function vSimeao() {
  let s = capaFundo([[0, '#0A0706'], [0.6, '#20160F'], [1, '#33220F']]);
  s += capaLuz(960, 560, 620, '#FFB347', 0.8) + capaRaios(960, 420, 1100, 12, '#FFE6B0', 0.18, 2) + capaLuz(960, 520, 260, '#FFF1C8', 0.8);
  s += person({ ...SIMEAO, x: 960, y: 1080, s: 2.0, look: 0, mood: 'closed', armL: 60, armR: 70, rim: '#FFD9A0' });
  s += bebeColo(1018, 1080 - 290, 1.15, -12);
  return s + capaVinheta(0.45, '50%', '55%', '85%');
}
