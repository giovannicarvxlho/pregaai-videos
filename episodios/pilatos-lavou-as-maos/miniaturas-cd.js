// Miniaturas C e D do longo (2026-12-07, Giovanni: "ela ainda não me causa curiosidade"): Pilatos de perto, olhando
// com espanto para as próprias mãos molhadas, no escuro, com a luz quente vindo de baixo.
// C: as mãos continuam manchadas depois de lavadas (a metáfora do fim do vídeo, "a água não lavou nada"), sem texto.
// D: as mãos limpas e uma palavra só, "INOCENTE?", que contradiz o que ele disse (Mateus 27:24).
// E: as duas coisas juntas, as mãos manchadas e "INOCENTE?".
function miniaturaCD(mancha, texto) {
  const t = 3.2, P = texto ? { x: 1300, y: 1760, s: 3.3 } : { x: 1180, y: 1760, s: 3.4 }, mL = MAO.mostraL, mR = MAO.mostraR;
  let s = `<defs><linearGradient id="mcF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E0A10"/><stop offset="0.6" stop-color="#24120E"/><stop offset="1" stop-color="#3A1A10"/></linearGradient></defs><rect x="-200" y="-200" width="2320" height="1480" fill="url(#mcF)"/>`;
  s += capaLuz(1180, 1000, 1000, '#FF8A3A', 0.8) + capaLuz(1180, 380, 600, '#FFB26A', 0.35);
  const face = { look: [0, 0.9], wide: 1, blink: 0, mouth: 'o', open: 0.7, sweat: true, brow: [[-0.9, 0.7], [-0.9, 0.7]] };
  const L = fig({ ...P, c: PILATOS, t, face, tilt: 0, noShadow: true, armL: { to: mL, hand: 'open' }, armR: { to: mR, hand: 'open' } });
  s += L.tudo;
  const q = (p) => [P.x + p[0] * P.s, P.y + p[1] * P.s];
  [mL, mR].forEach((m, i) => {
    const [hx, hy] = q(m), r = 25 * P.s;
    if (mancha) {
      const id = 'mcM' + i;
      s += `<clipPath id="${id}"><circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(r - 4)}"/></clipPath><g clip-path="url(#${id})" opacity="0.9">` +
        `<ellipse cx="${f1(hx - 14 + i * 22)}" cy="${f1(hy + 6)}" rx="${f1(r * 0.75)}" ry="${f1(r * 0.55)}" fill="#7A1626"/>` +
        `<ellipse cx="${f1(hx + 22 - i * 30)}" cy="${f1(hy - 18)}" rx="${f1(r * 0.35)}" ry="${f1(r * 0.28)}" fill="#8E1C2C"/>` +
        `<circle cx="${f1(hx + 6)}" cy="${f1(hy + 34)}" r="${f1(r * 0.22)}" fill="#6A1220"/></g>`;
      // um fio da mancha escorrendo com a água
      s += `<path d="M ${f1(hx - 6 + i * 10)} ${f1(hy + r - 6)} q -6 26 0 52 q 8 -6 6 -52 Z" fill="#7A1626" stroke="${OL}" stroke-width="5"/>`;
    }
    s += gotas(t, hx, hy + r * 0.9, 3, P.s, 0.2 + i * 0.4, true, 1);
  });
  s += capaVinheta(0.65);
  if (texto) s += capaTexto([{ t: 'INOCENTE?', w: 860, fill: 'ouro' }], { x: 130, y: 760 });
  return s;
}
