#!/usr/bin/env python3
# Som do "Salmo 22" no estilo novo: a narração (já no vídeo, -14 LUFS), a música composta (musica.py, uma peça por
# parte) baixa sob a voz e subindo nas pausas, e os efeitos das cenas (som.json, lista SOM do scenes.js) da biblioteca
# assets/sons/.
#   python3 episodios/salmo-22-novo/som.py     (out/salmo-22-novo.mp4 -> out/salmo-22-novo-som.mp4)
#   --so-fundo   grava out/salmo-22-novo-fundo.wav (só música e efeitos, para conferir o nível)
import json, os, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
EP = os.path.basename(AQUI)
SR = 48000
VIDEO = os.path.join(RAIZ, 'out', EP + '.mp4')
SAIDA = os.path.join(RAIZ, 'out', EP + '-som.mp4')
D = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SEGS, DUR = D['SEGS'], D['DURATION']
N = int(DUR * SR) + SR
db = lambda d: 10 ** (d / 20)


def ler(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


def suave(x, seg):
    n = max(1, int(seg * SR)); c = np.cumsum(np.concatenate([[0.0], x]))
    a = np.clip(np.arange(len(x)) - n // 2, 0, len(x)); b = np.clip(a + n, 0, len(x))
    return (c[b] - c[a]) / np.maximum(b - a, 1)


def rms(x): return float(np.sqrt((x ** 2).mean()) + 1e-12)


voz = ler(VIDEO)[:N]
voz = np.pad(voz, ((0, N - len(voz)), (0, 0)))
rv = rms(voz[voz.any(1)])

# ---- música: cada peça no seu início, nivelada; envelope baixo sob a fala e mais alto nas pausas
mus = np.zeros((N, 2))
for nome in ['abertura', 'cenas', 'grito', 'resposta']:
    p = os.path.join(AQUI, 'sons', nome + '.mp3')
    if not os.path.exists(p): sys.exit(f'✘ falta {p} (rode o musica.py)')
    ini = json.load(open(p[:-4] + '.json', encoding='utf-8'))['inicio_no_video']
    x = ler(p); x = x / rms(x) * rv * db(-11)
    a = int(ini * SR); b = min(N, a + len(x)); x = x[:b - a].copy()
    f = min(len(x), int(0.25 * SR)); x[:f] *= np.linspace(0, 1, f)[:, None]
    mus[a:b] += x
fala = np.zeros(N)
for s in SEGS:
    for a, b in s[3]: fala[int(max(0, a - 0.15) * SR):int((b + 0.25) * SR)] = 1
pausa = 1 - fala
g = db(-8) * fala + db(-1) * pausa                 # sob a voz ~ -22 dB da voz; nas pausas ~ -15 dB
fimFala = D['AUDIO_END']
g[int((fimFala + 0.3) * SR):] = db(0)              # tela final: a música cheia, fechando
g = suave(suave(g, 0.35), 0.35)
mus *= g[:, None]
fo = int(2.5 * SR); mus[-fo - SR:-SR] *= np.linspace(1, 0, fo)[:, None]; mus[-SR:] = 0

# ---- efeitos
efx = np.zeros((N, 2)); cache = {}
for t, nome, vol, *dur in D['SOM']:
    p = os.path.join(RAIZ, 'assets', 'sons', nome + '.mp3')
    if not os.path.exists(p): continue
    if nome not in cache:
        x = ler(p); cache[nome] = x / (np.abs(x).max() + 1e-9)
    x = cache[nome]
    if dur: x = x[:int(dur[0] * SR)].copy(); k = min(len(x), int(0.3 * SR)); x[-k:] *= np.linspace(1, 0, k)[:, None]
    a = int(t * SR); b = min(N, a + len(x))
    if a >= N: continue
    efx[a:b] += x[:b - a] * vol * rv * 2.2
fundo = mus + efx
if '--so-fundo' in sys.argv:
    out = os.path.join(RAIZ, 'out', EP + '-fundo.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', out], input=fundo.astype(np.float64).tobytes(), check=True)
    print(out); sys.exit()
mix = voz + fundo
pico = np.abs(mix).max()
if pico > 0.97: mix *= 0.97 / pico
print(f'voz rms {20*np.log10(rv):.1f} dB · música sob a voz {20*np.log10(rms(mus[fala>0.5])+1e-9):.1f} dB · pico {20*np.log10(pico):.1f} dB')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-',
                '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', SAIDA],
               input=mix.astype(np.float64).tobytes(), check=True)
print(SAIDA)
