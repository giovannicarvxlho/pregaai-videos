// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/pilatos-lavou-as-maos/montar.cjs`.
// ====================================================================== comum.js
// Peças comuns do longo "Por que Pilatos lavou as mãos? As 7 tentativas" (16:9, 1920×1080), carregadas antes dos blocos
// de cenas pelo montar.cjs. Mesmo padrão do comum.js de jesus-dormiu-na-tempestade e me-afastei-de-deus. O boneco
// (fig, figGira), out(), kf, kf2, EZ, falar, piscar, tremor, riscos, raios, ciscos, passaros, muro, bandeira, cortina,
// lamparina, potinho estão no boneco-lib.js da raiz; cam, hills, cloud, rect, shade, rng, prog, lerp, clamp, E, f1, pop,
// flipX, measure, endCard no lib.js.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda (Anton, duas linhas) fica em y ~868 a ~1040: rosto e mão que importam
// ficam acima de y 840. Os cenários desenham de x -600 a 2520 e y -500 a 1500, para a câmera poder afastar e tremer.
// Toda cena devolve out(olhar(svg, cx, cy, zoom)) (ou out(svg)); cada peça abaixo devolve um texto svg.
// Regras do episódio: mãos sem dedos (o boneco já faz); braço sem quebrar (a mão não atravessa o ombro em linha reta:
// contorne com uma chave no meio; mão de quem gesticula na frente do peito); todo plano com movimento de câmera
// (aproxima na fala forte, afasta para revelar, empurrão rápido no corte); Jesus sem halo, rosto calmo, nunca em close
// com expressão forte; nada de sangue nem ferida na tela (o açoite e os tapas ficam fora de quadro: sombra, som, reação
// de quem vê); nada na tela que a Bíblia não diga; texto escrito só nos cartões (tentativa, versículo, mapa).
//
// ÍNDICE (assinaturas; o = objeto de opções, tudo opcional salvo dito o contrário)
//  1. limites e fala
//     LIMITES[k]                  início do bloco k + 1 (bloco k vai de LIMITES[k - 1] a LIMITES[k]; bloco k = parte k
//                                 do roteiro; PARTS[k - 1] é a 1ª frase do bloco k)
//     seg(i), fim(i), at(i)       início e fim da frase i; at(i) = seg(i) - 0,25 (o corte entra um pouco antes da fala)
//     sub(i, k)                   [início, fim] do bloco k da legenda da frase i
//     wt(i, 'palavra', d) = pw(i, 'palavra', d)   instante da palavra na frase i (lê o SEGS; vale ao carregar o bloco)
//     bocaDe(t, i), falaEntre(t, a, b)  abertura da boca (0 a 1) de quem fala a frase i, ou entre a e b
//     PI, mix(a, b, k), mix3([c0, c1, c2], k), suave(pontos, fechado), tinta(cor, op)
//     olhar(svg, wx, wy, z, sx, sy)  câmera: o ponto (wx, wy) vai ao centro do quadro, com zoom z e tremor (sx, sy)
//     brilho(x, y, r, op, id)     círculo de luz ('jzGlow' quente, 'jzGlowW' branca); iris(x, y, r); cz(v)
//     PE_LEGENDA, PL_DEFS (filtros plSil e plRim: silhueta escura e contorno frio)
//  2. personagens: PILATOS, SOLDADO(i), POVO(i), HERODES, JESUS, JESUS_MANTO, JESUS_PURPURA, SACERDOTE(i), BARRABAS,
//     MULHER (a mulher de Pilatos), MENSAGEIRO
//     jesusPreso(o)               Jesus com os pulsos amarrados (o do fig; o.c, o.maos, o.ponta)
//     face { espinhos: true }     a coroa de espinhos na cabeça (boneco-lib.js)
//  3. a sacada, o monte e a bacia (do gancho)
//     ceuFora(t, d), cidadeFora(dark), monteChao(dark), cruzSil(x, base, s, cor, o), monteGente(t, cor, filtro, T),
//     fora(t, d, perto): o céu, a cidade e o monte vistos da sacada (d = escuridão 0 a 1); GX, GY, GS, gw, noMonte,
//     CRUZ, LADO; sacada(), arcoD(m), cortinaV(x, y, w, h, t, cor, lado, vento), arcoPalacio(t, vento)
//     baciaTras(t, agito), baciaFrente(), gotas(t, x, y, n, k, seed, cair, op), BCX
//     pilatosBacia(t, P, m)       Pilatos lavando as mãos na bacia (P = {x, y, s}; m = {maoL, maoR, face, tilt, lean,
//                                 bob, agito, pingam}); MAO, lavaL(t, k), lavaR(t, k), PP
//  4. a mesa, os rolos e a sala
//     fundoMesa(t, luz), baciaGrande(t, o), ROLOS, ROLO, rolo(x, y, k, nome, dentro, o), pp(t, t0, d), miniBacia(k),
//     miniRecado(k), busto(c, s, o)
//     salaJulgamento(t)           a sala de dentro do palácio (João 18:33): parede, janela alta com luz, coluna e estandarte
//     marca(x, y, n, k, anel)     a marca dourada da tentativa n (k = escala; anel 0 a 1: o anel saindo)
//  5. o Pretório por fora: PRET (medidas), pretorioFora(t, o), cadeiraJuiz(x, y, s)
//  6. mapa: MAPA_PL, mapaTerra(t, o)
//  7. cartões: tentativa(t, t0, n, titulo, o) (abre cada tentativa), cartaoVersiculo(t, t0, texto, ref, o),
//     capitulo(t, t0, n, pergunta, o), medalha(txt, fs), seloN(x, y, s, n, op), lupa(x, y, r, op, o)
//  8. deitado e sentado: deita(o, rot, px, py, kx, ky, extra), sentado(o) (sentado no chão ou numa cadeira: o.y = assento)
//  9. memória, legenda, tela final e espera: memoria(inner, t, t0, o), comLegenda(cenas), telaFinal(t, t0), aguarda(t, k)
// 10. figurante e multidão: figP(x, y, s, c, t, o), multidao(t, o); celular(x, y, s, tela, rot)
//
// SONS (lista som de cada bloco: [instante, 'nome', volume 0 a 1] ou [t, 'nome', vol, duração] para ambiente):
//   da biblioteca assets/sons/: ver SONS (multidao, clamor, passos_b, passos_terra, porta, pano, pergaminho, pena,
//   tambor, carimbo, baque, slam, whoosh2, sino_grave, chicote_a, vento_a, brisa, passaros, coracao, riser, sugada,
//   toque, notificacao, tocha, agua, gole, escrita, espada, trompa_a, moedas...);
//   feitos no som.py do episódio: lavar (ambiente), gota, sai_agua, entra_agua, rajada (ambiente), voo (ambiente),
//   lanca, golpe, marca, junta, fim.

// ---------------------------------------------------------------------- 1. limites e fala
// bloco k = parte k do roteiro (narracao.txt); o bloco 7 é a pausa do app; o 13 termina no fim da fala
const LIMITES = [0, ...PARTS.slice(1).map((i) => SEGS[i][0] - 0.25), AUDIO_END + 0.2];
// abertura da boca de quem fala a frase i (ou um trecho dela), medida na narração
const bocaDe = (t, i) => falar(t, seg(i), fim(i));
const falaEntre = (t, a, b) => falar(t, a, b);
// palavra exata com folga para o gesto chegar junto. Lê o início de cada palavra direto do SEGS (5º item), e não do
// wordTime do lib.js, porque o CHUNKS que ele usa só nasce no index.html depois do scenes.js: assim o wt também
// funciona na hora em que o bloco carrega (na lista som, numa constante). Sem a palavra, devolve o início da frase.
function wt(i, w, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(w);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo) return ts[k] + d;
  return s[0] + d;
}
// mistura de duas cores hex (k de 0 a 1) e de três (k de 0 a 1 passando pela do meio)

const PI = Math.PI;
// instante da palavra w na frase i (lê o SEGS; funciona na hora em que o bloco carrega)
const pw = (i, w, d = 0) => wt(i, w, d - 0.04); // = wordTime do lib.js (0,04 s antes do início medido), como no gancho aprovado
// câmera: o ponto (wx, wy) do cenário vai para o centro do quadro, com zoom z e tremor (sx, sy)
const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
const hex2 = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
// íris: o quadro fica preto, menos um círculo de raio r em volta de (x, y)
const iris = (x, y, r) => (r > 1400 ? '' : r < 1 ? `<rect width="${W}" height="${H}" fill="#000"/>` : `<path d="M 0 0 H ${W} V ${H} H 0 Z M ${f1(x - r)} ${f1(y)} a ${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0 a ${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0 Z" fill="#000" fill-rule="evenodd"/>`);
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

// Texto do gancho no 1º quadro, no terço de cima, até ~3 s (Giovanni, 2026-12-07: "o texto inicial devia ficar mais
// destacado"). Fica até o fim da pergunta falada. Duas linhas em Anton: a de cima branca, a de baixo maior e dourada (o degradê das miniaturas do canal),
// com borda preta grossa, sombra dura e uma faixa escura atrás, porque o céu do começo é claro. Já está inteiro no
// o monte é desenhado num espaço próprio (topo em (960, 560)) e entra no cenário pequeno e longe
const GX = 1235, GY = 452, GS = 0.3;
const gw = (x, y) => [GX + (x - 960) * GS, GY + (y - 560) * GS]; // ponto do monte -> cenário
const noMonte = (inner) => `<g transform="translate(${f1(GX - 960 * GS)} ${f1(GY - 560 * GS)}) scale(${GS})">${inner}</g>`;
const CRUZ = { x: 960, base: 574, s: 0.64 }, LADO = [CRUZ.x + 30 * CRUZ.s, CRUZ.base - 330 * CRUZ.s]; // o lado do corpo, no espaço do monte
const cz = (v) => { const c = Math.round(255 * clamp(v)); return `rgb(${c},${c},${c})`; };
// céu de fora: dia claro que escurece (d de 0 a 1), sol que deixa de brilhar, nuvens
function ceuFora(t, d) {
  let s = `<rect x="-1200" y="-1000" width="4320" height="3100" fill="url(#jzSkyDay)"/>`;
  s += cloud(((260 + t * 7) % 2700) - 300, 250, 0.9, '#FFFFFF', '#E3E7EE') + cloud(((1180 + t * 5) % 2700) - 300, 130, 0.65, '#FFFFFF', '#E3E7EE');
  if (d > 0.004) {
    const id = 'plNoite' + (UID++);
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171A2A"/><stop offset="0.45" stop-color="#363A50"/><stop offset="0.62" stop-color="#5C5F74"/><stop offset="1" stop-color="#4A4C5E"/></linearGradient>` +
      `<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0.25" stop-color="${cz(E.inOut(prog(d, 0.3, 1)))}"/><stop offset="0.75" stop-color="${cz(E.inOut(prog(d, 0, 0.7)))}"/></linearGradient>` +
      `<mask id="${id}k"><rect x="-1200" y="-1000" width="4320" height="3100" fill="url(#${id}m)"/></mask><g mask="url(#${id}k)"><rect x="-1200" y="-1000" width="4320" height="3100" fill="url(#${id})"/></g>`;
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
function monteGente(t, col, filt, T = typeof T_PERF === 'function' ? T_PERF() : 1e9) {
  let s = cruzSil(690, 600, 0.5, col) + cruzSil(1230, 600, 0.5, col, { bow: -0.6 }) + cruzSil(CRUZ.x, CRUZ.base, CRUZ.s, col, { placa: true });
  // o soldado da lança, à direita da cruz do meio: a lança em pé; ele ergue, aponta e perfura o lado (João 19:34)
  const S = { x: 1130, y: 607, s: 0.36 };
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
// cortina que pega vento (v de 0 a 1): a barra balança mais e mais depressa
function cortinaV(x, y, w, h, t, cor, side, v = 0) {
  const sway = Math.sin(t * 1.3) * 12 + v * (44 + Math.sin(t * 6.1) * 24 + Math.sin(t * 9.7) * 9);
  let s = `<path d="M ${x} ${y} L ${x + w} ${y} C ${f1(x + w * 0.8 + sway * 0.6)} ${y + h * 0.4} ${f1(x + w * 0.5 + sway)} ${y + h * 0.7} ${f1(x + w * 0.55 + sway * 1.5)} ${y + h} L ${x} ${y + h} Z" fill="${cor}" ${stk(5.5)}/>`;
  for (let i = 1; i < 4; i++) s += `<path d="M ${f1(x + w * i * 0.18)} ${y + 10} Q ${f1(x + w * i * 0.16 + sway * 0.5)} ${y + h * 0.6} ${f1(x + w * i * 0.14 + sway)} ${y + h - 10}" stroke="${shade(cor, 0.8)}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return side < 0 ? flipX(x + w / 2, s) : s;
}
function arcoPalacio(t, vento = 0) {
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
  s += cortinaV(-70, -160, 200, 1300, t, '#6E1F2A', 1, vento) + cortinaV(1790, -160, 200, 1300, t + 1.3, '#6E1F2A', -1, vento);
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
// Braço sem quebrar: as mãos ficam sempre entre os ombros (|x| < 84), na frente do corpo. Ali o cotovelo cai para
// fora e para baixo em toda a trajetória; com a mão fora da linha do ombro e baixa, ele subia acima do ombro.
const BCX = 24; // centro da bacia no espaço do boneco
function pilatosBacia(t, P, m) {
  const L = fig({ ...P, c: PILATOS, t, bob: m.bob || 0, lean: m.lean || 0, tilt: m.tilt || 0, hx: m.hx || 0, face: m.face, armL: { to: m.maoL, hand: 'open' }, armR: { to: m.maoR, hand: 'open' } });
  const loc = (inner) => `<g transform="translate(${f1(P.x + (BCX - 50) * P.s)} ${f1(P.y)}) scale(${r3(P.s)})">${inner}</g>`;
  const q = (p) => [P.x + p[0] * P.s, P.y + p[1] * P.s];
  let s = L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + loc(baciaTras(t, m.agito ?? 1)) + L.bracoL + L.bracoR + loc(baciaFrente());
  const [bx, by] = q([BCX, -196]);
  if ((m.agito ?? 1) > 0.05) s += gotas(t, bx, by, 7, P.s, 0, false, m.agito ?? 1);
  if (m.pingam > 0.02) { const a = q(m.maoL), b = q(m.maoR); s += gotas(t, a[0], a[1] + 22 * P.s, 3, P.s, 0.2, true, m.pingam) + gotas(t, b[0], b[1] + 22 * P.s, 3, P.s, 0.6, true, m.pingam); }
  return s;
}
// as mãos na água (esfregando), erguidas na frente do peito (mostrando) e paradas no ar
const MAO = { mostraL: [-48, -248], mostraR: [58, -244], acentoL: [-56, -256], acentoR: [64, -252], arL: [BCX - 44, -226], arR: [BCX + 46, -224] };
const lavaL = (t, k = 1) => [BCX - 22 + 10 * Math.sin(t * 8.2) * k, -176 - 5 * Math.cos(t * 8.2) * k];
const lavaR = (t, k = 1) => [BCX + 24 - 10 * Math.sin(t * 8.2 + 0.7) * k, -175 + 5 * Math.cos(t * 8.2 + 0.7) * k];
const PP = { x: 520, y: 948, s: 1.04 };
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
  (o.cai || []).forEach((tc) => {
    if (t > tc - 0.42 && t < tc) { const k = (t - tc + 0.42) / 0.42; s += `<path d="M 0 ${f1(-560 + k * k * 520)} q -24 40 0 62 q 24 -22 0 -62 Z" fill="#AAD1FF" ${stk(5)}/><path d="M -6 ${f1(-560 + k * k * 520 + 36)} q -3 10 4 16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`; }
    if (t >= tc && t < tc + 0.9) {
      const p = (t - tc) / 0.9, e = E.out(p);
      s += `<ellipse cx="0" cy="12" rx="${f1(24 + 270 * e)}" ry="${f1(5 + 44 * e)}" fill="none" stroke="#FFFFFF" stroke-width="${f1(8 - 5 * p)}" opacity="${r3((1 - p) * 0.95)}"/>`;
      if (p < 0.5) for (let i = 0; i < 6; i++) { const a = (i - 2.5) * 0.42, q = p / 0.5; s += `<circle cx="${f1(Math.sin(a) * 150 * q)}" cy="${f1(8 - 150 * Math.sin(PI * q) * Math.cos(a * 0.6))}" r="${f1(12 - 5 * q)}" fill="#CFE6FF" ${stk(3.5)}/>`; }
    }
  });
  return s;
}
const ROLOS = [{ nome: 'Mateus', x: 330 }, { nome: 'Marcos', x: 750 }, { nome: 'Lucas', x: 1170 }, { nome: 'João', x: 1590 }];
const ROLO = { w: 306, h: 470, y: 470 }; // centro em y
// um rolo aberto, em pé: papel, as duas varetas com pontas de bronze, o nome e as linhas de escrita. dentro: o desenho
function rolo(x, y, k, nome, dentro, o = {}) {
  if (k <= 0.01) return '';
  const w = ROLO.w, h = ROLO.h, hl = o.hl || 0, dim = o.dim || 0, hh = h * lerp(0.1, 1, o.abre ?? 1), id = 'plRolo' + (UID++);
  let g = brilho(0, 0, 420, 0.75 * hl);
  g += `<rect x="${-w / 2 + 8}" y="${f1(-hh / 2 + 14)}" width="${w}" height="${f1(hh)}" rx="10" fill="#000" opacity="0.3"/>`;
  g += `<clipPath id="${id}"><rect x="${-w / 2}" y="${f1(-hh / 2)}" width="${w}" height="${f1(hh)}"/></clipPath><rect x="${-w / 2}" y="${f1(-hh / 2)}" width="${w}" height="${f1(hh)}" fill="#F3E6C8" ${stk(6)}/><g clip-path="url(#${id})">`;
  g += `<rect x="${-w / 2 + 3}" y="${-h / 2 + 3}" width="${w - 6}" height="${h - 6}" fill="url(#jzShBody)"/>`;
  g += `<path d="M ${-w / 2 + 3} ${-h / 2 + 40} l 18 -6 M ${w / 2 - 3} ${h / 2 - 90} l -22 5 M ${-w / 2 + 3} ${h / 2 - 150} l 14 4" stroke="#C9B48E" stroke-width="4" stroke-linecap="round"/>`;
  g += `<text x="0" y="${-h / 2 + 96}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="50" letter-spacing="-0.5" fill="#3A2A1C">${nome}</text><path d="M -70 ${-h / 2 + 116} L 70 ${-h / 2 + 116}" stroke="#8E2F45" stroke-width="6" stroke-linecap="round"/>`;
  const esc = 1 - (o.cheio || 0);
  if (esc > 0.02) for (let i = 0; i < 6; i++) g += `<path d="M ${-w / 2 + 44} ${-h / 2 + 168 + i * 42} l ${w - 88 - (i % 3) * 46} 0" stroke="#B8A27A" stroke-width="7" stroke-linecap="round" opacity="${r3(0.75 * esc)}"/>`;
  g += (dentro || '') + '</g>';
  [-1, 1].forEach((sd) => {
    const yy = f1(sd * (hh / 2));
    g += `<rect x="${-w / 2 - 22}" y="${yy - 20}" width="${w + 44}" height="40" rx="20" fill="#E3D2AC" ${stk(6)}/><rect x="${-w / 2 - 16}" y="${yy - 14}" width="${w + 32}" height="9" rx="4" fill="#FFF6DE" opacity="0.8"/>` +
      `<circle cx="${-w / 2 - 30}" cy="${yy}" r="17" fill="url(#jzBronze)" ${stk(5)}/><circle cx="${w / 2 + 30}" cy="${yy}" r="17" fill="url(#jzBronze)" ${stk(5)}/>`;
  });
  if (dim > 0.02) g += `<rect x="${-w / 2 - 50}" y="${f1(-hh / 2 - 24)}" width="${w + 100}" height="${f1(hh + 48)}" rx="20" fill="#1C100F" opacity="${r3(0.55 * dim)}"/>`;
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
function marca(x, y, n, k, anel = 1) {
  if (k <= 0.01) return '';
  let g = brilho(0, 0, 120, 0.6) + `<circle cy="8" r="54" fill="#000" opacity="0.3"/><circle r="54" fill="url(#jzGold)" ${stk(6)}/><circle r="41" fill="#8E2F45" ${stk(4.5)}/><text y="19" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#FFF3D6">${n}</text>`;
  if (anel < 1) g += `<circle r="${f1(56 + 110 * E.out(anel))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(9 * (1 - anel))}" opacity="${r3(1 - anel)}"/>`;
  return G(x, y, k, g);
}
const _hx = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix3 = (c, k) => (k < 0.5 ? mix(c[0], c[1], k * 2) : mix(c[1], c[2], (k - 0.5) * 2));
// curva suave passando pelos pontos ([[x, y], ...]); fechado: true fecha o desenho (Catmull-Rom em Bézier)
function suave(p, fechado = false) {
  const n = p.length, g = (i) => p[fechado ? (i + n) % n : clamp(i, 0, n - 1)];
  let d = `M ${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (fechado ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += ` C ${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return d + (fechado ? ' Z' : '');
}
// tinge a cena inteira (multiplica as cores): noite, tempestade, entardecer. Ex.: tinta('#3A4A70', 0.6)
const tinta = (cor, op) => (op <= 0.004 ? '' : `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}" style="mix-blend-mode:multiply"/>`);
// ---------------------------------------------------------------------- 5. deitado, sentado e Jesus dormindo
// Deitado de lado (da jezabel-historia, bloco 3): como o figGira, mas o corpo fica mais fino na largura (kx) e um pouco
// mais comprido (ky), para não virar uma caixa (o tronco do boneco é tão largo quanto comprido); a cabeça não muda.
// O boneco é desenhado com os pés em (0, 190·s) e girado rot graus em torno de (0, 0), que vai para (px, py).
// Com rot = -90 a cabeça fica à esquerda e os pés à direita. extra: svg no sistema do boneco, por cima do corpo.
function deita(o, rot, px, py, kx = 1, ky = 1, extra = '') {
  const s = o.s || 1, L = fig({ ...o, x: 0, y: 190 * s, noShadow: true });
  const fino = (x) => (x ? `<g transform="scale(${r3(kx)} ${r3(ky)})">${x}</g>` : '');
  const gira = (x) => (x ? `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${x}</g>` : '');
  const ex = extra ? fino(`<g transform="translate(0 ${f1(190 * s)}) scale(${r3(s)})">${extra}</g>`) : '';
  const R = { tras: gira(fino(L.tras)), pes: gira(fino(L.pes)), corpo: gira(fino(L.corpo)), ombros: gira(fino(L.ombros)), bracoL: gira(fino(L.bracoL)), bracoR: gira(fino(L.bracoR)), cabeca: gira(L.cabeca), extra: gira(ex) };
  const bk = (a) => a && a.back, fr = (a) => a && a.front;
  R.tudo = R.tras + (bk(o.armL) ? R.bracoL : '') + (bk(o.armR) ? R.bracoR : '') + R.pes + R.corpo + (!bk(o.armL) && !fr(o.armL) ? R.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? R.bracoR : '') + R.ombros + R.cabeca + R.extra + (fr(o.armL) ? R.bracoL : '') + (fr(o.armR) ? R.bracoR : '');
  return R;
}
// Sentado no chão (da jezabel-historia): o.y = chão; os joelhos dobrados cobrem a barriga e os pés ficam na frente.
// o.k: 0 de pé, 1 sentado (para a transição). As outras opções são as do fig. Devolve as camadas + joelhos + tudo.
function sentado(o) {
  const s = o.s || 1, c = o.c, D = 140, k = o.k ?? 1;
  const L = fig({ ...o, y: o.y + D * s * k, noShadow: true });
  const id = 'jdSt' + (UID++);
  const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + o.y + 2)}"/></clipPath>`;
  const ky = -112, kx = 50, rob = shade(c.robe, 0.94);
  const perna = (sd) => `<path d="M ${sd * kx - 50} 2 L ${sd * kx - 56} ${ky + 34} Q ${sd * kx} ${ky - 34} ${sd * kx + 56} ${ky + 34} L ${sd * kx + 50} 2 Z" fill="${rob}" ${stk(6)}/><path d="M ${sd * kx - 36} ${ky + 20} Q ${sd * kx} ${ky - 6} ${sd * kx + 36} ${ky + 20}" fill="none" stroke="${shade(rob, 0.8)}" stroke-width="5" stroke-linecap="round"/>`;
  const pes = [-1, 1].map((sd) => `<ellipse cx="${sd * (kx + 16)}" cy="-8" rx="34" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/>`).join('');
  const sombra = `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 4 * s)}" rx="${f1(160 * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
  const joelhos = G(o.x, o.y, s, `<g transform="scale(1 ${r3(Math.max(0.02, k))})">${pes + perna(-1) + perna(1)}</g>`);
  const corpo = `${clip}<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`;
  return { ...L, sombra, corpo, joelhos, tudo: sombra + corpo + L.cabeca + joelhos + L.bracoL + L.bracoR };
}
// O desenho da medalha dourada (centro em (0, 0), raio ~118): borda recortada, aro pontilhado e o texto no meio.
// É a mesma do cartão de capítulo, para os selos do pergaminho e o selo do capítulo serem a mesma coisa.
function medalha(txt, fs = 112) {
  let g = '';
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI; g += `<circle cx="${f1(Math.cos(a) * 112)}" cy="${f1(Math.sin(a) * 112)}" r="22" fill="#E8B84A" ${stk(7)}/>`; }
  g += `<circle r="114" fill="url(#jzGold)"/><circle r="92" fill="none" stroke="#8A5A1A" stroke-width="5" stroke-dasharray="6 9"/>`;
  g += `<path d="M -70 -62 Q -40 -92 0 -96" fill="none" stroke="#FFF6CF" stroke-width="9" stroke-linecap="round" opacity="0.7"/>`;
  g += `<text x="0" y="${f1(fs * 0.34)}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" fill="#3A2410">${txt}</text>`;
  return g;
}
// Selo dourado com o número n (1 a 4: as quatro respostas), centro em (x, y); s = 1 tem ~270 px de largura.
function seloN(x, y, s, n, op = 1) {
  return OP(op, G(x, y, s, medalha(String(n), 128)));
}
// Lupa: um círculo de luz em (x, y) com raio r, e o resto do quadro escurecido (borda macia), com um aro fino.
// Desenhe por último, dentro da mesma cam da cena (ou fora, em coordenadas do quadro). o.escuro (0.72), o.aro (cor do
// aro, padrão dourado; false sem aro), o.cabo (true: o cabo da lupa, para baixo e à direita). Som: 'whoosh2' ao varrer.
function lupa(x, y, r, op = 1, o = {}) {
  if (op <= 0.004) return '';
  const id = 'jdLp' + (UID++), es = o.escuro ?? 0.72;
  let s = `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.3)}"><stop offset="0.74" stop-color="#05070C" stop-opacity="0"/><stop offset="0.86" stop-color="#05070C" stop-opacity="${r3(es)}"/><stop offset="1" stop-color="#05070C" stop-opacity="${r3(es)}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="8000" fill="url(#${id})"/>`;
  if (o.aro !== false) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${OL}" stroke-width="16"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="none" stroke="${o.aro || '#E9C46A'}" stroke-width="8"/><path d="M ${f1(x - r * 0.62)} ${f1(y - r * 0.5)} A ${f1(r * 0.8)} ${f1(r * 0.8)} 0 0 1 ${f1(x - r * 0.1)} ${f1(y - r * 0.8)}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`;
  if (o.cabo) { const a = PI / 4, x0 = x + Math.cos(a) * r, y0 = y + Math.sin(a) * r, x1 = x + Math.cos(a) * (r + 200), y1 = y + Math.sin(a) * (r + 200); s += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="44" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="#6B4A33" stroke-width="30" stroke-linecap="round"/>`; }
  return OP(op, s);
}
// Cartão de versículo (cena inteira, devolve out()): fundo escuro e quente, o texto em Gasoek One entre aspas, que
// entra palavra por palavra caindo pesado (cada palavra cai de cima e o cartão treme um pouco quando ela bate), e a
// referência pequena embaixo. texto: '|' quebra a linha (até ~24 letras por linha). t0: início da cena; a 1ª palavra
// bate em t0 + 0,35 s e as outras a cada o.passo (0,24 s). o.tam (tamanho da letra, 96), o.cor ('#FFF6E8'),
// o.zoom (true: empurra devagar). Som: 'baque' baixo a cada palavra, ou 'tambor' na primeira.
function cartaoVersiculo(t, t0, texto, ref, o = {}) {
  const T = t - t0, passo = o.passo ?? 0.24, tam = o.tam ?? 96;
  const linhas = texto.split('|').map((x) => x.trim()), palavras = linhas.map((l) => l.split(/\s+/));
  const total = palavras.flat().length, fonte = (px) => `${px}px "Gasoek One"`;
  const larg = Math.max(...linhas.map((l) => measure('“' + l + '”', fonte(tam))));
  const fs = Math.min(tam, (tam * 1560) / Math.max(1, larg)), esp = measure(' ', fonte(fs));
  let tx = 0, ty = 0;
  for (let k = 0; k < total; k++) { const [a, b] = tremor(t, t0 + 0.35 + k * passo, 7, 0.25); tx += a; ty += b; }
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
  const r = rng(77);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 10 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * k)}"/>`; }
  const alt = fs * 1.15, y0 = 470 - ((linhas.length - 1) * alt) / 2 + fs * 0.34;
  // cada palavra cai de no máximo meia linha (antes caía 130 px e a palavra da 2ª linha passava por cima da 1ª, "Meque");
  // as linhas são desenhadas de baixo para cima, para a de cima ficar sempre na frente
  let k = 0;
  const porLinha = [];
  linhas.forEach((l, li) => {
    let sl = '';
    const ws = palavras[li].map((w, wi) => (li === 0 && wi === 0 ? '“' : '') + w + (li === linhas.length - 1 && wi === palavras[li].length - 1 ? '”' : ''));
    const lw = ws.reduce((a, w) => a + measure(w, fonte(fs)), 0) + esp * (ws.length - 1);
    let x = 960 - lw / 2;
    ws.forEach((w) => {
      const tb = 0.35 + k * passo, p = prog(T, tb - 0.16, tb), dy = -(li === 0 ? Math.min(130, alt * 0.45) : alt * 0.14) * (1 - E.in(p)), sq = T > tb ? 1 + 0.12 * Math.exp(-(T - tb) * 14) : 1;
      if (p > 0) sl += `<text x="${f1(x)}" y="${f1(y0 + li * alt + dy)}" font-family="Gasoek One" font-size="${f1(fs)}" fill="${o.cor || '#FFF6E8'}" stroke="#1E1418" stroke-width="10" paint-order="stroke" opacity="${r3(clamp(p * 2))}" transform="translate(${f1(x)} ${f1(y0 + li * alt)}) scale(${r3(1 / sq * (2 - 1 / sq))} ${r3(1 / sq)}) translate(${f1(-x)} ${f1(-(y0 + li * alt))})">${w}</text>`;
      x += measure(w, fonte(fs)) + esp; k++;
    });
    porLinha.push(sl);
  });
  s += porLinha.reverse().join('');
  const rp = clamp(prog(T, 0.35 + total * passo, 0.75 + total * passo));
  if (ref) s += `<text x="960" y="${f1(y0 + (linhas.length - 1) * alt + fs * 0.62 + 70)}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="46" letter-spacing="5" fill="#E4B750" opacity="${r3(rp)}">${ref}</text>`;
  const z = o.zoom === false ? 1 : 1 + 0.035 * prog(T, 0, 4);
  return out(cam(s, 960, 520, z, tx, ty), { vig: 1.3 });
}
// Cartão de capítulo das quatro respostas (cena inteira, devolve out()): fundo escuro e quente, a medalha dourada com
// "1ª" que entra com um estalo, o rótulo "1ª RESPOSTA" e a pergunta embaixo, escrita palavra por palavra (Gasoek One,
// branca). t0: início da cena; a medalha bate em t0 + 0,3 s (som 'tambor' ou 'carimbo' em t0 + 0,3); a pergunta aparece
// até t0 + 1,4 s. n: 1 a 4; pergunta: até ~26 letras por linha, '|' quebra (ex.: 'Por que outros | barcos?').
// o.rotulo troca o rótulo; o.aspas: true põe a pergunta entre aspas.
function capitulo(t, t0, n, pergunta, o = {}) {
  const T = t - t0, bate = EZ.over(prog(T, 0.15, 0.45)), [tx, ty] = tremor(t, t0 + 0.3, 8, 0.3);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/>` +
    `<circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.22 + 0.06 * Math.sin(t * 2))}"/>`;
  const r = rng(11 + n);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 12 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.12 + 0.25 * k)}"/>`; }
  const sc = lerp(1.6, 1, bate), op = clamp(prog(T, 0.1, 0.3));
  s += `<g transform="translate(960 270) scale(${r3(sc)})" opacity="${r3(op)}">${medalha(`${n}ª`, 104)}</g>`;
  s += `<text x="960" y="480" text-anchor="middle" font-family="Gasoek One" font-size="46" letter-spacing="6" fill="#E4B750" opacity="${r3(op)}">${o.rotulo || `${n}ª RESPOSTA`}</text>`;
  const linhas = pergunta.split('|').map((x) => x.trim()), palavras = linhas.map((l) => l.split(' '));
  const total = palavras.flat().length; let k = 0;
  linhas.forEach((l, li) => {
    const y = 620 + li * 104, ws = palavras[li];
    let txt = '';
    ws.forEach((w, wi) => { const a = clamp(prog(T, 0.45 + (k / total) * 0.9, 0.6 + (k / total) * 0.9)); k++; txt += `<tspan opacity="${r3(a)}">${(o.aspas && li === 0 && wi === 0 ? '“' : '') + w + (o.aspas && li === linhas.length - 1 && wi === ws.length - 1 ? '”' : '')} </tspan>`; });
    s += `<text x="960" y="${y}" text-anchor="middle" font-family="Gasoek One" font-size="84" fill="#FFF6E8" stroke="#1E1418" stroke-width="10" paint-order="stroke">${txt}</text>`;
  });
  const z = 1 + 0.04 * prog(T, 0, 3);
  return out(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
}

// ---------------------------------------------------------------------- 7. memória, legenda e espera
// Película da memória: sépia, grão, riscos, luz tremendo, moldura escura e um clarão no começo.
// inner: o svg da cena (coordenadas do quadro); t0: início da memória. Devolve { svg, html } (já é a cena inteira).
function memoria(inner, t, t0, o = {}) {
  let risc = '';
  const r = rng(Math.floor(t * 12));
  for (let i = 0; i < 4; i++) if (r() < 0.6) { const x = r() * W; risc += `<line x1="${f1(x)}" y1="0" x2="${f1(x + r() * 10 - 5)}" y2="${H}" stroke="#2A1E14" stroke-width="${f1(1.5 + r() * 2)}" opacity="${r3(0.2 + r() * 0.3)}"/>`; }
  for (let i = 0; i < 34; i++) risc += `<circle cx="${f1(r() * W)}" cy="${f1(r() * H)}" r="${f1(1.5 + r() * 3.5)}" fill="#2A1E14" opacity="${r3(0.25 + r() * 0.35)}"/>`;
  const mold = `<path fill-rule="evenodd" d="M -20 -20 L ${W + 20} -20 L ${W + 20} ${H + 20} L -20 ${H + 20} Z M 70 60 Q 70 30 100 30 L ${W - 100} 30 Q ${W - 70} 30 ${W - 70} 60 L ${W - 70} ${H - 60} Q ${W - 70} ${H - 30} ${W - 100} ${H - 30} L 100 ${H - 30} Q 70 ${H - 30} 70 ${H - 60} Z" fill="#1E150E"/>`;
  const luz = `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.05 + 0.05 * Math.sin(t * 31) * Math.sin(t * 7.3))}"/>`;
  const clarao = o.semClarao ? '' : `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.85 * clamp(1 - prog(t, t0, t0 + 0.25)))}"/>`;
  return { svg: BONECO_DEFS + `<g filter="url(#jzSepia)"><g transform="translate(${f1(Math.sin(t * 40) * 1.2)} ${f1(Math.cos(t * 33) * 1.2)})">${inner}</g></g>` + risc + luz + vig(1.5) + mold + clarao, html: '' };
}
// Legenda legível em qualquer fundo: um degradê escuro discreto no pé do quadro (sem cartão) e a legenda clara em
// todas as cenas (dark), aplicados pelo montar.cjs a todos os blocos.
function comLegenda(cenas) {
  // a tela final (end) não tem legenda nem a sombra dela
  return cenas.map((c) => (c.end ? c : { ...c, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: r.html || '' }; } }));
}
// Tela final com os dois selos (regra de 2026-12-10, o app na App Store desde 2026-12-09): o logo do PregaAI uma vez só,
// "Faça seu plano sob medida", "Baixar na App Store" primeiro (regra da Apple) e o da Google Play ao lado, com a mesma
// altura visível (o PNG da Google tem margem: 1,307 vezes a altura do selo da Apple), e as linhas de marca das duas no
// pé. Mesma animação do cartaoPlano() de stories-2027-constancia (vertical), deitada no 16:9.
const PRELOAD = ['assets/app-store-badge.svg', 'assets/google-play-badge.png'];
function selosLojas(lt, h = 124) {
  const bd = pop(lt, 0, 0.45), gp = pop(lt, 0.2, 0.45);
  const sc = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
  return `<div style="display:flex;align-items:center;justify-content:center;gap:26px">` +
    `<img src="assets/app-store-badge.svg" style="height:${h}px;width:auto;${sc(bd)}">` +
    `<img src="assets/google-play-badge.png" style="height:${f1(h * 1.307)}px;width:auto;${sc(gp)}"></div>`;
}
const LEGAL_LOJAS = 'Apple, o logotipo da Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play, o logotipo do Google Play e Android são marcas da Google LLC.';
function telaFinal(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // nos curtos (layout foco) o cartão sai em pé: os selos um embaixo do outro, como o cartaoPlano() de stories-2027-constancia
  const vert = typeof FOCO !== 'undefined' && FOCO;
  const selos = vert ? `<div style="display:flex;flex-direction:column;align-items:center;gap:22px">` +
    `<img src="assets/app-store-badge.svg" style="height:150px;width:auto;opacity:${f1(clamp(pop(lt - 1.2, 0, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0, 0.45) * 100) / 100})">` +
    `<img src="assets/google-play-badge.png" style="height:${f1(150 * 1.307)}px;width:auto;opacity:${f1(clamp(pop(lt - 1.2, 0.2, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0.2, 0.45) * 100) / 100})"></div>` : selosLojas(lt - 1.2, 124);
  const html = `<div class="end" style="left:0;right:0;width:auto;top:${vert ? 360 : 210}px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:56px;font-size:72px">Faça seu plano sob medida</div>
    <div style="margin-top:${vert ? 80 : 64}px">${selos}</div>
  </div>
  <div class="legal" style="left:0;right:0;width:auto;opacity:${lg}">${LEGAL_LOJAS}</div>`;
  return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html };
}
// Cartão de espera (para bloco ainda sem cenas): fundo escuro com o número do bloco.
function aguarda(t, k) {
  return out(`<rect width="${W}" height="${H}" fill="#1E1418"/>` + seloN(960, 440, 1.3, k) + `<text x="960" y="760" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#EADBB8">bloco ${k}</text>`);
}
// Sons de assets/sons/ para a lista som de cada bloco ([instante, 'nome', volume 0 a 1] ou [t, 'nome', vol, duração]).
// Para esta história: trovao, chuva, vento_a, agua, whoosh2, baque, tambor, carimbo, sino_grave, riser, ceu_abre,
// brisa, passaros, multidao, pano, passos_b, pergaminho, coracao, slam, sugada, tinido_a.
const SONS = ['abertura', 'agarra', 'agua', 'arco', 'baque', 'biga', 'brasas', 'brisa', 'bufo_a', 'carimbo', 'ceu_abre', 'chicote_a', 'chuva', 'clamor',
  'comer', 'coracao', 'corrida', 'corvos', 'escrita', 'espada', 'festa', 'flecha', 'fogo', 'fogo_cai', 'folhas', 'gole', 'grilos', 'lambida',
  'moeda_cai', 'moedas', 'multidao', 'notificacao', 'oleo', 'ovelha', 'pano', 'passaros', 'passos_b', 'passos_terra', 'pedras', 'pena',
  'pergaminho', 'pincel', 'porcos', 'porta', 'potinho_a', 'projetor', 'relincho', 'riser', 'rosnado', 'sino_grave', 'slam', 'sugada', 'taca',
  'tambor', 'tinido_a', 'tocha', 'toque', 'trompa_a', 'trovao', 'vassoura', 'vento_a', 'vidro', 'whoosh2'];

// ---------------------------------------------------------------------- 8. figurante e multidão
// Figurante leve: para multidão de fundo (dezenas na tela). Pés em (x, y); ~260 px de altura em s = 1.
// o: bracos (0 a 1, levantados: acenando), olhar (-1 a 1), bob, flip, sil (cor de silhueta), boca (0 a 1)
function figP(x, y, s, c, t = 0, o = {}) {
  const b = o.bracos || 0, bob = o.bob || 0, sil = o.sil, lk = (o.olhar || 0) * 6;
  const robe = sil || c.robe, skin = sil || c.skin, hc = sil || c.hair || '#2A1D16', cl = sil || c.cloth || hc;
  let g = '';
  const braco = (sd) => { const a = (20 + b * 140) * PI / 180, ex = sd * (46 + Math.sin(a) * 60), ey = -172 + Math.cos(a) * 74; // 0 = caídos, 1 = para cima
    return `<line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${shade(robe, 0.85)}" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="13" fill="${skin}" ${stk(4)}/>`; };
  g += `<path d="M -50 -186 Q -50 -200 -30 -200 L 30 -200 Q 50 -200 50 -186 L 64 -12 Q 64 0 52 0 L -52 0 Q -64 0 -64 -12 Z" fill="${robe}" ${stk(5)}/>`;
  if (!sil && c.sash) g += `<rect x="-60" y="-110" width="120" height="16" fill="${c.sash}" ${stk(3)}/>`;
  g += braco(-1) + braco(1);
  const hy = -238;
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 4} C -56 ${hy + 30} -58 ${hy + 50} -52 ${hy + 64} L 52 ${hy + 64} C 58 ${hy + 50} 56 ${hy + 30} 50 ${hy - 4} Z" fill="${cl}" ${stk(4)}/>`;
  g += `<circle cx="0" cy="${hy}" r="46" fill="${skin}" ${stk(5)}/>`;
  if (!sil) {
    g += `<circle cx="${f1(-16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/><circle cx="${f1(16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/>`;
    if (c.beard) g += `<path d="M -44 ${hy + 4} C -46 ${hy + 46} -20 ${hy + 64} 0 ${hy + 66} C 20 ${hy + 64} 46 ${hy + 46} 44 ${hy + 4} C 30 ${hy + 30} 16 ${hy + 32} 0 ${hy + 32} C -16 ${hy + 32} -30 ${hy + 30} -44 ${hy + 4} Z" fill="${hc}" ${stk(3.5)}/>`;
    if (o.boca > 0.1) g += `<ellipse cx="${f1(lk * 0.4)}" cy="${hy + (c.beard ? 26 : 22)}" rx="9" ry="${f1(4 + 9 * o.boca)}" fill="#4A1A20" ${stk(3)}/>`;
    else if (!c.beard) g += `<path d="M ${-10 + lk * 0.4} ${hy + 20} q 10 5 20 0" stroke="${C.d1}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 6} C -52 ${hy - 50} -26 ${hy - 56} 0 ${hy - 56} C 26 ${hy - 56} 52 ${hy - 50} 50 ${hy - 6} C 30 ${hy - 22} -30 ${hy - 22} -50 ${hy - 6} Z" fill="${cl}" ${stk(4)}/>` + (sil ? '' : `<path d="M -48 ${hy - 16} C -30 ${hy - 30} 30 ${hy - 30} 48 ${hy - 16}" stroke="${c.band || '#7B7471'}" stroke-width="7" fill="none"/>`);
  else if (c.hairType === 'wild') g += [-1, -0.5, 0, 0.5, 1].map((u) => `<circle cx="${f1(u * 40)}" cy="${f1(hy - 36 + Math.abs(u) * 14)}" r="22" fill="${hc}" ${stk(3.5)}/>`).join('');
  else g += `<path d="M -48 ${hy - 4} C -50 ${hy - 50} 50 ${hy - 50} 48 ${hy - 4} C 36 ${hy - 26} -36 ${hy - 26} -48 ${hy - 4} Z" fill="${hc}" ${stk(4)}/>`;
  return `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${g}</g>`;
}
// Multidão em fileiras, do fundo para a frente. o: x0, x1, y0 (fileira do fundo), y1 (da frente), fileiras, n (por
// fileira), s0, s1 (escala no fundo e na frente), c (i) => personagem (ex.: POVO), seed, bracos (0 a 1 ou função
// (i, t)), pula (amplitude), olhar, sil e silFileiras (cor de silhueta para as fileiras do fundo), boca ((i, t) => 0 a 1)
function multidao(t, o) {
  const r = rng(o.seed || 9), fil = o.fileiras || 3, n = o.n || 8;
  let s = '';
  for (let f = 0; f < fil; f++) {
    const u = fil === 1 ? 1 : f / (fil - 1), y = lerp(o.y0, o.y1, u), sc = lerp(o.s0 || 0.5, o.s1 || 0.9, u);
    for (let j = 0; j < n; j++) {
      const i = f * 100 + j, x = lerp(o.x0, o.x1, (j + 0.5 + (r() - 0.5) * 0.6) / n), ph = r() * 6;
      const br = typeof o.bracos === 'function' ? o.bracos(i, t) : (o.bracos || 0) * (0.6 + 0.4 * Math.sin(t * 5 + ph));
      const bob = -Math.abs(Math.sin(t * 6 + ph)) * (o.pula || 0) * sc;
      s += figP(x, y + (r() - 0.5) * 12, sc, o.c(i), t, { bracos: br, bob, olhar: o.olhar ?? (r() - 0.5), flip: r() < 0.5, sil: f < (o.silFileiras || 0) ? o.sil : null, boca: o.boca ? o.boca(i, t) : 0 });
    }
  }
  return s;
}

// Celular na mão (ou na mesa). Centro em (x, y), s = 1: ~150 × 300. tela: svg desenhado dentro da tela (coordenadas
// de -64 a 64 em x e de -128 a 128 em y), ou nada (tela acesa vazia). rot em graus (90 = deitado).
function celular(x, y, s, tela = '', rot = 0) {
  const g = `<rect x="-76" y="-148" width="152" height="296" rx="24" fill="#1E1E24" ${stk(6)}/>` +
    `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#F4F1EA"/>` + `<g>${tela}</g>` +
    `<rect x="-20" y="-140" width="40" height="7" rx="3.5" fill="#3A3A44"/>`;
  return G(x, y, s, g, rot);
}
// ---------------------------------------------------------------------- personagens do julgamento
// Os chefes dos sacerdotes: turbante claro com faixa colorida, barba longa, túnica escura com faixa dourada.
const SACERDOTE = (i) => ({ skin: ['#C68B59', '#B98256', '#A86B3C', '#D7A577'][i % 4], hair: ['#2A1D16', '#9C958C', '#5A4636', '#D9D3C8'][i % 4], hairType: 'cloth',
  cloth: ['#F1EADC', '#E8DFD3', '#F4EEE0'][i % 3], band: ['#2E5A9E', '#8E2F45', '#C9A45A'][i % 3], beard: true, beardLen: [18, 24, 14, 20][i % 4],
  robe: ['#3A5A8E', '#5B3F7A', '#2F6A5A', '#7A3A2E'][i % 4], sash: '#C9A45A', shoe: '#4A3222', browCol: '#2A1D16' });
// Barrabás, o preso: cabelo curto e desgrenhado, barba rala, túnica gasta e escura.
const BARRABAS = { skin: '#B98256', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 6, robe: '#6E5A48', sash: '#4A3A2A', shoe: '#3A2A1E', browCol: '#1E1612', browW: 12 };
// A mulher de Pilatos (Mateus 27:19): cabelo longo, túnica azul-escura com faixa dourada e brincos.
const MULHER = { skin: '#E0AC69', hair: '#4A3426', hairType: 'jez', robe: '#4F5F8E', sash: '#C9A45A', shoe: '#5A3A22', earrings: true, blush: 0.3 };
// O mensageiro que leva o recado dela (servo da casa).
const MENSAGEIRO = { skin: '#A86B3C', hair: '#2A1D16', hairType: 'short', robe: '#B9A27E', sash: '#7B6A52', shoe: '#4A3222' };
// Jesus no julgamento: o mesmo JESUS, com o manto esplêndido que Herodes pôs (Lucas 23:11) ou a capa de púrpura dos
// soldados (João 19:2). A coroa de espinhos é a opção espinhos: true da face (boneco-lib.js).
const JESUS_MANTO = { ...JESUS, cloak: '#F7F1DE' };
const JESUS_PURPURA = { ...JESUS, cloak: '#6A2A5A' };

// Jesus preso, com os pulsos amarrados na frente (João 18:12): o fig com as duas mãos juntas na altura da cintura e a
// corda em volta dos pulsos (com a ponta solta). o: as mesmas opções do fig (x, y, s, c, t, face, walk, bob, lean, flip,
// hx, tilt...); o.c padrão JESUS; o.maos: [[xL, yL], [xR, yR]] (padrão [[-16, -170], [16, -168]]); o.ponta: [x, y] para
// onde vai a ponta da corda (no espaço do boneco; ex.: a mão de um soldado que o leva). Devolve as camadas do fig, com a
// corda dentro de .bracoR e de .tudo.
function jesusPreso(o) {
  const mao = o.maos || [[-16, -170], [16, -168]], c = o.c || JESUS;
  const L = fig({ ...o, c, armL: { to: mao[0], hand: 'fist', front: true }, armR: { to: mao[1], hand: 'fist', front: true } });
  const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
  const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
  const cx = (mao[0][0] + mao[1][0]) / 2, cy = (mao[0][1] + mao[1][1]) / 2, pt = o.ponta || [cx + 30, cy + 120];
  const ponta = `M ${f1(cx + 10)} ${f1(cy + 14)} Q ${f1((cx + pt[0]) / 2 + 10)} ${f1(Math.max(cy, pt[1]) + 30)} ${f1(pt[0])} ${f1(pt[1])}`;
  const corda = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx)} ${r3(s)}) translate(0 ${f1(bob)})">` +
    `<path d="${ponta}" fill="none" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><path d="${ponta}" fill="none" stroke="#B08A5A" stroke-width="6" stroke-linecap="round"/>` +
    [-9, 3, 15].map((dy) => `<path d="M ${f1(cx - 38)} ${f1(cy + dy - 6)} Q ${f1(cx)} ${f1(cy + dy + 10)} ${f1(cx + 38)} ${f1(cy + dy - 6)}" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M ${f1(cx - 38)} ${f1(cy + dy - 6)} Q ${f1(cx)} ${f1(cy + dy + 10)} ${f1(cx + 38)} ${f1(cy + dy - 6)}" fill="none" stroke="#C9A06A" stroke-width="5.5" stroke-linecap="round"/>`).join('') + '</g>';
  L.bracoR += corda; L.tudo += corda;
  return L;
}

// ---------------------------------------------------------------------- o Pretório por fora (João 18:28-29; 19:4, 13)
// A fachada do palácio do governador vista da praça: muro de pedra clara, o pórtico de colunas com a porta escura no
// meio (por onde Pilatos entra e sai), o estrado na frente da porta, a escadaria e a praça calçada (o Pavimento de
// Pedra, João 19:13). Os líderes ficam na praça e não sobem (João 18:28).
// Medidas (coordenadas do cenário; desenha de x -600 a 2520 e y -500 a 1500):
//   PRET.ESTRADO   y 620: o piso do estrado (pés de quem está na porta); vai de x 420 a 1500
//   PRET.PORTA     x 960 ± 150, y 250 a 620: a porta escura entre as colunas do meio
//   PRET.PRACA     y 880: o começo da praça (pés da multidão de y 900 para baixo; quem está perto da câmera, y 1000 a 1300)
//   colunas em x 520, 700, 1220, 1400 (do pórtico), de y 230 a 620
// o: hora ('manha': amanhecer dourado, João 18:28 | 'dia' | 'meiodia': luz dura), cadeira (true: a cadeira de juiz no
//    estrado, em PRET.CADEIRA), soldados (true: dois guardas parados nas colunas de fora), bandeiras (true)
const PRET = { ESTRADO: 620, PORTA: [960, 250, 620], PRACA: 880, CADEIRA: [1220, 620], COLUNAS: [520, 700, 1220, 1400] };
const HORA_PRET = {
  manha: { ceu: ['#F2B48A', '#F7D9B0', '#FBE9CE'], muro: { base: '#E6C9A6', line: '#B8946E' }, sombra: '#5A3424', luz: '#FFD9A0', chao: '#D9BE98' },
  dia: { ceu: ['#9CCBF3', '#D5E8F7', '#F2EEE4'], muro: { base: '#EAD9BF', line: '#BCA383' }, sombra: '#3A2A24', luz: '#FFF6DC', chao: '#E0CDAE' },
  meiodia: { ceu: ['#86BDEE', '#C9E2F7', '#EEF2F4'], muro: { base: '#F1E2C8', line: '#C2A988' }, sombra: '#2A1E1A', luz: '#FFFFFF', chao: '#E8D6B8' },
};
function pretorioFora(t, o = {}) {
  const h = HORA_PRET[o.hora || 'dia'], id = 'plPc' + (UID++);
  let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h.ceu[0]}"/><stop offset="0.6" stop-color="${h.ceu[1]}"/><stop offset="1" stop-color="${h.ceu[2]}"/></linearGradient>`;
  s += `<rect x="-600" y="-500" width="3120" height="1200" fill="url(#${id})"/>`;
  if (o.hora === 'manha') s += brilho(1900, 120, 700, 0.7, 'jzGlowW');
  s += cloud(((300 + t * 6) % 2900) - 400, 40, 0.7, '#FFFFFF', '#EBE3DA');
  // a torre do lado (a fortaleza) e o muro do palácio
  s += `<rect x="1720" y="-240" width="420" height="900" fill="${shade(h.muro.base, 0.92)}" ${stk(7)}/><path d="M 1720 -240 l 0 -50 l 60 0 l 0 50 m 60 0 l 0 -50 l 60 0 l 0 50 m 60 0 l 0 -50 l 60 0 l 0 50 m 60 0 l 0 -50 l 60 0 l 0 50" fill="${shade(h.muro.base, 0.92)}" ${stk(6)}/>`;
  s += `<rect x="1880" y="-80" width="44" height="90" rx="20" fill="${h.sombra}" opacity="0.8"/><rect x="1880" y="200" width="44" height="90" rx="20" fill="${h.sombra}" opacity="0.8"/>`;
  s += muro(-600, 110, 1760, 700, h.muro, 23, 96) + `<rect x="-600" y="92" width="2360" height="30" fill="${shade(h.muro.base, 1.06)}" ${stk(6)}/>`;
  // o pórtico: frontão, arquitrave, a porta escura e as colunas
  s += `<path d="M 380 190 L 960 40 L 1540 190 Z" fill="${shade(h.muro.base, 1.04)}" ${stk(7)}/><path d="M 470 172 L 960 66 L 1450 172 Z" fill="none" stroke="${h.muro.line}" stroke-width="5"/>`;
  s += `<rect x="380" y="186" width="1160" height="48" fill="${shade(h.muro.base, 1.02)}" ${stk(7)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${410 + i * 125}" y="198" width="40" height="22" fill="${h.muro.line}" opacity="0.5"/>`).join('');
  s += `<rect x="440" y="234" width="1040" height="386" fill="${shade(h.muro.base, 0.78)}"/>`;
  s += `<path d="M 810 620 L 810 330 Q 810 250 960 250 Q 1110 250 1110 330 L 1110 620 Z" fill="#1E1412" ${stk(7)}/>` +
    `<path d="M 826 620 L 826 340 Q 826 268 960 268 Q 1094 268 1094 340 L 1094 620 Z" fill="none" stroke="#3A2820" stroke-width="6"/>` +
    brilho(960, 520, 200, 0.18) + cortinaV(812, 258, 110, 350, t, '#6E1F2A', 1) + cortinaV(998, 258, 110, 350, t + 1.1, '#6E1F2A', -1);
  for (const x of PRET.COLUNAS) {
    s += `<rect x="${x - 46}" y="234" width="92" height="386" fill="${shade(h.muro.base, 1.08)}" ${stk(6)}/>` + [-24, 0, 24].map((dx) => `<line x1="${x + dx}" y1="250" x2="${x + dx}" y2="604" stroke="${h.muro.line}" stroke-width="4" opacity="0.7"/>`).join('') +
      `<rect x="${x + 16}" y="236" width="28" height="382" fill="#000" opacity="0.12"/><rect x="${x - 62}" y="226" width="124" height="22" rx="4" fill="${shade(h.muro.base, 1.04)}" ${stk(5)}/><rect x="${x - 62}" y="596" width="124" height="24" rx="4" fill="${shade(h.muro.base, 1.04)}" ${stk(5)}/>`;
  }
  if (o.bandeiras !== false) s += bandeira(130, 200, 330, t, '#8E2F45') + bandeira(1640, 200, 330, t + 0.7, '#8E2F45');
  // o estrado e a escadaria
  s += `<path d="M 380 620 L 1540 620 L 1560 652 L 360 652 Z" fill="${shade(h.chao, 1.05)}" ${stk(6)}/>`;
  for (let k = 0; k < 6; k++) { const y = 652 + k * 38, w = 600 + k * 70; s += `<rect x="${960 - w}" y="${y}" width="${2 * w}" height="38" fill="${shade(h.chao, 1 - k * 0.025)}" ${stk(5)}/><rect x="${960 - w}" y="${y}" width="${2 * w}" height="7" fill="#FFF" opacity="0.35"/>`; }
  // a praça: lajes em perspectiva (o Pavimento de Pedra)
  s += `<rect x="-600" y="880" width="3120" height="700" fill="${h.chao}"/><line x1="-600" y1="880" x2="2520" y2="880" ${stk(5)}/>`;
  for (let i = -10; i <= 10; i++) s += `<line x1="${960 + i * 160}" y1="880" x2="${960 + i * 420}" y2="1500" stroke="${shade(h.chao, 0.86)}" stroke-width="4"/>`;
  [940, 1030, 1160, 1330].forEach((y) => { s += `<line x1="-600" y1="${y}" x2="2520" y2="${y}" stroke="${shade(h.chao, 0.86)}" stroke-width="4"/>`; });
  if (o.cadeira) s += cadeiraJuiz(PRET.CADEIRA[0], PRET.CADEIRA[1], 0.62);
  if (o.soldados) [[300, 640, 0.5, false], [1620, 640, 0.5, true]].forEach(([x, y, k, fl], i) => {
    s += fig({ x, y, s: k, c: SOLDADO(i), t, flip: fl, armR: { to: [128, -200], hand: 'fist' }, face: { blink: piscar(t, i + 2) } }).tudo + G(x, y, k, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  });
  return s;
}
// A cadeira de juiz romana (a sella curulis: pernas em X, assento com almofada vinho), de lado; pés no chão em (x, y).
// Para sentar alguém: sentado({ x: x - 10 * s, y: y - 150 * s, s: ..., c: PILATOS, ... }) e desenhe a cadeira antes.
function cadeiraJuiz(x, y, s = 1) {
  const g = `<path d="M -120 0 Q -40 -80 110 -170 M 120 0 Q 40 -80 -110 -170" fill="none" ${stk(26)}/><path d="M -120 0 Q -40 -80 110 -170 M 120 0 Q 40 -80 -110 -170" fill="none" stroke="#D9A94A" stroke-width="14" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-92" r="16" fill="url(#jzGold)" ${stk(5)}/><rect x="-150" y="-196" width="300" height="38" rx="14" fill="#8E2F45" ${stk(6)}/><rect x="-140" y="-192" width="280" height="10" rx="5" fill="#C0566A" opacity="0.7"/>` +
    `<path d="M -150 -177 l -18 22 M 150 -177 l 18 22" ${stk(8)}/>`;
  return G(x, y, s, g);
}

// ---------------------------------------------------------------------- mapa da terra (Judeia e Galileia)
// Pergaminho com o mapa desenhado: o mar Grande à esquerda, o lago da Galileia, o rio Jordão e o mar Morto; as regiões
// da Galileia (norte) e da Judeia (sul), com o nome, e Jerusalém marcada. Centro do pergaminho em (960, 470).
// o: destaque ('judeia' | 'galileia' | null), dk (0 a 1: o destaque acendendo), pino (0 a 1: Jerusalém aparece com o
//    pino), rota (0 a 1: a linha tracejada de Jerusalém até a Galileia e de volta, Lucas 23:7-11), nomes (true)
// Pontos (no quadro): MAPA_PL.jerusalem, MAPA_PL.galileia, MAPA_PL.judeia (o meio de cada região).
const MAPA_PL = { jerusalem: [1040, 640], galileia: [1000, 250], judeia: [930, 700] };
function mapaTerra(t, o = {}) {
  let s = `<rect x="440" y="60" width="1040" height="820" rx="10" fill="#000" opacity="0.3" transform="translate(12 16)"/><rect x="440" y="60" width="1040" height="820" rx="10" fill="#EEDDB8" ${stk(7)}/>`;
  s += `<rect x="440" y="60" width="1040" height="820" fill="url(#jzShBody)" opacity="0.5"/>`;
  // o mar Grande (à esquerda)
  s += `<path d="M 440 60 L 640 60 C 620 220 660 380 690 520 C 720 680 760 780 790 880 L 440 880 Z" fill="#9CC3DA" ${stk(5)}/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M ${490 + (i % 2) * 40} ${150 + i * 120} q 20 -12 40 0 q 20 12 40 0" fill="none" stroke="#6E9AB8" stroke-width="4" stroke-linecap="round"/>`;
  // as regiões
  const reg = (d, nome, cor, k, lx, ly) => {
    let g = `<path d="${d}" fill="${cor}" opacity="${r3(0.18 + 0.5 * k)}"/><path d="${d}" fill="none" stroke="#8A6A44" stroke-width="5" stroke-dasharray="14 10" opacity="0.8"/>`;
    if (k > 0.02) g += `<path d="${d}" fill="none" stroke="#C0392B" stroke-width="${f1(9 * k)}" stroke-linejoin="round" opacity="${r3(k)}"/>`;
    if (o.nomes !== false) g += `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(46 + 10 * k)}" fill="#4A3018" stroke="#EEDDB8" stroke-width="8" paint-order="stroke">${nome}</text>`;
    return g;
  };
  const kG = o.destaque === 'galileia' ? clamp(o.dk ?? 1) : 0, kJ = o.destaque === 'judeia' ? clamp(o.dk ?? 1) : 0;
  s += reg('M 660 110 L 1250 100 L 1290 360 L 700 380 C 690 300 670 200 660 110 Z', 'GALILEIA', '#9DBF7A', kG, 960, 250);
  s += reg('M 730 520 L 1180 500 L 1170 840 L 790 850 C 770 720 750 620 730 520 Z', 'JUDEIA', '#D9B46A', kJ, 930, 805);
  // o lago, o rio e o mar Morto
  s += `<ellipse cx="1200" cy="270" rx="44" ry="66" fill="#7FB2D6" ${stk(5)}/>`;
  s += `<path d="M 1200 334 C 1180 400 1225 450 1195 510 C 1170 560 1215 600 1195 640" fill="none" stroke="#7FB2D6" stroke-width="10" stroke-linecap="round"/>`;
  s += `<ellipse cx="1195" cy="720" rx="40" ry="96" fill="#8FB8C8" ${stk(5)}/>`;
  // Jerusalém
  const pn = clamp(o.pino ?? 1);
  if (pn > 0.01) {
    const [jx, jy] = MAPA_PL.jerusalem, k = EZ.over(pn);
    s += `<circle cx="${jx}" cy="${jy}" r="${f1(30 * k)}" fill="#C0392B" opacity="0.25"/>` + G(jx, jy, k, `<path d="M 0 0 C -26 -30 -26 -62 0 -62 C 26 -62 26 -30 0 0 Z" fill="#C0392B" ${stk(5)}/><circle cx="0" cy="-42" r="9" fill="#FFF"/>`);
    s += `<text x="${jx}" y="${jy + 52}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" fill="#4A3018" stroke="#EEDDB8" stroke-width="7" paint-order="stroke" opacity="${r3(pn)}">Jerusalém</text>`;
  }
  // a rota até Herodes e de volta (a linha anda)
  const rt = clamp(o.rota || 0);
  if (rt > 0.01) {
    const p = (u) => { const a = MAPA_PL.jerusalem, b = [1010, 300]; const v = u < 0.5 ? u * 2 : 2 - u * 2; return [lerp(a[0], b[0], v) - 60 * Math.sin(PI * v), lerp(a[1], b[1], v)]; };
    let d = ''; const n = Math.max(2, Math.round(rt * 60));
    for (let i = 0; i <= n; i++) { const [x, y] = p((i / 60)); d += `${i ? 'L' : 'M'} ${f1(x)} ${f1(y)} `; }
    s += `<path d="${d}" fill="none" stroke="#C0392B" stroke-width="9" stroke-dasharray="18 12" stroke-linecap="round"/>`;
    const [hx, hy] = p(rt); s += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="14" fill="#C0392B" ${stk(5)}/>`;
  }
  return s;
}

// ---------------------------------------------------------------------- cartão de cada tentativa
// Cena inteira (devolve out()): fundo escuro e quente; em cima, as sete marcas numa fila (as de antes já acesas, a de
// agora batendo com um anel, as que faltam como círculos tracejados); no meio, "3ª TENTATIVA" em dourado; embaixo, o
// nome dela, palavra por palavra (Gasoek One branca). t0: início da cena; a marca n bate em t0 + 0,3 s (som 'marca' ou
// 'tambor' em t0 + 0,3); o nome aparece até t0 + 1,3 s. titulo: até ~22 letras por linha, '|' quebra.
// Use no começo de cada tentativa, sobre "A primeira tentativa...", e corte para a cena logo depois.
function tentativa(t, t0, n, titulo, o = {}) {
  const T = t - t0, [tx, ty] = tremor(t, t0 + 0.3, 9, 0.3);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
  const r = rng(31 + n);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 12 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.12 + 0.25 * k)}"/>`; }
  for (let i = 1; i <= 7; i++) {
    const x = 960 + (i - 4) * 190, y = 230;
    if (i < n) s += marca(x, y, i, 1);
    else if (i === n) { const tn = t0 + 0.3; if (t >= tn - 0.12) s += marca(x, y, i, lerp(2.3, 1.15, EZ.snap(prog(t, tn - 0.12, tn + 0.06))) * (1 + 0.04 * Math.sin(T * 4)), prog(t, tn, tn + 0.55)); else s += `<circle cx="${x}" cy="${y}" r="54" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.6"/>`; }
    else s += `<circle cx="${x}" cy="${y}" r="54" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${y}" r="54" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.45"/>`;
  }
  const op = clamp(prog(T, 0.2, 0.45));
  s += `<text x="960" y="470" text-anchor="middle" font-family="Gasoek One" font-size="58" letter-spacing="7" fill="#E4B750" opacity="${r3(op)}">${n}ª TENTATIVA</text>`;
  const linhas = titulo.split('|').map((x) => x.trim()), palavras = linhas.map((l) => l.split(' ')), total = palavras.flat().length; let k = 0;
  linhas.forEach((l, li) => {
    let txt = '';
    palavras[li].forEach((w) => { const a = clamp(prog(T, 0.45 + (k / total) * 0.8, 0.6 + (k / total) * 0.8)); k++; txt += `<tspan opacity="${r3(a)}">${w} </tspan>`; });
    s += `<text x="960" y="${640 + li * 118}" text-anchor="middle" font-family="Gasoek One" font-size="104" fill="#FFF6E8" stroke="#1E1418" stroke-width="12" paint-order="stroke">${txt}</text>`;
  });
  const z = 1 + 0.045 * prog(T, 0, 3) + 0.03 * (1 - EZ.snap(prog(T, 0.2, 0.4)));
  return out(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
}


// ====================================================================== bloco 1
// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 10), aprovado pelo Giovanni em 2026-12-07 ("ficou TOP").
// Fica fora de um IIFE de propósito: T_PERF, T_MEIO, T_SETE e T_FIM são lidos pelo tempos_som.cjs (a música do som.py).
// quadro 0; entra com um soco de escala, dá um pulso quando a voz diz "mãos" e sai subindo.
function ganchoTxt(t, txt) {
  const sai = prog(t, fim(0) + 0.05, fim(0) + 0.35), op = 1 - sai;
  if (op <= 0) return '';
  const [l1, l2] = txt.split('|');
  const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, pw(0, 'mãos') - 0.05, pw(0, 'mãos') + 0.3)));
  const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt_) =>
    `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt_}</text>`;
  return `<defs><linearGradient id="plOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
    `<linearGradient id="plTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
    `<rect width="${W}" height="430" fill="url(#plTopo)" opacity="${r3(op)}"/>` +
    `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
    `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 86, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#plOuro)', l2)}</g></g>`;
}

// ====================================================================== 1. O GANCHO: a sacada do palácio
// Terceira pessoa, de dentro do palácio do governador: Pilatos lava as mãos numa sacada e, lá longe, depois da cidade,
// o monte da crucificação (montagem: Mateus 27:24, Lucas 23:44-45 e João 19:34). Poucos elementos: o arco, a
// balaustrada, Pilatos e a bacia; fora, o céu, a cidade e o monte.
const T_MEIO = () => pw(2, 'meiodia'), T_BRILHAR = () => pw(2, 'brilhar'), T_PERF = () => pw(3, 'perfurou');
// a passagem da cruz para a bacia: sem preto, a câmera mergulha na cruz e o corte cai no movimento (Giovanni, 2026-12-07:
// o preto depois da lança quebrava o ritmo; o único corte forte é o do fim do gancho)
const T_CORTE = () => fim(3) + 0.15;
// tempos do gesto de "Estou inocente": sai da água, mostra, acentua em "inocente", volta a lavar
const T_MOSTRA = () => pw(1, 'estou') - 0.55, T_VOLTA = () => fim(1) + 0.2;
function scPalacio(t) {
  const tM = T_MEIO(), tb = T_BRILHAR(), T = T_PERF(), tE = pw(1, 'estou'), tI = pw(1, 'inocente'), tF = fim(1);
  const d = E.inOut(prog(t, tM, tb + 0.5));
  const zIn = E.inOut(prog(t, seg(3) - 0.15, T - 0.1));        // o voo até a cruz termina antes do golpe
  const vento = E.inOut(prog(t, tM + 0.2, tb)) * (0.75 + 0.25 * Math.sin(t * 2.1));
  const far = fora(t, d, zIn);
  let mid = '', near = '';
  if (zIn < 0.97) {
    // Pilatos: lava as mãos; em "Estou inocente", ergue as mãos molhadas na frente do peito e mostra; volta a lavar;
    // quando escurece, para com as mãos no ar e olha o céu
    const para = E.inOut(prog(t, tM + 0.15, tM + 1.0)), ag = 1 - para;
    const bL = lavaL(t, ag), bR = lavaR(t, ag), t0 = T_MOSTRA(), t1 = T_VOLTA();
    let maoL = kf2(t, [[t0, bL], [t0 + 0.14, [bL[0], bL[1] + 9]], [t0 + 0.52, MAO.mostraL, EZ.over], [tI - 0.06, MAO.mostraL], [tI + 0.14, MAO.acentoL, EZ.over], [t1, MAO.mostraL], [t1 + 0.5, bL]]);
    let maoR = kf2(t, [[t0 + 0.04, bR], [t0 + 0.18, [bR[0], bR[1] + 9]], [t0 + 0.56, MAO.mostraR, EZ.over], [tI - 0.06, MAO.mostraR], [tI + 0.14, MAO.acentoR, EZ.over], [t1 + 0.05, MAO.mostraR], [t1 + 0.55, bR]]);
    const tre = para * Math.sin(t * 23) * 1.3;
    maoL = [lerp(maoL[0], MAO.arL[0], para) + tre, lerp(maoL[1], MAO.arL[1], para)]; maoR = [lerp(maoR[0], MAO.arR[0], para) - tre, lerp(maoR[1], MAO.arR[1], para)];
    const mostra = kf(t, [[t0, 0], [t0 + 0.5, 1], [t1, 1], [t1 + 0.5, 0]]);
    const look = kf2(t, [[t0 - 0.1, [0.3, 0.9]], [t0 + 0.35, [-0.2, 0.05]], [t1, [-0.2, 0.05]], [t1 + 0.5, [0.3, 0.9]], [tM + 0.2, [0.3, 0.9]], [tM + 0.55, [0.7, 0.1]], [tM + 1.0, [0.95, -0.7]]]);
    const susto = para;
    const ba = -0.5 - 0.15 * mostra - 0.1 * susto, bu = 0.3 + 0.4 * mostra + 0.5 * susto, voz = falar(t, tE, tF);
    const face = { look, lid: 0.3 * (1 - mostra) * (1 - susto), wide: 0.42 * susto, mouth: voz > 0.2 ? 'o' : null, blink: susto > 0.5 ? 0 : piscar(t, 0.4),
      open: Math.max(voz * 0.7, 0.14 * susto), curve: -0.4, mw: lerp(27, 21, Math.max(mostra, susto)), brow: [[ba, bu], [ba, bu]] };
    const nega = mostra * Math.sin((t - tE) * 8.5) * 2.2 * (1 - prog(t, tF - 0.4, tF));     // a cabeça nega de leve enquanto fala
    mid = sacada() + pilatosBacia(t, PP, { maoL, maoR, face, agito: ag * (1 - mostra), pingam: Math.max(mostra * ag, para * (1 - prog(t, tM + 1.0, tM + 2.4))),
      tilt: 4 - 7 * mostra * (1 - susto) - 9 * susto + nega, hx: 4 * (1 - mostra) + nega * 0.8, lean: 1.5 * (1 - mostra) - 2.2 * mostra - 2 * susto, bob: Math.sin(t * 2.2) * 2 + Math.sin(t * 8.2) * 1.5 * ag * (1 - mostra) }) +
      OP(0.5 * (1 - d), ciscos(t, 260, 100, 1400, 700, 16, 5));
    near = arcoPalacio(t, vento);
  }
  // câmera: pousa na sacada; aproxima em "Estou inocente"; quando o sol apaga, vai para o monte; depois voa até a cruz
  // do meio e chega antes do golpe. O arco, a sacada e a paisagem andam em velocidades diferentes (paralaxe).
  const [mx, my] = gw(1010, 400);
  const pouso = 1 - E.out(prog(t, 0, 1.2));
  const perto = E.inOut(prog(t, tE - 0.95, tE - 0.1)) * (1 - E.inOut(prog(t, tF + 0.15, tM + 0.4)));
  const p2 = E.inOut(prog(t, tM - 0.2, seg(3) - 0.15));
  let cx = lerp(960 - 235 * perto, 1000, p2), cy = lerp(540 + 44 * perto, 506, p2), z = lerp(1 + 0.07 * pouso + 0.36 * perto + 0.02 * prog(t, 0, tM), 1.2, p2);
  const soco = t < T + 0.02 ? 0 : 0.5 * EZ.snap(prog(t, T + 0.02, T + 0.14)) * (1 - 0.55 * E.inOut(prog(t, T + 0.14, T + 0.7)));
  cx = lerp(cx, mx, zIn); cy = lerp(cy, my, zIn); z = (lerp(z, 5.2, zIn) + soco + 0.4 * prog(t, T + 0.14, fim(3) + 0.4)) * (1 + 1.5 * E.in(prog(t, T_CORTE() - 0.34, T_CORTE())));
  const [sx, sy] = tremor(t, T + 0.1, 24, 0.5);
  const kF = lerp(0.9, 1, zIn), ver = (inner, k, kz) => olhar(inner, 960 + (cx - 960) * k, 540 + (cy - 540) * k, 1 + (z - 1) * kz, sx, sy);
  let svg = PL_DEFS + ver(far, kF, kF);
  if (zIn < 0.97) svg += ver(mid, 1, 1) + ver(near, 1.28, 1.2);
  // a escuridão chega até a sacada (Lucas 23:44: "trevas sobre toda a terra"), primeiro do lado do sol
  if (d > 0.004) {
    const k = lerp(0.5, 0.16, zIn), id = 'plTrv' + (UID++);
    svg += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0A0C18" stop-opacity="${r3(k * E.inOut(prog(d, 0.3, 1)))}"/><stop offset="1" stop-color="#0A0C18" stop-opacity="${r3(k * E.inOut(prog(d, 0, 0.7)))}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  }
  // o golpe: clarão, riscos de impacto saindo do lado e, no fim da frase, a íris fecha na cruz
  const lw = gw(LADO[0], LADO[1]), px = 960 + (lw[0] - cx) * z + sx, py = 540 + (lw[1] - cy) * z + sy;
  const flash = prog(t, T + 0.08, T + 0.12) * (1 - prog(t, T + 0.12, T + 0.5));
  if (flash > 0) svg += `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.45)}"/>`;
  const ri = prog(t, T + 0.09, T + 0.36);
  if (ri > 0 && ri < 1) {
    const R = rng(11); let g = '';
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI + R() * 0.3, r1 = 70 + 240 * ri + R() * 60, r2 = r1 + (160 + R() * 260) * (1 - ri * 0.5), wd = 0.012 + R() * 0.012;
      g += `<path d="M ${f1(px + Math.cos(a - wd) * r1)} ${f1(py + Math.sin(a - wd) * r1)} L ${f1(px + Math.cos(a) * r2)} ${f1(py + Math.sin(a) * r2)} L ${f1(px + Math.cos(a + wd) * r1)} ${f1(py + Math.sin(a + wd) * r1)} Z"/>`; }
    svg += `<g fill="#F2F5FF" opacity="${r3((1 - ri) * 0.85)}">${g}</g>`;
  }
  const r = out(svg, { vig: 0.9 + 0.5 * d });
  return { svg: r.svg + ganchoTxt(t, 'POR QUE QUEM MANDOU CRUCIFICAR|LAVOU AS MÃOS?'), html: '' };
}

const T_ROLO = (i) => (i === 0 ? pw(4, 'mateus') - 0.15 : seg(5) + 0.05 + i * 0.13);
const T_GOTAS = () => [seg(4) + 0.5, pw(4, 'água', 0.05)];
function scEvangelhos(t) {
  const tMat = pw(4, 'mateus'), junta = E.inOut(prog(t, seg(9) + 0.1, seg(9) + 1.1));
  let s = fundoMesa(t, 1);
  // 1º a bacia sozinha; some quando o rolo de Mateus chega
  const solo = (1 - prog(t, tMat - 0.25, tMat + 0.1));  // a bacia já está lá no corte
  if (solo > 0.01) { const z = 1 + 0.1 * E.inOut(prog(t, seg(4) - 0.2, tMat)); s += OP(solo, G(960, 560, z, brilho(0, 60, 620, 0.5 + 0.25 * pp(t, pw(4, 'água'), 0.3)) + baciaGrande(t, { cai: T_GOTAS() }))); }
  const vez = [[tMat - 0.1, seg(5) - 0.1], [seg(6), seg(7) - 0.2], null, [seg(7), seg(8) - 0.2], [seg(8), seg(9) - 0.1]];
  const ativo = (a) => (a ? E.inOut(prog(t, a[0] - 0.05, a[0] + 0.3)) * (1 - E.inOut(prog(t, a[1], a[1] + 0.3))) : 0);
  const hlAll = [Math.max(ativo(vez[0]), ativo(vez[1])), 0, ativo(vez[3]), ativo(vez[4])];
  const algum = Math.max(...hlAll) * (1 - junta);
  ROLOS.forEach((b, i) => {
    const tk = T_ROLO(i), k = pp(t, tk, 0.3), abre = t < tk ? 0 : EZ.over(prog(t, tk + 0.08, tk + 0.6)), hl = hlAll[i] * (1 - junta);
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
    s += rolo(x, ROLO.y, k, b.nome, dentro, { hl, dim: algum * (1 - hlAll[i]), cheio, rot, dy, abre });
  });
  if (junta > 0.3) s += brilho(960, ROLO.y, 700, 0.5 * E.inOut(prog(t, seg(9) + 0.8, seg(9) + 1.6)));
  const chega = 1 - EZ.snap(prog(t, T_CORTE(), T_CORTE() + 0.55));
  const z = 1.0 + 0.04 * prog(t, seg(4), seg(9)) + 0.08 * junta + 0.42 * chega;
  const fade = prog(t, sub(9, 2)[0] - 0.45, sub(9, 2)[0] - 0.22);
  const r = out(olhar(s, 960, 540, z) + (chega > 0.6 ? `<rect width="${W}" height="${H}" fill="#FFE2A8" opacity="${r3((chega - 0.6) * 0.5)}"/>` : '') + (fade > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(fade)}"/>` : ''), { vig: 1.3 });
  return r;
}

const T_SETE = () => sub(9, 2)[0];
const T_MARCA = (n) => lerp(pw(9, 'tentou') + 0.1, pw(9, 'sete') + 0.35, (n - 1) / 6);
function scSete(t) {
  const t0 = T_SETE(), tT = pw(9, 'tentou'), t1 = T_MARCA(1), t7 = T_MARCA(7);
  let s = `<g filter="url(#jzBlur3)">${salaJulgamento(t)}</g>`;
  // olhos de um lado para o outro, sem saída; quando as marcas acendem, ele acompanha uma por uma, da esquerda para a direita
  const conta = prog(t, tT, fim(9)), sobe = E.inOut(prog(t, tT - 0.1, t1 + 0.1));
  const lx = lerp(Math.sin((t - t0) * 2.6) * 0.8, lerp(-0.85, 0.85, E.sine(prog(t, t1, t7 + 0.1))), sobe), look = [lx, lerp(0.1, -0.85, sobe)];
  const P = { x: 960, y: 1300, s: 1.9 };
  const aperta = Math.sin(t * 7) * 6, bate = [1, 2, 3, 4, 5, 6, 7].reduce((a, n) => a + (t >= T_MARCA(n) ? Math.max(0, 1 - (t - T_MARCA(n)) / 0.22) : 0), 0);
  const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 2.4) * 3 + bate * 5, tilt: lx * 3.5,
    face: { look, wide: 0.45 + 0.3 * conta, blink: sobe > 0.5 ? 0 : piscar(t, 0.7), sweat: true, curve: -0.6, mw: 24, open: 0.1 * conta, brow: [[-0.75, 0.55 + 0.2 * conta], [-0.75, 0.55 + 0.2 * conta]] },
    armL: { to: [-30 + aperta, -236], hand: 'fist', front: true }, armR: { to: [30 - aperta, -240], hand: 'fist', front: true } });
  s += brilho(P.x, 540, 760, 0.3) + L.tudo;
  // as sete marcas, em arco por cima da cabeça: cada uma bate (entra grande e assenta) e solta um anel
  for (let n = 1; n <= 7; n++) {
    const a = (n - 4) / 3, x = 960 + a * 660, y = 130 + a * a * 170, tn = T_MARCA(n);
    if (t >= tn) s += marca(x, y, n, lerp(1.9, 1, EZ.snap(prog(t, tn, tn + 0.16))) * (n === 7 ? 1.12 : 1), prog(t, tn + 0.08, tn + 0.5));
  }
  const z = lerp(1.0, 1.09, E.inOut(prog(t, t0 - 0.2, fim(9) + 0.4))) + 0.014 * bate;
  const [sx, sy] = tremor(t, t7 + 0.1, 12, 0.4);
  const abre = 1 - prog(t, t0 - 0.22, t0 + 0.05);
  const r = out(olhar(s, 960, 520, z, sx, sy) + (abre > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(abre)}"/>` : ''), { vig: 1.2 });
  return r;
}

// ====================================================================== 4. "por que aquela água não lavou nada"
// De volta à sacada, já no escuro e mais de perto: Pilatos olha as mãos molhadas; atrás dele, lá longe, as cruzes.
const T_FIM = () => fim(10) + 0.14;
function scAgua(t) {
  const tA = pw(10, 'água'), tN = pw(10, 'não'), tZ = T_FIM();
  let fundo = fora(t, 1, 0) + sacada() + `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#0A0C18" opacity="0.4"/>`;
  let s = olhar(fundo, 1080, 560, 1.5);
  // ele tira as mãos da água e olha para elas; em "não lavou nada", as mãos tremem e ele ergue o olhar
  const P = { x: 580, y: 1130, s: 1.6 };
  const sobe = E.inOut(prog(t, seg(10) + 0.1, seg(10) + 0.9)), treme = prog(t, tN, tN + 0.3) * (1 - prog(t, tZ + 0.3, tZ + 1.2)) * Math.sin(t * 38) * 4;
  const maoL = kf2(t, [[seg(10) + 0.1, lavaL(t, 0)], [seg(10) + 0.9, [-46, -244], EZ.over], [tZ, [-46, -244]], [tZ + 0.9, [-40, -226]]]);
  const maoR = kf2(t, [[seg(10) + 0.16, lavaR(t, 0)], [seg(10) + 0.96, [58, -242], EZ.over], [tZ, [58, -242]], [tZ + 0.9, [54, -224]]]);
  const olha = E.inOut(prog(t, tN + 0.5, tN + 1.1));
  const face = { look: [lerp(0.2, 0.1, olha), lerp(0.95, -0.1, olha)], wide: 0.35 + 0.35 * prog(t, tN, tN + 0.4), blink: piscar(t, 0.2), curve: -0.6, mw: 24, brow: [[-0.8, 0.6], [-0.8, 0.6]] };
  s += `<g>${pilatosBacia(t, P, { maoL: [maoL[0] + treme, maoL[1]], maoR: [maoR[0] - treme, maoR[1]], face, agito: 0.25 * (1 - sobe), pingam: sobe * (1 - 0.6 * prog(t, tZ, tZ + 1)), tilt: lerp(7, 0, olha), bob: Math.sin(t * 2) * 2.5 })}</g>`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#0A0C18" opacity="${r3(0.36 + 0.2 * E.inOut(prog(t, tZ, tZ + 1.2)))}"/>`;
  // a luz fria que vem do monte pega no contorno dele
  s += brilho(1330, 380, 620, 0.22, 'jzGlowW');
  const k = E.inOut(prog(t, seg(10) - 0.2, tZ + 1.6)), soco = t < tZ ? 0 : 0.07 * EZ.snap(prog(t, tZ, tZ + 0.12));
  const fadeIn = 1 - prog(t, seg(10) - 0.2, seg(10) + 0.2), fadeOut = E.inOut(prog(t, tZ + 1.1, tZ + 2.0));
  const [sx, sy] = tremor(t, tZ, 9, 0.4);
  const r = out(PL_DEFS + cam(s, 1050, 520, lerp(1.0, 1.14, k) + soco, sx, sy) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(Math.max(fadeIn, fadeOut))}"/>`, { vig: 1.5 + 0.8 * prog(t, tZ, tZ + 0.4) });
  return r;
}


// ====================================================================== efeitos sonoros: o instante vem da animação
// [t, nome, volume (0 a 1), duração (só ambiente)]. Nomes da biblioteca assets/sons/ ou feitos no som.py (lavar, gota,
// rajada, lanca, golpe, fecha, junta, fim).
// É uma função porque os tempos de palavra só existem depois de a página montar a legenda; o tempos_som.cjs a chama.
const SOM_1 = () => {
  const T = T_PERF(), tM = T_MEIO(), t0 = T_MOSTRA(), t1 = T_VOLTA(), tMat = pw(4, 'mateus'), s = [];
  // 1. a sacada
  s.push([0, 'sino_grave', 0.42]);                                        // o 1º quadro já tem peso
  s.push([0, 'brisa', 0.44, tM + 0.7]);                                   // dia: brisa e pássaros, que se calam quando o sol apaga
  s.push([0.05, 'lavar', 0.48, t0 - 0.05], [t1 + 0.4, 'lavar', 0.5, tM + 0.5 - (t1 + 0.4)]);
  s.push([t0 + 0.16, 'sai_agua', 0.5], [t0 + 0.7, 'gota', 0.42], [t0 + 1.25, 'gota', 0.34], [t0 + 1.9, 'gota', 0.28], [t1 + 0.42, 'entra_agua', 0.42]);
  s.push([tM + 0.2, 'rajada', 0.62, seg(3) + 0.5 - (tM + 0.2)], [tM + 1.2, 'gota', 0.34], [tM + 2.1, 'gota', 0.26]);
  s.push([seg(3) - 0.15, 'voo', 0.5, T - 0.1 - (seg(3) - 0.15)], [T + 0.02, 'lanca', 0.8], [T + 0.1, 'golpe', 1], [T_CORTE() - 0.42, 'whoosh2', 0.5]);
  // 2. a mesa: a gota na bacia, os rolos desenrolando, a pena a cada pedaço que um evangelho guardou
  T_GOTAS().forEach((tg, i) => s.push([tg, 'gota', i ? 0.6 : 0.72]));
  [0, 1, 2, 3].forEach((i) => s.push([T_ROLO(i) + 0.08, 'pergaminho', i ? 0.4 : 0.55]));
  s.push([tMat + 0.05, 'pena', 0.36], [pw(6, 'recado', -0.05), 'pena', 0.4], [pw(7, 'herodes', -0.1), 'pena', 0.4], [pw(8, 'conversa', -0.1), 'pena', 0.4]);
  s.push([seg(9) + 0.1, 'junta', 0.5]);
  // 3. as sete tentativas: o coração, cada marca batendo, a sétima com o tambor
  s.push([T_SETE() - 0.2, 'whoosh2', 0.36], [T_SETE() + 0.1, 'coracao', 0.5], [T_SETE() + 1.25, 'coracao', 0.5]);
  for (let n = 1; n <= 7; n++) s.push([T_MARCA(n), 'marca', 0.46 + 0.05 * n]);
  s.push([T_MARCA(7) + 0.02, 'tambor', 0.62]);
  // 4. a sacada no escuro: vento, as gotas das mãos e a batida depois de "nada"
  s.push([seg(10) - 0.2, 'vento_a', 0.4, LIMITES[1] - seg(10) + 0.2], [seg(10) + 0.3, 'sai_agua', 0.4], [seg(10) + 1.2, 'gota', 0.36], [seg(10) + 2.0, 'gota', 0.3], [pw(10, 'água', -0.3), 'gota', 0.3]);
  s.push([T_FIM(), 'fim', 1]);
  return s;
};

const BLOCO_1 = { som: SOM_1(), cenas: [
  { a: 0, b: T_CORTE(), f: scPalacio, ref: [[seg(1), 'Mateus 27:24'], [seg(2), 'Lucas 23:44-45'], [seg(3), 'João 19:34']], dark: true },
  { a: T_CORTE(), b: sub(9, 2)[0] - 0.22, f: scEvangelhos, ref: null, cut: true, dark: true },
  { a: sub(9, 2)[0] - 0.22, b: seg(10) - 0.2, f: scSete, ref: null, dark: true },
  { a: seg(10) - 0.2, b: LIMITES[1], f: scAgua, ref: null, dark: true },
] };


// ====================================================================== bloco 2
// Bloco 2: quem era Pilatos (frases 11 a 18; Lucas 3:1, Lucas 13:1, João 18:31). Planos: Pilatos sai do escuro e
// entra na luz da janela, e olha para a câmera; Pilatos no estrado com os soldados; o mapa com a Judeia acendendo e
// Jerusalém; o close duro; contaram a Jesus (gente em volta dele na estrada); a memória do altar com as sombras dos
// soldados chegando (sem sangue); Pilatos aponta e a câmera revela a cruz vazia ao longe; os líderes na praça; o chefe
// dos sacerdotes diz "Nós não temos o direito"; a câmera afasta e só Pilatos fica na luz; congela, a cor sai e o anel
// dourado marca o detalhe (o laço que se paga no bloco 11).
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const sil = (svg, id = 'plSil') => `<g filter="url(#${id})">${svg}</g>`;
  // rostos
  const duro = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.55 * k, 0.05], [0.55 * k, 0.05]], lid: 0.3 * k, curve: -0.25 * k, mw: 24, ...o });
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.2, curve: 0.05, ...o });
  // o chão de pedra da sala de dentro (a salaJulgamento não tem piso): lajes em perspectiva a partir de y0
  function pisoSala(y0) {
    let s = `<rect x="-800" y="${y0}" width="3520" height="1200" fill="#8A6E58"/><rect x="-800" y="${y0}" width="3520" height="14" fill="#B49A80"/>`;
    for (let i = -10; i <= 10; i++) s += `<line x1="${960 + i * 170}" y1="${y0}" x2="${960 + i * 430}" y2="${y0 + 700}" stroke="#6E5644" stroke-width="4"/>`;
    [y0 + 60, y0 + 150, y0 + 290].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#6E5644" stroke-width="4"/>`; });
    return s + `<line x1="-800" y1="${y0}" x2="2720" y2="${y0}" ${stk(5)}/>`;
  }
  // a lança em pé na mão do soldado (no espaço do boneco)
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  const soldado = (x, y, s, i, t, fl = false, o = {}) => fig({ x, y, s, c: SOLDADO(i), t, flip: fl, armR: { to: [128, -200], hand: 'fist' }, face: { blink: piscar(t, i + 0.3), brow: [[0.3, 0], [0.3, 0]], ...(o.face || {}) }, ...o }).tudo + lanca(x, y, s, fl);
  // cruz vazia (só as traves), em silhueta
  const cruzVazia = (x, base, s, cor) => G(x, base, s, `<rect x="-17" y="-560" width="34" height="566" rx="4" fill="${cor}"/><rect x="-178" y="-464" width="356" height="32" rx="4" fill="${cor}"/>`);

  // ================================================================ tempos
  const T = {
    quem: LIMITES[1], olha: pw(11, 'quem', -0.1), gov: at(12), mapa: pw(12, 'governador', -0.14), duro: at(13), cont: at(14),
    mem: pw(14, 'pilatos', -0.2), cruz: at(15), lid: at(16), nos: pw(16, 'nós', -0.22), so: at(17), guarda: at(18), fim: LIMITES[2],
  };

  // ================================================================ 11. "Primeiro, entenda quem era Pilatos"
  // A sala de dentro, no escuro. Pilatos atravessa a sala em silhueta, entra na faixa de luz da janela, a cor chega nele
  // e, em "quem era Pilatos", ele olha para a câmera. A câmera vai junto e aproxima.
  const QX0 = 760, QX1 = 1300, QY = 1130, QS = 1.28;
  function scQuem(t) {
    const u = prog(t, T.quem, T.quem + 1.35), x = lerp(QX0, QX1, E.out(u) * 0.35 + u * 0.65), anda = u < 1;
    const luz = E.inOut(prog(t, T.quem + 0.75, T.quem + 1.55));
    let s = salaJulgamento(t) + pisoSala(980);
    s += escuro(0.62 - 0.22 * luz);
    // a faixa de luz da janela por cima do escuro
    s += `<path d="M 1384 220 L 1676 220 L 1300 1500 L 620 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.55 + 0.25 * luz)}"/>` + brilho(1360, 600, 520, 0.28 + 0.3 * luz);
    const vira = E.inOut(prog(t, T.olha - 0.25, T.olha + 0.2));
    const face = { look: [lerp(0.9, 0, vira), lerp(0.1, 0, vira)], blink: vira > 0.1 && vira < 0.9 ? 0 : piscar(t, 0.5), brow: [[0.25 * vira, 0.05], [0.25 * vira, 0.05]], lid: 0.18 * vira, curve: -0.15, mw: 24 };
    const o = { x, y: QY, s: QS, c: PILATOS, t, walk: anda ? PI * 4 * u : null, face, tilt: lerp(-3, 2, vira), hx: lerp(6, 0, vira) };
    const L = fig(o);
    s += OP(luz, L.tudo) + OP(1 - luz, sil(L.tudo));
    s += ciscos(t, 1080, 280, 520, 700, 14, 21);
    const k = E.inOut(prog(t, T.quem, T.gov));
    return out(PL_DEFS + olhar(s, lerp(1040, 1290, k), lerp(610, 640, k), zl(k, 1.0, 1.42)), { vig: 1.4 });
  }

  // ================================================================ 12. "Pôncio Pilatos era o governador romano da Judeia"
  // (a) no estrado do Pretório, com as bandeiras e os soldados de guarda; a câmera desce e aproxima
  function scEstrado(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    s += soldado(640, 622, 0.52, 2, t) + soldado(1280, 622, 0.52, 3, t, true);
    s += fig({ x: 960, y: 622, s: 0.6, c: PILATOS, t, face: duro(t, 0.2, 0.7, { look: [0, 0.1] }), armL: { to: [-118, -176], hand: 'fist' }, armR: { to: [118, -176], hand: 'fist' } }).tudo;
    const k = E.inOut(prog(t, T.gov, T.mapa + 0.3));
    return out(olhar(s, 960, lerp(380, 450, k), zl(k, 1.45, 1.75)), { vig: 1.1 });
  }
  // (b) o mapa: a Judeia acende e o pino cai em Jerusalém
  function scMapa(t) {
    const tj = pw(12, 'judeia', -0.25);
    let s = fundoMesa(t, 0.9) + mapaTerra(t, { nomes: false, destaque: 'judeia', dk: E.inOut(prog(t, tj, tj + 0.45)), pino: prog(t, pw(12, 'romano', -0.1), pw(12, 'romano', 0.35)) });
    s += brilho(930, 690, 420, 0.3 * prog(t, tj, tj + 0.5));
    // os nomes (os do mapaTerra põem JUDEIA em cima de Jerusalém): GALILEIA no meio da região, JUDEIA mais abaixo
    const kJ = E.inOut(prog(t, tj, tj + 0.45)), nome = (x, y, fs, txt) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(fs)}" fill="#4A3018" stroke="#EEDDB8" stroke-width="8" paint-order="stroke">${txt}</text>`;
    s += nome(960, 250, 46, 'GALILEIA') + nome(900, 800, 46 + 12 * kJ, 'JUDEIA');
    const k = E.inOut(prog(t, T.mapa, T.duro));
    const [tx, ty] = tremor(t, pw(12, 'romano', 0.25), 6, 0.3);
    return out(olhar(s, lerp(960, 940, k), lerp(480, 565, k), zl(k, 0.98, 1.26), tx, ty), { vig: 1.2 });
  }

  // ================================================================ 13. "E não era um homem mole": o close duro
  function scDuro(t) {
    const tm = pw(13, 'mole', -0.05);
    let s = desfoca(salaJulgamento(t) + escuro(0.35), 'jzBlur7');
    const fecha = E.inOut(prog(t, T.duro + 0.1, T.duro + 0.7));
    const face = { look: [0, 0.05], blink: piscar(t, 1.1), brow: [[0.2 + 0.5 * fecha, 0.1], [0.2 + 0.5 * fecha, 0.1]], lid: 0.12 + 0.28 * fecha, curve: -0.1 - 0.25 * fecha, mw: 23 };
    s += brilho(1150, 420, 560, 0.25) + fig({ x: 960, y: 1390, s: 2.2, c: PILATOS, t, noShadow: true, face, tilt: -2 * fecha, bob: Math.sin(t * 2) * 2,
      armL: { to: [-122, -168], hand: 'fist' }, armR: { to: [122, -168], hand: 'fist' } }).tudo;
    const entra = 1 - EZ.snap(prog(t, T.duro, T.duro + 0.32));
    const soco = t < tm ? 0 : 0.06 * EZ.snap(prog(t, tm, tm + 0.12)) * (1 - 0.4 * prog(t, tm + 0.12, tm + 0.6));
    const [tx, ty] = tremor(t, tm, 7, 0.3);
    return out(olhar(s, 960, 520, 1.0 - 0.1 * entra + 0.04 * prog(t, T.duro, T.cont) + soco, tx, ty), { vig: 1.35 });
  }

  // ================================================================ 14. "contaram a Jesus" (Lucas 13:1)
  // Na estrada, de dia: Jesus de pé, calmo, ouvindo; um homem conta, com as mãos; outros dois em volta.
  function estrada(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="1300" fill="url(#jzSkyDay)"/>` + cloud(((420 + t * 8) % 2900) - 400, 150, 0.85, '#FFFFFF', '#E3E7EE');
    s += hills(560, 70, 0.004, 7, '#B9C2A2', 0, -600, 2520) + hills(640, 50, 0.006, 9, '#A7B08A', 0, -600, 2520);
    s += `<rect x="-600" y="700" width="3120" height="900" fill="#D9C4A0"/><path d="M -600 700 L 2520 700" ${stk(4)}/>`;
    s += `<path d="M 700 700 L 1220 700 L 1900 1500 L 20 1500 Z" fill="#E6D4B2"/>`;
    [[-160, 700, 0.9], [2080, 700, 1.0]].forEach(([x, y, k]) => { s += palmeira(x, y, k, t); });
    return s;
  }
  function scContaram(t) {
    let s = estrada(t);
    const fala = bocaDe(t, 14), ges = Math.sin(t * 6.3) * 16;
    s += figP(300, 940, 0.75, POVO(2), t, { olhar: 0.8 });
    s += fig({ x: 640, y: 1040, s: 0.92, c: POVO(0), t, lean: -3, face: { look: [0.85, -0.1], blink: piscar(t, 0.3), open: fala, brow: [[-0.35, 0.4], [-0.35, 0.4]], curve: -0.2 },
      armL: { to: [-118, -170], hand: 'mitt' }, armR: { to: [150 + ges * 0.5, -262 + ges], hand: 'open' } }).tudo;
    s += fig({ x: 1080, y: 1010, s: 0.9, c: JESUS, t, face: calmo(t, 0.9, { look: [-0.6, 0.15] }) }).tudo;
    s += fig({ x: 1470, y: 1050, s: 0.94, c: POVO(1), t, flip: true, face: { look: [0.7, 0], blink: piscar(t, 1.7), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.2 } }).tudo;
    const k = E.inOut(prog(t, T.cont, T.mem));
    return out(olhar(s, lerp(930, 1010, k), lerp(600, 580, k), zl(k, 1.02, 1.16)), { vig: 1.1 });
  }

  // ================================================================ 14. a memória: o altar e as sombras dos soldados
  // Sépia. O altar com o fogo e a fumaça, dois galileus de mãos erguidas; a câmera vai para a esquerda e mostra as
  // silhuetas dos soldados romanos chegando com as lanças; os galileus viram a cabeça. Nada de sangue nem de corpos.
  function altar(t, x, y, k) {
    const fl = 1 + 0.1 * Math.sin(t * 17) + 0.07 * Math.sin(t * 7.3);
    let g = `<path d="M -170 0 L -150 -220 L 150 -220 L 170 0 Z" fill="#B8A07E" ${stk(7)}/><path d="M -150 -220 L 150 -220 L 150 -190 L -150 -190 Z" fill="#9C8466" ${stk(5)}/>`;
    [-1, 1].forEach((sd) => { g += `<path d="M ${sd * 150 - 22} -220 L ${sd * 150 - 8} -262 L ${sd * 150 + 8} -220 Z" fill="#B8A07E" ${stk(5)}/>`; });
    g += `<path d="M -120 -150 l 60 0 M 40 -110 l 80 0 M -90 -60 l 70 0" stroke="#8A7458" stroke-width="5" stroke-linecap="round"/>`;
    g += `<rect x="-90" y="-236" width="180" height="20" rx="6" fill="#5A3A22" ${stk(4)}/>`;
    // o fogo
    g += `<path d="M -80 -230 C -90 ${f1(-300 * fl * k)} -30 ${f1(-330 * fl * k)} 0 ${f1(-380 * fl * k)} C 30 ${f1(-320 * fl * k)} 96 ${f1(-300 * fl * k)} 80 -230 Z" fill="#FFB43C" ${stk(5)}/>`;
    g += `<path d="M -40 -232 C -40 ${f1(-280 * fl * k)} -10 ${f1(-290 * fl * k)} 0 ${f1(-320 * fl * k)} C 14 ${f1(-286 * fl * k)} 46 ${f1(-276 * fl * k)} 40 -232 Z" fill="#FFF0A8"/>`;
    let fum = '';
    for (let i = 0; i < 6; i++) { const ph = (t * 0.32 + i / 6) % 1; fum += puff(Math.sin(i * 1.7 + t * 0.6) * 40 + ph * 120, -380 - ph * 520, 40 + ph * 90, (1 - ph) * 0.8, t, i, '#DCD3C6'); }
    return G(x, y, 1, g) + G(x, y, 1, fum) + brilho(x, y - 300, 360, 0.5 * k);
  }
  function scMemoria(t) {
    const t0 = T.mem, tS = pw(14, 'sangue', -0.3), tSac = pw(14, 'sacrifícios', -0.1);
    const pan = E.inOut(prog(t, tS - 0.3, tS + 1.2)), vira = E.inOut(prog(t, tS + 0.4, tS + 0.9));
    let s = muro(-600, -300, 2520, 760, { base: '#D9C2A0', line: '#A98E6C' }, 33, 104) + `<rect x="-600" y="740" width="3120" height="800" fill="#CDB48E"/><line x1="-600" y1="740" x2="2520" y2="740" ${stk(5)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 180}" y1="740" x2="${960 + i * 400}" y2="1400" stroke="#B09670" stroke-width="4"/>`;
    s += altar(t, 1180, 820, 1 + 0.35 * EZ.over(prog(t, tSac, tSac + 0.4)) * (1 - prog(t, tSac + 0.4, tSac + 1.4)));
    // os galileus que ofereciam, de mãos erguidas; viram a cabeça para os soldados
    const g1 = { blink: vira > 0.5 ? 0 : piscar(t, 0.4), look: [lerp(0.6, -0.9, vira), lerp(-0.6, 0, vira)], wide: 0.6 * vira, brow: [[-0.6 * vira, 0.5 * vira], [-0.6 * vira, 0.5 * vira]], curve: -0.3 * vira };
    const desce = vira * 60;
    s += fig({ x: 860, y: 900, s: 0.78, c: POVO(0), t, face: g1, lean: 4 * vira, armL: { to: [-196, -392 + desce], hand: 'open' }, armR: { to: [196, -394 + desce], hand: 'open' } }).tudo;
    s += fig({ x: 1520, y: 910, s: 0.78, c: POVO(1), t, face: { ...g1, look: [lerp(-0.6, -0.9, vira), lerp(-0.6, 0, vira)] }, armL: { to: [-196, -392 + desce], hand: 'open' }, armR: { to: [196, -392 + desce], hand: 'open' } }).tudo;
    // as silhuetas dos soldados entrando pela esquerda, com as lanças
    let sold = '';
    [[0, 0.95, 960], [1, 1.05, 1010], [2, 0.9, 935]].forEach(([i, k, y], j) => {
      const u = prog(t, tS - 0.6 + j * 0.25, tS + 1.6 + j * 0.25), x = lerp(-360 - j * 220, 340 - j * 240, u);
      sold += soldado(x, y, k, i, t, false, { walk: u < 1 ? PI * 4 * u : null });
    });
    s += sil(sold) + `<path d="M -600 1000 L 700 1000 L 1100 1500 L -600 1500 Z" fill="#000" opacity="${r3(0.15 * pan)}"/>`;
    const inner = PL_DEFS + olhar(s, lerp(1180, 700, pan), lerp(560, 600, pan), zl(prog(t, t0, T.cruz), 1.12, 1.0) + 0.05 * pan);
    return memoria(inner, t, t0);
  }

  // ================================================================ 15. "E só ele podia mandar alguém pra cruz"
  // Pilatos de perto, à esquerda; ele estende o braço e a câmera vai até onde ele aponta: uma cruz vazia no monte, longe.
  function scCruz(t) {
    const tm = pw(15, 'mandar', -0.15), tc = pw(15, 'cruz', -0.1);
    let s = `<rect x="-600" y="-500" width="3120" height="1400" fill="url(#jzSkyRed)"/>` + brilho(1500, 520, 600, 0.45);
    s += hills(650, 60, 0.004, 13, '#5A3440', 0, -600, 2520);
    s += `<path d="M 1180 700 Q 1480 540 1780 700 Z" fill="#3A1F2A"/>` + cruzVazia(1480, 590, 0.3 * (0.85 + 0.15 * E.out(prog(t, tc - 0.3, tc + 0.3))), '#1C0E14');
    s += hills(760, 40, 0.005, 17, '#2E1820', 0, -600, 2520) + `<rect x="-600" y="780" width="3120" height="800" fill="#2E1820"/>`;
    const ap = E.inOut(prog(t, tm, tm + 0.45));
    const maoR = kf2(t, [[tm, [110, -170]], [tm + 0.22, [200, -270]], [tm + 0.45, [250, -390], EZ.over]]);
    s += brilho(520, 700, 520, 0.35) + fig({ x: 520, y: 1330, s: 1.85, c: PILATOS, t, noShadow: true, lean: -2 * ap,
      face: duro(t, 0.6, 0.8, { look: [lerp(0.3, 0.95, ap), lerp(0.1, -0.15, ap)] }), tilt: 3 * ap,
      armL: { to: [-118, -170], hand: 'fist' }, armR: { to: maoR, hand: 'point' } }).tudo;
    s += escuro(0.18, '#1A0A10');
    const k = E.inOut(prog(t, tm - 0.1, tc + 0.2));
    return out(olhar(s, lerp(600, 1150, k), lerp(580, 600, k), zl(k, 1.35, 1.12) + 0.04 * prog(t, tc, T.lid)), { vig: 1.4 });
  }

  // ================================================================ 16. os líderes: "Nós não temos o direito" (João 18:31)
  // (a) na praça, os chefes dos sacerdotes falam para cima, para Pilatos no estrado
  const PRIESTS = [[620, 0], [850, 1], [1080, 2], [1310, 3]];
  function scLideres(t) {
    let s = pretorioFora(t, { hora: 'manha' });
    s += fig({ x: 960, y: 622, s: 0.52, c: PILATOS, t, face: duro(t, 0.2, 0.5, { look: [0, 0.6] }), armL: { to: [-118, -176], hand: 'fist' }, armR: { to: [118, -176], hand: 'fist' } }).tudo;
    const ges = Math.sin(t * 5.5) * 12;
    PRIESTS.forEach(([x, i], j) => {
      const fala = j === 1 ? Math.max(0, Math.sin(t * 9)) * 0.5 * prog(t, seg(16), seg(16) + 0.3) : 0;
      s += fig({ x, y: 1090, s: 0.82, c: SACERDOTE(i), t, flip: j > 1, face: { look: [j > 1 ? -0.3 : 0.3, -0.85], blink: piscar(t, j + 0.6), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3, open: fala },
        armR: j === 1 ? { to: [140, -340 + ges], hand: 'point' } : { to: [110, -150], hand: 'mitt' }, armL: { to: [-110, -150], hand: 'mitt' } }).tudo;
    });
    const k = E.inOut(prog(t, T.lid, T.nos));
    return out(olhar(s, 960, lerp(640, 560, k), zl(k, 1.1, 1.0)), { vig: 1.15 });
  }
  // (b) o chefe dos sacerdotes, de perto, diz a frase; a praça desfocada atrás
  function scNos(t) {
    const a = pw(16, 'nós', -0.05), tD = pw(16, 'direito'), tN = pw(16, 'ninguém');
    let s = desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 760, 1.6), 'jzBlur7');
    s += desfoca(fig({ x: 1500, y: 1300, s: 1.5, c: SACERDOTE(2), t, flip: true, face: { look: [0.6, -0.3], blink: piscar(t, 2.2), brow: [[0.4, 0], [0.4, 0]], curve: -0.3 } }).tudo, 'jzBlur3');
    const bate = (tb) => (t < tb ? 0 : Math.exp(-(t - tb) * 6) * Math.sin((t - tb) * 14));
    const maoR = [170, -300 - 40 * prog(t, a, a + 0.3) + 34 * Math.abs(bate(tD)) + 34 * Math.abs(bate(tN))];
    s += fig({ x: 820, y: 1400, s: 2.0, c: SACERDOTE(1), t, noShadow: true, lean: 2,
      face: { look: [0.4, -0.55], blink: piscar(t, 0.8), open: falaEntre(t, a, fim(16)), brow: [[0.6, 0.15], [0.6, 0.15]], curve: -0.35, mw: 24 }, tilt: -3 + 2 * bate(tN),
      armL: { to: [-116, -176], hand: 'mitt' }, armR: { to: maoR, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.nos, T.so));
    return out(olhar(s, lerp(880, 860, k), 520, zl(k, 1.0, 1.12)), { vig: 1.3 });
  }

  // ================================================================ 17. "aquele julgamento dependia de um homem só"
  // Começa perto de Pilatos no estrado; a câmera afasta e mostra a praça (os sacerdotes, os soldados), e tudo em volta
  // escurece até só ele ficar na luz.
  function soMundo(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true, cadeira: true });
    s += fig({ x: 960, y: 622, s: 0.58, c: PILATOS, t, face: duro(t, 0.3, 0.6, { look: [0, 0.35] }), armL: { to: [-112, -180], hand: 'fist' }, armR: { to: [112, -180], hand: 'fist' } }).tudo;
    PRIESTS.forEach(([x, i], j) => { s += fig({ x: x - 40 + j * 30, y: 1010, s: 0.62, c: SACERDOTE(i), t, flip: j > 1, face: { look: [j > 1 ? -0.3 : 0.3, -0.8], blink: piscar(t, j + 1.4), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 } }).tudo; });
    return s;
  }
  const SO_CAM = (t) => { const k = E.inOut(prog(t, T.so, T.so + 2.6)); return [960, lerp(470, 560, k), zl(k, 2.3, 1.0)]; };
  const soLuz = (t) => E.inOut(prog(t, T.so + 0.9, pw(17, 'só', 0.2)));
  function scSo(t) {
    const [cx, cy, z] = SO_CAM(t), d = soLuz(t);
    const s = soMundo(t) + lupa(960, 480, lerp(520, 230, d), d, { aro: false, escuro: 0.86 });
    return out(olhar(s, cx, cy, z), { vig: 1.2 + 0.5 * d });
  }

  // ================================================================ 18. "Guarda esse detalhe. Ele vai pesar no fim."
  // Congela a praça no instante em que só Pilatos está na luz; a cor sai (sépia) e um anel dourado se desenha em volta
  // dele; em "pesar" o anel bate e a câmera dá um empurrão.
  function scGuarda(t) {
    const tf = T.guarda - 0.02, [cx, cy, z0] = SO_CAM(tf), d = soLuz(tf);
    const base = soMundo(tf) + lupa(960, 480, lerp(520, 230, d), d, { aro: false, escuro: 0.86 });
    const sep = E.inOut(prog(t, T.guarda + 0.1, T.guarda + 0.8)), tD = pw(18, 'detalhe', -0.1), tP = pw(18, 'pesar', -0.05);
    let s = OP(1 - sep, base) + OP(sep, `<g filter="url(#jzSepia)">${base}</g>`);
    // o anel: desenha em "detalhe", bate em "pesar"
    const dr = E.inOut(prog(t, tD, tD + 0.6)), bt = t < tP ? 0 : EZ.snap(prog(t, tP, tP + 0.1)) * (1 - E.inOut(prog(t, tP + 0.1, tP + 0.7)));
    const R = 230 * (1 + 0.08 * bt) * (1 + 0.015 * Math.sin(t * 4));
    if (dr > 0.01) {
      s += brilho(960, 470, R * 1.6, 0.3 * dr + 0.25 * bt);
      s += `<circle cx="960" cy="470" r="${f1(R)}" fill="none" stroke="${OL}" stroke-width="20" pathLength="1" stroke-dasharray="${r3(dr)} 1" transform="rotate(-90 960 470)" opacity="0.7"/>`;
      s += `<circle cx="960" cy="470" r="${f1(R)}" fill="none" stroke="#FFD86A" stroke-width="11" pathLength="1" stroke-dasharray="${r3(dr)} 1" transform="rotate(-90 960 470)"/>`;
      if (bt > 0.01) s += `<circle cx="960" cy="470" r="${f1(R + 70 * E.out(prog(t, tP, tP + 0.6)))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(10 * (1 - prog(t, tP, tP + 0.6)))}" opacity="${r3(1 - prog(t, tP, tP + 0.6))}"/>`;
    }
    const k = E.inOut(prog(t, T.guarda, T.fim));
    const [tx, ty] = tremor(t, tP + 0.05, 9, 0.35);
    return out(olhar(s, cx, lerp(cy, 500, k), lerp(z0, 1.22, k) + 0.05 * bt, tx, ty), { vig: 1.7 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.quem, b: T.gov, f: scQuem, ref: null, cut: true },
    { a: T.gov, b: T.mapa, f: scEstrado, ref: null, cut: true },
    { a: T.mapa, b: T.duro, f: scMapa, ref: [[T.mapa, 'Lucas 3:1']], cut: true },
    { a: T.duro, b: T.cont, f: scDuro, ref: null, cut: true },
    { a: T.cont, b: T.mem, f: scContaram, ref: [[seg(14), 'Lucas 13:1']], cut: true },
    { a: T.mem, b: T.cruz, f: scMemoria, ref: null, cut: true },
    { a: T.cruz, b: T.lid, f: scCruz, ref: null, cut: true },
    { a: T.lid, b: T.nos, f: scLideres, ref: [[seg(16), 'João 18:31']], cut: true },
    { a: T.nos, b: T.so, f: scNos, ref: null, cut: true },
    { a: T.so, b: T.guarda, f: scSo, ref: null, cut: true },
    { a: T.guarda, b: T.fim, f: scGuarda, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [T.quem + 0.05, 'passos_b', 0.4, 1.35], [T.quem + 0.8, 'riser', 0.25], [T.olha, 'pano', 0.3],
    [T.gov - 0.05, 'whoosh2', 0.3], [T.gov, 'trompa_a', 0.28], [T.gov, 'brisa', 0.25, T.mapa - T.gov],
    [T.mapa, 'pergaminho', 0.45], [pw(12, 'romano', 0.25), 'carimbo', 0.4], [pw(12, 'judeia', -0.25), 'toque', 0.35],
    [T.duro, 'whoosh2', 0.35], [pw(13, 'mole', -0.05), 'baque', 0.5],
    [T.cont, 'brisa', 0.3, T.mem - T.cont], [T.cont, 'passaros', 0.22, T.mem - T.cont],
    [T.mem, 'projetor', 0.3], [T.mem, 'fogo', 0.35, T.cruz - T.mem], [pw(14, 'sangue', -0.4), 'passos_b', 0.4, 1.8], [pw(14, 'sangue', 0.3), 'coracao', 0.35],
    [pw(14, 'sacrifícios', -0.1), 'fogo_cai', 0.35],
    [T.cruz, 'vento_a', 0.35, T.lid - T.cruz], [pw(15, 'mandar', -0.15), 'pano', 0.4], [pw(15, 'cruz', -0.1), 'sino_grave', 0.45],
    [T.lid, 'multidao', 0.15, T.nos - T.lid],
    [T.nos, 'whoosh2', 0.3], [pw(16, 'direito'), 'baque', 0.3], [pw(16, 'ninguém'), 'baque', 0.4],
    [T.so, 'whoosh2', 0.35], [T.so + 0.9, 'riser', 0.3], [pw(17, 'só', 0.05), 'sino_grave', 0.5],
    [T.guarda + 0.1, 'sugada', 0.35], [pw(18, 'detalhe', -0.1), 'tinido_a', 0.4], [pw(18, 'pesar', -0.05), 'baque', 0.6], [pw(18, 'pesar', -0.05), 'marca', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 3
// Bloco 3: a manhã (frases 19 a 22; João 18:28, com João 18:12 e Mateus 27:2 para "amarraram"). Planos: o Pretório
// no amanhecer, a câmera desce do céu; os pulsos de Jesus amarrados, o soldado puxa a corda; os soldados levam Jesus
// pela praça e a câmera revela o palácio; Jesus sobe a escada e os líderes param embaixo; os pés dos sacerdotes param
// na beira do primeiro degrau; um sacerdote recua; visto de cima, a linha do degrau separa quem fica fora da porta
// escura, e a câmera sobe.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.22, curve: 0.02, ...o });
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  // ponto do mundo -> espaço do boneco (x, y, s, flip)
  const noBoneco = (P, fl, H) => [((H[0] - P.x) / P.s) * (fl ? -1 : 1), (H[1] - P.y) / P.s];
  // escala pela profundidade na praça do Pretório: no estrado (y 620) 0,55; na praça (y 1000) 0,72
  const prof = (y) => lerp(0.55, 0.72, (y - 620) / 380);

  // ================================================================ tempos
  const T = {
    manha: LIMITES[2], amarra: pw(19, 'quando', -0.2), leva: pw(19, 'levaram', -0.3), pret: pw(19, 'pretório', -0.1),
    fora: at(20), pes: at(21), recua: pw(21, 'porque', -0.25), linha: at(22), fim: LIMITES[3],
  };

  // ================================================================ 19. "Era de manhã bem cedo"
  // O Pretório vazio no amanhecer dourado; a câmera desce do céu para a praça.
  function scManha(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true }) + passaros(t, 5, 40, 7, '#5A3A30');
    const k = E.inOut(prog(t, T.manha, T.amarra + 0.2));
    return out(olhar(s, lerp(1150, 980, k), lerp(160, 470, k), zl(k, 1.45, 1.08)), { vig: 1.1 });
  }

  // ================================================================ 19. "quando amarraram Jesus"
  // Num pátio, de madrugada: Jesus com os pulsos amarrados, calmo, olhando para baixo; o soldado dá o puxão na corda.
  function scAmarra(t) {
    const tA = pw(19, 'amarraram', -0.05);
    let s = `<rect x="-600" y="-500" width="3120" height="900" fill="url(#jzSkyGold)"/>` + muro(-600, 160, 2520, 1500, { base: '#C9AA88', line: '#9A7C5E' }, 41, 92);
    s += `<rect x="-600" y="-500" width="3120" height="2000" fill="#3A2018" opacity="0.18"/>` + brilho(1500, 200, 700, 0.5, 'jzGlowW');
    s += `<rect x="-600" y="1000" width="3120" height="600" fill="#A88A6A"/><line x1="-600" y1="1000" x2="2520" y2="1000" ${stk(5)}/>`;
    const J = { x: 960, y: 1000, s: 1.0 }, S = { x: 1290, y: 1010, s: 1.02 };
    const puxa = t < tA ? 0 : Math.exp(-(t - tA) * 5) * Math.sin((t - tA) * 11), aperta = E.inOut(prog(t, tA - 0.1, tA + 0.35));
    const H = [1150 + 26 * puxa + 30 * aperta, 830 - 6 * puxa];
    s += fig({ ...S, c: SOLDADO(0), t, flip: true, lean: 3 * puxa, face: { look: [0.6, 0.5], blink: piscar(t, 0.5), brow: [[0.45, 0], [0.45, 0]], curve: -0.25 },
      armR: { to: noBoneco(S, true, H), hand: 'fist' }, armL: { to: [118, -180], hand: 'fist' } }).tudo;
    s += jesusPreso({ ...J, t, lean: -2 * puxa, face: calmo(t, 0.9, { look: [0.1, 0.9] }), ponta: noBoneco(J, false, H) }).tudo;
    const k = E.inOut(prog(t, T.amarra, T.leva));
    const [tx, ty] = tremor(t, tA, 6, 0.3);
    return out(olhar(s, lerp(1020, 1060, k), lerp(640, 660, k), zl(k, 1.32, 1.45), tx, ty), { vig: 1.3 });
  }

  // ================================================================ 19. "e levaram ele até o Pretório"
  // A praça do Pretório: um soldado na frente segurando a corda, Jesus, outro soldado atrás e, mais atrás, os líderes.
  // A câmera vai junto e, em "Pretório", afasta e mostra o palácio.
  const VY = 1040;
  function cortejo(t, xJ, y, s, anda, ph) {
    const fs = 0.92; let g = '';
    const S1 = { x: xJ + 250 * s / 0.8, y, s }, J = { x: xJ, y, s }, S2 = { x: xJ - 250 * s / 0.8, y, s };
    const H = [S1.x - 150 * s, y - 175 * s];
    const w = (d) => (anda ? ph + d : null);
    g += fig({ ...S2, c: SOLDADO(1), t, walk: w(1.6), face: { look: [0.7, 0], blink: piscar(t, 1.3), brow: [[0.4, 0], [0.4, 0]] }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(S2.x, S2.y - (anda ? Math.abs(Math.sin(ph + 1.6)) * 13 * s : 0), s * fs, false);
    g += jesusPreso({ ...J, t, walk: w(0.8), face: calmo(t, 0.4, { look: [0.3, 0.55] }), ponta: noBoneco(J, false, H) }).tudo;
    g += fig({ ...S1, c: SOLDADO(0), t, walk: w(0), face: { look: [0.8, 0], blink: piscar(t, 0.2), brow: [[0.4, 0], [0.4, 0]] }, armL: { to: noBoneco(S1, false, H), hand: 'fist' }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(S1.x, S1.y - (anda ? Math.abs(Math.sin(ph)) * 13 * s : 0), s * fs, false);
    return g;
  }
  function lideresAtras(t, x0, y, s, anda, ph, o = {}) {
    let g = '';
    [[0, 0], [1, -190], [2, -380], [3, -560]].forEach(([i, dx], j) => {
      g += fig({ x: x0 + dx * s / 0.72, y: y + (j % 2) * 16, s, c: SACERDOTE(i), t, walk: anda ? ph + j * 1.1 : null, face: { look: o.look || [0.8, -0.1], blink: piscar(t, j + 0.7), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 } }).tudo;
    });
    return g;
  }
  const xLeva = (t) => lerp(-420, 520, E.inOut(prog(t, T.leva - 0.2, T.fora + 0.3)) * 0.5 + prog(t, T.leva - 0.2, T.fora + 0.3) * 0.5);
  function scLeva(t) {
    const x = xLeva(t), ph = (x + 420) / 34;
    let s = pretorioFora(t, { hora: 'manha', soldados: true });
    s += lideresAtras(t, x - 560, VY + 20, 0.7, true, ph * 0.95);
    s += cortejo(t, x, VY, 0.78, true, ph);
    const k = E.inOut(prog(t, T.pret - 0.2, T.pret + 1.4));
    return out(olhar(s, lerp(x + 120, 760, k), lerp(720, 600, k), zl(k, 1.5, 1.08)), { vig: 1.1 });
  }

  // ================================================================ 20. "Os líderes ficaram do lado de fora"
  // Jesus sobe a escadaria com os soldados até a porta; os líderes param no pé da escada.
  function scFora(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true });
    // a subida: do pé da escada (y 900) ao estrado (y 622), indo para a porta
    const sobe = (d, dx) => { const u = prog(t, T.fora - 1.0 + d, T.pes + 0.2 + d); return [lerp(470, 980, u) + dx, lerp(905, 622, E.inOut(u) * 0.3 + u * 0.7), u]; };
    const P = [sobe(0, 90), sobe(0.75, 0), sobe(1.5, -150)];   // soldado da frente, Jesus, soldado de trás
    const fig3 = [];
    const [x1, y1, u1] = P[0], [xj, yj, uj] = P[1], [x2, y2, u2] = P[2];
    const s1 = prof(y1), sj = prof(yj), s2 = prof(y2);
    const H = [x1 - 150 * s1, y1 - 175 * s1], J = { x: xj, y: yj, s: sj };
    fig3.push([y1, fig({ x: x1, y: y1, s: s1, c: SOLDADO(0), t, walk: u1 < 1 ? u1 * 22 : null, face: { look: [0.6, -0.3], blink: piscar(t, 0.2) }, armL: { to: noBoneco({ x: x1, y: y1, s: s1 }, false, H), hand: 'fist' }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(x1, y1, s1 * 0.92, false)]);
    fig3.push([yj, jesusPreso({ ...J, t, walk: uj < 1 ? uj * 22 + 0.8 : null, face: calmo(t, 0.4, { look: [0.4, 0.2] }), ponta: noBoneco(J, false, H) }).tudo]);
    fig3.push([y2, fig({ x: x2, y: y2, s: s2, c: SOLDADO(1), t, walk: u2 < 1 ? u2 * 22 + 1.6 : null, face: { look: [0.6, -0.3], blink: piscar(t, 1.3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(x2, y2, s2 * 0.92, false)]);
    // os líderes chegam ao pé da escada e param
    const uL = prog(t, T.fora - 0.25, T.fora + 1.0), xL = lerp(170, 330, E.out(uL));
    const lid = lideresAtras(t, xL, 1000, 0.72, uL < 1, uL * 14, { look: [0.75, -0.75] });
    fig3.sort((a, b) => a[0] - b[0]).forEach((f) => { s += f[1]; });
    s += lid;
    const k = E.inOut(prog(t, T.fora, T.pes));
    return out(olhar(s, lerp(700, 800, k), lerp(700, 620, k), zl(k, 1.32, 1.12)), { vig: 1.15 });
  }

  // ================================================================ 21. "Não podiam entrar, pra não ficarem impuros"
  // (a) os pés: as sandálias dos sacerdotes param na beira do primeiro degrau; um pé chega a erguer e volta
  function scPes(t) {
    let s = pretorioFora(t, { hora: 'manha' });
    const para = pw(21, 'entrar', -0.1), tI = pw(21, 'impuros', -0.35);
    const ergue = Math.sin(PI * prog(t, tI, tI + 0.9));
    [[640, 1, 0.2], [930, 0, 0], [1220, 2, 0.35]].forEach(([x, i, d]) => {
      const u = prog(t, T.pes - 0.2 + d, para + d), y = lerp(960, 902, E.out(u));
      const wk = u < 1 ? u * 12 : i === 0 ? ergue * PI / 2 : null;
      s += fig({ x, y, s: 0.72, c: SACERDOTE(i), t, walk: wk, armL: { to: [-108, -140], hand: 'mitt' }, armR: { to: [108, -140], hand: 'mitt' } }).tudo;
    });
    // uma faixa de luz na beira do degrau
    s += `<rect x="-600" y="872" width="3120" height="8" fill="#FFF1CF" opacity="${r3(0.35 + 0.3 * ergue)}"/>`;
    const k = E.inOut(prog(t, T.pes, T.recua));
    return out(olhar(s, lerp(880, 930, k), lerp(810, 820, k), zl(k, 2.6, 2.95)), { vig: 1.3 });
  }
  // (b) o rosto: o sacerdote recua com a mão aberta na frente do peito e olha para a porta com desprezo
  function scRecua(t) {
    let s = desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 470, 1.5), 'jzBlur7');
    const r = E.inOut(prog(t, T.recua + 0.05, T.recua + 0.6));
    const P = { x: 900, y: 1400, s: 2.05 };
    s += fig({ ...P, c: SACERDOTE(0), t, noShadow: true, lean: -5 * r, hx: -6 * r, tilt: -6 * r,
      face: { look: [0.35, -0.6], blink: piscar(t, 1.4), brow: [[0.15, 0.6 * r], [0.55, 0.1]], lid: 0.38, curve: -0.35, smirk: 0.3 * r, mw: 24 },
      armL: { to: [-118, -172], hand: 'mitt' }, armR: { to: kf2(t, [[T.recua, [110, -180]], [T.recua + 0.25, [160, -250]], [T.recua + 0.55, [150, -340], EZ.over]]), hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.recua, T.linha));
    return out(olhar(s, lerp(930, 900, k), lerp(540, 500, k), zl(k, 1.0, 1.14)), { vig: 1.3 });
  }

  // ================================================================ 22. "Iam pedir a morte de um homem, mas não podiam pisar naquele chão."
  // Visto de cima: a praça, a linha do primeiro degrau, a escadaria e a porta escura. Os sacerdotes, embaixo da linha,
  // com as sombras longas da manhã; acima dela, os soldados levam Jesus para dentro do escuro. A câmera sobe.
  function deCima(t) {
    let s = `<rect x="-800" y="-800" width="3520" height="3000" fill="#D9BE98"/>`;
    // lajes da praça
    for (let x = -800; x < 2720; x += 170) s += `<line x1="${x}" y1="560" x2="${x}" y2="1700" stroke="#BFA27C" stroke-width="5"/>`;
    for (let y = 640; y < 1700; y += 150) s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#BFA27C" stroke-width="5"/>`;
    // escadaria (de cima, faixas) e o estrado
    for (let k = 0; k < 6; k++) { const y = 560 - (k + 1) * 44; s += `<rect x="-800" y="${y}" width="3520" height="44" fill="${shade('#E6CDAA', 1 - k * 0.02)}" ${stk(4)}/><rect x="-800" y="${y + 36}" width="3520" height="8" fill="#000" opacity="0.1"/>`; }
    s += `<rect x="-800" y="-800" width="3520" height="1096" fill="#EAD5B6" ${stk(5)}/>`;
    // as colunas (de cima: círculos) e a porta escura
    PRET.COLUNAS.forEach((x) => { s += `<circle cx="${x}" cy="120" r="60" fill="#F1E2C8" ${stk(6)}/><circle cx="${x}" cy="120" r="44" fill="none" stroke="#C2A988" stroke-width="5" stroke-dasharray="10 9"/><circle cx="${x + 14}" cy="134" r="60" fill="#000" opacity="0.12"/>`; });
    s += `<rect x="790" y="-800" width="340" height="1010" fill="#1E1412" ${stk(6)}/><rect x="790" y="150" width="340" height="60" fill="#3A2820" opacity="0.6"/><path d="M 790 210 L 790 -200 L 840 -200 Q 830 0 812 210 Z M 1130 210 L 1130 -200 L 1080 -200 Q 1090 0 1108 210 Z" fill="#6E1F2A" ${stk(5)}/>`;
    return s;
  }
  // gente vista de cima: ombros e cabeça (turbante, capacete ou cabelo), com a sombra longa da manhã
  function deCimaGente(x, y, c, tipo, rot = 0, sombra = 1) {
    let g = `<ellipse cx="-70" cy="90" rx="58" ry="150" fill="#000" opacity="${r3(0.18 * sombra)}" transform="rotate(35 -70 90)"/>`;
    g += `<ellipse cx="0" cy="10" rx="94" ry="52" fill="${c.robe}" ${stk(5.5)}/><ellipse cx="0" cy="10" rx="94" ry="52" fill="url(#jzShBody)"/>` + [-1, 1].map((sd) => `<circle cx="${sd * 84}" cy="30" r="22" fill="${c.skin}" ${stk(4.5)}/>`).join('');
    if (tipo === 'sac') g += `<circle cx="0" cy="0" r="48" fill="${c.cloth}" ${stk(5)}/><path d="M -40 26 A 48 48 0 0 0 40 26" fill="none" stroke="${c.band}" stroke-width="11"/><path d="M -30 -18 Q 0 -36 30 -18 M -36 4 Q 0 -14 36 4" fill="none" stroke="${shade(c.cloth, 0.82)}" stroke-width="5" stroke-linecap="round"/>`;
    if (tipo === 'sold') g += `<circle cx="0" cy="0" r="42" fill="url(#jzBronze)" ${stk(5)}/><path d="M 0 -40 L 0 40" stroke="#B23A3A" stroke-width="16" stroke-linecap="round"/><path d="M 0 -40 L 0 40" ${stk(3)}/>`;
    if (tipo === 'jesus') g += `<circle cx="0" cy="0" r="42" fill="${c.hair}" ${stk(5)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${f1(Math.cos(i) * 26)}" cy="${f1(Math.sin(i) * 26)}" r="16" fill="${c.hair}"/>`).join('');
    return G(x, y, 1, g, rot);
  }
  function scLinha(t) {
    const tP = pw(22, 'pisar', -0.1), tM = pw(22, 'morte', -0.1);
    let s = deCima(t);
    // os sacerdotes embaixo da linha; o do meio se inclina até a linha e volta
    const inc = Math.sin(PI * prog(t, tM, tM + 1.2));
    [[560, 0], [790, 1], [1040, 2], [1280, 3]].forEach(([x, i], j) => { s += deCimaGente(x, 650 + (j % 2) * 14 - (j === 1 ? 26 * inc : 0), SACERDOTE(i), 'sac', -4 + j * 3); });
    // acima da linha, o cortejo sobe para a porta e entra no escuro
    const sobe = (d) => lerp(470, -60, E.inOut(prog(t, T.linha - 0.8 + d, T.fim - 0.9 + d)));
    const yS = sobe(0), yJ = sobe(0.75), y2 = sobe(1.5), some = (y) => clamp((y - 120) / 120);
    const fio = `<path d="M 950 ${f1(yJ - 40)} Q 965 ${f1((yJ + yS) / 2 + 10)} 980 ${f1(yS + 40)}" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M 950 ${f1(yJ - 40)} Q 965 ${f1((yJ + yS) / 2 + 10)} 980 ${f1(yS + 40)}" fill="none" stroke="#B08A5A" stroke-width="5" stroke-linecap="round"/>`;
    s += OP(some(y2), deCimaGente(900, y2, SOLDADO(1), 'sold', 0, 0.6)) + OP(some(yJ), fio + deCimaGente(950, yJ, JESUS, 'jesus', 0, 0.6)) + OP(some(yS), deCimaGente(990, yS, SOLDADO(0), 'sold', 0, 0.6));
    // a linha do degrau acende em "pisar naquele chão"
    const ac = E.out(prog(t, tP, tP + 0.3)) * (1 - 0.4 * prog(t, tP + 0.6, T.fim));
    s += `<line x1="-800" y1="560" x2="2720" y2="560" ${stk(7)}/>`;
    if (ac > 0.01) s += `<rect x="-800" y="548" width="3520" height="24" fill="url(#jzGlow)" opacity="${r3(ac)}"/><line x1="-800" y1="560" x2="2720" y2="560" stroke="#FFD86A" stroke-width="${f1(13 * ac)}" opacity="${r3(ac)}"/>`;
    const k = E.inOut(prog(t, T.linha, T.fim));
    const g = `<g transform="rotate(${f1(lerp(-4, 2, k))} 960 540)">${olhar(s, 960, lerp(560, 470, k), zl(k, 1.7, 1.05))}</g>`;
    return out(g, { vig: 1.4 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.manha, b: T.amarra, f: scManha, ref: [[seg(19), 'João 18:28']], cut: true },
    { a: T.amarra, b: T.leva, f: scAmarra, ref: null, cut: true },
    { a: T.leva, b: T.fora, f: scLeva, ref: null, cut: true },
    { a: T.fora, b: T.pes, f: scFora, ref: null, cut: true },
    { a: T.pes, b: T.recua, f: scPes, ref: null, cut: true },
    { a: T.recua, b: T.linha, f: scRecua, ref: null, cut: true },
    { a: T.linha, b: T.fim, f: scLinha, ref: null, cut: true },
  ];
  const som = [
    [T.manha, 'passaros', 0.35, T.amarra - T.manha], [T.manha, 'brisa', 0.3, T.leva - T.manha], [T.manha + 0.1, 'sino_grave', 0.3],
    [T.amarra, 'whoosh2', 0.25], [pw(19, 'amarraram', -0.05), 'agarra', 0.45], [pw(19, 'amarraram', 0.05), 'pano', 0.3],
    [T.leva, 'passos_b', 0.45, T.fora - T.leva], [T.pret, 'whoosh2', 0.3], [T.leva, 'multidao', 0.12, T.pes - T.leva],
    [T.fora, 'passos_b', 0.4, T.pes - T.fora],
    [T.pes, 'passos_terra', 0.45, pw(21, 'entrar') - T.pes], [pw(21, 'impuros', -0.35), 'pano', 0.3],
    [T.recua, 'whoosh2', 0.3], [T.recua + 0.1, 'pano', 0.35],
    [T.linha, 'riser', 0.3], [pw(22, 'morte', -0.1), 'coracao', 0.4], [T.linha + 1.5, 'passos_b', 0.25, 2.2],
    [pw(22, 'pisar', -0.1), 'marca', 0.45], [pw(22, 'pisar', -0.1), 'baque', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 4
// Bloco 4: a 1ª tentativa, devolver o caso (frases 23 a 31; João 18:29-38). Planos: o cartão da 1ª tentativa; Pilatos
// sai pela porta para o estrado; de baixo, ele diz "Levem-no e julguem-no" com o braço apontando para a praça; os
// sacerdotes de baixo para cima ("Queriam a morte"); Pilatos entra pela porta escura; na sala, Jesus é trazido e o
// soldado sai; o diálogo a sós, campo e contracampo com a câmera chegando perto aos poucos ("Você é o rei dos judeus?",
// "O meu Reino não é deste mundo", "testemunhar da verdade", "Que é a verdade?"); Pilatos sai e Jesus fica sozinho na
// luz da janela; lá fora, Pilatos abre as mãos ("Não acho nele motivo algum de acusação") e os sacerdotes reagem.
const BLOCO_4 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.22, curve: 0.04, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.6 * k, 0.1], [0.6 * k, 0.1]], lid: 0.25 * k, curve: -0.4 * k, mw: 24, ...o });
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  // o chão de pedra da sala de dentro (a salaJulgamento não tem piso)
  function pisoSala(y0) {
    let s = `<rect x="-800" y="${y0}" width="3520" height="1200" fill="#8A6E58"/><rect x="-800" y="${y0}" width="3520" height="14" fill="#B49A80"/>`;
    for (let i = -10; i <= 10; i++) s += `<line x1="${960 + i * 170}" y1="${y0}" x2="${960 + i * 430}" y2="${y0 + 700}" stroke="#6E5644" stroke-width="4"/>`;
    [y0 + 60, y0 + 150, y0 + 290].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#6E5644" stroke-width="4"/>`; });
    return s + `<line x1="-800" y1="${y0}" x2="2720" y2="${y0}" ${stk(5)}/>`;
  }
  // a sala com o piso e a faixa de luz da janela por cima (Jesus fica nela)
  const sala = (t, luz = 1) => salaJulgamento(t) + pisoSala(980) + escuro(0.25) + `<path d="M 1384 220 L 1676 220 L 1300 1500 L 620 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.6 * luz)}"/>` + brilho(1250, 760, 520, 0.3 * luz);
  const PRIESTS = [[0, 0], [1, 1], [2, 2], [3, 3]];
  // os sacerdotes na praça, de frente para o estrado (olhando para cima)
  function lideresPraca(t, y, s, x0, dx, o = {}) {
    let g = '';
    PRIESTS.forEach(([i], j) => { g += fig({ x: x0 + j * dx, y: y + (j % 2) * 14, s, c: SACERDOTE(i), t, flip: j > 1, face: bravo(t, j + 0.5, o.k ?? 0.8, { look: [j > 1 ? -0.3 : 0.3, -0.85] }) }).tudo; });
    return g;
  }

  // ================================================================ tempos
  const T = {
    card: LIMITES[3], sai: pw(23, 'devolver', -0.3), levem: pw(23, 'levemno', -0.25), morte: at(24), entra: at(25), chama: pw(25, 'e', -0.1),
    rei: at(26), reino: at(27), verd: at(28), que: at(29), saiu: at(30), fora: at(31), reage: pw(31, 'algum', -0.2), fim: LIMITES[4],
  };

  // ================================================================ 23. o cartão da 1ª tentativa
  const scCartao = (t) => tentativa(t, T.card, 1, 'DEVOLVER|O CASO');

  // ================================================================ 23. Pilatos sai para o estrado; os líderes na praça
  function scSai(t) {
    let s = pretorioFora(t, { hora: 'manha', soldados: true });
    const u = prog(t, T.sai - 0.1, T.sai + 1.1), y = lerp(560, 640, E.out(u));
    const P = { x: 960, y: Math.min(y, 640), s: lerp(0.5, 0.6, E.out(u)) };
    s += OP(clamp(u * 3), fig({ ...P, c: PILATOS, t, walk: u < 1 ? u * 12 : null, face: { look: [0, 0.7], blink: piscar(t, 0.4), brow: [[0.2, 0.1], [0.2, 0.1]], curve: -0.2 } }).tudo);
    s += lideresPraca(t, 1040, 0.7, 560, 270);
    const k = E.inOut(prog(t, T.sai, T.levem));
    return out(olhar(s, 960, lerp(640, 600, k), zl(k, 1.05, 1.2)), { vig: 1.15 });
  }
  // ================================================================ 23. "Levem-no e julguem-no conforme a lei de vocês" (João 18:31)
  // De baixo: Pilatos no estrado, o braço aponta para a praça (para fora do corpo), a mão abre em "conforme a lei"
  function scLevem(t) {
    const a = pw(23, 'levemno', -0.05), tC = pw(23, 'conforme', -0.1);
    let s = desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 330, 1.7), 'jzBlur7');
    const maoR = kf2(t, [[a - 0.25, [112, -176]], [a + 0.05, [170, -250]], [a + 0.35, [240, -270], EZ.over], [tC, [240, -262]], [tC + 0.3, [214, -320], EZ.over]]);
    s += fig({ x: 880, y: 1420, s: 2.05, c: PILATOS, t, noShadow: true, lean: 2,
      face: { look: [0.75, 0.55], blink: piscar(t, 0.9), open: falaEntre(t, a, fim(23)), brow: [[0.35, 0.25], [0.35, 0.25]], lid: 0.2, curve: -0.25, mw: 24 }, tilt: 4,
      armL: { to: [-116, -178], hand: 'fist' }, armR: { to: maoR, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.levem, T.morte));
    return out(olhar(s, lerp(1000, 960, k), lerp(560, 520, k), zl(k, 1.0, 1.12)), { vig: 1.25 });
  }

  // ================================================================ 24. "Mas eles não queriam só um julgamento. Queriam a morte."
  // Os sacerdotes de baixo para cima, contra o céu; em "Queriam a morte", empurrão e tremor
  function scMorte(t) {
    const tQ = pw(24, 'morte', -0.5), tM = pw(24, 'morte', -0.05);
    let s = `<rect x="-600" y="-500" width="3120" height="1600" fill="url(#jzSkyGold)"/>` + desfoca(olhar(pretorioFora(t, { hora: 'manha' }), 960, 300, 1.5), 'jzBlur7');
    s += escuro(0.12, '#3A1A10');
    const duro = E.inOut(prog(t, tQ, tQ + 0.3));
    [[430, 1], [790, 0], [1150, 2], [1510, 3]].forEach(([x, i], j) => {
      s += fig({ x, y: 1180 + (j % 2) * 20, s: 1.42, c: SACERDOTE(i), t, flip: j > 1, noShadow: true,
        face: bravo(t, j + 0.2, 0.7 + 0.4 * duro, { look: [j > 1 ? -0.25 : 0.25, -0.35], curve: -0.35 - 0.3 * duro }), tilt: (j > 1 ? 3 : -3) * duro,
        armL: { to: [-112, -160], hand: 'fist' }, armR: { to: [112, -160], hand: 'fist' } }).tudo;
    });
    const soco = t < tM ? 0 : 0.1 * EZ.snap(prog(t, tM, tM + 0.12)) * (1 - 0.5 * prog(t, tM + 0.12, T.entra));
    const [tx, ty] = tremor(t, tM, 14, 0.4);
    return out(olhar(s, 960, lerp(520, 500, prog(t, T.morte, T.entra)), lerp(1.0, 1.06, E.inOut(prog(t, T.morte, tQ))) + 0.06 * E.inOut(prog(t, tQ, tQ + 0.4)) + soco, tx, ty), { vig: 1.3 + 0.3 * duro });
  }

  // ================================================================ 25. "Então Pilatos entrou e chamou Jesus a sós." (João 18:33)
  // (a) na porta: Pilatos atravessa o estrado e o escuro da porta engole ele
  function scEntra(t) {
    let s = pretorioFora(t, { hora: 'manha' });
    const u = prog(t, T.entra, T.chama - 0.1), x = lerp(1250, 960, E.inOut(u)), y = lerp(640, 600, E.inOut(u));
    const some = prog(t, T.chama - 0.75, T.chama - 0.15);
    s += OP(1 - some, fig({ x, y, s: lerp(0.62, 0.55, u), c: PILATOS, t, walk: u < 1 ? u * 14 : null, face: { look: [-0.6, 0], blink: piscar(t, 0.3), brow: [[0.2, 0.2], [0.2, 0.2]], curve: -0.2 } }).tudo);
    s += `<path d="M 810 620 L 810 330 Q 810 250 960 250 Q 1110 250 1110 330 L 1110 620 Z" fill="#1E1412" opacity="${r3(0.6 * some)}"/>`;
    const k = E.inOut(prog(t, T.entra, T.chama));
    return out(olhar(s, lerp(1100, 960, k), 450, zl(k, 1.6, 2.0)), { vig: 1.3 });
  }
  // (b) dentro: o soldado traz Jesus até a luz e sai; ficam os dois
  function scChama(t) {
    let s = sala(t);
    const uJ = prog(t, T.chama - 0.1, T.rei - 0.6), xJ = lerp(1720, 1280, E.out(uJ));
    const sai = prog(t, T.rei - 1.25, T.rei + 0.3), xS = xJ + 280 + 500 * E.in(sai);
    s += fig({ x: 560, y: 1070, s: 1.0, c: PILATOS, t, face: { look: [0.8, 0], blink: piscar(t, 0.7), brow: [[0.1, 0.3], [0.1, 0.3]], curve: -0.15 },
      armL: { to: [-112, -176], hand: 'fist' }, armR: { to: [112, -176], hand: 'fist' } }).tudo;
    s += fig({ x: xS, y: 1080, s: 1.0, c: SOLDADO(1), t, walk: uJ < 1 || sai > 0 ? (xS - 1000) / 26 : null, face: { look: [sai > 0 ? 0.8 : -0.7, 0], blink: piscar(t, 1.1) }, armR: { to: [128, -200], hand: 'fist' } }).tudo + lanca(xS, 1080, 0.92, false);
    s += jesusPreso({ x: xJ, y: 1070, s: 1.0, t, walk: uJ < 1 ? uJ * 14 : null, face: calmo(t, 0.5, { look: [-0.5, 0.2] }) }).tudo;
    const k = E.inOut(prog(t, T.chama, T.rei));
    return out(olhar(s, lerp(1100, 960, k), 640, zl(k, 1.12, 1.0)), { vig: 1.3 });
  }

  // ================================================================ 26. "Você é o rei dos judeus?"
  function scRei(t) {
    let s = desfoca(sala(t), 'jzBlur7');
    const a = seg(26), mao = kf2(t, [[a - 0.1, [112, -176]], [a + 0.25, [158, -236]], [a + 0.55, [204, -282], EZ.over]]);
    s += fig({ x: 760, y: 1400, s: 2.1, c: PILATOS, t, noShadow: true, tilt: 4,
      face: { look: [0.7, 0], blink: piscar(t, 0.2), open: bocaDe(t, 26), brow: [[-0.1, 0.55], [0.4, 0.15]], lid: 0.15, curve: -0.15, mw: 24 },
      armL: { to: [-116, -178], hand: 'fist' }, armR: { to: mao, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.rei, T.reino));
    return out(olhar(s, lerp(820, 860, k), 520, zl(k, 1.0, 1.1)), { vig: 1.35 });
  }
  // ================================================================ 27. "O meu Reino não é deste mundo." (João 18:36)
  // Jesus em plano médio, na luz da janela, calmo; a boca mexe na frase dele
  function scReino(t) {
    let s = desfoca(sala(t), 'jzBlur3');
    s += brilho(1180, 560, 560, 0.35) + jesusPreso({ x: 1180, y: 1290, s: 1.45, t, noShadow: true, face: calmo(t, 0.6, { look: [-0.45, 0.1], open: 0.6 * falaEntre(t, pw(27, 'o'), fim(27)) }) }).tudo;
    const k = E.inOut(prog(t, T.reino, T.verd));
    return out(olhar(s, lerp(1150, 1170, k), lerp(560, 540, k), zl(k, 1.0, 1.07)), { vig: 1.3 });
  }
  // ================================================================ 28. "E disse que veio ao mundo pra testemunhar da verdade." (João 18:37)
  // Os dois na sala: Pilatos ouve, de braços para trás; Jesus fala, na luz. A câmera passa de um para o outro.
  function scVerdade(t) {
    let s = sala(t);
    s += fig({ x: 640, y: 1060, s: 1.05, c: PILATOS, t, face: { look: [0.85, -0.05], blink: piscar(t, 0.8), brow: [[-0.2, 0.4], [-0.2, 0.4]], curve: -0.2 }, tilt: 2,
      armL: { to: [-96, -150], hand: 'fist', back: true }, armR: { to: [96, -150], hand: 'fist', back: true } }).tudo;
    s += jesusPreso({ x: 1300, y: 1060, s: 1.05, t, face: calmo(t, 0.4, { look: [-0.6, 0], open: 0.6 * bocaDe(t, 28) }) }).tudo;
    const k = E.inOut(prog(t, T.verd, T.que));
    return out(olhar(s, lerp(820, 1120, k), lerp(600, 620, k), zl(k, 1.32, 1.42)), { vig: 1.3 });
  }
  // ================================================================ 29. "Que é a verdade?" (João 18:38)
  // Pilatos de lado, inquieto; vira o rosto e solta a pergunta abrindo as mãos na frente do peito
  function scQueE(t) {
    let s = desfoca(sala(t, 0.5), 'jzBlur7') + escuro(0.15);
    const tq = pw(29, 'que', -0.1), vira = E.inOut(prog(t, tq - 0.5, tq + 0.1));
    const maoL = kf2(t, [[tq - 0.1, [-112, -176]], [tq + 0.15, [-168, -260]], [tq + 0.4, [-196, -330], EZ.over]]), maoR = kf2(t, [[tq - 0.05, [112, -176]], [tq + 0.2, [168, -260]], [tq + 0.45, [196, -330], EZ.over]]);
    s += fig({ x: 960, y: 1420, s: 2.15, c: PILATOS, t, noShadow: true, tilt: lerp(3, -7, vira), hx: lerp(0, -8, vira),
      face: { look: [lerp(0.7, -0.85, vira), lerp(0.2, -0.2, vira)], blink: piscar(t, 1.4), open: falaEntre(t, tq + 0.08, fim(29)), brow: [[lerp(-0.4, 0.1, vira), lerp(0.5, 0.45, vira)], [lerp(-0.4, -0.3, vira), 0.6]], lid: 0.28 * vira, curve: -0.3, smirk: 0.35 * vira, mw: 24 },
      armL: { to: maoL, hand: 'open' }, armR: { to: maoR, hand: 'open' } }).tudo;
    const k = E.inOut(prog(t, T.que, T.saiu));
    return out(olhar(s, lerp(1000, 950, k), lerp(560, 500, k), zl(k, 1.0, 1.16)), { vig: 1.4 });
  }
  // ================================================================ 30. "E saiu logo em seguida."
  // Pilatos vira e sai pela esquerda; a câmera fica em Jesus, sozinho na luz da janela, e se afasta
  function scSaiu(t) {
    let s = sala(t);
    const u = prog(t, T.saiu, T.fora - 0.1), xP = lerp(720, -260, E.in(u) * 0.4 + u * 0.6);
    s += fig({ x: xP, y: 1060, s: 1.0, c: PILATOS, t, flip: true, walk: u < 1 ? u * 18 : null, face: { look: [0.8, 0], blink: piscar(t, 0.3), brow: [[0.3, 0.2], [0.3, 0.2]], curve: -0.3 } }).tudo;
    s += jesusPreso({ x: 1300, y: 1060, s: 1.0, t, face: calmo(t, 0.9, { look: [-0.7, 0.2] }) }).tudo;
    const k = E.inOut(prog(t, T.saiu, T.fora));
    return out(olhar(s, lerp(1000, 1210, k), lerp(620, 580, k), zl(k, 1.2, 0.98)), { vig: 1.3 + 0.3 * k });
  }

  // ================================================================ 31. "Lá fora, ele disse: 'Não acho nele motivo algum de acusação.'" (João 18:38)
  // (a) no estrado, as mãos abertas para a praça; os turbantes dos sacerdotes embaixo, de costas para a câmera
  function scLaFora(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const a = pw(31, 'não', -0.05), abre = E.inOut(prog(t, a - 0.3, a + 0.25));
    const maoL = [lerp(-112, -186, abre), lerp(-176, -262, abre)], maoR = [lerp(112, 186, abre), lerp(-176, -262, abre)];
    s += fig({ x: 960, y: 622, s: 0.62, c: PILATOS, t, face: { look: [0, 0.7], blink: piscar(t, 0.6), open: falaEntre(t, a, fim(31)), brow: [[-0.2, 0.4], [-0.2, 0.4]], curve: -0.15, mw: 24 },
      armL: { to: maoL, hand: 'open' }, armR: { to: maoR, hand: 'open' } }).tudo;
    [[360, 0, false], [600, 1, false], [1320, 2, true], [1560, 3, true]].forEach(([x, i, fl], j) => { s += fig({ x, y: 1000 + (j % 2) * 14, s: 0.7, c: SACERDOTE(i), t, flip: fl, face: bravo(t, j + 0.5, 0.8, { look: [0.5, -0.8] }) }).tudo; });
    const k = E.inOut(prog(t, T.fora, T.reage));
    return out(olhar(s, 960, lerp(560, 500, k), zl(k, 1.08, 1.4)), { vig: 1.15 });
  }
  // (b) os sacerdotes reagem: o rosto fecha, um balança a cabeça
  function scReage(t) {
    let s = desfoca(olhar(pretorioFora(t, { hora: 'dia' }), 960, 420, 1.5), 'jzBlur7');
    const nega = Math.sin((t - T.reage) * 9) * 7 * prog(t, T.reage + 0.2, T.reage + 0.5);
    [[560, 2, 1.7, false], [1100, 0, 1.9, true], [1580, 3, 1.6, true]].forEach(([x, i, k, fl], j) => {
      s += fig({ x, y: 1330 + j * 20, s: k, c: SACERDOTE(i), t, flip: fl, noShadow: true, tilt: j === 1 ? nega : 0,
        face: bravo(t, j + 0.9, 1.1, { look: [fl ? 0.4 : 0.4, -0.5], curve: -0.5 }), armL: { to: [-112, -160], hand: 'fist' }, armR: { to: [112, -160], hand: 'fist' } }).tudo;
    });
    const k = E.inOut(prog(t, T.reage, T.fim));
    return out(olhar(s, 1080, lerp(540, 520, k), zl(k, 1.02, 1.14)), { vig: 1.35 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: T.card, b: T.sai, f: scCartao, ref: null, cut: true },
    { a: T.sai, b: T.levem, f: scSai, ref: [[T.sai, 'João 18:29']], cut: true },
    { a: T.levem, b: T.morte, f: scLevem, ref: [[T.levem, 'João 18:31']], cut: true },
    { a: T.morte, b: T.entra, f: scMorte, ref: null, cut: true },
    { a: T.entra, b: T.chama, f: scEntra, ref: [[seg(25), 'João 18:33']], cut: true },
    { a: T.chama, b: T.rei, f: scChama, ref: null, cut: true },
    { a: T.rei, b: T.reino, f: scRei, ref: null, cut: true },
    { a: T.reino, b: T.verd, f: scReino, ref: [[seg(27), 'João 18:36']], cut: true },
    { a: T.verd, b: T.que, f: scVerdade, ref: [[seg(28), 'João 18:37']], cut: true },
    { a: T.que, b: T.saiu, f: scQueE, ref: [[seg(29), 'João 18:38']], cut: true },
    { a: T.saiu, b: T.fora, f: scSaiu, ref: null, cut: true },
    { a: T.fora, b: T.reage, f: scLaFora, ref: null, cut: true },
    { a: T.reage, b: T.fim, f: scReage, ref: null, cut: true },
  ];
  const som = [
    [T.card + 0.3, 'marca', 0.5], [T.card + 0.3, 'tambor', 0.45],
    [T.sai, 'whoosh2', 0.3], [T.sai, 'passos_b', 0.35, 1.1], [T.sai, 'multidao', 0.15, T.levem - T.sai],
    [pw(23, 'levemno', -0.05), 'pano', 0.35], [pw(23, 'conforme', -0.1), 'pano', 0.25],
    [T.morte, 'whoosh2', 0.3], [pw(24, 'morte', -0.5), 'coracao', 0.35], [pw(24, 'morte', -0.05), 'baque', 0.55],
    [T.entra, 'passos_b', 0.4, T.chama - T.entra - 0.2], [T.chama - 0.4, 'porta', 0.4],
    [T.chama, 'passos_b', 0.35, T.rei - T.chama],
    [T.rei, 'whoosh2', 0.25], [T.reino + 0.2, 'sino_grave', 0.25],
    [T.que, 'whoosh2', 0.25], [pw(29, 'que', -0.1), 'pano', 0.3],
    [T.saiu, 'passos_b', 0.4, T.fora - T.saiu - 0.1], [T.fora - 0.25, 'porta', 0.35],
    [T.fora, 'multidao', 0.2, T.fim - T.fora], [pw(31, 'não', -0.3), 'pano', 0.3],
    [T.reage, 'whoosh2', 0.3], [T.reage + 0.2, 'clamor', 0.25, T.fim - T.reage - 0.2],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: a 2ª tentativa, "outro juiz" (frases 32 a 41; Lucas 23:5-12). Planos: os acusadores insistindo na praça;
// o sacerdote que fala, de perto; Pilatos ouvindo no estrado; "Galileia." (empurrão no rosto, os olhos se abrem); o meio
// sorriso de quem viu uma saída; o mapa (a Galileia acende, o selo de Herodes nela, que desce até Jerusalém); o cartão
// da 2ª tentativa; os soldados levando Jesus pela rua; o salão de Herodes (alegre, inclinado no trono, esperando um
// milagre); as perguntas e o silêncio (campo e contracampo, cada vez mais perto); a zombaria e o manto esplêndido; Jesus
// mandado de volta; o rolo de Lucas e os dois inimigos que viram amigos; Jesus voltando pela praça e o rosto de Pilatos.
const BLOCO_5 = (() => {
  // ================================================================ utilidades
  const V = olhar;
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const escurece = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const F = (o) => fig(o).tudo;
  // rostos
  const calmoJ = (t, seed, o = {}) => ({ blink: piscar(t, seed), curve: 0.05, lid: 0.22, look: [0, 0.35], mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.7 * k, 0.15], [0.7 * k, 0.15]], curve: -0.45 * k, lid: 0.15, ...o });
  const riso = (t, seed, abre = 0.6, o = {}) => ({ blink: 0, eyes: 'feliz', curve: 0.8, open: abre, mw: 30, brow: [[-0.2, 0.5], [-0.2, 0.5]], ...o });
  // ciclo de passo para quem anda (fase)
  const passo = (t, v = 7.5, f0 = 0) => t * v + f0;

  // ================================================================ tempos
  const T = {
    a0: LIMITES[4], fala: pw(32, 'Ele', -0.12), ouve: pw(32, 'Começou', -0.2), gal: at(33), saida: at(34), mapa: at(35),
    t2: at(36), rua: pw(36, 'mandar', -0.22), salao: at(37), perto: pw(37, 'Fazia', -0.1), perg: at(38),
    j1: pw(38, 'atrás', -0.08), h2: pw(38, 'de', 0.12), j2: pw(38, 'Jesus', -0.18), zomba: at(39), manto: pw(39, 'vestiram', -0.2),
    volta: pw(39, 'mandaram', -0.2), lucas: at(40), bustos: pw(40, 'Herodes', -0.22), praca: at(41), cai: pw(41, 'pras', -0.12), fim: LIMITES[5],
  };
  const tGal = pw(33, 'Galileia'), tSai = pw(34, 'saída'), tViu = pw(34, 'viu');
  const tMG = pw(35, 'Galileia'), tMH = pw(35, 'Herodes'), tMEst = pw(35, 'estava'), tMJ = pw(35, 'Jerusalém');
  const tMil = pw(37, 'milagre'), tInim = pw(40, 'inimigos'), tVir = pw(40, 'viraram'), tAmi = pw(40, 'amigos');
  const tLanca = pw(39, 'Jesus') + 0.1, tPousa = pw(39, 'esplêndido') + 0.1; // o manto voa e pousa nos ombros
  const tMaos = pw(41, 'mãos');

  // ================================================================ peças deste bloco
  // o Pretório com Pilatos no estrado (e o que mais estiver lá); o: hora, pil (opções do fig de Pilatos)
  const PIL = { x: 960, y: PRET.ESTRADO, s: 0.5 };
  const pilEstrado = (t, o = {}) => F({ ...PIL, c: PILATOS, t, ...o, face: { blink: piscar(t, 0.3), ...(o.face || {}) } });
  // um selo redondo com o rosto do personagem (o dourado do canal em volta). face, crown, flip
  function selo(c, x, y, r, t, o = {}) {
    const id = 'pl5Se' + (UID++), s = (0.56 * r) / 100;
    const L = fig({ x: 0, y: 0.1 * r + 398 * s, s, c, t, noShadow: true, crown: o.crown, flip: o.flip, face: o.face || {} });
    return G(x, y, o.k ?? 1, `<circle r="${f1(r + 12)}" fill="#000" opacity="0.28" transform="translate(6 10)"/><circle r="${f1(r + 10)}" fill="url(#jzGold)" ${stk(6)}/>` +
      `<clipPath id="${id}"><circle r="${f1(r)}"/></clipPath><circle r="${f1(r)}" fill="${o.fundo || '#5B3F7A'}"/><g clip-path="url(#${id})">${L.tudo}</g><circle r="${f1(r)}" fill="none" ${stk(6)}/>`);
  }
  // rua estreita de Jerusalém: casas de pedra com portas e janelas, chão de terra batida (pés em y 900)
  function rua(t) {
    const id = 'pl5Ru' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CCBF3"/><stop offset="1" stop-color="#F2EEE4"/></linearGradient><rect x="-800" y="-600" width="4200" height="1200" fill="url(#${id})"/>`;
    s += cloud(((200 + t * 9) % 3200) - 400, 60, 0.7, '#FFFFFF', '#E3E7EE');
    const R = rng(55);
    for (let x = -700; x < 3400;) {
      const w = 260 + R() * 220, h = 380 + R() * 220, top = 900 - h, cor = ['#E6D3B4', '#DCC5A2', '#EAD9BF'][Math.floor(R() * 3)];
      s += `<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w)}" height="${f1(h + 10)}" fill="${cor}" ${stk(6)}/><rect x="${f1(x - 8)}" y="${f1(top - 16)}" width="${f1(w + 16)}" height="22" rx="4" fill="${shade(cor, 0.9)}" ${stk(5)}/>`;
      s += `<rect x="${f1(x + w - 40)}" y="${f1(top + 4)}" width="34" height="${f1(h)}" fill="#000" opacity="0.08"/>`;
      if (R() < 0.7) { const dx = x + w * (0.25 + R() * 0.3); s += `<path d="M ${f1(dx)} 900 L ${f1(dx)} 740 Q ${f1(dx + 50)} 690 ${f1(dx + 100)} 740 L ${f1(dx + 100)} 900 Z" fill="#4A3426" ${stk(5)}/>`; }
      if (h > 460) s += `<rect x="${f1(x + w * 0.6)}" y="${f1(top + 70)}" width="46" height="56" rx="8" fill="#5A4030" ${stk(4.5)}/>`;
      x += w + 6;
    }
    s += `<rect x="-800" y="896" width="4200" height="700" fill="#D2B488"/><line x1="-800" y1="898" x2="3400" y2="898" ${stk(5)}/>`;
    for (let i = 0; i < 26; i++) s += `<path d="M ${-700 + i * 160} ${960 + (i % 3) * 70} q 40 -8 80 0" fill="none" stroke="#B8986C" stroke-width="5" stroke-linecap="round"/>`;
    return s;
  }
  // o salão de Herodes: parede roxa com faixas douradas, colunas, cortinas, lamparinas em pé e o trono (o assento em
  // TR.y; o rei senta com sentado({ x: TR.x, y: TR.y, s: TR.s }))
  const TR = { x: 1240, y: 760, s: 0.74 };
  function salao(t) {
    const id = 'pl5Sa' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E1C40"/><stop offset="1" stop-color="#4A2F66"/></linearGradient><rect x="-800" y="-600" width="3600" height="1600" fill="url(#${id})"/>`;
    s += `<g opacity="0.45">${muro(-800, -600, 2800, 900, { base: '#4A2F66', line: '#2A1A3A' }, 8, 110)}</g>`;
    s += `<rect x="-800" y="120" width="3600" height="26" fill="url(#jzGold)" ${stk(5)}/><rect x="-800" y="660" width="3600" height="20" fill="url(#jzGold)" ${stk(5)}/>`;
    for (let i = 0; i < 18; i++) s += `<circle cx="${-760 + i * 200}" cy="133" r="7" fill="#8E2F45"/>`;
    s += brilho(TR.x, 420, 760, 0.5);
    // cortinas e colunas
    s += cortinaV(-140, 150, 260, 620, t, '#7A2A44', 1) + cortinaV(2040, 150, 260, 620, t + 0.8, '#7A2A44', -1);
    [180, 2120].forEach((x) => { s += `<rect x="${x - 60}" y="-300" width="120" height="1200" fill="#6A4A86" ${stk(6)}/><rect x="${x + 22}" y="-296" width="34" height="1192" fill="#000" opacity="0.18"/><rect x="${x - 76}" y="840" width="152" height="40" rx="6" fill="url(#jzGold)" ${stk(5)}/>`; });
    // lamparinas em pé
    [[330, 640], [1960, 640]].forEach(([x, y]) => { s += `<path d="M ${x} ${y} L ${x} 890 M ${x - 46} 890 L ${x} 850 L ${x + 46} 890" fill="none" ${stk(14)}/><path d="M ${x} ${y} L ${x} 890 M ${x - 46} 890 L ${x} 850 L ${x + 46} 890" fill="none" stroke="#C99A3A" stroke-width="7" stroke-linecap="round"/>` + lamparina(x - 30, y, 0.8, t + x); });
    // o trono: encosto alto dourado com almofada vinho, degrau
    const x = TR.x;
    s += `<rect x="${x - 230}" y="880" width="460" height="44" rx="8" fill="#6A4A86" ${stk(6)}/>`;
    s += `<path d="M ${x - 170} 860 L ${x - 170} 330 Q ${x - 170} 250 ${x} 230 Q ${x + 170} 250 ${x + 170} 330 L ${x + 170} 860 Z" fill="url(#jzGold)" ${stk(7)}/>`;
    s += `<path d="M ${x - 130} 760 L ${x - 130} 350 Q ${x - 130} 290 ${x} 276 Q ${x + 130} 290 ${x + 130} 350 L ${x + 130} 760 Z" fill="#8E2F45" ${stk(6)}/><path d="M ${x - 104} 360 Q ${x} 300 ${x + 104} 360" fill="none" stroke="#C0566A" stroke-width="8" stroke-linecap="round" opacity="0.7"/>`;
    s += `<circle cx="${x}" cy="226" r="22" fill="#BB515E" ${stk(5)}/><rect x="${x - 196}" y="${TR.y - 6}" width="392" height="48" rx="14" fill="#C99A3A" ${stk(6)}/><rect x="${x - 200}" y="${TR.y + 36}" width="46" height="${878 - TR.y - 36}" fill="#C99A3A" ${stk(6)}/><rect x="${x + 154}" y="${TR.y + 36}" width="46" height="${878 - TR.y - 36}" fill="#C99A3A" ${stk(6)}/>`;
    // piso de mármore escuro com linhas douradas
    s += `<rect x="-800" y="920" width="3600" height="700" fill="#3A2448"/><line x1="-800" y1="920" x2="2800" y2="920" ${stk(5)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${1040 + i * 180}" y1="920" x2="${1040 + i * 460}" y2="1600" stroke="#C99A3A" stroke-width="3" opacity="0.45"/>`;
    [990, 1090, 1240].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2800" y2="${y}" stroke="#C99A3A" stroke-width="3" opacity="0.45"/>`; });
    s += ciscos(t, 300, 100, 1800, 700, 14, 21);
    return s;
  }
  // Herodes no trono. o: face, lean, armL, armR (to), k (sentado)
  function herodesTrono(t, o = {}) {
    const L = sentado({ x: TR.x, y: TR.y, s: TR.s, c: HERODES, t, crown: true, lean: o.lean || 0, tilt: o.tilt || 0, hx: o.hx || 0, bob: o.bob || 0,
      face: o.face || {}, armL: o.armL || { to: [-118, -150], hand: 'mitt' }, armR: o.armR || { to: [118, -150], hand: 'mitt' } });
    return L.tudo;
  }
  // o manto esplêndido (o mesmo desenho do cloak do fig) no espaço do boneco, voando: k 0 (na mão de quem joga) a 1
  // (pousado nos ombros); a partir de 1, o JESUS_MANTO desenha o manto
  function mantoVoando(k, t, de) {
    // de: onde está a ponta de cima do manto (o meio da gola) no começo, no espaço do boneco; no fim, a gola em (0, -320)
    const p = E.inOut(clamp(k)), x = lerp(de[0], 0, p), y = lerp(de[1], -320, p) - 160 * Math.sin(PI * p), rot = lerp(-50, 0, p), sc = lerp(0.5, 1, p);
    const fl = Math.sin(t * 22) * 18 * (1 - p);
    const d = `M -96 -320 C -150 -260 ${f1(-176 + fl)} -160 ${f1(-156 + fl * 1.5)} -66 L ${f1(150 + fl * 1.5)} -66 C ${f1(172 + fl)} -160 150 -260 96 -320 Z`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(sc)}) translate(0 320)"><path d="${d}" fill="${JESUS_MANTO.cloak}" ${stk(6.5)}/><path d="M -60 -300 C -90 -220 -100 -150 -90 -72" fill="none" stroke="${shade(JESUS_MANTO.cloak, 0.78)}" stroke-width="6" stroke-linecap="round"/><path d="M ${f1(-156 + fl * 1.5)} -72 L ${f1(150 + fl * 1.5)} -72" stroke="#E4B750" stroke-width="12" stroke-linecap="round"/></g>`;
  }
  // Jesus com o manto esplêndido (Lucas 23:11): o JESUS_MANTO, com uma barra dourada no manto (o manto do comum é
  // quase da cor da túnica e some no quadro). o: as do jesusPreso. Devolve o svg inteiro.
  const BARRA = 'M -150 -214 C -168 -150 -162 -96 -156 -66 L 150 -66 C 160 -110 162 -160 146 -214';
  function jesusManto(o) {
    const L = jesusPreso({ ...o, c: JESUS_MANTO }), s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    const barra = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx)} ${r3(s)}) translate(0 ${f1(bob)})"><path d="${BARRA}" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${BARRA}" fill="none" stroke="#E4B750" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return L.sombra + L.tras + barra + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + L.bracoR;
  }
  // os dois rostos (Lucas 23:12): grandes, de frente um para o outro, no escuro quente
  function fundoQuente(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>`;
    const r = rng(77);
    for (let i = 0; i < 36; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - (t * 10 * r()) % 200)}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * k)}"/>`; }
    return s;
  }

  // ================================================================ cenas
  // 1. os acusadores insistem (Lucas 23:5): a praça, quatro sacerdotes apontando para o estrado, Pilatos lá em cima
  const SAC = [[300, 1030, 0.66, 0], [560, 1080, 0.7, 1], [1420, 1070, 0.68, 2], [1660, 1030, 0.64, 3]];
  function sacerdotesPraca(t, aponta = 1, fala = -1) {
    let s = '';
    SAC.forEach(([x, y, k, i], j) => {
      const dir = x < 960 ? 1 : -1, ph = t * 6.5 + j * 1.7, sobe = aponta * (0.5 + 0.5 * Math.sin(ph));
      const open = j === fala ? falaEntre(t, seg(32), fim(32)) : 0;
      s += F({ x, y, s: k, c: SACERDOTE(i), t, flip: dir < 0, lean: -3 * dir * 0, bob: -6 * sobe,
        face: bravo(t, j + 1, 1, { look: [0.7, -0.75], open, mw: 24 }),
        armR: { to: [lerp(150, 196, sobe), lerp(-330, -440, sobe)], hand: 'point' }, armL: { to: [-112, -150 - 30 * sobe], hand: 'fist' } });
    });
    return s;
  }
  function scAcusam(t) {
    const t0 = T.a0, p = prog(t, t0, T.fala);
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += pilEstrado(t, { face: { look: [-0.2, 0.75], lid: 0.35, curve: -0.25, brow: [[0.15, 0], [0.15, 0]] }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += sacerdotesPraca(t, 1, -1);
    const z = lerp(1.0, 1.1, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.35)));
    return out(V(w, 960, lerp(640, 610, p), z), { vig: 1 });
  }
  // 2. o sacerdote que fala, de perto, de baixo para cima; outros dois atrás concordando
  function scSacerdote(t) {
    const t0 = T.fala, p = prog(t, t0, T.ouve);
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 960, 420, 1.5));
    let w = '';
    w += F({ x: 1360, y: 1080, s: 0.95, c: SACERDOTE(2), t, flip: true, bob: Math.sin(t * 5) * 4, tilt: Math.sin(t * 5.5) * 3, face: bravo(t, 2, 0.8, { look: [0.6, -0.3] }) });
    w += F({ x: 1680, y: 1110, s: 0.95, c: SACERDOTE(3), t, flip: true, bob: Math.sin(t * 5 + 1) * 4, tilt: Math.sin(t * 6 + 1) * 3, face: bravo(t, 3, 0.8, { look: [0.6, -0.4] }) });
    const v = falaEntre(t, pw(32, 'Ele'), fim(32)), g = Math.sin(t * 6.2);
    w += F({ x: 820, y: 1320, s: 1.5, c: SACERDOTE(0), t, lean: 2 + 2 * g, tilt: -4 + 3 * g, bob: Math.sin(t * 6) * 4,
      face: bravo(t, 0, 1.1, { look: [0.75, -0.55], open: v, mw: 26, blink: 0 }),
      armR: { to: [lerp(170, 205, 0.5 + 0.5 * g), lerp(-350, -420, 0.5 + 0.5 * g)], hand: 'point' }, armL: { to: [-30, -236 + 14 * g], hand: 'fist', front: true } });
    const z = lerp(1.0, 1.12, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(bg + V(w, 980, lerp(560, 600, p), z), { vig: 1.2 });
  }
  // 3. Pilatos ouvindo, de baixo: enfadado; em "Galileia", os olhos correm para os sacerdotes
  function scOuve(t) {
    const t0 = T.ouve, p = prog(t, t0, T.gal), tg = pw(32, 'Galileia');
    const pega = E.inOut(prog(t, tg - 0.05, tg + 0.35));
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += pilEstrado(t, { tilt: lerp(-4, 2, pega), face: { look: [lerp(0.5, -0.35, pega), lerp(-0.2, 0.7, pega)], lid: lerp(0.45, 0.1, pega), curve: -0.25, mw: 22, brow: [[lerp(0.2, -0.1, pega), lerp(0, 0.35, pega)], [0.2, 0]] },
      armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    const z = lerp(2.0, 2.3, E.inOut(p));
    return out(V(w, 960, lerp(470, 450, p), z), { vig: 1.1 });
  }
  // 4. "Galileia.": empurrão rápido no rosto; os olhos se abrem e ficam
  function pilatosPerto(t, P, face, o = {}) {
    return F({ ...P, c: PILATOS, t, noShadow: true, tilt: o.tilt || 0, hx: o.hx || 0, bob: o.bob || 0, flip: o.flip, face, armL: { to: [-110, -160], hand: 'mitt' }, armR: { to: [110, -160], hand: 'mitt' } });
  }
  function scGalileia(t) {
    const t0 = T.gal, ab = EZ.snap(prog(t, tGal - 0.04, tGal + 0.16));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 960, 380, 2.2), 'jzBlur16') + escurece(0.15);
    const face = { look: [lerp(-0.4, 0, ab), lerp(0.6, 0, ab)], wide: 0.75 * ab, lid: 0.35 * (1 - ab), curve: -0.2, mw: 20, blink: 0, brow: [[-0.2 * ab, 0.8 * ab], [-0.2 * ab, 0.8 * ab]] };
    const w = pilatosPerto(t, { x: 960, y: 1520, s: 2.3 }, face, { tilt: -2 });
    const z = 1.0 + 0.28 * EZ.snap(prog(t, tGal - 0.1, tGal + 0.18)) + 0.03 * prog(t, tGal + 0.2, T.saida);
    const [sx, sy] = tremor(t, tGal + 0.04, 7, 0.25);
    return out(bg + V(w, 960, 560, z, sx, sy), { vig: 1.3 });
  }
  // 5. a saída: de três quartos, uma luz quente passa pelo rosto e nasce o meio sorriso
  function scSaida(t) {
    const t0 = T.saida, p = prog(t, t0, T.mapa), luz = E.inOut(prog(t, tViu - 0.2, tSai + 0.3)), sm = E.inOut(prog(t, tSai - 0.25, tSai + 0.35));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 700, 380, 2.0), 'jzBlur16') + escurece(0.3 - 0.12 * luz, '#1A1020');
    const face = { look: [lerp(-0.2, -0.75, luz), lerp(0.2, -0.1, luz)], wide: 0.2 * (1 - sm), lid: 0.32 * sm, smirk: 0.85 * sm, curve: 0.15 + 0.2 * sm, mw: 22, blink: piscar(t, 0.9),
      brow: [[-0.1, 0.2 + 0.3 * sm], [0.45 * sm, 0.1]] };
    let w = pilatosPerto(t, { x: 1150, y: 1500, s: 2.05 }, face, { tilt: lerp(0, -6, sm), hx: -10 * sm });
    // a luz que passa: um brilho quente que atravessa da esquerda para o rosto e fica
    const lx = lerp(600, 1060, luz);
    w += brilho(lx, 640, 520, 0.55 * luz) + `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#FFC870" opacity="${r3(0.12 * luz)}" style="mix-blend-mode:soft-light"/>`;
    const z = lerp(1.04, 1.16, E.inOut(p));
    return out(bg + V(w, lerp(1080, 1120, p), 560, z), { vig: 1.4 });
  }
  // 6. o mapa (Lucas 23:6-7): a Galileia acende, o selo de Herodes aparece nela e desce até Jerusalém
  function scMapa(t) {
    const t0 = T.mapa, dk = EZ.over(prog(t, tMG - 0.05, tMG + 0.4)), ks = pp(t, tMH - 0.05, 0.4), anda = E.inOut(prog(t, tMEst - 0.1, tMJ + 0.35)), pino = prog(t, tMJ - 0.1, tMJ + 0.3);
    let w = fundoMesa(t, 0.8) + mapaTerra(t, { destaque: 'galileia', dk, pino });
    const [sx0, sy0] = [1172, 146], [sx1, sy1] = [1040, 500];
    const sp = [lerp(sx0, sx1, anda * anda), lerp(sy0, sy1, anda)]; // desce primeiro pela direita, para não passar sobre o nome GALILEIA
    if (ks > 0.01) w += selo(HERODES, sp[0], sp[1] - 26 * Math.sin(PI * anda), 62, t, { k: ks, crown: true, face: { look: [0.2, 0.3], smirk: 0.5, lid: 0.25, curve: 0.2, blink: piscar(t, 0.5) } });
    // câmera: de perto na Galileia; acompanha o selo até Jerusalém e afasta para ver os dois
    const c0 = [1060, 230], c1 = [1030, 520], cc = L2(c0, c1, anda), af = E.inOut(prog(t, tMJ + 0.2, T.t2));
    const z = lerp(1.6 + 0.08 * prog(t, t0, tMEst), 1.4, anda) * (1 - af) + 1.04 * af;
    const cx = lerp(cc[0], 960, af), cy = lerp(cc[1], 470, af);
    return out(V(w, cx, cy, z + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)))), { vig: 1.2 });
  }
  // 7. o cartão da 2ª tentativa
  const scTent = (t) => tentativa(t, T.t2, 2, 'OUTRO JUIZ');
  // 8. os soldados levando Jesus pela rua até Herodes: a câmera acompanha
  function scRua(t) {
    const t0 = T.rua, xj = 700 + (t - t0) * 230, wk = passo(t, 8);
    let w = rua(t);
    const S1 = { x: xj + 270, y: 900, s: 0.86 }, S0 = { x: xj - 250, y: 900, s: 0.86 };
    // o soldado da frente puxa a corda com a mão de trás
    const mao = [-120, -176];
    const ponta = [(S1.x + mao[0] * S1.s - xj) / 0.84, mao[1] * S1.s / 0.84];
    w += F({ ...S0, c: SOLDADO(1), t, walk: wk + 1.2, face: { blink: piscar(t, 2), look: [0.8, 0], curve: -0.2 }, armR: { to: [130, -200], hand: 'fist' } });
    w += G(S0.x, S0.y, S0.s, `<line x1="130" y1="0" x2="130" y2="-560" ${stk(12)}/><line x1="130" y1="0" x2="130" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 113 -560 L 130 -630 L 147 -560 Z" fill="#B8BCC4" ${stk(4)}/>`);
    w += jesusPreso({ x: xj, y: 900, s: 0.84, t, walk: wk, face: calmoJ(t, 1, { look: [0.35, 0.4] }), ponta }).tudo;
    w += F({ ...S1, c: SOLDADO(0), t, walk: wk + 2.4, face: { blink: piscar(t, 3), look: [0.9, 0], curve: -0.3 }, armL: { to: mao, hand: 'fist' } });
    const cx = xj + 40, z = 1.12 - 0.06 * E.inOut(prog(t, t0, T.salao));
    return out(V(w, cx, 610, z), { vig: 1 });
  }
  // 9. o salão: Herodes muito alegre, inclinado para a frente no trono; Jesus entra com o soldado (Lucas 23:8)
  const JS = { x: 600, y: 930, s: 0.76 };
  function scSalao(t) {
    const t0 = T.salao, p = prog(t, t0, T.perto), al = E.inOut(prog(t, seg(37), pw(37, 'alegre') + 0.2));
    let w = salao(t);
    const chega = E.out(prog(t, t0, t0 + 1.4)), xj = lerp(380, JS.x, chega), wk = chega < 0.98 ? passo(t, 8) : null;
    w += F({ x: xj - 220, y: 935, s: 0.76, c: SOLDADO(1), t, walk: wk, face: { blink: piscar(t, 2), look: [0.8, 0], curve: -0.2 }, armR: { to: [126, -196], hand: 'fist' } });
    w += jesusPreso({ x: xj, y: JS.y, s: JS.s, t, walk: wk, face: calmoJ(t, 1, { look: [0.4, 0.3] }) }).tudo;
    w += herodesTrono(t, { lean: lerp(0, -9, al), hx: -12 * al, bob: -Math.abs(Math.sin(t * 7)) * 5 * al,
      face: { look: [-0.8, 0.15], blink: piscar(t, 0.6), eyes: al > 0.6 ? 'feliz' : undefined, curve: lerp(0.2, 0.95, al), open: 0.45 * al, mw: lerp(24, 32, al), brow: [[-0.3 * al, 0.2 + 0.5 * al], [-0.3 * al, 0.2 + 0.5 * al]] },
      armL: { to: [lerp(-118, -150, al), lerp(-150, -240, al)], hand: 'open' }, armR: { to: [lerp(118, 150, al), lerp(-150, -240, al)], hand: 'open' } });
    const z = lerp(1.0, 1.1, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, lerp(940, 980, p), 560, z), { vig: 1.1 });
  }
  // 10. de perto: "fazia tempo que queria ver Jesus"; esfrega as mãos e, em "milagre", abre as mãos esperando
  function scEspera(t) {
    const t0 = T.perto, p = prog(t, t0, T.perg), mi = E.inOut(prog(t, tMil - 0.2, tMil + 0.3)), esf = Math.sin(t * 11) * 10 * (1 - mi);
    let w = salao(t);
    w += jesusPreso({ ...JS, t, face: calmoJ(t, 1, { look: [0.4, 0.3] }) }).tudo;
    w += herodesTrono(t, { lean: -10, hx: -14, bob: Math.sin(t * 3) * 3,
      face: { look: [-0.85, 0.1], blink: piscar(t, 0.6), wide: 0.4 * mi, curve: lerp(0.85, 0.6, mi), open: lerp(0.25, 0.5, mi), mw: 30, smirk: 0.2 * (1 - mi), brow: [[-0.35, 0.6 + 0.4 * mi], [-0.35, 0.6 + 0.4 * mi]] },
      armL: { to: L2([-26 + esf, -226], [-176, -300], mi), hand: 'mitt', front: mi < 0.5 }, armR: { to: L2([26 - esf, -230], [176, -300], mi), hand: 'mitt', front: mi < 0.5 } });
    w += OP(0.5 * mi, brilho(TR.x - 80, 470, 380, 1));
    const z = lerp(1.85, 2.15, E.inOut(p));
    return out(V(w, lerp(1150, 1170, p), lerp(560, 540, p), z), { vig: 1.2 });
  }
  // 11. as perguntas e o silêncio (Lucas 23:9): Herodes pergunta e gesticula; Jesus calado; de novo, mais perto
  function cenaHerodesPergunta(z0, z1, gesto) {
    return (t) => {
      const a = gesto === 1 ? T.perg : T.h2, b = gesto === 1 ? T.j1 : T.j2, p = prog(t, a, b), g = Math.sin(t * 7.5);
      let w = salao(t);
      const v = falaEntre(t, a + 0.1, b);
      const arm = gesto === 1 ? { armL: { to: [-180 - 16 * g, -300 - 26 * g], hand: 'open' }, armR: { to: [118, -150], hand: 'mitt' } }
        : { armL: { to: [-40, -232], hand: 'fist', front: true }, armR: { to: [182 + 14 * g, -320 - 22 * g], hand: 'open' } };
      w += herodesTrono(t, { lean: -8 - 3 * g, hx: -10, tilt: 4 * g,
        face: { look: [-0.85, 0.05], blink: 0, open: Math.max(v, 0.15), mw: 26, curve: gesto === 1 ? 0.25 : -0.25, brow: gesto === 1 ? [[-0.4, 0.7], [-0.4, 0.7]] : [[0.45, 0.3], [0.45, 0.3]] }, ...arm });
      const z = lerp(z0, z1, E.inOut(p)) + 0.08 * (1 - EZ.snap(prog(t, a, a + 0.22)));
      return out(V(w, TR.x - 40, 520, z), { vig: 1.2 });
    };
  }
  function cenaJesusCalado(z0, z1, tA, tB) {
    return (t) => {
      const p = prog(t, tA, tB);
      let w = desfoca(salao(t), 'jzBlur3');
      w += jesusPreso({ ...JS, t, bob: Math.sin(t * 1.6) * 1.5, face: calmoJ(t, 1.3, { look: [0.15, 0.45], lid: 0.28 }) }).tudo;
      const z = lerp(z0, z1, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, tA, tA + 0.22)));
      return out(V(w, JS.x + 10, 650, z), { vig: 1.3 });
    };
  }
  // 12. a zombaria (Lucas 23:11): soldados rindo em volta, Herodes rindo e apontando do trono
  function soldadosRindo(t, o = {}) {
    let s = '';
    const R = [[330, 940, 0.78, 0, false], [870, 950, 0.8, 2, true]];
    R.forEach(([x, y, k, i, fl], j) => {
      const h = Math.abs(Math.sin(t * 9 + j * 1.3));
      s += F({ x: x + (o.dx || 0) * (j ? 1 : -1), y, s: k, c: SOLDADO(i), t, flip: fl, bob: -8 * h, tilt: 5 * Math.sin(t * 9 + j),
        face: riso(t, j, 0.4 + 0.5 * h, { look: [0.7, 0.2] }), armR: { to: [lerp(170, 196, h), lerp(-300, -360, h)], hand: 'point' }, armL: { to: [-40, -170 + 10 * h], hand: 'fist', front: true } });
    });
    return s;
  }
  function scZomba(t) {
    const t0 = T.zomba, p = prog(t, t0, T.manto), h = Math.abs(Math.sin(t * 8));
    let w = salao(t);
    w += herodesTrono(t, { lean: -6, hx: -8, bob: -6 * h, tilt: 5 * Math.sin(t * 8),
      face: riso(t, 0, 0.5 + 0.4 * h, { look: [-0.8, 0.2] }), armL: { to: [-188, -306 + 14 * h], hand: 'point' }, armR: { to: [40, -196], hand: 'fist', front: true } });
    w += jesusPreso({ ...JS, t, face: calmoJ(t, 1, { look: [0.1, 0.45] }) }).tudo;
    w += soldadosRindo(t);
    const z = lerp(1.18, 1.05, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, lerp(820, 920, E.inOut(p)), 580, z), { vig: 1.1 });
  }
  // 13. o manto esplêndido: um soldado joga o manto claro, que pousa nos ombros de Jesus
  function scManto(t) {
    const t0 = T.manto, p = prog(t, t0, T.volta), k = prog(t, tLanca, tPousa), pousou = t >= tPousa;
    let w = desfoca(salao(t), 'jzBlur3');
    // o soldado da direita segura o manto do lado de Jesus, ergue a mão para o lado (por fora do ombro) e joga
    const maoS = kf2(t, [[t0, [150, -190]], [tLanca - 0.5, [150, -190]], [tLanca, [214, -330], EZ.snap], [tLanca + 0.45, [130, -180]]]);
    const SR_ = { x: JS.x + 420, y: 940, s: 0.8 };
    const naMao = [(SR_.x - maoS[0] * SR_.s - JS.x) / JS.s, (SR_.y + maoS[1] * SR_.s - JS.y) / JS.s]; // a mão, no espaço de Jesus
    const solta = [(SR_.x - 214 * SR_.s - JS.x) / JS.s, (SR_.y - 330 * SR_.s - JS.y) / JS.s];
    const h = Math.abs(Math.sin(t * 9));
    w += F({ ...SR_, c: SOLDADO(2), t, flip: true, bob: -5 * h, face: riso(t, 2, 0.35 + 0.4 * h, { look: [0.7, 0.1] }), armR: { to: maoS, hand: 'fist' }, armL: { to: [-40, -170], hand: 'fist', front: true } });
    if (!pousou) w += G(JS.x, JS.y, JS.s, mantoVoando(t < tLanca ? 0 : k, t, t < tLanca ? naMao : solta));
    w += (pousou ? jesusManto({ ...JS, t, bob: -6 * (1 - prog(t, tPousa, tPousa + 0.25)), face: calmoJ(t, 1, { look: [0.05, 0.45] }) })
      : jesusPreso({ ...JS, t, face: calmoJ(t, 1, { look: [0.05, 0.45] }) }).tudo);
    const z = lerp(1.38, 1.52, E.inOut(p)) + (pousou ? 0.06 * (1 - EZ.snap(prog(t, tPousa, tPousa + 0.3))) : 0);
    const [sx, sy] = tremor(t, tPousa, 5, 0.25);
    return out(V(w, JS.x + 200, 640, z, sx, sy), { vig: 1.2 });
  }
  // 14. de volta para Pilatos: Herodes rindo dispensa com a mão; os soldados levam Jesus, já de manto, para fora
  function scDevolve(t) {
    const t0 = T.volta, p = prog(t, t0, T.lucas), sai = E.inOut(prog(t, t0 + 0.2, T.lucas + 0.3)), xj = lerp(JS.x, JS.x - 520, sai), wk = passo(t, 8);
    let w = salao(t);
    const h = Math.abs(Math.sin(t * 8)), ds = E.inOut(prog(t, t0 + 0.1, t0 + 0.5)) * (1 - E.inOut(prog(t, t0 + 1.1, t0 + 1.6)));
    w += herodesTrono(t, { lean: -4, hx: -6, bob: -5 * h, face: riso(t, 0, 0.35 + 0.35 * h, { look: [-0.7, 0.2] }),
      armL: { to: L2([-118, -150], [-196, -270 + 30 * Math.sin(t * 14)], ds), hand: 'open' }, armR: { to: [40, -196], hand: 'fist', front: true } });
    w += F({ x: xj - 230, y: 935, s: 0.76, c: SOLDADO(1), t, walk: wk, flip: true, face: { blink: piscar(t, 2), look: [0.8, 0], curve: -0.2 } });
    w += jesusManto({ ...JS, x: xj, t, walk: wk, flip: true, face: calmoJ(t, 1, { look: [0.2, 0.4] }) });
    w += F({ x: xj + 240, y: 945, s: 0.78, c: SOLDADO(2), t, walk: wk + 2, flip: true, face: riso(t, 3, 0.3, { look: [0.6, 0] }) });
    const z = lerp(1.3, 1.0, E.inOut(p));
    return out(V(w, lerp(880, 940, p), lerp(600, 560, p), z), { vig: 1.1 });
  }
  // 15. o rolo de Lucas, que guarda o detalhe estranho: dentro, os dois selos de costas um para o outro
  function scLucas(t) {
    const t0 = T.lucas, p = prog(t, t0, T.bustos), k = pp(t, t0 + 0.05, 0.3), abre = EZ.over(prog(t, t0 + 0.12, t0 + 0.6)), hl = E.inOut(prog(t, pw(40, 'Lucas'), pw(40, 'Lucas') + 0.4));
    const kk = pp(t, pw(40, 'estranho', -0.2), 0.35);
    const dentro = kk > 0.01 ? selo(HERODES, -70, 30, 60, t, { k: kk, crown: true, face: { look: [-0.7, 0], brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.4 } }) +
      selo(PILATOS, 70, 30, 60, t, { k: kk, flip: true, fundo: '#8E2F45', face: { look: [-0.7, 0], brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.4 } }) : '';
    let w = fundoMesa(t, 1) + rolo(960, ROLO.y, k, 'Lucas', dentro, { abre, hl, cheio: kk });
    const z = lerp(1.15, 1.5, E.in(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, 960, lerp(470, 500, p), z), { vig: 1.3 });
  }
  // 16. os inimigos que viram amigos (Lucas 23:12): os dois de cara fechada, uma rachadura entre eles; em "amigos", o
  // sorriso e a luz
  function scAmigos(t) {
    const t0 = T.bustos, p = prog(t, t0, T.praca), ra = EZ.snap(prog(t, tInim - 0.05, tInim + 0.2)), am = E.inOut(prog(t, tVir - 0.1, tAmi + 0.25)), ri = E.inOut(prog(t, tAmi - 0.15, tAmi + 0.3));
    let w = fundoQuente(t) + brilho(960, 500, 900, 0.25 + 0.4 * am);
    const fH = { look: [lerp(0.55, 0.8, am), lerp(0.1, 0, am)], blink: piscar(t, 0.4), lid: 0.25 * (1 - ri), curve: lerp(-0.5, 0.85, ri), smirk: 0.25 * ri, open: 0.25 * ri, mw: lerp(22, 28, ri),
      eyes: ri > 0.7 ? 'feliz' : undefined, brow: [[lerp(0.75, -0.25, am), lerp(0.1, 0.45, am)], [lerp(0.75, -0.25, am), lerp(0.1, 0.45, am)]] };
    const fP = { ...fH, blink: piscar(t, 1.4) };
    const ap = 30 * am; // chegam um pouco mais perto
    w += F({ x: 560 + ap, y: 1110, s: 1.7, c: HERODES, t, crown: true, noShadow: true, tilt: lerp(-3, 4, am), hx: lerp(-4, 8, am), face: fH, armL: { to: [-112, -150], hand: 'mitt' }, armR: { to: [112, -150], hand: 'mitt' } });
    w += F({ x: 1360 - ap, y: 1110, s: 1.7, c: PILATOS, t, flip: true, noShadow: true, tilt: lerp(-3, 4, am), hx: lerp(-4, 8, am), face: fP, armL: { to: [-112, -150], hand: 'mitt' }, armR: { to: [112, -150], hand: 'mitt' } });
    // a rachadura no meio (inimigos), que se fecha com um brilho (amigos)
    const rk = ra * (1 - E.inOut(prog(t, tVir, tAmi + 0.1)));
    if (rk > 0.01) {
      const R = rng(5); let d = 'M 960 -40'; let y = -40;
      while (y < 1120) { y += 70 + R() * 50; d += ` L ${f1(960 + (R() - 0.5) * 70)} ${f1(y)}`; }
      w += `<path d="${d}" fill="none" stroke="#000" stroke-width="${f1(26 * rk)}" stroke-linejoin="round" opacity="0.6"/><path d="${d}" fill="none" stroke="#E2563E" stroke-width="${f1(9 * rk)}" stroke-linejoin="round"/>`;
    }
    w += OP(0.8 * ri * (1 - prog(t, tAmi + 0.3, tAmi + 1.2)), brilho(960, 460, 340, 1, 'jzGlowW'));
    const [sx, sy] = tremor(t, tInim, 10, 0.3);
    const z = lerp(1.0, 1.08, E.inOut(prog(t, t0, tVir))) - 0.04 * ri + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, 960, 520, z, sx, sy), { vig: 1.3 });
  }
  // 17. Jesus volta pela praça, de manto claro, com os soldados; Pilatos lá no estrado
  function scVoltaPraca(t) {
    const t0 = T.praca, p = prog(t, t0, T.cai), xj = lerp(1720, 1380, prog(t, t0 - 0.4, T.cai + 0.6)), wk = passo(t, 8);
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += pilEstrado(t, { face: { look: [0.8, 0.6], curve: 0, lid: 0.2 }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += F({ x: xj + 230, y: 1000, s: 0.72, c: SOLDADO(1), t, walk: wk + 1, flip: true, face: { blink: piscar(t, 2), look: [0.8, -0.2] } });
    w += jesusManto({ x: xj, y: 1010, s: 0.72, t, walk: wk, flip: true, face: calmoJ(t, 1, { look: [0.3, -0.1] }) });
    w += F({ x: xj - 230, y: 1020, s: 0.74, c: SOLDADO(0), t, walk: wk + 2, flip: true, face: { blink: piscar(t, 3), look: [0.8, -0.2] } });
    const z = lerp(1.05, 1.15, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, lerp(1240, 1160, p), 620, z), { vig: 1 });
  }
  // 18. o rosto de Pilatos cai: o caso voltou para as mãos dele
  function scCai(t) {
    const t0 = T.cai, p = prog(t, t0, T.fim), c = E.inOut(prog(t, tMaos - 0.15, tMaos + 0.45));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 1100, 380, 2.0), 'jzBlur16') + escurece(0.12 + 0.18 * c, '#101828');
    const face = { look: [lerp(0.6, 0.7, c), lerp(0.2, 0.5, c)], blink: c > 0.3 && c < 0.9 ? 0 : piscar(t, 0.4), wide: 0.3 * c, lid: 0.2 * (1 - c), curve: lerp(0.2, -0.7, c), smirk: 0.4 * (1 - c), mw: lerp(22, 20, c), open: 0.12 * c,
      brow: [[lerp(0, -0.7, c), lerp(0.2, 0.55, c)], [lerp(0.3, -0.7, c), lerp(0.1, 0.55, c)]] };
    const w = pilatosPerto(t, { x: 900, y: 1500, s: 2.15 }, face, { tilt: lerp(-3, 5, c), bob: 8 * c });
    const z = lerp(1.0, 1.13, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.25)));
    return out(bg + V(w, 940, 560, z), { vig: 1.3 + 0.4 * c });
  }

  const cenas = [
    { a: T.a0, b: T.fala, f: scAcusam, ref: [[seg(32), 'Lucas 23:5']], cut: true },
    { a: T.fala, b: T.ouve, f: scSacerdote, ref: null, cut: true },
    { a: T.ouve, b: T.gal, f: scOuve, ref: null, cut: true },
    { a: T.gal, b: T.saida, f: scGalileia, ref: null, cut: true },
    { a: T.saida, b: T.mapa, f: scSaida, ref: null, cut: true },
    { a: T.mapa, b: T.t2, f: scMapa, ref: [[seg(35), 'Lucas 23:6-7']], cut: true },
    { a: T.t2, b: T.rua, f: scTent, ref: null, cut: true },
    { a: T.rua, b: T.salao, f: scRua, ref: null, cut: true },
    { a: T.salao, b: T.perto, f: scSalao, ref: [[seg(37), 'Lucas 23:8']], cut: true },
    { a: T.perto, b: T.perg, f: scEspera, ref: null, cut: true },
    { a: T.perg, b: T.j1, f: cenaHerodesPergunta(1.55, 1.7, 1), ref: [[seg(38), 'Lucas 23:9']], cut: true },
    { a: T.j1, b: T.h2, f: cenaJesusCalado(1.5, 1.6, T.j1, T.h2), ref: null, cut: true },
    { a: T.h2, b: T.j2, f: cenaHerodesPergunta(2.1, 2.3, 2), ref: null, cut: true },
    { a: T.j2, b: T.zomba, f: cenaJesusCalado(1.9, 2.15, T.j2, T.zomba), ref: null, cut: true },
    { a: T.zomba, b: T.manto, f: scZomba, ref: [[seg(39), 'Lucas 23:11']], cut: true },
    { a: T.manto, b: T.volta, f: scManto, ref: null, cut: true },
    { a: T.volta, b: T.lucas, f: scDevolve, ref: null, cut: true },
    { a: T.lucas, b: T.bustos, f: scLucas, ref: [[seg(40), 'Lucas 23:12']], cut: true },
    { a: T.bustos, b: T.praca, f: scAmigos, ref: null, cut: true },
    { a: T.praca, b: T.cai, f: scVoltaPraca, ref: null, cut: true },
    { a: T.cai, b: T.fim, f: scCai, ref: null, cut: true },
  ];

  // ================================================================ sons (o instante vem da animação)
  const som = [
    [T.a0, 'multidao', 0.32, T.gal - T.a0],                    // a praça murmurando enquanto acusam
    [T.fala - 0.05, 'whoosh2', 0.3],
    [tGal - 0.12, 'whoosh2', 0.5], [tGal + 0.02, 'sino_grave', 0.34], // "Galileia.": o empurrão
    [tViu - 0.15, 'ceu_abre', 0.3],                              // a luz no rosto: a saída
    [T.mapa + 0.05, 'pergaminho', 0.45], [tMH, 'carimbo', 0.4], [tMEst, 'whoosh2', 0.3], [tMJ, 'baque', 0.3],
    [T.t2 + 0.3, 'marca', 0.5], [T.t2 + 0.3, 'tambor', 0.4],
    [T.rua, 'passos_terra', 0.42, T.salao - T.rua],
    [T.salao, 'tocha', 0.22, T.zomba - T.salao + 3.5],           // as lamparinas do salão
    [T.salao + 0.1, 'passos_b', 0.35, 1.4],
    [T.j1, 'whoosh2', 0.2], [T.j2, 'whoosh2', 0.22],
    [T.zomba, 'festa', 0.2, T.lucas - T.zomba],                  // a zombaria: risadas e palmas ao fundo
    [tLanca - 0.05, 'whoosh2', 0.4], [tPousa, 'pano', 0.6],
    [T.volta + 0.3, 'passos_b', 0.32, 1.8],
    [T.lucas + 0.1, 'pergaminho', 0.5], [pw(40, 'estranho', -0.2), 'pena', 0.32],
    [tInim, 'slam', 0.42], [tAmi - 0.1, 'junta', 0.5],
    [T.praca, 'passos_terra', 0.36, T.cai - T.praca + 0.3], [T.praca, 'multidao', 0.22, T.fim - T.praca],
    [tMaos, 'coracao', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// Bloco 6: a 3ª tentativa, Barrabás (frases 42 a 56; Mateus 27:15-23; Marcos 15:6-14). Planos: o cartão da 3ª
// tentativa; a praça cheia de gente na festa; Pilatos no estrado sobre as cabeças da multidão; os dois nomes (Pilatos
// entre Jesus, de manto claro, e Barrabás, amarrado), com a câmera passando de um para o outro; Pilatos olhando de lado
// e os sacerdotes de olhar torto (a inveja); Pilatos sentado na cadeira de juiz e o mensageiro chegando com o recado; a
// memória da mulher dele acordando assustada no quarto, à noite; Pilatos lendo o recado; o rolo de Mateus com o recado
// aceso; a palavra "inocente" no recado, de perto, em ouro; os sacerdotes convencendo a multidão; o diálogo com a
// multidão, uma fala por plano ("Barrabás!", "Crucifica-o!"), e no fim a multidão inteira gritando, a câmera tremendo e
// afastando (o último quadro fica congelado na pausa do bloco 7).
const BLOCO_6 = (() => {
  // ================================================================ utilidades
  const V = olhar;
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const escurece = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const F = (o) => fig(o).tudo;
  const calmoJ = (t, seed, o = {}) => ({ blink: piscar(t, seed), curve: 0.05, lid: 0.22, look: [0, 0.35], mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.7 * k, 0.15], [0.7 * k, 0.15]], curve: -0.45 * k, lid: 0.15, ...o });
  const grita = (t, seed, k = 1, o = {}) => ({ blink: 0, brow: [[0.85, 0.3], [0.85, 0.3]], curve: -0.35, open: clamp(0.55 + 0.4 * Math.abs(Math.sin(t * 9 + seed))) * k, mw: 30, ...o });
  // o manto esplêndido de Herodes (Lucas 23:11) com a barra dourada, como no bloco 5
  const BARRA = 'M -150 -214 C -168 -150 -162 -96 -156 -66 L 150 -66 C 160 -110 162 -160 146 -214';
  function jesusManto(o) {
    const L = jesusPreso({ ...o, c: JESUS_MANTO }), s = o.s || 1, fx = o.flip ? -1 : 1;
    const barra = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(o.lean || 0)}) scale(${r3(s * fx)} ${r3(s)}) translate(0 ${f1(o.bob || 0)})"><path d="${BARRA}" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${BARRA}" fill="none" stroke="#E4B750" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    return L.sombra + L.tras + barra + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + L.bracoR;
  }

  // ================================================================ tempos
  const T = {
    a0: LIMITES[5], festa: pw(42, 'costume', -0.15), gov: pw(42, 'o', -0.12), dois: at(43), jesus: at(44), inveja: at(45),
    sac: pw(45, 'entregado', -0.2), trib: at(46), mem: at(47), le: pw(47, 'sofri', -0.15), mat: at(48), ino: at(49),
    conv: at(50), qual: at(51), barr: at(52), que: at(53), cruc: at(54), pq: at(55), grit: at(56), fim: LIMITES[6],
  };
  const tJ = pw(44, 'Jesus'), tB = pw(44, 'Barrabás'), tPos = pw(43, 'pôs');
  const tRec = pw(46, 'recebeu'), tMul = pw(46, 'mulher');
  const tHoje = pw(47, 'hoje'), tSonho = pw(47, 'sonho');
  const tPal = pw(49, 'palavra'), tIno = pw(49, 'inocente');
  const tConv = pw(50, 'convenciam');
  const tB2 = seg(52), tC2 = seg(54);

  // ================================================================ peças deste bloco
  // o estrado com os três: Jesus (de manto claro) à esquerda, Pilatos no meio, Barrabás amarrado à direita
  const EJ = { x: 700, y: PRET.ESTRADO, s: 0.5 }, EP = { x: 960, y: PRET.ESTRADO, s: 0.5 }, EB = { x: 1220, y: PRET.ESTRADO, s: 0.5 };
  const faceBarrabas = (t, o = {}) => ({ blink: piscar(t, 2.2), brow: [[0.8, 0.05], [0.55, 0.2]], lid: 0.32, smirk: 0.55, curve: -0.1, mw: 22, look: [-0.3, 0.55], ...o });
  function estrado(t, o = {}) {
    let s = '';
    s += jesusManto({ ...EJ, t, face: calmoJ(t, 1, { look: [0.1, 0.5] }) });
    s += F({ ...EP, c: PILATOS, t, face: { blink: piscar(t, 0.3), ...(o.pface || {}) }, armL: o.pL || { to: [-60, -210], hand: 'fist', front: true }, armR: o.pR || { to: [56, -214], hand: 'fist', front: true }, tilt: o.ptilt || 0 });
    s += jesusPreso({ ...EB, c: BARRABAS, t, face: faceBarrabas(t, o.bface || {}), bob: Math.sin(t * 2.3) * 2 }).tudo;
    return s;
  }
  // cabeças da multidão de costas, em silhueta, no pé do quadro (coordenadas do quadro; px: quanto anda com a câmera)
  function cabecas(t, px = 0, o = {}) {
    let s = ''; const R = rng(o.seed || 61);
    for (let i = 0; i < 11; i++) { const x = -120 + i * 205 + (R() - 0.5) * 60 - px, k = 1.35 + R() * 0.35, b = (o.bracos || 0) * (0.5 + 0.5 * Math.sin(t * 6 + i * 1.7));
      s += figP(x, 1160 + R() * 70, k, POVO(i), t, { sil: '#1E1614', bracos: b, bob: -Math.abs(Math.sin(t * 5 + i)) * 6 * (o.pula || 0) }); }
    return s;
  }
  // a multidão de frente (o que Pilatos vê do estrado): céu, a cidade lá atrás, fileiras de gente; na frente, dois
  // sacerdotes. k: o quanto gritam (0 a 1); festa: o dia de festa (sem grito, acenando)
  function multidaoFrente(t, k, o = {}) {
    const id = 'pl6Mf' + (UID++), frio = o.frio || 0;
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#86BDEE', '#6C7C96', frio)}"/><stop offset="0.7" stop-color="${mix('#D5E8F7', '#B8BFC9', frio)}"/><stop offset="1" stop-color="#EEE6D6"/></linearGradient><rect x="-800" y="-600" width="3600" height="1400" fill="url(#${id})"/>`;
    s += cloud(((400 + t * 6) % 3000) - 500, 120, 0.8, '#FFFFFF', '#E3E7EE');
    s += cidadeFora(false);
    if (k > 0.05) s += raios(t, 960, 200, { r0: 420, c: '#FFFFFF', op: 0.28 * k, n: 18, seed: 4 });
    s += `<rect x="-800" y="690" width="3600" height="900" fill="#D9C4A0"/>`;
    s += multidao(t, { x0: -560, x1: 2480, y0: 740, y1: 1060, fileiras: 5, n: 15, s0: 0.42, s1: 0.92, c: (i) => POVO(i), seed: o.seed || 12,
      bracos: (i, tt) => (o.festa ? 0.35 * (0.5 + 0.5 * Math.sin(tt * 3 + i)) * (i % 3 === 0 ? 1 : 0) : k * (0.65 + 0.35 * Math.sin(tt * 8 + i * 1.3))),
      pula: o.festa ? 2 : 10 * k, boca: (i, tt) => (o.festa ? 0.3 * (i % 4 === 0 ? 1 : 0) : k * (0.55 + 0.45 * Math.abs(Math.sin(tt * 9 + i)))) });
    if (o.sac !== false) {
      [[520, 1170, 0, false], [1400, 1180, 1, true]].forEach(([x, y, i, fl], j) => {
        const g = Math.abs(Math.sin(t * 7.5 + j * 1.9)), up = k;
        s += F({ x, y, s: 1.0, c: SACERDOTE(i), t, flip: fl, bob: -10 * g * k, tilt: 4 * Math.sin(t * 7 + j),
          face: k > 0.1 ? grita(t, j, k, { look: [0.1, -0.2] }) : bravo(t, j, 0.6, { look: [0.2, -0.2] }),
          armL: { to: [lerp(-112, -168, up), lerp(-150, -470 - 30 * g, up)], hand: 'fist' }, armR: { to: [lerp(112, 168, up), lerp(-150, -470 - 30 * g, up)], hand: 'fist' } });
      });
    }
    return s + tinta('#6C7C9A', 0.18 * frio);
  }
  // a cadeira de juiz no estrado e Pilatos sentado nela (Mateus 27:19). o: face, armL, armR
  const CJ = { x: PRET.CADEIRA[0], y: PRET.CADEIRA[1], s: 0.62 };
  const pilSentado = (t, o = {}) => sentado({ x: CJ.x - 10 * CJ.s, y: CJ.y - 150 * CJ.s, s: 0.5, c: PILATOS, t, face: o.face || {}, armL: o.armL, armR: o.armR, lean: o.lean || 0, tilt: o.tilt || 0 }).tudo;
  // o recado: uma folha com o selo vermelho partido (k: escala). Centro em (0, 0), ~150 de largura em k = 1
  const recado = (k, aberto = 1) => G(0, 0, k, `<g transform="rotate(-4)"><rect x="-76" y="-54" width="152" height="108" rx="6" fill="#FBF3DC" ${stk(5)}/>` +
    [-26, -6, 14, 34].map((y, i) => `<path d="M -54 ${y} l ${[108, 92, 104, 70][i]} 0" stroke="#9C8662" stroke-width="6" stroke-linecap="round" opacity="${r3(0.8 * aberto)}"/>`).join('') +
    `<circle cx="58" cy="-34" r="14" fill="#B23A3A" ${stk(4)}/><path d="M 52 -44 l 10 18" stroke="#7A1E1E" stroke-width="3.5"/></g>`);
  // o quarto do palácio, à noite (a memória do sonho): parede, janela com a lua cheia da Páscoa, a cama baixa, a lamparina
  function quarto(t) {
    let s = `<rect x="-400" y="-300" width="2720" height="1700" fill="#2A3150"/>` + `<g opacity="0.5">${muro(-400, -300, 2320, 760, { base: '#2A3150', line: '#1A1F36' }, 31, 104)}</g>`;
    s += `<path d="M 1320 560 L 1320 260 A 130 130 0 0 1 1580 260 L 1580 560 Z" fill="#141A32" ${stk(7)}/><circle cx="1470" cy="300" r="56" fill="#F4EBCB"/><circle cx="1470" cy="300" r="140" fill="url(#jzGlowW)" opacity="0.35"/><rect x="1300" y="552" width="300" height="26" rx="6" fill="#4A5274" ${stk(5)}/>`;
    s += `<path d="M 1320 560 L 1080 1100 L 1820 1100 L 1580 560 Z" fill="#C9D4F0" opacity="0.08"/>`;
    s += cortina(1220, 200, 120, 400, t, '#5A3A5A', 1);
    s += `<rect x="-400" y="760" width="2720" height="700" fill="#1E2238"/><line x1="-400" y1="760" x2="2320" y2="760" ${stk(5)}/>`;
    // a mesinha e a lamparina quase apagada
    s += `<rect x="1660" y="700" width="200" height="22" rx="6" fill="#6A4A32" ${stk(5)}/><path d="M 1680 722 L 1690 880 M 1840 722 L 1830 880" ${stk(12)}/>` + lamparina(1740, 700, 0.75, t, 0.35);
    return s;
  }
  // a cama (fundo: cabeceira e colchão; frente: o cobertor, que desce quando ela senta). sk: 0 deitada, 1 sentada
  const camaTras = () => `<rect x="300" y="580" width="60" height="300" rx="12" fill="#6A4A32" ${stk(6)}/><rect x="290" y="790" width="1240" height="80" rx="16" fill="#E6DCC6" ${stk(6)}/><rect x="300" y="860" width="1220" height="70" rx="10" fill="#6A4A32" ${stk(6)}/>` +
    `<ellipse cx="460" cy="770" rx="110" ry="40" fill="#F2EBDD" ${stk(6)}/>`;
  function cobertor(sk) {
    const yt = lerp(620, 742, sk), xl = lerp(640, 600, sk);
    return `<path d="M ${f1(xl)} ${f1(yt + 30)} C ${f1(xl + 40)} ${f1(yt - 6)} ${f1(xl + 160)} ${f1(yt - 10)} 880 ${f1(yt + 4)} C 1020 ${f1(lerp(650, 700, sk))} 1220 690 1400 716 C 1480 730 1520 770 1530 830 L 1530 880 L ${f1(xl - 20)} 880 Z" fill="#7C8FC0" ${stk(6)}/>` +
      `<path d="M ${f1(xl + 60)} ${f1(yt + 40)} C ${f1(xl + 200)} ${f1(yt + 20)} 980 760 1100 790 M 1060 740 C 1200 740 1320 760 1440 800" fill="none" stroke="#5E6F9E" stroke-width="6" stroke-linecap="round"/>`;
  }

  // ================================================================ cenas
  // 1. o cartão da 3ª tentativa
  const scTent = (t) => tentativa(t, T.a0, 3, 'BARRABÁS');
  // 2. o costume da festa: a praça cheia, gente acenando; a câmera afasta para mostrar quanta gente (Mateus 27:15)
  function scFesta(t) {
    const t0 = T.festa, p = E.out(prog(t, t0, T.gov + 0.2));
    const w = multidaoFrente(t, 0, { festa: true, sac: false, seed: 7 });
    const z = lerp(1.75, 1.08, p), cy = lerp(760, 600, p);
    return out(V(w, lerp(820, 960, p), cy, z), { vig: 1 });
  }
  // 3. "o governador soltava um preso": a câmera sobe da multidão até Pilatos no estrado
  function scGov(t) {
    const t0 = T.gov, p = E.inOut(prog(t, t0, T.dois));
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += F({ ...EP, c: PILATOS, t, face: { blink: piscar(t, 0.3), look: [0, 0.6], lid: 0.2 }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += multidao(t, { x0: -500, x1: 2420, y0: 930, y1: 1240, fileiras: 4, n: 16, s0: 0.62, s1: 0.95, c: (i) => POVO(i), seed: 5, bracos: 0.15, pula: 1, olhar: 0 });
    const z = lerp(1.15, 1.55, p), cy = lerp(820, 500, p);
    return out(V(w, 960, cy, z), { vig: 1 });
  }
  // 4. dois nomes na frente do povo: Pilatos entre os dois, sobre as cabeças da multidão (Mateus 27:16-17)
  function scDois(t) {
    const t0 = T.dois, p = prog(t, t0, T.jesus), ab = E.inOut(prog(t, tPos - 0.25, tPos + 0.3));
    let w = pretorioFora(t, { hora: 'dia', soldados: true });
    w += estrado(t, { pface: { look: [0, 0.5], brow: [[-0.1, 0.3], [-0.1, 0.3]] }, pL: { to: L2([-60, -210], [-190, -300], ab), hand: 'open', front: ab < 0.4 }, pR: { to: L2([56, -214], [190, -300], ab), hand: 'open', front: ab < 0.4 } });
    const cx = 960, cy = lerp(520, 500, p), z = lerp(1.3, 1.45, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, cx, cy, z) + cabecas(t, 0), { vig: 1.05 });
  }
  // 5. "Jesus." e "E Barrabás": a câmera está em Jesus e corre (borrada) até Barrabás, e aproxima dele
  function scNomes(t) {
    const t0 = T.jesus, pan = E.inOut(prog(t, tB - 0.32, tB + 0.08)), vel = Math.sin(PI * pan);
    const ap = E.inOut(prog(t, tB + 0.1, T.inveja));
    const pL = { to: L2([-180, -300], [-60, -210], pan), hand: 'open' }, pR = { to: L2([56, -214], [184, -300], pan), hand: 'open' };
    let w = pretorioFora(t, { hora: 'dia' });
    w += estrado(t, { pface: { look: [lerp(-0.9, 0.9, pan), 0.2] }, pL, pR, bface: { look: [lerp(-0.6, 0.2, ap), 0.5] } });
    const cx = lerp(EJ.x, EB.x, pan), z = lerp(2.35, 2.3, pan) + 0.25 * ap + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    let s = V(w, cx, 450, z);
    if (vel > 0.25) s = `<g filter="url(#jzBlurH)" opacity="${r3(1 - 0.15 * vel)}">${s}</g>` + V(w, cx, 450, z).replace(/^/, `<g opacity="${r3(0.35 * (1 - vel))}">`) + '</g>';
    return out(s, { vig: 1.2 });
  }
  // 6. ele sabia que era inveja (Mateus 27:18): Pilatos olha de lado, para baixo
  function scSabia(t) {
    const t0 = T.inveja, p = prog(t, t0, T.sac), ol = E.inOut(prog(t, t0 + 0.2, t0 + 0.8));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 900, 380, 2.0), 'jzBlur16') + escurece(0.18, '#101828');
    const face = { look: [lerp(0, -0.9, ol), lerp(0.2, 0.75, ol)], blink: piscar(t, 0.4), lid: 0.42 * ol, curve: -0.3, mw: 20, brow: [[0.45 * ol, 0.05], [-0.1, 0.45 * ol]] };
    const w = F({ x: 1080, y: 1500, s: 2.1, c: PILATOS, t, noShadow: true, tilt: -5 * ol, hx: -8 * ol, face, armL: { to: [-110, -160], hand: 'mitt' }, armR: { to: [110, -160], hand: 'mitt' } });
    const z = lerp(1.0, 1.1, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(bg + V(w, lerp(1060, 1000, p), 560, z), { vig: 1.35 });
  }
  // 7. os sacerdotes, de olhar torto, olhando para o estrado
  function scInveja(t) {
    const t0 = T.sac, p = prog(t, t0, T.trib);
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 960, 420, 1.4));
    let w = '';
    [[600, 1180, 1, 0.98, false], [1000, 1160, 0, 1.05, false], [1400, 1185, 2, 0.98, true]].forEach(([x, y, i, k, fl], j) => {
      w += F({ x, y, s: k, c: SACERDOTE(i), t, flip: fl, bob: Math.sin(t * 2 + j) * 2,
        face: { blink: piscar(t, j + 0.5), look: [fl ? 0.55 : -0.55, -0.65], lid: 0.45, brow: [[0.85, 0], [0.5, 0.15]], smirk: 0.45, curve: -0.2, mw: 22 },
        armL: { to: [-30 + j * 4, -200], hand: 'fist', front: true }, armR: { to: [34, -204], hand: 'fist', front: true } });
    });
    const z = lerp(1.18, 1.06, E.inOut(p));
    return out(bg + V(w, lerp(940, 1000, p), 640, z), { vig: 1.25 });
  }
  // 8. sentado no tribunal (Mateus 27:19): Pilatos na cadeira de juiz; o mensageiro chega correndo com o recado
  function scTribunal(t) {
    const t0 = T.trib, p = prog(t, t0, T.mem), corre = prog(t, tRec - 1.3, tRec - 0.1), xm = lerp(520, 1000, E.out(corre)), wk = corre < 0.99 ? t * 14 : null;
    const entrega = E.inOut(prog(t, tRec - 0.15, tRec + 0.35)), pega = E.inOut(prog(t, tRec + 0.25, tRec + 0.7));
    let w = pretorioFora(t, { hora: 'dia', cadeira: true });
    const maoP = L2([-110, -170], [-164, -246], Math.max(entrega * 0.6, pega));
    w += pilSentado(t, { face: { blink: piscar(t, 0.3), look: [lerp(0.1, -0.8, prog(t, tRec - 0.9, tRec - 0.4)), 0.3], curve: -0.15, brow: [[0, 0.1 + 0.3 * entrega], [0, 0.1 + 0.3 * entrega]] },
      armL: { to: maoP, hand: 'open' }, armR: { to: [100, -170], hand: 'mitt' } });
    // o mensageiro: corre inclinado, freia, se curva e estende o recado
    const maoM = L2([118, -170], [196, -252], entrega);
    const leva = pega < 0.6;
    w += F({ x: xm, y: PRET.ESTRADO, s: 0.5, c: MENSAGEIRO, t, walk: wk, lean: corre < 0.99 ? 9 : 6 * entrega, face: { blink: piscar(t, 1.1), look: [0.85, 0.1], open: corre < 0.99 ? 0.35 : 0.15, mouth: corre < 0.99 ? 'o' : null },
      armL: { to: [-100, -160], hand: 'fist' }, armR: { to: maoM, hand: 'fist', prop: leva ? (x, y) => G(x + 10, y - 26, 1, recado(0.62, 0)) : null } });
    if (!leva) w += G(CJ.x - 10 * CJ.s + maoP[0] * 0.5 + 6, CJ.y - 150 * CJ.s + 70 + maoP[1] * 0.5 - 14, 0.5, recado(0.62, 0));
    const z = lerp(1.9, 2.15, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    const cx = lerp(1140, 1110, E.inOut(prog(t, tRec - 1.3, tRec))), cy = lerp(440, 470, p);
    return out(V(w, cx, cy, z), { vig: 1.15 });
  }
  // 9. a memória: a mulher dele, à noite, se debatendo no sonho; acorda assustada e senta, a mão no peito
  function scSonho(t) {
    const t0 = T.mem, tw = tHoje - 0.12, sk = EZ.snap(prog(t, tw, tw + 0.4)), ofega = prog(t, tw + 0.35, tw + 0.6);
    let w = quarto(t) + camaTras();
    const rot = lerp(-84, -6, sk) + Math.sin(t * 3.1) * 2 * (1 - sk), mexe = Math.sin(t * 2.4) * (1 - sk);
    const face = sk < 0.5 ? { blink: 1, brow: [[-0.85, 0.5], [-0.85, 0.5]], curve: -0.55, mw: 22, open: 0.12 * Math.abs(Math.sin(t * 2)) }
      : { blink: 0, wide: 0.85, brow: [[-0.8, 0.75], [-0.8, 0.75]], mouth: 'o', open: 0.4 + 0.3 * Math.abs(Math.sin(t * 7)) * ofega, look: [0.3, -0.1] };
    const L = figGira({ s: 0.9, c: MULHER, t, noShadow: true, tilt: 10 * mexe, hx: 0, bob: -6 * Math.abs(Math.sin(t * 6)) * ofega, face,
      armL: sk < 0.5 ? { to: [-120, -150], hand: 'mitt' } : { to: [-170, -80], hand: 'mitt' },
      armR: sk < 0.5 ? { to: [110, -150], hand: 'mitt' } : { to: L2([110, -150], [26, -236], prog(t, tw + 0.25, tw + 0.6)), hand: 'mitt', front: true } }, rot, 760, 712);
    w += L.tras + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + (sk < 0.5 ? L.bracoR + cobertor(sk) : cobertor(sk) + L.bracoR);
    const z = lerp(1.25, 1.42, E.inOut(prog(t, t0, tw))) + 0.16 * EZ.snap(prog(t, tw, tw + 0.3)), cx = lerp(900, 760, sk), cy = lerp(660, 560, sk);
    const [sx, sy] = tremor(t, tw + 0.05, 8, 0.3);
    return memoria(V(w, cx, cy, z, sx, sy), t, t0);
  }
  // 10. Pilatos lendo o recado, sentado: "sofri muito por causa dele"
  function scLe(t) {
    const t0 = T.le, p = prog(t, t0, T.mat), pe = E.inOut(prog(t, t0 + 0.3, T.mat));
    let bg = desfoca(V(pretorioFora(t, { hora: 'dia' }), 1220, 380, 2.0), 'jzBlur16') + escurece(0.2, '#101828');
    const P = { x: 960, y: 1360, s: 1.75 };
    let w = F({ ...P, c: PILATOS, t, noShadow: true, tilt: 3 * pe, face: { look: [0, 0.85], blink: 0, wide: 0.3 * pe, curve: -0.35 - 0.3 * pe, mw: 20, open: 0.08 * pe, brow: [[-0.6 * pe, 0.35 + 0.3 * pe], [-0.6 * pe, 0.35 + 0.3 * pe]] },
      armL: { to: [-70, -214], hand: 'mitt', front: true }, armR: { to: [74, -212], hand: 'mitt', front: true } });
    w += G(P.x, P.y - 236 * P.s + Math.sin(t * 14) * 2 * pe, P.s * 1.15, recado(1, 1));
    const z = lerp(1.0, 1.12, E.inOut(p));
    return out(bg + V(w, 960, 560, z), { vig: 1.35 });
  }
  // 11. "Só Mateus conta esse recado": o rolo de Mateus com o recado aceso dentro
  function scMateus(t) {
    const t0 = T.mat, p = prog(t, t0, T.ino), k = pp(t, t0 + 0.05, 0.3), abre = EZ.over(prog(t, t0 + 0.1, t0 + 0.55)), rk = pp(t, pw(48, 'conta', -0.2), 0.4), hl = E.inOut(prog(t, pw(48, 'Mateus'), pw(48, 'Mateus') + 0.4));
    const dentro = rk > 0.01 ? brilho(0, 60, 170, 0.9 * rk) + G(0, 60, 1.5, miniRecado(rk)) : '';
    const w = fundoMesa(t, 1) + rolo(960, ROLO.y, k, 'Mateus', dentro, { abre, hl, cheio: rk });
    const z = lerp(1.1, 1.38, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.3)));
    return out(V(w, 960, lerp(470, 500, p), z), { vig: 1.3 });
  }
  // 12. "Guarda essa palavra: inocente.": o recado de perto; as outras linhas apagam e a palavra acende em ouro
  function scInocente(t) {
    const t0 = T.ino, p = prog(t, t0, T.conv), apaga = E.inOut(prog(t, tPal - 0.1, tIno)), ouro = EZ.snap(prog(t, tIno - 0.05, tIno + 0.25));
    let w = fundoMesa(t, 0.7);
    let g = `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="#000" opacity="0.3" transform="translate(14 18)"/><rect x="-560" y="-300" width="1120" height="600" rx="14" fill="#FBF3DC" ${stk(8)}/><rect x="-560" y="-300" width="1120" height="600" fill="url(#jzShBody)" opacity="0.5"/>`;
    // as linhas de escrita (ilegíveis), que apagam
    [[-200, 860], [-110, 700], [90, 760], [180, 520]].forEach(([y, wd], i) => { g += `<path d="M ${-wd / 2 - 40} ${y} q 60 -10 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0" stroke="#6A5636" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${wd} 2000" opacity="${r3(0.7 * (1 - 0.75 * apaga))}"/>`; });
    // a palavra
    const cor = mix('#3A2A1C', '#E4A72A', ouro);
    g += brilho(0, -10, 520, 0.85 * ouro);
    g += `<text x="0" y="30" text-anchor="middle" font-family="Gasoek One" font-size="150" letter-spacing="6" fill="${cor}" stroke="${ouro > 0.5 ? '#5A3A12' : 'none'}" stroke-width="5" paint-order="stroke">INOCENTE</text>`;
    g += OP(0.9 * ouro * (1 - prog(t, tIno + 0.2, tIno + 0.9)), `<rect x="-560" y="-300" width="1120" height="600" rx="14" fill="#FFF3C8" opacity="0.5" style="mix-blend-mode:screen"/>`);
    w += G(960, 470, 1, g, -2);
    const z = lerp(1.02, 1.12, E.inOut(prog(t, t0, tPal))) + 0.18 * E.inOut(prog(t, tPal, tIno + 0.4)) + 0.05 * EZ.snap(prog(t, tIno, tIno + 0.15)) * (1 - prog(t, tIno + 0.15, tIno + 0.6));
    return out(V(w, 960, 470, z), { vig: 1.4 });
  }
  // 13. os chefes dos sacerdotes convencendo a multidão (Mateus 27:20): cochicham no ouvido e apontam o estrado
  function scConvencem(t) {
    const t0 = T.conv, p = prog(t, t0, T.qual), ap = E.inOut(prog(t, tConv - 0.2, tConv + 0.3));
    let w = pretorioFora(t, { hora: 'meiodia', soldados: true });
    w += F({ ...EP, c: PILATOS, t, face: { blink: piscar(t, 0.3), look: [0, 0.6] }, armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    w += multidao(t, { x0: -500, x1: 2420, y0: 920, y1: 1010, fileiras: 2, n: 16, s0: 0.58, s1: 0.68, c: (i) => POVO(i + 1), seed: 19, olhar: 0.3, bracos: 0 });
    const ch = (k) => Math.sin(t * 9 + k) > 0 ? 0.35 : 0.1;
    // cochicho 1 (esquerda)
    w += F({ x: 340, y: 1160, s: 0.92, c: POVO(0), t, bob: Math.sin(t * 3) * 3, tilt: 6, face: { blink: piscar(t, 3), look: [0.6, 0.1], brow: [[-0.2, 0.3], [-0.2, 0.3]] } });
    w += F({ x: 560, y: 1170, s: 0.95, c: SACERDOTE(1), t, flip: true, lean: -7, hx: -14, tilt: -8, face: { blink: piscar(t, 1), look: [0.8, 0.2], lid: 0.35, open: ch(0), mw: 18, brow: [[0.5, 0.1], [0.5, 0.1]] },
      armR: { to: [150, -230], hand: 'mitt' }, armL: { to: [-40, -200], hand: 'fist', front: true } });
    // o que aponta o estrado (no meio)
    w += F({ x: 1000, y: 1180, s: 0.98, c: SACERDOTE(0), t, face: { blink: piscar(t, 2), look: [-0.6, -0.7], lid: 0.2, open: ch(1), brow: [[0.7, 0.1], [0.7, 0.1]] },
      armL: { to: L2([-112, -160], [-200, -440], ap), hand: 'point' }, armR: { to: [40, -200], hand: 'fist', front: true } });
    w += F({ x: 1240, y: 1170, s: 0.92, c: POVO(1), t, flip: true, bob: Math.sin(t * 3 + 1) * 3, face: { blink: piscar(t, 4), look: [0.7, -0.5 * ap], brow: [[0.3 * ap, 0.2], [0.3 * ap, 0.2]] } });
    // cochicho 2 (direita)
    w += F({ x: 1500, y: 1170, s: 0.95, c: SACERDOTE(3), t, lean: 7, hx: 14, tilt: 8, face: { blink: piscar(t, 5), look: [0.8, 0.2], lid: 0.35, open: ch(2), mw: 18, brow: [[0.5, 0.1], [0.5, 0.1]] },
      armR: { to: [150, -230], hand: 'mitt' }, armL: { to: [-40, -200], hand: 'fist', front: true } });
    w += F({ x: 1720, y: 1160, s: 0.92, c: POVO(2), t, flip: true, bob: Math.sin(t * 3 + 2) * 3, tilt: -6, face: { blink: piscar(t, 6), look: [0.6, 0.1], brow: [[0.4, 0.2], [0.4, 0.2]] } });
    const z = lerp(1.32, 1.22, E.inOut(p)), cx = lerp(700, 1220, E.inOut(p));
    return out(V(w, cx, 640, z), { vig: 1.1 });
  }
  // 14. "Qual dos dois vocês querem que eu solte?": Pilatos no estrado, os braços abertos para os dois (Mateus 27:21)
  function scQual(t) {
    const t0 = T.qual, p = prog(t, t0, T.barr), v = falaEntre(t, seg(51), fim(51)), ab = E.inOut(prog(t, t0 + 0.1, t0 + 0.6));
    let w = pretorioFora(t, { hora: 'meiodia', soldados: true });
    w += estrado(t, { pface: { look: [0, 0.6], open: v, mw: 22, brow: [[-0.25, 0.45], [-0.25, 0.45]], curve: -0.1 }, pL: { to: L2([-60, -210], [-196, -300], ab), hand: 'open' }, pR: { to: L2([56, -214], [196, -300], ab), hand: 'open' } });
    const z = lerp(1.55, 1.78, E.inOut(p)) + 0.06 * (1 - EZ.snap(prog(t, t0, t0 + 0.25)));
    return out(V(w, 960, lerp(470, 450, p), z) + cabecas(t, 0, { seed: 63 }), { vig: 1.1 });
  }
  // 15, 17, 19. a multidão grita: "Barrabás!", "Crucifica-o!" e "gritavam ainda mais alto"
  function cenaGrito(a, b, k, z0, z1, frio, o = {}) {
    return (t) => {
      const p = prog(t, a, b), sobe = EZ.snap(prog(t, a, a + 0.18));
      const kk = k * lerp(0.6, 1, sobe);
      let w = multidaoFrente(t, kk, { frio, seed: o.seed || 12 });
      const soco = 0.08 * EZ.snap(prog(t, a + 0.02, a + 0.14)) * (1 - E.inOut(prog(t, a + 0.14, a + 0.6)));
      const z = (o.afasta ? lerp(z0, z1, E.inOut(prog(t, a, b - 0.3))) : lerp(z0, z1, E.inOut(p))) + soco;
      const amp = (o.treme || 10) * kk, sx = Math.sin(t * 47) * amp + tremor(t, a + 0.05, 16 * k, 0.35)[0], sy = Math.cos(t * 39) * amp * 0.7;
      return out(V(w, 960, o.cy || 560, z, sx, sy), { vig: 1.2 + 0.4 * frio });
    };
  }
  // 16. "Que farei então com Jesus?": Pilatos, mais perto, mostra Jesus com a mão (Mateus 27:22)
  function scQue(t) {
    const t0 = T.que, p = prog(t, t0, T.cruc), v = falaEntre(t, seg(53), fim(53)), mo = E.inOut(prog(t, t0 + 0.05, t0 + 0.5));
    let w = pretorioFora(t, { hora: 'meiodia' });
    w += estrado(t, { pface: { look: [lerp(-0.2, -0.85, mo), 0.35], open: v, mw: 22, brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3 }, ptilt: -5 * mo,
      pL: { to: L2([-60, -210], [-206, -290], mo), hand: 'open' }, pR: { to: [56, -214], hand: 'fist', front: true } });
    const z = lerp(2.3, 2.5, E.inOut(p)), cx = lerp(880, 860, p);
    return out(V(w, cx, 450, z) + tinta('#6C7C9A', 0.08), { vig: 1.25 });
  }
  // 18. "Por quê? Que crime ele cometeu?": Pilatos quase pedindo, as mãos abertas (Mateus 27:23)
  function scPorque(t) {
    const t0 = T.pq, p = prog(t, t0, T.grit), v = falaEntre(t, seg(55), fim(55)), g = Math.sin(t * 6.5);
    let bg = desfoca(V(pretorioFora(t, { hora: 'meiodia' }), 960, 380, 1.6), 'jzBlur16') + escurece(0.22, '#101828');
    const P = { x: 960, y: 1090, s: 1.2 };
    const w = F({ ...P, c: PILATOS, t, noShadow: true, tilt: 3 * g, bob: 3 * g, lean: -2,
      face: { look: [0, 0.15], blink: 0, wide: 0.25, open: v, mw: 22, curve: -0.45, brow: [[-0.85, 0.75], [-0.85, 0.75]] },
      armL: { to: [-158 - 8 * g, -236 - 10 * g], hand: 'open' }, armR: { to: [162 + 8 * g, -236 - 10 * g], hand: 'open' } });
    const z = lerp(1.04, 1.16, E.inOut(p)) + 0.05 * (1 - EZ.snap(prog(t, t0, t0 + 0.25)));
    return out(bg + V(w, 960, 560, z) + tinta('#6C7C9A', 0.1), { vig: 1.4 });
  }

  const cenas = [
    { a: T.a0, b: T.festa, f: scTent, ref: null, cut: true },
    { a: T.festa, b: T.gov, f: scFesta, ref: [[seg(42) + 1.2, 'Mateus 27:15']], cut: true },
    { a: T.gov, b: T.dois, f: scGov, ref: null, cut: true },
    { a: T.dois, b: T.jesus, f: scDois, ref: [[seg(43), 'Mateus 27:16-17']], cut: true },
    { a: T.jesus, b: T.inveja, f: scNomes, ref: null, cut: true },
    { a: T.inveja, b: T.sac, f: scSabia, ref: [[seg(45), 'Mateus 27:18']], cut: true },
    { a: T.sac, b: T.trib, f: scInveja, ref: null, cut: true },
    { a: T.trib, b: T.mem, f: scTribunal, ref: [[seg(46), 'Mateus 27:19']], cut: true },
    { a: T.mem, b: T.le, f: scSonho, ref: null, cut: true },
    { a: T.le, b: T.mat, f: scLe, ref: null, cut: true },
    { a: T.mat, b: T.ino, f: scMateus, ref: null, cut: true },
    { a: T.ino, b: T.conv, f: scInocente, ref: null, cut: true },
    { a: T.conv, b: T.qual, f: scConvencem, ref: [[seg(50), 'Mateus 27:20']], cut: true },
    { a: T.qual, b: T.barr, f: scQual, ref: [[seg(51), 'Mateus 27:21']], cut: true },
    { a: T.barr, b: T.que, f: cenaGrito(T.barr, T.que, 0.85, 1.18, 1.26, 0.2), ref: null, cut: true },
    { a: T.que, b: T.cruc, f: scQue, ref: [[seg(53), 'Mateus 27:22']], cut: true },
    { a: T.cruc, b: T.pq, f: cenaGrito(T.cruc, T.pq, 1, 1.42, 1.5, 0.45, { seed: 14, cy: 600, treme: 13 }), ref: null, cut: true },
    { a: T.pq, b: T.grit, f: scPorque, ref: [[seg(55), 'Mateus 27:23']], cut: true },
    { a: T.grit, b: T.fim, f: cenaGrito(T.grit, T.fim, 1, 1.6, 1.15, 0.6, { seed: 12, afasta: true, treme: 12, cy: 610 }), ref: null, cut: true },
  ];

  // ================================================================ sons (o instante vem da animação)
  const som = [
    [T.a0 + 0.3, 'marca', 0.5], [T.a0 + 0.3, 'tambor', 0.42],
    [T.festa, 'festa', 0.3, T.gov - T.festa + 0.6], [T.festa, 'multidao', 0.3, T.qual - T.festa],
    [T.gov, 'whoosh2', 0.3], [tPos - 0.2, 'pano', 0.3],
    [tB - 0.34, 'whoosh2', 0.55],
    [T.sac, 'whoosh2', 0.2],
    [tRec - 1.3, 'corrida', 0.42], [tRec + 0.3, 'pergaminho', 0.4],
    [T.mem, 'projetor', 0.3, T.le - T.mem], [T.mem, 'grilos', 0.3, T.le - T.mem], [tHoje - 0.1, 'coracao', 0.6],
    [T.le + 0.1, 'pergaminho', 0.3],
    [T.mat + 0.1, 'pergaminho', 0.45], [pw(48, 'conta', -0.2), 'pena', 0.32],
    [tPal - 0.6, 'riser', 0.32], [tIno - 0.05, 'ceu_abre', 0.38], [tIno, 'sino_grave', 0.3],
    [T.conv, 'multidao', 0.38, T.barr - T.conv],
    [T.barr, 'clamor', 0.62, 1.3], [T.barr + 0.05, 'tambor', 0.32],
    [T.cruc, 'clamor', 0.75, 1.0], [T.cruc + 0.05, 'tambor', 0.5],
    [T.grit, 'clamor', 0.85, T.fim - T.grit], [T.grit + 0.05, 'tambor', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: a pausa rápida, com a chamada do app (frases 57 a 60). De LIMITES[6] (at(57)) a LIMITES[7] (at(61)).
// Mesmo desenho da pausa aprovada no longo da tempestade (jesus-dormiu-na-tempestade/cenas/4.js).
// Planos: a última cena do bloco 6 congela com o sinal de pausa (sem o bloco 6, uma praça do Pretório com a multidão);
// a pessoa de hoje, na sala, tira o celular do bolso; o celular de perto, com o app montando o plano de leitura; o
// celular de lado e o símbolo de link ("o link tá na descrição", e no TikTok "na bio": o desenho serve para as duas);
// as sete marcas numa fila: 1, 2 e 3 acesas, 4 a 7 vazias pulsando; em "água", a 7ª ganha a bacia e brilha.
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  // a pessoa de hoje (a mesma da tempestade)
  const HOJE7 = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
  // A sala de dia: parede clara, janela com o céu, uma planta, o sofá. Chão a partir de y 820.
  function sala(t) {
    let s = rect(-600, -500, 3120, 1400, '#E8DCCB') + rect(-600, 820, 3120, 800, '#B98A62') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#9A6E4A" stroke-width="4" opacity="0.6"/>`;
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="#BFE0F8" ${stk(7)}/><line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>` + cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5);
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#C9744A" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25, 'jzGlowW');
    s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
    s += `<rect x="560" y="560" width="900" height="200" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="520" y="660" width="980" height="180" rx="36" fill="#6A8A9E" ${stk(7)}/>` +
      `<rect x="500" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="1400" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/>` + rect(560, 840, 30, 50, '#3A2A22', stk(4)) + rect(1430, 840, 30, 50, '#3A2A22', stk(4));
    return s;
  }
  // a tela do app: o peixe e o nome, "Seu plano" e os dias do plano marcando, um a um, a partir de t0
  function telaApp(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    const lg = E.out(prog(lt, 0, 0.4));
    g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Seu plano</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }

  // ---------------------------------------------------------------- 57. "Mas antes, uma pausa rápida."
  // A última cena do bloco 6 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo. Sem o bloco 6
  // (revisão só deste bloco), congela uma praça do Pretório com a multidão gritando, que é como o bloco 6 termina.
  function neutro(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, face: { look: [0, 0.5], wide: 0.3, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.4 }, armL: { to: [-150, -200], hand: 'open' }, armR: { to: [150, -200], hand: 'open' } }).tudo;
    s += multidao(t, { x0: -200, x1: 2120, y0: 1010, y1: 1240, fileiras: 2, n: 11, s0: 0.95, s1: 1.25, c: POVO, seed: 57, bracos: 0.9, pula: 10, olhar: 0, boca: () => 0.8 });
    return out(olhar(s, 960, 560, 1.05));
  }
  function scPausa(t) {
    const congela = typeof BLOCO_6 === 'undefined' ? null : BLOCO_6.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    // um empurrão lento no quadro parado, para a imagem não morrer
    const z = 1 + 0.035 * E.inOut(prog(t, T0, at(58)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 58. o celular e o app
  // Plano médio: na sala, a pessoa tira o celular do bolso e olha; corte para o celular de perto, com o plano montando.
  const T58 = wt(58, 'aplicativo') - 0.2;
  function scSofa(t) {
    const tira = E.inOut(prog(t, at(58), at(58) + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)]; // o celular fica na altura do peito, abaixo do queixo
    s += fig({ ...P, c: HOJE7, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, at(58), T58)), { vig: 0.9 });
  }
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE7.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE7.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE7.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T58 + 0.1));
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T58, at(59))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 59. "O link tá na descrição." (TikTok: "na bio.")
  // A mão com o celular vai para a esquerda e encolhe; à direita, o símbolo de link (dois elos) entra com um estalo e
  // pulsa. Sem seta: o mesmo desenho serve para a descrição do YouTube e para a bio do TikTok.
  function elos(op) {
    const elo = (rot) => `<g transform="rotate(${rot})"><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${OL}" stroke-width="58"/><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${C.b500}" stroke-width="34"/></g>`;
    return OP(op, `<g transform="rotate(-35)"><g transform="translate(-50 0)">${elo(0)}</g><g transform="translate(50 0) rotate(180)">${elo(0)}</g></g>`);
  }
  function scLink(t) {
    const t0 = at(59), vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 640, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T58 + 0.1));
    if (lk > 0.01) s += brilho(1370, 470, 380, 0.55 * clamp(lk)) + G(1370, 470, lk * pulsa, elos(clamp(lk * 2)));
    return out(cam(s, 960, 520, 1.05 - 0.04 * E.out(prog(t, t0, at(60)))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 60. "Agora faltam quatro tentativas. E a última é a da água."
  // As sete marcas numa fila, no fundo escuro e quente: 1, 2 e 3 entram acesas (já foram); 4 a 7 são círculos
  // tracejados que pulsam, um por um, em "quatro"; em "água", a 7ª ganha a bacia pequena, uma gota cai nela e ela
  // brilha. A câmera desce devagar até a fila.
  const T60 = { q: wt(60, 'quatro', -0.06), a: wt(60, 'água', -0.08) };
  const MY = 470, MK = 1.3, mx = (n) => 960 + (n - 4) * 220;
  const tAcende = (n) => at(60) + 0.15 + (n - 1) * 0.16;
  function fundoMarcas(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, MY, 1000, 0.24 + 0.04 * Math.sin(t * 2));
    return s + ciscos(t, -300, -300, 2500, 1600, 34, 21, '#F6D9A0');
  }
  function bacinha(t, k, brilha) {
    // a bacia de bronze bem pequena, dentro do círculo da 7ª, com a água azul e a gota caindo nela
    let g = brilho(0, 0, 150, 0.7 * brilha, 'jzGlowW') + `<circle r="56" fill="#2A3A5A" opacity="${r3(0.85 * k)}"/><circle r="56" fill="none" stroke="#AAD1FF" stroke-width="6" opacity="${r3(k)}"/>`;
    g += G(0, 8, 0.11 * EZ.over(clamp(k)), baciaGrande(t));
    const gq = prog(t, T60.a - 0.35, T60.a); // a gota cai do alto e toca a água em "água"
    if (gq > 0 && gq < 1) g += `<path d="M 0 ${f1(-120 + 118 * gq * gq - 12)} q -8 13 0 20 q 8 -7 0 -20 Z" fill="#AAD1FF" ${stk(3)}/>`;
    const an = prog(t, T60.a, T60.a + 0.6);
    if (an > 0 && an < 1) g += `<ellipse cx="0" cy="2" rx="${f1(10 + 40 * an)}" ry="${f1(3 + 9 * an)}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3(1 - an)}"/>`;
    return g;
  }
  function scMarcas(t) {
    let s = fundoMarcas(t);
    for (let n = 1; n <= 7; n++) {
      const x = mx(n);
      if (n <= 3) { const ta = tAcende(n), k = t < ta ? 0 : lerp(1.6, 1, EZ.snap(prog(t, ta, ta + 0.16))); s += marca(x, MY, n, k * MK, prog(t, ta + 0.05, ta + 0.5)); continue; }
      // os lugares vazios: pulsam em "quatro", um atrás do outro, e continuam respirando
      const tq = T60.q + (n - 4) * 0.12, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.18), resp = 0.75 + 0.25 * Math.sin(t * 4 + n);
      const r = 54 * MK * (1 + 0.16 * bate);
      s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(5 + 3 * bate)}" stroke-dasharray="12 10" opacity="${r3(Math.min(1, 0.5 * resp + 0.5 * bate))}"/>`;
      if (n === 7) { const k = prog(t, T60.a - 0.45, T60.a - 0.1), br = prog(t, T60.a, T60.a + 0.3) * (0.85 + 0.15 * Math.sin(t * 6)); if (k > 0) s += G(x, MY, MK * (1 + 0.12 * Math.max(0, 1 - Math.abs(t - T60.a - 0.05) / 0.25)), bacinha(t, k, br)); }
    }
    const p = E.inOut(prog(t, at(60), T1));
    const z = lerp(1.0, 1.08, p), cy = lerp(400, 500, p), cx = lerp(960, 990, prog(t, T60.a - 0.3, T1) * p);
    const [sx, sy] = tremor(t, T60.a + 0.02, 6, 0.3);
    return out(olhar(s, cx, cy, z, sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: at(58), f: scPausa, ref: null, cut: true },
    { a: at(58), b: T58, f: scSofa, ref: null, cut: true },
    { a: T58, b: at(59), f: scTela, ref: null, cut: true },
    { a: at(59), b: at(60), f: scLink, ref: null },
    { a: at(60), b: T1, f: scMarcas, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [at(58) + 0.1, 'pano', 0.35], [at(58) + 0.7, 'toque', 0.4],
    [T58, 'whoosh2', 0.35], [T58 + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T58 + 1.2 + i * 0.35, 'toque', 0.28]),
    [at(59) + 0.05, 'whoosh2', 0.3], [at(59) + 0.3, 'toque', 0.45],
    [at(60) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3].map((n) => [tAcende(n), 'marca', 0.36 + 0.04 * n]),
    ...[4, 5, 6, 7].map((n) => [T60.q + (n - 4) * 0.12 + 0.08, 'toque', 0.22]),
    [T60.a, 'gota', 0.6], [T60.a + 0.02, 'marca', 0.5],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 8
// Bloco 8: a 4ª tentativa, castigar e soltar (frases 61 a 70; Lucas 23:16; João 19:1-6; Mateus 27:27-30).
// Planos: o cartão da 4ª tentativa; Pilatos no estrado diz aos sacerdotes "eu o castigarei" e a câmera afasta para
// mostrar a cara deles; ele vira o rosto e, no pátio, só a sombra do soldado com o chicote (o açoite fora de quadro);
// as mãos do soldado trançando o ramo de espinhos; a coroa descendo na cabeça de Jesus; a capa de púrpura chegando;
// os soldados chegando perto e se curvando de deboche ("Salve, rei dos judeus!"); o tapa fora de quadro (um soldado
// rindo e a sombra do braço na parede); a porta escura do Pretório, Pilatos sai e Jesus atrás, de coroa e capa;
// Pilatos fala à praça apontando Jesus; o contracampo dos sacerdotes; "Eis o homem!" em plano aberto, parado e depois
// um empurrão lento; Pilatos esperançoso, que murcha em "não deu certo"; os sacerdotes e guardas começando a gritar e o
// grito "Crucifica-o!" com a multidão de braços para cima.
const BLOCO_8 = (() => {
  const T0 = LIMITES[7], T1 = LIMITES[8];
  const V = olhar;
  const SH_DEF = `<defs><filter id="pl8Sh" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.06  0 0 0 0 0.03  0 0 0 0 0.03  0 0 0 1 0"/><feGaussianBlur stdDeviation="3"/></filter></defs>`;
  const sombraFig = (inner, op = 0.5) => `${SH_DEF}<g filter="url(#pl8Sh)" opacity="${r3(op)}">${inner}</g>`;
  const riso = (t, seed = 0, k = 1) => k * (0.45 + 0.35 * Math.abs(Math.sin(t * 13 + seed)));
  const JC = { ...JESUS_PURPURA }; // Jesus de coroa e capa: face { espinhos: true } + a capa
  const calmo = (t, seed, o = {}) => ({ look: [0, 0.55], lid: 0.28, curve: 0, blink: piscar(t, seed), brow: [[-0.15, 0.1], [-0.15, 0.1]], espinhos: true, ...o });

  // o pátio de dentro do palácio (Mateus 27:27): muro de pedra escura, uma tocha na parede e o piso
  function patio(t, o = {}) {
    let s = muro(-800, -700, 2720, 1100, { base: o.base || '#6A5650', line: '#3E302C' }, 61, 104) + `<rect x="-800" y="-700" width="3520" height="1800" fill="#1A0E10" opacity="${r3(o.esc ?? 0.35)}"/>`;
    const tx = o.tx ?? 1500, fl = 1 + Math.sin(t * 17) * 0.06 + Math.sin(t * 7.3) * 0.05;
    s += brilho(tx, 320, 760 * fl, 0.5);
    s += `<rect x="${tx - 14}" y="330" width="28" height="120" rx="6" fill="#5A3A22" ${stk(5)}/><path d="M ${tx - 34} 330 L ${tx + 34} 330 L ${tx + 22} 300 L ${tx - 22} 300 Z" fill="#3A2A22" ${stk(5)}/>` +
      `<path d="M ${tx - 24} 300 C ${tx - 30} ${f1(260 - 30 * fl)} ${tx - 4} ${f1(240 - 40 * fl)} ${tx} ${f1(200 - 50 * fl)} C ${tx + 10} ${f1(240 - 30 * fl)} ${tx + 32} 262 ${tx + 24} 300 Z" fill="#FFB43C" ${stk(4)}/><path d="M ${tx - 10} 300 C ${tx - 12} 280 ${tx} 262 ${tx} ${f1(244 - 20 * fl)} C ${tx + 6} 266 ${tx + 14} 282 ${tx + 10} 300 Z" fill="#FFF2B0"/>`;
    s += rect(-800, 1100, 3520, 800, '#3A2C2A') + `<line x1="-800" y1="1100" x2="2720" y2="1100" ${stk(6)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 180}" y1="1100" x2="${960 + i * 420}" y2="1900" stroke="#2A1E1C" stroke-width="5"/>`;
    return s + ciscos(t, tx - 300, 0, 600, 500, 10, 8, '#FFD27A');
  }
  // braço que entra de fora do quadro (só o antebraço com a manga e a mão redonda, sem dedos): de (x0, y0) a (x1, y1)
  const antebraco = (x0, y0, x1, y1, w, c) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${f1(w + 14)}" stroke-linecap="round"/>` +
    `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${c.sleeve || c.robe}" stroke-width="${f1(w)}" stroke-linecap="round"/>` +
    `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="${f1(w * 0.62)}" fill="${c.skin}" ${stk(6)}/>`;
  // o ramo de espinhos, de perto: dois ramos trançados num anel visto de lado (rx × ry), desenhados até k (0 a 1)
  function ramo(t, k, rx, ry, rot = 0) {
    let g = '';
    const N = 64, n = Math.max(2, Math.round(N * clamp(k)));
    [0, 1].forEach((q) => {
      let d = '';
      for (let i = 0; i <= n; i++) { const a = (i / N) * 2 * PI + rot, w = Math.sin(i * 0.9 + q * PI) * 12; d += `${i ? 'L' : 'M'} ${f1(Math.cos(a) * (rx + w))} ${f1(Math.sin(a) * (ry + w * 0.5))} `; }
      g += `<path d="${d}" fill="none" stroke="${OL}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${q ? '#8A6440' : '#6A4A2C'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    for (let i = 2; i < n; i += 3) {
      const a = (i / N) * 2 * PI + rot, x = Math.cos(a) * rx, y = Math.sin(a) * ry, ox = Math.cos(a), oy = Math.sin(a) * (ry / rx) - 0.6 * (i % 2);
      const L = Math.hypot(ox, oy) || 1, ex = ox / L * 50, ey = oy / L * 50;
      g += `<path d="M ${f1(x - oy / L * 13)} ${f1(y + ox / L * 13)} L ${f1(x + ex)} ${f1(y + ey)} L ${f1(x + oy / L * 13)} ${f1(y - ox / L * 13)} Z" fill="#5E3F24" ${stk(4.5)}/>`;
    }
    return g;
  }

  // ---------------------------------------------------------------- 61. o cartão
  const scTentativa = (t) => tentativa(t, T0, 4, 'CASTIGAR|E SOLTAR');

  // ---------------------------------------------------------------- 62. "Eu o castigarei e depois o soltarei."
  // Pilatos no estrado, de perto, com a mão aberta para o lado dos sacerdotes; em "depois o soltarei" a câmera afasta e
  // mostra os sacerdotes na praça, de braços cruzados, desconfiados.
  const T62 = { eu: pw(62, 'eu'), dep: pw(62, 'depois') };
  function sacerdotesPraca(t, o = {}) {
    let s = '';
    const xs = o.xs || [1240, 1420, 1600, 1780];
    xs.forEach((x, i) => {
      const nega = o.nega ? Math.sin(t * 7 + i) * 4 * o.nega : 0;
      s += fig({ x, y: o.y || 1010, s: o.s || 0.78, c: SACERDOTE(i), t, flip: true, tilt: nega,
        face: { look: o.look || [0.55, -0.7], blink: piscar(t, i * 0.7 + 0.3), brow: [[0.55, 0.15], [0.55, 0.15]], curve: -0.35, mw: 22, open: o.boca ? o.boca(i) : 0, ...(o.face || {}) },
        armL: { to: [-18, -186], hand: 'fist', front: true }, armR: { to: [22, -192], hand: 'fist', front: true } }).tudo;
    });
    return s;
  }
  function scCastigar(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const fala = falaEntre(t, T62.eu, fim(62));
    const abre = E.inOut(prog(t, T62.eu - 0.1, T62.eu + 0.35)), solta = E.inOut(prog(t, T62.dep - 0.1, T62.dep + 0.4));
    // a mão aberta vai para o lado dos sacerdotes, na frente do corpo; em "soltarei", as duas mãos se abrem para fora
    const mR = kf2(t, [[at(62), [100, -150]], [T62.eu + 0.3, [238, -228], EZ.over], [T62.dep, [232, -224]], [T62.dep + 0.45, [242, -214]]]);
    const mL = kf2(t, [[T62.dep - 0.05, [-104, -140]], [T62.dep + 0.2, [-60, -200]], [T62.dep + 0.5, [-238, -214], EZ.over]]);
    s += fig({ x: 760, y: PRET.ESTRADO, s: 0.7, c: PILATOS, t, bob: Math.sin(t * 2.2) * 2, tilt: -3 + 4 * abre,
      face: { look: [0.75, 0.55], open: fala, blink: piscar(t, 0.4), brow: [[0.15, 0.25], [0.15, 0.25]], curve: -0.15, mw: 23 },
      armR: { to: mR, hand: 'open' }, armL: { to: mL, hand: 'open' } }).tudo;
    s += sacerdotesPraca(t);
    const z = lerp(1.62, 1.12, solta) + 0.04 * abre * (1 - solta), cx = lerp(800, 1040, solta), cy = lerp(420, 600, solta);
    return out(V(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 63. "E mandou açoitar Jesus."
  // Pilatos de perto vira o rosto e fecha os olhos; corte para o pátio: na parede, só a sombra do soldado com o braço
  // erguido e o chicote descendo (nenhuma vítima à vista: uma coluna escura na frente cobre o lado de onde ele bate).
  const T63 = { vira: pw(63, 'mandou'), corte: pw(63, 'jesus') - 0.3 };
  function scVira(t) {
    let s = `<g filter="url(#jzBlur7)">${pretorioFora(t, { hora: 'dia' })}</g><rect x="-800" y="-600" width="3520" height="2400" fill="#1A1014" opacity="0.18"/>`;
    const vira = E.inOut(prog(t, T63.vira - 0.05, T63.vira + 0.45));
    s += fig({ x: 980, y: 1330, s: 1.7, c: PILATOS, t, noShadow: true, tilt: -9 * vira, hx: -10 * vira,
      face: { look: [lerp(0.2, -0.95, vira), lerp(0.3, 0.55, vira)], lid: 0.55 * vira, blink: vira > 0.6 ? 0.85 : piscar(t, 0.4), brow: [[-0.55, 0.35], [-0.55, 0.35]], curve: -0.45, mw: 22 },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    const z = 1.0 + 0.06 * E.out(prog(t, at(63), T63.corte));
    return out(V(s, 960, 640, z), { vig: 1.3 });
  }
  // a sombra do soldado na parede: braço sobe com o chicote e desce em tA (o golpe sai do quadro à esquerda)
  function sombraChicote(t, tA, x, y, k) {
    const sobe = E.inOut(prog(t, tA - 0.65, tA - 0.12)), desce = EZ.snap(prog(t, tA - 0.08, tA + 0.08)), volta = E.inOut(prog(t, tA + 0.35, tA + 0.9));
    const alto = [-200, -450], baixo = [-215, -120];
    let mao = kf2(t, [[tA - 0.75, [-120, -150]], [tA - 0.45, [-190, -330]], [tA - 0.25, alto], [tA - 0.1, [-206, -440]]]);
    if (t > tA - 0.08) mao = [lerp(alto[0], baixo[0], desce), lerp(alto[1], baixo[1], desce)];
    if (t > tA + 0.35) mao = [lerp(baixo[0], -120, volta), lerp(baixo[1], -150, volta)];
    // o chicote: uma tira que segue a mão com atraso
    const ang = lerp(-PI * 0.62, PI * 0.95, desce) - 0.6 * volta, len = 330;
    const p1 = [mao[0] + Math.cos(ang) * len * 0.5, mao[1] + Math.sin(ang) * len * 0.5 - 40 * (1 - desce)], p2 = [mao[0] + Math.cos(ang + 0.3 * (1 - desce)) * len, mao[1] + Math.sin(ang + 0.3 * (1 - desce)) * len];
    const ch = `<path d="M ${f1(mao[0])} ${f1(mao[1])} Q ${f1(p1[0])} ${f1(p1[1])} ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="#000" stroke-width="12" stroke-linecap="round"/>`;
    const L = fig({ x: 0, y: 0, s: 1, c: SOLDADO(0), t, noShadow: true, lean: -6 * desce + 3 * sobe * (1 - desce), armR: { to: [130, -170], hand: 'fist' }, armL: { to: mao, hand: 'fist' } });
    return `<g transform="translate(${x} ${y}) skewX(-14) scale(${k * 1.12} ${k * 1.3})">${sombraFig(L.tudo + ch, 0.72)}</g>`;
  }
  function scSombra(t) {
    const tA = pw(63, 'jesus') + 0.12;
    let s = patio(t, { tx: 1640, esc: 0.42 });
    s += sombraChicote(t, tA, 1150, 1100, 0.95);
    // a coluna escura em primeiro plano, à esquerda: é onde o golpe cai, fora da vista
    s += `<rect x="180" y="-700" width="420" height="2600" fill="#120A0C" ${stk(8)}/><rect x="540" y="-700" width="60" height="2600" fill="#2A1A1C"/>`;
    const [sx, sy] = tremor(t, tA + 0.02, 18, 0.4), z = 1.05 + 0.08 * prog(t, T63.corte, at(64));
    const fl = prog(t, tA, tA + 0.03) * (1 - prog(t, tA + 0.03, tA + 0.25));
    return out(V(s, 1080, 620, z, sx, sy) + (fl > 0 ? `<rect width="${W}" height="${H}" fill="#FFF2E0" opacity="${r3(0.28 * fl)}"/>` : ''), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 64. a coroa e a capa
  // De perto: as mãos de um soldado trançam o ramo de espinhos (o anel vai se fechando); corte para Jesus em plano
  // médio, calmo, e a coroa descendo das mãos do soldado até a cabeça; corte para um plano mais aberto, e a capa de
  // púrpura chega aos ombros (um soldado põe a mão no ombro dele, de deboche).
  const T64 = { mao: pw(64, 'puseram') - 0.15, cab: pw(64, 'cabeça'), capa: pw(64, 'vestiram') - 0.2, pur: pw(64, 'púrpura') };
  function scTranca(t) {
    let s = patio(t, { tx: 1500, esc: 0.5 }) + `<rect x="-800" y="-700" width="3520" height="2600" fill="#000" opacity="0.25"/>`;
    const k = 0.25 + 0.75 * E.inOut(prog(t, at(64) + 0.1, T64.mao - 0.4));
    const gira = (t - at(64)) * 0.5;
    const c = SOLDADO(0);
    const tw = (sd) => Math.sin(t * 5 + (sd > 0 ? PI : 0)) * 16; // as mãos torcem o ramo, uma de cada vez
    s += G(960, 520, 1, ramo(t, k, 300, 96, -PI * 0.15 + gira * 0.3));
    s += antebraco(240, 1200, 680 + tw(-1), 540 + tw(-1) * 0.6, 92, c) + antebraco(1680, 1200, 1240 - tw(1), 520 + tw(1) * 0.6, 92, c);
    const z = 1.12 + 0.12 * prog(t, at(64), T64.mao), rot = Math.sin(t * 0.8) * 1.5;
    return out(`<g transform="rotate(${f1(rot)} 960 540)">${V(s, 960, 560, z)}</g>`, { vig: 1.5 });
  }
  const PJ = { x: 860, y: 1240, s: 1.3 };
  const cabecaJ = (P) => [P.x, P.y - 398 * P.s];
  function scCoroa(t) {
    let s = patio(t, { tx: 1450, esc: 0.42 });
    const [hx, hy] = cabecaJ(PJ), chega = E.inOut(prog(t, T64.mao + 0.05, T64.cab + 0.1)), assentou = t >= T64.cab + 0.1;
    s += fig({ ...PJ, c: JESUS, t, face: calmo(t, 1.3, { espinhos: assentou, look: [0.05, 0.7] }) }).tudo;
    if (!assentou) s += G(hx, hy + lerp(-200, 0, chega), PJ.s, coroaEspinhos());
    // as mãos do soldado descem com a coroa (vêm de cima, de fora do quadro) e soltam
    const solta = E.inOut(prog(t, T64.cab + 0.15, T64.cab + 0.7)), dy = lerp(-200, 0, chega) - 320 * solta;
    const yM = hy - 64 * PJ.s + dy, c = SOLDADO(1);
    s += antebraco(hx - 330, -400, hx - 140 * PJ.s, yM - 6, 74, c) + antebraco(hx + 340, -400, hx + 140 * PJ.s, yM - 6, 74, c);
    const z = 1.42 + 0.08 * E.inOut(prog(t, T64.mao, T64.capa)), [sx, sy] = tremor(t, T64.cab + 0.1, 5, 0.25);
    return out(V(s, 880, 770, z, sx, sy), { vig: 1.4 });
  }
  function scCapa(t) {
    let s = patio(t, { tx: 1560, esc: 0.4 });
    const P = { x: 980, y: 1180, s: 1.1 }, k = E.inOut(prog(t, T64.capa + 0.1, T64.pur + 0.25));
    const sh = [P.x - 84 * P.s, P.y - 292 * P.s];
    // o soldado do lado põe a mão no ombro dele (a mão dele vai na frente do peito para o lado de fora: ombro de Jesus)
    const S = { x: 560, y: 1180, s: 1.05 };
    const alvo = [(sh[0] - S.x) / S.s + 10, (sh[1] - S.y) / S.s - 8];
    const mS = kf2(t, [[T64.capa, [106, -140]], [T64.capa + 0.35, [150, -250]], [T64.capa + 0.75, alvo, EZ.over]]);
    s += fig({ ...S, c: SOLDADO(0), t, lean: 4, face: { look: [0.8, 0.1], eyes: 'feliz', smirk: 0.7, curve: 0.3, open: 0, brow: [[0.3, 0.3], [-0.2, 0.5]] }, armR: { to: mS, hand: 'open' }, armL: { to: [-104, -140] } }).tudo;
    // a capa: a mesma figura com e sem a capa; a capa aparece de cima para baixo, como se caísse nos ombros
    const id = 'pl8Cp' + (UID++), yR = lerp(P.y - 330 * P.s, P.y + 40, k);
    const face = calmo(t, 2.2, { look: [0.1, 0.65] });
    const L0 = fig({ ...P, c: JESUS, t, face }), L1 = fig({ ...P, c: JC, t, face, cloakWind: 0.08 * (1 - k) });
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + yR)}"/></clipPath>`;
    const aba = G(P.x, P.y, P.s, [-1, 1].map((sd) => `<path d="M ${sd * 100} -334 Q ${sd * 122} -250 ${sd * 84} -150 L ${sd * 52} -156 Q ${sd * 70} -250 ${sd * 40} -334 Z" fill="${JC.cloak}" ${stk(5.5)}/>`).join(''));
    s += clip + L1.sombra + L0.tras + `<g clip-path="url(#${id})">${L1.tras}</g>` + L1.pes + L1.corpo + `<g clip-path="url(#${id})">${aba}</g>` + L1.bracoL + L1.bracoR + L1.cabeca;
    const z = lerp(1.38, 1.18, E.inOut(prog(t, T64.capa, at(65)))), [sx, sy] = tremor(t, T64.capa + 0.15, 4, 0.3);
    return out(V(s, 860, 760, z, sx, sy), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 65. "Salve, rei dos judeus!" e os tapas
  // Os soldados chegam dos dois lados e se curvam de deboche, rindo, com a mão estendida para ele; Jesus no meio,
  // calmo. Em "batiam no rosto dele", corte seco para um soldado rindo de perto, e na parede atrás dele a sombra do braço
  // que bate (o tapa fica fora de quadro).
  const T65 = { salve: pw(65, 'salve'), judeus: fim(65) - 2.3, bat: pw(65, 'batiam') - 0.15, rosto: pw(65, 'rosto') + 0.05 };
  function scSalve(t) {
    let s = patio(t, { tx: 960, esc: 0.38 });
    const chega = E.out(prog(t, at(65), T65.salve - 0.2)), curva = EZ.over(prog(t, T65.salve - 0.15, T65.salve + 0.3)) * (1 - 0.6 * E.inOut(prog(t, T65.salve + 1.3, T65.salve + 1.8)));
    const anda = chega < 0.99 ? t * 10 : null, fala = falaEntre(t, T65.salve, T65.salve + 1.3);
    const solds = [[lerp(180, 500, chega), 0, false], [lerp(1760, 1420, chega), 2, true]];
    // um terceiro soldado ao fundo, rindo
    s += fig({ x: 1600, y: 1040, s: 0.82, c: SOLDADO(1), t, flip: true, face: { look: [0.4, 0.2], eyes: 'feliz', open: riso(t, 2), curve: 0.4, mw: 24 }, armL: { to: [-30, -190], hand: 'fist', front: true }, armR: { to: [36, -196], hand: 'fist', front: true }, bob: -Math.abs(Math.sin(t * 9)) * 6 }).tudo;
    s += fig({ x: 960, y: 1150, s: 1.08, c: JC, t, face: calmo(t, 0.9) }).tudo;
    solds.forEach(([x, i, fl]) => {
      // a mão estendida para ele, para fora do corpo (do lado dele); a outra no peito, fazendo a reverência
      const mF = kf2(t, [[T65.salve - 0.3, [110, -150]], [T65.salve + 0.1, [236, -222], EZ.over]]);
      s += fig({ x, y: 1150, s: 1.08, c: SOLDADO(i), t, flip: fl, walk: anda, lean: (fl ? -1 : 1) * 16 * curva, bob: 10 * curva,
        face: { look: [0.75, 0.25], eyes: 'feliz', open: Math.max(fala, riso(t, i, 0.7 * curva)), curve: 0.45, mw: 25, brow: [[-0.2, 0.5], [-0.2, 0.5]] },
        armR: { to: mF, hand: 'open' }, armL: { to: [-24, -224], hand: 'fist', front: true } }).tudo;
    });
    const z = lerp(1.0, 1.14, E.inOut(prog(t, T65.salve - 0.3, T65.salve + 0.5))) + 0.03 * prog(t, T65.salve + 0.5, T65.bat);
    return out(V(s, 960, 760, z), { vig: 1.3 });
  }
  function scTapa(t) {
    let s = patio(t, { tx: 520, esc: 0.45 });
    const tA = T65.rosto;
    // o tapa fica fora de quadro: só um risco rápido passando atrás dele, o tremor e o riso que aumenta
    const sw = prog(t, tA - 0.12, tA + 0.04);
    if (sw > 0 && sw < 1) s += `<g opacity="${r3(0.45 * Math.sin(PI * sw))}">` + [0, 1, 2].map((i) => `<rect x="${f1(lerp(1900, 700, sw) - i * 60)}" y="${380 + i * 46}" width="${420 - i * 80}" height="${10 - i * 2}" rx="5" fill="#FFF2E0"/>`).join('') + '</g>';
    // o soldado rindo de perto, olhando para fora do quadro, à direita
    const ri = riso(t, 1, 1) + 0.25 * prog(t, tA, tA + 0.2);
    s += fig({ x: 780, y: 1460, s: 1.9, c: SOLDADO(3), t, noShadow: true, tilt: 6 + Math.sin(t * 11) * 2, bob: -Math.abs(Math.sin(t * 9)) * 8,
      face: { look: [0.9, 0.1], eyes: 'feliz', open: clamp(ri), curve: 0.5, mw: 27, brow: [[0.25, 0.4], [0.25, 0.4]] },
      armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
    const [sx, sy] = tremor(t, tA, 22, 0.35), z = 1.0 + 0.05 * prog(t, T65.bat, at(66)) + 0.04 * EZ.snap(prog(t, tA, tA + 0.1)) * (1 - prog(t, tA + 0.1, tA + 0.6));
    return out(V(s, 960, 560, z, sx, sy), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 66. Pilatos leva Jesus para fora
  // A porta escura do Pretório: Pilatos sai andando para a esquerda; Jesus aparece atrás, saindo do escuro da porta.
  const PORTA_D = 'M 810 620 L 810 330 Q 810 250 960 250 Q 1110 250 1110 330 L 1110 620 Z';
  const T66 = { sai: at(66) + 0.15, jesus: pw(66, 'levou') - 0.2 };
  function jesusPorta(t, k, x = 990, o = {}) {
    // k: 0 dentro do escuro da porta, 1 na luz do estrado
    const id = 'pl8Pt' + (UID++), y = lerp(PRET.ESTRADO - 8, PRET.ESTRADO, k), s = lerp(0.56, 0.62, k);
    let g = fig({ x, y, s, c: JC, t, face: calmo(t, 1.1, o.face || {}), walk: o.walk }).tudo;
    if (k < 0.99) g += `<clipPath id="${id}"><path d="${PORTA_D}"/></clipPath><rect x="700" y="200" width="520" height="440" fill="#1E1412" opacity="${r3(0.92 * (1 - k))}" clip-path="url(#${id})"/>`;
    return g;
  }
  function scPorta(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const anda = E.inOut(prog(t, T66.sai, T66.sai + 1.8)), xP = lerp(960, 700, anda), kJ = E.inOut(prog(t, T66.jesus, T66.jesus + 1.4));
    // Pilatos sai primeiro (do escuro também)
    const kP = E.out(prog(t, at(66), T66.sai + 0.5));
    s += jesusPorta(t, kJ, 990, { walk: kJ > 0.05 && kJ < 0.95 ? t * 8 : null });
    const idP = 'pl8Pp' + (UID++);
    s += fig({ x: xP, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, walk: anda > 0.02 && anda < 0.98 ? t * 9 : null, face: { look: [-0.4, 0.4], blink: piscar(t, 0.4), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.3 } }).tudo;
    if (kP < 0.99) s += `<clipPath id="${idP}"><path d="${PORTA_D}"/></clipPath><rect x="700" y="200" width="520" height="440" fill="#1E1412" opacity="${r3(0.85 * (1 - kP))}" clip-path="url(#${idP})"/>`;
    const p = E.inOut(prog(t, at(66), at(67)));
    return out(V(s, lerp(960, 900, p), lerp(440, 470, p), lerp(1.55, 1.3, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 67. "Vejam, eu o estou trazendo a vocês..."
  // Pilatos fala à praça e aponta Jesus com o braço para fora do corpo; contracampo: os sacerdotes olhando para cima,
  // de cara fechada, um deles negando com a cabeça.
  const T67 = { para: pw(67, 'para') - 0.2, vejam: pw(67, 'vejam'), trazendo: pw(67, 'trazendo') };
  function scVejam(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const aponta = kf2(t, [[T67.vejam - 0.1, [100, -150]], [T67.vejam + 0.35, [246, -236], EZ.over], [T67.trazendo, [246, -236]], [T67.trazendo + 0.3, [240, -222]]]);
    s += jesusPorta(t, 1, 1000);
    s += fig({ x: 720, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, tilt: Math.sin(t * 3) * 1.5,
      face: { look: [0.15, 0.65], open: bocaDe(t, 67), blink: piscar(t, 0.4), brow: [[0.1, 0.35], [0.1, 0.35]], curve: -0.1 },
      armR: { to: aponta, hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    // a multidão de costas, embaixo (só as cabeças), para a câmera estar na praça
    s += multidao(t, { x0: 200, x1: 1720, y0: 1010, y1: 1090, fileiras: 2, n: 9, s0: 0.85, s1: 1.0, c: (i) => (i % 3 === 0 ? SACERDOTE(i % 4) : POVO(i)), seed: 67, sil: '#2A2024', silFileiras: 2 });
    const p = E.inOut(prog(t, at(67), T67.para));
    return out(V(s, lerp(820, 860, p), lerp(470, 480, p), lerp(1.32, 1.45, p)), { vig: 1.1 });
  }
  function fundoPraca(t, k = 0) {
    // o outro lado da praça (contracampo): céu, a cidade e o povo atrás
    let s = `<rect x="-800" y="-700" width="3520" height="1400" fill="url(#jzSkyDay)"/>` + cloud(((400 + t * 6) % 2900) - 400, 120, 0.8, '#FFFFFF', '#EBE3DA') + cidadeFora(false);
    s += rect(-800, 700, 3520, 1400, '#E0CDAE');
    if (k > 0) s += `<rect x="-800" y="-700" width="3520" height="2800" fill="#2A1A20" opacity="${r3(k)}"/>`;
    return s;
  }
  function scOlhamCima(t) {
    let s = fundoPraca(t);
    s += multidao(t, { x0: -300, x1: 2200, y0: 860, y1: 900, fileiras: 2, n: 14, s0: 0.55, s1: 0.65, c: POVO, seed: 68, olhar: 0 });
    s += sacerdotesPraca(t, { xs: [560, 860, 1160, 1460], y: 1300, s: 1.18, look: [0.2, -0.85], nega: 1, face: { curve: -0.5 } });
    const p = E.inOut(prog(t, T67.para, at(68)));
    return out(V(s, lerp(860, 1120, p), 640, lerp(1.08, 1.16, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 68. "Eis o homem!"
  // Plano aberto, de trás da multidão: o Pretório inteiro, Jesus no estrado de coroa e capa, Pilatos ao lado apontando.
  // A câmera fica parada um instante e, em "Eis o homem", empurra devagar. Ninguém se mexe.
  const T68 = pw(68, 'eis');
  function multidaoCostas(t, o = {}) {
    return multidao(t, { x0: -500, x1: 2420, y0: 960, y1: 1250, fileiras: 3, n: 15, s0: 0.62, s1: 1.15, c: (i) => (i % 4 === 1 ? SACERDOTE(i % 4) : POVO(i)), seed: 70, sil: '#24181C', silFileiras: o.sil ?? 2, ...o });
  }
  function scEis(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    s += jesusPorta(t, 1, 1000, { face: { look: [0, 0.35] } });
    const aponta = kf2(t, [[at(68), [150, -200]], [T68 - 0.1, [150, -200]], [T68 + 0.25, [250, -244], EZ.over]]);
    s += fig({ x: 760, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, face: { look: [0.1, 0.6], open: falaEntre(t, T68, fim(68)), blink: piscar(t, 0.4), brow: [[-0.1, 0.4], [-0.1, 0.4]] }, armR: { to: aponta, hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    s += multidaoCostas(t);
    const z = 1.0 + 0.12 * E.inOut(prog(t, T68, at(69) + 0.3));
    return out(V(s, 960, lerp(560, 500, prog(t, T68, at(69) + 0.3)), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 69-70. "O plano era castigar e soltar. Não deu certo."
  // Pilatos de perto, olhando a multidão com esperança (sobrancelhas para cima, quase um sorriso, as mãos abertas na
  // frente do peito); em "Não deu certo", empurrão rápido e o rosto murcha.
  const T70 = { nao: pw(70, 'não'), os: pw(70, 'os') - 0.2, cruc: pw(70, 'crucificao') - 0.15, cruc2: SEGS[70][4][SEGS[70][4].length - 1] };
  function scEsperanca(t) {
    let s = `<g filter="url(#jzBlur7)">${pretorioFora(t, { hora: 'dia' })}</g>`;
    const murcha = E.inOut(prog(t, T70.nao, T70.nao + 0.5)), abre = E.inOut(prog(t, at(69) + 0.1, at(69) + 0.7));
    const mL = [lerp(-60, -86, abre) + 20 * murcha, lerp(-170, -224, abre) + 50 * murcha], mR = [lerp(66, 92, abre) - 20 * murcha, lerp(-170, -228, abre) + 50 * murcha];
    s += fig({ x: 900, y: 1250, s: 1.7, c: PILATOS, t, noShadow: true, tilt: 3 - 5 * murcha, bob: Math.sin(t * 2) * 3,
      face: { look: [0.55, 0.45], blink: piscar(t, 0.9), brow: [[lerp(-0.35, -0.75, murcha), lerp(0.75, 0.5, murcha)], [lerp(-0.35, -0.75, murcha), lerp(0.75, 0.5, murcha)]], curve: lerp(0.28, -0.55, murcha), mw: 24, wide: 0.25 * murcha },
      armL: { to: mL, hand: 'open', front: true }, armR: { to: mR, hand: 'open', front: true } }).tudo;
    const soco = t < T70.nao ? 0 : 0.12 * EZ.snap(prog(t, T70.nao, T70.nao + 0.14));
    const z = 1.0 + 0.06 * E.inOut(prog(t, at(69), T70.nao)) + soco;
    return out(V(s, 960, 620, z), { vig: 1.2 });
  }
  // os sacerdotes e dois guardas na praça, olhando para cima, começando a gritar; a câmera passa por eles
  function linhaGrito(t, k, o = {}) {
    let s = '';
    const quem = [[SOLDADO(0), 520], [SACERDOTE(0), 790], [SACERDOTE(1), 1060], [SACERDOTE(2), 1330], [SOLDADO(1), 1600]];
    quem.forEach(([c, x], i) => {
      const fl = x > 960, b = clamp(k * 1.2 - i * 0.05), grita = o.grita ? o.grita(i) : 0;
      const punho = [lerp(40, 150, b), lerp(-180, -330, b)];
      s += fig({ x, y: o.y || 1120, s: o.s || 0.96, c, t, flip: fl, bob: -Math.abs(Math.sin(t * 8 + i)) * 10 * b, tilt: (fl ? -1 : 1) * 3 * b,
        face: { look: [fl ? 0.3 : -0.3, -0.8], blink: b > 0.5 ? 0 : piscar(t, i * 0.6), brow: [[0.8, 0.1], [0.8, 0.1]], open: Math.max(grita, 0.15 * b), mw: 24, wide: 0.2 * b, curve: -0.3 },
        armR: { to: punho, hand: 'fist' }, armL: { to: [-104, -150] } }).tudo;
    });
    return s;
  }
  function scGritam(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.16"/>`;
    s += multidaoCostas(t, { y0: 900, y1: 940, fileiras: 2, s0: 0.55, s1: 0.62, sil: 0, bracos: 0.25, olhar: 0 });
    const k = E.inOut(prog(t, pw(70, 'gritaram') - 0.4, T70.cruc));
    s += linhaGrito(t, k, { grita: (i) => (t > pw(70, 'gritaram') ? 0.3 + 0.3 * Math.abs(Math.sin(t * 10 + i)) : 0) });
    const p = E.inOut(prog(t, T70.os, T70.cruc));
    return out(V(s, lerp(700, 1260, p), 640, lerp(1.35, 1.45, p)), { vig: 1.2 });
  }
  function scCrucifica(t) {
    const g1 = T70.cruc + 0.15, g2 = T70.cruc2;
    const voz = Math.max(falaEntre(t, g1, g2 - 0.1), falaEntre(t, g2, fim(70)));
    let s = pretorioFora(t, { hora: 'meiodia' }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.24"/>`;
    s += multidao(t, { x0: -500, x1: 2420, y0: 900, y1: 1000, fileiras: 3, n: 16, s0: 0.6, s1: 0.8, c: POVO, seed: 71, bracos: (i, tt) => 0.7 + 0.3 * Math.sin(tt * 6 + i), pula: 14, olhar: 0, boca: (i, tt) => 0.5 + 0.4 * Math.abs(Math.sin(tt * 9 + i)) });
    s += raios(t, 960, 560, { r0: 520, n: 18, c: '#FFFFFF' }).replace(/<path /g, '<path opacity="0.35" ');
    // o sacerdote da frente, grande, gritando, com o punho para cima (do lado de fora do corpo)
    const punho = kf2(t, [[g1 - 0.2, [120, -200]], [g1 + 0.1, [172, -360], EZ.over], [g2 - 0.1, [160, -330]], [g2 + 0.1, [176, -370], EZ.over]]);
    s += fig({ x: 760, y: 1480, s: 1.75, c: SACERDOTE(0), t, noShadow: true, bob: -Math.abs(Math.sin(t * 9)) * 8, tilt: -4,
      face: { look: [0.35, -0.65], wide: 0.3, brow: [[0.85, 0.1], [0.85, 0.1]], open: Math.max(voz, 0.2), mw: 28, curve: -0.2 },
      armR: { to: punho, hand: 'fist' }, armL: { to: [-104, -150] } }).tudo;
    s += fig({ x: 1380, y: 1420, s: 1.45, c: SOLDADO(2), t, flip: true, noShadow: true, bob: -Math.abs(Math.sin(t * 8 + 1)) * 8,
      face: { look: [0.3, -0.7], brow: [[0.8, 0.1], [0.8, 0.1]], open: Math.max(voz * 0.9, 0.15), mw: 26 },
      armR: { to: kf2(t, [[g1 - 0.1, [110, -190]], [g1 + 0.2, [160, -340], EZ.over]]), hand: 'fist' }, armL: { to: [-104, -150] } }).tudo;
    const z = 1.0 + 0.08 * EZ.snap(prog(t, g1, g1 + 0.12)) + 0.1 * (t >= g2 ? EZ.snap(prog(t, g2, g2 + 0.12)) : 0) + 0.04 * prog(t, T70.cruc, T1);
    const sh = [tremor(t, g1, 16, 0.5), tremor(t, g2, 20, 0.5)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    return out(V(s, 1000, 600, z, sh[0], sh[1]), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: at(62), f: scTentativa, ref: null, cut: true },
    { a: at(62), b: at(63), f: scCastigar, ref: [[seg(62), 'Lucas 23:16']], cut: true },
    { a: at(63), b: T63.corte, f: scVira, ref: [[seg(63), 'João 19:1']], cut: true },
    { a: T63.corte, b: at(64), f: scSombra, ref: null, cut: true },
    { a: at(64), b: T64.mao, f: scTranca, ref: [[seg(64), 'João 19:2']], cut: true },
    { a: T64.mao, b: T64.capa, f: scCoroa, ref: null, cut: true },
    { a: T64.capa, b: at(65), f: scCapa, ref: null, cut: true },
    { a: at(65), b: T65.bat, f: scSalve, ref: [[seg(65), 'João 19:3']], cut: true },
    { a: T65.bat, b: at(66), f: scTapa, ref: null, cut: true },
    { a: at(66), b: at(67), f: scPorta, ref: [[seg(66), 'João 19:4-5']], cut: true },
    { a: at(67), b: T67.para, f: scVejam, ref: null, cut: true },
    { a: T67.para, b: at(68), f: scOlhamCima, ref: null, cut: true },
    { a: at(68), b: at(69), f: scEis, ref: [[seg(68), 'João 19:5']], cut: true },
    { a: at(69), b: T70.os, f: scEsperanca, ref: null, cut: true },
    { a: T70.os, b: T70.cruc, f: scGritam, ref: [[seg(70) + 1, 'João 19:6']], cut: true },
    { a: T70.cruc, b: T1, f: scCrucifica, ref: null, cut: true },
  ];
  const tA63 = pw(63, 'jesus') + 0.12;
  const som = [
    [T0 + 0.3, 'marca', 0.5], [T0 + 0.3, 'tambor', 0.45],
    [at(62), 'whoosh2', 0.3], [at(62), 'brisa', 0.25, at(63) - at(62)], [T62.dep, 'whoosh2', 0.22],
    [T63.vira, 'pano', 0.3], [T63.corte, 'tocha', 0.4, at(64) - T63.corte], [tA63 - 0.12, 'whoosh2', 0.3], [tA63, 'chicote_a', 0.7],
    [at(64), 'tocha', 0.35, T64.capa - at(64)], [at(64) + 0.3, 'folhas', 0.35], [at(64) + 1.3, 'folhas', 0.3],
    [T64.cab + 0.1, 'baque', 0.25], [T64.capa + 0.15, 'pano', 0.5],
    [at(65), 'passos_b', 0.4], [T65.salve - 0.1, 'whoosh2', 0.25], [T65.salve + 0.2, 'multidao', 0.18, 1.6],
    [T65.rosto, 'baque', 0.6], [T65.rosto - 0.08, 'whoosh2', 0.3],
    [at(66), 'porta', 0.35], [T66.sai + 0.1, 'passos_b', 0.4], [T66.jesus + 0.2, 'passos_b', 0.3],
    [at(67), 'multidao', 0.22, at(69) - at(67)], [T67.para, 'whoosh2', 0.2],
    [T68, 'sino_grave', 0.32],
    [T70.nao, 'whoosh2', 0.3], [pw(70, 'gritaram') - 0.3, 'multidao', 0.4, T70.cruc - pw(70, 'gritaram') + 0.3],
    [T70.cruc, 'clamor', 0.6, T1 - T70.cruc], [T70.cruc + 0.15, 'tambor', 0.45], [T70.cruc2, 'tambor', 0.5],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 9
// Bloco 9: a 5ª tentativa, "levem vocês" (frases 71 a 80; João 19:6-11).
// Planos: o cartão da 5ª tentativa; Pilatos no estrado dispensando o caso com as mãos ("Levem-no vocês"); de trás dos
// sacerdotes, ele pequeno negando com a cabeça; um sacerdote se adianta, solene; ele fala da lei e os outros concordam;
// em "Filho de Deus", corte para Pilatos; o rosto dele com medo (suor, o coração, o fundo escurecendo); a sala de
// dentro, mais escura, Pilatos entra e pergunta "De onde você vem?"; Jesus em silêncio na luz da janela; Pilatos chega
// perto e fala de cima ("Não sabe que eu tenho autoridade?"); Jesus responde calmo e, em "de cima", a câmera sobe até a
// janela e a luz; Pilatos de perto; "Não tinha.": plano bem aberto, Pilatos pequeno no meio da sala grande.
const BLOCO_9 = (() => {
  const T0 = LIMITES[8], T1 = LIMITES[9];
  const V = olhar;
  const JC = JESUS_PURPURA; // Jesus de coroa e capa
  const calmo = (t, seed, o = {}) => ({ look: [0, 0.45], lid: 0.25, curve: 0, blink: piscar(t, seed), brow: [[-0.15, 0.1], [-0.15, 0.1]], espinhos: true, ...o });
  const somaTremor = (...l) => l.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);

  // ---------------------------------------------------------------- 71. o cartão e "Levem-no vocês"
  const T71 = { levem: pw(71, 'levemno'), corte: pw(71, 'levemno') - 0.3, cruc: pw(71, 'crucifiquemno'), quanto: pw(71, 'quanto') - 0.2, nao: pw(71, 'não') };
  const scTentativa = (t) => tentativa(t, T0, 5, 'LEVEM VOCÊS');
  // Pilatos no estrado, de perto: junta as mãos na frente do peito e as joga para fora e para baixo, dispensando o caso
  function scLevem(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.12"/>`;
    const L = [-44, -232], R = [48, -230], fora = [[-232, -196], [236, -192]];
    const mL = kf2(t, [[T71.corte, [-100, -150]], [T71.levem - 0.05, L], [T71.levem + 0.25, fora[0], EZ.over], [T71.cruc, fora[0]], [T71.cruc + 0.3, [-220, -170]]]);
    const mR = kf2(t, [[T71.corte, [104, -150]], [T71.levem - 0.02, R], [T71.levem + 0.28, fora[1], EZ.over], [T71.cruc, fora[1]], [T71.cruc + 0.3, [224, -166]]]);
    const vai = EZ.over(prog(t, T71.levem - 0.05, T71.levem + 0.3));
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.7, c: PILATOS, t, lean: 0, tilt: -3 * vai + Math.sin(t * 3) * 1.2, hy: -4 * vai,
      face: { look: [0.1, 0.6], open: falaEntre(t, T71.levem, fim(71)), blink: piscar(t, 0.4), brow: [[0.55, 0.15], [0.55, 0.15]], curve: -0.4, mw: 22 },
      armL: { to: mL, hand: 'open' }, armR: { to: mR, hand: 'open' } }).tudo;
    const soco = t < T71.levem ? 0 : 0.1 * EZ.snap(prog(t, T71.levem, T71.levem + 0.12)) * (1 - 0.5 * prog(t, T71.levem + 0.12, T71.levem + 0.8));
    const z = 1.6 + soco + 0.05 * prog(t, T71.corte, T71.quanto);
    return out(V(s, 960, 430, z), { vig: 1.1 });
  }
  // de trás dos sacerdotes (as cabeças grandes e escuras na frente): Pilatos lá no estrado nega com a cabeça
  function scQuanto(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true });
    const nega = Math.sin((t - T71.quanto) * 7) * 7 * clamp(prog(t, T71.nao - 0.1, T71.nao + 0.2)) * (1 - prog(t, fim(71) - 0.2, fim(71) + 0.3));
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.62, c: PILATOS, t, tilt: nega, hx: nega * 0.8,
      face: { look: [0, 0.65], open: falaEntre(t, T71.quanto + 0.2, fim(71)), blink: piscar(t, 0.4), brow: [[-0.2, 0.35], [-0.2, 0.35]], curve: -0.35 },
      armL: { to: [-150, -150], hand: 'open' }, armR: { to: [154, -146], hand: 'open' } }).tudo;
    // os sacerdotes de costas para a câmera, grandes e escuros, nos dois lados
    s += figP(330, 1120, 2.3, SACERDOTE(0), t, { sil: '#2A1E22' }) + figP(1620, 1140, 2.4, SACERDOTE(2), t, { flip: true, sil: '#2A1E22' });
    const p = E.inOut(prog(t, T71.quanto, at(72)));
    return out(V(s, lerp(900, 1000, p), 520, lerp(1.3, 1.4, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 72-73. o sacerdote se adianta e fala da lei
  const T73 = { filho: pw(73, 'filho') - 0.15 };
  function fundoSacerdotes(t, blur = true) {
    const s = pretorioFora(t, { hora: 'meiodia' }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.2"/>`;
    return blur ? `<g filter="url(#jzBlur7)">${s}</g>` : s;
  }
  function scAdianta(t) {
    let s = fundoSacerdotes(t);
    const vem = E.inOut(prog(t, at(72) + 0.1, at(72) + 1.6));
    // os outros, atrás, parados
    [[620, 0], [1320, 2], [1540, 3]].forEach(([x, i]) => { s += fig({ x, y: 1180, s: 1.0, c: SACERDOTE(i), t, flip: x > 960, face: { look: [x > 960 ? 0.3 : -0.3, 0.2], blink: piscar(t, i), brow: [[0.4, 0.15], [0.4, 0.15]], curve: -0.3 }, armL: { to: [-18, -186], hand: 'fist', front: true }, armR: { to: [22, -192], hand: 'fist', front: true } }).tudo; });
    // ele vem para a frente, devagar e solene
    s += fig({ x: lerp(1060, 940, vem), y: lerp(1220, 1430, vem), s: lerp(1.1, 1.55, vem), c: SACERDOTE(1), t, walk: vem > 0.02 && vem < 0.97 ? t * 6 : null, lean: -1.5 * vem,
      face: { look: [0, 0.15], lid: 0.35, blink: piscar(t, 0.8), brow: [[0.45, 0.05], [0.45, 0.05]], curve: -0.25, mw: 22 },
      armL: { to: [-30, -196], hand: 'fist', front: true }, armR: { to: [34, -200], hand: 'fist', front: true } }).tudo;
    const z = 1.0 + 0.12 * E.inOut(prog(t, at(72), at(73)));
    return out(V(s, 960, 640, z), { vig: 1.25 });
  }
  function scLei(t) {
    let s = fundoSacerdotes(t);
    // os outros concordam com a cabeça
    [[560, 0], [1360, 2], [1600, 3]].forEach(([x, i]) => {
      const sim = Math.max(0, Math.sin((t - at(73)) * 5 + i)) * 5 * clamp(prog(t, pw(73, 'lei') - 0.2, pw(73, 'lei') + 0.3));
      s += fig({ x, y: 1240, s: 1.08, c: SACERDOTE(i), t, flip: x > 960, hy: sim, tilt: (x > 960 ? -1 : 1) * 2, face: { look: [x > 960 ? 0.5 : -0.5, 0.3], blink: piscar(t, i * 0.7), brow: [[0.45, 0.15], [0.45, 0.15]], curve: -0.35 }, armL: { to: [-18, -186], hand: 'fist', front: true }, armR: { to: [22, -192], hand: 'fist', front: true } }).tudo;
    });
    // ele fala, com a mão aberta para fora e para cima em "lei" (a lei de vocês) e o punho em "morrer"
    const mR = kf2(t, [[at(73), [34, -200]], [pw(73, 'lei') - 0.1, [150, -240], EZ.over], [pw(73, 'deve'), [150, -240]], [pw(73, 'morrer'), [130, -200], EZ.snap], [pw(73, 'porque'), [128, -206]]]);
    s += fig({ x: 940, y: 1440, s: 1.55, c: SACERDOTE(1), t, tilt: Math.sin(t * 2.4) * 1.5,
      face: { look: [0.05, 0.1], lid: 0.2, open: bocaDe(t, 73), blink: piscar(t, 0.8), brow: [[0.6, 0.05], [0.6, 0.05]], curve: -0.3, mw: 22 },
      armL: { to: [-30, -196], hand: 'fist', front: true }, armR: { to: mR, hand: mR[1] < -225 ? 'open' : 'fist' } }).tudo;
    const z = 1.12 + 0.12 * E.inOut(prog(t, at(73), T73.filho));
    return out(V(s, 960, 660, z), { vig: 1.25 });
  }
  // "Filho de Deus": corte para Pilatos no estrado; os olhos se arregalam
  function scOuviu(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A1A20" opacity="0.15"/>`;
    const k = E.out(prog(t, T73.filho + 0.25, T73.filho + 0.7));
    s += fig({ x: 960, y: PRET.ESTRADO, s: 0.7, c: PILATOS, t, hy: 3 * k,
      face: { look: [0, 0.55], wide: 0.5 * k, blink: k > 0.2 ? 0 : piscar(t, 0.4), brow: [[-0.6 * k, 0.3 + 0.5 * k], [-0.6 * k, 0.3 + 0.5 * k]], curve: -0.4, mw: lerp(24, 18, k) },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    const z = 1.5 + 0.18 * EZ.snap(prog(t, T73.filho + 0.2, T73.filho + 0.4));
    return out(V(s, 960, 400, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 74. "Pilatos ficou ainda mais amedrontado."
  // O rosto dele de perto, olhos arregalados, suor; o coração bate (a câmera pulsa junto), o fundo escurece e a câmera
  // aproxima.
  const BATE = [at(74) + 0.15, at(74) + 1.25, at(74) + 2.3, at(74) + 3.25];
  function scMedo(t) {
    const esc = E.inOut(prog(t, at(74), at(75)));
    let s = `<g filter="url(#jzBlur7)">${pretorioFora(t, { hora: 'meiodia' })}</g><rect x="-800" y="-600" width="3520" height="2400" fill="#140C12" opacity="${r3(0.2 + 0.55 * esc)}"/>`;
    s += brilho(960, 520, 700, 0.18);
    const pulso = BATE.reduce((a, b) => a + (t >= b ? Math.max(0, 1 - (t - b) / 0.25) : 0), 0);
    s += fig({ x: 960, y: 1330, s: 1.85, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 2.5) * 2, tilt: Math.sin(t * 1.3) * 2,
      face: { look: [Math.sin(t * 1.7) * 0.5, 0.15], wide: 0.6, blink: 0, sweat: true, brow: [[-0.8, 0.7], [-0.8, 0.7]], curve: -0.6, mw: 20, open: 0.08 },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    s += `<rect x="-800" y="-600" width="3520" height="2400" fill="#2A0A10" opacity="${r3(0.12 * pulso)}"/>`;
    const z = lerp(1.0, 1.26, esc) + 0.025 * pulso;
    return out(V(s, 960, 560, z), { vig: 1.3 + 0.6 * esc });
  }

  // ---------------------------------------------------------------- 75-78. dentro da sala, mais escura
  // salaJulgamento com o piso de pedra e mais colunas (para o plano aberto do fim), mais escura que no bloco 4
  function sala(t, esc = 0.32) {
    let s = salaJulgamento(t);
    s += rect(-800, 1000, 3520, 1000, '#5A463A') + `<line x1="-800" y1="1000" x2="2720" y2="1000" ${stk(6)}/>`;
    for (let i = -9; i <= 9; i++) s += `<line x1="${960 + i * 200}" y1="1000" x2="${960 + i * 470}" y2="2000" stroke="#46362C" stroke-width="5"/>`;
    [1220, 1600].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#46362C" stroke-width="5"/>`; });
    // a luz da janela no chão
    s += `<path d="M 1300 1000 L 1640 1000 L 1460 1500 L 760 1500 Z" fill="#FFF1CF" opacity="0.14"/>`;
    s += `<rect x="1990" y="-700" width="150" height="1700" fill="#C9B090" ${stk(7)}/><rect x="2084" y="-696" width="52" height="1692" fill="#000" opacity="0.14"/>`;
    s += `<rect x="-560" y="-700" width="150" height="1700" fill="#C9B090" ${stk(7)}/><rect x="-466" y="-696" width="52" height="1692" fill="#000" opacity="0.14"/>`;
    return s + `<rect x="-800" y="-700" width="3520" height="2700" fill="#140C12" opacity="${r3(esc)}"/>` + brilho(1530, 420, 420, 0.32, 'jzGlowW');
  }
  const PJ = { x: 1300, y: 1130, s: 1.0 };
  const T75 = { vem: pw(75, 'de') - 0.05 };
  function scDentro(t) {
    let s = sala(t);
    s += ciscos(t, 1100, 200, 500, 900, 14, 5);
    s += fig({ ...PJ, c: JC, t, flip: true, face: calmo(t, 1.2, { look: [0.4, 0.4] }) }).tudo;
    const anda = E.inOut(prog(t, at(75), at(75) + 1.9));
    const fala = falaEntre(t, T75.vem, fim(75));
    const mR = kf2(t, [[T75.vem - 0.2, [104, -150]], [T75.vem + 0.2, [236, -224], EZ.over]]);
    s += fig({ x: lerp(260, 760, anda), y: 1130, s: 1.0, c: PILATOS, t, walk: anda > 0.02 && anda < 0.98 ? t * 9 : null,
      face: { look: [0.85, 0.1], open: fala, blink: piscar(t, 0.4), brow: [[-0.35, 0.45], [-0.35, 0.45]], curve: -0.4, wide: 0.15 },
      armR: { to: mR, hand: 'open' }, armL: { to: [-104, -150] } }).tudo;
    const p = E.inOut(prog(t, at(75), at(76)));
    return out(V(s, lerp(920, 1040, p), lerp(720, 700, p), lerp(1.0, 1.18, p)), { vig: 1.35 });
  }
  // 76. Jesus em silêncio, na luz da janela; só o vento e a poeira; a câmera quase parada
  function scSilencio(t) {
    let s = sala(t, 0.38);
    s += `<path d="M 1384 220 L 1676 220 L 1500 1500 L 900 1500 Z" fill="url(#jzBeam)" opacity="0.5"/>`;
    s += fig({ x: 1240, y: 1300, s: 1.35, c: JC, t, flip: true, bob: Math.sin(t * 1.6) * 1.5, face: calmo(t, 0.6, { look: [0.3, 0.5] }) }).tudo;
    s += ciscos(t, 1000, 150, 650, 1000, 26, 9);
    const r = 1 + 0.008 * Math.sin((t - at(76)) * 1.4) + 0.015 * prog(t, at(76), at(77));
    return out(V(s, 1170, 920, 1.16 * r), { vig: 1.4 });
  }
  // 77. Pilatos chega perto; depois, de baixo para cima, ele fala de cima, a mão aberta na frente do peito
  const T77 = { nao: pw(77, 'não') - 0.15, lib: pw(77, 'libertálo'), cruc: pw(77, 'crucificálo') };
  function scChega(t) {
    let s = sala(t);
    s += fig({ x: 1330, y: 1180, s: 1.05, c: JC, t, flip: true, face: calmo(t, 0.6, { look: [0.5, 0.45] }) }).tudo;
    const anda = E.inOut(prog(t, at(77), at(77) + 1.5));
    s += fig({ x: lerp(640, 1000, anda), y: lerp(1180, 1210, anda), s: lerp(1.05, 1.12, anda), c: PILATOS, t, walk: anda > 0.02 && anda < 0.97 ? t * 8 : null, lean: 3 * anda,
      face: { look: [0.9, 0.2], open: bocaDe(t, 77), blink: piscar(t, 0.4), brow: [[0.6, 0.2], [0.6, 0.2]], curve: -0.35 },
      armR: { to: kf2(t, [[at(77) + 0.5, [104, -150]], [at(77) + 1.0, [60, -236]]]), hand: 'open', front: true }, armL: { to: [-104, -150] } }).tudo;
    const p = E.inOut(prog(t, at(77), T77.nao));
    return out(V(s, lerp(950, 1120, p), 760, lerp(1.1, 1.3, p)), { vig: 1.35 });
  }
  function scDeCima(t) {
    let s = sala(t, 0.36);
    // a câmera baixa: o teto, o estandarte e a coluna em cima; Pilatos enorme, olhando para baixo
    const lib = EZ.over(prog(t, T77.lib - 0.1, T77.lib + 0.25)), cru = EZ.over(prog(t, T77.cruc - 0.1, T77.cruc + 0.25));
    const mR = kf2(t, [[T77.nao, [48, -236]], [T77.lib - 0.1, [48, -236]], [T77.lib + 0.25, [252, -212], EZ.over], [T77.cruc - 0.1, [250, -214]], [T77.cruc + 0.35, [214, -150]]]);
    const mL = kf2(t, [[T77.cruc - 0.15, [-104, -150]], [T77.cruc + 0.25, [-252, -210], EZ.over]]);
    s += fig({ x: 960, y: 1330, s: 2.1, c: PILATOS, t, noShadow: true, tilt: Math.sin(t * 2) * 1.5 - 3,
      face: { look: [0, 0.85], open: falaEntre(t, T77.nao + 0.15, fim(77)), blink: piscar(t, 0.4), brow: [[0.7, 0.15], [0.7, 0.15]], curve: -0.3, lid: 0.25, mw: 24 },
      armR: { to: mR, hand: 'open', front: true }, armL: { to: mL, hand: 'open' } }).tudo;
    const z = 1.0 + 0.06 * E.inOut(prog(t, T77.nao, at(78))) + 0.03 * (lib + cru) * 0.5;
    return out(`<g transform="rotate(-3 960 540)">${V(s, 960, 680, z)}</g>`, { vig: 1.4 });
  }
  // 78. Jesus responde, calmo; em "de cima", a câmera sobe até a janela alta e a luz que entra
  const T78 = { fala: pw(78, 'não'), sobe: pw(78, 'dada') - 0.25, cima: pw(78, 'cima') };
  function scResponde(t) {
    const sobe = E.inOut(prog(t, T78.sobe, T78.cima + 0.5)), luz = E.inOut(prog(t, T78.cima - 0.2, T78.cima + 0.6));
    let s = sala(t, 0.34 * (1 - 0.5 * luz));
    s += `<path d="M 1384 220 L 1676 220 L 1500 1500 L 900 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.45 + 0.4 * luz)}"/>` + brilho(1530, 400, 520 + 200 * luz, 0.3 + 0.5 * luz, 'jzGlowW');
    s += fig({ x: 1140, y: 1320, s: 1.3, c: JC, t, flip: true, bob: Math.sin(t * 1.6) * 1.5, face: calmo(t, 0.7, { look: [lerp(0.6, 0.2, sobe), lerp(0.25, -0.4, sobe)], lid: 0.2, open: 0.45 * falaEntre(t, T78.fala, fim(78)) }) }).tudo;
    s += ciscos(t, 1050, 150, 650, 1000, 22, 11);
    const cx = lerp(1110, 1530, sobe), cy = lerp(960, 380, sobe), z = lerp(1.18, 1.3, sobe) + 0.03 * prog(t, at(78), T78.sobe);
    return out(V(s, cx, cy, z) + `<rect width="${W}" height="${H}" fill="#FFF6DC" opacity="${r3(0.12 * luz * (1 - 0.5 * prog(t, T78.cima + 0.6, at(79))))}"/>`, { vig: 1.35 - 0.3 * luz });
  }

  // ---------------------------------------------------------------- 79-80. "O juiz achava que tinha a última palavra. Não tinha."
  function scJuiz(t) {
    let s = `<g filter="url(#jzBlur7)">${sala(t, 0.4)}</g>`;
    s += fig({ x: 900, y: 1320, s: 1.8, c: PILATOS, t, noShadow: true, tilt: 2 + Math.sin(t * 1.5) * 1.2, hy: -4,
      face: { look: [0.6, 0.1], lid: 0.3, blink: piscar(t, 1.1), brow: [[0.35, 0.15], [-0.1, 0.35]], curve: -0.1, smirk: 0.15, mw: 24 },
      armL: { to: [-100, -150] }, armR: { to: [104, -150] } }).tudo;
    // a luz da janela pega só um lado do rosto
    const idS = 'pl9Ld' + (UID++);
    s += `<linearGradient id="${idS}" x1="0" y1="0" x2="1" y2="0"><stop offset="0.2" stop-color="#0E080C" stop-opacity="0.4"/><stop offset="0.62" stop-color="#0E080C" stop-opacity="0"/></linearGradient><rect x="-800" y="-600" width="3520" height="2600" fill="url(#${idS})"/>`;
    const z = 1.0 + 0.08 * E.inOut(prog(t, at(79), at(80)));
    return out(V(s, 960, 560, z), { vig: 1.45 });
  }
  function scNaoTinha(t) {
    let s = sala(t, 0.4);
    s += `<path d="M 1384 220 L 1676 220 L 1500 1500 L 900 1500 Z" fill="url(#jzBeam)" opacity="0.3"/>`;
    s += fig({ x: 960, y: 1060, s: 0.42, c: PILATOS, t, face: { look: [0, 0.4], blink: piscar(t, 0.4), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 } }).tudo;
    const p = E.out(prog(t, at(80), T1 + 0.2));
    return out(V(s, 960, lerp(860, 640, p), lerp(1.55, 0.78, p)), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: T71.corte, f: scTentativa, ref: null, cut: true },
    { a: T71.corte, b: T71.quanto, f: scLevem, ref: [[T71.corte + 0.1, 'João 19:6']], cut: true },
    { a: T71.quanto, b: at(72), f: scQuanto, ref: null, cut: true },
    { a: at(72), b: at(73), f: scAdianta, ref: null, cut: true },
    { a: at(73), b: T73.filho, f: scLei, ref: [[seg(73), 'João 19:7']], cut: true },
    { a: T73.filho, b: at(74), f: scOuviu, ref: null, cut: true },
    { a: at(74), b: at(75), f: scMedo, ref: [[seg(74), 'João 19:8']], cut: true },
    { a: at(75), b: at(76), f: scDentro, ref: [[seg(75), 'João 19:9']], cut: true },
    { a: at(76), b: at(77), f: scSilencio, ref: null, cut: true },
    { a: at(77), b: T77.nao, f: scChega, ref: [[seg(77), 'João 19:10']], cut: true },
    { a: T77.nao, b: at(78), f: scDeCima, ref: null, cut: true },
    { a: at(78), b: at(79), f: scResponde, ref: [[seg(78), 'João 19:11']], cut: true },
    { a: at(79), b: at(80), f: scJuiz, ref: null, cut: true },
    { a: at(80), b: T1, f: scNaoTinha, ref: null, cut: true },
  ];
  const som = [
    [T0 + 0.3, 'marca', 0.5], [T0 + 0.3, 'tambor', 0.45],
    [T71.corte, 'whoosh2', 0.3], [T71.levem + 0.1, 'pano', 0.35], [T71.quanto, 'multidao', 0.2, at(72) - T71.quanto],
    [at(72) + 0.1, 'passos_b', 0.35],
    [T73.filho + 0.2, 'sino_grave', 0.4],
    ...BATE.map((b, i) => [b, 'coracao', 0.5 + 0.03 * i]),
    [at(75), 'porta', 0.3], [at(75) + 0.15, 'passos_b', 0.4],
    [at(76), 'vento_a', 0.28, at(77) - at(76)],
    [at(77), 'passos_b', 0.4], [T77.nao, 'whoosh2', 0.25],
    [T78.sobe, 'ceu_abre', 0.28],
    [at(79), 'whoosh2', 0.18],
    [at(80), 'sino_grave', 0.45], [at(80), 'whoosh2', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 10
// Bloco 10: 6ª tentativa, César (frases 81 a 86; João 19:12-15). Planos: o cartão da 6ª tentativa; Pilatos andando de
// um lado para o outro no estrado; um sacerdote se adianta na praça, com meio sorriso; ele fala ("não és amigo de
// César") e o contracampo de Pilatos com o estandarte romano batendo atrás; a virada, de baixo, com os braços da praça
// apontando para Pilatos sozinho no estrado; Jesus trazido para fora; Pilatos senta na cadeira de juiz; a câmera desce
// pelo Pavimento de Pedra; "Devo crucificar o rei de vocês?"; os chefes dos sacerdotes em coro: "Não temos rei, senão César".
const BLOCO_10 = (() => {
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const desfoca = (svg, id = 'jzBlur3') => `<g filter="url(#${id})">${svg}</g>`;
  const gira = (svg, a, x = 960, y = 540) => `<g transform="rotate(${f1(a)} ${x} ${y})">${svg}</g>`;
  const T = {
    a: LIMITES[9], anda: sub(81, 2)[0] - 0.25, carta: at(82), fala: at(83), cesar: pw(83, 'não', -0.2), reu: at(84),
    traz: at(85), senta: sub(85, 1)[0] - 0.25, chao: sub(85, 2)[0] - 0.25, pergunta: sub(85, 3)[0] - 0.25, coro: at(86), b: LIMITES[10],
  };
  const tCesar = pw(83, 'césar'), tNao = pw(86, 'não'), tCesar2 = pw(86, 'césar'), tDevo = pw(85, 'devo');

  // ---------------------------------------------------------------- peças deste bloco
  // o estandarte romano (vexilo): mastro com a ponta dourada, a travessa e o pano vinho com franja, que balança com o
  // vento (v de 0 a 1). Pés do mastro em (x, y); h = altura do mastro.
  function estandarte(x, y, h, t, v = 0.3) {
    const top = y - h, w = 150, ph = 210, bal = Math.sin(t * 2.3) * (4 + 10 * v) + Math.sin(t * 5.7) * 5 * v;
    let s = `<line x1="${x}" y1="${y}" x2="${x}" y2="${top}" ${stk(14)}/><line x1="${x}" y1="${y}" x2="${x}" y2="${top}" stroke="#7A5A3A" stroke-width="7"/>`;
    s += `<path d="M ${x - 14} ${top} L ${x} ${top - 50} L ${x + 14} ${top} Z" fill="url(#jzGold)" ${stk(4)}/>`;
    s += `<rect x="${x - w / 2 - 14}" y="${top + 34}" width="${w + 28}" height="14" rx="7" fill="url(#jzGold)" ${stk(4.5)}/>`;
    const y0 = top + 48, sx = bal, k = (u) => Math.sin(t * 6.3 + u * 4) * 7 * v;
    s += `<g transform="rotate(${f1(bal * 0.5)} ${x} ${y0})"><path d="M ${x - w / 2} ${y0} L ${x + w / 2} ${y0} L ${f1(x + w / 2 + sx * 0.6 + k(0))} ${f1(y0 + ph)} Q ${f1(x + sx * 0.8)} ${f1(y0 + ph - 26 + k(1))} ${f1(x - w / 2 + sx * 0.6 + k(2))} ${f1(y0 + ph)} Z" fill="#8E2F45" ${stk(5.5)}/>`;
    s += `<path d="M ${x - w / 2 + 16} ${y0 + 34} L ${x + w / 2 - 16} ${y0 + 34}" stroke="#E4B750" stroke-width="10" stroke-linecap="round"/><circle cx="${f1(x + sx * 0.3)}" cy="${y0 + 104}" r="30" fill="none" stroke="#E4B750" stroke-width="8"/>`;
    for (let i = 0; i < 7; i++) { const u = i / 6, fx = lerp(x - w / 2 + sx * 0.6 + k(2), x + w / 2 + sx * 0.6 + k(0), u), fy = y0 + ph - 13 * Math.sin(PI * u) + 6; s += `<line x1="${f1(fx)}" y1="${f1(fy - 8)}" x2="${f1(fx + sx * 0.1)}" y2="${f1(fy + 14)}" stroke="#E4B750" stroke-width="6" stroke-linecap="round"/>`; }
    return s + '</g>';
  }
  // braço de quem acusa, entrando de fora do quadro: a manga de (ox, oy) até a mão em (hx, hy); sem dedos
  function bracoP(ox, oy, hx, hy, c, w = 70) {
    const a = Math.atan2(hy - oy, hx - ox), dx = Math.cos(a), dy = Math.sin(a);
    let g = `<line x1="${f1(ox)}" y1="${f1(oy)}" x2="${f1(hx - dx * 20)}" y2="${f1(hy - dy * 20)}" stroke="${OL}" stroke-width="${w + 14}" stroke-linecap="round"/>`;
    g += `<line x1="${f1(ox)}" y1="${f1(oy)}" x2="${f1(hx - dx * 20)}" y2="${f1(hy - dy * 20)}" stroke="${c.robe}" stroke-width="${w}" stroke-linecap="round"/>`;
    g += `<line x1="${f1(ox - dy * w * 0.25)}" y1="${f1(oy + dx * w * 0.25)}" x2="${f1(hx - dx * 60 - dy * w * 0.25)}" y2="${f1(hy - dy * 60 + dx * w * 0.25)}" stroke="${shade(c.robe, 1.3)}" stroke-width="9" stroke-linecap="round" opacity="0.45"/>`;
    g += `<line x1="${f1(hx - dx * 40 - dy * w * 0.4)}" y1="${f1(hy - dy * 40 + dx * w * 0.4)}" x2="${f1(hx - dx * 40 + dy * w * 0.4)}" y2="${f1(hy - dy * 40 - dx * w * 0.4)}" stroke="${c.trim || c.sash || shade(c.robe, 0.7)}" stroke-width="12"/>`;
    g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(w * 0.48)}" fill="${c.skin}" ${stk(6)}/>`;
    return g;
  }
  // a praça vista do estrado (o lado de quem acusa): céu de meio-dia, a cidade ao fundo, as lajes e o povo atrás
  function pracaVista(t, o = {}) {
    const id = 'pl10c' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86BDEE"/><stop offset="0.6" stop-color="#C9E2F7"/><stop offset="1" stop-color="#EEF2F4"/></linearGradient><rect x="-800" y="-600" width="3520" height="1400" fill="url(#${id})"/>`;
    s += cloud(((420 + t * 6) % 2900) - 400, 150, 0.8, '#FFFFFF', '#E3E7EE') + cidadeFora(false);
    s += `<rect x="-800" y="672" width="3520" height="1100" fill="#E8D6B8"/><line x1="-800" y1="672" x2="2720" y2="672" ${stk(5)}/>`;
    for (let i = -12; i <= 12; i++) s += `<line x1="${960 + i * 140}" y1="672" x2="${960 + i * 520}" y2="1600" stroke="#C9B391" stroke-width="4"/>`;
    [720, 800, 920, 1100, 1360].forEach((y) => { s += `<line x1="-800" y1="${y}" x2="2720" y2="${y}" stroke="#C9B391" stroke-width="4"/>`; });
    s += multidao(t, { x0: -300, x1: 2220, y0: 770, y1: 900, fileiras: 3, n: 16, s0: 0.42, s1: 0.62, c: (i) => (i % 5 === 2 ? SACERDOTE(i) : POVO(i)), seed: 101,
      bracos: o.bracos || 0, pula: o.pula || 0, olhar: 0, boca: o.boca });
    return s;
  }
  // os quatro chefes dos sacerdotes na frente da praça (índices 0 a 3); o 0 é quem fala
  function sacerdotes(t, o = {}) {
    const P = o.pos || [[600, 1030, 0.95, 1], [1290, 1040, 0.95, 2], [1500, 1010, 0.88, 3]];
    let s = '';
    P.forEach(([x, y, k, i]) => {
      const boca = o.boca ? o.boca(i) : 0;
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, bob: Math.sin(t * 2 + i) * 2, flip: x > 960,
        face: { look: o.look || [0, -0.25], blink: piscar(t, i * 1.3), brow: o.brow || [[0.6, 0.1], [0.6, 0.1]], curve: o.curve ?? -0.2, mw: 24, open: boca, mouth: boca > 0.3 ? 'o' : null, ...(o.face || {}) },
        armL: o.armL ? o.armL(i) : { to: [-20, -172], hand: 'fist', front: true }, armR: o.armR ? o.armR(i) : { to: [22, -168], hand: 'fist', front: true } }).tudo;
    });
    return s;
  }
  // Pilatos de pé no estrado (Pretório por fora); devolve o desenho
  const pilatosDePe = (t, o) => fig({ x: o.x ?? 960, y: o.y ?? PRET.ESTRADO, s: o.s ?? 0.62, c: PILATOS, t, walk: o.walk, flip: o.flip, bob: o.bob || 0, tilt: o.tilt || 0, lean: o.lean || 0, face: o.face, armL: o.armL, armR: o.armR }).tudo;

  // ---------------------------------------------------------------- 1. o cartão
  const scCartao = (t) => tentativa(t, T.a, 6, 'PROCUROU|SOLTAR');

  // ---------------------------------------------------------------- 2. Pilatos andando no estrado (João 19:12)
  // vai até a coluna da direita, para, vira e volta; a câmera vai junto, um pouco atrás
  const X_ANDA = [[T.anda, 800], [T.anda + 1.9, 1130], [T.anda + 2.4, 1130], [T.anda + 4.3, 830], [T.b, 830]];
  function scAnda(t) {
    const x = kf(t, X_ANDA.map(([a, v]) => [a, v, E.sine]));
    const vai = t < T.anda + 1.9, volta = t > T.anda + 2.4 && t < T.anda + 4.3, andando = vai || volta;
    const dir = t < T.anda + 2.15 ? 1 : -1;
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true });
    const pensa = prog(t, T.anda + 1.8, T.anda + 2.2) * (1 - prog(t, T.anda + 2.4, T.anda + 2.8));
    s += pilatosDePe(t, { x, walk: andando ? (t - T.anda) * 8.6 : null, flip: dir < 0,
      face: { look: [lerp(0.65, 0.2, pensa), lerp(0.25, -0.5, pensa)], blink: piscar(t, 0.4), brow: [[-0.6, 0.45], [-0.6, 0.45]], curve: -0.4, mw: 24, sweat: false },
      armL: { to: [-58, -166], hand: 'fist', back: true }, armR: { to: [58, -166], hand: 'fist', back: true }, tilt: -4 * pensa, bob: 3 * pensa });
    const cx = lerp(960, x, 0.7), z = 1.62 + 0.08 * prog(t, T.anda, T.carta);
    return out(olhar(s, cx, 440, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 3. a carta mais forte: um sacerdote se adianta
  function scCarta(t) {
    let s = pracaVista(t);
    const p = E.inOut(prog(t, T.carta + 0.1, T.carta + 2.2)), andando = p > 0.02 && p < 0.98;
    s += sacerdotes(t, { look: [lerp(0, 0.4, p), -0.2], brow: [[0.5, 0.15], [0.5, 0.15]] });
    const x = lerp(760, 960, p), y = lerp(1060, 1130, p), k = lerp(1.0, 1.12, p);
    const sorri = E.inOut(prog(t, T.carta + 1.0, T.carta + 2.0));
    s += fig({ x, y, s: k, c: SACERDOTE(0), t, walk: andando ? (t - T.carta) * 5.2 : null,
      face: { look: [lerp(0.5, 0.05, p), -0.25], blink: piscar(t, 0.9), lid: 0.2 + 0.18 * sorri, smirk: 0.15 + 0.6 * sorri, curve: 0.1 * sorri, mw: 22, brow: [[0.45, 0.1], [lerp(0.4, -0.25, sorri), lerp(0.1, 0.55, sorri)]] },
      armL: { to: [-24, -176], hand: 'fist', front: true }, armR: { to: [26, -172], hand: 'fist', front: true } }).tudo;
    // câmera: aproxima devagar até o rosto dele
    const q = E.inOut(prog(t, T.carta, T.fala + 0.2));
    return out(olhar(s, lerp(930, 960, q), lerp(600, 700, q), zl(q, 1.0, 1.55)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 4. "Se deixares esse homem livre..." (João 19:12)
  function scFala(t) {
    let s = desfoca(pracaVista(t), 'jzBlur7');
    const voz = falaEntre(t, seg(83), fim(83)), tL = pw(83, 'livre');
    // a mão aberta sobe para o lado de fora em "livre" e volta para a frente do peito
    const mao = kf2(t, [[T.fala, [30, -172]], [tL - 0.35, [30, -172]], [tL - 0.1, [96, -212]], [tL + 0.18, [134, -262], EZ.over], [T.cesar + 0.2, [134, -262]]]);
    s += fig({ x: 960, y: 1130, s: 1.12, c: SACERDOTE(0), t, tilt: -3 + Math.sin(t * 3) * 1.5,
      face: { look: [0.05, -0.2], blink: piscar(t, 0.9), lid: 0.28, smirk: 0.5, curve: 0.05, mw: 24, open: voz, mouth: voz > 0.5 ? 'o' : null, brow: [[0.5, 0.1], [-0.2, 0.5]] },
      armL: { to: [-26, -176], hand: 'fist', front: true }, armR: { to: mao, hand: 'open', front: true } }).tudo;
    const q = E.inOut(prog(t, T.fala, T.cesar));
    return out(olhar(s, 975 + 10 * Math.sin(t * 0.9), lerp(690, 670, q), zl(q, 1.7, 1.95)), { vig: 1.2 });
  }
  // contracampo: Pilatos no estrado, o estandarte de Roma batendo atrás dele; em "César", o tranco
  function scCesar(t) {
    const vento = 0.35 + 0.65 * E.inOut(prog(t, T.cesar, tCesar + 0.2));
    let s = pretorioFora(t, { hora: 'meiodia', bandeiras: false });
    s += estandarte(1075, 620, 420, t, vento);
    const medo = E.inOut(prog(t, T.cesar + 0.2, tCesar + 0.1)), engole = prog(t, tCesar + 0.05, tCesar + 0.25) * (1 - prog(t, tCesar + 0.4, tCesar + 0.7));
    s += pilatosDePe(t, { x: 930, bob: -3 * engole, tilt: 2 - 3 * medo,
      face: { look: [lerp(-0.2, 0.3, medo), lerp(0.2, -0.1, medo)], blink: medo > 0.4 ? 0 : piscar(t, 0.4), wide: 0.2 + 0.5 * medo, sweat: medo > 0.5, curve: -0.5, mw: lerp(26, 20, medo), brow: [[-0.4 - 0.4 * medo, 0.35 + 0.35 * medo], [-0.4 - 0.4 * medo, 0.35 + 0.35 * medo]] },
      armL: { to: [-30, -186], hand: 'fist', front: true }, armR: { to: [32, -190], hand: 'fist', front: true } });
    const soco = t < tCesar ? 0 : 0.16 * EZ.snap(prog(t, tCesar, tCesar + 0.12)) * (1 - 0.4 * prog(t, tCesar + 0.12, tCesar + 0.8));
    const [sx, sy] = tremor(t, tCesar, 14, 0.4);
    return out(olhar(s, lerp(990, 960, prog(t, T.cesar, T.reu)), 430, 2.1 + 0.06 * prog(t, T.cesar, T.reu) + soco, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 5. a virada: quem estava em julgamento era Pilatos
  // de baixo, do meio da praça: Pilatos sozinho no estrado, pequeno, e os braços da praça subindo e apontando para ele
  function scReu(t) {
    let s = pretorioFora(t, { hora: 'meiodia', bandeiras: true });
    const q = E.inOut(prog(t, T.reu, T.traz)), sobe = (k) => EZ.over(prog(t, T.reu + 0.15 + k * 0.22, T.reu + 0.6 + k * 0.22));
    const olhaL = Math.sin((t - T.reu) * 2.2);
    s += pilatosDePe(t, { x: 960, tilt: olhaL * 3,
      face: { look: [olhaL * 0.8, 0.35], blink: 0, wide: 0.7, sweat: true, curve: -0.55, mw: 21, brow: [[-0.8, 0.6], [-0.8, 0.6]] },
      armL: { to: [-44, -214], hand: 'open', front: true }, armR: { to: [50, -210], hand: 'open', front: true } });
    s += tinta('#7C8CB0', 0.35) + brilho(960, 430, 260, 0.35, 'jzGlowW');
    let svg = olhar(s, 960, 470, zl(q, 1.2, 1.7));
    // a praça de perto da câmera (coordenadas do quadro): cabeças em silhueta e os braços apontando
    const alvo = [960, 540 + (500 - 470) * zl(q, 1.2, 1.7)];
    const bracos = [[-120, 1200, SACERDOTE(0), 0], [380, 1290, POVO(1), 2], [1560, 1290, SACERDOTE(2), 1], [2040, 1190, SACERDOTE(1), 3], [740, 1340, POVO(0), 4], [1200, 1350, SACERDOTE(3), 5]];
    let fr = '';
    bracos.forEach(([ox, oy, c, k]) => {
      const u = sobe(k), dd = Math.hypot(alvo[0] - ox, alvo[1] - oy), L = dd * lerp(0.3, 0.6 + (k % 2) * 0.06, u), a = Math.atan2(alvo[1] - oy, alvo[0] - ox), bal = Math.sin(t * 3 + k) * 0.03;
      fr += bracoP(ox, oy, ox + Math.cos(a + bal) * L, oy + Math.sin(a + bal) * L, c, 118);
    });
    [[90, 1290, 1.7], [480, 1330, 1.8], [1440, 1330, 1.8], [1840, 1290, 1.7], [960, 1420, 1.8]].forEach(([x, y, k], i) => { fr += figP(x, y + Math.sin(t * 4 + i) * 6, k, POVO(i), t, { sil: '#1A1216' }); });
    svg += fr;
    return out(gira(svg, lerp(-6, 3, q)), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 6. o Pavimento de Pedra (João 19:13-15)
  const CAD = PRET.CADEIRA, SEAT = CAD[1] - 150 * 0.62, PX = CAD[0] - 10 * 0.62;
  const SENTA = [T.senta + 0.25, T.senta + 0.95];
  // Jesus de coroa e capa de púrpura, com os pulsos amarrados (calmo, olhar baixo)
  const jesusRei = (t, o) => jesusPreso({ x: o.x, y: o.y ?? PRET.ESTRADO, s: o.s ?? 0.62, c: JESUS_PURPURA, t, walk: o.walk, bob: o.bob || 0,
    face: { espinhos: true, look: o.look || [0.1, 0.55], lid: 0.25, curve: 0, mw: 22, blink: piscar(t, 2.2), brow: [[-0.1, 0.1], [-0.1, 0.1]] } }).tudo;
  // Pilatos: de pé na frente da cadeira e sentando (k de 0 a 1)
  function pilatosCadeira(t, o = {}) {
    const k = E.inOut(prog(t, SENTA[0], SENTA[1]));
    const face = o.face || { look: [-0.4, 0.2], blink: piscar(t, 0.4), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.35, mw: 24 };
    const aL = o.armL || { to: [-60, -150], hand: 'open' }, aR = o.armR || { to: [64, -148], hand: 'open' };
    if (k <= 0.001) return pilatosDePe(t, { x: PX, y: CAD[1], face, armL: aL, armR: aR });
    const dip = Math.sin(PI * k) * 10;
    const L = sentado({ x: PX, y: SEAT + 93 * (1 - k) + dip * (1 - k), s: 0.62, k, c: PILATOS, t, lean: -4 * Math.sin(PI * k), face, armL: aL, armR: aR });
    return L.tudo;
  }
  function scTraz(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true, soldados: true });
    // Jesus sai da porta escura com um soldado; Pilatos, de lado, mostra com a mão aberta
    const p = E.out(prog(t, T.traz - 0.1, T.traz + 1.5)), anda = p < 0.97;
    const jx = lerp(960, 800, p), jy = lerp(600, 620, p), js = lerp(0.56, 0.62, p);
    s += fig({ x: jx + 140, y: jy - 4, s: js, c: SOLDADO(1), t, walk: anda ? t * 7 : null, flip: true, face: { blink: piscar(t, 3), look: [-0.5, 0.2] }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    s += jesusRei(t, { x: jx, y: jy, s: js, walk: anda ? t * 7 + 1 : null });
    const mostra = EZ.over(prog(t, T.traz + 0.5, T.traz + 0.95));
    s += pilatosDePe(t, { x: 1240, face: { look: [-0.7, 0.15], blink: piscar(t, 0.4), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.3, mw: 24 },
      armL: { to: kf2(t, [[T.traz + 0.45, [-60, -150]], [T.traz + 0.7, [-110, -200]], [T.traz + 0.95, [-178, -244]]]), hand: 'open' }, armR: { to: [62, -150], hand: 'open' } });
    const q = E.inOut(prog(t, T.traz, T.senta));
    return out(olhar(s, lerp(1000, 1030, q), lerp(430, 450, q), zl(q, 1.35, 1.6)), { vig: 1.1 });
  }
  function scSenta(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true });
    s += jesusRei(t, { x: 980 });
    s += pilatosCadeira(t, { face: { look: [-0.3, 0.5], blink: piscar(t, 0.4), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.3, mw: 24, lid: 0.15 } });
    const k = E.inOut(prog(t, SENTA[0], SENTA[1]));
    const q = E.inOut(prog(t, T.senta, T.chao));
    return out(olhar(s, lerp(1150, 1130, q), lerp(410, 450, k), zl(q, 2.0, 2.2)), { vig: 1.15 });
  }
  // a panorâmica desce do estrado pela escadaria até as lajes da praça; um brilho passa pelas pedras
  function scChao(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true });
    s += jesusRei(t, { x: 980 }) + pilatosCadeira(t, { face: { look: [-0.2, 0.6], blink: piscar(t, 0.4), brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.3, mw: 24 } });
    const q = E.inOut(prog(t, T.chao - 0.05, T.pergunta + 0.1)), sw = prog(t, T.chao + 0.3, T.pergunta + 0.1);
    // o brilho que corre pelas lajes (a câmera mostra o chão)
    const id = 'pl10l' + (UID++), bx = lerp(-200, 2100, sw);
    s += `<clipPath id="${id}"><rect x="-600" y="882" width="3120" height="700"/></clipPath><g clip-path="url(#${id})"><path d="M ${f1(bx - 160)} 880 L ${f1(bx + 40)} 880 L ${f1(bx + 300)} 1500 L ${f1(bx - 60)} 1500 Z" fill="#FFF8E6" opacity="0.45"/></g>`;
    return out(olhar(s, lerp(1080, 930, q), lerp(470, 1080, q), lerp(1.95, 1.45, q)), { vig: 1.15 });
  }
  function scPergunta(t) {
    let s = pretorioFora(t, { hora: 'meiodia', cadeira: true });
    s += jesusRei(t, { x: 980, look: [0.15, 0.45] });
    const voz = falaEntre(t, tDevo, fim(85)), tR = pw(85, 'rei');
    // a mão aberta vai para o lado de fora, mostrando Jesus, e sobe um pouco em "rei"
    const mao = kf2(t, [[tDevo - 0.5, [-60, -150]], [tDevo - 0.25, [-112, -196]], [tDevo, [-176, -238], EZ.over], [tR - 0.1, [-176, -238]], [tR + 0.15, [-190, -256], EZ.over], [fim(85) + 0.2, [-190, -256]], [fim(85) + 0.6, [-170, -232]]]);
    const ironia = prog(t, tDevo, tDevo + 0.4);
    s += pilatosCadeira(t, { face: { look: [lerp(-0.6, 0.2, prog(t, tR, tR + 0.4)), lerp(0.2, 0.55, prog(t, tR, tR + 0.4))], blink: piscar(t, 0.4), lid: 0.2 * ironia, open: voz, mouth: voz > 0.5 ? 'o' : null, curve: -0.25, mw: 24, brow: [[0.2, 0.45], [-0.3, 0.4]] },
      armL: { to: mao, hand: 'open' }, armR: { to: [64, -148], hand: 'open' } });
    const q = E.inOut(prog(t, T.pergunta, T.coro));
    return out(olhar(s, lerp(1080, 1140, q), lerp(430, 400, q), zl(q, 1.75, 2.15)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 7. "Não temos rei, senão César" (João 19:15)
  function scCoro(t) {
    const grita = (i) => (i === 9 ? 0 : 1) * falaEntre(t, tNao - 0.05, fim(86)) * (0.75 + 0.25 * Math.sin(i * 1.7));
    let s = pracaVista(t, { bracos: (i, tt) => (tt > tNao ? 0.55 + 0.35 * Math.sin(tt * 6 + i) : 0.1), pula: t > tNao ? 8 : 0, boca: (i, tt) => (tt > tNao ? 0.3 + 0.5 * Math.abs(Math.sin(tt * 7 + i)) : 0) });
    const punho = EZ.over(prog(t, tNao - 0.1, tNao + 0.25));
    const pos = [[520, 1050, 1.0, 1], [800, 1110, 1.1, 0], [1110, 1110, 1.1, 2], [1400, 1060, 1.0, 3]];
    s += sacerdotes(t, { pos, boca: grita, look: [0, -0.45], curve: -0.4, brow: [[1.0, -0.1], [1.0, -0.1]], face: { wide: 0.25 },
      armL: (i) => (i === 0 || i === 3 ? { to: [lerp(-24, -96, punho), lerp(-176, -290, punho)], hand: 'fist', front: true } : { to: [-24, -176], hand: 'fist', front: true }),
      armR: (i) => (i === 2 ? { to: [lerp(26, 98, punho), lerp(-172, -292, punho)], hand: 'fist', front: true } : { to: [26, -172], hand: 'fist', front: true }) });
    const soco = t < tNao ? 0 : 0.14 * EZ.snap(prog(t, tNao, tNao + 0.14));
    const soco2 = t < tCesar2 ? 0 : 0.12 * EZ.snap(prog(t, tCesar2, tCesar2 + 0.12));
    const [ax, ay] = tremor(t, tNao, 10, 0.35), [bx, by] = tremor(t, tCesar2, 18, 0.5);
    const q = E.inOut(prog(t, T.coro, tNao));
    return out(olhar(s, 960, lerp(640, 660, q), lerp(1.08, 1.2, q) + soco + soco2 + 0.04 * prog(t, tCesar2, T.b), ax + bx, ay + by), { vig: 1.25 });
  }

  const cenas = [
    { a: T.a, b: T.anda, f: scCartao, ref: null, cut: true },
    { a: T.anda, b: T.carta, f: scAnda, ref: [[sub(81, 2)[0], 'João 19:12']], cut: true },
    { a: T.carta, b: T.fala, f: scCarta, ref: null, cut: true },
    { a: T.fala, b: T.cesar, f: scFala, ref: null, cut: true },
    { a: T.cesar, b: T.reu, f: scCesar, ref: null, cut: true },
    { a: T.reu, b: T.traz, f: scReu, ref: null, cut: true },
    { a: T.traz, b: T.senta, f: scTraz, ref: [[seg(85), 'João 19:13-15']], cut: true },
    { a: T.senta, b: T.chao, f: scSenta, ref: null, cut: true },
    { a: T.chao, b: T.pergunta, f: scChao, ref: null },
    { a: T.pergunta, b: T.coro, f: scPergunta, ref: null, cut: true },
    { a: T.coro, b: T.b, f: scCoro, ref: null, cut: true },
  ];
  const som = [
    [T.a + 0.3, 'marca', 0.5],
    [T.anda - 0.1, 'whoosh2', 0.3], [T.anda + 0.1, 'passos_b', 0.35, 1.8], [T.anda + 2.4, 'passos_b', 0.35, 1.9],
    [T.carta + 0.1, 'passos_b', 0.28, 2.1], [T.carta + 1.0, 'pano', 0.25],
    [pw(83, 'livre') - 0.1, 'pano', 0.25],
    [T.cesar + 0.2, 'vento_a', 0.3, T.reu - T.cesar], [tCesar, 'baque', 0.55], [tCesar + 0.15, 'coracao', 0.45],
    [T.reu - 0.1, 'whoosh2', 0.4], [T.reu + 0.1, 'multidao', 0.4, T.traz - T.reu], [T.reu + 0.2, 'coracao', 0.4], [T.reu + 1.4, 'coracao', 0.4],
    [T.traz, 'porta', 0.3], [T.traz + 0.1, 'passos_b', 0.35, 1.4],
    [SENTA[0] + 0.1, 'pano', 0.35], [SENTA[1] - 0.05, 'baque', 0.25],
    [T.chao, 'whoosh2', 0.25], [T.chao + 0.3, 'pedras', 0.2],
    [T.coro + 0.1, 'multidao', 0.35, tNao - T.coro], [tNao - 0.05, 'clamor', 0.6, T.b - tNao + 0.2], [tNao, 'baque', 0.45], [tCesar2, 'tambor', 0.55],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 11
// Bloco 11: 7ª tentativa, a água (frases 87 a 99; Mateus 27:24-26, Marcos 15:15, Deuteronômio 21:6-7). O clímax.
// Planos: o cartão da 7ª tentativa (a marca bate com o tambor); Pilatos de perto, olhando para baixo; a multidão em
// tumulto; o servo traz a água (visto de trás da multidão); as mãos na água, de perto, e a câmera abre para a multidão;
// "Estou inocente...": as mãos molhadas erguidas e, em "vocês", abertas para a praça; o recado com a palavra INOCENTE;
// a tela dividida (a mulher e o sonho com Jesus à esquerda, em sépia; Pilatos à direita) e a palavra passando de um lado
// para o outro; o rolo da Lei e, na memória, as autoridades lavando as mãos no ribeiro do vale; Pilatos sozinho na luz,
// com a cruz ao longe; o rolo de Marcos; Pilatos cede à multidão; Barrabás solto; o açoite fora de quadro (só a sombra
// do soldado na parede); Jesus levado para fora do quadro; as sete marcas acesas; as marcas racham e apagam uma a uma
// sobre Pilatos sozinho no estrado vazio, e a câmera se afasta em silêncio.
const BLOCO_11 = (() => {
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const desfoca = (svg, id = 'jzBlur3') => `<g filter="url(#${id})">${svg}</g>`;
  const T = {
    a: LIMITES[10], perto: at(88), tumulto: at(89), agua: at(90), lava: pw(90, 'lavou', -0.2), diz: at(91), recado: at(92), divide: at(93),
    lei: at(94), anciaos: sub(94, 2)[0] - 0.25, decisao: at(95), marcos: at(96), cede: pw(96, 'pilatos', -0.25), barrabas: at(97),
    acoite: pw(97, 'mandou', -0.2), leva: pw(97, 'e', -0.2), sete: at(98), nao: at(99), b: LIMITES[11],
  };
  const tEstou = pw(91, 'estou'), tInoc = pw(91, 'inocente'), tResp = pw(91, 'responsabilidade'), tVoces = pw(91, 'vocês');
  const tRecInoc = pw(92, 'inocente'), tPassa = sub(93, 2)[0] - 0.1, tDecl = pw(94, 'declaravam'), tCita = sub(94, 3)[0];
  const tDecisao = pw(95, 'decisão'), tQuis = pw(96, 'quis');
  const LASH = [pw(97, 'açoitar') + 0.05, pw(97, 'jesus') + 0.15];
  const T_MARCA7 = (n) => T.sete + 0.12 + (n - 1) * 0.14;               // "Sete tentativas": as marcas batem em fila
  const T_APAGA = (n) => lerp(pw(99, 'nenhuma') - 0.05, pw(99, 'não') - 0.05, (n - 1) / 6); // e apagam uma a uma

  // ---------------------------------------------------------------- peças deste bloco
  // Pilatos de pé no estrado, e Pilatos na bacia no estrado (escala do Pretório)
  const PB = { x: 930, y: PRET.ESTRADO, s: 0.62 };
  const pilatosDePe = (t, o) => fig({ x: o.x ?? 960, y: o.y ?? PRET.ESTRADO, s: o.s ?? 0.62, c: PILATOS, t, walk: o.walk, flip: o.flip, bob: o.bob || 0, tilt: o.tilt || 0, lean: o.lean || 0, hx: o.hx || 0, face: o.face, armL: o.armL, armR: o.armR, noShadow: o.noShadow }).tudo;
  // a praça de perto da câmera (coordenadas do quadro): cabeças em silhueta, de costas, e braços erguidos
  function frentePraca(t, o = {}) {
    let s = '';
    const br = o.bracos || 0, y0 = o.y ?? 1330, k = o.k ?? 1.7;
    [[90, 0], [480, 1], [870, 2], [1250, 3], [1640, 4], [2000, 5]].forEach(([x, i]) => {
      s += figP(x + Math.sin(t * 1.3 + i) * 8, y0 + (i % 2) * 40 - Math.abs(Math.sin(t * 5 + i)) * (o.pula || 0), k, POVO(i), t, { sil: o.cor || '#1A1216', bracos: typeof br === 'function' ? br(i) : br * (0.6 + 0.4 * Math.sin(t * 5 + i * 1.7)) });
    });
    return s;
  }
  // o jarro de barro (bico para a esquerda); rot em graus (positivo inclina o bico para baixo)
  const jarro = (x, y, s, rot) => G(x, y, s, `<path d="M -40 -50 Q -60 0 -30 52 L 30 52 Q 60 0 40 -50 Z" fill="#C98A52" ${stk(6)}/><path d="M -40 -50 L -70 -64 L -64 -40 Z" fill="#C98A52" ${stk(5)}/><ellipse cx="0" cy="-50" rx="42" ry="11" fill="#6A3A22" ${stk(5)}/><path d="M -28 -20 Q -36 10 -22 36" fill="none" stroke="#F0C08A" stroke-width="7" stroke-linecap="round" opacity="0.7"/><path d="M 40 -40 Q 74 -20 46 14" fill="none" ${stk(8)}/>`, -rot);
  // o recado (carta) com a palavra INOCENTE; g de 0 a 1: a palavra acesa
  function carta(g, ox = 0) {
    let s = `<rect x="-380" y="-220" width="760" height="440" rx="10" fill="#000" opacity="0.3" transform="translate(14 18)"/><rect x="-380" y="-220" width="760" height="440" rx="10" fill="#F6EBD0" ${stk(7)}/>`;
    s += `<rect x="-376" y="-216" width="752" height="432" fill="url(#jzShBody)" opacity="0.6"/>`;
    const lin = (y, w, op) => `<path d="M -300 ${y} l ${w} 0" stroke="#B8A27A" stroke-width="9" stroke-linecap="round" opacity="${r3(op)}"/>`;
    s += lin(-140, 560, 0.8 - 0.4 * g) + lin(-92, 470, 0.8 - 0.4 * g) + lin(100, 520, 0.8 - 0.4 * g) + lin(148, 380, 0.8 - 0.4 * g);
    const k = 1 + 0.16 * Math.sin(PI * clamp(g * 1.6)) + 0.06 * g;
    s += brilho(ox, 20, 460, 0.9 * g);
    s += `<g transform="translate(${ox} 46) scale(${r3(k)})"><text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="118" fill="${mix('#3A2A1C', '#FFC83A', g)}" stroke="${mix('#F6EBD0', '#3A1E10', g)}" stroke-width="${f1(2 + 12 * g)}" paint-order="stroke">INOCENTE</text></g>`;
    return s;
  }
  // a palavra solta (para a tela dividida)
  const palavra = (x, y, k, op = 1) => (op < 0.01 ? '' : `<g opacity="${r3(op)}">${brilho(x, y - 30, 300 * k, 0.6)}<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-family="Gasoek One" font-size="${f1(86 * k)}" fill="#FFC83A" stroke="#3A1E10" stroke-width="${f1(11 * k)}" paint-order="stroke">INOCENTE</text></g>`);
  // as autoridades da cidade (Deuteronômio 21:6): homens velhos de barba branca
  const ANCIAO = (i) => ({ ...POVO(i), beard: true, beardLen: [22, 18, 26][i % 3], hair: ['#D9D3C8', '#BFB8AE', '#E8E2D8'][i % 3], browCol: '#7A726A', robe: ['#7A5A48', '#5E6A52', '#8A6E50'][i % 3] });

  // ---------------------------------------------------------------- 1. o cartão
  const scCartao = (t) => tentativa(t, T.a, 7, 'A ÁGUA');

  // ---------------------------------------------------------------- 2. "Era pra soltar a si mesmo": Pilatos de perto
  function scPerto(t) {
    let s = olhar(desfoca(pretorioFora(t, { hora: 'meiodia' }), 'jzBlur7'), 960, 360, 2.3) + tinta('#6C7898', 0.35);
    const k = prog(t, T.perto, T.tumulto);
    s += brilho(960, 520, 640, 0.35, 'jzGlowW');
    s += fig({ x: 960, y: 1270, s: 1.72, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 1.6) * 3, tilt: 3,
      face: { look: [0.05, 0.95], lid: 0.42, blink: piscar(t, 1.1), curve: -0.5, mw: 22, sweat: true, brow: [[-0.75, 0.5], [-0.75, 0.5]] } }).tudo;
    return out(cam(s, 960, 560, lerp(1.0, 1.1, E.inOut(k))), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 3. o tumulto (Mateus 27:24)
  function scTumulto(t) {
    const tT = pw(89, 'tumulto'), sobe = prog(t, T.tumulto, tT + 0.3);
    const id = 'pl11c' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB4D8"/><stop offset="1" stop-color="#E6EAEC"/></linearGradient><rect x="-800" y="-600" width="3520" height="1400" fill="url(#${id})"/>`;
    s += cidadeFora(false) + `<rect x="-800" y="672" width="3520" height="1100" fill="#E0CDAE"/>`;
    s += multidao(t, { x0: -300, x1: 2220, y0: 700, y1: 1240, fileiras: 5, n: 11, s0: 0.5, s1: 1.25, seed: 211,
      c: (i) => ((i * 7) % 5 === 1 ? SACERDOTE(i) : POVO(i)), bracos: (i, tt) => clamp(0.25 + 0.75 * sobe) * (0.5 + 0.5 * Math.sin(tt * (5 + (i % 3)) + i)),
      pula: 6 + 14 * sobe, olhar: 0, boca: (i, tt) => (0.3 + 0.7 * sobe) * Math.abs(Math.sin(tt * 6 + i * 1.3)) });
    s += tinta('#9AA6C0', 0.25 * sobe);
    const [ax, ay] = tremor(t, tT, 16, 0.5), mao = Math.sin(t * 7.3) * 4 * sobe;
    const z = lerp(1.05, 1.22, E.inOut(prog(t, T.tumulto, T.agua))) + (t > tT ? 0.06 * EZ.snap(prog(t, tT, tT + 0.15)) : 0);
    return out(olhar(s, 960 + Math.sin(t * 0.8) * 20, 700, z, ax + mao, ay + mao * 0.6), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 4. "Mandou trazer água": de trás da multidão
  const SERVO = (t) => {
    const p = E.inOut(prog(t, T.agua + 0.05, T.agua + 0.85));
    return { x: lerp(1010, 1165, p), y: lerp(608, 620, p), anda: p > 0.02 && p < 0.98, despeja: E.inOut(prog(t, T.agua + 0.95, T.agua + 1.3)) };
  };
  function servoJarro(t, S, s = 0.62) {
    // a mão do servo segura o jarro na beira da bacia; o jarro inclina e a água cai na bacia
    const mao = kf2(t, [[T.agua, [40, -170]], [T.agua + 0.85, [90, -214]], [T.agua + 1.2, [190, -252]]]);
    let g = fig({ x: S.x, y: S.y, s, c: MENSAGEIRO, t, flip: true, walk: S.anda ? (t - T.agua) * 9 : null,
      face: { look: [0.6, 0.45], blink: piscar(t, 2.6), curve: 0, mw: 22 }, armR: { to: mao, hand: 'fist', front: true }, armL: { to: [-40, -160], hand: 'fist' } }).tudo;
    const hx = S.x - mao[0] * s, hy = S.y + mao[1] * s, rot = 70 * S.despeja;
    g += jarro(hx - 10 * s, hy + 6 * s, s * 0.8, rot);
    if (S.despeja > 0.5) {
      const bx = hx - 70 * s * 0.8, by = hy - 20 * s, tx = PB.x + (BCX - 30) * PB.s, ty = PB.y - 186 * PB.s, w = Math.sin(t * 30) * 2;
      g += `<path d="M ${f1(bx)} ${f1(by)} Q ${f1(bx - 18 + w)} ${f1((by + ty) / 2)} ${f1(tx)} ${f1(ty)}" fill="none" stroke="${OL}" stroke-width="${f1(15 * s)}" stroke-linecap="round"/><path d="M ${f1(bx)} ${f1(by)} Q ${f1(bx - 18 + w)} ${f1((by + ty) / 2)} ${f1(tx)} ${f1(ty)}" fill="none" stroke="#8CC4F2" stroke-width="${f1(8 * s)}" stroke-linecap="round"/>`;
    }
    return g;
  }
  function scAgua(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + tinta('#8C98B4', 0.18);
    const S = SERVO(t);
    s += pilatosBacia(t, PB, { maoL: [-56, -158], maoR: [66, -156], agito: 0.15 + 0.6 * S.despeja, pingam: 0,
      face: { look: [lerp(0.3, 0.7, S.despeja), lerp(-0.1, 0.5, S.despeja)], blink: piscar(t, 0.4), curve: -0.45, mw: 23, brow: [[-0.5, 0.4], [-0.5, 0.4]] }, tilt: 2, bob: Math.sin(t * 2) * 1.5 });
    s += servoJarro(t, S);
    const q = E.inOut(prog(t, T.agua, T.lava));
    let svg = olhar(s, lerp(960, 990, q), 470, zl(q, 1.35, 1.6));
    svg += frentePraca(t, { bracos: 0.35, pula: 6 });
    return out(svg, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 5. as mãos na água, diante da multidão
  const MAO_ABRE = { L: [-80, -240], R: [86, -236] };
  function pilatosNoEstrado(t, o) {
    return pilatosBacia(t, PB, o);
  }
  function scLava(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#8C98B4', 0.2);
    s += multidao(t, { x0: 200, x1: 1700, y0: 960, y1: 1110, fileiras: 2, n: 9, s0: 0.8, s1: 0.95, c: POVO, seed: 77, sil: '#2A2026', silFileiras: 2, bracos: 0.25, pula: 4, olhar: 0 });
    const ent = E.out(prog(t, T.lava - 0.05, T.lava + 0.3));
    const mL = lavaL(t, ent), mR = lavaR(t, ent);
    s += pilatosNoEstrado(t, { maoL: [lerp(-56, mL[0], ent), lerp(-158, mL[1], ent)], maoR: [lerp(66, mR[0], ent), lerp(-156, mR[1], ent)], agito: 0.3 + 0.7 * ent,
      face: { look: [0.1, 0.92], lid: 0.32, blink: piscar(t, 0.4), curve: -0.45, mw: 23, brow: [[-0.5, 0.4], [-0.5, 0.4]] }, tilt: 5, lean: 1.5, bob: Math.sin(t * 2.2) * 1.5 + Math.sin(t * 8.2) * 1.2 });
    // de perto nas mãos; depois a câmera abre e mostra a multidão embaixo
    const ab = E.inOut(prog(t, T.lava + 0.9, T.diz + 0.1));
    return out(olhar(s, lerp(945, 950, ab), lerp(502, 640, ab), zl(ab, 3.7, 1.55)), { vig: 1.2 });
  }
  // "Estou inocente do sangue deste homem; a responsabilidade é de vocês" (Mateus 27:24): o gesto do gancho
  function scDiz(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#8C98B4', 0.22);
    s += multidao(t, { x0: 200, x1: 1700, y0: 960, y1: 1110, fileiras: 2, n: 9, s0: 0.8, s1: 0.95, c: POVO, seed: 77, sil: '#2A2026', silFileiras: 2,
      bracos: t > tVoces ? 0.45 : 0.15, pula: t > tVoces ? 8 : 3, olhar: 0 });
    const t0 = T.diz + 0.1, bL = lavaL(t, 1), bR = lavaR(t, 1);
    const maoL = kf2(t, [[t0, bL], [t0 + 0.14, [bL[0], bL[1] + 9]], [t0 + 0.55, MAO.mostraL, EZ.over], [tInoc - 0.06, MAO.mostraL], [tInoc + 0.14, MAO.acentoL, EZ.over], [tResp - 0.1, MAO.mostraL], [tResp + 0.1, [-60, -238]], [tVoces + 0.05, MAO_ABRE.L, EZ.over], [T.recado, [-68, -222]]]);
    const maoR = kf2(t, [[t0 + 0.04, bR], [t0 + 0.18, [bR[0], bR[1] + 9]], [t0 + 0.59, MAO.mostraR, EZ.over], [tInoc - 0.06, MAO.mostraR], [tInoc + 0.14, MAO.acentoR, EZ.over], [tResp - 0.06, MAO.mostraR], [tResp + 0.14, [70, -234]], [tVoces + 0.09, MAO_ABRE.R, EZ.over], [T.recado, [76, -218]]]);
    const mostra = kf(t, [[t0, 0], [t0 + 0.5, 1]]), voz = falaEntre(t, tEstou, fim(91)), abre = prog(t, tResp, tVoces + 0.2);
    const nega = Math.sin((t - tEstou) * 8.5) * 2 * prog(t, tEstou, tEstou + 0.3) * (1 - prog(t, tResp - 0.3, tResp));
    const face = { look: [lerp(-0.1, 0, abre), lerp(0.05, 0.4, abre)], lid: 0.08 * abre, blink: piscar(t, 0.4), open: voz * 0.75, mouth: voz > 0.2 ? 'o' : null, curve: -0.4, mw: 24,
      brow: [[-0.55 - 0.1 * mostra + 0.35 * abre, 0.4 + 0.3 * mostra - 0.2 * abre], [-0.55 - 0.1 * mostra + 0.35 * abre, 0.4 + 0.3 * mostra - 0.2 * abre]] };
    s += pilatosNoEstrado(t, { maoL, maoR, face, agito: 1 - mostra, pingam: mostra * (1 - 0.5 * prog(t, tVoces, T.recado)), tilt: 4 - 7 * mostra + nega, hx: nega * 0.8, lean: -2 * mostra, bob: Math.sin(t * 2.2) * 2 });
    // câmera: plano médio; aproxima em "inocente"; em "vocês" abre e mostra a multidão embaixo
    const perto = E.inOut(prog(t, tInoc - 0.4, tInoc + 0.2)) * (1 - E.inOut(prog(t, tResp - 0.2, tVoces + 0.3)));
    const longe = E.inOut(prog(t, tResp - 0.2, tVoces + 0.3));
    const z = zl(longe, lerp(2.3, 2.85, perto) + 0.03 * prog(t, T.diz, tInoc), 1.75) + 0.03 * prog(t, tVoces, T.recado);
    return out(olhar(s, lerp(945, 950, longe), lerp(lerp(430, 405, perto), 580, longe), z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 6. "Lembra da palavra do recado? Inocente."
  function scRecado(t) {
    let s = fundoMesa(t, 0.9);
    const sai = E.inOut(prog(t, T.recado + 0.25, T.recado + 1.1)), g = E.inOut(prog(t, tRecInoc - 0.08, tRecInoc + 0.35));
    // o envelope com o lacre desce e some; a carta sobe e abre
    const ex = 960, ey = lerp(560, 1150, E.in(prog(t, T.recado + 0.5, T.recado + 1.3)));
    s += G(960, lerp(700, 470, sai), lerp(0.7, 1, sai), carta(g), lerp(-4, -2, sai));
    if (ey < 1140) s += G(ex, ey, 4.6, miniRecado(1) .replace('<circle cx="0" cy="14" r="17" fill="#B23A3A"', `<circle cx="0" cy="14" r="${f1(17 * (1 - prog(t, T.recado + 0.1, T.recado + 0.3)))}" fill="#B23A3A"`));
    const z = 1.0 + 0.05 * prog(t, T.recado, tRecInoc) + (t > tRecInoc ? 0.16 * EZ.snap(prog(t, tRecInoc, tRecInoc + 0.25)) : 0);
    return out(olhar(s, 960, lerp(560, 500, sai), z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 7. a mesma palavra, dos dois lados
  function ladoMulher(t) {
    // a mulher de Pilatos e o sonho (Mateus 27:19): Jesus atrás dela, numa luz suave, sem halo
    let s = `<rect x="-200" y="-200" width="1400" height="1500" fill="#6E5A4A"/>` + `<g opacity="0.55">${muro(-200, -200, 1200, 1300, { base: '#8A7460', line: '#62503F' }, 41, 110)}</g>`;
    s += brilho(700, 420, 520, 0.6, 'jzGlowW');
    s += OP(0.78, jesusPreso({ x: 700, y: 920, s: 0.82, t, face: { look: [-0.2, 0.3], lid: 0.2, curve: 0, mw: 22, blink: piscar(t, 2.2) } }).tudo);
    s += fig({ x: 330, y: 990, s: 1.02, c: MULHER, t, noShadow: true, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.85, -0.2], blink: piscar(t, 0.8), curve: -0.35, mw: 22, brow: [[-0.6, 0.45], [-0.6, 0.45]] }, armL: { to: [-30, -200], hand: 'fist', front: true }, armR: { to: [34, -206], hand: 'fist', front: true } }).tudo;
    return s;
  }
  function ladoPilatos(t) {
    let s = desfoca(olhar(pretorioFora(t, { hora: 'meiodia' }), 960, 380, 2.4), 'jzBlur7') + tinta('#6C7898', 0.4);
    s += pilatosBacia(t, { x: 1430, y: 1050, s: 1.12 }, { maoL: MAO.mostraL, maoR: MAO.mostraR, agito: 0, pingam: 1, tilt: -2,
      face: { look: [-0.1, 0.1], blink: piscar(t, 0.4), curve: -0.4, mw: 23, brow: [[-0.5, 0.45], [-0.5, 0.45]] }, bob: Math.sin(t * 2) * 2 });
    return s;
  }
  function scDivide(t) {
    const passa = E.inOut(prog(t, tPassa, tPassa + 0.7)), aE = 1 - 0.55 * passa, aD = 0.55 + 0.45 * passa;
    const abre = E.out(prog(t, T.divide, T.divide + 0.5));
    const idL = 'pl11L' + (UID++), idR = 'pl11R' + (UID++);
    const zE = 1 + 0.05 * prog(t, T.divide, T.lei), zD = 1 + 0.08 * prog(t, tPassa, T.lei);
    let s = `<clipPath id="${idL}"><rect x="0" y="0" width="${f1(955 * abre + 4)}" height="1080"/></clipPath><clipPath id="${idR}"><rect x="${f1(1920 - 955 * abre)}" y="0" width="960" height="1080"/></clipPath>`;
    s += `<rect width="${W}" height="${H}" fill="#0E0A0C"/>`;
    s += `<g clip-path="url(#${idL})"><g filter="url(#jzSepia)">${cam(ladoMulher(t), 480, 560, zE)}</g><rect width="960" height="1080" fill="#000" opacity="${r3(1 - aE)}"/></g>`;
    s += `<g clip-path="url(#${idR})">${cam(ladoPilatos(t), 1440, 560, zD)}<rect x="960" width="960" height="1080" fill="#000" opacity="${r3(1 - aD)}"/></g>`;
    s += `<rect x="952" y="0" width="16" height="1080" fill="#120C0E"/>`;
    // a palavra: em cima de Jesus, à esquerda; em "Pilatos usou", faz um arco e cai em cima de Pilatos
    const ent = EZ.over(prog(t, T.divide + 0.5, T.divide + 0.9));
    const x = lerp(680, 1440, passa), y = lerp(250, 250, passa) - 140 * Math.sin(PI * passa), k = (0.9 + 0.1 * ent) * (1 + 0.15 * Math.sin(PI * passa));
    s += palavra(x, y, k * ent, ent);
    return out(s, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 8. a lei de Moisés (Deuteronômio 21:6-7)
  function scLei(t) {
    let s = fundoMesa(t, 1);
    const k = pp(t, T.lei + 0.05, 0.3), abre = t < T.lei ? 0 : EZ.over(prog(t, T.lei + 0.15, T.lei + 0.7)), cheio = pp(t, T.lei + 0.7, 0.4);
    let dentro = `<text x="0" y="-139" text-anchor="middle" font-family="Geist" font-weight="800" font-size="37" letter-spacing="-0.5" fill="#3A2A1C">Deuteronômio</text>`;
    if (cheio > 0.01) {
      const mx = Math.sin(t * 8) * 6;
      let d = `<path d="M -120 150 q 30 -12 60 0 t 60 0 t 60 0 t 60 0" fill="none" stroke="#5FA3DC" stroke-width="14" stroke-linecap="round"/>`;
      d += `<circle cx="${f1(-26 + mx)}" cy="30" r="30" fill="#C68B59" ${stk(5)}/><circle cx="${f1(26 - mx)}" cy="34" r="30" fill="#B98256" ${stk(5)}/>`;
      d += gotas(t, 0, 66, 4, 0.8, 0.3, true);
      dentro += G(0, 0, cheio, d);
    }
    s += rolo(960, 480, k, '', dentro, { abre, cheio, hl: 0.6 * abre });
    // no fim, a câmera mergulha no rolo e a memória começa
    const mergulha = E.in(prog(t, T.anciaos - 0.45, T.anciaos));
    const z = 1.0 + 0.06 * prog(t, T.lei, T.anciaos) + 1.6 * mergulha;
    return out(olhar(s, 960, lerp(500, 520, mergulha), z) + (mergulha > 0.4 ? `<rect width="${W}" height="${H}" fill="#FFF3D6" opacity="${r3((mergulha - 0.4) * 1.2)}"/>` : ''), { vig: 1.3 });
  }
  function scAnciaos(t) {
    // o vale com o ribeiro (Deuteronômio 21:4, 6): as autoridades lavam as mãos e declaram
    let s = `<rect x="-400" y="-300" width="2720" height="1700" fill="#E9D7B4"/>` + brilho(1300, 160, 600, 0.7, 'jzGlowW');
    s += `<path d="M -400 560 C 100 300 500 360 860 640 L -400 1400 Z" fill="#B49A72" ${stk(6)}/><path d="M 2320 520 C 1800 300 1300 380 1000 640 L 2320 1400 Z" fill="#A88E68" ${stk(6)}/>`;
    s += `<path d="M -400 700 C 400 620 1500 620 2320 700 L 2320 1500 L -400 1500 Z" fill="#C7B28A" ${stk(6)}/>`;
    const ag = prog(t, T.anciaos, tDecl - 0.1), fala = (i) => falaEntre(t, tCita + i * 0.03, fim(94));
    const mostra = E.inOut(prog(t, tDecl - 0.1, tDecl + 0.35));
    [[560, 860, 0.86, 0], [900, 850, 0.9, 1], [1240, 862, 0.86, 2]].forEach(([x, y, k, i]) => {
      const ph = i * 1.3, lL = [-22 + 10 * Math.sin(t * 8 + ph), -186 - 5 * Math.cos(t * 8 + ph)], lR = [26 - 10 * Math.sin(t * 8 + ph + 0.7), -184 + 5 * Math.cos(t * 8 + ph + 0.7)];
      const mL = [lerp(lL[0], -48, mostra), lerp(lL[1], -250, mostra)], mR = [lerp(lR[0], 56, mostra), lerp(lR[1], -246, mostra)];
      const v = fala(i);
      s += fig({ x, y, s: k, c: ANCIAO(i), t, bob: Math.sin(t * 2 + i) * 2, tilt: lerp(6, -2, mostra) * (i === 1 ? -1 : 1),
        face: { look: [lerp(0, 0, mostra), lerp(0.85, 0.05, mostra)], lid: lerp(0.25, 0, mostra), blink: piscar(t, i * 1.4), curve: -0.15, mw: 22, open: v, mouth: v > 0.5 ? 'o' : null, brow: [[-0.2, 0.3], [-0.2, 0.3]] },
        armL: { to: mL, hand: 'open', front: true }, armR: { to: mR, hand: 'open', front: true } }).tudo;
      s += gotas(t, x + 2 * k, y - 160 * k, 4, k, i * 0.3, true, 1 - 0.6 * mostra);
    });
    // o ribeiro na frente
    const w = (k) => Math.sin(t * 2 + k) * 6;
    s += `<path d="M -400 ${f1(930 + w(0))} C 300 ${f1(900 + w(1))} 1200 ${f1(960 + w(2))} 2320 ${f1(910 + w(3))} L 2320 1080 C 1200 1110 300 1060 -400 1080 Z" fill="#6FAEDF" ${stk(6)}/>`;
    for (let i = 0; i < 5; i++) { const ph = ((t * 0.4 + i / 5) % 1); s += `<path d="M ${f1(-200 + ph * 2400 + i * 37)} ${990 + (i % 3) * 22} q 30 -10 60 0" fill="none" stroke="#DDF0FF" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`; }
    const q = prog(t, T.anciaos, T.decisao);
    const inner = olhar(s, lerp(820, 1000, E.sine(q)), 600, lerp(1.18, 1.3, q) + (t > tDecl ? 0.06 * EZ.snap(prog(t, tDecl, tDecl + 0.2)) : 0));
    return memoria(inner, t, T.anciaos);
  }

  // ---------------------------------------------------------------- 9. "A decisão continuava sendo dele"
  function scDecisao(t) {
    const id = 'pl11d' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060A"/><stop offset="0.55" stop-color="#151827"/><stop offset="1" stop-color="#0A0A10"/></linearGradient><rect x="-800" y="-600" width="3520" height="2400" fill="url(#${id})"/>`;
    // o monte ao longe com a cruz em silhueta
    s += `<path d="M 1100 690 Q 1520 560 1940 690 Z" fill="#1E2130"/>` + cruzSil(1520, 608, 0.26, '#2C3046') + `<rect x="-800" y="688" width="3520" height="1000" fill="#0B0B12"/>`;
    // a luz de cima: um cone sobre Pilatos
    s += `<path d="M 640 -200 L 880 -200 L 1080 1040 L 440 1040 Z" fill="url(#jzBeam)" opacity="0.5"/>` + brilho(760, 620, 520, 0.42, 'jzGlowW') + `<ellipse cx="760" cy="1010" rx="260" ry="34" fill="#FFF1CF" opacity="0.16"/>`;
    const tD = tDecisao, olha = E.inOut(prog(t, tD - 0.1, tD + 0.4));
    s += fig({ x: 760, y: 1010, s: 1.0, c: PILATOS, t, bob: Math.sin(t * 1.8) * 2, tilt: lerp(5, 0, olha),
      face: { look: [lerp(0.15, 0.6, olha), lerp(0.9, 0.05, olha)], lid: lerp(0.35, 0, olha), wide: 0.3 * olha, blink: olha > 0.3 ? 0 : piscar(t, 0.4), curve: -0.5, mw: 22, sweat: olha > 0.5, brow: [[-0.7, 0.5], [-0.7, 0.5]] },
      armL: { to: [-44, -226], hand: 'open', front: true }, armR: { to: [52, -222], hand: 'open', front: true } }).tudo;
    s += gotas(t, 716, 1010 - 200, 3, 1, 0.2, true, 0.8) + gotas(t, 812, 1010 - 196, 3, 1, 0.7, true, 0.8);
    const q = E.inOut(prog(t, T.decisao, tD)), soco = t < tD ? 0 : 0.22 * EZ.snap(prog(t, tD, tD + 0.3));
    return out(olhar(s, lerp(1000, 940, q), lerp(560, 600, q), zl(q, 1.0, 1.25) + soco + 0.04 * prog(t, tD, T.marcos)), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- 10. Marcos 15:15: "quis agradar a multidão"
  function scMarcos(t) {
    let s = fundoMesa(t, 1);
    const k = pp(t, T.marcos + 0.05, 0.3), abre = t < T.marcos ? 0 : EZ.over(prog(t, T.marcos + 0.15, T.marcos + 0.7)), cheio = pp(t, T.marcos + 0.6, 0.4);
    let dentro = '';
    if (cheio > 0.01) {
      let d = fig({ x: 60, y: 200, s: 0.32, c: PILATOS, t, noShadow: true, flip: true, face: { look: [0.8, 0.3], curve: -0.4, brow: [[-0.5, 0.4], [-0.5, 0.4]], blink: piscar(t, 0.4) }, armR: { to: [120, -200], hand: 'open' } }).tudo;
      for (let i = 0; i < 5; i++) d += figP(-110 + (i % 3) * 30, 200 + Math.floor(i / 3) * 14, 0.28, POVO(i), t, { bracos: 0.4 + 0.4 * Math.sin(t * 5 + i), olhar: 0.6 });
      dentro = G(0, 0, cheio, d);
    }
    s += rolo(960, 480, k, 'Marcos', dentro, { abre, cheio, hl: 0.6 * abre });
    return out(olhar(s, 960, 500, 1.0 + 0.1 * E.inOut(prog(t, T.marcos, T.cede))), { vig: 1.3 });
  }
  function scCede(t) {
    let s = pretorioFora(t, { hora: 'meiodia', soldados: true }) + tinta('#8C98B4', 0.22);
    const cede = E.inOut(prog(t, tQuis - 0.1, tQuis + 0.5)), festa = prog(t, tQuis + 0.4, tQuis + 0.9);
    const nod = Math.sin(PI * 2 * prog(t, tQuis + 0.1, tQuis + 0.9)) * 5;
    s += pilatosDePe(t, { x: 960, tilt: lerp(0, 8, cede) + nod, lean: lerp(0, 2, cede), bob: 4 * cede,
      face: { look: [lerp(-0.3, 0.1, cede), lerp(0.4, 0.95, cede)], lid: 0.35 * cede, blink: piscar(t, 0.4), curve: -0.45, mw: 22, brow: [[-0.6, 0.4], [-0.6, 0.4]] },
      armL: { to: [-46, -178], hand: 'fist', front: true }, armR: { to: kf2(t, [[tQuis - 0.1, [52, -176]], [tQuis + 0.25, [104, -196]], [tQuis + 0.55, [150, -210], EZ.over]]), hand: 'open' } });
    let svg = olhar(s, 960, 455, zl(E.inOut(prog(t, T.cede, T.barrabas)), 1.55, 1.85));
    svg += frentePraca(t, { bracos: (i) => lerp(0.35, 0.95, festa) * (0.6 + 0.4 * Math.sin(t * 6 + i * 1.7)), pula: lerp(4, 16, festa) });
    return out(svg, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 11. Mateus 27:26: Barrabás solto, o açoite, Jesus levado
  function scBarrabas(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#8C98B4', 0.15);
    s += multidao(t, { x0: -500, x1: 700, y0: 930, y1: 1130, fileiras: 2, n: 7, s0: 0.75, s1: 0.95, c: POVO, seed: 33, bracos: (i, tt) => 0.7 + 0.3 * Math.sin(tt * 7 + i), pula: 14, olhar: 0.7,
      boca: (i, tt) => 0.4 + 0.5 * Math.abs(Math.sin(tt * 6 + i)) });
    const p = prog(t, T.barrabas + 0.05, T.acoite + 0.2), x = lerp(1180, 560, p), y = p < 0.35 ? lerp(620, 660, p / 0.35) : lerp(660, 900, prog(p, 0.35, 1)), k = lerp(0.62, 0.86, p);
    const br = Math.sin(t * 14) * 10;
    s += fig({ x, y, s: k, c: BARRABAS, t, flip: true, walk: (t - T.barrabas) * 15, lean: -4,
      face: { look: [0.7, -0.3], wide: 0.3, curve: 0.85, mw: 28, open: 0.35, blink: 0, brow: [[0.2, 0.4], [0.2, 0.4]] },
      armL: { to: [-140 + br, -400], hand: 'fist' }, armR: { to: [140 - br, -400], hand: 'fist' } }).tudo;
    const cx = lerp(1050, 700, E.inOut(p));
    return out(olhar(s, cx, lerp(500, 640, E.inOut(p)), 1.55), { vig: 1.15 });
  }
  function scAcoite(t) {
    // uma parede de pedra com a luz batendo; na parede, só a sombra do soldado erguendo o chicote e descendo
    let s = muro(-400, -300, 2320, 1500, { base: '#B49C80', line: '#8A7460' }, 57, 120) + `<rect x="-400" y="-300" width="2720" height="1800" fill="#2A1612" opacity="0.25"/>`;
    s += brilho(760, 420, 900, 0.5) + `<rect x="1380" y="-300" width="240" height="1800" fill="#000" opacity="0.28" transform="skewX(-10)"/>`;
    const a1 = LASH[0], a2 = LASH[1];
    const mao = kf2(t, [[T.acoite, [70, -200]], [a1 - 0.32, [190, -330]], [a1 - 0.12, [180, -470], EZ.over], [a1, [270, -170], EZ.snap], [a1 + 0.2, [250, -170]], [a2 - 0.34, [190, -330]], [a2 - 0.12, [180, -470], EZ.over], [a2, [270, -170], EZ.snap], [a2 + 0.3, [250, -176]]]);
    // o chicote acompanha com atraso
    const atraso = (tl) => (t < tl - 0.12 ? 0 : t < tl ? -1.3 * prog(t, tl - 0.12, tl) : -1.3 + 1.6 * EZ.snap(prog(t, tl, tl + 0.25)));
    const lag = t < (a1 + a2) / 2 ? atraso(a1) : atraso(a2);
    const chicote = (x, y, fa) => { const a = fa + 0.4 + lag, b = a + 0.5; return `<path d="M ${f1(x)} ${f1(y)} Q ${f1(x + Math.cos(a) * 170)} ${f1(y + Math.sin(a) * 170)} ${f1(x + Math.cos(b) * 380)} ${f1(y + Math.sin(b) * 380)}" fill="none" stroke="#000" stroke-width="14" stroke-linecap="round"/>`; };
    const L = fig({ x: 520, y: 1040, s: 1.15, c: SOLDADO(0), t, noShadow: true, lean: -2, face: {}, armR: { to: mao, hand: 'fist', prop: chicote }, armL: { to: [-100, -150], hand: 'fist' } });
    s += `<g opacity="0.62" transform="translate(150 0) skewX(-8)"><g filter="url(#plSil)">${L.tudo}</g></g>`;
    const [ax, ay] = tremor(t, a1, 14, 0.35), [bx, by] = tremor(t, a2, 14, 0.35);
    const z = 1.05 + 0.1 * prog(t, T.acoite, T.leva) + (t > a1 ? 0.04 * EZ.snap(prog(t, a1, a1 + 0.1)) : 0) + (t > a2 ? 0.04 * EZ.snap(prog(t, a2, a2 + 0.1)) : 0);
    const flash = Math.max(0, 1 - Math.abs(t - a1) / 0.06) + Math.max(0, 1 - Math.abs(t - a2) / 0.06);
    return out(PL_DEFS + olhar(s, 960, 520, z, ax + bx, ay + by) + (flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(0.25 * flash)}"/>` : ''), { vig: 1.5 });
  }
  function scLeva(t) {
    let s = pretorioFora(t, { hora: 'meiodia' }) + tinta('#7C88A8', 0.3);
    const p = prog(t, T.leva + 0.05, T.sete - 0.1), jx = lerp(760, 1960, p), w = (t - T.leva) * 8;
    const SX = jx + 190, hm = [-150, -186];
    s += fig({ x: jx - 180, y: 620, s: 0.62, c: SOLDADO(0), t, walk: w + 1.6, face: { look: [0.8, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    s += jesusPreso({ x: jx, y: 620, s: 0.62, c: JESUS_PURPURA, t, walk: w, ponta: [(SX + hm[0] * 0.62 - jx) / 0.62, hm[1]],
      face: { espinhos: true, look: [0.3, 0.5], lid: 0.25, curve: 0, mw: 22, blink: piscar(t, 2.2), brow: [[-0.1, 0.1], [-0.1, 0.1]] } }).tudo;
    s += fig({ x: SX, y: 620, s: 0.62, c: SOLDADO(1), t, walk: w + 0.8, face: { look: [0.9, 0], blink: piscar(t, 4) }, armL: { to: hm, hand: 'fist' } }).tudo;
    return out(olhar(s, lerp(1020, 1180, p), 440, 1.65), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 12. "Sete tentativas."
  function fundoCartao(t) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1E1418"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
    const r = rng(77);
    for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.2 * k)}"/>`; }
    return s;
  }
  const MX = (n) => 960 + (n - 4) * 220;
  function scSete(t) {
    let s = fundoCartao(t);
    for (let n = 1; n <= 7; n++) {
      const tn = T_MARCA7(n), b = t < tn ? 0 : Math.exp(-(t - tn) * 9);
      s += marca(MX(n), 470, n, 1.45 * (1 + 0.35 * b), t < tn ? 1 : prog(t, tn, tn + 0.5));
    }
    const z = 1.0 + 0.06 * prog(t, T.sete, T.nao);
    return out(olhar(s, 960, 500, z), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 13. "E em nenhuma delas ele disse não."
  function scNenhuma(t) {
    let s = pretorioFora(t, { hora: 'meiodia', bandeiras: false }) + tinta('#3A4560', 0.62);
    s += brilho(960, 470, 300, 0.3, 'jzGlowW');
    s += pilatosDePe(t, { x: 960, tilt: 6, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.05, 0.9], lid: 0.4, blink: piscar(t, 0.4), curve: -0.5, mw: 22, brow: [[-0.7, 0.45], [-0.7, 0.45]] },
      armL: { to: [-56, -150], hand: 'open' }, armR: { to: [64, -148], hand: 'open' } });
    const q = E.out(prog(t, T.nao - 0.1, T.b));
    let svg = olhar(s, 960, lerp(430, 470, q), zl(q, 2.6, 1.15));
    // as sete marcas, em cima: racham e apagam uma a uma
    for (let n = 1; n <= 7; n++) {
      const tn = T_APAGA(n), x = 960 + (n - 4) * 150, y = 150, k = 0.78;
      const ap = prog(t, tn, tn + 0.35), cai = E.in(prog(t, tn + 0.1, tn + 0.7));
      if (cai >= 1) continue;
      let g = '';
      if (ap < 1) g += OP(1 - ap, marca(x, y, n, k, 1));
      g += OP(ap, G(x, y, k, `<circle r="54" fill="#3A3438" ${stk(6)}/><circle r="41" fill="#2A2428"/><text y="19" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#6A6266">${n}</text>`));
      if (t >= tn) g += G(x, y, k, `<path d="M -10 -56 L 6 -20 L -8 4 L 10 30 L -2 56" fill="none" stroke="#120C0E" stroke-width="${f1(7 * prog(t, tn, tn + 0.08) + 0.01)}" stroke-linejoin="round"/>`);
      svg += `<g transform="translate(0 ${f1(60 * cai)})" opacity="${r3(1 - cai)}">${g}</g>`;
    }
    return out(svg, { vig: 1.5 + 0.3 * prog(t, pw(99, 'não'), T.b) });
  }

  const cenas = [
    { a: T.a, b: T.perto, f: scCartao, ref: null, cut: true },
    { a: T.perto, b: T.tumulto, f: scPerto, ref: null, cut: true },
    { a: T.tumulto, b: T.agua, f: scTumulto, ref: [[seg(89), 'Mateus 27:24']], cut: true },
    { a: T.agua, b: T.lava, f: scAgua, ref: null, cut: true },
    { a: T.lava, b: T.diz, f: scLava, ref: null, cut: true },
    { a: T.diz, b: T.recado, f: scDiz, ref: null, cut: true },
    { a: T.recado, b: T.divide, f: scRecado, ref: [[seg(92), 'Mateus 27:19']], cut: true },
    { a: T.divide, b: T.lei, f: scDivide, ref: null, cut: true },
    { a: T.lei, b: T.anciaos, f: scLei, ref: [[seg(94), 'Deuteronômio 21:6-7']], cut: true },
    { a: T.anciaos, b: T.decisao, f: scAnciaos, ref: null, cut: true },
    { a: T.decisao, b: T.marcos, f: scDecisao, ref: null, cut: true },
    { a: T.marcos, b: T.cede, f: scMarcos, ref: [[seg(96), 'Marcos 15:15']], cut: true },
    { a: T.cede, b: T.barrabas, f: scCede, ref: null, cut: true },
    { a: T.barrabas, b: T.acoite, f: scBarrabas, ref: [[seg(97), 'Mateus 27:26']], cut: true },
    { a: T.acoite, b: T.leva, f: scAcoite, ref: null, cut: true },
    { a: T.leva, b: T.sete, f: scLeva, ref: null, cut: true },
    { a: T.sete, b: T.nao, f: scSete, ref: null, cut: true },
    { a: T.nao, b: T.b, f: scNenhuma, ref: null, cut: true },
  ];
  const som = [
    [T.a + 0.3, 'marca', 0.62], [T.a + 0.3, 'tambor', 0.85], [T.a + 0.34, 'sino_grave', 0.4],
    [T.perto + 0.1, 'coracao', 0.45], [T.perto + 1.0, 'coracao', 0.42],
    [T.tumulto - 0.05, 'whoosh2', 0.35], [T.tumulto + 0.05, 'clamor', 0.55, T.agua - T.tumulto + 0.3], [pw(89, 'tumulto'), 'baque', 0.45],
    [T.agua, 'multidao', 0.3, T.diz - T.agua], [T.agua + 0.1, 'passos_b', 0.3, 0.8], [T.agua + 1.0, 'agua', 0.55],
    [T.lava + 0.05, 'entra_agua', 0.5], [T.lava + 0.1, 'lavar', 0.55, T.diz - T.lava],
    [T.diz + 0.18, 'sai_agua', 0.5], [T.diz + 0.75, 'gota', 0.4], [T.diz + 1.4, 'gota', 0.32], [tInoc + 0.1, 'sino_grave', 0.3], [tVoces, 'whoosh2', 0.3], [tVoces + 0.1, 'multidao', 0.35, T.recado - tVoces],
    [T.recado + 0.1, 'pergaminho', 0.5], [tRecInoc, 'tinido_a', 0.42],
    [T.divide, 'projetor', 0.2, tPassa - T.divide], [tPassa, 'whoosh2', 0.4],
    [T.lei + 0.1, 'pergaminho', 0.5], [T.anciaos - 0.4, 'whoosh2', 0.3],
    [T.anciaos, 'projetor', 0.2, T.decisao - T.anciaos], [T.anciaos + 0.1, 'agua', 0.28], [tDecl, 'toque', 0.3],
    [T.decisao, 'sino_grave', 0.35], [T.decisao, 'vento_a', 0.2, T.marcos - T.decisao], [tDecisao, 'coracao', 0.5], [tDecisao + 0.85, 'coracao', 0.45],
    [T.marcos + 0.1, 'pergaminho', 0.45], [T.marcos + 0.65, 'pena', 0.35],
    [T.cede, 'multidao', 0.4, T.barrabas - T.cede], [tQuis + 0.45, 'clamor', 0.45, T.barrabas - tQuis - 0.3],
    [T.barrabas - 0.05, 'whoosh2', 0.35], [T.barrabas + 0.05, 'corrida', 0.4], [T.barrabas + 0.1, 'clamor', 0.5, T.acoite - T.barrabas],
    [LASH[0], 'chicote_a', 0.7], [LASH[1], 'chicote_a', 0.7],
    [T.leva + 0.05, 'passos_b', 0.4, T.sete - T.leva - 0.1],
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_MARCA7(n), 'marca', 0.3 + 0.04 * n]),
    [T.nao, 'vento_a', 0.18, T.b - T.nao], [pw(99, 'não') + 0.05, 'sino_grave', 0.35],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 12
// Bloco 12: a placa e a lança (frases 100 a 109; João 19:19-22, 30-34; Lucas 23:44-46; Mateus 27:45, 50).
// Planos: Pilatos de perto, mandando; a placa sendo pintada em três escritas (traços, sem letra de verdade); as três
// linhas acendem; os chefes dos sacerdotes na praça protestam (geral, campo no que fala, contracampo em Pilatos);
// Pilatos de braços cruzados, firme, "O que escrevi, escrevi"; a memória a sós (sépia) que funde na placa no alto da
// cruz; o monte de longe escurecendo; a cruz do meio no vento e a cabeça que cai; os soldados subindo; a lança de
// longe; uma gota caindo num espelho de água escuro (a ponte para o bloco 13).
const BLOCO_12 = (() => {
  const K0 = LIMITES[11], K1 = LIMITES[12];
  const wi = (i, k) => SEGS[i][4][k];                       // início da k-ésima palavra da frase i (palavra repetida)
  // ---------------------------------------------------------------- tempos
  const T_PLACA = pw(101, 'placa') - 0.12;                  // corte para a tábua
  const T_L = [pw(101, 'na', -0.02), pw(101, 'jesus', 0.06), pw(101, 'o', -0.02), fim(101) - 0.05]; // as três linhas sendo pintadas
  const T_LUZ = [pw(102, 'aramaico'), pw(102, 'latim'), pw(102, 'grego')];
  const T_PROT = pw(103, 'não') - 0.15, T_MAS = pw(103, 'mas') - 0.15;
  const T_NAO = pw(104, 'não'), T_FALA = pw(104, 'o') - 0.2, T_ESC2 = wi(104, 14) - 0.04;
  const T_FUSAO = pw(105, 'virou') - 0.1;
  const T_TREVAS = pw(106, 'e') - 0.22;
  const T_BRADO = pw(107, 'bradou'), T_ENTREGA = pw(107, 'entregou'), T_ESP = pw(107, 'espírito');
  const T_PERF12 = pw(109, 'perfurou'), T_GOTA = pw(109, 'sangue') - 0.12, T_BATE = pw(109, 'água') + 0.02;

  // ---------------------------------------------------------------- a placa (João 19:19-20)
  // Tábua de madeira, centro em (0, 0), 900 × 330. Três linhas de traços em três estilos (não são letras de verdade):
  // a 1ª quadrada e pintada da direita para a esquerda (aramaico), a 2ª de traços retos com serifa (latim) e a 3ª de
  // traços curvos (grego). k[i]: quanto da linha i já foi pintado (0 a 1); luz[i]: a linha acesa em dourado.
  const PLW = 900, PLH = 330, LY = [-100, 0, 100];
  const MOLDE = [
    ['M 0 -20 H 34 V 22', 'M 0 -20 H 34 M 30 -20 V 22 M 0 22 H 30', 'M 4 -20 V 8 M 4 -20 H 32', 'M 0 -20 H 34 V 4 M 14 -20 V 22', 'M 2 -20 H 32 V 4 H 10', 'M 8 -20 H 30 M 22 -20 V 22'],
    ['M 18 -26 V 26 M 8 -26 H 28 M 8 26 H 28', 'M 2 -26 L 18 26 M 34 -26 L 26 0', 'M 4 26 V -26 L 32 8', 'M 4 -26 V 26 H 30 M 4 0 H 22', 'M 4 -26 H 32 M 18 -26 V 26 M 10 26 H 26', 'M 32 -26 L 4 26 M 4 -26 L 14 -6'],
    ['M 30 -8 Q 18 -22 6 -8 Q 0 8 16 14 Q 30 16 30 0', 'M 2 -20 Q 18 -30 18 -8 Q 18 14 34 20', 'M 4 20 L 4 -10 Q 4 -22 18 -22 Q 32 -22 32 -8 L 32 20', 'M 2 -4 Q 10 -22 18 -4 Q 26 14 34 -4', 'M 6 -22 L 30 20 M 30 -22 Q 10 0 6 20', 'M 18 -26 V 26 M 4 -8 Q 18 -24 32 -8'],
  ];
  // os glifos de cada linha (fixos): x do glifo e o desenho; espaço maior entre "palavras"
  const LINHAS = [0, 1, 2].map((e) => {
    const r = rng(71 + e * 13), g = [];
    let x = -380;
    while (x < 340) { g.push({ x, d: MOLDE[e][Math.floor(r() * 6)] }); x += 50 + (r() < 0.2 ? 34 : 0); }
    if (e === 0) g.reverse(); // da direita para a esquerda
    return g;
  });
  const pontaLinha = (i, k) => { const g = LINHAS[i], n = g.length, u = clamp(k) * n, j = Math.min(n - 1, Math.floor(u)), a = g[j]; const x = a.x + 18 + (i === 0 ? -1 : 1) * (u - j - 0.5) * 30; return [x, LY[i] + 8 * Math.sin(u * 7)]; };
  function placa(t, k, luz = [0, 0, 0], o = {}) {
    let s = `<rect x="${-PLW / 2 + 14}" y="${-PLH / 2 + 18}" width="${PLW}" height="${PLH}" rx="14" fill="#000" opacity="0.3"/>`;
    s += `<rect x="${-PLW / 2}" y="${-PLH / 2}" width="${PLW}" height="${PLH}" rx="14" fill="#C08A52" ${stk(9)}/>`;
    s += `<rect x="${-PLW / 2 + 14}" y="${-PLH / 2 + 12}" width="${PLW - 28}" height="18" rx="9" fill="#DDAE72" opacity="0.6"/>`;
    const r = rng(5);
    for (let i = 0; i < 9; i++) { const y = -PLH / 2 + 26 + i * 36 + r() * 10; s += `<path d="M ${-PLW / 2 + 20} ${f1(y)} C -200 ${f1(y - 10 + r() * 20)} 160 ${f1(y + 12 - r() * 20)} ${PLW / 2 - 20} ${f1(y + r() * 8)}" fill="none" stroke="#9A6634" stroke-width="4" opacity="0.5"/>`; }
    s += `<ellipse cx="250" cy="-40" rx="34" ry="14" fill="none" stroke="#9A6634" stroke-width="4" opacity="0.6"/>`;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { s += `<circle cx="${a * (PLW / 2 - 30)}" cy="${b * (PLH / 2 - 28)}" r="11" fill="#5E5A58" ${stk(4)}/><circle cx="${a * (PLW / 2 - 30) - 3}" cy="${b * (PLH / 2 - 28) - 3}" r="3.5" fill="#B9B4AE"/>`; });
    [0, 1, 2].forEach((i) => {
      const g = LINHAS[i], n = g.length, u = clamp(k[i]) * n, L = clamp(luz[i]);
      let d = '';
      g.forEach((a, j) => { const op = clamp((u - j) * 2.5); if (op > 0.02) d += `<path d="${a.d}" transform="translate(${a.x} ${LY[i]})" opacity="${r3(op)}"/>`; });
      if (!d) return;
      if (L > 0.01) s += `<ellipse cx="0" cy="${LY[i]}" rx="440" ry="44" fill="#FFE2A0" opacity="${r3(0.35 * L)}" filter="url(#jzBlur16)"/>`;
      s += `<g fill="none" stroke="${mix('#2B1B14', '#7A4A12', L)}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
      if (L > 0.01) s += `<g fill="none" stroke="#FFD86A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(L)}">${d}</g>`;
    });
    return s;
  }
  // o pincel na mão do escriba (a manga entra de cima, à direita, de fora do quadro); ponta em (x, y), coordenadas da placa
  function pincel(x, y, t) {
    const a = -1.05 + 0.08 * Math.sin(t * 9), ux = Math.cos(a), uy = Math.sin(a), m = [x + ux * 150, y + uy * 150];
    let s = `<line x1="${f1(m[0])}" y1="${f1(m[1])}" x2="${f1(m[0] + 520)}" y2="${f1(m[1] - 900)}" stroke="${OL}" stroke-width="86" stroke-linecap="round"/><line x1="${f1(m[0])}" y1="${f1(m[1])}" x2="${f1(m[0] + 520)}" y2="${f1(m[1] - 900)}" stroke="#A88E6A" stroke-width="72" stroke-linecap="round"/>`;
    s += `<line x1="${f1(x + ux * 30)}" y1="${f1(y + uy * 30)}" x2="${f1(x + ux * 250)}" y2="${f1(y + uy * 250)}" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><line x1="${f1(x + ux * 30)}" y1="${f1(y + uy * 30)}" x2="${f1(x + ux * 250)}" y2="${f1(y + uy * 250)}" stroke="#8A5A33" stroke-width="13" stroke-linecap="round"/>`;
    s += `<line x1="${f1(x + ux * 26)}" y1="${f1(y + uy * 26)}" x2="${f1(x + ux * 56)}" y2="${f1(y + uy * 56)}" stroke="#9EA2AA" stroke-width="22" ${stk(4)}/>`;
    s += `<path d="M ${f1(x + ux * 28 - uy * 12)} ${f1(y + uy * 28 + ux * 12)} Q ${f1(x - ux * 4)} ${f1(y - uy * 4)} ${f1(x)} ${f1(y)} Q ${f1(x - ux * 4)} ${f1(y - uy * 4)} ${f1(x + ux * 28 + uy * 12)} ${f1(y + uy * 28 - ux * 12)} Z" fill="#2B1B14" ${stk(4)}/>`;
    s += `<circle cx="${f1(m[0])}" cy="${f1(m[1])}" r="34" fill="#B98256" ${stk(6)}/>`;
    return s;
  }

  // ---------------------------------------------------------------- o monte (do gancho), com o instante da lança
  // Igual ao fora() do comum, mas com o T da lança dado pela cena (o fora usa o T do gancho, e a lança já estaria no lado).
  function paisagem(t, d, T = 1e9) {
    let s = ceuFora(t, d) + brilho(GX, GY - 50, 300, 0.42 * d, 'jzGlowW');
    s += OP(lerp(0.86, 1, d), noMonte(monteChao(false)));
    if (d > 0.004) s += OP(d, noMonte(monteChao(true)));
    if (d > 0.05) s += OP(d * 0.9, `<g transform="translate(-1.6 -1.3)">${noMonte(monteGente(t, '#858FA9', 'plRim', T))}</g>`);
    s += OP(lerp(0.84, 1, d), noMonte(monteGente(t, '#120D0F', 'plSil', T)));
    s += cidadeFora(false); if (d > 0.004) s += OP(d, cidadeFora(true));
    return s;
  }
  // o monte de perto, no espaço do monte (topo em (960, 560)): céu escuro, nuvens, o chão e as três cruzes
  function ceuEscuro(t, o = {}) {
    const id = 'pl12c' + (UID++), c = o.cor || ['#11131F', '#2A2D42', '#4A4C5E'];
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="0.55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><rect x="-900" y="-900" width="3720" height="2600" fill="url(#${id})"/>`;
    const v = o.vento || 0;
    if (!o.semNuvem) for (let i = 0; i < 4; i++) s += cloud(((300 + i * 700 + t * (12 + 160 * v)) % 3200) - 700, 40 + (i % 2) * 150, 1.3, '#2C2F44', '#1E2032');
    return s + brilho(960, 330, 560, o.luz ?? 0.22, 'jzGlowW');
  }
  const cruzes = (col, bow = 0.6) => cruzSil(690, 600, 0.5, col) + cruzSil(1230, 600, 0.5, col, { bow: -0.6 }) + cruzSil(CRUZ.x, CRUZ.base, CRUZ.s, col, { placa: true, bow });
  // as três pessoas olhando de longe (as mesmas do monteGente)
  const olhando = (t) => [[452, 700, 0.3], [512, 716, 0.32], [398, 722, 0.31]].map(([x, y, k], i) => fig({ x, y, s: k, c: POVO(i), t, noShadow: true }).tudo).join('');
  // silhueta escura com o contorno frio (a luz que vem de trás)
  const comAro = (svg, dx = -3, dy = -2.4) => `<g filter="url(#plRim)" transform="translate(${dx} ${dy})">${svg}</g><g filter="url(#plSil)">${svg}</g>`;

  // ---------------------------------------------------------------- 100. Pilatos de perto, mandando
  function scPilatos(t) {
    const tM = pw(101, 'mandou');
    let s = `<g filter="url(#jzBlur3)">${olhar(salaJulgamento(t), 1180, 560, 1.05)}</g><rect width="${W}" height="${H}" fill="#140A08" opacity="0.28"/>`;
    const P = { x: 820, y: 1330, s: 1.75 };
    const mao = kf2(t, [[tM - 0.15, [108, -128]], [tM + 0.12, [150, -200]], [tM + 0.45, [196, -262], EZ.over]]);
    const vira = E.inOut(prog(t, tM - 0.3, tM + 0.25));
    const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 2.1) * 2.5, hx: 7 * vira, tilt: 2 - 5 * vira,
      face: { look: [lerp(-0.1, 0.75, vira), lerp(0.5, 0, vira)], lid: lerp(0.35, 0.15, vira), blink: piscar(t, 0.9), curve: -0.35, mw: 24, brow: [[lerp(-0.1, 0.35, vira), 0.15], [lerp(-0.1, 0.35, vira), 0.15]] },
      armR: { to: mao, hand: 'open' } });
    s += brilho(1500, 300, 700, 0.25) + L.tudo;
    const z = 1 + 0.08 * EZ.snap(prog(t, K0, K0 + 0.4)) + 0.04 * prog(t, K0 + 0.4, T_PLACA) + 0.04 * EZ.snap(prog(t, tM, tM + 0.3));
    return out(cam(s, 860, 700, z, 100, -160), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 101 e 102. a placa sendo pintada e as três linhas
  const PC = [960, 630]; // centro da placa no cenário (em pé na mesa, encostada na parede)
  function pintado(t) { return [0, 1, 2].map((i) => clamp(prog(t, T_L[i] + (i ? 0.12 : 0), T_L[i + 1] - 0.06))); }
  function pontaPincel(t) {
    const k = pintado(t);
    for (let i = 0; i < 3; i++) {
      if (t < T_L[i + 1] - 0.06 || i === 2) {
        if (i > 0 && t < T_L[i] + 0.12) { const a = pontaLinha(i - 1, 1), b = pontaLinha(i, 0), p = E.inOut(prog(t, T_L[i] - 0.06, T_L[i] + 0.12)); return [lerp(a[0], b[0], p), lerp(a[1], b[1], p) - 60 * Math.sin(PI * p)]; }
        return pontaLinha(i, k[i]);
      }
    }
    return pontaLinha(2, 1);
  }
  function scPintando(t) {
    let s = fundoMesa(t, 0.8);
    const k = pintado(t), ent = EZ.snap(prog(t, T_PLACA, T_PLACA + 0.3));
    const [px, py] = pontaPincel(t), lev = t < T_L[0] ? 1 - prog(t, T_PLACA + 0.2, T_L[0]) : prog(t, T_L[3] - 0.1, T_L[3] + 0.3);
    s += G(PC[0], PC[1] + 30 * (1 - ent), 1, placa(t, k) + pincel(px + 40 * lev, py - 120 * lev, t));
    // a câmera acompanha o pincel e abre aos poucos
    const p = prog(t, T_PLACA, T_L[3]), cx = PC[0] + px * lerp(0.6, 0.25, p), cy = PC[1] + py * 0.5 - 20;
    const z = lerp(1.75, 1.3, E.inOut(p)) + 0.08 * (1 - ent);
    return out(olhar(s, cx, cy, z), { vig: 1.25 });
  }
  function scLinhas(t) {
    let s = fundoMesa(t, 0.6 + 0.3 * prog(t, T_LUZ[0], T_LUZ[2] + 0.4));
    const luz = T_LUZ.map((tl) => E.out(prog(t, tl - 0.05, tl + 0.3)));
    s += G(PC[0], PC[1], 1, placa(t, [1, 1, 1], luz));
    const [sx, sy] = T_LUZ.reduce((a, tl) => { const v = tremor(t, tl, 5, 0.25); return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]);
    // aproxima de linha em linha
    const foco = kf(t, [[at(102), 0], [T_LUZ[0] - 0.1, LY[0] * 0.5], [T_LUZ[1] - 0.1, LY[1] * 0.5], [T_LUZ[2] - 0.1, LY[2] * 0.5], [T_LUZ[2] + 0.5, 0]]);
    const z = 1.2 + 0.1 * E.inOut(prog(t, at(102), T_LUZ[2] + 0.2)) + 0.02 * luz.reduce((a, b) => a + b * 0, 0);
    return out(olhar(s, PC[0], PC[1] + foco - 10, z, sx, sy), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 103. os chefes dos sacerdotes protestam (João 19:21)
  // Pilatos na porta, no estrado; ao lado dele, um soldado segura a placa na frente do peito; os líderes na praça.
  const SAC = [[330, 1070, 0.88, 2], [650, 1080, 0.92, 0], [480, 1110, 0.92, 1], [170, 1125, 0.95, 3]]; // x, y, escala, índice
  function placaNoPeito(t, x, y, s) {
    const L = fig({ x, y, s, c: SOLDADO(0), t, face: { blink: piscar(t, 3.1), look: [-0.2, 0.2] }, armL: { to: [-150, -236], hand: 'fist' }, armR: { to: [150, -236], hand: 'fist' } });
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL + L.bracoR + G(x, y - 236 * s, s * 0.33, placa(t, [1, 1, 1]));
  }
  function praca(t, o = {}) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const tP = pw(103, 'protestaram');
    // Pilatos na porta, olhando para baixo, para eles; endurece no fim
    const dura = E.inOut(prog(t, T_MAS + 1.2, fim(103)));
    s += fig({ x: 960, y: 620, s: 0.62, c: PILATOS, t, face: { look: [-0.55, 0.65], lid: 0.3, blink: piscar(t, 0.3), curve: -0.3, mw: 24, brow: [[lerp(0, 0.45, dura), 0.1], [lerp(0, 0.45, dura), 0.1]] } }).tudo;
    s += placaNoPeito(t, 1200, 620, 0.6);
    // os líderes: o da frente fala e aponta a placa; os outros reclamam
    const ord = [...SAC].sort((a, b) => a[1] - b[1]);
    ord.forEach(([x, y, k, i]) => {
      const fala = i === 0, voz = fala ? falaEntre(t, T_PROT + 0.15, fim(103)) : 0;
      const aponta = fala ? E.inOut(prog(t, tP - 0.1, tP + 0.35)) : 0, enfase = fala ? Math.sin(PI * prog(t, pw(103, 'dizia') - 0.1, pw(103, 'dizia') + 0.5)) : 0;
      const mao = fala ? [lerp(108, 176, aponta) + 12 * enfase, lerp(-128, -436, aponta) - 20 * enfase] : i === 1 ? kf2(t, [[tP - 0.2, [108, -128]], [tP + 0.3, [150, -330], EZ.over], [T_MAS, [150, -330]], [T_MAS + 0.5, [130, -240]]]) : [108, -128];
      const outra = i === 1 ? [-108, -128] : i === 0 ? [-108 + 30 * enfase, -128 - 70 * enfase] : [-60, -190];
      const bravo = 0.45 + 0.2 * prog(t, tP, tP + 0.5);
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, bob: fala ? -voz * 3 : Math.sin(t * 2 + i) * 2,
        face: { look: [0.55, -0.7], blink: piscar(t, i * 0.8), open: voz * 0.8, curve: -0.5, mw: 24, brow: [[bravo, 0.25], [bravo, 0.25]] },
        armR: { to: mao, hand: fala ? 'point' : 'fist' }, armL: { to: outra, hand: 'fist', front: i > 1 } }).tudo;
    });
    return s;
  }
  function scProtGeral(t) {
    const z = lerp(1.0, 1.08, E.inOut(prog(t, at(103), T_PROT)));
    return out(olhar(praca(t), lerp(860, 820, prog(t, at(103), T_PROT)), 700, z), { vig: 1.1 });
  }
  function scProtCampo(t) {
    const z = 1.75 + 0.12 * E.inOut(prog(t, T_PROT, T_MAS)) + 0.05 * EZ.snap(prog(t, T_PROT, T_PROT + 0.3));
    return out(olhar(praca(t), 700, 660, z), { vig: 1.2 });
  }
  function scProtContra(t) {
    const z = 2.0 + 0.16 * E.inOut(prog(t, T_MAS, at(104)));
    return out(olhar(praca(t), 1060, lerp(470, 440, prog(t, T_MAS, at(104))), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 104. "O que escrevi, escrevi." (João 19:22)
  // Pilatos firme pela primeira vez: cruza os braços em "não cedeu" (as mãos na frente do peito) e fala.
  function scFirme(t, perto) {
    let s = `<g filter="url(#jzBlur7)">${olhar(pretorioFora(t, { hora: 'dia' }), 1180, 420, 1.5)}</g><rect width="${W}" height="${H}" fill="#120C0A" opacity="0.2"/>`;
    const P = { x: 960, y: 1340, s: 1.8 };
    const cruza = E.inOut(prog(t, T_NAO - 0.05, T_NAO + 0.45));
    const mL = kf2(t, [[T_NAO - 0.05, [-112, -132]], [T_NAO + 0.2, [-40, -168]], [T_NAO + 0.45, [52, -200], EZ.over]]);
    const mR = kf2(t, [[T_NAO + 0.02, [112, -132]], [T_NAO + 0.27, [40, -172]], [T_NAO + 0.52, [-50, -212], EZ.over]]);
    const voz = falaEntre(t, pw(104, 'o'), fim(104)), olha = E.inOut(prog(t, pw(104, 'dessa') - 0.1, pw(104, 'dessa') + 0.4));
    const bate = t > T_ESC2 ? Math.exp(-(t - T_ESC2) * 7) : 0;
    const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 1.8) * 2 + 6 * bate, tilt: lerp(5, -1, olha) - 3 * bate,
      face: { look: [lerp(-0.2, 0.05, olha), lerp(0.75, 0.05, olha)], lid: lerp(0.4, 0.05, olha), blink: olha > 0.5 && t > T_NAO ? 0 : piscar(t, 0.4), open: voz * 0.85, curve: lerp(-0.2, -0.45, cruza), mw: 25,
        brow: [[lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)], [lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)]] },
      armL: { to: mL, hand: 'fist' }, armR: { to: mR, hand: 'fist', front: true } });
    s += brilho(1400, 240, 760, 0.3, 'jzGlowW') + L.tudo;
    let z, cy;
    if (!perto) { z = 1.0 + 0.06 * EZ.snap(prog(t, at(104), at(104) + 0.35)) + 0.06 * EZ.snap(prog(t, T_NAO + 0.25, T_NAO + 0.55)); cy = 760; }
    else { z = 1.22 + 0.05 * prog(t, T_FALA, T_ESC2) + 0.16 * EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16)); cy = lerp(700, 660, EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16))); }
    const [sx, sy] = tremor(t, T_ESC2 + 0.02, 10, 0.35);
    return out(olhar(s, 960, cy, z, sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 105. a pergunta a sós (memória) vira a placa da cruz
  function scASos(t) {
    let s = salaJulgamento(t);
    const voz = falaEntre(t, seg(105), pw(105, 'virou') - 0.1);
    s += jesusPreso({ x: 700, y: 1010, s: 1.0, t, face: { look: [0.75, 0.1], lid: 0.25, blink: piscar(t, 1.4), curve: 0, mw: 22 } }).tudo;
    const ges = E.inOut(prog(t, seg(105) + 0.1, seg(105) + 0.6));
    s += fig({ x: 1210, y: 1010, s: 1.0, c: PILATOS, t, flip: true, face: { look: [0.7, 0.15], blink: piscar(t, 0.6), open: voz * 0.8, curve: -0.3, mw: 24, brow: [[-0.3, 0.45], [-0.3, 0.45]] },
      armR: { to: [lerp(108, 168, ges), lerp(-128, -232, ges)], hand: 'open' } }).tudo;
    const z = lerp(1.05, 1.2, E.inOut(prog(t, at(105), T_FUSAO + 0.3)));
    return memoria(olhar(s, lerp(930, 1000, prog(t, at(105), T_FUSAO)), 600, z), t, at(105));
  }
  function scPlacaCruz(t) {
    let s = ceuEscuro(t, { cor: ['#9FB0C6', '#CBD3DC', '#E6DFD2'], luz: 0.4, semNuvem: true }) + monteChao(false);
    s += `<g filter="url(#plSil)">${cruzes('#000', 0.6)}${olhando(t)}</g>`;
    // a placa no alto da cruz (a madeira clara aparece contra o céu)
    s += G(CRUZ.x, CRUZ.base - 534 * CRUZ.s, (CRUZ.s * 100) / PLW, placa(t, [1, 1, 1], [0.7, 0.7, 0.7]));
    const p = E.inOut(prog(t, T_FUSAO - 0.1, at(106) + 0.15));
    return out(PL_DEFS + olhar(s, CRUZ.x, lerp(CRUZ.base - 534 * CRUZ.s, 430, p), lerp(3.7, 1.25, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 106. as trevas (Lucas 23:44-45; Mateus 27:45)
  const escuro = (t) => 0.62 * E.inOut(prog(t, pw(106, 'sol') - 0.1, pw(106, 'brilhar') + 0.5)) + 0.38 * E.inOut(prog(t, T_TREVAS + 0.2, fim(106) - 0.3));
  function scSol(t) {
    const d = escuro(t);
    const z = lerp(1.5, 1.62, E.inOut(prog(t, at(106), T_TREVAS)));
    return out(PL_DEFS + olhar(paisagem(t, d), lerp(1320, 1290, prog(t, at(106), T_TREVAS)), 360, z), { vig: 0.9 + 0.5 * d });
  }
  function scTrevas(t) {
    const d = escuro(t), p = E.inOut(prog(t, T_TREVAS, fim(106) + 0.1));
    let s = PL_DEFS + olhar(paisagem(t, d), lerp(1240, 1000, p), lerp(420, 520, p), lerp(1.45, 1.0, p));
    // a escuridão chega até a borda do quadro, primeiro do lado do sol
    const id = 'pl12t' + (UID++), k = 0.45 * d;
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0A0C18" stop-opacity="${r3(k * prog(d, 0.5, 1))}"/><stop offset="1" stop-color="#0A0C18" stop-opacity="${r3(k)}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
    return out(s, { vig: 1.0 + 0.6 * d });
  }

  // ---------------------------------------------------------------- 107. o brado e o espírito entregue (Lucas 23:46)
  function scBrado(t) {
    const vento = Math.sin(PI * prog(t, T_BRADO - 0.05, T_ENTREGA + 0.4)) * (0.8 + 0.2 * Math.sin(t * 5));
    const bow = kf(t, [[at(107), 0.15], [T_BRADO - 0.05, 0.15], [T_BRADO + 0.25, -0.35, EZ.over], [T_ENTREGA - 0.05, -0.3], [T_ESP + 0.35, 0.72], [T_ESP + 0.7, 0.6]]);
    let s = ceuEscuro(t, { vento, luz: 0.2 + 0.06 * Math.sin(t * 3) }) + monteChao(true);
    s += riscos(t, { n: 18, y0: 100, y1: 900, sp: 1500, c: '#8E94AE', op: 0.35 * vento, seed: 7 });
    s += comAro(cruzes('#000', bow) + olhando(t));
    const [sx, sy] = tremor(t, T_BRADO + 0.05, 14, 0.6);
    const z = 1.0 + 0.05 * prog(t, at(107), at(108)) + 0.05 * EZ.snap(prog(t, T_BRADO, T_BRADO + 0.2)) * (1 - prog(t, T_BRADO + 0.2, T_ENTREGA));
    return out(PL_DEFS + olhar(s, 960, 410, z, sx, sy), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 108. os soldados chegam (João 19:33)
  // O soldado da lança e o de guarda sobem a encosta até onde ficam no monteGente (a lança em pé na mão)
  const lancaEmPe = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 190)}" x2="${f1(x)}" y2="${f1(y - 330)}" stroke="#000" stroke-width="15" stroke-linecap="round"/><path d="M ${f1(x - 17)} ${f1(y - 330)} L ${f1(x)} ${f1(y - 392)} L ${f1(x + 17)} ${f1(y - 330)} Z" fill="#000"/>`;
  function soldadoSobe(t, de, ate, k, i, flip, t0, t1) {
    const p = E.inOut(prog(t, t0, t1)), anda = t > t0 && t < t1;
    return fig({ x: lerp(de[0], ate[0], p), y: lerp(de[1], ate[1], p), s: k, c: SOLDADO(i), t, flip, noShadow: true, walk: anda ? (t - t0) * 9 : null,
      armR: { to: [128, -190], hand: 'fist', prop: (x, y) => lancaEmPe(x, y), propBack: true } }).tudo;
  }
  function scSoldados(t) {
    let s = ceuEscuro(t, { luz: 0.2 }) + monteChao(true);
    const t0 = at(108) + 0.05, t1 = pw(108, 'ele') - 0.05;
    const gente = olhando(t) + soldadoSobe(t, [600, 800], [812, 612], 0.34, 1, false, t0 + 0.15, t1) + soldadoSobe(t, [1600, 780], [1130, 607], 0.36, 0, true, t0, t1 + 0.1);
    s += comAro(cruzes('#000', 0.6) + gente);
    const p = E.inOut(prog(t, at(108), at(109)));
    return out(PL_DEFS + olhar(s, lerp(1120, 1000, p), lerp(480, 450, p), lerp(1.05, 1.2, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 109. a lança, de longe (João 19:34)
  // O monteGente faz o golpe; ele começa a erguer a lança em seg(3) + 0,15 (o tempo do gancho), por isso o relógio
  // dele é deslocado para o erguer começar no começo desta frase.
  const DESL = seg(109) + 0.1 - (seg(3) + 0.15);
  function scLanca(t) {
    const T = T_PERF12;
    let s = ceuEscuro(t, { luz: 0.22 }) + monteChao(true);
    s += `<g transform="translate(-3 -2.4)">${monteGente(t - DESL, '#858FA9', 'plRim', T - DESL)}</g>` + monteGente(t - DESL, '#120D0F', 'plSil', T - DESL);
    const soco = t < T + 0.02 ? 0 : 0.28 * EZ.snap(prog(t, T + 0.02, T + 0.14)) * (1 - 0.6 * E.inOut(prog(t, T + 0.14, T + 0.9)));
    const z = 1.42 + 0.06 * prog(t, at(109), T) + soco + 0.08 * prog(t, T + 0.14, T_GOTA);
    const [sx, sy] = tremor(t, T + 0.1, 20, 0.5);
    let svg = PL_DEFS + olhar(s, lerp(1060, 1010, prog(t, at(109), T)), 420, z, sx, sy);
    const flash = prog(t, T + 0.08, T + 0.12) * (1 - prog(t, T + 0.12, T + 0.5));
    if (flash > 0) svg += `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(flash * 0.35)}"/>`;
    return out(svg, { vig: 1.5 });
  }

  // ---------------------------------------------------------------- "e saiu sangue e água": uma gota de água no escuro
  // Nada de sangue: corte para uma gota caindo num espelho de água escuro (a ponte para a bacia do bloco 13).
  const NIVEL = 690;
  function gotaCai(x, y, k) { return G(x, y, k, `<path d="M 0 -46 q -30 50 0 76 q 30 -26 0 -76 Z" fill="#BFE0FF" ${stk(5)}/><path d="M -8 0 q -4 12 4 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`); }
  function scGota(t) {
    const id = 'pl12g' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070C"/><stop offset="1" stop-color="#0C1320"/></linearGradient><rect x="-600" y="-600" width="3120" height="2300" fill="url(#${id})"/>`;
    s += brilho(960, 200, 700, 0.12, 'jzGlowW');
    // o espelho de água
    s += `<rect x="-600" y="${NIVEL}" width="3120" height="900" fill="#070B14"/><path d="M -600 ${NIVEL} L 2520 ${NIVEL}" stroke="#2A3A55" stroke-width="3" opacity="0.8"/>`;
    s += `<ellipse cx="960" cy="${NIVEL + 6}" rx="520" ry="28" fill="#5C7FA8" opacity="0.12"/>`;
    const tq = T_BATE - 0.55, p = prog(t, tq, T_BATE);
    if (t >= tq && t < T_BATE) { const y = lerp(-80, NIVEL - 28, E.in(p)); s += brilho(960, y, 90, 0.4, 'jzGlowW') + gotaCai(960, y, 1.3) + OP(0.25, `<g transform="translate(0 ${f1(2 * NIVEL + 40)}) scale(1 -0.35) translate(0 0)">${gotaCai(960, y, 1.3)}</g>`); }
    if (t >= T_BATE) {
      for (let i = 0; i < 4; i++) { const q = prog(t, T_BATE + i * 0.22, T_BATE + i * 0.22 + 1.3); if (q > 0 && q < 1) s += `<ellipse cx="960" cy="${NIVEL + 4}" rx="${f1(20 + 520 * E.out(q))}" ry="${f1(4 + 46 * E.out(q))}" fill="none" stroke="#CFE6FF" stroke-width="${f1(6 - 4 * q)}" opacity="${r3((1 - q) * 0.8)}"/>`; }
      const c = prog(t, T_BATE, T_BATE + 0.45);
      if (c < 1) for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.38; s += `<circle cx="${f1(960 + Math.sin(a) * 150 * c)}" cy="${f1(NIVEL - 140 * Math.sin(PI * c) * Math.cos(a * 0.7))}" r="${f1(9 - 5 * c)}" fill="#CFE6FF" ${stk(3)} opacity="${r3(1 - c * 0.6)}"/>`; }
      const j = prog(t, T_BATE + 0.12, T_BATE + 0.75); // a gotinha que pula de volta
      if (j > 0 && j < 1) s += gotaCai(960, NIVEL - 160 * Math.sin(PI * j), 0.55);
    }
    const z = 1.0 + 0.1 * E.inOut(prog(t, T_GOTA, K1 + 0.2));
    return out(olhar(s, 960, lerp(500, 600, E.inOut(prog(t, T_GOTA, T_BATE))), z), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_PLACA, f: scPilatos, ref: null, cut: true },
    { a: T_PLACA, b: at(102), f: scPintando, ref: [[seg(101), 'João 19:19']], cut: true },
    { a: at(102), b: at(103), f: scLinhas, ref: [[seg(102), 'João 19:20']], cut: true },
    { a: at(103), b: T_PROT, f: scProtGeral, ref: [[seg(103), 'João 19:21']], cut: true },
    { a: T_PROT, b: T_MAS, f: scProtCampo, ref: null, cut: true },
    { a: T_MAS, b: at(104), f: scProtContra, ref: null, cut: true },
    { a: at(104), b: T_FALA, f: (t) => scFirme(t, false), ref: [[seg(104), 'João 19:22']], cut: true },
    { a: T_FALA, b: at(105), f: (t) => scFirme(t, true), ref: null, cut: true },
    { a: at(105), b: T_FUSAO, f: scASos, ref: null, cut: true },
    { a: T_FUSAO, b: at(106), f: scPlacaCruz, ref: null },
    { a: at(106), b: T_TREVAS, f: scSol, ref: [[seg(106), 'Lucas 23:44-45']], cut: true },
    { a: T_TREVAS, b: at(107), f: scTrevas, ref: null, cut: true },
    { a: at(107), b: at(108), f: scBrado, ref: [[seg(107), 'Lucas 23:46']], cut: true },
    { a: at(108), b: at(109), f: scSoldados, ref: [[seg(108), 'João 19:33']], cut: true },
    { a: at(109), b: T_GOTA, f: scLanca, ref: [[seg(109), 'João 19:34']], cut: true },
    { a: T_GOTA, b: K1, f: scGota, ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons, no quadro em que a coisa acontece
  const som = [
    [K0, 'whoosh2', 0.32], [pw(101, 'mandou'), 'pano', 0.34],
    [T_PLACA + 0.05, 'baque', 0.4],
    [T_L[0] + 0.02, 'pincel', 0.42], [T_L[0] + 0.5, 'pincel', 0.3], [T_L[1] + 0.14, 'pincel', 0.42], [T_L[1] + 0.6, 'pincel', 0.3], [T_L[2] + 0.14, 'pincel', 0.42], [T_L[2] + 0.6, 'pincel', 0.3],
    ...T_LUZ.map((tl, i) => [tl, 'tinido_a', 0.3 + 0.04 * i]),
    [at(103), 'multidao', 0.2, at(104) - at(103)], [pw(103, 'protestaram'), 'pano', 0.3],
    [T_NAO + 0.1, 'pano', 0.45], [T_ESC2, 'tambor', 0.62],
    [at(105), 'projetor', 0.28, T_FUSAO - at(105) + 0.3], [T_FUSAO, 'vento_a', 0.3, at(106) - T_FUSAO + 0.3],
    [at(106), 'rajada', 0.42, at(107) - at(106)], [pw(106, 'brilhar') - 0.3, 'sugada', 0.36], [T_TREVAS + 0.22, 'sino_grave', 0.4],
    [at(107), 'vento_a', 0.38, at(108) - at(107)], [T_BRADO, 'rajada', 0.7, T_ENTREGA - T_BRADO + 0.4], [T_ESP + 0.35, 'sino_grave', 0.44],
    [at(108) + 0.1, 'passos_terra', 0.42],
    [seg(109) + 0.15, 'whoosh2', 0.26], [T_PERF12 + 0.02, 'lanca', 0.8], [T_PERF12 + 0.1, 'golpe', 1],
    [T_BATE, 'gota', 0.75],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 13
// Bloco 13: o fechamento (frases 110 a 116; João 19:11; 1 João 1:7). Termina em LIMITES[13] (AUDIO_END + 0,2); a tela
// final do app vem depois, no montar.cjs.
// Planos: a bacia no escuro, a gota e a câmera descendo até a água; as mãos de Pilatos na bacia, lentas; a memória a sós
// (sépia: Jesus de coroa e capa fala com calma, Pilatos ouve); Pilatos olhando as mãos molhadas; a cruz de longe com a
// luz quente voltando; o cartão de 1 João 1:7; hoje: uma pessoa na pia, à noite, e o amanhecer entrando pela janela; ela
// pega o celular, manda o vídeo para alguém e abre o app, que monta o plano.
const BLOCO_13 = (() => {
  const K0 = LIMITES[12], K1 = LIMITES[13];
  const wi = (i, k) => SEGS[i][4][k];
  // ---------------------------------------------------------------- tempos
  const T_GOTA = pw(110, 'volta');
  const T_MAIOR = wi(112, 12) - 0.15, T_MAIOR2 = wi(112, 16);
  const T_NADA = pw(113, 'nada');
  const T_JUST = pw(114, 'justamente') - 0.1, T_CARD = wi(114, 18) - 0.39, PASSO = (wi(114, 28) - wi(114, 18)) / 10;
  const T_LUZ = pw(115, 'é');
  const T_MANDA = pw(116, 'manda'), T_CEL = T_MANDA - 0.32, T_HOME = pw(116, 'ler') - 0.15, T_TAP = pw(116, 'pregaai') - 0.6, T_APP = pw(116, 'pregaai') - 0.2;

  // ---------------------------------------------------------------- peças
  // pessoa de hoje (o HOJE de jesus-dormiu-na-tempestade, com outro nome)
  const HOJE13 = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
  // a sacada de noite (como no fim do gancho), sem o monte: céu escuro, cidade apagada, a balaustrada
  const sacadaNoite = (t) => ceuFora(t, 1) + cidadeFora(true) + sacada() + `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#0A0C18" opacity="0.42"/>`;

  // ---------------------------------------------------------------- 110. "Agora volta pra água."
  function scBacia(t) {
    const id = 'pl13b' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06080E"/><stop offset="1" stop-color="#141A28"/></linearGradient><rect x="-800" y="-900" width="3520" height="2800" fill="url(#${id})"/>`;
    s += brilho(960, 520, 760, 0.16, 'jzGlowW') + brilho(960, 640, 420, 0.22 * pp(t, T_GOTA, 0.3));
    s += G(960, 620, 1, baciaGrande(t, { cai: [T_GOTA] }));
    // a câmera acompanha a gota e desce até a água; depois empurra
    const desce = E.inOut(prog(t, K0 + 0.15, T_GOTA + 0.1)), z = 1.22 + 0.2 * E.inOut(prog(t, T_GOTA, at(111) + 0.2));
    return out(olhar(s, 960, lerp(330, 600, desce), z, ...tremor(t, T_GOTA, 4, 0.2)), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- 111. as mãos de Pilatos na bacia, lentas
  function scMaos(t) {
    const fundo = `<g filter="url(#jzBlur7)">${sacadaNoite(t)}</g>`;
    const tS = pw(111, 'sangue'), mostra = E.inOut(prog(t, tS - 0.2, tS + 0.5));
    const tl = t * 0.42;
    const maoL = [lerp(lavaL(tl)[0], MAO.mostraL[0] + 10, mostra), lerp(lavaL(tl)[1], -214, mostra)], maoR = [lerp(lavaR(tl)[0], MAO.mostraR[0] - 10, mostra), lerp(lavaR(tl)[1], -212, mostra)];
    const face = { look: [0.05, 0.95], lid: 0.45, blink: piscar(t, 0.5), curve: -0.35, mw: 23, brow: [[-0.2, 0.15], [-0.2, 0.15]] };
    let s = fundo + pilatosBacia(t, PP, { maoL, maoR, face, agito: 0.45 * (1 - mostra), pingam: mostra, tilt: 5, bob: Math.sin(t * 1.4) * 2 });
    s += brilho(330, 560, 520, 0.18, 'jzGlowW');
    const z = lerp(1.85, 2.15, E.inOut(prog(t, at(111), at(112)))), cy = lerp(720, 690, prog(t, at(111), at(112)));
    return out(olhar(s, 548, cy, z), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- 112. a sós: "um pecado maior" (João 19:11), memória
  function sala112(t, pilatosWide) {
    let s = salaJulgamento(t);
    const voz = falaEntre(t, pw(112, 'que'), fim(112) - 1.6) * 0.6;
    s += fig({ x: 700, y: 1010, s: 1.0, c: JESUS_PURPURA, t, face: { espinhos: true, look: [0.7, 0.1], lid: 0.22, blink: piscar(t, 1.1), open: voz, curve: 0, mw: 20, brow: [[0, 0.1], [0, 0.1]] },
      armL: { to: [-104, -132], hand: 'mitt' }, armR: { to: [lerp(108, 70, voz > 0 ? 1 : 0.6), -150], hand: 'open' } }).tudo;
    s += fig({ x: 1210, y: 1010, s: 1.0, c: PILATOS, t, flip: true, bob: Math.sin(t * 2) * 2, face: { look: [0.75, 0.05], wide: 0.4 * pilatosWide, blink: pilatosWide > 0.5 ? 0 : piscar(t, 0.3), curve: -0.45, mw: 24, brow: [[-0.6 * (0.4 + pilatosWide), 0.35 + 0.3 * pilatosWide], [-0.6 * (0.4 + pilatosWide), 0.35 + 0.3 * pilatosWide]] },
      armL: { to: [-30, -228], hand: 'fist', front: true }, armR: { to: [36, -234], hand: 'fist', front: true } }).tudo;
    return s;
  }
  function scASos(t) {
    const p = E.inOut(prog(t, at(112), T_MAIOR));
    return memoria(olhar(sala112(t, 0), lerp(980, 840, p), 600, lerp(1.08, 1.3, p)), t, at(112));
  }
  function scPilatosOuve(t) {
    const w = E.out(prog(t, T_MAIOR2 - 0.1, T_MAIOR2 + 0.4));
    const z = 1.75 + 0.06 * prog(t, T_MAIOR, at(113)) + 0.12 * EZ.snap(prog(t, T_MAIOR2, T_MAIOR2 + 0.25));
    return memoria(olhar(sala112(t, w), 1180, 650, z), t, T_MAIOR, { semClarao: true });
  }

  // ---------------------------------------------------------------- 113. "A água não lavou nada."
  function scNada(t) {
    const treme = prog(t, T_NADA - 0.1, T_NADA + 0.2) * (1 - prog(t, T_NADA + 0.3, fim(113) + 0.3)) * Math.sin(t * 38) * 4;
    const face = { look: [0.05, 0.9], wide: 0.3 + 0.2 * prog(t, T_NADA, T_NADA + 0.3), blink: piscar(t, 0.8), curve: -0.6, mw: 24, brow: [[-0.85, 0.6], [-0.85, 0.6]] };
    let s = `<g filter="url(#jzBlur3)">${sacadaNoite(t)}</g>`;
    s += pilatosBacia(t, PP, { maoL: [MAO.mostraL[0] + treme, MAO.mostraL[1]], maoR: [MAO.mostraR[0] - treme, MAO.mostraR[1]], face, agito: 0.12, pingam: 1 - 0.5 * prog(t, T_NADA + 0.3, at(114)), tilt: 6, bob: Math.sin(t * 1.6) * 2 });
    s += brilho(240, 460, 520, 0.16, 'jzGlowW');
    const k = E.inOut(prog(t, at(113), at(114)));
    return out(olhar(s, lerp(600, 560, k), lerp(640, 600, k), lerp(1.25, 1.55, k) + 0.05 * EZ.snap(prog(t, T_NADA, T_NADA + 0.2))), { vig: 1.5 + 0.4 * prog(t, T_NADA, at(114)) });
  }

  // ---------------------------------------------------------------- 114. a cruz de longe, com a luz quente voltando
  function ceuLuz(t, luz) {
    const id = 'pl13c' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#11131F', '#3A2A3A', luz)}"/><stop offset="0.6" stop-color="${mix('#2A2D42', '#C0704A', luz)}"/><stop offset="1" stop-color="${mix('#4A4C5E', '#F2B66A', luz)}"/></linearGradient><rect x="-900" y="-900" width="3720" height="2600" fill="url(#${id})"/>`;
    return s + brilho(960, 470, 900, 0.25 + 0.6 * luz) + brilho(960, 520, 380, 0.5 * luz, 'jzGlowW');
  }
  function scLuz(t, perto) {
    const luz = perto ? lerp(0.55, 1, E.inOut(prog(t, T_JUST, T_CARD))) : lerp(0.08, 0.5, E.inOut(prog(t, at(114), T_JUST)));
    let s = ceuLuz(t, luz) + OP(1 - 0.4 * luz, monteChao(true)) + OP(0.4 * luz, monteChao(false) + `<rect x="-900" y="0" width="3720" height="1600" fill="#2A1612" opacity="0.55"/>`);
    s += monteGente(t, '#120D0F', 'plSil', 1e9);
    const z = perto ? 1.55 + 0.12 * E.inOut(prog(t, T_JUST, T_CARD)) : 1.0 + 0.1 * E.inOut(prog(t, at(114), T_JUST));
    return out(PL_DEFS + olhar(s, 960, perto ? 380 : 470, z), { vig: 1.3 - 0.3 * luz });
  }

  // ---------------------------------------------------------------- 115. hoje, na pia, à noite; o amanhecer entra
  // Cozinha: parede com azulejos, a janela (noite que vira amanhecer), a bancada com a cuba e a torneira. A pessoa fica
  // atrás da bancada; o corpo é desenhado antes da bancada e os braços depois, para as mãos ficarem por cima dela.
  const PIA = { y: 800, cx: 930, py: 1000 };
  function cozinha(t, luz) {
    let s = rect(-800, -600, 3520, 2400, mix('#20283A', '#B98E6A', luz * 0.7));
    s += rect(200, 430, 1500, 380, mix('#2A3448', '#D8C3A2', luz * 0.7));
    for (let x = 200; x <= 1700; x += 75) s += `<line x1="${x}" y1="430" x2="${x}" y2="800" stroke="${mix('#1E2638', '#B8A080', luz * 0.7)}" stroke-width="3"/>`;
    for (let y = 430; y <= 800; y += 75) s += `<line x1="200" y1="${y}" x2="1700" y2="${y}" stroke="${mix('#1E2638', '#B8A080', luz * 0.7)}" stroke-width="3"/>`;
    // a janela
    const jx0 = 1290, jx1 = 1650, jy0 = 140, jy1 = 470, id = 'pl13j' + (UID++);
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#0B1020', '#8FB0DA', luz)}"/><stop offset="0.6" stop-color="${mix('#121A30', '#F7D29C', luz)}"/><stop offset="1" stop-color="${mix('#1A2238', '#F3A15E', luz)}"/></linearGradient>`;
    s += `<rect x="${jx0}" y="${jy0}" width="${jx1 - jx0}" height="${jy1 - jy0}" fill="url(#${id})"/>`;
    s += `<path d="M ${jx0} 420 L ${jx0 + 80} 396 L ${jx0 + 160} 410 L ${jx0 + 250} 386 L ${jx1} 404 L ${jx1} ${jy1} L ${jx0} ${jy1} Z" fill="${mix('#070A14', '#5A3A3A', luz)}"/>`;
    if (luz > 0.01) s += `<circle cx="${jx0 + 230}" cy="${f1(lerp(500, 400, luz))}" r="34" fill="#FFE7A8" opacity="${r3(luz)}"/>`;
    s += `<rect x="${jx0}" y="${jy0}" width="${jx1 - jx0}" height="${jy1 - jy0}" fill="none" stroke="#3A3A44" stroke-width="20"/><rect x="${jx0}" y="${jy0}" width="${jx1 - jx0}" height="${jy1 - jy0}" fill="none" ${stk(6)}/><line x1="${(jx0 + jx1) / 2}" y1="${jy0}" x2="${(jx0 + jx1) / 2}" y2="${jy1}" stroke="#3A3A44" stroke-width="14"/><rect x="${jx0 - 24}" y="${jy1}" width="${jx1 - jx0 + 48}" height="22" rx="6" fill="#4A4A56" ${stk(5)}/>`;
    return s;
  }
  const facho = (luz) => (luz > 0.01 ? `<path d="M 1290 150 L 1650 150 L 1300 1500 L 200 1500 Z" fill="#FFD9A0" opacity="${r3(0.22 * luz)}" style="mix-blend-mode:screen"/>` + brilho(1470, 300, 520, 0.55 * luz) : '');
  function bancada(t, o = {}) {
    let s = `<rect x="160" y="${PIA.y}" width="1600" height="700" fill="#4E3E34" ${stk(7)}/><rect x="140" y="${PIA.y - 14}" width="1640" height="36" rx="8" fill="#D9D2C4" ${stk(6)}/>`;
    s += [520, 930, 1340].map((x) => `<rect x="${x - 170}" y="${PIA.y + 60}" width="340" height="400" rx="10" fill="none" stroke="#3A2E26" stroke-width="6"/><rect x="${x - 40}" y="${PIA.y + 90}" width="80" height="10" rx="5" fill="#C9A45A"/>`).join('');
    s += `<ellipse cx="${PIA.cx}" cy="${PIA.y - 2}" rx="210" ry="16" fill="#8A929C" ${stk(5)}/><ellipse cx="${PIA.cx}" cy="${PIA.y + 1}" rx="190" ry="10" fill="#5E6670"/>`;
    // a torneira, do lado direito da cuba, e o pingo
    s += `<path d="M 1150 ${PIA.y - 10} V 690 Q 1150 660 1120 660 L 1085 660 Q 1072 660 1072 676" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="M 1150 ${PIA.y - 10} V 690 Q 1150 660 1120 660 L 1085 660 Q 1072 660 1072 676" fill="none" stroke="#B9C0C8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (o.pinga) { const ph = (t * 0.9) % 1; s += `<path d="M 1072 ${f1(688 + ph * ph * 110)} q -7 11 0 17 q 7 -6 0 -17 Z" fill="#AAD1FF" ${stk(3)} opacity="${r3(1 - ph * 0.3)}"/>`; }
    if (o.celular) s += celular(o.celular[0], o.celular[1], 0.36, telaChat(t, 1e9), 90);
    return s;
  }
  function pessoa(t, o) {
    return fig({ x: PIA.cx, y: PIA.py, s: 1.2, c: HOJE13, t, noShadow: true, bob: Math.sin(t * 1.7) * 2, face: o.face, tilt: o.tilt || 0, hx: o.hx || 0, armL: o.armL, armR: o.armR });
  }
  function scPia(t) {
    const luz = E.inOut(prog(t, T_LUZ - 0.05, T_LUZ + 1.3)), alivio = E.inOut(prog(t, T_LUZ + 0.2, T_LUZ + 1.2));
    let s = cozinha(t, luz);
    const desce = alivio;
    const maoL = [lerp(-46, -60, desce), lerp(-250, -220, desce)], maoR = [lerp(52, 64, desce), lerp(-246, -218, desce)];
    const face = { look: [lerp(0, 0.6, alivio), lerp(0.9, -0.15, alivio)], lid: lerp(0.3, 0.12, alivio), blink: piscar(t, 2.2), curve: lerp(-0.5, 0.35, alivio), mw: 24,
      brow: [[lerp(-0.7, -0.1, alivio), lerp(0.45, 0.15, alivio)], [lerp(-0.7, -0.1, alivio), lerp(0.45, 0.15, alivio)]] };
    const L = pessoa(t, { face, tilt: lerp(6, -4, alivio), hx: 6 * alivio, armL: { to: maoL, hand: 'open' }, armR: { to: maoR, hand: 'open' } });
    s += L.tras + L.corpo + L.ombros + L.cabeca + bancada(t, { pinga: true, celular: [1290, PIA.y - 22] }) + L.bracoL + L.bracoR;
    // gotas que caem das mãos molhadas, à noite
    const mx = PIA.cx, my = PIA.py - 1.2 * 230;
    if (alivio < 0.9) s += gotas(t, mx - 55, my, 2, 1.1, 0.3, true, 1 - alivio) + gotas(t, mx + 62, my, 2, 1.1, 0.7, true, 1 - alivio);
    s += `<rect x="-800" y="-600" width="3520" height="2400" fill="#060914" opacity="${r3(0.42 * (1 - luz))}"/>` + facho(luz);
    const z = lerp(1.12, 1.32, E.inOut(prog(t, at(115), T_LUZ))) - 0.12 * E.inOut(prog(t, T_LUZ, T_LUZ + 1.2));
    return out(olhar(s, lerp(930, 1010, alivio), lerp(600, 560, alivio), z), { vig: 1.4 - 0.4 * luz });
  }

  // ---------------------------------------------------------------- 116. o celular: mandar o vídeo e abrir o app
  // tela do chat (coordenadas da tela do celular: x -64 a 64, y -128 a 128): sem texto legível, só balões e o vídeo
  function telaChat(t, tEnvio) {
    let g = `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#EFEAE2"/><path d="M -64 -118 Q -64 -128 -54 -128 L 54 -128 Q 64 -128 64 -118 L 64 -100 L -64 -100 Z" fill="${C.b500}"/>`;
    g += `<circle cx="-48" cy="-114" r="8" fill="#FFFFFF" opacity="0.9"/><rect x="-34" y="-118" width="44" height="7" rx="3.5" fill="#FFFFFF" opacity="0.85"/>`;
    g += `<rect x="-58" y="-90" width="74" height="24" rx="8" fill="#FFFFFF"/><rect x="-52" y="-84" width="56" height="4" rx="2" fill="#C9C2B6"/><rect x="-52" y="-76" width="38" height="4" rx="2" fill="#C9C2B6"/>`;
    g += `<rect x="-8" y="-58" width="66" height="18" rx="8" fill="#CFE3FA"/><rect x="-2" y="-51" width="48" height="4" rx="2" fill="#8FB4DE"/>`;
    const k = E.inOut(prog(t, tEnvio + 0.05, tEnvio + 0.45)), y = lerp(56, -30, k);
    // o vídeo: anexado no campo de baixo e, enviado, sobe para a conversa
    const vw = lerp(44, 74, k), vh = lerp(30, 52, k), vx = lerp(-56, 58 - 74, k);
    g += `<g opacity="${r3(t < tEnvio - 1.2 ? 0 : 1)}"><rect x="${f1(vx)}" y="${f1(y)}" width="${f1(vw)}" height="${f1(vh)}" rx="6" fill="#1E1418"/><path d="M ${f1(vx + vw / 2 - 6)} ${f1(y + vh / 2 - 8)} l 14 8 l -14 8 Z" fill="#FFFFFF"/></g>`;
    if (t > tEnvio + 0.6) g += `<path d="M 30 ${f1(-30 + 56)} l 3 3 l 6 -7 M 36 ${f1(-30 + 56)} l 3 3 l 6 -7" stroke="${C.b500}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    const rp = E.out(prog(t, tEnvio + 1.4, tEnvio + 1.7));
    if (rp > 0) g += `<g opacity="${r3(rp)}"><rect x="-58" y="34" width="${f1(40 * rp)}" height="22" rx="8" fill="#FFFFFF"/><path d="M -38 50 c -8 -6 -10 -12 -5 -15 c 3 -2 5 0 5 2 c 0 -2 2 -4 5 -2 c 5 3 3 9 -5 15 Z" fill="#E0505E"/></g>`;
    // o campo de digitar e o botão de enviar (pulsa no toque)
    g += `<rect x="-60" y="96" width="94" height="24" rx="12" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>`;
    const tp = Math.sin(PI * prog(t, tEnvio - 0.05, tEnvio + 0.25));
    g += `<circle cx="48" cy="108" r="${f1(12 * (1 - 0.15 * tp))}" fill="${C.b500}"/><path d="M 42 102 L 56 108 L 42 114 L 45 108 Z" fill="#FFFFFF"/>`;
    if (tp > 0.01) g += `<circle cx="48" cy="108" r="${f1(12 + 18 * prog(t, tEnvio - 0.05, tEnvio + 0.3))}" fill="none" stroke="${C.b500}" stroke-width="3" opacity="${r3(tp)}"/>`;
    return g;
  }
  // a tela inicial com os ícones; o do PregaAI pulsa e é tocado
  function telaInicio(t, tTap) {
    let g = `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#3E5A7A"/><rect x="-64" y="-128" width="128" height="256" rx="10" fill="url(#jzFade)" opacity="0.6"/>`;
    const cores = ['#E5A04A', '#6E8A4E', '#C0566A', '#5A7A8E', '#8E6AB0', '#D9B46A', '#4A8EC0', '#B0704A', '#7AA0A0', '#C9A45A', '#6A6A8E'];
    let k = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const x = -44 + c * 44, y = -96 + r * 50;
      if (r === 2 && c === 1) { const pu = 1 + 0.08 * Math.sin(t * 8) * (t < tTap ? 1 : 0) + 0.12 * Math.sin(PI * prog(t, tTap, tTap + 0.25)); g += `<g transform="translate(${x} ${y}) scale(${r3(pu)})"><rect x="-17" y="-17" width="34" height="34" rx="9" fill="#FFFFFF"/><svg x="-14" y="-7" width="28" height="14" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg></g>`; if (t > tTap - 0.05) g += `<circle cx="${x}" cy="${y}" r="${f1(10 + 26 * prog(t, tTap, tTap + 0.35))}" fill="#FFFFFF" opacity="${r3(0.5 * (1 - prog(t, tTap, tTap + 0.35)))}"/>`; }
      else g += `<rect x="${x - 17}" y="${y - 17}" width="34" height="34" rx="9" fill="${cores[k++ % cores.length]}"/>`;
    }
    return g;
  }
  // a tela do app (telaApp de jesus-dormiu-na-tempestade/cenas/4.js): o peixe e o nome, "Seu plano" e os dias marcando
  function telaApp(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    const lg = E.out(prog(lt, 0, 0.4));
    g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Seu plano</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }
  const telaDe = (t) => (t < T_HOME ? telaChat(t, T_MANDA) : t < T_APP ? telaInicio(t, T_TAP) : telaApp(t, T_APP + 0.05));
  // a mão segurando o celular de perto (maoCelular de jesus-dormiu-na-tempestade/cenas/4.js)
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE13.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE13.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE13.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  function scPega(t) {
    let s = cozinha(t, 1);
    const t0 = at(116), cel = [1150, PIA.y - 22];
    const alvo = [(cel[0] - PIA.cx) / 1.2, (cel[1] - PIA.py) / 1.2];
    const pega = t > t0 + 0.75;
    const mao = kf2(t, [[t0 + 0.1, [64, -218]], [t0 + 0.7, alvo], [t0 + 0.85, alvo], [t0 + 1.4, [40, -232]]]);
    const tela = telaChat(t, 1e9);
    const face = { look: [lerp(0.6, 0.2, prog(t, t0, t0 + 0.6)), 0.8], lid: 0.12, blink: piscar(t, 0.6), curve: 0.35, mw: 24, brow: [[-0.1, 0.15], [-0.1, 0.15]] };
    const L = pessoa(t, { face, tilt: -3, armL: { to: [-60, -220], hand: 'open' }, armR: { to: mao, hand: 'mitt', prop: pega ? (x, y) => celular(x - 4, y - 46, 0.4, tela, -8) : null } });
    s += L.tras + L.corpo + L.ombros + L.cabeca + bancada(t, { celular: pega ? null : cel }) + L.bracoL + L.bracoR + facho(1);
    const z = 1.0 + 0.12 * E.inOut(prog(t, t0, T_CEL)) + 0.04 * EZ.snap(prog(t, t0, t0 + 0.3));
    return out(olhar(s, lerp(1000, 1040, prog(t, t0, T_CEL)), 570, z), { vig: 1.0 });
  }
  function scTela(t, app) {
    let s = rect(-600, -500, 3120, 2100, '#C99A6E') + brilho(1500, 200, 900, 0.6) + brilho(960, 520, 700, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaDe(t));
    const a = app ? T_APP : T_CEL, b = app ? K1 : T_APP;
    const z = (app ? 1.05 : 1.0) + 0.08 * E.inOut(prog(t, a, b)) + 0.04 * EZ.snap(prog(t, a, a + 0.3)) + (app ? 0 : 0.05 * Math.sin(PI * prog(t, T_MANDA - 0.05, T_MANDA + 0.4)));
    return out(cam(s, 960, 470, z, 0, app ? 30 : 10), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: at(111), f: scBacia, ref: null },
    { a: at(111), b: at(112), f: scMaos, ref: null, cut: true },
    { a: at(112), b: T_MAIOR, f: scASos, ref: [[seg(112), 'João 19:11']], cut: true },
    { a: T_MAIOR, b: at(113), f: scPilatosOuve, ref: null, cut: true },
    { a: at(113), b: at(114), f: scNada, ref: null, cut: true },
    { a: at(114), b: T_JUST, f: (t) => scLuz(t, false), ref: null, cut: true },
    { a: T_JUST, b: T_CARD, f: (t) => scLuz(t, true), ref: null, cut: true },
    { a: T_CARD, b: at(115), f: (t) => cartaoVersiculo(t, T_CARD, 'O sangue de Jesus, seu Filho,|nos purifica de todo pecado', '1 JOÃO 1:7', { passo: PASSO }), ref: null, cut: true },
    { a: at(115), b: at(116), f: scPia, ref: null, cut: true },
    { a: at(116), b: T_CEL, f: scPega, ref: null, cut: true },
    { a: T_CEL, b: T_APP, f: (t) => scTela(t, false), ref: null, cut: true },
    { a: T_APP, b: K1, f: (t) => scTela(t, true), ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons
  const som = [
    [T_GOTA, 'gota', 0.7], [T_GOTA + 0.05, 'agua', 0.18],
    [at(111) + 0.05, 'lavar', 0.42, at(112) - at(111) - 0.2],
    [at(112), 'projetor', 0.26, at(113) - at(112)], [T_MAIOR2, 'coracao', 0.48],
    [at(113) + 0.4, 'gota', 0.4], [at(113) + 1.0, 'gota', 0.34], [T_NADA + 0.1, 'gota', 0.3],
    [at(114) + 0.3, 'riser', 0.25], [T_JUST, 'ceu_abre', 0.4],
    [wi(114, 18), 'tambor', 0.5], [wi(114, 21), 'baque', 0.22], [wi(114, 25), 'baque', 0.22], [wi(114, 28), 'baque', 0.3],
    [at(115) + 0.1, 'agua', 0.25], [at(115) + 1.0, 'gota', 0.3], [at(115) + 2.1, 'gota', 0.26], [T_LUZ, 'ceu_abre', 0.4], [T_LUZ + 0.5, 'passaros', 0.22, at(116) - T_LUZ + 1],
    [at(116) + 0.8, 'toque', 0.35], [T_CEL, 'whoosh2', 0.3], [T_MANDA, 'toque', 0.45], [T_MANDA + 0.1, 'whoosh2', 0.28], [T_MANDA + 1.4, 'notificacao', 0.4],
    [T_TAP, 'toque', 0.42], [T_APP, 'whoosh2', 0.28], ...[0, 1, 2, 3, 4].map((i) => [T_APP + 0.05 + 1.1 + i * 0.35, 'toque', 0.25]),
  ];
  return { cenas, som };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas, ...BLOCO_10.cenas, ...BLOCO_11.cenas, ...BLOCO_12.cenas, ...BLOCO_13.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
// (função, como o tempos_som.cjs espera)
const SOM = () => [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som, ...BLOCO_10.som, ...BLOCO_11.som, ...BLOCO_12.som, ...BLOCO_13.som];
