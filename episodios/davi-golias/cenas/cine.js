// ====================================================================== cine.js
// Boneco articulado de corpo inteiro (ator) e cenário em camadas com profundidade, para o "Davi contra Golias".
// O mesmo traço de tinta e as mesmas cores do boneco-lib, mas com corpo de três quartos ou de perfil, pernas e braços
// com cotovelo e joelho, ciclo de andar e de correr, luz de um lado e câmera com paralaxe.
// Regras do AGENTS.md: mão sem dedos (luva redonda), braço que não atravessa o corpo (o braço de trás é desenhado atrás
// do tronco e o da frente por cima), objeto seguro pelo cabo, uma ideia por plano, nada de sangue.
//
// Coordenadas do ator: origem no chão, debaixo do quadril; x para a frente (o lado para onde ele olha), y para cima negativo.

// ---------------------------------------------------------------------- defs
const CINE_DEFS = `<defs>
  <linearGradient id="dcCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E7FC4"/><stop offset="0.42" stop-color="#8FC0E8"/><stop offset="0.72" stop-color="#DCE6E2"/><stop offset="1" stop-color="#F7E6C2"/></linearGradient>
  <linearGradient id="dcCeuTarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4C6FA3"/><stop offset="0.4" stop-color="#C79A8E"/><stop offset="0.75" stop-color="#F5C583"/><stop offset="1" stop-color="#FBE2AE"/></linearGradient>
  <radialGradient id="dcSol" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFFDF2" stop-opacity="1"/><stop offset="0.12" stop-color="#FFF3CC" stop-opacity="0.85"/><stop offset="0.45" stop-color="#FFE2A0" stop-opacity="0.28"/><stop offset="1" stop-color="#FFE2A0" stop-opacity="0"/></radialGradient>
  <linearGradient id="dcChao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCC79A"/><stop offset="0.35" stop-color="#CDB27F"/><stop offset="1" stop-color="#A98A5B"/></linearGradient>
  <linearGradient id="dcPasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9C47E"/><stop offset="0.35" stop-color="#93B268"/><stop offset="1" stop-color="#6E8E4A"/></linearGradient>
  <linearGradient id="dcChaoTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCC79A" stop-opacity="0"/><stop offset="0.5" stop-color="#DCC79A" stop-opacity="1"/><stop offset="1" stop-color="#DCC79A" stop-opacity="1"/></linearGradient>
  <linearGradient id="dcNevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E6C4" stop-opacity="0"/><stop offset="1" stop-color="#F6E6C4" stop-opacity="0.85"/></linearGradient>
  <linearGradient id="dcLuzCorpo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#201018" stop-opacity="0.34"/><stop offset="0.5" stop-color="#201018" stop-opacity="0.06"/><stop offset="0.8" stop-color="#FFF2CC" stop-opacity="0"/><stop offset="1" stop-color="#FFF2CC" stop-opacity="0.3"/></linearGradient>
  <radialGradient id="dcLuzCab" cx="70%" cy="30%" r="80%"><stop offset="0" stop-color="#FFF6DC" stop-opacity="0.3"/><stop offset="0.4" stop-color="#FFF6DC" stop-opacity="0"/><stop offset="0.7" stop-color="#201018" stop-opacity="0.05"/><stop offset="1" stop-color="#201018" stop-opacity="0.36"/></radialGradient>
  <linearGradient id="dcBronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A5A22"/><stop offset="0.45" stop-color="#C8964A"/><stop offset="0.75" stop-color="#F2D08A"/><stop offset="1" stop-color="#B8843A"/></linearGradient>
  <linearGradient id="dcFerro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E747C"/><stop offset="0.6" stop-color="#C9CED6"/><stop offset="1" stop-color="#8C929A"/></linearGradient>
  <pattern id="dcEscamas" width="26" height="22" patternUnits="userSpaceOnUse"><rect width="26" height="22" fill="#A87838"/><path d="M 0 0 Q 6.5 15 13 0 Q 19.5 15 26 0" fill="#D2A257" stroke="#6E4A1C" stroke-width="2.2"/><path d="M -13 11 Q -6.5 26 0 11 Q 6.5 26 13 11 Q 19.5 26 26 11 Q 32.5 26 39 11" fill="#C08F47" stroke="#6E4A1C" stroke-width="2.2"/></pattern>
  <radialGradient id="dcVig" cx="50%" cy="46%" r="75%"><stop offset="0.55" stop-color="#1A0E12" stop-opacity="0"/><stop offset="1" stop-color="#1A0E12" stop-opacity="0.55"/></radialGradient>
  <radialGradient id="dcSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2A1A16" stop-opacity="0.5"/><stop offset="0.7" stop-color="#2A1A16" stop-opacity="0.22"/><stop offset="1" stop-color="#2A1A16" stop-opacity="0"/></radialGradient>
  <radialGradient id="dcPo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F1DFBB" stop-opacity="0.95"/><stop offset="0.6" stop-color="#E6CFA4" stop-opacity="0.55"/><stop offset="1" stop-color="#E6CFA4" stop-opacity="0"/></radialGradient>
  <filter id="dcBlur2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="dcBlur5" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="dcBlur10" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="dcBlur22" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="dcBlurX" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="38 0"/></filter>
  <linearGradient id="dcFriaD" x1="1" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="#27304A" stop-opacity="0"/><stop offset="1" stop-color="#27304A" stop-opacity="0.34"/></linearGradient>
  <linearGradient id="dcFriaE" x1="0" y1="0" x2="1" y2="1"><stop offset="0.35" stop-color="#27304A" stop-opacity="0"/><stop offset="1" stop-color="#27304A" stop-opacity="0.34"/></linearGradient>
  <linearGradient id="dcRaio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C4" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF1C4" stop-opacity="0"/></linearGradient>
  <filter id="dcViva" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="1.22"/><feComponentTransfer><feFuncR type="linear" slope="1.06" intercept="-0.03"/><feFuncG type="linear" slope="1.06" intercept="-0.03"/><feFuncB type="linear" slope="1.06" intercept="-0.03"/></feComponentTransfer></filter>
  <filter id="dcFunda" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="1.5"/><feComponentTransfer><feFuncR type="gamma" amplitude="1.05" exponent="1.3"/><feFuncG type="gamma" amplitude="1.04" exponent="1.34"/><feFuncB type="gamma" amplitude="1.06" exponent="1.28"/></feComponentTransfer></filter>
  <filter id="dcSilhueta"><feColorMatrix type="matrix" values="0 0 0 0 0.13  0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 1 0"/></filter>
</defs>`;

// ---------------------------------------------------------------------- contas
// AGORA: o tempo do quadro que está sendo desenhado (o montar.cjs atualiza antes de cada plano); LADO_SOL: de que lado vem a luz
let AGORA = 0, LADO_SOL = 1;
// estilo em teste: rosto (0 atual, 1 nariz discreto, 2 olhos com branco e nariz em traço) e cor (0 atual, 1 viva, 2 viva com túnica de cor)
// rosto 3 e 4: sem nariz (3 olho preto maior, 4 olho com branco); cor 3: túnica verde-azulada; cen 1: cenário de cor mais funda
let EST = { rosto: 3, cor: 3, cen: 1 };
const radC = (g) => (g * Math.PI) / 180;
const rot2 = (x, y, g) => { const c = Math.cos(radC(g)), s = Math.sin(radC(g)); return [x * c - y * s, x * s + y * c]; };
// junta de dois ossos: de A até T, com ossos l1 e l2; lado: +1 dobra para a frente, -1 para trás
function ik2(ax, ay, tx, ty, l1, l2, lado = 1) {
  let dx = tx - ax, dy = ty - ay, d = Math.hypot(dx, dy) || 0.001;
  const m = l1 + l2 - 0.5;
  if (d > m) { tx = ax + (dx / d) * m; ty = ay + (dy / d) * m; dx = tx - ax; dy = ty - ay; d = m; }
  const a = (d * d + l1 * l1 - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const mx = ax + (dx / d) * a, my = ay + (dy / d) * a;
  return { j: [mx + (-dy / d) * h * lado, my + (dx / d) * h * lado], t: [tx, ty] };
}
// mistura duas poses (objetos de números e vetores)
function mixPose(a, b, k) {
  if (a == null) return b; if (b == null) return a;
  if (typeof a === 'number') return typeof b === 'number' ? a + (b - a) * k : a;
  if (Array.isArray(a)) return a.map((v, i) => mixPose(v, b[i], k));
  if (typeof a === 'object') { const r = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) r[key] = mixPose(a[key], b[key], k); return r; }
  return k < 0.5 ? a : b;
}
// pose ao longo do tempo: chaves [[t, pose, curva?], ...]
function poseKf(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const ez = keys[i][2] || E.inOut; return mixPose(keys[i - 1][1], keys[i][1], ez(prog(t, keys[i - 1][0], keys[i][0]))); }
  return keys[keys.length - 1][1];
}
const pl = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'} ${f1(p[0])} ${f1(p[1])}`).join(' ');
// membro com contorno de tinta: linha grossa escura e a cor por cima; luz: um fio claro do lado do sol
function membro(pts, w, cor, o = {}) {
  const d = pl(pts);
  let g = `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${f1(w + 11)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${cor}" stroke-width="${f1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (o.sombra !== false) g += `<path d="${d}" fill="none" stroke="#201018" stroke-opacity="${o.escuro ?? 0.16}" stroke-width="${f1(w * 0.42)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${f1(-w * 0.26)} ${f1(w * 0.08)})"/>`;
  return g;
}

// ---------------------------------------------------------------------- poses de base
// Ângulos dos braços em graus: 0 = para baixo, positivo = para a frente. Pés: [x, y] no chão (y negativo = no ar), ang = ponta para baixo.
const POSE = {
  pe: { quadril: [0, 0], tronco: 2, cab: 0, olharCab: 0, brN: { ang: [8, 18] }, brT: { ang: [-6, 8] }, peN: [-22, 0, 0], peT: [26, 0, 0] },
  firme: { quadril: [0, 4], tronco: 0, cab: 0, brN: { ang: [-12, 10] }, brT: { ang: [14, 30] }, peN: [-44, 0, 0], peT: [46, 0, 0] },
};
// ciclo de andar e de correr: ph em voltas (1 = um ciclo, dois passos); devolve a pose.
// Segue as quatro poses de sempre do ciclo (contato, baixo, passagem, alto): no contato a perna da frente chega esticada,
// de calcanhar, com a ponta do pé para cima; no baixo o peso cai nela e o quadril desce; na passagem a perna de apoio
// está reta debaixo do corpo e a outra passa dobrada; no alto o pé de trás empurra na ponta. Braço oposto à perna.
// Na corrida: contato, baixo, impulso e o alto no ar (os dois pés fora do chão), com o calcanhar de trás subindo.
function passo(ph, o = {}) {
  const corre = o.corre ? 1 : 0, S = (o.S ?? (corre ? 118 : 62)) * (corre ? 0.8 : 1), alto = o.alto ?? (corre ? 96 : 30), apoio = corre ? 0.36 : 0.58, PE = 38;
  const pe = (u) => {
    u = ((u % 1) + 1) % 1;
    if (u < apoio) {
      const k = u / apoio, x = lerp(S, -S, k);
      // calcanhar primeiro (ponta para cima), pé chato, e no fim o calcanhar sobe girando na ponta
      const ang = k < 0.14 ? lerp(corre ? -6 : -20, 0, k / 0.14) : k > 0.62 ? lerp(0, corre ? 62 : 50, E.sine((k - 0.62) / 0.38)) : 0;
      const r = radC(Math.max(0, ang));
      return [x + (1 - Math.cos(r)) * PE, -Math.sin(r) * PE, ang];
    }
    const k = (u - apoio) / (1 - apoio), r0 = radC(corre ? 62 : 50);
    const x = lerp(-S + (1 - Math.cos(r0)) * PE, S, E.inOut(k));
    // o pé sai de trás já levantado pelo calcanhar, sobe (na corrida, o calcanhar vai alto atrás) e desce esticando para o contato
    const y = -Math.sin(r0) * PE * (1 - k) - alto * Math.sin(Math.PI * Math.pow(k, corre ? 0.62 : 0.8));
    const ang = k < 0.35 ? lerp(corre ? 62 : 50, corre ? 78 : 34, k / 0.35) : lerp(corre ? 78 : 34, corre ? -6 : -20, E.inOut((k - 0.35) / 0.65));
    return [x, y, ang];
  };
  const c = Math.cos(ph * 2 * Math.PI), bal = corre ? 44 : 20;
  // sobreposição: o antebraço, a cabeça, o cabelo e a barra da roupa chegam um pouco depois do corpo
  const ca = Math.cos((ph - 0.07) * 2 * Math.PI), q2 = Math.cos(4 * Math.PI * (ph - (corre ? 0.11 : 0.09))), q2a = Math.cos(4 * Math.PI * (ph - (corre ? 0.19 : 0.17)));
  const desce = corre ? 11 + 9 * Math.cos(4 * Math.PI * (ph - 0.11)) : 2.5 + 4.5 * Math.cos(4 * Math.PI * (ph - 0.09));
  return {
    quadril: [0, desce], tronco: corre ? 15 + q2 * 2.5 : 3.5 + q2 * 1.2, cab: corre ? -7 + q2a * 3.5 : -1 + q2a * 1.8,
    esticar: corre ? -q2 * 0.035 : -q2 * 0.012, vento: corre ? 0.5 + q2a * 0.35 : 0.12 + q2a * 0.14, cabelo: corre ? 7 + q2a * 5 : q2a * 3,
    brN: { ang: corre ? [-c * bal - 4, -ca * bal * 1.1 + 82] : [-c * bal, -ca * bal * 1.15 + 16 + (1 - ca) * 6] }, brT: { ang: corre ? [c * bal - 4, ca * bal * 1.1 + 82] : [c * bal, ca * bal * 1.15 + 16 + (1 + ca) * 6] },
    peN: pe(ph), peT: pe(ph + 0.5),
  };
}

// ---------------------------------------------------------------------- cabeça (centro (0,0), raio ~60; olhando para +x)
// f: giro (0 = de frente, 1 = perfil), olhar [x, y], piscar, abre (boca 0..1), sobr [inclinação, altura], arreg (olho arregalado),
//    boca: 'reta' | 'sorri' | 'triste' | 'o' | 'dentes', rubor
function cabecaC(c, f = {}) {
  const giro = Math.min(0.84, clamp(f.giro ?? 0.55)), cx = giro * 27, R = 60;   // nunca de perfil total: os dois olhos sempre aparecem
  const skin = c.skin, esc = shade(skin, 0.78);
  let tras = '', g = '';
  // orelha de trás e nariz (saem do contorno; ficam por baixo do rosto)
  const narizX = cx + 22 + giro * (EST.rosto === 1 ? 13 : 19), semBola = EST.rosto >= 2;
  if (EST.rosto === 1 && giro > 0.25) tras += `<ellipse cx="${f1(narizX)}" cy="15" rx="${f1(3.5 + giro * 2.5)}" ry="5.5" fill="${skin}" ${stk(5)}/>`;
  else if (giro > 0.25 && !semBola) tras += `<ellipse cx="${f1(narizX)}" cy="14" rx="${f1(6 + giro * 5)}" ry="8.5" fill="${skin}" ${stk(5.5)}/>`;
  // cabelo de trás
  if (c.hairType === 'short') tras += `<path transform="translate(0 -12) skewX(${f1(f.cabelo || 0)}) translate(0 12)" d="M ${f1(-58)} 6 C -76 -64 -30 -84 8 -80 C 40 -82 62 -62 60 -24 L -40 -20 Z" fill="${c.hair}" ${stk(6)}/>`;
  if (c.hairType === 'cloth') tras += `<path d="M -66 -10 C -74 -84 70 -92 64 -22 C 52 10 30 44 -30 78 C -70 70 -80 30 -66 -10 Z" fill="${c.cloth}" ${stk(6)}/>`;
  // rosto
  g += `<ellipse cx="0" cy="0" rx="${R - 2}" ry="${R + 2}" fill="${skin}" ${stk(6)}/>`;
  if (EST.rosto === 1 && giro > 0.25) g += `<ellipse cx="${f1(narizX - 3)}" cy="15" rx="${f1(3.5 + giro * 3)}" ry="5" fill="${skin}"/>`;
  else if (EST.rosto === 2) g += `<path d="M ${f1(cx + 3 + giro * 8)} 6 q ${f1(7 + giro * 3)} 9 ${f1(-2)} 13" fill="none" stroke="${esc}" stroke-width="4.5" stroke-linecap="round"/>`;
  else if (giro > 0.25 && !semBola) g += `<ellipse cx="${f1(narizX - 3)}" cy="14" rx="${f1(4.5 + giro * 4.5)}" ry="6.5" fill="${skin}"/>`;
  // orelha
  const ox = -(52 - giro * 26);
  // (a orelha é desenhada no fim, por cima da barba e do cabelo)
  // barba (por baixo dos olhos e da boca)
  if (c.beard) {
    const L = c.beardLen || 10, bc = c.beardCol || c.hair;
    // a barba segue o contorno do rosto (mesma elipse, mais comprida embaixo) e nasce na orelha, em qualquer giro da cabeça
    const brx = R - 1, bry = R + 3 + L, x0 = Math.max(-brx * 0.985, ox - 20), y0 = bry * Math.sqrt(1 - (x0 / brx) ** 2), x1 = brx * 0.995, y1 = bry * Math.sqrt(1 - 0.995 ** 2), kf = 1 - giro * 0.45;
    g += `<path d="M ${f1(ox - 2)} 12 Q ${f1(x0 - 2)} ${f1(Math.min(y0, 16))} ${f1(x0)} ${f1(y0)} A ${f1(brx)} ${f1(bry)} 0 0 0 ${f1(x1)} ${f1(y1)} Q ${f1(cx + 40 * kf + 8)} 26 ${f1(cx + 22 * kf)} 21 Q ${f1(cx + 10 * kf)} 17 ${f1(cx + 2)} 19 Q ${f1(cx - 14)} 22 ${f1(lerp(ox, cx, 0.42))} 24 Q ${f1(ox + 10)} 27 ${f1(ox - 2)} 12 Z" fill="${bc}" ${stk(5.5)}/>`;
  }
  if (c.luzPele) g += `<ellipse cx="0" cy="0" rx="${R - 4}" ry="${R}" fill="url(#dcLuzCab)"/>`;
  // rubor
  if (c.rubor !== false && !c.beard && EST.rosto !== 2 && EST.rosto !== 4) g += `<ellipse cx="${f1(cx - 30 * (1 - giro * 0.3))}" cy="24" rx="12" ry="8" fill="#E8866A" opacity="${EST.rosto === 1 || EST.rosto === 3 ? 0.24 : 0.4}"/>` + (giro < 0.8 ? `<ellipse cx="${f1(cx + 30 * (1 - giro * 0.75))}" cy="24" rx="${f1(11 * (1 - giro * 0.6))}" ry="8" fill="#E8866A" opacity="0.4"/>` : '');
  // olhos
  const lk = f.olhar || [0, 0], pisc = f.piscar || 0, arreg = f.arreg || 0;
  const olho = (lado) => {
    const perto = lado < 0, k = perto ? 1 - giro * 0.12 : 1 - giro * 0.62;
    if (!perto && giro > 0.92) return '';
    const ex = cx + lado * 22 * (perto ? 1 - giro * 0.1 : 1 - giro * 0.55), ey = -6;
    const rx = 6.4 * k, ry = 9 * (1 - pisc * 0.9);
    let s = '';
    if (EST.rosto === 3) {
      if (pisc > 0.85) return `<path d="M ${f1(ex - 10 * k)} ${f1(ey)} q ${f1(10 * k)} 6 ${f1(20 * k)} 0" fill="none" ${stk(4.5)}/>`;
      const px = ex + lk[0] * 5 * k, py = ey + lk[1] * 4;
      return `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(8.2 * k * (1 + arreg * 0.14))}" ry="${f1(11.5 * (1 - pisc * 0.9) * (1 + arreg * 0.2))}" fill="#1F1614"/><circle cx="${f1(px + 2.6 * k)}" cy="${f1(py - 4)}" r="${f1(3 * k)}" fill="#fff"/><circle cx="${f1(px - 2.2 * k)}" cy="${f1(py + 4)}" r="${f1(1.4 * k)}" fill="#fff" opacity="0.7"/>`;
    }
    if (EST.rosto === 2 || EST.rosto === 4) {
      const gr = c.beard && EST.rosto === 4 ? 0.82 : 1, bw = (11.5 + arreg * 4) * k * gr, bh = (13 + arreg * 5) * (1 - pisc * 0.9) * gr, ix = ex + lk[0] * 4.5 * k + 1.5 * k, iy = ey + lk[1] * 3.5 + 1;
      if (pisc > 0.85) return `<path d="M ${f1(ex - 10 * k)} ${f1(ey)} q ${f1(10 * k)} 6 ${f1(20 * k)} 0" fill="none" ${stk(4.5)}/>`;
      return `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(bw)}" ry="${f1(bh)}" fill="#FFFDF6" ${stk(4)}/><ellipse cx="${f1(ix)}" cy="${f1(iy)}" rx="${f1(7 * k)}" ry="${f1(Math.min(8.2, bh - 1.5))}" fill="${c.iris || '#6B4226'}"/><ellipse cx="${f1(ix)}" cy="${f1(iy)}" rx="${f1(3.8 * k)}" ry="${f1(Math.min(4.6, bh - 2))}" fill="#1F1614"/><circle cx="${f1(ix + 2.6 * k)}" cy="${f1(iy - 3.2)}" r="${f1(2.2 * k)}" fill="#fff"/>`;
    }
    if (arreg > 0.02) s += `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1((11 + arreg * 5) * k)}" ry="${f1((12 + arreg * 6) * (1 - pisc * 0.9))}" fill="#FDFBF5" ${stk(3.5)}/>`;
    if (pisc > 0.85) return s + `<path d="M ${f1(ex - 9 * k)} ${f1(ey)} q ${f1(9 * k)} 6 ${f1(18 * k)} 0" fill="none" ${stk(4.5)}/>`;
    s += `<ellipse cx="${f1(ex + lk[0] * 5 * k)}" cy="${f1(ey + lk[1] * 4)}" rx="${f1(rx * (1 - arreg * 0.2))}" ry="${f1(ry * (1 - arreg * 0.25))}" fill="#1F1614"/><circle cx="${f1(ex + lk[0] * 5 * k + 2 * k)}" cy="${f1(ey + lk[1] * 4 - 3)}" r="${f1(2.1 * k)}" fill="#fff"/>`;
    return s;
  };
  g += olho(-1) + olho(1);
  // sobrancelhas: [inclinação (positivo = bravo), altura (positivo = sobe)]
  const sb = f.sobr || [0, 0], bcor = c.browCol || shade(c.hair || '#2A1D16', 0.7);
  const sobr = (lado) => {
    const perto = lado < 0, k = perto ? 1 : 1 - giro * 0.6;
    if (!perto && giro > 0.92) return '';
    const ex = cx + lado * 22 * (perto ? 1 - giro * 0.1 : 1 - giro * 0.55), ey = -27 - sb[1] * 9 - arreg * 6, w = 13 * k, inc = sb[0] * 8;
    return `<path d="M ${f1(ex - w)} ${f1(ey + (lado < 0 ? -inc : inc))} Q ${f1(ex)} ${f1(ey - 4)} ${f1(ex + w)} ${f1(ey + (lado < 0 ? inc : -inc))}" fill="none" stroke="${bcor}" stroke-width="${f1(c.browW || 7.5)}" stroke-linecap="round"/>`;
  };
  g += sobr(-1) + sobr(1);
  // boca
  const mx = cx + giro * 6, my = 34, ab = f.abre || 0, mw = 15 * (1 - giro * 0.35), tipo = f.boca || 'reta';
  if (c.beard) g += `<path d="M ${f1(mx - mw - 9)} ${f1(my - 1)} Q ${f1(mx - mw * 0.5)} ${f1(my - 15)} ${f1(mx)} ${f1(my - 8)} Q ${f1(mx + mw * 0.5)} ${f1(my - 15)} ${f1(mx + mw + 9)} ${f1(my - 1)} Q ${f1(mx)} ${f1(my + 5)} ${f1(mx - mw - 9)} ${f1(my - 1)} Z" fill="${shade(c.beardCol || c.hair, 1.5)}" ${stk(4)}/>`;
  const myb = c.beard ? my + 9 : my;
  if (ab > 0.06) {
    // boca aberta: uma forma só (reta em cima, redonda embaixo), dentes em faixa colada no alto e língua no fundo, tudo dentro do contorno
    const w = mw * (0.82 + ab * 0.3), h = 5 + ab * 16, top = myb - 3, boca = `M ${f1(mx - w)} ${f1(top)} Q ${f1(mx)} ${f1(top - 2.5)} ${f1(mx + w)} ${f1(top)} C ${f1(mx + w)} ${f1(top + h * 0.95)} ${f1(mx + w * 0.5)} ${f1(top + h)} ${f1(mx)} ${f1(top + h)} C ${f1(mx - w * 0.5)} ${f1(top + h)} ${f1(mx - w)} ${f1(top + h * 0.95)} ${f1(mx - w)} ${f1(top)} Z`;
    const dh = Math.min(5.5, h * 0.3);
    g += `<path d="${boca}" fill="#3A1418"/>` +
      (ab > 0.5 ? `<ellipse cx="${f1(mx)}" cy="${f1(top + h * 0.8)}" rx="${f1(w * 0.46)}" ry="${f1(h * 0.17)}" fill="#C4525A"/>` : '') +
      (tipo === 'dentes' || ab > 0.3 ? `<path d="M ${f1(mx - w * 0.84)} ${f1(top + 0.5)} Q ${f1(mx)} ${f1(top - 2)} ${f1(mx + w * 0.84)} ${f1(top + 0.5)} L ${f1(mx + w * 0.74)} ${f1(top + dh)} Q ${f1(mx)} ${f1(top + dh + 1.5)} ${f1(mx - w * 0.74)} ${f1(top + dh)} Z" fill="#FDFBF5"/>` : '') +
      `<path d="${boca}" fill="none" ${stk(4.5)}/>`;
  }
  else { const cv = tipo === 'sorri' ? 8 : tipo === 'triste' ? -7 : (f.curva || 0) * 8; g += `<path d="M ${f1(mx - mw)} ${f1(myb)} Q ${f1(mx)} ${f1(myb + cv)} ${f1(mx + mw)} ${f1(myb)}" fill="none" stroke="${c.beard ? shade(c.beardCol || c.hair, 2.2) : OL}" stroke-width="5" stroke-linecap="round"/>`; }
  // cabelo da frente
  if (c.hairType === 'short') {
    const fx = cx * 0.9, hi = shade(c.hair, 1.3);
    g += `<g transform="translate(0 -12) skewX(${f1(f.cabelo || 0)}) translate(0 12)">`;
    g += `<path d="M -62 2 C -74 -40 -60 -74 -30 -80 C -22 -92 4 -92 12 -82 C 36 -88 62 -66 60 -30 C 60 -22 58 -16 56 -12 C 52 -34 ${f1(fx + 40)} -46 ${f1(fx + 26)} -42 C ${f1(fx + 22)} -30 ${f1(fx + 6)} -30 ${f1(fx - 2)} -42 C ${f1(fx - 10)} -30 ${f1(fx - 28)} -30 ${f1(fx - 36)} -42 C ${f1(ox + 26)} -38 ${f1(ox + 10)} -26 ${f1(ox + 4)} -8 C ${f1(ox - 2)} -4 -58 0 -62 2 Z" fill="${c.hair}" ${stk(6)}/>` +
      `<path d="M -42 -56 Q -14 -76 22 -66 M -50 -34 Q -44 -50 -30 -56" fill="none" stroke="${hi}" stroke-width="6" stroke-linecap="round" opacity="0.75"/></g>`;
  }
  if (c.hairType === 'cloth') g += `<path d="M -62 -4 C -72 -78 68 -86 60 -24 C 30 -44 -20 -46 ${f1(ox + 8)} -22 C ${f1(ox)} -8 -56 -2 -62 -4 Z" fill="${c.cloth}" ${stk(6)}/><path d="M -62 -22 C -30 -50 30 -52 60 -30" fill="none" stroke="${c.band}" stroke-width="9" stroke-linecap="round"/>`;
  // luz
  if (!c.luzPele) g += `<ellipse cx="0" cy="0" rx="${R - 4}" ry="${R}" fill="url(#dcLuzCab)"/>`;
  if (!c.semOrelha && c.hairType !== 'cloth') g += `<ellipse cx="${f1(ox)}" cy="6" rx="${f1(11 + giro * 3)}" ry="15" fill="${skin}" ${stk(5)}/><path d="M ${f1(ox - 3)} 2 q 5 4 1 10" fill="none" stroke="${esc}" stroke-width="3.5" stroke-linecap="round"/>`;
  return { tras, frente: g };
}
// capacete de bronze de Golias (17:5), de três quartos: domo, aba, guarda do nariz e do rosto
const elmoGoliasC = (giro = 0.55) => {
  return `<path d="M -66 -34 L -66 16 Q -56 30 -44 20 L ${f1(-40 + giro * 8)} -34 Z" fill="#9A6A2A" ${stk(5.5)}/>` +
    `<path d="M -68 -36 C -80 -122 78 -126 66 -40 Q 0 -62 -68 -36 Z" fill="url(#dcBronze)" ${stk(6)}/>` +
    `<path d="M -70 -52 Q 0 -78 68 -54 L 67 -36 Q 0 -60 -69 -32 Z" fill="#7E5420" ${stk(4.5)}/>` + [-48, -22, 6, 34, 54].map((x) => `<circle cx="${x}" cy="${f1(-52 - (1 - Math.abs(x) / 70) * 11)}" r="3.8" fill="#F8E2AE"/>`).join('') +
    `<path d="M -16 -116 Q 0 -138 16 -116 L 12 -104 L -12 -104 Z" fill="#B8843A" ${stk(4.5)}/><path d="M -44 -94 Q -8 -114 30 -104" fill="none" stroke="#FFF0C8" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`;
};
const capIsrC = (cor = '#7A5634') => `<path d="M -64 -16 C -72 -98 70 -102 62 -20 Q 0 -44 -64 -16 Z" fill="${cor}" ${stk(6)}/><path d="M -62 -26 Q 0 -52 60 -30" fill="none" stroke="${shade(cor, 0.7)}" stroke-width="7" stroke-linecap="round"/>`;
function capFilC(cor = '#B23A3A') {
  let g = '';
  for (let i = -4; i <= 4; i++) g += `<g transform="rotate(${i * 10} 0 -20)"><path d="M -6 -34 L -8 -108 Q 0 -118 8 -108 L 6 -34 Z" fill="#EFE5CF" ${stk(3.5)}/></g>`;
  return g + `<path d="M -66 -20 C -62 -48 60 -50 64 -22 L 62 -8 C 30 -28 -30 -28 -64 -6 Z" fill="${cor}" ${stk(5)}/>` + [-36, -12, 12, 36].map((x) => `<circle cx="${x}" cy="-28" r="4" fill="#E4B750"/>`).join('');
}

// ---------------------------------------------------------------------- o ator
// o: x, y, s, dir (1 olha para a direita, -1 para a esquerda), c (personagem), pose (ver POSE), rosto {…},
//    tipo: 'tunica' (curta, pernas de fora) | 'longa' | 'guerreiro' (couraça de escamas) | 'soldado' (colete de couro)
//    medidas: alt (multiplica as pernas e o tronco), larg (ombros), cab (tamanho da cabeça)
//    propN / propT: (x, y, ângulo do antebraço) => svg na mão da frente / de trás; propAtras: o objeto fica atrás da luva
//    extra: { costas, cintura, cabeca } svg a mais; sombra: false tira a sombra do chão; costas: true = visto de costas
function ator(o) {
  const c = o.c, s = o.s || 1, dir = o.dir || 1, P = o.pose || POSE.pe;
  // vida: quem está parado nunca fica congelado (peso que muda de leve, cabeça que acompanha) e todo mundo pisca
  const sem = (o.x || 0) * 0.013 + (o.id ? o.id.charCodeAt(0) : 0), vivo = o.vivo === false ? 0 : 1;
  const tp = (AGORA + sem * 1.7) % (3.1 + (sem % 1.9)), piscaSo = tp < 0.14 ? Math.sin((tp / 0.14) * Math.PI) : 0;
  const rosto = { cabelo: P.cabelo || 0, ...(o.rosto || {}), piscar: Math.max((o.rosto && o.rosto.piscar) || 0, piscaSo * vivo) };
  const alt = o.alt || 1, larg = o.larg || 1, kc = o.cab || 1, tipo = o.tipo || 'tunica';
  const COXA = 104 * alt, CANELA = 104 * alt, TRONCO = 150 * alt, BR1 = 78 * alt * (o.braco || 1), BR2 = 76 * alt * (o.braco || 1);
  const fem = o.fem ? 1 : 0;                              // corpo de mulher: ombro e braço finos, cintura alta e marcada, saia aberta
  const wPerna = 30 * larg, wBraco = 25 * larg * (fem ? 0.82 : 1);
  const q = P.quadril || [0, 0], HIP = [q[0], -(COXA + CANELA) * 0.985 - 14 + q[1]];
  const resp = o.resp === false ? 0 : Math.sin(AGORA * 1.9 + (o.x || 0) * 0.013) * 1.8 * alt;
  const tr = (P.tronco || 0) + Math.sin(AGORA * 0.9 + sem) * 0.7 * vivo, up = rot2(0, -TRONCO, tr), CH = [HIP[0] + up[0], HIP[1] + up[1] + resp];           // base do pescoço
  const om = 34 * larg * (fem ? 0.8 : 1), OMB_N = [CH[0] - om * 0.75, CH[1] + 20], OMB_T = [CH[0] + om * 0.95, CH[1] + 18];
  const robe = c.robe, sombraRobe = shade(robe, 0.78);
  // pernas
  const perna = (pe, hx) => { const alvo = [pe[0], -14 + pe[1]]; const r = ik2(hx, HIP[1], alvo[0], alvo[1], COXA, CANELA, -1); return { j: r.j, t: r.t, ang: pe[2] || 0, h: [hx, HIP[1]] }; };
  const LN = perna(P.peN || [-22, 0, 0], HIP[0] - 12 * larg), LT = perna(P.peT || [26, 0, 0], HIP[0] + 14 * larg);
  const pele = c.skin, calca = o.pernaCor || pele;
  const ksap = Math.min(1.5, wPerna / 30), solaC = shade(c.shoe || '#5A3A22', 0.62);
  const sapato = (L) => `<g transform="translate(${f1(L.t[0])} ${f1(L.t[1])}) rotate(${f1(L.ang)}) scale(${r3(ksap)} 1)"><path d="M -20 -17 L 14 -17 Q 16 -9 27 -6 Q 47 -2 47 8 Q 47 14 39 14 L -14 14 Q -24 14 -23 3 Z" fill="${c.shoe || '#5A3A22'}" ${stk(5.5)}/><path d="M -20 10 L 44 10" stroke="${solaC}" stroke-width="5" stroke-linecap="round"/></g>`;
  const fimPerna = (L) => { const e = Math.max(0, (wPerna - 30) * 0.62), dx = L.j[0] - L.t[0], dy = L.j[1] - L.t[1], d = Math.hypot(dx, dy) || 1; return [L.t[0] + (dx / d) * e, L.t[1] + (dy / d) * e]; };
  const desPerna = (L, tras) => membro([L.h, L.j, fimPerna(L)], wPerna, tras ? shade(calca, 0.82) : calca) + (o.caneleira ? `<g transform="translate(${f1(L.t[0])} ${f1(L.t[1])}) rotate(${f1((Math.atan2(L.j[1] - L.t[1], L.j[0] - L.t[0]) * 180) / Math.PI + 90)})"><path d="M ${f1(-wPerna * 0.62)} -22 L ${f1(-wPerna * 0.55)} ${f1(-CANELA * 0.78)} Q 0 ${f1(-CANELA * 0.9)} ${f1(wPerna * 0.62)} ${f1(-CANELA * 0.78)} L ${f1(wPerna * 0.66)} -22 Z" fill="url(#dcBronze)" ${stk(5)}/><path d="M 4 -30 L 4 ${f1(-CANELA * 0.7)}" stroke="#FFF0C8" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g>` : '') + sapato(L);
  // braços
  const braco = (B, S, ladoDobra) => {
    let J, T;
    if (B && B.to) { const r = ik2(S[0], S[1], B.to[0], B.to[1], BR1, BR2, B.dobra ?? ladoDobra); J = r.j; T = r.t; }
    else { const a = (B && B.ang) || [0, 10]; const u = rot2(0, BR1, -a[0]), v = rot2(0, BR2, -a[1]); J = [S[0] + u[0], S[1] + u[1]]; T = [J[0] + v[0], J[1] + v[1]]; }
    return { S, J, T, ang: (Math.atan2(T[1] - J[1], T[0] - J[0]) * 180) / Math.PI };
  };
  const AN = braco(P.brN, OMB_N, 1), AT = braco(P.brT, OMB_T, 1);
  const manga = c.sleeve || robe;
  const desBraco = (A, tras, prop, propAtras) => {
    const cm = tras ? shade(manga, 0.8) : manga, cp = tras ? shade(pele, 0.85) : pele;
    const meio = [lerp(A.J[0], A.T[0], 0.12), lerp(A.J[1], A.T[1], 0.12)];
    const p = prop ? prop(A.T[0], A.T[1], A.ang) : '';
    const luva = `<circle cx="${f1(A.T[0])}" cy="${f1(A.T[1])}" r="${f1(wBraco * 0.66)}" fill="${cp}" ${stk(5.5)}/>`;
    return membro([meio, A.T], wBraco * 0.86, cp) + (o.braceira ? membro([[lerp(A.J[0], A.T[0], 0.3), lerp(A.J[1], A.T[1], 0.3)], [lerp(A.J[0], A.T[0], 0.78), lerp(A.J[1], A.T[1], 0.78)]], wBraco * 0.95, '#B8843A', { sombra: false }) : '') +
      membro([A.S, A.J, meio], wBraco * 1.08, cm) + (propAtras ? p + luva : luva + p);
  };
  // tronco e roupa
  const kCin = fem ? 0.34 : 0.08, cintura = [HIP[0] + up[0] * kCin, HIP[1] + up[1] * kCin];
  const wq = (fem ? 31 : 46) * larg, wo = (fem ? 44 : 52) * larg;
  const barra = tipo === 'longa' ? COXA + CANELA * 0.7 : tipo === 'guerreiro' ? COXA * 0.72 : COXA * 0.92;
  // a barra acompanha as pernas: ponto da perna na altura da barra
  const naPerna = (L, d) => { const k = clamp(d / COXA); return d <= COXA ? [lerp(L.h[0], L.j[0], k), lerp(L.h[1], L.j[1], k)] : [lerp(L.j[0], L.t[0], (d - COXA) / CANELA), lerp(L.j[1], L.t[1], (d - COXA) / CANELA)]; };
  const bN = naPerna(LN, barra), bT = naPerna(LT, barra);
  const bxF = Math.max(bN[0], bT[0]) + wPerna * 0.9 + (tipo === 'longa' ? 14 + fem * 16 : 6), bxB = Math.min(bN[0], bT[0]) - wPerna * 0.9 - (tipo === 'longa' ? 14 + fem * 16 : 6);
  const by = Math.max(bN[1], bT[1], HIP[1] + barra * 0.8) + 6, vento = ((o.vento || 0) + (P.vento || 0)) * 16;
  const nx = rot2(1, 0, tr);       // eixo "frente" do tronco
  const oF = [CH[0] + nx[0] * wo, CH[1] + nx[1] * wo + 16], oB = [CH[0] - nx[0] * wo * 0.9, CH[1] - nx[1] * wo * 0.9 + 18];
  const qF = [cintura[0] + wq, cintura[1]], qB = [cintura[0] - wq, cintura[1]];
  const corpoD = `M ${f1(oB[0])} ${f1(oB[1])} Q ${f1(CH[0])} ${f1(CH[1] - 6)} ${f1(oF[0])} ${f1(oF[1])} Q ${f1(qF[0] + 10)} ${f1(lerp(oF[1], qF[1], 0.55))} ${f1(qF[0])} ${f1(qF[1])} Q ${f1(lerp(qF[0], bxF, 0.7))} ${f1(lerp(qF[1], by, 0.5))} ${f1(bxF)} ${f1(by)} Q ${f1((bxF + bxB) / 2 - vento)} ${f1(by + 12)} ${f1(bxB - vento)} ${f1(by - 2)} Q ${f1(lerp(qB[0], bxB, 0.6) - vento * 0.4)} ${f1(lerp(qB[1], by, 0.5))} ${f1(qB[0])} ${f1(qB[1])} Q ${f1(qB[0] - 6)} ${f1(lerp(oB[1], qB[1], 0.5))} ${f1(oB[0])} ${f1(oB[1])} Z`;
  let corpo = `<path d="${corpoD}" fill="${robe}" ${stk(6)}/>`;
  const cid = 'dcc' + (o.id || Math.round(o.x * 7 + o.y * 3 + s * 100));
  let det = '';
  if (tipo === 'guerreiro') {
    // couraça de escamas do ombro até o quadril, saiote de tiras
    det += `<path d="M ${f1(oB[0] - 4)} ${f1(oB[1] - 4)} Q ${f1(CH[0])} ${f1(CH[1] - 12)} ${f1(oF[0] + 4)} ${f1(oF[1] - 4)} L ${f1(qF[0] + 6)} ${f1(qF[1] + 10)} L ${f1(qB[0] - 6)} ${f1(qB[1] + 10)} Z" fill="url(#dcEscamas)" ${stk(5.5)}/>`;
    for (let i = 0; i < 5; i++) { const k = i / 4, x0 = lerp(qB[0] - 4, qF[0] - 14, k), x1 = lerp(bxB - vento + 4, bxF - 22, k); det += `<path d="M ${f1(x0)} ${f1(qF[1] + 8)} L ${f1(x0 + 20)} ${f1(qF[1] + 8)} L ${f1(x1 + 22)} ${f1(by - 4)} L ${f1(x1)} ${f1(by - 4)} Z" fill="${i % 2 ? '#7A4A2A' : '#8E5A34'}" ${stk(4)}/>`; }
    det += `<path d="M ${f1(qB[0] - 8)} ${f1(qB[1] - 4)} L ${f1(qF[0] + 8)} ${f1(qF[1] - 4)} L ${f1(qF[0] + 8)} ${f1(qF[1] + 14)} L ${f1(qB[0] - 8)} ${f1(qB[1] + 14)} Z" fill="#5A3A22" ${stk(4.5)}/><circle cx="${f1(cintura[0] + 12)}" cy="${f1(cintura[1] + 5)}" r="9" fill="url(#dcBronze)" ${stk(3.5)}/>`;
  } else {
    // dobras da túnica e a faixa na cintura
    det += `<path d="M ${f1(lerp(qB[0], qF[0], 0.3))} ${f1(qF[1] + 14)} Q ${f1(lerp(bxB, bxF, 0.3) - vento * 0.6)} ${f1(lerp(qF[1], by, 0.6))} ${f1(lerp(bxB, bxF, 0.28) - vento * 0.8)} ${f1(by - 4)} M ${f1(lerp(qB[0], qF[0], 0.7))} ${f1(qF[1] + 14)} Q ${f1(lerp(bxB, bxF, 0.72) - vento * 0.5)} ${f1(lerp(qF[1], by, 0.6))} ${f1(lerp(bxB, bxF, 0.7) - vento * 0.7)} ${f1(by - 2)}" fill="none" stroke="${sombraRobe}" stroke-width="5" stroke-linecap="round"/>`;
    det += `<path d="M ${f1(CH[0] - 16)} ${f1(CH[1] + 10)} Q ${f1(CH[0] + 8)} ${f1(CH[1] + 44)} ${f1(CH[0] + 30)} ${f1(CH[1] + 10)}" fill="none" stroke="${c.trim || sombraRobe}" stroke-width="6" stroke-linecap="round"/>`;
    if (tipo === 'soldado') det += `<path d="M ${f1(oB[0] + 4)} ${f1(oB[1] + 8)} Q ${f1(CH[0])} ${f1(CH[1])} ${f1(oF[0] - 4)} ${f1(oF[1] + 8)} L ${f1(qF[0] + 2)} ${f1(qF[1] - 6)} L ${f1(qB[0] - 2)} ${f1(qB[1] - 6)} Z" fill="${o.colete || '#8A6440'}" ${stk(5)}/><path d="M ${f1(lerp(oB[0], qB[0], 0.45))} ${f1(lerp(oB[1], qB[1], 0.45))} L ${f1(lerp(oF[0], qF[0], 0.45))} ${f1(lerp(oF[1], qF[1], 0.45))}" stroke="${shade(o.colete || '#8A6440', 0.7)}" stroke-width="5"/>`;
    det += `<path d="M ${f1(qB[0] - 5)} ${f1(qB[1] - 8)} L ${f1(qF[0] + 5)} ${f1(qF[1] - 8)} L ${f1(qF[0] + 6)} ${f1(qF[1] + 12)} L ${f1(qB[0] - 6)} ${f1(qB[1] + 12)} Z" fill="${c.sash || '#7A5634'}" ${stk(4.5)}/>`;
  }
  corpo += det + (o.extra && o.extra.cintura ? o.extra.cintura(cintura, { HIP, CH, oF, oB, qF, qB }) : '');
  corpo += `<clipPath id="${cid}"><path d="${corpoD}"/></clipPath><g clip-path="url(#${cid})"><rect x="${f1(Math.min(oB[0], bxB) - 30)}" y="${f1(CH[1] - 20)}" width="${f1(Math.max(oF[0], bxF) - Math.min(oB[0], bxB) + 60)}" height="${f1(by - CH[1] + 60)}" fill="url(#dcLuzCorpo)"/></g>`;
  // cabeça
  const hd = (c.cabeca || cabecaC)(c, rosto), HC = [CH[0] + up[0] * 0.02 + (P.cabX || 0), CH[1] - 54 * kc];
  const hg = (inner) => `<g transform="translate(${f1(HC[0])} ${f1(HC[1])}) rotate(${f1((P.cab || 0) + tr * 0.5 + Math.sin(AGORA * 0.7 + sem * 2.3) * 1.1 * vivo)} 0 ${f1(50 * kc)}) scale(${r3(kc)})">${inner}</g>`;
  const pescoco = membro([[CH[0], CH[1] + 8], [HC[0], HC[1] + 34 * kc]], 30 * larg, shade(pele, 0.9), { sombra: false });
  const ombreira = tipo === 'guerreiro' ? `<ellipse cx="${f1(OMB_N[0] - 4)}" cy="${f1(OMB_N[1] - 4)}" rx="${f1(21 * larg)}" ry="${f1(15 * larg)}" fill="url(#dcBronze)" ${stk(5)}/>` : '';
  const ombreiraT = tipo === 'guerreiro' ? `<ellipse cx="${f1(OMB_T[0] + 2)}" cy="${f1(OMB_T[1] - 4)}" rx="${f1(18 * larg)}" ry="${f1(14 * larg)}" fill="#9A6A2A" ${stk(5)}/>` : '';
  const ex = o.extra || {};
  let g = '';
  g += ex.costas ? ex.costas({ HIP, CH, OMB_N, OMB_T }) : '';
  g += desBraco(AT, true, o.propT, o.propAtras) + ombreiraT;
  g += desPerna(LT, true) + desPerna(LN, false);
  g += pescoco + corpo;
  g += hg(hd.tras + hd.frente + (ex.cabeca || ''));
  g += desBraco(AN, false, o.propN, o.propAtras) + ombreira;
  g += ex.frente ? ex.frente({ HIP, CH, AN, AT }) : '';
  const som = o.sombra === false ? '' : `<ellipse cx="${f1(o.x + (o.sombraDx || 0))}" cy="${f1(o.y + 4 * s)}" rx="${f1(120 * s * larg * (o.sombraK || 1))}" ry="${f1(22 * s)}" fill="url(#dcSombra)"/>`;
  if (o.id) ULT[o.id] = { cab: [o.x + dir * HC[0] * s, o.y + HC[1] * s], peito: [o.x + dir * CH[0] * s, o.y + (CH[1] + 60) * s], maoN: [o.x + dir * AN.T[0] * s, o.y + AN.T[1] * s], maoT: [o.x + dir * AT.T[0] * s, o.y + AT.T[1] * s], cint: [o.x + dir * cintura[0] * s, o.y + cintura[1] * s] };
  const giro = o.rot ? ` rotate(${f1(o.rot)} ${f1(o.rx || 0)} ${f1(o.ry || 0)})` : '';
  return som + `<g transform="translate(${f1(o.x)} ${f1(o.y)}) scale(${r3(s * dir * (1 - (P.esticar || 0) * 0.7))} ${r3(s * (1 + (P.esticar || 0)))})${giro}">${g}</g>`;
}
// ponto do ator no quadro
const ULT = {};
const doAtor = (o, px, py) => [o.x + (o.dir || 1) * px * (o.s || 1), o.y + py * (o.s || 1)];

// ---------------------------------------------------------------------- objetos na mão (x, y, ângulo do antebraço)
const lancaC = (o = {}) => (x, y) => {
  const ang = o.ang || 0, emb = o.emb ?? 190, cima = o.cima ?? 420, g1 = o.grossa ? 26 : 17, g2 = o.grossa ? 14 : 8, L = o.grossa ? 96 : 60;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><line x1="0" y1="${emb}" x2="0" y2="${-cima}" stroke="${OL}" stroke-width="${g1}" stroke-linecap="round"/><line x1="0" y1="${emb}" x2="0" y2="${-cima}" stroke="#7A5634" stroke-width="${g2}" stroke-linecap="round"/><line x1="${-g2 * 0.2}" y1="${emb - 6}" x2="${-g2 * 0.2}" y2="${-cima}" stroke="#A47A50" stroke-width="${f1(g2 * 0.3)}" stroke-linecap="round"/>` +
    `<path d="M ${-g2 * 1.5} ${-cima + 8} Q ${-g2 * 1.9} ${-cima - L * 0.45} 0 ${-cima - L} Q ${g2 * 1.9} ${-cima - L * 0.45} ${g2 * 1.5} ${-cima + 8} Z" fill="url(#dcFerro)" ${stk(5)}/><path d="M 0 ${-cima + 2} L 0 ${-cima - L * 0.8}" stroke="#5A6068" stroke-width="3"/></g>`;
};
const cajadoC = (o = {}) => (x, y) => {
  const ang = o.ang || 0, emb = o.emb ?? 190, cima = o.cima ?? 250;
  const d = `M 0 ${emb} L 0 ${-cima} C 0 ${-cima - 60} 60 ${-cima - 60} 56 ${-cima - 12}`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="${d}" fill="none" stroke="${OL}" stroke-width="21" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#8A6440" stroke-width="10" stroke-linecap="round"/></g>`;
};
// atiradeira (17:40): as duas cordas da mão até o couro; ang = direção das cordas (0 = para baixo, no quadro); borrao = arco do giro
const atiradeiraC = (ang = 0, pedra = true, len = 120, dir = 1) => (x, y) => {
  const r = radC(ang) * dir, ex = x + Math.sin(r) * len, ey = y + Math.cos(r) * len, nx = Math.cos(r) * 7, ny = -Math.sin(r) * 7;
  return `<path d="M ${f1(x)} ${f1(y)} L ${f1(ex - nx)} ${f1(ey - ny)} M ${f1(x)} ${f1(y)} L ${f1(ex + nx)} ${f1(ey + ny)}" stroke="${OL}" stroke-width="6.5" stroke-linecap="round"/><path d="M ${f1(x)} ${f1(y)} L ${f1(ex - nx)} ${f1(ey - ny)} M ${f1(x)} ${f1(y)} L ${f1(ex + nx)} ${f1(ey + ny)}" stroke="#8A6440" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="17" ry="11" transform="rotate(${f1((-r * 180) / Math.PI)} ${f1(ex)} ${f1(ey)})" fill="#8A6440" ${stk(4)}/>` + (pedra ? pedraC(ex, ey - 2, 0.5) : '');
};
// pedra lisa do riacho
const pedraC = (x, y, s = 1, rot = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)})"><ellipse rx="24" ry="17" fill="#A9A49A" ${stk(4.5 / Math.max(0.5, s))}/><path d="M -14 4 Q 0 14 16 5" fill="none" stroke="#7E796F" stroke-width="4" stroke-linecap="round"/><ellipse cx="-7" cy="-6" rx="9" ry="4.5" fill="#fff" opacity="0.6"/></g>`;
// bolsa de pastor a tiracolo: fundo (no corpo) e a frente (por cima da mão que entra)
const bolsaC = (abre = 0) => (cint, K) => `<path d="M ${f1(K.oB[0] + 14)} ${f1(K.oB[1] + 4)} L ${f1(cint[0] + 34)} ${f1(cint[1] + 20)}" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M ${f1(K.oB[0] + 14)} ${f1(K.oB[1] + 4)} L ${f1(cint[0] + 34)} ${f1(cint[1] + 20)}" stroke="#7A5634" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M ${f1(cint[0] - 6)} ${f1(cint[1] + 14)} L ${f1(cint[0] + 66)} ${f1(cint[1] + 14)} Q ${f1(cint[0] + 76)} ${f1(cint[1] + 70)} ${f1(cint[0] + 52)} ${f1(cint[1] + 90)} Q ${f1(cint[0] + 30)} ${f1(cint[1] + 100)} ${f1(cint[0] + 8)} ${f1(cint[1] + 90)} Q ${f1(cint[0] - 16)} ${f1(cint[1] + 70)} ${f1(cint[0] - 6)} ${f1(cint[1] + 14)} Z" fill="#8A6440" ${stk(5)}/>` +
  `<path d="M ${f1(cint[0] - 8)} ${f1(cint[1] + 16)} Q ${f1(cint[0] + 30)} ${f1(cint[1] + 44 - abre * 18)} ${f1(cint[0] + 68)} ${f1(cint[1] + 16)}" fill="#9C7350" ${stk(4.5)}/>`;

// ---------------------------------------------------------------------- personagens prontos
// Davi: rapaz ruivo, de túnica curta de pastor e bolsa a tiracolo
function daviC(o) {
  return ator({ id: 'dv', tipo: 'tunica', alt: 0.86, cab: 1.12, larg: 0.92, ...o, c: { ...DAVI_C, rubor: true, ...[{}, { skin: '#F2B580', hair: '#CC4A1E', robe: '#F4E6C2', sash: '#B4432A', trim: '#B4432A', shoe: '#7A4A28', iris: '#4E7A3A' }, { skin: '#F2B580', hair: '#CC4A1E', robe: '#E3A83C', sash: '#8E2F22', trim: '#8E2F22', shoe: '#7A4A28', iris: '#4E7A3A' }, { skin: '#F0C49A', hair: '#C4502A', robe: '#2F8F8C', sash: '#F0C23C', trim: '#F0C23C', shoe: '#7A4A28', iris: '#6B4226' }][EST.cor], ...(o.c || {}) }, extra: { cintura: o.bolsa === false ? null : bolsaC(o.bolsaAbre || 0), ...(o.extra || {}) } });
}
// Golias: muito mais alto, ombros largos, cabeça pequena para o corpo; capacete, couraça de escamas, caneleiras, espada na bainha
function goliasC(o) {
  const giro = (o.rosto && o.rosto.giro) ?? 0.5;
  const bainhaC = (cint) => (o.semBainha ? '' : `<g transform="translate(${f1(cint[0] - 30)} ${f1(cint[1] + 6)}) rotate(24)"><rect x="-11" y="0" width="22" height="150" rx="9" fill="#5A3A22" ${stk(4.5)}/><rect x="-11" y="118" width="22" height="32" rx="9" fill="url(#dcBronze)" ${stk(3.5)}/>` + (o.semEspada ? '' : `<rect x="-24" y="-12" width="48" height="14" rx="6" fill="url(#dcBronze)" ${stk(4)}/><rect x="-6" y="-52" width="12" height="42" rx="5" fill="#4A2E1C" ${stk(4)}/><circle cx="0" cy="-56" r="9" fill="url(#dcBronze)" ${stk(3.5)}/>`) + `</g>`);
  const dardo = ({ CH, HIP }) => `<g transform="translate(${f1(CH[0] - 30)} ${f1(CH[1] + 60)}) rotate(-32)"><line x1="0" y1="150" x2="0" y2="-230" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><line x1="0" y1="150" x2="0" y2="-230" stroke="#B8843A" stroke-width="8" stroke-linecap="round"/><path d="M -11 -224 L 0 -280 L 11 -224 Z" fill="url(#dcBronze)" ${stk(4.5)}/></g>`;
  return ator({ id: 'gl', tipo: 'guerreiro', alt: 1.5, larg: 1.62, cab: 1.5, braco: 0.92, caneleira: true, braceira: true, pernaCor: '#B37B50', sombraK: 1.5, ...o, c: { ...GOLIAS, skin: '#C08A5C', beardLen: 14, ...(EST.cor ? { skin: EST.cen ? '#BE8E66' : '#C98752', robe: '#8E2B22', sleeve: '#74231C', trim: '#E2B24A' } : {}), ...(o.c || {}) },
    rosto: { sobr: [0.8, 0], ...(o.rosto || {}) }, extra: { costas: o.semDardo ? null : dardo, cintura: bainhaC, cabeca: o.semElmo ? '' : elmoGoliasC(giro) + (o.naTesta ? o.naTesta(giro) : ''), ...(o.extra || {}) } });
}
function soldadoIsrC(o, i = 0) {
  return ator({ id: 'si' + i, tipo: 'soldado', colete: ['#8A6440', '#7A5634', '#9C7350'][i % 3], alt: 0.98 + (i % 3) * 0.03, ...o, c: { ...ISR(i), ...(o.c || {}) }, extra: { cabeca: capIsrC(['#7A5634', '#6B4A33', '#8A6440'][i % 3]), ...(o.extra || {}) } });
}
function soldadoFilC(o, i = 0) {
  return ator({ id: 'sf' + i, tipo: 'guerreiro', alt: 1.02, larg: 1.05, ...o, c: { ...FIL(i), ...(o.c || {}) }, extra: { cabeca: capFilC(['#B23A3A', '#2F5E7A', '#E4B750'][i % 3]), ...(o.extra || {}) } });
}

// ---------------------------------------------------------------------- cenário em camadas
// camada de mundo: k = quanto ela anda com a câmera (0 = céu parado, 1 = o chão dos atores, >1 = primeiro plano)
const camada = (k, svg, filtro) => ({ k, svg, filtro });
// camada dos atores (no chão, k = 1)
const atores = (svg) => camada(1, svg, EST.cor && !EST.cen ? 'dcViva' : undefined);
// monta as camadas para a câmera olhando o ponto (cx, cy) do mundo com zoom z; treme = [dx, dy]
function filmar(camadas, cx, cy, z, treme = [0, 0]) {
  let s = '';
  cx += (Math.sin(AGORA * 0.83) * 3.2 + Math.sin(AGORA * 2.1) * 1.1) / z; cy += (Math.cos(AGORA * 0.67) * 2.4 + Math.sin(AGORA * 1.7) * 0.9) / z; z *= 1 + Math.sin(AGORA * 0.5) * 0.004;
  for (const L of camadas) {
    if (!L || !L.svg) continue;
    const zk = 1 + (z - 1) * Math.min(1.25, L.k), px = 960 + (cx - 960) * L.k, py = 540 + (cy - 540) * L.k;
    s += `<g transform="translate(${f1(960 + treme[0] * L.k)} ${f1(540 + treme[1] * L.k)}) scale(${r3(zk)}) translate(${f1(-px)} ${f1(-py)})"${L.filtro ? ` filter="url(#${L.filtro})"` : ''}>${L.svg}</g>`;
  }
  return s;
}
// acabamento: vinheta, luz quente do sol e a sombra debaixo da legenda
const raiosC = (sol) => { let s = ''; for (let i = 0; i < 5; i++) { const a = 90 + (i - 2) * 24 + Math.sin(AGORA * 0.21 + i * 1.9) * 5 + (sol[0] > 960 ? 26 : -26), w = 7 + (i % 2) * 5, op = (0.3 + 0.1 * Math.sin(AGORA * 0.5 + i * 2.3)) * (EST.cor ? 0.55 : 1); s += `<path transform="translate(${f1(sol[0])} ${f1(sol[1])}) rotate(${f1(a - 90)})" d="M 0 0 L ${f1(-Math.tan(radC(w)) * 1700)} 1700 L ${f1(Math.tan(radC(w)) * 1700)} 1700 Z" fill="url(#dcRaio)" opacity="${r3(op)}"/>`; } return `<g filter="url(#dcBlur10)" style="mix-blend-mode:screen">${s}</g>`; };
const acabar = (svg, o = {}) => ({ svg: BONECO_DEFS + CINE_DEFS + (EST.cen ? `<g filter="url(#dcFunda)">${svg}</g>` : svg) + (o.sol && o.raios !== false ? raiosC(o.sol) + `<rect x="0" y="0" width="1920" height="1080" fill="url(#${o.sol[0] < 960 ? 'dcFriaE' : 'dcFriaD'})" style="mix-blend-mode:multiply"/>` : '') + (o.sol ? `<circle cx="${o.sol[0]}" cy="${o.sol[1]}" r="${o.sol[2] || 900}" fill="url(#dcSol)" opacity="${(o.sol[3] ?? 0.5) * (EST.cen ? 0.25 : EST.cor ? 0.45 : 1)}" style="mix-blend-mode:screen"/>` : '') +
  `<rect x="0" y="0" width="${W}" height="${H}" fill="${o.tom || '#F2B66A'}" opacity="${o.tomOp ?? 0.1}" style="mix-blend-mode:soft-light"/><rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="url(#dcVig)" opacity="${o.vig ?? 0.9}"/>` + (o.barras ? `<rect x="0" y="0" width="${W}" height="${f1(o.barras)}" fill="#0B0708"/><rect x="0" y="${f1(H - o.barras)}" width="${W}" height="${f1(o.barras)}" fill="#0B0708"/>` : ''), html: '' });

const _cache = {};
const memo = (k, f) => (_cache[k] ??= f());
// serras ao longe, em três tons, cada vez mais claras (névoa)
function serras(seed, y0, amp, cor, x0 = -2600, x1 = 4600) {
  const r = rng(seed); let d = `M ${x0} 1400 L ${x0} ${y0}`; let x = x0, y = y0;
  while (x < x1) { const dx = 180 + r() * 260, ny = y0 - r() * amp; d += ` Q ${f1(x + dx * 0.5)} ${f1(Math.min(y, ny) - r() * amp * 0.35)} ${f1(x + dx)} ${f1(ny)}`; x += dx; y = ny; }
  return `<path d="${d} L ${x1} 1400 Z" fill="${cor}"/>`;
}
// soldadinho ao longe (fileira na crista): corpo, cabeça, lança e um ponto de brilho
function tropaLonge(x0, x1, yf, n, seed, lado, o = {}) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + r() * 0.7) / n), y = yf(x) + r() * 10, h = (o.h || 46) * (0.9 + r() * 0.25);
    const cor = lado ? ['#3E5A72', '#6E3A30', '#4A4F66'][i % 3] : ['#6E5E46', '#7A6A4E', '#5E5240'][i % 3];
    const dx = o.dx ? o.dx(i) : 0, pula = o.pulo ? Math.abs(Math.sin(o.pulo + i * 1.7)) * 6 : 0;
    s += `<g transform="translate(${f1(x + dx)} ${f1(y - pula)})"><line x1="${lado ? -9 : 9}" y1="${f1(-h * 0.2)}" x2="${f1((lado ? -9 : 9) + (o.inclina || 0))}" y2="${f1(-h * 1.75)}" stroke="#3A2A22" stroke-width="2.6"/><path d="M ${-h * 0.2} 0 L ${-h * 0.17} ${f1(-h * 0.62)} Q 0 ${f1(-h * 0.78)} ${h * 0.17} ${f1(-h * 0.62)} L ${h * 0.2} 0 Z" fill="${cor}" stroke="#2A1D18" stroke-width="2.5"/><circle cx="0" cy="${f1(-h * 0.82)}" r="${f1(h * 0.19)}" fill="${lado ? '#C9A45A' : '#8A6440'}" stroke="#2A1D18" stroke-width="2.5"/><circle cx="${lado ? -6 : 6}" cy="${f1(-h * 0.28)}" r="${f1(h * 0.16)}" fill="${lado ? '#B8873E' : '#7A5634'}" stroke="#2A1D18" stroke-width="2.2"/></g>`;
  }
  return s;
}
// perfil das duas colinas do vale de Elá (mundo: Israel à esquerda, filisteus à direita; o fundo do vale em y ~ 690)
const morroE = (x) => 380 + 300 * E.sine(clamp((x + 700) / 1500));
const morroD = (x) => 380 + 300 * E.sine(clamp((2620 - x) / 1500));
const cristaC = (f, x0, x1, base = 1500, passo = 50) => { let d = `M ${x0} ${base}`; for (let x = x0; x <= x1; x += passo) d += ` L ${x} ${f1(f(x))}`; return d + ` L ${x1} ${base} Z`; };
// chão com textura: faixas de terra, pedrinhas, tufos de capim seco; horizonte em hz
function terreno(seed, hz, o = {}) {
  const r = rng(seed); let s = `<rect x="-3000" y="${hz - 110}" width="8000" height="112" fill="url(#dcChaoTopo)"/><rect x="-3000" y="${hz}" width="8000" height="1600" fill="url(#dcChao)"/>`;
  for (let i = 0; i < 26; i++) { const y = hz + 20 + Math.pow(r(), 1.6) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, w = 160 + r() * 420 * (0.4 + k); s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w * 0.5)} ${f1(-6 - r() * 8)} ${f1(w)} 0" fill="none" stroke="${r() > 0.5 ? '#B99C6A' : '#E4D2A8'}" stroke-width="${f1(3 + k * 5)}" stroke-linecap="round" opacity="${f1(0.35 + r() * 0.3)}"/>`; }
  for (let i = 0; i < (o.pedras ?? 34); i++) { const y = hz + 30 + Math.pow(r(), 1.4) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, w = 8 + k * 26 * (0.5 + r()); s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * 0.55)}" fill="${['#A49A88', '#B6AB96', '#8E8676'][i % 3]}" stroke="${OL}" stroke-width="${f1(1.6 + k * 2.4)}"/><ellipse cx="${f1(x + w * 0.2)}" cy="${f1(y + w * 0.6)}" rx="${f1(w * 1.1)}" ry="${f1(w * 0.22)}" fill="#3A2A1E" opacity="0.16"/>`; }
  for (let i = 0; i < (o.tufos ?? 30); i++) { const y = hz + 24 + Math.pow(r(), 1.3) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, h = 10 + k * 34; let t = ''; for (let j = -2; j <= 2; j++) t += `M 0 0 Q ${f1(j * h * 0.22)} ${f1(-h * 0.6)} ${f1(j * h * 0.42 + (o.vento || 0) * h * 0.2)} ${f1(-h * (1 - Math.abs(j) * 0.15))} `; s += `<path transform="translate(${f1(x)} ${f1(y)})" d="${t}" fill="none" stroke="${['#8C8A52', '#A39A5A', '#77774A'][i % 3]}" stroke-width="${f1(2.2 + k * 3)}" stroke-linecap="round"/>`; }
  return s;
}
// o riacho no fundo do vale (17:40)
const riachoC = () => `<path d="M -1600 742 C -900 720 -300 770 300 744 C 800 722 1100 772 1700 748 C 2300 726 2900 770 3600 744 L 3600 776 C 2900 804 2300 760 1700 784 C 1100 808 800 756 300 780 C -300 806 -900 754 -1600 778 Z" fill="#8FB6C8" ${stk(3.5)}/><path d="M -900 752 q 200 -10 380 6 M 200 762 q 260 -14 520 4 M 1500 764 q 240 -12 460 2 M 2500 756 q 200 -8 400 6" fill="none" stroke="#E4F1F5" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`;
// o vale de Elá em camadas. o: sol [x, y], tropas (padrão sim), fuga (0..1: os filisteus correm), grito (Israel avança), foco: 'perto' desfoca o fundo
function valeC(t, o = {}) {
  const sol = o.sol || [1480, 250], desf = o.foco === 'perto';
  LADO_SOL = sol[0] < 960 ? -1 : 1;
  const L = [];
  L.push(camada(0, `<rect x="-3000" y="-2000" width="8000" height="3400" fill="url(#${o.ceu || 'dcCeu'})"/>`));
  L.push(camada(0.04, `<circle cx="${sol[0]}" cy="${sol[1]}" r="620" fill="url(#dcSol)"/><circle cx="${sol[0]}" cy="${sol[1]}" r="46" fill="#FFFBEA"/>` + memo('nuv', () => [[300, 150, 1.5], [1100, 90, 1.1], [1900, 210, 1.7], [-500, 240, 1.2], [2700, 130, 1.3]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="0.85"><ellipse cx="0" cy="0" rx="150" ry="26" fill="#FFF8E8"/><ellipse cx="-60" cy="-16" rx="80" ry="24" fill="#FFF8E8"/><ellipse cx="50" cy="-22" rx="96" ry="30" fill="#FFFDF4"/></g>`).join(''))));
  L.push(camada(0.1, memo('serra1', () => serras(11, 520, 110, '#B9B7C6') + serras(12, 570, 80, '#C9C1BE')), desf ? 'dcBlur5' : null));
  L.push(camada(0.22, memo('serra2', () => serras(13, 610, 70, '#C4B49A') + `<rect x="-3000" y="560" width="8000" height="200" fill="url(#dcNevoa)" opacity="0.7"/>`), desf ? 'dcBlur5' : null));
  // as duas colinas com os exércitos (17:3)
  const fuga = o.fuga || 0, grito = o.grito || 0;
  const tropas = o.tropas === false ? '' : (o.parado === false || fuga || grito ? null : memo('tropas', () => 0)) || '';
  const tr = o.tropas === false ? '' :
    tropaLonge(-900, 560, morroE, 44, 5, 0, { h: 30, dx: grito ? (i) => grito * (300 + i * 14) : null, pulo: grito ? t * 9 : 0, inclina: grito ? 18 : 0 }) + tropaLonge(-940, 520, (x) => morroE(x) + 20, 40, 6, 0, { h: 34, dx: grito ? (i) => grito * (340 + i * 16) : null, pulo: grito ? t * 9 + 1 : 0, inclina: grito ? 20 : 0 }) +
    tropaLonge(1400, 2860, morroD, 44, 7, 1, { h: 30, dx: fuga ? (i) => fuga * (260 + i * 22) : null, pulo: fuga ? t * 11 : 0 }) + tropaLonge(1440, 2900, (x) => morroD(x) + 20, 40, 8, 1, { h: 34, dx: fuga ? (i) => fuga * (300 + i * 24) : null, pulo: fuga ? t * 11 + 2 : 0 });
  const tendasE = memo('tendasE', () => [[-760, 0.5], [-520, 0.42], [-1050, 0.56]].map(([x, s]) => tent(x, morroE(x) + 4, s, '#E2D2B0', '#BBA680', '#7A5634', OL)).join(''));
  const tendasD = memo('tendasD', () => [[2700, 0.5], [2460, 0.42], [2980, 0.56]].map(([x, s]) => tent(x, morroD(x) + 4, s, '#D2BEA6', '#A8927C', '#B23A3A', OL)).join(''));
  L.push(camada(0.55, tendasE + tendasD + `<path d="${cristaC(morroE, -2600, 960)}" fill="#C2AC7C" ${stk(5)}/><path d="${cristaC(morroD, 960, 4600)}" fill="#BCA474" ${stk(5)}/>` +
    memo('moitas', () => { const r = rng(40); let s = ''; for (let i = 0; i < 26; i++) { const lado = i % 2, x = lado ? 1300 + r() * 2200 : -1500 + r() * 2200, y = (lado ? morroD(x) : morroE(x)) + 50 + r() * 200; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(22 + r() * 26)}" ry="${f1(10 + r() * 8)}" fill="${['#8E8A5C', '#9A9862', '#7E7C52'][i % 3]}" stroke="${OL}" stroke-width="2.5" opacity="0.9"/>`; } return s; }) + tr +
    `<rect x="-3000" y="600" width="8000" height="140" fill="url(#dcNevoa)" opacity="0.55"/>`, desf ? 'dcBlur5' : null));
  // o fundo do vale
  L.push(camada(1, memo('terreno' + (o.semRiacho ? 0 : 1), () => terreno(21, 690, {}) + (o.semRiacho ? '' : riachoC())), null));
  return L;
}
// primeiro plano desfocado (pedras e capim nas bordas do quadro), para dar profundidade
const primeiroPlano = (seed = 3, o = {}) => camada(o.k || 1.5, memo('pp' + seed, () => { const r = rng(seed); let s = ''; for (let i = 0; i < 7; i++) { const x = -900 + i * 620 + r() * 300, y = 1150 + r() * 60, w = 120 + r() * 160; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * 0.55)}" fill="#6E5E48"/>`; for (let j = 0; j < 7; j++) s += `<path d="M ${f1(x + w + j * 16)} ${f1(y + 40)} q ${f1(-10 + j * 6)} ${f1(-120 - r() * 90)} ${f1(-30 + j * 14)} ${f1(-200 - r() * 80)}" fill="none" stroke="#6A6A3C" stroke-width="12" stroke-linecap="round"/>`; } return s; }), 'dcBlur10');
// poeira: n nuvens que sobem e abrem a partir de (x, y), de t0 em diante
function poC(t, t0, x, y, o = {}) {
  const n = o.n || 6, dur = o.dur || 1.4, R = o.r || 60, r = rng(o.seed || 1); let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = r(), b0 = r(), c0 = r(), p = prog(t, t0 + i * 0.03, t0 + dur * (0.7 + c0 * 0.5));
    if (p <= 0 || p >= 1) continue;
    const e = E.out(p), dx = (a0 - 0.5) * 2 * (o.abre || 3) * R * e + (o.vx || 0) * e, dy = -b0 * R * 1.3 * e - (o.sobe || 0) * e;
    s += `<circle cx="${f1(x + dx)}" cy="${f1(y + dy)}" r="${f1(R * (0.5 + e * (0.9 + c0)))}" fill="url(#dcPo)" opacity="${r3((1 - p) * (o.op || 0.8))}"/>`;
  }
  return s;
}
// tremor de câmera que morre: amplitude a partir de t0
const tremer = (t, t0, amp = 22, dur = 0.7) => { const p = prog(t, t0, t0 + dur); if (t < t0 || p >= 1) return [0, 0]; const k = amp * Math.pow(1 - p, 2); return [Math.sin(t * 71) * k, Math.cos(t * 57) * k]; };

// ---------------------------------------------------------------------- mais personagens
const coroaC = () => `<path d="M -50 -52 L -56 -96 L -30 -76 L -12 -104 L 6 -78 L 26 -104 L 40 -76 L 60 -94 L 54 -50 Q 0 -70 -50 -52 Z" fill="url(#jzGold)" ${stk(5)}/><circle cx="-12" cy="-72" r="5" fill="#BB515E"/><circle cx="26" cy="-72" r="5" fill="#2383E2"/>`;
// capa presa nos ombros, caindo pelas costas até a canela
const capaC = (cor, vento = 0) => ({ CH, HIP }) => `<path d="M ${f1(CH[0] + 26)} ${f1(CH[1] + 12)} L ${f1(CH[0] - 44)} ${f1(CH[1] + 14)} C ${f1(CH[0] - 84 - vento * 60)} ${f1(CH[1] + 120)} ${f1(HIP[0] - 96 - vento * 110)} ${f1(HIP[1] + 60)} ${f1(HIP[0] - 84 - vento * 150)} -34 L ${f1(HIP[0] + 30)} -40 Z" fill="${cor}" ${stk(6)}/><path d="M ${f1(CH[0] - 30)} ${f1(CH[1] + 60)} Q ${f1(HIP[0] - 56 - vento * 60)} ${f1(HIP[1] + 40)} ${f1(HIP[0] - 50 - vento * 100)} -44" fill="none" stroke="${shade(cor, 0.72)}" stroke-width="6" stroke-linecap="round"/>`;
// Saul: o mais alto de Israel (9:2), de coroa, couraça e capa
function saulC(o) {
  const giro = (o.rosto && o.rosto.giro) ?? 0.55;
  return ator({ id: 'sa', tipo: 'guerreiro', alt: 1.16, larg: 1.18, cab: 1.12, braceira: true, pernaCor: '#34507A', ...o, c: { ...SAUL, robe: '#34507A', ...(o.c || {}) }, extra: { costas: capaC('#7A2E4A', o.vento || 0), cabeca: coroaC(), ...(o.extra || {}) } });
}
function abnerC(o) {
  return ator({ id: 'ab', tipo: 'guerreiro', alt: 1.04, larg: 1.08, pernaCor: '#5E6B4C', ...o, c: { ...ABNER, ...(o.c || {}) }, extra: { costas: capaC('#3D6690', 0), cabeca: capIsrC('#5A3A22'), ...(o.extra || {}) } });
}
const jesseC = (o) => ator({ id: 'je', tipo: 'longa', alt: 0.94, ...o, c: { ...JESSE, rubor: false, ...(o.c || {}) } });
const samuelC = (o) => ator({ id: 'sm', tipo: 'longa', alt: 1.0, ...o, c: { ...SAMUEL, rubor: false, ...(o.c || {}) } });
const eliabeC = (o) => ator({ id: 'el', tipo: 'soldado', alt: 1.08, larg: 1.08, colete: '#7A5634', ...o, c: { ...ELIABE, ...(o.c || {}) }, extra: { cabeca: capIsrC('#6B4A33'), ...(o.extra || {}) } });
const irmaoC = (o, i = 0) => ator({ id: 'ir' + i, tipo: 'tunica', alt: 1.04 - i * 0.025, ...o, c: { ...IRMAO(i), ...(o.c || {}) } });
const pastorC = (o) => ator({ id: 'pa', tipo: 'longa', alt: 0.98, ...o, c: { ...PASTOR2, ...(o.c || {}) } });
const bordaoC = (emb = 200, cima = 150) => (x, y) => `<line x1="${f1(x)}" y1="${f1(y + emb)}" x2="${f1(x + 6)}" y2="${f1(y - cima)}" stroke="${OL}" stroke-width="20" stroke-linecap="round"/><line x1="${f1(x)}" y1="${f1(y + emb)}" x2="${f1(x + 6)}" y2="${f1(y - cima)}" stroke="#7A5634" stroke-width="9" stroke-linecap="round"/>`;
const escudoC = (r = 58, cor = '#8A6440', aro = '#5A3A22') => (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${cor}" ${stk(6)}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.72)}" fill="none" stroke="${aro}" stroke-width="6"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.2)}" fill="url(#dcBronze)" ${stk(4)}/>`;
const espadaC = (ang = 0, comp = 190) => (x, y) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"><path d="M -11 -22 L -9 ${-comp} L 0 ${-22 - comp} L 9 ${-comp} L 11 -22 Z" fill="url(#dcFerro)" ${stk(5)}/><rect x="-30" y="-26" width="60" height="14" rx="6" fill="url(#dcBronze)" ${stk(4)}/><rect x="-7" y="-14" width="14" height="36" rx="5" fill="#5A3A22" ${stk(4)}/></g>`;
// o escudeiro (17:7, 41): o escudo grande na frente do corpo
function escudeiroC(o) {
  const esc = ({ CH, HIP }) => `<g transform="translate(${f1(CH[0] + 62)} ${f1((CH[1] + HIP[1]) / 2 + 40)})"><path d="M -40 -190 Q 0 -206 40 -190 L 36 170 Q 0 184 -36 170 Z" fill="#8A6440" ${stk(6)}/><path d="M -22 -160 Q 0 -170 22 -160 L 20 140 Q 0 150 -20 140 Z" fill="none" stroke="#5A3A22" stroke-width="7"/><ellipse cx="0" cy="-10" rx="14" ry="26" fill="url(#dcBronze)" ${stk(4)}/></g>`;
  return ator({ id: 'es', tipo: 'guerreiro', alt: 1.0, ...o, c: { ...ESCUDEIRO, ...(o.c || {}) }, pose: { ...(o.pose || POSE.pe), brN: { to: [70, -250] }, brT: { to: [84, -210] } }, extra: { cabeca: capFilC('#2F5E7A'), frente: esc } });
}
// leão, urso e ovelha (de lado)
function leaoC(x, y, s = 1, o = {}) {
  const c = '#C9923E', jb = '#8A5A22', an = o.anda ?? 0;
  let g = [-130, 110].map((lx, i) => `<rect x="${lx - 20}" y="-70" width="40" height="74" rx="16" fill="${shade(c, 0.8)}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1 + 1.5) * 16)} ${lx} -64)"/>`).join('');
  g += `<path d="M -160 -100 C -220 -100 -246 -140 -230 -186" fill="none" ${stk(11)}/><path d="M -160 -100 C -220 -100 -246 -140 -230 -186" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="-230" cy="-192" r="13" fill="${jb}" ${stk(4)}/>`;
  g += `<path d="M -160 -90 C -170 -150 -60 -170 40 -160 C 110 -156 150 -120 150 -80 C 150 -40 100 -30 40 -34 C -40 -30 -150 -30 -160 -90 Z" fill="${c}" ${stk(6)}/>`;
  g += [-70, 60].map((lx, i) => `<rect x="${lx - 20}" y="-70" width="40" height="74" rx="16" fill="${c}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1) * 16)} ${lx} -64)"/>`).join('');
  g += `<circle cx="150" cy="-150" r="80" fill="${jb}" ${stk(6)}/><circle cx="120" cy="-196" r="16" fill="${jb}" ${stk(5)}/><ellipse cx="176" cy="-140" rx="50" ry="48" fill="${c}" ${stk(5)}/><ellipse cx="212" cy="-124" rx="24" ry="19" fill="#E8C98A" ${stk(4)}/><circle cx="182" cy="-154" r="6.5" fill="#1F1614"/><path d="M 164 -172 l 28 6" ${stk(6)}/><circle cx="232" cy="-130" r="7" fill="#3A2420"/>` + (o.ruge ? `<ellipse cx="212" cy="-106" rx="16" ry="${f1(6 + o.ruge * 12)}" fill="#3A1418" ${stk(3.5)}/>` : `<path d="M 198 -110 Q 212 -104 226 -112" fill="none" ${stk(4)}/>`);
  return `<ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(190 * s)}" ry="${f1(22 * s)}" fill="url(#dcSombra)"/>` + G(x, y + Math.abs(Math.sin(an)) * -6 * s, s * (o.flip ? -1 : 1), g, 0, s);
}
function ursoC(x, y, s = 1, o = {}) {
  const c = '#6B4A33', an = o.anda ?? 0, pe = o.empe || 0;
  let g = [-130, 110].map((lx, i) => `<rect x="${lx - 18}" y="-60" width="36" height="64" rx="14" fill="${shade(c, 0.78)}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1 + 1.5) * 14)} ${lx} -60)"/>`).join('');
  g += `<path d="M -170 -80 C -180 -190 -40 -214 60 -194 C 140 -180 170 -130 160 -80 C 150 -30 100 -24 40 -26 C -60 -22 -164 -20 -170 -80 Z" fill="${c}" ${stk(6)}/>`;
  g += [-70, 60].map((lx, i) => `<rect x="${lx - 18}" y="-60" width="36" height="64" rx="14" fill="${c}" ${stk(5)} transform="rotate(${f1(Math.sin(an + i * 3.1) * 14)} ${lx} -60)"/>`).join('');
  g += `<circle cx="140" cy="-210" r="19" fill="${c}" ${stk(5)}/><circle cx="160" cy="-152" r="64" fill="${c}" ${stk(6)}/><ellipse cx="210" cy="-138" rx="32" ry="24" fill="#9C7350" ${stk(4)}/><circle cx="170" cy="-166" r="6.5" fill="#1F1614"/><path d="M 152 -184 l 28 8" ${stk(6)}/><circle cx="236" cy="-144" r="8" fill="#1F1614"/>` + (o.ruge ? `<ellipse cx="214" cy="-122" rx="15" ry="${f1(5 + o.ruge * 11)}" fill="#3A1418" ${stk(3.5)}/>` : '');
  return `<ellipse cx="${f1(x)}" cy="${f1(y + 4)}" rx="${f1(200 * s)}" ry="${f1(24 * s)}" fill="url(#dcSombra)"/>` + `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(-pe * 38 * (o.flip ? -1 : 1))})">` + G(0, 0, s * (o.flip ? -1 : 1), g, 0, s) + `</g>`;
}
const ovelhaC = (x, y, s, t = 0, olha = 1) => `<ellipse cx="${f1(x)}" cy="${f1(y + 2)}" rx="${f1(70 * s)}" ry="${f1(12 * s)}" fill="url(#dcSombra)"/>` + sheep(x, y, s, t, olha);
const rebanho = (t, lista) => lista.map(([x, y, k, l], i) => ovelhaC(x, y + Math.sin(t * 1.3 + i) * 1.5, k, t + i, l || 1)).join('');

// ---------------------------------------------------------------------- mais cenários (em camadas, como o valeC)
const ceuC = (o = {}) => { const sol = o.sol || [1480, 250]; LADO_SOL = sol[0] < 960 ? -1 : 1; return [camada(0, `<rect x="-3000" y="-2000" width="8000" height="3400" fill="url(#${o.ceu || 'dcCeu'})"/>`), camada(0.04, (o.semSol ? '' : `<circle cx="${sol[0]}" cy="${sol[1]}" r="620" fill="url(#dcSol)"/><circle cx="${sol[0]}" cy="${sol[1]}" r="46" fill="#FFFBEA"/>`) + memo('nuv' + (o.ceu || ''), () => [[300, 150, 1.5], [1100, 90, 1.1], [1900, 210, 1.7], [-500, 240, 1.2], [2700, 130, 1.3]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="0.85"><ellipse cx="0" cy="0" rx="150" ry="26" fill="${o.nuvem || '#FFF8E8'}"/><ellipse cx="-60" cy="-16" rx="80" ry="24" fill="${o.nuvem || '#FFF8E8'}"/><ellipse cx="50" cy="-22" rx="96" ry="30" fill="${o.nuvem2 || '#FFFDF4'}"/></g>`).join('')))]; };
// pasto: morros verdes, capim; horizonte em hz
function pasto(seed, hz) {
  const r = rng(seed); let s = `<rect x="-3000" y="${hz}" width="8000" height="1600" fill="url(#dcPasto)"/>`;
  for (let i = 0; i < 24; i++) { const y = hz + 20 + Math.pow(r(), 1.6) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, w = 160 + r() * 420 * (0.4 + k); s += `<path d="M ${f1(x)} ${f1(y)} q ${f1(w * 0.5)} ${f1(-6 - r() * 8)} ${f1(w)} 0" fill="none" stroke="${r() > 0.5 ? '#7E9A56' : '#B4CC86'}" stroke-width="${f1(3 + k * 5)}" stroke-linecap="round" opacity="${f1(0.35 + r() * 0.3)}"/>`; }
  for (let i = 0; i < 46; i++) { const y = hz + 24 + Math.pow(r(), 1.3) * 520, k = (y - hz) / 520, x = -1400 + r() * 4800, h = 10 + k * 30; let t = ''; for (let j = -2; j <= 2; j++) t += `M 0 0 Q ${f1(j * h * 0.22)} ${f1(-h * 0.6)} ${f1(j * h * 0.42)} ${f1(-h * (1 - Math.abs(j) * 0.15))} `; s += `<path transform="translate(${f1(x)} ${f1(y)})" d="${t}" fill="none" stroke="${['#5E7E3E', '#6E8E4A', '#547238'][i % 3]}" stroke-width="${f1(2.2 + k * 3)}" stroke-linecap="round"/>`; }
  for (let i = 0; i < 14; i++) { const y = hz + 40 + Math.pow(r(), 1.4) * 500, k = (y - hz) / 520, x = -1400 + r() * 4800; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3 + k * 5)}" fill="${['#F4E9A8', '#F1F1F1', '#E8B0B0'][i % 3]}"/>`; }
  return s;
}
// vila de Belém no alto de um morro, ao longe
const vilaC = (x0, y0) => { let s = ''; for (let i = 0; i < 11; i++) { const x = x0 + i * 44 + (i % 3) * 8, h = 28 + ((i * 13) % 26); s += `<rect x="${x}" y="${f1(y0 - h)}" width="42" height="${h + 10}" fill="${i % 2 ? '#E8DAB8' : '#DCCBA6'}" stroke="${OL}" stroke-width="3"/><rect x="${x + 14}" y="${f1(y0 + 8 - h * 0.5)}" width="9" height="12" fill="#6E5E48"/>`; } return s; };
// campo de Belém (16:11; 17:15). o.ceu: 'dcCeu' | 'dcCeuTarde'; foco: 'perto'
function belemC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ ceu: o.ceu, sol: o.sol || [420, 230], nuvem: o.ceu === 'dcCeuTarde' ? '#FBE3C2' : null, nuvem2: o.ceu === 'dcCeuTarde' ? '#FFF0D8' : null });
  L.push(camada(0.1, memo('bserra', () => serras(31, 540, 90, '#A9BCC4') + serras(32, 590, 70, '#A8C09A')), desf ? 'dcBlur5' : null));
  L.push(camada(0.3, memo('bmorro', () => `<path d="M -3000 640 C -1800 540 -900 600 -200 560 C 500 520 1100 470 1700 500 C 2400 540 3200 500 5000 580 L 5000 1400 L -3000 1400 Z" fill="#98B878" ${stk(4)}/>` + vilaC(1380, 494) + `<rect x="-3000" y="600" width="8000" height="140" fill="url(#dcNevoa)" opacity="0.4"/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.6, memo('bmorro2', () => `<path d="M -3000 700 C -1700 640 -700 700 100 660 C 900 620 1600 690 2400 650 C 3200 620 4000 680 5000 650 L 5000 1400 L -3000 1400 Z" fill="#8CAE6A" ${stk(4)}/>` + [[-600, 668, 0.5], [2300, 650, 0.6], [900, 640, 0.42]].map(([x, y, s]) => olive(x, y, s, '#6E8E4A', '#547238', OL)).join('')), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('pasto', () => pasto(51, 700))));
  return L;
}
// a casa de Jessé em Belém (16:5-11), por fora: a casa de pedra de um lado, o pátio de terra, uma oliveira
function casaC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ sol: o.sol || [380, 220] });
  L.push(camada(0.1, memo('bserra', () => serras(31, 540, 90, '#A9BCC4') + serras(32, 590, 70, '#A8C09A')), desf ? 'dcBlur5' : null));
  L.push(camada(0.3, memo('cmorro', () => `<path d="M -3000 660 C -1800 580 -900 620 -200 600 C 500 580 1100 540 1700 570 C 2400 600 3200 560 5000 620 L 5000 1400 L -3000 1400 Z" fill="#98B878" ${stk(4)}/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.85, memo('ccasa', () => olive(420, 720, 1.5, '#6E8E4A', '#547238', OL) + `<clipPath id="dcClipCasa"><rect x="1250" y="250" width="1250" height="480"/></clipPath><g clip-path="url(#dcClipCasa)">` + muro(1250, 250, 2500, 730, MURO, 17, 70) + `</g>` + `<rect x="1250" y="250" width="1250" height="480" fill="none" ${stk(6)}/><path d="M 1215 250 L 2535 250 L 2535 218 L 1215 218 Z" fill="#8A6440" ${stk(5)}/>` +
    `<path d="M 1640 730 L 1640 500 Q 1720 430 1800 500 L 1800 730 Z" fill="#33241E" ${stk(6)}/><rect x="2060" y="400" width="110" height="120" rx="8" fill="#33241E" ${stk(5)}/><path d="M 1250 250 L 2500 250 L 2500 730 L 1250 730 Z" fill="url(#dcLuzCorpo)" opacity="0.5"/>` +
    `<ellipse cx="1420" cy="720" rx="50" ry="60" fill="#B9774A" ${stk(5)}/><ellipse cx="1420" cy="664" rx="26" ry="9" fill="#6E3E22" ${stk(4)}/>`), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('cchao', () => terreno(71, 715, { pedras: 14, tufos: 16 }))));
  return L;
}
// acampamento de Israel (17:20): tendas, a tenda do rei (o.rei), a carroça dos suprimentos (o.carroca)
function campoC(t, o = {}) {
  const desf = o.foco === 'perto', L = ceuC({ ceu: o.ceu, sol: o.sol || [1500, 240], nuvem: o.ceu === 'dcCeuTarde' ? '#FBE3C2' : null });
  L.push(camada(0.1, memo('serra1', () => serras(11, 520, 110, '#B9B7C6') + serras(12, 570, 80, '#C9C1BE')), desf ? 'dcBlur5' : null));
  L.push(camada(0.3, memo('kmorro', () => `<path d="M -3000 640 C -1800 560 -900 610 -200 580 C 500 550 1100 600 1700 570 C 2400 540 3200 600 5000 580 L 5000 1400 L -3000 1400 Z" fill="#C6B284" ${stk(4)}/>` + [[-900, 596, 0.5], [-520, 590, 0.42], [-160, 584, 0.5], [2100, 566, 0.46], [2500, 574, 0.54], [2950, 590, 0.48], [260, 572, 0.36], [1750, 572, 0.36]].map(([x, y, s]) => tent(x, y, s, '#E2D2B0', '#BBA680', '#7A5634', OL)).join('') + `<rect x="-3000" y="560" width="8000" height="160" fill="url(#dcNevoa)" opacity="0.5"/>`), desf ? 'dcBlur5' : null));
  L.push(camada(0.75, memo('ktendas' + (o.rei ? 1 : 0) + (o.carroca ? 1 : 0), () => [[-700, 720, 1.25], [-160, 712, 1.05], [2300, 716, 1.2], [2820, 722, 1.3]].map(([x, y, s]) => tent(x, y, s, '#E6D6B4', '#BFAA84', '#7A5634', OL)).join('') + (o.rei ? tendaRei(o.rei[0], 724, o.rei[1] || 1.15) : '') + (o.carroca ? carroca(o.carroca, 730, 0.9) : '')), desf ? 'dcBlur2' : null));
  L.push(camada(1, memo('kchao', () => terreno(81, 715, { pedras: 18, tufos: 14 }))));
  return L;
}
// tom de lembrança (o leão e o urso): tudo em sépia
const lembrarC = (svg) => `<g filter="url(#jzSepia)">${svg}</g>`;
// boca no ritmo da narração entre a e b
const falaC = (t, a, b) => falar(t, a, b);
// fecha no ator: câmera no rosto (id do ator), com folga dx, dy
const noRosto = (id, dx = 0, dy = 0) => [ULT[id].cab[0] + dx, ULT[id].cab[1] + dy];

// ---------------------------------------------------------------------- plano curto
// Pl(a, b, { set(t, p) → camadas, at(t, p, u) → atores no chão (k = 1), meio(t, p, u) → atrás deles (k = 0.85, desfocado),
//   cam: [[cx, cy, z], [cx, cy, z]] | (t, p, u) → [cx, cy, z, treme], pp: semente do primeiro plano, fim: opções do acabar, sepia }, ref)
const SOLP = [1480, 250, 900, 0.42];
function Pl(a, b, o, ref) {
  P(a, b, (t) => {
    const p = prog(t, a, b), u = t - a;
    const L = o.set(t, p, u);
    if (o.meio) L.push(camada(o.meioK || 0.85, o.meio(t, p, u), o.meioF === undefined ? 'dcBlur2' : o.meioF));
    L.push(atores(o.at ? o.at(t, p, u) : ''));
    if (o.pp) L.push(primeiroPlano(o.pp));
    const c = typeof o.cam === 'function' ? o.cam(t, p, u) : mixPose(o.cam[0], o.cam[1], (o.ez || E.inOut)(p));
    const svg = filmar(L, c[0], c[1], c[2], c[3] || [0, 0]);
    const fo = typeof o.fim === 'function' ? o.fim(t, p, u) : o.fim || { sol: SOLP };
    return acabar((o.sepia ? lembrarC(svg) : svg) + (o.por ? o.por(t, p, u) : ''), fo);
  }, ref || null);
}
// boca no ritmo da frase i (ou do trecho a..b)
const voz = (t, i, a, b) => falar(t, a ?? at(i), b ?? fim(i));
// fileira de soldados de Israel: lista de [x, s, i, giro, dy]; o: medo (0..1), olhar, recuo, lanca, dir, y
const lancaS = lancaC({ ang: 3, emb: 250, cima: 330 });
function fileiraIsr(t, lista, o = {}) {
  const m = o.medo || 0; let s = '';
  lista.forEach(([x, k, i, g, dy], n) => {
    const tre = m > 0.5 ? Math.sin(t * 31 + n * 2) * 1.6 * m : 0;
    s += soldadoIsrC({ x: x + tre - (o.recuo || 0) * (40 + n * 12), y: (o.y || 930) + (dy || 0), s: k, dir: o.dir || 1,
      pose: { ...POSE.firme, quadril: [-(o.recuo || 0) * 14, m * 2], tronco: 1 - m * 3 + (o.inclina || 0), cab: o.cab ?? m * 3, brT: { to: [86, -250] }, brN: { ang: [4 - m * 10, 24 + m * 40] }, ...(o.pose || {}) },
      propT: o.lanca === false ? null : lancaS, propAtras: true,
      rosto: { giro: g ?? 0.66, arreg: 0.8 * m, olhar: o.olhar || [0.6, 0], abre: o.abre ? o.abre(n) : m * 0.14, boca: m > 0.3 ? 'o' : 'reta', sobr: [-0.5 * m, 0.7 * m], piscar: piscar(t, n + 1), ...(o.rosto || {}) } }, i);
  });
  return s;
}
function fileiraFil(t, lista, o = {}) {
  const m = o.medo || 0; let s = '';
  lista.forEach(([x, k, i, g, dy], n) => {
    s += soldadoFilC({ x, y: (o.y || 930) + (dy || 0), s: k, dir: o.dir || -1,
      pose: { ...POSE.firme, tronco: 2 - m * 6, brT: { to: [86, -250] }, brN: { ang: [4 - m * 10, 24 + m * 50] }, ...(o.pose ? o.pose(n) : {}) }, propT: o.lanca === false ? null : lancaS, propAtras: true,
      rosto: { giro: g ?? 0.66, arreg: 0.85 * m, olhar: o.olhar || [0.6, 0], abre: o.abre ? o.abre(n) : m * 0.3, boca: m > 0.3 ? 'o' : o.boca || 'reta', sobr: m ? [-0.5 * m, 0.7 * m] : [0.6, 0], piscar: piscar(t, n + 4), ...(o.rosto || {}) } }, i);
  });
  return s;
}
// Golias de pé com a lança na mão de trás
const lancaG = lancaC({ grossa: true, ang: -3, emb: 330, cima: 440 });
const GOL_PE = { ...POSE.firme, brT: { to: [120, -330] }, brN: { ang: [-4, 16] } };
const GOL_ANDA = (ph) => { const p = passo(ph, { S: 108, alto: 40 }); return { ...p, tronco: 5, brT: { to: [120, -330] }, brN: { ang: [p.brN.ang[0] * 0.7 - 6, p.brN.ang[1] * 0.7 + 12] } }; };
const porCiclo = (S, s, apoio) => (2 * S * s) / apoio;
const golC = (o) => goliasC({ y: 930, dir: -1, pose: GOL_PE, propT: lancaG, propAtras: true, ...o });
