#!/usr/bin/env python3
# Música dos stories "2027 não precisa ser igual" (molde: stories-2027-constancia/musica.py):
# uma peça só da ElevenLabs Music (music_v1, plano de composição com seções), cada seção com a duração do trecho de cena
# que ela acompanha, no tempo do vídeo final (a narração vai acelerada por SPEED). A peça vai até o fim da versão do
# Shorts, que é a mais longa; a versão do TikTok e do Instagram termina antes, com fusão (som.py).
# Gera só o que ainda não existe em sons/ (cada geração gasta crédito); --refazer gera de novo.
#   node episodios/stories-2027-constancia/tempos_som.cjs && python3 episodios/stories-2027-constancia/musica.py [--so-plano] [--refazer]
import json, os, subprocess, sys, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__)); SONS = os.path.join(AQUI, 'sons'); os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'
T = json.load(open(os.path.join(AQUI, 'som.json')))
SP = T['SPEED']; S = [s[0] for s in T['SEGS']]
v = lambda x: x / SP                       # tempo da narração -> tempo do vídeo
at = lambda i: v(S[i] - 0.25)
FIM = v(T['DURATION'])

GLOBAL = ['warm modern cinematic score for an animated short about a young man and his daily Bible reading', 'acoustic guitar, soft strings, light hand percussion, celesta',
          'live recorded', 'wide stereo', 'high production value', 'instrumental', 'emotional and hopeful']
NEG = ['vocals', 'singing', 'lyrics', 'spoken words', 'choir', 'rap', 'EDM', 'trap beats', 'electric guitar solo', 'dark', 'horror', 'prominent piano']
SECOES = [
    ('promessa', 0.0, at(2), ['new year night, a hopeful promise, then a playful question', 'bright acoustic guitar strum and soft celesta, then a curious pause', 'light'], ['sad', 'dark']),
    ('esquecido', at(2), at(3), ['the promise fades, lost in the pages', 'gentle melancholic acoustic guitar picking and soft cello', 'a little wistful, slightly humorous', 'quiet'], ['drums', 'epic']),
    ('virada', at(3), at(4), ['turning the page to a new year', 'rising strings swell and a soft cymbal roll into a warm downbeat', 'anticipation'], ['sad']),
    ('plano', at(4), at(7), ['a new daily habit, morning light', 'warm acoustic guitar groove with light hand percussion and pizzicato', 'happy, steady, playful'], ['sad', 'dark']),
    ('caminhada', at(7), at(8), ['a long road ahead, walking through the seasons of a whole year', 'the groove opens up, strings and guitar carry a soaring hopeful melody, steady walking pulse, building to a bright peak', 'adventurous, uplifting, the emotional high point'], ['sad', 'dark', 'quiet']),
    ('fim', at(8), FIM, ['an invitation to the viewer', 'full warm strings and guitar, heartfelt, then gentle resolve', 'hopeful', 'fades out at the end'], ['dark', 'epic drums']),
]

def plano():
    return {'positive_global_styles': GLOBAL, 'negative_global_styles': NEG,
            'sections': [{'section_name': n, 'positive_local_styles': p, 'negative_local_styles': ng, 'duration_ms': int(round((b - a) * 1000)), 'lines': []} for n, a, b, p, ng in SECOES]}

if __name__ == '__main__':
    for n, a, b, *_ in SECOES:
        print(f'  {n:10s} {a:6.2f}-{b:6.2f} s ({b - a:.2f} s)')
        if b - a < 3: sys.exit(f'✘ {n}: seção com menos de 3 s')
    mp3, js = os.path.join(SONS, 'trilha.mp3'), os.path.join(SONS, 'trilha.json')
    corpo = {'model_id': 'music_v1', 'composition_plan': plano(), 'respect_sections_durations': True}
    print(f'trilha: {FIM:.1f} s, {len(SECOES)} seções')
    if '--so-plano' in sys.argv or (os.path.exists(mp3) and '--refazer' not in sys.argv): sys.exit(0)
    req = urllib.request.Request(API + '/v1/music?output_format=mp3_44100_192', data=json.dumps(corpo).encode(),
                                 headers={'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'sem-chave'), 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=900) as r: open(mp3, 'wb').write(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f'✘ trilha: ElevenLabs {e.code}: {e.read().decode(errors="replace")[:500]}')
    json.dump({**corpo, 'inicio_no_video': 0.0}, open(js, 'w'), ensure_ascii=False)
    real = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
    print(f'  ✔ {os.path.relpath(mp3)}: {real:.1f} s')
