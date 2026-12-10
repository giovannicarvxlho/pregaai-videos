#!/usr/bin/env python3
# Música do longo "Por que Pilatos lavou as mãos?" (no molde de me-afastei-de-deus/musica.py): peças da ElevenLabs Music
# (music_v1, plano de composição com seções), cada seção com a duração do trecho da narração que ela acompanha, para a
# música mudar onde a cena muda. Gera só o que ainda não existe em sons/ (cada geração gasta crédito).
#   python3 episodios/pilatos-lavou-as-maos-en/musica.py [--so-plano] [--so gancho] [--refazer gancho]
import json, os, re, subprocess, sys, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
SEG = [tuple(map(float, re.match(r'\s*\[([\d.]+),\s*([\d.]+)', l).groups())) for l in src.split('\n') if l.strip().startswith('[') and "'" in l]
at = lambda i: SEG[i][0] - 0.25

GLOBAL = ['cinematic orchestral film score for an animated biblical story', 'dark, solemn and tense; ancient Middle East colour: duduk, oud, low strings, soft frame drums',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit', 'solo piano', 'happy', 'major key']

# (nome, [(seção, início, fim, estilos +, estilos -)])
# O gancho: a pergunta e a bacia (calma que incomoda) · o sol apaga (medo crescendo) · a lança (a música some: o impacto
# é dos efeitos) · "só que tem um detalhe" (curiosidade) · os quatro evangelhos (investigação) · as sete vezes (aperto)
# · "não lavou nada" (fim sem resolver).
PECAS = [
    ('gancho', [
        ('bacia', 0.0, at(2), ['D minor', 'starts immediately, no fade in', 'uneasy calm in a Roman palace', 'lone duduk phrase over a low cello drone', 'slow soft frame drum heartbeat', 'quiet and ominous'], ['loud', 'fast']),
        ('trevas', at(2), 10.6, ['the sky goes dark at noon', 'growing dread', 'low strings and deep brass swelling', 'rising tension to a peak', 'crescendo'], ['calm', 'melody']),
        ('silencio', 10.6, at(4), ['almost silent', 'one very quiet low sustained cello note', 'held breath', 'no melody', 'no percussion'], ['loud', 'drums', 'hit']),
        ('detalhe', at(4), at(5), ['mysterious and intriguing', 'soft ticking pizzicato strings and a low pulse', 'a hidden detail is revealed', 'curious'], ['loud', 'epic']),
        ('evangelhos', at(5), at(9), ['investigative and steady', 'light pizzicato and oud ostinato', 'pieces of a puzzle coming together', 'gently building, one layer added every few seconds'], ['loud', 'sad']),
        ('sete', at(9), at(10), ['tension tightening', 'strings rising step by step', 'insistent low drum accents', 'uneasy and urgent', 'building'], ['calm', 'resolution']),
        ('nada', at(10), 47.6, ['dark unresolved ending', 'low drone and a lone duduk', 'a question left hanging', 'ends on one soft deep drum hit'], ['resolution', 'loud']),
    ]),
]


def chave():
    return os.environ.get('ELEVENLABS_API_KEY') or 'sem-chave'  # na nuvem a rede troca pela chave de verdade


def plano(secoes):
    return {'positive_global_styles': GLOBAL, 'negative_global_styles': NEG,
            'sections': [{'section_name': n, 'positive_local_styles': p, 'negative_local_styles': ng,
                          'duration_ms': int(round((b - a) * 1000)), 'lines': []} for n, a, b, p, ng in secoes]}


if __name__ == '__main__':
    so_plano = '--so-plano' in sys.argv
    refazer = sys.argv[sys.argv.index('--refazer') + 1] if '--refazer' in sys.argv else None
    so = sys.argv[sys.argv.index('--so') + 1].split(',') if '--so' in sys.argv else None
    for nome, secoes in PECAS:
        mp3, js = os.path.join(SONS, nome + '.mp3'), os.path.join(SONS, nome + '.json')
        corpo = {'model_id': 'music_v1', 'composition_plan': plano(secoes), 'respect_sections_durations': True}
        dur = sum(b - a for _, a, b, _, _ in secoes)
        if any(b - a < 3 for _, a, b, _, _ in secoes):
            sys.exit(f'✘ {nome}: seção com menos de 3 s')
        print(f'{nome}: {dur:.1f} s, início {secoes[0][1]:.2f} s, {len(secoes)} seções')
        if so_plano or (so and nome not in so) or (os.path.exists(mp3) and refazer != nome):
            continue
        req = urllib.request.Request(API + '/v1/music?output_format=mp3_44100_192', data=json.dumps(corpo).encode(),
                                     headers={'xi-api-key': chave(), 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=900) as r:
                open(mp3, 'wb').write(r.read())
        except urllib.error.HTTPError as e:
            sys.exit(f'✘ {nome}: ElevenLabs {e.code}: {e.read().decode(errors="replace")[:500]}')
        json.dump({**corpo, 'inicio_no_video': secoes[0][1]}, open(js, 'w'), ensure_ascii=False)
        real = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
        print(f'  ✔ {os.path.relpath(mp3)}: {real:.1f} s')
