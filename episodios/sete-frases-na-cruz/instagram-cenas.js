// ---- versão do Instagram (instagram.json, tools/instagram_longo.py), repost do viral com a chamada nova do app.
// As frases novas ficam depois do fim da narração da origem; o tempo de cada uma está em IG_EXTRA (data.js da versão).
// 1. A pausa do app no lugar da parte 6 (inscrição e comentários): "Mas antes, uma pausa rápida." congela o fim da
//    parte 5 (a cruz no nascer do sol, scHoje) sem cor, com o sinal de pausa; a chamada mostra alguém lendo a Bíblia;
//    "iPhone e Android": o cartão do app com os dois selos; "link na bio": os dois elos (o mesmo desenho do depois-da-cruz).
// 2. O fim acaba em "O caminho está aberto." e corta para o cartão final, onde entra a chamada.
(() => {
  const X = IG_EXTRA;
  const hoje = SCENES.find((s) => s.f === scHoje), tc = hoje.b - 0.05;
  const P0 = X.pausa[0] - 0.15, A0 = X.app[0] - 0.25, S0 = X.lojas[0] - 0.25, K0 = X.link[0];
  function scCongela(t) {
    const r = hoje.f(tc), k = E.out(prog(t, P0, P0 + 0.35)), ic = pop(t, P0 + 0.15, 0.35), z = 1 + 0.035 * E.inOut(prog(t, P0, A0));
    const s = `<defs><filter id="igCinza"><feColorMatrix type="saturate" values="0.12"/><feComponentTransfer><feFuncR type="linear" slope="1.05" intercept="0.03"/><feFuncB type="linear" slope="0.9"/></feComponentTransfer></filter></defs>` +
      `<g transform="translate(960 470) scale(${f1(z * 1000) / 1000}) translate(-960 -470)"><g filter="url(#igCinza)">${r.svg}</g></g>` +
      `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${f1(55 * k) / 100}"/>` +
      `<g transform="translate(960 470) scale(${f1(clamp(ic) * (1 + 0.02 * Math.sin((t - P0) * 5)) * 1000) / 1000})"><circle r="120" fill="#FFF6E8" stroke="${C.ink}" stroke-width="8"/>` +
      `<rect x="-46" y="-56" width="30" height="112" rx="8" fill="${C.ink}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${C.ink}"/></g>`;
    return { svg: s, html: '' };
  }
  // a chamada: alguém lendo a Bíblia de manhã, a câmera chegando devagar
  const LEITOR_IG = { ...man(1401), robe: C.b500, beard: false, hair: '#3A2A20', cover: null, skin: '#C68B59' };
  function scLeitor(t) {
    let s = `<rect x="-600" width="${W + 1200}" height="${H}" fill="url(#skySunrise)"/>`;
    s += `<circle cx="1380" cy="330" r="520" fill="url(#gWhite)" opacity="0.7"/>`;
    s += hill(980, 900, 1700, '#E9D2BE');
    const o = { ...LEITOR_IG, x: 960, y: 880, s: 1.45, armL: 40, armR: 40, mood: 'calm', t };
    s += person(o);
    const [, hy] = mao(o, 1), ph = ((t - A0) % 6) / 6;
    s += livro(960, hy + 10, 1.0, t, prog(ph, 0.84, 1));
    return { svg: cam(s, 960, 760, 1.12 + 0.12 * prog(t, A0, S0)), html: '' };
  }
  function elos(op) {
    const elo = `<rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${C.ink}" stroke-width="58"/><rect x="-150" y="-62" width="200" height="124" rx="62" fill="none" stroke="${C.b500}" stroke-width="34"/>`;
    return `<g opacity="${f1(op * 100) / 100}" transform="rotate(-35)"><g transform="translate(-50 0)">${elo}</g><g transform="translate(50 0) rotate(180)">${elo}</g></g>`;
  }
  function scLojas(t) {
    const vai = E.inOut(prog(t, K0 - 0.15, K0 + 0.35)), lk = pop(t, K0 + 0.1, 0.4), card = pop(t, S0 + 0.05, 0.45), sel = pop(t, S0 + 0.35, 0.45);
    const pulsa = 1 + 0.05 * Math.sin((t - K0) * 6) * clamp(prog(t, K0 + 0.5, K0 + 0.75)), z = 1 + 0.04 * prog(t, S0, K0 + 2);
    let s = `<defs><radialGradient id="igLuz"><stop offset="0" stop-color="#F6C77A" stop-opacity="0.5"/><stop offset="1" stop-color="#F6C77A" stop-opacity="0"/></radialGradient></defs>` +
      `<rect x="-100" y="-100" width="2120" height="1280" fill="#1E1418"/><circle cx="960" cy="430" r="${f1(760 * z)}" fill="url(#igLuz)"/>`;
    if (lk > 0.01) s += `<circle cx="1420" cy="420" r="300" fill="url(#igLuz)" opacity="${f1(clamp(lk) * 100) / 100}"/><g transform="translate(1420 420) scale(${f1(lk * pulsa * 1000) / 1000})">${elos(clamp(lk * 2))}</g>`;
    const cx = lerp(960, 720, vai), sc = lerp(1, 0.86, vai) * clamp(card) * z;
    const html = `<div style="position:absolute;left:${f1(cx)}px;top:420px;transform:translate(-50%,-50%) scale(${f1(sc * 1000) / 1000});opacity:${f1(clamp(card * 2) * 100) / 100}">
      <div style="background:#FFFFFF;border:4px solid ${C.ink};border-radius:44px;box-shadow:0 10px 0 0 ${C.ink};padding:40px 52px 44px;display:flex;flex-direction:column;align-items:center;gap:30px">
        <div style="display:flex;align-items:center;gap:26px"><img src="assets/icon.png" style="width:128px;height:128px;border-radius:30px">
          <div><div style="font:800 64px/1 Geist;color:${C.ink}">PregaAI</div><div style="font:500 30px/1.3 Geist;color:#6B6660;margin-top:8px">Plano de leitura bíblica com IA</div></div></div>
        <div style="display:flex;align-items:center;gap:22px;opacity:${f1(clamp(sel) * 100) / 100};transform:scale(${f1(sel * 100) / 100})">
          <img src="assets/app-store-badge.svg" style="height:104px;width:auto"><img src="assets/google-play-badge.png" style="height:136px;width:auto"></div>
      </div>
      <div style="margin-top:22px;text-align:center;font:500 17px/1.4 Geist;color:#D9D0C4;opacity:${f1(clamp(sel) * 85) / 100}">Apple, o logotipo da Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play e o logotipo do Google Play são marcas da Google LLC.</div>
    </div>`;
    return { svg: s, html };
  }
  const fimPausa = X.link[1] + 0.8;
  SCENES.push({ a: P0, b: A0, f: scCongela, ref: null, dark: true, cut: true });
  SCENES.push({ a: A0, b: S0, f: scLeitor, ref: null, cut: true });
  SCENES.push({ a: S0, b: fimPausa, f: scLojas, ref: null, dark: true, cut: true });

  // 2. o fim: "O caminho está aberto." segura até o corte (saem a pergunta, o comentário e a inscrição)
  const i = SCENES.findIndex((s) => s.f === scAberto);
  SCENES[i].b = SCENES[i + 1].b;
  SCENES.splice(i + 1, SCENES.findIndex((s) => s.end) - i - 1);
})();
