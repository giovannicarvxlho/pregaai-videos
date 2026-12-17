#!/usr/bin/env python3
# Som do longo "Me afastei de Deus" (copiado de me-afastei-de-deus/som.py, a escola aprovada): música, efeitos e mixagem em cima do vídeo já renderizado (o vídeo não é recodificado).
#
#   node episodios/me-afastei-de-deus-v2/tempos_som.cjs    (lê das cenas a lista de efeitos de cada bloco -> som.json)
#   python3 episodios/me-afastei-de-deus-v2/som.py          (out/me-afastei-de-deus.mp4 -> out/me-afastei-de-deus-som.mp4)
#   --so-fundo   grava também out/me-afastei-de-deus-fundo.wav (música + efeitos, sem a voz), para medir
#   --so-audio   não junta com o vídeo (só o .wav)
#   --so-musica  grava também out/me-afastei-de-deus-musica.wav (só a música, como entra no fundo)
#
# Mesma escola do episodios/jezabel-detalhe/som.py (aprovado pelo Giovanni em 28/11/2026):
# - Música: peças da ElevenLabs Music (sons/, pedido de cada uma no .json ao lado) editadas na imagem, como um
#   editor de trilha faz: cada trecho da lista MUSICA põe um pedaço de uma peça num intervalo do vídeo, com fades.
#   O bloco da janela usa as duas peças aprovadas no jezabel-detalhe (a tensão, cujo último golpe cai no instante em
#   que soltam Jezabel, e a final, que resolve num acorde quente, aqui no "Deus viu").
# - Efeitos: a lista SOM de cada bloco de cenas (o instante vem da própria animação), da biblioteca assets/sons/.
# - Mixagem: voz na frente; música ~11 LU abaixo dela enquanto fala, abaixando só nas faixas em que a voz mora e
#   voltando nas pausas; harmônicos do grave para o celular; volume final em -14 LUFS, pico em -1,2 dBFS.
# Só numpy e ffmpeg.
import json, os, subprocess, sys
import numpy as np

SR, CR = 48000, 1000
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..'))
SONS, BIB, EP = os.path.join(AQUI, 'sons'), os.path.join(RAIZ, 'assets', 'sons'), os.path.basename(AQUI)
DET = os.path.join(RAIZ, 'episodios', 'jezabel-detalhe', 'sons')  # peças aprovadas antes, se um trecho precisar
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
def conv(x, h):
    n = len(x) + len(h) - 1; m = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, m, axis=0) * np.fft.rfft(h, m, axis=0), m, axis=0)[:n]
def sala(rt=1.8, brilho=4500, pre=0.014, seed=1):
    r = np.random.default_rng(seed); n = int(SR * rt * 1.4); t = np.arange(n) / SR
    h = r.standard_normal((n, 2))
    h = passa(h, lo=180, hi=brilho, ordem=1) * np.exp(-6.91 * t / rt)[:, None] + passa(h, lo=brilho, ordem=2) * np.exp(-6.91 * t / (rt * 0.35))[:, None] * 0.5
    h = np.concatenate([np.zeros((int(SR * pre), 2)), h])
    return h / np.sqrt((h ** 2).sum(0)).mean()
SALA, ABERTO = sala(1.9, 4200, 0.018, 1), sala(0.9, 3000, 0.03, 2)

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
def aparar(x, lim=-32):
    e = nivel(x, 0.003); i = int(np.argmax(e > e.max() * db2(lim)))
    return x[max(0, i * (SR // CR) - int(0.005 * SR)):]
def pan(x, p):
    a = (p + 1) * np.pi / 4
    return x * np.array([np.cos(a), np.sin(a)]) * np.sqrt(2)

# ------------------------------------------------------------------ a mesa
BUS = {k: np.zeros((N, 2)) for k in ('musica', 'amb', 'sfx')}
def por(bus, x, t):
    i = int(round(t * SR))
    if i < 0: x, i = x[-i:], 0
    x = x[:max(0, N - i)]
    BUS[bus][i:i + len(x)] += x
GRAVES = {'slam', 'tambor', 'baque', 'abertura', 'trovao', 'sino_grave', 'coracao', 'fogo_cai', 'carimbo'}
def som(nome, t, pk=-12, taxa=1.0, p=0.0, ini=0.0, dur=None, ent=0.004, sai=0.06, no='ataque', rev=0.0, sala_=None, lo=None, hi=None, graves=False, x=None):
    """Um efeito no instante t. no='pico': o ponto mais forte cai em t. graves=True dá harmônicos a um som só de grave (celular)."""
    x = aparar(lerc(nome, taxa)) if x is None else x
    if ini or dur: x = x[int(ini * SR):int((ini + dur) * SR) if dur else None]
    if lo or hi: x = passa(x, lo, hi)
    if graves: x = x + 0.6 * passa(np.tanh(x / (np.abs(x).max() + 1e-9) * 5) * np.abs(x).max(), lo=160, hi=2500)
    x = fades(x, ent, sai); x = x / (np.abs(x).max() + 1e-9) * db2(pk)
    d = int(np.argmax(nivel(x, 0.01))) / CR if no == 'pico' else 0.005
    x = pan(x, p)
    por('sfx', x, t - d)
    if rev: por('sfx', conv(x, SALA if sala_ is None else sala_) * rev, t - d)
    return x
def laco(x, dur, xf=0.3):
    n, k = int(dur * SR), int(xf * SR); o = np.zeros((n + len(x), 2)); i = 0
    while i < n:
        y = x.copy(); y[:k] *= rampa(k)[:, None]; y[-k:] *= rampa(k, False)[:, None]
        o[i:i + len(y)] += y; i += len(x) - k
    return o[k:k + n]
def amb(nome, t0, t1, rms=-32, taxa=1.0, p=0.0, ent=0.3, sai=0.3, lo=None, hi=None, bus='amb', x=None):
    x = aparar(lerc(nome, taxa)) if x is None else x
    if lo or hi: x = passa(x, lo, hi)
    y = laco(x, t1 - t0); y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * db2(rms)
    por(bus, pan(fades(y, ent, sai), p), t0)
def ruido(n): return rng.standard_normal((n, 2))
def golpe(t, pk=-8, cauda=1.2, estalo=-7):
    """Golpe de cinema: o grave (com harmônicos), um corpo médio e o estalo, que é o que se ouve no celular."""
    som('slam', t, pk=pk, graves=True, dur=cauda, sai=cauda * 0.8)
    som('baque', t, pk=pk - 3, taxa=1.25, sai=0.25, rev=0.5)
    n_ = int(0.5 * SR); e_ = np.interp(np.arange(n_) / SR, [0, 0.004, 0.05, 0.5], [0, 1, 0.25, 0]) ** 2
    som(None, t, pk=pk + estalo, x=passa(ruido(n_), lo=1200, hi=5500) * e_[:, None], rev=0.5)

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
# Cada peça da ElevenLabs Music foi composta com as seções na duração de cada trecho da narração (musica.py), então
# entra no próprio início (inicio_no_video do .json), sem deslocar. Entre uma peça e a seguinte, 0,6 s de fusão.
# Trecho: (início no vídeo, fim, peça, ponto da peça que cai no início, taxa, ganho em dB, fade de entrada, de saída).
cues = T['SOM']
ORDEM = ['gancho', 'vergonha', 'longe', 'conserto', 'pausa', 'irmao', 'salvacao', 'festa', 'procura2', 'depressa2']
INI = {n: json.load(open(os.path.join(SONS, n + '.json')))['inicio_no_video'] for n in ORDEM}
# Montagem editada (2026-12-02): as primeiras versões de vergonha, longe, conserto e irmao têm silêncio no meio
# (medido com silencedetect: vergonha 58,8 a 69,9 s; longe 38,3 a 49,8 s; conserto 38,7 a 63,3 s; irmao 74,0 a 96,4 s).
# Os buracos foram cobertos com trechos de outras peças: a corrida do pai usa o tema do "meu filho" da 5ª frase
# (salvacao, crescendo em 49,5 s, ouvido pelo ouvir.py), que volta como o tema do amor do pai; o discurso usa a seção
# "indigno" da salvacao (17,4 a 29,3 s); o fim do irmão mais velho usa o suspense do gancho e a distância de longe.
def pc(n, x): return INI[n] + x                     # instante do vídeo em que cai o segundo x da peça n
ABRACO = fim(16) - 1.2                               # "e o abraçou e beijou"
S_CLIMAX = 49.5                                      # crescendo mais caloroso da salvacao
T_CORR = ABRACO - (S_CLIMAX - 45.0)                  # a salvacao entra no ponto 45,0 s, logo depois do vão de 42 a 44 s
MUSICA = [
    (0.0, 16.2, 'gancho', 0.0, 1, 0, 0.03, 1.4),                     # o gancho some sozinho em ~16 s (a peça fica muda de 19 s em diante)
    (15.0, INI['vergonha'] + 0.6, 'longe', 18.4, 1, -2, 1.2, 0.4),     # o pai olhando a estrada: a seção "olhar" de longe cobre o buraco
    (INI['vergonha'], T_CORR + 0.8, 'vergonha', 0.0, 1, 0, 0.5, 0.8),  # vergonha até antes do silêncio dela (58,8 s da peça)
    (T_CORR, at(20) + 0.6, 'salvacao', S_CLIMAX - (ABRACO - T_CORR), 1, 0, 0.8, 0.6),   # a corrida entra depois do vão da salvacao (42 a 44 s)
    (INI['longe'], at(26) + 0.6, 'longe', 0.0, 1, 0, 0.5, 0.6),
    (at(26), pc('longe', 50.0) + 0.6, 'procura2', 0.0, 1, 0, 0.5, 0.8),
    (pc('longe', 50.0), INI['conserto'] + 0.6, 'longe', 50.0, 1, 0, 0.6, 0.6),
    (INI['conserto'], at(40) + 0.6, 'conserto', 0.0, 1, 0, 0.5, 0.8),
    (at(40), at(42) + 0.4, 'salvacao', 17.4, 1, -2, 0.8, 0.5),
    (at(42), pc('conserto', 63.6) + 0.5, 'depressa2', 0.0, 1, 0, 0.2, 0.6),
    (pc('conserto', 63.3), INI['pausa'] + 0.6, 'conserto', 63.3, 1, 0, 0.6, 0.6),
    (INI['pausa'], INI['irmao'] + 0.6, 'pausa', 0.0, 1, 0, 0.5, 0.6),
    (INI['irmao'], pc('irmao', 74.0), 'irmao', 0.0, 1, 0, 0.5, 1.2),
    (pc('irmao', 73.5), at(65) + 0.6, 'gancho', 8.6, 1, -2, 1.0, 0.8),
    (at(65), INI['salvacao'] + 0.6, 'longe', 3.9, 1, -2, 0.8, 0.8),
    (INI['salvacao'], INI['festa'] + 0.6, 'salvacao', 0.0, 1, 0, 0.5, 0.6),
    (INI['festa'], DUR, 'festa', 0.0, 1, 0, 0.5, 1.5),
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
ALVO = -14.0
for k_, (t0, t1, i, y) in enumerate(partes):
    j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True; j &= JF
    z = np.zeros((N, 2)); z[i:i + len(y)] = y
    if j.sum() > SR * 2:
        zz = abaixar(z); gl = (Lv + ALVO) - lufs(zz[j])[0]
        gl = float(np.clip(gl, -30, 12))
    else:
        gl = 0.0
    parte_g[k_] = gl; MUS[i:i + len(y)] += y * db2(gl)
MUS = celular(eq(MUS, [(20, -4), (60, -1), (120, 0), (16000, 0)]), 1.0)
BUS['musica'] = abaixar(MUS)

# ------------------------------------------------------------------ efeitos: a lista das cenas
for c in cues:
    t, nome, vol = c[0], c[1], c[2] if len(c) > 2 else 0.6
    if nome == 'coracao': vol *= 0.5             # o coração no abraço soava a golpe de filme de ação (ouvido, 2026-12-02)
    dur = c[3] if len(c) > 3 else None
    try:
        if dur:
            amb(nome, t, min(DUR, t + dur), rms=-46 + 22 * vol, ent=min(0.6, dur / 4), sai=min(0.8, dur / 3))
        else:
            pk = -30 + 24 * vol - (10 if nome == 'fogo_cai' else 0)         # o fogo do céu encobria "caiu e queimou tudo" (ouvido, 29/11)
            som(nome, t, pk=pk, graves=nome in GRAVES and nome != 'coracao', rev=0.25 if nome in GRAVES else 0.12, sai=0.12)
    except StopIteration:
        print(f'  ! efeito {nome!r} não existe (t={t:.2f})')
# golpe de cinema no fim da última fala (o resto vem da lista das cenas)
golpe(AUDIO_END - 0.05, -14)

# ------------------------------------------------------------------ mixagem
ambiente = BUS['amb'] * db2(-3.0 * FALA)[:, None]
# os efeitos também abrem espaço para a voz, só na faixa em que ela mora (o golpe e o grave continuam inteiros)
BUS['sfx'] = abaixar(BUS['sfx'], medio=3.0, grave=0.0, agudo=1.0, peito=2.0)
fundo = BUS['musica'] + ambiente + BUS['sfx']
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
print(f"voz {Lv:.1f} LUFS | mix {lufs(mix)[0]:.1f} LUFS, pico {lufs(mix)[1]:.1f} dBFS | o fundo cedeu à voz em {100 * (red < 0.9).mean():.1f}% do tempo")
for (t0, t1, nome, *_ ) in MUSICA:
    j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True
    jm = j & JF
    if jm.sum() > SR:
        print(f"  {nome:14s} {t0:6.1f}-{t1:6.1f} s: música {lufs(BUS['musica'][jm])[0] - lufs(voz[jm])[0]:+5.1f} LU em relação à voz")
wav = os.path.join(RAIZ, 'out', EP + '-som.wav'); gravar(mix, wav)
if '--so-fundo' in sys.argv: gravar(fundo_f, os.path.join(RAIZ, 'out', EP + '-fundo.wav'))
# só a música, no mesmo ganho e com a mesma redução do fundo (os curtos podem abaixar a música sem abaixar os efeitos)
if '--so-musica' in sys.argv: gravar(BUS['musica'] * db2(g) * subir(red, len(fundo))[:, None], os.path.join(RAIZ, 'out', EP + '-musica.wav'))
if '--so-audio' not in sys.argv:
    video = os.path.join(RAIZ, 'out', EP + '.mp4'); saida = os.path.join(RAIZ, 'out', EP + '-som.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', saida], check=True)
    print('->', os.path.relpath(saida, RAIZ))
