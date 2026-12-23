#!/usr/bin/env python3
# Narração com respiros do curto "Belém: a cidade pequena" (estilo do traço, 2026-12-21).
# O narration.mp3 e o narration.tempos.json da pasta são os aprovados e não mudam: este script monta uma cópia em
# out/belem-decreto-en/voz/ com os respiros entre os blocos (tools/respiro.py, o mesmo dos longos) e os tempos deslocados.
# O data.js do episódio está nesses tempos (com os respiros); o som.py lê a voz dessa cópia.
#   python3 episodios/belem-decreto-en/voz.py            monta a cópia com os respiros
#   python3 episodios/belem-decreto-en/voz.py --tempos   e refaz os tempos do SEGS do data.js (tools/tempos.py sem --novo)
# Não rode tools/tempos.py direto na pasta do episódio: ele leria a narração sem os respiros.
import json, os, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
V = os.path.join(RAIZ, 'out', 'belem-decreto-en', 'voz'); P = os.path.join(V, 'partes')
PY = sys.executable
# frase (linha do narracao.txt, a partir de 0) -> segundos de silêncio depois dela, no tempo da narração
# (a 1,25x, de 0,64 a 0,96 s no vídeo). O primeiro fecha a abertura em trailer, depois de "Belém.".
RESPIROS = {10: 1.2, 18: 1.0, 19: 0.8, 20: 1.0, 23: 1.0, 27: 0.8, 29: 1.0, 31: 1.2, 32: 1.0, 33: 1.0, 34: 0.8,
            37: 1.2, 38: 0.8, 39: 1.0, 41: 1.0, 43: 1.0, 46: 1.2, 47: 0.8}

linhas = [l for l in open(os.path.join(AQUI, 'narracao.txt'), encoding='utf-8').read().split('\n') if l.strip()]
os.makedirs(P, exist_ok=True)
shutil.rmtree(os.path.join(P, 'crua'), ignore_errors=True)
shutil.copy2(os.path.join(AQUI, 'narration.mp3'), os.path.join(P, '01.mp3'))
shutil.copy2(os.path.join(AQUI, 'narration.tempos.json'), os.path.join(P, '01.tempos.json'))
# o trecho leva a quebra de linha da frase anterior, para aparecer uma vez só no texto
lista = [[('\n' if i else '') + linhas[i], s] for i, s in sorted(RESPIROS.items())]
json.dump({'01': lista}, open(os.path.join(P, 'respiros.json'), 'w', encoding='utf-8'), ensure_ascii=False)
subprocess.run([PY, os.path.join(RAIZ, 'tools', 'respiro.py'), V], check=True)
shutil.copy2(os.path.join(P, '01.mp3'), os.path.join(V, 'narration.mp3'))
shutil.copy2(os.path.join(P, '01.tempos.json'), os.path.join(V, 'narration.tempos.json'))
shutil.copy2(os.path.join(AQUI, 'narracao.txt'), os.path.join(V, 'narracao.txt'))
print(f'{os.path.relpath(V, RAIZ)}: {len(RESPIROS)} respiros, {sum(RESPIROS.values()):.1f} s a mais na narração')
if '--tempos' in sys.argv:
    shutil.copy2(os.path.join(AQUI, 'data.js'), os.path.join(V, 'data.js'))
    subprocess.run([PY, os.path.join(RAIZ, 'tools', 'tempos.py'), V], check=True)
    shutil.copy2(os.path.join(V, 'data.js'), os.path.join(AQUI, 'data.js'))
