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
  if (o.voando) g += `<path d="M -190 -120 C -260 -330 -200 -520 -120 -600 C -150 -470 -120 -380 -60 -330 C -40 -480 40 -580 120 -620 C 70 -500 80 -400 120 -330 C 190 -420 290 -450 330 -440 C 250 -380 220 -280 200 -120 Z" fill="${hair}" ${st(13)}/><path d="M -150 -300 C -180 -420 -150 -500 -110 -560 M 40 -420 C 60 -500 90 -560 110 -590 M 200 -300 C 230 -360 270 -400 300 -420" fill="none" stroke="${o.luz || '#8FD8FF'}" stroke-width="8" stroke-linecap="round" opacity="0.6"/>`;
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
    const cx = sx * 74, cy = -38, su = o.susto, ic = id + (sx < 0 ? 'l' : 'r');
    const e = su ? `M ${cx - sx * 48} ${cy + 2} Q ${cx - sx * 6} ${cy - 58} ${cx + sx * 50} ${cy - 14} Q ${cx + sx * 8} ${cy + 46} ${cx - sx * 48} ${cy + 2} Z` : `M ${cx - sx * 46} ${cy + 4} Q ${cx - sx * 8} ${cy - 38} ${cx + sx * 48} ${cy - 12} Q ${cx + sx * 10} ${cy + 28} ${cx - sx * 46} ${cy + 4} Z`;
    const ir = su ? 17 : 24;
    let q = `<path d="M ${cx - sx * 52} ${cy - 6} Q ${cx - sx * 6} ${cy - 62} ${cx + sx * 62} ${cy - 32} Q ${cx + sx * 12} ${cy - 42} ${cx - sx * 46} ${cy + 2} Z" fill="#6A2FA0" opacity="0.92"/>`;   // sombra na pálpebra
    q += `<clipPath id="${ic}"><path d="${e}"/></clipPath><path d="${e}" fill="#FFFFFF"/><g clip-path="url(#${ic})">` +
      `<circle cx="${f1(cx + lx * 13)}" cy="${f1(cy - 6 + ly * 8)}" r="${ir}" fill="#4A2C14"/><circle cx="${f1(cx + lx * 13)}" cy="${f1(cy - 6 + ly * 8)}" r="${ir}" fill="none" stroke="#1E1008" stroke-width="5"/><circle cx="${f1(cx + lx * 13)}" cy="${f1(cy - 6 + ly * 8)}" r="${su ? 8 : 11}" fill="#0B0705"/><circle cx="${f1(cx + lx * 13 - 7)}" cy="${f1(cy - 13 + ly * 8)}" r="5.5" fill="#FFFFFF"/>` +
      (su ? '' : `<path d="M ${cx - 60} ${cy - 44} L ${cx + 60} ${cy - 44} L ${cx + 60} ${cy - 14 - (sx > 0 ? 4 : 0)} L ${cx - 60} ${cy - 18 + (sx > 0 ? 4 : 0)} Z" fill="#6A2FA0"/>`) + `</g>`;   // pálpebra baixa: olhar de cima
    q += su ? `<path d="M ${cx - sx * 48} ${cy + 2} Q ${cx - sx * 6} ${cy - 56} ${cx + sx * 50} ${cy - 14} L ${cx + sx * 76} ${cy - 40}" fill="none" ${st(12)}/><path d="M ${cx + sx * 50} ${cy - 14} Q ${cx + sx * 8} ${cy + 44} ${cx - sx * 48} ${cy + 2}" fill="none" ${st(8)}/>`
      : `<path d="M ${cx - sx * 46} ${cy + 4} Q ${cx - sx * 8} ${cy - 34} ${cx + sx * 48} ${cy - 12} L ${cx + sx * 74} ${cy - 38}" fill="none" ${st(13)}/><path d="M ${cx + sx * 48} ${cy - 12} Q ${cx + sx * 14} ${cy + 26} ${cx - sx * 46} ${cy + 4}" fill="none" ${st(9)}/>`;
    q += `<path d="M ${cx + sx * 32} ${cy - 23} l ${sx * 13} ${-17} M ${cx + sx * 14} ${cy - 29} l ${sx * 8} ${-18}" fill="none" ${st(6)}/>`;                  // cílios
    g += `<g transform="translate(${cx} ${cy}) scale(1.16) translate(${-cx} ${-cy})">${q}</g>`;
    // sobrancelha: a da direita (de quem olha) erguida
    if (su) g += `<path d="M ${cx - sx * 58} ${cy - 112} Q ${cx + sx * 4} ${cy - 162} ${cx + sx * 78} ${cy - 100}" fill="none" ${st(24)}/>`;
    else if (sx > 0) g += `<path d="M ${cx - 60} ${cy - 54} Q ${cx + 2} ${cy - 146} ${cx + 80} ${cy - 96} Q ${cx + 6} ${cy - 122} ${cx - 56} ${cy - 36} Z" fill="${INK}" ${st(5)}/>`;
    else g += `<path d="M ${cx + 60} ${cy - 50} Q ${cx - 2} ${cy - 112} ${cx - 78} ${cy - 84} Q ${cx - 6} ${cy - 94} ${cx + 56} ${cy - 32} Z" fill="${INK}" ${st(5)}/>`;
  });
  // nariz e boca: lábios pintados, fechados e firmes (o meio sorriso da versão anterior lia como comédia no teste cego)
  g += `<path d="M 12 2 C 18 28 22 44 14 56 M -18 66 Q 0 80 22 64" fill="none" ${st(7, shade(sk, 0.46))}/><path d="M -6 -8 L -8 44" fill="none" stroke="${skL}" stroke-width="9" stroke-linecap="round" opacity="0.5"/>`;
  if (o.susto) g += `<path d="M -44 104 Q 0 86 44 104 Q 52 172 0 188 Q -52 172 -44 104 Z" fill="#3A0A14" stroke="#B0203A" stroke-width="12" stroke-linejoin="round"/><path d="M -44 104 Q 0 86 44 104 Q 52 172 0 188 Q -52 172 -44 104 Z" fill="none" ${st(5)}/><path d="M -34 110 Q 0 98 34 110 L 32 122 Q 0 112 -32 122 Z" fill="#FFFDF2"/><path d="M -22 168 Q 0 160 22 168 Q 10 182 0 182 Q -10 182 -22 168 Z" fill="#C2465A"/>`;
  else g += `<path d="M -54 114 Q -28 96 -2 105 Q 26 95 56 110 Q 28 119 0 118 Q -28 120 -54 114 Z" fill="#9E1B32" ${st(6)}/><path d="M -49 116 Q 2 154 52 113 Q 26 121 0 120 Q -26 122 -49 116 Z" fill="#C2253F" ${st(6)}/><path d="M -12 132 Q 4 137 20 131" fill="none" stroke="#FFB3BF" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  g += `<path d="M -22 172 Q 0 182 24 170" fill="none" ${st(5, shade(sk, 0.5))} opacity="0.6"/>`;
  // cabelo da frente (repartido ao meio) e a coroa
  g += `<path d="M 0 -256 C -90 -256 -160 -196 -156 -30 C -138 -128 -86 -188 0 -214 C 86 -188 138 -128 156 -30 C 160 -196 90 -256 0 -256 Z" fill="${hair}" ${st(12)}/>`;
  g += `<path d="M -120 -150 Q -84 -206 -24 -226 M 120 -150 Q 84 -206 24 -226" fill="none" stroke="#4A4A5A" stroke-width="7" stroke-linecap="round" opacity="0.7"/>`;
  if (!o.semCoroa) g += G(0, -246, 2.1, crownSvg(JEZ.gems, 1), -5);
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
// ===================================================================================== v2 (2026-11-29)
// O Giovanni não gostou da v1 (rainha e cães colados num azul chapado). A leitura cega das capas do nascimento já
// tinha apontado os mesmos defeitos: fundo "com cara de adesivo", metades soltas, pose em vez de cena. A v2 é uma
// cena só: o começo de algo que o vídeo continua. O azul fica (é a cor que a busca não usa), mas vira céu e muro.
// janelaA = a janela, sem texto; janelaB = a mesma com "JEZABEL"; cartaC = ela com a carta e Nabote ao fundo; janelaD = escura,
// com o nome grande. Saíram de uso em 29/11 (v3, abaixo), mas ficam aqui para refazer a comparação.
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
function janelaA() { return cenaJanela() + capaGrao(1920, 1080); }
// D: o que a leitura cega de 29/11 pediu: o nome grande, como o maior texto do quadro, e a cena mais escura e séria.
function janelaD() { return cenaJanela({ noite: true }) + capaTexto([{ t: 'JEZABEL', w: 800, traco: 0.13, fill: 'ouro' }], { x: 56, y: 56, rot: -3 }) + capaGrao(1920, 1080); }
function janelaB() { return cenaJanela() + capaTexto([{ t: 'JEZABEL', w: 640, traco: 0.14, fill: 'ouro' }], { x: 70, y: 64, rot: -3 }) + capaGrao(1920, 1080); }

// C: ela, em primeiro plano, com a carta selada na mão (1 Reis 21:8), olhando para Nabote, que está na vinha ao fundo,
// desfocado, sem saber (1 Reis 21:1-3).
function cartaC() {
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
// ===================================================================================== v3 (2026-11-29)
// O Giovanni não gostou da v2 e escolheu refazer do zero pelo caminho "coroa caída": na leitura cega, o rosto de
// desenho pareceu infantil ao lado das miniaturas realistas do nicho, e o nome grande em amarelo foi o que ganhou o olho.
// Herói: a coroa dela caída no pátio, à noite, como o vídeo mostra depois da queda (2 Reis 9:33); um cão chegando
// (2 Reis 9:35-36); o nome grande. o.texto: a palavra; o.luz: 'lua' (azul, a cor que a busca não usa) ou 'tocha' (âmbar).
// A coroa dela em tamanho de miniatura: ouro com volume, gemas lapidadas, uma ponta torta da queda. (0, 0) = meio da base.
function coroaGrande(o = {}) {
  const INK = CAPA.ink, id = 'cg' + (++_capaId), st = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let g = `<defs><linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset="0.35" stop-color="#F2C24A"/><stop offset="0.75" stop-color="#C98A22"/><stop offset="1" stop-color="#8A5A12"/></linearGradient>` +
    `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B23A"/><stop offset="1" stop-color="#7A4A0E"/></linearGradient>` +
    `<radialGradient id="${id}r" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#FF8FA0"/><stop offset="0.5" stop-color="#C2253F"/><stop offset="1" stop-color="#5E0E1E"/></radialGradient>` +
    `<radialGradient id="${id}a" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#BFE2FF"/><stop offset="0.5" stop-color="#2383E2"/><stop offset="1" stop-color="#0A2E66"/></radialGradient></defs>`;
  // o lado de dentro, visto por cima da borda de trás
  g += `<path d="M -270 4 Q 0 -46 270 4 Q 0 28 -270 4 Z" fill="#3A2408" ${st(8)}/>`;
  // as pontas (a da direita entortou na queda)
  const pontas = 'M -276 2 L -300 -168 L -206 -44 L -140 -232 L -72 -40 L 0 -292 L 72 -40 L 140 -232 L 206 -44 L 344 -126 L 276 2 Q 0 40 -276 2 Z';
  g += `<path d="${pontas}" fill="url(#${id}o)" ${st(13)}/>`;
  g += `<path d="M -282 -18 L -296 -150 M -150 -200 L -122 -110 M -12 -250 L 6 -150" fill="none" stroke="#FFF8D0" stroke-width="9" stroke-linecap="round" opacity="0.8"/>`;
  g += `<path d="M 238 -70 L 270 -96 M 252 -40 L 290 -66" fill="none" stroke="#7A4A0E" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;   // amassado
  // a faixa da frente, com volume e lavrado
  g += `<path d="M -280 0 Q 0 42 280 0 L 284 92 Q 0 138 -284 92 Z" fill="url(#${id}f)" ${st(13)}/>`;
  g += `<path d="M -276 18 Q 0 60 276 18" fill="none" stroke="#FFE58A" stroke-width="7" opacity="0.7"/><path d="M -280 76 Q 0 120 280 76" fill="none" stroke="#5A3608" stroke-width="6" opacity="0.7"/>`;
  g += Array.from({ length: 15 }, (_, k) => { const x = -252 + k * 36, y = 50 + 22 * (1 - (x / 280) ** 2); return `<circle cx="${x}" cy="${f1(y)}" r="5" fill="#FFE58A" opacity="0.75"/>`; }).join('');
  // as gemas: rubi no meio, safiras dos lados, pérolas nas pontas
  const gema = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx + 10}" ry="${ry + 10}" fill="#C98A22" ${st(8)}/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${f})" ${st(6)}/><path d="M ${x - rx * 0.5} ${y - ry * 0.35} L ${x - rx * 0.1} ${y - ry * 0.65} L ${x + rx * 0.15} ${y - ry * 0.3} Z" fill="#FFFFFF" opacity="0.85"/>`;
  g += gema(0, 62, 48, 36, id + 'r') + gema(-160, 50, 30, 24, id + 'a') + gema(160, 50, 30, 24, id + 'a');
  g += [[-300, -168], [-140, -232], [0, -292], [140, -232], [344, -126]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="#F6EEDC" ${st(8)}/><circle cx="${x - 7}" cy="${y - 8}" r="8" fill="#FFFFFF"/>`).join('');
  return G(o.x || 0, o.y || 0, o.s || 1, g, o.rot || 0);
}
function cenaCoroa(o = {}) {
  const INK = CAPA.ink, tocha = o.luz === 'tocha', id = 'cc' + (++_capaId), cx = 1020, cy = 730;
  const luz = tocha ? '#FFA03C' : '#8FB4FF', rim = tocha ? '#FFC27A' : '#A9CCFF', chao = tocha ? '#33180C' : '#0C1840';
  let s = capaFundo(tocha ? [[0, '#140806'], [1, '#2A1208']] : [[0, '#030820'], [1, '#0A1640']]);
  // a base do muro do palácio, no escuro, e o vão do portão
  s += `<rect x="-400" y="-400" width="2720" height="720" fill="${tocha ? '#1A0C06' : '#050B26'}"/>` + Array.from({ length: 4 }, (_, r) => Array.from({ length: 9 }, (_, i) => `<rect x="${-120 + i * 250 + (r % 2) * 120}" y="${16 + r * 76}" width="236" height="66" rx="8" fill="${tocha ? '#24120A' : '#0A143A'}"/>`).join('')).join('');
  s += `<path d="M 1440 320 L 1440 110 C 1440 20 1690 20 1690 110 L 1690 320 Z" fill="#000" opacity="0.6"/>`;
  // o chão: lajes irregulares em perspectiva
  s += `<rect x="-400" y="320" width="2720" height="1100" fill="${chao}"/><line x1="-400" y1="320" x2="2320" y2="320" stroke="${INK}" stroke-width="8"/>`;
  const fil = [320, 372, 440, 528, 644, 800, 1010, 1300], r = rng(5);
  fil.slice(0, -1).forEach((y, k) => { const y2 = fil[k + 1], esc = (y - 260) / 260; s += `<line x1="-400" y1="${y}" x2="2320" y2="${y}" stroke="#000" stroke-width="${f1(2 + esc * 2)}" opacity="0.45"/>`;
    for (let x = -300 + r() * 200; x < 2300; x += 220 * esc + r() * 120 * esc + 60) { const dx = (x - 960) * 0.18; s += `<line x1="${f1(x)}" y1="${y}" x2="${f1(x + dx)}" y2="${y2}" stroke="#000" stroke-width="${f1(2 + esc * 1.6)}" opacity="0.4"/>`; if (r() < 0.3) s += `<path d="M ${f1(x + 30)} ${f1(y + 4)} L ${f1(x + 30 + 90 * esc)} ${f1(y + 4)} L ${f1(x + 30 + 90 * esc + dx * 0.4)} ${f1(y2 - 4)} L ${f1(x + 30 + dx * 0.4)} ${f1(y2 - 4)} Z" fill="#FFFFFF" opacity="0.025"/>`; } });
  // a luz que cai de cima (da janela dela, lá no alto) e a poça de luz em volta da coroa
  s += `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${luz}" stop-opacity="0.3"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></linearGradient></defs><path d="M 860 -100 L 1200 -100 L 1520 900 L 520 900 Z" fill="url(#${id}b)"/>`;
  s += capaLuz(cx, cy + 50, 660, luz, 0.6, 1.3, 0.5) + capaLuz(cx, cy + 40, 300, '#FFFFFF', 0.2, 1.4, 0.5);
  // o brinco dela, solto no chão, e a sombra da coroa
  s += `<g transform="translate(560 930) rotate(-24) scale(1 0.6)"><circle r="40" fill="none" stroke="${INK}" stroke-width="20"/><circle r="40" fill="none" stroke="#F4C84A" stroke-width="10"/></g>`;
  s += `<ellipse cx="${cx + 30}" cy="${cy + 118}" rx="320" ry="56" fill="#000" opacity="0.5"/>`;
  s += `<g filter="drop-shadow(0 0 30px ${tocha ? 'rgba(255,170,60,0.5)' : 'rgba(255,220,130,0.38)'})">${coroaGrande({ x: cx, y: cy + 30, s: 1.0, rot: -12 })}</g>`;
  s += capaMotas(560, 340, 980, 520, 22, 11, tocha ? '#FFD9A0' : '#CFE0FF', 0.5);
  // um cão chegando pela direita, do escuro
  s += caoRosnando(2010, 520, 1.0, { flip: true, rot: 10, cor: tocha ? '#0A0503' : '#02040E', rim });
  s += capaVinheta(0.66, '52%', '62%', '76%');
  if (o.texto) s += capaTexto([{ t: o.texto, w: o.w || 980, traco: 0.12, fill: 'ouro' }], { x: 66, y: 40, rot: -2 });
  return s + capaGrao(1920, 1080, 0.2);
}
// v3 (coroa caída) saiu de uso em 29/11: escura, com o nome gigante repetindo o título e um objeto parado. O Giovanni
// apontou que fugia do curso. cenaCoroa fica aqui só para refazer a comparação.

// ===================================================================================== v4 (2026-11-29): pelo curso
// Checklist da aula 01 do módulo 06 (MARK1, projetos/pregaai-pesquisa/seo-publicacao/material.md, seção 1.8):
// 1. cor: imagem clara; céu ciano (a busca é toda âmbar e escura), destaque quente na pele e no ouro;
// 2. cena: 2 a 4 elementos com algo acontecendo: ela pinta os olhos na janela (2 Reis 9:30), os cães embaixo olham para ela;
// 3. foco: o rosto dela grande, no terço da direita; 4. texto: A sem texto, B com "SEM TÚMULO" pequeno num canto
// (não repete o título); 5. teste no tamanho do celular; 6. o traço e a fonte do canal.
// Título e miniatura se completam: o título diz que a morte foi anunciada anos antes; a imagem mostra o instante antes.
// A×B mede o texto; A×C mede a cor do céu (ciano contra laranja de fim de tarde).

// Cabeça de cão de rua de perfil, olhando para a direita, rosnando: orelha em pé, focinho de cachorro, olho âmbar.
// (0, 0) = meio do crânio; o pescoço desce até y ~300.
function caoCabeca(x, y, s, o = {}) {
  const INK = CAPA.ink, pelo = o.pelo || '#7A6150', escuro = shade(pelo, 0.72), claro = o.claro || '#A68A70', st = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let g = '';
  g += `<path d="M -150 320 C -150 200 -120 90 -86 30 L -40 300 Z" fill="${escuro}" ${st(10)}/>`;   // o pescoço atrás
  g += `<path d="M -74 -40 L -46 -176 L 20 -70 Z" fill="${escuro}" ${st(10)}/><path d="M -54 -66 L -40 -140 L -2 -76 Z" fill="#5A3C34"/>`;   // a orelha de trás
  // a cabeça: nuca, crânio, testa, focinho aberto, maxilar e o pescoço
  g += `<path d="M -110 300 C -120 180 -104 80 -78 10 C -62 -52 -20 -86 40 -84 C 82 -82 104 -62 120 -40 L 236 -26 C 262 -22 270 4 254 18 L 150 44 C 136 46 126 50 118 58 L 222 58 C 236 60 236 78 220 82 L 92 112 C 70 150 60 220 64 310 Z" fill="${pelo}" ${st(12)}/>`;
  g += `<path d="M 120 -40 L 236 -26 C 250 -24 256 -16 256 -8 L 140 0 C 128 -14 124 -28 120 -40 Z" fill="${claro}" opacity="0.9"/>`;   // o focinho mais claro
  g += `<path d="M 118 58 L 150 44 L 254 18 L 244 34 L 222 58 Z" fill="#5A1420"/><path d="M 132 52 Q 180 40 232 50" fill="none" stroke="#9C2134" stroke-width="7" stroke-linecap="round"/>`;   // a boca por dentro
  g += `<path d="M 226 20 L 236 18 L 230 46 Z M 196 28 L 206 26 L 202 44 Z M 168 36 L 176 34 L 172 48 Z" fill="#FFFDF2" ${st(3)}/><path d="M 206 58 L 214 58 L 210 40 Z M 180 58 L 188 58 L 184 44 Z M 156 58 L 163 58 L 160 47 Z" fill="#FFFDF2" ${st(3)}/>`;   // dentes
  g += `<ellipse cx="248" cy="-16" rx="20" ry="15" fill="#1A1412" ${st(5)}/><ellipse cx="242" cy="-21" rx="6" ry="4" fill="#FFFFFF" opacity="0.7"/>`;   // o nariz
  g += `<path d="M 150 -30 Q 180 -40 214 -30 M 160 -18 Q 186 -22 210 -16" fill="none" stroke="${escuro}" stroke-width="5" stroke-linecap="round"/>`;   // as rugas do focinho
  g += `<path d="M -6 -82 L 26 -214 L 84 -76 Z" fill="${pelo}" ${st(12)}/><path d="M 16 -96 L 30 -168 L 62 -92 Z" fill="#B07A6E"/>`;   // a orelha da frente, em pé
  g += `<path d="M 44 -30 Q 74 -50 100 -32 Q 74 -18 44 -30 Z" fill="#F0B030" ${st(6)}/><circle cx="76" cy="-33" r="8" fill="#1A1412"/><path d="M 36 -54 L 104 -46" ${st(9)}/>`;   // o olho bravo
  g += `<path d="M -60 120 L -40 150 L -70 170 L -44 200 L -76 222" fill="none" stroke="${escuro}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;   // o pelo eriçado
  return `<g transform="translate(${x} ${y}) rotate(${o.rot || 0}) scale(${o.flip ? -s : s} ${s})">${g}</g>`;
}
function cenaCurso(o = {}) {
  const INK = CAPA.ink, tarde = o.ceu === 'tarde', id = 'cv' + (++_capaId), X = 1330, R = 400, TOPO = 24, BASE = 860;
  let s = capaFundo(tarde ? [[0, '#FF6A2A'], [0.55, '#FFA640'], [1, '#FFE29A']] : [[0, '#0FA4F0'], [0.55, '#5AD0FF'], [1, '#BFF1FF']]);
  s += capaLuz(260, 260, 520, '#FFFFFF', tarde ? 0.35 : 0.45);
  // o chão do pátio, à esquerda, e o muro do palácio, de pedra clara, ao sol
  s += `<defs><clipPath id="${id}m"><rect x="860" y="-200" width="1400" height="1500"/></clipPath></defs><g clip-path="url(#${id}m)">${muro(860, -200, 2260, 1300, tarde ? { base: '#F4C48C', line: '#C08A52' } : { base: '#F4D8AA', line: '#C9A273' }, 77, 100)}</g>`;
  s += `<rect x="860" y="-200" width="46" height="1500" fill="#000" opacity="0.12"/><line x1="860" y1="-200" x2="860" y2="1300" stroke="${INK}" stroke-width="10"/>`;
  // a janela: moldura clara, o quarto escuro por dentro (o rosto dela se destaca), ela pintando os olhos
  s += `<path d="${arcoJ(X, R + 50, TOPO - 40, BASE)}" fill="${tarde ? '#FFE0B0' : '#FFF0D2'}" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  s += `<defs><radialGradient id="${id}q" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="#9A4A3A"/><stop offset="0.6" stop-color="#5A2028"/><stop offset="1" stop-color="#2A0C14"/></radialGradient><clipPath id="${id}c"><path d="${arcoJ(X, R, TOPO, BASE)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id}c)"><rect x="${X - R}" y="${TOPO}" width="${2 * R}" height="${BASE - TOPO}" fill="url(#${id}q)"/>`;
  s += `<g transform="translate(${X - 20} 516) scale(0.94) rotate(-4)">${rainhaRetrato({ olhar: [-0.85, 0.8], luz: tarde ? '#FFD27A' : '#BFF1FF', quente: '#FFC26A' })}</g></g>`;
  s += `<path d="${arcoJ(X, R, TOPO, BASE)}" fill="none" stroke="${INK}" stroke-width="11" stroke-linejoin="round"/>`;
  s += `<rect x="${X - R - 70}" y="${BASE - 10}" width="${2 * R + 140}" height="54" rx="12" fill="${tarde ? '#FFE0B0' : '#FFF0D2'}" stroke="${INK}" stroke-width="10"/><rect x="${X - R - 60}" y="${BASE + 30}" width="${2 * R + 120}" height="14" fill="#000" opacity="0.12"/>`;
  // os cães, no pátio, olhando para a janela
  s += caoCabeca(560, 900, 0.95, { rot: -26, pelo: '#5E4E44', claro: '#8A7462' });
  s += caoCabeca(150, 840, 1.18, { rot: -30 });
  if (o.texto) s += capaTexto([{ t: o.texto, w: o.w || 600, traco: 0.15, fill: 'ouro' }], { x: 56, y: 48, rot: -3 });
  return s + capaGrao(1920, 1080, 0.14);
}
// v4 saiu de uso em 29/11: passava no checklist da aula 01 do módulo 06, mas falhava na aula 07 do módulo
// "Hackeando a Mente do Espectador" (rosto neutro não gera clique; a miniatura precisa provocar emoção e criar pergunta),
// tinha três áreas de cor grandes em vez de uma dominante e os cães cortados na borda.

// ===================================================================================== v5 (2026-11-29): curso inteiro
// Aula 07 (emoção visual): um rosto com emoção forte e exagerada; surpresa é a que mais gera clique. É o que o vídeo
// mostra na queda (2 Reis 9:33): ela cai de olhos arregalados, e a coroa voa. Micro-história (7.7): ela olha para
// algo embaixo; lá estão os cães (1 Reis 21:23). Pré-clique (aula 01): conflito (rainha × cães), promessa de sentir
// algo, curiosidade (o que aconteceu?) e, com o título, a lacuna (anunciada anos antes). Fórmula dos maiores canais (7.6):
// um rosto, uma cor dominante, no máximo 2 palavras. Manual (seções 10 a 12): foco único, nada cortado nas bordas.
// Os cães agora têm corpo e ficam inteiros no quadro.
function caoInteiro(x, y, s, o = {}) {
  // corpo sentado, de lado, olhando para cima à direita; (x, y) = onde as patas tocam o chão
  const INK = CAPA.ink, pelo = o.pelo || '#7A6150', escuro = shade(pelo, 0.72), st = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let g = `<ellipse cx="10" cy="6" rx="190" ry="22" fill="#000" opacity="0.18"/>`;
  g += `<path d="M -160 0 C -190 -60 -170 -160 -110 -210 C -60 -250 10 -270 40 -330 L 120 -300 C 110 -230 90 -170 80 -100 L 90 0 Z" fill="${pelo}" ${st(12)}/>`;   // corpo e peito
  g += `<path d="M -150 -10 C -200 -30 -240 -10 -250 30" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M -150 -10 C -200 -30 -240 -10 -250 30" fill="none" stroke="${escuro}" stroke-width="14" stroke-linecap="round"/>`;   // o rabo
  g += `<path d="M 20 -150 L 30 -4 L 70 -4 L 74 -150 Z" fill="${escuro}" ${st(10)}/><path d="M 60 -160 L 74 -4 L 114 -4 L 104 -170 Z" fill="${pelo}" ${st(10)}/>`;   // as patas da frente
  g += `<path d="M -120 -20 C -130 -90 -60 -120 -20 -80 C 0 -50 -10 -10 -30 0 Z" fill="${escuro}" ${st(10)}/>`;   // a coxa de trás
  g += `<g transform="translate(70 -330) rotate(-28) scale(0.62)">${caoCabeca(0, 0, 1, { pelo, claro: o.claro }).replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '')}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">${g}</g>`;
}
function cenaSusto(o = {}) {
  const INK = CAPA.ink, laranja = o.cor === 'laranja', base = laranja ? [[0, '#FF7A1A'], [1, '#FFB347']] : [[0, '#00A8F0'], [1, '#6FDCFF']];
  let s = capaFundo(base) + capaLuz(1240, 430, 620, '#FFFFFF', 0.55);
  // riscos de movimento: ela está caindo
  s += [[1010, 60, 380], [1090, 0, 300], [1500, 40, 420], [1580, 120, 300], [960, 380, 240], [1640, 420, 260]].map(([x, y, h]) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + h}" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity="0.45"/>`).join('');
  // a coroa voando, solta da cabeça
  s += `<g opacity="0.55">${[0, 1, 2].map((k) => `<path d="M ${1400 - k * 34} ${330 + k * 30} l -70 60" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`;
  s += G(1500, 290, 2.6, crownSvg(JEZ.gems, 1), 28);
  // ela, inclinada, de olhos arregalados, olhando para baixo, para os cães
  s += `<g transform="translate(1250 600) scale(0.96) rotate(-14)" filter="drop-shadow(-18px 24px 22px rgba(2,30,70,0.35))">${rainhaRetrato({ olhar: [-0.7, 0.9], luz: laranja ? '#FFE0A0' : '#CFF4FF', quente: '#FFC26A', pincel: false, susto: true, semCoroa: true })}</g>`;
  // os cães, inteiros, no chão, embaixo à esquerda, rosnando para cima
  s += caoCabeca(700, 930, 0.86, { rot: -24, pelo: '#5E4E44', claro: '#8A7462' }) + caoCabeca(300, 860, 1.08, { rot: -28 });
  if (o.texto) s += capaTexto([{ t: o.texto, w: o.w || 640, traco: 0.15, fill: 'ouro' }], { x: 60, y: 54, rot: -3 });
  return s + capaGrao(1920, 1080, 0.12);
}
// v5 (o susto na queda) saiu de uso em 29/11: o Giovanni pediu o molde das capas do Ei Nerd.

// ===================================================================================== v6 (2026-11-29): molde Ei Nerd
// O canal principal do instrutor do curso (24 capas recentes lidas em 29/11): a cena do assunto à esquerda, um rosto
// reagindo com emoção forte à direita, olhando para a cena; 1 ou 2 palavras grandes embaixo à esquerda (branco e
// amarelo, contorno preto); seta vermelha no detalhe; moldura com borda amarela, laranja e vermelha; o selo do canal
// no canto de cima. Aqui: a cena é Jezabel na janela, de olhos pintados, e os cães embaixo (2 Reis 9:30; 1 Reis 21:23);
// quem reage é o homem que foi enterrá-la, assustado, como no começo do vídeo (2 Reis 9:35; aos 0:05).
function moldura(W = 1920, H = 1080) {
  const id = 'md' + (++_capaId), r = 40, m = 14;
  const rr = `M ${m + r} ${m} H ${W - m - r} A ${r} ${r} 0 0 1 ${W - m} ${m + r} V ${H - m - r} A ${r} ${r} 0 0 1 ${W - m - r} ${H - m} H ${m + r} A ${r} ${r} 0 0 1 ${m} ${H - m - r} V ${m + r} A ${r} ${r} 0 0 1 ${m + r} ${m} Z`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE600"/><stop offset="0.5" stop-color="#FF9A00"/><stop offset="1" stop-color="#FF3B00"/></linearGradient></defs>` +
    `<path d="M -50 -50 H ${W + 50} V ${H + 50} H -50 Z ${rr}" fill="#111111" fill-rule="evenodd"/><path d="${rr}" fill="none" stroke="url(#${id})" stroke-width="26"/>`;
}
function seloCanal(x, y) {
  return `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="300" height="70" rx="16" fill="#FFFFFF" stroke="${CAPA.ink}" stroke-width="6"/>` +
    `<g transform="translate(16 13) scale(0.22)">${fishGlyph('#2383E2', '#FFFFFF')}</g><g transform="translate(112 21) scale(0.27)">${wordmark('#14213D')}</g></g>`;
}
// Seta vermelha de contorno branco, no estilo das capas do Ei Nerd: uma curva só (quadrática) com a ponta alinhada à
// direção final da curva. (x0, y0) início, (cx, cy) controle, (x1, y1) a ponta.
function seta(x0, y0, cx, cy, x1, y1, o = {}) {
  const w = o.w || 26, L = o.ponta || 74, a = Math.atan2(y1 - cy, x1 - cx), ux = Math.cos(a), uy = Math.sin(a);
  const bx = x1 - ux * L * 0.8, by = y1 - uy * L * 0.8;                       // onde o corpo termina, dentro da ponta
  const p1 = [x1 - ux * L - uy * L * 0.62, y1 - uy * L + ux * L * 0.62], p2 = [x1 - ux * L + uy * L * 0.62, y1 - uy * L - ux * L * 0.62];
  const corpo = `M ${x0} ${y0} Q ${cx} ${cy} ${f1(bx)} ${f1(by)}`, ponta = `M ${x1} ${y1} L ${f1(p1[0])} ${f1(p1[1])} L ${f1(p2[0])} ${f1(p2[1])} Z`;
  return `<g filter="drop-shadow(0 6px 6px rgba(0,0,0,0.35))"><path d="${corpo}" fill="none" stroke="#FFFFFF" stroke-width="${w + 18}" stroke-linecap="round"/><path d="${ponta}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>` +
    `<path d="${corpo}" fill="none" stroke="#E5191E" stroke-width="${w}" stroke-linecap="round"/><path d="${ponta}" fill="#E5191E" stroke="#E5191E" stroke-width="4" stroke-linejoin="round"/></g>`;
}
// Crânio (sem o maxilar de baixo), de frente e um pouco virado, no traço do canal. (x, y) = o meio.
function cranio(x, y, s, rot = 0) {
  const INK = CAPA.ink, st = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let g = `<ellipse cx="0" cy="56" rx="78" ry="12" fill="#000" opacity="0.25"/>`;
  g += `<path d="M -70 10 C -84 -60 -40 -96 0 -96 C 40 -96 84 -60 70 10 C 66 30 54 40 44 44 L 40 58 L -40 58 L -44 44 C -54 40 -66 30 -70 10 Z" fill="#F2EAD8" ${st(9)}/>`;
  g += `<path d="M 40 -80 C 64 -60 72 -24 64 8" fill="none" stroke="#C9BCA0" stroke-width="12" stroke-linecap="round" opacity="0.8"/>`;
  g += `<path d="M -48 -14 C -48 -36 -18 -40 -12 -18 C -8 -2 -24 10 -38 8 C -46 6 -48 -4 -48 -14 Z M 48 -14 C 48 -36 18 -40 12 -18 C 8 -2 24 10 38 8 C 46 6 48 -4 48 -14 Z" fill="#2A1E1A"/>`;   // as órbitas
  g += `<path d="M 0 14 L -10 32 L 10 32 Z" fill="#2A1E1A"/>`;   // o nariz
  g += `<path d="M -32 44 L 32 44 M -16 44 L -16 58 M 0 44 L 0 58 M 16 44 L 16 58" fill="none" ${st(5)}/>`;   // os dentes
  g += `<path d="M -26 -70 l 10 16 l -8 10" fill="none" stroke="#B5A584" stroke-width="4" stroke-linecap="round"/>`;   // uma rachadura
  return G(x, y, s, g, rot);
}
function cenaEiNerd(o = {}) {
  const INK = CAPA.ink, ciano = o.ceu === 'ciano', noite = o.ceu === 'noite', WX = 560, WR = 250, WT = 56, WB = 600, id = 'en' + (++_capaId);
  const CEUS = { laranja: [[0, '#FF6A1A'], [0.55, '#FFA03A'], [1, '#FFD98A']], ciano: [[0, '#0FA4F0'], [1, '#8FE3FF']], verde: [[0, '#00B37A'], [1, '#8FF0C8']],
    roxo: [[0, '#5A1FC8'], [1, '#A77BFF']], noite: [[0, '#0B1A4A'], [0.6, '#1E3F8F'], [1, '#3A66C0']] };
  let s = capaFundo(CEUS[o.ceu || 'laranja']);
  if (noite) s += `<circle cx="1760" cy="150" r="58" fill="#F6EFD6"/><circle cx="1784" cy="136" r="52" fill="#1A3478"/>` + capaLuz(1330, 820, 520, '#FFB04A', 0.6);
  // o palácio: o muro à esquerda, com a janela alta
  s += `<defs><clipPath id="${id}m"><rect x="-100" y="-100" width="1230" height="1300"/></clipPath></defs><g clip-path="url(#${id}m)">${muro(-100, -100, 1130, 1300, noite ? { base: '#7A6A78', line: '#4A3E50' } : ciano ? { base: '#F2D6A8', line: '#C9A273' } : { base: '#EDBE84', line: '#BE8A52' }, 31, 96)}</g>`;
  s += `<defs><linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A1A08" stop-opacity="0.35"/><stop offset="0.6" stop-color="#3A1A08" stop-opacity="0"/><stop offset="1" stop-color="#FFB45C" stop-opacity="0.25"/></linearGradient></defs><rect x="-100" y="-100" width="1230" height="1300" fill="url(#${id}l)"/>` + capaLuz(WX, 330, 520, '#FFD27A', 0.35);
  s += `<rect x="1100" y="-100" width="30" height="1300" fill="#000" opacity="0.14"/><line x1="1130" y1="-100" x2="1130" y2="1300" stroke="${INK}" stroke-width="10"/>`;
  s += `<path d="${arcoJ(WX, WR + 34, WT - 26, WB)}" fill="#FFF0D2" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>`;
  s += `<defs><radialGradient id="${id}q" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="#9A4A3A"/><stop offset="1" stop-color="#2A0C14"/></radialGradient><clipPath id="${id}c"><path d="${arcoJ(WX, WR, WT, WB)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id}c)"><rect x="${WX - WR}" y="${WT}" width="${2 * WR}" height="${WB - WT}" fill="url(#${id}q)"/><g transform="translate(${WX - 6} 350) scale(0.64) rotate(-3)">${rainhaRetrato({ olhar: [0.6, 0.7], luz: '#FFE0A0', quente: '#FFC26A' })}</g></g>`;
  s += `<path d="${arcoJ(WX, WR, WT, WB)}" fill="none" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/><rect x="${WX - WR - 44}" y="${WB - 8}" width="${2 * WR + 88}" height="40" rx="10" fill="#FFF0D2" stroke="${INK}" stroke-width="9"/>`;
  // os cães, embaixo da janela, olhando para ela
  s += caoInteiro(760, 1040, 0.74, { flip: true });
  // o crânio dela, entre os cães, com o brinco ao lado (2 Reis 9:35)
  s += cranio(950, 985, 1.05, -8) + `<g transform="translate(1040 1018) rotate(-20) scale(1 0.62)"><circle r="26" fill="none" stroke="${INK}" stroke-width="15"/><circle r="26" fill="none" stroke="#F4C84A" stroke-width="7"/></g>`;
  // a seta vermelha no crânio
  if (!o.limpo) s += seta(1100, 500, 1110, 760, 1000, 874);
  /* seta antiga removida */
  // quem reage: o homem que foi enterrá-la, assustado, olhando para a janela
  // a tocha dele (no vídeo, eles vão à noite, com tocha)
  if (o.tocha || noite) s += `<g transform="translate(1250 380)"><line x1="0" y1="0" x2="-30" y2="420" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><line x1="0" y1="0" x2="-30" y2="420" stroke="#8A5A33" stroke-width="14" stroke-linecap="round"/><path d="M -6 -10 C -50 -70 -10 -120 0 -170 C 20 -120 60 -80 14 -10 Z" fill="#FFB02E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M 0 -20 C -18 -54 0 -84 4 -110 C 14 -80 26 -56 8 -20 Z" fill="#FFF1A0"/></g>` + capaLuz(1250, 260, 260, '#FFC24A', 0.5);
  s += retrato({ x: o.close ? 1560 : 1580, y: o.close ? 640 : 560, s: o.close ? 1.5 : 1.18, skin: '#B98256', hair: '#2F2622', cover: '#EFE6DA', robe: '#D9CEC0', mood: 'espanto', look: o.camera ? [-0.15, 0.05] : [-1, -0.35], lado: 1, luz: noite ? '#FFC870' : '#FFE7B0', suor: true });
  if (o.texto !== false) s += capaTexto([{ t: 'SEM', w: 330, traco: 0.16, fill: '#FFFFFF' }, { t: 'TÚMULO', w: 560, traco: 0.16, fill: 'ouro' }], { x: 64, y: 700, rot: -3, gap: 0.04 });
  if (o.espelho) s = `<g transform="translate(1920 0) scale(-1 1)">${s}</g>`;
  if (o.limpo) return s;   // só a cena, sem seta, moldura e selo: referência de composição para a arte de IA
  return s + capaGrao(1920, 1080, 0.1) + moldura() + seloCanal(46, 40);
}
const codigoA = () => cenaEiNerd();
const codigoB = () => cenaEiNerd({ texto: false });
const codigoC = () => cenaEiNerd({ ceu: 'ciano' });
// variações do modelo B (sem texto) pedidas em 29/11: miniatura-v.html?v=<n>
const VARIACOES_B = [{}, { ceu: 'verde' }, { ceu: 'roxo' }, { camera: true }, { close: true }, { espelho: true }, { ceu: 'noite' }];
const miniV = (n) => cenaEiNerd({ texto: false, ...VARIACOES_B[n] });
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

// Referências para a arte de IA (29/11/2026): a composição e a identidade da Jezabel.
const refLayout = () => cenaEiNerd({ texto: false, limpo: true });
const refJezabel = () => `<rect x="-400" y="-400" width="2720" height="1880" fill="#E9E4DA"/><g transform="translate(960 560) scale(1.05)">${rainhaRetrato({ olhar: [-0.3, 0.5], pincel: false })}</g>`;

// ===================================================================================== v7 (2026-11-29): arte de IA
// O Giovanni escolheu "Só IA" para a arte desta miniatura (29/11/2026), depois de seis versões por código: o que dá
// vontade de clicar nas capas do Ei Nerd é a arte renderizada, e o manual do curso (seção 9) ensina a gerá-la com IA.
// Regra dele, do mesmo dia: não usar a OpenRouter para gerar arte; da próxima vez, as ferramentas do próprio Claude.
// A arte (miniatura-arte.jpg; os prompts em miniatura-arte.prompt.txt) mostra os nossos personagens com luz e volume: o homem
// que foi enterrá-la, apavorado (o foco: rosto com emoção forte); Jezabel na janela, pintando os olhos (2 Reis 9:30);
// o cão e o crânio com os brincos dela (1 Reis 21:23; 2 Reis 9:35). O texto, a seta, a moldura e o selo entram por código.
// o: seta (false tira), texto (palavras num banner, embaixo à esquerda), arte (outro arquivo)
function miniArte(o = {}) {
  // a arte cabe dentro da moldura (27 px de cada lado), para a borda não cortar o crânio nem o cão
  let s = `<image href="${o.arte || 'miniatura-arte.jpg'}" x="24" y="14" width="1872" height="1052" preserveAspectRatio="xMidYMid slice"/>`;
  if (o.seta !== false) s += seta(1092, 376, 1172, 632, 966, 752, { w: 30, ponta: 86 });
  if (o.texto) s += faixaTexto(o.texto);
  return s + moldura() + seloCanal(46, 40);
}
// Banner amarelo inclinado com a palavra em preto, itálico pesado (o texto das capas do Ei Nerd), embaixo à esquerda.
function faixaTexto(linhas) {
  const INK = CAPA.ink; let g = '', y = 0;
  linhas.forEach(([t, w, cor]) => {
    const sz = Math.round((w / measure(t, "100px 'Gasoek One'")) * 100), h = sz * 1.04;
    g += `<g transform="translate(0 ${f1(y)}) skewX(-10)"><rect x="-60" y="0" width="${w + 120}" height="${f1(h)}" fill="${cor || '#FFE600'}" stroke="${INK}" stroke-width="8"/><text x="24" y="${f1(h * 0.5 + sz * 0.355)}" font-family="'Gasoek One'" font-size="${sz}" fill="${INK}">${esc(t)}</text></g>`;
    y += h - 4;
  });
  return `<g transform="translate(40 ${f1(1040 - y)}) rotate(-3)" filter="drop-shadow(0 10px 10px rgba(0,0,0,0.45))">${g}</g>`;
}
const miniA = () => miniArte();
const miniB = () => miniArte({ seta: false });
const miniC = () => miniArte({ texto: [['SEM', 250, '#FFFFFF'], ['TÚMULO', 470]] });

// ===================================================================================== opções de curiosidade (2026-11-29)
// O Giovanni, sobre a v7: "ainda não está despertando curiosidade". Diagnóstico: ela mostra tudo (rainha, cão, crânio
// e homem), então não sobra pergunta. Pelo curso (módulo bônus, aulas 01 e 07.7; manual, seção 8), cada opção abaixo
// abre uma lacuna: dá contexto e esconde a resposta. Tudo por código em cima da mesma arte (recorte, zoom, desfoque).
const ARTE = { f: 'miniatura-arte.jpg', w: 2752, h: 1536, s: 1052 / 1536, x: 24 - (2752 * 1052 / 1536 - 1872) / 2, y: 14 };
// A arte com zoom k: o ponto (px, py) da composição-base (a do miniArte) vai parar em (qx, qy).
function arteZoom(k, px, py, qx, qy) {
  return `<image href="${ARTE.f}" x="${f1(qx - (px - ARTE.x) * k)}" y="${f1(qy - (py - ARTE.y) * k)}" width="${f1(ARTE.w * ARTE.s * k)}" height="${f1(ARTE.h * ARTE.s * k)}"/>`;
}
const arteBase = () => arteZoom(1, 0, 0, 0, 0);
// Um pedaço da arte desfocado dentro de um círculo de contorno amarelo (o "objeto coberto" do curso).
function circuloBorrado(cx, cy, r, o = {}) {
  const id = 'cb' + (++_capaId), b = o.blur || 34, m = b * 3 + 10;
  return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><clipPath id="${id}g"><circle cx="${cx}" cy="${cy}" r="${r + m}"/></clipPath>` +
    `<filter id="${id}f" filterUnits="userSpaceOnUse" x="${cx - r - 2 * m}" y="${cy - r - 2 * m}" width="${2 * (r + 2 * m)}" height="${2 * (r + 2 * m)}"><feGaussianBlur stdDeviation="${b}"/></filter></defs>` +
    `<g clip-path="url(#${id})"><g filter="url(#${id}f)"><g clip-path="url(#${id}g)">${o.conteudo || arteBase()}</g></g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.veu || '#F3D9A8'}" opacity="${o.veuOp ?? 0.25}"/></g>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${CAPA.ink}" stroke-width="26"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFE600" stroke-width="16"/>`;
}
function interrogacao(cx, cy, sz, o = {}) {
  return `<g filter="drop-shadow(0 8px 8px rgba(0,0,0,0.4))"><text x="${cx}" y="${f1(cy + sz * 0.36)}" text-anchor="middle" font-family="'Gasoek One'" font-size="${sz}" fill="${o.cor || '#E5191E'}" stroke="#FFFFFF" stroke-width="${f1(sz * 0.13)}" stroke-linejoin="round" paint-order="stroke fill" transform="rotate(${o.rot || 0} ${cx} ${cy})">?</text></g>`;
}
// Etiqueta amarela inclinada, centrada em (cx, cy): no máximo 2 palavras.
function etiqueta(t, cx, cy, w, o = {}) {
  const sz = Math.round((w / measure(t, "100px 'Gasoek One'")) * 100), h = sz * 1.06, W = w + sz * 0.5;
  return `<g transform="translate(${cx} ${cy}) rotate(${o.rot ?? -4})" filter="drop-shadow(0 10px 10px rgba(0,0,0,0.45))"><g transform="skewX(-10)"><rect x="${f1(-W / 2)}" y="${f1(-h / 2)}" width="${f1(W)}" height="${f1(h)}" fill="${o.cor || '#FFE600'}" stroke="${CAPA.ink}" stroke-width="9" stroke-linejoin="round"/>` +
    `<text x="0" y="${f1(sz * 0.355)}" text-anchor="middle" font-family="'Gasoek One'" font-size="${sz}" fill="${CAPA.ink}">${esc(t)}</text></g></g>`;
}
const fecho = (s) => s + moldura() + seloCanal(46, 40);
// Interrogação que brilha (as "?" das referências dele: objeto em destaque, seta clara e interrogações acesas).
function interrogacaoBrilho(cx, cy, sz, rot = 0) {
  const id = 'ib' + (++_capaId), y = f1(cy + sz * 0.36), t = `x="${cx}" y="${y}" text-anchor="middle" font-family="'Gasoek One'" font-size="${sz}" transform="rotate(${rot} ${cx} ${cy})"`;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.55" stop-color="#FFF27A"/><stop offset="1" stop-color="#FFC400"/></linearGradient><filter id="${id}f" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="${f1(sz * 0.11)}"/></filter></defs>` +
    `<text ${t} fill="#FFE600" stroke="#FFE600" stroke-width="${f1(sz * 0.34)}" stroke-linejoin="round" filter="url(#${id}f)" opacity="0.95">?</text>` +
    `<text ${t} fill="url(#${id})" stroke="${CAPA.ink}" stroke-width="${f1(sz * 0.1)}" stroke-linejoin="round" paint-order="stroke fill">?</text>`;
}
// O contorno do crânio na arte, em pixels da arte (traçado à mão sobre uma grade), e uma curva suave por ele.
const CRANIO_PTS = [[320, 75], [380, 82], [430, 100], [470, 125], [505, 165], [530, 200], [542, 240], [550, 280], [560, 300], [575, 320], [588, 345], [585, 365], [566, 378], [562, 400], [565, 465], [572, 492], [584, 520], [585, 550], [572, 574], [530, 583], [450, 588], [350, 588], [285, 582], [240, 576], [200, 567], [160, 550], [130, 520], [105, 480], [85, 430], [75, 380], [72, 330], [80, 290], [100, 250], [135, 200], [170, 160], [210, 125], [250, 97], [290, 80]].map(([x, y]) => [x + 740, y + 940]);
function curvaFechada(pts) {
  const n = pts.length; let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += ` C ${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
  }
  return d + ' Z';
}
// Um pedaço da arte recortado por um contorno (em pixels da arte), com zoom k: o ponto (u, v) da arte vai para (qx, qy).
// o.brilho: cor do halo em volta; o.sombra: false tira a sombra de contato.
function recorteArte(d, k, u, v, qx, qy, o = {}) {
  const id = 'ra' + (++_capaId), e = ARTE.s * k;
  const filtro = [o.brilho ? `drop-shadow(0 0 ${o.raio || 26}px ${o.brilho})` : '', o.sombra === false ? '' : 'drop-shadow(0 16px 14px rgba(70,25,0,0.5))'].filter(Boolean).join(' ');
  return `<g filter="${filtro}"><g transform="translate(${qx} ${qy}) scale(${f1(e * 1000) / 1000}) translate(${-u} ${-v})"><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>` +
    `<image href="${ARTE.f}" x="0" y="0" width="${ARTE.w}" height="${ARTE.h}" clip-path="url(#${id})"/></g></g>`;
}
const cranioRecorte = (k, qx, qy, o) => recorteArte(curvaFechada(CRANIO_PTS), k, 1067, 1528, qx, qy, o);   // (1067, 1528) = o meio da base do crânio
// a argola inteira que está no chão (elipse em volta dela), para pôr o brinco onde a moldura e o relógio do YouTube não cobrem
const brincoRecorte = (k, qx, qy, o) => recorteArte('M 1388 1500 A 74 36 0 1 0 1536 1500 A 74 36 0 1 0 1388 1500 Z', k, 1462, 1500, qx, qy, o);
// 1. A cena inteira com a prova em destaque: o crânio maior e aceso, seta grande e interrogações que brilham.
function opcao1() {
  let s = arteBase() + capaLuz(752, 850, 420, '#FFF6C8', 0.55);
  s += cranioRecorte(1.2, 752, 1042, { brilho: '#FFF3A0', raio: 30 });
  s += seta(1090, 300, 1190, 560, 968, 712, { w: 40, ponta: 112 });
  s += interrogacaoBrilho(512, 716, 175, -14) + interrogacaoBrilho(1014, 896, 140, 12) + interrogacaoBrilho(168, 420, 124, -10);
  return fecho(s);
}
// 2. O objeto como herói: recorte de perto, o crânio enorme e o brinco dela no chão, o cão ao lado; a rainha numa
// chamada redonda, com a seta e as interrogações ligando uma coisa à outra.
function opcao2() {
  const id = 'o2' + (++_capaId), cx = 1700, cy = 172, r = 150;
  let s = arteZoom(2.2, 100, 588, 24, 14);
  // sombra no alto, que esconde a barra das mangas dela (a janela fica logo acima do recorte)
  s += `<defs><linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A1E08" stop-opacity="0.92"/><stop offset="1" stop-color="#4A1E08" stop-opacity="0"/></linearGradient></defs><rect x="0" y="0" width="1920" height="120" fill="url(#${id}t)"/>`;
  s += capaLuz(1440, 660, 640, '#FFF6C8', 0.4);
  s += brincoRecorte(3.2, 930, 988, { brilho: '#FFF3A0', raio: 16 });
  // a rainha, numa chamada redonda de contorno amarelo
  s += `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g filter="drop-shadow(0 12px 14px rgba(40,10,0,0.5))"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#3A1410"/><g clip-path="url(#${id})">${arteZoom(1.0, 690, 285, cx, cy + 6)}</g>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${CAPA.ink}" stroke-width="26"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFE600" stroke-width="16"/></g>`;
  s += seta(1530, 130, 1290, 130, 1322, 322, { w: 36, ponta: 104 });
  s += interrogacaoBrilho(962, 640, 210, -10) + interrogacaoBrilho(1092, 196, 130, 12) + interrogacaoBrilho(822, 160, 110, -12);
  return fecho(s);
}
// 3. "O que ele viu?": o crânio coberto por um círculo desfocado com "?", a seta apontando para ele (mistério).
function opcao3() {
  let s = arteBase() + circuloBorrado(752, 878, 190, { blur: 44 }) + interrogacaoBrilho(752, 878, 290);
  s += seta(1090, 330, 1180, 600, 918, 742, { w: 36, ponta: 100 });
  return fecho(s);
}
// 4. Recorte: só a rainha, tranquila, e o homem em choque olhando para algo que ficou fora do quadro.
function opcao4() {
  let s = arteZoom(1.5, 480, 14, 24, 14);
  s += seta(1010, 640, 965, 850, 820, 990, { w: 36, ponta: 100 }) + interrogacaoBrilho(700, 955, 210, -8);
  return fecho(s);
}

// Capa vertical do curto 1 (Instagram e TikTok; 1080×1920): a arte da miniatura do longo, recortada em pé na rainha e
// no crânio, com o nome da história no terço de cima (a grade não mostra título). Tudo no miolo 3:4 (y 240 a 1680);
// canto de baixo à esquerda livre (o contador da grade). Sem referência e sem selo (regra das capas verticais).
function capaCurto1() {
  // a arte tem 2752×1536; em pé, de x 520 a ~1460 (a rainha e o crânio), um pouco abaixo do topo, para o nome não cobrir
  // o rosto dela; em cima, a mesma arte desfocada preenche
  const k = 1.15, x0 = -520 * k, y0 = 200;
  let s = `<image href="miniatura-arte.jpg" x="-900" y="-300" width="3400" height="1898" preserveAspectRatio="none" style="filter: blur(24px)" opacity="0.9"/>`;
  s += `<image href="miniatura-arte.jpg" x="${f1(x0)}" y="${y0}" width="${f1(2752 * k)}" height="${f1(1536 * k)}" preserveAspectRatio="none"/>`;
  s += `<defs><linearGradient id="cc1t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect x="0" y="${y0}" width="1080" height="90" fill="url(#cc1t)" opacity="0.5"/>`;
  s += `<defs><linearGradient id="cc1g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1020" stop-opacity="0.82"/><stop offset="0.3" stop-color="#0B1020" stop-opacity="0.15"/><stop offset="0.75" stop-color="#0B1020" stop-opacity="0"/><stop offset="1" stop-color="#0B1020" stop-opacity="0.55"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#cc1g)"/>`;
  s += capaTexto([{ t: 'JEZABEL', w: 960, traco: 0.13, fill: 'ouro' }], { x: 540, y: 250, rot: -2, anchor: 'middle' });
  return s;
}
