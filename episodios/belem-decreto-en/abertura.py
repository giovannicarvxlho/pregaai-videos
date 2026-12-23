#!/usr/bin/env python3
# Junta a abertura falada (abertura/, gerada depois: "Why was Jesus born in Bethlehem? Mary didn't even live there.")
# com a narração do corpo (corpo/, a tradução linha a linha do português) em narration.mp3 + narration.tempos.json.
# A abertura entra no começo da frase 0, para os índices das frases (e as cenas) continuarem os do português.
#   python3 episodios/belem-decreto-en/abertura.py   (depois: voz.py --tempos e boca.py)
import json, os, subprocess
AQUI = os.path.dirname(os.path.abspath(__file__))
PAUSA = 0.30   # silêncio entre a abertura e a primeira fala do corpo (s)
le = lambda p: json.load(open(os.path.join(AQUI, p, 'narration.tempos.json'), encoding='utf-8'))
A, B = le('abertura'), le('corpo')
a, b = A['alinhamento'], B['alinhamento']
dur_a = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(AQUI, 'abertura', 'narration.mp3')]))
fim_a = min(dur_a, a['character_end_times_seconds'][-1] + 0.05)   # corta o silêncio do fim da abertura
d = fim_a + PAUSA
sai = {'texto': A['texto'].strip() + ' ' + B['texto'],
       'alinhamento': {'characters': a['characters'] + [' '] + b['characters'],
                       'character_start_times_seconds': a['character_start_times_seconds'] + [round(fim_a, 3)] + [round(x + d, 3) for x in b['character_start_times_seconds']],
                       'character_end_times_seconds': a['character_end_times_seconds'] + [round(d, 3)] + [round(x + d, 3) for x in b['character_end_times_seconds']]}}
json.dump(sai, open(os.path.join(AQUI, 'narration.tempos.json'), 'w', encoding='utf-8'), ensure_ascii=False)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(AQUI, 'abertura', 'narration.mp3'), '-i', os.path.join(AQUI, 'corpo', 'narration.mp3'),
                '-filter_complex', f'[0:a]atrim=0:{fim_a:.3f},afade=t=out:st={fim_a - 0.04:.3f}:d=0.04,apad=pad_dur={PAUSA}[x];[x][1:a]concat=n=2:v=0:a=1',
                '-c:a', 'libmp3lame', '-b:a', '192k', os.path.join(AQUI, 'narration.mp3')], check=True)
print(f'abertura {fim_a:.2f} s + pausa {PAUSA} s: o corpo começa em {d:.2f} s')
