#!/usr/bin/env python3
# Som do longo "Davi contra Golias", no molde do magos-casa/som.py (que segue o salmo-22-novo/som.py, o exemplo que o
# Giovanni mandou): a narração (já no vídeo, -14 LUFS), a música baixa sob a voz e subindo nas pausas, o som ambiente de
# cada lugar e os efeitos das cenas (som.json, lista SOM do scenes.js) da biblioteca assets/sons/.
#   node episodios/davi-golias-en/tempos_som.cjs     (efeitos das cenas -> som.json)
#   python episodios/davi-golias-en/som.py           (out/davi-golias.mp4 -> out/davi-golias-som.mp4)
#   --so-fundo   grava out/davi-golias-fundo.wav (só música, ambiente e efeitos, para conferir o nível)
#
# Nada aqui é gerado: a música é a partitura do nomes-de-deus (episodios/nomes-de-deus/sons: a mesma orquestra de cordas,
# harpa, oud e duduk, o mesmo tema de quatro notas), uma peça entrando por baixo da outra numa fusão longa (4 s), sem
# pausa, sem fade de saída no meio e sem virada. A chamada de 2027 já está na narração.
import json, os, subprocess, sys, zlib
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
EP = os.path.basename(AQUI)
SR = 48000
VIDEO = os.path.join(RAIZ, 'out', EP + '.mp4')
SAIDA = os.path.join(RAIZ, 'out', EP + '-som.mp4')
D = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SP = D['SPEED']; vt = lambda x: x / SP                 # tempo da narração -> tempo do vídeo
DUR = vt(D['DURATION'])
N = int(round(DUR * SR))
db = lambda d: 10 ** (d / 20)


def ler(p, af=''):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-vn', '-af', f'aresample={SR}' + (',' + af if af else ''), '-ac', '2', '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


def suave(x, seg):
    n = max(1, int(seg * SR)); c = np.cumsum(np.concatenate([[0.0], x]))
    a = np.clip(np.arange(len(x)) - n // 2, 0, len(x)); b = np.clip(a + n, 0, len(x))
    return (c[b] - c[a]) / np.maximum(b - a, 1)


def rms(x): return float(np.sqrt((x ** 2).mean()) + 1e-12)


def por(bus, x, t):
    a = int(round(t * SR))
    if a < 0: x, a = x[-a:], 0
    b = min(N, a + len(x))
    if b > a: bus[a:b] += x[:b - a]


# ---- voz: a narração do vídeo
voz = ler(VIDEO)[:N]
voz = np.pad(voz, ((0, N - len(voz)), (0, 0)))
fala = np.zeros(N)
for _, _, spans in D['SEGS']:
    for a, b in spans: fala[int(max(0, vt(a) - 0.1) * SR):int((vt(b) + 0.1) * SR)] = 1
rv = rms(voz[fala > 0.5])
FIM_CTA = vt(D['AUDIO_END'])

# instantes da animação (cenas/planos6.js): a pedra sai da atiradeira, acerta a testa, e o gigante bate no chão
T_SOLTA, T_PANCADA, T_CHAO = vt(377.98), vt(379.26), vt(384.26)
# arco do volume por cima do nível de sempre: (instante, dB), reta entre os pontos
ARCO = [(360.0, 0), (366.4, -3), (374.0, 0), (T_SOLTA, 3.5), (T_SOLTA + 0.1, 0), (T_CHAO - 0.1, 0), (T_CHAO, 4), (T_CHAO + 2.5, 2.5), (T_CHAO + 8, 1), (399, 0)]

# ---- música: (peça, início no vídeo, ponto da peça que cai nesse início, fim no vídeo); fusão de 4 s entre elas
XF = 4.0
ND = os.path.join(RAIZ, 'episodios', 'nomes-de-deus', 'sons')
TRILHA = [   # (peça, início no vídeo, ponto da peça nesse início, fim no vídeo)
    ('abertura', 0.0, 0.0, 50.0),       # o grito e o vale: pulso de tambor, oud, a promessa em suspenso
    ('gideao', 46.0, 0.0, 101.0),       # o gigante e o medo; o "fogo" (tremolo e tambor) cai em "Saul fica atônito"
    ('sarca', 97.0, 0.0, 153.3),        # o pastor no deserto (ney); "eu_sou" abre em ré maior no chifre de óleo
    ('espera', 149.3, 0.0, 183.0),      # Jessé manda o caçula; "el_shaddai" na madrugada da partida
    ('moria', 179.0, 0.0, 222.0),       # a subida ao acampamento, o peso; a tensão do "faca" na pergunta de Davi
    ('hagar', 218.0, 5.7, 249.0),       # Eliabe: a calma inquieta e a tensão da "fuga"
    ('hagar', 245.0, 48.4, 277.0),      # diante do rei: a fonte, o "ouviu" subindo (sai antes do silêncio da peça)
    ('hagar_nome', 273.0, 0.0, 296.5),  # o tema cheio ("deus_me_ve") no leão e no urso, "visto" na armadura
    ('sede', 292.5, 0.0, 321.0),        # a armadura que pesa, o alívio de tirar, o riacho
    ('batalha', 317.0, 0.0, 361.5),     # Golias vem; "jeova_nissi" abre depois de "a batalha é do Senhor"
    ('moria', 357.5, 21.5, 369.4),      # o fim da fala de Davi
    # o confronto, com arco: os tambores da "batalha" entram quando o gigante anda e crescem até a pedra sair da atiradeira
    # (o ataque de 11,58 s da peça cai no instante do arremesso); a música some com a pedra no ar; depois da pancada, só
    # um bordão baixo; quando o gigante bate no chão, a "vitoria" entra cheia (o ataque de 30,38 s da peça) e o tema
    # ("jeova_nissi") abre em "Davi derrubou o filisteu"
    ('batalha', T_SOLTA - 11.58, 0.0, T_SOLTA + 0.06, dict(ent=3.0, sai=0.14)),
    ('final', T_PANCADA + 0.05, 0.0, T_CHAO + 0.1, dict(ent=0.7, sai=0.25, db=-9)),
    ('batalha', T_CHAO - 0.02, 30.36, T_CHAO + 14.4, dict(ent=0.02, sai=2.0)),
    ('batalha', 395.4, 0.0, 414.6, dict(ent=2.5)),     # os filisteus fogem, o grito de guerra
    ('sarca', 410.6, 28.2, 438.0),      # Saul pergunta ("perguntas"); "eu_sou" quando Davi chega ao rei
    ('final', 434.0, 38.5, DUR),        # "el_roi" e o convite na chamada de 2027 e no cartão
]
mus = np.zeros((N, 2))
for k, (nome, t0, off, t1, *op) in enumerate(TRILHA):
    op = op[0] if op else {}
    x = ler(os.path.join(ND, nome + '.mp3'))
    n = int((t1 - t0) * SR); y = x[int(off * SR):int(off * SR) + n].copy(); y = np.pad(y, ((0, n - len(y)), (0, 0)))
    y = y / rms(y[np.abs(y).max(1) > 1e-4] if (np.abs(y).max(1) > 1e-4).any() else y) * rv * db(-11 + op.get('db', 0))
    ent = int(op.get('ent', 0.03 if k == 0 else XF) * SR); y[:ent] *= (0.5 - 0.5 * np.cos(np.pi * np.arange(ent) / ent))[:, None]
    if k < len(TRILHA) - 1:
        sai = int(op.get('sai', XF) * SR); y[-sai:] *= (0.5 + 0.5 * np.cos(np.pi * np.arange(sai) / sai))[:, None]
    por(mus, y, t0)
# trechos muito quietos das peças (o bordão de violoncelo do começo da hagar, o "sem_nome" quase mudo) sobem até 8 dB,
# para a cama nunca sumir debaixo de uma pausa curta da voz; o que já está no nível não muda
env = np.sqrt(suave(suave((mus ** 2).mean(1), 1.5), 1.5)) + 1e-9
sobe = np.clip(rv * db(-15) / env, 1, db(8)); sobe[int((T_SOLTA - 1) * SR):int((T_CHAO + 1) * SR)] = 1     # no confronto vale o arco, não o nivelador
mus *= suave(sobe, 0.5)[:, None]
pausa = 1 - fala
g = db(-8) * fala + db(-1) * pausa                 # sob a voz ~ -19 dB da voz; nas pausas ~ -12 dB
g[int((FIM_CTA + 0.3) * SR):] = db(0)              # depois da fala: a música cheia, fechando
g = suave(suave(g, 0.35), 0.35)
mus *= g[:, None]
mus *= db(np.interp(np.arange(N) / SR, [vt(t) if t > 300 and t == int(t) else t for t, _ in ARCO], [d for _, d in ARCO]))[:, None]
fo = int(2.5 * SR); mus[-fo:] *= np.linspace(1, 0, fo)[:, None]

# ---- ambiente e efeitos (lista SOM das cenas). Cada efeito ganha um lado e uma altura próprios, fixos pelo nome e pelo
# instante (o mesmo passo não soa igual duas vezes); o ambiente fica no centro, largo, bem abaixo da voz.
amb = np.zeros((N, 2)); efx = np.zeros((N, 2)); cache = {}
def carregar(nome, taxa=1.0):
    k = (nome, round(taxa, 3))
    if k not in cache:
        p = os.path.join(RAIZ, 'assets', 'sons', nome + '.mp3')
        if not os.path.exists(p): cache[k] = None
        else: cache[k] = ler(p, f'asetrate={SR * taxa:.1f},aresample={SR}' if taxa != 1.0 else '')
    return cache[k]
def pan(x, p):
    a = (p + 1) * np.pi / 4
    return x * np.array([np.cos(a), np.sin(a)]) * np.sqrt(2)
faltou = set()
for t, nome, vol, *dur in D['SOM']:
    t = vt(t)
    h = zlib.crc32(f'{nome}{t:.2f}'.encode())
    if dur:
        x = carregar(nome)
        if x is None: faltou.add(nome); continue
        d = vt(dur[0]); n = int(d * SR)
        reps = int(np.ceil(n / len(x))) + 1; y = np.concatenate([x] * reps)[:n].copy()
        y = y / rms(y) * rv * db(-24) * (vol / 0.3)
        k = min(len(y) // 3, int(0.6 * SR)); y[:k] *= np.linspace(0, 1, k)[:, None]; y[-k:] *= np.linspace(1, 0, k)[:, None]
        por(amb, y, t)
    else:
        taxa = 0.92 + 0.16 * ((h >> 8) % 100) / 99           # altura: de 8% mais grave a 8% mais agudo
        x = carregar(nome, taxa)
        if x is None: faltou.add(nome); continue
        x = x / (np.abs(x).max() + 1e-9)
        p = ((h % 9) - 4) / 6                                # lado: de -0,67 (esquerda) a +0,67 (direita)
        por(efx, pan(x, p) * vol * rv * 2.2, t)
if faltou: print('  ! efeitos que não existem em assets/sons:', ', '.join(sorted(faltou)))
amb *= (db(-3) * fala + pausa)[:, None]                  # o ambiente abre espaço para a voz

# Só a trilha (Giovanni, 22/12/2026: "tirar os efeitos sonoros, deixe apenas a trilha sonora"). --com-efeitos traz de volta.
fundo = mus + amb + efx if '--com-efeitos' in sys.argv else mus
if '--so-fundo' in sys.argv:
    out = os.path.join(RAIZ, 'out', EP + '-fundo.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', out], input=fundo.astype(np.float64).tobytes(), check=True)
    print(out)
mix = voz + fundo
# volume final: -14 LUFS, pico em -1,2 dBFS (como no herodes-dois-anos/som.py); o limitador só age nos picos
def lufs(x):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'], input=x.astype(np.float64).tobytes(), capture_output=True)
    t = r.stderr.decode(); t = t[t.rfind('Summary:'):]
    return float(t.split('I:')[1].split('LUFS')[0])
def limitar(x, teto=-1.2, solta=0.08):
    h = SR // 1000; n = len(x) // h; pk = np.abs(x[:n * h]).reshape(n, h, 2).max((1, 2))
    g_ = np.minimum(1, db(teto) / np.maximum(pk, 1e-9)); g_ = np.minimum.reduce([np.roll(g_, s_) for s_ in range(-4, 2)])
    o = np.empty_like(g_); y = 1.0; ks = np.exp(-1 / (solta * 1000))
    for i, a_ in enumerate(g_):
        y = a_ if a_ < y else ks * y + (1 - ks) * a_; o[i] = y
    gg = np.interp(np.arange(len(x)) / SR, (np.arange(n) + 0.5) / 1000, o)
    return np.clip(x * gg[:, None], -db(teto), db(teto))
mix = limitar(mix * db(-14.0 - lufs(mix)))
pico = np.abs(mix).max()
print(f'mix {lufs(mix):.1f} LUFS · voz rms {20*np.log10(rv):.1f} dB · música sob a voz {20*np.log10(rms(mus[fala>0.5])+1e-9):.1f} dB · ambiente sob a voz {20*np.log10(rms(amb[fala>0.5])+1e-9):.1f} dB · pico {20*np.log10(pico):.1f} dB')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-',
                '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', SAIDA],
               input=mix.astype(np.float64).tobytes(), check=True)
print(SAIDA)
