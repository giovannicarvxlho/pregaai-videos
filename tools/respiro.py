#!/usr/bin/env python3
# Respiros na narração: um silêncio no meio de uma parte, depois de uma frase, para a música e a imagem respirarem
# (pedido do Giovanni em 2026-12-15, piloto do bloco da Hagar em nomes-de-deus). O tools/juntar.py só põe pausa
# entre as partes; aqui a pausa entra dentro do mp3 da parte, e os tempos das letras (NN.tempos.json) andam junto,
# então juntar.py, tempos.py e as cenas (at(i), wordTime) seguem sem mudar nada.
#
#   python3 tools/respiro.py episodios/<ep>
#
# episodios/<ep>/partes/respiros.json: {"03": [["me enviou a vocês.", 1.2]], "11": [["Tu és o Deus que me vê.", 1.6]]}
#   (parte -> lista de [fim da frase como está no narracao.txt, segundos de silêncio]; o trecho tem de aparecer uma
#   vez só na parte). O áudio cru da ElevenLabs fica em partes/crua/ e o comando pode ser repetido: sempre parte dele.
#   Parte regravada (narrar.py --refazer, ou mp3 apagado e gerado de novo) é reconhecida e vira o cru novo.
import json, os, shutil, subprocess, sys
import numpy as np

SR = 44100


def main(d):
    partes = os.path.join(d, 'partes'); cfg = os.path.join(partes, 'respiros.json')
    if not os.path.exists(cfg):
        sys.exit(f'✘ falta {cfg}')
    crua = os.path.join(partes, 'crua'); os.makedirs(crua, exist_ok=True)
    for nome, lista in sorted(json.load(open(cfg, encoding='utf-8')).items()):
        mp3, jp = os.path.join(partes, nome + '.mp3'), os.path.join(partes, nome + '.tempos.json')
        cm, cj = os.path.join(crua, nome + '.mp3'), os.path.join(crua, nome + '.tempos.json')
        j = json.load(open(jp, encoding='utf-8'))
        if 'respiros' not in j:                      # mp3 saído do narrar.py: é o cru
            shutil.copy2(mp3, cm); shutil.copy2(jp, cj)
        j = json.load(open(cj, encoding='utf-8'))
        al = j['alinhamento']; chars = ''.join(al['characters'])
        ini, fim = list(al['character_start_times_seconds']), list(al['character_end_times_seconds'])
        x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', cm, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']), np.float32).copy()
        cortes = []
        for trecho, seg in lista:
            if chars.count(trecho) != 1:
                sys.exit(f'✘ parte {nome}: "{trecho}" aparece {chars.count(trecho)} vezes no texto que a voz leu')
            k = chars.index(trecho) + len(trecho) - 1            # última letra do trecho
            while k > 0 and not chars[k].isalnum(): k -= 1
            prox = next((i for i in range(k + 1, len(chars)) if chars[i].isalnum()), None)
            t = (fim[k] + ini[prox]) / 2 if prox is not None else len(x) / SR   # no meio da pausa natural
            cortes.append((t, float(seg), k))
        cortes.sort()
        pedacos, a, soma = [], 0, 0.0
        f = int(0.008 * SR)
        for t, seg, k in cortes:
            i = int(t * SR); p = x[a:i].copy(); p[-f:] *= np.linspace(1, 0, f); pedacos += [p, np.zeros(int(seg * SR), np.float32)]
            x[i:i + f] *= np.linspace(0, 1, f); a = i
        pedacos.append(x[a:]); y = np.concatenate(pedacos)
        for t, seg, k in reversed(cortes):                       # do fim para o começo: cada corte empurra o que vem depois
            for i in range(k + 1, len(ini)):
                ini[i] += seg; fim[i] += seg
        al['character_start_times_seconds'], al['character_end_times_seconds'] = ini, fim
        j['respiros'] = [[t, seg] for t, seg, _ in cortes]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', mp3], input=y.tobytes(), check=True)
        json.dump(j, open(jp, 'w', encoding='utf-8'), ensure_ascii=False)
        print(f'  {nome}: ' + ', '.join(f'{seg:g} s em {t:.2f} s' for t, seg, _ in cortes) + f' ({len(x) / SR:.2f} -> {len(y) / SR:.2f} s)')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit('uso: python3 tools/respiro.py episodios/<ep>')
    main(sys.argv[1].rstrip('/\\'))
