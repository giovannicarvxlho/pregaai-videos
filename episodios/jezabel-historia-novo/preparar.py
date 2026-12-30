#!/usr/bin/env python3
# Monta a narração da Jezabel no estilo novo a partir do que já existe, sem regravar nada além de uma frase:
#   1. partes 1 a 8 do episodios/jezabel-historia (a narração de 29/11/2026), com três edições aprovadas em 28/12/2026:
#      - abertura: saem "Voltaram e contaram ao novo rei." e "E ele respondeu... Mais de dez anos antes."; entra a frase
#        de gancho/ (gravada pelo narrar.py com a mesma voz e os mesmos ajustes);
#      - meio: sai a chamada do app ("E, antes de eu contar quanto..." e "O link tá na descrição.");
#      - fecho: termina em "Deus viu."
#      - em 30/12/2026 saíram os rótulos "Primeira cena." a "Quarta cena. A da janela."
#   2. parte 9: a chamada de 2027 do davi-golias (partes/09), no mesmo volume;
#   3. junta (juntar.py), tira os tempos (tempos.py --novo --longo) e abre as pausas da animação;
#   4. mede a boca (BOCA) na própria voz.
#   python3 episodios/jezabel-historia-novo/preparar.py        (numpy e ffmpeg)
import json, os, re, shutil, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); EPS = os.path.dirname(AQUI); RAIZ = os.path.dirname(EPS)
ORIG, DAVI = os.path.join(EPS, 'jezabel-historia', 'partes'), os.path.join(EPS, 'davi-golias', 'partes')
PARTES = os.path.join(AQUI, 'partes'); SR = 44100
R = int(0.01 * SR)


def ler(p):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']), np.float32).astype(np.float64)


def gravar(p, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', p], input=x.astype(np.float32).tobytes(), check=True)


def lufs(x):
    p = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True)
    return float(p.stderr.decode().split('I:')[-1].split('LUFS')[0])


def voz(base):
    """(amostras, letras, início de cada letra, fim de cada letra)"""
    j = json.load(open(base + '.tempos.json', encoding='utf-8')); a = j['alinhamento']
    return ler(base + '.mp3'), list(a['characters']), list(a['character_start_times_seconds']), list(a['character_end_times_seconds'])


def trocar(v, sai, entra=None, pausa=None):
    """Tira o trecho de texto `sai` da voz v; no lugar, a voz `entra` (já no volume certo). Os cortes caem no meio dos silêncios."""
    x, c, a, b = v; txt = ''.join(c)
    i0 = txt.index(sai); i1 = i0 + len(sai)
    while i1 < len(c) and c[i1].isspace(): i1 += 1
    ult = max(k for k in range(i0) if c[k].isalnum())
    t0 = (b[ult] + a[i0]) / 2                                     # fim do que fica antes
    dep = i1 < len(c)
    if dep:
        ant = max(k for k in range(i1) if c[k].isalnum()); t1 = (b[ant] + a[i1]) / 2
    cab = x[:int(t0 * SR)].copy(); cab[-R:] *= np.linspace(1, 0, R)
    C, A, B, pedacos, t = c[:i0], a[:i0], b[:i0], [cab], len(cab) / SR
    if entra:
        y, ec, ea, eb = entra; le = [k for k in range(len(ec)) if ec[k].isalnum()]
        n0, n1 = max(0, ea[le[0]] - 0.04), eb[le[-1]] + 0.16
        fr = y[int(n0 * SR):int(n1 * SR)].copy(); fr[:R] *= np.linspace(0, 1, R); fr[-R:] *= np.linspace(1, 0, R)
        ini = max(0.0, a[i0] - t0 - 0.04)                         # a frase nova começa onde a antiga começava
        pedacos += [np.zeros(int(ini * SR)), fr]; d = t + ini - n0
        fk = max(le) + 2
        C = C + ec[:fk] + ['\n']; A = A + [p + d for p in ea[:fk]] + [eb[le[-1]] + d]; B = B + [p + d for p in eb[:fk]] + [eb[le[-1]] + d]
        t += len(pedacos[-2]) / SR + len(fr) / SR
        if pausa: pedacos.append(np.zeros(int(pausa * SR))); t += int(pausa * SR) / SR
    if dep:
        cau = x[int(t1 * SR):].copy(); cau[:R] *= np.linspace(0, 1, R); pedacos.append(cau); d = t - int(t1 * SR) / SR
        C, A, B = C + c[i1:], A + [p + d for p in a[i1:]], B + [p + d for p in b[i1:]]
    return np.concatenate(pedacos), C, A, B


def sem_comeco(v, sai):
    """Tira a frase que abre a parte (o rótulo "Primeira cena."), cortando no meio do silêncio que vem depois dela."""
    x, c, a, b = v; txt = ''.join(c); assert txt.lstrip().startswith(sai), sai
    i1 = txt.index(sai) + len(sai)
    while c[i1].isspace(): i1 += 1
    ant = max(k for k in range(i1) if c[k].isalnum()); t = max((b[ant] + a[i1]) / 2, a[i1] - 0.22); n = int(t * SR)
    y = x[n:].copy(); y[:R] *= np.linspace(0, 1, R)
    return y, c[i1:], [p - n / SR for p in a[i1:]], [p - n / SR for p in b[i1:]]


os.makedirs(PARTES, exist_ok=True)
partes = [voz(os.path.join(ORIG, f'{k:02d}')) for k in range(1, 9)]
ref = lufs(np.concatenate([p[0] for p in partes[:3]]))
nova = voz(os.path.join(AQUI, 'gancho', 'narration')); nova = (nova[0] * 10 ** ((lufs(partes[0][0]) - lufs(np.concatenate([nova[0]] * 3))) / 20), *nova[1:])
partes[0] = trocar(partes[0], 'Voltaram e contaram ao novo rei.\nE ele respondeu que aquilo já tinha sido anunciado. Por um profeta. Mais de dez anos antes.', nova, 0.34)
partes[5] = trocar(partes[5], 'E, antes de eu contar quanto: se você quer estudar a Bíblia com um plano feito sob medida pra você, o Prega aí monta o seu.\nO link tá na descrição.')
partes[7] = trocar(partes[7], 'E a sentença de Acabe?\nEle entrou numa batalha disfarçado. E o inimigo tinha ordem de atacar só o rei.\nO que aconteceu com ele tá no vídeo que aparece agora na tela.')
# os rótulos das cenas saem (Giovanni, 30/12/2026)
for k, r in ((2, 'Primeira cena.'), (3, 'Segunda cena.'), (4, 'Terceira cena.'), (6, 'Quarta cena. A da janela.')): partes[k] = sem_comeco(partes[k], r)
cta = voz(os.path.join(DAVI, '09')); partes.append((cta[0] * 10 ** ((ref - lufs(cta[0])) / 20), *cta[1:]))
textos = []
for k, (x, c, a, b) in enumerate(partes, 1):
    txt = ''.join(c); assert len(c) == len(a) == len(b) and all(q >= p - 1e-6 for p, q in zip(a, a[1:])), k
    gravar(os.path.join(PARTES, f'{k:02d}.mp3'), x)
    json.dump({'texto': txt, 'alinhamento': {'characters': c, 'character_start_times_seconds': [round(p, 3) for p in a], 'character_end_times_seconds': [round(p, 3) for p in b]}},
              open(os.path.join(PARTES, f'{k:02d}.tempos.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    textos.append('\n'.join(l.strip() for l in txt.strip().split('\n')))
open(os.path.join(AQUI, 'narracao.txt'), 'w', encoding='utf-8').write('\n---\n'.join(textos) + '\n')

subprocess.run([sys.executable, os.path.join(RAIZ, 'tools', 'juntar.py'), AQUI], check=True)
dj = os.path.join(AQUI, 'data.js')
if os.path.exists(dj): os.remove(dj)
subprocess.run([sys.executable, os.path.join(RAIZ, 'tools', 'tempos.py'), AQUI, '--novo', '--longo'], check=True)

# pausas da animação, pela frase (começo do texto): segundos de silêncio depois dela
PAUSAS = {'Elias orou. E o fogo': 0.9, 'E a última linha:': 0.9, 'O rei deu meia-volta': 0.7, 'E eles jogaram.': 2.1, 'Foram sepultar. E só': 0.6, 'Se fizeram uma injustiça': 0.9}
linhas = open(dj, encoding='utf-8').read().split('\n')
segs = [i for i, l in enumerate(linhas) if l.strip().startswith('[') and "'" in l]
texto = lambda l: l[l.index("'") + 1:l.rindex("'")].replace(' | ', ' ')
num0 = lambda l: [float(v) for v in re.match(r'\s*\[([\d.]+),\s*([\d.]+)', l).groups()]
cortes = []
for ini, p in PAUSAS.items():
    k = next(k for k, i in enumerate(segs) if texto(linhas[i]).startswith(ini))
    cortes.append(((num0(linhas[segs[k]])[1] + num0(linhas[segs[k + 1]])[0]) / 2, p, k))
cortes.sort()
desloca = lambda v: v + sum(p for c, p, _ in cortes if v > c)
x = ler(os.path.join(AQUI, 'narration.mp3')); ped, ult = [], 0
for c, p, _ in cortes:
    ped += [x[ult:int(c * SR)], np.zeros(int(p * SR))]; ult = int(c * SR)
y = np.concatenate(ped + [x[ult:]]); gravar(os.path.join(AQUI, 'narration.mp3'), y)
num = lambda m: f'{desloca(float(m.group(0))):.2f}'
for n, l in enumerate(linhas):
    if n in segs:
        i, j = l.index("'"), l.rindex("'")
        linhas[n] = re.sub(r'\d+\.\d+', num, l[:i]) + l[i:j + 1] + re.sub(r'\d+\.\d+', num, l[j + 1:])
    elif l.startswith('const AUDIO_END'): linhas[n] = re.sub(r'\d+\.\d+', num, l, count=1)
src = '\n'.join(linhas)
fim = float(re.search(r'AUDIO_END = ([\d.]+)', src).group(1))
src = re.sub(r'const DURATION = [\d.]+;.*', f'const DURATION = {fim + 5.7:.2f}; // fala + 5,7 s do cartão final', src)

# boca: energia da voz (150 a 3800 Hz) a cada 1/30 s, de 0 a 9
m = 1 << (len(y) - 1).bit_length(); Y = np.fft.rfft(y, m); fr = np.fft.rfftfreq(m, 1 / SR)
z = np.fft.irfft(Y * ((fr > 150) & (fr < 3800)), m)[:len(y)]; h = SR // 30
e = np.sqrt((z[:len(z) // h * h] ** 2).reshape(-1, h).mean(1)); e = np.clip((e / np.percentile(e[e > 0], 96) - 0.10) / 0.75, 0, 1)
src = src.rstrip() + ("\n\n// ---- preparar.py (não edite à mão daqui para baixo)\n// Sem o banner do app durante o vídeo (regra de 30/11/2026).\nconst CTA_CICLO = false;\n"
        "// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
        "// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + ''.join(str(int(round(v * 9))) for v in e) + "';\n")
open(dj, 'w', encoding='utf-8').write(src)
print(f'narração: {len(y) / SR:.2f} s; pausas depois das frases {[k for *_, k in cortes]}')
