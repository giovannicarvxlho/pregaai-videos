#!/usr/bin/env python3
# Som do curto 2 ("O que Elias pediu depois do fogo"): voz da parte 10, música das peças do longo e alguns efeitos.
#   python3 episodios/jezabel-historia/som_curto2.py [nome]   (depois do corte.cjs; precisa de out/<nome>.mp4 e .corte.json)
#   nome: jezabel-historia-curto-2-ig (padrão, o que saiu em 30/11) ou jezabel-historia-curto-2-tiktok (com o plano de Elias)
# - Música: o golpe da peça do Carmelo (20,9 s dentro dela, como no longo) cai no "caiu" do gancho e de novo no fogo
#   da frase 112; o bordão escuro do ato 1 segura o meio; o lamento do Carmelo segue pelo deserto; o fecho termina
#   com o golpe (33,7 s) no fim da última fala.
# - Efeitos: os do longo, no instante da animação, pelo mapa das cenas; o fogo 50% mais baixo que no longo.
# - Voz na frente: música ~13 LU abaixo enquanto fala; volume final em -14 LUFS, pico em -1,2 dBFS. Só numpy e ffmpeg.
import json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI)); OUT = os.path.join(RAIZ, 'out')
NOME = sys.argv[1] if len(sys.argv) > 1 else 'jezabel-historia-curto-2-ig'; SR = 48000
EN = NOME.startswith('jezabel-historia-en')   # versão em inglês: a voz e os tempos dela, com a música e os efeitos daqui
VOZ_DIR = AQUI + ('-en' if EN else ''); CAIU, FOGO = ('fell', 'fire') if EN else ('caiu', 'fogo')
db2 = lambda d: 10 ** (d / 20)

def dec(arq, de=None, dur=None, af=None):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', f'{de:.3f}'] if de is not None else []) + ['-i', arq] + (['-t', f'{dur:.3f}'] if dur else []) + (['-af', af] if af else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.check_output(cmd), np.float32).reshape(-1, 2).astype(np.float64)

def lufs(x):
    r = subprocess.run(['ffmpeg', '-v', 'info', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True)
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr.decode())[-1])

src = open(os.path.join(VOZ_DIR, 'data.js'), encoding='utf-8').read()
segs = re.findall(r"^\s*\[([\d.]+), ([\d.]+), '((?:[^'\\]|\\.)*)', \[[^\]]*(?:\][^\]]*)*?\]\], \[([^\]]*)\]", src, re.M)
mapa = json.load(open(os.path.join(OUT, NOME + '.corte.json')))
TRECHOS = mapa['trechos']           # os trechos de fala, na ordem, e o último é o cartão final (sem voz)
A = TRECHOS[0][0]
TOT = sum(b - a for a, b in TRECHOS); N = int(round(TOT * SR))
def curto(ts):
    # instante da origem -> instante do curto (None fora dos trechos de fala)
    acc = 0.0
    for a, b in TRECHOS[:-1]:
        if a - 1e-6 <= ts <= b + 1e-6: return acc + ts - a
        acc += b - a
    return None
FRASES = mapa['frases']
def palavra(i, w):
    a, b, txt, ws = segs[i]; pal = txt.replace('|', ' ').split(); ts = [float(v) for v in ws.split(',')]
    k = next(j for j, p in enumerate(pal) if p.strip('.,:"!?').lower() == w)
    return curto(ts[k])
ini = lambda i: curto(float(segs[i][0]))
FIM_FALA = curto(float(segs[FRASES[-1]][1]))
FECHO = ini(124) if 124 in FRASES else ini(FRASES[FRASES.index(123) + 1])   # onde a música do fim entra
T_FOGO1 = palavra(103, CAIU) if 103 in FRASES else palavra(129, FOGO)   # o fogo do gancho (no gancho novo, na palavra "fogo")
T_FOGO2 = palavra(112, CAIU)   # o fogo da animação cai nessas palavras (âncora do curto2.js)

voz = np.zeros((N, 2)); acc = 0.0
for a, b in TRECHOS[:-1]:
    v = dec(os.path.join(VOZ_DIR, 'narration.mp3'), a, b - a); i = int(round(acc * SR)); voz[i:i + len(v)] = v[:N - i]; acc += b - a
# o mesmo loudnorm de antes, agora sobre a fala inteira do curto (todos os trechos juntos)
voz = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-15:TP=-2.5:LRA=9',
                                    '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], input=voz.astype(np.float32).tobytes(), capture_output=True, check=True).stdout,
                    np.float32).reshape(-1, 2).astype(np.float64)[:N]
if len(voz) < N: voz = np.vstack([voz, np.zeros((N - len(voz), 2))])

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
por(MUS, peca('carmelo', G - T_FOGO1, 0.0, ini(105) - 0.2, 0.05, 1.6), 0.0)                     # gancho: o golpe no "caiu" (ou no "fogo")
por(MUS, peca('ato1', 6.0, ini(105) - 1.0, ini(111), 1.6, 2.0, -3), ini(105) - 1.0)             # problema e Carmelo: o bordão escuro
t_c = ini(110); por(MUS, peca('carmelo', G - (T_FOGO2 - t_c), t_c, FECHO, 1.5, 2.0), t_c)    # o fogo e o deserto
t_f = FECHO - 0.5; por(MUS, peca('fecho', 33.7 - (FIM_FALA - t_f), t_f, TOT, 1.2, 1.5), t_f)  # o fecho, com o golpe no fim da fala

SFX = np.zeros((N, 2))
# Efeitos: os mesmos do longo (a lista SOM das cenas, no instante da animação), levados para o tempo do curto pelo
# mapa das cenas (BLOCO_CURTO2.mapaTempo, gravado em out/<nome>-mapa.json). O fogo fica 50% mais baixo que no longo
# e a música 15% (pedido do Giovanni em 2026-11-30).
FOGO_FAM = {'fogo_cai', 'fogo', 'trovao', 'ceu_abre', 'riser', 'brasas'}
# desde as cenas verticais (cenas/vertical2.js), os efeitos vêm da lista som do próprio curto, já no tempo dele
# (out/<nome>-mapa.json, gravado pelo mapa.cjs a partir de BLOCO_CURTO2.som)
MAPA = json.load(open(os.path.join(OUT, os.path.basename(VOZ_DIR) + '-curto-2-mapa.json')))
cues = MAPA['som'] if isinstance(MAPA, dict) else []
def leva(ts):
    t = curto(ts)
    return [] if t is None else [t]
def arq_som(nome):
    for d in (os.path.join(AQUI, 'sons'), os.path.join(RAIZ, 'assets', 'sons'), os.path.join(RAIZ, 'episodios', 'jezabel-detalhe', 'sons')):
        c = os.path.join(d, nome + '.mp3')
        if os.path.exists(c): return c
cache = {}
def carrega(nome):
    if nome not in cache: cache[nome] = dec(arq_som(nome))
    return cache[nome]
n_ef = 0
for c in cues:
    ts, nome, vol = c[0], c[1], (c[2] if len(c) > 2 else 0.6); dur = c[3] if len(c) > 3 else None
    if not arq_som(nome): continue
    for t in leva(ts):
        if t < 0 or t > TOT: continue
        x = carrega(nome)
        if dur:
            x = x[:int(dur * SR)].copy(); rms = np.sqrt((x ** 2).mean()) or 1
            x *= db2(-46 + 22 * vol) / rms
            e = min(len(x) // 4, int(0.5 * SR)); x[:e] *= np.linspace(0, 1, e)[:, None]; x[len(x) - e:] *= np.linspace(1, 0, e)[:, None]
        else:
            pk = -30 + 24 * vol - (10 if nome == 'fogo_cai' else 0)
            x = x / (np.abs(x).max() or 1) * db2(pk)
        if nome in FOGO_FAM: x = x * 0.5
        por(SFX, x, t); n_ef += 1
print(f'{n_ef} efeitos do longo levados para o curto')

# níveis: música 13 LU abaixo da voz, abaixando mais onde há fala
lv = lufs(voz); lm = lufs(MUS) if np.abs(MUS).max() > 0 else lv
MUS *= db2(lv - 13 - lm) * 0.85     # trilha 15% mais baixa (pedido do Giovanni em 2026-11-30)
def media(x, k):
    # média móvel centrada (igual ao convolve com janela lisa, em tempo linear)
    c = np.concatenate([[0.0], np.cumsum(np.pad(x, (k // 2, k - 1 - k // 2)))]); return (c[k:] - c[:-k]) / k
env = np.sqrt(np.maximum(media((voz ** 2).mean(1), int(0.2 * SR)), 0))
duck = np.where(env > db2(-40), db2(-3), 1.0)
duck = media(duck, int(0.3 * SR))[:, None]
mix = voz + MUS * duck + SFX
g = -14 - lufs(mix); mix *= db2(g)
pk = np.abs(mix).max(); lim = db2(-1.2)
if pk > lim: mix *= lim / pk
wav = os.path.join(OUT, NOME + '-som.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', wav], input=mix.astype(np.float32).tobytes(), check=True)
print(f'{wav}: {TOT:.2f} s, {lufs(mix):.1f} LUFS, pico {20 * np.log10(np.abs(mix).max()):.1f} dBFS; fogo em {T_FOGO1:.2f} e {T_FOGO2:.2f} s')
video = os.path.join(OUT, NOME + '.mp4'); sem = os.path.join(OUT, NOME + '-sem-trilha.mp4')
if os.path.exists(video):
    # render novo do corte.cjs (mais novo que a cópia sem trilha) vira a nova cópia sem trilha
    if not os.path.exists(sem) or os.path.getmtime(video) > os.path.getmtime(sem): os.replace(video, sem)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sem, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', video], check=True)
    print(video)
