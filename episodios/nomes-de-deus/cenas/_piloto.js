// Piloto de 2026-12-16 (fora do vídeo): a cena "E a primeira palavra dele é o nome dela: Hagar, serva de Sarai, de
// onde você vem? Para onde vai?" (frase 97, Gn 16:8) refeita para chegar mais perto de um filme de animação, sem sair do
// código: rosto com olhos vivos (íris, brilho, pálpebra), luz com volume (sombra do lado oposto à luz e contorno quente
// do sol), profundidade (camadas com paralaxe e foco que muda com o zoom) e movimento secundário (cabelo, brincos,
// capim, poeira na luz). O enquadramento e os tempos são os da cena do vídeo (scNome, bloco 11), para comparar.
//   node episodios/nomes-de-deus/ver.cjs _piloto 498.2 499.5 500.5 501.5 503 505
const BLOCO__piloto = (() => {
  const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const cmv = (t, K) => [1, 2, 3].map((j) => kf(t, K.map((k) => [k[0], k[j], k[4]])));
  const tHag97 = pw(97, 'Hagar');
  const anjoFala = (t, i, a) => Math.max(0, falaEntre(t, a, fim(i))) * 0.9;

  // ================================================================ câmera em camadas
  // A câmera de referência é o plano aberto do começo: nele todas as camadas batem como foram desenhadas. Uma camada
  // com fator p anda p vezes o que a câmera anda e aproxima z^p: o céu (p pequeno) quase não mexe, o chão onde a Hagar
  // está (p = 1) anda com a câmera e a pedra da frente (p > 1) passa mais depressa. É isso que dá a sensação de espaço.
  const R0 = [1200, 570, 1];
  const camP = (c, p) => [R0[0] + (c[0] - R0[0]) * p, R0[1] + (c[1] - R0[1]) * p, R0[2] * Math.pow(c[2] / R0[2], p)];
  const proj = (c, p, x, y) => { const [wx, wy, z] = camP(c, p); return [960 + (x - wx) * z, 540 + (y - wy) * z]; };
  function camada(inner, c, p, blur = 0) {
    const [wx, wy, z] = camP(c, p);
    const g = `<g transform="translate(960 540) scale(${z.toFixed(4)}) translate(${f1(-wx)} ${f1(-wy)})">${inner}</g>`;
    return desfoque(g, blur);
  }
  // desfoque em pixels da tela (o foco da lente): camada longe ou perto demais fica macia
  function desfoque(g, sd) {
    if (sd < 0.25) return g;
    const id = 'ptDf' + (UID++);
    return `<filter id="${id}" filterUnits="userSpaceOnUse" x="-80" y="-80" width="2080" height="1240"><feGaussianBlur stdDeviation="${r3(sd)}"/></filter><g filter="url(#${id})">${g}</g>`;
  }

  // ================================================================ luz
  // Na Hagar: sombra macia do lado oposto ao Anjo (que está à direita, um pouco acima) e o contorno quente do sol, que
  // fica baixo, atrás dela, à esquerda. É um filtro só, aplicado ao corpo e à cabeça separados (a cabeça ganha volume
  // própria). As medidas estão no espaço do cenário, então a luz é a mesma em qualquer zoom.
  // O volume vem do desfoque da própria silhueta, deslocado: perto da borda que fica longe da luz (embaixo, à
  // esquerda) a silhueta desfocada e deslocada "olha para fora" e escurece com um tom frio; perto da borda que dá para
  // o Anjo (em cima, à direita) clareia com um tom quente. Sem feDiffuseLighting, que deixava faixas no rosto.
  // Contorno do sol: uma linha quente logo por dentro do traço, do lado esquerdo.
  const luzFiltro = () => `<filter id="ptLuz" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="20" result="b"/>
      <feOffset in="b" dx="26" dy="-16" result="bs"/>
      <feColorMatrix in="bs" type="matrix" values="0 0 0 0.5 0.5  0 0 0 0.56 0.44  0 0 0 0.32 0.68  0 0 0 0 1" result="M"/>
      <feComposite in="M" in2="SourceAlpha" operator="in" result="M2"/>
      <feBlend in="SourceGraphic" in2="M2" mode="multiply" result="sombra"/>
      <feOffset in="b" dx="-22" dy="16" result="bl"/>
      <feColorMatrix in="bl" type="matrix" values="0 0 0 0 1  0 0 0 0 0.74  0 0 0 0 0.44  0 0 0 -0.26 0.26" result="H"/>
      <feComposite in="H" in2="SourceAlpha" operator="in" result="H2"/>
      <feMorphology in="SourceAlpha" operator="erode" radius="5" result="er"/>
      <feOffset in="er" dx="6" dy="-1" result="off"/>
      <feComposite in="er" in2="off" operator="out" result="rimA"/>
      <feGaussianBlur in="rimA" stdDeviation="1.3" result="rimB"/>
      <feFlood flood-color="#FFB45C" flood-opacity="0.65"/>
      <feComposite in2="rimB" operator="in" result="rim"/>
      <feBlend in="H2" in2="sombra" mode="screen" result="luz"/><feMerge><feMergeNode in="luz"/><feMergeNode in="rim"/></feMerge>
    </filter>`;
  const DEFS = `<defs>
    <filter id="ptSombra" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="ptMacio" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
    <linearGradient id="ptCeu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2C3762"/><stop offset="0.38" stop-color="#8E5A78"/><stop offset="0.66" stop-color="#E5895C"/><stop offset="0.86" stop-color="#F8C37A"/><stop offset="1" stop-color="#FFE6AE"/></linearGradient>
    <linearGradient id="ptDunaLonge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDB98A"/><stop offset="1" stop-color="#D49A72"/></linearGradient>
    <linearGradient id="ptDunaMeio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7A872"/><stop offset="1" stop-color="#B87650"/></linearGradient>
    <linearGradient id="ptChao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D99C68"/><stop offset="0.5" stop-color="#B9784C"/><stop offset="1" stop-color="#7E4C34"/></linearGradient>
    <linearGradient id="ptNevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2B0" stop-opacity="0"/><stop offset="0.6" stop-color="#FFD9A0" stop-opacity="0.55"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient>
    <linearGradient id="ptGrade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFAA60"/><stop offset="0.6" stop-color="#B08070"/><stop offset="1" stop-color="#4A4A70"/></linearGradient>
    <radialGradient id="ptSol" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF4D2" stop-opacity="1"/><stop offset="0.25" stop-color="#FFD58A" stop-opacity="0.75"/><stop offset="1" stop-color="#FF9A50" stop-opacity="0"/></radialGradient>
  </defs>`;
  const SOL = [560, 585];

  // ================================================================ cenário (desenhado para ter profundidade)
  const crista = (y0, amp, f, ph, x0 = -900, x1 = 2900) => { let d = `M ${x0} ${y0 + 60}`; for (let x = x0; x <= x1; x += 40) d += ` L ${x} ${f1(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + ph)) - amp * 0.3 * Math.sin(x * f * 2.6 + ph * 1.7))}`; return d; };
  // céu, sol baixo e a névoa quente do horizonte (p ~0,12)
  function ceuP(t) {
    let s = `<rect x="-1500" y="-900" width="5000" height="2200" fill="url(#ptCeu)"/>`;
    s += `<circle cx="${SOL[0]}" cy="${SOL[1]}" r="760" fill="url(#ptSol)" opacity="0.75"/><circle cx="${SOL[0]}" cy="${SOL[1]}" r="58" fill="#FFF6DC"/>`;
    // nuvens finas, acesas por baixo
    [[620, 300, 520, 0.5], [1380, 230, 680, 0.42], [-200, 380, 460, 0.38], [1950, 340, 520, 0.36]].forEach(([x, y, w, op], i) => {
      const dx = Math.sin(t * 0.05 + i) * 20;
      s += `<ellipse cx="${f1(x + dx)}" cy="${y}" rx="${w}" ry="${f1(w * 0.05)}" fill="#FFC68A" opacity="${op}"/><ellipse cx="${f1(x + dx + w * 0.1)}" cy="${y - 8}" rx="${f1(w * 0.7)}" ry="${f1(w * 0.03)}" fill="#7A4E6E" opacity="${r3(op * 0.45)}"/>`;
    });
    return s;
  }
  // montanhas: duas faixas, a de trás quase da cor do céu (perspectiva do ar)
  function montesP() {
    let s = `<path d="${crista(600, 120, 0.0021, 1.2)} L 2900 1400 L -900 1400 Z" fill="#C98A86" opacity="0.85"/>`;
    s += `<path d="${crista(625, 80, 0.0034, 3.1)} L 2900 1400 L -900 1400 Z" fill="#A86E76"/>`;
    s += `<rect x="-900" y="520" width="3800" height="200" fill="url(#ptNevoa)"/>`;
    return s;
  }
  function dunaLonge() { return `<path d="${crista(680, 46, 0.0016, 0.4)} L 2900 1500 L -900 1500 Z" fill="url(#ptDunaLonge)"/>` + `<path d="${crista(680, 46, 0.0016, 0.4)}" fill="none" stroke="#FFE0B8" stroke-width="4" opacity="0.6"/>`; }
  // a duna do meio, onde ficam a fonte e o Anjo: o lado de cada crista que dá para o sol mais claro
  function dunaMeio() {
    let s = `<path d="${crista(800, 70, 0.0013, 2.2)} L 2900 1500 L -900 1500 Z" fill="url(#ptDunaMeio)" stroke="#9C6444" stroke-width="3" stroke-linejoin="round"/>`;
    s += `<path d="${crista(800, 70, 0.0013, 2.2)}" fill="none" stroke="#FFD9A6" stroke-width="5" opacity="0.55"/>`;
    const r = rng(9);
    for (let i = 0; i < 12; i++) { const x = -400 + r() * 2700, y = 850 + r() * 100, w = 50 + r() * 90; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -8 ${f1(w)} 0" fill="none" stroke="#A86A46" stroke-width="3.5" stroke-linecap="round" opacity="0.5"/>`; }
    return s;
  }
  // o chão perto (p = 1): onde a Hagar está sentada; ondulações do vento com luz e sombra
  function chao(t) {
    let s = `<path d="${crista(950, 40, 0.0019, 4.0)} L 2900 1700 L -900 1700 Z" fill="url(#ptChao)" stroke="#8A5436" stroke-width="4" stroke-linejoin="round"/>`;
    s += `<path d="${crista(950, 40, 0.0019, 4.0)}" fill="none" stroke="#FFD0A0" stroke-width="5" opacity="0.5"/>`;
    const r = rng(31);
    for (let i = 0; i < 22; i++) { const x = -300 + r() * 2500, y = 1000 + r() * 330, w = 70 + r() * 130; s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w / 2)} -12 ${f1(w)} 0" fill="none" stroke="#8E5636" stroke-width="5" stroke-linecap="round" opacity="0.55"/><path d="M ${f1(x + 4)} ${f1(y - 5)} q ${f1(w / 2)} -12 ${f1(w - 8)} 0" fill="none" stroke="#F2BF8A" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`; }
    // tufos secos que balançam com o vento
    [[520, 1090, 0.9], [1080, 1010, 0.7], [1500, 1120, 1.0], [260, 1010, 0.6]].forEach(([x, y, k], i) => {
      let g = ''; const vb = Math.sin(t * 1.7 + i * 1.3) * 6;
      for (let j = -3; j <= 3; j++) g += `<path d="M 0 0 Q ${f1(j * 6 + vb * 0.4)} -22 ${f1(j * 14 + vb)} ${-32 - (3 - Math.abs(j)) * 11}" fill="none" stroke="#6E5A2E" stroke-width="4.5" stroke-linecap="round"/>`;
      s += G(x, y, k, g);
    });
    return s;
  }
  // a pedra e o capim bem na frente da câmera (p > 1), escuros e fora de foco: emolduram o plano
  function frente(t) {
    const vb = Math.sin(t * 1.4) * 10;
    let s = `<path d="M -500 1180 Q -300 1010 -80 1040 Q 90 1060 160 1150 L 200 1400 L -500 1400 Z" fill="#3A2218"/>`;
    s += `<path d="M -300 1040 Q -170 1010 -80 1040" fill="none" stroke="#C98A50" stroke-width="6" opacity="0.6"/>`;
    for (let i = 0; i < 9; i++) { const x = 1900 + i * 34, h = 150 + (i % 3) * 60; s += `<path d="M ${x} 1250 Q ${f1(x + vb * 0.5 - 10)} ${1250 - h * 0.5} ${f1(x + vb - 26)} ${1250 - h}" fill="none" stroke="#2E1C14" stroke-width="12" stroke-linecap="round"/>`; }
    s += `<path d="M 1820 1300 Q 1980 1170 2200 1190 L 2400 1400 L 1800 1400 Z" fill="#33201A"/>`;
    return s;
  }
  // raios do sol no ar quente: cunhas largas e macias saindo do sol para a direita (luz de cinema, mas fraca)
  function raiosSol(t, c) {
    const [sx, sy] = proj(c, 0.12, SOL[0], SOL[1]);
    let s = '';
    for (let i = 0; i < 6; i++) {
      const a = -0.22 + i * 0.11 + Math.sin(t * 0.25 + i) * 0.01, L = 2600, w = 0.035 + 0.02 * (i % 2), k = 0.6 + 0.4 * Math.sin(t * 0.6 + i * 1.9), id = 'ptRs' + (UID++);
      const x1 = sx + Math.cos(a - w) * L, y1 = sy + Math.sin(a - w) * L, x2 = sx + Math.cos(a + w) * L, y2 = sy + Math.sin(a + w) * L;
      s += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f1(sx)}" y1="${f1(sy)}" x2="${f1(sx + Math.cos(a) * L)}" y2="${f1(sy + Math.sin(a) * L)}"><stop offset="0" stop-color="#FFE7B0" stop-opacity="0.55"/><stop offset="0.7" stop-color="#FFD9A0" stop-opacity="0.1"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></linearGradient>`;
      s += `<path d="M ${f1(sx)} ${f1(sy)} L ${f1(x1)} ${f1(y1)} L ${f1(x2)} ${f1(y2)} Z" fill="url(#${id})" opacity="${r3(0.5 * k)}"/>`;
    }
    return desfoque(`<g style="mix-blend-mode:screen">${s}</g>`, 10);
  }
  // o feixe do Anjo até o rosto dela, com a poeira que só aparece dentro da luz. Fica no espaço da tela, ligando a
  // cabeça do Anjo (camada do meio) ao rosto dela (camada 1), para continuar certo durante o movimento da câmera.
  function feixe(t, c, forca, a, b) {
    if (forca <= 0.01) return '';
    const [ax, ay] = proj(c, a.p, a.x, a.y), [bx, by] = proj(c, b.p, b.x, b.y), z = camP(c, 1)[2];
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const w0 = 40 * z, w1 = 330 * z, Lf = L * 1.35;
    const P = [[ax + nx * w0, ay + ny * w0], [ax + ux * Lf + nx * w1, ay + uy * Lf + ny * w1], [ax + ux * Lf - nx * w1, ay + uy * Lf - ny * w1], [ax - nx * w0, ay - ny * w0]];
    const d = 'M ' + P.map((q) => `${f1(q[0])} ${f1(q[1])}`).join(' L ') + ' Z', id = 'ptFx' + (UID++), cl = 'ptFc' + (UID++);
    let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f1(ax)}" y1="${f1(ay)}" x2="${f1(ax + ux * Lf)}" y2="${f1(ay + uy * Lf)}"><stop offset="0" stop-color="#FFFBEA" stop-opacity="0.9"/><stop offset="0.55" stop-color="#FFF0C8" stop-opacity="0.45"/><stop offset="1" stop-color="#FFE6B0" stop-opacity="0"/></linearGradient>`;
    s += desfoque(`<path d="${d}" fill="url(#${id})" opacity="${r3(0.55 * forca)}" style="mix-blend-mode:screen"/>`, 22);
    // poeira: partículas que sobem devagar e piscam; presas ao feixe (u ao longo, v na largura)
    const r = rng(53);
    let p = '';
    for (let i = 0; i < 26; i++) {
      const u = (0.12 + r() * 0.9 + t * 0.012 * (0.5 + r())) % 1.02, v = (r() - 0.5) * 1.5 + Math.sin(t * 0.7 + i) * 0.08;
      const wu = w0 + (w1 - w0) * (u * Lf / Lf), px = ax + ux * u * Lf + nx * v * wu, py = ay + uy * u * Lf + ny * v * wu - ((t * 9 + i * 13) % 40) * z * 0.3;
      const k = 0.5 + 0.5 * Math.sin(t * (1.3 + r()) + i * 2.1), rr = (1.2 + r() * 2.6) * Math.sqrt(z);
      p += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(rr)}" fill="#FFF6DA" opacity="${r3(forca * k * 0.85 * (1 - u * 0.6))}"/>`;
    }
    s += `<clipPath id="${cl}"><path d="${d}"/></clipPath><g clip-path="url(#${cl})" style="mix-blend-mode:screen">${p}</g>`;
    return s;
  }
  // a Hagar sentada, com a luz: sombra longa no chão para longe do sol, o corpo e a cabeça cada um com o filtro de volume
  function hagarLuz(o) {
    const S = sentado(o), s = o.s;
    const somb = `<path d="M ${f1(o.x - 120 * s)} ${f1(o.y)} L ${f1(o.x + 520 * s)} ${f1(o.y + 70 * s)} Q ${f1(o.x + 600 * s)} ${f1(o.y + 110 * s)} ${f1(o.x + 470 * s)} ${f1(o.y + 120 * s)} L ${f1(o.x - 60 * s)} ${f1(o.y + 34 * s)} Z" fill="#4A2416" opacity="0.32" filter="url(#ptSombra)"/>` +
      `<ellipse cx="${f1(o.x)}" cy="${f1(o.y + 6)}" rx="${f1(170 * s)}" ry="${f1(26 * s)}" fill="#3A1A10" opacity="0.35" filter="url(#ptSombra)"/>`;
    return somb + `<g filter="url(#ptLuz)">${S.corpo + S.joelhos + S.bracoL + S.bracoR}</g><g filter="url(#ptLuz)">${S.cabeca}</g>`;
  }

  // ================================================================ a cena
  const HG = { x: 780, y: 1040, s: 1.3 };
  const AN = { x: 1700, y: 905, s: 0.85, p: 0.75 }, FT = { x: 1230, y: 905, s: 0.62 };
  function scNomeP(t) {
    const t0 = at(97), ergue = E.inOut(prog(t, tHag97 - 0.05, tHag97 + 0.5)), susto = Math.sin(PI * prog(t, tHag97, tHag97 + 1.2));
    const fala = anjoFala(t, 97, wt(97, 'Hagar') - 0.05);
    let [cx, cy, z] = cmv(t, [[t0, 1200, 570, 1.0], [tHag97 - 0.15, 1160, 580, 1.04], [tHag97 + 0.55, HG.x + 40, 705, 1.6, EZ.snap], [at(98), HG.x + 50, 700, 1.72]]);
    cx += Math.sin(t * 0.7) * 3; cy += Math.sin(t * 0.93 + 1) * 2.4; // câmera na mão, de leve
    const c = [cx, cy, z], foco = prog(z, 1.02, 1.6);
    // o rosto: triste e de olhos baixos; no nome, ela levanta a cabeça, os olhos abrem e procuram a luz
    const face = { olhos: 'vivos', molhado: 0.5 + 0.4 * ergue, blink: ergue > 0.3 ? piscar(t, 2.5) * (1 - susto) : piscar(t, 2),
      look: L2([0.3, 0.8], [0.85, -0.5], ergue), lid: lerp(0.5, 0, ergue), wide: 0.45 * susto + 0.1 * ergue,
      brow: [[-0.5, lerp(0.3, 0.9, ergue)], [-0.5, lerp(0.3, 0.9, ergue)]], curve: lerp(-0.35, -0.05, ergue), open: 0.2 * susto, mw: 18,
      sway: Math.sin(t * 0.9) * 2.5 + 2, ear: Math.sin(t * 2.1) * 7 + 5 * susto };
    const hag = { ...HG, c: HAGAR, t, k: 1, bob: Math.sin(t * 1.5) * 2, tilt: lerp(-6, 4, ergue), lean: 2 * ergue, face,
      armL: { to: [-70, -170], front: true }, armR: { to: [72, -172], front: true } };
    let s = DEFS + `<defs>${luzFiltro()}</defs>`;
    s += camada(ceuP(t), c, 0.12, 1.2 + 5 * foco);
    s += camada(montesP(), c, 0.3, 1 + 4.5 * foco);
    s += raiosSol(t, c);
    s += camada(dunaLonge(), c, 0.5, 0.6 + 3.5 * foco);
    s += camada(dunaMeio() + fonte(FT.x, FT.y, FT.s, t, { brilho: 0.25 + 0.3 * fala }) + anjo(AN.x, AN.y, AN.s, t, { fala }), c, AN.p, 2.5 * foco);
    // o feixe fica atrás dela: no ar, em volta; nela, a luz é a do filtro (o lado que dá para o Anjo clareia)
    s += feixe(t, c, 0.35 + 0.45 * ergue + 0.3 * fala, { p: AN.p, x: AN.x, y: AN.y - 500 * AN.s }, { p: 1, x: HG.x + 40, y: 700 });
    s += camada(chao(t) + hagarLuz(hag), c, 1);
    s += camada(frente(t), c, 1.45, 7 + 6 * foco);
    // cor: sombras frias e altas luzes quentes, e a luz do sol vazando pela esquerda
    const [sx, sy] = proj(c, 0.12, SOL[0], SOL[1]);
    s += `<rect width="1920" height="1080" fill="url(#ptGrade)" opacity="0.22" style="mix-blend-mode:soft-light"/>`;
    s += `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="900" fill="url(#ptSol)" opacity="0.28" style="mix-blend-mode:screen"/>`;
    return quadro(s, { vig: 1.35 });
  }

  const som = [];
  return { som, cenas: [{ a: at(97), b: at(98), f: scNomeP, ref: [[at(97), 'Gênesis 16:8']], cut: true }] };
})();
