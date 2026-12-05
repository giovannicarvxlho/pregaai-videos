#!/usr/bin/env python3
# Música do curto "Por que Herodes mandou matar os meninos de até dois anos?" (molde: jesus-dormiu-na-tempestade/musica.py):
# uma peça só da ElevenLabs Music (music_v1, plano de composição com seções), cada seção com a duração do trecho de cena
# que ela acompanha, no tempo do vídeo final (a narração vai acelerada por SPEED). A peça vai até o fim da versão do
# Shorts, que é a mais longa; a versão do TikTok e do Instagram termina antes, com fusão (som.py).
# Gera só o que ainda não existe em sons/ (cada geração gasta crédito); --refazer gera de novo.
#   node episodios/reis-magos-dois-anos/tempos_som.cjs && python3 episodios/reis-magos-dois-anos/musica.py [--so-plano] [--refazer]
import json, os, subprocess, sys, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__)); SONS = os.path.join(AQUI, 'sons'); os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'
T = json.load(open(os.path.join(AQUI, 'som.json'))); TS = json.load(open(os.path.join(AQUI, 'shorts', 'som.json')))
SP = T['SPEED']; S = [s[0] for s in T['SEGS']]
v = lambda x: x / SP                       # tempo da narração -> tempo do vídeo
at = lambda i: v(S[i] - 0.25)
FIM = v(max(T['DURATION'], TS['DURATION']))

GLOBAL = ['cinematic orchestral film score for an animated Bible Christmas story', 'ancient Middle East colour: oud, duduk, ney flute, frame drums, harp',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'lyrics', 'spoken words', 'choir', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit', 'jingle bells', 'sleigh bells']
SECOES = [
    ('ordem', 0.0, at(1), ['one deep dark orchestral hit with taiko at the very start', 'a furious king in a palace at night', 'low string ostinato, menacing brass', 'C minor', 'tense'], ['happy', 'calm']),
    ('natal', at(1), at(2), ['the familiar Christmas nativity image', 'warm celesta and harp lullaby', 'tender and nostalgic', 'quiet'], ['dark', 'drums']),
    ('casa', at(2), v(T['T_SEGREDO']), ['the scene changes to a humble house at night', 'soft warm strings and oud', 'curious wonder', 'quiet'], ['drums', 'loud']),
    ('segredo', v(T['T_SEGREDO']), v(S[4] - 0.6), ['a secret question whispered in a palace', 'sneaky low pizzicato and muted strings', 'intrigue and suspicion', 'quiet'], ['happy', 'loud']),
    ('estrela', v(S[4] - 0.6), at(5), ['the star stops over a house', 'shimmering high strings and harp glissando', 'awe and wonder', 'warm'], ['dark', 'drums']),
    ('comparar', at(5), at(7), ['explaining a detail, light and curious', 'soft pizzicato and ney flute', 'then the travellers leave by another road at dawn'], ['loud', 'dark']),
    ('furia', at(7), at(10), ['sudden anger of a king', 'deep orchestral hit then driving low strings and taiko', 'dark and heavy', 'ends quiet and suspended, like counting time'], ['happy', 'calm']),
    ('adoracao', at(10), at(11), ['reverent worship in warm lamp light', 'warm full strings rising gently with harp', 'emotional and peaceful', 'C major'], ['drums', 'dark']),
    ('app', at(11), FIM, ['light warm and calm, modern home at Christmas', 'soft harp and gentle strings', 'hopeful', 'quiet under a voice, fades out at the end'], ['dark', 'drums', 'epic']),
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
