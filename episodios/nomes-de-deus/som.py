#!/usr/bin/env python3
# Som do longo "Os 7 nomes de Deus" (molde: nomes-de-deus/som.py): música, efeitos e mixagem em
# cima do vídeo já renderizado (o vídeo não é recodificado).
#
#   node episodios/nomes-de-deus/tempos_som.cjs     (efeitos das cenas -> som.json)
#   python3 episodios/nomes-de-deus/som.py          (out/nomes-de-deus.mp4 -> out/nomes-de-deus-som.mp4)
#   --so-fundo   grava também o fundo (música + efeitos, sem a voz), para medir
#
# O desenho da trilha: um trecho por clima, e um golpe de orquestra no começo de cada nome (o 'capitulo' das peças,
# que abre com o golpe). O gancho em mistério; a sarça e o "Eu Sou" em revelação; a espera e o riso em calor; Mara com
# sede e cura; a batalha; a pausa do app; Gideão escondido, o fogo da rocha e a paz; Moriá pesado até o anjo; Hagar do
# abandono ao "Deus que me vê", que é o pico; o fim íntimo e a harpa da tela final.
# - Voz: a trilha de áudio do próprio vídeo. Sempre na frente: a música abaixa enquanto a voz fala e sobe nas pausas.
# - Música: a chave da ElevenLabs não tem a permissão de música (nem a de efeitos), então a trilha é montada com trechos
#   de peças da ElevenLabs Music já geradas para outros episódios (MUSICA). Com a permissão, o musica.py gera uma peça
#   composta para este gancho (sons/trilha.mp3) e ela entra no lugar da montagem.
# - Efeitos: a lista SOM do scenes.js (o instante vem da própria animação), da biblioteca assets/sons/; os que a
#   biblioteca não tem (mãos na água, gota, rajada, lança) são feitos aqui, a partir dela ou por síntese.
# - Mixagem: volume final em -14 LUFS, pico em -1,2 dBFS. Só numpy e ffmpeg.
import json, os, subprocess, sys
import numpy as np

SR, CR = 48000, 1000
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..'))
SONS, BIB, EP = os.path.join(AQUI, 'sons'), os.path.join(RAIZ, 'assets', 'sons'), os.path.basename(AQUI)
DET = os.path.join(RAIZ, 'episodios', 'jezabel-detalhe', 'sons')
T = json.load(open(os.path.join(AQUI, 'som.json')))
SP = T['SPEED']; vt = lambda x: x / SP                  # tempo da narração -> tempo do vídeo
SEGS = [[vt(a), vt(b)] for a, b in T['SEGS']]; AUDIO_END, DUR = vt(T['AUDIO_END']), vt(T['DURATION'])
T['SOM'] = [[vt(c[0]), c[1], c[2] if len(c) > 2 else 0.6] + ([vt(c[3])] if len(c) > 3 else []) for c in T['SOM']]
N = int(round(DUR * SR))
seg = lambda i: SEGS[i][0]; fim = lambda i: SEGS[i][1]; at = lambda i: SEGS[i][0] - 0.25 / SP
VIDEO = os.environ.get('VIDEO_VOZ') or os.path.join(RAIZ, 'out', EP + '.mp4')   # VIDEO_VOZ: outro arquivo de onde tirar a voz (teste)
SAIDA = os.path.join(RAIZ, 'out', EP + '-som.mp4')
db2 = lambda x: 10 ** (x / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
rng = np.random.default_rng(7)

# ------------------------------------------------------------------ leitura e medição
def ler(nome, taxa=1.0):
    """mp3 -> float estéreo a 48 kHz. taxa muda velocidade e altura juntas, como fita (0.85 = 15% mais lento e grave)."""
    if os.path.isabs(nome): p = nome
    else: p = next(c for c in (os.path.join(SONS, nome + '.mp3'), os.path.join(BIB, nome + '.mp3'), os.path.join(DET, nome + '.mp3'), os.path.join(RAIZ, 'episodios', nome + '.mp3')) if os.path.exists(c))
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
# a voz é o áudio do próprio vídeo (já acelerado e nivelado pelo build.sh)
_raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', VIDEO, '-vn', '-af', f'aresample={SR}', '-ac', '2', '-f', 'f32le', '-'])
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

# ------------------------------------------------------------------ música
cues = T['SOM']
L = [vt(x) for x in T['LIMITES']]               # início de cada bloco de cenas (montar.cjs)
JD, JZ, MA = 'jesus-dormiu-na-tempestade/sons/', 'jezabel-historia/sons/', 'me-afastei-de-deus/sons/'
# (início, fim, peça, ponto da peça que cai no início, entrada, saída, nível): o nível é em LU em relação à voz
# enquanto ela fala; ('pico', dB) acerta o pico do trecho em relação ao pico da voz (trecho sem fala).
MUSICA_ = [
    # 1. o gancho: o bordão e o duduk sozinhos (mistério); o pulso de pizzicato no "detalhe que quase ninguém percebe"
    (0.0, seg(6) - 0.2, JZ + 'ato1', 4.8, 0.2, 0.9, -13),
    (seg(6) - 0.5, L[1] + 0.3, JD + 'gancho', 7.9, 0.8, 0.4, -13.5),
    # 2. nome era história; Jacó luta de noite: cordas frias e tensas
    (L[1] - 0.2, L[2] + 0.3, MA + 'irmao', 3.9, 1.0, 0.6, -15),
    # 3. a sarça: o golpe; o deserto; o crescendo místico; a revelação do "Eu Sou"
    (L[2] + 0.25, L[2] + 4.1, MA + 'longe', 0.0, 0.01, 0.6, -12.5),
    (L[2] + 3.9, seg(18) - 0.2, JZ + 'ato1', 4.8, 0.8, 0.8, -14.5),
    (seg(18) - 0.4, seg(23) - 0.2, JZ + 'jeu', 14.2, 0.8, 0.8, -15),
    (seg(23) - 0.4, L[3] + 0.3, JZ + 'carmelo', 19.4, 0.6, 0.6, -13.5),
    # 4. a espera e o riso: o golpe, cordas quentes; alegria em "nasceu Isaque"
    (L[3] + 0.25, seg(33) - 0.2, MA + 'conserto', 0.0, 0.01, 0.8, -14.5),
    (seg(33) - 0.4, L[4] + 0.3, MA + 'festa', 6.0, 0.6, 0.6, -15),
    # 5. Mara: o golpe; a sede no deserto; a cura
    (L[4] + 0.25, L[4] + 4.9, JD + 'tempestade', 0.0, 0.01, 0.6, -12.5),
    (L[4] + 4.7, seg(40) - 0.2, JZ + 'carmelo', 62.9, 0.8, 0.8, -14.5),
    (seg(40) - 0.4, L[5] + 0.3, MA + 'salvacao', 29.3, 0.6, 0.6, -15),
    # 6. a batalha: o golpe; os tambores; o fôlego das mãos que cansam e são seguradas; o altar
    (L[5] + 0.25, L[5] + 3.4, JD + 'grito', 0.0, 0.01, 0.6, -12),
    (L[5] + 3.2, seg(49) - 0.2, JZ + 'ato1', 47.8, 0.8, 0.8, -15),
    (seg(49) - 0.4, L[6] + 0.1, MA + 'conserto', 33.1, 0.6, 0.3, -14.5),
    # 7. a pausa do app: harpa calma; a tensão volta em "faltam três nomes"
    (L[6] + 0.1, L[7] + 0.4, JD + 'pausa', 12.7 - (at(55) - L[6] - 0.1), 0.3, 0.6, -15),
    # 8. Gideão: o golpe; o esconderijo e a dúvida; o fogo da rocha; a paz
    (L[7] + 0.25, L[7] + 12.8, MA + 'vergonha', 0.0, 0.01, 0.8, -14.5),
    (L[7] + 12.4, seg(64) - 0.2, MA + 'longe', 3.9, 0.8, 0.8, -15),
    (seg(64) - 0.4, seg(66) - 0.2, JZ + 'carmelo', 19.4, 0.5, 0.8, -13.5),
    (seg(66) - 0.4, L[8] + 0.3, MA + 'salvacao', 29.3, 0.8, 0.6, -15),
    # 9. Moriá: o golpe; a subida pesada; a faca; o anjo; o carneiro, o lugar e o Cordeiro
    (L[8] + 0.25, L[8] + 3.2, JD + 'praia', 0.0, 0.01, 0.6, -12),
    (L[8] + 3.0, seg(77) - 0.2, JD + 'grito', 16.05, 0.8, 0.8, -15),
    (seg(77) - 0.4, seg(78) - 0.1, JD + 'tempestade', 24.07, 0.6, 0.2, -13),
    (seg(78) - 0.3, seg(80) - 0.2, JZ + 'carmelo', 76.6, 0.3, 0.8, -13),
    (seg(80) - 0.4, L[9] + 0.3, MA + 'salvacao', 56.7, 0.8, 0.6, -15),
    # 10. a conta dos seis: a pergunta suspensa
    (L[9] + 0.1, L[10] + 0.3, JD + 'pergunta', 0.0, 0.4, 0.4, -15),
    # 11. Hagar: o golpe; a casa de Abrão; a fuga pelo deserto; o detalhe (quase silêncio); a fonte e o anjo; o nome
    #     que ela deu (o pico); a volta das duas palavras
    (L[10] + 0.25, L[10] + 4.1, MA + 'irmao', 0.0, 0.01, 0.6, -12.5),
    (L[10] + 3.9, seg(91) - 0.2, MA + 'vergonha', 12.6, 0.8, 0.8, -15),
    (seg(91) - 0.4, seg(94) - 0.2, JZ + 'carmelo', 50.9, 0.8, 0.8, -14.5),
    (seg(94) - 0.4, seg(96) - 0.2, JD + 'bonanca', 0.0, 0.8, 0.8, -16),
    (seg(96) - 0.4, seg(99) - 0.2, JZ + 'jeu', 21.5, 0.8, 0.8, -14.5),
    (seg(99) - 0.5, seg(100) + 0.2, JZ + 'fecho', max(0.0, 22.3 - (fim(99) - seg(99) + 0.7)), 0.6, 0.8, -12.5),
    (seg(100) - 0.2, L[11] + 0.3, MA + 'salvacao', 29.3, 0.8, 0.6, -15.5),
    # 12. Deus continuou vendo: a água acaba, o choro; a fonte que ela vê
    (L[11] - 0.2, seg(107) - 0.2, MA + 'longe', 18.4, 0.8, 0.8, -15),
    (seg(107) - 0.4, L[12] + 0.3, MA + 'procura2', 15.3, 0.6, 0.6, -14),
    # 13. o fim: a volta à pergunta; íntimo debaixo de "se hoje você se sente invisível"; a harpa da tela final
    (L[12] + 0.1, seg(111) - 0.2, JD + 'fim', 0.0, 0.8, 0.8, -15),
    (seg(111) - 0.4, AUDIO_END + 0.6, MA + 'salvacao', 29.3, 0.8, 0.8, -16.5),
    (AUDIO_END + 0.2, DUR, MA + 'festa', 49.1, 0.6, 1.2, ('pico', -8)),
]
if os.path.exists(os.path.join(SONS, 'trilha.mp3')): MUSICA_ = [(0.0, DUR, 'trilha', 0.0, 0.03, 1.5, -13)]
else: print('  ! sem sons/trilha.mp3 (musica.py): trilha montada com peças de outros episódios')

def trecho(t0, t1, nome, off, ent, sai):
    x = lerc(nome); i0 = int(off * SR); n = int((t1 - t0) * SR)
    y = np.zeros((n, 2)); c = x[max(0, i0):max(0, i0) + n]; y[:len(c)] = c
    return fades(y, ent, sai)
PV = np.abs(voz).max()
MUS = np.zeros((N, 2)); MUSICA = []
for (t0, t1, nome, off, ent, sai, alvo) in MUSICA_:
    t1 = min(t1, DUR); y = trecho(t0, t1, nome, off, ent, sai); i = int(t0 * SR); y = y[:N - i]
    z = np.zeros((N, 2)); z[i:i + len(y)] = y
    j = np.zeros(N, bool); j[i:int(t1 * SR)] = True; jf = j & JF
    if isinstance(alvo, tuple): gl = dB(PV) + alvo[1] - dB(np.abs(y).max())
    elif jf.sum() > SR * 1.5: gl = (Lv + alvo) - lufs(abaixar(z)[jf])[0]
    else: gl = (Lv + alvo) - lufs(y)[0]
    gl = float(np.clip(gl, -30, 12)); MUS[i:i + len(y)] += y * db2(gl); MUSICA.append((t0, t1, nome.split('/')[-1], gl))
MUS = celular(eq(MUS, [(20, -4), (60, -1), (120, 0), (16000, 0)]), 1.0)
BUS['musica'] = abaixar(MUS)

# ------------------------------------------------------------------ efeitos feitos aqui (a biblioteca não tem)
def gota(t, pk=-16, p=0.0):
    """Gota caindo na água: um seno curto que sobe de altura (a bolha) e outro menor logo depois, com sala."""
    n = int(0.16 * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for (t0, f0, f1, tau, a) in ((0.0, 620, 1750, 0.022, 1.0), (0.045, 980, 2300, 0.014, 0.45)):
        u = np.clip(tt - t0, 0, None); f = f0 + (f1 - f0) * np.clip(u / 0.07, 0, 1) ** 0.6
        x += a * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u / tau) * (tt >= t0)
    x += 0.25 * passa(rng.standard_normal(n), lo=2500, hi=7000) * np.exp(-tt / 0.004)
    som(None, t, pk=pk, p=p, x=np.stack([x, x], 1), rev=0.55, sai=0.03)
_AGUA = None
def agua_base():
    global _AGUA
    if _AGUA is None: _AGUA = passa(aparar(lerc('agua')), lo=260, hi=7500)
    return _AGUA
def lavar(t0, t1, vol):
    """Mãos esfregando na água: o som de água da biblioteca, picado no ritmo do gesto (8,2 rad/s, como na cena)."""
    y = laco(agua_base(), t1 - t0, 0.25); tt = np.arange(len(y)) / SR + t0
    env = 0.3 + 0.7 * np.abs(np.sin(tt * 4.1)) ** 1.6
    y = y * env[:, None]; y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * db2(-46 + 22 * vol)
    por('sfx', fades(y, 0.15, 0.25), t0)
def espirro(t, vol, ini=0.25, dur=0.42):
    x = agua_base()[int(ini * SR):int((ini + dur) * SR)].copy(); e = np.interp(np.arange(len(x)) / SR, [0, 0.03, dur], [0, 1, 0]) ** 1.5
    som(None, t, pk=-30 + 24 * vol, x=x * e[:, None], rev=0.2)
def rajada(t0, t1, vol):
    """O vento que chega com a escuridão: cresce, bate e continua baixo até a lança."""
    y = laco(passa(aparar(lerc('vento_a')), lo=140, hi=5200), t1 - t0, 0.5); n = len(y); u = np.arange(n) / n
    env = np.interp(u, [0, 0.45, 0.62, 1], [0.05, 1.0, 0.8, 0.35]) * (1 + 0.18 * np.sin(np.arange(n) / SR * 5.3))
    y = y * env[:, None]; y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * db2(-44 + 22 * vol)
    por('amb', fades(y, 0.4, 0.5), t0)
    for k_, dt in enumerate((0.42, 0.55, 0.7)): som('pano', t0 + (t1 - t0) * dt, pk=-25 + 2 * k_, taxa=0.85, p=(-0.5, 0.5, -0.3)[k_], rev=0.2)

# ------------------------------------------------------------------ efeitos: a lista das cenas
for c in cues:
    t, nome, vol = c[0], c[1], c[2] if len(c) > 2 else 0.6
    dur = c[3] if len(c) > 3 else None
    pk = -30 + 24 * vol
    try:
        if nome == 'gota': gota(t, pk=pk)
        elif nome == 'lavar': lavar(t, t + dur, vol)
        elif nome == 'sai_agua': espirro(t, vol, 0.2, 0.45)
        elif nome == 'entra_agua': espirro(t, vol, 0.9, 0.36)
        elif nome == 'rajada': rajada(t, t + dur, vol)
        elif nome == 'voo':                                   # o voo da câmera: o fim do riser, que para de uma vez antes do golpe
            x = aparar(lerc('riser')); e_ = nivel(x, 0.01); x = x[:(int(np.nonzero(e_ > e_.max() * db2(-18))[0][-1]) + 1) * (SR // CR)]   # sem o silêncio do fim
            x = x[max(0, len(x) - int((dur + 0.25) * SR)):]; som(None, t + dur - 0.08 - len(x) / SR, pk=pk, x=x, ent=0.3, sai=0.015, rev=0.12)
        elif nome == 'lanca': som('flecha', t, pk=pk - 2, taxa=0.8, dur=0.3, sai=0.1)
        elif nome == 'golpe': golpe(t, pk=-7.5, cauda=1.8, estalo=-7); som('sino_grave', t, pk=-13, graves=True, rev=0.3, sai=0.8)
        elif nome == 'fecha':                                 # a íris fechando: prato ao contrário, baixo, que termina com o preto
            x = aparar(lerc('sugada')); som(None, t + 0.62 - len(x) / SR, pk=pk, x=x, ent=0.3, sai=0.02, hi=6000)
        elif nome == 'junta': som('pergaminho', t, pk=pk, taxa=1.3, rev=0.15); som('whoosh2', t + 0.1, pk=pk - 3)
        elif nome == 'marca':                                 # a marca batendo: o carimbo e um estalo curto, para ler no celular
            som('carimbo', t, pk=pk, taxa=1.15, graves=True, rev=0.25, sai=0.12)
            n_ = int(0.09 * SR); e_ = np.exp(-np.arange(n_) / SR / 0.012); som(None, t, pk=pk - 6, x=passa(ruido(n_), lo=1800, hi=6500) * e_[:, None], rev=0.3)
        elif nome == 'fim': golpe(t, pk=-13, cauda=3.0, estalo=-12); som('sino_grave', t, pk=-13, graves=True, rev=0.4, sai=1.2)
        elif dur: amb(nome, t, min(DUR, t + dur), rms=-46 + 22 * vol, ent=min(0.6, dur / 4), sai=min(0.8, dur / 3))
        else: som(nome, t, pk=pk, graves=nome in GRAVES and nome != 'coracao', rev=0.25 if nome in GRAVES else 0.12, sai=0.12)
    except StopIteration:
        print(f'  ! efeito {nome!r} não existe (t={t:.2f})')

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
for (t0, t1, nome, gl) in MUSICA:
    j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True
    jm, jp = j & JF, j & ~JF
    lin = f"  {nome:11s} {t0:5.1f}-{t1:5.1f} s (ganho {gl:+5.1f} dB):"
    if jm.sum() > SR: lin += f" na fala {lufs(BUS['musica'][jm])[0] - lufs(voz[jm])[0]:+5.1f} LU;"
    if jp.sum() > SR * 0.5: lin += f" nas pausas {lufs(BUS['musica'][jp])[0] - Lv:+5.1f} LU"
    print(lin)
jm = JF; print(f"  fundo inteiro (música + efeitos) na fala: {lufs(fundo[jm])[0] - lufs(voz[jm])[0]:+5.1f} LU em relação à voz")
wav = SAIDA[:-4] + '.wav'; gravar(mix, wav)
if '--so-fundo' in sys.argv: gravar(fundo_f, SAIDA[:-8] + '-fundo.wav')
# só a música, no mesmo ganho e com a mesma redução do fundo (os curtos podem abaixar a música sem abaixar os efeitos)
if '--so-audio' not in sys.argv:
    video, saida = VIDEO, SAIDA
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', saida], check=True)
    print('->', os.path.relpath(saida, RAIZ))
