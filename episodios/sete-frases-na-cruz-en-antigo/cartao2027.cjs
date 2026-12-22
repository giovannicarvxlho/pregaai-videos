// Monta episodios/sete-frases-na-cruz-en-antigo-2027/ (temporária): a tela final de sete-frases-na-cruz-en trocada
// pelo cartão de 2027 (carimbo "2027" e "Start 2027 with a Bible plan made just for you"), para repostar o vídeo com a
// chamada de Ano Novo sem gastar crédito. Depois: T0=505.48 T1=510.98 bash build.sh sete-frases-na-cruz-en-antigo-2027
// e trocar só os quadros do cartão no vídeo pronto, mantendo o áudio.
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..', '..');
const B = 'sete-frases-na-cruz-en', P = 'sete-frases-na-cruz-en-antigo-2027';
const d = path.join(raiz, 'episodios', P);
fs.mkdirSync(d, { recursive: true });
fs.copyFileSync(path.join(raiz, 'episodios', B, 'data.js'), path.join(d, 'data.js'));
const fim = 'const scFim = (t) => telaFinal(t, AUDIO_END + 0.2);';
let s = fs.readFileSync(path.join(raiz, 'episodios', B, 'scenes.js'), 'utf8');
if (s.split(fim).length !== 2) throw new Error('não achei o scFim no scenes.js de ' + B);
const cartao = `
// Cartão de 2027: carimbo vermelho de tinta com o ano, o logo e a chamada de Ano Novo, os selos em inglês.
function tela2027(t, t0) {
  const lt = t - t0;
  const swim = E.out(prog(lt, 0.0, 0.9)), fx = lerp(-420, 0, swim), wig = Math.sin(lt * 9) * 6 * (1 - swim * 0.7);
  const wm = E.out(prog(lt, 0.55, 1.05)), hd = E.out(prog(lt, 0.85, 1.25)), bd = pop(lt, 1.2, 0.45), gp = pop(lt, 1.4, 0.45), ip = E.out(prog(lt, 1.7, 2.1)), lg = E.out(prog(lt, 1.8, 2.2));
  const st = clamp(prog(lt, 0.35, 0.6)), sc = lerp(1.8, 1, E.out(st));
  const up = (p) => \`opacity:\${f1(clamp(p) * 100) / 100};transform:translateY(\${f1((1 - p) * 20)}px)\`;
  const tinta = '#C62A2A';
  const carimbo = \`<svg viewBox="0 0 520 230" style="width:520px;height:230px;position:absolute;left:700px;top:40px;opacity:\${f1(st * 0.92 * 100) / 100};transform:rotate(-6deg) scale(\${f1(sc * 100) / 100})">
    <defs><filter id="tinta27"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.7 1.3"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>
    <g filter="url(#tinta27)" fill="none" stroke="\${tinta}">
      <rect x="10" y="10" width="500" height="210" rx="22" stroke-width="10"/>
      <rect x="28" y="28" width="464" height="174" rx="12" stroke-width="4"/>
      <text x="260" y="168" text-anchor="middle" font-family="Gasoek One" font-size="150" fill="\${tinta}" stroke="none" letter-spacing="6">2027</text>
    </g></svg>\`;
  const html = \`\${carimbo}<div class="end" style="left:0;right:0;width:auto;top:300px">
    <div class="logo" style="transform:scale(0.8)">
      <svg class="fish" viewBox="0 0 400 200" style="transform:translateX(\${f1(fx)}px) rotate(\${f1(wig)}deg)">\${fishGlyph(C.b500, C.paper)}</svg>
      <svg class="wm" viewBox="0 0 651 100" preserveAspectRatio="none" style="opacity:\${wm};transform:translateX(\${f1((1 - wm) * 40)}px)">\${wordmark(C.ink)}</svg>
    </div>
    <div class="end-head" style="\${up(hd)};margin-top:24px;font-size:68px;text-align:center">Start 2027 with a Bible plan<br>made just for you</div>
    <div style="display:flex;gap:40px;margin-top:44px;justify-content:center;align-items:center">
      <img src="assets/app-store-badge-en.svg" style="height:150px;width:auto;opacity:\${f1(clamp(bd) * 100) / 100};transform:scale(\${f1(bd * 100) / 100})">
      <img src="assets/google-play-badge-en.png" style="height:225px;width:auto;margin:-37px;opacity:\${f1(clamp(gp) * 100) / 100};transform:scale(\${f1(gp * 100) / 100})">
    </div>
    <div class="end-web" style="\${up(ip)};margin-top:30px">Search <b>PregaAI</b></div>
  </div>
  <div class="legal" style="left:0;right:0;width:auto;opacity:\${lg}">Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.<br>Google Play and the Google Play logo are trademarks of Google LLC.</div>\`;
  return { svg: \`<rect width="\${W}" height="\${H}" fill="\${C.paper}"/>\`, html };
}
const scFim = (t) => tela2027(t, AUDIO_END + 0.2);`;
fs.writeFileSync(path.join(d, 'scenes.js'), s.replace(fim, cartao));
fs.copyFileSync(path.join(raiz, 'episodios', B, 'narration.mp3'), path.join(d, 'narration.mp3'));
console.log(P + ': cartão de 2027 no lugar da tela final');
