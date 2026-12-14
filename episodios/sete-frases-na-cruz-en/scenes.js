// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/sete-frases-na-cruz-en/montar.cjs`.
// ====================================================================== comum.js
// Peças comuns do longo "The 7 sentences of Jesus on the cross" (16:9, 1920×1080, inglês), carregadas antes dos blocos
// de cenas pelo montar.cjs. A base é o comum.js de pilatos-lavou-as-maos-en (Pilatos, o Pretório, a bacia, os rolos e os
// cartões servem aqui também); as peças da cruz (o Gólgota de perto, Jesus crucificado em silhueta, os dois criminosos,
// Maria, João, o véu do templo) estão na seção 11, no fim. Mesmo padrão do comum.js de jesus-dormiu-na-tempestade e me-afastei-de-deus. O boneco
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
// de quem vê); nada na tela que a Bíblia não diga; texto escrito só nos cartões (versículo, frase, mapa), em inglês.
// Jesus na cruz: sempre em silhueta (crucificado()), sem rosto e sem expressão; os pregos não aparecem.
//
// ÍNDICE (assinaturas; o = objeto de opções, tudo opcional salvo dito o contrário)
//  1. limites e fala
//     BLOCOS[k - 1]               1ª frase do bloco k (12 blocos: as 11 partes do roteiro, com a 3ª dividida em 21-36 e 37-48)
//     LIMITES[k]                  início do bloco k + 1 (bloco k vai de LIMITES[k - 1] a LIMITES[k])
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
// 12 blocos: as partes do roteiro (PARTS), com a 3ª (21 a 48) dividida em 21-36 (Getsêmani a Pilatos) e 37-48 (o açoite ao
// caminho); o bloco 7 é a pausa do app (71-72); o 12 termina no fim da fala
const BLOCOS = [0, 13, 21, 37, 49, 60, 71, 73, 81, 90, 98, 113];
const LIMITES = [0, ...BLOCOS.slice(1).map((i) => SEGS[i][0] - 0.25), AUDIO_END + 0.2];
// abertura da boca de quem fala a frase i (ou um trecho dela), medida na narração
const bocaDe = (t, i) => falar(t, seg(i), fim(i));
const falaEntre = (t, a, b) => falar(t, a, b);
// palavra exata com folga para o gesto chegar junto. Lê o início de cada palavra direto do SEGS (5º item), e não do
// wordTime do lib.js, porque o CHUNKS que ele usa só nasce no index.html depois do scenes.js: assim o wt também
// funciona na hora em que o bloco carrega (na lista som, numa constante). Sem a palavra, devolve o início da frase.
// Versão em inglês: 'palavra#2' pega a 2ª vez que a palavra aparece na frase; palavra que não existe na frase é erro.
function wt(i, w, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const [pal, nth] = w.split('#'), n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(pal);
  let vez = Number(nth || 1);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo && --vez === 0) return ts[k] + d;
  console.error(`ERRO: palavra "${w}" não está na frase ${i}`);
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
function monteGente(t, col, filt, T = 1e9) {
  const parada = T > 1e8; // sem T: o soldado só segura a lança em pé
  let s = cruzSil(690, 600, 0.5, col) + cruzSil(1230, 600, 0.5, col, { bow: -0.6 }) + cruzSil(CRUZ.x, CRUZ.base, CRUZ.s, col, { placa: true });
  // o soldado da lança, à direita da cruz do meio: a lança em pé; ele ergue, aponta e perfura o lado (João 19:34)
  const S = { x: 1130, y: 607, s: 0.36 };
  const alvo = [(S.x - LADO[0]) / S.s, (LADO[1] - S.y) / S.s]; // no espaço do soldado (espelhado)
  const om = [84, -292], dA = Math.hypot(alvo[0] - om[0], alvo[1] - om[1]), u0 = [(alvo[0] - om[0]) / dA, (alvo[1] - om[1]) / dA], aT = Math.atan2(u0[1], u0[0]);
  const mira = [alvo[0] - u0[0] * 440, alvo[1] - u0[1] * 440], fura = [alvo[0] - u0[0] * 330, alvo[1] - u0[1] * 330];
  const mao = parada ? [128, -190] : kf2(t, [[T - 1.4, [128, -190]], [T - 0.2, mira], [T - 0.02, mira], [T + 0.12, fura, EZ.snap]]);
  const ang = parada ? -PI / 2 : kf(t, [[T - 1.4, -PI / 2], [T - 0.3, aT]]), u = [Math.cos(ang), Math.sin(ang)];
  const ponta = [mao[0] + u[0] * 330, mao[1] + u[1] * 330], cabo = [mao[0] - u[0] * 190, mao[1] - u[1] * 190];
  const sobe = parada ? 0 : prog(t, T - 1.4, T - 0.3);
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
const ROLOS = [{ nome: 'Matthew', x: 330 }, { nome: 'Mark', x: 750 }, { nome: 'Luke', x: 1170 }, { nome: 'John', x: 1590 }];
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
// Cartão de capítulo (cena inteira, devolve out()): fundo escuro e quente, a medalha dourada com o número n
// que entra com um estalo, o rótulo "THE FIRST SENTENCE" (o.rotulo troca) e o texto embaixo, escrita palavra por palavra (Gasoek One,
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
  s += `<g transform="translate(960 270) scale(${r3(sc)})" opacity="${r3(op)}">${medalha(String(n), 128)}</g>`;
  s += `<text x="960" y="480" text-anchor="middle" font-family="Gasoek One" font-size="46" letter-spacing="6" fill="#E4B750" opacity="${r3(op)}">${o.rotulo || `THE ${ORD[n - 1]} SENTENCE`}</text>`;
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
// Tela final (a dos curtos desde 2026-11-30; neste longo, pedido do Giovanni em 2026-12-04): o logo do PregaAI uma vez
// só, "Faça seu plano sob medida", o selo oficial da Google Play e o endereço do iPhone, centralizados no 16:9, sem as
// referências e sem o cartão com o ícone. Mesma animação do cartaoPlano() de me-afastei-de-deus/cenas/curto.js.
function telaFinal(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), gp = pop(lt, 1.4, 0.45), ip = E.out(prog(lt, 1.7, 2.1)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  const html = `<div class="end" style="left:0;right:0;width:auto;top:200px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:48px;font-size:72px">Your Bible reading plan, made for you</div>
    <div style="display:flex;justify-content:center;align-items:center;gap:40px;margin-top:56px">
      <img src="assets/app-store-badge-en.svg" style="height:150px;width:auto;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
      <img src="assets/google-play-badge-en.png" style="height:225px;width:auto;margin:-37px;opacity:${f1(clamp(gp) * 100) / 100};transform:scale(${f1(gp * 100) / 100})">
    </div>
    <div class="end-web" style="${up(ip)};margin-top:36px">Search <b>PregaAI</b></div>
  </div>
  <div class="legal" style="left:0;right:0;width:auto;opacity:${lg}">Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.</div>`;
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
  s += reg('M 660 110 L 1250 100 L 1290 360 L 700 380 C 690 300 670 200 660 110 Z', 'GALILEE', '#9DBF7A', kG, 960, 250);
  s += reg('M 730 520 L 1180 500 L 1170 840 L 790 850 C 770 720 750 620 730 520 Z', 'JUDEA', '#D9B46A', kJ, 930, 805);
  // o lago, o rio e o mar Morto
  s += `<ellipse cx="1200" cy="270" rx="44" ry="66" fill="#7FB2D6" ${stk(5)}/>`;
  s += `<path d="M 1200 334 C 1180 400 1225 450 1195 510 C 1170 560 1215 600 1195 640" fill="none" stroke="#7FB2D6" stroke-width="10" stroke-linecap="round"/>`;
  s += `<ellipse cx="1195" cy="720" rx="40" ry="96" fill="#8FB8C8" ${stk(5)}/>`;
  // Jerusalém
  const pn = clamp(o.pino ?? 1);
  if (pn > 0.01) {
    const [jx, jy] = MAPA_PL.jerusalem, k = EZ.over(pn);
    s += `<circle cx="${jx}" cy="${jy}" r="${f1(30 * k)}" fill="#C0392B" opacity="0.25"/>` + G(jx, jy, k, `<path d="M 0 0 C -26 -30 -26 -62 0 -62 C 26 -62 26 -30 0 0 Z" fill="#C0392B" ${stk(5)}/><circle cx="0" cy="-42" r="9" fill="#FFF"/>`);
    s += `<text x="${jx}" y="${jy + 52}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="34" fill="#4A3018" stroke="#EEDDB8" stroke-width="7" paint-order="stroke" opacity="${r3(pn)}">Jerusalem</text>`;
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
  s += `<text x="960" y="470" text-anchor="middle" font-family="Gasoek One" font-size="58" letter-spacing="7" fill="#E4B750" opacity="${r3(op)}">ATTEMPT ${n}</text>`;
  const linhas = titulo.split('|').map((x) => x.trim()), palavras = linhas.map((l) => l.split(' ')), total = palavras.flat().length; let k = 0;
  linhas.forEach((l, li) => {
    let txt = '';
    palavras[li].forEach((w) => { const a = clamp(prog(T, 0.45 + (k / total) * 0.8, 0.6 + (k / total) * 0.8)); k++; txt += `<tspan opacity="${r3(a)}">${w} </tspan>`; });
    s += `<text x="960" y="${640 + li * 118}" text-anchor="middle" font-family="Gasoek One" font-size="104" fill="#FFF6E8" stroke="#1E1418" stroke-width="12" paint-order="stroke">${txt}</text>`;
  });
  const z = 1 + 0.045 * prog(T, 0, 3) + 0.03 * (1 - EZ.snap(prog(T, 0.2, 0.4)));
  return out(cam(s, 960, 540, z, tx, ty), { vig: 1.3 });
}

// ====================================================================== 11. a cruz (peças deste episódio)
//  ORD[n - 1]                         'FIRST' ... 'SEVENTH' (rótulo do capitulo(): `THE ${ORD[n - 1]} SENTENCE`)
//  escurece(svg, k)                   escurece o que está dentro (k de 0 a 1; 0,55 = metade da luz), puxando para o azul:
//                                     para gente e cenário colorido debaixo das trevas (meio-dia às três)
//  personagens: MARIA, JOAO (o discípulo amado, jovem, sem barba), PEDRO, JUDAS, SERVO (o servo do sumo sacerdote),
//    SIMAO (de Cirene), CENTURIAO, JESUS_ESCARLATE (Mateus 27:28), MULHER_J(i) (as mulheres de Jerusalém e as que estavam
//    perto da cruz), LADRAO(0) (o que insulta), LADRAO(1) (o que pede), SUMO (o sumo sacerdote, para o véu)
//  GOL: as medidas do Gólgota de perto (cenário 1920 × 1080; desenha de x -900 a 2820 e y -900 a 1800)
//    GOL.J = { x: 960, y: 600, s: 0.82 }  os pés de Jesus na cruz do meio (a cruz é desenhada em volta desse ponto)
//    GOL.L[0] = { x: 330, ... }, GOL.L[1] = { x: 1590, ... }  os pés dos dois criminosos (0 à esquerda, 1 à direita)
//    GOL.CHAO = 880                        onde as cruzes entram no chão; quem está de pé perto da cruz pisa de y 960 a
//                                          1150 (s 0,8 a 1,1); mais perto da câmera, y 1150 a 1400
//    naCruz(P, x, y)                       ponto (x, y) do espaço da cruz P (pés em (0, 0); ombros y -292; cabeça -398;
//                                          mãos em (±268, -327); topo da cruz -610; placa -566) -> cenário
//    ex.: naCruz(GOL.J, 0, -398) = a cabeça de Jesus (960, 274); naCruz(GOL.L[1], 0, -398) = a cabeça do criminoso 1
//  crucificado(t, o)                  Jesus na cruz em silhueta, com o contorno de luz (devolve svg no cenário).
//    o: x, y, s (os pés; padrão GOL.J), col (silhueta), aro (cor do contorno; false sem), cabeca (0 erguida a 1 caída;
//    padrão 0,45), olha (-1 a 1: vira o rosto para a esquerda ou a direita; o perfil do nariz aparece), boca (0 a 1: o
//    queixo desce, para quando ele fala; use bocaDe(t, i)), respira (1), placa (true), cruz (true)
//  ladraoCruz(t, i, o)                o criminoso i na cruz, colorido (fig + cruz de madeira). o: face {…} do fig (look,
//    open, brow, curve, blink…), hx, tilt, lean (o corpo pende para o lado), x, y, s (padrão GOL.L[i])
//  cruzMadeira(o)                      a cruz de madeira colorida no espaço da cruz (o.alta: com o topo acima da trave)
//  placaTres(t, k, luz)                a placa das três escritas (João 19:19-20), centro em (0, 0), 900 × 330 (traços,
//                                     sem letra de verdade); k = [h, l, g] quanto de cada linha já está pintado (0 a 1);
//                                     luz = [h, l, g] cada linha acesa em dourado. Na cruz vai com escala 0,2.
//  golgota(t, o)                      o Gólgota de perto: { ceu, chao, cruzes, jesus, ladroes, tudo }. o: d (escuridão 0 a
//    1), sol ([x, y] ou false; padrão [1310, 170]), vento (0 a 1), jesus {…} (opções do crucificado), ladrao [{…}, {…}]
//    (opções de cada ladraoCruz), ladroes (false: sem os dois), cidade (true: o muro da cidade ao longe, João 19:20)
//    Componha: g.ceu + g.chao + (gente atrás das cruzes) + g.cruzes + (gente na frente). Com d > 0, passe a gente por
//    escurece(svg, 0.5 * d) para ficar na mesma luz.
//  veu(t, o)                          o véu do templo (Êxodo 26:31; Mateus 27:51): { fundo, cortina, tudo }. Cenário com
//    o véu pendurado de x 380 a 1540 e de y -120 ao piso (y 980), entre duas colunas (x 290 e 1630). o: rasgo (0 a 1: o
//    rasgo descendo do alto ao chão no meio), abre (0 a 1: as duas metades se afastando), luz (0 a 1: a luz do Lugar
//    Santíssimo atrás), treme (0 a 1: o terremoto balança o pano). VEU = { x0, x1, y0, y1, cx } (as medidas).
//    Atrás do véu, quando ele abre: luz, só (nada desenhado do Lugar Santíssimo).
//  SONS feitos no som.py deste episódio (além da biblioteca): rasgo (o pano rasgando de cima a baixo; dê a duração:
//    [t, 'rasgo', vol, dur]), terremoto (ronco grave, com duração), golpe, marca, junta, fim, gota, rajada (com duração),
//    voo (com duração).
const ORD = ['FIRST', 'SECOND', 'THIRD', 'FOURTH', 'FIFTH', 'SIXTH', 'SEVENTH'];
function escurece(svg, k) {
  if (k <= 0.01) return svg;
  const id = 'sfEsc' + (UID++), a = r3(1 - 0.62 * clamp(k)), b = r3(1 - 0.5 * clamp(k));
  return `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${a} 0 0 0 0  0 ${a} 0 0 0  0 0 ${b} 0 0.02  0 0 0 1 0"/></filter><g filter="url(#${id})">${svg}</g>`;
}

// ---------------------------------------------------------------------- personagens da cruz
// Maria, mãe de Jesus: véu azul na cabeça, túnica azul-acinzentada.
const MARIA = { skin: '#C68B59', hair: '#4A3426', hairType: 'cloth', cloth: '#3F5F9E', band: '#2E4A7E', robe: '#7C8CB0', sash: '#5A6A8E', shoe: '#5A3A22', blush: 0.15 };
// João, "o discípulo a quem Jesus amava" (João 19:26): jovem, sem barba, túnica ocre.
const JOAO = { skin: '#D7A577', hair: '#3A2A1E', hairType: 'short', robe: '#B5703A', sash: '#7B5A3A', shoe: '#4A3222', blush: 0.2 };
const PEDRO = { skin: '#C68B59', hair: '#5A4A3E', hairType: 'short', beard: true, beardLen: 18, robe: '#6A7A5A', sash: '#4A3A2A', shoe: '#4A3222' };
const JUDAS = { skin: '#C68B59', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 8, robe: '#A8924A', sash: '#5A4A2A', shoe: '#4A3222', browCol: '#1E1612' };
// o servo do sumo sacerdote (João 18:10)
const SERVO = { skin: '#B98256', hair: '#2A1D16', hairType: 'short', robe: '#8C8470', sash: '#5A5242', shoe: '#4A3222' };
// Simão de Cirene (Marcos 15:21), que vinha do campo
const SIMAO = { skin: '#8A5A36', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 10, robe: '#B49A6A', sash: '#6B4A33', shoe: '#4A3222' };
// o centurião (Marcos 15:39): o soldado com o penacho no capacete e a capa
const CENTURIAO = { ...SOLDADO(1), beard: false, plume: true, cloak: '#7A1F2A' };
// Jesus com o manto vermelho dos soldados (Mateus 27:28; scarlet robe na BSB); a coroa é face { espinhos: true }
const JESUS_ESCARLATE = { ...JESUS, cloak: '#A3283A' };
const MULHER_J = (i) => ({ skin: ['#C68B59', '#D7A577', '#B98256', '#E0AC69'][i % 4], hair: '#3A2A1E', hairType: 'cloth',
  cloth: ['#D8C3A0', '#B9A27E', '#C9B8D8', '#E6D2B0'][i % 4], band: ['#7B6A52', '#8E2F45', '#5B3F7A', '#2E5A9E'][i % 4],
  robe: ['#8A6A5A', '#6E7F96', '#9A7A8A', '#7E8A6A'][i % 4], sash: '#7B6A52', shoe: '#4A3222', blush: 0.2 });
// os dois criminosos (Lucas 23:32-33, 39-43): 0 o que insulta, 1 o que pede
const LADRAO = (i) => (i === 0
  ? { skin: '#B98256', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 6, robe: '#7A6A58', sash: '#4A3A2A', shoe: '#3A2A1E', browCol: '#1E1612', browW: 12 }
  : { skin: '#C68B59', hair: '#3A2A1E', hairType: 'short', beard: true, beardLen: 12, robe: '#8A7A64', sash: '#5A4A3A', shoe: '#3A2A1E', browCol: '#2A1D16' });
// o sumo sacerdote (Hebreus 9:7): turbante claro, barba longa, túnica azul com a faixa dourada
const SUMO = { skin: '#C68B59', hair: '#9C958C', hairType: 'cloth', cloth: '#F4EEE0', band: '#2E5A9E', beard: true, beardLen: 22, robe: '#2E4A8E', sash: '#E4B750', trim: '#E4B750', shoe: '#4A3222', browCol: '#6A625C' };

// ---------------------------------------------------------------------- o Gólgota de perto
const GOL = { J: { x: 960, y: 600, s: 0.82 }, L: [{ x: 330, y: 650, s: 0.72 }, { x: 1590, y: 650, s: 0.72 }], CHAO: 880 };
const naCruz = (P, x, y) => [P.x + x * P.s, P.y + y * P.s];
// a placa das três escritas (João 19:19-20): traços em três estilos, não são letras de verdade (a 1ª da direita para a
// esquerda, aramaico/hebraico; a 2ª de traços retos com serifa, latim; a 3ª de traços curvos, grego)
const PLW = 900, PLH = 330, PL_LY = [-100, 0, 100];
const PL_MOLDE = [
  ['M 0 -20 H 34 V 22', 'M 0 -20 H 34 M 30 -20 V 22 M 0 22 H 30', 'M 4 -20 V 8 M 4 -20 H 32', 'M 0 -20 H 34 V 4 M 14 -20 V 22', 'M 2 -20 H 32 V 4 H 10', 'M 8 -20 H 30 M 22 -20 V 22'],
  ['M 18 -26 V 26 M 8 -26 H 28 M 8 26 H 28', 'M 2 -26 L 18 26 M 34 -26 L 26 0', 'M 4 26 V -26 L 32 8', 'M 4 -26 V 26 H 30 M 4 0 H 22', 'M 4 -26 H 32 M 18 -26 V 26 M 10 26 H 26', 'M 32 -26 L 4 26 M 4 -26 L 14 -6'],
  ['M 30 -8 Q 18 -22 6 -8 Q 0 8 16 14 Q 30 16 30 0', 'M 2 -20 Q 18 -30 18 -8 Q 18 14 34 20', 'M 4 20 L 4 -10 Q 4 -22 18 -22 Q 32 -22 32 -8 L 32 20', 'M 2 -4 Q 10 -22 18 -4 Q 26 14 34 -4', 'M 6 -22 L 30 20 M 30 -22 Q 10 0 6 20', 'M 18 -26 V 26 M 4 -8 Q 18 -24 32 -8'],
];
const PL_LINHAS = [0, 1, 2].map((e) => {
  const r = rng(71 + e * 13), g = [];
  let x = -380;
  while (x < 340) { g.push({ x, d: PL_MOLDE[e][Math.floor(r() * 6)] }); x += 50 + (r() < 0.2 ? 34 : 0); }
  if (e === 0) g.reverse();
  return g;
});
function placaTres(t, k = [1, 1, 1], luz = [0, 0, 0]) {
  let s = `<rect x="${-PLW / 2 + 14}" y="${-PLH / 2 + 18}" width="${PLW}" height="${PLH}" rx="14" fill="#000" opacity="0.3"/>`;
  s += `<rect x="${-PLW / 2}" y="${-PLH / 2}" width="${PLW}" height="${PLH}" rx="14" fill="#C08A52" ${stk(9)}/>`;
  s += `<rect x="${-PLW / 2 + 14}" y="${-PLH / 2 + 12}" width="${PLW - 28}" height="18" rx="9" fill="#DDAE72" opacity="0.6"/>`;
  const r = rng(5);
  for (let i = 0; i < 9; i++) { const y = -PLH / 2 + 26 + i * 36 + r() * 10; s += `<path d="M ${-PLW / 2 + 20} ${f1(y)} C -200 ${f1(y - 10 + r() * 20)} 160 ${f1(y + 12 - r() * 20)} ${PLW / 2 - 20} ${f1(y + r() * 8)}" fill="none" stroke="#9A6634" stroke-width="4" opacity="0.5"/>`; }
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { s += `<circle cx="${a * (PLW / 2 - 30)}" cy="${b * (PLH / 2 - 28)}" r="11" fill="#5E5A58" ${stk(4)}/>`; });
  [0, 1, 2].forEach((i) => {
    const g = PL_LINHAS[i], n = g.length, u = clamp(k[i]) * n, L = clamp(luz[i]);
    let d = '';
    g.forEach((a, j) => { const op = clamp((u - j) * 2.5); if (op > 0.02) d += `<path d="${a.d}" transform="translate(${a.x} ${PL_LY[i]})" opacity="${r3(op)}"/>`; });
    if (!d) return;
    if (L > 0.01) s += `<ellipse cx="0" cy="${PL_LY[i]}" rx="440" ry="44" fill="#FFE2A0" opacity="${r3(0.35 * L)}" filter="url(#jzBlur16)"/>`;
    s += `<g fill="none" stroke="${mix('#2B1B14', '#7A4A12', L)}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
    if (L > 0.01) s += `<g fill="none" stroke="#FFD86A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(L)}">${d}</g>`;
  });
  return s;
}
// a cruz de madeira colorida (espaço da cruz: pés do crucificado em (0, 0), chão em y +360)
function cruzMadeira(o = {}) {
  const topo = o.alta ? -610 : -380;
  let s = `<rect x="-22" y="${topo}" width="44" height="${372 - topo}" rx="5" fill="#7A5634" ${stk(6)}/>` +
    `<rect x="-306" y="-350" width="612" height="40" rx="5" fill="#86603C" ${stk(6)}/>`;
  s += `<path d="M -8 ${topo + 30} L -10 340 M 9 ${topo + 80} L 8 300 M -280 -336 L 280 -338 M -240 -322 L 150 -323" fill="none" stroke="#5E3F24" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
  s += `<rect x="-22" y="-310" width="44" height="10" fill="#000" opacity="0.18"/>`;
  return s;
}
// Jesus crucificado, em silhueta: o corpo nas proporções do boneco (cabeça grande e redonda, cabelo cheio e barba), a
// cruz atrás e a placa no alto. A cabeça é a única coisa que mexe: ergue para falar, vira para quem ele fala, cai no fim.
function crucificado(t, o = {}) {
  const P = { x: o.x ?? GOL.J.x, y: o.y ?? GOL.J.y, s: o.s ?? GOL.J.s };
  const k = clamp(o.cabeca ?? 0.45), ol = clamp(o.olha ?? 0, -1, 1), bo = clamp(o.boca ?? 0), rs = (o.respira ?? 1) * Math.sin(t * 1.5) * 3;
  const hx = lerp(0, 16, k) + ol * 12, hy = lerp(-6, 34, k) - bo * 4 + rs * 0.4, tilt = lerp(-4, 24, k) + ol * 7;
  const desenho = (c, comPlaca) => {
    let g = '';
    if (o.cruz !== false) g += `<rect x="-21" y="-610" width="42" height="975" rx="5" fill="${c}"/><rect x="-306" y="-349" width="612" height="38" rx="5" fill="${c}"/>`;
    const braco = (sd) => `<path d="M ${sd * 64} ${f1(-300 + rs)} Q ${sd * 170} ${f1(-292 + rs * 0.5)} ${sd * 262} -327" fill="none" stroke="${c}" stroke-width="46" stroke-linecap="round"/><circle cx="${sd * 268}" cy="-327" r="25" fill="${c}"/>`;
    g += braco(-1) + braco(1);
    g += `<path d="M -84 ${f1(-318 + rs)} Q 0 ${f1(-338 + rs)} 84 ${f1(-318 + rs)} L 64 -170 Q 58 -128 48 -112 L -48 -112 Q -58 -128 -64 -170 Z" fill="${c}"/>`;
    g += `<path d="M -64 -152 L 64 -152 L 72 -84 Q 34 -62 4 -76 Q -30 -60 -72 -84 Z" fill="${c}"/>`;
    g += `<path d="M -40 -100 Q -38 -56 -12 -42 Q -24 -20 -18 -4 L 16 -4 Q 22 -24 16 -44 Q 40 -58 40 -100 Z" fill="${c}"/><ellipse cx="0" cy="-6" rx="30" ry="14" fill="${c}"/>`;
    g += `<rect x="-22" y="-336" width="44" height="46" fill="${c}"/>`;
    const nariz = Math.abs(ol) > 0.12 ? `<path d="M ${f1(ol * 94)} -22 L ${f1(ol * (94 + 26 * Math.abs(ol)))} 4 L ${f1(ol * 90)} 16 Z" fill="${c}"/>` : '';
    g += `<g transform="translate(${f1(hx)} ${f1(-398 + hy)}) rotate(${f1(tilt)} 0 92)">` +
      `<path d="M -106 -4 C -124 -104 -44 -134 4 -126 C 64 -130 128 -92 108 -2 C 120 50 108 96 86 118 L -86 118 C -110 96 -122 50 -106 -4 Z" fill="${c}"/>` +
      `<circle r="100" fill="${c}"/>${nariz}<path d="M ${f1(-68 + ol * 18)} ${f1(56 + bo * 10)} Q ${f1(ol * 24)} ${f1(150 + bo * 22)} ${f1(68 + ol * 18)} ${f1(56 + bo * 10)} Z" fill="${c}"/></g>`;
    if (comPlaca) g += G(0, -566, 0.2, placaTres(t));
    return g;
  };
  const col = o.col || '#120D0F', aro = o.aro ?? '#F4E6C8', placa = o.placa !== false && o.cruz !== false;
  let s = '';
  if (aro) s += `<g transform="translate(${f1(P.x - 3)} ${f1(P.y - 2.5)}) scale(${r3(P.s)})">${desenho(aro, false)}</g>`;
  return s + G(P.x, P.y, P.s, desenho(col, placa));
}
// o criminoso i na cruz, colorido
function ladraoCruz(t, i, o = {}) {
  const P = { x: o.x ?? GOL.L[i].x, y: o.y ?? GOL.L[i].y, s: o.s ?? GOL.L[i].s }, sd = i === 0 ? 1 : -1;
  const f = o.face || {};
  const L = fig({ x: 0, y: 0, s: 1, c: LADRAO(i), t, noShadow: true, lean: o.lean || 0, hx: o.hx ?? sd * 6, tilt: o.tilt ?? sd * 5, bob: Math.sin(t * 1.4 + i) * 2,
    face: { look: [sd * 0.5, 0.1], blink: piscar(t, 0.7 + i), curve: -0.3, brow: [[-0.3, 0.2], [-0.3, 0.2]], ...f },
    armL: { to: [-262, -327], hand: 'fist', bend: 1 }, armR: { to: [262, -327], hand: 'fist', bend: -1 } });
  return G(P.x, P.y, P.s, cruzMadeira() + L.tudo);
}
// o Gólgota de perto
function golgota(t, o = {}) {
  const d = clamp(o.d ?? 0), v = o.vento || 0, id = 'sfG' + (UID++);
  const c0 = mix('#8EC2EE', '#0E1020', d), c1 = mix('#CFE3F4', '#262A3E', d), c2 = mix('#F2E8D6', '#4A4C5E', d);
  let ceu = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="0.6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><rect x="-900" y="-900" width="3720" height="2700" fill="url(#${id})"/>`;
  for (let i = 0; i < 4; i++) ceu += cloud(((300 + i * 700 + t * (10 + 150 * v)) % 3200) - 700, 40 + (i % 2) * 150, 1.25, mix('#FFFFFF', '#2C2F44', d), mix('#E3E7EE', '#1E2032', d));
  const sol = o.sol === undefined ? [1310, 170] : o.sol;
  if (sol) ceu += brilho(sol[0], sol[1], 440, 0.9 * (1 - d), 'jzGlowW') + `<circle cx="${sol[0]}" cy="${sol[1]}" r="66" fill="${mix('#FFF6D6', '#34374A', d)}"/>`;
  ceu += brilho(GOL.J.x, GOL.J.y - 290, 660, lerp(0.6, 0.22, d), 'jzGlowW');
  // ao longe, o muro da cidade (João 19:20)
  if (o.cidade !== false) {
    const cm = mix('#D9CBB0', '#2E303C', d), cl = mix('#B8A88C', '#22232D', d);
    let m = `<path d="M -900 812 C -300 800 300 806 900 804 C 1500 802 2200 808 2820 816 L 2820 900 L -900 900 Z" fill="${mix('#C9CBC6', '#3F4254', d)}"/>`;
    m += `<rect x="-900" y="790" width="3720" height="60" fill="${cm}"/>`;
    for (let x = -900; x < 2820; x += 36) m += `<rect x="${x}" y="780" width="20" height="14" fill="${cm}"/>`;
    [[-420, 60], [210, 74], [1720, 66], [2350, 58]].forEach(([x, h]) => { m += `<rect x="${x}" y="${790 - h}" width="70" height="${h + 10}" fill="${cl}"/>`; });
    ceu += OP(0.9, m);
  }
  // o chão do alto do monte
  const ch = [mix('#CBB896', '#2D2E3A', d), mix('#B29E7C', '#22232D', d), mix('#DCCBAA', '#3B3D4C', d), mix('#8A7658', '#0E0E13', d)];
  let chao = `<path d="M -900 900 C -300 856 380 846 960 842 C 1540 846 2220 856 2820 900 L 2820 1800 L -900 1800 Z" fill="${ch[0]}" stroke="${ch[3]}" stroke-width="5"/>`;
  chao += `<path d="M -900 1120 C -200 1080 600 1070 960 1070 C 1400 1070 2200 1084 2820 1120 L 2820 1800 L -900 1800 Z" fill="${ch[1]}" opacity="0.55"/>`;
  chao += `<path d="M 200 900 Q 560 870 900 866 M 1080 868 Q 1460 874 1760 904" fill="none" stroke="${ch[2]}" stroke-width="8" stroke-linecap="round" opacity="0.8"/>`;
  [[-260, 1010, 40], [520, 960, 30], [1420, 968, 34], [2160, 1020, 44], [120, 1240, 56], [1840, 1260, 60]].forEach(([x, y, r]) => {
    chao += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="${ch[1]}" stroke="${ch[3]}" stroke-width="4"/>`;
  });
  const lj = o.ladrao || [{}, {}];
  let ladroes = o.ladroes === false ? '' : escurece(ladraoCruz(t, 0, lj[0] || {}) + ladraoCruz(t, 1, lj[1] || {}), 0.55 * d);
  const jesus = crucificado(t, { col: mix('#1A1214', '#07070A', d), aro: mix('#FFF1CF', '#8790A8', d), ...(o.jesus || {}) });
  const cruzes = ladroes + jesus;
  return { ceu, chao, cruzes, jesus, ladroes, tudo: ceu + chao + cruzes };
}

// ---------------------------------------------------------------------- o véu do templo
const VEU = { x0: 380, x1: 1540, y0: -120, y1: 980, cx: 960 };
function veu(t, o = {}) {
  const r = clamp(o.rasgo ?? 0), ab = clamp(o.abre ?? 0), lz = clamp(o.luz ?? ab), tr = o.treme || 0;
  const { x0, x1, y0, y1, cx } = VEU, yr = y0 + r * (y1 - y0);
  // o fundo: parede de pedra escura e quente, colunas, o piso e as lâmpadas de azeite
  let fundo = `<rect x="-900" y="-900" width="3720" height="2700" fill="#2A1A14"/>` + muro(-900, -900, 2820, 980, { base: '#5A4434', line: '#3A2A20' }, 9, 96);
  fundo += `<rect x="-900" y="-900" width="3720" height="1880" fill="#1A0E0A" opacity="0.35"/>`;
  fundo += `<rect x="-900" y="980" width="3720" height="900" fill="#6A5240"/>`;
  for (let i = -8; i <= 8; i++) fundo += `<line x1="${960 + i * 160}" y1="980" x2="${960 + i * 420}" y2="1800" stroke="#4E3A2C" stroke-width="4"/>`;
  [1060, 1180, 1360].forEach((y) => { fundo += `<line x1="-900" y1="${y}" x2="2820" y2="${y}" stroke="#4E3A2C" stroke-width="4"/>`; });
  // a luz atrás do véu (o Lugar Santíssimo): só aparece pela fresta
  const luzAtras = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#FFF1CF"/>` + brilho(cx, 420, 900, 0.9, 'jzGlow');
  // as duas metades do pano: o lado de dentro de cada uma segue o rasgo e se afasta (mais em cima, onde o rasgo começou)
  const sway = (y) => tr * (Math.sin(t * 23 + y * 0.01) * 10 + Math.sin(t * 37) * 6);
  const borda = (sd) => {
    const pts = [];
    const n = 22;
    for (let j = 0; j <= n; j++) {
      const y = y0 + (j / n) * (y1 - y0), u = (y - y0) / Math.max(1, yr - y0);
      const rasgado = y <= yr + 1 && r > 0.001;
      const jag = rasgado ? ((j % 2 ? 1 : -1) * 9 + Math.sin(j * 2.3) * 6) : 0;
      const abertura = rasgado ? ab * (340 * (1 - 0.65 * clamp(u)) + 30) : 0;
      pts.push([cx + sd * (abertura) + jag + sway(y), y]);
    }
    return pts;
  };
  const metade = (sd) => {
    const b = borda(sd), xe = sd < 0 ? x0 : x1;
    const d = `M ${xe} ${y0} ` + b.map(([x, y]) => `L ${f1(x)} ${f1(y)}`).join(' ') + ` L ${xe} ${y1} Z`;
    const idc = 'sfVc' + (UID++);
    let g = `<clipPath id="${idc}"><path d="${d}"/></clipPath><g clip-path="url(#${idc})">`;
    // listras de azul, púrpura, carmesim e linho (Êxodo 26:31), com dobras
    const cores = ['#2E4A9E', '#5B3F7A', '#A3283A', '#E9DFCB'];
    for (let x = x0 - 60, k = 0; x < x1 + 60; x += 58, k++) g += `<rect x="${f1(x + sd * ab * 40)}" y="${y0}" width="60" height="${y1 - y0}" fill="${cores[k % 4]}"/>`;
    for (let x = x0; x < x1; x += 116) g += `<rect x="${f1(x + 70 + sd * ab * 40)}" y="${y0}" width="46" height="${y1 - y0}" fill="#000" opacity="0.22"/>`;
    g += `<rect x="${x0 - 60}" y="${y0 + 70}" width="${x1 - x0 + 120}" height="46" fill="url(#jzGold)"/><rect x="${x0 - 60}" y="${y1 - 86}" width="${x1 - x0 + 120}" height="40" fill="url(#jzGold)"/>`;
    for (let x = x0; x < x1; x += 70) g += `<path d="M ${f1(x + 35 + sd * ab * 40)} ${y0 + 78} l 15 15 l -15 15 l -15 -15 Z" fill="#8A5A1A"/>`;
    g += `<rect x="${x0 - 60}" y="${y0}" width="${x1 - x0 + 120}" height="${y1 - y0}" fill="url(#jzShBody)"/>`;
    g += `</g><path d="${d}" fill="none" ${stk(6)}/>`;
    return g;
  };
  let cortina = '';
  if (lz > 0.01) cortina += OP(lz, luzAtras);
  cortina += metade(-1) + metade(1);
  // a vara de onde o véu pende, e as colunas dos lados
  cortina += `<rect x="${x0 - 80}" y="${y0 - 34}" width="${x1 - x0 + 160}" height="30" rx="15" fill="url(#jzGold)" ${stk(6)}/>`;
  [290, 1630].forEach((x) => {
    cortina += `<rect x="${x - 70}" y="-900" width="140" height="1880" fill="#B49C80" ${stk(6)}/><rect x="${x - 44}" y="-900" width="16" height="1880" fill="#F4E2C4" opacity="0.45"/><rect x="${x + 26}" y="-900" width="44" height="1880" fill="#000" opacity="0.18"/>` +
      `<rect x="${x - 92}" y="930" width="184" height="54" fill="#B49C80" ${stk(6)}/>`;
  });
  if (lz > 0.01) cortina += OP(lz * 0.8, brilho(cx, 520, 1100, 0.6, 'jzGlowW'));
  return { fundo, cortina, tudo: fundo + cortina };
}


// ====================================================================== bloco 1
const BLOCO_1 = { cenas: [{ a: LIMITES[0], b: LIMITES[1], f: (t) => aguarda(t, 1), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 2
const BLOCO_2 = { cenas: [{ a: LIMITES[1], b: LIMITES[2], f: (t) => aguarda(t, 2), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 3
const BLOCO_3 = { cenas: [{ a: LIMITES[2], b: LIMITES[3], f: (t) => aguarda(t, 3), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 4
const BLOCO_4 = { cenas: [{ a: LIMITES[3], b: LIMITES[4], f: (t) => aguarda(t, 4), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 5
const BLOCO_5 = { cenas: [{ a: LIMITES[4], b: LIMITES[5], f: (t) => aguarda(t, 5), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 6
const BLOCO_6 = { cenas: [{ a: LIMITES[5], b: LIMITES[6], f: (t) => aguarda(t, 6), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 7
const BLOCO_7 = { cenas: [{ a: LIMITES[6], b: LIMITES[7], f: (t) => aguarda(t, 7), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 8
const BLOCO_8 = { cenas: [{ a: LIMITES[7], b: LIMITES[8], f: (t) => aguarda(t, 8), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 9
const BLOCO_9 = { cenas: [{ a: LIMITES[8], b: LIMITES[9], f: (t) => aguarda(t, 9), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 10
const BLOCO_10 = { cenas: [{ a: LIMITES[9], b: LIMITES[10], f: (t) => aguarda(t, 10), ref: null, dark: true }], som: [] };


// ====================================================================== bloco 11
const BLOCO_11 = { cenas: [{ a: LIMITES[10], b: LIMITES[11], f: (t) => aguarda(t, 11), ref: null, dark: true }], som: [] };


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas, ...BLOCO_10.cenas, ...BLOCO_11.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
// (função, como o tempos_som.cjs espera)
const SOM = () => [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som, ...BLOCO_10.som, ...BLOCO_11.som];
