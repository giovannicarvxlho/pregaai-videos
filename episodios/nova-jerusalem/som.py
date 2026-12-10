#!/usr/bin/env python3
# Som do vídeo longo de "Como vai ser o céu?" (molde: pedro-negou-jesus/som.py): música, efeitos e mixagem em cima do
# vídeo já renderizado (o vídeo não é recodificado).
#   node episodios/nova-jerusalem/montar.cjs && bash build.sh nova-jerusalem
#   mv out/nova-jerusalem.mp4 out/nova-jerusalem-sem-trilha.mp4
#   node episodios/nova-jerusalem/tempos_som.cjs     (efeitos das cenas -> som.json)
#   python3 episodios/nova-jerusalem/som.py          (out/nova-jerusalem-sem-trilha.mp4 -> out/nova-jerusalem.mp4)
#   --so-fundo   grava também o fundo (música + efeitos, sem a voz), para medir
#   --so-musica  grava também só a música, como entra no fundo (para os curtos)
#
# O desenho da trilha:
#   gancho (0 s ao fim(10))  o crescendo místico entra no 1º quadro e sobe frase a frase até "pérola" (golpe, sino e o
#                    brilho); João escrevendo; silêncio em "Não vi templo algum"; o acorde suspenso e o pizzicato do
#                    detalhe nas medidas; o espanto sagrado no véu; a harpa quente da promessa
#   as 5 coisas      um golpe de orquestra no cartão de cada uma e um trecho de música por clima: Patmos e o mar; a noiva;
#                    o tabernáculo; Adão e Eva escondidos; o tamanho que cresce; as portas e a glória; o rio e a árvore; o
#                    Éden fechado; a maldição que acaba
#   pausa do app     a música para no "Mas antes" (o quadro congela); harpa calma; a tensão volta em "faltam duas coisas"
#   o templo         o pizzicato do detalhe volta em "lembra das medidas"; o bordão escuro da lei e "ninguém poderá ver-me";
#                    a revelação radiante, que some em "De quem mora nela" e volta grande em "Eles verão a sua face"
#   fecho            o convite; tudo se junta e amanhece na promessa da lágrima; o clímax quente em "o próprio Deus"; a
#                    harpa da chamada e da tela final
# - Voz: a trilha de áudio do próprio vídeo. Sempre na frente: a música abaixa enquanto a voz fala (DUCK) e sobe nas pausas.
# - Música: nenhuma chamada à ElevenLabs. Só trechos de peças já geradas para outros episódios (jezabel-historia,
#   jesus-dormiu-na-tempestade, me-afastei-de-deus). Cuidado: algumas peças têm silêncio no meio (conserto 38-63 s,
#   irmao 73-96 s, longe 37-49 s, vergonha 59-69 s) e o salvacao some de 42,5 a 45,5 s (usado de propósito antes da "face").
# - Efeitos: a lista SOM do scenes.js, da biblioteca assets/sons/; os que ela não tem são feitos aqui, a partir dela ou
#   por síntese.
# - Mixagem: volume final em -14 LUFS, pico em -1,2 dBFS. Só numpy e ffmpeg.
import json, os, subprocess, sys
import numpy as np

SR, CR = 48000, 1000
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..'))
SONS, BIB, EP = os.path.join(AQUI, 'sons'), os.path.join(RAIZ, 'assets', 'sons'), os.path.basename(AQUI)
T = json.load(open(os.path.join(AQUI, 'som.json')))
SP = T['SPEED']; vt = lambda x: x / SP                  # tempo da narração -> tempo do vídeo
SEGS = [[vt(a), vt(b)] for a, b in T['SEGS']]; AUDIO_END, DUR = vt(T['AUDIO_END']), vt(T['DURATION'])
T['SOM'] = [[vt(c[0]), c[1], c[2] if len(c) > 2 else 0.6] + ([vt(c[3])] if len(c) > 3 else []) for c in T['SOM']]
N = int(round(DUR * SR))
seg = lambda i: SEGS[i][0]; fim = lambda i: SEGS[i][1]; at = lambda i: SEGS[i][0] - 0.25 / SP
VIDEO = os.environ.get('VIDEO_VOZ') or os.path.join(RAIZ, 'out', EP + '-sem-trilha.mp4')   # VIDEO_VOZ: outro arquivo de onde tirar a voz (teste)
SAIDA = os.environ.get('SOM_SAIDA') or os.path.join(RAIZ, 'out', EP + '.mp4')   # SOM_SAIDA: outra saída (versão do Instagram)
db2 = lambda x: 10 ** (x / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
rng = np.random.default_rng(7)

# ------------------------------------------------------------------ leitura e medição
def ler(nome, taxa=1.0):
    """mp3 -> float estéreo a 48 kHz. taxa muda velocidade e altura juntas, como fita (0.85 = 15% mais lento e grave)."""
    if os.path.isabs(nome): p = nome
    else: p = next(c for c in (os.path.join(SONS, nome + '.mp3'), os.path.join(BIB, nome + '.mp3'), os.path.join(RAIZ, 'episodios', nome + '.mp3')) if os.path.exists(c))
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

def abaixar(x, medio=4.0, grave=0.8, agudo=1.5, peito=3.0, i0=0):
    """i0: onde x começa no vídeo (para abaixar só um trecho, sem processar o vídeo inteiro)."""
    lo_, hi_ = passa(x, hi=150), passa(x, lo=5000); pe = passa(x, hi=400) - lo_; me = x - lo_ - pe - hi_
    E = LENTA[i0:i0 + len(x)]
    return lo_ * db2(-grave * E)[:, None] + pe * db2(-peito * E)[:, None] + me * db2(-medio * E)[:, None] + hi_ * db2(-agudo * E)[:, None]
# a música abaixa mais que no gancho enquanto a voz fala, e sobe nas pausas e viradas
DUCK = dict(medio=5.5, grave=1.0, agudo=2.0, peito=4.0)
def celular(x, quanto=1.0):
    lo_ = passa(x, hi=170); pk = np.abs(lo_).max() * 0.3 + 1e-9
    h = passa(np.tanh(lo_ / pk) * pk, lo=230, hi=1500, ordem=2)
    return eq(x + quanto * h, [(20, 0), (250, 0), (450, -1.5), (700, 0), (1200, 0), (2500, 3), (9000, 3), (16000, 0)])

# ------------------------------------------------------------------ música
cues = T['SOM']
TP, TSIL, TF1 = vt(T['T_PEROLA']), vt(T['T_SILENCIO']), vt(T['T_FIM1'])
PW = {k: vt(v) for k, v in T['PW'].items()}
L = [vt(x) for x in T['LIMITES']]
JD, JZ, MA = 'jesus-dormiu-na-tempestade/sons/', 'jezabel-historia/sons/', 'me-afastei-de-deus/sons/'
# (início, fim, peça, ponto da peça que cai no início, entrada, saída, nível): o nível é em LU em relação à voz
# enquanto ela fala; ('pico', dB) acerta o pico do trecho em relação ao pico da voz (trecho sem fala).
# O crescendo até "pérola": o "uncao" do jeu (cordas agudas e coro sem palavras, que sobem), um trecho só, contínuo, com
# uma curva de ganho que sobe frase a frase (dB, nos cortes de cena).
_esc = [0.0] + [at(i) for i in range(1, 5)] + [TP]
CURVA = list(zip(_esc, [-6.0, -5.0, -3.0, -1.0, 1.0, 3.5]))
MUSICA_ = [(0.0, TP + 0.05, JZ + 'jeu', 21.5, 0.25, 0.06, -17, CURVA)]
# o gancho, depois da pérola
_q0 = fim(5) + 0.25                                   # o pizzicato volta depois de "Não vi templo algum na cidade."
_q = 7.9 - (at(7) + 0.1 - _q0)                        # o "quatro" (pizzicato) cai em "E tem um detalhe"
MUSICA_ += [
    # João escrevendo: cordas solenes e duduk, que somem antes de "Não vi templo algum" (silêncio até o fim da frase)
    (TP + 0.35, TSIL, JZ + 'fecho', 2.2, 0.6, 0.8, -20),
    # "Uma cidade de Deus sem templo.": o acorde suspenso; o pizzicato do detalhe nas medidas, que cresce até "iguais"
    (_q0, at(8) + 2.0, JD + 'gancho', _q, 0.8, 0.4, -18, [(_q0, -2.0), (at(7), 0.0), (PW['iguais8'], 2.0)]),
    # o véu (só um homem, uma vez por ano): espanto sagrado, cordas que brilham sobre um bordão grave
    (at(8) + 1.6, at(10) + 0.1, JD + 'fim', 3.0, 0.8, 0.5, -18),
    # a promessa: a harpa quente de "uma história vai ser contada"
    (at(10) - 0.1, L[1] + 0.15, JD + 'gancho', 38.3, 0.4, 1.0, -17),
]
# ---- as cinco coisas: um golpe de orquestra (o 'capitulo' das peças, que abre com o golpe) no cartão de cada uma, junto
# do selo (início do cartão + 0,3 s), e um trecho por clima, mais baixo que no gancho.
golpe_cap = lambda k, peca: (L[k] + 0.25, L[k] + 3.4, peca, 0.0, 0.01, 0.6, -13)
MUSICA_ += [
    # Patmos: o mar calmo à noite (harpa e cordas que brilham, depois a flauta); o anjo fala (cordas reverentes); "e
    # mostrou uma cidade": a luz suave
    (L[1] + 0.2, at(13) + 0.3, JD + 'bonanca', 0.0, 0.6, 0.8, -19),
    (at(13) - 0.1, at(15) + 0.2, MA + 'salvacao', 6.2, 0.8, 0.8, -19),
    (at(15) - 0.1, L[2] - 0.2, JZ + 'carmelo', 76.8, 0.5, 0.5, -17),
    # 1. o novo céu e a nova terra: o golpe; harpa esperançosa (a noiva, "novas todas as coisas"); a alegria do céu no
    #    "tabernáculo de Deus com os homens"; o fôlego preso de Adão e Eva escondidos; o abraço quente de "Deus vem morar"
    golpe_cap(2, JD + 'praia'),
    (L[2] + 3.2, at(20) + 0.3, JD + 'chamada', 1.0, 0.8, 0.8, -19),
    (at(20) - 0.1, at(21) + 0.3, MA + 'salvacao', 94.3, 0.8, 0.8, -17),
    (at(21) - 0.1, at(22) + 0.3, MA + 'vergonha', 4.0, 0.8, 0.8, -20),
    (at(22) - 0.1, L[3] - 0.2, MA + 'corrida2', 15.0, 0.6, 1.0, -17),
    # 2. o tamanho: o golpe; a orquestra quente que cresce com as medidas (até a Estação Espacial); o acorde aberto e as
    #    cordas solenes da explicação e da muralha; o pizzicato do detalhe em "guarda esse detalhe"
    golpe_cap(3, MA + 'vergonha'),
    (L[3] + 3.2, at(28) + 0.4, MA + 'salvacao', 98.4, 0.8, 1.0, -18),
    (at(28) + 0.1, at(30) + 0.2, JZ + 'fecho', 3.0, 1.0, 0.8, -20),
    (at(30) - 0.1, L[4] - 0.1, JD + 'gancho', 20.0, 0.6, 0.4, -17),
    # 3. as portas: o golpe; a promessa que sobe (doze portas, as tribos, a pérola); o acorde da porta aberta em "nunca
    #    vão se fechar"; a virada quente que chega no pico em "a glória de Deus"; corta no "Mas antes" (o quadro congela)
    golpe_cap(4, JD + 'tempestade'),
    (L[4] + 3.2, at(35) + 0.3, JD + 'pergunta', 17.4, 0.8, 0.8, -19),
    (at(35) - 0.1, at(37) + 0.2, MA + 'salvacao', 111.0, 0.6, 0.8, -18),
    (at(37) - 0.2, L[5] + 0.1, JZ + 'fecho', 16.4 - (PW['gloria'] - (at(37) - 0.2)), 0.8, 0.5, -17),
    # a pausa do app: harpa calma a partir de "Se você quer ler"; a tensão volta em "Agora faltam duas coisas"
    (at(39) - 0.6, L[6] + 0.3, JD + 'pausa', 12.7 - (at(42) - (at(39) - 0.6)), 0.3, 0.6, -18),
    # 4. o rio: o golpe; harpa e cordas leves (o rio claro como cristal, a rua como vidro); a flauta alegre da árvore da
    #    vida; o violoncelo pesado do Éden fechado (querubins e a espada); a festa calma da árvore dos dois lados do rio;
    #    a orquestra quente que cresce até a maldição deixar de existir
    golpe_cap(6, MA + 'longe'),
    (L[6] + 3.2, at(47) + 0.3, JZ + 'jeu', 4.8, 0.8, 0.8, -19),
    (at(47) - 0.1, at(49) + 0.2, MA + 'longe', 49.5, 0.8, 0.8, -19),
    (at(49) - 0.1, at(51) + 0.2, JD + 'grito', 16.6, 0.8, 0.8, -19),
    (at(51) - 0.1, at(53) + 0.2, MA + 'festa', 6.5, 0.8, 0.8, -19),
    (at(53) - 0.1, L[7] - 0.2, MA + 'salvacao', 57.0, 0.8, 1.0, -18),
    # 5. o templo que não está lá: o golpe solene e as cordas reverentes da frase de João; o pizzicato do detalhe em
    #    "lembra das medidas"; o bordão escuro e o duduk da lei, que incham em "Ninguém poderá ver-me" e param antes da
    #    batida da peça; a revelação radiante, que some em "De quem mora nela, João escreve:" e volta grande em "Eles verão
    #    a sua face" (o buraco de 42,5 a 45,5 s do salvacao cai ali de propósito), e fica até o livro da vida
    golpe_cap(7, MA + 'salvacao'),
    (L[7] + 3.2, at(58) + 0.3, MA + 'salvacao', 2.95, 0.8, 0.8, -19),
    (at(58) - 0.1, at(62) - 0.1, JD + 'gancho', 7.9, 0.6, 0.6, -18),
    (at(62) - 0.2, at(64) - 0.25, JZ + 'ato1', 29.7 - (at(64) - 0.25 - (at(62) - 0.2)), 0.8, 0.12, -18),
    (at(64) - 0.3, at(69) + 0.3, MA + 'salvacao', 47.0 - (PW['face'] - (at(64) - 0.3)), 0.4, 1.0, -16,
     [(at(64), 0.0), (PW['face'] + 1.2, 0.0), (at(68) + 0.5, -2.5)]),
    # o fecho: o convite ("quem tiver sede, venha"); tudo se junta e amanhece na promessa da lágrima; a harpa suave em
    # "Se hoje você está chorando"; o clímax quente em "o próprio Deus"; a harpa da chamada e da tela final
    (at(69) - 0.2, at(70) + 0.2, MA + 'festa', 20.4, 0.8, 0.8, -19),
    (at(70) - 0.2, fim(74) + 0.6, JD + 'fim', 32.0 - (at(74) - (at(70) - 0.2)), 0.8, 1.2, -18),
    (PW['proprio'] - 3.4, DUR, MA + 'festa', 35.0 - 3.4, 1.2, 1.5, -18, [(PW['proprio'], 0.0), (AUDIO_END, -1.0)]),
]

def trecho(t0, t1, nome, off, ent, sai):
    x = lerc(nome); i0 = int(off * SR); n = int((t1 - t0) * SR)
    y = np.zeros((n, 2)); c = x[max(0, i0):max(0, i0) + n]; y[:len(c)] = c
    return fades(y, ent, sai)
PV = np.abs(voz).max()
MUS = np.zeros((N, 2)); MUSICA = []
for m_ in MUSICA_:
    (t0, t1, nome, off, ent, sai, alvo), curva = m_[:7], (m_[7] if len(m_) > 7 else None)
    t1 = min(t1, DUR); y = trecho(t0, t1, nome, off, ent, sai); i = int(t0 * SR); y = y[:N - i]
    if curva: y = y * db2(np.interp(t0 + np.arange(len(y)) / SR, [c[0] for c in curva], [c[1] for c in curva]))[:, None]
    j = np.zeros(N, bool); j[i:int(t1 * SR)] = True; jf = j & JF
    if isinstance(alvo, tuple): gl = dB(PV) + alvo[1] - dB(np.abs(y).max())
    elif jf.sum() > SR * 1.5: gl = (Lv + alvo) - lufs(abaixar(y, i0=i, **DUCK)[jf[i:i + len(y)]])[0]
    else: gl = (Lv + alvo) - lufs(y)[0]
    gl = float(np.clip(gl, -30, 12)); MUS[i:i + len(y)] += y * db2(gl); MUSICA.append((t0, t1, nome.split('/')[-1], gl))
MUS = celular(eq(MUS, [(20, -4), (60, -1), (120, 0), (16000, 0)]), 1.0)
BUS['musica'] = abaixar(MUS, **DUCK)

# ------------------------------------------------------------------ efeitos feitos aqui (a biblioteca não tem)
def brilho(t, pk):
    """O brilho da pérola: um acorde agudo de sinos (síntese), com sala, para o celular."""
    n = int(2.6 * SR); tt = np.arange(n) / SR; x = np.zeros(n)
    for f, a, tau in ((880, 1.0, 0.9), (1318.5, 0.7, 0.7), (1760, 0.5, 0.55), (2637, 0.25, 0.35), (659.3, 0.6, 1.1)):
        x += a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau)
    x *= np.interp(tt, [0, 0.006, 2.6], [0, 1, 1])
    som(None, t, pk=pk, x=np.stack([x, np.roll(x, 90)], 1), rev=0.6, sai=0.8)
def tique(t, vol):
    n = int(0.06 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * 2400 * tt) * np.exp(-tt / 0.012)
    som(None, t, pk=-30 + 24 * vol, x=np.stack([x, x], 1), rev=0.2)
_AGUA = None
def agua_base():
    global _AGUA
    if _AGUA is None: _AGUA = passa(aparar(lerc('agua')), lo=200, hi=7000)
    return _AGUA
def rio(t0, t1, vol):
    """O rio da água da vida: a água da biblioteca, clara (sem grave), correndo baixa."""
    y = laco(passa(agua_base(), lo=500, hi=7000), t1 - t0, 0.4)
    y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * db2(-46 + 22 * vol)
    por('amb', fades(y, 0.6, 0.8), t0)

# o impacto da pérola (o fim do crescendo do gancho): o golpe de cinema e o brilho, além do tambor e do sino da cena
golpe(TP, pk=-10, cauda=1.8, estalo=-9); brilho(TP + 0.03, -20)

# ------------------------------------------------------------------ efeitos: a lista das cenas
for c in cues:
    t, nome, vol = c[0], c[1], c[2] if len(c) > 2 else 0.6
    dur = c[3] if len(c) > 3 else None
    pk = -30 + 24 * vol
    try:
        if nome == 'tique': tique(t, vol)
        elif nome == 'rio': rio(t, min(DUR, t + (dur or 3.0)), vol)
        elif nome == 'brilho': brilho(t, pk)
        elif nome == 'golpe': golpe(t, pk=pk, cauda=1.6, estalo=-9)
        elif nome == 'marca':                                 # o selo batendo: o carimbo e um estalo curto, para ler no celular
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
if '--so-fundo' in sys.argv: gravar(fundo_f, SAIDA[:-4] + '-fundo.wav')
# só a música, no mesmo ganho e com a mesma redução do fundo (os curtos tocam a música a 50%, sem abaixar os efeitos)
if '--so-musica' in sys.argv: gravar(BUS['musica'] * db2(g) * subir(red, len(fundo))[:, None], SAIDA[:-4] + '-musica.wav')
# só a música, no mesmo ganho e com a mesma redução do fundo (os curtos podem abaixar a música sem abaixar os efeitos)
if '--so-audio' not in sys.argv:
    video, saida = VIDEO, SAIDA
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', saida], check=True)
    print('->', os.path.relpath(saida, RAIZ))

