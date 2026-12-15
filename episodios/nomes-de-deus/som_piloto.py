#!/usr/bin/env python3
# Piloto de trilha e efeitos do bloco 11 (Hagar), 2026-12-15: o que muda em relação ao som.py do longo.
#   - Música composta para a cena (musica.py: sons/hagar.mp3 e sons/hagar_nome.mp3), no lugar da montagem de peças de
#     outros episódios.
#   - Volume com movimento: a música fica baixa sob a voz, sobe nas pausas, quase some em "ela não tem nome", para um
#     instante antes de "Tu és o Deus que me vê" e abre inteira no nome.
#   - Efeitos da cena (areia, vento do deserto, fonte, véu, luz, sino do nome), cada um com variação de altura e de
#     lado, no lugar dos genéricos repetidos (whoosh2, tinido_a, sino_grave, brisa com passarinho).
#   python3 episodios/nomes-de-deus/som_piloto.py     (out/nomes-de-deus-425.35.mp4 -> out/nomes-de-deus-piloto.mp4)
import os, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
SR = 48000
W0, W1 = 425.35, 527.30
VIDEO = os.path.join(RAIZ, 'out', 'nomes-de-deus-425.35.mp4')
SAIDA = os.path.join(RAIZ, 'out', 'nomes-de-deus-piloto.mp4')
# O respiro: 1,6 s só de música depois de "Tu és o Deus que me vê" (o cartão do 7º nome fica parado na tela). No piloto
# o quadro é congelado no ffmpeg; no vídeo inteiro, a pausa entra na narração e a cena continua animada.
T_P, PAUSA = 504.0, 1.6
tl = lambda t: t + (PAUSA if t >= T_P else 0.0)      # tempo da narração original -> tempo do piloto
N = int((W1 - W0 + PAUSA) * SR)
rng = np.random.default_rng(11)
db2 = lambda d: 10 ** (np.asarray(d, float) / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))


def ler(p, taxa=1.0, af=None):
    if not os.path.isabs(p):
        p = next(c for c in (os.path.join(AQUI, 'sons', p + '.mp3'), os.path.join(RAIZ, 'assets', 'sons', p + '.mp3')) if os.path.exists(c))
    f = []
    if taxa != 1.0:
        sr0 = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', p]).decode().split()[0])
        f.append(f'asetrate={sr0 * taxa:.3f}')
    f.append(f'aresample={SR}')
    if af: f.append(af)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-af', ','.join(f), '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


def suave(x, seg):
    n = max(1, int(seg * SR)); k = np.ones(n) / n
    return np.convolve(x, k, 'same')


def rms(x): return float(np.sqrt((x ** 2).mean()) + 1e-12)


def aparar(x, lim=-45):
    e = suave(np.abs(x).max(1), 0.01); i = np.nonzero(e > e.max() * db2(lim))[0]
    return x[i[0]:i[-1] + 1] if len(i) else x


def fades(x, ent=0.01, sai=0.08):
    x = x.copy(); a, b = min(len(x), int(ent * SR)), min(len(x), int(sai * SR))
    if a: x[:a] *= np.linspace(0, 1, a)[:, None] ** 2
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None] ** 2
    return x


def pan(x, p):
    g = np.array([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)]) * np.sqrt(2)
    return x * g[None, :]


def laco(x, dur, xf=0.5):
    n = int(dur * SR); k = int(xf * SR); o = np.zeros((n, 2)); i = 0
    while i < n:
        c = fades(x, xf, xf)[:n - i]; o[i:i + len(c)] += c; i += len(x) - k
    return o


def eco(x, tam=1.6, mix=0.25, seed=3):
    """Sala simples: ruído que decai, filtrado. Dá ar ao efeito sem empastelar."""
    r = np.random.default_rng(seed); n = int(tam * SR); t = np.arange(n) / SR
    h = r.standard_normal((n, 2)) * np.exp(-t / (tam / 6.9))[:, None]; h[:int(0.012 * SR)] = 0
    H = np.fft.rfft(h, axis=0); f = np.fft.rfftfreq(n, 1 / SR); H *= (1 / (1 + (f / 5000) ** 2))[:, None] * (f > 200)[:, None]
    h = np.fft.irfft(H, n, axis=0); h /= np.sqrt((h ** 2).sum(0)).max()
    m = len(x) + n; X = np.fft.rfft(x, m, axis=0) * np.fft.rfft(h, m, axis=0)
    w = np.fft.irfft(X, m, axis=0); y = np.zeros((m, 2)); y[:len(x)] = x
    return y + w * mix * (np.abs(x).max() / (np.abs(w).max() + 1e-9))


BUS = {'amb': np.zeros((N, 2)), 'sfx': np.zeros((N, 2))}


def por(bus, x, t):
    i = int((tl(t) - W0) * SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, N - i)]; BUS[bus][i:i + len(x)] += x


def som(nome, t, pk=-20, taxa=1.0, p=0.0, ini=0.0, dur=None, ent=0.005, sai=0.15, rev=0.0, af=None):
    """Um efeito: pico em dBFS (antes do ganho final), taxa (altura), lado, e sala."""
    x = aparar(ler(nome, taxa, af)); x = x[int(ini * SR):]
    if dur: x = x[:int(dur * SR)]
    x = fades(x, ent, sai)
    if rev: x = eco(x, mix=rev)
    por('sfx', pan(x / (np.abs(x).max() + 1e-9) * db2(pk), p), t)


def amb(nome, t0, t1, nivel=-38, taxa=1.0, p=0.0, ent=0.8, sai=1.0, af=None):
    """Ambiente em laço: nível em dB RMS."""
    x = laco(aparar(ler(nome, taxa, af)), t1 - t0); x = fades(x, ent, sai)
    por('amb', pan(x / rms(x) * db2(nivel), p), t0)


# ------------------------------------------------------------------ voz e fala
voz = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', VIDEO, '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']), np.float32).reshape(-1, 2).astype(np.float64)
ip = int((T_P - W0) * SR); voz[ip - 480:ip] *= np.linspace(1, 0, 480)[:, None]
voz = np.concatenate([voz[:ip], np.zeros((int(PAUSA * SR), 2)), voz[ip:]])
voz = np.pad(voz, ((0, max(0, N - len(voz))), (0, 0)))[:N]
env = suave(np.abs(voz).max(1), 0.03)
fala = (env > env.max() * db2(-34)).astype(float)
# FALA: 1 enquanto a voz fala; fecha depressa (60 ms antes da palavra) e abre devagar depois dela
fala = np.maximum.reduce([np.roll(fala, -int(k * SR)) for k in (0, 0.03, 0.06)])
FALA = np.empty(N); y = 0.0; ka, ks = np.exp(-1 / (0.05 * SR)), np.exp(-1 / (0.22 * SR))
for i in range(0, N, 48):
    a = fala[i]; y = (ka if a > y else ks) * y + (1 - (ka if a > y else ks)) * a; FALA[i:i + 48] = y
Lv = dB(rms(voz[fala > 0.5]))
print(f'voz na fala: {Lv:.1f} dB RMS; fala em {100 * (fala > 0.5).mean():.0f}% do trecho')

# ------------------------------------------------------------------ música
# Tempos da narração (data.js) que mandam na música
T_FALADO, T_TU, T_VE99 = 501.62, 502.16, 503.75        # fim de "falado:", "Tu", fim de "vê."
T_SEM, T_FONTE = 463.99, 473.75                       # "um detalhe que quase ninguém percebe" · a fonte
MUS = np.zeros((N, 2))
m1 = ler('hagar'); m2 = ler('hagar_nome')
# 1) do começo até a frase suspensa: a peça para de uma vez em "falado:" (o fôlego antes do nome)
a = m1[:int((T_FALADO - W0) * SR)]; a = fades(a, 0.02, 0.10); MUS[:len(a)] += a
# 2) o clímax: a peça do nome, a partir do ponto em que ela abre (1,55 s), cai em "Tu"
OFF2 = 1.50
b = m2[int(OFF2 * SR):]; i2 = int((T_TU - 0.06 - W0) * SR); b = fades(b[:N - i2], 0.04, 0.3); MUS[i2:i2 + len(b)] += b
# a peça tem a dinâmica dela (começa baixa, cresce); aqui ela fica num nível só, e quem manda no volume é a CURVA
e_ = np.sqrt(suave((MUS ** 2).sum(1), 2.5)) + 1e-6; alvo = np.median(e_[e_ > e_.max() * 0.05])
MUS *= np.clip(alvo / e_, db2(-10), db2(10))[:, None]
i_s = int((T_FALADO + 0.03 - W0) * SR); MUS[i_s:i2] = 0          # o silêncio antes do nome é silêncio mesmo
MUS /= rms(MUS[np.abs(MUS).max(1) > 1e-4])
# espaço para a voz: menos 3 dB onde ela mora (1 a 4 kHz), sem grave abaixo de 60 Hz
F = np.fft.rfft(MUS, axis=0); f = np.fft.rfftfreq(N, 1 / SR)
F *= (db2(np.interp(np.log10(np.maximum(f, 1)), np.log10([20, 55, 90, 800, 1600, 3500, 6000, 20000]), [-30, -6, 0, 0, -3, -3, 0, 0])))[:, None]
MUS = np.fft.irfft(F, N, axis=0)

# o volume da música, em dB em relação à voz: (tempo, sob a fala, na pausa)
CURVA = [
    (W0, -17, -13),            # "Lembra do filho..." a pergunta
    (431.0, -19, -14),         # a casa de Abrão
    (446.6, -17, -12),         # engravidou, maltratou, fugiu
    (452.0, -16, -10),         # "Grávida. Sozinha. Pelo deserto." (frases curtas: a música respira entre elas)
    (455.0, -18, -13),         # o caminho de Sur
    (T_SEM - 0.3, -18, -13),
    (T_SEM + 0.8, -27, -24),   # "um detalhe que quase ninguém percebe": quase silêncio
    (T_FONTE - 0.6, -27, -24),
    (T_FONTE + 1.2, -18, -12),  # a fonte: a música volta
    (484.4, -17, -11),         # "Hagar": o tema nasce
    (489.4, -17, -11),         # "o Senhor a ouviu"
    (495.9, -17, -11),         # "com todas as letras"
    (498.4, -15, -10),         # a frase suspensa cresce, sem cobrir a frase
    (T_FALADO, -13, -9),
    (T_TU - 0.05, -11, -5),    # "Tu és o Deus que me vê": o pico
    (T_VE99, -11, -1),         # ... e o respiro: só a música, no volume da voz
    (T_P + 0.01, -11, -1),
    (504.25, -16, -11),         # "Não foi um rei. Nem um profeta."
    (513.1, -17, -12),         # "Visto. Escutado."
    (521.9, -16, -10),         # "O filho, porque o Senhor ouviu. E Deus, o Deus que me vê."
    (W1, -16, -10),
]
tt = W0 + np.arange(N) / SR
CT = [tl(c[0]) for c in CURVA]
gf = np.interp(tt, CT, [c[1] for c in CURVA]); gp = np.interp(tt, CT, [c[2] for c in CURVA])
G = Lv + gp + (gf - gp) * FALA
MUS = MUS * db2(G)[:, None]
# o respiro tem de soar cheio: se a peça afina ali, sobe até 2 dB abaixo da voz (no máximo +9 dB), com rampas suaves
r0, r1 = int((T_VE99 + 0.15 - W0) * SR), int((T_P + PAUSA - 0.1 - W0) * SR)
sobe = float(np.clip(Lv - 2 - dB(rms(MUS[r0:r1])), 0, 9))
bump = np.interp(np.arange(N), [r0 - int(0.25 * SR), r0 + int(0.1 * SR), r1 - int(0.15 * SR), r1 + int(0.2 * SR)], [0, sobe, sobe, 0])
MUS = MUS * db2(bump)[:, None]
print(f'respiro: música subiu {sobe:.1f} dB; ficou {dB(rms(MUS[r0:r1])) - Lv:+.1f} dB em relação à voz')

# ------------------------------------------------------------------ ambientes (o lugar de cada cena)
MEM = 'highpass=f=300,lowpass=f=2600'                     # som de lembrança (as cenas em sépia)
amb('vento_deserto', W0, 446.9, nivel=-45, taxa=0.92, ent=0.3)                 # o acampamento de Abrão: ar parado
amb('vento_deserto', 446.6, T_SEM + 0.5, nivel=-36, taxa=1.0, p=-0.15, ent=2.5, sai=1.5)   # ela sozinha no deserto
amb('multidao', 459.0, T_SEM, nivel=-40, ent=0.8, sai=0.6, af=MEM)             # a lembrança de Mara: o povo, longe
amb('projetor', 459.0, T_SEM, nivel=-44, ent=0.3, sai=0.4)
amb('vento_deserto', T_SEM, T_FONTE + 1, nivel=-46, taxa=0.85, ent=1.0, sai=1.5)  # o detalhe: quase nada
amb('fonte', T_FONTE - 0.2, 501.4, nivel=-37, p=0.25, ent=1.5, sai=1.2)        # a fonte, do lado em que ela está na tela
amb('vento_deserto', T_FONTE, 501.4, nivel=-44, taxa=1.08, p=-0.2, ent=1.5, sai=1.0)
amb('fonte', 504.0, W1, nivel=-41, taxa=0.94, p=0.25, ent=1.5, sai=0.3)        # de volta à fonte, mais baixo: a música conta o resto
amb('fogo', 513.1, 515.7, nivel=-40, ent=0.4, sai=0.6, af=MEM)                 # a lembrança da sarça

# ------------------------------------------------------------------ efeitos (o que a imagem mostra)
som('ar_sobe', 428.67, pk=-27, taxa=0.9, dur=1.3, sai=0.4)                               # "Antes dele": a cena volta no tempo
som('pano_veu', 441.2, pk=-26, p=0.2)                                          # Hagar aparece
som('areia_passos', 442.3, pk=-25, taxa=1.1, dur=1.7, p=-0.2, sai=0.3)         # Sarai a leva até Abrão
som('coracao', 447.4, pk=-22, taxa=0.92, sai=0.3)                              # "engravidou"
som('baque', 449.05, pk=-19, taxa=0.72, rev=0.2, af='lowpass=f=900')           # "maltratou": um golpe surdo, sem violência
som('pano_veu', 450.95, pk=-23, taxa=1.15, p=-0.1)                             # ela vira e foge
som('areia_corrida', 451.0, pk=-18, p=0.35, sai=0.5)                           # a fuga
som('areia_passos', 452.3, pk=-23, taxa=0.95, p=0.1, sai=0.5)                  # sozinha: passos cansados
som('areia_passos', 455.3, pk=-25, taxa=0.88, ini=0.4, p=-0.15, sai=0.6)       # o caminho de Sur: outro ritmo, outro lado
som('ar_sobe', 457.6, pk=-28, taxa=1.1, ini=0.8, sai=0.06)                               # a lembrança entra
som('clamor', 462.68, pk=-26, af=MEM, sai=0.3)                                 # "Que beberemos?"
som('luz_surge', 476.3, pk=-17, rev=0.35, sai=0.6)                             # aparece o Anjo do Senhor
som('luz_surge', 484.6, pk=-23, taxa=1.26, ini=0.5, rev=0.4, p=-0.2, sai=0.8)  # "Hagar": a luz responde, mais aguda
som('pano_veu', 485.4, pk=-27, taxa=0.9, p=0.2)                                # ela levanta o rosto
som('ar_sobe', 498.55, pk=-24, taxa=0.8, sai=0.05)                               # o fôlego antes do nome
som('sino_nome', T_TU - 0.04, pk=-15, rev=0.3, sai=2.5)                               # "Tu és o Deus que me vê": o sino do nome
som('luz_surge', T_TU + 0.05, pk=-23, taxa=0.8, rev=0.4, sai=1.0)
som('pano_veu', 515.7, pk=-28, taxa=1.3, p=-0.3)                               # "Visto."
som('pano_veu', 516.4, pk=-28, taxa=1.05, p=0.3)                               # "Escutado."
som('sino_nome', 526.3, pk=-17, taxa=1.0, ini=0.0, rev=0.35, sai=1.0)          # o nome de novo, baixo, para fechar

# efeitos e ambiente também cedem à voz, menos que a música
sfx = BUS['sfx'] * db2(-3.0 * FALA)[:, None]
ambi = BUS['amb'] * db2(-4.0 * FALA)[:, None]
# níveis absolutos dos efeitos foram pensados para a voz em -20 dB RMS: acompanha a voz de verdade
k = db2(Lv + 20)
mix = voz + MUS + (sfx + ambi) * k
mix[-int(0.35 * SR):] *= np.linspace(1, 0, int(0.35 * SR))[:, None]

# ------------------------------------------------------------------ o que saiu (para conferir sem ouvir)
def trecho(a, b): return slice(int((tl(a) - W0) * SR), int((tl(b) - W0) * SR))
for nome, a, b in (('pergunta', W0, 431.0), ('casa', 431.0, 446.6), ('fuga', 446.6, T_SEM), ('sem nome', T_SEM + 1, T_FONTE - 0.6), ('fonte', T_FONTE + 1.2, 489.4),
                   ('ouviu', 489.4, 498.4), ('suspenso', 498.4, T_FALADO), ('silêncio', T_FALADO + 0.05, T_TU - 0.08), ('o nome', T_TU, T_VE99), ('respiro', T_VE99 + 0.1, T_P - 0.01 + 1e-9), ('depois', 505.0, 513.1), ('visto', 513.1, W1 - 0.4)):
    s = trecho(a, b); f_ = fala[s] > 0.5
    mf = dB(rms(MUS[s][f_])) - Lv if f_.sum() > SR * 0.3 else float('nan'); mp = dB(rms(MUS[s][~f_])) - Lv if (~f_).sum() > SR * 0.15 else float('nan')
    print(f'  {nome:9s} {a - W0:5.1f}-{b - W0:5.1f} s: música na fala {mf:+6.1f} dB · nas pausas {mp:+6.1f} dB · efeitos e ambiente {dB(rms((sfx + ambi)[s] * k)) - Lv:+6.1f} dB')

wav = SAIDA[:-4] + '.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', wav], input=mix.astype(np.float32).tobytes(), check=True)
# -14 LUFS com teto de -1,2 dBTP (duas passadas do loudnorm, linear)
import json, re
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', m).group(0))
print(f"mix antes do ganho final: {j['input_i']} LUFS, pico {j['input_tp']} dBTP")
ganho = min(-14.0 - float(j['input_i']), -1.2 - float(j['input_tp']) + 4.0)
af = f"volume={ganho:.2f}dB,alimiter=limit={10 ** (-1.2 / 20):.4f}:attack=3:release=80:level=false"
ta = T_P - W0; nq = int(round(PAUSA * 30))
fc = (f"[0:v]trim=end={ta:.3f},setpts=PTS-STARTPTS[a];[0:v]trim=start={ta:.3f}:end={ta + 0.034:.3f},setpts=PTS-STARTPTS,loop=loop={nq - 1}:size=1:start=0,setpts=N/30/TB[b];"
      f"[0:v]trim=start={ta:.3f},setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0,scale=1280:720[v];[1:a]{af}[s]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-i', wav, '-filter_complex', fc, '-map', '[v]', '-map', '[s]', '-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', SAIDA], check=True)
print('->', os.path.relpath(SAIDA, RAIZ))
