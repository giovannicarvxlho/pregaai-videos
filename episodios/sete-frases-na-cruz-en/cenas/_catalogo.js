// Catálogo das peças da cruz (só para revisar: node episodios/sete-frases-na-cruz-en/ver.cjs _catalogo). Uma cena por peça.
const BLOCO__catalogo = (() => {
  const c = [];
  const add = (f) => c.push({ a: c.length, b: c.length + 1, f, ref: null, dark: true });
  // 0 a 3: o Gólgota de dia, ao meio-dia escurecendo, de noite e de perto na cabeça
  [0, 0.5, 1].forEach((d) => add((t) => { const g = golgota(t, { d }); return out(PL_DEFS + olhar(g.tudo, 960, 560, 0.92), { vig: 1.1 }); }));
  add((t) => { const g = golgota(t, { d: 0.2, jesus: { cabeca: 0, olha: -0.8, boca: 0.6 }, ladrao: [{}, { face: { look: [-0.8, -0.3], open: 0.5, brow: [[-0.5, 0.4], [-0.5, 0.4]] }, hx: -14, tilt: -8 }] }); return out(PL_DEFS + olhar(g.tudo, 1250, 320, 2.0), { vig: 1.2 }); });
  // 4 e 5: a cabeça: erguida olhando para a direita; caída
  add((t) => { const g = golgota(t, { d: 0.1, ladroes: false, jesus: { cabeca: 0, olha: 0.7, boca: 0.5 } }); return out(PL_DEFS + olhar(g.tudo, 960, 300, 3.0), { vig: 1.2 }); });
  add((t) => { const g = golgota(t, { d: 0.9, ladroes: false, jesus: { cabeca: 1 } }); return out(PL_DEFS + olhar(g.tudo, 960, 330, 2.2), { vig: 1.4 }); });
  // 6: Maria e João ao pé da cruz
  add((t) => { const g = golgota(t, { d: 0.15 }); const gente = fig({ x: 700, y: 1100, s: 1, c: MARIA, t, face: { look: [0.4, -0.7], blink: piscar(t), curve: -0.4, brow: [[-0.5, 0.4], [-0.5, 0.4]] } }).tudo + fig({ x: 980, y: 1120, s: 1, c: JOAO, t, flip: true, face: { look: [0.3, -0.7], blink: piscar(t, 2) } }).tudo; return out(PL_DEFS + olhar(g.ceu + g.chao + g.cruzes + gente, 900, 620, 1.15), { vig: 1.2 }); });
  // 7 a 9: o véu inteiro, rasgando, aberto
  add((t) => out(olhar(veu(t, {}).tudo, 960, 460, 0.95)));
  add((t) => out(olhar(veu(t, { rasgo: 0.55, abre: 0.2, treme: 1 }).tudo, 960, 460, 0.95)));
  add((t) => out(olhar(veu(t, { rasgo: 1, abre: 1 }).tudo, 960, 460, 0.95)));
  // 10: personagens
  add((t) => out(`<rect width="1920" height="1080" fill="#EFE6D6"/>` + [MARIA, JOAO, PEDRO, JUDAS, SERVO, SIMAO, CENTURIAO, JESUS_ESCARLATE, MULHER_J(0), LADRAO(0), LADRAO(1), SUMO].map((cc, i) => fig({ x: 120 + i * 154, y: 900, s: 0.62, c: cc, t, face: { espinhos: cc === JESUS_ESCARLATE } }).tudo).join('')));
  // 11: o cartão da frase
  add((t) => capitulo(t, c.length - 1 - 0.8, 1, 'Father, forgive them', { aspas: true }));
  return { cenas: c, som: [] };
})();
