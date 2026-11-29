#!/usr/bin/env python3
# Som do episódio jezabel-detalhe: música, efeitos e mixagem em cima do vídeo já renderizado.
#
#   node episodios/jezabel-detalhe/tempos_som.cjs     (lê do scenes.js o instante de cada ação -> tempos_som.json)
#   python3 episodios/jezabel-detalhe/som.py          (out/jezabel-detalhe.mp4 -> out/jezabel-detalhe-som.mp4)
#   --so-fundo   grava também out/jezabel-detalhe-fundo.wav (música + efeitos, sem a voz), para medir
#
# De onde vem cada coisa (músicas em sons/, do episódio; efeitos em assets/sons/, a biblioteca de todos os episódios):
# - Música: duas peças geradas uma vez pela ElevenLabs Music (o pedido de cada uma está no .json ao lado) e
#   editadas aqui na imagem, como um editor de trilha faz. musica_tensao: entra a orquestra no corte para o rei
#   morto e o último tempo forte cai no instante em que soltam Jezabel; a peça toca 6,8% mais lenta para os
#   compassos baterem com os cortes. Depois da queda, a peça para e fica só a sala até o baque. musica_final: 15%
#   mais lenta (e mais grave), do pátio à noite até o cartão final.
# - Efeitos: ElevenLabs Sound Effects (assets/sons/efeitos.tsv tem o pedido de cada um), escolhidos por escuta; a
#   queda e a chama apagando são sintetizadas aqui, porque as versões geradas vieram com voz humana dentro.
# - Mixagem: a voz fica na frente (música ~12 LU abaixo dela enquanto fala; a faixa média da música abaixa sob
#   a voz e volta nas pausas), efeitos no quadro da ação, volume final em -14 LUFS.
# Só numpy e ffmpeg. O vídeo não é recodificado.
import json, os, subprocess, sys
import numpy as np

SR, CR = 48000, 1000
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..'))
SONS, EP = os.path.join(AQUI, 'sons'), os.path.basename(AQUI)                # as músicas deste episódio
BIB = os.path.join(RAIZ, 'assets', 'sons')                                     # a biblioteca de efeitos, de todos os episódios
T = json.load(open(os.path.join(AQUI, 'tempos_som.json')))
SPEED = T['SPEED']; DUR = T['DURATION'] / SPEED; N = int(round(DUR * SR))
v = lambda t: t / SPEED                      # tempo da narração -> tempo do vídeo
E = {k: v(x) for k, x in T.items() if k not in ('SPEED',)}   # os instantes, já no tempo do vídeo
db2 = lambda x: 10 ** (x / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
rng = np.random.default_rng(7)

# ------------------------------------------------------------------ leitura e medição
def ler(nome, taxa=1.0):
    """mp3/mp4 -> float estéreo a 48 kHz. taxa muda velocidade e altura juntas, como fita (0.9 = 10% mais lento e grave)."""
    p = nome if os.path.isabs(nome) else next(c for c in (os.path.join(SONS, nome + '.mp3'), os.path.join(BIB, nome + '.mp3')) if os.path.exists(c))
    af = []
    if taxa != 1.0:
        sr0 = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', p]).decode().split()[0])
        af.append(f'asetrate={sr0 * taxa:.4f}')
    af.append(f'aresample={SR}')
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-af', ','.join(af), '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)

def gravar(x, caminho):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', caminho], input=x.astype(np.float32).tobytes(), check=True)

def lufs(x):
    """(LUFS integrado, pico real em dBFS) pelo ebur128 do ffmpeg."""
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True)
    txt = r.stderr.decode(); fim = txt[txt.rfind('Summary:'):]
    i = float(fim.split('I:')[1].split('LUFS')[0]); pk = float(fim.split('Peak:')[1].split('dBFS')[0])
    return i, pk

# ------------------------------------------------------------------ filtros (fase zero, por FFT)
def _fft(x):
    n = len(x); m = 1 << (n - 1).bit_length()
    return np.fft.rfft(x, m, axis=0), np.fft.rfftfreq(m, 1 / SR), n, m
def passa(x, lo=None, hi=None, ordem=3):
    X, f, n, m = _fft(x); g = np.ones_like(f)
    if lo: g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-6)) ** (2 * ordem))
    if hi: g *= 1 / np.sqrt(1 + (f / hi) ** (2 * ordem))
    return np.fft.irfft(X * (g[:, None] if x.ndim == 2 else g), m, axis=0)[:n]
def eq(x, pontos):
    """pontos = [(Hz, dB), ...], interpolados em log de frequência."""
    X, f, n, m = _fft(x)
    g = db2(np.interp(np.log10(np.maximum(f, 1)), np.log10([p[0] for p in pontos]), [p[1] for p in pontos]))
    return np.fft.irfft(X * (g[:, None] if x.ndim == 2 else g), m, axis=0)[:n]
def conv(x, h):
    n = len(x) + len(h) - 1; m = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, m, axis=0) * np.fft.rfft(h, m, axis=0), m, axis=0)[:n]

def sala(rt=1.8, brilho=4500, pre=0.014, seed=1):
    """Resposta de uma sala grande: ruído que decai, o agudo mais depressa que o grave."""
    r = np.random.default_rng(seed); n = int(SR * rt * 1.4); t = np.arange(n) / SR
    h = r.standard_normal((n, 2))
    h = passa(h, lo=180, hi=brilho, ordem=1) * np.exp(-6.91 * t / rt)[:, None] + passa(h, lo=brilho, ordem=2) * np.exp(-6.91 * t / (rt * 0.35))[:, None] * 0.5
    h = np.concatenate([np.zeros((int(SR * pre), 2)), h])
    return h / np.sqrt((h ** 2).sum(0)).mean()
SALA, PATIO = sala(1.9, 4200, 0.018, 1), sala(0.9, 3000, 0.03, 2)

# ------------------------------------------------------------------ envelopes
def nivel(x, jan=0.03):
    """RMS (linear) de 1 em 1 ms, com janela centrada."""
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
def curva(pontos, n=None):
    n = n or N
    return np.interp(np.arange(n) / SR, [p[0] for p in pontos], [p[1] for p in pontos])
def rampa(n, sobe=True):
    r = 0.5 - 0.5 * np.cos(np.pi * np.arange(n) / max(1, n))
    return r if sobe else r[::-1]
def fades(x, ent=0.004, sai=0.05):
    x = x.copy(); a, b = min(len(x), int(ent * SR)), min(len(x), int(sai * SR))
    if a: x[:a] *= rampa(a)[:, None]
    if b: x[-b:] *= rampa(b, False)[:, None]
    return x
def aparar(x, lim=-32):
    """Tira o silêncio da frente: começa 5 ms antes de o som passar de (pico + lim) dB."""
    e = nivel(x, 0.003); i = int(np.argmax(e > e.max() * db2(lim)))
    return x[max(0, i * (SR // CR) - int(0.005 * SR)):]
def pan(x, p):
    """p de -1 (esquerda) a 1 (direita): balanço de potência constante."""
    a = (p + 1) * np.pi / 4
    return x * np.array([np.cos(a), np.sin(a)]) * np.sqrt(2)

# ------------------------------------------------------------------ a mesa
BUS = {k: np.zeros((N, 2)) for k in ('musica', 'amb', 'sfx')}
def por(bus, x, t):
    i = int(round(t * SR))
    if i < 0: x, i = x[-i:], 0
    x = x[:max(0, N - i)]
    BUS[bus][i:i + len(x)] += x
def som(nome, t, pk=-12, taxa=1.0, p=0.0, ini=0.0, dur=None, ent=0.004, sai=0.06, no='ataque', rev=0.0, sala_=None, lo=None, hi=None, graves=False, x=None):
    """Um efeito no instante t (vídeo). no='ataque': o começo do som cai em t; 'pico': o ponto mais forte cai em t.
    pk = pico em dBFS; rev = quanto da sala (0 a 1); graves=True dá harmônicos a um som só de grave, para o celular tocar."""
    x = aparar(ler(nome, taxa)) if x is None else x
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
    """Estica um som em laço até dur segundos, com emendas cruzadas."""
    n, k = int(dur * SR), int(xf * SR); o = np.zeros((n + len(x), 2)); i = 0
    while i < n:
        y = x.copy(); y[:k] *= rampa(k)[:, None]; y[-k:] *= rampa(k, False)[:, None]
        o[i:i + len(y)] += y; i += len(x) - k
    return o[k:k + n]
def amb(nome, t0, t1, rms=-32, taxa=1.0, p=0.0, ent=0.3, sai=0.3, lo=None, hi=None, bus='amb', x=None, env=None):
    """Som de fundo em laço de t0 a t1, no nível rms (dBFS). env = [(t, dB), ...] para variar no tempo."""
    x = aparar(ler(nome, taxa)) if x is None else x
    if lo or hi: x = passa(x, lo, hi)
    y = laco(x, t1 - t0); y = y / (np.sqrt((y ** 2).mean()) + 1e-9) * db2(rms)
    if env: y *= db2(np.interp(t0 + np.arange(len(y)) / SR, [q[0] for q in env], [q[1] for q in env]))[:, None]
    por(bus, pan(fades(y, ent, sai), p), t0)

# ------------------------------------------------------------------ sons sintetizados
def ruido(n): return rng.standard_normal((n, 2))
def queda(dur):
    """Algo pesado caindo: vento que desce de tom e cresce, com o pano batendo."""
    n = int(dur * SR); t = np.arange(n) / SR; u = t / dur; base = ruido(n); o = np.zeros((n, 2))
    fc = 800 * (300 / 800) ** u                                          # ar pesado: quase não desce de tom (descendo muito, vira assobio de desenho)
    fs = np.geomspace(180, 5200, 12)
    for a, b, f0 in zip(fs[:-1], fs[1:], np.sqrt(fs[:-1] * fs[1:])):
        o += passa(passa(base, lo=a, ordem=4), hi=b, ordem=4) * np.exp(-0.5 * (np.log2(fc / f0) / 1.6) ** 2)[:, None]
    pano = 1 + 0.6 * np.sign(np.sin(2 * np.pi * (11 * t + 5 * t * t))) * np.abs(np.sin(2 * np.pi * (11 * t + 5 * t * t))) ** 0.5 * np.interp(u, [0, 0.2, 1], [0.2, 1, 1])
    return o * (np.interp(u, [0, 0.12, 0.85, 1], [0, 0.55, 1.0, 0.9]) ** 1.5 * pano)[:, None]
def chama_apaga():
    """A chama da lamparina apagando: um sopro curto e um chiado de fumaça."""
    n = int(0.5 * SR); t = np.arange(n) / SR
    sopro = passa(ruido(n), lo=350, hi=1800) * (np.interp(t, [0, 0.02, 0.12, 0.26], [0, 1, 0.5, 0]) ** 1.5)[:, None]
    chiado = passa(ruido(n), lo=4500, hi=9000) * (np.interp(t, [0, 0.08, 0.14, 0.5], [0, 0, 0.5, 0]) ** 2)[:, None] * 0.25
    return sopro + chiado
def f0(x):
    """Nota de um som sustentado (Hz), pelo pico do espectro entre 120 e 900 Hz."""
    m = x.mean(1); s = m[len(m) // 4:3 * len(m) // 4]; S = np.abs(np.fft.rfft(s * np.hanning(len(s)))); f = np.fft.rfftfreq(len(s), 1 / SR)
    b = (f > 120) & (f < 900); fp = f[b][np.argmax(S[b])]
    h = (f > fp * 0.47) & (f < fp * 0.53)
    return fp / 2 if fp > 240 and S[h].max() > 0.35 * S[b].max() else fp

# ------------------------------------------------------------------ voz
video = os.path.join(RAIZ, 'out', EP + '.mp4')
voz = ler(video)[:N]; voz = np.concatenate([voz, np.zeros((N - len(voz), 2))])
ev = nivel(passa(voz, lo=150, hi=5000), 0.02); ref = np.percentile(dB(ev[ev > ev.max() * 0.03]), 80)
fala = seguidor(np.clip((dB(ev) - (ref - 28)) / 16, 0, 1), 0.012, 0.22)      # 0 = silêncio, 1 = falando
lenta = seguidor(fala, 0.04, 0.4)                                             # solta em 0,4 s: a música respira nas pausas entre as frases, sem tremer entre as palavras
FALA, LENTA = subir(fala), subir(lenta)
falando = fala > 0.5

def abaixar(x, medio=2.5, grave=0.5, agudo=1.0, peito=2.0):
    """Abaixa a música sob a voz, mais nas faixas em que a voz mora: o peito (150 a 400 Hz) e o miolo (400 Hz a 5 kHz)."""
    lo_, hi_ = passa(x, hi=150), passa(x, lo=5000); pe = passa(x, hi=400) - lo_; me = x - lo_ - pe - hi_
    return lo_ * db2(-grave * LENTA)[:, None] + pe * db2(-peito * LENTA)[:, None] + me * db2(-medio * LENTA)[:, None] + hi_ * db2(-agudo * LENTA)[:, None]
def celular(x, quanto=1.0):
    """Alto-falante de celular não toca abaixo de ~250 Hz. Gera harmônicos do grave (bumbo, baixo) na faixa que ele toca,
    para o golpe continuar existindo no celular, e dá um pouco de brilho."""
    lo_ = passa(x, hi=170); pk = np.abs(lo_).max() * 0.3 + 1e-9
    h = passa(np.tanh(lo_ / pk) * pk, lo=230, hi=1500, ordem=2)
    return eq(x + quanto * h, [(20, 0), (250, 0), (450, -1.5), (700, 0), (1200, 0), (2500, 3), (9000, 3), (16000, 0)])
def cavalgar(x, forca=0.55, lim=(-3, 9), jan=1.6):
    """Segura o volume da peça mais parelho (o que um técnico faz com a mão no botão): sobe os trechos ralos."""
    L = dB(nivel(passa(x, lo=200), 0.4)); k = int(jan * CR); Ls = np.convolve(np.pad(L, k, mode='edge'), np.ones(k) / k, 'same')[k:-k]
    refL = np.percentile(Ls[Ls > Ls.max() - 30], 70)
    g = np.where(Ls > refL - 32, np.clip(forca * (refL - Ls), *lim), 0.0)
    g = np.convolve(np.pad(g, 400, mode='edge'), np.ones(400) / 400, 'same')[400:-400]
    return x * db2(subir(g, len(x)))[:, None]

# ------------------------------------------------------------------ música A: tensão até a queda
A_BUMBO, A_ENTRA, A_FIM = 3.68, 25.53, 40.08       # medidos na peça: 1º bumbo, entrada da orquestra, último tempo forte
kA = (E['solta'] - E['jorao']) / (A_FIM - A_ENTRA)   # ~1,068: a peça toca 6,8% mais lenta
ma = ler('musica_tensao', 1 / kA)
ma = celular(eq(ma, [(20, -3), (60, 0), (16000, 0)]), 1.2)
ia = int((A_ENTRA * kA - E['jorao']) * SR)           # amostra da peça que cai em t = 0 do vídeo
A = np.zeros((N, 2)); corpo = ma[ia:ia + N]; A[:len(corpo)] = corpo
k0, k1 = int(0.25 * SR), int(0.95 * SR); A[:k0] = 0; A[k0:k1] *= rampa(k1 - k0)[:, None]
ib = int((A_BUMBO * kA - 0.03) * SR); bumbo = ma[ib:ib + int(1.2 * SR)].copy(); bumbo[int(0.45 * SR):] *= rampa(len(bumbo) - int(0.45 * SR), False)[:, None]
A[:len(bumbo)] += fades(bumbo, 0.003, 0.01)          # o vídeo abre no bumbo da própria peça
nE = int((E['jorao'] - 0.04) * SR)                    # até aqui é o solo (ralo); daqui em diante, a orquestra
A[:nE] = cavalgar(A[:nE], forca=0.45, lim=(-2, 6), jan=1.2)
tq = E['solta']; t = np.arange(N) / SR
A *= db2(np.interp(t, [tq + 0.14, E['baque'], tq + 2.2], [0, -7, -50]))[:, None]; A[t > tq + 2.2] = 0   # a orquestra para no último golpe e fica soando; no baque, a cauda já caiu mais 7 dB
A *= db2(curva([(0, 0), (E['jorao'], 1), (9.5, 0), (12.0, 0), (12.6, 2.5), (16.2, 2.5), (E['grita'], 0.5), (E['ordem'], 0.5), (tq, 2), (DUR, 2)]))[:, None]      # só o crescendo final; sem sobe e desce

# ------------------------------------------------------------------ música B: a noite, a profecia, a última palavra
kB = 1 / 0.85; B_INI = 4.2
mb = ler('musica_final', 0.85)
mb = celular(eq(mb, [(20, -14), (60, -10), (120, -7), (250, -3), (400, 0), (1500, 0), (3000, -3), (6000, -5), (16000, -6)]), 0.8)        # tira o excesso de grave do bordão e amacia o agudo sintético das cordas
bx_ = passa(mb, lo=110, hi=620, ordem=2); pkb = np.abs(bx_).max() * 0.22 + 1e-9
mb = mb + 0.9 * passa(np.tanh(bx_ / pkb) * pkb, lo=640, hi=3200, ordem=2)             # o bordão e o sopro grave ganham harmônicos de 640 Hz para cima: no celular, sem isso a música da noite some
mb = mb + conv(mb, SALA)[:len(mb)] * 0.22
tB0 = E["noite"] + 0.05
corpo = cavalgar(mb[int(B_INI * kB * SR):], forca=0.75, lim=(-3, 9), jan=1.4)      # segura a peça parelha: entre uma frase e outra do sopro ela não some (no celular, sumia); corpo[:int(0.5 * SR)] *= rampa(int(0.5 * SR))[:, None]
B = np.zeros((N, 2)); c = corpo[:N - int(tB0 * SR)]; B[int(tB0 * SR):int(tB0 * SR) + len(c)] = c
noite_ = np.clip(1 - (np.arange(N) / SR - (E['elias'] - 0.6)) / 0.8, 0, 1)[:, None]          # 1 na noite, 0 da lembrança em diante
B = B * (1 - noite_) + eq(B, [(20, 0), (500, 0), (900, 4), (2600, 4), (5000, 0), (16000, 0)]) * noite_
# o último acorde, sustentado até o fim do cartão (grãos do trecho em que ele está parado)
def congela(seg, dur, grao=0.4, passo=0.04):
    n, g = int(dur * SR), int(grao * SR); o = np.zeros((n + g, 2)); w = np.hanning(g)[:, None]
    for i in range(0, n, int(passo * SR)):
        j = rng.integers(0, len(seg) - g); o[i:i + g] += seg[j:j + g] * w
    return o[:n] / np.sqrt((o[:n] ** 2).mean()) * np.sqrt((seg ** 2).mean())
bt = lambda tau: tB0 + (tau - B_INI) * kB                                               # tempo da peça B -> vídeo
acorde = mb[int(13.4 * kB * SR):int(14.7 * kB * SR)]
tc0 = bt(14.2); cg = congela(acorde, DUR - tc0 + 0.2)
cg *= np.interp(np.arange(len(cg)) / SR + tc0, [tc0, tc0 + 1.3, DUR - 2.4, DUR - 0.15], [0, 0.8, 0.8, 0])[:, None]
cgf = np.zeros((N, 2)); c = cg[:N - int(tc0 * SR)]; cgf[int(tc0 * SR):int(tc0 * SR) + len(c)] = c
B += cgf
B *= db2(curva([(0, 1), (E['caes'] + 0.2, 1), (E['elias'] - 0.3, 1), (E['final'], 1), (E['AUDIO_END'] - 0.2, 1), (E['AUDIO_END'] + 0.6, -0.5), (E['AUDIO_END'] + 2.2, 1), (DUR, 1)]))[:, None]   # compensa a volta da música quando a voz acaba, para não dar salto

# na noite, a música é um bordão com um sopro lento: sem ataque nenhum, no celular ela se confunde com o som do lugar.
# Três batidas do mesmo bumbo que abre o vídeo (tirado da própria peça, antes de o solo entrar) marcam o passo, como tambor fúnebre.
ib2 = int((A_BUMBO * kA - 0.03) * SR); bumbo2 = fades(ma[ib2:ib2 + int(1.6 * SR)], 0.003, 0.9)
FUNEBRE = np.zeros((N, 2))
for tf_, g_ in [(E['noite'] + 0.22, -3.0), (E['acharam'] + 0.08, -5.0), (E['caes'] - 0.1, -4.0)]:
    i_ = int(tf_ * SR); FUNEBRE[i_:i_ + len(bumbo2)] += bumbo2[:N - i_] * db2(g_)
# calibra cada peça para ficar ALVO LU abaixo da voz enquanto ela fala (medido depois de abaixar)
Lv = lufs(voz[np.repeat(falando, SR // CR)[:N]])[0]
def calibrar(x, t0, t1, alvo, **kw):
    y = abaixar(x, **kw); j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True; j &= np.repeat(falando, SR // CR)[:N]
    g = (Lv + alvo) - lufs(y[j])[0]
    return y * db2(g), g
mS = (np.arange(N) < nE)[:, None] * 1.0; k0_, k1_ = int(0.25 * SR), int(0.5 * SR); mS[nE - k0_:nE + k1_, 0] = rampa(k0_ + k1_, False)
A_solo, gS = calibrar(A * mS, 0.4, 6.3, -10.5); A_orq, gA = calibrar(A * (1 - mS), 8.0, 22.0, -10.5)
A2 = A_solo + A_orq
B2, gB = calibrar(B, 29.0, 37.8, -11.0)
# o último golpe da orquestra fica soando na sala (cauda longa), em vez de cortar seco
SALAO = sala(3.0, 3800, 0.02, 5)
i0, i1 = int((tq - 0.5) * SR), int((tq + 0.14) * SR); w = np.ones(i1 - i0); w[:int(0.4 * SR)] = rampa(int(0.4 * SR))
cauda = conv(A2[i0:i1] * w[:, None], SALAO)[i1 - i0:]                                   # só o que soa depois que a peça para
rms_ = lambda y: np.sqrt((y ** 2).mean())
cauda *= rms_(A2[int((tq - 0.2) * SR):i1]) / rms_(cauda[:int(0.2 * SR)]) * db2(-6)      # a cauda da sala nasce 6 dB abaixo do golpe
cauda = fades(cauda[:N - i1], 0.06, 0.3); A2[i1:i1 + len(cauda)] += cauda
fecha = np.clip((t - E['AUDIO_END'] - 0.4) / 2.6, 0, 1)[:, None]                 # no cartão final, a música vai escurecendo
B2 = B2 * (1 - fecha) + passa(B2, hi=1500) * fecha * db2(1.5)
BUS['musica'] = A2 + B2 + abaixar(FUNEBRE, medio=1.5, peito=1.0) * db2(gS)        # no mesmo nível do bumbo da abertura

# ------------------------------------------------------------------ efeitos, cena a cena (t = vídeo)
def golpe(t, pk=-8, cauda=1.2, estalo=-7):
    """Golpe de cinema: o grave (com harmônicos), um corpo médio e o estalo, que é o que se ouve no celular."""
    som('slam', t, pk=pk, graves=True, dur=cauda, sai=cauda * 0.8)
    som('baque', t, pk=pk - 3, taxa=1.25, sai=0.25, rev=0.5)
    n_ = int(0.5 * SR); e_ = np.interp(np.arange(n_) / SR, [0, 0.004, 0.05, 0.5], [0, 1, 0.25, 0]) ** 2
    som(None, t, pk=pk + estalo, x=passa(ruido(n_), lo=1200, hi=5500) * e_[:, None], rev=0.5)
# 1. o salão dela; a buzina da sentinela; a corrida de Jeú
golpe(0.0, -16, 1.0)
som('whoosh2', 0.38, pk=-24, taxa=0.5, no='pico', p=0.5)                         # o abano de palma
tr = ler('trompa_a'); alvo = min([206.0 / kA * 1.068, 275.0 / kA * 1.068, 412.0 / kA * 1.068], key=lambda a: abs(np.log(a / f0(aparar(tr)))))
som('trompa_a', v(1.12), pk=-13, taxa=alvo / f0(aparar(tr)), p=-0.45, dur=1.5, sai=0.5, lo=220, hi=2600, rev=0.9)
som('whoosh2', E['pan'] + 0.1, pk=-12, no='pico')
gal = aparar(ler('biga'))
amb('biga', E['pan'] + 0.08, E['espelho'], rms=-27, ent=0.15, sai=0.03, bus='sfx', x=gal, hi=4500)
som('chicote_a', v(2.27), pk=-13, p=-0.2, rev=0.2, sala_=PATIO); som('chicote_a', v(3.66), pk=-14, taxa=1.06, p=-0.2, rev=0.2, sala_=PATIO)
# 2. o espelho (no quarto, só a chama da lamparina)
amb('tocha', E['espelho'], E['jorao'] - 0.1, rms=-38, hi=3000, ent=0.2, sai=0.3, p=0.4)
som('pincel', v(4.25), pk=-18, p=0.15, hi=4500, rev=0.4); som('pincel', v(4.71), pk=-18, taxa=1.08, p=-0.15, hi=4500, rev=0.4)
som('pano', E['cabelo'] + 0.02, pk=-18, rev=0.25); som('pano', E['cabelo'] + 0.3, pk=-21, taxa=0.92, rev=0.25)
som('pano', E['coroa'] - 0.02, pk=-21, taxa=1.2, rev=0.3)                       # a coroa assenta no cabelo (sem sininho: soava a desenho)
som('passos_b', E['sai'] + 0.02, pk=-15, dur=0.6, rev=0.5, p=0.2)
som('sugada', E['jorao'] + 0.01, pk=-15, no='pico', sai=0.02, hi=6000)                  # a luz toma a tela
# 3. o rei caído no campo
som('riser', E['jorao'] - 0.02, pk=-17, no='pico', sai=0.02); som('tambor', E['jorao'] - 0.04, pk=-11, graves=True, sai=0.8); golpe(E['jorao'], -14)
vento = aparar(ler('vento_a'))
amb('vento_a', E['jorao'], E['portao'] + 0.3, rms=-27, x=vento, ent=0.25, sai=0.6)
som('corvos', E['jorao'] + 0.75, pk=-20, hi=3200, rev=0.7, p=0.5); som('corvos', E['jorao'] + 2.1, pk=-23, taxa=0.93, hi=2800, rev=0.8, p=-0.4, dur=0.55)
amb('biga', E['jorao'] + 0.5, E['portao'], rms=-39, x=gal, hi=900, bus='sfx', ent=0.8, sai=0.05, p=0.3, env=[(E['jorao'], -3), (E['portao'], 2)])
# 4. pelo portão, até debaixo da janela
amb('biga', E['portao'], E['freia'] + 0.08, rms=-21, x=gal, hi=6000, bus='sfx', ent=0.12, sai=0.16, p=-0.25, env=[(E['portao'], -4), (E['freia'] - 0.3, 1), (E['freia'], 0)])
som('relincho', E['freia'] - 0.06, pk=-9, p=-0.2, rev=0.3, sala_=PATIO)
som('passos_terra', E['parou'] + 0.02, pk=-14, dur=0.75, sai=0.1, taxa=0.8, p=-0.2, rev=0.3, sala_=PATIO)   # os cascos batendo no chão ao parar
som('whoosh2', E['sobe'] + 0.42, pk=-17, taxa=0.6, no='pico')                 # a câmera sobe até a janela
amb('vento_a', E['portao'] + 0.2, E['noite'] + 1.2, rms=-35, x=vento, ent=0.5, sai=1.0, env=[(0, 0), (tq, 0), (tq + 0.5, 4), (E['noite'], 4), (E['noite'] + 1.2, 0)])      # o ar do pátio; fica sozinho no silêncio depois da queda
# 6. Jeú: nem responde, olha para cima, enche o peito e grita
som('bufo_a', E['jeu'] + 0.55, pk=-17, p=-0.3, rev=0.2, sala_=PATIO)
som('riser', E['grita'] - 0.01, pk=-19, no='pico', ini=1.5, sai=0.02)
som('tambor', E['grita'], pk=-8, graves=True); golpe(E['grita'], -12); som('whoosh2', E['grita'] + 0.04, pk=-11, taxa=1.15, no='pico', p=0.3)
# 7. os funcionários aparecem
for i, (k, tx, px) in enumerate([('pop1', 0.9, -0.5), ('pop2', 1.0, 0.5), ('pop3', 1.12, 0.0)]):
    som('pano', E[k] + 0.05, pk=-15, taxa=tx, p=px, rev=0.25, sala_=PATIO, lo=300); som('whoosh2', E[k] + 0.08, pk=-21, taxa=1.5 + 0.1 * i, no='pico', p=px)
# 8. a ordem: o braço sobe, o braço desce
som('whoosh2', E['ordem'] + 0.06, pk=-16, taxa=1.25, no='pico')
som('whoosh2', E['baixo'] + 0.07, pk=-12, taxa=0.85, no='pico'); som('tambor', E['baixo'] + 0.11, pk=-9, taxa=1.1, graves=True, sai=0.5)
# 9. pegam, erguem e soltam
som('agarra', E['pega'], pk=-9, rev=0.2, sala_=PATIO); som('pano', E['pega'] + 0.1, pk=-14, taxa=0.85, rev=0.2, sala_=PATIO)
golpe(tq + 0.01, -10, 1.1, estalo=-12)
tb = E['baque']; qd = queda(tb - tq - 0.03); som(None, tq + 0.03, pk=-15, x=qd, ent=0.05, sai=0.015)
som('whoosh2', E['corte'] + 0.02, pk=-16, taxa=0.7, no='pico')                 # o corte para o pátio
som('pano', tq + 0.14, pk=-18, taxa=0.7, sai=0.1); som('pano', tq + 0.36, pk=-16, taxa=0.6, sai=0.1); som('pano', tq + 0.58, pk=-15, taxa=0.52, sai=0.08)   # o vestido batendo no ar
# 10. o baque, a coroa no carro
som('baque', tb, pk=-1.5, rev=0.4, sala_=PATIO); som('baque', tb + 0.004, pk=-5, taxa=0.62, rev=0.3, sala_=PATIO, sai=0.3); som('baque', tb, pk=-6, taxa=1.45, rev=0.4, sala_=PATIO, sai=0.2)   # o corpo médio é o que o celular toca
som('abertura', tb, pk=-8, dur=1.6, sai=1.2); som('tambor', tb, pk=-11, taxa=0.8, sai=0.8)
nk = int(0.3 * SR); tk = np.arange(nk) / SR; fk = 200 + 150 * np.exp(-tk / 0.04)
toque = (np.sin(2 * np.pi * np.cumsum(fk) / SR) * np.exp(-tk / 0.075))[:, None] * np.ones((1, 2))
som(None, tb, pk=-5, x=toque, ent=0.002, sai=0.05, rev=0.25, sala_=PATIO)        # o 'toc' do baque na faixa que o celular toca (350 -> 200 Hz)
nt = int(0.9 * SR); terra = passa(ruido(nt), lo=500, hi=4500) * (np.interp(np.arange(nt) / SR, [0, 0.015, 0.2, 0.9], [0, 1, 0.3, 0]) ** 2 * (0.6 + 0.4 * rng.random(nt)))[:, None]
som(None, tb + 0.03, pk=-14, x=terra, rev=0.5, sala_=PATIO)                    # terra e pedrinhas espalhando
som('bufo_a', tb + 0.16, pk=-15, taxa=1.08, p=-0.4)
som('tinido_a', E['tinido'], pk=-8, taxa=0.62, p=0.35, rev=0.5, sala_=PATIO, hi=7000); som('baque', E['tinido'], pk=-13, taxa=2.2, dur=0.2, sai=0.12, p=0.35, rev=0.4, sala_=PATIO)   # mais grave: ouro pesado batendo na madeira
# 11. à noite: a tocha, o pátio, os cães
amb('grilos', E['noite'] - 0.2, E['elias'], rms=-38, ent=0.4, sai=0.25, env=[(E['noite'] - 0.2, 7), (E['noite'] + 0.9, 7), (E['noite'] + 2.2, 0), (E['elias'], 0)])   # mais alto só enquanto a música não voltou; depois abre espaço para ela
amb('tocha', E['noite'] + 0.1, E['elias'], rms=-32, ent=0.6, sai=0.25, p=0.3, env=[(E['noite'], -6), (E['noite'] + 1.4, 0), (E['panCaes'], 0), (E['panCaes'] + 0.8, -9), (E['elias'], -9)])
som('passos_terra', E['noite'] + 0.06, pk=-15, dur=1.35, sai=0.12, p=0.5, rev=0.25, sala_=PATIO)
som('whoosh2', E['panCaes'] + 0.45, pk=-18, taxa=0.55, no='pico')
som('rosnado', E['caes'] - 0.05, pk=-18, dur=1.3, sai=0.4, p=-0.25, rev=0.45, sala_=PATIO, hi=3500)
som('lambida', E['caes'] + 0.25, pk=-19, dur=1.2, sai=0.2, p=-0.2, rev=0.45, sala_=PATIO)
# 12. anos antes: Elias e Acabe (a lembrança, com cara de filme antigo)
som('whoosh2', E['elias'] + 0.05, pk=-17, taxa=0.7, no='pico', hi=4500)
amb('projetor', E['elias'] - 0.1, E['final'], rms=-39, ent=0.6, sai=0.2, hi=4200)
som('trovao', v(37.55) + 0.2, pk=-10, graves=True, sai=1.2)
# 13. o quarto vazio: a coroa, o pote, a lamparina que apaga, o rolo
som('whoosh2', E['final'], pk=-16, taxa=0.7, no='pico')
amb('grilos', E['final'], E['AUDIO_END'] + 0.4, rms=-40, ent=0.4, sai=0.6, hi=6000)
amb('tocha', E['final'], E['apaga'] + 0.1, rms=-36, ent=0.4, sai=0.12, hi=3500, p=0.45)
som('potinho_a', E['tMaq'], pk=-19, p=0.15, dur=0.25, sai=0.1)
som(None, E['apaga'] + 0.05, pk=-13, x=chama_apaga(), p=0.45)
som('pergaminho', E['rolo'] + 0.02, pk=-12, sai=0.3, rev=0.3)
# 14. o cartão final: só a música

# ------------------------------------------------------------------ mixagem
ambiente = BUS['amb'] * db2(-3.0 * FALA)[:, None]
fundo = BUS['musica'] + ambiente + BUS['sfx']
TETO = -1.2
def caber(voz_, fundo_, solta=0.12):
    """Quando voz + fundo passaria do teto, quem abaixa é o fundo; a voz não é apertada."""
    h = SR // CR; n = N // h
    pk_ = lambda y: np.abs(y[:n * h]).reshape(n, h, 2).max((1, 2))
    pv, pf, pm = pk_(voz_), pk_(fundo_), pk_(voz_ + fundo_)
    g_ = np.where(pm > db2(TETO), np.clip((db2(TETO) - pv) / np.maximum(pf, 1e-9), 0.2, 1), 1.0)     # só onde a soma passa do teto de verdade
    g_ = np.minimum.reduce([np.roll(g_, s_) for s_ in range(-5, 2)])
    o = np.empty_like(g_); y = 1.0; ks = np.exp(-1 / (solta * CR))
    for i, a in enumerate(g_):
        y = a if a < y else ks * y + (1 - ks) * a; o[i] = y
    return fundo_ * subir(o, len(fundo_))[:, None], o
def limitar(x, teto=-1.2, solta=0.08):
    h = SR // CR; n = len(x) // h; pk = np.abs(x[:n * h]).reshape(n, h, 2).max((1, 2)); g = np.minimum(1, db2(teto) / np.maximum(pk, 1e-9))
    g = np.minimum.reduce([np.roll(g, s) for s in range(-4, 2)])        # olha 4 ms à frente
    o = np.empty_like(g); y = 1.0; ks = np.exp(-1 / (solta * CR))
    for i, a in enumerate(g):
        y = a if a < y else ks * y + (1 - ks) * a; o[i] = y
    return np.clip(x * subir(o, len(x))[:, None], -db2(teto), db2(teto))
g = min(-14.0 - lufs(voz + fundo)[0], TETO - 0.1 - dB(np.abs(voz).max()))     # -14 LUFS, mas sem empurrar os picos da voz contra o teto
fundo_f, red = caber(voz * db2(g), fundo * db2(g))
mix = limitar(voz * db2(g) + fundo_f, TETO)

# ------------------------------------------------------------------ o que saiu (para conferir sem ouvir)
jf = np.repeat(falando, SR // CR)[:N]
def janela(x, t0, t1, so_fala=True):
    j = np.zeros(N, bool); j[int(t0 * SR):int(t1 * SR)] = True
    return x[j & jf] if so_fala else x[j]
def banda(x): return dB(np.sqrt((passa(x, lo=300, hi=4000) ** 2).mean()))
print(f"música A solo {gS:+.1f} dB, orquestra {gA:+.1f} dB (peça {kA:.4f}x mais lenta), música B {gB:+.1f} dB, ganho final {g:+.1f} dB")
print(f"voz {Lv:.1f} LUFS (pico {dB(np.abs(voz).max()):.1f}) | mix {lufs(mix)[0]:.1f} LUFS, pico {lufs(mix)[1]:.1f} dBFS | o fundo cedeu à voz em {100 * (red < 0.9).mean():.1f}% do tempo (máx. {dB(red.min()):.1f} dB)")
for nome, t0, t1 in [('A solo', 0.3, 6.5), ('A orquestra', 8.0, 22.0), ('B noite', 24.5, 29.8), ('B final', 30.0, 37.9)]:
    m_, v_ = janela(BUS['musica'], t0, t1), janela(voz, t0, t1)
    print(f"  {nome:12s} música {lufs(m_)[0] - lufs(v_)[0]:+6.1f} LU em relação à voz | faixa 300-4000 Hz {banda(m_) - banda(v_):+6.1f} dB")
print("  música, faixa 300-4000 Hz, a cada 1 s (dB): " + ' '.join(f"{dB(np.sqrt((x ** 2).mean())):.0f}" for x in np.array_split(passa(BUS['musica'], lo=300, hi=4000)[:N // SR * SR], N // SR)))
tt = np.arange(tq - 0.3, tq + 1.9, 0.1)
print("  fundo em volta da queda, a cada 0,1 s desde 0,3 s antes (dB): " + ' '.join(f"{dB(np.sqrt((fundo_f[int(a * SR):int((a + 0.1) * SR)] ** 2).mean())):.0f}" for a in tt))
cel = lambda y: passa(y, lo=300, hi=5000, ordem=4)
print("  no celular (300-5000 Hz), música em relação à voz, a cada 1 s (dB): " + ' '.join(f"{dB(np.sqrt((a_ ** 2).mean())) - dB(np.sqrt((cel(voz)[jf] ** 2).mean())):.0f}" for a_ in np.array_split(cel(BUS['musica'])[:N // SR * SR], N // SR)))
print("  só a música em volta da queda (dB): " + ' '.join(f"{dB(np.sqrt((BUS['musica'][int(a * SR):int((a + 0.1) * SR)] ** 2).mean()) * db2(g)):.0f}" for a in tt))
print("  efeitos, a cada 1 s (dB):                   " + ' '.join(f"{dB(np.sqrt((x ** 2).mean())):.0f}" for x in np.array_split((BUS['sfx'] + ambiente)[:N // SR * SR], N // SR)))

wav = os.path.join(RAIZ, 'out', EP + '-som.wav'); gravar(mix, wav)
if '--so-fundo' in sys.argv: gravar(fundo_f, os.path.join(RAIZ, 'out', EP + '-fundo.wav'))
saida = os.path.join(RAIZ, 'out', EP + '-som.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', saida], check=True)
print('->', os.path.relpath(saida, RAIZ))
