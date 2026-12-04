// Bloco 8: a chamada do fim (frases 58 a 60; texto aprovado pelo Giovanni em 2026-12-04). De LIMITES[7] = at(58) a
// LIMITES[8] = AUDIO_END + 0,2, quando entra sozinho o cartão final com o app. Mesmo desenho da chamada aprovada no
// "Me afastei de Deus" (cenas/9.js de lá): lembrar de alguém, mandar o vídeo, o amigo recebe, o botão de inscrição.
// Planos: a pessoa de hoje, de manhã, na janela com o mar calmo, lembra de alguém (balão com o amigo sentado debaixo
// de uma nuvem de chuva: o problema que não passa); ela manda o vídeo pelo celular e o avião de papel atravessa a
// tela; no quarto do amigo, à noite, com chuva na janela, o celular acende e ilumina o rosto dele; o botão de
// inscrição é apertado e vira "inscrito".
const BLOCO_8 = (() => {
  const brilho = (x, y, r, op, id = 'jzGlow') => (op > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="url(#${id})" opacity="${r3(op)}"/>` : '');
  // o amigo do balão e do quarto: roupa de hoje, outras cores
  const AMIGO = { skin: '#A86B3C', hair: '#1E1612', hairType: 'short', beard: true, beardLen: 4, robe: '#8E3A3A', tee: '#2A2A30', jeans: '#3A3A44', shoe: '#2A2A30', moderno: true };
  const T = { lembra: at(58), envia: at(59), toca: wt(59, 'compartilha', 0.4), recebe: wt(59, 'sem', -0.15), inscreve: at(60), fim: LIMITES[8] };

  // o avião de papel
  const aviao = (x, y, rot, s) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${r3(s)})"><path d="M -60 0 L 60 -30 L 0 30 Z" fill="#FFFFFF" ${stk(5)}/><path d="M 60 -30 L -10 10 L 0 30 Z" fill="#D9D3C8" ${stk(4)}/></g>`;
  // nuvenzinha de chuva em cima do amigo (no balão): a chuva cai só embaixo dela
  function nuvemChuva(t, x, y, s) {
    let g = '';
    const r = rng(17);
    for (let i = 0; i < 9; i++) { const gx = -70 + r() * 140, gy = ((r() * 150 + t * 260) % 150); g += `<line x1="${f1(gx)}" y1="${f1(30 + gy)}" x2="${f1(gx - 6)}" y2="${f1(54 + gy)}" stroke="#7E92B4" stroke-width="5" stroke-linecap="round"/>`; }
    g += `<path d="M -95 20 Q -110 -20 -70 -26 Q -60 -66 -16 -58 Q 10 -88 50 -62 Q 96 -66 98 -24 Q 122 0 96 24 Z" fill="#7A8296" ${stk(6)}/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${r3(s)})">${g}</g>`;
  }
  // a sala de manhã: parede clara, janela com o céu limpo e o mar calmo (a tempestade passou)
  function salaManha(t) {
    let s = rect(-600, -500, 3120, 2100, '#E6DCCB');
    for (let i = 0; i < 18; i++) s += `<line x1="${-500 + i * 170}" y1="-500" x2="${-500 + i * 170}" y2="900" stroke="#D8CCB8" stroke-width="6"/>`;
    const id = 'b8Jn' + (UID++), x0 = 1080, x1 = 1640, y0 = 170, y1 = 640;
    s += `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath><g clip-path="url(#${id})">`;
    s += rect(x0, y0, x1 - x0, y1 - y0, '#A9D0EE') + brilho(1500, 260, 220, 0.7, 'jzGlowW') + `<circle cx="1500" cy="260" r="46" fill="#FFF8DC"/>`;
    s += `<path d="M ${x0} 520 L ${x0 + 140} 470 L ${x0 + 260} 500 L ${x0 + 400} 455 L ${x1} 495 L ${x1} ${y1} L ${x0} ${y1} Z" fill="#7E9A7A" ${stk(4)}/>`;
    s += rect(x0, 540, x1 - x0, 100, '#5E9CCB') + `<line x1="${x0 + 60}" y1="570" x2="${x0 + 200}" y2="570" stroke="#CFE6F6" stroke-width="5" stroke-linecap="round"/><line x1="${x0 + 300}" y1="600" x2="${x0 + 480}" y2="600" stroke="#CFE6F6" stroke-width="5" stroke-linecap="round"/>`;
    s += `</g><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" stroke="#FFFFFF" stroke-width="22"/><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" ${stk(6)}/><line x1="${(x0 + x1) / 2}" y1="${y0}" x2="${(x0 + x1) / 2}" y2="${y1}" stroke="#FFFFFF" stroke-width="16"/>`;
    s += `<rect x="${x0 - 30}" y="${y1}" width="${x1 - x0 + 60}" height="26" rx="6" fill="#F4EFE6" ${stk(5)}/>`;
    s += `<path d="M ${x0} ${y1 + 26} L ${x1} ${y1 + 26} L ${x1 + 260} 1500 L ${x0 - 420} 1500 Z" fill="#FFF6DC" opacity="0.22"/>`;
    s += rect(-600, 900, 3120, 700, '#B89C7E') + `<line x1="-600" y1="900" x2="2520" y2="900" ${stk(5)}/>`;
    return s;
  }

  // ---------------------------------------------------------------- 58. "Lembrou de alguém que está no meio de um problema que não passa?"
  function scLembra(t) {
    const t0 = T.lembra, bal = pop(t, t0 + 0.4, 0.4);
    let s = salaManha(t);
    const P = { x: 760, y: 920, s: 1.05 };
    s += fig({ ...P, c: HOJE, t, bob: Math.sin(t * 2) * 2, face: { look: [-0.6, -0.6], curve: -0.05, brow: [[-0.3, 0.55], [-0.3, 0.55]], blink: piscar(t, 0.6) },
      armR: { to: [60, -330], hand: 'mitt', front: true }, armL: { to: [-70, -190], front: true } }).tudo;
    if (bal > 0.01) {
      const bx = 440, by = 300;
      // o amigo encolhido, sentado, de cabeça baixa, com a nuvem só em cima dele
      const amigo = sentado({ x: 0, y: 0, s: 1, c: AMIGO, t, noShadow: true, face: { look: [0, 0.8], lid: 0.45, curve: -0.45, brow: [[-0.5, 0.45], [-0.5, 0.45]], blink: piscar(t, 2) },
        armR: { to: [40, -180], hand: 'mitt', front: true }, armL: { to: [-40, -175], hand: 'mitt', front: true } }).tudo;
      s += `<g transform="translate(${bx} ${by}) scale(${r3(bal)})"><circle cx="238" cy="214" r="11" fill="#FFF6E8" ${stk(4)}/><circle cx="200" cy="176" r="18" fill="#FFF6E8" ${stk(4)}/><ellipse rx="220" ry="170" fill="#FFF6E8" ${stk(6)}/>` +
        `<g transform="translate(0 128) scale(0.48)">${amigo}</g>` + nuvemChuva(t, 0, -105, 0.7) + `</g>`;
    }
    return out(cam(s, 860, 540, 1.05 + 0.05 * prog(t, t0, T.envia)), { vig: 0.9 });
  }

  // ---------------------------------------------------------------- 59. "Compartilha esse vídeo com essa pessoa. Sem cobrança nenhuma, só manda."
  // Metade 1: ele toca no botão de enviar e o avião de papel sai voando. Metade 2: no quarto do amigo, à noite, com
  // chuva na janela, o avião chega, o celular acende e ilumina o rosto dele.
  function scEnvia(t) {
    const t0 = T.envia, toca = T.toca, sai = prog(t, toca, T.recebe);
    let s = rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');
    s += `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE.skin}" ${stk(7)}/>`;
    // na tela: a miniatura do vídeo (o barco na tempestade) e o botão de enviar
    const bt = 1 + 0.25 * Math.sin(clamp(prog(t, toca - 0.1, toca + 0.2)) * PI);
    const tela = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/><rect x="-56" y="-108" width="112" height="63" rx="6" fill="#2A3446"/>` +
      `<path d="M -40 -62 Q -20 -72 0 -62 Q 20 -52 40 -62 L 40 -45 L -40 -45 Z" fill="#4A6488"/><path d="M -22 -66 L 22 -66 L 16 -58 L -16 -58 Z" fill="#7A5236"/><line x1="0" y1="-66" x2="0" y2="-92" stroke="#E8E2D6" stroke-width="2"/>` +
      `<circle cx="0" cy="-80" r="12" fill="#FFFFFF" opacity="0.85"/><path d="M -4 -87 L 8 -80 L -4 -73 Z" fill="#2A3446"/>` +
      `<rect x="-56" y="-36" width="80" height="7" rx="3.5" fill="#B9B2A6"/><rect x="-56" y="-22" width="54" height="6" rx="3" fill="#D9D3C8"/>` +
      `<g transform="translate(0 70) scale(${r3(bt)})"><rect x="-50" y="-22" width="100" height="44" rx="22" fill="${C.b500}"/><path d="M -16 -10 L 20 0 L -16 10 L -10 0 Z" fill="#FFFFFF"/></g>`;
    s += celular(960, 470, 2.55, tela);
    // o dedo
    const dy = lerp(160, 0, E.inOut(prog(t, t0 + 0.1, toca))) + 30 * E.out(prog(t, toca, toca + 0.4));
    s += `<path d="M 935 ${f1(640 + dy)} L 935 ${f1(760 + dy)} L 995 ${f1(820 + dy)} L 995 1200 L 1075 1200 L 1075 ${f1(700 + dy)} Q 1075 ${f1(640 + dy)} 1005 ${f1(640 + dy)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    if (sai > 0) s += aviao(lerp(960, 2300, E.in(sai)), lerp(650, 120, sai) - Math.sin(sai * PI) * 120, -20, 1.6);
    return out(s, { vig: 1.1 });
  }
  function scRecebe(t) {
    const t0 = T.recebe, luz = E.out(prog(t, t0 + 0.25, t0 + 0.6)), olha = E.inOut(prog(t, t0 + 0.5, t0 + 1.2));
    const Q = quartoHoje(t, { celular: false });
    const tela = `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="${luz > 0.5 ? '#F8F6F1' : '#0E0E14'}"/>` + (luz > 0.5 ? `<rect x="-56" y="-60" width="112" height="63" rx="6" fill="#2A3446"/><circle cx="0" cy="-28" r="14" fill="#FFFFFF"/>` : '');
    // o amigo sentado na cama, com as duas mãos no celular na frente do peito (por dentro dos ombros: cotovelos para baixo)
    const amigo = sentado({ x: 700, y: 690, s: 0.9, c: AMIGO, t, hy: 4 * olha,
      face: { look: [lerp(0.5, 0.15, olha), lerp(0.2, 0.85, olha)], lid: lerp(0.5, 0.15, olha), curve: lerp(-0.45, 0.05, olha), brow: [[-0.5, lerp(0.25, 0.6, olha)], [-0.5, lerp(0.25, 0.6, olha)]], blink: piscar(t, 1.2) },
      armR: { to: [22, -196], hand: 'mitt', front: true, prop: (x, y) => celular(x - 6, y - 52, 0.34, tela, 0) }, armL: { to: [-30, -188], hand: 'mitt', front: true } }).tudo;
    let s = Q.fundo + amigo + Q.frente + brilho(712, 520, 300, 0.5 * luz, 'jzGlowW');
    // o avião entra pela janela, à direita, e pousa no celular
    const av = prog(t, t0, t0 + 0.5);
    if (av < 1) s += aviao(lerp(1500, 730, E.out(av)), lerp(330, 600, av), lerp(200, 160, av), 1.0);
    return out(cam(s, 800, 500, 1.45 + 0.08 * prog(t, t0, T.inscreve)), { vig: 1.3 });
  }

  // ---------------------------------------------------------------- 60. "E se inscreve no canal pra ver mais histórias da Bíblia contadas assim."
  // O botão de inscrição grande, vermelho; uma mão toca, ele vira cinza com o sino; brilho e partículas.
  function scInscreve(t) {
    const t0 = T.inscreve, toca = wt(60, 'inscreve', 0.15), vira = prog(t, toca, toca + 0.15), bt = 1 - 0.08 * Math.sin(clamp(prog(t, toca - 0.08, toca + 0.18)) * PI);
    const some = E.in(prog(t, T.fim - 0.5, T.fim));
    let s = rect(-600, -500, 3120, 2100, '#F4EFE6') + brilho(960, 470, 700, 0.25);
    const ent = EZ.over(prog(t, t0, t0 + 0.4));
    const cor = vira > 0.5 ? '#D9D3C8' : '#D93A2E', txt = vira > 0.5 ? 'INSCRITO' : 'INSCREVER-SE', tc = vira > 0.5 ? '#3A3A44' : '#FFFFFF';
    s += `<g transform="translate(960 470) scale(${r3(ent * bt)})"><rect x="-330" y="-80" width="660" height="160" rx="80" fill="${cor}" ${stk(9)}/><text x="${vira > 0.5 ? 40 : 0}" y="24" text-anchor="middle" font-family="Gasoek One" font-size="66" fill="${tc}">${txt}</text>` +
      (vira > 0.5 ? `<g transform="translate(-200 0) rotate(${f1(Math.sin((t - toca) * 18) * 18 * Math.max(0, 1 - (t - toca) * 1.5))})"><path d="M -30 20 L 30 20 L 22 6 L 22 -14 C 22 -34 -22 -34 -22 -14 L -22 6 Z" fill="#3A3A44"/><circle cx="0" cy="28" r="8" fill="#3A3A44"/></g>` : '') + `</g>`;
    if (vira > 0) { const r = rng(9); for (let i = 0; i < 14; i++) { const a = r() * 2 * PI, d = 380 + 260 * E.out(prog(t, toca, toca + 0.7)), op = 1 - prog(t, toca + 0.2, toca + 0.9); s += `<circle cx="${f1(960 + Math.cos(a) * d)}" cy="${f1(470 + Math.sin(a) * d * 0.5)}" r="${f1(6 + r() * 8)}" fill="${['#E4B750', C.b500, '#D93A2E'][i % 3]}" opacity="${r3(op)}"/>`; } }
    // a mão que toca
    // sobe, toca e desce até sair do quadro (não fica por cima da legenda)
    const my = lerp(1300, 560, E.inOut(prog(t, t0 + 0.2, toca))) + 800 * E.in(prog(t, toca + 0.25, toca + 0.8));
    s += `<path d="M 1040 ${f1(my)} L 1040 ${f1(my + 120)} L 1100 ${f1(my + 180)} L 1100 ${f1(my + 700)} L 1180 ${f1(my + 700)} L 1180 ${f1(my + 60)} Q 1180 ${f1(my)} 1110 ${f1(my)} Z" fill="${HOJE.skin}" ${stk(6)}/>`;
    s += `<rect x="-600" y="-500" width="3120" height="2100" fill="${C.paper}" opacity="${r3(some)}"/>`;
    return out(s, { vig: 0.6 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: LIMITES[7], b: T.envia, f: scLembra, ref: null, cut: true },
    { a: T.envia, b: T.recebe, f: scEnvia, ref: null, cut: true, dark: true },
    { a: T.recebe, b: T.inscreve, f: scRecebe, ref: null, cut: true, dark: true },
    { a: T.inscreve, b: LIMITES[8], f: scInscreve, ref: null, cut: true },
  ];
  const som = [
    [T.lembra, 'passaros', 0.25, T.envia - T.lembra], [T.lembra + 0.4, 'toque', 0.3],
    [T.toca, 'toque', 0.45], [T.toca + 0.1, 'whoosh2', 0.45],
    [T.recebe, 'chuva', 0.3, T.inscreve - T.recebe], [T.recebe + 0.25, 'notificacao', 0.45],
    [wt(60, 'inscreve', 0.15), 'toque', 0.5], [wt(60, 'inscreve', 0.2), 'ceu_abre', 0.25],
  ];
  return { cenas, som };
})();
