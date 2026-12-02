// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/me-afastei-de-deus/montar.cjs`.
// ====================================================================== comum.js
// Peças comuns do longo "Me afastei de Deus" (16:9, 1920×1080), carregadas antes dos blocos de cenas pelo montar.cjs.
// Copiado do comum.js da jezabel-historia (o padrão aprovado em 28/11/2026) e adaptado:
//   1. limites de cada bloco e atalhos de fala
//   2. personagens: o pai, o filho mais novo (rico, em trapos, de festa), o irmão mais velho, os servos, Jesus,
//      os religiosos, os publicanos e "pecadores", o homem da ovelha, a mulher da moeda e a pessoa de hoje
//   3. cenários (os da Jezabel continuam aqui; os novos vêm no fim: a propriedade do pai, a região distante e o
//      chiqueiro, a estrada, a igreja de hoje, a casa da mulher, o pasto das ovelhas)
//   4. objetos (pergaminho, jarro, pão, taça, bolsa de moedas, lamparina...) e os novos: porco, ovelha, moeda,
//      vassoura, candeia, anel, sandálias, celular
//   5. figurante leve (figP) e multidão
//   6. o selo dos capítulos (aqui, "1ª frase" ...) e a película da memória
// O boneco, o cavalo, o carro, os cães e os efeitos de cenário estão no boneco-lib.js da raiz.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda fica em y 920 a ~990: rosto e mão que importam ficam acima
// de y 880. Sem banner do app durante o vídeo (CTA_CICLO = false).
// Os cenários desenham de x -500 a 2420 e y -400 a 1480, para a câmera (cam) poder afastar e tremer.

// ---------------------------------------------------------------------- 1. limites e fala
// Início de cada bloco de cenas (montar.cjs): bloco k vai de LIMITES[k - 1] a LIMITES[k].
// 1 gancho (0-5) · 2 a 1ª frase, vergonha (6-19) · 3 a 2ª, longe demais, com a ovelha (20-31) · 4 a 3ª, me corrigir (32-46)
// 5 a pausa rápida do app (47-50) · 6 a 4ª, o pessoal da igreja e o irmão mais velho (51-65) · 7 a 5ª, a salvação, com a moeda (66-80)
// 8 a festa (81-85) · 9 o pedido de compartilhar (86-88)
const LIMITES = [0, at(6), at(20), at(32), at(47), at(51), at(66), at(81), at(86), AUDIO_END + 0.2];
// abertura da boca de quem fala a frase i (ou um trecho dela), medida na narração
const bocaDe = (t, i) => falar(t, seg(i), fim(i));
const falaEntre = (t, a, b) => falar(t, a, b);
// palavra exata com folga para o gesto chegar junto. Lê o início de cada palavra direto do SEGS (5º item), e não do
// wordTime do lib.js, porque o CHUNKS que ele usa só nasce no index.html depois do scenes.js: assim o wt também
// funciona na hora em que o bloco carrega (na lista som, numa constante). Sai 0,04 s depois do wordTime (que adianta a palavra).
function wt(i, w, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(w);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo) return ts[k] + d;
  return s[0] + d;
}
const PI = Math.PI;

// ---------------------------------------------------------------------- 2. personagens
// O pai: mais velho, cabelo e barba brancos, manto vinho com faixa clara (a mesma figura do começo ao fim).
const PAI = { skin: '#C08A5C', hair: '#E8E2D6', hairType: 'short', beard: true, beardLen: 30, robe: '#7A3B3B', sash: '#E8D9B0', trim: '#E8D9B0', shoe: '#5A3A22', browCol: '#B8B2A8' };
// O filho mais novo, nas três fases: quando pede a herança (roupa boa, azul, faixa dourada), nos porcos (trapos
// cinza-marrom, sem faixa, descalço) e na festa (a melhor roupa, branca e dourada, anel e sandálias; Lucas 15:22).
const FILHO = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#2F5E8E', sash: '#E4B750', trim: '#E4B750', shoe: '#4A3222' };
const FILHO_TRAPO = { ...FILHO, robe: '#7E7062', sash: null, trim: null, shoe: '#C9A27E' };
const FILHO_FESTA = { ...FILHO, robe: '#F3EAD3', sash: '#E4B750', trim: '#E4B750', shoe: '#8A5A33' };
// O irmão mais velho: barba curta, roupa de trabalho no campo, verde-oliva.
const IRMAO = { skin: '#C68B59', hair: '#2F2622', hairType: 'cloth', cloth: '#D8C3A0', band: '#6E5A3A', beard: true, beardLen: 10, robe: '#5E6B3C', sash: '#8A6A3A', shoe: '#4A3222' };
// Jesus: túnica clara e manto vermelho-terra; no quadro geral, de perfil ou de longe (critério das capas).
const JESUS = { skin: '#B97A4A', hair: '#2F2622', hairType: 'wild', beard: true, beardLen: 16, robe: '#EFE6D6', cloak: '#A8483A', sash: '#C9A45A', shoe: '#5A3A22' };
// os religiosos (fariseus e mestres da lei, Lucas 15:2): mantos escuros, franja e faixa na cabeça
const RELIGIOSO = (i) => ({ skin: PELE[(i + 3) % 6], hair: ['#E8E2D6', '#3A2A22', '#9C958C'][i % 3], hairType: 'cloth', cloth: ['#EDE4D2', '#DCCFB6'][i % 2], band: ['#3F4A6B', '#5B3F7A'][i % 2], beard: true, beardLen: 18 + (i % 3) * 8, robe: ['#3F4A6B', '#5B3F7A', '#4E4660'][i % 3], sash: '#C9A45A', trim: '#C9A45A', shoe: '#2A1D16' });
// publicanos e "pecadores" que chegavam perto pra ouvir (Lucas 15:1): roupas variadas
const PECADOR = (i) => ({ skin: PELE[(i + 1) % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22'][i % 3], hairType: ['short', 'cloth', 'short'][i % 3], cloth: ['#C9B48E', '#E8DFD3'][i % 2], band: '#7B7471', beard: i % 2 === 0, beardLen: 8, robe: ['#8A6A4A', '#6E7A8A', '#9A5A4A', '#7A7A52'][i % 4], sash: ['#C9A45A', null, '#5A4A3A'][i % 3], shoe: '#4A3222' });
// o homem das cem ovelhas (Lucas 15:4) e a mulher das dez moedas (Lucas 15:8)
const PASTOR = { skin: '#A86B3C', hair: '#191919', hairType: 'cloth', cloth: '#E3D5B8', band: '#7E6A4A', beard: true, beardLen: 14, robe: '#9A8A6A', sash: '#6E5A3A', shoe: '#4A3222' };
const MULHER = { skin: '#C68B59', hair: '#2A1D16', hairType: 'jez', earrings: false, robe: '#8E5A3A', trim: '#E4B750', costume: 'rainha', shoe: '#5A3A22', gems: ['#E4B750', '#E4B750'] };
// A pessoa de hoje (a que se afastou): jaqueta azul por cima de camiseta, calça escura, tênis; sem traje de época.
// Aparece no gancho, na porta da igreja, na pausa do app e no fim. Se o boneco não tiver roupa moderna, o bloco
// desenha a jaqueta por cima (cenas de hoje são curtas).
const HOJE = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
// os de várias pessoas: passe um índice (cada um sai diferente, sempre igual para o mesmo índice)
const PELE = ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'];
const SERVO = (i) => ({ skin: PELE[i % 6], hair: '#2F2622', hairType: 'cloth', cloth: ['#E8DFD3', '#D8CBBB', '#EFE6DA'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], robe: ['#D9CEC0', '#C9BBAE', '#E3D9CC'][i % 3], sash: ['#9C8268', '#7B8A6A', '#A2653F'][i % 3], shoe: '#6B4A33' });
// profetas do Senhor (os cem escondidos): mantos simples, terra e cinza
const PROFETA = (i) => ({ skin: PELE[(i + 2) % 6], hair: ['#3A2A22', '#5A4636', '#2A1D16'][i % 3], hairType: i % 2 ? 'cloth' : 'short', cloth: ['#CDBFA6', '#B9AE9A'][i % 2], band: '#7E6A4A', beard: i % 3 !== 1, robe: ['#7E6A52', '#6A6458', '#8A7660', '#5E5A50'][i % 4], costume: 'profeta', shoe: '#4A3222' });
// profetas de Baal: vermelho e laranja, faixa dourada na cabeça
const BAALITA = (i) => ({ skin: PELE[(i + 1) % 6], hair: '#1E1612', hairType: 'cloth', cloth: ['#C2502E', '#B4472C', '#D2683A'][i % 3], band: '#E4B750', beard: i % 2 === 0, robe: ['#B4472C', '#9E3B26', '#C2502E', '#A8442A'][i % 4], sash: '#E4B750', shoe: '#5A2A1A' });
// autoridades e nobres de Jezreel (1 Reis 21:8): mais velhos, mantos escuros e franja
const ANCIAO = (i) => ({ skin: PELE[(i + 3) % 6], hair: ['#E8E2D6', '#C9C2B6', '#9C958C'][i % 3], hairType: 'cloth', cloth: ['#EDE4D2', '#DCCFB6'][i % 2], band: ['#5A4A6A', '#6A4A3A'][i % 2], beard: true, beardLen: 18 + (i % 3) * 8, robe: ['#4E4660', '#5E4A3E', '#4A5A5A'][i % 3], sash: '#B89A5A', shoe: '#3A2A22', browCol: '#8A847A' });
// os dois homens sem caráter (1 Reis 21:10): marrom-escuro e cinza sujo
const VADIO = (i) => ({ skin: ['#9A6A44', '#B88A5E'][i % 2], hair: ['#2A1D16', '#3A2A22'][i % 2], hairType: i ? 'short' : 'cloth', cloth: '#6A5A4A', band: '#3A3028', beard: i === 0, beardLen: 4, robe: ['#5A4A3E', '#4A4A48'][i % 2], sash: ['#3A3028', '#6A5038'][i % 2], shoe: '#2A2018' });
// soldados (de Jezabel, de Jeú, da batalha final)
const SOLDADO = (i) => ({ skin: PELE[(i + 4) % 6], hair: '#2A1D16', hairType: null, beard: i % 2 === 0, helmet: true, faceDy: 8, robe: ['#5E6B4C', '#6B5A44', '#4C5A6B'][i % 3], costume: 'guerreiro', sleeve: '#4E5A40', trim: '#C9A45A', shoe: '#4A3222' });
// povo de Israel
const POVO = (i) => ({ skin: PELE[(i + 5) % 6], hair: ['#2A1D16', '#5A4636', '#3A2A22', '#9C958C'][i % 4], hairType: ['cloth', 'short', 'cloth', 'short'][i % 4], cloth: ['#E8DFD3', '#C9B48E', '#D8C3A0'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], beard: i % 3 === 0, robe: ['#A88A6A', '#7E8A6A', '#8A6A5A', '#B8A07E', '#6A7A8A'][i % 5], sash: ['#7B5A3A', '#5A6A4A', '#8A4A3A'][i % 3], shoe: '#5A3A22' });

// ---------------------------------------------------------------------- 3. cenários
// céu: 'dia' | 'tarde' | 'sangue' | 'noite' | 'aurora'
function ceu(tipo, t = 0, o = {}) {
  if (tipo === 'aurora') {
    const id = 'jzAur' + (UID++);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3050"/><stop offset="0.55" stop-color="#C98A7A"/><stop offset="1" stop-color="#F6D3A0"/></linearGradient><rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
  }
  const id = { dia: 'jzSkyDay', tarde: 'jzSkyGold', sangue: 'jzSkyRed', noite: 'jzSkyNight' }[tipo] || 'jzSkyDay';
  let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#${id})"/>`;
  if (tipo === 'noite') {
    const r = rng(o.seed || 7);
    for (let i = 0; i < 110; i++) { const x = -400 + r() * 2720, y = -300 + r() * (o.yMax || 700), k = 0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + i); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2 + r() * 2.2)}" fill="#F3EEDC" opacity="${r3(0.35 + 0.55 * k * r())}"/>`; }
    if (o.lua !== false) { const lx = o.luaX ?? 1560, ly = o.luaY ?? 150; s += `<circle cx="${lx}" cy="${ly}" r="190" fill="url(#jzGlowW)" opacity="0.35"/><circle cx="${lx}" cy="${ly}" r="54" fill="#F3EBD2"/><circle cx="${lx + 22}" cy="${ly - 12}" r="48" fill="#22223A"/>`; }
  }
  if (tipo === 'dia' && o.nuvens !== false) s += cloud(((200 + t * 12) % 2700) - 400, 150, 1.1) + cloud(((1300 + t * 8) % 2700) - 400, 90, 0.8) + cloud(((2100 + t * 10) % 2700) - 400, 230, 0.6);
  if (tipo === 'tarde' && o.sol !== false) { const sx = o.solX ?? 1500, sy = o.solY ?? 330; s += `<circle cx="${sx}" cy="${sy}" r="360" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="${sx}" cy="${sy}" r="70" fill="#FFF6D6"/>`; }
  if (tipo === 'sangue' && o.sol !== false) { const sx = o.solX ?? 1400, sy = o.solY ?? 560; s += `<circle cx="${sx}" cy="${sy}" r="420" fill="url(#jzGlow)" opacity="0.5"/><circle cx="${sx}" cy="${sy}" r="90" fill="#FFE2A0"/>`; }
  return s;
}

// Salão do trono do palácio de Jezreel, de frente. Chão a partir de y 700; o trono no centro (x 960), com o
// assento em y ~800 e o encosto até y ~300. Quem "senta" fica de pé na frente do trono, em y ~880.
// o: noite (paredes mais escuras e lamparinas acesas), trono (false tira o trono), cor (parede), janelas ('tarde' | 'noite' | 'dia')
function salaoW(t, o = {}) {
  const parede = o.cor || (o.noite ? '#5A2830' : '#7C3A3C'), pd = shade(parede, 0.78), ceuJ = o.janelas || (o.noite ? 'noite' : 'tarde');
  let s = rect(-500, -400, 2920, 1900, parede);
  for (let r = 0; r < 7; r++) for (let c = 0; c < 17; c++) { const x = c * 170 - (r % 2) * 85 - 300, y = 40 + r * 100; s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="${shade(parede, 1.12)}" opacity="0.7"/>`; }
  s += rect(-500, -400, 2920, 420, pd) + rect(-500, 4, 2920, 26, 'url(#jzGold)', stk(4.5));
  // janelas em arco, com o céu de fora e a luz que entra
  const fundoJ = ceuJ === 'noite' ? '#22223A' : ceuJ === 'dia' ? '#BFE0F8' : 'url(#jzSkyGold)';
  [300, 1620].forEach((jx, k) => {
    s += `<path d="M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z" fill="${fundoJ}" ${stk(8)}/>`;
    if (ceuJ === 'noite') s += `<circle cx="${jx + (k ? -40 : 40)}" cy="300" r="26" fill="#F3EBD2" opacity="${k ? 0 : 1}"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${jx - 80 + i * 50}" cy="${200 + (i % 2) * 60}" r="2.5" fill="#F3EEDC"/>`).join('');
    else s += `<circle cx="${jx}" cy="330" r="34" fill="#FFF3C4" opacity="0.85"/>`;
    s += `<rect x="${jx - 144}" y="632" width="288" height="30" rx="8" fill="#B9894A" ${stk(6)}/>`;
    if (ceuJ !== 'noite') s += `<path d="M ${jx - 116} 290 L ${jx + 116} 290 L ${jx + 360 * (k ? -1 : 1) + 200} 1480 L ${jx + 360 * (k ? -1 : 1) - 380} 1480 Z" fill="url(#jzBeam)" opacity="0.45"/>`;
  });
  // colunas
  [-60, 620, 1300, 1980].forEach((x) => {
    s += `<rect x="${x - 58}" y="30" width="116" height="700" fill="#C9A77E" ${stk(7)}/><rect x="${x + 14}" y="33.5" width="40.5" height="693" fill="#000" opacity="0.14"/>` +
      `<rect x="${x - 80}" y="26" width="160" height="44" rx="10" fill="#B9894A" ${stk(6)}/><rect x="${x - 80}" y="690" width="160" height="46" rx="10" fill="#B9894A" ${stk(6)}/>` +
      [-28, 0, 28].map((d) => `<line x1="${x + d}" y1="72" x2="${x + d}" y2="686" stroke="#A98A62" stroke-width="5"/>`).join('');
  });
  // piso em perspectiva
  s += rect(-500, 730, 2920, 760, 'url(#jzPiso)') + `<line x1="-500" y1="730" x2="2420" y2="730" ${stk(7)}/>`;
  for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 170}" y1="730" x2="${960 + i * 520}" y2="1480" stroke="#22141A" stroke-width="4" opacity="0.55"/>`;
  [790, 870, 990, 1160, 1400].forEach((y) => { s += `<line x1="-500" y1="${y}" x2="2420" y2="${y}" stroke="#22141A" stroke-width="4" opacity="0.55"/>`; });
  // tapete do estrado até a câmera
  s += `<path d="M 800 820 L 1120 820 L 1400 1480 L 520 1480 Z" fill="#8E2F45" ${stk(6)}/><path d="M 830 820 L 860 820 L 640 1480 L 580 1480 Z M 1060 820 L 1090 820 L 1340 1480 L 1280 1480 Z" fill="#E4B750" opacity="0.85"/>`;
  if (o.trono !== false) {
    s += `<path d="M 640 830 L 1280 830 L 1250 760 L 670 760 Z" fill="#8A6642" ${stk(7)}/><rect x="620" y="826" width="680" height="34" rx="8" fill="#6B4A33" ${stk(7)}/>`;
    s += `<path d="M 760 770 L 760 330 C 760 230 1160 230 1160 330 L 1160 770 Z" fill="url(#jzGold)" ${stk(8)}/><path d="M 800 770 L 800 350 C 800 276 1120 276 1120 350 L 1120 770 Z" fill="#8E2F45" ${stk(6)}/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s += `<circle cx="${880 + c * 80}" cy="${380 + r * 95}" r="7" fill="#6B2434"/>`;
    s += `<circle cx="960" cy="250" r="30" fill="url(#jzGold)" ${stk(6)}/><circle cx="960" cy="250" r="12" fill="#2383E2" ${stk(4)}/>`;
    s += `<rect x="726" y="600" width="64" height="170" rx="14" fill="url(#jzGold)" ${stk(7)}/><rect x="1130" y="600" width="64" height="170" rx="14" fill="url(#jzGold)" ${stk(7)}/><circle cx="758" cy="600" r="34" fill="url(#jzGold)" ${stk(7)}/><circle cx="1162" cy="600" r="34" fill="url(#jzGold)" ${stk(7)}/>`;
  }
  // lamparinas de pé dos dois lados do estrado
  s += lampPe(470, 860, 1, t, !o.noite && !o.lampAcesa) + lampPe(1450, 860, 1, t + 1, !o.noite && !o.lampAcesa);
  if (o.noite) s += `<rect x="-500" y="-400" width="2920" height="1900" fill="#0E0A18" opacity="0.28"/>`;
  return s;
}
// lamparina num pé alto de bronze (base em x, y). apagada: só o pé.
function lampPe(x, y, s, t, apagada = false) {
  let g = `<path d="M -50 0 L 50 0 L 20 -30 L -20 -30 Z" fill="url(#jzBronze)" ${stk(5)}/><rect x="-9" y="-300" width="18" height="272" fill="url(#jzBronze)" ${stk(4.5)}/><path d="M -46 -300 Q 0 -270 46 -300 Z" fill="url(#jzBronze)" ${stk(4.5)}/>`;
  let glow = '';
  if (!apagada) {
    const fl = 1 + Math.sin(t * 17) * 0.08 + Math.sin(t * 7.3) * 0.06;
    glow = `<circle cx="${x}" cy="${f1(y - 330 * s)}" r="${f1(230 * s * fl)}" fill="url(#jzGlow)" opacity="0.7"/>`;
    g += `<path d="M 0 -304 C -18 ${f1(-336 * fl)} 6 ${f1(-366 * fl)} 2 ${f1(-392 * fl)} C 20 ${f1(-360 * fl)} 18 -330 0 -304 Z" fill="#FFB43C" ${stk(4)}/><path d="M 1 -310 C -6 -328 3 -340 2 -352 C 10 -338 9 -322 1 -310 Z" fill="#FFF0B3"/>`;
  }
  return glow + G(x, y, s, g);
}

// Quarto do rei: parede, janela, cama com dossel. Devolve { fundo, frente }: o boneco deitado vai entre os dois.
// A cama ocupa x 520 a 1400; o colchão fica em y ~690. o: noite, bandeja (a comida recusada, 0 a 1 empurrada)
function quartoW(t, o = {}) {
  const parede = o.noite ? '#4A3040' : '#7E5A5E';
  let f = rect(-500, -400, 2920, 1900, parede) + rect(-500, -400, 2920, 260, shade(parede, 0.8)) + rect(-500, -144, 2920, 22, 'url(#jzGold)', stk(4));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) f += `<circle cx="${c * 190 - 300 + (r % 2) * 95}" cy="${20 + r * 120}" r="9" fill="${shade(parede, 1.15)}"/>`;
  f += `<path d="M 1580 760 L 1580 300 A 140 140 0 0 1 1860 300 L 1860 760 Z" fill="${o.noite ? '#22223A' : 'url(#jzSkyGold)'}" ${stk(8)}/><rect x="1556" y="752" width="328" height="28" rx="8" fill="#B9894A" ${stk(6)}/>`;
  f += cortina(1530, 180, 130, 600, t, '#8E2F45') + cortina(1780, 180, 130, 600, t + 2, '#8E2F45', -1);
  f += rect(-500, 780, 2920, 700, '#5A3A30') + `<line x1="-500" y1="780" x2="2420" y2="780" ${stk(7)}/>`;
  for (let i = -6; i <= 8; i++) f += `<line x1="${960 + i * 200}" y1="780" x2="${960 + i * 520}" y2="1480" stroke="#3A241E" stroke-width="4" opacity="0.6"/>`;
  // dossel e cabeceira
  f += `<rect x="500" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><rect x="1380" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><path d="M 470 40 L 1450 40 L 1450 120 Q 960 190 470 120 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 470 120 Q 960 190 1450 120" fill="none" stroke="#E4B750" stroke-width="10"/>`;
  f += `<path d="M 540 700 L 540 360 Q 560 320 600 320 L 760 320 Q 800 320 800 360 L 800 700 Z" fill="#8A6642" ${stk(7)}/><circle cx="670" cy="420" r="34" fill="url(#jzGold)" ${stk(5)}/>`;
  // colchão e travesseiro (atrás de quem deita)
  f += `<rect x="560" y="640" width="840" height="80" rx="30" fill="#EDE4D2" ${stk(6)}/><path d="M 600 610 Q 590 560 650 556 L 770 556 Q 820 560 810 612 Q 760 640 700 636 Q 630 640 600 610 Z" fill="#F6F1E4" ${stk(6)}/>`;
  // na frente: o cobertor e o pé da cama
  let fr = `<path d="M 820 652 L 1400 652 L 1410 760 L 830 760 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 840 690 L 1396 690" stroke="#E4B750" stroke-width="9"/>`;
  fr += `<rect x="520" y="720" width="900" height="70" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="540" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/><rect x="1360" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/>`;
  // a mesinha com a bandeja de comida
  if (o.bandeja != null) {
    const bx = 1520 + o.bandeja * 60, by = 860;
    fr += `<rect x="1460" y="790" width="240" height="24" rx="6" fill="#8A6642" ${stk(6)}/><rect x="1480" y="814" width="22" height="120" fill="#6B4A33" ${stk(5)}/><rect x="1658" y="814" width="22" height="120" fill="#6B4A33" ${stk(5)}/>`;
    fr += G(bx, by - 74, 1, `<ellipse cx="0" cy="0" rx="90" ry="18" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(-34, -10, 0.8) + `<circle cx="20" cy="-14" r="14" fill="#6B4A7A" ${stk(3)}/><circle cx="36" cy="-10" r="12" fill="#6B4A7A" ${stk(3)}/><circle cx="28" cy="-26" r="12" fill="#6B4A7A" ${stk(3)}/>` + tacaSvg(60, 0, 0.7), o.bandeja * 8);
  }
  return { fundo: f, frente: fr };
}

// Vinha de Nabote, ao lado do palácio de Jezreel (1 Reis 21:1). O muro e a torre do palácio ficam à esquerda
// (até x ~560); as fileiras de parreiras em perspectiva vão do horizonte (y ~560) até a frente (y ~1060).
// O caminho de terra entre as fileiras passa em y ~880 (onde as pessoas andam).
// o: hora ('dia' | 'tarde' | 'aurora' | 'noite' | 'sangue'), seca (0 a 1: abandonada, sem uva), semPalacio, semCerca
function vinhaW(t, o = {}) {
  const hora = o.hora || 'dia', noite = hora === 'noite', seca = o.seca || 0;
  const folha = noite ? '#2E3A2A' : seca > 0.5 ? '#9A8A5A' : '#6E8A4A', folhaDk = shade(folha, 0.82), uva = noite ? '#3A2A44' : '#6B4A7A';
  const terra = noite ? '#3A3036' : hora === 'sangue' ? '#9A5A44' : '#D9BE90', terraDk = shade(terra, 0.86);
  let s = ceu(hora, t, o);
  s += hills(470, 60, 0.0026, 11, noite ? '#3A3446' : hora === 'sangue' ? '#7A3B33' : '#C8B48C', 0, -500, 2420);
  s += hills(530, 40, 0.004, 13, noite ? '#332E3C' : hora === 'sangue' ? '#6A3430' : '#B9A27A', t * 2, -500, 2420);
  s += rect(-500, 560, 2920, 920, terra) + `<path d="M -500 560 L 2420 560" stroke="${terraDk}" stroke-width="5"/>`;
  // o palácio à esquerda: muro alto, ameias, uma torre e o telhado do salão atrás
  if (!o.semPalacio) {
    const pal = noite ? MURO_N : MURO;
    s += rect(-500, 60, 820, 140, noite ? '#4A3E48' : '#D7C2A4', stk(6)) + `<path d="M -500 60 L 320 60 L 280 0 L -460 0 Z" fill="${noite ? '#3A2E36' : '#B8865A'}" ${stk(6)}/>`;
    s += muro(-500, 200, 560, 860, pal, 41, 74) + `<path d="M -500 200 L 560 200 L 560 860 L -500 860" fill="none" ${stk(7)}/>`;
    for (let i = 0; i < 7; i++) s += rect(-480 + i * 150, 150, 90, 56, pal.base, stk(6));
    s += muro(380, -60, 560, 860, pal, 43, 70) + `<rect x="380" y="-60" width="180" height="920" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(372 + i * 66, -104, 44, 50, pal.base, stk(5))).join('');
    s += `<path d="M 440 120 L 440 60 A 30 30 0 0 1 500 60 L 500 120 Z" fill="${noite ? '#FFC870' : '#3A2228'}" ${stk(5)}/>`;
    s += bandeira(470, -190, 56, t, '#8E2F45');
    s += `<rect x="560" y="200" width="20" height="660" fill="#000" opacity="0.12"/>`;
  }
  // mureta de pedra baixa que separa a vinha do palácio, e a cabana de vigia ao fundo
  if (!o.semCerca) s += `<path d="M 580 860 L 600 620 L 2420 620 L 2420 650 L 640 650 L 620 880 Z" fill="${noite ? '#5A4A52' : '#CDB38E'}" ${stk(5)}/>`;
  s += G(1700, 600, 0.7, `<path d="M -70 0 L -70 -110 L 70 -110 L 70 0 Z" fill="${noite ? '#5A4A52' : '#D9C4A2'}" ${stk(6)}/><path d="M -90 -106 L 0 -170 L 90 -106 Z" fill="${noite ? '#3A2E36' : '#A8784E'}" ${stk(6)}/><rect x="-18" y="-60" width="36" height="60" fill="#5A4636" ${stk(5)}/>`);
  // fileiras de parreiras: de trás para a frente
  const fil = [[640, 0.42], [700, 0.58], [790, 0.8], [960, 1.12], [1130, 1.5]];
  fil.forEach(([y, k], fi) => {
    if (y === 960) { s += `<path d="M -500 ${880 + 30} Q 960 ${860} 2420 ${900}" fill="none" stroke="${terraDk}" stroke-width="${f1(70)}" opacity="0.35"/>`; }
    const passo = 150 * k, x0 = fi % 2 ? -480 : -400;
    // arame
    s += `<path d="M ${x0} ${f1(y - 96 * k)} L 2420 ${f1(y - 96 * k)}" stroke="#5A4630" stroke-width="${f1(3 * k)}" opacity="0.7"/>`;
    for (let x = x0, j = 0; x < 2460; x += passo, j++) {
      if (!o.semPalacio && x < 600 && y < 900) continue;
      const r = rng(fi * 100 + j), bal = Math.sin(t * 1.4 + j * 0.7 + fi) * 2 * k;
      s += `<line x1="${f1(x)}" y1="${y}" x2="${f1(x)}" y2="${f1(y - 104 * k)}" stroke="${noite ? '#2A2018' : '#5A4630'}" stroke-width="${f1(9 * k)}" stroke-linecap="round"/>`;
      const nf = seca > 0.7 ? 1 : 3;
      for (let q = 0; q < nf; q++) { const fx = x + (q - 1) * 34 * k + bal, fy = y - (96 + (q % 2) * 18) * k; s += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1((30 - seca * 10) * k)}" fill="${q % 2 ? folha : folhaDk}" ${stk(3.5 * k)}/>`; }
      if (seca < 0.4 && r() < 0.8) { const ux = x + (r() - 0.5) * 50 * k + bal, uy = y - 66 * k; s += [[0, 0], [-9, -10], [9, -10], [-5, -20], [5, -20], [0, 10]].map(([a, b]) => `<circle cx="${f1(ux + a * k)}" cy="${f1(uy - b * k)}" r="${f1(8.5 * k)}" fill="${uva}"/>`).join(''); }
      if (seca > 0.3) s += `<path d="M ${f1(x - 30 * k)} ${y} q ${f1(10 * k)} ${f1(-40 * k)} ${f1(-4 * k)} ${f1(-70 * k)} M ${f1(x + 20 * k)} ${y} q ${f1(-6 * k)} ${f1(-30 * k)} ${f1(10 * k)} ${f1(-54 * k)}" stroke="#8A7A4A" stroke-width="${f1(4 * k)}" fill="none" opacity="${r3(seca)}"/>`;
    }
  });
  if (noite) s += `<rect x="-500" y="-400" width="2920" height="1900" fill="#0E0E24" opacity="0.32"/>`;
  return s;
}

// Jezreel ao longe, no alto do morro, com a torre da sentinela (2 Reis 9:17). x, y = pé do morro no centro.
// o: wall, shade, hill, ol, janela (a janela dela acesa, 0 a 1)
function jezreel(x, y, s, t, o = {}) {
  const w = o.wall || '#EFE3D0', sh = o.shade || '#D6C4A8', ol = o.ol || OL;
  let g = `<path d="M -330 20 C -220 -60 220 -60 330 20 Z" fill="${o.hill || '#C79A6E'}" ${stk(5, ol)}/>`;
  [[-200, 120, 110], [-96, 170, 96], [0, 210, 120], [116, 150, 100]].forEach(([hx, hh, hw]) => { g += rect(hx, -hh - 40, hw, hh, w, stk(5, ol)) + rect(hx + hw * 0.64, -hh - 37.5, hw * 0.36 - 2.5, hh - 2.5, sh) + rect(hx + hw * 0.2, -hh - 12, 16, 22, '#7B7471', `rx="4"`); });
  g += rect(-270, -140, 540, 100, w, stk(5, ol)) + rect(120, -137.5, 147.5, 95, sh);
  for (let i = 0; i < 12; i++) g += rect(-270 + i * 46, -164, 26, 26, i > 8 ? sh : w, stk(5, ol));
  g += rect(200, -330, 74, 290, w, stk(5, ol)) + rect(246, -327.5, 25.5, 285, sh) + [0, 1, 2].map((i) => rect(196 + i * 30, -352, 20, 24, w, stk(4, ol))).join('');
  g += `<path d="M -46 -40 L -46 -92 C -46 -128 46 -128 46 -92 L 46 -40 Z" fill="#5A4636" ${stk(5, ol)}/>`;
  if (o.janela) g += `<rect x="16" y="-232" width="24" height="30" rx="4" fill="#FFC870" opacity="${r3(o.janela)}"/><circle cx="28" cy="-217" r="40" fill="url(#jzGlow)" opacity="${r3(0.6 * o.janela)}"/>`;
  g += bandeira(-150, -250, 60, t, '#8E2F45') + bandeira(60, -290, 60, t + 1, '#8E2F45');
  return G(x, y, s, g);
}

// Campo junto ao muro de Jezreel (2 Reis 9:35-37): o muro escuro atrás (até y 700), o terreno de terra na
// frente, com mato ralo e pedras. o: hora ('noite' | 'aurora' | 'dia'), portao (x de um portão no muro, ou null)
function campoMuro(t, o = {}) {
  const hora = o.hora || 'noite', noite = hora === 'noite', pal = noite ? MURO_N : MURO;
  let s = ceu(hora, t, { luaX: 1640, luaY: 120, ...o });
  s += muro(-500, 250, 2420, 720, pal, 61, 76) + `<path d="M -500 250 L 2420 250" ${stk(7)}/>`;
  for (let i = 0; i < 20; i++) s += rect(-480 + i * 150, 196, 92, 58, pal.base, stk(6));
  if (o.portao != null) s += `<path d="M ${o.portao - 110} 720 L ${o.portao - 110} 470 C ${o.portao - 110} 380 ${o.portao + 110} 380 ${o.portao + 110} 470 L ${o.portao + 110} 720 Z" fill="${noite ? '#140E14' : '#3A2A22'}" ${stk(7)}/>`;
  s += `<rect x="-500" y="660" width="2920" height="60" fill="#000" opacity="0.12"/>`;
  s += rect(-500, 720, 2920, 760, noite ? '#2E2830' : hora === 'aurora' ? '#9A7E70' : '#CDB38E') + `<line x1="-500" y1="720" x2="2420" y2="720" ${stk(6)}/>`;
  const r = rng(o.seed || 23);
  for (let i = 0; i < 40; i++) { const x = -400 + r() * 2720, y = 740 + r() * 700, k = 0.5 + (y - 720) / 700; s += r() < 0.5 ? `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-22 * k)} ${f1(-6 * k)} ${f1(-38 * k)} M ${f1(x + 8 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-18 * k)} ${f1(12 * k)} ${f1(-30 * k)}" stroke="${noite ? '#4A4A3A' : '#8A8A5A'}" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 * k)}" ry="${f1(8 * k)}" fill="${noite ? '#3E3640' : '#B8A07E'}" ${stk(2.5 * k)}/>`; }
  if (noite) s += `<ellipse cx="1500" cy="900" rx="900" ry="260" fill="#9FB3E6" opacity="0.12"/>`;
  return s;
}

// Palácio por fora, visto do pátio (2 Reis 9:30-31): muro alto com a janela dela no alto (centro em JANW)
// e o portão embaixo. dentro: svg do que se vê pela janela (recortado no vão). o: noite
const JANW = { x: 1180, w: 300, topo: 40, base: 430, portao: 560, chao: 960 };
const arcoW = (x, w, topo, base) => `M ${x - w / 2} ${base} L ${x - w / 2} ${topo + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${topo + w / 2} L ${x + w / 2} ${base} Z`;
function palacioFora(t, dentro = '', o = {}) {
  const pal = o.noite ? MURO_N : MURO;
  let s = ceu(o.noite ? 'noite' : 'tarde', t, { solX: 300, solY: 200 });
  s += muro(-500, -300, 2420, JANW.chao, pal, 77);
  for (let i = 0; i < 16; i++) s += rect(-460 + i * 180, -370, 100, 74, pal.base, stk(7));
  s += `<rect x="-500" y="-304" width="2920" height="34" fill="${shade(pal.base, 0.86)}" ${stk(7)}/><rect x="-500" y="-270" width="2920" height="140" fill="#000" opacity="0.07"/>`;
  const d = arcoW(JANW.x, JANW.w, JANW.topo, JANW.base), id = 'jfw' + (UID++);
  s += `<path d="${arcoW(JANW.x, JANW.w + 50, JANW.topo - 26, JANW.base)}" fill="${shade(pal.base, 0.88)}" ${stk(7)}/>`;
  s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${o.noite ? '#0E0A10' : '#3A2228'}"/><g clip-path="url(#${id})">${dentro}</g><path d="${d}" fill="none" ${stk(8)}/>`;
  // o portão
  const p = JANW.portao;
  s += `<path d="M ${p - 170} ${JANW.chao} L ${p - 170} 640 C ${p - 170} 500 ${p + 170} 500 ${p + 170} 640 L ${p + 170} ${JANW.chao} Z" fill="${shade(pal.base, 0.8)}" ${stk(7)}/>`;
  s += `<path d="M ${p - 130} ${JANW.chao} L ${p - 130} 660 C ${p - 130} 550 ${p + 130} 550 ${p + 130} 660 L ${p + 130} ${JANW.chao} Z" fill="${o.noite ? '#120C10' : '#4A3428'}" ${stk(6)}/>`;
  s += rect(-500, JANW.chao, 2920, 600, o.noite ? '#2A2228' : '#DCC8A8') + `<line x1="-500" y1="${JANW.chao}" x2="2420" y2="${JANW.chao}" ${stk(7)}/>`;
  return s;
}
// parapeito da janela de fora, com o pano pendurado (vai por cima de quem está na janela)
function parapeitoW(o = {}) {
  const pal = o.noite ? MURO_N : MURO, x0 = JANW.x - JANW.w / 2 - 40, w = JANW.w + 80, b = JANW.base;
  return `<path d="M ${x0 + 44} ${b + 24} L ${x0 + w - 44} ${b + 24} L ${x0 + w - 44} ${b + 230} L ${JANW.x} ${b + 282} L ${x0 + 44} ${b + 230} Z" fill="${o.noite ? '#4A1C2A' : '#8E2F45'}" ${stk(6)}/><path d="M ${x0 + 44} ${b + 212} L ${JANW.x} ${b + 264} L ${x0 + w - 44} ${b + 212}" fill="none" stroke="${o.noite ? '#8A6A2E' : '#E4B750'}" stroke-width="10"/>` +
    `<rect x="${x0}" y="${b - 6}" width="${w}" height="36" rx="10" fill="${shade(pal.base, 0.82)}" ${stk(6)}/>`;
}

// ---------------------------------------------------------------------- 4. objetos
// pergaminho: aberto (0 fechado/enrolado a 1 aberto), com linhas de escrita e, se selo, a marca de cera embaixo
function pergaminho(x, y, s, o = {}) {
  const a = o.aberto ?? 1, w = 120 + 200 * a, h = o.h || 300, rot = o.rot || 0;
  let g = '';
  if (a > 0.05) {
    g += `<rect x="${f1(-w / 2)}" y="${f1(-h / 2)}" width="${f1(w)}" height="${h}" fill="#EBDCB8" ${stk(5)}/>`;
    const nl = Math.floor((h - 70) / 26);
    for (let i = 0; i < nl; i++) { const lw = (w - 60) * (i === nl - 1 ? 0.5 : 0.8 + 0.2 * Math.sin(i * 3.1)); if (lw > 10 && (o.escrito ?? 1) > i / nl) g += `<path d="M ${f1(-w / 2 + 30)} ${f1(-h / 2 + 40 + i * 26)} l ${f1(lw)} 0" stroke="#6A5A44" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 7 22 6 9 6" opacity="0.8"/>`; }
    if (o.selo) g += seloCera(0, h / 2 - 34, 0.45, { n: 0 });
  }
  [-1, 1].forEach((sd) => { const cx = sd * (w / 2 + 6); g += `<rect x="${f1(cx - 16)}" y="${f1(-h / 2 - 16)}" width="32" height="${h + 32}" rx="14" fill="#D9C79E" ${stk(5)}/><rect x="${f1(cx - 10)}" y="${f1(-h / 2 - 28)}" width="20" height="14" rx="5" fill="#8A6642" ${stk(4)}/><rect x="${f1(cx - 10)}" y="${f1(h / 2 + 14)}" width="20" height="14" rx="5" fill="#8A6642" ${stk(4)}/>`; });
  return G(x, y, s, g, rot);
}
// anel de selo do rei (sinete), visto de lado
function anelSelo(x, y, s, rot = 0) {
  return G(x, y, s, `<circle cx="0" cy="0" r="30" fill="none" stroke="${OL}" stroke-width="22"/><circle cx="0" cy="0" r="30" fill="none" stroke="url(#jzGold)" stroke-width="12"/><rect x="-26" y="-62" width="52" height="34" rx="8" fill="url(#jzGold)" ${stk(5)}/><circle cx="0" cy="-45" r="9" fill="#BB515E" ${stk(3)}/>`, rot);
}
// marca de cera vermelha com o emblema do rei (um leão estilizado) ou o número do capítulo (n de 1 a 4)
function seloCera(x, y, s, o = {}) {
  let g = `<path d="M -92 6 C -100 -60 -50 -98 6 -96 C 70 -94 104 -50 96 8 C 92 66 46 100 -6 96 C -64 94 -86 56 -92 6 Z" fill="#9E2A2E" ${stk(6)}/>`;
  g += `<circle cx="0" cy="0" r="68" fill="#B8343A" stroke="#7E1E22" stroke-width="5"/><circle cx="0" cy="0" r="56" fill="none" stroke="#7E1E22" stroke-width="3" stroke-dasharray="4 7"/>`;
  g += `<path d="M -40 -70 Q -30 -86 -14 -80" stroke="#E8787A" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.7"/>`;
  const n = o.n || 0;
  if (n) {
    const I = (cx) => `<rect x="${cx - 7}" y="-34" width="14" height="68" rx="3" fill="#6E1A1E"/><rect x="${cx - 13}" y="-38" width="26" height="9" rx="3" fill="#6E1A1E"/><rect x="${cx - 13}" y="29" width="26" height="9" rx="3" fill="#6E1A1E"/>`;
    const V = (cx) => `<path d="M ${cx - 24} -36 L ${cx - 12} -36 L ${cx} 14 L ${cx + 12} -36 L ${cx + 24} -36 L ${cx + 6} 36 L ${cx - 6} 36 Z" fill="#6E1A1E"/>`;
    g += n === 1 ? I(0) : n === 2 ? I(-14) + I(14) : n === 3 ? I(-26) + I(0) + I(26) : I(-22) + V(14);
  } else {
    // leão de perfil, simples
    g += `<path d="M -30 22 C -34 -4 -20 -22 2 -22 C 20 -36 40 -24 36 -6 C 46 4 40 20 28 22 L 24 34 L 14 34 L 14 24 L -12 24 L -14 34 L -24 34 Z" fill="#6E1A1E"/><circle cx="22" cy="-14" r="16" fill="none" stroke="#6E1A1E" stroke-width="6"/><path d="M -30 10 Q -46 0 -40 -16" stroke="#6E1A1E" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }
  return G(x, y, s, g, o.rot || 0);
}
function jarroSvg(x, y, s, rot = 0) {
  return G(x, y, s, `<path d="M -34 0 Q -50 -60 -26 -96 L -18 -120 L 18 -120 L 26 -96 Q 50 -60 34 0 Z" fill="#B8643E" ${stk(5)}/><path d="M -34 0 Q -50 -60 -26 -96 L -18 -120 L 18 -120 L 26 -96 Q 50 -60 34 0 Z" fill="url(#jzShBody)"/><path d="M -40 -60 L 40 -60" stroke="#8A4A2E" stroke-width="5"/><path d="M 26 -100 Q 60 -96 46 -56" fill="none" ${stk(9)}/><path d="M 26 -100 Q 60 -96 46 -56" fill="none" stroke="#B8643E" stroke-width="4"/>`, rot);
}
function paoSvg(x, y, s) {
  return G(x, y, s, `<ellipse cx="0" cy="0" rx="46" ry="22" fill="#D9A55A" ${stk(5)}/><path d="M -26 -10 q 8 -8 16 0 M -4 -12 q 8 -8 16 0 M 18 -10 q 8 -8 16 0" stroke="#A8743A" stroke-width="4" fill="none" stroke-linecap="round"/>`);
}
function tacaSvg(x, y, s) {
  return G(x, y, s, `<path d="M -30 -80 L 30 -80 Q 30 -36 0 -30 Q -30 -36 -30 -80 Z" fill="url(#jzGold)" ${stk(5)}/><rect x="-5" y="-32" width="10" height="26" fill="url(#jzGold)" ${stk(3.5)}/><ellipse cx="0" cy="-4" rx="22" ry="7" fill="url(#jzGold)" ${stk(4)}/><ellipse cx="0" cy="-78" rx="26" ry="6" fill="#7A1E2E"/>`);
}
function bolsaMoedas(x, y, s, t = 0, abre = 0) {
  let g = `<path d="M -50 0 C -70 -50 -44 -90 -18 -96 L 18 -96 C 44 -90 70 -50 50 0 Q 0 16 -50 0 Z" fill="#8A5A33" ${stk(5)}/><path d="M -20 -96 Q 0 -86 20 -96" stroke="#E4B750" stroke-width="7" fill="none"/>`;
  for (let i = 0; i < 4 * abre; i++) g += `<ellipse cx="${-30 + i * 20}" cy="${-104 - Math.abs(Math.sin(t * 6 + i)) * 10}" rx="13" ry="6" fill="url(#jzGold)" ${stk(3)}/>`;
  return G(x, y, s, g);
}

// ---------------------------------------------------------------------- 5. figurante e multidão
// Figurante leve: para multidão de fundo (dezenas ou centenas na tela). Pés em (x, y); ~260 px de altura em s = 1.
// o: bracos (0 a 1, levantados), olhar (-1 a 1), bob, flip, sil (cor de silhueta), boca (0 a 1)
function figP(x, y, s, c, t = 0, o = {}) {
  const b = o.bracos || 0, bob = o.bob || 0, sil = o.sil, lk = (o.olhar || 0) * 6;
  const robe = sil || c.robe, skin = sil || c.skin, hc = sil || c.hair || '#2A1D16', cl = sil || c.cloth || hc;
  let g = '';
  const braco = (sd) => { const ang = sd * (30 + b * 120) * (PI / 180); const hx = sd * 52 + Math.sin(ang) * 70 * sd * 0, ex = sd * 54 + sd * Math.sin((20 + b * 130) * PI / 180) * 70, ey = -178 - Math.cos((20 + b * 130) * PI / 180) * 70; return `<line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><line x1="${sd * 46}" y1="-170" x2="${f1(ex)}" y2="${f1(ey)}" stroke="${shade(robe, 0.85)}" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(ex)}" cy="${f1(ey)}" r="13" fill="${skin}" ${stk(4)}/>`; };
  g += `<path d="M -50 -186 Q -50 -200 -30 -200 L 30 -200 Q 50 -200 50 -186 L 64 -12 Q 64 0 52 0 L -52 0 Q -64 0 -64 -12 Z" fill="${robe}" ${stk(5)}/>`;
  if (!sil && c.sash) g += `<rect x="-60" y="-110" width="120" height="16" fill="${c.sash}" ${stk(3)}/>`;
  g += braco(-1) + braco(1);
  const hy = -238;
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 4} C -56 ${hy + 30} -58 ${hy + 50} -52 ${hy + 64} L 52 ${hy + 64} C 58 ${hy + 50} 56 ${hy + 30} 50 ${hy - 4} Z" fill="${cl}" ${stk(4)}/>`;
  if (c.helmet) g += '';
  g += `<circle cx="0" cy="${hy}" r="46" fill="${skin}" ${stk(5)}/>`;
  if (!sil) {
    g += `<circle cx="${f1(-16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/><circle cx="${f1(16 + lk)}" cy="${hy - 2}" r="5" fill="${C.d1}"/>`;
    if (c.beard) g += `<path d="M -44 ${hy + 4} C -46 ${hy + 46} -20 ${hy + 64} 0 ${hy + 66} C 20 ${hy + 64} 46 ${hy + 46} 44 ${hy + 4} C 30 ${hy + 30} 16 ${hy + 32} 0 ${hy + 32} C -16 ${hy + 32} -30 ${hy + 30} -44 ${hy + 4} Z" fill="${hc}" ${stk(3.5)}/>`;
    if (o.boca > 0.1) g += `<ellipse cx="${f1(lk * 0.4)}" cy="${hy + (c.beard ? 26 : 22)}" rx="9" ry="${f1(4 + 9 * o.boca)}" fill="#4A1A20" ${stk(3)}/>`;
    else if (!c.beard) g += `<path d="M ${-10 + lk * 0.4} ${hy + 20} q 10 5 20 0" stroke="${C.d1}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  if (c.hairType === 'cloth') g += `<path d="M -50 ${hy - 6} C -52 ${hy - 50} -26 ${hy - 56} 0 ${hy - 56} C 26 ${hy - 56} 52 ${hy - 50} 50 ${hy - 6} C 30 ${hy - 22} -30 ${hy - 22} -50 ${hy - 6} Z" fill="${cl}" ${stk(4)}/>` + (sil ? '' : `<path d="M -48 ${hy - 16} C -30 ${hy - 30} 30 ${hy - 30} 48 ${hy - 16}" stroke="${c.band || '#7B7471'}" stroke-width="7" fill="none"/>`);
  else if (c.helmet) g += `<path d="M -52 ${hy - 6} C -54 ${hy - 60} 54 ${hy - 60} 52 ${hy - 6} Z" fill="${sil || '#B88A4A'}" ${stk(4)}/>`;
  else g += `<path d="M -48 ${hy - 4} C -50 ${hy - 50} 50 ${hy - 50} 48 ${hy - 4} C 36 ${hy - 26} -36 ${hy - 26} -48 ${hy - 4} Z" fill="${hc}" ${stk(4)}/>`;
  return `<g transform="translate(${f1(x)} ${f1(y + bob)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s)})">${g}</g>`;
}
// Multidão em fileiras, do fundo para a frente. o: x0, x1, y0 (fileira do fundo), y1 (da frente), fileiras, n (por
// fileira), s0, s1 (escala no fundo e na frente), c (i) => personagem, seed, bracos (0 a 1 ou função (i, t)),
// pula (amplitude), olhar, sil (cor de silhueta para as fileiras do fundo)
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

// ---------------------------------------------------------------------- 6. selo dos capítulos e memória
// "Primeira cena", "Segunda cena"...: a mão com o anel do rei carimba a cera num pergaminho e, quando o anel
// sobe, aparece o número do capítulo em algarismo romano (n de 1 a 4). O selo é o fio da história: é com ele
// que Jezabel escreve as cartas. t0: início da cena; carimba em t0 + 0,35 s. Som: 'carimbo' em t0 + 0,35.
function selo(t, t0, n) {
  const T = t - t0, desce = E.in(prog(T, 0.1, 0.35)), sobe = E.out(prog(T, 0.75, 1.15)), bate = T > 0.35;
  const esp = bate ? EZ.over(prog(T, 0.35, 0.6)) : 0;
  const [tx, ty] = tremor(t, t0 + 0.35, 10, 0.35);
  let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#2A1C16"/>`;
  // a mesa e o pergaminho aberto
  s += `<rect x="-500" y="-400" width="2920" height="1900" fill="#5A3E2C"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M -500 ${i * 190 - 120} C 400 ${i * 190 - 160} 1400 ${i * 190 - 80} 2420 ${i * 190 - 130}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
  s += `<g transform="rotate(-3 960 540)"><rect x="440" y="120" width="1040" height="840" fill="#EADBB8" ${stk(7)}/>`;
  const r = rng(5);
  for (let i = 0; i < 9; i++) s += `<path d="M ${f1(520 + r() * 40)} ${f1(190 + i * 34)} l ${f1(340 + r() * 520)} 0" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.55"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M ${f1(520 + r() * 40)} ${f1(760 + i * 34)} l ${f1(240 + r() * 300)} 0" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.55"/>`;
  s += [[440, 120], [1480, 120], [440, 960], [1480, 960]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#8A6642" ${stk(4)}/>`).join('') + `</g>`;
  // a cera: pinga antes, espalha no impacto
  const cs = bate ? lerp(0.62, 1, esp) : 0.5;
  s += `<ellipse cx="972" cy="${560 + 132 * cs}" rx="${f1(200 * cs)}" ry="${f1(30 * cs)}" fill="#000" opacity="0.18"/>` + seloCera(960, 560, 1.9 * cs, { n: bate && sobe > 0.15 ? n : 0, rot: -3 });
  // a mão com o anel: desce, carimba, sobe
  const hy = lerp(-420, 330, desce) - sobe * 820, hx = 960 + sobe * 160;
  if (hy > -700) {
    s += `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(sobe * 14)})">`;
    s += `<path d="M -150 -900 L -120 -40 L 120 -40 L 150 -900 Z" fill="${JEZ.robe}" ${stk(7)}/><path d="M -126 -110 L 126 -110" stroke="#E4B750" stroke-width="16"/>`;
    s += `<path d="M -110 -50 C -130 60 -96 150 0 152 C 96 150 130 60 110 -50 Z" fill="${JEZ.skin}" ${stk(7)}/>`;
    s += [-60, -20, 20, 60].map((x) => `<path d="M ${x} 120 q 0 30 ${x > 0 ? 6 : -6} 50" stroke="${OL}" stroke-width="5" fill="none" opacity="0.4"/>`).join('');
    s += `<rect x="-62" y="140" width="124" height="70" rx="18" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="175" r="18" fill="#BB515E" ${stk(4)}/>`;
    s += `</g>`;
  }
  // o número aparece com um brilho
  if (bate && sobe > 0.15) { const k = 1 - prog(T, 0.8, 1.4); s += `<circle cx="960" cy="560" r="${f1(220 + 120 * (1 - k))}" fill="url(#jzGlowW)" opacity="${r3(0.5 * k)}"/>`; }
  const z = 1.0 + 0.05 * prog(T, 0, 1.6);
  return out(cam(s, 960, 560, z, tx, ty), { vig: 1.3 });
}

// Película da memória: sépia, grão, riscos, luz tremendo, moldura escura e um clarão no começo.
// inner: o svg da cena (coordenadas do quadro); t0: início da memória. Devolve { svg, html }.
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
// todas as cenas (dark), aplicados pelo montar.cjs a todos os blocos. Antes, legenda escura sobre parreira e céu claro
// e legenda clara sobre fundo claro ficavam difíceis de ler.
const PE_LEGENDA = `<defs><linearGradient id="jzPeLeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="0.55" stop-color="#000" stop-opacity="0.32"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect x="0" y="790" width="${W}" height="${H - 790}" fill="url(#jzPeLeg)"/>`;
function comLegenda(cenas) {
  // a tela final (end) não tem legenda nem a sombra dela
  return cenas.map((c) => (c.end ? c : { ...c, dark: true, f: (t) => { const r = c.f(t); return { svg: r.svg + PE_LEGENDA, html: r.html || '' }; } }));
}

// Cartão de espera (para bloco ainda sem cenas): fundo escuro com o número do bloco.
function aguarda(t, k) {
  return out(`<rect width="${W}" height="${H}" fill="#2A1C16"/>` + seloCera(960, 480, 1.4, { n: Math.min(4, k) }) + `<text x="960" y="760" text-anchor="middle" font-family="Geist" font-weight="800" font-size="54" fill="#EADBB8">bloco ${k}</text>`);
}

// Sons disponíveis para a lista som de cada bloco ([instante, 'nome', volume 0 a 1]). Os que estão em
// assets/sons/ já existem; os outros são gerados para este episódio (efeitos.tsv do episódio).
const SONS = ['abertura', 'agarra', 'baque', 'biga', 'bufo_a', 'chicote_a', 'corvos', 'grilos', 'lambida', 'pano', 'passos_b', 'passos_terra', 'pergaminho', 'pincel', 'potinho_a',
  'relincho', 'riser', 'rosnado', 'slam', 'sugada', 'tambor', 'tinido_a', 'tocha', 'trompa_a', 'trovao', 'vento_a', 'whoosh2',
  'carimbo', 'fogo_cai', 'fogo', 'multidao', 'clamor', 'pedras', 'flecha', 'arco', 'porta', 'corrida', 'moedas', 'gole', 'comer', 'taca', 'oleo', 'folhas', 'brisa', 'passaros',
  'coracao', 'brasas', 'agua', 'espada', 'escrita', 'pena', 'sino_grave', 'vidro', 'ceu_abre'];

// ---------------------------------------------------------------------- 7. peças de Lucas 15
// Copiadas do episódio lucas-15-perdidos (traço do lib.js: ink, C, opg, flame, sheep). O brilho virou brilhoEstrela,
// para não confundir com os brilhos locais dos blocos.
// Notas de música saindo da casa (a festa): sobem e somem.
function notas(x, y, t, op = 1, n = 5) {
  if (op <= 0) return '';
  let g = '';
  for (let i = 0; i < n; i++) {
    const p = (t * 0.35 + i / n) % 1, nx = x + Math.sin(p * 6 + i * 2) * 50 + (i - n / 2) * 34, ny = y - p * 330;
    const a = Math.sin(p * Math.PI) * op;
    if (a <= 0.02) continue;
    g += `<g opacity="${f1(a * 100) / 100}" transform="translate(${f1(nx)} ${f1(ny)}) scale(${1 + (i % 2) * 0.25})"><ellipse cx="0" cy="0" rx="14" ry="10" fill="${C.a300}" ${ink(3)} transform="rotate(-20)"/><line x1="12" y1="-4" x2="12" y2="-48" stroke="${C.a300}" stroke-width="6" stroke-linecap="round"/><path d="M 12 -48 q 20 6 18 24" stroke="${C.a300}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  }
  return g;
}

// Moeda (o.brilho põe a luz em volta).
function moeda(x, y, s = 1, brilhoOp = 0) {
  let g = '';
  if (brilhoOp > 0) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(80 * s)}" fill="url(#gAmber)" opacity="${f1(brilhoOp * 100) / 100}"/>`;
  g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(22 * s)}" fill="${C.a400}" ${ink(4)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(13 * s)}" fill="none" stroke="${C.a600}" stroke-width="${f1(3 * s)}"/>`;
  return g;
}

// Estrela de brilho (achou, anel, roupa nova).
function brilhoEstrela(x, y, s, op) {
  if (op <= 0) return '';
  const p = (dx, dy) => `${f1(x + dx * s)} ${f1(y + dy * s)}`;
  return opg(op, `<path d="M ${p(0, -40)} L ${p(9, -9)} L ${p(40, 0)} L ${p(9, 9)} L ${p(0, 40)} L ${p(-9, 9)} L ${p(-40, 0)} L ${p(-9, -9)} Z" fill="#FFFFFF" ${ink(3)}/>`);
}

// Porco de lado, com o pé em (x, base). Sempre de longe.
function porco(x, base, s, t = 0, look = 1) {
  const b = Math.sin(t * 3 + x * 0.01) * 3;
  return `<g transform="translate(${f1(x)} ${f1(base)}) scale(${f1(look * s * 100) / 100} ${s})">
    ${[-36, -16, 16, 36].map((lx) => `<rect x="${lx - 6}" y="-30" width="12" height="30" rx="5" fill="#D98E99" ${ink(3)}/>`).join('')}
    <ellipse cx="0" cy="-50" rx="62" ry="36" fill="${C.r300}" ${ink(4)}/>
    <circle cx="58" cy="${f1(-52 + b)}" r="26" fill="${C.r300}" ${ink(4)}/>
    <ellipse cx="82" cy="${f1(-46 + b)}" rx="10" ry="12" fill="#D98E99" ${ink(3)}/>
    <path d="M 46 ${f1(-74 + b)} l 8 -18 l 10 16 Z" fill="#D98E99" ${ink(3)}/>
    <path d="M -62 -56 q -16 -6 -10 -20" stroke="${C.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>`;
}

// Moedas voando da bolsa (gastou tudo), a partir de t0.
function moedasVoando(x, y, t, t0, n = 7) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const p = prog(t, t0 + i * 0.12, t0 + i * 0.12 + 0.9);
    if (p <= 0 || p >= 1) continue;
    const dx = (i % 2 ? 1 : -1) * (50 + i * 22);
    g += opg(1 - p * p, moeda(x + dx * p, y - Math.sin(p * Math.PI) * (150 + i * 10) + p * 120, 0.8));
  }
  return g;
}

// Vassoura com o cabo em (x, y), inclinada ang graus.
function vassoura(x, y, ang, s = 1) {
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${s})"><line x1="0" y1="0" x2="0" y2="200" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="200" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/><path d="M -32 252 L -12 196 L 12 196 L 32 252 Z" fill="${C.a400}" ${ink(4)}/></g>`;
}

// Candeia de barro sobre a mesa (Lucas 15:8). acesa (0..1) põe a chama e a luz.
function candeia(x, y, s, t, acesa) {
  let g = '';
  if (acesa > 0) g += `<circle cx="${f1(x + 40 * s)}" cy="${f1(y - 60 * s)}" r="${f1(420 * s)}" fill="url(#gAmber)" opacity="${f1(acesa * 0.9 * 100) / 100}"/>`;
  g += `<path d="M ${f1(x - 70 * s)} ${f1(y)} C ${f1(x - 74 * s)} ${f1(y - 40 * s)} ${f1(x + 46 * s)} ${f1(y - 44 * s)} ${f1(x + 72 * s)} ${f1(y - 24 * s)} L ${f1(x + 108 * s)} ${f1(y - 30 * s)} C ${f1(x + 116 * s)} ${f1(y - 20 * s)} ${f1(x + 108 * s)} ${f1(y - 8 * s)} ${f1(x + 70 * s)} ${f1(y - 2 * s)} C ${f1(x + 50 * s)} ${f1(y + 16 * s)} ${f1(x - 60 * s)} ${f1(y + 20 * s)} ${f1(x - 70 * s)} ${f1(y)} Z" fill="${C.p400}" ${ink(5)}/>`;
  g += `<ellipse cx="${f1(x - 8 * s)}" cy="${f1(y - 26 * s)}" rx="${f1(20 * s)}" ry="${f1(6 * s)}" fill="${C.p600}" ${ink(3)}/>`;
  if (acesa > 0) {
    const h = (56 + 6 * Math.sin(t * 9) + 4 * Math.sin(t * 17)) * s * acesa, fx = x + 104 * s, fy = y - 30 * s;
    g += flame(fx, fy, 16 * s, h, C.r400) + flame(fx, fy, 11 * s, h * 0.75, C.p300) + flame(fx, fy, 6 * s, h * 0.45, C.a300);
  }
  return g;
}

// Sandálias no chão, junto dos pés (Lucas 15:22).
function sandalias(x, y, s, op) {
  if (op <= 0) return '';
  return opg(op, [-1, 1].map((d) => `<ellipse cx="${f1(x + d * 15 * s)}" cy="${f1(y - 2 * s)}" rx="${f1(18 * s)}" ry="${f1(7 * s)}" fill="${C.wood}" ${ink(3)}/>`).join(''));
}

// Anel no dedo, com brilho.
function anel(x, y, s, op) {
  if (op <= 0) return '';
  return opg(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(9 * s)}" fill="none" stroke="${C.a300}" stroke-width="${f1(5 * s)}"/>`) + brilhoEstrela(x + 18 * s, y - 18 * s, 0.6 * s, op * 0.8);
}

// Celular na mão da pessoa de hoje (a pausa do app e o pedido de compartilhar). Centro em (x, y), s = 1: ~150 × 300.
// tela: svg desenhado dentro da tela (coordenadas de -64 a 64 em x e de -128 a 128 em y), ou nada (tela acesa vazia).
function celular(x, y, s, tela = '', rot = 0) {
  const g = `<rect x="-76" y="-148" width="152" height="296" rx="24" fill="#1E1E24" ${stk(6)}/>` +
    `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#F4F1EA"/>` + `<g>${tela}</g>` +
    `<rect x="-20" y="-140" width="40" height="7" rx="3.5" fill="#3A3A44"/>`;
  return G(x, y, s, g, rot);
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


// ====================================================================== linha do tempo
const scFim = (t) => endCard(t, AUDIO_END + 0.2, ['Lucas 15']);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas, ...BLOCO_8.cenas, ...BLOCO_9.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true }];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
const SOM = [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som, ...BLOCO_8.som, ...BLOCO_9.som];
