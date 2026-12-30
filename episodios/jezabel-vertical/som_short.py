"""Som do Short: a voz cortada nos trechos do corte.json e a trilha do Giovanni contínua por baixo, sem emenda a cada corte.

A trilha sai da mixagem dele menos a voz limpa (as duas batem amostra a amostra, ganho 1,000).
    python3 som_short.py <mixagem.wav> <voz-limpa.wav> <mapa.corte.json> <saida-com.wav> <saida-sem.wav>
Os wav são estéreo, 48 kHz, 32 bits float. A abertura usa o mesmo trecho dele; o resto usa um pedaço só da trilha,
alinhado para acabar no mesmo lugar em que ele a tirou (depois de "ninguém a sepultará").
"""
import json, sys
import numpy as np
import scipy.io.wavfile as w

PAUSA, EXTRA = 27.73, 3.0          # a pausa que ele abriu na edição
ABERTURA_FIM = 27.35               # fim de "Essa é a história de Jezabel."
FIM_ORIGEM, FRASE_FIM = 422.6, 85  # onde a trilha dele acaba; última frase com música no Short
FUSAO = 1.2

mixf, vozf, mapaf, com, sem = sys.argv[1:]
sr, m = w.read(mixf)
_, v = w.read(vozf)
k, e = int(PAUSA * sr), int(EXTRA * sr)
va = np.zeros_like(m)
va[:k] = v[:k]
n = min(len(v) - k, len(m) - k - e)
va[k + e:k + e + n] = v[k:k + n]
mus = m - va

mapa = json.load(open(mapaf))
fala, cartao = mapa['trechos'][:-1], mapa['trechos'][-1]
total = int(round((sum(b - a for a, b in fala) + cartao[1] - cartao[0]) * sr))
voz = np.zeros((total, 2), 'float32')
p, fim_musica, f = 0.0, None, int(0.015 * sr)
for a, b in fala:
    x = va[int(a * sr):int(b * sr)].copy()
    r = np.linspace(0, 1, f)[:, None]
    x[:f] *= r
    x[-f:] *= r[::-1]
    i = int(p * sr)
    voz[i:i + len(x)] += x[:total - i]
    if a < FIM_ORIGEM - 10 and b > 409:
        fim_musica = p + b - a
    p += b - a

trilha = np.zeros_like(voz)
g = int(FUSAO * sr)
sobe = np.sqrt(np.linspace(0, 1, g))[:, None]
ia = int(ABERTURA_FIM * sr)
trilha[:ia + g] += mus[:ia + g]
trilha[ia:ia + g] *= sobe[::-1]
d = FIM_ORIGEM - fim_musica        # tempo da origem = tempo do Short + d
fimi = int((fim_musica + 0.8) * sr)
leito = mus[ia + int(d * sr):fimi + int(d * sr)].copy()
leito[:g] *= sobe
c = int(1.5 * sr)
leito[-c:] *= np.linspace(1, 0, c)[:, None]
trilha[ia:ia + len(leito)] += leito
print(f'total {total / sr:.2f} s, trilha da origem {ABERTURA_FIM + d:.1f} a {fimi / sr + d:.1f} s, acaba em {fimi / sr:.1f} s; pico {abs(voz + trilha).max():.2f}')
w.write(com, sr, np.clip(voz + trilha, -0.99, 0.99).astype('float32'))
w.write(sem, sr, voz)
