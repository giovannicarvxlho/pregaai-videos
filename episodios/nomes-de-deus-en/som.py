#!/usr/bin/env python3
# Som do longo "Os 7 nomes de Deus", versão 2 (2026-12-15), no molde do piloto do bloco 11 que o Giovanni aprovou
# ("muito melhor"). O que mudou em relação à primeira versão (montagem de trechos de música de outros episódios e 308
# efeitos de 37 amostras, com whoosh, sino e tinido repetidos):
#   - Música composta para o vídeo (musica.py): uma peça por bloco, uma seção por trecho da narração, e o tema abrindo
#     em cada nome de Deus.
#   - Volume com movimento: a música fica baixa sob a voz, sobe nas pausas e abre no respiro depois de cada nome
#     (NIVEL: dB em relação à voz, por seção, na fala e na pausa).
#   - O lugar de cada cena (AMBIENTES): deserto, noite no acampamento, caverna, batalha ao longe, fonte.
#   - Efeitos da cena, cada um com altura e lado diferentes; os genéricos da lista das cenas (whoosh2, riser, tinido,
#     sino_grave) saem, e os que ficam vêm de REGRAS (o instante continua vindo da animação, pelo som.json).
#
#   node episodios/nomes-de-deus-en/tempos_som.cjs     (efeitos e tempos das cenas -> som.json)
#   python3 episodios/nomes-de-deus-en/musica.py       (as peças, uma vez)
#   python3 episodios/nomes-de-deus-en/som.py          (out/nomes-de-deus-en.mp4 -> out/nomes-de-deus-en-som.mp4)
#   --so-audio   só o .wav (não precisa do vídeo) · --de A --ate B   só um trecho, para conferir depressa
#   --corte out/<nome>.corte.json   a versão cortada pelo tools/corte.cjs (corte.json do episódio): a mixagem nasce na
#     linha do tempo da narração inteira e é cortada nos mesmos trechos do vídeo; a voz corta seca, na pausa, e a música,
#     o ambiente e os efeitos atravessam cada emenda com uma fusão de 0,4 s (out/<nome>.mp4 -> out/<nome>-som.mp4)
import importlib.util, json, os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
SR = 48000
VIDEO = os.path.join(RAIZ, 'out', 'nomes-de-deus-en.mp4')
SAIDA = os.path.join(RAIZ, 'out', 'nomes-de-deus-en-som.mp4')
T = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SEGS, LIM, DUR = T['SEGS'], T['LIMITES'], T['DURATION']
N = int(DUR * SR)
db2 = lambda d: 10 ** (np.asarray(d, float) / 20)
dB = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
at = lambda i: SEGS[i][0] - 0.25
fim = lambda i: SEGS[i][1]
spec = importlib.util.spec_from_file_location('musica', os.path.join(AQUI, 'musica.py')); musica = importlib.util.module_from_spec(spec); spec.loader.exec_module(musica)
pw = musica.pw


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
# (no piloto, por um descuido na conta, este envelope era bem mais lento: a música quase não se mexia entre as frases;
# aqui ela sobe um pouco em cada pausa e desce depressa quando a voz volta)
FALA = np.empty(N); y = 0.0; ka, ks = np.exp(-1 / (0.08 * SR / 48)), np.exp(-1 / (0.6 * SR / 48))
for i in range(0, N, 48):
    a = fala[i]; y = (ka if a > y else ks) * y + (1 - (ka if a > y else ks)) * a; FALA[i:i + 48] = y
Lv = dB(rms(voz[fala > 0.5]))
print(f'voz na fala: {Lv:.1f} dB RMS; fala em {100 * (fala > 0.5).mean():.0f}% do vídeo')

# ------------------------------------------------------------------ música
# o bloco 11 foi composto no piloto, com a narração de antes dos respiros: h() leva um tempo de lá para o de agora
H0 = at(87) - 425.35
H1 = SEGS[100][0] - 504.25
h = lambda t: t + (H0 if t < 504.0 else H1)
T_TU = pw(99, 'You'); T_FALADO = T_TU - 0.54; T_VE99 = fim(99)
T_SEM, T_FONTE = h(463.99), h(473.75)

# NIVEL: o volume da música em dB em relação à voz, (sob a fala, na pausa), por seção de cada peça
PADRAO = (-17, -12)
NIVEL = {
    'abertura': {'pergunta': (-15, -10), 'tres': (-15, -10), 'nenhum': (-20, -15), 'detalhe': (-17, -12), 'promessa': (-15, -9), 'historia': (-18, -13), 'jaco': (-16, -11), 'guarda': (-19, -13)},
    'sarca': {'deserto': (-18, -12), 'fogo': (-16, -11), 'santa': (-17, -11), 'visto': (-21, -15), 'perguntas': (-18, -13), 'eu_sou': (-12, -4), 'quem': (-16, -10)},
    'espera': {'espera': (-18, -12), 'aparece': (-15, -10), 'el_shaddai': (-12, -4), 'nomes': (-17, -11), 'riso': (-17, -11), 'isaque': (-17, -11)},
    'sede': {'sur': (-17, -12), 'amarga': (-16, -11), 'boa': (-15, -9), 'cura': (-14, -9), 'jeova_rafa': (-12, -4), 'agua': (-17, -11)},
    'batalha': {'ataque': (-14, -9), 'colina': (-18, -13), 'maos': (-15, -9), 'cansaco': (-16, -11), 'vitoria': (-14, -9), 'jeova_nissi': (-12, -4), 'altar': (-18, -12)},
    'pausa': {'app': (-19, -14), 'faltam': (-16, -10)},
    'gideao': {'esconderijo': (-17, -12), 'trigo': (-18, -13), 'guerreiro': (-16, -11), 'queixa': (-17, -11), 'contigo': (-17, -11), 'fogo': (-14, -9), 'paz': (-15, -10), 'jeova_shalom': (-12, -4)},
    'moria': {'subida': (-17, -12), 'ordem': (-17, -11), 'meu_pai': (-18, -12), 'prover': (-16, -11), 'faca': (-13, -8), 'nao_toque': (-13, -7), 'carneiro': (-15, -9), 'jeova_jire': (-11, -3), 'templo': (-15, -10), 'cordeiro': (-15, -9)},
    'conta': {'seis': (-18, -13), 'setimo': (-17, -10)},
    'final': {'embora': (-17, -12), 'choro': (-18, -12), 'de_novo': (-15, -10), 'fonte': (-15, -9), 'volta': (-16, -11), 'ninguem_via': (-14, -9), 'el_roi': (-11, -2), 'invisivel': (-15, -10), 'convite': (-17, -12), 'tela_final': (-14, -7)},
}
NOMES = {'eu_sou', 'el_shaddai', 'jeova_rafa', 'jeova_nissi', 'jeova_shalom', 'jeova_jire', 'el_roi'}
# a curva do piloto (bloco 11), nos tempos de lá
CURVA_H = [(425.35, -17, -13), (431.0, -19, -14), (446.6, -17, -12), (452.0, -16, -10), (455.0, -18, -13), (463.69, -18, -13), (464.79, -27, -24), (473.15, -27, -24), (474.95, -18, -12),
           (484.4, -17, -11), (489.4, -17, -11), (495.9, -17, -11), (498.4, -15, -10), (501.62, -13, -9), (502.11, -11, -5), (503.75, -11, -1), (504.01, -11, -1), (504.25, -16, -11),
           (513.1, -17, -12), (521.9, -16, -10), (527.3, -16, -10)]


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
    w = w[int(0.5 * SR):]; w *= rms(c) * 0.8 / (rms(w[:SR]) + 1e-9)
    return fades(w[:int(dur * SR)], 0.6, dur * 0.4)


knots = []                          # (t, sob a fala, na pausa)
pecas = [(n, s) for n, s in musica.PECAS if n != 'hagar_nome']
ult = None                          # (fim do que soa, sinal) da peça anterior, para a cauda
for nome, secoes in pecas:
    t0 = secoes[0][1]; x = preparar(ler(nome))
    if nome == 'hagar':
        # 1) até a frase suspensa: a peça para de uma vez em "falado:" (o fôlego antes do nome)
        a = fades(x[:int((T_FALADO - t0) * SR)], 0.02, 0.10); i0, _ = ouvivel(a); por('mus', a, t0); ini_soa, fim_soa, corpo = t0 + i0 / SR, None, a
        # 2) o clímax: a peça do nome, do ponto em que ela abre (1,5 s), cai em "Tu" e segue até o fim do bloco
        b = preparar(ler('hagar_nome'))[int(1.50 * SR):]; _, j1 = ouvivel(b); b = fades(b[:j1], 0.04, 0.6); por('mus', b, T_TU - 0.06)
        jf = forte(b); fim_soa, corpo = T_TU - 0.06 + jf / SR, b[max(0, jf - int(1.2 * SR)):jf]
        knots += [(h(t), f_, p_) for t, f_, p_ in CURVA_H]
    else:
        i0, i1 = ouvivel(x); por('mus', fades(x[i0:i1], 0.03, 0.4), t0 + i0 / SR)
        jf = forte(x); ini_soa, fim_soa, corpo = t0 + i0 / SR, t0 + jf / SR, x[max(0, jf - int(1.2 * SR)):jf]
        for sn, a, b, _, _ in secoes:
            f_, p_ = NIVEL[nome].get(sn, PADRAO); r = 0.2 if sn in NOMES else 0.6
            if knots: knots.append((max(a, knots[-1][0] + 0.01), knots[-1][1], knots[-1][2]))
            knots.append((a + r, f_, p_))
    if ult and ini_soa - ult[0] > 1.0:                    # o buraco entre as peças: a cauda da anterior
        c = cauda(ult[1], ini_soa - ult[0] + 1.5); por('mus', c, ult[0] - 0.7)
        print(f'  cauda de {ini_soa - ult[0]:.1f} s antes de {nome} ({ult[0]:.1f} a {ini_soa:.1f} s)')
    ult = (fim_soa, corpo)
MUS = BUS['mus']
i_s, i_t = int((T_FALADO + 0.03) * SR), int((T_TU - 0.06) * SR); MUS[i_s:i_t] = 0          # o silêncio antes do nome é silêncio mesmo
tt = np.arange(N) / SR
knots.sort(); kt = [k[0] for k in knots]
gf = np.interp(tt, kt, [k[1] for k in knots]); gp = np.interp(tt, kt, [k[2] for k in knots])
MUS *= db2(Lv + gp + (gf - gp) * FALA)[:, None]
# o respiro depois de cada nome tem de soar cheio: se a peça afina ali, sobe até 2 dB abaixo da voz (no máximo +9 dB)
for i in (23, 28, 41, 50, 67, 80, 99, 111):
    r0, r1 = int((fim(i) + 0.12) * SR), int((SEGS[i + 1][0] - 0.12) * SR)
    if r1 - r0 < 0.4 * SR: continue
    sobe = float(np.clip(Lv - 2 - dB(rms(MUS[r0:r1])), 0, 9))
    bump = np.interp(np.arange(N), [r0 - int(0.25 * SR), r0 + int(0.1 * SR), r1 - int(0.15 * SR), r1 + int(0.2 * SR)], [0, sobe, sobe, 0])
    MUS *= db2(bump)[:, None]
    print(f'  respiro depois da frase {i} ({(r1 - r0) / SR:.1f} s): música subiu {sobe:.1f} dB; ficou {dB(rms(MUS[r0:r1])) - Lv:+.1f} dB em relação à voz')

# ------------------------------------------------------------------ ambientes (o lugar de cada cena)
MEM = 'highpass=f=300,lowpass=f=2600'                     # som de lembrança (as cenas em sépia)
A = at
# bloco 1: os três relances do gancho
amb('fogo', A(2), A(3), -39, ent=0.3, sai=0.4); amb('vento_deserto', A(3), A(4), -40, taxa=1.18, ent=0.3, sai=0.4); amb('fogo', pw(4, 'fire'), A(5), -38, taxa=1.1, ent=0.2, sai=0.5)
# bloco 2: Jacó, de noite
amb('grilos', A(11), A(13) + 1.0, -43, ent=1.0, sai=1.5)
# bloco 3: o deserto de Horebe e a sarça, que queima até o fim do bloco
amb('vento_deserto', A(14), A(15) + 2.0, -40, ent=0.5, sai=2.0)
amb('fogo', pw(15, 'bush') - 0.3, A(18), -39, ent=0.8, sai=1.0, p=0.2); amb('fogo', A(18) - 0.5, LIM[3] - 0.3, -43, taxa=0.95, p=0.2, ent=1.0, sai=0.8)
amb('multidao', pw(18, 'affliction') - 0.3, A(19), -40, af=MEM, ent=0.6, sai=0.6); amb('projetor', pw(18, 'affliction') - 0.3, A(19), -45, ent=0.3, sai=0.4)
# bloco 4: a espera, de noite, no acampamento · a tenda de dia · o menino
amb('tenda_noite', A(25), A(28), -40, ent=0.6, sai=1.0); amb('grilos', A(26), A(28), -45, ent=1.5, sai=1.0)
amb('vento_deserto', A(28), pw(28, 'I') - 0.2, -45, taxa=0.9, ent=0.8, sai=0.4)
amb('tenda_noite', A(30), A(33), -42, taxa=1.12, ent=0.8, sai=1.0); amb('passaros', A(33), A(34) + 0.3, -41, ent=0.5, sai=0.8)
amb('vento_deserto', A(34), LIM[4] - 0.2, -44, taxa=1.18, ent=0.6, sai=0.5)
# bloco 5: o povo andando no deserto de Sur · a queixa · a água boa
amb('vento_deserto', A(35), A(40), -42, ent=0.6, sai=1.5); amb('caminhada_povo', A(36), A(38), -35, ent=1.0, sai=1.2)
amb('multidao', A(39), A(40) + 0.3, -36, ent=0.4, sai=0.8)
amb('fonte', pw(40, 'turned') - 0.2, pw(41, 'I') - 0.2, -40, taxa=0.9, ent=0.6, sai=0.6); amb('fonte', A(42), LIM[5] - 0.2, -39, taxa=0.9, ent=0.5, sai=0.6); amb('passaros', A(42), LIM[5] - 0.2, -45, ent=0.8, sai=0.6)
# bloco 6: a batalha ao longe, que sobe e desce com as mãos de Moisés · o vento da colina
amb('batalha_longe', A(44), A(45) + 0.5, -33, ent=0.4, sai=1.0)
amb('batalha_longe', A(45), A(47), -41, taxa=0.95, ent=1.0, sai=0.6); amb('vento_deserto', A(45), A(50), -43, taxa=1.15, ent=1.0, sai=1.0)
amb('batalha_longe', A(47), pw(47, 'When'), -38, ent=0.5, sai=0.5); amb('batalha_longe', pw(47, 'When') - 0.3, A(48) + 0.3, -33, taxa=0.9, ent=0.5, sai=0.6)
amb('batalha_longe', A(48), A(50) + 0.4, -40, taxa=0.97, ent=0.6, sai=1.2)
amb('vento_deserto', A(51), LIM[6] - 0.2, -44, taxa=1.1, ent=0.5, sai=0.5)
# bloco 8: a caverna · o tanque de prensar uvas, debaixo da árvore · o fogo da rocha
amb('caverna', pw(57, 'people'), A(58), -35, ent=0.6, sai=0.8)
amb('malhar_trigo', A(58) + 0.4, A(59) + 0.2, -31, ent=0.3, sai=0.5, p=-0.15)
amb('brisa', A(59), pw(64, 'fire') - 0.2, -43, ent=1.5, sai=0.6); amb('fogo', pw(64, 'fire'), A(67), -37, taxa=1.05, ent=0.2, sai=2.0)
amb('brisa', A(68), LIM[8] - 0.2, -43, ent=0.4, sai=0.5)
# bloco 9: a subida · a noite da ordem · o caminho · o alto do monte · o rio (João e o Cordeiro)
amb('vento_deserto', A(69), A(71), -42, taxa=1.1, ent=0.6, sai=1.0)
amb('grilos', A(71), A(72), -43, ent=1.0, sai=1.0); amb('tenda_noite', A(71), A(72), -45, taxa=0.92, ent=1.0, sai=1.0)
amb('vento_deserto', A(72), A(77), -41, taxa=1.18, p=-0.1, ent=1.0, sai=1.0); amb('passos_pedra', A(72) + 0.3, A(77) - 0.3, -35, taxa=0.94, p=0.1, ent=0.6, sai=1.0)
amb('vento_deserto', A(77), pw(80, 'Jehovah') - 0.3, -38, taxa=1.28, ent=1.0, sai=0.8)
amb('agua', pw(82, 'When') - 0.3, LIM[9] - 0.3, -41, ent=1.0, sai=1.0)
# bloco 11 (o piloto)
W0 = h(425.35)
amb('vento_deserto', W0, h(446.9), -45, taxa=0.92, ent=0.3)                       # o acampamento de Abrão: ar parado
amb('vento_deserto', h(446.6), T_SEM + 0.5, -36, p=-0.15, ent=2.5, sai=1.5)        # ela sozinha no deserto
amb('multidao', h(459.0), T_SEM, -40, ent=0.8, sai=0.6, af=MEM); amb('projetor', h(459.0), T_SEM, -44, ent=0.3, sai=0.4)     # a lembrança de Mara
amb('vento_deserto', T_SEM, T_FONTE + 1, -46, taxa=0.85, ent=1.0, sai=1.5)         # o detalhe: quase nada
amb('fonte', T_FONTE - 0.2, h(501.4), -37, p=0.25, ent=1.5, sai=1.2)               # a fonte, do lado em que ela está na tela
amb('vento_deserto', T_FONTE, h(501.4), -44, taxa=1.08, p=-0.2, ent=1.5, sai=1.0)
amb('fonte', SEGS[100][0] - 0.25, LIM[11] - 0.2, -41, taxa=0.94, p=0.25, ent=1.5, sai=0.5)   # de volta à fonte, mais baixo
amb('fogo', h(513.1), h(515.7), -40, ent=0.4, sai=0.6, af=MEM)                     # a lembrança da sarça
# bloco 12: o mesmo deserto, anos depois · a fonte
amb('vento_deserto', A(104), A(108), -38, taxa=0.95, p=0.1, ent=0.8, sai=1.5); amb('fonte', pw(108, 'And') - 0.2, LIM[12] - 0.2, -37, p=0.2, ent=0.6, sai=0.6)
# bloco 13: as lembranças · Hagar na fonte · quem se sente invisível hoje, de noite
amb('projetor', pw(110, 'Not') - 0.1, A(111), -45, ent=0.3, sai=0.4); amb('fogo', pw(110, 'Not'), pw(110, 'Not', 2), -40, af=MEM, ent=0.3, sai=0.4)
amb('vento_deserto', pw(110, 'Not', 2), A(111), -42, taxa=1.2, af=MEM, ent=0.3, sai=0.4)
amb('fonte', A(111), pw(111, 'El') - 0.3, -39, taxa=0.94, p=0.25, ent=0.8, sai=0.5); amb('vento_deserto', A(111), pw(111, 'El') - 0.3, -45, ent=0.8, sai=0.5)
amb('grilos', A(112), pw(112, 'she') - 0.2, -47, ent=1.0, sai=0.8); amb('vento_deserto', pw(112, 'she') - 0.3, pw(112, 'And') + 0.2, -42, ent=0.6, sai=0.8)

# ------------------------------------------------------------------ efeitos
# 1) Os da lista das cenas (som.json: o instante vem da animação). REGRAS diz o que cada amostra vira; a variação de
#    altura e de lado roda numa lista por amostra, para dois passos ou duas pedras nunca soarem iguais.
VAR = [(1.0, -0.2), (0.92, 0.25), (1.08, -0.1), (0.86, 0.3), (1.13, 0.0), (0.96, -0.3), (1.04, 0.15)]
FORA = {'whoosh2', 'riser', 'tinido_a', 'sino_grave', 'vento_a', 'brisa', 'grilos', 'fogo', 'multidao', 'projetor', 'passaros'}   # genéricos e ambientes (refeitos acima)
SO = {      # amostras que só ficam nas frases listadas (o resto era enfeite): frase -> ajuste
    'ceu_abre': {26: dict(pk=-27), 28: dict(pk=-21), 40: dict(pk=-26), 59: dict(pk=-20), 66: dict(pk=-25), 78: dict(pk=-17), 107: dict(pk=-22), 108: dict(pk=-21), 112: dict(pk=-26)},
    'coracao': {65: dict(pk=-22), 71: dict(pk=-24), 106: dict(pk=-24)},
    'tambor': {19: dict(pk=-24), 43: dict(pk=-20), 85: dict(pk=-25)},
    'clamor': {18: dict(pk=-27, af=MEM), 50: dict(pk=-22)},
}
SEM_FRASE = {'baque': {58}, 'fogo_cai': {23}}       # 58: o malhar é o efeito novo · 23: a música abre sozinha
PEDRA = {3, 45, 69, 72, 110}                                          # passos em pedra (monte, colina); o resto é areia
N_DO_NOME = {23: 1, 28: 2, 41: 3, 50: 4, 67: 5, 80: 6, 111: 7}
conta, ordem = {}, {}


def frase_de(t):
    k = 0
    for i, s in enumerate(SEGS):
        if s[0] - 0.3 <= t: k = i
    return k


usados = {}
for c in T['SOM']:
    t, nome, vol = c[0], c[1], c[2] if len(c) > 2 else 0.4; d = c[3] if len(c) > 3 else None
    if LIM[10] <= t < LIM[11]: continue                                # o bloco 11 é o piloto, à mão, abaixo
    i = frase_de(t)
    if nome in FORA or i in SEM_FRASE.get(nome, ()): continue
    if (nome == 'agua' and d) or (nome == 'passos_terra' and d and d > 8): continue     # em laço: ambiente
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
    elif nome == 'passos_terra':
        nome = 'passos_pedra' if i in PEDRA else 'areia_passos'; o = dict(pk=-26, dur=d, rep=True, sai=0.3, ini=[0, 0.4, 0.9, 0.2][k % 4])
    elif nome == 'carimbo':       # a marca de cada nome: um degrau acima a cada nome
        n = N_DO_NOME.get(i); o = dict(taxa=2 ** ((n - 7) / 12), pk=-21, p=0.0) if n else dict(taxa=2 ** ((k % 4 - 3) / 12), pk=-27)
        lado = 0.0
    elif nome == 'pano':
        nome = ('pano', 'pano_veu')[k % 2]; o = dict(pk=pk - 2)
    elif nome == 'toque':
        o = dict(pk=pk - 5, taxa=[1.0, 1.06, 0.95, 1.03, 0.98][k % 5]); lado = 0.0
    elif nome in ('notificacao', 'sugada', 'gole', 'bufo_a'):
        o = dict(pk=pk - 3, taxa=1.0); lado = 0.0
    elif nome == 'tocha':
        o = dict(pk=pk - 4)
    elif nome in ('fogo_cai', 'baque', 'espada', 'pedras', 'ovelha', 'trompa_a', 'agarra'):
        o = dict(rev=0.15)
    arg = {**dict(pk=pk, taxa=taxa, p=lado, dur=d), **o}
    try:
        som(nome, t, **arg); usados[nome] = usados.get(nome, 0) + 1
    except StopIteration:
        print(f'  ! efeito {nome!r} não existe (t={t:.2f})')

# 2) Os de cada nome: a luz quando o nome em hebraico entra, cada vez numa altura; o sino só no sétimo
for i, n in N_DO_NOME.items():
    if n == 1: tn = pw(23, 'I')
    elif n == 7: tn = pw(111, 'El')
    else: tn = pw(i, 'El' if n == 2 else 'Jehovah')
    if n < 7: som('luz_surge', tn - 0.05, pk=-24, taxa=2 ** ((n - 5) / 12), ini=0.25, rev=0.4, sai=1.0, p=[-0.15, 0.15][n % 2])
som('sino_nome', pw(111, 'El') - 0.04, pk=-16, rev=0.3, sai=2.5); som('luz_surge', pw(111, 'El') + 0.05, pk=-24, taxa=0.8, rev=0.4, sai=1.0)

# 3) Os que a lista das cenas não tinha
som('lenha', A(72) + 0.5, pk=-24, p=-0.2); som('lenha', pw(72, 'Abraham') - 0.2, pk=-27, taxa=1.15, p=0.2)       # Isaque com a lenha nos ombros
som('ar_sobe', A(2) - 0.15, pk=-27, taxa=1.0, dur=0.9, sai=0.3); som('ar_sobe', A(3) - 0.15, pk=-28, taxa=1.15, dur=0.8, sai=0.3); som('ar_sobe', A(4) - 0.15, pk=-28, taxa=0.9, dur=0.9, sai=0.3)   # os três relances
som('ar_sobe', A(70) - 0.1, pk=-28, taxa=0.9, dur=1.2, sai=0.4)                                                # "Lembra do menino": a cena volta
som('areia_passos', A(105) + 0.2, pk=-25, taxa=0.9, p=0.15, sai=0.5)                                           # mandada embora

# 4) O bloco 11, como no piloto (tempos de lá, levados para cá por h)
som('ar_sobe', h(428.67), pk=-27, taxa=0.9, dur=1.3, sai=0.4)                            # "Antes dele": a cena volta no tempo
som('pano_veu', h(441.2), pk=-26, p=0.2)                                                 # Hagar aparece
som('areia_passos', h(442.3), pk=-25, taxa=1.1, dur=1.7, p=-0.2, sai=0.3)                # Sarai a leva até Abrão
som('coracao', h(447.4), pk=-22, taxa=0.92, sai=0.3)                                     # "engravidou"
som('baque', h(449.05), pk=-19, taxa=0.72, rev=0.2, af='lowpass=f=900')                  # "maltratou": um golpe surdo, sem violência
som('pano_veu', h(450.95), pk=-23, taxa=1.15, p=-0.1)                                    # ela vira e foge
som('areia_corrida', h(451.0), pk=-18, p=0.35, sai=0.5)                                  # a fuga
som('areia_passos', h(452.3), pk=-23, taxa=0.95, p=0.1, sai=0.5)                         # sozinha: passos cansados
som('areia_passos', h(455.3), pk=-25, taxa=0.88, ini=0.4, p=-0.15, sai=0.6)              # o caminho de Sur
som('ar_sobe', h(457.6), pk=-28, taxa=1.1, ini=0.8, sai=0.06)                            # a lembrança entra
som('clamor', h(462.68), pk=-26, af=MEM, sai=0.3)                                        # "Que beberemos?"
som('luz_surge', h(476.3), pk=-17, rev=0.35, sai=0.6)                                    # aparece o Anjo do Senhor
som('luz_surge', h(484.6), pk=-23, taxa=1.26, ini=0.5, rev=0.4, p=-0.2, sai=0.8)         # "Hagar": a luz responde, mais aguda
som('pano_veu', h(485.4), pk=-27, taxa=0.9, p=0.2)                                       # ela levanta o rosto
som('ar_sobe', h(498.55), pk=-24, taxa=0.8, sai=0.05)                                    # o fôlego antes do nome
som('sino_nome', T_TU - 0.04, pk=-15, rev=0.3, sai=2.5)                                  # "Tu és o Deus que me vê": o sino do nome
som('luz_surge', T_TU + 0.05, pk=-23, taxa=0.8, rev=0.4, sai=1.0)
som('tambor', pw(102, 'Seen') - 0.03, pk=-25, rev=0.2); som('tambor', pw(102, 'Heard') - 0.03, pk=-26, taxa=0.84, rev=0.2)   # as duas palavras da sarça, como lá
som('sino_nome', h(526.3), pk=-17, rev=0.35, sai=1.0)                                    # o nome de novo, baixo, para fechar

# ------------------------------------------------------------------ mixagem
sfx = BUS['sfx'] * db2(-3.0 * FALA)[:, None]              # efeitos e ambiente também cedem à voz, menos que a música
ambi = BUS['amb'] * db2(-4.0 * FALA)[:, None]
k = db2(Lv + 20)                                          # os níveis dos efeitos foram pensados para a voz em -20 dB RMS
fundo = MUS + (sfx + ambi) * k
CORTE = sys.argv[sys.argv.index('--corte') + 1] if '--corte' in sys.argv else None
if CORTE:
    trechos = []                                          # trechos seguidos viram um só (o cartão final continua a última fala)
    for a, b in json.load(open(CORTE, encoding='utf-8'))['trechos']:
        if trechos and abs(trechos[-1][1] - a) < 1e-6: trechos[-1][1] = b
        else: trechos.append([a, b])

    def cortar(x, xf, potencia):
        # cada trecho entra com meia fusão a mais em cada ponta; fusão de potência igual para o que não é a mesma onda dos dois lados
        h = int(xf * SR / 2); n = sum(int(round(b * SR)) - int(round(a * SR)) for a, b in trechos)
        y = np.zeros((n + 2 * h, x.shape[1])); pos = 0
        rampa = np.sin(np.linspace(0, np.pi / 2, 2 * h)) if potencia else np.linspace(0, 1, 2 * h)
        desce = np.cos(np.linspace(0, np.pi / 2, 2 * h)) if potencia else 1 - rampa
        for j, (a, b) in enumerate(trechos):
            i0, i1 = int(round(a * SR)), int(round(b * SR))
            e0 = max(i0 - h, 0) if j else i0; e1 = min(i1 + h, len(x)) if j < len(trechos) - 1 else min(i1, len(x))
            p = x[e0:e1].copy()
            if j: p[:2 * h] *= rampa[:, None]
            if j < len(trechos) - 1: p[-2 * h:] *= desce[:, None]
            y[pos + (e0 - i0) + h: pos + (e0 - i0) + h + len(p)] += p
            pos += i1 - i0
        return y[h:h + n]

    voz, fundo = cortar(voz, 0.03, False), cortar(fundo, 0.4, True)
    nome = os.path.basename(CORTE).replace('.corte.json', '')
    VIDEO, SAIDA = os.path.join(RAIZ, 'out', nome + '.mp4'), os.path.join(RAIZ, 'out', nome + '-som.mp4')
    print(f'corte: {len(trechos)} trechos, {DUR:.2f} -> {len(voz) / SR:.2f} s')
mix = voz + fundo
DUR_MIX = len(mix) / SR
mix[-int(0.5 * SR):] *= np.linspace(1, 0, int(0.5 * SR))[:, None]

# ------------------------------------------------------------------ o que saiu (para conferir sem ouvir)
print('efeitos: ' + ', '.join(f'{n} {v}' for n, v in sorted(usados.items(), key=lambda x: -x[1])))
F5 = fala > 0.5
for nome, secoes in pecas:
    lin = []
    for sn, a, b, _, _ in secoes:
        s = slice(int(a * SR), int(min(b, DUR) * SR)); f_ = F5[s]
        mf = dB(rms(MUS[s][f_])) - Lv if f_.sum() > SR * 0.3 else float('nan'); mp = dB(rms(MUS[s][~f_])) - Lv if (~f_).sum() > SR * 0.15 else float('nan')
        lin.append(f'{sn} {mf:+.0f}/{mp:+.0f}')
    print(f'  {nome}: ' + ' · '.join(lin))
for b in range(13):
    s = slice(int(LIM[b] * SR), int(min(LIM[b + 1], DUR) * SR))
    print(f'  bloco {b + 1}: música {dB(rms(MUS[s])) - Lv:+.1f} dB · efeitos {dB(rms(sfx[s] * k)) - Lv:+.1f} dB · ambiente {dB(rms(ambi[s] * k)) - Lv:+.1f} dB (em relação à voz)')

de = float(sys.argv[sys.argv.index('--de') + 1]) if '--de' in sys.argv else 0.0
ate = float(sys.argv[sys.argv.index('--ate') + 1]) if '--ate' in sys.argv else DUR_MIX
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
if '--so-audio' in sys.argv or de or ate < DUR_MIX:
    sai = SAIDA[:-4] + ('-trecho.m4a' if de or ate < DUR_MIX else '.m4a')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{de}', '-t', f'{ate - de}', '-i', wav, '-af', af, '-c:a', 'aac', '-b:a', '256k', sai], check=True)
else:
    sai = SAIDA
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', af, '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', sai], check=True)
print('->', os.path.relpath(sai, RAIZ))
