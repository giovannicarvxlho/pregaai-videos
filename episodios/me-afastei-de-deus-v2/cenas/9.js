// Bloco 9: o pedido de compartilhar e de inscrição (frases 86 a 88). De LIMITES[8] (at(86)) a LIMITES[9]
// (AUDIO_END + 0.2), quando entra sozinho o cartão final com o app.
// Planos: a pessoa de hoje, de dia, na porta aberta da igreja, lembra de alguém (balão com outra pessoa); ela
// manda o vídeo pelo celular e o avião de papel atravessa a tela até outra casa, à noite, onde o celular do amigo
// acende; o botão de inscrição é apertado e vira "inscrito".
const BLOCO_9 = (() => {
  const pw = (i, w, d = 0) => wt(i, w, d - 0.04);
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // o amigo que se afastou: roupa de hoje, outras cores
  const AMIGO = { skin: '#A86B3C', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 4, robe: '#8E3A3A', tee: '#2A2A30', jeans: '#3A3A44', shoe: '#2A2A30', moderno: true };
  // a fachada da igreja de dia, com a porta aberta e a luz saindo (a mesma da chuva do bloco 1, clara)
  function igrejaDia(t) {
    let s = ceu('dia', t) + rect(-600, 790, 3120, 800, '#C9C2B4') + `<line x1="-600" y1="790" x2="2520" y2="790" ${stk(6)}/>`;
    const px = 1240;
    s += `<path d="M ${px - 420} 790 L ${px - 420} 360 L ${px} 140 L ${px + 420} 360 L ${px + 420} 790 Z" fill="#EFE8DC" ${stk(8)}/>`;
    s += `<path d="M ${px - 450} 372 L ${px} 122 L ${px + 450} 372" fill="none" stroke="#7A4A36" stroke-width="34" stroke-linejoin="round"/><path d="M ${px - 450} 372 L ${px} 122 L ${px + 450} 372" fill="none" ${stk(6)}/>`;
    s += `<rect x="${px - 12}" y="0" width="24" height="120" fill="#FFFFFF" ${stk(5)}/><rect x="${px - 44}" y="32" width="88" height="22" fill="#FFFFFF" ${stk(5)}/>`;
    const dw = 240, dh = 340, dt = 790 - dh;
    s += `<rect x="${px - dw / 2 - 26}" y="${dt - 26}" width="${dw + 52}" height="${dh + 26}" fill="#C9B9A0" ${stk(6)}/><rect x="${px - dw / 2}" y="${dt}" width="${dw}" height="${dh}" fill="#FFE4A8"/>` + brilho(px, dt + dh * 0.6, 260, 0.6);
    s += `<rect x="${px - dw / 2}" y="${dt}" width="34" height="${dh}" fill="#7A4A30" ${stk(5)}/><rect x="${px + dw / 2 - 34}" y="${dt}" width="34" height="${dh}" fill="#7A4A30" ${stk(5)}/>`;
    [-300, 300].forEach((dx) => { s += `<path d="M ${px + dx - 45} 620 L ${px + dx - 45} 470 A 45 45 0 0 1 ${px + dx + 45} 470 L ${px + dx + 45} 620 Z" fill="#9CC4E8" ${stk(5)}/>`; });
    return s;
  }
  // quarto à noite, com a luz do celular acendendo no rosto de quem recebe
  function quartoNoite(t, luz) {
    let s = rect(-600, -500, 3120, 2100, '#1E2236') + `<rect x="1300" y="180" width="380" height="380" rx="10" fill="#2A3A60" ${stk(7)}/>` + `<circle cx="1560" cy="290" r="40" fill="#F3EBD2"/>` + stars(t, 12, 3, 540, 0.6);
    s += rect(-600, 820, 3120, 800, '#2A2430') + `<line x1="-600" y1="820" x2="2520" y2="820" ${stk(6)}/>`;
    s += `<rect x="300" y="640" width="900" height="200" rx="30" fill="#3A3A5A" ${stk(7)}/><rect x="320" y="600" width="260" height="90" rx="30" fill="#E8E2D6" ${stk(6)}/>`;
    s += brilho(820, 470, 420, 0.5 * luz, 'jzGlowW');
    return s;
  }

  // ---------------------------------------------------------------- 86. "Lembrou de alguém que se afastou?"
  function scLembra(t) {
    const t0 = at(86), bal = pop(t, t0 + 0.4, 0.4);
    let s = igrejaDia(t);
    const P = { x: 700, y: 900, s: 1.05 };
    const L = fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2, face: { look: [-0.6, -0.6], curve: 0.1, brow: [[-0.3, 0.5], [-0.3, 0.5]], blink: piscar(t, 0.6) },
      armR: { to: [60, -330], hand: 'mitt', front: true }, armL: { to: [-70, -190], front: true } });
    s += L.tudo;
    if (bal > 0.01) {
      const bx = 420, by = 270;
      s += `<g transform="translate(${bx} ${by}) scale(${r3(bal)})"><circle cx="150" cy="190" r="12" fill="#FFF6E8" ${stk(4)}/><circle cx="110" cy="150" r="20" fill="#FFF6E8" ${stk(4)}/><ellipse rx="160" ry="120" fill="#FFF6E8" ${stk(6)}/>` +
        `<g transform="scale(0.34) translate(0 300)">${fig({ x: 0, y: 0, s: 1, c: AMIGO, t, noShadow: true, face: { look: [0, 0.6], lid: 0.4, curve: -0.4, blink: piscar(t, 2) } }).tudo}</g></g>`;
    }
    return out(cam(s, 820, 540, 1.05 + 0.05 * prog(t, t0, at(87))), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 87. "Compartilha esse vídeo com essa pessoa..."
  // Metade 1: ele toca no celular (botão de enviar). O avião de papel sai voando. Metade 2: na casa do amigo, de
  // noite, o celular acende e ilumina o rosto dele, que olha para a tela.
  const T87 = wt(87, 'sem') - 0.15;
  function scEnvia(t) {
    const t0 = at(87), toca = wordTime(87, 'compartilha') + 0.4, sai = prog(t, toca, T87);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    // na tela: a miniatura do vídeo e o botão de enviar
    const bt = 1 + 0.25 * Math.sin(clamp(prog(t, toca - 0.1, toca + 0.2)) * PI);
    const tela = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><rect x="-56" y="-108" width="112" height="63" rx="6" fill="#3A2A26"/><circle cx="0" cy="-76" r="14" fill="#FFFFFF" opacity="0.9"/><path d="M -5 -84 L 9 -76 L -5 -68 Z" fill="#3A2A26"/>` +
      `<rect x="-56" y="-36" width="80" height="7" rx="3.5" fill="#B9B2A6"/><rect x="-56" y="-22" width="54" height="6" rx="3" fill="#D9D3C8"/>` +
      `<g transform="translate(0 70) scale(${r3(bt)})"><rect x="-50" y="-22" width="100" height="44" rx="22" fill="${C.b500}"/><path d="M -16 -10 L 20 0 L -16 10 L -10 0 Z" fill="#FFFFFF"/></g>`;
    s += celular(960, 470, 2.55, tela);
    // o dedo
    const dy = lerp(160, 0, E.inOut(prog(t, t0 + 0.1, toca))) + 30 * E.out(prog(t, toca, toca + 0.4));
    s += `<path d="M 935 ${f1(640 + dy)} L 935 ${f1(760 + dy)} L 995 ${f1(820 + dy)} L 995 1200 L 1075 1200 L 1075 ${f1(700 + dy)} Q 1075 ${f1(640 + dy)} 1005 ${f1(640 + dy)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    // o avião de papel
    if (sai > 0) {
      const x = lerp(960, 2300, E.in(sai)), y = lerp(650, 120, sai) - Math.sin(sai * PI) * 120;
      s += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(-20) scale(1.6)"><path d="M -60 0 L 60 -30 L 0 30 Z" fill="#FFFFFF" ${stk(5)}/><path d="M 60 -30 L -10 10 L 0 30 Z" fill="#D9D3C8" ${stk(4)}/></g>`;
    }
    return out(s, { vig: 1.1 });
  }
  function scRecebe(t) {
    const t0 = T87, luz = E.out(prog(t, t0 + 0.2, t0 + 0.6)), olha = E.inOut(prog(t, t0 + 0.5, t0 + 1.1));
    let s = quartoNoite(t, luz);
    // o avião entra pela esquerda e pousa no celular
    const av = prog(t, t0, t0 + 0.5);
    if (av < 1) s += `<g transform="translate(${f1(lerp(-200, 880, E.out(av)))} ${f1(lerp(150, 470, av))}) rotate(${f1(lerp(-20, 20, av))}) scale(1.3)"><path d="M -60 0 L 60 -30 L 0 30 Z" fill="#FFFFFF" ${stk(5)}/></g>`;
    const P = { x: 820, y: 900, s: 1.0 };
    const L = fig({ ...P, c: AMIGO, t, bob: Math.sin(t * 1.6) * 2, hy: 6 * olha,
      face: { look: [lerp(-0.6, 0.15, olha), lerp(-0.2, 1, olha)], lid: lerp(0.5, 0.15, olha), curve: lerp(-0.4, 0.05, olha), brow: [[-0.5, lerp(0.2, 0.6, olha)], [-0.5, lerp(0.2, 0.6, olha)]], blink: piscar(t, 1.2) },
      armR: { to: [50, -236], hand: 'mitt', front: true, prop: (x, y) => celular(x - 4, y - 46, 0.42, `<rect x="-64" y="-128" width="128" height="256" fill="${luz > 0.5 ? '#F8F6F1' : '#1E1E24'}"/>` + (luz > 0.5 ? `<rect x="-56" y="-60" width="112" height="63" rx="6" fill="#3A2A26"/><circle cx="0" cy="-28" r="14" fill="#FFFFFF"/>` : ''), -8) },
      armL: { to: [-70, -200], front: true } });
    s += L.tudo + brilho(P.x + 40, P.y - 300, 260, 0.35 * luz, 'jzGlowW');
    return out(cam(s, 840, 540, 1.1 + 0.06 * prog(t, t0, at(88))), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 88. "E se inscreve no canal..."
  // O botão de inscrição grande, vermelho; uma mão toca, ele vira cinza com o sino; brilho e partículas.
  function scInscreve(t) {
    const t0 = at(88), toca = wordTime(88, 'inscreve') + 0.15, vira = prog(t, toca, toca + 0.15), bt = 1 - 0.08 * Math.sin(clamp(prog(t, toca - 0.08, toca + 0.18)) * PI);
    const some = E.in(prog(t, LIMITES[9] - 0.5, LIMITES[9]));
    let s = rect(-600, -500, 3120, 2100, '#F4EFE6') + brilho(960, 470, 700, 0.25);
    const ent = EZ.over(prog(t, t0, t0 + 0.4));
    const cor = vira > 0.5 ? '#D9D3C8' : '#D93A2E', txt = vira > 0.5 ? 'INSCRITO' : 'INSCREVER-SE', tc = vira > 0.5 ? '#3A3A44' : '#FFFFFF';
    s += `<g transform="translate(960 470) scale(${r3(ent * bt)})"><rect x="-330" y="-80" width="660" height="160" rx="80" fill="${cor}" ${stk(9)}/><text x="${vira > 0.5 ? 40 : 0}" y="24" text-anchor="middle" font-family="Gasoek One" font-size="66" fill="${tc}">${txt}</text>` +
      (vira > 0.5 ? `<g transform="translate(-200 0) rotate(${f1(Math.sin((t - toca) * 18) * 18 * Math.max(0, 1 - (t - toca) * 1.5))})"><path d="M -30 20 L 30 20 L 22 6 L 22 -14 C 22 -34 -22 -34 -22 -14 L -22 6 Z" fill="#3A3A44"/><circle cx="0" cy="28" r="8" fill="#3A3A44"/></g>` : '') + `</g>`;
    if (vira > 0) { const r = rng(9); for (let i = 0; i < 14; i++) { const a = r() * 2 * PI, d = 380 + 260 * E.out(prog(t, toca, toca + 0.7)), op = 1 - prog(t, toca + 0.2, toca + 0.9); s += `<circle cx="${f1(960 + Math.cos(a) * d)}" cy="${f1(470 + Math.sin(a) * d * 0.5)}" r="${f1(6 + r() * 8)}" fill="${['#E4B750', C.b500, '#D93A2E'][i % 3]}" opacity="${r3(op)}"/>`; } }
    // a mão que toca
    const my = lerp(1300, 560, E.inOut(prog(t, t0 + 0.2, toca))) + 260 * E.in(prog(t, toca + 0.25, toca + 0.7));
    s += `<path d="M 1040 ${f1(my)} L 1040 ${f1(my + 120)} L 1100 ${f1(my + 180)} L 1100 ${f1(my + 700)} L 1180 ${f1(my + 700)} L 1180 ${f1(my + 60)} Q 1180 ${f1(my)} 1110 ${f1(my)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="${C.paper}" opacity="${r3(some)}"/>`;
    return out(s, { vig: 0.6 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[8], b: at(87), f: scLembra, ref: null, cut: true },
    { a: at(87), b: T87, f: scEnvia, ref: null, cut: true, dark: true },
    { a: T87, b: at(88), f: scRecebe, ref: null, cut: true, dark: true },
    { a: at(88), b: LIMITES[9], f: scInscreve, ref: null, cut: true },
  ];
  const som = [
    [at(86), 'passaros', 0.25, 1.8], [at(86) + 0.4, 'toque', 0.3],
    [pw(87, 'compartilha', 0.4), 'toque', 0.45], [pw(87, 'compartilha', 0.5), 'whoosh2', 0.45],
    [T87 + 0.2, 'notificacao', 0.45], [T87, 'grilos', 0.25, at(88) - T87],
    [pw(88, 'inscreve', 0.15), 'toque', 0.5], [pw(88, 'inscreve', 0.2), 'ceu_abre', 0.25],
  ];
  return { cenas, som };
})();
