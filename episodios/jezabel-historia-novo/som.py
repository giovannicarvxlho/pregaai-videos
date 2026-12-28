#!/usr/bin/env python3
# Música da Jezabel refeita: as mesmas peças e a mesma montagem do episodios/jezabel-historia/som.py, nos tempos da
# narração nova, com emendas mais longas (a música não some entre uma peça e outra). Só música, sem efeitos: no Davi o
# Giovanni pediu "tirar os efeitos sonoros, deixe apenas a trilha sonora" (22/12/2026). Nada é gerado aqui.
#
#   node episodios/jezabel-historia-novo/tempos_som.cjs    (tempos das cenas -> som.json)
#   python3 episodios/jezabel-historia-novo/som.py          (out/<ep>.mp4 -> out/<ep>-som.mp4)
#   --so-fundo   grava também out/<ep>-fundo.wav (só a música, no nível em que entra na mixagem)
#   --so-audio   não junta com o vídeo (só o .wav)
import json, os, subprocess, sys
import numpy as np

SR, CR = 48000, 1000
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..'))
SONS, BIB, EP = os.path.join(RAIZ, 'episodios', 'jezabel-historia', 'sons'), os.path.join(RAIZ, 'assets', 'sons'), os.path.basename(AQUI)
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
# Cada trecho: (início no vídeo, fim, peça, ponto da peça que cai no início, taxa, ganho em dB, fade de entrada, de saída).
# Os pontos das peças foram escolhidos pela escuta (ouvir.py) e pela curva de intensidade de cada uma.
T_SOLTA, FOGO = T['SOLTA'], T['FOGO']                                              # soltam Jezabel; o fogo bate no altar
A_FIM = 40.08                                                                      # último tempo forte da musica_tensao
# Pontos medidos nas peças: ato1, golpe em 35,9 s; carmelo, a orquestra e o coro entram em 20,9 s e a peça para seco em
# 65 s; vinha, golpe final em ~105 s; jeu, o clímax entra em 49,2 s; musica_tensao, último tempo forte em 40,08 s.
C0 = at(16) + 0.6; OFF_C = 20.9 - (FOGO - C0)
PARA_C = C0 + (65.0 - OFF_C)
FIM_V = seg(57) - 0.1                                                              # o fim da peça da vinha: "Pra Jezabel"
MUSICA = [
    (0.0, 54.2, 'ato1', 35.9 - seg(5), 1, 0, 0.03, 2.6),           # o golpe da peça cai em "Essa é a história de Jezabel"
    (51.6, C0 + 5.0, 'ato1', 6.0, 1, -4, 2.6, 3.6),                # cavernas, banquete e Elias no morro: o bordão escuro, baixo
    (C0 - 0.6, PARA_C + 0.3, 'carmelo', OFF_C - 0.6, 1, 0, 2.4, 2.4),   # o Carmelo: a orquestra e o coro entram no fogo
    (PARA_C - 2.2, 159.2, 'carmelo', OFF_C + (PARA_C - 0.2 - C0) - 2.0, 1, 0, 2.4, 2.4),   # o deserto: o lamento até o selo
    (157.0, FIM_V + 1.2, 'vinha', 0.0, 1, 0, 2.2, 2.4),            # a vinha
    (FIM_V - 3.5, 325.0, 'jeu', 49.2 - (seg(65) - FIM_V + 3.5), 1, 0, 2.6, 3.0),   # o clímax entra quando Jeú parte para Jezreel
    (319.6, at(74) + 5.0, 'ato1', 2.5, 1, -3, 3.0, 3.6),           # a lembrança da sentença
    (at(74) - 0.6, T_SOLTA + 2.4, 'musica_tensao', A_FIM - (T_SOLTA - at(74) + 0.6), 1, 0, 2.4, 2.0),   # a janela: o último golpe cai quando a soltam
    (T_SOLTA + 1.2, seg(86) + 2.2, 'ato1', 8.0, 1, -6, 2.0, 2.4),  # depois da queda: o bordão frio, baixo, enquanto Jeú come
    (seg(86) - 0.4, at(90) + 1.6, 'fecho', 0.8, 1, -2, 2.4, 2.2),  # o enterro que não acontece
    (at(90) - 0.6, at(94) + 1.4, 'musica_final', 0.0, 0.85, 0, 2.0, 1.6),   # o fecho: resolve no acorde quente do "Deus viu"
    (at(94) - 1.2, DUR, os.path.join(ND, 'final.mp3'), 38.5, 1, 0, 2.6, 2.5),   # a chamada de 2027, com a peça da chamada do Davi
]

def trecho(t0, t1, nome, off, taxa, g, ent, sai):
    x = lerc(nome, taxa); i0 = int(off * SR); n = int((t1 - t0) * SR)
    pre = 0
    if i0 < 0: pre, i0 = -i0, 0
    y = np.zeros((n, 2)); c = x[i0:i0 + n - pre]; y[pre:pre + len(c)] = c
    return fades(y, ent, sai) * db2(g)
MUS = np.zeros((N, 2))
partes = []; parte_g = {}
for (t0, t1, nome, off, taxa, g, ent, sai) in MUSICA:
    y = trecho(t0, t1, nome, off, taxa, g, ent, sai); i = int(t0 * SR); y = y[:N - i]
    partes.append((t0, t1, i, y))
# calibra cada trecho para ficar ALVO LU abaixo da voz enquanto ela fala (medido depois de abaixar)
ALVO = -14.0      # longo narrado: a música fica mais baixa que no curto (o ouvido apontou a voz encoberta a -10 LU nas partes de ação)
for k_, (t0, t1, i, y) in enumerate(partes):
    j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True; j &= JF
    z = np.zeros((N, 2)); z[i:i + len(y)] = y
    if j.sum() > SR * 2:
        zz = abaixar(z); gl = (Lv + ALVO) - lufs(zz[j])[0]
        gl = float(np.clip(gl, -30, 12))
    else:
        gl = 0.0
    parte_g[k_] = gl; MUS[i:i + len(y)] += y * db2(gl)
# o último acorde da musica_final fica soando por baixo da pausa depois do "Deus viu" e se funde na peça seguinte
def congela(seg_, dur, grao=0.4, passo=0.04):
    n, g_ = int(dur * SR), int(grao * SR); o = np.zeros((n + g_, 2)); w = np.hanning(g_)[:, None]
    for k in range(0, n, int(passo * SR)):
        j_ = rng.integers(0, len(seg_) - g_); o[k:k + g_] += seg_[j_:j_ + g_] * w
    return o[:n] / np.sqrt((o[:n] ** 2).mean()) * np.sqrt((seg_ ** 2).mean())
mf = lerc('musica_final', 0.85); t_mf = MUSICA[-2][0]
ac = mf[int(13.4 / 0.85 * SR):int(14.7 / 0.85 * SR)]                              # o acorde quente (13,4 a 14,7 s da peça)
tc0 = t_mf + 14.7 / 0.85; cg = congela(ac, (at(94) + 2.2) - tc0)
cg *= np.interp(np.arange(len(cg)) / SR, [0, 0.6, len(cg) / SR - 1.4, len(cg) / SR], [0, 0.7, 0.7, 0])[:, None]
ii = int(tc0 * SR); MUS[ii:ii + len(cg)] += cg[:N - ii] * db2(parte_g.get(len(partes) - 2, 0.0))
# trechos muito quietos das peças sobem até 9 dB, para a cama nunca sumir debaixo de uma pausa curta (como no Davi)
base = np.sqrt((MUS[JF] ** 2).mean())
MUS *= subir(nivel(np.repeat(np.clip(base * db2(-3) / (nivel(MUS, 1.5) + 1e-9), 1, db2(9)), SR // CR), 0.8))[:, None]
MUS = celular(eq(MUS, [(20, -4), (60, -1), (120, 0), (16000, 0)]), 1.0)
BUS['musica'] = abaixar(MUS)

# ------------------------------------------------------------------ mixagem
fundo = BUS['musica']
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
