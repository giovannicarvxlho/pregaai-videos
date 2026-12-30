// Monta vídeos cortados de um episódio já narrado e animado, sem narração nova:
//   node tools/corte.cjs episodios/<ep>/corte.json [nome-da-saida]
// O corte.json diz o episódio de origem e, para cada saída, as frases que ficam (índices do SEGS do data.js
// da origem). O vídeo final pula o resto: cada quadro chama as cenas e a legenda da origem no tempo certo
// (render.cjs com CORTE), e o áudio é a mesma narração, cortada nos mesmos pontos.
// Serve para o longo de 4 a 5 min recortado de um longo maior e para os curtos verticais tirados do longo.
//
// Campos de cada saída: nome (sai em out/<nome>.mp4), frases (na ordem em que entram no vídeo), cartao (segundos do cartão final, sem áudio),
// inicio (segundos de imagem antes da 1ª fala; padrão até 0,15), folga (segundos de pausa que ficam depois da última frase de cada trecho; padrão 0,6; menos aperta o ritmo e não deixa
// a cena seguinte da origem aparecer por um instante no fim do trecho; também aceita um objeto por frase, { "padrao": 0.6, "80": 1.6 },
// para a pausa depois de uma frase só, como o respiro depois de um nome), antes (segundos antes da 1ª fala de cada trecho, no máximo 0,15
// por padrão; { "padrao": 0, "18": 0.1 } por frase: 0 quando a cena da frase começa seca na fala e a cena da frase cortada não pode
// aparecer por uns quadros no começo do trecho).
// corta: [[de, ate], ...] em segundos da origem, tira uma pausa no meio de um trecho.
// SO_MAPA=1 só escreve out/<nome>.corte.json, para revisar quadros com CORTE=... node preview.cjs.
// tiktok (também gera out/<nome>-tiktok.mp4, sem o cartão; com um índice de frase, termina nela), layout ("foco" para curto, a versão que vai
// para as três redes desde 12/11/2026: a cena enche a tela vertical, com a janela de cada cena ou frase no campo foco; "cheia", antiga, saiu de
// uso: cena 16:9 no meio e a mesma cena desfocada em volta; "vertical": recorte com faixas), foco (enquadramento do layout foco:
// { padrao: {cx, cy, z, empurra}, cena: {"<índice da cena>": {cx, cy, z, ate: {cx, cy, z}}}, frase: {"<índice da frase>": {...}} },
// em unidades da cena 1920×1080; "chaves": [[segundos da narração, {cx, cy, z}], ...] no lugar de "ate", para a câmera ir e voltar
// dentro de uma cena; sem foco, a janela fica no meio e empurra devagar), gancho (texto do gancho no 1º quadro, até ~3 s;
// obrigatório em curto; no longo 16:9 só com a versão do Instagram, em duas linhas separadas por "|"), gancho_ate (até quando o gancho
// fica, em segundos do vídeo; padrão 3), titulo (texto fixo em cima, no curto; *palavra* sai em azul), cta (banner do app a cada 30 s) e refs (as
// referências do cartão final, quando o corte tira capítulos que o cartão da origem citava), cinema (true: camada de cinema na cena, com cor,
// vinheta e câmera que varia de plano a plano; teste de 2026-12-16) e imagem (lista de trechos em que a imagem vem de outro instante da
// origem e a legenda e o áudio seguem a fala: { de, ate, t, vel } em segundos do vídeo final, para a abertura em montagem, ou { frase, t, ate_t }
// para esticar uma cena em câmera lenta por toda a frase, de t até ate_t da narração).
const { execFileSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const cfgPath = process.argv[2];
if (!cfgPath) { console.error('uso: node tools/corte.cjs episodios/<ep>/corte.json [nome-da-saida]'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const so = process.argv[3];
const N = Number(process.env.N || 3);
const OUT = path.join(RAIZ, 'out');
fs.mkdirSync(OUT, { recursive: true });

// SEGS e o resto do data.js da origem
const dataJs = fs.readFileSync(path.join(RAIZ, 'episodios', cfg.fonte, 'data.js'), 'utf8');
const D = new Function(dataJs.replace(/^const FORMAT.*$/m, '') + '; return { SEGS, AUDIO_END, DURATION, PARTS: typeof PARTS === "undefined" ? null : PARTS };')();
const SEGS = D.SEGS;

// Narração da origem (o longo vem em partes; o juntar.py monta o narration.mp3 se faltar)
const dirFonte = path.join(RAIZ, 'episodios', cfg.fonte);
const narr = path.join(dirFonte, 'narration.mp3');
if (!fs.existsSync(narr)) {
  const py = ['python3', 'python'].find((p) => { try { execFileSync(p, ['--version']); return true; } catch { return false; } });
  execFileSync(py, [path.join(RAIZ, 'tools', 'juntar.py'), dirFonte], { stdio: 'inherit' });
}

// Frases que ficam → trechos contínuos da narração, na ordem do corte.json. Cada trecho começa um pouco antes
// da 1ª frase e termina com a pausa natural depois da última (no máximo 0,6 s), para o corte respirar como a fala.
// A ordem é a da lista: um curto pode abrir com uma frase gravada depois da fala do longo (a abertura própria
// do curto, que o longo não usa) e seguir com as frases do meio.
function trechos(frases, folga = 0.6, inicio = null, antesCfg = null) {
  const lista = [...new Set(frases)], out = [];
  const por = (cfg, i, padrao) => (cfg !== null && typeof cfg === 'object' ? cfg[i] ?? cfg.padrao ?? padrao : cfg ?? padrao);
  for (let k = 0; k < lista.length; k++) {
    let j = k;
    while (j + 1 < lista.length && lista[j + 1] === lista[j] + 1) j++;
    const i0 = lista[k], i1 = lista[j];
    // inicio (campo do corte.json): segundos antes da 1ª fala no 1º trecho, quando o curto abre com a imagem antes da voz
    const teto = por(antesCfg, i0, 0.15), fg = por(folga, i1, 0.6);
    const antes = k === 0 && inicio != null ? inicio : i0 > 0 ? Math.min(teto, (SEGS[i0][0] - SEGS[i0 - 1][1]) / 2) : Math.min(teto, SEGS[i0][0]);
    const depois = i1 + 1 < SEGS.length ? Math.min(fg, SEGS[i1 + 1][0] - SEGS[i1][1]) : fg;
    out.push([+(SEGS[i0][0] - antes).toFixed(3), +(SEGS[i1][1] + depois).toFixed(3)]);
    k = j;
  }
  return out;
}

// Instante do vídeo final (tv) de um instante t da narração que está dentro de um dos trechos.
const tvDe = (trs, t) => { let acc = 0; for (const [a, b] of trs) { if (t >= a - 1e-6 && t <= b + 1e-6) return acc + (t - a); acc += b - a; } return null; };
// Campo imagem do corte.json → [[de, ate, t, vel], ...] em segundos do vídeo final (o index.html lê assim).
function imagens(lista, fala) {
  return (lista || []).map((m) => {
    let de = m.de, ate = m.ate;
    if (m.frase != null) {
      const [s0, s1] = SEGS[m.frase], tr = fala.find(([a, b]) => s0 >= a - 1e-6 && s0 <= b);
      if (!tr) throw new Error(`imagem: a frase ${m.frase} não está no corte`);
      // a frase inteira: do começo do trecho (ou 0,15 s antes da fala) até a frase seguinte do mesmo trecho (ou o fim do trecho)
      const prox = m.frase + 1 < SEGS.length && SEGS[m.frase + 1][0] < tr[1] ? SEGS[m.frase + 1][0] - 0.15 : tr[1];
      de = tvDe(fala, Math.max(tr[0], s0 - 0.15)); ate = tvDe(fala, Math.max(s1, prox));
    }
    const vel = m.vel ?? (m.ate_t != null ? (m.ate_t - m.t) / (ate - de) : 1);
    return [+de.toFixed(3), +ate.toFixed(3), m.t, +vel.toFixed(4)];
  });
}

const roda = (cmd, args, env = {}) => new Promise((ok, erro) => {
  const p = spawn(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env }, cwd: RAIZ });
  p.on('close', (c) => (c === 0 ? ok() : erro(new Error(`${cmd} saiu com ${c}`))));
});

(async () => {
  for (const s of cfg.saidas) {
    if (so && s.nome !== so) continue;
    const fala = trechos(s.frases, s.folga ?? 0.6, s.inicio ?? null, s.antes ?? null);
    // corta: trechos da origem que saem mesmo no meio de frases seguidas (ex.: uma pausa longa entre duas frases)
    for (const [x, y] of s.corta || []) {
      const n = fala.findIndex(([a, b]) => a < x && b > y);
      if (n < 0) throw new Error(`corta: ${x} a ${y} não está dentro de um trecho`);
      fala.splice(n, 1, [fala[n][0], x], [y, fala[n][1]]);
    }
    const tFala = fala.reduce((acc, [a, b]) => acc + b - a, 0);
    const video = [...fala];
    // Cartão final: o trecho da origem onde ele começa, só a imagem (o áudio da origem ali não entra).
    if (s.cartao) {
      const t0 = Number(s.cartao_inicio ?? cfg.cartao_inicio ?? (D.AUDIO_END + 0.2)); // a saída pode ter o próprio cartão
      video.push([t0, t0 + s.cartao]);
    }
    const total = video.reduce((acc, [a, b]) => acc + b - a, 0);
    const mapaPath = path.join(OUT, `${s.nome}.corte.json`);
    fs.writeFileSync(mapaPath, JSON.stringify({ trechos: video, frases: s.frases, layout: s.layout || null, titulo: s.titulo || null, cta: !!s.cta, refs: s.refs || null, foco: s.foco || null, gancho: s.gancho || null, gancho_ate: s.gancho_ate || null, cinema: !!s.cinema, imagem: imagens(s.imagem, fala) }));
    console.log(`\n== ${s.nome}: ${fala.length} trechos, fala ${tFala.toFixed(1)} s, vídeo ${total.toFixed(1)} s`);
    if (process.env.SO_MAPA) continue; // só escreve o mapa (para o preview.cjs com CORTE)

    // Áudio: os mesmos trechos da narração, com 20 ms de fade em cada ponta para não estalar; silêncio no cartão.
    const wav = path.join(OUT, `${s.nome}.wav`);
    const filtro = fala.map(([a, b], i) => `[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=${(b - a - 0.02).toFixed(3)}:d=0.02[a${i}]`).join(';') +
      ';' + fala.map((_, i) => `[a${i}]`).join('') + `concat=n=${fala.length}:v=0:a=1,apad=whole_dur=${total.toFixed(3)}[out]`;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', narr, '-filter_complex', filtro, '-map', '[out]', '-ar', '48000', wav]);

    // Imagem: N workers, cada um com um bloco de quadros (render.cjs com o mapa de tempo).
    const partes = [...Array(N).keys()].map((k) => path.join(OUT, `${s.nome}_seg_${k}.mp4`));
    await Promise.all(partes.map((p, k) => roda('node', ['render.cjs', cfg.fonte, String(k), String(N), p], { CORTE: mapaPath })));
    const lista = path.join(OUT, `${s.nome}_lista.txt`);
    fs.writeFileSync(lista, partes.map((p) => `file '${p.replace(/\\/g, '/')}'`).join('\n'));
    const mp4 = path.join(OUT, `${s.nome}.mp4`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-i', wav,
      '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]', '-map', '0:v', '-map', '[a]', '-t', total.toFixed(3),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '4.2', '-r', '30',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', mp4]);
    [...partes, lista, wav].forEach((f) => fs.rmSync(f, { force: true }));
    console.log(mp4);

    // TikTok: o mesmo vídeo terminando na última fala, sem o cartão final. Com um número (tiktok: 59), termina
    // na pausa depois dessa frase (ex.: na pergunta final, sem a frase que manda ler o capítulo).
    if (s.tiktok) {
      const tk = path.join(OUT, `${s.nome}-tiktok.mp4`);
      let tFim = tFala;
      if (typeof s.tiktok === 'number') {
        const n = s.tiktok, alvo = SEGS[n][1] + (n + 1 < SEGS.length ? Math.min(0.6, SEGS[n + 1][0] - SEGS[n][1]) : 0.6);
        let acc = 0;
        for (const [a, b] of fala) { if (alvo <= b) { tFim = acc + Math.max(0, alvo - a); break; } acc += b - a; }
      }
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp4, '-t', tFim.toFixed(3), '-c:v', 'libx264', '-preset', 'slow', '-crf', '17',
        '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tk]);
      console.log(tk);
    }
  }
})().catch((e) => { console.error('ERRO:', e.message); process.exit(1); });
