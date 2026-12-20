// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/nomes-de-deus-en/montar.cjs`.
// ====================================================================== comum.js
// Peças comuns do longo "Quem deu um nome a Deus? Os 7 nomes" (16:9, 1920×1080), carregadas antes dos blocos de cenas
// pelo montar.cjs. Mesmo padrão do comum.js de pilatos-lavou-as-maos (de onde vêm os limites, os cartões, a memória, a
// tela final e a multidão) e de nova-jerusalem (céu, montanhas, fogo, rochedo, costas, silhueta). O boneco (fig,
// figGira), out(), kf, kf2, EZ, falar, piscar, tremor, riscos, raios, ciscos, passaros, muro, bandeira, cortina,
// lamparina, potinho estão no boneco-lib.js da raiz; cam, hills, cloud, rect, shade, rng, prog, lerp, clamp, E, f1, pop,
// flipX, measure, endCard no lib.js.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda (Anton, duas linhas) fica em y ~868 a ~1040: rosto e mão que importam
// ficam acima de y 840. Os cenários desenham de x -600 a 2520 e y -500 a 1500, para a câmera poder afastar e tremer.
// Toda cena devolve out(olhar(svg, cx, cy, zoom)) (ou out(svg)); cada peça abaixo devolve um texto svg.
// Regras do episódio:
//  - Deus nunca aparece com corpo: é voz, luz e fogo (a sarça, o raio de luz que desce, o brilho que pulsa na fala).
//  - O Anjo do Senhor é uma figura de luz, sem rosto: anjo(...). Nada de asas (o texto não fala em asas).
//  - Mãos sem dedos (o boneco já faz); braço sem quebrar (a mão não atravessa o ombro em linha reta: contorne com uma
//    chave no meio); todo plano com movimento de câmera (aproxima na fala forte, afasta para revelar, empurrão no corte);
//    uma ideia por plano, poucos elementos; sem sangue (a faca de Abraão nunca encosta em Isaque); nada na tela que a
//    Bíblia não diga; texto escrito só nos cartões (nomeCard, cartaoVersiculo, placa).
//
// ÍNDICE (assinaturas; o = objeto de opções, tudo opcional salvo dito o contrário)
//  1. limites e fala
//     LIMITES[k]                  início do bloco k + 1 (bloco k vai de LIMITES[k - 1] a LIMITES[k]; bloco k = parte k do
//                                 roteiro; PARTS[k - 1] é a 1ª frase do bloco k)
//     seg(i), fim(i), at(i)       início e fim da frase i; at(i) = seg(i) - 0,25 (o corte entra um pouco antes da fala)
//     sub(i, k)                   [início, fim] do bloco k da legenda da frase i
//     wt(i, 'palavra', d) e pw(i, 'palavra', d)   instante da palavra na frase i (pw = wt - 0,04). Palavra repetida na
//                                 frase: wtn(i, 'palavra', n) (a n-ésima vez, a partir de 1)
//     bocaDe(t, i), falaEntre(t, a, b)  abertura da boca (0 a 1) de quem fala a frase i, ou entre a e b
//     PI, mix(a, b, k), mix3([c0, c1, c2], k), suave(pontos, fechado), curva(P, fechada), tinta(cor, op)
//     olhar(svg, wx, wy, z, sx, sy)  câmera: o ponto (wx, wy) vai ao centro do quadro, com zoom z e tremor (sx, sy)
//     brilho(x, y, r, op, id)     círculo de luz ('jzGlow' quente, 'jzGlowW' branca, 'pnFogo' fogo, 'pnLuzQ' calor)
//     iris(x, y, r), PE_LEGENDA, ND_DEFS (filtros pnSil, pnRimQ, pnRimF e os degradês pnFogo, pnLuzQ, njRaio):
//     ponha ND_DEFS no começo do svg de toda cena que usa sil(), fogueira(), raiosLuz() ou anjo()
//     ganchoTxt(t, 'LINHA 1|LINHA 2', tPulso, tSai)   o texto do gancho no 1º quadro (bloco 1)
//  2. personagens (objetos de cor e roupa para fig({ x, y, s, c, t, face, armL, armR, walk, flip, ... }).tudo):
//     MOISES, MOISES_JOVEM (o pastor em Horebe tinha 80 anos: o mesmo MOISES), JACO, ABRAAO, SARA, ISAQUE (menino,
//     desenhe com s menor), HAGAR, ISMAEL (menino), GIDEAO, ARAO, HUR, JOSUE, POVO(i), GUERREIRO(i) (amalequitas e
//     midianitas: roupas escuras), JOAO (João Batista, Jo 1:29), JESUS (de longe, sem close com expressão forte),
//     SALOMAO, HOJE (a pessoa de hoje, do bloco 7 e 13)
//     anjo(x, y, s, t, o)         o Anjo do Senhor: figura alta de luz, sem rosto (pés em (x, y); s = 1: ~520 px).
//                                 o.op, o.fala (0 a 1: o brilho pulsa enquanto ele fala), o.sentado (sob a árvore, Jz 6:11)
//     luzDoCeu(t, x, o)           a voz que vem do céu (Gn 22:11, Gn 21:17): raios de luz que descem até (x, o.y) e um
//                                 brilho no alto. o.op, o.fala (0 a 1)
//     costas(o)                   o mesmo fig, visto de costas
//     sil(svg, o)                 silhueta com contorno de luz (o.rim 'pnRimQ' quente ou 'pnRimF' frio)
//  3. céu, deserto e montanhas
//     HORAS, ceu(tipo, t, o)      'dia' | 'tarde' | 'sangue' | 'noite' | 'aurora' (o.solX, o.solY, o.lua, o.luaX...)
//     montanhas(t, o)             cadeias ao longe (o.hora, o.y, o.alto, o.vales, o.seed)
//     deserto(t, o)               a cena inteira: céu, montanhas e dunas. o.hora ('dia', 'tarde', 'noite', 'aurora',
//                                 'sangue'), o.y (horizonte, 600), o.seed, o.pedras (true), o.tufos (true), o.mont (true)
//     areia(hora)                 as três cores da areia daquela hora
//     raiosLuz(t, x, y, op, abre, n, alt), centelhas(cx, base, t, n, seed, w, alt, op)
//  4. fogo, sarça, rocha e altar
//     fogueira(x, y, w, h, t, seed, o)   fogo de três camadas (o.n, o.halo, o.semHalo, o.vento, o.op)
//     sarca(x, y, s, t, o)        a sarça que pega fogo e não se queima (Êx 3:2): o arbusto verde inteiro, o fogo por cima.
//                                 o.fogo (0 a 1), o.fala (0 a 1: o fogo cresce e clareia na voz). s = 1: ~460 px de largura
//     arbusto(x, y, s, t, seed)   arbusto verde (sem fogo)
//     rochedo(x, y, s, luz)       a rocha (Jz 6:21): ~900 px de largura em s = 1, base em y
//     altar(x, y, s, t, o)        altar de pedras empilhadas (base em y; s = 1: ~420 px). o.lenha (true: lenha em cima),
//                                 o.fogo (0 a 1), o.k (0 a 1: as pedras vão subindo, uma a uma)
//  5. tenda, árvore, lagar, fonte e objetos
//     tenda(x, y, s, t, o)        a tenda de pano escuro dos patriarcas (chão em y; s = 1: ~700 px). o.luz (0 a 1: a
//                                 lamparina acesa lá dentro), o.noite (0 a 1)
//     arvore(x, y, s, t, o)       a grande árvore (Jz 6:11; Gn 21:15 "debaixo de um arbusto" é o arbusto)
//     lagar(x, y, s, t)           o tanque de prensar uvas (Jz 6:11): devolve { fundo, frente }; quem está dentro vai
//                                 entre os dois (a borda da frente cobre da cintura para baixo). Boca em y; s = 1: ~620 px
//     fonte(x, y, s, t, o)        a fonte no deserto (Gn 16:7; 21:19): poça de água limpa entre pedras, com capim.
//                                 o.k (0 a 1: aparece), o.brilho (0 a 1: a luz da revelação)
//     vasilha(x, y, s, rot, o)    a vasilha de couro com água (Gn 21:14); o.vazia (true: murcha)
//     carneiro(x, y, s, t, o)     o carneiro de chifres torcidos (Gn 22:13); o.preso (0 a 1: os chifres presos no
//                                 arbusto e ele puxando); pés em y, olhando para a direita (o.flip)
//     faca(rot), brasas(t), lenhaFeixe(rot), vara(rot)   objetos para a mão (prop do braço) ou soltos com G(x, y, s, ...)
//     templo(x, y, s, o)          o templo de Salomão, pequeno, no alto do monte (2Cr 3:1)
//     estrelasN(t, o)             o céu de estrelas que Abrão contou (Gn 15:5): só as estrelas, por cima de ceu('noite')
//  6. cartões
//     NOMES[n - 1] = { nome, ref, quem }   os sete nomes ('deus': o próprio Deus disse; 'altar' | 'lugar')
//     nomeCard(t, t0, n, o)       abre cada nome: os sete selos numa fila, "1º NOME" e o nome. Selo bate em t0 + 0,3.
//     marca(x, y, n, k, anel)     o selo dourado do nome n (k = escala; anel 0 a 1: o anel saindo)
//     cartaoVersiculo(t, t0, texto, ref, o), capitulo(...), medalha(txt, fs), seloN(x, y, s, n, op), lupa(...)
//     placa(x, y, txt, k, o)      plaquinha de pedra com uma palavra (LUGAR, ALTAR); k = escala (entra com estalo)
//  7. memória, legenda, tela final e espera: memoria(inner, t, t0, o), comLegenda(cenas), telaFinal(t, t0), aguarda(t, k)
//  8. deitado e sentado: deita(o, rot, px, py, kx, ky, extra), sentado(o)
//  9. figurante e multidão: figP(x, y, s, c, t, o), multidao(t, o); celular(x, y, s, tela, rot)
//
// SONS (lista som de cada bloco: [instante, 'nome', volume 0 a 1] ou [t, 'nome', vol, duração] para ambiente): ver SONS
//   (fogo, brasas, vento_a, brisa, passaros, ovelha, passos_terra, passos_b, agua, gole, pedras, baque, tambor, carimbo,
//   whoosh2, sino_grave, riser, ceu_abre, coracao, multidao, clamor, espada, trompa_a, pano, pergaminho, tinido_a...).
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
  if (w.includes('#')) { const [p, n] = w.split('#'); return wtn(i, p, +n, d); } // 'palavra#2' = a 2ª vez na frase (versão em inglês)
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(w);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo) return ts[k] + d;
  if (typeof console !== 'undefined') console.log(`ERRO: palavra '${w}' não está na frase ${i}`);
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

// a n-ésima vez que a palavra w aparece na frase i (n a partir de 1); sem ela, o início da frase
function wtn(i, w, n = 1, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const nn = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = nn(w);
  let c = 0;
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (nn(ws[k]) === alvo && ++c === n) return ts[k] + d;
  if (typeof console !== 'undefined') console.log(`ERRO: palavra '${w}' (${n}ª) não está na frase ${i}`);
  return s[0] + d;
}
// filtros e degradês deste episódio (os ids pn* e nj* vêm do nova-jerusalem, para as peças copiadas de lá funcionarem)
const ND_DEFS = `<defs>
  <filter id="pnSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.06  0 0 0 0 0.04  0 0 0 0 0.05  0 0 0 1 0"/></filter>
  <filter id="pnRimQ" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.66  0 0 0 0 0.32  0 0 0 1 0"/></filter>
  <filter id="pnRimF" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.58  0 0 0 0 0.64  0 0 0 0 0.8  0 0 0 1 0"/></filter>
  <radialGradient id="pnFogo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4C8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFB040" stop-opacity="0.6"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></radialGradient>
  <radialGradient id="pnLuzQ" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FF9A3C" stop-opacity="0.55"/><stop offset="1" stop-color="#FF7A20" stop-opacity="0"/></radialGradient>
  <linearGradient id="njRaio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DC" stop-opacity="0.95"/><stop offset="1" stop-color="#FFF6DC" stop-opacity="0"/></linearGradient>
  <radialGradient id="ndAnjo" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/><stop offset="0.55" stop-color="#FFF4D6" stop-opacity="0.92"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0.75"/></radialGradient>
  <linearGradient id="ndAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0E8"/><stop offset="1" stop-color="#2F7FA8"/></linearGradient>
  <linearGradient id="ndAmarga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AA27A"/><stop offset="1" stop-color="#5E6644"/></linearGradient>
</defs>`;

// Texto do gancho no 1º quadro (do Pilatos, aprovado em 2026-12-07): duas linhas em Anton no terço de cima, a de cima
// branca e a de baixo maior e dourada, com borda preta grossa, sombra dura e uma faixa escura atrás. Entra com um soco
// de escala, dá um pulso em tPulso e sai subindo em tSai (padrão: o fim da 1ª frase).
function ganchoTxt(t, txt, tPulso = -9, tSai = fim(0)) {
  const sai = prog(t, tSai + 0.05, tSai + 0.35), op = 1 - sai;
  if (op <= 0) return '';
  const [l1, l2] = txt.split('|');
  const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, tPulso - 0.05, tPulso + 0.3)));
  const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt_) =>
    `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt_}</text>`;
  return `<defs><linearGradient id="ndOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
    `<linearGradient id="ndTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
    `<rect width="${W}" height="430" fill="url(#ndTopo)" opacity="${r3(op)}"/>` +
    `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
    `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 96, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#ndOuro)', l2)}</g></g>`;
}

// ---------------------------------------------------------------------- 2. personagens
// Moisés: velho (tinha 80 anos quando foi ao faraó, Êx 7:7), barba grisalha longa, pano claro na cabeça, túnica terra.
const MOISES = { skin: '#B98256', hair: '#D9D3C8', browCol: '#8A847C', hairType: 'cloth', cloth: '#E8DFD3', band: '#7B5A3A', beard: true, beardLen: 26, robe: '#7A5A3E', sash: '#C9A45A', shoe: '#4A3222' };
const MOISES_JOVEM = MOISES;
// Jacó: cabelo cheio escuro, barba média, túnica roxa gasta.
const JACO = { skin: '#C68B59', hair: '#3A2A22', hairType: 'wild', beard: true, beardLen: 14, robe: '#6E5A7A', sash: '#B89A5A', shoe: '#4A3222' };
// Abraão (e Abrão): muito velho, barba branca longa, pano claro com faixa vinho, túnica castanha com faixa dourada.
const ABRAAO = { skin: '#C08A5C', hair: '#EDE8DE', browCol: '#BDB6AA', hairType: 'cloth', cloth: '#F1EADC', band: '#8E2F45', beard: true, beardLen: 30, robe: '#8A5A3A', sash: '#E4B750', shoe: '#4A3222' };
// Sara (e Sarai): velha, véu azul sobre o cabelo grisalho.
const SARA = { skin: '#D7A577', hair: '#CFC8BC', hairType: 'cloth', cloth: '#5A6A8E', band: '#C9A45A', robe: '#5A6A8E', sash: '#C9A45A', shoe: '#5A3A22', blush: 0.22 };
// Isaque, menino (desenhe com s ~0,7 do adulto ao lado).
const ISAQUE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#C9B48E', sash: '#7B6A52', shoe: '#5A3A22', blush: 0.3 };
// Hagar, a serva egípcia: cabelo preto longo, brincos de ouro, túnica ocre com faixa turquesa.
const HAGAR = { skin: '#8D5524', hair: '#141010', hairType: 'jez', robe: '#C98A3A', sash: '#2F7A86', shoe: '#5A3A22', earrings: true, blush: 0.2, browCol: '#141010' };
// Ismael, menino (s menor).
const ISMAEL = { skin: '#A86B3C', hair: '#141010', hairType: 'short', robe: '#D9C8A8', sash: '#C98A3A', shoe: '#5A3A22', blush: 0.3 };
// Gideão: trabalhador do campo, braço de fora, barba curta.
const GIDEAO = { skin: '#C68B59', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 10, robe: '#7E8A6A', sash: '#6E5A3A', shoe: '#4A3222', bare: true };
// Arão (irmão de Moisés) e Hur.
const ARAO = { skin: '#B98256', hair: '#9C958C', hairType: 'cloth', cloth: '#F4EEE0', band: '#2E5A9E', beard: true, beardLen: 24, robe: '#3A5A8E', sash: '#C9A45A', shoe: '#4A3222' };
const HUR = { skin: '#A86B3C', hair: '#5A4636', hairType: 'cloth', cloth: '#D8C3A0', band: '#8E2F45', beard: true, beardLen: 16, robe: '#8E4A36', sash: '#D8C3A0', shoe: '#4A3222' };
// Josué, guerreiro de Israel.
const JOSUE = { skin: '#C68B59', hair: '#2A1D16', hairType: null, helmet: true, beard: true, beardLen: 8, robe: '#6E5A3A', costume: 'guerreiro', sleeve: '#5A4A30', trim: '#C9A45A', shoe: '#4A3222' };
const PELE = ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'];
const POVO = (i) => ({ skin: PELE[(i + 5) % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22', '#9C958C'][i % 4], hairType: ['cloth', 'short', 'cloth', 'short'][i % 4], cloth: ['#E8DFD3', '#C9B48E', '#D8C3A0'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], beard: i % 3 === 0, robe: ['#A88A6A', '#7E8A6A', '#8A6A5A', '#9A7A5A', '#6E7A8A'][i % 5], sash: '#7B6A52', shoe: '#4A3222' });
// os de fora (amalequitas, midianitas): roupas escuras e vermelhas, sem capacete romano
const GUERREIRO = (i) => ({ skin: PELE[(i + 3) % 6], hair: '#1E1612', hairType: 'cloth', cloth: ['#3A2A2A', '#5A2A2A', '#2E2A3A'][i % 3], band: '#8E2F3A', beard: i % 2 === 0, beardLen: 12, robe: ['#5A2A2A', '#4A3A2A', '#6E2E2E'][i % 3], sash: '#2A1E1A', shoe: '#2A1E1A' });
// João Batista (Mateus 3:4: roupas de pelos de camelo e cinto de couro).
const JOAO = { skin: '#A86B3C', hair: '#2A1D16', hairType: 'wild', beard: true, beardLen: 20, robe: '#A0784A', sash: '#5A3A22', shoe: '#4A3222', bare: true };
// Jesus: só de longe (o mesmo visual dos outros longos), sem halo.
const JESUS = { skin: '#B97A4A', hair: '#2F2622', hairType: 'wild', beard: true, beardLen: 16, robe: '#EFE6D6', cloak: '#A8483A', sash: '#C9A45A', shoe: '#5A3A22' };
const SALOMAO = { skin: '#C68B59', hair: '#2A1D16', hairType: 'short', beard: true, beardLen: 14, robe: '#5B3F7A', costume: 'rei', trim: '#E4B750', shoe: '#4A3222' };
// a pessoa de hoje (a mesma da pausa do Pilatos e da tempestade)
const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };

// O Anjo do Senhor: figura alta de luz, sem rosto. Pés em (x, y); s = 1: ~520 px de altura. A túnica é um sino de luz
// branca e dourada, a cabeça um círculo de luz mais forte; tudo flutua de leve, com um halo grande em volta e raios
// finos girando devagar. o.op (1), o.fala (0 a 1: o halo cresce e clareia na voz), o.sentado (true: a túnica mais
// baixa e larga, como quem está sentado sob a árvore, Jz 6:11), o.braco (0 a 1: um braço de luz se estende para a
// frente, para o lado de o.lado = 1 direita ou -1 esquerda; Jz 6:21 o toque com a ponta da vara).
function anjo(x, y, s, t, o = {}) {
  const op = o.op ?? 1;
  if (op <= 0.004) return '';
  const fl = Math.sin(t * 1.4) * 8, fa = clamp(o.fala || 0), sen = o.sentado ? 1 : 0, br = clamp(o.braco || 0), ld = o.lado || 1;
  const hTopo = sen ? -360 : -470, hCab = sen ? -420 : -530;
  let g = brilho(0, hTopo + 40, 520 + 140 * fa, 0.55 + 0.3 * fa, 'jzGlowW') + brilho(0, hTopo + 140, 320, 0.45, 'jzGlow');
  // raios finos girando
  let r = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI + t * 0.15, L = 380 + 60 * Math.sin(t * 2 + i) + 120 * fa; r += `<path d="M 0 ${hTopo + 60} L ${f1(Math.cos(a - 0.03) * L)} ${f1(hTopo + 60 + Math.sin(a - 0.03) * L)} L ${f1(Math.cos(a + 0.03) * L)} ${f1(hTopo + 60 + Math.sin(a + 0.03) * L)} Z" fill="#FFF6DC" opacity="${r3(0.18 + 0.12 * fa)}"/>`; }
  g += `<g style="mix-blend-mode:screen">${r}</g>`;
  // a túnica (um sino) e os ombros
  const lx = sen ? 210 : 150, robe = `M -70 ${hTopo + 40} Q -96 ${hTopo + 40} -104 ${hTopo + 90} L ${-lx} -10 Q ${-lx + 20} 10 0 12 Q ${lx - 20} 10 ${lx} -10 L 104 ${hTopo + 90} Q 96 ${hTopo + 40} 70 ${hTopo + 40} Z`;
  g += `<path d="${robe}" fill="url(#ndAnjo)" stroke="#FFE7A8" stroke-width="8" stroke-linejoin="round"/>`;
  g += `<path d="M -40 ${hTopo + 90} Q -60 ${(hTopo) / 2} -80 -20 M 40 ${hTopo + 90} Q 58 ${(hTopo) / 2} 76 -20" fill="none" stroke="#FFE2A0" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`;
  // o braço de luz
  if (br > 0.01) { const ex = ld * lerp(90, 250, br), ey = lerp(hTopo + 230, hTopo + 160, br); g += `<path d="M ${ld * 80} ${hTopo + 80} Q ${f1(ld * 140)} ${f1(hTopo + 140)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#FFE7A8" stroke-width="44" stroke-linecap="round"/><path d="M ${ld * 80} ${hTopo + 80} Q ${f1(ld * 140)} ${f1(hTopo + 140)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#FFFBEE" stroke-width="30" stroke-linecap="round"/>` + brilho(ex, ey, 70, 0.9, 'jzGlowW'); }
  // a cabeça: luz, sem rosto
  g += brilho(0, hCab, 170 + 40 * fa, 0.9, 'jzGlowW') + `<circle cx="0" cy="${hCab}" r="64" fill="#FFFDF4" stroke="#FFE7A8" stroke-width="7"/>`;
  return OP(op, G(x, y + fl * s * 0.3, s, `<g transform="translate(0 ${f1(fl)})">${g}</g>`));
}
// A voz que vem do céu (Gn 22:11; 21:17): raios que descem do alto até a altura y do chão, num leque estreito, e um
// brilho no alto do quadro que pulsa com a fala. x: o centro; o.op (1), o.fala (0 a 1), o.y (o fim dos raios, 900).
function luzDoCeu(t, x, o = {}) {
  const op = o.op ?? 1, fa = clamp(o.fala || 0);
  if (op <= 0.004) return '';
  return OP(op, brilho(x, -120, 700 + 200 * fa, 0.6 + 0.3 * fa, 'jzGlowW') + raiosLuz(t, x, -300, 0.9 + 0.6 * fa, 0.55, 9, (o.y ?? 900) + 300));
}
// ---------------------------------------------------------------------- 3. céu e mar
// Paleta por hora do dia. mar: [perto do horizonte, meio, perto da câmera]; morro: [longe, perto]; luz: quanto o barco
// e os objetos escurecem (1 = cor cheia).
const HORAS = {
  dia: { ceu: 'dia', mar: ['#A6D2E8', '#4C8FB8', '#235A7C'], linha: '#EEF8FF', espuma: '#FFFFFF', reflexo: '#FFF6D8', morro: ['#AFC2A2', '#7F9A70'], areia: '#E8D2A6', luz: 1 },
  tarde: { ceu: 'tarde', mar: ['#F4D2A0', '#A39098', '#3E5878'], linha: '#FFEBC8', espuma: '#FFF6E6', reflexo: '#FFE0A0', morro: ['#C9A088', '#8C6A5C'], areia: '#E4BC8C', luz: 0.93 },
  noite: { ceu: 'noite', mar: ['#4A527C', '#232B4A', '#0D1124'], linha: '#A3B4D8', espuma: '#C8D2EA', reflexo: '#F3EBD2', morro: ['#302E48', '#1F1E32'], areia: '#4A4458', luz: 0.62 },
  tempestade: { ceu: null, mar: ['#4C5C60', '#26363C', '#0C161A'], linha: '#90A4A8', espuma: '#E6EEEE', reflexo: '#DDE6F0', morro: ['#27302F', '#171E1F'], areia: '#3E3E3A', luz: 0.55 },
  aurora: { ceu: 'aurora', mar: ['#F2C6A4', '#8C8EA8', '#34506C'], linha: '#FFE8CC', espuma: '#FFF4EA', reflexo: '#FFE0B0', morro: ['#8A7090', '#5C4C6A'], areia: '#D9B896', luz: 0.86 },
};

// céu: 'dia' | 'tarde' | 'sangue' | 'noite' | 'aurora' (o mesmo do me-afastei-de-deus). Para a tempestade, ceuTempestade.
function ceu(tipo, t = 0, o = {}) {
  if (tipo === 'aurora') {
    const id = 'jdAur' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3050"/><stop offset="0.55" stop-color="#C98A7A"/><stop offset="1" stop-color="#F6D3A0"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
    if (o.sol !== false && o.solY != null) { const sx = o.solX ?? 960, sy = o.solY; s += `<circle cx="${sx}" cy="${sy}" r="320" fill="url(#jzGlowW)" opacity="0.55"/><circle cx="${sx}" cy="${sy}" r="64" fill="#FFF2CC"/>`; }
    return s;
  }
  const id = { dia: 'jzSkyDay', tarde: 'jzSkyGold', sangue: 'jzSkyRed', noite: 'jzSkyNight' }[tipo] || 'jzSkyDay';
  let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
  if (tipo === 'noite') {
    const r = rng(o.seed || 7);
    for (let i = 0; i < 110; i++) { const x = -400 + r() * 2720, y = -300 + r() * (o.yMax || 700), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2 + r() * 2.2)}" fill="#F3EEDC" opacity="${r3((o.estrelas ?? 1) * (0.35 + 0.55 * k * r()))}"/>`; }
    if (o.lua !== false) { const lx = o.luaX ?? 1560, ly = o.luaY ?? 150; s += `<circle cx="${lx}" cy="${ly}" r="190" fill="url(#jzGlowW)" opacity="0.35"/><circle cx="${lx}" cy="${ly}" r="54" fill="#F3EBD2"/><circle cx="${lx + 22}" cy="${ly - 12}" r="48" fill="#22223A"/>`; }
  }
  if (tipo === 'dia' && o.nuvens !== false) s += cloud(((200 + t * 12) % 2700) - 400, 150, 1.1) + cloud(((1300 + t * 8) % 2700) - 400, 90, 0.8) + cloud(((2100 + t * 10) % 2700) - 400, 230, 0.6);
  if (tipo === 'dia' && o.solY != null) s += `<circle cx="${o.solX ?? 1500}" cy="${o.solY}" r="260" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${o.solX ?? 1500}" cy="${o.solY}" r="60" fill="#FFF8DC"/>`;
  if (tipo === 'tarde' && o.sol !== false) { const sx = o.solX ?? 1500, sy = o.solY ?? 330; s += `<circle cx="${sx}" cy="${sy}" r="360" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${sx}" cy="${sy}" r="70" fill="#FFF6D6"/>`; }
  if (tipo === 'sangue' && o.sol !== false) { const sx = o.solX ?? 1400, sy = o.solY ?? 560; s += `<circle cx="${sx}" cy="${sy}" r="420" fill="url(#jzGlow)" opacity="0.5"/><circle cx="${sx}" cy="${sy}" r="90" fill="#FFE2A0"/>`; }
  return s;
}

// Rajadas de vento: linhas curvas e finas que atravessam o quadro (o vento que se vê). o.ang: direção (graus, 0 = para a
// direita, positivo desce); o.n (8); o.sp (px/s, 1500); o.op (0.35); o.y0, o.y1 (faixa, 0 a 900); o.cor; o.seed.
function montanhas(t, o = {}) {
  const P = HORAS[o.hora || 'dia'], Y = o.y ?? 560, al = o.alto ?? 1, vales = o.vales || [460, 1460], r = rng(o.seed || 61);
  const ph = [r() * 6, r() * 6, r() * 6, r() * 6];
  const vf = (x) => vales.reduce((m, v) => Math.min(m, 0.14 + 0.86 * E.sine(clamp(Math.abs(x - v) / 190))), 1);
  const cadeia = (h, f, phk, comVale) => { let d = `M -640 ${Y + 30}`; for (let x = -640; x <= 2560; x += 20) { const n = 0.6 + 0.22 * Math.sin(x * f + ph[phk]) + 0.12 * Math.sin(x * f * 2.3 + ph[phk + 1]) + 0.06 * Math.sin(x * f * 5.1); d += ` L ${x} ${f1(Y + 4 - h * al * n * (comVale ? vf(x) : 1))}`; } return d + ` L 2560 ${Y + 30} Z`; };
  let s = `<path d="${cadeia(150, 0.0021, 0, false)}" fill="${P.morro[0]}" stroke="${shade(P.morro[0], 0.85)}" stroke-width="3"/>`;
  s += `<rect x="-640" y="${Y - 60}" width="3200" height="70" fill="${P.morro[0]}" opacity="${r3(0.35 * (o.nevoa ?? 0.5))}"/>`;
  s += `<path d="${cadeia(230, 0.0016, 2, true)}" fill="${P.morro[1]}" ${stk(5, shade(P.morro[1], 0.55))}/>`;
  // riscos de encosta (o traço de quem desenha o morro)
  for (let i = 0; i < 22; i++) { const x = -500 + r() * 2900, h = 30 + r() * 60; s += `<path d="M ${f1(x)} ${f1(Y - h * al)} q ${f1(14 + r() * 20)} ${f1(h * 0.5 * al)} ${f1(10 + r() * 30)} ${f1(h * al)}" fill="none" stroke="${shade(P.morro[1], 0.7)}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`; }
  return s;
}
// Praia de areia. o.lado: 'baixo' (faixa de areia de o.y até o pé, a água atrás), 'esq' ou 'dir' (a areia de um lado,
// com a beira d'água na diagonal: de (o.topo, o.yh) no horizonte até (o.base, 1500) no pé). o.hora; o.seed.
// A espuma da beira vai e volta devagar. Pedrinhas e conchas; tufos de capim no fundo.
// ====================================================================== 11. peças da 2ª rodada (cruz, galo, fogo, Pedro)
// curva suave (Catmull-Rom em Bézier) por uma lista de pontos; fechada ou aberta
function curva(P, fechada = true) {
  const n = P.length, g = (i) => P[fechada ? (i + n) % n : clamp(i, 0, n - 1)];
  let d = `M ${f1(P[0][0])} ${f1(P[0][1])}`;
  for (let i = 0; i < (fechada ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C ${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (fechada ? ' Z' : '');
}
// câmera com paralaxe: o fundo (céu, lua, monte, cruz) anda e aproxima menos que a frente (d = quanto o fundo acompanha)
// ---------------------------------------------------------------- o fogo
// Uma língua de fogo orgânica: base em (x, y), largura w, altura h; a borda ondula no tempo e a ponta balança.
function _chama(x, y, w, h, t, ph, sp, vento = 0) {
  const sway = (v) => (Math.sin(t * sp * 0.55 - v * 3.2 + ph) * 0.16 + Math.sin(t * sp * 1.3 - v * 5 + ph * 2) * 0.05) * w * Math.pow(v, 1.3) + vento * v * v * h * 0.25;
  const hw = (v) => (w / 2) * Math.pow(1 - Math.pow(v, 1.5), 0.9) * (1 + 0.28 * Math.sin(PI * Math.min(1, v * 1.6)));
  const wob = (v, k) => w * 0.07 * Math.sin(t * sp * 1.7 + v * 9 + ph + k) * Math.sin(PI * v);
  const L = [], R = [];
  [0, 0.18, 0.36, 0.54, 0.7, 0.84].forEach((v) => { const yy = y - v * h; L.push([x + sway(v) - hw(v) - wob(v, 0), yy]); R.unshift([x + sway(v) + hw(v) + wob(v, 2), yy]); });
  const tip = [x + sway(1), y - h];
  return curva([...L, tip, ...R, [x + w * 0.42, y + w * 0.1], [x, y + w * 0.16], [x - w * 0.42, y + w * 0.1]]);
}
// Fogueira de 3 camadas (vermelho-laranja fora, laranja, amarelo-branco no miolo), línguas que se soltam e sobem.
// Mesma assinatura da antiga: base em (x, y), largura w, altura h; o.n línguas; o.halo; o.semHalo; o.vento; o.op.
function fogueira(x, y, w, h, t, seed, o = {}) {
  const r = rng(seed), n = o.n || 5, vento = o.vento || 0;
  const L = [];
  for (let k = 0; k < n; k++) {
    const u = n === 1 ? 0.5 : k / (n - 1), mid = 1 - Math.abs(u - 0.5) * 2;
    L.push({ x: x + (u - 0.5) * w * 0.62, w: w * (0.42 + 0.2 * mid), h: h * (0.5 + 0.5 * mid) * (0.88 + 0.08 * Math.sin(t * (7 + k) + k * 2.1) + 0.05 * Math.sin(t * 17 + k)), ph: r() * 6.28, sp: 6 + r() * 4 });
  }
  const camada = (kw, kh, fill, extra = '') => L.map((c) => `<path d="${_chama(c.x, y, c.w * kw, c.h * kh, t, c.ph, c.sp, vento)}" fill="${fill}" ${extra}/>`).join('');
  let g = o.semHalo ? '' : brilho(x, y - h * 0.35, Math.max(w, h) * 1.0 * (o.halo || 1), Math.min(0.95, 0.6 * (o.halo || 1)) * (o.op ?? 1), 'pnFogo');
  g += camada(1, 1, '#A8280E', `stroke="#7A1A0A" stroke-width="${f1(Math.max(3, w * 0.03))}" stroke-linejoin="round"`) + camada(1, 1, '#E8481C');
  // línguas soltas que sobem e somem
  for (let k = 0; k < 4; k++) { const p = (t * (1.3 + k * 0.17) + k * 0.31) % 1, c = L[(k * 2 + 1) % n], sz = (1 - p) * 0.3 + 0.1; g += `<path d="${_chama(c.x + Math.sin(t * 3 + k) * w * 0.05, y - c.h * (0.62 + 0.45 * p), c.w * sz, c.h * sz * 0.8, t, c.ph + k, c.sp)}" fill="${p < 0.5 ? '#FF8A2A' : '#E8481C'}" opacity="${r3(1 - p)}"/>`; }
  g += camada(0.72, 0.74, '#FF8E2A') + camada(0.46, 0.5, '#FFC94A') + camada(0.24, 0.3, '#FFF3C8');
  return OP(o.op ?? 1, g);
}
// lenha: tora com casca, ponta clara e a brasa acesa na ponta de dentro. De (x0, y0) a (x1, y1), espessura e.
function tora(x0, y0, x1, y1, e, t, k = 0) {
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * e / 2, ny = Math.cos(a) * e / 2, b = 0.6 + 0.4 * Math.sin(t * 5 + k * 1.7);
  return `<path d="M ${f1(x0 + nx)} ${f1(y0 + ny)} L ${f1(x1 + nx)} ${f1(y1 + ny)} L ${f1(x1 - nx)} ${f1(y1 - ny)} L ${f1(x0 - nx)} ${f1(y0 - ny)} Z" fill="#5A3820" ${stk(Math.max(3, e * 0.16))}/>` +
    `<path d="M ${f1(x0 + nx * 0.4)} ${f1(y0 + ny * 0.4)} L ${f1(x1 + nx * 0.4)} ${f1(y1 + ny * 0.4)}" stroke="#7A5232" stroke-width="${f1(e * 0.18)}" stroke-linecap="round"/>` +
    `<ellipse cx="${f1(x0)}" cy="${f1(y0)}" rx="${f1(e * 0.32)}" ry="${f1(e * 0.5)}" transform="rotate(${f1((a * 180) / PI)} ${f1(x0)} ${f1(y0)})" fill="#C89058" ${stk(Math.max(2.5, e * 0.12))}/>` +
    `<circle cx="${f1(x1)}" cy="${f1(y1)}" r="${f1(e * 0.55)}" fill="#FF6A1E" opacity="${r3(0.7 * b)}"/>`;
}

// A rocha grande (Jz 6:21: o fogo saiu da rocha). Chão em (x, y); s = 1: ~900 px de largura e ~470 de altura; luz (0 a 1):
// o lado direito clareia (o fogo em cima dela).
function rochedo(x, y, s, luz = 1) {
  let g = `<path d="M -440 0 C -450 -110 -400 -250 -320 -320 C -250 -410 -130 -470 -20 -462 C 110 -470 240 -410 320 -310 C 400 -220 440 -110 450 0 Z" fill="#8A6E54" ${stk(7)}/>`;
  g += `<path d="M 40 -460 C 160 -440 270 -380 330 -300 C 400 -210 436 -110 446 -4 L 200 -4 C 230 -140 190 -330 40 -460 Z" fill="${mix('#8A6E54', '#F2C58A', luz * 0.7)}"/>`;
  g += `<path d="M -330 -300 C -250 -260 -200 -200 -180 -120 M -60 -440 C -40 -380 -70 -300 -40 -240 M 140 -360 C 170 -300 160 -240 190 -180 M -250 -90 C -200 -70 -160 -76 -120 -60" fill="none" stroke="#5A4634" stroke-width="7" stroke-linecap="round"/>`;
  g += `<path d="M -440 0 C -380 -14 -300 -10 -220 0 Z" fill="#6E5440"/>` + `<path d="M -300 -330 C -220 -400 -120 -440 -40 -440" fill="none" stroke="#C9A884" stroke-width="9" stroke-linecap="round" opacity="0.6"/>`;
  return G(x, y, s, g);
}

// Raios de luz que descem de (x, y) em leque (o.abre 0 a 1), com o brilho mudando devagar; op: força; alt: comprimento.
function raiosLuz(t, x, y, op, abre = 1, n = 9, alt = 1700) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = (i - (n - 1) / 2) * 0.16 * abre, w = 46 + 26 * Math.sin(i * 2.3), k = 0.55 + 0.45 * Math.sin(t * 0.9 + i * 1.7);
    const x1 = x + Math.sin(a) * alt, y1 = y + Math.cos(a) * alt;
    s += `<path d="M ${f1(x - w * 0.3)} ${f1(y)} L ${f1(x + w * 0.3)} ${f1(y)} L ${f1(x1 + w * 2.4)} ${f1(y1)} L ${f1(x1 - w * 2.4)} ${f1(y1)} Z" fill="url(#njRaio)" opacity="${r3(op * 0.32 * k)}"/>`;
  }
  return `<g style="mix-blend-mode:screen">${s}</g>`;
}
// Arbusto verde (Gn 21:15, o menino debaixo de um arbusto): bolas de folhas que balançam. Chão em (x, y); s = 1: ~560 px.
function arbusto(x, y, s, t, seed = 1) {
  const r = rng(seed), bal = Math.sin(t * 1.2 + seed) * 4;
  const B = [[-200, -90, 120], [-70, -160, 150], [90, -150, 140], [210, -80, 110], [0, -60, 130]];
  let g = '';
  B.forEach(([bx, by, br]) => (g += `<circle cx="${bx}" cy="${by + 9}" r="${br + 6}" fill="${OL}"/>`));
  B.forEach(([bx, by, br], i) => (g += `<circle cx="${bx + (i % 2 ? bal : -bal)}" cy="${by}" r="${br}" fill="${['#4E7E3C', '#5A8C44', '#4A7638', '#568A42', '#5E9248'][i]}"/>`));
  for (let i = 0; i < 16; i++) g += `<path d="M ${f1((r() - 0.5) * 420)} ${f1(-40 - r() * 220)} q 12 -14 24 0" fill="none" stroke="#3A5E2C" stroke-width="4" stroke-linecap="round"/>`;
  return G(x, y, s, g);
}
// As costas da roupa (túnica comum e roupa de hoje; os outros trajes devolvem '' e ficam com a frente do fig).
function costasTorso(c) {
  if (c.costume && c.costume !== 'moderno') return '';
  const robe = c.robe, id = 'jc' + (UID++);
  let g = `<path d="${ROBE}" fill="${robe}" ${stk(6.5)}/><clipPath id="${id}"><path d="${ROBE}"/></clipPath><g clip-path="url(#${id})">`;
  if (c.costume === 'moderno' || c.moderno) {
    const jeans = c.jeans || '#2E3A52';
    g += `<path d="M -130 -150 L 130 -150 L 130 -20 L -130 -20 Z" fill="${jeans}"/><path d="M 0 -146 L 0 -24" stroke="${shade(jeans, 0.7)}" stroke-width="7"/>` +
      `<path d="M -132 -158 L 132 -158" stroke="${shade(robe, 0.72)}" stroke-width="9"/><path d="M 0 -322 L 0 -164" stroke="${shade(robe, 0.84)}" stroke-width="5"/>` +
      `<path d="M -70 -120 l 44 0 l 0 34 q -22 12 -44 0 Z M 26 -120 l 44 0 l 0 34 q -22 12 -44 0 Z" fill="none" stroke="${shade(jeans, 0.7)}" stroke-width="4"/>`;
  } else {
    g += `<path d="M -52 -150 Q -46 -100 -54 -42 M 50 -156 Q 44 -100 54 -42 M 0 -160 L 0 -42" fill="none" stroke="${shade(robe, 0.84)}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M -62 -322 Q 0 -296 62 -322" fill="none" stroke="${shade(robe, 0.84)}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M -124 -190 L 124 -190 L 124 -166 L -124 -166 Z" fill="${c.sash || '#9C8268'}" ${stk(4.5)}/>`;
  }
  g += `<rect x="-130" y="-340" width="260" height="320" fill="url(#jzShBody)"/></g>`;
  return g + `<path d="${ROBE}" fill="none" ${stk(6.5)}/>`;
}
// O boneco visto de costas (mesmas opções do fig; o.luz [lado, força]: contorno de luz na nuca). Devolve as camadas + tudo.
function costas(o) {
  const c = o.c, longo = c.hairType === 'jez', F = fig({ ...o, face: {}, c: { ...c, beard: false, hairType: longo ? null : c.hairType } });
  const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
  const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
  const hc = c.hair || '#2A1D16', luz = o.luz || [0, 0];
  let h = `<ellipse cx="-100" cy="8" rx="17" ry="25" fill="${c.skin}" ${stk(5.5)}/><ellipse cx="100" cy="8" rx="17" ry="25" fill="${c.skin}" ${stk(5.5)}/>`;
  if (c.hairType === 'cloth') h += `<path d="M -104 -20 C -118 40 -128 96 -116 138 Q 0 156 116 138 C 128 96 118 40 104 -20 A 106 106 0 0 0 -104 -20 Z" fill="${c.cloth}" ${stk(6.5)}/>`;
  if (c.mechas) h += `<circle r="100" fill="${shade(c.skin, 0.85)}" ${stk(6.5)}/>` + cabeloCostas(hc);
  else if (c.hairType !== 'cloth') h += `<circle r="100" fill="${hc}" ${stk(6.5)}/>`;
  if (c.mechas) {} else if (c.hairType !== 'cloth') h += `<path d="M -54 70 Q 0 104 54 70 Q 40 96 0 99 Q -40 96 -54 70 Z" fill="${shade(c.skin, 0.8)}"/>` +
    `<path d="M -60 -60 Q -20 -40 -30 20 M 10 -80 Q 40 -40 26 30 M 56 -50 Q 70 -10 60 40" fill="none" stroke="${shade(hc, 1.6)}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`;
  else h += `<path d="M -74 -10 Q -66 60 -80 132 M -26 -24 Q -20 60 -28 142 M 26 -24 Q 20 60 28 142 M 74 -10 Q 66 60 80 132" fill="none" stroke="${shade(c.cloth, 0.8)}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M -102 -34 C -70 -60 70 -60 102 -34" fill="none" stroke="${c.band || '#7B7471'}" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M -5 -50 Q -16 -30 -14 -12 M 5 -50 Q 16 -32 17 -16" fill="none" stroke="${c.band || '#7B7471'}" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-50" r="9" fill="${c.band || '#7B7471'}" ${stk(4)}/>`;
  // cabelo comprido: de costas ele cai por cima das costas, numa peça só com a cabeça (sem orelha nem nuca à mostra)
  // (mais estreito que os ombros, para o braço sair do ombro e não do meio das costas)
  if (longo) h = `<path d="M -92 -30 C -108 -150 108 -150 92 -30 C 88 30 72 90 64 150 Q 42 170 20 162 Q 0 176 -20 162 Q -42 170 -64 150 C -72 90 -88 30 -92 -30 Z" fill="${hc}" ${stk(6.5)}/>` +
    `<path d="M -58 10 Q -62 80 -50 140 M -22 30 Q -24 95 -18 156 M 22 30 Q 24 95 18 156 M 58 10 Q 62 80 50 140" fill="none" stroke="#4A4A5A" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M -58 -62 Q -25 -90 25 -86" fill="none" stroke="#6A6A7A" stroke-width="7" stroke-linecap="round" opacity="0.35"/>`;
  else h += `<circle r="96.5" fill="url(#jzShHead)"/>`;
  if (luz[1] > 0.01) h += `<path d="M ${f1(luz[0] * 30)} -96 A 98 98 0 0 ${luz[0] > 0 ? 1 : 0} ${f1(luz[0] * 98)} 20" fill="none" stroke="#FFB866" stroke-width="9" stroke-linecap="round" opacity="${r3(luz[1])}"/>`;
  const nuca = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})"><g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${h}</g></g></g>`;
  // as costas da roupa: sem o nó da faixa nem as dobras da frente (o fig só desenha a frente)
  const env = (inner) => `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})">${inner}</g></g>`;
  const dorso = costasTorso(c);
  if (dorso) F.corpo = env(dorso + `<ellipse cx="${f1(o.hx || 0)}" cy="-304" rx="74" ry="15" fill="#000" opacity="0.16"/>`);
  // a mão que está na frente do peito fica escondida pelo corpo
  const naFrente = (a) => a && a.to && !a.front && Math.abs(a.to[0]) < 96 && a.to[1] > -330 && a.to[1] < -40;
  const R = { ...F, cabeca: nuca };
  const bk = (a) => (a && a.back) || naFrente(a), fr = (a) => a && a.front;
  R.tudo = F.sombra + F.tras + F.pes + (bk(o.armL) ? F.bracoL : '') + (bk(o.armR) ? F.bracoR : '') + F.corpo +
    (!bk(o.armL) && !fr(o.armL) ? F.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? F.bracoR : '') + F.ombros + nuca + (fr(o.armL) ? F.bracoL : '') + (fr(o.armR) ? F.bracoR : '');
  return R;
}
// Silhueta: o desenho todo numa cor escura só, com um contorno de luz deslocado (dx, dy) do lado da luz. o.op: quanto
// é silhueta (0 = o desenho normal; 1 = só a silhueta); o.rim: 'pnRimQ' (fogo) ou 'pnRimF' (lua); o.dx, o.dy; o.rimOp.
function sil(g, o = {}) {
  const k = clamp(o.op ?? 1), dx = o.dx ?? -5, dy = o.dy ?? -3, rk = (o.rimOp ?? 1) * k;
  let s = '';
  if (rk > 0.01) s += OP(rk, `<g transform="translate(${f1(dx)} ${f1(dy)})"><g filter="url(#${o.rim || 'pnRimQ'})">${g}</g></g>`);
  if (k < 0.995) s += g;
  if (k > 0.005) s += OP(k, `<g filter="url(#pnSil)">${g}</g>`);
  return s;
}
// lua cheia com o halo
const luaCheia = (x, y, r = 58, op = 1) => OP(op, `<circle cx="${x}" cy="${y}" r="${f1(r * 4)}" fill="url(#jzGlowW)" opacity="0.32"/><circle cx="${x}" cy="${y}" r="${r}" fill="#F3EBD2"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.15}" r="${f1(r * 0.22)}" fill="#E2D6B8" opacity="0.7"/><circle cx="${x + r * 0.32}" cy="${y + r * 0.3}" r="${f1(r * 0.16)}" fill="#E2D6B8" opacity="0.6"/>`);
// línguas de fogo (da jezabel-historia): base em y, largura w, altura h
const _lingua = (x, y, w, h, lean, fill) => `<path d="M ${f1(x - w)} ${f1(y)} C ${f1(x - w)} ${f1(y - h * 0.45)} ${f1(x - w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + lean)} ${f1(y - h)} C ${f1(x + w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + w)} ${f1(y - h * 0.45)} ${f1(x + w)} ${f1(y)} Q ${f1(x)} ${f1(y + w * 0.3)} ${f1(x - w)} ${f1(y)} Z" fill="${fill}"/>`;
const centelhas = (cx, base, t, n, seed, w, alt = 600, op = 1) => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const off = r(), sp = 0.35 + r() * 0.4, sx = (r() - 0.5) * w, ph = (t * sp + off) % 1; g += `<circle cx="${f1(cx + sx + Math.sin(t * 3 + i) * 22 + ph * 60 * (r() - 0.3))}" cy="${f1(base - ph * alt)}" r="${f1(2.5 + r() * 4)}" fill="${i % 3 ? '#FFC04A' : '#FFF0B3'}" opacity="${r3((1 - ph) * op)}"/>`; } return g; };

// ---------------------------------------------------------------------- deserto
// as três cores da areia (longe, meio, perto) por hora do dia
const AREIA = {
  dia: ['#E9D3AE', '#DCC08E', '#C9A473'], tarde: ['#F0C48E', '#D9A06A', '#B8784A'], aurora: ['#E2B896', '#C99A7A', '#A8785A'],
  noite: ['#4A4458', '#3A3448', '#2A2638'], sangue: ['#C9845A', '#A8603E', '#7A4030'],
};
const areia = (hora) => AREIA[hora] || AREIA.dia;
// O deserto inteiro (céu, montanhas ao longe, três faixas de dunas, pedras e tufos secos). o.hora ('dia'), o.y
// (horizonte, 600), o.seed, o.pedras, o.tufos, o.mont (false: sem montanhas), o.solX/o.solY/o.lua (passam para o céu).
function deserto(t, o = {}) {
  const hora = o.hora || 'dia', Y = o.y ?? 600, A = areia(hora), r = rng(o.seed || 23);
  let s = ceu(hora === 'sangue' ? 'sangue' : hora, t, o);
  if (o.mont !== false) s += montanhas(t, { hora: HORAS[hora] ? hora : 'tarde', y: Y + 10, alto: o.alto ?? 0.7, seed: (o.seed || 23) + 3, vales: o.vales || [200, 1700] });
  const duna = (y0, amp, f, ph, cor, linha) => { let d = `M -700 ${y0 + 40}`; for (let x = -700; x <= 2620; x += 40) d += ` L ${x} ${f1(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + ph)) - amp * 0.25 * Math.sin(x * f * 2.7 + ph * 2))}`; return `<path d="${d} L 2620 1600 L -700 1600 Z" fill="${cor}" stroke="${linha}" stroke-width="4" stroke-linejoin="round"/>`; };
  s += duna(Y + 20, 40, 0.0024, r() * 6, A[0], shade(A[0], 0.85));
  s += duna(Y + 120, 70, 0.0017, r() * 6, A[1], shade(A[1], 0.8));
  s += duna(Y + 300, 90, 0.0012, r() * 6, A[2], shade(A[2], 0.7));
  // ondulações do vento na areia
  for (let i = 0; i < 26; i++) { const x = -500 + r() * 2900, y = Y + 160 + r() * 700, w = 60 + r() * 110; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -10 ${f1(w)} 0" fill="none" stroke="${shade(A[2], 0.82)}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`; }
  if (o.pedras !== false) for (let i = 0; i < 7; i++) { const x = -400 + r() * 2700, y = Y + 200 + r() * 600, w = 40 + r() * 70; s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x - w * 0.8)} ${f1(y - w * 0.7)} ${f1(x)} ${f1(y - w * 0.75)} Q ${f1(x + w * 0.9)} ${f1(y - w * 0.6)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(A[1], 0.8)}" ${stk(4)}/>`; }
  if (o.tufos !== false) for (let i = 0; i < 9; i++) { const x = -400 + r() * 2700, y = Y + 140 + r() * 650, k = 0.6 + r() * 0.6; let g = ''; for (let j = -3; j <= 3; j++) g += `<path d="M 0 0 Q ${j * 6} -20 ${j * 14} ${-30 - Math.abs(3 - Math.abs(j)) * 10}" fill="none" stroke="${hora === 'noite' ? '#3A3A3A' : '#8A7A4A'}" stroke-width="4" stroke-linecap="round"/>`; s += G(x, y, k, g); }
  if (hora === 'noite') s += tinta('#3A4A70', 0.25);
  return s;
}
// estrelas por cima de ceu('noite') (Gn 15:5): muitas, piscando; o.n (220), o.op (1), o.yMax (800)
function estrelasN(t, o = {}) {
  const r = rng(o.seed || 41), n = o.n || 220, op = o.op ?? 1;
  let s = '';
  for (let i = 0; i < n; i++) { const x = -500 + r() * 2900, y = -400 + r() * ((o.yMax ?? 800) + 400), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 3) + i), rr = 1.2 + r() * r() * 4.5; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="#FFF8E6" opacity="${r3(op * (0.35 + 0.65 * k))}"/>`; if (rr > 4.2) s += `<path d="M ${f1(x - rr * 3)} ${f1(y)} L ${f1(x + rr * 3)} ${f1(y)} M ${f1(x)} ${f1(y - rr * 3)} L ${f1(x)} ${f1(y + rr * 3)}" stroke="#FFF8E6" stroke-width="2" opacity="${r3(op * 0.6 * k)}"/>`; }
  return s;
}

// ---------------------------------------------------------------------- fogo, sarça e altar
// A sarça (Êx 3:2): o arbusto continua verde e inteiro; o fogo dança por cima dele sem consumir nada. (x, y): o chão no
// meio da sarça; s = 1: ~460 px de largura. o.fogo (0 a 1), o.fala (0 a 1: o fogo sobe e o brilho abre na voz).
function sarca(x, y, s, t, o = {}) {
  const fo = clamp(o.fogo ?? 1), fa = clamp(o.fala || 0);
  let g = '';
  if (fo > 0.01) g += brilho(0, -180, 520 + 160 * fa, (0.7 + 0.25 * fa) * fo, 'pnFogo');
  // galhos e o arbusto (verde: não se queima)
  g += `<path d="M -40 0 L -30 -70 M 30 0 L 22 -70 M 0 0 L 0 -90" ${stk(16)}/><path d="M -40 0 L -30 -70 M 30 0 L 22 -70 M 0 0 L 0 -90" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>`;
  const B = [[-150, -90, 70], [150, -94, 72], [-70, -150, 84], [74, -156, 82], [0, -100, 92], [-190, -40, 50], [196, -42, 50], [0, -200, 64]];
  g += B.map(([bx, by, rr]) => `<circle cx="${bx}" cy="${by + 8}" r="${rr + 7}" fill="${OL}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${bx + Math.sin(t * 2 + i) * 2}" cy="${by}" r="${rr}" fill="${['#5E7A48', '#6E8A55', '#56723F', '#668650'][i % 4]}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${bx - rr * 0.3}" cy="${by - rr * 0.35}" r="${rr * 0.35}" fill="#8AAA66" opacity="0.5"/>`).join('');
  // o fogo: línguas sobre o arbusto inteiro, e a luz quente nas folhas
  if (fo > 0.01) {
    const h = (260 + 120 * fa) * fo;
    g += `<g style="mix-blend-mode:screen">${brilho(0, -140, 300, 0.5 * fo, 'pnLuzQ')}</g>`;
    g += fogueira(-120, -110, 170 * fo, h * 0.7, t, 3, { semHalo: true, n: 3 }) + fogueira(120, -115, 170 * fo, h * 0.72, t + 0.4, 5, { semHalo: true, n: 3 });
    g += fogueira(0, -150, 260 * fo, h, t + 0.2, 7, { semHalo: true, n: 5 });
    g += centelhas(0, -300, t, 14, 9, 300, 380, fo);
  }
  return G(x, y, s, g);
}
// Altar de pedras empilhadas (Êx 17:15; Jz 6:24; Gn 22:9): três fileiras de pedras brutas. Base em (x, y); s = 1:
// ~420 px de largura e ~200 px de altura. o.k (0 a 1: as pedras sobem uma a uma, cada uma caindo no lugar), o.lenha
// (true: a lenha arrumada em cima), o.fogo (0 a 1: fogo em cima), o.luz (0 a 1: contorno quente).
function altar(x, y, s, t, o = {}) {
  const k = clamp(o.k ?? 1), r = rng(o.seed || 17);
  const P = [];
  [[-190, -44, 5], [-140, -128, 4], [-84, -206, 3]].forEach(([x0, y0, n], fi) => { const w = (2 * -x0) / n; for (let j = 0; j < n; j++) P.push([x0 + w * (j + 0.5), y0, w * 0.56, 50 - fi * 3]); });
  let g = `<ellipse cx="0" cy="6" rx="230" ry="22" fill="#000" opacity="0.2"/>`;
  P.forEach(([px, py, rw, rh], i) => {
    const tk = i / P.length, p = prog(k, tk, tk + 1.5 / P.length);
    if (p <= 0) return;
    const dy = -120 * (1 - EZ.snap(p)), cor = ['#A8977E', '#9A8A72', '#B3A288', '#8E7E68'][i % 4], rr = r();
    g += `<path d="M ${f1(px - rw)} ${f1(py + dy + rh * 0.5)} Q ${f1(px - rw * 1.08)} ${f1(py + dy - rh * 0.6)} ${f1(px - rw * 0.3)} ${f1(py + dy - rh * (0.75 + rr * 0.2))} Q ${f1(px + rw * 0.6)} ${f1(py + dy - rh * 0.85)} ${f1(px + rw * 1.05)} ${f1(py + dy - rh * 0.3)} Q ${f1(px + rw * 1.1)} ${f1(py + dy + rh * 0.5)} ${f1(px)} ${f1(py + dy + rh * 0.55)} Z" fill="${cor}" ${stk(5)}/>`;
    g += `<path d="M ${f1(px - rw * 0.6)} ${f1(py + dy - rh * 0.45)} Q ${f1(px)} ${f1(py + dy - rh * 0.7)} ${f1(px + rw * 0.5)} ${f1(py + dy - rh * 0.5)}" fill="none" stroke="#D9CBB0" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  });
  if (o.lenha && k >= 1) { [[-110, -262, 110, -268], [-90, -282, 100, -278], [-120, -272, 80, -296]].forEach(([a, b, c, d], i) => { g += tora(a, b, c, d, 22, t, i); }); }
  if ((o.fogo || 0) > 0.01) g += fogueira(0, -270, 240 * o.fogo, 300 * o.fogo, t, 13, { halo: 1.3 });
  return G(x, y, s, g);
}

// ---------------------------------------------------------------------- tenda, árvore, lagar, fonte
// A tenda dos patriarcas (Gn 18:1, 10): pano escuro de pelo de cabra, esticado em estacas, com a entrada aberta à
// frente. Chão em (x, y); s = 1: ~700 px de largura. o.luz (0 a 1: lamparina acesa dentro, a entrada brilha), o.noite.
function tenda(x, y, s, t, o = {}) {
  const luz = clamp(o.luz || 0), nt = clamp(o.noite || 0), pano = mix('#4A3A30', '#2A2230', nt), pano2 = mix('#5E4A3C', '#342A3A', nt);
  const ond = Math.sin(t * 1.3) * 4;
  let g = `<ellipse cx="0" cy="8" rx="380" ry="30" fill="#000" opacity="0.2"/>`;
  g += `<path d="M -350 0 L -300 -230 Q -150 ${-300 + ond} 0 -320 Q 150 ${-300 - ond} 300 -230 L 350 0 Z" fill="${pano}" ${stk(7)}/>`;
  for (let i = -5; i <= 5; i++) g += `<line x1="${i * 60}" y1="${-310 + Math.abs(i) * 14}" x2="${i * 66}" y2="-4" stroke="${pano2}" stroke-width="10" opacity="0.7"/>`;
  // a entrada: vão escuro (ou aceso), com a aba levantada
  g += `<path d="M -90 0 L -80 -210 Q 0 -232 80 -210 L 90 0 Z" fill="${mix('#1A120E', '#E8A050', luz * 0.85)}" ${stk(6)}/>`;
  if (luz > 0.01) g += brilho(0, -100, 260, 0.7 * luz, 'pnLuzQ');
  g += `<path d="M 80 -210 Q 150 -190 170 -120 L 100 -60 Z" fill="${pano2}" ${stk(6)}/>`;
  // estacas e cordas
  [-1, 1].forEach((sd) => { g += `<line x1="${sd * 300}" y1="-230" x2="${sd * 300}" y2="-260" ${stk(10)}/><line x1="${sd * 300}" y1="-240" x2="${sd * 440}" y2="0" stroke="${OL}" stroke-width="4"/><line x1="${sd * 440}" y1="0" x2="${sd * 440}" y2="-24" ${stk(9)}/>`; });
  return G(x, y, s, g);
}
// A grande árvore (Jz 6:11, em Ofra): tronco grosso, copa larga de bolas verdes que balançam. Pé do tronco em (x, y);
// s = 1: ~760 px de largura e ~720 de altura. o.hora para escurecer (o.noite 0 a 1).
function arvore(x, y, s, t, o = {}) {
  const nt = clamp(o.noite || 0), bal = Math.sin(t * 1.1) * 5;
  let g = `<ellipse cx="0" cy="6" rx="300" ry="26" fill="#000" opacity="0.18"/>`;
  g += `<path d="M -60 0 Q -40 -180 -70 -360 L -20 -380 Q 10 -250 20 -380 L 70 -370 Q 40 -200 60 0 Z" fill="${mix('#6B4A33', '#2E2420', nt)}" ${stk(7)}/>`;
  g += `<path d="M -30 -300 Q -120 -380 -190 -400 M 30 -320 Q 120 -400 200 -410" fill="none" ${stk(26)}/><path d="M -30 -300 Q -120 -380 -190 -400 M 30 -320 Q 120 -400 200 -410" fill="none" stroke="${mix('#6B4A33', '#2E2420', nt)}" stroke-width="16" stroke-linecap="round"/>`;
  const B = [[-250, -430, 140], [-110, -540, 170], [70, -560, 170], [240, -450, 150], [0, -420, 160], [-170, -360, 110], [180, -360, 110], [-20, -650, 120]];
  g += B.map(([bx, by, rr]) => `<circle cx="${bx}" cy="${by + 10}" r="${rr + 7}" fill="${OL}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${f1(bx + (i % 2 ? bal : -bal))}" cy="${by}" r="${rr}" fill="${mix(['#4E7E3C', '#5A8C44', '#4A7638', '#568A42'][i % 4], '#1E2A22', nt)}"/>`).join('');
  g += B.map(([bx, by, rr], i) => `<circle cx="${f1(bx - rr * 0.3 + (i % 2 ? bal : -bal))}" cy="${by - rr * 0.35}" r="${f1(rr * 0.4)}" fill="#8ABA66" opacity="${r3(0.35 * (1 - nt))}"/>`).join('');
  return G(x, y, s, g);
}
// O tanque de prensar uvas (Jz 6:11): um buraco largo cavado na rocha, com borda de pedra. Devolve { fundo, frente }:
// fundo = a parede de trás e o chão de dentro; frente = a borda da frente (cobre quem está dentro da cintura para baixo).
// Boca do tanque em y (a linha da borda); s = 1: ~620 px de largura; quem está dentro: pés em y + 60·s.
function lagar(x, y, s, t) {
  const fundo = G(x, y, s, `<ellipse cx="0" cy="0" rx="330" ry="70" fill="#7A6A56" ${stk(7)}/><ellipse cx="0" cy="8" rx="290" ry="52" fill="#3A3028"/><path d="M -290 8 Q 0 120 290 8" fill="#2A221C"/>` +
    // palha de trigo no chão de dentro
    Array.from({ length: 14 }, (_, i) => `<path d="M ${-200 + i * 30} ${40 + (i % 3) * 6} l ${12 + (i % 4) * 4} -18" stroke="#D9B85A" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`).join(''));
  const frente = G(x, y, s, `<path d="M -330 0 Q 0 150 330 0 L 340 170 Q 0 260 -340 170 Z" fill="#9A8A72" ${stk(7)}/>` +
    `<path d="M -300 40 Q 0 170 300 40" fill="none" stroke="#C2B398" stroke-width="7" stroke-linecap="round" opacity="0.7"/>` +
    [[-220, 120], [-60, 170], [120, 160], [260, 110]].map(([a, b]) => `<path d="M ${a} ${b} l 30 -6" stroke="#6E5E4A" stroke-width="5" stroke-linecap="round"/>`).join(''));
  return { fundo, frente };
}
// A fonte no deserto (Gn 16:7: "junto a uma fonte no deserto"; Gn 21:19): uma poça de água limpa entre pedras, com capim
// verde em volta. Centro da água em (x, y); s = 1: ~560 px de largura. o.k (0 a 1: a fonte aparece crescendo do chão),
// o.brilho (0 a 1: a luz que se abre sobre ela), o.amarga (true: a água turva de Mara, Êx 15:23).
function fonte(x, y, s, t, o = {}) {
  const k = clamp(o.k ?? 1), bri = clamp(o.brilho || 0);
  if (k <= 0.01) return '';
  let g = '';
  if (bri > 0.01) g += brilho(0, -40, 520, 0.7 * bri, 'jzGlowW');
  // capim
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI, px = Math.cos(a) * 300, py = Math.sin(a) * 70 - 10; g += `<path d="M ${f1(px)} ${f1(py)} q -8 -30 -16 -46 M ${f1(px)} ${f1(py)} q 4 -34 2 -54 M ${f1(px)} ${f1(py)} q 12 -28 22 -40" fill="none" stroke="#5E8A44" stroke-width="6" stroke-linecap="round"/>`; }
  g += `<ellipse cx="0" cy="0" rx="270" ry="64" fill="#7A6A56" ${stk(6)}/>`;
  g += `<ellipse cx="0" cy="4" rx="236" ry="48" fill="url(#${o.amarga ? 'ndAmarga' : 'ndAgua'})"/>`;
  // ondinhas e brilho na água
  for (let i = 0; i < 3; i++) { const p = ((t * 0.5 + i / 3) % 1); g += `<ellipse cx="0" cy="4" rx="${f1(40 + 180 * p)}" ry="${f1(10 + 36 * p)}" fill="none" stroke="#E6F6FF" stroke-width="3" opacity="${r3((1 - p) * (o.amarga ? 0.2 : 0.6))}"/>`; }
  if (!o.amarga) g += `<path d="M -120 -14 q 30 -6 60 0 M 40 -20 q 26 -5 52 0" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.5 + 0.3 * Math.sin(t * 3))}"/>`;
  // pedras na borda
  [[-260, 10, 40], [-200, 50, 34], [210, 46, 38], [266, 4, 30], [-40, 62, 30], [90, 64, 34]].forEach(([px, py, rr], i) => { g += `<ellipse cx="${px}" cy="${py}" rx="${rr}" ry="${rr * 0.62}" fill="${['#A8977E', '#9A8A72', '#B3A288'][i % 3]}" ${stk(5)}/>`; });
  return G(x, y, s * EZ.over(k), g);
}
// A vasilha de couro com água (Gn 21:14-15): um odre com gargalo amarrado. Centro em (x, y); s = 1: ~150 px.
// o.vazia (true: murcha, dobrada, sem brilho), rot em graus.
function vasilha(x, y, s, rot = 0, o = {}) {
  const v = o.vazia ? 1 : 0, sx = lerp(1, 0.8, v), sy = lerp(1, 0.55, v);
  const g = `<g transform="scale(${sx} ${sy})"><path d="M -70 -10 C -80 -70 -30 -90 0 -86 C 40 -90 84 -60 74 0 C 70 50 30 66 0 66 C -40 66 -64 40 -70 -10 Z" fill="#8A5A33" ${stk(6)}/>` +
    `<path d="M -40 -50 C -20 -64 10 -66 30 -58" fill="none" stroke="#B07A4A" stroke-width="7" stroke-linecap="round" opacity="${r3(1 - v * 0.7)}"/></g>` +
    `<path d="M -14 ${f1(-86 * sy)} L -10 ${f1(-86 * sy - 40)} L 10 ${f1(-86 * sy - 40)} L 14 ${f1(-86 * sy)} Z" fill="#7A4A2A" ${stk(5)}/><line x1="-14" y1="${f1(-86 * sy - 20)}" x2="14" y2="${f1(-86 * sy - 20)}" stroke="#D9C8A8" stroke-width="6"/>` +
    (v ? `<path d="M -40 ${f1(10 * sy)} l 20 -12 l 14 14 l 18 -10" fill="none" stroke="#5A3A22" stroke-width="4" stroke-linecap="round"/>` : '');
  return G(x, y, s, g, rot);
}
// O carneiro (Gn 22:13): corpo de lã (bolas), cabeça escura com chifres torcidos, pernas finas. Pés em (x, y), olhando
// para a direita (o.flip: esquerda); s = 1: ~300 px de comprimento. o.preso (0 a 1: a cabeça baixa puxando, os chifres
// presos no arbusto), o.anda (fase das pernas, ou null).
function carneiro(x, y, s, t, o = {}) {
  const pr = clamp(o.preso || 0), pu = pr * Math.sin(t * 7) * 6, an = o.anda;
  const perna = (px, ph) => { const a = an == null ? 0 : Math.sin(an + ph) * 16; return `<g transform="rotate(${f1(a)} ${px} -70)"><line x1="${px}" y1="-70" x2="${px}" y2="-4" ${stk(16)}/><line x1="${px}" y1="-70" x2="${px}" y2="-4" stroke="#3A2E28" stroke-width="8" stroke-linecap="round"/></g>`; };
  let g = `<ellipse cx="0" cy="0" rx="130" ry="14" fill="#000" opacity="0.18"/>` + perna(-80, 0) + perna(-50, PI) + perna(60, PI) + perna(90, 0);
  const L = [[-90, -110, 46], [-40, -130, 52], [20, -132, 52], [70, -116, 46], [-60, -86, 40], [40, -84, 42], [-110, -96, 34], [0, -100, 50]];
  g += L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b + 6}" r="${rr + 6}" fill="${OL}"/>`).join('') + L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b}" r="${rr}" fill="#F1EADC"/>`).join('') +
    L.map(([a, b, rr]) => `<path d="M ${a - rr * 0.5} ${b - rr * 0.2} q ${rr * 0.25} -${rr * 0.3} ${rr * 0.5} 0" fill="none" stroke="#C9BFA8" stroke-width="5" stroke-linecap="round"/>`).join('');
  // cabeça: baixa e puxando quando preso
  const hx = 128 + pu * 0.5, hy = -140 + 36 * pr, rot = 10 + 22 * pr;
  g += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(rot)})"><path d="M -30 -22 Q 10 -40 46 -10 Q 60 10 44 26 Q 10 40 -24 22 Z" fill="#4A3E36" ${stk(5)}/><circle cx="18" cy="-8" r="5" fill="#F1EADC"/>` +
    `<path d="M -16 -26 C -60 -60 -70 10 -30 14 C -6 16 -10 -12 -24 -8" fill="none" ${stk(20)}/><path d="M -16 -26 C -60 -60 -70 10 -30 14 C -6 16 -10 -12 -24 -8" fill="none" stroke="#C9B48E" stroke-width="11" stroke-linecap="round"/></g>`;
  return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
}
// objetos: devolvem um svg com o cabo em (0, 0) e a ponta para cima (use G(x, y, s, faca(rot)) solto no chão, ou na mão:
// armR: { to, prop: naMao(faca(), dr, k) }, que alinha o objeto com o antebraço; dr gira mais dr graus, k é a escala)
const naMao = (svg, dr = 0, k = 1) => (x, y, a) => G(x, y, k, svg, (a * 180) / PI + 90 + dr);
const faca = (rot = 0) => `<g transform="rotate(${f1(rot)})"><rect x="-8" y="-10" width="16" height="44" rx="6" fill="#5A3A22" ${stk(4)}/><path d="M -9 -10 L -6 -96 Q 0 -112 6 -96 L 9 -10 Z" fill="#D9DDE4" ${stk(4)}/><path d="M -2 -18 L 0 -94" stroke="#FFFFFF" stroke-width="3" opacity="0.7"/></g>`;
const lenhaFeixe = (rot = 0) => `<g transform="rotate(${f1(rot)})">${[-18, 0, 18].map((dy, i) => `<rect x="-110" y="${dy - 9}" width="220" height="18" rx="9" fill="${['#6B4A33', '#7A5A3A', '#5E4430'][i]}" ${stk(4)}/>`).join('')}<path d="M -40 -30 L -40 30 M 40 -30 L 40 30" stroke="#C9A06A" stroke-width="7"/></g>`;
const vara = (rot = 0) => `<g transform="rotate(${f1(rot)})"><line x1="0" y1="140" x2="0" y2="-200" ${stk(16)}/><line x1="0" y1="140" x2="0" y2="-200" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/><path d="M 0 -200 Q 0 -236 26 -236 Q 46 -232 40 -210" fill="none" ${stk(16)}/><path d="M 0 -200 Q 0 -236 26 -236 Q 46 -232 40 -210" fill="none" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/></g>`;
// o vaso de brasas que Abraão levava (Gn 22:6): pote de barro com brasas acesas e um fio de fumaça
const brasas = (t) => `<path d="M -40 -40 Q -46 10 -26 26 L 26 26 Q 46 10 40 -40 Z" fill="#B0643A" ${stk(5)}/><ellipse cx="0" cy="-40" rx="42" ry="12" fill="#3A2018" ${stk(4)}/>` +
  [[-16, -42], [4, -44], [20, -40]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="8" fill="#FF6A1E" opacity="${r3(0.6 + 0.4 * Math.sin(t * 6 + i))}"/>`).join('') +
  `<path d="M 0 -50 q -14 -30 4 -56 q 16 -24 0 -50" fill="none" stroke="#B8AFA6" stroke-width="7" stroke-linecap="round" opacity="0.35"/>`;
// O templo de Salomão, pequeno, no alto do monte (2Cr 3:1): fachada clara com o pórtico e as duas colunas. Base em
// (x, y); s = 1: ~360 px de largura. o.luz (0 a 1: brilho dourado em volta).
function templo(x, y, s, o = {}) {
  let g = (o.luz || 0) > 0.01 ? brilho(0, -150, 380, 0.5 * o.luz) : '';
  g += `<rect x="-180" y="-160" width="360" height="160" fill="#EAD9BF" ${stk(6)}/><rect x="-70" y="-290" width="140" height="290" fill="#F1E2C8" ${stk(6)}/>`;
  g += `<rect x="-36" y="-120" width="72" height="120" fill="#4A3426" ${stk(5)}/><rect x="-60" y="-140" width="16" height="140" fill="#C9A45A" ${stk(4)}/><rect x="44" y="-140" width="16" height="140" fill="#C9A45A" ${stk(4)}/>`;
  g += `<path d="M -190 -160 L 190 -160 M -80 -290 L 80 -290" ${stk(8)}/>`;
  return G(x, y, s, g);
}

// ---------------------------------------------------------------------- os sete nomes
// n, nome ('|' quebra a linha), referência, quem deu o nome (deus: Deus disse; altar; lugar; hagar: uma pessoa a Deus)
const NOMES = [null,
  { nome: 'I AM', ref: 'Exodus 3:14', quem: 'deus' },
  { nome: 'GOD|ALMIGHTY', heb: 'EL SHADDAI', ref: 'Genesis 17:1', quem: 'deus' },
  { nome: 'THE LORD|WHO HEALS YOU', heb: 'JEHOVAH RAPHA', ref: 'Exodus 15:26', quem: 'deus' },
  { nome: 'THE LORD IS|MY BANNER', heb: 'JEHOVAH NISSI', ref: 'Exodus 17:15', quem: 'altar' },
  { nome: 'THE LORD|IS PEACE', heb: 'JEHOVAH SHALOM', ref: 'Judges 6:24', quem: 'altar' },
  { nome: 'THE LORD|WILL PROVIDE', heb: 'JEHOVAH JIREH', ref: 'Genesis 22:14', quem: 'lugar' },
  { nome: 'THE GOD|WHO SEES ME', heb: 'EL ROI', ref: 'Genesis 16:13', quem: 'hagar' },
];
// Cartão de cada nome (cena inteira, devolve out()): fundo escuro e quente; em cima, as sete marcas numa fila (as de
// antes acesas, a de agora batendo com um anel, as que faltam tracejadas); no meio, "1º NOME" em dourado; embaixo, o
// nome em Gasoek One, palavra por palavra, e a referência pequena. t0: início; a marca bate em t0 + 0,3 s (som 'marca'
// em t0 + 0,3); o nome entra até t0 + 1,3 s. o.sub: linha pequena no lugar da referência (ex.: 'NOME DE UM ALTAR').
// o.heb: o instante em que o nome em hebraico é falado (ele entra grande, e a tradução fica embaixo); o.trad: o
// instante da tradução, quando ela vem depois do hebraico (o.dur: quanto dura a fala dela). o.tempos: o instante de
// cada palavra da tradução grande, para ela entrar junto com a fala (sem isso, entra de t0 + 0,45 a t0 + 1,4).
// o.ouro (true: o nome em dourado, para o 7º).
function nomeCard(t, t0, n, o = {}) {
  const N = NOMES[n], T = t - t0, [tx, ty] = tremor(t, t0 + 0.3, 9, 0.3);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1C1620"/><circle cx="960" cy="470" r="900" fill="url(#jzGlow)" opacity="${r3(0.2 + 0.05 * Math.sin(t * 2))}"/>`;
  const r = rng(51 + n);
  for (let i = 0; i < 40; i++) { const x = r() * 1920, y = r() * 1080, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + i); s += `<circle cx="${f1(x)}" cy="${f1(y - T * 12 * r())}" r="${f1(1.5 + r() * 3)}" fill="#F6D9A0" opacity="${r3(0.12 + 0.25 * k)}"/>`; }
  for (let i = 1; i <= 7; i++) {
    const x = 960 + (i - 4) * 190, y = 200;
    if (i < n) s += marca(x, y, i, 1);
    else if (i === n) { const tn = t0 + 0.3; if (t >= tn - 0.12) s += marca(x, y, i, lerp(2.3, 1.15, EZ.snap(prog(t, tn - 0.12, tn + 0.06))) * (1 + 0.04 * Math.sin(T * 4)), prog(t, tn, tn + 0.55)); else s += `<circle cx="${x}" cy="${y}" r="54" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.6"/>`; }
    else s += `<circle cx="${x}" cy="${y}" r="54" fill="#000" opacity="0.2"/><circle cx="${x}" cy="${y}" r="54" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.45"/>`;
  }
  const op = clamp(prog(T, 0.2, 0.45));
  s += `<text x="960" y="400" text-anchor="middle" font-family="Gasoek One" font-size="54" letter-spacing="7" fill="#E4B750" opacity="${r3(op)}">${['', '1ST', '2ND', '3RD', '4TH', '5TH', '6TH', '7TH'][n]} NAME</text>`;
  const linhas = N.nome.split('|'), palavras = linhas.map((l) => l.split(' ')), total = palavras.flat().length; let k = 0;
  const fs = Math.min(124, Math.floor(1500 / Math.max(...linhas.map((l) => l.length)) * 1.15));
  const cor = o.ouro ? '#FFD45C' : '#FFF6E8';
  // a tradução em duas linhas grandes (o cartão de antes): palavra por palavra a partir de T = 0,45
  const grande = () => { let g = ''; linhas.forEach((l, li) => {
    let txt = '';
    palavras[li].forEach((w) => { const a = o.tempos ? clamp(prog(t, o.tempos[k] - 0.05, o.tempos[k] + 0.12)) : clamp(prog(T, 0.45 + (k / total) * 0.8, 0.6 + (k / total) * 0.8)); k++; txt += `<tspan opacity="${r3(a)}">${w} </tspan>`; });
    g += `<text x="960" y="${560 + li * (fs + 16)}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" fill="${cor}" stroke="#1C1620" stroke-width="12" paint-order="stroke">${txt}</text>`;
  }); return g; };
  const sub = (y, a) => `<text x="960" y="${y}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="40" letter-spacing="4" fill="#E4B750" opacity="${r3(a * 0.9)}">${(o.sub || N.ref).toUpperCase()}</text>`;
  let tx2 = 0, ty2 = 0;
  if (N.heb && o.heb != null) {
    // com o nome em hebraico: ele grande e dourado, carimbado quando é falado (o.heb), e a tradução numa linha embaixo.
    // o.trad (a tradução vem depois): ela entra palavra por palavra a partir de o.trad. Sem o.trad (a tradução veio
    // antes, na fala de Deus): o cartão abre com a tradução grande, que encolhe para baixo quando o hebraico chega.
    const fsH = Math.min(168, Math.floor(1500 / N.heb.length * 1.15)), kH = prog(t, o.heb - 0.06, o.heb + 0.16);
    const uma = N.nome.replace('|', ' '), pal = uma.split(' '), fsT = Math.min(70, Math.floor(1500 / uma.length * 1.5));
    [tx2, ty2] = tremor(t, o.heb + 0.08, 7, 0.28);
    let yH = 590, aT = 1;
    if (o.trad != null) {
      const sobe = E.inOut(prog(t, o.trad - 0.3, o.trad + 0.15)); yH = lerp(650, 590, sobe);
      let txt = ''; pal.forEach((w, wi) => { const d = (o.dur || 0.9) * wi / pal.length; txt += `<tspan opacity="${r3(clamp(prog(t, o.trad + d - 0.05, o.trad + d + 0.12)))}">${w} </tspan>`; });
      s += `<text x="960" y="712" text-anchor="middle" font-family="Gasoek One" font-size="${fsT}" fill="#FFF6E8" stroke="#1C1620" stroke-width="9" paint-order="stroke">${txt}</text>`;
      aT = clamp(prog(t, o.trad + (o.dur || 0.9) + 0.1, o.trad + (o.dur || 0.9) + 0.4));
    } else {
      const troca = E.inOut(prog(t, o.heb - 0.34, o.heb - 0.04));
      if (troca < 1) s += `<g opacity="${r3(1 - troca)}" transform="translate(960 ${f1(lerp(600, 700, troca))}) scale(${r3(lerp(1, 0.56, troca))}) translate(-960 -600)">${grande()}</g>`;
      if (troca > 0) s += `<text x="960" y="712" text-anchor="middle" font-family="Gasoek One" font-size="${fsT}" fill="#FFF6E8" stroke="#1C1620" stroke-width="9" paint-order="stroke" opacity="${r3(troca)}">${uma}</text>`;
      aT = clamp(prog(t, o.heb + 0.5, o.heb + 0.8));
    }
    if (kH > 0) s += `<g transform="translate(960 ${f1(yH)}) scale(${r3(lerp(1.55, 1, EZ.snap(kH)))})" opacity="${r3(clamp(kH * 3))}"><text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="${fsH}" fill="#FFD45C" stroke="#1C1620" stroke-width="14" paint-order="stroke">${N.heb}</text></g>`;
    s += sub(796, aT);
  } else {
    s += grande();
    const fimT = o.tempos ? o.tempos[o.tempos.length - 1] + 0.3 - t0 : 1.2;
    s += sub(560 + linhas.length * (fs + 16) + 10, clamp(prog(T, fimT, fimT + 0.3)));
  }
  const z = 1 + 0.045 * prog(T, 0, 3) + 0.03 * (1 - EZ.snap(prog(T, 0.2, 0.4)));
  return out(cam(s, 960, 540, z, tx + tx2, ty + ty2), { vig: 1.3 });
}
// As sete marcas pequenas numa fila, para a recapitulação (bloco 10): acesas até n, com o rótulo de quem deu o nome
// embaixo de cada uma quando o.rotulo. (x, y): o centro da fila; k: escala; o.k (0 a 1: entram uma a uma).
function filaNomes(x, y, k, n, o = {}) {
  let s = '';
  for (let i = 1; i <= 7; i++) {
    const p = clamp(prog(o.k ?? 1, (i - 1) / 8, i / 8 + 0.05)), cx = x + (i - 4) * 190 * k;
    if (i <= n && p > 0) s += G(cx, y, EZ.over(p), marca(0, 0, i, k));
    else s += `<circle cx="${f1(cx)}" cy="${y}" r="${f1(54 * k)}" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.45"/>`;
  }
  return s;
}
// Placa de madeira com um nome escrito (o nome do altar ou do lugar): tábua presa numa estaca. (x, y): o pé da estaca;
// k (0 a 1): a placa sobe do chão; txt ('|' quebra). o.s (escala, 1).
function placa(x, y, txt, k = 1, o = {}) {
  if (k <= 0.01) return '';
  const L = txt.split('|'), w = Math.max(...L.map((l) => l.length)) * 30 + 80, h = L.length * 52 + 40;
  let g = `<rect x="-12" y="${-h - 160}" width="24" height="${h + 160}" fill="#6B4A33" ${stk(5)}/>`;
  g += `<rect x="${-w / 2}" y="${-h - 200}" width="${w}" height="${h}" rx="10" fill="#C9A06A" ${stk(6)}/><rect x="${-w / 2 + 12}" y="${-h - 188}" width="${w - 24}" height="${h - 24}" rx="6" fill="none" stroke="#8A6640" stroke-width="3"/>`;
  L.forEach((l, i) => { g += `<text x="0" y="${-h - 200 + 64 + i * 52}" text-anchor="middle" font-family="Gasoek One" font-size="42" fill="#3A2416">${l}</text>`; });
  return G(x, y + (1 - EZ.over(k)) * 60, o.s || 1, OP(clamp(k * 3), g));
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
const PRELOAD = ['assets/app-store-badge-en.svg', 'assets/google-play-badge-en.png'];
function selosLojas(lt, h = 124) {
  const bd = pop(lt, 0, 0.45), gp = pop(lt, 0.2, 0.45);
  const sc = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
  return `<div style="display:flex;align-items:center;justify-content:center;gap:26px">` +
    `<img src="assets/app-store-badge-en.svg" style="height:${h}px;width:auto;${sc(bd)}">` +
    `<img src="assets/google-play-badge-en.png" style="height:${f1(h * 1.5)}px;width:auto;margin:${f1(-0.247 * h)}px;${sc(gp)}"></div>`;
}
const LEGAL_LOJAS = 'Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.';
function telaFinal(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // nos curtos (layout foco) o cartão sai em pé: os selos um embaixo do outro, como o cartaoPlano() de stories-2027-constancia
  const vert = typeof FOCO !== 'undefined' && FOCO;
  const selos = vert ? `<div style="display:flex;flex-direction:column;align-items:center;gap:22px">` +
    `<img src="assets/app-store-badge-en.svg" style="height:150px;width:auto;opacity:${f1(clamp(pop(lt - 1.2, 0, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0, 0.45) * 100) / 100})">` +
    `<img src="assets/google-play-badge-en.png" style="height:225px;width:auto;margin:-37px;opacity:${f1(clamp(pop(lt - 1.2, 0.2, 0.45)) * 100) / 100};transform:scale(${f1(pop(lt - 1.2, 0.2, 0.45) * 100) / 100})"></div>` : selosLojas(lt - 1.2, 124);
  const html = `<div class="end" style="left:0;right:0;width:auto;top:${vert ? 360 : 210}px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:56px;font-size:72px">Your Bible reading plan, made for you</div>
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
// quadro pronto com os filtros deste episódio (ND_DEFS): use no lugar de out() em toda cena
const quadro = (svg, o = {}) => out(ND_DEFS + svg, o);


// ====================================================================== bloco 1
// Bloco 1: o gancho (parte 1 do roteiro, frases 0 a 9).
// Abre no deserto à noite, com uma luz lá longe (a fonte de Hagar, que o vídeo só explica no fim); três cenas rápidas
// (a sarça, o monte, a rocha) mostram quem NÃO deu nome a Deus; as placas mostram que alguns nomes são de um lugar ou de
// um altar; a fila de sete marcas deixa a sétima apagada; e volta para a luz no deserto.
const BLOCO_1 = (() => {
  // ------------------------------------------------------------------ a luz no deserto (frase 0 e frase 9)
  // a fonte brilhando longe, com uma mulher sentada ao lado (pequena, de costas para a câmera, sem rosto)
  const LUZ = { x: 1240, y: 760 };
  function noiteLuz(t, o = {}) {
    let s = deserto(t, { hora: 'noite', y: 640, seed: 5, lua: false, tufos: true });
    s += estrelasN(t, { n: 160, yMax: 560, op: 0.9 });
    const pul = o.pulso || 0;
    s += brilho(LUZ.x, LUZ.y - 30, 380 + 80 * pul, 0.75 + 0.2 * pul, 'jzGlowW') + brilho(LUZ.x, LUZ.y - 30, 160, 0.9, 'jzGlow');
    s += raiosLuz(t, LUZ.x, -60, 0.55 + 0.3 * pul, 0.55, 7, 900);
    s += fonte(LUZ.x, LUZ.y, 0.32, t, { brilho: 0.7 + 0.3 * pul });
    const h = costas({ x: LUZ.x - 120, y: LUZ.y + 20, s: 0.2, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, luz: [1, 0.8] });
    s += sil(h.tudo, { op: 0.75, rim: 'pnRimQ', dx: 4, dy: -2 });
    return s;
  }
  function scLuz(t) {
    const tN = pw(0, 'name'), z = lerp(1.0, 1.32, E.inOut(prog(t, 0, fim(0) + 0.3))) + 0.04 * EZ.snap(prog(t, tN - 0.1, tN + 0.2));
    const s = noiteLuz(t, { pulso: Math.sin(PI * prog(t, tN - 0.1, tN + 0.7)) });
    const r = quadro(olhar(s, lerp(1100, LUZ.x - 60, E.inOut(prog(t, 0, 3.2))), 560, z), { vig: 1.5 });
    return { svg: r.svg + ganchoTxt(t, 'WHO GAVE GOD|A NAME?', tN, fim(0)), html: '' };
  }
  function scVolta(t) {
    // frase 9: a câmera volta para a luz e se afasta devagar; em "ninguém esperava" a luz pulsa; no fim o quadro escurece
    const t0 = at(9), tE = pw(9, 'nobody'), z = lerp(1.45, 1.08, E.inOut(prog(t, t0, LIMITES[1])));
    const s = noiteLuz(t, { pulso: Math.sin(PI * prog(t, tE - 0.1, tE + 1.2)) });
    const escuro = prog(t, LIMITES[1] - 0.45, LIMITES[1]);
    return quadro(olhar(s, LUZ.x - 80, 620, z) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(Math.max(1 - prog(t, t0, t0 + 0.35), escuro) * 0.9)}"/>`, { vig: 1.5 });
  }

  // ------------------------------------------------------------------ "Não foi um rei. Nem um profeta." (frase 1)
  // fundo escuro e quente; a coroa entra em "rei" e apaga em "Nem"; o rolo entra em "profeta" e apaga no fim da frase
  const coroa = () => `<path d="M -150 40 L -170 -90 L -80 -20 L 0 -130 L 80 -20 L 170 -90 L 150 40 Z" fill="url(#jzGold)" ${stk(8)}/>` +
    `<rect x="-160" y="30" width="320" height="56" rx="14" fill="url(#jzGold)" ${stk(8)}/>` +
    [[-170, -96], [0, -138], [170, -96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#FFF3C8" ${stk(6)}/>`).join('') +
    `<circle cx="0" cy="58" r="16" fill="#8E2F45" ${stk(5)}/><circle cx="-90" cy="58" r="11" fill="#2F7A86" ${stk(4)}/><circle cx="90" cy="58" r="11" fill="#2F7A86" ${stk(4)}/>`;
  const rolo = () => `<rect x="-140" y="-120" width="280" height="240" fill="#F1E2C0" ${stk(7)}/>` +
    [-70, -30, 10, 50].map((y) => `<path d="M -100 ${y} L ${y % 20 ? 80 : 100} ${y}" stroke="#9A8460" stroke-width="7" stroke-linecap="round"/>`).join('') +
    [-1, 1].map((sd) => `<rect x="${sd * 150 - 26}" y="-150" width="52" height="300" rx="26" fill="#C9A06A" ${stk(7)}/><rect x="${sd * 150 - 12}" y="-176" width="24" height="352" rx="12" fill="#6B4A33" ${stk(6)}/>`).join('');
  function scRei(t) {
    const tR = pw(1, 'king'), tN = pw(1, 'or'), tP = pw(1, 'prophet'), tF = fim(1) + 0.15;
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 460, 900, 0.28 + 0.05 * Math.sin(t * 2));
    const obj = (x, inner, tin, tout) => {
      const k = EZ.over(prog(t, tin - 0.15, tin + 0.2)), apaga = E.inOut(prog(t, tout, tout + 0.35));
      if (k <= 0.01) return '';
      return G(x, 470 + 30 * apaga, 1.05 * k * (1 - 0.12 * apaga), OP(1 - 0.72 * apaga, `<g filter="${apaga > 0.5 ? 'url(#jzSepia)' : ''}">${brilho(0, 0, 330, 0.7 * (1 - apaga))}${inner}</g>`));
    };
    s += obj(640, coroa(), tR, tN) + obj(1280, rolo(), tP, tF);
    const z = lerp(1.02, 1.12, prog(t, at(1), seg(2)));
    return quadro(olhar(s, lerp(860, 1060, E.inOut(prog(t, at(1), seg(2)))), 520, z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ a sarça e Moisés de costas (frase 2, Êx 3:2-4)
  function scSarca(t) {
    const t0 = at(2) + 0.05, tV = pw(2, 'voice'), fala = Math.max(Math.sin(PI * prog(t, tV - 0.05, tV + 0.55)), 0.35 * Math.sin(PI * prog(t, pw(2, 'inside'), fim(2))));
    let s = deserto(t, { hora: 'tarde', y: 560, seed: 9, solX: 500, solY: 300 });
    s += sarca(1240, 790, 0.95, t, { fogo: EZ.over(prog(t, t0, t0 + 0.45)), fala });
    const m = costas({ x: 620, y: 1010, s: 0.92, c: MOISES, t, bob: Math.sin(t * 1.4) * 2, lean: -2 + 3 * fala, luz: [1, 0.7 + 0.3 * fala],
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-80, -150] } });
    s += m.tudo;
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, fim(2) + 0.3))) + 0.04 * EZ.snap(prog(t, tV - 0.1, tV + 0.15));
    return quadro(olhar(s, lerp(860, 1020, prog(t, t0, fim(2))), 520, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ Abraão subindo o monte com a faca (frase 3, Gn 22:6)
  function scMonte(t) {
    const t0 = at(3), tF = pw(3, 'knife'), p = prog(t, t0, fim(3) + 0.3);
    let s = ceu('aurora', t, { solX: 1500, solY: 520 }) + montanhas(t, { hora: 'aurora', y: 640, alto: 0.6, seed: 12 });
    // a encosta: sobe da esquerda para a direita
    s += `<path d="M -600 1200 L -600 900 Q 400 760 1300 520 Q 1600 450 2600 420 L 2600 1200 Z" fill="#6E5A64" ${stk(7)}/>`;
    s += `<path d="M -600 940 Q 400 800 1300 560 Q 1600 490 2600 460" fill="none" stroke="#9A8090" stroke-width="10" opacity="0.6"/>`;
    const x = lerp(520, 980, p), y = 828 - (x - 520) * 0.42, ergue = EZ.over(prog(t, tF - 0.25, tF + 0.2));
    const a = fig({ x, y, s: 0.8, c: ABRAAO, t, walk: t * 5.2, lean: -6, flip: false,
      armR: { to: lerp2([96, -150], [130, -200], ergue), hand: 'fist', prop: naMao(faca(), -100 + 40 * ergue, 1.3), front: true }, armL: { to: [-70, -190], prop: naMao(lenhaFeixe(), 0, 0.7), back: true } });
    s += sil(a.tudo, { op: 0.6, rim: 'pnRimQ', dx: 5, dy: -3 });
    const z = lerp(1.15, 1.32, prog(t, t0, fim(3) + 0.3));
    return quadro(olhar(s, x + 120, y - 230, z), { vig: 1.4 });
  }
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

  // ------------------------------------------------------------------ o fogo sai da rocha e Gideão cai para trás (frase 4, Jz 6:21-22)
  function scRocha(t) {
    const t0 = at(4), tF = pw(4, 'fire'), tM = pw(4, 'die'), fogo = EZ.over(prog(t, tF - 0.05, tF + 0.35)) * (1 - 0.3 * prog(t, tM + 0.6, fim(4) + 0.5));
    const cai = EZ.over(prog(t, tF + 0.1, tF + 0.55)), [tx, ty] = tremor(t, tF, 14, 0.4);
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 31, solX: 300, solY: 360, mont: true });
    s += arvore(1640, 760, 0.9, t);
    s += rochedo(1080, 900, 0.62, fogo);
    if (fogo > 0.01) s += fogueira(1080, 620, 330 * fogo, 420 * fogo, t, 21, { halo: 1.4 }) + centelhas(1080, 520, t, 16, 4, 260, 420, fogo);
    const g = fig({ x: 560 - 40 * cai, y: 960, s: 0.88, c: GIDEAO, t, lean: -14 * cai, tilt: -8 * cai, squash: 0.06 * cai,
      face: { look: [0.9, -0.3], wide: 0.6 * cai, mouth: 'o', open: 0.35 + 0.3 * cai, brow: [[0.4, 0.6], [0.4, 0.6]], blink: 0, sweat: cai },
      armR: { to: lerp2([84, -150], [160, -400], cai), hand: 'open' }, armL: { to: lerp2([-84, -150], [-160, -380], cai), hand: 'open', back: true } });
    s += g.tudo;
    const z = lerp(1.18, 1.0, E.out(prog(t, tF - 0.05, tF + 0.6)));
    return quadro(olhar(s, 860, 600, z, tx, ty) + (fogo > 0 ? `<rect width="${W}" height="${H}" fill="#FFE2A0" opacity="${r3(0.35 * (1 - prog(t, tF, tF + 0.3)) * (t > tF ? 1 : 0))}"/>` : ''), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ "E nenhum deles deu um nome a Deus." (frase 5)
  // os três em silhueta, lado a lado, contra a luz quente; apagam da esquerda para a direita
  function scNenhum(t) {
    const t0 = at(5), tN = pw(5, 'none');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 520, 1000, 0.45);
    s += `<rect x="-600" y="880" width="3120" height="400" fill="#140E12"/>`;
    const quem = [[560, MOISES, { to: [86, -170], prop: naMao(vara(), -90, 0.8), hand: 'fist' }], [960, ABRAAO, { to: [80, -170], prop: naMao(faca(), -60, 0.9), hand: 'fist' }], [1360, GIDEAO, { to: [84, -150] }]];
    quem.forEach(([x, c, braco], i) => {
      const ent = EZ.over(prog(t, t0 + i * 0.12, t0 + 0.35 + i * 0.12)), apaga = E.inOut(prog(t, tN + 0.25 + i * 0.3, tN + 0.6 + i * 0.3));
      const f = fig({ x, y: 890 + 40 * (1 - ent), s: 0.82, c, t, bob: Math.sin(t * 1.5 + i) * 2, armR: braco });
      s += OP(ent * (1 - 0.6 * apaga), sil(f.tudo, { op: 1, rim: 'pnRimQ', dx: 0, dy: -4, rimOp: 1 - apaga }));
    });
    const z = lerp(1.06, 1.0, E.out(prog(t, t0, fim(5) + 0.3)));
    return quadro(olhar(s, 960, 560, z), { vig: 1.5 });
  }

  // ------------------------------------------------------------------ um lugar e um altar (frases 6 e 7)
  // dia no deserto; a câmera vai do monte (o lugar, com a placa "LUGAR") ao altar de pedras (placa "ALTAR")
  function scPlacas(t) {
    const t0 = at(6), tL = pw(7, 'place'), tA = pw(7, 'altar'), tD = pw(6, 'detail');
    let s = deserto(t, { hora: 'dia', y: 560, seed: 44, solX: 1500, solY: 200 });
    s += `<path d="M 160 760 C 300 700 420 560 600 548 C 760 540 860 660 1060 760 Z" fill="#B98E5E" ${stk(7)}/><path d="M 470 600 C 540 570 610 560 660 566" fill="none" stroke="#D9B488" stroke-width="9" stroke-linecap="round" opacity="0.7"/>`;
    s += placa(600, 560, 'PLACE', EZ.over(prog(t, tL - 0.1, tL + 0.35)), { s: 1.1 });
    s += altar(1760, 930, 1.05, t, { k: prog(t, tA - 0.6, tA + 0.25), lenha: false });
    s += placa(2020, 900, 'ALTAR', EZ.over(prog(t, tA - 0.05, tA + 0.35)), { s: 1.1 });
    // a câmera: começa perto do chão (o detalhe), vai ao monte em "lugar" e ao altar em "altar"
    const cx = kf(t, [[t0, 1100], [tD, 1100], [tL - 0.5, 640], [tA - 0.55, 640], [tA, 1820]]), cy = kf(t, [[t0, 640], [tL - 0.5, 560], [tA - 0.55, 560], [tA, 640]]);
    const z = kf(t, [[t0, 1.0], [tD + 0.3, 1.12], [tL - 0.5, 1.25], [tA - 0.55, 1.3], [tA, 1.35], [LIMITES[1], 1.4]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ "E só um foi dado ao próprio Deus, por uma pessoa." (frase 8)
  // as sete marcas: seis entram apagadas; a sétima fica tracejada e brilha em "pessoa"
  function scSete(t) {
    const t0 = at(8), tP = pw(8, 'person'), [tx, ty] = tremor(t, tP, 8, 0.3);
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1C1620"/>` + brilho(960, 480, 900, 0.22);
    const k = prog(t, t0, t0 + 1.1);
    for (let i = 1; i <= 6; i++) { const p = EZ.over(prog(k, (i - 1) / 7, i / 7 + 0.1)); if (p > 0.01) s += OP(0.55, G(960 + (i - 4) * 210, 470, p * 1.15, marca(0, 0, i, 1))); }
    const b = prog(t, tP - 0.1, tP + 0.5), x7 = 960 + 3 * 210;
    s += brilho(x7, 470, 260 + 120 * b, 0.3 + 0.6 * b, 'jzGlowW');
    s += `<circle cx="${x7}" cy="470" r="${f1(62 * (1 + 0.15 * EZ.over(b)))}" fill="none" stroke="#FFE7A8" stroke-width="7" stroke-dasharray="14 11" transform="rotate(${f1(t * 20)} ${x7} 470)"/>`;
    const z = lerp(1.0, 1.08, prog(t, t0, fim(8))) + 0.05 * EZ.snap(b);
    return quadro(olhar(s, lerp(960, 1100, E.inOut(prog(t, tP - 0.4, tP + 0.4))), 500, z, tx, ty), { vig: 1.4 });
  }

  const som = [
    [0, 'sino_grave', 0.4], [0, 'vento_a', 0.3, at(1)], [pw(0, 'name'), 'riser', 0.25],
    [pw(1, 'king') - 0.1, 'whoosh2', 0.35], [pw(1, 'or'), 'tinido_a', 0.3], [pw(1, 'prophet') - 0.1, 'pergaminho', 0.4],
    [at(2) + 0.05, 'fogo', 0.5, fim(2) - at(2)],
    [at(3), 'passos_terra', 0.35, fim(3) - at(3)], [pw(3, 'knife'), 'espada', 0.3],
    [pw(4, 'fire'), 'fogo_cai', 0.7], [pw(4, 'fire') + 0.05, 'baque', 0.5],
    [pw(5, 'none') + 0.25, 'tambor', 0.35],
    [pw(7, 'place'), 'pedras', 0.35], [pw(7, 'altar') - 0.5, 'pedras', 0.45],
    [at(8) + 0.2, 'carimbo', 0.3], [pw(8, 'person'), 'ceu_abre', 0.45],
    [at(9), 'vento_a', 0.3, LIMITES[1] - at(9)],
  ];

  return { som, cenas: [
    { a: 0, b: at(1), f: scLuz, ref: null, dark: true },
    { a: at(1), b: at(2), f: scRei, ref: null, cut: true, dark: true },
    { a: at(2), b: at(3), f: scSarca, ref: [[at(2), 'Exodus 3:2']], cut: true },
    { a: at(3), b: at(4), f: scMonte, ref: [[at(3), 'Genesis 22:6']], cut: true },
    { a: at(4), b: at(5), f: scRocha, ref: [[at(4), 'Judges 6:21']], cut: true },
    { a: at(5), b: at(6), f: scNenhum, ref: null, cut: true, dark: true },
    { a: at(6), b: at(8), f: scPlacas, ref: null, cut: true },
    { a: at(8), b: at(9), f: scSete, ref: null, cut: true, dark: true },
    { a: at(9), b: LIMITES[1], f: scVolta, ref: null, cut: true, dark: true },
  ] };
})();


// ====================================================================== bloco 2
// Bloco 2: "nome era história" (parte 2 do roteiro, frases 10 a 13; Gênesis 32:24-29).
// Planos: o rolo fechado com uma etiqueta em branco presa nele, que cai em "etiqueta"; o rolo se abre em "Era história"
// e mostra a luta pintada; Jacó e um homem lutando em silhueta, da noite até o amanhecer; de perto, Jacó pede o nome; a
// pergunta sem resposta, no rosto de Jacó esperando (o homem é só uma silhueta escura, sem rosto); Jacó sozinho no
// amanhecer; e alguém, muito tempo depois, andando de costas para um brilho ao longe (a ponte para o bloco 3).
// O texto não diz que Jacó mancava: não aparece. O texto diz "um homem": nada de asas nem luz forte nele.
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // ponto do boneco P ({x, y, s, lean, flip}) -> mundo, e mundo -> boneco
  const mundo = (P, L) => { const a = ((P.lean || 0) * PI) / 180, lx = L[0] * P.s * (P.flip ? -1 : 1), ly = L[1] * P.s; return [P.x + lx * Math.cos(a) - ly * Math.sin(a), P.y + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (P, M) => { const a = (-(P.lean || 0) * PI) / 180, dx = M[0] - P.x, dy = M[1] - P.y; return [((dx * Math.cos(a) - dy * Math.sin(a)) / P.s) * (P.flip ? -1 : 1), (dx * Math.sin(a) + dy * Math.cos(a)) / P.s]; };

  // o homem que luta com Jacó (Gn 32:24): só uma silhueta escura, sem rosto
  const HOMEM = { skin: '#7A5A44', hair: '#2A1D16', hairType: 'cloth', cloth: '#4E423C', band: '#3A2E28', beard: true, beardLen: 12, robe: '#463A36', sash: '#2E2622', shoe: '#2A1E1A' };

  // ================================================================ o céu da luta: da noite (k = 0) ao amanhecer (k = 1)
  function fundo(t, k, o = {}) {
    const sy = o.solY ?? lerp(770, 650, k), sx = o.solX ?? 960;
    let s = ceu('noite', t, { lua: k < 0.6, luaX: 1580, luaY: 170, estrelas: 1 - k });
    if (k > 0.01) s += OP(k, ceu('aurora', t, { solX: sx, solY: sy }));
    s += montanhas(t, { hora: 'noite', y: 720, alto: 0.45, seed: 14, vales: [960] });
    if (k > 0.01) s += OP(k, montanhas(t, { hora: 'aurora', y: 720, alto: 0.45, seed: 14, vales: [960] }));
    const chao = mix('#1C1828', '#4A3640', k);
    s += `<path d="M -600 1500 L -600 900 Q 300 880 960 905 Q 1600 925 2520 885 L 2520 1500 Z" fill="${chao}" ${stk(6)}/>`;
    s += `<path d="M -500 960 q 60 -10 120 0 M 300 990 q 50 -8 100 0 M 1500 975 q 60 -10 120 0 M 2100 950 q 50 -8 100 0" fill="none" stroke="${shade(chao, 1.4)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
    return s;
  }
  // silhueta com o contorno de luz trocando: frio (a lua) na noite, quente (o sol) no amanhecer
  function silLuz(g, k, op, dx, dy) {
    let s = '';
    if (op * (1 - k) > 0.01) s += OP(op * (1 - k), `<g transform="translate(${f1(dx)} ${f1(dy)})"><g filter="url(#pnRimF)">${g}</g></g>`);
    if (op * k > 0.01) s += OP(op * k, `<g transform="translate(${f1(dx)} ${f1(dy)})"><g filter="url(#pnRimQ)">${g}</g></g>`);
    if (op < 0.995) s += g;
    return s + OP(op, `<g filter="url(#pnSil)">${g}</g>`);
  }

  // ================================================================ a luta: Jacó (esquerda, olhando para a direita) e o homem
  // o: x (centro do par), y (chão), s, forca (0 a 1: o balanço da luta), empurra (0 a 1: um tranco), passo (pés mexendo),
  // k (amanhecer: o contorno de luz), silJ (quanto Jacó é silhueta), faceJ, rimDx
  function luta(t, o) {
    const s = o.s, fo = o.forca ?? 1, em = o.empurra || 0;
    const dx = Math.sin(t * 1.7) * 22 * s * fo + em * 34 * s, osc = Math.sin(t * 2.3) * 4 * fo;
    const J = { x: o.x - 205 * s + dx, y: o.y, s, lean: 9 + osc + 5 * em };
    const Hm = { x: o.x + 205 * s + dx, y: o.y, s, flip: true, lean: -(9 - osc) + 4 * em };
    const pJ = o.passo ? t * 2.6 : null, pH = o.passo ? t * 2.6 + 1.4 : null;
    const fJ = fig({ ...J, c: JACO, t, walk: pJ, bob: Math.sin(t * 3.1) * 3, face: o.faceJ || { look: [0.8, -0.2], blink: piscar(t, 0.4), brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 },
      armR: { to: local(J, mundo(Hm, [30, -282])), hand: 'fist' }, armL: { to: local(J, mundo(Hm, [76, -190])), hand: 'fist', front: true } });
    const fH = fig({ ...Hm, c: HOMEM, t, walk: pH, bob: Math.sin(t * 3.1 + 1) * 3, face: {},
      armR: { to: local(Hm, mundo(J, [30, -282])), hand: 'fist' }, armL: { to: local(Hm, mundo(J, [76, -190])), hand: 'fist', front: true } });
    const corpoH = fH.sombra + fH.tras + fH.pes + fH.corpo + fH.ombros + fH.cabeca + fH.bracoL;
    const k = o.k ?? 1, rd = o.rimDx ?? 5;
    // o homem fica sempre em silhueta; o braço dele por cima de Jacó
    let g = silLuz(corpoH, k, 1, -rd, -4);
    g += silLuz(fJ.tudo, k, o.silJ ?? 0.88, rd, -4);
    g += silLuz(fH.bracoR, k, 1, -rd, -4);
    return { svg: g, J, Hm };
  }

  // ================================================================ 10. "na Bíblia, nome não era etiqueta"
  // o rolo fechado, com uma etiqueta em branco amarrada num barbante; em "etiqueta" o barbante solta e ela cai e apaga
  const ROLO = { x: 960, y: 470 };
  function rolo(k, pintura = '') {
    const half = lerp(34, 470, k), hh = 250;
    let g = '';
    if (k > 0.01) {
      const id = 'b2Rolo' + (UID++);
      g += `<rect x="${f1(-half)}" y="${-hh}" width="${f1(2 * half)}" height="${2 * hh}" fill="#F1E2C0" ${stk(7)}/>`;
      g += `<clipPath id="${id}"><rect x="${f1(-half + 30)}" y="${-hh + 30}" width="${f1(Math.max(0, 2 * half - 60))}" height="${2 * hh - 60}"/></clipPath>`;
      if (pintura) g += `<g clip-path="url(#${id})">${pintura}<rect x="-600" y="-400" width="1200" height="800" fill="#F1E2C0" opacity="0.18"/></g>`;
      g += `<rect x="${f1(-half + 30)}" y="${-hh + 30}" width="${f1(Math.max(0, 2 * half - 60))}" height="${2 * hh - 60}" fill="none" stroke="#9A8460" stroke-width="4"/>`;
    }
    [-1, 1].forEach((sd) => {
      const x = sd * half;
      const rw = lerp(46, 30, k), xc = x + sd * lerp(12, 0, k);
      g += `<rect x="${f1(xc - rw)}" y="${-hh - 20}" width="${f1(2 * rw)}" height="${2 * hh + 40}" rx="${f1(rw)}" fill="#C9A06A" ${stk(7)}/><path d="M ${f1(xc - rw * 0.35)} ${-hh} L ${f1(xc - rw * 0.35)} ${hh}" stroke="#E2C394" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`;
      g += `<rect x="${f1(xc - 13)}" y="${-hh - 56}" width="26" height="${2 * hh + 112}" rx="13" fill="#6B4A33" ${stk(6)}/>`;
    });
 if (k < 0.05) g += `<rect x="-92" y="-26" width="184" height="52" rx="10" fill="#8E2F45" ${stk(5)}/><path d="M -20 26 L -34 96 M 20 26 L 34 96" ${stk(14)}/><path d="M -20 26 L -34 96 M 20 26 L 34 96" stroke="#8E2F45" stroke-width="8" stroke-linecap="round"/>`;
    return g;
  }
  const etiqueta = () => `<path d="M -16 0 L 64 -54 L 230 -54 Q 244 -54 244 -40 L 244 40 Q 244 54 230 54 L 64 54 Z" fill="#F4E9D2" ${stk(6)}/><circle cx="38" cy="0" r="11" fill="#3A2A22" ${stk(3)}/>`;
  function scEtiqueta(t) {
    const t0 = at(10), tB = pw(10, 'bible'), tN = pw(10, 'name'), tE = pw(10, 'label');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 900, 0.3 + 0.12 * Math.sin(PI * prog(t, tB - 0.1, tB + 0.9)));
    s += G(ROLO.x, ROLO.y, 1, rolo(0));
    // a etiqueta: entra balançando em "nome"; em "etiqueta" o barbante solta e ela cai, girando e apagando
    const ent = EZ.over(prog(t, tN - 0.15, tN + 0.3)), cai = E.in(prog(t, tE + 0.25, tE + 1.0));
    if (ent > 0.01) {
      const A = [ROLO.x + 76, ROLO.y - 60], sw = Math.sin(t * 2.6) * 9 * (1 - cai);
      const P = [A[0] + 150 + 60 * cai, A[1] + 150 + 520 * cai];
      if (cai < 0.02) s += `<path d="M ${A[0]} ${A[1]} Q ${f1(A[0] + 70)} ${f1(A[1] + 110)} ${f1(P[0])} ${f1(P[1])}" fill="none" stroke="#E8DCC0" stroke-width="5" opacity="${r3(ent)}"/>`;
      s += OP(1 - 0.75 * cai, G(P[0], P[1], ent, `<g filter="${cai > 0.2 ? 'url(#jzSepia)' : ''}">${etiqueta()}</g>`, 40 + sw + 140 * cai));
    }
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, wtn(10, 'it', 1)))) + 0.04 * EZ.snap(prog(t, tN - 0.1, tN + 0.2));
    return quadro(olhar(s, lerp(900, 1020, E.inOut(prog(t, t0, tE + 0.6))), 520, z), { vig: 1.4 });
  }

  // ================================================================ 10. "Era história."
  // o rolo se abre e mostra a luta pintada no amanhecer; a câmera entra na pintura (o corte cai na luta de verdade)
  function scHistoria(t) {
    const t0 = wtn(10, 'it', 1, -0.04), tF = at(11), k = E.out(prog(t, t0, t0 + 0.75));
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#1E1418"/>` + brilho(960, 470, 900, 0.3 + 0.2 * k);
    const pintura = `<g transform="scale(0.46) translate(-960 -640)">${fundo(t, 1, { solY: 640 })}${luta(t, { x: 960, y: 905, s: 0.78, forca: 1, k: 1, silJ: 1 }).svg}</g>`;
    s += G(ROLO.x, ROLO.y, 1, rolo(k, pintura));
    const z = zl(E.in(prog(t, t0 + 0.5, tF)), 1.0, 1.85);
    return quadro(olhar(s, 960, lerp(500, 450, prog(t, t0 + 0.5, tF)), z), { vig: 1.3 });
  }

  // ================================================================ 11. "Uma noite, Jacó lutou com um homem até o amanhecer."
  // as duas silhuetas lutando no alto do chão; em "lutou" um tranco (a câmera treme); em "até o amanhecer" o céu clareia
  // atrás deles, o sol aparece no meio e a câmera se afasta para mostrar
  function scLuta(t) {
    const t0 = at(11), tL = pw(11, 'wrestled'), tA = pw(11, 'until'), tAm = pw(11, 'daybreak');
    const k = E.inOut(prog(t, tA - 0.2, tAm + 0.9));
    const em = Math.sin(PI * prog(t, tL - 0.1, tL + 0.55)), [tx, ty] = tremor(t, tL + 0.05, 10, 0.4);
    let s = fundo(t, k) + luta(t, { x: 960, y: 905, s: 0.78, forca: 1, empurra: em, passo: true, k, silJ: 0.92 }).svg;
    const z = kf(t, [[t0, 1.55], [tA, 1.38], [tAm + 0.7, 1.0], [pw(11, 'and'), 0.98]]);
    const cy = kf(t, [[t0, 690], [tA, 680], [tAm + 0.7, 590]]);
    return quadro(olhar(s, 960, cy, z, tx, ty), { vig: 1.4 });
  }

  // ================================================================ 11. "E pediu: 'Peço-te que digas o teu nome.'"
  // de perto, no amanhecer: Jacó (com luz no rosto) segura o homem e pede o nome; a câmera vai entrando no rosto dele
  function scPede(t) {
    const t0 = pw(11, 'and'), tP = pw(11, 'please');
    const fala = falaEntre(t, tP, fim(11));
    const R = luta(t, { x: 980, y: 1140, s: 1.12, forca: 0.45, k: 1, silJ: 0.34, rimDx: 6,
      faceJ: { look: [0.85, -0.25], blink: piscar(t, 0.7), brow: [[-0.45, 0.55], [-0.45, 0.55]], open: fala * 0.7, mouth: fala > 0.08 ? 'o' : undefined, curve: -0.5, mw: 20 } });
    let s = fundo(t, 1, { solY: 600, solX: 1060 }) + R.svg;
    const hJ = mundo(R.J, [0, -398]);
    const z = zl(E.inOut(prog(t, t0, at(12))), 1.25, 1.62);
    const P = lerp2([1000, 640], [hJ[0] + 120, hJ[1] + 40], E.inOut(prog(t, t0, tP + 0.4)));
    return quadro(olhar(s, P[0], P[1], z), { vig: 1.35 });
  }

  // ================================================================ 12. "A resposta foi outra pergunta: 'Por que pergunta o meu nome?'"
  // por cima do ombro do homem (silhueta escura, desfocada, à direita): o rosto de Jacó esperando; na pergunta, as
  // sobrancelhas sobem. A câmera fecha devagar no rosto dele
  function scEspera(t) {
    const t0 = at(12), tPq = pw(12, 'why'), sobe = E.inOut(prog(t, tPq - 0.1, tPq + 0.5));
    let s = fundo(t, 1, { solX: 420, solY: 560 });
    const J = { x: 760, y: 1250, s: 1.25 };
    const fJ = fig({ ...J, c: JACO, t, bob: Math.sin(t * 1.6) * 3, lean: 3,
      face: { look: [0.85, -0.12], blink: piscar(t, 1.1), brow: [[lerp(-0.2, -0.45, sobe), lerp(0.3, 0.85, sobe)], [lerp(-0.2, -0.45, sobe), lerp(0.3, 0.85, sobe)]], wide: 0.25 * sobe, curve: -0.05 },
      armR: { to: [178, -238], hand: 'fist' }, armL: { to: [130, -200], hand: 'fist', front: true } });
    s += sil(fJ.tudo, { op: 0.18, rim: 'pnRimQ', dx: -6, dy: -3 });
    const Hm = { x: 1500, y: 1330, s: 1.45, flip: true, lean: -6 + 2 * Math.sin(PI * prog(t, tPq - 0.1, tPq + 0.8)) };
    const fH = fig({ ...Hm, c: HOMEM, t, bob: Math.sin(t * 1.6 + 1) * 3, face: {}, tilt: 4 * sobe, armR: { to: [120, -170], hand: 'fist' } });
    s += `<g filter="url(#jzBlur3)">${sil(fH.tudo, { op: 1, rim: 'pnRimQ', dx: 6, dy: -3 })}</g>`;
    const z = zl(E.inOut(prog(t, t0, at(13))), 1.18, 1.55);
    return quadro(olhar(s, lerp(900, 840, prog(t, t0, at(13))), 700, z), { vig: 1.5 });
  }

  // ================================================================ 13. "Guarda essa pergunta."
  // o sol já em cima do horizonte; Jacó sozinho, em silhueta, olhando para o lugar vazio; a câmera se afasta
  function scSozinho(t) {
    const t0 = at(13), tM = pw(13, 'later');
    let s = fundo(t, 1, { solX: 1180, solY: 600 });
    const f = fig({ x: 820, y: 905, s: 0.8, c: JACO, t, bob: Math.sin(t * 1.5) * 2, face: { look: [0.9, -0.1], blink: piscar(t, 2) },
      armL: { to: [-90, -140] }, armR: { to: [92, -146] } });
    s += sil(f.tudo, { op: 0.9, rim: 'pnRimQ', dx: 5, dy: -4 });
    const z = zl(E.out(prog(t, t0, tM + 0.2)), 1.28, 1.06);
    return quadro(olhar(s, lerp(900, 980, prog(t, t0, tM)), 640, z), { vig: 1.4 });
  }

  // ================================================================ 13. "Mais tarde, alguém vai fazer a mesma. E vai ouvir o nome."
  // muito tempo depois: alguém (de costas, em silhueta, com um cajado) anda pelo deserto na direção de um brilho ao pé
  // do monte; em "ouvir o nome" o brilho pulsa. A câmera segue e fecha
  function scAlguem(t) {
    const t0 = pw(13, 'later'), tO = pw(13, 'hear'), tNo = pw(13, 'name'), u = prog(t, t0, LIMITES[2]);
    let s = deserto(t, { hora: 'tarde', y: 640, seed: 61, solX: 1500, solY: 380 });
    const pul = Math.sin(PI * prog(t, tO - 0.1, tNo + 0.6));
    s += brilho(1180, 640, 210 + 90 * pul, 0.55 + 0.4 * pul, 'pnFogo') + brilho(1180, 650, 70 + 30 * pul, 0.7 + 0.3 * pul, 'jzGlowW');
    const x = lerp(760, 900, u), y = lerp(1080, 960, u), sc = lerp(0.82, 0.66, u);
    const m = costas({ x, y, s: sc, c: MOISES, t, walk: t * 4.2, luz: [1, 0.8], armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-84, -150] } });
    s += sil(m.tudo, { op: 0.86, rim: 'pnRimQ', dx: 5, dy: -3 });
    const z = lerp(1.06, 1.24, E.inOut(u)) + 0.05 * EZ.snap(prog(t, tNo - 0.1, tNo + 0.25));
    return quadro(olhar(s, lerp(930, 1060, u), lerp(660, 620, u), z), { vig: 1.3 });
  }

  const som = [
    [pw(10, 'name'), 'tinido_a', 0.3], [pw(10, 'label') + 0.25, 'whoosh2', 0.25],
    [wtn(10, 'it', 1, -0.04), 'pergaminho', 0.45],
    [at(11), 'vento_a', 0.3, pw(13, 'later') - at(11)],
    [at(11), 'passos_terra', 0.25, pw(11, 'and') - at(11)], [pw(11, 'wrestled'), 'agarra', 0.45], [pw(11, 'wrestled') + 0.08, 'baque', 0.35],
    [pw(11, 'daybreak'), 'brisa', 0.25, 3],
    [pw(11, 'and'), 'pano', 0.3],
    [pw(12, 'why'), 'coracao', 0.3],
    [pw(13, 'later'), 'whoosh2', 0.3], [pw(13, 'later'), 'passos_terra', 0.25, LIMITES[2] - pw(13, 'later')], [pw(13, 'hear'), 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: LIMITES[1], b: wtn(10, 'it', 1, -0.04), f: scEtiqueta, ref: null, cut: true, dark: true },
    { a: wtn(10, 'it', 1, -0.04), b: at(11), f: scHistoria, ref: null, cut: true, dark: true },
    { a: at(11), b: pw(11, 'and'), f: scLuta, ref: [[at(11), 'Genesis 32:24']], cut: true, dark: true },
    { a: pw(11, 'and'), b: at(12), f: scPede, ref: [[pw(11, 'and'), 'Genesis 32:29']], cut: true },
    { a: at(12), b: at(13), f: scEspera, ref: null, cut: true },
    { a: at(13), b: pw(13, 'later'), f: scSozinho, ref: null, cut: true },
    { a: pw(13, 'later'), b: LIMITES[2], f: scAlguem, ref: null, cut: true },
  ] };
})();


// ====================================================================== bloco 3
// Bloco 3: o primeiro nome, na sarça (parte 3 do roteiro, frases 14 a 24; Êxodo 3:1-14).
// Planos: Moisés pastoreando no deserto, com três ovelhas, até o Horebe; ele vê a sarça; a sarça pega fogo e não se
// queima; ele chega perto e a voz chama do meio do fogo ("Moisés, Moisés!", o fogo pulsa); tira as sandálias; a sarça
// fala; uma memória em sépia do povo no Egito carregando tijolos (sem violência), que levanta o rosto no "clamor";
// "Visto. Escutado." no fogo; Moisés olha para trás (o Egito) e faz as duas perguntas, com boca e gesto; a luta de Jacó
// lembrada em sépia; a sarça responde e entra o cartão do 1º nome; a sarça termina a frase; e volta tudo: a sarça
// acesa diante do monte. Deus não aparece: só a voz (o fogo pulsando) e a luz.
const BLOCO_3 = (() => {
  // ================================================================ utilidades
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const mundo = (P, L) => { const a = ((P.lean || 0) * PI) / 180, lx = L[0] * P.s * (P.flip ? -1 : 1), ly = L[1] * P.s; return [P.x + lx * Math.cos(a) - ly * Math.sin(a), P.y + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (P, M) => { const a = (-(P.lean || 0) * PI) / 180, dx = M[0] - P.x, dy = M[1] - P.y; return [((dx * Math.cos(a) - dy * Math.sin(a)) / P.s) * (P.flip ? -1 : 1), (dx * Math.sin(a) + dy * Math.cos(a)) / P.s]; };
  const DESCALCO = { ...MOISES, shoe: MOISES.skin };
  const comVara = { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) };

  // ================================================================ peças deste bloco
  // ovelha (sem chifre): lã em bolas, cabeça escura com orelhas. Pés em (x, y); s = 1: ~230 px. o.anda (fase), o.flip,
  // o.pasta (0 a 1: a cabeça desce até o chão).
  function ovelha(x, y, s, t, o = {}) {
    const an = o.anda, pa = clamp(o.pasta || 0);
    const perna = (px, ph) => { const a = an == null ? 0 : Math.sin(an + ph) * 18; return `<g transform="rotate(${f1(a)} ${px} -60)"><line x1="${px}" y1="-60" x2="${px}" y2="-4" ${stk(15)}/><line x1="${px}" y1="-60" x2="${px}" y2="-4" stroke="#3A2E28" stroke-width="7" stroke-linecap="round"/></g>`; };
    const bob = an == null ? Math.sin(t * 2 + x) * 1.5 : Math.abs(Math.sin(an)) * -4;
    let g = `<ellipse cx="0" cy="0" rx="105" ry="12" fill="#000" opacity="0.16"/>` + perna(-62, 0) + perna(-36, PI) + perna(46, PI) + perna(70, 0);
    const L = [[-70, -96, 38], [-28, -112, 44], [22, -112, 44], [62, -98, 38], [-46, -74, 34], [34, -72, 36], [-90, -82, 28], [0, -88, 42]];
    let la = L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b + 5}" r="${rr + 5}" fill="${OL}"/>`).join('') + L.map(([a, b, rr]) => `<circle cx="${a}" cy="${b}" r="${rr}" fill="#F1EADC"/>`).join('') +
      L.map(([a, b, rr]) => `<path d="M ${a - rr * 0.5} ${b - rr * 0.2} q ${rr * 0.25} -${rr * 0.3} ${rr * 0.5} 0" fill="none" stroke="#C9BFA8" stroke-width="4" stroke-linecap="round"/>`).join('');
    g += `<g transform="translate(0 ${f1(bob)})">${la}</g>`;
    const hx = 104, hy = lerp(-118, -40, pa) + bob, rot = lerp(14, 58, pa);
    g += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(rot)})"><ellipse cx="-18" cy="-14" rx="18" ry="9" fill="#3A2E28" ${stk(4)} transform="rotate(-30 -18 -14)"/>` +
      `<path d="M -26 -18 Q 8 -34 40 -8 Q 52 10 38 22 Q 8 32 -20 18 Z" fill="#3A2E28" ${stk(5)}/><circle cx="16" cy="-6" r="4.5" fill="#F1EADC"/><circle cx="-24" cy="-26" r="20" fill="#F1EADC" ${stk(4)}/></g>`;
    return G(x, y, s * (o.flip ? -1 : 1), g, 0, s);
  }

  // o Horebe, "o monte de Deus" (Êx 3:1): um monte grande e pedregoso. Base no meio em (x, y); s = 1: ~1500 px de
  // largura e ~620 px de altura.
  function horebe(x, y, s) {
    const P = 'M -820 30 L -640 -90 L -520 -150 L -380 -300 L -300 -330 L -170 -500 L -60 -590 L 20 -620 L 110 -560 L 230 -470 L 330 -350 L 470 -260 L 610 -150 L 760 -60 L 860 30 Z';
    let g = `<path d="${P}" fill="#B48A78" ${stk(7, '#6E5048')}/>`;
    const id = 'hrb' + (UID++);
    g += `<clipPath id="${id}"><path d="${P}"/></clipPath><g clip-path="url(#${id})">`;
    g += `<path d="M 20 -640 L 110 -560 L 230 -470 L 330 -350 L 470 -260 L 610 -150 L 760 -60 L 900 40 L 120 40 L 60 -300 Z" fill="#8C6A5C" opacity="0.75"/>`;
    g += `<path d="M -300 -330 L -230 -160 L -260 30 M -60 -590 L -110 -380 L -40 -150 M 230 -470 L 170 -300 L 220 -100 M 470 -260 L 430 -120" fill="none" stroke="#6E5048" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`;
    g += `<path d="M -520 -150 q 40 30 30 90 M -380 -300 q 30 40 10 110 M 330 -350 q -20 60 10 120 M 610 -150 q -10 40 20 90" fill="none" stroke="#E2B8A0" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`;
    g += `<rect x="-900" y="-60" width="1800" height="100" fill="#F0C48E" opacity="0.35"/></g>`;
    return G(x, y, s, g);
  }

  // o deserto do Horebe à tarde: céu, o monte, as colinas e as dunas (as dunas iguais às do deserto() do comum)
  function paisagem(t, o = {}) {
    const Y = o.y ?? 600, A = areia('tarde'), r = rng(o.seed || 31);
    let s = ceu('tarde', t, { solX: o.solX ?? 360, solY: o.solY ?? 280 });
    if (o.horebe !== false) s += horebe(o.hx ?? 1300, Y + 20, o.hs ?? 0.8);
    s += montanhas(t, { hora: 'tarde', y: Y + 10, alto: 0.4, seed: 37, vales: [o.hx ?? 1300] });
    const duna = (y0, amp, f, ph, cor, linha) => { let d = `M -700 ${y0 + 40}`; for (let x = -700; x <= 2620; x += 40) d += ` L ${x} ${f1(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + ph)) - amp * 0.25 * Math.sin(x * f * 2.7 + ph * 2))}`; return `<path d="${d} L 2620 1700 L -700 1700 Z" fill="${cor}" stroke="${linha}" stroke-width="4" stroke-linejoin="round"/>`; };
    s += duna(Y + 20, 30, 0.0024, r() * 6, A[0], shade(A[0], 0.85));
    s += duna(Y + 110, 50, 0.0017, r() * 6, A[1], shade(A[1], 0.8));
    s += duna(Y + 260, 60, 0.0012, r() * 6, A[2], shade(A[2], 0.7));
    for (let i = 0; i < 22; i++) { const x = -500 + r() * 2900, y = Y + 160 + r() * 700, w = 60 + r() * 110; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -10 ${f1(w)} 0" fill="none" stroke="${shade(A[2], 0.82)}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`; }
    for (let i = 0; i < 6; i++) { const x = -400 + r() * 2700, y = Y + 140 + r() * 650, k = 0.6 + r() * 0.6; let g = ''; for (let j = -3; j <= 3; j++) g += `<path d="M 0 0 Q ${j * 6} -20 ${j * 14} ${-30 - Math.abs(3 - Math.abs(j)) * 10}" fill="none" stroke="#8A7A4A" stroke-width="4" stroke-linecap="round"/>`; s += G(x, y, k, g); }
    return s;
  }
  // a luz quente da sarça no chão e no ar (por cima do cenário, por baixo dos bonecos)
  const luzChao = (x, y, r, op) => `<g style="mix-blend-mode:screen">${brilho(x, y, r, op, 'pnLuzQ')}</g>`;

  // a fala do fogo (0 a 1), suavizada: o falar() do boneco, mas o fogo não fecha de uma vez
  const voz = (t, a, b) => Math.max(falaEntre(t, a, b), 0.55 * clamp(prog(t, a - 0.1, a + 0.1)) * clamp(1 - prog(t, b, b + 0.3)));

  // sandália (de cima): sola e duas tiras. Centro em (0, 0), comprimento ~260
  const sandalia = (rot = 0) => `<g transform="rotate(${f1(rot)})"><ellipse cx="0" cy="22" rx="138" ry="48" fill="#5A3A22" ${stk(6)}/><ellipse cx="0" cy="12" rx="126" ry="40" fill="#8A5A33"/>` +
    `<path d="M -40 -26 Q -30 30 -46 54 M 44 -30 Q 54 26 40 54" fill="none" ${stk(26)}/><path d="M -40 -26 Q -30 30 -46 54 M 44 -30 Q 54 26 40 54" fill="none" stroke="#6B4A33" stroke-width="15" stroke-linecap="round"/></g>`;
  // pé (de lado, grande): Centro em (0, 0)
  const pe = (c, sola) => (sola ? `<ellipse cx="0" cy="52" rx="140" ry="34" fill="#5A3A22" ${stk(6)}/>` : '') +
    `<path d="M -110 30 Q -126 -10 -96 -40 L -60 -150 L 20 -150 L 30 -60 Q 110 -50 140 4 Q 150 40 110 46 L -96 46 Q -116 44 -110 30 Z" fill="${c}" ${stk(6)}/>` +
    (sola ? `<path d="M -40 -40 Q -20 30 -50 46 M 50 -50 Q 66 10 44 46" fill="none" ${stk(26)}/><path d="M -40 -40 Q -20 30 -50 46 M 50 -50 Q 66 10 44 46" fill="none" stroke="#6B4A33" stroke-width="15" stroke-linecap="round"/>` : '');

  // a sandália vazia, de lado: a sola e as tiras em arco
  const solaVazia = `<ellipse cx="0" cy="52" rx="140" ry="30" fill="#5A3A22" ${stk(6)}/><ellipse cx="0" cy="46" rx="128" ry="18" fill="#8A5A33"/>` +
    `<path d="M -60 48 Q -56 -30 -20 -30 Q 6 -30 4 48 M 20 48 Q 30 -50 70 -40 Q 96 -30 84 48" fill="none" ${stk(24)}/><path d="M -60 48 Q -56 -30 -20 -30 Q 6 -30 4 48 M 20 48 Q 30 -50 70 -40 Q 96 -30 84 48" fill="none" stroke="#6B4A33" stroke-width="13" stroke-linecap="round"/>`;

  // os trabalhadores no Egito (Êx 1:14; 3:7): tijolos nos braços, o corpo curvado
  const tijolos = `<rect x="-62" y="-30" width="124" height="30" fill="#B5653E" ${stk(5)}/><rect x="-54" y="-60" width="108" height="30" fill="#C2744A" ${stk(5)}/><path d="M -10 -30 L -10 0 M 20 -60 L 20 -30" stroke="${OL}" stroke-width="4"/>`;
  function trabalhador(x, y, s, i, t, o = {}) {
    const P = { x, y, s, lean: o.lean ?? 7, flip: o.flip };
    const c = POVO(i + 2), sobe = clamp(o.sobe || 0);
    const F = fig({ ...P, c, t, walk: o.anda, bob: o.anda == null ? Math.sin(t * 1.6 + i) * 2 : 0,
      face: { look: lerp2([0.7, 0.45], [0.15, -0.95], sobe), blink: Math.max(piscar(t, i * 0.9), 0.45 * sobe), brow: [[lerp(-0.4, -0.8, sobe), lerp(0.15, 0.8, sobe)], [lerp(-0.4, -0.8, sobe), lerp(0.15, 0.8, sobe)]], curve: -0.45, open: o.open || 0, mouth: (o.open || 0) > 0.05 ? 'o' : undefined, tilt: lerp(8, -10, sobe) },
      armR: { to: [44, -196], hand: 'mitt', front: true }, armL: { to: [-44, -196], hand: 'mitt', front: true } });
    const [bx, by] = mundo(P, [0, -206]);
    return F.sombra + F.tras + F.pes + F.corpo + F.ombros + F.cabeca + G(bx, by, s, tijolos, P.lean) + F.bracoL + F.bracoR;
  }
  function egito(t, o = {}) {
    let s = ceu('dia', t, { nuvens: false });
    s += `<rect x="-600" y="380" width="3200" height="300" fill="#C9A06A" ${stk(6)}/>`;
    for (let r = 0; r < 6; r++) for (let k = -12; k < 40; k++) s += `<rect x="${k * 96 + (r % 2) * 48}" y="${390 + r * 46}" width="96" height="46" fill="none" stroke="#8A6A44" stroke-width="4"/>`;
    s += `<rect x="-600" y="660" width="3200" height="900" fill="#D9BC8C" ${stk(6)}/>`;
    s += `<path d="M -400 760 q 60 -8 120 0 M 500 820 q 50 -8 100 0 M 1400 790 q 60 -8 120 0" fill="none" stroke="#B8986A" stroke-width="5" stroke-linecap="round"/>`;
    // pilhas de tijolos no chão
    [[180, 700], [1700, 690]].forEach(([px, py]) => { s += G(px, py, 0.9, tijolos) + G(px + 30, py - 60, 0.9, tijolos); });
    return s;
  }

  // a luta de Jacó lembrada (Gn 32:24), em silhueta contra o amanhecer: a mesma do bloco 2, mais simples
  const HOMEM = { skin: '#7A5A44', hair: '#2A1D16', hairType: 'cloth', cloth: '#4E423C', band: '#3A2E28', beard: true, beardLen: 12, robe: '#463A36', sash: '#2E2622', shoe: '#2A1E1A' };
  function lutaLembrada(t) {
    const s = 0.82, dx = Math.sin(t * 1.7) * 18 * s, osc = Math.sin(t * 2.3) * 4;
    const J = { x: 960 - 205 * s + dx, y: 900, s, lean: 9 + osc }, Hm = { x: 960 + 205 * s + dx, y: 900, s, flip: true, lean: -(9 - osc) };
    const fJ = fig({ ...J, c: JACO, t, bob: Math.sin(t * 3.1) * 3, face: { look: [0.8, -0.2], brow: [[0.5, 0.1], [0.5, 0.1]], curve: -0.3 },
      armR: { to: local(J, mundo(Hm, [30, -282])), hand: 'fist' }, armL: { to: local(J, mundo(Hm, [76, -190])), hand: 'fist', front: true } });
    const fH = fig({ ...Hm, c: HOMEM, t, bob: Math.sin(t * 3.1 + 1) * 3, face: {},
      armR: { to: local(Hm, mundo(J, [30, -282])), hand: 'fist' }, armL: { to: local(Hm, mundo(J, [76, -190])), hand: 'fist', front: true } });
    let g = ceu('aurora', t, { solX: 960, solY: 650 }) + montanhas(t, { hora: 'aurora', y: 720, alto: 0.45, seed: 14, vales: [960] });
    g += `<path d="M -600 1500 L -600 900 Q 300 880 960 905 Q 1600 925 2520 885 L 2520 1500 Z" fill="#4A3640" ${stk(6)}/>`;
    g += sil(fH.sombra + fH.tras + fH.pes + fH.corpo + fH.ombros + fH.cabeca + fH.bracoL, { rim: 'pnRimQ', dx: -5, dy: -4 });
    g += sil(fJ.tudo, { rim: 'pnRimQ', dx: 5, dy: -4 }) + sil(fH.bracoR, { rim: 'pnRimQ', dx: -5, dy: -4 });
    return ND_DEFS + g;
  }

  // ================================================================ 14. "O primeiro nome nasce num deserto"
  // Moisés atravessa o deserto com a vara, atrás de três ovelhas; a câmera vai junto (Êx 3:1)
  function scDeserto(t) {
    const t0 = LIMITES[2], t1 = pw(14, 'near'), p = prog(t, t0, t1 + 2.6), ph = t * 5.2;
    const x = lerp(420, 860, p);
    let s = paisagem(t, { y: 580, hx: 1750, hs: 0.75 });
    s += ovelha(x + 470, 905, 0.5, t, { anda: ph + 1 }) + ovelha(x + 640, 925, 0.52, t, { anda: ph + 2.2 }) + ovelha(x + 300, 935, 0.48, t, { anda: ph + 0.4 });
    s += fig({ x, y: 945, s: 0.62, c: MOISES, t, walk: ph, face: { look: [0.9, 0.1], blink: piscar(t, 0.2) }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, t1)), 1.22, 1.08);
    return quadro(olhar(s, x + 260, 720, z), { vig: 1.3 });
  }

  // ================================================================ 14. "...perto de Horebe, o monte de Deus."
  // a câmera recua e sobe: o monte enorme, Moisés e as ovelhas pequenos lá embaixo
  function scHorebe(t) {
    const t0 = pw(14, 'near'), tH = pw(14, 'horeb'), ph = t * 5.2, x = lerp(860, 1000, prog(t, t0, at(15)));
    let s = paisagem(t, { y: 600, hx: 1250, hs: 0.95, solX: 300, solY: 260 });
    s += ovelha(x + 190, 800, 0.26, t, { anda: ph + 1 }) + ovelha(x + 270, 808, 0.27, t, { anda: ph + 2.2 }) + ovelha(x + 110, 812, 0.25, t, { anda: ph + 0.4 });
    s += fig({ x, y: 818, s: 0.33, c: MOISES, t, walk: ph, face: { look: [0.9, -0.2] }, armR: comVara }).tudo;
    const k = E.inOut(prog(t, t0, tH + 1.2));
    const z = zl(k, 1.5, 1.0) + 0.03 * EZ.snap(prog(t, tH - 0.08, tH + 0.12));
    return quadro(olhar(s, lerp(x + 120, 1150, k), lerp(720, 540, k), z), { vig: 1.3 });
  }

  // ================================================================ 15. "Aí ele vê uma sarça pegando fogo."
  // de perto: Moisés vira o rosto para a direita e arregala os olhos; a luz quente chega pela direita
  function scVe(t) {
    const t0 = at(15), tV = pw(15, 'sees'), v = E.out(prog(t, tV - 0.15, tV + 0.25));
    let s = paisagem(t, { y: 560, hx: 600, hs: 0.8 });
    s += luzChao(2000, 600, 900, 0.3 + 0.5 * v);
    s += fig({ x: 820, y: 1090, s: 1.05, c: MOISES, t, lean: -3 * v, face: { look: lerp2([-0.35, 0.15], [0.95, -0.05], v), blink: v > 0.5 ? 0 : piscar(t, 0.5), wide: 0.55 * v, brow: [[-0.1, lerp(0.2, 0.9, v)], [-0.1, lerp(0.2, 0.9, v)]], curve: lerp(0, -0.2, v) }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(15, 'fire'))), 1.12, 1.3);
    return quadro(olhar(s, lerp(860, 900, v), 600, z), { vig: 1.35 });
  }

  // ================================================================ 15. "...pegando fogo. Só que a sarça não se queimava."
  // a sarça pega fogo; no "não se queimava" a câmera entra nas folhas verdes, inteiras debaixo do fogo (Êx 3:2)
  function scSarca(t) {
    const t0 = pw(15, 'fire'), tS = pw(15, 'but'), fo = EZ.over(prog(t, t0 + 0.1, t0 + 0.6));
    let s = paisagem(t, { y: 560, hx: 1500, hs: 0.8 }) + luzChao(1080, 700, 700 * fo, 0.7 * fo);
    s += sarca(1080, 860, 1.0, t, { fogo: fo });
    const k = E.inOut(prog(t, tS, pw(15, 'burning') + 0.2));
    const z = zl(k, 1.05, 1.75) + 0.03 * EZ.snap(prog(t, t0 + 0.05, t0 + 0.25)), [tx, ty] = tremor(t, t0 + 0.1, 8, 0.35);
    return quadro(olhar(s, lerp(1040, 1080, k), lerp(600, 760, k), z, tx, ty), { vig: 1.35 });
  }

  // ================================================================ 16. "Ele chega perto e uma voz chama do meio do fogo:"
  // Moisés anda até a sarça e para; na "voz" ele estanca, e o fogo cresce
  function scChega(t) {
    const t0 = at(16), tP = pw(16, 'closer') + 0.5, tV = pw(16, 'voice'), pa = prog(t, t0, tP), anda = t < tP;
    const x = lerp(470, 860, E.out(pa)), susto = E.out(prog(t, tV - 0.1, tV + 0.3));
    const fala = voz(t, pw(16, 'calls'), pw(16, 'fire') + 0.4) * 0.5;
    let s = paisagem(t, { y: 560, hx: 1700, hs: 0.75 }) + luzChao(1400, 760, 700, 0.6 + 0.2 * fala);
    s += sarca(1400, 900, 0.78, t, { fala });
    s += fig({ x, y: 950, s: 0.72, c: MOISES, t, walk: anda ? t * 5 : null, lean: -4 * susto, bob: anda ? 0 : Math.sin(t * 1.5) * 2,
      face: { look: [0.95, -0.1], blink: susto > 0.5 ? 0 : piscar(t, 0.3), wide: 0.5 * susto, brow: [[-0.1, 0.3 + 0.5 * susto], [-0.1, 0.3 + 0.5 * susto]] }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(16, 'moses'))), 1.0, 1.16);
    return quadro(olhar(s, lerp(860, 1080, E.inOut(pa)), 640, z), { vig: 1.3 });
  }

  // ================================================================ 16. "'Moisés, Moisés!'"
  // por cima do ombro de Moisés (de costas): o fogo pulsa em cada "Moisés", com um empurrão de câmera (Êx 3:4)
  function scChama(t) {
    const m1 = pw(16, 'moses'), m2 = wtn(16, 'moses', 2, -0.04);
    const fala = Math.max(voz(t, m1, m1 + 0.75), voz(t, m2, fim(16)));
    let s = paisagem(t, { y: 560, hx: 1550, hs: 0.8 }) + luzChao(1240, 700, 800, 0.7 + 0.25 * fala);
    s += sarca(1240, 820, 0.85, t, { fala });
    s += costas({ x: 600, y: 1130, s: 1.05, c: MOISES, t, bob: Math.sin(t * 1.4) * 2, lean: -2 + 2 * fala, luz: [1, 0.7 + 0.3 * fala], armR: comVara, armL: { to: [-90, -140] } }).tudo;
    const z = 1.12 + 0.07 * E.inOut(prog(t, m1, at(17))) + 0.07 * EZ.snap(prog(t, m1 - 0.06, m1 + 0.14)) + 0.07 * EZ.snap(prog(t, m2 - 0.06, m2 + 0.14));
    return quadro(olhar(s, lerp(960, 1080, prog(t, m1, at(17))), 610, z), { vig: 1.35 });
  }

  // ================================================================ 17. "'Tire as sandálias dos pés...'"
  // os pés de Moisés, de perto: a mão desce e tira a sandália; o pé fica descalço na areia (Êx 3:5)
  function scSandalia(t) {
    const t0 = at(17), tS = pw(17, 'sandals'), tP = pw(17, 'for'), A = areia('tarde');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="${A[1]}"/>`;
    s += `<rect x="-600" y="-500" width="3120" height="560" fill="${A[0]}" ${stk(5)}/>`;
    for (let i = 0; i < 9; i++) { const r = rng(70 + i), x = -200 + r() * 2300, y = 120 + r() * 900, w = 80 + r() * 120; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -12 ${f1(w)} 0" fill="none" stroke="${shade(A[1], 0.82)}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`; }
    s += luzChao(2100, 500, 1100, 0.6);
    // as sandálias ficam no chão; cada pé sai da sua e pisa descalço na areia ao lado
    s += G(1130, 690, 1, solaVazia) + G(700, 700, 1, solaVazia);
    const passo = (tA, de, para) => { const P = kf2(t, [[tA, de], [tA + 0.3, [lerp(de[0], para[0], 0.35), de[1] - 110], E.out], [tA + 0.65, para, E.in]]); return [P, 16 * Math.sin(PI * prog(t, tA, tA + 0.65))]; };
    const [PR, rR] = passo(tS + 0.05, [1130, 690], [1300, 700]), [PL, rL] = passo(tP + 0.05, [700, 700], [520, 712]);
    s += G(PL[0], PL[1], 1, pe(MOISES.skin, false), -rL) + G(PR[0], PR[1], 1, pe(MOISES.skin, false), -rR);
    s += `<path d="M 380 -300 L 1480 -300 L 1490 520 Q 1390 560 1290 530 Q 1180 570 1060 535 Q 940 565 830 530 Q 720 560 600 528 Q 480 555 370 520 Z" fill="${MOISES.robe}" ${stk(7)}/>`;
    s += `<path d="M 560 300 L 580 520 M 860 260 L 850 535 M 1180 280 L 1200 540" fill="none" stroke="${shade(MOISES.robe, 0.75)}" stroke-width="6" stroke-linecap="round"/>`;
    const k = E.inOut(prog(t, t0, pw(17, 'for')));
    const z = zl(k, 1.0, 1.12) + 0.03 * EZ.snap(prog(t, tS + 0.6, tS + 0.8));
    return quadro(olhar(s, lerp(1000, 900, k), 520, z), { vig: 1.35 });
  }

  // ================================================================ 17. "'...pois o lugar em que você está é terra santa.'"
  // Moisés descalço, de cabeça baixa, as sandálias no chão; o fogo fala; a câmera recua e mostra os dois
  function scDescalco(t) {
    const t0 = pw(17, 'for'), fala = voz(t, seg(17), fim(17)), k = E.inOut(prog(t, t0, at(18)));
    let s = paisagem(t, { y: 560, hx: 1500, hs: 0.8 }) + luzChao(1330, 720, 800, 0.65 + 0.25 * fala);
    s += sarca(1330, 900, 0.8, t, { fala });
    s += G(600, 962, 0.32, solaVazia) + G(680, 985, 0.32, solaVazia);
    s += fig({ x: 780, y: 950, s: 0.85, c: DESCALCO, t, lean: 4, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.6, 0.85], blink: 0.35 + 0.3 * piscar(t, 0.8), brow: [[-0.3, 0.25], [-0.3, 0.25]], tilt: 10 },
      armR: { to: [40, -190], hand: 'mitt', front: true }, armL: { to: [-40, -186], hand: 'mitt', front: true } }).tudo;
    const z = zl(k, 1.45, 1.05);
    return quadro(olhar(s, lerp(820, 1040, k), lerp(640, 640, k), z), { vig: 1.35 });
  }

  // ================================================================ 18. "E Deus disse: 'De fato tenho visto...'"
  // a sarça de frente, falando; a câmera entra devagar (Êx 3:7)
  function scVoz(t) {
    const t0 = at(18), fala = voz(t, pw(18, 'indeed'), fim(18));
    let s = paisagem(t, { y: 560, hx: 960, hs: 0.95 }) + luzChao(960, 700, 900, 0.7 + 0.25 * fala);
    s += sarca(960, 900, 1.1, t, { fala });
    const z = zl(E.inOut(prog(t, t0, pw(18, 'seen') + 0.3)), 1.08, 1.38);
    return quadro(olhar(s, 960, lerp(560, 640, prog(t, t0, pw(18, 'seen'))), z), { vig: 1.35 });
  }

  // ================================================================ 18. "...a opressão sobre o meu povo no Egito..."
  // memória em sépia: o povo carregando tijolos junto de um muro, curvado e cansado (sem violência)
  function scEgito(t) {
    const t0 = pw(18, 'seen'), p = prog(t, t0, wtn(18, 'heard', 1, -0.04) + 1);
    let g = egito(t);
    [[-60, 0, 0.66, 2.1], [330, 1, 0.7, 0.6], [720, 2, 0.68, 3.3], [1110, 3, 0.72, 1.4], [1500, 4, 0.66, 2.7]].forEach(([x0, i, sc, ph]) => {
      const x = x0 + p * 220;
      g += trabalhador(x, 880 + (i % 2) * 22, sc, i, t, { anda: t * 3.2 + ph, lean: 9 });
    });
    const z = zl(E.inOut(p), 1.05, 1.16);
    return memoria(olhar(g, lerp(820, 1020, p), 560, z), t, t0);
  }

  // ================================================================ 18. "...e também tenho escutado o seu clamor."
  // a memória mais de perto: dois deles param e, no "clamor", levantam o rosto e gritam
  function scClamor(t) {
    const t0 = wtn(18, 'heard', 1, -0.04), tC = pw(18, 'crying'), sobe = E.out(prog(t, tC - 0.35, tC + 0.25));
    const grito = t > tC - 0.1 && t < fim(18) + 0.4 ? 0.6 + 0.3 * Math.sin(t * 9) : 0;
    let g = egito(t);
    g += trabalhador(760, 900, 0.95, 1, t, { sobe, open: grito, lean: lerp(9, 2, sobe) });
    g += trabalhador(1160, 920, 0.98, 3, t + 0.7, { sobe: E.out(prog(t, tC - 0.25, tC + 0.35)), open: grito * 0.9, lean: lerp(9, 2, sobe), flip: true });
    const z = zl(E.inOut(prog(t, t0, at(19))), 1.12, 1.32) + 0.04 * EZ.snap(prog(t, tC - 0.05, tC + 0.15));
    return memoria(olhar(g, 960, lerp(600, 560, sobe), z), t, t0, { semClarao: true });
  }

  // ================================================================ 19. "Visto. Escutado. Guarda essas duas palavras."
  // de volta ao fogo: um clarão e um empurrão de câmera em cada palavra
  function scDuas(t) {
    const tA = pw(19, 'seen'), tB = pw(19, 'heard');
    const fa = Math.max(0.35 * clamp(1 - Math.abs(t - tA - 0.2) / 0.5), 0.35 * clamp(1 - Math.abs(t - tB - 0.25) / 0.6));
    let s = paisagem(t, { y: 560, hx: 1100, hs: 0.95 }) + luzChao(960, 720, 900, 0.7 + 0.4 * fa);
    s += sarca(960, 880, 1.1, t, { fala: fa });
    const z = zl(E.inOut(prog(t, at(19), at(20))), 1.3, 1.62) + 0.1 * EZ.snap(prog(t, tA - 0.06, tA + 0.14)) + 0.1 * EZ.snap(prog(t, tB - 0.06, tB + 0.14));
    return quadro(olhar(s, 960, 680, z), { vig: 1.4 });
  }

  // ================================================================ 20. "Deus mandou Moisés de volta ao Egito. E Moisés fez duas perguntas."
  // Moisés de plano médio; no "Egito" olha para trás (para a esquerda); depois volta à sarça (Êx 3:10)
  function scVolta(t) {
    const t0 = at(20), tE = pw(20, 'egypt'), tB = pw(20, 'and'), tP = pw(20, 'questions');
    const tras = E.inOut(prog(t, tE - 0.3, tE + 0.2)) * (1 - E.inOut(prog(t, tB - 0.1, tB + 0.35)));
    let s = paisagem(t, { y: 560, hx: 700, hs: 0.8 }) + luzChao(1900, 760, 900, 0.75);
    s += sarca(1640, 930, 0.75, t, { fala: 0 });
    s += fig({ x: 800, y: 1080, s: 1.0, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2, lean: -2 * tras,
      face: { look: lerp2([0.9, -0.05], [-0.95, 0.05], tras), blink: piscar(t, 0.9), brow: [[lerp(-0.1, -0.45, tras), lerp(0.4, 0.6, tras)], [lerp(-0.1, -0.45, tras), lerp(0.4, 0.6, tras)]], curve: -0.25 * tras, tilt: -6 * tras },
      armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, at(21))), 1.12, 1.28) + 0.05 * EZ.snap(prog(t, tP - 0.06, tP + 0.14));
    return quadro(olhar(s, lerp(980, 880, tras), 600, z), { vig: 1.35 });
  }

  // ================================================================ 21. "A primeira: 'Quem sou eu?'"
  // de perto: Moisés põe a mão no peito e pergunta (Êx 3:11)
  function scQuem(t) {
    const t0 = at(21), tQ = pw(21, 'who'), fala = falaEntre(t, tQ, fim(21)), mao = E.inOut(prog(t, tQ - 0.5, tQ));
    let s = paisagem(t, { y: 520, hx: 600, hs: 0.8 }) + luzChao(1900, 640, 900, 0.75);
    const toR = lerp2([108, -128], [14, -250], mao);
    s += fig({ x: 840, y: 1110, s: 1.3, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.85, -0.15], blink: piscar(t, 0.15), brow: [[-0.45, 0.6], [-0.45, 0.6]], open: fala * 0.8, curve: -0.35, mw: 22 },
      armR: { to: toR, hand: 'mitt', front: mao > 0.3 } }).tudo;
    const z = zl(E.inOut(prog(t, t0, at(22))), 1.22, 1.42);
    return quadro(olhar(s, 900, 640, z), { vig: 1.35 });
  }

  // ================================================================ 22. "A segunda é a mesma de Jacó:"
  // memória: a luta de Jacó, em sépia
  function scLembra(t) {
    const t0 = at(22), z = zl(E.inOut(prog(t, t0, pw(22, 'what'))), 1.0, 1.15);
    return memoria(olhar(lutaLembrada(t), 960, 640, z), t, t0);
  }

  // ================================================================ 22. "'Qual é o nome dele?'"
  // Moisés estende a mão aberta para a sarça e pergunta; depois espera (Êx 3:13)
  function scQual(t) {
    const t0 = pw(22, 'what'), fala = falaEntre(t, t0, fim(22)), mao = E.out(prog(t, t0 - 0.1, t0 + 0.35));
    let s = paisagem(t, { y: 540, hx: 700, hs: 0.8 }) + luzChao(1900, 700, 900, 0.75);
    s += fig({ x: 820, y: 1130, s: 1.15, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2, lean: -2 * mao,
      face: { look: [0.9, -0.2], blink: piscar(t, 0.6), brow: [[-0.3, 0.75], [-0.3, 0.75]], open: fala * 0.85, curve: -0.1, mw: 22 },
      armR: { to: lerp2([108, -128], [196, -236], mao), hand: 'open' } }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(23, 'time'))), 1.2, 1.36);
    return quadro(olhar(s, 940, 640, z), { vig: 1.35 });
  }

  // ================================================================ 23. "Dessa vez veio resposta:"
  // o fogo cresce e a câmera entra nele, até o clarão que abre o cartão
  function scResposta(t) {
    const t0 = pw(23, 'time'), tR = pw(23, 'answer'), tE = pw(23, 'I');
    const fa = E.inOut(prog(t, tR - 0.3, tE));
    let s = paisagem(t, { y: 560, hx: 1000, hs: 0.95 }) + luzChao(960, 700, 900 + 300 * fa, 0.7 + 0.3 * fa);
    s += sarca(960, 900, 1.1, t, { fala: fa });
    s += `<g style="mix-blend-mode:screen">${brilho(960, 640, 1400, 0.6 * E.in(prog(t, tE - 0.6, tE)), 'jzGlowW')}</g>`;
    const [tx, ty] = tremor(t, tR, 6, 0.6);
    const z = zl(E.in(prog(t, t0, tE)), 1.1, 1.65);
    return quadro(olhar(s, 960, lerp(620, 680, prog(t, t0, tE)), z, tx, ty), { vig: 1.35 });
  }

  // ================================================================ 23. "'Eu Sou o que Sou.'" — o cartão do 1º nome
  const scNome = (t) => nomeCard(t, pw(23, 'I'), 1);

  // ================================================================ 23. "'Diga: Eu Sou me enviou a vocês.'"
  // os dois no quadro: o fogo termina a frase e Moisés escuta, de olhos abertos (Êx 3:14)
  function scEnviou(t) {
    const t0 = wtn(23, 'I', 3, -0.04), fala = voz(t, t0, fim(23));
    let s = paisagem(t, { y: 560, hx: 1500, hs: 0.8 }) + luzChao(1300, 720, 800, 0.7 + 0.25 * fala);
    s += sarca(1300, 900, 0.85, t, { fala });
    s += fig({ x: 700, y: 960, s: 0.85, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.9, -0.15], blink: piscar(t, 0.4), wide: 0.35, brow: [[-0.15, 0.7], [-0.15, 0.7]], curve: 0.05 }, armR: comVara }).tudo;
    const z = zl(E.inOut(prog(t, t0, at(24))), 1.2, 1.06);
    return quadro(olhar(s, lerp(900, 980, prog(t, t0, at(24))), 640, z), { vig: 1.35 });
  }

  // ================================================================ 24. "Moisés perguntou quem ele era."
  // o rosto de Moisés, com a luz do fogo de um lado
  function scPerguntou(t) {
    const t0 = at(24);
    let s = paisagem(t, { y: 520, hx: 600, hs: 0.8 }) + luzChao(1900, 640, 1000, 0.8);
    s += fig({ x: 860, y: 1230, s: 1.35, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2,
      face: { look: [0.85, -0.2], blink: piscar(t, 0.1), brow: [[-0.15, 0.4], [-0.15, 0.4]], curve: 0.1 } }).tudo;
    const z = zl(E.inOut(prog(t, t0, pw(24, 'god'))), 1.3, 1.45);
    return quadro(olhar(s, lerp(880, 920, prog(t, t0, pw(24, 'god'))), 620, z), { vig: 1.4 });
  }

  // ================================================================ 24. "Deus respondeu quem Deus é."
  // a câmera recua: a sarça acesa, Moisés pequeno de costas, e o monte atrás
  function scFinal(t) {
    const t0 = pw(24, 'god'), k = E.inOut(prog(t, t0, LIMITES[3]));
    let s = paisagem(t, { y: 600, hx: 1160, hs: 1.0, solX: 300, solY: 240 }) + luzChao(1160, 820, 800, 0.8);
    s += sarca(1160, 900, 0.62, t, { fala: 0.15 });
    s += costas({ x: 800, y: 1000, s: 0.62, c: DESCALCO, t, bob: Math.sin(t * 1.4) * 2, luz: [1, 0.85], armR: comVara, armL: { to: [-90, -140] } }).tudo;
    const z = zl(k, 1.55, 1.0);
    return quadro(olhar(s, lerp(1000, 1060, k), lerp(760, 560, k), z), { vig: 1.35 });
  }

  // ================================================================ som
  const som = [
    [LIMITES[2], 'vento_a', 0.22, at(15) - LIMITES[2]], [LIMITES[2] + 0.1, 'passos_terra', 0.25, at(15) - LIMITES[2]],
    [LIMITES[2] + 0.6, 'ovelha', 0.3], [pw(14, 'horeb') + 0.4, 'ovelha', 0.22], [pw(14, 'horeb'), 'brisa', 0.28, 3],
    [pw(15, 'sees'), 'whoosh2', 0.25],
    [pw(15, 'fire'), 'fogo_cai', 0.45], [pw(15, 'fire') + 0.2, 'fogo', 0.3, pw(18, 'seen') - pw(15, 'fire')], [pw(15, 'not'), 'tocha', 0.3],
    [at(16), 'passos_terra', 0.28, 1.4], [pw(16, 'voice'), 'riser', 0.3],
    [pw(16, 'moses'), 'tocha', 0.45], [pw(16, 'moses'), 'sino_grave', 0.3], [wtn(16, 'moses', 2), 'tocha', 0.45],
    [pw(17, 'sandals') + 0.1, 'pano', 0.3], [pw(17, 'sandals') + 0.65, 'passos_terra', 0.35, 0.4], [pw(17, 'for') + 0.65, 'passos_terra', 0.35, 0.4],
    [pw(17, 'ground'), 'sino_grave', 0.28],
    [pw(18, 'indeed'), 'tocha', 0.3],
    [pw(18, 'seen'), 'projetor', 0.3, at(19) - pw(18, 'seen')], [pw(18, 'seen') + 0.1, 'multidao', 0.2, at(19) - pw(18, 'seen')], [pw(18, 'crying'), 'clamor', 0.4],
    [at(19), 'fogo', 0.3, LIMITES[3] - at(19)], [pw(19, 'seen'), 'tambor', 0.45], [pw(19, 'heard'), 'tambor', 0.45],
    [pw(20, 'egypt'), 'whoosh2', 0.25], [pw(20, 'questions'), 'tinido_a', 0.25],
    [pw(21, 'who') - 0.4, 'pano', 0.25],
    [at(22), 'projetor', 0.28, pw(22, 'what') - at(22)], [at(22) + 0.25, 'agarra', 0.3],
    [pw(23, 'was'), 'riser', 0.4], [pw(23, 'answer'), 'fogo_cai', 0.4],
    [pw(23, 'I') + 0.3, 'carimbo', 0.45], [pw(23, 'I') + 0.3, 'sino_grave', 0.4],
    [wtn(23, 'I', 3), 'tocha', 0.3],
    [pw(24, 'god'), 'ceu_abre', 0.35],
  ];

  return { som, cenas: [
    { a: LIMITES[2], b: pw(14, 'near'), f: scDeserto, ref: [[LIMITES[2], 'Exodus 3:1']], cut: true },
    { a: pw(14, 'near'), b: at(15), f: scHorebe, ref: null, cut: true },
    { a: at(15), b: pw(15, 'fire'), f: scVe, ref: [[at(15), 'Exodus 3:2']], cut: true },
    { a: pw(15, 'fire'), b: at(16), f: scSarca, ref: null, cut: true },
    { a: at(16), b: pw(16, 'moses'), f: scChega, ref: [[at(16), 'Exodus 3:4']], cut: true },
    { a: pw(16, 'moses'), b: at(17), f: scChama, ref: null, cut: true },
    { a: at(17), b: pw(17, 'for'), f: scSandalia, ref: [[at(17), 'Exodus 3:5']], cut: true },
    { a: pw(17, 'for'), b: at(18), f: scDescalco, ref: null, cut: true },
    { a: at(18), b: pw(18, 'seen'), f: scVoz, ref: [[at(18), 'Exodus 3:7']], cut: true },
    { a: pw(18, 'seen'), b: wtn(18, 'heard', 1, -0.04), f: scEgito, ref: null, cut: true },
    { a: wtn(18, 'heard', 1, -0.04), b: at(19), f: scClamor, ref: null, cut: true },
    { a: at(19), b: at(20), f: scDuas, ref: null, cut: true },
    { a: at(20), b: at(21), f: scVolta, ref: [[at(20), 'Exodus 3:10']], cut: true },
    { a: at(21), b: at(22), f: scQuem, ref: [[at(21), 'Exodus 3:11']], cut: true },
    { a: at(22), b: pw(22, 'what'), f: scLembra, ref: [[at(22), 'Genesis 32:29']], cut: true },
    { a: pw(22, 'what'), b: pw(23, 'time'), f: scQual, ref: [[pw(22, 'what'), 'Exodus 3:13']], cut: true },
    { a: pw(23, 'time'), b: pw(23, 'I'), f: scResposta, ref: [[pw(23, 'time'), 'Exodus 3:14']], cut: true },
    { a: pw(23, 'I'), b: wtn(23, 'I', 3, -0.04), f: scNome, ref: null, cut: true, dark: true },
    { a: wtn(23, 'I', 3, -0.04), b: at(24), f: scEnviou, ref: null, cut: true },
    { a: at(24), b: pw(24, 'god'), f: scPerguntou, ref: null, cut: true },
    { a: pw(24, 'god'), b: LIMITES[3], f: scFinal, ref: null, cut: true },
  ] };
})();


// ====================================================================== bloco 4
// Bloco 4: o 2º nome, "Deus Todo-poderoso" (parte 4 do roteiro, frases 25 a 34; Gênesis 12, 17, 18 e 21).
// A tenda ao entardecer e Abrão sentado esperando; a noite das estrelas e a promessa aos 75 anos; "Dez anos. Vinte.
// Vinte e quatro.": a mesma tenda, o céu mudando a cada número e Abrão ficando mais velho e mais curvado; aos 99 anos a
// luz desce e ele levanta os olhos; o cartão do 2º nome; os nomes mudando (ABRÃO ganha um A, SARAI perde o I); Abraão
// cai com o rosto em terra e ri (Gn 17:17); Sara ri na entrada da tenda (Gn 18:12); a voz pergunta e a câmera afasta
// até a luz (Gn 18:14); Sara com o bebê e Abraão rindo (Gn 21:2); Isaque menino, e depois de costas olhando um monte.
const BLOCO_4 = (() => {
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // Abrão envelhecendo: k = 0 aos 75 anos (barba grisalha), 1 aos 99 (toda branca e mais comprida)
  const abr = (k) => ({ ...ABRAAO, hair: mix('#7E7266', ABRAAO.hair, k), browCol: mix('#5E554C', ABRAAO.browCol, k), beardLen: lerp(16, 34, k) });
  // cajado em pé, desenhado no mundo (de (x, y0) no alto até o chão em y1), antes do boneco, para a mão ficar por cima
  const cajado = (x, y0, y1) => `<line x1="${f1(x)}" y1="${f1(y0)}" x2="${f1(x + 6)}" y2="${f1(y1)}" ${stk(18)}/><line x1="${f1(x)}" y1="${f1(y0)}" x2="${f1(x + 6)}" y2="${f1(y1)}" stroke="#8A5A33" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M ${f1(x)} ${f1(y0)} Q ${f1(x - 2)} ${f1(y0 - 40)} ${f1(x + 30)} ${f1(y0 - 42)} Q ${f1(x + 52)} ${f1(y0 - 38)} ${f1(x + 46)} ${f1(y0 - 14)}" fill="none" ${stk(18)}/><path d="M ${f1(x)} ${f1(y0)} Q ${f1(x - 2)} ${f1(y0 - 40)} ${f1(x + 30)} ${f1(y0 - 42)} Q ${f1(x + 52)} ${f1(y0 - 38)} ${f1(x + 46)} ${f1(y0 - 14)}" fill="none" stroke="#8A5A33" stroke-width="9" stroke-linecap="round"/>`;
  // o bebê enrolado no pano (Gn 21:2): centro em (x, y), cabeça para a direita; s = 1: ~150 px
  const bebe = (x, y, s, t) => G(x, y, s, `<ellipse cx="-10" cy="4" rx="78" ry="40" fill="#F4EEE0" ${stk(6)}/><path d="M -60 -10 Q -20 10 30 -18 M -66 18 Q -20 36 26 14" fill="none" stroke="#D9CFBC" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M 30 -40 Q 90 -46 92 6 Q 88 44 34 40 Z" fill="#E8E0CE" ${stk(5)}/><circle cx="52" cy="0" r="30" fill="#D7A577" ${stk(5)}/>` +
    `<path d="M 40 -2 q 5 4 10 0 M 58 -2 q 5 4 10 0" fill="none" stroke="${C.d1}" stroke-width="3.5" stroke-linecap="round"/><path d="M 48 12 q 5 ${f1(3 + 2 * Math.sin(t * 3))} 10 0" fill="none" stroke="${C.d1}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="38" cy="10" rx="7" ry="4" fill="#E0606E" opacity="0.35"/>`, -8 + 3 * Math.sin(t * 2));
  // rostos
  const calmo = (t, seed, o = {}) => ({ blink: piscar(t, seed), lid: 0.2, ...o });
  const riso = (t, abre = 0.6, o = {}) => ({ blink: 0, eyes: 'feliz', curve: 0.85, open: abre, mw: 30, brow: [[-0.2, 0.5], [-0.2, 0.5]], ...o });

  // ------------------------------------------------------------------ a tenda (cenário das frases 25, 27 e 33)
  const TD = { x: 720, y: 880, s: 1.6 };
  function tendaCena(t, hora, o = {}) {
    let s = deserto(t, { hora, y: 600, seed: 52, solX: hora === 'dia' ? 1640 : 1560, solY: hora === 'dia' ? 170 : 430, lua: hora === 'noite' ? undefined : false, luaX: 1600, luaY: 160, tufos: true, pedras: false });
    if (hora === 'noite') s += estrelasN(t, { n: 170, yMax: 520, op: 0.8, seed: 44 });
    s += tenda(TD.x, TD.y, TD.s, t, { luz: o.luz ?? 0, noite: hora === 'noite' ? 1 : 0 });
    return s;
  }
  // Abrão sentado na frente da tenda, olhando o horizonte à direita. k: idade (0 a 1); o.lean, o.cajado
  function abraoSentado(t, k, o = {}) {
    const x = 940, y = 900, s = 0.74;
    let s_ = '';
    if (o.cajado) s_ += cajado(x + 150 * s, y - 230 * s, y + 6);
    const A = sentado({ x, y, s, c: abr(k), t, lean: o.lean || 0, tilt: o.tilt || 0, bob: Math.sin(t * 1.3) * 2,
      face: calmo(t, 2, { look: o.look || [0.75, -0.05], lid: lerp(0.15, 0.45, k), brow: [[-0.15 * k, 0.1], [-0.15 * k, 0.1]] }),
      armR: { to: o.cajado ? [150, -200] : [104, -214], hand: o.cajado ? 'fist' : 'mitt' }, armL: { to: [-96, -206] } });
    return s_ + A.tudo;
  }

  // ------------------------------------------------------------------ frase 25: "O segundo nome nasce de uma espera."
  function scEspera(t) {
    const t0 = at(25), t1 = at(26), p = E.inOut(prog(t, t0, t1 + 0.3));
    const s = tendaCena(t, 'tarde', { luz: 0.25 }) + abraoSentado(t, 0.05);
    return quadro(olhar(s, lerp(880, 960, p), lerp(620, 700, p), lerp(1.0, 1.32, p)), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 26: a promessa aos 75 anos, sob as estrelas (Gn 12:2, 4; 15:5)
  function scPromessa(t) {
    const t0 = at(26), tP = pw(26, 'nation'), tG = pw(26, 'great'), tE = pw(26, 'and'), tF = fim(26);
    const ceuK = E.inOut(prog(t, tG - 0.2, tP + 0.5)) * (1 - 0.5 * E.inOut(prog(t, tE - 0.3, tF)));
    let s = deserto(t, { hora: 'noite', y: 700, seed: 61, lua: false, pedras: false });
    s += estrelasN(t, { n: 260, yMax: 640, op: 0.55 + 0.45 * ceuK, seed: 26 });
    s += brilho(1180, -100, 700 + 300 * ceuK, 0.18 + 0.3 * ceuK, 'jzGlowW');
    s += tenda(420, 900, 1.5, t, { luz: 0.7, noite: 1 });
    // o braço sobe apontando as estrelas em "grande povo" e desce em "E ele esperou" (contorna o ombro por fora)
    const R = kf2(t, [[t0, [96, -150]], [tG - 0.3, [96, -150]], [tG + 0.05, [190, -270]], [tP + 0.2, [150, -440]], [tE - 0.3, [150, -440]], [tE + 0.05, [190, -270]], [tF, [100, -150]]]);
    const olha = kf(t, [[t0, -0.2], [tG - 0.2, -0.3], [tP, -0.95], [tE - 0.2, -0.9], [tF, 0.2]]);
    const a = fig({ x: 1120, y: 910, s: 0.8, c: abr(0), t, bob: Math.sin(t * 1.4) * 2, tilt: -6 * ceuK,
      face: calmo(t, 1, { look: [0.35, olha], lid: 0.1, wide: 0.25 * ceuK, curve: 0.2 * ceuK }), armR: { to: R, hand: 'mitt' }, armL: { to: [-100, -150] } });
    s += a.tudo;
    const cx = kf(t, [[t0, 1100], [tG - 0.2, 1100], [tP + 0.6, 1060], [tE - 0.3, 1060], [tF + 0.4, 1120]]);
    const cy = kf(t, [[t0, 600], [tG - 0.2, 590], [tP + 0.6, 420], [tE - 0.3, 430], [tF + 0.4, 600]]);
    const z = kf(t, [[t0, 1.28], [tG - 0.2, 1.34], [tP + 0.6, 0.96], [tE - 0.3, 1.0], [tF + 0.4, 1.3]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  // ------------------------------------------------------------------ frase 27: "Dez anos. Vinte. Vinte e quatro."
  // a mesma tenda; a cada número o céu troca (dia, tarde, noite), a câmera dá um empurrão e Abrão fica mais velho
  function scAnos(t) {
    const t0 = at(27), T = [pw(27, 'ten'), pw(27, 'twenty'), wtn(27, 'twentyfour', 1, -0.04)];
    const f = t < T[1] ? 0 : t < T[2] ? 1 : 2, tf = T[f], horas = ['dia', 'tarde', 'noite'];
    const k = [0.35, 0.68, 1][f];
    let s = tendaCena(t, horas[f], { luz: [0, 0.3, 0.85][f] });
    s += abraoSentado(t, k, { lean: [2, 6, 10][f], tilt: [0, 4, 10][f], look: [[0.75, -0.05], [0.7, 0.15], [0.55, 0.45]][f], cajado: f === 2 });
    const p = prog(t, tf, tf + 1.2), z = [1.02, 1.14, 1.28][f] + 0.06 * E.out(p) + 0.05 * (1 - EZ.snap(prog(t, tf, tf + 0.25)));
    const flash = t >= T[0] ? 0.55 * (1 - prog(t, tf, tf + 0.18)) : 0;
    return quadro(olhar(s, [900, 930, 950][f], [640, 680, 700][f], z) + (flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF6E0" opacity="${r3(flash)}"/>` : ''), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 28: aos 99 anos, Deus apareceu (Gn 17:1)
  function scNoventa(t) {
    const t0 = at(28), tA = pw(28, 'appeared'), tD = pw(28, 'said'), tEu = pw(28, 'I');
    const luz = E.inOut(prog(t, tA - 0.3, tA + 0.5)), fala = Math.sin(PI * prog(t, tD - 0.1, tEu + 0.2)) * 0.7;
    let s = deserto(t, { hora: 'dia', y: 580, seed: 71, solX: 300, solY: 160, pedras: false });
    s += tenda(420, 860, 1.5, t, {});
    s += luzDoCeu(t, 1300, { op: luz, fala, y: 900 });
    const x = 1000, y = 940, sc = 0.82, tr = 3 * luz * Math.sin(t * 23);
    s += cajado(x + 150 * sc + tr, y - 210 * sc, y + 6);
    const a = fig({ x, y, s: sc, c: abr(1), t, lean: lerp(9, 3, luz), bob: Math.sin(t * 1.2) * 2, tilt: lerp(10, -8, luz),
      face: { blink: luz > 0.3 ? 0 : piscar(t, 3), lid: 0.4 * (1 - luz), look: L2([0.1, 0.55], [0.7, -0.75], luz), wide: 0.75 * luz, open: 0.25 * luz, mouth: luz > 0.5 ? 'o' : undefined, brow: [[-0.2, 0.6 * luz], [-0.2, 0.6 * luz]] },
      armR: { to: [150 + tr / sc, -210], hand: 'fist' }, armL: { to: L2([-96, -150], [-130, -230], luz) } });
    s += a.tudo;
    const p = E.inOut(prog(t, t0, tA - 0.2)), q = E.inOut(prog(t, tA - 0.2, tEu));
    const cx = lerp(lerp(980, 1010, p), 1140, q), cy = lerp(lerp(640, 600, p), 470, q), z = lerp(lerp(1.3, 1.42, p), 1.02, q);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 29: ABRÃO ganha um A, SARAI perde o I (Gn 17:5, 15)
  function retrato(c, x, y, r, t, face, k = 1) {
    if (k <= 0.01) return '';
    const id = 'nd4R' + (UID++), s = (0.6 * r) / 100;
    const L = fig({ x: 0, y: 0.14 * r + 398 * s, s, c, t, noShadow: true, face });
    return G(x, y, k, `<circle r="${f1(r + 16)}" fill="#000" opacity="0.3" transform="translate(6 10)"/><circle r="${f1(r + 14)}" fill="url(#jzGold)" ${stk(6)}/>` +
      `<clipPath id="${id}"><circle r="${f1(r)}"/></clipPath><circle r="${f1(r)}" fill="#4A3440"/><g clip-path="url(#${id})">${brilho(0, -0.3 * r, 1.4 * r, 0.45)}${L.tudo}</g><circle r="${f1(r)}" fill="none" ${stk(6)}/>`);
  }
  function scNomes(t) {
    const t0 = pw(29, 'changed'), tA = pw(29, 'abram'), tA2 = pw(29, 'abraham'), tS = pw(29, 'sarai'), tS2 = pw(29, 'sarah');
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#1C1620"/>` + brilho(960, 470, 900, 0.22 + 0.04 * Math.sin(t * 2));
    const fs = 150, nome = (y, t1, pre, tsp, pos, sty) => {
      const k = EZ.over(prog(t, t1 - 0.1, t1 + 0.25)); if (k <= 0.01) return '';
      return G(1180, y, k, `<text x="0" y="0" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" fill="#FFF6E8" stroke="#1C1620" stroke-width="14" paint-order="stroke">${pre}<tspan ${sty}>${tsp}</tspan>${pos}</text>`);
    };
    // o A novo cresce dourado no meio do nome e empurra as letras; o I cai e some
    const kA = EZ.over(prog(t, tA2 - 0.05, tA2 + 0.35)), kI = E.inOut(prog(t, tS2 - 0.05, tS2 + 0.4));
    s += retrato(abr(1), 520, 330, 130, t, { blink: piscar(t, 2), look: [0.5, 0], curve: 0.3 + 0.4 * kA, eyes: kA > 0.6 ? 'feliz' : undefined }, EZ.over(prog(t, t0, t0 + 0.35)));
    s += nome(400, tA, 'ABRA', 'HA', 'M', `font-size="${f1(Math.max(0.1, fs * kA))}" fill="#FFD45C" opacity="${r3(clamp(kA * 2))}"`);
    s += retrato(SARA, 520, 650, 130, t, { blink: piscar(t, 5), look: [0.5, 0], curve: 0.3 + 0.4 * kI, eyes: kI > 0.6 ? 'feliz' : undefined }, EZ.over(prog(t, tS - 0.4, tS - 0.05)));
    s += nome(720, tS, 'SARA', 'I', `<tspan font-size="${f1(Math.max(0.1, fs * kI))}" fill="#FFD45C" opacity="${r3(clamp(kI * 2))}">H</tspan>`, `font-size="${f1(Math.max(0.1, fs * (1 - kI)))}" dy="${f1(90 * kI)}" fill="${mix('#FFF6E8', '#8A7A80', kI)}" opacity="${r3(1 - kI)}"`);
    const [tx, ty] = tremor(t, tA2, 8, 0.3), [ux, uy] = tremor(t, tS2, 6, 0.3);
    const z = lerp(1.0, 1.06, prog(t, t0, at(30))) + 0.03 * EZ.snap(prog(t, tA2, tA2 + 0.2)) * (1 - prog(t, tA2 + 0.2, tA2 + 0.8));
    return quadro(olhar(s, lerp(900, 930, prog(t, t0, at(30))), kf(t, [[t0, 450], [tS - 0.5, 450], [tS + 0.2, 520]]), z, tx + ux, ty + uy), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ frase 30: Abraão ouve, cai com o rosto em terra e ri (Gn 17:17)
  const AB = { x: 860, y: 930, s: 0.82 };
  function campoDia(t) {
    let s = deserto(t, { hora: 'dia', y: 560, seed: 83, solX: 200, solY: 150, pedras: false });
    s += tenda(260, 800, 1.2, t, {});
    return s;
  }
  function scOuve(t) {
    const t0 = at(30), tS = pw(30, 'know'), tC = pw(30, 'fell'), fala = t > seg(30) && t < pw(30, 'sarah') + 0.4 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 7)) : 0.15;
    let s = campoDia(t) + luzDoCeu(t, 1420, { op: 1, fala: t < tS ? fala : 0.15, y: 900 });
    const sur = E.inOut(prog(t, pw(30, 'son') - 0.1, pw(30, 'sarah') + 0.3));
    const a = fig({ x: AB.x, y: AB.y, s: AB.s, c: abr(1), t, lean: 4, bob: Math.sin(t * 1.2) * 2, tilt: -5,
      face: { blink: sur > 0.4 ? 0 : piscar(t, 4), look: L2([0.8, -0.5], [0.6, -0.2], sur), wide: 0.3 + 0.5 * sur, open: 0.15 + 0.25 * sur, mouth: 'o', brow: [[-0.25, 0.4 + 0.4 * sur], [-0.25, 0.4 + 0.4 * sur]] },
      armR: { to: L2([96, -150], [150, -230], sur), hand: 'open' }, armL: { to: L2([-96, -150], [-120, -220], sur) } });
    s += a.tudo;
    // "sabe o que Abraão fez?": a câmera empurra até o rosto
    const p = E.inOut(prog(t, tS - 0.2, tC - 0.2));
    const cx = lerp(lerp(1060, 1000, prog(t, t0, tS)), AB.x + 40, p), cy = lerp(560, AB.y - 330, p), z = lerp(lerp(1.0, 1.08, prog(t, t0, tS)), 1.75, p);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // prostrado: ajoelhado e curvado até o chão, girando no quadril (ang 0 = ajoelhado de pé, ~80 = rosto em terra)
  function prostrado(o, chao, ang) {
    const s = o.s, x = o.x, q = clamp(ang / 80, 0, 1), px = x + 6 * s, py = chao - 52 * s - 24 * s * q;
    const L = fig({ ...o, y: chao + 118 * s, noShadow: true }), id = 'b4pr' + (UID++);
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + py + 22 * s)}"/></clipPath>`;
    const rot = (inner) => `<g transform="rotate(${f1(ang)} ${f1(px)} ${f1(py)})">${inner}</g>`;
    const corpo = rot(`<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`);
    const hp = 40 * s + 85 * s * q, xb = x - 175 * s, xp = px - 25 * s * q, xf = px + (60 + 40 * q) * s;
    const barra = `<path d="M ${f1(xb)} ${f1(chao + 4 * s)} C ${f1(xb)} ${f1(chao - hp * 0.7)} ${f1(xp - 110 * s)} ${f1(chao - hp)} ${f1(xp)} ${f1(chao - hp)} C ${f1(xp + 50 * s)} ${f1(chao - hp)} ${f1(xf - 20 * s)} ${f1(chao - hp * 0.75)} ${f1(xf)} ${f1(chao - hp * 0.45 * (1 - q) - 30 * s * q)} L ${f1(xf)} ${f1(chao + 4 * s)} Z" fill="${shade(o.c.robe, 0.94)}" ${stk(6.5 * s)}/>`;
    const sombra = `<ellipse cx="${f1(x + 60 * s * q)}" cy="${f1(chao + 4 * s)}" rx="${f1((180 + 120 * q) * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
    return clip + sombra + corpo + barra + rot(L.cabeca + L.bracoL + L.bracoR);
  }
  function scCai(t) {
    const tC = pw(30, 'fell'), tT = pw(30, 'facedown'), tR = pw(30, 'laughed'), tF = at(31);
    const cv = E.inOut(prog(t, tC, tC + 0.55)), ri = prog(t, tR - 0.1, tR + 0.15);
    const sac = ri > 0 ? Math.abs(Math.sin((t - tR) * 15)) * ri : 0;
    let s = campoDia(t) + luzDoCeu(t, 1420, { op: 0.8, fala: 0.15, y: 900 });
    const X = 820, CH = 930, S = 0.82;
    s += prostrado({ x: X, s: S, c: abr(1), t, bob: -6 * sac,
      face: ri > 0.3 ? riso(t, 0.5 + 0.4 * sac, { look: [0.6, 0.6] }) : { blink: cv > 0.5 ? 1 : piscar(t, 5), wide: 0.4 * (1 - cv), look: [0.6, -0.3] },
      armR: { to: kf2(cv, [[0, [96, -150]], [0.5, [150, -320]], [1, [108, -468]]]), hand: 'mitt' }, armL: { to: kf2(cv, [[0, [-96, -150]], [0.5, [-175, -320]], [1, [-112, -466]]]), hand: 'mitt' } }, CH, 80 * cv - 4 * sac);
    // a poeira onde as mãos e o rosto batem no chão
    const pp = prog(t, tC + 0.45, tC + 1.4);
    if (pp > 0 && pp < 1) for (let i = 0; i < 4; i++) s += puff(X + 260 * S + i * 70 + pp * 70 * (i - 1.5), CH - 10 - pp * 30, 26 + 40 * pp, 0.7 * (1 - pp), t, i, '#E8D6B4');
    const [tx, ty] = tremor(t, tC + 0.45, 10, 0.35);
    const z = kf(t, [[tC, 1.25], [tC + 0.5, 1.12, EZ.snap], [tT + 0.4, 1.2], [tR, 1.26], [tF, 1.42]]);
    const cx = kf(t, [[tC, 900], [tC + 0.6, 1000], [tF, 1060]]), cy = kf(t, [[tC, 640], [tC + 0.6, 720], [tF, 740]]);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frases 31 e 32: Sara ri na entrada da tenda; a voz pergunta (Gn 18:10-14)
  const TS = { x: 900, y: 880, s: 1.6 }, SA = { x: 905, y: 880, s: 0.62 };
  function tendaSara(t, o = {}) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 91, solX: 1700, solY: 380, pedras: false });
    s += tenda(TS.x, TS.y, TS.s, t, { luz: 0.2 });
    s += luzDoCeu(t, 1520, { op: o.luz || 0, fala: o.fala || 0, y: 860 });
    const ri = o.ri || 0, sac = Math.abs(Math.sin(t * 15)) * ri, mao = o.mao ?? ri, sp = o.susto || 0;
    const R = L2([92, -150], [30, -330], mao);
    const a = fig({ x: SA.x, y: SA.y, s: SA.s, c: SARA, t, lean: -3 * sac, bob: -5 * sac, tilt: 4 * sac + 6 * ri * (1 - sp),
      face: ri > 0.3 && sp < 0.5 ? riso(t, 0.3 + 0.3 * sac, { look: [0.6, 0.1] }) : { blink: sp > 0.3 ? 0 : piscar(t, 6), look: L2([0.6, 0.1], [0.75, -0.6], sp), wide: 0.8 * sp, open: 0.2 * sp, mouth: sp > 0.5 ? 'o' : undefined, brow: [[-0.2, 0.7 * sp], [-0.2, 0.7 * sp]] },
      armR: { to: R, hand: 'mitt', front: true }, armL: { to: [-92, -150] } });
    return s + a.tudo;
  }
  function scSara(t) {
    const t0 = at(31), tR = pw(31, 'laugh'), p = E.inOut(prog(t, t0, at(32) + 0.2));
    const ri = E.inOut(prog(t, tR - 0.25, tR + 0.25));
    const s = tendaSara(t, { ri });
    return quadro(olhar(s, lerp(960, SA.x + 20, p), lerp(620, SA.y - 250, p), lerp(1.05, 1.8, p)), { vig: 1.3 });
  }
  function scImpossivel(t) {
    const t0 = at(32), tP = pw(32, 'asked'), tX = pw(32, 'anything'), tF = fim(32);
    const sp = E.inOut(prog(t, tP - 0.2, tP + 0.4)), ri = 1 - sp;
    const fala = falaEntre(t, tX, tF) > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 7)) : 0.1;
    const luz = E.inOut(prog(t, tP - 0.3, tX));
    const s = tendaSara(t, { ri, mao: ri, susto: sp, luz, fala: fala * luz });
    // começa no rosto dela e afasta até a luz aparecer inteira
    const p = E.inOut(prog(t, tP - 0.1, tF + 0.3));
    return quadro(olhar(s, lerp(SA.x + 20, 1200, p), lerp(SA.y - 250, 470, p), lerp(1.8, 1.0, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 33: "No ano seguinte, nasceu Isaque." (Gn 21:2)
  function scIsaque(t) {
    const t0 = at(33), tN = pw(33, 'born'), tI = pw(33, 'isaac'), p = E.inOut(prog(t, t0 + 0.2, at(34) + 0.2));
    let s = deserto(t, { hora: 'aurora', y: 600, seed: 33, solX: 1560, solY: 470, pedras: false });
    s += tenda(520, 820, 1.3, t, {});
    const x = 900, y = 880, sc = 0.72;
    const S = sentado({ x, y, s: sc, c: SARA, t, tilt: 10, face: riso(t, 0.15, { look: [0.1, 0.6], curve: 0.6, open: 0 }),
      armR: { to: [56, -190], hand: 'mitt', front: true }, armL: { to: [-60, -214], hand: 'mitt', front: true } });
    const by = y + 140 * sc - 214 * sc;
    s += S.sombra + S.corpo + S.cabeca + S.joelhos + bebe(x - 4, by, 0.75 * sc * 1.25, t) + S.bracoL + S.bracoR;
    const ri = prog(t, tI - 0.2, tI + 0.2), sac = Math.abs(Math.sin(t * 13)) * ri;
    s += fig({ x: 1190, y: 900, s: 0.8, c: abr(1), t, lean: -8 - 2 * sac, tilt: -8, bob: -3 * sac,
      face: riso(t, 0.35 + 0.35 * sac, { look: [-0.7, 0.5] }), armR: { to: [104, -160] }, armL: { to: L2([-110, -160], [-170, -250], ri), hand: 'open' } }).tudo;
    s += brilho(x, by, 260, 0.35 * prog(t, tN - 0.2, tN + 0.6), 'jzGlowW');
    return quadro(olhar(s, lerp(x, 1030, p), lerp(by - 20, 620, p), lerp(2.1, 1.1, p)), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 34: "Guarda esse menino. Ele ainda vai subir um monte."
  function scMenino(t) {
    const t0 = at(34), t1 = pw(34, 'hes'), p = E.out(prog(t, t0, t1));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 13, solX: 1600, solY: 170, pedras: false });
    s += tenda(380, 840, 1.3, t, {});
    const x = lerp(860, 960, p), vira = E.inOut(prog(t, t0 + 0.3, t0 + 0.8));
    s += fig({ x, y: 920, s: 0.66, c: ISAQUE, t, walk: p < 0.95 ? t * 9 : null, bob: Math.sin(t * 2) * 2,
      face: { ...riso(t, 0.25, { look: L2([0.8, 0], [0.1, 0.05], vira) }), eyes: vira > 0.5 ? undefined : 'feliz', blink: piscar(t, 8), curve: 0.7 },
      armR: { to: L2([110, -130], [120, -170], vira) }, armL: { to: [-110, -130] } }).tudo;
    return quadro(olhar(s, lerp(900, x, p), lerp(640, 920 - 0.66 * 360, p), lerp(1.25, 1.85, E.inOut(prog(t, t0, t1)))), { vig: 1.2 });
  }
  function scMonte(t) {
    const t0 = pw(34, 'hes'), tM = pw(34, 'mountain'), t1 = LIMITES[4], p = E.inOut(prog(t, t0, t1));
    let s = ceu('tarde', t, { solX: 1700, solY: 520 });
    // o monte ao longe, maior que os outros, escurecendo devagar
    const esc = prog(t, tM - 0.3, t1);
    s += montanhas(t, { hora: 'tarde', y: 640, alto: 0.5, seed: 8, vales: [1300] });
    s += `<path d="M 700 660 Q 980 560 1180 340 Q 1290 236 1400 330 Q 1600 520 1900 660 Z" fill="${mix('#8C6A5C', '#4A3640', esc)}" ${stk(6, shade('#4A3640', 0.7))}/>`;
    s += `<path d="M 1290 252 Q 1250 330 1180 400 M 1330 270 Q 1380 340 1460 400" fill="none" stroke="${mix('#B08A78', '#5E4652', esc)}" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    const A = areia('tarde');
    s += `<path d="M -700 700 Q 300 660 1000 720 Q 1800 780 2620 700 L 2620 1600 L -700 1600 Z" fill="${A[1]}" ${stk(5, shade(A[1], 0.8))}/>`;
    s += `<path d="M -700 860 Q 400 780 960 820 Q 1500 860 2620 800 L 2620 1600 L -700 1600 Z" fill="${A[2]}" ${stk(5, shade(A[2], 0.75))}/>`;
    s += costas({ x: 900, y: 880, s: 0.56, c: ISAQUE, t, bob: Math.sin(t * 1.5) * 2, tilt: 4, luz: [1, 0.6], armL: { to: [-104, -140] }, armR: { to: [104, -140] } }).tudo;
    s += tinta('#5A3A50', 0.25 * esc);
    return quadro(olhar(s, lerp(930, 1120, p), lerp(700, 520, p), lerp(1.55, 1.0, p)), { vig: 1.4 });
  }

  const som = [
    [at(25), 'vento_a', 0.25, at(26) - at(25)],
    [at(26), 'grilos', 0.2, at(27) - at(26)], [pw(26, 'nation') - 0.2, 'ceu_abre', 0.35],
    [pw(27, 'ten'), 'whoosh2', 0.35], [pw(27, 'twenty'), 'whoosh2', 0.35], [wtn(27, 'twentyfour', 1, -0.04), 'whoosh2', 0.35], [wtn(27, 'twentyfour', 1), 'grilos', 0.2, at(28) - wtn(27, 'twentyfour', 1)],
    [at(28), 'vento_a', 0.2, pw(28, 'I') - at(28)], [pw(28, 'appeared') - 0.3, 'ceu_abre', 0.45],
    [pw(28, 'I') + 0.3, 'carimbo', 0.45], [pw(28, 'I') + 0.3, 'sino_grave', 0.3],
    [pw(29, 'abram') - 0.1, 'whoosh2', 0.25], [pw(29, 'abraham'), 'tinido_a', 0.35], [pw(29, 'sarai') - 0.1, 'whoosh2', 0.25], [pw(29, 'sarah'), 'tinido_a', 0.3],
    [at(30), 'brisa', 0.2, pw(30, 'fell') - at(30)], [pw(30, 'fell') + 0.45, 'baque', 0.45],
    [at(31), 'pano', 0.3],
    [pw(32, 'asked') - 0.3, 'ceu_abre', 0.4],
    [at(33), 'passaros', 0.25, at(34) - at(33)], [pw(33, 'born'), 'sino_grave', 0.25],
    [pw(34, 'hes'), 'vento_a', 0.3, LIMITES[4] - pw(34, 'hes')], [pw(34, 'mountain'), 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: at(25), b: at(26), f: scEspera, ref: null, cut: true },
    { a: at(26), b: at(27), f: scPromessa, ref: [[at(26), 'Genesis 12:4']], cut: true, dark: true },
    { a: at(27), b: at(28), f: scAnos, ref: null, cut: true },
    { a: at(28), b: pw(28, 'I'), f: scNoventa, ref: [[at(28), 'Genesis 17:1']], cut: true },
    { a: pw(28, 'I'), b: pw(29, 'changed'), f: (t) => nomeCard(t, pw(28, 'I'), 2, { heb: pw(28, 'el'), tempos: [pw(28, 'god'), pw(28, 'almighty')] }), ref: null, cut: true, dark: true },
    { a: pw(29, 'changed'), b: at(30), f: scNomes, ref: [[pw(29, 'changed'), 'Genesis 17:5']], cut: true, dark: true },
    { a: at(30), b: pw(30, 'fell'), f: scOuve, ref: [[at(30), 'Genesis 17:17']], cut: true },
    { a: pw(30, 'fell'), b: at(31), f: scCai, ref: null, cut: true },
    { a: at(31), b: at(32), f: scSara, ref: [[at(31), 'Genesis 18:12']], cut: true },
    { a: at(32), b: at(33), f: scImpossivel, ref: [[at(32), 'Genesis 18:14']] },
    { a: at(33), b: at(34), f: scIsaque, ref: [[at(33), 'Genesis 21:2']], cut: true },
    { a: at(34), b: pw(34, 'hes'), f: scMenino, ref: null, cut: true },
    { a: pw(34, 'hes'), b: LIMITES[4], f: scMonte, ref: null, cut: true },
  ] };
})();


// ====================================================================== bloco 5
// Bloco 5: o 3º nome, "o Senhor que os cura" (parte 5 do roteiro, frases 35 a 42; Êxodo 15:22-26).
// A vasilha vazia na areia quente; o povo saindo do mar Vermelho; o deserto de Sur (a placa); três dias andando e a
// vasilha que não tem mais nada; Mara: um homem ajoelha, bebe e cospe a água amarga; o povo reclama com Moisés ("Que
// beberemos?"); Moisés clama com os braços para o céu; a luz mostra um arbusto; ele joga o arbusto na água, a água
// muda de cor e fica boa; o cartão do 3º nome; e a água boa de perto, com um homem bebendo.
const BLOCO_5 = (() => {
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // ajoelhado e curvado para a frente, girando no quadril (ang 0 = ajoelhado de pé; positivo curva para a direita)
  function ajoelhado(o, chao, ang) {
    const s = o.s, x = o.x, q = clamp(Math.abs(ang) / 80, 0, 1), px = x + 6 * s, py = chao - 52 * s - 24 * s * q;
    const L = fig({ ...o, y: chao + 118 * s, noShadow: true }), id = 'b5aj' + (UID++);
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + py + 22 * s)}"/></clipPath>`;
    const rot = (inner) => `<g transform="rotate(${f1(ang)} ${f1(px)} ${f1(py)})">${inner}</g>`;
    const corpo = rot(`<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`);
    const hp = 40 * s + 85 * s * q, xb = x - 175 * s, xp = px - 25 * s * q, xf = px + (60 + 40 * q) * s;
    const barra = `<path d="M ${f1(xb)} ${f1(chao + 4 * s)} C ${f1(xb)} ${f1(chao - hp * 0.7)} ${f1(xp - 110 * s)} ${f1(chao - hp)} ${f1(xp)} ${f1(chao - hp)} C ${f1(xp + 50 * s)} ${f1(chao - hp)} ${f1(xf - 20 * s)} ${f1(chao - hp * 0.75)} ${f1(xf)} ${f1(chao - hp * 0.45 * (1 - q) - 30 * s * q)} L ${f1(xf)} ${f1(chao + 4 * s)} Z" fill="${shade(o.c.robe, 0.94)}" ${stk(6.5 * s)}/>`;
    const sombra = `<ellipse cx="${f1(x + 60 * s * q)}" cy="${f1(chao + 4 * s)}" rx="${f1((180 + 120 * q) * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
    // ponto do corpo (coordenadas do boneco) no mundo, já girado: para a cusparada sair da boca
    const ponto = (lx, ly) => { const X = x + lx * s - px, Y = chao + 118 * s + ly * s - py, a = (ang * PI) / 180; return [px + X * Math.cos(a) - Y * Math.sin(a), py + X * Math.sin(a) + Y * Math.cos(a)]; };
    return { tudo: clip + sombra + corpo + barra + rot(L.cabeca + L.bracoL + L.bracoR), ponto };
  }
  // vasilha de couro na mão (prop): ângulo fixo em relação ao corpo, não ao antebraço
  const vasMao = (rot, o = {}) => (x, y) => vasilha(x + 6, y - 20, o.s || 0.62, rot, o);
  // arbusto na mão, preso pela raiz
  const arbMao = (t) => (x, y) => arbusto(x, y + 30, 0.3, t, 4);
  // a água de Mara: amarga (verde, parada) que vira boa (azul, com brilho). k: 0 amarga, 1 boa
  const agua = (x, y, s, t, k, bri = 0) => fonte(x, y, s, t, { amarga: true }) + (k > 0.01 ? OP(k, fonte(x, y, s, t, { brilho: bri })) : '');
  const caras = {
    cansado: (t, o = {}) => ({ blink: piscar(t, 3), lid: 0.5, sweat: 1, curve: -0.25, brow: [[-0.3, 0.2], [-0.3, 0.2]], ...o }),
    nojo: (o = {}) => ({ blink: 0.85, curve: -0.9, open: 0.25, mw: 30, brow: [[0.8, -0.3], [0.8, -0.3]], ...o }),
    feliz: (o = {}) => ({ blink: 0, eyes: 'feliz', curve: 0.8, open: 0.3, ...o }),
  };
  // gente andando para a direita (figurantes leves): fileiras do fundo para a frente
  function caminhada(t, t0, o) {
    let s = '';
    o.fileiras.forEach(([y, sc, x0, n, dx], f) => {
      for (let j = 0; j < n; j++) {
        const i = f * 10 + j + (o.seed || 0), ph = i * 1.7, x = x0 + j * dx + (o.v || 60) * (t - t0) + Math.sin(i * 3.1) * 20;
        s += figP(x, y, sc, POVO(i), t, { bob: -Math.abs(Math.sin(t * (o.passo || 6) + ph)) * 7 * sc, olhar: 0.7, sil: o.sil });
      }
    });
    return s;
  }

  // ------------------------------------------------------------------ frase 35: "O terceiro nome nasce com sede."
  function scSede(t) {
    const t0 = LIMITES[4], p = E.inOut(prog(t, t0, at(36) + 0.2));
    let s = deserto(t, { hora: 'dia', y: 560, seed: 35, solX: 1180, solY: 140, pedras: false, tufos: false });
    s += brilho(1180, 140, 560 + 40 * Math.sin(t * 3), 0.55, 'jzGlowW');
    // a areia rachada de sol
    [[700, 880, 790, 900, 860, 870, 930, 895], [1010, 920, 1100, 950, 1190, 930, 1260, 960], [820, 980, 900, 1010, 990, 990]].forEach((P) => {
      let d = `M ${P[0]} ${P[1]}`; for (let i = 2; i < P.length; i += 2) d += ` L ${P[i]} ${P[i + 1]}`;
      s += `<path d="${d}" fill="none" stroke="#A88458" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    s += `<ellipse cx="975" cy="878" rx="120" ry="16" fill="#000" opacity="0.18"/>` + vasilha(960, 830, 1.1, 78, { vazia: true });
    return quadro(olhar(s, 960, lerp(560, 760, p), lerp(1.0, 1.5, p)), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 36: do mar Vermelho ao deserto de Sur (Êx 15:22)
  function scSaida(t) {
    const t0 = at(36), t1 = pw(36, 'walked'), p = E.inOut(prog(t, t0, t1 + 0.2));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 36, pedras: false, tufos: false });
    // o mar ficou para trás, à esquerda
    const id = 'b5mar' + (UID++);
    s += `<clipPath id="${id}"><path d="M -700 590 L 560 590 C 660 700 560 820 420 1300 L -700 1300 Z"/></clipPath><g clip-path="url(#${id})">${mar(t, 590, 'day')}</g>`;
    s += `<path d="M 560 590 C 660 700 560 820 420 1300" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`;
    s += caminhada(t, t0, { seed: 3, v: 70, fileiras: [[700, 0.42, 520, 7, 95], [780, 0.52, 470, 6, 120], [870, 0.62, 430, 5, 150]] });
    const mx = 1240 + 70 * (t - t0);
    s += fig({ x: mx, y: 950, s: 0.74, c: MOISES, t, walk: t * 4.2, face: { blink: piscar(t, 4), look: [0.7, -0.1], lid: 0.15 },
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-84, -150] } }).tudo;
    return quadro(olhar(s, lerp(780, 1260, p), lerp(640, 660, p), lerp(1.18, 1.05, p)), { vig: 1.1 });
  }
  function scSur(t) {
    const t0 = pw(36, 'walked'), tG = pw(36, 'remember'), tS = pw(36, 'shur'), tF = at(37);
    let s = deserto(t, { hora: 'dia', y: 560, seed: 37, solX: 1500, solY: 160, pedras: false });
    s += caminhada(t, t0, { seed: 20, v: 14, passo: 5, fileiras: [[640, 0.2, 640, 9, 34], [660, 0.24, 610, 8, 40]] });
    s += placa(1380, 960, 'SHUR', prog(t, tS - 0.45, tS + 0.05), { s: 1.2 });
    const z = kf(t, [[t0, 1.0], [tG, 1.06], [tF, 1.38]]), cx = kf(t, [[t0, 900], [tG, 940], [tF, 1290]]), cy = kf(t, [[t0, 600], [tG, 610], [tF, 700]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 37: "Três dias andando, e nada de água."
  function scTres(t) {
    const t0 = at(37), tN = pw(37, 'no'), tA = pw(37, 'water'), tF = at(38), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 38, solX: 1500, solY: 130, pedras: false });
    s += brilho(1500, 130, 600, 0.5, 'jzGlowW');
    s += caminhada(t, t0, { seed: 40, v: 30, passo: 4, fileiras: [[700, 0.36, 300, 6, 120]] });
    const anda = t < tN - 0.5, ergue = E.inOut(prog(t, tN - 0.5, tN + 0.1)), vira = E.inOut(prog(t, tN - 0.1, tN + 0.4));
    const sacode = t > tA ? Math.sin((t - tA) * 26) * 14 * (1 - prog(t, tA + 0.5, tA + 0.8)) : 0;
    const R = kf2(ergue, [[0, [96, -150]], [0.5, [190, -280]], [1, [72, -372]]]);
    s += fig({ x: 960 + (anda ? 30 * (t - t0) : 30 * (tN - 0.5 - t0)), y: 950, s: 0.9, c: POVO(4), t, walk: anda ? t * 3.2 : null, tilt: -12 * ergue,
      face: caras.cansado(t, { look: L2([0.5, 0.1], [0.2, -0.8], ergue), blink: ergue > 0.6 ? 0.6 : piscar(t, 3), open: 0.3 * ergue, mouth: ergue > 0.6 ? 'o' : undefined }),
      armR: { to: R, hand: 'mitt', front: true, prop: vasMao(lerp(0, 145, vira) + sacode, { vazia: true }) }, armL: { to: [-92, -150] } }).tudo;
    return quadro(olhar(s, 960, lerp(640, 570, p), lerp(1.0, 1.45, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 38: em Mara, a água era amarga (Êx 15:23)
  function scMara(t) {
    const t0 = at(38), tM = pw(38, 'marah'), tA = pw(38, 'water'), tX = pw(38, 'bitter'), tF = at(39);
    let s = deserto(t, { hora: 'dia', y: 600, seed: 39, pedras: false });
    s += multidao(t, { x0: 140, x1: 560, y0: 760, y1: 800, fileiras: 2, n: 3, s0: 0.42, s1: 0.5, c: POVO, seed: 12, olhar: 0.8 });
    s += placa(1560, 900, 'MARAH', prog(t, tM - 0.35, tM + 0.15), { s: 0.95 });
    s += agua(1180, 900, 0.95, t, 0);
    const bebe = E.inOut(prog(t, t0 + 0.2, tA)), cospe = E.out(prog(t, tX - 0.05, tX + 0.2));
    const ang = 36 * bebe * (1 - cospe) - 10 * cospe;
    const A = ajoelhado({ x: 800, s: 0.85, c: POVO(1), t,
      face: cospe > 0.3 ? caras.nojo({ look: [0.7, 0.1] }) : { blink: bebe > 0.8 ? 1 : piscar(t, 2), look: [0.7, 0.3], lid: 0.3 },
      armR: { to: kf2(bebe * (1 - cospe), [[0, [96, -150]], [0.5, [170, -250]], [1, [70, -350]]]), hand: 'mitt', front: true }, armL: { to: [-92, -160], hand: 'mitt' } }, 910, ang);
    s += A.tudo;
    // a cusparada: umas gotas saindo da boca para a frente
    const pc = prog(t, tX + 0.02, tX + 0.55);
    if (pc > 0 && pc < 1) { const [bx, by] = A.ponto(30, -335); for (let i = 0; i < 5; i++) { const u = pc * (0.8 + i * 0.08); s += `<circle cx="${f1(bx + 30 + u * (150 + i * 30))}" cy="${f1(by + u * (i * 12 - 20) + u * u * 160)}" r="${f1(13 - i)}" fill="#8E9A64" ${stk(3)} opacity="${r3(1 - pc)}"/>`; } }
    const [tx, ty] = tremor(t, tX, 6, 0.25);
    const z = kf(t, [[t0, 1.0], [tM + 0.3, 1.05], [tX - 0.2, 1.3], [tF, 1.5]]), cx = kf(t, [[t0, 1060], [tM + 0.3, 1100], [tX - 0.2, 900], [tF, 880]]), cy = kf(t, [[t0, 660], [tX - 0.2, 660], [tF, 650]]);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 39: o povo reclama: "Que beberemos?" (Êx 15:24)
  function scReclama(t) {
    const t0 = at(39), tR = pw(39, 'complained'), tQ = pw(39, 'what'), tF = at(40);
    const rk = prog(t, tR - 0.3, tR + 0.2);
    let s = deserto(t, { hora: 'dia', y: 600, seed: 40, pedras: false });
    s += multidao(t, { x0: 60, x1: 1120, y0: 770, y1: 960, fileiras: 3, n: 6, s0: 0.5, s1: 0.78, c: POVO, seed: 21, olhar: 0.8,
      bracos: (i, tt) => rk * (0.45 + 0.45 * Math.sin(tt * 6 + i * 1.3)), boca: (i, tt) => rk * Math.abs(Math.sin(tt * 9 + i * 1.7)) });
    const w = E.inOut(prog(t, tQ - 0.2, tQ + 0.3));
    s += fig({ x: 1460, y: 950, s: 0.86, c: MOISES, t, tilt: 4 * w, lean: -3 * w,
      face: { blink: piscar(t, 7), look: [-0.75, 0.05], wide: 0.25 + 0.35 * w, brow: [[-0.5, 0.4 + 0.3 * w], [-0.5, 0.4 + 0.3 * w]], curve: -0.4 },
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: L2([-92, -150], [-150, -230], w), hand: 'mitt' } }).tudo;
    const z = kf(t, [[t0, 1.12], [tQ - 0.2, 1.18], [tQ + 0.3, 1.55, EZ.snap], [tF, 1.6]]), cx = kf(t, [[t0, 640], [tQ - 0.2, 700], [tQ + 0.3, 1400, EZ.snap], [tF, 1410]]), cy = kf(t, [[t0, 660], [tQ - 0.2, 660], [tQ + 0.3, 610, EZ.snap], [tF, 610]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 40: Moisés clama; Deus mostra um arbusto; a água fica boa (Êx 15:25)
  function scClama(t) {
    const t0 = at(40), tF = pw(40, 'god'), up = E.inOut(prog(t, t0 + 0.05, t0 + 0.6));
    let s = deserto(t, { hora: 'dia', y: 780, seed: 41, pedras: false, tufos: false });
    s += luzDoCeu(t, 1100, { op: 0.35 * prog(t, t0 + 0.6, tF), y: 900 });
    const grita = up > 0.5 ? 0.35 + 0.35 * Math.abs(Math.sin(t * 7)) : 0;
    s += fig({ x: 960, y: 1010, s: 0.95, c: MOISES, t, tilt: -8 * up,
      face: { blink: 0, look: [0.1, -0.9], open: grita, curve: -0.2, brow: [[-0.5, 0.5], [-0.5, 0.5]] },
      armR: { to: kf2(up, [[0, [96, -150]], [0.5, [190, -300]], [1, [160, -440]]]), hand: 'open' }, armL: { to: kf2(up, [[0, [-96, -150]], [0.5, [-190, -300]], [1, [-160, -440]]]), hand: 'open' } }).tudo;
    const p = E.inOut(prog(t, t0, tF + 0.2));
    return quadro(olhar(s, 960, lerp(660, 520, p), lerp(1.3, 1.02, p)), { vig: 1.2 });
  }
  function scArbusto(t) {
    const t0 = pw(40, 'god'), tM = pw(40, 'showed'), tF = wtn(40, 'moses', 2, -0.04), p = E.inOut(prog(t, tM - 0.1, tF));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 39, pedras: false });
    s += agua(1020, 960, 0.9, t, 0);
    s += luzDoCeu(t, 1360, { op: prog(t, tM - 0.3, tM + 0.3), y: 880, fala: 0.3 });
    s += arbusto(1360, 880, 0.45, t, 7);
    const vira = E.inOut(prog(t, tM, tM + 0.5));
    s += fig({ x: 640, y: 940, s: 0.82, c: MOISES, t, face: { blink: piscar(t, 3), look: L2([0, -0.6], [0.8, 0.1], vira), wide: 0.3 * vira },
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-92, -150] } }).tudo;
    return quadro(olhar(s, lerp(760, 1180, p), lerp(640, 680, p), lerp(1.3, 1.35, p)), { vig: 1.1 });
  }
  function scJoga(t) {
    const t0 = wtn(40, 'moses', 2, -0.04), tJ = pw(40, 'threw'), tN = pw(40, 'into'), tA = wtn(40, 'water', 2), tB = pw(40, 'sweet'), tF = pw(41, 'god');
    const PX = 1120, PY = 920;
    const tSolta = tJ + 0.12, tCai = tN + 0.1;
    let s = deserto(t, { hora: 'dia', y: 600, seed: 39, pedras: false });
    const kb = E.inOut(prog(t, tA - 0.1, tB + 0.1)), bri = 0.7 * prog(t, tB - 0.1, tB + 0.3) * (1 - 0.4 * prog(t, tB + 0.5, tF));
    s += agua(PX, PY, 1.0, t, kb, bri);
    // o arbusto: na mão até soltar; depois um arco até a água; depois afunda
    if (t >= tSolta) {
      const u = clamp(prog(t, tSolta, tCai)), x = lerp(790, PX, u), y = lerp(560, PY - 20, u) - 300 * 4 * u * (1 - u) * 0.6;
      const op = 1 - prog(t, tCai + 0.2, tCai + 1.2);
      if (op > 0.01) s += OP(op, `<g transform="rotate(${f1(u * 200 + (t > tCai ? 200 : 0))} ${f1(x)} ${f1(y - 50)})">${arbusto(x, y, 0.3 * (1 - 0.3 * prog(t, tCai, tCai + 1.2)), t, 4)}</g>`);
    }
    // o respingo
    const pr = prog(t, tCai, tCai + 0.8);
    if (pr > 0 && pr < 1) {
      for (let i = 0; i < 2; i++) { const k = clamp(pr * 1.3 - i * 0.3); if (k > 0) s += `<ellipse cx="${PX}" cy="${PY}" rx="${f1(40 + 190 * k)}" ry="${f1(10 + 40 * k)}" fill="none" stroke="#E6F6FF" stroke-width="6" opacity="${r3(1 - k)}"/>`; }
      for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * 0.32, v = 260 + (i % 3) * 60; s += `<circle cx="${f1(PX + Math.cos(a) * v * pr)}" cy="${f1(PY - 20 + Math.sin(a) * v * pr + 520 * pr * pr)}" r="${f1(11 - (i % 3) * 2)}" fill="#C9E4EE" ${stk(3)} opacity="${r3(1 - pr)}"/>`; }
    }
    // Moisés: o arbusto no alto, o arremesso, o braço desce; sorri quando a água fica boa
    const R = kf2(t, [[t0, [130, -330]], [tJ - 0.25, [130, -440]], [tSolta, [200, -270]], [tSolta + 0.5, [170, -230]], [tF, [100, -160]]]);
    const ri = prog(t, tB - 0.1, tB + 0.3);
    s += fig({ x: 640, y: 930, s: 0.86, c: MOISES, t, lean: kf(t, [[t0, 0], [tJ - 0.25, -4], [tSolta, 6], [tSolta + 0.5, 2]]),
      face: ri > 0.3 ? caras.feliz({ look: [0.7, 0.4], open: 0.2 }) : { blink: piscar(t, 5), look: [0.7, 0.3], wide: 0.4 * prog(t, tA - 0.2, tA + 0.2) },
      armR: { to: R, hand: 'fist', front: true, prop: t < tSolta ? arbMao(t) : undefined }, armL: { to: [-92, -150], hand: 'fist', prop: naMao(vara(), -90, 0.8) } }).tudo;
    const z = kf(t, [[t0, 1.3], [tSolta, 1.25], [tCai + 0.2, 1.28], [tB - 0.1, 1.3], [tF, 1.02]]);
    const cx = kf(t, [[t0, 760], [tSolta, 820], [tCai + 0.2, 1000], [tB - 0.1, 1010], [tF, 960]]), cy = kf(t, [[t0, 640], [tCai + 0.2, 720], [tB - 0.1, 730], [tF, 650]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 42: o que ele curou foi uma água amarga
  function scAgua(t) {
    const t0 = at(42), tF = LIMITES[5], p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'dia', y: 560, seed: 42, pedras: false });
    s += agua(1020, 860, 1.5, t, 1, 0.35);
    s += vasilha(1440, 860, 0.7, -8);
    const gole = (t - t0) % 1.4 < 0.7 ? 1 : 0.7;
    s += ajoelhado({ x: 560, s: 0.78, c: POVO(2), t, face: caras.feliz({ look: [0.6, 0.3], blink: 1, eyes: undefined, open: 0.15 }),
      armR: { to: L2([150, -250], [70, -350], gole), hand: 'mitt', front: true }, armL: { to: [-92, -160], hand: 'mitt' } }, 880, 18).tudo;
    return quadro(olhar(s, lerp(860, 1020, p), lerp(660, 820, p), lerp(1.1, 1.65, p)), { vig: 1.1 });
  }

  const som = [
    [LIMITES[4], 'vento_a', 0.3, at(36) - LIMITES[4]],
    [at(36), 'passos_terra', 0.3, pw(36, 'walked') - at(36)], [at(36), 'agua', 0.2],
    [pw(36, 'walked'), 'vento_a', 0.25, at(37) - pw(36, 'walked')], [pw(36, 'shur') - 0.3, 'baque', 0.3],
    [at(37), 'passos_terra', 0.25, pw(37, 'no') - at(37)], [pw(37, 'water'), 'tinido_a', 0.2],
    [at(38), 'brisa', 0.2, at(39) - at(38)], [pw(38, 'marah') - 0.2, 'baque', 0.25], [pw(38, 'bitter'), 'bufo_a', 0.35],
    [at(39), 'multidao', 0.4, at(40) - at(39)], [pw(39, 'what') - 0.1, 'whoosh2', 0.3],
    [at(40) + 0.1, 'riser', 0.3], [pw(40, 'showed') - 0.3, 'ceu_abre', 0.4],
    [pw(40, 'threw'), 'whoosh2', 0.35], [pw(40, 'into') + 0.1, 'agua', 0.5], [pw(40, 'sweet') - 0.1, 'sino_grave', 0.3],
    [pw(41, 'god') + 0.3, 'carimbo', 0.45], [pw(41, 'god') + 0.3, 'sino_grave', 0.3],
    [at(42), 'gole', 0.35], [at(42), 'passaros', 0.2, LIMITES[5] - at(42)],
  ];
  return { som, cenas: [
    { a: LIMITES[4], b: at(36), f: scSede, ref: null, cut: true },
    { a: at(36), b: pw(36, 'walked'), f: scSaida, ref: [[at(36), 'Exodus 15:22']], cut: true },
    { a: pw(36, 'walked'), b: at(37), f: scSur, ref: null, cut: true },
    { a: at(37), b: at(38), f: scTres, ref: null, cut: true },
    { a: at(38), b: at(39), f: scMara, ref: [[at(38), 'Exodus 15:23']], cut: true },
    { a: at(39), b: at(40), f: scReclama, ref: [[at(39), 'Exodus 15:24']], cut: true },
    { a: at(40), b: pw(40, 'god'), f: scClama, ref: [[at(40), 'Exodus 15:25']], cut: true },
    { a: pw(40, 'god'), b: wtn(40, 'moses', 2, -0.04), f: scArbusto, ref: null, cut: true },
    { a: wtn(40, 'moses', 2, -0.04), b: pw(41, 'god'), f: scJoga, ref: null, cut: true },
    { a: pw(41, 'god'), b: at(42), f: (t) => nomeCard(t, pw(41, 'god'), 3, { heb: pw(41, 'jehovah'), tempos: [pw(41, 'the'), pw(41, 'lord'), pw(41, 'who'), pw(41, 'heals'), pw(41, 'you')] }), ref: null, dark: true, cut: true },
    { a: at(42), b: LIMITES[5], f: scAgua, ref: null, cut: true },
  ] };
})();


// ====================================================================== bloco 6
// Bloco 6: o 4º nome, "o Senhor é minha bandeira" (parte 6 do roteiro, frases 43 a 51; Êxodo 17:8-15).
// Poeira e pontas de lança no horizonte; os amalequitas correndo para o ataque; Josué de espada e escudo; Moisés subindo
// a colina com Arão e Hur atrás; Moisés de costas olhando o vale; a batalha que muda com os braços dele (erguidos: Israel
// avança; abaixados: os amalequitas avançam), sem sangue e sem ninguém caindo; os braços cansados; a pedra, Arão e Hur
// segurando as mãos dele; a silhueta dos três no pôr do sol; Israel comemorando; o altar de pedras; o cartão do 4º nome;
// e de novo o altar, com a placa do nome, a câmera fechando.
const BLOCO_6 = (() => {
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // armas, no traço de tinta (coordenadas locais, mão em (0, 0))
  const lancaSvg = `<line x1="0" y1="80" x2="0" y2="-200" ${stk(15)}/><line x1="0" y1="80" x2="0" y2="-200" stroke="#8A5A33" stroke-width="7" stroke-linecap="round"/><path d="M -13 -196 L 0 -246 L 13 -196 Z" fill="#C9CCD2" ${stk(4.5)}/>`;
  const espadaSvg = `<rect x="-11" y="-190" width="22" height="170" rx="4" fill="#D9DCE2" ${stk(5)}/><path d="M 0 -186 L 0 -30" stroke="#FFFFFF" stroke-width="4" opacity="0.6"/><rect x="-36" y="-24" width="72" height="16" rx="6" fill="#C9A45A" ${stk(4.5)}/><rect x="-9" y="-10" width="18" height="34" rx="5" fill="#5A3A22" ${stk(4)}/>`;
  const escudoSvg = `<ellipse cx="0" cy="0" rx="58" ry="74" fill="#8A6A44" ${stk(6)}/><ellipse cx="0" cy="0" rx="44" ry="58" fill="none" stroke="#6B4E30" stroke-width="5"/><circle r="13" fill="#C9A45A" ${stk(4)}/>`;
  const naMaoFixo = (svg, rot = 0, k = 1) => (x, y) => G(x, y, k, svg, rot);
  // soldado leve (figP) com lança e escudo. o: bracos (0 a 1), bob, flip (olha para a esquerda), sil
  function soldado(x, y, s, c, t, o = {}) {
    const b = o.bracos || 0, fl = o.flip ? -1 : 1, bob = o.bob || 0;
    const mao = (sd) => { const a = ((20 + b * 140) * PI) / 180; return [sd * (46 + Math.sin(a) * 60), -172 + Math.cos(a) * 74]; };
    const [rx, ry] = mao(1), [lx, ly] = mao(-1), tr = `translate(${f1(x)} ${f1(y + bob)}) scale(${r3(s * fl)} ${r3(s)})`;
    const cor = (g) => (o.sil ? g.replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${o.sil}"`).replace(/stroke="#8A5A33"/g, `stroke="${o.sil}"`) : g);
    const lanca = `<g transform="${tr}">${G(rx, ry, 0.62, cor(lancaSvg), 8)}</g>`, escudo = `<g transform="${tr}">${G(lx - 4, ly + 10, 0.55, cor(escudoSvg))}</g>`;
    return lanca + figP(x, y, s, c, t, { bracos: b, bob, olhar: 0.8, flip: o.flip, boca: o.boca || 0, sil: o.sil }) + escudo;
  }
  // os dois exércitos frente a frente, com a linha da frente em F (Israel à esquerda, os amalequitas à direita).
  // fileiras: [y, s, n]; o.gap; o.sil (só os do fundo); o.ganha (-1 a 1: quem empurra; muda o ímpeto)
  function batalha(t, F, o = {}) {
    let s = '';
    const fil = o.fileiras || [[780, 0.42, 6], [840, 0.5, 6], [900, 0.58, 5]];
    fil.forEach(([y, sc, n], f) => {
      [-1, 1].forEach((lado) => {
        for (let j = 0; j < n; j++) {
          const i = f * 20 + j + (lado > 0 ? 7 : 0), ph = i * 1.37 + f, gp = (o.gap || 105) * sc / 0.5;
          const golpe = Math.abs(Math.sin(t * 4.2 + ph)), forca = 1 + 0.6 * (o.ganha || 0) * -lado;
          const x = F + lado * (55 * sc / 0.5 + j * gp + (f % 2) * gp * 0.4) - lado * golpe * 16 * forca;
          s += soldado(x, y, sc, lado < 0 ? POVO(i) : GUERREIRO(i), t, { bracos: 0.3 + 0.45 * golpe, bob: -golpe * 5 * sc, flip: lado > 0, boca: golpe > 0.6 ? 0.5 : 0, sil: f === 0 ? o.silFundo : null });
        }
      });
      // poeira na linha da frente
      for (let k = 0; k < 2; k++) { const ph = (t * 0.9 + k * 0.5 + f * 0.3) % 1; s += puff(F + Math.sin(t * 2 + f + k) * 30, y - 10 - ph * 40, (30 + 50 * ph) * sc / 0.5, 0.5 * (1 - ph), t, f * 3 + k, '#E8D6B4'); }
    });
    return s;
  }
  // colina em forma de sino: topo em (xt, yt), base com meia largura hw no chão gy
  const colinaY = (x, xt, yt, hw, gy) => yt + (gy - yt) * (1 - Math.cos(PI * Math.min(1, Math.abs(x - xt) / hw))) / 2;
  function colina(xt, yt, hw, gy, cor = '#CFA878') {
    let d = '';
    for (let x = xt - hw; x <= xt + hw; x += 20) d += `${d ? ' L' : 'M'} ${f1(x)} ${f1(colinaY(x, xt, yt, hw, gy))}`;
    return `<path d="${d} L ${f1(xt + hw)} ${f1(gy + 600)} L ${f1(xt - hw)} ${f1(gy + 600)} Z" fill="${cor}"/><path d="${d}" fill="none" ${stk(6)}/><path d="M ${f1(xt - hw * 0.45)} ${f1(colinaY(xt - hw * 0.45, xt, yt, hw, gy) + 30)} q 60 -10 120 6 M ${f1(xt + hw * 0.2)} ${f1(colinaY(xt + hw * 0.2, xt, yt, hw, gy) + 40)} q 50 -8 100 4" fill="none" stroke="${shade(cor, 0.8)}" stroke-width="5" stroke-linecap="round"/>`;
  }
  // a vara de Deus em pé na mão (ângulo fixo em relação ao corpo)
  const varaMao = (rot = 0) => naMaoFixo(vara(), rot, 0.8);
  // pedra para Moisés sentar (Êx 17:12): base em (x, y), topo a h acima
  const pedra = (x, y, w, h) => `<path d="M ${f1(x - w / 2)} ${f1(y)} C ${f1(x - w / 2 - 10)} ${f1(y - h * 0.7)} ${f1(x - w * 0.3)} ${f1(y - h)} ${f1(x)} ${f1(y - h)} C ${f1(x + w * 0.32)} ${f1(y - h)} ${f1(x + w / 2 + 12)} ${f1(y - h * 0.65)} ${f1(x + w / 2)} ${f1(y)} Z" fill="#9A8A72" ${stk(6)}/><path d="M ${f1(x - w * 0.25)} ${f1(y - h * 0.82)} q ${f1(w * 0.2)} -14 ${f1(w * 0.4)} -4" fill="none" stroke="#C9B89A" stroke-width="7" stroke-linecap="round" opacity="0.7"/>`;
  const cansado = (t, o = {}) => ({ blink: piscar(t, 4), lid: 0.4, sweat: 1, curve: -0.35, brow: [[-0.5, 0.35], [-0.5, 0.35]], ...o });

  // ------------------------------------------------------------------ frase 43: "O quarto nome nasce numa batalha."
  function scPoeira(t) {
    const t0 = LIMITES[5], tB = pw(43, 'battle'), tF = at(44), k = E.out(prog(t, t0, tF));
    let s = deserto(t, { hora: 'dia', y: 620, seed: 61, pedras: false });
    // pontas de lança subindo atrás do horizonte, e a poeira na frente delas
    const r = rng(43);
    for (let i = 0; i < 16; i++) { const x = 1280 + i * 26 + r() * 14, h = (34 + r() * 34) * k, y = 628 + Math.sin(t * 6 + i) * 2; s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x)}" y2="${f1(y - h)}" stroke="#3A2C24" stroke-width="4.5"/><path d="M ${f1(x - 6)} ${f1(y - h)} L ${f1(x)} ${f1(y - h - 14)} L ${f1(x + 6)} ${f1(y - h)} Z" fill="#3A2C24"/>`; }
    for (let i = 0; i < 9; i++) { const ph = (t * 0.5 + i / 9) % 1; s += puff(1250 + i * 55, 636 - ph * 40, (50 + 50 * ph) * (0.7 + 0.6 * k), 0.9 * (1 - ph * 0.5), t, i, '#D9BE94'); }
    const z = kf(t, [[t0, 1.0], [tB - 0.15, 1.35], [tB + 0.15, 1.6, EZ.snap], [tF, 1.66]]), cx = kf(t, [[t0, 960], [tB - 0.15, 1300], [tF, 1440]]), cy = kf(t, [[t0, 560], [tB - 0.15, 600], [tF, 610]]);
    const [tx, ty] = tremor(t, tB, 8, 0.3);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 44: os amalequitas atacam em Refidim; Josué vai lutar (Êx 17:8-9)
  function scAtaque(t) {
    const t0 = at(44), tF = pw(44, 'joshua'), u = t - t0;
    let s = deserto(t, { hora: 'dia', y: 600, seed: 62, pedras: false });
    // os de trás correndo, menores
    for (let f = 0; f < 2; f++) for (let j = 0; j < 7; j++) {
      const i = 40 + f * 10 + j, sc = 0.36 + f * 0.08, x = 1500 + j * 120 + f * 50 - (230 + f * 30) * u, y = 740 + f * 50, ph = i * 1.9;
      s += soldado(x, y, sc, GUERREIRO(i), t, { bracos: 0.55 + 0.2 * Math.sin(t * 5 + ph), bob: -Math.abs(Math.sin(t * 9 + ph)) * 10 * sc, flip: true });
    }
    for (let k = 0; k < 6; k++) { const ph = (t * 1.1 + k / 6) % 1; s += puff(1700 + k * 90 - 230 * u + ph * 120, 780 - ph * 20, 40 + 60 * ph, 0.6 * (1 - ph), t, k, '#E6D2AE'); }
    // três na frente, de corpo inteiro, gritando
    [[1240, 960, 0.86, 1], [1560, 920, 0.74, 2], [1880, 890, 0.66, 5]].forEach(([x0, y, sc, i], j) => {
      const x = x0 - 260 * u;
      s += fig({ x, y, s: sc, c: GUERREIRO(i), t, walk: t * 8 + j, lean: -7,
        face: { blink: 0, look: [-0.8, 0], brow: [[0.7, 0], [0.7, 0]], open: 0.45 + 0.2 * Math.sin(t * 7 + j), curve: -0.2 },
        armR: { to: [150, -330], hand: 'fist', prop: naMaoFixo(lancaSvg, -14, 1) }, armL: { to: [-120, -220], hand: 'fist', prop: naMaoFixo(escudoSvg, 0, 0.9), front: true } }).tudo;
    });
    const p = E.inOut(prog(t, t0, tF));
    return quadro(olhar(s, lerp(1320, 980, p), lerp(640, 660, p), lerp(1.2, 1.1, p)), { vig: 1.1 });
  }
  function scJosue(t) {
    const t0 = pw(44, 'joshua'), tL = pw(44, 'fight'), tF = at(45), up = E.inOut(prog(t, tL - 0.3, tL + 0.15));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 63, pedras: false });
    for (let j = 0; j < 8; j++) s += soldado(560 + j * 120, 770, 0.48, POVO(j + 3), t, { bracos: 0.35 + 0.3 * up, bob: -Math.abs(Math.sin(t * 3 + j)) * 3 });
    s += fig({ x: 960, y: 960, s: 0.9, c: JOSUE, t, tilt: -4 * up,
      face: { blink: piscar(t, 6), look: [0.5, -0.1], brow: [[0.6, 0.1], [0.6, 0.1]], open: 0.5 * up, curve: 0.1 },
      armR: { to: kf2(up, [[0, [110, -170]], [0.5, [200, -290]], [1, [150, -440]]]), hand: 'fist', prop: naMaoFixo(espadaSvg, lerp(30, 0, up), 1) }, armL: { to: [-130, -220], hand: 'fist', front: true, prop: naMaoFixo(escudoSvg, 0, 1) } }).tudo;
    const p = E.inOut(prog(t, t0, tF + 0.2));
    return quadro(olhar(s, 960, lerp(640, 600, p), lerp(1.12, 1.42, p) + 0.04 * EZ.snap(prog(t, tL, tL + 0.2))), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 45: Moisés sobe a colina com a vara de Deus (Êx 17:9-10)
  const CS = { xt: 1480, yt: 440, hw: 900, gy: 1000 };
  function scSobe(t) {
    const t0 = at(45), tV = pw(45, 'staff'), tF = at(46), u = E.inOut(prog(t, t0, tF + 0.4));
    let s = deserto(t, { hora: 'dia', y: 640, seed: 64, pedras: false });
    // lá embaixo no vale, à esquerda, a batalha pequena
    s += batalha(t, 380, { fileiras: [[760, 0.2, 4], [790, 0.23, 4]] });
    s += colina(CS.xt, CS.yt, CS.hw, CS.gy);
    const ergue = E.inOut(prog(t, tV - 0.2, tV + 0.3));
    [[ARAO, -360, 3], [HUR, -180, 5], [MOISES, 0, 1]].forEach(([c, dx, sd]) => {
      const x = lerp(820, 1340, u) + dx, y = colinaY(x, CS.xt, CS.yt, CS.hw, CS.gy) + 4, ehM = c === MOISES;
      s += fig({ x, y, s: 0.6, c, t, walk: u < 0.98 ? t * 4 + sd : null, lean: 6, face: { blink: piscar(t, sd), look: [0.7, -0.2], lid: 0.15 },
        armR: ehM ? { to: L2([86, -170], [140, -300], ergue), hand: 'fist', prop: varaMao(0) } : { to: [92, -150] }, armL: { to: [-90, -150] } }).tudo;
    });
    return quadro(olhar(s, lerp(980, 1060, u), lerp(680, 600, u), lerp(1.2, 1.0, u)), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 46: "Aí aconteceu uma coisa estranha." Moisés de costas, o vale lá embaixo
  function scEstranha(t) {
    const t0 = at(46), tF = at(47), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'dia', y: 520, seed: 65, pedras: false });
    s += batalha(t, 960 + 30 * Math.sin(t * 0.8), { fileiras: [[700, 0.2, 5], [730, 0.23, 5], [760, 0.26, 4]] });
    s += `<path d="M -600 1500 L -600 1010 Q 300 930 960 950 Q 1600 940 2520 1010 L 2520 1500 Z" fill="#CFA878" ${stk(6)}/>`;
    const m = costas({ x: 760, y: 1060, s: 1.0, c: MOISES, t, tilt: 6 * Math.sin(PI * prog(t, pw(46, 'something'), tF)), armR: { to: [86, -170], hand: 'fist', prop: varaMao(0) }, armL: { to: [-90, -150] } });
    s += m.tudo;
    return quadro(olhar(s, lerp(860, 960, p), lerp(640, 620, p), lerp(1.0, 1.22, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 47: mãos erguidas, Israel vence; mãos baixas, os amalequitas vencem (Êx 17:11)
  const C47 = { xt: 330, yt: 520, hw: 700, gy: 960 };
  const T47 = () => ({ m: pw(47, 'hands'), e: pw(47, 'up'), i: pw(47, 'israel'), q: pw(47, 'when'), b: pw(47, 'lowered'), a: pw(47, 'amalekites'), f: at(48) });
  // braço de Moisés (direito; o esquerdo é o espelho): sobe em "erguidas", desce em "abaixava" (contorna o ombro)
  const braco47 = (t, T) => kf2(t, [[at(47), [140, -240]], [T.m - 0.1, [140, -240]], [T.e, [200, -320]], [T.e + 0.3, [150, -440]], [T.b - 0.1, [150, -440]], [T.b + 0.15, [200, -320]], [T.b + 0.45, [120, -190]]]);
  // a linha da frente acompanha os braços: avança para a direita (Israel) e depois volta para a esquerda
  const frente47 = (t, T) => kf(t, [[T.i - 0.3, 1300], [T.q - 0.1, 1540], [T.a - 0.2, 1520], [T.f, 1100]]);
  function campo47(t) {
    const T = T47();
    let s = deserto(t, { hora: 'dia', y: 600, seed: 66, pedras: false });
    s += colina(C47.xt, C47.yt, C47.hw, C47.gy);
    const R = braco47(t, T), up = clamp((-R[1] - 240) / 200);
    s += fig({ x: C47.xt, y: C47.yt + 4, s: 0.55, c: MOISES, t, tilt: -4 * up, face: { blink: piscar(t, 3), look: [0.7, 0.45], lid: 0.1, open: 0.2 * up },
      armR: { to: R, hand: 'fist', prop: varaMao(0) }, armL: { to: [-R[0], R[1]], hand: 'fist' } }).tudo;
    const F = frente47(t, T), ganha = clamp((F - 1300) / 220, -1, 1);
    s += batalha(t, F, { ganha });
    return s;
  }
  function scErguidas(t) {
    const T = T47();
    const p = E.inOut(prog(t, T.i - 0.3, T.i + 0.4));
    return quadro(olhar(campo47(t), lerp(lerp(470, 500, prog(t, at(47), T.i)), 1060, p), lerp(470, 600, p), lerp(1.45, 1.0, p)), { vig: 1.1 });
  }
  function scAbaixa(t) {
    const T = T47();
    const p = E.inOut(prog(t, T.a - 0.25, T.a + 0.35));
    return quadro(olhar(campo47(t), lerp(480, 1180, p), lerp(480, 720, p), lerp(1.4, 1.22, p) + 0.06 * prog(t, T.a + 0.35, T.f)), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ frase 48: "Só que braço cansa." Os braços tremem e caem
  function scCansa(t) {
    const t0 = at(48), tC = pw(48, 'heavy'), tF = at(49);
    const fad = prog(t, t0, tC), cai = E.inOut(prog(t, tC - 0.05, tC + 0.5));
    const tr = Math.sin(t * 23) * 6 * fad + Math.sin(t * 31) * 3 * fad;
    const R = kf2(cai, [[0, [150 + tr, -440 + 12 * fad + tr]], [0.5, [205, -310]], [1, [140, -200]]]);
    let s = deserto(t, { hora: 'tarde', y: 640, seed: 67, solX: 1520, solY: 420, pedras: false });
    s += `<path d="M -600 1500 L -600 1000 Q 400 960 960 975 Q 1500 965 2520 1000 L 2520 1500 Z" fill="#C79A6A" ${stk(6)}/>`;
    s += fig({ x: 960, y: 1000, s: 0.9, c: MOISES, t, tilt: -5 * (1 - cai) + 6 * cai, lean: 3 * cai,
      face: cansado(t, { look: [0.3, -0.5 + 0.8 * cai], open: 0.3 + 0.15 * Math.abs(Math.sin(t * 3)), blink: cai > 0.5 ? 0.7 : piscar(t, 4) }),
      armR: { to: R, hand: 'fist', prop: varaMao(0) }, armL: { to: [-R[0], R[1]], hand: 'fist' } }).tudo;
    const z = kf(t, [[t0, 1.25], [tC, 1.6], [tC + 0.4, 1.5, EZ.snap], [tF, 1.55]]), cy = kf(t, [[t0, 600], [tC, 560], [tF, 640]]);
    return quadro(olhar(s, 960, cy, z), { vig: 1.25 });
  }

  // ------------------------------------------------------------------ frase 49: Arão e Hur seguram as mãos dele até o pôr do sol (Êx 17:12)
  // os três: Moisés sentado na pedra, Arão e Hur chegando e segurando as mãos dele. Coordenadas de (960, 960), s 0.82
  function trio(t) {
    const T = { a: pw(49, 'aaron'), h: pw(49, 'hur'), g: pw(49, 'held') }, S = 0.82, GY = 960, TOPO = 820;
    const k = E.inOut(prog(t, T.g - 0.1, T.g + 0.6));
    let s = pedra(960, GY, 300, GY - TOPO);
    const MR = kf2(k, [[0, [150, -250]], [0.5, [215, -330]], [1, [175, -400]]]);
    s += sentado({ x: 960, y: TOPO, s: S, c: MOISES, t, tilt: -3 * k,
      face: cansado(t, { look: [0.2, -0.3 - 0.4 * k], curve: lerp(-0.35, 0.15, k), sweat: 1 - 0.5 * k }),
      armR: { to: MR, hand: 'fist', prop: varaMao(0) }, armL: { to: [-MR[0], MR[1]], hand: 'fist' } }).tudo;
    const xa = kf(t, [[at(49), 300], [T.a + 0.35, 651]]), xh = kf(t, [[at(49), 1640], [T.h + 0.35, 1269]]);
    const BR = kf2(k, [[0, [96, -150]], [0.5, [200, -270]], [1, [202, -430]]]);
    s += fig({ x: xa, y: GY, s: S, c: ARAO, t, walk: t < T.a + 0.35 ? t * 4.5 : null, face: { blink: piscar(t, 2), look: [0.7, -0.3 * k], lid: 0.1 },
      armR: { to: BR, hand: 'mitt' }, armL: { to: [-90, -150] } }).tudo;
    s += fig({ x: xh, y: GY, s: S, c: HUR, t, walk: t < T.h + 0.35 ? t * 4.5 + 1 : null, face: { blink: piscar(t, 6), look: [-0.7, -0.3 * k], lid: 0.1 },
      armL: { to: [-BR[0], BR[1]], hand: 'mitt' }, armR: { to: [90, -150] } }).tudo;
    return s;
  }
  function scSeguram(t) {
    const t0 = at(49), T = { h: pw(49, 'hur'), g: pw(49, 'held') }, tF = pw(49, 'until', -0.35);
    let s = deserto(t, { hora: 'tarde', y: 640, seed: 68, solX: 1560, solY: 470, pedras: false });
    s += `<path d="M -600 1500 L -600 985 Q 400 950 960 960 Q 1500 955 2520 985 L 2520 1500 Z" fill="#C79A6A" ${stk(6)}/>`;
    s += trio(t);
    const z = kf(t, [[t0, 1.3], [T.h + 0.3, 1.0], [T.g + 0.6, 1.02], [tF, 1.12]]), cy = kf(t, [[t0, 640], [T.h + 0.3, 640], [tF, 650]]);
    return quadro(olhar(s, 960, cy, z), { vig: 1.2 });
  }
  function scSol(t) {
    const t0 = pw(49, 'until', -0.35), tF = at(50), p = E.inOut(prog(t, t0, tF + 0.3));
    let s = ceu('sangue', t, { solX: 960, solY: lerp(560, 640, p) });
    s += montanhas(t, { hora: 'tarde', y: 760, alto: 0.5, seed: 70 });
    s += `<path d="M -600 1500 L -600 1000 Q 400 950 960 960 Q 1500 955 2520 1000 L 2520 1500 Z" fill="#7A4030" ${stk(6)}/>`;
    s += `<path d="M 300 1500 L 300 1000 Q 700 790 960 780 Q 1220 790 1620 1000 L 1620 1500 Z" fill="#5E3024"/>`;
    s += `<g transform="translate(960 790) scale(0.55) translate(-960 -960)">${sil(trio(at(49) + 20), { op: 1, rim: 'pnRimQ', dx: 5, dy: -4 })}</g>`;
    return quadro(olhar(s, 960, lerp(600, 580, p), lerp(1.2, 0.98, p)), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ frase 50: Israel vence; Moisés constrói um altar (Êx 17:13-15)
  function scVence(t) {
    const t0 = at(50), tF = pw(50, 'and'), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'sangue', y: 620, seed: 69, solX: 1500, solY: 600, pedras: false });
    for (let k = 0; k < 4; k++) s += puff(1700 + k * 70 + (t - t0) * 60, 640, 40, 0.35, t, k, '#E6B08A');
    [[740, 0.44, 8], [820, 0.52, 7], [900, 0.6, 6]].forEach(([y, sc, n], f) => {
      for (let j = 0; j < n; j++) { const i = f * 10 + j, ph = i * 1.3, x = 260 + j * 200 + (f % 2) * 90; s += soldado(x, y, sc, POVO(i), t, { bracos: 0.75 + 0.25 * Math.sin(t * 6 + ph), bob: -Math.abs(Math.sin(t * 6 + ph)) * 16 * sc, boca: 0.6 + 0.3 * Math.sin(t * 8 + ph) }); }
    });
    return quadro(olhar(s, 960, lerp(620, 660, p), lerp(1.05, 1.3, p)), { vig: 1.2 });
  }
  function scConstroi(t) {
    const t0 = pw(50, 'and'), tF = pw(50, 'called'), k = prog(t, t0 + 0.1, tF - 0.15), p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'sangue', y: 620, seed: 69, solX: 1500, solY: 640, pedras: false });
    s += altar(1080, 920, 0.95, t, { k });
    const poe = Math.abs(Math.sin((t - t0) * 5.5));
    s += fig({ x: 700, y: 930, s: 0.84, c: MOISES, t, lean: 6 * poe, face: { blink: piscar(t, 5), look: [0.7, 0.4], lid: 0.2 },
      armR: { to: kf2(poe, [[0, [110, -180]], [0.5, [170, -230]], [1, [200, -200]]]), hand: 'mitt' }, armL: { to: [-92, -150], hand: 'fist', prop: varaMao(-8) } }).tudo;
    return quadro(olhar(s, lerp(880, 920, p), lerp(660, 700, p), lerp(1.15, 1.38, p)), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ frase 51: "Repara: esse nome é de um altar."
  function scAltar(t) {
    const t0 = at(51), tN = pw(51, 'name'), tF = LIMITES[6], p = E.inOut(prog(t, t0, tF + 0.2));
    let s = deserto(t, { hora: 'sangue', y: 620, seed: 71, solX: 1560, solY: 700, pedras: false });
    s += tinta('#3A2040', 0.18);
    s += altar(1100, 900, 1.0, t, { k: 1 });
    s += placa(700, 930, 'THE LORD IS|MY BANNER', prog(t, tN - 0.3, tN + 0.2), { s: 0.8 });
    return quadro(olhar(s, lerp(960, 910, p), lerp(640, 760, p), lerp(1.0, 1.45, p)), { vig: 1.35 });
  }

  const som = [
    [LIMITES[5], 'vento_a', 0.25, at(44) - LIMITES[5]], [LIMITES[5] + 0.5, 'trompa_a', 0.35], [pw(43, 'battle'), 'tambor', 0.45],
    [at(44), 'corrida', 0.35], [at(44), 'clamor', 0.3, pw(44, 'joshua') - at(44)], [pw(44, 'fight') - 0.2, 'espada', 0.45],
    [at(45), 'passos_terra', 0.3, at(46) - at(45)], [pw(45, 'staff'), 'whoosh2', 0.2],
    [at(46), 'vento_a', 0.25, at(47) - at(46)], [pw(46, 'something'), 'sino_grave', 0.2],
    [at(47), 'clamor', 0.22, at(48) - at(47)], [pw(47, 'up'), 'whoosh2', 0.3], [pw(47, 'israel'), 'espada', 0.25],
    [pw(47, 'lowered'), 'whoosh2', 0.3], [pw(47, 'amalekites'), 'tambor', 0.3],
    [at(48), 'brisa', 0.2, at(49) - at(48)], [pw(48, 'heavy'), 'pano', 0.35],
    [at(49), 'passos_terra', 0.3, pw(49, 'held') - at(49)], [pw(49, 'held'), 'agarra', 0.4],
    [pw(49, 'until', -0.35), 'vento_a', 0.25, at(50) - pw(49, 'until', -0.35)],
    [at(50), 'clamor', 0.35, pw(50, 'and') - at(50)], [pw(50, 'and') + 0.1, 'pedras', 0.4],
    [pw(50, 'called') + 0.3, 'carimbo', 0.45], [pw(50, 'called') + 0.3, 'sino_grave', 0.3],
    [at(51), 'brisa', 0.2, LIMITES[6] - at(51)], [pw(51, 'name') + 0.1, 'baque', 0.25],
  ];
  return { som, cenas: [
    { a: LIMITES[5], b: at(44), f: scPoeira, ref: null, cut: true },
    { a: at(44), b: pw(44, 'joshua'), f: scAtaque, ref: [[at(44), 'Exodus 17:8']], cut: true },
    { a: pw(44, 'joshua'), b: at(45), f: scJosue, ref: [[pw(44, 'joshua'), 'Exodus 17:9']], cut: true },
    { a: at(45), b: at(46), f: scSobe, ref: [[at(45), 'Exodus 17:10']], cut: true },
    { a: at(46), b: at(47), f: scEstranha, ref: null, cut: true },
    { a: at(47), b: pw(47, 'when'), f: scErguidas, ref: [[at(47), 'Exodus 17:11']], cut: true },
    { a: pw(47, 'when'), b: at(48), f: scAbaixa, ref: null, cut: true },
    { a: at(48), b: at(49), f: scCansa, ref: [[at(48), 'Exodus 17:12']], cut: true },
    { a: at(49), b: pw(49, 'until', -0.35), f: scSeguram, ref: null, cut: true },
    { a: pw(49, 'until', -0.35), b: at(50), f: scSol, ref: null, cut: true },
    { a: at(50), b: pw(50, 'and'), f: scVence, ref: [[at(50), 'Exodus 17:13']], cut: true },
    { a: pw(50, 'and'), b: pw(50, 'called'), f: scConstroi, ref: [[pw(50, 'and'), 'Exodus 17:15']], cut: true },
    { a: pw(50, 'called'), b: at(51), f: (t) => nomeCard(t, pw(50, 'called'), 4, { sub: 'THE NAME OF AN ALTAR', heb: pw(50, 'jehovah'), trad: pw(50, 'lord', -0.2), dur: 1.5 }), ref: null, dark: true, cut: true },
    { a: at(51), b: LIMITES[6], f: scAltar, ref: null, cut: true },
  ] };
})();


// ====================================================================== bloco 7
// Bloco 7: a pausa do app (parte 7 do roteiro, frases 52 a 55). De LIMITES[6] a LIMITES[7].
// Mesmo desenho da pausa aprovada no Pilatos (pilatos-lavou-as-maos/cenas/7.js): a última imagem do bloco 6 (o altar ao
// entardecer) congela em sépia com o sinal de pausa; a pessoa de hoje, na sala, olha a Bíblia fechada, coça a cabeça e
// tira o celular; o celular de perto, com a conversa do app (os três pontinhos e as bolhas, sem teclado e sem dedo) e o
// plano montando; os dois selos (App Store primeiro) em "iPhone"; o símbolo de link em "bio"; as sete marcas: quatro
// acesas, três tracejadas, e a câmera indo até a sétima, que brilha em "pessoa".
const BLOCO_7 = (() => {
  const T0 = LIMITES[6], T1 = LIMITES[7];
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];

  // ------------------------------------------------------------------ a sala, o celular e a tela do app
  // A sala de dia (chão a partir de y 820): parede clara, janela, planta e o sofá.
  function sala(t) {
    let s = rect(-600, -500, 3120, 1400, '#E8DCCB') + rect(-600, 820, 3120, 800, '#B98A62') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#9A6E4A" stroke-width="4" opacity="0.6"/>`;
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="#BFE0F8" ${stk(7)}/>` + cloud(1390 + Math.sin(t * 0.3) * 20, 260, 0.5) + `<line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>`;
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#C9744A" ${stk(5)}/>` + brilho(1490, 370, 420, 0.25, 'jzGlowW');
    s += `<path d="M 240 820 L 270 690 L 350 690 L 380 820 Z" fill="#C46A3A" ${stk(5)}/>` + [[-30, -120], [10, -150], [40, -110], [-50, -90], [60, -80]].map(([dx, dy], i) => `<ellipse cx="${310 + dx}" cy="${680 + dy * 0.6}" rx="26" ry="60" fill="${i % 2 ? '#6E8A4E' : '#7E9A5A'}" ${stk(4)} transform="rotate(${dx * 0.6} ${310 + dx} ${680 + dy * 0.6})"/>`).join('');
    s += `<rect x="560" y="560" width="900" height="200" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="520" y="660" width="980" height="180" rx="36" fill="#6A8A9E" ${stk(7)}/>` +
      `<rect x="500" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/><rect x="1400" y="600" width="120" height="250" rx="40" fill="#5A7A8E" ${stk(7)}/>` + rect(560, 840, 30, 50, '#3A2A22', stk(4)) + rect(1430, 840, 30, 50, '#3A2A22', stk(4));
    return s;
  }
  const biblia = (x, y, s) => G(x, y, s, `<rect x="-90" y="-26" width="180" height="52" rx="8" fill="#5A2E2A" ${stk(6)}/><rect x="-80" y="-18" width="160" height="10" fill="#EFE6D2"/><path d="M -10 -24 L -10 26 M 10 -24 L 10 26" stroke="#C9A45A" stroke-width="5"/>`);
  // o celular pequeno na mão (tela acesa com o peixe)
  const celMao = (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><svg x="-30" y="-20" width="60" height="30" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg>`, -8);
  // as duas mãos segurando o celular de perto (a tela em 960, 470, escala 2,55: ocupa y ~144 a ~796, acima da legenda)
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  // A tela do app (coordenadas da tela: x -64 a 64, y -128 a 128): o peixe e o nome no alto; a conversa entra como
  // mensagens (os três pontinhos e depois a bolha: o app pergunta, a pessoa responde) e, em "plano", o plano monta e os
  // dias marcam um a um. T = { app, eu, plano } (instantes das bolhas e do plano).
  const AZ = C.b500, CINZA = '#ECE8E0', TINTA = C.ink;
  function pontinhos(t, x, y, lado) {
    const cor = lado === 'eu' ? '#DCEBFA' : CINZA, pt = lado === 'eu' ? AZ : '#9A948A';
    return `<rect x="${x}" y="${y}" width="34" height="18" rx="9" fill="${cor}"/>` + [0, 1, 2].map((i) => `<circle cx="${x + 9 + i * 8}" cy="${f1(y + 9 - 2.5 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="2.6" fill="${pt}"/>`).join('');
  }
  function bolhaApp(y, linhas, lado, p) {
    if (p <= 0) return '';
    const fs = 8.6, w = Math.min(100, 14 + Math.max(...linhas.map((l) => l.length)) * fs * 0.53), h = 10 + linhas.length * (fs + 3), x = lado === 'eu' ? 58 - w : -58, k = EZ.over(clamp(p));
    let g = `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="${lado === 'eu' ? AZ : CINZA}"/>`;
    linhas.forEach((l, i) => { g += `<text x="${f1(x + 7)}" y="${f1(y + 4 + fs + i * (fs + 3))}" font-family="Geist" font-weight="600" font-size="${fs}" fill="${lado === 'eu' ? '#FFFFFF' : TINTA}">${l}</text>`; });
    const ox = lado === 'eu' ? x + w : x, oy = y + h;
    return `<g opacity="${r3(Math.min(1, p * 3))}" transform="translate(${f1(ox)} ${f1(oy + (1 - k) * 8)}) scale(${r3(0.6 + 0.4 * k)}) translate(${f1(-ox)} ${f1(-oy)})">${g}</g>`;
  }
  function telaApp(t, T) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<svg x="-54" y="-120" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(AZ, C.paper)}</svg><svg x="-16" y="-117" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(TINTA)}</svg>`;
    g += `<line x1="-64" y1="-98" x2="64" y2="-98" stroke="#E2DDD4" stroke-width="1.5"/>`;
    if (t > T.app - 0.6 && t < T.app) g += pontinhos(t, -58, -90, 'app');
    g += bolhaApp(-90, ['How much time do', 'you have each day?'], 'app', prog(t, T.app, T.app + 0.35));
    if (t > T.eu - 0.6 && t < T.eu) g += pontinhos(t, 24, -58, 'eu');
    g += bolhaApp(-58, ['15 minutes.'], 'eu', prog(t, T.eu, T.eu + 0.35));
    const tp = prog(t, T.plano, T.plano + 0.4);
    if (tp > 0) {
      g += `<g opacity="${r3(E.out(tp))}"><text x="-56" y="-24" font-family="Geist" font-weight="800" font-size="12" fill="${TINTA}">Your plan</text></g>`;
      for (let i = 0; i < 4; i++) {
        const k = E.out(prog(t, T.plano + 0.25 + i * 0.3, T.plano + 0.55 + i * 0.3)), y = -14 + i * 33, ok = prog(t, T.plano + 0.75 + i * 0.3, T.plano + 0.9 + i * 0.3);
        if (k <= 0) continue;
        g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="27" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
          `<circle cx="-41" cy="${y + 13.5}" r="8" fill="${ok > 0.5 ? AZ : '#FFFFFF'}" stroke="${AZ}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -45 ${y + 13.5} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
          `<text x="-27" y="${y + 12}" font-family="Geist" font-weight="700" font-size="8" fill="${AZ}">Day ${i + 1}</text><rect x="-27" y="${y + 16}" width="${44 + (i % 3) * 12}" height="4.5" rx="2.2" fill="#B9B2A6"/></g>`;
      }
    }
    return g;
  }
  // os dois selos (App Store primeiro), em HTML por cima do quadro, centrados em (x, y), com as linhas de marca embaixo
  function selosNoVideo(t, t0, x, y, h) {
    const lt = t - t0;
    if (lt < 0) return '';
    const lg = E.out(prog(lt, 0.5, 0.9));
    return `<div style="position:absolute;left:${f1(x - 600)}px;width:1200px;top:${f1(y - h * 0.65)}px;text-align:center">${selosLojas(lt, h)}` +
      `<div style="margin-top:16px;font:500 18px/1.35 Geist;color:#F4EEE2;text-shadow:0 1px 3px #000;opacity:${r3(lg)}">${LEGAL_LOJAS}</div></div>`;
  }
  // o símbolo de link (dois elos), centro em (0, 0)
  function elos(op) {
    const elo = `<rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${OL}" stroke-width="58"/><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${AZ}" stroke-width="34"/>`;
    return OP(op, `<g transform="rotate(-35)"><g transform="translate(-50 0)">${elo}</g><g transform="translate(50 0) rotate(180)">${elo}</g></g>`);
  }
  const fundoTela = () => rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');

  // ------------------------------------------------------------------ 52. "Mas antes, uma pausa rápida."
  // A última imagem do bloco 6 congela em sépia, escurece e o sinal de pausa entra com um estalo. Sem o bloco 6 (revisão
  // só deste bloco), congela o altar de pedras ao entardecer, que é como o bloco 6 termina.
  function neutro(t) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 61, solX: 1500, solY: 380 });
    s += altar(960, 900, 1.25, t, { k: 1 });
    return quadro(olhar(s, 960, 640, 1.1));
  }
  function scPausa(t) {
    const congela = typeof BLOCO_6 === 'undefined' ? null : BLOCO_6.cenas.find((c) => c.a <= T0 - 0.05 && c.b > T0 - 0.05);
    const k = E.out(prog(t, T0, T0 + 0.35)), ic = EZ.over(prog(t, T0 + 0.15, T0 + 0.45));
    const fundo = (congela ? congela.f(T0 - 0.05) : neutro(T0 - 0.05)).svg;
    const z = 1 + 0.04 * E.inOut(prog(t, T0, at(53)));
    let s = cam(`<g filter="url(#jzSepia)">${fundo}</g>`, 960, 470, z) + `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${r3(0.55 * k)}"/>`;
    s += `<g transform="translate(960 470) scale(${r3(ic * (1 + 0.02 * Math.sin((t - T0) * 5)))})"><circle r="120" fill="#FFF6E8" ${stk(8)}/><rect x="-46" y="-56" width="30" height="112" rx="8" fill="${OL}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${OL}"/></g>`;
    return { svg: BONECO_DEFS + ND_DEFS + s, html: '' };
  }

  // ------------------------------------------------------------------ 53. a pessoa de hoje, o celular e o app
  const T = {
    sabe: pw(53, 'know'), comecar: pw(53, 'start'), tela: pw(53, 'app', -0.15), monta: pw(53, 'builds'), plano: pw(53, 'plan'),
    agora: at(54), iphone: pw(54, 'app'), // em inglês: os selos entram em "Search Prega A.I. on the App Store or Google Play"
  };
  const TA = { app: T.tela + 0.75, eu: T.monta + 0.05, plano: T.plano };
  // Na sala: olha a Bíblia fechada no sofá, coça a cabeça em "não sabe" (a mão contorna o ombro por fora) e tira o
  // celular em "começar". A câmera aproxima devagar.
  function scSofa(t) {
    const coca = E.inOut(prog(t, T.sabe - 0.45, T.sabe + 0.1)) * (1 - E.inOut(prog(t, T.comecar - 0.3, T.comecar + 0.1)));
    const tira = E.inOut(prog(t, T.comecar + 0.05, T.comecar + 0.55));
    let s = sala(t) + biblia(1290, 652, 0.9);
    const mao = L2([96, -120], [38, -196], tira);
    s += fig({ x: 1000, y: 880, s: 1.05, c: HOJE, t, bob: Math.sin(t * 2) * 2,
      face: { look: tira > 0.3 ? [lerp(0.6, 0.15, tira), lerp(0.4, 1, tira)] : [0.85, 0.55], lid: 0.2 * tira, curve: lerp(-0.25, 0.15, tira), brow: tira > 0.3 ? [[-0.2, 0.3], [-0.2, 0.3]] : [[0.4, 0.5], [-0.3, 0.2]], blink: piscar(t, 1.7) },
      armR: { to: mao, hand: 'mitt', front: true, prop: tira > 0.05 ? celMao : null },
      armL: { to: coca < 0.5 ? L2([-70, -200], [-175, -330], coca * 2) : L2([-175, -330], [-112, -470], coca * 2 - 1), hand: 'mitt', front: true } }).tudo;
    return quadro(olhar(s, lerp(1060, 1010, prog(t, at(53), T.tela)), 560, 1.1 + 0.12 * E.inOut(prog(t, at(53), T.tela))), { vig: 0.9 });
  }
  // O celular de perto: a conversa e o plano; empurrão curto em "plano".
  function scTela(t) {
    const bate = Math.max(0, 1 - Math.abs(t - T.plano - 0.1) / 0.25);
    const s = fundoTela() + maoCelular(t, 960, 470, 1, telaApp(t, TA));
    return quadro(olhar(s, 960, 480, 1 + 0.06 * prog(t, T.tela, T.agora) + 0.025 * bate), { vig: 1.1 });
  }
  // "Agora também no iPhone.": o celular vai para a esquerda e os dois selos entram à direita (App Store primeiro).
  const TS = () => T.iphone - 0.3;
  function scLojas(t) {
    const t0 = T.agora, vai = E.inOut(prog(t, t0, t0 + 0.45));
    let s = fundoTela() + brilho(1330, 470, 520, 0.4 * E.out(prog(t, TS(), TS() + 0.5)), 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.76, vai), telaApp(t, TA));
    const r = quadro(olhar(s, 960, 520, 1.05 - 0.05 * E.out(prog(t, t0, at(55)))), { vig: 1.1 });
    r.html = selosNoVideo(t, TS(), 1330, 430, 112);
    return r;
  }

  // ------------------------------------------------------------------ 54. "O link tá na bio."
  function scLink(t) {
    const t0 = at(54), lk = pop(t, t0 + 0.1, 0.4), pulsa = 1 + 0.05 * Math.sin((t - t0) * 6) * clamp(prog(t, t0 + 0.5, t0 + 0.75));
    let s = fundoTela() + maoCelular(t, 600, 500, 0.76, telaApp(t, TA));
    if (lk > 0.01) s += brilho(1330, 470, 380, 0.55 * clamp(lk)) + G(1330, 470, lk * pulsa, elos(clamp(lk * 2)));
    return quadro(olhar(s, 960, 520, 1.0 + 0.05 * E.inOut(prog(t, t0, at(55)))), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ 55. "Faltam três nomes. E o último é o único que uma pessoa deu ao próprio Deus."
  // As sete marcas numa fila: 1 a 4 acesas (entram com um estalo), 5 a 7 tracejadas, que pulsam uma atrás da outra em
  // "três". Corte em "E o último": a câmera vai até a sétima e aproxima; em "pessoa" ela brilha (sem acender: o nome só
  // é dado no bloco 11).
  const MY = 470, MK = 1.15, mx = (n) => 960 + (n - 4) * 190 * MK;
  const T55 = { tres: pw(55, 'three'), e: pw(55, 'and'), ultimo: pw(55, 'last'), pessoa: pw(55, 'person'), deus: pw(55, 'god') };
  function fundoMarcas(t) {
    return `<rect x="-600" y="-500" width="3120" height="2100" fill="#1C1620"/>` + brilho(960, MY, 1000, 0.22 + 0.04 * Math.sin(t * 2)) + ciscos(t, -300, -300, 2500, 1600, 30, 55, '#F6D9A0');
  }
  // as três vazias: tracejadas, respirando; bate: pulso em "três" (uma atrás da outra)
  function vazias(t, o = {}) {
    let s = '';
    for (let n = 5; n <= 7; n++) {
      const x = mx(n), tq = T55.tres + (n - 5) * 0.13, bate = Math.max(0, 1 - Math.abs(t - tq - 0.1) / 0.2), resp = 0.75 + 0.25 * Math.sin(t * 4 + n);
      const r = 54 * MK * (1 + 0.18 * bate);
      s += `<circle cx="${f1(x)}" cy="${MY}" r="${f1(r)}" fill="#000" opacity="0.22"/><circle cx="${f1(x)}" cy="${MY}" r="${f1(r)}" fill="none" stroke="#E4B750" stroke-width="${f1(5 + 3 * bate)}" stroke-dasharray="12 10" opacity="${r3(Math.min(1, 0.5 * resp + 0.5 * bate))}"/>`;
    }
    return s;
  }
  function acesas(t, t0) {
    let s = '';
    for (let n = 1; n <= 4; n++) { const ta = t0 + (n - 1) * 0.1, k = t < ta ? 0 : lerp(1.5, 1, EZ.snap(prog(t, ta, ta + 0.16))); s += marca(mx(n), MY, n, k * MK, prog(t, ta + 0.05, ta + 0.5)); }
    return s;
  }
  function scFaltam(t) {
    const t0 = at(55);
    const s = fundoMarcas(t) + acesas(t, t0 + 0.05) + vazias(t);
    const p = E.inOut(prog(t, t0, T55.e));
    return quadro(olhar(s, lerp(960, 1180, p), 470, lerp(1.0, 1.12, p)), { vig: 1.35 });
  }
  function scUltimo(t) {
    const t0 = T55.e, x7 = mx(7), b = prog(t, T55.pessoa - 0.1, T55.pessoa + 0.5), [tx, ty] = tremor(t, T55.pessoa, 7, 0.3);
    let s = fundoMarcas(t) + acesas(t, -99);
    // 5 e 6 tracejadas; a 7ª com o anel girando e a luz que abre em "pessoa"
    for (let n = 5; n <= 6; n++) s += `<circle cx="${f1(mx(n))}" cy="${MY}" r="${f1(54 * MK)}" fill="#000" opacity="0.22"/><circle cx="${f1(mx(n))}" cy="${MY}" r="${f1(54 * MK)}" fill="none" stroke="#E4B750" stroke-width="5" stroke-dasharray="12 10" opacity="0.5"/>`;
    s += brilho(x7, MY, 220 + 160 * b, 0.25 + 0.6 * b + 0.1 * Math.sin(t * 3), 'jzGlowW');
    s += `<circle cx="${f1(x7)}" cy="${MY}" r="${f1(54 * MK * (1 + 0.15 * EZ.over(b)))}" fill="#000" opacity="0.22"/><circle cx="${f1(x7)}" cy="${MY}" r="${f1(54 * MK * (1 + 0.15 * EZ.over(b)))}" fill="none" stroke="#FFE7A8" stroke-width="${f1(6 + 2 * b)}" stroke-dasharray="14 11" transform="rotate(${f1(t * 20)} ${f1(x7)} ${MY})"/>`;
    // a câmera: da 6ª para a 7ª em "último", e aproxima até o fim; escurece no fim do bloco
    const cx = kf(t, [[t0, mx(5.6)], [T55.ultimo + 0.5, x7 - 60], [T1, x7]]), z = kf(t, [[t0, 1.25], [T55.ultimo + 0.5, 1.55], [T55.pessoa + 0.4, 1.75], [T1, 1.9]]);
    const escuro = prog(t, T1 - 0.4, T1);
    return quadro(olhar(s, cx, MY + 10, z, tx, ty) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.85 * escuro)}"/>`, { vig: 1.4 });
  }

  const som = [
    [T0 + 0.15, 'sugada', 0.3], [T0 + 0.3, 'toque', 0.5],
    [T.sabe - 0.3, 'pano', 0.25], [T.comecar + 0.1, 'pano', 0.3],
    [T.tela, 'whoosh2', 0.3], [TA.app, 'notificacao', 0.35], [TA.eu, 'toque', 0.3],
    ...[0, 1, 2, 3].map((i) => [TA.plano + 0.8 + i * 0.3, 'toque', 0.22]),
    [T.agora, 'whoosh2', 0.3], [TS() + 0.05, 'toque', 0.4], [TS() + 0.25, 'toque', 0.35],
    [at(54) + 0.12, 'toque', 0.45],
    [at(55) + 0.05, 'whoosh2', 0.3], ...[1, 2, 3, 4].map((n) => [at(55) + 0.05 + (n - 1) * 0.1, 'carimbo', 0.2]),
    [T55.tres + 0.05, 'tinido_a', 0.3],
    [T55.e, 'riser', 0.25], [T55.pessoa, 'ceu_abre', 0.4],
  ];
  return { som, cenas: [
    { a: T0, b: at(53), f: scPausa, ref: null, cut: true, dark: true },
    { a: at(53), b: T.tela, f: scSofa, ref: null, cut: true },
    { a: T.tela, b: T.agora, f: scTela, ref: null, cut: true, dark: true },
    { a: T.agora, b: at(55), f: scLojas, ref: null, dark: true },
    { a: at(55), b: T55.e, f: scFaltam, ref: null, cut: true, dark: true },
    { a: T55.e, b: T1, f: scUltimo, ref: null, cut: true, dark: true },
  ] };
})();


// ====================================================================== bloco 8
// Bloco 8: o 5º nome, "O Senhor é Paz" (parte 8 do roteiro, frases 56 a 68; Juízes 6:1-24). De LIMITES[7] a LIMITES[8].
// Planos: o tanque de prensar uvas no meio do campo, e uma cabeça que espia da borda (o esconderijo); os midianitas
// passando no alto do morro, em silhueta; o povo nas cavernas (plano curto); Gideão malhando trigo dentro do tanque; a
// câmera afasta e ele espia por cima da borda; o Anjo do Senhor aparece sentado debaixo da grande árvore; "poderoso
// guerreiro" por cima do ombro de Gideão; o rosto dele (a ironia) e o plano de cima, pequeno no buraco; a queixa (os
// braços abertos, depois a cabeça baixa); "eu sou o menor" (a câmera sobe e ele encolhe no quadro); "Eu estarei com
// você" (o brilho do anjo pulsa); a carne e os pães sobre a rocha, o anjo toca com a ponta da vara e o fogo sobe da
// rocha; o anjo some; o medo de Gideão ("face a face"); a voz do céu ("Paz seja com você"); o altar subindo pedra por
// pedra; o cartão do 5º nome; o altar pronto ao entardecer.
const BLOCO_8 = (() => {
  const A0 = LIMITES[7], A1 = LIMITES[8];
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const escuro = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');

  // ------------------------------------------------------------------ tempos
  const T = {
    esc: pw(56, 'hiding'), mid: pw(57, 'midianites'), inv: pw(57, 'raided'), povo: pw(57, 'people'), cav: pw(57, 'caves'),
    gid: pw(58, 'gideon'), malha: pw(58, 'threshing'), dentro: pw(58, 'inside'), esconder: pw(58, 'hide'),
    aparece: pw(59, 'appears'), diz: pw(59, 'says'), fala59: wtn(59, 'the', 3, -0.04), guerreiro: pw(59, 'valor'),
    pra60: pw(60, 'to'), escond60: pw(60, 'hiding'),
    se61: pw(61, 'if'), porque: pw(61, 'why'), aband: wtn(61, 'the', 2, -0.04), abandonou: pw(61, 'forsaken'),
    menor: pw(62, 'youngest'), eu63: pw(63, 'I'), sinal: pw(64, 'sign'), e64: pw(64, 'and'), fogo: pw(64, 'fire'),
    entendeu: pw(65, 'understood'), vi: pw(65, 'seen'), face: pw(65, 'face'),
    paz: pw(66, 'peace', -0.2), nao: pw(66, 'not'), voce2: wtn(66, 'you', 2, -0.04),
    construiu: pw(67, 'built'), nome: pw(67, 'name'), um68: pw(68, 'an'), altar68: pw(68, 'altar'),
  };

  // ------------------------------------------------------------------ peças deste bloco
  // o pau de malhar trigo (cabo em (0, 0), ponta para cima)
  const pau = (rot = 0) => `<g transform="rotate(${f1(rot)})"><line x1="0" y1="40" x2="0" y2="-230" ${stk(18)}/><line x1="0" y1="40" x2="0" y2="-230" stroke="#9A6A3E" stroke-width="10" stroke-linecap="round"/></g>`;
  // a lança dos midianitas
  const lanca = (rot = 0) => `<g transform="rotate(${f1(rot)})"><line x1="0" y1="120" x2="0" y2="-300" ${stk(13)}/><line x1="0" y1="120" x2="0" y2="-300" stroke="#6B4A33" stroke-width="6" stroke-linecap="round"/><path d="M -12 -296 L 0 -350 L 12 -296 Z" fill="#B8BCC4" ${stk(4)}/></g>`;
  // feixe de trigo (base em (0, 0))
  function feixe(x, y, s, t) {
    let g = '';
    for (let i = -5; i <= 5; i++) { const a = i * 6 + Math.sin(t * 1.5 + i) * 1.5, L = 150 - Math.abs(i) * 6; g += `<g transform="rotate(${f1(a)})"><line x1="0" y1="0" x2="0" y2="${-L}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="${-L}" stroke="#D9B85A" stroke-width="4" stroke-linecap="round"/><ellipse cx="0" cy="${-L - 14}" rx="8" ry="20" fill="#E8C66A" ${stk(3.5)}/></g>`; }
    g += `<rect x="-30" y="-60" width="60" height="14" rx="6" fill="#8A6A3A" ${stk(4)}/>`;
    return G(x, y, s, g);
  }
  // palha que voa a cada batida (tb: instante da batida; em (x, y))
  function palha(t, x, y, tb, seed) {
    const p = prog(t, tb, tb + 0.7);
    if (p <= 0 || p >= 1) return '';
    const r = rng(seed);
    let g = '';
    for (let i = 0; i < 9; i++) { const vx = (r() - 0.5) * 260, vy = -120 - r() * 200, px = x + vx * p, py = y + vy * p + 260 * p * p; g += `<path d="M ${f1(px)} ${f1(py)} l ${f1(8 + r() * 8)} ${f1(-4 - r() * 6)}" stroke="#E8C66A" stroke-width="5" stroke-linecap="round" opacity="${r3(1 - p)}"/>`; }
    return g;
  }
  // as batidas do pau: período fixo; bate(t) devolve a fase do braço (0 em cima, 1 batendo) e o instante da última batida
  const PER = 0.62;
  const bate = (t, t0) => { const u = Math.max(0, (t - t0) / PER), fr = u - Math.floor(u); return { k: fr < 0.68 ? 1 - E.inOut(fr / 0.68) : E.in((fr - 0.68) / 0.32), tb: t0 + Math.floor(u) * PER }; };
  // braço que malha: k = 0 (pau no alto) a 1 (pau no chão)
  const malhaBraco = (k) => ({ to: L2([175, -440], [215, -190], k), hand: 'fist', front: true, prop: naMao(pau(), lerp(-20, 10, k), 1) });
  // Gideão dentro do tanque: o fundo do tanque, ele e a borda da frente. o: as opções do fig (sem x, y, s, c). Pés em
  // y + 190·s (a borda da frente cobre da cintura para baixo).
  const PES = 190;
  function noTanque(t, x, y, s, sg, o = {}, extra = '') {
    const L = lagar(x, y, s, t), dx = o.dx || 0;
    const g = (o.costas ? costas : fig)({ t, c: GIDEAO, ...o, x: x + dx, y: y + PES * s, s: sg, noShadow: true });
    const id = 'nd8Tq' + (UID++);
    return L.fundo + `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + y + 200 * s)}"/></clipPath><g clip-path="url(#${id})">${g.tudo + extra}</g>` + L.frente;
  }
  // o campo onde fica o tanque: deserto (dia ou tarde) com a grande árvore
  function campo(t, hora = 'dia', o = {}) {
    let s = deserto(t, { hora, y: 560, seed: 66, solX: o.solX ?? 1600, solY: o.solY ?? 200, tufos: true });
    if (o.arvore !== false) s += arvore(o.ax ?? 1560, o.ay ?? 760, o.as ?? 0.85, t);
    return s;
  }
  // rosto de Gideão: medo
  const medo = (t, k = 1, o = {}) => ({ blink: piscar(t, 0.6), wide: 0.5 * k, brow: [[-0.5 * k, 0.6 * k], [-0.5 * k, 0.6 * k]], curve: -0.4 * k, sweat: 0.6 * k, ...o });
  const aflito = (t, o = {}) => ({ blink: piscar(t, 0.6), brow: [[-0.6, 0.4], [-0.6, 0.4]], curve: -0.35, ...o });

  // ------------------------------------------------------------------ 56. "O quinto nome nasce num esconderijo."
  // O campo de dia, o tanque no meio; a câmera aproxima devagar e, em "esconderijo", uma cabeça espia por cima da borda.
  const TQ = { x: 760, y: 820, s: 1.0 };
  function scEsconderijo(t) {
    const t0 = A0, sob = Math.sin(PI * clamp(prog(t, T.esc - 0.2, T.esc + 1.0))) ;
    let s = campo(t, 'dia');
    s += feixe(TQ.x + 330, TQ.y + 40, 0.7, t);
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.78, { dx: -40, hy: 0, face: { look: [-0.8, -0.2], blink: piscar(t, 1.1), brow: [[-0.4, 0.5], [-0.4, 0.5]] }, bob: lerp(260, 10, sob) });
    const z = kf(t, [[t0, 1.0], [T.esc, 1.3], [at(57), 1.4]]);
    return quadro(olhar(s, lerp(1080, TQ.x + 40, E.inOut(prog(t, t0, T.esc))), lerp(560, 700, prog(t, t0, at(57))), z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ 57. os midianitas e as cavernas
  // No alto do morro, contra o céu do entardecer, os midianitas passam em fila, em silhueta, com lanças. A câmera
  // acompanha; em "invadiram" ela treme de leve e aproxima.
  function scMidia(t) {
    const t0 = at(57);
    let s = ceu('sangue', t, { solX: 1500, solY: 520 }) + montanhas(t, { hora: 'tarde', y: 640, alto: 0.5, seed: 70 });
    s += `<path d="M -700 1500 L -700 760 Q 300 600 1100 640 Q 1800 680 2700 600 L 2700 1500 Z" fill="#3A2A2A" ${stk(6)}/>`;
    let g = '';
    for (let i = 0; i < 8; i++) {
      const x = -300 + i * 300 + (t - t0) * 140, y = 660 + Math.sin(x * 0.003) * 20 - (x > 1100 ? (x - 1100) * 0.02 : (1100 - x) * 0.04) * 0.3;
      const f = fig({ x, y: 650 + (i % 2) * 18, s: 0.62, c: GUERREIRO(i), t, walk: (t - t0) * 6.5 + i, lean: 4,
        armR: { to: [96, -200], hand: 'fist', prop: naMao(lanca(), -100 + (i % 3) * 8, 0.9), front: true } });
      g += sil(f.tudo, { op: 0.92, rim: 'pnRimQ', dx: 4, dy: -3 });
    }
    s += g + `<rect x="-700" y="720" width="3400" height="800" fill="#2A1E1E"/><path d="M -700 724 Q 300 690 1100 716 Q 1800 740 2700 700" fill="none" stroke="#1A1212" stroke-width="10"/>`;
    const [tx, ty] = tremor(t, T.inv, 6, 0.4);
    const z = kf(t, [[t0, 1.0], [T.inv, 1.08], [T.povo, 1.18]]);
    return quadro(olhar(s, lerp(760, 1180, prog(t, t0, T.povo)), 540, z, tx, ty), { vig: 1.4 });
  }
  // A encosta de pedra com três bocas de caverna; dentro, rostos do povo no escuro, olhando para fora. Plano curto,
  // afastando.
  function scCavernas(t) {
    const t0 = T.povo;
    let s = ceu('dia', t) + `<path d="M -700 1500 L -700 120 Q 200 40 960 90 Q 1700 30 2700 140 L 2700 1500 Z" fill="#A88A6A" ${stk(7)}/>`;
    const r = rng(71);
    for (let i = 0; i < 14; i++) { const x = -500 + r() * 2900, y = 180 + r() * 900; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(30 + r() * 40)} ${f1(10 + r() * 20)} ${f1(60 + r() * 60)} 0" fill="none" stroke="#7A6248" stroke-width="6" stroke-linecap="round"/>`; }
    const bocas = [[420, 520, 230, 200], [1060, 640, 260, 230], [1660, 470, 210, 190]];
    bocas.forEach(([bx, by, rw, rh], i) => {
      const id = 'nd8Cv' + i + '_' + (UID++);
      const d = `M ${bx - rw} ${by + rh * 0.4} Q ${bx - rw} ${by - rh} ${bx} ${by - rh} Q ${bx + rw} ${by - rh} ${bx + rw} ${by + rh * 0.4} Z`;
      s += `<path d="${d}" fill="#1A1210" ${stk(8)}/><clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`;
      [[-0.45, 0], [0.1, 1], [0.55, 2]].slice(0, i === 1 ? 3 : 2).forEach(([u, j]) => {
        const f = fig({ x: bx + u * rw, y: by + rh * 0.95, s: 0.42, c: POVO(i * 3 + j), t, bob: Math.sin(t * 1.3 + j) * 2, face: { look: [u < 0 ? 0.6 : -0.6, 0], blink: piscar(t, i + j * 0.7), brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.25 } });
        s += sil(f.tudo, { op: 0.45, rim: 'pnRimQ', dx: 2, dy: -2, rimOp: 0.4 });
      });
      s += `<rect x="${bx - rw}" y="${by - rh}" width="${rw * 2}" height="${rh * 2}" fill="#000" opacity="0.25"/></g>`;
      s += `<path d="M ${bx - rw - 30} ${by + rh * 0.4} Q ${bx} ${by + rh * 0.6} ${bx + rw + 30} ${by + rh * 0.4} L ${bx + rw + 40} ${by + rh * 0.4 + 40} Q ${bx} ${by + rh * 0.7 + 40} ${bx - rw - 40} ${by + rh * 0.4 + 40} Z" fill="#9A7C5E" ${stk(7)}/>`;
    });
    const z = lerp(1.35, 1.05, E.out(prog(t, t0, at(58))));
    return quadro(olhar(s, lerp(1060, 1000, prog(t, t0, at(58))), 520, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 58. Gideão malhando trigo dentro do tanque
  // Plano médio: ele bate o trigo com o pau, a palha voa; corte em "dentro": a câmera afasta e mostra o tanque inteiro;
  // em "esconder" ele para e espia por cima da borda, olhando para os lados.
  function scMalha(t) {
    const t0 = at(58), b = bate(t, t0 + 0.1);
    let s = campo(t, 'dia');
    const pal = palha(t, TQ.x + 150, TQ.y + 40, b.tb, Math.floor(b.tb * 10)) + palha(t, TQ.x + 150, TQ.y + 40, b.tb - PER, Math.floor(b.tb * 10) - 7);
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { lean: lerp(-2, 6, b.k), face: { look: [0.6, 0.6], blink: piscar(t, 0.4), brow: [[0.2, 0.2], [0.2, 0.2]], curve: -0.1 }, armR: malhaBraco(b.k), armL: { to: [-120, -190], hand: 'mitt' } }, pal);
    const z = lerp(1.6, 1.75, prog(t, t0, T.dentro)) + 0.015 * b.k;
    return quadro(olhar(s, TQ.x + 60, TQ.y - 200, z), { vig: 1.1 });
  }
  function scTanque(t) {
    const t0 = T.dentro, para = E.inOut(prog(t, T.esconder - 0.3, T.esconder + 0.2)), b = bate(t, at(58) + 0.1);
    const k = para > 0 ? lerp(b.k, 0.55, para) : b.k;
    let s = campo(t, 'dia');
    const pal = para < 0.5 ? palha(t, TQ.x + 150, TQ.y + 40, b.tb, Math.floor(b.tb * 10)) : '';
    // espia: olha para a esquerda, depois para a direita, e encolhe um pouco
    const olha = kf(t, [[T.esconder, 0.6], [T.esconder + 0.4, -0.9], [T.esconder + 1.1, -0.9], [T.esconder + 1.5, 0.9]]);
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 30 * para, lean: lerp(-2, 6, k) - 4 * para, face: { look: [olha, para > 0 ? -0.2 : 0.6], blink: piscar(t, 0.4), wide: 0.3 * para, brow: [[-0.4 * para, 0.4 * para], [-0.4 * para, 0.4 * para]], curve: -0.2 }, armR: malhaBraco(k), armL: { to: [-120, -190], hand: 'mitt' } }, pal);
    s += feixe(TQ.x + 330, TQ.y + 40, 0.7, t);
    const z = kf(t, [[t0, 1.45], [t0 + 0.9, 1.05, E.out], [T.esconder, 1.08], [at(59), 1.2]]);
    return quadro(olhar(s, lerp(TQ.x + 120, TQ.x + 80, prog(t, t0, at(59))), lerp(600, 640, prog(t, t0, at(59))), z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ 59. o Anjo do Senhor debaixo da árvore
  // Plano aberto: o tanque à esquerda e a grande árvore à direita; em "aparece" o anjo surge sentado debaixo dela, e
  // Gideão vira a cabeça. A câmera vai do tanque até a árvore.
  const AR = { x: 1560, y: 760, s: 0.85 }, AN = { x: 1560, y: 770, s: 0.62 };
  function scAparece(t) {
    const t0 = at(59), ap = E.out(prog(t, T.aparece - 0.1, T.aparece + 0.7)), vira = E.inOut(prog(t, T.aparece + 0.2, T.aparece + 0.7));
    let s = campo(t, 'dia', { arvore: false }) + arvore(AR.x, AR.y, AR.s, t);
    s += anjo(AN.x, AN.y, AN.s, t, { sentado: true, op: ap });
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 30, lean: 2, face: { look: [lerp(-0.9, 0.9, vira), -0.2], blink: piscar(t, 0.4), wide: 0.4 * vira, brow: [[-0.3, 0.5 * vira], [-0.3, 0.5 * vira]], curve: -0.1, open: 0.2 * vira, mouth: 'o' }, armR: malhaBraco(0.55), armL: { to: [-120, -190], hand: 'mitt' } });
    const cx = kf(t, [[t0, 900], [T.aparece, 1000], [T.diz + 0.4, 1250]]), z = kf(t, [[t0, 1.15], [T.aparece + 0.3, 1.0], [at(60), 1.08]]);
    return quadro(olhar(s, cx, 560, z), { vig: 1.1 });
  }
  // Por cima do ombro: Gideão de costas, grande, dentro do tanque (perto da câmera), e o anjo sentado sob a árvore,
  // falando (o brilho pulsa na fala). Empurrão lento até ele.
  function conversa(t, o = {}) {
    let s = campo(t, o.hora || 'dia', { arvore: false, solX: 300, solY: 260 });
    s += arvore(1380, 720, 0.75, t) + anjo(1380, 728, 0.56, t, { sentado: true, fala: o.fala || 0 });
    s += noTanque(t, 520, 900, 1.5, 1.2, { costas: true, bob: 20, lean: -3, luz: [1, 0.6], armR: { to: [130, -170], hand: 'mitt' }, armL: { to: [-120, -170], hand: 'mitt' }, ...(o.gid || {}) });
    return s;
  }
  function scSaudacao(t) {
    const t0 = T.fala59, fala = falaEntre(t, seg(59) + 0, fim(59)) > 0 && t > t0 ? 0.5 + 0.5 * Math.sin(t * 9) : 0;
    const bateG = Math.max(0, 1 - Math.abs(t - T.guerreiro - 0.1) / 0.3);
    const s = conversa(t, { fala: fala * 0.8 + 0.5 * bateG });
    const z = lerp(1.0, 1.18, E.inOut(prog(t, t0, at(60)))) + 0.04 * EZ.snap(prog(t, T.guerreiro - 0.1, T.guerreiro + 0.2));
    return quadro(olhar(s, lerp(1000, 1180, prog(t, t0, at(60))), 520, z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 60. "Poderoso guerreiro. Pra quem estava malhando trigo às escondidas."
  // O rosto de Gideão de perto, dentro do tanque: espanto; ele olha para trás (será comigo?) e leva a mão ao peito.
  // Corte em "Pra quem": de cima, ele encolhido no buraco com o trigo e o pau.
  function scIronia(t) {
    const t0 = at(60), atras = Math.sin(PI * clamp(prog(t, t0 + 0.2, t0 + 1.3))), peito = E.inOut(prog(t, t0 + 1.0, t0 + 1.4));
    let s = campo(t, 'dia');
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 20, tilt: -6 * atras, face: { look: [lerp(0.8, -1, atras), -0.1], blink: piscar(t, 0.9), wide: 0.6, brow: [[-0.3, 0.8], [-0.3, 0.8]], curve: -0.15, open: 0.25, mouth: 'o' },
      armR: { to: L2([150, -200], [30, -240], peito), hand: 'mitt', front: true }, armL: { to: [-120, -190], hand: 'mitt' } });
    const z = lerp(2.2, 2.45, prog(t, t0, T.pra60));
    return quadro(olhar(s, TQ.x - 10, TQ.y - 85, z), { vig: 1.2 });
  }
  function scEscondido(t) {
    const t0 = T.pra60;
    let s = campo(t, 'dia');
    s += noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 80, lean: 8, tilt: 10, face: { look: [-0.6, -0.4], blink: piscar(t, 0.9), wide: 0.4, brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3 }, armR: { to: [150, -170], hand: 'fist', prop: naMao(pau(), 10, 1) }, armL: { to: [-130, -160], hand: 'mitt' } }, feixe(TQ.x + 150, TQ.y + 120, 0.6, t));
    const z = kf(t, [[t0, 1.7], [t0 + 1.2, 1.2, E.out], [at(61), 1.12]]);
    return quadro(olhar(s, TQ.x, lerp(TQ.y - 120, TQ.y - 40, prog(t, t0, at(61))), z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 61. a queixa: "O Senhor nos abandonou."
  // Os dois no quadro (Gideão no tanque, o anjo sob a árvore); Gideão franze a testa. Corte em "Se": ele, mais perto,
  // fala com os braços abertos; corte em "O Senhor nos abandonou": os braços caem e a cabeça baixa.
  const GT = (t, o = {}) => noTanque(t, TQ.x, TQ.y, TQ.s, 0.8, { bob: 20, ...o });
  function scDois(t) {
    const t0 = at(61);
    let s = campo(t, 'dia', { arvore: false }) + arvore(AR.x, AR.y, AR.s, t) + anjo(AN.x, AN.y, AN.s, t, { sentado: true });
    s += GT(t, { face: { look: [0.9, -0.3], blink: piscar(t, 0.2), brow: [[0.3, 0.2], [0.3, 0.2]], curve: -0.3 }, armR: { to: [130, -170], hand: 'mitt' }, armL: { to: [-120, -190], hand: 'mitt' } });
    const z = lerp(1.0, 1.1, E.inOut(prog(t, t0, T.se61)));
    return quadro(olhar(s, lerp(1150, 1080, prog(t, t0, T.se61)), 560, z), { vig: 1.1 });
  }
  function scQueixa(t) {
    const t0 = T.se61, abre = E.inOut(prog(t, t0 + 0.1, t0 + 0.6)), por = Math.sin(PI * clamp(prog(t, T.porque - 0.1, T.aband)));
    let s = campo(t, 'dia');
    s += GT(t, { lean: -3, face: { look: [0.9, -0.4], blink: piscar(t, 0.2), brow: [[-0.5, 0.5], [-0.5, 0.5]], curve: -0.3, open: bocaDe(t, 61) },
      armR: { to: kf2(t, [[t0, [130, -170]], [t0 + 0.6, [190, -250]], [T.porque, [190, -250]], [T.porque + 0.4, [200, -300]], [T.aband, [190, -260]]]), hand: 'open' },
      armL: { to: kf2(t, [[t0, [-120, -190]], [t0 + 0.6, [-190, -250]], [T.porque + 0.4, [-200, -300]], [T.aband, [-190, -260]]]), hand: 'open' } });
    const z = lerp(1.7, 1.85, prog(t, t0, T.aband)) + 0.03 * por * abre;
    return quadro(olhar(s, TQ.x + 40, TQ.y - 90, z), { vig: 1.2 });
  }
  function scAbandonou(t) {
    const t0 = T.aband, cai = E.inOut(prog(t, T.abandonou - 0.2, T.abandonou + 0.4));
    let s = campo(t, 'dia');
    s += GT(t, { bob: 20 + 30 * cai, tilt: 8 * cai, face: { look: [lerp(0.6, 0.2, cai), lerp(-0.2, 0.9, cai)], blink: piscar(t, 0.2), brow: [[-0.7, 0.6], [-0.7, 0.6]], curve: -0.6, mw: 19, open: 0.38 * bocaDe(t, 61) },
      armR: { to: L2([190, -260], [100, -150], cai), hand: 'open' }, armL: { to: L2([-190, -260], [-100, -150], cai), hand: 'open' } });
    const z = lerp(2.15, 2.35, prog(t, t0, at(62)));
    return quadro(olhar(s, TQ.x, TQ.y - 90, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 62. "Eu sou o menor da minha família."
  // Gideão de perto, a mão no peito, falando; a câmera sobe e afasta: ele fica pequeno no buraco.
  function scMenor(t) {
    const t0 = at(62), peito = E.inOut(prog(t, t0, t0 + 0.4)), enc = E.inOut(prog(t, T.menor - 0.2, at(63)));
    let s = campo(t, 'dia');
    s += GT(t, { bob: 20 + 40 * enc, face: { look: [0.7, -0.5], blink: piscar(t, 0.8), brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.4, mw: 20, open: 0.4 * bocaDe(t, 62) },
      armR: { to: L2([130, -170], [30, -240], peito), hand: 'mitt', front: true }, armL: { to: [-120, -180], hand: 'mitt' } });
    const z = lerp(2.0, 1.05, enc), cy = lerp(TQ.y - 85, TQ.y - 60, enc);
    return quadro(olhar(s, lerp(TQ.x, TQ.x + 60, enc), cy, z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 63. "Deus não discutiu. Disse só: 'Eu estarei com você.'"
  // Por cima do ombro de Gideão: o anjo fala e o brilho dele cresce e pulsa; a câmera empurra até ele.
  function scEstarei(t) {
    const t0 = at(63), fala = t > T.eu63 - 0.05 && t < fim(63) + 0.1 ? 0.6 + 0.4 * Math.sin(t * 9) : 0;
    const s = conversa(t, { fala, gid: { tilt: 4 * E.inOut(prog(t, T.eu63, fim(63))) } });
    const z = kf(t, [[t0, 1.05], [T.eu63 - 0.2, 1.12], [at(64), 1.45, E.out]]);
    return quadro(olhar(s, lerp(1050, 1320, E.inOut(prog(t, t0, at(64)))), lerp(520, 470, prog(t, T.eu63, at(64))), z), { vig: 1.2 });
  }

  // ------------------------------------------------------------------ 64-66. o sinal: a rocha, o fogo e a voz
  // Ao entardecer. A rocha com a carne e os pães em cima (Jz 6:20); o anjo de pé ao lado, com a vara; Gideão à esquerda.
  const RO = { x: 1060, y: 920, s: 0.55 }, AP = { x: 1520, y: 940, s: 0.74 }, GD = { x: 520, y: 960, s: 0.86 };
  const TOPO = [RO.x - 10, RO.y - 462 * RO.s + 10];
  function comida(op) {
    const [x, y] = TOPO;
    return OP(op, `<ellipse cx="${x}" cy="${y + 4}" rx="120" ry="16" fill="#000" opacity="0.2"/>` +
      `<path d="M ${x - 90} ${y} Q ${x - 70} ${y - 50} ${x - 20} ${y - 46} Q ${x + 10} ${y - 30} ${x} ${y} Z" fill="#A8463A" ${stk(5)}/><path d="M ${x - 70} ${y - 20} Q ${x - 50} ${y - 36} ${x - 26} ${y - 30}" fill="none" stroke="#E8B0A0" stroke-width="5" stroke-linecap="round"/>` +
      [[x + 30, y - 10], [x + 80, y - 6], [x + 55, y - 30]].map(([bx, by]) => `<ellipse cx="${bx}" cy="${by}" rx="38" ry="14" fill="#E8C68A" ${stk(5)}/><path d="M ${bx - 18} ${by - 4} q 18 -6 36 0" fill="none" stroke="#C9A060" stroke-width="3"/>`).join(''));
  }
  // a mão de luz do anjo (o braço estendido para a esquerda) e a vara que sai dela até a ponta p (0 a 1: chega à rocha)
  function anjoVara(t, br, p, op = 1) {
    const fl = Math.sin(t * 1.4) * 8, ex = -lerp(90, 250, br), ey = lerp(-470 + 230, -470 + 160, br);
    const hx = AP.x + AP.s * ex, hy = AP.y + fl * AP.s * 0.3 + AP.s * (ey + fl);
    const tx = lerp(hx - 60, TOPO[0] + 40, p), ty = lerp(hy - 140, TOPO[1] - 20, p);
    const d = `M ${f1(hx + (hx - tx) * 0.25)} ${f1(hy + (hy - ty) * 0.25)} L ${f1(tx)} ${f1(ty)}`;
    return anjo(AP.x, AP.y, AP.s, t, { braco: br, lado: -1, op }) + OP(op, `<path d="${d}" ${stk(16)}/><path d="${d}" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/>`);
  }
  function rochaCena(t, o = {}) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 31, solX: 260, solY: 380 });
    s += arvore(1900, 780, 0.8, t) + rochedo(RO.x, RO.y, RO.s, o.luz || 0);
    return s;
  }
  function scSinal(t) {
    const t0 = at(64), br = E.inOut(prog(t, T.sinal - 0.2, T.sinal + 0.4)), p = E.inOut(prog(t, T.sinal + 0.2, T.e64 + 0.1));
    let s = rochaCena(t) + comida(1) + anjoVara(t, br, p);
    s += fig({ ...GD, c: GIDEAO, t, face: { look: [0.9, -0.2], blink: piscar(t, 0.4), brow: [[-0.2, 0.4], [-0.2, 0.4]], curve: 0, open: 0 }, armR: { to: [120, -200], hand: 'mitt' }, armL: { to: [-84, -150], hand: 'mitt' } }).tudo;
    const z = lerp(1.0, 1.15, E.inOut(prog(t, t0, T.e64)));
    return quadro(olhar(s, lerp(1000, 1180, prog(t, t0, T.e64)), 620, z), { vig: 1.2 });
  }
  // o fogo: a vara toca, o fogo sobe da rocha e queima a carne e os pães; clarão, tremor; Gideão recua
  const fogoK = (t) => EZ.over(prog(t, T.fogo - 0.05, T.fogo + 0.35)) * (1 - 0.45 * prog(t, T.vi, T.paz + 1));
  function fogoRocha(t, k) {
    if (k <= 0.01) return '';
    return fogueira(TOPO[0], TOPO[1] + 10, 330 * k, 430 * k, t, 21, { halo: 1.5 }) + centelhas(TOPO[0], TOPO[1] - 120, t, 16, 4, 260, 420, k);
  }
  function scFogo(t) {
    const t0 = T.e64, fk = fogoK(t), toque = E.inOut(prog(t, t0, T.fogo - 0.05)), cai = EZ.over(prog(t, T.fogo + 0.1, T.fogo + 0.55)), [tx, ty] = tremor(t, T.fogo, 14, 0.45);
    let s = rochaCena(t, { luz: fk }) + comida(1 - prog(t, T.fogo + 0.2, T.fogo + 0.9));
    s += anjoVara(t, 1, 1 - 0.15 * (1 - toque) + 0 * toque) + fogoRocha(t, fk);
    s += fig({ ...GD, x: GD.x - 50 * cai, c: GIDEAO, t, lean: -12 * cai, tilt: -8 * cai, face: medo(t, cai, { look: [0.9, -0.4], open: 0.3 * cai, mouth: 'o', blink: 0 }),
      armR: { to: L2([120, -200], [170, -380], cai), hand: 'open' }, armL: { to: L2([-84, -150], [-160, -360], cai), hand: 'open', back: true } }).tudo;
    const z = kf(t, [[t0, 1.15], [T.fogo - 0.05, 1.22], [T.fogo + 0.6, 1.0, E.out]]);
    const clarao = t > T.fogo ? 0.4 * (1 - prog(t, T.fogo, T.fogo + 0.3)) : 0;
    return quadro(olhar(s, lerp(1150, 960, prog(t, T.fogo, at(65))), 600, z, tx, ty) + `<rect width="${W}" height="${H}" fill="#FFE2A0" opacity="${r3(clarao)}"/>`, { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 65. o anjo some; "Vi o Anjo do Senhor face a face!"
  function scSome(t) {
    const t0 = at(65), some = E.inOut(prog(t, t0 + 0.2, T.entendeu + 0.5)), olha = E.inOut(prog(t, T.entendeu, T.entendeu + 0.5)), fk = fogoK(t);
    let s = rochaCena(t, { luz: fk }) + fogoRocha(t, fk);
    if (some < 1) s += anjo(AP.x, AP.y - 40 * some, AP.s * (1 - 0.2 * some), t, { op: 1 - some, fala: 0.3 }) + brilho(AP.x, AP.y - 250, 300 * (1 - some), 0.6 * (1 - some), 'jzGlowW');
    s += fig({ ...GD, x: GD.x - 50, c: GIDEAO, t, lean: -6, face: medo(t, 0.5 + 0.5 * olha, { look: [lerp(0.5, 1, olha), -0.3], open: 0.15 + 0.2 * olha, mouth: 'o' }),
      armR: { to: [150, -230], hand: 'open' }, armL: { to: [-110, -180], hand: 'open', back: true } }).tudo;
    const z = lerp(1.0, 1.12, E.inOut(prog(t, t0, T.vi)));
    return quadro(olhar(s, lerp(1000, 860, prog(t, t0, T.vi)), 600, z), { vig: 1.3 });
  }
  function scFace(t) {
    const t0 = T.vi, fk = fogoK(t), [tx, ty] = tremor(t, T.face, 6, 0.4);
    let s = rochaCena(t, { luz: fk }) + fogoRocha(t, fk);
    s += fig({ ...GD, x: GD.x - 50, c: GIDEAO, t, lean: -4, face: medo(t, 1, { look: [0.8, -0.4], open: bocaDe(t, 65), blink: 0 }),
      armR: { to: kf2(t, [[t0, [150, -230]], [t0 + 0.35, [160, -330]], [T.face, [150, -380]]]), hand: 'open' }, armL: { to: kf2(t, [[t0, [-110, -180]], [t0 + 0.35, [-150, -320]], [T.face, [-150, -370]]]), hand: 'open' } }).tudo;
    const z = kf(t, [[t0, 1.7], [T.face, 2.0], [at(66), 2.1]]);
    return quadro(olhar(s, GD.x - 30, GD.y - 330, z, tx, ty), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 66. "Ele achou que ia morrer." / "Paz seja com você!..."
  // Gideão de joelhos, encolhido, tremendo, com o fogo baixando na rocha; corte em "Paz": a luz desce do céu sobre ele,
  // pulsando a cada frase da voz; ele ergue a cabeça e o rosto se acalma em "Você não morrerá".
  function joelhos(t, o = {}) {
    const tr = o.treme || 0;
    return sentado({ x: GD.x + Math.sin(t * 40) * 3 * tr, y: GD.y, s: GD.s, c: GIDEAO, t, k: 0.75, lean: o.lean ?? 8, tilt: o.tilt ?? 10, face: o.face, armR: o.armR, armL: o.armL }).tudo;
  }
  function scMorrer(t) {
    const t0 = at(66), fk = fogoK(t), cai = E.inOut(prog(t, t0, t0 + 0.5));
    let s = rochaCena(t, { luz: fk * 0.8 }) + fogoRocha(t, fk);
    s += joelhos(t, { treme: 1, lean: 10 * cai, tilt: 14 * cai, face: medo(t, 1, { look: [0.3, 0.8], lid: 0.2, blink: piscar(t, 0.5) }),
      armR: { to: L2([150, -230], [60, -350], cai), hand: 'mitt', front: true }, armL: { to: L2([-110, -180], [-50, -360], cai), hand: 'mitt', front: true } });
    s += escuro(0.18 * prog(t, t0, T.paz), '#2A1A30');
    const z = lerp(1.35, 1.55, E.inOut(prog(t, t0, T.paz)));
    return quadro(olhar(s, lerp(GD.x + 160, GD.x + 60, prog(t, t0, T.paz)), GD.y - 220, z), { vig: 1.4 });
  }
  function scPaz(t) {
    const t0 = T.paz, fk = fogoK(t);
    const fala = [[seg(66) + 0, 0], [pw(66, 'peace'), fim(66)]].length && (t > pw(66, 'peace') - 0.05 && t < fim(66) + 0.1) ? falaEntre(t, pw(66, 'peace'), fim(66)) : 0;
    const desce = E.out(prog(t, t0, t0 + 0.6)), ergue = E.inOut(prog(t, T.nao, T.nao + 0.6)), calma = E.inOut(prog(t, T.voce2 - 0.2, T.voce2 + 0.6));
    let s = rochaCena(t, { luz: fk * 0.7 }) + fogoRocha(t, fk) + escuro(0.18, '#2A1A30');
    s += luzDoCeu(t, GD.x, { y: GD.y - 120, op: desce, fala });
    s += joelhos(t, { treme: 1 - ergue, lean: lerp(10, 2, ergue), tilt: lerp(14, -6, ergue), face: { look: [lerp(0.3, 0.1, ergue), lerp(0.8, -1, ergue)], blink: piscar(t, 0.5), wide: lerp(0.5, 0.1, calma), brow: [[lerp(-0.5, -0.1, calma), lerp(0.6, 0.2, calma)], [lerp(-0.5, -0.1, calma), lerp(0.6, 0.2, calma)]], curve: lerp(-0.4, 0.25, calma), sweat: 0.6 * (1 - calma), lid: 0.15 * calma },
      armR: { to: L2([60, -350], [90, -160], ergue), hand: 'mitt', front: ergue < 0.5 }, armL: { to: L2([-50, -360], [-90, -160], ergue), hand: 'mitt', front: ergue < 0.5 } });
    s += brilho(GD.x, GD.y - 300, 260, 0.35 * desce * (0.7 + 0.3 * fala), 'jzGlowW');
    const z = kf(t, [[t0, 1.5], [T.nao, 1.35], [at(67), 1.15]]);
    return quadro(olhar(s, GD.x + 80, lerp(GD.y - 260, GD.y - 320, prog(t, t0, at(67))), z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ 67-68. o altar "O Senhor é Paz"
  // Gideão põe as pedras uma a uma (o altar sobe); o cartão do 5º nome em "nome"; depois, o altar pronto ao
  // entardecer, Gideão ao lado, e a câmera aproxima em "altar".
  const AL = { x: 1080, y: 930, s: 1.0 };
  function cenaAltar(t, k, o = {}) {
    let s = deserto(t, { hora: 'tarde', y: 600, seed: 31, solX: 1500, solY: 470 }) + arvore(1900, 780, 0.8, t) + rochedo(RO.x - 900, RO.y, RO.s, 0);
    s += altar(AL.x, AL.y, AL.s, t, { k, seed: 23 });
    return s + (o.extra || '');
  }
  function scConstroi(t) {
    const t0 = at(67), k = prog(t, T.construiu - 0.1, T.nome + 0.05), ciclo = (t - t0) * 2.4, sobe = 0.5 - 0.5 * Math.cos(ciclo * 2 * PI);
    let s = cenaAltar(t, k);
    s += fig({ x: AL.x - 330, y: AL.y + 20, s: 0.85, c: GIDEAO, t, lean: 6 + 6 * sobe, face: { look: [0.8, 0.6], blink: piscar(t, 0.3), curve: 0.1, brow: [[0.1, 0.2], [0.1, 0.2]] },
      armR: { to: L2([150, -150], [175, -250], sobe), hand: 'mitt' }, armL: { to: L2([110, -140], [140, -250], sobe), hand: 'mitt', front: true } }).tudo;
    const z = lerp(1.1, 1.22, E.inOut(prog(t, t0, T.nome)));
    return quadro(olhar(s, lerp(880, 980, prog(t, t0, T.nome)), 700, z), { vig: 1.2 });
  }
  function scCartao(t) { return nomeCard(t, T.nome, 5, { sub: 'THE NAME OF AN ALTAR', heb: pw(67, 'jehovah'), trad: pw(67, 'lord', -0.25), dur: 1.2 }); }
  function scDeNovo(t) {
    const t0 = T.um68, bt = Math.max(0, 1 - Math.abs(t - T.altar68 - 0.1) / 0.3);
    let s = cenaAltar(t, 1) + brilho(AL.x, AL.y - 160, 420, 0.3 + 0.2 * bt, 'pnLuzQ');
    s += fig({ x: AL.x - 330, y: AL.y + 20, s: 0.85, c: GIDEAO, t, face: { look: [0.8, 0.2], blink: piscar(t, 0.3), curve: 0.3, lid: 0.15 }, armR: { to: [96, -140], hand: 'mitt' }, armL: { to: [-90, -140], hand: 'mitt' } }).tudo;
    const z = kf(t, [[t0, 1.0], [T.altar68, 1.12], [A1, 1.2]]);
    return quadro(olhar(s, lerp(960, AL.x - 40, prog(t, t0, A1)), 660, z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ sons
  const batidas = (a, b, t0) => { const r = []; for (let k = 0; ; k++) { const tb = t0 + k * PER + PER * 0.99; if (tb >= b) break; if (tb > a) r.push([tb, 'baque', 0.18]); } return r; };
  const som = [
    [A0, 'brisa', 0.25, at(57) - A0], [T.esc, 'whoosh2', 0.22],
    [at(57), 'passos_b', 0.4, T.povo - at(57)], [T.mid, 'trompa_a', 0.35],
    [T.povo, 'vento_a', 0.25, at(58) - T.povo],
    ...batidas(at(58), T.esconder - 0.3, at(58) + 0.1).filter((_, i) => i % 2 === 0),
    [T.esconder, 'whoosh2', 0.2],
    [T.aparece, 'ceu_abre', 0.4], [T.fala59, 'sino_grave', 0.25],
    [at(60), 'whoosh2', 0.3], [T.pra60, 'whoosh2', 0.25],
    [T.se61, 'pano', 0.25],
    [T.menor, 'whoosh2', 0.25],
    [T.eu63, 'sino_grave', 0.3],
    [at(64), 'vento_a', 0.25, T.fogo - at(64)], [T.sinal + 0.2, 'pano', 0.2], [T.fogo - 0.05, 'toque', 0.3],
    [T.fogo, 'fogo_cai', 0.7], [T.fogo + 0.05, 'baque', 0.45], [T.fogo + 0.3, 'fogo', 0.4, T.paz + 1.2 - T.fogo],
    [T.entendeu - 0.2, 'sugada', 0.35], [T.vi, 'coracao', 0.4],
    [T.paz, 'ceu_abre', 0.45],
    ...[0, 1, 2, 3, 4, 5].map((i) => [lerp(T.construiu, T.nome, i / 6), 'pedras', 0.22]),
    [T.nome + 0.3, 'carimbo', 0.45], [T.nome + 0.3, 'sino_grave', 0.3],
    [T.um68, 'brisa', 0.25, A1 - T.um68],
  ];

  return { som, cenas: [
    { a: A0, b: at(57), f: scEsconderijo, ref: null, cut: true },
    { a: at(57), b: T.povo, f: scMidia, ref: [[at(57), 'Judges 6:1-2']], cut: true, dark: true },
    { a: T.povo, b: at(58), f: scCavernas, ref: null, cut: true },
    { a: at(58), b: T.dentro, f: scMalha, ref: [[at(58), 'Judges 6:11']], cut: true },
    { a: T.dentro, b: at(59), f: scTanque, ref: null, cut: true },
    { a: at(59), b: T.fala59, f: scAparece, ref: [[at(59), 'Judges 6:12']], cut: true },
    { a: T.fala59, b: at(60), f: scSaudacao, ref: null, cut: true },
    { a: at(60), b: T.pra60, f: scIronia, ref: null, cut: true },
    { a: T.pra60, b: at(61), f: scEscondido, ref: null, cut: true },
    { a: at(61), b: T.se61, f: scDois, ref: [[at(61), 'Judges 6:13']], cut: true },
    { a: T.se61, b: T.aband, f: scQueixa, ref: null, cut: true },
    { a: T.aband, b: at(62), f: scAbandonou, ref: null, cut: true },
    { a: at(62), b: at(63), f: scMenor, ref: [[at(62), 'Judges 6:15']], cut: true },
    { a: at(63), b: at(64), f: scEstarei, ref: [[at(63), 'Judges 6:16']], cut: true },
    { a: at(64), b: T.e64, f: scSinal, ref: [[at(64), 'Judges 6:21']], cut: true },
    { a: T.e64, b: at(65), f: scFogo, ref: null, cut: true },
    { a: at(65), b: T.vi, f: scSome, ref: [[at(65), 'Judges 6:22']], cut: true },
    { a: T.vi, b: at(66), f: scFace, ref: null, cut: true },
    { a: at(66), b: T.paz, f: scMorrer, ref: [[at(66), 'Judges 6:23']], cut: true },
    { a: T.paz, b: at(67), f: scPaz, ref: null, cut: true },
    { a: at(67), b: T.nome, f: scConstroi, ref: [[at(67), 'Judges 6:24']], cut: true },
    { a: T.nome, b: T.um68, f: scCartao, ref: null, cut: true, dark: true },
    { a: T.um68, b: A1, f: scDeNovo, ref: null, cut: true },
  ] };
})();


// ====================================================================== bloco 9
// Bloco 9: o sexto nome, "O Senhor proverá" (parte 9 do roteiro, frases 69 a 82; Gênesis 22:1-14; 2 Crônicas 3:1;
// João 1:29). Planos: a subida de três dias (os dois de costas, a caminho do monte); a memória do menino; a voz de noite
// ("Tome seu filho"); Isaque à porta da tenda; Moriá ao longe; o rosto de Abraão; os dois andando com a lenha, as brasas
// e a faca (travelling); o diálogo andando ("Meu pai!" / "Sim, meu filho." / "onde está o cordeiro?" / "Deus mesmo há de
// prover"); os dois de costas subindo; o altar no alto; de longe, em silhueta, o filho sobre a lenha; a mão com a faca
// erguida e parada, e a luz do céu; "Não toque no rapaz" (o braço desce); o carneiro preso no arbusto; o lugar e o
// cartão do 6º nome; Salomão e o templo num monte; a memória da pergunta; João à beira do rio e Jesus chegando de longe.
// Sem violência: a faca nunca aparece perto de Isaque; no plano da faca, Isaque está fora do quadro.
const BLOCO_9 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const escurece = (op, cor = '#000') => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="8000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const md = (v, m) => ((v % m) + m) % m;
  const A0 = LIMITES[8], A1 = LIMITES[9];

  // ================================================================ tempos
  const T = {
    subida: at(69), menino: at(70), ordem: at(71), isq: pw(71, 'isaac', -0.12), va: pw(71, 'go', -0.12), mandou: pw(71, 'told', -0.22),
    lenha: at(72), cam: at(73), pai: at(74), corde: at(75), resp: at(76), juntos: pw(76, 'and', -0.1),
    cume: at(77), amarrou: pw(77, 'bound', -0.1), faca: pw(77, 'took', -0.1), voz: pw(78, 'abraham', -0.12),
    olhos: at(79), lugar: at(80), card: pw(80, 'place', -0.1), salomao: at(81), templo: pw(81, 'temple', -0.12),
    memo: at(82), volta: pw(82, 'comes', -0.12), joao: pw(82, 'said', -0.12),
  };

  // ================================================================ peças deste bloco
  // passo de quem anda
  const passo = (t, v = 5.4, f0 = 0) => t * v + f0;
  // o pote de brasas pendurado na mão, sempre em pé (o pote fica atrás da mão, que segura a borda)
  const potMao = (t, k = 0.95) => (x, y) => G(x, y + 50 * k, k, brasas(t));
  // Isaque com a lenha nos ombros (Gn 22:6): o feixe atravessado atrás do pescoço, as duas mãos nas pontas
  function isaqueLenha(o) {
    const L = fig({ ...o, armL: { to: [-146, -318], hand: 'fist' }, armR: { to: [146, -318], hand: 'fist' } });
    const s = o.s || 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    const feixe = `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${G(0, bob - 318, 1.35, lenhaFeixe(-2))}</g>`;
    return L.sombra + L.tras + L.pes + L.corpo + L.ombros + feixe + L.cabeca + L.bracoL + L.bracoR;
  }
  // Abraão com as brasas (mão do lado de Isaque) e a faca (do outro lado, apontada para baixo)
  function abraaoAnda(t, o) {
    const sw = o.walk == null ? 0 : Math.sin(o.walk);
    return fig({ ...o, c: ABRAAO, t,
      armL: { to: [-104 - sw * 8, -150], hand: 'fist', prop: potMao(t), propBack: true },
      armR: { to: [100 + sw * 8, -150], hand: 'fist', prop: naMao(faca(), 0, 0.8) } }).tudo;
  }

  // o monte de Moriá ao longe (um pico mais alto que a cadeia); cor pela hora
  function picoLonge(x, y, s, hora) {
    const cor = { dia: '#9AA88C', aurora: '#8E7488', tarde: '#B98A74', noite: '#2C2A42' }[hora] || '#9AA88C';
    return G(x, y, s, `<path d="M -520 0 Q -330 -120 -180 -300 Q -60 -440 20 -430 Q 120 -420 220 -280 Q 360 -110 560 0 Z" fill="${cor}" ${stk(5, shade(cor, 0.6))}/>` +
      `<path d="M -40 -400 q 30 70 10 150 M 110 -330 q 20 60 -6 130 M -190 -250 q 16 50 -10 110" fill="none" stroke="${shade(cor, 0.72)}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`);
  }

  // o caminho (travelling): céu, a cadeia de montanhas e o pico de Moriá que passam devagar, e o chão que passa
  // na velocidade do passo (os dois andam parados no quadro; quem anda é o chão). Pés em y 960.
  const V = 70;
  function trilha(t, o = {}) {
    const hora = o.hora || 'dia', A = areia(hora), r = rng(o.seed || 91), Y = o.y ?? 690, u = t - A0;
    let s = ceu(hora, t, { solX: 1700, solY: hora === 'aurora' ? 470 : 210 });
    s += `<g transform="translate(${f1(-u * V * 0.04)} 0)">${montanhas(t, { hora, y: Y, alto: 0.55, seed: 64, vales: [200, 1900] })}</g>`;
    s += picoLonge(1520 - u * V * 0.07, Y + 6, 0.9, hora);
    s += `<rect x="-700" y="${Y}" width="3400" height="1000" fill="${A[1]}"/>`;
    s += `<path d="M -700 ${Y + 2} L 2700 ${Y + 2}" ${stk(4, shade(A[1], 0.7))}/>`;
    // a trilha batida em que eles andam
    s += `<path d="M -700 900 Q 960 870 2700 900 L 2700 1060 Q 960 1030 -700 1060 Z" fill="${A[0]}" stroke="${shade(A[0], 0.8)}" stroke-width="4"/>`;
    // pedras e tufos que passam
    for (let i = 0; i < 22; i++) {
      const x = md(r() * 3200 - u * V * (0.6 + 0.4 * (i % 2)), 3200) - 600, y = Y + 40 + r() * 140 + (i % 2) * 240, w = 18 + r() * 40;
      if (i % 3) s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x - w * 0.8)} ${f1(y - w * 0.7)} ${f1(x)} ${f1(y - w * 0.75)} Q ${f1(x + w * 0.9)} ${f1(y - w * 0.6)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(A[1], 0.82)}" ${stk(4)}/>`;
      else { let g = ''; for (let j = -3; j <= 3; j++) g += `<path d="M 0 0 Q ${j * 6} -20 ${j * 14} ${-30 - Math.abs(3 - Math.abs(j)) * 10}" fill="none" stroke="#8A7A4A" stroke-width="4" stroke-linecap="round"/>`; s += G(x, y, 0.8, g); }
    }
    for (let i = 0; i < 12; i++) { const x = md(r() * 3200 - u * V, 3200) - 600, y = 1080 + r() * 200; s += `<path d="M ${f1(x)} ${f1(y)} q 40 -10 80 0" fill="none" stroke="${shade(A[2], 0.85)}" stroke-width="5" stroke-linecap="round"/>`; }
    return s;
  }
  // os dois andando lado a lado (Isaque à esquerda, Abraão à direita); o: faces e opções extras
  const PAR = { ix: 800, ax: 1170, y: 960, is: 0.82, as: 0.88 };
  function par(t, o = {}) {
    let s = isaqueLenha({ x: PAR.ix, y: PAR.y, s: PAR.is, c: ISAQUE, t, walk: passo(t, 5.4, 1.3), face: { blink: piscar(t, 2), look: [0.85, -0.25], ...(o.fi || {}) } });
    s += abraaoAnda(t, { x: PAR.ax, y: PAR.y, s: PAR.as, walk: passo(t, 5.4), face: { blink: piscar(t, 0.4), look: [-0.85, 0.25], ...(o.fa || {}) } });
    return s;
  }
  const rostoI = (b = 0) => [PAR.ix, PAR.y - 398 * PAR.is + b];
  const rostoA = (b = 0) => [PAR.ax, PAR.y - 398 * PAR.as + b];

  // o alto do monte (tarde): céu, montanhas lá embaixo, névoa e a meseta de pedra. Chão em y ~900.
  function cume(t, o = {}) {
    const hora = o.hora || 'tarde';
    let s = ceu(hora, t, { solX: o.solX ?? 1560, solY: o.solY ?? 470 });
    s += montanhas(t, { hora, y: 840, alto: 0.4, seed: 77, vales: [300, 1700] });
    s += `<rect x="-700" y="780" width="3400" height="170" fill="#FFE6C8" opacity="0.28"/>`;
    const ch = hora === 'tarde' ? '#B08A6C' : '#A89474';
    s += `<path d="M -700 1500 L -700 930 Q -200 890 300 900 Q 960 878 1600 896 Q 2100 906 2700 940 L 2700 1500 Z" fill="${ch}" ${stk(7)}/>`;
    s += `<path d="M -500 960 Q 300 930 960 928 Q 1600 930 2400 970" fill="none" stroke="${shade(ch, 1.15)}" stroke-width="9" stroke-linecap="round" opacity="0.6"/>`;
    const r = rng(o.seed || 19);
    for (let i = 0; i < 9; i++) { const x = -400 + r() * 2900, y = 980 + r() * 300, w = 30 + r() * 50; s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x - w * 0.8)} ${f1(y - w * 0.7)} ${f1(x)} ${f1(y - w * 0.75)} Q ${f1(x + w * 0.9)} ${f1(y - w * 0.6)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(ch, 0.8)}" ${stk(4)}/>`; }
    return s;
  }

  // o rio (Jo 1:28-29, João batizando do outro lado do Jordão): dia, a margem de lá, a água correndo e a margem de cá
  function rio(t) {
    let s = ceu('dia', t, { solX: 1650, solY: 190 });
    s += montanhas(t, { hora: 'dia', y: 600, alto: 0.6, seed: 23, vales: [500, 1500] });
    s += `<path d="M -700 600 L 2700 600 L 2700 700 Q 960 690 -700 700 Z" fill="#C9B48E" ${stk(4)}/>`;
    s += `<path d="M -700 694 Q 960 684 2700 694 L 2700 800 Q 960 790 -700 806 Z" fill="url(#ndAgua)" ${stk(5)}/>`;
    for (let i = 0; i < 18; i++) { const r = rng(300 + i), x = md(r() * 3200 + t * 60, 3200) - 600, y = 712 + r() * 76; s += `<path d="M ${f1(x)} ${f1(y)} q 30 -7 60 0" fill="none" stroke="#E6F6FF" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`; }
    s += `<path d="M -700 800 Q 960 786 2700 798 L 2700 1500 L -700 1500 Z" fill="#DCC08E" ${stk(5)}/>`;
    // juncos na beira
    [[-160, 800], [260, 806], [1180, 796], [1880, 800], [2280, 804]].forEach(([x, y], i) => {
      let g = ''; for (let j = -3; j <= 3; j++) { const a = j * 9 + Math.sin(t * 1.5 + i + j) * 4; g += `<path d="M 0 0 Q ${f1(a * 0.5)} -50 ${f1(a * 1.6)} ${-110 - (3 - Math.abs(j)) * 18}" fill="none" stroke="#5E7A3C" stroke-width="7" stroke-linecap="round"/>`; }
      s += G(x, y, 0.9, g);
    });
    return s;
  }

  // ================================================================ 1. a subida de três dias (frase 69, Gn 22:4)
  // aurora; os dois de costas, pequenos, na trilha que leva ao pico; a câmera empurra para o monte
  function scSubida(t) {
    const t0 = T.subida, p = prog(t, t0, T.menino), tTres = pw(69, 'threeday');
    let s = ceu('aurora', t, { solX: 1500, solY: lerp(520, 470, p) }) + montanhas(t, { hora: 'aurora', y: 640, alto: 0.6, seed: 64 });
    s += picoLonge(1080, 650, 1.0, 'aurora');
    const A = areia('aurora');
    s += `<rect x="-700" y="640" width="3400" height="900" fill="${A[1]}"/><path d="M -700 642 L 2700 642" ${stk(4, shade(A[1], 0.7))}/>`;
    // a trilha que sobe até o pé do monte
    s += `<path d="M 700 1500 Q 860 900 1040 660 L 1080 660 Q 1060 900 1240 1500 Z" fill="${A[0]}" stroke="${shade(A[0], 0.8)}" stroke-width="4"/>`;
    const r = rng(8);
    for (let i = 0; i < 10; i++) { const x = -300 + r() * 2600, y = 700 + r() * 500, w = 20 + r() * 40; if (Math.abs(x - 960) < 260) continue; s += `<path d="M ${f1(x - w)} ${f1(y)} Q ${f1(x)} ${f1(y - w)} ${f1(x + w)} ${f1(y)} Z" fill="${shade(A[1], 0.82)}" ${stk(4)}/>`; }
    // os dois de costas, subindo (ficam menores)
    const y = lerp(960, 880, p), k = lerp(0.44, 0.36, p);
    s += costas({ x: lerp(890, 925, p), y, s: k * 0.92, c: ISAQUE, t, walk: passo(t, 5.2, 1.3), luz: [-1, 0.6] }).tudo;
    s += costas({ x: lerp(1020, 1030, p), y: y - 4, s: k, c: ABRAAO, t, walk: passo(t, 5.2), luz: [-1, 0.6] }).tudo;
    const z = lerp(1.0, 1.28, E.inOut(prog(t, t0, T.menino + 0.3))) + 0.03 * EZ.snap(prog(t, tTres - 0.1, tTres + 0.25));
    return quadro(olhar(s, lerp(960, 1000, p), lerp(560, 600, p), z), { vig: 1.3 });
  }

  // ================================================================ 2. a memória do menino (frase 70)
  // o menino Isaque, pequeno, de mão dada com Abraão à porta da tenda (película da memória)
  function scMenino(t) {
    const t0 = T.menino, tE = pw(70, 'waited');
    let s = ND_DEFS + deserto(t, { hora: 'dia', y: 600, seed: 12, solX: 1600, solY: 200 });
    s += tenda(560, 900, 0.95, t, { luz: 0.3 });
    s += fig({ x: 1060, y: 930, s: 0.85, c: ABRAAO, t, face: { blink: piscar(t, 1), look: [0.7, 0.6], curve: 0.6, mw: 26 },
      armR: { to: [164, -156], hand: 'mitt' }, armL: { to: [-84, -150] } }).tudo;
    s += fig({ x: 1272, y: 930, s: 0.5, c: ISAQUE, t, bob: -Math.abs(Math.sin(t * 3)) * 6, face: { blink: piscar(t, 3), look: [-0.7, -0.7], curve: 0.7, open: 0.2 },
      armL: { to: [-156, -254], hand: 'mitt' }, armR: { to: [96, -150] } }).tudo;
    const z = lerp(1.08, 1.26, E.inOut(prog(t, t0, T.ordem))) + 0.03 * EZ.snap(prog(t, tE - 0.1, tE + 0.2));
    return memoria(olhar(s, lerp(1060, 1130, prog(t, t0, T.ordem)), 690, z), t, t0);
  }

  // ================================================================ 3. a voz, de noite (frase 71: "Um dia, Deus disse a Abraão: Tome seu filho...")
  // Abraão diante da tenda, de noite; a luz desce do céu na palavra "Deus" e pulsa com a voz; a câmera chega ao rosto
  const tVozI = pw(71, 'take'), tVozF = wt(71, 'moriah') + 0.5;
  const vozDe = (t) => Math.max(0.25 * EZ.over(prog(t, pw(71, 'god') - 0.05, pw(71, 'god') + 0.4)), falaEntre(t, tVozI, tVozF));
  function scVoz(t) {
    const t0 = T.ordem, tD = pw(71, 'god'), luz = EZ.over(prog(t, tD - 0.1, tD + 0.45)), fa = falaEntre(t, tVozI, tVozF);
    let s = deserto(t, { hora: 'noite', y: 640, seed: 5, lua: false });
    s += tenda(520, 900, 1.0, t, { luz: 0.5, noite: 1 });
    s += luzDoCeu(t, 1180, { y: 900, op: luz, fala: fa });
    const olha = EZ.snap(prog(t, tD, tD + 0.5));
    s += fig({ x: 1140, y: 950, s: 0.95, c: ABRAAO, t, face: { blink: piscar(t, 0.7) * (1 - olha), look: L2([-0.4, 0.2], [0.25, -1], olha), wide: 0.4 * olha, brow: [[-0.2 * olha, 0.5 * olha], [-0.2 * olha, 0.5 * olha]] },
      armL: { to: [-84, -150] }, armR: { to: [92, -150] } }).tudo;
    s += brilho(1160, 600, 520, 0.35 * luz, 'jzGlowW');
    const z = kf(t, [[t0, 1.0], [tD, 1.08], [tVozI, 1.45], [T.isq, 1.6]]) + 0.03 * fa;
    const cx = kf(t, [[t0, 940], [tVozI, 1140]]), cy = kf(t, [[t0, 560], [tVozI, 600]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  // ================================================================ 4. "Isaque, a quem você ama" (Isaque à porta da tenda, com a lamparina)
  function scIsaque(t) {
    const t0 = T.isq;
    let s = deserto(t, { hora: 'noite', y: 640, seed: 6, lua: false });
    s += tenda(960, 920, 1.25, t, { luz: 1, noite: 1 });
    s += brilho(980, 660, 460, 0.55, 'pnLuzQ');
    s += fig({ x: 1010, y: 960, s: 0.84, c: ISAQUE, t, face: { blink: piscar(t, 1.8), look: [0.15, 0.1], curve: 0.3, lid: 0.12 }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    s += tinta('#3A4A70', 0.12);
    const z = lerp(1.35, 1.62, E.inOut(prog(t, t0, T.va)));
    return quadro(olhar(s, 1010, lerp(640, 630, prog(t, t0, T.va)), z), { vig: 1.5 });
  }

  // ================================================================ 5. "e vá para a região de Moriá" (Abraão de costas; o pico ao longe, na aurora)
  function scMoria(t) {
    const t0 = T.va, p = prog(t, t0, T.mandou), tM = pw(71, 'moriah');
    let s = ceu('aurora', t, { solX: 1320, solY: 560 }) + montanhas(t, { hora: 'aurora', y: 660, alto: 0.6, seed: 64 });
    s += picoLonge(1300, 670, 1.15, 'aurora');
    const A = areia('aurora');
    s += `<rect x="-700" y="660" width="3400" height="900" fill="${A[2]}"/><path d="M -700 662 L 2700 662" ${stk(4, shade(A[2], 0.7))}/>`;
    s += costas({ x: 560, y: 1160, s: 1.1, c: ABRAAO, t, bob: Math.sin(t * 1.4) * 2, luz: [1, 0.8], armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.0, 1.2, E.inOut(p)) + 0.03 * EZ.snap(prog(t, tM - 0.1, tM + 0.25));
    return quadro(olhar(s, lerp(860, 1040, E.inOut(p)), 560, z), { vig: 1.4 });
  }

  // ================================================================ 6. "E mandou sacrificar o menino ali." (o rosto de Abraão)
  function scRosto(t) {
    const t0 = T.mandou, tS = pw(71, 'sacrifice'), k = E.inOut(prog(t, tS - 0.1, tS + 0.7));
    let s = ceu('aurora', t, { solX: 1500, solY: 560 }) + montanhas(t, { hora: 'aurora', y: 820, alto: 0.6, seed: 64 });
    s += fig({ x: 960, y: 1100, s: 1.0, c: ABRAAO, t, face: { blink: piscar(t, 0.9), look: L2([0.3, -0.1], [0.1, 0.7], k), lid: 0.45 * k, brow: [[-0.45 * k, 0.45 * k], [-0.45 * k, 0.45 * k]], curve: -0.25 * k },
      armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.85, 2.15, E.inOut(prog(t, t0, T.lenha)));
    return quadro(olhar(s, 960, 690, z) + escurece(0.25 * k), { vig: 1.6 });
  }

  // ================================================================ 7. a lenha, as brasas e a faca (frase 72, Gn 22:6): travelling
  function scLenha(t) {
    const t0 = T.lenha, tA = pw(72, 'abraham'), tF = pw(72, 'knife');
    const s = trilha(t, { hora: 'dia' }) + par(t);
    const [ix, iy] = rostoI(60), [ax, ay] = rostoA(120);
    const cx = kf(t, [[t0, ix], [tA - 0.3, ix + 20], [tA + 0.3, ax]]), cy = kf(t, [[t0, iy], [tA - 0.3, iy], [tA + 0.3, ay]]);
    const z = kf(t, [[t0, 1.5], [tA - 0.3, 1.6], [tA + 0.3, 1.45], [tF, 1.5], [T.cam, 1.62]]) + 0.03 * EZ.snap(prog(t, tF - 0.1, tF + 0.2));
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 8. o diálogo andando (frases 73 a 76, Gn 22:7-8)
  // 73: os dois lado a lado; em "Meu pai!" Isaque fala, virado para o pai
  function scCaminho(t) {
    const t0 = T.cam, tM = pw(73, 'my');
    const fi = { open: falaEntre(t, tM, fim(73)), look: tM - 0.2 < t ? [0.9, -0.35] : [0.2, -0.1] };
    const s = trilha(t, { hora: 'dia' }) + par(t, { fi, fa: { look: [0.2, 0.1] } });
    const z = lerp(1.12, 1.24, E.inOut(prog(t, t0, T.pai))) + 0.04 * EZ.snap(prog(t, tM - 0.1, tM + 0.2));
    return quadro(olhar(s, lerp(985, 940, E.inOut(prog(t, tM - 0.3, tM + 0.4))), 700, z), { vig: 1.2 });
  }
  // 74: Abraão, de perto: "Sim, meu filho."
  function scPai(t) {
    const t0 = T.pai, s = trilha(t, { hora: 'dia' }) + par(t, { fa: { open: bocaDe(t, 74), curve: 0.25, look: [-0.9, 0.35] } });
    const [x, y] = rostoA(40);
    return quadro(olhar(s, x - 40, y, lerp(1.85, 1.98, prog(t, t0, T.corde))), { vig: 1.3 });
  }
  // 75: Isaque, de perto, olhando para o pai: "As brasas e a lenha estão aqui, mas onde está o cordeiro?"
  function scCordeiro(t) {
    const t0 = T.corde, tC = pw(75, 'lamb');
    const fi = { open: bocaDe(t, 75), look: [0.9, -0.4], brow: [[-0.25, 0.35], [-0.25, 0.35]] };
    const s = trilha(t, { hora: 'dia' }) + par(t, { fi, fa: { look: [-0.9, 0.35] } });
    const [x, y] = rostoI(40);
    const z = lerp(1.75, 1.88, prog(t, t0, T.resp)) + 0.12 * E.inOut(prog(t, tC - 0.15, tC + 0.5));
    return quadro(olhar(s, x + 40, y, z), { vig: 1.3 });
  }
  // 76: Abraão responde (olha para o alto em "Deus mesmo" e volta para o filho em "meu filho")
  function scResposta(t) {
    const t0 = T.resp, tD = pw(76, 'god'), tMf = pw(76, 'my');
    const up = E.inOut(prog(t, tD - 0.2, tD + 0.3)) * (1 - E.inOut(prog(t, tMf - 0.5, tMf)));
    const fa = { open: falaEntre(t, tD, T.juntos), look: L2([-0.9, 0.35], [-0.2, -0.9], up), curve: 0.15, lid: 0.15 * (1 - up) };
    const s = trilha(t, { hora: 'dia' }) + par(t, { fa, fi: { look: [0.9, -0.4] } });
    const [x, y] = rostoA(30);
    const z = lerp(1.7, 1.92, E.inOut(prog(t, t0, T.juntos)));
    return quadro(olhar(s, x - 60, y, z), { vig: 1.3 });
  }
  // "E os dois continuaram a caminhar juntos": os dois de costas, subindo o monte; a câmera se afasta
  function scJuntos(t) {
    const t0 = T.juntos, p = prog(t, t0, T.cume + 0.3);
    let s = ceu('dia', t, { solX: 1650, solY: 190 }) + montanhas(t, { hora: 'dia', y: 600, alto: 0.7, seed: 30 });
    const A = areia('dia');
    // a encosta que sobe para a direita
    s += `<path d="M -700 1500 L -700 1000 Q 300 940 1000 760 Q 1400 650 2700 560 L 2700 1500 Z" fill="${A[1]}" ${stk(7)}/>`;
    s += `<path d="M -500 1060 Q 300 990 1000 820 Q 1400 720 2600 620" fill="none" stroke="${A[0]}" stroke-width="60" stroke-linecap="round" opacity="0.8"/>`;
    const x = lerp(760, 1000, p), y = 1000 - (x - 760) * 0.62, k = lerp(0.62, 0.5, p);
    const I = costas({ x: x - 120 * k / 0.62, y: y + 22, s: k * 0.93, c: ISAQUE, t, walk: passo(t, 5.2, 1.3), luz: [1, 0.5], armL: { to: [-146, -318], hand: 'fist' }, armR: { to: [146, -318], hand: 'fist' } });
    s += I.tudo + G(x - 120 * k / 0.62, y + 22 - 318 * k * 0.93, 1.35 * k * 0.93, lenhaFeixe(-2));
    s += costas({ x: x + 120 * k / 0.62, y: y - 30, s: k, c: ABRAAO, t, walk: passo(t, 5.2), luz: [1, 0.5],
      armL: { to: [-104, -150], hand: 'fist', prop: potMao(t), propBack: true }, armR: { to: [100, -150], hand: 'fist', prop: naMao(faca(), 0, 0.8) } }).tudo;
    const z = lerp(1.4, 1.05, E.inOut(prog(t, t0, T.cume)));
    return quadro(olhar(s, lerp(880, 1020, p), lerp(800, 640, p), z), { vig: 1.2 });
  }

  // ================================================================ 9. o altar no alto (frase 77, Gn 22:9)
  // "Lá em cima, Abraão construiu um altar": as pedras sobem e a lenha fica em cima; Isaque olha
  const AL = { x: 980, y: 930 };
  function scAltar(t) {
    const t0 = T.cume, tA = pw(77, 'altar'), k = prog(t, t0 + 0.3, tA + 0.25), trab = 1 - prog(t, tA + 0.1, tA + 0.5);
    let s = cume(t);
    s += altar(AL.x, AL.y, 1.0, t, { k, lenha: true });
    const ph = Math.sin(t * 6.5) * trab;
    s += fig({ x: 1420, y: 950, s: 0.86, c: ABRAAO, t, lean: -6 * trab, face: { blink: piscar(t, 0.3), look: [-0.8, 0.5], lid: 0.2 },
      armL: { to: L2([-120, -150], [-180, -210 + 50 * ph], trab), hand: 'mitt' }, armR: { to: L2([84, -150], [-40, -150 + 40 * ph], trab), hand: 'mitt' } }).tudo;
    s += fig({ x: 520, y: 950, s: 0.8, c: ISAQUE, t, face: { blink: piscar(t, 2.2), look: [0.8, 0.3] }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, T.amarrou)));
    return quadro(olhar(s, lerp(960, 1000, prog(t, t0, T.amarrou)), 640, z), { vig: 1.3 });
  }
  // "Amarrou o filho.": de muito longe, em silhueta contra o céu da tarde: o altar, o filho deitado sobre a lenha e o pai
  function scAmarrou(t) {
    const t0 = T.amarrou;
    let s = ceu('tarde', t, { solX: 960, solY: 600 }) + montanhas(t, { hora: 'tarde', y: 840, alto: 0.45, seed: 77 });
    s += `<rect x="-700" y="760" width="3400" height="200" fill="#FFE6C8" opacity="0.3"/>`;
    let g = `<path d="M -700 1500 L -700 1040 Q 300 980 760 900 Q 960 870 1160 900 Q 1620 980 2700 1040 L 2700 1500 Z" fill="#6E5A50"/>`;
    g += altar(960, 900, 0.42, t, { lenha: true });
    g += deita({ x: 0, y: 0, s: 0.34, c: ISAQUE, t, face: { blink: 1 }, armL: { to: [-60, -150] }, armR: { to: [60, -150] } }, -90, 975, 790, 0.9, 1.05).tudo;
    g += fig({ x: 1110, y: 902, s: 0.36, c: ABRAAO, t, face: { look: [-0.8, 0.6] }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    s += sil(g, { op: 1, rim: 'pnRimQ', dx: 0, dy: -3 });
    s += brilho(960, 600, 700, 0.35, 'jzGlowW');
    const z = lerp(1.0, 1.08, prog(t, t0, T.faca));
    return quadro(olhar(s, 960, 700, z), { vig: 1.5 });
  }
  // "Pegou a faca." → a luz do céu: a mão de Abraão com a faca erguida e parada, contra o céu (Isaque fora do quadro);
  // em "Anjo" a luz desce e o rosto dele sai da sombra e olha para o alto; a câmera se afasta para mostrar a luz
  const tAnjo = pw(78, 'angel'), tChama = pw(78, 'called');
  function scFacaLuz(t) {
    const t0 = T.faca, sobe = prog(t, t0 + 0.05, t0 + 0.55), luz = EZ.over(prog(t, tAnjo - 0.1, tChama + 0.3));
    const fa = Math.max(0.3 * luz, falaEntre(t, tChama, fim(78)));
    let s = ceu('tarde', t, { solX: 1010, solY: 600 }) + montanhas(t, { hora: 'tarde', y: 900, alto: 0.45, seed: 77 });
    s += luzDoCeu(t, 1060, { y: 700, op: luz, fala: fa });
    const mao = kf2(sobe, [[0, [92, -150]], [0.5, [176, -300]], [1, [112, -462]]]);
    const olha = EZ.snap(prog(t, tAnjo, tAnjo + 0.5));
    const a = fig({ x: 980, y: 1080, s: 1.0, c: ABRAAO, t, face: { blink: 0, look: L2([0.2, -0.4], [0.3, -1], olha), wide: 0.5 * olha, lid: 0.3 * (1 - olha), brow: [[-0.4, 0.5], [-0.4, 0.5]], curve: -0.2 },
      armR: { to: mao, hand: 'fist', prop: naMao(faca(), 0, 0.9) }, armL: { to: [-84, -150] } });
    s += sil(a.tudo, { op: 1 - 0.85 * luz, rim: 'pnRimQ', dx: 5, dy: -4 });
    s += brilho(1060, 300, 600, 0.4 * luz, 'jzGlowW');
    const z = kf(t, [[t0, 1.42], [tAnjo - 0.1, 1.52], [tChama + 0.2, 1.22], [T.voz, 1.28]]);
    const cx = kf(t, [[t0, 1040], [tAnjo - 0.1, 1040], [tChama + 0.2, 1020]]), cy = kf(t, [[t0, 600], [tAnjo - 0.1, 600], [tChama + 0.2, 600]]);
    return quadro(olhar(s, cx, cy, z) + `<rect width="${W}" height="${H}" fill="#FFF6DC" opacity="${r3(0.45 * (t > tAnjo ? 1 - prog(t, tAnjo, tAnjo + 0.4) : 0))}"/>`, { vig: 1.4 });
  }
  // "Abraão! Abraão! Não toque no rapaz.": o rosto na luz, olhando para cima; em "Não toque" o braço da faca desce
  function scChamado(t) {
    const t0 = T.voz, tN = pw(78, 'not'), tA2 = wtn(78, 'abraham', 2, -0.04), fa = falaEntre(t, t0, fim(78));
    const desce = prog(t, tN, tN + 1.0);
    let s = ceu('tarde', t, { solX: 1500, solY: 640 }) + montanhas(t, { hora: 'tarde', y: 900, alto: 0.45, seed: 77 });
    s += luzDoCeu(t, 1060, { y: 700, fala: fa });
    const mao = kf2(desce, [[0, [112, -462]], [0.5, [190, -300]], [1, [96, -150]]]);
    s += fig({ x: 980, y: 1080, s: 1.0, c: ABRAAO, t, face: { blink: 0, look: [0.3, -1], wide: 0.6 - 0.3 * desce, open: 0.15 * EZ.snap(prog(t, tN, tN + 0.3)), brow: [[-0.5, 0.6], [-0.5, 0.6]] },
      armR: { to: mao, hand: 'fist', prop: naMao(faca(), 0, 0.9) }, armL: { to: [-84, -150] } }).tudo;
    s += brilho(1060, 300, 600, 0.4 + 0.2 * fa, 'jzGlowW');
    const z = lerp(1.55, 1.78, E.inOut(prog(t, t0, T.olhos))) + 0.04 * EZ.snap(prog(t, tA2 - 0.1, tA2 + 0.2));
    return quadro(olhar(s, 1000, lerp(600, 640, prog(t, t0, T.olhos)), z), { vig: 1.4 });
  }

  // ================================================================ 10. o carneiro preso no arbusto (frase 79, Gn 22:13)
  function scCarneiro(t) {
    const t0 = T.olhos, tE = pw(79, 'looked'), tV = pw(79, 'saw'), tC = pw(79, 'ram'), tB = pw(79, 'thicket');
    let s = cume(t, { seed: 21 });
    s += luzDoCeu(t, 1450, { y: 700, op: 0.35 });
    // o arbusto e o carneiro preso pelos chifres (a cabeça dele dentro dos galhos)
    s += arbusto(640, 930, 0.62, t, 4);
    s += carneiro(420, 950, 1.0, t, { preso: 1 });
    s += `<path d="M 548 808 q 26 -30 62 -16 M 560 840 q 30 4 50 -22 M 536 830 q -6 -30 18 -46" fill="none" stroke="#3A5E2C" stroke-width="8" stroke-linecap="round"/>`;
    const sobe = EZ.snap(prog(t, tE - 0.1, tE + 0.35)), vira = EZ.snap(prog(t, tV - 0.15, tV + 0.25));
    s += fig({ x: 1450, y: 960, s: 0.92, c: ABRAAO, t, face: { blink: piscar(t, 0.5) * (1 - sobe), look: L2([0, 0.6], [-1, -0.15], vira * 0.7 + sobe * 0.3), lid: 0.35 * (1 - sobe), wide: 0.5 * vira, open: 0.2 * vira },
      armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const cx = kf(t, [[t0, 1450], [tV - 0.1, 1450], [tC + 0.35, 620]]), cy = kf(t, [[t0, 620], [tV - 0.1, 610], [tC + 0.35, 790]]);
    const z = kf(t, [[t0, 1.75], [tV - 0.1, 1.85], [tC + 0.35, 1.45], [tB, 1.5], [T.lugar, 1.62]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.3 });
  }

  // ================================================================ 11. "E deu àquele lugar o nome..." (frase 80) e o cartão
  function scLugar(t) {
    const t0 = T.lugar, ab = EZ.over(prog(t, t0 + 0.1, t0 + 0.6));
    let s = cume(t, { seed: 22 });
    s += fig({ x: 1100, y: 950, s: 0.88, c: ABRAAO, t, face: { blink: piscar(t, 0.2), look: [0.9, -0.2], curve: 0.4, open: 0.1 },
      armR: { to: L2([84, -150], [196, -300], ab), hand: 'open' }, armL: { to: [-156, -250], hand: 'mitt' } }).tudo;
    s += fig({ x: 880, y: 950, s: 0.8, c: ISAQUE, t, face: { blink: piscar(t, 2.6), look: [0.9, -0.4], curve: 0.4 }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const z = lerp(1.38, 1.06, E.out(prog(t, t0, T.card)));
    return quadro(olhar(s, lerp(1020, 1060, prog(t, t0, T.card)), lerp(620, 600, prog(t, t0, T.card)), z), { vig: 1.3 });
  }
  const scCard = (t) => nomeCard(t, T.card, 6, { sub: 'THE NAME OF A PLACE', heb: pw(80, 'jehovah'), trad: pw(80, 'lord', -0.25), dur: 1.0 });

  // ================================================================ 12. Salomão e o templo (frase 81, 2 Crônicas 3:1)
  // "Muito tempo depois": as nuvens correm (o tempo passando); Salomão, de rei, estende o braço em "construiu"
  function scSalomao(t) {
    const t0 = T.salomao, tC = pw(81, 'built'), corre = 1 - E.out(prog(t, t0, t0 + 1.4));
    const tt = t - 300 * corre;
    let s = ceu('dia', tt, { solX: 1650, solY: 200 }) + montanhas(t, { hora: 'dia', y: 700, alto: 0.6, seed: 41 });
    const A = areia('dia');
    s += `<rect x="-700" y="700" width="3400" height="900" fill="${A[1]}"/><path d="M -700 702 L 2700 702" ${stk(4, shade(A[1], 0.7))}/>`;
    // pedras lavradas, prontas para a obra
    [[1380, 960, 1.0], [1560, 940, 0.8], [1470, 880, 0.75]].forEach(([x, y, k], i) => { s += G(x, y, k, `<rect x="-90" y="-80" width="180" height="80" fill="${['#E6D7BC', '#DCCAA8', '#EADCC2'][i]}" ${stk(6)}/><path d="M -70 -60 L 60 -60" stroke="#C9B48E" stroke-width="5"/>`); });
    const ab = EZ.over(prog(t, tC - 0.15, tC + 0.4));
    s += fig({ x: 900, y: 1000, s: 0.95, c: SALOMAO, t, face: { blink: piscar(t, 1.1), look: [0.8, -0.2], curve: 0.2 }, crown: true,
      armR: { to: L2([84, -150], [200, -290], ab), hand: 'open' }, armL: { to: [-84, -150] } }).tudo;
    const z = lerp(1.25, 1.45, E.inOut(prog(t, t0, T.templo)));
    return quadro(olhar(s, lerp(980, 1060, E.inOut(prog(t, tC - 0.2, T.templo))), 640, z), { vig: 1.3 });
  }
  // o templo no alto de um monte: ele se ergue de baixo para cima; a câmera se afasta para mostrar o monte e, em
  // "Moriá", volta um pouco, com a luz dourada em volta do templo
  function scTemplo(t) {
    const t0 = T.templo, tMo = pw(81, 'mountain'), tMr = pw(81, 'moriah'), sobe = E.out(prog(t, t0, t0 + 0.7)), luz = EZ.over(prog(t, tMr - 0.1, tMr + 0.5));
    let s = ceu('dia', t, { solX: 1650, solY: 190 }) + montanhas(t, { hora: 'dia', y: 760, alto: 0.55, seed: 44 });
    s += `<path d="M -300 1500 Q 300 1000 640 620 Q 760 500 860 492 L 1080 492 Q 1180 500 1300 620 Q 1640 1000 2240 1500 Z" fill="#B99A72" ${stk(7)}/>`;
    s += `<path d="M 700 640 q 30 80 6 170 M 1240 640 q -30 80 -4 170 M 940 600 q 20 60 0 120" fill="none" stroke="#8E7254" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    const id = 'nd9Tp' + (UID++);
    s += `<clipPath id="${id}"><rect x="700" y="${f1(lerp(494, 160, sobe))}" width="520" height="${f1(lerp(0, 334, sobe))}"/></clipPath><g clip-path="url(#${id})">${templo(960, 494, 0.95, { luz })}</g>`;
    const z = kf(t, [[t0, 1.9], [t0 + 0.6, 1.8], [tMo + 0.4, 1.12], [tMr - 0.1, 1.1], [tMr + 0.4, 1.28], [T.memo, 1.32]]);
    const cy = kf(t, [[t0, 380], [tMo + 0.4, 560], [tMr - 0.1, 560], [tMr + 0.4, 470]]);
    return quadro(olhar(s, 960, cy, z), { vig: 1.3 });
  }

  // ================================================================ 13. a pergunta do menino volta (frase 82)
  // memória: Isaque de perto, no caminho, perguntando "onde está o cordeiro?"
  function scMemoria(t) {
    const t0 = T.memo, tO = pw(82, 'where'), tC = wt(82, 'lamb') + 0.45;
    const s = ND_DEFS + trilha(t, { hora: 'dia' }) + par(t, { fi: { open: falaEntre(t, tO, tC), look: [0.9, -0.4], brow: [[-0.25, 0.35], [-0.25, 0.35]] } });
    const [x, y] = rostoI(40);
    const z = lerp(1.75, 1.95, E.inOut(prog(t, t0, T.volta)));
    return memoria(olhar(s, x + 60, y, z), t, t0);
  }
  // o rio: João na margem; em "Jesus chegando" a câmera se afasta e mostra Jesus vindo de longe
  const JE = (t) => { const p = prog(t, T.volta, A1); return { x: lerp(1760, 1560, p), y: lerp(780, 792, p), s: lerp(0.27, 0.32, p) }; };
  function jesusLonge(t) { const j = JE(t); return fig({ x: j.x, y: j.y, s: j.s, c: JESUS, t, walk: passo(t, 4.2), face: { look: [-0.6, 0] } }).tudo; }
  function scRio(t) {
    const t0 = T.volta, tJo = pw(82, 'john'), tV = pw(82, 'saw'), tJ = pw(82, 'jesus'), olha = EZ.snap(prog(t, tV - 0.1, tV + 0.3));
    let s = rio(t) + jesusLonge(t);
    s += fig({ x: 720, y: 980, s: 0.86, c: JOAO, t, face: { blink: piscar(t, 1.3), look: L2([-0.3, 0.2], [0.95, -0.1], olha) }, armL: { to: [-84, -150] }, armR: { to: [84, -150] } }).tudo;
    const cx = kf(t, [[t0, 1060], [tJo + 0.1, 760], [tJ, 780], [T.joao, 1160]]), cy = kf(t, [[t0, 600], [tJo + 0.1, 640], [tJ, 640], [T.joao, 640]]);
    const z = kf(t, [[t0, 1.0], [tJo + 0.1, 1.42], [tJ, 1.46], [T.joao, 1.16]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // "Vejam! É o Cordeiro de Deus...": João aponta para Jesus, que vem de longe; a câmera empurra
  function scVejam(t) {
    const t0 = T.joao, tV = pw(82, 'look'), tC = pw(82, 'lamb#2'), ap = prog(t, tV - 0.3, tV + 0.15);
    let s = rio(t) + jesusLonge(t);
    s += fig({ x: 720, y: 980, s: 0.86, c: JOAO, t, face: { blink: piscar(t, 1.3), look: [0.95, -0.15], open: falaEntre(t, tV, fim(82)), wide: 0.2 },
      armR: { to: kf2(ap, [[0, [84, -150]], [0.55, [200, -220]], [1, [262, -330]]]), hand: 'point' }, armL: { to: [-84, -150] } }).tudo;
    const z = lerp(1.18, 1.36, E.inOut(prog(t, t0, A1))) + 0.04 * EZ.snap(prog(t, tC - 0.1, tC + 0.2));
    return quadro(olhar(s, lerp(1150, 1100, prog(t, t0, A1)), 640, z), { vig: 1.2 });
  }

  const som = [
    [T.subida, 'vento_a', 0.25, T.menino - T.subida], [T.subida + 0.2, 'passos_terra', 0.25, T.menino - T.subida - 0.2],
    [T.menino, 'whoosh2', 0.3],
    [T.ordem, 'grilos', 0.2, T.va - T.ordem], [pw(71, 'god') - 0.1, 'ceu_abre', 0.4],
    [T.va, 'vento_a', 0.3, T.mandou - T.va], [pw(71, 'sacrifice'), 'coracao', 0.4],
    [T.lenha, 'passos_terra', 0.3, T.cume - T.lenha], [pw(72, 'fire'), 'brasas', 0.3, 1.6],
    [T.cume + 0.3, 'pedras', 0.45], [pw(77, 'altar'), 'pedras', 0.35],
    [T.amarrou, 'vento_a', 0.25, T.faca - T.amarrou + 0.4],
    [T.faca + 0.15, 'espada', 0.3], [tAnjo - 0.1, 'ceu_abre', 0.5], [T.voz, 'sino_grave', 0.35],
    [pw(79, 'ram'), 'ovelha', 0.45], [pw(79, 'thicket'), 'folhas', 0.3],
    [T.card + 0.3, 'carimbo', 0.45], [T.card + 0.3, 'sino_grave', 0.3],
    [T.salomao, 'whoosh2', 0.35], [pw(81, 'built'), 'pedras', 0.35],
    [T.templo, 'pedras', 0.35], [pw(81, 'moriah'), 'brisa', 0.3, 1.5],
    [T.memo, 'whoosh2', 0.3],
    [T.volta, 'agua', 0.3, A1 - T.volta], [pw(82, 'lamb#2'), 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: A0, b: T.menino, f: scSubida, ref: [[A0, 'Genesis 22:4']] },
    { a: T.menino, b: T.ordem, f: scMenino, ref: null, cut: true },
    { a: T.ordem, b: T.isq, f: scVoz, ref: [[T.ordem, 'Genesis 22:2']], cut: true, dark: true },
    { a: T.isq, b: T.va, f: scIsaque, ref: null, cut: true, dark: true },
    { a: T.va, b: T.mandou, f: scMoria, ref: null, cut: true },
    { a: T.mandou, b: T.lenha, f: scRosto, ref: null, cut: true },
    { a: T.lenha, b: T.cam, f: scLenha, ref: [[T.lenha, 'Genesis 22:6']], cut: true },
    { a: T.cam, b: T.pai, f: scCaminho, ref: [[T.cam, 'Genesis 22:7']], cut: true },
    { a: T.pai, b: T.corde, f: scPai, ref: null, cut: true },
    { a: T.corde, b: T.resp, f: scCordeiro, ref: null, cut: true },
    { a: T.resp, b: T.juntos, f: scResposta, ref: null, cut: true },
    { a: T.juntos, b: T.cume, f: scJuntos, ref: null, cut: true },
    { a: T.cume, b: T.amarrou, f: scAltar, ref: [[T.cume, 'Genesis 22:9']], cut: true },
    { a: T.amarrou, b: T.faca, f: scAmarrou, ref: null, cut: true },
    { a: T.faca, b: T.voz, f: scFacaLuz, ref: [[at(78), 'Genesis 22:11']], cut: true },
    { a: T.voz, b: T.olhos, f: scChamado, ref: null, cut: true },
    { a: T.olhos, b: T.lugar, f: scCarneiro, ref: [[T.olhos, 'Genesis 22:13']], cut: true },
    { a: T.lugar, b: T.card, f: scLugar, ref: [[T.lugar, 'Genesis 22:14']], cut: true },
    { a: T.card, b: T.salomao, f: scCard, ref: null, cut: true, dark: true },
    { a: T.salomao, b: T.templo, f: scSalomao, ref: [[T.salomao, '2 Chronicles 3:1']], cut: true },
    { a: T.templo, b: T.memo, f: scTemplo, ref: null, cut: true },
    { a: T.memo, b: T.volta, f: scMemoria, ref: null, cut: true },
    { a: T.volta, b: T.joao, f: scRio, ref: [[pw(82, 'when'), 'John 1:29']], cut: true },
    { a: T.joao, b: A1, f: scVejam, ref: null, cut: true },
  ] };
})();


// ====================================================================== bloco 10
// Bloco 10: a recapitulação (parte 10 do roteiro, frases 83 a 86). Tudo no escuro, como os cartões dos nomes.
// Planos: as seis marcas entram uma a uma e a sétima fica tracejada ("Seis nomes. Repara numa coisa."); três marcas
// sobem com o rótulo "DEUS DISSE", depois os dois grupos se afastam e as outras três ganham "ALTAR", "ALTAR" e "LUGAR";
// Moisés, Abraão e Gideão em silhueta, um a um, e se apagam em "deram"; a câmera vai à sétima marca, que brilha, e em
// "antes" ela passa para o primeiro lugar da fila (o nome dela não aparece: é o bloco 11 que conta).
const BLOCO_10 = (() => {
  const A0 = LIMITES[9], A1 = LIMITES[10];
  const ESP = 210, YF = 470; // a fila: espaço entre as marcas e a altura
  const xBase = (i) => 960 + (i - 4) * ESP;

  // fundo escuro e quente com poeira de luz subindo (o mesmo clima do nomeCard)
  function fundo(t, seed, glowX = 960, glowOp = 0.22) {
    let s = `<rect x="-1200" y="-900" width="4320" height="2900" fill="#1C1620"/>` + brilho(glowX, 470, 950, glowOp + 0.04 * Math.sin(t * 2));
    const r = rng(seed);
    for (let i = 0; i < 46; i++) {
      const x = -200 + r() * 2320, y0 = -100 + r() * 1300, v = 8 + 14 * r(), rr = 1.5 + r() * 3, ph = r() * 6;
      const y = md(y0 - t * v + 120, 1420) - 120, k = 0.5 + 0.5 * Math.sin(t * (0.6 + r()) + ph);
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="#F6D9A0" opacity="${r3(0.1 + 0.22 * k)}"/>`;
    }
    return s;
  }
  const md = (v, m) => ((v % m) + m) % m;
  // a marca tracejada (a que falta): gira devagar; b (0 a 1) acende o contorno e a luz atrás
  function tracejada(x, y, t, b = 0, k = 1) {
    let s = '';
    if (b > 0.01) s += brilho(x, y, 230 + 120 * b, 0.25 + 0.65 * b, 'jzGlowW') + brilho(x, y, 150, 0.5 * b);
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(54 * k)}" fill="#000" opacity="${r3(0.22 * (1 - b))}"/>`;
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(54 * k * (1 + 0.12 * b))}" fill="none" stroke="${mix('#E4B750', '#FFF1C8', b)}" stroke-width="${f1(5 + 3 * b)}" stroke-dasharray="12 10" opacity="${r3(0.45 + 0.55 * b)}" transform="rotate(${f1(t * (14 + 30 * b))} ${f1(x)} ${f1(y)})"/>`;
    return s;
  }
  // rótulo em dourado (Gasoek One) com entrada de baixo para cima
  function rotulo(x, y, txt, k, fs = 46, op = 1) {
    if (k <= 0.01) return '';
    const p = EZ.over(k);
    return `<text x="${f1(x)}" y="${f1(y + 22 * (1 - p))}" text-anchor="middle" font-family="Gasoek One" font-size="${fs}" letter-spacing="3" fill="#E4B750" stroke="#1C1620" stroke-width="8" paint-order="stroke" opacity="${r3(clamp(k * 2) * op)}">${txt}</text>`;
  }

  // ------------------------------------------------------------------ "Seis nomes. Repara numa coisa." (frase 83)
  function scSeis(t) {
    let s = fundo(t, 1001);
    for (let i = 1; i <= 6; i++) {
      const ti = A0 + 0.06 + (i - 1) * 0.15, p = prog(t, ti, ti + 0.32);
      if (p > 0.001) s += G(xBase(i), YF, EZ.over(p), marca(0, 0, i, 1, prog(t, ti + 0.1, ti + 0.6)));
      else s += `<circle cx="${xBase(i)}" cy="${YF}" r="54" fill="none" stroke="#E4B750" stroke-width="4" stroke-dasharray="12 10" opacity="0.25"/>`;
    }
    s += tracejada(xBase(7), YF, t, 0);
    const tR = pw(83, 'notice');
    const z = kf(t, [[A0, 1.12], [tR - 0.1, 1.17], [at(84), 1.3]]), cx = kf(t, [[A0, 860], [tR - 0.1, 870], [at(84), 940]]);
    return quadro(olhar(s, cx, 480, z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ "Três, o próprio Deus disse de si mesmo. Os outros três..." (frase 84)
  function scGrupos(t) {
    const t0 = at(84), t1 = at(85);
    const tT = pw(84, 'three'), tD = pw(84, 'said'), tO = pw(84, 'other'), tAl = pw(84, 'altar'), tL = pw(84, 'place');
    const sobe = EZ.over(prog(t, tT - 0.1, tT + 0.3)), sep = E.inOut(prog(t, tO - 0.15, tO + 0.45));
    let s = fundo(t, 1002, lerp(560, 1300, sep), 0.2);
    // luz de cima sobre as três primeiras (o próprio Deus disse): só enquanto o foco está nelas
    s += brilho(540 - 150 * sep, 380, 420, 0.45 * sobe * (1 - sep), 'jzGlowW');
    for (let i = 1; i <= 6; i++) {
      const g1 = i <= 3;
      const dx = (g1 ? -150 : 150) * sep;
      const op = g1 ? 1 - 0.5 * sep : 1 - 0.6 * sobe * (1 - sep);
      const k = g1 ? 1 + 0.14 * sobe * (1 - sep) : 1 + 0.14 * sep;
      const dy = g1 ? -22 * sobe * (1 - sep) : -22 * sep;
      s += OP(op, marca(xBase(i) + dx, YF + dy, i, k));
    }
    s += tracejada(xBase(7) + 150 * sep, YF, t, 0);
    // "DEUS DISSE" embaixo das três primeiras, com uma chave
    const kD = prog(t, tD - 0.12, tD + 0.3), xg = 540 - 150 * sep, opD = 1 - 0.35 * sep;
    if (kD > 0.01) {
      const w = 260 * E.out(kD);
      s += `<path d="M ${f1(xg - w)} 556 Q ${f1(xg - w)} 576 ${f1(xg - w + 20)} 576 L ${f1(xg + w - 20)} 576 Q ${f1(xg + w)} 576 ${f1(xg + w)} 556" fill="none" stroke="#E4B750" stroke-width="5" stroke-linecap="round" opacity="${r3(0.8 * opD)}"/>`;
      s += rotulo(xg, 650, 'GOD SAID', kD, 58, opD);
    }
    // "ALTAR", "ALTAR" e "LUGAR" embaixo de cada uma das outras três
    const k4 = prog(t, tAl - 0.12, tAl + 0.28), k6 = prog(t, tL - 0.12, tL + 0.28);
    s += rotulo(xBase(4) + 150 * sep, 600, 'ALTAR', k4, 40) + rotulo(xBase(5) + 150 * sep, 600, 'ALTAR', prog(t, tAl - 0.02, tAl + 0.38), 40);
    s += rotulo(xBase(6) + 150 * sep, 600, 'PLACE', k6, 40);
    // a câmera: as três primeiras em "Três", as outras em "Os outros" (o primeiro grupo sai do quadro)
    const cx = kf(t, [[t0, 940], [tT - 0.1, 940], [tT + 0.5, 560], [tO - 0.2, 520], [tO + 0.5, 1310], [t1, 1320]]);
    const z = kf(t, [[t0, 1.3], [tT - 0.1, 1.28], [tT + 0.5, 1.38], [tO - 0.2, 1.44], [tO + 0.5, 1.56], [tL - 0.1, 1.6], [tL + 0.3, 1.66], [t1, 1.68]]);
    const cy = kf(t, [[t0, 480], [tT + 0.5, 520], [tO + 0.5, 510], [t1, 500]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.4 });
  }

  // ------------------------------------------------------------------ "Nem Moisés, nem Abraão, nem Gideão deram um nome a Deus." (frase 85)
  // os três em silhueta (como no começo do vídeo), entrando um a um; em "deram" se apagam
  function scNinguem(t) {
    const t0 = at(85), t1 = at(86);
    const ts = [pw(85, 'moses'), pw(85, 'abraham'), pw(85, 'gideon')], tN = pw(85, 'gave');
    let s = `<rect x="-1200" y="-900" width="4320" height="2900" fill="#1E1418"/>` + brilho(960, 520, 1000, 0.42);
    s += `<rect x="-1200" y="880" width="4320" height="600" fill="#140E12"/>`;
    const quem = [[560, MOISES, { to: [86, -170], prop: naMao(vara(), -90, 0.8), hand: 'fist' }], [960, ABRAAO, { to: [80, -170], prop: naMao(faca(), -60, 0.9), hand: 'fist' }], [1360, GIDEAO, { to: [84, -150] }]];
    quem.forEach(([x, c, braco], i) => {
      const ent = EZ.over(prog(t, ts[i] - 0.12, ts[i] + 0.3)), apaga = E.inOut(prog(t, tN + 0.05 + i * 0.18, tN + 0.5 + i * 0.18));
      if (ent <= 0.01) return;
      const f = fig({ x, y: 890 + 40 * (1 - ent), s: 0.82, c, t, bob: Math.sin(t * 1.5 + i) * 2, armR: braco, look: [0, 0.2 * apaga] });
      s += OP(ent * (1 - 0.65 * apaga), sil(f.tudo, { op: 1, rim: 'pnRimQ', dx: 0, dy: -4, rimOp: 1 - apaga }));
    });
    const cx = kf(t, [[t0, 600], [ts[0] + 0.2, 600], [ts[1] + 0.2, 900], [ts[2] + 0.2, 1180], [tN - 0.1, 1180], [tN + 0.7, 960], [t1, 960]]);
    const z = kf(t, [[t0, 1.3], [ts[2] + 0.2, 1.3], [tN - 0.1, 1.32], [tN + 0.7, 1.02], [t1, 0.98]]);
    const cy = kf(t, [[t0, 620], [tN - 0.1, 620], [tN + 0.7, 600]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.5 });
  }

  // ------------------------------------------------------------------ "O sétimo nome é diferente. E ele aconteceu antes de todos os outros." (frase 86)
  function scSetimo(t) {
    const t0 = at(86);
    const tS = pw(86, 'seventh'), tDf = pw(86, 'different'), tAn = pw(86, 'before'), tTo = pw(86, 'all');
    const b = clamp(prog(t, tDf - 0.15, tDf + 0.5) + 0.25 * prog(t, tS - 0.1, tS + 0.5)) * (1 + 0.08 * Math.sin(t * 5)) + 0.2 * EZ.snap(prog(t, tTo - 0.05, tTo + 0.25)) * (1 - prog(t, tTo + 0.25, tTo + 0.9));
    const m = E.inOut(prog(t, tAn - 0.1, tAn + 0.8)), mo = E.inOut(prog(t, tAn + 0.02, tAn + 0.75));
    let s = fundo(t, 1003, lerp(xBase(7), xBase(1), m), 0.18 + 0.1 * clamp(b));
    for (let i = 1; i <= 6; i++) s += OP(0.8 - 0.15 * clamp(b), marca(xBase(i) + ESP * mo, YF, i, 1));
    const x7 = lerp(xBase(7), xBase(1), m), y7 = YF - 230 * Math.sin(Math.PI * m);
    s += tracejada(x7, y7, t, clamp(b), 1 + 0.12 * clamp(b));
    const cx = kf(t, [[t0, 960], [tS - 0.05, 980], [tS + 0.7, 1520], [tAn - 0.1, 1570], [tAn + 0.45, 1100], [tAn + 0.9, 960]]);
    const z = kf(t, [[t0, 1.04], [tS - 0.05, 1.06], [tS + 0.7, 1.6], [tAn - 0.1, 1.72], [tAn + 0.9, 1.06], [A1, 1.14]]);
    const cy = kf(t, [[t0, 480], [tAn - 0.1, 470], [tAn + 0.4, 400], [tAn + 0.9, 470]]);
    const [tx, ty] = tremor(t, tDf, 6, 0.3);
    return quadro(olhar(s, cx, cy, z, tx, ty), { vig: 1.4 });
  }

  const som = [
    [A0 + 0.06, 'tambor', 0.4],
    [pw(84, 'three') - 0.05, 'tinido_a', 0.3], [pw(84, 'said') - 0.05, 'carimbo', 0.35],
    [pw(84, 'other') - 0.15, 'whoosh2', 0.35], [pw(84, 'altar') - 0.05, 'tinido_a', 0.3], [pw(84, 'place') - 0.05, 'tinido_a', 0.3],
    [pw(85, 'moses') - 0.1, 'tambor', 0.3], [pw(85, 'abraham') - 0.1, 'tambor', 0.3], [pw(85, 'gideon') - 0.1, 'tambor', 0.3],
    [pw(85, 'gave'), 'vento_a', 0.25],
    [pw(86, 'seventh') - 0.1, 'riser', 0.35], [pw(86, 'different') - 0.1, 'ceu_abre', 0.35],
    [pw(86, 'before') - 0.1, 'whoosh2', 0.4], [pw(86, 'all') - 0.05, 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: A0, b: at(84), f: scSeis, ref: null, cut: true, dark: true },
    { a: at(84), b: at(85), f: scGrupos, ref: null, dark: true },
    { a: at(85), b: at(86), f: scNinguem, ref: null, cut: true, dark: true },
    { a: at(86), b: A1, f: scSetimo, ref: null, cut: true, dark: true },
  ] };
})();


// ====================================================================== bloco 11
// Bloco 11: o 7º nome, Hagar (parte 11 do roteiro, frases 87 a 103; Gênesis 16).
// A tenda de Abrão e Sarai; Hagar com o bebê ("antes dele, nasceu outro"); Sarai sem filhos; a serva egípcia; Sarai a
// entrega a Abrão; Hagar grávida, Sarai brava e ela foge; o deserto enorme; o caminho de Sur e o povo de "Que
// beberemos?" (outro tempo, em película); "minha serva", "sua serva"; a fonte e o Anjo do Senhor (figura de luz);
// "Hagar..." (ela levanta os olhos); Ismael, "porque o Senhor a ouviu" (as lágrimas); o cartão do 7º nome; Hagar junto
// à fonte, a luz quente e a câmera chegando no rosto dela.
const BLOCO_11 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

  // ---------------------------------------------------------------- luz e rosto (do piloto de 2026-12-16, cenas/_piloto.js)
  // Cada cena diz de onde vem a luz com luz(chave, contra): dois pontos no espaço da cena (o sol, o Anjo, a luz de
  // cima). O tarde() já põe as duas no sol dele; quem chama o deserto() direto, ou tem o Anjo, chama luz() depois.
  let LZ = { k: [1700, 330], r: [1700, 330] };
  const luz = (k, r = k) => { LZ = { k, r }; };
  // O volume de cada boneco, no espaço da cena: a silhueta desfocada e deslocada escurece com um tom frio o lado longe
  // da chave e clareia com um tom quente o lado dela (multiplicando a cor, para o preto da tinta e do cabelo não ficar cinza); um fio de luz por dentro do traço do lado da contraluz. L e R:
  // direções (unitárias) da cabeça para a chave e para a contraluz; sc: a escala do boneco (1 = o s 1,3 do piloto).
  const filtroLuz = (id, L, R, sc) => `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">` +
    `<feGaussianBlur in="SourceAlpha" stdDeviation="${f1(20 * sc)}" result="b"/>` +
    `<feOffset in="b" dx="${f1(30 * sc * L[0])}" dy="${f1(30 * sc * L[1])}" result="bs"/>` +
    `<feColorMatrix in="bs" type="matrix" values="0 0 0 0.5 0.5  0 0 0 0.56 0.44  0 0 0 0.32 0.68  0 0 0 0 1" result="M"/>` +
    `<feComposite in="M" in2="SourceAlpha" operator="in" result="M2"/>` +
    `<feBlend in="SourceGraphic" in2="M2" mode="multiply" result="sombra"/>` +
    `<feOffset in="b" dx="${f1(-27 * sc * L[0])}" dy="${f1(-27 * sc * L[1])}" result="bl"/>` +
    `<feColorMatrix in="bl" type="matrix" values="0 0 0 0 1  0 0 0 0 0.74  0 0 0 0 0.44  0 0 0 -0.26 0.26" result="H"/>` +
    `<feComposite in="H" in2="SourceAlpha" operator="in" result="H2"/>` +
    `<feMorphology in="SourceAlpha" operator="erode" radius="${f1(Math.max(1.5, 5 * sc))}" result="er"/>` +
    `<feOffset in="er" dx="${f1(-6 * sc * R[0])}" dy="${f1(-6 * sc * R[1])}" result="off"/>` +
    `<feComposite in="er" in2="off" operator="out" result="rimA"/>` +
    `<feGaussianBlur in="rimA" stdDeviation="${f1(1.3 * sc)}" result="rimB"/>` +
    `<feFlood flood-color="#FFB45C" flood-opacity="0.65"/><feComposite in2="rimB" operator="in" result="rim"/>` +
    `<feComposite in="sombra" in2="H2" operator="arithmetic" k1="1.1" k2="1" k3="0" k4="0" result="luz"/><feMerge><feMergeNode in="luz"/><feMergeNode in="rim"/></feMerge></filter>`;
  // o corpo e a cabeça (centro da cabeça em (hx, hy)), cada um no seu grupo com o filtro, para a cabeça ter volume próprio
  function volume(hx, hy, s, corpo, cabeca) {
    const dir = (p) => { const dx = p[0] - hx, dy = p[1] - hy, n = Math.hypot(dx, dy); return n < 1 ? [0, -1] : [dx / n, dy / n]; };
    const id = 'hgL' + (UID++);
    return `<defs>${filtroLuz(id, dir(LZ.k), dir(LZ.r), s / 1.3)}</defs><g filter="url(#${id})">${corpo}</g>` + (cabeca ? `<g filter="url(#${id})">${cabeca}</g>` : '');
  }
  // olhos vivos em todo rosto do bloco; molhado (0 a 1) junto com as lágrimas; na Hagar, o cabelo e os brincos balançam
  const viva = (o, mo = 0) => {
    const f = o.face || {}, t = o.t || 0, mexe = o.c === HAGAR ? { sway: Math.sin(t * 0.9) * 2.5 + 2, ear: Math.sin(t * 2.1) * 7 } : {};
    return { ...o, face: { olhos: 'vivos', ...mexe, ...f, molhado: Math.max(f.molhado || 0, mo) } };
  };
  // a cor da cena: sombras frias e altas luzes quentes, e a luz do sol (a contraluz) vazando na tela
  const GRADE = `<defs><linearGradient id="hgGrade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFAA60"/><stop offset="0.6" stop-color="#B08070"/><stop offset="1" stop-color="#4A4A70"/></linearGradient>` +
    `<radialGradient id="hgSol" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4D2" stop-opacity="1"/><stop offset="0.25" stop-color="#FFD58A" stop-opacity="0.75"/><stop offset="1" stop-color="#FF9A50" stop-opacity="0"/></radialGradient></defs>`;
  function fechar(s, cx, cy, z, vig = 1.2, por = '') {
    const px = 960 + (LZ.r[0] - cx) * z, py = 540 + (LZ.r[1] - cy) * z;
    return quadro(GRADE + olhar(s, cx, cy, z) + por + `<rect width="${W}" height="${H}" fill="url(#hgGrade)" opacity="0.22" style="mix-blend-mode:soft-light"/>` +
      `<circle cx="${f1(px)}" cy="${f1(py)}" r="900" fill="url(#hgSol)" opacity="0.2" style="mix-blend-mode:screen"/>`, { vig });
  }
  const bk = (a) => a && a.back, fr = (a) => a && a.front;
  // Abrão e Sarai de pé, com a luz (os braços da frente ficam embaixo da cabeça em todas as poses do bloco)
  function F(o) {
    o = viva(o);
    const L = fig(o), s = o.s || 1;
    const corpo = L.tras + L.pes + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo +
      (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '');
    return L.sombra + volume(o.x, o.y - 398 * s, s, corpo, L.cabeca);
  }
  // de costas, com a luz (corpo e nuca num grupo só)
  function costasL(o) {
    const C = costas(o), s = o.s || 1;
    return C.sombra + volume(o.x, o.y - 398 * s, s, C.tudo.slice(C.sombra.length), '');
  }
  // câmera por chaves: [[t, cx, cy, z, curva], ...] -> [cx, cy, z]
  const cmv = (t, K) => [1, 2, 3].map((j) => kf(t, K.map((k) => [k[0], k[j], k[4]])));
  // o mesmo transform que o fig usa para o corpo (pés em (0, 0)) e para a cabeça (centro em (0, 0))
  function noCorpo(o, inner) {
    const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})">${inner}</g></g>`;
  }
  const naCabeca = (o, inner) => noCorpo(o, `<g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g>`);
  // lágrimas (o boneco não tem): o olho molhado e um fio que escorre pela bochecha, com uma gota descendo. k: 0 a 1
  function lagrimas(o, k, t) {
    if (k <= 0.01) return '';
    const f = o.face || {}, lk = f.look || [0, 0], lx = lk[0] * 13, ly = lk[1] * 9, ey = -4 + (f.faceDy || 0) + ly;
    // nos olhos vivos o olho é maior e já tem a linha d'água (molhado): o fio sai de baixo da pálpebra de baixo
    const viv = f.olhos === 'vivos' && f.eyes !== 'feliz';
    let g = '';
    [-1, 1].forEach((sx, i) => {
      const ex = viv ? sx * 38 + lx * 0.35 : sx * 37 + lx, y0 = viv ? ey - ly * 0.35 + 19 + 7 * (f.wide || 0) : ey + 16, Lc = 34 + 46 * k;
      if (!viv) g += `<path d="M ${f1(ex - 13)} ${f1(ey + 13)} Q ${f1(ex)} ${f1(ey + 20)} ${f1(ex + 13)} ${f1(ey + 13)}" fill="none" stroke="#DDF2FF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.85 * k)}"/>`;
      g += `<path d="M ${f1(ex + sx * 6)} ${f1(y0)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round" opacity="${r3(0.35 * k)}"/>` +
        `<path d="M ${f1(ex + sx * 6)} ${f1(y0)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="#BFE6FF" stroke-width="6" stroke-linecap="round" opacity="${r3(0.9 * k)}"/>`;
      const p = (t * 0.75 + i * 0.47) % 1, gx = ex + sx * (6 + 6 * p), gy = y0 + 2 + p * (Lc + 16);
      g += `<path d="M ${f1(gx)} ${f1(gy - 13)} C ${f1(gx - 9)} ${f1(gy - 1)} ${f1(gx - 9)} ${f1(gy + 8)} ${f1(gx)} ${f1(gy + 8)} C ${f1(gx + 9)} ${f1(gy + 8)} ${f1(gx + 9)} ${f1(gy - 1)} ${f1(gx)} ${f1(gy - 13)} Z" fill="#BFE6FF" ${stk(3)} opacity="${r3(k * (1 - 0.7 * p))}"/>`;
    });
    return naCabeca(o, g);
  }
  // a barriga de grávida (Gn 16:4), no espaço do corpo: a túnica mais redonda embaixo da faixa
  function barriga(c, k) {
    if (k <= 0.01) return '';
    const rx = lerp(98, 126, k), ry = lerp(62, 86, k);
    return `<ellipse cx="0" cy="-124" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c.robe}" ${stk(6)}/>` +
      `<path d="M -70 -150 Q -30 -${f1(170 + 12 * k)} 34 -176" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.22"/>` +
      `<path d="M -118 -204 Q 0 -218 118 -204 L 116 -182 Q 0 -196 -116 -182 Z" fill="${c.sash}" ${stk(4)}/>`;
  }
  // o bebê enrolado no pano (Gn 16:15), no espaço do corpo (centro em (0, 0))
  const bebe = () => `<g transform="rotate(-12)"><ellipse cx="6" cy="0" rx="80" ry="40" fill="#EFE6D6" ${stk(6)}/>` +
    `<path d="M -20 -32 Q 10 -6 -2 34 M 30 -34 Q 50 0 40 36" fill="none" stroke="#C9BCA4" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-56" cy="-16" r="31" fill="${ISMAEL.skin}" ${stk(5)}/><path d="M -70 -18 q 5 -4 10 0 M -52 -18 q 5 -4 10 0" stroke="${C.d1}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
  // Hagar de pé, com as peças a mais: ex.barriga (0 a 1), ex.lagrimas (0 a 1), ex.colo (svg no espaço do corpo, entre o
  // corpo e os braços da frente)
  // (com a luz: o colo e os braços da frente entram no grupo do corpo, embaixo da cabeça)
  function figH(o, ex = {}) {
    o = viva(o, ex.lagrimas || 0);
    const L = fig(o), s = o.s || 1;
    const corpo = L.tras + L.pes + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo + (ex.barriga ? noCorpo(o, barriga(o.c, ex.barriga)) : '') +
      (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + (ex.colo ? noCorpo(o, ex.colo) : '') + (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '');
    return L.sombra + volume(o.x, o.y - 398 * s, s, corpo, L.cabeca) + (ex.lagrimas ? lagrimas(o, ex.lagrimas, o.t || 0) : '');
  }
  // sentada no chão (sentado do comum), com lágrimas
  function sitH(o, ex = {}) {
    o = viva(o, ex.lagrimas || 0);
    o = { ...o, face: { ...o.face, hairLen: 0.55 } }; // sentada, o cabelo para nas costas (não desce até o chão)
    const S = sentado(o), s = o.s || 1, oF = { ...o, y: o.y + 140 * s * (o.k ?? 1) };
    return S.sombra + volume(o.x, oF.y - 398 * s, s, S.corpo + S.joelhos + S.bracoL + S.bracoR, S.cabeca) + (ex.lagrimas ? lagrimas(oF, ex.lagrimas, o.t || 0) : '');
  }
  // rostos de Hagar
  const triste = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.55, 0.35], [-0.55, 0.35]], curve: -0.35, lid: 0.3, look: [0.2, 0.65], mw: 22, ...o });
  const calma = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.15, 0.2], [-0.15, 0.2]], curve: 0.25, mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.8 * k, 0.1], [0.8 * k, 0.1]], curve: -0.5 * k, lid: 0.12, ...o });
  // cenário do tempo de Abrão: o deserto à tarde, com a tenda
  // (e a luz da cena vem do sol dele)
  const tarde = (t, o = {}) => { const sx = o.solX ?? 1700, sy = o.solY ?? 330; luz([sx, sy]); return deserto(t, { hora: 'tarde', y: o.y ?? 600, seed: o.seed ?? 71, solX: sx, solY: sy, tufos: o.tufos ?? true, pedras: o.pedras ?? true }); };

  // ================================================================ tempos
  const tAntes = pw(87, 'before'), tOutro = pw(87, 'another');
  const tNao88 = pw(88, 'couldnt');
  const tUma89 = pw(89, 'an'), tHag89 = pw(89, 'hagar');
  const tAbr90 = pw(90, 'abram');
  const tGrav = pw(91, 'pregnant'), tE91 = pw(91, 'and'), tMal = pw(91, 'treated'), tFug = pw(91, 'ran');
  const tSoz = pw(92, 'alone'), tPelo = pw(92, 'through');
  const tMesmo = pw(93, 'same'), tMuito = pw(93, 'much'), tPovo = pw(93, 'nation'), tQue = pw(93, 'what');
  const tDet = pw(94, 'detail');
  const tEla95 = pw(95, 'she'), tMinha = pw(95, 'my'), tSua = pw(95, 'your');
  const tDes96 = pw(96, 'desert'), tApar = pw(96, 'appears'), tE96 = pw(96, 'its');
  const tHag97 = pw(97, 'hagar');
  const tFilho98 = pw(98, 'son'), tOuv98 = pw(98, 'heard');
  const tCard = pw(99, 'spoken') - 0.2;
  const tGrav101 = pw(101, 'pregnant'), tFug101 = pw(101, 'run'), tQue101 = pw(101, 'whose'), tNome101 = pw(101, 'name');
  const tVisto = pw(102, 'seen'), tEsc = pw(102, 'heard');
  const tO103 = pw(103, 'her'), tOuv103 = pw(103, 'heard'), tE103 = pw(103, 'and'), tVe = pw(103, 'sees');

  // ================================================================ 87: "Antes dele, nasceu outro."
  // a tenda à tarde com Abraão velho olhando o céu; em "Antes" a câmera corre para a esquerda e acha Hagar com o bebê
  function scAntes(t) {
    const a = LIMITES[10];
    let s = tarde(t) + tenda(1350, 860, 0.95, t, { luz: 0.25 });
    s += F({ x: 1720, y: 950, s: 0.86, c: ABRAAO, t, bob: Math.sin(t * 1.3) * 2, face: { blink: piscar(t, 1), look: [-0.35, -0.7], brow: [[-0.2, 0.3], [-0.2, 0.3]], curve: 0.05 },
      armL: { to: [-96, -150] }, armR: { to: [92, -150] } });
    const ninar = Math.sin(t * 2.2) * 4;
    s += figH({ x: 430, y: 955, s: 0.9, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 4 + ninar * 0.4,
      face: calma(t, 2, { look: [0.25, 0.75], curve: 0.45 + 0.15 * prog(t, tOutro, tOutro + 0.6), lid: 0.25 }),
      armL: { to: [-64, -196], front: true }, armR: { to: [86, -214], front: true } }, { colo: G(14, -222 + ninar * 0.5, 1, bebe()) });
    const [cx, cy, z] = cmv(t, [[a, 1460, 610, 1.08], [tAntes - 0.3, 1440, 600, 1.16], [tAntes + 0.55, 510, 640, 1.3, EZ.snap], [tOutro, 470, 650, 1.36], [at(88), 460, 660, 1.42]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 88: Abrão e Sarai; "E Sarai não conseguia ter filhos."
  function scSemFilhos(t) {
    const t0 = at(88), baixa = E.inOut(prog(t, tNao88 - 0.2, tNao88 + 0.7));
    let s = tarde(t) + tenda(960, 770, 1.05, t, { luz: 0.2 });
    s += F({ x: 1150, y: 985, s: 1.0, c: ABRAAO, t, bob: Math.sin(t * 1.3 + 1) * 2,
      face: { blink: piscar(t, 3), look: L2([-0.4, -0.1], [-0.75, 0.25], baixa), brow: [[-0.35 * baixa, 0.2], [-0.35 * baixa, 0.2]], curve: -0.15 * baixa },
      armL: { to: L2([-96, -150], [-150, -210], baixa) }, armR: { to: [94, -150] } });
    s += F({ x: 790, y: 980, s: 0.95, c: SARA, t, bob: Math.sin(t * 1.5) * 2, tilt: -7 * baixa,
      face: { blink: piscar(t, 0.6), look: L2([0.6, -0.15], [-0.05, 0.85], baixa), brow: [[-0.65 * baixa, 0.35 * baixa], [-0.65 * baixa, 0.35 * baixa]], curve: lerp(0, -0.5, baixa), lid: 0.3 * baixa, mw: 22 },
      armL: { to: L2([-90, -150], [-34, -150], baixa), front: baixa > 0.5 }, armR: { to: L2([90, -150], [40, -140], baixa), front: baixa > 0.5 } });
    const [cx, cy, z] = cmv(t, [[t0, 975, 620, 1.04], [tNao88 - 0.2, 940, 625, 1.12], [at(89), 800, 650, 1.34]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 89: "Ela tinha uma serva egípcia... chamada Hagar."
  // Sarai de costas em primeiro plano; Hagar ao fundo, de mãos juntas; em "Hagar" a câmera chega nela e ela levanta os olhos
  function scServa(t) {
    const t0 = at(89), ergue = E.inOut(prog(t, tHag89 - 0.1, tHag89 + 0.5));
    let s = tarde(t, { seed: 72 }) + tenda(1560, 800, 0.8, t, { luz: 0.2 });
    s += figH({ x: 1180, y: 960, s: 0.92, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2,
      face: { blink: piscar(t, 2), look: L2([0.1, 0.75], [-0.12, -0.05], ergue), lid: lerp(0.35, 0, ergue), brow: [[-0.3, lerp(0.1, 0.4, ergue)], [-0.3, lerp(0.1, 0.4, ergue)]], curve: lerp(-0.15, 0.05, ergue), mw: 20 },
      armL: { to: [-30, -168], front: true }, armR: { to: [34, -160], front: true } });
    s += costasL({ x: 420, y: 1270, s: 1.4, c: SARA, t, bob: Math.sin(t * 1.4) * 3, luz: [1, 0.6] });
    const [cx, cy, z] = cmv(t, [[t0, 760, 640, 1.0], [tUma89, 960, 630, 1.08], [tHag89 - 0.15, 1120, 620, 1.18], [tHag89 + 0.35, 1180, 610, 1.6, EZ.snap], [at(90), 1180, 605, 1.68]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 90: Sarai entrega Hagar a Abrão (Gn 16:3)
  function scEntrega(t) {
    const t0 = at(90), mostra = E.inOut(prog(t, tAbr90 - 0.3, tAbr90 + 0.3));
    let s = tarde(t, { seed: 73 }) + tenda(1640, 790, 0.78, t, { luz: 0.2 });
    s += F({ x: 1430, y: 975, s: 0.97, c: ABRAAO, t, bob: Math.sin(t * 1.3) * 2, face: { blink: piscar(t, 4), look: [-0.7, 0.15], brow: [[-0.1, 0.1], [-0.1, 0.1]] },
      armL: { to: [-96, -150] }, armR: { to: [92, -150] } });
    s += F({ x: 960, y: 980, s: 0.93, c: SARA, t, bob: Math.sin(t * 1.5) * 2,
      face: { blink: piscar(t, 0.8), look: L2([-0.5, 0.1], [0.75, -0.1], mostra), brow: [[0.15, 0.1], [0.15, 0.1]], curve: -0.1, mw: 22 },
      armL: { to: [-205, -170], hand: 'mitt' }, armR: { to: L2([94, -150], [168, -258], mostra), hand: 'open' } });
    s += figH({ x: 600, y: 985, s: 0.9, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 5,
      face: triste(t, 2, { look: [0.45, 0.8], curve: -0.2 }), armL: { to: [-88, -150] }, armR: { to: [188, -181], hand: 'mitt' } });
    const [cx, cy, z] = cmv(t, [[t0, 900, 650, 1.0], [tAbr90 - 0.3, 960, 645, 1.04], [at(91), 1100, 640, 1.14]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 91: "Hagar engravidou." e "Sarai maltratou tanto Hagar que ela fugiu."
  function scGravida(t) {
    const t0 = at(91), k = E.inOut(prog(t, t0, tGrav + 0.5));
    let s = tarde(t, { seed: 74 }) + tenda(1420, 790, 0.85, t, { luz: 0.25 });
    s += figH({ x: 900, y: 1000, s: 1.05, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 4,
      face: calma(t, 2, { look: [0.15, 0.8], lid: 0.3, curve: 0.2 + 0.3 * k, brow: [[-0.3, 0.3], [-0.3, 0.3]] }),
      armL: { to: L2([-90, -150], [-50, -132], k), front: true }, armR: { to: L2([90, -150], [56, -150], k), front: true } }, { barriga: k });
    s += brilho(900, 860, 300, 0.25 * k);
    const [cx, cy, z] = cmv(t, [[t0, 900, 730, 1.22], [tE91, 900, 715, 1.42]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scFoge(t) {
    const t0 = tE91, bronca = E.out(prog(t, tMal - 0.2, tMal + 0.2)), corre = prog(t, tFug - 0.05, tFug + 0.75), vira = corre > 0;
    let s = tarde(t, { seed: 74 }) + tenda(1420, 790, 0.85, t, { luz: 0.25 });
    const grita = bronca * (0.3 + 0.25 * Math.abs(Math.sin(t * 9))) * (1 - prog(t, tFug + 0.3, tFug + 0.6));
    s += F({ x: 1190, y: 990, s: 0.95, c: SARA, t, lean: -3 * bronca, bob: Math.sin(t * 1.5) * 2,
      face: bravo(t, 0.6, bronca, { look: [-0.75, 0.05], open: grita, mw: 24 }),
      armL: { to: L2([-90, -150], [-196, -286], bronca), hand: 'point' }, armR: { to: [92, -140], hand: 'fist' } });
    const hx = lerp(720, -420, E.in(corre));
    s += figH({ x: hx, y: 1000, s: 0.92, c: HAGAR, t, flip: vira, walk: vira ? t * 13 : null, lean: vira ? 8 : -6 * bronca, tilt: vira ? 0 : -5 * bronca,
      face: triste(t, 2, { look: vira ? [0.6, 0.1] : [0.55, 0.75], lid: vira ? 0.1 : 0.25, brow: [[-0.8 * bronca, 0.5], [-0.8 * bronca, 0.5]], curve: -0.5 }),
      armL: { to: vira ? [-110, -170] : [-60, -160], front: !vira }, armR: { to: vira ? [100, -180] : [60, -206], front: !vira } }, { barriga: 1 });
    const [cx, cy, z] = cmv(t, [[t0, 960, 650, 1.08], [tMal - 0.1, 1040, 640, 1.2, EZ.snap], [tFug - 0.1, 1000, 645, 1.18], [tFug + 0.7, 520, 650, 1.04, EZ.snap], [at(92), 440, 650, 1.02]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 92: "Grávida. Sozinha. Pelo deserto." (a câmera se afasta)
  function scSozinha(t) {
    const t0 = at(92), p = prog(t, t0, at(93)), x = lerp(880, 1010, p), y = 860, sc = 0.55;
    let s = deserto(t, { hora: 'dia', y: 560, seed: 83, solX: 1500, solY: 170 });
    luz([1500, 170]);
    s += figH({ x, y, s: sc, c: HAGAR, t, walk: t * 6.2, face: triste(t, 2, { look: [0.6, 0.25], lid: 0.2, sweat: 0.6 }),
      armL: { to: [-100, -150] }, armR: { to: [50, -150], front: true } }, { barriga: 1 });
    const cyH = y - sc * 240;
    const [cx0, cy, z] = cmv(t, [[t0, 0, cyH, 1.95], [tSoz - 0.1, 0, cyH - 10, 2.0], [tSoz + 0.25, 0, cyH - 30, 1.25, EZ.snap], [tPelo - 0.1, 0, cyH - 40, 1.2], [fim(92) + 0.35, 0, 570, 0.82], [at(93), 0, 565, 0.8]]);
    return fechar(s, x + 40 * (1 - z / 2), cy, z, 1.1);
  }

  // ================================================================ 93: o caminho de Sur, e o mesmo deserto em "Que beberemos?" (Êx 15:22-24)
  const caminho = (cor) => `<path d="M 260 1600 C 560 1180 860 960 1080 800 S 1460 650 1720 612" fill="none" stroke="${shade(cor, 0.82)}" stroke-width="150" stroke-linecap="round"/>` +
    `<path d="M 260 1600 C 560 1180 860 960 1080 800 S 1460 650 1720 612" fill="none" stroke="${shade(cor, 1.08)}" stroke-width="110" stroke-linecap="round"/>`;
  function scSur(t) {
    const t0 = at(93), p = prog(t, t0, tMuito + 0.2);
    let s = deserto(t, { hora: 'dia', y: 600, seed: 84, solX: 1500, solY: 200 }) + caminho(areia('dia')[2]);
    luz([1500, 200]);
    // ela anda pelo caminho, de costas, para o horizonte
    const x = lerp(820, 1010, p), y = lerp(930, 830, p), sc = lerp(0.58, 0.46, p);
    s += costasL({ x, y, s: sc, c: HAGAR, t, walk: t * 6, lean: 2, luz: [1, 0.5] });
    const [cx, cy, z] = cmv(t, [[t0, 900, 720, 1.3], [tMesmo, 980, 640, 1.08], [tMuito + 0.2, 1040, 600, 0.98]]);
    return fechar(s, cx, cy, z, 1.1);
  }
  function scMara(t) {
    const t0 = tMuito, povo = E.inOut(prog(t, tPovo - 0.3, tPovo + 0.6)), pede = E.out(prog(t, tQue - 0.1, tQue + 0.3));
    let s = deserto(t, { hora: 'dia', y: 600, seed: 84, solX: 1500, solY: 200 });
    s += OP(povo, multidao(t, { x0: 260, x1: 1820, y0: 700, y1: 840, fileiras: 3, n: 9, s0: 0.36, s1: 0.58, c: POVO, seed: 6,
      bracos: (i, tt) => pede * (0.35 + 0.25 * Math.sin(tt * 5 + i)), boca: (i, tt) => pede * (0.4 + 0.4 * Math.abs(Math.sin(tt * 7 + i))), olhar: 0.1 }));
    s += fonte(1010, 930, 0.95, t, { amarga: true });
    const [cx, cy, z] = cmv(t, [[t0, 1000, 640, 1.0], [tQue - 0.1, 1000, 690, 1.1], [tQue + 0.3, 1000, 700, 1.2, EZ.snap], [at(94), 1000, 705, 1.24]]);
    return memoria(ND_DEFS + olhar(s, cx, cy, z), t, t0);
  }

  // ================================================================ 94 e 95: "um detalhe": nas falas, "minha serva", "sua serva"
  // a tenda; Sarai e Abrão na frente; Hagar de lado, de cabeça baixa
  function tendaTres(t, o = {}) {
    let s = tarde(t, { seed: 75 }) + tenda(900, 790, 1.0, t, { luz: 0.25 });
    const fS = o.falaS || 0, fA = o.falaA || 0, aponta = o.aponta || 0, mostraA = o.mostraA || 0;
    s += F({ x: 640, y: 985, s: 0.9, c: SARA, t, bob: Math.sin(t * 1.5) * 2, face: { blink: piscar(t, 0.6), look: L2([0.6, -0.1], [0.9, 0.05], aponta), brow: [[0.25, 0.1], [0.25, 0.1]], curve: -0.15, open: fS, mw: 22 },
      armL: { to: [-90, -150] }, armR: { to: L2([92, -150], [172, -252], aponta), hand: 'point' } });
    s += F({ x: 960, y: 990, s: 0.95, c: ABRAAO, t, bob: Math.sin(t * 1.3 + 1) * 2, face: { blink: piscar(t, 3), look: L2([-0.6, 0], [0.8, 0.1], mostraA), open: fA },
      armL: { to: [-94, -150] }, armR: { to: L2([92, -150], [160, -232], mostraA), hand: 'open' } });
    const enc = o.encolhe || 0;
    s += figH({ x: 1520, y: 980, s: 0.86, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 6 + 4 * enc,
      face: triste(t, 2, { look: [-0.3, 0.8], lid: 0.35 + 0.15 * enc }), armL: { to: [-34, -150], front: true }, armR: { to: [40, -144], front: true } }, { barriga: 1 });
    return s;
  }
  function scDetalhe(t) {
    const t0 = at(94);
    const s = tendaTres(t);
    const [cx, cy, z] = cmv(t, [[t0, 1080, 650, 0.96], [tDet - 0.05, 1100, 650, 1.0], [tDet + 0.25, 1180, 640, 1.1, EZ.snap], [at(95), 1260, 630, 1.16]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scMinhaServa(t) {
    const t0 = at(95), aponta = E.inOut(prog(t, tMinha - 0.25, tMinha + 0.15)) * (1 - E.inOut(prog(t, tSua, tSua + 0.4)));
    const mostraA = E.inOut(prog(t, tSua - 0.2, tSua + 0.2));
    const s = tendaTres(t, { falaS: falaEntre(t, wt(95, 'my') - 0.05, wt(95, 'your') - 0.15), falaA: falaEntre(t, wt(95, 'your') - 0.05, fim(95)), aponta, mostraA,
      encolhe: Math.max(aponta, mostraA) });
    const [cx, cy, z] = cmv(t, [[t0, 820, 640, 1.18], [tEla95 - 0.2, 820, 640, 1.2], [tEla95 + 0.35, 1500, 640, 1.55, EZ.snap], [tMinha - 0.35, 1500, 645, 1.6], [tMinha + 0.15, 980, 630, 1.22, EZ.snap], [tSua - 0.2, 1040, 630, 1.24], [tSua + 0.25, 1180, 630, 1.3, EZ.snap], [at(96), 1200, 630, 1.33]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 96: a fonte no deserto; aparece o Anjo do Senhor (Gn 16:7)
  function scFonte(t) {
    const t0 = at(96), ap = E.out(prog(t, tApar - 0.1, tApar + 0.7)), olha = E.inOut(prog(t, tApar + 0.15, tApar + 0.6));
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz(L2([380, 340], [1530, 615], ap), [380, 340]); // a luz vira para o Anjo quando ele aparece
    s += fonte(1060, 900, 0.85, t, { brilho: 0.25 * ap });
    s += sitH({ x: 700, y: 935, s: 0.8, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: lerp(-7, 2, olha), lean: -3 * olha,
      face: triste(t, 2, { look: L2([0.4, 0.65], [0.9, -0.35], olha), lid: lerp(0.4, 0, olha), wide: 0.45 * olha, brow: [[-0.5, lerp(0.3, 0.8, olha)], [-0.5, lerp(0.3, 0.8, olha)]], curve: lerp(-0.35, -0.1, olha), mouth: olha > 0.5 ? 'o' : null, open: 0.2 * olha }),
      armL: { to: [-48, -250], front: true }, armR: { to: [52, -248], front: true } });
    s += anjo(1530, 930, 0.85, t, { op: ap });
    const flash = ap > 0 ? 0.45 * (1 - prog(t, tApar, tApar + 0.45)) : 0;
    const [cx, cy, z] = cmv(t, [[t0, 1060, 850, 1.6], [tDes96 + 0.3, 1000, 640, 1.0], [tApar - 0.1, 1000, 640, 0.98], [tApar + 0.5, 1140, 620, 1.08, EZ.snap], [tE96, 1150, 615, 1.1]]);
    return fechar(s, cx, cy, z, 1.2, flash > 0.01 ? `<rect width="${W}" height="${H}" fill="#FFF6DC" opacity="${r3(flash)}"/>` : '');
  }
  // "É a primeira vez que a Bíblia fala do Anjo do Senhor": o anjo grande, Hagar pequena olhando para cima
  function scPrimeira(t) {
    const t0 = tE96;
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz([1180, 540], [380, 340]); // a chave é o Anjo; o sol, atrás, à esquerda
    s += fonte(760, 990, 0.7, t, { brilho: 0.4 });
    s += anjo(1180, 1000, 1.25, t, { fala: 0.25 + 0.15 * Math.sin(t * 3) });
    s += sitH({ x: 520, y: 990, s: 0.72, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2,
      face: { blink: piscar(t, 2), look: [0.85, -0.7], wide: 0.35, brow: [[-0.4, 0.8], [-0.4, 0.8]], mouth: 'o', open: 0.15 }, armL: { to: [-48, -250], front: true }, armR: { to: [52, -248], front: true } });
    const [cx, cy, z] = cmv(t, [[t0, 940, 600, 0.96], [at(97), 1060, 520, 1.12]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 97: "Hagar, serva de Sarai, de onde você vem?" (Gn 16:8)
  // o anjo a chama pelo nome: o brilho dele pulsa na fala, e ela levanta os olhos
  const HG = { x: 780, y: 1040, s: 1.3 }; // Hagar sentada, de perto (cabeça em y ~705)
  function anjoFala(t, i, a) { return Math.max(0, falaEntre(t, a, fim(i))) * 0.9; }
  function scNome(t) {
    const t0 = at(97), ergue = E.inOut(prog(t, tHag97 - 0.05, tHag97 + 0.5)), susto = Math.sin(PI * prog(t, tHag97, tHag97 + 1.2));
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz([1640, 650], [380, 340]);
    s += fonte(1220, 1080, 0.85, t, { brilho: 0.3 });
    s += anjo(1640, 1060, 1.1, t, { fala: anjoFala(t, 97, wt(97, 'hagar') - 0.05) });
    s += sitH({ ...HG, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: lerp(-6, 4, ergue), lean: 2 * ergue,
      face: { blink: ergue > 0.3 ? piscar(t, 2.5) * (1 - susto) : piscar(t, 2), look: L2([0.35, 0.75], [0.85, -0.55], ergue), lid: lerp(0.4, 0, ergue), wide: 0.4 * susto,
        brow: [[-0.5, lerp(0.3, 0.85, ergue)], [-0.5, lerp(0.3, 0.85, ergue)]], curve: lerp(-0.35, 0, ergue), open: 0.18 * susto, mw: 20 },
      armL: { to: [-48, -250], front: true }, armR: { to: [52, -248], front: true } });
    s += brilho(HG.x + 120, 640, 420, 0.25 * ergue, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 1200, 570, 1.0], [tHag97 - 0.15, 1160, 580, 1.04], [tHag97 + 0.55, HG.x + 40, 705, 1.6, EZ.snap], [at(98), HG.x + 50, 700, 1.72]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 98: Ismael, "porque o Senhor a ouviu em seu sofrimento" (Gn 16:11)
  function scIsmael(t) {
    const t0 = at(98), maos = E.inOut(prog(t, tFilho98 - 0.2, tFilho98 + 0.5)), chora = E.inOut(prog(t, tOuv98 - 0.2, tOuv98 + 0.9));
    let s = tarde(t, { seed: 97, solX: 380, solY: 340 });
    luz([1640, 650], [380, 340]);
    s += fonte(1220, 1080, 0.85, t, { brilho: 0.35 });
    s += anjo(1640, 1060, 1.1, t, { fala: anjoFala(t, 98, seg(98)) * 0.8 });
    const o = { ...HG, x: HG.x + 30, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2 + chora * Math.sin(t * 9) * 1.5, tilt: 4 - 3 * chora,
      face: { blink: piscar(t, 2.5), look: [0.85, -0.5], brow: [[-0.5 - 0.3 * chora, 0.6], [-0.5 - 0.3 * chora, 0.6]], curve: lerp(0.05, 0.3, chora), lid: 0.15 * chora, mw: 20, open: 0.08 * chora },
      armL: { to: L2([-48, -250], [-30, -262], maos), front: true }, armR: { to: L2([52, -248], [36, -258], maos), front: true } };
    s += sitH(o, { lagrimas: chora });
    s += brilho(o.x + 120, 640, 460, 0.3 + 0.15 * chora, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 1080, 620, 1.12], [tFilho98, 1020, 640, 1.2], [tOuv98, 900, 690, 1.45], [at(99), 860, 700, 1.58]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ 99: "Este foi o nome que ela deu ao Senhor..." e o cartão do 7º nome
  function scDeuNome(t) {
    const t0 = at(99), luz = E.inOut(prog(t, t0, tCard));
    let s = tarde(t, { seed: 98, solX: 960, solY: 260 });
    s += raiosLuz(t, 960, -300, 0.5 + 0.4 * luz, 0.6, 9, 1500) + brilho(960, 200, 700, 0.4 + 0.3 * luz, 'jzGlowW');
    const o = { x: 960, y: 1110, s: 1.5, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: -2,
      face: { blink: piscar(t, 1.3), look: [0.05, -0.85], brow: [[-0.45, 0.7], [-0.45, 0.7]], curve: lerp(0.3, 0.55, luz), lid: 0.1, mw: 22 },
      armL: { to: [-30, -262], front: true }, armR: { to: [36, -258], front: true } };
    s += sitH(o, { lagrimas: lerp(1, 0.6, luz) });
    s += brilho(960, 700, 380, 0.25 + 0.2 * luz, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 960, 760, 1.2], [tCard, 960, 705, 1.48]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  const scCard = (t) => nomeCard(t, tCard, 7, { ouro: true, tempos: [wtn(99, 'the', 3, -0.04), pw(99, 'god'), wtn(99, 'who', 2, -0.04), pw(99, 'me'), pw(99, 'sees')] });

  // ================================================================ 100 a 103: Hagar junto à fonte, de pé, com a luz quente
  const fonteTarde = (t, o = {}) => tarde(t, { seed: 99, solX: o.solX ?? 1480, solY: o.solY ?? 390, y: o.y ?? 600 });
  function scNaoRei(t) {
    const t0 = at(100);
    let s = fonteTarde(t);
    s += fonte(1130, 905, 0.75, t, { brilho: 0.35 });
    s += figH({ x: 790, y: 900, s: 0.62, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, face: calma(t, 2, { look: [0.6, 0.5], lid: 0.2 }),
      armL: { to: [-60, -140], front: true }, armR: { to: [56, -150], front: true } }, { barriga: 1 });
    s += brilho(820, 700, 360, 0.35, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 1010, 630, 0.92], [at(101), 950, 640, 1.06]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scServa101(t) {
    const t0 = at(101), mao = E.inOut(prog(t, tGrav101 - 0.25, tGrav101 + 0.3)), olhaTras = Math.sin(PI * prog(t, tFug101 - 0.1, tQue101 + 0.15));
    let s = fonteTarde(t);
    s += fonte(1440, 960, 0.8, t, { brilho: 0.3 });
    const o = { x: 920, y: 1010, s: 1.0, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: -4 * olhaTras,
      face: calma(t, 2, { look: L2([0.5, 0.35], [-0.85, 0.05], olhaTras), lid: 0.15, curve: lerp(0.2, -0.15, olhaTras), brow: [[-0.3, 0.3], [-0.3, 0.3]] }),
      armL: { to: [-84, -150] }, armR: { to: L2([88, -150], [54, -146], mao), front: mao > 0.4 } };
    s += figH(o, { barriga: 1 }) + brilho(980, 640, 420, 0.3, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 1020, 650, 1.1], [tQue101, 930, 620, 1.3]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scPatroes(t) {
    const t0 = tQue101, baixa = E.inOut(prog(t, tNome101 - 0.3, tNome101 + 0.4));
    let s = fonteTarde(t, { solX: 500, solY: 380 });
    s += fonte(560, 1040, 0.8, t, { brilho: 0.2 });
    s += figH({ x: 1060, y: 1090, s: 1.35, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 5 * baixa,
      face: triste(t, 2.2, { look: L2([-0.5, 0.2], [-0.2, 0.85], baixa), lid: lerp(0.1, 0.4, baixa), curve: lerp(-0.1, -0.35, baixa), brow: [[-0.5 * baixa, 0.35], [-0.5 * baixa, 0.35]] }),
      armL: { to: [-40, -150], front: true }, armR: { to: [44, -146], front: true } }, { barriga: 1 });
    const [cx, cy, z] = cmv(t, [[t0, 1000, 590, 1.36], [at(102), 1030, 560, 1.5]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  // 102: "Lembra das duas palavras da sarça?" (Êx 3:7) e "Visto. Escutado." no rosto dela
  function scSarca(t) {
    const t0 = at(102), tS = pw(102, 'bush');
    let s = deserto(t, { hora: 'tarde', y: 560, seed: 9, solX: 500, solY: 300 });
    luz([500, 300]);
    s += sarca(1120, 860, 0.95, t, { fogo: 1, fala: 0.35 * Math.sin(PI * prog(t, tS - 0.1, tS + 0.7)) });
    const [cx, cy, z] = cmv(t, [[t0, 1060, 600, 1.02], [tVisto, 1110, 620, 1.22]]);
    return fechar(s, cx, cy, z, 1.3);
  }
  function scVisto(t) {
    const t0 = tVisto, p1 = Math.sin(PI * prog(t, tVisto - 0.05, tVisto + 0.7)), p2 = Math.sin(PI * prog(t, tEsc - 0.05, tEsc + 0.8)), fecha = E.inOut(prog(t, tEsc + 0.1, tEsc + 0.5));
    let s = fonteTarde(t, { solX: 960, solY: 300 }) + brilho(960, 260, 800, 0.35 + 0.35 * Math.max(p1, p2), 'jzGlowW');
    const o = { x: 960, y: 1160, s: 1.62, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2,
      face: { blink: fecha > 0.5 ? 0 : piscar(t, 2), eyes: fecha > 0.5 ? 'feliz' : null, look: [0.05, -0.55], wide: 0.35 * p1, brow: [[-0.35, 0.5 + 0.4 * p1], [-0.35, 0.5 + 0.4 * p1]], curve: lerp(0.1, 0.45, fecha), mw: 22 },
      armL: { to: [-84, -150] }, armR: { to: [84, -150] } };
    s += figH(o, { barriga: 1, lagrimas: 0.4 });
    const [cx, cy, z] = cmv(t, [[t0, 960, 545, 1.44], [tVisto + 0.2, 960, 540, 1.52, EZ.snap], [tEsc - 0.05, 960, 540, 1.55], [tEsc + 0.2, 960, 535, 1.64, EZ.snap], [at(103), 960, 535, 1.68]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  // 103: "Muito antes de Moisés..." (afasta), "O filho, porque o Senhor ouviu." (as mãos na barriga), "o Deus que me vê"
  function scMuitoAntes(t) {
    const t0 = at(103);
    let s = fonteTarde(t, { solX: 1500, solY: 420 }) + raiosLuz(t, 1500, 420, 0.35, 1, 7, 1100);
    s += fonte(1080, 900, 0.75, t, { brilho: 0.4 });
    s += figH({ x: 760, y: 895, s: 0.6, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, face: calma(t, 2, { look: [0.6, -0.3], curve: 0.35 }),
      armL: { to: [-60, -140], front: true }, armR: { to: [56, -150], front: true } }, { barriga: 1 });
    s += brilho(780, 700, 340, 0.35, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 860, 680, 1.28], [tO103, 980, 620, 0.98]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scFilho(t) {
    const t0 = tO103, sobe = E.inOut(prog(t, t0 + 0.4, tOuv103 + 0.2));
    let s = fonteTarde(t, { solX: 1400, solY: 380 }) + brilho(1200, 500, 900, 0.4, 'jzGlowW');
    const o = { x: 960, y: 1100, s: 1.25, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: 4 - 4 * sobe,
      face: calma(t, 2, { look: L2([0.1, 0.85], [0.35, -0.45], sobe), lid: lerp(0.3, 0, sobe), curve: lerp(0.35, 0.5, sobe), brow: [[-0.3, 0.35], [-0.3, 0.35]] }),
      armL: { to: [-48, -134], front: true }, armR: { to: [54, -150], front: true } };
    s += figH(o, { barriga: 1, lagrimas: 0.35 }) + brilho(1020, 900, 240, 0.35, 'jzGlow');
    const [cx, cy, z] = cmv(t, [[t0, 960, 930, 1.6], [t0 + 0.4, 960, 925, 1.62], [tOuv103 + 0.2, 960, 650, 1.55], [tE103, 960, 640, 1.58]]);
    return fechar(s, cx, cy, z, 1.2);
  }
  function scMeVe(t) {
    const t0 = tE103, luz = E.inOut(prog(t, t0, tVe + 0.4)), pico = Math.sin(PI * prog(t, tVe - 0.1, tVe + 0.9));
    let s = fonteTarde(t, { solX: 960, solY: 240 }) + raiosLuz(t, 960, -300, 0.4 + 0.5 * luz, 0.6, 9, 1500) + brilho(960, 200, 800, 0.35 + 0.35 * luz + 0.2 * pico, 'jzGlowW');
    const o = { x: 960, y: 1160, s: 1.62, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, tilt: -2,
      face: { blink: piscar(t, 1.7), look: [0.05, lerp(-0.4, -0.85, luz)], brow: [[-0.4, 0.6], [-0.4, 0.6]], curve: lerp(0.35, 0.65, luz), lid: 0.05, mw: 24, open: 0.12 * luz },
      armL: { to: [-48, -134], front: true }, armR: { to: [54, -150], front: true } };
    s += figH(o, { barriga: 1, lagrimas: 0.5 }) + brilho(960, 560, 420, 0.2 + 0.25 * luz + 0.2 * pico, 'jzGlowW');
    const [cx, cy, z] = cmv(t, [[t0, 960, 560, 1.46], [tVe + 0.3, 960, 545, 1.66], [LIMITES[11], 960, 540, 1.7]]);
    return fechar(s, cx, cy, z, 1.2);
  }

  // ================================================================ som
  const som = [
    [LIMITES[10], 'brisa', 0.3, at(89) - LIMITES[10]], [tAntes - 0.25, 'whoosh2', 0.25],
    [tHag89, 'tinido_a', 0.25], [at(90) + 0.2, 'passos_terra', 0.2, 1.6],
    [tGrav, 'coracao', 0.3], [tMal, 'tambor', 0.3], [tFug, 'whoosh2', 0.35], [tFug + 0.1, 'passos_b', 0.35, 1.2],
    [at(92), 'vento_a', 0.35, at(94) - at(92)], [at(92), 'passos_terra', 0.22, at(93) - at(92)],
    [tMuito, 'whoosh2', 0.3], [tPovo, 'multidao', 0.3, at(94) - tPovo], [tQue, 'clamor', 0.3],
    [tDet, 'tinido_a', 0.3], [at(94), 'brisa', 0.25, at(96) - at(94)],
    [at(96), 'agua', 0.3, tE96 - at(96)], [tApar, 'ceu_abre', 0.45], [at(96), 'vento_a', 0.2, at(99) - at(96)],
    [tHag97 - 0.6, 'riser', 0.25], [tHag97, 'sino_grave', 0.3], [tOuv98, 'coracao', 0.3],
    [tCard + 0.3, 'carimbo', 0.45], [tCard + 0.3, 'sino_grave', 0.5], [pw(99, 'you'), 'ceu_abre', 0.4],
    [at(100), 'brisa', 0.3, at(102) - at(100)], [at(102), 'fogo', 0.4, tVisto - at(102)],
    [tVisto, 'tinido_a', 0.3], [tEsc, 'tinido_a', 0.3], [at(103), 'brisa', 0.3, LIMITES[11] - at(103)], [tVe, 'sino_grave', 0.35],
  ];

  return { som, cenas: [
    { a: LIMITES[10], b: at(88), f: scAntes, ref: null, cut: true },
    { a: at(88), b: at(89), f: scSemFilhos, ref: [[at(88), 'Genesis 16:1']], cut: true },
    { a: at(89), b: at(90), f: scServa, ref: null, cut: true },
    { a: at(90), b: at(91), f: scEntrega, ref: [[at(90), 'Genesis 16:3']], cut: true },
    { a: at(91), b: tE91, f: scGravida, ref: [[at(91), 'Genesis 16:4']], cut: true },
    { a: tE91, b: at(92), f: scFoge, ref: [[tE91, 'Genesis 16:6']], cut: true },
    { a: at(92), b: at(93), f: scSozinha, ref: null, cut: true },
    { a: at(93), b: tMuito, f: scSur, ref: [[at(93), 'Genesis 16:7']], cut: true },
    { a: tMuito, b: at(94), f: scMara, ref: [[tMuito, 'Exodus 15:24']], cut: true },
    { a: at(94), b: at(95), f: scDetalhe, ref: [[at(94), 'Genesis 16:2']], cut: true },
    { a: at(95), b: at(96), f: scMinhaServa, ref: [[at(95), 'Genesis 16:6']], cut: true },
    { a: at(96), b: tE96, f: scFonte, ref: [[at(96), 'Genesis 16:7']], cut: true },
    { a: tE96, b: at(97), f: scPrimeira, ref: null, cut: true },
    { a: at(97), b: at(98), f: scNome, ref: [[at(97), 'Genesis 16:8']], cut: true },
    { a: at(98), b: at(99), f: scIsmael, ref: [[at(98), 'Genesis 16:11']], cut: true },
    { a: at(99), b: tCard, f: scDeuNome, ref: [[at(99), 'Genesis 16:13']], cut: true },
    { a: tCard, b: at(100), f: scCard, ref: null, cut: true, dark: true },
    { a: at(100), b: at(101), f: scNaoRei, ref: null, cut: true },
    { a: at(101), b: tQue101, f: scServa101, ref: null, cut: true },
    { a: tQue101, b: at(102), f: scPatroes, ref: null, cut: true },
    { a: at(102), b: tVisto, f: scSarca, ref: [[at(102), 'Exodus 3:7']], cut: true },
    { a: tVisto, b: at(103), f: scVisto, ref: null, cut: true },
    { a: at(103), b: tO103, f: scMuitoAntes, ref: [[at(103), 'Genesis 16:11']], cut: true },
    { a: tO103, b: tE103, f: scFilho, ref: null, cut: true },
    { a: tE103, b: LIMITES[11], f: scMeVe, ref: [[tE103, 'Genesis 16:13']], cut: true },
  ] };
})();


// ====================================================================== bloco 12
// Bloco 12: "E Deus continuou vendo." (parte 12 do roteiro, frases 104 a 108; Gênesis 21:14-19).
// O amanhecer; Hagar mandada embora com o menino e a vasilha; a água acaba; o menino debaixo do arbusto, ela longe,
// sentada, chorando; a luz do céu sobre o menino; "O que a aflige, Hagar?"; Deus lhe abre os olhos e ela vê a fonte.
// As peças de Hagar (lágrimas, barriga, figH, sitH) são as mesmas do bloco 11, repetidas aqui porque cada bloco é fechado.
const BLOCO_12 = (() => {
  // ================================================================ utilidades
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const F = (o) => fig(o).tudo;
  // câmera por chaves: [[t, cx, cy, z, curva], ...] -> [cx, cy, z]
  const cmv = (t, K) => [1, 2, 3].map((j) => kf(t, K.map((k) => [k[0], k[j], k[4]])));
  // o mesmo transform que o fig usa para o corpo (pés em (0, 0)) e para a cabeça (centro em (0, 0))
  function noCorpo(o, inner) {
    const s = o.s || 1, fx = o.flip ? -1 : 1, wk = o.walk, sw = wk == null ? 0 : Math.sin(wk);
    const bob = (o.bob || 0) - (wk == null ? 0 : Math.abs(sw) * 13), sq = o.squash || 0, lean = (o.lean || 0) + (wk == null ? 0 : sw * 4.5);
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(lean)}) scale(${r3(s * fx * (1 + sq * 0.6))} ${r3(s * (1 - sq))})"><g transform="translate(0 ${f1(bob)})">${inner}</g></g>`;
  }
  const naCabeca = (o, inner) => noCorpo(o, `<g transform="translate(${f1(o.hx || 0)} ${f1(-398 + (o.hy || 0))}) rotate(${f1(o.tilt || 0)} 0 92)">${inner}</g>`);
  // lágrimas (o boneco não tem): o olho molhado e um fio que escorre pela bochecha, com uma gota descendo. k: 0 a 1
  function lagrimas(o, k, t) {
    if (k <= 0.01) return '';
    const f = o.face || {}, lk = f.look || [0, 0], lx = lk[0] * 13, ly = lk[1] * 9, ey = -4 + (f.faceDy || 0) + ly;
    let g = '';
    [-1, 1].forEach((sx, i) => {
      const ex = sx * 37 + lx, Lc = 34 + 46 * k;
      g += `<path d="M ${f1(ex - 13)} ${f1(ey + 13)} Q ${f1(ex)} ${f1(ey + 20)} ${f1(ex + 13)} ${f1(ey + 13)}" fill="none" stroke="#DDF2FF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.85 * k)}"/>`;
      g += `<path d="M ${f1(ex + sx * 6)} ${f1(ey + 16)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round" opacity="${r3(0.35 * k)}"/>` +
        `<path d="M ${f1(ex + sx * 6)} ${f1(ey + 16)} q ${sx * 7} ${f1(Lc * 0.5)} ${sx * 3} ${f1(Lc)}" fill="none" stroke="#BFE6FF" stroke-width="6" stroke-linecap="round" opacity="${r3(0.9 * k)}"/>`;
      const p = (t * 0.75 + i * 0.47) % 1, gx = ex + sx * (6 + 6 * p), gy = ey + 18 + p * (Lc + 16);
      g += `<path d="M ${f1(gx)} ${f1(gy - 13)} C ${f1(gx - 9)} ${f1(gy - 1)} ${f1(gx - 9)} ${f1(gy + 8)} ${f1(gx)} ${f1(gy + 8)} C ${f1(gx + 9)} ${f1(gy + 8)} ${f1(gx + 9)} ${f1(gy - 1)} ${f1(gx)} ${f1(gy - 13)} Z" fill="#BFE6FF" ${stk(3)} opacity="${r3(k * (1 - 0.7 * p))}"/>`;
    });
    return naCabeca(o, g);
  }
  // a barriga de grávida (Gn 16:4), no espaço do corpo: a túnica mais redonda embaixo da faixa
  function barriga(c, k) {
    if (k <= 0.01) return '';
    const rx = lerp(98, 126, k), ry = lerp(62, 86, k);
    return `<ellipse cx="0" cy="-124" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c.robe}" ${stk(6)}/>` +
      `<path d="M -70 -150 Q -30 -${f1(170 + 12 * k)} 34 -176" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.22"/>` +
      `<path d="M -118 -204 Q 0 -218 118 -204 L 116 -182 Q 0 -196 -116 -182 Z" fill="${c.sash}" ${stk(4)}/>`;
  }
  // o bebê enrolado no pano (Gn 16:15), no espaço do corpo (centro em (0, 0))
  const bebe = () => `<g transform="rotate(-12)"><ellipse cx="6" cy="0" rx="80" ry="40" fill="#EFE6D6" ${stk(6)}/>` +
    `<path d="M -20 -32 Q 10 -6 -2 34 M 30 -34 Q 50 0 40 36" fill="none" stroke="#C9BCA4" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-56" cy="-16" r="31" fill="${ISMAEL.skin}" ${stk(5)}/><path d="M -70 -18 q 5 -4 10 0 M -52 -18 q 5 -4 10 0" stroke="${C.d1}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
  // Hagar de pé, com as peças a mais: ex.barriga (0 a 1), ex.lagrimas (0 a 1), ex.colo (svg no espaço do corpo, entre o
  // corpo e os braços da frente)
  function figH(o, ex = {}) {
    const L = fig(o), bk = (a) => a && a.back, fr = (a) => a && a.front;
    return L.sombra + L.tras + L.pes + (bk(o.armL) ? L.bracoL : '') + (bk(o.armR) ? L.bracoR : '') + L.corpo + (ex.barriga ? noCorpo(o, barriga(o.c, ex.barriga)) : '') +
      (!bk(o.armL) && !fr(o.armL) ? L.bracoL : '') + (!bk(o.armR) && !fr(o.armR) ? L.bracoR : '') + L.ombros + L.cabeca +
      (ex.lagrimas ? lagrimas(o, ex.lagrimas, o.t || 0) : '') + (ex.colo ? noCorpo(o, ex.colo) : '') + (fr(o.armL) ? L.bracoL : '') + (fr(o.armR) ? L.bracoR : '');
  }
  // sentada no chão (sentado do comum), com lágrimas
  function sitH(o, ex = {}) {
    const S = sentado(o), oF = { ...o, y: o.y + 140 * (o.s || 1) * (o.k ?? 1) };
    return S.sombra + S.corpo + S.cabeca + (ex.lagrimas ? lagrimas(oF, ex.lagrimas, o.t || 0) : '') + S.joelhos + S.bracoL + S.bracoR;
  }
  // rostos de Hagar
  const triste = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.55, 0.35], [-0.55, 0.35]], curve: -0.35, lid: 0.3, look: [0.2, 0.65], mw: 22, ...o });
  const calma = (t, seed, o = {}) => ({ blink: piscar(t, seed), brow: [[-0.15, 0.2], [-0.15, 0.2]], curve: 0.25, mw: 22, ...o });
  const bravo = (t, seed, k = 1, o = {}) => ({ blink: piscar(t, seed), brow: [[0.8 * k, 0.1], [0.8 * k, 0.1]], curve: -0.5 * k, lid: 0.12, ...o });
  // cenário do tempo de Abrão: o deserto à tarde, com a tenda
  const tarde = (t, o = {}) => deserto(t, { hora: 'tarde', y: o.y ?? 600, seed: o.seed ?? 71, solX: o.solX ?? 1700, solY: o.solY ?? 330, tufos: o.tufos ?? true, pedras: o.pedras ?? true });

  // ================================================================ tempos
  const tMenino105 = pw(105, 'boy'), tA105 = pw(105, 'water'), tAcabou = pw(105, 'ran');
  const tPorque106 = pw(106, 'because'), tNao106 = pw(106, 'cannot'), tMorrer = pw(106, 'die'), tComecou = pw(106, 'began'), tChorar = pw(106, 'cry');
  const tChoro107 = pw(107, 'voice'), tE107 = pw(107, 'and'), tAnjo107 = pw(107, 'angel'), tAflige = pw(107, 'wrong'), tHag107 = pw(107, 'hagar'), tMedo = pw(107, 'afraid');
  const tAbriu = pw(108, 'opened'), tE108 = pw(108, 'and'), tViu = pw(108, 'saw'), tFonte = pw(108, 'well');
  const tAcaba0 = tA105 - 0.3; // a cena da vasilha começa um pouco antes de "A água acabou"
  const quente = (t, o = {}) => deserto(t, { hora: 'dia', y: o.y ?? 600, seed: o.seed ?? 121, mont: false, solX: o.solX ?? 1500, solY: o.solY ?? 150, tufos: true, pedras: true });
  // rosto de choro: k de 0 a 1
  const choro = (t, k, o = {}) => ({ blink: lerp(piscar(t, 3), 0.85, k), brow: [[-0.6 - 0.35 * k, 0.4 + 0.25 * k], [-0.6 - 0.35 * k, 0.4 + 0.25 * k]], curve: lerp(-0.35, -0.75, k),
    open: k * (0.18 + 0.12 * Math.abs(Math.sin(t * 5))), lid: 0.25, mw: 24, ...o });

  // ================================================================ 104: "E Deus continuou vendo."
  // o amanhecer no deserto, a luz que desce do céu; a câmera desce até a tenda pequena lá embaixo
  function scVendo(t) {
    const t0 = LIMITES[11];
    let s = deserto(t, { hora: 'aurora', y: 640, seed: 131, solX: 1380, solY: 560 });
    s += raiosLuz(t, 960, -400, 0.7, 0.7, 9, 1500) + brilho(960, -150, 800, 0.5, 'jzGlowW');
    s += tenda(1040, 830, 0.42, t, { luz: 0.35 });
    s += sil(F({ x: 1240, y: 840, s: 0.26, c: HAGAR, t, face: {} }), { op: 0.9 }) + sil(F({ x: 1290, y: 842, s: 0.18, c: ISMAEL, t, face: {} }), { op: 0.9 });
    const [cx, cy, z] = cmv(t, [[t0, 960, 180, 1.2], [t0 + 0.4, 960, 200, 1.2], [at(105), 1080, 640, 1.0]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 105: "Anos depois, Hagar foi mandada embora com o menino." (Gn 21:14)
  // Abraão fica na tenda; Hagar vai com a vasilha no ombro e o menino ao lado; a câmera acompanha e se afasta
  function scMandada(t) {
    const t0 = at(105), p = prog(t, t0, tAcaba0);
    let s = tarde(t, { seed: 76, solX: 1650, solY: 300 }) + tenda(1600, 800, 0.85, t, { luz: 0.2 });
    s += F({ x: 1520, y: 980, s: 0.95, c: ABRAAO, t, bob: Math.sin(t * 1.3) * 2, face: { blink: piscar(t, 4), look: [-0.85, 0.2], brow: [[-0.55, 0.3], [-0.55, 0.3]], curve: -0.4, lid: 0.2 },
      armL: { to: kf2(t, [[t0, [-96, -150]], [t0 + 0.6, [-150, -200]], [t0 + 1.2, [-196, -244]]]), hand: 'open' }, armR: { to: [92, -150] } });
    const hx = lerp(1150, 520, p), sc = 0.92, anda = t * 6.4;
    const oH = { x: hx, y: 990, s: sc, c: HAGAR, t, flip: true, walk: anda,
      face: triste(t, 2, { look: [-0.8, 0.1], lid: 0.2, curve: -0.4, brow: [[-0.7, 0.45], [-0.7, 0.45]] }),
      armL: { to: [-100, -160] }, armR: { to: [118, -264], front: true } };
    s += figH(oH, { colo: vasilha(96, -350, 0.62, 18) });
    s += F({ x: hx + 190, y: 1000, s: 0.64, c: ISMAEL, t, flip: true, walk: anda + 1.3, face: { blink: piscar(t, 5), look: [0.2, -0.3], brow: [[-0.3, 0.3], [-0.3, 0.3]], curve: -0.2 },
      armL: { to: [-90, -150] }, armR: { to: [90, -150] } });
    const [cx, cy, z] = cmv(t, [[t0, 1260, 640, 1.18], [t0 + 1.4, 1100, 630, 1.06], [tAcaba0, 800, 600, 0.92]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ "A água acabou." (Gn 21:15): ela vira a vasilha, cai uma gota
  function scAcabou(t) {
    const t0 = tAcaba0, vira = E.inOut(prog(t, t0, t0 + 0.5)), sacode = vira * Math.sin(t * 16) * 6 * (1 - prog(t, tAcabou + 0.3, tAcabou + 0.6));
    let s = quente(t, { seed: 122 });
    const o = { x: 860, y: 1260, s: 1.5, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2,
      face: { blink: piscar(t, 2), look: [0.7, -0.75], brow: [[-0.75, 0.55], [-0.75, 0.55]], curve: -0.45, open: 0.12 * prog(t, tAcabou, tAcabou + 0.3), mw: 22, sweat: 0.7 },
      armL: { to: [-40, -230], front: true }, armR: { to: [150, -372] } };
    s += figH(o);
    const vx = 1080 + sacode, vy = 640, rot = lerp(20, 168, vira);
    s += vasilha(vx, vy, 1.15, rot, { vazia: t >= tAcabou });
    // uma gota cai do gargalo
    const pg = prog(t, tAcabou - 0.25, tAcabou + 0.45);
    if (pg > 0 && pg < 1) { const gy = vy + 150 + pg * pg * 340; s += `<path d="M ${vx + 14} ${f1(gy - 16)} C ${vx + 2} ${f1(gy)} ${vx + 4} ${f1(gy + 10)} ${vx + 14} ${f1(gy + 10)} C ${vx + 24} ${f1(gy + 10)} ${vx + 26} ${f1(gy)} ${vx + 14} ${f1(gy - 16)} Z" fill="#BFE6FF" ${stk(3)}/>`; }
    const [cx, cy, z] = cmv(t, [[t0, 960, 640, 1.08], [tAcabou, 980, 640, 1.2], [at(106), 1000, 640, 1.3]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 106: "Ela se afastou dele" (Gn 21:15-16): o menino debaixo do arbusto, ela
  // vai longe e se senta
  const MN = { x: 430, y: 905, s: 0.62 }; // o menino sentado debaixo do arbusto
  function menino(t, o = {}) {
    const ch = o.chora || 0;
    return sitH({ ...MN, ...o.pos, c: ISMAEL, t, k: 1, tilt: 10 - 14 * ch, lean: 6, bob: ch * Math.sin(t * 9) * 2,
      face: { blink: ch > 0.2 ? lerp(0.5, 0.85, ch) : 0.9, brow: [[-0.5 - 0.4 * ch, 0.4], [-0.5 - 0.4 * ch, 0.4]], curve: lerp(-0.3, -0.7, ch), open: ch * (0.2 + 0.15 * Math.abs(Math.sin(t * 6))), look: [0.2, 0.6], mw: 20 },
      armL: { to: [-60, -150], front: true }, armR: { to: [64, -150], front: true } }, { lagrimas: ch });
  }
  function scAfasta(t) {
    const t0 = at(106), p = prog(t, t0, tPorque106), senta = E.inOut(prog(t, tPorque106, tPorque106 + 0.55));
    let s = quente(t);
    s += arbusto(MN.x, MN.y - 8, 0.62, t, 3) + menino(t);
    const hx = lerp(820, 1520, E.out(p)), y = 910, sc = 0.6;
    if (senta <= 0.001) {
      s += figH({ x: hx, y, s: sc, c: HAGAR, t, walk: t * 6, lean: 3, face: triste(t, 2, { look: [0.5, 0.6], lid: 0.3, curve: -0.45 }), armL: { to: [-100, -150] }, armR: { to: [96, -150] } });
    } else {
      s += sitH({ x: 1520, y, s: sc, c: HAGAR, t, k: senta, tilt: 8, face: triste(t, 2, { look: [0.6, 0.6], lid: 0.35, curve: -0.5 }),
        armL: { to: [-70, -150], front: true }, armR: { to: [74, -150], front: true } });
    }
    const [cx, cy, z] = cmv(t, [[t0, 900, 640, 1.0], [tPorque106 + 0.6, 980, 620, 0.88], [tNao106, 980, 615, 0.85]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // "Não posso ver o menino morrer." E começou a chorar.
  const HC = { x: 960, y: 1000, s: 1.35 };
  function scChora(t) {
    const t0 = tNao106, k = E.inOut(prog(t, tComecou - 0.2, tChorar + 0.3)), vira = E.inOut(prog(t, t0, t0 + 0.6));
    let s = quente(t, { seed: 123, solX: 300 });
    const o = { ...HC, c: HAGAR, t, k: 1, tilt: lerp(8, 12, k), lean: -3 * k, bob: k * Math.sin(t * 9) * 3,
      face: choro(t, k, { look: L2([-0.2, 0.4], [0.75, 0.5], vira), blink: k > 0.3 ? 0.85 : piscar(t, 3) }),
      armL: { to: L2([-70, -170], [-44, -250], k), front: true }, armR: { to: L2([72, -172], [48, -246], k), front: true } };
    s += sitH(o, { lagrimas: k });
    const hy = HC.y + 140 * HC.s - 398 * HC.s;
    const [cx, cy, z] = cmv(t, [[t0, 960, hy + 40, 1.3], [tMorrer, 960, hy + 20, 1.42], [tComecou, 960, hy + 10, 1.5], [at(107), 960, hy, 1.72]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.25 });
  }

  // ================================================================ 107: "Deus ouviu o choro do menino." (Gn 21:17): a luz desce sobre o menino
  function scMenino(t) {
    const t0 = at(107), luz = E.inOut(prog(t, t0 + 0.2, tChoro107 + 0.8));
    let s = quente(t, { seed: 124 });
    s += arbusto(900, 1000, 1.15, t, 3) + luzDoCeu(t, 900, { op: luz, y: 1000 });
    s += menino(t, { chora: 1, pos: { x: 900, y: 1010, s: 1.05 } });
    const [cx, cy, z] = cmv(t, [[t0, 900, 640, 1.08], [tE107, 900, 680, 1.35]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }
  // "E o anjo chamou de novo pelo nome: 'O que a aflige, Hagar? Não tenha medo.'"
  function scChama(t) {
    const t0 = tE107, luz = E.inOut(prog(t, t0, t0 + 0.8)), ergue = E.inOut(prog(t, tHag107 - 0.15, tHag107 + 0.5));
    const fala = falaEntre(t, tAflige - 0.4, fim(107));
    let s = quente(t, { seed: 123, solX: 300 }) + luzDoCeu(t, 1060, { op: luz, fala, y: 1100 });
    const k = 1 - 0.5 * ergue;
    const o = { ...HC, c: HAGAR, t, k: 1, tilt: lerp(12, -2, ergue), lean: lerp(-3, 2, ergue), bob: k * Math.sin(t * 9) * 2 * (1 - ergue),
      face: choro(t, k, { look: L2([0.75, 0.5], [0.3, -0.9], ergue), blink: ergue > 0.4 ? piscar(t, 3.3) * 0.5 : 0.85, wide: 0.35 * ergue,
        brow: [[lerp(-0.95, -0.4, ergue), lerp(0.6, 0.9, ergue)], [lerp(-0.95, -0.4, ergue), lerp(0.6, 0.9, ergue)]], open: lerp(0.25, 0.12, ergue) }),
      armL: { to: [-44, -250], front: true }, armR: { to: [48, -246], front: true } };
    s += sitH(o, { lagrimas: 1 });
    s += brilho(1000, 600, 460, 0.25 * luz + 0.2 * fala, 'jzGlowW');
    const hy = HC.y + 140 * HC.s - 398 * HC.s;
    const [cx, cy, z] = cmv(t, [[t0, 980, 470, 1.0], [tAflige - 0.4, 970, 560, 1.18], [tHag107 - 0.1, 965, 640, 1.34], [tHag107 + 0.35, 960, hy - 10, 1.66, EZ.snap], [at(108), 960, hy - 15, 1.74]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ 108: "Então Deus lhe abriu os olhos. E ela viu uma fonte." (Gn 21:19)
  const HA = { x: 760, y: 1040, s: 1.3 };
  function scAbriu(t) {
    const t0 = at(108), abre = E.out(prog(t, tAbriu - 0.1, tAbriu + 0.35)), surge = prog(t, tE108, tFonte + 0.4), ve = E.inOut(prog(t, tViu - 0.1, tViu + 0.4)), sorri = E.inOut(prog(t, tFonte + 0.2, tFonte + 0.9));
    let s = quente(t, { seed: 125, solX: 1700, solY: 140 }) + brilho(1400, 300, 900, 0.3 + 0.3 * surge, 'jzGlowW');
    s += fonte(1400, 960, 0.95, t, { k: E.out(surge), brilho: 0.6 * surge });
    const o = { ...HA, c: HAGAR, t, k: 1, tilt: lerp(-4, 3, ve), lean: 3 * ve,
      face: { blink: abre < 0.5 ? 1 - abre : piscar(t, 4.4) * (1 - ve), look: L2([0.2, -0.6], [0.95, 0.15], ve), wide: 0.5 * abre * (1 - 0.5 * sorri),
        brow: [[lerp(-0.6, -0.3, abre), lerp(0.5, 0.95, abre)], [lerp(-0.6, -0.3, abre), lerp(0.5, 0.95, abre)]],
        mouth: ve > 0.3 && sorri < 0.5 ? 'o' : null, open: 0.2 * ve * (1 - sorri), curve: lerp(-0.3, 0.6, sorri), mw: 24 },
      armL: { to: [-44, -250], front: true }, armR: { to: L2([48, -246], [170, -270], ve), hand: 'open' } };
    s += sitH(o, { lagrimas: lerp(0.9, 0.5, sorri) });
    const hy = HA.y + 140 * HA.s - 398 * HA.s;
    const [cx, cy, z] = cmv(t, [[t0, HA.x + 30, hy, 1.74], [tAbriu - 0.05, HA.x + 30, hy, 1.78], [tAbriu + 0.3, HA.x + 30, hy, 1.92, EZ.snap], [tE108, HA.x + 40, hy, 1.9], [tFonte + 0.4, 1080, 730, 1.0], [LIMITES[12], 1090, 740, 0.96]]);
    return quadro(olhar(s, cx, cy, z), { vig: 1.2 });
  }

  // ================================================================ som
  const som = [
    [LIMITES[11], 'brisa', 0.3, at(105) - LIMITES[11]], [LIMITES[11] + 0.3, 'ceu_abre', 0.25],
    [at(105) + 0.2, 'passos_terra', 0.25, tAcaba0 - at(105)], [tAcabou - 0.2, 'agua', 0.2], [tAcabou, 'pano', 0.3],
    [at(106), 'vento_a', 0.35, tE107 - at(106)], [at(106), 'passos_terra', 0.22, tPorque106 - at(106)], [tPorque106 + 0.3, 'baque', 0.2],
    [tComecou, 'coracao', 0.3], [at(107) + 0.3, 'riser', 0.25], [tE107, 'ceu_abre', 0.4], [tHag107, 'sino_grave', 0.35],
    [tAbriu, 'tinido_a', 0.3], [tE108, 'agua', 0.4, LIMITES[12] - tE108], [tFonte, 'ceu_abre', 0.45],
  ];

  return { som, cenas: [
    { a: LIMITES[11], b: at(105), f: scVendo, ref: null, cut: true },
    { a: at(105), b: tAcaba0, f: scMandada, ref: [[at(105), 'Genesis 21:14']], cut: true },
    { a: tAcaba0, b: at(106), f: scAcabou, ref: [[tAcaba0, 'Genesis 21:15']], cut: true },
    { a: at(106), b: tNao106, f: scAfasta, ref: null, cut: true },
    { a: tNao106, b: at(107), f: scChora, ref: [[tNao106, 'Genesis 21:16']], cut: true },
    { a: at(107), b: tE107, f: scMenino, ref: [[at(107), 'Genesis 21:17']], cut: true },
    { a: tE107, b: at(108), f: scChama, ref: null, cut: true },
    { a: at(108), b: LIMITES[12], f: scAbriu, ref: [[at(108), 'Genesis 21:19']], cut: true },
  ] };
})();


// ====================================================================== bloco 13
// Bloco 13: o fim (parte 12 do roteiro, frases 109 a 113). De LIMITES[12] a LIMITES[13]; a tela final não entra aqui
// (o montar.cjs a acrescenta).
// Planos: a volta para o gancho (o deserto à noite, a fonte acesa e Hagar sentada); as sete marcas, seis acesas e a
// sétima tracejada; em película, a sarça com Moisés de costas ("não foi quem falou com a sarça") e Abraão subindo o
// monte ("nem quem subiu o monte"); Hagar sentada junto da fonte, a luz quente chegando no rosto; a sétima marca acende
// em "o Deus que me vê"; a pessoa de hoje sozinha na sala à noite, sentada no chão (aberto e depois de perto); Hagar na
// mesma posição, no escuro do deserto; a luz quente entra pela janela e a pessoa levanta a cabeça; ela pega o celular;
// o celular de perto: a mensagem enviada com o vídeo e os três pontinhos da resposta (sem teclado e sem dedo); a tela
// muda para o app do PregaAI, com a conversa e o plano montando.
const BLOCO_13 = (() => {
  const A0 = LIMITES[12], A1 = LIMITES[13];
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];

  // ------------------------------------------------------------------ tempos
  const T = {
    volta: pw(109, 'go'), nao: pw(110, 'not'), sarca: pw(110, 'bush'), nem: pw(110, 'not#2'), monte: pw(110, 'mountain'),
    via: pw(111, 'saw'), e111: pw(111, 'and'), el: pw(111, 'el', -0.3), o2: wtn(111, 'the', 2, -0.04), ve: pw(111, 'sees'),
    se3: wtn(112, 'if', 2, -0.04), ela: pw(112, 'she'), e112: pw(112, 'and'), deus112: pw(112, 'god'), via112: pw(112, 'sees'),
    manda: pw(113, 'send'), alguem: pw(113, 'someone'), invis: pw(113, 'invisible'), e113: pw(113, 'and'), quer: pw(113, 'want'),
    dia: pw(113, 'day'), plano: pw(113, 'plan'), medida: pw(113, 'just'),
  };

  // ------------------------------------------------------------------ o deserto à noite com a luz (o mesmo do gancho, 1.js)
  const LUZ = { x: 1240, y: 760 };
  function noiteLuz(t, o = {}) {
    let s = deserto(t, { hora: 'noite', y: 640, seed: 5, lua: false, tufos: true });
    s += estrelasN(t, { n: 160, yMax: 560, op: 0.9 });
    const pul = o.pulso || 0, ac = o.acesa ?? 1;
    if (ac > 0.01) {
      s += brilho(LUZ.x, LUZ.y - 30, 380 + 80 * pul, (0.75 + 0.2 * pul) * ac, 'jzGlowW') + brilho(LUZ.x, LUZ.y - 30, 160, 0.9 * ac, 'jzGlow');
      s += raiosLuz(t, LUZ.x, -60, (0.55 + 0.3 * pul) * ac, 0.55, 7, 900);
    }
    s += fonte(LUZ.x, LUZ.y, 0.32, t, { brilho: (0.7 + 0.3 * pul) * ac });
    return s;
  }
  // Hagar sentada no chão, de frente, olhando para a luz (à direita)
  function hagarSentada(t, x, y, s, face, o = {}) {
    return sentado({ x, y, s, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: o.tilt || 0, lean: o.lean || 0, face,
      armL: o.armL || { to: [-60, -240], hand: 'mitt', front: true }, armR: o.armR || { to: [64, -240], hand: 'mitt', front: true } }).tudo;
  }

  // ------------------------------------------------------------------ 109. "Agora volta pra pergunta do começo."
  // A imagem do gancho de novo: começa perto da luz e a câmera se afasta até o deserto inteiro, com Hagar de costas.
  function scVolta(t) {
    const p = E.inOut(prog(t, A0, at(110)));
    let s = noiteLuz(t, { pulso: Math.sin(PI * prog(t, T.volta - 0.1, T.volta + 0.8)) });
    const h = costas({ x: LUZ.x - 120, y: LUZ.y + 20, s: 0.2, c: HAGAR, t, bob: Math.sin(t * 1.6) * 2, luz: [1, 0.8] });
    s += sil(h.tudo, { op: 0.75, rim: 'pnRimQ', dx: 4, dy: -2 });
    const esc = 1 - prog(t, A0, A0 + 0.3);
    return quadro(olhar(s, lerp(LUZ.x - 40, 1100, p), lerp(680, 600, p), lerp(1.7, 1.08, p)) + `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.8 * esc)}"/>`, { vig: 1.5 });
  }

  // ------------------------------------------------------------------ 110. "Quem deu um nome a Deus?" / a sarça / o monte
  // As sete marcas: seis acesas, a sétima tracejada, pulsando; a câmera desliza até ela.
  const MK = 1.15, mx = (n) => 960 + (n - 4) * 190 * MK, MY = 470;
  const fundoMarcas = (t) => rect(-600, -500, 3120, 2100, '#14101A') + brilho(960, 470, 1000, 0.22, 'jzGlowW') + estrelasN(t, { n: 90, yMax: 1100, op: 0.5, seed: 77 });
  function aneisTracejados(t, n, k) {
    const gira = t * 18;
    return `<g transform="translate(${f1(mx(n))} ${MY}) rotate(${f1(gira)})"><circle r="${f1(62 * MK)}" fill="none" stroke="#FFE7A8" stroke-width="5" stroke-dasharray="14 12" opacity="${r3(0.35 + 0.5 * k)}"/></g>`;
  }
  function scPergunta(t) {
    const t0 = at(110), pul = 0.5 + 0.5 * Math.sin((t - t0) * 5);
    let s = fundoMarcas(t) + filaNomes(960, MY, MK, 6, { k: clamp(prog(t, t0, t0 + 0.8) * 1.1) });
    s += brilho(mx(7), MY, 200, 0.25 + 0.25 * pul, 'jzGlowW') + aneisTracejados(t, 7, pul);
    const p = E.inOut(prog(t, t0 + 0.3, T.nao));
    return quadro(olhar(s, lerp(960, 1180, p), lerp(500, 480, p), lerp(1.0, 1.25, p)), { vig: 1.4 });
  }
  // película: a sarça acesa e Moisés de costas, com a vara (como no gancho, 1.js)
  function scSarcaMem(t) {
    const t0 = T.nao;
    let s = deserto(t, { hora: 'tarde', y: 560, seed: 9, solX: 500, solY: 300 });
    s += sarca(1240, 790, 0.95, t, { fogo: 1, fala: 0.3 });
    s += costas({ x: 620, y: 1010, s: 0.92, c: MOISES, t, bob: Math.sin(t * 1.4) * 2, luz: [1, 0.8],
      armR: { to: [86, -170], hand: 'fist', prop: naMao(vara(), -90, 0.8) }, armL: { to: [-80, -150] } }).tudo;
    const z = lerp(1.05, 1.2, E.inOut(prog(t, t0, T.nem)));
    return memoria(ND_DEFS + olhar(s, lerp(900, 1000, prog(t, t0, T.nem)), 520, z), t, t0);
  }
  // película: Abraão subindo o monte em silhueta, com a lenha (Gn 22:6)
  function scMonteMem(t) {
    const t0 = T.nem, p = prog(t, t0, at(111));
    let s = ceu('aurora', t, { solX: 1500, solY: 520 }) + montanhas(t, { hora: 'aurora', y: 640, alto: 0.6, seed: 12 });
    s += `<path d="M -600 1200 L -600 900 Q 400 760 1300 520 Q 1600 450 2600 420 L 2600 1200 Z" fill="#6E5A64" ${stk(7)}/>`;
    const x = lerp(700, 860, p), y = 828 - (x - 520) * 0.42;
    const a = fig({ x, y, s: 0.8, c: ABRAAO, t, walk: t * 5.2, lean: -6, armR: { to: [96, -150], hand: 'mitt', front: true }, armL: { to: [-70, -190], prop: naMao(lenhaFeixe(), 0, 0.7), back: true } });
    s += sil(a.tudo, { op: 0.6, rim: 'pnRimQ', dx: 5, dy: -3 });
    return memoria(ND_DEFS + olhar(s, x + 120, y - 230, lerp(1.2, 1.32, p)), t, t0, { semClarao: true });
  }

  // ------------------------------------------------------------------ 111. "Foi a mulher que ninguém via." / "o Deus que me vê"
  // Hagar sentada no deserto à noite, junto da fonte; a câmera chega nela devagar e a luz quente cresce no rosto; ela
  // levanta os olhos para a luz. Depois, o cartão do sétimo nome: "EL ROÍ" em hebraico e a tradução embaixo.
  const HG = { x: 900, y: 880, s: 0.9 };
  function scHagar(t) {
    const t0 = at(111), ergue = E.inOut(prog(t, T.via - 0.2, T.via + 0.5)), luz = E.inOut(prog(t, t0, T.el));
    let s = noiteLuz(t, { pulso: 0.4 * luz, acesa: 0.5 + 0.5 * luz });
    s += hagarSentada(t, HG.x, HG.y, HG.s, { blink: piscar(t, 1.3), look: L2([0.2, 0.7], [0.75, -0.35], ergue), brow: [[-0.5, 0.4], [-0.5, 0.4]], lid: 0.25 * (1 - ergue), curve: lerp(-0.3, 0.05, ergue), mw: 22 }, { tilt: lerp(8, -2, ergue) });
    s += brilho(HG.x + 60, HG.y - 160, 320, 0.15 + 0.3 * luz, 'jzGlow');
    // cabeça em y ~ 880 + 126 - 358 = 648
    const z = kf(t, [[t0, 1.15], [T.e111, 1.45], [T.el, 1.85]]);
    return quadro(olhar(s, lerp(1000, HG.x + 40, E.inOut(prog(t, t0, T.el))), lerp(620, 690, prog(t, t0, T.el)), z), { vig: 1.4 });
  }
  // ------------------------------------------------------------------ 112. a pessoa de hoje, sozinha, à noite
  // A sala à noite (chão a partir de y 820): parede azul-escura, a janela com a noite e a lua, o sofá. luz (0 a 1): a luz
  // quente entra pela janela, num facho que desce até o chão onde a pessoa está.
  function salaNoite(t, luz = 0) {
    let s = rect(-600, -500, 3120, 1400, '#2C3346') + rect(-600, 820, 3120, 800, '#3E322E') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${-600 + i * 360}" y1="820" x2="${-900 + i * 420}" y2="1480" stroke="#2E2420" stroke-width="4" opacity="0.6"/>`;
    // a janela: céu noturno, estrelas e a lua; com a luz, o vidro esquenta
    s += `<rect x="1280" y="160" width="420" height="420" rx="10" fill="${mix('#18203A', '#F6C77A', 0.85 * luz)}" ${stk(7)}/>`;
    const r = rng(13);
    for (let i = 0; i < 14; i++) s += `<circle cx="${f1(1300 + r() * 380)}" cy="${f1(180 + r() * 380)}" r="${f1(1.5 + r() * 2)}" fill="#F3EEDC" opacity="${r3((0.4 + 0.4 * Math.sin(t * 2 + i)) * (1 - luz))}"/>`;
    s += `<circle cx="1600" cy="260" r="34" fill="#F3EBD2" opacity="${r3(1 - 0.6 * luz)}"/>`;
    s += `<line x1="1490" y1="160" x2="1490" y2="580" ${stk(6)}/><line x1="1280" y1="370" x2="1700" y2="370" ${stk(6)}/>`;
    s += `<path d="M 1270 150 L 1250 600 L 1320 600 Z M 1710 150 L 1730 600 L 1660 600 Z" fill="#5A3A3A" ${stk(5)}/>`;
    // o sofá (escuro)
    s += `<rect x="360" y="560" width="900" height="200" rx="40" fill="#34485A" ${stk(7)}/><rect x="320" y="660" width="980" height="180" rx="36" fill="#3E5468" ${stk(7)}/>` +
      `<rect x="300" y="600" width="120" height="250" rx="40" fill="#34485A" ${stk(7)}/><rect x="1200" y="600" width="120" height="250" rx="40" fill="#34485A" ${stk(7)}/>`;
    // o facho de luz quente
    if (luz > 0.01) {
      s += `<defs><linearGradient id="nd13Raio" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2A0" stop-opacity="0.75"/><stop offset="1" stop-color="#FFC970" stop-opacity="0"/></linearGradient></defs>`;
      s += `<path d="M 1280 170 L 1700 580 L 1240 1250 L 560 1250 Z" fill="url(#nd13Raio)" opacity="${r3(luz)}" style="mix-blend-mode:screen"/>`;
      s += brilho(1490, 370, 520, 0.5 * luz, 'jzGlowW') + brilho(860, 900, 520, 0.35 * luz, 'jzGlowW');
    }
    return s;
  }
  // a pessoa sentada no chão, encostada no sofá, abraçando os joelhos. Cabeça em y ~ 940 + 140·s - 398·s.
  const PS = { x: 840, y: 940, s: 0.95 };
  const PCAB = PS.y + (140 - 398) * PS.s;
  function pessoa(t, face, o = {}) {
    return sentado({ x: PS.x, y: PS.y, s: PS.s, c: HOJE, t, k: 1, bob: Math.sin(t * 1.4) * 2, tilt: o.tilt ?? 6, lean: o.lean ?? 4, face,
      armL: o.armL || { to: [-58, -250], hand: 'mitt', front: true }, armR: o.armR || { to: [62, -250], hand: 'mitt', front: true } }).tudo;
  }
  const tristeP = (t, o = {}) => ({ blink: piscar(t, 0.9), look: [0.1, 0.8], brow: [[-0.55, 0.35], [-0.55, 0.35]], lid: 0.35, curve: -0.35, mw: 22, ...o });
  // o celular apagado no chão, ao lado
  const celChao = (op = 1) => OP(op, celular(1080, 930, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#20242C"/>`, 80));
  function scSozinha(t) {
    const t0 = at(112);
    let s = salaNoite(t) + celChao() + pessoa(t, tristeP(t));
    s += tinta('#3A4A70', 0.25);
    const z = lerp(1.0, 1.14, E.inOut(prog(t, t0, T.se3)));
    return quadro(olhar(s, lerp(1000, 900, prog(t, t0, T.se3)), 560, z), { vig: 1.5 });
  }
  function scNinguem(t) {
    const t0 = T.se3;
    let s = salaNoite(t) + celChao() + pessoa(t, tristeP(t, { look: [lerp(0.1, -0.5, E.inOut(prog(t, t0 + 0.6, t0 + 1.2))), 0.6] }));
    s += tinta('#3A4A70', 0.25);
    const z = lerp(1.9, 2.05, prog(t, t0, T.ela));
    return quadro(olhar(s, PS.x + 10, PCAB + 90 / z + 40, z), { vig: 1.5 });
  }
  // Hagar na mesma posição, no deserto escuro, sem a luz ainda: a câmera se afasta e ela fica pequena
  function scDeserto(t) {
    const t0 = T.ela;
    let s = noiteLuz(t, { acesa: 0 }) + tinta('#2A3050', 0.3);
    s += hagarSentada(t, HG.x, HG.y, HG.s, { blink: piscar(t, 1.3), look: [0.1, 0.8], brow: [[-0.55, 0.35], [-0.55, 0.35]], lid: 0.35, curve: -0.35, mw: 22 }, { tilt: 6, lean: 4, armL: { to: [-58, -240], hand: 'mitt', front: true }, armR: { to: [62, -240], hand: 'mitt', front: true } });
    const p = E.inOut(prog(t, t0, T.e112));
    return quadro(olhar(s, lerp(HG.x + 20, 1000, p), lerp(700, 600, p), lerp(1.7, 1.05, p)), { vig: 1.6 });
  }
  // a luz quente entra pela janela e a pessoa levanta a cabeça para ela
  function scLuzJanela(t) {
    const t0 = T.e112, luz = E.inOut(prog(t, T.e112 + 0.1, T.deus112 + 0.2)), ergue = E.inOut(prog(t, T.deus112 - 0.2, T.via112 + 0.4));
    let s = salaNoite(t, luz) + celChao();
    s += pessoa(t, { blink: piscar(t, 0.9), look: L2([0.1, 0.8], [0.8, -0.6], ergue), brow: [[lerp(-0.55, -0.3, ergue), lerp(0.35, 0.6, ergue)], [lerp(-0.55, -0.3, ergue), lerp(0.35, 0.6, ergue)]], lid: lerp(0.35, 0, ergue), curve: lerp(-0.35, 0.1, ergue), mw: 22, wide: 0.15 * ergue },
      { tilt: lerp(6, -6, ergue), lean: lerp(4, -2, ergue) });
    s += tinta('#3A4A70', 0.25 * (1 - luz));
    const z = kf(t, [[t0, 1.75], [T.deus112, 1.35, E.inOut], [at(113), 1.25]]);
    return quadro(olhar(s, lerp(PS.x + 20, PS.x + 240, E.inOut(prog(t, t0, T.deus112))), lerp(PCAB + 90, PCAB + 60, prog(t, t0, at(113))), z), { vig: 1.3 });
  }

  // ------------------------------------------------------------------ 113. manda pra alguém / o app
  // Na luz quente, a pessoa sorri de leve e pega o celular do chão.
  const celMao = (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`, -8);
  function scPega(t) {
    const t0 = at(113), pega = E.inOut(prog(t, t0 + 0.3, t0 + 1.0)), olha = E.inOut(prog(t, t0 + 0.9, t0 + 1.3));
    let s = salaNoite(t, 1);
    if (pega < 0.5) s += celChao();
    s += pessoa(t, { blink: piscar(t, 0.4), look: L2([0.8, -0.6], [0.35, 0.75], Math.max(olha, 1 - E.inOut(prog(t, t0, t0 + 0.3)) * 0)), brow: [[-0.25, 0.4], [-0.25, 0.4]], curve: 0.4, mw: 22, lid: 0.1 },
      { tilt: -2, lean: 2, armR: { to: pega < 0.5 ? L2([62, -250], [190, -130], pega * 2) : L2([190, -130], [80, -190], pega * 2 - 1), hand: 'mitt', front: true, prop: pega >= 0.5 ? celMao : null } });
    const z = lerp(1.3, 1.5, E.inOut(prog(t, t0, T.manda)));
    return quadro(olhar(s, lerp(PS.x + 140, PS.x + 60, prog(t, t0, T.manda)), PCAB + 120, z), { vig: 1.2 });
  }
  // O celular de perto, nas duas mãos (como no bloco 7): primeiro a conversa com alguém (a mensagem com o vídeo é
  // enviada e aparecem os três pontinhos da resposta), depois a tela passa para o app do PregaAI.
  const AZ = C.b500, CINZA = '#ECE8E0', TINTA = C.ink;
  function maoCelular(t, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE.skin}" ${stk(6)}/>`).join('');
    return g;
  }
  function pontinhos(t, x, y, lado) {
    const cor = lado === 'eu' ? '#DCEBFA' : CINZA, pt = lado === 'eu' ? AZ : '#9A948A';
    return `<rect x="${x}" y="${y}" width="34" height="18" rx="9" fill="${cor}"/>` + [0, 1, 2].map((i) => `<circle cx="${x + 9 + i * 8}" cy="${f1(y + 9 - 2.5 * Math.max(0, Math.sin(t * 9 - i * 0.9)))}" r="2.6" fill="${pt}"/>`).join('');
  }
  function bolhaApp(y, linhas, lado, p) {
    if (p <= 0) return '';
    const fs = 8.6, w = Math.min(100, 14 + Math.max(...linhas.map((l) => l.length)) * fs * 0.53), h = 10 + linhas.length * (fs + 3), x = lado === 'eu' ? 58 - w : -58, k = EZ.over(clamp(p));
    let g = `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="${f1(h)}" rx="8" fill="${lado === 'eu' ? AZ : CINZA}"/>`;
    linhas.forEach((l, i) => { g += `<text x="${f1(x + 7)}" y="${f1(y + 4 + fs + i * (fs + 3))}" font-family="Geist" font-weight="600" font-size="${fs}" fill="${lado === 'eu' ? '#FFFFFF' : TINTA}">${l}</text>`; });
    const ox = lado === 'eu' ? x + w : x, oy = y + h;
    return `<g opacity="${r3(Math.min(1, p * 3))}" transform="translate(${f1(ox)} ${f1(oy + (1 - k) * 8)}) scale(${r3(0.6 + 0.4 * k)}) translate(${f1(-ox)} ${f1(-oy)})">${g}</g>`;
  }
  // a conversa com alguém: o cabeçalho com o contato (um círculo e duas linhas, sem nome), o vídeo enviado (a miniatura
  // do deserto à noite com a luz, e o sinal de play), a frase e os três pontinhos de quem vai responder
  const TC = { envia: pw(113, 'someone') - 0.1, frase: pw(113, 'been'), resp: pw(113, 'invisible') - 0.1 };
  function telaConversa(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<circle cx="-46" cy="-110" r="9" fill="#C9A06A"/><circle cx="-46" cy="-113" r="3.5" fill="#F8F6F1"/><path d="M -52 -104 q 6 -6 12 0" fill="#F8F6F1"/>`;
    g += `<rect x="-32" y="-116" width="40" height="5" rx="2.5" fill="#3A3A44"/><rect x="-32" y="-107" width="24" height="4" rx="2" fill="#B9B2A6"/>`;
    g += `<line x1="-64" y1="-96" x2="64" y2="-96" stroke="#E2DDD4" stroke-width="1.5"/>`;
    // o vídeo enviado
    const pv = prog(t, TC.envia, TC.envia + 0.35);
    if (pv > 0) {
      const k = EZ.over(clamp(pv)), x = 2, y = -84, w = 56, h = 76;
      let v = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${AZ}"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="5" fill="#1C2238"/>`;
      v += `<circle cx="${x + w / 2 + 6}" cy="${y + h - 24}" r="12" fill="#FFE2A0" opacity="0.55"/><circle cx="${x + w / 2 + 6}" cy="${y + h - 24}" r="4.5" fill="#FFF6D6"/>`;
      v += `<path d="M ${x + 3} ${y + h - 15} Q ${x + w / 2} ${y + h - 22} ${x + w - 3} ${y + h - 14} L ${x + w - 3} ${y + h - 8} Q ${x + w - 3} ${y + h - 3} ${x + w - 8} ${y + h - 3} L ${x + 8} ${y + h - 3} Q ${x + 3} ${y + h - 3} ${x + 3} ${y + h - 8} Z" fill="#3A2E3A"/>`;
      v += `<circle cx="${x + w / 2}" cy="${y + 28}" r="11" fill="#FFFFFF" opacity="0.9"/><path d="M ${x + w / 2 - 3.5} ${y + 22} L ${x + w / 2 + 6} ${y + 28} L ${x + w / 2 - 3.5} ${y + 34} Z" fill="${AZ}"/>`;
      const ox = x + w, oy = y + h;
      g += `<g opacity="${r3(Math.min(1, pv * 3))}" transform="translate(${ox} ${f1(oy + (1 - k) * 8)}) scale(${r3(0.6 + 0.4 * k)}) translate(${-ox} ${-oy})">${v}</g>`;
    }
    if (t > TC.frase - 0.5 && t < TC.frase) g += pontinhos(t, 24, -2, 'eu');
    g += bolhaApp(-2, ['Thought of you.'], 'eu', prog(t, TC.frase, TC.frase + 0.35));
    const ck = prog(t, TC.frase + 0.4, TC.frase + 0.6);
    if (ck > 0) g += `<path d="M 40 24 l 3 3 l 6 -7 M 46 24 l 3 3 l 6 -7" stroke="${AZ}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="${r3(ck)}"/>`;
    if (t > TC.resp) g += pontinhos(t, -58, 34, 'app');
    return g;
  }
  // a tela do app (a mesma do bloco 7): o peixe e o nome; a pergunta do app, a resposta e o plano montando
  const TA = { app: T.quer, eu: T.dia + 0.1, plano: T.plano };
  function telaApp(t) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    g += `<svg x="-54" y="-120" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(AZ, C.paper)}</svg><svg x="-16" y="-117" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(TINTA)}</svg>`;
    g += `<line x1="-64" y1="-98" x2="64" y2="-98" stroke="#E2DDD4" stroke-width="1.5"/>`;
    if (t > TA.app - 0.6 && t < TA.app) g += pontinhos(t, -58, -90, 'app');
    g += bolhaApp(-90, ['How much time do', 'you have each day?'], 'app', prog(t, TA.app, TA.app + 0.35));
    if (t > TA.eu - 0.6 && t < TA.eu) g += pontinhos(t, 24, -58, 'eu');
    g += bolhaApp(-58, ['15 minutes.'], 'eu', prog(t, TA.eu, TA.eu + 0.35));
    const tp = prog(t, TA.plano, TA.plano + 0.4);
    if (tp > 0) {
      g += `<g opacity="${r3(E.out(tp))}"><text x="-56" y="-24" font-family="Geist" font-weight="800" font-size="12" fill="${TINTA}">Your plan</text></g>`;
      for (let i = 0; i < 4; i++) {
        const k = E.out(prog(t, TA.plano + 0.25 + i * 0.3, TA.plano + 0.55 + i * 0.3)), y = -14 + i * 33, ok = prog(t, TA.plano + 0.75 + i * 0.3, TA.plano + 0.9 + i * 0.3);
        if (k <= 0) continue;
        g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="27" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
          `<circle cx="-41" cy="${y + 13.5}" r="8" fill="${ok > 0.5 ? AZ : '#FFFFFF'}" stroke="${AZ}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -45 ${y + 13.5} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
          `<text x="-27" y="${y + 12}" font-family="Geist" font-weight="700" font-size="8" fill="${AZ}">Day ${i + 1}</text><rect x="-27" y="${y + 16}" width="${44 + (i % 3) * 12}" height="4.5" rx="2.2" fill="#B9B2A6"/></g>`;
      }
    }
    return g;
  }
  // a troca de tela: a conversa desliza para a esquerda e o app entra pela direita (recortado na tela)
  function telaTroca(t) {
    const p = E.inOut(prog(t, T.e113 - 0.05, T.e113 + 0.35));
    if (p <= 0) return telaConversa(t);
    if (p >= 1) return telaApp(t);
    const id = 'nd13Tl' + (UID++);
    return `<clipPath id="${id}"><rect x="-64" y="-128" width="128" height="256" rx="10"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${f1(-128 * p)} 0)">${telaConversa(t)}</g><g transform="translate(${f1(128 * (1 - p))} 0)">${telaApp(t)}</g></g>`;
  }
  const fundoQuente = () => rect(-600, -500, 3120, 2100, '#3A2E2A') + brilho(1500, 200, 1100, 0.45, 'jzGlowW') + brilho(960, 520, 900, 0.25, 'jzGlowW');
  function scCelular(t) {
    const t0 = T.manda, bate = Math.max(0, 1 - Math.abs(t - T.plano - 0.1) / 0.25), troca = Math.sin(PI * prog(t, T.e113 - 0.1, T.e113 + 0.4));
    const s = fundoQuente() + maoCelular(t, telaTroca(t));
    const z = kf(t, [[t0, 1.08], [T.e113, 1.0], [T.plano, 1.05], [A1, 1.09]]) + 0.025 * bate - 0.02 * troca;
    return quadro(olhar(s, 960, 480, z), { vig: 1.1 });
  }

  // ------------------------------------------------------------------ sons
  const som = [
    [A0, 'whoosh2', 0.35], [A0 + 0.1, 'vento_a', 0.3, at(110) - A0],
    [at(110), 'sino_grave', 0.3], [T.nao, 'projetor', 0.3, at(111) - T.nao], [T.nao + 0.1, 'fogo', 0.25, T.nem - T.nao], [T.nem, 'passos_terra', 0.2, at(111) - T.nem],
    [at(111), 'vento_a', 0.25, T.el - at(111)], [T.via, 'agua', 0.2, T.el - T.via],
    [T.el + 0.3, 'carimbo', 0.45],
    [at(112), 'grilos', 0.25, T.ela - at(112)], [T.ela, 'vento_a', 0.3, T.e112 - T.ela],
    [T.e112, 'grilos', 0.2, at(113) - T.e112], [T.e112 + 0.1, 'ceu_abre', 0.45], [T.deus112, 'sino_grave', 0.25],
    [at(113), 'brisa', 0.2, T.manda - at(113)], [at(113) + 0.6, 'pano', 0.2],
    [TC.envia, 'whoosh2', 0.25], [TC.frase, 'toque', 0.3], [TC.resp, 'notificacao', 0.35],
    [T.e113, 'whoosh2', 0.25], [TA.app, 'toque', 0.3], [TA.eu, 'toque', 0.3], [TA.plano, 'notificacao', 0.35],
    ...[0, 1, 2, 3].map((i) => [TA.plano + 0.8 + i * 0.3, 'toque', 0.2]),
  ];

  return { som, cenas: [
    { a: A0, b: at(110), f: scVolta, ref: [[A0, 'Genesis 16:13']], cut: true, dark: true },
    { a: at(110), b: T.nao, f: scPergunta, ref: null, cut: true, dark: true },
    { a: T.nao, b: T.nem, f: scSarcaMem, ref: [[T.nao, 'Exodus 3:2']], cut: true, dark: true },
    { a: T.nem, b: at(111), f: scMonteMem, ref: [[T.nem, 'Genesis 22:6']], cut: true, dark: true },
    { a: at(111), b: T.el, f: scHagar, ref: [[at(111), 'Genesis 16:13']], cut: true, dark: true },
    { a: T.el, b: at(112), f: (t) => nomeCard(t, T.el, 7, { heb: pw(111, 'el'), trad: T.o2 - 0.15, dur: 0.9 }), ref: null, cut: true, dark: true },
    { a: at(112), b: T.se3, f: scSozinha, ref: null, cut: true, dark: true },
    { a: T.se3, b: T.ela, f: scNinguem, ref: null, cut: true, dark: true },
    { a: T.ela, b: T.e112, f: scDeserto, ref: null, cut: true, dark: true },
    { a: T.e112, b: at(113), f: scLuzJanela, ref: null, cut: true, dark: true },
    { a: at(113), b: T.manda, f: scPega, ref: null, cut: true, dark: true },
    { a: T.manda, b: A1, f: scCelular, ref: null, cut: true, dark: true },
  ] };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas, ...BLOCO_10.cenas, ...BLOCO_11.cenas, ...BLOCO_12.cenas, ...BLOCO_13.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
// (função, como o tempos_som.cjs espera)
const SOM = () => [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som, ...BLOCO_10.som, ...BLOCO_11.som, ...BLOCO_12.som, ...BLOCO_13.som];
