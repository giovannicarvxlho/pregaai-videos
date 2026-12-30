// Versão em pé (9:16) do longo da Jezabel para TikTok, Instagram e Facebook. As cenas são as do episodios/jezabel-historia-novo;
// aqui só mudam a câmera, refeita plano a plano para a tela vertical, e o tempo: o vídeo final do Giovanni segura 3 s em Jezabel,
// com a música, depois de "Essa é a história de Jezabel.", então tudo o que vem depois entra 3 s mais tarde.
//   node episodios/jezabel-vertical/montar.cjs    grava data.js e scenes.js
// Render: tools/corte.cjs com SO_MAPA=1 (layout foco) e render.cjs; o som é o da mixagem dele, fora do repositório (música de terceiros).
const fs = require('fs');
const path = require('path');
const AQUI = __dirname, ORIG = path.join(AQUI, '..', 'jezabel-historia-novo');
const PAUSA = 3, T_PAUSA = 27.73, I_PAUSA = 6; // segundos a mais, onde entram e a 1ª frase depois deles

// ---- data.js no tempo do vídeo final
const troca = (txt, de, para) => { if (!txt.includes(de)) throw new Error('não achei: ' + de.slice(0, 80)); return txt.replace(de, () => para); };
let d = fs.readFileSync(path.join(ORIG, 'data.js'), 'utf8');
const D = new Function(d + '; return { SEGS, AUDIO_END, DURATION, BOCA };')();
const mais = (x) => (Array.isArray(x) ? x.map(mais) : typeof x === 'number' ? +(x + PAUSA).toFixed(2) : x);
const segs = D.SEGS.map((s, i) => (i < I_PAUSA ? s : mais(s)));
d = d.replace(/const SEGS = \[[\s\S]*?\n\];/, () => 'const SEGS = [\n' + segs.map((s) => '  ' + JSON.stringify(s) + ',').join('\n') + '\n];');
d = d.replace(/const AUDIO_END = .*/, `const AUDIO_END = ${mais(D.AUDIO_END).toFixed(2)};`).replace(/const DURATION = .*/, `const DURATION = ${mais(D.DURATION).toFixed(2)};`);
const k = Math.round(T_PAUSA * 30);
d = d.replace(/const BOCA = '.*';/, () => `const BOCA = '${D.BOCA.slice(0, k)}${'0'.repeat(PAUSA * 30)}${D.BOCA.slice(k)}';`);
fs.writeFileSync(path.join(AQUI, 'data.js'), '// GERADO pelo montar.cjs a partir do jezabel-historia-novo (não edite).\n' + d);

// ---- scenes.js com a câmera em pé
let s = fs.readFileSync(path.join(ORIG, 'scenes.js'), 'utf8').replace(/^.*\n/, '// GERADO pelo montar.cjs a partir do jezabel-historia-novo (não edite).\n');
s = troca(s, 'function PlJ(a, b, o, ref) {\n', fs.readFileSync(path.join(AQUI, 'camera.js'), 'utf8') + 'function PlJ(a, b, o, ref) {\n  const nPlano = NPLANO++;\n');
s = troca(s, "    const c = typeof o.cam === 'function' ? o.cam(t, p, u) : mixPose(o.cam[0], o.cam[1], (o.ez || E.inOut)(p));\n    let svg = filmar(L,", '    const c = camV(nPlano, a, b, o, t, p, u);\n    let svg = filmar(L,');
s = troca(s, "    return acabarJ(svg + (o.por ? o.por(t, p, u, c) : ''), fo);", "    return acabarJ(svg + (o.por ? o.por(t, p, u, c) : '') + irisV(nPlano, t), fo);");
s = troca(s, 'r.svg + PE_LEGENDA', 'r.svg');
s = troca(s, '<rect x="-300" y="-300" width="2520" height="1700" fill="#EAF3FD"/>', '<rect x="-900" y="-900" width="3800" height="3200" fill="#EAF3FD"/>');
// o celular inteiro acima da legenda, e o cartão final em pé (o dos curtos: "Faça seu plano sob medida" e os dois selos)
s = troca(s, 'return out(cam(s, 960, 520, z), { vig: 0.4 });', 'return out(cam(s, 960, 455, z * 0.62), { vig: 0.4 });');
const magos = fs.readFileSync(path.join(AQUI, '..', 'magos-casa', 'cenas', 'planos9.js'), 'utf8');
s = troca(s, 'const FIM = [{', magos.match(/function cartaoPlano[\s\S]*?\n}\n/)[0].replace(/const svg = abre >= 1[^\n]*/, 'const svg = `<rect x="-20" y="-20" width="${W}" height="1200" fill="${C.paper}"/>`;') + 'const FIM = [{');
s = troca(s, "f: (t) => endCard(t, T_BAIXA, ['1 Reis 21', '2 Reis 9'], { soApp: true })", 'f: (t) => cartaoPlano(t, T_BAIXA)');
fs.writeFileSync(path.join(AQUI, 'scenes.js'), s);
console.log('data.js e scenes.js prontos');
