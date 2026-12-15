#!/usr/bin/env python3
# Som do repost "As 7 frases de Jesus na cruz", versão 2 (2026-12-15), no molde do nomes-de-deus v2, que o Giovanni
# aprovou ("estilo muito bom e trilha sonora excelente"). O que mudou em relação à primeira versão (trechos de música de
# outros episódios e 270 efeitos, com 30 whooshes, sino e tinido repetidos):
#   - Música composta para o vídeo (musica.py): uma peça por bloco, uma seção por trecho da narração, e o tema das
#     quatro notas voltando em cada uma das 7 frases, cada vez com uma cor.
#   - Respiros na narração (narracao.py, RESPIROS): depois de cada frase, a música abre (NIVEL e o bump do respiro);
#     depois de "expirou", ela quase some, e o véu rasga em cima desse silêncio.
#   - O lugar de cada cena (AMBIENTES): o Gólgota com vento, o jardim de noite, as tochas da prisão, a praça de manhã,
#     a estrada com o povo, as trevas do meio-dia.
#   - Efeitos da cena, cada um com altura e lado diferentes; os genéricos da lista das cenas saem (FORA), e o véu, o
#     terremoto, a bacia de Pilatos e os dados das roupas vêm da biblioteca, gravados para esta história.
#
#   node episodios/sete-frases-na-cruz-novo/tempos_som.cjs     (efeitos e tempos das cenas -> som.json)
#   python3 episodios/sete-frases-na-cruz-novo/musica.py       (as peças, uma vez)
#   python3 episodios/sete-frases-na-cruz-novo/som.py          (out/sete-frases-na-cruz-novo.mp4 -> out/sete-frases-na-cruz-novo-som.mp4)
#   --so-audio   só o áudio (não precisa do vídeo) · --de A --ate B   só um trecho, para conferir depressa
import importlib.util, json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
EP = os.path.basename(AQUI)
SR = 48000
VIDEO = os.path.join(RAIZ, 'out', EP + '.mp4')
SAIDA = os.path.join(RAIZ, 'out', EP + '-som.mp4')
T = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SEGS, LIM, DUR = T['SEGS'], T['LIMITES'], T['DURATION']
N = int(DUR * SR)
db2 = lambda d: 10 ** (np.asarray(d, float) / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
at = lambda i: SEGS[i][0] - 0.25
fim = lambda i: SEGS[i][1]
spec = importlib.util.spec_from_file_location('musica', os.path.join(AQUI, 'musica.py')); musica = importlib.util.module_from_spec(spec); spec.loader.exec_module(musica)
pw = musica.pw
FRASES = {55: 1, 67: 2, 78: 3, 85: 4, 91: 5, 94: 6, 99: 7}       # a última fala de cada uma das 7 frases
INICIO = {1: pw(55, 'Pai'), 2: pw(67, 'Eu'), 3: pw(77, 'Aí'), 4: pw(84, 'Eloí'), 5: pw(91, 'Tenho'), 6: pw(94, 'Está'), 7: pw(99, 'Pai')}


# ------------------------------------------------------------------ ferramentas
_cache = {}


def ler(p, taxa=1.0, af=None):
    ch = (p, round(taxa, 4), af)
    if ch in _cache: return _cache[ch]
    if not os.path.isabs(p):
        p = next(c for c in (os.path.join(AQUI, 'sons', p + '.mp3'), os.path.join(RAIZ, 'assets', 'sons', p + '.mp3')) if os.path.exists(c))
    f = []
    if taxa != 1.0:
        sr0 = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', p]).decode().split()[0])
        f.append(f'asetrate={sr0 * taxa:.3f}')
    f.append(f'aresample={SR}')
    if af: f.append(af)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-af', ','.join(f), '-ac', '2', '-f', 'f32le', '-'])
    _cache[ch] = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    return _cache[ch]


def suave(x, seg):
    n = max(1, int(seg * SR)); c = np.cumsum(np.concatenate([[0.0], x]))
    a = np.clip(np.arange(len(x)) - n // 2, 0, len(x)); b = np.clip(a + n, 0, len(x))
    return (c[b] - c[a]) / np.maximum(b - a, 1)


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
    n = int(dur * SR); xf = min(xf, len(x) / SR / 3); k = int(xf * SR); o = np.zeros((n, 2)); i = 0; xx = fades(x, xf, xf)
    while i < n:
        c = xx[:n - i]; o[i:i + len(c)] += c; i += len(x) - k
    return o


def sala(tam, seed, corte=5000):
    r = np.random.default_rng(seed); n = int(tam * SR); t = np.arange(n) / SR
    h = r.standard_normal((n, 2)) * np.exp(-t / (tam / 6.9))[:, None]; h[:int(0.012 * SR)] = 0
    H = np.fft.rfft(h, axis=0); f = np.fft.rfftfreq(n, 1 / SR); H *= (1 / (1 + (f / corte) ** 2))[:, None] * (f > 200)[:, None]
    h = np.fft.irfft(H, n, axis=0); return h / np.sqrt((h ** 2).sum(0)).max()


def eco(x, tam=1.6, mix=0.25, seed=3):
    """Sala simples: ruído que decai, filtrado. Dá ar ao efeito sem empastelar."""
    h = sala(tam, seed); n = len(h); m = len(x) + n
    w = np.fft.irfft(np.fft.rfft(x, m, axis=0) * np.fft.rfft(h, m, axis=0), m, axis=0); y = np.zeros((m, 2)); y[:len(x)] = x
    return y + w * mix * (np.abs(x).max() / (np.abs(w).max() + 1e-9))


BUS = {'amb': np.zeros((N, 2)), 'sfx': np.zeros((N, 2)), 'mus': np.zeros((N, 2))}


def por(bus, x, t):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, N - i)]; BUS[bus][i:i + len(x)] += x


def som(nome, t, pk=-20, taxa=1.0, p=0.0, ini=0.0, dur=None, ent=0.005, sai=0.15, rev=0.0, af=None, rep=False):
    """Um efeito: pico em dBFS (para a voz em -20 dB RMS), taxa (altura), lado e sala. rep: repete até durar dur."""
    x = aparar(ler(nome, taxa, af)); x = x[int(ini * SR):]
    if rep and dur and len(x) < dur * SR: x = laco(x, dur, 0.15)
    if dur: x = x[:int(dur * SR)]
    x = fades(x, ent, sai)
    if rev: x = eco(x, mix=rev)
    por('sfx', pan(x / (np.abs(x).max() + 1e-9) * db2(pk), p), t)


def amb(nome, t0, t1, nivel=-38, taxa=1.0, p=0.0, ent=0.8, sai=1.0, af=None):
    """Ambiente em laço: nível em dB RMS."""
    if t1 - t0 < 0.3: return
    x = laco(aparar(ler(nome, taxa, af)), t1 - t0); x = fades(x, min(ent, (t1 - t0) / 2), min(sai, (t1 - t0) / 2))
    por('amb', pan(x / rms(x) * db2(nivel), p), t0)


# ------------------------------------------------------------------ voz e fala
voz = ler(os.path.join(AQUI, 'narration.mp3'))
voz = np.pad(voz, ((0, max(0, N - len(voz))), (0, 0)))[:N]
env = suave(np.abs(voz).max(1), 0.03)
fala = (env > env.max() * db2(-34)).astype(float)
# FALA: 1 enquanto a voz fala; fecha depressa (60 ms antes da palavra) e abre devagar depois dela
fala = np.maximum.reduce([np.roll(fala, -int(k * SR)) for k in (0, 0.03, 0.06)])
FALA = np.empty(N); y = 0.0; ka, ks = np.exp(-1 / (0.08 * SR / 48)), np.exp(-1 / (0.6 * SR / 48))
for i in range(0, N, 48):
    a = fala[i]; y = (ka if a > y else ks) * y + (1 - (ka if a > y else ks)) * a; FALA[i:i + 48] = y
Lv = dB(rms(voz[fala > 0.5]))
print(f'voz na fala: {Lv:.1f} dB RMS; fala em {100 * (fala > 0.5).mean():.0f}% do vídeo')

# ------------------------------------------------------------------ música
# NIVEL: o volume da música em dB em relação à voz, (sob a fala, na pausa), por seção de cada peça
PADRAO = (-17, -12)
BLOOM = (-12, -4)                   # as 7 frases: o tema abre
NIVEL = {
    'gancho': {'escuro': (-15, -9), 'veu': (-13, -7), 'sete': (-18, -12), 'evangelhos': (-18, -13), 'promessa': (-16, -10)},
    'cruz': {'romanos': (-16, -11), 'lenta': (-17, -12), 'cicero': (-18, -13), 'vergonha': (-18, -12)},
    'getsemani': {'noite': (-19, -13), 'oracao': (-15, -9), 'prisao': (-15, -10), 'espada': (-14, -9), 'cura': (-15, -9), 'pilatos': (-17, -12), 'barrabas': (-15, -10), 'maos': (-18, -12)},
    'caminho': {'acoite': (-16, -11), 'deboche': (-17, -12), 'titulo': (-16, -10), 'estrada': (-16, -11), 'simao': (-17, -12), 'mulheres': (-16, -10)},
    'golgota': {'caveira': (-16, -11), 'placa': (-18, -13), 'escrevi': (-18, -12), 'primeira': (-17, -11), 'perdao': BLOOM, 'dados': (-18, -13), 'salmo': (-17, -12), 'guarda': (-18, -12)},
    'paraiso': {'zombaria': (-16, -11), 'ladrao': (-18, -12), 'lembra': (-17, -11), 'hoje': BLOOM, 'condenado': (-16, -10)},
    'mae': {'perto': (-18, -12), 'terceira': (-17, -11), 'cuidado': BLOOM, 'casa': (-16, -10)},
    'trevas': {'trevas': (-15, -10), 'brado': (-14, -9), 'abandono': (-13, -5), 'salmo': (-17, -12), 'elias': (-17, -12)},
    'consumado': {'quinta': (-18, -12), 'sede': (-15, -8), 'vinagre': (-18, -13), 'sexta': (-15, -9), 'consumado': (-11, -3), 'obra': (-15, -10)},
    'veu': {'setima': (-17, -11), 'entrega': BLOOM, 'expirou': (-24, -21), 'rasgo': (-12, -6), 'terremoto': (-13, -8), 'santo': (-17, -12), 'fechada': (-16, -10), 'caminho': (-15, -9), 'centuriao': (-15, -9)},
    'caminho_aberto': {'sete': (-15, -9), 'mereceu': (-16, -11), 'aberto': (-11, -2), 'tela_final': (-14, -7)},
}
CHEIAS = {'perdao', 'hoje', 'cuidado', 'abandono', 'sede', 'consumado', 'entrega', 'rasgo', 'aberto'}   # entram depressa


def ouvivel(x, lim=-38):
    """(início, fim) do trecho que soa: as peças vêm com silêncio no começo e a cauda sumindo antes da hora"""
    e = np.sqrt(suave((x ** 2).sum(1), 0.1)); i = np.nonzero(e > np.median(e[e > e.max() * 0.01]) * db2(lim))[0]
    return i[0], i[-1]


def preparar(x):
    """A peça num nível só (quem manda no volume é a curva), com espaço para a voz."""
    e_ = np.sqrt(suave((x ** 2).sum(1), 2.5)) + 1e-6; alvo = np.median(e_[e_ > e_.max() * 0.05])
    x = x * np.clip(alvo / e_, db2(-10), db2(10))[:, None]
    n = len(x); F = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(n, 1 / SR)
    F *= (db2(np.interp(np.log10(np.maximum(f, 1)), np.log10([20, 55, 90, 800, 1600, 3500, 6000, 20000]), [-30, -6, 0, 0, -3, -3, 0, 0])))[:, None]
    x = np.fft.irfft(F, n, axis=0)
    return x / rms(x[np.abs(x).max(1) > 1e-4])


def forte(x, lim=-10):
    """o último instante em que a peça ainda soa cheia (antes de a cauda dela sumir)"""
    e = np.sqrt(suave((x ** 2).sum(1), 0.3)); i = np.nonzero(e > np.median(e[e > e.max() * 0.01]) * db2(lim))[0]
    return i[-1]


def cauda(c, dur):
    """O último acorde da peça (c: 1,2 s dele), parado no ar: cobre o buraco até a peça seguinte começar a soar."""
    c = c * np.hanning(len(c))[:, None]; hh = sala(max(2.5, dur), 7, corte=3000)
    m = len(c) + len(hh); w = np.fft.irfft(np.fft.rfft(c, m, axis=0) * np.fft.rfft(hh, m, axis=0), m, axis=0)
    w = w[int(0.5 * SR):int(0.5 * SR) + int(dur * SR)]
    # a sala decai; a cauda tem de ficar parada no ar: o envelope é achatado (no máximo 30 dB de ganho)
    e = np.sqrt(suave((w ** 2).sum(1) / 2, 0.4)); w = w / np.maximum(e, e.max() * db2(-30))[:, None]
    w *= rms(c) * 0.8 / (rms(w) + 1e-9)
    return fades(w, 0.6, min(1.8, dur * 0.3))


knots = []                          # (t, sob a fala, na pausa)
pecas = musica.PECAS
ult = None                          # (fim do que soa, sinal) da peça anterior, para a cauda
for nome, secoes in pecas:
    t0 = secoes[0][1]; x = preparar(ler(nome))
    i0, i1 = ouvivel(x); por('mus', fades(x[i0:i1], 0.03, 0.4), t0 + i0 / SR)
    jf = forte(x); ini_soa, fim_soa, corpo = t0 + i0 / SR, t0 + jf / SR, x[max(0, jf - int(1.2 * SR)):jf]
    for sn, a, b, _, _ in secoes:
        f_, p_ = NIVEL[nome].get(sn, PADRAO); r = 0.2 if sn in CHEIAS else 0.6
        if knots: knots.append((max(a, knots[-1][0] + 0.01), knots[-1][1], knots[-1][2]))
        knots.append((a + r, f_, p_))
    if ult and ini_soa - ult[0] > 1.0:                    # o buraco entre as peças: a cauda da anterior
        c = cauda(ult[1], ini_soa - ult[0] + 1.5); por('mus', c, ult[0] - 0.7)
        print(f'  cauda de {ini_soa - ult[0]:.1f} s antes de {nome} ({ult[0]:.1f} a {ini_soa:.1f} s)')
    ult = (fim_soa, corpo)
MUS = BUS['mus']
tt = np.arange(N) / SR
knots.sort(); kt = [k[0] for k in knots]
gf = np.interp(tt, kt, [k[1] for k in knots]); gp = np.interp(tt, kt, [k[2] for k in knots])
MUS *= db2(Lv + gp + (gf - gp) * FALA)[:, None]
# o respiro depois de cada uma das 7 frases (e da oração, do "hoje" e do centurião) tem de soar cheio: se a peça afina
# ali, sobe até 2 dB abaixo da voz (no máximo +14 dB). Depois de "expirou" (100), não: ali é quase silêncio de propósito.
for i in (24, 55, 67, 70, 78, 85, 91, 94, 99, 112):
    j = next(k for k in range(i + 1, len(SEGS)) if SEGS[k][1] > SEGS[k][0])
    r0, r1 = int((fim(i) + 0.12) * SR), int((SEGS[j][0] - 0.12) * SR)
    if r1 - r0 < 0.4 * SR: continue
    alvo = Lv - (2 if i in FRASES else 4)
    sobe = float(np.clip(alvo - dB(rms(MUS[r0:r1])), 0, 14))
    bump = np.interp(np.arange(N), [r0 - int(0.25 * SR), r0 + int(0.1 * SR), r1 - int(0.15 * SR), r1 + int(0.2 * SR)], [0, sobe, sobe, 0])
    MUS *= db2(bump)[:, None]
    print(f'  respiro depois da frase {i} ({(r1 - r0) / SR:.1f} s): música subiu {sobe:.1f} dB; ficou {dB(rms(MUS[r0:r1])) - Lv:+.1f} dB em relação à voz')

# ------------------------------------------------------------------ ambientes (o lugar de cada cena)
A = at
# bloco 1: o sol escurece ao meio-dia · o véu (o efeito, abaixo)
amb('trevas_vento', 0.0, A(2) + 0.6, -40, ent=0.05, sai=0.8)
amb('trevas_vento', A(3), A(4) + 0.5, -46, taxa=0.92, ent=0.4, sai=1.0)
# bloco 2: a cruz romana: a rua (o público) e o morro
amb('cidade_manha', A(15), A(18), -41, ent=0.8, sai=1.0)
amb('golgota_vento', A(19), LIM[2] - 0.2, -45, ent=1.0, sai=0.8)
# bloco 3: o Getsêmani, de noite · as tochas da prisão · a praça de Pilatos, de manhã
amb('jardim_noite', A(21), A(25) + 0.8, -39, ent=1.0, sai=1.2)
amb('tochas_multidao', A(25) + 0.3, A(29), -36, p=0.1, ent=1.2, sai=0.6)
amb('jardim_noite', A(25), A(32) - 0.3, -46, taxa=0.95, ent=0.6, sai=1.0)
amb('tochas_multidao', A(29), A(32) - 0.2, -43, taxa=0.95, p=-0.1, ent=0.4, sai=1.0)
amb('cidade_manha', A(32), A(34), -42, ent=1.0, sai=0.4)
amb('cidade_manha', A(34), A(36), -36, taxa=1.04, ent=0.4, sai=0.8)               # a multidão pede Barrabás
amb('cidade_manha', A(36), LIM[3] - 0.2, -44, taxa=0.96, ent=0.5, sai=0.8)
# bloco 4: o pátio dos soldados · a estrada com a cruz, o povo andando atrás
amb('cidade_manha', A(37), A(42), -46, taxa=0.9, ent=0.6, sai=0.8)
amb('caminhada_povo', A(42), A(49) - 0.3, -37, ent=1.2, sai=1.2)
amb('cidade_manha', A(42), A(47), -45, taxa=0.94, ent=1.0, sai=1.0)
amb('golgota_vento', A(47), LIM[4] - 0.2, -46, ent=1.0, sai=0.8)
# bloco 5: o Gólgota, o vento do morro · quem lê a placa
amb('golgota_vento', A(49), LIM[5] - 0.2, -41, ent=1.2, sai=1.0)
amb('cidade_manha', A(51), A(54), -45, taxa=0.92, ent=0.8, sai=0.8)
# bloco 6: os que passavam e provocavam · os dois criminosos, só o vento
amb('golgota_vento', LIM[5], LIM[6] - 0.2, -42, taxa=0.97, ent=0.8, sai=1.0)
amb('cidade_manha', A(60), A(63), -38, taxa=1.05, ent=0.6, sai=1.0)
# bloco 8: as mulheres perto da cruz: o vento, mais baixo
amb('golgota_vento', LIM[7], LIM[8] - 0.2, -45, taxa=0.94, ent=1.0, sai=1.0)
# bloco 9: as trevas · os que acharam que ele chamava Elias
amb('trevas_vento', LIM[8], LIM[9] - 0.2, -38, ent=1.5, sai=1.0)
amb('cidade_manha', A(89), A(90), -45, taxa=0.88, ent=0.5, sai=0.5)
# bloco 10: ainda escuro, o vento baixo
amb('trevas_vento', LIM[9], A(94), -44, taxa=0.95, ent=0.6, sai=0.4)
amb('golgota_vento', A(95), LIM[10] - 0.2, -45, ent=1.0, sai=0.8)
# bloco 11: o vento cai em "expirou" · o templo (nada: a música é o lugar) · o centurião, de volta ao morro
amb('golgota_vento', LIM[10], A(100) + 1.2, -43, ent=0.6, sai=1.8)
amb('golgota_vento', A(110), LIM[11] - 0.2, -44, taxa=0.95, ent=1.2, sai=1.0)

# ------------------------------------------------------------------ efeitos
# 1) Os da lista das cenas (som.json: o instante vem da animação). A variação de altura e de lado roda numa lista por
#    amostra, para dois passos ou dois panos nunca soarem iguais.
VAR = [(1.0, -0.2), (0.92, 0.25), (1.08, -0.1), (0.86, 0.3), (1.13, 0.0), (0.96, -0.3), (1.04, 0.15)]
FORA = {'whoosh2', 'riser', 'tinido_a', 'sino_grave', 'vento_a', 'brisa', 'grilos', 'folhas', 'multidao', 'projetor',
        'passaros', 'rajada', 'sugada', 'junta', 'golpe', 'tocha', 'entra_agua', 'sai_agua'}   # genéricos e ambientes (refeitos acima)
SO = {      # amostras que só ficam nas frases listadas (o resto era enfeite): frase -> ajuste
    'ceu_abre': {12: dict(pk=-27), 24: dict(pk=-25), 30: dict(pk=-22), 67: dict(pk=-24), 107: dict(pk=-22), 122: dict(pk=-25)},
    'tambor': {18: dict(pk=-25), 33: dict(pk=-24), 34: dict(pk=-24), 51: dict(pk=-25)},
    'baque': {3: dict(pk=-22), 13: dict(pk=-24), 29: dict(pk=-22), 35: dict(pk=-23), 38: dict(pk=-25), 39: dict(pk=-25), 43: dict(pk=-25), 51: dict(pk=-25), 102: dict(pk=-20)},
}
PEDRA = {49, 50, 51, 60, 79, 105, 106, 121, 123}                        # passos no morro de pedra; o resto é terra
conta, ordem = {}, {}


def frase_de(t):
    k = 0
    for i, s in enumerate(SEGS):
        if s[0] - 0.3 <= t: k = i
    return k


usados = {}
for c in T['SOM']:
    t, nome, vol = c[0], c[1], c[2] if len(c) > 2 else 0.4; d = c[3] if len(c) > 3 else None
    i = frase_de(t)
    if nome in FORA: continue
    q = ordem.get((nome, i), 0); ordem[(nome, i)] = q + 1                # a ordem dentro da frase
    k = conta.get(nome, 0); conta[nome] = k + 1; taxa, lado = VAR[k % len(VAR)]
    pk = -30 + 20 * vol; o = {}
    if nome in SO:
        if i not in SO[nome]: continue
        o = dict(SO[nome][i])
    if nome == 'ceu_abre':        # a luz de cada aparição: a mesma família, nunca a mesma nota
        nome, o = 'luz_surge', {**dict(rev=0.35, sai=0.7, taxa=[1.0, 1.26, 0.84, 1.12, 0.94, 1.19, 0.89][k % 7], ini=[0, 0.4, 0, 0.2, 0.5, 0, 0.3][k % 7]), **o}
    elif nome == 'tambor':
        o = {**dict(taxa=[1.0, 0.84, 0.75][q % 3], rev=0.2, p=0.0), **o}
    elif nome == 'marca':
        # as 7 medalhas: um toque de madeira, um degrau acima a cada uma (no gancho, no fim da 5ª frase e na lista final)
        nome, o, lado = 'toque', dict(pk=-25 if i in range(113, 121) else -29, taxa=2 ** ((q % 7 - 3) / 12) if i in (4, 10) else 2 ** ((i - 117) / 12) if 113 < i < 121 else 1.0, rev=0.25, sai=0.3), 0.0
    elif nome == 'passos_terra':
        nome = 'passos_pedra' if i in PEDRA else 'areia_passos'; o = dict(pk=-27, dur=d, rep=True, sai=0.3, ini=[0, 0.4, 0.9, 0.2][k % 4])
    elif nome == 'passos_b':
        o = dict(pk=pk - 3)
    elif nome == 'pano':
        nome = ('pano', 'pano_veu')[k % 2]; o = dict(pk=pk - 3)
    elif nome == 'toque':
        o = dict(pk=pk - 5, taxa=[1.0, 1.06, 0.95, 1.03, 0.98][k % 5]); lado = 0.0
    elif nome == 'pergaminho':
        o = dict(pk=pk - 3)
    elif nome == 'escrita':
        o = dict(pk=pk - 4)
    elif nome == 'rasgo':         # o véu: o rasgo gravado, cada vez mais curto (o gancho, o momento, a lembrança, o fim)
        nome, o, lado = 'veu_rasga', dict(pk=-13 if i in (2, 101) else -20, dur=max(d or 1.0, 1.2) + 0.8, sai=0.8, rev=0.3, taxa=[1.0, 0.94, 1.06, 1.1][k % 4]), 0.0
    elif nome == 'terremoto':
        nome, o, lado = 'terremoto_pedras', dict(pk=-15 if i == 101 else -22, dur=(d or 4.0) + 0.6, sai=1.2, taxa=0.92 if i == 101 else 1.0), 0.0
    elif nome == 'lavar':
        nome, o = 'bacia_maos', dict(pk=-22, dur=(d or 1.9) + 0.6, sai=0.4, p=0.15)
    elif nome == 'gota':
        nome, o = 'gota_agua', dict(pk=-27, taxa=[1.0, 1.12, 0.9, 1.05, 0.95][k % 5], rev=0.15)
    elif nome == 'pedras' and i == 56:
        nome, o = 'sortes', dict(pk=-22, p=0.2)
    elif nome == 'chicote_a':
        o = dict(pk=-27, af='lowpass=f=2500', rev=0.2)                  # o açoite: ouvido, não mostrado
    elif nome in ('espada', 'pedras', 'agarra', 'trompa_a', 'slam', 'porta', 'clamor'):
        o = dict(rev=0.15, pk=pk - 2)
    elif nome == 'coracao':
        o = dict(pk=-24)
    arg = {**dict(pk=pk, taxa=taxa, p=lado, dur=d), **o}
    try:
        som(nome, t, **arg); usados[nome] = usados.get(nome, 0) + 1
    except StopIteration:
        print(f'  ! efeito {nome!r} não existe (t={t:.2f})')

# 2) As 7 frases: a luz quando a frase começa, cada vez um degrau acima; a 4ª (o abandono) não tem luz, tem o vento
for n, tn in INICIO.items():
    if n == 4: som('ar_sobe', tn - 0.9, pk=-26, taxa=0.8, dur=1.0, sai=0.2); continue
    som('luz_surge', tn - 0.05, pk=-25 if n != 6 else -21, taxa=2 ** ((n - 5) / 12), ini=0.25, rev=0.4, sai=1.0, p=[-0.15, 0.15][n % 2])
# 3) Os momentos: o fôlego antes do véu · o sino só em "O caminho está aberto"
som('ar_sobe', at(101) - 0.6, pk=-27, taxa=0.85, dur=1.0, sai=0.1)
som('sino_nome', pw(123, 'aberto') - 0.25, pk=-16, rev=0.3, sai=2.5); som('luz_surge', pw(123, 'aberto') - 0.1, pk=-23, taxa=0.8, rev=0.4, sai=1.0)

# ------------------------------------------------------------------ mixagem
sfx = BUS['sfx'] * db2(-3.0 * FALA)[:, None]              # efeitos e ambiente também cedem à voz, menos que a música
ambi = BUS['amb'] * db2(-4.0 * FALA)[:, None]
k = db2(Lv + 20)                                          # os níveis dos efeitos foram pensados para a voz em -20 dB RMS
mix = voz + MUS + (sfx + ambi) * k
mix[-int(0.5 * SR):] *= np.linspace(1, 0, int(0.5 * SR))[:, None]

# ------------------------------------------------------------------ o que saiu (para conferir sem ouvir)
print('efeitos: ' + ', '.join(f'{n} {v}' for n, v in sorted(usados.items(), key=lambda x: -x[1])) + f' ({sum(usados.values())})')
F5 = fala > 0.5
for nome, secoes in pecas:
    lin = []
    for sn, a, b, _, _ in secoes:
        s = slice(int(a * SR), int(min(b, DUR) * SR)); f_ = F5[s]
        mf = dB(rms(MUS[s][f_])) - Lv if f_.sum() > SR * 0.3 else float('nan'); mp = dB(rms(MUS[s][~f_])) - Lv if (~f_).sum() > SR * 0.15 else float('nan')
        lin.append(f'{sn} {mf:+.0f}/{mp:+.0f}')
    print(f'  {nome}: ' + ' · '.join(lin))
for b in range(len(LIM) - 1):
    s = slice(int(LIM[b] * SR), int(min(LIM[b + 1], DUR) * SR))
    if s.stop - s.start < SR: continue
    print(f'  bloco {b + 1}: música {dB(rms(MUS[s])) - Lv:+.1f} dB · efeitos {dB(rms(sfx[s] * k)) - Lv:+.1f} dB · ambiente {dB(rms(ambi[s] * k)) - Lv:+.1f} dB (em relação à voz)')

de = float(sys.argv[sys.argv.index('--de') + 1]) if '--de' in sys.argv else 0.0
ate = float(sys.argv[sys.argv.index('--ate') + 1]) if '--ate' in sys.argv else DUR
wav = SAIDA[:-4] + '.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', wav], input=mix.astype(np.float32).tobytes(), check=True)
# -14 LUFS com teto de -1,2 dBTP: ganho linear e um limitador só para os picos
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', m).group(0))
print(f"mix antes do ganho final: {j['input_i']} LUFS, pico {j['input_tp']} dBTP, LRA {j['input_lra']}")
# a voz tem picos 20 dB acima da média: para chegar a -14 LUFS o limitador segura até 7,5 dB neles (palavras fortes)
ganho = min(-14.0 - float(j['input_i']), -1.2 - float(j['input_tp']) + 7.5)
AF = lambda g: f"volume={g:.2f}dB,alimiter=limit={10 ** (-1.2 / 20):.4f}:attack=3:release=80:level=false"
# o limitador come um pouco do volume: mede o resultado e repõe a diferença
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', AF(ganho) + ',ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
saiu = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1]); ganho += min(1.5, max(0.0, -14.0 - saiu)); af = AF(ganho)
print(f'ganho final {ganho:+.2f} dB (o limitador tinha deixado em {saiu:.1f} LUFS)')
if '--so-audio' in sys.argv or de or ate < DUR:
    sai = SAIDA[:-4] + ('-trecho.m4a' if de or ate < DUR else '.m4a')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{de}', '-t', f'{ate - de}', '-i', wav, '-af', af, '-c:a', 'aac', '-b:a', '256k', sai], check=True)
else:
    sai = SAIDA
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', af, '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', sai], check=True)
print('->', os.path.relpath(sai, RAIZ))
