// Bloco 10: o envio e o app (parte 10 do roteiro, frases 76 a 78), de LIMITES[9] a LIMITES[10] (a tela final vem
// depois, no montar.cjs).
// A pessoa de hoje, no sofá, ainda na luz da janela, deixa a foto de lado e pega o celular; o celular de perto, numa
// conversa: a mensagem com a cidade sobe em "manda" e os dois tiques ficam azuis em "ouvir" (sem teclado e sem dedo); o
// app no celular, que vai para o lado: o selo da App Store em "iPhone" e o da Google Play em "Android", com as linhas de
// marca; o símbolo de link, que desce um pouco em "descrição".
const BLOCO_10 = (() => {
  const T0 = LIMITES[9], T1 = LIMITES[10];
  const T = {
    promessa: pw(76, 'promessa'), voce: pw(76, 'você'), manda: pw(76, 'manda'), alguem: pw(76, 'alguém'), ouvir: pw(76, 'ouvir'),
    pregaai: pw(77, 'pregaai'), iphone: pw(77, 'iphone'), android: pw(77, 'android'),
    link: pw(78, 'link'), descricao: pw(78, 'descrição'),
  };
  const C76 = T.manda - 0.15;

  // ---------------------------------------------------------------- peças deste bloco
  // a foto de alguém num porta-retratos (a mesma do bloco 9), centro em (x, y); s = 1: 150 × 186
  function retrato(x, y, s, rot = 0) {
    const g = `<rect x="-75" y="-93" width="150" height="186" rx="8" fill="#8A5A36" ${stk(6)}/><rect x="-58" y="-76" width="116" height="152" fill="#DCE6EE"/>` +
      `<path d="M -46 76 C -44 30 -20 16 0 16 C 20 16 44 30 46 76 Z" fill="#7A5A8A" ${stk(4)}/><circle cx="0" cy="-18" r="30" fill="#C99A72" ${stk(4)}/>` +
      `<path d="M -32 -24 C -34 -56 34 -56 32 -24 C 22 -38 -22 -38 -32 -24 Z" fill="#B8B0A6" ${stk(3.5)}/><path d="M -10 -6 q 10 6 20 0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<circle cx="-10" cy="-20" r="3.5" fill="${OL}"/><circle cx="10" cy="-20" r="3.5" fill="${OL}"/>`;
    return G(x, y, s, g, rot);
  }
  // A tela de uma conversa (coordenadas da tela do celular: -64 a 64 por -128 a 128): o cabeçalho com o contato, uma
  // mensagem antiga dele, a barra de baixo com o botão de enviar. A mensagem nova (a cidade de ouro, com duas linhas)
  // sobe em tm; os dois tiques aparecem em tm + 0,5 e ficam azuis em ta. Sem teclado e sem dedo.
  function telaConversa(t, tm, ta) {
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#EFE9DF"/>`;
    g += `<rect x="-64" y="-128" width="128" height="34" fill="#FFFFFF"/><line x1="-64" y1="-94" x2="64" y2="-94" stroke="#D9D3C8" stroke-width="2"/>`;
    g += `<circle cx="-42" cy="-111" r="11" fill="#C99A72" stroke="#FFFFFF" stroke-width="2"/><rect x="-24" y="-116" width="52" height="8" rx="4" fill="#8A8278"/>`;
    // a mensagem antiga do contato (à esquerda)
    g += `<rect x="-56" y="-82" width="80" height="30" rx="9" fill="#FFFFFF" stroke="#E2DCD0" stroke-width="1.5"/><rect x="-48" y="-74" width="58" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-48" y="-64" width="38" height="5" rx="2.5" fill="#D0C9BD"/>`;
    // a barra de baixo, com o botão de enviar que pulsa quando a mensagem sai
    const bt = pulso(t, tm - 0.05, 0.35);
    g += `<rect x="-58" y="100" width="92" height="20" rx="10" fill="#FFFFFF" stroke="#E2DCD0" stroke-width="1.5"/><circle cx="48" cy="110" r="${f1(11 * (1 + 0.25 * bt))}" fill="${C.b500}"/><path d="M 43 104 L 55 110 L 43 116 L 45 110 Z" fill="#FFFFFF"/>`;
    // a mensagem nova (à direita): sobe da barra até o lugar
    const k = E.out(prog(t, tm, tm + 0.4));
    if (k > 0) {
      // a área das mensagens (entre o cabeçalho e a barra): a mensagem nova sobe dentro dela, sem passar por cima da barra
      const y0 = lerp(70, -40, k);
      g += `<clipPath id="nj10Msgs"><rect x="-64" y="-93" width="128" height="190"/></clipPath><g clip-path="url(#nj10Msgs)"><g opacity="${r3(clamp(k * 2.5))}" transform="translate(0 ${f1(y0 + 40)})">`;
      g += `<rect x="-38" y="-44" width="96" height="94" rx="10" fill="#DCEBFF" stroke="#C4D8F2" stroke-width="1.5"/>`;
      // a miniatura: a cidade de ouro (o cubo) no céu
      g += `<rect x="-32" y="-38" width="84" height="48" rx="6" fill="#BFE0F8"/><circle cx="10" cy="-28" r="20" fill="#FFF4C8" opacity="0.8"/>`;
      g += `<path d="M -4 2 L -4 -20 L 22 -20 L 22 2 Z" fill="#F2C860" stroke="${OL}" stroke-width="1.5"/><path d="M 22 2 L 30 -3 L 30 -25 L 22 -20 Z" fill="#B07A2C" stroke="${OL}" stroke-width="1.5"/><path d="M -4 -20 L 4 -25 L 30 -25 L 22 -20 Z" fill="#FFF0B8" stroke="${OL}" stroke-width="1.5"/>`;
      g += `<rect x="-30" y="16" width="70" height="6" rx="3" fill="#6A7A8E"/><rect x="-30" y="27" width="48" height="5" rx="2.5" fill="#9AA8B8"/>`;
      // os dois tiques: cinza quando chega, azul quando lida
      const tq = prog(t, tm + 0.5, tm + 0.7), azul = prog(t, ta - 0.05, ta + 0.2);
      if (tq > 0) g += `<path d="M 30 42 l 4 4 l 8 -9 M 37 42 l 4 4 l 8 -9" fill="none" stroke="${mix('#9AA0A8', C.b500, azul)}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="${r3(tq)}"/>`;
      g += `</g></g>`;
    }
    return g;
  }
  // Os dois selos das lojas, cada um na sua palavra (App Store em ta, Google Play em tg), com as linhas de marca; o mesmo
  // desenho do selosNoVideo do comum (mesma altura visível: o PNG da Google tem margem, 1,307 vezes a altura).
  function selosPorPalavra(t, ta, tg, x, y, h) {
    if (t < ta - 0.05) return '';
    const sc = (p) => `opacity:${f1(clamp(p) * 100) / 100};transform:scale(${f1(p * 100) / 100})`;
    const bd = pop(t, ta, 0.45), gp = pop(t, tg, 0.45), lg = E.out(prog(t, ta + 0.5, ta + 0.9));
    return `<div style="position:absolute;left:${f1(x - 600)}px;width:1200px;top:${f1(y - h * 0.65)}px;text-align:center">` +
      `<div style="display:flex;align-items:center;justify-content:center;gap:26px"><img src="assets/app-store-badge.svg" style="height:${h}px;width:auto;${sc(bd)}">` +
      `<img src="assets/google-play-badge.png" style="height:${f1(h * 1.307)}px;width:auto;${sc(gp)}"></div>` +
      `<div style="margin-top:14px;font:500 19px/1.35 Geist;color:#F4EEE2;text-shadow:0 1px 3px #000;opacity:${r3(lg)}">Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play, o logotipo do Google Play e Android são marcas da Google LLC.</div></div>`;
  }
  const fundoTela = () => rect(-600, -500, 3120, 2100, '#2F3B4A') + brilho(960, 520, 900, 0.3, 'jzGlowW');

  // ---------------------------------------------------------------- 76. "Se essa promessa falou com você,"
  // A mesma sala, ainda com a luz da janela: a foto fica no sofá, ao lado; a pessoa pega o celular e olha para ele, calma.
  function scPega(t) {
    const pega = E.inOut(prog(t, T0 + 0.1, T.voce));
    let s = salaHoje(t, { noite: 0.55 }) + `<g style="mix-blend-mode:screen"><path d="M 1280 160 L 1700 160 L 1240 1300 L 520 1300 Z" fill="#FFE2A8" opacity="0.3"/></g>`;
    s += retrato(1250, 712, 0.62, -12);
    const mao = L2([70, -180], [40, -232], pega);
    s += sentado({ x: 1000, y: 700, s: 1.0, c: HOJE, t, k: 1, bob: resp(t) * 2, tilt: lerp(2, 6, pega),
      face: { look: L2([0.6, -0.45], [0.2, 0.8], pega), blink: piscar(t, 2.4), brow: [[-0.15, 0.25], [-0.15, 0.25]], curve: 0.25, mw: 18 },
      armR: { to: mao, hand: 'mitt', front: true, prop: pega > 0.05 ? (x, y) => celular(x - 4, y - 46, 0.42, telaConversa(t, C76 + 9, C76 + 9), -8) : null },
      armL: { to: [-72, -186], hand: 'mitt', front: true } }).tudo;
    s += `<g style="mix-blend-mode:screen">${brilho(1080, 460, 520, 0.4, 'jzGlowW')}</g>`;
    const [cx, cy, z] = cmv(t, T0, C76, [1000, 540, 1.12], [1040, 500, 1.28]);
    return O_(olhar(s, cx, cy, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 76. "manda pra alguém que tá precisando ouvir."
  // O celular de perto, na conversa: em "manda" a mensagem com a cidade sobe; em "ouvir" os tiques ficam azuis.
  function scManda(t) {
    let s = fundoTela();
    s += maoCelular(t, 960, 470, 1, telaConversa(t, T.manda, T.ouvir));
    const z = 1 + 0.06 * E.inOut(prog(t, C76, at(77))) + 0.025 * pulso(t, T.manda, 0.4);
    return O_(cam(s, 960, 470, z), { vig: 1.1 });
  }

  // ---------------------------------------------------------------- 77. "E o PregaAI tá no iPhone e no Android."
  // O app abre no celular em "PregaAI"; o celular vai para a esquerda e os selos entram à direita: App Store em
  // "iPhone", Google Play em "Android", com as linhas de marca embaixo.
  function scLojas(t) {
    const t0 = at(77), vai = E.inOut(prog(t, T.iphone - 0.45, T.iphone));
    let s = fundoTela() + brilho(1330, 470, 520, 0.4 * E.out(prog(t, T.iphone, T.iphone + 0.5)), 'jzGlowW');
    s += maoCelular(t, lerp(960, 600, vai), lerp(470, 500, vai), lerp(1, 0.76, vai), telaApp(t, T.pregaai - 0.1));
    const r = O_(cam(s, 960, 520, 1.05 - 0.05 * E.out(prog(t, t0, at(78)))), { vig: 1.1 });
    r.html = selosPorPalavra(t, T.iphone, T.android, 1330, 470, 104);
    return r;
  }

  // ---------------------------------------------------------------- 78. "O link tá na descrição."
  // O símbolo de link no lugar dos selos; em "descrição" ele desce um pouco, para baixo do vídeo, onde fica a descrição.
  function scLink(t) {
    const t0 = at(78), lk = pop(t, t0 + 0.05, 0.4), bate = pulso(t, T.link, 0.4), desce = E.inOut(prog(t, T.descricao - 0.1, T.descricao + 0.4));
    let s = fundoTela();
    s += maoCelular(t, 600, 500, 0.76, telaApp(t, T.pregaai - 0.1));
    const y = 470 + 70 * desce;
    if (lk > 0.01) s += brilho(1330, y, 380, 0.55 * clamp(lk)) + G(1330, y, lk * (1 + 0.08 * bate), elos(clamp(lk * 2)));
    return O_(cam(s, 960, 520, 1.0 + 0.04 * E.inOut(prog(t, t0, T1))), { vig: 1.1 });
  }

  const cenas = [
    { a: T0, b: C76, f: scPega, ref: null, cut: true },
    { a: C76, b: at(77), f: scManda, ref: null, cut: true },
    { a: at(77), b: at(78), f: scLojas, ref: null, cut: true },
    { a: at(78), b: T1, f: scLink, ref: null },
  ];
  const som = [
    [T0 + 0.05, 'brisa', 0.2, C76 - T0], [T0 + 0.3, 'pano', 0.3], [T.voce - 0.2, 'toque', 0.3],
    [C76, 'whoosh2', 0.3], [T.manda, 'toque', 0.45], [T.manda + 0.15, 'whoosh2', 0.3], [T.manda + 0.5, 'toque', 0.25], [T.ouvir, 'notificacao', 0.4],
    [at(77) - 0.05, 'whoosh2', 0.25], [T.pregaai, 'toque', 0.35], [T.iphone, 'toque', 0.45], [T.android, 'toque', 0.45],
    [at(78) + 0.05, 'toque', 0.45], [T.descricao, 'whoosh2', 0.25],
  ];
  return { cenas, som };
})();
