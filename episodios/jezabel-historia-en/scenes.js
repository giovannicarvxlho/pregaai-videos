// GERADO pelo montar.cjs a partir de cenas/: edite as peças em cenas/ e rode `node episodios/jezabel-historia-en/montar.cjs`.
// ====================================================================== comum.js
// Peças comuns do longo da Jezabel (16:9, 1920×1080), carregadas antes dos blocos de cenas pelo montar.cjs:
//   1. limites de cada bloco e atalhos de fala
//   2. personagens (as cores e fantasias valem para o vídeo inteiro)
//   3. cenários que voltam em várias partes: céu, salão do trono, quarto do rei, vinha de Nabote, Jezreel ao
//      longe, campo junto ao muro (noite), palácio por fora
//   4. objetos: pergaminho, anel do selo, marca de cera, jarro, pão, bolsa de moedas, taça, lamparina de pé
//   5. figurante leve (figP) e multidão, para os 100 escondidos, os 450 de Baal e o povo
//   6. o selo dos capítulos ("Primeira cena" ...) e a película da memória (flashback em sépia)
// O boneco, o cavalo, o carro, os cães e os efeitos de cenário estão no boneco-lib.js da raiz.
//
// Quadro: x de 0 a 1920, y de 0 a 1080. A legenda fica em y 920 a ~990: rosto e mão que importam ficam acima
// de y 880. O banner do app aparece no canto de cima à direita (x > 1400, y < 260) por ~4,5 s a cada 30 s.
// Os cenários desenham de x -500 a 2420 e y -400 a 1480, para a câmera (cam) poder afastar e tremer.

// ---------------------------------------------------------------------- 1. limites e fala
// Início de cada bloco de cenas (montar.cjs): bloco k vai de LIMITES[k - 1] a LIMITES[k].
const LIMITES = [0, at(10), at(25), at(41), at(59), at(77), at(93), AUDIO_END + 0.2];
// abertura da boca de quem fala a frase i (ou um trecho dela), medida na narração
const bocaDe = (t, i) => falar(t, seg(i), fim(i));
const falaEntre = (t, a, b) => falar(t, a, b);
// palavra exata com folga para o gesto chegar junto. Lê o início de cada palavra direto do SEGS (5º item), e não do
// wordTime do lib.js, porque o CHUNKS que ele usa só nasce no index.html depois do scenes.js: assim o wt também
// funciona na hora em que o bloco carrega (na lista som, numa constante). Sai 0,04 s depois do wordTime (que adianta a palavra).
function wt(i, w, d = 0) {
  const s = SEGS[i], ws = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean), ts = s[4];
  const [pal, nth] = w.split('#'), n = (x) => x.replace(/[^\p{L}]/gu, '').toLowerCase(), alvo = n(pal);
  let vez = Number(nth || 1);
  if (ts) for (let k = 0; k < ws.length && k < ts.length; k++) if (n(ws[k]) === alvo && --vez === 0) return ts[k] + d;
  console.error(`ERRO: palavra "${w}" não está na frase ${i}`);
  return s[0] + d;
}
const PI = Math.PI;

// ---------------------------------------------------------------------- 2. personagens
// Jezabel, Jeú, Elias e Acabe são os mesmos do jezabel-detalhe (aprovado em 28/11/2026).
const JEZ = { skin: '#C98E5E', hair: '#17151A', hairType: 'jez', earrings: true, robe: '#8E2F45', trim: '#E4B750', costume: 'rainha', shoe: '#6B2434', gems: ['#BB515E', '#2383E2'] };
const JEU = { skin: '#B37B50', hair: '#2A1D16', hairType: null, beard: true, helmet: true, faceDy: 10, robe: '#5E6B4C', costume: 'guerreiro', cloak: '#8C2F2F', bow: true, sleeve: '#4E5A40', trim: '#C9A45A', browW: 11, shoe: '#4A3222' };
const ELIAS = { skin: '#A86B3C', hair: '#4A3426', hairType: 'wild', beard: true, beardLen: 26, robe: '#8A6A4A', costume: 'profeta', shoe: '#4A3222' };
const ACABE = { skin: '#C68B59', hair: '#2F2622', hairType: 'short', beard: true, robe: '#4B3A6B', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#BB515E'], shoe: '#3A2A4A' };
// Acabe disfarçado de soldado na última batalha (1 Kings 22:30)
const ACABE_SOLDADO = { ...ACABE, crown: false, helmet: true, faceDy: 6, robe: '#6E6250', costume: 'guerreiro', sleeve: '#5E5444', trim: '#9A8A6A' };
// Jorão, filho de Acabe e Jezabel, rei por 12 anos (2 Kings 3:1): jovem, sem barba, azul-petróleo
const JORAO = { skin: '#C68B59', hair: '#2F2622', hairType: 'short', robe: '#2F5E6E', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#BB515E', '#E4B750'], shoe: '#24404A' };
// Etbaal, rei dos sidônios, pai de Jezabel (1 Kings 16:31): velho, barba branca, púrpura
const ETBAAL = { skin: '#C08A5C', hair: '#E8E2D6', hairType: 'short', beard: true, beardLen: 30, robe: '#5A2E6B', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#2383E2', '#2383E2'], shoe: '#3A2244' };
// Nabote: lavrador mais velho, cabelo e barba grisalhos, pano na cabeça, verde-oliva
const NABOTE = { skin: '#B07A4E', hair: '#9C958C', hairType: 'cloth', cloth: '#E3D5B8', band: '#7E6A4A', beard: true, beardLen: 12, robe: '#6E7A4A', sash: '#8A6A3A', shoe: '#5A3A22', browCol: '#7A746C' };
// Obadias, o administrador do palácio (1 Kings 18:3): azul, cinto dourado
const OBADIAS = { skin: '#C08A5C', hair: '#3A2A22', hairType: 'short', beard: true, robe: '#4F6A8A', sash: '#C9A45A', shoe: '#3A2A22' };
// o jovem profeta que unge Jeú (2 Kings 9:4)
const JOVEM = { skin: '#B98256', hair: '#3A2A22', hairType: 'short', robe: '#9A7A52', costume: 'profeta', shoe: '#4A3222' };
// mensageiro da rainha
const MENSAGEIRO = { skin: '#C99A6A', hair: '#2A1D16', hairType: 'cloth', cloth: '#8E2F45', band: '#E4B750', robe: '#B0715A', sash: '#8E2F45', shoe: '#5A3A22' };
// o anjo (1 Kings 19:5): veste branca, sem asas; a luz em volta vem da cena
const ANJO = { skin: '#E3BE92', hair: '#E8D29A', hairType: 'short', robe: '#F6F1E4', sash: '#E8D9A8', trim: '#E8D9A8', shoe: '#E8DFC8', blush: 0.12 };
// os de várias pessoas: passe um índice (cada um sai diferente, sempre igual para o mesmo índice)
const PELE = ['#A86B3C', '#E0AC69', '#8D5524', '#C68B59', '#B98256', '#D7A577'];
const SERVO = (i) => ({ skin: PELE[i % 6], hair: '#2F2622', hairType: 'cloth', cloth: ['#E8DFD3', '#D8CBBB', '#EFE6DA'][i % 3], band: ['#7B7471', '#9C8268', '#56654A'][i % 3], robe: ['#D9CEC0', '#C9BBAE', '#E3D9CC'][i % 3], sash: ['#9C8268', '#7B8A6A', '#A2653F'][i % 3], shoe: '#6B4A33' });
// profetas do Senhor (os cem escondidos): mantos simples, terra e cinza
const PROFETA = (i) => ({ skin: PELE[(i + 2) % 6], hair: ['#3A2A22', '#5A4636', '#2A1D16'][i % 3], hairType: i % 2 ? 'cloth' : 'short', cloth: ['#CDBFA6', '#B9AE9A'][i % 2], band: '#7E6A4A', beard: i % 3 !== 1, robe: ['#7E6A52', '#6A6458', '#8A7660', '#5E5A50'][i % 4], costume: 'profeta', shoe: '#4A3222' });
// profetas de Baal: vermelho e laranja, faixa dourada na cabeça
const BAALITA = (i) => ({ skin: PELE[(i + 1) % 6], hair: '#1E1612', hairType: 'cloth', cloth: ['#C2502E', '#B4472C', '#D2683A'][i % 3], band: '#E4B750', beard: i % 2 === 0, robe: ['#B4472C', '#9E3B26', '#C2502E', '#A8442A'][i % 4], sash: '#E4B750', shoe: '#5A2A1A' });
// autoridades e nobres de Jezreel (1 Kings 21:8): mais velhos, mantos escuros e franja
const ANCIAO = (i) => ({ skin: PELE[(i + 3) % 6], hair: ['#E8E2D6', '#C9C2B6', '#9C958C'][i % 3], hairType: 'cloth', cloth: ['#EDE4D2', '#DCCFB6'][i % 2], band: ['#5A4A6A', '#6A4A3A'][i % 2], beard: true, beardLen: 18 + (i % 3) * 8, robe: ['#4E4660', '#5E4A3E', '#4A5A5A'][i % 3], sash: '#B89A5A', shoe: '#3A2A22', browCol: '#8A847A' });
// os dois homens sem caráter (1 Kings 21:10): marrom-escuro e cinza sujo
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

// Vinha de Nabote, ao lado do palácio de Jezreel (1 Kings 21:1). O muro e a torre do palácio ficam à esquerda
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

// Jezreel ao longe, no alto do morro, com a torre da sentinela (2 Kings 9:17). x, y = pé do morro no centro.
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

// Campo junto ao muro de Jezreel (2 Kings 9:35-37): o muro escuro atrás (até y 700), o terreno de terra na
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

// Palácio por fora, visto do pátio (2 Kings 9:30-31): muro alto com a janela dela no alto (centro em JANW)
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

// Tela final copiada do pilatos-lavou-as-maos-en (selos da App Store e da Google Play em inglês).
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


// ====================================================================== bloco 1
// Bloco 1: o gancho e o problema (frases 0 a 9). De LIMITES[0] (0 s) a LIMITES[1] (at(10)).
// Planos: o enterro à noite (largo e contraplano dos rostos), o salão com Jeú à mesa, a memória de Elias na vinha
// com o tempo correndo, Elias debaixo da giesta, Nabote dizendo não, Jezabel no trono com os dias passando, o
// mercado (o poderoso que não paga), o close dela, Sidom, o casamento, o altar e a coluna de Baal e o cochicho no ouvido de Acabe.
// Texto do gancho no 1º quadro (regra de 2026-12-05), no molde do pilatos-lavou-as-maos-en: some no fim da frase 0.
function ganchoTxt(t, txt) {
  const sai = prog(t, fim(0) + 0.05, fim(0) + 0.35), op = 1 - sai;
  if (op <= 0) return '';
  const [l1, l2] = txt.split('|');
  const k = lerp(1.09, 1, EZ.over(prog(t, 0, 0.32))) * (1 + 0.05 * Math.sin(PI * prog(t, wt(0, 'hands', -0.04) - 0.05, wt(0, 'hands', -0.04) + 0.3)));
  const dy = -40 * E.in(sai), linha = (x, y, fs, fill, txt_) =>
    `<text x="${x}" y="${y + 12}" font-size="${fs}" fill="#000" opacity="0.55">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="none" stroke="#0B0B0B" stroke-width="${f1(fs * 0.2)}" stroke-linejoin="round">${txt_}</text>` +
    `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}">${txt_}</text>`;
  return `<defs><linearGradient id="jzOuroG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF07A"/><stop offset="0.55" stop-color="#FFC21A"/><stop offset="1" stop-color="#FF9F0A"/></linearGradient>` +
    `<linearGradient id="jzTopoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.62"/><stop offset="0.7" stop-color="#000" stop-opacity="0.3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>` +
    `<rect width="${W}" height="430" fill="url(#jzTopoG)" opacity="${r3(op)}"/>` +
    `<g opacity="${r3(op)}" transform="translate(960 ${f1(220 + dy)}) scale(${r3(k)}) translate(-960 -220)" font-family="Anton" text-anchor="middle" letter-spacing="2">` +
    `<g transform="rotate(-2.5 960 220)">${linha(960, 136, 86, '#FFFFFF', l1)}${linha(960, 326, 160, 'url(#jzOuroG)', l2)}</g></g>`;
}

const BLOCO_1 = (() => {
  // ---------------------------------------------------------------- peças deste bloco
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);                 // = wordTime do lib.js (que tira 0,04 s), já na carga do bloco
  // desfoque com a região presa à área visível (o do boneco-lib mede a caixa do cenário inteiro, ~3000 px, e fica pesado)
  const DESF = `<defs>${[3, 7, 16].map((d) => `<filter id="b1q${d}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="2240" height="1400"><feGaussianBlur stdDeviation="${d}"/></filter>`).join('')}</defs>`;
  // câmera que põe o ponto (wx, wy) do cenário no centro do quadro (o cam do lib.js fixa o ponto onde ele está)
  const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
  // ponto do quadro (wx, wy) -> coordenadas do boneco (para mirar a mão num lugar do cenário)
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = (wx - o.x) / o.s, dy = (wy - o.y) / o.s - (o.bob || 0); return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; };
  // tocha na mão (prop do braço): cabo, chama e o miolo claro; rot inclina a tocha em volta da mão
  const tocha = (t, rot = 0) => (x, y) => G(x, y, 1, `<line x1="0" y1="60" x2="0" y2="-110" ${stk(17)}/><line x1="0" y1="60" x2="0" y2="-110" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/><path d="M -20 -100 L 20 -100 L 14 -130 L -14 -130 Z" fill="#3A2618" ${stk(5)}/>` +
    `<path d="M 0 -126 C -30 -160 -4 -196 ${f1(Math.sin(t * 9) * 6)} ${f1(-236 + Math.sin(t * 15) * 10)} C 24 -186 32 -156 0 -126 Z" fill="#FFB43C" ${stk(5)}/><path d="M 0 -132 C -12 -152 0 -172 2 -190 C 12 -168 12 -150 0 -132 Z" fill="#FFF0B3"/>`, rot);
  // ponta da chama da tocha no quadro, a partir da mão
  const chamaDe = (o, hand, rot = 0) => { const a = ((o.lean || 0)) * PI / 180, r = rot * PI / 180, hx = hand[0] + Math.sin(r) * 170, hy = hand[1] - Math.cos(r) * 170 + (o.bob || 0); return [o.x + (hx * Math.cos(a) - hy * Math.sin(a)) * o.s, o.y + (hx * Math.sin(a) + hy * Math.cos(a)) * o.s]; };
  // escuridão em volta de uma luz (gradiente radial no espaço do quadro)
  function escuro(x, y, r, op = 0.55, cor = '#0F1030') {
    const id = 'b1e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="0.25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${op}"/></radialGradient><rect x="-1600" y="-1400" width="5200" height="4000" fill="url(#${id})"/>`;
  }
  // tufo de mato em silhueta (primeiro plano): folhas curvas e finas, mais um morrote embaixo
  function mato(x0, x1, base, h, seed, cor = '#120E16', t = 0) {
    const r = rng(seed);
    let s = `<path d="M ${x0 - 40} ${base + 40} Q ${f1((x0 + x1) / 2)} ${f1(base - h * 0.3)} ${x1 + 40} ${base + 40} Z" fill="${cor}"/>`;
    for (let x = x0; x < x1; x += 9 + r() * 16) {
      const hh = h * (0.35 + r() * 0.75), dir = r() < 0.5 ? -1 : 1, cv = dir * (20 + r() * 70) + Math.sin(t * 1.7 + x * 0.01) * 6, w = 5 + r() * 6, xb = x, yb = base + r() * 20;
      s += `<path d="M ${f1(xb - w)} ${f1(yb)} Q ${f1(xb - w * 0.4 + cv * 0.3)} ${f1(yb - hh * 0.6)} ${f1(xb + cv)} ${f1(yb - hh)} Q ${f1(xb + w * 0.4 + cv * 0.35)} ${f1(yb - hh * 0.55)} ${f1(xb + w)} ${f1(yb)} Z" fill="${cor}"/>`;
    }
    return s;
  }
  // pano de enterro dobrado nos braços (coordenadas do boneco)
  const PANO = `<path d="M -92 -238 L 92 -238 L 100 -150 L -100 -150 Z" fill="#EFE6DA" ${stk(6)}/><path d="M -94 -208 L 96 -208 M -98 -180 L 98 -180" stroke="#C9BBAE" stroke-width="5"/>`;
  // pão (prop da mão): rot gira em volta da mão
  const paoMao = (rot = 0, mordido = 0) => (x, y) => G(x, y - 8, 1, `<ellipse cx="0" cy="0" rx="46" ry="24" fill="#D9A55A" ${stk(5)}/><path d="M -24 -10 q 8 -8 16 0 M 0 -12 q 8 -8 16 0" stroke="#A8743A" stroke-width="4" fill="none" stroke-linecap="round"/>` + (mordido ? `<circle cx="40" cy="-14" r="18" fill="#000" opacity="0"/>` : ''), rot);
  // sol (ou lua) que corre no céu num arco: p de 0 (nasce à esquerda) a 1 (se põe à direita)
  const arco = (p, x0, x1, yb, yt) => [lerp(x0, x1, p), yb - (yb - yt) * Math.sin(p * PI)];
  // folhas voando com o vento (lapso de tempo)
  function folhasVoando(t, n, seed, cor = '#7E8A4A', sp = 900) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) { const y0 = 120 + r() * 800, off = r() * 2600, v = sp * (0.7 + r() * 0.6), x = ((off + t * v) % 2600) - 400, y = y0 + Math.sin(t * 5 + i) * 40, a = t * 400 + i * 50; s += `<ellipse cx="0" cy="0" rx="13" ry="6" fill="${i % 3 ? cor : shade(cor, 0.8)}" ${stk(2.5)} transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"/>`; }
    return s;
  }

  // ---------------------------------------------------------------- 0. "Uns homens foram enterrar uma rainha..."
  // Plano largo: os dois funcionários chegam com a tocha e o pano; param e baixam a tocha. O que eles acharam
  // fica atrás do tufo de mato da frente (nunca aparece). Os cães, em silhueta, se afastam junto ao muro.
  const T01 = wt(0, 'her') - 0.1;                                   // corte para os rostos, antes de "o crânio"
  function scChegam(t) {
    const tPara = wordTime(0, 'all') - 0.05, tVe = wordTime(0, 'found') + 0.05;
    const chega = kf(t, [[0, 0], [tPara - 0.45, 0.84, EZ.lin], [tPara, 1, E.out]]), anda = t < tPara - 0.05;
    const baixa = E.inOut(prog(t, tPara - 0.1, tPara + 0.45)), ve = E.out(prog(t, tVe, tVe + 0.25));
    const S = 0.98, Y = 940;
    const A = { x: lerp(2260, 1180, chega), y: Y, s: S, lean: -7 * baixa, bob: 0 }, B = { x: lerp(2500, 1410, chega), y: Y, s: S };
    let s = campoMuro(t, { hora: 'noite', seed: 23, portao: -200 });
    // os cães, já longe, junto ao pé do muro (silhuetas com o contorno do luar)
    const vai = t * 70;
    s += cao({ x: 330 - vai, y: 782, s: 0.5, flip: true, walk: t * 11, t, wag: 0.6, rim: '#7C90CC', col: '#16121C' }) + cao({ x: 470 - vai * 0.9, y: 770, s: 0.42, flip: true, walk: t * 11 + 1.3, t, wag: 0.6, rim: '#7C90CC', col: '#16121C' });
    s += cao({ x: 90, y: 790, s: 0.52, t, wag: 0.2, rim: '#7C90CC', col: '#16121C', head: -6 + Math.sin(t * 2) * 4 });
    // o lugar (atrás do tufo): um morrote de terra escura
    s += `<ellipse cx="760" cy="955" rx="230" ry="36" fill="#1E1A22" opacity="0.9"/>`;
    const tm = [lerp(-150, -205, baixa), lerp(-392, -250, baixa) + Math.sin(t * 31) * 4 * ve];
    const [fx, fy] = chamaDe(A, tm);
    const fl = Math.sin(t * 16) * 0.08 + Math.sin(t * 7.1) * 0.06;
    s += `<circle cx="${f1(fx)}" cy="${f1(fy + 60)}" r="${f1(560 * (1 + fl))}" fill="url(#jzGlow)" opacity="0.62"/>`;
    s += `<ellipse cx="${f1(A.x + 120)}" cy="${Y + 6}" rx="230" ry="20" fill="#000" opacity="0.3"/><ellipse cx="${f1(B.x + 120)}" cy="${Y + 6}" rx="230" ry="20" fill="#000" opacity="0.3"/>`;
    const fA = fig({ ...A, c: SERVO(0), t, noShadow: true, walk: anda ? t * 9 : null, hy: 8 * baixa,
      face: { look: [lerp(-0.6, -0.9, baixa), lerp(0.1, 0.9, baixa)], wide: 0.7 * ve, curve: -0.4 * ve, brow: [[-0.6 * ve, 0.5 * ve], [-0.6 * ve, 0.5 * ve]], blink: piscar(t, 0.7) * (1 - ve) },
      armL: { to: tm, hand: 'fist', prop: tocha(t), front: true, l1: 104, l2: 100 } });
    const fB = fig({ ...B, c: SERVO(1), t, noShadow: true, walk: anda ? t * 9 + 1.6 : null, hy: 4 * ve,
      face: { look: [-0.8, lerp(0.1, 0.8, ve)], wide: 0.8 * ve, curve: -0.5 * ve, brow: [[-0.7 * ve, 0.6 * ve], [-0.7 * ve, 0.6 * ve]], blink: piscar(t, 1.9) * (1 - ve) },
      armL: { to: [-70, -196], front: true }, armR: { to: [70, -196], front: true } });
    s += fB.tras + fB.pes + fB.corpo + fB.ombros + fB.cabeca + G(B.x, B.y + (anda ? -Math.abs(Math.sin(t * 9 + 1.6)) * 13 * S : 4 * ve * S), S, PANO) + fB.bracoL + fB.bracoR;
    s += fA.tudo;
    // tufo de mato na frente, que esconde o chão onde eles olham
    s += mato(500, 1070, 1010, 190, 5, '#1A151E', t) + mato(560, 1010, 1030, 130, 9, '#0E0B12', t + 1);
    s += escuro(fx, fy + 80, 1000, 0.55);
    const z = 1.0 + 0.06 * prog(t, 0, T01);
    return out(olhar(s, lerp(1240, 1080, E.inOut(prog(t, 0, T01))), 560, z), { vig: 1.1 });
  }

  // Contraplano baixo, do chão: os dois rostos, iluminados por baixo pela tocha. Cada coisa achada, uma reação.
  function scRostos(t) {
    const tC = wordTime(0, 'skull'), tP = wordTime(0, 'feet'), tM = wordTime(0, 'hands');
    const susto = EZ.over(prog(t, tC - 0.06, tC + 0.18)), mao = EZ.over(prog(t, tP - 0.08, tP + 0.14)), vira = E.inOut(prog(t, tM - 0.05, tM + 0.3)), recua = E.out(prog(t, tM, tM + 0.4));
    let s = ceu('noite', t, { luaX: 330, luaY: 150, seed: 11, yMax: 360 });
    // o alto do muro atrás deles, visto de baixo
    s += muro(-500, 330, 2420, 1480, MURO_N, 64, 90) + `<path d="M -500 330 L 2420 330" ${stk(7)}/>`;
    for (let i = 0; i < 18; i++) s += rect(-470 + i * 170, 268, 100, 66, MURO_N.base, stk(6));
    const S = 1.55, Y = 1250;
    const A = { x: 1210, y: Y, s: S, lean: 4 * recua }, B = { x: 720, y: Y, s: S };
    const treme = Math.sin(t * 40) * 6 * susto;
    const tm = [-128 + treme, -124 + Math.abs(treme) * 0.5], rot = -18;
    const [fx, fy] = chamaDe(A, tm, rot);
    const fl = Math.sin(t * 16) * 0.08 + Math.sin(t * 7.1) * 0.06;
    s += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1(640 * (1 + fl))}" fill="url(#jzGlow)" opacity="0.7"/>`;
    // o da tocha (direita): arregala no "crânio", recua nas "mãos"
    const fA = fig({ ...A, c: SERVO(0), t, noShadow: true, hy: -16 * susto + 10, hx: -10 * recua, tilt: 4 * recua, bob: Math.sin(t * 3) * 2,
      face: { look: [lerp(-0.5, -0.2, susto), lerp(1, 0.75, susto)], wide: lerp(0.35, 1, susto), mouth: susto > 0.3 ? 'o' : null, open: 0.3 * susto, curve: -0.5, brow: [[lerp(-0.3, -0.8, susto), lerp(0.3, 1, susto)], [lerp(-0.3, -0.8, susto), lerp(0.3, 1, susto)]], blink: susto > 0.1 ? 0 : piscar(t, 0.4), sweat: susto > 0.5 },
      armL: { to: tm, hand: 'fist', prop: tocha(t, rot), front: true, l1: 104, l2: 100 }, armR: { to: [lerp(90, 130, susto), lerp(-150, -230, susto)], hand: 'open' } });
    // o do pano (esquerda): leva a mão à boca nos "pés", vira o rosto nas "mãos"; o pano escorrega
    const fB = fig({ ...B, c: SERVO(1), t, noShadow: true, hy: 6 - 8 * mao, hx: -18 * vira, tilt: -9 * vira, bob: Math.sin(t * 3 + 1) * 2,
      face: { look: vira > 0.5 ? [-1, -0.2] : [lerp(0.4, 0.5, mao), 0.9], wide: vira > 0.5 ? 0 : lerp(0.2, 0.9, mao), blink: vira > 0.5 ? 1 : piscar(t, 2.2) * (1 - mao), curve: -0.6, brow: [[-0.7, 0.6 + 0.3 * mao], [-0.7, 0.6 + 0.3 * mao]] },
      armL: mao > 0 ? { to: [lerp(-70, -24, mao), lerp(-196, -332, mao)], hand: 'mitt', front: true } : { to: [-70, -196], front: true },
      armR: { to: [70, lerp(-196, -170, mao)], front: true } });
    const cai = prog(t, tM + 0.05, tM + 0.6), dy = 900 * cai * cai;
    const pano = mao < 0.5 ? G(B.x, B.y, S, PANO) : G(B.x + 70 * S, B.y - 170 * S + dy, S, `<path d="M -40 -20 L 40 -20 L 70 160 Q 0 190 -60 160 Z" fill="#EFE6DA" ${stk(6)}/><path d="M -30 30 L 46 30 M -40 90 L 60 90" stroke="#C9BBAE" stroke-width="5"/>`, 10 * cai);
    s += fB.tras + fB.pes + fB.corpo + fB.ombros + fB.cabeca + pano + fB.bracoR + fB.bracoL;
    s += fA.tudo;
    s += mato(-400, 2400, 1200, 300, 17, '#16121A', t) + mato(-300, 2300, 1220, 220, 21, '#0E0B12', t + 2);
    s += escuro(fx, fy - 120, 1050, 0.6);
    const [tx, ty] = tremor(t, tC, 9, 0.35);
    return out(cam(s, 960, 600, 1.0 + 0.07 * prog(t, T01, at(1)), tx, ty), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 1 e 2. o salão: Jeú à mesa
  // Jeú come atrás de uma mesa comprida, na frente do trono. Os dois entram correndo pela esquerda.
  const JS = { x: 960, y: 905, s: 0.9 };
  function mesa(t) {
    let s = `<path d="M 600 706 L 1320 706 L 1372 760 L 548 760 Z" fill="#8A6642" ${stk(6)}/><path d="M 548 760 L 1372 760 L 1372 912 L 548 912 Z" fill="#6E2A3A" ${stk(6)}/><path d="M 548 870 L 1372 870" stroke="#E4B750" stroke-width="10"/>`;
    for (let i = 0; i < 18; i++) s += `<line x1="${560 + i * 46}" y1="884" x2="${560 + i * 46}" y2="910" stroke="#E4B750" stroke-width="5" stroke-linecap="round"/>`;
    s += `<ellipse cx="960" cy="742" rx="120" ry="20" fill="url(#jzBronze)" ${stk(5)}/>` + [[930, 730], [952, 722], [974, 730], [941, 714], [963, 714], [952, 704]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#6B4A7A" ${stk(3)}/>`).join('');
    s += paoSvg(760, 738, 0.9) + paoSvg(700, 742, 0.7) + tacaSvg(1176, 752, 0.75) + jarroSvg(1270, 752, 0.62);
    return s;
  }
  function salaoJantar(t, o = {}) {
    let s = salaoW(t, { noite: true });
    s += `<circle cx="960" cy="560" r="620" fill="url(#jzGlow)" opacity="0.18"/>`;
    // os dois funcionários (só no plano aberto)
    if (o.homens) {
      const tA = at(1), chega = kf(t, [[tA, 0], [tA + 0.95, 1, E.out]]), anda = chega < 0.98, fala = E.out(prog(t, tA + 0.8, tA + 1.1));
      const S = 0.88, Y = 930;
      const A = { x: lerp(-200, 470, chega), y: Y, s: S, lean: anda ? 6 : 0 }, B = { x: lerp(-420, 250, chega), y: Y, s: S, lean: anda ? 6 : 0 };
      const gesto = Math.sin(t * 7) * 18 * fala;
      const fB = fig({ ...B, c: SERVO(1), t, noShadow: true, walk: anda ? t * 14 + 1.5 : null, bob: anda ? 0 : Math.sin(t * 6) * 3,
        face: { look: [0.9, -0.1], wide: 0.5, mouth: 'o', curve: -0.4, brow: [[-0.6, 0.6], [-0.6, 0.6]], blink: piscar(t, 1.4) }, armL: { to: [-70, -196], front: true }, armR: { to: [70, -196], front: true } });
      const fA = fig({ ...A, c: SERVO(0), t, noShadow: true, walk: anda ? t * 14 : null, bob: anda ? 0 : Math.sin(t * 6 + 1) * 3, hy: fala * 4,
        face: { look: [0.95, -0.15], wide: 0.6, mouth: 'o', open: fala * (0.2 + 0.2 * Math.abs(Math.sin(t * 9))), curve: -0.4, brow: [[-0.6, 0.7], [-0.6, 0.7]], blink: piscar(t, 0.2) },
        armL: { to: [-150, -300], hand: 'fist', prop: tocha(t), l1: 104, l2: 100 }, armR: { to: [lerp(108, 170, fala), lerp(-128, -300, fala) + gesto], hand: fala > 0.5 ? 'open' : 'mitt', front: true } });
      s += fB.tras + fB.pes + fB.corpo + fB.ombros + fB.cabeca + G(B.x, B.y, S, PANO) + fB.bracoL + fB.bracoR + fA.tudo;
      const [fx, fy] = chamaDe(A, [-150, -300]);
      s += `<circle cx="${f1(fx)}" cy="${f1(fy + 40)}" r="300" fill="url(#jzGlow)" opacity="0.45"/>`;
    }
    // Jeú
    const tB = at(1) + 0.15, tO = wordTime(1, 'new') - 0.05, tPoe = seg(2) - 0.05, tLimpa = seg(2) + 0.45, tDedo = wordTime(2, 'already') - 0.1, tAnu = wordTime(2, 'announced');
    const morde = kf(t, [[tB, 0], [tB + 0.25, 1, EZ.snap], [tB + 0.6, 0, E.inOut]]);
    const masca = t > tB + 0.25 && t < tO + 0.1 ? 0.15 + 0.2 * Math.abs(Math.sin((t - tB) * 9)) : 0;
    const olha = EZ.snap(prog(t, tO, tO + 0.18));
    const poe = E.inOut(prog(t, tPoe, tPoe + 0.35)), limpa = Math.sin(prog(t, tLimpa, tLimpa + 0.42) * PI), dedo = EZ.over(prog(t, tDedo, tDedo + 0.3));
    const nod = Math.sin(prog(t, tAnu, tAnu + 0.5) * PI) * 10;
    const lookJ = t < tPoe ? [lerp(0.1, -0.9, olha), lerp(0.85, -0.1, olha)] : [lerp(-0.9, -0.3, poe), lerp(-0.1, 0.15, poe)];
    const braR = dedo > 0 ? { to: [lerp(110, 196, dedo), lerp(-170, -318, dedo)], hand: 'point', bend: 1, front: true, l1: 96, l2: 92 }
      : poe > 0 ? { to: [lerp(60, 110, poe), lerp(-200, -170, poe)], hand: poe > 0.9 ? 'mitt' : 'fist', prop: poe < 0.9 ? paoMao(-20) : null, front: true }
        : { to: [lerp(70, 22, morde), lerp(-205, -334, morde)], hand: 'fist', prop: paoMao(lerp(-10, -40, morde)), front: true };
    const fJ = fig({ ...JS, c: JEU, t, noShadow: true, bob: Math.sin(t * 2.2) * 2, hy: morde * 6 + nod - 6 * dedo, tilt: kf(t, [[tO, 0], [tO + 0.2, -4, EZ.snap], [tPoe + 0.4, 0]]) + 2 * dedo, cloakWind: 0.05,
      face: { look: lookJ, blink: t > tO - 0.05 && t < tO + 0.5 ? 0 : piscar(t, 0.9), lid: lerp(0.15, 0.38, poe), brow: olha > 0 && poe < 0.5 ? [[-0.2, 0.6 * olha], [-0.2, 0.6 * olha]] : [[0.45 * poe, 0.1], [0.45 * poe, 0.1]], open: masca, mw: 22, curve: -0.15, plume: Math.sin(t * 3) * 5 },
      armL: limpa > 0.02 ? { to: [lerp(-90, -40, limpa), lerp(-170, -296, limpa)], hand: 'fist', front: true } : { to: [-110, -170], hand: 'mitt', front: true }, armR: braR });
    s += fJ.tras + fJ.corpo + fJ.ombros + fJ.cabeca + mesa(t) + fJ.bracoL + fJ.bracoR;
    return s;
  }
  function scSalao(t) {
    const p = prog(t, at(1), at(2));
    return out(olhar(salaoJantar(t, { homens: true }), lerp(860, 920, E.inOut(p)), 560, 1.02 + 0.05 * p), { vig: 1.1 });
  }
  const T23 = wt(2, 'By') - 0.25;                                   // corte para a memória: "Por um profeta."
  function scJeuResponde(t) {
    const p = prog(t, at(2), T23);
    return out(cam(salaoJantar(t, {}), 960, 540, 1.82 + 0.1 * E.inOut(p)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2. memória: Elias na vinha; mais de dez anos
  // Elias aponta o muro do palácio (a sentença de 1 Kings 21:23). Em "Mais de dez anos antes" ele sai depressa e
  // a película acelera: o sol cruza o céu várias vezes, as folhas voam, os dias piscam.
  function scProfeta(t) {
    const T0 = T23, tL = wt(2, 'More') - 0.12;
    const lapso = prog(t, tL, at(3)), tt = t < tL ? t : tL + (t - tL) * 7;
    let s = vinhaW(tt, { nuvens: false });
    // nuvens e sol do lapso de tempo (atrás do palácio e dos morros não dá para pôr: só no céu, à direita da torre)
    const id = 'b1c' + (UID++);
    let ceuL = '';
    if (lapso > 0) {
      const ciclos = (t - tL) / 0.75, p = ciclos % 1, dia = Math.floor(ciclos) % 2 === 0;
      const [sx, sy] = arco(p, 500, 2100, 520, 90);
      ceuL += dia ? `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="200" fill="url(#jzGlowW)" opacity="0.7"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="54" fill="#FFF6D6"/>` : `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="40" fill="#F3EBD2"/><circle cx="${f1(sx + 16)}" cy="${f1(sy - 9)}" r="36" fill="#8FA3BE"/>`;
      for (let i = 0; i < 4; i++) ceuL += cloud(((i * 700 + (t - tL) * 1900) % 2900) - 500, 80 + i * 70, 0.9 - i * 0.12);
    } else ceuL += cloud(((900 + t * 12) % 2700) - 400, 140, 1.0) + cloud(((1800 + t * 8) % 2700) - 400, 230, 0.7);
    s += `<clipPath id="${id}"><rect x="580" y="-500" width="2000" height="${lapso > 0 ? 990 : 960}"/></clipPath><g clip-path="url(#${id})">${ceuL}</g>`;
    // Elias aponta o muro; no lapso, sai rápido para a direita
    const aponta = EZ.over(prog(t, T0 + 0.12, T0 + 0.4)), sai = E.in(prog(t, tL, tL + 0.45));
    const E0 = { x: 1180 + sai * 1300, y: 1000, s: 1.12 };
    if (sai < 1) {
      s += fig({ ...E0, c: ELIAS, t, lean: -3 + sai * 8, walk: sai > 0 ? t * 22 : null, bob: Math.sin(t * 2.4) * 2, tilt: -3, hy: 4 * aponta,
        face: { look: [-1, -0.25], brow: [[1.1, 0], [1.1, 0]], curve: -0.35, lid: 0.15, blink: piscar(t, 3.1) },
        armL: sai > 0 ? null : { to: [lerp(-108, -250, aponta), lerp(-128, -330, aponta) + Math.sin(t * 9) * 4 * aponta], hand: 'point', front: true, l1: 104, l2: 100 },
        armR: { to: [104, -170], hand: 'fist', prop: (x, y) => `<line x1="${f1(x + 8)}" y1="${f1(y - 220)}" x2="${f1(x - 8)}" y2="${f1(y + 180)}" ${stk(15)}/><line x1="${f1(x + 8)}" y1="${f1(y - 220)}" x2="${f1(x - 8)}" y2="${f1(y + 180)}" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/>`, propBack: true } }).tudo;
    }
    // no lapso: folhas voando, os dias piscando e a película batendo
    if (lapso > 0) {
      const ciclos = (t - tL) / 0.75, noite = Math.floor(ciclos) % 2 === 1 ? Math.sin((ciclos % 1) * PI) : 0;
      const pd = (ciclos % 1), sxd = lerp(500, 2100, pd), dx = (900 - sxd) * 0.9;
      if (Math.floor(ciclos) % 2 === 0) s += `<path d="M 380 860 L 560 860 L ${f1(560 + dx)} 1200 L ${f1(380 + dx * 0.85)} 1200 Z" fill="#1A1410" opacity="${r3(0.28 * Math.sin(pd * PI))}"/>`;
      s += folhasVoando(t, 22, 3, '#7E8A4A', 1500);
      s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#0E1430" opacity="${r3(0.55 * noite)}"/>`;
    }
    const z = 1.06 - 0.06 * E.inOut(prog(t, T0, at(3)));
    const m = memoria(cam(s, 1000, 560, z), t, T0);
    const bate = lapso > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${r3(0.1 * Math.abs(Math.sin(t * 47)) * lapso)}"/>` : '';
    return { svg: m.svg + bate, html: '' };
  }

  // ---------------------------------------------------------------- 3. dois relances: Elias na giesta; Nabote diz não
  // giesta (pé de giesta, 1 Kings 19:4): arbusto de galhos finos que sobem do toco e se curvam por cima, em silhueta
  function giesta(x, base, s, t, cor) {
    let g = '';
    const r = rng(41);
    for (let i = 0; i < 17; i++) {
      const dir = i < 4 ? -1 : 1, alt = 380 + r() * 220, larg = (dir < 0 ? 160 + r() * 200 : 260 + r() * 420) * dir, sw = Math.sin(t * 1.3 + i * 0.8) * 8;
      const p0 = [r() * 30 - 15, 0], p1 = [larg * 0.3, -alt * 1.25], p2 = [larg + sw, -alt * (0.45 + r() * 0.3)];
      g += `<path d="M ${f1(p0[0])} 0 Q ${f1(p1[0])} ${f1(p1[1])} ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="${cor}" stroke-width="${f1(6 + r() * 5)}" stroke-linecap="round"/>`;
      for (let k = 1; k < 7; k++) { const u = 0.3 + k * 0.1, q = (1 - u) * (1 - u), m = 2 * u * (1 - u), w2 = u * u, lx = q * p0[0] + m * p1[0] + w2 * p2[0], ly = q * p0[1] + m * p1[1] + w2 * p2[1]; g += `<ellipse cx="${f1(lx)}" cy="${f1(ly + 12)}" rx="${f1(5 + r() * 4)}" ry="${f1(20 + r() * 12)}" fill="${cor}" transform="rotate(${f1(dir * (10 + r() * 30))} ${f1(lx)} ${f1(ly + 12)})"/>`; }
    }
    g += `<path d="M -30 0 L -14 -80 L 14 -80 L 30 0 Z" fill="${cor}"/>`;
    return G(x, base, s, g);
  }
  // Elias sentado de perfil (olhando para a direita), abraçado aos joelhos. ergue: levanta o rosto para o céu
  // (orando); afunda: o tronco e a cabeça caem para a frente. Quadril em (0, -30).
  function eliasSentado(x, base, s, t, ergue, afunda, cor) {
    const tr = -10 * ergue + 12 * afunda + Math.sin(t * 1.6) * 1.2 * (1 - afunda), cb = -34 * ergue + 22 * afunda;
    let g = `<path d="M -84 0 C -96 -34 -70 -64 -14 -70 L 112 -150 C 140 -166 162 -150 156 -126 L 182 -12 L 214 -4 Q 222 6 206 8 L -80 8 Z" fill="${cor}"/>`;
    let up = `<path d="M -86 -6 C -110 -96 -82 -190 -24 -222 C 14 -244 56 -240 74 -220 L 62 -160 C 44 -116 28 -62 36 -20 Z" fill="${cor}"/>`;
    up += `<path d="M 28 -206 C 78 -198 112 -176 130 -154 L 120 -128 C 92 -142 60 -160 18 -172 Z" fill="${cor}"/><circle cx="126" cy="-142" r="20" fill="${cor}"/>`;
    let hd = `<circle cx="84" cy="-244" r="46" fill="${cor}"/>`;
    for (let i = 0; i < 9; i++) { const a = PI * (0.75 + i * 0.16); hd += `<circle cx="${f1(84 + Math.cos(a) * 44)}" cy="${f1(-244 + Math.sin(a) * 44)}" r="${17 + (i % 3) * 3}" fill="${cor}"/>`; }
    hd += `<path d="M 104 -226 Q 132 -196 112 -170 Q 96 -184 86 -206 Z" fill="${cor}"/><path d="M 124 -252 L 136 -240 L 126 -236 Z" fill="${cor}"/>`;
    up += `<g transform="rotate(${f1(cb)} 54 -218)">${hd}</g>`;
    g += `<g transform="rotate(${f1(tr)} -30 -40)">${up}</g>`;
    return G(x, base, s, g);
  }
  function scGiesta(t) {
    const a = at(3), tM = wordTime(3, 'die'), tP = wordTime(3, 'beg');
    const cai = prog(t, tM - 0.05, tM + 0.4), ergue = Math.sin(prog(t, tP - 0.15, tM + 0.1) * PI * 0.5) * (1 - E.inOut(prog(t, tM, tM + 0.4))), afunda = E.inOut(prog(t, tM, tM + 0.5));
    const SIL = '#1E0F16';
    let s = ceu('sangue', t, { solX: 1420, solY: 640 });
    s += hills(700, 70, 0.0021, 52, '#9A4A38', t * 3) + hills(770, 50, 0.0034, 54, '#7A3A30', t * 5);
    s += ciscos(t, -200, 300, 2300, 560, 30, 13, '#FFD9A0');
    // o chão e tudo na frente em silhueta contra o céu
    s += `<path d="M -600 862 Q 300 800 960 834 Q 1600 866 2600 820 L 2600 1600 L -600 1600 Z" fill="${SIL}"/>`;
    s += giesta(640, 848, 1.0, t, SIL);
    // o cajado encostado no arbusto escorrega e cai no "morrer"
    s += G(1180, 850, 1, `<line x1="0" y1="0" x2="0" y2="-400" stroke="${SIL}" stroke-width="15" stroke-linecap="round"/>`, -16 - 72 * cai * cai);
    s += `<g transform="translate(6 -3)">${eliasSentado(900, 850, 1.05, t, ergue, afunda, '#7A3A34')}</g>` + eliasSentado(900, 850, 1.05, t, ergue, afunda, SIL);
    // areia levantada pelo vento, na frente
    for (let i = 0; i < 6; i++) { const x = ((i * 420 + t * 260) % 2600) - 400; s += `<ellipse cx="${f1(x)}" cy="${860 + (i % 3) * 14}" rx="${160 + i * 20}" ry="14" fill="#C9805A" opacity="0.16"/>`; }
    s += passaros(t * 0.6, 2, 260, 29, '#2A1418');
    const z = 1.12 + 0.14 * E.inOut(prog(t, a, T36));
    return out(cam(s, 960, 660, z), { vig: 1.2 });
  }
  // Acabe de costas em primeiro plano (por cima do ombro): x, y = base do pescoço; mao = ponto do quadro onde vai a mão
  function acabeCostas(x, y, s, t, mao, moedas) {
    let g = `<path d="M -300 420 C -300 120 -250 -30 -120 -50 L 120 -50 C 250 -30 300 120 300 420 Z" fill="${ACABE.robe}" ${stk(7)}/><path d="M -300 420 C -300 120 -250 -30 -120 -50 L 120 -50 C 250 -30 300 120 300 420 Z" fill="url(#jzShBody)"/>`;
    g += `<path d="M -120 -46 Q 0 10 120 -46" fill="none" stroke="#E4B750" stroke-width="16"/>`;
    g += `<circle cx="104" cy="-170" r="24" fill="${ACABE.skin}" ${stk(5)}/><circle cx="0" cy="-160" r="104" fill="${ACABE.hair}" ${stk(7)}/><path d="M -70 -110 Q 0 -80 70 -110" stroke="#4A3A32" stroke-width="6" fill="none" opacity="0.6"/>`;
    g += `<g transform="translate(0 -254)">${crownSvg(ACABE.gems, 0.2)}</g>`;
    const T = [(mao[0] - x) / s, (mao[1] - y) / s];
    g += arm([170, -10], T, ACABE, { l1: 150, l2: 150, w: 62, hand: 'fist', bend: 1, prop: (hx, hy) => bolsaMoedas(hx + 20, hy + 44, 1.0, t, moedas) });
    return G(x, y, s, g);
  }
  const T36 = wt(3, 'And') - 0.25;                                    // corte para Nabote: "E mandou matar um homem"
  function scNabote(t) {
    const a = T36, tQ = wordTime(3, 'simply') + 0.05, tN = wordTime(3, 'no');
    const oferece = E.out(prog(t, a + 0.35, a + 0.85)) * (1 - E.inOut(prog(t, tN + 0.1, tN + 0.5)));
    const peito = EZ.over(prog(t, tQ, tQ + 0.25)), nao = prog(t, tQ + 0.25, tN + 0.35);
    const balanca = Math.sin(nao * PI * 3) * (nao > 0 && nao < 1 ? 1 : 0);
    let s = vinhaW(t, {});
    const NO = { x: 1180, y: 1010, s: 1.18 };
    const fN = fig({ ...NO, c: NABOTE, t, bob: Math.sin(t * 2.1) * 2, hx: balanca * 12, tilt: balanca * 7 + 2, hy: 3 * peito,
      face: { look: oferece > 0.3 && peito < 0.5 ? [-0.8, 0.3] : [lerp(-0.2, 0, peito), lerp(0.1, 0, peito)], lid: lerp(0.25, 0.4, peito), curve: lerp(0.45, 0.2, peito), brow: [[0.1 * peito, 0.25], [0.1 * peito, 0.25]], blink: peito > 0.5 && nao > 0.2 ? 0.85 : piscar(t, 1.2), open: 0 },
      armL: peito > 0 ? { to: [lerp(-108, -22, peito), lerp(-128, -246, peito)], hand: 'open', front: true } : { to: [-108, -150] },
      armR: { to: [112, -210], hand: 'fist', prop: (x, y) => [[0, 0], [-10, 14], [10, 14], [-5, 28], [5, 28], [0, 40]].map(([dx, dy]) => `<circle cx="${f1(x + dx)}" cy="${f1(y + 18 + dy)}" r="10" fill="#6B4A7A" ${stk(3)}/>`).join('') } });
    s += fN.tudo;
    // Acabe de costas, à esquerda, estende a bolsa de moedas
    s += `<g filter="url(#jzBlur3)">${acabeCostas(330, 860, 1.5, t, [lerp(420, 760, oferece), lerp(820, 650, oferece)], oferece > 0.7 ? 0.7 : 0)}</g>`;
    // folhas da frente, desfocadas
    s += `<g filter="url(#jzBlur7)">${[[-40, 980], [80, 1060], [1880, 990], [1990, 1070]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${90 + i * 8}" fill="${i % 2 ? '#5F7F45' : '#6E8A4A'}"/>`).join('')}</g>`;
    const z = 1.04 + 0.05 * prog(t, a, at(4));
    return out(cam(s, 1000, 560, z), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 4. "E, durante todo esse tempo, ela continuou no palácio."
  // Jezabel no trono, de dia; pelas janelas o sol e a lua passam várias vezes; a câmera vai até o sorriso dela.
  function janelaLapso(jx, k, fase) {
    // fase: 0 a 1 é um dia (sol), 1 a 2 é uma noite (lua)
    const d = `M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z`, id = 'b1j' + (UID++);
    const f = fase % 2, dia = f < 1, p = f % 1, noite = dia ? 0 : Math.sin(p * PI);
    const [sx, sy] = arco(p, jx - 170, jx + 170, 600, 250);
    let g = `<rect x="${jx - 130}" y="120" width="260" height="530" fill="url(#jzSkyGold)"/><rect x="${jx - 130}" y="120" width="260" height="530" fill="#1A1C34" opacity="${r3(dia ? 0 : 0.85 + 0.15 * noite)}"/>`;
    g += dia ? `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="44" fill="#FFF3C4"/>` : `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="30" fill="#F3EBD2"/><circle cx="${f1(sx + 12)}" cy="${f1(sy - 7)}" r="27" fill="#1A1C34"/>` + [0, 1, 2].map((i) => `<circle cx="${jx - 70 + i * 60}" cy="${200 + (i % 2) * 70}" r="3" fill="#F3EEDC"/>`).join('');
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g><path d="${d}" fill="none" ${stk(8)}/>`;
  }
  function scTrono(t) {
    const a = at(4), b = at(5), tE = wordTime(4, 'she');
    const fase = kf(t, [[a + 0.2, 0.15], [tE + 0.6, 4.0, EZ.lin], [b, 4.3, E.out]]);
    const f = fase % 2, noite = f >= 1 ? Math.sin((f - 1) * PI) : 0;
    let s = salaoW(t, { janelas: 'tarde' });
    s += janelaLapso(300, 0, fase) + janelaLapso(1620, 1, fase + 0.12);
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#120C22" opacity="${r3(0.5 * noite)}"/>`;
    s += [470, 1450].map((x) => `<circle cx="${x}" cy="530" r="240" fill="url(#jzGlow)" opacity="${r3(0.7 * noite)}"/>`).join('');
    const sorri = E.out(prog(t, tE, tE + 0.6));
    s += fig({ x: 960, y: 880, s: 0.95, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, hy: Math.sin(t * 2) * 1.5, tilt: 3 - 4 * sorri,
      face: { liner: [1, 1], lid: lerp(0.3, 0.45, sorri), smirk: lerp(0.5, 1, sorri), curve: lerp(0.2, 0.45, sorri), look: [lerp(0.45, 0.05, sorri), lerp(0.15, 0, sorri)], blink: piscar(t, 0.6), brow: [[0.15, 0.1], [lerp(-0.1, -0.35, sorri), lerp(0.2, 0.6, sorri)]], glint: Math.sin(prog(t, tE + 0.3, tE + 0.9) * PI), ear: Math.sin(t * 1.7) * 4 },
      armL: { to: [-150, -176], hand: 'mitt' }, armR: { to: [150, -176], hand: 'mitt' } }).tudo;
    const p = E.inOut(prog(t, a + 0.3, b));
    return out(cam(s, 960, lerp(560, 512, p), lerp(1.0, 2.1, p)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 5. "Você já viu alguém poderoso fazer uma injustiça..."
  // Mercado de uma cidade antiga: o poderoso (manto caro, anéis, dois guardas) derruba a banca de um vendedor
  // pobre e segue rindo; ninguém faz nada. No plano seguinte, o pobre, de joelhos entre as frutas, olha para nós.
  const RICO = { skin: '#C68B59', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 8, robe: '#1F5E52', costume: 'rei', trim: '#E4B750', cloak: '#B8862E', shoe: '#3A2A22' };
  const POBRE = { skin: '#9A6A44', hair: '#3A2A22', hairType: 'cloth', cloth: '#C9B48E', band: '#7B7471', beard: true, beardLen: 4, robe: '#8A7A5E', sash: '#5A4A3A', shoe: '#4A3222' };
  const aneis = (x, y) => `<circle cx="${f1(x - 14)}" cy="${f1(y + 14)}" r="7" fill="url(#jzGold)" ${stk(3)}/><circle cx="${f1(x + 4)}" cy="${f1(y + 20)}" r="7" fill="#2383E2" ${stk(3)}/>`;
  const FRUTA = ['#E8913A', '#B8343A', '#8AA84A', '#E8913A', '#6B4A7A', '#E8B23A'];
  const BX = 1180, TK = pw(5, 'unjust', 0.08);              // a banca; o tapa na banca
  // as frutas: em cima da banca, voam no tapa, quicam e rolam; devolve [x, y, giro, amassada]
  const NF = 16;
  const frutaEm = (i, t) => {
    const r = rng(300 + i), col = i % 5, lin = Math.floor(i / 5), x0 = BX - 120 + col * 58 + lin * 28, y0 = 760 - lin * 40, raio = 26;
    if (t < TK) return [x0, y0, 0, 0];
    const vx = 260 + r() * 820, vy = -520 - r() * 520, g = 2600, yc = 905 + r() * 170, d = t - TK;
    const tl = (vy + Math.sqrt(vy * vy + 2 * g * (yc - raio - y0))) / g;           // instante em que toca o chão
    if (d < tl) return [x0 + vx * d, y0 + vy * d + g * d * d / 2, d * vx / raio * 57, 0];
    const vb = -(vy + g * tl) * 0.3, tb = 2 * vb / g, xl = x0 + vx * tl, d2 = d - tl;
    if (d2 < tb) return [xl + vx * 0.5 * d2, yc - raio - vb * d2 + g * d2 * d2 / 2, (tl * vx + vx * 0.5 * d2) / raio * 57, 0];
    const v2 = vx * 0.5, k = 3.2, d3 = d2 - tb, xr = xl + vx * 0.5 * tb + (v2 / k) * (1 - Math.exp(-k * d3));
    return [xr, yc - raio, ((xr - x0)) / raio * 57, 0];
  };
  const frutaSvg = (x, y, i, giro, amassa = 0) => amassa > 0 ? `<ellipse cx="${f1(x)}" cy="${f1(y + 20)}" rx="${f1(26 + 26 * amassa)}" ry="${f1(26 - 18 * amassa)}" fill="${FRUTA[i % 6]}" ${stk(4)}/><ellipse cx="${f1(x + 30)}" cy="${f1(y + 34)}" rx="${f1(30 * amassa)}" ry="${f1(7 * amassa)}" fill="${shade(FRUTA[i % 6], 0.8)}" opacity="0.7"/>`
    : `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(giro)})"><circle r="26" fill="${FRUTA[i % 6]}" ${stk(4)}/><path d="M -10 -14 Q -4 -20 4 -16" stroke="#FFFFFF" stroke-width="5" fill="none" opacity="0.5" stroke-linecap="round"/><path d="M 0 -26 l 4 -10" ${stk(4)}/></g>`;
  function mercadoFundo(t) {
    let s = ceu('dia', t);
    s += hills(560, 40, 0.003, 71, '#D8C29A');
    const r = rng(77);
    for (let i = 0; i < 13; i++) {
      const x = -560 + i * 248 + r() * 30, w = 210 + r() * 70, h = 250 + r() * 190, top = 772 - h, cor = ['#E2CBB0', '#D9BE90', '#E8D9BC', '#CDB38E'][i % 4];
      s += rect(x, top, w, h, cor, stk(6)) + rect(x + w * 0.68, top + 3, w * 0.32 - 3, h - 6, '#000', 'opacity="0.07"') + rect(x - 8, top - 20, w + 16, 24, shade(cor, 0.86), stk(5));
      const dx = x + w * (0.18 + r() * 0.3);
      s += `<path d="M ${f1(dx)} 772 L ${f1(dx)} 700 A 32 32 0 0 1 ${f1(dx + 64)} 700 L ${f1(dx + 64)} 772 Z" fill="#4A3428" ${stk(5)}/>`;
      if (h > 320) s += `<rect x="${f1(x + w * 0.62)}" y="${f1(top + 54)}" width="34" height="42" rx="8" fill="#4A3428" ${stk(4)}/>`;
      if (i % 3 === 1) { const ax = x + 20, aw = w - 40; s += `<path d="M ${f1(ax)} ${f1(top + h - 190)} L ${f1(ax + aw)} ${f1(top + h - 190)} L ${f1(ax + aw + 20)} ${f1(top + h - 140)} L ${f1(ax - 20)} ${f1(top + h - 140)} Z" fill="${['#B4472C', '#2F5E6E', '#8E2F45'][i % 3]}" ${stk(5)}/>`; }
    }
    s += palmeira(1760, 560, 0.55, t) + palmeira(-120, 580, 0.5, t + 1);
    s += rect(-560, 772, 3040, 760, '#D9BE90') + `<line x1="-560" y1="772" x2="2480" y2="772" ${stk(6)}/>`;
    for (let i = 0; i < 9; i++) { const y = 800 + i * i * 9 + i * 20; s += `<line x1="-560" y1="${y}" x2="2480" y2="${y}" stroke="#C4A878" stroke-width="3" opacity="0.6"/>`; }
    // gente parada no fundo, olhando (e ninguém faz nada)
    for (let i = 0; i < 15; i++) { const x = -380 + i * 190 + (i % 2) * 40, y = 830 + (i % 3) * 14; s += figP(x, y, 0.5 + (i % 3) * 0.04, POVO(i), t, { bracos: 1, olhar: x < 1000 ? 0.8 : -0.8, bob: Math.sin(t * 2 + i) * 2, flip: i % 4 === 0 }); }
    return s;
  }
  // a banca: dois paus, o toldo listrado e a mesa; tomba (0 a 1) gira a mesa sobre o pé da direita
  function banca(t, tomba) {
    let s = '';
    [BX - 200, BX + 200].forEach((x) => { s += `<line x1="${x}" y1="900" x2="${x}" y2="430" ${stk(16)}/><line x1="${x}" y1="900" x2="${x}" y2="430" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/>`; });
    let toldo = `<path d="M ${BX - 250} 430 L ${BX + 250} 430 L ${BX + 270} 510 ${Array.from({ length: 9 }, (_, k) => `Q ${BX + 270 - k * 60 - 30} 545 ${BX + 270 - (k + 1) * 60} 510`).join(' ')} Z" fill="#EFE6D8" ${stk(6)}/>`;
    for (let k = 0; k < 5; k++) toldo += `<path d="M ${BX - 230 + k * 100} 432 L ${BX - 190 + k * 100} 432 L ${BX - 176 + k * 100} 512 L ${BX - 222 + k * 100} 512 Z" fill="#B4472C"/>`;
    s += toldo;
    const mesaG = `<rect x="-190" y="-110" width="380" height="24" rx="6" fill="#8A6642" ${stk(6)}/><rect x="-180" y="-86" width="360" height="86" fill="#C9B48E" ${stk(6)}/><path d="M -180 -50 L 180 -50" stroke="#8A6A3A" stroke-width="7"/>`;
    s += G(BX + 180, 890, 1, `<g transform="translate(-180 0)">${mesaG}</g>`, 84 * tomba);
    return s;
  }
  function scMercado(t) {
    const a = at(5), tS = TK - 0.32;
    const anda = kf(t, [[a, 0], [tS - 0.3, 0.9, EZ.lin], [tS, 1, E.out]]), andando = t < tS - 0.08;
    const prep = E.inOut(prog(t, tS - 0.05, TK - 0.06)), tapa = EZ.over(prog(t, TK - 0.06, TK + 0.1)), ri = E.out(prog(t, TK + 0.25, TK + 0.5));
    const tomba = E.in(prog(t, TK, TK + 0.32));
    const R = { x: lerp(-260, 860, anda), y: 935, s: 0.98 };
    let s = mercadoFundo(t);
    // o vendedor atrás da banca: levanta as mãos e recua no tapa
    const susto = EZ.over(prog(t, TK + 0.02, TK + 0.2));
    const fP = fig({ x: BX + 40 + 30 * susto, y: 892, s: 0.84, c: POBRE, t, noShadow: true, lean: 6 * susto, hy: -6 * susto, bob: Math.sin(t * 2) * 2,
      face: { look: t < TK ? [lerp(0.2, -0.8, prog(t, a + 1.2, a + 1.6)), 0.1] : [-0.6, 0.3], wide: 0.9 * susto, mouth: susto > 0.3 ? 'o' : null, curve: -0.4 * susto, brow: [[-0.7 * susto, 0.8 * susto], [-0.7 * susto, 0.8 * susto]], blink: piscar(t, 1.1) * (1 - susto) },
      armL: { to: [lerp(-100, -150, susto), lerp(-140, -330, susto)], hand: susto > 0.3 ? 'open' : 'mitt' }, armR: { to: [lerp(100, 150, susto), lerp(-140, -330, susto)], hand: susto > 0.3 ? 'open' : 'mitt' } });
    s += fP.tudo;
    s += banca(t, tomba);
    for (let i = 0; i < NF; i++) { const [x, y, g] = frutaEm(i, t); s += frutaSvg(x, y, i, g); }
    if (t > TK) for (let i = 0; i < 5; i++) s += puff(BX + 220 + i * 70, 900 - (t - TK) * 60, 30 + (t - TK) * 80, 0.5 * (1 - prog(t, TK + 0.25, TK + 1.1)) * (t > TK + 0.25 ? 1 : 0), t, i);
    // os dois guardas atrás dele
    [[-250, 925, 0.92, 0], [-460, 915, 0.9, 2]].forEach(([dx, y, sc, k], j) => {
      s += fig({ x: R.x + dx, y, s: sc, c: SOLDADO(k), t, walk: andando ? t * 9 + j * 1.3 : null, bob: Math.sin(t * 2 + j) * 2,
        face: { look: [0.6, 0], brow: [[0.6, 0], [0.6, 0]], smirk: ri * 0.7, curve: 0.2 * ri, blink: piscar(t, j + 0.5) },
        armR: { to: [100, -250], hand: 'fist', prop: (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 140)}" x2="${f1(x)}" y2="${f1(y - 330)}" ${stk(13)}/><line x1="${f1(x)}" y1="${f1(y + 140)}" x2="${f1(x)}" y2="${f1(y - 330)}" stroke="#8A6642" stroke-width="6"/><path d="M ${f1(x - 14)} ${f1(y - 320)} L ${f1(x)} ${f1(y - 380)} L ${f1(x + 14)} ${f1(y - 320)} Z" fill="#C9CCD2" ${stk(4)}/>`, propBack: true } }).tudo;
    });
    // o poderoso: anda de queixo erguido, prepara e varre a banca com o braço; depois ri
    const braR = t < tS ? { to: [108, -150], hand: 'mitt', prop: aneis } : { to: [lerp(lerp(108, 150, prep), 262, tapa), lerp(lerp(-150, -420, prep), -190, tapa)], hand: 'open', prop: aneis, front: true, l1: 100, l2: 98 };
    s += fig({ ...R, c: RICO, t, walk: andando ? t * 9 : null, lean: -4 * prep + 8 * tapa * (1 - ri), cloakWind: 0.2 + 0.3 * tapa, hy: -8 * ri + Math.sin(t * 18) * 4 * ri, tilt: -6 * ri - 3 * (1 - ri),
      face: { look: t < tS ? [0.5, -0.2] : [0.9, 0.3 * (1 - ri)], lid: 0.35 * (1 - ri), smirk: 0.7, curve: 0.3 + 0.4 * ri, eyes: ri > 0.5 ? 'feliz' : null, mouth: null, open: ri > 0.3 ? 0.4 + 0.35 * Math.abs(Math.sin(t * 16)) : 0, mw: 30, brow: [[0.4, 0.2], [0.4, 0.2]], blink: piscar(t, 0.2) },
      armL: { to: [-110, -150], hand: 'mitt', prop: aneis }, armR: braR }).tudo;
    const [tx, ty] = tremor(t, TK, 10, 0.3);
    const p = E.inOut(prog(t, a, TK));
    return out(olhar(s, lerp(640, 1000, p), 560, 1.02 + 0.04 * prog(t, a, T56), tx, ty), { vig: 0.9 });
  }
  const T56 = wt(5, 'and') - 0.2;                                     // corte para o vendedor: "e não pagar por isso?"
  function scVendedor(t) {
    const a = T56, b = at(6), tI = wordTime(5, 'it') - 0.12;
    const olha = E.inOut(prog(t, tI, tI + 0.3));
    let s = DESF + `<g filter="url(#b1q3)">${mercadoFundo(t)}${banca(t, 1)}</g>`;
    // ao fundo, o poderoso segue rindo com os guardas e pisa numa fruta
    const rx = lerp(1020, 1720, prog(t, a, b + 0.3)), tPisa = a + 0.35, pisa = prog(t, tPisa - 0.04, tPisa + 0.08), SF = 0.72;
    s += G(1170, 858, SF, frutaSvg(0, 0, 3, 0, pisa));
    const guarda = (dx, k, j) => fig({ x: rx + dx, y: 852, s: 0.7, c: SOLDADO(k), t, walk: t * 9 + j * 1.3, face: { look: [0.6, 0], smirk: 0.7, curve: 0.2, blink: piscar(t, j) }, armR: { to: [100, -250], hand: 'fist' } }).tudo;
    s += guarda(-200, 0, 0);
    s += fig({ x: rx, y: 860, s: 0.72, c: RICO, t, walk: t * 9, hy: -10 + Math.sin(t * 18) * 4, tilt: -7, cloakWind: 0.25,
      face: { eyes: 'feliz', open: 0.4 + 0.35 * Math.abs(Math.sin(t * 16)), mw: 30, curve: 0.7, brow: [[0.3, 0.3], [0.3, 0.3]] },
      armL: { to: [-110, -150], prop: aneis }, armR: { to: [60, -250], hand: 'mitt', prop: aneis, front: true } }).tudo;
    s += guarda(230, 2, 1);
    // as frutas espalhadas no chão, perto da câmera
    const r = rng(88);
    for (let i = 0; i < 11; i++) { const x = 980 + r() * 900, y = 960 + r() * 110; s += G(x, y, 1.35, frutaSvg(0, 0, i, r() * 360, i === 4 ? 0.7 : 0)); }
    // o vendedor de joelhos, com a fruta amassada na mão; no "isso?" olha para a câmera
    const V = { x: 620, y: 1240, s: 1.5 };
    s += fig({ ...V, c: POBRE, t, noShadow: true, bob: Math.sin(t * 2) * 2, hy: 12 - 10 * olha, tilt: lerp(6, 0, olha),
      face: { look: [lerp(0.25, 0, olha), lerp(0.95, 0, olha)], lid: lerp(0.3, 0, olha), curve: -0.55, brow: [[-0.7, 0.6], [-0.7, 0.6]], blink: olha > 0.6 ? piscar(t, 1.7) : 0 },
      armL: { to: [-30, -214], hand: 'mitt', front: true }, armR: { to: [40, -220], hand: 'mitt', front: true, prop: (x, y) => frutaSvg(x - 36, y - 24, 1, 0, 0.6) } }).tudo;
    s += G(640, 1236, 1.4, `<path d="M -240 -60 L 240 -60 L 260 60 L -260 60 Z" fill="#8A6642" ${stk(6)}/><path d="M -220 -24 L 220 -24" stroke="#6B4A33" stroke-width="7"/>`) + G(300, 1030, 1.35, frutaSvg(0, 0, 0, 30)) + G(870, 1060, 1.35, frutaSvg(0, 0, 2, 80));
    return out(cam(s, 960, 540, 1.0 + 0.05 * prog(t, a, b)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 6. "Essa é a história de Jezabel."
  // Close dela, de lado e na sombra; vira o rosto para a câmera; a coroa brilha (o impacto da música).
  function scJezabel(t) {
    const a = at(6), b = at(7), tJ = wordTime(6, 'Jezebel'), tV = seg(6) + 0.1;
    const vira = E.inOut(prog(t, tV, tJ - 0.05)), bate = EZ.over(prog(t, tJ - 0.04, tJ + 0.2));
    const idf = 'b1f' + (UID++);
    let s = `<radialGradient id="${idf}o"><stop offset="0" stop-color="#E4B750" stop-opacity="0.55"/><stop offset="1" stop-color="#E4B750" stop-opacity="0"/></radialGradient><radialGradient id="${idf}c"><stop offset="0" stop-color="#C9A77E" stop-opacity="0.32"/><stop offset="1" stop-color="#C9A77E" stop-opacity="0"/></radialGradient>`;
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#3A1A22"/><rect x="-600" y="700" width="3200" height="900" fill="#24101A"/>`;
    s += `<ellipse cx="880" cy="300" rx="360" ry="520" fill="url(#${idf}o)"/>` + [180, 1580].map((x) => `<ellipse cx="${x}" cy="380" rx="150" ry="520" fill="url(#${idf}c)"/>`).join('');
    s += [[300, 380, 0.22], [1620, 380, 0.14]].map(([x, y, op]) => `<ellipse cx="${x}" cy="${y}" rx="190" ry="300" fill="url(#jzGlowW)" opacity="${op}"/>`).join('');
    s += [[470, 520], [1450, 520], [1180, 640]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${70 + i * 10}" fill="url(#jzGlow)" opacity="${r3(0.5 + 0.08 * Math.sin(t * 6 + i))}"/>`).join('');
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#120A12" opacity="0.3"/>`;
    s += `<circle cx="420" cy="420" r="900" fill="url(#jzGlow)" opacity="${r3(0.35 + 0.25 * vira)}"/>`;
    const S = 2.45;
    s += fig({ x: 880, y: 500 + 398 * S, s: S, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, hx: lerp(-34, 0, vira), hy: lerp(6, 0, vira), tilt: lerp(-8, 2, vira),
      face: { liner: [1, 1], look: [lerp(-1, 0.04, vira), lerp(0.1, -0.02, vira)], lid: lerp(0.15, 0.42, vira), smirk: lerp(0, 1, vira), curve: lerp(-0.05, 0.4, vira), brow: [[lerp(0, 0.2, vira), 0.1], [lerp(0, -0.4, vira), lerp(0.1, 0.7, vira)]], blink: t > tJ - 0.3 ? 0 : piscar(t, 2.4), glint: Math.sin(prog(t, tJ - 0.05, tJ + 0.55) * PI), ear: Math.sin(t * 3) * 3 },
      armL: { to: [-110, -150] }, armR: { to: [110, -150] } }).tudo;
    // a sombra do lado direito do rosto, que sai quando ela vira
    const id = 'b1s' + (UID++);
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0.42" stop-color="#0A0408" stop-opacity="0"/><stop offset="0.62" stop-color="#0A0408" stop-opacity="0.78"/></linearGradient><rect x="-600" y="-500" width="3200" height="2200" fill="url(#${id})" opacity="${r3(lerp(1, 0.4, vira))}"/>`;
    if (bate > 0) s += `<circle cx="880" cy="${f1(500 - 176 * S)}" r="${f1(200 + 300 * prog(t, tJ, tJ + 0.6))}" fill="url(#jzGlowW)" opacity="${r3(0.6 * (1 - prog(t, tJ, tJ + 0.6)))}"/>`;
    const [tx, ty] = tremor(t, tJ, 8, 0.3);
    return out(cam(s, 900, 520, 1.0 + 0.03 * prog(t, a, b) + 0.025 * bate, tx, ty), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 7. Sidom à beira-mar; o casamento
  // Etbaal no trono, a jovem Jezabel ao lado; em "de fora de Israel" a câmera corre para o porto e os navios.
  function navio(x, y, s, t, cor = '#7A563B', vela = '#EFE6D8') {
    const bob = Math.sin(t * 1.7 + x) * 4, rock = Math.sin(t * 1.3 + x) * 1.6;
    const v = `<path d="M -200 -470 Q -40 -500 120 -470 Q 150 -320 110 -170 Q -40 -150 -190 -170 Q -230 -320 -200 -470 Z" fill="${vela}" ${stk(7)}/><path d="M -196 -380 Q -40 -400 128 -380 M -206 -270 Q -40 -290 128 -270" stroke="#B4472C" stroke-width="18" fill="none"/><path d="M -40 -520 L 40 -540 L -40 -560 Z" fill="#8E2F45" ${stk(5)}/>`;
    return barco(x, y, s, { mast: true, t, fill: cor }) + `<g transform="translate(${f1(x)} ${f1(y + bob)}) rotate(${f1(rock)}) scale(${r3(s)})">${v}</g>`;
  }
  function scSidom(t) {
    const a = at(7), b = T78, tF = wordTime(7, 'foreign') - 0.2;
    let s = ceu('dia', t) + `<path d="M 1500 612 Q 1800 540 2100 560 Q 2300 570 2500 612 Z" fill="#B9A27A" ${stk(5)}/>`;
    for (let i = 0; i < 6; i++) s += rect(1720 + i * 70, 560 - (i % 3) * 22, 52, 40 + (i % 3) * 22, '#E8D9BC', stk(4));
    s += mar(t, 610, 'day') + passaros(t, 5, 180, 17, '#5A5A60');
    s += navio(1350, 740, 0.42, t) + navio(1760, 690, 0.3, t + 2, '#6B4A33') + navio(980, 660, 0.2, t + 4);
    // o terraço: balaustrada, piso e duas colunas nas bordas
    s += rect(-560, 790, 3040, 26, '#E8DFD0', stk(5));
    for (let i = 0; i < 32; i++) s += `<path d="M ${-540 + i * 96} 816 Q ${-560 + i * 96} 840 ${-540 + i * 96} 868 L ${-500 + i * 96} 868 Q ${-480 + i * 96} 840 ${-500 + i * 96} 816 Z" fill="#E8DFD0" ${stk(4)}/>`;
    s += rect(-560, 868, 3040, 700, '#E2D6C2') + `<line x1="-560" y1="868" x2="2480" y2="868" ${stk(6)}/>`;
    for (let i = -8; i <= 10; i++) s += `<line x1="${960 + i * 200}" y1="868" x2="${960 + i * 520}" y2="1480" stroke="#C9BBA6" stroke-width="4"/>`;
    [40, 2200].forEach((x) => { s += `<rect x="${x - 70}" y="-500" width="140" height="1380" fill="#EFE6D8" ${stk(7)}/><rect x="${x + 20}" y="-496" width="46" height="1372" fill="#000" opacity="0.08"/><rect x="${x - 90}" y="850" width="180" height="40" rx="8" fill="#D9CDB8" ${stk(6)}/>`; });
    // o trono de Etbaal
    const TX = 560;
    s += `<path d="M ${TX - 190} 930 L ${TX + 190} 930 L ${TX + 170} 890 L ${TX - 170} 890 Z" fill="#8A6642" ${stk(6)}/>`;
    s += `<path d="M ${TX - 120} 890 L ${TX - 120} 420 C ${TX - 120} 330 ${TX + 120} 330 ${TX + 120} 420 L ${TX + 120} 890 Z" fill="url(#jzGold)" ${stk(7)}/><path d="M ${TX - 90} 890 L ${TX - 90} 440 C ${TX - 90} 370 ${TX + 90} 370 ${TX + 90} 440 L ${TX + 90} 890 Z" fill="#5A2E6B" ${stk(5)}/>`;
    s += [-1, 1].map((sd) => `<rect x="${TX + sd * 140 - 30}" y="730" width="60" height="160" rx="12" fill="url(#jzGold)" ${stk(6)}/><circle cx="${TX + sd * 140}" cy="730" r="32" fill="url(#jzGold)" ${stk(6)}/>`).join('');
    const olhaMar = E.inOut(prog(t, tF - 0.4, tF + 0.1));
    s += fig({ x: TX, y: 905, s: 0.92, c: ETBAAL, t, bob: Math.sin(t * 1.8) * 2, tilt: 3 * olhaMar,
      face: { look: [lerp(0.6, 0.9, olhaMar), lerp(0, -0.1, olhaMar)], lid: 0.3, curve: 0.25, blink: piscar(t, 0.3), brow: [[0.1, 0.1], [0.1, 0.1]] },
      armL: { to: [-150, -200], hand: 'fist', prop: (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 100)}" x2="${f1(x)}" y2="${f1(y - 260)}" ${stk(13)}/><line x1="${f1(x)}" y1="${f1(y + 100)}" x2="${f1(x)}" y2="${f1(y - 260)}" stroke="#E4B750" stroke-width="7"/><circle cx="${f1(x)}" cy="${f1(y - 270)}" r="20" fill="url(#jzGold)" ${stk(4)}/>`, propBack: true },
      armR: { to: [lerp(120, 200, olhaMar), lerp(-150, -300, olhaMar)], hand: olhaMar > 0.4 ? 'open' : 'mitt', front: true } }).tudo;
    s += fig({ x: 830, y: 915, s: 0.86, c: JEZ, t, crown: false, bob: Math.sin(t * 2.1) * 2, tilt: -3 + 5 * olhaMar,
      face: { look: [lerp(-0.6, 0.9, olhaMar), lerp(0, -0.1, olhaMar)], curve: 0.3, smirk: 0.4, lid: 0.15, blink: piscar(t, 1.5), liner: [0.7, 0.7], ear: Math.sin(t * 2) * 4 },
      armL: { to: [-100, -150] }, armR: { to: [100, -150] } }).tudo;
    const p = E.inOut(prog(t, wordTime(7, 'king') + 0.1, b));
    return out(olhar(s, lerp(720, 1360, p), lerp(600, 560, p), lerp(1.18, 1.04, p)), { vig: 0.8 });
  }
  const T78 = pw(7, 'And', -0.12);                                // corte para o casamento: "E se casou"
  function scCasamento(t) {
    const a = T78, b = at(8), tA = wordTime(7, 'Ahab') - 0.1;
    let s = ceu('dia', t);
    s += muro(-560, 250, 2480, 790, MURO, 33, 80) + `<path d="M -560 250 L 2480 250" ${stk(6)}/>`;
    for (let i = 0; i < 18; i++) s += rect(-540 + i * 170, 196, 96, 58, MURO.base, stk(6));
    s += bandeira(330, 300, 160, t, '#8E2F45') + bandeira(1560, 300, 160, t + 1, '#8E2F45') + palmeira(140, 800, 0.75, t) + palmeira(1800, 800, 0.8, t + 2);
    s += rect(-560, 790, 3040, 760, '#E2CBB0') + `<line x1="-560" y1="790" x2="2480" y2="790" ${stk(6)}/>`;
    // os convidados dos dois lados, jogando pétalas
    const joga = (i, tt) => 0.3 + 0.3 * Math.sin(tt * 4 + i * 1.3);        // bracos do figP: 0 = erguidos, 1 = baixos
    for (let i = 0; i < 7; i++) { const xl = 120 + i * 70, xr = 1800 - i * 70, y = 900 + (i % 2) * 26; s += figP(xl, y, 0.72, POVO(i), t, { bracos: joga(i, t), olhar: 0.9, bob: Math.sin(t * 5 + i) * 3 }) + figP(xr, y, 0.72, POVO(i + 7), t, { bracos: joga(i + 3, t), olhar: -0.9, bob: Math.sin(t * 5 + i + 1) * 3, flip: true }); }
    // o dossel
    const dos = `<path d="M 640 300 L 1280 300 L 1300 372 ${Array.from({ length: 8 }, (_, k) => `Q ${1300 - k * 82.5 - 41} 410 ${1300 - (k + 1) * 82.5} 372`).join(' ')} Z" fill="#4B3A6B" ${stk(6)}/><path d="M 620 300 L 1300 300" ${stk(10)}/>` + Array.from({ length: 9 }, (_, k) => `<circle cx="${620 + k * 85}" cy="${f1(392 + Math.sin(t * 3 + k) * 3)}" r="9" fill="url(#jzGold)" ${stk(3)}/>`).join('');
    const postes = [660, 1260].map((x) => `<line x1="${x}" y1="960" x2="${x}" y2="300" ${stk(17)}/><line x1="${x}" y1="960" x2="${x}" y2="300" stroke="#C9A77E" stroke-width="9" stroke-linecap="round"/>`).join('');
    s += postes + dos;
    // o casal de mãos dadas; em "Acabe" ele sorri bobo para nós, ela sorri de canto
    const vira = E.inOut(prog(t, tA, tA + 0.3)), olham = E.inOut(prog(t, a + 0.2, a + 0.6));
    const AK = { x: 850, y: 930, s: 0.95 }, JZ = { x: 1080, y: 930, s: 0.92 };
    const mao = [966, 760];
    s += fig({ ...AK, c: ACABE, t, bob: Math.sin(t * 2.4) * 2, tilt: lerp(lerp(0, 5, olham), -2, vira),
      face: { look: [lerp(lerp(0, 0.9, olham), 0, vira), lerp(0, 0.05, vira)], curve: lerp(0.4, 0.7, vira), eyes: vira > 0.6 ? 'feliz' : null, open: vira > 0.6 ? 0.3 : 0, mw: 30, blink: piscar(t, 0.8), brow: [[-0.2, 0.4], [-0.2, 0.4]] },
      armL: { to: [-110, -150] }, armR: { to: local(AK, mao[0], mao[1]), hand: 'mitt', front: true } }).tudo;
    s += fig({ ...JZ, c: JEZ, t, crown: true, bob: Math.sin(t * 2.2) * 2, tilt: lerp(-4, 2, vira),
      face: { liner: [1, 1], look: [lerp(lerp(0, -0.9, olham), 0.1, vira), 0], lid: lerp(0.2, 0.42, vira), smirk: lerp(0.3, 1, vira), curve: lerp(0.3, 0.4, vira), blink: piscar(t, 2.0), brow: [[0, 0.1], [lerp(0, -0.35, vira), lerp(0.1, 0.55, vira)]], ear: Math.sin(t * 2) * 5 },
      armL: { to: local(JZ, mao[0] + 10, mao[1] + 4), hand: 'mitt' }, armR: { to: [110, -150] } }).tudo;
    // as pétalas caindo
    const r = rng(61);
    for (let i = 0; i < 70; i++) { const x0 = 300 + r() * 1320, sp = 160 + r() * 120, ph = r(), y = ((ph * 1300 + t * sp) % 1300) - 200, x = x0 + Math.sin(t * 2 + i) * 40, a2 = t * 120 + i * 40; s += `<ellipse cx="0" cy="0" rx="11" ry="6" fill="${['#F2B8C6', '#FFFFFF', '#E4B750', '#F7CFD8'][i % 4]}" ${stk(2)} transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a2)})"/>`; }
    return out(cam(s, 960, 570, 1.04 + 0.06 * prog(t, a, b)), { vig: 0.8 });
  }

  // ---------------------------------------------------------------- 8. "E Acabe passou a adorar outro deus: Baal."
  // No templo de Baal (1 Kings 16:32), Acabe se ajoelha e se curva diante do altar com fumaça; em "outro deus" a câmera
  // sobe pela coluna sagrada de Baal (2 Kings 3:2), alta, sem rosto, e no "Baal" a luz do fogo acende o disco gravado no alto.
  // a coluna sagrada de Baal (2 Kings 3:2): pedra alta, sem rosto, com o disco e os chifres gravados no alto.
  // brilho (0 a 1): a luz do fogo acende a gravura no "Baal"
  function colunaBaal(x, base, s, t, brilho) {
    const P = '#8A7A6A', Pd = '#6E6052';
    let g = `<rect x="-210" y="-80" width="420" height="80" fill="${Pd}" ${stk(7)}/><rect x="-165" y="-150" width="330" height="74" fill="${P}" ${stk(7)}/>`;
    g += `<path d="M -112 -150 L -92 -880 Q 0 -1000 92 -880 L 112 -150 Z" fill="${P}" ${stk(8)}/><path d="M 30 -150 L 40 -900 Q 70 -880 92 -880 L 112 -150 Z" fill="#000" opacity="0.16"/>`;
    g += `<path d="M -112 -150 L -92 -880 Q 0 -1000 92 -880 L 112 -150 Z" fill="url(#jzShBody)"/>`;
    // faixas gravadas e marcas de fuligem do altar
    g += [-330, -360, -600, -630].map((y) => `<path d="M ${f1(-108 + (y + 150) * -0.027)} ${y} L ${f1(108 - (y + 150) * -0.027)} ${y}" stroke="${Pd}" stroke-width="6"/>`).join('');
    g += [-80, -40, 0, 40, 80].map((k) => `<path d="M ${k - 14} -480 l 14 -24 l 14 24" fill="none" stroke="${Pd}" stroke-width="5"/>`).join('');
    g += `<path d="M -90 -150 Q -60 -260 -86 -420 M 70 -150 Q 50 -230 80 -330" stroke="#3A2E28" stroke-width="22" fill="none" opacity="0.18" stroke-linecap="round"/>`;
    // o disco com os dois chifres, em relevo; a luz do fogo acende a gravura
    const k = clamp(brilho), cor = k > 0.05 ? '#FF9A4A' : Pd;
    if (k > 0.02) g += `<circle cx="0" cy="-790" r="${f1(150 + 60 * k)}" fill="url(#jzGlow)" opacity="${r3(0.85 * k)}"/>`;
    g += `<path d="M -66 -800 C -120 -830 -120 -900 -84 -930 C -96 -880 -80 -848 -40 -826 Z M 66 -800 C 120 -830 120 -900 84 -930 C 96 -880 80 -848 40 -826 Z" fill="#A89888" stroke="${cor}" stroke-width="5"/>`;
    g += `<circle cx="0" cy="-790" r="52" fill="#A89888" stroke="${cor}" stroke-width="6"/><circle cx="0" cy="-790" r="30" fill="none" stroke="${cor}" stroke-width="4"/>`;
    if (k > 0.05) g += `<circle cx="0" cy="-790" r="52" fill="#FFB86A" opacity="${r3(0.45 * k)}"/>`;
    return G(x, base, s, g);
  }
  function scBaal(t) {
    const a = at(8), b = at(9), tO = wordTime(8, 'another') - 0.1, tB = wordTime(8, 'Baal'), tAd = wordTime(8, 'worshiping') - 0.15;
    const TPL = { base: '#4A2C26', line: '#2E1A16' };
    let s = rect(-560, -500, 3040, 2200, '#3A2220') + muro(-560, -500, 2480, 800, TPL, 27, 96);
    [180, 1740].forEach((x) => { s += `<rect x="${x - 70}" y="-500" width="140" height="1320" fill="#6A4A3A" ${stk(7)}/><rect x="${x + 20}" y="-496" width="46" height="1310" fill="#000" opacity="0.2"/>`; });
    s += cortina(-120, -420, 220, 1240, t, '#7A2A2A') + cortina(1860, -420, 220, 1240, t + 1, '#7A2A2A', -1);
    s += rect(-560, 800, 3040, 760, '#2E1A18') + `<line x1="-560" y1="800" x2="2480" y2="800" ${stk(6)}/>`;
    for (let i = -6; i <= 8; i++) s += `<line x1="${1000 + i * 180}" y1="800" x2="${1000 + i * 520}" y2="1480" stroke="#1E100E" stroke-width="4" opacity="0.6"/>`;
    // braseiros dos dois lados da coluna
    [[760, 820], [1540, 820]].forEach(([x, y], k) => { s += `<path d="M ${x - 60} ${y - 120} L ${x + 60} ${y - 120} L ${x + 30} ${y - 60} L ${x - 30} ${y - 60} Z" fill="url(#jzBronze)" ${stk(5)}/><rect x="${x - 10}" y="${y - 62}" width="20" height="62" fill="url(#jzBronze)" ${stk(4)}/>` + flames(x, y - 120, 0.55, t, k + 3); });
    const olhos = E.out(prog(t, tB - 0.1, tB + 0.25));
    s += `<circle cx="1150" cy="300" r="900" fill="url(#jzGlow)" opacity="${r3(0.25 + 0.2 * olhos)}"/>`;
    s += colunaBaal(1150, 790, 0.86, t, olhos);
    s += `<ellipse cx="1150" cy="330" rx="330" ry="520" fill="url(#jzGlow)" opacity="${r3(0.22 + 0.25 * olhos)}"/>`;
    // o altar com fogo e fumaça
    s += `<rect x="1000" y="700" width="300" height="130" fill="#6E5E52" ${stk(7)}/><rect x="980" y="684" width="340" height="30" rx="6" fill="#7E6E60" ${stk(6)}/>` + `<g opacity="0.45">${smoke(1150, 680, t, 5, 5, 0.35, '#B8A8A0')}</g>` + flames(1150, 690, 1.0, t, 7);
    // Jezabel atrás, satisfeita, de braços cruzados
    const assente = Math.sin(prog(t, tAd, tAd + 0.7) * PI) * 8;
    s += fig({ x: 400, y: 900, s: 0.82, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, hy: assente, tilt: 3,
      face: { liner: [1, 1], lid: 0.42, smirk: 1, curve: 0.4, look: [0.9, -0.15], blink: piscar(t, 0.4), brow: [[0.2, 0.1], [-0.35, 0.55]] },
      armL: { to: [70, -196], front: true }, armR: { to: [-70, -206], front: true } }).tudo;
    // Acabe entra e se curva diante do altar, com as mãos abertas
    const anda = kf(t, [[a, 0], [tAd - 0.2, 1, E.out]]), ajoelha = E.inOut(prog(t, tAd - 0.15, tAd + 0.2)), curva = E.inOut(prog(t, tAd + 0.1, tAd + 0.55)), andando = anda < 0.97;
    const AK = { x: lerp(560, 850, anda), y: 905 + 92 * ajoelha, s: 0.86 };
    const fA = fig({ ...AK, c: ACABE, t, walk: andando ? t * 9 : null, lean: 26 * curva, tilt: 12 * curva, hy: 10 * curva, noShadow: true,
      face: { look: [0.8, lerp(0, 0.5, curva)], lid: 0.45 * curva, curve: 0.1, blink: piscar(t, 1.3), brow: [[-0.2, 0.3], [-0.2, 0.3]] },
      armL: { to: [lerp(-108, -40, curva), lerp(-150, -120, curva)], hand: curva > 0.5 ? 'open' : 'mitt' }, armR: { to: [lerp(108, 212, curva), lerp(-150, -404, curva)], hand: curva > 0.5 ? 'open' : 'mitt', front: true } });
    s += `<ellipse cx="${f1(AK.x + 30 * curva)}" cy="908" rx="140" ry="20" fill="#000" opacity="0.3"/>` + (ajoelha > 0.5 ? `<path d="M ${f1(AK.x - 120)} 912 Q ${f1(AK.x)} 860 ${f1(AK.x + 140)} 912 Z" fill="${ACABE.robe}" ${stk(6)}/>` : '');
    s += fA.tras + (ajoelha > 0.5 ? '' : fA.pes) + fA.corpo + fA.ombros + fA.cabeca + fA.bracoL + fA.bracoR;
    s += escuro(1150, 450, 1250, 0.5, '#100608');
    const sobe = E.inOut(prog(t, tO, tB + 0.2));
    const [tx, ty] = tremor(t, tB, 12, 0.4);
    return out(olhar(s, lerp(860, 1080, sobe), lerp(650, 390, sobe), lerp(1.38, 1.0, sobe), tx, ty), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 9. "...pressionado pela mulher."
  // Acabe no trono; Jezabel chega, cochicha no ouvido dele com a mão em concha; depois põe a mão no ombro dele e
  // empurra; ele afunda e assente como quem não tem escolha. A coroa entorta; ela endireita.
  const T9 = wt(9, 'evil') - 0.2;
  function cochicho(t) {
    const a = at(9), tV = wordTime(9, 'sold'), tR = wordTime(9, 'evil') - 0.3, tPr = wordTime(9, 'incited'), tMu = wordTime(9, 'wife');
    let s = salaoW(t, { janelas: 'tarde' });
    const chega = kf(t, [[a, 0], [a + 0.55, 1, E.out]]), inclina = E.inOut(prog(t, a + 0.4, a + 0.8));
    const empurra = E.inOut(prog(t, tR, tR + 0.35)), nod = prog(t, tPr - 0.05, tMu + 0.35), sim = Math.sin(nod * PI * 2) * (nod > 0 && nod < 1 ? 1 : 0);
    const arruma = 0, tap = t > tMu + 0.3 ? Math.max(0, Math.sin((t - tMu - 0.3) * 18)) * (1 - prog(t, tMu + 0.3, tMu + 0.95)) : 0;
    const AK = { x: 930, y: 880, s: 0.95, bob: Math.sin(t * 2) * 1.5 + 18 * empurra };
    const torta = lerp(0, -14, empurra) * (1 - arruma);
    const fA = fig({ ...AK, c: ACABE, t, squash: 0.03 * empurra, hy: 8 * empurra + 16 * sim, tilt: 2 + 6 * sim - 3 * inclina,
      face: { look: [lerp(0.1, 0.85, inclina), lerp(0, 0.1, inclina) + 0.25 * empurra + 0.3 * Math.max(0, sim)], wide: t > tV && t < tR ? 0.35 : 0, lid: 0.2 * empurra, curve: nod > 0 ? 0.3 : lerp(-0.1, -0.2, empurra), brow: [[-0.5, 0.6], [-0.5, 0.6]], blink: piscar(t, 0.3), sweat: t > tV, crownRot: torta, crownDy: -3 * empurra },
      armL: { to: [-150, -176], hand: 'mitt' }, armR: { to: [150, -176], hand: 'mitt' } });
    // Jezabel (à direita), inclinada até o ouvido dele
    const JZ = { x: lerp(1500, 1270, chega), y: 885, s: 0.93, lean: -15 * inclina, bob: Math.sin(t * 2.2) * 2 };
    const cochichando = t > a + 0.75 && t < tR;
    const ombro = [AK.x + 112 * AK.s, AK.y - 262 * AK.s + AK.bob];
    const mE = empurra > 0 || t > tR ? { to: local(JZ, ombro[0], ombro[1] - 14 * tap), hand: 'open', front: true, l1: 100, l2: 98 } : { to: [-100, -150] };
    const mD = cochichando ? { to: [62, -332], hand: 'open', front: true } : { to: [110, -150] };
    const fJ = fig({ ...JZ, c: JEZ, t, crown: true, walk: chega < 0.97 ? t * 9 : null, hx: -10 * inclina, hy: cochichando ? Math.abs(Math.sin(t * 9)) * 4 : 0, tilt: -8 * inclina,
      face: { liner: [1, 1], lid: 0.45, smirk: 1, curve: 0.35, look: [lerp(-0.4, -0.9, inclina), 0.2], blink: piscar(t, 2.6), brow: [[0.2, 0.1], [-0.35, 0.6]], mouth: cochichando ? 'o' : null, open: 0, ear: Math.sin(t * 3) * 4 },
      armL: mE, armR: mD });
    s += fA.tudo + fJ.tras + fJ.pes + fJ.corpo + fJ.ombros + fJ.cabeca + fJ.bracoR + fJ.bracoL;
    return s;
  }
  function scCochicho(t) { return out(cam(cochicho(t), 1060, 560, 1.18 + 0.06 * prog(t, at(9), T9)), { vig: 0.9 }); }
  function scEmpurra(t) { return out(cam(cochicho(t), 1050, 520, 1.75 + 0.08 * prog(t, T9, LIMITES[1])), { vig: 1.0 }); }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[0], b: T01, f: scChegam, ref: '2 Kings 9:35', cut: true, dark: true },
    { a: T01, b: at(1), f: scRostos, ref: null, cut: true, dark: true },
    { a: at(1), b: at(2), f: scSalao, ref: '2 Kings 9:36', cut: true, dark: true },
    { a: at(2), b: T23, f: scJeuResponde, ref: null, cut: true, dark: true },
    { a: T23, b: at(3), f: scProfeta, ref: '1 Kings 21:23', cut: true, dark: true },
    { a: at(3), b: T36, f: scGiesta, ref: '1 Kings 19:4', cut: true, dark: true },
    { a: T36, b: at(4), f: scNabote, ref: '1 Kings 21:3', cut: true, dark: true },
    { a: at(4), b: at(5), f: scTrono, ref: null, cut: true, dark: true },
    { a: at(5), b: T56, f: scMercado, ref: null, cut: true },
    { a: T56, b: at(6), f: scVendedor, ref: null, cut: true },
    { a: at(6), b: at(7), f: scJezabel, ref: null, cut: true, dark: true },
    { a: at(7), b: T78, f: scSidom, ref: '1 Kings 16:31', cut: true },
    { a: T78, b: at(8), f: scCasamento, ref: null, cut: true },
    { a: at(8), b: at(9), f: scBaal, ref: '1 Kings 16:32', cut: true, dark: true },
    { a: at(9), b: T9, f: scCochicho, ref: '1 Kings 21:25', cut: true, dark: true },
    { a: T9, b: LIMITES[1], f: scEmpurra, ref: null, cut: true, dark: true },
    // no curto recortado (layout foco) o gancho vem do corte.json, porque este, em 16:9, sai cortado na janela vertical
  ].map((c) => (c.a < fim(0) + 0.35 && !(typeof FOCO !== 'undefined' && FOCO) ? { ...c, f: (t) => { const r = c.f(t); return { svg: r.svg + ganchoTxt(t, 'WHY COULD NO ONE|BURY JEZEBEL?'), html: r.html || '' }; } } : c));
  // efeitos no instante da animação: [t, nome, volume, duração (ambiente)]
  const som = [
    [0, 'abertura', 0.7], [0, 'grilos', 0.45, 5.6], [0.1, 'tocha', 0.5, 5.4], [0.3, 'passos_terra', 0.55], [1.0, 'rosnado', 0.2],
    [pw(0, 'skull', -0.02), 'tambor', 0.55], [pw(0, 'hands', 0.12), 'pano', 0.45],
    [at(1) + 0.05, 'corrida', 0.5], [at(1) + 0.38, 'comer', 0.4],
    [T23, 'whoosh2', 0.5], [wt(2, 'More') - 0.12, 'vento_a', 0.45, 2.2], [wt(2, 'More'), 'folhas', 0.4],
    [at(3), 'vento_a', 0.4, 3.0], [pw(3, 'die', 0.33), 'baque', 0.18],
    [T36, 'passaros', 0.3, 2.9], [T36 + 0.6, 'moedas', 0.45],
    [at(4) + 0.15, 'sino_grave', 0.3],
    [at(5), 'multidao', 0.4, 5.0], [at(5) + 0.3, 'passos_b', 0.4], [TK, 'baque', 0.6],
    [pw(6, 'Jezebel', -1.42), 'sugada', 0.45], [pw(6, 'Jezebel', -0.02), 'slam', 0.75],
    [at(7), 'passaros', 0.35, 2.9], [at(7), 'brisa', 0.3, 2.9], [T78, 'multidao', 0.35, 2.8],
    [at(8), 'fogo', 0.45, 3.6], [pw(8, 'Baal', -0.02), 'tambor', 0.75],
    [at(9) + 0.05, 'passos_b', 0.35], [pw(9, 'evil', -0.3), 'pano', 0.45], [pw(9, 'wife', 0.35), 'pano', 0.25],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 2
// Bloco 2: primeira cena (os profetas perseguidos, os cem escondidos, o banquete de Baal, Elias) e a segunda
// cena (o monte Carmelo: o desafio, o clamor dos profetas de Baal, o fogo do Senhor, o fim deles, o recado).
// Frases 10 a 24 (1 Kings 18:4 a 19:2). Cobre de LIMITES[1] a LIMITES[2].
const BLOCO_2 = (() => {
  // ================================================================ utilidades
  // câmera: o ponto (wx, wy) do mundo fica no centro do quadro, com zoom z e tremor sh
  const V = (s, wx, wy, z = 1, sh = [0, 0]) => cam(s, wx, wy, z, 960 - wx + sh[0], 540 - wy + sh[1]);
  const hx2 = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { k = clamp(k); const A = hx2(a), B = hx2(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  // onde fica, no quadro, um ponto do boneco (coordenadas do boneco), com o mesmo andar, inclinação e balanço do fig
  const ponto = (o, lx, ly) => { const sw = o.walk == null ? 0 : Math.sin(o.walk), bob = (o.bob || 0) - (o.walk == null ? 0 : Math.abs(sw) * 13), ln = ((o.lean || 0) + (o.walk == null ? 0 : sw * 4.5)) * PI / 180, sc = o.s || 1, px = lx * sc * (o.flip ? -1 : 1), py = (ly + bob) * sc; return [o.x + px * Math.cos(ln) - py * Math.sin(ln), o.y + px * Math.sin(ln) + py * Math.cos(ln)]; };
  const glow = (x, y, r, op, id = 'jzGlow') => OP(op, `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(1, r))}" fill="url(#${id})"/>`);
  // silhueta escura (o jzSil do boneco-lib.js trabalha em linearRGB e sai claro demais contra o céu)
  const SIL = (inner) => `<g filter="url(#b2Sil)">${inner}</g>`;
  const blur = (inner, n = 7) => `<g filter="url(#jzBlur${n})">${inner}</g>`;
  // clarão de tela inteira (fora da câmera)
  const clarao = (t, t0, d = 0.35, op = 0.9, c = '#FFF8E8') => { const k = op * (1 - prog(t, t0, t0 + d)); return t >= t0 && k > 0.005 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(k)}"/>` : ''; };
  const escuro = (op, c = '#0E0A16') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${c}" opacity="${r3(op)}"/>` : '');
  // céu largo (para as panorâmicas), com os mesmos degradês do comum.js
  const ceuLargo = (id, op = 1) => OP(op, `<rect x="-2600" y="-600" width="8200" height="2300" fill="url(#${id})"/>`);
  // degradês só deste bloco
  const DEFS2 = `<defs>
    <filter id="b2Sil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.09  0 0 0 0 0.04  0 0 0 0 0.06  0 0 0 1 0"/></filter>
    <linearGradient id="b2Baixo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF8A2A" stop-opacity="0.62"/><stop offset="0.55" stop-color="#FF8A2A" stop-opacity="0.12"/><stop offset="1" stop-color="#FF8A2A" stop-opacity="0"/></linearGradient>
    <linearGradient id="b2Col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF5A10" stop-opacity="0"/><stop offset="0.22" stop-color="#FF7A2A" stop-opacity="0.7"/><stop offset="0.4" stop-color="#FFC04A"/><stop offset="0.5" stop-color="#FFFBEA"/><stop offset="0.6" stop-color="#FFC04A"/><stop offset="0.78" stop-color="#FF7A2A" stop-opacity="0.7"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></linearGradient>
    <radialGradient id="b2Fogo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4C8" stop-opacity="0.95"/><stop offset="0.35" stop-color="#FFB040" stop-opacity="0.7"/><stop offset="1" stop-color="#FF5A10" stop-opacity="0"/></radialGradient>
    <linearGradient id="b2Rio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D98A6A"/><stop offset="0.35" stop-color="#7A6A8A"/><stop offset="1" stop-color="#3E4A6E"/></linearGradient>
  </defs>`;
  const O = (svg, o = {}) => out(DEFS2 + svg, o);

  // ================================================================ peças deste bloco
  // a chama da tocha (em qualquer escala)
  const chamaTocha = (x, y, t, k = 1) => `<path d="M ${f1(x)} ${f1(y)} C ${f1(x - 30 * k)} ${f1(y - 34 * k)} ${f1(x - 4 * k)} ${f1(y - 70 * k)} ${f1(x + Math.sin(t * 9) * 6 * k)} ${f1(y - (110 + Math.sin(t * 15) * 10) * k)} C ${f1(x + 24 * k)} ${f1(y - 60 * k)} ${f1(x + 32 * k)} ${f1(y - 30 * k)} ${f1(x)} ${f1(y)} Z" fill="#FFB43C" ${stk(5 * k)}/><path d="M ${f1(x)} ${f1(y - 6 * k)} C ${f1(x - 12 * k)} ${f1(y - 26 * k)} ${f1(x)} ${f1(y - 46 * k)} ${f1(x + 2 * k)} ${f1(y - 64 * k)} C ${f1(x + 12 * k)} ${f1(y - 42 * k)} ${f1(x + 12 * k)} ${f1(y - 24 * k)} ${f1(x)} ${f1(y - 6 * k)} Z" fill="#FFF0B3"/>`;
  // lança na mão (prop): a haste inclinada para a frente
  const lanca = (ang = -60) => (x, y) => { const a = ang * PI / 180, dx = Math.cos(a), dy = Math.sin(a); return `<line x1="${f1(x - dx * 120)}" y1="${f1(y - dy * 120)}" x2="${f1(x + dx * 300)}" y2="${f1(y + dy * 300)}" ${stk(14)}/><line x1="${f1(x - dx * 120)}" y1="${f1(y - dy * 120)}" x2="${f1(x + dx * 300)}" y2="${f1(y + dy * 300)}" stroke="#7A5A3A" stroke-width="6" stroke-linecap="round"/><path d="M ${f1(x + dx * 290 - dy * 14)} ${f1(y + dy * 290 + dx * 14)} L ${f1(x + dx * 350)} ${f1(y + dy * 350)} L ${f1(x + dx * 290 + dy * 14)} ${f1(y + dy * 290 - dx * 14)} Z" fill="#C9C2B6" ${stk(4)}/>`; };
  // cajado na mão (prop): de pé, um pouco inclinado
  const cajadoP = (inc = 6) => (x, y) => { const a = (90 + inc) * PI / 180, dx = Math.cos(a), dy = Math.sin(a); const x0 = x - dx * 330, y0 = y - dy * 330, x1 = x + dx * 200, y1 = y + dy * 200; return `<path d="M ${f1(x1)} ${f1(y1)} L ${f1(x0)} ${f1(y0)} q ${f1(-8 + inc)} -40 -36 -34" fill="none" ${stk(17)}/><path d="M ${f1(x1)} ${f1(y1)} L ${f1(x0)} ${f1(y0)} q ${f1(-8 + inc)} -40 -36 -34" fill="none" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/>`; };
  // cajado caído no chão
  const cajadoChao = (x, y, s, rot) => G(x, y, s, `<path d="M -220 0 L 200 0 q 40 -4 38 -40" fill="none" ${stk(17)}/><path d="M -220 0 L 200 0 q 40 -4 38 -40" fill="none" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/>`, rot);
  // cesto com pães
  const cesto = (x, y, s) => G(x, y, s, `<path d="M -70 -50 L 70 -50 L 56 20 Q 0 34 -56 20 Z" fill="#B8864A" ${stk(5)}/>` + [-34, 0, 34].map((xx) => `<path d="M ${xx} -46 L ${xx + 4} 22" stroke="#8A5A2E" stroke-width="4"/>`).join('') + `<path d="M -64 -18 Q 0 -8 64 -18 M -60 6 Q 0 16 60 6" fill="none" stroke="#8A5A2E" stroke-width="4"/>` + paoSvg(-26, -56, 0.62) + paoSvg(24, -60, 0.6) + paoSvg(0, -74, 0.55) + `<path d="M -66 -50 Q 0 -150 66 -50" fill="none" ${stk(7)}/><path d="M -66 -50 Q 0 -150 66 -50" fill="none" stroke="#B8864A" stroke-width="3"/>`);
  // corvo voando (de lado, para a direita); bate = fase da asa
  function corvo(x, y, s, bate, flip = false) {
    const fl = Math.sin(bate), c = '#16121A';
    const asa = (k) => `<path d="M -10 -6 C -30 ${f1(-40 * fl * k - 14)} -70 ${f1(-54 * fl * k - 18)} -96 ${f1(-30 * fl * k - 10)} C -60 ${f1(-18 * fl * k)} -34 -2 -10 6 Z" fill="${c}"/>`;
    return G(x, y, s * (flip ? -1 : 1), asa(0.7) + `<ellipse cx="0" cy="0" rx="40" ry="15" fill="${c}"/><circle cx="38" cy="-6" r="12" fill="${c}"/><path d="M 48 -8 L 68 -2 L 48 2 Z" fill="${c}"/><path d="M -36 -2 L -66 -12 L -62 6 Z" fill="${c}"/>` + asa(1), 0, s);
  }
  // línguas de fogo (fogueira): base em y, largura w, altura h
  const lingua = (x, y, w, h, lean, fill) => `<path d="M ${f1(x - w)} ${f1(y)} C ${f1(x - w)} ${f1(y - h * 0.45)} ${f1(x - w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + lean)} ${f1(y - h)} C ${f1(x + w * 0.4 + lean * 0.5)} ${f1(y - h * 0.7)} ${f1(x + w)} ${f1(y - h * 0.45)} ${f1(x + w)} ${f1(y)} Q ${f1(x)} ${f1(y + w * 0.3)} ${f1(x - w)} ${f1(y)} Z" fill="${fill}"/>`;
  function fogueira(x, y, w, h, t, seed, o = {}) {
    const r = rng(seed), n = o.n || 7, vento = o.vento || 0;
    let g = o.semHalo ? '' : glow(x, y - h * 0.4, Math.max(w, h) * 0.9 * (o.halo || 1), Math.min(0.9, 0.55 * (o.halo || 1)) * (o.op ?? 1), 'b2Fogo');
    for (let k = 0; k < n; k++) {
      const u = n === 1 ? 0.5 : k / (n - 1), ph = r() * 6.28, sp = 7 + r() * 6;
      const hh = h * (0.5 + 0.5 * Math.sin(0.15 + u * 0.7 * PI + 0.15 * PI)) * (0.82 + 0.12 * Math.sin(t * sp + ph) + 0.07 * Math.sin(t * sp * 2.3 + ph));
      const xx = x + (u - 0.5) * w * 0.9 + Math.sin(t * 5 + ph) * w * 0.015, ww = (w / n) * 0.95;
      const ln = Math.sin(t * sp * 0.7 + ph) * ww * 0.5 + vento * hh * 0.3;
      g += lingua(xx, y, ww, hh, ln, '#E8502A') + lingua(xx, y, ww * 0.68, hh * 0.74, ln * 0.8, '#FF9A3C') + lingua(xx, y, ww * 0.36, hh * 0.46, ln * 0.6, '#FFE27A');
    }
    return OP(o.op ?? 1, g);
  }
  // coluna de fogo do céu: de y0 a y1, largura w no pé, intensidade k
  function colunaFogo(cx, y0, y1, w, t, k = 1) {
    if (k <= 0.01 || y1 <= y0 + 10) return '';
    let s = OP(0.55 * k, `<rect x="${f1(cx - w * 1.5)}" y="${f1(y0)}" width="${f1(w * 3)}" height="${f1(y1 - y0)}" fill="url(#b2Col)"/>`);
    const borda = (side, ww, amp, sp) => { const a = []; for (let y = y0; y <= y1 + 1; y += 26) { const u = (y - y0) / Math.max(1, y1 - y0), half = (ww * (0.6 + 0.4 * u)) / 2; a.push([cx + side * (half + amp * Math.sin(y * 0.017 + t * sp) + amp * 0.5 * Math.sin(y * 0.047 - t * sp * 1.6 + side)), y]); } return a; };
    const poly = (ww, amp, sp) => { const L = borda(-1, ww, amp, sp), R = borda(1, ww, amp, sp).reverse(); return 'M ' + L.concat(R).map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L ') + ' Z'; };
    s += OP(k, `<path d="${poly(w, 24, 9)}" fill="#FF6A13"/><path d="${poly(w * 0.72, 18, 11)}" fill="#FFB43C"/><path d="${poly(w * 0.44, 12, 13)}" fill="#FFE9A8"/><path d="${poly(w * 0.2, 6, 15)}" fill="#FFFFFF"/>`);
    // riscos descendo dentro da coluna
    const r = rng(611);
    let rs = '';
    for (let i = 0; i < 14; i++) { const ox = (r() - 0.5) * w * 0.7, sp = 1800 + r() * 1400, L = 80 + r() * 140, y = y0 + (((r() * (y1 - y0) + t * sp) % Math.max(1, y1 - y0)) + (y1 - y0)) % Math.max(1, y1 - y0); rs += `<line x1="${f1(cx + ox)}" y1="${f1(y - L)}" x2="${f1(cx + ox)}" y2="${f1(Math.min(y, y1))}" stroke="#FFFFFF" stroke-width="${f1(3 + r() * 4)}" stroke-linecap="round" opacity="${r3(0.6 * k)}"/>`; }
    return s + rs;
  }
  // poeira e capim levados pelo vento (da esquerda para a direita)
  const poeiraVento = (t, y0, y1, n, seed, cor, sp = 700) => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const y = y0 + r() * (y1 - y0), x = ((((r() * 3200 + t * sp * (0.6 + r() * 0.8)) % 3200) + 3200) % 3200) - 640, w = 8 + r() * 14; g += `<path d="M ${f1(x)} ${f1(y + Math.sin(t * 3 + i) * 12)} q ${f1(w)} -5 ${f1(w * 2)} 0" stroke="${cor}" stroke-width="${f1(2.5 + r() * 3)}" fill="none" stroke-linecap="round" opacity="${r3(0.3 + 0.4 * r())}"/>`; } return g; };
  // centelhas que sobem (brasas), saindo de uma base larga
  const centelhas = (cx, base, t, n, seed, w, alt = 700, op = 1) => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const off = r(), sp = 0.35 + r() * 0.4, sx = (r() - 0.5) * w, ph = (t * sp + off) % 1; const x = cx + sx + Math.sin(t * 3 + i) * 22 + ph * 60 * (r() - 0.3), y = base - ph * alt; g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2.5 + r() * 4)}" fill="${i % 3 ? '#FFC04A' : '#FFF0B3'}" opacity="${r3((1 - ph) * op)}"/>`; } return g; };
  // fumaça escura que sobe
  const fumaca = (cx, base, t, n, seed, w, op = 0.5, c = '#3A2E30') => { const r = rng(seed); let g = ''; for (let i = 0; i < n; i++) { const off = r(), sp = 0.14 + r() * 0.08, sx = (r() - 0.5) * w, ph = (t * sp + off) % 1; g += `<circle cx="${f1(cx + sx + ph * 160 + Math.sin(t * 0.8 + i) * 20)}" cy="${f1(base - ph * 820)}" r="${f1(50 + ph * 170)}" fill="${c}" opacity="${r3((1 - ph) * op * Math.min(1, ph * 6))}"/>`; } return g; };

  // pedra irregular (bloco de altar): centro x, base by
  function pedraP(cx, by, w, h, seed, fill, lw = 5, ol = OL) {
    const r = rng(seed), j = (a) => f1((r() - 0.5) * a * 1.8);
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = by - h, y1 = by, k = 18;
    return `<path d="M ${f1(x0 + k)} ${f1(y1 + j(4))} Q ${f1(x0 + j(6))} ${f1(y1)} ${f1(x0 + j(6))} ${f1(y1 - k)} L ${f1(x0 + j(8))} ${f1(y0 + k)} Q ${f1(x0 + j(4))} ${f1(y0)} ${f1(x0 + k)} ${f1(y0 + j(6))} L ${f1(x1 - k)} ${f1(y0 + j(6))} Q ${f1(x1 + j(4))} ${f1(y0)} ${f1(x1 + j(6))} ${f1(y0 + k)} L ${f1(x1 + j(8))} ${f1(y1 - k)} Q ${f1(x1 + j(4))} ${f1(y1)} ${f1(x1 - k)} ${f1(y1 + j(4))} Z" fill="${fill}" ${stk(lw, ol)}/>`;
  }
  // o novilho deitado sobre a lenha (sem sangue); queima 0 a 1 (escurece, vira cinza e some)
  function novilho(x, y, s, o = {}) {
    const q = o.queima || 0;
    if (q >= 1) return '';
    const col = q < 0.55 ? mix('#9A5A36', '#24150F', q / 0.55) : mix('#24150F', '#6E655C', (q - 0.55) / 0.45);
    const dk = shade(col, 0.8), sy = 1 - 0.6 * E.in(clamp((q - 0.6) / 0.4)), op = 1 - clamp((q - 0.82) / 0.18);
    let g = [-96, -44, 60, 112].map((lx) => `<rect x="${lx - 17}" y="-36" width="34" height="40" rx="16" fill="${dk}" ${stk(5)}/>`).join('');
    g += `<path d="M -156 -70 C -192 -66 -198 -36 -188 -10" fill="none" ${stk(10)}/><path d="M -156 -70 C -192 -66 -198 -36 -188 -10" fill="none" stroke="${col}" stroke-width="4"/>`;
    g += `<path d="M -160 -40 C -170 -112 -100 -142 -10 -140 C 80 -142 150 -120 158 -58 C 162 -16 130 0 90 0 L -120 0 C -150 0 -160 -16 -160 -40 Z" fill="${col}" ${stk(6)}/>`;
    if (q < 0.45) g += `<ellipse cx="-40" cy="-98" rx="40" ry="20" fill="#E8DCC0" opacity="${r3(0.85 * (1 - q / 0.45))}"/><path d="M -150 -64 C -120 -120 40 -132 120 -100" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${r3(0.25 * (1 - q / 0.45))}"/>`;
    g += `<path d="M 120 -88 C 140 -124 200 -130 230 -106 C 252 -86 248 -48 222 -38 C 196 -30 156 -36 136 -52 Z" fill="${col}" ${stk(6)}/>`;
    g += `<path d="M 166 -118 q -16 -28 4 -44 M 206 -120 q 6 -30 28 -34" fill="none" ${stk(10)}/><path d="M 166 -118 q -16 -28 4 -44 M 206 -120 q 6 -30 28 -34" fill="none" stroke="${mix('#E8DCC0', '#3A3030', q)}" stroke-width="4" stroke-linecap="round"/>`;
    g += `<path d="M 194 -88 q 8 5 16 0" fill="none" ${stk(4)}/><ellipse cx="236" cy="-62" rx="14" ry="16" fill="${shade(col, 1.12)}" ${stk(4)}/>`;
    return OP(op, `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s * (o.flip ? -1 : 1))} ${r3(s * sy)})">${g}</g>`);
  }
  // lenha empilhada; queima 0 a 1 (carvão, brasa e desaba)
  function lenha(x, y, s, o = {}) {
    const q = o.queima || 0, col = mix('#9A6A3E', '#2A1810', clamp(q * 1.5)), anel = mix('#E0BC84', '#3A2014', clamp(q * 1.5));
    const sy = 1 - 0.7 * E.in(clamp((q - 0.55) / 0.45)), br = clamp((q - 0.15) / 0.4) * (1 - 0.6 * clamp((q - 0.85) / 0.15));
    const tora = (cx, cy, w, h, rot) => `<g transform="translate(${cx} ${cy}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${col}" ${stk(5)}/><ellipse cx="${w / 2 - h * 0.3}" cy="0" rx="${f1(h * 0.3)}" ry="${f1(h / 2 - 3)}" fill="${anel}" ${stk(4)}/>` +
      (br > 0.01 ? `<path d="M ${f1(-w * 0.36)} ${f1(-h * 0.08)} l ${f1(w * 0.12)} ${f1(h * 0.2)} l ${f1(w * 0.1)} ${f1(-h * 0.22)} l ${f1(w * 0.14)} ${f1(h * 0.18)} l ${f1(w * 0.12)} ${f1(-h * 0.14)}" fill="none" stroke="#FF8A2A" stroke-width="6" stroke-linecap="round" opacity="${r3(br)}"/>` : '') + `</g>`;
    let g = '';
    [[-128, -20, 290, 40, 2], [126, -22, 290, 40, -3], [0, -58, 430, 38, 1], [-74, -94, 270, 36, -2], [92, -94, 250, 36, 3]].forEach(([cx, cy, w, h, r]) => { g += tora(cx, cy, w, h, r); });
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)} ${r3(s * sy)})">${g}</g>`;
  }
  // as doze pedras (1 Kings 18:31), em três fileiras de quatro
  const P12 = (() => { const r = rng(1218), a = []; for (let row = 0; row < 3; row++) { const ws = [0, 1, 2, 3].map(() => 0.8 + r() * 0.4), tot = ws.reduce((x, y) => x + y, 0); let x = -260 + (row === 1 ? 14 : -8); ws.forEach((w, i) => { const ww = (520 * w) / tot; a.push({ x: x + ww / 2, y: -row * 70 - (r() - 0.5) * 6, w: ww - 4, h: 66 + r() * 14, seed: 300 + row * 10 + i, cr: r(), cor: ['#A39A8E', '#968C80', '#ADA294', '#9A9286'][Math.floor(r() * 4)] }); x += ww; }); } return a; })();
  // cor da pedra no fogo: cinza, depois escurece e esquenta, fica vermelha e, no fim, branca de tão quente
  const corPedra = (b, base = '#A39A8E') => (b < 0.4 ? mix(base, '#8A6052', b / 0.4) : b < 0.72 ? mix('#8A6052', '#E2541E', (b - 0.4) / 0.32) : mix('#E2541E', '#FFEDB0', (b - 0.72) / 0.28));
  // Altar do Senhor: x = centro, y = chão. o: ruina (pedras espalhadas), agua (0 a 1, a valeta cheia), brasa (0 a 1),
  // derrete (0 a 1: as pedras viram um monte em brasa), lenha (queima), boi (queima), semCima
  function altarSenhor(x, y, s, t, o = {}) {
    let g = '';
    if (o.ruina) {
      const r = rng(77);
      for (let i = 0; i < 10; i++) { const px = (r() - 0.5) * 560, py = 10 + r() * 40, rot = (r() - 0.5) * 40; g += G(px, py, 1, pedraP(0, 0, 110 + r() * 30, 60 + r() * 14, 400 + i, '#A39A8E'), rot); }
      g += pedraP(-40, -40, 120, 64, 420, '#9A9084') + pedraP(70, -30, 110, 60, 421, '#A39A8E');
      return G(x, y, s, g);
    }
    const b = o.brasa || 0, d = o.derrete || 0, ag = o.agua ?? 0;
    // a valeta em volta, com água
    g += `<ellipse cx="0" cy="18" rx="370" ry="54" fill="#5A4A3E" ${stk(6)}/>`;
    if (ag > 0.02) g += `<ellipse cx="0" cy="${f1(22 + 8 * (1 - ag))}" rx="${f1(350 * (0.6 + 0.4 * ag))}" ry="${f1(44 * (0.5 + 0.5 * ag))}" fill="${mix('#6FA8D8', '#FFD8A0', b)}" opacity="${r3(0.85)}"/><path d="M -240 26 q 30 -8 60 0 M 60 32 q 30 -8 60 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.5" stroke-linecap="round"/>`;
    if (b > 0.05) g += glow(0, -120, 520, 0.85 * b, 'b2Fogo');
    // o monte em brasa (as pedras se desfazem)
    if (d > 0.01) {
      g += `<path d="M -310 10 C -250 ${f1(-110 * d)} -100 ${f1(-200 * d)} 0 ${f1(-210 * d)} C 100 ${f1(-200 * d)} 250 ${f1(-110 * d)} 310 10 Z" fill="#E2541E" ${stk(5, '#5A1A08')}/>`;
      const rr = rng(1300);
      for (let i = 0; i < 26; i++) { const u = rr() * 2 - 1, cx = u * 260, top = -220 * d * (1 - u * u) - 10, cy = top * (0.2 + 0.8 * rr()), w = 40 + rr() * 70; g += pedraP(cx, cy + 14, w * (0.6 + 0.4 * d), w * 0.55 * (0.6 + 0.4 * d), 1310 + i, mix('#C2401A', '#FFC860', clamp(0.3 + 0.7 * rr() + 0.15 * Math.sin(t * 6 + i))), 4, '#5A1206'); }
      g += [-150, -40, 60, 170].map((cx, i) => `<path d="M ${cx - 40} ${f1(-70 * d + i * 6)} l 30 -20 l 26 18 l 28 -22" fill="none" stroke="#FFF4C8" stroke-width="5" stroke-linecap="round" opacity="${r3(d * (0.5 + 0.4 * Math.sin(t * 7 + i)))}"/>`).join('');
    }
    P12.forEach((p) => {
      const k = 1 - 0.75 * d, py = p.y * (1 - 0.8 * d);
      if (k < 0.45) return;
      g += `<g transform="translate(${f1(p.x)} ${f1(py)}) scale(${r3(k)})">` + pedraP(0, 0, p.w, p.h, p.seed, mix(corPedra(b, p.cor), '#E8641E', d * 1.6), 5, mix(OL, '#6A1606', clamp((b - 0.4) / 0.4))) + `<path d="M ${f1(-p.w * 0.32)} ${f1(-p.h * 0.72)} q ${f1(p.w * 0.2)} -8 ${f1(p.w * 0.42)} 0" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.22 * (1 - b))}"/>`;
      if (b > 0.5) g += `<path d="M ${f1(-p.w * 0.3)} ${f1(-p.h * 0.6)} l ${f1(p.w * 0.16)} ${f1(p.h * 0.22)} l ${f1(p.w * 0.1)} ${f1(-p.h * 0.18)} l ${f1(p.w * 0.2)} ${f1(p.h * 0.3)}" fill="none" stroke="#FFF7D0" stroke-width="5" stroke-linecap="round" opacity="${r3(clamp((b - 0.5) / 0.3) * (0.6 + 0.4 * Math.sin(t * 9 + p.cr * 9)))}"/>`;
      g += `</g>`;
    });
    const topo = -210 * (1 - 0.8 * d);
    if (!o.semCima) g += lenha(0, topo, 1, { queima: o.lenha || 0 }) + novilho(-30, topo - 92 * (1 - 0.7 * clamp(((o.lenha || 0) - 0.55) / 0.45)), 0.95, { queima: o.boi || 0 });
    return G(x, y, s, g);
  }
  // Altar de Baal: pedras avermelhadas em pirâmide, pano vermelho na frente, lenha e o novilho em cima
  function altarBaal(x, y, s, t, o = {}) {
    let g = `<ellipse cx="0" cy="8" rx="320" ry="30" fill="#000" opacity="0.16"/>`;
    const rows = [5, 4, 3], cores = ['#A07454', '#946A4C', '#AA7C5A'];
    rows.forEach((n, row) => { for (let i = 0; i < n; i++) g += pedraP((i - (n - 1) / 2) * 104, -row * 66, 100, 66, 500 + row * 10 + i, cores[(i + row) % 3]); });
    g += `<path d="M -120 -190 L 120 -190 L 110 -70 L 0 -40 L -110 -70 Z" fill="#B4472C" ${stk(5)}/><path d="M -110 -84 L 0 -54 L 110 -84" fill="none" stroke="#E4B750" stroke-width="8"/>`;
    g += lenha(0, -198, 0.74, { queima: 0 }) + novilho(-10, -268, 0.74, { flip: true });
    return G(x, y, s, g);
  }
  // O altar de Baal desmorona (frase 22): primeiro racha e balança, depois as pedras se soltam e caem, a lenha fria
  // rola pelo chão, o pano cai e o novilho escorrega para o lado. Mesmo desenho do altarBaal (as mesmas pedras).
  // o: racha (0 a 1), bal (graus), tT (quando cede), tC (quando as pedras batem no chão)
  function altarBaalDesaba(x, y, s, t, o = {}) {
    const tT = o.tT, tC = o.tC, r = rng(808);
    const caiK = (t0, t1) => E.in(clamp((t - t0) / (t1 - t0)));
    const quica = (t1, a = 12) => -Math.sin(clamp((t - t1) / 0.22) * PI) * a * (t > t1 ? 1 : 0);
    const cedeu = t >= tT;
    let g = `<ellipse cx="0" cy="8" rx="${f1(320 + 220 * caiK(tT, tC))}" ry="30" fill="#000" opacity="0.16"/>`;
    const rows = [5, 4, 3], cores = ['#A07454', '#946A4C', '#AA7C5A'];
    let pedras = '', fendas = '';
    rows.forEach((n, row) => {
      for (let i = 0; i < n; i++) {
        const px = (i - (n - 1) / 2) * 104, py = -row * 66, sd = px === 0 ? (r() < 0.5 ? -1 : 1) : Math.sign(px);
        const fx = row === 0 ? px * 1.12 + (r() - 0.5) * 20 : row === 1 ? px * 1.5 + (r() - 0.5) * 60 : px * 2 + sd * (90 + r() * 90);
        const fy = row === 1 ? -22 - r() * 18 : 0, fr = (r() - 0.5) * [16, 50, 80][row];
        const t0 = tT + (2 - row) * 0.03 + r() * 0.06, t1 = tC - 0.04 + r() * 0.1, k = cedeu ? caiK(t0, t1) : 0;
        const cx = lerp(px, fx, row === 0 ? E.out(k) : k), cy = lerp(py, fy, k) + quica(t1, 10 + row * 6), rot = fr * k;
        pedras += G(cx, cy - 33, 1, pedraP(0, 33, 100, 66, 500 + row * 10 + i, cores[(i + row) % 3]), rot);
      }
    });
    // as rachaduras, antes de ceder
    if (!cedeu && (o.racha || 0) > 0.02) fendas = `<path d="M -150 -196 l 16 30 l -14 28 l 20 36 l -14 30 l 18 40 l -10 30" fill="none" stroke="#2A1A10" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="${r3(o.racha)} 1"/><path d="M 156 -186 l -18 28 l 14 30 l -18 32 l 12 34 l -10 30" fill="none" stroke="#2A1A10" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="${r3(o.racha)} 1"/><path d="M -230 -40 l 24 14 l -4 24 M 210 -50 l -20 16 l 8 22" fill="none" stroke="#2A1A10" stroke-width="5" stroke-linecap="round" opacity="${r3(o.racha)}"/>`;
    // o pano vermelho da frente cai e fica no chão
    const kp = cedeu ? caiK(tT + 0.05, tC + 0.05) : 0;
    const pano = `<g transform="translate(${f1(-20 * kp)} ${f1(150 * kp)}) rotate(${f1(-8 * kp)}) scale(1 ${r3(1 - 0.7 * kp)})"><path d="M -120 -190 L 120 -190 L 110 -70 L 0 -40 L -110 -70 Z" fill="#B4472C" ${stk(5)}/><path d="M -110 -84 L 0 -54 L 110 -84" fill="none" stroke="#E4B750" stroke-width="8"/></g>`;
    // a lenha (fria, sem fogo): cada tora cai e sai rolando
    const TORAS = [[-128, -20, 290, 40, 2], [126, -22, 290, 40, -3], [0, -58, 430, 38, 1], [-74, -94, 270, 36, -2], [92, -94, 250, 36, 3]];
    let toras = '';
    TORAS.forEach(([lx, ly, w, h, rr0], i) => {
      const sx = lx * 0.74, sy = -198 + ly * 0.74, sd = lx === 0 ? 1 : Math.sign(lx), t0 = tT + 0.06 + r() * 0.08, t1 = tC + 0.02 + r() * 0.14;
      const k = cedeu ? caiK(t0, t1) : 0, rola = E.out(clamp((t - t1) / 0.6)) * (t > t1 ? 1 : 0);
      const ex = sx * 1.6 + sd * (160 + r() * 160) + sd * 110 * rola, ey = -14, rot = rr0 + sd * (180 * k + 180 * rola);
      const tx = lerp(sx, ex, k), ty = lerp(sy, ey, k) + quica(t1, 16);
      toras += `<g transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot)}) scale(0.74)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#9A6A3E" ${stk(6)}/><ellipse cx="${f1(w / 2 - h * 0.3)}" cy="0" rx="${f1(h * 0.3)}" ry="${f1(h / 2 - 3)}" fill="#E0BC84" ${stk(5)}/></g>`;
    });
    // o novilho escorrega para o lado e fica deitado no chão
    const kb = cedeu ? caiK(tT + 0.1, tC + 0.12) : 0;
    const boi = G(lerp(-10, -330, kb), lerp(-268, -6, kb) + quica(tC + 0.12, 10), 1, novilho(0, 0, 0.74, { flip: true }), -14 * Math.sin(kb * PI));
    g += (cedeu ? pedras + pano + boi + toras : pedras + pano + fendas + toras + boi);
    return G(x, y, s, g, o.bal || 0);
  }
  // multidão com bracos no sentido normal (0 baixos, 1 erguidos): no figP do comum.js o número vai ao contrário
  // (0 deixa os braços levantados), então aqui ele é invertido antes de chegar lá
  const MD = (t, o) => multidao(t, { ...o, bracos: (i, tt) => 1 - (typeof o.bracos === 'function' ? o.bracos(i, tt) : (o.bracos || 0)) });
  // fileira de figurantes sem espelhar (para todos olharem para o mesmo lado). o: x0, x1, y, s, n, seed, c,
  // boca (i, t), bracos (i, t), olhar (i, t), bob (i, t), sil
  function fileiraP(t, o) {
    const r = rng(o.seed || 5);
    let s = '';
    for (let j = 0; j < o.n; j++) {
      const x = lerp(o.x0, o.x1, (j + 0.5 + (r() - 0.5) * 0.5) / o.n), ph = r() * 6, i = (o.seed || 5) * 7 + j, dy = (r() - 0.5) * 10;
      s += figP(x, o.y + dy, o.s * (0.94 + 0.12 * r()), o.c(i), t, { bracos: 1 - (o.bracos ? o.bracos(i, t, ph) : 0), olhar: o.olhar ? o.olhar(i, t, ph) : 0, bob: o.bob ? o.bob(i, t, ph) : 0, boca: o.boca ? o.boca(i, t, ph) : 0, sil: o.sil });
    }
    return s;
  }
  // de joelhos: o corpo desce, o que passa do chão some e a barra do manto se espalha no chão (k: 0 de pé, 1 ajoelhado)
  function ajoelha(o, chao, k = 1) {
    const s = o.s, L = fig({ ...o, y: chao + 118 * s * k, noShadow: true }), id = 'b2aj' + (UID++), x = o.x, w = 150 * s, hk = 34 * s * k;
    const clip = `<clipPath id="${id}"><rect x="-6000" y="-6000" width="14000" height="${f1(6000 + chao + 6 * s)}"/></clipPath>`;
    const barra = k > 0.05 ? `<path d="M ${f1(x - w)} ${f1(chao + 5 * s)} C ${f1(x - w)} ${f1(chao - hk)} ${f1(x - w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x)} ${f1(chao - hk * 1.15)} C ${f1(x + w * 0.45)} ${f1(chao - hk * 1.5)} ${f1(x + w)} ${f1(chao - hk)} ${f1(x + w)} ${f1(chao + 5 * s)} Z" fill="${shade(o.c.robe, 0.92)}" ${stk(6.5 * s)}/>` : '';
    const sombra = `<ellipse cx="${f1(x)}" cy="${f1(chao + 4 * s)}" rx="${f1(165 * s)}" ry="${f1(20 * s)}" fill="#000" opacity="0.2"/>`;
    const corpo = clip + `<g clip-path="url(#${id})">${L.tras}${k < 0.9 ? L.pes : ''}${L.corpo}${L.ombros}</g>`;
    return { ...L, sombra, corpo, barra, tudo: sombra + corpo + barra + L.cabeca + L.bracoL + L.bracoR };
  }
  // rua de casas de pedra (de lado), da cidade. o: noite, seed
  function casas(t, x0, x1, chao, o = {}) {
    const noite = o.noite, r = rng(o.seed || 41);
    let s = '';
    for (let x = x0; x < x1;) {
      const w = 260 + r() * 160, h = 300 + r() * 260, q = r(), base = noite ? ['#4A3E48', '#3E3440', '#463A44', '#52434A'][Math.floor(q * 4)] : ['#E2CBB0', '#D7C2A4', '#CDB38E', '#E6D4B6'][Math.floor(q * 4)];
      const y0 = chao - h;
      s += rect(x, y0, w, h, base, stk(6)) + rect(x + w * 0.78, y0 + 3, w * 0.22 - 3, h - 3, '#000', 'opacity="0.13"');
      s += rect(x - 10, y0 - 20, w + 20, 24, shade(base, 0.84), stk(5));
      const px = x + w * (0.18 + r() * 0.36);
      s += `<path d="M ${f1(px)} ${chao} L ${f1(px)} ${f1(chao - 118)} A 42 42 0 0 1 ${f1(px + 84)} ${f1(chao - 118)} L ${f1(px + 84)} ${chao} Z" fill="${noite ? '#160E12' : '#5A4636'}" ${stk(5)}/>`;
      const nj = h > 430 ? 2 : 1;
      for (let j = 0; j < nj; j++) { const jx = x + w * (0.22 + j * 0.42), jy = y0 + 56 + r() * 40, ac = r() < 0.4 && noite; s += rect(jx, jy, 46, 56, ac ? '#FFC870' : noite ? '#160E12' : '#4A3428', stk(4.5) + ' rx="6"'); if (ac) s += glow(jx + 23, jy + 28, 110, 0.45); }
      if (r() < 0.35) s += `<path d="M ${f1(x + w * 0.5)} ${f1(y0 + 150)} l 110 0 l 16 50 l -142 0 Z" fill="${noite ? '#5A2A3A' : '#B4572C'}" ${stk(5)}/>`;
      x += w + 8 + r() * 30;
    }
    return s;
  }
  // calçamento de pedra
  const calcada = (chao, noite, x0 = -1500, x1 = 4500) => { let s = rect(x0, chao, x1 - x0, 1200, noite ? '#2E262C' : '#CDB38E') + `<line x1="${x0}" y1="${chao}" x2="${x1}" y2="${chao}" ${stk(6)}/>`; for (let r = 0; r < 5; r++) { const y = chao + 14 + r * r * 14 + r * 30; s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${noite ? '#1A1418' : '#B39A74'}" stroke-width="3.5"/>`; for (let x = x0 + (r % 2) * 60; x < x1; x += 150 + r * 30) s += `<line x1="${x}" y1="${y}" x2="${x - 6}" y2="${y + 24 + r * 12}" stroke="${noite ? '#1A1418' : '#B39A74'}" stroke-width="3.5"/>`; } return s; };

  // ---------------------------------------------------------------- o Carmelo: céu, sol, mar, morros, chão
  // o: tarde (0 a 1), sangue (0 a 1), sol [x, y], hz (horizonte), mar (true), nuvens, chao (cor)
  function carmelo(t, o = {}) {
    const kT = o.tarde || 0, kS = o.sangue || 0, hz = o.hz ?? 560;
    let s = ceuLargo('jzSkyDay') + (kT > 0 ? ceuLargo('jzSkyGold', kT) : '') + (kS > 0 ? ceuLargo('jzSkyRed', kS) : '');
    if (o.nuvens !== false) s += OP(1 - 0.7 * kS, cloud(((200 + t * 10) % 3600) - 1200, hz - 380, 1.2) + cloud(((1600 + t * 7) % 3600) - 1200, hz - 460, 0.9) + cloud(((2700 + t * 9) % 3600) - 1200, hz - 330, 0.7));
    const [sx, sy] = o.sol || [1500, 160];
    if (sx > -300) s += glow(sx, sy, 420, 0.5 + 0.25 * kS, kS > 0.5 ? 'jzGlow' : 'jzGlowW') + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(64 + 26 * kS)}" fill="${mix(mix('#FFFBEA', '#FFF3C4', kT), '#FFD08A', kS)}"/>`;
    // o mar ao longe, à esquerda (o Carmelo fica junto do Mediterrâneo)
    if (o.mar !== false) { const mc = mix(mix('#7FB2DC', '#D9A47A', kT * 0.6), '#9A4A4E', kS); s += `<path d="M -2600 ${hz - 40} L 700 ${hz - 40} L 1300 ${hz + 30} L -2600 ${hz + 30} Z" fill="${mc}"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M ${f1(-1800 + i * 420 + ((t * 14) % 120))} ${hz - 22 + (i % 3) * 14} q 30 -6 60 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.45" stroke-linecap="round"/>`).join(''); }
    s += hills(hz - 10, 50, 0.0024, 17, mix(mix('#B8A88A', '#C49A72', kT), '#6A3A3A', kS), 0, -2600, 5000);
    s += hills(hz + 30, 34, 0.0036, 19, mix(mix('#A8946E', '#B48A62', kT), '#5A3030', kS), 0, -2600, 5000);
    // o platô do monte
    const ch = o.chao || mix(mix('#C8AE80', '#D4A874', kT), '#8A5444', kS), chDk = shade(ch, 0.88);
    s += rect(-2600, hz + 50, 8200, 1400, ch) + `<path d="M -2600 ${hz + 50} L 5600 ${hz + 50}" stroke="${shade(ch, 0.8)}" stroke-width="5"/>`;
    const r = rng(o.seed || 91);
    for (let i = 0; i < 46; i++) { const x = -2400 + r() * 7600, y = hz + 70 + Math.pow(r(), 1.4) * 520, k = 0.4 + (y - hz) / 520; s += r() < 0.55 ? `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-24 * k)} ${f1(-6 * k)} ${f1(-40 * k)} M ${f1(x + 9 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-20 * k)} ${f1(14 * k)} ${f1(-32 * k)}" stroke="${mix('#7A7A4A', '#4A2A22', kS)}" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(26 * k)}" ry="${f1(12 * k)}" fill="${chDk}" ${stk(3 * k)}/>`; }
    return s;
  }
  // o povo de Israel olhando de longe (pequeno, no horizonte)
  const povoLonge = (t, x0, x1, y, seed, n = 14, sil = null) => fileiraP(t, { x0, x1, y, s: 0.24, n, seed, c: POVO, sil, olhar: () => 0, bob: (i, tt, ph) => Math.sin(tt * 1.5 + ph) * 1 });

  // ================================================================ tempos dos planos
  const T = {
    sac: at(11), per: wt(11, 'the') - 0.06, rua: at(12), cav: at(13), oba: wt(13, 'by') - 0.1,
    ban: at(14), taca: wt(14, 'eating') - 0.1, sil: at(15), mor: wt(15, 'one') - 0.08, eli: at(16),
    car: at(18), lad: wt(18, 'were') - 0.1, com: at(19), cla: at(20), nin: wt(20, 'No') - 0.15,
    ora: at(21), ceu: wt(21, 'And') - 0.1, eng: wt(21, 'burned'), sac2: wt(21, 'the#3') - 0.13, ped: wt(21, 'even') - 0.1,
    est: at(22), rio: wt(22, 'Baal') - 0.1, aca: at(23), enr: at(24), men: wt(24, 'to') - 0.05,
  };
  const FOGO = wt(21, 'fell');   // o fogo toca o altar

  // ================================================================ 11. "Jezabel começa a matar os profetas do Senhor."
  // (a) ela na sacada, à noite, iluminada por baixo pelas tochas, aponta a rua
  function scSacada(t) {
    const T0 = T.sac, tA = wt(11, 'starts') - 0.2, ergue = EZ.over(prog(t, tA, tA + 0.32));
    let s = ceu('noite', t, { luaX: 1560, luaY: 130, seed: 21 });
    s += muro(-500, 40, 2420, 1480, MURO_N, 211, 92);
    s += `<path d="${arcoW(880, 520, -40, 760)}" fill="#24121A" ${stk(9)}/>` + glow(880, 420, 380, 0.4) + cortina(620, 140, 130, 620, t, '#5A1F30') + cortina(1010, 140, 130, 620, t + 1.3, '#5A1F30', -1);
    s += lampPe(1250, 760, 0.9, t);
    const jz = fig({ x: 880, y: 940, s: 1.32, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, lean: -2 * ergue, tilt: 5 * ergue - 2, hy: -6 * ergue,
      face: { liner: [1, 1], lid: lerp(0.3, 0.5, ergue), brow: [[lerp(0.2, 0.9, ergue), 0], [lerp(0.2, 0.9, ergue), 0]], curve: lerp(0.1, -0.2, ergue), smirk: 0.5 * (1 - ergue), look: [lerp(-0.2, 0.9, ergue), lerp(0.4, 0.75, ergue)], blink: piscar(t, 1.1) * (1 - ergue) },
      armR: { to: lerp2([100, -150], [252, -236], ergue), hand: ergue > 0.4 ? 'point' : 'mitt', l1: 106, l2: 102 }, armL: { to: [-118, -196], hand: 'open' } });
    // a balaustrada de pedra na altura da cintura
    let bal = `<rect x="360" y="676" width="1040" height="40" rx="10" fill="#6A5A62" ${stk(7)}/>`;
    for (let i = 0; i < 9; i++) bal += `<path d="M ${410 + i * 118} 716 q -16 40 0 70 q 16 30 0 70 L ${450 + i * 118} 856 q -16 -40 0 -70 q 16 -30 0 -70 Z" fill="#5A4A52" ${stk(5)}/>`;
    bal += `<rect x="340" y="856" width="1080" height="44" rx="8" fill="#6A5A62" ${stk(7)}/><rect x="340" y="900" width="1080" height="600" fill="#3E3238" ${stk(6)}/>`;
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + bal + jz.bracoL + jz.bracoR;
    // a luz das tochas, que vem de baixo e treme
    const fl = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 5.7);
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="url(#b2Baixo)" opacity="${r3(0.7 * fl)}"/>`;
    // soldados passando embaixo, em silhueta, com as tochas
    let sold = '';
    for (let i = 0; i < 4; i++) { const x = lerp(-300, 2300, prog(t, T0 + i * 0.28, T0 + 1.5 + i * 0.28)), bob = -Math.abs(Math.sin(t * 9 + i)) * 14; if (x < -250 || x > 2250) continue; sold += figP(x, 1240 + bob, 1.5, SOLDADO(i), t, { sil: '#120A10', bracos: 1 }) + `<line x1="${f1(x + 60)}" y1="${f1(1000 + bob)}" x2="${f1(x + 70)}" y2="${f1(760 + bob)}" stroke="#120A10" stroke-width="16" stroke-linecap="round"/>` + glow(x + 70, 700 + bob, 220, 0.6) + chamaTocha(x + 70, 760 + bob, t + i, 0.9); }
    s += blur(sold, 3);
    const z = lerp(1.0, 1.08, prog(t, T0, T.per)) + 0.03 * EZ.over(prog(t, tA, tA + 0.3));
    return O(V(s, 900, 470, z), { vig: 1.3 });
  }
  // (b) a perseguição na rua: os soldados com tochas atrás de dois profetas, em silhueta
  function scPerseguicao(t) {
    const T0 = T.per, u = t - T0, chao = 900;
    let s = ceuLargo('jzSkyNight') + ceu('noite', t, { lua: false, seed: 23 }).replace(/<rect[^>]*>/, '');
    s += casas(t, -900, 3200, chao, { noite: true, seed: 47 });
    s += calcada(chao, true);
    const px = 1060 + u * 560, sx = 420 + u * 640;
    // a luz das tochas na parede
    for (let i = 0; i < 3; i++) s += glow(sx - i * 250 + 60, chao - 330, 330, 0.5);
    let figs = '', chamas = '';
    [0, 1].forEach((i) => { figs += fig({ x: px + i * 270, y: chao + 8 + i * 4, s: 0.64, c: PROFETA(i), t, walk: t * 17 + i * 2, lean: 10, noShadow: true, face: { look: [-1, 0] }, armL: { to: [-150 - Math.sin(t * 17 + i * 2) * 40, -250] }, armR: { to: [150 - Math.sin(t * 17 + i * 2) * 40, -220] } }).tudo; });
    const cabo = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 120)}" stroke="#000" stroke-width="16" stroke-linecap="round"/>`;
    [0, 1, 2].forEach((i) => {
      const so = { x: sx - i * 250, y: chao + 10 - i * 3, s: 0.68, c: SOLDADO(i), t, walk: t * 16 + i * 1.7, lean: 8, noShadow: true, face: { plume: Math.sin(t * 20 + i) * 8 },
        armR: { to: [118, -430], hand: 'fist', l1: 104, l2: 100, prop: cabo }, armL: { to: [-40, -230], hand: 'fist', prop: lanca(-14), propBack: true } };
      figs += fig(so).tudo;
      const [fx, fy] = ponto(so, 118, -430 - 120);
      chamas += glow(fx, fy - 40, 220, 0.55) + chamaTocha(fx, fy, t + i, 0.72);
    });
    s += SIL(figs) + chamas;
    s += riscos(t, { seed: 4, n: 8, y0: 300, y1: 880, sp: 1600, c: '#FFD9A0', op: 0.18 });
    return O(V(s, lerp(820, 1240, prog(t, T0, T.rua)), 520, 1.04 + 0.04 * prog(t, T0, T.rua)), { vig: 1.3 });
  }

  // ================================================================ 12. "A Bíblia não conta quantos morreram. Conta quantos escaparam."
  // A rua vazia de manhã, o cajado e o rolo no chão; a câmera desliza até a boca da caverna na encosta.
  function encosta(t, o = {}) {
    let s = `<path d="M 1350 ${o.chao} C 1900 ${o.chao - 40} 2200 600 2500 420 C 2800 260 3200 180 4200 160 L 4200 1600 L 1350 1600 Z" fill="#B89A72" ${stk(7)}/>`;
    s += `<path d="M 1900 860 C 2300 760 2600 600 3000 520 M 2200 980 C 2700 860 3200 700 3800 640" fill="none" stroke="#9A7E5A" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`;
    const r = rng(13);
    for (let i = 0; i < 18; i++) { const x = 1700 + r() * 2300, y = 500 + r() * 600; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(22 + r() * 30)}" ry="${f1(12 + r() * 12)}" fill="#A88A64" ${stk(3.5)}/>`; }
    // a boca da caverna, com uma luz fraca lá dentro
    const fl = 0.7 + 0.3 * Math.sin(t * 11) * Math.sin(t * 4.3);
    s += `<path d="M 2610 600 C 2600 470 2660 400 2760 396 C 2860 400 2920 470 2910 600 Z" fill="#7A6248" ${stk(6)}/><path d="M 2640 600 C 2632 490 2680 430 2760 428 C 2840 430 2888 490 2880 600 Z" fill="#1A1210"/>`;
    s += glow(2760, 560, 120, 0.55 * fl) + `<ellipse cx="2760" cy="590" rx="60" ry="12" fill="#FFC870" opacity="${r3(0.35 * fl)}"/>`;
    s += palmeira(3150, 260, 0.6, t) + `<path d="M 2480 640 q 20 -60 60 -70 q -10 50 -40 80 Z" fill="#7E8A4A" ${stk(4)}/>`;
    return s;
  }
  function scRuaManha(t) {
    const T0 = T.rua, chao = 900, tv = wt(12, 'It') - 0.3, vai = E.inOut(prog(t, tv, tv + 1.4));
    let s = ceuLargo('jzSkyDay') + OP(0.6, ceuLargo('jzSkyGold')) + glow(400, 300, 500, 0.6, 'jzGlowW') + `<circle cx="400" cy="300" r="60" fill="#FFF6D6"/>`;
    s += hills(640, 60, 0.002, 31, '#D8BE98', 0, -1500, 4500);
    s += encosta(t, { chao });
    s += casas(t, -1300, 1250, chao, { seed: 47 });
    s += calcada(chao, false, -1500, 1500);
    // sombras compridas da manhã
    s += `<path d="M -1500 ${chao + 4} L 1400 ${chao + 4} L 1300 ${chao + 70} L -1500 ${chao + 70} Z" fill="#000" opacity="0.08"/>`;
    // o que ficou para trás: o cajado e o rolo
    s += `<ellipse cx="560" cy="${chao + 40}" rx="250" ry="14" fill="#000" opacity="0.15"/>` + cajadoChao(560, chao + 30, 0.85, -5) + `<ellipse cx="860" cy="${chao + 50}" rx="100" ry="14" fill="#000" opacity="0.15"/>` + pergaminho(860, chao + 30, 0.36, { aberto: 0.35, rot: 96 });
    // a luz da manhã entrando de lado pela rua
    s += `<path d="M -400 200 L 0 200 L 1200 ${chao + 200} L 500 ${chao + 200} Z" fill="url(#jzBeam)" opacity="0.35"/>`;
    s += ciscos(t, 200, 500, 1200, 400, 16, 8) + passaros(t, 2, 160, 12, '#5A4A3A');
    const sobe = E.inOut(prog(t, T0 + 0.3, tv));
    const wx = lerp(lerp(700, 720, sobe), 2740, vai), wy = lerp(lerp(850, 700, sobe), 560, vai), z = lerp(lerp(1.85, 1.35, sobe), lerp(1.12, 1.2, prog(t, tv + 1.4, T.cav)), vai);
    const borra = Math.sin(vai * PI);
    const k = V(s, wx, wy, z);
    return O(borra > 0.35 ? `<g filter="url(#jzBlurH)" opacity="1">${k}</g>` : k, { vig: 1 });
  }

  // ================================================================ 13. "Cem. Escondidos em cavernas pelo administrador do palácio, que levava comida e água pra eles."
  // (a) a montanha em corte: duas cavernas, cinquenta em cada (1 Kings 18:4), à luz das lamparinas
  const CAV = [
    { d: 'M 230 790 C 220 560 380 420 650 414 C 920 420 1060 560 1050 790 Z', x0: 300, x1: 990, y0: 660, y1: 800, lx: 650, ly: 790, seed: 31 },
    { d: 'M 1110 800 C 1100 600 1230 452 1470 446 C 1710 452 1830 600 1820 800 Z', x0: 1170, x1: 1770, y0: 676, y1: 810, lx: 1470, ly: 800, seed: 37 },
  ];
  function scCavernas(t) {
    const T0 = T.cav, tc = wt(13, 'hundred') - 0.05, abre = E.inOut(prog(t, tc, tc + 0.4));
    let s = ceuLargo('jzSkyNight') + ceu('noite', t, { lua: true, luaX: 1700, luaY: 110, seed: 33, yMax: 300 }).replace(/<rect[^>]*>/, '');
    // a montanha
    const monte = 'M -600 1500 L -600 300 C -200 240 200 150 600 170 C 1000 190 1300 230 1700 260 C 2000 280 2300 330 2600 380 L 2600 1500 Z';
    s += `<path d="${monte}" fill="#6E5A48" ${stk(8)}/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M -600 ${380 + i * 150} C 0 ${350 + i * 150} 1200 ${420 + i * 150} 2600 ${390 + i * 150}" fill="none" stroke="#5E4C3C" stroke-width="7" opacity="0.6"/>`;
    s += `<path d="M -600 300 C -200 240 200 150 600 170 C 1000 190 1300 230 1700 260 C 2000 280 2300 330 2600 380" fill="none" stroke="#5E7A3E" stroke-width="22" stroke-linecap="round"/>`;
    // as duas cavernas
    CAV.forEach((c, k) => {
      const id = 'b2cv' + k + (UID++), fl = 0.85 + 0.15 * Math.sin(t * 13 + k * 2) * Math.sin(t * 5.1 + k);
      s += `<clipPath id="${id}"><path d="${c.d}"/></clipPath><path d="${c.d}" fill="#24180F"/><g clip-path="url(#${id})">`;
      s += glow(c.lx, c.ly - 120, 520, 0.75 * fl);
      s += MD(t, { x0: c.x0, x1: c.x1, y0: c.y0, y1: c.y1, fileiras: 3, n: 17, s0: 0.34, s1: 0.5, c: PROFETA, seed: c.seed, bob: 0 });
      s += lamparina(c.lx, c.ly - 4, 0.55, t + k);
      s += `<rect x="0" y="0" width="2000" height="1100" fill="#1A0E08" opacity="0.18"/></g><path d="${c.d}" fill="none" ${stk(8)}/>`;
    });
    // antes do "Cem": a encosta por fora, só com as duas bocas escuras; no "Cem", um corte passa e mostra o lado de dentro
    if (abre < 1) {
      const xc = lerp(-700, 2700, abre), idw = 'b2cw' + (UID++);
      let fora = `<path d="${monte}" fill="#7E6850" ${stk(8)}/>`;
      for (let i = 0; i < 6; i++) fora += `<path d="M -600 ${400 + i * 150} C 0 ${370 + i * 150} 1200 ${440 + i * 150} 2600 ${410 + i * 150}" fill="none" stroke="#6A5642" stroke-width="7" opacity="0.6"/>`;
      CAV.forEach((c) => { fora += `<path d="${arcoW(c.lx, 190, c.ly - 190, c.ly)}" fill="#140C08" ${stk(6)}/>` + glow(c.lx, c.ly - 40, 90, 0.45) + `<path d="M ${c.lx - 130} ${c.ly + 6} q 130 -24 260 0" fill="none" stroke="#5E4C3C" stroke-width="10" stroke-linecap="round"/>`; });
      fora += `<path d="M -600 300 C -200 240 200 150 600 170 C 1000 190 1300 230 1700 260 C 2000 280 2300 330 2600 380" fill="none" stroke="#5E7A3E" stroke-width="22" stroke-linecap="round"/>`;
      s += `<clipPath id="${idw}"><rect x="${f1(xc)}" y="-800" width="4000" height="2600"/></clipPath><g clip-path="url(#${idw})">${fora}</g>`;
      if (abre > 0) s += `<rect x="${f1(xc - 6)}" y="-800" width="12" height="2600" fill="#FFF2C8" opacity="0.9"/>` + glow(xc, 560, 260, 0.6, 'jzGlowW');
    }
    const z = 1.0 + 0.04 * EZ.over(prog(t, tc, tc + 0.3)) + 0.05 * prog(t, tc, T.oba);
    return O(V(s, 1040, 560, z), { vig: 1.2 });
  }
  // (b) Obadias chega à boca da caverna com o cesto e o jarro, olhando para trás com medo
  function scObadias(t) {
    const T0 = T.oba, chao = 900, tPara = wt(13, 'palace') + 0.3, tCom = wt(13, 'food'), tAg = wt(13, 'water');
    let s = ceuLargo('jzSkyNight') + ceu('noite', t, { lua: true, luaX: 1720, luaY: 120, seed: 39, yMax: 420 }).replace(/<rect[^>]*>/, '');
    s += hills(640, 60, 0.003, 41, '#3A3446', 0, -600, 2600) + hills(760, 40, 0.004, 43, '#332E3C', 0, -600, 2600);
    s += rect(-600, chao, 3200, 700, '#2E2830') + `<line x1="-600" y1="${chao}" x2="2600" y2="${chao}" ${stk(6)}/>`;
    // a rocha com a boca da caverna, à esquerda
    s += `<path d="M -600 ${chao + 10} L -600 -200 L 520 -200 C 760 -120 900 200 930 520 C 950 700 920 820 900 ${chao + 10} Z" fill="#4E4250" ${stk(8)}/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M -600 ${f1(-60 + i * 200)} C -100 ${f1(-90 + i * 200)} 400 ${f1(-20 + i * 200)} 880 ${f1(40 + i * 180)}" fill="none" stroke="#3E3440" stroke-width="7" opacity="0.7"/>`;
    const boca = arcoW(470, 440, 330, chao + 4), idb = 'b2bc' + (UID++), fl = 0.85 + 0.15 * Math.sin(t * 12) * Math.sin(t * 4.7);
    s += `<clipPath id="${idb}"><path d="${boca}"/></clipPath><path d="${boca}" fill="#120A0C"/><g clip-path="url(#${idb})">` + glow(430, 820, 420, 0.5 * fl);
    // os profetas lá dentro, que saem da sombra para pegar
    const sai1 = E.inOut(prog(t, tCom - 0.6, tCom - 0.1)) * (1 - E.inOut(prog(t, tCom + 0.5, tCom + 0.9)));
    const sai2 = E.inOut(prog(t, tAg - 0.5, tAg)) * (1 - E.inOut(prog(t, tAg + 0.55, tAg + 0.95)));
    const p1o = { x: lerp(330, 570, sai1), y: chao + 6, s: 0.9, c: PROFETA(0), t, noShadow: true, lean: 6 * sai1, face: { look: [0.8, 0.1], wide: 0.3, brow: [[-0.4, 0.4], [-0.4, 0.4]], blink: piscar(t, 0.5), curve: 0.25 * (t > tCom ? 1 : 0) },
      armL: { to: [-60, -170] }, armR: { to: lerp2([90, -150], [236, -214], sai1), hand: 'open', front: true } };
    const p2o = { x: lerp(300, 580, sai2), y: chao + 2, s: 0.86, c: PROFETA(3), t, noShadow: true, lean: 6 * sai2, face: { look: [0.8, 0.1], wide: 0.3, blink: piscar(t, 1.7), curve: 0.25 * (t > tAg ? 1 : 0) },
      armL: { to: [-60, -170] }, armR: { to: lerp2([90, -150], [240, -206], sai2), hand: 'open', front: true } };
    s += figP(240, chao - 30, 0.62, PROFETA(5), t, { olhar: 0.8, bracos: 1 }) + figP(130, chao - 40, 0.56, PROFETA(6), t, { olhar: 0.7, bracos: 1 });
    const P1 = fig(p1o), P2 = fig(p2o), semBraco = (L) => L.tras + L.pes + L.corpo + L.ombros + L.cabeca + L.bracoL;
    // o braço que sai da caverna só fica por cima da borda quando ele estende a mão; antes, fica no escuro
    const dentro = (sai) => sai < 0.35;
    s += semBraco(P2) + (dentro(sai2) ? P2.bracoR : '') + semBraco(P1) + (dentro(sai1) ? P1.bracoR : '') + `<rect x="0" y="0" width="1000" height="1000" fill="#120A0C" opacity="${r3(0.55 - 0.3 * Math.max(sai1, sai2))}"/></g><path d="${boca}" fill="none" ${stk(8)}/>` + (dentro(sai2) ? '' : P2.bracoR) + (dentro(sai1) ? '' : P1.bracoR);
    // Obadias
    const anda = kf(t, [[T0, 1800], [tPara, 1010, E.out]]), andando = t < tPara - 0.08;
    const olhaTras = Math.sin(clamp(prog(t, wt(13, 'charge') - 0.1, wt(13, 'palace') + 0.15)) * PI), olha2 = E.inOut(prog(t, tAg + 0.6, tAg + 0.9));
    const entrega = E.inOut(prog(t, tCom - 0.5, tCom - 0.05)) * (1 - E.inOut(prog(t, tCom + 0.1, tCom + 0.4)));
    const jarFrente = E.inOut(prog(t, tCom + 0.15, tAg - 0.2)), entrega2 = E.inOut(prog(t, tAg - 0.2, tAg + 0.05)) * (1 - E.inOut(prog(t, tAg + 0.3, tAg + 0.6)));
    const S = 1.06, X = anda, bob = andando ? 0 : Math.sin(t * 2.2) * 2;
    const hL = lerp2(lerp2([-58, -176], [-182, -214], entrega), [-196, -226], entrega2), hR = lerp2(lerp2([58, -176], [-10, -214], jarFrente), [-104, -228], entrega2);
    const obo = { x: X, y: chao + 4, s: S, c: OBADIAS, t, noShadow: true, walk: andando ? t * 10 : null, lean: andando ? -5 : -3 * Math.max(entrega, entrega2), bob, tilt: -6 * olhaTras + 5 * olha2, hx: 10 * olhaTras + 8 * olha2,
      face: { look: [lerp(lerp(-0.85, 0.95, olhaTras), 0.95, olha2), lerp(0.1, -0.1, olhaTras)], wide: 0.35 + 0.3 * Math.max(olhaTras, olha2), brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.3, sweat: true, blink: piscar(t, 2.6) },
      armL: { to: hL, hand: 'mitt', front: true }, armR: { to: hR, hand: 'mitt', front: true } };
    const ob = fig(obo);
    // o cesto: nas mãos dele até a hora da comida; depois, com o profeta
    const cb = ponto(obo, (hL[0] + (entrega > 0.5 ? hL[0] : hR[0])) / 2, hL[1]), cp = ponto(p1o, 236, -214);
    const pegou = E.inOut(prog(t, tCom - 0.05, tCom + 0.15)), cx = lerp2([cb[0], cb[1] + 34], [cp[0] + 20, cp[1] + 34], pegou);
    // o jarro: nas costas, depois na frente, depois com o outro profeta
    const jc = ponto(obo, 96, -300), jf = ponto(obo, (hR[0] + hL[0] * entrega2) / (1 + entrega2), hR[1]), jp = ponto(p2o, 240, -206);
    const pegou2 = E.inOut(prog(t, tAg + 0.05, tAg + 0.25)), jarro = lerp2(lerp2(jc, [jf[0], jf[1] + 50], jarFrente), [jp[0] + 20, jp[1] + 50], pegou2), jRot = lerp(22, 0, jarFrente);
    const nasCostas = jarFrente < 0.35;
    const vaiC = t > tCom ? clamp(sai1 * 2.5) : 1, vaiJ = t > tAg ? clamp(sai2 * 2.5) : 1;
    s += glow(560, chao - 40, 380, 0.35 * fl);
    s += (nasCostas ? jarroSvg(jarro[0], jarro[1], 1.05, jRot) : '') + ob.tras + ob.pes + ob.corpo + ob.ombros + ob.cabeca + OP(vaiC, cesto(cx[0], cx[1], 0.95)) + (nasCostas ? '' : OP(vaiJ, jarroSvg(jarro[0], jarro[1], 0.9, jRot))) + ob.bracoL + ob.bracoR;
    s += `<ellipse cx="${f1(X)}" cy="${chao + 8}" rx="120" ry="16" fill="#000" opacity="0.25"/>`;
    // o luar de lado
    s += `<rect x="-600" y="-500" width="3200" height="2000" fill="#22264A" opacity="0.18"/>`;
    return O(V(s, lerp(1120, 900, prog(t, T0, T.ban)), 520, lerp(1.0, 1.06, prog(t, T0, T.ban))), { vig: 1.2 });
  }

  // ================================================================ 14 e 15. o banquete dos profetas de Baal (1 Kings 18:19)
  // Mundo largo: três mesas compridas, Jezabel na cabeceira (x 2960), a porta grande à direita (x 3460).
  const MESA = [{ y: 600, s: 0.36, x0: -800, x1: 3200, n: 30, seed: 61 }, { y: 690, s: 0.55, x0: -800, x1: 2900, n: 24, seed: 67 }, { y: 860, s: 0.86, x0: -800, x1: 2640, n: 17, seed: 71 }];
  function comida(x0, x1, y, k, seed) {
    const r = rng(seed);
    let s = '';
    for (let x = x0 + 40; x < x1 - 40; x += (90 + r() * 60) * k) {
      const q = r();
      if (q < 0.3) s += paoSvg(x, y - 10 * k, 0.7 * k);
      else if (q < 0.55) s += tacaSvg(x, y, 0.6 * k);
      else if (q < 0.75) s += G(x, y - 16 * k, k, [[0, 0], [-10, -10], [10, -10], [-5, -20], [5, -20], [0, 10]].map(([a, b]) => `<circle cx="${a}" cy="${-b}" r="9" fill="#6B4A7A" ${stk(2.5)}/>`).join(''));
      else s += G(x, y, k, `<ellipse cx="0" cy="-12" rx="46" ry="14" fill="url(#jzBronze)" ${stk(4)}/><circle cx="-16" cy="-24" r="14" fill="#E8902A" ${stk(3)}/><circle cx="10" cy="-26" r="13" fill="#BB515E" ${stk(3)}/><circle cx="-2" cy="-36" r="12" fill="#D9B24A" ${stk(3)}/>`);
    }
    return s;
  }
  // o: risos (0 a 1), olhaPorta (0 a 1), porta (0 a 1, aberta), brinde (0 a 1), jz (opções do boneco dela)
  function banquete(t, o = {}) {
    const risos = o.risos ?? 1, porta = o.porta || 0, vento = porta;
    let s = rect(-1400, -600, 5600, 2200, '#5A2830');
    for (let r = 0; r < 6; r++) for (let c = 0; c < 30; c++) { const x = c * 170 - (r % 2) * 85 - 1300, y = 120 + r * 100; s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="#6A3238" opacity="0.7"/>`; }
    s += rect(-1400, -600, 5600, 660, '#43202A') + rect(-1400, 40, 5600, 24, 'url(#jzGold)', stk(4));
    // a porta grande à direita: duas folhas de madeira que o vento escancara; lá fora, o fim de tarde
    const PX = 3460, pw = 300, pTopo = 150, pBase = 700;
    s += `<path d="${arcoW(PX, pw + 60, pTopo - 30, pBase)}" fill="#C9A77E" ${stk(7)}/><path d="${arcoW(PX, pw, pTopo, pBase)}" fill="url(#jzSkyRed)" ${stk(7)}/>`;
    const idp = 'b2pt' + (UID++);
    s += `<clipPath id="${idp}"><path d="${arcoW(PX, pw, pTopo, pBase)}"/></clipPath><g clip-path="url(#${idp})"><circle cx="${PX + 30}" cy="560" r="44" fill="#FFE2A0"/><path d="M ${PX - 200} ${pBase} L ${PX - 200} 620 Q ${PX - 60} 590 ${PX + 40} 625 Q ${PX + 120} 600 ${PX + 200} 615 L ${PX + 200} ${pBase} Z" fill="#5F2E29"/></g>`;
    const folha = (sd) => { const k = 1 - 0.92 * EZ.over(clamp(porta)); const w = (pw / 2) * k, x0 = PX + sd * (pw / 2), x1 = x0 - sd * w; return `<path d="M ${f1(x0)} ${pBase} L ${f1(x0)} ${pTopo + pw / 2} ${sd < 0 ? `A ${pw / 2} ${pw / 2} 0 0 1 ${f1(x1)} ${pTopo}` : `A ${pw / 2} ${pw / 2} 0 0 0 ${f1(x1)} ${pTopo}`} L ${f1(x1)} ${pBase} Z" fill="#6B4A33" ${stk(6)}/>` + [0.3, 0.6].map((u) => `<line x1="${f1(lerp(x0, x1, u))}" y1="${pTopo + 60}" x2="${f1(lerp(x0, x1, u))}" y2="${pBase}" stroke="#4A3222" stroke-width="5"/>`).join(''); };
    s += folha(-1) + folha(1);
    if (porta > 0.05) s += `<path d="M ${PX - pw / 2} ${pTopo + 80} L ${PX + pw / 2} ${pTopo + 80} L ${PX + 200} 1500 L ${PX - 1400} 1500 Z" fill="url(#jzBeam)" opacity="${r3(0.6 * clamp(porta))}"/>`;
    // colunas com os braseiros
    for (let x = -1200; x < 3300; x += 620) {
      s += `<rect x="${x - 50}" y="60" width="100" height="660" fill="#C9A77E" ${stk(7)}/><rect x="${x + 12}" y="63" width="35" height="654" fill="#000" opacity="0.14"/><rect x="${x - 68}" y="56" width="136" height="40" rx="10" fill="#B9894A" ${stk(6)}/>`;
      const bx = x + 310, by = 520, fl = 1 + Math.sin(t * 15 + x) * 0.08;
      if (Math.abs(bx - PX) < 300) continue;
      s += glow(bx, by - 60, 230 * fl, 0.7) + `<path d="M ${bx - 50} ${by} L ${bx + 50} ${by} L ${bx + 30} ${by + 40} L ${bx - 30} ${by + 40} Z" fill="url(#jzBronze)" ${stk(5)}/><rect x="${bx - 8}" y="${by + 40}" width="16" height="150" fill="url(#jzBronze)" ${stk(4)}/>` + G(bx, by, 0.5, lingua(0, 0, 50, 130 * fl, Math.sin(t * 9 + x) * 14 + vento * 60, '#FF9A3C') + lingua(0, 0, 28, 80 * fl, Math.sin(t * 11 + x) * 8 + vento * 40, '#FFF0B3'));
    }
    s += rect(-1400, 720, 5600, 900, 'url(#jzPiso)') + `<line x1="-1400" y1="720" x2="4200" y2="720" ${stk(7)}/>`;
    // as três mesas, de trás para a frente
    MESA.forEach((m, k) => {
      const topo = m.y - 100 * m.s * 0.95, fundo = k < 2;
      s += fileiraP(t, { x0: m.x0 + 60, x1: m.x1 - 60, y: m.y, s: m.s, n: m.n, seed: m.seed, c: BAALITA,
        boca: (i, tt, ph) => risos * (0.25 + 0.75 * Math.abs(Math.sin(tt * 6.5 + ph * 3))) * (0.6 + 0.4 * Math.sin(ph * 5)),
        bob: (i, tt, ph) => -risos * Math.abs(Math.sin(tt * 6 + ph)) * 7 * m.s,
        bracos: (i, tt, ph) => Math.max(clamp((Math.sin(tt * 1.2 + ph * 2.3) - 0.55) * 2.4) * 0.6 * risos, (o.brinde || 0) * 0.85),
        olhar: (i, tt, ph) => lerp(Math.sin(ph * 7) * 0.9, 1, o.olhaPorta || 0) });
      if (fundo) s += `<rect x="${m.x0}" y="${f1(m.y - 260 * m.s)}" width="${m.x1 - m.x0}" height="${f1(260 * m.s)}" fill="#2A1218" opacity="${k === 0 ? 0.45 : 0.25}"/>`;
      const h = 54 * m.s, alt = 150 * m.s;
      s += `<rect x="${m.x0}" y="${f1(topo)}" width="${m.x1 - m.x0}" height="${f1(h)}" fill="#EDE4D2" ${stk(6 * m.s)}/><rect x="${m.x0}" y="${f1(topo + h)}" width="${m.x1 - m.x0}" height="${f1(alt)}" fill="#8E2F45" ${stk(6 * m.s)}/><path d="M ${m.x0} ${f1(topo + h + 12 * m.s)} L ${m.x1} ${f1(topo + h + 12 * m.s)}" stroke="#E4B750" stroke-width="${f1(10 * m.s)}"/>`;
      s += comida(m.x0, m.x1, topo + 4, m.s * 1.1, m.seed + 3);
      if (fundo) s += `<rect x="${m.x0}" y="${f1(topo)}" width="${m.x1 - m.x0}" height="${f1(h + alt)}" fill="#2A1218" opacity="${k === 0 ? 0.4 : 0.22}"/>`;
    });
    // Jezabel de pé na cabeceira da mesa da frente
    const J = o.jz || {};
    const jz = fig({ x: 2960, y: 925, s: 0.98, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, ...J });
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + (J.armR && J.armR.back ? jz.bracoR : '');
    s += `<rect x="2660" y="${f1(860 - 82)}" width="560" height="46" fill="#EDE4D2" ${stk(6)}/><rect x="2660" y="${f1(860 - 36)}" width="560" height="160" fill="#8E2F45" ${stk(6)}/><path d="M 2660 835 L 3220 835" stroke="#E4B750" stroke-width="9"/>` + comida(2700, 2900, 860 - 78, 0.95, 99);
    s += jz.bracoL + (J.armR && J.armR.back ? '' : jz.bracoR);
    return s;
  }
  const tacaNaMao = (x, y) => tacaSvg(x, y + 26, 0.62);
  // (a) a mesa comprida: a câmera passa por eles até a cabeceira
  function scBanquete(t) {
    const T0 = T.ban, u = E.inOut(prog(t, T0 + 0.1, T.taca + 0.1));
    const s = banquete(t, { jz: { face: { liner: [1, 1], lid: 0.4, smirk: 0.8, curve: 0.35, look: [-0.9, 0.2], blink: piscar(t, 0.6) }, armR: { to: [130, -230], hand: 'fist', prop: tacaNaMao }, armL: { to: [-100, -150] } } });
    return O(V(s, lerp(560, 2330, u), 590, 1.22 + 0.04 * u), { vig: 1.15 });
  }
  // (b) ela ergue a taça para eles
  function scTaca(t) {
    const T0 = T.taca, tR = wt(14, 'queens') - 0.25, ergue = EZ.over(prog(t, tR, tR + 0.32));
    const s = banquete(t, { brinde: E.out(prog(t, tR + 0.05, tR + 0.4)), jz: { hy: -4 * ergue, tilt: -4 * ergue,
      face: { liner: [1, 1], lid: lerp(0.45, 0.3, ergue), smirk: 1, curve: lerp(0.35, 0.6, ergue), look: [lerp(-0.9, -0.6, ergue), lerp(0.25, -0.1, ergue)], blink: piscar(t, 0.6), brow: [[0.15, 0.2], [-0.3, 0.5 * ergue]], glint: Math.sin(prog(t, tR + 0.1, tR + 0.6) * PI) },
      armR: { to: lerp2([130, -230], [196, -540], ergue), hand: 'fist', prop: tacaNaMao, l1: 106, l2: 102 }, armL: { to: [-100, -150] } } });
    return O(V(s, lerp(2830, 2850, prog(t, T0, T.sil)), lerp(560, 540, ergue), lerp(1.75, 1.85, prog(t, T0, T.sil))), { vig: 1.15 });
  }
  // (c) "Até o dia em que um homem": o vento escancara a porta, os risos param, todos olham
  function scSilencio(t) {
    const T0 = T.sil, tp = wt(15, 'Until') + 0.02, porta = clamp(prog(t, tp, tp + 0.22)), olha = EZ.snap(prog(t, tp + 0.06, tp + 0.2));
    const s = banquete(t, { risos: 1 - E.out(prog(t, tp, tp + 0.18)), olhaPorta: olha, porta, brinde: 1 - olha, jz: { hy: -4 * (1 - olha), tilt: lerp(-4, 3, olha), hx: 6 * olha,
      face: { liner: [1, 1], lid: lerp(0.3, 0, olha), smirk: 1 - olha, curve: lerp(0.6, -0.15, olha), wide: 0.35 * olha, look: [lerp(-0.6, 1, olha), lerp(-0.1, 0.05, olha)], blink: 0, brow: [[lerp(0.15, 0.8, olha), lerp(0.2, 0.1, olha)], [lerp(-0.3, 0.8, olha), lerp(0.5, 0.1, olha)]], ear: Math.sin(t * 20) * 10 * olha * (1 - prog(t, tp, tp + 0.8)) },
      armR: { to: lerp2([196, -540], [170, -420], olha), hand: 'fist', prop: tacaNaMao, l1: 106, l2: 102 }, armL: { to: [-100, -150] } } });
    const [sx, sy] = tremor(t, tp, 8, 0.3);
    return O(V(s, lerp(2900, 3020, E.out(prog(t, tp, tp + 0.6))), 520, lerp(1.32, 1.36, prog(t, T0, T.mor)), [sx, sy]), { vig: 1.15 });
  }

  // ================================================================ 15 e 16. o homem no alto do morro; "O nome dele era Elias."
  function poente(t, o = {}) {
    let s = ceu('sangue', t, { solX: o.solX ?? 1000, solY: o.solY ?? 600 });
    s += passaros(t, 3, 220, 17, '#2A1418');
    s += hills(760, 50, 0.003, 27, '#7A3B33', t * 2) + hills(860, 40, 0.0045, 29, '#5F2E29', t * 4);
    return s;
  }
  function scMorro(t) {
    const T0 = T.mor;
    let s = poente(t, { solX: 1020, solY: 560 });
    // o morro em silhueta e o capim que o vento deita
    s += `<path d="M -600 1500 L -600 900 C -100 860 500 640 960 620 C 1400 640 2000 820 2600 880 L 2600 1500 Z" fill="#2A1418"/>`;
    for (let i = 0; i < 26; i++) { const x = 500 + i * 36, y = 640 + Math.pow((x - 960) / 460, 2) * 60, w = -(Math.sin(t * 3 + i) * 6 + 14); s += `<path d="M ${x} ${f1(y)} q ${f1(w * 0.4)} -20 ${f1(w)} -36" fill="none" stroke="#2A1418" stroke-width="5" stroke-linecap="round"/>`; }
    const el = fig({ x: 960, y: 628, s: 0.58, c: { ...ELIAS, cloak: '#2A1418' }, t, noShadow: true, cloakWind: 0.85 + 0.15 * Math.sin(t * 3), bob: Math.sin(t * 2) * 1.5,
      armR: { to: [128, -200], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } });
    s += SIL(el.tudo);
    // poeira e folhas voando com o vento
    s += poeiraVento(t, 300, 900, 22, 5, '#F6C6A0', -900);
    const z = lerp(1.0, 1.1, prog(t, T0, T.eli));
    return O(V(s, 960, lerp(520, 480, prog(t, T0, T.eli)), z), { vig: 1.2 });
  }
  function scEliasRosto(t) {
    const T0 = T.eli, tv = wt(16, 'Elijah') - 0.22, vira = E.inOut(prog(t, tv, tv + 0.38));
    let s = blur(poente(t, { solX: 640, solY: 520 }) + `<path d="M -600 1500 L -600 980 C 0 940 900 900 1400 910 C 1800 920 2200 960 2600 990 L 2600 1500 Z" fill="#3A1C20"/>`, 7);
    s += glow(960, 420, 560, 0.55, 'jzGlow');
    const S = 2.05;
    const el = fig({ x: 960, y: 430 + 398 * S, s: S, c: ELIAS, t, noShadow: true, bob: Math.sin(t * 2) * 2, hx: lerp(22, 0, vira), tilt: lerp(-5, 1, vira) + Math.sin(t * 1.7) * 0.8,
      face: { look: [lerp(1, 0, vira), lerp(-0.05, 0.05, vira)], brow: [[lerp(0.3, 0.7, vira), 0], [lerp(0.3, 0.7, vira), 0]], lid: lerp(0.1, 0.25, vira), curve: -0.1, blink: t < tv ? piscar(t, 3.1) : kf(t, [[tv + 0.5, 0], [tv + 0.56, 1], [tv + 0.64, 1], [tv + 0.72, 0]]) },
      armL: { to: [-104, -140] }, armR: { to: [104, -140] } });
    s += el.tudo;
    s += poeiraVento(t, 150, 900, 16, 9, '#F6C6A0', -900);
    const z = lerp(1.0, 1.07, prog(t, T0, at(17))) + 0.025 * EZ.over(prog(t, tv + 0.2, tv + 0.5));
    return O(V(s, 960, 520, z), { vig: 1.25 });
  }

  // ================================================================ 18. "No monte Carmelo, eram quatrocentos e cinquenta profetas de Baal de um lado. E Elias do outro."
  // (a) o monte de longe, junto do mar
  // oliveira (primeiro plano): tronco torto e copa de folhas
  const oliveira = (x, y, s, t, seed) => { const r = rng(seed); let g = `<path d="M -16 0 C -10 -60 -34 -110 -8 -170 L 10 -170 C -6 -110 22 -60 18 0 Z" fill="#6B5238" ${stk(5)}/>`; for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2, rr = 50 + r() * 30, cx = Math.cos(a) * 90 + Math.sin(t * 1.2 + i) * 3, cy = -220 + Math.sin(a) * 50; g += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(rr)}" fill="${i % 2 ? '#7A8A56' : '#6A7A48'}" ${stk(5)}/>`; } g += `<circle cx="0" cy="-230" r="70" fill="#7A8A56"/>`; return G(x, y, s, g); };
  function scCarmeloLonge(t) {
    const T0 = T.car;
    let s = ceuLargo('jzSkyDay') + glow(1700, 150, 460, 0.55, 'jzGlowW') + `<circle cx="1700" cy="150" r="58" fill="#FFFBEA"/>` + cloud(((100 + t * 10) % 2600) - 500, 130, 1.2) + cloud(((900 + t * 7) % 2600) - 500, 220, 0.8);
    // o mar ao longe, à esquerda, e a costa clara à direita
    s += mar(t, 600, 'day') + hills(610, 30, 0.003, 57, '#C9D3D6', 0, 900, 2700);
    // o Carmelo: a serra sai do mar, sobe até o platô e desce para a direita
    const serra = 'M 60 1500 L 60 840 C 200 800 260 700 340 620 C 500 520 640 420 800 392 C 1000 360 1300 360 1460 384 C 1640 410 1800 500 2000 560 C 2200 610 2400 640 2700 650 L 2700 1500 Z';
    s += `<path d="${serra}" fill="#BCA47C" ${stk(6)}/>`;
    // o lado da sombra
    s += `<path d="M 1460 384 C 1640 410 1800 500 2000 560 C 2200 610 2400 640 2700 650 L 2700 1500 L 1500 1500 C 1560 1100 1500 700 1460 384 Z" fill="#000" opacity="0.08"/>`;
    // ressaltos de pedra e mato pela encosta
    const r = rng(9);
    for (let i = 0; i < 110; i++) { const x = 120 + r() * 2500, top = x < 800 ? lerp(760, 392, clamp((x - 60) / 740)) : x < 1460 ? 375 : lerp(384, 650, clamp((x - 1460) / 1240)), y = top + 30 + Math.pow(r(), 0.8) * 560; if (y > 1080) continue; const k = 0.6 + (y - 400) / 700; s += r() < 0.4 ? `<path d="M ${f1(x - 30 * k)} ${f1(y)} q ${f1(30 * k)} ${f1(-14 * k)} ${f1(60 * k)} 0" fill="none" stroke="#8E7656" stroke-width="${f1(6 * k)}" stroke-linecap="round"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1((10 + r() * 12) * k)}" fill="${r() < 0.5 ? '#7E8A4A' : '#6E7A44'}" ${stk(3.5 * k)}/>`; }
    // gente no alto: a mancha vermelha de um lado, um ponto sozinho do outro
    for (let i = 0; i < 90; i++) s += `<circle cx="${f1(880 + r() * 300)}" cy="${f1(370 - r() * 14)}" r="4.5" fill="${['#B4472C', '#C2502E', '#9E3B26'][i % 3]}"/>`;
    s += `<circle cx="1400" cy="374" r="5.5" fill="#4A3A2A"/>` + passaros(t, 3, 230, 4, '#5A4A3A');
    // primeiro plano: o morro escuro com as oliveiras
    s += hills(1000, 50, 0.003, 71, '#8A8A5A', 0, -700, 2700) + oliveira(140, 1060, 1.3, t, 3) + oliveira(1790, 1080, 1.5, t, 5) + oliveira(1560, 1100, 0.9, t, 7);
    return O(V(s, lerp(1000, 1120, E.inOut(prog(t, T0, T.lad))), lerp(560, 460, E.inOut(prog(t, T0, T.lad))), lerp(1.0, 1.2, E.inOut(prog(t, T0, T.lad)))), { vig: 1 });
  }
  // (b) no alto: a multidão vermelha, o altar deles e a estátua; a câmera atravessa até Elias, sozinho
  const ALTB = { x: 760, y: 780, s: 0.8 };
  function scLados(t) {
    const T0 = T.lad, tE = wt(18, 'Elijah') - 0.5, cruza = E.inOut(prog(t, tE, tE + 1.0));
    let s = carmelo(t, { sol: [1700, 150] });
    s += povoLonge(t, 1250, 1900, 640, 83, 16);
    s += altarBaal(ALTB.x, ALTB.y, ALTB.s, t);
    s += MD(t, { x0: -1400, x1: 560, y0: 650, y1: 1010, fileiras: 5, n: 22, s0: 0.34, s1: 0.98, c: BAALITA, seed: 19, olhar: 0.6, bracos: (i, tt) => 0.08 + 0.1 * Math.max(0, Math.sin(tt * 2 + i)), pula: 0 });
    s += MD(t, { x0: 620, x1: 1080, y0: 860, y1: 1020, fileiras: 2, n: 4, s0: 0.8, s1: 1.0, c: (i) => BAALITA(i + 40), seed: 29, olhar: 0.7, pula: 0 });
    // Elias, sozinho, do outro lado, com as pedras do altar do Senhor em ruínas ao lado (1 Kings 18:30)
    s += altarSenhor(2060, 860, 0.7, t, { ruina: true });
    const el = fig({ x: 2440, y: 900, s: 1.0, c: ELIAS, t, bob: Math.sin(t * 2) * 2, tilt: Math.sin(t * 1.3) * 1,
      face: { look: [-0.9, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, 0.8), curve: -0.1 }, armR: { to: [120, -210], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } });
    s += el.tudo + ciscos(t * 4, 1900, 300, 1200, 600, 10, 3, '#FFF4DA');
    const wx = lerp(lerp(-420, 380, E.inOut(prog(t, T0, tE + 0.1))), 2300, cruza), z = lerp(1.0, 1.08, cruza) + 0.02 * prog(t, T0, tE);
    const k = V(s, wx, 540, z), vel = Math.sin(cruza * PI);
    return O(vel > 0.4 ? `<g filter="url(#jzBlurH)">${k}</g>` : k, { vig: 1 });
  }

  // ================================================================ 19. "O combinado era simples: o deus que respondesse com fogo, esse era Deus."
  function scCombinado(t) {
    const T0 = T.com, tL = wt(19, 'God') - 0.12, tR = wt(19, 'answers') - 0.05, tF = wt(19, 'fire') - 0.18, tD = wt(19, 'He') - 0.05;
    let s = carmelo(t, { sol: [1500, 140] });
    s += povoLonge(t, 1300, 1850, 650, 85, 12);
    s += altarBaal(360, 860, 0.85, t);
    s += altarSenhor(1640, 900, 0.62, t, { ruina: true });
    const apr = E.inOut(prog(t, T0 + 0.25, T0 + 0.6)) * (1 - E.inOut(prog(t, tL - 0.15, tL + 0.1)));
    const pL = EZ.over(prog(t, tL, tL + 0.22)) * (1 - E.inOut(prog(t, tR - 0.05, tR + 0.2)));
    const pR = EZ.over(prog(t, tR, tR + 0.22)) * (1 - E.inOut(prog(t, tF - 0.05, tF + 0.15)));
    const pC = EZ.over(prog(t, tF, tF + 0.25));
    const aL = [lerp(lerp(lerp(-104, -176, apr), -262, pL), -110, pC), lerp(lerp(lerp(-140, -232, apr), -300, pL), -150, pC)];
    const aR = [lerp(lerp(lerp(104, 176, apr), 250, pR), 116, pC), lerp(lerp(lerp(-140, -232, apr), -250, pR), -572, pC)];
    const acena = t > tD ? Math.sin(prog(t, tD, tD + 0.5) * PI * 2) * 6 : 0;
    const el = fig({ x: 1110, y: 1010, s: 1.28, c: ELIAS, t, bob: Math.sin(t * 2.2) * 2, tilt: lerp(lerp(0, -4, pL), 4, pR) - 2 * pC, hy: acena * 0.8 + (t > tD ? -6 * Math.sin(prog(t, tD, tD + 0.3) * PI) : 0),
      face: { look: [lerp(lerp(lerp(-0.6, -0.3, apr), -1, pL), 1, pR) * (1 - pC), lerp(lerp(0.1, -0.1, pL), 0.25, pR) * (1 - pC) - 0.9 * pC], brow: [[0.5 + 0.3 * pC, 0.2 * pC], [0.5 + 0.3 * pC, 0.2 * pC]], blink: piscar(t, 1.4), curve: -0.05, open: 0 },
      armL: { to: aL, hand: pL > 0.3 ? 'point' : apr > 0.3 ? 'open' : 'mitt', l1: 104, l2: 100 }, armR: { to: [aR[0], aR[1] + acena], hand: pR > 0.3 || pC > 0.3 ? 'point' : apr > 0.3 ? 'open' : 'mitt', l1: 106, l2: 102 } });
    s += el.tudo;
    // as cabeças da multidão vermelha, de costas e fora de foco, na frente à esquerda
    s += blur(fileiraP(t, { x0: -200, x1: 640, y: 1260, s: 1.5, n: 4, seed: 17, c: BAALITA, olhar: () => 0.8 }), 7);
    const z = lerp(1.0, 1.06, prog(t, T0, T.cla)), wy = lerp(540, 430, E.inOut(prog(t, tF - 0.1, tF + 0.6)));
    return O(V(s, lerp(980, 1030, prog(t, T0, T.cla)), wy, z), { vig: 1 });
  }

  // ================================================================ 20. "Os profetas de Baal clamaram da manhã até a tarde. Ninguém respondeu."
  function scClamor(t) {
    const T0 = T.cla, u = prog(t, T0, T.nin), cansa = E.inOut(prog(t, T0 + 1.2, T.nin));
    const sol = [lerp(420, 1700, u), lerp(120, 60, Math.sin(u * PI)) + 260 * u * u];
    let s = carmelo(t, { tarde: E.inOut(u), sol, mar: false });
    // a sombra do altar gira com o sol
    s += `<path d="M 960 800 L ${f1(960 + lerp(600, -600, u))} ${f1(860)} L ${f1(960 + lerp(600, -600, u))} 900 L 960 830 Z" fill="#000" opacity="0.12"/>`;
    const pula = lerp(26, 4, cansa), br = lerp(1, 0.25, cansa);
    s += MD(t, { x0: -300, x1: 2200, y0: 640, y1: 720, fileiras: 2, n: 20, s0: 0.36, s1: 0.48, c: BAALITA, seed: 43, bracos: (i, tt) => br * (0.7 + 0.3 * Math.sin(tt * 7 + i)), pula, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 8 + i)) });
    s += altarBaal(960, 800, 1.0, t);
    s += MD(t, { x0: -400, x1: 2300, y0: 900, y1: 1130, fileiras: 2, n: 12, s0: 0.85, s1: 1.15, c: (i) => BAALITA(i + 7), seed: 47, bracos: (i, tt) => br * (0.75 + 0.25 * Math.sin(tt * 6 + i * 1.3)), pula: pula * 1.2, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 7 + i * 2)) });
    s += ciscos(t * 3, 0, 300, 1920, 700, 14, 6, '#FFF4DA');
    const [sx, sy] = [Math.sin(t * 23) * 4 * br, Math.abs(Math.sin(t * 12)) * 5 * br];
    return O(V(s, 960, 520, lerp(1.0, 1.07, u), [sx, sy]), { vig: 1 });
  }
  function scNinguem(t) {
    const T0 = T.nin, tc = T0 + 0.15;
    let s = carmelo(t, { tarde: 1, sol: [1720, 380], mar: false, nuvens: false });
    s += MD(t, { x0: -200, x1: 2200, y0: 660, y1: 720, fileiras: 2, n: 14, s0: 0.36, s1: 0.46, c: BAALITA, seed: 53, bracos: 0, pula: 0, olhar: 0 });
    s += altarBaal(1000, 930, 1.55, t);
    // dois deles, esgotados, sentados no chão junto ao altar
    const b1 = ajoelha({ x: 420, s: 1.0, c: BAALITA(2), t, tilt: -8, hy: 18, lean: -4, face: { lid: 0.65, curve: -0.5, mouth: 'o', open: 0.4 + 0.2 * Math.sin(t * 6), sweat: true, look: [0.3, 0.6], brow: [[-0.6, 0.3], [-0.6, 0.3]] }, armL: { to: [-118, -60] }, armR: { to: [118, -60] } }, 980);
    const b2 = ajoelha({ x: 1560, s: 0.9, c: BAALITA(5), t, tilt: 10, hy: 22, face: { blink: 1, curve: -0.4, sweat: true }, armL: { to: [-40, -330], hand: 'open', front: true }, armR: { to: [110, -80] } }, 1000);
    s += b1.tudo + b2.tudo;
    // o corvo cruza o céu
    const cx = lerp(-200, 2200, prog(t, tc, tc + 1.6));
    s += corvo(cx, 300 - Math.sin(prog(t, tc, tc + 1.6) * PI) * 80, 1.0, t * 13) + corvo(cx - 260, 360 - Math.sin(prog(t, tc, tc + 1.6) * PI) * 60, 0.75, t * 12 + 1);
    return O(V(s, 980, 520, lerp(1.0, 1.05, prog(t, T0, T.ora))), { vig: 1.1 });
  }

  // ================================================================ 21. "Elias orou. E o fogo do Senhor caiu e queimou tudo: o sacrifício, a lenha e até as pedras do altar."
  // (a) Elias de joelhos, braços erguidos, junto do altar refeito (as doze pedras e a valeta com água, 1 Kings 18:31-35)
  function scOracao(t) {
    const T0 = T.ora, tO = wt(21, 'prayed') - 0.35, ergue = EZ.over(prog(t, tO, tO + 0.4));
    let s = carmelo(t, { tarde: 1, sangue: 0.45, sol: [300, 420], mar: true });
    s += povoLonge(t, 1500, 2300, 660, 89, 12) + MD(t, { x0: -300, x1: 260, y0: 650, y1: 700, fileiras: 2, n: 8, s0: 0.3, s1: 0.4, c: BAALITA, seed: 59, olhar: 0.8, pula: 0 });
    s += altarSenhor(1330, 880, 0.95, t, { agua: 1 });
    const el = ajoelha({ x: 640, s: 1.28, c: ELIAS, t, bob: Math.sin(t * 1.6) * 1.5, tilt: lerp(0, -3, ergue), hy: -6 * ergue,
      face: { look: [lerp(0.6, 0.1, ergue), lerp(0, -0.9, ergue)], blink: ergue > 0.5 ? 1 : piscar(t, 2), brow: [[-0.2 * ergue, 0.4 * ergue], [-0.2 * ergue, 0.4 * ergue]], curve: 0 },
      armL: { to: lerp2([-90, -170], [-200, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 }, armR: { to: lerp2([90, -170], [200, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 } }, 920);
    s += el.tudo;
    // o vento para; a luz baixa
    const z = lerp(1.0, 1.08, prog(t, T0, T.ceu));
    return O(V(s, lerp(900, 860, prog(t, T0, T.ceu)), 500, z), { vig: 1.15 });
  }
  // (b) o céu se abre e a coluna de fogo desce; o impacto
  function scCeu(t) {
    const T0 = T.ceu, ab = E.out(prog(t, T0 + 0.05, T0 + 0.7)), desce = Math.pow(prog(t, T0 + 0.45, FOGO), 1.7), bateu = t >= FOGO, d = t - FOGO;
    const AX = 960, AY = 960, AS = 0.5;
    let s = carmelo(t, { tarde: 1, sangue: 0.6, sol: [180, 860], hz: 900, mar: true, nuvens: false });
    // o céu escurece antes e abre
    s += `<rect x="-1000" y="-800" width="3920" height="2000" fill="#1E1028" opacity="${r3(0.66 * (1 - ab * 0.2))}"/>`;
    s += glow(AX, -120, 240 + 760 * ab, 0.85 * ab, 'jzGlowW') + glow(AX, -60, 200 + 500 * ab, 0.6 * ab, 'b2Fogo') + raios(t, AX, -120, { c: '#FFE6B0', op: 0.4 * ab, r0: 160 + 200 * ab, n: 18 });
    const r = rng(77);
    for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI + r() * 0.3, dd = 130 + 900 * ab + r() * 140, x = AX + Math.cos(a + ab * 0.6) * dd * 1.4, y = -120 + Math.sin(a + ab * 0.6) * dd * 0.45, sc = 1.9 + r() * 1.6;
      // a borda virada para a luz fica dourada
      s += cloud(x - 56 * sc - Math.cos(a) * 16 * sc * ab, y - Math.sin(a) * 9 * sc * ab, sc, mix('#5A4466', '#FFD890', 0.8 * ab), mix('#3E2E4A', '#FFB060', 0.8 * ab)) + cloud(x - 56 * sc, y, sc, mix('#5A4466', '#6E4A6A', ab), mix('#3E2E4A', '#4A2E46', ab)); }
    // o povo nos dois lados, no horizonte
    const recua = bateu ? E.out(prog(t, FOGO, FOGO + 0.3)) : 0;
    s += fileiraP(t, { x0: -300, x1: 640, y: 930, s: 0.34, n: 14, seed: 91, c: BAALITA, bracos: () => recua, olhar: () => 0.9 }) + fileiraP(t, { x0: 1280, x1: 2240, y: 930, s: 0.34, n: 14, seed: 93, c: POVO, bracos: () => recua * 0.8, olhar: () => -0.9 });
    s += altarSenhor(AX, AY, AS, t, { agua: 1, brasa: bateu ? 0.2 * clamp(d * 2) : 0, lenha: bateu ? clamp(d * 0.3) : 0, boi: bateu ? clamp(d * 0.4) : 0 });
    s += ajoelha({ x: 700, s: 0.42, c: ELIAS, t, face: { look: [0.3, -1], blink: 1 }, armL: { to: [-200, -560], hand: 'open' }, armR: { to: [200, -560], hand: 'open' } }, 980).tudo;
    // a coluna
    const yb = bateu ? AY - 200 * AS : lerp(-300, AY - 200 * AS, desce);
    s += colunaFogo(AX, -600, yb, bateu ? lerp(240, 300, clamp(d * 2)) : 200, t, t > T0 + 0.5 ? 1 : 0);
    if (!bateu && desce > 0) s += glow(AX, yb, 300, 0.9, 'b2Fogo');
    if (bateu) {
      // a onda de choque e a poeira
      const q = E.out(prog(t, FOGO, FOGO + 0.7));
      s += `<ellipse cx="${AX}" cy="${AY + 10}" rx="${f1(80 + 1500 * q)}" ry="${f1(14 + 110 * q)}" fill="none" stroke="#FFF2C8" stroke-width="${f1(26 * (1 - q) + 2)}" opacity="${r3(0.85 * (1 - q))}"/>`;
      for (let i = 0; i < 12; i++) { const sd = i % 2 ? 1 : -1, k = (i >> 1) / 6; s += puff(AX + sd * (60 + q * (300 + 700 * k)), AY - 10 - q * (40 + 90 * k), 40 + q * 140 * (0.6 + k), 0.55 * (1 - prog(t, FOGO, FOGO + 1.0)), t, i, '#C8946A'); }
      s += fogueira(AX, AY - 200 * AS, 420, 380 * clamp(d * 4), t, 7, { n: 7 });
      s += centelhas(AX, AY - 120, t, 30, 5, 500, 700);
    }
    const [sx, sy] = tremor(t, FOGO, 36, 0.8);
    const wy = lerp(380, 470, E.inOut(prog(t, T0 + 0.3, FOGO)));
    return O(V(s, AX, wy, lerp(1.0, 1.05, prog(t, T0, T.eng)) + (bateu ? 0.04 * EZ.over(prog(t, FOGO, FOGO + 0.25)) : 0), [sx, sy]) + clarao(t, FOGO, 0.3, 0.95), { vig: 1.1 });
  }
  // (c) mais perto: o altar engolido pelo fogo; Elias em silhueta na frente; o povo recua
  function scEngole(t) {
    const T0 = T.eng, d = t - FOGO, AX = 1120, AY = 930, AS = 1.15;
    let s = carmelo(t, { tarde: 1, sangue: 0.7, sol: [-200, 800], mar: false, nuvens: false });
    s += escuro(0.25, '#2A1020');
    const col = 1 - prog(t, T0, T.sac2 + 0.6);
    s += fogueira(AX, AY - 210 * AS, 760, 640, t, 11, { n: 9, halo: 1.45 });
    s += altarSenhor(AX, AY, AS, t, { agua: lerp(1, 0.6, prog(t, T0, T.sac2)), brasa: 0.25 + 0.15 * prog(t, T0, T.sac2), lenha: 0.25, boi: 0.3 });
    s += fogueira(AX, AY - 200 * AS, 640, 420, t + 0.4, 13, { n: 7, op: 0.85, semHalo: true });
    s += colunaFogo(AX, -700, AY - 260 * AS, 330, t, col);
    s += fumaca(AX, AY - 600, t, 10, 3, 600, 0.35) + centelhas(AX, AY - 200, t, 40, 9, 800, 900);
    // o povo ao fundo, recuando de braços erguidos
    s += SIL(fileiraP(t, { x0: 1600, x1: 2300, y: 1000, s: 0.9, n: 5, seed: 97, c: POVO, bracos: () => 0.9 }));
    const el = ajoelha({ x: 430, s: 1.22, c: ELIAS, t, face: { look: [0.6, -0.6] }, armL: { to: [-200, -560], hand: 'open' }, armR: { to: [200, -560], hand: 'open' } }, 1040);
    s += SIL(el.tudo);
    const [sx, sy] = tremor(t, T0, 16, 0.6);
    return O(V(s, 1000, 520, lerp(1.0, 1.04, prog(t, T0, T.sac2)), [sx + Math.sin(t * 40) * 3, sy + Math.cos(t * 37) * 3]), { vig: 1.2 });
  }
  // (d) "o sacrifício, a lenha": o novilho e a lenha somem no fogo
  function scSacrificio(t) {
    const T0 = T.sac2, tS = wt(21, 'sacrifice'), tL = wt(21, 'wood');
    const boi = clamp(0.3 + 0.7 * prog(t, tS - 0.15, tS + 0.85)), len = clamp(0.25 + 0.75 * prog(t, tL - 0.35, tL + 0.5));
    let s = carmelo(t, { tarde: 1, sangue: 0.8, sol: [-400, 800], mar: false, nuvens: false }) + escuro(0.35, '#2A1020');
    const AX = 960, AY = 1240, AS = 1.9;
    s += fogueira(AX, AY - 210 * AS, 1100, 900, t, 17, { n: 9, halo: 1.3 });
    s += altarSenhor(AX, AY, AS, t, { agua: 0.5, brasa: 0.35 + 0.1 * prog(t, T0, T.ped), lenha: len, boi });
    s += fogueira(AX, AY - 210 * AS + 20, 980, lerp(250, 420, len), t + 0.7, 19, { n: 9, op: 0.85, semHalo: true });
    s += centelhas(AX, AY - 400, t, 46, 21, 1000, 1000) + fumaca(AX, 300, t, 8, 7, 900, 0.3);
    return O(V(s, 960, lerp(520, 560, prog(t, T0, T.ped)), lerp(1.0, 1.05, prog(t, T0, T.ped))), { vig: 1.25 });
  }
  // (e) "e até as pedras do altar.": as pedras em brasa, a água da valeta some, e o fogo ruge sozinho (0,9 s)
  function scPedras(t) {
    const T0 = T.ped, tP = wt(21, 'stones'), b = clamp(0.35 + 0.65 * prog(t, tP - 0.4, tP + 0.7)), der = E.inOut(prog(t, fim(21) - 0.1, fim(21) + 0.9));
    const recua = E.inOut(prog(t, fim(21) - 0.3, T.est - 0.1));
    let s = carmelo(t, { tarde: 1, sangue: 0.85, sol: [-400, 800], mar: true, nuvens: false }) + escuro(0.3, '#2A1020');
    const AX = 1120, AY = 900, AS = 1.1;
    s += povoLonge(t, 1700, 2500, 680, 95, 10, '#2A1418');
    s += fogueira(AX, AY - 210 * AS * (1 - 0.8 * der), lerp(760, 680, der), lerp(700, 640, der), t, 23, { n: 9, halo: 1.4 });
    s += altarSenhor(AX, AY, AS, t, { agua: 1 - prog(t, T0, tP + 0.6), brasa: b, derrete: der, lenha: 1, boi: 1 });
    // a água da valeta vira vapor
    const vap = Math.sin(prog(t, T0 - 0.2, tP + 1.0) * PI);
    for (let i = 0; i < 8; i++) { const ph = (t * 0.6 + i / 8) % 1, x = AX + (i % 2 ? 1 : -1) * (220 + (i * 37) % 160) * AS; s += puff(x, AY + 10 - ph * 260, 30 + ph * 70, 0.55 * vap * (1 - ph), t, i, '#F2ECE6'); }
    s += fogueira(AX, AY - 200 * AS * (1 - 0.8 * der), lerp(640, 600, der), lerp(300, 330, der), t + 0.3, 29, { n: 7, op: 0.8, semHalo: true });
    s += centelhas(AX, AY - 300, t, 36, 31, 800, 900);
    // Elias, de pé, contra o fogo
    s += SIL(fig({ x: 380, y: 950, s: 1.05, c: { ...ELIAS, cloak: '#000' }, t, noShadow: true, cloakWind: 0.25 + 0.1 * Math.sin(t * 3), armR: { to: [120, -210], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } }).tudo);
    const wx = lerp(AX, 960, recua), wy = lerp(AY - 120, 520, recua), z = lerp(lerp(1.65, 1.75, prog(t, T0, fim(21))), 1.0, recua);
    return O(V(s, wx, wy, z, [Math.sin(t * 31) * 2, Math.cos(t * 29) * 2]), { vig: 1.2 });
  }

  // ================================================================ 22. "Naquele dia, os profetas de Baal foram mortos." (sem violência: 1 Kings 18:40)
  // (a) o altar de Baal racha e desmorona: as pedras soltam, a lenha fria rola, a poeira sobe
  function scAltarCai(t) {
    const T0 = T.est, tR = T0 + 0.2, tT = wt(22, 'day') - 0.05, tC = tT + 0.42, dc = t - tC;
    const racha = E.out(prog(t, tR, tR + 0.3)), bal = t < tT ? Math.sin(prog(t, tR + 0.15, tT) * PI * 4) * 1.6 * prog(t, tR, tT) : 0;
    let s = carmelo(t, { tarde: 1, sangue: 1, sol: [1500, 640], mar: false, nuvens: false, hz: 660 });
    const AX = 960, AY = 900, AS = 1.18;
    // poeira atrás, quando as pedras batem no chão
    let po = '';
    if (dc > 0) for (let i = 0; i < 10; i++) { const sd = i % 2 ? 1 : -1, k = (i >> 1) / 5; po += puff(AX + sd * (80 + dc * (260 + 320 * k)), AY - 30 - dc * (70 + 60 * k) - (i % 3) * 20, 50 + dc * 150 + i * 6, 0.55 * (1 - prog(t, tC, tC + 1.3)), t, i, '#C89A80'); }
    s += po + altarBaalDesaba(AX, AY, AS, t, { racha, bal, tT, tC });
    // poeira rasteira na frente e pedrinhas que voam
    if (dc > 0) {
      for (let i = 0; i < 6; i++) s += puff(AX - 450 + i * 180, AY + 20 - dc * 25, 36 + dc * 70, 0.4 * (1 - prog(t, tC, tC + 1.0)), t, i + 11, '#C89A80');
      const rr = rng(8);
      for (let i = 0; i < 12; i++) { const vx = (rr() - 0.5) * 900, vy = -260 - rr() * 380, x = AX + vx * dc, y = AY - 60 + vy * dc + 1500 * dc * dc; if (y < AY + 24) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(6 + rr() * 8)}" fill="#946A4C" ${stk(3)}/>`; }
    }
    const [sx, sy] = tremor(t, tC, 26, 0.5);
    return O(V(s, 960, lerp(640, 660, E.inOut(prog(t, T0, T.rio))), lerp(1.24, 1.12, E.inOut(prog(t, tT, T.rio))), [sx, sy]), { vig: 1.2 });
  }
  // (b) o riacho de Quisom ao entardecer, os mantos vermelhos largados na margem, corvos ao longe
  function scRiacho(t) {
    const T0 = T.rio, u = prog(t, T0, T.aca);
    let s = ceuLargo('jzSkyRed') + glow(1500, 520, 520, 0.6) + `<circle cx="1500" cy="520" r="80" fill="#FFE2A0"/>`;
    s += hills(560, 70, 0.0025, 61, '#6A3434', 0, -800, 3000) + hills(640, 50, 0.004, 63, '#553030', 0, -800, 3000);
    s += rect(-800, 640, 3800, 1000, '#6A4A3A');
    // o riacho em perspectiva, de trás para a frente
    const rio = 'M 1100 640 C 1000 700 1060 760 900 820 C 700 900 300 960 -800 1040 L -800 1300 C 400 1150 1000 1000 1300 860 C 1450 790 1300 700 1260 640 Z';
    s += `<path d="${rio}" fill="url(#b2Rio)" ${stk(6)}/>`;
    for (let i = 0; i < 12; i++) { const ph = (t * 0.25 + i / 12) % 1, x = lerp(1180, -400, ph) + Math.sin(i * 3) * 60, y = lerp(660, 1160, ph); s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(30 + ph * 50)} -6 ${f1(60 + ph * 100)} 0" stroke="#FFD8B0" stroke-width="${f1(3 + ph * 4)}" fill="none" opacity="${r3(0.5 * Math.sin(ph * PI))}" stroke-linecap="round"/>`; }
    // pedras e capim nas margens
    const r = rng(65);
    for (let i = 0; i < 16; i++) { const x = -600 + r() * 2600, y = 700 + r() * 500; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(26 + r() * 40)}" ry="${f1(12 + r() * 16)}" fill="#5A4A44" ${stk(4)}/>`; }
    // os mantos largados na margem e um preso numa pedra dentro da água
    // manto largado no chão (visto de cima, achatado): o corpo, as mangas abertas, a gola, a faixa dourada e as dobras
    const manto = (x, y, s_, rot, cor) => { const dk = shade(cor, 0.72); return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s_)} ${r3(s_ * 0.42)})">` +
      `<ellipse cx="0" cy="40" rx="190" ry="40" fill="#000" opacity="0.2"/>` +
      `<path d="M -60 -150 L 60 -150 L 70 -120 L 190 -96 C 206 -60 200 -30 180 -20 L 90 -40 L 120 140 C 60 160 -60 160 -120 140 L -90 -40 L -180 -20 C -200 -30 -206 -60 -190 -96 L -70 -120 Z" fill="${cor}" ${stk(6)}/>` +
      `<path d="M -36 -150 Q 0 -110 36 -150" fill="${dk}" ${stk(5)}/><path d="M -100 10 L 100 10" stroke="#E4B750" stroke-width="16" stroke-linecap="round"/><path d="M -60 40 C -40 80 -50 110 -70 140 M 30 30 C 50 70 40 110 50 146 M -150 -70 C -120 -60 -100 -56 -86 -60 M 150 -70 C 120 -60 100 -56 86 -60" fill="none" stroke="${dk}" stroke-width="7" stroke-linecap="round"/></g>`; };
    s += manto(1540, 880, 0.95, -14, '#B4472C') + manto(1830, 990, 0.85, 10, '#9E3B26') + manto(1360, 1060, 1.1, -4, '#C2502E') + manto(300, 1000, 0.8, 16, '#A8442A');
    // um pano de cabeça com a faixa dourada, e outro manto preso numa pedra, mexendo na correnteza
    s += G(1700, 1080, 0.9, `<path d="M -70 0 C -80 -30 -30 -50 10 -44 C 50 -50 80 -20 72 6 C 40 20 -40 22 -70 0 Z" fill="#D2683A" ${stk(5)}/><path d="M -60 -12 C -20 -30 30 -30 64 -10" fill="none" stroke="#E4B750" stroke-width="9" stroke-linecap="round"/>`, -8);
    s += `<ellipse cx="640" cy="975" rx="70" ry="24" fill="#5A4A44" ${stk(4)}/>` + manto(640, 968, 0.55, -24 + Math.sin(t * 2) * 6, '#B4472C');
    s += `<path d="M 1160 660 C 1080 740 1000 800 820 870 C 600 950 300 1000 -100 1060" fill="none" stroke="#FFB070" stroke-width="10" stroke-linecap="round" opacity="${r3(0.35 + 0.1 * Math.sin(t * 3))}" stroke-dasharray="60 40"/>`;
    // a árvore seca com os corvos, ao longe
    s += `<path d="M 1900 660 L 1900 420 M 1900 520 L 1840 450 M 1900 480 L 1960 410 M 1900 440 L 1870 380" stroke="#2A1418" stroke-width="12" stroke-linecap="round" fill="none"/>` + corvo(1846, 448, 0.4, 0.6) + corvo(1962, 404, 0.36, 0.8, true);
    s += corvo(lerp(2200, 1200, u), 300 + Math.sin(t * 2) * 10, 0.45, t * 11, true);
    return O(V(s, lerp(1000, 1160, E.inOut(u)), 600, lerp(1.08, 1.12, u)), { vig: 1.3 });
  }

  // ================================================================ 23. "Acabe contou tudo a Jezabel." (1 Kings 19:1)
  function scAcabe(t) {
    const T0 = T.aca, tC = wt(23, 'told') - 0.1, tT = wt(23, 'everything') - 0.05, tJ = wt(23, 'Jezebel') - 0.1;
    let s = salaoW(t, { noite: true });
    // Acabe: mãos lá no alto, que descem num gesto de fogo caindo, e abrem
    const ergue = EZ.over(prog(t, T0 + 0.1, T0 + 0.35)), desce = E.in(prog(t, tC, tC + 0.28)), abre = EZ.over(prog(t, tT, tT + 0.25));
    const mao = (sd) => [sd * lerp(lerp(lerp(108, 150, ergue), 70, desce), 230, abre) , lerp(lerp(lerp(-128, -560, ergue), -170, desce), -300, abre)];
    const pulo = Math.abs(Math.sin(prog(t, tC, tC + 0.4) * PI)) * 18;
    const fing = Math.sin(t * 30) * 8 * (desce > 0 && abre < 1 ? 1 : 0);
    const ac = fig({ x: 700, y: 980, s: 1.1, c: ACABE, t, bob: -pulo + Math.sin(t * 9) * 2, lean: 4 * desce - 2 * abre, tilt: Math.sin(t * 7) * 2,
      face: { look: [0.85, -0.1 + 0.3 * desce], wide: 0.8, brow: [[-0.7, 0.8], [-0.7, 0.8]], mouth: 'o', open: 0.5 + 0.3 * Math.abs(Math.sin(t * 9)), sweat: true, crownRot: -6 + Math.sin(t * 8) * 4 },
      armL: { to: [mao(-1)[0], mao(-1)[1] + fing], hand: 'open', l1: 104, l2: 100 }, armR: { to: [mao(1)[0], mao(1)[1] - fing], hand: 'open', l1: 104, l2: 100 } });
    const fecha = E.inOut(prog(t, tT - 0.1, tJ + 0.35));
    const jz = fig({ x: 1260, y: 980, s: 1.12, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, tilt: lerp(2, -4, fecha), lean: -1,
      face: { liner: [1, 1], look: [-0.85, 0], lid: lerp(0.15, 0.5, fecha), smirk: 0.4 * (1 - fecha), curve: lerp(0.2, -0.35, fecha), brow: [[lerp(0, 1.0, fecha), 0], [lerp(0, 1.0, fecha), 0]], blink: piscar(t, 1.9) * (1 - fecha), ear: 0 },
      armL: { to: [-30, -200], front: true }, armR: { to: [40, -214], front: true } });
    s += ac.tudo + jz.tudo;
    const z = lerp(1.0, 1.22, E.inOut(prog(t, tT - 0.2, T.enr))), wx = lerp(980, 1180, E.inOut(prog(t, tT - 0.2, T.enr)));
    return O(V(s, wx, lerp(500, 470, prog(t, T0, T.enr)), z), { vig: 1.2 });
  }

  // ================================================================ 24. "E ela mandou um mensageiro a Elias. Com um recado:" (1 Kings 19:2)
  // (a) ela enrola o pergaminho, devagar, de perto
  function scEnrola(t) {
    const T0 = T.enr, en = E.inOut(prog(t, T0 + 0.25, T.men - 0.25));
    // o salão atrás dela, escurecido (sem desfoque, que custa caro num quadro inteiro)
    let s = salaoW(t, { noite: true, trono: false }) + `<rect x="-600" y="-500" width="3120" height="2100" fill="#140A12" opacity="0.5"/>`;
    const S = 2.0, X = 960, Y = 380 + 398 * S, a = 1 - en, HY = -232, meia = ((120 + 200 * a) / 2 + 6) * 0.95 / S;
    const jz = fig({ x: X, y: Y, s: S, c: JEZ, t, crown: true, noShadow: true, bob: Math.sin(t * 2) * 2, tilt: 3,
      face: { liner: [1, 1], look: [0, 0.75], lid: lerp(0.45, 0.55, en), brow: [[0.7, 0], [0.7, 0]], curve: lerp(-0.1, 0.25, prog(t, T.men - 0.6, T.men)), smirk: prog(t, T.men - 0.6, T.men), blink: 0 },
      armL: { to: [-meia, HY], hand: 'fist', front: true }, armR: { to: [meia, HY], hand: 'fist', front: true } });
    const [, py] = ponto({ x: X, y: Y, s: S, bob: Math.sin(t * 2) * 2 }, 0, HY);
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + pergaminho(X, py, 0.95, { aberto: a, h: 300 }) + jz.bracoL + jz.bracoR;
    return O(V(s, 960, 540, lerp(1.0, 1.05, prog(t, T0, T.men))), { vig: 1.3 });
  }
  // (b) entrega o rolo ao mensageiro, que sai correndo; a câmera volta para ela
  function scMensageiro(t) {
    const T0 = T.men, tE = wt(24, 'Elijah') - 0.2, tSai = wt(24, 'With') - 0.3, tR = wt(24, 'message') - 0.3;
    let s = salaoW(t, { noite: true });
    const da = EZ.over(prog(t, T0 + 0.05, tE + 0.1)), passa = E.inOut(prog(t, tE + 0.1, tE + 0.35)), recolhe = E.inOut(prog(t, tE + 0.35, tE + 0.75));
    const levanta = E.inOut(prog(t, tE + 0.35, tSai)), corre = prog(t, tSai, tSai + 0.9), corrend = corre > 0;
    // Jezabel estende o rolo
    const jzo = { x: 760, y: 980, s: 1.1, c: JEZ, t, crown: true, bob: Math.sin(t * 2) * 2, tilt: -2 + 4 * prog(t, tSai, tR),
      face: { liner: [1, 1], look: [lerp(0.9, 1, corre), lerp(0.3, 0, levanta)], lid: lerp(0.4, 0.55, prog(t, tR, LIMITES[2])), smirk: lerp(0.4, 1, prog(t, tSai, tR + 0.2)), curve: lerp(0.1, 0.4, prog(t, tSai, tR + 0.2)), brow: [[0.5, 0], [-0.2, 0.4]], blink: piscar(t, 0.4) },
      armR: { to: lerp2(lerp2([100, -150], [250, -250], da), [110, -150], recolhe), hand: 'fist', l1: 106, l2: 102 }, armL: { to: [-60, -190], front: true } };
    const jz = fig(jzo);
    // o mensageiro: de joelhos, pega o rolo, levanta e sai correndo para a direita
    const mx = 1250 + E.in(corre) * 1400, mk = 1 - levanta;
    const hmL = lerp2([-150, -250], [-100, -210], passa), hmR = lerp2([-70, -236], [-40, -214], passa);
    const mo = { x: mx, s: 1.0, c: MENSAGEIRO, t, lean: corrend ? 12 : -4 * mk, tilt: corrend ? 0 : -4,
      face: { look: corrend ? [1, 0] : [-1, -0.3], brow: [[-0.3, 0.3], [-0.3, 0.3]], wide: 0.3, blink: piscar(t, 2.2) },
      armL: corrend ? null : { to: hmL, hand: 'open', front: true }, armR: corrend ? { to: [96, -250], hand: 'fist' } : { to: hmR, hand: 'open', front: true }, walk: corrend ? t * 18 : null };
    const mo2 = { ...mo, y: 980 + 118 * mo.s * (mk > 0.02 ? mk : 0) };
    const ms = mk > 0.02 ? ajoelha(mo, 980, mk) : fig({ ...mo, y: 980 });
    s += jz.tudo + ms.tudo;
    // o rolo: na mão dela, depois nas dele
    const hj = ponto(jzo, jzo.armR.to[0], jzo.armR.to[1]), hm = corrend ? ponto(mo2, 96, -250) : ponto(mo2, (hmL[0] + hmR[0]) / 2, (hmL[1] + hmR[1]) / 2);
    const rolo = lerp2(hj, hm, passa);
    s += pergaminho(rolo[0], rolo[1], 0.3, { aberto: 0, rot: corrend ? 60 : 90 });
    if (corre > 0.05 && corre < 1) s += rastro(mx - 60, 970, t, { n: 5, len: 260, s: 0.5, rate: 2.2, c: '#5A3438' });
    const fz = E.inOut(prog(t, tR - 0.2, LIMITES[2]));
    return O(V(s, lerp(1000, 780, fz), lerp(520, 480, fz), lerp(1.0, 1.55, fz)), { vig: 1.2 });
  }

  // ================================================================ linha do tempo
  const cenas = [
    { a: LIMITES[1], b: T.sac, f: (t) => selo(t, at(10), 1), ref: null, cut: true, dark: true },
    { a: T.sac, b: T.per, f: scSacada, ref: '1 Kings 18:4', cut: true, dark: true },
    { a: T.per, b: T.rua, f: scPerseguicao, ref: null, cut: true, dark: true },
    { a: T.rua, b: T.cav, f: scRuaManha, ref: null, cut: true },
    { a: T.cav, b: T.oba, f: scCavernas, ref: null, cut: true, dark: true },
    { a: T.oba, b: T.ban, f: scObadias, ref: null, cut: true, dark: true },
    { a: T.ban, b: T.taca, f: scBanquete, ref: '1 Kings 18:19', cut: true, dark: true },
    { a: T.taca, b: T.sil, f: scTaca, ref: null, cut: true, dark: true },
    { a: T.sil, b: T.mor, f: scSilencio, ref: null, cut: true, dark: true },
    { a: T.mor, b: T.eli, f: scMorro, ref: null, cut: true, dark: true },
    { a: T.eli, b: at(17), f: scEliasRosto, ref: null, cut: true, dark: true },
    { a: at(17), b: T.car, f: (t) => selo(t, at(17), 2), ref: null, cut: true, dark: true },
    { a: T.car, b: T.lad, f: scCarmeloLonge, ref: '1 Kings 18:20', cut: true },
    { a: T.lad, b: T.com, f: scLados, ref: [[wt(18, 'Elijah') - 0.55, '1 Kings 18:22']], cut: true, dark: (t) => t < wt(18, 'Elijah') - 0.2 },
    { a: T.com, b: T.cla, f: scCombinado, ref: '1 Kings 18:24', cut: true },
    { a: T.cla, b: T.nin, f: scClamor, ref: '1 Kings 18:26', cut: true, dark: true },
    { a: T.nin, b: T.ora, f: scNinguem, ref: null, cut: true, dark: true },
    { a: T.ora, b: T.ceu, f: scOracao, ref: '1 Kings 18:38', cut: true, dark: true },
    { a: T.ceu, b: T.eng, f: scCeu, ref: null, cut: true, dark: true },
    { a: T.eng, b: T.sac2, f: scEngole, ref: null, cut: true, dark: true },
    { a: T.sac2, b: T.ped, f: scSacrificio, ref: null, cut: true, dark: true },
    { a: T.ped, b: T.est, f: scPedras, ref: null, cut: true, dark: true },
    { a: T.est, b: T.rio, f: scAltarCai, ref: '1 Kings 18:40', cut: true, dark: true },
    { a: T.rio, b: T.aca, f: scRiacho, ref: null, cut: true, dark: true },
    { a: T.aca, b: T.enr, f: scAcabe, ref: '1 Kings 19:1', cut: true, dark: true },
    { a: T.enr, b: T.men, f: scEnrola, ref: null, cut: true, dark: true },
    { a: T.men, b: LIMITES[2], f: scMensageiro, ref: null, cut: true, dark: true },
  ];
  const som = [
    [at(10) + 0.35, 'carimbo', 0.9],
    [T.sac, 'tocha', 0.45, 3.3], [wt(11, 'starts') - 0.15, 'whoosh2', 0.3], [T.per + 0.05, 'corrida', 0.6],
    [T.rua, 'brisa', 0.35, 4.3], [wt(12, 'It') - 0.3, 'whoosh2', 0.3],
    [wt(13, 'hundred') - 0.05, 'tambor', 0.6], [T.cav, 'grilos', 0.3, 6.5], [T.oba + 0.1, 'passos_terra', 0.45], [wt(13, 'food'), 'pano', 0.35], [wt(13, 'water') + 0.05, 'agua', 0.3],
    [T.ban, 'multidao', 0.45, 5.6], [T.ban + 0.6, 'comer', 0.35], [wt(14, 'queens') - 0.05, 'taca', 0.6],
    [wt(15, 'Until') + 0.02, 'porta', 0.7], [wt(15, 'Until') + 0.02, 'vento_a', 0.5, 5.6], [wt(16, 'Elijah') - 0.2, 'whoosh2', 0.35],
    [at(17) + 0.35, 'carimbo', 0.9],
    [T.car, 'vento_a', 0.4, 6.7], [T.lad, 'multidao', 0.35, 3.6], [wt(18, 'Elijah') - 0.5, 'whoosh2', 0.4],
    [T.cla + 0.15, 'clamor', 0.65, 3.8], [T.cla + 0.25, 'tambor', 0.45],
    [T.nin + 0.15, 'corvos', 0.5], [T.nin, 'vento_a', 0.3, 1.6],
    [T.ora, 'brisa', 0.3, 1.8], [T.ceu, 'ceu_abre', 0.75], [T.ceu + 0.4, 'riser', 0.6], [FOGO, 'fogo_cai', 1.0], [FOGO, 'trovao', 0.8], [FOGO + 0.1, 'fogo', 0.75, 6.6],
    [wt(21, 'sacrifice'), 'brasas', 0.5], [wt(21, 'stones') - 0.1, 'pedras', 0.45],
    [T.est + 0.2, 'pedras', 0.4], [wt(22, 'day') + 0.37, 'baque', 0.85], [wt(22, 'day') + 0.4, 'pedras', 0.7],
    [T.rio, 'agua', 0.4, 2.1], [T.rio + 0.4, 'corvos', 0.35],
    [T.aca, 'passos_b', 0.4],
    [T.enr + 0.25, 'pergaminho', 0.6], [wt(24, 'Elijah') - 0.05, 'pergaminho', 0.35], [wt(24, 'With') - 0.3, 'corrida', 0.55],
  ];
  // peças deste bloco, para as cenas verticais do curto 2 (cenas/vertical2.js)
  const pecas = { V, mix, lerp2, glow, SIL, blur, clarao, escuro, DEFS2, O, carmelo, altarSenhor, altarBaal, MD, fileiraP, ajoelha, colunaFogo, fogueira, centelhas, fumaca, corvo, povoLonge, oliveira, cajadoP };
  return { cenas, som, pecas };
})();


// ====================================================================== bloco 3
// Bloco 3: o recado, o deserto e a vinha (frases 25 a 40; de LIMITES[2] a LIMITES[3]).
// 1 Kings 19:2-6 (a ameaça, a fuga, a giesta, o anjo) e 1 Kings 21:1-4 (a vinha de Nabote, a oferta, a recusa, o rei emburrado).
const BLOCO_3 = (() => {
  // ---------------------------------------------------------------- tempos (cortes no ritmo da fala)
  const T = {
    a25: LIMITES[2], c25: wt(25, 'if') - 0.12, v25: wt(25, 'like') - 0.15,
    a26: at(26), b26: wt(26, 'this') - 0.12,
    a27: at(27), m27: wt(27, 'afraid') - 0.1, f27: wt(27, 'And#2') - 0.15,
    a28: at(28), b28: wt(28, 'One') - 0.2,
    a29: at(29), b29: wt(29, 'sat') - 0.42,
    a30: at(30), a31: at(31), a32: at(32), b32: wt(32, 'An') - 0.2,
    a33: at(33), b33: wt(33, 'Only') - 0.15, a34: at(34),
    a35: at(35), b35: wt(35, 'there') - 0.15, a36: at(36),
    a37: at(37), b37: wt(37, 'He') - 0.15, c37: wt(37, 'Or') - 0.12,
    a38: at(38), b38: wt(38, 'The') - 0.12, a39: at(39),
    a40: at(40), b40: wt(40, 'lay') - 0.3, c40: wt(40, 'and#2') - 0.1, fim: LIMITES[3],
  };

  // ---------------------------------------------------------------- peças deste bloco
  // Elias com a capa (1 Kings 18:46 e 19:13): a mesma cor do manto, mais escura
  const ELM = { ...ELIAS, cloak: shade(ELIAS.robe, 0.68) };
  const ELIAS_DEITA = ELIAS;                                            // deitado, a capa vira caixa: sem ela
  // a família de Nabote na memória: o avô e o pai com o mesmo pano e a mesma faixa; o menino
  const AVO = { ...NABOTE, hair: '#E8E2D6', browCol: '#B8B2A8', beardLen: 30 };
  const PAI = { ...NABOTE, hair: '#3A2A22', browCol: '#2A1D16', beardLen: 10, robe: '#7A6A44' };
  const MENINO = { ...NABOTE, hair: '#2A1D16', browCol: '#2A1D16', beard: false, robe: '#8A7A4A' };
  // Acabe de costas (virado para a parede): sem barba e sem o enfeite da frente do manto
  const ACABE_COSTAS = { ...ACABE, beard: false, costume: null, sash: '#E4B750' };

  // centra o ponto (px, py) na tela, com zoom z
  const olha = (s, px, py, z, tx = 0, ty = 0) => cam(s, px, py, z, 960 - px + tx, 540 - py + ty);
  const tela = (cor, op) => (op > 0.004 ? `<rect x="-3000" y="-3000" width="8000" height="7000" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
  // céu em degradê vertical (cores calculadas no quadro: o dia passando)
  function gradV(stops, y1 = -500, y2 = 1100) {
    const id = 'b3g' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // luz de um lado (cor a, de xa) e sombra do outro (cor b, até xb)
  function luzLado(xa, xb, ca, oa, cb, ob) {
    const id = 'b3l' + (UID++);
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${xa}" y1="0" x2="${xb}" y2="0"><stop offset="0" stop-color="${ca}" stop-opacity="${oa}"/><stop offset="0.45" stop-color="${ca}" stop-opacity="0"/><stop offset="0.55" stop-color="${cb}" stop-opacity="0"/><stop offset="1" stop-color="${cb}" stop-opacity="${ob}"/></linearGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  // escuridão em volta de uma luz (x, y, raio): o que está perto da luz fica claro
  function escuro(x, y, r, cor, op, r0 = 0.25) {
    const id = 'b3e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="${r0}" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${op}"/></radialGradient><rect x="-3000" y="-3000" width="8000" height="7000" fill="url(#${id})"/>`;
  }
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // desfoque com a região do filtro presa ao quadro (o fundo desenha muito além da tela e o desfoque custa pela área)
  const borra = (inner, n = 7, R = [-260, -260, 2440, 1600]) => { const id = 'b3b' + (UID++); return `<filter id="${id}" filterUnits="userSpaceOnUse" x="${R[0]}" y="${R[1]}" width="${R[2]}" height="${R[3]}"><feGaussianBlur stdDeviation="${n}"/></filter><g filter="url(#${id})">${inner}</g>`; };
  // um ponto do boneco (coordenadas dele) na tela, para o boneco girado (figGira) e para o de pé
  const giraPt = (o, rot, px, py, gx, gy, kx = 1, ky = 1) => { const s = o.s || 1, a = rot * PI / 180, lx = gx * s * kx, ly = (190 * s + gy * s) * ky; return [px + lx * Math.cos(a) - ly * Math.sin(a), py + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (x, y, s, lean, X, Y) => { const a = -(lean || 0) * PI / 180, dx = X - x, dy = Y - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / s, (dx * Math.sin(a) + dy * Math.cos(a)) / s]; };
  // brilho de estrela (o reflexo no ouro e na uva)
  const estrela = (x, y, r, op) => (op > 0.02 ? `<path d="M ${f1(x)} ${f1(y - r)} L ${f1(x + r * 0.22)} ${f1(y - r * 0.22)} L ${f1(x + r)} ${f1(y)} L ${f1(x + r * 0.22)} ${f1(y + r * 0.22)} L ${f1(x)} ${f1(y + r)} L ${f1(x - r * 0.22)} ${f1(y + r * 0.22)} L ${f1(x - r)} ${f1(y)} L ${f1(x - r * 0.22)} ${f1(y - r * 0.22)} Z" fill="#FFFBE6" opacity="${r3(op)}"/>` : '');

  // Sentado no chão, de frente, abraçando os joelhos (o boneco só fica de pé): o corpo desce até o quadril tocar o
  // chão, os joelhos dobrados cobrem a barriga e os pés ficam na frente. y = chão.
  function sentado(o) {
    const s = o.s || 1, c = o.c, D = 140, k = o.k ?? 1;                // k: 0 de pé, 1 sentado (para a transição)
    const L = fig({ ...o, y: o.y + D * s * k, noShadow: true });
    const id = 'b3s' + (UID++);
    const clip = `<clipPath id="${id}"><rect x="-3000" y="-3000" width="8000" height="${f1(3000 + o.y + 2)}"/></clipPath>`;
    const ky = -112, kx = 50, rob = shade(c.robe, 0.94);
    const perna = (sd) => `<path d="M ${sd * kx - 50} 2 L ${sd * kx - 56} ${ky + 34} Q ${sd * kx} ${ky - 34} ${sd * kx + 56} ${ky + 34} L ${sd * kx + 50} 2 Z" fill="${rob}" ${stk(6)}/><path d="M ${sd * kx - 36} ${ky + 20} Q ${sd * kx} ${ky - 6} ${sd * kx + 36} ${ky + 20}" fill="none" stroke="${shade(rob, 0.8)}" stroke-width="5" stroke-linecap="round"/>`;
    const pes = [-1, 1].map((sd) => `<ellipse cx="${sd * (kx + 16)}" cy="-8" rx="34" ry="18" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/>`).join('');
    const sombra = `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 4 * s)}" rx="${f1(160 * s)}" ry="${f1(22 * s)}" fill="#000" opacity="0.2"/>`;
    const joelhos = G(o.x, o.y, s, `<g transform="scale(1 ${r3(Math.max(0.02, k))})">${pes + perna(-1) + perna(1)}</g>`);
    const corpo = `${clip}<g clip-path="url(#${id})">${L.tras}${L.corpo}${L.ombros}</g>`;
    return { ...L, sombra, corpo, joelhos, tudo: sombra + corpo + L.cabeca + joelhos + L.bracoL + L.bracoR };
  }
  // Deitado de lado: como o figGira, mas o corpo fica mais fino na largura (kx) e um pouco mais comprido (ky), para
  // não virar uma caixa (o tronco do boneco é tão largo quanto comprido); a cabeça não muda. extra: svg no mesmo
  // sistema do boneco (antes de girar, já afinado), desenhado por cima do corpo e antes do braço da frente.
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
  // a nuca e a coroa de quem está de costas (cobre o rosto do boneco): mesmo lugar da cabeça do fig
  function nuca(c, glint = 0, crownRot = 0) {
    let g = `<circle r="101" fill="${c.hair}" ${stk(6.5)}/><path d="M -70 -60 Q -20 -96 40 -84" fill="none" stroke="${shade(c.hair, 1.6)}" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`;
    g += [-1, 1].map((sx) => `<path d="M ${sx * 96} -10 q ${sx * 22} 14 ${sx * 2} 40" fill="${c.skin}" ${stk(5)}/>`).join('');
    g += `<g transform="translate(0 -90) rotate(${f1(crownRot)})">${crownSvg(c.gems, glint)}</g>`;
    return g;
  }

  // giesta (1 Kings 19:4): arbusto do deserto, muitos galhos finos e retos que saem da base, folhinhas e flor branca
  function giesta(x, base, s, t, o = {}) {
    const r = rng(o.seed || 31), cor = o.cor || '#7E8A5A', dk = shade(cor, 0.78);
    let tr = '', fo = '';
    for (let i = 0; i < 24; i++) {
      const a = -PI / 2 + (r() - 0.5) * 2.3, L = 230 + r() * 210, bend = (r() - 0.5) * 70, sw = Math.sin(t * 1.2 + i * 0.7) * 5;
      const x0 = (r() - 0.5) * 34, x1 = Math.cos(a) * L * 1.15 + sw, y1 = Math.sin(a) * L, cx = x1 * 0.45 + bend, cy = y1 * 0.55, w = 6 + r() * 4;
      const d = `M ${f1(x0)} 0 Q ${f1(cx)} ${f1(cy)} ${f1(x1)} ${f1(y1)}`;
      tr += `<path d="${d}" fill="none" stroke="${o.ol || OL}" stroke-width="${f1(w + 7)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.galho || '#6B5238'}" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
      for (let k = 0; k < 5; k++) {
        const u = 0.42 + k * 0.13, px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, py = 2 * (1 - u) * u * cy + u * u * y1;
        const la = a + (k % 2 ? 0.7 : -0.7);
        fo += `<ellipse cx="${f1(px + Math.cos(la) * 16)}" cy="${f1(py + Math.sin(la) * 16)}" rx="20" ry="8" transform="rotate(${f1(la * 180 / PI)} ${f1(px + Math.cos(la) * 16)} ${f1(py + Math.sin(la) * 16)})" fill="${k % 2 ? cor : dk}" stroke="${o.ol || OL}" stroke-width="3"/>`;
        if (o.flor !== false && r() < 0.35) fo += `<circle cx="${f1(px + (r() - 0.5) * 20)}" cy="${f1(py - 6)}" r="6" fill="${o.florCor || '#F4EFE2'}" stroke="${o.ol || OL}" stroke-width="2"/>`;
      }
    }
    return G(x, base, s, `<ellipse cx="0" cy="6" rx="300" ry="34" fill="#000" opacity="0.16"/>` + tr + fo);
  }
  // pão assado sobre brasas (1 Kings 19:6)
  function paoBrasas(x, y, s, t) {
    let g = `<ellipse cx="0" cy="8" rx="70" ry="16" fill="#2A1A14" ${stk(4)}/>`;
    for (let i = 0; i < 9; i++) { const bx = -52 + i * 13, by = 2 - (i % 3) * 5, k = 0.6 + 0.4 * Math.sin(t * 7 + i * 1.9); g += `<circle cx="${bx}" cy="${by}" r="${9 + (i % 2) * 3}" fill="${mix('#7A1E10', '#FF8A2A', k)}" stroke="#2A1A14" stroke-width="2.5"/>`; }
    g += [-60, 60].map((sx) => `<ellipse cx="${sx}" cy="4" rx="16" ry="11" fill="#6A625A" ${stk(3.5)}/>`).join('');
    g += `<g transform="translate(0 -18)">${paoSvg(0, 0, 0.95)}</g>`;
    for (let i = 0; i < 2; i++) { const ph = ((t * 0.6 + i * 0.5) % 1); g += `<path d="M ${-14 + i * 26} ${f1(-40 - ph * 60)} q 10 -14 0 -28 q -10 -14 0 -28" fill="none" stroke="#F3EEE4" stroke-width="5" stroke-linecap="round" opacity="${r3(0.5 * (1 - ph))}"/>`; }
    return brilho(x, y - 10 * s, 120 * s, 0.5) + G(x, y, s, g);
  }
  // folha de videira (cinco pontas) e cacho de uva
  function folhaVide(x, y, s, rot, cor) {
    const d = 'M 0 0 C -30 -10 -70 -10 -84 -40 C -70 -48 -56 -46 -50 -52 C -74 -76 -70 -106 -48 -118 C -36 -100 -24 -96 -16 -100 C -20 -128 -6 -150 0 -158 C 6 -150 20 -128 16 -100 C 24 -96 36 -100 48 -118 C 70 -106 74 -76 50 -52 C 56 -46 70 -48 84 -40 C 70 -10 30 -10 0 0 Z';
    return G(x, y, s, `<path d="${d}" fill="${cor}" ${stk(5)}/><path d="M 0 0 L 0 -140 M 0 -30 L -64 -46 M 0 -30 L 64 -46 M 0 -60 L -46 -104 M 0 -60 L 46 -104" fill="none" stroke="${shade(cor, 0.75)}" stroke-width="4" stroke-linecap="round"/>`, rot);
  }
  function cacho(x, y, s, t, cor = '#6B4A7A', gl = 0) {
    const rows = [5, 5, 4, 4, 3, 2, 1];
    let g = `<path d="M 0 -30 Q 6 -60 -10 -84" fill="none" ${stk(8)}/><path d="M 0 -30 Q 6 -60 -10 -84" fill="none" stroke="#5A4630" stroke-width="4"/>`;
    rows.forEach((n, ri) => { for (let k = 0; k < n; k++) { const bx = (k - (n - 1) / 2) * 26 + (ri % 2) * 3, by = -20 + ri * 22; g += `<circle cx="${bx}" cy="${by}" r="15" fill="${cor}" ${stk(3.5)}/><circle cx="${bx - 5}" cy="${by - 5}" r="4" fill="#FFFFFF" opacity="0.35"/>`; } });
    if (gl > 0.02) g += estrela(-20, 0, 26, gl);
    return G(x, y, s, g, Math.sin(t * 1.3 + x * 0.01) * 3);
  }
  // mureta de pedra (primeiro plano)
  function mureta(x0, x1, y, h, seed = 5) {
    const r = rng(seed);
    let s = rect(x0, y, x1 - x0, h, '#CDB38E', stk(6));
    for (let yy = y, row = 0; yy < y + h - 10; yy += 54, row++) { let x = x0 - (row % 2) * 60; while (x < x1) { const w = 110 + r() * 80; const ww = Math.min(w, x1 - x) - 10 - Math.max(0, x0 - x); if (ww > 8) s += `<rect x="${f1(Math.max(x0, x) + 5)}" y="${f1(yy + 5)}" width="${f1(ww)}" height="44" rx="10" fill="${r() < 0.5 ? '#D9C29C' : '#C4A884'}" stroke="#A88E6A" stroke-width="3"/>`; x += w; } }
    return s + `<rect x="${x0 - 10}" y="${y - 18}" width="${x1 - x0 + 20}" height="30" rx="10" fill="#D9C4A2" ${stk(6)}/>`;
  }
  // o recado enrolado: o rolo, a fita e a cera vermelha
  function rolo(x, y, s, rot = 0) {
    return G(x, y, s, `<rect x="-74" y="-24" width="148" height="48" rx="22" fill="#EBDCB8" ${stk(5)}/><path d="M -60 -10 L 60 -10" stroke="#D9C79E" stroke-width="6" stroke-linecap="round"/><ellipse cx="72" cy="0" rx="11" ry="23" fill="#D9C79E" ${stk(4)}/><ellipse cx="72" cy="0" rx="4" ry="9" fill="#B9A67E"/><path d="M -34 -24 L -34 24" stroke="#8E2F45" stroke-width="10"/><circle cx="-34" cy="2" r="15" fill="#B8343A" ${stk(4)}/><circle cx="-38" cy="-2" r="4" fill="#E8787A" opacity="0.7"/>`, rot);
  }
  // relógio de sol: uma estaca com pedrinhas em arco no chão
  function estaca(x, y, s) {
    return G(x, y, s, `<rect x="-9" y="-200" width="18" height="206" rx="6" fill="#7A5A3A" ${stk(5)}/><ellipse cx="0" cy="4" rx="34" ry="10" fill="#6A625A" ${stk(4)}/>`);
  }
  // mesa do palácio (o pergaminho em cima)
  const lamp = (x, y, s, t, ap = 0) => lamparina(x, y, s, t, ap);

  // ================================================================ 25. "Que os deuses me castiguem..."
  function fundoNoite(t, k = 1.5, cy = 420, junto = '') {
    // o salão desfocado; junto: o que vai desfocado com ele (a lamparina da frente), num desfoque só
    return borra(`<g transform="translate(960 ${cy}) scale(${k}) translate(-960 ${-cy})">${salaoW(t, { noite: true, trono: false })}</g>` + tela('#1A0610', 0.4) + junto);
  }
  // close de Jezabel com a luz vermelha da lamparina de lado. fase 0: começo da frase; fase 1: o fim ("com a deles")
  function scJez(t, fase) {
    const boca = bocaDe(t, 25), X = 860, S = 2.0, HY = 430, Y = HY + 398 * S;
    const tC = wt(25, 'deal'), tR = wt(25, 'severely'), tD = wt(25, 'killed'), tV = wt(25, 'your');
    let armR, hy = boca * 7, tilt = Math.sin(t * 1.7) * 1.5, look = [0.1, 0.05], brow = [[0.75, 0.05], [0.55, 0.2]], lid = 0.32, smirk = 0.35, curve = -0.05;
    if (fase === 0) {
      const sobe = EZ.over(prog(t, tC - 0.16, tC + 0.12)), aperta = prog(t, tR - 0.1, tR + 0.5);
      const sh = Math.sin(aperta * PI * 5) * 10 * (1 - aperta);
      armR = { to: [lerp(112, 170, sobe) + sh, lerp(-120, -378, sobe) + sh * 0.6], hand: sobe > 0.3 ? 'fist' : 'mitt', l1: 100, l2: 96 };
      hy += -8 * E.out(prog(t, tC - 0.1, tC + 0.2));
      tilt += -3 * sobe;
      brow = [[lerp(0.5, 0.85, sobe), 0.05], [lerp(0.4, 0.6, sobe), 0.2]];
    } else {
      const fecha = EZ.over(prog(t, tD - 0.12, tD + 0.08)), sobe = E.out(prog(t, T.v25, T.v25 + 0.35));
      armR = { to: [lerp(150, 162, sobe) - 8 * fecha, lerp(-160, -340, sobe) - 12 * fecha], hand: fecha > 0.4 ? 'fist' : 'open', l1: 100, l2: 96 };
      const fimS = prog(t, tD + 0.05, fim(25) + 0.25);
      smirk = lerp(0.4, 1, E.inOut(fimS)); curve = lerp(-0.05, 0.5, E.inOut(fimS)); lid = lerp(0.32, 0.52, fimS);
      look = [lerp(0.1, -0.08, prog(t, tV, tV + 0.3)), 0.05];
      brow = [[0.65, 0.1], [lerp(0.45, -0.35, fimS), lerp(0.2, 0.7, fimS)]];
      tilt += 4 * E.inOut(fimS);
    }
    const jz = fig({ x: X, y: Y, s: S, c: JEZ, crown: true, noShadow: true, t, hy, tilt, bob: Math.sin(t * 2.1) * 2.5,
      face: { liner: [1, 1], lid, smirk, curve, open: boca, mw: 28, look, brow, blink: boca > 0.05 ? 0 : piscar(t, 1.4), ear: Math.sin(t * 5) * 4, glint: 0.3 + 0.3 * Math.sin(t * 2.3) },
      armL: { to: [-104, -140] }, armR });
    let s = fundoNoite(t, 1.5, 420, lamp(330, 1040, 2.4, t));
    s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR;
    s += luzLado(250, 1750, '#FF3A1E', 0.34, '#08030A', 0.62);
    const z = fase === 0 ? kf(t, [[T.a25, 1.0], [tC - 0.14, 1.025, EZ.lin], [tC + 0.1, 1.06, E.out], [T.c25, 1.08, EZ.lin]]) : kf(t, [[T.v25, 1.1], [T.a26, 1.16, EZ.lin]]);
    return out(olha(s, X, HY + 40, z), { vig: 1.35 });
  }

  // o entardecer perto de Jezreel (Elias depois do Carmelo, 1 Kings 18:46)
  function crepusculo(t, o = {}) {
    let s = ceu('sangue', t, { solX: o.solX ?? 380, solY: o.solY ?? 600 });
    s += hills(660, 46, 0.003, 71, '#7A3B33', 0, -600, 2520);
    if (o.cidade !== false) s += jezreel(o.jx ?? 380, 668, 0.5, t, { wall: '#9A5A4A', shade: '#7A4038', hill: '#6A3430', ol: '#3A1A1A', janela: 0.9 });
    s += hills(730, 36, 0.0046, 73, '#5F2E29', 0, -600, 2520);
    s += rect(-600, 780, 3120, 900, '#6E3C30') + `<line x1="-600" y1="780" x2="2520" y2="780" stroke="#3A1A18" stroke-width="5"/>`;
    const r = rng(o.seed || 17);
    for (let i = 0; i < 22; i++) { const x = -500 + r() * 2900, y = 800 + r() * 500, k = 0.6 + (y - 780) / 600; s += r() < 0.5 ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(18 * k)}" ry="${f1(9 * k)}" fill="#5A3028" stroke="#3A1A18" stroke-width="3"/>` : `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-24 * k)} ${f1(-6 * k)} ${f1(-40 * k)} M ${f1(x + 8 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-18 * k)} ${f1(12 * k)} ${f1(-30 * k)}" stroke="#4A2A22" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // o mensageiro chega sem fôlego e lê o recado; Elias escuta (o texto diz que ela mandou o mensageiro "para dizer-lhe")
  function scRecado(t) {
    const t0 = T.c25, boca = bocaDe(t, 25), tN = wt(25, 'not'), tV = wt(25, 'life');
    const abre = EZ.over(prog(t, t0, t0 + 0.28));
    const ms = fig({ x: 730, y: 930, s: 0.96, c: MENSAGEIRO, t, bob: Math.sin(t * 9) * 4, hy: boca * 4, lean: 2,
      face: { look: [kf(t, [[t0, 0.1], [117.2, 0.1], [117.35, 0.85, EZ.snap], [117.9, 0.85], [118.05, 0.1, EZ.snap]]), kf(t, [[t0, 0.75], [117.2, 0.75], [117.35, -0.1, EZ.snap], [117.9, -0.1], [118.05, 0.75, EZ.snap]])], open: boca, mw: 24, sweat: true, brow: [[-0.3, 0.4], [-0.3, 0.4]], blink: piscar(t, 0.6) },
      armL: { to: [-96, -214], front: true }, armR: { to: [96, -214], front: true } });
    const susto = E.out(prog(t, tN - 0.1, tN + 0.3)), mao = EZ.over(prog(t, tV - 0.25, tV + 0.05));
    const el = fig({ x: 1190, y: 930, s: 1.0, c: ELM, t, bob: Math.sin(t * 2) * 2, hy: -susto * 8, lean: -2 * susto, cloakWind: 0.15 + 0.05 * Math.sin(t * 3),
      face: { look: [-0.85, lerp(0.35, 0.55, susto)], wide: susto * 0.7, brow: [[lerp(0.1, -0.6, susto), lerp(0, 0.8, susto)], [lerp(0.1, -0.6, susto), lerp(0, 0.8, susto)]], curve: -0.2 - 0.3 * susto, blink: piscar(t, 1.9) * (1 - susto) },
      armL: { to: [-108, -128] }, armR: { to: [lerp(108, 26, mao), lerp(-128, -300, mao)], hand: 'open', front: mao > 0.5 } });
    let s = crepusculo(t);
    s += el.sombra + el.tras + el.pes + el.corpo + (mao > 0.5 ? '' : el.bracoR) + el.bracoL + el.ombros + el.cabeca + (mao > 0.5 ? el.bracoR : '');
    s += ms.sombra + ms.tras + ms.pes + ms.corpo + ms.ombros + ms.cabeca;
    s += pergaminho(730, 930 - 214 * 0.96, 0.52, { aberto: abre, h: 250 }) + ms.bracoL + ms.bracoR;
    s += tela('#2A0E1A', 0.18);
    return out(olha(s, 960, 640, 1.0 + 0.06 * prog(t, t0, T.v25)), { vig: 1.2 });
  }

  // ================================================================ 26. "Traduzindo: amanhã, a esta hora, você morre."
  function scLe(t) {
    const X = 960, S = 2.0, HY = 390, Y = HY + 398 * S, tA = wt(26, 'tomorrow');
    const susto = EZ.over(prog(t, tA - 0.06, tA + 0.18));
    const lx = Math.sin((t - T.a26) * 7.5) * 0.35 * (1 - susto);
    const el = fig({ x: X, y: Y, s: S, c: ELM, noShadow: true, t, hy: 6 - susto * 16, bob: Math.sin(t * 2) * 2, cloakWind: 0.1,
      face: { look: [lx, lerp(0.8, 0.3, susto)], wide: susto * 0.8, brow: [[lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)], [lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)]], mouth: susto > 0.5 ? 'o' : null, curve: -0.2, blink: piscar(t, 2.2) * (1 - susto) },
      armL: { to: [-86, -208], front: true, hand: 'mitt' }, armR: { to: [86, -208], front: true, hand: 'mitt' } });
    let s = borra(`<g transform="translate(960 540) scale(1.4) translate(-960 -540)">${crepusculo(t, { solX: 1500, solY: 640, jx: 1500 })}</g>`);
    s += el.tras + el.corpo + el.ombros + el.cabeca;
    const treme = susto * Math.sin(t * 50) * 3;
    s += pergaminho(X + treme, Y - 208 * S, 0.96, { aberto: 1, h: 230, rot: -2 + treme * 0.3 });
    s += el.bracoL + el.bracoR;
    s += luzLado(-200, 1900, '#FF7A3A', 0.0, '#14060C', 0.45) + brilho(1600, 500, 700, 0.35);
    return out(olha(s, X, 520, kf(t, [[T.a26, 1.0], [tA - 0.06, 1.03, EZ.lin], [tA + 0.12, 1.08, E.out], [T.b26, 1.1, EZ.lin]])), { vig: 1.3 });
  }
  // o sol desce e a sombra da estaca anda até a marca; Elias engole em seco
  function scSombra(t) {
    const t0 = T.b26, tM = wt(26, 'dead'), p = E.inOut(prog(t, t0, tM));
    const solY = lerp(470, 676, p), solX = lerp(430, 360, p);
    let s = crepusculo(t, { solX, solY, cidade: false });
    s += tela('#1A0610', 0.25 * p);
    const GX = 700, GY = 900, MX = 1250;
    // as pedrinhas das horas, em fila no chão; a última, vermelha e riscada, é a marca
    for (let i = 0; i < 5; i++) { const mx = 860 + i * 97.5, my = 904 + i * 3, ult = i === 4; s += `<ellipse cx="${f1(mx)}" cy="${f1(my)}" rx="${ult ? 30 : 17}" ry="${ult ? 12 : 8}" fill="${ult ? '#B8564A' : '#8A6A5A'}" ${stk(3.5)}/>`; }
    s += `<path d="M ${MX - 22} 924 l 44 -8" stroke="#2A1014" stroke-width="5" stroke-linecap="round"/>`;
    // a sombra da estaca: cresce com o sol baixando, até a ponta tocar a marca
    const L = lerp(130, MX - GX, p), tx = GX + L, ty = GY + 3 + L * 0.024;
    s += `<path d="M ${GX} ${GY - 9} L ${f1(tx)} ${f1(ty - 3)} L ${f1(tx + 6)} ${f1(ty + 1)} L ${f1(tx)} ${f1(ty + 5)} L ${GX} ${GY + 9} Z" fill="#1A080C" opacity="0.72"/>`;
    if (t > tM) s += brilho(MX, 906, 120, 0.5 * Math.sin(prog(t, tM, tM + 0.5) * PI));
    s += estaca(GX, GY, 1.0);
    // Elias olha a sombra chegando; na palavra, engole em seco
    const g = prog(t, tM - 0.05, tM + 0.35), engole = Math.sin(g * PI);
    const el = fig({ x: 1420, y: 930, s: 1.02, c: ELM, t, bob: Math.sin(t * 2) * 2, squash: 0.05 * engole, hy: 8 * engole, cloakWind: 0.2,
      face: { look: [lerp(-0.75, -0.45, p), 0.85], wide: lerp(0.3, 0.85, prog(t, tM - 0.1, tM + 0.1)), brow: [[-0.6, 0.6], [-0.6, 0.6]], mouth: g > 0 && g < 0.45 ? 'o' : null, curve: g >= 0.45 ? -0.6 : -0.3, mw: g >= 0.45 ? 18 : 24, sweat: t > tM, blink: piscar(t, 0.8) * (t < tM - 0.3 ? 1 : 0) },
      armL: { to: [-112, -150], hand: 'fist', prop: (x, y) => rolo(x + 2, y + 6, 0.62, 78) }, armR: { to: [lerp(108, 40, engole), lerp(-128, -280, engole)], hand: 'open' } });
    s += `<path d="M 1420 934 L 2500 990 L 2500 1060 L 1420 944 Z" fill="#1E0C10" opacity="0.32"/>`;
    s += el.tudo;
    const [sx, sy] = tremor(t, tM, 12, 0.35);
    return out(olha(s, 1080, 660, 1.04 + 0.06 * prog(t, t0, T.a27), sx, sy), { vig: 1.25 });
  }

  // ================================================================ 27. o fogo que ele tinha visto; o medo; a fuga
  function altarCarmelo(x, y, t, fogo = 0) {
    let s = `<ellipse cx="${x}" cy="${y + 16}" rx="250" ry="40" fill="#5A7A8A" ${stk(5)}/><ellipse cx="${x}" cy="${y + 12}" rx="200" ry="28" fill="#B8A07E"/>`;
    const fila = (n, yy, w) => { let g = ''; for (let i = 0; i < n; i++) g += `<rect x="${f1(x - (n * w) / 2 + i * w + 3)}" y="${yy}" width="${w - 6}" height="44" rx="12" fill="${(i + n) % 2 ? '#B9AE9A' : '#A89C88'}" ${stk(5)}/>`; return g; };
    s += fila(5, y - 44, 70) + fila(4, y - 88, 70) + fila(3, y - 132, 70);
    s += [[-80, -150, 8], [0, -158, -4], [80, -150, -10], [-40, -170, 14], [40, -172, -12]].map(([dx, dy, r]) => `<rect x="${x + dx - 70}" y="${y + dy}" width="140" height="22" rx="10" fill="#8A6642" ${stk(5)} transform="rotate(${r} ${x + dx} ${y + dy + 11})"/>`).join('');
    s += [[-50, -186], [10, -192], [60, -184]].map(([dx, dy]) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="34" ry="20" fill="#9A4A3A" ${stk(5)}/>`).join('');
    if (fogo > 0) s += flames(x - 80, y - 140, 3.0 * fogo, t, 3) + flames(x + 80, y - 140, 2.8 * fogo, t + 0.5, 7) + flames(x, y - 170, 3.6 * fogo, t + 1, 11) + embers(x, y - 160, t, 24, 5, 420);
    return s;
  }
  function scFogo(t) {
    const t0 = T.a27, tF = wt(27, 'fire') - 0.12, k = E.out(prog(t, tF, tF + 0.3));
    let s = ceu('tarde', t, { solX: 1650, solY: 260 });
    s += tela('#2A2430', 0.62 * prog(t, t0, tF - 0.3)) + hills(600, 60, 0.0028, 81, '#C8B48C', 0, -600, 2520) + rect(-600, 700, 3120, 900, '#B8A07E') + `<line x1="-600" y1="700" x2="2520" y2="700" ${stk(5)}/>`;
    // a luz que se abre no céu e a coluna de fogo
    s += brilho(760, -60, 360 + 300 * prog(t, t0 + 0.6, tF), 0.3 + 0.6 * prog(t, t0 + 0.6, tF), 'jzGlowW');
    if (t > tF) {
      const w = 170 + 90 * k + Math.sin(t * 30) * 10, id = 'b3f' + (UID++);
      s += `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF7A1E" stop-opacity="0"/><stop offset="0.3" stop-color="#FFB43C" stop-opacity="0.9"/><stop offset="0.5" stop-color="#FFF6D6"/><stop offset="0.7" stop-color="#FFB43C" stop-opacity="0.9"/><stop offset="1" stop-color="#FF7A1E" stop-opacity="0"/></linearGradient>`;
      s += `<path d="M ${f1(760 - w * 0.7)} -500 L ${f1(760 + w * 0.7)} -500 L ${f1(760 + w)} 700 L ${f1(760 - w)} 700 Z" fill="url(#${id})" opacity="${r3(0.85 * (1 - 0.45 * prog(t, tF + 0.4, tF + 1)))}"/>` + brilho(760, 680, 520, 0.4);
    }
    s += tela('#2A2430', 0.3 * prog(t, t0, tF - 0.3) * (1 - k)) + altarCarmelo(760, 860, t, k);
    // Elias de joelhos, braços erguidos (as pedras da frente escondem as pernas)
    const recua = E.out(prog(t, tF, tF + 0.2));
    s += fig({ x: 1330, y: 990, s: 0.96, c: ELM, t, lean: -4 * recua, hy: -6 * recua, cloakWind: 0.05 + 0.25 * k,
      face: { look: [-0.4, -0.85], wide: 0.3 + 0.6 * recua, brow: [[-0.4, 0.7], [-0.4, 0.7]], mouth: t > tF ? 'o' : null, open: 0.4, blink: t > tF ? 0 : 1 },
      armL: { to: [lerp(-150, -170, recua), -540], hand: 'open' }, armR: { to: [lerp(150, 170, recua), -540], hand: 'open' } }).tudo;
    s += `<path d="M 1060 1100 Q 1080 880 1220 870 Q 1330 820 1450 876 Q 1600 880 1620 1100 Z" fill="#A89C88" ${stk(6)}/><path d="M 1150 940 q 60 -20 120 0 M 1420 920 q 50 -14 100 4" fill="none" stroke="#8A7E6A" stroke-width="5" stroke-linecap="round"/>`;
    s += tela('#FFF8E8', 0.9 * (1 - prog(t, tF + 0.02, tF + 0.45)) * (t > tF ? 1 : 0));
    const [sx, sy] = tremor(t, tF + 0.05, 26, 0.7);
    return memoria(olha(s, 1000, 560, kf(t, [[t0, 1.0], [tF, 1.06, EZ.lin], [tF + 0.2, 1.12, E.out], [T.m27, 1.14, EZ.lin]]), sx, sy), t, t0);
  }
  function scMedo(t) {
    const t0 = T.m27, X = 960, S = 2.1, HY = 420, Y = HY + 398 * S;
    const tr = Math.sin(t * 46) * 3, tras = kf(t, [[t0, 0.2], [t0 + 0.1, -0.95, EZ.snap], [t0 + 0.5, -0.95], [t0 + 0.6, 0.9, EZ.snap]]);
    const el = fig({ x: X + tr, y: Y, s: S, c: ELM, noShadow: true, t, hy: -6, hx: tr * 0.5, bob: Math.sin(t * 11) * 2, tilt: tras * -4, cloakWind: 0,
      face: { look: [tras, 0.1], wide: 0.95, brow: [[-0.85, 0.9], [-0.85, 0.9]], mouth: 'o', open: 0.1, mw: 18, sweat: true },
      armL: { to: [-78, -330], hand: 'open', front: true }, armR: { to: [78, -334], hand: 'open', front: true } });
    let s = borra(`<g transform="translate(960 540) scale(1.5) translate(-960 -540)">${crepusculo(t, { solX: 1500, solY: 700, jx: 560 })}</g>`) + tela('#14081A', 0.35);
    s += el.tudo;
    const bat = (a) => Math.sin(prog(t, a, a + 0.22) * PI);
    s += escuro(960, 500, 900, '#3A0610', 0.5 + 0.3 * Math.max(bat(t0 + 0.04), bat(t0 + 0.42)), 0.4);
    return out(olha(s, X, 520, kf(t, [[t0, 1.1], [t0 + 0.12, 1.18, E.out], [T.f27, 1.22, EZ.lin]])), { vig: 1.4 });
  }
  function scFuga(t) {
    const t0 = T.f27, u = t - t0, ph = t * 15.5, sw = Math.sin(ph);
    let s = ceu('noite', t, { luaX: 1500, luaY: 150, seed: 11, yMax: 560 });
    s += hills(610, 70, 0.0026, 91, '#2E2A40', u * 120, -600, 2520) + hills(700, 60, 0.0036, 93, '#262236', u * 340, -600, 2520);
    s += rect(-600, 800, 3120, 900, '#2A2430') + `<line x1="-600" y1="800" x2="2520" y2="800" stroke="#14101A" stroke-width="5"/>`;
    for (let i = 0; i < 9; i++) { const x = (((i * 360 - u * 1300) % 3240) + 3240) % 3240 - 600, y = 830 + (i % 3) * 40; s += i % 2 ? `<ellipse cx="${f1(x)}" cy="${y}" rx="36" ry="16" fill="#3A3240" stroke="#14101A" stroke-width="4"/>` : `<path d="M ${f1(x)} ${y} q 10 -50 -12 -86 M ${f1(x + 14)} ${y} q 6 -40 30 -66 M ${f1(x - 10)} ${y} q -10 -30 -34 -44" stroke="#3A3A2E" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
    // a fuga: corre olhando para trás, a capa voando
    const tras = kf(t, [[t0, 0.85], [t0 + 0.55, 0.85], [t0 + 0.66, -1, EZ.snap], [t0 + 1.15, -1], [t0 + 1.26, 0.85, EZ.snap]]);
    const x = 880 + Math.sin(u * 2.4) * 14;
    s += rastro(x - 60, 890, t, { n: 7, len: 380, s: 0.6, rate: 2.4, c: '#4A4250' });
    s += fig({ x, y: 900 - 58 * 0.96, s: 0.96, c: ELM, t, walk: ph, legs: ph, lean: 11, cloakWind: 0.5 + 0.08 * Math.sin(t * 9), tilt: tras < 0 ? -8 : 4,
      face: { look: [tras, 0], wide: 0.6, brow: [[-0.7, 0.7], [-0.7, 0.7]], open: 0.25 + 0.15 * Math.abs(sw), mw: 20, sweat: true },
      armL: { to: [-96 + 30 * sw, -210 - 44 * sw], hand: 'fist' }, armR: { to: [96 + 30 * sw, -210 + 44 * sw], hand: 'fist' } }).tudo;
    s += riscos(t, { seed: 4, n: 8, y0: 300, y1: 900, sp: 1600, c: '#9FB3E6', op: 0.25 });
    let mato = '';
    for (let i = 0; i < 5; i++) { const mx = (((i * 560 - u * 3000) % 2800) + 2800) % 2800 - 500; mato += `<path d="M ${f1(mx)} 1180 q 20 -120 -24 -190 q 70 70 84 190 q 24 -110 80 -150 q -24 90 -8 150 Z" fill="#17141C"/>`; }
    s += `<g filter="url(#jzBlurH)">${mato}</g>` + escuro(960, 600, 1300, '#06060F', 0.45, 0.35);
    return out(olha(s, 960, 600, 1.02 + 0.04 * prog(t, t0, T.a28), 0, Math.sin(ph * 2) * 4), { vig: 1.35 });
  }

  // ================================================================ 28. os 450 não fizeram Elias recuar; um recado dela fez
  function scCarmelo(t) {
    const t0 = T.a28, tN = wt(28, 'couldnt') - 0.05, av = EZ.over(prog(t, tN, tN + 0.35)), tE = wt(28, 'Elijah');
    let s = ceu('tarde', t, { solX: 1700, solY: 260 }) + hills(600, 60, 0.0028, 81, '#C8B48C', 0, -800, 2720) + rect(-800, 700, 3520, 900, '#B8A07E') + `<line x1="-800" y1="700" x2="2720" y2="700" ${stk(5)}/>`;
    // o altar de Baal atrás deles
    s += `<rect x="120" y="560" width="300" height="140" rx="14" fill="#A89C88" ${stk(6)}/>` + [0, 1, 2].map((i) => `<rect x="${150 + i * 90}" y="530" width="70" height="40" rx="10" fill="#B9AE9A" ${stk(5)}/>`).join('');
    s += `<g transform="translate(${f1(70 * av)} 0)">` + multidao(t, { x0: -700, x1: 1150, y0: 700, y1: 960, fileiras: 4, n: 15, s0: 0.34, s1: 0.78, c: BAALITA, seed: 33, pula: 14 + 10 * av, olhar: 0.8,
      bracos: (i, tt) => clamp(0.55 + 0.35 * Math.sin(tt * 6 + i) - 0.55 * av), boca: (i, tt) => 0.4 + 0.5 * Math.abs(Math.sin(tt * 7 + i * 1.3)) }) + `</g>`;
    // Elias sozinho, firme: não recua um passo; o vento da multidão mexe a capa
    const firme = E.out(prog(t, tE - 0.2, tE + 0.3));
    s += fig({ x: 1700, y: 950, s: 0.96, c: ELM, t, lean: -1 + 3 * firme, cloakWind: 0.08 + 0.22 * av + 0.04 * Math.sin(t * 9), hy: -4 * firme, tilt: -3 * firme,
      face: { look: [-0.9, -0.1], brow: [[0.7, 0], [0.7, 0]], curve: -0.15, lid: 0.15, blink: piscar(t, 3.1), sway: 6 * av },
      armL: { to: [30, -196], hand: 'fist', front: true }, armR: { to: [-24, -210], hand: 'fist', front: true } }).tudo;
    const pan = E.inOut(prog(t, 132.9, tE + 0.1));
    return memoria(olha(s, lerp(520, 1480, pan), lerp(640, 620, pan), lerp(1.12, 1.08, pan) + 0.04 * prog(t, tE, T.b28)), t, t0);
  }
  function scEncolhido(t) {
    const t0 = T.b28, tD = wt(28, 'her'), tF = wt(28, 'did');
    let s = ceu('noite', t, { luaX: 1640, luaY: 130, seed: 29, yMax: 480 }) + hills(640, 60, 0.003, 95, '#332E46', 0, -600, 2520) + hills(700, 40, 0.0044, 97, '#2A2638', 0, -600, 2520);
    s += rect(-600, 760, 3120, 900, '#2E2830') + `<line x1="-600" y1="760" x2="2520" y2="760" stroke="#14101A" stroke-width="5"/>`;
    const r = rng(61);
    for (let i = 0; i < 18; i++) { const x = -500 + r() * 2900, y = 790 + r() * 450; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 + r() * 16)}" ry="${f1(7 + r() * 5)}" fill="#3A3240" stroke="#14101A" stroke-width="3"/>`; }
    // a pedra atrás dele
    s += `<path d="M 1330 930 Q 1320 700 1450 660 Q 1580 630 1650 720 Q 1720 800 1700 930 Z" fill="#4A4250" ${stk(6)}/><path d="M 1420 700 q 60 -30 130 -10" fill="none" stroke="#625A6A" stroke-width="8" stroke-linecap="round"/>`;
    // Elias encolhido, abraçando os joelhos, tremendo; no "fez" se encolhe mais
    const enc = E.out(prog(t, tF - 0.04, tF + 0.14)), tr = Math.sin(t * 52) * (2.5 + 3 * enc);
    s += sentado({ x: 1250 + tr, y: 930, s: 1.05, c: ELIAS, t, hy: 12 + 14 * enc, squash: 0.03 * enc, tilt: -4,
      face: { look: [-0.95, 0.6], wide: 0.95, brow: [[-0.9, 0.9], [-0.9, 0.9]], mouth: 'o', open: 0.1 + 0.3 * enc, mw: 16, sweat: true },
      armL: { to: [-8, -238 + 10 * enc], hand: 'mitt', front: true }, armR: { to: [8, -232 + 10 * enc], hand: 'mitt', front: true } }).tudo;
    // o recado: um rolinho no chão, que o vento mexe e empurra um pouco
    const rola = E.out(prog(t, tF - 0.22, tF + 0.08)) * 40;
    s += `<ellipse cx="${f1(560 + rola)}" cy="930" rx="80" ry="12" fill="#000" opacity="0.35"/>` + rolo(560 + rola, 905 - Math.abs(Math.sin(rola * 0.12)) * 6, 0.72, Math.sin(t * 3) * 2);
    s += brilho(560 + rola, 895, 190, 0.3, 'jzGlowW');
    const vai = E.inOut(prog(t, tD - 0.42, tD - 0.05));
    const [sx, sy] = tremor(t, tF, 12, 0.3);
    return out(olha(s, lerp(600, 1060, vai), lerp(860, 700, vai), lerp(2.2, 1.2, vai), sx, sy), { vig: 1.35 });
  }

  // ================================================================ 29. um dia inteiro deserto adentro; a giesta
  const AURORA = ['#2A3050', '#C98A7A', '#F6D3A0'], DIA = ['#8EC3EE', '#D5E8F7', '#F6EEDC'], TARDE = ['#E8955A', '#F4C88E', '#FBE6C4'];
  function ceuDia(p) {
    const A = p < 0.5 ? AURORA : DIA, B = p < 0.5 ? DIA : TARDE, k = p < 0.5 ? p * 2 : (p - 0.5) * 2;
    return gradV([[0, mix(A[0], B[0], k)], [0.55, mix(A[1], B[1], k)], [1, mix(A[2], B[2], k)]], -400, 900);
  }
  function areia(t, ox = 0, o = {}) {
    let s = hills(600, 70, 0.0022, 101, o.c1 || '#E4C59A', ox * 0.2, -600, 2520) + hills(680, 54, 0.0034, 103, o.c2 || '#D8B486', ox * 0.45, -600, 2520);
    s += rect(-600, 760, 3120, 900, 'url(#jzAreia)') + hills(800, 30, 0.004, 105, o.c3 || '#E9D3AE', ox, -600, 2520);
    const r = rng(o.seed || 41);
    for (let i = 0; i < 14; i++) { const x = (((r() * 3100 - ox) % 3100) + 3100) % 3100 - 600, y = 840 + r() * 360; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(12 + r() * 14)}" ry="${f1(6 + r() * 4)}" fill="#C9A878" stroke="#9A7E5A" stroke-width="3"/>`; }
    return s;
  }
  function scDeserto(t) {
    const t0 = T.a29, D = T.b29 - t0, u = clamp(t - t0, 0, D + 0.3), p = clamp(u / D);
    const v0 = 520, off = v0 * (u - 0.32 * u * u / D);                       // ele anda cada vez mais devagar
    let s = ceuDia(p);
    const sa = PI * (0.08 + 0.84 * p), sx = 960 - Math.cos(sa) * 900, sy = 720 - Math.sin(sa) * 560;
    s += brilho(sx, sy, 300, 0.55, 'jzGlowW') + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="62" fill="#FFF6D6"/>`;
    s += areia(t, off);
    // as pegadas que ficam para trás
    for (let k = 0; k < 14; k++) { const wx = Math.floor(off / 70) * 70 - k * 70, x = 900 + (wx - off) - 40; if (x < 860 && x > -600) s += `<ellipse cx="${f1(x)}" cy="${f1(935 + (k % 2) * 16)}" rx="16" ry="6" fill="#B8956A" opacity="0.7"/>`; }
    // o calor tremendo no horizonte
    for (let i = 0; i < 5; i++) { const y = 640 + i * 26, ph = t * 3 + i; s += `<path d="M -600 ${y} ${Array.from({ length: 28 }, (_, k) => `Q ${-600 + k * 120 + 30} ${f1(y + Math.sin(ph + k) * 6)} ${-600 + k * 120 + 60} ${y}`).join(' ')}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="${r3(0.12 + 0.1 * p)}"/>`; }
    const cans = p, ph = off / 34;
    s += fig({ x: 900, y: 940, s: 0.92, c: ELM, t, walk: ph, lean: 3 + 5 * cans, hy: 10 * cans, tilt: 5 * cans, cloakWind: 0.15,
      face: { look: [0.6, 0.2 + 0.6 * cans], lid: 0.2 + 0.45 * cans, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 - 0.3 * cans, sweat: cans > 0.4, blink: piscar(t, 1.2), mouth: cans > 0.55 ? 'o' : null, open: 0.1 } }).tudo;
    return out(olha(s, 960, 600, 1.0 + 0.05 * p), { vig: 1.1 });
  }
  function scGiesta(t) {
    const t0 = T.b29, tS = wt(29, 'sat'), tP = wt(29, 'prayed'), chega = E.out(prog(t, t0, tS - 0.02));
    let s = gradV([[0, TARDE[0]], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1520, 560, 360, 0.6, 'jzGlowW') + `<circle cx="1520" cy="560" r="64" fill="#FFE8B8"/>`;
    s += areia(t, 800, { seed: 43 });
    s += giesta(1120, 900, 1.0, t);
    const senta = E.inOut(prog(t, tS - 0.02, tS + 0.34)), baixa = E.inOut(prog(t, tP - 0.1, tP + 0.5));
    const x = lerp(560, 1010, chega), anda = chega < 1;
    if (senta <= 0) {
      s += fig({ x, y: 935, s: 0.9, c: ELM, t, walk: anda ? t * 7 : null, lean: 6, hy: 12, tilt: 6, cloakWind: 0.1,
        face: { look: [0.5, 0.7], lid: 0.6, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.6, sweat: true, blink: piscar(t, 0.7) } }).tudo;
    } else {
      // desce até o chão (o corpo afunda e os joelhos sobem)
      const sd = sentado({ x: 1010, y: 935, k: senta, s: 0.9, c: ELM, t, hy: 10 + 18 * baixa, tilt: 6 - 2 * baixa, cloakWind: 0.05,
        face: { look: [0.2, 0.7 + 0.25 * baixa], lid: 0.55 + 0.3 * baixa, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.7, sweat: true, blink: baixa > 0.7 ? 1 : piscar(t, 0.7) },
        armL: { to: [-26, -236], front: true }, armR: { to: [26, -232], front: true } });
      s += sd.tudo;
    }
    s += `<g filter="url(#jzBlur7)">${giesta(1780, 1180, 0.75, t + 2, { seed: 37, flor: false })}</g>`;
    return out(olha(s, lerp(900, 1050, E.inOut(prog(t, t0, T.a30))), lerp(600, 660, prog(t, t0, T.a30)), kf(t, [[t0, 1.0], [tS, 1.04], [T.a30, 1.18, E.inOut]])), { vig: 1.15 });
  }

  // ================================================================ 30. "Já tive o bastante, Senhor."
  function scBastante(t) {
    const boca = bocaDe(t, 30), tS = wt(30, 'Lord'), abre = E.out(prog(t, tS - 0.25, tS + 0.2));
    let s = gradV([[0, '#D9844E'], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1640, 520, 520, 0.6, 'jzGlowW') + `<circle cx="1640" cy="520" r="70" fill="#FFE8B8"/>`;
    s += borra(`<g transform="translate(960 700) scale(1.35) translate(-960 -700)">${areia(t, 800, { seed: 43 })}</g>`, 3);
    s += giesta(1040, 1010, 1.5, t);
    const sd = sentado({ x: 900, y: 1010, s: 1.45, c: ELM, t, hy: -8 + boca * 5, tilt: -6 + Math.sin(t * 1.4) * 1.5, cloakWind: 0,
      face: { look: [0.25, -0.9], lid: 0.42, brow: [[-0.75, 0.65], [-0.75, 0.65]], curve: -0.45, open: boca, mw: 22, blink: boca > 0.05 ? 0 : piscar(t, 0.4) },
      armL: { to: [-14, -232], front: true }, armR: { to: [lerp(14, 160, abre), lerp(-228, -330, abre)], hand: abre > 0.3 ? 'open' : 'mitt', front: true } });
    s += sd.tudo;
    s += luzLado(-200, 2000, '#3A1A10', 0.32, '#FFB060', 0.22);
    return out(olha(s, 930, 600, 1.0 + 0.05 * prog(t, T.a30, T.a31)), { vig: 1.2 });
  }

  // ================================================================ 31 e 32. deita e dorme; a noite; a luz; o anjo
  const ELD = { s: 0.8, c: ELIAS_DEITA };                                       // Elias deitado (figGira)
  const ELX = 1060, ELY = 884;                                          // cintura dele deitado, debaixo da giesta
  function elDeitado(t, o = {}) {
    const rot = o.rot ?? -90, b = Math.sin(t * 2.2) * 5, cor = ELM.cloak;
    // a capa por cima, dos ombros aos pés: alta no ombro e no quadril, baixa na cintura e nas pernas (a forma de quem dorme)
    const capa = `M -128 -300 Q 0 ${-322 + b} 118 ${-300 + b} C 142 ${-260 + b} 112 ${-200 + b} 98 ${-170 + b} C 88 ${-140 + b} 126 ${-130 + b} 120 ${-100 + b} C 114 -70 92 -60 90 -40 C 90 -20 86 0 74 8 C 20 16 -60 12 -130 8 C -136 -100 -134 -200 -128 -300 Z`;
    const dobras = `M 60 ${-286 + b} Q 30 -230 50 -180 M 70 ${-110 + b} Q 20 -70 40 -10 M -60 -280 Q -40 -150 -70 -20`;
    const extra = `<path d="${capa}" fill="${cor}" ${stk(6.5)}/><path d="${dobras}" fill="none" stroke="${shade(cor, 0.76)}" stroke-width="6" stroke-linecap="round"/>`;
    return deita({ ...ELD, t, hy: 4, cloakWind: 0, ...o.fig,
      face: { blink: 1, curve: -0.2, look: [0, 0], brow: [[-0.2, 0.2], [-0.2, 0.2]], ...(o.face || {}) },
      armL: { to: [-40, -440], hand: 'mitt', back: true }, armR: { to: [80, -160], hand: 'mitt', front: true, ...(o.armR || {}) } }, rot, ELX, ELY, 0.62, 1.08, extra);
  }
  function noiteDeserto(t, k = 1) {
    // k: 0 = fim de tarde, 1 = noite
    let s = gradV([[0, mix('#D9844E', '#141526', k)], [0.55, mix('#F4C88E', '#2A2238', k)], [1, mix('#FBE6C4', '#4A3448', k)]], -900, 900);
    if (k > 0.3) s += OP(prog(k, 0.3, 1), ceu('noite', 0, { seed: 13, yMax: 600, lua: false }).replace(/<rect[^>]*url\(#jzSkyNight\)[^>]*\/>/, ''));
    s += OP(1 - k, brilho(1700, 640, 400, 0.5, 'jzGlowW'));
    s += areia(0, 800, { seed: 43, c1: mix('#E4C59A', '#3A3446', k), c2: mix('#D8B486', '#332E40', k), c3: mix('#E9D3AE', '#3E3848', k) });
    return s;
  }
  function scDorme(t) {
    const t0 = T.a31, k = E.inOut(prog(t, t0, t0 + 3.6)), sobe = E.inOut(prog(t, t0 + 1.4, T.a32 - 0.1));
    let s = noiteDeserto(t, k);
    s += tela('#141428', 0.35 * k);
    s += giesta(1120, 900, 1.0, t, { cor: mix('#7E8A5A', '#3A4436', k), galho: mix('#6B5238', '#3A2E28', k) });
    const L = elDeitado(t, { face: { blink: kf(t, [[t0, 0.6], [t0 + 0.6, 1]]) } });
    s += L.tudo;
    s += tela('#0E1030', 0.3 * k);
    // estrelas por cima (a câmera sobe até elas)
    s += OP(k, stars(t, 60, 77, 400, 0.9).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${f1(+y - 520)}"`));
    return out(olha(s, lerp(1060, 1000, sobe), lerp(700, 130, sobe), lerp(1.12, 1.0, sobe)), { vig: 1.2 });
  }
  function scLuz(t) {
    const t0 = T.a32, chega = E.inOut(prog(t, t0 + 0.2, T.b32 + 0.4)), lx = lerp(1700, 1300, chega), ly = lerp(380, 600, chega);
    let s = noiteDeserto(t, 1) + giesta(1120, 900, 1.0, t, { cor: '#3A4436', galho: '#3A2E28' });
    { const [hx] = giraPt(ELD, -90, ELX, ELY, 0, -398); s += paoBrasas(hx - 120, 912, 0.62, t) + jarroSvg(hx - 222, 914, 0.64); }
    s += elDeitado(t).tudo;
    s += escuro(lx, ly + 150, lerp(600, 900, chega), '#080A20', 0.6, 0.12);
    s += brilho(lx, ly, lerp(200, 460, chega), lerp(0.35, 0.7, chega), 'jzGlowW') + brilho(lx, ly, 70, 0.7 * chega, 'jzGlowW') + ciscos(t, lx - 200, ly - 200, 400, 400, 12, 5);
    return out(olha(s, 1080, 620, 1.04 + 0.04 * prog(t, t0, T.b32)), { vig: 1.3 });
  }
  function scAnjo(t) {
    const t0 = T.b32, tA = wt(32, 'woke'), tM = wt(32, 'told'), tC = wt(32, 'eat');
    const toca = EZ.over(prog(t, tA - 0.3, tA)), acorda = E.out(prog(t, tA + 0.08, tA + 0.35)), ergue = E.inOut(prog(t, tA + 0.25, tA + 0.75));
    const aponta = EZ.over(prog(t, tM - 0.2, tM + 0.1)), olhaPao = E.inOut(prog(t, tC - 0.15, tC + 0.15));
    const rot = lerp(-90, -76, ergue);
    let s = noiteDeserto(t, 1) + giesta(1120, 900, 1.0, t, { cor: '#4A5640', galho: '#4A3A2E' });
    // o pão sobre as brasas e o jarro de água, junto à cabeça dele (1 Kings 19:6)
    const [hx, hy] = giraPt(ELD, -90, ELX, ELY, 0, -398);
    s += paoBrasas(hx - 120, 912, 0.62, t) + jarroSvg(hx - 222, 914, 0.64);
    // o anjo, sem asas, ajoelhado atrás dele; a luz é a da cena
    const AX = ELX - 20, AY = 870, AS = 0.86, lean = -6 - 6 * toca * (1 - aponta * 0.5);
    const [ox, oy] = giraPt(ELD, rot, ELX, ELY, 84, -292, 0.62, 1.08);
    const toque = local(AX, AY, AS, lean, ox + 6, oy - 8);
    const alvo = local(AX, AY, AS, lean, hx - 260, 640);
    const mR = [lerp(108, toque[0], toca), lerp(-128, toque[1], toca)];
    const dir = Math.atan2(alvo[1] - -292, alvo[0] - -84), mL = [lerp(-100, -84 + Math.cos(dir) * 170, aponta), lerp(-150, -292 + Math.sin(dir) * 170, aponta)];
    const an = fig({ x: AX, y: AY, s: AS, c: ANJO, t, lean, hy: 6, bob: Math.sin(t * 1.6) * 2, noShadow: true,
      face: { look: [lerp(-0.6, -0.9, aponta), 0.75], curve: 0.25, brow: [[-0.35, 0.35], [-0.35, 0.35]], blink: piscar(t, 2.6) },
      armL: { to: mL, hand: aponta > 0.3 ? 'point' : 'mitt', front: aponta > 0.2 }, armR: { to: mR, hand: 'open', front: true, l1: 96, l2: 92 } });
    s += brilho(AX, AY - 300, 560, 0.55, 'jzGlowW') + brilho(AX, AY - 330, 260, 0.35);
    s += an.tras + an.corpo + (aponta > 0.2 ? '' : an.bracoL) + an.ombros + an.cabeca;
    const L = elDeitado(t, { rot, face: { blink: 1 - acorda, wide: acorda * 0.5 * (1 - olhaPao * 0.4), look: [lerp(0.85, 0.15, olhaPao), lerp(-0.2, -0.95, olhaPao)], brow: [[-0.4, 0.6 * acorda], [-0.4, 0.6 * acorda]], curve: -0.1, mouth: acorda > 0.3 && olhaPao < 0.5 ? 'o' : null, open: 0.1 } });
    s += L.tudo + an.bracoR + (aponta > 0.2 ? an.bracoL : '');
    s += escuro(AX, 640, 1000, '#080A20', 0.55, 0.25);
    const z = kf(t, [[t0, 1.45], [T.a33, 1.55, EZ.lin]]);
    return out(olha(s, 1000, 700, z), { vig: 1.25 });
  }

  // ================================================================ 33. o anel do rei e a cera
  function scAnel(t) {
    const t0 = T.a33, tR = wt(33, 'message'), X = 760, S = 1.85, HY = 400, Y = HY + 398 * S;
    const baixa = E.inOut(prog(t, tR, tR + 0.4)), gira = Math.sin((t - t0) * 3.2) * 28 * (1 - baixa), gl = Math.max(0, Math.sin((t - t0) * 2.4)) * (1 - baixa);
    const mao = [lerp(168, 150, baixa), lerp(-392, -300, baixa)];
    const jz = fig({ x: X, y: Y, s: S, c: JEZ, crown: true, noShadow: true, t, hy: 0, tilt: lerp(4, -3, baixa), bob: Math.sin(t * 2) * 2,
      face: { liner: [1, 1], look: [lerp(0.75, 0.15, baixa), lerp(-0.1, 0.05, baixa)], lid: lerp(0.3, 0.5, baixa), smirk: 1, curve: 0.45, brow: [[0.3, 0.2], [-0.35, 0.65]], blink: piscar(t, 0.8), glint: 0.4 },
      armL: { to: [-104, -140] }, armR: { to: mao, hand: 'open', prop: (x, y) => anelSelo(x + 6, y - 40, 0.9, gira) + estrela(x + 18, y - 92, 28, gl) } });
    let s = fundoNoite(t, 1.4, 420, lamp(1480, 1020, 2.0, t)) + brilho(1600, 700, 600, 0.5);
    s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR;
    s += luzLado(-100, 1900, '#08030A', 0.55, '#FF8A3A', 0.18);
    return out(olha(s, 900, 500, 1.0 + 0.06 * prog(t, t0, T.b33)), { vig: 1.3 });
  }
  // a mão com o anel, de lado: desce, carimba a cera, sobe; o leão fica marcado
  function maoAnel(x, y, s, rot = 0) {
    let g = `<path d="M -70 -700 L -66 -110 L 66 -110 L 70 -700 Z" fill="${JEZ.robe}" ${stk(7)}/><path d="M -70 -150 L 70 -150" stroke="#E4B750" stroke-width="16"/>`;
    g += `<path d="M -76 -120 C -96 -30 -70 40 -10 52 C 50 60 92 20 80 -60 C 76 -100 64 -120 50 -120 Z" fill="${JEZ.skin}" ${stk(7)}/>`;
    g += [-40, -6, 28].map((xx) => `<path d="M ${xx} 30 q 8 -26 6 -60" stroke="${OL}" stroke-width="5" fill="none" opacity="0.35" stroke-linecap="round"/>`).join('');
    g += `<rect x="-58" y="34" width="116" height="40" rx="10" fill="url(#jzGold)" ${stk(6)}/><rect x="-50" y="70" width="100" height="16" rx="5" fill="#C98F2B" ${stk(4)}/><circle cx="0" cy="54" r="12" fill="#BB515E" ${stk(4)}/>`;
    return G(x, y, s, g, rot);
  }
  function scCera(t) {
    const t0 = T.b33, tS = wt(33, 'seal') + 0.02, tO = wt(33, 'kings');
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#2A1C16"/>` + borra(lamp(1560, 520, 2.2, t), 16, [1000, -100, 1200, 900]) + brilho(1600, 400, 700, 0.55);
    // a mesa e o pergaminho, de lado (em perspectiva)
    s += `<path d="M -600 620 L 2520 620 L 2520 1600 L -600 1600 Z" fill="#5A3E2C" ${stk(7)}/>` + [0, 1, 2, 3].map((i) => `<path d="M -600 ${700 + i * 110} C 400 ${690 + i * 110} 1400 ${720 + i * 110} 2520 ${700 + i * 110}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
    s += `<path d="M 300 700 L 1620 690 L 1760 960 L 160 980 Z" fill="#EADBB8" ${stk(7)}/>`;
    const r = rng(9);
    for (let i = 0; i < 5; i++) { const y = 726 + i * 30; s += `<path d="M ${f1(330 + i * -14)} ${y} l ${f1(420 + r() * 300)} -2" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.5"/>`; }
    // a vela de cera pinga: as gotas caem e a poça cresce
    const gotas = [158.75, 159.12, 159.45, 159.78];
    const cai = gotas.filter((g) => t > g + 0.22).length, poca = cai === 0 ? 0 : lerp(26, 92, cai / 4) * (1 + 0.15 * Math.sin(prog(t, gotas[Math.max(0, cai - 1)] + 0.22, gotas[Math.max(0, cai - 1)] + 0.4) * PI));
    const bate = t >= tS, sobe = E.out(prog(t, tO - 0.1, tO + 0.35));
    if (poca > 0 && !bate) s += `<ellipse cx="960" cy="860" rx="${f1(poca)}" ry="${f1(poca * 0.34)}" fill="#9E2A2E" ${stk(5)}/><ellipse cx="${f1(960 - poca * 0.3)}" cy="${f1(860 - poca * 0.1)}" rx="${f1(poca * 0.25)}" ry="${f1(poca * 0.08)}" fill="#E8787A" opacity="0.6"/>`;
    if (bate) s += `<ellipse cx="960" cy="868" rx="110" ry="22" fill="#000" opacity="0.18"/><g transform="translate(960 860) scale(1 0.36) translate(-960 -860)">${seloCera(960, 860, 1.25, { rot: 0 })}</g>` + estrela(1010, 800, 46, Math.sin(prog(t, tO, tO + 0.6) * PI));
    if (t < 160.1) {
      const vx = kf(t, [[t0, 1300], [t0 + 0.25, 1010, E.out]]), vy = 380;
      s += `<g transform="rotate(-28 ${vx} ${vy})"><rect x="${vx - 22}" y="${vy - 320}" width="44" height="320" rx="10" fill="#B8343A" ${stk(6)}/><path d="M ${vx - 22} ${vy - 8} q 10 26 22 10 q 12 22 22 -10" fill="#9E2A2E" ${stk(4)}/></g>`;
      gotas.forEach((g) => { const d = t - g; if (d > 0 && d < 0.22) { const yy = 400 + 2000 * d * d * 9; s += G(970, yy, 1.7, `<path d="M 0 -18 C -10 0 -8 10 0 10 C 8 10 10 0 0 -18 Z" fill="#B8343A" ${stk(2.5)}/>`); } });
    }
    // o anel desce (antecipa um pouco para cima), carimba e sobe
    const desce = kf(t, [[160.0, -700], [tS - 0.32, -760, E.out], [tS, -6, E.in]]), mY = bate ? lerp(-6, -560, sobe) + 6 * Math.sin(prog(t, tS, tS + 0.12) * PI) : desce;
    if (t > 159.95) s += maoAnel(960 + (bate ? 140 * sobe : 0), 860 + mY - 90, 1.0, bate ? 8 * sobe : 0);
    const [sx, sy] = tremor(t, tS, 18, 0.4);
    return out(olha(s, 960, 640, kf(t, [[t0, 1.0], [tS - 0.05, 1.08, EZ.lin], [tS + 0.08, 1.14, E.out], [T.a34, 1.16, EZ.lin]]), sx, sy), { vig: 1.3 });
  }

  // ================================================================ 35 e 36. a vinha ao lado do palácio; Nabote
  function scVinha(t) {
    const t0 = T.a35, tV = wt(35, 'vineyard'), p = E.inOut(prog(t, t0 + 0.3, tV + 0.2));
    let s = vinhaW(t, { hora: 'dia' }) + passaros(t, 4, -260, 19) + passaros(t + 4, 3, 120, 23);
    const cx = lerp(470, 1180, p), cy = lerp(10, 690, p), z = lerp(1.5, 1.06, p) + 0.05 * prog(t, tV, T.b35);
    return out(olha(s, cx + 60 * prog(t, tV, T.b35), cy, z), { vig: 0.8 });
  }
  function scUvas(t) {
    const t0 = T.b35, u = prog(t, t0, T.a36);
    let s = borra(`<g transform="translate(960 600) scale(1.8) translate(-960 -600)">${vinhaW(t, { hora: 'dia', semPalacio: true })}</g>`, 7);
    s += brilho(1500, 200, 700, 0.5, 'jzGlowW');
    // a parreira de perto: estaca, arame, folhas e cachos
    s += `<rect x="330" y="-200" width="60" height="1500" fill="#7A5A3A" ${stk(7)}/><path d="M -300 250 L 2300 230" stroke="#5A4630" stroke-width="6"/><path d="M 360 260 C 700 200 1100 300 1500 230 C 1800 180 2000 260 2300 220" fill="none" ${stk(18)}/><path d="M 360 260 C 700 200 1100 300 1500 230 C 1800 180 2000 260 2300 220" fill="none" stroke="#6B5238" stroke-width="10"/>`;
    const fol = [[520, 300, 1.6, 170, '#6E8A4A'], [900, 260, 1.9, 200, '#5F7F45'], [1300, 300, 1.7, 160, '#6E8A4A'], [1700, 250, 1.8, 196, '#5F7F45'], [700, 330, 1.3, 210, '#7E9A54'], [1500, 320, 1.2, 150, '#7E9A54']];
    s += fol.map(([x, y, k, r, c]) => folhaVide(x, y, k, r + Math.sin(t * 1.3 + x) * 3, c)).join('');
    const gl = (i) => Math.max(0, Math.sin(t * 2.2 + i * 2.1)) ** 6;
    s += cacho(760, 420, 2.4, t, '#6B4A7A', gl(0)) + cacho(1180, 440, 2.8, t + 1, '#5E3E70', gl(1)) + cacho(1620, 400, 2.3, t + 2, '#6B4A7A', gl(2));
    s += `<path d="M 1000 280 q 30 -40 10 -70 q -20 -26 6 -46" fill="none" stroke="#5F7F45" stroke-width="7" stroke-linecap="round"/><path d="M 1420 270 q -26 -36 0 -60 q 26 -22 6 -50" fill="none" stroke="#5F7F45" stroke-width="7" stroke-linecap="round"/>`;
    return out(olha(s, lerp(1000, 1200, u), 500, 1.0 + 0.04 * u), { vig: 0.9 });
  }
  function scNabote(t) {
    const t0 = T.a36, tC = t0 + 0.55, ergue = E.out(prog(t, tC + 0.12, tC + 0.5)), alcanca = E.inOut(prog(t, t0, tC));
    let s = vinhaW(t, { hora: 'dia' });
    // a parreira da frente, de onde ele colhe
    const PX = 1380;
    s += `<rect x="${PX - 10}" y="420" width="22" height="760" fill="#5A4630" ${stk(5)}/>`;
    const tem = t < tC;
    const sw = Math.sin(t * 7) * (t > tC + 0.6 ? 1 : 0);
    // cantarola: a cabeça balança no ritmo, olhos fechados de gosto
    const ritmo = t > tC + 0.6 ? Math.sin((t - tC) * 7.5) : 0;
    const nb = fig({ x: 1020, y: 1190, s: 1.28, c: NABOTE, t, tilt: 6 * ritmo, hx: 4 * ritmo, bob: -Math.abs(ritmo) * 6, lean: 2 * ritmo,
      face: { look: [lerp(0.8, 0.4, ergue), lerp(-0.5, -0.2, ergue)], eyes: t > tC + 0.6 ? 'feliz' : null, curve: lerp(0.3, 0.75, ergue), brow: [[-0.1, 0.4], [-0.1, 0.4]], blink: piscar(t, 1.7), mouth: null },
      armR: { to: [lerp(lerp(108, 250, alcanca), 150, ergue), lerp(lerp(-128, -330, alcanca), -380, ergue)], hand: 'fist', prop: (x, y) => (tem ? '' : cacho(x + 4, y + 40, 1.0, t)) },
      armL: { to: [lerp(-108, 210, alcanca) * (1 - ergue) + -108 * ergue, lerp(-128, -300, alcanca) * (1 - ergue) + -128 * ergue], hand: 'fist', prop: (x, y) => `<path d="M ${f1(x + 10)} ${f1(y - 8)} q 30 -26 18 -56" fill="none" stroke="#C9C2B6" stroke-width="9" stroke-linecap="round"/><path d="M ${f1(x + 10)} ${f1(y - 8)} q 30 -26 18 -56" fill="none" ${stk(3)}/>` } });
    s += nb.tudo;
    if (tem) s += cacho(1020 + 250 * 1.28 + 6, 1190 - 330 * 1.28 + 44, 1.28, t);
    s += folhaVide(PX - 40, 600, 1.5, 200, '#5F7F45') + folhaVide(PX + 120, 520, 1.6, 160, '#6E8A4A') + folhaVide(PX + 60, 760, 1.4, 190, '#7E9A54');
    s += cacho(PX + 140, 700, 1.3, t + 3);
    return out(olha(s, 1120, 640, 1.06 + 0.05 * prog(t, t0, T.a37)), { vig: 0.85 });
  }

  // ================================================================ 37 e 38. a oferta de Acabe e a recusa
  // o fundo da conversa: a vinha, vista do caminho (o palácio à esquerda, longe)
  function fundoConversa(t) { return vinhaW(t, { hora: 'dia' }); }
  function scHorta(t) {
    const t0 = T.a37, tQ = wt(37, 'wanted'), tH = wt(37, 'for'), tFim = wt(37, 'He');
    const aponta = EZ.over(prog(t, tQ - 0.1, tQ + 0.15)) * (1 - E.inOut(prog(t, tH - 0.2, tH + 0.1)));
    const sonha = prog(t, tH - 0.05, tH + 0.3), some = E.in(prog(t, tFim + 0.05, tFim + 0.3)), bol = EZ.over(sonha) * (1 - some);
    let s = fundoConversa(t);
    const X = 640, Y = 1160, S = 1.15;
    const ac = fig({ x: X, y: Y, s: S, c: ACABE, t, lean: 5, hy: 6 - 8 * bol, tilt: -4 * bol, bob: Math.sin(t * 2) * 2,
      face: { look: bol > 0.1 ? [0.75, -0.7] : [0.9, -0.05], eyes: bol > 0.4 ? 'feliz' : null, curve: lerp(0.1, 0.65, bol), brow: [[lerp(0.1, -0.3, bol), 0.3 + 0.4 * bol], [lerp(0.1, -0.3, bol), 0.3 + 0.4 * bol]], blink: piscar(t, 2.4), crownRot: 4 },
      armL: { to: [60, -232], hand: 'mitt', front: true }, armR: { to: aponta > 0.01 ? [lerp(130, 260, aponta), lerp(-232, -360, aponta)] : [lerp(150, 120, bol), lerp(-232, -380, bol)], hand: aponta > 0.3 ? 'point' : 'mitt', front: true } });
    s += ac.tudo + mureta(160, 1120, 900, 260, 7);
    // o sonho dele: a vinha virada horta (1 Kings 21:2)
    if (bol > 0.01) {
      const bx = 1260, by = 360, w = 560 * bol, h = 330 * bol, id = 'b3h' + (UID++);
      const nuvem = `M ${bx - w / 2} ${by} ${Array.from({ length: 12 }, (_, i) => { const a0 = PI + (i / 12) * 2 * PI, a1 = PI + ((i + 1) / 12) * 2 * PI, am = (a0 + a1) / 2; return `Q ${f1(bx + Math.cos(am) * w * 0.62)} ${f1(by + Math.sin(am) * h * 0.66)} ${f1(bx + Math.cos(a1) * w / 2)} ${f1(by + Math.sin(a1) * h / 2)}`; }).join(' ')} Z`;
      s += [[820, 600, 16], [900, 530, 24], [990, 470, 32]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${f1(r * bol)}" fill="#FFFFFF" ${stk(5)}/>`).join('');
      let horta = rect(bx - 400, by - 300, 800, 600, '#BFE0F8') + rect(bx - 400, by - 40, 800, 400, '#B8875A');
      for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = bx - 290 + c * 72 + (r % 2) * 30, y = by - 10 + r * 42, k = 0.6 + r * 0.14; horta += r % 2 ? `<path d="M ${x} ${y} l -12 -${f1(30 * k)} M ${x} ${y} l 0 -${f1(36 * k)} M ${x} ${y} l 12 -${f1(30 * k)}" stroke="#4E7A3A" stroke-width="${f1(6 * k)}" stroke-linecap="round"/><circle cx="${x}" cy="${y + 4}" r="${f1(9 * k)}" fill="#E8D6B0" ${stk(2.5)}/>` : `<circle cx="${x}" cy="${f1(y - 8 * k)}" r="${f1(22 * k)}" fill="#7EB04A" ${stk(3)}/><path d="M ${x - 10 * k} ${f1(y - 8 * k)} q ${f1(10 * k)} -${f1(10 * k)} ${f1(20 * k)} 0" stroke="#5A8A3A" stroke-width="3" fill="none"/>`; }
      horta += `<circle cx="${bx + 250}" cy="${by - 110}" r="38" fill="#FFF3C4"/>` + cloud(bx - 300, by - 150, 0.5);
      s += `<clipPath id="${id}"><path d="${nuvem}"/></clipPath><path d="${nuvem}" fill="#FFFFFF"/><g clip-path="url(#${id})">${horta}</g><path d="${nuvem}" fill="none" ${stk(7)}/>`;
    }
    return out(olha(s, 980, 620, 1.04 + 0.05 * prog(t, t0, T.b37)), { vig: 0.85 });
  }
  // os dois na vinha: Acabe à esquerda, Nabote à direita (modo: 0 oferta, 1 dinheiro, 2 devolve)
  const AC = { x: 760, y: 1210, s: 1.2 }, NB = { x: 1400, y: 1210, s: 1.2 };
  function doisNaVinha(t, modo) {
    let s = fundoConversa(t), armAR, armAL, armNL, armNR, faceA = {}, faceN = {}, bolsa = null, hyA = 0, tiltN = 0, hyN = 0;
    if (modo === 0) {
      const tO = wt(37, 'offered'), tV = wt(37, 'vineyard'), tT = wt(37, 'exchange');
      const abre = EZ.over(prog(t, tO - 0.1, tO + 0.25)), longe = EZ.over(prog(t, tV - 0.15, tV + 0.12)), troca = EZ.over(prog(t, tT - 0.12, tT + 0.18));
      armAL = { to: longe > 0.01 ? [lerp(-160, -250, longe), lerp(-300, -440, longe)] : [lerp(-108, -160, abre), lerp(-128, -300, abre)], hand: longe > 0.3 ? 'point' : 'open', l1: 100, l2: 96 };
      armAR = { to: [lerp(108, 210, troca), lerp(-128, -250, troca)], hand: 'open' };
      faceA = { look: longe > 0.3 && troca < 0.5 ? [-0.8, -0.6] : [0.85, -0.05], curve: 0.55, brow: [[-0.3, 0.75], [-0.3, 0.75]], wide: 0.2, blink: piscar(t, 1.3) };
      faceN = { look: longe > 0.3 && troca < 0.5 ? [-1, -0.5] : [-0.8, 0], curve: lerp(0.3, 0.05, troca), brow: [[-0.2, 0.4 + 0.3 * longe], [-0.2, 0.4 + 0.3 * longe]], blink: piscar(t, 2.7) };
      hyA = -6 * longe;
    } else if (modo === 1) {
      const tD = wt(37, 'money'), tira = EZ.over(prog(t, T.c37, T.c37 + 0.3)), sacode = t > tD ? Math.sin((t - tD) * 30) * 10 * (1 - prog(t, tD + 0.6, tD + 0.9)) : 0;
      armAR = { to: [lerp(60, 200, tira) + sacode, lerp(-150, -330, tira) + sacode * 0.4], hand: 'fist', front: true };
      bolsa = (x, y) => bolsaMoedas(x + 4, y + 52, 0.9, t, t > tD - 0.05 ? 1 : 0);
      armAL = { to: [-108, -128] };
      faceA = { look: [0.85, -0.1], curve: 0.6, smirk: 0.5, brow: [[-0.3, 0.6 + 0.3 * Math.abs(Math.sin(t * 14))], [-0.3, 0.6 + 0.3 * Math.abs(Math.sin(t * 14 + 1))]], blink: piscar(t, 1.3) };
      faceN = { look: [-0.7, 0.25], lid: 0.35, curve: -0.05, brow: [[0.1, 0.1], [0.1, 0.1]], blink: piscar(t, 0.3) };
    } else {
      const tN = wt(38, 'answered'), empurra = E.inOut(prog(t, T.a38 + 0.15, tN + 0.2)), nega = prog(t, tN, T.b38);
      const mx = lerp(200, 130, empurra), my = lerp(-330, -300, empurra);
      armAR = { to: [mx, my], hand: 'fist', front: true };
      bolsa = (x, y) => bolsaMoedas(x + 4, y + 52, 0.9, t, 0);
      armAL = { to: [-108, -128] };
      // a mão de Nabote encosta na bolsa e a empurra de volta
      const [bx, by] = [AC.x + mx * AC.s, AC.y + my * AC.s + 30];
      const alvo = local(NB.x, NB.y, NB.s, 0, bx + 60, by + 10);
      armNL = { to: [lerp(-108, alvo[0], E.out(prog(t, T.a38, T.a38 + 0.3))), lerp(-128, alvo[1], E.out(prog(t, T.a38, T.a38 + 0.3)))], hand: 'open', front: true };
      faceA = { look: [0.85, -0.1], curve: lerp(0.6, -0.25, empurra), smirk: 0.5 * (1 - empurra), brow: [[lerp(-0.3, 0.4, empurra), 0.5], [lerp(-0.3, 0.4, empurra), 0.5]], blink: piscar(t, 1.3) };
      faceN = { look: [-0.75, 0.05], curve: 0.15, brow: [[-0.15, 0.4], [-0.15, 0.4]], blink: piscar(t, 0.3) };
      tiltN = Math.sin(nega * PI * 4) * 6 * (nega > 0 ? 1 : 0);
    }
    const ac = fig({ x: AC.x, y: AC.y, s: AC.s, c: ACABE, t, hy: hyA, bob: Math.sin(t * 2.1) * 2, face: faceA, armL: armAL, armR: bolsa ? { ...armAR, prop: bolsa } : armAR });
    const nb = fig({ x: NB.x, y: NB.y, s: NB.s, c: NABOTE, t, tilt: tiltN, hy: hyN, bob: Math.sin(t * 1.9 + 1) * 2, face: faceN, armL: armNL || { to: [-108, -128] }, armR: armNR || { to: [-30, -250], hand: 'mitt', front: true } });
    s += ac.tudo + nb.tudo;
    const z = modo === 1 ? kf(t, [[T.c37, 1.26], [T.a38, 1.32, EZ.lin]]) : 1.08 + 0.04 * prog(t, modo === 0 ? T.b37 : T.a38, modo === 0 ? T.c37 : T.b38);
    const cx = modo === 1 ? 1060 : 1080, cy = modo === 1 ? 650 : 690;
    if (modo === 1 && t > wt(37, 'money') - 0.05) s += estrela(AC.x + 230 * AC.s, AC.y - 420 * AC.s, 30, Math.sin(prog(t, wt(37, 'money'), wt(37, 'money') + 0.5) * PI));
    return out(olha(s, cx, cy, z), { vig: 0.85 });
  }
  function scNaboteFala(t) {
    const a = wt(38, 'The'), boca = falaEntre(t, a, fim(38)), tL = wt(38, 'forbid'), tH = wt(38, 'inheritance');
    const nega = prog(t, tL - 0.05, tL + 0.55), abre = EZ.over(prog(t, tH - 0.15, tH + 0.15));
    const X = 1000, S = 1.95, HY = 400, Y = HY + 398 * S;
    let s = borra(`<g transform="translate(1300 600) scale(1.6) translate(-1300 -600)">${vinhaW(t, { hora: 'dia' })}</g>`) + brilho(1700, 300, 700, 0.45, 'jzGlowW');
    const nb = fig({ x: X, y: Y, s: S, c: NABOTE, noShadow: true, t, hy: boca * 6, tilt: Math.sin(nega * PI * 4) * 5 * (nega > 0 && nega < 1 ? 1 : 0) + Math.sin(t * 1.5) * 1.2, bob: Math.sin(t * 2) * 2,
      face: { look: [-0.7, 0.05], open: boca, mw: 24, curve: 0.05, brow: [[lerp(0.35, -0.2, abre), lerp(0.15, 0.55, abre)], [lerp(0.35, -0.2, abre), lerp(0.15, 0.55, abre)]], blink: boca > 0.05 ? 0 : piscar(t, 1.1) },
      armR: { to: [-14, -214], hand: 'open', front: true }, armL: { to: [lerp(-108, -230, abre), lerp(-128, -250, abre)], hand: 'open' } });
    s += nb.tudo;
    return out(olha(s, X - 40, 520, 1.0 + 0.06 * prog(t, T.b38, T.a39)), { vig: 1.0 });
  }

  // ================================================================ 39. a terra da família: o avô, o pai e o menino plantando
  function scFamilia(t) {
    const t0 = T.a39;
    let s = ceu('dia', t, { nuvens: false }) + `<circle cx="1500" cy="200" r="70" fill="#FFF6D6"/>` + hills(560, 60, 0.0028, 11, '#C8B48C', 0, -600, 2520) + rect(-600, 640, 3120, 900, '#C9A878') + `<line x1="-600" y1="640" x2="2520" y2="640" ${stk(5)}/>`;
    // as mudas novas, em fila
    for (let i = 0; i < 9; i++) { const x = 160 + i * 200, y = 760 + (i % 2) * 8; s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 90}" ${stk(9)}/><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 90}" stroke="#7A5A3A" stroke-width="5"/>` + folhaVide(x + 8, y - 70, 0.35, 30, '#6E8A4A') + folhaVide(x - 8, y - 82, 0.3, -40, '#7E9A54'); }
    s += rect(-600, 880, 3120, 40, '#B8956A');
    const cava = (Math.sin((t - t0) * 6.5 + 1) + 1) / 2, plantaAvo = Math.sin((t - t0) * 3) * 0.5 + 0.5;  // cava: 0 lâmina no chão, 1 erguida
    const ang = lerp(118, -104, cava) * PI / 180, cs = Math.cos(ang), sn = Math.sin(ang);
    const enxada = (x, y) => { const ex = x + cs * 250, ey = y + sn * 250, bx = x - cs * 40, by = y - sn * 40, nx = -sn, ny = cs; return `<line x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(ex)}" y2="${f1(ey)}" ${stk(15)}/><line x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(ex)}" y2="${f1(ey)}" stroke="#8A6642" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(ex)} ${f1(ey)} L ${f1(ex + nx * 56 - cs * 10)} ${f1(ey + ny * 56 - sn * 10)} L ${f1(ex + nx * 50 + cs * 26)} ${f1(ey + ny * 50 + sn * 26)} L ${f1(ex + cs * 20)} ${f1(ey + sn * 20)} Z" fill="#9A9CA3" ${stk(4)}/>`; };
    s += fig({ x: 1060, y: 960, s: 0.95, c: PAI, t, lean: -4 + 6 * cava, hy: 8 - 6 * cava,
      face: { look: [-0.5, lerp(0.8, 0.2, cava)], curve: 0.2, brow: [[0.2, 0.1], [0.2, 0.1]], blink: piscar(t, 0.5) },
      armL: { to: [lerp(-120, -150, cava), lerp(-176, -410, cava)], hand: 'fist', prop: enxada },
      armR: { to: [lerp(-70, -96, cava), lerp(-150, -350, cava)], hand: 'fist', front: true } }).tudo;
    // o avô firma a muda com as mãos
    s += fig({ x: 560, y: 960, s: 0.9, c: AVO, t, lean: -10, hy: 22, tilt: 6,
      face: { look: [0.3, 0.9], eyes: 'feliz', curve: 0.4, brow: [[-0.1, 0.3], [-0.1, 0.3]] },
      armL: { to: [10, -150 - 10 * plantaAvo], hand: 'open' }, armR: { to: [120, -150 + 10 * plantaAvo], hand: 'open' } }).tudo;
    // o menino rega com o jarro
    const rega = E.inOut(prog(t, t0 + 0.4, t0 + 0.9));
    s += fig({ x: 1460, y: 960, s: 0.58, c: MENINO, t, bob: Math.sin(t * 4) * 3,
      face: { look: [-0.6, 0.5], curve: 0.5, wide: 0.2, blink: piscar(t, 1.6) },
      armL: { to: [-150, -250], hand: 'fist', prop: (x, y) => jarroSvg(x - 20, y + 60, 0.7, -60 * rega) + (rega > 0.5 ? `<path d="M ${f1(x - 80)} ${f1(y + 10)} q -30 40 -20 110" fill="none" stroke="#8EC3EE" stroke-width="8" stroke-linecap="round" opacity="0.8"/>` : '') }, armR: { to: [-100, -230], hand: 'mitt' } }).tudo;
    return memoria(olha(s, 1000, 600, 1.04 + 0.05 * prog(t, t0, T.a40)), t, t0);
  }

  // ================================================================ 40. o rei emburrado: entra, se joga na cama, vira para a parede, recusa a comida
  // a porta do quarto: o vão escuro (atrás de quem entra) e a folha, que gira (abre: 0 fechada, 1 aberta)
  function portaVao(x, y, w, h) { return `<path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#2A1A16" ${stk(7)}/>`; }
  function portaFolha(x, y, w, h, abre) {
    const k = Math.cos(abre * PI * 0.48);
    return `<g transform="translate(${x} 0) scale(${r3(Math.max(0.04, k))} 1) translate(${-x} 0)"><path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#8A6642" ${stk(6)}/>` + [0.25, 0.5, 0.75].map((u) => `<line x1="${f1(x + w * u)}" y1="${f1(y - h + 40)}" x2="${f1(x + w * u)}" y2="${y}" stroke="#6B4A33" stroke-width="5"/>`).join('') + `<circle cx="${x + w - 30}" cy="${y - h / 2}" r="10" fill="url(#jzGold)" ${stk(4)}/></g>`;
  }
  function scEntra(t) {
    const t0 = T.a40, tA = t0 + 0.08, tB = t0 + 0.95, abre = kf(t, [[tA, 0], [tA + 0.18, 1, E.out], [tB - 0.12, 1], [tB, 0, E.in]]);
    const q = quartoW(t);
    let s = q.fundo + portaVao(140, 920, 230, 520);
    const anda = E.inOut(prog(t, t0 + 0.15, T.b40 - 0.15)), x = lerp(255, 860, anda), ph = (t - t0) * 9.5, pisa = Math.abs(Math.sin(ph));
    const [sx, sy] = tremor(t, tB, 9, 0.25);
    const ac = fig({ x, y: 930, s: 0.95, c: ACABE, t, walk: anda > 0 && anda < 1 ? ph : null, bob: -pisa * 10 + 8, squash: 0.05 * (1 - pisa) * (anda < 1 ? 1 : 0), lean: anda < 1 ? 3 : 0, tilt: Math.sin(ph) * 3,
      face: { look: [0.7, 0.1], lid: 0.3, curve: -0.7, mw: 20, brow: [[0.9, 0], [0.9, 0]], blink: piscar(t, 1.7), crownRot: -10 + Math.sin(ph) * 5 },
      armL: { to: [-118, -132 + pisa * 8], hand: 'fist' }, armR: { to: [118, -132 + pisa * 8], hand: 'fist' } }).tudo;
    // enquanto está no vão, a folha da porta passa na frente dele; depois, ele passa na frente da cama
    const folha = portaFolha(140, 920, 230, 520, abre);
    const aparece = t > tA + 0.08;                                      // só depois que a porta começa a abrir
    s += x < 420 ? (aparece ? ac : '') + folha + q.frente : folha + q.frente + ac;
    return out(olha(s, lerp(700, 900, anda), 560, 1.1 + 0.03 * prog(t, t0, T.b40), sx, sy), { vig: 0.95 });
  }
  // a cama: perto = 0 (plano aberto: joga-se, quica, vira de costas; o criado traz a bandeja) ou 1 (de perto: empurra a bandeja)
  const AS = 0.86, AWX = 952, AWY = 612;                              // cintura de Acabe deitado
  function scCama(t, perto) {
    const tJ = T.b40, tL = tJ + 0.36, tV = wt(40, 'turned') - 0.04, tN = wt(40, 'refused') + 0.02;
    const q = quartoW(t);
    let s = q.fundo, frente = q.frente;
    // 1) de pé ao lado da cama, toma impulso e se joga (gira até deitar)
    const imp = Math.sin(prog(t, tJ, tJ + 0.1) * PI), voo = prog(t, tJ + 0.08, tL), cai = E.in(voo);
    const deitado = t >= tL;
    const quica = deitado ? Math.abs(Math.sin((t - tL) * 15)) * 26 * Math.exp(-(t - tL) * 7) : 0;
    const colchao = deitado ? Math.sin((t - tL) * 15) * 8 * Math.exp(-(t - tL) * 7) : 0;
    const rot = deitado ? -90 : lerp(0, -90, cai);
    const px = deitado ? AWX : lerp(960, AWX, cai), py = deitado ? AWY - quica : lerp(930 - 190 * AS, AWY, cai) - Math.sin(voo * PI) * 70 + imp * 14;
    // 2) vira de costas (para a parede): o corpo achata e volta já de costas
    const vira = prog(t, tV, tV + 0.28), costas = t > tV + 0.14, ach = 1 - 0.92 * Math.sin(vira * PI);
    // 3) a coroa salta quando ele cai e volta torta
    const cr = deitado ? kf(t, [[tL, 0], [tL + 0.14, 46, E.out], [tL + 0.3, 0, E.in]]) : 0;
    const emb = Math.sin(t * 3) * 2;                                    // respira bufando
    // a mão que empurra a bandeja (de costas, o braço de cima vem para trás)
    const emp = EZ.over(prog(t, tN - 0.12, tN + 0.12)) * (1 - E.inOut(prog(t, tN + 0.35, tN + 0.7)));
    const o = { s: AS, c: costas ? ACABE_COSTAS : ACABE, t, crown: costas ? false : true, squash: deitado ? colchao * 0.004 : 0,
      face: { look: deitado ? [0.4, -0.6] : [0.6, -0.2], lid: 0.3, curve: -0.75, mw: 20, brow: [[0.9, 0], [0.9, 0]], blink: piscar(t, 0.9), crownRot: 14 + cr * 0.3, crownDy: cr, wide: !deitado ? 0.3 * cai : 0 },
      armL: deitado ? (costas ? { to: [lerp(-60, -160, emp), lerp(-226, -110, emp)], hand: 'open', front: true } : { to: [40, -236], hand: 'mitt', front: true }) : { to: [lerp(-118, -190, cai), lerp(-132, -330, cai)], hand: 'open' },
      armR: deitado ? (costas ? { to: [96, -140], hand: 'mitt' } : { to: [-36, -226], hand: 'mitt', front: true }) : { to: [lerp(118, 190, cai), lerp(-132, -330, cai)], hand: 'open' } };
    const kx = lerp(1, 0.64, cai), L = deita(o, rot, px, py + emb * (deitado ? 1 : 0), kx, lerp(1, 1.06, cai));
    let corpo = L.tudo, bracoCima = '';
    if (costas) {
      // de costas: a nuca cobre o rosto; o braço que empurra a bandeja passa por cima do cobertor
      const hc = giraPt(o, 0, 0, 0, 0, -398);                           // centro da cabeça antes de girar
      corpo = L.tras + L.pes + L.corpo + L.bracoR + L.ombros + L.cabeca + `<g transform="translate(${f1(px)} ${f1(py + emb)}) rotate(${f1(rot)})">${G(hc[0], hc[1], AS, nuca(ACABE, 0.3, 14))}</g>`;
      bracoCima = L.bracoL;
    }
    const achata = (x) => `<g transform="translate(0 ${f1(py)}) scale(1 ${r3(ach)}) translate(0 ${f1(-py)})">${x}</g>`;
    corpo = achata(corpo); bracoCima = bracoCima ? achata(bracoCima) : '';
    // a bandeja: o criado traz e oferece; Acabe empurra sem olhar; o criado recua e dá de ombros
    const tS = tV + 0.36, tOf = tS + 0.62;
    const chegaS = E.out(prog(t, tS, tOf - 0.12)), oferece = E.inOut(prog(t, tOf - 0.16, tOf + 0.16));
    const recua = E.out(prog(t, tN + 0.02, tN + 0.3)), ombro = E.out(prog(t, tN + 0.32, tN + 0.5));
    const SX = lerp(2150, 1270, chegaS) + 70 * recua, SY = 960;
    let bx = lerp(SX - 50, 1092, oferece) + 70 * recua, by = lerp(SY - 236, 702, oferece) + 6 * recua;
    const incl = t > tN ? Math.sin(prog(t, tN, tN + 0.45) * PI) * 14 : 0;
    const bandeja = G(bx, by, 0.9, `<ellipse cx="0" cy="0" rx="92" ry="18" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(-36, -12, 0.75) + `<circle cx="18" cy="-14" r="13" fill="#6B4A7A" ${stk(3)}/><circle cx="34" cy="-10" r="12" fill="#6B4A7A" ${stk(3)}/><circle cx="26" cy="-26" r="12" fill="#6B4A7A" ${stk(3)}/>` + `<g transform="rotate(${f1(incl * 1.6)} 62 -2)">${tacaSvg(62, -2, 0.62)}</g>`, incl);
    let criado = '';
    if (t > tS) {
      const lean = -8 * oferece * (1 - recua) + 4 * recua;
      const [hlx, hly] = local(SX, SY, 0.9, lean, bx - 84, by + 10), [hrx, hry] = local(SX, SY, 0.9, lean, bx + 84, by + 10);
      const cv = fig({ x: SX, y: SY, s: 0.9, c: SERVO(2), t, walk: chegaS < 1 || (recua > 0 && recua < 1) ? t * 9 : null, lean, hy: -12 * ombro,
        face: { look: t > tN ? [lerp(-0.9, 0.3, ombro), lerp(0.3, -0.4, ombro)] : [-0.9, 0.3], brow: [[-0.2, 0.3 + 0.7 * ombro], [-0.2, 0.3 + 0.7 * ombro]], curve: t > tN ? -0.25 : 0.2, wide: t > tN ? 0.5 * (1 - ombro) : 0, mouth: t > tN && ombro < 0.5 ? 'o' : null, blink: piscar(t, 2.1) },
        armL: { to: [hlx, hly + 14 * ombro], hand: 'mitt', front: true }, armR: { to: [hrx, hry + 14 * ombro], hand: 'mitt', front: true } });
      criado = cv.tudo;
    }
    if (deitado || rot < -50) s += corpo + frente + bracoCima;
    else s += frente + corpo;
    s += criado + bandeja;
    const z = perto ? 1.42 + 0.04 * prog(t, T.c40, T.fim) : kf(t, [[tJ, 1.1], [tL, 1.14, EZ.lin], [tL + 0.08, 1.18, E.out], [T.c40, 1.2, EZ.lin]]);
    const [sx, sy] = tremor(t, tL, 14, 0.35);
    return out(olha(s, perto ? 1080 : 1000, perto ? 640 : 600, z, sx, sy), { vig: 0.95 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: T.a25, b: T.c25, f: (t) => scJez(t, 0), ref: '1 Kings 19:2', cut: true, dark: true },
    { a: T.c25, b: T.v25, f: scRecado, ref: null, cut: true, dark: true },
    { a: T.v25, b: T.a26, f: (t) => scJez(t, 1), ref: null, cut: true, dark: true },
    { a: T.a26, b: T.b26, f: scLe, ref: null, cut: true, dark: true },
    { a: T.b26, b: T.a27, f: scSombra, ref: null, cut: true, dark: true },
    { a: T.a27, b: T.m27, f: scFogo, ref: null, cut: true },
    { a: T.m27, b: T.f27, f: scMedo, ref: null, cut: true, dark: true },
    { a: T.f27, b: T.a28, f: scFuga, ref: '1 Kings 19:3', cut: true, dark: true },
    { a: T.a28, b: T.b28, f: scCarmelo, ref: '1 Kings 18:22', cut: true },
    { a: T.b28, b: T.a29, f: scEncolhido, ref: null, cut: true, dark: true },
    { a: T.a29, b: T.b29, f: scDeserto, ref: null, cut: true },
    { a: T.b29, b: T.a30, f: scGiesta, ref: '1 Kings 19:4', cut: true },
    { a: T.a30, b: T.a31, f: scBastante, ref: null, cut: true, dark: true },
    { a: T.a31, b: T.a32, f: scDorme, ref: '1 Kings 19:5', dark: (t) => t > T.a31 + 1.2 },
    { a: T.a32, b: T.b32, f: scLuz, ref: null, cut: true, dark: true },
    { a: T.b32, b: T.a33, f: scAnjo, ref: '1 Kings 19:6', cut: true, dark: true },
    { a: T.a33, b: T.b33, f: scAnel, ref: null, cut: true, dark: true },
    { a: T.b33, b: T.a34, f: scCera, ref: null, cut: true, dark: true },
    { a: T.a34, b: T.a35, f: (t) => selo(t, at(34), 3), ref: null, cut: true, dark: true },
    { a: T.a35, b: T.b35, f: scVinha, ref: '1 Kings 21:1', cut: true, dark: (t) => t > T.a35 + 1.4 },
    { a: T.b35, b: T.a36, f: scUvas, ref: null, cut: true, dark: true },
    { a: T.a36, b: T.a37, f: scNabote, ref: null, cut: true, dark: true },
    { a: T.a37, b: T.b37, f: scHorta, ref: '1 Kings 21:2', cut: true },
    { a: T.b37, b: T.c37, f: (t) => doisNaVinha(t, 0), ref: null, cut: true, dark: true },
    { a: T.c37, b: T.a38, f: (t) => doisNaVinha(t, 1), ref: null, cut: true, dark: true },
    { a: T.a38, b: T.b38, f: (t) => doisNaVinha(t, 2), ref: null, cut: true, dark: true },
    { a: T.b38, b: T.a39, f: scNaboteFala, ref: '1 Kings 21:3', cut: true, dark: true },
    { a: T.a39, b: T.a40, f: scFamilia, ref: null, cut: true },
    { a: T.a40, b: T.b40, f: scEntra, ref: '1 Kings 21:4', cut: true, dark: true },
    { a: T.b40, b: T.c40, f: (t) => scCama(t, 0), ref: null, cut: true, dark: true },
    { a: T.c40, b: T.fim, f: (t) => scCama(t, 1), ref: null, cut: true, dark: true },
  ];

  // ---------------------------------------------------------------- efeitos sonoros, no quadro da ação
  const som = [
    [T.a25 + 0.05, 'sino_grave', 0.4], [T.a25, 'tocha', 0.3, T.c25 - T.a25],
    [T.c25 + 0.03, 'pergaminho', 0.5], [T.c25, 'vento_a', 0.25, T.v25 - T.c25],
    [fim(25) + 0.05, 'tambor', 0.55],
    [wt(26, 'tomorrow') - 0.05, 'pergaminho', 0.3],
    [T.b26, 'vento_a', 0.25, T.a27 - T.b26], [wt(26, 'dead'), 'tambor', 0.7],
    [wt(27, 'fire') - 0.12, 'fogo_cai', 0.85], [wt(27, 'fire') + 0.15, 'fogo', 0.5, 0.8],
    [T.m27 + 0.04, 'coracao', 0.6],
    [T.f27, 'passos_terra', 0.55, T.a28 - T.f27], [T.f27, 'vento_a', 0.3, T.a28 - T.f27],
    [T.a28, 'multidao', 0.45, T.b28 - T.a28], [wt(28, 'couldnt') - 0.05, 'clamor', 0.5],
    [wt(28, 'did') - 0.2, 'pergaminho', 0.3], [wt(28, 'did'), 'tambor', 0.5],
    [T.a29, 'vento_a', 0.35, T.b29 - T.a29], [T.a29, 'passos_terra', 0.3, T.b29 - T.a29],
    [T.b29, 'brisa', 0.25, T.a31 - T.b29], [wt(29, 'sat'), 'pano', 0.4],
    [T.a31 + 0.8, 'grilos', 0.35, T.b32 - T.a31 - 0.8],
    [T.a32 + 0.3, 'ceu_abre', 0.35],
    [T.b32, 'brasas', 0.35, T.a33 - T.b32], [wt(32, 'woke') - 0.02, 'pano', 0.3],
    [T.a33 + 0.25, 'tinido_a', 0.3],
    [wt(33, 'seal') + 0.02, 'carimbo', 0.8],
    [at(34) + 0.35, 'carimbo', 0.8],
    [T.a35, 'passaros', 0.35, T.a38 - T.a35], [T.a35, 'brisa', 0.22, T.a39 - T.a35], [wt(35, 'vineyard'), 'folhas', 0.3],
    [T.a36 + 0.55, 'folhas', 0.45],
    [wt(37, 'for') - 0.05, 'whoosh2', 0.3],
    [wt(37, 'money') - 0.02, 'moedas', 0.7],
    [T.a38 + 0.3, 'moedas', 0.25],
    [T.a39 + 0.05, 'whoosh2', 0.25],
    [T.a40 + 0.08, 'porta', 0.6], [T.a40 + 0.2, 'passos_b', 0.55, T.b40 - T.a40 - 0.3], [T.a40 + 0.95, 'slam', 0.5],
    [T.b40 + 0.36, 'baque', 0.4], [T.b40 + 0.38, 'pano', 0.4], [wt(40, 'turned') - 0.02, 'pano', 0.35],
    [wt(40, 'refused') + 0.02, 'taca', 0.5],
  ];
  // peças deste bloco, para as cenas verticais do curto 2 (cenas/vertical2.js)
  const pecas = { olha, tela, mix, gradV, luzLado, escuro, brilho, borra, giraPt, local, estrela, sentado, deita, giesta, paoBrasas, crepusculo, fundoNoite, ceuDia, areia, elDeitado, noiteDeserto, maoAnel, ELM, ELD, ELX, ELY, AURORA, DIA, TARDE };
  return { cenas, som, pecas };
})();


// ====================================================================== bloco 4
const BLOCO_4 = (() => {
  // ====================================================================== bloco 4: as cartas, Nabote e as sentenças
  // Frases 41 a 58 (1 Kings 21:5-23), de LIMITES[3] a LIMITES[4].
  // Peças próprias deste bloco: quarto4 (o quartoW do comum.js com a porta e o cobertor que sai da cama), vinha4 (a
  // vinhaW com as duas fileiras da frente separadas, para os bonecos ficarem entre as parreiras), a praça de Jezreel,
  // o portão da cidade, a mesa das cartas e as mãos de perto (closes do anel, do dedo e do selo).

  // ---------------------------------------------------------------- atalhos
  // V: põe o ponto (x, y) do mundo no centro do quadro, com zoom z (o mundo dos cenários vai de x -500 a 2420)
  const V = (svg, x, y, z, tx = 0, ty = 0) => cam(`<g transform="translate(${f1(960 - x)} ${f1(540 - y)})">${svg}</g>`, 960, 540, z, tx, ty);
  const resp = (t, k = 0, a = 2) => Math.sin(t * 2.2 + k) * a;
  const BIG = 'x="-3000" y="-3000" width="8000" height="7000"';
  const veu = (op, c = '#0E0A18') => (op <= 0.004 ? '' : `<rect ${BIG} fill="${c}" opacity="${r3(Math.min(1, op))}"/>`);
  const roda = (x, y, a, lx, ly) => { const c = Math.cos((a * PI) / 180), s = Math.sin((a * PI) / 180); return [x + lx * c - ly * s, y + lx * s + ly * c]; };
  // escuridão em volta de uma fonte de luz
  function luzEm(x, y, r, op = 0.6, c = '#0F0A1E', o0 = 0.25) {
    const id = 'b4l' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${r}"><stop offset="${o0}" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity="${op}"/></radialGradient><rect ${BIG} fill="url(#${id})"/>`;
  }
  // desfoque com a região do filtro presa ao que a câmera mostra (R = [x, y, largura, altura] no mundo): o jzBlur* sobre
  // um fundo que desenha muito além da tela pesa no render (aviso do bloco 3)
  const borra = (inner, n = 7, R = [-100, -100, 2120, 1280]) => { const id = 'b4b' + (UID++); return `<filter id="${id}" filterUnits="userSpaceOnUse" x="${R[0]}" y="${R[1]}" width="${R[2]}" height="${R[3]}"><feGaussianBlur stdDeviation="${n}"/></filter><g filter="url(#${id})">${inner}</g>`; };
  const QUAD = { L: [-122, -150], R: [122, -150] };   // mãos na cintura
  const bocaQ = (t, i, w) => falaEntre(t, wt(i, w) - 0.05, fim(i));   // a boca só na parte entre aspas

  // ---------------------------------------------------------------- objetos deste bloco
  // a pena de escrever, saindo da mão (coordenadas do boneco)
  const pena = (x, y) => G(x, y, 1, `<path d="M -14 26 L 44 -96" ${stk(9)}/><path d="M -14 26 L 44 -96" stroke="#EFE6DA" stroke-width="4" stroke-linecap="round"/><path d="M 14 -34 C 0 -70 18 -110 52 -128 C 64 -96 56 -60 30 -30 Z" fill="#F4EEE2" ${stk(4.5)}/><path d="M 22 -46 L 48 -112" stroke="#C9BBAE" stroke-width="3"/><circle cx="-14" cy="26" r="4" fill="#1A1420"/>`);
  // cacho de uva pendurado pelo cabo em (x, y)
  function cacho(x, y, s, rot = 0) {
    return G(x, y, s, `<path d="M 0 0 q 6 -14 -2 -26" fill="none" ${stk(6)}/><path d="M 0 -18 q 26 -16 40 4 q -22 10 -40 -4 Z" fill="#6E8A4A" ${stk(4)}/>` +
      [[0, 14], [-14, 26], [14, 26], [-22, 42], [0, 42], [22, 42], [-12, 58], [12, 58], [0, 74]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="12" fill="#6B4A7A" ${stk(3.5)}/>`).join('') + `<circle cx="-4" cy="22" r="4" fill="#9A7AAA"/>`, rot);
  }
  // faca de podar (cabo de madeira, lâmina curva)
  const facaPoda = (x, y, s, rot) => G(x, y, s, `<rect x="-80" y="-13" width="124" height="26" rx="11" fill="#8A6642" ${stk(5)}/><path d="M -60 -13 L -60 13 M -30 -13 L -30 13" stroke="#6B4A33" stroke-width="4"/><path d="M 44 -9 L 74 -9 C 128 -9 150 32 124 66 C 118 34 100 16 74 13 L 44 13 Z" fill="#B9BCC4" ${stk(5)}/><path d="M 78 -2 C 110 0 128 22 122 48" stroke="#EEF0F4" stroke-width="4" fill="none" opacity="0.8"/>`, rot);
  // rolo fechado, deitado (carta pronta)
  const rolo = (x, y, s, rot = 0) => G(x, y, s, `<rect x="-80" y="-18" width="160" height="36" rx="16" fill="#E2D0A8" ${stk(5)}/><path d="M -80 -6 L 80 -6" stroke="#C9B48A" stroke-width="4"/><rect x="-96" y="-12" width="18" height="24" rx="6" fill="#8A6642" ${stk(4)}/><rect x="78" y="-12" width="18" height="24" rx="6" fill="#8A6642" ${stk(4)}/>`, rot);
  // cera mole, ainda sem a marca
  const ceraMole = (x, y, s) => G(x, y, s, `<path d="M -92 6 C -100 -60 -50 -98 6 -96 C 70 -94 104 -50 96 8 C 92 66 46 100 -6 96 C -64 94 -86 56 -92 6 Z" fill="#9E2A2E" ${stk(6)}/><ellipse cx="-24" cy="-34" rx="34" ry="18" fill="#C8484E" opacity="0.7"/>`);
  const moeda = (x, y, s, gl = 0) => G(x, y, s, `<ellipse cx="0" cy="0" rx="16" ry="12" fill="url(#jzGold)" ${stk(4)}/><ellipse cx="0" cy="0" rx="8" ry="5" fill="none" stroke="#C98F2B" stroke-width="3"/>` + (gl > 0.02 ? `<path d="M 10 -26 l 4 -12 l 4 12 l 12 4 l -12 4 l -4 12 l -4 -12 l -12 -4 Z" fill="#FFFBE6" opacity="${r3(gl)}"/>` : ''));
  const brilho = (x, y, s, k) => (k > 0.02 ? G(x, y, s, `<path d="M 0 -40 l 8 32 l 32 8 l -32 8 l -8 32 l -8 -32 l -32 -8 l 32 -8 Z" fill="#FFFBE6" opacity="${r3(k)}"/>`, k * 40) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(60 * s)}" fill="url(#jzGlowW)" opacity="${r3(0.6 * k)}"/>` : '');
  // mão de perto (closes): pulso em (x, y), a mão aponta no ângulo ang (graus; 0 = para a direita), escala s.
  // dedo: 'aponta' (indicador esticado), 'pinca' (polegar e indicador; o.fecha de 0 a 1), 'aberta' (palma aberta)
  function maoPerto(x, y, s, ang, c, dedo = 'aponta', o = {}) {
    const sk = c.skin, sl = o.manga || c.sleeve || shade(c.robe, 0.84), tr = c.trim || shade(sl, 0.75);
    const cap = (x0, y0, x1, y1, w, col = sk) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${OL}" stroke-width="${w + 11}" stroke-linecap="round"/><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    let g = cap(-560, 0, -34, 0, 100, sl) + `<line x1="-50" y1="-56" x2="-50" y2="56" stroke="${tr}" stroke-width="18"/>`;
    const fe = o.fecha || 0;
    if (dedo === 'aponta') g += cap(52, -14, 150, -18, 30) + [[92, 14], [84, 32], [70, 46]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="19" fill="${sk}" ${stk(5.5)}/>`).join('');
    if (dedo === 'pinca') g += cap(50, -22, 138, lerp(-46, -12, fe), 28) + [[88, 18], [78, 38]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="19" fill="${sk}" ${stk(5.5)}/>`).join('');
    if (dedo === 'aberta') g += [-0.55, -0.18, 0.18, 0.55].map((a) => cap(56, a * 50, 56 + Math.cos(a) * 96, a * 50 + Math.sin(a) * 96, 27)).join('');
    g += `<ellipse cx="30" cy="4" rx="62" ry="54" fill="${sk}" ${stk(6)}/>`;
    if (dedo === 'pinca') g += cap(24, 34, 128, lerp(30, -2, fe), 30);
    else if (dedo === 'aberta') g += cap(10, 40, 70, 100, 29);
    else g += `<circle cx="44" cy="-46" r="21" fill="${sk}" ${stk(5.5)}/>`;
    g += `<ellipse cx="18" cy="-8" rx="40" ry="30" fill="#FFFFFF" opacity="0.12"/>`;
    return G(x, y, s, g, ang);
  }
  // a mão dela vista de cima, com o anel do rei no dedo (a mesma do selo dos capítulos). Toca a mesa em y + 210 s.
  function maoAnel(x, y, rot = 0, s = 1) {
    let g = `<path d="M -150 -900 L -120 -40 L 120 -40 L 150 -900 Z" fill="${JEZ.robe}" ${stk(7)}/><path d="M -126 -110 L 126 -110" stroke="#E4B750" stroke-width="16"/>`;
    g += `<path d="M -110 -50 C -130 60 -96 150 0 152 C 96 150 130 60 110 -50 Z" fill="${JEZ.skin}" ${stk(7)}/>`;
    g += [-60, -20, 20, 60].map((x) => `<path d="M ${x} 120 q 0 30 ${x > 0 ? 6 : -6} 50" stroke="${OL}" stroke-width="5" fill="none" opacity="0.4"/>`).join('');
    g += `<rect x="-62" y="140" width="124" height="70" rx="18" fill="url(#jzGold)" ${stk(6)}/><circle cx="0" cy="175" r="18" fill="#BB515E" ${stk(4)}/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)})">${g}</g>`;
  }
  // folhas voando (rajada de vento): da direita para a esquerda, de x0 a x1
  function folhasVoando(t, t0, dur, x0, x1, y0, y1, n, seed) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const d = r(), ry = r(), rs = r(), rc = r(), rk = r();
      const p = prog(t, t0 + d * dur * 0.45, t0 + d * dur * 0.45 + dur * 0.55);
      if (p <= 0 || p >= 1) continue;
      const x = lerp(x0, x1, p) + Math.sin(p * 8 + i) * 30, y = lerp(y0, y1, ry) + Math.sin(p * 6 + i * 2) * 40 - p * 60;
      s += G(x, y, 0.7 + rk * 0.8, `<path d="M -22 0 Q 0 -16 22 0 Q 0 16 -22 0 Z" fill="${rc < 0.5 ? '#6E8A4A' : '#86A05A'}" ${stk(3.5)}/><line x1="-20" y1="0" x2="20" y2="0" stroke="#3E5A2E" stroke-width="2.5"/>`, p * 720 * (rs < 0.5 ? 1 : -1));
    }
    return s;
  }
  // raio ao longe
  function raio4(x, y0, y1, seed, op = 1) {
    const r = rng(seed);
    let d = `M ${x} ${y0}`, xx = x;
    for (let y = y0 + 40; y < y1; y += 40 + r() * 30) { xx += (r() - 0.5) * 80; d += ` L ${f1(xx)} ${f1(y)}`; }
    return OP(op, `<path d="${d}" fill="none" stroke="#CFE0FF" stroke-width="22" opacity="0.35" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/>`);
  }
  // sombra de cão (silhueta escura, translúcida)
  const sombraCao = (o, op = 0.42) => `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(1.3 0.8) translate(${f1(-o.x)} ${f1(-o.y)})"><g filter="url(#jzSil)" opacity="${r3(op)}">${cao(o)}</g></g>`;

  // ---------------------------------------------------------------- o quarto do rei
  // Continuidade com o bloco 3 (cenas/3.js), que termina com Acabe deitado de costas na cama, a coroa torta, e o criado
  // com a bandeja à direita, enquadrado em (1080, 640) com zoom 1,46. Daqui são cópias dele: a porta (portaVao e
  // portaFolha, base em y 920), ACABE_COSTAS, deita (o boneco deitado mais fino), nuca (cabeça de costas), giraPt e local.
  const ACABE_COSTAS = { ...ACABE, beard: false, costume: null, sash: '#E4B750' };
  const giraPt = (o, rot, px, py, gx, gy, kx = 1, ky = 1) => { const s = o.s || 1, a = rot * PI / 180, lx = gx * s * kx, ly = (190 * s + gy * s) * ky; return [px + lx * Math.cos(a) - ly * Math.sin(a), py + lx * Math.sin(a) + ly * Math.cos(a)]; };
  const local = (x, y, s, lean, X, Y) => { const a = -(lean || 0) * PI / 180, dx = X - x, dy = Y - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / s, (dx * Math.sin(a) + dy * Math.cos(a)) / s]; };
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
  function nuca(c, glint = 0, crownRot = 0) {
    let g = `<circle r="101" fill="${c.hair}" ${stk(6.5)}/><path d="M -70 -60 Q -20 -96 40 -84" fill="none" stroke="${shade(c.hair, 1.6)}" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`;
    g += [-1, 1].map((sx) => `<path d="M ${sx * 96} -10 q ${sx * 22} 14 ${sx * 2} 40" fill="${c.skin}" ${stk(5)}/>`).join('');
    g += `<g transform="translate(0 -90) rotate(${f1(crownRot)})">${crownSvg(c.gems, glint)}</g>`;
    return g;
  }
  function portaVao(x, y, w, h) { return `<path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#2A1A16" ${stk(7)}/>`; }
  function portaFolha(x, y, w, h, abre) {
    const k = Math.cos(abre * PI * 0.48);
    return `<g transform="translate(${x} 0) scale(${r3(Math.max(0.04, k))} 1) translate(${-x} 0)"><path d="M ${x} ${y} L ${x} ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L ${x + w} ${y} Z" fill="#8A6642" ${stk(6)}/>` + [0.25, 0.5, 0.75].map((u) => `<line x1="${f1(x + w * u)}" y1="${f1(y - h + 40)}" x2="${f1(x + w * u)}" y2="${y}" stroke="#6B4A33" stroke-width="5"/>`).join('') + `<circle cx="${x + w - 30}" cy="${y - h / 2}" r="10" fill="url(#jzGold)" ${stk(4)}/></g>`;
  }
  // a luz do corredor no vão aberto (só neste bloco: é por ali que ela entra)
  const portaLuz = (ab) => OP(ab, `<path d="M 140 920 L 140 515 A 115 115 0 0 1 370 515 L 370 920 Z" fill="#F1C98A"/><circle cx="255" cy="660" r="200" fill="url(#jzGlowW)" opacity="0.6"/><path d="M 140 920 L 370 920 L 660 1480 L 30 1480 Z" fill="url(#jzBeam)" opacity="0.8"/>`);
  // Cópia do quartoW (comum.js) com o cobertor separado, para ser puxado. o: noite, cob { dx, dy, rot, sx, sy }
  function quarto4(t, o = {}) {
    const parede = o.noite ? '#4A3040' : '#7E5A5E';
    let f = rect(-500, -400, 2920, 1900, parede) + rect(-500, -400, 2920, 260, shade(parede, 0.8)) + rect(-500, -144, 2920, 22, 'url(#jzGold)', stk(4));
    for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) f += `<circle cx="${c * 190 - 300 + (r % 2) * 95}" cy="${20 + r * 120}" r="9" fill="${shade(parede, 1.15)}"/>`;
    f += `<path d="M 1580 760 L 1580 300 A 140 140 0 0 1 1860 300 L 1860 760 Z" fill="${o.noite ? '#22223A' : 'url(#jzSkyGold)'}" ${stk(8)}/><rect x="1556" y="752" width="328" height="28" rx="8" fill="#B9894A" ${stk(6)}/>`;
    if (o.noite) f += `<circle cx="1700" cy="380" r="30" fill="#F3EBD2"/><circle cx="1716" cy="370" r="27" fill="#22223A"/>`;
    f += cortina(1530, 180, 130, 600, t, '#8E2F45') + cortina(1780, 180, 130, 600, t + 2, '#8E2F45', -1);
    f += rect(-500, 780, 2920, 700, '#5A3A30') + `<line x1="-500" y1="780" x2="2420" y2="780" ${stk(7)}/>`;
    for (let i = -6; i <= 8; i++) f += `<line x1="${960 + i * 200}" y1="780" x2="${960 + i * 520}" y2="1480" stroke="#3A241E" stroke-width="4" opacity="0.6"/>`;
    f += `<rect x="500" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><rect x="1380" y="60" width="40" height="760" fill="#6B4A33" ${stk(6)}/><path d="M 470 40 L 1450 40 L 1450 120 Q 960 190 470 120 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 470 120 Q 960 190 1450 120" fill="none" stroke="#E4B750" stroke-width="10"/>`;
    f += `<path d="M 540 700 L 540 360 Q 560 320 600 320 L 760 320 Q 800 320 800 360 L 800 700 Z" fill="#8A6642" ${stk(7)}/><circle cx="670" cy="420" r="34" fill="url(#jzGold)" ${stk(5)}/>`;
    f += `<rect x="560" y="640" width="840" height="80" rx="30" fill="#EDE4D2" ${stk(6)}/><path d="M 600 610 Q 590 560 650 556 L 770 556 Q 820 560 810 612 Q 760 640 700 636 Q 630 640 600 610 Z" fill="#F6F1E4" ${stk(6)}/>`;
    const cb = o.cob || {};
    const cob = `<g transform="translate(${f1(1115 + (cb.dx || 0))} ${f1(706 + (cb.dy || 0))}) rotate(${f1(cb.rot || 0)}) scale(${r3(cb.sx || 1)} ${r3(cb.sy || 1)}) translate(-1115 -706)"><path d="M 820 652 L 1400 652 L 1410 760 L 830 760 Z" fill="#4B3A6B" ${stk(6)}/><path d="M 840 690 L 1396 690" stroke="#E4B750" stroke-width="9"/></g>`;
    const pe = `<rect x="520" y="720" width="900" height="70" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="540" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/><rect x="1360" y="790" width="40" height="70" fill="#6B4A33" ${stk(6)}/>`;
    return { fundo: f + portaVao(140, 920, 230, 520), cob, pe };
  }
  // Acabe na cama (cintura em (952, 612), como no bloco 3). o: senta (0 deitado a 1 sentado), vira (0 de costas a 1 de
  // frente; troca no meio, com o corpo achatando, como no bloco 3), face, armL, armR (de frente), hy, tilt, squash.
  // Devolve { corpo, cima, L, oo, rot, px, py, kx, ky }: cima é o braço que passa por cima do cobertor quando está de costas.
  const AS = 0.86, AWX = 952, AWY = 612;
  function acabeCama(t, o = {}) {
    const sen = o.senta || 0, vira = o.vira ?? 1, costas = vira < 0.5;
    const rot = lerp(-90, 0, sen), kx = lerp(0.64, 1, sen), ky = lerp(1.06, 1, sen);
    const px = AWX, py = AWY + Math.sin(t * 3) * 2 * (1 - sen);
    const oo = { s: AS, c: costas ? ACABE_COSTAS : ACABE, t, crown: !costas, face: { crownRot: 14, ...(o.face || {}) }, hy: o.hy, tilt: o.tilt, squash: o.squash,
      armL: costas ? { to: [-60, -226], hand: 'open', front: true } : o.armL || { to: [40, -236], hand: 'mitt', front: true }, armR: costas ? { to: [96, -140], hand: 'mitt' } : o.armR || { to: [-36, -226], hand: 'mitt', front: true } };
    const L = deita(oo, rot, px, py, kx, ky);
    let corpo = L.tudo, cima = '';
    if (costas) {
      const hc = giraPt(oo, 0, 0, 0, 0, -398);
      corpo = L.tras + L.pes + L.corpo + L.bracoR + L.ombros + L.cabeca + `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})">${G(hc[0], hc[1], AS, nuca(ACABE, 0.3, 14))}</g>`;
      cima = L.bracoL;
    }
    const ach = vira > 0 && vira < 1 ? 1 - 0.92 * Math.sin(vira * PI) : 1;
    const achata = (x) => (ach > 0.999 || !x ? x : `<g transform="translate(0 ${f1(py)}) scale(1 ${r3(ach)}) translate(0 ${f1(-py)})">${x}</g>`);
    return { corpo: achata(corpo), cima: achata(cima), L, oo, rot, px, py, kx, ky };
  }
  // o criado com a bandeja, de pé à direita (a pose em que o bloco 3 o deixa). o: dx, lean, hy, bdx, bdy, face, walk
  function criado(t, o = {}) {
    const SX = 1340 + (o.dx || 0), SY = 960, lean = o.lean ?? 4, bx = 1162 + (o.dx || 0) + (o.bdx || 0), by = 708 + (o.bdy || 0);
    const [hlx, hly] = local(SX, SY, 0.9, lean, bx - 84, by + 24), [hrx, hry] = local(SX, SY, 0.9, lean, bx + 84, by + 24);
    const cv = fig({ x: SX, y: SY, s: 0.9, c: SERVO(2), t, lean, hy: o.hy ?? -12, walk: o.walk, face: { look: [0.3, -0.4], brow: [[-0.2, 1], [-0.2, 1]], curve: -0.25, blink: piscar(t, 2.1), ...(o.face || {}) },
      armL: { to: [hlx, hly], hand: 'mitt', front: true }, armR: { to: [hrx, hry], hand: 'mitt', front: true } });
    const bandeja = G(bx, by, 0.9, `<ellipse cx="0" cy="0" rx="92" ry="18" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(-36, -12, 0.75) + `<circle cx="18" cy="-14" r="13" fill="#6B4A7A" ${stk(3)}/><circle cx="34" cy="-10" r="12" fill="#6B4A7A" ${stk(3)}/><circle cx="26" cy="-26" r="12" fill="#6B4A7A" ${stk(3)}/>` + tacaSvg(62, -2, 0.62), o.incl || 0);
    return cv.tudo + bandeja;
  }
  const JQ = { x: 540, y: 900, s: 0.95 };   // Jezabel ao lado da cabeceira
  // o cobertor puxado em "Levante-se" (frase 42): sobe na mão dela até (760, 470) e cai no chão, atrás dela
  function cobC(t) {
    const tL = wt(42, 'Get');
    const k1 = prog(t, tL - 0.04, tL + 0.16), k2 = prog(t, tL + 0.16, tL + 0.6);
    const a = EZ.snap(k1), b = E.in(k2), c = E.out(k2);
    return { dx: -67 * a - 493 * c, dy: -273 * a + 483 * b, rot: -18 * a + 10 * c, sx: 1 - 0.12 * c, sy: 1 - 0.5 * c, voa: k1 > 0 };
  }
  const pontaCob = (cb) => { const [x, y] = roda(0, 0, cb.rot, -285 * cb.sx, -54 * cb.sy); return [1115 + cb.dx + x, 706 + cb.dy + y]; };

  // ---------------------------------------------------------------- 41. Jezabel entra no quarto
  // Começa no enquadramento em que o bloco 3 termina; a porta abre fora de quadro e a câmera abre até a porta.
  function scEntra(t) {
    const T0 = LIMITES[3], tE = wt(41, 'and'), tD = wt(41, 'said');
    const abre = kf(t, [[T0 + 0.05, 0], [T0 + 0.28, 1, E.out], [tE + 0.2, 1], [tE + 0.45, 0, E.in]]);
    const go = E.inOut(prog(t, T0 + 0.32, tE + 0.1)), anda = go > 0 && go < 1;
    const xj = lerp(255, JQ.x, go);
    const quad = E.inOut(prog(t, tE + 0.1, tE + 0.45));
    const olho = kf2(t, [[T0, [0.6, 0.1]], [tE + 0.3, [0.85, 0.45]], [tD - 0.06, [0.85, 0.45]], [tD + 0.06, [0.4, -1], EZ.snap], [tD + 0.42, [-0.4, -1]], [tD + 0.54, [0.8, 0.4], EZ.snap]]);
    const revira = Math.sin(prog(t, tD - 0.06, tD + 0.55) * PI);
    const q = quarto4(t);
    // ele continua de costas, emburrado; dá um tranco quando ouve a porta
    const ac = acabeCama(t, { vira: 0, squash: 0.05 * Math.sin(prog(t, T0 + 0.2, T0 + 0.45) * PI) });
    // o criado olha para a porta e se curva quando ela entra
    const k = E.inOut(prog(t, T0 + 0.3, T0 + 0.75));
    const cv = criado(t, { lean: lerp(4, -9, k), hy: lerp(-12, 14, k), bdy: 8 * k, face: { look: [lerp(0.3, -1, k), lerp(-0.4, 0.15, k)], brow: [[-0.2, lerp(1, 0.5, k)], [-0.2, lerp(1, 0.5, k)]], curve: lerp(-0.25, 0, k), wide: 0.4 * Math.sin(k * PI) } });
    const jz = fig({ x: xj, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, walk: anda ? t * 10 : null, bob: anda ? 0 : resp(t), lean: 2 * quad, tilt: 5 * revira - 3 * quad,
      face: { look: olho, lid: 0.25 + 0.3 * revira, smirk: 0.35, curve: 0.1, brow: [[0.15, 0.2 + 0.6 * revira], [-0.2, 0.4 + 0.6 * revira]], blink: revira > 0.1 ? 0 : piscar(t, 0.6) },
      armL: quad > 0 ? { to: [lerp(-108, QUAD.L[0], quad), lerp(-128, QUAD.L[1], quad)] } : null, armR: quad > 0 ? { to: [lerp(108, QUAD.R[0], quad), lerp(-128, QUAD.R[1], quad)] } : null });
    const ela = abre > 0.35 || go > 0.3 ? jz.tudo : '';            // ela só aparece com a porta aberta
    const folha = portaFolha(140, 920, 230, 520, abre);
    let s = q.fundo + portaLuz(abre) + (xj < 420 ? ela + folha : folha) + ac.corpo + q.cob + q.pe + ac.cima + cv + (xj < 420 ? '' : ela);
    const ab = E.inOut(prog(t, T0 + 0.12, T0 + 0.95));
    return out(V(s, lerp(1080, 800, ab), lerp(640, 540, ab), lerp(1.46, 1.04, ab) + 0.04 * prog(t, T0 + 0.95, at(42))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 42. "É assim que você age como rei de Israel?" (para as costas dele)
  function scDeboche(t) {
    const T0 = at(42), a = seg(42), boca = bocaDe(t, 42), tR = wt(42, 'reign');
    const ap = EZ.over(prog(t, a - 0.1, a + 0.22));
    const flick = Math.sin(prog(t, tR - 0.05, tR + 0.4) * PI);
    const q = quarto4(t);
    const ac = acabeCama(t, { vira: 0, squash: 0.04 * Math.sin(prog(t, tR, tR + 0.3) * PI) });
    const jz = fig({ x: JQ.x, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), lean: 6 * ap, hy: boca * 4, tilt: 7 * ap + flick * 3,
      face: { look: [0.85, 0.55], lid: 0.35, smirk: 0.75, curve: 0.25, open: boca, mw: 26, brow: [[0.1, 0.1], [-0.45, 0.95]], blink: piscar(t, 2.4) },
      armL: { to: QUAD.L }, armR: { to: [lerp(QUAD.R[0], 196, ap) + flick * 10, lerp(QUAD.R[1], -250, ap) - flick * 56], hand: ap > 0.3 ? 'open' : 'mitt' } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.cob + q.pe + ac.cima + criado(t) + jz.tudo;
    return out(V(s, 700, 560, lerp(1.45, 1.5, prog(t, T0, wt(42, 'Get')))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 42. "Levante-se e coma!": puxa o cobertor; ele se vira, assustado; ela aponta a bandeja
  function scPuxa(t) {
    const T0 = wt(42, 'Get') - 0.35, tL = wt(42, 'Get'), tCo = wt(42, 'eat'), boca = bocaDe(t, 42);
    const cb = cobC(t), [gx, gy] = pontaCob(cb);
    const JX = lerp(JQ.x, 580, E.inOut(prog(t, T0, T0 + 0.3)));
    const loc = (x, y) => [(x - JX) / JQ.s, (y - JQ.y) / JQ.s];
    let armR;
    if (t < tL - 0.3) armR = { to: QUAD.R };
    else if (t < tL + 0.16) { const al = loc(gx, gy), k = E.out(prog(t, tL - 0.3, tL - 0.06)); armR = { to: [lerp(QUAD.R[0], al[0], k), lerp(QUAD.R[1], al[1], k)], hand: k > 0.9 ? 'fist' : 'open', front: true, l1: 100, l2: 98 }; }
    else { const so = loc(...pontaCob(cobC(tL + 0.16))), k = E.inOut(prog(t, tCo - 0.28, tCo - 0.02)); armR = { to: [lerp(so[0], 420, k), lerp(so[1], -170, k)], hand: k > 0.5 ? 'point' : 'open', front: true, l1: 100, l2: 98 }; }
    const puxa = E.out(prog(t, tL - 0.04, tL + 0.16)) * (1 - E.inOut(prog(t, tL + 0.2, tL + 0.5)));
    const vira = prog(t, tL + 0.04, tL + 0.32), susto = E.out(prog(t, tL + 0.2, tL + 0.34)), olhaB = E.inOut(prog(t, tCo - 0.05, tCo + 0.2));
    const q = quarto4(t, { cob: cb });
    const ac = acabeCama(t, { vira, face: { look: [lerp(0.4, 0.2, olhaB), lerp(-0.9, 1, olhaB)], wide: 0.85 * susto, mouth: olhaB < 0.5 ? 'o' : null, open: 0.4, curve: -0.6, brow: [[-0.6, 1], [-0.6, 1]], blink: 0 },
      squash: 0.08 * Math.sin(prog(t, tL + 0.3, tL + 0.5) * PI),
      armR: { to: [lerp(108, 250, susto), lerp(-128, -330, susto)], hand: 'open', front: true }, armL: { to: [lerp(-108, 40, susto), lerp(-128, -330, susto)], hand: 'open' } });
    const jz = fig({ x: JX, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), lean: 5 - 9 * puxa, hy: boca * 4 + 10 * puxa, tilt: -6 * puxa + 4 * olhaB, squash: -0.03 * puxa,
      face: { look: [0.9, lerp(0.4, 0.2, olhaB)], lid: 0.15, wide: 0.15 * puxa, smirk: 0.2, curve: -0.1, open: boca, mw: 28, brow: [[0.7, 0], [0.7, 0]], blink: 0 },
      armL: { to: QUAD.L }, armR });
    // o criado se encolhe com o grito e estende a bandeja quando ela aponta
    const oferece = EZ.over(prog(t, tCo + 0.05, tCo + 0.3)), enc = Math.sin(prog(t, tL, tL + 0.4) * PI);
    const cv = criado(t, { dx: -50 * oferece, lean: 4 - 10 * oferece, hy: -12 + 20 * enc, bdx: -30 * oferece, face: { look: [lerp(-0.9, -0.6, oferece), 0.2], wide: 0.7 * enc + 0.3 * oferece, brow: [[-0.5, 0.8], [-0.5, 0.8]], curve: -0.2 + 0.4 * oferece, blink: 0 } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + (cb.voa ? q.pe : q.cob + q.pe) + ac.cima + cv + (cb.voa ? q.cob : '') + jz.tudo;
    const [tx, ty] = tremor(t, tL + 0.12, 7, 0.3);
    return out(V(s, 900, 520, lerp(1.24, 1.3, prog(t, T0, wt(42, 'cheerful'))), tx, ty), { vig: 1 });
  }
  // ---------------------------------------------------------------- 42. "Anime-se. Conseguirei": close, o sorriso de canto
  function scConsigo(t) {
    const tC = wt(42, 'will'), boca = bocaDe(t, 42);
    const sorri = E.out(prog(t, tC - 0.05, tC + 0.35)), sobe = EZ.over(prog(t, tC - 0.3, tC + 0.02));
    const q = quarto4(t, { cob: cobC(t) });
    const ac = acabeCama(t, { face: { look: [0.6, -0.8], wide: 0.4, curve: -0.4, brow: [[-0.4, 0.6], [-0.4, 0.6]], blink: piscar(t, 0.2) } });
    const jz = fig({ x: 580, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), hy: boca * 4 + 8 * (1 - sorri), tilt: lerp(-7, 5, sorri), hx: 4,
      face: { look: [lerp(0.8, 0.5, sorri), lerp(0.55, 0.05, sorri)], lid: lerp(0.1, 0.55, sorri), smirk: lerp(0.15, 1, sorri), curve: lerp(0.5, 0.45, sorri), eyes: sorri < 0.02 && t < tC - 0.35 && boca < 0.2 ? 'feliz' : null, open: boca, mw: 26,
        brow: [[lerp(-0.25, 0.25, sorri), 0.45], [lerp(-0.25, -0.5, sorri), lerp(0.45, 1, sorri)]], blink: piscar(t, 1.1) * (1 - sorri), glint: Math.sin(prog(t, tC, tC + 0.6) * PI) },
      armL: { to: QUAD.L }, armR: { to: [lerp(QUAD.R[0], 150, sobe), lerp(QUAD.R[1], -366, sobe) + Math.sin(prog(t, tC + 0.02, tC + 0.3) * PI) * 12], hand: 'fist', front: true, l1: 98, l2: 96 } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.pe + q.cob + jz.tudo;
    return out(V(s, 600, 482, kf(t, [[wt(42, 'cheerful') - 0.1, 2.3], [tC - 0.05, 2.36, EZ.lin], [tC + 0.25, 2.62, E.out], [wt(42, 'you#2'), 2.66, EZ.lin]])), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 42. "para você a vinha de Nabote.": ele senta na cama, esperançoso
  function scSenta(t) {
    const T0 = wt(42, 'you#2') - 0.12, tV = wt(42, 'vineyard'), tN = wt(42, 'Naboth'), boca = bocaDe(t, 42);
    const sen = EZ.over(prog(t, T0 + 0.2, T0 + 0.55));
    const acena = t > tV && t < tN + 0.55 ? Math.sin(prog(t, tV, tN + 0.55) * PI * 4) : 0;
    const q = quarto4(t, { cob: cobC(t) });
    const ac = acabeCama(t, { senta: sen, face: { look: [lerp(0.6, -0.9, sen), lerp(-0.8, -0.2, sen)], wide: 0.55 * sen, curve: lerp(-0.6, 0.8, sen), mw: 24, brow: [[lerp(-0.35, -0.55, sen), lerp(0.3, 1, sen)], [lerp(-0.35, -0.55, sen), lerp(0.3, 1, sen)]], blink: piscar(t, 0.3) },
      hy: acena * 9, tilt: -4 * sen + acena * 3, squash: 0.06 * Math.sin(prog(t, T0 + 0.45, T0 + 0.75) * PI),
      armL: { to: [lerp(40, 34, sen), lerp(-236, -236, sen)], front: true }, armR: { to: [lerp(-36, -34, sen), lerp(-226, -236, sen)], front: true } });
    const baixa = E.inOut(prog(t, T0, T0 + 0.5)), da = Math.sin(prog(t, tN - 0.1, tN + 0.4) * PI);
    const jz = fig({ x: 580, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), hy: boca * 4 + da * 8, tilt: 4 + da * 4,
      face: { look: [0.95, lerp(0.15, -0.15, sen)], lid: 0.5, smirk: 1, curve: 0.4, open: boca, mw: 26, brow: [[0.25, 0.4], [-0.5, 0.9]], blink: piscar(t, 3.1) },
      armL: { to: QUAD.L }, armR: { to: [lerp(150, QUAD.R[0], baixa), lerp(-366, QUAD.R[1], baixa)], hand: baixa > 0.6 ? 'mitt' : 'fist' } });
    const cv = criado(t, { dx: -50, lean: -6, hy: 4, bdx: -30, face: { look: [-1, lerp(0.2, -0.2, sen)], brow: [[-0.3, 0.8], [-0.3, 0.8]], curve: 0.2, blink: piscar(t, 1.3) } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.pe + q.cob + cv + jz.tudo;
    return out(V(s, 800, 520, lerp(1.3, 1.36, prog(t, T0, at(43)))), { vig: 1 });
  }

  // ---------------------------------------------------------------- 43. à noite: ela escreve as cartas; ele dorme
  const MESA = { x0: 60, x1: 760, top: 790 };
  function mesaEscrever() {
    const { x0, x1, top } = MESA;
    return `<path d="M ${x0} ${top} L ${x1} ${top} L ${x1 + 26} ${top + 62} L ${x0 - 26} ${top + 62} Z" fill="#8A6642" ${stk(6)}/>` + rect(x0 - 26, top + 62, x1 - x0 + 52, 700, '#6B4A33', stk(7)) +
      `<line x1="${x0 - 26}" y1="${top + 96}" x2="${x1 + 26}" y2="${top + 96}" stroke="#4E3524" stroke-width="6"/>` + rect(x0 + 40, top + 130, x1 - x0 - 80, 170, '#5E4030', `rx="10" ${stk(5)}`) + `<circle cx="${(x0 + x1) / 2}" cy="${top + 215}" r="12" fill="url(#jzGold)" ${stk(4)}/>`;
  }
  // pergaminho deitado na mesa (achatado na vertical)
  const papelMesa = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(1 0.34) translate(${-x} ${-y})">${pergaminho(x, y, s, o)}</g>`;
  // o anel do rei na mão de Acabe (a mão pendurada para fora da cama)
  const anelMao = (x, y) => `<circle cx="${f1(x + 2)}" cy="${f1(y + 20)}" r="10" fill="none" stroke="${OL}" stroke-width="11"/><circle cx="${f1(x + 2)}" cy="${f1(y + 20)}" r="10" fill="none" stroke="url(#jzGold)" stroke-width="5"/><circle cx="${f1(x + 2)}" cy="${f1(y + 32)}" r="6" fill="#BB515E" ${stk(3)}/>`;
  // dormindo de frente, com o braço pendurado para fora da cama (o anel no dedo): o braço vai à parte, por cima do pé da cama
  function acabeDorme(t) {
    const ronco = Math.sin(t * 2.6);
    const A = acabeCama(t, { face: { blink: 1, mouth: 'o', open: 0.2 + 0.18 * ronco, curve: 0, brow: [[0, 0.1], [0, 0.1]] }, squash: 0.015 * ronco, armL: { to: [-40, -200], hand: 'mitt' } });
    const [sx, sy] = giraPt(A.oo, A.rot, A.px, A.py, -84, -292, A.kx, A.ky), hx = 872, hy = 800 + ronco * 3;
    const braco = G(sx, sy, AS, arm([0, 0], [(hx - sx) / AS, (hy - sy) / AS], ACABE, { hand: 'mitt', prop: anelMao }));
    const L = A.L;
    return { corpo: L.tras + L.pes + L.corpo + L.bracoR + L.ombros + L.cabeca, braco };
  }
  function scEscreve(t) {
    const T0 = at(43), tA = wt(43, 'in'), tF = wt(43, 'And') - 0.2;
    const q = quarto4(t, { noite: true });
    const ac = acabeDorme(t);
    const JX = 400, JY = 1000, S = 0.95;
    const olha = Math.sin(prog(t, tA - 0.05, tA + 0.62) * PI);
    const assina = prog(t, tF - 0.45, tF - 0.05);
    const ln = Math.floor((t - T0) * 1.8), u = ((t - T0) * 1.8) % 1;
    let px = 360 + 120 * u + Math.sin(t * 47) * 5, py = MESA.top + 22 + (ln % 4) * 6 + Math.sin(t * 61) * 3;
    if (assina > 0) { px = 410 + 60 * Math.sin(assina * PI * 3) * (1 - assina) + 50 * assina; py = MESA.top + 40 - 12 * Math.sin(assina * PI * 4); }
    const mao = [lerp(px, 470, olha), lerp(py, MESA.top - 30, olha)];
    const jz = fig({ x: JX, y: JY, s: S, c: JEZ, crown: true, t, bob: resp(t, 0, 1.5), lean: 3, tilt: lerp(7, -7, olha), hy: 12,
      face: { look: [lerp(-0.05, 1, olha), lerp(0.9, 0.15, olha)], lid: lerp(0.5, 0.35, olha), smirk: 0.25 + 0.75 * olha, curve: 0.15 + 0.2 * olha, brow: [[0.35, 0], [0.35 - 0.8 * olha, 0.7 * olha]], blink: olha > 0.1 ? 0 : piscar(t, 0.4) },
      armR: { to: [(mao[0] + 13 - JX) / S, (mao[1] - 25 - JY) / S], hand: 'fist', prop: pena, propBack: true, front: true },
      armL: { to: [(300 - JX) / S, (MESA.top + 28 - JY) / S], hand: 'open', front: true } });
    let s = q.fundo + portaFolha(140, 920, 230, 520, 0) + ac.corpo + q.cob + q.pe + ac.braco;
    s += jz.tras + jz.corpo + jz.ombros + jz.cabeca + mesaEscrever();
    s += rolo(640, MESA.top + 30, 0.7, -6) + rolo(690, MESA.top + 14, 0.7, 4) + papelMesa(430, MESA.top + 34, 0.62, { escrito: clamp((t - T0) / 2.1), rot: -3 });
    s += lamparina(170, MESA.top + 40, 0.95, t) + jz.bracoL + jz.bracoR;
    s += luzEm(250, 700, 1150, 0.62);
    return out(V(s, 660, 600, lerp(1.18, 1.25, prog(t, T0, tF))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 43. "E pôs nelas": tira o anel da mão dele
  // A mão dele pende reta da cama (dedo para baixo, o anel no dedo); a dela entra pela direita, pega o anel pela borda,
  // puxa até sair pela ponta do dedo e leva embora.
  function scAnel(t) {
    const T0 = wt(43, 'And') - 0.2, T1 = wt(43, 'seal') - 0.25;
    const entra = E.out(prog(t, T0, T0 + 0.26)), fe = E.out(prog(t, T0 + 0.22, T0 + 0.32)), slide = E.inOut(prog(t, T0 + 0.32, T0 + 0.58)), sai = E.in(prog(t, T0 + 0.62, T1));
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#2A1C26"/>`;
    s += borra(`<rect x="-200" y="-200" width="2000" height="420" rx="60" fill="#EDE4D2"/><path d="M -200 120 L 2200 90 L 2200 330 L -200 360 Z" fill="#4B3A6B"/><rect x="-300" y="330" width="2600" height="150" fill="#6B4A33"/><rect x="-300" y="480" width="2600" height="900" fill="#3A2420"/><circle cx="1500" cy="160" r="300" fill="#FFB24A" opacity="0.35"/>`, 16, [200, -100, 1500, 900]);
    s += `<circle cx="1560" cy="200" r="800" fill="url(#jzGlow)" opacity="0.3"/>`;
    // a mão dele, pendurada, respirando devagar; o dedo se mexe quando o anel passa pela junta
    const SA = 2.1, ANG = 90 + Math.sin(t * 2.6) * 1.5 + Math.sin(prog(t, T0 + 0.4, T0 + 0.6) * PI) * 5, HA = [820, 150];
    s += maoPerto(HA[0], HA[1], SA, ANG, ACABE, 'aponta');
    // o anel: no meio do dedo, desliza até sair pela ponta
    const noDedo = roda(HA[0], HA[1], ANG, 98 * SA, -16 * SA), naPonta = roda(HA[0], HA[1], ANG, 182 * SA, -18 * SA);
    let ring = [lerp(noDedo[0], naPonta[0], slide), lerp(noDedo[1], naPonta[1], slide)];
    if (sai > 0) ring = [naPonta[0] + 620 * sai, naPonta[1] - 220 * sai];
    // a mão dela segura o anel pela borda direita (a pinça fica 40 px à direita do centro do anel)
    const SJ = 2.0, angJ = 186 - 12 * sai, pin = roda(0, 0, angJ, 133 * SJ, -8 * SJ);
    const wx = ring[0] + 44 - pin[0] + 760 * (1 - entra), wy = ring[1] - pin[1] + 120 * (1 - entra);
    s += maoPerto(wx, wy, SJ, angJ, JEZ, 'pinca', { fecha: fe });
    s += `<g transform="translate(${f1(ring[0])} ${f1(ring[1])}) rotate(${f1(ANG - 90 + 20 * sai)})"><ellipse cx="0" cy="0" rx="46" ry="16" fill="none" stroke="${OL}" stroke-width="24"/><ellipse cx="0" cy="0" rx="46" ry="16" fill="none" stroke="url(#jzGold)" stroke-width="12"/><rect x="-24" y="-6" width="48" height="34" rx="9" fill="url(#jzGold)" ${stk(5)}/><circle cx="0" cy="11" r="9" fill="#BB515E" ${stk(3)}/></g>`;
    s += brilho(ring[0] + 30, ring[1] - 30, 1.3, Math.sin(prog(t, T0 + 0.5, T0 + 0.9) * PI));
    s += luzEm(1500, 200, 1500, 0.5);
    return out(V(s, 900, 350, lerp(1.5, 1.58, prog(t, T0, T1))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 43. "o selo do rei": carimba as cartas, uma a uma
  const CARTAS = [[560, -5], [960, 2], [1360, -3]];
  const batidas = () => { const T0 = wt(43, 'seal') - 0.25; return [T0 + 0.17, T0 + 0.53, T0 + 0.89]; };
  function scCarimba(t) {
    const T0 = wt(43, 'seal') - 0.25, B = batidas(), SY = 480, SC = 0.85, CY = SY + (150 - 34) * SC;
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#5A3E2C"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M -500 ${i * 190 - 120} C 400 ${i * 190 - 160} 1400 ${i * 190 - 80} 2420 ${i * 190 - 130}" stroke="#4A3222" stroke-width="6" fill="none" opacity="0.6"/>`).join('');
    CARTAS.forEach(([x, r], i) => {
      s += `<ellipse cx="${x + 14}" cy="${SY + 20}" rx="190" ry="160" fill="#000" opacity="0.18"/>` + pergaminho(x, SY, SC, { rot: r });
      const bateu = t >= B[i], esp = bateu ? EZ.over(prog(t, B[i], B[i] + 0.2)) : 0;
      const [cx, cy] = roda(x, SY, r, 0, CY - SY);
      s += bateu ? seloCera(cx, cy, SC * lerp(0.5, 0.56, esp) * 1.0, { rot: r }) : ceraMole(cx, cy, SC * 0.44);
    });
    // a mão desce em cada carta, bate e sobe
    const HS = 0.78, alto = -230;
    const xs = kf(t, [[T0, CARTAS[0][0] - 120], [B[0] - 0.08, CARTAS[0][0], EZ.snap], [B[0] + 0.12, CARTAS[0][0]], [B[1] - 0.08, CARTAS[1][0], E.inOut], [B[1] + 0.12, CARTAS[1][0]], [B[2] - 0.08, CARTAS[2][0], E.inOut], [B[2] + 0.12, CARTAS[2][0]], [at(44), CARTAS[2][0] + 160, E.in]]);
    const desce = (b) => { const d = t - b; return d < -0.16 ? 0 : d < 0 ? E.in((d + 0.16) / 0.16) : d < 0.06 ? 1 : 1 - E.out(clamp((d - 0.06) / 0.16)); };
    const k = Math.max(...B.map(desce));
    const contato = CY - 210 * HS;
    s += `<ellipse cx="${f1(xs)}" cy="${f1(CY + 30)}" rx="${f1(140 - 60 * k)}" ry="${f1(40 - 16 * k)}" fill="#000" opacity="${r3(0.12 + 0.18 * k)}"/>`;
    s += maoAnel(xs, lerp(contato + alto, contato, k), lerp(8, 0, k), HS);
    s += `<circle cx="300" cy="100" r="900" fill="url(#jzGlow)" opacity="0.22"/>` + luzEm(500, 300, 1400, 0.5, '#120A06', 0.3);
    const tr = B.map((b) => tremor(t, b, 12, 0.3)).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    const xc = kf(t, [[T0, CARTAS[0][0] + 40], [B[0] + 0.1, CARTAS[0][0] + 60], [B[1], CARTAS[1][0], E.inOut], [B[2], CARTAS[2][0] - 40, E.inOut], [at(44), CARTAS[2][0] - 20, EZ.lin]]);
    return out(V(s, xc, 560, 1.12, tr[0], tr[1]), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 44 e 47. a carta aberta na mesa (o plano)
  // a carta fica em (960, 540), escala 1,9; a última linha em y ~677 (x 713 a 960); a cera em y ~760
  const CARTA = { x: 960, y: 540, s: 1.9, ultima: 677, x0: 713, x1: 960, cera: 760 };
  function cartaMesa(t, o = {}) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#4A3222"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M -500 ${i * 170 - 160} C 400 ${i * 170 - 200} 1400 ${i * 170 - 120} 2420 ${i * 170 - 170}" stroke="#3A2618" stroke-width="7" fill="none" opacity="0.6"/>`).join('');
    s += `<ellipse cx="990" cy="580" rx="560" ry="460" fill="#000" opacity="0.25"/>` + pergaminho(CARTA.x, CARTA.y, CARTA.s, { aberto: o.aberto ?? 1, selo: true });
    s += `<circle cx="260" cy="160" r="900" fill="url(#jzGlow)" opacity="${r3(0.3 * (o.luz ?? 1))}"/>` + luzEm(500, 300, 1300, 0.6 + 0.3 * (1 - (o.luz ?? 1)), '#120A06', 0.15);
    return s;
  }
  // a praça já desenhada, para a transição (o que está escrito vira a cena)
  function scCarta(t) {
    const T0 = at(44), T1 = seg(45) - 0.5;
    const abre = E.out(prog(t, T0, T0 + 0.45));
    const z = kf(t, [[T0, 1.05], [T0 + 0.9, 1.15, E.out], [T1, 5.2, E.in]]);
    const cy = kf(t, [[T0, 540], [T0 + 0.9, 530], [T1, 520, E.in]]);
    let s = V(cartaMesa(t, { aberto: lerp(0.35, 1, abre) }), 960, cy, z);
    const k = prog(t, T1 - 0.42, T1);
    if (k > 0) s += OP(E.inOut(k), `<g filter="url(#jzSepia)">${V(pracaCena(t, { entra: 0 }), 960, 520, lerp(1.25, 1.06, E.out(k)))}</g>` + `<rect width="${W}" height="${H}" fill="#EBDCB8" opacity="${r3(0.35 * (1 - k))}"/>`);
    return out(s, { vig: 1.2 });
  }

  // ---------------------------------------------------------------- a praça de Jezreel (1 Kings 21:12-13)
  const CASAS = [[-500, 300, 250], [-240, 250, 230], [0, 330, 260], [270, 230, 250], [530, 300, 230], [770, 210, 380], [1160, 290, 240], [1410, 230, 250], [1670, 320, 240], [1920, 250, 280], [2210, 310, 220]];
  function pracaFundo(t, o = {}) {
    let s = ceu(o.hora || 'dia', t, o);
    s += hills(430, 50, 0.003, 17, '#C8B48C', 0, -500, 2420);
    CASAS.forEach(([x, top, w], i) => {
      const wall = ['#EFE3D0', '#E6D2B4', '#F1E6D6'][i % 3], sh = shade(wall, 0.86), h = 660 - top, r = rng(i * 7 + 3);
      s += rect(x, top, w, h, wall, stk(6)) + rect(x + w * 0.68, top + 3, w * 0.32 - 3, h - 6, sh) + rect(x - 8, top - 20, w + 16, 24, shade(wall, 0.9), stk(5));
      if (i === 5) {
        // o prédio das autoridades, atrás do estrado: colunas e porta grande
        s += [x + 50, x + w - 90].map((cx) => rect(cx, top + 60, 40, h - 60, '#E2CBB0', stk(5))).join('') + `<path d="M ${x + 130} 660 L ${x + 130} 400 Q ${x + w / 2} 330 ${x + w - 130} 400 L ${x + w - 130} 660 Z" fill="#5A4636" ${stk(6)}/>` + bandeira(x + w / 2 - 48, top - 120, 70, t, '#8E2F45');
      } else {
        for (let k = 0; k < 2; k++) s += rect(x + 30 + k * w * 0.42, top + 50 + r() * 30, 34, 44, '#5A4636', `rx="8" ${stk(4)}`);
        if (i % 2 === 0) s += `<path d="M ${f1(x + w * 0.36)} 660 L ${f1(x + w * 0.36)} 590 Q ${f1(x + w * 0.36 + 28)} 560 ${f1(x + w * 0.36 + 56)} 590 L ${f1(x + w * 0.36 + 56)} 660 Z" fill="#5A4636" ${stk(5)}/>`;
        if (i % 3 === 1) s += `<path d="M ${x + 10} ${top + 140} L ${x + w - 10} ${top + 140} L ${x + w + 20} ${top + 200} L ${x - 20} ${top + 200} Z" fill="${['#8E2F45', '#56654A', '#B8643E'][i % 3]}" ${stk(5)}/>`;
      }
    });
    s += palmeira(150, 660, 0.9, t) + palmeira(1820, 660, 0.8, t + 1);
    s += rect(-500, 660, 2920, 820, '#D9C4A2') + `<line x1="-500" y1="660" x2="2420" y2="660" ${stk(6)}/>`;
    for (let i = -10; i <= 10; i++) s += `<line x1="${960 + i * 130}" y1="660" x2="${960 + i * 460}" y2="1480" stroke="#B9A27E" stroke-width="4" opacity="0.7"/>`;
    [700, 760, 840, 950, 1100, 1300].forEach((y) => { s += `<line x1="-500" y1="${y}" x2="2420" y2="${y}" stroke="#B9A27E" stroke-width="4" opacity="0.7"/>`; });
    s += passaros(t, 4, 60, 31);
    return s;
  }
  // o povo dos dois lados, olhando para o meio. o: entra (0 a 1: chegando dos lados), boca (i, t), lev (quanto ergue os
  // braços, 0 a 1, número ou (i, t) => número). O figP do comum.js desenha bracos: 0 com os braços para CIMA e 1 para
  // baixo (o contrário do comentário dele); aqui o valor vai invertido.
  const levP = (lev) => (i, tt) => 1 - (typeof lev === 'function' ? lev(i, tt) : lev || 0);
  function povo(t, o = {}) {
    const ent = o.entra ?? 1, dx = (1 - ent) * 760, pula = ent < 1 ? 10 : 0;
    const base = { y0: 700, y1: 880, fileiras: 3, n: 6, s0: 0.62, s1: 0.88, c: POVO, pula, boca: o.boca, bracos: levP(o.lev) };
    return multidao(t, { ...base, x0: -300 - dx, x1: 500 - dx, olhar: 1, seed: 41 }) + multidao(t, { ...base, x0: 1420 + dx, x1: 2220 + dx, olhar: -1, seed: 43 });
  }
  // o estrado de pedra e o assento alto de destaque (a convenção do episódio: quem senta fica de pé na frente do
  // assento, como no trono do salaoW). Nabote fica com os pés no alto do estrado, em y 625.
  const PL = { x0: 790, x1: 1130, top: 610, base: 780 };
  function estrado() {
    let s = `<path d="M ${PL.x0 + 24} ${PL.top} L ${PL.x1 - 24} ${PL.top} L ${PL.x1} ${PL.top + 30} L ${PL.x0} ${PL.top + 30} Z" fill="#E6D4B6" ${stk(6)}/>`;
    // encosto alto, assento largo e braços com pés até o estrado: uma cadeira de honra
    s += `<path d="M 858 560 L 858 210 Q 858 130 960 124 Q 1062 130 1062 210 L 1062 560 Z" fill="#8A6642" ${stk(7)}/><path d="M 884 552 L 884 226 Q 884 160 960 156 Q 1036 160 1036 226 L 1036 552 Z" fill="#6E7A4A" ${stk(5)}/>`;
    s += `<circle cx="960" cy="120" r="20" fill="url(#jzGold)" ${stk(4.5)}/>` + [0, 1, 2].map((r) => `<circle cx="960" cy="${250 + r * 100}" r="7" fill="#56654A"/>`).join('');
    s += `<rect x="806" y="528" width="308" height="30" rx="10" fill="#9A7650" ${stk(6)}/><rect x="820" y="556" width="30" height="70" fill="#6B4A33" ${stk(5)}/><rect x="1070" y="556" width="30" height="70" fill="#6B4A33" ${stk(5)}/>`;
    s += `<rect x="796" y="470" width="54" height="30" rx="12" fill="#8A6642" ${stk(5)}/><rect x="1070" y="470" width="54" height="30" rx="12" fill="#8A6642" ${stk(5)}/><rect x="808" y="496" width="26" height="40" fill="#6B4A33" ${stk(4.5)}/><rect x="1086" y="496" width="26" height="40" fill="#6B4A33" ${stk(4.5)}/>`;
    s += `<circle cx="823" cy="474" r="14" fill="url(#jzGold)" ${stk(4)}/><circle cx="1097" cy="474" r="14" fill="url(#jzGold)" ${stk(4)}/>`;
    return s;
  }
  const estradoFrente = () => `<rect x="${PL.x0}" y="${PL.top + 30}" width="${PL.x1 - PL.x0}" height="${PL.base - PL.top - 84}" fill="#CDB38E" ${stk(6)}/><rect x="${PL.x0 - 34}" y="${PL.base - 54}" width="${PL.x1 - PL.x0 + 68}" height="54" fill="#D7C2A4" ${stk(6)}/>`;
  const NS = { x: 960, y: 625, s: 0.85 };
  const nabSentado = (t, o = {}) => fig({ x: NS.x + (o.dx || 0), y: NS.y + (o.dy || 0), s: NS.s, c: NABOTE, t, bob: resp(t, 1, 1.5), ...o,
    armL: o.armL || { to: [-150, -176] }, armR: o.armR || { to: [150, -176] } });
  // as autoridades em pé, dos dois lados do estrado
  function anciaos(t, o = {}) {
    const a0 = fig({ x: o.x0 ?? 610, y: 780, s: 0.88, c: ANCIAO(0), t, bob: resp(t, 2, 1.5), face: { look: [0.7, -0.2], blink: piscar(t, 1.4), brow: [[0.3, 0], [0.3, 0]], ...(o.f0 || {}) }, ...(o.a0 || {}) });
    const a1 = fig({ x: 1310, y: 780, s: 0.88, c: ANCIAO(1), t, bob: resp(t, 3, 1.5), face: { look: [-0.7, -0.2], blink: piscar(t, 2.2), brow: [[0.3, 0], [0.3, 0]], ...(o.f1 || {}) }, ...(o.a1 || {}) });
    return { a0: a0.tudo, a1: a1.tudo };
  }
  // o banco da frente, onde os dois homens sentam (sentados: pés em y 1050; em pé: 900)
  const bancoFrente = () => rect(560, 872, 800, 34, '#8A6642', stk(6)) + rect(580, 906, 760, 700, '#7A563C', stk(7)) + `<path d="M 580 950 L 1340 950" stroke="#5A3E2A" stroke-width="6"/>`;
  const VAD = [700, 1220], VS = 0.92;
  const vadio = (i, t, o = {}) => fig({ x: VAD[i] + (o.dx || 0), y: lerp(1050, 900, o.ergue || 0), s: VS, c: VADIO(i), t, noShadow: true, bob: resp(t, i * 2, 1.5), ...o });
  // alvo da mão (coordenadas do boneco) para apontar de braço esticado na direção de (tx, ty)
  const apontaPara = (fx, fy, s, sd, tx, ty, len = 186) => { const sx = fx + sd * 84 * s, sy = fy - 292 * s, dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); return [sd * 84 + (dx / d) * len, -292 + (dy / d) * len]; };
  // a cena inteira da praça (para a transição da carta)
  function pracaCena(t, o = {}) {
    const an = anciaos(t);
    return pracaFundo(t) + povo(t, { entra: o.entra ?? 1 }) + estrado() + an.a1 + an.a0 + estradoFrente();
  }

  // ---------------------------------------------------------------- 45. "Reunir o povo": a praça enche
  function scReune(t) {
    const T0 = seg(45) - 0.5, T1 = wt(45, 'and') - 0.1;
    const ent = E.out(prog(t, T0, T1 + 0.2));
    const an = anciaos(t, { f0: { look: [-1, 0.1] }, f1: { look: [1, 0.1] } });
    let s = pracaFundo(t) + povo(t, { entra: ent }) + estrado() + an.a1 + an.a0 + estradoFrente();
    s = V(s, 960, 470, lerp(1.06, 1.1, prog(t, T0, T1)));
    const k = 1 - E.inOut(prog(t, T0, T0 + 0.45));
    if (k > 0) s += OP(k, `<g filter="url(#jzSepia)">${s}</g>`);
    return out(s, { vig: 0.9 });
  }
  // ---------------------------------------------------------------- 45. "e pôr Nabote sentado num lugar de destaque"
  function scSentam(t) {
    const T0 = wt(45, 'and') - 0.1, tS = wt(45, 'seat'), tD = wt(45, 'honor');
    const anda = prog(t, T0, tS - 0.3), sobe = prog(t, tS - 0.3, tS + 0.1), senta = prog(t, tS + 0.1, tS + 0.35);
    const susto = { look: [kf(t, [[T0, 0.8], [tS - 0.4, 0.8], [tS - 0.3, -0.6, EZ.snap], [tS + 0.4, -0.6], [tS + 0.5, 0.7, EZ.snap], [tD, 0.7], [tD + 0.1, -0.5, EZ.snap]]), 0.15], wide: 0.5, curve: -0.35, mouth: t > tS && t < tS + 0.6 ? 'o' : null, brow: [[-0.5, 0.7], [-0.5, 0.7]], blink: piscar(t, 0.5) };
    let nab;
    if (sobe <= 0) {
      const x = lerp(380, 700, E.out(anda));
      nab = fig({ x, y: 790, s: NS.s, c: NABOTE, t, walk: anda < 1 ? t * 9 : null, face: susto, armL: { to: [-150, -170] } }).tudo;
    } else {
      // sobe no estrado num pulinho e se acomoda no assento (afunda um pouco)
      const u = E.inOut(sobe), x = lerp(700, NS.x, u), y = lerp(790, NS.y, u) - Math.sin(u * PI) * 90;
      const afunda = Math.sin(senta * PI) * (1 - senta * 0.4);
      nab = nabSentado(t, { dx: x - NS.x, dy: y - NS.y, noShadow: sobe < 1, face: susto, squash: 0.07 * afunda, hy: 10 * afunda,
        armL: { to: [lerp(-150, -150, senta), lerp(-170, -176, senta)] }, armR: { to: [lerp(108, 150, senta), lerp(-128, -176, senta)] } }).tudo;
    }
    // a autoridade da esquerda vem trazendo Nabote; a da direita mostra o lugar
    const x0 = lerp(230, 560, E.out(anda)) + 50 * E.inOut(prog(t, tS - 0.4, tS));
    const mostra = EZ.over(prog(t, tS - 0.7, tS - 0.45));
    const an = anciaos(t, { x0, a0: { walk: anda > 0 && anda < 1 ? t * 9 + 1 : null, armR: sobe <= 0 ? { to: [170, -180], hand: 'open', front: true } : null }, f0: { look: [0.9, -0.2] },
      a1: { armL: { to: [lerp(-108, -230, mostra), lerp(-128, -270, mostra)], hand: 'open' } }, f1: { look: [-1, -0.2] } });
    const s = pracaFundo(t) + povo(t, { boca: (i, tt) => (Math.sin(tt * 9 + i * 1.7) > 0.4 ? 0.35 : 0) }) + estrado() + an.a1 + an.a0 + nab + estradoFrente();
    return out(V(s, 900, 470, lerp(1.08, 1.16, prog(t, T0, at(46)))), { vig: 0.9 });
  }
  // ---------------------------------------------------------------- 46. "Na frente dele, dois homens sem caráter": sentam, trocam um olhar e uma moeda
  function scVadios(t) {
    const T0 = at(46), tH = wt(46, 'scoundrels'), tC = wt(46, 'scoundrels');
    const chega = (i) => E.out(prog(t, T0 + i * 0.15, T0 + 0.55 + i * 0.15)), senta = (i) => EZ.over(prog(t, T0 + 0.45 + i * 0.15, T0 + 0.7 + i * 0.15));
    const olhar = E.inOut(prog(t, tH - 0.1, tH + 0.15)), passa = prog(t, tC - 0.35, tC + 0.05), guarda = E.inOut(prog(t, tC + 0.15, tC + 0.5));
    const sorri = E.out(prog(t, tH, tH + 0.3));
    const nab = nabSentado(t, { face: { look: [kf(t, [[T0, 0], [T0 + 0.6, -0.5], [T0 + 1.2, 0.5], [tH, 0.2]]), 0.9], curve: -0.2, brow: [[-0.4, 0.5], [-0.4, 0.5]], blink: piscar(t, 0.8) } }).tudo;
    const an = anciaos(t, { f0: { look: [0.5, 0.9] }, f1: { look: [-0.5, 0.9] } });
    const estica = (a, b) => E.inOut(prog(t, a, b));
    const v0 = vadio(0, t, { dx: -420 * (1 - chega(0)), ergue: 0.2 * (1 - senta(0)), walk: chega(0) < 1 ? t * 9 : null,
      face: { look: [lerp(0.2, 1, olhar), lerp(-0.3, 0.1, olhar)], lid: 0.4, smirk: sorri, curve: 0.2 * sorri, brow: [[0.5, 0], [-0.2, 0.4 * sorri]], blink: piscar(t, 1.9) },
      armR: { to: [lerp(110, 210, estica(tC - 0.5, tC - 0.25)) - 110 * guarda, lerp(-128, -290, estica(tC - 0.5, tC - 0.25)) + 120 * guarda], hand: passa > 0.9 ? 'fist' : 'open', front: true }, armL: { to: [-110, -150] } });
    const v1 = vadio(1, t, { dx: 420 * (1 - chega(1)), ergue: 0.2 * (1 - senta(1)), walk: chega(1) < 1 ? t * 9 + 2 : null,
      face: { look: [lerp(-0.2, -1, olhar), lerp(-0.3, 0.1, olhar)], lid: 0.45, smirk: sorri, curve: 0.25 * sorri, brow: [[-0.2, 0.4 * sorri], [0.5, 0]], blink: piscar(t, 3.1) },
      armL: { to: [lerp(-110, -230, estica(tC - 0.6, tC - 0.35)) + 120 * guarda, lerp(-128, -300, estica(tC - 0.6, tC - 0.35)) + 150 * guarda], hand: passa < 0.1 ? 'fist' : 'open', front: true }, armR: { to: [110, -150] } });
    // a moeda passa da mão de um para a do outro, rente ao banco
    // a moeda passa da mão de um para a do outro, na altura do peito
    const pA = [VAD[1] - 230 * VS, 1050 - 318 * VS], pB = [VAD[0] + 210 * VS, 1050 - 308 * VS];
    const mx = lerp(pA[0], pB[0], E.inOut(passa)), my = lerp(pA[1], pB[1], passa) - Math.sin(passa * PI) * 60;
    const gl = Math.sin(prog(t, tC - 0.45, tC + 0.1) * PI);
    const coin = passa > 0 && passa < 1 ? moeda(mx, my, 1.7, gl) : passa <= 0 && t > tC - 0.55 ? moeda(pA[0], pA[1], 1.7, gl) : '';
    const s = pracaFundo(t) + povo(t, { boca: (i, tt) => (Math.sin(tt * 7 + i * 1.3) > 0.6 ? 0.3 : 0) }) + estrado() + an.a1 + an.a0 + nab + estradoFrente() + v0.tudo + v1.tudo + bancoFrente() + coin;
    return out(V(s, 960, 545, lerp(1.25, 1.3, prog(t, T0, wt(46, 'to')))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 46. "pra testemunhar que ele tinha": levantam e apontam
  function scAcusam(t) {
    const T0 = wt(46, 'to') - 0.15, tT = wt(46, 'testify');
    const ergue = (i) => EZ.over(prog(t, T0 + 0.05 + i * 0.08, T0 + 0.3 + i * 0.08)), aponta = (i) => EZ.over(prog(t, tT - 0.1 + i * 0.08, tT + 0.12 + i * 0.08));
    const jab = Math.sin(t * 14) * 8;
    const recua = E.out(prog(t, tT, tT + 0.3));
    const nab = nabSentado(t, { hy: -8 * recua, tilt: lerp(0, 4, recua) + Math.sin(t * 30) * recua, face: { look: [kf(t, [[T0, 0], [tT, -0.6, EZ.snap], [tT + 0.5, -0.6], [tT + 0.6, 0.6, EZ.snap]]), 0.8], wide: 0.9 * recua, mouth: recua > 0.3 ? 'o' : null, open: 0.4, curve: -0.6, brow: [[-0.8, 1], [-0.8, 1]], sweat: recua > 0.5 },
      armL: { to: [lerp(-112, -180, recua), lerp(-146, -330, recua)], hand: 'open' }, armR: { to: [lerp(112, 180, recua), lerp(-146, -330, recua)], hand: 'open' } }).tudo;
    const an = anciaos(t, { f0: { look: [0.6, -0.2], wide: 0.4 * recua }, f1: { look: [-0.6, -0.2], wide: 0.4 * recua } });
    const cara = (i) => ({ look: [i ? -0.8 : 0.8, -0.8], brow: [[1.1, 0], [1.1, 0]], mouth: null, open: 0.55 * aponta(i) + 0.05 * Math.sin(t * 20 + i), curve: -0.5, mw: 32, blink: 0 });
    const vx = (i) => VAD[i] + (i ? 60 : -60) * ergue(i), vy = (i) => lerp(1050, 900, ergue(i));
    const alvo0 = apontaPara(vx(0), vy(0), VS, 1, 930, 440), alvo1 = apontaPara(vx(1), vy(1), VS, -1, 990, 440);
    const v0 = vadio(0, t, { dx: vx(0) - VAD[0], ergue: ergue(0), lean: -3, tilt: 5 * aponta(0), face: cara(0), armR: { to: [lerp(110, alvo0[0], aponta(0)) + jab * 0.5, lerp(-150, alvo0[1], aponta(0)) + jab], hand: aponta(0) > 0.3 ? 'point' : 'fist', front: true, l1: 104, l2: 100 }, armL: { to: [-130, -200], hand: 'fist' } });
    const v1 = vadio(1, t, { dx: vx(1) - VAD[1], ergue: ergue(1), lean: 3, tilt: -5 * aponta(1), face: cara(1), armL: { to: [lerp(-110, alvo1[0], aponta(1)) - jab * 0.5, lerp(-150, alvo1[1], aponta(1)) - jab], hand: aponta(1) > 0.3 ? 'point' : 'fist', front: true, l1: 104, l2: 100 }, armR: { to: [130, -200], hand: 'fist' } });
    const s = pracaFundo(t) + povo(t, { boca: (i, tt) => (tt > tT ? 0.5 + 0.3 * Math.sin(tt * 11 + i) : 0), lev: (i, tt) => (tt > tT + 0.1 && i % 2 ? 0.35 + 0.2 * Math.sin(tt * 6 + i) : 0) }) + estrado() + an.a1 + an.a0 + nab + estradoFrente() + v0.tudo + v1.tudo + bancoFrente();
    const [tx, ty] = tremor(t, tT - 0.05, 8, 0.3);
    return out(V(s, 960, 500, lerp(1.18, 1.25, prog(t, T0, wt(46, 'cursed'))), tx, ty), { vig: 1 });
  }
  // ---------------------------------------------------------------- 46 e 48. Nabote de perto, acusado (dedos apontando de todos os lados)
  function scNabPerto(t, modo) {
    const nega = modo === 'nega';
    const T0 = nega ? wt(46, 'cursed') - 0.15 : wt(48, 'man') - 0.1, T1 = nega ? at(47) : at(49), u = prog(t, T0, T1);
    const sacode = nega ? Math.sin((t - T0) * 15) * (t > T0 + 0.35 && t < T1 - 0.3 ? 1 : 0) : Math.sin((t - T0) * 6) * (t > T0 + 0.5 && t < T0 + 1.6 ? 0.6 : 0);
    const nab = nabSentado(t, { hx: sacode * 12, tilt: sacode * 6 + (nega ? 0 : 4), hy: nega ? 0 : 8,
      face: nega ? { look: [sacode * 0.4, 0.3], wide: 0.85, curve: -0.7, mw: 22, brow: [[-0.8, 1], [-0.8, 1]], sweat: true, blink: 0 } : { look: [-0.2, 0.9], lid: 0.45, curve: -0.6, mw: 20, brow: [[-0.7, 0.6], [-0.7, 0.6]], blink: piscar(t, 0.3) },
      armR: { to: [-6, -250], hand: 'open', front: true }, armL: nega ? { to: [-190, -320 + Math.sin(t * 15) * 6], hand: 'open' } : { to: [-112, -146] } }).tudo;
    let s = borra(pracaFundo(t) + povo(t, { boca: (i, tt) => 0.4 + 0.3 * Math.sin(tt * 10 + i), lev: (i) => (i % 2 ? 0.3 : 0) }), 7, [420, 0, 1080, 660]) + estrado() + nab + estradoFrente();
    // os braços que apontam, entrando pelas bordas: [ombro x, ombro y, personagem, lado, atraso, alvo x, alvo y]
    const dedos = nega ? [[560, 700, VADIO(0), 1, 0, 820, 420], [1360, 700, VADIO(1), -1, 0.1, 1100, 420]]
      : [[560, 700, POVO(1), 1, 0, 830, 440], [1360, 700, POVO(2), -1, 0.15, 1090, 440], [430, 300, POVO(3), 1, 0.3, 800, 260], [1490, 330, POVO(0), -1, 0.45, 1120, 290]];
    dedos.forEach(([x, y, c, sd, d, ax, ay]) => {
      const e = EZ.over(prog(t, T0 + d, T0 + d + 0.25)), j = Math.sin(t * 13 + x) * 6, k = 1.05;
      const ox = x - sd * 260 * (1 - e), oy = y + 160 * (1 - e);
      s += G(ox, oy, k, arm([0, 0], [(ax - ox) / k + j, (ay - oy) / k], c, { hand: 'point', l1: 124, l2: 120 }));
    });
    return out(V(s, 960, 330, lerp(2.0, nega ? 2.12 : 2.1, u)), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 47. "E a última linha:": o dedo dela corre a última linha
  function scLinha(t) {
    const T0 = at(47), T1 = wt(47, 'stone') - 0.15, tL = wt(47, 'take');
    const desce = E.inOut(prog(t, T0, tL - 0.1));
    const corre = E.inOut(prog(t, tL - 0.05, T1 - 0.1)), entra = E.out(prog(t, tL - 0.45, tL - 0.05));
    let s = cartaMesa(t);
    // a linha lida fica mais escura, por onde o dedo passa
    const lx = lerp(CARTA.x0, 870, corre);
    if (corre > 0) s += `<path d="M ${CARTA.x0} ${CARTA.ultima} L ${f1(lx)} ${CARTA.ultima}" stroke="#3A2A1A" stroke-width="12" stroke-linecap="round" opacity="0.55"/>`;
    const ang = -42, SM = 0.8, tip = roda(0, 0, ang, 152 * SM, -18 * SM);
    s += maoPerto(lx - tip[0] - 320 * (1 - entra), CARTA.ultima + 10 - tip[1] + 320 * (1 - entra), SM, ang, JEZ, 'aponta');
    return out(V(s, kf(t, [[T0, 960], [tL, 840, E.inOut], [T1, 850]]), lerp(520, CARTA.ultima + 10, desce), lerp(1.5, 2.3, desce) + 0.06 * corre), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 47. "e apedrejem-no até a morte.": a cera do selo; batida grave
  function scCera(t) {
    const T0 = wt(47, 'stone') - 0.15, tM = wt(47, 'death');
    const bate = t > tM, cai = E.out(prog(t, tM, tM + 0.35));
    let s = cartaMesa(t, { luz: 1 - 0.55 * cai + 0.1 * Math.sin(t * 23) * (1 - cai) });
    s += `<circle cx="${CARTA.x}" cy="${CARTA.cera}" r="${f1(160 + 60 * cai)}" fill="#C02A2A" opacity="${r3(0.18 + 0.25 * Math.sin(prog(t, tM, tM + 0.8) * PI))}" filter="url(#jzBlur16)"/>`;
    const [tx, ty] = tremor(t, tM, 22, 0.55);
    const z = kf(t, [[T0, 3.0], [tM, 3.35, EZ.lin], [tM + 0.12, 3.7, E.out], [at(48), 3.78, EZ.lin]]);
    return out(V(s, CARTA.x, CARTA.cera - 6, z, tx, ty) + veu(0.25 * cai, '#1A0608'), { vig: 1.4 + 0.4 * cai });
  }
  // ---------------------------------------------------------------- 48. Jezabel, metade na luz e metade na sombra; atrás, as tochas da primeira cena
  function tochasMemoria(t, t0) {
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#22182A"/>` + [[-300, 300, 280], [40, 220, 240], [330, 330, 260], [640, 260, 300], [1000, 300, 240], [1290, 210, 260], [1600, 290, 260], [1900, 240, 300]].map(([x, top, w]) => rect(x, top, w, 900 - top, '#3A2C3C', stk(5)) + rect(x + 40, top + 60, 34, 46, '#FFC870', 'rx="6"')).join('');
    s += rect(-500, 900, 2920, 600, '#2E2430');
    const corre = (t - t0) * 210;   // os dois profetas fogem na frente; os soldados vêm atrás, entrando pela esquerda
    let fogo = '';
    [[0, PROFETA(0), 1], [130, PROFETA(1), 1], [520, SOLDADO(0), 0], [680, SOLDADO(1), 0], [860, SOLDADO(2), 0]].forEach(([d, c, prof]) => {
      const x = 560 + corre - d, toc = (xx, yy) => `<line x1="${f1(xx)}" y1="${f1(yy + 60)}" x2="${f1(xx)}" y2="${f1(yy - 100)}" ${stk(16)}/><line x1="${f1(xx)}" y1="${f1(yy + 60)}" x2="${f1(xx)}" y2="${f1(yy - 100)}" stroke="#8A5A33" stroke-width="8"/><path d="M ${f1(xx)} ${f1(yy - 96)} C ${f1(xx - 30)} ${f1(yy - 140)} ${f1(xx - 4)} ${f1(yy - 176)} ${f1(xx)} ${f1(yy - 210)} C ${f1(xx + 26)} ${f1(yy - 170)} ${f1(xx + 30)} ${f1(yy - 136)} ${f1(xx)} ${f1(yy - 96)} Z" fill="#FFB43C" ${stk(5)}/>`;
      // o fogo das tochas fica fora do sépia (é a única cor da memória)
      if (!prof) { const fx = x + 148, fy = 470 + Math.sin(t * 14 + d) * 4, fl = 1 + Math.sin(t * 17 + d) * 0.1; fogo += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1(150 * fl)}" fill="url(#jzGlow)" opacity="0.75"/><path d="M ${f1(fx)} ${f1(fy + 46)} C ${f1(fx - 30)} ${f1(fy + 6)} ${f1(fx - 6)} ${f1(fy - 30 * fl)} ${f1(fx + 2)} ${f1(fy - 62 * fl)} C ${f1(fx + 26)} ${f1(fy - 22)} ${f1(fx + 30)} ${f1(fy + 12)} ${f1(fx)} ${f1(fy + 46)} Z" fill="#FF9A2E" opacity="0.85"/><path d="M ${f1(fx)} ${f1(fy + 34)} C ${f1(fx - 12)} ${f1(fy + 14)} ${f1(fx)} ${f1(fy - 6)} ${f1(fx + 2)} ${f1(fy - 24)} C ${f1(fx + 12)} ${f1(fy - 4)} ${f1(fx + 12)} ${f1(fy + 16)} ${f1(fx)} ${f1(fy + 34)} Z" fill="#FFF0B3" opacity="0.9"/>`; }
      s += fig({ x, y: 900, s: 0.8, c, t, walk: t * 14 + d, lean: 6, face: { look: prof ? [-0.8, 0] : [1, 0], wide: prof ? 0.8 : 0, brow: prof ? [[-0.6, 0.8], [-0.6, 0.8]] : [[1, 0], [1, 0]] }, armR: prof ? null : { to: [150, -360], hand: 'fist', prop: toc, front: true } }).tudo;
    });
    return { s, fogo };
  }
  function scMetade(t) {
    const T0 = at(48), T1 = wt(48, 'man') - 0.1, tM = wt(48, 'had');
    const vira = E.inOut(prog(t, tM - 0.1, tM + 0.35));
    const id = 'b4m' + (UID++);
    const mem = tochasMemoria(t, T0);
    let s = `<g filter="url(#jzSepia)" opacity="0.9">${borra(mem.s, 3, [0, -80, 2000, 1200])}</g>${borra(mem.fogo, 3, [0, -80, 2000, 1200])}`;
    s += `<rect ${BIG} fill="#1A0E14" opacity="0.12"/>`;
    const jz = fig({ x: 1110, y: 1360, s: 2.0, c: JEZ, crown: true, t, noShadow: true, bob: resp(t, 0, 2), tilt: lerp(-4, 2, vira), hx: 0,
      face: { look: [lerp(0.8, 0, vira), lerp(0.1, 0.05, vira)], lid: lerp(0.45, 0.3, vira), smirk: 0.2 * vira, curve: lerp(-0.15, 0.05, vira), mw: 24, brow: [[0.45, 0], [0.45, 0.1 * vira]], blink: vira > 0.05 && vira < 0.95 ? 0 : piscar(t, 1.6), glint: 0.3 + 0.3 * Math.sin(t * 2) } });
    s += `<circle cx="500" cy="420" r="700" fill="url(#jzGlow)" opacity="0.25"/>` + jz.tudo;
    // a luz quente vem da esquerda; a metade direita do rosto fica na sombra
    s += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="1080" y1="0" x2="1190" y2="0"><stop offset="0" stop-color="#0A0610" stop-opacity="0"/><stop offset="1" stop-color="#0A0610" stop-opacity="0.72"/></linearGradient><rect ${BIG} fill="url(#${id})"/>`;
    return out(V(s, 1000, 500, lerp(1.0, 1.08, prog(t, T0, T1))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 49. "E as autoridades da cidade": leem a carta e assentem
  function scLeem(t) {
    const T0 = at(49), T1 = wt(49, 'did') - 0.1, tC = wt(49, 'city');
    const abre = E.out(prog(t, T0, T0 + 0.35)), troca = E.inOut(prog(t, tC - 0.15, tC + 0.1));
    const assente = t > tC + 0.05 ? Math.sin(prog(t, tC + 0.05, T1 + 0.1) * PI * 2) * 10 : 0;
    let s = borra(pracaFundo(t) + povo(t), 7, [200, 100, 1520, 900]);
    const meio = fig({ x: 960, y: 900, s: 0.98, c: ANCIAO(2), t, bob: resp(t), hy: 10 + assente, tilt: 3,
      face: { look: [lerp(0, 0.6, troca), lerp(0.9, 0, troca)], lid: 0.3 * (1 - troca), brow: [[0.2, 0.3 * troca], [0.2, 0.3 * troca]], blink: piscar(t, 0.4) },
      armL: { to: [-128, -214], hand: 'fist' }, armR: { to: [128, -214], hand: 'fist' } });
    const lado = (i, x, sd) => fig({ x, y: 910, s: 0.95, c: ANCIAO(i), t, bob: resp(t, i), lean: sd * 7 * (1 - troca), hy: 6 + assente * 0.8, tilt: sd * 8 * (1 - troca),
      face: { look: [lerp(sd * 0.8, sd * 0.3, troca), lerp(0.7, 0.05, troca)], brow: [[0.3, 0], [0.3, 0]], blink: piscar(t, i + 0.7) } }).tudo;
    s += lado(0, 660, 1) + lado(1, 1260, -1) + meio.tras + meio.bracoL + meio.bracoR + meio.corpo + meio.ombros + meio.cabeca;
    const by = 900 + resp(t) - 214 * 0.98, punho = (x) => `<circle cx="${f1(x)}" cy="${f1(by)}" r="23" fill="${ANCIAO(2).skin}" ${stk(5.5)}/><path d="M ${f1(x - 10)} ${f1(by - 8)} l 0 16 M ${f1(x)} ${f1(by - 10)} l 0 18 M ${f1(x + 10)} ${f1(by - 8)} l 0 16" stroke="${OL}" stroke-width="3.5" opacity="0.5"/>`;
    s += pergaminho(960, 900 - 214, 0.62, { aberto: lerp(0.3, 1, abre), selo: true }) + punho(960 - 128 * 0.98) + punho(960 + 128 * 0.98);
    return out(V(s, 960, 540, lerp(1.32, 1.38, prog(t, T0, T1))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 49. "fizeram exatamente o que estava escrito": levam Nabote para fora do portão
  function scPortao(t) {
    const T0 = wt(49, 'did') - 0.1, T1 = fim(49) + 0.15, u = prog(t, T0, T1);
    const PX = 520, PW = 400, PT = 330, CH = 790;
    const arcoP = `M ${PX - PW / 2} ${CH} L ${PX - PW / 2} ${PT + PW / 2} A ${PW / 2} ${PW / 2} 0 0 1 ${PX + PW / 2} ${PT + PW / 2} L ${PX + PW / 2} ${CH} Z`;
    const id = 'b4p' + (UID++);
    // lá fora, pelo vão do portão: o fim da tarde e um morro de pedra
    const fora = ceu('sangue', t, { solX: 560, solY: 600 }) + hills(700, 50, 0.006, 51, '#7A3B33', 0, -500, 2420) + hills(760, 30, 0.009, 53, '#5F2E29', 0, -500, 2420);
    let s = muro(-500, 120, 2420, CH, MURO, 57, 82) + `<path d="M -500 120 L 2420 120" ${stk(7)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => rect(-480 + i * 190, 64, 100, 60, MURO.base, stk(6))).join('');
    s = ceu('tarde', t) + s;
    s += `<path d="M ${PX - PW / 2 - 50} ${CH} L ${PX - PW / 2 - 50} ${PT + PW / 2} A ${PW / 2 + 50} ${PW / 2 + 50} 0 0 1 ${PX + PW / 2 + 50} ${PT + PW / 2} L ${PX + PW / 2 + 50} ${CH} Z" fill="${shade(MURO.base, 0.86)}" ${stk(8)}/>`;
    s += `<clipPath id="${id}"><path d="${arcoP}"/></clipPath><g clip-path="url(#${id})">${fora}</g><path d="${arcoP}" fill="none" ${stk(8)}/>`;
    s += rect(-500, CH, 2920, 700, '#D9C4A2') + `<line x1="-500" y1="${CH}" x2="2420" y2="${CH}" ${stk(7)}/>` + [840, 920, 1040, 1220].map((y) => `<line x1="-500" y1="${y}" x2="2420" y2="${y}" stroke="#B9A27E" stroke-width="4" opacity="0.7"/>`).join('');
    // o povo que vem atrás, e as autoridades olhando
    const xn = lerp(1380, 700, E.inOut(u)), passo = t * 8;
    s += multidao(t, { x0: xn + 260, x1: xn + 1100, y0: 820, y1: 880, fileiras: 2, n: 6, s0: 0.7, s1: 0.82, c: POVO, olhar: -1, pula: 8, seed: 61, bracos: levP((i, tt) => (i % 3 === 0 ? 0.45 + 0.25 * Math.sin(tt * 5 + i) : 0)) });
    s += fig({ x: 1760, y: 850, s: 0.85, c: ANCIAO(0), t, face: { look: [-1, 0.1], brow: [[0.4, 0], [0.4, 0]], blink: piscar(t, 2) } }).tudo + fig({ x: 1900, y: 860, s: 0.85, c: ANCIAO(1), t, face: { look: [-1, 0.1], blink: piscar(t, 1) } }).tudo;
    // Nabote, levado pelos braços, olha para trás; os dois homens ficam um pouco atrás dele
    const NY = 875, HY = 860, HS = 0.86, NSc = 0.9;
    const braco = (sd) => [xn + sd * 120 * NSc, NY - 250 * NSc];   // o braço de Nabote, onde eles seguram
    const h0 = fig({ x: xn - 175, y: HY, s: HS, c: POVO(2), t, walk: passo + 1, face: { look: [-1, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, 0.5) }, armR: { to: [(braco(-1)[0] - (xn - 175)) / HS, (braco(-1)[1] - HY) / HS], hand: 'fist', front: true } });
    const h1 = fig({ x: xn + 175, y: HY, s: HS, c: POVO(4), t, walk: passo + 2.5, face: { look: [-1, 0], brow: [[0.6, 0], [0.6, 0]], blink: piscar(t, 1.5) }, armL: { to: [(braco(1)[0] - (xn + 175)) / HS, (braco(1)[1] - HY) / HS], hand: 'fist', front: true } });
    const nab = fig({ x: xn, y: NY, s: NSc, c: NABOTE, t, walk: passo, lean: -4, face: { look: [0.95, -0.1], wide: 0.7, curve: -0.6, brow: [[-0.8, 0.9], [-0.8, 0.9]], sweat: true, blink: 0 }, armL: { to: [-130, -170] }, armR: { to: [130, -170] } });
    const sem = (L, k) => L.sombra + L.tras + L.pes + L.corpo + (k === 'R' ? L.bracoL : L.bracoR) + L.ombros + L.cabeca;
    s += sem(h0, 'R') + sem(h1, 'L') + nab.tudo + h0.bracoR + h1.bracoL;
    return out(V(s, lerp(1150, 860, E.inOut(u)), 560, lerp(1.06, 1.12, u)), { vig: 1 });
  }
  // ---------------------------------------------------------------- 49 (pausa). Fora da cidade: silhuetas erguem os braços contra o céu; corta antes
  function scPedras(t) {
    const T0 = fim(49) + 0.15, T1 = at(50);
    let s = ceu('sangue', t, { solX: 1200, solY: 640 }) + hills(760, 60, 0.004, 71, '#5F2E29', 0, -500, 2420);
    s += rect(-500, 380, 880, 460, '#2A1820') + [0, 1, 2, 3, 4].map((i) => rect(-480 + i * 170, 330, 96, 56, '#2A1820')).join('');
    const P = [[560, 1.05, 0.05], [720, 1.2, 0], [880, 1.1, 0.12], [1040, 1.28, 0.03], [1200, 1.12, 0.09], [1360, 1.22, 0.15], [1520, 1.06, 0.06]];
    P.forEach(([x, sc, d], i) => {
      const sobe = E.inOut(prog(t, T0 + 0.1 + d, T0 + 0.6 + d)), b = 1 - sobe, a = ((20 + b * 130) * PI) / 180;
      s += figP(x, 930, sc, POVO(i), t, { bracos: b, sil: '#1E1014' });
      [-1, 1].forEach((sd) => { if (sobe > 0.5 && (sd > 0 || i % 2)) { const ex = x + sc * (sd * 54 + sd * Math.sin(a) * 70), ey = 930 + sc * (-178 - Math.cos(a) * 70); s += `<ellipse cx="${f1(ex)}" cy="${f1(ey - 16 * sc)}" rx="${f1(17 * sc)}" ry="${f1(14 * sc)}" fill="#1E1014"/>`; } });
    });
    s += `<path d="M -500 1480 L -500 860 Q 300 800 960 830 Q 1600 860 2420 810 L 2420 1480 Z" fill="#1E1014"/>`;
    return out(V(s, 1000, 520, lerp(1.0, 1.05, prog(t, T0, T1))), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- a vinha (cópia da vinhaW do comum.js com as fileiras da frente separadas)
  // o: hora, seca, vento (multiplica o balanço), tempestade (0 a 1), cachos [[x, y], ...] (cachos extras na fileira 790)
  // Devolve { fundo, frente }: quem anda no caminho (y ~880) fica entre os dois.
  function ceuEscuro(t, k) {
    let s = `<rect x="-600" y="-500" width="3120" height="1100" fill="#2E3246" opacity="${r3(0.6 * k)}"/>`;
    [[-300, 40, 2.2], [300, 130, 2.6], [900, 30, 2.8], [1500, 120, 2.4], [2100, 40, 2.6]].forEach(([x, y, sc], i) => { s += OP(Math.min(1, k * 1.4), cloud((((x + t * (16 + i * 5)) % 2900) + 2900) % 2900 - 500, y, sc, '#555A6E', '#40445A')); });
    return s;
  }
  function vinha4(t, o = {}) {
    const hora = o.hora || 'dia', seca = o.seca || 0, vt = o.vento ?? 1;
    const folha = seca > 0.5 ? '#9A8A5A' : '#6E8A4A', folhaDk = shade(folha, 0.82), uva = '#6B4A7A';
    const terra = hora === 'sangue' ? '#9A5A44' : '#D9BE90', terraDk = shade(terra, 0.86);
    let s = ceu(hora, t, o);
    if (o.tempestade) s += ceuEscuro(t, o.tempestade);
    s += hills(470, 60, 0.0026, 11, hora === 'sangue' ? '#7A3B33' : '#C8B48C', 0, -500, 2420);
    s += hills(530, 40, 0.004, 13, hora === 'sangue' ? '#6A3430' : '#B9A27A', t * 2, -500, 2420);
    s += rect(-500, 560, 2920, 920, terra) + `<path d="M -500 560 L 2420 560" stroke="${terraDk}" stroke-width="5"/>`;
    const pal = MURO;
    s += rect(-500, 60, 820, 140, '#D7C2A4', stk(6)) + `<path d="M -500 60 L 320 60 L 280 0 L -460 0 Z" fill="#B8865A" ${stk(6)}/>`;
    s += muro(-500, 200, 560, 860, pal, 41, 74) + `<path d="M -500 200 L 560 200 L 560 860 L -500 860" fill="none" ${stk(7)}/>`;
    for (let i = 0; i < 7; i++) s += rect(-480 + i * 150, 150, 90, 56, pal.base, stk(6));
    s += muro(380, -60, 560, 860, pal, 43, 70) + `<rect x="380" y="-60" width="180" height="920" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(372 + i * 66, -104, 44, 50, pal.base, stk(5))).join('');
    s += `<path d="M 440 120 L 440 60 A 30 30 0 0 1 500 60 L 500 120 Z" fill="${o.janela ? '#FFC870' : '#3A2228'}" ${stk(5)}/>`;
    s += bandeira(470, -190, 56, t, '#8E2F45');
    s += `<rect x="560" y="200" width="20" height="660" fill="#000" opacity="0.12"/>`;
    s += `<path d="M 580 860 L 600 620 L 2420 620 L 2420 650 L 640 650 L 620 880 Z" fill="#CDB38E" ${stk(5)}/>`;
    s += G(1700, 600, 0.7, `<path d="M -70 0 L -70 -110 L 70 -110 L 70 0 Z" fill="#D9C4A2" ${stk(6)}/><path d="M -90 -106 L 0 -170 L 90 -106 Z" fill="#A8784E" ${stk(6)}/><rect x="-18" y="-60" width="36" height="60" fill="#5A4636" ${stk(5)}/>`);
    let fr = '';
    const fil = [[640, 0.42], [700, 0.58], [790, 0.8], [960, 1.12], [1130, 1.5]];
    fil.forEach(([y, k], fi) => {
      let r_ = '';
      if (y === 960) s += `<path d="M -500 910 Q 960 860 2420 900" fill="none" stroke="${terraDk}" stroke-width="70" opacity="0.35"/>` + (o.chao || '');
      const passo = 150 * k, x0 = fi % 2 ? -480 : -400;
      r_ += `<path d="M ${x0} ${f1(y - 96 * k)} L 2420 ${f1(y - 96 * k)}" stroke="#5A4630" stroke-width="${f1(3 * k)}" opacity="0.7"/>`;
      for (let x = x0, j = 0; x < 2460; x += passo, j++) {
        if (x < 600 && y < 900) continue;
        const r = rng(fi * 100 + j), bal = Math.sin(t * 1.4 * (vt > 1.5 ? 2.2 : 1) + j * 0.7 + fi) * 2 * k * vt;
        r_ += `<line x1="${f1(x)}" y1="${y}" x2="${f1(x + bal * 0.4)}" y2="${f1(y - 104 * k)}" stroke="#5A4630" stroke-width="${f1(9 * k)}" stroke-linecap="round"/>`;
        const nf = seca > 0.7 ? 1 : 3;
        for (let q = 0; q < nf; q++) { const fx = x + (q - 1) * 34 * k + bal, fy = y - (96 + (q % 2) * 18) * k; r_ += `<circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1((30 - seca * 10) * k)}" fill="${q % 2 ? folha : folhaDk}" ${stk(3.5 * k)}/>`; }
        if (seca < 0.4 && r() < 0.8) { const ux = x + (r() - 0.5) * 50 * k + bal, uy = y - 66 * k; r_ += [[0, 0], [-9, -10], [9, -10], [-5, -20], [5, -20], [0, 10]].map(([a, b]) => `<circle cx="${f1(ux + a * k)}" cy="${f1(uy - b * k)}" r="${f1(8.5 * k)}" fill="${uva}"/>`).join(''); }
      }
      if (fi < 3) s += r_; else fr += r_;
    });
    if (o.cachos) o.cachos.forEach(([x, y]) => { s += cacho(x, y, 0.8); });
    return { fundo: s, frente: fr };
  }
  // escurece a cena inteira (a tempestade chegando com as sentenças)
  const sombraTempo = (k) => veu(0.32 * k, '#141A2E');

  // ---------------------------------------------------------------- 50. "Nabote não tinha feito nada.": a vinha vazia, ao entardecer
  function scVinhaVazia(t) {
    const T0 = at(50), T1 = wt(50, 'only') - 0.15;
    const v = vinha4(t, { hora: 'tarde', solX: 1700, solY: 420, vento: 2.2 });
    const s = v.fundo + v.frente + folhasVoando(t, T0, 2.4, 2200, 200, 300, 800, 7, 81);
    return out(V(s, lerp(980, 1080, prog(t, T0, T1)), 500, lerp(1.0, 1.05, prog(t, T0, T1))), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 50. "Só tinha dito não.": no chão, a faca de podar e o pano dele
  function scFaca(t) {
    const T0 = wt(50, 'only') - 0.15, T1 = at(51);
    const bal = (k) => Math.sin(t * 2.6 + k) * 6;
    let s = ceu('tarde', t, { solX: 1500, solY: 200 });
    s += borra([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const x = -300 + i * 330; return `<line x1="${x}" y1="560" x2="${x}" y2="320" stroke="#5A4630" stroke-width="24"/>` + [[-60, 300], [10, 260], [70, 310]].map(([a, b]) => `<circle cx="${x + a + bal(i)}" cy="${b}" r="70" fill="${(i + a) % 2 ? '#6E8A4A' : '#5A7A3E'}"/>`).join(''); }).join(''), 7, [-100, 0, 2100, 640]);
    s += rect(-500, 520, 2920, 1000, '#D9BE90') + `<path d="M -500 520 L 2420 520" stroke="#B9A27A" stroke-width="5"/>`;
    const r = rng(91);
    for (let i = 0; i < 40; i++) { const x = -400 + r() * 2720, y = 560 + r() * 700, k = 0.6 + (y - 520) / 600; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(16 * k)}" ry="${f1(7 * k)}" fill="#C4A878" ${stk(2.5 * k)}/>`; }
    // os troncos das videiras em primeiro plano, dos lados
    [[150, 1.6], [1780, 1.8]].forEach(([x, k], i) => { s += `<path d="M ${x} 1480 C ${x - 20 * k} 1100 ${x + 30 * k} 900 ${x} 620" fill="none" ${stk(48 * k)}/><path d="M ${x} 1480 C ${x - 20 * k} 1100 ${x + 30 * k} 900 ${x} 620" fill="none" stroke="#6B4E36" stroke-width="${f1(36 * k)}"/>` + [[-90, 560], [10, 500], [100, 580], [-20, 640]].map(([a, b]) => `<circle cx="${f1(x + a * k + bal(i + 3))}" cy="${f1(b)}" r="${f1(80 * k)}" fill="${(a + b) % 3 ? '#6E8A4A' : '#5A7A3E'}" ${stk(5)}/>`).join(''); });
    // o cesto com o pano dobrado por cima, e a faca de podar largada
    s += `<ellipse cx="1180" cy="800" rx="170" ry="30" fill="#000" opacity="0.15"/><path d="M 1040 800 L 1060 690 L 1300 690 L 1320 800 Z" fill="#B8925A" ${stk(6)}/>` + [710, 740, 770].map((y) => `<path d="M 1052 ${y} L 1308 ${y}" stroke="#8A6A3A" stroke-width="5"/>`).join('');
    s += `<path d="M 1030 700 Q 1100 640 1190 676 Q 1280 650 1330 700 Q 1300 740 1250 726 Q 1180 760 1110 730 Q 1060 740 1030 700 Z" fill="${NABOTE.cloth}" ${stk(6)}/><path d="M 1060 700 Q 1180 690 1300 702" stroke="${NABOTE.band}" stroke-width="9" fill="none"/>`;
    s += `<ellipse cx="790" cy="800" rx="150" ry="18" fill="#000" opacity="0.15"/>` + facaPoda(780, 780, 1.6, -8);
    s += folhasVoando(t, T0 + 0.2, 1.6, 1900, 400, 200, 500, 3, 93);
    s += `<circle cx="1500" cy="200" r="900" fill="url(#jzGlow)" opacity="0.18"/>`;
    return out(V(s, lerp(940, 900, prog(t, T0, T1)), 620, lerp(1.0, 1.1, E.inOut(prog(t, T0, T1)))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 51. "Quando Jezabel soube": o mensageiro cochicha
  function scSoube(t) {
    const T0 = at(51), T1 = wt(51, 'told') - 0.15, tS = wt(51, 'heard');
    const chega = E.out(prog(t, T0, T0 + 0.45)), sorri = E.out(prog(t, tS, tS + 0.35));
    const ms = fig({ x: lerp(1320, 1050, chega), y: 920, s: 0.9, c: MENSAGEIRO, t, walk: chega < 1 ? t * 10 : null, lean: -12 * chega, hy: 18 * chega, tilt: -8 * chega,
      face: { look: [-1, 0.1], lid: 0.3, curve: 0, brow: [[-0.2, 0.3], [-0.2, 0.3]], blink: piscar(t, 0.7) },
      armL: chega > 0.6 ? { to: [-96, -326], hand: 'open', front: true } : null });
    const jz = fig({ x: 760, y: 900, s: 0.98, c: JEZ, crown: true, t, bob: resp(t), tilt: lerp(0, 6, chega), hx: 4 * sorri,
      face: { look: [lerp(0.2, 0.9, chega) - 0.5 * sorri, lerp(0, 0.2, sorri)], lid: lerp(0.2, 0.55, sorri), smirk: sorri, curve: 0.45 * sorri, brow: [[0.15 + 0.15 * sorri, 0.2], [-0.2 - 0.3 * sorri, 0.4 + 0.5 * sorri]], blink: piscar(t, 1.2) },
      armL: { to: QUAD.L }, armR: { to: QUAD.R } });
    const s = salaoW(t) + jz.tudo + ms.tudo;
    return out(V(s, 860, 500, lerp(1.5, 1.56, prog(t, T0, T1))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 51. "Levante-se e tome posse da vinha.": ele se vira, senta e pula da cama
  function scPula(t) {
    const T0 = wt(51, 'told') - 0.15, tL = wt(51, 'Get');
    const boca = bocaQ(t, 51, 'Get');
    const vira = prog(t, tL + 0.02, tL + 0.28), sen = EZ.over(prog(t, tL + 0.3, tL + 0.52)), salto = prog(t, tL + 0.58, tL + 1.05), pousou = t > tL + 1.05;
    const fora = E.out(prog(t, tL + 0.3, tL + 0.7));
    const q = quarto4(t, { cob: { dx: 420 * fora, dy: -160 * Math.sin(fora * PI) + 200 * fora, rot: 25 * fora, sx: 1, sy: 1 - 0.4 * fora } });
    const pula = pousou ? Math.abs(Math.sin((t - tL - 1.05) * 7)) : 0;
    const feliz = { eyes: 'feliz', curve: 1, open: 0.55, mw: 30, brow: [[-0.3, 0.9], [-0.3, 0.9]], crownRot: 6 };
    let ac = '', cima = '';
    if (salto <= 0) {
      const A = acabeCama(t, { vira, senta: sen, face: { look: [lerp(0.4, -0.9, sen), lerp(-0.9, -0.2, sen)], wide: 0.6, curve: 0.8, brow: [[-0.5, 1], [-0.5, 1]] },
        armL: { to: [lerp(40, -200, sen), lerp(-236, -330, sen)], hand: 'open', front: true }, armR: { to: [lerp(-36, 200, sen), lerp(-226, -330, sen)], hand: 'open', front: true } });
      ac = A.corpo; cima = A.cima;
    } else {
      // do meio da cama até o chão na frente dela, num arco
      const u = E.inOut(salto), sc = lerp(AS, 0.92, u), wx = lerp(AWX, 1160, u), wy = lerp(AWY, 905 - 190 * 0.92, u) - Math.sin(u * PI) * 150;
      ac = figGira({ s: sc, c: ACABE, t, face: feliz, squash: -0.06 * Math.sin(u * PI), armL: { to: [-200, -400], hand: 'open' }, armR: { to: [200, -400], hand: 'open' } }, -8 * Math.sin(u * PI), wx, wy).tudo;
    }
    const acPe = pousou ? fig({ x: 1160, y: 905, s: 0.92, c: ACABE, t, bob: -pula * 26, squash: 0.08 * Math.max(0, 1 - pula * 3), face: { ...feliz, crownDy: pula * 10 }, armL: { to: [-210, -420 + pula * 30], hand: 'open' }, armR: { to: [210, -420 + pula * 30], hand: 'open' } }).tudo : '';
    const jz = fig({ x: JQ.x, y: JQ.y, s: JQ.s, c: JEZ, crown: true, t, bob: resp(t), hy: boca * 4, tilt: lerp(3, -4, sen),
      face: { look: pousou ? [0.9, 0.05] : [0.85, 0.45], lid: 0.45, smirk: 1, curve: 0.35, open: boca, mw: 26, brow: [[0.2, 0.3], [-0.5, 0.95]], blink: piscar(t, 2.7) },
      armL: { to: QUAD.L }, armR: { to: QUAD.R } });
    const s = q.fundo + portaFolha(140, 920, 230, 520, 0) + (pousou ? '' : ac) + (fora > 0 ? q.pe + q.cob : q.cob + q.pe) + cima + acPe + jz.tudo;
    return out(V(s, 900, 520, lerp(1.14, 1.2, prog(t, T0, at(52)))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 52. "Ela não jogou uma pedra. Bastou o selo.": as mãos limpas e o anel
  function scMaos(t) {
    const T0 = at(52), tB = wt(52, 'enough'), tS = wt(52, 'seal');
    let s = `<rect x="-500" y="-400" width="2920" height="1900" fill="#3A1822"/>`;
    const r = rng(101);
    for (let i = 0; i < 14; i++) { const x = -200 + r() * 2300, y = -100 + r() * 1200, rr = 60 + r() * 120; s += `<circle cx="${f1(x)}" cy="${f1(y + Math.sin(t * 0.6 + i) * 10)}" r="${f1(rr)}" fill="#FFB24A" opacity="${r3(0.08 + r() * 0.1)}" filter="url(#jzBlur7)"/>`; }
    s += `<circle cx="960" cy="420" r="700" fill="url(#jzGlow)" opacity="0.22"/>`;
    // a mão esquerda se abre, vazia (palma para cima); depois a direita sobe com o anel entre os dedos
    const abre = E.out(prog(t, T0 + 0.1, T0 + 0.5)), sobe = E.out(prog(t, tB - 0.35, tB + 0.05)), afasta = E.inOut(prog(t, tB - 0.35, tB + 0.05));
    s += maoPerto(lerp(500, 600, abre) - 160 * afasta, lerp(900, 640, abre) + 60 * afasta, 2.1, lerp(-40, -70, abre), JEZ, 'aberta');
    // o anel fica preso pela base, entre o polegar e o indicador, e gira de leve nos dedos
    const gira = Math.sin(t * 3.1) * 18, SJ = 2.2, angJ = lerp(-150, -160, sobe), SR = 2.5;
    const pin = roda(0, 0, angJ, 133 * SJ, -8 * SJ), ring = [lerp(1500, 1120, sobe), lerp(1250, 500, sobe)];
    if (sobe > 0) {
      s += maoPerto(ring[0] - pin[0], ring[1] - pin[1], SJ, angJ, JEZ, 'pinca', { fecha: 1 });
      const [cx, cy] = roda(ring[0], ring[1], gira, 0, -30 * SR);
      s += anelSelo(cx, cy, SR, gira);
    }
    const [gx, gy] = roda(ring[0], ring[1], gira, 0, -76 * SR);
    s += brilho(gx + 10, gy, 2, Math.sin(prog(t, tS - 0.05, tS + 0.5) * PI));
    return out(V(s, 960, 540, lerp(1.0, 1.1, prog(t, T0, at(53)))), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 53 e 54. Acabe toma posse da vinha; Elias aparece
  const PASSO_Y = 880, AV = 640, EV = 1320;   // o caminho; onde ficam Acabe e Elias no confronto
  const CACHO = [920, 726];                   // o cacho que ele pega (na fileira de trás)
  function scPosse(t) {
    const T0 = at(53), T1 = wt(54, 'that') - 0.2, tP = wt(53, 'possession');
    const anda = prog(t, T0, tP - 0.1), x = lerp(200, AV, E.out(anda));
    const abre = EZ.over(prog(t, tP - 0.15, tP + 0.15)) * (1 - E.inOut(prog(t, tP + 0.5, tP + 0.8)));
    const pega = E.inOut(prog(t, tP + 0.55, tP + 0.85)), pegou = t > tP + 0.85, come = E.inOut(prog(t, tP + 1.15, tP + 1.5));
    const loc = (wx, wy) => [(wx - x) / 1.0, (wy - PASSO_Y) / 1.0];
    const alvo = loc(CACHO[0], CACHO[1] + 10);
    const maoR = pegou ? [lerp(alvo[0], 40, come), lerp(alvo[1], -330, come)] : [lerp(lerp(108, 220, abre), alvo[0], pega), lerp(lerp(-128, -380, abre), alvo[1], pega)];
    const mastiga = come > 0.8 ? Math.abs(Math.sin(t * 14)) * 0.35 : 0;
    const v = vinha4(t, { cachos: pegou ? [] : [CACHO] });
    const ac = fig({ x, y: PASSO_Y, s: 1.0, c: ACABE, t, walk: anda < 1 ? t * 9 : null, bob: anda < 1 ? 0 : resp(t), tilt: -4 * abre + 4 * come, hy: -8 * abre,
      face: { look: pega > 0 && !pegou ? [0.8, -0.6] : come > 0.5 ? [0.2, 0.3] : [0.4, -0.2], eyes: abre > 0.5 || mastiga > 0 ? 'feliz' : null, curve: 0.85, open: abre > 0.3 ? 0.4 : mastiga, mw: 28, brow: [[-0.2, 0.6], [-0.2, 0.6]], blink: piscar(t, 1.1) },
      armL: { to: [lerp(-108, -230, abre), lerp(-128, -390, abre)], hand: 'open' }, armR: { to: maoR, hand: 'fist', front: true, prop: pegou ? (hx, hy) => cacho(hx, hy - 10, 0.8 / 1.0, 0) : null } });
    const s = v.fundo + ac.tudo + v.frente;
    return out(V(s, lerp(560, AV + 80, E.out(anda)), 520, lerp(1.12, 1.18, prog(t, T0, T1))), { vig: 1 });
  }
  // Elias de pé no caminho (vento no corpo); o: face, armL, armR, op
  const eliasV = (t, o = {}) => fig({ x: EV + (o.dx || 0), y: PASSO_Y, s: 1.0, c: ELIAS, t, bob: resp(t, 1, 1.5), lean: o.lean ?? -2, tilt: o.tilt ?? -3, hy: o.hy || 0, hx: Math.sin(t * 5) * 2 * (o.vento || 0),
    face: { look: [-1, 0.05], brow: [[1, 0], [1, 0]], curve: -0.35, mw: 30, blink: piscar(t, 2.6), ...(o.face || {}) }, armL: o.armL, armR: o.armR || { to: [112, -150], hand: 'fist' } });
  function scAparece(t) {
    const T0 = wt(54, 'that') - 0.2, tE = wt(54, 'Elijah'), T1 = at(55);
    const rajada = prog(t, tE - 0.35, tE + 0.5), visto = t > tE - 0.02;
    const vira = EZ.snap(prog(t, tE + 0.25, tE + 0.45)), larga = prog(t, tE + 0.5, tE + 0.95);
    const v = vinha4(t, { vento: 1 + 3 * Math.sin(rajada * PI), tempestade: 0.2 * prog(t, tE, T1) });
    const mastiga = vira < 0.1 ? Math.abs(Math.sin(t * 14)) * 0.35 : 0;
    // o cacho cai da mão dele
    const mao = [AV + 40, PASSO_Y - 330 + 60 * vira];
    let uvas = '';
    if (larga <= 0) uvas = '';
    else { const d = clamp(larga) * 0.45, y = Math.min(PASSO_Y - 20, mao[1] + 1800 * d * d); uvas = cacho(mao[0] + 40 * larga, y - 10, 0.8, 40 * larga); }
    const ac = fig({ x: AV, y: PASSO_Y, s: 1.0, c: ACABE, t, bob: resp(t), tilt: 4 - 9 * vira, hx: 8 * vira, hy: -6 * vira, squash: 0.04 * Math.sin(prog(t, tE + 0.25, tE + 0.55) * PI),
      face: { look: [lerp(0.2, 1, vira), lerp(0.3, -0.05, vira)], eyes: vira < 0.1 ? 'feliz' : null, wide: 0.9 * vira, curve: lerp(0.85, -0.5, vira), mouth: vira > 0.5 ? 'o' : null, open: vira > 0.5 ? 0.5 : mastiga, mw: 28, brow: [[lerp(-0.2, -0.7, vira), lerp(0.6, 1, vira)], [lerp(-0.2, -0.7, vira), lerp(0.6, 1, vira)]], blink: vira > 0 ? 0 : piscar(t, 1.1) },
      armL: { to: [-108, -128] }, armR: { to: [lerp(40, 150, vira), lerp(-330, -260, vira)], hand: larga > 0 ? 'open' : 'fist', front: true, prop: larga > 0 ? null : (hx, hy) => cacho(hx, hy - 10, 0.8, 0) } });
    const el = visto ? eliasV(t, { vento: 1 }).tudo : '';
    const s = v.fundo + el + ac.tudo + uvas + v.frente + folhasVoando(t, tE - 0.45, 1.2, 2300, 600, 300, 900, 34, 111) + sombraTempo(0.25 * prog(t, tE, T1));
    return out(V(s, 980, 520, lerp(1.06, 1.1, prog(t, T0, T1))), { vig: 1 });
  }
  // ---------------------------------------------------------------- 55. "Você assassinou um homem...": Elias fala, apontando
  function scAcusa(t) {
    const T0 = at(55), T1 = wt(55, 'and') - 0.12, boca = bocaDe(t, 55), tA = wt(55, 'murdered'), tH = wt(55, 'man');
    const ap = EZ.over(prog(t, T0 + 0.05, T0 + 0.3)), jab = Math.sin(prog(t, tA - 0.05, tA + 0.25) * PI) + Math.sin(prog(t, tH - 0.05, tH + 0.25) * PI);
    const v = vinha4(t, { vento: 1.8, tempestade: 0.35 });
    const el = eliasV(t, { vento: 1, hy: boca * 5, lean: -4 - 3 * jab, tilt: -5, face: { open: Math.max(boca, 0.12), brow: [[1.15, 0], [1.15, 0]], curve: -0.4, mw: 32 },
      armL: { to: [lerp(-108, -262, ap) - 20 * jab, lerp(-128, -300, ap) + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    const s = v.fundo + el.tudo + v.frente + sombraTempo(0.35);
    return out(V(s, EV - 40, 470, lerp(1.72, 1.8, prog(t, T0, T1))), { vig: 1.1 });
  }
  function scRecua(t) {
    const T0 = wt(55, 'and') - 0.12, T1 = at(56), boca = bocaDe(t, 55), tP = wt(55, 'land');
    const recua = E.out(prog(t, T0, T0 + 0.5)) + 0.5 * E.out(prog(t, tP - 0.1, tP + 0.3)), treme = Math.sin(t * 34) * 2 * Math.min(1, recua);
    const v = vinha4(t, { vento: 1.8, tempestade: 0.4, chao: cacho(AV + 110, PASSO_Y - 34, 0.8, 80) });
    const ac = fig({ x: AV - 70 * recua + treme, y: PASSO_Y, s: 1.0, c: ACABE, t, lean: -7 * Math.min(1, recua), hy: 6 * recua,
      face: { wide: 0.6 + 0.3 * Math.min(1, recua), look: [1, -0.1], curve: -0.8, mw: 22, mouth: recua > 1.2 ? 'o' : null, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: true, crownRot: -9 * Math.min(1.5, recua) },
      armL: { to: [lerp(-108, -170, Math.min(1, recua)), lerp(-128, -340, Math.min(1, recua))], hand: 'open' }, armR: { to: [lerp(108, 170, Math.min(1, recua)), lerp(-128, -330, Math.min(1, recua))], hand: 'open', front: true } });
    const el = eliasV(t, { vento: 1, hy: boca * 5, lean: -5, face: { open: Math.max(boca, 0.12), brow: [[1.15, 0], [1.15, 0]], curve: -0.4, mw: 32 },
      armL: { to: [-262, -300 + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    const s = v.fundo + ac.tudo + el.tudo + v.frente + sombraTempo(0.4);
    return out(V(s, 980, 500, lerp(1.15, 1.2, prog(t, T0, T1))), { vig: 1.1 });
  }
  // ---------------------------------------------------------------- 56. "E vieram duas sentenças.": dois dedos erguidos; trovão ao longe
  const doisDedos = (x, y, ang) => { const c1 = Math.cos(ang - 0.16), s1 = Math.sin(ang - 0.16), c2 = Math.cos(ang + 0.16), s2 = Math.sin(ang + 0.16); const cap = (cx, sy) => `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + cx * 50)}" y2="${f1(y + sy * 50)}" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + cx * 50)}" y2="${f1(y + sy * 50)}" stroke="${ELIAS.skin}" stroke-width="13" stroke-linecap="round"/>`; return cap(c1, s1) + cap(c2, s2); };
  function scDuas(t) {
    const T0 = at(56), tD = wt(56, 'two'), T1 = at(57);
    const ergue = EZ.over(prog(t, tD - 0.25, tD + 0.02)), tR = tD + 0.08;
    const v = vinha4(t, { vento: 2.4, tempestade: 0.6 });
    const fl = Math.max(0, 1 - Math.abs(t - tR) / 0.12) + 0.6 * Math.max(0, 1 - Math.abs(t - tR - 0.22) / 0.08);
    let s = v.fundo + raio4(1900, -300, 520, 7, Math.min(1, fl * 1.5)) + veu(0.25 * fl, '#E8EEFF');
    const el = eliasV(t, { vento: 1.4, hy: -6 * ergue, tilt: -3 + 2 * ergue, face: { look: [lerp(-1, -0.2, ergue), lerp(0.05, -0.3, ergue)], brow: [[1.2, 0], [1.2, 0]], curve: -0.4 },
      armR: { to: [lerp(112, 120, ergue), lerp(-150, -560, ergue)], hand: 'fist', front: true, l1: 106, l2: 104, prop: ergue > 0.4 ? doisDedos : null } });
    s += el.tudo + v.frente + sombraTempo(0.55);
    const [tx, ty] = tremor(t, tR, 10, 0.5);
    return out(V(s, EV + 20, kf(t, [[T0, 520], [T1, 440]]), lerp(1.5, 1.62, prog(t, T0, T1)), tx, ty), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 57. "Pra Acabe: No local": Elias se vira para Acabe (por cima do ombro dele)
  function scPraAcabe(t) {
    const T0 = at(57), T1 = wt(57, 'where') - 0.12, boca = bocaQ(t, 57, 'In');
    const ap = EZ.over(prog(t, wt(57, 'Ahab') - 0.1, wt(57, 'Ahab') + 0.15));
    const v = vinha4(t, { vento: 2, tempestade: 0.65 });
    const el = eliasV(t, { vento: 1.2, hy: boca * 5, lean: -4, face: { open: Math.max(boca, 0.1), brow: [[1.2, 0], [1.2, 0]], curve: -0.45, mw: 32 },
      armL: { to: [lerp(-108, -262, ap), lerp(-128, -300, ap) + Math.sin(t * 12) * 4 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    const ac = fig({ x: AV + 90, y: PASSO_Y + 60, s: 1.15, c: ACABE, t, lean: -5, face: { look: [1, -0.1], wide: 0.7, curve: -0.7, brow: [[-0.8, 0.8], [-0.8, 0.8]], sweat: true, crownRot: -14 }, armL: { to: [-170, -300], hand: 'open' }, armR: { to: [170, -300], hand: 'open' } });
    const s = v.fundo + el.tudo + v.frente + ac.tudo + sombraTempo(0.6);
    return out(V(s, EV - 120, 460, lerp(1.42, 1.48, prog(t, T0, T1))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 57. "onde os cães lamberam o sangue de Nabote": Acabe suando; sombras de cães no muro
  function scSombras(t) {
    const T0 = wt(57, 'where') - 0.12, T1 = wt(57, 'lick') - 0.12, tC = wt(57, 'dogs');
    const v = vinha4(t, { vento: 2, tempestade: 0.7 });
    const id = 'b4c' + (UID++);
    let sh = '';
    // dois cães em fila, um atrás do outro, passando no muro atrás dele
    [[0, 1.5, 0], [0.75, 1.35, 1]].forEach(([d, sc, k]) => { const p = prog(t, tC - 0.3 + d, tC + 1.9 + d), x = lerp(900, -420, p); if (p > 0 && p < 1) sh += sombraCao({ x, y: 640 + k * 20, s: sc, flip: true, walk: t * 11 + k * 2, t, head: 20 + Math.sin(t * 4 + k) * 6, wag: 0.9 }, 0.5); });
    const segue = E.inOut(prog(t, tC - 0.1, tC + 0.4));
    const ac = fig({ x: 720, y: PASSO_Y, s: 1.0, c: ACABE, t, bob: resp(t), hx: Math.sin(t * 40) * 2, tilt: -4,
      face: { look: [lerp(0.8, -0.9, segue), lerp(-0.1, -0.2, segue)], wide: 0.7, curve: -0.65, mw: 20, brow: [[-0.85, 0.9], [-0.85, 0.9]], sweat: true, crownRot: -16, crownDy: 6, blink: 0 },
      armL: { to: [-30 + Math.sin(t * 30) * 4, -250], hand: 'fist', front: true }, armR: { to: [40, -236], hand: 'open', front: true } });
    const s = v.fundo + `<clipPath id="${id}"><rect x="-500" y="200" width="1060" height="660"/></clipPath><g clip-path="url(#${id})">${sh}</g>` + ac.tudo + v.frente + sombraTempo(0.7);
    return out(V(s, 600, 450, lerp(1.72, 1.8, prog(t, T0, T1))), { vig: 1.25 });
  }
  // ---------------------------------------------------------------- 57. "lamberão também o seu sangue.": Elias de perto, mais forte
  function scSangue(t) {
    const T0 = wt(57, 'lick') - 0.12, T1 = at(58), boca = bocaQ(t, 57, 'In'), tS = wt(57, 'blood');
    const jab = Math.sin(prog(t, wt(57, 'your') - 0.05, wt(57, 'your') + 0.3) * PI);
    const v = vinha4(t, { vento: 2.4, tempestade: 0.8 });
    const fl = Math.max(0, 1 - Math.abs(t - tS - 0.1) / 0.1);
    let s = v.fundo + raio4(200, -300, 420, 13, Math.min(1, fl * 1.5)) + veu(0.2 * fl, '#E8EEFF');
    const el = eliasV(t, { vento: 1.4, hy: boca * 6, lean: -6 - 4 * jab, tilt: -6, face: { open: Math.max(boca, 0.12), brow: [[1.3, 0], [1.3, 0]], curve: -0.5, mw: 34, look: [-1, 0.1] },
      armL: { to: [-262 - 20 * jab, -300 + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 } });
    s += el.tudo + v.frente + sombraTempo(0.75);
    const [tx, ty] = tremor(t, tS + 0.1, 8, 0.4);
    return out(V(s, EV - 30, 470, kf(t, [[T0, 1.9], [T1, 2.15, E.inOut]]), tx, ty), { vig: 1.3 });
  }
  // ---------------------------------------------------------------- 58. "Pra Jezabel: Os cães": aponta para o palácio
  function scPalacio(t) {
    const T0 = at(58), T1 = wt(58, 'devour') - 0.1, boca = bocaQ(t, 58, 'The'), tJ = wt(58, 'Jezebel');
    const vira = E.inOut(prog(t, tJ - 0.25, tJ + 0.2));
    const v = vinha4(t, { vento: 2.2, tempestade: 0.85, janela: true });
    const el = eliasV(t, { vento: 1.3, hy: boca * 5, lean: -4, tilt: lerp(-4, -10, vira), face: { open: Math.max(boca, 0.1), brow: [[1.2, 0], [1.2, 0]], curve: -0.45, mw: 32, look: [-1, lerp(0.05, -0.6, vira)] },
      armL: { to: [lerp(-262, -210, vira), lerp(-300, -470, vira)], hand: 'point', front: true, l1: 106, l2: 104 } });
    const ac = fig({ x: AV - 70, y: PASSO_Y, s: 1.0, c: ACABE, t, lean: -6, face: { look: [lerp(1, -0.6, vira), lerp(-0.1, -0.9, vira)], wide: 0.7, curve: -0.7, brow: [[-0.85, 0.9], [-0.85, 0.9]], sweat: true, crownRot: -14 }, armL: { to: [-150, -250], hand: 'open' }, armR: { to: [150, -250], hand: 'open' } });
    const s = v.fundo + `<circle cx="470" cy="90" r="120" fill="url(#jzGlow)" opacity="0.7"/>` + ac.tudo + el.tudo + v.frente + sombraTempo(0.75);
    return out(V(s, 900, 440, lerp(1.0, 1.04, prog(t, T0, T1))), { vig: 1.2 });
  }
  // ---------------------------------------------------------------- 58. "devorarão Jezabel junto ao muro de Jezreel.": a janela dela; os cães junto ao muro
  function scMuro(t) {
    const T0 = wt(58, 'devour') - 0.1, T1 = LIMITES[4], tJu = wt(58, 'by');
    const desce = E.inOut(prog(t, tJu - 0.45, tJu + 0.7));
    const dentro = `<rect x="${JANW.x - 200}" y="0" width="400" height="500" fill="#C9763A"/><circle cx="${JANW.x - 90}" cy="200" r="220" fill="url(#jzGlow)" opacity="0.9"/>` + cortina(JANW.x - 150, 50, 90, 400, t, '#7A2A3C') + cortina(JANW.x + 60, 50, 90, 400, t + 1, '#7A2A3C', -1) +
      fig({ x: JANW.x + 10, y: 560, s: 0.62, c: JEZ, crown: true, t, noShadow: true, bob: resp(t), face: { look: [-0.6, 0.6], lid: 0.4, smirk: 0.8, curve: 0.3, brow: [[0.2, 0.2], [-0.4, 0.6]], blink: piscar(t, 0.5) }, armL: { to: [-70, -232] }, armR: { to: [70, -236] } }).tudo;
    let s = palacioFora(t, dentro) + parapeitoW();
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="#6A1E22" opacity="0.32"/>` + `<circle cx="${JANW.x}" cy="250" r="420" fill="url(#jzGlow)" opacity="0.5"/>`;
    // os cães, em silhueta, rondando junto ao muro
    const cor = '#1A1216', rim = '#C46A50';
    s += cao({ x: 1700 - ((t - T0) * 150) % 2400, y: JANW.chao + 6, s: 1.0, flip: true, walk: t * 10, t, col: cor, rim, eye: '#F2C24E' });
    s += cao({ x: 2100 - ((t - T0) * 120) % 2600, y: JANW.chao + 40, s: 1.15, flip: true, walk: t * 9 + 1, t, col: cor, rim, eye: '#F2C24E' });
    s += cao({ x: 640, y: JANW.chao + 20, s: 0.95, t, col: cor, rim, head: 22 + Math.sin(t * 2) * 6, wag: 0.6, eye: '#F2C24E' });
    s += luzEm(JANW.x, 260, 1500, 0.45, '#14080C', 0.35);
    return out(V(s, lerp(JANW.x, 1000, desce), lerp(250, 650, desce), lerp(2.0, 1.04, desce) + 0.04 * prog(t, tJu + 0.7, T1)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[3], b: at(42), f: scEntra, ref: '1 Kings 21:5', cut: true, dark: true },
    { a: at(42), b: wt(42, 'Get') - 0.35, f: scDeboche, ref: null, cut: true, dark: true },
    { a: wt(42, 'Get') - 0.35, b: wt(42, 'cheerful') - 0.1, f: scPuxa, ref: null, cut: true, dark: true },
    { a: wt(42, 'cheerful') - 0.1, b: wt(42, 'you#2') - 0.12, f: scConsigo, ref: null, cut: true, dark: true },
    { a: wt(42, 'you#2') - 0.12, b: at(43), f: scSenta, ref: null, cut: true, dark: true },
    { a: at(43), b: wt(43, 'And') - 0.2, f: scEscreve, ref: '1 Kings 21:8', cut: true, dark: true },
    { a: wt(43, 'And') - 0.2, b: wt(43, 'seal') - 0.25, f: scAnel, ref: null, cut: true, dark: true },
    { a: wt(43, 'seal') - 0.25, b: at(44), f: scCarimba, ref: null, cut: true, dark: true },
    { a: at(44), b: seg(45) - 0.5, f: scCarta, ref: '1 Kings 21:9', cut: true, dark: true },
    { a: seg(45) - 0.5, b: wt(45, 'and') - 0.1, f: scReune, ref: null, cut: true, dark: false },
    { a: wt(45, 'and') - 0.1, b: at(46), f: scSentam, ref: null, cut: true, dark: false },
    { a: at(46), b: wt(46, 'to') - 0.15, f: scVadios, ref: '1 Kings 21:10', cut: true, dark: true },
    { a: wt(46, 'to') - 0.15, b: wt(46, 'cursed') - 0.15, f: scAcusam, ref: null, cut: true, dark: true },
    { a: wt(46, 'cursed') - 0.15, b: at(47), f: (t) => scNabPerto(t, 'nega'), ref: null, cut: true, dark: true },
    { a: at(47), b: wt(47, 'stone') - 0.15, f: scLinha, ref: null, cut: true, dark: true },
    { a: wt(47, 'stone') - 0.15, b: at(48), f: scCera, ref: null, cut: true, dark: true },
    { a: at(48), b: wt(48, 'man') - 0.1, f: scMetade, ref: null, cut: true, dark: true },
    { a: wt(48, 'man') - 0.1, b: at(49), f: (t) => scNabPerto(t, 'triste'), ref: null, cut: true, dark: true },
    { a: at(49), b: wt(49, 'did') - 0.1, f: scLeem, ref: '1 Kings 21:11', cut: true, dark: true },
    { a: wt(49, 'did') - 0.1, b: fim(49) + 0.15, f: scPortao, ref: null, cut: true, dark: true },
    { a: fim(49) + 0.15, b: at(50), f: scPedras, ref: null, cut: true, dark: true },
    { a: at(50), b: wt(50, 'only') - 0.15, f: scVinhaVazia, ref: '1 Kings 21:13', cut: true, dark: true },
    { a: wt(50, 'only') - 0.15, b: at(51), f: scFaca, ref: null, cut: true, dark: false },
    { a: at(51), b: wt(51, 'told') - 0.15, f: scSoube, ref: '1 Kings 21:15', cut: true, dark: true },
    { a: wt(51, 'told') - 0.15, b: at(52), f: scPula, ref: null, cut: true, dark: true },
    { a: at(52), b: at(53), f: scMaos, ref: null, cut: true, dark: true },
    { a: at(53), b: wt(54, 'that') - 0.2, f: scPosse, ref: '1 Kings 21:16', cut: true, dark: true },
    { a: wt(54, 'that') - 0.2, b: at(55), f: scAparece, ref: '1 Kings 21:17', cut: true, dark: true },
    { a: at(55), b: wt(55, 'and') - 0.12, f: scAcusa, ref: '1 Kings 21:19', cut: true, dark: true },
    { a: wt(55, 'and') - 0.12, b: at(56), f: scRecua, ref: null, cut: true, dark: true },
    { a: at(56), b: at(57), f: scDuas, ref: null, cut: true, dark: true },
    { a: at(57), b: wt(57, 'where') - 0.12, f: scPraAcabe, ref: null, cut: true, dark: true },
    { a: wt(57, 'where') - 0.12, b: wt(57, 'lick') - 0.12, f: scSombras, ref: null, cut: true, dark: true },
    { a: wt(57, 'lick') - 0.12, b: at(58), f: scSangue, ref: null, cut: true, dark: true },
    { a: at(58), b: wt(58, 'devour') - 0.1, f: scPalacio, ref: '1 Kings 21:23', cut: true, dark: true },
    { a: wt(58, 'devour') - 0.1, b: LIMITES[4], f: scMuro, ref: null, cut: true, dark: true },
  ];

  // ---------------------------------------------------------------- efeitos sonoros, no quadro da animação
  const B = batidas(), tLv = wt(42, 'Get'), tL51 = wt(51, 'Get');
  const som = [
    [LIMITES[3] + 0.06, 'porta', 0.7], [LIMITES[3] + 0.4, 'passos_b', 0.4], [wt(41, 'and') + 0.25, 'porta', 0.35],
    [tLv - 0.02, 'pano', 0.8], [wt(42, 'will') + 0.02, 'tinido_a', 0.3],
    [at(43) + 0.1, 'escrita', 0.65, 2.2], [wt(43, 'And') + 0.26, 'tinido_a', 0.45],
    [B[0], 'carimbo', 0.8], [B[1], 'carimbo', 0.7], [B[2], 'carimbo', 0.85],
    [at(44) + 0.02, 'pergaminho', 0.55], [seg(45) - 0.9, 'whoosh2', 0.4],
    [seg(45) - 0.4, 'multidao', 0.3, 10.6], [wt(46, 'scoundrels') - 0.2, 'moedas', 0.4], [wt(46, 'testify') - 0.05, 'clamor', 0.5],
    [wt(47, 'death'), 'tambor', 0.85],
    [at(48) + 0.1, 'tocha', 0.35, 3.0],
    [wt(49, 'did') - 0.05, 'passos_terra', 0.45, 2.4], [fim(49) + 0.65, 'pedras', 0.3],
    [at(50) + 0.05, 'brisa', 0.45, 3.6], [wt(50, 'only'), 'folhas', 0.3],
    [tL51 + 0.3, 'pano', 0.55], [tL51 + 1.05, 'baque', 0.35],
    [wt(52, 'seal') - 0.03, 'tinido_a', 0.6],
    [at(53) + 0.05, 'passos_terra', 0.35, 1.6], [wt(53, 'possession') + 0.62, 'folhas', 0.35], [wt(53, 'possession') + 1.5, 'comer', 0.45],
    [wt(54, 'Elijah') - 0.4, 'vento_a', 0.5, 6.5], [wt(54, 'Elijah') - 0.1, 'whoosh2', 0.55],
    [wt(56, 'two') + 0.08, 'trovao', 0.65],
    [wt(57, 'dogs') - 0.1, 'rosnado', 0.35], [wt(57, 'blood') + 0.1, 'trovao', 0.45],
    [wt(58, 'devour'), 'vento_a', 0.35, 3.6], [wt(58, 'by') + 0.3, 'rosnado', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 5
// Bloco 5: o tempo passa, o app, Jeú e o filho dela (frases 59 a 76). De LIMITES[4] (at(59)) a LIMITES[5] (at(77)).
// Planos: as duas lamparinas (a de Acabe apaga); a chamada do app numa mesa de hoje; o carro vazio de Acabe; Jorão no
// trono com a mãe atrás; os doze anos na janela; o acampamento e o jovem profeta; a casa (a unção, a luz, a sentença e
// a fuga pela porta); a corrida de Jeú; Jorão sai de Jezreel; o encontro na vinha de Nabote; a pergunta e a resposta
// (campo e contracampo); a meia-volta, o arco, a flecha em câmera lenta e o carro sem condutor; a ordem a Bidcar; a
// memória de Elias com o jovem Jeú na comitiva; o carro tombado e a coroa; "Faltava a mãe": a janela dela ao longe.
const BLOCO_5 = (() => {
  // ---------------------------------------------------------------- atalhos
  const w = (i, k) => SEGS[i][4][k];                                  // início da palavra k da frase i
  // câmera que põe o ponto (cx, cy) do cenário no centro do quadro
  const ctr = (s, cx, cy, z, tx = 0, ty = 0) => cam(s, cx, cy, z, 960 - cx + tx, 540 - cy + ty);
  const zl = (p, z0, z1) => Math.exp(lerp(Math.log(z0), Math.log(z1), p));   // zoom que anda por igual
  const L2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
  const rotP = (p, c, deg) => { const r = deg * PI / 180, dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
  // ponto do quadro -> coordenadas do boneco (para mirar a mão), com lean, flip e bob
  const local = (o, wx, wy) => { const a = -(o.lean || 0) * PI / 180, dx = wx - o.x, dy = wy - o.y, rx = (dx * Math.cos(a) - dy * Math.sin(a)) / o.s, ry = (dx * Math.sin(a) + dy * Math.cos(a)) / o.s; return [o.flip ? -rx : rx, ry - (o.bob || 0)]; };
  // ponto da cabeça (coordenadas da cabeça, raio 100) -> quadro
  const pontoCab = (o, p) => {
    const th = (o.tilt || 0) * PI / 180, q = [p[0], p[1] - 92], r = [q[0] * Math.cos(th) - q[1] * Math.sin(th), q[0] * Math.sin(th) + q[1] * Math.cos(th) + 92];
    const X = (r[0] + (o.hx || 0)) * o.s * (o.flip ? -1 : 1), Y = (r[1] - 398 + (o.hy || 0) + (o.bob || 0)) * o.s, a = (o.lean || 0) * PI / 180;
    return [o.x + X * Math.cos(a) - Y * Math.sin(a), o.y + X * Math.sin(a) + Y * Math.cos(a)];
  };
  const escurece = (op, cor = '#08040A') => (op > 0.004 ? `<rect x="-700" y="-600" width="3320" height="2300" fill="${cor}" opacity="${r3(op)}"/>` : '');
  const flash = (op) => (op > 0.004 ? `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(op)}"/>` : '');

  // ---------------------------------------------------------------- personagens deste bloco
  const JORAO_V = { ...JORAO, beard: true, beardLen: -16 };                  // Jorão depois dos doze anos (2 Kings 3:1)
  const JEU_SEM = { ...JEU, helmet: false, hairType: 'short', faceDy: 0, bow: false };   // no acampamento e na casa, sem o elmo
  const JEU_ARCO = { ...JEU, bow: false };                                   // o arco está na mão
  const JEU_JOVEM = { ...JEU, beardLen: -34, bow: false };                   // anos antes, na comitiva de Acabe (2 Kings 9:25)
  const BIDCAR = SOLDADO(1);
  const COROA_J = JORAO.gems;

  // ---------------------------------------------------------------- objetos
  // o elmo de Jeú na mão ou no chão (centro em x, y)
  const elmo = (x, y, s, r = 0) => G(x, y, s, `<g transform="translate(0 100)"><path d="M -11 -150 C -18 -196 -30 -214 -6 -236 C 18 -214 19 -190 11 -150 Z" fill="#B23A3A" ${stk(5)}/><path d="M -110 -46 C -112 -132 -62 -166 0 -166 C 62 -166 112 -132 110 -46 Z" fill="url(#jzBronze)" ${stk(6.5)}/><path d="M -76 -108 Q -42 -150 8 -154" fill="none" stroke="#F8E2AE" stroke-width="9" stroke-linecap="round" opacity="0.75"/><path d="M -116 -63 L 116 -63 L 113 -40 L -113 -40 Z" fill="#8F6226" ${stk(5.5)}/></g>`, r);
  // o frasco de óleo (2 Kings 9:1): a boca fica em (0, -62)
  const frasco = (x, y, s, r = 0) => G(x, y, s, `<path d="M -22 30 Q -34 -6 -12 -26 L -9 -54 L 9 -54 L 12 -26 Q 34 -6 22 30 Q 0 40 -22 30 Z" fill="#D9B27A" ${stk(4.5)}/><path d="M -22 30 Q -34 -6 -12 -26 L -9 -54 L 9 -54 L 12 -26 Q 34 -6 22 30 Q 0 40 -22 30 Z" fill="url(#jzShBody)"/><rect x="-12" y="-64" width="24" height="12" rx="4" fill="#8A6642" ${stk(3.5)}/><path d="M -25 2 Q 0 10 25 2" stroke="#A8743A" stroke-width="4" fill="none"/>`, r);
  // tronco para sentar (cobre as pernas de quem senta atrás dele)
  const tronco = (x, y, wd, h = 110) => `<rect x="${f1(x - wd / 2)}" y="${f1(y)}" width="${f1(wd)}" height="${h}" rx="${h / 2}" fill="#7A5236" ${stk(6)}/><path d="M ${f1(x - wd / 2 + 40)} ${f1(y + 30)} L ${f1(x + wd / 2 - 60)} ${f1(y + 26)} M ${f1(x - wd / 2 + 70)} ${f1(y + 70)} L ${f1(x + wd / 2 - 30)} ${f1(y + 74)}" stroke="#5A3A22" stroke-width="5" stroke-linecap="round"/><ellipse cx="${f1(x + wd / 2 - h * 0.28)}" cy="${f1(y + h / 2)}" rx="${f1(h * 0.28)}" ry="${f1(h / 2 - 4)}" fill="#B88A5E" ${stk(5)}/><ellipse cx="${f1(x + wd / 2 - h * 0.28)}" cy="${f1(y + h / 2)}" rx="${f1(h * 0.14)}" ry="${f1(h / 4)}" fill="none" stroke="#8A6642" stroke-width="4"/>`;
  // tenda do acampamento
  const tenda = (x, y, s, cor) => G(x, y, s, `<line x1="0" y1="-150" x2="0" y2="-212" ${stk(13)}/><line x1="0" y1="-150" x2="0" y2="-212" stroke="#6B4A33" stroke-width="5" stroke-linecap="round"/><path d="M 0 -212 L 46 -199 L 0 -184 Z" fill="#8C2F2F" ${stk(4)}/><path d="M -150 0 C -110 -40 -40 -110 0 -150 C 40 -110 110 -40 150 0 Z" fill="${cor}" ${stk(6)}/><path d="M 2 -146 C 42 -106 108 -42 146 -3 L 2 -3 Z" fill="#000" opacity="0.14"/><path d="M -22 0 L 0 -84 L 22 0 Z" fill="#2A1D16" ${stk(5)}/>`);
  // lança fincada no chão
  const lanca = (x, y, s) => G(x, y, s, `<line x1="0" y1="0" x2="0" y2="-300" ${stk(11)}/><line x1="0" y1="0" x2="0" y2="-300" stroke="#8A6642" stroke-width="5"/><path d="M -12 -300 L 0 -350 L 12 -300 Z" fill="#B9BCC4" ${stk(4)}/>`);
  // fogueira com pedras, lenha, chama e brasas
  function fogueira(x, y, s, t) {
    let g = `<circle cx="0" cy="-60" r="260" fill="url(#jzGlow)" opacity="${r3(0.55 + 0.08 * Math.sin(t * 13))}"/>`;
    g += [-90, -50, 0, 50, 90].map((dx, i) => `<ellipse cx="${dx}" cy="${4 - (i % 2) * 6}" rx="30" ry="18" fill="#8A847A" ${stk(4)}/>`).join('');
    g += `<path d="M -80 -6 L 70 -40 M -70 -40 L 80 -6" ${stk(26)}/><path d="M -80 -6 L 70 -40 M -70 -40 L 80 -6" stroke="#6B4A33" stroke-width="16" stroke-linecap="round"/>`;
    for (let k = 0; k < 3; k++) {
      const ph = k * 2.1, h = 150 + 36 * Math.sin(t * 9 + ph) + 20 * Math.sin(t * 17 + ph * 2), dx = (k - 1) * 34 + Math.sin(t * 6 + ph) * 5;
      g += `<path d="M ${f1(dx - 40)} -20 C ${f1(dx - 44)} ${f1(-h * 0.5)} ${f1(dx - 6)} ${f1(-h * 0.7)} ${f1(dx + Math.sin(t * 8 + ph) * 8)} ${f1(-h)} C ${f1(dx + 10)} ${f1(-h * 0.66)} ${f1(dx + 44)} ${f1(-h * 0.5)} ${f1(dx + 40)} -20 Z" fill="#FF8A3C" ${stk(4.5)}/>`;
      g += `<path d="M ${f1(dx - 22)} -20 C ${f1(dx - 24)} ${f1(-h * 0.36)} ${f1(dx)} ${f1(-h * 0.5)} ${f1(dx + 2)} ${f1(-h * 0.66)} C ${f1(dx + 8)} ${f1(-h * 0.46)} ${f1(dx + 24)} ${f1(-h * 0.34)} ${f1(dx + 22)} -20 Z" fill="#FFD25A"/>`;
    }
    const r = rng(17);
    for (let i = 0; i < 8; i++) { const sp = 0.6 + r() * 0.5, ph = (t * sp + r()) % 1; g += `<circle cx="${f1((r() - 0.5) * 120 + Math.sin(t * 3 + i) * 14)}" cy="${f1(-40 - ph * 320)}" r="${f1(3 + r() * 3)}" fill="#FFD27A" opacity="${r3(1 - ph)}"/>`; }
    return G(x, y, s, g);
  }
  // fumaça que sobe de um pavio apagado
  const fumaca = (x, y, d, k = 1) => {
    let s = '';
    for (let i = 0; i < 3; i++) { const dd = d - i * 0.22; if (dd <= 0) continue; s += `<path d="M ${x} ${y} C ${f1(x - 20 + Math.sin(dd * 3 + i) * 34 * k)} ${f1(y - 70 - dd * 50 * k)} ${f1(x + 30 + Math.sin(dd * 2.4 + i) * 44 * k)} ${f1(y - 150 - dd * 90 * k)} ${f1(x - 10 + Math.sin(dd * 3.3 + i) * 34 * k)} ${f1(y - 250 - dd * 130 * k)}" fill="none" stroke="#B9B2BE" stroke-width="${f1((12 - i * 3) * k)}" stroke-linecap="round" opacity="${r3(0.6 * clamp(1 - dd / 2.4))}" filter="url(#jzBlur3)"/>`; }
    return s;
  };
  // a coroa de Jorão no chão, de lado
  const coroaChao = (x, y, s, rotc, gl) => `<ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(80 * s)}" ry="${f1(12 * s)}" fill="#000" opacity="0.3"/>` + G(x, y - 30 * s, s, crownSvg(COROA_J, gl), rotc);

  // ---------------------------------------------------------------- carro (com ou sem condutor)
  // como a biga do boneco-lib, mas o condutor é opcional e escolhe a mão das rédeas (rider.redea: 'R' | 'L' | 'nenhuma');
  // o.extra entra atrás do condutor (estandarte), o.passageiro é outro boneco no carro (coordenadas do carro)
  function bigaW(o) {
    const ph = o.gallop, t = o.t || 0, run = ph != null, cb = run ? Math.sin(ph * 2 + 1) * 4 : 0;
    const car = carro({ spin: o.spin || 0, fast: run && o.fast !== false });
    const hb = run ? Math.sin(ph * 2) * 7 : Math.sin(t * 1.7) * 1.5, nod = (run ? Math.sin(ph * 2 + 0.6) * 5 : Math.sin(t * 1.3) * 1.5) + (o.nod || 0);
    let bit = rotP([256, -306], [96, -250], nod); bit = [bit[0] + 350, bit[1] + hb];
    if (o.rear) bit = rotP(bit, [266, 0], -o.rear);
    let rider = '', rein = '';
    if (o.rider) {
      const r = o.rider, RS = 0.62, fx = 16, fy = -98 + cb;
      const aR = { bend: 1, hand: 'fist', to: [150, -236], ...(r.armR || {}) };
      const rd = fig({ x: fx, y: fy, s: RS, noShadow: true, t, ...r, armR: aR });
      if (r.redea !== 'nenhuma') {
        const mao = r.redea === 'L' ? ((r.armL && r.armL.to) || [-108, -128]) : aR.to, a = (r.lean || 0) * PI / 180, X = mao[0] * RS, Y = (mao[1] + (r.bob || 0)) * RS;
        const hn = [fx + X * Math.cos(a) - Y * Math.sin(a), fy + X * Math.sin(a) + Y * Math.cos(a)];
        rein = `<path d="M ${f1(hn[0])} ${f1(hn[1])} Q ${f1((hn[0] + bit[0]) / 2)} ${f1((hn[1] + bit[1]) / 2 + (run ? 18 : 44))} ${f1(bit[0])} ${f1(bit[1])}" fill="none" ${stk(5)}/>`;
      }
      rider = rd.tudo;
    } else rein = `<path d="M 118 -236 Q ${f1((118 + bit[0]) / 2)} ${f1(-70 + hb)} ${f1(bit[0])} ${f1(bit[1])}" fill="none" ${stk(5)}/>`;
    const pole = `<line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>`;
    const sombra = o.semSombra ? '' : `<ellipse cx="20" cy="4" rx="150" ry="18" fill="#000" opacity="0.16"/><ellipse cx="350" cy="4" rx="170" ry="18" fill="#000" opacity="0.16"/>`;
    const inner = sombra + `<g transform="translate(0 ${f1(cb)})">${car.tras}</g>` + pole + G(350, 0, 1, horse({ gallop: ph, t, rear: o.rear, col: o.col, nod: o.nod })) + rein + (o.extra || '') + (o.passageiro || '') + rider + `<g transform="translate(0 ${f1(cb)})">${car.frente}</g>`;
    return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(o.s * (o.flip ? -1 : 1))} ${r3(o.s)})">${inner}</g>`;
  }
  // de perto, no carro (de frente): o boneco grande, a borda do carro embaixo, as rédeas descendo para fora do quadro
  function noCarro(t, o) {
    const S = o.s || 1.65, cab = o.cab || 440, x = o.x, F = o.fig || {};
    const fo = { x, y: cab + 398 * S + (o.dy || 0), s: S, c: o.c, noShadow: true, t, bob: Math.sin(t * 2.4 + x) * 2.5, cloakWind: 0.15, ...F };
    fo.armL = { to: [-76, -168], hand: 'fist', ...(F.armL || {}) };
    fo.armR = { to: [76, -168], hand: 'fist', ...(F.armR || {}) };
    const jf = fig(fo), Y0 = cab + 385;
    const fr = `M ${x - 500} 1300 L ${x - 500} ${Y0 + 60} Q ${x} ${Y0 - 50} ${x + 500} ${Y0 + 60} L ${x + 500} 1300 Z`;
    let rim = `<path d="${fr}" fill="#8A6642" ${stk(9)}/><path d="${fr}" fill="url(#jzShBody)"/><path d="M ${x - 500} ${Y0 + 60} Q ${x} ${Y0 - 50} ${x + 500} ${Y0 + 60}" fill="none" stroke="#E4B750" stroke-width="16" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, px = x - 500 + 1000 * u, py = Y0 + 60 - 220 * u * (1 - u) + 36; rim += `<circle cx="${f1(px)}" cy="${f1(py)}" r="8" fill="#E4B750" ${stk(3)}/>`; }
    let red = '';
    if (o.redeas !== false) [fo.armL, fo.armR].forEach((a, i) => { if (a.hand !== 'fist' || a.solta) return; const h = [x + a.to[0] * S * (fo.flip ? -1 : 1), fo.y + (a.to[1] + fo.bob) * S]; red += `<path d="M ${f1(h[0])} ${f1(h[1])} Q ${f1(h[0] + (i ? 40 : -40))} ${f1(h[1] + 220)} ${f1(h[0] + (i ? 70 : -70))} 1300" fill="none" ${stk(9)}/>`; });
    return (o.fundo || '') + (o.atras || '') + jf.tras + jf.corpo + jf.ombros + jf.cabeca + rim + red + jf.bracoL + jf.bracoR + (o.frente || '');
  }
  // a vinha de Nabote espelhada: o palácio fica à direita (é para lá que Jorão foge e que Jeú aponta)
  const vinhaF = (t, o = {}) => flipX(1100, vinhaW(t, o));
  const fundoVinha = (t, bx, by, bz, o = {}) => `<g filter="url(#jzBlur7)">${cam(vinhaF(t, { hora: 'tarde', seca: 0.8, ...o }), bx, by, bz, 960 - bx, 540 - by)}</g>`;

  // ================================================================ 59 e 60. as duas lamparinas
  const LA = { x: 600, y: 704, s: 2.3 }, LJ = { x: 1180, y: 704, s: 2.3 };
  const chamaJ = [LJ.x + 94 * LJ.s, LJ.y - 72 * LJ.s];
  function scLamparinas(t) {
    const tA = w(59, 2), tD = w(60, 1);                                      // "cumpriu", "demorou"
    const fl = t > tA - 0.4 && t < tA ? 0.45 * Math.abs(Math.sin(t * 37)) * prog(t, tA - 0.4, tA) : 0;
    const apaga = clamp(fl + E.in(prog(t, tA, tA + 0.12)));
    let s = rect(-700, -600, 3320, 2300, '#1E1218');
    for (let r = 0; r < 8; r++) for (let c = 0; c < 18; c++) { const x = c * 170 - (r % 2) * 85 - 400, y = -60 + r * 100; s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="#2B1A22" opacity="0.8"/>`; }
    s += `<g filter="url(#jzBlur7)">${rect(80, -600, 140, 1400, '#2E1E22')}${rect(1760, -600, 140, 1400, '#2E1E22')}<path d="M 820 600 L 820 200 A 140 140 0 0 1 1100 200 L 1100 600 Z" fill="#161428"/><circle cx="1000" cy="230" r="34" fill="#F3EBD2" opacity="0.45"/></g>`;
    s += rect(-700, 700, 3320, 1000, '#3E2A20') + rect(-700, 700, 3320, 18, '#5A3E2C') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>`;
    [770, 860, 980].forEach((y, i) => { s += `<path d="M -700 ${y} C 200 ${y - 14 + i * 6} 1200 ${y + 16} 2620 ${y - 6}" stroke="#33221A" stroke-width="5" fill="none" opacity="0.7"/>`; });
    // a coroa de Acabe na almofada, ao lado da lamparina dele
    const glA = 0.3 * (1 - apaga) + 0.2 * Math.sin(t * 3) * (1 - apaga);
    s += `<ellipse cx="330" cy="708" rx="140" ry="24" fill="#000" opacity="0.35"/><path d="M 200 702 C 200 650 460 650 460 702 C 460 730 200 730 200 702 Z" fill="#4B3A6B" ${stk(5)}/><path d="M 222 690 C 300 674 360 674 438 690" stroke="#E4B750" stroke-width="5" fill="none"/>` + G(330, 676, 1.1, crownSvg(ACABE.gems, Math.max(0, glA)), -8);
    s += lamparina(LA.x, LA.y, LA.s, t, apaga);
    if (t > tA) s += fumaca(LA.x + 90 * LA.s, LA.y - 32 * LA.s, t - tA, 1.3);
    // apagou: o lado dele escurece
    s += escurece(0.42 * E.out(prog(t, tA, tA + 0.5)));
    // o lado dela: o pote de kohl, o pincel e o véu dobrado
    s += `<ellipse cx="1560" cy="708" rx="70" ry="12" fill="#000" opacity="0.35"/>` + potinho(1560, 704, 1.5) + `<line x1="1620" y1="698" x2="1720" y2="686" ${stk(13)}/><line x1="1620" y1="698" x2="1718" y2="686" stroke="#2A2030" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M 1700 708 C 1720 664 1790 652 1850 664 C 1910 674 1950 690 1960 708 Z" fill="#8E2F45" ${stk(5)}/><path d="M 1724 694 C 1790 676 1880 680 1946 700" stroke="#E4B750" stroke-width="5" fill="none"/>`;
    const firme = 0.12 * E.out(prog(t, tD - 0.3, tD + 0.3));
    s += `<circle cx="${f1(chamaJ[0])}" cy="${f1(chamaJ[1])}" r="${f1(260 + 40 * Math.sin(t * 5))}" fill="url(#jzGlow)" opacity="${r3(0.18 + firme)}"/>` + lamparina(LJ.x, LJ.y, LJ.s, t + 0.7, 0);
    // câmera: as duas; empurra na de Acabe; vai para a dela; mergulha na chama
    const p1 = E.inOut(prog(t, LIMITES[4], tA - 0.1)), p2 = E.inOut(prog(t, seg(60) - 0.55, seg(60) + 0.35)), p3 = E.in(prog(t, tD - 0.15, at(61)));
    const cx = lerp(lerp(lerp(960, 760, p1), 1300, p2), chamaJ[0], p3), cy = lerp(lerp(540, 570, p1), 560, p2), cy2 = lerp(cy, chamaJ[1], p3);
    const z = zl(p3, lerp(lerp(1.1, 1.26, p1), 1.38, p2), 4.6);
    return out(ctr(s, cx, cy2, z), { vig: 1.3 });
  }

  // ================================================================ 61 e 62. a chamada do app, numa mesa de hoje
  // A câmera sai da chama de uma lamparina igual, que está numa mesa de hoje, ao lado de uma Bíblia aberta e de um
  // celular com o peixe e o nome do app (como no cartão final). Sem telas nem números inventados.
  const LH = { x: 520, y: 772, s: 1.3 }, chamaH = [LH.x + 94 * LH.s, LH.y - 72 * LH.s];
  const CEL = { x: 1540, y: 420, w: 250, h: 450 };
  function caneca(x, y, t) {
    let s = `<ellipse cx="${x}" cy="${y + 4}" rx="96" ry="16" fill="#000" opacity="0.18"/>`;
    s += `<path d="M ${x + 64} ${y - 140} Q ${x + 134} ${y - 130} ${x + 62} ${y - 46}" fill="none" ${stk(18)}/><path d="M ${x + 64} ${y - 140} Q ${x + 134} ${y - 130} ${x + 62} ${y - 46}" fill="none" stroke="#F8F7F4" stroke-width="8"/>`;
    s += `<path d="M ${x - 72} ${y - 172} L ${x + 72} ${y - 172} L ${x + 64} ${y - 8} Q ${x} ${y + 8} ${x - 64} ${y - 8} Z" fill="#F8F7F4" ${stk(6)}/><path d="M ${x - 70} ${y - 116} L ${x + 69} ${y - 116}" stroke="#2383E2" stroke-width="12"/><ellipse cx="${x}" cy="${y - 172}" rx="72" ry="14" fill="#6B4A33" ${stk(5)}/>`;
    for (let i = 0; i < 3; i++) { const ph = (t * 0.45 + i / 3) % 1; s += `<path d="M ${x - 30 + i * 30} ${y - 190} q ${f1(-20 + Math.sin(t * 2 + i) * 14)} -50 0 -100 q ${f1(20 + Math.sin(t * 2.6 + i) * 10)} -50 0 -100" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="${r3(0.5 * Math.sin(ph * PI))}" transform="translate(0 ${f1(-ph * 60)})" filter="url(#jzBlur3)"/>`; }
    return s;
  }
  function biblia(t, pg) {
    let s = `<ellipse cx="1000" cy="910" rx="340" ry="28" fill="#000" opacity="0.2"/>`;
    s += `<path d="M 690 712 L 1000 740 L 1310 712 L 1334 888 L 1000 912 L 666 888 Z" fill="#6A2E2E" ${stk(6)}/>`;
    s += `<path d="M 712 700 Q 860 688 1000 724 L 1000 892 Q 860 862 694 872 Z" fill="#F6EFDF" ${stk(5)}/><path d="M 1288 700 Q 1140 688 1000 724 L 1000 892 Q 1140 862 1306 872 Z" fill="#F6EFDF" ${stk(5)}/>`;
    s += `<path d="M 1000 724 L 1000 892" stroke="#C9B89A" stroke-width="6"/>`;
    for (let i = 0; i < 6; i++) {
      const y = 728 + i * 24, k = i / 5;
      s += `<path d="M ${f1(730 - k * 6)} ${f1(y - 6 + k * 4)} Q 860 ${f1(y - 12 + k * 6)} 980 ${f1(y + 14 + k * 4)}" fill="none" stroke="#8A7A60" stroke-width="5" stroke-dasharray="16 6 24 6 10 6" opacity="0.7"/>`;
      s += `<path d="M ${f1(1270 + k * 6)} ${f1(y - 6 + k * 4)} Q 1140 ${f1(y - 12 + k * 6)} 1020 ${f1(y + 14 + k * 4)}" fill="none" stroke="#8A7A60" stroke-width="5" stroke-dasharray="20 6 12 6 22 6" opacity="0.7"/>`;
    }
    s += `<path d="M 996 892 L 986 966 L 1000 954 L 1014 968 L 1008 892 Z" fill="#2383E2" ${stk(3.5)}/>`;
    if (pg > 0 && pg < 1) {
      const e = E.inOut(pg), xe = lerp(1290, 710, e), lift = Math.sin(e * PI) * 70, xm = (1000 + xe) / 2;
      s += `<path d="M 1000 724 Q ${f1(xm)} ${f1(700 - lift)} ${f1(xe)} ${f1(700 - lift * 0.5)} L ${f1(xe)} ${f1(872 - lift * 0.5)} Q ${f1(xm)} ${f1(870 - lift)} 1000 892 Z" fill="#FBF6EA" ${stk(4.5)}/>`;
    }
    return s;
  }
  function celular(t, liga, tLiga, pulso) {
    const { x: X, y: Y0, w: Wc, h: Hc } = CEL;
    let s = `<ellipse cx="${X}" cy="${Y0 + Hc + 16}" rx="170" ry="18" fill="#000" opacity="0.2"/>`;
    s += `<path d="M ${X - 96} ${Y0 + Hc + 14} L ${X + 96} ${Y0 + Hc + 14} L ${X + 64} ${Y0 + Hc - 30} L ${X - 64} ${Y0 + Hc - 30} Z" fill="#9A9CA3" ${stk(5)}/>`;
    s += `<rect x="${X - Wc / 2}" y="${Y0}" width="${Wc}" height="${Hc}" rx="38" fill="#1E1F22" ${stk(6)}/>`;
    const sx = X - Wc / 2 + 14, sy = Y0 + 16, sw = Wc - 28, sh = Hc - 32, id = 'b5cel' + (UID++);
    s += `<clipPath id="${id}"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28"/></clipPath><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28" fill="#2A2B2F"/>`;
    s += `<g clip-path="url(#${id})"><path d="M ${sx - 20} ${sy + 160} L ${sx + 140} ${sy - 20} L ${sx + 200} ${sy - 20} L ${sx - 20} ${sy + 230} Z" fill="#FFFFFF" opacity="0.06"/>`;
    if (liga > 0) {
      s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="${C.paper}" opacity="${r3(liga)}"/>`;
      const nada = E.out(prog(t, tLiga, tLiga + 0.8)), fx = lerp(-300, 0, nada), wig = Math.sin((t - tLiga) * 9) * 7 * (1 - nada * 0.7), wm = E.out(prog(t, tLiga + 0.5, tLiga + 1.0));
      const k = 1 + 0.12 * Math.sin(prog(t, pulso, pulso + 0.42) * PI);
      s += `<g transform="translate(${X} ${Y0 + 210}) scale(${r3(k)}) translate(${-X} ${-(Y0 + 210)})">`;
      s += `<g transform="translate(${f1(X - 84 + fx)} ${Y0 + 120}) rotate(${f1(wig)} 84 42) scale(0.42)" opacity="${r3(liga)}">${fishGlyph(C.b500, C.paper)}</g>`;
      s += `<g transform="translate(${f1(X - 92 + (1 - wm) * 30)} ${Y0 + 248}) scale(0.283)" opacity="${r3(wm * liga)}">${wordmark(C.ink)}</g></g>`;
    }
    s += `</g><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="28" fill="none" stroke="#111" stroke-width="3"/><rect x="${X - 34}" y="${Y0 + 24}" width="68" height="14" rx="7" fill="#111"/>`;
    return s;
  }
  // mão de alguém de hoje: F é a ponta do dedo, d a direção do punho para o dedo
  function maoHoje(F, d, aperta = 0) {
    const [dx, dy] = d, nx = -dy, ny = dx, P = [F[0] - dx * 92, F[1] - dy * 92], Wr = [F[0] - dx * 150, F[1] - dy * 150], B = [Wr[0] - dx * 900, Wr[1] - dy * 900];
    const ln = (a, b, c, wd) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`;
    const sk = '#D7A577', sl = '#5C6B7E';
    let s = ln(B, Wr, OL, 112) + ln(B, Wr, sl, 98) + ln([Wr[0] - dx * 20, Wr[1] - dy * 20], [Wr[0] - dx * 34, Wr[1] - dy * 34], '#4A5868', 98);
    s += `<circle cx="${f1(P[0] - nx * 30)}" cy="${f1(P[1] - ny * 30)}" r="22" fill="${sk}" ${stk(5)}/>`;
    s += ln(P, [F[0] - dx * aperta * 6, F[1] - dy * aperta * 6], OL, 40) + ln(P, [F[0] - dx * aperta * 6, F[1] - dy * aperta * 6], sk, 28);
    s += `<circle cx="${f1(P[0])}" cy="${f1(P[1])}" r="54" fill="${sk}" ${stk(6)}/>` + [-1, 0, 1].map((k) => `<path d="M ${f1(P[0] + nx * k * 16 + dx * 20)} ${f1(P[1] + ny * k * 16 + dy * 20)} l ${f1(dx * 12)} ${f1(dy * 12)}" stroke="${OL}" stroke-width="4" opacity="0.45" stroke-linecap="round"/>`).join('');
    return s;
  }
  const setaBaixo = (x, y, k, op) => (op <= 0.01 ? '' : `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(k)})" opacity="${r3(op)}"><circle r="50" fill="${C.b500}" ${stk(5)}/><path d="M 0 -24 L 0 22 M -20 4 L 0 24 L 20 4" fill="none" stroke="${C.paper}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  function scApp(t) {
    const T0 = at(61), tLuz = T0 + 0.35, tPl = w(61, 16), tToque = tPl + 0.42, tPr = w(61, 21), tLink = seg(62), tDesc = w(62, 4);
    const luz = E.inOut(prog(t, tLuz, tLuz + 0.55));
    let s = rect(-700, -600, 3320, 2300, '#EDE4D6');
    for (let i = 0; i < 14; i++) s += `<line x1="${-300 + i * 190}" y1="-600" x2="${-300 + i * 190}" y2="640" stroke="#E2D8C8" stroke-width="6"/>`;
    // janela de dia
    s += `<rect x="40" y="20" width="480" height="520" rx="10" fill="#CFE6F8" ${stk(8)}/>` + cloud(((t * 16) % 640) - 60, 180, 0.9) + `<line x1="280" y1="20" x2="280" y2="540" ${stk(7)}/><line x1="40" y1="280" x2="520" y2="280" ${stk(7)}/>`;
    s += `<path d="M 60 540 L 500 540 L 760 1300 L -200 1300 Z" fill="url(#jzBeam)" opacity="0.4"/>`;
    // a mesa
    s += rect(-700, 640, 3320, 1000, '#C79A68') + rect(-700, 640, 3320, 16, '#D8AE7C') + `<line x1="-700" y1="640" x2="2620" y2="640" ${stk(6)}/>`;
    [700, 780, 880, 1010].forEach((y, i) => { s += `<path d="M -700 ${y} C 300 ${y - 10 + i * 4} 1300 ${y + 12} 2620 ${y - 4}" stroke="#B0855A" stroke-width="5" fill="none" opacity="0.7"/>`; });
    s += caneca(250, 790, t);
    s += `<g transform="translate(40 0)">` + biblia(t, prog(t, w(61, 13) - 0.1, w(61, 13) + 0.45)) + `</g>`;
    const liga = E.out(prog(t, tToque, tToque + 0.25));
    s += celular(t, liga, tToque, tPr);
    // a mão que acorda o celular
    const ent = E.out(prog(t, tPl - 0.2, tToque - 0.04)), sai = E.inOut(prog(t, tToque + 0.3, tToque + 0.85));
    if (ent > 0 && sai < 1) {
      const F0 = [CEL.x + 20, CEL.y + 250], d = [-0.72, -0.69], F = L2(L2([2350, 1250], F0, ent), [2400, 1300], sai), ap = Math.sin(prog(t, tToque - 0.05, tToque + 0.15) * PI);
      s += maoHoje([F[0] + 8 * ap, F[1] + 8 * ap], d, ap);
    }
    // "O link tá na descrição": uma seta azul discreta, ao lado do celular, apontando para baixo
    const sp = EZ.over(prog(t, tLink, tLink + 0.3)), quica = Math.abs(Math.sin((t - tLink) * 6.5)) * 18 * (t > tLink ? 1 : 0);
    s += setaBaixo(CEL.x + 250, CEL.y + 300 + quica, 0.9 * Math.max(0.01, sp), clamp(sp * 1.5));
    // escuro no começo (ainda dentro da história); a luz "acende" e a lamparina fica
    s += escurece(0.9 * (1 - luz), '#0E0A10');
    s += lamparina(LH.x, LH.y, LH.s, t + 0.7, 0);
    // câmera
    const p1 = E.inOut(prog(t, T0, T0 + 1.85)), p2 = E.inOut(prog(t, w(61, 7) - 0.1, w(61, 13) + 0.15)), p3 = E.inOut(prog(t, tPl - 0.1, w(61, 18) + 0.3)), p4 = E.out(prog(t, tPr - 0.05, tPr + 0.45)), p5 = prog(t, tLink, at(63));
    const c1 = L2(chamaH, [960, 560], p1), c2 = L2(c1, [1040, 690], p2), c3 = L2(c2, [1510, 640], p3);
    const z = zl(p1, LJ.s * 4.6 / LH.s, 1.0) * lerp(1, 1.28, p2) * lerp(1, 1.42 / 1.28, p3) * lerp(1, 1.1, p4) * lerp(1, 1.04, p5);
    return out(ctr(s, c3[0], c3[1], z), { vig: lerp(1.3, 0.7, luz) });
  }

  // ================================================================ 63. "Acabe morreu.": o carro dele volta vazio
  function scCarroVazio(t) {
    const T0 = at(63), T1 = wt(63, 'And') - 0.2, u = prog(t, T0, T1 + 0.4);
    let s = ceu('sangue', t, { solX: 1460, solY: 540 });
    s += hills(560, 80, 0.003, 71, '#7A3B33', 0, -700, 2620) + hills(640, 40, 0.005, 73, '#5F2E29', t * 4, -700, 2620);
    s += rect(-700, 700, 3320, 1000, '#6A3A30') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>` + `<path d="M -700 820 Q 960 790 2620 830 L 2620 900 Q 960 870 -700 900 Z" fill="#7E4A3A"/>`;
    s += passaros(t, 4, 120, 31, '#1E1014');
    const x = lerp(470, 690, u);
    s += rastro(x - 80, 868, t, { n: 5, len: 260, s: 0.55, rate: 0.7, c: '#8A5040' });
    // o estandarte roxo do rei, caído para trás
    const estandarte = `<line x1="-70" y1="-150" x2="-104" y2="-430" ${stk(11)}/><line x1="-70" y1="-150" x2="-104" y2="-430" stroke="#6B4A33" stroke-width="5"/><path d="M -104 -424 C ${f1(-150 + Math.sin(t * 2) * 6)} -420 ${f1(-190 + Math.sin(t * 2.4) * 8)} -390 ${f1(-206 + Math.sin(t * 2) * 6)} -340 L ${f1(-170 + Math.sin(t * 2.2) * 6)} -352 L ${f1(-160 + Math.sin(t * 1.8) * 6)} -300 C -140 -330 -116 -350 -100 -360 Z" fill="#4B3A6B" ${stk(5)}/><path d="M -110 -404 C -140 -398 -168 -380 -180 -356" stroke="#E4B750" stroke-width="6" fill="none"/>`;
    s += bigaW({ x, y: 880, s: 0.95, gallop: t * 4.4, spin: x / (72 * 0.95), t, col: '#5A4232', nod: 13, fast: false, extra: estandarte });
    s += `<g filter="url(#jzBlurH)" opacity="0.85">` + [0, 1, 2].map((i) => { const mx = (((i * 760 - t * 160) % 2280) + 2280) % 2280 - 300; return `<path d="M ${f1(mx)} 1100 q 30 -200 -30 -330 q 90 110 110 330 q 30 -180 100 -260 q -30 140 -10 260 Z" fill="#3E2220"/>`; }).join('') + `</g>`;
    return out(ctr(s, lerp(900, 980, u), 600, 1.04 + 0.05 * u), { vig: 1.3 });
  }

  // ================================================================ 63. "E ela continuou no palácio, agora como mãe do rei."
  // Jorão no trono; ela entra e põe a mão no ombro do filho.
  const JO = { x: 960, y: 880, s: 0.95 }, JZ_ = { x: 1240, y: 852, s: 0.93 };
  const ombroJorao = [JO.x + 84 * JO.s + 6, JO.y - 292 * JO.s + 14];
  function scMaeDoRei(t) {
    const T0 = wt(63, 'And') - 0.2, tE = wt(63, 'And'), tM = wt(63, 'now'), tMae = w(63, 12);
    let s = salaoW(t, { janelas: 'tarde', lampAcesa: true });
    const anda = E.inOut(prog(t, tE - 0.15, tE + 1.05)), xj = lerp(1760, JZ_.x, anda), andando = anda > 0.01 && anda < 0.99;
    const mao = EZ.over(prog(t, tM, tM + 0.32)), olha = E.inOut(prog(t, tM + 0.12, tM + 0.45)), cam2 = E.inOut(prog(t, tMae - 0.1, tMae + 0.5));
    const jo = fig({ ...JO, c: JORAO, t, bob: Math.sin(t * 2) * 2, tilt: lerp(0, -4, olha),
      face: { look: [lerp(0.15, 0.75, olha), lerp(0.1, -0.55, olha)], blink: piscar(t, 1.1), curve: lerp(-0.15, 0.1, olha), brow: [[-0.25, 0.3 + 0.2 * olha], [-0.25, 0.3 + 0.2 * olha]] },
      armL: { to: [-104, -140] }, armR: { to: [104, -140] } });
    const jzo = { x: xj, y: JZ_.y, s: JZ_.s, bob: andando ? 0 : Math.sin(t * 2.2) * 2 };
    const alvo = local(jzo, ombroJorao[0], ombroJorao[1]);
    const jz = fig({ ...jzo, c: JEZ, t, crown: true, walk: andando ? t * 10 : null, hx: -4 * mao, tilt: lerp(0, -5, mao) + 3 * cam2,
      face: { liner: [1, 1], lid: lerp(0.2, 0.42, mao), smirk: lerp(0.3, 1, mao), curve: lerp(0.15, 0.4, mao), look: [lerp(-0.85, 0.05, cam2), lerp(0.1, 0.25, cam2)], blink: piscar(t, 0.5), brow: [[0.15, 0.2], [-0.3, 0.3 + 0.4 * cam2]], ear: andando ? Math.sin(t * 10) * 9 : 0 },
      armL: mao > 0 ? { to: L2([-104, -132], alvo, mao), hand: 'open', front: true } : null, armR: { to: [108, -176] } });
    s += jz.sombra + jz.tras + jz.pes + jz.corpo + jz.ombros + jz.cabeca + jz.bracoR + jo.tudo + jz.bracoL;
    const u = prog(t, T0, at(64));
    return out(ctr(s, lerp(1010, 1100, u), lerp(610, 560, u), lerp(1.12, 1.26, E.inOut(u))), { vig: 1 });
  }

  // ================================================================ 64. "O filho dela reinou doze anos.": os dias passando na janela
  function janelaCeu(jx, dia, n) {
    const d = `M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z`, id = 'b5j' + (UID++);
    const ceuC = n > 0.5 ? '#1E2038' : '#BFE0F8';
    let g = `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="${jx - 130}" y="130" width="260" height="520" fill="#BFE0F8"/><rect x="${jx - 130}" y="130" width="260" height="520" fill="#1E2038" opacity="${r3(n)}"/>`;
    g += `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2A35E" stop-opacity="0"/><stop offset="1" stop-color="#F2A35E" stop-opacity="0.9"/></linearGradient><rect x="${jx - 130}" y="300" width="260" height="350" fill="url(#${id}g)" opacity="${r3(Math.sin(n * PI))}"/>`;
    const a = ((dia + 0.25) % 1), sol = a < 0.5, q = (a % 0.5) / 0.5, bx = jx - 150 + 300 * q, by = 600 - 330 * Math.sin(q * PI);
    g += sol ? `<circle cx="${f1(bx)}" cy="${f1(by)}" r="60" fill="#FFF3C4" opacity="0.5"/><circle cx="${f1(bx)}" cy="${f1(by)}" r="34" fill="#FFF3C4"/>` : `<circle cx="${f1(bx)}" cy="${f1(by)}" r="28" fill="#F3EBD2"/><circle cx="${f1(bx + 12)}" cy="${f1(by - 8)}" r="25" fill="${ceuC}"/>`;
    if (n > 0.4) g += [0, 1, 2, 3, 4].map((i) => `<circle cx="${jx - 90 + i * 45}" cy="${200 + (i % 2) * 70}" r="2.5" fill="#F3EEDC" opacity="${r3((n - 0.4) / 0.6)}"/>`).join('');
    return g + `</g><path d="${d}" fill="none" ${stk(8)}/>`;
  }
  function scDozeAnos(t) {
    const T0 = at(64), t0 = seg(64), t1 = fim(64), P = 0.6;
    const u = Math.max(0, t - t0) / P, dia = u % 1, n = t < t0 ? 0 : 0.5 - 0.5 * Math.cos(dia * 2 * PI);
    const k = t < t0 ? -1 : Math.floor(u * 2), r = rng(k * 7 + 31);
    let s = salaoW(t, { janelas: 'dia', lampAcesa: true });
    const pj = k < 0 ? 0 : k % 4, pz = k < 0 ? 0 : (k * 3 + 1) % 4;
    const bl = t < t0 + P ? null : lerp(-70, -16, prog(t, t0 + P, t1));
    const jc = bl == null ? JORAO : { ...JORAO, beard: true, beardLen: bl };
    const jx = JO.x + (k < 0 ? 0 : (r() - 0.5) * 18);
    const jo = fig({ x: jx, y: JO.y, s: JO.s, c: jc, t, bob: 0,
      face: { look: [[0.15, 0.1], [-0.6, 0.2], [0.2, 0.7], [0.7, -0.5]][pj], blink: 0, curve: [-0.1, -0.3, 0, 0.1][pj], lid: [0, 0.4, 0.2, 0][pj] },
      armL: { to: [[-104, -140], [-104, -140], [-60, -220], [-104, -140]][pj], front: pj === 2 }, armR: { to: [[104, -140], [40, -330], [60, -220], [104, -140]][pj], front: pj === 1 || pj === 2, hand: pj === 1 ? 'fist' : 'mitt' } });
    const jzo = { x: JZ_.x + (k < 0 ? 0 : (r() - 0.5) * 30), y: JZ_.y, s: JZ_.s, bob: 0 };
    const alvo = local(jzo, jx + 84 * JO.s + 6, ombroJorao[1]);
    const jz = fig({ ...jzo, c: JEZ, t, crown: true, tilt: [0, 4, -8, 0][pz], hx: [0, 0, -14, 0][pz],
      face: { liner: [1, 1], lid: 0.4, smirk: 1, curve: 0.35, look: [[0.05, 0.2], [-0.9, -0.2], [-0.8, 0.4], [1, -0.3]][pz], blink: 0, brow: [[0.15, 0.2], [-0.3, 0.6]] },
      armL: pz === 1 ? { to: [70, -180], front: true } : { to: alvo, hand: 'open', front: true }, armR: pz === 1 ? { to: [-70, -184], front: true } : { to: [108, -176] } });
    s += jz.sombra + jz.tras + jz.pes + jz.corpo + jz.ombros + jz.cabeca + jz.bracoR + jo.tudo + jz.bracoL;
    s += escurece(0.5 * n, '#0E0A24');
    s += janelaCeu(300, dia, n) + janelaCeu(1620, dia, n);
    // o tremor de exposição de quem filma o tempo passar
    const r2 = rng(Math.floor(t * 24));
    if (t > t0) s += `<rect x="-700" y="-600" width="3320" height="2300" fill="#FFF6DC" opacity="${r3(0.05 * r2())}"/>`;
    return out(ctr(s, 960, 540, 1.0 + 0.05 * prog(t, T0, at(65))), { vig: 1.1 });
  }

  // ================================================================ 65. o acampamento: o jovem profeta procura Jeú (2 Kings 9:4-5)
  const sentado = (o) => { const f = fig({ ...o, noShadow: true }); return f.tras + f.corpo + f.ombros + f.cabeca + f.bracoL + f.bracoR; };
  function acampamento(t) {
    let s = ceu('tarde', t, { solX: 1720, solY: 340 });
    s += hills(560, 60, 0.0028, 81, '#C8B48C', 0, -700, 2620) + hills(612, 36, 0.004, 83, '#B9A27A', 0, -700, 2620);
    s += rect(-700, 640, 3320, 1000, '#CDB38E') + `<line x1="-700" y1="640" x2="2620" y2="640" ${stk(6)}/>`;
    s += tenda(-120, 690, 1.15, '#C9B48E') + tenda(360, 650, 0.72, '#B8A07E') + tenda(1660, 664, 1.05, '#C9B48E') + tenda(2060, 650, 0.8, '#B8A07E');
    s += lanca(600, 660, 0.6) + lanca(640, 664, 0.6) + lanca(1430, 662, 0.62);
    [[720, 668, 0], [1500, 672, 1], [240, 676, 2]].forEach(([x, y, i]) => { s += figP(x, y, 0.4, SOLDADO(i + 3), t, { olhar: i - 1, bob: Math.sin(t * 2 + i) * 2, bracos: 1 }); });   // no figP, bracos 1 = braços abaixados
    const r = rng(41);
    for (let i = 0; i < 30; i++) { const x = -500 + r() * 2900, y = 670 + r() * 600, k = 0.5 + (y - 640) / 600; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 * k)}" ry="${f1(7 * k)}" fill="#B8A07E" ${stk(2.5 * k)}/>`; }
    return s;
  }
  function scProcura(t) {
    const T0 = at(65), tJv = w(65, 2), tPr = w(65, 5), tCh = w(65, 10), tJe = w(65, 11);
    let s = acampamento(t);
    // os comandantes reunidos em volta do fogo; Jeú sem o elmo (o elmo no tronco, ao lado)
    const conversa = Math.sin(t * 2.6);
    const vira = E.inOut(prog(t, tPr + 0.1, tPr + 0.45)), eu = EZ.over(prog(t, tCh + 0.05, tCh + 0.35));
    s += sentado({ x: 1020, y: 900, s: 0.74, c: SOLDADO(0), t, bob: Math.sin(t * 2 + 1) * 2, face: { look: [lerp(0.6, -0.9, vira), lerp(0, 0.1, vira)], blink: piscar(t, 0.4), curve: lerp(0.4, 0, vira), wide: 0.3 * vira }, armL: { to: [-90, -190] }, armR: { to: [90, -190] } }) + tronco(1020, 800, 300, 100);
    s += fogueira(1030, 950, 0.95, t);
    s += sentado({ x: 700, y: 1010, s: 0.86, c: SOLDADO(2), t, bob: Math.sin(t * 2.2) * 2, face: { look: [lerp(0.8 * (0.5 + 0.5 * conversa), -1, vira), 0], blink: piscar(t, 1.7), curve: lerp(0.5, -0.1, vira), wide: 0.35 * vira }, armL: { to: [-96, -176] }, armR: { to: [lerp(120, 96, vira), lerp(-250 + conversa * 20, -176, vira)], hand: 'open' } }) + tronco(700, 880, 330);
    const jeo = { x: 1360, y: 1010, s: 0.86, c: JEU_SEM, t, bob: Math.sin(t * 2.4) * 2 };
    s += sentado({ ...jeo, tilt: lerp(4, -4, vira), face: { look: [lerp(-0.7, -1, vira), lerp(0.1, -0.05, vira)], blink: piscar(t, 2.6), curve: lerp(0.45, 0, vira), brow: [[0, 0.5 * eu], [0, 0.5 * eu]], wide: 0.4 * eu }, armL: { to: [-96, -176] }, armR: eu > 0 ? { to: L2([96, -176], [30, -236], eu), hand: 'open', front: true } : { to: [96, -176] } }) + tronco(1360, 880, 330) + elmo(1540, 850, 0.5, 18);
    // o jovem profeta chega correndo, com o frasco
    const chega = E.out(prog(t, T0 + 0.2, tPr + 0.05)), jx = lerp(-260, 440, chega), corre = chega > 0.01 && chega < 0.97;
    const aponta = EZ.over(prog(t, tCh - 0.1, tCh + 0.18)), ofega = Math.sin(t * 9) * 6 * (1 - aponta) * (chega >= 0.97 ? 1 : 0);
    const look0 = kf(t, [[tPr, 0.4], [tPr + 0.25, 1, EZ.snap], [tPr + 0.7, 1], [tPr + 0.9, -0.4, EZ.snap], [tPr + 1.3, -0.4], [tPr + 1.45, 1, EZ.snap]]);
    s += fig({ x: jx, y: 915, s: 0.86, c: JOVEM, t, walk: corre ? t * 16 : null, lean: corre ? 9 : -2 * aponta, bob: ofega, hy: ofega,
      face: { look: [corre ? 1 : look0, 0], blink: piscar(t, 0.9), open: 0, curve: -0.1, brow: [[0.3, 0.3], [0.3, 0.3]], mouth: corre || ofega > 1 ? 'o' : null },
      armL: { to: [-100, -170], prop: (x, y) => frasco(x, y - 34, 1.1) }, armR: aponta > 0 ? { to: L2([108, -128], [215, -270], aponta), hand: 'point', l1: 104, l2: 100 } : null }).tudo;
    const p = E.inOut(prog(t, T0, tPr)), q = E.inOut(prog(t, tPr + 0.3, tCh - 0.2)), v = E.inOut(prog(t, tCh, at(66)));
    return out(ctr(s, lerp(lerp(620, 960, q), 1160, v), lerp(620, 600, q), lerp(lerp(1.12, 1.04, q), 1.2, v)), { vig: 1 });
  }

  // ================================================================ 66 e 67. dentro da casa: a unção, a luz, a sentença e a fuga
  const BARRO = { base: '#C9A77E', line: '#A88A62' };
  const PORTA = { x0: 220, x1: 500, y0: 330, y1: 860 };
  function casa(t, o = {}) {
    let s = muro(-700, -600, 2620, 860, BARRO, 101, 84);
    s += rect(-700, -600, 3320, 140, '#5A3E2C') + [-400, 0, 400, 800, 1200, 1600, 2000].map((x) => `<rect x="${x}" y="-480" width="70" height="560" fill="#6B4A33" ${stk(6)}/>`).join('');
    s += `<rect x="-700" y="40" width="3320" height="46" fill="#6B4A33" ${stk(6)}/>`;
    // janela alta à direita (o raio de luz entra por ela)
    s += `<path d="M 1380 360 L 1380 230 A 80 80 0 0 1 1540 230 L 1540 360 Z" fill="#F7E3B8" ${stk(7)}/><line x1="1433" y1="160" x2="1433" y2="360" ${stk(6)}/><line x1="1487" y1="160" x2="1487" y2="360" ${stk(6)}/><rect x="1364" y="356" width="192" height="24" rx="6" fill="#A88A62" ${stk(5)}/>`;
    // a porta: o vão claro de fora e a folha de madeira que gira na dobradiça da esquerda
    const ab = o.porta || 0, th = ab * PI / 2 * 0.95, { x0, x1, y0, y1 } = PORTA, wd = x1 - x0;
    s += `<rect x="${x0 - 30}" y="${y0 - 34}" width="${wd + 60}" height="${y1 - y0 + 34}" fill="#A88A62" ${stk(7)}/><rect x="${x0}" y="${y0}" width="${wd}" height="${y1 - y0}" fill="#FBE7C0"/><rect x="${x0}" y="${y0 + 330}" width="${wd}" height="${y1 - y0 - 330}" fill="#E0C79A"/>`;
    s += `<path d="M ${x0} ${y0 + 336} Q ${x0 + 120} ${y0 + 300} ${x1} ${y0 + 322} L ${x1} ${y0 + 346} L ${x0} ${y0 + 346} Z" fill="#D6BC8C"/>`;
    // o chão
    s += rect(-700, 860, 3320, 800, '#6E5038') + `<line x1="-700" y1="860" x2="2620" y2="860" ${stk(7)}/>`;
    [910, 990, 1110].forEach((y) => { s += `<line x1="-700" y1="${y}" x2="2620" y2="${y}" stroke="#5A3E2C" stroke-width="4" opacity="0.6"/>`; });
    if (ab > 0.02) s += `<path d="M ${x0} 860 L ${x1} 860 L ${x1 + 520} 1500 L ${x0 + 60} 1500 Z" fill="#FFF1CF" opacity="${r3(0.32 * Math.sin(th))}"/><rect x="-700" y="-600" width="3320" height="2300" fill="#FFF1CF" opacity="${r3(0.06 * Math.sin(th))}"/>`;
    const xe = x0 + wd * Math.cos(th), dz = Math.sin(th);
    s += `<path d="M ${x0} ${y0} L ${f1(xe)} ${f1(y0 - 26 * dz)} L ${f1(xe)} ${f1(y1 + 34 * dz)} L ${x0} ${y1} Z" fill="#7A5236" ${stk(6)}/>`;
    if (Math.cos(th) > 0.15) s += [0.33, 0.66].map((k) => `<line x1="${f1(x0 + (xe - x0) * k)}" y1="${f1(y0 - 26 * dz * k + 6)}" x2="${f1(x0 + (xe - x0) * k)}" y2="${f1(y1 + 34 * dz * k - 6)}" stroke="#5A3A22" stroke-width="5"/>`).join('') + `<circle cx="${f1(x0 + (xe - x0) * 0.86)}" cy="${f1(600 + 6 * dz)}" r="9" fill="#3A3A3E"/>`;
    // jarro e banquinho no canto
    s += jarroSvg(1800, 868, 1.5) + `<rect x="1600" y="770" width="140" height="22" rx="6" fill="#7A5236" ${stk(5)}/><rect x="1612" y="790" width="18" height="76" fill="#6B4A33" ${stk(4)}/><rect x="1710" y="790" width="18" height="76" fill="#6B4A33" ${stk(4)}/>`;
    return s;
  }
  // raio de luz da janela até (x, y), com o pó brilhando dentro
  function raio(t, op, x, y) {
    if (op <= 0.01) return '';
    return `<path d="M 1390 250 L 1530 250 L ${x + 260} ${y} L ${x - 260} ${y} Z" fill="url(#jzBeam)" opacity="${r3(op)}"/><path d="M 1420 250 L 1500 250 L ${x + 120} ${y} L ${x - 120} ${y} Z" fill="#FFF6DC" opacity="${r3(0.22 * op)}"/>` + OP(op, ciscos(t, x - 120, 260, 520, y - 260, 24, 13));
  }
  // o óleo: o fio que cai do frasco e as gotas que escorrem pela cabeça e pelo rosto
  function oleo(o, d, t) {
    let s = '';
    const top = pontoCab(o, [0, -96]);
    if (d > 0) {
      // brilho no cabelo molhado
      const g = pontoCab(o, [-18, -78]);
      s += `<ellipse cx="${f1(g[0])}" cy="${f1(g[1])}" rx="${f1(40 * o.s)}" ry="${f1(14 * o.s)}" fill="#FFF3C4" opacity="${r3(0.55 * clamp(d * 2))}" transform="rotate(-18 ${f1(g[0])} ${f1(g[1])})"/>`;
      const r = rng(77);
      for (let i = 0; i < 7; i++) {
        const sx = (r() - 0.5) * 170, v = 60 + r() * 50, ph = ((d * v / 100 + r()) % 1), py = -80 + ph * 200;
        if (Math.abs(sx) > 96 && py < 0) continue;
        const p = pontoCab(o, [sx * (py < 20 ? 1 : 0.8), py]);
        s += `<path d="M ${f1(p[0])} ${f1(p[1] - 14 * o.s)} C ${f1(p[0] - 7 * o.s)} ${f1(p[1])} ${f1(p[0] - 7 * o.s)} ${f1(p[1] + 8 * o.s)} ${f1(p[0])} ${f1(p[1] + 9 * o.s)} C ${f1(p[0] + 7 * o.s)} ${f1(p[1] + 8 * o.s)} ${f1(p[0] + 7 * o.s)} ${f1(p[1])} ${f1(p[0])} ${f1(p[1] - 14 * o.s)} Z" fill="#F2C84E" ${stk(3 * o.s)} opacity="${r3(0.95 * (1 - ph * 0.4))}"/>`;
      }
    }
    return { s, top };
  }
  const JV = { x: 820, y: 880, s: 1.0 }, JE = { x: 1100, y: 880, s: 1.0 };
  function scChamou(t) {
    const T0 = at(66), T1 = w(66, 6) - 0.3, tF = T1 - 0.5;
    const fecha = E.in(prog(t, tF, tF + 0.22)), porta = 1 - fecha, [sx, sy] = tremor(t, tF + 0.22, 10, 0.3);
    let s = casa(t, { porta });
    // o rapaz segura a porta, olha para fora e fecha; Jeú entra, desconfiado, com o elmo na mão
    const vx = 640, aceno = Math.sin(t * 12) * (t < T0 + 0.7 ? 1 : 0), espia = kf(t, [[tF - 0.4, 0], [tF - 0.25, 1, EZ.snap], [tF + 0.3, 1], [tF + 0.45, 0.2, EZ.snap]]);
    const jvo = { x: vx, y: 860, s: 0.95, bob: Math.sin(t * 2.6) * 2 };
    const borda = [PORTA.x0 + (PORTA.x1 - PORTA.x0) * Math.cos(porta * PI / 2 * 0.95), 610];
    const empurra = prog(t, tF - 0.3, tF);
    s += fig({ ...jvo, c: JOVEM, t, lean: -4 * espia, face: { look: [lerp(-0.2, -1, espia) + (t < T0 + 0.7 ? 0.8 : 0) * (1 - espia), 0.1], blink: piscar(t, 2.2), curve: -0.1, brow: [[0.2, 0.5 * espia], [0.2, 0.5 * espia]] },
      armL: empurra > 0 ? { to: L2([-110, -150], local(jvo, borda[0] + 20, borda[1]), E.out(empurra)), hand: 'open', l1: 110, l2: 104 } : { to: [-110, -150] },
      armR: t < T0 + 0.8 ? { to: [160 + aceno * 14, -300 + aceno * 18], hand: 'open' } : { to: [100, -150], prop: (x, y) => frasco(x, y - 30, 1.1) } }).tudo;
    const ent = E.inOut(prog(t, T0 + 0.05, T1 - 0.25)), anda = ent > 0.01 && ent < 0.99;
    s += fig({ x: lerp(340, 1120, ent), y: 900, s: 1.0, c: JEU_SEM, t, walk: anda ? t * 9 : null, lean: anda ? 3 : 0,
      face: { look: [kf(t, [[T0, -0.5], [T0 + 0.5, -0.9], [T0 + 1.0, 0.6, EZ.snap], [T1, -0.8, EZ.snap]]), -0.1], blink: piscar(t, 1.2), brow: [[0.5, 0], [0.2, 0.4]], curve: -0.2 },
      armR: { to: [116, -150] }, armL: { to: [-112, -140] } }).tudo;
    return out(ctr(s, lerp(700, 800, prog(t, T0, T1)), 570, 1.12 + 0.04 * prog(t, T0, T1), sx, sy), { vig: 1.05 });
  }
  // a pose dos dois na unção (vale para os três planos de dentro da casa)
  const poseJeu = (t, curva) => ({ x: JE.x, y: JE.y, s: JE.s, hx: -26 * curva, hy: 58 * curva, tilt: -13 * curva, bob: Math.sin(t * 2.4) * 2 * (1 - curva) });
  function scUncao(t) {
    const T0 = w(66, 6) - 0.3, tD = w(66, 6), tO = w(66, 7), tDele = w(66, 10);
    let s = casa(t, { porta: 0 });
    const ergue = EZ.over(prog(t, T0 + 0.05, tD + 0.02)), inclina = E.inOut(prog(t, tD - 0.04, tD + 0.3)), volta = E.inOut(prog(t, tDele + 0.25, tDele + 0.6));
    const curva = E.inOut(prog(t, T0, tD - 0.05)) * (1 - 0.25 * volta);
    const jeo = poseJeu(t, curva), pour = inclina * (1 - volta), dO = Math.max(0, t - (tD + 0.12));
    const ol = oleo(jeo, dO, t);
    s += fig({ ...jeo, c: JEU_SEM, t, face: { blink: pour > 0.3 || volta > 0 ? 1 : piscar(t, 1.6), brow: [[-0.2, 0.3], [-0.2, 0.3]], curve: 0, look: [-0.4, 0.6] },
      armL: { to: [-104, -150] }, armR: { to: [110, -150] } }).tudo;
    s += ol.s;
    // o rapaz, na ponta dos pés, ergue o frasco sobre a cabeça de Jeú e inclina
    const ang = lerp(0, 125, inclina) * (1 - volta), spout = [ol.top[0] + 6, ol.top[1] - 46];
    const mao = [spout[0] - Math.sin(ang * PI / 180) * 62 * 1.15, spout[1] + Math.cos(ang * PI / 180) * 62 * 1.15];
    const jvo = { x: JV.x, y: JV.y, s: JV.s, bob: -26 * ergue };
    const alvo = L2([104, -150], local(jvo, mao[0], mao[1]), ergue);
    s += fig({ ...jvo, c: JOVEM, t, face: { look: [0.8, -0.6 * ergue], blink: piscar(t, 0.6), brow: [[0.4, 0.4], [0.4, 0.4]], curve: 0.1 }, armL: { to: [-104, -150] }, armR: { to: alvo, hand: 'fist', l1: 116, l2: 112 } }).tudo;
    const mw = [jvo.x + alvo[0] * jvo.s, jvo.y + (alvo[1] + jvo.bob) * jvo.s];
    s += frasco(mw[0], mw[1], 1.15, ang);
    if (pour > 0.55) {
      const sp = [mw[0] + Math.sin(ang * PI / 180) * 62 * 1.15, mw[1] - Math.cos(ang * PI / 180) * 62 * 1.15], wob = Math.sin(t * 30) * 3;
      s += `<path d="M ${f1(sp[0])} ${f1(sp[1])} Q ${f1(sp[0] + 4 + wob)} ${f1((sp[1] + ol.top[1]) / 2)} ${f1(ol.top[0] + wob)} ${f1(ol.top[1] + 4)}" fill="none" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M ${f1(sp[0])} ${f1(sp[1])} Q ${f1(sp[0] + 4 + wob)} ${f1((sp[1] + ol.top[1]) / 2)} ${f1(ol.top[0] + wob)} ${f1(ol.top[1] + 4)}" fill="none" stroke="#F2C84E" stroke-width="8" stroke-linecap="round"/>`;
    }
    return out(ctr(s, 990, 560, 1.28 + 0.06 * prog(t, T0, wt(66, 'and') + 0.6)), { vig: 1.05 });
  }
  function scRei(t) {
    const T0 = w(66, 12) - 0.12, tDeus = w(66, 13), tRei = w(66, 17);
    let s = casa(t, { porta: 0 });
    const jeo = poseJeu(t, 0.75 * (1 - E.inOut(prog(t, tDeus, tDeus + 0.6)))), luz = E.out(prog(t, tDeus - 0.1, tDeus + 0.5));
    const abre = E.inOut(prog(t, tDeus + 0.25, tDeus + 0.7)), arregala = EZ.over(prog(t, tRei - 0.1, tRei + 0.25));
    const ol = oleo(jeo, Math.max(0, t - (w(66, 6) + 0.12)), t);
    s += fig({ x: JV.x, y: JV.y, s: JV.s, c: JOVEM, t, bob: Math.sin(t * 2.6) * 2, face: { look: [0.9, -0.3], blink: piscar(t, 0.6), brow: [[0.5, 0.3], [0.5, 0.3]], curve: 0.05 }, armL: { to: [-104, -150] }, armR: { to: [112, -146], prop: (x, y) => frasco(x, y - 30, 1.15, 10) } }).tudo;
    s += fig({ ...jeo, c: JEU_SEM, t, face: { blink: 1 - abre, wide: 0.15 + 0.75 * arregala, brow: [[-0.3, 0.3 + 0.6 * arregala], [-0.3, 0.3 + 0.6 * arregala]], curve: -0.1, mouth: arregala > 0.4 ? 'o' : null, look: [lerp(-0.4, 0.5, abre), lerp(0.6, -0.8, abre)] },
      armL: { to: [-104, -150] }, armR: { to: [110, -150] } }).tudo;
    s += ol.s + raio(t, 0.75 * luz, 1110, 1100);
    const hd = pontoCab(jeo, [0, 0]), p = E.inOut(prog(t, T0, at(67)));
    return out(ctr(s, lerp(hd[0] - 60, hd[0] - 20, p), hd[1] + 30, zl(p, 1.75, 2.1)), { vig: 1.15 });
  }
  function scNinguem(t) {
    const T0 = at(67), tDet = w(67, 5), tNin = w(67, 9), tFim = fim(67), tSai = tFim - 0.28, tSlam = at(68) - 0.16;
    const abre = EZ.snap(prog(t, tSai + 0.08, tSai + 0.2)), bate = E.in(prog(t, tSlam - 0.1, tSlam)), porta = abre * (1 - bate);
    const [sx, sy] = tremor(t, tSlam, 14, 0.3);
    let s = casa(t, { porta });
    const jeo = poseJeu(t, 0.15);
    const ol = oleo(jeo, Math.max(0, t - (w(66, 6) + 0.12)), t);
    // Jeú parado, o óleo escorrendo
    const pisca = t > tSlam ? kf(t, [[tSlam + 0.02, 0], [tSlam + 0.06, 1], [tSlam + 0.12, 0]]) : piscar(t, 1.4);
    s += fig({ ...jeo, c: JEU_SEM, t, face: { wide: 0.75, brow: [[-0.4, 0.8], [-0.4, 0.8]], curve: -0.2, blink: pisca, look: [t < tSai ? -0.6 : kf(t, [[tSai, -0.6], [tSai + 0.15, -1, EZ.snap]]), 0], sweat: t > tNin },
      armL: { to: [-104, -150] }, armR: { to: [110, -150] } }).tudo;
    s += ol.s;
    // o rapaz repete a sentença: aponta a janela (Jezreel), ergue um dedo no "detalhe", fala a última parte e foge
    const sai = prog(t, tSai, tSai + 0.38), corre = sai > 0 && sai < 1, xv = lerp(JV.x, 300, E.in(sai));
    const inclina = E.inOut(prog(t, tNin - 0.3, tNin)), dedo = EZ.over(prog(t, tDet - 0.05, tDet + 0.22)), janela = EZ.over(prog(t, T0 + 0.25, T0 + 0.5)) * (1 - dedo);
    const boca = falaEntre(t, tNin, tFim), wag = Math.sin(t * 14) * 10 * prog(t, tNin, tNin + 0.2) * (1 - prog(t, tSai - 0.1, tSai));
    const jvo = { x: xv, y: JV.y, s: JV.s, bob: Math.sin(t * 2.6) * 2 };
    // a mão direita segura o ombro de Jeú; a esquerda ergue o dedo no "detalhe" e balança na fala
    const ombro = [JE.x - 84 * JE.s + 10, JE.y - 292 * JE.s + 30], segura = janela > 0 || dedo > 0 ? Math.max(janela, 1) : 0;
    const armR = corre ? null : { to: L2([104, -150], local(jvo, ombro[0], ombro[1]), E.out(prog(t, T0 + 0.25, T0 + 0.5))), hand: 'open', front: true, l1: 108, l2: 104 };
    const armL = corre ? null : dedo > 0 ? { to: [lerp(-104, -150, dedo) + wag, lerp(-150, -450, dedo)], hand: 'point', front: true, l1: 106, l2: 102 } : { to: [-104, -150], prop: (x, y) => frasco(x, y - 30, 1.15) };
    const op = 1 - prog(t, tSai + 0.26, tSai + 0.38);
    if (op > 0.01) s += OP(op, fig({ ...jvo, c: JOVEM, t, walk: corre ? t * 22 : null, lean: corre ? -10 : 3 * inclina, hx: 6 * inclina, hy: 6 * inclina + boca * 5, tilt: 4 * inclina,
      face: { look: corre ? [-1, 0] : [0.9, -0.3], blink: piscar(t, 0.6), brow: [[0.9, 0.2], [0.9, 0.2]], curve: -0.3, open: boca, mw: 26, wide: 0.3 * inclina },
      armL, armR }).tudo);
    if (corre) s += frasco(xv - 40, JV.y - 150, 1.0, -30);
    if (corre) s += riscos(t, { seed: 4, n: 6, y0: 420, y1: 820, sp: 2600, op: 0.35, c: '#FFF6DC' });
    const p = E.inOut(prog(t, T0, tSai)), q = E.inOut(prog(t, tSai, tSai + 0.3));
    return out(ctr(s, lerp(lerp(940, 960, p), 820, q), 560, lerp(1.2, 1.3, p) - 0.08 * q, sx, sy), { vig: 1.05 });
  }

  // ================================================================ 68. "Jeú foi pra Jezreel."
  function scCorrida(t) {
    const T0 = at(68), T1 = wt(68, 'And') - 0.2, u = prog(t, T0, T1), ph = t * 15;
    let s = `<rect x="-700" y="-600" width="3320" height="2300" fill="url(#jzSkyGold)"/><circle cx="1460" cy="300" r="330" fill="url(#jzGlowW)" opacity="0.6"/><circle cx="1460" cy="300" r="74" fill="#FFF6D6"/>`;
    s += cloud(((300 - t * 40) % 2400 + 2400) % 2400 - 300, 200, 1.0, '#FFF4E4', '#EBCFB0') + cloud(((1500 - t * 28) % 2400 + 2400) % 2400 - 300, 120, 0.7, '#FFF4E4', '#EBCFB0');
    s += hills(600, 80, 0.0028, 41, '#DDB58C', t * 70, -700, 2620) + jezreel(lerp(1700, 1520, u), 640, lerp(0.42, 0.55, u), t) + hills(660, 50, 0.0042, 43, '#CFA273', t * 170, -700, 2620);
    s += passaros(t, 4, 160, 7);
    for (let i = 0; i < 4; i++) { const x = (((i * 700 + 300 - t * 760) % 2800) + 2800) % 2800 - 500; s += palmeira(x, 730, 0.62 + (i % 2) * 0.1, t + i); }
    s += rect(-700, 700, 3320, 1000, 'url(#jzAreia)') + rect(-700, 740, 3320, 110, '#F0E0C2') + `<line x1="-700" y1="700" x2="2620" y2="700" stroke="#B89870" stroke-width="5"/>`;
    s += riscos(t, { seed: 5, n: 14, y0: 750, y1: 840, sp: 2600, c: '#CDB088', op: 0.9 }) + riscos(t, { seed: 9, n: 10, y0: 880, y1: 1080, sp: 3300, c: '#C2A27A', op: 0.7 });
    const chic = Math.sin(t * 9), bx = 520 + Math.sin(t * 2.2) * 16, by = 880;
    s += rastro(bx - 70, by - 24, t, { n: 10, len: 640, s: 1.0, rate: 2.2 });
    s += bigaW({ x: bx, y: by, s: 0.95, gallop: ph, spin: t * 26, t,
      rider: { c: JEU, lean: 7, cloakWind: 0.9, face: { brow: [[1, 0], [1, 0]], open: 0, curve: -0.3, look: [0.8, 0], plume: -14 + Math.sin(t * 20) * 4 }, armR: { to: [150, -240] },
        armL: { to: [-150 + chic * 30, -470 + Math.abs(chic) * 30], hand: 'fist', back: true, l1: 104, l2: 100, prop: (x, y) => `<path d="M ${f1(x)} ${f1(y)} q ${f1(-40 + chic * 70)} -170 ${f1(-250 + chic * 80)} ${f1(-120 + chic * 110)}" fill="none" ${stk(6)}/>` } } });
    s += riscos(t, { seed: 13, n: 9, y0: 260, y1: 700, sp: 2100, op: 0.4 });
    let mato = '';
    for (let i = 0; i < 6; i++) { const x = (((i * 520 - t * 3600) % 3100) + 3100) % 3100 - 600; mato += `<path d="M ${f1(x)} 1130 q 30 -200 -30 -330 q 90 110 110 330 q 30 -180 100 -260 q -30 140 -10 260 Z" fill="#7E8A4A"/>`; }
    s += `<g filter="url(#jzBlurH)" opacity="0.9">${mato}</g>`;
    return out(ctr(s, 960, 560, 1.0 + 0.05 * u, 0, Math.sin(ph * 2) * 5), { vig: 0.9 });
  }
  // "E o rei, filho de Jezabel, saiu ao encontro dele." Jorão sai de Jezreel no carro dele; ao longe, a poeira de Jeú
  function scJoraoSai(t) {
    const T0 = wt(68, 'And') - 0.2, tRei = w(68, 6), tSaiu = w(68, 9), u = prog(t, T0, at(69));
    let s = ceu('tarde', t, { solX: 380, solY: 300 }) + hills(640, 50, 0.003, 51, '#D2B48C', 0, -700, 2620);
    s += jezreel(1460, 690, 1.65, t, { janela: 0.6 });
    s += rect(-700, 700, 3320, 1000, '#D9BE90') + `<line x1="-700" y1="700" x2="2620" y2="700" ${stk(6)}/>` + `<path d="M -700 760 Q 960 740 2620 780 L 2620 900 Q 960 860 -700 880 Z" fill="#E6CFA4"/>`;
    // a poeira de Jeú lá no horizonte, à esquerda
    const pv = prog(t, tSaiu - 0.6, at(69));
    if (pv > 0) s += rastro(lerp(-120, 60, pv), 690, t, { n: 7, len: 160, s: 0.32, rate: 1.4, dir: -1, c: '#E8D2AE' }) + `<g filter="url(#jzSil)">${bigaW({ x: lerp(-120, 60, pv), y: 694, s: 0.12, gallop: t * 15, spin: t * 26, t, rider: { c: JEU } })}</g>`;
    const ch = E.out(prog(t, tRei - 0.35, tSaiu + 0.4)), x = lerp(2360, 1180, ch), roda = ch < 0.995;
    s += rastro(x + 60, 860, t, { n: 7, len: 380, s: 0.8, rate: 1.8, dir: 1 });
    const ve = E.inOut(prog(t, tSaiu + 0.1, tSaiu + 0.5));
    s += bigaW({ x, y: 880, s: 0.85, flip: true, gallop: roda ? t * 12 : t * 5, spin: (2360 - x) / (72 * 0.85), t, col: '#8A6A52',
      rider: { c: JORAO_V, lean: 4, cloakWind: 0.5, face: { look: [0.9, lerp(0, -0.2, ve)], lid: 0.35 * ve, brow: [[0.2 + 0.4 * ve, 0.3], [0.2 + 0.4 * ve, 0.3]], curve: -0.25, blink: piscar(t, 0.8) } } });
    return out(ctr(s, lerp(1240, 900, E.inOut(u)), 580, 1.02 + 0.06 * u), { vig: 0.95 });
  }

  // ================================================================ 69 a 75. na vinha que foi de Nabote
  const XJ = 420, XR = 1500, YJ = 892, YR = 884, SC = 0.62;                // onde os carros param
  const riderJeu = (t, o = {}) => ({ c: JEU, cloakWind: 0.2, ...o, face: { brow: [[0.9, 0], [0.9, 0]], curve: -0.3, look: [1, 0], blink: piscar(t, 1.3), ...(o.face || {}) } });
  const riderJorao = (t, o = {}) => ({ c: JORAO_V, ...o, face: { look: [1, 0], brow: [[0.3, 0.3], [0.3, 0.3]], curve: -0.2, blink: piscar(t, 0.8), ...(o.face || {}) } });
  function scEncontro(t) {
    const T0 = at(69), pj = E.out(prog(t, T0, T0 + 1.2)), pr = E.out(prog(t, T0 + 0.15, T0 + 1.35));
    const xj = lerp(-560, XJ, pj), xr = lerp(2500, XR, pr), rj = pj < 0.995, rr = pr < 0.995;
    const rearJ = kf(t, [[T0 + 1.0, 0], [T0 + 1.25, 13, E.out], [T0 + 1.75, 0]]), rearR = kf(t, [[T0 + 1.15, 0], [T0 + 1.4, 11, E.out], [T0 + 1.9, 0]]);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    if (rj) s += rastro(xj - 60, YJ - 20, t, { n: 7, len: 420, s: 0.75, rate: 2 });
    if (rr) s += rastro(xr + 60, YR - 20, t, { n: 7, len: 420, s: 0.75, rate: 2, dir: 1 });
    [[XJ + 260, T0 + 1.15], [XR - 260, T0 + 1.3]].forEach(([px, t0]) => { if (t > t0 && t < t0 + 1.2) for (let i = 0; i < 5; i++) s += puff(px + (i - 2) * 70, YJ - 14 - (t - t0) * 40, 26 + (t - t0) * 50 + i * 4, 0.6 * (1 - prog(t, t0, t0 + 1.2)), t, i); });
    s += bigaW({ x: xj, y: YJ, s: SC, gallop: rj ? t * 14 : null, spin: (xj + 560) / (72 * SC), rear: rearJ, t, fast: pj < 0.7, rider: riderJeu(t, { cloakWind: rj ? 0.8 : 0.2, lean: rj ? 5 : kf(t, [[T0 + 1.2, -8], [T0 + 1.6, 0]]) }) });
    s += bigaW({ x: xr, y: YR, s: SC * 0.97, flip: true, gallop: rr ? t * 13 : null, spin: (2500 - xr) / (72 * SC), rear: rearR, t, fast: pr < 0.7, col: '#8A6A52', rider: riderJorao(t, { lean: rr ? 4 : 0, face: { look: [1, 0], lid: 0.2 } }) });
    return out(ctr(s, lerp(900, 960, pj), 700, lerp(1.14, 1.24, E.inOut(prog(t, T0, at(70))))), { vig: 1 });
  }
  // de perto: Jorão pergunta; Jeú responde; Jorão entende
  function scPaz(t) {
    const a = seg(70), b = fim(70), boca = bocaDe(t, 70), u = prog(t, at(70), at(71));
    const s = noCarro(t, { c: JORAO_V, x: 1150, fundo: fundoVinha(t, 820, 640, 1.7), fig: { hy: boca * 5, tilt: lerp(3, -2, u), face: { look: [-0.85, 0.05], lid: 0.3, brow: [[0.5, 0.1], [-0.2, 0.6]], curve: -0.15, open: boca, mw: 25, blink: piscar(t, 0.3) }, armR: { to: [76, -168] } } });
    return out(ctr(s, lerp(1110, 1140, u), 520, lerp(1.02, 1.08, u)), { vig: 1.1 });
  }
  function scResposta(t) {
    const T0 = at(71), boca = bocaDe(t, 71), tId = w(71, 8), u = prog(t, T0, wt(71, 'your') - 0.18);
    const punho = EZ.over(prog(t, T0 + 0.25, T0 + 0.5)), aponta = EZ.over(prog(t, tId - 0.15, tId + 0.12)), sac = Math.sin(t * 16) * 8 * punho * (1 - aponta);
    const [sx, sy] = tremor(t, tId - 0.02, 8, 0.3);
    const armR = aponta > 0 ? { to: L2([150 + sac, -430], [250, -470], aponta), hand: 'point', l1: 112, l2: 106 } : punho > 0 ? { to: [150 + sac, lerp(-168, -430, punho)], hand: 'fist', l1: 112, l2: 106, solta: true } : { to: [76, -168] };
    const s = noCarro(t, { c: JEU, x: 760, fundo: fundoVinha(t, 1380, 620, 1.55), atras: aponta > 0 ? raios(t, 760, 440, { op: 0.18, n: 14, r0: 520 }) : '',
      fig: { hy: boca * 6, hx: 6 * punho, tilt: -3 + 4 * aponta, cloakWind: 0.2 + 0.2 * punho, face: { look: [0.85 - 0.3 * aponta, -0.1 - 0.3 * aponta], brow: [[1.15, 0], [1.15, 0]], curve: -0.4, mw: 32, open: Math.max(boca, t > seg(71) && t < fim(71) ? 0.12 : 0), blink: piscar(t, 1.9) }, armR } });
    return out(ctr(s, lerp(800, 840, u), 520, lerp(1.04, 1.14, E.inOut(u)), sx, sy), { vig: 1.1 });
  }
  function scEntende(t) {
    const T0 = wt(71, 'your') - 0.18, tM = w(71, 14), u = prog(t, T0, at(72));
    const medo = E.out(prog(t, tM - 0.05, tM + 0.3)), olhaTras = kf(t, [[tM + 0.35, 0], [tM + 0.5, 1, EZ.snap], [tM + 0.85, 1], [tM + 1.0, 0, EZ.snap]]), puxa = E.inOut(prog(t, at(72) - 0.35, at(72)));
    const treme = Math.sin(t * 40) * 3 * medo;
    const s = noCarro(t, { c: JORAO_V, x: 1150, fundo: fundoVinha(t, 820, 640, 1.7), fig: { hx: treme, hy: 10 * medo, tilt: lerp(0, 6, medo) - 10 * olhaTras, face: { look: [lerp(-0.85, -0.6, medo) + 1.6 * olhaTras, lerp(0.05, -0.1, medo)], wide: 0.75 * medo, brow: [[-0.7 * medo, 0.6 * medo], [-0.7 * medo, 0.6 * medo]], curve: -0.5 * medo, mouth: medo > 0.5 ? 'o' : null, sweat: medo > 0.3, blink: medo > 0.2 ? 0 : piscar(t, 0.3) },
      armL: { to: [-76 + 30 * puxa, -168 - 40 * puxa] }, armR: { to: [76 + 30 * puxa, -168 - 40 * puxa] } } });
    return out(ctr(s, 1150, 500, lerp(1.1, 1.2, E.out(prog(t, tM - 0.05, tM + 0.4)))), { vig: 1.2 });
  }
  // 72. "O rei deu meia-volta e fugiu." A poeira esconde a volta; ele sai a galope para a cidade (à direita)
  function scMeiaVolta(t) {
    const T0 = at(72), tV = T0 + 0.55, foge = E.in(prog(t, tV + 0.1, w(72, 5) + 0.5));
    const rearR = kf(t, [[T0 + 0.1, 0], [T0 + 0.35, 16, E.out], [tV, 8], [tV + 0.25, 0]]);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    const virou = t >= tV, x = virou ? XR - 640 * SC + 1100 * foge : XR;
    if (virou) s += rastro(x - 60, YR - 20, t, { n: 8, len: 500, s: 0.9, rate: 2.2 });
    s += bigaW({ x: XJ, y: YJ, s: SC, gallop: null, rear: kf(t, [[T0 + 0.2, 0], [T0 + 0.45, 6, E.out], [T0 + 0.8, 0]]), t, rider: riderJeu(t, { face: { look: [1, kf(t, [[tV, 0], [tV + 0.3, -0.1]])], brow: [[1.1, 0], [1.1, 0]] } }) });
    s += bigaW({ x, y: YR, s: SC * 0.97, flip: !virou, gallop: virou ? t * 15 : null, spin: virou ? t * 22 : 0, rear: virou ? 0 : rearR, t, fast: virou, col: '#8A6A52',
      rider: riderJorao(t, { lean: virou ? 9 : -6, cloakWind: virou ? 0.8 : 0.2, face: { look: virou ? [-1, -0.1] : [1, 0], wide: 0.8, mouth: 'o', brow: [[-0.7, 0.7], [-0.7, 0.7]], sweat: true, blink: 0 } }) });
    // a poeira da volta
    const d = t - (T0 + 0.3);
    if (d > 0 && d < 1.4) for (let i = 0; i < 9; i++) { const k = i / 8; s += puff(XR - 520 * SC + (k - 0.5) * 420 * (1 + d), YR - 60 - (i % 3) * 60 - d * 50, 70 + d * 90 + (i % 2) * 20, 0.92 * Math.min(1, d * 5) * (1 - prog(t, tV + 0.4, T0 + 1.7)), t, i); }
    return out(ctr(s, lerp(960, 1100, E.inOut(prog(t, tV, at(72) + 2.4))), 640, 1.04), { vig: 1 });
  }
  // "Jeú atirou." Puxa o arco com toda a força e solta (2 Kings 9:24)
  function scAtira(t) {
    const T0 = w(72, 6) - 0.25, tA = w(72, 7), sobe = EZ.over(prog(t, T0 + 0.02, T0 + 0.26)), puxa = E.inOut(prog(t, T0 + 0.28, tA - 0.08)), solta = t >= tA;
    const [sx, sy] = tremor(t, tA, 12, 0.3), vib = solta ? Math.sin((t - tA) * 70) * 26 * Math.exp(-(t - tA) * 7) : 0;
    const S = 1.65, X = 700, cab = 430;
    const bowHand = L2([150, -120], [262, -312], sobe), corda = solta ? L2([22, -332], [-150, -244], EZ.snap(prog(t, tA, tA + 0.14))) : L2([200, -312], [22, -332], puxa);
    const bowTop = [bowHand[0] + 34, bowHand[1] - 205], bowBot = [bowHand[0] + 34, bowHand[1] + 205];
    const puxo = solta ? [bowHand[0] - 6 + vib * 0.3, bowHand[1]] : [lerp(bowHand[0] - 6, corda[0], puxa), corda[1]], maoL = solta ? corda : puxo;
    const arco = (x, y) => {
      let g = `<path d="M ${f1(bowTop[0])} ${f1(bowTop[1])} Q ${f1(bowHand[0] + 150 + 40 * puxa * (solta ? 0 : 1))} ${f1(bowHand[1])} ${f1(bowBot[0])} ${f1(bowBot[1])}" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round"/><path d="M ${f1(bowTop[0])} ${f1(bowTop[1])} Q ${f1(bowHand[0] + 150 + 40 * puxa * (solta ? 0 : 1))} ${f1(bowHand[1])} ${f1(bowBot[0])} ${f1(bowBot[1])}" fill="none" stroke="#8A5A33" stroke-width="12" stroke-linecap="round"/>`;
      g += `<path d="M ${f1(bowTop[0])} ${f1(bowTop[1])} L ${f1(puxo[0])} ${f1(puxo[1])} L ${f1(bowBot[0])} ${f1(bowBot[1])}" fill="none" stroke="${OL}" stroke-width="4"/>`;
      if (!solta) g += `<line x1="${f1(puxo[0] - 10)}" y1="${f1(puxo[1])}" x2="${f1(bowHand[0] + 200)}" y2="${f1(bowHand[1] - 2)}" ${stk(10)}/><line x1="${f1(puxo[0] - 10)}" y1="${f1(puxo[1])}" x2="${f1(bowHand[0] + 200)}" y2="${f1(bowHand[1] - 2)}" stroke="#8A5A33" stroke-width="4" stroke-linecap="round"/><path d="M ${f1(bowHand[0] + 222)} ${f1(bowHand[1] - 2)} L ${f1(bowHand[0] + 196)} ${f1(bowHand[1] - 14)} L ${f1(bowHand[0] + 196)} ${f1(bowHand[1] + 10)} Z" fill="#B9BCC4" ${stk(3.5)}/><path d="M ${f1(puxo[0] - 10)} ${f1(puxo[1])} l -26 -14 l 12 14 l -12 14 Z" fill="#BB515E" ${stk(3)}/>`;
      return g;
    };
    let frente = '';
    if (solta) { const d = t - tA, fx = X + (bowHand[0] + 200) * S + d * 5200; if (d < 0.25) frente += `<line x1="${f1(Math.max(fx - 900, X + (bowHand[0] + 60) * S))}" y1="${f1(cab + 398 * S - 314 * S)}" x2="${f1(fx)}" y2="${f1(cab + 398 * S - 314 * S)}" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="${r3(0.7 * (1 - d / 0.25))}"/>`; }
    const s = noCarro(t, { c: JEU_ARCO, x: X, cab, s: S, redeas: false, fundo: fundoVinha(t, 1450, 620, 1.5),
      fig: { hy: -6 * puxa, tilt: -4 * puxa, hx: 8 * puxa, cloakWind: 0.25, face: { look: [1, -0.05], blink: [0.85 * puxa * (solta ? 0 : 1), 0], brow: [[1.2, 0], [1.2, 0]], curve: -0.35, lid: 0.25 * puxa, mw: 24 },
        armR: { to: bowHand, hand: 'fist', l1: 112, l2: 108, prop: arco, propBack: false }, armL: { to: maoL.map((v, i) => v + (i ? 0 : -14)), hand: 'fist', front: !solta, l1: 112, l2: 108, solta: true } }, frente });
    return out(ctr(s, lerp(860, 900, prog(t, T0, w(72, 10))), 500, lerp(1.04, 1.12, puxa) - 0.03 * (solta ? E.out(prog(t, tA, tA + 0.3)) : 0), sx, sy), { vig: 1.15 });
  }
  // "A flecha atravessou...": a flecha em câmera lenta; corta antes de acertar
  function scFlecha(t) {
    const T0 = w(72, 10) - 0.13, T1 = w(72, 13) - 0.05, u = prog(t, T0, T1);
    const bg = `<g filter="url(#jzBlurH)">${cam(vinhaF(t, { hora: 'tarde', seca: 0.8 }), 960, 560, 1.6, -u * 260, 40)}</g>`;
    const ax = lerp(560, 1240, u), ay = 470 + Math.sin(u * PI) * -10, rotA = -1.2 + Math.sin(t * 3) * 0.6;
    let s = bg + escurece(0.38, '#2A140E');
    for (let i = 0; i < 9; i++) { const r = rng(i * 13 + 2), y = ay + (r() - 0.5) * 260, len = 300 + r() * 400, x0 = ax - 520 - r() * 300 - (((t * 90 + i * 40) % 120)); s += `<line x1="${f1(x0 - len)}" y1="${f1(y)}" x2="${f1(x0)}" y2="${f1(y)}" stroke="#FFFFFF" stroke-width="${f1(3 + r() * 4)}" stroke-linecap="round" opacity="${r3(0.18 + 0.2 * r())}"/>`; }
    for (let i = 0; i < 3; i++) { const k = ((t * 1.2 + i / 3) % 1); s += `<path d="M ${f1(ax + 40 + k * 60)} ${f1(ay - 50 - k * 40)} Q ${f1(ax + 70 + k * 80)} ${f1(ay)} ${f1(ax + 40 + k * 60)} ${f1(ay + 50 + k * 40)}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="${r3(0.35 * (1 - k))}"/>`; }
    const pena = Math.sin(t * 9) * 6;
    const fl = `<line x1="-640" y1="0" x2="-20" y2="0" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><line x1="-640" y1="0" x2="-20" y2="0" stroke="#8A5A33" stroke-width="14" stroke-linecap="round"/><path d="M -660 -6 L -560 -6" stroke="#5A3A22" stroke-width="6"/>` +
      `<path d="M 40 0 L -40 -34 L -26 0 L -40 34 Z" fill="#B9BCC4" ${stk(6)}/><path d="M 40 0 L -30 -30 L -22 0 Z" fill="#E6E8EC"/>` +
      `<path d="M -560 -4 L -660 ${f1(-58 + pena)} L -700 ${f1(-58 + pena)} L -630 -4 Z" fill="#BB515E" ${stk(5)}/><path d="M -560 4 L -660 ${f1(58 - pena)} L -700 ${f1(58 - pena)} L -630 4 Z" fill="#E8DFD3" ${stk(5)}/>`;
    s += `<ellipse cx="${f1(ax - 300)}" cy="${f1(ay + 160)}" rx="300" ry="14" fill="#000" opacity="0.08"/>` + G(ax, ay, 1, fl, rotA);
    return out(ctr(s, 960, 540, lerp(1.0, 1.06, u)), { vig: 1.2 });
  }
  // "...o coração." Corte: o carro de Jorão segue sem condutor; a coroa cai na terra e para
  function scSemCondutor(t) {
    const T0 = w(72, 13) - 0.05, d = t - T0, [sx, sy] = tremor(t, T0, 14, 0.4);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    const solt = E.out(prog(t, T0, T0 + 1.4)), x = lerp(1240, 2050, E.out(prog(t, T0, T0 + 1.6)));
    s += bigaW({ x: XJ - 60, y: YJ, s: SC, gallop: null, t, rider: { c: JEU_ARCO, cloakWind: 0.2, face: { look: [1, 0], brow: [[0.9, 0], [0.9, 0]], curve: -0.4, blink: piscar(t, 1.3) }, armR: { to: [150, -236] }, armL: { to: [-60, -150], prop: (px, py) => `<path d="M ${f1(px + 10)} ${f1(py - 190)} Q ${f1(px + 120)} ${f1(py)} ${f1(px + 10)} ${f1(py + 190)}" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round"/><path d="M ${f1(px + 10)} ${f1(py - 190)} Q ${f1(px + 120)} ${f1(py)} ${f1(px + 10)} ${f1(py + 190)}" fill="none" stroke="#8A5A33" stroke-width="10" stroke-linecap="round"/><line x1="${f1(px + 10)}" y1="${f1(py - 190)}" x2="${f1(px + 10)}" y2="${f1(py + 190)}" stroke="${OL}" stroke-width="4"/>` } } });
    s += rastro(x - 60, YR - 20, t, { n: 7, len: 460, s: 0.85, rate: 1.8 });
    s += bigaW({ x, y: YR, s: SC * 0.97, gallop: t * 14, spin: t * 20, t, col: '#8A6A52' });
    // a coroa: sai voando do carro, bate na terra, quica, rola e para
    const tb = T0 + 0.42, tb2 = T0 + 0.72;
    let cx, cy, rc;
    if (d < 0.42) { const k = d / 0.42; cx = lerp(1210, 1000, k); cy = 560 + (880 - 560) * k * k - 120 * Math.sin(k * PI) * 0.6; rc = -40 + d * 900; }
    else if (d < 0.72) { const k = (d - 0.42) / 0.3; cx = lerp(1000, 930, k); cy = 880 - 70 * Math.sin(k * PI); rc = -40 + 0.42 * 900 + (d - 0.42) * 600; }
    else { const k = E.out(prog(d, 0.72, 1.3)); cx = lerp(930, 880, k); cy = 880; rc = lerp(518, 702, k) + Math.sin(k * PI * 3) * 10 * (1 - k); }
    if (d > 0.04) s += coroaChao(cx, cy, 1.15, rc, d > 0.72 ? 0.3 + 0.6 * Math.sin(prog(d, 0.9, 1.4) * PI) : 0.5);
    [tb, tb2].forEach((tt, i) => { if (t > tt && t < tt + 0.8) for (let j = 0; j < 4; j++) s += puff((i ? 930 : 1000) + (j - 1.5) * 40, 870 - (t - tt) * 30, 16 + (t - tt) * 40, 0.55 * (1 - prog(t, tt, tt + 0.8)), t, j); });
    return out(ctr(s, lerp(1000, 920, solt), lerp(640, 700, solt), lerp(1.0, 1.12, solt), sx, sy), { vig: 1 });
  }
  // 73. "Jeú mandou jogar o corpo ali mesmo. E disse por quê." Jeú aponta o chão para o oficial, que sai de quadro
  function scOrdem(t) {
    const T0 = at(73), tJo = w(73, 4), tAli = w(73, 5), tDis = w(73, 7), u = prog(t, T0, at(74));
    const aponta = EZ.over(prog(t, tJo - 0.1, tJo + 0.18)) * (1 - E.inOut(prog(t, tDis - 0.2, tDis + 0.1))), dedo = EZ.over(prog(t, tDis + 0.05, tDis + 0.3));
    const BS = 1.12, BX = 300, BY = 880;
    const vai = E.inOut(prog(t, tAli + 0.2, at(74) - 0.05)), andando = vai > 0.01 && vai < 0.99, ok = Math.sin(prog(t, tAli - 0.2, tAli + 0.2) * PI);
    let s = vinhaF(t, { hora: 'tarde', seca: 0.8 });
    s += bigaW({ x: BX, y: BY, s: BS, gallop: null, t,
      rider: { c: JEU, redea: 'L', cloakWind: 0.2, face: { look: aponta > 0.5 ? [1, 0.6] : dedo > 0 ? [-0.4, -0.5] : [1, 0.1], brow: [[1, 0], [lerp(1, 0.2, dedo), 0.4 * dedo]], curve: -0.3, blink: piscar(t, 2.1), lid: 0.3 * dedo },
        armL: { to: [-40, -200], hand: 'fist' }, armR: aponta > 0 ? { to: L2([150, -236], [272, -250], aponta), hand: 'point', l1: 116, l2: 110 } : dedo > 0 ? { to: L2([120, -200], [110, -440], dedo), hand: 'point', l1: 106, l2: 102 } : { to: [120, -200] } } });
    // o oficial (Bidcar) escuta, assente e vai cumprir a ordem (sai de quadro pela direita)
    s += fig({ x: lerp(1260, 2300, vai), y: 900, s: 0.74, c: BIDCAR, t, walk: andando ? t * 9 : null, hy: 18 * ok, tilt: 6 * ok,
      face: { look: andando ? [1, 0] : [-1, -0.4], blink: piscar(t, 0.7), curve: -0.2, brow: [[0.2, 0.2], [0.2, 0.2]] }, armL: { to: [-110, -140] }, armR: { to: [110, -140] } }).tudo;
    return out(ctr(s, lerp(860, 640, E.inOut(prog(t, tAli, at(74)))), lerp(620, 560, u), lerp(1.04, 1.28, E.inOut(prog(t, tAli, at(74))))), { vig: 1 });
  }
  // 74. "Ele lembrava de uma sentença..." Jeú de perto, olhando longe; e a memória
  function scLembra(t) {
    const T0 = at(74), T1 = wt(74, 'spoken') - 0.2, u = prog(t, T0, T1), fl = E.in(prog(t, T1 - 0.3, T1));
    const s = noCarro(t, { c: JEU, x: 860, fundo: fundoVinha(t, 700, 600, 1.6), fig: { tilt: lerp(0, -5, u), face: { look: [lerp(0.6, -0.5, E.inOut(prog(t, T0 + 0.2, T0 + 0.7))), -0.45], lid: lerp(0.1, 0.45, u), brow: [[0.5, 0.2], [0.5, 0.2]], curve: -0.2, blink: piscar(t, 0.7) } } });
    return { svg: out(ctr(s, 860, 470, zl(E.inOut(u), 1.05, 1.4)), { vig: 1.2 }).svg + flash(0.8 * fl), html: '' };
  }
  // a memória: anos antes, na mesma vinha (verde), Elias fala com Acabe; atrás, na comitiva, o jovem Jeú no carro, com Bidcar
  function vinhaMemoria(t, o) {
    let s = vinhaF(t, { hora: 'dia' });
    const passageiro = fig({ x: -52, y: -98, s: 0.56, c: BIDCAR, noShadow: true, t, face: { look: [1, 0], blink: piscar(t, 2.4) } }).tudo;
    s += bigaW({ x: 1880, y: 896, s: 0.82, flip: true, gallop: null, t, passageiro, rider: { c: JEU_JOVEM, face: { look: [1, 0.1], brow: [[0.3, 0.2], [0.3, 0.2]], blink: piscar(t, 1.1), wide: o.jeuOlha || 0 } } });
    const recua = E.out(prog(t, o.tRecua, o.tRecua + 0.5)), treme = Math.sin(t * 34) * 2 * recua;
    s += fig({ x: lerp(990, 1040, recua) + treme, y: 900, s: 0.95, c: ACABE, t, lean: 6 * recua, hy: recua * 6, flip: true,
      face: { wide: 0.4 + 0.5 * recua, look: [1, -0.1], curve: -0.7, mw: 22, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: recua > 0.5, crownRot: 8 * recua },
      armL: { to: [lerp(-108, -150, recua), lerp(-128, -330, recua)], hand: 'open' }, armR: { to: [lerp(108, 70, recua), lerp(-128, -236, recua)], hand: 'open', front: true } }).tudo;
    const boca = o.boca || 0, ceu = o.ceu || 0, aponta = o.aponta || 0;
    s += fig({ x: 560, y: 900, s: 0.98, c: ELIAS, t, lean: 3 - 2 * ceu, hy: boca * 5, bob: Math.sin(t * 2.4) * 2, tilt: 4 - 6 * ceu,
      face: { look: [lerp(1, 0.4, ceu), lerp(0.1, -0.9, ceu)], brow: [[1.1, 0], [1.1, 0]], open: Math.max(boca, o.falando ? 0.1 : 0), curve: -0.4, mw: 30, blink: piscar(t, 0.4) },
      armR: ceu > 0 ? { to: L2([250, -290], [140, -520], ceu), hand: 'point', front: true, l1: 108, l2: 104 } : { to: L2([108, -128], [250, -290 + Math.sin(t * 12) * 6 * boca], aponta), hand: 'point', front: true, l1: 108, l2: 104 }, armL: { to: [-112, -150], hand: 'fist' } }).tudo;
    return s;
  }
  function scMemoria1(t) {
    const T0 = wt(74, 'spoken') - 0.2, tAn = w(74, 7), u = E.inOut(prog(t, tAn - 0.3, tAn + 0.5));
    const inner = vinhaMemoria(t, { tRecua: T0 + 0.3, aponta: EZ.over(prog(t, T0 + 0.1, T0 + 0.35)), jeuOlha: 0.3 * u });
    return memoria(ctr(inner, lerp(800, 1560, u), lerp(600, 620, u), lerp(1.12, 1.36, u)), t, T0);
  }
  function scMemoria2(t) {
    const T0 = wt(74, 'As') - 0.15, a = wt(74, 'As'), b = wt(74, 'declares'), tDec = wt(74, 'declares');
    const boca = falaEntre(t, a, b), ceu = EZ.over(prog(t, tDec - 0.1, tDec + 0.25));
    const [sx, sy] = tremor(t, tDec, 6, 0.4);
    const inner = vinhaMemoria(t, { tRecua: -10, boca, ceu, aponta: 1, falando: t < b, jeuOlha: 0.4 });
    return memoria(ctr(inner, 760, 560, 1.4 + 0.08 * prog(t, T0, at(75)), sx, sy), t, T0, { semClarao: true });
  }
  // 75. "E a conta ia ser cobrada naquele mesmo terreno." O carro tombado de Jorão, a coroa na terra
  function scTerreno(t) {
    const T0 = at(75), tTe = w(75, 13), u = prog(t, T0, at(76));
    let s = vinhaF(t, { hora: 'sangue', seca: 0.9 });
    s += passaros(t, 4, 140, 21, 'And');
    s += `<ellipse cx="1150" cy="900" rx="300" ry="26" fill="#000" opacity="0.3"/><g transform="translate(1250 896) rotate(-98) scale(1.12)">${(() => { const c = carro({ spin: -t * 1.4 }); return `<line x1="104" y1="-116" x2="372" y2="-200" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="104" y1="-116" x2="372" y2="-200" stroke="#6B4A33" stroke-width="8" stroke-linecap="round"/>` + c.tras + c.frente; })()}</g>`;
    const gl = Math.sin(prog(t, tTe - 0.1, tTe + 0.6) * PI);
    s += coroaChao(860, 880, 1.15, 702 - 720, Math.max(0.2 + 0.15 * Math.sin(t * 3), gl));
    for (let i = 0; i < 5; i++) s += puff(1000 + i * 70, 880 - ((t - T0) * 12 + i * 9) % 50, 18 + i * 4, 0.22 * (1 - prog(t, T0, T0 + 3)), t, i, '#A0624A');
    return out(ctr(s, lerp(1060, 900, E.inOut(u)), lerp(640, 760, E.inOut(u)), zl(E.inOut(u), 1.04, 1.5)), { vig: 1.3 });
  }
  // 76. "Faltava a mãe." Jeú olha para o palácio; a janela dela acesa, ao longe, com um vulto
  function scFaltava(t) {
    const T0 = at(76), u = prog(t, T0, w(76, 1) - 0.15), vira = E.inOut(prog(t, T0 + 0.1, T0 + 0.45));
    const s = noCarro(t, { c: JEU, x: 760, fundo: fundoVinha(t, 1300, 600, 1.6, { hora: 'sangue', seca: 0.9 }), fig: { tilt: lerp(-3, 4, vira), hx: 6 * vira, face: { look: [lerp(-0.3, 1, vira), lerp(0.1, -0.35, vira)], lid: 0.35 * vira, brow: [[lerp(0.6, 1.2, vira), 0], [lerp(0.6, 1.2, vira), 0]], curve: -0.35, blink: piscar(t, 1.5) } } });
    return out(ctr(s, 800, 480, lerp(1.08, 1.16, u)), { vig: 1.25 });
  }
  function scJanelaDela(t) {
    const T0 = w(76, 1) - 0.15, tM = w(76, 2), u = prog(t, T0, LIMITES[5]), [sx, sy] = tremor(t, tM, 9, 0.5);
    let s = ceu('sangue', t, { solX: 360, solY: 520 }) + passaros(t, 3, 160, 9, '#1E1014');
    s += hills(700, 70, 0.0026, 91, '#7A3B33', 0, -700, 2620);
    const JX = 1040, JY = 760, JS = 2.1;
    s += jezreel(JX, JY, JS, t, { janela: 1, wall: '#C9A890', shade: '#A8846C', hill: '#6A3430' });
    // o vulto na janela acesa
    const vx = JX + 28 * JS, vy = JY - 202 * JS;
    s += `<path d="M ${f1(vx - 9 * JS)} ${f1(vy)} Q ${f1(vx - 9 * JS)} ${f1(vy - 14 * JS)} ${f1(vx)} ${f1(vy - 15 * JS)} Q ${f1(vx + 9 * JS)} ${f1(vy - 14 * JS)} ${f1(vx + 9 * JS)} ${f1(vy)} Z" fill="#2A1218"/><circle cx="${f1(vx)}" cy="${f1(vy - 19 * JS)}" r="${f1(5.2 * JS)}" fill="#2A1218"/>`;
    s += hills(920, 50, 0.004, 93, '#4A2420', t * 2, -700, 2620) + rect(-700, 960, 3320, 600, '#3A1C1A');
    return out(ctr(s, lerp(1000, vx, E.inOut(u)), lerp(560, vy + 40, E.inOut(u)), zl(E.in(u), 1.0, 1.9), sx, sy), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const T_CV = wt(63, 'And') - 0.2, T_UN = w(66, 6) - 0.3, T_REI = w(66, 12) - 0.12, T_JS = wt(68, 'And') - 0.2;
  const T_RE = wt(71, 'your') - 0.18, T_AT = w(72, 6) - 0.25, T_FL = w(72, 10) - 0.13, T_SC = w(72, 13) - 0.05;
  const T_ME = wt(74, 'spoken') - 0.2, T_M2 = wt(74, 'As') - 0.15, T_JA = w(76, 1) - 0.15;
  const cenas = [
    { a: LIMITES[4], b: at(61), f: scLamparinas, ref: '1 Kings 22:38', cut: true, dark: true },
    { a: at(61), b: at(63), f: scApp, ref: null, cut: true, dark: (t) => t < at(61) + 0.6 },
    { a: at(63), b: T_CV, f: scCarroVazio, ref: '1 Kings 22:37', cut: true, dark: true },
    { a: T_CV, b: at(64), f: scMaeDoRei, ref: null, cut: true, dark: true },
    { a: at(64), b: at(65), f: scDozeAnos, ref: '2 Kings 3:1', cut: true, dark: true },
    { a: at(65), b: at(66), f: scProcura, ref: '2 Kings 9:4', cut: true },
    { a: at(66), b: T_UN, f: scChamou, ref: '2 Kings 9:6', cut: true, dark: true },
    { a: T_UN, b: T_REI, f: scUncao, ref: null, cut: true, dark: true },
    { a: T_REI, b: at(67), f: scRei, ref: null, cut: true, dark: true },
    { a: at(67), b: at(68), f: scNinguem, ref: '2 Kings 9:10', cut: true, dark: true },
    { a: at(68), b: T_JS, f: scCorrida, ref: '2 Kings 9:16', cut: true },
    { a: T_JS, b: at(69), f: scJoraoSai, ref: '2 Kings 9:21', cut: true },
    { a: at(69), b: at(70), f: scEncontro, ref: null, cut: true },
    { a: at(70), b: at(71), f: scPaz, ref: '2 Kings 9:22', cut: true, dark: true },
    { a: at(71), b: T_RE, f: scResposta, ref: null, cut: true, dark: true },
    { a: T_RE, b: at(72), f: scEntende, ref: null, cut: true, dark: true },
    { a: at(72), b: T_AT, f: scMeiaVolta, ref: '2 Kings 9:23', cut: true },
    { a: T_AT, b: T_FL, f: scAtira, ref: '2 Kings 9:24', cut: true, dark: true },
    { a: T_FL, b: T_SC, f: scFlecha, ref: null, cut: true, dark: true },
    { a: T_SC, b: at(73), f: scSemCondutor, ref: null, cut: true },
    { a: at(73), b: at(74), f: scOrdem, ref: '2 Kings 9:25', cut: true },
    { a: at(74), b: T_ME, f: scLembra, ref: null, cut: true, dark: true },
    { a: T_ME, b: T_M2, f: scMemoria1, ref: '1 Kings 21:19', cut: true, dark: true },
    { a: T_M2, b: at(75), f: scMemoria2, ref: '2 Kings 9:26', cut: true, dark: true },
    { a: at(75), b: at(76), f: scTerreno, ref: null, cut: true, dark: true },
    { a: at(76), b: T_JA, f: scFaltava, ref: null, cut: true, dark: true },
    { a: T_JA, b: LIMITES[5], f: scJanelaDela, ref: null, cut: true, dark: true },
  ];
  // efeitos no instante da animação: [t, nome, volume, duração (ambiente)]
  const som = [
    [w(59, 2) + 0.02, 'whoosh2', 0.3],                                     // a lamparina de Acabe apaga
    [at(61) + 0.05, 'whoosh2', 0.35],                                      // a câmera sai da chama
    [w(61, 13) - 0.05, 'pergaminho', 0.3],                                 // a página da Bíblia vira
    [w(61, 16) + 0.42, 'potinho_a', 0.35],                                 // o dedo toca o celular
    [at(63), 'vento_a', 0.3, 1.6], [at(63) + 0.3, 'bufo_a', 0.35],          // o carro vazio ao entardecer
    [wt(63, 'And') - 0.1, 'passos_b', 0.35],                               // ela entra no salão
    [seg(64) - 0.05, 'riser', 0.3],                                        // os doze anos
    [at(65), 'fogo', 0.35, 4.4], [at(65) + 0.25, 'passos_terra', 0.45],     // o acampamento; o rapaz chega correndo
    [w(66, 6) - 0.8, 'porta', 0.55],                                       // a porta se fecha
    [w(66, 6) + 0.1, 'oleo', 0.6],                                         // o óleo na cabeça
    [w(66, 13) - 0.05, 'ceu_abre', 0.4],                                   // o raio de luz
    [fim(67) - 0.2, 'whoosh2', 0.35], [at(68) - 0.16, 'porta', 0.7],        // o rapaz sai correndo e bate a porta
    [at(68), 'biga', 0.6], [at(68) + 0.45, 'chicote_a', 0.45],              // Jeú a galope
    [wt(68, 'And'), 'biga', 0.35],                                         // Jorão sai de Jezreel
    [at(69), 'biga', 0.5], [at(69) + 1.25, 'relincho', 0.45], [at(69), 'vento_a', 0.25, 3.3],
    [at(72) + 0.3, 'relincho', 0.4], [at(72) + 0.6, 'biga', 0.45], [at(72) + 0.7, 'chicote_a', 0.35],
    [w(72, 6) + 0.05, 'arco', 0.55], [w(72, 7), 'flecha', 0.7],             // puxa e solta
    [w(72, 10) - 0.1, 'whoosh2', 0.4],                                      // a flecha em câmera lenta
    [w(72, 13) - 0.05, 'tambor', 0.55],                                    // o corte (sem mostrar o impacto)
    [w(72, 13) + 0.37, 'tinido_a', 0.4],                                   // a coroa bate na terra
    [w(73, 5) - 0.1, 'passos_terra', 0.35],                                // o oficial vai cumprir a ordem
    [wt(74, 'spoken') - 0.2, 'whoosh2', 0.35],                                // entra a memória
    [wt(74, 'declares'), 'trovao', 0.3],                                        // "declara o Senhor"
    [at(75), 'vento_a', 0.35, 3.4], [at(75) + 0.6, 'corvos', 0.3],
    [w(76, 2), 'tambor', 0.8],                                             // "Faltava a mãe."
  ];
  return { cenas, som };
})();


// ====================================================================== bloco 6
// ====================================================================== bloco 6: a janela (frases 77 a 92)
// 2 Kings 9:30-37 e 1 Kings 16:9-18 (Zinri). Adaptado do episodios/jezabel-detalhe (o espelho, o portão, a provocação,
// os funcionários, a ordem, a queda em três planos, a noite), refeito para 16:9.
const BLOCO_6 = (() => {
  // câmera que põe o ponto (fx, fy) do mundo no ponto (sx, sy) da tela, com zoom z
  const camF = (svg, fx, fy, z, sx = 960, sy = 540, tx = 0, ty = 0) => cam(svg, fx, fy, z, sx - fx + tx, sy - fy + ty);
  const borra = (s, n = 3) => `<g filter="url(#jzBlur${n})">${s}</g>`;
  // hora de uma palavra (como o wordTime, mas lida direto do SEGS: os CHUNKS ainda não existem quando o bloco carrega)
  const pal = (i, w, d = 0) => {
    const ws = SEGS[i][2].split('|').join(' ').split(/\s+/).filter(Boolean), tt = SEGS[i][4];
    const k = ws.findIndex((x) => x.replace(/[^\p{L}]/gu, '').toLowerCase() === w.toLowerCase());
    if (k < 0 || !tt || tt.length !== ws.length) { console.error(`bloco 6: palavra "${w}" não achada na frase ${i}`); return SEGS[i][0] + d; }
    return tt[k] - 0.04 + d;
  };
  const fadeTela = (op, cor = '#000') => (op > 0.004 ? `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${cor}" opacity="${r3(Math.min(1, op))}"/>` : '');

  // ------------------------------------------------------------------ os cortes
  const K = {
    a: LIMITES[5],
    jan: pal(77, 'The', -0.1),            // "A da janela."
    quarto: at(78),                     // "Quando soube que Jeú..."
    espelho: wt(78, 'Jezebel') - 0.2,       // "Jezabel pintou os olhos"
    fora: pal(78, 'looked', 0.45),        // "...ficou olhando de uma janela do palácio."
    portao: seg(79) - 0.12,             // "Quando ele passou pelo portão"
    provoca: pal(79, 'Have', -0.3),      // "Como vai, Zinri..."
    zinri: at(80), zinri2: pal(80, 'who', -0.1), zinri3: wt(80, 'to') - 0.1,
    close: at(81), close2: wt(81, 'They') - 0.2,
    jeu: at(82), servos: at(83), ordem: at(84), jogam: at(85),
    corte: seg(85) + 0.52, baque: seg(85) + 1.42, coroa: seg(85) + 1.87,
    chao: at(86), olham: wt(86, 'And') - 0.15,
    entra: at(87), come: pal(87, 'ate', -0.3), manda: at(88),
    noite: at(89), param: wt(89, 'And') - 0.15, rostos: wt(89, 'her#3') - 0.12,
    conta: at(90), diz: at(91), elias: wt(91, 'servant') - 0.12, diz2: wt(91, 'will') - 0.12,
    cova: at(92), cova2: pal(92, 'But', -0.15), b: LIMITES[6],
  };

  // personagens só deste bloco: Elá, o rei que Zinri matou (1 Kings 16:8-10), e Zinri, oficial dos carros
  const ELA = { skin: '#C08A5C', hair: '#3A2A22', hairType: 'short', beard: true, beardLen: 6, robe: '#7A5A2A', costume: 'rei', trim: '#E4B750', crown: true, gems: ['#BB515E', '#E4B750'], shoe: '#4A3222' };
  const ZINRI = { skin: '#B98256', hair: '#2A1D16', hairType: null, beard: true, beardLen: 2, helmet: true, faceDy: 8, robe: '#4C5A6B', costume: 'guerreiro', cloak: '#34405A', sleeve: '#3E4A5A', trim: '#C9A45A', shoe: '#2A2A30' };
  const bigaJeu = (o) => biga({ ...o, rider: { c: JEU, ...(o.rider || {}) } });

  // ------------------------------------------------------------------ peças do bloco
  // tocha na mão (x, y = a mão)
  const tocha = (t) => (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 110)}" ${stk(17)}/><line x1="${f1(x)}" y1="${f1(y + 60)}" x2="${f1(x)}" y2="${f1(y - 110)}" stroke="#8A5A33" stroke-width="8" stroke-linecap="round"/><path d="M ${f1(x - 20)} ${f1(y - 100)} L ${f1(x + 20)} ${f1(y - 100)} L ${f1(x + 14)} ${f1(y - 130)} L ${f1(x - 14)} ${f1(y - 130)} Z" fill="#3A2618" ${stk(5)}/><path d="M ${f1(x)} ${f1(y - 126)} C ${f1(x - 30)} ${f1(y - 160)} ${f1(x - 4)} ${f1(y - 196)} ${f1(x + Math.sin(t * 9) * 6)} ${f1(y - 236 + Math.sin(t * 15) * 10)} C ${f1(x + 24)} ${f1(y - 186)} ${f1(x + 32)} ${f1(y - 156)} ${f1(x)} ${f1(y - 126)} Z" fill="#FFB43C" ${stk(5)}/><path d="M ${f1(x)} ${f1(y - 132)} C ${f1(x - 12)} ${f1(y - 152)} ${f1(x)} ${f1(y - 172)} ${f1(x + 2)} ${f1(y - 190)} C ${f1(x + 12)} ${f1(y - 168)} ${f1(x + 12)} ${f1(y - 150)} ${f1(x)} ${f1(y - 132)} Z" fill="#FFF0B3"/>`;
  // pá (cabo inclinado, lâmina embaixo); x, y = o meio do cabo
  const pa = (x, y, s, rot) => G(x, y, s, `<line x1="0" y1="-150" x2="0" y2="120" ${stk(16)}/><line x1="0" y1="-150" x2="0" y2="120" stroke="#9A6A3A" stroke-width="8" stroke-linecap="round"/><path d="M -30 116 L 30 116 L 26 196 Q 0 222 -26 196 Z" fill="#8A8C93" ${stk(5)}/><path d="M -14 128 L -12 190" stroke="#C9CBD2" stroke-width="5" stroke-linecap="round"/>`, rot);
  // pano de enterro dobrado (de lado: uma trouxa branca)
  const panoDobrado = (x, y, s, rot = 0) => G(x, y, s, `<path d="M -90 -30 Q -94 -56 -60 -58 L 70 -58 Q 96 -56 92 -30 L 96 26 Q 96 40 80 40 L -80 40 Q -96 40 -94 26 Z" fill="#EFE6DA" ${stk(6)}/><path d="M -88 -12 L 90 -12 M -90 12 L 92 12" stroke="#C9BBAE" stroke-width="5"/>`, rot);
  // flâmula comprida pendurada no muro (cauda de andorinha), balançando
  function flamula(x, y, h, t, cor) {
    const w = 120, sw = Math.sin(t * 1.4) * 8, sw2 = Math.sin(t * 1.4 + 0.8) * 14;
    return `<rect x="${x - w / 2 - 16}" y="${y - 14}" width="${w + 32}" height="22" rx="10" fill="#6B4A33" ${stk(5)}/>` +
      `<path d="M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${f1(x + w / 2 + sw)} ${f1(y + h)} L ${f1(x + sw2)} ${f1(y + h - 70)} L ${f1(x - w / 2 + sw)} ${f1(y + h)} Z" fill="${cor}" ${stk(6)}/>` +
      `<path d="M ${x - w / 2 + 18} ${y + 60} L ${f1(x - w / 2 + 18 + sw * 0.6)} ${f1(y + h - 40)} M ${x + w / 2 - 18} ${y + 60} L ${f1(x + w / 2 - 18 + sw * 0.6)} ${f1(y + h - 40)}" stroke="#E4B750" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="${f1(x + sw * 0.4)}" cy="${f1(y + h * 0.4)}" r="34" fill="none" stroke="#E4B750" stroke-width="9"/>`;
  }
  // trepadeira subindo o muro
  function trepadeira(x, y0, y1) {
    let s = `<path d="M ${x} ${y0} C ${x - 40} ${f1(y0 - (y0 - y1) * 0.3)} ${x + 50} ${f1(y0 - (y0 - y1) * 0.6)} ${x - 10} ${y1}" fill="none" stroke="#4E6B3A" stroke-width="12" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const u = i / 8, yy = lerp(y0, y1, u), xx = x + Math.sin(u * 7) * 26 + (i % 2 ? 26 : -24); s += `<ellipse cx="${f1(xx)}" cy="${f1(yy)}" rx="28" ry="15" fill="${i % 2 ? '#5F7F45' : '#6E8A4A'}" ${stk(4)} transform="rotate(${i % 2 ? 30 : -30} ${f1(xx)} ${f1(yy)})"/>`; }
    return s;
  }

  // ------------------------------------------------------------------ A. a janela de perto (sempre a mesma moldura)
  // Arco com o centro em JP.x, raio JP.r, topo em JP.apex e soleira em JP.sill. Ela fica em JW; os funcionários em SV.
  const JP = { x: 960, r: 340, apex: 30, sill: 760 };
  const JW = { x: 960, s: 1.3, cabeca: 409 };
  const SV = [{ x: 742, s: 1.18, cab: 282 }, { x: 1178, s: 1.18, cab: 282 }, { x: 1112, s: 1.0, cab: 170 }];
  const ESC = JW.s / 1.7;                         // escala das contas copiadas do jezabel-detalhe (lá a janela tinha ela em 1,7)
  const vao = (r = JP.r, ex = 0) => `M ${JP.x - r} ${JP.sill + 20} L ${JP.x - r} ${JP.apex + JP.r - ex} A ${r} ${r} 0 0 1 ${JP.x + r} ${JP.apex + JP.r - ex} L ${JP.x + r} ${JP.sill + 20} Z`;
  function janelaPerto(t, dentro = '', frente = '', o = {}) {
    let s = muro(-500, -400, 2420, 1480, MURO, 78, 96);
    // luz quente da tarde vindo da esquerda, sombra do outro lado
    s += `<circle cx="-200" cy="200" r="1300" fill="url(#jzGlowW)" opacity="0.32"/><rect x="1400" y="-400" width="1100" height="1900" fill="#3A1E14" opacity="0.08"/>`;
    s += flamula(300, -40, 700, t, '#8E2F45') + flamula(1620, -40, 700, t + 1.3, '#8E2F45') + trepadeira(1460, 1480, 120);
    s += `<path d="${vao(JP.r + 58, 58)}" fill="${shade(MURO.base, 0.86)}" ${stk(9)}/>`;
    for (let i = 1; i < 9; i++) { const a = Math.PI + (i / 9) * Math.PI, cy = JP.apex + JP.r; s += `<line x1="${f1(JP.x + Math.cos(a) * (JP.r + 2))}" y1="${f1(cy + Math.sin(a) * (JP.r + 2))}" x2="${f1(JP.x + Math.cos(a) * (JP.r + 56))}" y2="${f1(cy + Math.sin(a) * (JP.r + 56))}" stroke="${MURO.line}" stroke-width="5"/>`; }
    const id = 'j6v' + (UID++);
    s += `<clipPath id="${id}"><path d="${vao()}"/></clipPath><path d="${vao()}" fill="#3A2228"/><g clip-path="url(#${id})">`;
    s += `<rect x="${JP.x - JP.r}" y="0" width="${JP.r * 2}" height="900" fill="url(#jzFade)" opacity="0.5"/>`;
    s += cortina(JP.x - JP.r, 30, 150, 760, t + (o.vento || 0) * t * 0.6, '#7A2A3C') + cortina(JP.x + JP.r - 150, 30, 150, 760, t + 1.4 + (o.vento || 0) * t * 0.6, '#7A2A3C', -1);
    s += (o.fundo || '') + `<rect x="${JP.x - JP.r}" y="560" width="${JP.r * 2}" height="220" fill="url(#jzFade)"/><rect x="${JP.x - JP.r}" y="690" width="${JP.r * 2}" height="100" fill="#1A0E14"/>` + dentro + `</g>`;
    s += `<path d="${vao()}" fill="none" ${stk(11)}/>`;
    // pano pendurado e parapeito
    s += `<path d="M ${JP.x - JP.r + 20} ${JP.sill + 40} L ${JP.x + JP.r - 20} ${JP.sill + 40} L ${JP.x + JP.r - 20} 1500 L ${JP.x - JP.r + 20} 1500 Z" fill="#8E2F45" ${stk(9)}/><circle cx="${JP.x}" cy="${JP.sill + 230}" r="70" fill="none" stroke="#E4B750" stroke-width="16"/>`;
    s += `<rect x="${JP.x - JP.r - 80}" y="${JP.sill}" width="${JP.r * 2 + 160}" height="56" rx="14" fill="${shade(MURO.base, 0.8)}" ${stk(9)}/><rect x="${JP.x - JP.r - 80}" y="${JP.sill + 40}" width="${JP.r * 2 + 160}" height="16" rx="8" fill="#000" opacity="0.14"/>`;
    return s + frente;
  }
  function servoJan(i, t, o = {}) {
    const v = SV[i];
    return fig({ x: v.x + (o.dx || 0), y: v.cab + 398 * v.s + (o.dy || 0), s: v.s, c: SERVO(i), noShadow: true, t, bob: Math.sin(t * 2.6 + i) * 2, ...o });
  }
  const jezJanela = (t, o = {}) => fig({ x: JW.x, y: JW.cabeca + 398 * JW.s, s: JW.s, c: JEZ, crown: true, noShadow: true, t, ...o });

  // ------------------------------------------------------------------ B. o quarto dela, aberto
  // penteadeira com espelho à esquerda, janela no meio (com a estrada de Jezreel lá fora), porta à direita
  const QJ = { jx: 1060, jw: 300, jtopo: 250, jbase: 650, porta: 1640, chao: 800 };
  function quartoRainha(t, o = {}) {
    const P = '#8A4A44';
    let s = rect(-500, -400, 2920, 1900, P);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 19; c++) { const x = c * 150 - (r % 2) * 75 - 300, y = 90 + r * 96; s += `<path d="M ${x} ${y - 20} l 20 20 l -20 20 l -20 -20 Z" fill="#9A5450" opacity="0.8"/>`; }
    s += rect(-500, -400, 2920, 440, '#6A3236') + rect(-500, 36, 2920, 24, 'url(#jzGold)', stk(4.5));
    // tapeçaria atrás da penteadeira
    s += rect(80, 130, 460, 520, '#7E2E36', stk(7));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 160 + c * 150, y = 200 + r * 120; s += `<path d="M ${x} ${y - 40} L ${x + 40} ${y} L ${x} ${y + 40} L ${x - 40} ${y} Z" fill="${(r + c) % 2 ? '#A2464C' : '#C68A3A'}" stroke="#5A1F25" stroke-width="3"/>`; }
    s += rect(80, 130, 460, 28, 'url(#jzGold)', stk(5)) + rect(80, 622, 460, 28, 'url(#jzGold)', stk(5));
    // janela: o céu da tarde, os morros e a estrada que vem para Jezreel
    const d = arcoW(QJ.jx, QJ.jw, QJ.jtopo, QJ.jbase), id = 'j6q' + (UID++);
    s += `<path d="${arcoW(QJ.jx, QJ.jw + 50, QJ.jtopo - 26, QJ.jbase)}" fill="#B9894A" ${stk(7)}/>`;
    let fora = `<rect x="${QJ.jx - 200}" y="${QJ.jtopo - 20}" width="400" height="460" fill="url(#jzSkyGold)"/><circle cx="${QJ.jx + 70}" cy="${QJ.jtopo + 130}" r="110" fill="url(#jzGlowW)" opacity="0.8"/><circle cx="${QJ.jx + 70}" cy="${QJ.jtopo + 130}" r="26" fill="#FFF6D6"/>`;
    fora += hills(560, 22, 0.012, 5, '#C8A07A', 0, QJ.jx - 200, QJ.jx + 200) + hills(600, 14, 0.02, 7, '#B98E66', 0, QJ.jx - 200, QJ.jx + 200);
    fora += `<path d="M ${QJ.jx - 200} 612 Q ${QJ.jx} 596 ${QJ.jx + 200} 604" fill="none" stroke="#E6CDA4" stroke-width="7"/>`;
    if (o.poeira > 0) { const px = lerp(QJ.jx + 190, QJ.jx - 90, o.poeira); fora += rastro(px + 14, 604, t, { n: 7, len: 130, s: 0.34, rate: 2.2, dir: 1, c: '#F2E4C8' }) + bigaJeu({ x: px, y: 610, s: 0.14, gallop: t * 15, spin: t * 26, t, flip: true }); }
    s += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${fora}</g><path d="${d}" fill="none" ${stk(8)}/><rect x="${QJ.jx - QJ.jw / 2 - 26}" y="${QJ.jbase - 8}" width="${QJ.jw + 52}" height="30" rx="8" fill="#B9894A" ${stk(6)}/>`;
    s += `<path d="M ${QJ.jx - 140} 290 L ${QJ.jx + 140} 290 L ${QJ.jx + 380} 1480 L ${QJ.jx - 520} 1480 Z" fill="url(#jzBeam)" opacity="0.5"/>` + ciscos(t, QJ.jx - 300, 300, 600, 600, 18, 9);
    s += cortina(QJ.jx - QJ.jw / 2 - 90, 200, 110, 520, t, '#C68A3A') + cortina(QJ.jx + QJ.jw / 2 - 20, 200, 110, 520, t + 1, '#C68A3A', -1);
    // porta
    const p = QJ.porta;
    s += `<path d="M ${p - 150} ${QJ.chao + 70} L ${p - 150} 460 C ${p - 150} 340 ${p + 150} 340 ${p + 150} 460 L ${p + 150} ${QJ.chao + 70} Z" fill="#B9894A" ${stk(7)}/><path d="M ${p - 118} ${QJ.chao + 70} L ${p - 118} 470 C ${p - 118} 376 ${p + 118} 376 ${p + 118} 470 L ${p + 118} ${QJ.chao + 70} Z" fill="#2A1A1E" ${stk(6)}/>`;
    s += `<path d="M ${p + 118} ${QJ.chao + 70} L ${p + 118} 470 L ${p + 210} 430 L ${p + 210} ${QJ.chao + 110} Z" fill="#7A563C" ${stk(7)}/>` + [0, 1, 2].map((i) => `<line x1="${p + 140 + i * 24}" y1="${462 - i * 10}" x2="${p + 140 + i * 24}" y2="${QJ.chao + 78 + i * 12}" stroke="#5A3E2A" stroke-width="5"/>`).join('');
    // chão
    s += rect(-500, QJ.chao, 2920, 700, 'url(#jzPiso)') + `<line x1="-500" y1="${QJ.chao}" x2="2420" y2="${QJ.chao}" ${stk(7)}/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${960 + i * 170}" y1="${QJ.chao}" x2="${960 + i * 520}" y2="1480" stroke="#22141A" stroke-width="4" opacity="0.5"/>`;
    s += `<path d="M 380 900 L 1460 900 L 1700 1480 L 140 1480 Z" fill="#8E2F45" ${stk(6)}/><path d="M 410 900 L 440 900 L 220 1480 L 170 1480 Z M 1400 900 L 1430 900 L 1660 1480 L 1610 1480 Z" fill="#E4B750" opacity="0.85"/>`;
    // penteadeira: mesa, espelho em pé, potes e a coroa na almofada
    s += `<path d="M 170 ${QJ.chao - 140} L 170 380 A 120 120 0 0 1 410 380 L 410 ${QJ.chao - 140} Z" fill="url(#jzBronze)" ${stk(8)}/><path d="M 196 ${QJ.chao - 150} L 196 384 A 94 94 0 0 1 384 384 L 384 ${QJ.chao - 150} Z" fill="#CFE3F7" ${stk(6)}/><path d="M 220 600 L 330 330 L 360 330 L 250 600 Z" fill="#FFFFFF" opacity="0.3"/>`;
    s += rect(110, QJ.chao - 150, 400, 40, '#6B4A33', stk(7)) + rect(130, QJ.chao - 110, 30, 180, '#5A3E2A', stk(6)) + rect(460, QJ.chao - 110, 30, 180, '#5A3E2A', stk(6));
    s += potinho(160, QJ.chao - 150, 0.85) + potinho(470, QJ.chao - 150, 0.7) + lamparina(250, QJ.chao - 150, 0.55, t);
    if (o.coroa !== false) s += `<path d="M 340 ${QJ.chao - 150} C 340 ${QJ.chao - 186} 470 ${QJ.chao - 186} 470 ${QJ.chao - 150} Z" fill="#2383E2" ${stk(5)}/>` + G(405, QJ.chao - 172, 0.6, crownSvg(JEZ.gems, 0.4 + 0.4 * Math.sin(t * 3)));
    s += lampPe(820, QJ.chao + 80, 0.9, t);
    return s;
  }

  // ------------------------------------------------------------------ C. o espelho (o vidro é a câmera)
  const VD = 'M 520 1300 L 520 520 A 440 440 0 0 1 1400 520 L 1400 1300 Z';
  function reflexo(t) {
    let s = rect(-200, -200, 2400, 1600, '#8A4A44');
    s += rect(260, 200, 520, 760, '#7E2E36', stk(8));
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const x = 360 + c * 160, y = 300 + r * 140; s += `<path d="M ${x} ${y - 46} L ${x + 46} ${y} L ${x} ${y + 46} L ${x - 46} ${y} Z" fill="${(r + c) % 2 ? '#A2464C' : '#C68A3A'}"/>`; }
    s += `<path d="M 1050 1300 L 1050 420 A 170 170 0 0 1 1390 420 L 1390 1300 Z" fill="url(#jzSkyGold)" ${stk(8)}/><circle cx="1000" cy="800" r="420" fill="url(#jzGlow)" opacity="0.45"/>`;
    return borra(s, 7);
  }
  function molduraEspelho() {
    const fora = 'M -500 -400 L 2420 -400 L 2420 1480 L -500 1480 Z';
    let s = `<path fill-rule="evenodd" d="${fora} ${VD}" fill="#6A3236"/>`;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 18; c++) { const x = c * 150 - (r % 2) * 75 - 300, y = 40 + r * 120; if (x < 470 || x > 1450) s += `<path d="M ${x} ${y - 22} l 22 22 l -22 22 l -22 -22 Z" fill="#7E3E40" opacity="0.8"/>`; }
    s += `<path fill-rule="evenodd" d="M 450 1300 L 450 520 A 510 510 0 0 1 1470 520 L 1470 1300 Z ${VD}" fill="url(#jzBronze)"/><path fill-rule="evenodd" d="M 450 1300 L 450 520 A 510 510 0 0 1 1470 520 L 1470 1300 Z ${VD}" fill="#3A2214" opacity="0.3"/>`;
    s += `<path d="M 450 1300 L 450 520 A 510 510 0 0 1 1470 520 L 1470 1300" fill="none" ${stk(10)}/><path d="${VD}" fill="none" ${stk(12)}/><path d="M 486 1300 L 486 520 A 474 474 0 0 1 1434 520 L 1434 1300" fill="none" stroke="#F2C24E" stroke-width="7" opacity="0.8"/>`;
    for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI; s += `<circle cx="${f1(960 + Math.cos(a) * 492)}" cy="${f1(520 + Math.sin(a) * 492)}" r="11" fill="url(#jzGold)" ${stk(4)}/>`; }
    for (let y = 600; y < 1100; y += 120) s += `<circle cx="468" cy="${y}" r="11" fill="url(#jzGold)" ${stk(4)}/><circle cx="1452" cy="${y}" r="11" fill="url(#jzGold)" ${stk(4)}/>`;
    return s;
  }
  const brilhoVidro = () => { const id = 'j6vd' + (UID++); return `<clipPath id="${id}"><path d="${VD}"/></clipPath><g clip-path="url(#${id})"><path d="M 520 860 L 900 80 L 1010 80 L 630 860 Z M 1180 1100 L 1400 620 L 1400 760 L 1240 1100 Z" fill="#FFFFFF" opacity="0.07"/></g>`; };

  // ------------------------------------------------------------------ D. o palácio por fora, alto (a janela lá em cima, o portão embaixo)
  // A mesma arquitetura do palacioFora do comum.js, com a janela mais alta, para a queda ter altura.
  const FA = { x: 1180, w: 380, topo: -720, base: -300, portao: 560, chao: 960 };
  function fachadaAlta(t, dentro = '', o = {}) {
    let s = `<rect x="-600" y="-1900" width="3120" height="3700" fill="url(#jzSkyGold)"/><circle cx="260" cy="-1320" r="520" fill="url(#jzGlowW)" opacity="0.55"/>`;
    s += muro(-500, -1120, 2420, FA.chao, MURO, 77);
    for (let i = 0; i < 16; i++) s += rect(-460 + i * 180, -1190, 100, 74, MURO.base, stk(7));
    s += `<rect x="-500" y="-1124" width="2920" height="34" fill="${shade(MURO.base, 0.86)}" ${stk(7)}/><rect x="-500" y="-1090" width="2920" height="160" fill="#000" opacity="0.07"/><rect x="-500" y="${FA.chao - 140}" width="2920" height="140" fill="#000" opacity="0.08"/>`;
    // uma janelinha fechada mais adiante e as bandeiras
    s += `<path d="${arcoW(260, 150, -760, -500)}" fill="${shade(MURO.base, 0.88)}" ${stk(6)}/><path d="${arcoW(260, 110, -740, -510)}" fill="#7A563C" ${stk(5)}/><line x1="260" y1="-680" x2="260" y2="-510" stroke="#5A3E2A" stroke-width="5"/>`;
    s += bandeira(620, -980, 150, t, '#8E2F45') + bandeira(1720, -980, 150, t + 1.2, '#8E2F45') + trepadeira(1520, FA.chao, -420);
    // a janela dela
    const d = arcoW(FA.x, FA.w, FA.topo, FA.base), id = 'j6f' + (UID++);
    s += `<path d="${arcoW(FA.x, FA.w + 56, FA.topo - 28, FA.base)}" fill="${shade(MURO.base, 0.88)}" ${stk(7)}/>`;
    s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#3A2228"/><g clip-path="url(#${id})">${cortina(FA.x - FA.w / 2, FA.topo + 10, 80, 420, t, '#7A2A3C') + cortina(FA.x + FA.w / 2 - 80, FA.topo + 10, 80, 420, t + 1.4, '#7A2A3C', -1)}${dentro}</g><path d="${d}" fill="none" ${stk(8)}/>`;
    // o portão
    const p = FA.portao;
    s += `<path d="M ${p - 170} ${FA.chao} L ${p - 170} 640 C ${p - 170} 500 ${p + 170} 500 ${p + 170} 640 L ${p + 170} ${FA.chao} Z" fill="${shade(MURO.base, 0.8)}" ${stk(7)}/>`;
    s += `<path d="${portaoVao()}" fill="#3A2A22" ${stk(6)}/><path d="M ${p - 130} ${FA.chao} L ${p - 130} 660 C ${p - 130} 590 ${p - 60} 560 ${p - 20} 556 L ${p - 20} ${FA.chao} Z" fill="#F3E3C0" opacity="0.22"/>`;
    s += `<path d="M ${p + 150} ${FA.chao} L ${p + 150} 700 L ${p + 250} 676 L ${p + 250} ${FA.chao + 20} Z" fill="#7A563C" ${stk(7)}/>` + [0, 1, 2].map((i) => `<line x1="${p + 172 + i * 26}" y1="${696 - i * 7}" x2="${p + 172 + i * 26}" y2="${FA.chao + 6 + i * 6}" stroke="#5A3E2A" stroke-width="5"/>`).join('');
    s += patio(FA.chao) + palmeira(90, FA.chao + 30, 1.2, t) + palmeira(1800, FA.chao + 40, 1.3, t + 1.5);
    return s;
  }
  const portaoVao = () => { const p = FA.portao; return `M ${p - 130} ${FA.chao} L ${p - 130} 660 C ${p - 130} 550 ${p + 130} 550 ${p + 130} 660 L ${p + 130} ${FA.chao} Z`; };
  function parapeitoFA() {
    const x0 = FA.x - FA.w / 2 - 40, w = FA.w + 80, b = FA.base;
    return `<path d="M ${x0 + 44} ${b + 24} L ${x0 + w - 44} ${b + 24} L ${x0 + w - 44} ${b + 250} L ${FA.x} ${b + 306} L ${x0 + 44} ${b + 250} Z" fill="#8E2F45" ${stk(6)}/><path d="M ${x0 + 44} ${b + 230} L ${FA.x} ${b + 286} L ${x0 + w - 44} ${b + 230}" fill="none" stroke="#E4B750" stroke-width="10"/><circle cx="${FA.x}" cy="${b + 140}" r="34" fill="none" stroke="#E4B750" stroke-width="8"/>` +
      `<rect x="${x0}" y="${b - 6}" width="${w}" height="38" rx="10" fill="${shade(MURO.base, 0.82)}" ${stk(6)}/>`;
  }
  function patio(y0) {
    let s = `<rect x="-500" y="${y0}" width="2920" height="900" fill="#DCC8A8"/><line x1="-500" y1="${y0}" x2="2420" y2="${y0}" ${stk(7)}/>`;
    for (let r = 0; r < 7; r++) { const y = y0 + 12 + r * r * 12 + r * 26, h = 18 + r * 10, w = 150 + r * 36; for (let c = -4; c < 20; c++) { const x = c * w - (r % 2) * w / 2 - 80; if ((c * 7 + r * 3) % 4 === 0) s += `<rect x="${f1(x + 6)}" y="${f1(y + 4)}" width="${f1(w - 12)}" height="${f1(h)}" rx="8" fill="#E6D4B6"/>`; s += `<path d="M ${f1(x)} ${f1(y)} l 0 ${f1(h + 8)}" stroke="#B9A27E" stroke-width="3.5"/>`; } s += `<line x1="-500" y1="${f1(y)}" x2="2420" y2="${f1(y)}" stroke="#B9A27E" stroke-width="3.5"/>`; }
    return s;
  }
  // Jezabel na janela alta (a escala do plano aberto)
  const JFs = 0.78;
  const jezAlta = (t, o = {}) => fig({ x: FA.x + (o.dx || 0), y: FA.base + 182 * (JFs / 0.78) + (o.dy || 0), s: JFs, c: JEZ, crown: true, noShadow: true, t, ...o });

  // ------------------------------------------------------------------ E. Jeú de perto, no carro (de baixo da janela)
  const JU = { x: 960, s: 1.45, cabeca: 400 };
  function fundoPatio(t) {
    let s = `<rect x="-400" y="-400" width="2720" height="1900" fill="url(#jzSkyGold)"/>` + cloud(((300 + t * 14) % 2400) - 300, 120, 1.4, '#FFF4E4', '#EBCFB0') + cloud(((1500 + t * 9) % 2400) - 300, 60, 1.0, '#FFF4E4', '#EBCFB0');
    s += muro(-400, 280, 2320, 860, MURO, 81, 110) + `<rect x="-400" y="256" width="2720" height="40" fill="${shade(MURO.base, 0.84)}"/>`;
    for (let i = 0; i < 11; i++) s += rect(-360 + i * 250, 180, 150, 84, MURO.base);
    s += `<path d="M 120 860 L 120 560 A 180 180 0 0 1 480 560 L 480 860 Z" fill="#2B1E1E"/>` + bandeira(1560, 380, 200, t, '#8E2F45') + bandeira(380, 330, 170, t + 1, '#8E2F45');
    s += `<rect x="-400" y="860" width="2720" height="700" fill="#DCC8A8"/>`;
    return borra(s, 7);
  }
  function frenteCarro() {
    const d = `M ${JU.x - 380} 1200 L ${JU.x - 380} 820 Q ${JU.x} 700 ${JU.x + 380} 820 L ${JU.x + 380} 1200 Z`;
    let s = `<path d="${d}" fill="#8A6642" ${stk(10)}/><path d="${d}" fill="url(#jzShBody)"/><path d="M ${JU.x - 380} 820 Q ${JU.x} 700 ${JU.x + 380} 820" fill="none" stroke="#E4B750" stroke-width="16" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, x = JU.x - 380 + 760 * u, y = 820 - 240 * u * (1 - u) + 36; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="8" fill="#E4B750" ${stk(3)}/>`; }
    s += `<path d="M ${JU.x - 300} 980 L ${JU.x + 300} 980" stroke="#6B4A33" stroke-width="7" stroke-linecap="round"/>`;
    return s;
  }
  function jeuPlano(t, o) {
    const jf = fig({ x: JU.x + (o.dx || 0), y: JU.cabeca + 398 * JU.s + (o.dy || 0), s: JU.s, c: JEU, noShadow: true, t, cloakWind: 0.12, bob: Math.sin(t * 2.4) * 2.5, ...o,
      face: { plume: Math.sin(t * 3) * 6, ...(o.face || {}) },
      armL: { to: [-76, -168], hand: 'fist', ...(o.armL || {}) }, armR: { to: [76, -168], hand: 'fist', ...(o.armR || {}) } });
    const redeas = `<path d="M ${JU.x - 120} 760 Q ${JU.x - 150} 930 ${JU.x - 90} 1120 M ${JU.x + 120} 760 Q ${JU.x + 150} 930 ${JU.x + 90} 1120" fill="none" ${stk(8)}/>`;
    return fundoPatio(t) + (o.atras || '') + jf.tras + jf.corpo + jf.ombros + (o.armR && o.armR.alto ? jf.bracoR : '') + jf.cabeca + frenteCarro() + redeas + jf.bracoL + (o.armR && o.armR.alto ? '' : jf.bracoR) + (o.frente || '');
  }

  // ------------------------------------------------------------------ F. o salão: Jeú à mesa (2 Kings 9:34)
  // a mesa na frente do trono; "sentado", Jeú fica atrás da mesa, mais baixo (MS.senta), e a toalha cobre o resto
  const MS = { x0: 560, x1: 1360, topo: 740, senta: 950, pe: 880, s: 0.86 };
  const naMesa = (sen = 1) => (MS.topo - 4 - lerp(MS.pe, MS.senta, sen)) / MS.s;   // y (no boneco) da mão apoiada na mesa
  function mesa(t, o = {}) {
    let s = `<path d="M ${MS.x0 - 30} ${MS.topo} L ${MS.x1 + 30} ${MS.topo} L ${MS.x1 + 60} ${MS.topo + 200} L ${MS.x0 - 60} ${MS.topo + 200} Z" fill="#EDE4D2" ${stk(7)}/><path d="M ${MS.x0 - 50} ${MS.topo + 150} L ${MS.x1 + 50} ${MS.topo + 150}" stroke="#8E2F45" stroke-width="16"/><path d="M ${MS.x0 - 54} ${MS.topo + 176} L ${MS.x1 + 54} ${MS.topo + 176}" stroke="#E4B750" stroke-width="6"/>`;
    s += `<rect x="${MS.x0 - 40}" y="${MS.topo - 16}" width="${MS.x1 - MS.x0 + 80}" height="26" rx="8" fill="#F6F1E4" ${stk(6)}/>`;
    // a comida da rainha
    s += `<ellipse cx="${MS.x0 + 140}" cy="${MS.topo - 10}" rx="110" ry="20" fill="url(#jzBronze)" ${stk(5)}/>` + paoSvg(MS.x0 + 110, MS.topo - 30, 0.9) + paoSvg(MS.x0 + 170, MS.topo - 40, 0.8);
    if (o.uvas !== false) s += [[0, 0], [-16, -18], [16, -18], [-8, -36], [8, -36], [0, -54], [-24, 0], [24, 0]].map(([a, b]) => `<circle cx="${MS.x1 - 160 + a}" cy="${MS.topo - 22 + b}" r="14" fill="#6B4A7A" ${stk(3)}/>`).join('') + `<path d="M ${MS.x1 - 160} ${MS.topo - 76} q 8 -20 22 -24" stroke="#5A4630" stroke-width="5" fill="none"/>`;
    s += jarroSvg(MS.x1 - 60, MS.topo - 8, 0.9);
    if (o.taca !== false) s += tacaSvg(o.tacaX || MS.x0 + 330, MS.topo - 6, 0.95);
    return s;
  }
  // salão com Jeú e a mesa. o: jeu {opções do fig}, sentado (0 em pé a 1 sentado), extra (atrás da mesa), frente, fundoBorra
  function salaoJeu(t, o = {}) {
    let bg = salaoW(t, { lampAcesa: true });
    if (o.fundoBorra) bg = borra(bg, o.fundoBorra);
    const sen = o.sentado ?? 1;
    const jx = o.jx ?? 960, jy = lerp(MS.pe, MS.senta, sen) + (o.jdy || 0);
    const jf = fig({ x: jx, y: jy, s: MS.s, c: JEU, t, noShadow: true, bob: Math.sin(t * 2.2) * 2, cloakWind: 0.05, ...(o.jeu || {}) });
    return bg + (o.atras || '') + jf.sombra + jf.tras + jf.pes + jf.corpo + jf.ombros + jf.cabeca + (o.bracosAtras ? jf.bracoL + jf.bracoR : '') + mesa(t, o.mesa) + (o.bracosAtras ? '' : jf.bracoL + jf.bracoR) + (o.frente || '');
  }

  // ------------------------------------------------------------------ G. memória: Zinri (1 Kings 16:9-18)
  function casaArsa(t) {
    let s = rect(-500, -400, 2920, 1900, '#6A4A3A') + rect(-500, -400, 2920, 380, '#5A3C30') + rect(-500, -26, 2920, 20, '#8A6642', stk(4));
    s += `<path d="M 1500 700 L 1500 300 A 130 130 0 0 1 1760 300 L 1760 700 Z" fill="#22223A" ${stk(7)}/><circle cx="1680" cy="330" r="30" fill="#F3EBD2"/><circle cx="1696" cy="322" r="27" fill="#22223A"/>`;
    s += rect(-500, 740, 2920, 740, '#4A3428') + `<line x1="-500" y1="740" x2="2420" y2="740" ${stk(7)}/>`;
    for (let i = -6; i <= 7; i++) s += `<line x1="${960 + i * 200}" y1="740" x2="${960 + i * 520}" y2="1480" stroke="#2E1E18" stroke-width="4" opacity="0.6"/>`;
    s += lampPe(300, 860, 0.9, t) + lampPe(1300, 860, 0.8, t + 2);
    return s;
  }

  // ------------------------------------------------------------------ H. o campo junto ao muro, à noite e de madrugada
  const mato = (x, y, k, cor) => `<path d="M ${f1(x - 60 * k)} ${f1(y)} q ${f1(10 * k)} ${f1(-140 * k)} ${f1(-40 * k)} ${f1(-230 * k)} q ${f1(70 * k)} ${f1(80 * k)} ${f1(80 * k)} ${f1(220 * k)} q ${f1(20 * k)} ${f1(-170 * k)} ${f1(90 * k)} ${f1(-250 * k)} q ${f1(-30 * k)} ${f1(150 * k)} ${f1(-6 * k)} ${f1(250 * k)} q ${f1(40 * k)} ${f1(-120 * k)} ${f1(110 * k)} ${f1(-170 * k)} q ${f1(-50 * k)} ${f1(90 * k)} ${f1(-40 * k)} ${f1(180 * k)} Z" fill="${cor}" ${stk(4 * k)}/>`;
  // o alto do morro (as duas curvas do desenho), para os cães pisarem nele
  const MORRO = [[[980, 760], [1200, 600], [1500, 560], [1760, 600]], [[1760, 600], [1960, 630], [2200, 700], [2420, 760]]];
  const morroY = (x) => {
    for (const [p0, p1, p2, p3] of MORRO) {
      if (x < p0[0] || x > p3[0]) continue;
      let a = 0, b = 1;
      for (let k = 0; k < 24; k++) { const m = (a + b) / 2, u = 1 - m, bx = u * u * u * p0[0] + 3 * u * u * m * p1[0] + 3 * u * m * m * p2[0] + m * m * m * p3[0]; if (bx < x) a = m; else b = m; }
      const m = (a + b) / 2, u = 1 - m;
      return u * u * u * p0[1] + 3 * u * u * m * p1[1] + 3 * u * m * m * p2[1] + m * m * m * p3[1];
    }
    return 760;
  };
  function campoAurora(t, o = {}) {
    let s = ceu('aurora', t);
    s += `<circle cx="1620" cy="520" r="520" fill="url(#jzGlowW)" opacity="0.55"/><circle cx="1620" cy="560" r="70" fill="#FFF3D8"/>`;
    s += hills(560, 40, 0.003, 15, '#B48A88', 0, 900, 2420) + hills(640, 50, 0.0045, 17, '#94707A', t * 0.5, 900, 2420);
    // o morro onde os cães somem
    s += `<path d="M 980 760 C 1200 600 1500 560 1760 600 C 1960 630 2200 700 2420 760 L 2420 1480 L 980 1480 Z" fill="#6E5560" ${stk(6)}/>`;
    if (o.caes) s += o.caes;
    // o muro de Jezreel termina numa torre
    const pal = { base: '#A88A86', line: '#7A5E5E' };
    const idm = 'j6m' + (UID++), idt = 'j6t' + (UID++);
    s += `<clipPath id="${idm}"><rect x="-500" y="270" width="1500" height="490"/></clipPath><clipPath id="${idt}"><rect x="900" y="120" width="220" height="640"/></clipPath>`;
    s += `<g clip-path="url(#${idm})">${muro(-500, 270, 1000, 760, pal, 61, 76)}</g>` + `<path d="M -500 270 L 1000 270" ${stk(7)}/>`;
    for (let i = 0; i < 9; i++) s += rect(-480 + i * 150, 216, 92, 58, pal.base, stk(6));
    s += `<g clip-path="url(#${idt})">${muro(900, 120, 1120, 760, pal, 63, 70)}</g>` + `<rect x="900" y="120" width="220" height="640" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(890 + i * 84, 70, 56, 54, pal.base, stk(5))).join('') + `<rect x="1000" y="120" width="120" height="640" fill="#2A1A2A" opacity="0.18"/>`;
    s += rect(-500, 760, 2920, 760, '#9A7E70') + `<line x1="-500" y1="760" x2="980" y2="760" ${stk(6)}/>`;
    const r = rng(29);
    for (let i = 0; i < 34; i++) { const x = -400 + r() * 2720, y = 780 + r() * 660, k = 0.5 + (y - 760) / 700; s += r() < 0.5 ? `<path d="M ${f1(x)} ${f1(y)} q ${f1(4 * k)} ${f1(-22 * k)} ${f1(-6 * k)} ${f1(-38 * k)} M ${f1(x + 8 * k)} ${f1(y)} q ${f1(2 * k)} ${f1(-18 * k)} ${f1(12 * k)} ${f1(-30 * k)}" stroke="#6A6A4A" stroke-width="${f1(3.5 * k)}" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(14 * k)}" ry="${f1(8 * k)}" fill="#B09080" ${stk(2.5 * k)}/>`; }
    // a cova aberta e vazia, a terra amontoada, a pá largada e o pano que não foi usado
    const cx = 560, cy = 900;
    s += `<path d="M ${cx - 260} ${cy - 30} C ${cx - 220} ${cy - 120} ${cx + 200} ${cy - 130} ${cx + 270} ${cy - 30} Z" fill="#7A5A48" ${stk(6)}/>` + [[-150, -70], [-40, -95], [80, -88], [180, -60]].map(([a, b]) => `<ellipse cx="${cx + a}" cy="${cy + b}" rx="16" ry="9" fill="#5E4436"/>`).join('');
    s += `<path d="M ${cx - 230} ${cy - 10} L ${cx + 230} ${cy - 10} L ${cx + 260} ${cy + 70} L ${cx - 260} ${cy + 70} Z" fill="#2A1C1C" ${stk(6)}/><path d="M ${cx - 230} ${cy - 10} L ${cx + 230} ${cy - 10} L ${cx + 220} ${cy + 18} L ${cx - 220} ${cy + 18} Z" fill="#4A3230"/>`;
    s += `<ellipse cx="${cx}" cy="${cy + 80}" rx="300" ry="14" fill="#000" opacity="0.15"/>`;
    s += pa(cx + 350, cy - 40, 0.9, 64) + panoDobrado(cx - 400, cy + 30, 0.9, -4 + Math.sin(t * 3) * (o.vento || 0) * 3);
    // pegadas de cão saindo da beira da cova, rumo ao morro
    const rp = rng(41);
    for (let x = cx + 300, i = 0; x < cx + 1200; x += 70, i++) { const yy = cy + 40 - i * 10 + (i % 2) * 26, k = 0.8; s += `<g transform="translate(${f1(x)} ${f1(yy)}) scale(${k}) rotate(${f1(70 + rp() * 16)})" fill="#5E4436" opacity="0.75"><ellipse cx="0" cy="6" rx="11" ry="9"/><circle cx="-11" cy="-8" r="4.5"/><circle cx="-4" cy="-13" r="4.5"/><circle cx="4" cy="-13" r="4.5"/><circle cx="11" cy="-8" r="4.5"/></g>`; }
    // a poeira que o vento leva rente ao chão
    if (o.vento) { const k = o.vento; let po = ''; for (let i = 0; i < 9; i++) { const u = ((t * 0.45 + i / 9) % 1); po += `<ellipse cx="${f1(cx - 700 + u * 1700)}" cy="${f1(cy - 10 - (i % 3) * 34 - u * 30)}" rx="${f1(120 + u * 90)}" ry="${f1(14 + (i % 2) * 6)}" fill="#E8D0C0" opacity="${r3(0.4 * k * Math.sin(u * PI))}"/>`; } s += borra(po, 7); }
    return s;
  }
  // os cães, em silhueta contra a aurora, indo embora pelo alto do morro
  function caesIndo(t, t0) {
    const d = t - t0;
    let s = '';
    [[0, 0.42, 0], [1, 0.38, 0.5], [2, 0.36, 0.9]].forEach(([i, k, atr]) => {
      const x = 1300 + (d - atr) * 150 - i * 40, y = morroY(x) + 4;
      if (x < 2300) s += cao({ x, y: y - Math.abs(Math.sin(t * 9 + i)) * 3, s: k, walk: t * 9 + i, t, col: '#2A1E2A', rim: '#E8A88A', wag: 0.3 });
    });
    return s;
  }

  // ====================================================================== os planos
  // ---------------------------------------------------- 77. "A da janela.": a janela vazia, a cortina no vento
  function scJanelaVazia(t) {
    const u = prog(t, K.jan, K.quarto);
    let s = janelaPerto(t, '', passaros(t, 3, 40, 11), { vento: 1 });
    return out(camF(s, 960, 400, lerp(1.0, 1.08, E.inOut(u)), 960, 440), { vig: 1.15 });
  }

  // ---------------------------------------------------- 78a. "Quando soube que Jeú tinha entrado em Jezreel": o recado
  function scQuarto(t) {
    const T0 = K.quarto, tJ = pal(78, 'Jehu'), tZ = pal(78, 'Jezreel'), tF = wt(78, 'Jezebel') - 0.55;
    const corre = prog(t, T0 + 0.2, tJ + 0.1);
    const curva = EZ.over(prog(t, tJ + 0.05, tJ + 0.3)), sai = E.inOut(prog(t, tF + 0.1, tF + 0.6));
    const vxS = lerp(2160, 1420, E.out(corre)) + sai * 160;
    const olhaJan = E.inOut(prog(t, tZ - 0.45, tZ - 0.25)) * (1 - E.inOut(prog(t, tF - 0.2, tF + 0.05)));
    let s = quartoRainha(t, { poeira: prog(t, tZ - 0.6, tF + 0.6) });
    s += fig({ x: vxS, y: 890, s: 0.9, c: SERVO(2), t, walk: (corre > 0 && corre < 1) || (sai > 0 && sai < 1) ? t * 12 : null, lean: -16 * curva * (1 - sai) + 6 * sai,
      face: { look: [lerp(-1, -0.6, olhaJan), lerp(0, -0.4, olhaJan)], wide: 0.7, brow: [[-0.6, 0.6], [-0.6, 0.6]], curve: -0.4, sweat: true, blink: piscar(t, 1.1) },
      armL: curva > 0 && sai < 0.5 ? { to: [lerp(-108, -230, curva), lerp(-128, -360, curva)], hand: 'point' } : null, armR: curva > 0 && sai < 0.5 ? { to: [60, -220], hand: 'open', front: true } : null }).tudo;
    // ela, na penteadeira: ouve, olha a janela e não se assusta; um gesto de mão manda o servo embora
    const ouve = EZ.snap(prog(t, tJ - 0.05, tJ + 0.12)), volta = E.inOut(prog(t, tF - 0.25, tF + 0.1)), aceno = prog(t, tF + 0.05, tF + 0.55);
    const ac = aceno > 0 && aceno < 1, ajeita = Math.sin(t * 3) * 6 * (1 - ouve);
    const lk = ouve < 1 ? [lerp(-0.95, 1, ouve), 0] : olhaJan > 0.01 ? [lerp(1, 0.7, olhaJan), lerp(0, -0.5, olhaJan)] : [lerp(1, -0.9, E.inOut(prog(t, tF + 0.4, tF + 0.7))), 0];
    s += fig({ x: 640, y: 890, s: 0.95, c: JEZ, t, crown: false, tilt: lerp(-6, 0, ouve) + 4 * volta * (1 - prog(t, tF + 0.5, tF + 0.8)), bob: Math.sin(t * 2) * 2,
      face: { look: lk, lid: lerp(0.3, 0.05, ouve) + 0.4 * volta, brow: [[0, 0.6 * ouve * (1 - volta)], [-0.4 * volta, 0.6 * ouve + 0.4 * volta]], smirk: volta, curve: lerp(0.1, 0.4, volta), blink: piscar(t, 0.4) * (1 - ouve), ear: Math.sin(t * 6) * 4 },
      armL: { to: [lerp(-70 + ajeita, -96, ouve), lerp(-250, -200, ouve)], hand: 'fist', front: true, prop: (x, y) => potinho(x + 4, y + 40, 0.55) },
      armR: { to: ac ? [lerp(120, 190, Math.sin(aceno * PI)), lerp(-240, -300, Math.sin(aceno * PI))] : [108, -130], hand: ac ? 'open' : 'mitt' } }).tudo;
    return out(camF(s, 900, 560, 1.0 + 0.05 * prog(t, T0, K.espelho), 960, 540), { vig: 1 });
  }

  // ---------------------------------------------------- 78b. o espelho: pintou os olhos, arrumou o cabelo, a coroa, e sai
  function scEspelho(t) {
    const B = pal(78, 'painted', -0.06), p2 = wt(78, 'adorned'), tSai = K.fora - 0.5;
    const pinc = (dx) => (x, y) => `<line x1="${f1(x - dx * 4)}" y1="${f1(y - 4)}" x2="${f1(x - dx * 46)}" y2="${f1(y - 46)}" stroke="${OL}" stroke-width="13" stroke-linecap="round"/><line x1="${f1(x - dx * 4)}" y1="${f1(y - 4)}" x2="${f1(x - dx * 44)}" y2="${f1(y - 44)}" stroke="#2A2030" stroke-width="7" stroke-linecap="round"/>`;
    const tipR = kf2(t, [[B - 0.3, [200, -30]], [B + 0.02, [20, -402], EZ.snap], [B + 0.34, [72, -422], E.inOut], [B + 0.40, [78, -408], E.out], [B + 0.70, [240, -20], E.in]]);
    const tipL = kf2(t, [[B + 0.24, [-240, -20]], [B + 0.48, [-20, -402], EZ.snap], [B + 0.78, [-72, -422], E.inOut], [B + 0.86, [-78, -400], E.out], [B + 1.18, [-240, -20], E.in]]);
    const lin = [E.out(prog(t, B + 0.48, B + 0.78)), E.out(prog(t, B + 0.02, B + 0.34))];
    const fecha = [kf(t, [[B + 0.38, 0], [B + 0.46, 0.85], [B + 0.80, 0.85], [B + 0.88, 0]]), kf(t, [[B - 0.1, 0], [B - 0.02, 0.85], [B + 0.36, 0.85], [B + 0.44, 0]])];
    const pisca2 = Math.max(kf(t, [[B + 0.92, 0], [B + 0.97, 1], [B + 1.03, 0], [B + 1.09, 1], [B + 1.16, 0]]), t > p2 + 1.4 ? piscar(t, 0.4) : 0);
    const tC = p2 + 0.5, tL = tC + 0.46;
    const cy = kf(t, [[tC, 150], [tC + 0.3, -524, EZ.snap], [tL, -488, E.in]]);
    const maos = (sx) => kf2(t, [[B + 1.18, [sx * 286, 26]], [p2 + 0.1, [sx * 128, -392], EZ.snap], [p2 + 0.4, [sx * 152, -236], E.inOut], [tC, [sx * 78, 160], E.in], [tC + 0.3, [sx * 78, -508], EZ.snap], [tL, [sx * 78, -472], E.in], [tL + 0.34, [sx * 110, -140], E.inOut]]);
    const pousou = t >= tL, dep = Math.max(0, t - tL);
    const sorri = E.out(prog(t, tL + 0.12, tL + 0.4));
    const sai = prog(t, tSai, K.fora), corre = E.in(clamp((sai - 0.2) / 0.8)), xs = 960 + (sai > 0 ? lerp(0, -24, E.out(Math.min(1, sai * 4))) + corre * 1100 : 0);
    const cab = Math.sin(prog(t, p2 + 0.1, p2 + 0.5) * PI * 2) * 5 * (t < p2 + 0.5 ? 1 : 0) - corre * 22;
    const X = 960, S = 1.95, Y = 540 + 398 * S;
    const sob = kf(t, [[B - 0.05, 0], [B + 0.05, 0.7], [B + 0.85, 0.7], [B + 0.95, 0.1]]);
    const jz = fig({ x: xs, y: Y, s: S, c: { ...JEZ, semFaixa: true }, t, crown: pousou, noShadow: true,
      lean: corre * 9, hy: kf(t, [[tL, 0], [tL + 0.06, 9, E.out], [tL + 0.22, 0, E.inOut]]) + Math.sin(t * 2.2) * 1.5, tilt: kf(t, [[K.espelho, 3], [B, -3], [B + 0.46, 4], [B + 0.88, 0], [tL + 0.1, 0], [tL + 0.4, 5]]),
      face: { liner: lin, blink: [Math.max(fecha[0], pisca2), Math.max(fecha[1], pisca2)], lid: 0.45 * sorri, smirk: sorri, curve: lerp(0.1, 0.55, sorri), mouth: t > B - 0.02 && t < B + 0.84 ? 'o' : null, open: 0, sway: cab, ear: pousou ? Math.sin(dep * 18) * 12 * Math.exp(-dep * 5) : cab,
        look: [kf(t, [[B - 0.1, 0], [B + 0.02, 0.25], [B + 0.38, 0.25], [B + 0.5, -0.25], [B + 0.82, -0.25], [B + 0.92, 0]]), 0],
        brow: [[0.15 * sorri, sob + 0.2 * sorri], [-0.35 * sorri, sob + 0.75 * sorri]],
        crownDy: kf(t, [[tL, 8], [tL + 0.06, -7, E.out], [tL + 0.18, 0, E.inOut]]), glint: Math.sin(prog(t, tL + 0.02, tL + 0.5) * PI) },
      armR: t < B + 0.70 ? { to: [tipR[0] + 46, tipR[1] + 46], front: true, prop: pinc(1), propBack: true } : { to: maos(1), front: true, l1: 100, l2: 98 },
      armL: t < B + 1.18 ? { to: [tipL[0] - 46, tipL[1] + 46], front: true, prop: t > B + 0.24 ? pinc(-1) : null, propBack: true } : { to: maos(-1), front: true, l1: 100, l2: 98 } });
    const idv = 'j6e' + (UID++);
    let s = `<clipPath id="${idv}"><path d="${VD}"/></clipPath><g clip-path="url(#${idv})">` + reflexo(t) + jz.tras + jz.corpo + jz.ombros + jz.cabeca;
    if (t > tC - 0.02 && !pousou) s += G(xs, Y + cy * S, S, crownSvg(JEZ.gems, 0), kf(t, [[tC, -8], [tL, 0]]));
    s += jz.bracoL + jz.bracoR + `</g>` + brilhoVidro() + molduraEspelho();
    // fora do espelho: a lamparina e os potes da penteadeira (a mesa em primeiro plano, fora de foco)
    s += lamparina(260, 900, 1.1, t) + G(1660, 900, 1, `<rect x="-120" y="-150" width="240" height="150" rx="10" fill="#6B4A33" ${stk(7)}/><rect x="-100" y="-130" width="200" height="40" fill="#8A6642" ${stk(5)}/><circle cx="0" cy="-110" r="12" fill="url(#jzGold)" ${stk(4)}/>`);
    s += `<rect x="-500" y="900" width="2920" height="600" fill="#5E4030" ${stk(9)}/><rect x="-500" y="900" width="2920" height="24" fill="#7A563C"/>` + borra(potinho(560, 912, 1.9) + potinho(1380, 912, 1.5) + `<circle cx="1180" cy="892" r="26" fill="url(#jzGold)" ${stk(6)}/><circle cx="1240" cy="898" r="18" fill="#2383E2" ${stk(5)}/>`, 3);
    const z = kf(t, [[K.espelho, 1.05], [wt(78, 'adorned'), 1.0, E.out], [tL, 1.0], [tL + 0.12, 1.035, E.out], [tL + 0.5, 1.02]]);
    return out(camF(s, 960, 520, z, 960, 520), { vig: 0.95 });
  }

  // ---------------------------------------------------- 78c. "...ficou olhando de uma janela do palácio.": ela chega à janela
  function scNaJanela(t) {
    const T0 = K.fora, chega = E.out(prog(t, T0 + 0.05, T0 + 0.55)), debr = E.inOut(prog(t, T0 + 0.5, T0 + 0.95));
    const jz = jezAlta(t, { dx: lerp(-170, 0, chega), hy: debr * 14, tilt: debr * 5, bob: Math.sin(t * 2) * 2, walk: chega < 0.9 ? t * 10 : null,
      face: { liner: [1, 1], lid: 0.35, smirk: 1, curve: 0.35, look: [lerp(0.6, -0.6, debr), lerp(0, 0.85, debr)], blink: piscar(t, 0.3), brow: [[0.2, 0.2], [-0.3, 0.5]] },
      armL: { to: [lerp(-108, -70, debr), lerp(-128, -232, debr)] }, armR: { to: [lerp(108, 70, debr), lerp(-128, -236, debr)] } });
    const dentroB = chega < 0.98;
    let s = fachadaAlta(t, jz.tras + jz.corpo + jz.cabeca + (dentroB ? jz.bracoL + jz.bracoR : '')) + parapeitoFA() + (dentroB ? '' : jz.bracoL + jz.bracoR);
    return out(camF(s, FA.x - 60, -470, lerp(1.48, 1.56, prog(t, T0, K.portao)), 960, 450), { vig: 1 });
  }

  // ---------------------------------------------------- 79a. "Quando ele passou pelo portão, ela gritou:": o carro entra; a câmera sobe
  function scPortao(t) {
    const T0 = K.portao, tPara = T0 + 1.25;
    const chega = kf(t, [[T0 + 0.05, 0], [tPara, 1, E.out]]), bx = lerp(260, 880, chega), parado = chega >= 1;
    const rear = kf(t, [[tPara - 0.2, 0], [tPara + 0.08, 12, E.out], [tPara + 0.55, 0, E.inOut]]);
    const debr = E.inOut(prog(t, pal(79, 'called') - 0.1, pal(79, 'called') + 0.4));
    const jz = jezAlta(t, { hy: 14 + debr * 10, tilt: 5 + debr * 4, bob: Math.sin(t * 2) * 2,
      face: { liner: [1, 1], lid: 0.4, smirk: 1, curve: 0.3 + 0.2 * debr, look: [-0.5, 0.9], blink: piscar(t, 0.3), brow: [[0.2, 0.2], [-0.3, 0.3 + 0.4 * debr]] },
      armL: { to: [-70, -232] }, armR: { to: [70, -236] } });
    let s = fachadaAlta(t, jz.tras + jz.corpo + jz.cabeca) + parapeitoFA() + jz.bracoL + jz.bracoR;
    const car = bigaJeu({ x: bx, y: FA.chao + 2, s: 0.8, gallop: parado ? null : t * 14, spin: parado ? 0 : t * 22 * (1 - chega * 0.7), rear, t, fast: chega < 0.7,
      rider: { lean: parado ? kf(t, [[tPara, -9], [tPara + 0.5, 0]]) : 5 - chega * 12, cloakWind: 0.8 * (1 - chega), face: { brow: [[0.9, 0], [0.9, 0]], look: parado ? [0.4, -1] : [0.8, 0], blink: piscar(t, 1.3) }, armR: { to: [parado ? 120 : 150, parado ? -250 : -236] } } });
    const p = FA.portao, idc = 'j6c' + (UID++);
    s += `<clipPath id="${idc}"><path d="${portaoVao()} M ${p + 130} -2000 L 2500 -2000 L 2500 2600 L ${p + 130} 2600 Z"/></clipPath><g clip-path="url(#${idc})">${chega < 1 ? rastro(bx - 60, FA.chao - 20, t, { n: 7, len: 420, s: 0.9, rate: 2 }) : ''}${car}</g>`;
    if (t > tPara - 0.1 && t < tPara + 1.1) for (let i = 0; i < 6; i++) s += puff(bx + 80 + i * 90, FA.chao - 10 - (t - tPara) * 40, 30 + (t - tPara) * 50 + i * 4, 0.6 * (1 - prog(t, tPara - 0.1, tPara + 1.1)), t, i);
    // a câmera, baixa no pátio, sobe até a janela quando ela grita
    const sobe = E.inOut(prog(t, pal(79, 'called') - 0.25, K.provoca + 0.05));
    const fx = lerp(lerp(900, 1000, chega), FA.x - 40, sobe), fy = lerp(640, -470, sobe), z = lerp(1.0, 1.42, sobe);
    return out(camF(s, fx, fy, z, 960, lerp(560, 470, sobe)), { vig: 0.95 });
  }

  // ---------------------------------------------------- 79b. "Como vai, Zinri, assassino do seu senhor?"
  function scProvoca(t) {
    const T0 = K.provoca, a = wt(79, 'Have'), b = fim(79), tA = pal(79, 'murderer'), tZ = pal(79, 'Zimri');
    const boca = falaEntre(t, a, b), entra = E.out(prog(t, T0, T0 + 0.3));
    const aceno = prog(t, tA - 0.05, b + 0.25), ac = aceno > 0 && aceno < 1;
    const mao = ac ? [150 + Math.sin(t * 22) * 16, lerp(-200, -330, EZ.snap(Math.min(1, aceno * 4)))] : [-46, -188];
    const jz = jezJanela(t, { hy: lerp(-10, 12, entra) + boca * 5, hx: 10, tilt: lerp(0, 8, entra) + Math.sin(t * 3) * 1.2, bob: Math.sin(t * 2.2) * 2,
      face: { liner: [1, 1], lid: kf(t, [[T0, 0.3], [tZ, 0.3], [tZ + 0.15, 0.55], [tA, 0.45], [tA + 0.15, 0.7]]), smirk: 1, curve: 0.5, open: boca, mw: 29, look: [-0.5, 0.85], blink: piscar(t, 2.2),
        brow: [[0.25, 0.2], [-0.45, 0.8]], ear: Math.sin(t * 6) * 5 },
      armL: { to: [44, -190] }, armR: { to: mao, hand: ac && aceno > 0.2 ? 'open' : 'mitt' } });
    const s = janelaPerto(t, jz.tras + jz.corpo + jz.cabeca, jz.bracoL + jz.bracoR);
    return out(camF(s, 960, 470, lerp(1.32, 1.24, entra) + 0.04 * prog(t, a, K.zinri), 960, 470), { vig: 0.9 });
  }

  // ---------------------------------------------------- 80. a memória de Zinri: o oficial, o rei caído (fora de quadro), o trono, sete dias
  function scZinri1(t) {
    const T0 = K.zinri, anda = prog(t, T0 + 0.05, T0 + 0.75), parou = anda >= 1, tO = pal(80, 'officer');
    const zx = lerp(1760, 1300, E.out(anda)), mao = E.inOut(prog(t, tO - 0.1, tO + 0.25));
    let s = casaArsa(t);
    // o rei Elá, bêbado, dormindo debruçado na mesa (1 Kings 16:9); a mesa esconde as pernas
    const ronco = Math.sin(t * 2.2);
    const ela = fig({ x: 770, y: 1010, s: 0.95, c: ELA, t, noShadow: true, lean: -19 + ronco * 1.2, tilt: -18, hy: ronco * 2,
      face: { blink: 1, mouth: 'o', open: 0.25 + 0.12 * ronco, curve: 0, crownRot: -24, crownDy: -4, brow: [[0, 0.2], [0, 0.2]] },
      armL: { to: [-250, -236], hand: 'open', front: true }, armR: { to: [150, -250], hand: 'fist', front: true, prop: (x, y) => `<g transform="translate(${f1(x + 30)} ${f1(y + 10)}) rotate(-100)">${tacaSvg(0, 30, 0.8)}</g>` } });
    s += ela.tras + ela.corpo + ela.ombros + ela.cabeca;
    s += `<rect x="440" y="776" width="660" height="34" rx="10" fill="#8A6642" ${stk(7)}/><path d="M 456 810 L 1084 810 L 1100 1100 L 440 1100 Z" fill="#6E4A3A" ${stk(7)}/><path d="M 450 850 L 1090 850" stroke="#B9894A" stroke-width="10"/>`;
    s += jarroSvg(980, 782, 0.85) + jarroSvg(1056, 784, 0.65, 14) + paoSvg(890, 770, 0.6);
    s += ela.bracoL + ela.bracoR;
    // Zinri, oficial dos carros, entra e para junto do rei: olha a coroa e leva a mão ao cabo da espada
    const zf = fig({ x: zx, y: 920, s: 0.92, c: ZINRI, t, walk: parou ? null : t * 9, lean: parou ? -4 * mao : 3,
      face: { look: parou ? [-1, 0.45] : [-1, 0.1], lid: parou ? 0.45 : 0.15, smirk: parou ? 0.9 * mao : 0, curve: parou ? 0.2 * mao : 0, brow: [[0.7, 0], [0.7, 0]], blink: piscar(t, 0.6), plume: Math.sin(t * 3) * 4 },
      armL: { to: [-118, -150] }, armR: { to: [lerp(108, 96, mao), lerp(-128, -160, mao)], hand: 'fist', prop: mao > 0.5 ? (x, y) => `<rect x="${f1(x - 9)}" y="${f1(y - 56)}" width="18" height="50" rx="6" fill="#5A3A22" ${stk(4)}/><rect x="${f1(x - 30)}" y="${f1(y - 10)}" width="60" height="14" rx="5" fill="url(#jzBronze)" ${stk(4)}/>` : null, propBack: true } });
    const bainha = G(zx + 88 * 0.92, 920 - 150 * 0.92, 0.92, `<path d="M -15 0 L 15 0 L 11 104 Q 0 118 -11 104 Z" fill="#6B4A33" ${stk(5)}/><rect x="-24" y="-8" width="48" height="14" rx="5" fill="url(#jzBronze)" ${stk(4)}/>` + (mao > 0.5 ? '' : `<rect x="-9" y="-56" width="18" height="50" rx="6" fill="#5A3A22" ${stk(4)}/>`), -22);
    s += zf.sombra + zf.tras + zf.pes + zf.corpo + bainha + zf.ombros + zf.cabeca + zf.bracoL + zf.bracoR;
    const inner = camF(s, 1000, 600, 1.04 + 0.06 * prog(t, T0, K.zinri2), 960, 520);
    return memoria(inner, t, T0);
  }
  function scZinri2(t) {
    const T0 = K.zinri2, tT = T0 + 0.1, tC = T0 + 0.28, tM = T0 + 0.75;
    let s = rect(-500, -400, 2920, 1900, '#4A3428') + `<path d="M -500 300 L 2420 300 L 2420 1480 L -500 1480 Z" fill="#8E2F45"/><path d="M -500 360 L 2420 360 M -500 1180 L 2420 1180" stroke="#E4B750" stroke-width="16"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M ${i * 260 - 300} 760 l 60 -60 l 60 60 l -60 60 Z" fill="#6B2434"/>`;
    // a sombra dele cresce no chão
    const sb = E.out(prog(t, tM - 0.45, tM + 0.1));
    s += borra(`<ellipse cx="${f1(1300 - 200 * sb)}" cy="660" rx="${f1(720 * sb)}" ry="${f1(300 * sb)}" fill="#100810" opacity="${r3(0.42 * sb)}"/><circle cx="${f1(1460 - 200 * sb)}" cy="420" r="${f1(170 * sb)}" fill="#100810" opacity="${r3(0.42 * sb)}"/>`, 16);
    // a taça cai e rola
    const dT = t - tT, tx = dT < 0 ? 1460 : 1460 + Math.min(dT, 0.6) * 260, ty = dT < 0 ? 700 + dT * 2600 : 700 - Math.abs(Math.sin(Math.min(dT, 0.5) * 12)) * 60 * Math.exp(-dT * 6);
    if (dT > -0.3) s += `<g transform="translate(${f1(tx)} ${f1(Math.min(ty, 700))}) rotate(${f1(dT > 0 ? 90 + Math.min(dT, 0.6) * 300 : 30)})">${tacaSvg(0, 40, 1.4)}</g>`;
    // a coroa cai, quica e para (o rei caiu fora de quadro)
    const dC = t - tC, pega = E.inOut(prog(t, tM + 0.22, tM + 0.55));
    let cx = 860, cy = 660, cr = -18;
    if (dC < 0) { cy = 660 + dC * 2600; cr = dC * 300; } else { cx = 860 + Math.min(dC, 0.35) * 160; cy = 660 - Math.abs(Math.sin(Math.min(dC, 0.32) * 10)) * 80 * Math.exp(-dC * 7); cr = -18 + Math.min(dC, 0.35) * 60; }
    cy -= E.in(pega) * 900;
    if (dC > -0.5) s += `<ellipse cx="${f1(cx)}" cy="702" rx="${f1(120 * (1 - pega))}" ry="16" fill="#000" opacity="0.3"/>` + G(cx, cy, 1.7, crownSvg(ELA.gems, 0.3), cr);
    // a mão de Zinri desce de cima e fecha na coroa
    const mh = E.out(prog(t, tM, tM + 0.2));
    if (mh > 0) {
      const k = 2.3, S = [1760 / k, -420 / k], T = [lerp(1500, cx + 30, mh) / k, lerp(-120, cy - 40, mh) / k];
      s += G(0, 0, k, arm(S, T, ZINRI, { hand: mh >= 1 ? 'fist' : 'open', l1: 330, l2: 330, bend: -1 }));
    }
    const inner = camF(s, 960, 600, 1.0 + 0.04 * prog(t, T0, K.zinri3), 960, 520);
    return memoria(inner, t, T0, { semClarao: true });
  }
  // a janela do salão com o sol ou a lua atravessando (os dias passando)
  function janelaDias(jx, dia, u) {
    const d = `M ${jx - 120} 640 L ${jx - 120} 260 A 120 120 0 0 1 ${jx + 120} 260 L ${jx + 120} 640 Z`, id = 'j6d' + (UID++);
    const x = jx - 150 + 300 * u, y = 560 - 330 * Math.sin(u * PI);
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="${jx - 130}" y="120" width="260" height="530" fill="${dia ? '#BFE0F8' : '#22223A'}"/>` +
      (dia ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="80" fill="#FFF6DC" opacity="0.6"/><circle cx="${f1(x)}" cy="${f1(y)}" r="36" fill="#FFF3C4"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="30" fill="#F3EBD2"/><circle cx="${f1(x + 12)}" cy="${f1(y - 8)}" r="27" fill="#22223A"/>`) + `</g><path d="${d}" fill="none" ${stk(8)}/>`;
  }
  const ZREI = { ...ZINRI, helmet: false, hairType: 'short', faceDy: 0, crown: true, gems: ELA.gems };
  function scZinri3(t) {
    const T0 = K.zinri3, tP = T0 + 0.1, tL = T0 + 0.5, tS = pal(80, 'throne') - 0.05, tD = wt(80, 'He') + 0.1, tFim = K.close - 0.45;
    // os dias e as noites passam rápido nas janelas atrás dele: sete vezes
    const ND = 7, dd = prog(t, tD, tFim - 0.1), k = dd * ND, f = k % 1, corre = dd > 0 && dd < 1, dia = corre ? f < 0.5 : true, u = corre ? (dia ? f * 2 : (f - 0.5) * 2) : 0.62;
    let bg = salaoW(t, { noite: !dia, janelas: dia ? 'dia' : 'noite' }) + janelaDias(300, dia, u) + janelaDias(1620, dia, u);
    const ergue = EZ.snap(prog(t, tP, tP + 0.2)), pousa = t >= tL, senta = E.inOut(prog(t, tS, tS + 0.3));
    const medo = E.inOut(prog(t, tD + 0.4, tFim));
    const zy = lerp(880, 930, senta), cy = kf(t, [[tP, -60], [tP + 0.2, -560, EZ.snap], [tL, -492, E.in]]);
    const zf = fig({ x: 960, y: zy, s: 0.95, c: ZREI, t, crown: pousa, noShadow: true, bob: Math.sin(t * 2) * 2, cloakWind: 0.05, hy: kf(t, [[tL, 0], [tL + 0.06, 7, E.out], [tL + 0.2, 0]]),
      face: { look: [medo > 0.2 ? 0.6 * Math.sin(t * 7) * medo : 0, lerp(-0.25, 0, senta)], lid: lerp(0.45, 0, medo), smirk: 1 - medo, curve: lerp(0.5, -0.45, medo), wide: 0.6 * medo, sweat: medo > 0.5, brow: [[lerp(0.3, -0.6, medo), lerp(0, 0.6, medo)], [lerp(-0.3, -0.6, medo), lerp(0.5, 0.6, medo)]], blink: piscar(t, 1.7), glint: Math.sin(prog(t, tL, tL + 0.5) * PI), crownDy: kf(t, [[tL, 8], [tL + 0.06, -6, E.out], [tL + 0.18, 0]]) },
      armL: pousa ? { to: [lerp(-120, -190, senta), lerp(-200, -170, senta)], hand: 'mitt' } : { to: [-78, lerp(-200, -470, ergue)], front: true }, armR: pousa ? { to: [lerp(120, 190, senta), lerp(-200, -170, senta)] } : { to: [78, lerp(-200, -470, ergue)], front: true } });
    let s = bg + zf.tras + zf.corpo + zf.ombros + zf.cabeca;
    if (!pousa && t > tP - 0.05) s += G(960, zy + cy * 0.95, 0.95, crownSvg(ELA.gems, 0.2), kf(t, [[tP, -10], [tL, 0]]));
    s += zf.bracoL + zf.bracoR;
    // no fim, as lamparinas se apagam e a cena some no escuro
    const apaga = E.in(prog(t, tFim, K.close - 0.02));
    const inner = camF(s, 960, 520, 1.0 + 0.06 * prog(t, T0, K.close), 960, 500) + fadeTela(corre && !dia ? 0.22 : 0, '#0E0A18') + fadeTela(apaga);
    return memoria(inner, t, T0, { semClarao: true });
  }

  // ---------------------------------------------------- 81. a última frase dela: uma provocação. Close, queixo erguido
  function scQueixo(t, perto) {
    const T0 = perto ? K.close2 : K.close, tPv = pal(81, 'taunt');
    const ri = perto ? Math.sin(prog(t, tPv + 0.1, tPv + 0.9) * PI) : 0;
    const jz = jezJanela(t, { hy: 6 + Math.sin(t * 14) * 3 * ri, hx: 8, tilt: perto ? -6 : lerp(2, -4, prog(t, T0, T0 + 1)), bob: Math.sin(t * 2) * 2,
      face: { liner: [1, 1], lid: perto ? 0.5 : 0.4, smirk: 1, curve: perto ? 0.6 + 0.2 * ri : 0.35, look: [-0.45, 0.85], blink: piscar(t, 1.4), brow: perto ? [[0.3, 0.1], [-0.5, 1.0]] : [[0.2, 0.2], [-0.3, 0.5]], ear: Math.sin(t * 5) * 5, eyes: ri > 0.4 ? 'feliz' : null },
      armL: { to: [-64, -186] }, armR: { to: [64, -186] } });
    const s = janelaPerto(t, jz.tras + jz.corpo + jz.cabeca, jz.bracoL + jz.bracoR);
    if (perto) return out(camF(s, 965, 400, lerp(1.75, 1.82, prog(t, T0, K.jeu)), 960, 460), { vig: 1 });
    return out(camF(s, 960, 440, lerp(1.12, 1.3, E.inOut(prog(t, T0, K.close2))), 960, 470), { vig: 0.95 });
  }

  // ---------------------------------------------------- 82. "Quem de vocês está do meu lado?"
  function scJeuGrita(t) {
    const q1 = sub(82, 0), qO = pal(82, 'looked') - 0.05, tG = pal(82, 'shouted'), a = wt(82, 'Who'), b = fim(82);
    const olha = EZ.snap(prog(t, qO - 0.02, qO + 0.14)), vira = E.inOut(prog(t, qO + 0.1, qO + 0.45));
    const insp = E.inOut(prog(t, tG - 0.05, a - 0.08)), grita = t >= a - 0.08, g = EZ.over(prog(t, a - 0.08, a + 0.1));
    const boca = falaEntre(t, a, b);
    const [sx, sy] = tremor(t, a - 0.04, 18, 0.5);
    const punho = grita ? [150 + Math.sin(t * 40) * 5, lerp(-230, -548, g)] : [76, -168];
    const s = jeuPlano(t, { dy: lerp(0, -12, insp) * (1 - g) + g * 8, hx: g * 8, hy: -vira * 8 - insp * 12 * (1 - g) + boca * 6, tilt: -vira * 5 - insp * 6 * (1 - g) + g * 3, squash: -0.03 * insp * (1 - g),
      cloakWind: 0.12 + 0.3 * g * (0.6 + 0.4 * Math.sin(t * 30)),
      face: { look: t < qO ? [0.1, -0.2] : [lerp(0, 0.75, olha), lerp(-0.2, -0.95, olha)], lid: t < qO ? 0.35 : 0, blink: t < qO ? piscar(t, 0.8) : 0,
        brow: grita ? [[1.15, 0], [1.15, 0]] : [[lerp(0.6, 0.7, vira), 0], [lerp(0.6, -0.3, olha), lerp(0, 0.7, olha)]],
        curve: -0.25, mw: grita ? 36 : 22, open: grita ? Math.max(boca, 0.25) : 0, mouth: !grita && insp > 0.5 ? 'o' : null },
      armR: grita ? { to: punho, hand: 'fist', l1: 110, l2: 104, alto: true } : null,
      atras: grita ? raios(t, 960, 420, { op: 0.4, n: 22, r0: 420 }) : '' });
    return out(camF(s, 960, 520, kf(t, [[K.jeu, 1.0], [qO, 1.03, EZ.lin], [a - 0.08, 1.05], [a + 0.06, 1.16, E.out], [K.servos, 1.2, EZ.lin]]), 960, 520, sx, sy), { vig: 0.9 });
  }

  // ---------------------------------------------------- 83. "Dois ou três funcionários do palácio olharam pra ele."
  function scServos(t) {
    const t1 = pal(83, 'Two') - 0.06, t2 = t1 + 0.3, t3 = pal(83, 'three') + 0.1, tA = pal(83, 'looked');
    const sobe = (t0, d = 0.3) => (1 - EZ.over(prog(t, t0, t0 + d))) * 700;
    const perc = E.out(prog(t, t2 + 0.1, t2 + 0.3)), aflita = E.inOut(prog(t, tA - 0.1, tA + 0.35));
    const olhoX = kf(t, [[t1, -0.5], [t2 + 0.1, -0.5], [t2 + 0.2, -1, EZ.snap], [tA, -1], [tA + 0.1, 1, EZ.snap], [tA + 0.5, 1], [tA + 0.6, 0, EZ.snap]]);
    const cara = (i) => ({ look: [i === 0 ? lerp(1, 0.7, prog(t, tA - 0.2, tA)) : lerp(-1, -0.7, prog(t, tA - 0.2, tA)), lerp(-0.2, 0.9, prog(t, tA - 0.2, tA + 0.1))], wide: 0.75, mouth: i === 2 ? 'o' : null, curve: -0.3, brow: [[-0.5, 0.5], [-0.5, 0.5]], blink: piscar(t, i * 1.3 + 0.5), sweat: i === 2 });
    // antes de olharem pra baixo, os dois da frente se entreolham
    const v0 = servoJan(0, t, { dy: sobe(t1), face: cara(0), squash: 0.05 * Math.sin(prog(t, t1 + 0.2, t1 + 0.45) * PI) });
    const v1 = servoJan(1, t, { dy: sobe(t2), face: cara(1), squash: 0.05 * Math.sin(prog(t, t2 + 0.2, t2 + 0.45) * PI) });
    const v2 = servoJan(2, t, { dy: (1 - E.out(prog(t, t3, t3 + 0.5))) * 320, face: { ...cara(2), look: [-0.4, 0.9] } });
    const jz = jezJanela(t, { hy: 12 - perc * 8, hx: 8, tilt: lerp(8, 0, perc), bob: Math.sin(t * 2.2) * 2,
      face: { liner: [1, 1], lid: lerp(0.5, 0, perc), smirk: 1 - aflita, curve: lerp(0.5, -0.35, aflita), look: [olhoX, lerp(0.85, 0, perc)], wide: 0.5 * aflita, blink: piscar(t, 2.2) * (1 - perc),
        brow: [[lerp(0.25, -0.6, aflita), lerp(0.2, 0.7, aflita)], [lerp(-0.45, -0.6, aflita), lerp(0.8, 0.7, aflita)]], sweat: aflita > 0.6, ear: Math.sin(t * 9) * 8 * perc },
      armL: { to: [-58, -138] }, armR: { to: [58, -136] } });
    const fundo = v2.tudo + v1.tudo + v0.tudo + `<rect x="0" y="0" width="1920" height="1080" fill="#1A0E14" opacity="0.2"/>`;
    return out(camF(janelaPerto(t, jz.tras + jz.corpo + jz.cabeca, jz.bracoL + jz.bracoR, { fundo }), 960, 430, 1.04 + 0.04 * prog(t, K.servos, K.ordem), 960, 460), { vig: 0.9 });
  }

  // ---------------------------------------------------- 84. "Joguem essa mulher para baixo!"
  function scOrdem(t) {
    const a = seg(84), b = fim(84), tL = pal(84, 'down') - 0.06, boca = bocaDe(t, 84);
    const sobe = EZ.over(prog(t, a - 0.12, a + 0.1)), desce = EZ.over(prog(t, tL, tL + 0.14));
    const mao = [lerp(lerp(120, 196, sobe), 136, desce), lerp(lerp(-200, -560, sobe), -204, desce)];
    const [sx, sy] = tremor(t, tL + 0.1, 16, 0.4);
    const s = jeuPlano(t, { hy: boca * 6 + desce * 8, hx: 6, tilt: lerp(-4, 4, desce), cloakWind: 0.2,
      face: { look: [lerp(0.7, 0.2, desce), lerp(-0.95, -0.3, desce)], brow: [[1.2, 0], [1.2, 0]], curve: -0.4, mw: 34, open: Math.max(boca, t > a && t < b ? 0.2 : 0) },
      armR: { to: mao, hand: 'point', l1: 110, l2: 104, alto: true } });
    return out(camF(s, 960, 520, kf(t, [[K.ordem, 1.12], [tL, 1.15, EZ.lin], [tL + 0.14, 1.22, E.out], [K.jogam, 1.24, EZ.lin]]), 960, 520, sx, sy), { vig: 1 });
  }

  // ---------------------------------------------------- 85. "E eles jogaram.": três planos
  // (1) na janela, de perto: pegam, puxam para trás e a tombam por cima do parapeito
  function scJogaram(t) {
    const T0 = K.jogam, tP = seg(85) - 0.06, tR = tP + 0.06, tE = tP + 0.2, tQ = seg(85) + 0.31;
    const pega = EZ.over(prog(t, tP, tP + 0.1)), cai = prog(t, tQ, K.corte);
    const k = ESC;
    const pose = (recua, ergue, cai) => ({ rot: 30 * ergue + 90 * cai, sc: JW.s * (1 - 0.05 * recua + 0.05 * ergue + 0.22 * cai),
      px: JW.x + 10 * k * ergue + 150 * k * cai, py: JW.cabeca + 208 * JW.s + 34 * k * recua - 180 * k * ergue + 680 * k * E.in(cai) });
    const recua = Math.sin(prog(t, tR, tE + 0.04) * PI), ergue = E.inOut(prog(t, tE, tQ));
    const P = pose(recua, ergue, cai), PQ = pose(0, 1, 0);
    const ponto = (p, gx, gy) => { const an = p.rot * PI / 180; return [p.px + (gx * Math.cos(an) - gy * Math.sin(an)) * p.sc, p.py + (gx * Math.sin(an) + gy * Math.cos(an)) * p.sc]; };
    const fl = Math.sin(t * 38);
    const jz = figGira({ s: P.sc, c: JEZ, crown: t < tQ, t, legs: ergue > 0.02 ? t * 30 : null, tilt: -8 * ergue + fl * 5 * cai, squash: 0.06 * recua - 0.05 * Math.sin(ergue * PI), hx: 10 * (1 - pega),
      face: { liner: [1, 1], wide: lerp(0.5, 1, pega), mouth: 'o', open: pega, look: [kf(t, [[T0, 0], [T0 + 0.1, -1, EZ.snap], [tP - 0.08, 1, EZ.snap], [tP, 0]]), 0.5 * cai - 0.3 * ergue], brow: [[-0.8, 1], [-0.8, 1]], sweat: true,
        crownRot: 14 * pega + 22 * ergue, crownDy: 14 * ergue, sway: 14 * ergue - 30 * cai, ear: Math.sin(t * 30) * 14 },
      armL: { to: [lerp(-58, -176, pega) - 30 * cai, lerp(-138, -330 - 50 * ergue, pega) + fl * 34 * cai], hand: 'open', front: true },
      armR: { to: [lerp(58, 176, pega) + 40 * cai, lerp(-136, -330 - 50 * ergue, pega) - fl * 34 * cai], hand: 'open', front: true } }, P.rot, P.px, P.py);
    const alvo = (i, p) => { const v = SV[i], [wx, wy] = ponto(p, i === 0 ? -100 : 100, -34); return [(wx - v.x - (i === 0 ? 1 : -1) * 14 * k * ergue) / v.s, (wy - (v.cab + 398 * v.s) - 16 * k * recua + 40 * k * ergue) / v.s]; };
    const empurra = E.out(prog(t, tQ, tQ + 0.07)), solta = E.inOut(prog(t, tQ + 0.09, tQ + 0.24)), PE = pose(0, 1, 0.3), espia = E.inOut(prog(t, tQ + 0.04, tQ + 0.22));
    const braco = (i) => (pega > 0 ? { to: t >= tQ ? [lerp(lerp(alvo(i, PQ)[0], alvo(i, PE)[0], empurra), i === 0 ? 150 : -150, solta), lerp(lerp(alvo(i, PQ)[1], alvo(i, PE)[1], empurra), -196, solta)] : alvo(i, P), hand: t >= tQ ? 'open' : 'fist', front: true, bend: 'dentro', l1: 104, l2: 100 } : null);
    const caraS = (i) => ({ look: [i === 0 ? lerp(1, 0.5, pega) : lerp(-1, -0.5, pega), lerp(-0.4 * ergue, 1, espia)], wide: 0.6, curve: -0.5, brow: [[0.6 * pega, 0.2], [0.6 * pega, 0.2]], blink: 0, mouth: ergue > 0.3 && solta < 0.5 ? 'o' : null, open: ergue > 0.3 && solta < 0.5 ? 0.5 : 0 });
    const corpoS = (i) => ({ dy: (16 * recua - 40 * ergue * (1 - solta)) * k, dx: (i === 0 ? 1 : -1) * 14 * k * ergue * (1 - solta), lean: (i === 0 ? 1 : -1) * (7 * ergue * (1 - solta) - 4 * recua), hy: espia * 46 + Math.sin(prog(t, T0 + 0.04 + i * 0.06, T0 + 0.24 + i * 0.06) * PI) * 14 });
    const v0 = servoJan(0, t, { face: caraS(0), armR: braco(0), ...corpoS(0) });
    const v1 = servoJan(1, t, { face: caraS(1), armL: braco(1), ...corpoS(1) });
    const tapa = E.out(prog(t, tP, tP + 0.2));
    const v2 = servoJan(2, t, { face: { blink: 1, curve: -0.6, brow: [[-0.7, 0.4], [-0.7, 0.4]] }, armL: { to: [lerp(-108, -40, tapa), lerp(-128, -404, tapa)], front: true, hand: 'open' }, armR: { to: [lerp(108, 40, tapa), lerp(-128, -404, tapa)], front: true, hand: 'open' } });
    const sombra = `<rect x="0" y="0" width="1920" height="1080" fill="#1A0E14" opacity="0.2"/>`;
    const naJanela = t < tQ, pg = pega > 0;
    let coroa = '';
    if (t >= tQ) { const d = t - tQ, [cx0, cy0] = ponto(PQ, 0, -344); coroa = G(cx0 - 150 * k * d, cy0 - 520 * k * d + 2600 * k * d * d, JW.s, crownSvg(JEZ.gems, 0.6), -36 - d * 640); }
    let risc = '';
    if (cai > 0.08) for (let i = 0; i < 6; i++) { const [rx, ry] = ponto(P, -150 + i * 60, -420 - (i % 2) * 50); risc += `<line x1="${f1(rx)}" y1="${f1(ry)}" x2="${f1(rx - 100 * cai)}" y2="${f1(ry - 260 * cai)}" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity="${r3(0.55 * cai)}"/>`; }
    const fundo = v2.tudo + v1.tras + v1.pes + v1.corpo + v1.ombros + v1.bracoR + (pg ? '' : v1.bracoL) + v1.cabeca + v0.tras + v0.pes + v0.corpo + v0.ombros + v0.bracoL + (pg ? '' : v0.bracoR) + v0.cabeca + sombra;
    const dentro = (naJanela ? jz.tras + jz.corpo : '') + (pg ? v0.bracoR + v1.bracoL : '') + (naJanela ? jz.cabeca + jz.bracoL + jz.bracoR : '');
    const frente = (naJanela ? '' : risc + jz.tudo) + coroa;
    const [sx, sy] = tremor(t, tQ, 12, 0.3);
    return out(camF(janelaPerto(t, dentro, frente, { fundo }), 960, 430, 1.0 + 0.05 * prog(t, T0, tQ), 860, 470, sx, sy - 90 * E.in(cai)), { vig: 0.9 });
  }
  // (2) do pátio: ela sai da janela já tombando, cai rodando e passa na frente do cavalo; a câmera desce junto
  function scQueda(t) {
    const T0 = K.corte, D = K.baque - T0, d = clamp(t - T0, 0, D + 0.2), u = d / D;
    const y0 = FA.base + 30, yF = FA.chao - 300, acel = (yF - y0 - 480 * D) / (D * D);
    const x = FA.x + 40 + 210 * u, y = y0 + 480 * d + acel * d * d, rot = 120 + 390 * u;
    const fl = Math.sin(t * 34), fl2 = Math.cos(t * 29);
    const jz = figGira({ s: JFs, c: JEZ, crown: false, t, legs: t * 26, tilt: fl * 9, hx: fl2 * 6, squash: 0.04 * Math.sin(t * 21),
      face: { liner: [1, 1], wide: 1, mouth: 'o', open: 1, look: [0, 0.4], brow: [[-0.8, 1], [-0.8, 1]], sweat: true, sway: fl * 24, ear: fl * 16 },
      armL: { to: [-190 + fl * 50, -330 + fl2 * 60], hand: 'open', front: true }, armR: { to: [190 + fl2 * 50, -330 - fl * 60], hand: 'open', front: true } }, rot, x, y);
    // os dois que jogaram, debruçados no parapeito, vendo cair; o de trás de olhos tapados
    const sv = (i, dx) => fig({ x: FA.x + dx, y: FA.base + 200, s: 0.8, c: SERVO(i), noShadow: true, t, hy: 26, tilt: dx < 0 ? 8 : -8, bob: Math.sin(t * 3 + i) * 2,
      face: { look: [lerp(0.2, 0.8, u), 1], wide: 0.7, curve: -0.5, brow: [[-0.5, 0.5], [-0.5, 0.5]] }, armL: { to: [-64, -236] }, armR: { to: [64, -236] } });
    const s0 = sv(0, -96), s1 = sv(1, 96);
    const s2 = fig({ x: FA.x + 6, y: FA.base + 136, s: 0.7, c: SERVO(2), noShadow: true, t, face: { blink: 1, curve: -0.6, brow: [[-0.7, 0.4], [-0.7, 0.4]] }, armL: { to: [-40, -404], front: true, hand: 'open' }, armR: { to: [40, -404], front: true, hand: 'open' } });
    let s = fachadaAlta(t, s2.tudo + s1.tras + s1.corpo + s1.cabeca + s0.tras + s0.corpo + s0.cabeca) + parapeitoFA() + s0.bracoL + s0.bracoR + s1.bracoL + s1.bracoR;
    // Jeú acompanha a queda com os olhos; o cavalo empina quando ela passa na frente dele
    const rear = kf(t, [[T0 + D * 0.5, 0], [T0 + D * 0.92, 16, E.out]]);
    s += bigaJeu({ x: 880, y: FA.chao + 2, s: 0.8, gallop: null, spin: 0, rear, t, fast: false,
      rider: { lean: -3 - 5 * (rear / 16), cloakWind: 0.1, face: { brow: [[0.9, 0], [0.9, 0]], look: [lerp(0.5, 1, u), lerp(-1, 0.3, E.in(u))] }, armR: { to: [120 - 20 * (rear / 16), -250 - 16 * (rear / 16)] } } });
    s += G(x - 20 - 60 * u, y - 280 - 200 * u, JFs, crownSvg(JEZ.gems, 0.5 + 0.5 * Math.sin(t * 20)), t * 520);
    const vx = 210 / D, vy = 480 + 2 * acel * d, vm = Math.hypot(vx, vy), nx = vx / vm, ny = vy / vm, len = 90 + vm * 0.1;
    for (let i = 0; i < 6; i++) { const o = (i - 2.5) * 44, x0 = x - ny * o - nx * (190 + (i % 2) * 50), y1 = y + nx * o - ny * (190 + (i % 2) * 50);
      s += `<line x1="${f1(x0)}" y1="${f1(y1)}" x2="${f1(x0 - nx * len)}" y2="${f1(y1 - ny * len)}" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="${r3(0.18 + 0.4 * u)}"/>`; }
    s += jz.tudo;
    const k = Math.pow(u, 1.5);
    return out(camF(s, lerp(FA.x + 40, FA.x - 40, k), lerp(-260, 640, k), lerp(1.02, 0.92, u), 960, lerp(400, 560, k)), { vig: 0.9 });
  }
  // (3) o baque fica fora de quadro, no rosto de Jeú; a poeira vem do lado onde ela caiu; a coroa bate no carro e quica
  function scBaque(t) {
    const tB = K.baque, tC = K.coroa;
    const [sx, sy] = tremor(t, tB, 26, 0.55), [cx, cy] = tremor(t, tC, 9, 0.25);
    const susto = Math.sin(prog(t, tB, tB + 0.4) * PI);
    let coroa = '';
    if (t > tC - 0.28) {
      const d = t - tC, X0 = JU.x + 300, Y0 = 790;
      const p = d < 0 ? [X0 + d * 90, Y0 + d * 2600, 200 + d * 700] : [X0 + d * 380, Y0 - 760 * d + 2700 * d * d, 200 + d * 900];
      coroa = G(p[0], p[1], 1.35, crownSvg(JEZ.gems, d > 0 && d < 0.2 ? 1 : 0.3), p[2]);
      if (d >= 0 && d < 0.14) coroa += `<path d="M ${X0} ${Y0 - 14} l -40 -32 M ${X0} ${Y0 - 14} l 0 -52 M ${X0} ${Y0 - 14} l 40 -32" fill="none" stroke="#FFF6CF" stroke-width="9" stroke-linecap="round" opacity="${r3(1 - d / 0.14)}"/>`;
    }
    let po = '', poF = '';
    for (let i = 0; i < 5; i++) { const dt = t - tB; poF += puff(1500 - i * 70 - dt * 120, 1050 - dt * 420 - (i % 2) * 60, 100 + dt * 200 + i * 8, 0.75 * Math.min(1, dt * 14) * (1 - prog(t, tB, tB + 1.2)), t, i + 20, '#C8AC86'); }
    for (let i = 0; i < 10; i++) { const dt = t - tB, lado = i < 7; po += puff(lado ? 1560 - i * 80 - dt * 160 : 300 + (i - 7) * 90, (lado ? 820 : 900) - dt * 360 - (i % 3) * 50, 100 + dt * 190 + i * 6, (lado ? 0.9 : 0.5) * Math.min(1, dt * 14) * (1 - prog(t, tB, tB + 1.4)), t, i, lado ? '#C8AC86' : '#EAD8BE'); }
    const veCoroa = t > tC - 0.2;
    const s = jeuPlano(t, { dy: susto * 16, squash: 0.08 * susto, hy: susto * 20, tilt: 3 - 7 * susto, hx: -8 * susto,
      face: { look: [veCoroa ? 0.9 : 0.85, veCoroa ? kf(t, [[tC - 0.2, 0.2], [tC, 0.6, EZ.lin], [tC + 0.3, 1]]) : 0.8], brow: [[lerp(0.9, 0.3, susto), 0.3 * susto], [lerp(0.9, 0.3, susto), 0.3 * susto]], curve: -0.3 - 0.4 * susto, mw: 22, blink: prog(t, tB, tB + 0.06) * (1 - prog(t, tB + 0.3, tB + 0.42)), plume: Math.sin(t * 30) * 14 * susto },
      atras: po, frente: poF + coroa });
    return out(camF(s, 960, 520, 1.16 + 0.04 * E.out(prog(t, tB, tB + 0.25)), 960, 520, sx + cx, sy + cy), { vig: 1 });
  }

  // ---------------------------------------------------- 86a. "Ela se arrumou como rainha.": a coroa no chão do pátio
  function scCoroaChao(t) {
    const T0 = K.chao, u = prog(t, T0, K.olham), dt = t - T0;
    // ao fundo, fora de foco, o pé do muro e o portão; na frente, o chão de pedra em perspectiva
    let s = borra(camF(fachadaAlta(t), 760, 900, 1.6, 960, 560), 7);
    const HZ = 420, VP = [960, -700];
    s += `<rect x="-500" y="${HZ}" width="2920" height="1100" fill="#DCC8A8"/><line x1="-500" y1="${HZ}" x2="2420" y2="${HZ}" stroke="#B9A27E" stroke-width="5"/>`;
    for (let k = 0, y = HZ; y < 1500; k++) { const h = 26 + k * k * 9 + k * 16; y += h; s += `<line x1="-500" y1="${f1(y)}" x2="2420" y2="${f1(y)}" stroke="#B9A27E" stroke-width="${f1(3 + k * 0.8)}"/>`; }
    for (let i = -14; i <= 14; i++) { const xb = 960 + i * 240, a0 = (HZ - VP[1]) / (1500 - VP[1]); s += `<line x1="${f1(VP[0] + (xb - VP[0]) * a0)}" y1="${HZ}" x2="${xb}" y2="1500" stroke="#B9A27E" stroke-width="4"/>`; }
    s += `<rect x="-500" y="${HZ}" width="2920" height="1100" fill="url(#jzFade)" opacity="0.18"/>`;
    // a coroa caída, o brilho que se apaga; um brinco dela mais adiante; a poeira assentando
    s += `<ellipse cx="900" cy="768" rx="260" ry="30" fill="#000" opacity="0.25"/>` + G(900, 730, 2.3, crownSvg(JEZ.gems, Math.max(0.08, 0.9 * (1 - prog(t, T0, T0 + 1.3)))), -20);
    s += `<ellipse cx="1330" cy="712" rx="40" ry="9" fill="#000" opacity="0.2"/><ellipse cx="1330" cy="700" rx="26" ry="14" fill="none" stroke="${OL}" stroke-width="16"/><ellipse cx="1330" cy="700" rx="26" ry="14" fill="none" stroke="#F2C24E" stroke-width="7"/>`;
    for (let i = 0; i < 7; i++) s += puff(420 + i * 190 + dt * 40, 700 - dt * 26 - (i % 2) * 70, 80 + dt * 40 + i * 6, 0.42 * (1 - u), t, i, '#D8C0A0');
    return out(camF(s, 980, 640, lerp(1.0, 1.1, E.inOut(u)), 960, 560), { vig: 1.15 });
  }
  // ---------------------------------------------------- 86b. "E foi jogada por gente da própria casa.": os funcionários olhando de cima
  function scOlhamBaixo(t) {
    const T0 = K.olham, u = prog(t, T0, K.entra), tG = pal(86, 'people'), tC = pal(86, 'house');
    const vira1 = E.inOut(prog(t, tG - 0.1, tG + 0.3)), cobre0 = E.inOut(prog(t, tC - 0.5, tC - 0.1));
    const SIL = JP.sill + 6, ap = (y, s) => (SIL - y) / s;
    // os três debruçados no parapeito, olhando para baixo, onde ela caiu
    const y0 = 470 + 398 * 1.3, y1 = 470 + 398 * 1.3, y2 = 330 + 398 * 1.05;
    const v2 = fig({ x: 980, y: y2, s: 1.05, c: SERVO(2), noShadow: true, t, bob: Math.sin(t * 2.4) * 2, hy: 20,
      face: { look: [0, 1], wide: 0.8, mouth: 'o', curve: -0.6, brow: [[-0.8, 0.6], [-0.8, 0.6]] }, armL: { to: [-20, -330], front: true, hand: 'open' }, armR: { to: [90, -160] } });
    const v1 = fig({ x: 1170, y: y1, s: 1.3, c: SERVO(1), noShadow: true, t, bob: Math.sin(t * 2.6 + 1) * 2, hy: 26, tilt: -8 - 16 * vira1,
      face: { look: [lerp(-0.2, 0.95, vira1), lerp(1, 0.1, vira1)], wide: 0.6 * (1 - vira1), lid: 0.55 * vira1, curve: -0.55, brow: [[-0.6, 0.4], [-0.6, 0.4]], blink: piscar(t, 1.2) },
      armL: { to: [-96, ap(y1, 1.3)], hand: 'mitt' }, armR: { to: [96, ap(y1, 1.3)], hand: 'mitt' } });
    const v0 = fig({ x: 750, y: y0, s: 1.3, c: SERVO(0), noShadow: true, t, bob: Math.sin(t * 2.6) * 2, hy: 26 + 10 * cobre0, tilt: 8,
      face: { look: [0.2, 1], wide: 0.7, curve: -0.6, brow: [[-0.7, 0.5], [-0.7, 0.5]], blink: Math.max(piscar(t, 0.3), cobre0 > 0.6 ? 1 : 0) },
      armL: { to: [lerp(-96, -34, cobre0), lerp(ap(y0, 1.3), -400, cobre0)], hand: cobre0 > 0.3 ? 'open' : 'mitt', front: true }, armR: { to: [lerp(96, 34, cobre0), lerp(ap(y0, 1.3), -400, cobre0)], hand: cobre0 > 0.3 ? 'open' : 'mitt', front: true } });
    const dentro = v2.tudo + v1.tras + v1.corpo + v1.ombros + v1.cabeca + v0.tras + v0.corpo + v0.ombros + v0.cabeca + (cobre0 > 0.15 ? v0.bracoL + v0.bracoR : '');
    const s = janelaPerto(t, dentro, v1.bracoL + v1.bracoR + (cobre0 > 0.15 ? '' : v0.bracoL + v0.bracoR));
    return out(camF(s, 960, 440, lerp(1.2, 1.06, E.out(u)), 960, 450), { vig: 1 });
  }

  // ---------------------------------------------------- 87. "Jeú entrou, comeu, bebeu e só então deu a ordem:"
  function scEntra(t) {
    const T0 = K.entra, anda = prog(t, T0 + 0.05, T0 + 0.75), senta = E.inOut(prog(t, T0 + 0.72, K.come - 0.02));
    const jx = lerp(1780, 960, E.inOut(anda));
    const poe = E.inOut(prog(t, T0 + 0.75, K.come)), my = naMesa(senta);
    const s = salaoJeu(t, { jx, sentado: senta, bracosAtras: poe < 0.3, jeu: { walk: anda > 0 && anda < 1 ? t * 9 : null, cloakWind: anda < 1 ? 0.3 : 0.05, face: { look: [anda < 1 ? -0.8 : 0, 0.3], brow: [[0.5, 0], [0.5, 0]], curve: -0.1, lid: 0.2, blink: piscar(t, 0.5) },
      armL: poe > 0 ? { to: [lerp(-108, -150, poe), lerp(-128, my, poe)], hand: 'mitt' } : null, armR: poe > 0 ? { to: [lerp(108, 150, poe), lerp(-128, my, poe)], hand: 'mitt' } : null } });
    return out(camF(s, 960, 560, lerp(1.0, 1.06, prog(t, T0, K.come)), 960, 540), { vig: 1 });
  }
  function scCome(t) {
    const T0 = K.come, tC = pal(87, 'ate'), tB = pal(87, 'drank'), tS = pal(87, 'only'), tO = pal(87, 'order');
    // o pão: pega, morde, mastiga
    const pao = kf2(t, [[T0, [150, naMesa()]], [tC - 0.2, [90, -330], E.inOut], [tC + 0.05, [40, -360], EZ.snap], [tC + 0.3, [130, -270], E.inOut], [tB + 0.6, [150, naMesa()], E.inOut]]);
    const morde = t > tC - 0.02 && t < tC + 0.08 ? 0.7 : 0, mast = t > tC + 0.08 && t < tC + 0.55 ? Math.abs(Math.sin((t - tC) * 22)) * 0.18 : 0;
    // a taça: pega, vira a cabeça para trás e bebe; bate a taça na mesa
    const tacaOn = t > tB - 0.25 && t < tB + 0.72;
    const taca = kf2(t, [[tB - 0.25, [-84, naMesa() + 8]], [tB, [-60, -300], E.inOut], [tB + 0.08, [-30, -350], E.out], [tB + 0.5, [-30, -350]], [tB + 0.72, [-84, naMesa() + 8], E.in]]);
    const bebe = E.inOut(prog(t, tB, tB + 0.1)) * (1 - E.inOut(prog(t, tB + 0.45, tB + 0.6)));
    // a mão limpa a boca
    const limpa = prog(t, tB + 0.78, tB + 1.08), lp = limpa > 0 && limpa < 1;
    const recosta = E.inOut(prog(t, tS - 0.1, tS + 0.3)), olha = E.inOut(prog(t, tO - 0.35, tO));
    const armR = lp ? { to: [lerp(-20, 120, limpa), -370 + Math.sin(limpa * PI) * 10], hand: 'fist', front: true } : t < tB + 0.7 ? { to: pao, hand: 'fist', front: true, prop: (x, y) => paoSvg(x - 4, y - 10, 0.8) } : { to: [lerp(150, 140, recosta), naMesa()], hand: 'mitt' };
    const armL = tacaOn ? { to: taca, hand: 'fist', front: true, prop: (x, y) => tacaSvg(x, y + 28, 0.8) } : { to: [-150, naMesa()], hand: 'mitt' };
    const s = salaoJeu(t, { fundoBorra: 3, mesa: { taca: !tacaOn }, jdy: -recosta * 4,
      jeu: { tilt: -14 * bebe + 3 * recosta, hy: -bebe * 6 + recosta * 4, lean: -2 * recosta,
        face: { look: [lerp(0, 0.85, olha), lerp(0.25, -0.1, olha) - 0.6 * bebe], blink: bebe > 0.5 ? 1 : piscar(t, 1.1), lid: 0.3 * recosta, curve: lerp(0, 0.25, recosta), brow: [[0.4, 0], [0.4, 0]], mouth: morde > 0 ? 'o' : null, open: morde || mast, mw: 24 },
        armR, armL } });
    return out(camF(s, 960, 560, lerp(1.55, 1.62, prog(t, T0, K.manda)), 960, 500), { vig: 1 });
  }

  // ---------------------------------------------------- 88. "Peguem aquela maldita e sepultem-na, afinal era filha de rei."
  function scManda(t) {
    const T0 = K.manda, boca = bocaDe(t, 88), tM = pal(88, 'cursed'), tA = pal(88, 'for'), tR = pal(88, 'king');
    const aponta = EZ.over(prog(t, seg(88) - 0.1, seg(88) + 0.15)) * (1 - E.inOut(prog(t, tA - 0.25, tA)));
    const ombro = Math.sin(prog(t, tA - 0.05, tR + 0.35) * PI);
    const vao = E.inOut(prog(t, tR + 0.05, tR + 0.45));
    const armR = ombro > 0.05 ? { to: [lerp(140, 210, ombro), lerp(naMesa(), -330, ombro)], hand: 'open' } : { to: [lerp(140, 270, aponta), lerp(naMesa(), -430, aponta)], hand: aponta > 0.3 ? 'point' : 'mitt', l1: 100, l2: 98 };
    const armL = ombro > 0.05 ? { to: [lerp(-150, -210, ombro), lerp(naMesa(), -330, ombro)], hand: 'open' } : { to: [-150, naMesa()], hand: 'mitt', prop: (x, y) => paoSvg(x + 6, y - 8, 0.7) };
    // dois funcionários de pé, à direita, recebem a ordem; no fim, curvam-se e saem
    const v = (i, x) => { const sai = prog(t, tR + 0.15 + i * 0.12, K.noite), xx = x + E.in(sai) * 700; return fig({ x: xx, y: 900, s: 0.86, c: SERVO(i), t, walk: sai > 0 ? t * 11 : null, lean: sai > 0 ? 8 : -10 * Math.sin(prog(t, tR - 0.1, tR + 0.3) * PI), face: { look: [-1, 0.2], wide: 0.4, curve: -0.3, brow: [[-0.4, 0.3], [-0.4, 0.3]], blink: piscar(t, i + 0.3) }, armL: { to: [-60, -200], front: true }, armR: { to: [60, -200], front: true } }).tudo; };
    const s = salaoJeu(t, { fundoBorra: 3, atras: v(1, 1720) + v(0, 1540),
      jeu: { hy: boca * 5 - ombro * 12, tilt: lerp(-3, 6, ombro) + Math.sin(t * 2.4) * 1.5, lean: -2,
        face: { look: [lerp(0.7, 0.3, ombro), lerp(0.1, -0.1, ombro)], brow: ombro > 0.3 ? [[-0.3, 0.8], [-0.3, 0.8]] : [[0.9, 0], [0.9, 0]], curve: ombro > 0.3 ? 0.15 : -0.3, lid: 0.35 + 0.2 * vao, mw: 26, open: boca, blink: piscar(t, 0.9) },
        armR, armL } });
    return out(camF(s, 1190, 560, lerp(1.36, 1.44, prog(t, T0, K.noite)), 960, 500), { vig: 1 });
  }

  // ---------------------------------------------------- 89. "Foram sepultar. E só encontraram o crânio, os pés e as mãos."
  // A mesma cena do começo do vídeo: os dois com a tocha e o pano, junto ao muro, à noite. O que sobrou fica atrás do mato.
  function noiteCampo(t, o) {
    const { ax, bx, fy, ve, vira, anda, baixa, solta } = o;
    let s = campoMuro(t, { hora: 'noite', seed: 31, luaX: 1700, luaY: 110 });
    const S = 0.9;
    const tm = [lerp(-150, -200, baixa), lerp(-390, -200, baixa)];
    const tx = ax + tm[0] * S, ty = fy + tm[1] * S - 150 * S;
    const fl = Math.sin(t * 16) * 0.08 + Math.sin(t * 7.1) * 0.06;
    s += `<circle cx="${f1(tx)}" cy="${f1(ty + 80)}" r="${f1(560 * (1 + fl))}" fill="url(#jzGlow)" opacity="0.62"/>`;
    if (baixa > 0) s += `<ellipse cx="${f1(lerp(ax, bx, 0.5) - 120)}" cy="${fy + 150}" rx="${f1(420 * (1 + fl))}" ry="90" fill="url(#jzGlow)" opacity="${r3(0.7 * baixa)}"/>`;
    // um cão, em silhueta, se afasta junto ao muro
    if (o.cao != null) s += cao({ x: lerp(700, 180, o.cao), y: 712 - Math.abs(Math.sin(t * 11)) * 3, s: 0.55, flip: true, walk: t * 11, t, col: '#141018', rim: '#7C90CC', wag: 0.2, head: -6 });
    s += fig({ x: ax, y: fy, s: S, c: SERVO(0), t, walk: anda ? t * 9 : null, bob: 20 * ve * (1 - vira), lean: -6 * ve * (1 - vira) + 5 * vira, hy: 10 * ve * (1 - vira),
      face: { look: [lerp(-0.6, -0.5, ve), lerp(0.2, 0.95, ve)], wide: 0.8 * ve, curve: -0.5 * ve, brow: [[-0.7 * ve, 0.6 * ve], [-0.7 * ve, 0.6 * ve]], blink: piscar(t, 0.7) * (1 - ve), sweat: ve > 0.8 },
      armL: { to: tm, hand: 'fist', prop: tocha(t), front: true, l1: 104, l2: 100 }, armR: o.tapa ? { to: [lerp(108, 20, o.tapa), lerp(-128, -360, o.tapa)], hand: 'open', front: true } : null }).tudo;
    const sb = fig({ x: bx, y: fy, s: S, c: SERVO(1), t, walk: anda ? t * 9 + 1.5 : null, lean: vira * 6,
      face: { look: [lerp(-0.6, lerp(-0.6, 0.9, vira), ve), lerp(0.2, lerp(0.95, 0, vira), ve)], wide: 0.8 * ve * (1 - vira), blink: Math.max(piscar(t, 1.9) * (1 - ve), vira), curve: -0.6 * ve, brow: [[-0.8 * ve, 0.5 * ve], [-0.8 * ve, 0.5 * ve]] },
      armL: { to: [-40, -196], front: true }, armR: { to: [44, -190], front: true } });
    // o pano dobrado nos braços dele (escorrega quando ele recua) e a pá no ombro
    const pano = solta > 0 ? panoDobrado(bx + 20 * solta, fy - 190 * S + solta * 150, S * 0.95, solta * 40) : panoDobrado(bx, fy - 190 * S, S * 0.95);
    s += sb.tras + pa(bx + 118 * S, fy - 400 * S, S * 0.9, 162) + sb.pes + sb.corpo + sb.ombros + sb.cabeca + pano + sb.bracoL + sb.bracoR;
    // o mato na frente, que esconde o que eles veem
    s += mato(lerp(ax, bx, 0.5) - 330, fy + 140, 1.3, '#1A161E') + mato(lerp(ax, bx, 0.5) - 120, fy + 160, 1.1, '#221C26') + mato(lerp(ax, bx, 0.5) + 160, fy + 150, 1.2, '#1A161E');
    const idn = 'j6n' + (UID++);
    s += `<radialGradient id="${idn}" gradientUnits="userSpaceOnUse" cx="${f1(tx)}" cy="${f1(ty + 100)}" r="1000"><stop offset="0.3" stop-color="#0F1030" stop-opacity="0"/><stop offset="1" stop-color="#0F1030" stop-opacity="0.55"/></radialGradient><rect x="-800" y="-600" width="3600" height="2600" fill="url(#${idn})"/>`;
    return { s, tx, ty };
  }
  function scNoiteAnda(t) {
    const T0 = K.noite, u = prog(t, T0, K.param);
    const ax = lerp(1900, 1150, u), bx = ax + 210;
    const { s } = noiteCampo(t, { ax, bx, fy: 880, ve: 0, vira: 0, anda: true, baixa: 0, solta: 0 });
    return out(camF(s, lerp(1500, 1180, u), 600, 1.0, 960, 540), { vig: 1.1 });
  }
  function scNoitePara(t) {
    const T0 = K.param, ve = E.out(prog(t, T0 + 0.25, T0 + 0.55)), baixa = E.inOut(prog(t, T0 + 0.1, T0 + 0.5));
    const vira = E.inOut(prog(t, pal(89, 'skull') - 0.1, pal(89, 'skull') + 0.3));
    const { s } = noiteCampo(t, { ax: 1150 + 30 * E.out(prog(t, T0, T0 + 0.2)), bx: 1360 + 40 * vira, fy: 880, ve, vira, anda: t < T0 + 0.12, baixa, solta: 0, cao: prog(t, T0 + 0.2, K.rostos + 0.2) });
    return out(camF(s, 1180, 600, lerp(1.05, 1.12, prog(t, T0, K.rostos)), 960, 540), { vig: 1.1 });
  }
  function scNoiteRostos(t) {
    const T0 = K.rostos, tapa = E.out(prog(t, T0 + 0.15, T0 + 0.45)), solta = E.in(prog(t, pal(89, 'hands') - 0.05, pal(89, 'hands') + 0.45));
    const { s } = noiteCampo(t, { ax: 1180, bx: 1400, fy: 880, ve: 1, vira: 1, anda: false, baixa: 1, solta, tapa: tapa * 0.95 });
    return out(camF(s, 1290, 500, lerp(1.75, 1.85, prog(t, T0, K.conta)), 960, 470), { vig: 1.2 });
  }

  // ---------------------------------------------------- 90. "Voltaram e contaram a Jeú. E ele disse:"
  function scConta(t) {
    const T0 = K.conta, chega = E.out(prog(t, T0 + 0.05, T0 + 0.7)), tJ = pal(90, 'Jehu'), tD = wt(90, 'And#2');
    const gesto = Math.sin(prog(t, T0 + 0.8, tJ + 0.4) * PI), levanta = E.inOut(prog(t, tD - 0.05, tD + 0.45)), para = E.out(prog(t, tJ - 0.3, tJ));
    const v = (i, x0, x1) => { const xx = lerp(x0, x1, chega); return fig({ x: xx, y: 900, s: 0.86, c: SERVO(i), t, walk: chega < 0.95 ? t * 12 + i : null, lean: chega < 0.95 ? -6 : -12 + 6 * gesto,
      face: { look: [-1, 0.1], wide: 0.7, curve: -0.6, brow: [[-0.7, 0.6], [-0.7, 0.6]], sweat: true, blink: piscar(t, i * 2.1) },
      armL: i === 0 ? { to: [lerp(-108, -200, gesto), lerp(-128, -260, gesto)], hand: 'open' } : { to: [-60, -200], front: true }, armR: i === 0 ? { to: [lerp(108, 30, gesto), lerp(-128, -260, gesto)], hand: 'open', front: true } : { to: [60, -200], front: true } }); };
    const v0 = v(0, 1900, 1440), v1 = v(1, 2120, 1660);
    const pano = panoDobrado(lerp(2120, 1660, chega), 900 - 190 * 0.86, 0.82);
    // Jeú, ainda comendo uvas; para de mastigar, e em "E ele disse:" se levanta
    const uva = t < tJ ? Math.abs(Math.sin(t * 12)) * 0.15 : 0;
    const s = salaoJeu(t, { sentado: 1 - levanta, atras: v1.tudo + pano + v0.tudo,
      jeu: { tilt: -3 * para, hy: 0,
        face: { look: [lerp(0.2, 0.9, para), lerp(0.4, 0, para)], brow: [[lerp(0.2, 0.7, para), 0], [lerp(0.2, 0.7, para), 0]], curve: lerp(0.15, -0.35, para), lid: lerp(0.3, 0, para), open: uva, mw: 22, blink: piscar(t, 1.5) },
        armR: { to: t < tJ ? [lerp(60, 140, para), lerp(-330, naMesa(1 - levanta), para)] : [140, naMesa(1 - levanta)], hand: 'fist', prop: t < tJ ? (x, y) => `<circle cx="${f1(x + 4)}" cy="${f1(y - 30)}" r="13" fill="#6B4A7A" ${stk(3)}/><circle cx="${f1(x + 22)}" cy="${f1(y - 18)}" r="12" fill="#6B4A7A" ${stk(3)}/>` : null },
        armL: { to: [-150, naMesa(1 - levanta)], hand: 'mitt' } } });
    return out(camF(s, 1150, 560, lerp(1.22, 1.28, prog(t, T0, K.diz)), 960, 520), { vig: 1 });
  }

  // ---------------------------------------------------- 91. "Cumpriu-se a palavra do Senhor..." (Jeú, sério) e a memória de Elias na vinha
  function scDiz(t, parte) {
    const boca = bocaDe(t, 91), T0 = parte ? K.diz2 : K.diz, tS = pal(91, 'Lord');
    const dedo = parte ? 0 : EZ.over(prog(t, tS - 0.2, tS + 0.1)) * (1 - E.inOut(prog(t, K.elias - 0.5, K.elias - 0.1)));
    const baixa = parte ? E.inOut(prog(t, pal(91, 'flesh') - 0.2, pal(91, 'Jezebel'))) : 0;
    const s = salaoJeu(t, { sentado: 0, fundoBorra: 4, bracosAtras: false,
      jeu: { hy: boca * 5 + 6 * baixa, tilt: Math.sin(t * 1.8) * 1.2 + 3 * baixa, bob: Math.sin(t * 2) * 1.5,
        face: { look: [parte ? 0.15 : -0.1, lerp(0, 0.55, baixa)], brow: [[0.45, 0.1], [0.45, 0.1]], curve: -0.2, lid: 0.25 + 0.25 * baixa, mw: 25, open: boca, blink: piscar(t, 2.7) },
        armR: dedo > 0.02 ? { to: [lerp(130, 150, dedo), lerp(-170, -480, dedo)], hand: 'point', l1: 100, l2: 98 } : { to: [130, -170], hand: 'mitt' },
        armL: parte ? { to: [lerp(-130, -170, baixa), lerp(-170, -210, baixa)], hand: baixa > 0.4 ? 'point' : 'mitt' } : { to: [-130, -170], hand: 'mitt' } } });
    const z = parte ? lerp(2.0, 2.12, prog(t, T0, K.cova)) : lerp(1.85, 2.0, prog(t, T0, K.elias));
    return out(camF(s, 960, 470, z, 960, 440), { vig: 1.1 });
  }
  function scElias(t) {
    const T0 = K.elias, a = wt(91, 'On'), b = wt(91, 'will'), boca = falaEntre(t, a, b), tC = pal(91, 'Jezreel', 0.35);
    const aponta = EZ.over(prog(t, T0 + 0.1, T0 + 0.35)), vira = E.inOut(prog(t, a - 0.1, a + 0.5));
    const recua = E.out(prog(t, T0 + 0.2, T0 + 0.7)), treme = Math.sin(t * 34) * 2 * recua;
    let s = vinhaW(t, { hora: 'dia' });
    // os cães junto ao muro do palácio (em silhueta)
    const vc = E.out(prog(t, tC - 0.25, tC + 0.25));
    if (vc > 0) s += OP(vc, cao({ x: 260 + (t - tC) * 90, y: 880, s: 0.75, walk: t * 10, t, col: '#2A2228', rim: '#8A7A6A' }) + cao({ x: 60 + (t - tC) * 110, y: 900, s: 0.85, walk: t * 10 + 1, t, col: '#2A2228', rim: '#8A7A6A' }));
    s += fig({ x: lerp(740, 690, recua) + treme, y: 900, s: 0.92, c: ACABE, t, lean: -6 * recua, hy: recua * 6,
      face: { wide: 0.5 + 0.5 * recua, look: [1, -0.1], curve: -0.8, mw: 22, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: true, crownRot: -10 * recua },
      armL: { to: [lerp(-108, -170, recua), lerp(-128, -350, recua)], hand: 'open' }, armR: { to: [lerp(108, 70, recua), lerp(-128, -236, recua)], hand: 'open', front: true } }).tudo;
    // Elias aponta para Acabe e, na sentença, para o muro
    const alvo = [lerp(-250, -260, vira), lerp(-300, -380, vira)];
    s += fig({ x: 1290, y: 900, s: 0.92, c: ELIAS, t, lean: -3, hy: boca * 5, bob: Math.sin(t * 2.4) * 2, tilt: lerp(-4, -8, vira),
      face: { look: [-1, lerp(0.1, -0.2, vira)], brow: [[1.1, 0], [1.1, 0]], open: Math.max(boca, t > a && t < b ? 0.12 : 0), curve: -0.4, mw: 32 },
      armL: { to: [lerp(-108, alvo[0], aponta), lerp(-128, alvo[1] + Math.sin(t * 12) * 6 * boca, aponta)], hand: 'point', front: true, l1: 104, l2: 100 }, armR: { to: [112, -150], hand: 'fist' } }).tudo;
    const pan = E.inOut(prog(t, a, tC + 0.2));
    const inner = camF(s, lerp(1010, 760, pan), 600, lerp(1.1, 1.04, pan), 960, 540);
    return memoria(inner, t, T0);
  }

  // ---------------------------------------------------- 92. a cova aberta e vazia, de madrugada; os cães vão embora pelo morro
  function scCova(t) {
    const T0 = K.cova, u = prog(t, T0, K.cova2);
    const s = campoAurora(t, { vento: 0.4 });
    return out(camF(s, 560, 840, lerp(1.45, 1.55, E.inOut(u)), 960, 560), { vig: 1.1 });
  }
  function scCovaAberta(t) {
    const T0 = K.cova2, u = prog(t, T0, K.b), tN = pal(92, 'no');
    const vento = 0.4 + 0.6 * E.out(prog(t, tN - 0.2, tN + 0.4));
    const s = campoAurora(t, { vento, caes: caesIndo(t, T0 - 0.2) }) + passaros(t, 4, 140, 17, '#4A3440');
    return out(camF(s, lerp(900, 980, E.inOut(u)), lerp(700, 640, E.inOut(u)), lerp(1.0, 0.94, E.inOut(u)), 960, 540), { vig: 1.05 });
  }

  // ====================================================================== linha do tempo
  const cenas = [
    { a: K.a, b: K.jan, f: (t) => selo(t, at(77), 4), ref: null, cut: true, dark: true },
    { a: K.jan, b: K.quarto, f: scJanelaVazia, ref: null, cut: true, dark: true },
    { a: K.quarto, b: K.espelho, f: scQuarto, ref: '2 Kings 9:30', cut: true, dark: true },
    { a: K.espelho, b: K.fora, f: scEspelho, ref: null, cut: true, dark: true },
    { a: K.fora, b: K.portao, f: scNaJanela, ref: null, cut: true, dark: true },
    { a: K.portao, b: K.provoca, f: scPortao, ref: '2 Kings 9:31', cut: true, dark: (t) => t > pal(79, 'called') + 0.15 },
    { a: K.provoca, b: K.zinri, f: scProvoca, ref: null, cut: true, dark: true },
    { a: K.zinri, b: K.zinri2, f: scZinri1, ref: '1 Kings 16:10', cut: true, dark: true },
    { a: K.zinri2, b: K.zinri3, f: scZinri2, ref: null, cut: true, dark: true },
    { a: K.zinri3, b: K.close, f: scZinri3, ref: [[wt(80, 'He'), '1 Kings 16:15']], cut: true, dark: true },
    { a: K.close, b: K.close2, f: (t) => scQueixo(t, false), ref: '2 Kings 9:31', cut: true, dark: true },
    { a: K.close2, b: K.jeu, f: (t) => scQueixo(t, true), ref: null, cut: true, dark: true },
    { a: K.jeu, b: K.servos, f: scJeuGrita, ref: '2 Kings 9:32', cut: true, dark: true },
    { a: K.servos, b: K.ordem, f: scServos, ref: null, cut: true, dark: true },
    { a: K.ordem, b: K.jogam, f: scOrdem, ref: '2 Kings 9:33', cut: true, dark: true },
    { a: K.jogam, b: K.corte, f: scJogaram, ref: null, cut: true, dark: true },
    { a: K.corte, b: K.baque, f: scQueda, ref: null, cut: true },
    { a: K.baque, b: K.chao, f: scBaque, ref: null, cut: true, dark: true },
    { a: K.chao, b: K.olham, f: scCoroaChao, ref: null, cut: true },
    { a: K.olham, b: K.entra, f: scOlhamBaixo, ref: null, cut: true, dark: true },
    { a: K.entra, b: K.come, f: scEntra, ref: '2 Kings 9:34', cut: true, dark: true },
    { a: K.come, b: K.manda, f: scCome, ref: null, cut: true, dark: true },
    { a: K.manda, b: K.noite, f: scManda, ref: null, cut: true, dark: true },
    { a: K.noite, b: K.param, f: scNoiteAnda, ref: '2 Kings 9:35', cut: true, dark: true },
    { a: K.param, b: K.rostos, f: scNoitePara, ref: null, cut: true, dark: true },
    { a: K.rostos, b: K.conta, f: scNoiteRostos, ref: null, cut: true, dark: true },
    { a: K.conta, b: K.diz, f: scConta, ref: '2 Kings 9:36', cut: true, dark: true },
    { a: K.diz, b: K.elias, f: (t) => scDiz(t, 0), ref: null, cut: true, dark: true },
    { a: K.elias, b: K.diz2, f: scElias, ref: '1 Kings 21:23', cut: true, dark: true },
    { a: K.diz2, b: K.cova, f: (t) => scDiz(t, 1), ref: '2 Kings 9:36', cut: true, dark: true },
    { a: K.cova, b: K.cova2, f: scCova, ref: null, cut: true, dark: true },
    { a: K.cova2, b: K.b, f: scCovaAberta, ref: [[pal(92, 'no') - 0.2, '2 Kings 9:10']], cut: true, dark: true },
  ];

  // efeitos sonoros, no quadro da animação: [t, 'nome', volume, duração para ambiente]
  const som = [
    [at(77) + 0.35, 'carimbo', 0.8],
    [K.jan, 'vento_a', 0.3, 1.3],
    [K.quarto + 0.3, 'passos_b', 0.45], [pal(78, 'Jezreel') - 0.5, 'biga', 0.15],
    [pal(78, 'painted', -0.04), 'pincel', 0.6], [pal(78, 'painted', 0.42), 'pincel', 0.55], [wt(78, 'adorned') + 0.12, 'pano', 0.35], [wt(78, 'adorned') + 0.96, 'tinido_a', 0.45], [K.fora - 0.45, 'whoosh2', 0.3],
    [K.fora, 'brisa', 0.25, 2.1],
    [K.portao + 0.05, 'biga', 0.75], [K.portao + 1.2, 'relincho', 0.55],
    [K.zinri, 'whoosh2', 0.3], [K.zinri2 + 0.12, 'taca', 0.5], [K.zinri2 + 0.3, 'tinido_a', 0.55], [K.zinri3 + 0.5, 'tinido_a', 0.3], [wt(80, 'He') + 0.1, 'whoosh2', 0.35], [K.close - 0.45, 'sino_grave', 0.4],
    [wt(82, 'Who') - 0.06, 'tambor', 0.55], [wt(82, 'Who'), 'relincho', 0.25],
    [pal(83, 'Two') - 0.06, 'pano', 0.35], [pal(83, 'Two') + 0.24, 'pano', 0.3], [pal(83, 'three') + 0.1, 'pano', 0.25],
    [pal(84, 'down') + 0.08, 'tambor', 0.6],
    [seg(85) - 0.06, 'agarra', 0.75], [seg(85) + 0.31, 'pano', 0.6], [K.corte, 'whoosh2', 0.55], [K.corte + 0.75, 'relincho', 0.6], [K.baque, 'baque', 0.9], [K.coroa, 'tinido_a', 0.65],
    [K.chao, 'vento_a', 0.25, 1.8],
    [K.entra + 0.05, 'passos_b', 0.45], [pal(87, 'ate'), 'comer', 0.7], [pal(87, 'drank') + 0.06, 'gole', 0.7], [pal(87, 'drank') + 0.72, 'taca', 0.45],
    [K.manda + 4.0, 'passos_b', 0.3],
    [K.noite, 'grilos', 0.4, 5.6], [K.noite, 'tocha', 0.3, 5.6], [K.noite + 0.1, 'passos_terra', 0.45], [K.param + 0.6, 'rosnado', 0.25], [pal(89, 'hands') + 0.4, 'pano', 0.4],
    [K.conta + 0.05, 'passos_b', 0.5],
    [K.elias, 'whoosh2', 0.3], [pal(91, 'Jezreel', 0.3), 'rosnado', 0.35],
    [K.cova, 'vento_a', 0.35, 7.3], [K.cova2 + 0.4, 'corvos', 0.2], [pal(92, 'no') - 0.1, 'vento_a', 0.45, 2.0],
  ].filter((x) => x[2] > 0);
  return { cenas, som };
})();


// ====================================================================== bloco 7
// Bloco 7: o fecho e o próximo vídeo (frases 93 a 99). De LIMITES[6] (at(93)) a LIMITES[7] (AUDIO_END + 0.2).
// Planos: o anel do rei caído na poeira; a câmera sobe e mostra o campo junto ao muro (a cova vazia) e a vinha de
// Nabote ao nascer do sol; a vinha largada com o tempo passando; Jeú lembrando; a memória de Elias ("Ontem, vi o
// sangue de Nabote"); o broto na videira seca; o sol nascendo e o céu aberto; a batalha ao longe; Acabe disfarçado;
// o rei da Síria dá a ordem; o arqueiro atira ao acaso; a flecha voa; corte para preto antes de acertar.
const BLOCO_7 = (() => {
  // ---------------------------------------------------------------- peças deste bloco
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);                 // = wordTime do lib.js (que tira 0,04 s), já na carga do bloco
  const arco = (p, x0, x1, yb, yt) => [lerp(x0, x1, p), yb - (yb - yt) * Math.sin(p * PI)];
  function escuro(x, y, r, op = 0.55, cor = '#0F1030') {
    const id = 'b7e' + (UID++);
    return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"><stop offset="0.25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${op}"/></radialGradient><rect x="-1600" y="-1400" width="5200" height="4000" fill="url(#${id})"/>`;
  }
  // desfoque com a região presa à área visível (o do boneco-lib mede a caixa do cenário inteiro, ~3000 px, e fica pesado)
  const DESF = `<defs>${[3, 7, 16].map((d) => `<filter id="b7q${d}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="2240" height="1400"><feGaussianBlur stdDeviation="${d}"/></filter>`).join('')}</defs>`;
  // câmera que põe o ponto (wx, wy) do cenário no centro do quadro (o cam do lib.js fixa o ponto onde ele está)
  const olhar = (inner, wx, wy, z, sx = 0, sy = 0) => cam(inner, wx, wy, z, 960 - wx + sx, 540 - wy + sy);
  // silhueta de uma cor só (em sRGB, para a cor sair como pedida)
  const silF = (id, hex) => { const c = [1, 3, 5].map((k) => r3(parseInt(hex.slice(k, k + 2), 16) / 255)); return `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 ${c[0]}  0 0 0 0 ${c[1]}  0 0 0 0 ${c[2]}  0 0 0 1 0"/></filter>`; };
  // tufos de mato crescendo (h de 0 a 1)
  function capim(x0, x1, y, h, seed, cor = '#8A8A5A') {
    const r = rng(seed);
    let s = '';
    for (let x = x0; x < x1; x += 30 + r() * 50) { const k = (0.6 + r() * 0.8) * h, dy = r() * 30; if (k > 0.05) s += `<path d="M ${f1(x)} ${f1(y + dy)} q ${f1(6 * k)} ${f1(-40 * k)} ${f1(-10 * k)} ${f1(-70 * k)} M ${f1(x + 10)} ${f1(y + dy)} q ${f1(4 * k)} ${f1(-34 * k)} ${f1(20 * k)} ${f1(-56 * k)} M ${f1(x - 8)} ${f1(y + dy)} q ${f1(-6 * k)} ${f1(-26 * k)} ${f1(-24 * k)} ${f1(-44 * k)}" stroke="${cor}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    return s;
  }
  // anel do rei deitado no chão (achatado pela perspectiva) e o brilho de estrela
  const anelDeitado = (x, y, s, rot = -10) => `<ellipse cx="${f1(x + 40 * s)}" cy="${f1(y + 14 * s)}" rx="${f1(80 * s)}" ry="${f1(16 * s)}" fill="#2A1A14" opacity="0.35"/>` + G(x, y, s,
    `<ellipse cx="0" cy="0" rx="52" ry="20" fill="none" stroke="${OL}" stroke-width="22"/><ellipse cx="0" cy="0" rx="52" ry="20" fill="none" stroke="url(#jzGold)" stroke-width="12"/><path d="M -40 -6 Q 0 -22 40 -6" fill="none" stroke="#FFF6CF" stroke-width="4" opacity="0.8"/>` +
    `<ellipse cx="56" cy="-8" rx="30" ry="20" fill="url(#jzGold)" ${stk(5)}/><ellipse cx="58" cy="-10" rx="16" ry="11" fill="#BB515E" ${stk(3)}/><ellipse cx="54" cy="-14" rx="5" ry="3" fill="#FFFFFF" opacity="0.7"/>`, rot);
  const estrela = (x, y, k, rot = 0) => (k > 0.02 ? `<path d="M 0 -40 L 8 -8 L 40 0 L 8 8 L 0 40 L -8 8 L -40 0 L -8 -8 Z" fill="#FFFBE6" opacity="${r3(Math.min(1, k * 1.2))}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(0.3 + 0.9 * k)})"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(60 * k)}" fill="url(#jzGlowW)" opacity="${r3(0.7 * k)}"/>` : '');
  // poeira que o vento leva rente ao chão
  function poeiraVento(t, n, seed, y0, y1, sp = 320, cor = '#E8CDB0', op = 0.6) {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) { const y = y0 + r() * (y1 - y0), v = sp * (0.6 + r() * 0.8), x = ((r() * 2600 + t * v) % 2600) - 400, rr = 2 + r() * 4; s += `<ellipse cx="${f1(x)}" cy="${f1(y + Math.sin(t * 3 + i) * 6)}" rx="${f1(rr * 2)}" ry="${f1(rr)}" fill="${cor}" opacity="${r3(op * (0.4 + 0.6 * r()))}"/>`; }
    return s;
  }

  // ---------------------------------------------------------------- 93. "Ela usou o selo de um rei pra tirar a terra de um homem."
  // Close no chão, de madrugada: o anel do rei caído na poeira. Brilha no "selo"; no "terra" o vento cobre de pó.
  const TA = wt(93, 'And') - 0.12;                                  // corte: "E terminou sem túmulo"
  function scAnel(t) {
    const a = LIMITES[6], tS = pw(93, 'seal'), tT = pw(93, 'land');
    let fundo = ceu('aurora', t) + muro(-500, 90, 2420, 430, MURO, 61, 76) + rect(-500, 40, 2920, 56, MURO.base);
    fundo += `<circle cx="-100" cy="380" r="700" fill="url(#jzGlow)" opacity="0.55"/>`;
    let s = DESF + `<g filter="url(#b7q16)">${fundo}</g>`;
    s += rect(-500, 410, 2920, 1100, '#A88A76') + `<rect x="-500" y="410" width="2920" height="200" fill="#C7A68E" opacity="0.6" filter="url(#jzBlur16)"/>`;
    // pedrinhas com luz rasante da esquerda (sombras compridas para a direita)
    const r = rng(19);
    for (let i = 0; i < 70; i++) {
      const x = -300 + r() * 2500, y = 450 + Math.pow(r(), 0.8) * 650, k = 0.4 + (y - 450) / 650 * 1.4, w = (10 + r() * 22) * k, h = w * 0.55;
      if (Math.abs(x - 980) < 140 && Math.abs(y - 700) < 60) continue;
      s += `<ellipse cx="${f1(x + w * 1.6)}" cy="${f1(y + h * 0.4)}" rx="${f1(w * 1.9)}" ry="${f1(h * 0.5)}" fill="#5A4034" opacity="0.32"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(h)}" fill="${['#B89880', '#9C7E6A', '#C9AE96'][i % 3]}" ${stk(2.5 * k)}/><ellipse cx="${f1(x - w * 0.35)}" cy="${f1(y - h * 0.3)}" rx="${f1(w * 0.4)}" ry="${f1(h * 0.3)}" fill="#F2D6BA" opacity="0.5"/>`;
    }
    for (let i = 0; i < 6; i++) { const x = 200 + i * 330, y = 800 + (i % 3) * 70; s += `<path d="M ${x} ${y} l 40 10 l 30 -12 l 46 16" fill="none" stroke="#7A6050" stroke-width="4" opacity="0.6"/>`; }
    // o anel, meio enterrado
    s += anelDeitado(960, 700, 2.6) + `<path d="M 800 740 Q 860 704 940 738 Q 880 760 800 740 Z" fill="#A88A76"/><path d="M 800 740 Q 860 704 940 738" fill="none" stroke="#C9AE96" stroke-width="4"/>`;
    const gl = Math.sin(prog(t, tS - 0.08, tS + 0.55) * PI);
    s += estrela(1130, 664, gl, 20 * prog(t, tS, tS + 0.6));
    // o vento: grãos de poeira; no "terra" uma rajada cobre o anel de pó
    const raj = E.inOut(prog(t, tT - 0.2, tT + 0.9));
    s += poeiraVento(t, 50 + Math.round(40 * raj), 5, 480, 1060, 300 + 500 * raj);
    s += `<ellipse cx="${f1(800 + 500 * raj)}" cy="720" rx="${f1(500 * raj)}" ry="120" fill="#D9BDA3" opacity="${r3(0.35 * raj * (1 - prog(t, tT + 0.7, TA)))}" filter="url(#jzBlur16)"/>`;
    // capim seco em primeiro plano, desfocado
    s += `<g filter="url(#jzBlur7)">${capim(-200, 600, 1110, 3.2, 4, '#6A5A3A')}${capim(1500, 2200, 1100, 3.0, 8, '#6A5A3A')}</g>`;
    return out(cam(s, 980, 650, 1.0 + 0.09 * prog(t, a, TA)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 93. "E terminou sem túmulo, no chão da mesma cidade."
  // A câmera sobe do chão: o anel pequeno, a cova aberta e vazia com a pá, o muro de Jezreel e, à direita da torre,
  // a vinha de Nabote, com o sol nascendo atrás dos morros.
  function scRevela(t) {
    const a = TA, b = at(94);
    let s = campoMuro(t, { hora: 'aurora', seed: 23 });
    // à direita da torre do canto, a vinha (o mesmo céu de madrugada)
    const id = 'b7v' + (UID++);
    s += `<clipPath id="${id}"><rect x="1250" y="-500" width="1300" height="2100"/></clipPath><g clip-path="url(#${id})">${vinhaW(t, { hora: 'aurora', semPalacio: true, seca: 0.55 })}</g>`;
    const ids = 'b7so' + (UID++);
    s += `<clipPath id="${ids}"><rect x="1320" y="-500" width="1300" height="1000"/></clipPath><g clip-path="url(#${ids})"><circle cx="1760" cy="500" r="330" fill="url(#jzGlow)" opacity="0.75"/><circle cx="1760" cy="${f1(520 - 30 * prog(t, a, b))}" r="64" fill="#FFE9B0"/></g>`;
    // a torre do canto e a mureta que separa o campo da vinha
    s += muro(1170, 120, 1330, 790, MURO, 13, 70) + `<rect x="1170" y="120" width="160" height="670" fill="none" ${stk(7)}/>` + [0, 1, 2].map((i) => rect(1162 + i * 62, 70, 42, 54, MURO.base, stk(5))).join('') + `<rect x="1290" y="124" width="36" height="660" fill="#000" opacity="0.12"/>`;
    s += `<path d="M 1330 790 L 1300 1500 L 1220 1500 L 1250 790 Z" fill="#C9AE90" ${stk(6)}/>` + [880, 990, 1110, 1250].map((y) => `<line x1="${1250 - (y - 790) * 0.04}" y1="${y}" x2="${1330 - (y - 790) * 0.04}" y2="${y + 8}" stroke="#9A8068" stroke-width="4"/>`).join('');
    // a cova aberta, vazia, e a pá largada no monte de terra
    s += `<ellipse cx="860" cy="890" rx="170" ry="38" fill="#3A2A26" ${stk(6)}/><ellipse cx="860" cy="884" rx="150" ry="28" fill="#2A1E1C"/>`;
    s += `<path d="M 1010 900 Q 1080 830 1170 900 Z" fill="#8A6A5A" ${stk(6)}/>` + G(1090, 850, 1, `<line x1="0" y1="0" x2="0" y2="-200" ${stk(14)}/><line x1="0" y1="0" x2="0" y2="-200" stroke="#8A6642" stroke-width="7" stroke-linecap="round"/><path d="M -24 0 L 24 0 L 18 50 Q 0 64 -18 50 Z" fill="#9A9CA3" ${stk(5)}/>`, 24);
    s += anelDeitado(640, 1010, 0.55) + estrela(646, 986, 0.25 + 0.2 * Math.sin(t * 3), 0);
    s += passaros(t, 4, 140, 41, '#4A3A44') + poeiraVento(t, 30, 9, 740, 1100, 260, '#D9BDA3', 0.45);
    const p = E.inOut(prog(t, a, b - 0.2));
    return out(olhar(s, lerp(700, 960, p), lerp(975, 540, p), lerp(2.6, 1.0, p)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 94. "Por mais de dez anos, pareceu que ninguém tinha visto."
  // A vinha largada, com o tempo passando: folhas caem e voltam, os dias piscam, o mato cresce no caminho.
  // Em "pareceu que ninguém tinha visto" tudo desacelera e fica parado, seco e vazio.
  function scVinhaTempo(t) {
    const a = at(94), b = at(95), tP = pw(94, 'looked');
    const vel = 1 - E.inOut(prog(t, tP - 0.3, tP + 0.6));                       // o lapso para no "pareceu"
    const L = (tP - a) * 1 + (t > tP - 0.3 ? 0 : 0);
    // tempo do lapso: corre rápido e depois quase para
    const tl = t < tP - 0.3 ? (t - a) : (tP - 0.3 - a) + (t - (tP - 0.3)) * lerp(0.15, 1, vel);
    const ciclos = tl / 0.6, f = ciclos % 1, noite = vel > 0.05 ? (Math.floor(ciclos) % 2 === 1 ? Math.sin(f * PI) : 0) * vel : 0;
    const estacao = 0.55 + 0.38 * Math.sin(tl * 3.2);
    const seca = lerp(0.88, estacao, vel);
    let s = vinhaW(a + tl * 6, { hora: 'dia', seca, nuvens: false });
    // o sol e as nuvens correndo (só no céu, à direita da torre)
    const id = 'b7c' + (UID++);
    let ceuL = '';
    const dia = Math.floor(ciclos) % 2 === 0, [sx, sy] = arco(f, 600, 2100, 520, 100);
    if (vel > 0.05 && dia) ceuL += `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="200" fill="url(#jzGlowW)" opacity="${r3(0.7 * vel)}"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="52" fill="#FFF6D6" opacity="${r3(vel)}"/>`;
    for (let i = 0; i < 4; i++) ceuL += cloud(((i * 700 + tl * 1700 * vel + (t - a) * 20) % 2900) - 500, 90 + i * 60, 0.9 - i * 0.12);
    s += `<clipPath id="${id}"><rect x="580" y="-500" width="2000" height="960"/></clipPath><g clip-path="url(#${id})">${ceuL}</g>`;
    // o mato tomando o caminho do meio da vinha
    s += capim(-300, 2300, 900, 0.5 + 1.1 * prog(t, a, tP), 31, '#8A8A5A') + capim(-300, 2300, 1060, 0.4 + 1.3 * prog(t, a, tP), 33, '#7A7A4A');
    // folhas secas caindo no lapso
    const r = rng(12);
    for (let i = 0; i < 26; i++) { const x0 = r() * 2200 - 200, sp = 300 + r() * 300, y = ((r() * 1200 + tl * sp * 3) % 1300) - 150, x = x0 + Math.sin(tl * 6 + i) * 60; s += `<ellipse cx="0" cy="0" rx="13" ry="7" fill="${i % 2 ? '#B8943A' : '#9A6A3A'}" ${stk(2.5)} opacity="${r3(vel)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(tl * 500 + i * 40)})"/>`; }
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#0E1430" opacity="${r3(0.5 * noite)}"/>`;
    const bate = vel > 0.05 ? `<rect x="-600" y="-500" width="3200" height="2200" fill="#000" opacity="${r3(0.08 * Math.abs(Math.sin(t * 41)) * vel)}"/>` : '';
    return out(cam(s + bate, 1000, 620, 1.02 + 0.08 * E.inOut(prog(t, a, b))), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 95. "Mas a sentença que Jeú lembrou começava assim:"
  // Close de Jeú de madrugada, o olhar baixo, depois longe; em "começava assim" a imagem vira película (sépia).
  const TD = pw(95, 'yesterday', -0.25);
  function jeuClose(t) {
    const a = at(95), tL = pw(95, 'remembered'), tC = pw(95, 'began');
    const ergue = E.inOut(prog(t, tL - 0.2, tL + 0.5)), longe = E.inOut(prog(t, tC, tC + 0.6));
    const idf = 'b7f' + (UID++);
    let s = ceu('aurora', t) + `<linearGradient id="${idf}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B89878" stop-opacity="0"/><stop offset="0.25" stop-color="#B89878"/><stop offset="1" stop-color="#8A7060"/></linearGradient><radialGradient id="${idf}v"><stop offset="0" stop-color="#7A7048" stop-opacity="0.8"/><stop offset="1" stop-color="#7A7048" stop-opacity="0"/></radialGradient><linearGradient id="${idf}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9B094"/><stop offset="0.8" stop-color="#C9B094"/><stop offset="1" stop-color="#C9B094" stop-opacity="0"/></linearGradient>`;
    s += `<rect x="-600" y="380" width="3200" height="1400" fill="url(#${idf}m)"/><rect x="-600" y="-200" width="1000" height="1100" fill="url(#${idf}w)"/>`;
    const r = rng(7);
    for (let i = 0; i < 26; i++) { const row = i % 3, x = -300 + (i * 157) % 2400, y = 600 + row * 120; s += `<ellipse cx="${x}" cy="${y}" rx="${90 + row * 40}" ry="${50 + row * 24}" fill="url(#${idf}v)" opacity="${r3(0.6 + 0.3 * r())}"/>`; }
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#2A1A24" opacity="0.2"/>`;
    s += `<circle cx="1500" cy="420" r="900" fill="url(#jzGlow)" opacity="0.4"/>`;
    const S = 2.1;
    s += fig({ x: 820, y: 470 + 398 * S, s: S, c: JEU, t, noShadow: true, bob: Math.sin(t * 2) * 2, cloakWind: 0.15, hy: lerp(14, 0, ergue), tilt: lerp(4, -3, ergue),
      face: { look: [lerp(0.2, 0.7, ergue), lerp(0.85, lerp(0, -0.25, longe), ergue)], lid: lerp(0.45, 0.25, ergue), brow: [[lerp(0.3, -0.2, longe), lerp(0, 0.35, longe)], [lerp(0.3, -0.2, longe), lerp(0, 0.35, longe)]], curve: -0.2, blink: t > tC ? 0 : piscar(t, 1.1), plume: Math.sin(t * 2.6) * 6 },
      armL: { to: [-112, -140], hand: 'fist' }, armR: { to: [112, -140], hand: 'fist' } }).tudo;
    s += `<g transform="translate(0 0)">${ciscos(t, 1100, 200, 800, 700, 18, 5, '#FFE4B8')}</g>`;
    return s;
  }
  function scJeuLembra(t) {
    const a = at(95), tC = pw(95, 'began'), vira = E.in(prog(t, tC - 0.1, TD));
    const s = cam(jeuClose(t), 900, 520, 1.0 + 0.05 * prog(t, a, TD));
    if (vira <= 0.01) return out(s, { vig: 1.1 });
    return { svg: BONECO_DEFS + s + `<g opacity="${r3(vira)}" filter="url(#jzSepia)">${s}</g>` + `<rect width="${W}" height="${H}" fill="#FFF8E8" opacity="${r3(0.5 * Math.pow(vira, 3))}"/>` + vig(1.1 + 0.4 * vira), html: '' };
  }

  // ---------------------------------------------------------------- 95. memória: "Ontem, vi o sangue de Nabote."
  // Elias, na vinha, diz a frase a Acabe (a boca com a voz); Acabe recua; atrás dele, no carro, o jovem Jeú ouve.
  function scMemoria(t) {
    const a = TD, b = at(96), tO = pw(95, 'yesterday'), tSg = pw(95, 'blood'), boca = falaEntre(t, tO, fim(95));
    let s = vinhaW(t, {});
    // o jovem Jeú no carro, parado, ouvindo (2 Kings 9:25)
    s += biga({ x: 170, y: 880, s: 0.78, gallop: null, spin: 0, t, rider: { c: JEU, face: { look: [1, 0.05], lid: 0.2, brow: [[0.2, 0.1], [0.2, 0.1]], blink: piscar(t, 2.0) } } });
    // Acabe recua, suando, a coroa entortando
    const recua = E.out(prog(t, tO - 0.1, tO + 0.5)), treme = Math.sin(t * 34) * 2.5 * recua;
    s += fig({ x: lerp(800, 740, recua) + treme, y: 990, s: 1.1, c: ACABE, t, lean: -8 * recua, hy: 6 * recua,
      face: { wide: 0.4 + 0.5 * recua, look: [1, 0], curve: -0.7, mw: 22, brow: [[-0.9, 0.8], [-0.9, 0.8]], sweat: recua > 0.4, crownRot: -12 * recua, blink: 0 },
      armL: { to: [lerp(-108, -160, recua), lerp(-128, -330, recua)], hand: 'open' }, armR: { to: [lerp(108, 80, recua), lerp(-128, -240, recua)], hand: 'open', front: true } }).tudo;
    // Elias fala: aponta Acabe e, no "sangue de Nabote", aponta o chão
    const aponta = EZ.over(prog(t, a + 0.15, a + 0.4)), chao = E.inOut(prog(t, tSg - 0.15, tSg + 0.2));
    s += fig({ x: 1260, y: 990, s: 1.12, c: ELIAS, t, lean: -3, hy: boca * 5, bob: Math.sin(t * 2.4) * 2, tilt: -4 + 3 * chao,
      face: { look: [lerp(-1, -0.6, chao), lerp(0.05, 0.7, chao)], brow: [[1.1, 0], [1.1, 0]], open: boca, curve: -0.4, mw: 30, blink: boca > 0 ? 0 : piscar(t, 0.6) },
      armL: { to: [lerp(lerp(-108, -255, aponta), -200, chao), lerp(lerp(-128, -300, aponta), -60, chao) + Math.sin(t * 12) * 5 * boca], hand: 'point', front: true, l1: 104, l2: 100 }, armR: { to: [112, -150], hand: 'fist' } }).tudo;
    return memoria(cam(s, 900, 560, 1.04 + 0.05 * prog(t, a, b)), t, a);
  }

  // ---------------------------------------------------------------- 96. "Se fizeram uma injustiça com você, e parece que ninguém viu,"
  // Close num toco de videira seca, ao amanhecer: a luz chega e um broto verde sai do toco e abre uma folha.
  const TF = wt(96, 'no') - 0.13;
  function folhaUva(x, y, s, rot) {
    return G(x, y, s, `<path d="M 0 0 C -30 -10 -60 -40 -52 -70 C -70 -84 -56 -112 -30 -104 C -24 -130 24 -130 30 -104 C 56 -112 70 -84 52 -70 C 60 -40 30 -10 0 0 Z" fill="#7EA84A" ${stk(5)}/><path d="M 0 -4 L 0 -100 M 0 -40 L -36 -74 M 0 -40 L 36 -74" stroke="#5E8A36" stroke-width="5" fill="none" stroke-linecap="round"/>`, rot);
  }
  function scBroto(t) {
    const a = at(96), b = TF, tCo = pw(96, 'you'), tPa = pw(96, 'feels');
    const luz = E.inOut(prog(t, a, tCo + 0.4)), cresce = E.out(prog(t, tCo, tPa + 0.1)), abre = EZ.over(prog(t, tPa - 0.35, tPa + 0.2)), abre2 = EZ.over(prog(t, tPa, tPa + 0.4));
    let fundo = ceu('aurora', t) + hills(560, 50, 0.003, 11, '#9A7E70') + rect(-500, 600, 2920, 900, '#B89880');
    for (let i = 0; i < 9; i++) { const x = -300 + i * 300, k = 0.9; fundo += `<line x1="${x}" y1="760" x2="${x}" y2="600" stroke="#5A4630" stroke-width="16"/><circle cx="${x - 30}" cy="610" r="34" fill="#9A8A5A"/><circle cx="${x + 30}" cy="600" r="30" fill="#8A7A4A"/>`; }
    let s = DESF + `<g filter="url(#b7q16)">${fundo}</g>`;
    s += `<circle cx="300" cy="200" r="${f1(800 + 500 * luz)}" fill="url(#jzGlow)" opacity="${r3(0.3 + 0.6 * luz)}"/><circle cx="200" cy="120" r="${f1(300 + 200 * luz)}" fill="url(#jzGlowW)" opacity="${r3(0.5 * luz)}"/>`;
    // o arame e o toco retorcido, seco
    s += `<line x1="-400" y1="430" x2="2400" y2="420" stroke="#4A3A2A" stroke-width="6"/>`;
    const tronco = 'M 760 1200 C 740 1000 820 900 790 760 C 770 660 840 600 860 520 C 870 470 900 440 940 430 L 1700 420 L 1700 448 L 960 462 C 920 470 910 520 900 560 C 880 640 850 700 870 800 C 890 920 840 1020 880 1200 Z';
    s += `<path d="${tronco}" fill="#6A5038" ${stk(7)}/><path d="${tronco}" fill="url(#jzShBody)"/>`;
    s += `<path d="M 800 1100 C 790 1000 830 940 815 840 M 830 760 C 820 700 860 650 870 600 M 1000 440 L 1300 432 M 1400 436 L 1650 430 M 845 1160 C 830 1060 870 980 850 880 M 812 700 Q 820 660 840 640" stroke="#4A3626" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/><path d="M 790 760 C 770 660 840 600 860 520" fill="none" stroke="#C9A070" stroke-width="5" opacity="${r3(0.6 * luz)}" stroke-linecap="round"/>`;
    s += `<path d="M 1300 440 q 30 40 0 70 q -30 30 6 60 M 1560 430 q -26 44 6 70" stroke="#6A5038" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="880" cy="600" r="22" fill="#5A4430" ${stk(5)}/>`;
    // o broto: o caule cresce do nó e as folhas abrem
    if (cresce > 0) {
      const L = 190 * cresce, ex = 880 + Math.sin(cresce * 1.2) * L * 0.55, ey = 600 - L * 0.95;
      s += `<path d="M 880 600 Q ${f1(880 + L * 0.15)} ${f1(600 - L * 0.6)} ${f1(ex)} ${f1(ey)}" fill="none" ${stk(14)}/><path d="M 880 600 Q ${f1(880 + L * 0.15)} ${f1(600 - L * 0.6)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="#8ABA54" stroke-width="7" stroke-linecap="round"/>`;
      if (abre2 > 0) s += folhaUva(880 + L * 0.12, 600 - L * 0.45, 0.6 * abre2, -60);
      if (abre > 0) s += folhaUva(ex, ey, 0.95 * abre, 20 + Math.sin(t * 1.5) * 3);
      s += `<path d="M ${f1(ex)} ${f1(ey)} q 18 -20 6 -36 q -10 -10 -16 2" fill="none" stroke="#8ABA54" stroke-width="5" stroke-linecap="round" opacity="${r3(cresce)}"/>`;
    }
    // o raio de sol que chega até o broto, com poeira na luz
    s += `<path d="M ${f1(-200 + 500 * luz)} -400 L ${f1(300 + 500 * luz)} -400 L ${f1(1050)} 700 L ${f1(800)} 700 Z" fill="url(#jzBeam)" opacity="${r3(0.5 * luz)}"/>` + ciscos(t, 400, 0, 700, 700, 24, 3, '#FFF1CF');
    if (abre > 0) s += `<circle cx="960" cy="420" r="${f1(160 + 80 * abre)}" fill="url(#jzGlowW)" opacity="${r3(0.35 * abre)}"/>`;
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#FFB84A" opacity="${r3(0.14 * luz)}"/><rect x="-600" y="-500" width="3200" height="2200" fill="#1A0E1A" opacity="${r3(0.35 * (1 - luz))}"/>`;
    return out(cam(s, 900, 560, 1.0 + 0.1 * E.inOut(prog(t, a, b))), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 96. "...Deus viu." (e 0,9 s de silêncio)
  // A vinha inteira ao nascer do sol: o sol aparece atrás dos morros no "Deus viu", a luz toma tudo e a câmera
  // sobe devagar para o céu aberto.
  function scCeu(t) {
    const a = TF, b = at(97), tD = pw(96, 'God');
    const nasce = E.out(prog(t, tD - 0.7, tD + 0.6)), luz = E.inOut(prog(t, tD - 0.2, tD + 1.2));
    let s = vinhaW(t, { hora: 'aurora', seca: 0.7 });
    // o sol nasce atrás dos morros (a máscara tem a forma dos morros e do chão do vinhaW)
    const idm = 'b7m' + (UID++), SX = 1120;
    const mask = `<mask id="${idm}" maskUnits="userSpaceOnUse" x="-600" y="-500" width="3200" height="2200"><rect x="-600" y="-500" width="3200" height="2200" fill="#fff"/>${hills(470, 60, 0.0026, 11, '#000', 0, -500, 2420)}${hills(530, 40, 0.004, 13, '#000', t * 2, -500, 2420)}<rect x="-600" y="560" width="3200" height="1200" fill="#000"/><rect x="-600" y="-500" width="1160" height="1400" fill="#000"/></mask>`;
    const sy = lerp(600, 380, nasce);
    s += mask + `<g mask="url(#${idm})"><circle cx="${SX}" cy="${f1(sy)}" r="${f1(260 + 200 * luz)}" fill="url(#jzGlowW)" opacity="0.9"/><circle cx="${SX}" cy="${f1(sy)}" r="78" fill="#FFF3C8"/></g>`;
    // raios de luz que giram devagar
    let rs = '';
    for (let i = 0; i < 14; i++) { const an = (i / 14) * PI * 2 + t * 0.05, a2 = an + 0.05; rs += `<path d="M ${SX} ${f1(sy)} L ${f1(SX + Math.cos(an) * 2200)} ${f1(sy + Math.sin(an) * 2200)} L ${f1(SX + Math.cos(a2) * 2200)} ${f1(sy + Math.sin(a2) * 2200)} Z" fill="#FFF1CF"/>`; }
    s += `<g opacity="${r3(0.16 * luz)}">${rs}</g>`;
    s += `<rect x="-600" y="-500" width="3200" height="2200" fill="#FFD9A0" opacity="${r3(0.22 * luz)}"/>` + ciscos(t, 200, 100, 1600, 800, 30, 7, '#FFF4DA');
    s += passaros(t, 5, 120, 43, '#4A3A44');
    const sobe = E.inOut(prog(t, tD - 0.1, b + 0.2));
    return out(olhar(s, lerp(1000, 1080, sobe), lerp(560, 200, sobe), lerp(1.06, 1.0, sobe)), { vig: lerp(0.9, 0.5, luz) });
  }

  // ---------------------------------------------------------------- 97. "E a sentença de Acabe?"
  // Corte seco: um campo de batalha ao longe, na poeira: os dois exércitos, estandartes e carros.
  const ARAMEU = (i) => ({ ...SOLDADO(i), robe: ['#3E4A6B', '#4A3E5E', '#3A4A5A'][i % 3], sleeve: '#2E3A52', trim: '#A9B0C0' });
  const REI_ARA = { skin: '#B37B50', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 22, robe: '#2E3E6E', costume: 'rei', trim: '#C9C2B6', crown: true, gems: ['#2383E2', '#E4B750'], cloak: '#1E2A4E', shoe: '#22283A' };
  function campoBatalha(t, o = {}) {
    let s = ceu('tarde', t, { solX: 1300, solY: 260 }) + `<rect x="-600" y="-500" width="3200" height="2200" fill="#E8C9A0" opacity="0.35"/>`;
    s += hills(560, 70, 0.002, 81, '#C9A882', t * 2) + hills(640, 50, 0.003, 83, '#B8946E', t * 4);
    s += rect(-600, 680, 3200, 900, '#C9A47A') + `<rect x="-600" y="660" width="3200" height="80" fill="#E8C9A0" opacity="0.5" filter="url(#b7q16)"/>`;
    return DESF + s;
  }
  function exercito(t, x0, x1, y0, y1, c, sil, seed, o = {}) {
    let s = multidao(t, { x0, x1, y0, y1, fileiras: o.fileiras || 4, n: o.n || 18, s0: o.s0 || 0.16, s1: o.s1 || 0.26, c, seed, sil, silFileiras: o.fileiras || 4, olhar: o.olhar || 0, pula: o.pula || 0, bracos: (i, tt) => 0.92 + 0.08 * Math.sin(tt * 2 + i) });   // bracos do figP: 1 = baixos
    const r = rng(seed + 5);
    for (let i = 0; i < (o.lancas || 26); i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0) * 0.6, h = 90 + r() * 60; s += `<line x1="${f1(x)}" y1="${f1(y - 30)}" x2="${f1(x + 6)}" y2="${f1(y - 30 - h)}" stroke="${sil}" stroke-width="4"/>`; }
    return s;
  }
  function scBatalha(t) {
    const a = at(97), b = at(98);
    let s = campoBatalha(t);
    const SA = '#5A4A50', SB = '#4A4458';
    s += exercito(t, -350, 780, 700, 770, SOLDADO, SA, 3) + exercito(t, 1180, 2300, 700, 770, ARAMEU, SB, 7);
    [[-100, 0], [200, 1], [520, 2]].forEach(([x, k]) => { s += bandeira(x, 520, 70, t + k, '#8C6A4A'); });
    [[1300, 0], [1650, 1], [2000, 2]].forEach(([x, k]) => { s += bandeira(x, 520, 70, t + k, '#4A5A7A'); });
    // carros sírios pequenos, levantando poeira
    s += `<defs>${silF('b7sil', SB)}</defs><g filter="url(#b7sil)">${[0, 1, 2].map((i) => biga({ x: 1250 + i * 260 - (t - a) * 60, y: 800 + i * 10, s: 0.16, gallop: t * 14 + i, spin: t * 20, t, flip: true, rider: { c: ARAMEU(i) } })).join('')}</g>`;
    for (let i = 0; i < 10; i++) s += puff(-200 + i * 260 + Math.sin(i) * 60, 740 - ((t - a) * 30 + i * 13) % 60, 60 + i * 9, 0.35, t, i, '#E8CDA8');
    s += passaros(t, 3, 160, 51, '#3A2E2A');
    return out(cam(s, 960, 560, 1.0 + 0.04 * prog(t, a, b)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 98. "Ele entrou numa batalha disfarçado."
  // Acabe, vestido de soldado, no meio dos seus homens: olha para os lados, suando, e puxa o elmo para baixo.
  const TI = pw(98, 'And', -0.23);
  function scDisfarce(t) {
    const a = at(98), b = TI, tDi = pw(98, 'disguise');
    let s = `<g filter="url(#b7q3)">${campoBatalha(t)}${exercito(t, -500, 2400, 760, 830, SOLDADO, '#6A5A5A', 11, { n: 22, s0: 0.3, s1: 0.42, lancas: 40 })}</g>`;
    s += bandeira(200, 300, 110, t, '#8C6A4A') + bandeira(1700, 320, 110, t + 1, '#8C6A4A');
    const lanca = (x, y) => `<line x1="${f1(x)}" y1="${f1(y + 160)}" x2="${f1(x)}" y2="${f1(y - 360)}" ${stk(13)}/><line x1="${f1(x)}" y1="${f1(y + 160)}" x2="${f1(x)}" y2="${f1(y - 360)}" stroke="#8A6642" stroke-width="6"/><path d="M ${f1(x - 14)} ${f1(y - 350)} L ${f1(x)} ${f1(y - 410)} L ${f1(x + 14)} ${f1(y - 350)} Z" fill="#C9CCD2" ${stk(4)}/>`;
    [[560, 1000, 1.05, 1], [1370, 1000, 1.05, 2], [300, 960, 0.9, 0], [1640, 960, 0.9, 1]].forEach(([x, y, sc, k], j) => {
      s += fig({ x, y, s: sc, c: SOLDADO(k), t, bob: Math.sin(t * 2 + j) * 2, face: { look: [j % 2 ? -0.2 : 0.2, 0], brow: [[0.6, 0], [0.6, 0]], curve: -0.1, blink: piscar(t, j * 0.7) }, armR: { to: [100, -250], hand: 'fist', prop: lanca, propBack: true } }).tudo;
    });
    // Acabe: olha para um lado e para o outro; no "disfarçado" leva a mão ao elmo e encolhe
    const olhar = kf(t, [[a + 0.1, 0], [a + 0.25, -1, EZ.snap], [a + 0.75, -1], [a + 0.9, 1, EZ.snap], [tDi - 0.3, 1], [tDi - 0.15, 0, EZ.snap]]);
    const puxa = EZ.over(prog(t, tDi - 0.15, tDi + 0.15)), encolhe = E.inOut(prog(t, tDi - 0.1, tDi + 0.3));
    s += fig({ x: 960, y: 1030, s: 1.18, c: ACABE_SOLDADO, t, bob: Math.sin(t * 2.4) * 2, hy: 14 * encolhe, squash: 0.03 * encolhe, tilt: olhar * 4,
      face: { look: [olhar, lerp(0, -0.5, encolhe)], wide: 0.35, curve: -0.35, brow: [[-0.5, 0.5], [-0.5, 0.5]], sweat: true, blink: piscar(t, 1.4) * (1 - encolhe) },
      armL: { to: [-100, -250], hand: 'fist', prop: lanca, propBack: true }, armR: puxa > 0 ? { to: [lerp(110, 70, puxa), lerp(-150, -462, puxa)], hand: 'mitt', front: true, l1: 100, l2: 96 } : { to: [110, -150] } }).tudo;
    return out(cam(s, 960, 560, 1.06 + 0.05 * prog(t, a, b)), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 98. "E o inimigo tinha ordem de atacar só o rei."
  // O rei da Síria dá a ordem aos chefes dos carros (1 Kings 22:31): ergue o braço, aponta o campo e, no "só o rei",
  // levanta um dedo e toca a própria coroa (o que usa coroa). Os chefes assentem; os carros começam a andar.
  function scOrdem(t) {
    const a = TI, b = at(99), tOr = pw(98, 'orders'), tAt = pw(98, 'attack'), tSo = pw(98, 'only'), tRe = pw(98, 'king');
    let s = `<g filter="url(#b7q3)">${campoBatalha(t)}</g>`;
    // os carros atrás começam a andar no "atacar"
    const anda = E.in(prog(t, tAt, b + 0.5)) * 500;
    s += `<g filter="url(#b7q3)">${[0, 1, 2, 3].map((i) => biga({ x: 1100 + i * 330 + anda, y: 800 - i * 8, s: 0.42, gallop: t > tAt ? t * 14 + i : null, spin: t > tAt ? t * 20 : 0, t, rider: { c: ARAMEU(i), face: { look: [-0.8, 0] } } })).join('')}</g>`;
    if (t > tAt) for (let i = 0; i < 6; i++) s += puff(1100 + i * 220 + anda - 100, 790, 50 + (t - tAt) * 100, 0.5 * Math.min(1, (t - tAt) * 3), t, i, '#E8CDA8');
    // os chefes dos carros, à direita, ouvindo
    const assente = Math.sin(prog(t, tRe, tRe + 0.4) * PI) * 10;
    [[1250, 1000, 1.0, 0], [1510, 980, 0.92, 1], [1740, 960, 0.85, 2]].forEach(([x, y, sc, k], j) => {
      s += fig({ x, y, s: sc, c: ARAMEU(k), t, bob: Math.sin(t * 2 + j) * 2, hy: assente, face: { look: [-1, 0], brow: [[0.7, 0], [0.7, 0]], curve: -0.15, smirk: t > tRe ? 0.6 : 0, blink: piscar(t, j + 0.3) }, armL: { to: [-100, -150], hand: 'fist' }, armR: { to: [100, -150], hand: 'fist' } }).tudo;
    });
    // o rei da Síria
    const ergue = EZ.over(prog(t, tOr - 0.1, tOr + 0.15)), aponta = EZ.over(prog(t, tAt - 0.1, tAt + 0.15)), dedo = EZ.over(prog(t, tSo - 0.12, tSo + 0.1)), coroa = E.inOut(prog(t, tRe - 0.08, tRe + 0.18));
    let mao, hand = 'fist';
    if (coroa > 0) { mao = [lerp(120, 40, coroa), lerp(-420, -500, coroa)]; hand = 'point'; }
    else if (dedo > 0) { mao = [lerp(240, 120, dedo), lerp(-300, -420, dedo)]; hand = 'point'; }
    else if (aponta > 0) { mao = [lerp(150, 250, aponta), lerp(-470, -300, aponta)]; hand = 'point'; }
    else mao = [lerp(110, 150, ergue), lerp(-150, -470, ergue)];
    const [tx, ty] = tremor(t, tAt, 6, 0.3);
    s += fig({ x: 760, y: 1010, s: 1.15, c: REI_ARA, t, bob: Math.sin(t * 2) * 2, cloakWind: 0.3, hy: -6 * ergue + 4 * coroa, tilt: -4 * aponta * (1 - dedo) + 3 * dedo,
      face: { look: [dedo > 0.5 ? 0.15 : 1, coroa > 0.5 ? -0.5 : 0], lid: 0.2 + 0.25 * dedo, brow: [[1, 0], [1, 0]], smirk: dedo, curve: -0.3 + 0.5 * dedo, blink: piscar(t, 0.8), glint: Math.sin(prog(t, tRe, tRe + 0.4) * PI) },
      armL: { to: [-108, -150], hand: 'fist' }, armR: { to: mao, hand, front: true, l1: 104, l2: 100 } }).tudo;
    return out(cam(s, 980, 560, 1.04 + 0.05 * prog(t, a, b), tx, ty), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- 99. "O que aconteceu com ele tá no vídeo que aparece agora na tela."
  // Um arqueiro sírio puxa a corda sem mirar direito (1 Kings 22:34, "ao acaso"), atira e dá de ombros; a flecha voa
  // em câmera lenta sobre a batalha; corte para preto antes de acertar qualquer um.
  const TS = pw(99, 'video'), TL = pw(99, 'now', -0.28), TN = pw(99, 'screen', -0.02);
  function scArqueiro(t) {
    const a = at(99), b = TL, tP = a + 0.2;
    const ergue = E.inOut(prog(t, tP, tP + 0.4)), puxa = E.inOut(prog(t, tP + 0.35, tP + 0.85)), solta = t >= TS, ombros = Math.sin(prog(t, TS + 0.12, TS + 0.55) * PI);
    let s = `<g filter="url(#b7q7)">${campoBatalha(t)}${exercito(t, -500, 2400, 740, 820, ARAMEU, '#4A4458', 21, { n: 24, s0: 0.24, s1: 0.36 })}</g>`;
    const S = 1.35, X = 1060, Y = 470 + 398 * S, bob = Math.sin(t * 2) * 2;
    // a mão do arco vai para o alto à esquerda; a da corda puxa até o queixo (a flecha passa rente ao rosto)
    const mBow = [-200, -430], mDraw = [36, -334], d0 = [mBow[0] - mDraw[0], mBow[1] - mDraw[1]], dl = Math.hypot(d0[0], d0[1]), dir = [d0[0] / dl, d0[1] / dl], ang = Math.atan2(dir[1], dir[0]);
    const nock = [mBow[0] - dir[0] * 34, mBow[1] - dir[1] * 34];
    const bowH = [lerp(-140, mBow[0], ergue), lerp(-190, mBow[1], ergue)];
    const solt = solta ? E.out(prog(t, TS, TS + 0.14)) : 0;
    const drawH = solta ? [mDraw[0] + 60 * solt, mDraw[1] + 14 * solt] : puxa > 0 ? [lerp(nock[0], mDraw[0], puxa), lerp(nock[1], mDraw[1], puxa)] : [lerp(-60, nock[0], ergue), lerp(-200, nock[1], ergue)];
    const fA = fig({ x: X, y: Y, s: S, c: ARAMEU(0), t, noShadow: true, bob, hy: -14 * ombros, tilt: -2 + 5 * ombros,
      face: { look: solta ? [lerp(0.5, -0.9, prog(t, TS + 0.25, TS + 0.6)), -0.3] : [0.55, -0.35], lid: 0.45, curve: -0.05 + 0.15 * ombros, brow: [[0, 0.1 + 0.6 * ombros], [0, 0.1 + 0.6 * ombros]], blink: piscar(t, 1.6) },
      armL: { to: bowH, hand: 'fist', front: true, l1: 104, l2: 100 }, armR: { to: drawH, hand: 'fist', front: true, l1: 96, l2: 92 } });
    // o arco, a corda e a flecha (no quadro)
    const W2 = (p) => [X + p[0] * S, Y + (p[1] + bob) * S];
    const hb = W2(bowH), hd = W2(drawH);
    const ab = lerp(-PI / 2 - 0.3, ang, ergue), nx = -Math.sin(ab), ny = Math.cos(ab), L = 190 * S, curva = 80 * S;
    const p1 = [hb[0] + nx * L, hb[1] + ny * L], p2 = [hb[0] - nx * L, hb[1] - ny * L], ctl = [hb[0] + Math.cos(ab) * curva * 2, hb[1] + Math.sin(ab) * curva * 2];
    const arc = `M ${f1(p1[0])} ${f1(p1[1])} Q ${f1(ctl[0])} ${f1(ctl[1])} ${f1(p2[0])} ${f1(p2[1])}`;
    let arcoSvg = `<path d="${arc}" fill="none" ${stk(20)}/><path d="${arc}" fill="none" stroke="#8A5A33" stroke-width="10" stroke-linecap="round"/>`;
    const vib = solta ? Math.sin((t - TS) * 90) * 16 * Math.exp(-(t - TS) * 6) : 0;
    const meio = solta || puxa <= 0 ? [(p1[0] + p2[0]) / 2 - Math.cos(ab) * vib, (p1[1] + p2[1]) / 2 - Math.sin(ab) * vib] : hd;
    arcoSvg += `<path d="M ${f1(p1[0])} ${f1(p1[1])} L ${f1(meio[0])} ${f1(meio[1])} L ${f1(p2[0])} ${f1(p2[1])}" fill="none" stroke="#EDE6D8" stroke-width="4"/>`;
    const deg = ang * 180 / PI, AS = 2.2, comp = 166 * AS;
    if (!solta && puxa > 0) arcoSvg += arrow(hd[0] + dir[0] * comp, hd[1] + dir[1] * comp, deg, AS);
    if (solta) { const d = t - TS, v = 2800, fx = hd[0] + dir[0] * (comp + v * d), fy = hd[1] + dir[1] * (comp + v * d); arcoSvg += arrow(fx, fy, deg, AS) + `<line x1="${f1(fx - dir[0] * 560)}" y1="${f1(fy - dir[1] * 560)}" x2="${f1(fx - dir[0] * 380)}" y2="${f1(fy - dir[1] * 380)}" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`; }
    s += fA.tras + fA.corpo + fA.ombros + fA.cabeca + arcoSvg + fA.bracoL + fA.bracoR;
    const [tx, ty] = tremor(t, TS, 6, 0.25);
    return out(cam(s, 960, 540, 1.0 + 0.05 * prog(t, a, b), tx, ty), { vig: 1.0 });
  }
  // a flecha em câmera lenta: a câmera acompanha; o campo passa embaixo; ela começa a descer
  function scFlecha(t) {
    const a = TL, b = TN, p = prog(t, a, b), d = t - a;
    let s = ceu('tarde', t, { solX: 1600, solY: 380 }) + `<rect x="-600" y="-500" width="3200" height="2200" fill="#E8C9A0" opacity="0.3"/>`;
    for (let i = 0; i < 4; i++) s += cloud(((i * 620 + d * 900) % 2400) - 300, 200 + i * 90, 1.3 - i * 0.15, '#FFF4E4', '#EBCFB0');
    s += `<g transform="translate(${f1(-1400 + d * 700)} 0)">${hills(900, 60, 0.002, 91, '#C9A882', 0, -600, 3600)}${rect(-600, 930, 4400, 600, '#C9A47A')}${exercito(t, 200, 3200, 930, 990, SOLDADO, '#6A5A50', 61, { n: 40, s0: 0.12, s1: 0.18, lancas: 50 })}</g>`;
    s += riscos(t, { seed: 4, n: 10, y0: 300, y1: 800, sp: -2400, op: 0.35 });
    const ang = lerp(196, 166, E.inOut(p));
    s += arrow(900, 470 + 60 * p, ang, 3.2);
    return out(cam(s, 960, 540, 1.0 + 0.06 * p), { vig: 1.1 });
  }
  const scPreto = () => ({ svg: `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="#000"/>`, html: '' });

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[6], b: TA, f: scAnel, ref: '2 Kings 9:37', cut: true, dark: true },
    { a: TA, b: at(94), f: scRevela, ref: null, cut: true, dark: true },
    { a: at(94), b: at(95), f: scVinhaTempo, ref: null, cut: true, dark: true },
    { a: at(95), b: TD, f: scJeuLembra, ref: '2 Kings 9:26', cut: true, dark: true },
    { a: TD, b: at(96), f: scMemoria, ref: null, cut: true, dark: true },
    { a: at(96), b: TF, f: scBroto, ref: null, cut: true, dark: true },
    { a: TF, b: at(97), f: scCeu, ref: null, cut: true, dark: true },
    { a: at(97), b: at(98), f: scBatalha, ref: '1 Kings 22:30', cut: true, dark: true },
    { a: at(98), b: TI, f: scDisfarce, ref: null, cut: true, dark: true },
    { a: TI, b: at(99), f: scOrdem, ref: '1 Kings 22:31', cut: true, dark: true },
    { a: at(99), b: TL, f: scArqueiro, ref: '1 Kings 22:34', cut: true, dark: true },
    { a: TL, b: TN, f: scFlecha, ref: null, cut: true, dark: true },
    { a: TN, b: LIMITES[7], f: scPreto, ref: null, cut: true, dark: true },
  ];
  // efeitos no instante da animação: [t, nome, volume, duração (ambiente)]
  const som = [
    [LIMITES[6], 'vento_a', 0.35, 3.6], [pw(93, 'land', -0.2), 'whoosh2', 0.3],
    [TA, 'passaros', 0.35, 3.4], [TA, 'brisa', 0.3, 3.4],
    [at(94), 'vento_a', 0.45, 1.8], [at(94), 'folhas', 0.45],
    [at(95), 'brisa', 0.25, 3.0], [TD - 1.4, 'sugada', 0.35],
    [TD, 'whoosh2', 0.4], [pw(95, 'blood'), 'trovao', 0.3],
    [at(96), 'brisa', 0.3, 2.7], [pw(96, 'feels', -0.3), 'folhas', 0.2],
    [TF, 'passaros', 0.35, 3.2], [pw(96, 'God', -0.1), 'ceu_abre', 0.6],
    [at(97), 'trompa_a', 0.55], [at(97), 'clamor', 0.35, 1.6],
    [at(98), 'clamor', 0.25, 2.3], [pw(98, 'disguise', -0.15), 'pano', 0.3],
    [TI, 'clamor', 0.2, 3.0], [pw(98, 'attack'), 'biga', 0.5],
    [at(99) + 0.55, 'arco', 0.55], [TS, 'flecha', 0.6], [TL, 'whoosh2', 0.45],
  ];
  return { cenas, som };
})();


// ====================================================================== curto 1: frases 100 a 102 (só no curto)
// Depois do fim do longo (DURATION), a ponte para o vídeo completo e o app, aprovadas pelo Giovanni em 2026-11-29.
// O longo não chega aqui (o build.sh e o som.py param no DURATION); o curto pega estas cenas pelo corte.json.
// As cenas cabem na janela vertical do layout foco (x de 656 a 1264 da cena 16:9) e respeitam as zonas do app
// (coluna da direita e faixa de baixo do vertical).
const PRELOAD = ['episodios/jezabel-historia/miniatura-arte.jpg', 'assets/app-store-badge-en.svg', 'assets/google-play-badge-en.png'];
const BLOCO_CURTO = (() => {
  if (typeof CURTO_FIM === 'undefined') return { cenas: [], fim: null };
  const a100 = SEGS[100][0], a101 = SEGS[101][0], a102 = SEGS[102][0];
  // 100 "E por que só sobrou isso?": a cena da abertura (os homens diante do que sobrou), no mesmo ponto dela
  const ab = BLOCO_1.cenas.find((c) => c.a <= 3.0 && c.b > 3.0);
  const scSobrou = (t) => ab.f(3.0 + (t - a100) * 0.7);
  // 101 "Tá no vídeo completo, aqui no canal.": o vídeo completo como aparece no YouTube (a arte da miniatura)
  function scCompleto(t) {
    const lt = t - (a101 - 0.12), entra = E.out(prog(lt, 0, 0.45)), x0 = 690, w = 440, h = w * 9 / 16, y0 = 320 + (1 - entra) * 60;  // acima da legenda, que desde 30/11 fica embaixo (y > ~690 da cena)
    let s = `<rect x="-200" y="-200" width="2320" height="1480" fill="#0B1020"/>`;
    s += `<image href="${PRELOAD[0]}" x="-200" y="-100" width="2320" height="1305" preserveAspectRatio="xMidYMid slice" opacity="0.38" style="filter: blur(14px)"/>`;
    s += `<rect x="-200" y="-200" width="2320" height="1480" fill="#0B1020" opacity="0.35"/>`;
    s += `<g opacity="${r3(entra)}">`;
    s += `<rect x="${x0 - 6}" y="${f1(y0 - 6)}" width="${w + 12}" height="${f1(h + 12)}" rx="18" fill="#FFFFFF"/>`;
    s += `<clipPath id="jzCurtoT"><rect x="${x0}" y="${f1(y0)}" width="${w}" height="${f1(h)}" rx="13"/></clipPath>`;
    s += `<image href="${PRELOAD[0]}" x="${x0}" y="${f1(y0)}" width="${w}" height="${f1(h)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#jzCurtoT)"/>`;
    const px = x0 + w / 2, py = y0 + h / 2, pul = 1 + 0.06 * Math.sin(lt * 6);
    s += `<g transform="translate(${f1(px)} ${f1(py)}) scale(${r3(pul)})"><circle r="44" fill="#000" opacity="0.62"/><path d="M -14 -24 L 26 0 L -14 24 Z" fill="#FFFFFF"/></g>`;
    s += `<rect x="${x0 + w - 74}" y="${f1(y0 + h - 40)}" width="64" height="30" rx="6" fill="#000" opacity="0.85"/><text x="${x0 + w - 42}" y="${f1(y0 + h - 18)}" text-anchor="middle" font-family="Geist" font-weight="700" font-size="20" fill="#FFFFFF">8:02</text>`;
    s += `<text x="${x0 + 2}" y="${f1(y0 + h + 42)}" font-family="Geist" font-weight="800" font-size="28" fill="#FFFFFF">WHY NO ONE COULD</text><text x="${x0 + 2}" y="${f1(y0 + h + 76)}" font-family="Geist" font-weight="800" font-size="28" fill="#FFFFFF">BURY JEZEBEL</text>`;
    s += `</g>`;
    const tag = pop(lt, 0.25, 0.4);
    s += `<g transform="translate(${x0 + 4} ${f1(y0 - 34)}) scale(${r3(tag)})"><rect x="0" y="-34" width="318" height="46" rx="10" fill="#FFE600" stroke="#120E0C" stroke-width="5"/><text x="159" y="-1" text-anchor="middle" font-family="'Gasoek One'" font-size="26" fill="#120E0C">FULL VIDEO</text></g>`;
    return { svg: s, html: '' };
  }
  // 102 "E, se você quer estudar a Bíblia com um plano feito sob medida pra você, o Prega aí monta o seu.": a tela
  // final (cartaoPlano, no fim deste arquivo) já durante a chamada falada, com a legenda; depois da fala, a mesma tela
  // parada até o fim do vídeo (pedido do Giovanni em 2026-11-30).
  const a102c = a102 - 0.12;
  const scApp = (t) => cartaoPlano(t, a102c);
  return {
    cenas: [
      { a: a100 - 0.3, b: a101 - 0.12, f: scSobrou, ref: null, dark: ab.dark, cut: true },
      { a: a101 - 0.12, b: a102 - 0.12, f: scCompleto, ref: null, dark: true, cut: true },
      { a: a102 - 0.12, b: CURTO_FIM + 0.2, f: scApp, ref: null, dark: true, cut: true, semCta: true, end: true, plano: true },
    ],
    // depois da fala, o cartão final padrão (o app e as referências), até o fim do vídeo
    fim: { a: CURTO_FIM + 0.2, b: CURTO_FIM + 9, f: (t) => cartaoPlano(t, a102c), ref: null, end: true, cut: true },
  };
})();

// Tela final dos curtos (pedido do Giovanni em 2026-11-30): o logo do PregaAI uma vez só, "Faça seu plano sob
// medida", o selo oficial da Google Play inteiro (respiro de 1/4 da altura) e o endereço do iPhone; sem as
// referências e sem o cartão com o ícone, que repetia o logo. Tudo acima da legenda (y < ~1230 do vertical).
// janela: true desenha na janela da cena 16:9 que o layout foco mostra (x 656 a 1264, escala 0,5625), para a cena
// poder ter legenda; sem janela, é o cartão final (end: true), já em 1080 × 1920. titulo troca "Faça seu plano sob medida"
// (o curto 2 no TikTok usa o do plano de Elias, pedido do Giovanni em 2026-12-01).
function cartaoPlano(t, t0, o = {}) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), ip = E.out(prog(lt, 1.6, 2.0)), lg = E.out(prog(lt, 1.8, 2.2));
  const up = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:translateY(${f1((1 - p) * 20)}px)`;
  // cartão de 2027 (o mesmo do sete-frases-na-cruz-en-antigo), em pé: carimbo com o ano e os selos em inglês, App Store primeiro
  const st = clamp(prog(lt, 0.35, 0.6)), sc = lerp(1.8, 1, E.out(st)), tinta = '#C62A2A';
  const carimbo = `<svg viewBox="0 0 520 230" style="width:560px;height:248px;opacity:${f1(st * 0.92 * 100) / 100};transform:rotate(-6deg) scale(${f1(sc * 100) / 100})">
    <defs><filter id="tinta27"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.7 1.3"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>
    <g filter="url(#tinta27)" fill="none" stroke="${tinta}"><rect x="10" y="10" width="500" height="210" rx="22" stroke-width="10"/><rect x="28" y="28" width="464" height="174" rx="12" stroke-width="4"/>
      <text x="260" y="168" text-anchor="middle" font-family="Gasoek One" font-size="150" fill="${tinta}" stroke="none" letter-spacing="6">2027</text></g></svg>`;
  const corpo = `<div class="end" style="top:220px">
    ${carimbo}
    <div class="logo" style="margin-top:50px">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(fx)}px) rotate(${f1(wig)}deg)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="${up(hd)};margin-top:44px;text-align:center;font-size:66px">${o.titulo || 'Start 2027 with a Bible plan<br>made just for you'}</div>
    <div style="display:flex;gap:34px;margin-top:54px;justify-content:center;align-items:center;opacity:${f1(clamp(bd) * 100) / 100};transform:scale(${f1(bd * 100) / 100})">
      <img src="assets/app-store-badge-en.svg" style="height:126px;width:auto"><img src="assets/google-play-badge-en.png" style="height:189px;width:auto;margin:-31px">
    </div>
    <div class="end-web" style="${up(ip)};margin-top:40px">Search <b>PregaAI</b></div>
  </div>
  <div class="legal" style="opacity:${lg}">Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.</div>`;
  if (!o.janela) return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: corpo };
  return {
    svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="${C.paper}"/>`,
    html: `<div style="position:absolute;left:656.25px;top:0;width:1080px;height:1920px;transform:scale(0.5625);transform-origin:0 0">${corpo}</div>`,
  };
}


// ====================================================================== curto 2, cenas verticais (frases 103 a 126)
// "O que Elias pediu depois do fogo" (curto-2-roteiro.md), desenhado para a tela em pé, pedido do Giovanni em
// 2026-11-30 ("a animação parece que nunca está centralizada ... poderia gerar exclusivo para vertical?").
// Mesmos personagens, cenários e peças do longo (BLOCO_2.pecas e BLOCO_3.pecas), mas cada cena é composta para a
// janela vertical que o layout foco mostra: x de 656 a 1264 e y de 0 a 1080 da cena 16:9 (o corte.json fixa a
// janela no centro, z 1, sem empurrar). Dentro dela a câmera de cada cena (V) escolhe o ponto do mundo e o zoom.
// Na janela: o gancho do 1º quadro fica em y ~160 a 320, a legenda em y ~725 a 815; rosto e mão que importam ficam
// fora dessas faixas. Os tempos saem das palavras da narração nova (SEGS 103 a 126).
const BLOCO_V2 = (() => {
  if (typeof CURTO2_INI === 'undefined') return { cenas: [], som: [] };
  const P = 103, A = BLOCO_2.pecas, B = BLOCO_3.pecas;
  const { V, O, glow, clarao, carmelo, altarSenhor, altarBaal, MD, fileiraP, ajoelha, colunaFogo, fogueira, centelhas, fumaca, corvo, cajadoP, SIL, blur, mix } = A;
  const { tela, gradV, luzLado, brilho, borra, giraPt, local, estrela, sentado, giesta, paoBrasas, crepusculo, fundoNoite, areia, elDeitado, noiteDeserto, maoAnel, ELM, ELD, ELX, ELY, TARDE, DIA } = B;
  const esc3 = B.escuro;
  const sI = (k) => SEGS[P + k][0], sF = (k) => SEGS[P + k][1];
  const w = (k, pal, d = 0) => { const s = SEGS[P + k], ps = s[2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); const i = ps.findIndex((p) => p.replace(/[^\p{L}]/gu, '').toLowerCase() === pal); if (i < 0) console.error(`curto 2: "${pal}" não está na frase ${P + k}`); return (i >= 0 ? s[4][i] : s[0]) + d; };
  const ini = (k) => (k === 0 ? sI(0) - 1.4 : sI(k) - 0.12);
  const fimK = (k) => (P + k + 1 < SEGS.length ? SEGS[P + k + 1][0] - 0.12 : CURTO2_FIM + 0.2);
  const boca = (t, k) => falar(t, sI(k), sF(k));
  const FOGO1 = w(0, 'fell'), FOGO2 = w(9, 'fell');
  const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const cena = (k0, k1, f, ref = null) => ({ a: ini(k0), b: fimK(k1), f, ref, dark: true, cut: true });

  // ---------------------------------------------------------------- 0 e 1. o fogo cai; "o mais estranho não foi isso"
  // Elias de joelhos embaixo, o altar no meio, o céu se abre em cima e a coluna de fogo desce na vertical
  function vFogoGancho(t) {
    const a = ini(0), tP = w(0, 'asked') - 0.3, ergue = EZ.over(prog(t, tP, tP + 0.45)), bateu = t >= FOGO1, d = t - FOGO1;
    const tM = sI(1), apaga = E.inOut(prog(t, tM, tM + 1.6)), tD = w(1, 'after') - 0.2, baixa = E.inOut(prog(t, tD - 0.6, tD + 0.3));
    const ab = E.out(prog(t, tP, tP + 0.8)), desce = Math.pow(prog(t, tP + 0.3, FOGO1), 1.6);
    const AX = 960, AY = 690, AS = 0.62;
    let s = carmelo(t, { tarde: 1, sangue: 0.55 + 0.3 * apaga, sol: [-400, 800], hz: 640, mar: false, nuvens: false });
    s += `<rect x="-1000" y="-800" width="3920" height="2000" fill="#1E1028" opacity="${r3(0.55 * (1 - ab * 0.3) + 0.25 * apaga)}"/>`;
    s += glow(AX, -60, 200 + 600 * ab, 0.8 * ab * (1 - apaga * 0.7), 'jzGlowW') + raios(t, AX, -60, { c: '#FFE6B0', op: 0.35 * ab * (1 - apaga), r0: 160 + 160 * ab, n: 14 });
    s += altarSenhor(AX, AY, AS, t, { agua: 1, brasa: bateu ? 0.25 * clamp(d * 2) : 0, lenha: bateu ? clamp(d * 0.5) : 0, boi: bateu ? clamp(d * 0.6) : 0 });
    const yb = bateu ? AY - 190 * AS : lerp(-300, AY - 190 * AS, desce);
    s += colunaFogo(AX, -700, yb, bateu ? 210 : 150, t, (t > tP + 0.3 ? 1 : 0) * (1 - apaga));
    if (bateu) {
      const q = E.out(prog(t, FOGO1, FOGO1 + 0.6));
      s += `<ellipse cx="${AX}" cy="${AY + 6}" rx="${f1(60 + 700 * q)}" ry="${f1(10 + 60 * q)}" fill="none" stroke="#FFF2C8" stroke-width="${f1(20 * (1 - q) + 2)}" opacity="${r3(0.85 * (1 - q))}"/>`;
      s += fogueira(AX, AY - 190 * AS, 330 * (1 - 0.5 * apaga), 300 * clamp(d * 4) * (1 - 0.55 * apaga), t, 7, { n: 6 }) + centelhas(AX, AY - 100, t, 22, 5, 300, 600, 1 - apaga);
    }
    const el = ajoelha({ x: 960, s: 1.3, c: ELM, t, bob: Math.sin(t * 1.6) * 1.5, tilt: lerp(0, -3, ergue) + 6 * baixa, hy: -6 * ergue + 10 * baixa,
      face: { look: [0, lerp(lerp(0.2, -0.95, ergue), 0.9, baixa)], blink: ergue > 0.5 && baixa < 0.3 ? 1 : piscar(t, 2), brow: [[-0.2 * ergue - 0.5 * baixa, 0.4 * ergue + 0.5 * baixa], [-0.2 * ergue - 0.5 * baixa, 0.4 * ergue + 0.5 * baixa]], curve: -0.4 * baixa, lid: 0.45 * baixa },
      armL: { to: lerp2(lerp2([-90, -170], [-190, -560], ergue), [-80, -180], baixa), hand: ergue > 0.4 && baixa < 0.5 ? 'open' : 'mitt', l1: 104, l2: 100 },
      armR: { to: lerp2(lerp2([90, -170], [190, -560], ergue), [80, -180], baixa), hand: ergue > 0.4 && baixa < 0.5 ? 'open' : 'mitt', l1: 104, l2: 100 } }, 1350);
    s += el.tudo;
    const [sx, sy] = tremor(t, FOGO1, 26, 0.6);
    // a câmera: o quadro todo (céu, altar e Elias) e, no "mais estranho", desce até o rosto dele
    const M2 = tM + 1.7, wy = kf(t, [[a, 560], [FOGO1 + 0.6, 560], [tM + 0.4, 600, E.inOut], [M2, 1018, E.inOut], [fimK(1), 1030]]), z = kf(t, [[a, 1.0], [FOGO1, 1.0], [FOGO1 + 0.15, 1.04, E.out], [tM + 0.4, 1.06], [M2, 1.95, E.inOut], [fimK(1), 2.1]]);
    return O(V(s, 960, wy, z, [sx, sy]) + clarao(t, FOGO1, 0.3, 0.9), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 2. "batalha enorme ... fundo do poço": a noite no deserto
  function vPoco(t) {
    const a = ini(2), b = fimK(2), p = E.inOut(prog(t, a, b));
    let s = noiteDeserto(t, 1) + tela('#141428', 0.3);
    s += OP(1, stars(t, 70, 61, 900, 0.95).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${f1(+y - 560)}"`));
    s += giesta(1000, 905, 0.95, t, { cor: '#3A4436', galho: '#3A2E28' });
    s += sentado({ x: 930, y: 905, s: 0.85, c: ELM, t, hy: 22, tilt: 8, cloakWind: 0, face: { look: [0.1, 0.95], lid: 0.8, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.7, blink: 1 }, armL: { to: [-26, -236], front: true }, armR: { to: [26, -232], front: true } }).tudo;
    s += tela('#0E1030', 0.22);
    return O(V(s, 960, lerp(120, 760, p), lerp(1.0, 1.35, p)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 3. "Era Elias ... sozinho contra 450 profetas de Baal"
  // em pé: Elias sozinho no alto da pedra e, embaixo, o mar vermelho dos profetas de Baal
  function vSozinho(t) {
    const a = ini(3), tQ = w(3, 'four') - 0.3, desce = E.inOut(prog(t, tQ, tQ + 1.2));
    let s = carmelo(t, { sol: [1180, 120], hz: 420 });
    // a pedra onde ele está
    s += `<path d="M 760 470 C 780 420 1140 410 1170 470 L 1230 620 L 700 620 Z" fill="#B49A74" ${stk(7)}/><path d="M 800 500 Q 960 470 1120 505" fill="none" stroke="#9A8060" stroke-width="6"/>`;
    const el = fig({ x: 960, y: 480, s: 0.62, c: ELM, t, bob: Math.sin(t * 2) * 2, cloakWind: 0.2 + 0.05 * Math.sin(t * 3),
      face: { look: [0, 0.8], brow: [[0.5, 0], [0.5, 0]], blink: piscar(t, 0.8), curve: -0.1 }, armR: { to: [120, -210], hand: 'fist', prop: cajadoP(4), propBack: true }, armL: { to: [-104, -140] } });
    s += el.tudo;
    // os 450, em fileiras, do pé da pedra até a frente
    s += MD(t, { x0: 380, x1: 1540, y0: 660, y1: 1260, fileiras: 6, n: 14, s0: 0.32, s1: 0.92, c: BAALITA, seed: 19, olhar: 0, bracos: (i, tt) => 0.1 + 0.12 * Math.max(0, Math.sin(tt * 2 + i)), pula: 0 });
    s += ciscos(t * 4, 600, 200, 800, 800, 8, 3, '#FFF4DA');
    return O(V(s, 960, lerp(330, 760, desce), lerp(1.25, 1.0, desce)), { vig: 1 });
  }

  // ---------------------------------------------------------------- 4. "O deus que respondesse com fogo, esse era Deus."
  function vCombinado(t) {
    const a = ini(4), tF = w(4, 'fire') - 0.2, tD = w(4, 'he') - 0.05, pC = EZ.over(prog(t, tF, tF + 0.25)), acena = t > tD ? Math.sin(prog(t, tD, tD + 0.5) * PI * 2) * 6 : 0;
    let s = borra(carmelo(t, { sol: [1300, 130] }) + altarBaal(700, 860, 0.7, t) + altarSenhor(1250, 880, 0.55, t, { ruina: true }), 5);
    const el = fig({ x: 960, y: 1100, s: 1.55, c: ELM, t, bob: Math.sin(t * 2.2) * 2, tilt: -2 * pC, hy: acena * 0.8,
      face: { look: [0, lerp(0.15, -0.9, pC)], brow: [[0.5 + 0.3 * pC, 0.2 * pC], [0.5 + 0.3 * pC, 0.2 * pC]], blink: piscar(t, 1.4), curve: -0.05 },
      armL: { to: [-110, -150], hand: 'mitt', l1: 104, l2: 100 }, armR: { to: [lerp(116, 110, pC), lerp(-150, -560, pC) + acena], hand: pC > 0.3 ? 'point' : 'mitt', l1: 106, l2: 102 } });
    s += el.tudo;
    return O(V(s, 960, lerp(470, 420, pC), 1.0 + 0.04 * prog(t, a, fimK(4))), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 5. "Eles gritaram a manhã inteira e nada aconteceu."
  function vClamor(t) {
    const a = ini(5), b = fimK(5), u = prog(t, a, b), cansa = E.inOut(prog(t, a + 1.6, b));
    const sol = [lerp(760, 1180, u), lerp(170, 110, Math.sin(u * PI))];
    let s = carmelo(t, { tarde: 0.3 * u, sol, mar: false, hz: 520 });
    const pula = lerp(26, 8, cansa), br = lerp(1, 0.4, cansa);
    s += MD(t, { x0: 600, x1: 1320, y0: 620, y1: 700, fileiras: 2, n: 8, s0: 0.34, s1: 0.44, c: BAALITA, seed: 43, bracos: (i, tt) => br * (0.7 + 0.3 * Math.sin(tt * 7 + i)), pula, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 8 + i)) });
    s += altarBaal(960, 790, 0.78, t);
    s += MD(t, { x0: 560, x1: 1360, y0: 900, y1: 1120, fileiras: 2, n: 5, s0: 0.8, s1: 1.05, c: (i) => BAALITA(i + 7), seed: 47, bracos: (i, tt) => br * (0.75 + 0.25 * Math.sin(tt * 6 + i * 1.3)), pula: pula * 1.2, olhar: 0, boca: (i, tt) => br * Math.abs(Math.sin(tt * 9 + i)) });
    const [sx, sy] = [Math.sin(t * 23) * 4 * br, Math.abs(Math.sin(t * 12)) * 5 * br];
    return O(V(s, 960, 520, lerp(1.0, 1.06, u), [sx, sy]), { vig: 1 });
  }

  // ---------------------------------------------------------------- 6 e 7. a zombaria de Elias (1 Kings 18:27)
  function vZomba(t) {
    const a = ini(6), tG = w(7, 'shout') - 0.2, tV = w(7, 'journey') - 0.2, tD = w(7, 'sleeping') - 0.25;
    const mao = EZ.over(prog(t, tG, tG + 0.3)) * (1 - E.inOut(prog(t, tV - 0.3, tV))), dorme = E.inOut(prog(t, tD, tD + 0.35)), viaja = E.inOut(prog(t, tV - 0.2, tV + 0.3)) * (1 - dorme);
    const fala = t >= sI(7) ? boca(t, 7) : 0, ri = E.inOut(prog(t, a + 0.4, a + 1.2));
    let s = borra(carmelo(t, { tarde: 0.4, sol: [1250, 150], mar: false }) + MD(t, { x0: 560, x1: 1360, y0: 700, y1: 820, fileiras: 2, n: 8, s0: 0.5, s1: 0.7, c: BAALITA, seed: 51, bracos: (i, tt) => 0.8 + 0.2 * Math.sin(tt * 7 + i), pula: 14, olhar: 0 }), 6);
    const armR = dorme > 0.01 ? { to: lerp2([100, -200], [36, -400], dorme), hand: 'open', front: true } : viaja > 0.01 ? { to: lerp2([110, -160], [230, -330], viaja), hand: 'point' } : { to: lerp2([110, -160], [70, -380], mao), hand: mao > 0.3 ? 'open' : 'mitt', front: mao > 0.3 };
    const el = fig({ x: 960, y: 1180, s: 1.9, c: ELM, t, bob: Math.sin(t * 2) * 2, tilt: lerp(0, -5, ri) + 9 * dorme, hy: fala * 6,
      face: { look: [lerp(0, -0.5, ri), 0.1], smirk: 0.9 * ri, curve: 0.25 * ri, lid: lerp(0.1, 0.35, ri), brow: [[lerp(0.2, 0.7, ri), 0.1], [lerp(0.2, -0.3, ri), 0.5 * ri]], open: fala, mw: 22, blink: fala > 0.05 ? 0 : piscar(t, 1.1) },
      armL: { to: [-104, -140] }, armR });
    s += el.tras + el.corpo + el.bracoL + el.ombros + el.cabeca + el.bracoR;
    return O(V(s, 960, 470, 1.0 + 0.04 * prog(t, a, fimK(7))), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 8. "Eles gritaram até a tarde e nada."
  function vNada(t) {
    const a = ini(8), b = fimK(8), u = prog(t, a, b);
    let s = carmelo(t, { tarde: 1, sol: [1180, lerp(300, 380, u)], mar: false, nuvens: false, hz: 540 });
    s += altarBaal(960, 760, 1.0, t);
    const p1 = ajoelha({ x: 800, s: 0.95, c: BAALITA(2), t, tilt: -8, hy: 18, face: { lid: 0.65, curve: -0.5, mouth: 'o', open: 0.4 + 0.2 * Math.sin(t * 6), sweat: true, look: [0.3, 0.6], brow: [[-0.6, 0.3], [-0.6, 0.3]] }, armL: { to: [-118, -60] }, armR: { to: [118, -60] } }, 1060);
    const p2 = ajoelha({ x: 1130, s: 0.85, c: BAALITA(5), t, tilt: 10, hy: 22, face: { blink: 1, curve: -0.4, sweat: true }, armL: { to: [-40, -330], hand: 'open', front: true }, armR: { to: [110, -80] } }, 1050);
    s += p1.tudo + p2.tudo;
    const cx = lerp(600, 1400, u);
    s += corvo(cx, 230 - Math.sin(u * PI) * 60, 0.8, t * 13) + corvo(cx - 150, 280 - Math.sin(u * PI) * 40, 0.6, t * 12 + 1);
    return O(V(s, 960, 520, lerp(1.0, 1.05, u)), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 9. "Então chegou a vez de Elias. Ele orou, e o fogo caiu ... até a água da valeta."
  function vFogo(t) {
    const a = ini(9), tO = w(9, 'prayed') - 0.35, ergue = EZ.over(prog(t, tO, tO + 0.4)), bateu = t >= FOGO2, d = t - FOGO2;
    const tS = w(9, 'sacrifice'), tL = w(9, 'wood'), tPe = w(9, 'stones'), tA = w(9, 'water');
    const ab = E.out(prog(t, tO + 0.2, tO + 0.9)), desce = Math.pow(prog(t, tO + 0.5, FOGO2), 1.6);
    const AX = 960, AY = 760, AS = 0.75;
    let s = carmelo(t, { tarde: 1, sangue: 0.55, sol: [-400, 800], hz: 640, mar: false, nuvens: false });
    s += `<rect x="-1000" y="-800" width="3920" height="2000" fill="#1E1028" opacity="${r3(0.6 * (1 - ab * 0.25))}"/>`;
    s += glow(AX, -60, 220 + 700 * ab, 0.85 * ab, 'jzGlowW') + raios(t, AX, -60, { c: '#FFE6B0', op: 0.4 * ab, r0: 160 + 200 * ab, n: 16 });
    const boi = bateu ? clamp(0.3 + 0.7 * prog(t, tS - 0.2, tS + 0.8)) : 0, len = bateu ? clamp(0.25 + 0.75 * prog(t, tL - 0.3, tL + 0.5)) : 0;
    const ped = bateu ? E.inOut(prog(t, tPe - 0.3, tPe + 0.6)) : 0, agua = bateu ? 1 - E.inOut(prog(t, tA - 0.3, tA + 0.7)) : 1;
    s += altarSenhor(AX, AY, AS, t, { agua, brasa: bateu ? 0.2 + 0.6 * ped : 0, lenha: len, boi });
    const yb = bateu ? AY - 190 * AS : lerp(-300, AY - 190 * AS, desce);
    s += colunaFogo(AX, -700, yb, bateu ? 250 : 170, t, (t > tO + 0.5 ? 1 : 0) * (1 - prog(t, FOGO2 + 1.2, FOGO2 + 3)));
    if (bateu) {
      const q = E.out(prog(t, FOGO2, FOGO2 + 0.7));
      s += `<ellipse cx="${AX}" cy="${AY + 8}" rx="${f1(60 + 900 * q)}" ry="${f1(10 + 70 * q)}" fill="none" stroke="#FFF2C8" stroke-width="${f1(22 * (1 - q) + 2)}" opacity="${r3(0.85 * (1 - q))}"/>`;
      s += fogueira(AX, AY - 190 * AS, 420 + 120 * ped, (300 + 160 * ped) * clamp(d * 4), t, 11, { n: 8, halo: 1.3 }) + fumaca(AX, AY - 500, t, 8, 3, 360, 0.3) + centelhas(AX, AY - 160, t, 34, 9, 420, 800);
      // a água da valeta ferve e some em vapor
      if (tA - 0.4 < t) s += fumaca(AX, AY + 10, t, 6, 21, 460, 0.45 * (1 - agua), '#EDE6E0');
    }
    const el = ajoelha({ x: 960, s: 1.25, c: ELM, t, bob: Math.sin(t * 1.6) * 1.5, tilt: lerp(0, -3, ergue), hy: -6 * ergue,
      face: { look: [0, lerp(0.2, -0.95, ergue)], blink: ergue > 0.5 ? 1 : piscar(t, 2), brow: [[-0.2 * ergue, 0.4 * ergue], [-0.2 * ergue, 0.4 * ergue]], curve: 0 },
      armL: { to: lerp2([-90, -170], [-190, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 }, armR: { to: lerp2([90, -170], [190, -560], ergue), hand: ergue > 0.4 ? 'open' : 'mitt', l1: 104, l2: 100 } }, 1380);
    s += bateu ? SIL(el.tudo) : el.tudo;
    const [sx, sy] = tremor(t, FOGO2, 30, 0.7);
    // câmera: Elias orando (embaixo) -> o céu se abrindo -> o altar engolido pelo fogo, cada vez mais perto
    const wy = kf(t, [[a, 640], [tO + 0.3, 640], [FOGO2 - 0.2, 420, E.inOut], [FOGO2 + 0.6, 560, E.out], [tPe, 640, E.inOut], [fimK(9), 700, E.inOut]]);
    const z = kf(t, [[a, 1.15], [tO + 0.3, 1.15], [FOGO2 - 0.2, 1.0, E.inOut], [FOGO2 + 0.15, 1.05, E.out], [tS, 1.15, E.inOut], [tPe, 1.45, E.inOut], [fimK(9), 1.7, E.inOut]]);
    return O(V(s, 960, wy, z, [sx, sy]) + clarao(t, FOGO2, 0.3, 0.95), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 10. "Porém, depois chegou um recado da rainha Jezabel:"
  function vRainha(t) {
    const a = ini(10), b = fimK(10), tJ = w(10, 'jezebel') - 0.3, vira = E.inOut(prog(t, tJ, tJ + 0.4));
    let s = salaoW(t, { noite: true });
    const jz = fig({ x: 960, y: 1010, s: 1.2, c: JEZ, crown: true, t, bob: Math.sin(t * 2) * 2, tilt: -2 + 3 * vira,
      face: { liner: [1, 1], look: [lerp(0.8, 0, vira), lerp(0.2, 0.05, vira)], lid: 0.45, smirk: lerp(0.3, 0.9, vira), curve: lerp(0, 0.35, vira), brow: [[0.5, 0], [-0.2, 0.4]], blink: piscar(t, 1.7), glint: 0.4 },
      armL: { to: [-60, -190], front: true }, armR: { to: [lerp(150, 230, vira), lerp(-170, -330, vira)], hand: 'fist', l1: 106, l2: 102, prop: (x, y) => pergaminho(x, y - 30, 0.32, { aberto: 0, rot: 80 }) } });
    s += jz.tudo + luzLado(400, 1500, '#08030A', 0.45, '#FF6A3A', 0.15);
    return O(V(s, 960, lerp(560, 470, E.inOut(prog(t, a, b))), lerp(1.0, 1.2, E.inOut(prog(t, a, b)))), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 11. o recado, na boca dela (1 Kings 19:2)
  function vRecado(t) {
    const k = 11, a = ini(k), b = fimK(k), fala = boca(t, k), tC = w(k, 'deal') - 0.16, tR = w(k, 'severely'), tD = w(k, 'killed');
    const sobe = EZ.over(prog(t, tC, tC + 0.28)), aperta = prog(t, tR - 0.1, tR + 0.5), sh = Math.sin(aperta * PI * 5) * 10 * (1 - aperta), fimS = E.inOut(prog(t, tD, b));
    const jz = fig({ x: 960, y: 1240, s: 2.0, c: JEZ, crown: true, noShadow: true, t, hy: fala * 7, tilt: Math.sin(t * 1.7) * 1.5 - 3 * sobe + 4 * fimS, bob: Math.sin(t * 2.1) * 2.5,
      face: { liner: [1, 1], lid: lerp(0.32, 0.52, fimS), smirk: lerp(0.35, 1, fimS), curve: lerp(-0.05, 0.5, fimS), open: fala, mw: 28, look: [0.05, 0.05], brow: [[lerp(0.5, 0.85, sobe), 0.05], [lerp(0.4, -0.3, fimS), lerp(0.2, 0.7, fimS)]], blink: fala > 0.05 ? 0 : piscar(t, 1.4), glint: 0.3 + 0.3 * Math.sin(t * 2.3) },
      armL: { to: [-104, -140] }, armR: { to: [lerp(112, 170, sobe) + sh, lerp(-120, -378, sobe) + sh * 0.6], hand: sobe > 0.3 ? 'fist' : 'mitt', l1: 100, l2: 96 } });
    let s = fundoNoite(t, 1.5, 420, lamparina(700, 1040, 2.2, t));
    s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR + luzLado(600, 1400, '#FF3A1E', 0.3, '#08030A', 0.55);
    return O(V(s, 960, 460, kf(t, [[a, 1.0], [tC, 1.04], [tC + 0.3, 1.1, E.out], [b, 1.16]])), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 12. "Traduzindo: amanhã, a esta hora, você morre."
  function vLe(t) {
    const k = 12, a = ini(k), b = fimK(k), tA = w(k, 'tomorrow'), tM = w(k, 'dead') - 0.1, susto = EZ.over(prog(t, tA - 0.06, tA + 0.18)), gela = EZ.over(prog(t, tM, tM + 0.2));
    const lx = Math.sin((t - a) * 7.5) * 0.35 * (1 - susto);
    const el = fig({ x: 960, y: 1230, s: 2.0, c: ELM, noShadow: true, t, hy: 6 - susto * 16, bob: Math.sin(t * 2) * 2, cloakWind: 0.1,
      face: { look: [lx, lerp(0.8, 0.3, susto)], wide: susto * 0.8 + 0.2 * gela, brow: [[lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)], [lerp(0.25, -0.6, susto), lerp(0, 0.95, susto)]], mouth: susto > 0.5 ? 'o' : null, curve: -0.2, sweat: gela > 0.3, blink: piscar(t, 2.2) * (1 - susto) },
      armL: { to: [-86, -208], front: true, hand: 'mitt' }, armR: { to: [86, -208], front: true, hand: 'mitt' } });
    let s = borra(`<g transform="translate(960 540) scale(1.4) translate(-960 -540)">${crepusculo(t, { solX: 1150, solY: 620, jx: 760 })}</g>`);
    s += el.tras + el.corpo + el.ombros + el.cabeca;
    const treme = susto * Math.sin(t * 50) * 3;
    s += pergaminho(960 + treme, 1230 - 208 * 2.0, 0.9, { aberto: 1, h: 230, rot: -2 + treme * 0.3 }) + el.bracoL + el.bracoR;
    s += luzLado(400, 1500, '#FF7A3A', 0.0, '#14060C', 0.45);
    return O(V(s, 960, 470, kf(t, [[a, 1.0], [tA - 0.06, 1.03], [tA + 0.12, 1.08, E.out], [b, 1.12]])), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 13. "E o homem que desafiou 450 ... teve medo. E fugiu."
  function vMedo(t) {
    const k = 13, a = ini(k), b = fimK(k), tT = w(k, 'was') - 0.15, tF = w(k, 'ran') - 0.35;
    if (t < tT) {
      // a lembrança do Carmelo, em sépia: ele de braços erguidos diante do fogo
      const u = prog(t, a, tT);
      let s = carmelo(t, { tarde: 1, sol: [-400, 800], mar: false, nuvens: false, hz: 620 }) + fogueira(960, 640, 380, 360, t, 7, { n: 6 }) + altarSenhor(960, 760, 0.62, t, { brasa: 0.6, lenha: 1, boi: 1, agua: 0 });
      s += fig({ x: 960, y: 1130, s: 1.3, c: ELM, t, face: { look: [0, -0.9], blink: 1 }, armL: { to: [-200, -560], hand: 'open' }, armR: { to: [200, -560], hand: 'open' } }).tudo;
      s = `<g filter="url(#jzSepia)">${s}</g>` + tela('#2A2016', 0.25);
      return O(V(s, 960, 560, lerp(1.0, 1.08, u)), { vig: 1.3 });
    }
    if (t < tF) {
      const t0 = tT, tr = Math.sin(t * 46) * 3, tras = kf(t, [[t0, 0.2], [t0 + 0.1, -0.95, EZ.snap], [t0 + 0.5, -0.95], [t0 + 0.6, 0.9, EZ.snap]]);
      const el = fig({ x: 960 + tr, y: 1260, s: 2.1, c: ELM, noShadow: true, t, hy: -6, hx: tr * 0.5, bob: Math.sin(t * 11) * 2, tilt: tras * -4, cloakWind: 0,
        face: { look: [tras, 0.1], wide: 0.95, brow: [[-0.85, 0.9], [-0.85, 0.9]], mouth: 'o', open: 0.1, mw: 18, sweat: true },
        armL: { to: [-78, -330], hand: 'open', front: true }, armR: { to: [78, -334], hand: 'open', front: true } });
      let s = borra(`<g transform="translate(960 540) scale(1.5) translate(-960 -540)">${crepusculo(t, { solX: 1150, solY: 700, jx: 760 })}</g>`) + tela('#14081A', 0.35) + el.tudo;
      s += esc3(960, 500, 900, '#3A0610', 0.5, 0.4);
      return O(V(s, 960, 470, kf(t, [[t0, 1.1], [t0 + 0.12, 1.18, E.out], [tF, 1.22]])), { vig: 1.4 });
    }
    // a fuga, de noite: corre olhando para trás
    const u = t - tF, ph = t * 15.5, sw = Math.sin(ph);
    let s = ceu('noite', t, { luaX: 1150, luaY: 150, seed: 11, yMax: 560 });
    s += hills(610, 70, 0.0026, 91, '#2E2A40', u * 120, -600, 2520) + hills(700, 60, 0.0036, 93, '#262236', u * 340, -600, 2520);
    s += rect(-600, 800, 3120, 900, '#2A2430') + `<line x1="-600" y1="800" x2="2520" y2="800" stroke="#14101A" stroke-width="5"/>`;
    const tras = kf(t, [[tF, 0.85], [tF + 0.5, 0.85], [tF + 0.62, -1, EZ.snap], [tF + 1.1, -1], [tF + 1.22, 0.85, EZ.snap]]);
    s += rastro(900, 890, t, { n: 7, len: 380, s: 0.6, rate: 2.4, c: '#4A4250' });
    s += fig({ x: 960, y: 900 - 56, s: 1.0, c: ELM, t, walk: ph, legs: ph, lean: 11, cloakWind: 0.5 + 0.08 * Math.sin(t * 9), tilt: tras < 0 ? -8 : 4,
      face: { look: [tras, 0], wide: 0.6, brow: [[-0.7, 0.7], [-0.7, 0.7]], open: 0.25 + 0.15 * Math.abs(sw), mw: 20, sweat: true },
      armL: { to: [-96 + 30 * sw, -210 - 44 * sw], hand: 'fist' }, armR: { to: [96 + 30 * sw, -210 + 44 * sw], hand: 'fist' } }).tudo;
    s += riscos(t, { seed: 4, n: 8, y0: 300, y1: 900, sp: 1600, c: '#9FB3E6', op: 0.25 }) + esc3(960, 600, 1300, '#06060F', 0.45, 0.35);
    return O(V(s, 960, 560, 1.12, [0, Math.sin(ph * 2) * 4]), { vig: 1.35 });
  }

  // ---------------------------------------------------------------- 14. "Andou um dia inteiro deserto adentro, sentou debaixo de uma árvore e pediu:"
  function vDeserto(t) {
    const k = 14, a = ini(k), b = fimK(k), tS = w(k, 'sat') - 0.35, tP = w(k, 'prayed') - 0.1;
    const D = tS - a, u = clamp(t - a, 0, D), p = clamp(u / D), off = 520 * (u - 0.32 * u * u / Math.max(D, 0.1));
    let s = B.ceuDia ? B.ceuDia(p * 0.9 + 0.05) : '';
    const sx = lerp(760, 1180, p), sy = lerp(260, 200, Math.sin(p * PI));
    s += brilho(sx, sy, 260, 0.55, 'jzGlowW') + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="56" fill="#FFF6D6"/>`;
    if (t < tS) {
      s += areia(t, off);
      for (let i = 0; i < 4; i++) { const y = 640 + i * 26, ph = t * 3 + i; s += `<path d="M -600 ${y} ${Array.from({ length: 28 }, (_, q) => `Q ${-600 + q * 120 + 30} ${f1(y + Math.sin(ph + q) * 6)} ${-600 + q * 120 + 60} ${y}`).join(' ')}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.18"/>`; }
      const cans = p;
      s += fig({ x: 960, y: 940, s: 0.95, c: ELM, t, walk: off / 34, lean: 3 + 5 * cans, hy: 10 * cans, tilt: 5 * cans, cloakWind: 0.15,
        face: { look: [0.6, 0.2 + 0.6 * cans], lid: 0.2 + 0.45 * cans, brow: [[-0.4, 0.4], [-0.4, 0.4]], curve: -0.3 - 0.3 * cans, sweat: cans > 0.4, blink: piscar(t, 1.2) } }).tudo;
      return O(V(s, 960, 560, 1.05 + 0.05 * p), { vig: 1.1 });
    }
    // a giesta: ele chega, senta e abaixa a cabeça
    const senta = E.inOut(prog(t, tS, tS + 0.4)), baixa = E.inOut(prog(t, tP - 0.1, tP + 0.5));
    s = gradV([[0, TARDE[0]], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1180, 560, 300, 0.6, 'jzGlowW') + `<circle cx="1180" cy="560" r="56" fill="#FFE8B8"/>`;
    s += areia(t, 800, { seed: 43 }) + giesta(1010, 900, 1.0, t);
    s += sentado({ x: 930, y: 935, k: Math.max(0.02, senta), s: 0.95, c: ELM, t, hy: 10 + 18 * baixa, tilt: 6 - 2 * baixa, cloakWind: 0.05,
      face: { look: [0.2, 0.7 + 0.25 * baixa], lid: 0.55 + 0.3 * baixa, brow: [[-0.6, 0.5], [-0.6, 0.5]], curve: -0.7, sweat: true, blink: baixa > 0.7 ? 1 : piscar(t, 0.7) },
      armL: { to: [-26, -236], front: true }, armR: { to: [26, -232], front: true } }).tudo;
    return O(V(s, 960, lerp(600, 640, senta), lerp(1.1, 1.3, E.inOut(prog(t, tS, b)))), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 15. "Já tive o bastante, Senhor. Tira a minha vida."
  function vBastante(t) {
    const k = 15, a = ini(k), b = fimK(k), fala = boca(t, k), tS = w(k, 'lord'), abre = E.out(prog(t, tS - 0.25, tS + 0.2)), tV = w(k, 'life'), fecha = E.inOut(prog(t, tV, tV + 0.6));
    let s = gradV([[0, '#D9844E'], [0.55, TARDE[1]], [1, TARDE[2]]], -400, 900) + brilho(1200, 480, 420, 0.6, 'jzGlowW') + `<circle cx="1200" cy="480" r="60" fill="#FFE8B8"/>`;
    s += borra(`<g transform="translate(960 700) scale(1.35) translate(-960 -700)">${areia(t, 800, { seed: 43 })}</g>`, 3);
    s += giesta(1080, 1080, 1.5, t);
    s += sentado({ x: 960, y: 1080, s: 1.45, c: ELM, t, hy: -8 + fala * 5 + 10 * fecha, tilt: -6 + Math.sin(t * 1.4) * 1.5 + 8 * fecha, cloakWind: 0,
      face: { look: [0.1, lerp(-0.9, 0.8, fecha)], lid: lerp(0.42, 0.75, fecha), brow: [[-0.75, 0.65], [-0.75, 0.65]], curve: -0.45, open: fala, mw: 22, blink: fala > 0.05 ? 0 : piscar(t, 0.4) },
      armL: { to: [-14, -232], front: true }, armR: { to: [lerp(lerp(14, 150, abre), 20, fecha), lerp(lerp(-228, -330, abre), -232, fecha)], hand: abre > 0.3 && fecha < 0.5 ? 'open' : 'mitt', front: true } }).tudo;
    s += luzLado(400, 1500, '#3A1A10', 0.32, '#FFB060', 0.22);
    return O(V(s, 960, 640, 1.0 + 0.06 * prog(t, a, b)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 16. "Esse foi o pedido. Mas o que quase ninguém repara é a resposta."
  function vNoite(t) {
    const k = 16, a = ini(k), b = fimK(k), kk = E.inOut(prog(t, a, a + 2.4)), sobe = E.inOut(prog(t, w(k, 'but') - 0.2, b));
    let s = noiteDeserto(t, kk) + tela('#141428', 0.35 * kk);
    s += giesta(1120, 900, 1.0, t, { cor: mix('#7E8A5A', '#3A4436', kk), galho: mix('#6B5238', '#3A2E28', kk) });
    s += elDeitado(t, { face: { blink: kf(t, [[a, 0.6], [a + 0.8, 1]]) } }).tudo + tela('#0E1030', 0.3 * kk);
    s += OP(kk, stars(t, 70, 77, 400, 0.9).replace(/cy="([\d.]+)"/g, (m, y) => `cy="${f1(+y - 520)}"`));
    return O(V(s, 1040, lerp(720, 140, sobe), lerp(1.3, 1.0, sobe)), { vig: 1.2 });
  }

  // ---------------------------------------------------------------- 17 a 19. o anjo, o pão e o jarro, "Levante-se e coma"
  const [HX] = giraPt(ELD, -90, ELX, ELY, 0, -398);
  function anjoCena(t, o) {
    // o anjo ajoelhado atrás de Elias (deitado debaixo da giesta), a luz é a da cena; o pão e o jarro junto à cabeça dele
    const rot = lerp(-90, -76, o.ergue || 0), AX = ELX - 20, AY = 870, AS = 0.86, lean = -6 - 6 * (o.toca || 0);
    const [ox, oy] = giraPt(ELD, rot, ELX, ELY, 84, -292, 0.62, 1.08);
    const toque = local(AX, AY, AS, lean, ox + 6, oy - 8), alvo = local(AX, AY, AS, lean, HX - 260, 640);
    const toca = o.toca || 0, aponta = o.aponta || 0;
    const mR = [lerp(108, toque[0], toca), lerp(-128, toque[1], toca)];
    const dir = Math.atan2(alvo[1] - -292, alvo[0] - -84), mL = [lerp(-100, -84 + Math.cos(dir) * 170, aponta), lerp(-150, -292 + Math.sin(dir) * 170, aponta)];
    let s = noiteDeserto(t, 1) + giesta(1120, 900, 1.0, t, { cor: '#4A5640', galho: '#4A3A2E' });
    s += paoBrasas(HX - 120, 912, 0.62, t) + jarroSvg(HX - 222, 914, 0.64);
    if (o.anjo !== false) {
      const an = fig({ x: AX, y: AY, s: AS, c: ANJO, t, lean, hy: 6 + (o.fala || 0) * 4, bob: Math.sin(t * 1.6) * 2, noShadow: true,
        face: { look: [lerp(-0.6, -0.9, aponta), 0.75], curve: 0.25, brow: [[-0.35, 0.35], [-0.35, 0.35]], open: o.fala || 0, mw: 20, blink: (o.fala || 0) > 0.05 ? 0 : piscar(t, 2.6) },
        armL: { to: mL, hand: aponta > 0.3 ? 'point' : 'mitt', front: aponta > 0.2 }, armR: { to: mR, hand: 'open', front: true, l1: 96, l2: 92 } });
      s += brilho(AX, AY - 300, 520 * (o.luz ?? 1), 0.55 * (o.luz ?? 1), 'jzGlowW') + brilho(AX, AY - 330, 240, 0.35 * (o.luz ?? 1));
      s += OP(o.luz ?? 1, an.tras + an.corpo + (aponta > 0.2 ? '' : an.bracoL) + an.ombros + an.cabeca);
      s += elDeitado(t, { rot, face: o.rosto || {} }).tudo + OP(o.luz ?? 1, an.bracoR + (aponta > 0.2 ? an.bracoL : ''));
    } else s += elDeitado(t, { rot, face: o.rosto || {} }).tudo;
    return s + esc3(AX, 640, 1000, '#080A20', 0.5, 0.25);
  }
  function vAnjo(t) {
    const k = 17, a = ini(k), b = fimK(k), tD = w(k, 'slept') - 0.2, tA = w(k, 'woke') - 0.3;
    const luz = E.inOut(prog(t, tD + 0.2, tA)), toca = EZ.over(prog(t, tA, tA + 0.3)), acorda = E.out(prog(t, tA + 0.38, tA + 0.65));
    const s = anjoCena(t, { luz, toca, rosto: { blink: 1 - acorda, wide: acorda * 0.5, look: [0.85, -0.2], brow: [[-0.4, 0.6 * acorda], [-0.4, 0.6 * acorda]], mouth: acorda > 0.3 ? 'o' : null } });
    return O(V(s, 940, lerp(640, 620, luz), lerp(1.1, 1.25, E.inOut(prog(t, a, b)))), { vig: 1.25 });
  }
  function vPao(t) {
    const k = 18, a = ini(k), b = fimK(k), olha = E.inOut(prog(t, a, a + 0.6));
    const s = anjoCena(t, { toca: 1 - olha, aponta: olha, rosto: { blink: 0, look: [lerp(0.85, 0.15, olha), lerp(-0.2, -0.95, olha)], brow: [[-0.4, 0.6], [-0.4, 0.6]] } });
    return O(V(s, lerp(990, HX - 120, olha), lerp(640, 820, olha), lerp(1.3, 2.0, E.inOut(prog(t, a, b)))), { vig: 1.25 });
  }
  function vLevanta(t) {
    const k = 19, a = ini(k), b = fimK(k), tL = w(k, 'get') - 0.3, fala = t >= tL ? falar(t, tL + 0.3, sF(k)) : 0, ergue = E.inOut(prog(t, a, a + 1.2));
    const s = anjoCena(t, { ergue, aponta: E.inOut(prog(t, tL, tL + 0.4)), fala, rosto: { blink: piscar(t, 1.3), look: [0.6, -0.5], brow: [[-0.2, 0.4], [-0.2, 0.4]] } });
    return O(V(s, 1010, 560, kf(t, [[a, 1.5], [tL, 1.7, E.inOut], [b, 1.8]])), { vig: 1.25 });
  }

  // ---------------------------------------------------------------- 20. "Se você chegou no seu limite ... começou com pão e descanso."
  function vAmanhece(t) {
    const k = 20, a = ini(k), b = fimK(k), u = E.inOut(prog(t, a, b)), tP = w(k, 'bread') - 0.3, come = E.inOut(prog(t, tP, tP + 0.5));
    let s = noiteDeserto(t, lerp(0.7, 0.15, u));
    s += brilho(1160, 620, 520, 0.5 * u, 'jzGlowW') + giesta(1100, 905, 0.95, t, { cor: mix('#4A5640', '#7E8A5A', u), galho: mix('#4A3A2E', '#6B5238', u) });
    s += paoBrasas(1080, 935, 0.55, t) + jarroSvg(1180, 935, 0.6);
    const mao = come * (0.6 + 0.4 * Math.sin(t * 3));
    s += sentado({ x: 920, y: 935, s: 0.95, c: ELM, t, hy: 4, tilt: -3, cloakWind: 0,
      face: { look: [0.5, 0.4], lid: 0.3, brow: [[0.1, 0.2], [0.1, 0.2]], curve: 0.15 * u, blink: piscar(t, 1.8), mouth: mao > 0.7 ? 'o' : null },
      armL: { to: [-26, -236], front: true }, armR: { to: [lerp(26, 40, mao), lerp(-232, -360, mao)], hand: mao > 0.3 ? 'fist' : 'mitt', front: true, prop: mao > 0.3 ? (x, y) => paoSvg(x, y - 10, 0.4) : null } }).tudo;
    return O(V(s, 980, 650, lerp(1.25, 1.4, u)), { vig: 1.15 });
  }

  // ---------------------------------------------------------------- 21. "E Jezabel? Ela ainda ia mandar outro recado. Dessa vez, com o selo do rei."
  function vSelo(t) {
    const k = 21, a = ini(k), b = fimK(k), tS = w(k, 'seal') + 0.02;
    if (t < tS - 0.5) {
      const tR = w(k, 'message'), baixa = E.inOut(prog(t, tR, tR + 0.4)), gira = Math.sin((t - a) * 3.2) * 28 * (1 - baixa), gl = Math.max(0, Math.sin((t - a) * 2.4)) * (1 - baixa);
      const jz = fig({ x: 960, y: 1180, s: 1.85, c: JEZ, crown: true, noShadow: true, t, tilt: lerp(4, -3, baixa), bob: Math.sin(t * 2) * 2,
        face: { liner: [1, 1], look: [lerp(0.75, 0.15, baixa), lerp(-0.1, 0.05, baixa)], lid: lerp(0.3, 0.5, baixa), smirk: 1, curve: 0.45, brow: [[0.3, 0.2], [-0.35, 0.65]], blink: piscar(t, 0.8), glint: 0.4 },
        armL: { to: [-104, -140] }, armR: { to: [lerp(168, 150, baixa), lerp(-392, -300, baixa)], hand: 'open', prop: (x, y) => anelSelo(x + 6, y - 40, 0.9, gira) + estrela(x + 18, y - 92, 28, gl) } });
      let s = fundoNoite(t, 1.4, 420, lamparina(1200, 1020, 2.0, t)) + brilho(1200, 700, 500, 0.5);
      s += jz.tras + jz.corpo + jz.bracoL + jz.ombros + jz.cabeca + jz.bracoR + luzLado(500, 1400, '#08030A', 0.5, '#FF8A3A', 0.18);
      return O(V(s, 960, 470, 1.0 + 0.06 * prog(t, a, tS)), { vig: 1.3 });
    }
    // a mão com o anel desce e carimba a cera no pergaminho
    let s = `<rect x="-600" y="-500" width="3120" height="2100" fill="#2A1C16"/>` + brilho(1100, 300, 600, 0.5);
    s += `<path d="M -600 620 L 2520 620 L 2520 1600 L -600 1600 Z" fill="#5A3E2C" ${stk(7)}/>` + `<path d="M 660 700 L 1260 694 L 1320 980 L 600 990 Z" fill="#EADBB8" ${stk(7)}/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M ${700 - i * 6} ${726 + i * 30} l ${300 + (i % 3) * 60} -2" stroke="#7A6A50" stroke-width="7" stroke-linecap="round" stroke-dasharray="18 8 30 7 12 9" opacity="0.5"/>`;
    const bate = t >= tS, sobe = E.out(prog(t, tS + 0.25, tS + 0.7));
    s += `<ellipse cx="960" cy="868" rx="90" ry="20" fill="#000" opacity="0.18"/>` + (bate ? `<g transform="translate(960 860) scale(1 0.36) translate(-960 -860)">${seloCera(960, 860, 1.25, { rot: 0 })}</g>` + estrela(1010, 800, 46, Math.sin(prog(t, tS + 0.3, tS + 0.9) * PI)) : `<ellipse cx="960" cy="860" rx="88" ry="30" fill="#9E2A2E" ${stk(5)}/>`);
    const mY = bate ? lerp(-6, -560, sobe) + 6 * Math.sin(prog(t, tS, tS + 0.12) * PI) : kf(t, [[tS - 0.5, -700], [tS - 0.3, -760, E.out], [tS, -6, E.in]]);
    s += maoAnel(960 + (bate ? 80 * sobe : 0), 860 + mY - 90, 1.0, bate ? 8 * sobe : 0);
    const [sx, sy] = tremor(t, tS, 18, 0.4);
    return O(V(s, 960, 640, kf(t, [[tS - 0.5, 1.15], [tS, 1.22, EZ.lin], [tS + 0.1, 1.3, E.out], [b, 1.32]]), [sx, sy]), { vig: 1.3 });
  }

  const cenas = [
    cena(0, 1, vFogoGancho), cena(2, 2, vPoco), cena(3, 3, vSozinho, '1 Kings 18:22'), cena(4, 4, vCombinado, '1 Kings 18:24'),
    cena(5, 5, vClamor, '1 Kings 18:26'), cena(6, 7, vZomba, '1 Kings 18:27'), cena(8, 8, vNada), cena(9, 9, vFogo, '1 Kings 18:38'),
    cena(10, 10, vRainha, '1 Kings 19:2'), cena(11, 11, vRecado), cena(12, 12, vLe), cena(13, 13, vMedo, '1 Kings 19:3'),
    cena(14, 14, vDeserto, '1 Kings 19:4'), cena(15, 15, vBastante), cena(16, 16, vNoite), cena(17, 17, vAnjo, '1 Kings 19:5'),
    cena(18, 18, vPao), cena(19, 19, vLevanta, '1 Kings 19:7'), cena(20, 20, vAmanhece), cena(21, 21, vSelo),
  ];
  // efeitos sonoros no instante da animação: [t, 'nome', volume, duração]
  const som = [
    [w(0, 'asked') - 0.3, 'ceu_abre', 0.7], [FOGO1 - 0.5, 'riser', 0.5], [FOGO1, 'fogo_cai', 1], [FOGO1, 'trovao', 0.7], [FOGO1 + 0.1, 'fogo', 0.7, 4.5],
    [ini(2), 'grilos', 0.35, fimK(2) - ini(2)], [ini(3), 'vento_a', 0.35, 3], [w(3, 'four') - 0.2, 'multidao', 0.4, fimK(3) - w(3, 'four')],
    [ini(5), 'clamor', 0.6, fimK(5) - ini(5)], [ini(5) + 0.1, 'tambor', 0.45], [ini(8), 'vento_a', 0.3, fimK(8) - ini(8)], [ini(8) + 0.5, 'corvos', 0.45],
    [w(9, 'prayed') - 0.3, 'brisa', 0.3, 1.5], [w(9, 'prayed') + 0.2, 'ceu_abre', 0.75], [FOGO2 - 0.6, 'riser', 0.6], [FOGO2, 'fogo_cai', 1], [FOGO2, 'trovao', 0.8], [FOGO2 + 0.1, 'fogo', 0.75, fimK(9) - FOGO2],
    [w(9, 'sacrifice') - 0.1, 'brasas', 0.5], [w(9, 'stones') - 0.1, 'pedras', 0.55], [w(9, 'water') - 0.1, 'agua', 0.45, 1.6],
    [ini(10), 'tocha', 0.3, fimK(11) - ini(10)], [w(10, 'jezebel') - 0.2, 'pergaminho', 0.5], [w(11, 'deal') - 0.1, 'sino_grave', 0.4],
    [w(12, 'dead') - 0.1, 'tambor', 0.6], [ini(13), 'fogo', 0.35, w(13, 'was') - ini(13)], [w(13, 'was') - 0.1, 'coracao', 0.6], [w(13, 'ran') - 0.35, 'passos_terra', 0.55, fimK(13) - w(13, 'ran')],
    [ini(14), 'vento_a', 0.3, fimK(14) - ini(14)], [ini(14), 'passos_terra', 0.3, w(14, 'sat') - ini(14)], [w(14, 'sat') - 0.3, 'pano', 0.4],
    [ini(16), 'grilos', 0.35, fimK(19) - ini(16)], [w(17, 'woke') - 0.6, 'ceu_abre', 0.35], [ini(18), 'brasas', 0.35, fimK(18) - ini(18)], [ini(20), 'passaros', 0.35, fimK(20) - ini(20)],
    [w(21, 'seal') + 0.02, 'carimbo', 0.8],
  ];
  return { cenas, som };
})();


// ====================================================================== curto 2: frases 103 a 126 (só no curto)
// "O que Elias pediu depois do fogo", roteiro aprovado pelo Giovanni em 2026-11-30 (curto-2-roteiro.md), narrado na
// parte 10, depois do fim do curto 1. Cada frase usa um trecho do próprio longo (as mesmas cenas, no mesmo traço),
// tocado no tempo da frase nova: [frase do curto (0 a 23), início e fim do trecho no longo, referência].
const BLOCO_CURTO2 = (() => {
  if (typeof CURTO2_INI === 'undefined') return { cenas: [], fim: null };
  const P = 103;
  const todas = [BLOCO_1, BLOCO_2, BLOCO_3, BLOCO_4, BLOCO_5, BLOCO_6, BLOCO_7].flatMap((b) => b.cenas);
  const fonte = (ts) => todas.find((c) => c.a <= ts && c.b > ts) || todas[todas.length - 1];
  // [frase do curto (0 a 21), trechos do longo tocados em sequência ([início, fim] no longo), referência, âncora]
  // âncora [instante no longo, palavra da frase]: aquele instante do longo cai na palavra (o fogo bate no "caiu").
  // Os trechos têm quase a duração da frase, para a animação não ficar em câmera lenta.
  const MAPA = [
    [0, [[94.3, 98.9]], null, [97.12, 'caiu']],                  // Um profeta pediu fogo do céu. E o fogo caiu.
    [1, [[137.7, 141.0]], null],                                 // Mas o mais estranho não foi isso...
    [2, [[125.7, 128.5], [146.0, 148.4]], null],                 // Você já ganhou uma batalha enorme...
    [3, [[76.4, 83.0]], '1 Kings 18:22'],                         // Era Elias. No monte Carmelo...
    [4, [[83.1, 86.5]], '1 Kings 18:24'],                         // O deus que respondesse com fogo...
    [5, [[88.6, 92.4]], '1 Kings 18:26'],                         // Eles gritaram a manhã inteira...
    [6, [[83.1, 85.5]], '1 Kings 18:27'],                         // Ao meio-dia, Elias até começou a tirar sarro deles:
    [7, [[85.5, 90.5]], null],                                   // "Gritem mais alto! ..."
    [8, [[91.0, 94.0]], null],                                   // Eles gritaram até a tarde e nada.
    [9, [[94.2, 103.6]], '1 Kings 18:38', [97.12, 'caiu']],       // Então chegou a vez de Elias... a água da valeta.
    [10, [[109.9, 113.2]], '1 Kings 19:2'],                       // Porém, depois chegou um recado da rainha Jezabel:
    [11, [[113.3, 121.4]], null],                                // "Que os deuses me castiguem..."
    [12, [[121.5, 125.5]], null],                                // Traduzindo: amanhã, a esta hora, você morre.
    [13, [[131.6, 133.6], [125.7, 131.4]], '1 Kings 19:3'],       // E o homem que desafiou 450 profetas... E fugiu.
    [14, [[137.7, 143.4]], '1 Kings 19:4'],                       // Andou um dia inteiro deserto adentro...
    [15, [[142.5, 145.7]], null],                                // "Já tive o bastante, Senhor. Tira a minha vida."
    [16, [[145.8, 151.2]], null],                                // Esse foi o pedido. Mas... a resposta.
    [17, [[148.5, 154.2]], '1 Kings 19:5'],                       // Não veio bronca. Elias dormiu. E um anjo acordou ele.
    [18, [[152.9, 155.7]], null],                                // Do lado, tinha pão quente e um jarro de água.
    [19, [[151.6, 155.7], [137.6, 140.2]], '1 Kings 19:7'],       // Depois, o anjo voltou e disse... (e a viagem)
    [20, [[148.4, 151.3], [152.9, 155.0]], null],                // Se você chegou no seu limite... pão e descanso.
    [21, [[155.9, 162.2]], null],                                // E Jezabel? Ela ainda ia mandar outro recado...
  ];
  // a 1ª cena começa antes da fala (o curto abre 1 s antes da narração, pedido do Giovanni em 2026-11-30)
  const ini = (k) => (k === 0 ? SEGS[P][0] - 1.4 : SEGS[P + k][0] - 0.12);
  const fimK = (k) => (P + k + 1 < SEGS.length ? SEGS[P + k + 1][0] - 0.12 : CURTO2_FIM + 0.2);
  // pontos [instante do curto, instante do longo] de cada frase: trechos em sequência, repartidos pela duração
  const pontos = (k, trechos, ancora) => {
    const a = ini(k), b = fimK(k), tot = trechos.reduce((x, [u, v]) => x + v - u, 0);
    if (ancora) { const [s0, s1] = trechos[0], tw = palavra(P + k, ancora[1]); return [[[a, s0], [tw, ancora[0]], [b, s1]]]; }
    let t = a; return trechos.map(([u, v]) => { const d = (v - u) / tot * (b - a), r = [[t, u], [t + d, v]]; t += d; return r; });
  };
  // tempo de uma palavra direto do SEGS (o wordTime do lib.js só existe depois que as cenas carregam)
  const palavra = (i, w) => { const pal = SEGS[i][2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); const k = pal.findIndex((p) => p.toLowerCase().replace(/[.,:"!?]/g, '') === w); return SEGS[i][4][k]; };
  const MAPA_TEMPO = [];
  const cenas = [];
  for (const [k, trechos, ref, ancora] of MAPA) {
    for (const pts of pontos(k, trechos, ancora)) {
      const a = pts[0][0], b = pts[pts.length - 1][0];
      MAPA_TEMPO.push(pts);
      const f = (t) => {
        const tt = Math.min(Math.max(t, a), b);
        let i = 0; while (i < pts.length - 2 && tt > pts[i + 1][0]) i++;
        const [[t0, s0], [t1, s1]] = [pts[i], pts[i + 1]], ts = s0 + (tt - t0) * (s1 - s0) / (t1 - t0);
        return fonte(ts).f(ts);
      };
      cenas.push({ a, b, f, ref: cenas.length && cenas[cenas.length - 1].ref === ref ? null : ref, dark: true, cut: true });
    }
  }
  // desde 2026-11-30 (pedido do Giovanni), as frases 0 a 21 usam as cenas desenhadas para a vertical (cenas/vertical2.js);
  // os trechos do longo acima ficam só como reserva e para o mapa do som antigo
  if (typeof BLOCO_V2 !== 'undefined' && BLOCO_V2.cenas.length) { cenas.length = 0; cenas.push(...BLOCO_V2.cenas); }
  // 22 "Tá no vídeo completo, aqui no perfil." (a mesma cena do curto 1) e 23, a chamada do app, já na tela final
  const [, cCompleto] = BLOCO_CURTO.cenas;
  const a22 = ini(22), a23 = ini(23);
  cenas.push({ a: a22, b: a23, f: (t) => cCompleto.f(cCompleto.a + (t - a22)), ref: null, dark: true, cut: true });
  cenas.push({ a: a23, b: CURTO2_FIM + 0.2, f: (t) => cartaoPlano(t, a23), ref: null, dark: true, cut: true, semCta: true, end: true, plano: true });
  // 127, só na versão do TikTok (pedido do Giovanni em 2026-12-01): a chamada do plano de Elias, com a tela final do
  // plano já durante a fala e parada depois dela (o cartão do corte.json começa em PLANO_FIM + 0.25)
  // (ficam em `plano`, que o montar.cjs põe depois do `fim`: o cartão do fim fica na tela até a próxima cena com cut)
  const plano = [];
  if (typeof PLANO_INI !== 'undefined') {
    const aP = PLANO_INI - 0.12, oP = { titulo: 'Plano bíblico de 7 dias<br>no link do perfil' };
    plano.push({ a: aP, b: PLANO_FIM + 0.2, f: (t) => cartaoPlano(t, aP, oP), ref: null, dark: true, cut: true, semCta: true, end: true, plano: true });
    plano.push({ a: PLANO_FIM + 0.2, b: PLANO_FIM + 9, f: (t) => cartaoPlano(t, aP, oP), ref: null, dark: true, cut: true, semCta: true, end: true });
  }
  // 128 e 129, o gancho novo da versão do TikTok (pedido do Giovanni em 2026-12-01; no lugar das frases 103 e 104):
  // a 128 ("Já tive o bastante...") reusa a cena vertical do pedido no deserto (a da frase 118, onde a boca já fala
  // essas palavras); a 129 reusa a cena do fogo do gancho antigo, com o fogo caindo na palavra "fogo".
  const somGancho = [];
  if (typeof GANCHO_INI !== 'undefined' && typeof BLOCO_V2 !== 'undefined' && BLOCO_V2.cenas.length) {
    const V = BLOCO_V2.cenas, emV = (ts) => V.find((c) => ts >= c.a && ts < c.b) || V[0];
    const reusa = (a, b, de, ref) => {
      const src = (t) => de + (t - a), c0 = emV(src(a));
      return { a, b, f: (t) => { const ts = src(t); return emV(ts).f(ts); }, ref, dark: c0.dark, cut: true };
    };
    const a128 = SEGS[128][0] - 0.12, a129 = SEGS[129][0] - 0.12;
    const fogoNovo = palavra(129, 'fire'), fogoVelho = palavra(103, 'fell'), D = fogoNovo - fogoVelho;
    plano.push(reusa(a128, a129, SEGS[118][0] - 0.12, null));   // sem a referência: no 1º quadro ela caía no rosto
    plano.push(reusa(a129, GANCHO_FIM + 1, fogoVelho - (fogoNovo - a129), null));
    // os efeitos do fogo do gancho antigo, no mesmo lugar da animação
    for (const c of (BLOCO_V2.som || [])) if (c[0] >= SEGS[103][0] - 1.5 && c[0] < SEGS[105][0] - 0.5 && c[1] !== 'grilos') somGancho.push([c[0] + D, ...c.slice(1)]);
  }
  return {
    cenas,
    fim: { a: CURTO2_FIM + 0.2, b: CURTO2_FIM + 9, f: (t) => cartaoPlano(t, a23), ref: null, end: true, cut: true },
    plano,
    mapaTempo: MAPA_TEMPO,
    som: [...(typeof BLOCO_V2 !== 'undefined' ? BLOCO_V2.som : []), ...somGancho],
  };
})();


// ====================================================================== curto 3: frases 130 e 131 (só no curto)
// "A vinha de Nabote", recorte do longo aprovado pelo Giovanni em 2026-12-01: o gancho novo (frase 130) e a chamada do
// app (frase 131), narrados na parte 13. O meio do curto são as frases do próprio longo (corte.json).
// O gancho reusa trechos do longo no tempo da frase nova: "Essa rainha foi comida por cães" na cena de Jezabel na
// janela (a da sentença, frase 58) e "por causa de uma plantação de uvas" na vinha e nas uvas (frase 35).
const BLOCO_CURTO3 = (() => {
  if (typeof CURTO3_INI === 'undefined') return { cenas: [], plano: [], virada: [] };
  const todas = [BLOCO_1, BLOCO_2, BLOCO_3, BLOCO_4, BLOCO_5, BLOCO_6, BLOCO_7].flatMap((b) => b.cenas);
  const fonte = (ts) => todas.find((c) => c.a <= ts && c.b > ts) || todas[todas.length - 1];
  // [a, b] no curto tocam [s0, s1] do longo
  const reusa = (a, b, s0, s1, ref) => ({
    a, b, ref, dark: fonte(s0).dark, cut: true,
    f: (t) => { const ts = s0 + (Math.min(Math.max(t, a), b) - a) * (s1 - s0) / (b - a); return fonte(ts).f(ts); },
  });
  const palavra = (i, w, n = 1) => { const pal = SEGS[i][2].replace(/\|/g, ' ').split(/\s+/).filter(Boolean); let k = -1; for (let m = 0; m < n; m++) k = pal.findIndex((p, j) => j > k && p.toLowerCase().replace(/[.,:"!?]/g, '') === w); return SEGS[i][4][k]; };
  // as cenas novas começam 0,3 s antes da fala: o trecho do corte começa 0,15 s antes dela (folga), e qualquer quadro
  // antes da cena mostrava a tela do app que ficou na lista (end: true)
  const a130 = SEGS[130][0] - 0.3, causa = palavra(130, 'by', 2) - 0.12, a131 = SEGS[131][0] - 0.12;
  const cenas = [
    reusa(a130, causa, 272.1, 274.3, null),        // Essa rainha foi comida por cães (sem a referência no 1º quadro)
    reusa(causa, a131, 167.6, 169.6, '1 Kings 21:1'), // por causa de uma plantação de uvas
  ];
  // 132 e 133 (parte 14, 2026-12-01): a virada do fim, no lugar das frases 58 e 96 do longo (o corte ficava seco).
  // "Só que alguém viu." na chegada de Elias à vinha; "E Deus mandou Elias até a vinha:" na acusação dele (frase 55);
  // a sentença na cena da própria sentença (frase 58: Elias apontando, Jezabel na janela e o cão).
  // (ficam em `virada`, que o montar.cjs põe depois do `plano`: a tela do app tem end: true e fica até a próxima cena
  // com cut na lista)
  const virada = [];
  if (typeof CURTO3B_INI !== 'undefined') {
    const a132 = SEGS[132][0] - 0.3, a133 = SEGS[133][0] - 0.12, os = palavra(133, 'the', 2) - 0.12;
    virada.push(reusa(a132, a133, 255.3, 256.5, '1 Kings 21:17'));
    virada.push(reusa(a133, os, 256.5, 260.4, null));
    virada.push(reusa(os, CURTO3B_FIM + 0.2, 269.8, 274.4, '1 Kings 21:23'));
  }
  // 131, a chamada do app, já na tela final; depois da fala, a mesma tela parada (o cartão do corte.json começa em
  // CURTO3_FIM + 0.25)
  const plano = [
    { a: a131, b: CURTO3_FIM + 0.2, f: (t) => cartaoPlano(t, a131), ref: null, dark: true, cut: true, semCta: true, end: true, plano: true },
    { a: CURTO3_FIM + 0.2, b: CURTO3_FIM + 9, f: (t) => cartaoPlano(t, a131), ref: null, dark: true, cut: true, semCta: true, end: true },
  ];
  return { cenas, plano, virada };
})();


// ====================================================================== linha do tempo
const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);
const SCENES = [...comLegenda([...BLOCO_1.cenas, ...BLOCO_2.cenas, ...BLOCO_3.cenas, ...BLOCO_4.cenas, ...BLOCO_5.cenas, ...BLOCO_6.cenas, ...BLOCO_7.cenas]),
  { a: AUDIO_END + 0.2, b: DURATION + 1, f: scFim, ref: null, end: true, cut: true },
  ...comLegenda(BLOCO_CURTO.cenas), ...(BLOCO_CURTO.fim ? [BLOCO_CURTO.fim] : []),
  ...comLegenda(BLOCO_CURTO2.cenas), ...(BLOCO_CURTO2.fim ? [BLOCO_CURTO2.fim] : []), ...comLegenda(BLOCO_CURTO2.plano || []),
  ...comLegenda(BLOCO_CURTO3.cenas), ...comLegenda(BLOCO_CURTO3.plano), ...comLegenda(BLOCO_CURTO3.virada)];
// efeitos sonoros de cada bloco, no instante da animação: [t, 'nome', volume]
const SOM = [...BLOCO_1.som, ...BLOCO_2.som, ...BLOCO_3.som, ...BLOCO_4.som, ...BLOCO_5.som, ...BLOCO_6.som, ...BLOCO_7.som];
