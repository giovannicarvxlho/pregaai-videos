# Trilha do confronto (357 a 414 s) com faixas livres, no molde medido na referência:
# música o tempo todo sob a voz (~13 LU abaixo), sobe nas pausas, corta para silêncio antes do impacto, volta com peso.
import subprocess, numpy as np, sys
from scipy.signal import butter, sosfilt
SR = 48000; A, B = 357.0, 414.0; N = int((B - A) * SR)
def ler(f, ss, t, ch=2):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss), '-t', str(t), '-i', f, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()
banda = butter(2, [300, 4000], 'bandpass', fs=SR, output='sos')
def nivel(x):  # dB na faixa da voz
    y = sosfilt(banda, x.mean(axis=1)); return 10 * np.log10(np.mean(y ** 2) + 1e-12)
voz = ler('/home/claude/pregaai-videos/out/davi-golias.mp4', A, B - A, 1)
voz = np.pad(voz, ((0, max(0, N - len(voz))), (0, 0)))[:N]
# envelope da voz (fala x pausa)
v = np.abs(sosfilt(banda, voz[:, 0])); win = int(0.05 * SR); env = np.sqrt(np.convolve(v ** 2, np.ones(win) / win, 'same'))
fala = env > (np.percentile(env, 90) * 0.08)
nv = 10 * np.log10(np.mean(sosfilt(banda, voz[:, 0])[fala] ** 2))
T = '/tmp/tr/'
# (arquivo, início no vídeo, início na faixa, fim no vídeo, entrada s, saída s, dB relativo à base)
PECAS = [
    ('tensao-risen.mp3', 357.0, 48.84, 378.02, 0.8, 0.10, 0.0),
    ('tensao-hostile-planet.mp3', 378.86, 96.2, 384.5, 0.02, 0.5, 2.0),
    ('triunfo-monument.mp3', 385.0, 21.4, 414.0, 0.6, 1.6, 0.0),
]
BASE = -13.0  # música abaixo da voz, na faixa da voz, enquanto ela fala
mus = np.zeros((N, 2), np.float32)
for f, v0, t0, v1, ent, sai, db in PECAS:
    x = ler(T + f, t0, v1 - v0); n = len(x)
    x *= 10 ** ((nv + BASE + db - nivel(x)) / 20)
    g = np.ones(n); ne, ns = int(ent * SR), int(sai * SR)
    g[:ne] = np.linspace(0, 1, ne) ** 2; g[-ns:] = np.linspace(1, 0, ns) ** 2
    i = int((v0 - A) * SR); mus[i:i + n] += (x * g[:, None])[:N - i]
# automação: sobe nas pausas da fala, e o arco da cena por cima
t = np.arange(N) / SR + A
pausa = (~fala).astype(np.float32)
# só conta pausa com mais de 0,35 s; ataque e soltura suaves
k = int(0.35 * SR); longa = np.convolve(pausa, np.ones(k) / k, 'same') > 0.98
alvo = np.where(longa, 6.0, 0.0)
al = np.empty(N, np.float32); a = 0.0; up = 1 - np.exp(-1 / (0.30 * SR)); dn = 1 - np.exp(-1 / (0.18 * SR))
for i in range(N): a += (alvo[i] - a) * (up if alvo[i] > a else dn); al[i] = a
arco = np.interp(t, [357, 366, 369, 374.1, 377.9, 378.02, 378.86, 379.3, 381, 384.5, 385, 388.4, 390.9, 398.6, 399.2, 402.9, 404.4, 412.4, 414],
                    [-2, -1, 0.5, 2.5, 5.5, 5.5, 3, 3, 0, -2, -2, 1.5, 2.5, 2.5, -1.5, -1.5, 3, 3, 3])
mus *= (10 ** ((al + arco) / 20))[:, None]
mix = np.repeat(voz, 2, axis=1) + mus
pk = np.abs(mix).max()
if pk > 0.89: mix *= 0.89 / pk
open('/tmp/mix/mix.f32', 'wb').write(mix.astype(np.float32).tobytes()); open('/tmp/mix/mus.f32', 'wb').write(mus.astype(np.float32).tobytes())
# relatório: música x voz por janela de 3 s, na faixa da voz
mm = sosfilt(banda, mus.mean(axis=1)); vv = sosfilt(banda, voz[:, 0])
for s in range(0, int(B - A), 3):
    sl = slice(s * SR, (s + 3) * SR); f_ = fala[sl]
    dbm = 10 * np.log10(np.mean(mm[sl] ** 2) + 1e-12); dbv = 10 * np.log10(np.mean(vv[sl][f_] ** 2) + 1e-12) if f_.any() else float('nan')
    print(f"{A + s:5.0f}s  música {dbm:6.1f} dB  voz {dbv:6.1f} dB  dif {dbv - dbm:5.1f}")
print('pico', pk)
