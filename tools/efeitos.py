#!/usr/bin/env python3
# Gera efeitos sonoros na ElevenLabs (Sound Effects, eleven_text_to_sound_v2) para a biblioteca assets/sons/, que serve a
# todos os episódios. Cada efeito tem o pedido registrado em assets/sons/efeitos.tsv (arquivo, segundos, pedido).
# Só gera o que ainda não existe (cada geração gasta crédito); --refazer <nome> gera aquele de novo.
#   python3 tools/efeitos.py nome "pedido em inglês" segundos [nome "pedido" segundos ...]
#   python3 tools/efeitos.py --lista arquivo.tsv          (uma linha por efeito: nome<TAB>segundos<TAB>pedido)
# Na nuvem do Claude Code a rede injeta a chave; no computador, ELEVENLABS_API_KEY no .env.local.
import json, os, sys, urllib.error, urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BIB = os.path.join(RAIZ, 'assets', 'sons')
TSV = os.path.join(BIB, 'efeitos.tsv')


def chave():
    if os.environ.get('ELEVENLABS_API_KEY'):
        return os.environ['ELEVENLABS_API_KEY']
    p = os.path.join(RAIZ, '.env.local')
    if os.path.exists(p):
        for linha in open(p, encoding='utf-8'):
            k, _, v = linha.strip().partition('=')
            if k.strip() == 'ELEVENLABS_API_KEY' and v.strip():
                return v.strip().strip('"\'')
    return 'sem-chave'


def gerar(nome, pedido, seg, refazer=False):
    mp3 = os.path.join(BIB, nome + '.mp3')
    if os.path.exists(mp3) and not refazer:
        print(f'  = {nome}.mp3 já existe')
        return
    corpo = {'text': pedido, 'duration_seconds': seg, 'prompt_influence': 0.5, 'model_id': 'eleven_text_to_sound_v2'}
    req = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192', data=json.dumps(corpo).encode(),
                                 headers={'xi-api-key': chave(), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            open(mp3, 'wb').write(r.read())
    except urllib.error.HTTPError as e:
        print(f'  ✘ {nome}: ElevenLabs {e.code}: {e.read().decode(errors="replace")[:300]}')
        return
    linhas = open(TSV, encoding='utf-8').read().rstrip('\n').split('\n')
    linhas = [l for l in linhas if not l.startswith(nome + '.mp3\t')] + [f'{nome}.mp3\t{seg:g}\t{pedido}']
    open(TSV, 'w', encoding='utf-8').write('\n'.join(linhas) + '\n')
    print(f'  ✔ {nome}.mp3 ({seg:g} s)')


if __name__ == '__main__':
    a = sys.argv[1:]
    ref = a[a.index('--refazer') + 1] if '--refazer' in a else None
    if '--lista' in a:
        for l in open(a[a.index('--lista') + 1], encoding='utf-8'):
            if l.strip() and not l.startswith('#'):
                n, s, p = l.rstrip('\n').split('\t')
                gerar(n, p, float(s), ref == n)
    else:
        a = [x for x in a if x not in ('--refazer', ref)]
        for i in range(0, len(a), 3):
            gerar(a[i], a[i + 1], float(a[i + 2]), ref == a[i])
