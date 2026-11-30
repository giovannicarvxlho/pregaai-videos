#!/usr/bin/env python3
# Som do curto 2 ("O que Elias pediu depois do fogo"): voz da parte 10, música das peças do longo e alguns efeitos.
#   python3 episodios/jezabel-historia/som_curto2.py        (depois do corte.cjs; precisa de out/<nome>.mp4 e .corte.json)
# - Música: o golpe da peça do Carmelo (20,9 s dentro dela, como no longo) cai no "caiu" do gancho e de novo no fogo
#   da frase 112; o bordão escuro do ato 1 segura o meio; o lamento do Carmelo segue pelo deserto; o fecho termina
#   com o golpe (33,7 s) no fim da última fala.
# - Efeitos da biblioteca assets/sons/: fogo caindo nos dois fogos, pergaminho no recado, vento no deserto.
# - Voz na frente: música ~13 LU abaixo enquanto fala; volume final em -14 LUFS, pico em -1,2 dBFS. Só numpy e ffmpeg.
import json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); OUT = os.path.join(RAIZ, 'out')
NOME = 'jezabel-historia-curto-2-ig'; SR = 48000
db2 = lambda d: 10 ** (d / 20)

def dec(arq, de=None, dur=None, af=None):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', f'{de:.3f}'] if de is not None else []) + ['-i', arq] + (['-t', f'{dur:.3f}'] if dur else []) + (['-af', af] if af else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.check_output(cmd), np.float32).reshape(-1, 2).astype(np.float64)

def lufs(x):
    r = subprocess.run(['ffmpeg', '-v', 'info', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True)
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr.decode())[-1])

src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
segs = re.findall(r"^\s*\[([\d.]+), ([\d.]+), '([^']*)', \[[^\]]*(?:\][^\]]*)*?\]\], \[([^\]]*)\]", src, re.M)
mapa = json.load(open(os.path.join(OUT, NOME + '.corte.json')))
(A, B) = mapa['trechos'][0]          # a fala; o 2º trecho é o cartão final (sem voz)
TOT = sum(b - a for a, b in mapa['trechos']); N = int(round(TOT * SR))
def palavra(i, w):
    a, b, txt, ws = segs[i]; pal = txt.replace('|', ' ').split(); ts = [float(v) for v in ws.split(',')]
    k = next(j for j, p in enumerate(pal) if p.strip('.,:"!?').lower() == w)
    return ts[k] - A
ini = lambda i: float(segs[i][0]) - A
FIM_FALA = float(segs[126][1]) - A
T_FOGO1, T_FOGO2 = palavra(103, 'caiu'), palavra(112, 'caiu')

voz = np.zeros((N, 2)); v = dec(os.path.join(AQUI, 'narration.mp3'), A, B - A, 'loudnorm=I=-15:TP=-2.5:LRA=9'); voz[:len(v)] = v[:N]

def peca(nome, off, t0, t1, ent=0.8, sai=1.2, g=0.0):
    caminho = os.path.join(AQUI, 'sons', nome + '.mp3'); x = dec(caminho)
    n = int((t1 - t0) * SR); y = np.zeros((n, 2)); i0 = int(off * SR); pre = 0
    if i0 < 0: pre, i0 = -i0, 0
    c = x[i0:i0 + n - pre]; y[pre:pre + len(c)] = c
    m = len(y); e, s = int(ent * SR), int(sai * SR)
    if e: y[:e] *= np.linspace(0, 1, e)[:, None]
    if s: y[m - s:] *= np.linspace(1, 0, s)[:, None]
    return y * db2(g)
MUS = np.zeros((N, 2))
def por(bus, y, t):
    i = int(t * SR); j = min(N, i + len(y)); bus[i:j] += y[:j - i]
G = 20.9                                    # golpe do fogo dentro da peça do Carmelo
por(MUS, peca('carmelo', G - T_FOGO1, 0.0, ini(105) - 0.2, 0.05, 1.6), 0.0)                     # gancho: o golpe no "caiu"
por(MUS, peca('ato1', 6.0, ini(105) - 1.0, ini(111), 1.6, 2.0, -3), ini(105) - 1.0)             # problema e Carmelo: o bordão escuro
t_c = ini(110); por(MUS, peca('carmelo', G - (T_FOGO2 - t_c), t_c, ini(124), 1.5, 2.0), t_c)    # o fogo e o deserto
t_f = ini(124) - 0.5; por(MUS, peca('fecho', 33.7 - (FIM_FALA - t_f), t_f, TOT, 1.2, 1.5), t_f)  # o fecho, com o golpe no fim da fala

SFX = np.zeros((N, 2))
def efeito(nome, t, g=-14, dur=None):
    x = dec(os.path.join(RAIZ, 'assets', 'sons', nome + '.mp3'), None, dur)
    pk = np.abs(x).max() or 1; por(SFX, x / pk * db2(g), t)
efeito('fogo_cai', T_FOGO1 - 0.15, -10); efeito('fogo', T_FOGO1 + 0.3, -20, 3.5)
efeito('fogo_cai', T_FOGO2 - 0.15, -9); efeito('fogo', T_FOGO2 + 0.3, -19, 6.0)
efeito('pergaminho', ini(113) + 0.2, -16)
efeito('vento_a', ini(117), -24, 6.0)

# níveis: música 13 LU abaixo da voz, abaixando mais onde há fala
lv = lufs(voz); lm = lufs(MUS) if np.abs(MUS).max() > 0 else lv
MUS *= db2(lv - 13 - lm)
env = np.sqrt(np.convolve((voz ** 2).mean(1), np.ones(int(0.2 * SR)) / int(0.2 * SR), 'same'))
duck = np.where(env > db2(-40), db2(-3), 1.0)
duck = np.convolve(duck, np.ones(int(0.3 * SR)) / int(0.3 * SR), 'same')[:, None]
mix = voz + MUS * duck + SFX
g = -14 - lufs(mix); mix *= db2(g)
pk = np.abs(mix).max(); lim = db2(-1.2)
if pk > lim: mix *= lim / pk
wav = os.path.join(OUT, NOME + '-som.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', wav], input=mix.astype(np.float32).tobytes(), check=True)
print(f'{wav}: {TOT:.2f} s, {lufs(mix):.1f} LUFS, pico {20 * np.log10(np.abs(mix).max()):.1f} dBFS; fogo em {T_FOGO1:.2f} e {T_FOGO2:.2f} s')
video = os.path.join(OUT, NOME + '.mp4'); sem = os.path.join(OUT, NOME + '-sem-trilha.mp4')
if os.path.exists(video):
    if not os.path.exists(sem): os.replace(video, sem)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sem, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', video], check=True)
    print(video)
