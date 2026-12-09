#!/usr/bin/env python3
# Som dos curtos recortados de pedro-negou-jesus, a partir da mixagem do longo:
#   python3 episodios/pedro-negou-jesus/som.py --so-fundo --so-musica --so-audio     (uma vez: out/pedro-negou-jesus.wav, -fundo.wav, -musica.wav)
#   python3 episodios/pedro-negou-jesus/som_curtos.py <nome-da-saida>                 (depois do corte.cjs)
# - Trechos do longo: a mixagem do longo nos mesmos pontos, com a música a 50% (pedido do Giovanni em 2026-12-01).
# - Aberturas próprias (frases 158 a 161, depois do fim do longo): a voz nova (narration.mp3) no nível da voz do longo,
#   sobre o fundo do longo nos trechos de onde vêm as cenas (CURTO_ORIGEM do cenas/curto.js), para os efeitos baterem.
# - Cartão final: o fundo do fim do longo.
# Grava out/<nome>-som.wav; out/<nome>.mp4 passa a ter o som, e o vídeo só com a voz fica em out/<nome>-sem-trilha.mp4.
import json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); OUT = os.path.join(RAIZ, 'out')
EP = os.path.basename(AQUI); NOME = sys.argv[1]
SR = 48000
db2 = lambda d: 10 ** (d / 20)

def ler(arq):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', arq, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']), np.float32).reshape(-1, 2).astype(np.float64)

data = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
DUR = float(re.search(r'const DURATION = ([\d.]+)', data).group(1))
SEGS = [(float(a), float(b)) for a, b in re.findall(r"^\s*\[([\d.]+), ([\d.]+), '", data, re.M)]
ORIGEM = [(int(i), float(t0)) for i, t0 in re.findall(r"^\s*\[(\d+), ([\d.]+), '", open(os.path.join(AQUI, 'cenas', 'curto.js'), encoding='utf-8').read(), re.M)]
mix_l, fundo_l, mus_l = (ler(os.path.join(OUT, f'{EP}{s}.wav')) for s in ('', '-fundo', '-musica'))
n = min(len(mix_l), len(fundo_l), len(mus_l))
mix_l, fundo_l, mus_l = mix_l[:n], fundo_l[:n], mus_l[:n]
voz_l = mix_l - fundo_l
cama = fundo_l - 0.5 * mus_l            # fundo dos curtos: música a 50%, efeitos inteiros
longo = voz_l + cama
narr = ler(os.path.join(AQUI, 'narration.mp3'))

def origem(t):
    """Onde, no longo, está a cena (e o fundo) do instante t de uma abertura própria (o mesmo mapa do cenas/curto.js)."""
    for k, (i, t0) in enumerate(ORIGEM):
        a = SEGS[i][0] - 0.2
        prox = ORIGEM[k + 1][0] if k + 1 < len(ORIGEM) else None
        b = SEGS[i + 1][0] - 0.2 if prox == i + 1 else SEGS[i][1] + 0.8
        if a - 0.3 <= t < b:
            return t0 + (t - a)
    raise ValueError(f'{t:.2f} s não está em nenhuma abertura')

def rms_fala(x):
    h = 960; e = np.sqrt((x[: len(x) // h * h] ** 2).mean(1).reshape(-1, h).mean(1)); j = e > e.max() * 0.2
    return np.sqrt((e[j] ** 2).mean())

g_voz = rms_fala(voz_l[int(395 * SR):int(560 * SR)]) / rms_fala(narr[int(395 * SR):int(560 * SR)]) * db2(1.5)  # a voz do longo na mixagem / na narração crua; +1,5 dB: medida no curto 1, a abertura saía 2 dB abaixo do resto
mapa = json.load(open(os.path.join(OUT, NOME + '.corte.json'), encoding='utf-8'))
F = int(0.03 * SR)
rampa = lambda m: np.sin(np.linspace(0, np.pi / 2, m)) ** 2
pedacos = []
for a, b in mapa['trechos']:
    i0, i1 = int(round(a * SR)), int(round(b * SR)); m = i1 - i0
    if a < DUR:
        p = longo[i0:i1].copy()
    else:
        p = narr[i0:i1] * g_voz
        src = np.array([int(round(origem(a + j / SR) * SR)) for j in range(0, m, 480)])
        idx = np.clip((src[:, None] + np.arange(480)[None, :]).ravel()[:m], 0, n - 1)
        p = p + cama[idx]
    p[:F] *= rampa(F)[:, None]; p[-F:] *= rampa(F)[::-1][:, None]
    pedacos.append(p)
mix = np.concatenate(pedacos)
r = int(1.5 * SR); mix[-r:] *= rampa(r)[::-1][:, None]

def gravar(x, arq):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', arq], input=x.astype(np.float32).tobytes(), check=True)
tmp = os.path.join(OUT, NOME + '-som.wav'); gravar(mix, tmp)
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
mix = mix * db2(-14.0 - float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]))
teto = db2(-1.2)
if np.abs(mix).max() > teto:
    h = 240; nb = len(mix) // h; env = np.abs(mix[: nb * h]).reshape(nb, h, 2).max((1, 2)); g = np.minimum(1, teto / np.maximum(env, 1e-9))
    g = np.minimum.reduce([np.roll(g, s) for s in range(-3, 2)]); g = np.convolve(g, np.ones(9) / 9, mode='same')
    g = np.concatenate([np.repeat(g, h), np.full(len(mix) - nb * h, g[-1])]); mix = np.clip(mix * g[:, None], -teto, teto)
gravar(mix, tmp)
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print(f'{tmp}: {len(mix) / SR:.2f} s, {re.findall(r"I:\s+(-?[\d.]+) LUFS", med)[-1]} LUFS, pico {re.findall(r"Peak:\s+(-?[\d.]+) dBFS", med)[-1]} dBFS, voz nova x{g_voz:.2f}')
mp4 = os.path.join(OUT, NOME + '.mp4'); seco = os.path.join(OUT, NOME + '-sem-trilha.mp4')
if os.path.exists(mp4):
    if not os.path.exists(seco) or os.path.getmtime(mp4) > os.path.getmtime(seco) + 1:
        os.replace(mp4, seco)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', seco, '-i', tmp, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], check=True)
    print(mp4)
