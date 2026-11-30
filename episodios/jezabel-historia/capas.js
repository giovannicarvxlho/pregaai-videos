// Miniaturas (16:9) e capa vertical do longo da Jezabel, pelas regras do manual de thumbnail do curso (MARK1,
// projetos/pregaai-pesquisa/manual-thumbnail.md), que o Giovanni pediu para seguir em 29/11/2026.
// Promessa (seção 2): "Para quem conhece Jezabel como a vilã, o vídeo mostra o crime contra Nabote, feito com uma
// carta e o selo do rei, e a sentença que se cumpriu mais de dez anos depois: Deus viu."
// Contra o nicho (busca "a história de jezabel", 29/11/2026): 13 das 14 primeiras são retrato realista em âmbar e
// dourado vendendo "a pior mulher da Bíblia". Aqui: fundo azul claro, um rosto só, 2 palavras num box amarelo.
// v1 (29/11): A = cães + "SEM TÚMULO"; B = carta selada + "UMA CARTA"; C = carta selada + "SEM TÚMULO". A v2 está mais abaixo.
// O retrato da rainha, os cães e o grão vêm do jezabel-detalhe (capas.js), a capa aprovada em teste.
function rainhaRetrato(o = {}) {
  const INK = CAPA.ink, sk = JEZ.skin, skD = shade(sk, 0.66), skL = '#E6B486', hair = JEZ.hair, luz = o.luz || '#8FD8FF', quente = o.quente || '#FFB45C', id = 'rr' + (o.id || ++_capaId);
  const [lx, ly] = o.olhar || [0, 0];
  const st = (w, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const ROSTO = 'M -150 -60 C -156 -190 -92 -252 0 -252 C 92 -252 156 -190 150 -60 C 148 40 122 128 62 186 C 30 212 -30 212 -62 186 C -122 128 -148 40 -150 -60 Z';
  let g = '';
  // cabelo de trás, longo, e as luzes de borda dele
  g += `<path d="M -196 -70 C -224 -300 -110 -350 0 -350 C 110 -350 224 -300 196 -70 C 206 90 250 290 300 470 L -300 470 C -250 290 -206 90 -196 -70 Z" fill="${hair}" ${st(13)}/>`;
  g += `<path d="M -190 -40 C -196 100 -230 280 -272 440" fill="none" stroke="${luz}" stroke-width="9" stroke-linecap="round" opacity="0.75"/>`;
  g += `<path d="M 188 -30 C 196 100 230 280 270 430" fill="none" stroke="${quente}" stroke-width="8" stroke-linecap="round" opacity="0.55"/>`;
  g += `<path d="M -120 -300 Q -60 -334 0 -338 M -168 -210 Q -150 -262 -120 -290" fill="none" stroke="#5A5A70" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`;
  g += `<path d="M -172 20 C -176 130 -200 250 -232 380 M -206 150 C -212 230 -230 320 -252 400 M 172 40 C 178 150 200 260 228 370" fill="none" stroke="#3C3C58" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`;
  // ombros e túnica, com a gola de ouro
  g += `<path d="M -520 640 C -500 420 -280 330 -84 318 L 84 318 C 280 330 500 420 520 640 Z" fill="${JEZ.robe}" ${st(13)}/>`;
  g += `<path d="M 140 330 C 300 350 470 430 510 640 L 300 640 C 290 500 230 400 140 330 Z" fill="#000" opacity="0.22"/>`;
  // pescoço (na sombra do queixo)
  g += `<path d="M -62 150 L -70 330 Q 0 372 70 330 L 62 150 Z" fill="${skD}" ${st(12)}/><path d="M -62 190 Q 0 262 62 190 L 62 150 L -62 150 Z" fill="#000" opacity="0.25"/>`;
  g += `<path d="M -150 318 Q 0 420 150 318 L 132 374 Q 0 470 -132 374 Z" fill="url(#jzGold)" ${st(11)}/>` + [-92, -46, 0, 46, 92].map((x, i) => `<circle cx="${x}" cy="${f1(392 - Math.abs(x) * 0.33)}" r="13" fill="${i % 2 ? JEZ.gems[1] : JEZ.gems[0]}" ${st(5)}/>`).join('');
  // brincos (atrás do rosto)
  [-1, 1].forEach((sx) => { g += `<circle cx="${sx * 160}" cy="92" r="36" fill="none" ${st(24)}/><circle cx="${sx * 160}" cy="92" r="36" fill="none" stroke="#F4C84A" stroke-width="12"/>`; });
  // rosto: luz na testa e na maçã, sombra do lado direito e debaixo da maçã, luz fria numa borda e quente na outra
  g += `<defs><radialGradient id="${id}g" cx="34%" cy="30%" r="80%"><stop offset="0" stop-color="${skL}"/><stop offset="0.45" stop-color="${sk}"/><stop offset="1" stop-color="${shade(sk, 0.8)}"/></radialGradient></defs>`;
  g += `<clipPath id="${id}"><path d="${ROSTO}"/></clipPath><path d="${ROSTO}" fill="url(#${id}g)"/>`;
  g += `<g clip-path="url(#${id})"><path d="M 64 -260 C 26 -110 44 70 -4 230 L 220 230 L 220 -260 Z" fill="${skD}" opacity="0.62"/>` +
    `<path d="M -160 -262 L 160 -262 L 160 -168 Q 0 -128 -160 -168 Z" fill="#000" opacity="0.24"/>` +
    `<path d="M -146 40 C -112 76 -84 104 -58 150 C -92 136 -128 100 -146 40 Z" fill="${skD}" opacity="0.5"/><path d="M 146 40 C 112 76 84 104 58 150 C 92 136 128 100 146 40 Z" fill="#000" opacity="0.18"/>` +
    `<path d="M -150 -60 C -148 40 -122 128 -62 186" fill="none" stroke="${luz}" stroke-width="20" opacity="0.85"/>` +
    `<path d="M 150 -60 C 148 40 122 128 62 186" fill="none" stroke="${quente}" stroke-width="18" opacity="0.75"/></g>`;
  g += `<path d="${ROSTO}" fill="none" ${st(11)}/>`;
  // olhos: amendoados, pálpebra pintada, delineado grosso com gatinho, cílios
  [-1, 1].forEach((sx) => {
    const cx = sx * 74, cy = -38, e = `M ${cx - sx * 46} ${cy + 4} Q ${cx - sx * 8} ${cy - 38} ${cx + sx * 48} ${cy - 12} Q ${cx + sx * 10} ${cy + 28} ${cx - sx * 46} ${cy + 4} Z`, ic = id + (sx < 0 ? 'l' : 'r');
    let q = `<path d="M ${cx - sx * 52} ${cy - 6} Q ${cx - sx * 6} ${cy - 62} ${cx + sx * 62} ${cy - 32} Q ${cx + sx * 12} ${cy - 42} ${cx - sx * 46} ${cy + 2} Z" fill="#6A2FA0" opacity="0.92"/>`;   // sombra na pálpebra
    q += `<clipPath id="${ic}"><path d="${e}"/></clipPath><path d="${e}" fill="#FFFFFF"/><g clip-path="url(#${ic})">` +
      `<circle cx="${f1(cx + lx * 13)}" cy="${f1(cy - 6 + ly * 8)}" r="24" fill="#4A2C14"/><circle cx="${f1(cx + lx * 13)}" cy="${f1(cy - 6 + ly * 8)}" r="24" fill="none" stroke="#1E1008" stroke-width="5"/><circle cx="${f1(cx + lx * 13)}" cy="${f1(cy - 6 + ly * 8)}" r="11" fill="#0B0705"/><circle cx="${f1(cx + lx * 13 - 9)}" cy="${f1(cy - 15 + ly * 8)}" r="6.5" fill="#FFFFFF"/>` +
      `<path d="M ${cx - 60} ${cy - 44} L ${cx + 60} ${cy - 44} L ${cx + 60} ${cy - 14 - (sx > 0 ? 4 : 0)} L ${cx - 60} ${cy - 18 + (sx > 0 ? 4 : 0)} Z" fill="#6A2FA0"/></g>`;   // pálpebra baixa: olhar de cima
    q += `<path d="M ${cx - sx * 46} ${cy + 4} Q ${cx - sx * 8} ${cy - 34} ${cx + sx * 48} ${cy - 12} L ${cx + sx * 74} ${cy - 38}" fill="none" ${st(13)}/>`;    // delineado de cima e o gatinho
    q += `<path d="M ${cx + sx * 48} ${cy - 12} Q ${cx + sx * 14} ${cy + 26} ${cx - sx * 46} ${cy + 4}" fill="none" ${st(9)}/>`;                             // linha de baixo
    q += `<path d="M ${cx + sx * 32} ${cy - 23} l ${sx * 13} ${-17} M ${cx + sx * 14} ${cy - 29} l ${sx * 8} ${-18}" fill="none" ${st(6)}/>`;                  // cílios
    g += `<g transform="translate(${cx} ${cy}) scale(1.16) translate(${-cx} ${-cy})">${q}</g>`;
    // sobrancelha: a da direita (de quem olha) erguida
    if (sx > 0) g += `<path d="M ${cx - 60} ${cy - 54} Q ${cx + 2} ${cy - 146} ${cx + 80} ${cy - 96} Q ${cx + 6} ${cy - 122} ${cx - 56} ${cy - 36} Z" fill="${INK}" ${st(5)}/>`;
    else g += `<path d="M ${cx + 60} ${cy - 50} Q ${cx - 2} ${cy - 112} ${cx - 78} ${cy - 84} Q ${cx - 6} ${cy - 94} ${cx + 56} ${cy - 32} Z" fill="${INK}" ${st(5)}/>`;
  });
  // nariz e boca: lábios pintados, fechados e firmes (o meio sorriso da versão anterior lia como comédia no teste cego)
  g += `<path d="M 12 2 C 18 28 22 44 14 56 M -18 66 Q 0 80 22 64" fill="none" ${st(7, shade(sk, 0.46))}/><path d="M -6 -8 L -8 44" fill="none" stroke="${skL}" stroke-width="9" stroke-linecap="round" opacity="0.5"/>`;
  g += `<path d="M -54 114 Q -28 96 -2 105 Q 26 95 56 110 Q 28 119 0 118 Q -28 120 -54 114 Z" fill="#9E1B32" ${st(6)}/><path d="M -49 116 Q 2 154 52 113 Q 26 121 0 120 Q -26 122 -49 116 Z" fill="#C2253F" ${st(6)}/><path d="M -12 132 Q 4 137 20 131" fill="none" stroke="#FFB3BF" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  g += `<path d="M -22 172 Q 0 182 24 170" fill="none" ${st(5, shade(sk, 0.5))} opacity="0.6"/>`;
  // cabelo da frente (repartido ao meio) e a coroa
  g += `<path d="M 0 -256 C -90 -256 -160 -196 -156 -30 C -138 -128 -86 -188 0 -214 C 86 -188 138 -128 156 -30 C 160 -196 90 -256 0 -256 Z" fill="${hair}" ${st(12)}/>`;
  g += `<path d="M -120 -150 Q -84 -206 -24 -226 M 120 -150 Q 84 -206 24 -226" fill="none" stroke="#4A4A5A" stroke-width="7" stroke-linecap="round" opacity="0.7"/>`;
  g += G(0, -246, 2.1, crownSvg(JEZ.gems, 1), -5);
  // a mão com o pincel de kohl, chegando ao canto do olho
  if (o.pincel !== false) {
    g += `<g transform="translate(-44 0)"><line x1="204" y1="-70" x2="446" y2="262" ${st(30)}/><line x1="232" y1="-32" x2="446" y2="262" stroke="#F0C04A" stroke-width="16" stroke-linecap="round"/><line x1="236" y1="-30" x2="330" y2="100" stroke="#FFF2B8" stroke-width="5" stroke-linecap="round" opacity="0.8"/><line x1="204" y1="-70" x2="228" y2="-37" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>`;
    g += `<path d="M 300 640 C 300 470 330 330 366 232 L 452 268 C 440 380 452 520 470 640 Z" fill="${JEZ.robe}" ${st(13)}/><path d="M 356 262 L 452 302 L 462 262 L 370 222 Z" fill="url(#jzGold)" ${st(9)}/>`;
    g += `<path d="M 300 150 C 280 104 318 60 366 70 C 420 80 448 128 430 180 C 418 226 376 252 340 236 C 316 224 306 188 300 150 Z" fill="${sk}" ${st(12)}/>`;
    g += `<path d="M 386 96 C 420 112 436 150 424 188 C 414 222 380 244 348 236 C 392 214 408 150 386 96 Z" fill="${skD}" opacity="0.6"/>`;
    g += `<path d="M 296 86 C 270 96 262 128 284 146 C 304 158 330 140 328 112 C 326 92 312 82 296 86 Z" fill="${sk}" ${st(11)}/><path d="M 352 96 Q 378 108 388 136 M 334 128 Q 362 142 370 170" fill="none" ${st(7, shade(sk, 0.5))}/></g>`;
  }
  return g;
}
// Cabeça de cão de rua rosnando, de perfil, olhando para a direita: quase só silhueta, com o olho em fenda,
// a gengiva e os dentes à mostra. Sem pupila redonda nem língua rosa, que deixavam o bicho simpático (teste cego de 29/11).
// A ponta do focinho fica em (478, 124); a nuca em (-8, 196). o: cor, rim (luz de borda), rot, flip.
function caoRosnando(x, y, s, o = {}) {
  const c = o.cor || '#04060F', rim = o.rim || '#5E8CFF', id = 'cao' + (++_capaId);
  const TOPO = 'M -40 262 C -32 232 -22 210 -8 196 C 4 150 30 118 70 100 L 40 4 L 82 14 L 130 78 C 152 72 174 66 204 64 C 220 74 232 86 244 94 L 400 112 L 432 110 C 456 104 480 112 478 130';
  let g = `<defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>`;
  g += `<path d="M 246 204 L 340 172 L 446 156 L 440 270 L 300 238 Z" fill="#5A0E1A"/>`;   // o fundo da boca (sem língua: de fora, ela deixava o bicho bobo)
  g += `<path d="M -80 480 C -74 400 -62 320 -40 262 C -32 232 -22 210 -8 196 C 4 150 30 118 70 100 L 40 4 L 82 14 L 130 78 C 152 72 174 66 204 64 C 220 74 232 86 244 94 L 400 112 L 432 110 C 456 104 480 112 478 130 C 478 144 468 152 452 152 L 430 160 L 340 176 C 320 170 304 170 292 178 L 246 204 L 300 236 L 420 268 C 440 270 448 286 440 296 C 434 304 424 304 412 302 L 250 298 C 226 304 208 322 202 350 L 196 480 Z" fill="${c}"/>`;
  g += `<path d="${TOPO}" fill="none" stroke="${rim}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity="0.55" filter="url(#${id})"/>`;
  g += `<path d="${TOPO}" fill="none" stroke="${rim}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>`;
  g += `<path d="M 46 14 L 74 44 L 82 14" fill="none" stroke="${rim}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>`;   // a dobra da orelha
  g += `<path d="M 292 178 C 304 170 320 170 340 176 L 430 160 L 452 152" fill="none" stroke="#9C2134" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;   // a gengiva
  // dentes de cima: molares pequenos, o canino grande e os da frente; os de baixo, o canino e os molares
  g += [[306, 180, 16], [326, 180, 18], [346, 178, 16], [366, 174, 14]].map(([tx, ty, h]) => `<path d="M ${tx - 10} ${ty} L ${tx + 10} ${ty - 2} L ${tx + 1} ${ty + h} Z" fill="#F4EFE0"/>`).join('');
  g += `<path d="M 398 168 L 424 164 C 424 190 418 212 404 226 C 402 206 400 188 398 168 Z" fill="#FFFFFF"/><path d="M 432 162 L 444 160 L 440 178 Z M 446 158 L 456 155 L 453 170 Z" fill="#F4EFE0"/>`;
  g += `<path d="M 372 258 L 396 262 C 394 240 390 222 382 208 C 376 224 374 240 372 258 Z" fill="#FFFFFF"/>` + [[318, 244, 14], [340, 250, 14], [416, 268, 12], [430, 272, 11]].map(([tx, ty, h]) => `<path d="M ${tx - 9} ${ty} L ${tx + 9} ${ty + 3} L ${tx} ${ty - h} Z" fill="#F4EFE0"/>`).join('');
  g += `<path d="M 410 222 Q 404 242 408 262" fill="none" stroke="#DFF0FF" stroke-width="3" stroke-linecap="round" opacity="0.6"/><path d="M 434 300 Q 432 322 436 342" fill="none" stroke="#DFF0FF" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`;   // a baba
  g += `<path d="M 262 110 Q 300 120 330 150 M 290 106 Q 326 116 356 142 M 322 108 Q 352 114 378 134" fill="none" stroke="${rim}" stroke-width="4" stroke-linecap="round" opacity="0.4"/>`;   // as rugas do focinho
  g += `<circle cx="214" cy="110" r="34" fill="${CAPA.ouro}" opacity="0.55" filter="url(#${id})"/><path d="M 180 94 L 248 116 L 232 128 L 196 120 Z" fill="#FFF3A0"/><path d="M 178 92 L 250 115" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;   // o olho em fenda, aceso
  return `<g transform="translate(${x} ${y}) rotate(${o.rot || 0}) scale(${o.flip ? -s : s} ${s})">${g}</g>`;
}
// Grão de filme por cima de tudo: tira o chapado de adesivo sem mudar as cores.
function capaGrao(w, h, op = 0.22) {
  const id = 'gr' + (++_capaId);
  return `<defs><filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect width="${w}" height="${h}" filter="url(#${id})" opacity="${op}" style="mix-blend-mode: soft-light"/>`;
}
// Miniatura 16:9: o nome e a frase à esquerda em cima, os cães embaixo, a rainha grande à direita.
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

// A carta com o selo de cera vermelho e o anel do rei, grande (a prova do crime: 1 Reis 21:8).
function cartaSelada(x, y, s, rot = -8) {
  let g = `<g filter="drop-shadow(-14px 20px 18px rgba(2,6,40,0.5))">${pergaminho(0, 0, 1, { aberto: 1, h: 420, selo: false })}</g>`;
  g += seloCera(26, 150, 1.05, { rot: 8 });
  g += `<g transform="translate(190 120) rotate(28)">${anelSelo(0, 0, 1.5)}</g>`;
  return G(x, y, s, g, rot);
}
function fundoAzul() {
  return capaFundo([[0, '#2E86FF'], [0.55, '#1A5FE0'], [1, '#0B2A90']]) + capaLuz(1340, 520, 820, '#7FD4FF', 0.85) + capaLuz(1340, 470, 420, '#FFFFFF', 0.5);
}
const rainhaDireita = (o = {}) => `<g transform="translate(${o.x || 1360} ${o.y || 600}) scale(${o.s || 1.3}) rotate(${o.r ?? -4})" filter="drop-shadow(-18px 22px 20px rgba(2,6,40,0.55))">${rainhaRetrato({ olhar: o.olhar || [-0.25, 0.1], luz: '#9BE0FF' })}</g>`;
// ===================================================================================== v2 (2026-11-30)
// O Giovanni não gostou da v1 (rainha e cães colados num azul chapado). A leitura cega das capas do nascimento já
// tinha apontado os mesmos defeitos: fundo "com cara de adesivo", metades soltas, pose em vez de cena. A v2 é uma
// cena só: o começo de algo que o vídeo continua. O azul fica (é a cor que a busca não usa), mas vira céu e muro.
// A = a janela, sem texto (o padrão do curso); B = a mesma cena com "JEZABEL" (só o texto muda: A×B mede o nome);
// C = outra cena, sem texto: a mão dela selando a carta, com Nabote na vinha ao fundo (A×C mede a cena).
const arcoJ = (x, r, topo, base) => `M ${x - r} ${base} L ${x - r} ${topo + r} A ${r} ${r} 0 0 1 ${x + r} ${topo + r} L ${x + r} ${base} Z`;
const WJ = { x: 1300, r: 350, topo: 46, base: 770 };
// Jezabel na janela do palácio, de olhos pintados (2 Reis 9:30), olhando para baixo; no pé do muro de Jezreel, os
// cães olhando para ela (1 Reis 21:23; 2 Reis 9:35-36). Céu de fim de tarde: azul em cima, laranja no horizonte.
function cenaJanela(o = {}) {
  const INK = CAPA.ink, { x, r, topo, base } = WJ, n = o.noite, PAL = n ? { base: '#34426F', line: '#232E55' } : { base: '#55689F', line: '#3B4A80' }, id = 'cj' + (++_capaId), k = n ? 1.18 : 1;
  let s = capaFundo(n ? [[0, '#06103A'], [0.45, '#123A9A'], [0.7, '#2F6FD0'], [0.86, '#E58A4E'], [1, '#FF6A13']] : [[0, '#0C4BC8'], [0.42, '#2F8DFF'], [0.66, '#8FCFFF'], [0.82, '#FFD9A6'], [1, '#FF8F3E']]);
  s += capaLuz(260, 1040, 700, '#FFA552', 0.9, 1.7, 0.75);
  // o muro baixo de Jezreel, longe, contra o horizonte
  s += `<path d="M -120 1100 L -120 1000 ${Array.from({ length: 10 }, (_, i) => `L ${-120 + i * 90} 1000 L ${-120 + i * 90} 976 L ${-76 + i * 90} 976 L ${-76 + i * 90} 1000`).join(' ')} L 820 1000 L 820 1100 Z" fill="#1B2556" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  // o palácio: o muro alto à direita, com a quina pegando a luz do horizonte
  s += `<defs><clipPath id="${id}m"><rect x="760" y="-200" width="1440" height="1500"/></clipPath></defs><g clip-path="url(#${id}m)">${muro(760, -200, 2200, 1300, PAL, 77, 96)}</g>` + `<rect x="760" y="-200" width="30" height="1500" fill="#FFB066" opacity="0.45"/><line x1="760" y1="-200" x2="760" y2="1300" stroke="${INK}" stroke-width="10"/>`;
  s += `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.35"/></linearGradient></defs><rect x="760" y="-200" width="1440" height="1500" fill="url(#${id}s)"/>`;
  s += capaLuz(x, 430, 640, '#FFB45C', 0.42);
  // a janela: moldura de pedra, o quarto aceso por dentro, a cortina, ela
  s += `<path d="${arcoJ(x, r + 52, topo - 40, base)}" fill="#8EA2D8" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/><path d="${arcoJ(x, r + 52, topo - 40, base)}" fill="none" stroke="#C9D6FF" stroke-width="6" opacity="0.5" transform="translate(-6 -6)"/>`;
  s += `<defs><radialGradient id="${id}q" cx="50%" cy="42%" r="62%"><stop offset="0" stop-color="#FFEBB0"/><stop offset="0.5" stop-color="#FFA646"/><stop offset="1" stop-color="#A93E16"/></radialGradient><clipPath id="${id}c"><path d="${arcoJ(x, r, topo, base)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id}c)"><rect x="${x - r}" y="${topo}" width="${2 * r}" height="${base - topo}" fill="url(#${id}q)"/>`;
  [-1, 1].forEach((sd) => { const x0 = x + sd * r; s += `<path d="M ${x0} ${topo} C ${x0 - sd * 150} ${topo + 260} ${x0 - sd * 90} ${base - 260} ${x0 - sd * 130} ${base} L ${x0} ${base} Z" fill="#5E1A36" stroke="${INK}" stroke-width="8"/><path d="M ${x0 - sd * 40} ${topo + 120} C ${x0 - sd * 120} ${topo + 300} ${x0 - sd * 80} ${base - 220} ${x0 - sd * 100} ${base}" fill="none" stroke="#FF9A5A" stroke-width="6" opacity="0.55"/>`; });
  s += `<g transform="translate(${x - 10} 452) scale(0.84) rotate(-4)">${rainhaRetrato({ olhar: [-0.75, 0.7], luz: '#9BE0FF', quente: '#FFC26A' })}</g></g>`;
  s += `<path d="${arcoJ(x, r, topo, base)}" fill="none" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  // o parapeito e o pano pendurado
  const x0 = x - r - 70, w = 2 * r + 140;
  s += `<path d="M ${x0 + 60} ${base + 34} L ${x0 + w - 60} ${base + 34} L ${x0 + w - 60} ${base + 120} L ${x} ${base + 160} L ${x0 + 60} ${base + 120} Z" fill="#5E1A36" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path d="M ${x0 + 60} ${base + 100} L ${x} ${base + 140} L ${x0 + w - 60} ${base + 100}" fill="none" stroke="#E4B750" stroke-width="12"/>`;
  s += `<rect x="${x0}" y="${base - 8}" width="${w}" height="48" rx="12" fill="#7F93CB" stroke="${INK}" stroke-width="10"/>`;
  // os cães, embaixo à esquerda, olhando para a janela
  s += caoRosnando(470, 880, 0.62 * k, { rot: -30, cor: '#0A1030', rim: '#FFC27A' }) + caoRosnando(230, 830, 0.76 * k, { rot: -33, cor: '#060A1C', rim: '#FFC27A' }) + caoRosnando(-60, 830, 0.92 * k, { rot: -30, cor: '#03050D', rim: '#FFC27A' });
  return s + capaVinheta(n ? 0.5 : 0.34, '46%', '44%', '86%');
}
function miniA() { return cenaJanela() + capaGrao(1920, 1080); }
// D: o que a leitura cega de 30/11 pediu: o nome grande, como o maior texto do quadro, e a cena mais escura e séria.
function miniD() { return cenaJanela({ noite: true }) + capaTexto([{ t: 'JEZABEL', w: 800, traco: 0.13, fill: 'ouro' }], { x: 56, y: 56, rot: -3 }) + capaGrao(1920, 1080); }
function miniB() { return cenaJanela() + capaTexto([{ t: 'JEZABEL', w: 640, traco: 0.14, fill: 'ouro' }], { x: 70, y: 64, rot: -3 }) + capaGrao(1920, 1080); }

// C: ela, em primeiro plano, com a carta selada na mão (1 Reis 21:8), olhando para Nabote, que está na vinha ao fundo,
// desfocado, sem saber (1 Reis 21:1-3).
function miniC() {
  const id = 'mc' + (++_capaId), INK = CAPA.ink, sk = JEZ.skin, skD = shade(sk, 0.66), st = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let s = `<defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="4"/></filter><linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C55D8"/><stop offset="1" stop-color="#2F8DFF" stop-opacity="0"/></linearGradient></defs>`;
  s += `<g filter="url(#${id})">${vinhaW(0, { hora: 'dia', semPalacio: true })}<rect x="-500" y="-60" width="2920" height="560" fill="url(#${id}c)" opacity="0.9"/>${fig({ x: 470, y: 900, s: 0.95, c: NABOTE, t: 0 }).tudo}</g>`;
  s += capaLuz(1420, 520, 620, '#FFE9A8', 0.5) + capaVinheta(0.3, '55%', '50%', '85%');
  s += `<g transform="translate(1440 610) scale(1.02) rotate(-3)" filter="drop-shadow(-18px 22px 20px rgba(2,6,40,0.5))">${rainhaRetrato({ olhar: [-0.85, 0.15], luz: '#9BE0FF', pincel: false })}</g>`;
  // a carta, presa pela mão dela, com o selo do rei à vista
  let c = `<g filter="drop-shadow(-16px 22px 18px rgba(2,6,40,0.5))">${pergaminho(0, 0, 1, { aberto: 1, h: 400 })}</g>` + seloCera(0, 150, 0.78, { rot: 8 });
  // a mão dela segura o rolo de baixo; a manga desce para fora do quadro
  c += `<path d="M 150 196 L 246 160 L 430 540 L 250 600 Z" fill="${JEZ.robe}" ${st(11)}/><path d="M 136 180 L 236 142 L 254 190 L 154 228 Z" fill="url(#jzGold)" ${st(8)}/>`;
  c += `<g transform="translate(176 132)"><path d="M -66 -10 C -86 -56 -46 -100 4 -90 C 54 -80 80 -36 66 14 C 54 56 14 78 -20 64 C -44 54 -56 30 -66 -10 Z" fill="${sk}" ${st(11)}/><path d="M 20 -86 C 56 -66 74 -28 60 8 C 50 36 20 54 -10 52 C 34 28 46 -36 20 -86 Z" fill="${skD}" opacity="0.6"/><path d="M -46 -2 Q -12 12 26 4 M -40 26 Q -10 38 20 30" fill="none" stroke="${shade(sk, 0.5)}" stroke-width="6" stroke-linecap="round"/></g>`;
  s += G(950, 700, 1.25, c, -10);
  return s + capaGrao(1920, 1080);
}
// Capa vertical (TikTok e Instagram; 1080×1920): o nome no terço de cima (a grade não mostra título), o box embaixo
// dele, a rainha no meio e os cães subindo dos lados. Tudo no miolo 3:4 (y 240 a 1680); canto de baixo à esquerda livre.
function capaVertical() {
  let s = `<defs><linearGradient id="cfV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E86FF"/><stop offset="0.55" stop-color="#1A5FE0"/><stop offset="1" stop-color="#0B2A90"/></linearGradient></defs><rect x="-400" y="-400" width="1880" height="2720" fill="url(#cfV)"/>`;
  s += capaLuz(560, 1220, 820, '#7FD4FF', 0.85) + capaLuz(560, 1160, 420, '#FFFFFF', 0.5);
  s += `<g transform="translate(548 1300) scale(1.25) rotate(-3)" filter="drop-shadow(-18px 22px 20px rgba(2,6,40,0.55))">${rainhaRetrato({ olhar: [0, 0.12], luz: '#9BE0FF' })}</g>`;
  s += caoRosnando(1196, 1690, 0.9, { rot: 38, flip: true, cor: '#0A1030', rim: '#A9CCFF' }) + caoRosnando(-84, 1700, 1.0, { rot: -40, cor: '#03050D', rim: '#A9CCFF' });
  s += `<rect x="-400" y="-400" width="1880" height="2720" fill="url(#cvV)"/><defs><radialGradient id="cvV" cx="50%" cy="55%" r="75%"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.42"/></radialGradient></defs>`;
  s += capaTexto([{ t: 'JEZABEL', w: 900, traco: 0.14, fill: 'ouro' }], { x: 540, y: 250, rot: -2, anchor: 'middle' });
  s += caixaTexto('SEM TÚMULO', 540, 520, 640, { centro: true, rot: -3 });
  return s + capaGrao(1080, 1920);
}
