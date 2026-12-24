#!/usr/bin/env python3
# Trilha do "David and Goliath" (inglês) sem gerar nada: as peças por capítulo aprovadas no português
# (episodios/davi-golias/sons/caps, video-to-music de 23/12/2026) reajustadas ao tempo da narração em inglês.
# Cada peça tem a janela que ocupava no português e as âncoras (tempo no português -> tempo no inglês); entre duas
# âncoras o trecho é esticado ou encolhido sem mudar a altura (atempo). No confronto as âncoras são os instantes da
# animação: a pedra sai, acerta, o gigante bate no chão e o tema entra em "David struck down".
#   python3 episodios/davi-golias-en/trilha_en.py            -> out/davi-golias-en-audio.wav (voz + música, -14 LUFS)
#   python3 episodios/davi-golias-en/trilha_en.py --so-fundo -> out/davi-golias-en-fundo.wav (só a música)
import os, subprocess, sys
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
CAPS = os.path.join(RAIZ, 'episodios', 'davi-golias', 'sons', 'caps'); SR = 48000
DUR = 460.98                      # DURATION do data.js
db = lambda d: 10 ** (d / 20)
rms = lambda y: float(np.sqrt(np.mean(y ** 2) + 1e-12))

def ler(p, af=''):
    # o aresample fica por último: o loudnorm devolve 192 kHz, e lido como 48 kHz a voz sai 4x mais lenta
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-af', (af + ',' if af else '') + f'aresample={SR}', '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)

def esticar(y, dur):
    """y com a duração dur (s), mesma altura."""
    r = (len(y) / SR) / dur
    if abs(r - 1) < 0.004: return y[:int(dur * SR)]
    o = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', f'atempo={r:.5f}', '-f', 'f64le', '-'], input=y.tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(o, np.float64).reshape(-1, 2)

# (peça, [(tempo no português, tempo no inglês), ...], dB em relação à base). A base é 13 dB abaixo da voz.
PECAS = [
    ('c1', [(0, 0), (27, 25.0)], 0),
    ('c2', [(27, 25.0), (99, 95.55)], 0),
    ('c3-jesse', [(100.2, 96.68), (156.2, 151.57)], -1.5),
    ('c4', [(156.2, 151.57), (243.4, 244.76)], -2),
    ('c5', [(243.4, 244.76), (318, 318.97)], -1.5),
    ('c6', [(318, 318.97), (357, 360.46)], 1),
    ('c8-confronto', [(357, 360.46), (366.24, 370.08), (377.98, 381.78), (379.26, 383.18), (384.26, 388.58), (388.68, 393.2), (399, 402.02), (414, 416.96)], 5),
    ('c7', [(414, 416.96), (442.8, 448.08), (455.7, DUR)], -3.5),
]
N = int(DUR * SR); mus = np.zeros((N, 2))
voz = ler(os.path.join(AQUI, 'narration.mp3'), 'loudnorm=I=-14:TP=-1.5:LRA=11')
_dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(AQUI, 'narration.mp3')]))
assert abs(len(voz) / SR - _dur) < 0.2, f'voz com {len(voz) / SR:.1f} s, narração com {_dur:.1f} s: velocidade errada'
voz = voz[:N]; voz = np.pad(voz, ((0, N - len(voz)), (0, 0)))
env = np.abs(voz).max(1); rv = rms(voz[env > db(-40)])
for nome, anc, d in PECAS:
    x = ler(os.path.join(CAPS, nome + '.mp3')); p0 = anc[0][0]; partes = []
    for (pa, ea), (pb, eb) in zip(anc, anc[1:]):
        partes.append(esticar(x[int((pa - p0) * SR):int((pb - p0) * SR)].copy(), eb - ea))
    y = partes[0]
    for q in partes[1:]:          # emenda com 30 ms de fusão
        k = int(0.03 * SR); w = np.linspace(0, 1, k)[:, None]
        y = np.concatenate([y[:-k], y[-k:] * (1 - w) + q[:k] * w, q[k:]])
    y = y * (rv * db(-13 + d) / rms(y))
    fi, fo = int(0.35 * SR), int((2.5 if nome == 'c7' else 0.6) * SR)
    y[:fi] *= np.linspace(0, 1, fi)[:, None]; y[-fo:] *= np.linspace(1, 0, fo)[:, None]
    a = int(anc[0][1] * SR); b = min(N, a + len(y)); mus[a:b] += y[:b - a]
    print(f'{nome:14s} {anc[0][1]:6.1f} a {anc[-1][1]:6.1f}  {20 * np.log10(rms(y) / rv):+.1f} dB da voz')
OUT = os.path.join(RAIZ, 'out'); os.makedirs(OUT, exist_ok=True)
so = '--so-fundo' in sys.argv
mix = mus if so else voz + mus
saida = os.path.join(OUT, 'davi-golias-en-' + ('fundo' if so else 'audio') + '.wav')
def lufs(x):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.tobytes(), capture_output=True)
    t = r.stderr.decode(); t = t[t.rfind('Summary:'):]
    return float(t.split('I:')[1].split('LUFS')[0])
if not so: mix = mix * db(-13.1 - lufs(mix))       # volume final: -14 LUFS; o limitador só segura os picos (teto -1,5 dBFS)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'alimiter=limit=0.84:attack=3:release=80:level=false', '-ar', str(SR), saida], input=mix.tobytes(), check=True)
print(saida)
