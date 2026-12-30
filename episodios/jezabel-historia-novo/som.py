#!/usr/bin/env python3
# Música da Jezabel refeita: as peças por capítulo da trilha aprovada no davi-golias (sons/caps, 23/12/2026), uma de cada
# vez. Giovanni, 30/12/2026: "trilha sonora estão misturadas". Nenhuma peça toca junto com outra: a que sai termina antes
# de a próxima entrar, sempre na pausa entre duas frases. Só música, sem efeitos ("deixe apenas a trilha sonora",
# 22/12/2026). Nada é gerado aqui.
#
#   node episodios/jezabel-historia-novo/tempos_som.cjs    (tempos das cenas -> som.json)
#   python3 episodios/jezabel-historia-novo/som.py          (out/<ep>.mp4 -> out/<ep>-som.mp4)
#   --so-fundo   grava também out/<ep>-fundo.wav (só a música, no nível em que entra na mixagem)
#   --com-trilha  põe a música. O padrão é só a voz: Giovanni, 30/12/2026, "deixe sem trilha por favor"
#   --so-audio   não junta com o vídeo (só o .wav)
import json, os, subprocess, sys
import numpy as np

SR, CR = 48000, 1000
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..'))
SONS, BIB, EP = os.path.join(RAIZ, 'episodios', 'jezabel-historia', 'sons'), os.path.join(RAIZ, 'assets', 'sons'), os.path.basename(AQUI)
CAPS = os.path.join(RAIZ, 'episodios', 'davi-golias', 'sons', 'caps')
DET = os.path.join(RAIZ, 'episodios', 'jezabel-detalhe', 'sons')
ND = os.path.join(RAIZ, 'episodios', 'nomes-de-deus', 'sons')
T = json.load(open(os.path.join(AQUI, 'som.json')))
SEGS, AUDIO_END, DUR = T['SEGS'], T['AUDIO_END'], T['DURATION']
N = int(round(DUR * SR))
seg = lambda i: SEGS[i][0]; fim = lambda i: SEGS[i][1]; at = lambda i: SEGS[i][0] - 0.25
db2 = lambda x: 10 ** (x / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
rng = np.random.default_rng(7)

# ------------------------------------------------------------------ leitura e medição
def ler(nome, taxa=1.0):
    """mp3 -> float estéreo a 48 kHz. taxa muda velocidade e altura juntas, como fita (0.85 = 15% mais lento e grave)."""
    if os.path.isabs(nome): p = nome
    else: p = next(c for c in (os.path.join(SONS, nome + '.mp3'), os.path.join(BIB, nome + '.mp3'), os.path.join(DET, nome + '.mp3')) if os.path.exists(c))
    af = []
    if taxa != 1.0:
        sr0 = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', p]).decode().split()[0])
        af.append(f'asetrate={sr0 * taxa:.4f}')
    af.append(f'aresample={SR}')
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-af', ','.join(af), '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
CACHE = {}
def lerc(nome, taxa=1.0):
    k = (nome, taxa)
    if k not in CACHE: CACHE[k] = ler(nome, taxa)
    return CACHE[k]
def gravar(x, caminho):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', caminho], input=x.astype(np.float32).tobytes(), check=True)
def lufs(x):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True)
    txt = r.stderr.decode(); fm = txt[txt.rfind('Summary:'):]
    return float(fm.split('I:')[1].split('LUFS')[0]), float(fm.split('Peak:')[1].split('dBFS')[0])

# ------------------------------------------------------------------ filtros (fase zero, por FFT), em blocos para áudio longo
def _fft(x):
    n = len(x); m = 1 << (n - 1).bit_length()
    return np.fft.rfft(x, m, axis=0), np.fft.rfftfreq(m, 1 / SR), n, m
def _ganho(f, lo, hi, ordem):
    g = np.ones_like(f)
    if lo: g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-6)) ** (2 * ordem))
    if hi: g *= 1 / np.sqrt(1 + (f / hi) ** (2 * ordem))
    return g
def _blocos(x, fn, bloco=30.0, borda=1.0):
    """Aplica fn em pedaços de 30 s com 1 s de sobra de cada lado (filtro longo em 8 minutos estoura a memória)."""
    if len(x) <= int((bloco + 2 * borda) * SR): return fn(x)
    o = np.zeros_like(x); b, e = int(bloco * SR), int(borda * SR)
    for i in range(0, len(x), b):
        a0, a1 = max(0, i - e), min(len(x), i + b + e)
        y = fn(x[a0:a1]); o[i:min(len(x), i + b)] = y[i - a0:i - a0 + min(b, len(x) - i)]
    return o
def passa(x, lo=None, hi=None, ordem=3):
    def fn(y):
        X, f, n, m = _fft(y); g = _ganho(f, lo, hi, ordem)
        return np.fft.irfft(X * (g[:, None] if y.ndim == 2 else g), m, axis=0)[:n]
    return _blocos(x, fn)
def eq(x, pontos):
    def fn(y):
        X, f, n, m = _fft(y)
        g = db2(np.interp(np.log10(np.maximum(f, 1)), np.log10([p[0] for p in pontos]), [p[1] for p in pontos]))
        return np.fft.irfft(X * (g[:, None] if y.ndim == 2 else g), m, axis=0)[:n]
    return _blocos(x, fn)
# ------------------------------------------------------------------ envelopes
def nivel(x, jan=0.03):
    m = x.mean(1) if x.ndim == 2 else x
    h = SR // CR; n = len(m) // h
    p = (m[:n * h] ** 2).reshape(n, h).mean(1); k = max(1, int(jan * CR))
    c = np.cumsum(np.concatenate([np.zeros(1), p])); i = np.arange(n)
    a, b = np.maximum(0, i - k // 2), np.minimum(n, i + k // 2 + 1)
    return np.sqrt((c[b] - c[a]) / (b - a))
def seguidor(e, ataque=0.01, solta=0.25):
    ka, ks = np.exp(-1 / (ataque * CR)), np.exp(-1 / (solta * CR)); o = np.empty_like(e); y = 0.0
    for i, x in enumerate(e):
        y = ka * y + (1 - ka) * x if x > y else ks * y + (1 - ks) * x
        o[i] = y
    return o
def subir(g, n=None):
    n = n or N
    return np.interp(np.arange(n) / SR, (np.arange(len(g)) + 0.5) / CR, g)
def rampa(n, sobe=True):
    r = 0.5 - 0.5 * np.cos(np.pi * np.arange(n) / max(1, n))
    return r if sobe else r[::-1]
def fades(x, ent=0.004, sai=0.05):
    x = x.copy(); a, b = min(len(x), int(ent * SR)), min(len(x), int(sai * SR))
    if a: x[:a] *= rampa(a)[:, None]
    if b: x[-b:] *= rampa(b, False)[:, None]
    return x
# ------------------------------------------------------------------ a mesa
BUS = {'musica': np.zeros((N, 2))}
# ------------------------------------------------------------------ voz
# a voz vem da narração com as pausas, nivelada como o build.sh faz (loudnorm), para os picos não travarem o volume final
_raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', os.path.join(AQUI, 'narration.mp3'), '-af', f'loudnorm=I=-15:TP=-2.5:LRA=9,aresample={SR}', '-ac', '2', '-f', 'f32le', '-'])
voz = np.frombuffer(_raw, np.float32).reshape(-1, 2).astype(np.float64)[:N]; voz = np.concatenate([voz, np.zeros((N - len(voz), 2))])
ev = nivel(passa(voz, lo=150, hi=5000), 0.02); ref = np.percentile(dB(ev[ev > ev.max() * 0.03]), 80)
fala = seguidor(np.clip((dB(ev) - (ref - 28)) / 16, 0, 1), 0.012, 0.22)
lenta = seguidor(fala, 0.04, 0.4)
FALA, LENTA = subir(fala), subir(lenta)
falando = fala > 0.5
JF = np.repeat(falando, SR // CR)[:N]; JF = np.concatenate([JF, np.zeros(N - len(JF), bool)])
Lv = lufs(voz[JF])[0]

def abaixar(x, medio=4.0, grave=0.8, agudo=1.5, peito=3.0):
    lo_, hi_ = passa(x, hi=150), passa(x, lo=5000); pe = passa(x, hi=400) - lo_; me = x - lo_ - pe - hi_
    return lo_ * db2(-grave * LENTA)[:, None] + pe * db2(-peito * LENTA)[:, None] + me * db2(-medio * LENTA)[:, None] + hi_ * db2(-agudo * LENTA)[:, None]
def celular(x, quanto=1.0):
    lo_ = passa(x, hi=170); pk = np.abs(lo_).max() * 0.3 + 1e-9
    h = passa(np.tanh(lo_ / pk) * pk, lo=230, hi=1500, ordem=2)
    return eq(x + quanto * h, [(20, 0), (250, 0), (450, -1.5), (700, 0), (1200, 0), (2500, 3), (9000, 3), (16000, 0)])

# ------------------------------------------------------------------ música: a montagem
# Cada trecho: (frase em que a peça entra, peça, ponto da peça em que ela começa, ganho em dB). A troca cai no meio da
# pausa antes da frase: a peça que sai some em SAI s e termina RESPIRO s antes de a outra entrar.
T_SOLTA, FOGO = T['SOLTA'], T['FOGO']                                              # soltam Jezabel; o fogo bate no altar
SAI, ENTRA, RESPIRO = 0.7, 0.3, 0.12
antes = lambda i: 0.0 if i == 0 else (fim(i - 1) + seg(i)) / 2 + 0.1
PLANO = [
    (0, 'c1', 0.0, 0),                                             # a abertura: grave e ameaçadora
    (6, 'c2', 0.0, 0),                                             # Jezabel, Acabe e a matança dos profetas
    (15, 'c5', 0.0, 0),                                            # o Carmelo: cresce até o fogo e recua na fuga de Elias
    (26, 'c3-jesse', 0.0, -1),                                     # o deserto e a vinha de Nabote: simples e quente
    (36, 'c4', 0.0, -1),                                           # o rei na cama; sobe quando o plano sai nas cartas
    (52, 'c6', 0.0, 0),                                            # as duas sentenças
    (60, 'c8-confronto', 4.7, 0),                                  # Jeú
    (71, 'c2', 57.6 - (T_SOLTA - antes(71)), 0),                   # a janela: a peça se apaga sozinha quando soltam Jezabel
    (80, 'c1', 0.0, -1.5),                                         # Jeú come; o enterro, com a música da abertura
    (85, 'c7', 0.0, -1),                                           # o fecho e a chamada
]
MUSICA = [(antes(i), (antes(PLANO[k + 1][0]) - RESPIRO) if k + 1 < len(PLANO) else DUR, nome, off, g) for k, (i, nome, off, g) in enumerate(PLANO)]
assert all(a[1] < b[0] for a, b in zip(MUSICA, MUSICA[1:])), 'duas músicas ao mesmo tempo'
ALVO = -13.0      # LU abaixo da voz, medido enquanto ela fala
MUS = np.zeros((N, 2))
for (t0, t1, nome, off, g) in MUSICA:
    i, n, i0 = int(t0 * SR), int((t1 - t0) * SR), int(off * SR); n = min(n, N - i)
    y = np.zeros((n, 2)); c = lerc(os.path.join(CAPS, nome + '.mp3'))[i0:i0 + n]; y[:len(c)] = c
    # trecho muito quieto dentro da peça sobe até 9 dB, para não sumir debaixo da voz
    e = nivel(y, 2.0); base = np.sqrt((y[:len(c)] ** 2).mean())
    sobe = np.where(e > base * db2(-22), np.clip(base * db2(-3) / (e + 1e-9), 1, db2(9)), 1)
    y *= subir(nivel(np.repeat(sobe, SR // CR), 1.2), n)[:, None]
    m_ = min(len(c), n); y[:m_] = fades(y[:m_], 0.03 if t0 == 0 else ENTRA, SAI if t1 < DUR else 2.5)
    z = np.zeros((N, 2)); z[i:i + n] = y; j = np.zeros(N, bool); j[i:i + m_] = True; j &= JF
    MUS[i:i + n] += y * db2(float(np.clip(Lv + ALVO - lufs(abaixar(z)[j])[0], -30, 14)) + g)
MUS = celular(eq(MUS, [(20, -4), (60, -1), (120, 0), (16000, 0)]), 1.0)
BUS['musica'] = abaixar(MUS)

# ------------------------------------------------------------------ mixagem
fundo = BUS['musica'] if '--com-trilha' in sys.argv else np.zeros((N, 2))
TETO = -1.2
def caber(voz_, fundo_, solta=0.12):
    h = SR // CR; n = N // h
    pk_ = lambda y: np.abs(y[:n * h]).reshape(n, h, 2).max((1, 2))
    pv, pf, pm = pk_(voz_), pk_(fundo_), pk_(voz_ + fundo_)
    g_ = np.where(pm > db2(TETO), np.clip((db2(TETO) - pv) / np.maximum(pf, 1e-9), 0.2, 1), 1.0)
    g_ = np.minimum.reduce([np.roll(g_, s_) for s_ in range(-5, 2)])
    o = np.empty_like(g_); y = 1.0; ks = np.exp(-1 / (solta * CR))
    for i, a in enumerate(g_):
        y = a if a < y else ks * y + (1 - ks) * a; o[i] = y
    return fundo_ * subir(o, len(fundo_))[:, None], o
def limitar(x, teto=-1.2, solta=0.08):
    h = SR // CR; n = len(x) // h; pk = np.abs(x[:n * h]).reshape(n, h, 2).max((1, 2)); g = np.minimum(1, db2(teto) / np.maximum(pk, 1e-9))
    g = np.minimum.reduce([np.roll(g, s) for s in range(-4, 2)])
    o = np.empty_like(g); y = 1.0; ks = np.exp(-1 / (solta * CR))
    for i, a in enumerate(g):
        y = a if a < y else ks * y + (1 - ks) * a; o[i] = y
    return np.clip(x * subir(o, len(x))[:, None], -db2(teto), db2(teto))
g = min(-14.0 - lufs(voz + fundo)[0], TETO - 0.1 - dB(np.abs(voz).max()))
fundo_f, red = caber(voz * db2(g), fundo * db2(g))
mix = limitar(voz * db2(g) + fundo_f, TETO)

# ------------------------------------------------------------------ o que saiu (para conferir sem ouvir)
print(f"voz {Lv:.1f} LUFS | mix {lufs(mix)[0]:.1f} LUFS, pico {lufs(mix)[1]:.1f} dBFS | o fundo cedeu à voz em {100 * (red < 0.9).mean():.1f}% do tempo | soltam Jezabel em {T_SOLTA:.2f} s")
for (t0, t1, nome, *_ ) in MUSICA:
    j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True
    jm = j & JF
    if jm.sum() > SR:
        print(f"  {os.path.basename(nome):14s} {t0:6.1f}-{t1:6.1f} s: música {lufs(BUS['musica'][jm])[0] - lufs(voz[jm])[0]:+5.1f} LU em relação à voz")
wav = os.path.join(RAIZ, 'out', EP + '-som.wav'); gravar(mix, wav)
if '--so-fundo' in sys.argv: gravar(fundo_f, os.path.join(RAIZ, 'out', EP + '-fundo.wav'))
if '--so-audio' not in sys.argv:
    video = os.path.join(RAIZ, 'out', EP + '.mp4'); saida = os.path.join(RAIZ, 'out', EP + '-som.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', saida], check=True)
    print('->', os.path.relpath(saida, RAIZ))
