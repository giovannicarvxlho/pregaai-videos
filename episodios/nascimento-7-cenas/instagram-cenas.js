// ---- versão do Instagram (instagram.json): a fala acaba em "até o fim dos tempos." e corta para o cartão final, onde
// entra a chamada do app. Sai a cena da pergunta, para o fim do trecho não trazer a transição para ela.
(() => { const i = SCENES.findIndex((s) => s.f === scPergunta); SCENES[i - 1].b = SCENES[i].b; SCENES.splice(i, 1); })();
// Cartão final no meio do quadro, igual ao da nova-jerusalem: o endCard() do 16:9 deixa a direita livre para a tela
// final do YouTube, que o Instagram e o Facebook não têm.
SCENES[SCENES.length - 1].f = (t) => {
  const lt = t - (AUDIO_END + 0.25), swim = E.out(prog(lt, 0.0, 0.9)), wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), lg = E.out(prog(lt, 1.8, 2.2)), selo = pop(lt, 1.2, 0.45);
  return { svg: `<rect width="${W}" height="${H}" fill="${C.paper}"/>`, html: `<div class="end" style="left:0;right:0;width:auto;top:210px">
    <div class="logo">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(${f1(lerp(-420, 0, swim))}px)">${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:${wm};transform:translateX(${f1((1 - wm) * 40)}px)">${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="opacity:${hd};transform:translateY(${f1((1 - hd) * 20)}px);margin-top:56px;font-size:72px">Faça seu plano sob medida</div>
    <div style="margin-top:64px;display:flex;align-items:center;gap:28px;opacity:${clamp(selo)};transform:scale(${f1(selo * 100) / 100})"><img src="assets/app-store-badge.svg" style="height:124px;width:auto"><img src="assets/google-play-badge.png" style="height:162px;width:auto"></div>
  </div>
  <div class="legal" style="left:0;right:0;width:auto;opacity:${lg}">Apple, o logotipo da Apple e App Store são marcas da Apple Inc., registradas nos EUA e em outros países.<br>Google Play e o logotipo do Google Play são marcas da Google LLC.</div>` };
};
