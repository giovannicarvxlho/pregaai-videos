#!/usr/bin/env python3
# Som dos curtos recortados de nova-jerusalem, a partir da mixagem do longo (o mesmo do som_curtos.py de pedro-negou-jesus,
# sem aberturas próprias: todas as frases dos curtos já estão no longo).
#   python3 episodios/nova-jerusalem/som.py --so-fundo --so-musica --so-audio   (uma vez: out/nova-jerusalem.wav, -fundo.wav, -musica.wav)
#   python3 episodios/nova-jerusalem/som_curtos.py <nome-da-saida>              (depois do corte.cjs)
# - Trechos do longo: a mixagem do longo nos mesmos pontos, com a música a 50% (pedido do Giovanni em 2026-12-01).
# - Cartão final: o fundo do fim do longo (o mesmo trecho do vídeo).
# Grava out/<nome>-som.wav; out/<nome>.mp4 passa a ter o som, e o vídeo só com a voz fica em out/<nome>-sem-trilha.mp4.
import json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); OUT = os.path.join(RAIZ, 'out')
EP = os.path.basename(AQUI); NOME = sys.argv[1]
SR = 48000
db2 = lambda d: 10 ** (d / 20)

def ler(arq):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', arq, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']), np.float32).reshape(-1, 2).astype(np.float64)

mix_l, fundo_l, mus_l = (ler(os.path.join(OUT, f'{EP}{s}.wav')) for s in ('', '-fundo', '-musica'))
n = min(len(mix_l), len(fundo_l), len(mus_l))
mix_l, fundo_l, mus_l = mix_l[:n], fundo_l[:n], mus_l[:n]
longo = mix_l - 0.5 * mus_l            # a voz e os efeitos inteiros, a música a 50%
mapa = json.load(open(os.path.join(OUT, NOME + '.corte.json'), encoding='utf-8'))
F = int(0.03 * SR)
rampa = lambda m: np.sin(np.linspace(0, np.pi / 2, m)) ** 2
pedacos = []
for a, b in mapa['trechos']:
    i0, i1 = int(round(a * SR)), int(round(b * SR))
    p = longo[max(i0, 0):min(i1, n)].copy()
    if i0 < 0: p = np.concatenate([np.zeros((-i0, 2)), p])            # o curto 3 começa 0,15 s antes da 1ª fala do longo
    if i1 > n: p = np.concatenate([p, np.zeros((i1 - n, 2))])
    p[:F] *= rampa(F)[:, None]; p[-F:] *= rampa(F)[::-1][:, None]
    pedacos.append(p)
mix = np.concatenate(pedacos)
r = int(1.5 * SR); mix[-r:] *= rampa(r)[::-1][:, None]

def gravar(x, arq):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', arq], input=x.astype(np.float32).tobytes(), check=True)
def medir(arq):
    med = subprocess.run(['ffmpeg', '-hide_banner', '-i', arq, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', med)[-1])
tmp = os.path.join(OUT, NOME + '-som.wav'); gravar(mix, tmp)
mix = mix * db2(-14.0 - medir(tmp)[0])
teto = db2(-1.2)
if np.abs(mix).max() > teto:
    h = 240; nb = len(mix) // h; env = np.abs(mix[: nb * h]).reshape(nb, h, 2).max((1, 2)); g = np.minimum(1, teto / np.maximum(env, 1e-9))
    g = np.minimum.reduce([np.roll(g, s) for s in range(-3, 2)]); g = np.convolve(g, np.ones(9) / 9, mode='same')
    g = np.concatenate([np.repeat(g, h), np.full(len(mix) - nb * h, g[-1])]); mix = np.clip(mix * g[:, None], -teto, teto)
gravar(mix, tmp)
lu, pk = medir(tmp)
print(f'{tmp}: {len(mix) / SR:.2f} s, {lu:.1f} LUFS, pico {pk:.1f} dBFS')
mp4 = os.path.join(OUT, NOME + '.mp4'); seco = os.path.join(OUT, NOME + '-sem-trilha.mp4')
if os.path.exists(mp4):
    if not os.path.exists(seco) or os.path.getmtime(mp4) > os.path.getmtime(seco) + 1:
        os.replace(mp4, seco)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', seco, '-i', tmp, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], check=True)
    print(mp4)
