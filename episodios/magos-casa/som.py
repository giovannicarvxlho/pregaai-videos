#!/usr/bin/env python3
# Som do curto "A visita dos magos não é como você imagina", no molde do salmo-22-novo/som.py (o exemplo que o Giovanni
# mandou): a narração (já no vídeo, -14 LUFS, acelerada pelo build.sh), a música baixa sob a voz e subindo nas pausas, o
# som ambiente de cada lugar e os efeitos das cenas (som.json, lista SOM do scenes.js) da biblioteca assets/sons/.
#   node episodios/magos-casa/tempos_som.cjs     (efeitos das cenas -> som.json)
#   python episodios/magos-casa/som.py           (out/magos-casa.mp4 -> out/magos-casa-som.mp4)
#   --so-fundo   grava out/magos-casa-fundo.wav (só música, ambiente e efeitos, para conferir o nível)
#
# Nada aqui é gerado: a música é a trilha do nomes-de-deus (sons/ copiados de lá: hagar, gideao, final; a mesma partitura,
# em ré menor que abre em ré maior, o mesmo tema de quatro notas, a mesma orquestra de cordas, harpa, oud e duduk), presa
# aos tempos da narração como faz o musica.py: cada peça entra por baixo da anterior numa fusão longa (4 s) num ponto
# quieto das duas, sem pausa, sem fade de saída e sem virada. A chamada falada do cartão (episodios/_epoca/cta-voz) entra
# aqui, a 1,25x como a narração e no mesmo volume dela.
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


# ---- voz: a narração do vídeo + a chamada do cartão
voz = ler(VIDEO)[:N]
voz = np.pad(voz, ((0, N - len(voz)), (0, 0)))
fala = np.zeros(N)
for _, _, spans in D['SEGS']:
    for a, b in spans: fala[int(max(0, vt(a) - 0.1) * SR):int((vt(b) + 0.1) * SR)] = 1
rv = rms(voz[fala > 0.5])
T_CTA = vt(D['T_CTA'])
cta = ler(os.path.join(RAIZ, 'episodios', '_epoca', 'cta-voz', 'narration.mp3'), f'loudnorm=I=-14:TP=-1.5:LRA=11,aresample={SR},atempo={SP}')
ativo = np.abs(cta).max(1) > db(-40); cta *= rv / rms(cta[ativo])            # mesmo volume da narração enquanto fala
i0, i1 = np.argmax(ativo), len(ativo) - np.argmax(ativo[::-1])
FIM_CTA = T_CTA + i1 / SR
por(voz, cta, T_CTA)
fala[int((T_CTA - 0.15) * SR):int((FIM_CTA + 0.25) * SR)] = 1

# ---- música: (peça, início no vídeo, ponto da peça que cai nesse início, fim no vídeo); fusão de 4 s entre elas
XF = 4.0
# O gancho de 24/12/2026 encurtou o começo: "Primeiro," caía em 15,48 s da narração e agora cai mais cedo. As peças
# de depois andam o mesmo tanto para trás (DV, no tempo do vídeo), para cada tema continuar caindo na mesma cena.
DV = vt(15.48 - D['SEGS'][3][0])
TRILHA = [
    ('hagar', 0.0, 0.0, 44.0 - DV),        # pergunta, casa, fuga; a fusão cai em "sem_nome" (quase silêncio), nos três magos
    ('gideao', 40.0 - DV, 0.0, 99.5 - DV), # esconderijo, trigo (Herodes), queixa (o conselho), fogo (o segredo); sai na "paz"
    ('final', 95.5 - DV, 3.5, DUR),        # choro, de_novo...; "el_roi" abre em ré maior em "quem procurou Jesus de verdade",
]                                          # "invisivel" em "se você se sente longe de Deus", "convite" no cartão
mus = np.zeros((N, 2))
for k, (nome, t0, off, t1) in enumerate(TRILHA):
    x = ler(os.path.join(AQUI, 'sons', nome + '.mp3'))
    n = int((t1 - t0) * SR); y = x[int(off * SR):int(off * SR) + n].copy()
    y = y / rms(y) * rv * db(-11)
    ent = int((0.03 if k == 0 else XF) * SR); y[:ent] *= (0.5 - 0.5 * np.cos(np.pi * np.arange(ent) / ent))[:, None]
    if k < len(TRILHA) - 1:
        sai = int(XF * SR); y[-sai:] *= (0.5 + 0.5 * np.cos(np.pi * np.arange(sai) / sai))[:, None]
    por(mus, y, t0)
# trechos muito quietos das peças (o bordão de violoncelo do começo da hagar, o "sem_nome" quase mudo) sobem até 8 dB,
# para a cama nunca sumir debaixo de uma pausa curta da voz; o que já está no nível não muda
env = np.sqrt(suave(suave((mus ** 2).mean(1), 1.5), 1.5)) + 1e-9
mus *= np.clip(rv * db(-15) / env, 1, db(8))[:, None]
pausa = 1 - fala
g = db(-8) * fala + db(-1) * pausa                 # sob a voz ~ -19 dB da voz; nas pausas ~ -12 dB
g[int((FIM_CTA + 0.3) * SR):] = db(0)              # depois da chamada: a música cheia, fechando
g = suave(suave(g, 0.2), 0.2)            # solta rápido: a música respira até nas pausas curtas (a voz é acelerada)
mus *= g[:, None]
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

fundo = mus + amb + efx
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
print(f'mix {lufs(mix):.1f} LUFS · voz rms {20*np.log10(rv):.1f} dB · música sob a voz {20*np.log10(rms(mus[fala>0.5])+1e-9):.1f} dB · ambiente sob a voz {20*np.log10(rms(amb[fala>0.5])+1e-9):.1f} dB · pico {20*np.log10(pico):.1f} dB · chamada {T_CTA:.2f}-{FIM_CTA:.2f} s')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-',
                '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', SAIDA],
               input=mix.astype(np.float64).tobytes(), check=True)
print(SAIDA)
