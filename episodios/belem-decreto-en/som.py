#!/usr/bin/env python3
# Som do "Belém: a cidade pequena" na mixagem do salmo-22-novo/som.py: a voz (-14 LUFS, a 1,25x), uma trilha só e
# contínua do começo ao fim (baixa sob a voz, mais alta nas pausas, cheia no cartão final), o ambiente de cada lugar e
# os efeitos das cenas (lista SOM do scenes.js, via som.json) com lado e volume variados.
#
# Nada aqui é gerado: a voz é a narration.mp3 gravada (com os respiros do voz.py, em out/belem-decreto-en/voz/), a chamada
# do fim é a _epoca/cta-voz-en/narration.mp3 e a música é montada de peças que já existem em episodios/nomes-de-deus/sons/
# (hagar, final e sarca: ré menor e ré maior, o mesmo tema e a mesma orquestra), emendadas com fusões longas e
# posicionadas no tempo da narração, como o musica.py do salmo-22-novo faz com as peças dele.
#
#   node episodios/belem-decreto-en/som_json.cjs                       (som.json a partir do scenes.js e do data.js)
#   python episodios/belem-decreto-en/som.py <video.mp4> <saida.mp4>   (padrão: out/belem-decreto-en.mp4 -> out/belem-decreto-en-som.mp4)
import json, os, subprocess, sys, tempfile
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
EP = os.path.basename(AQUI)
SR = 48000
args = [a for a in sys.argv[1:] if not a.startswith('--')]
VIDEO = args[0] if args else os.path.join(RAIZ, 'out', EP + '.mp4')
SAIDA = args[1] if len(args) > 1 else os.path.join(RAIZ, 'out', EP + '-som.mp4')
VOZ = os.path.join(RAIZ, 'out', EP, 'voz', 'narration.mp3')
CTA = os.path.join(RAIZ, 'episodios', '_epoca', 'cta-voz-en', 'narration.mp3')
SONS = os.path.join(RAIZ, 'episodios', 'nomes-de-deus', 'sons')
D = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SP = D['SPEED']
NV = D['DURATION'] / SP                       # duração do vídeo (s)
N = int(round(NV * SR))
db = lambda d: 10 ** (d / 20)


def ler(p):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


def suave(x, seg):
    n = max(1, int(seg * SR)); c = np.cumsum(np.concatenate([[0.0], x]))
    a = np.clip(np.arange(len(x)) - n // 2, 0, len(x)); b = np.clip(a + n, 0, len(x))
    return (c[b] - c[a]) / np.maximum(b - a, 1)


def rms(x): return float(np.sqrt((x ** 2).mean()) + 1e-12)


def rms_fala(x):
    # rms só das janelas de 50 ms com fala (acima de -40 dB do pico), para comparar duas vozes
    w = int(0.05 * SR); m = len(x) // w
    e = np.sqrt((x[:m * w] ** 2).mean(1).reshape(m, w).mean(1))
    return float(np.sqrt((e[e > e.max() * db(-40)] ** 2).mean()))


# ---- voz: a narração com respiros + a chamada do fim no mesmo nível, normalizadas juntas (-14 LUFS) e a 1,25x
voz = ler(VOZ); cta = ler(CTA)
cta *= rms_fala(voz) / rms_fala(cta)
a = int(D['CTA_INICIO'] * SR)
nar = np.zeros((max(len(voz), a + len(cta)) + SR, 2)); nar[:len(voz)] += voz; nar[a:a + len(cta)] += cta
with tempfile.TemporaryDirectory() as tmp:
    w = os.path.join(tmp, 'v.f64')
    nar.astype(np.float64).tofile(w)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', w, '-af',
                                   f'loudnorm=I=-14:TP=-1.5:LRA=11,aresample={SR},atempo={SP}', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'])
voz = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)[:N]
voz = np.pad(voz, ((0, N - len(voz)), (0, 0)))
rv = rms(voz[np.abs(voz).max(1) > 1e-4])

# ---- música: uma trilha contínua, emendada de trechos calmos das peças do nomes-de-deus (fusão de 2,5 s)
# (peça, início, fim) em segundos da peça. O tema em ré maior do final ("el_roi", 38,51 s) entra em "Mas o decreto dele
# levou o menino exatamente..." (frase 43) e segue até o fim; o trecho antes dele (o "suspenso" do hagar) é cortado
# pelo começo para terminar ali. (O hagar tem um silêncio entre 80 e 89 s, por isso não passa de 76,75 s.)
TRECHOS = [('sarca', 1.15, 44.91),      # deserto, fogo, santa, visto, perguntas (a abertura inteira sem emenda)
           ('final', 13.36, 38.51),    # de_novo, fonte, volta, ninguem_via
           ('hagar', 0.9, 21.28),      # pergunta, casa
           ('final', 0.0, 13.36)]      # embora, choro
ANTES = ('hagar', 76.75)               # fuga (só o fim), sem_nome, fonte, ouviu, suspenso: termina no fim do "suspenso"
ULTIMO = ('final', 38.51)              # el_roi, invisivel, convite, tela_final
X = 2.5
ini_ult = D['SEGS'][43][0] / SP - 1.0
pecas = {}
for nome in {t[0] for t in TRECHOS + [ANTES, ULTIMO]}:
    x = ler(os.path.join(SONS, nome + '.mp3')); pecas[nome] = x / rms(x) * rv * db(-11)
mus = np.zeros((N + 10 * SR, 2))
fx = int(X * SR); sobe = np.sin(np.linspace(0, np.pi / 2, fx))[:, None] ** 2
pos, lista = 0.0, []
for nome, a0, b0 in TRECHOS:
    lista.append((pos, nome, a0, b0)); pos += (b0 - a0) - X
L = ini_ult + X - pos
if not 3 < L < 50:  # no inglês, com a abertura falada, o trecho passa um pouco dos 45 s do português
    sys.exit(f'✘ o trecho antes do tema ficaria com {L:.1f} s')
lista.append((pos, ANTES[0], ANTES[1] - L, ANTES[1]))
lista.append((ini_ult, ULTIMO[0], ULTIMO[1], ULTIMO[1] + (NV - ini_ult)))
if ULTIMO[1] + NV - ini_ult > len(pecas[ULTIMO[0]]) / SR: sys.exit('✘ o último trecho acaba antes do vídeo')
for i, (p0, nome, a0, b0) in enumerate(lista):
    x = pecas[nome][int(a0 * SR):int(b0 * SR)].copy()
    if i > 0: x[:fx] *= sobe
    if i < len(lista) - 1: x[-fx:] *= sobe[::-1]
    s0 = int(p0 * SR); mus[s0:s0 + len(x)] += x[:len(mus) - s0]
    print(f'  musica {p0:6.1f}s  {nome} {a0:.1f}-{b0:.1f}')
mus = mus[:N]
fala = np.zeros(N)
for s in D['SEGS']:
    for a, b in s[3]: fala[int(max(0, a / SP - 0.15) * SR):int((b / SP + 0.25) * SR)] = 1
fala[int(D['CTA_INICIO'] / SP * SR):int((D['CTA_FIM'] / SP + 0.25) * SR)] = 1
g = db(-8) * fala + db(-1) * (1 - fala)            # sob a voz ~ -22 dB da voz; nas pausas ~ -15 dB
g[int((D['CTA_FIM'] / SP + 0.3) * SR):] = db(0)    # a chamada termina: a música sobe e fecha o vídeo
g = suave(suave(g, 0.35), 0.35)
mus *= g[:, None]
fo = int(1.8 * SR); mus[-fo:] *= np.linspace(1, 0, fo)[:, None]

# ---- ambiente e efeitos: lado (pan) e volume variam de efeito para efeito
efx = np.zeros((N, 2)); cache = {}; r = np.random.default_rng(23)
for t, nome, vol, *dur in D['SOM']:
    p = os.path.join(RAIZ, 'assets', 'sons', nome + '.mp3')
    pan, var = r.uniform(-0.55, 0.55), db(r.uniform(-2.5, 1.5))
    if not os.path.exists(p): print('  falta o efeito', nome); continue
    if nome not in cache:
        x = ler(p); cache[nome] = x / (np.abs(x).max() + 1e-9)
    x = cache[nome]
    if dur:
        m = int(dur[0] / SP * SR)
        if len(x) < m: x = np.tile(x, (m // len(x) + 1, 1))
        x = x[:m].copy(); k = min(len(x), int(0.4 * SR)); x[:k] *= np.linspace(0, 1, k)[:, None]; x[-k:] *= np.linspace(1, 0, k)[:, None]
    th = (pan + 1) * np.pi / 4
    x = x * np.array([np.cos(th), np.sin(th)]) * np.sqrt(2)
    a = int(t / SP * SR); b = min(N, a + len(x))
    if a >= N: continue
    efx[a:b] += x[:b - a] * vol * var * rv * 2.2
mix = voz + mus + efx
pico = np.abs(mix).max()
if pico > 0.97: mix *= 0.97 / pico
print(f'voz rms {20*np.log10(rv):.1f} dB · música sob a voz {20*np.log10(rms(mus[fala>0.5])+1e-9):.1f} dB · nas pausas {20*np.log10(rms(mus[fala<0.5])+1e-9):.1f} dB · pico {20*np.log10(pico):.1f} dB')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-',
                '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', SAIDA],
               input=mix.astype(np.float64).tobytes(), check=True)
print(SAIDA)
