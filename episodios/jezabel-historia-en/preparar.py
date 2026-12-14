#!/usr/bin/env python3
# Versão em inglês (cópia de episodios/jezabel-historia/preparar.py). Prepara a narração deste longo a partir das partes da ElevenLabs (partes/NN.mp3 e .tempos.json):
#   1. junta as partes (tools/juntar.py) e cria o data.js com o tempo de cada palavra (tools/tempos.py --novo --longo);
#   2. insere pausas depois de algumas frases, para a animação ter tempo (o fogo, as pedras, a flecha, a queda),
#      e desloca os tempos do data.js;
#   3. mede a abertura da boca na própria voz (BOCA), que as cenas usam para quem fala mexer a boca no ritmo certo.
#   python3 episodios/jezabel-historia-en/preparar.py        (numpy e ffmpeg)
# Refaça sempre por aqui: rodar o tempos.py sozinho apaga as pausas e a BOCA do data.js.
import os, re, subprocess, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
SR = 44100
# frase (índice do SEGS) -> segundos de silêncio depois dela
PAUSAS = {
    21: 0.9,   # o fogo cai e queima tudo
    49: 0.9,   # levam Nabote para fora da cidade
    72: 0.7,   # a flecha atravessou o coração
    85: 1.6,   # "E eles jogaram.": a queda
    89: 0.6,   # só acharam o crânio, os pés e as mãos
    96: 0.9,   # "Deus viu.", antes da chamada para o vídeo de Acabe
}
# A parte 09 (frases 100 a 102) é só do curto 1: a ponte para o longo e o app (aprovadas pelo Giovanni em 2026-11-29).
# Ela entra 9 s depois da última fala do longo, 3 s depois do fim do cartão final dele: o build.sh e o som.py param no
# DURATION, então o longo não muda. O curto pega essas frases pelo corte.json.
FIM_LONGO = 99

subprocess.run([sys.executable, os.path.join(RAIZ, 'tools', 'juntar.py'), AQUI], check=True)
if os.path.exists(os.path.join(AQUI, 'data.js')):
    os.remove(os.path.join(AQUI, 'data.js'))  # o tempos.py --novo não sobrescreve
subprocess.run([sys.executable, os.path.join(RAIZ, 'tools', 'tempos.py'), AQUI, '--novo', '--longo'], check=True)

dj = os.path.join(AQUI, 'data.js')
src = open(dj, encoding='utf-8').read()
linhas = src.split('\n')
segs = [i for i, l in enumerate(linhas) if l.strip().startswith('[') and "'" in l]
tem_curto = len(segs) > FIM_LONGO + 1
ini_de = lambda k: float(re.match(r'\s*\[([\d.]+)', linhas[segs[k]]).group(1))
fim_de = lambda k: float(re.match(r'\s*\[([\d.]+),\s*([\d.]+)', linhas[segs[k]]).group(2))
# Espaço entre o fim de uma parte dos curtos e o começo da seguinte, o mesmo do data.js em português (lá as partes
# 10 a 14 foram coladas à mão depois): o cartão final de cada curto cabe antes da parte seguinte.
VAOS = {FIM_LONGO: 9.0, 102: 12.0, 126: 15.24, 127: 13.28, 129: 13.15, 131: 8.48}
if tem_curto:
    for k, v in VAOS.items():
        if k + 1 < len(segs): PAUSAS[k] = round(fim_de(k) + v - ini_de(k + 1), 2)
fins = {k: fim_de(k) for k in PAUSAS}
# corte no meio do silêncio entre a frase e a seguinte
cortes = []
for k, p in sorted(PAUSAS.items()):
    ini_prox = float(re.match(r'\s*\[([\d.]+)', linhas[segs[k + 1]]).group(1))
    cortes.append(((fins[k] + ini_prox) / 2, p))


def desloca(v):
    return v + sum(p for c, p in cortes if v > c)


raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', os.path.join(AQUI, 'narration.mp3'), '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'])
x = np.frombuffer(raw, np.float32).astype(np.float64)
pedacos, ult, f = [], 0, int(0.02 * SR)
for c, p in cortes:
    k = int(c * SR)
    a = x[ult:k].copy()
    pedacos += [a, np.zeros(int(p * SR))]
    ult = k
pedacos.append(x[ult:])
y = np.concatenate(pedacos)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '192k',
                os.path.join(AQUI, 'narration.mp3')], input=y.astype(np.float32).tobytes(), check=True)

num = lambda m: f'{desloca(float(m.group(0))):.2f}'
out = []
for l in linhas:
    s = l.strip()
    if s.startswith('[') and "'" in l:
        i, j = l.index("'"), l.rindex("'")
        l = re.sub(r'\d+\.\d+', num, l[:i]) + l[i:j + 1] + re.sub(r'\d+\.\d+', num, l[j + 1:])
    elif l.startswith('const AUDIO_END') or l.startswith('const DURATION'):
        l = re.sub(r'\d+\.\d+', num, l, count=1)
    out.append(l)
src = '\n'.join(out)
src = src.replace('// Narração da ElevenLabs.', '// Narração da ElevenLabs, com pausas inseridas pelo preparar.py (' +
                  ', '.join(f'{p:.1f} s depois da frase {k}'.replace('.', ',', 1) for k, p in sorted(PAUSAS.items())) + ').', 1)
if tem_curto:
    # AUDIO_END é o fim da fala do longo, não o da parte 09
    src = re.sub(r'const AUDIO_END = [\d.]+;', f'const AUDIO_END = {desloca(fim_de(FIM_LONGO)):.2f}; // fim da fala do longo (frase {FIM_LONGO}); as frases {FIM_LONGO + 1} em diante são só do curto 1', src, count=1)
    d = lambda k, f: f'{desloca(f(k)):.2f}'
    src += ("\n// Curtos (frases depois do fim do longo, nos mesmos índices e com os mesmos vãos da versão em português; preparar.py).\n"
            f"const CURTO_FIM = {d(102, fim_de)};\nconst CURTO2_INI = {d(103, ini_de)};\nconst CURTO2_FIM = {d(126, fim_de)};\n"
            f"const PLANO_INI = {d(127, ini_de)};\nconst PLANO_FIM = {d(127, fim_de)};\nconst GANCHO_INI = {d(128, ini_de)};\nconst GANCHO_FIM = {d(129, fim_de)};\n"
            f"const CURTO3_INI = {d(130, ini_de)};\nconst CURTO3_FIM = {d(131, fim_de)};\nconst CURTO3B_INI = {d(132, ini_de)};\nconst CURTO3B_FIM = {d(133, fim_de)};\n")
# cartão final: ~5,7 s depois da fala (referência dos curtos e do nascimento)
src = re.sub(r'const DURATION = [\d.]+;.*', lambda m: f'const DURATION = {desloca(0) + float(re.search(r"AUDIO_END = ([\d.]+)", src).group(1)) + 6.0:.2f}; // fala + cartão final', src)

# boca: energia da voz (150 a 3800 Hz) a cada 1/30 s, de 0 a 9
m = 1 << (len(y) - 1).bit_length(); Y = np.fft.rfft(y, m); fr = np.fft.rfftfreq(m, 1 / SR)
z = np.fft.irfft(Y * ((fr > 150) & (fr < 3800)), m)[:len(y)]; h = SR // 30
e = np.sqrt((z[:len(z) // h * h] ** 2).reshape(-1, h).mean(1))
# a escala da boca sai só da fala do longo, para a parte 09 do curto não mudar a boca do longo
ref = e[:int(float(re.search(r"const DURATION = ([\d.]+)", src).group(1)) * 30)] if tem_curto else e
e = np.clip((e / np.percentile(ref[ref > 0], 96) - 0.10) / 0.75, 0, 1)
src += "\n// Este episódio usa o boneco articulado e as peças do boneco-lib.js.\nconst BONECO = true;\n"
src += "\n// Sem banner do app durante o vídeo (pedido do Giovanni em 2026-11-30; antes, a cada 30 s).\nconst CTA_CICLO = false;\n"
# ciclos do banner empurrados para fora dos picos (o título, a flecha, a queda, o "Deus viu"); o de 270 s vai para cima
# da chamada falada do app. Só no vídeo inteiro.
src += "// Ciclos do banner empurrados para fora dos momentos de pico (lib.js, ctaFase): { ciclo: segundos }.\nconst CTA_ADIA = { 1: 3.5, 9: 12.5, 11: 7.5, 13: 10.5, 15: 7.0 };\n"
src += "\n// Abertura da boca (0 a 9) a cada 1/30 s, medida na própria narração: quem fala mexe a boca no ritmo da voz.\nconst BOCA = '" + ''.join(str(int(round(v * 9))) for v in e) + "';\n"
open(dj, 'w', encoding='utf-8').write(src)
print(f'narração com pausas: {len(y) / SR:.2f} s; BOCA: {len(e)} quadros')
