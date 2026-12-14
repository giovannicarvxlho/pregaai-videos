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
// a referência do alto em claro com sombra (a mesma do layout foco), para ler sobre céu, frontão e cartão escuro
const REF_CSS = '<style>.wide .ref{color:#F2F0EA;text-shadow:0 0 3px #000,0 2px 10px rgba(0,0,0,0.85)}</style>';
function comLegenda(cenas) {
  // a tela final (end) não tem legenda nem a sombra dela
  return cenas.map((c) => (c.end ? c : { ...c, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: (r.html || '') + REF_CSS }; } }));
}
// Tela final (a dos curtos desde 2026-11-30; neste longo, pedido do Giovanni em 2026-12-04): o logo do PregaAI uma vez
// só, "Faça seu plano sob medida", o selo oficial da Google Play e o endereço do iPhone, centralizados no 16:9, sem as
// referências e sem o cartão com o ícone. Mesma animação do cartaoPlano() de me-afastei-de-deus/cenas/curto.js.
function telaFinal(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), gp = pop(lt, 1.4, 0.45), ip = E.out(prog(lt, 1.7, 2.1)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // nos curtos recortados (layout foco) o cartão sai em pé: título centrado e os selos um embaixo do outro
  const vert = typeof FOCO !== 'undefined' && FOCO;
  const html = `<div class="end" style="left:0;right:0;width:auto;top:${vert ? 360 : 200}px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:48px;font-size:72px${vert ? ';text-align:center;padding:0 80px' : ''}">Your Bible reading plan, made for you</div>
    <div style="display:flex;${vert ? 'flex-direction:column;gap:22px;margin-top:80px' : 'gap:40px;margin-top:56px'};justify-content:center;align-items:center">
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
      `<path d="M -104 -8 C -118 -100 -44 -128 4 -122 C 60 -126 122 -92 106 -6 C 113 28 106 58 92 76 L -92 76 C -106 58 -113 28 -104 -8 Z" fill="${c}"/>` +
      `<circle r="100" fill="${c}"/>${nariz}<path d="M ${f1(-68 + ol * 18)} ${f1(56 + bo * 10)} Q ${f1(ol * 24)} ${f1(150 + bo * 22)} ${f1(68 + ol * 18)} ${f1(56 + bo * 10)} Z" fill="${c}"/></g>`;
    if (comPlaca) g += G(0, -566, 0.2, placaTres(t));
    return g;
  };
  const col = o.col || '#120D0F', aro = o.aro ?? '#F4E6C8', placa = o.placa !== false && o.cruz !== false;
  let s = '';
  // contorno de luz dos dois lados (a luz vem de trás da cruz)
  if (aro) { const a = desenho(aro, false); s += `<g transform="translate(${f1(P.x - 3.2)} ${f1(P.y - 2.6)}) scale(${r3(P.s)})">${a}</g><g transform="translate(${f1(P.x + 2.8)} ${f1(P.y - 2.2)}) scale(${r3(P.s)})">${a}</g>`; }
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
  const r = clamp(o.rasgo ?? 0), ab = clamp(o.abre ?? 0), lz = clamp(o.luz ?? Math.max(ab, 0.7 * r)), tr = o.treme || 0;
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
    const dx = sd * ab * 40;
    g += `<rect x="${x0 - 60}" y="${y0}" width="${x1 - x0 + 120}" height="${y1 - y0}" fill="#2F3C82"/>`;
    for (let x = x0 - 40; x < x1 + 60; x += 145) {
      g += `<rect x="${f1(x + dx)}" y="${y0}" width="44" height="${y1 - y0}" fill="#5B3F7A"/><rect x="${f1(x + 52 + dx)}" y="${y0}" width="14" height="${y1 - y0}" fill="#A3283A"/><rect x="${f1(x + 72 + dx)}" y="${y0}" width="5" height="${y1 - y0}" fill="#E9DFCB" opacity="0.8"/>`;
      g += `<rect x="${f1(x + 96 + dx)}" y="${y0}" width="40" height="${y1 - y0}" fill="#000" opacity="0.2"/>`;
    }
    for (let y = y0 + 230; y < y1 - 120; y += 190) for (let x = x0 + 30; x < x1; x += 145) g += `<path d="M ${f1(x + 115 + dx)} ${y} q -22 -10 -34 4 q 18 0 34 14 q 16 -14 34 -14 q -12 -14 -34 -4 Z" fill="#E4B750" opacity="0.75"/>`;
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
// Bloco 1: o gancho (frases 0 a 12; Lucas 23:44-45; Mateus 27:50-51). Planos: o sol grande atrás da cruz em silhueta,
// a câmera recuando enquanto ele apaga; as nuvens correm e a escuridão cobre a terra; a cruz de longe e a cabeça que
// cai em "died"; o véu rasga de cima a baixo, com a câmera descendo junto com o rasgo; antes disso: a cruz em silhueta
// e as sete medalhas acendendo em fila; a mesa: a lupa passa pelas medalhas e os quatro rolos abrem; a medalha 4 entre
// Mateus e Marcos (a mesma frase nos dois); 1, 2 e 7 em Lucas; 3, 5 e 6 em João; Lucas e João lado a lado, sem nada em
// comum; os rolos se juntam e as sete medalhas formam uma cruz; o Gólgota de longe; o véu rasgado com a luz atrás.
const BLOCO_1 = (() => {
  const K0 = LIMITES[0], K1 = LIMITES[1];
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const tela = (cam, x, y) => [960 + (x - cam[0]) * cam[2], 540 + (y - cam[1]) * cam[2]]; // ponto do mundo -> quadro

  // ---------------------------------------------------------------- tempos (sempre das palavras)
  const T = {
    sun: pw(0, 'sun'), dark: pw(0, 'dark'), tres: pw(1, 'three'), land: pw(1, 'land'), trevas: pw(1, 'darkness'),
    morte: at(2), died: pw(2, 'died'), veu: pw(2, 'the#2') - 0.06, torn: pw(2, 'torn'), top: pw(3, 'top'), bottom: pw(3, 'bottom'),
    antes: at(4), nailed: pw(4, 'nailed'), spoke: pw(4, 'spoke'), seven: pw(4, 'seven'),
    det: at(5), almost: pw(5, 'almost'), notices: pw(5, 'notices'), gospel: pw(5, 'gospel'), all: pw(5, 'all'),
    mat: at(6), luke: at(7), john: at(8), nao: at(9), junta: at(10), hoje: at(11), promessa: at(12),
  };

  // ================================================================ 0-1. "Around noon, the sun went dark." / "For three hours..."
  // O sol grande atrás da cruz (atrás do corpo, não da cabeça: nada de auréola). O quadro 0 já está em movimento: a
  // câmera recua desde o primeiro instante; em "dark" o disco apaga; em "three hours" as nuvens correm (o tempo passando)
  // e a escuridão cobre a terra até "darkness", com a câmera aberta mostrando o monte e o muro da cidade.
  const SOL = [960, 480], SOL_R = 140;
  const dSol = (t) => E.inOut(prog(t, T.sun - 0.12, T.dark + 0.32));
  const dTerra = (t) => 0.5 * dSol(t) + 0.42 * E.inOut(prog(t, T.tres - 0.15, T.trevas + 0.35));
  const corre = (t) => 1500 * E.inOut(prog(t, T.tres - 0.35, T.trevas + 0.7)); // deslocamento das nuvens (o tempo passando)
  function ceuSol(t, d, ds) {
    const id = 'b1c' + (UID++);
    const c0 = mix('#8EC2EE', '#0E1020', d), c1 = mix('#CFE3F4', '#262A3E', d), c2 = mix('#F2E8D6', '#4A4C5E', d);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c0}"/><stop offset="0.6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><rect x="-900" y="-900" width="3720" height="2700" fill="url(#${id})"/>`;
    // o sol: o brilho some e o disco fica escuro ("the sun was darkened", Lucas 23:45)
    s += brilho(SOL[0], SOL[1], SOL_R * 5.4, 0.95 * (1 - ds), 'jzGlowW') + brilho(SOL[0], SOL[1], SOL_R * 2.5, 0.9 * (1 - ds), 'jzGlow');
    s += `<circle cx="${SOL[0]}" cy="${SOL[1]}" r="${SOL_R}" fill="${mix('#FFF8E2', '#2A2D40', ds)}"/>`;
    s += brilho(SOL[0], SOL[1], SOL_R * 1.6, 0.35 * Math.sin(PI * clamp(ds * 1.4)), 'jzGlowW');
    const dx = corre(t);
    for (let i = 0; i < 5; i++) s += cloud(((300 + i * 640 + t * 12 + dx * (0.8 + 0.12 * i)) % 3400) - 900, -120 + (i % 3) * 120, 1.3, mix('#FFFFFF', '#2C2F44', d), mix('#E3E7EE', '#1E2032', d));
    // ao longe, o muro da cidade (João 19:20)
    const cm = mix('#D9CBB0', '#2E303C', d), cl = mix('#B8A88C', '#22232D', d);
    let m = `<path d="M -900 812 C -300 800 300 806 900 804 C 1500 802 2200 808 2820 816 L 2820 900 L -900 900 Z" fill="${mix('#C9CBC6', '#3F4254', d)}"/><rect x="-900" y="790" width="3720" height="60" fill="${cm}"/>`;
    for (let x = -900; x < 2820; x += 36) m += `<rect x="${x}" y="780" width="20" height="14" fill="${cm}"/>`;
    [[-420, 60], [210, 74], [1720, 66], [2350, 58]].forEach(([x, h]) => { m += `<rect x="${x}" y="${790 - h}" width="70" height="${h + 10}" fill="${cl}"/>`; });
    return s + OP(0.9, m);
  }
  const cam1 = (t) => { const p = 0.3 * E.out(prog(t, 0, 2.4)) + 0.7 * E.inOut(prog(t, 2.2, T.morte)); return [960, lerp(440, 560, p), zl(p, 2.1, 0.64)]; };
  function scSol(t) {
    const ds = dSol(t), d = dTerra(t), g = golgota(t, { d, sol: null, cidade: false });
    let s = ceuSol(t, d, ds) + g.chao + g.cruzes;
    // a escuridão desce sobre a terra (Lucas 23:44: "darkness came over all the land")
    s += escuro(0.28 * E.inOut(prog(t, T.tres, T.trevas + 0.4)), '#05060E');
    const [cx, cy, z] = cam1(t), [sx, sy] = tremor(t, T.dark + 0.05, 7, 0.5);
    return out(PL_DEFS + olhar(s, cx, cy, z, sx, sy), { vig: 0.9 + 0.6 * d });
  }

  // ================================================================ 2. "And at the moment Jesus died,"
  // A cruz de longe, no escuro; a câmera chega devagar e, em "died", a cabeça cai (sem detalhe, em silhueta).
  function scMorte(t) {
    const cab = kf(t, [[T.died - 0.06, 0.42], [T.died + 0.38, 1, E.in]]);
    const g = golgota(t, { d: 0.93, jesus: { cabeca: cab } });
    const p = E.inOut(prog(t, T.morte, T.veu)), cai = Math.sin(PI * prog(t, T.died + 0.3, T.died + 0.9));
    return out(PL_DEFS + olhar(g.tudo + escuro(0.2, '#05060E'), 960, lerp(470, 400, p) + 10 * cai, zl(p, 0.96, 1.22)), { vig: 1.5 });
  }

  // ================================================================ 2-3. "the veil of the temple was torn in two. From top to bottom."
  // O véu inteiro; em "torn" a câmera sobe de um golpe e o pano rasga no alto; em "from top to bottom" a câmera desce
  // junto com o rasgo até o chão; o véu abre e a luz de trás aparece. Tremor leve (Mateus 27:51: a terra tremeu).
  const rasgo = (t) => kf(t, [[T.torn - 0.04, 0], [T.torn + 0.5, 0.3, EZ.snap], [T.top - 0.06, 0.4], [T.bottom + 0.24, 1, E.inOut]]);
  function scVeu(t) {
    const r = rasgo(t), ab = E.out(prog(t, T.bottom + 0.2, T.bottom + 0.85));
    const tr = (t > T.torn - 0.05 ? 1 : 0) * (1 - 0.75 * prog(t, T.bottom + 0.3, T.bottom + 1.0));
    const v = veu(t, { rasgo: r, abre: 0.1 * r + 0.62 * ab, treme: tr });
    const yr = VEU.y0 + r * (VEU.y1 - VEU.y0);
    const sobe = EZ.snap(prog(t, T.torn - 0.12, T.torn + 0.16)), volta = E.inOut(prog(t, T.bottom + 0.22, T.bottom + 0.8));
    let cy = lerp(lerp(440, 400, prog(t, T.veu, T.torn)), clamp(yr - 150, 150, 810), sobe), z = lerp(0.92 + 0.05 * prog(t, T.veu, T.torn), lerp(1.62, 1.28, prog(t, T.top, T.bottom + 0.2)), sobe);
    cy = lerp(cy, 450, volta); z = lerp(z, 0.95, volta);
    const sx = tr * (Math.sin(t * 53) * 6 + Math.sin(t * 31) * 4), sy = tr * Math.cos(t * 41) * 5;
    return out(olhar(v.tudo, 960, cy, z, sx, sy), { vig: 1.3 });
  }

  // ================================================================ 4. "Before that, nailed to a cross, he spoke seven sentences."
  // Antes disso: a escuridão volta para trás (o céu clareia), a cruz sozinha em silhueta; em "spoke" a cabeça se ergue;
  // em "seven" as sete medalhas acendem em fila, por cima da cruz, uma por uma.
  const camAntes = (t) => { const p = E.inOut(prog(t, T.antes, T.det)); return [960, lerp(530, 430, p), zl(p, 0.86, 1.06)]; };
  const CAM_FIM4 = camAntes(T.det);
  const SW = 0.42;                                                                   // tamanho da medalha no mundo do plano 4
  const ROW4 = (n) => [960 + (n - 4) * 240, CAM_FIM4[1] + (100 - 540) / CAM_FIM4[2]];  // a fila termina em y 100 do quadro
  const T_M = (n) => lerp(T.seven - 0.1, fim(4) + 0.05, (n - 1) / 6);
  // uma medalha que bate (entra grande e assenta) e solta um anel
  function med(x, y, s, n, t, t0, o = {}) {
    if (t < t0) return '';
    const k = lerp(1.9, 1, EZ.snap(prog(t, t0, t0 + 0.16))), anel = prog(t, t0 + 0.06, t0 + 0.5), pulso = o.pulso || 0;
    let g = brilho(x, y, 150 * s * 2.2, 0.35 + 0.35 * pulso);
    if (anel < 1) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s * (130 + 120 * E.out(anel)))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(10 * s * (1 - anel) + 1)}" opacity="${r3(1 - anel)}"/>`;
    return g + seloN(x, y, s * k * (1 + 0.14 * pulso), n, o.op ?? 1);
  }
  function scAntes(t) {
    const d = kf(t, [[T.antes, 0.85], [T.antes + 0.9, 0.3, E.inOut]]);
    const cab = kf(t, [[T.spoke - 0.2, 0.45], [T.spoke + 0.3, 0.12]]);
    const g = golgota(t, { d, ladroes: false, jesus: { cabeca: cab } });
    let s = g.tudo;
    for (let n = 1; n <= 7; n++) { const [x, y] = ROW4(n); s += med(x, y, SW, n, t, T_M(n)); }
    const [cx, cy, z] = camAntes(t);
    return out(PL_DEFS + olhar(s, cx, cy, z), { vig: 1.2 + 0.3 * d });
  }

  // ================================================================ 5-10. a mesa: as medalhas e os quatro evangelhos
  // Um mundo só (a mesa, os rolos e as sete medalhas) visto por câmeras diferentes, um corte por ideia.
  const MS = SW * CAM_FIM4[2];                                     // a fila começa onde o plano 4 terminou (corte casado)
  // quando os rolos chegam, a fila desce um pouco (para os planos de perto caberem entre a fila e a legenda)
  const ROW = (n, t) => { const [x, y] = tela(CAM_FIM4, ...ROW4(n)); return [x, y + 50 * E.inOut(prog(t, T.gospel - 0.2, T.gospel + 0.5))]; };
  const RY = 520;                                                  // centro dos rolos
  const T_ROLO = (i) => T.gospel - 0.1 + i * 0.13;
  // onde cada medalha pousa: a 4 entre Mateus e Marcos (a mesma frase nos dois), 1, 2 e 7 em Lucas, 3, 5 e 6 em João
  const ALVO = { 4: [540, 575, 0.46], 1: [1170, 478, 0.36], 2: [1170, 580, 0.36], 7: [1170, 682, 0.36], 3: [1590, 478, 0.36], 5: [1590, 580, 0.36], 6: [1590, 682, 0.36] };
  const DONO = { 4: [0, 1], 1: [2], 2: [2], 7: [2], 3: [3], 5: [3], 6: [3] };
  const tl = pw(7, 'kept'), tj = pw(8, 'another');
  const VOO = { 4: [pw(6, 'mark') + 0.05, pw(6, 'one') + 0.22], 1: [tl, tl + 0.55], 2: [tl + 0.13, tl + 0.68], 7: [tl + 0.26, tl + 0.81], 3: [tj - 0.12, tj + 0.43], 5: [tj + 0.01, tj + 0.56], 6: [tj + 0.14, tj + 0.69] };
  // a cruz de medalhas (plano 10): 1 no alto; 2, 3 e 4 nos braços; 5, 6 e 7 descendo
  const CRUZ7 = { 1: [960, 150], 2: [838, 272], 3: [960, 272], 4: [1082, 272], 5: [960, 394], 6: [960, 516], 7: [960, 638] };
  const tT = pw(10, 'together');
  const T_FORMA = (n) => tT + 0.02 + [0, 1, 3, 2, 4, 5, 6][n - 1] * 0.1;     // ordem em que sobem (de cima para baixo)
  const tem = (n, t) => t >= VOO[n][1];
  function rolos(t) {
    const sep = E.out(prog(t, pw(9, 'not') - 0.05, pw(9, 'not') + 0.45));
    const jun = E.inOut(prog(t, pw(10, 'putting') - 0.12, tT + 0.18));
    const afunda = E.inOut(prog(t, tT + 0.35, pw(10, 'hear') + 0.25));
    const hlVez = (a, b) => E.inOut(prog(t, a, a + 0.25)) * (1 - E.inOut(prog(t, b, b + 0.25)));
    const hl = [hlVez(VOO[4][1] - 0.05, T.luke), hlVez(VOO[4][1] - 0.05, T.luke), Math.max(hlVez(VOO[1][1] - 0.1, T.john), hlVez(T.nao, T.junta)), Math.max(hlVez(VOO[3][1] - 0.1, T.nao + 4), 0) * (1 - E.inOut(prog(t, T.junta, T.junta + 0.25)))];
    const dim = E.inOut(prog(t, T.nao, T.nao + 0.35)) * (1 - E.inOut(prog(t, T.junta, T.junta + 0.4)));
    return ROLOS.map((b, i) => {
      const dxSep = [0, 0, -50, 50][i] * sep * (1 - jun);
      const x = lerp(b.x + dxSep, 960 + (i - 1.5) * 70, jun), rot = lerp(0, (i - 1.5) * 7, jun), dy = lerp(0, Math.abs(i - 1.5) * 16, jun) + 560 * afunda;
      const cheio = Math.max(0, ...Object.keys(DONO).filter((n) => DONO[n].includes(i)).map((n) => (tem(n, t) ? 1 : 0)));
      return { x, rot, dy, cheio, hl: hl[i] * (1 - jun), dim: i < 2 ? dim : 0, k: pp(t, T_ROLO(i), 0.3) * lerp(1, 0.8, afunda), abre: t < T_ROLO(i) ? 0 : EZ.over(prog(t, T_ROLO(i) + 0.08, T_ROLO(i) + 0.6)), apaga: afunda };
    });
  }
  function posMed(n, t, R) {
    const [a, b] = VOO[n], p = prog(t, a, b), e = E.inOut(p), r0 = ROW(n, t), al = ALVO[n];
    const dono = DONO[n].map((i) => [R[i].x - ROLOS[i].x, R[i].dy]);
    const ox = dono.reduce((s, v) => s + v[0], 0) / dono.length, oy = dono.reduce((s, v) => s + v[1], 0) / dono.length;
    // desce primeiro (sai da fila) e depois atravessa: não passa por cima das outras medalhas da fila
    let x = lerp(r0[0], al[0] + ox, e), y = lerp(r0[1], al[1] + oy, E.out(p)), s = lerp(MS, al[2], e) * (1 + 0.25 * Math.sin(PI * p));
    const f = E.inOut(prog(t, T_FORMA(n), T_FORMA(n) + 0.75));
    if (f > 0) { const c = CRUZ7[n]; x = lerp(x, c[0], f); y = lerp(y, c[1], f) - 60 * Math.sin(PI * f); s = lerp(s, 0.4, f); }
    return [x, y, s];
  }
  function mesa(t) {
    let s = fundoMesa(t, 0.9);
    const R = rolos(t);
    R.forEach((r, i) => { if (r.k > 0.01) s += OP(1 - r.apaga, rolo(r.x, RY, r.k, ROLOS[i].nome, '', { hl: r.hl, dim: Math.max(r.dim, 0.6 * r.apaga), cheio: r.cheio, rot: r.rot, dy: r.dy, abre: r.abre })); });
    // a luz da cruz de medalhas (plano 10)
    const luz = E.inOut(prog(t, pw(10, 'whole') - 0.3, pw(10, 'cross') + 0.2));
    if (luz > 0.01) s += brilho(960, 390, 640, 0.6 * luz) + brilho(960, 390, 380, 0.35 * luz, 'jzGlowW');
    // pulsos: "all seven" (todas), "Luke's" (as de Lucas), "John" (as de João)
    const bate = (tb) => (t < tb ? 0 : Math.exp(-(t - tb) * 5) * Math.sin(Math.min(PI, (t - tb) * 9)));
    const pulso = (n) => bate(T.all + 0.05 * n) + ([1, 2, 7].includes(n) ? bate(pw(9, "luke's") + 0.04) : 0) + ([3, 5, 6].includes(n) ? bate(pw(9, 'john') + 0.04) : 0) + bate(pw(10, 'cross') - 0.04);
    // as que estão voando vão por cima
    const voando = (n) => (t > VOO[n][0] && t < VOO[n][1]) || (t > T_FORMA(n) && t < T_FORMA(n) + 0.75);
    [1, 2, 3, 4, 5, 6, 7].sort((a, b) => voando(a) - voando(b)).forEach((n) => {
      const [x, y, sc] = posMed(n, t, R);
      s += med(x, y, sc, n, t, -10, { pulso: Math.max(0, pulso(n)) });
    });
    return s;
  }
  // lupa passando pela fila: "a detail almost nobody notices"
  function scDetalhe(t) {
    let s = mesa(t);
    const u = prog(t, T.almost - 0.15, T.notices + 0.45), op = Math.sin(PI * clamp(u * 1.15)) * (t < T.gospel ? 1 : 0);
    s += lupa(lerp(230, 1690, E.inOut(u)), 100, 115, op, { escuro: 0.6 });
    // a câmera sobe até a fila enquanto a lupa passa e, em "Gospel", recua para mostrar os rolos chegando
    const sobe = E.inOut(prog(t, T.det, T.almost + 0.3)), p = E.inOut(prog(t, T.gospel - 0.35, T.gospel + 0.55));
    return out(olhar(s, 960, lerp(lerp(540, 230, sobe), 470, p), lerp(zl(sobe, 1, 1.14) + 0.03 * prog(t, T.almost, T.gospel), 0.98, p)), { vig: 1.3 });
  }
  // câmera em um par de rolos, chegando devagar
  const perto = (cx, a, b) => (t) => out(olhar(mesa(t), cx, 505, lerp(1.1, 1.18, E.inOut(prog(t, a, b)))), { vig: 1.3 });
  const scMatMar = perto(545, T.mat, T.luke), scLucas = perto(1170, T.luke, T.john), scJoao = perto(1590, T.john, T.nao);
  function scLadoALado(t) { return out(olhar(mesa(t), lerp(1360, 1385, prog(t, T.nao, T.junta)), 480, lerp(1.02, 1.1, E.inOut(prog(t, T.nao, T.junta)))), { vig: 1.35 }); }
  function scJuntos(t) {
    const p = E.inOut(prog(t, T.junta, pw(10, 'whole'))), soco = t < pw(10, 'cross') ? 0 : 0.06 * EZ.snap(prog(t, pw(10, 'cross'), pw(10, 'cross') + 0.14));
    const [sx, sy] = tremor(t, pw(10, 'cross'), 6, 0.35);
    return out(olhar(mesa(t), 960, lerp(470, 400, p), lerp(0.95, 1.05, p) + soco + 0.03 * prog(t, pw(10, 'cross'), T.hoje), sx, sy), { vig: 1.35 });
  }

  // ================================================================ 11. "Today you're going to hear every one of those sentences."
  // O Gólgota de longe (a cruz no lugar da cruz de medalhas: corte casado); a câmera chega devagar e a cabeça se ergue.
  function scGolgota(t) {
    const cab = kf(t, [[pw(11, 'hear') - 0.2, 0.5], [pw(11, 'hear') + 0.5, 0.22]]);
    const g = golgota(t, { d: 0.72, jesus: { cabeca: cab } });
    const p = E.inOut(prog(t, T.hoje, T.promessa));
    return out(PL_DEFS + olhar(g.tudo + escuro(0.12, '#05060E'), 960, lerp(520, 470, p), zl(p, 0.62, 0.76)), { vig: 1.5 });
  }

  // ================================================================ 12. "And you'll understand why that torn veil still matters today."
  // O véu rasgado, aberto, com a luz atrás; a câmera entra devagar na fresta e, em "today", a luz cresce.
  function scPromessa(t) {
    const v = veu(t, { rasgo: 1, abre: 0.82 + 0.06 * prog(t, T.promessa, K1), luz: 1 });
    const p = E.inOut(prog(t, T.promessa, K1)), bloom = E.inOut(prog(t, pw(12, 'today') - 0.3, K1));
    let s = v.tudo + ciscos(t, 700, 0, 520, 900, 18, 41) + brilho(960, 430, 900, 0.45 * bloom, 'jzGlowW');
    return out(olhar(s, 960, lerp(470, 430, p), zl(p, 0.94, 1.38) + 0.03 * Math.sin(PI * prog(t, pw(12, 'torn'), pw(12, 'veil') + 0.5))), { vig: 1.4 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: K0, b: T.morte, f: scSol, ref: [[0, 'Luke 23:44-45']] },
    { a: T.morte, b: T.veu, f: scMorte, ref: [[T.morte, 'Matthew 27:50-51']], cut: true },
    { a: T.veu, b: T.antes, f: scVeu, ref: null, cut: true },
    { a: T.antes, b: T.det, f: scAntes, ref: null, cut: true },
    { a: T.det, b: T.mat, f: scDetalhe, ref: null, cut: true },
    { a: T.mat, b: T.luke, f: scMatMar, ref: null, cut: true },
    { a: T.luke, b: T.john, f: scLucas, ref: null, cut: true },
    { a: T.john, b: T.nao, f: scJoao, ref: null, cut: true },
    { a: T.nao, b: T.junta, f: scLadoALado, ref: null, cut: true },
    { a: T.junta, b: T.hoje, f: scJuntos, ref: null, cut: true },
    { a: T.hoje, b: T.promessa, f: scGolgota, ref: null, cut: true },
    { a: T.promessa, b: K1, f: scPromessa, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const som = [
    [0, 'sino_grave', 0.42], [0, 'brisa', 0.36, T.dark + 0.2],                                   // o 1º quadro já tem peso
    [T.dark - 0.1, 'sugada', 0.42], [T.dark + 0.05, 'sino_grave', 0.35],                          // o sol apaga
    [T.tres - 0.35, 'rajada', 0.5, T.trevas + 0.7 - (T.tres - 0.35)], [T.land, 'vento_a', 0.34, T.morte - T.land + 0.3],
    [T.morte, 'vento_a', 0.3, T.veu - T.morte], [T.died + 0.05, 'sino_grave', 0.5],
    [T.veu, 'whoosh2', 0.26], [T.torn - 0.05, 'rasgo', 0.85, T.bottom + 0.3 - (T.torn - 0.05)], [T.torn - 0.05, 'terremoto', 0.45, T.antes - T.torn + 0.2],
    [T.torn - 0.12, 'whoosh2', 0.34], [T.bottom + 0.22, 'baque', 0.45], [T.bottom + 0.25, 'ceu_abre', 0.38],
    [T.antes, 'sugada', 0.3], [T.antes, 'vento_a', 0.22, T.det - T.antes],
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_M(n), 'marca', 0.3 + 0.03 * n]),
    [T.almost - 0.15, 'whoosh2', 0.28], ...[0, 1, 2, 3].map((i) => [T_ROLO(i) + 0.08, 'pergaminho', i ? 0.36 : 0.48]), [T.all, 'toque', 0.3],
    ...[4, 1, 2, 7, 3, 5, 6].flatMap((n) => [[VOO[n][0], 'whoosh2', 0.18], [VOO[n][1] - 0.04, 'marca', 0.36]]),
    [pw(9, 'not') - 0.05, 'whoosh2', 0.3], [pw(9, "luke's"), 'toque', 0.3], [pw(9, 'john'), 'toque', 0.3],
    [pw(10, 'putting') - 0.1, 'pergaminho', 0.34], [tT, 'junta', 0.5], ...[1, 2, 3, 4, 5, 6, 7].map((n) => [T_FORMA(n) + 0.7, 'marca', 0.26]),
    [pw(10, 'cross') - 0.04, 'sino_grave', 0.5],
    [T.hoje, 'vento_a', 0.26, T.promessa - T.hoje],
    [T.promessa, 'ceu_abre', 0.34], [pw(12, 'today') - 0.3, 'riser', 0.3],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 2
// Bloco 2: o que era uma cruz (frases 13 a 20; contexto romano, fora da Bíblia, como está no roteiro: a frase de Cícero,
// Contra Verres II.5.165; e João 19:17-18 no fim). Planos: uma cruz de madeira vazia no alto do morro, a câmera subindo
// pela trave; um soldado romano de guarda na estrada e, atrás dele, as cruzes ao longe em silhueta; gente passando na
// estrada e olhando (em público), um aponta; contra o muro escuro, três homens acendem um por um (o escravo amarrado, o
// rebelde, o bandido); um cidadão romano de toga passa reto pela estrada e faz o gesto de "não"; Cícero fala na tribuna
// do fórum; o cartão com a frase dele; o Gólgota de longe; a multidão em silhueta olhando para cima e o estandarte de Roma.
const BLOCO_2 = (() => {
  const K0 = LIMITES[1], K1 = LIMITES[2];
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const escuro = (op, cor = '#07060A') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;
  const sil = (svg, id = 'plSil') => `<g filter="url(#${id})">${svg}</g>`;

  // ---------------------------------------------------------------- tempos (sempre das palavras)
  const T = {
    cruz: K0, cross13: pw(13, 'cross'), soldado: at(14), crucif: pw(14, 'crucifixion'), quickly: pw(14, 'quickly'),
    publico: at(15), slow: pw(15, 'slow'), public: pw(15, 'public'), humil: pw(15, 'humiliate'),
    tres: at(16), slaves: pw(16, 'slaves'), rebels: pw(16, 'rebels'), bandits: pw(16, 'bandits'),
    cidadao: at(17), spared: pw(17, 'spared'), cicero: at(18), orator: pw(18, 'orator'), called: pw(18, 'called'),
    cartao: pw(18, 'the#3') - 0.31, golgota: at(19), ordinary: pw(19, 'ordinary'), vergonha: at(20), shameful: pw(20, 'shameful'), rome: pw(20, 'rome'),
  };

  // ---------------------------------------------------------------- personagens deste bloco
  const ESCRAVO = { skin: '#D9A06A', hair: '#1E1612', hairType: 'short', robe: '#9A8E78', sash: '#6E6450', shoe: '#4A3222', blush: 0.1 };
  const REBELDE = { skin: '#C68B59', hair: '#2A1D16', hairType: 'wild', beard: true, beardLen: 8, robe: '#7A3A2E', sash: '#3A2618', shoe: '#3A2A1E', browCol: '#1E1612', browW: 12 };
  const BANDIDO = { ...BARRABAS };
  // cidadão romano: toga branca simples, sem a barra de autoridade de Pilatos
  const CIDADAO = { skin: '#D9A06A', hair: '#4A3A2E', hairType: 'short', robe: '#E9E1D0', costume: 'romano', toga: '#FFFFFF', listra: '#C2AE88', sleeve: '#F1EADC', trim: '#C2AE88', shoe: '#7A4A2E', blush: 0.15 };
  // Cícero, o orador: cabelo curto grisalho, sem barba, toga com a barra púrpura de senador
  const CICERO = { skin: '#E0AC69', hair: '#9C958C', hairType: 'short', robe: '#EFE8DA', costume: 'romano', toga: '#FBF7EE', listra: '#5B3F7A', sleeve: '#F4EEE2', trim: '#5B3F7A', shoe: '#7A4A2E', browCol: '#6A625C', browW: 11, blush: 0.12 };
  // a lança em pé na mão do soldado (no espaço do boneco), como no Pilatos
  const lanca = (x, y, s, fl) => G(x, y, s, `<g transform="scale(${fl ? -1 : 1} 1)"><line x1="128" y1="0" x2="128" y2="-560" ${stk(12)}/><line x1="128" y1="0" x2="128" y2="-560" stroke="#7A5A3A" stroke-width="6"/><path d="M 111 -560 L 128 -630 L 145 -560 Z" fill="#B8BCC4" ${stk(4)}/></g>`);
  const soldado = (x, y, s, i, t, fl = false, o = {}) => fig({ x, y, s, c: SOLDADO(i), t, flip: fl, armR: { to: [128, -200], hand: 'fist' }, armL: { to: [-108, -140], hand: 'fist' }, ...o,
    face: { blink: piscar(t, i + 0.3), brow: [[0.35, 0], [0.35, 0]], curve: -0.15, ...(o.face || {}) } }).tudo + lanca(x, y, s, fl);
  // cruz vazia (só as traves) e cruz com o corpo em silhueta (cruzSil do comum), as duas de longe
  const cruzVazia = (x, base, s, cor) => G(x, base, s, `<rect x="-17" y="-560" width="34" height="566" rx="4" fill="${cor}"/><rect x="-178" y="-464" width="356" height="32" rx="4" fill="${cor}"/>`);

  // ---------------------------------------------------------------- a estrada de fora da cidade, com as cruzes no morro
  // Céu de dia, a cidade de muralha à esquerda, o morro das execuções à direita com quatro cruzes em silhueta (duas
  // vazias, duas com o corpo, sem detalhe) e a estrada de terra atravessando a frente (pés em y 930 a 1010).
  const CRUZES = [[1290, 646, 0.3, 0], [1510, 592, 0.34, 1], [1740, 584, 0.34, 1], [1980, 618, 0.3, 0]];
  function campo(t, o = {}) {
    let s = `<rect x="-900" y="-700" width="3720" height="1500" fill="url(#jzSkyDay)"/>`;
    s += cloud(((240 + t * 9) % 3300) - 800, 120, 1.1, '#FFFFFF', '#E3E7EE') + cloud(((1650 + t * 6) % 3300) - 800, 30, 0.8, '#FFFFFF', '#E3E7EE') + cloud(((2600 + t * 7) % 3300) - 800, 210, 0.7, '#FFFFFF', '#E3E7EE');
    s += hills(610, 46, 0.004, 21, '#C9CCB9', 0, -900, 2820);
    // a cidade, de muralha, à esquerda (de longe)
    const cm = '#DCCDB0', cl = '#BBAA8C';
    s += `<rect x="-900" y="548" width="1420" height="140" fill="${cm}"/>`;
    for (let x = -900; x < 520; x += 40) s += `<rect x="${x}" y="536" width="22" height="16" fill="${cm}"/>`;
    s += `<rect x="120" y="470" width="110" height="220" fill="${cl}"/><rect x="420" y="490" width="100" height="200" fill="${cl}"/>` + [130, 154, 178, 202, 430, 454, 478, 502].map((x) => `<rect x="${x}" y="${x < 400 ? 458 : 478}" width="16" height="14" fill="${cl}"/>`).join('');
    s += `<path d="M 290 690 L 290 610 A 50 50 0 0 1 390 610 L 390 690 Z" fill="#6E5A48"/>`;
    // o chão e o morro das execuções
    s += `<rect x="-900" y="680" width="3720" height="1300" fill="#D9C4A0"/><path d="M -900 680 L 2820 680" stroke="#B8A27E" stroke-width="4"/>`;
    s += `<path d="M 860 700 C 1120 640 1420 562 1720 556 C 2020 552 2320 604 2820 676 L 2820 760 L 860 760 Z" fill="#CDB993" stroke="#A8916C" stroke-width="4"/>`;
    const cor = o.corCruz || '#3A2E34';
    CRUZES.forEach(([x, b, k, corpo], i) => { s += corpo ? cruzSil(x, b, k, cor, { bow: i % 2 ? 0.6 : -0.5 }) : cruzVazia(x, b, k, cor); });
    // a estrada
    s += `<path d="M -900 900 C 0 880 900 905 1700 890 C 2200 882 2500 890 2820 896 L 2820 1010 C 2200 1000 1500 1016 800 1004 C 200 996 -400 1010 -900 1012 Z" fill="#E8D7B6"/>`;
    s += `<path d="M -900 900 C 0 880 900 905 1700 890 C 2200 882 2500 890 2820 896 M -900 1012 C -400 1010 200 996 800 1004 C 1500 1016 2200 1000 2820 1010" fill="none" stroke="#BFA680" stroke-width="5"/>`;
    s += `<path d="M -600 940 Q 0 928 600 944 M 900 952 Q 1500 940 2200 950 M -300 978 Q 400 968 1100 982" fill="none" stroke="#CDB48C" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    [[-200, 1080, 26], [640, 1110, 20], [1320, 1070, 24], [2050, 1120, 30]].forEach(([x, y, r]) => { s += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="#BFA680" ${stk(3.5, '#9C8462')}/>`; });
    return s;
  }

  // ================================================================ 13. "First, understand what a cross was."
  // Uma cruz de madeira vazia no alto do morro, de dia. A câmera começa no pé da cruz e sobe pela trave; em "cross" dá
  // um empurrão.
  function scCruz(t) {
    let s = `<rect x="-900" y="-900" width="3720" height="2000" fill="url(#jzSkyDay)"/>` + cloud(((500 + t * 14) % 3000) - 600, 60, 1.2, '#FFFFFF', '#E3E7EE') + cloud(((1900 + t * 10) % 3000) - 600, 250, 0.9, '#FFFFFF', '#E3E7EE');
    s += hills(860, 40, 0.004, 31, '#C9CCB9', 0, -900, 2820);
    s += `<path d="M -900 1100 C -200 960 500 905 960 900 C 1420 905 2120 960 2820 1100 L 2820 1900 L -900 1900 Z" fill="#D2BC94" stroke="#A8916C" stroke-width="5"/>`;
    [[640, 960, 26], [1330, 950, 22], [380, 1030, 34], [1620, 1010, 30]].forEach(([x, y, r]) => { s += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="#BFA680" ${stk(3.5, '#9C8462')}/>`; });
    s += `<ellipse cx="960" cy="912" rx="230" ry="20" fill="#000" opacity="0.15"/>` + G(960, 560, 0.92, cruzMadeira({ alta: true }));
    const p = E.inOut(prog(t, T.cruz, T.cross13 + 0.1)), soco = t < T.cross13 ? 0 : 0.07 * EZ.snap(prog(t, T.cross13, T.cross13 + 0.14));
    const [sx, sy] = tremor(t, T.cross13, 6, 0.3);
    return out(olhar(s, 960, lerp(800, 400, p), lerp(1.55, 1.12, p) + soco + 0.03 * prog(t, T.cross13, T.soldado), sx, sy), { vig: 1.2 });
  }

  // ================================================================ 14. "The Romans didn't use crucifixion to kill quickly."
  // Um soldado romano de guarda na beira da estrada; em "crucifixion" a câmera passa dele para as cruzes no morro (o
  // soldado fica fora de foco).
  function scSoldado(t) {
    const bg = campo(t), k = E.inOut(prog(t, T.crucif - 0.35, T.quickly + 0.3));
    const S = { x: 470, y: 1190, s: 1.32 };
    const L = soldado(S.x, S.y, S.s, 0, t, false, { face: { look: [lerp(0.85, 0.6, k), lerp(-0.15, -0.4, k)], lid: 0.25 } });
    const s = bg + OP(1 - k, L) + OP(k, desfoca(L));
    return out(olhar(s, lerp(640, 1480, k), lerp(640, 560, k), lerp(1.22, 1.32, k) + 0.03 * prog(t, T.soldado, T.publico)), { vig: 1.2 });
  }

  // ================================================================ 15. "It was a slow death, in public, meant to humiliate."
  // Gente passando pela estrada e virando a cabeça para as cruzes; em "in public" a câmera abre e mostra mais gente; em
  // "humiliate" um homem para e aponta, com meio sorriso.
  const PASSA = [{ c: POVO(0), x0: 260, v: 120, s: 0.78, y: 960, ph: 0 }, { c: MULHER_J(1), x0: 520, v: 110, s: 0.74, y: 940, ph: 1.3 }, { c: POVO(2), x0: 830, v: 125, s: 0.8, y: 985, ph: 2.1 }];
  function scPublico(t) {
    let s = campo(t);
    const dt = t - T.publico;
    // ao fundo, gente pequena indo e vindo na estrada
    for (let i = 0; i < 6; i++) { const dir = i % 2 ? -1 : 1, x = 1200 + ((i * 337 + dir * dt * 60) % 1400 + 1400) % 1400 - 700; s += figP(x, 905 + (i % 3) * 6, 0.36, POVO(i), t, { flip: dir < 0, olhar: 0.6, bob: -Math.abs(Math.sin(t * 7 + i)) * 4 }); }
    const para = E.inOut(prog(t, T.humil - 0.5, T.humil - 0.1));
    PASSA.forEach((p, i) => {
      const fica = i === 2 ? para : 0, x = p.x0 + p.v * (dt - (i === 2 ? Math.max(0, t - (T.humil - 0.3)) : 0));
      const olha = E.inOut(prog(t, T.publico + 0.4 + i * 0.35, T.publico + 1.0 + i * 0.35));
      const face = { look: [lerp(0.2, 0.75, olha), lerp(0, -0.6, olha)], blink: piscar(t, i * 0.9), brow: [[-0.2 * olha, 0.3 * olha], [-0.2 * olha, 0.3 * olha]], curve: i === 2 ? 0.35 * fica : -0.15, smirk: i === 2 ? 0.6 * fica : 0 };
      const anda = fica < 0.99 ? (t * 8.5 + p.ph) * (1 - fica) : null;
      const o = { x, y: p.y, s: p.s, c: p.c, t, walk: anda, face, tilt: i === 1 ? 4 * olha : 2 * olha };
      if (i === 2) o.armR = { to: kf2(t, [[T.humil - 0.4, [108, -128]], [T.humil - 0.1, [180, -270]], [T.humil + 0.25, [252, -336], EZ.over]]), hand: fica > 0.3 ? 'point' : 'mitt' };
      s += fig(o).tudo;
    });
    const k = E.inOut(prog(t, T.public - 0.3, T.public + 0.8)), z2 = E.inOut(prog(t, T.humil - 0.2, T.humil + 0.6));
    return out(olhar(s, lerp(lerp(700, 1060, k), 1120, z2), lerp(lerp(700, 640, k), 620, z2), zl(k, 1.2, 0.9) + 0.12 * z2), { vig: 1.2 });
  }

  // ================================================================ 16. "It was reserved for slaves, rebels, and bandits."
  // Contra o muro, no escuro, três homens acendem um por um, cada um na palavra: o escravo de pulsos amarrados, o
  // rebelde de punhal erguido, o bandido de porrete. A câmera anda de um para o outro e no fim abre nos três.
  const TRES = [{ x: 520, w: () => T.slaves }, { x: 960, w: () => T.rebels }, { x: 1400, w: () => T.bandits }];
  const punhal = (x, y) => `<path d="M ${f1(x - 9)} ${f1(y - 24)} L ${f1(x)} ${f1(y - 132)} L ${f1(x + 9)} ${f1(y - 24)} Z" fill="#C9CDD4" ${stk(4.5)}/><rect x="${f1(x - 26)}" y="${f1(y - 30)}" width="52" height="11" rx="5" fill="#8A6A3A" ${stk(4)}/>`;
  const porrete = (x, y) => `<path d="M ${f1(x + 6)} ${f1(y + 20)} L ${f1(x + 52)} ${f1(y - 236)}" stroke="${OL}" stroke-width="34" stroke-linecap="round"/><path d="M ${f1(x + 6)} ${f1(y + 20)} L ${f1(x + 52)} ${f1(y - 236)}" stroke="#7A5634" stroke-width="22" stroke-linecap="round"/><circle cx="${f1(x + 54)}" cy="${f1(y - 244)}" r="30" fill="#7A5634" ${stk(5)}/>`;
  function scTres(t) {
    let s = muro(-900, -700, 2820, 1150, { base: '#5A4A44', line: '#3A2E2A' }, 17, 104) + `<rect x="-900" y="1150" width="3720" height="700" fill="#3A2E2A"/>` + escuro(0.45, '#0A0708');
    const Y = 1120, K = 1.02;
    TRES.forEach((f, i) => {
      const tw = f.w(), luz = E.out(prog(t, tw - 0.06, tw + 0.2)), bate = t < tw ? 0 : Math.exp(-(t - tw) * 8);
      s += OP(luz, `<path d="M ${f.x - 150} -400 L ${f.x + 150} -400 L ${f.x + 330} ${Y + 40} L ${f.x - 330} ${Y + 40} Z" fill="url(#jzBeam)" opacity="0.9"/>` + brilho(f.x, 760, 420, 0.5) + `<ellipse cx="${f.x}" cy="${Y + 8}" rx="190" ry="26" fill="#FFE9B8" opacity="0.25"/>`);
      let L;
      if (i === 0) L = jesusPreso({ x: f.x, y: Y, s: K, c: ESCRAVO, t, ponta: [70, -40], tilt: 4, bob: Math.sin(t * 1.7) * 2,
        face: { look: [0.1, 0.7], lid: 0.45, blink: piscar(t, 0.4), curve: -0.45, mw: 22, brow: [[-0.6, 0.45], [-0.6, 0.45]] } }).tudo;
      if (i === 1) L = fig({ x: f.x, y: Y, s: K, c: REBELDE, t, bob: Math.sin(t * 2.3) * 2, tilt: -3,
        face: { look: [-0.1, -0.1], blink: piscar(t, 1.4), brow: [[0.75, 0], [0.75, 0]], curve: -0.4, mw: 24, open: 0.15 },
        armR: { to: kf2(t, [[tw - 0.2, [120, -150]], [tw + 0.12, [138, -462], EZ.over]]), hand: 'fist', prop: (x, y) => punhal(x, y) }, armL: { to: [-104, -150], hand: 'fist' } }).tudo;
      if (i === 2) L = fig({ x: f.x, y: Y, s: K, c: BANDIDO, t, bob: Math.sin(t * 2) * 2, tilt: 3,
        face: { look: [-0.6, 0], lid: 0.35, blink: piscar(t, 2.2), brow: [[0.45, 0.1], [-0.1, 0.4]], smirk: 0.7, curve: 0.1 },
        armR: { to: [120, -158], hand: 'fist', prop: (x, y) => porrete(x, y), propBack: true }, armL: { to: [-100, -150], hand: 'fist' } }).tudo;
      s += OP(1 - luz, OP(0.7, sil(L))) + OP(luz, G(f.x, Y, 1 + 0.03 * bate, G(-f.x, -Y, 1, L)));
    });
    const cx = kf(t, [[T.slaves - 0.1, 520], [T.rebels - 0.12, 960, E.inOut], [T.bandits - 0.12, 1400, E.inOut], [T.bandits + 0.1, 1400], [T.cidadao, 1250, E.inOut]]);
    const z = kf(t, [[T.tres, 1.36], [T.bandits + 0.1, 1.3], [T.cidadao, 1.14, E.inOut]]);
    const [sx, sy] = [0, 0].map((_, j) => TRES.reduce((a, f) => a + tremor(t, f.w(), 7, 0.25)[j], 0));
    return out(PL_DEFS + olhar(s, cx, lerp(690, 700, prog(t, T.bandits, T.cidadao)), z, sx, sy), { vig: 1.5 });
  }

  // ================================================================ 17. "A Roman citizen was spared from it."
  // Um cidadão romano de toga passa reto pela estrada, com as cruzes no morro atrás; em "spared" ele ergue a mão (o
  // gesto de "não") e balança a cabeça, sem parar.
  function scCidadao(t) {
    let s = campo(t);
    const dt = t - T.cidadao, x = 380 + 230 * dt, nao = E.inOut(prog(t, T.spared - 0.3, T.spared + 0.1)) * (1 - E.inOut(prog(t, fim(17) + 0.05, fim(17) + 0.45)));
    const mao = kf2(t, [[T.spared - 0.3, [108, -128]], [T.spared - 0.05, [176, -236]], [T.spared + 0.2, [196, -344], EZ.over], [fim(17) + 0.05, [196, -344]], [fim(17) + 0.45, [108, -128]]]);
    s += fig({ x, y: 1010, s: 1.0, c: CIDADAO, t, walk: dt * 8.5, tilt: Math.sin((t - T.spared) * 11) * 5 * nao,
      face: { look: [lerp(-0.25, 0.7, nao), lerp(0.05, -0.25, nao)], lid: 0.3, blink: piscar(t, 0.6), brow: [[0.15, 0.2], [0.15, 0.2]], curve: -0.1, mw: 24 },
      armR: { to: mao, hand: nao > 0.3 ? 'open' : 'mitt' } }).tudo;
    const p = prog(t, T.cidadao, T.cicero);
    return out(olhar(s, x + 120, lerp(680, 660, p), lerp(1.18, 1.26, E.inOut(p))), { vig: 1.2 });
  }

  // ================================================================ 18. "Cicero, the Roman orator, called the cross..."
  // O fórum: Cícero na tribuna, falando para a multidão (em silhueta, embaixo); a câmera sobe da multidão até ele e, em
  // "called", ele aponta com força.
  function forum(t) {
    let s = `<rect x="-900" y="-900" width="3720" height="2000" fill="url(#jzSkyDay)"/>` + cloud(((300 + t * 8) % 3000) - 600, 60, 1.0, '#FFFFFF', '#E3E7EE');
    // o templo ao fundo: escadaria, colunas e o frontão
    const pe = '#E6DAC2', li = '#BBA88A';
    s += `<rect x="520" y="640" width="880" height="80" fill="${pe}" stroke="${li}" stroke-width="4"/><path d="M 480 320 L 960 150 L 1440 320 Z" fill="${pe}" stroke="${li}" stroke-width="5"/><rect x="500" y="318" width="920" height="40" fill="${pe}" stroke="${li}" stroke-width="4"/>`;
    for (let i = 0; i < 7; i++) { const x = 560 + i * 133; s += `<rect x="${x}" y="358" width="54" height="282" fill="${pe}" stroke="${li}" stroke-width="4"/><path d="M ${x + 14} 368 L ${x + 14} 632 M ${x + 38} 368 L ${x + 38} 632" stroke="${li}" stroke-width="3" opacity="0.6"/>`; }
    s += `<rect x="-900" y="720" width="3720" height="1300" fill="#D8C6A6"/>`;
    // duas colunas grandes na frente, uma de cada lado
    [140, 1780].forEach((x) => { s += `<rect x="${x - 95}" y="-900" width="190" height="2200" fill="#E9DDC4" ${stk(7)}/><rect x="${x + 40}" y="-900" width="55" height="2200" fill="#000" opacity="0.12"/>` + [-50, 0, 50].map((d) => `<line x1="${x + d}" y1="-890" x2="${x + d}" y2="1290" stroke="#CDBE9E" stroke-width="6"/>`).join(''); });
    return s;
  }
  const TRIB = 930; // topo da tribuna
  function tribuna() {
    return `<path d="M 600 ${TRIB} L 1320 ${TRIB} L 1320 1500 L 600 1500 Z" fill="#D6C29E" ${stk(7)}/><rect x="570" y="${TRIB - 26}" width="780" height="40" rx="6" fill="#E8D8B6" ${stk(6)}/>` +
      `<path d="M 640 ${TRIB + 70} L 1280 ${TRIB + 70} M 640 ${TRIB + 210} L 1280 ${TRIB + 210}" stroke="#B49C76" stroke-width="6"/><rect x="600" y="${TRIB + 14}" width="720" height="26" fill="#000" opacity="0.12"/>`;
  }
  function scCicero(t) {
    let s = forum(t);
    const fala = Math.round(Math.max(0, Math.sin(t * 10.5)) * 0.55 * 4) / 4 * (t > T.cicero + 0.3 ? 1 : 0), aponta = EZ.snap(prog(t, T.called - 0.05, T.called + 0.15));
    const ges = Math.sin(t * 3.1) * 22;
    const maoR = kf2(t, [[T.cicero, [150, -250]], [T.cicero + 0.55, [212, -372], EZ.over], [T.called - 0.12, [212 + ges * 0.3, -372 + ges]], [T.called + 0.14, [170, -476], EZ.snap]]);
    const C = { x: 960, y: 1060, s: 1.15 };
    s += fig({ ...C, c: CICERO, t, noShadow: true, lean: -2 * aponta, tilt: -3 + 4 * aponta + Math.sin(t * 2.2) * 1.5,
      face: { look: [0.35, 0.15], blink: piscar(t, 0.9), open: fala, brow: [[0.25 + 0.4 * aponta, 0.35], [0.25 + 0.4 * aponta, 0.35]], curve: -0.15, mw: 25 },
      armR: { to: maoR, hand: 'open' }, armL: { to: [-128, (TRIB - C.y) / C.s - 6], hand: 'mitt' } }).tudo;
    s += tribuna();
    // a multidão embaixo, em silhueta
    const R = rng(7);
    for (let i = 0; i < 11; i++) { const x = -220 + i * 230 + R() * 60, k = 1.15 + R() * 0.25; s += figP(x, 1320 + R() * 60, k, POVO(i), t, { sil: '#3A2C30', bracos: R() < 0.3 ? 0.35 + 0.15 * Math.sin(t * 3 + i) : 0, bob: Math.sin(t * 2 + i) * 4 }); }
    const p = E.inOut(prog(t, T.cicero, T.orator + 0.3)), soco = 0.05 * aponta;
    return out(olhar(s, 960, lerp(780, 610, p), zl(p, 0.86, 1.16) + soco + 0.03 * prog(t, T.orator, T.cartao)), { vig: 1.25 });
  }

  // ================================================================ 18. o cartão: "The cruelest and most hideous punishment"
  // Não é Bíblia: sem referência no alto; a assinatura CICERO no cartão. A 1ª palavra bate com "the" e a última com
  // "punishment" (o passo acompanha a voz).
  const C0 = T.cartao, PASSO = (pw(18, 'punishment') - pw(18, 'the#3')) / 5;
  const scCartao = (t) => cartaoVersiculo(t, C0, 'The cruelest and most | hideous punishment', 'CICERO', { passo: PASSO });

  // ================================================================ 19. "So when Jesus went to the cross, he didn't receive an ordinary death."
  // O Gólgota de longe, de dia (João 19:17-18), com algumas pessoas olhando ao pé do monte; a câmera chega devagar.
  function scGolgota(t) {
    const g = golgota(t, { d: 0.15 });
    let gente = '';
    [[560, 980, 0.4, 0], [640, 1000, 0.42, 1], [1300, 990, 0.4, 2], [1390, 1006, 0.42, 3]].forEach(([x, y, k, i]) => { gente += figP(x, y, k, i % 2 ? MULHER_J(i) : POVO(i), t, { olhar: x < 960 ? 0.6 : -0.6, flip: x > 960 }); });
    const p = E.inOut(prog(t, T.golgota, T.vergonha));
    return out(PL_DEFS + olhar(g.tudo + gente, 960, lerp(600, 470, p), zl(p, 0.64, 0.86)), { vig: 1.3 });
  }

  // ================================================================ 20. "He received the most shameful one Rome knew."
  // A cruz em silhueta e, ao pé do monte, um soldado com o estandarte vermelho de Roma (sem letras). Em "shameful" a
  // câmera empurra; em "Rome" chega mais perto do estandarte.
  function vexilo(x, y, h, t) {
    const top = y - h, sw = Math.sin(t * 2.1) * 7, w = 150, ch = 200;
    let s = `<line x1="${x}" y1="${y}" x2="${x}" y2="${top}" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x}" y2="${top}" stroke="#7A5A3A" stroke-width="8" stroke-linecap="round"/>`;
    s += `<rect x="${x - w / 2 - 14}" y="${top + 26}" width="${w + 28}" height="14" rx="7" fill="url(#jzGold)" ${stk(4.5)}/>`;
    s += `<path d="M ${x - w / 2} ${top + 40} L ${x + w / 2} ${top + 40} L ${f1(x + w / 2 + sw)} ${top + 40 + ch} L ${f1(x - w / 2 + sw)} ${top + 40 + ch} Z" fill="#9A2A36" ${stk(5)}/>`;
    s += `<path d="M ${f1(x - w / 2 + 16 + sw * 0.5)} ${top + 80} L ${f1(x + w / 2 - 16 + sw * 0.5)} ${top + 80} M ${f1(x - w / 2 + 16 + sw * 0.8)} ${top + 200} L ${f1(x + w / 2 - 16 + sw * 0.8)} ${top + 200}" stroke="#E4B750" stroke-width="7" stroke-linecap="round"/>`;
    for (let i = 0; i < 6; i++) s += `<circle cx="${f1(x - w / 2 + 12 + i * 25 + sw)}" cy="${top + 46 + ch}" r="7" fill="#E4B750" ${stk(3)}/>`;
    s += `<circle cx="${x}" cy="${top - 6}" r="16" fill="url(#jzGold)" ${stk(4.5)}/>`;
    return s;
  }
  function scVergonha(t) {
    const g = golgota(t, { d: 0.22, ladroes: false, sol: [560, 210] });
    let s = g.tudo;
    // o soldado com o estandarte, ao pé do monte, à direita da cruz
    const S = { x: 1480, y: 1010, s: 1.0 };
    // o estandarte vai na mão (prop, no espaço do boneco), para a mão nunca escorregar da haste
    s += fig({ ...S, c: SOLDADO(1), t, flip: true, face: { look: [0.25, -0.55], blink: piscar(t, 1.2), brow: [[0.4, 0], [0.4, 0]], curve: -0.2, lid: 0.2 },
      armR: { to: [116, -236], hand: 'fist', front: true, propBack: true, prop: (x) => vexilo(x, -36, 900, t) }, armL: { to: [-104, -140], hand: 'fist' } }).tudo;
    const p = E.inOut(prog(t, T.vergonha, T.shameful + 0.35)), q = E.inOut(prog(t, T.rome - 0.1, K1)), soco = t < T.shameful ? 0 : 0.05 * EZ.snap(prog(t, T.shameful, T.shameful + 0.14));
    return out(PL_DEFS + olhar(s, lerp(960, 1060, p) + 40 * q, lerp(560, 500, p), zl(p, 0.95, 1.15) + soco + 0.05 * q), { vig: 1.4 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: K0, b: T.soldado, f: scCruz, ref: null, cut: true },
    { a: T.soldado, b: T.publico, f: scSoldado, ref: null, cut: true },
    { a: T.publico, b: T.tres, f: scPublico, ref: null, cut: true },
    { a: T.tres, b: T.cidadao, f: scTres, ref: null, cut: true },
    { a: T.cidadao, b: T.cicero, f: scCidadao, ref: null, cut: true },
    { a: T.cicero, b: T.cartao, f: scCicero, ref: null, cut: true },
    { a: T.cartao, b: T.golgota, f: scCartao, ref: null, cut: true },
    { a: T.golgota, b: T.vergonha, f: scGolgota, ref: [[seg(19), 'John 19:17-18']], cut: true },
    { a: T.vergonha, b: K1, f: scVergonha, ref: null, cut: true },
  ];
  // efeitos no instante da animação: [t, nome, volume] e camas [t, nome, volume, duração]
  const palavras = 'The cruelest and most hideous punishment'.split(' ').length;
  const som = [
    [K0, 'brisa', 0.3, T.soldado - K0], [T.cross13 - 0.04, 'baque', 0.4],
    [T.soldado, 'vento_a', 0.24, T.publico - T.soldado], [T.crucif - 0.35, 'whoosh2', 0.22],
    [T.publico, 'passos_terra', 0.3, T.tres - T.publico], [T.publico, 'multidao', 0.16, T.tres - T.publico], [T.humil - 0.15, 'pano', 0.28],
    [T.slaves - 0.06, 'slam', 0.42], [T.rebels - 0.06, 'slam', 0.45], [T.bandits - 0.06, 'slam', 0.5],
    [T.cidadao, 'passos_b', 0.3, T.cicero - T.cidadao], [T.spared - 0.05, 'pano', 0.32],
    [T.cicero, 'multidao', 0.22, T.cartao - T.cicero], [T.called - 0.05, 'whoosh2', 0.22],
    [C0 + 0.35, 'tambor', 0.45], ...Array.from({ length: palavras - 1 }, (_, k) => [C0 + 0.35 + (k + 1) * PASSO, 'baque', 0.18]),
    [T.golgota, 'vento_a', 0.3, T.vergonha - T.golgota],
    [T.vergonha, 'vento_a', 0.24, K1 - T.vergonha], [T.shameful - 0.04, 'sino_grave', 0.45], [T.rome - 0.05, 'trompa_a', 0.22],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 3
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
      // nasce nas têmporas (longe dos olhos, para não parecer lágrima), escorre pela beira do rosto e cai
      const x0 = H[0] + sd * (86 + (i % 3) * 3) * s, y0 = H[1] + (-4 + (i % 3) * 8) * s, x1 = H[0] + sd * (82 + (i % 3) * 3) * s, y1 = H[1] + 72 * s;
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
    const cx = lerp(1420, 960, k), cy = lerp(60, 570, k), z = zl(k, 1.55, 1.06) + 0.05 * prog(t, T.noite + 1.5, T.ora);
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
    const H = cabecaEm({ ...JJ, y: JJ.y + 90 * JJ.s }, { bob }); // ajoelhado: o boneco desce 90·s
    const g = suor(t, H, JJ.s, Y_GOTA, clamp(prog(t, T.suor - 0.1, T.suor + 0.4)));
    const k = E.inOut(prog(t, T.suor, tCai));
    return O3(V2(fundo, s + g + luar(1000, 460, 380, 0.35), 960, lerp(566, 572, k), lerp(1.8, 2.02, k), 0, 0, 0.35), { vig: 1.55 });
  }
  // 22. "...falling to the ground.": corte para o pé da pedra; as gotas entram por cima e caem na terra
  function scGota(t) {
    const { fundo, s, bob } = cenaOra(t, { balanca: 0.4 });
    const H = cabecaEm({ ...JJ, y: JJ.y + 90 * JJ.s }, { bob }); // ajoelhado: o boneco desce 90·s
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
    [[xJ - 330, 960, 0, espada, -80, tSwords], [xJ - 560, 940, 1, porrete, -74, tClubs], [xJ - 790, 965, 2, espada, -84, tSwords + 0.12], [xJ - 1010, 945, 3, porrete, -70, tClubs + 0.1]].forEach(([x, y, i, pr, a, tt], j) => {
      const e = ergue(tt);
      s += F({ x, y, s: 0.86, c: GUARDA(i), t, noShadow: true, walk: anda ? (t - T.judas) * 6.5 + j : null, face: { look: [0.8, 0], blink: piscar(t, i + 1), brow: [[0.6, 0.1], [0.6, 0.1]], curve: -0.3 },
        armR: { to: L2([108, -140], [138, -318], e), hand: 'fist', prop: pr(lerp(70, a, e)) }, armL: { to: [-100, -140] } });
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
    if (luz > 0.01) s += luar(ox, oy, 220, 0.7 * luz) + `<g style="mix-blend-mode:screen">${brilho(ox, oy, 130, 0.5 * luz, 'jzGlowW')}</g>` + OP(luz, ciscos(t, ox - 120, oy - 160, 240, 260, 9, 30, '#FFF6D0'));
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
    const olha = E.inOut(prog(t, tPilate - 0.3, tPilate + 0.3));
    s += F({ x: EJ3.x - 190, y: PRET.ESTRADO, s: 0.56, c: SOLDADO(0), t, face: { look: [0.6, 0], blink: piscar(t, 2) }, armR: { to: [128, -200], hand: 'fist' } }) + lanca(EJ3.x - 190, PRET.ESTRADO, 0.56 * 0.92, false);
    s += jesusPreso({ ...EJ3, t, face: { look: [0.75, 0.15], blink: piscar(t, 1.4), lid: 0.22, curve: 0.02, mw: 20 } }).tudo;
    s += F({ ...EP3, c: PILATOS, t, flip: true, face: { look: [lerp(0.2, 0.8, olha), lerp(0.4, 0.15, olha)], blink: piscar(t, 0.3), brow: [[0.15, 0.1], [0.15, 0.1]], curve: -0.15, mw: 22 },
      armL: { to: [-60, -210], hand: 'fist', front: true }, armR: { to: [56, -214], hand: 'fist', front: true } });
    const k = E.inOut(prog(t, T.manha, tPilate + 0.2)), g = E.inOut(prog(t, tGov - 0.3, T.tres));
    const cx = lerp(lerp(1180, 960, k), 1040, g), cy = lerp(lerp(0, 470, k), 440, g), z = lerp(zl(k, 1.45, 1.28), 1.6, g);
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
      face: { look: [0, 0.35], blink: piscar(t, 0.3), open: v * 0.7, mouth: v > 0.2 ? 'o' : null, mw: 22, curve: -0.2, brow: [[-0.2, 0.4 + 0.2 * ab], [-0.2, 0.4 + 0.2 * ab]] },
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
    return out(olhar(w, 960, 640, lerp(1.2, 1.36, E.inOut(prog(t, T.multi, T.solto))) + soco, sx, sy), { vig: 1.2 });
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
    const S = { x: 1350, y: PRET.ESTRADO, s: 0.62 };
    s += F({ ...S, c: SOLDADO(0), t, flip: true, lean: -3 * pega, face: { look: [0.75, 0.15], blink: piscar(t, 0.8), brow: [[0.4, 0], [0.4, 0]], curve: -0.25 },
      armR: { to: kf2(t, [[tCond - 0.3, [110, -150]], [tCond - 0.05, [160, -236]], [tCond + 0.15, [190, -272], EZ.over]]), hand: 'fist' }, armL: { to: [-110, -150], hand: 'fist' } }) + lanca(S.x, S.y, 0.62 * 0.92, true);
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
    return out(olhar(s, lerp(945, 950, ab), lerp(470, 640, ab), zl(ab, 2.9, 1.35) + 0.08 * prog(t, T.lava, pw(36, 'before') - 0.1)), { vig: 1.2 });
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


// ====================================================================== bloco 4
// Bloco 4: o açoite e o caminho da cruz (frases 37 a 48; Mateus 27:26-29; João 19:2, 17, 19; Marcos 15:20-21;
// Lucas 23:26-28). Planos: o açoite fora de quadro (só a sombra do soldado na parede); Pilatos entrega Jesus com um
// gesto e os soldados o levam para dentro do Pretório (Mateus 27:27); as mãos trançando o ramo de espinhos; a coroa
// descendo na cabeça; o manto escarlate caindo nos ombros; o bastão posto na mão direita dele; os soldados de joelhos,
// "Hail, King of the Jews!"; os soldados rindo de perto; a câmera vai do soldado de joelhos para Jesus, calmo; a placa
// das três escritas pregada no alto da madeira (o título que Pilatos ia pôr na cruz, João 19:19); Jesus sai pela porta
// da cidade com a cruz no ombro; um soldado para o homem que vem do campo; a cruz passa para o ombro de Simão; Simão de
// perto; o rolo de Marcos com "Alexander" e "Rufus" escritos na hora; os dois nomes de perto; a multidão seguindo; as
// mulheres chorando, com as mãos no rosto; Jesus para e se vira; Jesus fala a elas; as duas coisas juntas, aproximando.
// Peças novas, só deste bloco: patio, antebraco, ramo (do bloco 8 do pilatos-lavou-as-maos-en), ajoelha (da
// jezabel-historia-en), estrada (o muro de Jerusalém com a porta, o campo e a estrada), cruzOmbro/carrega (a cruz no
// ombro de quem carrega), bastao (o bastão da zombaria), nomesMarcos (os nomes no rolo).
const BLOCO_4 = (() => {
  const K0 = LIMITES[3], K1 = LIMITES[4];
  const V = olhar;
  const riso = (t, seed = 0, k = 1) => k * (0.45 + 0.35 * Math.abs(Math.sin(t * 13 + seed)));
  // Jesus calmo: olhar baixo, pálpebra um pouco caída, boca neutra (nunca expressão forte)
  const calmo = (t, seed, o = {}) => ({ look: [0, 0.55], lid: 0.28, curve: 0, blink: piscar(t, seed), brow: [[-0.15, 0.1], [-0.15, 0.1]], ...o });
  const JE = JESUS_ESCARLATE; // com face { espinhos: true }
  const desfoca = (svg, id = 'jzBlur7') => `<g filter="url(#${id})">${svg}</g>`;

  // ---------------------------------------------------------------- tempos (todos das palavras)
  const T = {
    lash: pw(37, 'flogged') + 0.06, entrega: pw(37, 'and'), handed: pw(37, 'handed'), over: pw(37, 'over'), cruc: pw(37, 'crucified'),
    tranca: at(38), coroa: pw(38, 'thorns'), set: pw(38, 'set'), cab: pw(38, 'head'),
    capa: at(39), scarlet: pw(39, 'scarlet'), him: pw(39, 'him'), canico: pw(39, 'put#2'), staff: pw(39, 'staff'), hand: pw(39, 'hand'),
    ajoelha: pw(39, 'and'), knelt: pw(39, 'knelt'), down: pw(39, 'down'), hail: pw(39, 'hail'), king: pw(39, 'king'),
    riem: at(40), sem: at(41), title: pw(41, 'title'), nailed: pw(41, 'nailed'), cross: pw(41, 'cross'),
    sai: at(42), carrying: pw(42, 'carrying'),
    chega: at(43), forced: pw(43, 'forced'), man: pw(43, 'man'), pega: pw(43, 'country'), carry: pw(43, 'carry'), jesus43: pw(43, 'jesus'),
    perto: at(44), simon: pw(44, 'simon'), cyrene: pw(44, 'cyrene'),
    rolo: at(45), alex: pw(45, 'alexander'), rufus: pw(45, 'rufus'),
    nomes: at(46), readers: pw(46, 'readers'), knew: pw(46, 'knew'),
    seguem: at(47), followed: pw(47, 'followed'), mulheres: pw(47, 'including'), wailing: pw(47, 'wailing'),
    vira: at(48), turned: pw(48, 'turned'), daughters: pw(48, 'daughters'), weep: pw(48, 'weep'), but: pw(48, 'but'), children: pw(48, 'children'),
  };

  // ---------------------------------------------------------------- peças do bloco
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
  // de joelhos: o corpo desce, o que passa do chão some e a barra da túnica se espalha no chão (k: 0 de pé, 1 ajoelhado)
  function ajoelha(o, chao, k = 1) {
    const s = o.s, L = fig({ ...o, y: chao + 118 * s * k, noShadow: true }), id = 'b4aj' + (UID++), x = o.x, w = 150 * s, hk = 34 * s * k;
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + chao + 6 * s)}"/></clipPath>`;
    const barra = k > 0.05 ? `<path d="M ${f1(x - w)} ${f1(chao + 5 * s)} C ${f1(x - w)} ${f1(chao - hk)} ${f1(x - w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x)} ${f1(chao - hk * 1.15)} C ${f1(x + w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x + w)} ${f1(chao - hk)} ${f1(x + w)} ${f1(chao + 5 * s)} Z" fill="${shade(o.c.robe, 0.92)}" ${stk(6.5 * s)}/>` : '';
    const sombra = `<ellipse cx="${f1(x)}" cy="${f1(chao + 4 * s)}" rx="${f1(165 * s)}" ry="${f1(20 * s)}" fill="#000" opacity="0.2"/>`;
    const corpo = clip + `<g clip-path="url(#${id})">${L.tras}${k < 0.9 ? L.pes : ''}${L.corpo}${L.ombros}</g>`;
    return { ...L, sombra, corpo, barra, tudo: sombra + corpo + barra + L.cabeca + L.bracoL + L.bracoR };
  }
  // o bastão da zombaria (Mateus 27:29): uma vara fina e clara com nós, que passa pela mão (desenhada atrás dela)
  const bastao = (x, y, rot = 8, k = 1) => G(x, y, k, `<line x1="0" y1="230" x2="0" y2="-330" ${stk(17)}/><line x1="0" y1="230" x2="0" y2="-330" stroke="#CDB27A" stroke-width="9" stroke-linecap="round"/>` +
    [-250, -160, -70, 20, 110, 190].map((yy) => `<path d="M -8 ${yy} L 8 ${yy}" stroke="#8A6A3A" stroke-width="5" stroke-linecap="round"/>`).join(''), rot);

  // a estrada na saída da cidade (João 19:17: "ele saiu"): o muro de Jerusalém com a porta (em PORTA_X), à direita o
  // campo e os morros (de onde Simão vinha, Marcos 15:21) e a estrada de terra. Chão dos pés de y 900 para baixo.
  const PORTA_X = 520;
  const PORTA_D = `M ${PORTA_X - 125} 900 L ${PORTA_X - 125} 620 Q ${PORTA_X - 125} 500 ${PORTA_X} 500 Q ${PORTA_X + 125} 500 ${PORTA_X + 125} 620 L ${PORTA_X + 125} 900 Z`;
  function estrada(t, o = {}) {
    let s = `<rect x="-900" y="-700" width="3720" height="1700" fill="url(#jzSkyDay)"/>`;
    s += cloud(((300 + t * 8) % 3400) - 800, 40, 1.15, '#FFFFFF', '#E3E7EE') + cloud(((1700 + t * 6) % 3400) - 800, 170, 0.8, '#FFFFFF', '#E3E7EE');
    // o campo: dois planos de morros, verdes e secos, e uns poucos arbustos
    s += hills(690, 80, 0.0021, 11, '#BFC59C', 0, -900, 2820) + hills(780, 56, 0.0036, 23, '#A9B385', 0, -900, 2820);
    [[1500, 770], [1830, 790], [2240, 760]].forEach(([x, y], i) => { s += `<ellipse cx="${x}" cy="${y}" rx="${46 + i * 8}" ry="30" fill="#7E8E5A" ${stk(4)}/><ellipse cx="${x - 14}" cy="${y - 8}" rx="${20 + i * 4}" ry="12" fill="#98A872"/>`; });
    // o muro da cidade, com ameias, a torre do lado e a porta em arco
    const mp = { base: '#E2CBB0', line: '#B79B7A' };
    s += muro(-900, 330, 1120, 900, mp, 31, 86) + `<rect x="-900" y="330" width="2020" height="570" fill="#000" opacity="0.06"/>`;
    for (let x = -900; x < 1120; x += 70) s += `<rect x="${x}" y="292" width="40" height="44" fill="${mp.base}" ${stk(5)}/>`;
    s += `<line x1="-900" y1="333" x2="1120" y2="333" ${stk(6)}/>`;
    s += `<rect x="1060" y="200" width="200" height="700" fill="${shade(mp.base, 0.95)}" ${stk(7)}/>` + [1060, 1130, 1200].map((x) => `<rect x="${x}" y="164" width="40" height="40" fill="${shade(mp.base, 0.95)}" ${stk(5)}/>`).join('') +
      `<rect x="1144" y="320" width="30" height="74" rx="14" fill="#3A2820"/><rect x="1240" y="200" width="20" height="700" fill="#000" opacity="0.12"/>`;
    s += `<path d="M ${PORTA_X - 165} 900 L ${PORTA_X - 165} 610 Q ${PORTA_X - 165} 456 ${PORTA_X} 456 Q ${PORTA_X + 165} 456 ${PORTA_X + 165} 610 L ${PORTA_X + 165} 900 Z" fill="${shade(mp.base, 1.06)}" ${stk(7)}/>`;
    s += `<path d="${PORTA_D}" fill="#2A1C16" ${stk(7)}/>` + brilho(PORTA_X, 760, 160, 0.12);
    // o chão: terra, com a estrada que sai da porta e se abre para a frente
    s += `<rect x="-900" y="880" width="3720" height="900" fill="url(#jzAreia)"/><line x1="-900" y1="880" x2="2820" y2="880" ${stk(6)}/>`;
    s += `<path d="M ${PORTA_X - 140} 882 L ${PORTA_X + 140} 882 C 1100 900 1900 940 2820 960 L 2820 1500 L -900 1500 L -900 1040 C -200 980 200 920 ${PORTA_X - 140} 882 Z" fill="#E9D7B6" opacity="0.7"/>`;
    [[-300, 1080, 30], [260, 1210, 24], [1320, 1120, 26], [1960, 1180, 34], [2400, 1050, 22], [820, 1340, 30]].forEach(([x, y, r]) => {
      s += `<path d="M ${x - r} ${y} q ${r * 0.3} ${-r * 0.8} ${r} ${-r * 0.7} q ${r * 0.8} ${r * 0.1} ${r} ${r * 0.7} Z" fill="#BFA47C" ${stk(4)}/>`;
    });
    return s;
  }
  // escurece quem ainda está debaixo do arco da porta (k: 0 dentro do escuro, 1 já na luz)
  const sombraPorta = (k) => { if (k > 0.99) return ''; const id = 'b4Pt' + (UID++); return `<clipPath id="${id}"><path d="${PORTA_D}"/></clipPath><rect x="${PORTA_X - 200}" y="440" width="400" height="480" fill="#2A1C16" opacity="${r3(0.92 * (1 - k))}" clip-path="url(#${id})"/>`; };

  // a cruz no ombro (João 19:17; Lucas 23:26): a trave longa apoiada no ombro (à direita de quem vê), o pé arrastando
  // no chão atrás e a travessa perto do alto, nas cores da cruzMadeira. Espaço do boneco (pés em (0, 0)). C é o ponto
  // do ombro onde a trave apoia; a inclinação sai de o pé tocar o chão (y = 0).
  const CRZ = { L: 900, topo: 290, tr: 250, meia: 250 }, OMBRO = [64, -338];
  function cruzOmbro(C = OMBRO) {
    const atras = CRZ.L - CRZ.topo, ang = Math.asin(clamp(-C[1] / atras, 0.1, 0.95)) * 180 / PI, jx = CRZ.topo - CRZ.tr;
    let g = `<rect x="${-atras}" y="-22" width="${CRZ.L}" height="44" rx="5" fill="#7A5634" ${stk(6)}/>`;
    g += `<path d="M ${-atras + 30} -7 L ${CRZ.topo - 40} -9 M ${-atras + 90} 9 L ${CRZ.topo - 90} 8" fill="none" stroke="#5E3F24" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
    g += `<rect x="${jx - 20}" y="${-CRZ.meia}" width="40" height="${2 * CRZ.meia}" rx="5" fill="#86603C" ${stk(6)}/><path d="M ${jx - 6} ${-CRZ.meia + 26} L ${jx - 7} ${CRZ.meia - 30}" stroke="#5E3F24" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
    return `<g transform="translate(${f1(C[0])} ${f1(C[1])}) rotate(${f1(-ang)})">${g}</g>`;
  }
  // onde fica, no espaço do boneco, o ponto a d da trave (d > 0 para o alto, d < 0 para o pé)
  const naTrave = (d) => { const sa = clamp(-OMBRO[1] / (CRZ.L - CRZ.topo), 0.1, 0.95), ca = Math.sqrt(1 - sa * sa); return [OMBRO[0] + ca * d, OMBRO[1] - sa * d]; };
  const MAO_CRZ = { R: naTrave(100), L: naTrave(-315) };
  // o mesmo transform do fig (x, y, lean, escala, flip e o sobe-desce do passo), para desenhar no espaço do boneco
  function noBoneco(o, inner) {
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)}) translate(0 ${f1(bob)})">${inner}</g>`;
  }
  // quem carrega: a cruz atrás do corpo e as duas mãos segurando a trave (por cima dela). k: 1 segurando, 0 mãos soltas.
  // o.maos = [mL, mR]: as mãos em outro lugar (no espaço do boneco). o.semCruz: só o boneco (a cruz é desenhada à parte).
  // camadas(): as partes separadas, para pôr a cruz entre dois bonecos.
  function camadas(o, k = 1) {
    const solta = [[-102, -130], [104, -130]], M = o.maos || [MAO_CRZ.L, MAO_CRZ.R];
    const mL = [lerp(solta[0][0], M[0][0], k), lerp(solta[0][1], M[0][1], k)], mR = [lerp(solta[1][0], M[1][0], k), lerp(solta[1][1], M[1][1], k)];
    const L = fig({ ...o, armL: { to: mL, hand: 'fist', front: true }, armR: { to: mR, hand: 'fist', front: true } });
    return { sombra: L.sombra, cruz: o.semCruz ? '' : noBoneco(o, cruzOmbro()), corpo: L.tras + L.pes + L.corpo + L.ombros + L.cabeca, maos: L.bracoL + L.bracoR };
  }
  function carrega(o, k = 1) { const c = camadas(o, k); return c.sombra + c.cruz + c.corpo + c.maos; }
  // ponto do espaço do boneco o no cenário, e o contrário (o mesmo transform do noBoneco)
  function aMundo(o, p) {
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk), fx = o.flip ? -1 : 1;
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = ((o.lean || 0) + (wk == null ? 0 : sw * 4.5)) * PI / 180;
    const x = p[0] * s * fx, y = (p[1] + bob) * s;
    return [o.x + x * Math.cos(lean) - y * Math.sin(lean), o.y + x * Math.sin(lean) + y * Math.cos(lean)];
  }
  function doMundo(o, P) {
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk), fx = o.flip ? -1 : 1;
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = ((o.lean || 0) + (wk == null ? 0 : sw * 4.5)) * PI / 180;
    const dx = P[0] - o.x, dy = P[1] - o.y, x = dx * Math.cos(lean) + dy * Math.sin(lean), y = -dx * Math.sin(lean) + dy * Math.cos(lean);
    return [x / s / fx, y / s - bob];
  }
  // Jesus no caminho: a roupa dele de novo (Marcos 15:20) e a coroa de espinhos (o texto não diz que foi tirada)
  const jesusCaminho = (t, seed, o = {}) => calmo(t, seed, { espinhos: true, look: [0.45, 0.35], lid: 0.25, brow: [[-0.3, 0.15], [-0.3, 0.15]], ...o });
  // o mesmo transform da cabeça do fig (para desenhar por cima do rosto, antes dos braços da frente)
  const naCabeca = (o, inner) => noBoneco(o, `<g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g>`);
  // lágrimas escorrendo dos dois olhos (look: o mesmo olhar do rosto, para sair do lugar do olho)
  const lagrimas = (t, look, seed = 0) => [-1, 1].map((sx, i) => {
    const d = (t * 0.9 + i * 0.5 + seed) % 1, x = sx * 41 + look[0] * 13, y = 12 + look[1] * 9 + d * 40;
    return `<path d="M ${f1(x)} ${f1(y - 13)} C ${f1(x - 8)} ${f1(y)} ${f1(x - 8)} ${f1(y + 8)} ${f1(x)} ${f1(y + 8)} C ${f1(x + 8)} ${f1(y + 8)} ${f1(x + 8)} ${f1(y)} ${f1(x)} ${f1(y - 13)} Z" fill="#9CCBF0" stroke="${OL}" stroke-width="3.5" opacity="${r3(1 - d * 0.6)}"/>`;
  }).join('');
  // as mulheres chorando (Lucas 23:27: "mourned and wailed"): o véu cobre as sobrancelhas, então o choro fica na boca
  // triste, nas lágrimas, na cabeça caída e no gesto, diferente para cada uma (o.gesto: 0 as duas mãos nos olhos, 1 uma
  // mão enxugando o rosto e a outra no peito, 2 as mãos juntas no peito). modo 'ouve': as mãos juntas no peito, olhando
  // para ele.
  const GESTOS = [[[-30, -390], [30, -390]], [[-60, -354], [28, -238]], [[-16, -240], [16, -240]]];
  function mulherChora(o, t, i, modo = 'chora', extra = {}) {
    const g = o.gesto ?? 0, ouve = modo === 'ouve', M = ouve ? [[-22 - 4 * g, -226], [22 - 4 * g, -226]] : GESTOS[g];
    const solu = ouve ? 0 : Math.max(0, Math.sin(t * 5.2 + i * 1.7)); // o soluço: o corpo dá um tranco e a cabeça cai
    const f = { look: ouve ? [0.7, 0.05] : [0.1, 0.8], blink: ouve ? piscar(t, i * 0.9 + 0.2) : g === 1 ? 0.6 : 0, open: 0, curve: ouve ? -0.45 : -0.75, mw: 18, ...extra };
    const oo = { ...o, c: MULHER_J(i), t, tilt: (o.tilt || 0) + (ouve ? 3 : g === 2 ? 9 : 4) + solu * 3, bob: (o.bob || 0) - solu * 5 };
    const L = fig({ ...oo, face: f, armL: { to: M[0], hand: 'mitt', front: true }, armR: { to: M[1], hand: 'mitt', front: true } });
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + naCabeca(oo, lagrimas(t, f.look, i * 0.37)) + L.bracoL + L.bracoR;
  }

  // ---------------------------------------------------------------- 37. "Then he had Jesus flogged..."
  // Uma parede de pedra com a luz batendo; na parede, só a sombra do soldado erguendo o chicote e descendo em "flogged".
  // Ninguém apanhando à vista.
  function scAcoite(t) {
    let s = muro(-400, -300, 2320, 1500, { base: '#B49C80', line: '#8A7460' }, 57, 120) + `<rect x="-400" y="-300" width="2720" height="1800" fill="#2A1612" opacity="0.3"/>`;
    s += brilho(760, 420, 900, 0.5) + `<rect x="1380" y="-300" width="240" height="1800" fill="#000" opacity="0.28" transform="skewX(-10)"/>`;
    const a1 = T.lash;
    const mao = kf2(t, [[K0, [70, -200]], [a1 - 0.45, [190, -330]], [a1 - 0.14, [180, -470], EZ.over], [a1, [270, -170], EZ.snap], [a1 + 0.25, [250, -170]], [T.entrega, [215, -260]]]);
    const lag = t < a1 - 0.12 ? 0 : t < a1 ? -1.3 * prog(t, a1 - 0.12, a1) : -1.3 + 1.6 * EZ.snap(prog(t, a1, a1 + 0.25));
    const chicote = (x, y, fa) => { const a = fa + 0.4 + lag, b = a + 0.5; return `<path d="M ${f1(x)} ${f1(y)} Q ${f1(x + Math.cos(a) * 170)} ${f1(y + Math.sin(a) * 170)} ${f1(x + Math.cos(b) * 380)} ${f1(y + Math.sin(b) * 380)}" fill="none" stroke="#000" stroke-width="14" stroke-linecap="round"/>`; };
    const L = fig({ x: 520, y: 1040, s: 1.15, c: SOLDADO(0), t, noShadow: true, lean: -2, armR: { to: mao, hand: 'fist', prop: chicote }, armL: { to: [-100, -150], hand: 'fist' } });
    s += `<g opacity="0.62" transform="translate(150 0) skewX(-8)"><g filter="url(#plSil)">${L.tudo}</g></g>`;
    const [ax, ay] = tremor(t, a1, 14, 0.35);
    const z = 1.04 + 0.1 * prog(t, K0, T.entrega) + (t > a1 ? 0.05 * EZ.snap(prog(t, a1, a1 + 0.1)) : 0);
    const flash = Math.max(0, 1 - Math.abs(t - a1) / 0.06);
    return out(PL_DEFS + V(s, 960, 520, z, ax, ay) + (flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${r3(0.22 * flash)}"/>` : ''), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 37. "...and handed him over to be crucified."
  // O estrado do Pretório: Pilatos abre a mão para o lado de Jesus (entregando) e, em "crucified", vira o rosto; um
  // soldado puxa a corda e leva Jesus para o escuro da porta (Mateus 27:27). A câmera vai de Pilatos para a porta.
  const PORTA_PRET = 'M 810 620 L 810 330 Q 810 250 960 250 Q 1110 250 1110 330 L 1110 620 Z';
  function scEntrega(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const vai = E.inOut(prog(t, T.over - 0.1, T.tranca)), vira = E.inOut(prog(t, T.cruc, T.cruc + 0.45));
    const sS = lerp(0.62, 0.56, vai), sJ = lerp(0.62, 0.57, vai);
    const SX = lerp(880, 960, vai), JX = lerp(1080, 1010, vai), y = lerp(PRET.ESTRADO, PRET.ESTRADO - 10, vai);
    const hm = [150, -186], andar = vai > 0.02 && vai < 0.98 ? t * 7 : null;
    // primeiro quem está mais para dentro (o soldado), depois Jesus
    s += fig({ x: SX, y, s: sS, c: SOLDADO(1), t, walk: andar, flip: true, face: { look: [0.6, 0.1], blink: piscar(t, 3) }, armL: { to: [-hm[0], hm[1]], hand: 'fist' } }).tudo;
    s += jesusPreso({ x: JX, y, s: sJ, c: JESUS, t, walk: andar == null ? null : andar + 1.4, ponta: [(SX + hm[0] * sS - JX) / sJ, hm[1]],
      face: calmo(t, 1.4, { look: [-0.4, 0.55] }) }).tudo;
    const idD = 'b4Pd' + (UID++);
    if (vai > 0.01) s += `<clipPath id="${idD}"><path d="${PORTA_PRET}"/></clipPath><rect x="700" y="200" width="520" height="440" fill="#1E1412" opacity="${r3(0.85 * vai)}" clip-path="url(#${idD})"/>`;
    // Pilatos: a mão direita (de quem vê) abre para o lado de Jesus em "handed"; depois ele vira o rosto
    const mR = kf2(t, [[T.entrega, [100, -150]], [T.handed - 0.05, [150, -200]], [T.handed + 0.35, [236, -226], EZ.over], [T.cruc, [232, -220]], [T.cruc + 0.5, [118, -160]]]);
    s += fig({ x: 600, y: PRET.ESTRADO, s: 0.64, c: PILATOS, t, bob: Math.sin(t * 2.2) * 2, tilt: -4 * vira, hx: -6 * vira,
      face: { look: [lerp(0.8, -0.9, vira), lerp(0.4, 0.55, vira)], lid: 0.45 * vira, blink: piscar(t, 0.4), brow: [[-0.35, 0.3], [-0.35, 0.3]], curve: -0.3, mw: 22 },
      armR: { to: mR, hand: 'open' }, armL: { to: [-100, -150] } }).tudo;
    const p = E.inOut(prog(t, T.handed - 0.1, T.cruc + 0.2));
    return out(V(s, lerp(700, 880, p), lerp(420, 440, p), lerp(1.75, 1.5, p) + 0.05 * prog(t, T.cruc, T.tranca)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 38. a coroa de espinhos
  // De perto: as mãos de um soldado trançam o ramo (o anel vai se fechando); corte para Jesus em plano médio, calmo, e
  // a coroa descendo das mãos do soldado até a cabeça em "head".
  function scTranca(t) {
    let s = patio(t, { tx: 1500, esc: 0.5 }) + `<rect x="-800" y="-700" width="3520" height="2600" fill="#000" opacity="0.25"/>`;
    const k = 0.25 + 0.75 * E.inOut(prog(t, T.tranca + 0.1, T.coroa - 0.25));
    const gira = (t - T.tranca) * 0.5, c = SOLDADO(0);
    const tw = (sd) => Math.sin(t * 5 + (sd > 0 ? PI : 0)) * 16; // as mãos torcem o ramo, uma de cada vez
    s += G(960, 520, 1, ramo(t, k, 300, 96, -PI * 0.15 + gira * 0.3));
    s += antebraco(240, 1200, 680 + tw(-1), 540 + tw(-1) * 0.6, 92, c) + antebraco(1680, 1200, 1240 - tw(1), 520 + tw(1) * 0.6, 92, c);
    const z = 1.08 + 0.16 * E.inOut(prog(t, T.tranca, T.coroa)), rot = Math.sin(t * 0.8) * 1.5;
    return out(`<g transform="rotate(${f1(rot)} 960 540)">${V(s, 960, 560, z)}</g>`, { vig: 1.5 });
  }
  const PJ = { x: 880, y: 1240, s: 1.3 };
  function scCoroa(t) {
    let s = patio(t, { tx: 1450, esc: 0.42 });
    const hx = PJ.x, hy = PJ.y - 398 * PJ.s, chega = E.inOut(prog(t, T.coroa + 0.05, T.cab + 0.1)), assentou = t >= T.cab + 0.1;
    s += fig({ ...PJ, c: JESUS, t, face: calmo(t, 1.3, { espinhos: assentou, look: [0.05, 0.7] }) }).tudo;
    if (!assentou) s += G(hx, hy + lerp(-220, 0, chega), PJ.s, coroaEspinhos());
    // as mãos do soldado descem com a coroa (vêm de cima, de fora do quadro) e soltam
    const solta = E.inOut(prog(t, T.cab + 0.15, T.cab + 0.7)), dy = lerp(-220, 0, chega) - 320 * solta;
    const yM = hy - 64 * PJ.s + dy, c = SOLDADO(1);
    s += antebraco(hx - 330, -400, hx - 140 * PJ.s, yM - 6, 74, c) + antebraco(hx + 340, -400, hx + 140 * PJ.s, yM - 6, 74, c);
    const z = 1.36 + 0.1 * E.inOut(prog(t, T.coroa, T.capa)), [sx, sy] = tremor(t, T.cab + 0.1, 5, 0.25);
    return out(V(s, 900, 760, z, sx, sy), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 39. o manto escarlate, o bastão e "Hail, King of the Jews!"
  // O manto cai nos ombros de cima para baixo enquanto um soldado põe a mão no ombro dele, de deboche.
  function scCapa(t) {
    let s = patio(t, { tx: 1560, esc: 0.4 });
    const P = { x: 980, y: 1180, s: 1.1 }, k = E.inOut(prog(t, T.scarlet, T.him + 0.2));
    const sh = [P.x - 84 * P.s, P.y - 292 * P.s];
    const S = { x: 560, y: 1180, s: 1.05 };
    const alvo = [(sh[0] - S.x) / S.s + 10, (sh[1] - S.y) / S.s - 8];
    const mS = kf2(t, [[T.capa, [106, -140]], [T.capa + 0.35, [150, -250]], [T.capa + 0.75, alvo, EZ.over]]);
    s += fig({ ...S, c: SOLDADO(0), t, lean: 4, face: { look: [0.8, 0.1], eyes: 'feliz', smirk: 0.7, curve: 0.3, open: 0, brow: [[0.3, 0.3], [-0.2, 0.5]] }, armR: { to: mS, hand: 'open' }, armL: { to: [-104, -140] } }).tudo;
    // a capa: a mesma figura com e sem ela; a capa aparece de cima para baixo, como se caísse nos ombros
    const id = 'b4Cp' + (UID++), yR = lerp(P.y - 330 * P.s, P.y + 40, k);
    const face = calmo(t, 2.2, { look: [0.1, 0.65], espinhos: true });
    const L0 = fig({ ...P, c: JESUS, t, face }), L1 = fig({ ...P, c: JE, t, face, cloakWind: 0.08 * (1 - k) });
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + yR)}"/></clipPath>`;
    const aba = G(P.x, P.y, P.s, [-1, 1].map((sd) => `<path d="M ${sd * 100} -334 Q ${sd * 122} -250 ${sd * 84} -150 L ${sd * 52} -156 Q ${sd * 70} -250 ${sd * 40} -334 Z" fill="${JE.cloak}" ${stk(5.5)}/>`).join(''));
    s += clip + L1.sombra + L0.tras + `<g clip-path="url(#${id})">${L1.tras}</g>` + L1.pes + L1.corpo + `<g clip-path="url(#${id})">${aba}</g>` + L1.bracoL + L1.bracoR + L1.cabeca;
    const z = lerp(1.4, 1.2, E.inOut(prog(t, T.capa, T.canico))), [sx, sy] = tremor(t, T.scarlet + 0.15, 4, 0.3);
    return out(V(s, 860, 760, z, sx, sy), { vig: 1.4 });
  }
  // O bastão: o braço de um soldado entra pela esquerda com a vara e a põe na mão direita dele (a da esquerda de quem
  // vê, Mateus 27:29); o braço sai. A câmera desce do rosto calmo para a mão.
  const PB = { x: 1060, y: 1330, s: 1.3 }, MAO_B = [-118, -214], ROT_B = -12;
  function scBastao(t) {
    let s = patio(t, { tx: 1640, esc: 0.42 });
    const pega = E.inOut(prog(t, T.canico + 0.05, T.staff + 0.3)), sai = E.inOut(prog(t, T.staff + 0.5, T.hand + 0.4));
    const segura = pega > 0.97;
    // a mão dele sobe um pouco para receber
    const mJ = [MAO_B[0] - 10 * (1 - pega), MAO_B[1] + 36 * (1 - pega)];
    const mw = [PB.x + mJ[0] * PB.s, PB.y + mJ[1] * PB.s]; // a mão dele no cenário
    const ks = PB.s * 0.82, ra = ROT_B * PI / 180;
    // onde o soldado segura a vara: no alto dela (ponto (0, -150) da vara), longe do rosto dele
    const pto = (vx, vy) => [vx + 150 * ks * Math.sin(ra), vy - 150 * ks * Math.cos(ra)];
    const vx = lerp(mw[0] - 430, mw[0], pega), vy = lerp(mw[1] - 70, mw[1], pega);
    if (!segura) s += bastao(vx, vy, ROT_B, ks); // atrás da mão dele, como quando ele já segura
    s += fig({ ...PB, c: JE, t, face: calmo(t, 0.8, { espinhos: true, look: [-0.15, 0.75] }),
      armL: { to: mJ, hand: 'fist', front: true, prop: segura ? (x, y) => bastao(x, y, ROT_B, 0.82) : null, propBack: true }, armR: { to: [102, -130] } }).tudo;
    const c = SOLDADO(2);
    if (!segura) {
      // a vara chega da esquerda, um pouco do alto, na mão do soldado, e desce até a mão dele
      const [gx, gy] = pto(vx, vy);
      s += antebraco(gx - 620, gy + 24, gx, gy, 76, c);
    } else if (sai < 0.98) {
      // o soldado solta e recolhe o braço para a esquerda
      const [gx, gy] = pto(mw[0], mw[1]), ax = gx - 520 * sai, ay = gy - 30 * sai;
      s += antebraco(ax - 620, ay + 24, ax, ay, 76, c);
    }
    const p = E.inOut(prog(t, T.canico, T.ajoelha));
    return out(V(s, lerp(1010, 960, p), lerp(910, 940, p), lerp(1.16, 1.26, p)), { vig: 1.4 });
  }
  // De joelhos: os dois soldados se ajoelham diante dele em "knelt down" e o da esquerda fala "Hail, King of the Jews!"
  // com o braço erguido para o alto (a saudação de deboche); o outro ri. Jesus em pé no meio, calmo, de manto, coroa e bastão.
  function scAjoelham(t) {
    let s = patio(t, { tx: 960, esc: 0.36 });
    const kn = E.inOut(prog(t, T.knelt - 0.05, T.down + 0.15)), fala = falaEntre(t, T.hail, fim(39));
    s += fig({ x: 960, y: 1150, s: 1.0, c: JE, t, face: calmo(t, 0.9, { espinhos: true, look: [0, 0.7] }),
      armL: { to: MAO_B, hand: 'fist', front: true, prop: (x, y) => bastao(x, y, ROT_B, 0.82), propBack: true }, armR: { to: [102, -130] } }).tudo;
    [[520, 0, false, 1], [1400, 2, true, 0]].forEach(([x, i, fl, fala1]) => {
      // a mão erguida para o alto (longe dele); a outra fechada no peito
      const ab = EZ.over(prog(t, T.hail - (fala1 ? 0.25 : 0.05), T.hail + (fala1 ? 0.15 : 0.4)));
      const mF = kf2(ab, [[0, [108, -150]], [0.5, [176, -250]], [1, [150, -446]]]);
      const L = ajoelha({ x, s: 1.0, c: SOLDADO(i), t, flip: fl, lean: (fl ? -1 : 1) * 8 * kn,
        face: { look: [0.8, -0.3], eyes: fala1 ? null : 'feliz', open: fala1 ? Math.max(fala, 0.1 * kn) : riso(t, i, 0.6 * kn), curve: 0.45, smirk: fala1 ? 0.5 : 0, mw: 25, brow: [[-0.2, 0.5], [-0.2, 0.5]], blink: 0 },
        armR: { to: mF, hand: 'open' }, armL: { to: [-24, -224], hand: 'fist', front: true } }, 1150, kn);
      s += L.tudo;
    });
    const snap = t < T.hail ? 0 : EZ.snap(prog(t, T.hail, T.hail + 0.2));
    const z = 1.04 + 0.04 * prog(t, T.ajoelha, T.hail) + 0.1 * snap + 0.03 * prog(t, T.hail, T.riem);
    return out(V(s, lerp(960, 860, snap), lerp(760, 720, snap), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 40. "It was mockery."
  // Dois soldados rindo de perto; Jesus fora de foco atrás, entre eles, parado.
  function scRiem(t) {
    let s = patio(t, { tx: 1200, esc: 0.42 });
    s += desfoca(fig({ x: 990, y: 1110, s: 0.92, c: JE, t, face: calmo(t, 0.5, { espinhos: true }) }).tudo, 'jzBlur7');
    s += fig({ x: 1360, y: 1380, s: 1.65, c: SOLDADO(2), t, flip: true, noShadow: true, tilt: -5 + Math.sin(t * 10) * 2, bob: -Math.abs(Math.sin(t * 9 + 1)) * 8,
      face: { look: [0.2, 0.1], eyes: 'feliz', open: clamp(riso(t, 3, 1)), curve: 0.5, mw: 26, brow: [[0.2, 0.4], [0.2, 0.4]] }, armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
    s += fig({ x: 640, y: 1400, s: 1.8, c: SOLDADO(0), t, noShadow: true, tilt: 6 + Math.sin(t * 11) * 2, bob: -Math.abs(Math.sin(t * 9)) * 8,
      face: { look: [0.6, 0.1], eyes: 'feliz', open: clamp(riso(t, 1, 1)), curve: 0.5, mw: 27, brow: [[0.25, 0.4], [0.25, 0.4]] }, armL: { to: [-104, -150] }, armR: { to: [104, -150] } }).tudo;
    const sn = EZ.snap(prog(t, T.riem, T.riem + 0.18)), z = 1.0 + 0.05 * sn + 0.04 * prog(t, T.riem, T.sem);
    return out(V(s, 980, 600, z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 41. "But without knowing it, they were using the very title..."
  // O soldado de joelhos, de perto, ainda com o braço erguido e o riso parado; a câmera passa dele para Jesus, calmo,
  // e a cena perde a cor devagar.
  function scSemSaber(t) {
    let s = patio(t, { tx: 1300, esc: 0.45 });
    const p = E.inOut(prog(t, T.sem + 0.3, T.title - 0.1));
    s += fig({ x: 1220, y: 1250, s: 1.05, c: JE, t, face: calmo(t, 1.7, { espinhos: true, look: [-0.2, 0.6], lid: 0.2 }),
      armL: { to: MAO_B, hand: 'fist', front: true, prop: (x, y) => bastao(x, y, ROT_B, 0.82), propBack: true }, armR: { to: [102, -130] } }).tudo;
    s += ajoelha({ x: 520, s: 1.6, c: SOLDADO(0), t, lean: 8, face: { look: [0.9, -0.5], curve: 0.4, smirk: 0.4, mw: 25, brow: [[-0.2, 0.5], [-0.2, 0.5]], blink: piscar(t, 1.1) },
      armR: { to: [150, -446], hand: 'open' }, armL: { to: [-24, -224], hand: 'fist', front: true } }, 1460, 1).tudo;
    s += tinta('#8C8AA0', 0.25 * p);
    return out(V(s, lerp(600, 1160, p), lerp(990, 870, p), lerp(1.22, 1.14, p)), { vig: 1.3 + 0.3 * p });
  }
  // A placa das três escritas (João 19:19-20) desce e é pregada no alto da madeira da cruz em "nailed" (o baque e um
  // tremor; os pregos são as cabeças nos cantos, sem martelo); em "cross", as três linhas acendem uma por uma e a câmera
  // se afasta. Ninguém na cruz: é o que ainda vai acontecer.
  function scPlaca(t) {
    const B = { x: 960, y: 2080, s: 3 };
    let s = `<rect x="-900" y="-700" width="3720" height="2600" fill="url(#jzSkyDay)"/>` + brilho(1380, 120, 700, 0.7, 'jzGlowW');
    s += cloud(((200 + t * 10) % 3000) - 600, 120, 1.3, '#FFFFFF', '#E3E7EE') + cloud(((1500 + t * 7) % 3000) - 600, 560, 0.9, '#FFFFFF', '#E3E7EE');
    s += G(B.x, B.y, B.s, cruzMadeira({ alta: true }));
    const desce = EZ.over(prog(t, T.title + 0.05, T.nailed)), bateu = t >= T.nailed;
    const luz = [0, 1, 2].map((i) => E.inOut(prog(t, T.cross - 0.3 + i * 0.28, T.cross + i * 0.28 + 0.1)));
    const py = B.y - 566 * B.s - lerp(520, 0, desce);
    s += G(B.x, py, 0.2 * B.s, placaTres(t, [1, 1, 1], luz), bateu ? 0 : lerp(-6, 0, desce));
    const [sx, sy] = tremor(t, T.nailed, 14, 0.35), afasta = E.inOut(prog(t, T.cross - 0.2, T.sai));
    const z = lerp(1.25, 0.86, afasta) + (bateu ? 0.05 * EZ.snap(prog(t, T.nailed, T.nailed + 0.1)) * (1 - prog(t, T.nailed + 0.1, T.nailed + 0.6)) : 0);
    return out(V(s, 960, lerp(400, 560, afasta), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 42. "Jesus went out carrying his own cross."
  // A porta da cidade: Jesus sai do escuro do arco com a cruz no ombro, devagar, com um soldado na frente; a câmera
  // acompanha e aproxima.
  const YE = 960; // chão da estrada (pés de quem anda no meio da estrada)
  function scSai(t) {
    let s = estrada(t);
    const u = t - T.sai, jx = PORTA_X + 40 + u * 70, sJ = 0.74;
    const k = E.inOut(prog(t, T.sai, T.sai + 1.2)), jy = lerp(905, YE, k);
    // o soldado na frente (já fora) e Jesus saindo do arco
    s += fig({ x: jx + 430, y: YE, s: 0.76, c: SOLDADO(1), t, walk: t * 6 + 1.5, face: { look: [0.7, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    const o = { x: jx, y: jy, s: lerp(0.66, sJ, k), c: JESUS, t, walk: t * 4.2, lean: 4, face: jesusCaminho(t, 2.1) };
    s += carrega(o) + sombraPorta(k);
    const p = E.inOut(prog(t, T.sai, T.chega));
    return out(V(s, lerp(640, jx + 60, p), lerp(640, 690, p), lerp(1.2, 1.42, p)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 43. Simão (Marcos 15:21; Lucas 23:26)
  // O campo: Simão vem pela estrada, da direita (do campo para a cidade); a procissão vem da esquerda. Em "forced", o
  // soldado da frente estica o braço e o segura pelo ombro; Simão para, assustado, e olha a cruz.
  function scSimaoChega(t) {
    let s = estrada(t);
    const u = t - T.chega, uF = T.forced - T.chega, para = E.out(prog(t, T.forced - 0.4, T.forced + 0.2));
    const jx = 690 + Math.min(u, uF) * 50 + Math.max(0, u - uF) * 8, andaJ = t < T.forced + 0.2 ? t * 4.2 : null;
    const sxS = lerp(1960, 1440, E.out(prog(t, T.chega, T.forced + 0.1))), andaS = t < T.forced ? t * 7 : null;
    // o soldado vai na frente de Jesus e, em "forced", dá dois passos até Simão
    const passo = E.inOut(prog(t, T.forced - 0.5, T.forced + 0.15)), solX = lerp(jx + 330, sxS - 196, passo);
    // a mão dele estica até o ombro de Simão (o ombro do lado do soldado)
    const alvo = [(sxS - 84 * 0.76 - solX) / 0.76 + 4, -284];
    const mS = kf2(t, [[T.forced - 0.35, [110, -150]], [T.forced - 0.1, [170, -240]], [T.forced + 0.2, alvo, EZ.over], [T.pega, alvo]]);
    s += carrega({ x: jx, y: YE, s: 0.74, c: JESUS, t, walk: andaJ, lean: 4, face: jesusCaminho(t, 2.4) });
    const andaSol = passo > 0.02 && passo < 0.98 ? t * 7 + 1.5 : t < T.forced - 0.5 ? t * 6 + 1.5 : null;
    s += fig({ x: solX, y: YE, s: 0.76, c: SOLDADO(1), t, walk: andaSol, lean: 4 * para,
      face: { look: [0.8, 0], blink: piscar(t, 3), brow: [[0.6, 0.1], [0.6, 0.1]], open: 0.25 * (prog(t, T.forced, T.forced + 0.1) - prog(t, T.forced + 0.6, T.forced + 0.8)), mw: 22 },
      armR: { to: mS, hand: 'open' }, armL: { to: [-104, -150] } }).tudo;
    const susto = E.out(prog(t, T.forced + 0.05, T.forced + 0.35)), olha = E.inOut(prog(t, T.man + 0.2, T.man + 0.8));
    s += fig({ x: sxS, y: YE, s: 0.76, c: SIMAO, t, walk: andaS, flip: true, lean: -4 * susto,
      face: { look: [lerp(0.5, 0.9, olha), lerp(0, 0.2, olha)], wide: 0.45 * susto, blink: susto > 0.3 ? 0 : piscar(t, 1.6), brow: [[-0.2, 0.2 + 0.5 * susto], [-0.2, 0.2 + 0.5 * susto]], curve: -0.15, mw: 20 },
      armL: { to: [-102, -130] }, armR: { to: [lerp(108, 96, susto), lerp(-150, -190, susto)] } }).tudo;
    const p = E.inOut(prog(t, T.chega, T.forced + 0.3));
    return out(V(s, lerp(1200, 1170, p), lerp(640, 690, p), lerp(1.0, 1.3, p)), { vig: 1.15 });
  }
  // A cruz passa do ombro de Jesus para o de Simão, atrás dele (Lucas 23:26: "to carry behind Jesus"), em "to carry the
  // cross of Jesus"; o soldado espera à direita. A câmera aproxima de Simão.
  function scSimaoPega(t) {
    let s = estrada(t);
    const pega = E.inOut(prog(t, T.pega + 0.1, T.carry)), k = E.inOut(prog(t, T.carry - 0.05, T.jesus43 + 0.3));
    const solta = E.inOut(prog(t, T.carry + 0.1, T.carry + 0.55));
    // Jesus atrás (mais longe), Simão na frente, entrando por baixo da trave
    const J = { x: 1210, y: YE - 15, s: 0.76, c: JESUS, t, lean: lerp(4, 1, solta), face: jesusCaminho(t, 2.6, { look: [lerp(0.45, -0.6, solta), lerp(0.35, 0.3, solta)], lid: lerp(0.25, 0, solta), brow: [[-0.35, 0.2], [-0.35, 0.2]], curve: -0.15, mw: 20 }) };
    const S = { x: 960, y: YE + 25, s: 0.82, c: SIMAO, t, lean: lerp(0, 4, k),
      face: { look: [0.6, lerp(-0.1, -0.3, pega)], blink: piscar(t, 1.6), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.2, mw: 20 } };
    s += fig({ x: 1580, y: YE - 20, s: 0.74, c: SOLDADO(1), t, flip: true, face: { look: [0.7, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    // a cruz: o mesmo desenho, levado do ombro dele ao de Simão (sobe um pouco no meio), atrás dos dois
    const C = { x: lerp(J.x, S.x, k), y: lerp(J.y, S.y, k), s: lerp(J.s, S.s, k), lean: lerp(J.lean, S.lean, k), bob: -40 * Math.sin(PI * k) };
    const naCruz = (o, d) => doMundo(o, aMundo(C, naTrave(d)));
    // as mãos dos dois seguem a trave enquanto seguram; as de Jesus soltam e descem
    const cj = camadas({ ...J, semCruz: true, maos: [naCruz(J, -315), naCruz(J, 100)] }, 1 - solta);
    const cs = camadas({ ...S, semCruz: true, maos: [naCruz(S, lerp(-330, -315, k)), naCruz(S, lerp(-200, 100, k))] }, pega);
    s += cs.sombra + cj.sombra + noBoneco(C, cruzOmbro()) + cj.corpo + cj.maos + cs.corpo + cs.maos;
    const p = E.inOut(prog(t, T.pega, T.perto));
    return out(V(s, lerp(1100, 1010, p), lerp(670, 650, p), lerp(1.22, 1.4, p)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 44. "His name was Simon, from Cyrene."
  // Simão de perto, andando com a cruz no ombro, sério, olhando para a frente (para Jesus); a câmera acompanha e aproxima.
  function scSimaoPerto(t) {
    const u = t - T.perto, x = 840 + u * 34;
    let s = `<g transform="translate(${f1(-u * 40)} 0)">${desfoca(estrada(t), 'jzBlur7')}</g>`;
    s += carrega({ x, y: 1300, s: 1.4, c: SIMAO, t, walk: t * 4.4, lean: 4,
      face: { look: [0.55, -0.05], blink: piscar(t, 1.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: -0.25, mw: 20, lid: 0.12 } });
    const p = E.inOut(prog(t, T.perto, T.rolo));
    return out(V(s, x + lerp(60, 20, p), lerp(890, 860, p), lerp(1.0, 1.12, p)), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 45-46. "Mark even gives the names of his sons..."
  // O rolo de Marcos na mesa, à luz de lamparina; "Alexander" e "Rufus" se escrevem na hora em que a voz fala (Marcos
  // 15:21: "the father of Alexander and Rufus"); depois os dois nomes de perto, acesos.
  function nomesMarcos(t, o = {}) {
    let g = '';
    const linha = (y, w) => `<path d="M ${-w / 2} ${y} l ${w} 0" stroke="#B8A27A" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`;
    g += linha(-78, 210) + linha(-46, 170) + linha(152, 200) + linha(184, 150);
    [['Alexander', 8, T.alex], ['Rufus', 96, T.rufus]].forEach(([nome, y, tw], i) => {
      const k = E.inOut(prog(t, tw, tw + 0.5)), id = 'b4Nm' + (UID++), L = clamp(o.luz != null ? o.luz : prog(t, tw + 0.4, tw + 0.9));
      if (k <= 0.01) { g += linha(y - 14, 180 - i * 60); return; }
      if (L > 0.01) g += `<ellipse cx="0" cy="${y - 14}" rx="${f1(140 - i * 40)}" ry="34" fill="#FFE2A0" opacity="${r3(0.7 * L)}" filter="url(#jzBlur7)"/>`;
      g += `<clipPath id="${id}"><rect x="-140" y="${y - 70}" width="${f1(280 * k)}" height="100"/></clipPath>`;
      g += `<text x="0" y="${y}" text-anchor="middle" font-family="Geist" font-weight="800" font-size="46" fill="#3A2A1C" clip-path="url(#${id})">${nome}</text>`;
      if (L > 0.01) g += `<path d="M ${f1(-(100 - i * 40) * L)} ${y + 14} L ${f1((100 - i * 40) * L)} ${y + 14}" stroke="#C9952E" stroke-width="6" stroke-linecap="round"/>`;
    });
    return g;
  }
  function scRolo(t) {
    let s = fundoMesa(t, 1);
    s += lamparina(1560, 790, 1.0, t);
    const k = pp(t, T.rolo, 0.5), hl = 0.6 * prog(t, T.alex, T.rufus + 0.4);
    s += rolo(900, ROLO.y, k * 1.25, 'Mark', nomesMarcos(t), { cheio: 1, abre: E.out(prog(t, T.rolo + 0.1, T.rolo + 0.7)), hl });
    const p = E.inOut(prog(t, T.rolo + 0.4, T.rufus + 0.4));
    return out(V(s, lerp(1000, 900, p), lerp(500, 520, p), lerp(1.0, 1.3, p)), { vig: 1.3 });
  }
  function scNomes(t) {
    let s = fundoMesa(t, 1.1);
    s += rolo(900, ROLO.y, 1.25, 'Mark', nomesMarcos(t, { luz: 1 }), { cheio: 1, hl: 0.6 });
    const p = E.inOut(prog(t, T.nomes, T.seguem)), rot = lerp(-3, 2, p);
    return out(`<g transform="rotate(${f1(rot)} 960 540)">${V(s, lerp(860, 940, p), lerp(560, 600, p), lerp(2.3, 2.05, p))}</g>`, { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 47. "A great number of people followed Jesus..."
  // A estrada de longe: o soldado na frente, Jesus, Simão com a cruz atrás dele e a multidão saindo da porta da cidade
  // atrás deles; a câmera se afasta para mostrar quanta gente.
  function procissao(t, o = {}) {
    const u = t - (o.t0 ?? T.seguem), dx = u * 34;
    let s = '';
    // a multidão: figurantes saindo da porta e enchendo a estrada atrás
    s += `<g transform="translate(${f1(dx)} 0)">` + multidao(t, { x0: PORTA_X - 260, x1: PORTA_X + 520, y0: 920, y1: 1000, fileiras: 3, n: 7, s0: 0.56, s1: 0.7,
      c: (i) => (i % 3 === 1 ? MULHER_J(i) : POVO(i)), seed: 47, pula: 6, olhar: 0.5 }) + '</g>';
    s += sombraPorta(0.55);
    const jx = 1260 + dx;
    s += carrega({ x: jx - 330, y: YE + 6, s: 0.74, c: SIMAO, t, walk: t * 4.4 + 0.8, lean: 4, face: { look: [0.6, -0.05], blink: piscar(t, 1.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: -0.25, mw: 20 } });
    s += fig({ x: jx, y: YE, s: 0.74, c: JESUS, t, walk: t * 4.2, face: jesusCaminho(t, 2.4) }).tudo;
    s += fig({ x: jx + 320, y: YE - 6, s: 0.76, c: SOLDADO(1), t, walk: t * 6 + 1.5, face: { look: [0.7, 0.1], blink: piscar(t, 3) }, armR: { to: [128, -200], hand: 'fist' } }).tudo;
    return s;
  }
  function scSeguem(t) {
    const s = estrada(t) + procissao(t);
    const p = E.inOut(prog(t, T.seguem + 0.2, T.mulheres - 0.1));
    return out(V(s, lerp(1180, 900, p), lerp(650, 620, p), lerp(1.45, 0.96, p)), { vig: 1.15 });
  }
  // As mulheres de perto, andando devagar, chorando com as mãos no rosto; a câmera passa por elas.
  function scMulheres(t) {
    const u = t - T.mulheres;
    let s = desfoca(estrada(t) + `<g transform="translate(${f1(u * 30)} 0)">${multidao(t, { x0: -200, x1: 2100, y0: 930, y1: 980, fileiras: 2, n: 9, s0: 0.6, s1: 0.68, c: POVO, seed: 48, pula: 5, olhar: 0.6 })}</g>`, 'jzBlur7');
    [[540, 1300, 1.22, 0, 1], [960, 1330, 1.28, 1, 0], [1390, 1290, 1.18, 3, 2]].forEach(([x, y, k, i, g]) => {
      s += mulherChora({ x: x + u * 26, y, s: k, walk: t * 3.6 + i, gesto: g }, t, i);
    });
    const p = E.inOut(prog(t, T.mulheres, T.vira));
    return out(V(s, lerp(1260, 760, p), lerp(720, 700, p), lerp(1.16, 1.22, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 48. "Jesus turned to them and said..."
  // Jesus para e se vira para trás, para as mulheres (que vêm à esquerda); Simão com a cruz entre eles. A câmera começa
  // aberta, com todos, e aproxima dele enquanto ele se vira.
  // o rosto dele falando com elas: sereno, um pouco triste, sem expressão forte
  const sereno = (t, fala, o = {}) => ({ espinhos: true, look: [-0.55, 0.3], open: fala, lid: 0, blink: piscar(t, 2.4), brow: [[-0.35, 0.2], [-0.35, 0.2]], curve: -0.15, mw: 20, ...o });
  function scVira(t) {
    let s = estrada(t);
    const vira = E.inOut(prog(t, T.turned - 0.1, T.turned + 0.45)), anda = t < T.turned ? t * 4.2 : null, u = Math.min(t, T.turned) - T.vira;
    const jx = 1300 + u * 30;
    s += carrega({ x: 930 + u * 30, y: YE - 26, s: 0.7, c: SIMAO, t, walk: t < T.turned + 0.2 ? t * 4.4 + 0.8 : null, lean: 4,
      face: { look: [lerp(0.6, 0.3, vira), -0.05], blink: piscar(t, 1.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: -0.25, mw: 20 } });
    s += fig({ x: jx, y: YE, s: 0.8, c: JESUS, t, walk: anda, tilt: -3 * vira, hx: -8 * vira,
      face: jesusCaminho(t, 2.4, sereno(t, 0, { look: [lerp(0.45, -0.55, vira), lerp(0.35, 0.3, vira)], lid: lerp(0.35, 0, vira) })) }).tudo;
    [[300, 1110, 0.92, 0, 1], [560, 1130, 0.95, 1, 0], [780, 1100, 0.9, 3, 2]].forEach(([x, y, k, i, g]) => {
      const olha = g === 0 ? {} : { look: [lerp(0.15, 0.7, vira), lerp(0.75, 0.05, vira)] }; // a que cobre os olhos continua chorando
      s += mulherChora({ x, y, s: k, gesto: g, walk: t < T.turned + 0.3 ? t * 3.6 + i : null }, t, i, 'chora', olha);
    });
    const p = E.inOut(prog(t, T.vira, T.daughters));
    return out(V(s, lerp(900, 1120, p), lerp(700, 680, p), lerp(1.06, 1.3, p)), { vig: 1.15 });
  }
  // Jesus fala, de plano médio, com a mão aberta baixa para o lado delas (fora do quadro, à esquerda). A câmera aproxima
  // devagar.
  function scFala(t) {
    let s = desfoca(estrada(t), 'jzBlur3');
    const fala = falaEntre(t, T.daughters, fim(48)), ab = E.inOut(prog(t, T.daughters - 0.2, T.daughters + 0.5));
    s += fig({ x: 1160, y: 1080, s: 1.2, c: JESUS, t, tilt: -3,
      face: sereno(t, fala), armL: { to: [lerp(-102, -176, ab), lerp(-130, -150, ab)], hand: 'open' }, armR: { to: [102, -130] } }).tudo;
    const p = E.inOut(prog(t, T.daughters, T.but));
    return out(V(s, lerp(1000, 1080, p), lerp(660, 680, p), lerp(1.0, 1.14, p)), { vig: 1.2 });
  }
  // As duas coisas juntas: as mulheres à esquerda olham para ele, duas com as mãos no peito e uma ainda chorando; Jesus
  // à direita, falando. A câmera aproxima dele e delas até o fim do bloco.
  function scFalaJuntos(t) {
    let s = estrada(t);
    const fala = falaEntre(t, T.daughters, fim(48));
    s += fig({ x: 1300, y: 1010, s: 0.9, c: JESUS, t, tilt: -3,
      face: sereno(t, fala), armL: { to: [-176, -150], hand: 'open' }, armR: { to: [102, -130] } }).tudo;
    [[480, 1080, 0.95, 0, 'ouve', 2], [760, 1110, 1.0, 1, 'chora', 1], [980, 1070, 0.9, 3, 'ouve', 0]].forEach(([x, y, k, i, modo, g]) => {
      s += mulherChora({ x, y, s: k, gesto: g }, t, i, modo, modo === 'chora' ? { look: [0.7, 0.1], blink: 0 } : {});
    });
    const p = E.inOut(prog(t, T.but, K1));
    return out(V(s, lerp(900, 1000, p), lerp(720, 700, p), lerp(1.08, 1.32, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T.entrega, f: scAcoite, ref: 'Matthew 27:26', cut: true },
    { a: T.entrega, b: T.tranca, f: scEntrega, ref: null, cut: true },
    { a: T.tranca, b: T.coroa, f: scTranca, ref: 'John 19:2', cut: true },
    { a: T.coroa, b: T.capa, f: scCoroa, ref: null, cut: true },
    { a: T.capa, b: T.canico, f: scCapa, ref: 'Matthew 27:28-29', cut: true },
    { a: T.canico, b: T.ajoelha, f: scBastao, ref: null, cut: true },
    { a: T.ajoelha, b: T.riem, f: scAjoelham, ref: null, cut: true },
    { a: T.riem, b: T.sem, f: scRiem, ref: null, cut: true },
    { a: T.sem, b: T.title, f: scSemSaber, ref: null, cut: true },
    { a: T.title, b: T.sai, f: scPlaca, ref: 'John 19:19', cut: true },
    { a: T.sai, b: T.chega, f: scSai, ref: 'John 19:17', cut: true },
    { a: T.chega, b: T.pega, f: scSimaoChega, ref: 'Mark 15:21', cut: true },
    { a: T.pega, b: T.perto, f: scSimaoPega, ref: null, cut: true },
    { a: T.perto, b: T.rolo, f: scSimaoPerto, ref: null, cut: true },
    { a: T.rolo, b: T.nomes, f: scRolo, ref: null, cut: true },
    { a: T.nomes, b: T.seguem, f: scNomes, ref: null, cut: true },
    { a: T.seguem, b: T.mulheres, f: scSeguem, ref: 'Luke 23:27-28', cut: true },
    { a: T.mulheres, b: T.vira, f: scMulheres, ref: null, cut: true },
    { a: T.vira, b: T.daughters, f: scVira, ref: null, cut: true },
    { a: T.daughters, b: T.but, f: scFala, ref: null, cut: true },
    { a: T.but, b: K1, f: scFalaJuntos, ref: null, cut: true },
  ];
  const som = [
    [K0, 'tocha', 0.25, T.entrega - K0], [T.lash - 0.14, 'whoosh2', 0.25], [T.lash, 'chicote_a', 0.35],
    [T.entrega, 'multidao', 0.15, T.tranca - T.entrega], [T.over, 'passos_b', 0.3], [T.cruc + 0.6, 'porta', 0.25],
    [T.tranca, 'tocha', 0.3, T.capa - T.tranca], [T.tranca + 0.3, 'folhas', 0.35], [T.tranca + 1.4, 'folhas', 0.3], [T.cab + 0.1, 'baque', 0.25],
    [T.scarlet, 'pano', 0.5], [T.staff, 'whoosh2', 0.2], [T.staff + 0.3, 'agarra', 0.3],
    [T.knelt, 'pano', 0.35], [T.down, 'baque', 0.3], [T.hail + 0.2, 'multidao', 0.16, T.sem - T.hail - 0.2],
    [T.sem, 'whoosh2', 0.15], [T.title + 0.05, 'whoosh2', 0.3], [T.nailed, 'golpe', 0.5], [T.cross, 'sino_grave', 0.3],
    [T.sai, 'passos_terra', 0.35, T.chega - T.sai], [T.sai, 'brisa', 0.2, T.rolo - T.sai], [T.forced - 0.1, 'agarra', 0.4], [T.carry, 'pano', 0.3], [T.jesus43 + 0.25, 'baque', 0.35],
    [T.perto, 'passos_terra', 0.3, T.rolo - T.perto],
    [T.rolo + 0.1, 'pergaminho', 0.4], [T.alex, 'escrita', 0.35], [T.rufus, 'escrita', 0.35],
    [T.seguem, 'multidao', 0.28, T.vira - T.seguem], [T.seguem, 'passos_terra', 0.3, T.vira - T.seguem],
    [T.turned, 'pano', 0.25], [T.vira, 'brisa', 0.2, K1 - T.vira],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: a primeira frase (frases 49 a 59; Marcos 15:25; Lucas 23:33-34; João 19:19-24; Salmo 22:18).
// Planos: o céu da manhã e a câmera desce do sol até as três cruzes já de pé; o monte visto da cidade, a câmera chega
// nele; a câmera passa de um criminoso ao outro; de baixo, a cabeça em silhueta e a placa que assenta no alto (as
// batidas sem martelo à vista); o cartão com o título da placa; a placa de perto, as três escritas acendendo uma por
// uma; gente embaixo olhando para cima e lendo; os chefes dos sacerdotes protestam na praça do Pretório e Pilatos, de
// braços cruzados, "What I have written, I have written" (do bloco 12 de pilatos-lavou-as-maos-en); o cartão da 1ª
// frase; a câmera chega devagar na cruz e Jesus, em silhueta, ergue a cabeça e fala; a câmera desce até os soldados
// sentados no chão, rindo, sem perceber; eles dividem as roupas e lançam as pedrinhas da sorte no pano; o rolo de João
// e a linha marcada; o rolo velho do Salmo 22 se abrindo; o cartão de João 19:24; o rolo se fecha com a fita marcando.
const BLOCO_5 = (() => {
  const K0 = LIMITES[4], K1 = LIMITES[5];
  // ---------------------------------------------------------------- tempos
  const T_JESUS49 = pw(49, 'jesus'), T_GOL = pw(49, 'golgotha') - 0.12;
  const T_NAIL = pw(51, 'nailed'), T_TITULO = pw(51, 'jesus') - 0.32, PASSO_T = (wt(51, 'jews') - wt(51, 'jesus')) / 7;
  const T_LUZ = [pw(52, 'hebrew'), pw(52, 'latin'), pw(52, 'greek')], T_MANY = pw(52, 'many') - 0.12;
  const T_CHIEF = pw(53, 'chief') - 0.1, T_PROT = pw(53, 'protested'), T_AND = pw(53, 'and') - 0.12;
  const T_CRUZA = pw(53, 'answered') - 0.1, T_FALA = pw(53, 'what') - 0.2, T_ESC2 = pw(53, 'written#2');
  const T_CARD1 = at(54), T_IS = pw(54, 'is') - 0.1, T_FATHER = pw(55, 'father'), T_FOR = pw(55, 'for') - 0.12, T_DESCE = pw(55, 'know') - 0.15;
  const T_DIV = pw(56, 'divided'), T_CAST = pw(56, 'casting') - 0.12, T_LOTS = pw(56, 'lots');
  const T_FULF = pw(57, 'fulfilled'), T_PSALM = pw(57, 'psalm') - 0.12, T_CENT = pw(57, 'centuries');
  const T_V0 = wt(58, 'they') - 0.35, PASSO_V = (wt(58, 'clothing') - wt(58, 'they')) / 11;
  const T_REM = pw(59, 'remember'), T_COMING = pw(59, 'coming');

  // ---------------------------------------------------------------- peças
  const SOL = [1760, 150]; // o sol das nove da manhã
  const gol = (t, o = {}) => golgota(t, { sol: SOL, ...o });
  const riso = (t, i, k = 1) => k * (0.3 + 0.3 * Math.abs(Math.sin(t * 9 + i * 1.7)));
  // a placa no alto da cruz do meio, desenhada à parte (para assentar e acender): dy no espaço da cruz
  const placaNaCruz = (t, dy = 0, luz = [0, 0, 0]) => G(GOL.J.x, GOL.J.y, GOL.J.s, G(0, -566 + dy, 0.2, placaTres(t, [1, 1, 1], luz)));
  const PLACA_Y = GOL.J.y - 566 * GOL.J.s; // centro da placa no cenário (y ~136)

  // ---------------------------------------------------------------- 49. a manhã: do sol até as três cruzes
  function scManha(t) {
    const g = gol(t);
    const p = E.inOut(prog(t, K0, T_JESUS49 + 0.3)), q = prog(t, T_JESUS49 + 0.3, T_GOL);
    const cx = lerp(1720, 960, p), cy = lerp(-60, 470, p), z = lerp(1.5, 0.95, p) + 0.04 * q;
    return out(PL_DEFS + olhar(g.tudo, cx, cy, z), { vig: 1.05 });
  }
  // "at Golgotha, the Place of the Skull": o monte visto de longe, por cima da cidade; a câmera chega nele
  function scLugar(t) {
    const p = E.inOut(prog(t, T_GOL, at(50)));
    return out(PL_DEFS + olhar(fora(t, 0, 0), lerp(1060, GX, p), lerp(500, 420, p), lerp(1.12, 2.1, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 50. um criminoso de cada lado
  function scLados(t) {
    const g = gol(t, { ladrao: [{ face: { look: [0.2, 0.25], blink: piscar(t, 0.4), curve: -0.4, brow: [[-0.4, 0.3], [-0.4, 0.3]] } }, { face: { look: [-0.3, 0.2], blink: piscar(t, 1.9), curve: -0.35, brow: [[-0.5, 0.35], [-0.5, 0.35]] } }] });
    const p = E.inOut(prog(t, pw(50, 'one') - 0.05, pw(50, 'side') + 0.15));
    const z = 1.72 + 0.06 * prog(t, at(50), at(51));
    return out(PL_DEFS + olhar(g.tudo, lerp(390, 1530, p), lerp(410, 400, p), z), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 51. "Above his head, they nailed a sign"
  // De baixo: a câmera sobe da cabeça em silhueta até a placa, que desce e assenta com duas batidas (sem martelo à
  // vista: o tremor e o som). A placa do crucificado é desenhada à parte, para poder assentar.
  function scPlacaSobe(t) {
    const g = gol(t, { jesus: { placa: false } });
    const desce = t < T_NAIL ? lerp(-90, -24, E.inOut(prog(t, at(51), T_NAIL))) : t < T_NAIL + 0.36 ? -24 * (1 - EZ.snap(prog(t, T_NAIL, T_NAIL + 0.08))) : 0;
    const bate = (t > T_NAIL + 0.36 ? -6 * Math.exp(-(t - T_NAIL - 0.36) * 22) : 0);
    let s = g.tudo + placaNaCruz(t, desce + bate);
    const p = E.inOut(prog(t, at(51), T_NAIL + 0.1));
    const [sx, sy] = tremor(t, T_NAIL, 9, 0.3), [sx2, sy2] = tremor(t, T_NAIL + 0.36, 6, 0.25);
    const z = lerp(2.2, 3.0, p) + 0.06 * EZ.snap(prog(t, T_NAIL, T_NAIL + 0.12)) * (1 - prog(t, T_NAIL + 0.12, T_TITULO)) + 0.1 * prog(t, T_NAIL + 0.4, T_TITULO);
    return out(PL_DEFS + olhar(s, 960, lerp(300, PLACA_Y + 40, p), z, sx + sx2, sy + sy2), { vig: 1.2 });
  }
  // o título da placa, em cartão (João 19:19 na BSB)
  const scTitulo = (t) => cartaoVersiculo(t, T_TITULO, 'JESUS OF NAZARETH, | THE KING OF THE JEWS.', 'JOHN 19:19 · BSB', { passo: PASSO_T, tam: 92 });

  // ---------------------------------------------------------------- 52. as três escritas acendem
  function scLinhas(t) {
    const luz = T_LUZ.map((tl) => E.out(prog(t, tl - 0.05, tl + 0.3)));
    const g = gol(t, { jesus: { placa: false } });
    const s = g.tudo + placaNaCruz(t, 0, luz) + brilho(960, PLACA_Y, 160, 0.35 * luz.reduce((a, b) => a + b, 0) / 3, 'jzGlowW');
    const [sx, sy] = T_LUZ.reduce((a, tl) => { const v = tremor(t, tl, 5, 0.25); return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]);
    // a câmera vai de linha em linha (PL_LY: -100, 0, 100 no espaço da placa, que tem escala 0,2 · 0,82)
    const k = 0.2 * GOL.J.s, foco = kf(t, [[at(52), -60 * k], [T_LUZ[0] - 0.1, PL_LY[0] * k], [T_LUZ[1] - 0.1, PL_LY[1] * k], [T_LUZ[2] - 0.1, PL_LY[2] * k], [T_MANY, 0]]);
    const z = lerp(4.4, 4.9, E.inOut(prog(t, at(52), T_MANY)));
    return out(PL_DEFS + olhar(s, lerp(940, 980, prog(t, at(52), T_MANY)), PLACA_Y + foco, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 52. "Many people read it."
  const LEITORES = [[600, 1090, 0.86, POVO(0), [0.45, -0.9], false], [790, 1110, 0.9, MULHER_J(1), [0.25, -0.95], false], [1130, 1100, 0.88, POVO(2), [-0.25, -0.95], true], [1330, 1085, 0.84, POVO(1), [-0.45, -0.9], true]];
  function scLeem(t) {
    const g = gol(t);
    let s = g.tudo;
    const aponta = E.inOut(prog(t, pw(52, 'read') - 0.25, pw(52, 'read') + 0.2));
    LEITORES.forEach(([x, y, k, c, lk, fl], i) => {
      const fala = i === 1 ? falaEntre(t, pw(52, 'people'), fim(52)) * 0.4 : 0;
      const armR = i === 1 ? { to: kf2(t, [[pw(52, 'many'), [108, -128]], [pw(52, 'read') - 0.1, [150, -300]], [pw(52, 'read') + 0.25, [176, -440], EZ.over]]), hand: 'point' } : undefined;
      s += fig({ x, y, s: k, c, t, flip: fl, tilt: -6 * (fl ? -1 : 1) + Math.sin(t * 1.3 + i) * 1.5, bob: Math.sin(t * 1.8 + i) * 2,
        face: { look: lk, blink: piscar(t, i * 0.9), open: fala, curve: -0.1, mw: 22, brow: [[-0.2, 0.3], [-0.2, 0.3]] }, ...(armR ? { armR } : {}) }).tudo;
    });
    const p = E.inOut(prog(t, T_MANY, at(53)));
    return out(PL_DEFS + olhar(s, lerp(880, 1010, p), 560, lerp(1.0, 1.07, p) + 0 * aponta), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 53. os chefes dos sacerdotes protestam (João 19:21)
  // Do bloco 12 de pilatos-lavou-as-maos-en: Pilatos na porta, no estrado; os líderes na praça, o da frente fala e
  // aponta para ele, os outros reclamam de punho fechado. A placa já está na cruz, então ninguém segura placa aqui.
  const SAC = [[330, 1070, 0.88, 2], [650, 1080, 0.92, 0], [480, 1110, 0.92, 1], [170, 1125, 0.95, 3]]; // x, y, escala, índice
  function praca(t) {
    let s = pretorioFora(t, { hora: 'dia', soldados: true });
    const dura = E.inOut(prog(t, T_PROT + 0.4, T_AND));
    s += fig({ x: 960, y: 620, s: 0.62, c: PILATOS, t, face: { look: [-0.55, 0.65], lid: 0.3, blink: piscar(t, 0.3), curve: -0.3, mw: 24, brow: [[lerp(0, 0.45, dura), 0.1], [lerp(0, 0.45, dura), 0.1]] } }).tudo;
    const ord = [...SAC].sort((a, b) => a[1] - b[1]);
    ord.forEach(([x, y, k, i]) => {
      const fala = i === 0, voz = fala ? falaEntre(t, T_CHIEF + 0.1, T_AND + 0.3) : i === 1 ? falaEntre(t, T_PROT, T_AND) * 0.6 : 0;
      const aponta = fala ? E.inOut(prog(t, T_PROT - 0.25, T_PROT + 0.2)) : 0, enfase = fala ? Math.sin(PI * prog(t, T_PROT + 0.3, T_PROT + 0.8)) : 0;
      const mao = fala ? [lerp(108, 176, aponta) + 12 * enfase, lerp(-128, -436, aponta) - 20 * enfase] : i === 1 ? kf2(t, [[T_PROT - 0.3, [108, -128]], [T_PROT + 0.2, [150, -330], EZ.over]]) : [108, -128];
      const outra = i === 1 ? [-108, -128] : i === 0 ? [-108 + 30 * enfase, -128 - 70 * enfase] : [-60, -190];
      const bravo = 0.45 + 0.2 * prog(t, T_PROT, T_PROT + 0.5);
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, bob: fala ? -voz * 3 : Math.sin(t * 2 + i) * 2,
        face: { look: [0.55, -0.7], blink: piscar(t, i * 0.8), open: voz * 0.8, curve: -0.5, mw: 24, brow: [[bravo, 0.25], [bravo, 0.25]] },
        armR: { to: mao, hand: fala ? 'point' : 'fist' }, armL: { to: outra, hand: 'fist', front: i > 1 } }).tudo;
    });
    return s;
  }
  function scProt(t) {
    // geral e, quando ele diz "protested", o empurrão até quem fala
    const k = EZ.snap(prog(t, T_PROT - 0.05, T_PROT + 0.3));
    const z = lerp(1.0, 1.05, prog(t, at(53), T_PROT)) + 0.65 * k + 0.06 * prog(t, T_PROT + 0.3, T_AND);
    return out(olhar(praca(t), lerp(lerp(880, 840, prog(t, at(53), T_PROT)), 700, k), lerp(700, 660, k), z), { vig: 1.15 });
  }
  // Pilatos firme: cruza os braços em "answered" (as mãos na frente do peito) e fala; de perto, o empurrão no 2º "written"
  function scFirme(t, perto) {
    let s = `<g filter="url(#jzBlur7)">${olhar(pretorioFora(t, { hora: 'dia' }), 1180, 420, 1.5)}</g><rect width="${W}" height="${H}" fill="#120C0A" opacity="0.2"/>`;
    const P = { x: 960, y: 1340, s: 1.8 };
    const cruza = E.inOut(prog(t, T_CRUZA - 0.05, T_CRUZA + 0.45));
    const mL = kf2(t, [[T_CRUZA - 0.05, [-112, -132]], [T_CRUZA + 0.2, [-40, -168]], [T_CRUZA + 0.45, [52, -200], EZ.over]]);
    const mR = kf2(t, [[T_CRUZA + 0.02, [112, -132]], [T_CRUZA + 0.27, [40, -172]], [T_CRUZA + 0.52, [-50, -212], EZ.over]]);
    const voz = falaEntre(t, pw(53, 'what'), fim(53)), olha = E.inOut(prog(t, T_FALA - 0.1, T_FALA + 0.35));
    const bate = t > T_ESC2 ? Math.exp(-(t - T_ESC2) * 7) : 0;
    const L = fig({ ...P, c: PILATOS, t, noShadow: true, bob: Math.sin(t * 1.8) * 2 + 6 * bate, tilt: lerp(5, -1, olha) - 3 * bate,
      face: { look: [lerp(-0.2, 0.05, olha), lerp(0.75, 0.05, olha)], lid: lerp(0.4, 0.05, olha), blink: olha > 0.5 ? 0 : piscar(t, 0.4), open: voz * 0.85, curve: lerp(-0.2, -0.45, cruza), mw: 25,
        brow: [[lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)], [lerp(-0.25, 0.65, cruza), lerp(0.3, 0, cruza)]] },
      armL: { to: mL, hand: 'fist' }, armR: { to: mR, hand: 'fist', front: true } });
    s += brilho(1400, 240, 760, 0.3, 'jzGlowW') + L.tudo;
    let z, cy;
    if (!perto) { z = 1.0 + 0.06 * EZ.snap(prog(t, T_AND, T_AND + 0.35)) + 0.06 * EZ.snap(prog(t, T_CRUZA + 0.25, T_CRUZA + 0.55)); cy = 760; }
    else { z = 1.22 + 0.05 * prog(t, T_FALA, T_ESC2) + 0.16 * EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16)); cy = lerp(700, 660, EZ.snap(prog(t, T_ESC2, T_ESC2 + 0.16))); }
    const [sx, sy] = tremor(t, T_ESC2 + 0.02, 10, 0.35);
    return out(olhar(s, 960, cy, z, sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 54 e 55. "Father, forgive them"
  const scCartao1 = (t) => capitulo(t, T_CARD1, 1, 'Father, forgive them', { aspas: true });
  // a cabeça da silhueta: baixa; ergue antes de "Father" e fala; continua falando na frase toda
  const cabecaJ = (t) => kf(t, [[T_FATHER - 0.6, 0.5], [T_FATHER - 0.1, 0]]);
  function scPerdoa(t) {
    const g = gol(t, { jesus: { cabeca: cabecaJ(t), boca: bocaDe(t, 55) } });
    const luz = 0.25 * E.inOut(prog(t, T_FATHER, T_FOR));
    const s = g.ceu + brilho(960, 280, 520, luz, 'jzGlowW') + g.chao + g.cruzes;
    const p = E.inOut(prog(t, T_IS, T_FOR + 0.2));
    return out(PL_DEFS + olhar(s, 960, lerp(400, 300, p), lerp(1.25, 2.05, p)), { vig: 1.2 });
  }
  // "for they do not know what they are doing": a câmera desce da cruz até os soldados sentados no chão, rindo
  // ---- os soldados no chão, ao pé da cruz, com as roupas dele num pano (João 19:23-24)
  const PANO = [960, 1066];
  const SOLD = [ // x, y (chão), escala, índice, flip, x do pedaço de roupa que ele pega
    [820, 1004, 0.78, 0, false, 870], [1110, 1002, 0.78, 3, true, 1050], [560, 1082, 0.9, 1, false, 760], [1370, 1080, 0.9, 2, true, 1170],
  ];
  const PECA_COR = ['#EFE6D6', '#E4D8C2', '#EFE6D6', '#D9CBB2'];
  function roupa(x, y, k, rot, cor) {
    return G(x, y, k, `<path d="M -62 -10 Q -30 -26 4 -18 Q 40 -28 64 -8 Q 70 10 50 18 Q 0 30 -50 18 Q -72 8 -62 -10 Z" fill="${cor}" ${stk(5)}/><path d="M -40 -4 Q 0 6 40 -6 M -20 10 Q 10 14 36 8" fill="none" stroke="${shade(cor, 0.8)}" stroke-width="4" stroke-linecap="round"/>`, rot);
  }
  // a túnica dobrada (sem costura, João 19:23), no meio do pano
  const tunica = (x, y, k) => G(x, y, k, `<rect x="-70" y="-34" width="140" height="56" rx="14" fill="#F4EEE0" ${stk(5)}/><path d="M -60 -12 L 60 -12 M -54 6 L 56 6" stroke="#D9CBB2" stroke-width="4" stroke-linecap="round"/><path d="M -70 -6 Q -82 4 -70 16" fill="none" ${stk(4)}/>`);
  // as pedrinhas da sorte: saem da mão do soldado da direita, sobem, caem no pano e param
  const PEDRAS = [[-46, 8, '#D9CDB8'], [18, 14, '#C9B89C'], [58, -4, '#E6DCCB']];
  function pedrinhas(t, mao) {
    if (t < T_CAST + 0.28) return '';
    let s = '';
    PEDRAS.forEach(([dx, dy, cor], i) => {
      const t0 = T_CAST + 0.28 + i * 0.05, t1 = T_LOTS + 0.02 + i * 0.07, p = prog(t, t0, t1), q = E.out(p);
      const x = lerp(mao[0], PANO[0] + dx, q), y = lerp(mao[1], PANO[1] + dy, p) - 120 * Math.sin(PI * p);
      const pula = t > t1 ? 10 * Math.abs(Math.sin((t - t1) * 14)) * Math.exp(-(t - t1) * 8) : 0;
      s += `<ellipse cx="${f1(x)}" cy="${f1(y - pula)}" rx="18" ry="14" fill="${cor}" ${stk(4.5)} transform="rotate(${f1(p * 300 + i * 40)} ${f1(x)} ${f1(y - pula)})"/><circle cx="${f1(x - 4)}" cy="${f1(y - pula - 3)}" r="3.6" fill="#3A2A1E"/>`;
    });
    return s;
  }
  function chaoSoldados(t) {
    const g = gol(t, { jesus: { cabeca: t < T_FOR + 1 ? cabecaJ(t) : 0.2, boca: bocaDe(t, 55) } });
    let s = g.ceu + g.chao + g.cruzes;
    s += `<ellipse cx="${PANO[0]}" cy="${PANO[1] + 8}" rx="250" ry="46" fill="#000" opacity="0.18"/><path d="M ${PANO[0] - 240} ${PANO[1]} Q ${PANO[0] - 120} ${PANO[1] - 52} ${PANO[0]} ${PANO[1] - 46} Q ${PANO[0] + 130} ${PANO[1] - 52} ${PANO[0] + 236} ${PANO[1] + 2} Q ${PANO[0] + 120} ${PANO[1] + 46} ${PANO[0]} ${PANO[1] + 44} Q ${PANO[0] - 130} ${PANO[1] + 46} ${PANO[0] - 240} ${PANO[1]} Z" fill="#8A7458" ${stk(5)}/>`;
    // os pedaços de roupa: começam juntos no meio e cada um vai para um soldado
    const pecas = SOLD.map(([x, y, k, i, fl, px], j) => {
      const p = E.inOut(prog(t, T_DIV + j * 0.12, T_DIV + j * 0.12 + 0.55));
      return [lerp(PANO[0] + (j - 1.5) * 34, px, p), lerp(PANO[1] - 6 + (j % 2) * 10, PANO[1] - 4 + (j < 2 ? -18 : 14), p), p];
    });
    const olhaPano = E.inOut(prog(t, T_CAST, T_CAST + 0.3));
    const atras = [], frente = [];
    SOLD.forEach(([x, y, k, i, fl], j) => {
      const [px, py, p] = pecas[j];
      // a mão vai até o meio do pano antes de "divided" e volta com o pedaço (no espaço do boneco, que senta: o chão
      // fica em y -140)
      const loc = (wx, wy) => [(fl ? -1 : 1) * (wx - x) / k, (wy - (y + 140 * k)) / k];
      const descanso = [108, -150], alcance = loc(PANO[0] + (j - 1.5) * 34, PANO[1] - 10);
      let mao = kf2(t, [[T_DIV - 0.5 + j * 0.1, descanso], [T_DIV + j * 0.1, alcance]]);
      if (t > T_DIV + j * 0.1) mao = loc(px, py - 6);
      const joga = j === 3;
      if (joga) mao = kf2(t, [[T_DIV + 0.3 + j * 0.1, loc(px, py - 6)], [T_DIV + 0.9, descanso], [T_CAST - 0.05, [150, -330]], [T_CAST + 0.28, [196, -230], EZ.snap], [T_CAST + 0.7, [150, -170]]]);
      const rindo = t < T_DIV - 0.2 ? riso(t, j, 0.9) : t > T_LOTS + 0.15 ? riso(t, j, 0.6) * (j === 1 ? 1 : 0.4) : 0;
      const lk = olhaPano > 0.01 || (t > T_DIV - 0.6 && t < T_DIV + 1) ? [(PANO[0] - x) / 320 * (fl ? -1 : 1), 0.8] : [(fl ? 0.6 : -0.6) * (j % 2 ? 1 : -1), 0.3];
      const L = sentado({ x, y, s: k, c: SOLDADO(i), t, flip: fl, tilt: (PANO[0] - x) * 0.012 * (fl ? -1 : 1) + Math.sin(t * 2 + j) * 1.5,
        face: { look: lk, eyes: rindo > 0.05 ? 'feliz' : undefined, open: rindo, curve: rindo > 0.05 ? 0.45 : 0, mw: 24, blink: piscar(t, j * 0.7 + 0.2) },
        armR: { to: mao, hand: 'mitt' }, armL: { to: [-100, -150], hand: 'mitt' } });
      (j < 2 ? atras : frente).push(L.tudo);
    });
    s += atras.join('');
    s += tunica(PANO[0], PANO[1] - 6, 0.85);
    pecas.forEach(([px, py], j) => { s += roupa(px, py, 0.8, (j - 1.5) * 12, PECA_COR[j]); });
    s += frente.join('');
    // a mão do soldado da direita (espaço do cenário), de onde saem as pedrinhas
    const [x3, y3, k3] = SOLD[3], m3 = [x3 - 196 * k3, y3 + 140 * k3 - 230 * k3];
    s += pedrinhas(t, m3);
    return s;
  }
  function scNaoSabem(t) {
    // segura em Jesus em "for they do not know" e desce depressa em "what they are doing"
    const p = E.inOut(prog(t, T_DESCE, T_DESCE + 0.85)), z = lerp(1.7, 1.24, p) + 0.04 * prog(t, T_DESCE + 0.85, at(56));
    return out(PL_DEFS + olhar(chaoSoldados(t), 960, lerp(320 - 20 * prog(t, T_FOR, T_DESCE), 860, p), z), { vig: 1.2 });
  }
  // 56. "the soldiers divided his garments by casting lots": de perto, e o empurrão rápido nas pedrinhas
  function scDividem(t) {
    // começa perto do pano (as mãos chegando), abre para os quatro quando as roupas se separam e empurra nas pedrinhas
    const k = EZ.snap(prog(t, T_CAST - 0.05, T_CAST + 0.3)), ab = E.inOut(prog(t, T_DIV - 0.2, T_DIV + 0.8));
    const z = lerp(1.6, 1.36, ab) + 0.04 * prog(t, T_DIV + 0.8, T_CAST) + 0.5 * k + 0.08 * prog(t, T_CAST + 0.3, at(57));
    const [sx, sy] = tremor(t, T_LOTS + 0.05, 5, 0.25);
    return out(PL_DEFS + olhar(chaoSoldados(t), lerp(960, 1010, k), lerp(lerp(965, 915, ab), 985, k), z, sx, sy), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 57. o rolo de João e o rolo do Salmo 22
  const linhaMarca = (p, y = 17) => (p <= 0.01 ? '' : `<rect x="-112" y="${y - 14}" width="${f1(214 * p)}" height="26" rx="8" fill="#FFD86A" opacity="0.6"/>`);
  function scJoao(t) {
    let s = fundoMesa(t, 0.85);
    const ent = EZ.over(prog(t, at(57), at(57) + 0.45)), marca = E.inOut(prog(t, T_FULF - 0.05, T_FULF + 0.5));
    s += rolo(960, 470, 1.05 * Math.max(0.02, ent), 'John', linhaMarca(marca), { hl: 0.5 * marca });
    const z = lerp(1.18, 1.32, E.inOut(prog(t, at(57), T_PSALM)));
    return out(olhar(s, 960, lerp(470, 500, marca), z), { vig: 1.3 });
  }
  // o rolo velho (sépia), com a fita vermelha de marcador (o bloco 9 reabre este mesmo rolo: rolo(..., 'Psalm 22', ...))
  function fita(x, y, k, abre, comp) {
    if (comp <= 0.01) return '';
    // pende da vareta de cima, do lado direito (sem cobrir o nome), e passa da vareta de baixo
    const hh = ROLO.h * lerp(0.1, 1, abre), y0 = -hh / 2 + 12, y1 = y0 + comp * (hh + 130);
    const d = `M 118 ${f1(y0)} L 146 ${f1(y0)} L 146 ${f1(y1)} L 132 ${f1(y1 - 18)} L 118 ${f1(y1)} Z`;
    return G(x, y, k, `<path d="${d}" fill="#A3283A" ${stk(5)}/><path d="M 125 ${f1(y0 + 4)} L 125 ${f1(y1 - 16)}" stroke="#D0566A" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`);
  }
  const SAL = [960, 470];
  function roloSalmo(t, abre, k = 1, hl = 0, comp = 0) {
    return `<g filter="url(#jzSepia)">${rolo(SAL[0], SAL[1], k, 'Psalm 22', '', { abre, hl })}${fita(SAL[0], SAL[1], k, abre, comp)}</g>`;
  }
  function scSalmo(t) {
    let s = fundoMesa(t, 0.7) + ciscos(t, 500, 120, 920, 700, 22, 31, '#F6D9A0');
    const abre = E.inOut(prog(t, T_PSALM + 0.1, T_PSALM + 1.1));
    s += roloSalmo(t, lerp(0.1, 1, abre), lerp(0.9, 1.05, abre), 0.4 * prog(t, T_CENT, T_CENT + 0.6));
    const z = lerp(1.5, 1.2, E.inOut(prog(t, T_PSALM, at(58))));
    return out(olhar(s, 960, 480, z), { vig: 1.4 });
  }
  // 58. o cartão (a voz cita João 19:24, que cita o Salmo 22:18)
  const scVersiculo = (t) => cartaoVersiculo(t, T_V0, 'They divided My garments | among them, and cast lots | for My clothing.', 'JOHN 19:24 · BSB', { passo: PASSO_V });
  // 59. "Remember that psalm. It's coming back.": a fita entra e o rolo se fecha; a câmera chega na fita
  function scLembre(t) {
    let s = fundoMesa(t, 0.7) + ciscos(t, 500, 120, 920, 700, 22, 31, '#F6D9A0');
    const comp = E.out(prog(t, T_REM, T_REM + 0.6)), fecha = E.inOut(prog(t, T_COMING - 0.35, T_COMING + 0.45));
    s += roloSalmo(t, lerp(1, 0.14, fecha), 1.05, 0.35 * (1 - fecha), comp);
    const z = lerp(1.18, 1.3, prog(t, at(59), T_COMING)) + 0.55 * E.inOut(prog(t, T_COMING, K1));
    return out(olhar(s, lerp(960, 1040, E.inOut(prog(t, T_COMING, K1))), lerp(470, 560, E.inOut(prog(t, T_COMING, K1))), z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_GOL, f: scManha, ref: 'Mark 15:25', cut: true },
    { a: T_GOL, b: at(50), f: scLugar, ref: null, cut: true },
    { a: at(50), b: at(51), f: scLados, ref: 'Luke 23:33', cut: true },
    { a: at(51), b: T_TITULO, f: scPlacaSobe, ref: 'John 19:19', cut: true },
    { a: T_TITULO, b: at(52), f: scTitulo, ref: null, cut: true },
    { a: at(52), b: T_MANY, f: scLinhas, ref: 'John 19:20', cut: true },
    { a: T_MANY, b: at(53), f: scLeem, ref: null, cut: true },
    { a: at(53), b: T_AND, f: scProt, ref: 'John 19:21-22', cut: true },
    { a: T_AND, b: T_FALA, f: (t) => scFirme(t, false), ref: null, cut: true },
    { a: T_FALA, b: T_CARD1, f: (t) => scFirme(t, true), ref: null, cut: true },
    { a: T_CARD1, b: T_IS, f: scCartao1, ref: null, cut: true },
    { a: T_IS, b: T_FOR, f: scPerdoa, ref: 'Luke 23:34', cut: true },
    { a: T_FOR, b: at(56), f: scNaoSabem, ref: null, cut: true },
    { a: at(56), b: at(57), f: scDividem, ref: null, cut: true },
    { a: at(57), b: T_PSALM, f: scJoao, ref: 'John 19:24', cut: true },
    { a: T_PSALM, b: at(58), f: scSalmo, ref: 'Psalm 22:18', cut: true },
    { a: at(58), b: at(59), f: scVersiculo, ref: null, cut: true },
    { a: at(59), b: K1, f: scLembre, ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons, no quadro em que a coisa acontece
  const som = [
    [K0, 'vento_a', 0.2, at(51) - K0], [T_GOL, 'whoosh2', 0.22],
    [T_NAIL, 'baque', 0.42], [T_NAIL + 0.36, 'baque', 0.3],
    [T_TITULO + 0.35, 'tambor', 0.42], [T_TITULO + 0.35 + 4 * PASSO_T, 'baque', 0.2],
    ...T_LUZ.map((tl, i) => [tl, 'tinido_a', 0.26 + 0.04 * i]),
    [T_MANY, 'multidao', 0.16, at(53) - T_MANY],
    [at(53), 'multidao', 0.22, T_AND - at(53)], [T_PROT, 'pano', 0.3],
    [T_CRUZA + 0.1, 'pano', 0.42], [T_ESC2, 'tambor', 0.6],
    [T_CARD1 + 0.3, 'tambor', 0.55],
    [T_IS, 'vento_a', 0.18, at(56) - T_IS],
    [T_DIV, 'pano', 0.4], [T_DIV + 0.3, 'pano', 0.3], [T_CAST + 0.28, 'whoosh2', 0.18], [T_LOTS + 0.02, 'pedras', 0.32],
    [at(57) + 0.1, 'pergaminho', 0.3], [T_FULF, 'escrita', 0.18],
    [T_PSALM + 0.1, 'pergaminho', 0.42],
    [T_V0 + 0.35, 'tambor', 0.4], [T_V0 + 0.35 + 7 * PASSO_V, 'baque', 0.2],
    [T_REM, 'pano', 0.22], [T_COMING - 0.3, 'pergaminho', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// Bloco 6: a segunda frase (frases 60 a 70; Mateus 27:39-44; Marcos 15:32; Lucas 23:39-43).
// Planos: gente passando ao pé do monte, balançando a cabeça e zombando; um deles de perto, "come down from the cross!";
// os líderes de braços cruzados, rindo; um deles de perto, "He saved others"; os rolos de Mateus e Marcos; os dois
// criminosos insultando (a câmera passa de um ao outro); o rolo de Lucas acende; o da direita para e repreende o outro;
// campo e contracampo entre os dois (rostos de perto); "this man has done nothing wrong" (a câmera vai dele até a cruz
// do meio); ele vira o rosto para Jesus e pede, com a voz baixa; o cartão da 2ª frase; Jesus, em silhueta, vira a
// cabeça para ele e fala; a luz quente cresce no rosto dele; o rosto dele de perto; a câmera afasta devagar (o homem
// pregado, sem tempo); o último plano parado nele, a luz chegando em "today".
const BLOCO_6 = (() => {
  const K0 = LIMITES[5], K1 = LIMITES[6];
  // corte entre duas frases: at(i), ou o meio da pausa quando a frase anterior ainda está terminando em at(i)
  const corte = (i) => Math.max(at(i), (fim(i - 1) + seg(i)) / 2);
  // ---------------------------------------------------------------- tempos
  const T_SHOOK = pw(60, 'shook'), T_TAUNT = pw(60, 'taunted'), T_IF = pw(60, 'if') - 0.15, T_COME = pw(60, 'come'), T_DOWN = pw(60, 'down');
  const T_MOCK = pw(61, 'mocked'), T_HE = pw(61, 'he') - 0.15, T_CANNOT = pw(61, 'cannot');
  const T_MAT = pw(62, 'matthew'), T_MARK = pw(62, 'mark'), T_TWO = pw(62, 'two') - 0.12, T_INS = pw(62, 'insulted');
  const T_LUKE = pw(63, 'luke'), T_ONE = pw(63, 'one') - 0.15, T_REB = pw(63, 'rebuked');
  const T_WE = pw(64, 'we') - 0.15, T_FOR64 = pw(64, 'for') - 0.12, T_BUT = pw(64, 'but') - 0.15;
  const C65 = corte(65), T_J65 = pw(65, 'jesus') - 0.12, C66 = corte(66);
  const T_TODAY = pw(67, 'today') - 0.12, T_PAR = pw(67, 'paradise');
  const C69 = corte(69), C70 = corte(70), T_HOJE = pw(70, 'today');

  // ---------------------------------------------------------------- peças
  const SOL = [1760, 150]; // o mesmo sol da manhã do bloco 5
  const gol = (t, o = {}) => golgota(t, { sol: SOL, ...o });
  const riso = (t, i, k = 1) => k * (0.3 + 0.3 * Math.abs(Math.sin(t * 9 + i * 1.7)));
  const grito = (t, i) => 0.35 + 0.45 * Math.abs(Math.sin(t * 6.5 + i * 2.1));
  // braços cruzados na frente do peito (como o Pilatos firme do bloco 5)
  const CRUZ_L = [52, -200], CRUZ_R = [-50, -212];
  // o fundo desfocado: o Gólgota visto de baixo (para os planos de perto de quem está no chão)
  const fundoMonte = (t, cx, cy, z) => `<g filter="url(#jzBlur7)">${olhar(gol(t).tudo, cx, cy, z)}</g><rect width="${W}" height="${H}" fill="#1A1210" opacity="0.12"/>`;
  // a cabeça dos criminosos no cenário (golgota: L[i] = {x, y, s}; o hx de cada um empurra um pouco para o meio)
  const CAB = [[GOL.L[0].x + 6 * GOL.L[0].s, GOL.L[0].y - 398 * GOL.L[0].s], [GOL.L[1].x - 6 * GOL.L[1].s, GOL.L[1].y - 398 * GOL.L[1].s]];
  const CABJ = [GOL.J.x + 8 * GOL.J.s, GOL.J.y - 384 * GOL.J.s];
  // a luz quente que cresce do lado de Jesus (67 a 70)
  const quente = (t) => clamp(0.55 * E.inOut(prog(t, T_TODAY, T_PAR + 0.5)) + 0.45 * E.inOut(prog(t, T_HOJE - 0.4, T_HOJE + 0.8)));
  const luzQuente = (t, k) => (k > 0.01 ? brilho(1270, 330, 760, 0.5 * k) + brilho(CABJ[0], CABJ[1], 300, 0.35 * k, 'jzGlowW') : '');

  // ---------------------------------------------------------------- 60. os que passavam (Mateus 27:39-40)
  const PASSAM = [[POVO(0), 0.86, 0], [MULHER_J(3), 0.84, 1], [POVO(1), 0.9, 2], [POVO(2), 0.88, 3]];
  function scPassam(t) {
    let s = gol(t).tudo;
    const T = t - K0;
    PASSAM.forEach(([c, k, i]) => {
      const x = -60 + i * 300 + T * 120, y = 1088 + (i % 2) * 14;
      const lado = x < CABJ[0] ? 1 : -1;
      const balanca = t > T_SHOOK ? Math.sin((t - T_SHOOK) * 8.5 + i * 1.3) * 9 * clamp(prog(t, T_SHOOK, T_SHOOK + 0.3)) : 0;
      const zomba = t > T_TAUNT - 0.1 ? grito(t, i) * (i % 2 ? 0.6 : 0.9) : 0;
      const punho = i === 2 ? kf2(t, [[T_TAUNT - 0.25, [108, -128]], [T_TAUNT + 0.15, [150, -300]], [T_TAUNT + 0.4, [140, -400], EZ.over]]) : null;
      s += fig({ x, y, s: k, c, t, walk: T * 8.5 + i, tilt: balanca, hx: balanca * 0.6,
        face: { look: [lado * 0.4, -0.75], blink: piscar(t, i * 0.8), open: zomba, curve: zomba > 0 ? 0.25 : -0.1, smirk: zomba > 0 ? 0.5 : 0, mw: 24, brow: [[0.35, 0.1], [0.35, 0.1]] },
        ...(punho ? { armR: { to: punho, hand: 'fist' } } : {}) }).tudo;
    });
    const p = prog(t, K0, T_IF);
    return out(PL_DEFS + olhar(s, lerp(780, 1100, p), 560, lerp(1.02, 1.08, p)), { vig: 1.1 });
  }
  // um dele de perto, de baixo: "If You are the Son of God, come down from the cross!"
  function scDesce(t) {
    let s = fundoMonte(t, 900, 340, 1.25);
    const voz = falaEntre(t, pw(60, 'if'), fim(60));
    const mao = kf2(t, [[T_IF, [108, -128]], [T_IF + 0.45, [160, -420], EZ.over], [T_DOWN - 0.15, [150, -440]], [T_DOWN + 0.2, [190, -250], EZ.snap], [fim(60) - 0.3, [170, -230]], [fim(60) + 0.1, [176, -380]]]);
    const L = fig({ x: 1160, y: 1330, s: 1.75, c: POVO(1), t, flip: true, noShadow: true, bob: Math.sin(t * 2.2) * 3 - voz * 4, tilt: -4 + Math.sin(t * 5) * 1.5 * voz,
      face: { look: [0.55, -0.6], blink: piscar(t, 0.6), open: voz * 0.9, curve: 0.2, smirk: 0.55, mw: 25, brow: [[0.4, 0.15], [0.4, 0.15]] },
      armR: { to: mao, hand: 'point' } });
    s += L.tudo;
    const z = lerp(1.0, 1.1, E.inOut(prog(t, T_IF, T_COME))) + 0.07 * EZ.snap(prog(t, T_DOWN, T_DOWN + 0.2)) * (1 - prog(t, T_DOWN + 0.3, at(61)));
    return out(olhar(s, 1020, 700, z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 61. os líderes zombam (Mateus 27:41-42)
  const LIDERES = [[560, 1085, 0.9, 1], [800, 1100, 0.86, 3], [1100, 1092, 0.9, 0], [1340, 1080, 0.86, 2]];
  function scLideres(t) {
    let s = gol(t).tudo;
    LIDERES.forEach(([x, y, k, i], j) => {
      const ri = t > T_MOCK - 0.1 && j % 2 === 0 ? riso(t, j, 0.8) : 0;
      s += fig({ x, y, s: k, c: SACERDOTE(i), t, flip: x > CABJ[0], tilt: (x < CABJ[0] ? -1 : 1) * 4 + Math.sin(t * 1.6 + j) * 1.5, bob: -ri * 4,
        face: { look: [(x < CABJ[0] ? 0.35 : -0.35) * (x > CABJ[0] ? -1 : 1), -0.75], blink: piscar(t, j * 0.9), eyes: ri > 0.05 ? 'feliz' : undefined, open: ri, curve: 0.35, smirk: 0.6, mw: 24, brow: [[0.2, 0.25], [0.2, 0.25]] },
        armL: { to: CRUZ_L, hand: 'fist' }, armR: { to: CRUZ_R, hand: 'fist', front: true } }).tudo;
    });
    const p = E.inOut(prog(t, at(61), T_HE));
    return out(PL_DEFS + olhar(s, lerp(1180, 820, p), 600, lerp(1.12, 1.2, p)), { vig: 1.1 });
  }
  function scZomba(t) {
    let s = fundoMonte(t, 1000, 330, 1.3);
    const voz = falaEntre(t, pw(61, 'he'), fim(61));
    // um outro atrás, rindo
    s += fig({ x: 1380, y: 1210, s: 1.35, c: SACERDOTE(3), t, flip: true, noShadow: true, bob: -Math.abs(Math.sin(t * 9)) * 5,
      face: { look: [0.6, -0.2], eyes: 'feliz', open: riso(t, 3, 0.9), curve: 0.5, mw: 24 }, armL: { to: CRUZ_L, hand: 'fist' }, armR: { to: CRUZ_R, hand: 'fist', front: true } }).tudo;
    const queixo = Math.sin(PI * prog(t, T_CANNOT - 0.1, T_CANNOT + 0.6)) * 5;
    s += fig({ x: 820, y: 1330, s: 1.75, c: SACERDOTE(1), t, noShadow: true, bob: Math.sin(t * 1.8) * 2, tilt: -3 - queixo,
      face: { look: [0.45, -0.55], lid: 0.3, blink: piscar(t, 0.3), open: voz * 0.8, curve: 0.3, smirk: 0.7, mw: 25, brow: [[0.25, 0.3], [-0.1, 0.45]] },
      armL: { to: CRUZ_L, hand: 'fist' }, armR: { to: CRUZ_R, hand: 'fist', front: true } }).tudo;
    const z = lerp(1.0, 1.06, prog(t, T_HE, T_CANNOT)) + 0.12 * EZ.snap(prog(t, T_CANNOT, T_CANNOT + 0.25));
    return out(olhar(s, 940, lerp(700, 660, prog(t, T_CANNOT, at(62))), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 62. os dois criminosos também (Mateus 27:44; Marcos 15:32)
  const RX = { mat: 760, mark: 1160, luke: 1560 };
  function mesaRolos(t, o = {}) {
    let s = fundoMesa(t, 0.85);
    s += rolo(RX.mat, 470, 0.92 * pp(t, T_MAT - 0.1), 'Matthew', '', { dim: o.dim || 0 });
    s += rolo(RX.mark, 470, 0.92 * pp(t, T_MARK - 0.1), 'Mark', '', { dim: o.dim || 0 });
    if (o.luke) s += rolo(RX.luke, 470, 0.92 * pp(t, T_LUKE - 0.12), 'Luke', '', { hl: 0.6 * E.out(prog(t, T_LUKE, T_LUKE + 0.5)) });
    return s;
  }
  function scMM(t) {
    const p = E.inOut(prog(t, at(62), T_TWO));
    return out(olhar(mesaRolos(t), lerp(940, 980, p), 480, lerp(1.22, 1.32, p)), { vig: 1.3 });
  }
  const insulto = (t, i, ini) => (t > ini ? grito(t, i) : 0);
  function scInsultam(t) {
    const tL = pw(62, 'criminals'), tR = pw(62, 'with');
    const g = gol(t, { ladrao: [
      { face: { look: [0.7, -0.1], blink: piscar(t, 0.4), open: insulto(t, 0, tL - 0.2), curve: -0.4, mw: 26, brow: [[0.65, 0], [0.65, 0]] }, tilt: 9, hx: 14 },
      { face: { look: [-0.7, -0.1], blink: piscar(t, 1.7), open: insulto(t, 1, tR - 0.2), curve: -0.4, mw: 26, brow: [[0.6, 0], [0.6, 0]] }, tilt: -9, hx: -14 }] });
    const p = E.inOut(prog(t, T_TWO + 0.2, T_INS + 0.3));
    return out(PL_DEFS + olhar(g.tudo, lerp(420, 1500, p), 390, 1.85 + 0.08 * prog(t, T_TWO, at(63))), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 63. Lucas: um deles repreende o outro (Lucas 23:39-40)
  function scLucas(t) {
    const p = E.inOut(prog(t, at(63) + 0.1, T_LUKE + 0.4));
    return out(olhar(mesaRolos(t, { dim: E.inOut(prog(t, T_LUKE, T_LUKE + 0.5)), luke: true }), lerp(980, 1360, p), 480, lerp(1.32, 1.42, p) + 0.04 * prog(t, T_LUKE + 0.4, T_ONE)), { vig: 1.3 });
  }
  // o criminoso da direita (LADRAO(1)) de perto. o: look, brow, open, curve, lid, tilt, hx, wide
  function ladrao1(t, o = {}) {
    return { face: { look: o.look || [-0.85, 0], blink: o.blink ?? piscar(t, 1.7), open: o.open || 0, curve: o.curve ?? -0.3, mw: 24, lid: o.lid || 0, wide: o.wide || 0, brow: o.brow || [[0.3, 0.1], [0.3, 0.1]] }, tilt: o.tilt ?? -6, hx: o.hx ?? -12 };
  }
  function ladrao0(t, o = {}) {
    return { face: { look: o.look || [0.85, 0], blink: o.blink ?? piscar(t, 0.4), open: o.open || 0, curve: o.curve ?? -0.4, mw: 25, brow: o.brow || [[0.6, 0], [0.6, 0]] }, tilt: o.tilt ?? 7, hx: o.hx ?? 12 };
  }
  function scRepreende(t) {
    // ele ainda grita um instante, para, olha para Jesus e, em "rebuked", vira para o outro com a cara fechada
    const para = E.inOut(prog(t, T_ONE, T_ONE + 0.4)), vira = E.inOut(prog(t, T_REB - 0.2, T_REB + 0.2));
    const g = gol(t, { ladrao: [ladrao0(t, { open: grito(t, 0) }), ladrao1(t, { open: grito(t, 1) * (1 - para), look: [lerp(-0.6, -0.95, vira), lerp(0.1, -0.05, vira)], brow: [[lerp(0.6, 0.5, para), 0], [lerp(0.6, 0.5, para), 0]], curve: -0.4, tilt: lerp(-9, -4, para), hx: lerp(-14, -10, para) })] });
    const z = lerp(2.4, 2.5, prog(t, T_ONE, T_REB)) + 0.22 * EZ.snap(prog(t, T_REB, T_REB + 0.2));
    return out(PL_DEFS + olhar(g.tudo, lerp(1490, 1530, EZ.snap(prog(t, T_REB, T_REB + 0.2))), 380, z), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 64. campo e contracampo (Lucas 23:40-41)
  const fala64 = (t) => falaEntre(t, seg(64), fim(64));
  function scCampo(t) {
    const g = gol(t, { ladrao: [ladrao0(t), ladrao1(t, { open: fala64(t) * 0.85, look: [-0.95, -0.05], brow: [[0.5, 0], [0.5, 0]], curve: -0.4, tilt: -4 - Math.sin(PI * prog(t, pw(64, 'god') - 0.1, pw(64, 'god') + 0.4)) * 3 })] });
    const z = lerp(2.55, 2.8, E.inOut(prog(t, at(64), T_WE)));
    return out(PL_DEFS + olhar(g.tudo, 1470, lerp(385, 375, prog(t, at(64), T_WE)), z), { vig: 1.2 });
  }
  function scContra(t) {
    // o outro ouve: a boca fecha, a sobrancelha brava desmancha devagar
    const ce = E.inOut(prog(t, T_WE + 0.2, T_FOR64));
    const g = gol(t, { ladrao: [ladrao0(t, { look: [0.9, 0], brow: [[lerp(0.6, 0.05, ce), lerp(0, 0.25, ce)], [lerp(0.6, 0.05, ce), lerp(0, 0.25, ce)]], curve: -0.45, tilt: lerp(8, 3, ce) }), ladrao1(t)] });
    const z = lerp(2.6, 2.8, E.inOut(prog(t, T_WE, T_FOR64)));
    return out(PL_DEFS + olhar(g.tudo, 450, 382, z), { vig: 1.2 });
  }
  function scJusto(t) {
    // "for we are receiving what our actions deserve": a cabeça baixa, os olhos para baixo
    const baixa = E.inOut(prog(t, T_FOR64, T_FOR64 + 0.6));
    const g = gol(t, { ladrao: [ladrao0(t), ladrao1(t, { open: fala64(t) * 0.65, look: [lerp(-0.9, -0.35, baixa), lerp(0, 0.75, baixa)], lid: 0.35 * baixa, brow: [[-0.35 * baixa, 0.25], [-0.35 * baixa, 0.25]], curve: -0.35, tilt: lerp(-4, 6, baixa), hx: -8 })] });
    const z = lerp(2.85, 3.05, E.inOut(prog(t, T_FOR64, T_BUT)));
    return out(PL_DEFS + olhar(g.tudo, 1545, 390, z), { vig: 1.25 });
  }
  function scInocente(t) {
    // "But this man has done nothing wrong.": ele ergue a cabeça para Jesus e a câmera vai dele até a cruz do meio
    const ergue = E.inOut(prog(t, T_BUT, T_BUT + 0.5));
    const g = gol(t, { ladrao: [ladrao0(t, { brow: [[0.1, 0.2], [0.1, 0.2]], curve: -0.4, tilt: 3 }), ladrao1(t, { open: fala64(t) * 0.8, look: [-1, lerp(0.6, -0.15, ergue)], brow: [[-0.2, 0.3], [-0.2, 0.3]], curve: -0.3, tilt: lerp(4, -10, ergue), hx: -16 })] });
    const p = E.inOut(prog(t, T_BUT + 0.3, C65 - 0.2));
    return out(PL_DEFS + olhar(g.tudo, lerp(1490, 1240, p), lerp(380, 340, p), lerp(2.3, 1.75, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 65. "Jesus, remember me" (Lucas 23:42)
  const pede = (t) => falaEntre(t, pw(65, 'jesus'), fim(65)) * 0.5;
  function lad1Pede(t, k = 1) {
    return ladrao1(t, { open: pede(t), look: [-1, -0.12], blink: piscar(t, 2.3), brow: [[-0.55 * k, 0.45 * k], [-0.55 * k, 0.45 * k]], curve: -0.15, tilt: -11, hx: -16 });
  }
  function scPede1(t) {
    const vira = E.inOut(prog(t, C65, C65 + 0.6));
    const L1 = ladrao1(t, { look: [-1, lerp(-0.15, -0.12, vira)], brow: [[lerp(-0.2, -0.45, vira), lerp(0.3, 0.4, vira)], [lerp(-0.2, -0.45, vira), lerp(0.3, 0.4, vira)]], curve: -0.2, tilt: lerp(-10, -11, vira), hx: -16 });
    const g = gol(t, { ladrao: [ladrao0(t, { brow: [[0.1, 0.2], [0.1, 0.2]], tilt: 3 }), L1] });
    const p = E.inOut(prog(t, C65, T_J65 + 0.2));
    return out(PL_DEFS + olhar(g.tudo, lerp(1270, 1340, p), 345, lerp(1.72, 1.85, p)), { vig: 1.2 });
  }
  function scPede2(t) {
    const g = gol(t, { ladrao: [ladrao0(t), lad1Pede(t)] });
    const z = lerp(2.6, 2.95, E.inOut(prog(t, T_J65, C66)));
    const [sx, sy] = [Math.sin(t * 13) * 0.8, Math.cos(t * 11) * 0.6]; // a voz que treme, quase nada
    return out(PL_DEFS + olhar(g.tudo, 1505, 380, z, sx, sy), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 66 e 67. a 2ª frase (Lucas 23:43)
  const scCartao2 = (t) => capitulo(t, C66, 2, 'Today you will be | with Me in Paradise', { aspas: true });
  const olhaJ = (t) => E.inOut(prog(t, at(67), at(67) + 0.6)) * 0.85;
  const jesusFala = (t) => ({ cabeca: lerp(0.3, 0.05, E.inOut(prog(t, at(67), at(67) + 0.5))), olha: olhaJ(t), boca: bocaDe(t, 67) });
  function scHoje1(t) {
    const k = quente(t);
    const g = gol(t, { jesus: jesusFala(t), ladrao: [ladrao0(t), lad1Pede(t)] });
    const s = g.ceu + luzQuente(t, 0.4 + k) + g.chao + g.cruzes;
    const z = lerp(2.5, 2.75, E.inOut(prog(t, at(67), T_TODAY)));
    return out(PL_DEFS + olhar(s, lerp(1010, 1050, prog(t, at(67), T_TODAY)), 300, z), { vig: 1.2 });
  }
  // o rosto dele recebe a promessa: a sobrancelha aflita desmancha, a boca quase sorri; a luz quente cresce
  function rostoHoje(t, k) {
    const calma = E.inOut(prog(t, T_TODAY + 0.3, T_PAR + 0.6)), fecha = E.inOut(prog(t, T_HOJE - 0.1, T_HOJE + 0.9));
    return ladrao1(t, { look: [-1, lerp(-0.12, -0.05, calma)], blink: t > T_HOJE - 0.1 ? 0 : piscar(t, 2.3), lid: 0.55 * fecha, wide: 0.25 * (1 - calma) * prog(t, T_TODAY, T_TODAY + 0.3),
      brow: [[lerp(-0.55, -0.15, calma), lerp(0.45, 0.2, calma)], [lerp(-0.55, -0.15, calma), lerp(0.45, 0.2, calma)]], curve: lerp(-0.15, 0.12, calma) + 0.06 * fecha, tilt: lerp(-11, -7, calma), hx: -16 });
  }
  function scHoje2(t) {
    const k = quente(t);
    const g = gol(t, { jesus: jesusFala(t), ladrao: [ladrao0(t), rostoHoje(t, k)] });
    const s = g.ceu + luzQuente(t, 0.4 + k) + g.chao + g.cruzes + luzQuente(t, 0.35 * k);
    const p = E.inOut(prog(t, T_TODAY, at(68)));
    return out(PL_DEFS + olhar(s, lerp(1330, 1470, p), lerp(345, 370, p), lerp(1.85, 2.4, p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 68 a 70. quem ouviu a promessa
  // Um plano mais longo, sem cortes nervosos: o rosto dele de perto; a câmera afasta devagar até ele inteiro na cruz;
  // o último plano parado nele, com a luz chegando em "today".
  function cenaHoje(t) {
    const k = quente(t);
    const g = gol(t, { jesus: { cabeca: 0.25, olha: 0.6 }, ladrao: [ladrao0(t, { brow: [[0.05, 0.25], [0.05, 0.25]], curve: -0.4, tilt: 4, look: [0.6, 0.2] }), rostoHoje(t, k)] });
    return g.ceu + luzQuente(t, 0.4 + k) + g.chao + g.cruzes + luzQuente(t, 0.35 * k);
  }
  function scPensa(t) {
    const z = lerp(3.15, 3.4, E.inOut(prog(t, at(68), C69)));
    return out(PL_DEFS + olhar(cenaHoje(t), 1560, 372, z), { vig: 1.3 });
  }
  function scAfasta(t) {
    const p = E.inOut(prog(t, C69 + 0.1, C70 - 0.1));
    return out(PL_DEFS + olhar(cenaHoje(t), lerp(1560, 1230, p), lerp(372, 470, p), lerp(3.4, 1.15, p)), { vig: 1.2 });
  }
  function scHojeFim(t) {
    const z = lerp(1.95, 2.2, E.inOut(prog(t, C70, K1)));
    return out(PL_DEFS + olhar(cenaHoje(t), lerp(1440, 1480, prog(t, C70, K1)), 385, z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_IF, f: scPassam, ref: 'Matthew 27:39-40', cut: true },
    { a: T_IF, b: at(61), f: scDesce, ref: null, cut: true },
    { a: at(61), b: T_HE, f: scLideres, ref: 'Matthew 27:41-42', cut: true },
    { a: T_HE, b: at(62), f: scZomba, ref: null, cut: true },
    { a: at(62), b: T_TWO, f: scMM, ref: null, cut: true },
    { a: T_TWO, b: at(63), f: scInsultam, ref: 'Matthew 27:44', cut: true },
    { a: at(63), b: T_ONE, f: scLucas, ref: null, cut: true },
    { a: T_ONE, b: at(64), f: scRepreende, ref: 'Luke 23:39-40', cut: true },
    { a: at(64), b: T_WE, f: scCampo, ref: null, cut: true },
    { a: T_WE, b: T_FOR64, f: scContra, ref: null, cut: true },
    { a: T_FOR64, b: T_BUT, f: scJusto, ref: 'Luke 23:41', cut: true },
    { a: T_BUT, b: C65, f: scInocente, ref: null, cut: true },
    { a: C65, b: T_J65, f: scPede1, ref: 'Luke 23:42', cut: true },
    { a: T_J65, b: C66, f: scPede2, ref: null, cut: true },
    { a: C66, b: at(67), f: scCartao2, ref: null, cut: true },
    { a: at(67), b: T_TODAY, f: scHoje1, ref: 'Luke 23:43', cut: true },
    { a: T_TODAY, b: at(68), f: scHoje2, ref: null, cut: true },
    { a: at(68), b: C69, f: scPensa, ref: null, cut: true },
    { a: C69, b: C70, f: scAfasta, ref: null, cut: true },
    { a: C70, b: K1, f: scHojeFim, ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons, no quadro em que a coisa acontece
  const som = [
    [K0, 'passos_terra', 0.32], [K0 + 0.2, 'multidao', 0.2, at(62) - K0 - 0.2], [T_TAUNT + 0.15, 'pano', 0.22],
    [T_DOWN, 'whoosh2', 0.2],
    [T_MAT - 0.05, 'pergaminho', 0.3], [T_MARK - 0.05, 'pergaminho', 0.24],
    [T_TWO, 'vento_a', 0.16, C66 - T_TWO],
    [T_LUKE, 'pergaminho', 0.36], [T_REB, 'whoosh2', 0.16],
    [C66 + 0.3, 'tambor', 0.55],
    [at(67), 'vento_a', 0.12, K1 - at(67)], [T_TODAY + 0.2, 'ceu_abre', 0.24],
    [T_HOJE - 0.9, 'ceu_abre', 0.2],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: a pausa do app (frases 71 e 72; sem passagem bíblica). De LIMITES[6] (at(71)) a LIMITES[7] (at(73)).
// Mesmo desenho da pausa aprovada no Pilatos em inglês (pilatos-lavou-as-maos-en/cenas/7.js), com o texto deste longo.
// Planos: a última cena do bloco 6 (o Gólgota, Jesus em silhueta) congela com o sinal de pausa (sem o bloco 6, o Gólgota
// de dia com Jesus virado para o criminoso que pediu); a pessoa de hoje, na sala, tira o celular do bolso; o celular de
// perto, com o app montando o plano de leitura; o celular de lado, a barra de busca digita "PregaAI" e, em "App Store" e
// "Google Play", os dois selos oficiais em inglês entram (App Store primeiro, a mesma altura visível; pelo html da cena).
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  // ---------------------------------------------------------------- tempos
  const T_SOFA = pw(71, 'every') - 0.1;          // corte para a sala
  const T_APP = pw(71, 'pregaai') - 0.2;           // corte para o celular de perto, com o app
  const T_BUSCA = at(72);                        // o celular vai para o lado e a busca entra
  const T_AS = pw(72, 'app'), T_GP = pw(72, 'google');
  // a pessoa de hoje (a mesma da tempestade e do Pilatos)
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
  // a tela do app: o peixe e o nome, "Your plan" e os dias do plano marcando, um a um, a partir de t0
  function telaApp(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    const lg = E.out(prog(lt, 0, 0.4));
    g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Your plan</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }

  // ---------------------------------------------------------------- 71. a pausa
  // A última cena do bloco 6 congela, perde a cor e escurece; o sinal de pausa entra no meio com um estalo. Sem o bloco 6
  // (revisão só deste bloco), congela o Gólgota de dia, com Jesus em silhueta virado para o criminoso que pediu, que é
  // como o bloco 6 termina ("And he heard: today.").
  function neutro(t) {
    const g = golgota(t, { d: 0.05, jesus: { cabeca: 0.3, olha: 0.7 }, ladrao: [{}, { face: { look: [-0.8, -0.4], brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: 0.2 }, hx: -12, tilt: -6 }] });
    return out(PL_DEFS + olhar(g.tudo, 1240, 420, 1.35), { vig: 1.2 });
  }
  function scPausa(t) {
    const congela = typeof BLOCO_6 === 'undefined' ? null : BLOCO_6.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    // um empurrão lento no quadro parado, para a imagem não morrer
    const z = 1 + 0.035 * E.inOut(prog(t, T0, T_SOFA));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + s, html: '' };
  }

  // ---------------------------------------------------------------- 71. a sala e o celular
  // Plano médio: na sala, a pessoa tira o celular do bolso e olha ("every day and don't know where to start");
  // corte para o celular de perto, com o plano montando ("the PregaAI app builds a Bible reading plan").
  function scSofa(t) {
    const tira = E.inOut(prog(t, T_SOFA, T_SOFA + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)]; // o celular fica na altura do peito, abaixo do queixo
    s += fig({ ...P, c: HOJE7, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.15 + 0.08 * prog(t, T_SOFA, T_APP)), { vig: 0.9 });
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
    s += maoCelular(t, 960, 470, 1, telaApp(t, T_APP + 0.1));
    return out(cam(s, 960, 520, 1 + 0.05 * prog(t, T_APP, T_BUSCA)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 72. "Just search PregaAI on the App Store or Google Play."
  // O celular vai para o lado; a barra de busca entra com um estalo e digita "PregaAI", letra por letra, junto com a voz
  // (na fala, "Prega A.I."; na tela, PregaAI); o cursor pisca no fim. Embaixo dela, os dois selos oficiais em inglês, pelo
  // html da cena (como a telaFinal do comum): "Download on the App Store" em "App", "Get it on Google Play" em "Google",
  // com a mesma altura visível (o PNG da Google Play tem margem transparente: 1,5 × a altura e margem negativa).
  function busca(t) {
    const txt = 'PregaAI', ini = pw(72, 'search') + 0.15, fimDig = Math.max(ini + 0.5, pw(72, 'pregaai') + 1.1);
    const n = Math.round(clamp(prog(t, ini, fimDig)) * txt.length), cursor = Math.sin(t * 10) > 0 || n < txt.length;
    let g = `<rect x="-330" y="-62" width="660" height="124" rx="62" fill="#FFFFFF" stroke="${OL}" stroke-width="10"/>`;
    g += `<circle cx="-245" cy="-8" r="26" fill="none" stroke="#6B7280" stroke-width="10"/><path d="M -226 11 L -204 33" stroke="#6B7280" stroke-width="11" stroke-linecap="round"/>`;
    const w = n * 34;
    g += `<text x="-170" y="22" font-family="Geist" font-weight="800" font-size="62" fill="#1F2937">${txt.slice(0, n)}</text>`;
    if (cursor) g += `<rect x="${-168 + w}" y="-32" width="6" height="64" fill="${C.b500}"/>`;
    return g;
  }
  const BX = 1370, BY = 400, SELO_Y = 640, SELO_H = 104; // a busca (centro) e os selos (centro e altura visível), no quadro
  function selos(t) {
    const as = pop(t, T_AS - 0.05, 0.42), gp = pop(t, T_GP - 0.05, 0.42);
    const st = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
    return `<div style="position:absolute;left:${BX}px;top:${SELO_Y}px;transform:translate(-50%,-50%);display:flex;align-items:center;gap:34px">` +
      `<img src="assets/app-store-badge-en.svg" style="height:${SELO_H}px;width:auto;${st(as)}">` +
      `<img src="assets/google-play-badge-en.png" style="height:${f1(SELO_H * 1.5)}px;width:auto;margin:${f1(-SELO_H * 0.2467)}px;${st(gp)}"></div>`;
  }
  function scBusca(t) {
    const t0 = T_BUSCA, vai = E.inOut(prog(t, t0, t0 + 0.45)), lk = pop(t, t0 + 0.25, 0.4);
    const pulsa = 1 + 0.04 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.65, t0 + 0.9)) * (1 - clamp(prog(t, T_AS - 0.3, T_AS)));
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.78, vai), telaApp(t, T_APP + 0.1));
    // a luz atrás da busca e, depois, atrás dos selos
    const ls = E.out(prog(t, T_AS - 0.1, T_AS + 0.4));
    if (lk > 0.01) s += brilho(BX, BY, 380, 0.55 * clamp(lk)) + G(BX, BY, Math.min(1, lk) * 0.95 * pulsa, OP(clamp(lk * 2), busca(t)));
    if (ls > 0.01) s += brilho(BX, SELO_Y, 520, 0.45 * ls, 'jzGlowW');
    // a câmera recua devagar e, nos selos, empurra um pouco
    const z = 1.05 - 0.04 * E.out(prog(t, t0, T_AS)) + 0.03 * E.inOut(prog(t, T_AS, T1));
    return { svg: out(cam(s, 960, 520, z), { vig: 1.1 }).svg, html: selos(t) };
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T0, b: T_SOFA, f: scPausa, ref: null, cut: true },
    { a: T_SOFA, b: T_APP, f: scSofa, ref: null, cut: true },
    { a: T_APP, b: T_BUSCA, f: scTela, ref: null, cut: true },
    { a: T_BUSCA, b: T1, f: scBusca, ref: null },
  ];
  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [T_SOFA + 0.1, 'pano', 0.35], [T_SOFA + 0.7, 'toque', 0.4],
    [T_APP, 'whoosh2', 0.35], [T_APP + 0.1, 'notificacao', 0.35], ...[0, 1, 2, 3, 4].map((i) => [T_APP + 1.2 + i * 0.35, 'toque', 0.28]),
    [T_BUSCA + 0.05, 'whoosh2', 0.3], [T_BUSCA + 0.3, 'toque', 0.45],
    [T_AS, 'toque', 0.45], [T_GP, 'toque', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 8
// Bloco 8: Maria e João ao pé da cruz (frases 73 a 80; João 19:25-27). De LIMITES[7] (at(73)) a LIMITES[8] (at(81)).
// Planos: o Gólgota de cima a baixo, da cruz até as mulheres de pé; Maria olhando para cima, aflita e contida (as pernas
// da silhueta no alto); a câmera corre até João, ao lado dela; o cartão da 3ª frase; a silhueta vira a cabeça para
// Maria e diz "Woman"; Maria ouve e olha para João; o geral: a cabeça passa de Maria para João; João ouve e olha para
// Maria; os dois se olham, João chega perto e põe a mão no ombro dela; em sépia, como lembrança, os dois chegando à
// porta de uma casa simples ("took her into his home"); a cruz de baixo, os dois pequenos ao pé dela, e a câmera sobe
// até a cabeça de Jesus, virada para eles. Jesus na cruz sempre em silhueta.
const BLOCO_8 = (() => {
  const K0 = LIMITES[7], K1 = LIMITES[8];
  // ---------------------------------------------------------------- tempos
  const T_VE = pw(77, 'saw'), T_MULHER = pw(77, 'woman'), T_FILHO = pw(77, 'here') - 0.04, T_SEU = pw(77, 'your');
  const T_DISC = pw(78, 'disciple'), T_MAE = pw(78, 'here') - 0.04, T_MAE2 = pw(78, 'mother');
  const T_CASA = pw(79, 'disciple') - 0.1;
  const T_SOBE = at(80) + 0.7, T_CHEGA = pw(80, 'taking');
  // a luz: ainda é dia, um pouco antes das trevas do meio-dia (o bloco 9 começa em d 0,2)
  const D = (t) => lerp(0.12, 0.2, prog(t, K0, K1));
  // ---------------------------------------------------------------- quem está ao pé da cruz (João 19:25)
  // Maria à esquerda do poste da cruz, João à direita, as outras três mulheres mais para os lados. Pés de y 1030 a 1105.
  const PM = { x: 800, y: 1100, s: 1 }, PJ = { x: 1120, y: 1105, s: 1 };
  const MULH = [{ x: 420, y: 1030, s: 0.86, i: 0 }, { x: 1390, y: 1040, s: 0.88, i: 2 }, { x: 565, y: 1055, s: 0.9, i: 1 }];
  const CABECA = naCruz(GOL.J, 0, -398); // a cabeça de Jesus no cenário (960, 274)
  // olhar para a cabeça de Jesus, de quem está em P
  const praCruz = (P) => { const dx = CABECA[0] - P.x, dy = CABECA[1] - (P.y - 398 * P.s), n = Math.hypot(dx, dy); return [0.95 * dx / n, 0.95 * dy / n]; };
  const BROW_M = [[-0.6, 0.5], [-0.6, 0.5]], BROW_J = [[-0.4, 0.35], [-0.4, 0.35]];
  const caraMaria = (t, o = {}) => ({ look: praCruz(PM), blink: piscar(t, 1.2), brow: BROW_M, curve: -0.35, mw: 22, ...o });
  const caraJoao = (t, o = {}) => ({ look: praCruz(PJ), blink: piscar(t, 2.6), brow: BROW_J, curve: -0.25, mw: 22, ...o });
  // as mãos de Maria juntas no peito (contida)
  const MAOS_M = { armL: { to: [-22, -196], hand: 'mitt' }, armR: { to: [24, -192], hand: 'mitt' } };
  const maria = (t, o = {}) => fig({ ...PM, c: MARIA, t, bob: Math.sin(t * 1.6) * 2, ...MAOS_M, ...o, face: caraMaria(t, o.face) });
  const joao = (t, o = {}) => fig({ ...PJ, c: JOAO, t, bob: Math.sin(t * 1.5 + 1) * 2, armR: { to: [40, -190], hand: 'mitt' }, ...o, face: caraJoao(t, o.face) });
  function mulheres(t) {
    return MULH.map((m) => { const P = { x: m.x, y: m.y, s: m.s };
      return fig({ ...P, c: MULHER_J(m.i), t, bob: Math.sin(t * 1.4 + m.i) * 2, face: { look: praCruz(P), blink: piscar(t, 3 + m.i), brow: [[-0.45, 0.3], [-0.45, 0.3]], curve: -0.3, mw: 20 },
        armL: { to: [-30, -190], hand: 'mitt' }, armR: { to: m.i === 1 ? [108, -128] : [30, -186], hand: 'mitt' } }).tudo; }).join('');
  }
  // O perfil da silhueta: o crucificado() do comum só tira o nariz para fora da cabeça com olha = ±1, e pouco; aqui, por
  // cima dele, o nariz sai mais conforme a cabeça vira (mesma conta de posição da cabeça do crucificado), com o contorno
  // de luz só do lado de fora da cabeça. Assim dá para ler para quem ele olha (Maria ou João).
  function perfilJ(t, oj, d) {
    const ol = clamp(oj.olha ?? 0, -1, 1), a = Math.abs(ol);
    if (a < 0.25) return '';
    const P = GOL.J, k = clamp(oj.cabeca ?? 0.45), bo = clamp(oj.boca ?? 0), rs = Math.sin(t * 1.5) * 3;
    const hx = lerp(0, 16, k) + ol * 12, hy = lerp(-6, 34, k) - bo * 4 + rs * 0.4, tilt = lerp(-4, 24, k) + ol * 7;
    const sd = Math.sign(ol), e = clamp((a - 0.25) / 0.6);
    const nz = `M ${sd * 80} -42 L ${f1(sd * (100 + 30 * e))} ${f1(2 - 4 * e)} L ${sd * 82} 22 Z`, id = 'sf8n' + (UID++);
    const fora = `<clipPath id="${id}"><path d="M -300 -300 H 300 V 300 H -300 Z M 100 0 A 100 100 0 1 0 -100 0 A 100 100 0 1 0 100 0 Z" clip-rule="evenodd"/></clipPath>`;
    const cab = (inner) => `<g transform="translate(${f1(hx)} ${f1(-398 + hy)}) rotate(${f1(tilt)} 0 92)">${inner}</g>`;
    const col = mix('#1A1214', '#07070A', d), aro = mix('#FFF1CF', '#8790A8', d), na = cab(`<path d="${nz}" fill="${aro}" clip-path="url(#${id})"/>`);
    return fora + `<g transform="translate(${f1(P.x - 3.2)} ${f1(P.y - 2.6)}) scale(${r3(P.s)})">${na}</g><g transform="translate(${f1(P.x + 2.8)} ${f1(P.y - 2.2)}) scale(${r3(P.s)})">${na}</g>` +
      G(P.x, P.y, P.s, cab(`<path d="${nz}" fill="${col}"/>`));
  }
  // o Gólgota com quem está ao pé da cruz; jesus: opções da silhueta; gente: svg de quem está na frente
  function cena(t, jesus, gente) {
    const d = D(t), g = golgota(t, { d, jesus });
    return PL_DEFS + g.ceu + g.chao + g.cruzes + perfilJ(t, jesus, d) + escurece(gente, 0.5 * d);
  }
  // foco: quem fica nítido nos planos de perto ('M' Maria, 'J' João, 'MJ' os dois); os outros ficam desfocados
  const borra = (svg, sim) => (sim ? `<g filter="url(#jzBlur7)">${svg}</g>` : svg);
  const todos = (t, oM = {}, oJ = {}, foco = '') => borra(mulheres(t), foco) + borra(maria(t, oM).tudo, foco && !foco.includes('M')) + borra(joao(t, oJ).tudo, foco && !foco.includes('J'));

  // ---------------------------------------------------------------- 73. "Near the cross stood some women."
  // A câmera desce da cruz (a silhueta) até as mulheres de pé, ao pé dela.
  function scMulheres(t) {
    const p = E.inOut(prog(t, K0 + 0.1, at(74) - 0.05));
    const s = cena(t, { cabeca: 0.58 }, todos(t));
    return out(olhar(s, lerp(960, 930, p), lerp(380, 640, p), lerp(1.06, 0.98, p)), { vig: 1.15 });
  }
  // ---------------------------------------------------------------- 74. "Among them was Mary, the mother of Jesus."
  // Maria olhando para cima, para o filho (as pernas da silhueta no alto, à direita); a câmera aproxima devagar.
  function scMaria(t) {
    const p = E.inOut(prog(t, at(74), at(75)));
    const s = cena(t, { cabeca: 0.58 }, todos(t, {}, {}, 'M'));
    return out(olhar(s, 860, 640, lerp(1.62, 1.8, p)), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 75. "Next to her, the disciple whom Jesus loved."
  // A câmera corre de Maria até João, ao lado dela, do outro lado do poste.
  function scJoao(t) {
    const p = E.inOut(prog(t, at(75) + 0.1, at(75) + 1.4));
    const s = cena(t, { cabeca: 0.58 }, todos(t, {}, {}, 'MJ'));
    return out(olhar(s, lerp(860, 1060, p), 640, lerp(1.8, 1.72, prog(t, at(75), at(76)))), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 76. "The third sentence is in John."
  const scCartao = (t) => capitulo(t, at(76), 3, 'Woman, here is your son', { aspas: true });

  // ---------------------------------------------------------------- 77. a silhueta vira a cabeça para Maria e fala
  // A cabeça, que pendia, sobe um pouco e vira para baixo, à esquerda, onde Maria está ("Jesus saw his mother there");
  // o queixo desce em "Woman". A câmera aproxima devagar e dá um empurrão na fala.
  const cabMaria = (t) => ({ cabeca: kf(t, [[at(77) + 0.1, 0.6], [T_VE + 0.2, 0.3]]), olha: kf(t, [[at(77) + 0.3, 0], [T_VE + 0.3, -0.95]]) });
  function scOlha(t) {
    const s = cena(t, { ...cabMaria(t), boca: falaEntre(t, T_MULHER, T_FILHO - 0.08) }, todos(t));
    const z = lerp(1.65, 1.9, E.inOut(prog(t, at(77), T_FILHO))) + 0.07 * EZ.snap(prog(t, T_MULHER, T_MULHER + 0.3));
    return out(olhar(s, lerp(950, 925, prog(t, at(77), T_FILHO)), 370, z), { vig: 1.25 });
  }
  // Maria ouve ("here is your son") e, em "your", os olhos passam para João, à direita.
  function scMariaOuve(t) {
    const k = E.inOut(prog(t, T_SEU - 0.15, T_SEU + 0.3));
    const lk = praCruz(PM), face = { look: [lerp(lk[0], 0.85, k), lerp(lk[1], -0.05, k)], brow: [[lerp(-0.6, -0.35, k), 0.5], [lerp(-0.6, -0.35, k), 0.5]] };
    const s = cena(t, cabMaria(t), todos(t, { face, hx: 6 * k, tilt: 3 * k }, {}, 'M'));
    return out(olhar(s, 800, 690, lerp(2.25, 2.4, prog(t, T_FILHO, at(78)))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 78. "And to the disciple, "Here is your mother.""
  // O geral: a cabeça passa de Maria (esquerda) para João (direita); os dois olham para cima.
  function scVira(t) {
    const k = E.inOut(prog(t, T_DISC - 0.4, T_DISC + 0.35));
    const s = cena(t, { cabeca: 0.3, olha: lerp(-0.95, 0.95, k) }, todos(t));
    return out(olhar(s, 960, lerp(560, 535, prog(t, at(78), T_MAE)), lerp(1.0, 1.07, prog(t, at(78), T_MAE))), { vig: 1.2 });
  }
  // João ouve e, em "mother", os olhos passam para Maria, à esquerda.
  function scJoaoOuve(t) {
    const k = E.inOut(prog(t, T_MAE2 - 0.15, T_MAE2 + 0.25));
    const lk = praCruz(PJ), face = { look: [lerp(lk[0], -0.85, k), lerp(lk[1], -0.05, k)], brow: [[lerp(-0.4, -0.25, k), 0.35], [lerp(-0.4, -0.25, k), 0.35]] };
    const s = cena(t, { cabeca: 0.3, olha: 0.95 }, todos(t, {}, { face, hx: -6 * k, tilt: -3 * k }, 'J'));
    return out(olhar(s, 1120, 690, lerp(2.25, 2.4, prog(t, T_MAE, at(79)))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 79. "John says that from that hour, the disciple took her into his home."
  // Os dois se olham; João chega um passo mais perto e põe a mão no ombro dela (a mão sai de baixo e contorna por fora,
  // longe do ombro dele); Maria inclina a cabeça para ele.
  const T_PASSO = at(79) + 0.15, T_MAO = at(79) + 0.7, JX = 1085;
  const jx79 = (t) => lerp(PJ.x, JX, E.inOut(prog(t, T_PASSO, T_PASSO + 0.5)));
  // o ombro direito de Maria (do lado do João), no espaço do João
  const ombroM = (jx) => [(PM.x + 76 * PM.s - jx) / PJ.s, -298];
  function scJuntos(t) {
    const olham = E.inOut(prog(t, at(79), at(79) + 0.4)), jx = jx79(t), anda = t > T_PASSO && t < T_PASSO + 0.5;
    const mao = kf2(t, [[T_MAO, [-108, -128]], [T_MAO + 0.35, [-200, -196]], [T_MAO + 0.75, ombroM(JX), EZ.over]]);
    let g = borra(mulheres(t), true);
    g += maria(t, { hx: 8 * olham, tilt: 5 * E.inOut(prog(t, T_MAO + 0.45, T_MAO + 1.1)), face: { look: [lerp(0.3, 0.8, olham), lerp(-0.9, 0.05, olham)], curve: -0.2, brow: [[-0.5, 0.5], [-0.5, 0.5]] } }).tudo;
    g += fig({ x: jx, y: PJ.y, s: PJ.s, c: JOAO, t, walk: anda ? (t - T_PASSO) * 12 : null, bob: Math.sin(t * 1.5 + 1) * 2, hx: -8 * olham,
      face: { look: [lerp(-0.3, -0.8, olham), lerp(-0.9, 0.05, olham)], blink: piscar(t, 2.6), brow: [[-0.3, 0.35], [-0.3, 0.35]], curve: -0.1, mw: 22 },
      armL: { to: mao, hand: 'mitt', front: true }, armR: { to: [40, -190], hand: 'mitt' } }).tudo;
    const s = cena(t, { cabeca: 0.38, olha: -0.4 }, g);
    return out(olhar(s, 905, 690, lerp(1.6, 1.75, E.inOut(prog(t, at(79), T_CASA)))), { vig: 1.25 });
  }
  // Em sépia, como lembrança: uma casa simples de teto plano, a porta aberta com luz dentro; os dois chegam andando,
  // ela na frente e ele atrás com a mão no ombro dela. A câmera acompanha e aproxima.
  function casa(t) {
    let s = `<rect x="-600" y="-500" width="3120" height="1400" fill="url(#jzSkyDay)"/>` + cloud(240 + t * 6, 170, 0.9);
    s += `<rect x="-600" y="880" width="3120" height="800" fill="#D8C29C"/><line x1="-600" y1="880" x2="2520" y2="880" ${stk(5)}/>`;
    // a casa: paredes de pedra rebocada, teto plano com a mureta, as pontas das vigas, uma janelinha e a porta
    const X0 = 1000, X1 = 1820, Y0 = 330, Y1 = 880;
    const idc = 'sf8c' + (UID++);
    s += `<clipPath id="${idc}"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}"/></clipPath><g clip-path="url(#${idc})">${muro(X0, Y0, X1, Y1, { base: '#E6D2B4', line: '#C9AE8A' }, 4, 70)}</g>`;
    s += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="none" ${stk(7)}/>`;
    s += `<rect x="${X0 - 24}" y="${Y0 - 44}" width="${X1 - X0 + 48}" height="48" rx="4" fill="#D9C09A" ${stk(6)}/>`;
    for (let x = X0 + 40; x < X1; x += 110) s += `<circle cx="${x}" cy="${Y0 + 26}" r="12" fill="#8A6A48" ${stk(4)}/>`;
    s += `<rect x="1560" y="470" width="130" height="110" rx="6" fill="#3A2418" ${stk(6)}/><line x1="1625" y1="470" x2="1625" y2="580" stroke="#8A6A48" stroke-width="8"/>`;
    const porta = 'M 1170 880 L 1170 600 Q 1170 530 1250 530 Q 1330 530 1330 600 L 1330 880 Z';
    s += `<path d="${porta}" fill="#5A3A26" ${stk(7)}/>` + brilho(1250, 760, 220, 0.75) + `<path d="M 1186 880 L 1186 606 Q 1186 548 1250 548 Q 1314 548 1314 606 L 1314 880 Z" fill="#FFD994" opacity="0.55"/>`;
    s += `<path d="M 1170 880 L 1170 600 L 1112 586 L 1112 892 Z" fill="#7A5634" ${stk(6)}/><circle cx="1128" cy="740" r="7" fill="#3A2418"/>`;
    return s;
  }
  function scCasa(t) {
    const t0 = T_CASA - 1.1; // eles já vêm andando desde antes do corte
    const P = { y: 900, s: 0.62 }, v = 150, mx = 700 + v * (t - t0), jx = mx - 240 * P.s, w = (t - t0) * 7.5;
    // ele atrás (à esquerda), virado para a direita: a mão direita dele no ombro esquerdo dela
    const alvo = [(mx - 62 * P.s - jx) / P.s, -302];
    let g = fig({ x: mx, y: P.y, s: P.s, c: MARIA, t, walk: w, face: { look: [0.7, 0.15], blink: piscar(t, 1.2), brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.1, mw: 22 } }).tudo;
    g += fig({ x: jx, y: P.y + 4, s: P.s, c: JOAO, t, walk: w, face: { look: [0.7, 0.2], blink: piscar(t, 2.6), brow: [[-0.25, 0.3], [-0.25, 0.3]], curve: 0, mw: 22 },
      armR: { to: alvo, hand: 'mitt', front: true } }).tudo;
    const p = prog(t, T_CASA, at(80));
    const inner = olhar(casa(t) + g, lerp(860, 990, p), 610, lerp(1.22, 1.36, E.inOut(p)));
    return memoria(inner, t, T_CASA);
  }
  // ---------------------------------------------------------------- 80. "Nailed to the cross, Jesus is still taking care of the ones he's leaving behind."
  // A cruz de baixo: o pé da cruz, e os dois pequenos ao pé dela, juntos, a mão dele no ombro dela; a câmera sobe pelo
  // poste até a cabeça, que continua virada para baixo, para o lado deles.
  function scDeBaixo(t) {
    const d = D(t), sobe = E.inOut(prog(t, T_SOBE, T_CHEGA));
    const oj = { cabeca: lerp(0.4, 0.5, prog(t, at(80), K1)), olha: -0.85 }, g = golgota(t, { d, jesus: oj });
    const P = { y: 905, s: 0.55 }, mx = 690, jx = mx + 240 * P.s, lk = (x) => praCruz({ x, y: P.y, s: P.s });
    let dois = fig({ x: mx, y: P.y, s: P.s, c: MARIA, t, bob: Math.sin(t * 1.6) * 2, ...MAOS_M, tilt: 4, hx: 5, face: { look: lk(mx), blink: piscar(t, 1.2), brow: BROW_M, curve: -0.3, mw: 22 } }).tudo;
    dois += fig({ x: jx, y: P.y + 3, s: P.s, c: JOAO, t, bob: Math.sin(t * 1.5 + 1) * 2, face: { look: lk(jx), blink: piscar(t, 2.6), brow: BROW_J, curve: -0.2, mw: 22 },
      armL: { to: [(mx + 62 * P.s - jx) / P.s, -302], hand: 'mitt', front: true } }).tudo;
    const s = PL_DEFS + g.ceu + g.chao + g.cruzes + perfilJ(t, oj, d) + escurece(dois, 0.5 * d);
    const z = lerp(1.1, 1.95, sobe) + 0.12 * prog(t, T_CHEGA, K1);
    return out(olhar(s, lerp(870, 950, sobe), lerp(740, 320, sobe), z), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: at(74), f: scMulheres, ref: 'John 19:25', cut: true },
    { a: at(74), b: at(75), f: scMaria, ref: 'John 19:25' },
    { a: at(75), b: at(76), f: scJoao, ref: 'John 19:26' },
    { a: at(76), b: at(77), f: scCartao, ref: null, cut: true },
    { a: at(77), b: T_FILHO, f: scOlha, ref: 'John 19:26', cut: true },
    { a: T_FILHO, b: at(78), f: scMariaOuve, ref: 'John 19:26', cut: true },
    { a: at(78), b: T_MAE, f: scVira, ref: 'John 19:27', cut: true },
    { a: T_MAE, b: at(79), f: scJoaoOuve, ref: 'John 19:27', cut: true },
    { a: at(79), b: T_CASA, f: scJuntos, ref: 'John 19:27', cut: true },
    { a: T_CASA, b: at(80), f: scCasa, ref: 'John 19:27', cut: true },
    { a: at(80), b: K1, f: scDeBaixo, ref: 'John 19:27', cut: true },
  ];
  const som = [
    [K0, 'brisa', 0.22, at(76) - K0],
    [at(76) + 0.3, 'tambor', 0.45],
    [at(77), 'brisa', 0.18, T_CASA - at(77)],
    [T_PASSO + 0.1, 'passos_terra', 0.25], [T_MAO + 0.65, 'pano', 0.3],
    [T_CASA, 'projetor', 0.25], [T_CASA + 0.1, 'passos_terra', 0.25],
    [at(80), 'brisa', 0.2, K1 - at(80)], [T_SOBE, 'whoosh2', 0.15],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 9
// Bloco 9: as trevas e o grito (frases 81 a 89; Marcos 15:33-35; Lucas 23:44-45; Salmo 22:1, 18). De LIMITES[8]
// (at(81)) a LIMITES[9] (at(90)).
// Planos: o sol atrás da cruz perdendo a luz; o Gólgota inteiro escurecendo, a câmera abre e mostra a gente olhando para
// o céu; de perto, os rostos olhando para cima e a câmera sobe até o sol, que se apaga em "darkened"; no escuro, a
// cabeça da silhueta pende e, em "cried", se ergue de uma vez (tremor, vento); o cartão da 4ª frase; a silhueta de baixo
// gritando "Eloi"; a câmera se afasta devagar até a cruz ficar sozinha no escuro, e a cabeça baixa; o rolo do Salmo 22
// se abre e a primeira linha acende; o cartão do Salmo 22:1; o mesmo rolo, a câmera desce e a linha do verso 18 acende;
// no escuro, ao pé da cruz, um cochicha no ouvido do outro, que aponta para o céu em "Elijah".
const BLOCO_9 = (() => {
  const K0 = LIMITES[8], K1 = LIMITES[9];
  // ---------------------------------------------------------------- tempos
  const T_TREVAS = pw(81, 'darkness') - 0.04;
  const T_SOL = pw(82, 'sun'), T_APAGA = pw(82, 'darkened');
  const T_GRITO = pw(83, 'cried'), T_VOZ = pw(83, 'voice'), T_FRASE = pw(83, 'fourth') - 0.04;
  const T_ELOI2 = pw(84, 'eloi#2') - 0.04, T_PALAVRAS = [pw(84, 'eloi#2'), pw(84, 'lema'), pw(84, 'sabachthani')];
  const T_ME = pw(85, 'forsaken');
  const T_SALMO = pw(86, 'psalm');
  const T_ROUPA = pw(88, 'garments') - 0.08;
  const T_ELIAS = pw(89, 'elijah');
  // vento: riscos finos passando, no quadro (por cima da câmera)
  const vento = (t, k) => (k > 0.02 ? riscos(t, { n: 16, y0: -40, y1: 1100, c: '#8C96B0', op: 0.22 * k, sp: 2600, seed: 9 }) : '');
  // ---------------------------------------------------------------- quem olha para o céu
  // gente ao pé da cruz (pés de y 1040 a 1250), olhando para um ponto do cenário (alvo); escurecida junto com o céu
  function olhando(t, lista, alvo, d) {
    const g = lista.map((p, i) => {
      const dx = alvo[0] - p.x, dy = alvo[1] - (p.y - 398 * p.s), n = Math.hypot(dx, dy);
      return fig({ x: p.x, y: p.y, s: p.s, c: p.c, t, bob: Math.sin(t * 1.5 + i) * 2, flip: p.flip,
        face: { look: [(p.flip ? -1 : 1) * 0.95 * dx / n, 0.95 * dy / n], blink: piscar(t, 1 + i * 1.3), wide: p.wide || 0.25, brow: [[-0.4, 0.55], [-0.4, 0.55]], curve: -0.2, mw: 20 },
        armL: p.armL || { to: [-112, -130], hand: 'mitt' }, armR: p.armR || { to: [112, -130], hand: 'mitt' } }).tudo;
    }).join('');
    return escurece(g, 0.5 * d);
  }

  // ---------------------------------------------------------------- 81. "From noon until three in the afternoon, darkness came over all the land."
  // O sol perdendo a luz; a câmera recua devagar e mostra a cruz ao lado dele. Em "darkness", o geral: o Gólgota inteiro
  // escurece e a câmera abre, com a gente ao pé das cruzes olhando para o céu.
  function scSol(t) {
    const p = prog(t, K0, T_TREVAS), d = lerp(0.2, 0.55, E.inOut(p));
    const g = golgota(t, { d, vento: 0.2, jesus: { cabeca: 0.6 } });
    return out(PL_DEFS + olhar(g.tudo, lerp(1300, 1090, E.inOut(p)), lerp(195, 320, E.inOut(p)), lerp(2.1, 1.3, E.inOut(p))), { vig: 1.2 });
  }
  const GENTE81 = [
    { x: 380, y: 1060, s: 0.9, c: POVO(0) }, { x: 560, y: 1095, s: 0.95, c: MULHER_J(3) }, { x: 1380, y: 1070, s: 0.92, c: SOLDADO(0), flip: true },
    { x: 1560, y: 1100, s: 0.96, c: POVO(1), flip: true },
  ];
  function scTerra(t) {
    const p = prog(t, T_TREVAS, at(82)), d = lerp(0.55, 0.88, E.inOut(p));
    const g = golgota(t, { d, vento: 0.35, jesus: { cabeca: 0.62 } });
    const s = PL_DEFS + g.ceu + g.chao + g.cruzes + olhando(t, GENTE81, [1100, 60], d);
    return out(olhar(s, 960, lerp(600, 560, E.out(p)), lerp(1.02, 0.84, E.out(p))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 82. "Luke simply says: the sun was darkened."
  // Os rostos olhando para cima; a câmera sobe até o sol, que perde a luz em "darkened" (o disco fica escuro, sem
  // eclipse e sem nada que o texto não diga).
  const SOL = [1310, 170];
  const GENTE82 = [{ x: 520, y: 1215, s: 1.12, c: POVO(1) }, { x: 760, y: 1245, s: 1.18, c: MULHER_J(3) }, { x: 1010, y: 1230, s: 1.12, c: SOLDADO(0) }];
  function scOlhamCeu(t) {
    const d = 0.84, ap = lerp(0.3, 1, E.inOut(prog(t, T_APAGA - 0.1, T_APAGA + 0.7)));
    const g = golgota(t, { d, sol: false, vento: 0.35, jesus: { cabeca: 0.62 } });
    let sol = brilho(SOL[0], SOL[1], 380, 0.55 * (1 - ap), 'jzGlowW') + `<circle cx="${SOL[0]}" cy="${SOL[1]}" r="66" fill="${mix('#F4E6C8', '#262836', ap)}"/>`;
    if (ap > 0.02) sol += `<circle cx="${SOL[0]}" cy="${SOL[1]}" r="68" fill="none" stroke="#8790A8" stroke-width="${f1(5 * ap)}" opacity="${r3(0.6 * ap)}"/>`;
    const s = PL_DEFS + g.ceu + sol + g.chao + g.cruzes + olhando(t, GENTE82, SOL, d);
    const sobe = E.inOut(prog(t, at(82) + 0.95, T_SOL - 0.1));
    const z = lerp(1.55, 1.3, sobe) + 0.06 * EZ.snap(prog(t, T_APAGA, T_APAGA + 0.3));
    return out(olhar(s, lerp(760, 1180, sobe), lerp(860, 300, sobe), z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 83. "Around three o'clock, Jesus cried out in a loud voice the fourth sentence:"
  // No escuro, a cabeça pende; em "cried" ela se ergue de uma vez, o queixo desce (o grito), a câmera dá um empurrão e
  // treme, e o vento passa.
  function scGrito(t) {
    const d = lerp(0.9, 1, prog(t, at(83), T_GRITO)), vt = lerp(0.3, 1, EZ.snap(prog(t, T_GRITO, T_GRITO + 0.4)));
    const cab = kf(t, [[at(83), 0.82], [T_GRITO - 0.05, 0.9], [T_GRITO + 0.22, 0, EZ.snap]]);
    const boca = kf(t, [[T_GRITO, 0], [T_GRITO + 0.15, 0.85, EZ.snap], [T_VOZ + 0.3, 0.7], [T_VOZ + 0.65, 0.1]]);
    const g = golgota(t, { d, vento: vt, jesus: { cabeca: cab, boca } });
    const ent = EZ.snap(prog(t, T_GRITO, T_GRITO + 0.35));
    const z = lerp(1.12, 1.2, prog(t, at(83), T_GRITO)) + 0.3 * ent + 0.05 * prog(t, T_GRITO, T_FRASE);
    const [sx, sy] = tremor(t, T_GRITO + 0.05, 24, 0.8);
    return { svg: out(PL_DEFS + olhar(g.tudo, 960, lerp(410, 380, ent), z, sx, sy), { vig: 1.45 }).svg + vento(t, vt), html: '' };
  }
  // o cartão da 4ª frase, que fica até o primeiro "Eloi"
  const scCartao4 = (t) => capitulo(t, T_FRASE, 4, 'My God, My God, | why have You forsaken Me?', { aspas: true });

  // ---------------------------------------------------------------- 84. ""Eloi, Eloi, lema sabachthani?""
  // A silhueta de baixo, a cabeça erguida, o queixo no ritmo da voz; um tremor curto em cada palavra e o vento.
  function scEloi(t) {
    const g = golgota(t, { d: 1, vento: 1, jesus: { cabeca: 0, boca: clamp(bocaDe(t, 84) * 1.3) } });
    const [sx, sy] = T_PALAVRAS.reduce((a, tp) => { const v = tremor(t, tp, 9, 0.3); return [a[0] + v[0], a[1] + v[1]]; }, [0, 0]);
    const z = lerp(1.45, 1.6, E.inOut(prog(t, T_ELOI2, at(85))));
    return { svg: out(PL_DEFS + olhar(g.tudo, 960, lerp(385, 365, E.inOut(prog(t, T_ELOI2, at(85)))), z, sx, sy), { vig: 1.45 }).svg + vento(t, 0.9), html: '' };
  }
  // ---------------------------------------------------------------- 85. "Which means, "My God, My God, why have You forsaken Me?""
  // A câmera se afasta devagar até a cruz ficar pequena e sozinha no escuro; depois de "Me?", a cabeça baixa.
  function scSozinho(t) {
    const cab = kf(t, [[T_ME + 0.5, 0.02], [at(86), 0.42]]);
    const g = golgota(t, { d: 1, vento: lerp(0.8, 0.3, prog(t, at(85), at(86))), jesus: { cabeca: cab } });
    const p = E.inOut(prog(t, at(85), at(86) + 0.3));
    return { svg: out(PL_DEFS + olhar(g.tudo, 960, lerp(365, 520, p), lerp(1.6, 0.8, p)), { vig: 1.5 }).svg + vento(t, lerp(0.7, 0.2, p)), html: '' };
  }

  // ---------------------------------------------------------------- 86 a 88. o rolo do Salmo 22
  // O mesmo rolo do bloco 5 (rolo() do comum, 'Psalm 22'), com o texto de dois versos escrito nele (BSB, exatos): o 1º no
  // alto e o 18 mais abaixo; entre eles, as linhas de escrita. L1, L18: cada um aceso em dourado (0 a 1).
  const RC = [960, 470], RK = 1.3;
  const V1 = ['My God, my God,', 'why have You forsaken me?'];
  const V18 = ['They divide my garments', 'among them and cast lots', 'for my clothing.'];
  function salmo(L1, L18) {
    const bloco = (linhas, y0, L) => {
      let b = '';
      if (L > 0.01) b += `<rect x="-136" y="${y0 - 21}" width="272" height="${linhas.length * 23 + 12}" rx="9" fill="#FFD86A" opacity="${r3(0.6 * L)}"/>`;
      linhas.forEach((l, i) => { b += `<text x="-126" y="${y0 + i * 23}" font-family="Geist" font-weight="700" font-size="16" fill="${mix('#7A6A52', '#2B1B10', L)}">${l}</text>`; });
      return b;
    };
    let g = bloco(V1, -74, L1);
    for (let i = 0; i < 5; i++) g += `<path d="M -124 ${4 + i * 23} l ${226 - (i % 3) * 44} 0" stroke="#B8A27A" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    return g + bloco(V18, 140, L18);
  }
  const roloSalmo = (abre, L1, L18, hl = 0) => rolo(RC[0], RC[1], RK, 'Psalm 22', salmo(L1, L18), { abre, cheio: 1, hl });
  // 86. "Remember Psalm 22?": o rolo se abre de novo; em "Psalm" ele brilha; no fim da pergunta, a 1ª linha acende
  function scSalmo(t) {
    const abre = kf(t, [[at(86) + 0.05, 0.1], [at(86) + 0.6, 1, E.out]]), hl = Math.max(0, 1 - Math.abs(t - T_SALMO - 0.15) / 0.45);
    const L1 = E.out(prog(t, fim(86) - 0.15, fim(86) + 0.3));
    const s = fundoMesa(t, 0.75) + roloSalmo(abre, L1, 0, hl);
    const z = lerp(1.0, 1.12, E.inOut(prog(t, at(86), at(87)))), cy = lerp(480, 440, E.inOut(prog(t, fim(86) - 0.3, at(87))));
    return out(olhar(s, 960, cy, z), { vig: 1.3 });
  }
  // 87. "That's its very first line.": o cartão do Salmo 22:1 (BSB; "my" e "me" minúsculos no Salmo)
  const scVerso1 = (t) => cartaoVersiculo(t, at(87), 'My God, my God, | why have You forsaken me?', 'PSALM 22:1 · BSB', { passo: 0.14 });
  // 88. "The same psalm about the garments and the casting of lots.": o rolo de perto, a 1ª linha acesa; a câmera desce
  // pelo rolo e, em "garments", a linha do verso 18 acende
  const yRolo = (y) => RC[1] + RK * y;
  function scVerso18(t) {
    const L18 = E.out(prog(t, T_ROUPA, T_ROUPA + 0.35));
    const s = fundoMesa(t, 0.75) + roloSalmo(1, 1, L18);
    const desce = E.inOut(prog(t, T_ROUPA - 0.75, T_ROUPA + 0.05));
    const z = lerp(1.82, 1.88, prog(t, at(88), at(89))) + 0.04 * EZ.snap(prog(t, T_ROUPA, T_ROUPA + 0.3));
    return out(olhar(s, 960, lerp(yRolo(-75), yRolo(190), desce), z), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 89. "Some of those standing there heard it and thought he was calling Elijah."
  // No escuro, ao pé da cruz: um cochicha no ouvido do outro (a mão do lado da boca); o outro escuta e, em "Elijah",
  // aponta para o céu (o braço sobe por fora, com uma chave no meio); a mulher ao lado olha para cima.
  const A = { x: 760, y: 1100, s: 0.92 }, B = { x: 975, y: 1080, s: 0.9 }, Cm = { x: 1300, y: 1050, s: 0.82 };
  function scElias(t) {
    const g = golgota(t, { d: 1, vento: 0.3, jesus: { cabeca: 0.42 } });
    const sobe = E.inOut(prog(t, T_ELIAS - 0.25, T_ELIAS + 0.3));
    const cochicha = 1 - E.inOut(prog(t, T_ELIAS - 0.1, T_ELIAS + 0.3));
    // a mulher, atrás, à direita, olhando para a cruz
    let gente = fig({ ...Cm, c: MULHER_J(1), t, bob: Math.sin(t * 1.4 + 1) * 2, flip: true,
      face: { look: [0.45, -0.9], blink: piscar(t, 3.3), wide: 0.3, brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3, mw: 18 },
      armL: { to: [-30, -200], hand: 'mitt' }, armR: { to: [30, -196], hand: 'mitt' } }).tudo;
    // quem escuta e aponta para o céu (o braço direito, do lado de fora, sobe com uma chave no meio)
    gente += fig({ ...B, c: POVO(2), t, bob: Math.sin(t * 1.5 + 2) * 2, hx: -6 * cochicha,
      face: { look: [lerp(-0.85, 0.3, sobe), lerp(0.05, -0.95, sobe)], blink: piscar(t, 2.4), wide: 0.25 + 0.35 * sobe, brow: [[-0.3, 0.4 + 0.3 * sobe], [-0.3, 0.4 + 0.3 * sobe]], curve: -0.2, open: 0.35 * sobe, mw: 18 },
      armL: { to: [-108, -128], hand: 'mitt' },
      armR: { to: kf2(t, [[T_ELIAS - 0.3, [108, -128]], [T_ELIAS - 0.05, [175, -215]], [T_ELIAS + 0.25, [230, -480], EZ.over]]), hand: 'point' } }).tudo;
    // quem cochicha, na frente: inclinado para o outro, a mão do lado da boca
    gente += fig({ ...A, c: POVO(0), t, lean: 6 * cochicha, hx: 14 * cochicha, tilt: 6 * cochicha, bob: Math.sin(t * 1.5) * 2,
      face: { look: [lerp(0.85, 0.4, sobe), lerp(0.05, -0.85, sobe)], blink: piscar(t, 1.1), brow: [[-0.2, 0.3], [-0.2, 0.3]], open: 0.3 * falaEntre(t, seg(89), T_ELIAS - 0.15), mw: 16, wide: 0.2 * sobe },
      armL: { to: [-108, -128], hand: 'mitt' },
      armR: { to: kf2(t, [[at(89), [108, -128]], [at(89) + 0.35, [150, -228]], [at(89) + 0.65, [100, -322]], [T_ELIAS - 0.2, [100, -322]], [T_ELIAS + 0.25, [150, -228]], [T_ELIAS + 0.6, [108, -128]]]), hand: 'mitt' } }).tudo;
    const s = PL_DEFS + g.ceu + g.chao + g.cruzes + escurece(gente, 0.5);
    // de perto nos dois; em "Elijah", a câmera abre e sobe junto com o braço, até a cruz no escuro
    const cs = E.inOut(prog(t, T_ELIAS - 0.1, T_ELIAS + 0.9));
    const z = lerp(1.45, 1.52, prog(t, at(89), T_ELIAS)) - 0.5 * cs + 0.03 * prog(t, T_ELIAS + 0.9, K1);
    return out(olhar(s, lerp(900, 960, cs), lerp(830, 500, cs), z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_TREVAS, f: scSol, ref: 'Mark 15:33', cut: true },
    { a: T_TREVAS, b: at(82), f: scTerra, ref: 'Mark 15:33' },
    { a: at(82), b: at(83), f: scOlhamCeu, ref: 'Luke 23:44-45', cut: true },
    { a: at(83), b: T_FRASE, f: scGrito, ref: 'Mark 15:34', cut: true },
    { a: T_FRASE, b: T_ELOI2, f: scCartao4, ref: null, cut: true },
    { a: T_ELOI2, b: at(85), f: scEloi, ref: 'Mark 15:34', cut: true },
    { a: at(85), b: at(86), f: scSozinho, ref: 'Mark 15:34' },
    { a: at(86), b: at(87), f: scSalmo, ref: 'Psalm 22:1', cut: true },
    { a: at(87), b: at(88), f: scVerso1, ref: null, cut: true },
    { a: at(88), b: at(89), f: scVerso18, ref: 'Psalm 22:18', cut: true },
    { a: at(89), b: K1, f: scElias, ref: 'Mark 15:35', cut: true },
  ];
  const som = [
    [K0, 'brisa', 0.2, T_TREVAS - K0], [T_TREVAS - 0.2, 'sugada', 0.35], [T_TREVAS, 'vento_a', 0.25, at(83) - T_TREVAS],
    [T_APAGA, 'sino_grave', 0.3],
    [T_GRITO, 'baque', 0.3], [T_GRITO + 0.02, 'rajada', 0.5, 1.8],
    [T_FRASE + 0.3, 'tambor', 0.45],
    [T_ELOI2, 'rajada', 0.45, at(85) - T_ELOI2],
    [at(85), 'vento_a', 0.2, at(86) - at(85)],
    [at(86) + 0.05, 'pergaminho', 0.45],
    [at(87) + 0.35, 'tambor', 0.35],
    [at(88), 'pergaminho', 0.25], [T_ROUPA, 'marca', 0.35],
    [at(89), 'multidao', 0.12, K1 - at(89)], [T_ELIAS - 0.05, 'pano', 0.25],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 10
// Bloco 10: a quinta e a sexta frase (frases 90 a 97; João 19:28-30). De LIMITES[9] (at(90)) a LIMITES[10] (at(98)).
// Planos: o Gólgota no escuro, de longe; a cabeça baixa na silhueta; o cartão da 5ª frase; a cabeça erguendo um pouco,
// "I am thirsty" fraco; o jarro no chão e a esponja mergulhando (mão e manga, de fora do quadro); alguém ao pé da cruz
// ergue a esponja na haste de hissopo até a boca (a câmera sobe com ela); a esponja na boca e saindo; o cartão da 6ª
// frase; a silhueta fala "It is finished", câmera quase parada; o pergaminho com uma palavra só (ΤΕΤΕΛΕΣΤΑΙ, o grego de
// João 19:30, em maiúsculas como nos manuscritos antigos) desenhada traço a traço e acesa; a cruz de baixo, cabeça
// erguida, a luz atrás crescendo ("não é desistir"); a câmera afasta até as três cruzes, com a luz voltando atrás.
const BLOCO_10 = (() => {
  const K0 = LIMITES[9], K1 = LIMITES[10];
  // ---------------------------------------------------------------- tempos
  const T_BEEN = pw(90, 'been');                 // corte para a cabeça baixa
  const T_C5 = pw(90, 'said');                   // cartão da 5ª frase (a medalha bate perto de "fifth")
  const T_PUT = pw(92, 'put');                   // corte para a haste
  const T_SOBE = pw(92, 'lifted') - 0.1, T_BOCA = pw(92, 'mouth') - 0.05;
  const T_REC = pw(93, 'received'), T_C6 = pw(93, 'said');
  const T_WORD = pw(95, 'word'), T_SINGLE = pw(95, 'single');
  const D = 0.72;                                // escuridão (o meio-dia às três; Mateus 27:45)

  // ---------------------------------------------------------------- peças deste bloco
  // ponto (px, py) da cabeça da silhueta (espaço da cabeça do crucificado(): centro (0, 0), raio 100) -> cenário.
  // Mesmas contas do crucificado() do comum (hx, hy, tilt), para a esponja chegar na boca.
  function cabecaPt(t, k, ol, px, py, P = GOL.J) {
    const rs = Math.sin(t * 1.5) * 3, hx = lerp(0, 16, k) + ol * 12, hy = lerp(-6, 34, k) + rs * 0.4, tl = (lerp(-4, 24, k) + ol * 7) * PI / 180;
    const x = px * Math.cos(tl) - (py - 92) * Math.sin(tl), y = 92 + px * Math.sin(tl) + (py - 92) * Math.cos(tl);
    return [P.x + (hx + x) * P.s, P.y + (-398 + hy + y) * P.s];
  }
  const bocaPt = (t, k, ol) => cabecaPt(t, k, ol, -62 + ol * 40, 52);
  // luz fria atrás da cabeça, nos planos de perto: separa a silhueta do céu escuro
  const atras = (op = 1) => brilho(960, 300, 440, 0.34 * op, 'jzGlowW');
  // esponja (João 19:29): bolota com furinhos; seca (clara) ou encharcada (escura). Nada vermelho.
  function esponja(x, y, r, mol, rot = 0) {
    const cor = mix('#D9B86C', '#3C2E2A', mol), R = rng(17);
    let d = '';
    for (let i = 0; i <= 12; i++) { const a = (i / 12) * 2 * PI, rr = r * (0.86 + 0.22 * Math.sin(i * 2.7)) * (i % 2 ? 1 : 0.92); d += `${i ? 'L' : 'M'} ${f1(Math.cos(a) * rr * 1.25)} ${f1(Math.sin(a) * rr)} `; }
    let g = `<path d="${d}Z" fill="${cor}" ${stk(4.5)}/>`;
    for (let i = 0; i < 7; i++) g += `<ellipse cx="${f1((R() - 0.5) * r * 1.6)}" cy="${f1((R() - 0.5) * r * 1.1)}" rx="${f1(r * 0.12)}" ry="${f1(r * 0.09)}" fill="${shade(cor, 0.6)}"/>`;
    return G(x, y, 1, g, rot);
  }
  // o jarro de vinho azedo (João 19:29: "um jarro estava ali"); base em (x, y). boca = y - 150 s.
  function jarro(x, y, s) {
    const corpo = 'M -50 0 Q -80 -40 -66 -92 Q -56 -122 -30 -130 L -27 -148 L 27 -148 L 30 -130 Q 56 -122 66 -92 Q 80 -40 50 0 Z';
    return G(x, y, s, `<ellipse cx="0" cy="2" rx="70" ry="12" fill="#000" opacity="0.25"/>` +
      `<path d="M -30 -124 Q -64 -128 -58 -100 Q -54 -86 -42 -92 M 30 -124 Q 64 -128 58 -100 Q 54 -86 42 -92" fill="none" ${stk(14)}/><path d="M -30 -124 Q -64 -128 -58 -100 Q -54 -86 -42 -92 M 30 -124 Q 64 -128 58 -100 Q 54 -86 42 -92" fill="none" stroke="#A8673A" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="${corpo}" fill="#B0703E" ${stk(6)}/><path d="${corpo}" fill="url(#jzShBody)"/>` +
      `<path d="M -62 -70 Q 0 -58 62 -70" fill="none" stroke="#8A5230" stroke-width="5" opacity="0.7"/><path d="M -40 -108 Q -46 -70 -36 -30" fill="none" stroke="#E2A672" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
      `<ellipse cx="0" cy="-150" rx="35" ry="10" fill="#C98450" ${stk(5.5)}/><ellipse cx="0" cy="-150" rx="24" ry="6" fill="#1C1418"/>`);
  }
  // a haste de hissopo da mão (H) até a ponta (P), com folhinhas perto da mão e a esponja na ponta
  function haste(H, P, mol, folhas = true) {
    const dx = P[0] - H[0], dy = P[1] - H[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L], B = [H[0] - u[0] * 60, H[1] - u[1] * 60];
    let s = `<line x1="${f1(B[0])}" y1="${f1(B[1])}" x2="${f1(P[0])}" y2="${f1(P[1])}" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><line x1="${f1(B[0])}" y1="${f1(B[1])}" x2="${f1(P[0])}" y2="${f1(P[1])}" stroke="#8C7C46" stroke-width="6" stroke-linecap="round"/>`;
    if (folhas) [0.16, 0.24, 0.31, 0.4].forEach((k, i) => { const x = B[0] + dx * k * 1.1, y = B[1] + dy * k * 1.1, sd = i % 2 ? 1 : -1, a = Math.atan2(dy, dx) * 180 / PI + sd * 38; s += `<ellipse cx="${f1(x - u[1] * sd * 9)}" cy="${f1(y + u[0] * sd * 9)}" rx="13" ry="5.5" fill="#6E7A3E" ${stk(3)} transform="rotate(${f1(a)} ${f1(x - u[1] * sd * 9)} ${f1(y + u[0] * sd * 9)})"/>`; });
    return s + esponja(P[0], P[1], 17, mol, Math.atan2(dy, dx) * 180 / PI);
  }
  // quem dá a esponja (Mateus 27:48: "um deles"; João: "eles"): alguém de roupa comum, sem marca de soldado
  const QUEM = POVO(1);

  // ---------------------------------------------------------------- 90. o escuro, de longe, e a cabeça baixa
  function scEscuro(t) {
    const g = golgota(t, { d: D, vento: 0.15, jesus: { cabeca: 0.72 } });
    const p = E.inOut(prog(t, K0, T_BEEN));
    return out(PL_DEFS + olhar(g.tudo, 960, lerp(520, 450, p), lerp(0.96, 1.14, p)), { vig: 1.35 });
  }
  function scBaixa(t) {
    const g = golgota(t, { d: D, vento: 0.15, jesus: { cabeca: 0.72 } });
    const p = E.inOut(prog(t, T_BEEN, T_C5 + 0.2));
    return out(PL_DEFS + olhar(g.ceu + atras(0.8) + g.chao + g.cruzes, lerp(940, 958, p), lerp(420, 380, p), lerp(1.45, 1.68, p)), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 91. "I am thirsty." (fraco)
  function scSede(t) {
    const k = lerp(0.72, 0.42, E.inOut(prog(t, at(91), seg(91) + 0.15)));
    const g = golgota(t, { d: D, vento: 0.1, ladroes: false, jesus: { cabeca: k, boca: bocaDe(t, 91) * 0.55 } });
    const p = E.inOut(prog(t, at(91), at(92)));
    return out(PL_DEFS + olhar(g.ceu + atras() + g.chao + g.jesus, 962, lerp(318, 300, p), lerp(2.45, 2.7, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 92. o jarro e a esponja mergulhando
  const JX = 740, JY = 1010, JS = 1, BOCA_J = JY - 150 * JS;
  function scJarro(t) {
    const g = golgota(t, { d: D, ladroes: false, jesus: { cabeca: 0.42 } });
    const t0 = at(92), tDip = pw(92, 'sponge') - 0.12, tSai = pw(92, 'wine') - 0.05;
    const H = kf2(t, [[t0, [690, 560]], [t0 + 0.4, [728, 770], EZ.snap], [tDip, [736, 780]], [tDip + 0.35, [742, BOCA_J - 6]], [tSai, [744, BOCA_J - 4]], [tSai + 0.4, [722, 744]], [T_PUT, [716, 736]]]);
    const mergulha = H[1] > BOCA_J - 30 ? Math.sin(t * 13) * 3 : 0;
    const mol = E.inOut(prog(t, tDip + 0.4, tSai));
    // a esponja fica embaixo da mão; recortada na boca do jarro (some lá dentro)
    const id = 'sf10j' + (UID++), ex = H[0] + 4 + mergulha, ey = H[1] + 50;
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + BOCA_J)}"/><ellipse cx="${JX}" cy="${BOCA_J}" rx="${24 * JS}" ry="${6 * JS}"/></clipPath>`;
    let gota = '';
    const pg = ((t - tSai - 0.35) % 0.5) / 0.4;
    if (t > tSai + 0.35 && pg < 1) gota = `<path d="M ${f1(ex + 6)} ${f1(ey + 30 + pg * pg * 120)} q -6 9 0 14 q 6 -5 0 -14 Z" fill="#2E2226" ${stk(2.5)}/>`;
    const S = [610, 540], A = 1.35; // ombro fora do quadro, em cima; o braço desce de lá (desenhado um pouco maior: está perto da câmera)
    const braco = G(S[0], S[1], A, arm([0, 0], [(H[0] - S[0]) / A, (H[1] - S[1]) / A], QUEM, { l1: 128, l2: 122, w: 40, hand: 'mitt', bend: 1 }));
    let s = jarro(JX, JY, JS) + clip + `<g clip-path="url(#${id})">${esponja(ex, ey, 31, mol)}</g>` + gota + braco;
    s = g.ceu + g.chao + g.jesus + escurece(s, 0.5 * D);
    const p = E.inOut(prog(t, t0, T_PUT));
    return out(PL_DEFS + olhar(s, lerp(770, 748, p), lerp(905, 880, p), lerp(1.95, 2.2, p)), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 92. a haste de hissopo erguida até a boca
  const QP = { x: 600, y: 1062, s: 1.0 };
  const K_ESP = 0.58, OL_ESP = -0.34; // a cabeça (baixa, virada para quem dá a esponja)
  function esponjaNaHaste(t) {
    // a mão (espaço do boneco): no peito; sobe contornando o ombro por fora; fica no alto
    const Hf = kf2(t, [[T_PUT, [70, -210]], [T_SOBE, [80, -220]], [T_SOBE + 0.45, [176, -330]], [T_BOCA, [118, -452]], [at(93) + 0.6, [118, -452]], [T_REC + 0.55, [124, -430]], [T_C6, [150, -300]]]);
    const H = [QP.x + Hf[0] * QP.s, QP.y + Hf[1] * QP.s];
    const M = bocaPt(t, kf(t, [[T_REC, K_ESP], [T_C6, 0.46]]), kf(t, [[T_REC + 0.4, OL_ESP], [T_C6, -0.1]]));
    // a haste: antes de subir, quase deitada; sobe e a ponta encosta na boca; depois desce e sai
    const ang0 = -16 * PI / 180, angM = Math.atan2(M[1] - H[1], M[0] - H[0]);
    const vai = E.inOut(prog(t, T_SOBE, T_BOCA)), sai = E.inOut(prog(t, T_REC + 0.5, T_C6));
    const ang = lerp(ang0, angM, vai) + 0.5 * sai, len = lerp(330, Math.hypot(M[0] - H[0], M[1] - H[1]) - 8, vai) - 160 * sai;
    return { Hf, H, P: [H[0] + Math.cos(ang) * len, H[1] + Math.sin(ang) * len] };
  }
  function scHissopo(t) {
    const g = golgota(t, { d: D, ladroes: [{}, {}], jesus: { cabeca: K_ESP, olha: OL_ESP } });
    const { Hf, H, P } = esponjaNaHaste(t);
    const L = fig({ ...QP, c: QUEM, t, bob: Math.sin(t * 2) * 2, tilt: -6,
      face: { look: [0.55, -0.95], blink: piscar(t, 0.4), curve: -0.15, brow: [[-0.3, 0.3], [-0.3, 0.3]] },
      armR: { to: Hf, hand: 'fist' }, armL: { to: [-112, -136], hand: 'mitt' } });
    const gente = jarro(790, 1084, 0.72) + L.sombra + L.tras + L.pes + L.bracoL + L.corpo + L.ombros + L.cabeca + haste(H, P, 1) + L.bracoR;
    const s = g.ceu + g.chao + g.cruzes + escurece(gente, 0.5 * D);
    const p = E.inOut(prog(t, T_SOBE - 0.1, T_BOCA + 0.25)), q = E.inOut(prog(t, T_PUT, T_SOBE));
    const cx = lerp(lerp(830, 870, q), 935, p), cy = lerp(lerp(770, 740, q), 322, p), z = lerp(lerp(1.45, 1.55, q), 2.2, p);
    return out(PL_DEFS + olhar(s, cx, cy, z), { vig: 1.4 });
  }

  // ---------------------------------------------------------------- 93. "He received it." A esponja sai; a cabeça ergue
  function scRecebe(t) {
    const k = kf(t, [[T_REC, K_ESP], [T_C6, 0.46]]), ol = kf(t, [[T_REC + 0.4, OL_ESP], [T_C6, -0.1]]);
    const g = golgota(t, { d: D, ladroes: false, jesus: { cabeca: k, olha: ol } });
    const { H, P } = esponjaNaHaste(t);
    const s = g.ceu + atras() + g.chao + g.jesus + escurece(haste(H, P, 1, false), 0.5 * D);
    const p = E.inOut(prog(t, at(93), T_C6));
    return out(PL_DEFS + olhar(s, lerp(945, 958, p), lerp(282, 266, p), lerp(2.6, 2.85, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 94. "It is finished." Câmera quase parada
  function scConsumado(t) {
    const k = lerp(0.46, 0.22, E.inOut(prog(t, at(94), seg(94) + 0.1)));
    const g = golgota(t, { d: D - 0.04, ladroes: false, jesus: { cabeca: k, boca: bocaDe(t, 94) * 0.85 } });
    const p = E.inOut(prog(t, at(94), at(95)));
    return out(PL_DEFS + olhar(g.ceu + atras(1 + 0.4 * p) + g.chao + g.jesus, 960, lerp(300, 292, p), lerp(2.3, 2.42, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 95. a palavra única: ΤΕΤΕΛΕΣΤΑΙ (João 19:30)
  // Maiúsculas do grego (como nos manuscritos antigos), desenhadas traço a traço com tinta; acendem em dourado em "word".
  // Cada letra numa caixa de 44 × 64; cada traço é um path separado (para o traço se desenhar do começo ao fim).
  const LETRA = {
    T: ['M 0 0 H 44', 'M 22 0 V 64'],
    E: ['M 40 0 H 4 V 64 H 40', 'M 4 32 H 32'],
    L: ['M 0 64 L 22 0 L 44 64'],                  // lambda
    S: ['M 42 0 H 2 L 24 32 L 2 64 H 42'],         // sigma
    A: ['M 0 64 L 22 0 L 44 64', 'M 9 40 H 35'],
    I: ['M 6 0 V 64'],
  };
  const PALAVRA = 'TETELESTAI'.split(''), PASSO_L = 64, LARG = PALAVRA.length * PASSO_L - 50;
  const TRACOS = [];
  PALAVRA.forEach((c, i) => LETRA[c].forEach((d) => TRACOS.push({ d, x: i * PASSO_L })));
  function palavra(k, luz) {
    const n = TRACOS.length, u = clamp(k) * n, w0 = LARG;
    let d = '';
    TRACOS.forEach((tr, j) => { const a = clamp(u - j); if (a > 0.005) d += `<path d="${tr.d}" transform="translate(${tr.x} 0)" pathLength="1" stroke-dasharray="${r3(a)} 1"/>`; });
    if (!d) return '';
    let s = '';
    if (luz > 0.01) s += `<ellipse cx="${w0 / 2}" cy="32" rx="${w0 * 0.6}" ry="70" fill="#FFE2A0" opacity="${r3(0.45 * luz)}" filter="url(#jzBlur16)"/>`;
    s += `<g fill="none" stroke="${mix('#2B1B14', '#7A4A12', luz)}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
    if (luz > 0.01) s += `<g fill="none" stroke="#FFD86A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(luz)}">${d}</g>`;
    return `<g transform="translate(${-w0 / 2} -32)">${s}</g>`;
  }
  // o pergaminho aberto na horizontal (rolos dos dois lados), centro em (0, 0), 1240 × 340
  function pergaminho(abre) {
    const w = lerp(120, 1240, abre), h = 340, id = 'sf10p' + (UID++);
    let s = `<rect x="${f1(-w / 2 + 10)}" y="${-h / 2 + 18}" width="${f1(w)}" height="${h}" rx="8" fill="#000" opacity="0.3"/>`;
    s += `<rect x="${f1(-w / 2)}" y="${-h / 2}" width="${f1(w)}" height="${h}" fill="#F1E2C0" ${stk(6)}/>`;
    s += `<clipPath id="${id}"><rect x="${f1(-w / 2)}" y="${-h / 2}" width="${f1(w)}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect x="-620" y="-170" width="1240" height="340" fill="url(#jzShBody)" opacity="0.6"/>` +
      `<path d="M -600 -120 l 22 -6 M 560 110 l -26 6 M -520 140 l 18 4 M 380 -140 l 14 8" stroke="#CDB68C" stroke-width="5" stroke-linecap="round"/></g>`;
    [-1, 1].forEach((sd) => {
      const x = sd * w / 2;
      s += `<rect x="${f1(x - 26)}" y="${-h / 2 - 22}" width="52" height="${h + 44}" rx="26" fill="#E3D2AC" ${stk(6)}/><rect x="${f1(x - 16)}" y="${-h / 2 - 14}" width="10" height="${h + 28}" rx="5" fill="#FFF6DE" opacity="0.8"/>` +
        `<circle cx="${f1(x)}" cy="${-h / 2 - 34}" r="18" fill="url(#jzBronze)" ${stk(5)}/><circle cx="${f1(x)}" cy="${h / 2 + 34}" r="18" fill="url(#jzBronze)" ${stk(5)}/>`;
    });
    return s;
  }
  function scPalavra(t) {
    const t0 = at(95), abre = EZ.snap(prog(t, t0 + 0.05, t0 + 0.55)), k = prog(t, t0 + 0.55, T_SINGLE + 0.25), luz = E.out(prog(t, T_WORD - 0.05, T_WORD + 0.35));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 1000, 0.22 + 0.05 * Math.sin(t * 2)) + ciscos(t, -300, -300, 2500, 1600, 30, 95, '#F6D9A0');
    s += brilho(960, 470, 700, 0.5 * luz);
    s += G(960, 470, 1, pergaminho(abre) + (abre > 0.95 ? G(0, 4, 1.45, palavra(k, luz)) : ''));
    const z = lerp(0.98, 1.1, E.inOut(prog(t, t0, at(96)))) + 0.025 * EZ.snap(prog(t, T_WORD, T_WORD + 0.2));
    return out(olhar(s, 960, 480, z), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 96. "It's not the sentence of someone giving up."
  // A câmera sobe do pé da cruz até a cabeça erguida, contra a luz que cresce atrás dela.
  function scFirme(t) {
    const p = E.inOut(prog(t, at(96), at(97)));
    const g = golgota(t, { d: D - 0.08 - 0.04 * p, vento: 0.3, sol: false, jesus: { cabeca: 0.2, olha: 0.12 } });
    const luz = brilho(960, 280, 700, 0.16 + 0.26 * p) + atras(0.6 + 0.6 * p);
    return out(PL_DEFS + olhar(g.ceu + luz + g.chao + g.cruzes, 960, lerp(720, 330, p), lerp(1.35, 1.75, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 97. "...someone who finished the work he came to do."
  // A câmera afasta da cabeça até as três cruzes; a luz quente volta atrás da cruz do meio.
  function scObra(t) {
    const p = E.inOut(prog(t, at(97), K1));
    const g = golgota(t, { d: lerp(D - 0.12, D - 0.22, p), vento: 0.2, sol: false, jesus: { cabeca: 0.28 } });
    const luz = brilho(960, 330, 900, 0.18 + 0.3 * p) + brilho(960, 820, 1300, 0.15 * p);
    return out(PL_DEFS + olhar(g.ceu + luz + g.chao + g.cruzes, 960, lerp(330, 470, p), lerp(1.75, 0.98, p)), { vig: 1.3 - 0.15 * p });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_BEEN, f: scEscuro, ref: 'John 19:28' },
    { a: T_BEEN, b: T_C5, f: scBaixa, ref: null },
    { a: T_C5, b: at(91), f: (t) => capitulo(t, T_C5, 5, 'I am thirsty', { aspas: true }), ref: null, cut: true },
    { a: at(91), b: at(92), f: scSede, ref: null, cut: true },
    { a: at(92), b: T_PUT, f: scJarro, ref: 'John 19:29', cut: true },
    { a: T_PUT, b: at(93), f: scHissopo, ref: null, cut: true },
    { a: at(93), b: T_C6, f: scRecebe, ref: 'John 19:30', cut: true },
    { a: T_C6, b: at(94), f: (t) => capitulo(t, T_C6, 6, 'It is finished', { aspas: true }), ref: null, cut: true },
    { a: at(94), b: at(95), f: scConsumado, ref: null, cut: true },
    { a: at(95), b: at(96), f: scPalavra, ref: null, cut: true },
    { a: at(96), b: at(97), f: scFirme, ref: null, cut: true },
    { a: at(97), b: K1, f: scObra, ref: null },
  ];
  const som = [
    [K0, 'vento_a', 0.16, T_C5 - K0],
    [T_C5 + 0.3, 'tambor', 0.5],
    [at(91), 'brisa', 0.15, at(92) - at(91)],
    [at(92) + 0.3, 'whoosh2', 0.16], [pw(92, 'sponge') + 0.2, 'agua', 0.32], [pw(92, 'wine') + 0.3, 'gota', 0.26],
    [T_SOBE + 0.05, 'whoosh2', 0.2],
    [T_C6 + 0.3, 'tambor', 0.5],
    [at(95) + 0.05, 'pergaminho', 0.42], [at(95) + 0.6, 'escrita', 0.3], [T_WORD, 'marca', 0.4],
    [at(96), 'vento_a', 0.18, K1 - at(96)], [at(97) + 0.3, 'riser', 0.2],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 11
// Bloco 11: a sétima frase e o véu (frases 98 a 112; Lucas 23:46; Mateus 27:51; Hebreus 9:7; Hebreus 10:20;
// Marcos 15:39). De LIMITES[10] (at(98)) a LIMITES[11] (at(113)).
// Planos: o cartão da 7ª frase; a cruz de baixo com o vento crescendo e a cabeça erguendo; a silhueta brada (empurrão
// rápido em "Father", tremor e vento); a cabeça cai devagar em "breathed his last" e o vento para; o véu inteiro no
// templo; o rasgo descendo do alto ao chão com a câmera atrás dele; o Gólgota tremendo; uma rocha que racha; o véu
// inteiro de novo (a explicação); a luz do Lugar Santíssimo vazando por baixo do véu; o sumo sacerdote sozinho com a
// bacia coberta; a bacia de perto; gente parada diante do véu fechado ("you don't go"); o véu rasgando de novo na frente
// dela; o cartão de Hebreus 10:20; o véu aberto com o caminho de luz no chão; o centurião diante da cruz; o rosto dele;
// subindo da armadura ao rosto; ele diz a frase.
const BLOCO_11 = (() => {
  const K0 = LIMITES[10], K1 = LIMITES[11];
  // ---------------------------------------------------------------- tempos
  const T_HE = pw(98, 'he');                                 // fim do cartão: "he spoke in a loud voice"
  const T_PAI = pw(99, 'father'), T_EXP = pw(100, 'breathed'), T_LAST = pw(100, 'last');
  const T_RASGA = pw(101, 'torn'), T_FUNDO = pw(101, 'bottom'), T_VEU2 = T_RASGA - 0.35;
  const T_PEDRAS = pw(102, 'the#2'), T_RACHA = pw(102, 'split');
  const T_SANTO = pw(104, 'most');
  const T_ONCE = pw(105, 'once'), T_AND = pw(105, 'and');
  const T_PAST = pw(106, 'past'), T_POINT = pw(106, 'point'), T_DONT = pw(106, 'dont');
  const T_RASGA2 = pw(107, 'torn'), T_FUNDO2 = pw(107, 'bottom');
  const T_THROUGH = pw(109, 'through');
  const T_SAW = pw(110, 'saw'), T_DIED = pw(110, 'died'), T_TRULY = pw(112, 'truly');
  const PASSO_HB = 0.32;

  // ---------------------------------------------------------------- peças deste bloco
  const atras = (op = 1) => brilho(960, 300, 440, 0.34 * op, 'jzGlowW');
  // vento: riscos claros cruzando o céu (só no alto)
  const vento = (t, k) => (k > 0.02 ? riscos(t, { y0: -200, y1: 560, n: 12, sp: 2400, c: '#E8EEF8', op: 0.32 * k, seed: 11 }) : '');
  // tremor contínuo do terremoto (amplitude a)
  const sacode = (t, a) => [a * (Math.sin(t * 47) * 0.7 + Math.sin(t * 83) * 0.4), a * (Math.cos(t * 41) * 0.6 + Math.sin(t * 71) * 0.4)];
  // a rocha que racha (Mateus 27:51): pedra grande, base em (0, 0); k = a fenda descendo (0 a 1); sep = as metades
  // se afastando (0 a 1)
  const PEDRA = 'M -176 0 Q -196 -64 -156 -124 Q -112 -196 -20 -206 Q 84 -214 146 -152 Q 198 -100 182 -30 Q 178 0 156 0 Z';
  const FENDA = [[12, -210], [-8, -166], [16, -126], [-6, -86], [14, -44], [-4, 6]];
  function rocha(k, sep, t) {
    const fd = FENDA.map(([x, y]) => `${x} ${y}`).join(' L '), id = 'sf11r' + (UID++);
    const corpo = `<path d="${PEDRA}" fill="#9A8C7A" ${stk(6)}/><path d="${PEDRA}" fill="url(#jzShBody)"/><path d="M -120 -150 Q -70 -190 -10 -192" fill="none" stroke="#C9BBA6" stroke-width="10" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M -120 -60 q 30 -12 52 4 M 90 -110 q 26 6 40 28 M 60 -40 q 22 -8 40 4" fill="none" stroke="#6E6252" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`;
    let s = `<ellipse cx="0" cy="4" rx="200" ry="22" fill="#000" opacity="0.25"/>`;
    if (sep > 0.01) s += `<path d="M ${FENDA.map(([x, y]) => `${x - 18} ${y}`).join(' L ')} L ${FENDA.slice().reverse().map(([x, y]) => `${x + 18} ${y}`).join(' L ')} Z" fill="#1E1612"/>`;
    const lado = (sd) => `<clipPath id="${id}${sd}"><path d="M ${sd * 400} -400 L 12 -400 L ${fd} L -4 60 L ${sd * 400} 60 Z"/></clipPath>` +
      `<g transform="translate(${f1(sd * 16 * sep)} ${f1(sd < 0 ? 3 * sep : 0)}) rotate(${f1(sd * 5 * sep)} -4 0)"><g clip-path="url(#${id}${sd})">${corpo}</g>` +
      (sep > 0.01 ? `<path d="M ${fd}" fill="none" ${stk(6)}/>` : '') + `</g>`;
    s += lado(-1) + lado(1);
    if (k > 0.01 && sep < 0.02) s += `<path d="M ${fd}" fill="none" stroke="#1E1612" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${r3(k)} 1"/>`;
    // poeira saindo da fenda quando ela abre
    if (sep > 0.01) for (let i = 0; i < 6; i++) { const a = prog(sep, 0, 1); s += puff(-4 + (i - 2.5) * 30 * a, -30 - i * 30 - a * 60, 24 + a * 40, 0.75 * (1 - a), t, i, '#BFB2A0'); }
    return s;
  }
  // a luz do Lugar Santíssimo vazando por baixo do véu fechado (op 0 a 1)
  function vaza(op) {
    if (op <= 0.01) return '';
    return `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 40}" rx="820" ry="190" fill="url(#jzGlow)" opacity="${r3(0.85 * op)}"/>` +
      `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 6}" rx="640" ry="44" fill="url(#jzGlowW)" opacity="${r3(op)}"/>` +
      `<rect x="${VEU.x0}" y="${VEU.y1 - 6}" width="${VEU.x1 - VEU.x0}" height="12" fill="#FFF6DC" opacity="${r3(op)}"/>`;
  }
  // a bacia coberta com um pano (Hebreus 9:7: "nunca sem sangue"; nada vermelho na tela). Centro na borda, em (0, 0).
  function baciaCoberta() {
    return `<path d="M -95 0 Q -90 62 0 72 Q 90 62 95 0 Z" fill="url(#jzBronze)" ${stk(6)}/><path d="M -70 20 Q -40 50 10 54" fill="none" stroke="#F8E2AE" stroke-width="7" stroke-linecap="round" opacity="0.6"/>` +
      `<ellipse cx="0" cy="0" rx="100" ry="15" fill="#C8964E" ${stk(5)}/>` +
      `<path d="M -106 6 Q -102 -38 -52 -50 Q 0 -64 52 -50 Q 102 -38 106 6 Q 96 26 80 16 Q 60 32 40 18 Q 20 34 0 20 Q -20 34 -40 18 Q -60 32 -80 16 Q -96 26 -106 6 Z" fill="#F4EEE0" ${stk(5.5)}/>` +
      `<path d="M -60 -38 Q -54 -6 -62 14 M 0 -52 Q 6 -14 0 14 M 58 -40 Q 52 -8 60 12" fill="none" stroke="#CFC6B4" stroke-width="5" stroke-linecap="round"/>`;
  }
  // o sumo sacerdote com a bacia coberta nas duas mãos (camadas na ordem certa: corpo, bacia, braços)
  function sumo(t, o) {
    const L = fig({ s: 0.95, c: SUMO, t, ...o, armL: { to: [-98, -206], hand: 'mitt' }, armR: { to: [98, -206], hand: 'mitt' } });
    const s = o.s || 0.95, lean = o.lean || 0, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk), bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13);
    const bacia = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean + (wk == null ? 0 : sw * 4.5))}) scale(${r3(s)})"><g transform="translate(0 ${f1(bob - 214)}) scale(0.86)">${baciaCoberta()}</g></g>`;
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + L.cabeca + bacia + L.bracoL + L.bracoR;
  }
  // gente diante do véu, vista de costas (silhuetas); luz = o contorno claro (0 a 1); passo = 0 a 1 (o do meio avança)
  const GENTE = [{ x: 500, y: 1100, s: 1.86 }, { x: 800, y: 1076, s: 1.7 }, { x: 1110, y: 1092, s: 1.8 }, { x: 1420, y: 1104, s: 1.9 }];
  function genteDeCostas(t, luz, passo = 0) {
    let s = '';
    GENTE.forEach((g, i) => {
      const av = i === 1 ? passo : 0, y = g.y - 46 * av, sc = g.s * (1 - 0.05 * av), bob = i === 1 ? -Math.abs(Math.sin(passo * PI * 2)) * 10 * (passo < 1 ? 1 : 0) : 0;
      const c = i % 2 ? MULHER_J(i) : POVO(i), cor = mix('#C9B48E', '#FFF1CF', luz);
      s += OP(0.7 + 0.3 * luz, figP(g.x - 4, y - 4, sc, c, t, { sil: cor, bob }) + figP(g.x + 4, y - 4, sc, c, t, { sil: cor, bob }));
      s += figP(g.x, y, sc, c, t, { sil: '#150E10', bob });
    });
    return s;
  }
  // o caminho de luz no chão, do véu aberto até a câmera (Hebreus 10:20)
  function caminhoLuz(op) {
    if (op <= 0.01) return '';
    const id = 'sf11c' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1CF" stop-opacity="0.95"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></linearGradient>` +
      `<path d="M ${VEU.cx - 150} ${VEU.y1} L ${VEU.cx + 150} ${VEU.y1} L ${VEU.cx + 700} 1500 L ${VEU.cx - 700} 1500 Z" fill="url(#${id})" opacity="${r3(op)}"/>` +
      `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 20}" rx="520" ry="90" fill="url(#jzGlowW)" opacity="${r3(0.8 * op)}"/>`;
  }

  // ---------------------------------------------------------------- 98. "he spoke in a loud voice": o vento sobe
  function scVento(t) {
    const p = E.inOut(prog(t, T_HE, at(99) + 0.2)), v = lerp(0.2, 0.9, p);
    const g = golgota(t, { d: 0.66, vento: v, jesus: { cabeca: lerp(0.45, 0.12, p) } });
    return out(PL_DEFS + olhar(g.ceu + vento(t, v) + atras(0.6) + g.chao + g.cruzes, 960, lerp(560, 380, p), lerp(0.98, 1.4, p)), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 99. "Father, into Your hands I commit My Spirit."
  function scBrado(t) {
    const g = golgota(t, { d: 0.64, vento: 1, ladroes: false, jesus: { cabeca: 0.04, boca: bocaDe(t, 99) } });
    const z = lerp(1.9, 2.35, EZ.snap(prog(t, T_PAI - 0.06, T_PAI + 0.25))) + 0.08 * E.inOut(prog(t, T_PAI + 0.25, at(100)));
    const [a, b] = tremor(t, T_PAI, 12, 0.5), fala = bocaDe(t, 99) * 2.5;
    return out(PL_DEFS + olhar(g.ceu + vento(t, 1) + atras(1.2) + g.chao + g.jesus, 960, lerp(330, 300, prog(t, at(99), at(100))), z, a + Math.sin(t * 61) * fala, b + Math.cos(t * 53) * fala), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 100. "...he breathed his last." A cabeça cai
  function scExpira(t) {
    const cai = E.inOut(prog(t, T_EXP - 0.1, T_LAST + 0.7)), v = lerp(0.8, 0, E.inOut(prog(t, at(100), T_EXP + 0.2)));
    const g = golgota(t, { d: 0.66, vento: v, jesus: { cabeca: lerp(0.08, 1, cai), respira: 1 - cai } });
    const p = E.inOut(prog(t, at(100), at(101)));
    return out(PL_DEFS + olhar(g.ceu + vento(t, v) + atras(1 - 0.6 * cai) + g.chao + g.cruzes, 960, lerp(380, 430, p), lerp(1.62, 1.3, p)), { vig: 1.4 + 0.2 * cai });
  }

  // ---------------------------------------------------------------- 101. o véu do templo, inteiro, e o rasgo
  function scVeu(t) {
    const p = E.inOut(prog(t, at(101), T_VEU2)), tr = 0.25 * prog(t, T_VEU2 - 0.6, T_VEU2);
    const [a, b] = sacode(t, 3 * tr);
    return out(olhar(veu(t, { treme: tr }).tudo, 960, lerp(480, 440, p), lerp(0.94, 1.08, p), a, b), { vig: 1.35 });
  }
  function scRasgo(t) {
    const r = E.inOut(prog(t, T_RASGA, T_FUNDO)), ab = E.out(prog(t, T_FUNDO - 0.3, at(102) + 0.3)) * 0.75;
    const tr = 0.6 + 0.4 * prog(t, T_FUNDO - 0.4, T_FUNDO);
    const yr = VEU.y0 + r * (VEU.y1 - VEU.y0), volta = EZ.snap(prog(t, T_FUNDO, T_FUNDO + 0.55));
    const cy = lerp(clamp(yr - 40, 150, 760), 450, volta), z = lerp(1.95, 1.0, volta);
    const [a, b] = sacode(t, 4 + 6 * prog(t, T_FUNDO - 0.4, at(102)));
    return out(olhar(veu(t, { rasgo: r, abre: ab, treme: tr }).tudo, 960, cy, z, a, b), { vig: 1.35 });
  }
  // ---------------------------------------------------------------- 102. a terra tremeu; as rochas se partiram
  function scTerra(t) {
    const g = golgota(t, { d: 0.6, vento: 0.3, jesus: { cabeca: 1, respira: 0 } });
    const [a, b] = sacode(t, 16);
    let po = '';
    [[330, 900], [960, 905], [1590, 900], [-200, 960], [2100, 960], [640, 990], [1300, 990]].forEach(([x, y], i) => { const u = ((t * 0.9 + i * 0.37) % 1); po += puff(x + (i % 2 ? 1 : -1) * u * 60, y - u * 90, 34 + u * 70, 0.7 * (1 - u), t, i, '#9A8E7E'); });
    const p = E.inOut(prog(t, at(102), T_PEDRAS));
    return out(PL_DEFS + olhar(g.ceu + g.chao + g.cruzes + escurece(po, 0.3), 960, lerp(500, 470, p), lerp(0.98, 1.1, p), a, b), { vig: 1.4 });
  }
  function scRocha(t) {
    const g = golgota(t, { d: 0.6, jesus: { cabeca: 1, respira: 0 } });
    const k = prog(t, T_RACHA - 0.22, T_RACHA), sep = EZ.snap(prog(t, T_RACHA, T_RACHA + 0.4));
    const [a, b] = sacode(t, 7 * (1 - 0.6 * prog(t, T_RACHA + 0.4, at(103))));
    const [c, d] = tremor(t, T_RACHA, 18, 0.4);
    const s = g.ceu + g.chao + g.cruzes + escurece(G(1250, 1050, 1.15, rocha(k, sep, t)), 0.3);
    const z = lerp(1.9, 2.05, prog(t, T_PEDRAS, T_RACHA)) + 0.18 * EZ.snap(prog(t, T_RACHA, T_RACHA + 0.25));
    return out(PL_DEFS + olhar(s, 1250, lerp(880, 900, prog(t, T_PEDRAS, at(103))), z, a + c, b + d), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- 103 a 105. a explicação: o véu, o Lugar Santíssimo
  function scDetalhe(t) {
    const p = E.inOut(prog(t, at(103), at(104)));
    return out(olhar(veu(t, {}).tudo + vaza(0.25), lerp(930, 960, p), lerp(520, 470, p), lerp(0.88, 1.04, p)), { vig: 1.35 });
  }
  function scSantissimo(t) {
    const p = E.inOut(prog(t, at(104), at(105))), luz = 0.3 + 0.7 * E.inOut(prog(t, T_SANTO - 0.2, T_SANTO + 0.6));
    return out(olhar(veu(t, {}).tudo + vaza(luz), lerp(740, 960, p), lerp(880, 860, p), lerp(1.45, 1.58, p)), { vig: 1.4 });
  }
  // o sumo sacerdote anda sozinho até o véu (Hebreus 9:7) e para diante dele
  const SX = (t) => lerp(470, 880, E.inOut(prog(t, at(105) + 0.1, T_ONCE + 0.1)));
  function scSumo(t) {
    const anda = t < T_ONCE + 0.05, x = SX(t), olhaCima = E.inOut(prog(t, T_ONCE, T_ONCE + 0.5));
    let s = veu(t, {}).tudo + vaza(0.75);
    s += brilho(960, 1000, 700, 0.2, 'jzGlowW');
    s += sumo(t, { x, y: 1000, walk: anda ? (t - at(105)) * 7.5 : null, bob: anda ? 0 : Math.sin(t * 1.6) * 2,
      face: { look: [lerp(0.7, 0.25, olhaCima), lerp(-0.1, -0.75, olhaCima)], lid: 0.2, blink: piscar(t, 1.3), curve: -0.1, brow: [[-0.05, 0.15], [-0.05, 0.15]] } });
    const p = E.inOut(prog(t, at(105), T_AND));
    return out(olhar(s, lerp(640, 920, p), lerp(650, 620, p), lerp(1.22, 1.34, p)), { vig: 1.35 });
  }
  function scBacia(t) {
    const x = SX(t);
    let s = veu(t, {}).tudo + vaza(0.75) + brilho(x, 760, 520, 0.22, 'jzGlowW');
    s += sumo(t, { x, y: 1000, bob: Math.sin(t * 1.6) * 2, face: { look: [0.2, 0.6], lid: 0.45, blink: piscar(t, 0.3), curve: -0.15, brow: [[-0.05, 0.1], [-0.05, 0.1]] } });
    const p = E.inOut(prog(t, T_AND, at(106)));
    return out(olhar(s, x + 10, lerp(730, 760, p), lerp(2.0, 2.25, p)), { vig: 1.5 });
  }

  // ---------------------------------------------------------------- 106 e 107. "past this point, you don't go"; o rasgo
  function scDiante(t) {
    const passo = E.inOut(prog(t, T_PAST - 0.05, T_POINT + 0.1));
    const z = lerp(0.86, 0.9, prog(t, at(106), T_DONT)) + 0.07 * E.inOut(prog(t, T_DONT - 0.1, at(107)));
    return out(olhar(veu(t, {}).tudo + vaza(0.55) + genteDeCostas(t, 0.15, passo), 960, lerp(530, 500, prog(t, at(106), at(107))), z), { vig: 1.4 });
  }
  function scRasgoGente(t) {
    const r = E.inOut(prog(t, T_RASGA2, T_FUNDO2)), ab = E.out(prog(t, T_FUNDO2 - 0.2, at(108))) * 0.9, luz = E.out(prog(t, T_RASGA2 + 0.2, T_FUNDO2 + 0.4));
    const [a, b] = tremor(t, T_FUNDO2, 10, 0.4);
    const s = veu(t, { rasgo: r, abre: ab, treme: 0.3 * (1 - prog(t, T_FUNDO2, at(108))) }).tudo + caminhoLuz(0.7 * luz) + genteDeCostas(t, luz, 1);
    const z = 0.97 + 0.04 * prog(t, at(107), T_RASGA2) - 0.06 * EZ.snap(prog(t, T_FUNDO2, T_FUNDO2 + 0.3));
    return out(olhar(s, 960, lerp(500, 480, prog(t, at(107), at(108))), z, a, b), { vig: 1.4 - 0.3 * luz });
  }

  // ---------------------------------------------------------------- 109. o caminho aberto (Hebreus 10:20)
  function scCaminho(t) {
    const p = E.inOut(prog(t, T_THROUGH, at(110)));
    const s = veu(t, { rasgo: 1, abre: 1, luz: 1 }).tudo + caminhoLuz(0.9);
    return out(olhar(s, 960, lerp(880, 820, p), lerp(1.05, 1.2, p)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 110 a 112. o centurião (Marcos 15:39)
  const CP = { x: 1230, y: 1130, s: 1.0 };
  function centuriao(t, f) {
    return fig({ ...CP, c: CENTURIAO, t, bob: Math.sin(t * 1.3) * 2, tilt: f.tilt || -4, hx: -4, cloakWind: 0.15,
      face: { blink: f.wide > 0.4 ? 0 : piscar(t, 0.9), ...f }, armL: { to: [-104, -132], hand: 'fist' }, armR: { to: [108, -128], hand: 'mitt' } }).tudo;
  }
  function golCent(t, d, blur) {
    const g = golgota(t, { d, vento: 0.1, jesus: { cabeca: 1, respira: 0 } });
    const fundo = g.ceu + atras(0.7) + g.chao + g.cruzes;
    return blur ? `<g filter="url(#jzBlur3)">${fundo}</g>` : fundo;
  }
  const rostoCent = (t, espanto, fala = 0) => ({ look: [-0.55, -0.85], wide: 0.15 + 0.4 * espanto, open: fala, curve: -0.25, mw: 24,
    brow: [[-0.25 - 0.4 * espanto, 0.3 + 0.4 * espanto], [-0.25 - 0.4 * espanto, 0.3 + 0.4 * espanto]] });
  function scCenturiao(t) {
    const p = E.inOut(prog(t, at(110), T_SAW));
    const s = golCent(t, 0.5, false) + escurece(centuriao(t, rostoCent(t, 0)), 0.25);
    return out(PL_DEFS + olhar(s, lerp(1030, 1090, p), lerp(610, 580, p), lerp(0.98, 1.12, p)), { vig: 1.35 });
  }
  function scOlha(t) {
    const esp = E.out(prog(t, T_DIED - 0.1, T_DIED + 0.4));
    const s = golCent(t, 0.48, true) + escurece(centuriao(t, rostoCent(t, esp)), 0.22);
    const p = E.inOut(prog(t, T_SAW, at(111)));
    return out(PL_DEFS + olhar(s, lerp(1200, 1215, p), lerp(770, 750, p), lerp(2.35, 2.55, p)), { vig: 1.45 });
  }
  function scOficial(t) {
    const s = golCent(t, 0.45, true) + escurece(centuriao(t, rostoCent(t, 0.6)), 0.2);
    const p = E.inOut(prog(t, at(111), at(112)));
    return out(PL_DEFS + olhar(s, lerp(1215, 1200, p), lerp(930, 760, p), lerp(2.2, 1.95, p)), { vig: 1.4 });
  }
  function scVerdade(t) {
    const s = golCent(t, 0.42, true) + escurece(centuriao(t, { ...rostoCent(t, 0.7, bocaDe(t, 112)), tilt: -7 }), 0.18);
    const z = lerp(1.95, 2.45, EZ.snap(prog(t, T_TRULY - 0.08, T_TRULY + 0.25))) + 0.06 * prog(t, T_TRULY, K1);
    const [a, b] = tremor(t, T_TRULY, 6, 0.3);
    return out(PL_DEFS + olhar(s, 1205, lerp(760, 745, prog(t, at(112), K1)), z, a, b), { vig: 1.45 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: T_HE, f: (t) => capitulo(t, K0, 7, 'Father, into Your hands | I commit My Spirit', { aspas: true }), ref: null, cut: true },
    { a: T_HE, b: at(99), f: scVento, ref: 'Luke 23:46', cut: true },
    { a: at(99), b: at(100), f: scBrado, ref: null, cut: true },
    { a: at(100), b: at(101), f: scExpira, ref: null, cut: true },
    { a: at(101), b: T_VEU2, f: scVeu, ref: 'Matthew 27:51', cut: true },
    { a: T_VEU2, b: at(102), f: scRasgo, ref: null, cut: true },
    { a: at(102), b: T_PEDRAS, f: scTerra, ref: null, cut: true },
    { a: T_PEDRAS, b: at(103), f: scRocha, ref: null, cut: true },
    { a: at(103), b: at(104), f: scDetalhe, ref: null, cut: true },
    { a: at(104), b: at(105), f: scSantissimo, ref: 'Hebrews 9:3' },
    { a: at(105), b: T_AND, f: scSumo, ref: 'Hebrews 9:7', cut: true },
    { a: T_AND, b: at(106), f: scBacia, ref: null, cut: true },
    { a: at(106), b: at(107), f: scDiante, ref: null, cut: true },
    { a: at(107), b: at(108), f: scRasgoGente, ref: null },
    { a: at(108), b: T_THROUGH, f: (t) => cartaoVersiculo(t, at(108), 'The new and living way | opened for us through | the curtain of His body', 'HEBREWS 10:20 · BSB', { passo: PASSO_HB }), ref: null, cut: true },
    { a: T_THROUGH, b: at(110), f: scCaminho, ref: 'Hebrews 10:20', cut: true },
    { a: at(110), b: T_SAW, f: scCenturiao, ref: 'Mark 15:39', cut: true },
    { a: T_SAW, b: at(111), f: scOlha, ref: null, cut: true },
    { a: at(111), b: at(112), f: scOficial, ref: null, cut: true },
    { a: at(112), b: K1, f: scVerdade, ref: null, cut: true },
  ];
  const som = [
    [K0 + 0.3, 'tambor', 0.5],
    [T_HE, 'rajada', 0.45, at(100) + 0.8 - T_HE], [T_PAI, 'golpe', 0.3],
    [T_RASGA, 'rasgo', 0.85, T_FUNDO - T_RASGA + 0.35], [T_FUNDO - 0.2, 'terremoto', 0.75, at(103) - T_FUNDO + 0.1],
    [T_RACHA, 'pedras', 0.6], [T_RACHA + 0.02, 'baque', 0.45],
    [at(105) + 0.15, 'passos_b', 0.26], [T_AND + 0.1, 'pano', 0.2],
    [T_PAST, 'passos_b', 0.2],
    [T_RASGA2, 'rasgo', 0.75, T_FUNDO2 - T_RASGA2 + 0.3], [T_FUNDO2 + 0.05, 'ceu_abre', 0.35],
    [at(108) + 0.35, 'tambor', 0.42], ...[5, 9, 13].map((k) => [at(108) + 0.35 + k * PASSO_HB, 'baque', 0.16]),
    [T_THROUGH, 'brisa', 0.25, at(110) - T_THROUGH],
    [at(110), 'vento_a', 0.14, at(112) - at(110)], [T_TRULY, 'coracao', 0.4],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 12
// Bloco 12: o fechamento (frases 113 a 126; Lucas 23:46; Marcos 15:38). De LIMITES[11] (at(113)) a LIMITES[12]
// (AUDIO_END + 0,2); a tela final do app vem depois, sozinha, pelo montar.cjs.
// Planos: as sete medalhas numa fila, vazias em "Seven sentences"; cada uma acende na sua frase, com uma palavra curta
// embaixo (FORGIVE, TODAY, MOTHER, WHY, THIRST, FINISHED, HANDS), a câmera indo de uma para a outra; na 7ª, a câmera
// afasta e mostra as sete acesas; gente parada diante do véu fechado (ninguém entra por mérito); o véu rasga de cima a
// baixo e abre, e a luz bate na gente; "The way is open": a luz forte e um deles anda para a abertura; a câmera atravessa
// a abertura até a luz; as três cruzes de longe, no entardecer, calmas; hoje: a pessoa no sofá tira o celular; o
// celular de perto, com o PregaAI montando o plano de leitura (termina em LIMITES[12]).
const BLOCO_12 = (() => {
  const K0 = LIMITES[11], K1 = LIMITES[12];
  // ---------------------------------------------------------------- tempos
  // cada medalha acende na primeira palavra da sua frase (114 a 120; a 7ª em "spirit")
  const T_ACENDE = [pw(114, 'forgiveness'), pw(115, 'promise'), pw(116, 'care'), pw(117, 'cry'), pw(118, 'thirst'), pw(119, 'it'), pw(120, 'spirit')];
  const T_VOLTA = pw(120, 'fathers') - 0.1;
  const T_PASSO = pw(121, 'someone'), T_PARA = pw(121, 'deserved');
  const T_RASGA = pw(122, 'torn'), T_FUNDO = pw(122, 'moment') + 0.12, T_MORREU = pw(122, 'jesus');
  const T_OPEN = pw(123, 'open');
  const T_TELA = pw(126, 'pregaai') - 0.25;

  // ---------------------------------------------------------------- as sete medalhas
  const MX = (n) => 960 + (n - 4) * 260, MY = 420, MS = 0.62;
  const ROTULO = ['FORGIVE', 'TODAY', 'MOTHER', 'WHY', 'THIRST', 'FINISHED', 'HANDS'];
  function medalhas(t) {
    let s = `<rect x="-900" y="-600" width="3720" height="2300" fill="#1E1418"/>` + brilho(960, MY, 1100, 0.2 + 0.04 * Math.sin(t * 2)) + ciscos(t, -600, -400, 3100, 1800, 46, 113, '#F6D9A0');
    for (let n = 1; n <= 7; n++) {
      const x = MX(n), tl = T_ACENDE[n - 1], ap = EZ.over(prog(t, K0 + 0.1 + (n - 1) * 0.07, K0 + 0.4 + (n - 1) * 0.07));
      if (t < tl - 0.02) {
        // o lugar vazio: entra em "Seven sentences" e respira
        const r = 84 * ap * (1 + 0.04 * Math.sin(t * 4 + n));
        if (ap > 0.01) s += `<circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.22"/><circle cx="${x}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.55"/>`;
        continue;
      }
      const k = lerp(1.6, 1, EZ.snap(prog(t, tl - 0.02, tl + 0.16))), anel = prog(t, tl, tl + 0.55);
      const ativa = n === 7 ? 1 - prog(t, T_VOLTA, T_VOLTA + 0.8) : 1 - prog(t, T_ACENDE[n] - 0.3, T_ACENDE[n]);
      s += brilho(x, MY, 300, 0.45 * ativa);
      if (anel > 0 && anel < 1) s += `<circle cx="${x}" cy="${MY}" r="${f1(90 + 90 * E.out(anel))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(8 * (1 - anel))}" opacity="${r3(1 - anel)}"/>`;
      s += seloN(x, MY, MS * k, n);
      // a palavra embaixo (Gasoek One), cabendo no espaço da medalha
      const op = E.out(prog(t, tl + 0.05, tl + 0.35)), txt = ROTULO[n - 1], fs = 40, w = measure(txt, `${fs}px "Gasoek One"`);
      const aj = w > 228 ? ` textLength="228" lengthAdjust="spacingAndGlyphs"` : '';
      s += `<text x="${x}" y="${f1(MY + 160 + (1 - op) * 14)}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}"${aj} fill="#FFF6E8" stroke="#1E1418" stroke-width="8" paint-order="stroke" opacity="${r3(op)}">${txt}</text>`;
    }
    return s;
  }
  // a câmera: geral em "Seven sentences"; em cada frase, um empurrão rápido para a medalha da vez; no fim, volta a geral
  function camMedalhas(t) {
    let cx = 960, z = lerp(0.96, 1.02, prog(t, K0, at(114)));
    for (let n = 1; n <= 7; n++) {
      const ta = n === 1 ? at(114) : T_ACENDE[n - 1] - 0.3, k = EZ.snap(prog(t, ta, ta + 0.32));
      if (k <= 0) break;
      const alvo = clamp(MX(n), 560, 1360) + 30 * prog(t, ta, ta + 3);
      cx = lerp(cx, alvo, k); z = lerp(z, 1.55, k);
    }
    const volta = E.inOut(prog(t, T_VOLTA, T_VOLTA + 0.9));
    cx = lerp(cx, 960, volta); z = lerp(z, 1.0, volta) + 0.03 * prog(t, T_VOLTA + 0.9, at(121));
    const [a, b] = T_ACENDE.reduce((acc, tl) => { const [x, y] = tremor(t, tl, 6, 0.22); return [acc[0] + x, acc[1] + y]; }, [0, 0]);
    return [cx, lerp(MY + 40, MY + 50, volta), z, a, b];
  }
  function scSete(t) {
    const [cx, cy, z, a, b] = camMedalhas(t);
    return out(olhar(medalhas(t), cx, cy, z, a, b), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- o véu e a gente diante dele (o mesmo do bloco 11)
  const vaza = (op) => (op <= 0.01 ? '' : `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 40}" rx="820" ry="190" fill="url(#jzGlow)" opacity="${r3(0.85 * op)}"/>` +
    `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 6}" rx="640" ry="44" fill="url(#jzGlowW)" opacity="${r3(op)}"/><rect x="${VEU.x0}" y="${VEU.y1 - 6}" width="${VEU.x1 - VEU.x0}" height="12" fill="#FFF6DC" opacity="${r3(op)}"/>`);
  function caminhoLuz(op) {
    if (op <= 0.01) return '';
    const id = 'sf12c' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1CF" stop-opacity="0.95"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></linearGradient>` +
      `<path d="M ${VEU.cx - 150} ${VEU.y1} L ${VEU.cx + 150} ${VEU.y1} L ${VEU.cx + 700} 1500 L ${VEU.cx - 700} 1500 Z" fill="url(#${id})" opacity="${r3(op)}"/>` +
      `<ellipse cx="${VEU.cx}" cy="${VEU.y1 + 20}" rx="520" ry="90" fill="url(#jzGlowW)" opacity="${r3(0.8 * op)}"/>`;
  }
  // vistos de costas (silhuetas com contorno de luz). passo: o 2º avança um pouco (0 a 1); vai: ele anda até a abertura
  const GENTE = [{ x: 420, y: 1100, s: 1.86 }, { x: 800, y: 1076, s: 1.7 }, { x: 1300, y: 1092, s: 1.8 }, { x: 1580, y: 1104, s: 1.9 }];
  function genteDeCostas(t, luz, passo = 0, vai = 0) {
    let s = '';
    const um = (g, i, y, sc, bob) => {
      const c = i % 2 ? MULHER_J(i) : POVO(i), cor = mix('#C9B48E', '#FFF1CF', luz);
      return OP(0.7 + 0.3 * luz, figP(g.x - 4, y - 4, sc, c, t, { sil: cor, bob }) + figP(g.x + 4, y - 4, sc, c, t, { sil: cor, bob })) + figP(g.x, y, sc, c, t, { sil: '#150E10', bob });
    };
    // o que anda está mais longe da câmera: desenha primeiro, atrás dos outros
    const g1 = GENTE[1], av = clamp(passo), iv = E.inOut(vai), x1 = lerp(g1.x, VEU.cx, iv), y1 = lerp(g1.y - 46 * av, 960, iv), s1 = lerp(g1.s * (1 - 0.05 * av), 0.9, iv);
    const andando = (passo > 0 && passo < 1) || (vai > 0 && vai < 1);
    s += um({ ...g1, x: x1 }, 1, y1, s1, andando ? -Math.abs(Math.sin(t * 7)) * 10 * s1 : 0);
    GENTE.forEach((g, i) => { if (i !== 1) s += um(g, i, g.y, g.s, 0); });
    return s;
  }

  // ---------------------------------------------------------------- 121. "The veil wasn't torn because someone finally deserved to go in."
  function scFechado(t) {
    const passo = E.inOut(prog(t, T_PASSO, T_PARA));
    const p = E.inOut(prog(t, at(121), at(122)));
    return out(olhar(veu(t, {}).tudo + vaza(0.55) + genteDeCostas(t, 0.15, passo), 960, lerp(430, 445, p), lerp(0.9, 0.97, p)), { vig: 1.45 });
  }
  // ---------------------------------------------------------------- 122. "It was torn the moment Jesus died." O rasgo de perto,
  // a câmera descendo junto; corte no fim do rasgo para o plano aberto: o véu abre e a luz bate na gente
  function scRasga(t) {
    const r = E.inOut(prog(t, T_RASGA, T_FUNDO)), yr = VEU.y0 + r * (VEU.y1 - VEU.y0);
    const s = veu(t, { rasgo: r, abre: 0.16 * r, treme: 0.4 }).tudo;
    return out(olhar(s, 960, clamp(yr - 40, 120, 620), lerp(1.7, 1.6, r), ...tremor(t, T_RASGA, 5, 0.25)), { vig: 1.4 });
  }
  function scAbre(t) {
    const ab = E.out(prog(t, T_FUNDO - 0.1, at(123) + 0.3)), luz = E.out(prog(t, T_FUNDO, T_MORREU + 0.4));
    const s = veu(t, { rasgo: 1, abre: ab, treme: 0.4 * (1 - luz) }).tudo + caminhoLuz(0.7 * luz) + genteDeCostas(t, luz, 1);
    return out(olhar(s, 960, 505, lerp(1.0, 0.95, E.out(prog(t, T_FUNDO, at(123)))), ...tremor(t, T_FUNDO, 8, 0.35)), { vig: 1.4 - 0.3 * luz });
  }
  // ---------------------------------------------------------------- 123. "The way is open." A luz forte; um deles anda para a abertura
  function scAberto(t) {
    const vai = prog(t, T_OPEN - 0.1, at(125) - 0.2);
    const z = lerp(0.95, 1.08, EZ.snap(prog(t, T_OPEN - 0.05, T_OPEN + 0.3))) + 0.03 * prog(t, T_OPEN, at(124));
    const s = veu(t, { rasgo: 1, abre: 1, luz: 1 }).tudo + caminhoLuz(0.95) + genteDeCostas(t, 1, 1, vai);
    return out(olhar(s, 960, 500, z, ...tremor(t, T_OPEN, 6, 0.3)), { vig: 1.0 });
  }
  // ---------------------------------------------------------------- 124. a câmera atravessa a abertura até a luz
  function scEntra(t) {
    const p = E.inOut(prog(t, at(124), at(125))), vai = prog(t, T_OPEN - 0.1, at(125) - 0.2);
    let s = veu(t, { rasgo: 1, abre: 1, luz: 1 }).tudo + caminhoLuz(0.95) + genteDeCostas(t, 1, 1, vai);
    // a câmera vai atrás de quem entra: fecha nele, de costas na abertura, e a luz toma o quadro
    const z = lerp(1.1, 2.6, p);
    const branco = `<rect width="${W}" height="${H}" fill="#FFF6E2" opacity="${r3(0.85 * E.in(prog(t, at(124) + 1.8, at(125))))}"/>`;
    return { svg: out(olhar(s, 960, lerp(500, 660, p), z), { vig: 1.0 - 0.4 * p }).svg + branco, html: '' };
  }

  // ---------------------------------------------------------------- 125. as três cruzes de longe, no entardecer (Marcos 15:42)
  function scEntardecer(t) {
    const id = 'sf12e' + (UID++), p = E.inOut(prog(t, at(125), at(126)));
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2440"/><stop offset="0.45" stop-color="#9A4E52"/><stop offset="0.75" stop-color="#E89A5E"/><stop offset="1" stop-color="#F7D29C"/></linearGradient>`;
    s += `<rect x="-900" y="-900" width="3720" height="2700" fill="url(#${id})"/>`;
    s += brilho(1460, 560, 700, 0.7) + `<circle cx="1460" cy="${f1(560 + 8 * p)}" r="74" fill="#FFE2A8"/>`;
    s += cloud(((200 + t * 8) % 2600) - 400, 160, 1.1, '#C97A6A', '#A0585A') + cloud(((1300 + t * 6) % 2600) - 400, 260, 0.8, '#D98E70', '#B0665E');
    s += monteChao(true);
    const col = '#140C10';
    s += cruzSil(690, 600, 0.5, col, { bow: 0.35 }) + cruzSil(1230, 600, 0.5, col, { bow: -0.35 }) + cruzSil(CRUZ.x, CRUZ.base, CRUZ.s, col, { placa: true });
    return out(olhar(s, 960, lerp(470, 455, p), lerp(1.12, 1.02, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 126. hoje: o celular e o app (como a pausa do bloco 7
  // de pilatos-lavou-as-maos-en: a sala, a pessoa de hoje, o celular de perto com o plano montando)
  const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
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
  function telaApp(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    const lg = E.out(prog(lt, 0, 0.4));
    g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Your plan</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }
  function scSofa(t) {
    const t0 = at(126), tira = E.inOut(prog(t, t0, t0 + 0.8));
    let s = sala(t);
    const P = { x: 1000, y: 880, s: 1.05 };
    const mao = [lerp(96, 38, tira), lerp(-120, -196, tira)];
    s += fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: [lerp(0.6, 0.15, tira), lerp(0.2, 1, tira)], lid: 0.2 * tira, curve: 0.1, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>` + `<svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8) },
      armL: { to: [-70, -200], front: true } }).tudo;
    return out(cam(s, 1000, 560, 1.12 + 0.1 * E.inOut(prog(t, t0, T_TELA))), { vig: 0.9 });
  }
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  function scTela(t) {
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaApp(t, T_TELA + 0.1));
    const z = 1 + 0.06 * E.inOut(prog(t, T_TELA, K1)) + 0.03 * EZ.snap(prog(t, T_TELA, T_TELA + 0.3));
    return out(cam(s, 960, 520, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: at(114), f: scSete, ref: null, cut: true },
    ...[114, 115, 116, 117, 118, 119].map((i) => ({ a: i === 114 ? at(114) : T_ACENDE[i - 114] - 0.3, b: T_ACENDE[i - 113] - 0.3, f: scSete, ref: null, cut: true })),
    { a: T_ACENDE[6] - 0.3, b: at(121), f: scSete, ref: null, cut: true },
    { a: at(121), b: T_RASGA - 0.3, f: scFechado, ref: 'Mark 15:38', cut: true },
    { a: T_RASGA - 0.3, b: T_FUNDO, f: scRasga, ref: null, cut: true },
    { a: T_FUNDO, b: at(123), f: scAbre, ref: null, cut: true },
    { a: at(123), b: at(124), f: scAberto, ref: null, cut: true },
    { a: at(124), b: at(125), f: scEntra, ref: null },
    { a: at(125), b: at(126), f: scEntardecer, ref: null, cut: true },
    { a: at(126), b: T_TELA, f: scSofa, ref: null, cut: true },
    { a: T_TELA, b: K1, f: scTela, ref: null, cut: true },
  ];
  const som = [
    [K0 + 0.1, 'whoosh2', 0.22],
    ...T_ACENDE.map((tl, i) => [tl, 'marca', 0.28 + 0.02 * i]),
    [T_VOLTA, 'riser', 0.2],
    [T_PASSO, 'passos_b', 0.18],
    [T_RASGA, 'rasgo', 0.75, T_FUNDO - T_RASGA + 0.3], [T_MORREU, 'ceu_abre', 0.3],
    [T_OPEN, 'ceu_abre', 0.45], [T_OPEN + 0.3, 'passos_b', 0.14],
    [at(124) + 0.2, 'riser', 0.25],
    [at(125), 'brisa', 0.22, at(126) - at(125)],
    [at(126) + 0.1, 'pano', 0.3], [at(126) + 0.7, 'toque', 0.35],
    [T_TELA, 'whoosh2', 0.28], [T_TELA + 0.12, 'notificacao', 0.32], ...[0, 1, 2, 3, 4].map((i) => [T_TELA + 0.1 + 1.1 + i * 0.35, 'toque', 0.24]),
  ];
  return { cenas, som };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas, ...BLOCO_10.cenas, ...BLOCO_11.cenas, ...BLOCO_12.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
// (função, como o tempos_som.cjs espera)
const SOM = () => [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som, ...BLOCO_10.som, ...BLOCO_11.som, ...BLOCO_12.som];
