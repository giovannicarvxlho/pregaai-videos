// Bloco 13: o fechamento (frases 110 a 116; João 19:11; 1 João 1:7). Termina em LIMITES[13] (AUDIO_END + 0,2); a tela
// final do app vem depois, no montar.cjs.
// Planos: a bacia no escuro, a gota e a câmera descendo até a água; as mãos de Pilatos na bacia, lentas; a memória a sós
// (sépia: Jesus de coroa e capa fala com calma, Pilatos ouve); Pilatos olhando as mãos molhadas; a cruz de longe com a
// luz quente voltando; o cartão de 1 João 1:7; hoje: uma pessoa na pia, à noite, e o amanhecer entrando pela janela; ela
// pega o celular, manda o vídeo para alguém e abre o app, que monta o plano.
const BLOCO_13 = (() => {
  const K0 = LIMITES[12], K1 = LIMITES[13];
  const wi = (i, k) => SEGS[i][4][k];
  // ---------------------------------------------------------------- tempos
  const T_GOTA = pw(110, 'go');
  const T_MAIOR = wi(112, 14) - 0.15, T_MAIOR2 = wi(112, 19);
  const T_NADA = pw(113, 'anything');
  const T_JUST = pw(114, 'exactly') - 0.1, T_CARD = wi(114, 18) - 0.39, PASSO = (wi(114, 28) - wi(114, 18)) / 10;
  const T_LUZ = pw(115, 'this');
  const T_MANDA = pw(116, 'send'), T_CEL = T_MANDA - 0.32, T_HOME = pw(116, 'read') - 0.15, T_TAP = pw(116, 'pregaai') - 0.6, T_APP = pw(116, 'pregaai') - 0.2;

  // ---------------------------------------------------------------- peças
  // pessoa de hoje (o HOJE de jesus-dormiu-na-tempestade, com outro nome)
  const HOJE13 = { skin: '#D7A577', hair: '#2A1D16', hairType: 'short', robe: '#3A5A8E', sash: null, trim: null, shoe: '#E8E2D6', moderno: true };
  // a sacada de noite (como no fim do gancho), sem o monte: céu escuro, cidade apagada, a balaustrada
  const sacadaNoite = (t) => ceuFora(t, 1) + cidadeFora(true) + sacada() + `<rect x="-1300" y="-1100" width="4520" height="3100" fill="#0A0C18" opacity="0.42"/>`;

  // ---------------------------------------------------------------- 110. "Agora volta pra água."
  function scBacia(t) {
    const id = 'pl13b' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06080E"/><stop offset="1" stop-color="#141A28"/></linearGradient><rect x="-800" y="-900" width="3520" height="2800" fill="url(#${id})"/>`;
    s += brilho(960, 520, 760, 0.16, 'jzGlowW') + brilho(960, 640, 420, 0.22 * pp(t, T_GOTA, 0.3));
    s += G(960, 620, 1, baciaGrande(t, { cai: [T_GOTA] }));
    // a câmera acompanha a gota e desce até a água; depois empurra
    const desce = E.inOut(prog(t, K0 + 0.15, T_GOTA + 0.1)), z = 1.22 + 0.2 * E.inOut(prog(t, T_GOTA, at(111) + 0.2));
    return out(olhar(s, 960, lerp(330, 600, desce), z, ...tremor(t, T_GOTA, 4, 0.2)), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- 111. as mãos de Pilatos na bacia, lentas
  function scMaos(t) {
    const fundo = `<g filter="url(#jzBlur7)">${sacadaNoite(t)}</g>`;
    const tS = pw(111, 'blood'), mostra = E.inOut(prog(t, tS - 0.2, tS + 0.5));
    const tl = t * 0.42;
    const maoL = [lerp(lavaL(tl)[0], MAO.mostraL[0] + 10, mostra), lerp(lavaL(tl)[1], -214, mostra)], maoR = [lerp(lavaR(tl)[0], MAO.mostraR[0] - 10, mostra), lerp(lavaR(tl)[1], -212, mostra)];
    const face = { look: [0.05, 0.95], lid: 0.45, blink: piscar(t, 0.5), curve: -0.35, mw: 23, brow: [[-0.2, 0.15], [-0.2, 0.15]] };
    let s = fundo + pilatosBacia(t, PP, { maoL, maoR, face, agito: 0.45 * (1 - mostra), pingam: mostra, tilt: 5, bob: Math.sin(t * 1.4) * 2 });
    s += brilho(330, 560, 520, 0.18, 'jzGlowW');
    const z = lerp(1.85, 2.15, E.inOut(prog(t, at(111), at(112)))), cy = lerp(720, 690, prog(t, at(111), at(112)));
    return out(olhar(s, 548, cy, z), { vig: 1.6 });
  }

  // ---------------------------------------------------------------- 112. a sós: "um pecado maior" (João 19:11), memória
  function sala112(t, pilatosWide) {
    let s = salaJulgamento(t);
    const voz = falaEntre(t, pw(112, 'that'), fim(112) - 1.6) * 0.6;
    s += fig({ x: 700, y: 1010, s: 1.0, c: JESUS_PURPURA, t, face: { espinhos: true, look: [0.7, 0.1], lid: 0.22, blink: piscar(t, 1.1), open: voz, curve: 0, mw: 20, brow: [[0, 0.1], [0, 0.1]] },
      armL: { to: [-104, -132], hand: 'mitt' }, armR: { to: [lerp(108, 70, voz > 0 ? 1 : 0.6), -150], hand: 'open' } }).tudo;
    s += fig({ x: 1210, y: 1010, s: 1.0, c: PILATOS, t, flip: true, bob: Math.sin(t * 2) * 2, face: { look: [0.75, 0.05], wide: 0.4 * pilatosWide, blink: pilatosWide > 0.5 ? 0 : piscar(t, 0.3), curve: -0.45, mw: 24, brow: [[-0.6 * (0.4 + pilatosWide), 0.35 + 0.3 * pilatosWide], [-0.6 * (0.4 + pilatosWide), 0.35 + 0.3 * pilatosWide]] },
      armL: { to: [-30, -228], hand: 'fist', front: true }, armR: { to: [36, -234], hand: 'fist', front: true } }).tudo;
    return s;
  }
  function scASos(t) {
    const p = E.inOut(prog(t, at(112), T_MAIOR));
    return memoria(olhar(sala112(t, 0), lerp(980, 840, p), 600, lerp(1.08, 1.3, p)), t, at(112));
  }
  function scPilatosOuve(t) {
    const w = E.out(prog(t, T_MAIOR2 - 0.1, T_MAIOR2 + 0.4));
    const z = 1.75 + 0.06 * prog(t, T_MAIOR, at(113)) + 0.12 * EZ.snap(prog(t, T_MAIOR2, T_MAIOR2 + 0.25));
    return memoria(olhar(sala112(t, w), 1180, 650, z), t, T_MAIOR, { semClarao: true });
  }

  // ---------------------------------------------------------------- 113. "A água não lavou nada."
  function scNada(t) {
    const treme = prog(t, T_NADA - 0.1, T_NADA + 0.2) * (1 - prog(t, T_NADA + 0.3, fim(113) + 0.3)) * Math.sin(t * 38) * 4;
    const face = { look: [0.05, 0.9], wide: 0.3 + 0.2 * prog(t, T_NADA, T_NADA + 0.3), blink: piscar(t, 0.8), curve: -0.6, mw: 24, brow: [[-0.85, 0.6], [-0.85, 0.6]] };
    let s = `<g filter="url(#jzBlur3)">${sacadaNoite(t)}</g>`;
    s += pilatosBacia(t, PP, { maoL: [MAO.mostraL[0] + treme, MAO.mostraL[1]], maoR: [MAO.mostraR[0] - treme, MAO.mostraR[1]], face, agito: 0.12, pingam: 1 - 0.5 * prog(t, T_NADA + 0.3, at(114)), tilt: 6, bob: Math.sin(t * 1.6) * 2 });
    s += brilho(240, 460, 520, 0.16, 'jzGlowW');
    const k = E.inOut(prog(t, at(113), at(114)));
    return out(olhar(s, lerp(600, 560, k), lerp(640, 600, k), lerp(1.25, 1.55, k) + 0.05 * EZ.snap(prog(t, T_NADA, T_NADA + 0.2))), { vig: 1.5 + 0.4 * prog(t, T_NADA, at(114)) });
  }

  // ---------------------------------------------------------------- 114. a cruz de longe, com a luz quente voltando
  function ceuLuz(t, luz) {
    const id = 'pl13c' + (UID++);
    let s = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#11131F', '#3A2A3A', luz)}"/><stop offset="0.6" stop-color="${mix('#2A2D42', '#C0704A', luz)}"/><stop offset="1" stop-color="${mix('#4A4C5E', '#F2B66A', luz)}"/></linearGradient><rect x="-900" y="-900" width="3720" height="2600" fill="url(#${id})"/>`;
    return s + brilho(960, 470, 900, 0.25 + 0.6 * luz) + brilho(960, 520, 380, 0.5 * luz, 'jzGlowW');
  }
  function scLuz(t, perto) {
    const luz = perto ? lerp(0.55, 1, E.inOut(prog(t, T_JUST, T_CARD))) : lerp(0.08, 0.5, E.inOut(prog(t, at(114), T_JUST)));
    let s = ceuLuz(t, luz) + OP(1 - 0.4 * luz, monteChao(true)) + OP(0.4 * luz, monteChao(false) + `<rect x="-900" y="0" width="3720" height="1600" fill="#2A1612" opacity="0.55"/>`);
    s += monteGente(t, '#120D0F', 'plSil', 1e9);
    const z = perto ? 1.55 + 0.12 * E.inOut(prog(t, T_JUST, T_CARD)) : 1.0 + 0.1 * E.inOut(prog(t, at(114), T_JUST));
    return out(PL_DEFS + olhar(s, 960, perto ? 380 : 470, z), { vig: 1.3 - 0.3 * luz });
  }

  // ---------------------------------------------------------------- 115. hoje, na pia, à noite; o amanhecer entra
  // Cozinha: parede com azulejos, a janela (noite que vira amanhecer), a bancada com a cuba e a torneira. A pessoa fica
  // atrás da bancada; o corpo é desenhado antes da bancada e os braços depois, para as mãos ficarem por cima dela.
  const PIA = { y: 800, cx: 930, py: 1000 };
  function cozinha(t, luz) {
    let s = rect(-800, -600, 3520, 2400, mix('#20283A', '#B98E6A', luz * 0.7));
    s += rect(200, 430, 1500, 380, mix('#2A3448', '#D8C3A2', luz * 0.7));
    for (let x = 200; x <= 1700; x += 75) s += `<line x1="${x}" y1="430" x2="${x}" y2="800" stroke="${mix('#1E2638', '#B8A080', luz * 0.7)}" stroke-width="3"/>`;
    for (let y = 430; y <= 800; y += 75) s += `<line x1="200" y1="${y}" x2="1700" y2="${y}" stroke="${mix('#1E2638', '#B8A080', luz * 0.7)}" stroke-width="3"/>`;
    // a janela
    const jx0 = 1290, jx1 = 1650, jy0 = 140, jy1 = 470, id = 'pl13j' + (UID++);
    s += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#0B1020', '#8FB0DA', luz)}"/><stop offset="0.6" stop-color="${mix('#121A30', '#F7D29C', luz)}"/><stop offset="1" stop-color="${mix('#1A2238', '#F3A15E', luz)}"/></linearGradient>`;
    s += `<rect x="${jx0}" y="${jy0}" width="${jx1 - jx0}" height="${jy1 - jy0}" fill="url(#${id})"/>`;
    s += `<path d="M ${jx0} 420 L ${jx0 + 80} 396 L ${jx0 + 160} 410 L ${jx0 + 250} 386 L ${jx1} 404 L ${jx1} ${jy1} L ${jx0} ${jy1} Z" fill="${mix('#070A14', '#5A3A3A', luz)}"/>`;
    if (luz > 0.01) s += `<circle cx="${jx0 + 230}" cy="${f1(lerp(500, 400, luz))}" r="34" fill="#FFE7A8" opacity="${r3(luz)}"/>`;
    s += `<rect x="${jx0}" y="${jy0}" width="${jx1 - jx0}" height="${jy1 - jy0}" fill="none" stroke="#3A3A44" stroke-width="20"/><rect x="${jx0}" y="${jy0}" width="${jx1 - jx0}" height="${jy1 - jy0}" fill="none" ${stk(6)}/><line x1="${(jx0 + jx1) / 2}" y1="${jy0}" x2="${(jx0 + jx1) / 2}" y2="${jy1}" stroke="#3A3A44" stroke-width="14"/><rect x="${jx0 - 24}" y="${jy1}" width="${jx1 - jx0 + 48}" height="22" rx="6" fill="#4A4A56" ${stk(5)}/>`;
    return s;
  }
  const facho = (luz) => (luz > 0.01 ? `<path d="M 1290 150 L 1650 150 L 1300 1500 L 200 1500 Z" fill="#FFD9A0" opacity="${r3(0.22 * luz)}" style="mix-blend-mode:screen"/>` + brilho(1470, 300, 520, 0.55 * luz) : '');
  function bancada(t, o = {}) {
    let s = `<rect x="160" y="${PIA.y}" width="1600" height="700" fill="#4E3E34" ${stk(7)}/><rect x="140" y="${PIA.y - 14}" width="1640" height="36" rx="8" fill="#D9D2C4" ${stk(6)}/>`;
    s += [520, 930, 1340].map((x) => `<rect x="${x - 170}" y="${PIA.y + 60}" width="340" height="400" rx="10" fill="none" stroke="#3A2E26" stroke-width="6"/><rect x="${x - 40}" y="${PIA.y + 90}" width="80" height="10" rx="5" fill="#C9A45A"/>`).join('');
    s += `<ellipse cx="${PIA.cx}" cy="${PIA.y - 2}" rx="210" ry="16" fill="#8A929C" ${stk(5)}/><ellipse cx="${PIA.cx}" cy="${PIA.y + 1}" rx="190" ry="10" fill="#5E6670"/>`;
    // a torneira, do lado direito da cuba, e o pingo
    s += `<path d="M 1150 ${PIA.y - 10} V 690 Q 1150 660 1120 660 L 1085 660 Q 1072 660 1072 676" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="M 1150 ${PIA.y - 10} V 690 Q 1150 660 1120 660 L 1085 660 Q 1072 660 1072 676" fill="none" stroke="#B9C0C8" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (o.pinga) { const ph = (t * 0.9) % 1; s += `<path d="M 1072 ${f1(688 + ph * ph * 110)} q -7 11 0 17 q 7 -6 0 -17 Z" fill="#AAD1FF" ${stk(3)} opacity="${r3(1 - ph * 0.3)}"/>`; }
    if (o.celular) s += celular(o.celular[0], o.celular[1], 0.36, telaChat(t, 1e9), 90);
    return s;
  }
  function pessoa(t, o) {
    return fig({ x: PIA.cx, y: PIA.py, s: 1.2, c: HOJE13, t, noShadow: true, bob: Math.sin(t * 1.7) * 2, face: o.face, tilt: o.tilt || 0, hx: o.hx || 0, armL: o.armL, armR: o.armR });
  }
  function scPia(t) {
    const luz = E.inOut(prog(t, T_LUZ - 0.05, T_LUZ + 1.3)), alivio = E.inOut(prog(t, T_LUZ + 0.2, T_LUZ + 1.2));
    let s = cozinha(t, luz);
    const desce = alivio;
    const maoL = [lerp(-46, -60, desce), lerp(-250, -220, desce)], maoR = [lerp(52, 64, desce), lerp(-246, -218, desce)];
    const face = { look: [lerp(0, 0.6, alivio), lerp(0.9, -0.15, alivio)], lid: lerp(0.3, 0.12, alivio), blink: piscar(t, 2.2), curve: lerp(-0.5, 0.35, alivio), mw: 24,
      brow: [[lerp(-0.7, -0.1, alivio), lerp(0.45, 0.15, alivio)], [lerp(-0.7, -0.1, alivio), lerp(0.45, 0.15, alivio)]] };
    const L = pessoa(t, { face, tilt: lerp(6, -4, alivio), hx: 6 * alivio, armL: { to: maoL, hand: 'open' }, armR: { to: maoR, hand: 'open' } });
    s += L.tras + L.corpo + L.ombros + L.cabeca + bancada(t, { pinga: true, celular: [1290, PIA.y - 22] }) + L.bracoL + L.bracoR;
    // gotas que caem das mãos molhadas, à noite
    const mx = PIA.cx, my = PIA.py - 1.2 * 230;
    if (alivio < 0.9) s += gotas(t, mx - 55, my, 2, 1.1, 0.3, true, 1 - alivio) + gotas(t, mx + 62, my, 2, 1.1, 0.7, true, 1 - alivio);
    s += `<rect x="-800" y="-600" width="3520" height="2400" fill="#060914" opacity="${r3(0.42 * (1 - luz))}"/>` + facho(luz);
    const z = lerp(1.12, 1.32, E.inOut(prog(t, at(115), T_LUZ))) - 0.12 * E.inOut(prog(t, T_LUZ, T_LUZ + 1.2));
    return out(olhar(s, lerp(930, 1010, alivio), lerp(600, 560, alivio), z), { vig: 1.4 - 0.4 * luz });
  }

  // ---------------------------------------------------------------- 116. o celular: mandar o vídeo e abrir o app
  // tela do chat (coordenadas da tela do celular: x -64 a 64, y -128 a 128): sem texto legível, só balões e o vídeo
  function telaChat(t, tEnvio) {
    let g = `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#EFEAE2"/><path d="M -64 -118 Q -64 -128 -54 -128 L 54 -128 Q 64 -128 64 -118 L 64 -100 L -64 -100 Z" fill="${C.b500}"/>`;
    g += `<circle cx="-48" cy="-114" r="8" fill="#FFFFFF" opacity="0.9"/><rect x="-34" y="-118" width="44" height="7" rx="3.5" fill="#FFFFFF" opacity="0.85"/>`;
    g += `<rect x="-58" y="-90" width="74" height="24" rx="8" fill="#FFFFFF"/><rect x="-52" y="-84" width="56" height="4" rx="2" fill="#C9C2B6"/><rect x="-52" y="-76" width="38" height="4" rx="2" fill="#C9C2B6"/>`;
    g += `<rect x="-8" y="-58" width="66" height="18" rx="8" fill="#CFE3FA"/><rect x="-2" y="-51" width="48" height="4" rx="2" fill="#8FB4DE"/>`;
    const k = E.inOut(prog(t, tEnvio + 0.05, tEnvio + 0.45)), y = lerp(56, -30, k);
    // o vídeo: anexado no campo de baixo e, enviado, sobe para a conversa
    const vw = lerp(44, 74, k), vh = lerp(30, 52, k), vx = lerp(-56, 58 - 74, k);
    g += `<g opacity="${r3(t < tEnvio - 1.2 ? 0 : 1)}"><rect x="${f1(vx)}" y="${f1(y)}" width="${f1(vw)}" height="${f1(vh)}" rx="6" fill="#1E1418"/><path d="M ${f1(vx + vw / 2 - 6)} ${f1(y + vh / 2 - 8)} l 14 8 l -14 8 Z" fill="#FFFFFF"/></g>`;
    if (t > tEnvio + 0.6) g += `<path d="M 30 ${f1(-30 + 56)} l 3 3 l 6 -7 M 36 ${f1(-30 + 56)} l 3 3 l 6 -7" stroke="${C.b500}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    const rp = E.out(prog(t, tEnvio + 1.4, tEnvio + 1.7));
    if (rp > 0) g += `<g opacity="${r3(rp)}"><rect x="-58" y="34" width="${f1(40 * rp)}" height="22" rx="8" fill="#FFFFFF"/><path d="M -38 50 c -8 -6 -10 -12 -5 -15 c 3 -2 5 0 5 2 c 0 -2 2 -4 5 -2 c 5 3 3 9 -5 15 Z" fill="#E0505E"/></g>`;
    // o campo de digitar e o botão de enviar (pulsa no toque)
    g += `<rect x="-60" y="96" width="94" height="24" rx="12" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>`;
    const tp = Math.sin(PI * prog(t, tEnvio - 0.05, tEnvio + 0.25));
    g += `<circle cx="48" cy="108" r="${f1(12 * (1 - 0.15 * tp))}" fill="${C.b500}"/><path d="M 42 102 L 56 108 L 42 114 L 45 108 Z" fill="#FFFFFF"/>`;
    if (tp > 0.01) g += `<circle cx="48" cy="108" r="${f1(12 + 18 * prog(t, tEnvio - 0.05, tEnvio + 0.3))}" fill="none" stroke="${C.b500}" stroke-width="3" opacity="${r3(tp)}"/>`;
    return g;
  }
  // a tela inicial com os ícones; o do PregaAI pulsa e é tocado
  function telaInicio(t, tTap) {
    let g = `<rect x="-64" y="-128" width="128" height="256" rx="10" fill="#3E5A7A"/><rect x="-64" y="-128" width="128" height="256" rx="10" fill="url(#jzFade)" opacity="0.6"/>`;
    const cores = ['#E5A04A', '#6E8A4E', '#C0566A', '#5A7A8E', '#8E6AB0', '#D9B46A', '#4A8EC0', '#B0704A', '#7AA0A0', '#C9A45A', '#6A6A8E'];
    let k = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const x = -44 + c * 44, y = -96 + r * 50;
      if (r === 2 && c === 1) { const pu = 1 + 0.08 * Math.sin(t * 8) * (t < tTap ? 1 : 0) + 0.12 * Math.sin(PI * prog(t, tTap, tTap + 0.25)); g += `<g transform="translate(${x} ${y}) scale(${r3(pu)})"><rect x="-17" y="-17" width="34" height="34" rx="9" fill="#FFFFFF"/><svg x="-14" y="-7" width="28" height="14" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg></g>`; if (t > tTap - 0.05) g += `<circle cx="${x}" cy="${y}" r="${f1(10 + 26 * prog(t, tTap, tTap + 0.35))}" fill="#FFFFFF" opacity="${r3(0.5 * (1 - prog(t, tTap, tTap + 0.35)))}"/>`; }
      else g += `<rect x="${x - 17}" y="${y - 17}" width="34" height="34" rx="9" fill="${cores[k++ % cores.length]}"/>`;
    }
    return g;
  }
  // a tela do app (telaApp de jesus-dormiu-na-tempestade/cenas/4.js): o peixe e o nome, "Seu plano" e os dias marcando
  function telaApp(t, t0) {
    const lt = t - t0;
    let g = `<rect x="-64" y="-128" width="128" height="256" fill="#F8F6F1"/>`;
    const lg = E.out(prog(lt, 0, 0.4));
    g += `<g opacity="${r3(lg)}"><svg x="-54" y="-118" width="34" height="17" viewBox="0 0 400 200">${fishGlyph(C.b500, C.paper)}</svg><svg x="-16" y="-115" width="66" height="11" viewBox="0 0 651 100" preserveAspectRatio="none">${wordmark(C.ink)}</svg></g>`;
    g += `<text x="-54" y="-80" font-family="Geist" font-weight="800" font-size="14" fill="${C.ink}" opacity="${r3(E.out(prog(lt, 0.3, 0.7)))}">Your plan</text>`;
    for (let i = 0; i < 5; i++) {
      const k = E.out(prog(lt, 0.6 + i * 0.35, 0.9 + i * 0.35)), y = -60 + i * 36, ok = prog(lt, 1.1 + i * 0.35, 1.3 + i * 0.35);
      if (k <= 0) continue;
      g += `<g opacity="${r3(k)}" transform="translate(${f1((1 - k) * 30)} 0)"><rect x="-56" y="${y}" width="112" height="28" rx="8" fill="#FFFFFF" stroke="#D9D3C8" stroke-width="2"/>` +
        `<circle cx="-40" cy="${y + 14}" r="8" fill="${ok > 0.5 ? C.b500 : '#FFFFFF'}" stroke="${C.b500}" stroke-width="2.5"/>` + (ok > 0.5 ? `<path d="M -44 ${y + 14} l 3 4 l 6 -8" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : '') +
        `<rect x="-26" y="${y + 8}" width="${50 + (i % 3) * 12}" height="5" rx="2.5" fill="#B9B2A6"/><rect x="-26" y="${y + 17}" width="${30 + (i % 2) * 14}" height="4" rx="2" fill="#D9D3C8"/></g>`;
    }
    return g;
  }
  const telaDe = (t) => (t < T_HOME ? telaChat(t, T_MANDA) : t < T_APP ? telaInicio(t, T_TAP) : telaApp(t, T_APP + 0.05));
  // a mão segurando o celular de perto (maoCelular de jesus-dormiu-na-tempestade/cenas/4.js)
  function maoCelular(t, x, y, s, tela) {
    let g = `<path d="M 700 1180 C 700 980 760 900 860 880 L 1080 880 C 1180 900 1240 980 1240 1180 Z" fill="${HOJE13.skin}" ${stk(7)}/>`;
    g += `<path d="M 520 1300 L 620 960 L 760 960 L 700 1300 Z" fill="${HOJE13.robe}" ${stk(7)}/>`;
    g += celular(960, 470, 2.55, tela, Math.sin(t * 1.3) * 1.5);
    g += [-1, 1].map((sd) => `<ellipse cx="${960 + sd * 198}" cy="${f1(640 + Math.sin(t * 1.3) * 4)}" rx="40" ry="62" fill="${HOJE13.skin}" ${stk(6)}/>`).join('');
    return G(x, y, s, `<g transform="translate(-960 -470)">${g}</g>`);
  }
  function scPega(t) {
    let s = cozinha(t, 1);
    const t0 = at(116), cel = [1150, PIA.y - 22];
    const alvo = [(cel[0] - PIA.cx) / 1.2, (cel[1] - PIA.py) / 1.2];
    const pega = t > t0 + 0.75;
    const mao = kf2(t, [[t0 + 0.1, [64, -218]], [t0 + 0.7, alvo], [t0 + 0.85, alvo], [t0 + 1.4, [40, -232]]]);
    const tela = telaChat(t, 1e9);
    const face = { look: [lerp(0.6, 0.2, prog(t, t0, t0 + 0.6)), 0.8], lid: 0.12, blink: piscar(t, 0.6), curve: 0.35, mw: 24, brow: [[-0.1, 0.15], [-0.1, 0.15]] };
    const L = pessoa(t, { face, tilt: -3, armL: { to: [-60, -220], hand: 'open' }, armR: { to: mao, hand: 'mitt', prop: pega ? (x, y) => celular(x - 4, y - 46, 0.4, tela, -8) : null } });
    s += L.tras + L.corpo + L.ombros + L.cabeca + bancada(t, { celular: pega ? null : cel }) + L.bracoL + L.bracoR + facho(1);
    const z = 1.0 + 0.12 * E.inOut(prog(t, t0, T_CEL)) + 0.04 * EZ.snap(prog(t, t0, t0 + 0.3));
    return out(olhar(s, lerp(1000, 1040, prog(t, t0, T_CEL)), 570, z), { vig: 1.0 });
  }
  function scTela(t, app) {
    let s = rect(-600, -500, 3120, 2100, '#C99A6E') + brilho(1500, 200, 900, 0.6) + brilho(960, 520, 700, 0.3, 'jzGlowW');
    s += maoCelular(t, 960, 470, 1, telaDe(t));
    const a = app ? T_APP : T_CEL, b = app ? K1 : T_APP;
    const z = (app ? 1.05 : 1.0) + 0.08 * E.inOut(prog(t, a, b)) + 0.04 * EZ.snap(prog(t, a, a + 0.3)) + (app ? 0 : 0.05 * Math.sin(PI * prog(t, T_MANDA - 0.05, T_MANDA + 0.4)));
    return out(cam(s, 960, 470, z, 0, app ? 30 : 10), { vig: 1.0 });
  }

  // ---------------------------------------------------------------- linha do tempo
  const cenas = [
    { a: K0, b: at(111), f: scBacia, ref: null },
    { a: at(111), b: at(112), f: scMaos, ref: null, cut: true },
    { a: at(112), b: T_MAIOR, f: scASos, ref: [[seg(112), 'John 19:11']], cut: true },
    { a: T_MAIOR, b: at(113), f: scPilatosOuve, ref: null, cut: true },
    { a: at(113), b: at(114), f: scNada, ref: null, cut: true },
    { a: at(114), b: T_JUST, f: (t) => scLuz(t, false), ref: null, cut: true },
    { a: T_JUST, b: T_CARD, f: (t) => scLuz(t, true), ref: null, cut: true },
    { a: T_CARD, b: at(115), f: (t) => cartaoVersiculo(t, T_CARD, 'The blood of Jesus His Son|cleanses us from all sin', '1 JOHN 1:7 · BSB', { passo: PASSO }), ref: null, cut: true },
    { a: at(115), b: at(116), f: scPia, ref: null, cut: true },
    { a: at(116), b: T_CEL, f: scPega, ref: null, cut: true },
    { a: T_CEL, b: T_APP, f: (t) => scTela(t, false), ref: null, cut: true },
    { a: T_APP, b: K1, f: (t) => scTela(t, true), ref: null, cut: true },
  ];

  // ---------------------------------------------------------------- sons
  const som = [
    [T_GOTA, 'gota', 0.7], [T_GOTA + 0.05, 'agua', 0.18],
    [at(111) + 0.05, 'lavar', 0.42, at(112) - at(111) - 0.2],
    [at(112), 'projetor', 0.26, at(113) - at(112)], [T_MAIOR2, 'coracao', 0.48],
    [at(113) + 0.4, 'gota', 0.4], [at(113) + 1.0, 'gota', 0.34], [T_NADA + 0.1, 'gota', 0.3],
    [at(114) + 0.3, 'riser', 0.25], [T_JUST, 'ceu_abre', 0.4],
    [wi(114, 18), 'tambor', 0.5], [wi(114, 21), 'baque', 0.22], [wi(114, 24), 'baque', 0.22], [wi(114, 28), 'baque', 0.3],
    [at(115) + 0.1, 'agua', 0.25], [at(115) + 1.0, 'gota', 0.3], [at(115) + 2.1, 'gota', 0.26], [T_LUZ, 'ceu_abre', 0.4], [T_LUZ + 0.5, 'passaros', 0.22, at(116) - T_LUZ + 1],
    [at(116) + 0.8, 'toque', 0.35], [T_CEL, 'whoosh2', 0.3], [T_MANDA, 'toque', 0.45], [T_MANDA + 0.1, 'whoosh2', 0.28], [T_MANDA + 1.4, 'notificacao', 0.4],
    [T_TAP, 'toque', 0.42], [T_APP, 'whoosh2', 0.28], ...[0, 1, 2, 3, 4].map((i) => [T_APP + 0.05 + 1.1 + i * 0.35, 'toque', 0.25]),
  ];
  return { cenas, som };
})();
