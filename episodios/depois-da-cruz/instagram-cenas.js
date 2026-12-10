// ---- versão do Instagram (instagram.json, tools/instagram_longo.py). As frases novas ficam depois do fim da narração
// da origem; o tempo de cada uma está em IG_EXTRA (data.js da versão).
// 1. O gancho próprio ("Quem pagou os guardas do túmulo de Jesus pra mentir?") sobre os guardas que caem como mortos.
// 2. A pausa do app no meio, no desenho das pausas aprovadas (tempestade, Pilatos), só com as peças do lib.js: "Mas antes,
//    uma pausa rápida." congela o "Eu vi o Senhor!" sem cor, com o sinal de pausa; a chamada volta ao leitor da pausa
//    original (ler a Bíblia todo dia); "iPhone e Android": o cartão do app com os dois selos; "link na bio": os dois elos.
// 3. O fim acaba em "Felizes os que não viram e creram." e corta para o cartão final, onde entra a chamada (o
//    instagram_longo.py move o cartão para lá).
(() => {
  const X = IG_EXTRA;
  const cena = (tt) => SCENES.find((s) => s.a <= tt && tt < s.b);

  // 1. gancho: a cena dos guardas, do começo da frase 2 em diante
  const tg = seg(2) - 0.1, guardas = cena(tg);
  SCENES.push({ a: X.gancho[0] - 0.2, b: X.gancho[1] + 0.7, f: (t) => guardas.f(tg + (t - X.gancho[0])), ref: null, dark: !!guardas.dark, cut: true });

  // 2. a pausa
  const tc = fim(L(6, 10)) + 0.1, euVi = cena(tc);
  const P0 = X.pausa[0] - 0.15, A0 = X.app[0] - 0.25, S0 = X.lojas[0] - 0.25, K0 = X.link[0];
  function scCongela(t) {
    const r = euVi.f(tc), k = E.out(prog(t, P0, P0 + 0.35)), ic = pop(t, P0 + 0.15, 0.35), z = 1 + 0.035 * E.inOut(prog(t, P0, A0));
    const s = `<defs><filter id="igCinza"><feColorMatrix type="saturate" values="0.12"/><feComponentTransfer><feFuncR type="linear" slope="1.05" intercept="0.03"/><feFuncB type="linear" slope="0.9"/></feComponentTransfer></filter></defs>` +
      `<g transform="translate(960 470) scale(${f1(z * 1000) / 1000}) translate(-960 -470)"><g filter="url(#igCinza)">${r.svg}</g></g>` +
      `<rect x="-200" y="-200" width="2320" height="1480" fill="#120E16" opacity="${f1(55 * k) / 100}"/>` +
      `<g transform="translate(960 470) scale(${f1(clamp(ic) * (1 + 0.02 * Math.sin((t - P0) * 5)) * 1000) / 1000})"><circle r="120" fill="#FFF6E8" stroke="${C.ink}" stroke-width="8"/>` +
      `<rect x="-46" y="-56" width="30" height="112" rx="8" fill="${C.ink}"/><rect x="16" y="-56" width="30" height="112" rx="8" fill="${C.ink}"/></g>`;
    return { svg: s, html: '' };
  }
  // a chamada: o leitor da pausa original, calmo, com a câmera chegando devagar
  const pausaOrig = SCENES.find((s) => s.f === scPausa);
  const leitorIG = (t) => pausaOrig.f(pausaOrig.a + 0.4 + (t - A0));
  // os dois selos e o link: fundo escuro e quente, o cartão do app no meio; no "link", o cartão vai para a esquerda e
  // os dois elos entram à direita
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
  SCENES.push({ a: A0, b: S0, f: leitorIG, ref: null, cut: true });
  SCENES.push({ a: S0, b: fimPausa, f: scLojas, ref: null, dark: true, cut: true });

  // 3. o fim: a cena da frase segura até o corte (saem a pergunta e a chamada da parte um)
  const i = SCENES.findIndex((s) => s.f === scFrase);
  SCENES[i].b = SCENES[i + 1].b;
  SCENES.splice(i + 1, SCENES.findIndex((s) => s.end) - i - 1);
})();
