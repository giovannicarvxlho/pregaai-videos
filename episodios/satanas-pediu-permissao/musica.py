#!/usr/bin/env python3
# Música composta para o curto "O diabo tem que pedir permissão" (molde: nomes-de-deus/musica.py): uma peça da
# ElevenLabs Music (music_v1, plano com seções), cada seção com a duração do trecho do vídeo que ela acompanha.
# Os tempos estão no tempo do VÍDEO (narração / SPEED). Gera só o que ainda não existe em sons/ (gasta crédito).
#   python3 episodios/satanas-pediu-permissao/musica.py [--so-plano] [--refazer trilha]
# Antes de rodar: node episodios/satanas-pediu-permissao/tempos_som.cjs (já versionado o som.json)
import json, os, re, subprocess, sys, time, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

J = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SP = J['SPEED']
SEGS = [[a / SP, b / SP] for a, b in J['SEGS']]
FIM = J['DURATION'] / SP
at = lambda i: SEGS[i][0] - 0.25 / SP

GLOBAL = ['cinematic film score for an animated biblical story', 'immersive and emotional, one simple memorable four-note theme that returns and grows',
          'ancient Middle East colour: duduk, ney flute, oud, harp, warm string orchestra, soft frame drum',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'choir', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit', 'solo piano', 'epic trailer hits', 'bombastic brass']
SEM = ['silence', 'pause']

PECAS = [
    ('trilha', [
        ('sombra', 0.0, at(1), ['D minor', 'starts immediately, no fade in', 'a dark shadow creeps toward a ring of golden light and stops', 'low ominous drone, tremolo low strings, one deep frame drum hit near the end', 'mystery and menace held back'], ['happy', 'bright', 'melody'] + SEM),
        ('meio', at(1), at(2), ['a tug of war between light and darkness', 'a tense pulsing low string ostinato and frame drum, duduk phrases pulling against it', 'uneasy, balanced, undecided'], ['happy', 'resolution', 'calm']),
        ('virada', at(2), at(3), ['the tension snaps: the pulse stops', 'four bright harp and string notes rise one by one, the fourth highest and longest', 'confident, hopeful revelation'], ['dark', 'tense', 'drums']),
        ('amigo', at(3), at(4), ['intimate night scene, a last supper by lamplight', 'solo cello plays the four-note theme tenderly for the first time over soft harp', 'tender, with a hint of sorrow'], ['loud', 'drums', 'happy'] + SEM),
        ('jo', at(4), at(8), ['night in the desert, a righteous man surrounded by a hedge of light', 'a lone duduk lament over a wide drone, a restless frame drum grows as the shadow returns', 'each time a luminous string chord answers and sets a limit', 'ends on a firm warm chord'], ['happy', 'comic', 'fast'] + SEM),
        ('peso', at(8), at(11), ['a heavy weight on the shoulders', 'slow heavy low strings and a weary oud, then warm light strings lift the weight', 'relief, and a door of light opens at the end with a harp glissando'], ['comic', 'fast', 'bombastic'] + SEM),
        ('resistir', at(11), at(14), ['standing firm in a dark street at night', 'a steady determined pulse on low strings and frame drum, quiet strength', 'the shadow flees: a quick string rush away, then a calm warm chord'], ['happy', 'cartoon'] + SEM),
        ('amor', at(14), at(16), ['nothing can separate you from the love of God', 'warm full strings swell around the four-note theme, harp arpeggios', 'protective, luminous, unshakeable even as shadows circle'], ['dark', 'tense', 'bombastic'] + SEM),
        ('ceia', at(16), at(18), ['a stumble, then the last supper: a solemn warning', 'low strings and a heartbeat frame drum, uneasy tremolo like wheat being sifted', 'grave and tense'], ['happy', 'resolution', 'bright'] + SEM),
        ('orei', at(18), at(20), ['tenderness: Jesus says I have prayed for you', 'the four-note theme on solo cello and harp over warm sustained strings', 'deeply moving, quiet'], ['dark', 'drums', 'loud'] + SEM),
        ('fogueira', at(20), at(21), ['a man alone by a night fire after failing', 'very sparse, a fragile duduk over a low held note', 'sorrow, but a small warmth that does not go out'], ['loud', 'drums', 'happy'] + SEM),
        ('aurora', at(21), at(22), ['dawn breaks, he stands up', 'strings rise step by step from low to high, light growing, hope returning'], ['dark', 'sad ending'] + SEM),
        ('nunca', at(22), at(25), ['D major', 'the emotional climax: the four-note theme in full on warm strings with harp', 'noble, luminous, moving, Jesus intercedes for you', 'continuous sound, no silence'], ['dark', 'tense', 'bombastic'] + SEM),
        ('convite', at(25), FIM, ['warm, gentle and hopeful, a new year beginning', 'light harp pattern and soft strings, the theme once more softly', 'ends on a long warm sustained string chord that fades out'], ['dark', 'tense', 'drums', 'sad'] + SEM),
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
        for tentativa in range(8):              # 429 (serviço ocupado): espera e tenta de novo
            try:
                with urllib.request.urlopen(req, timeout=900) as r:
                    open(mp3, 'wb').write(r.read())
                break
            except urllib.error.HTTPError as e:
                txt = e.read().decode(errors='replace')[:500]
                if e.code != 429 or tentativa == 7: sys.exit(f'✘ {nome}: ElevenLabs {e.code}: {txt}')
                time.sleep(25 + 15 * tentativa)
        json.dump({**corpo, 'inicio_no_video': secoes[0][1]}, open(js, 'w'), ensure_ascii=False)
        real = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
        print(f'  ✔ {os.path.relpath(mp3)}: {real:.1f} s')
