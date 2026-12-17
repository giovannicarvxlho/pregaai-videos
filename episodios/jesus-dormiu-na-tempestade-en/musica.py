#!/usr/bin/env python3
# Música do longo "Por que Jesus dormiu na tempestade?" (copiado de me-afastei-de-deus/musica.py): peças da ElevenLabs Music
# (music_v1, plano de composição com seções), cada seção com a duração do trecho da narração que ela acompanha, para a
# música mudar onde a cena muda. Gera só o que ainda não existe em sons/ (cada geração gasta crédito); --refazer <nome>
# gera aquela de novo.
#   python3 episodios/jesus-dormiu-na-tempestade/musica.py [--so-plano] [--so gancho,praia] [--refazer gancho]
import json, os, re, subprocess, sys, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

# tempos das frases (data.js) para cortar as seções no lugar certo
src = open(os.path.join(AQUI, 'data.js'), encoding='utf-8').read()
SEG = [tuple(map(float, re.match(r'\s*\[([\d.]+),\s*([\d.]+)', l).groups())) for l in src.split('\n') if l.strip().startswith('[') and "'" in l]
AUDIO_END = float(re.search(r'AUDIO_END = ([\d.]+)', src).group(1)); DURATION = float(re.search(r'DURATION = ([\d.]+)', src).group(1))
at = lambda i: SEG[i][0] - 0.25

GLOBAL = ['cinematic orchestral film score for an animated Bible story at sea', 'ancient Galilee colour: oud, duduk, ney flute, frame drums',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit', 'solo piano']
HIT = ['one deep cinematic orchestral hit with taiko at the very start, then quiet sustain']

# (nome, [(seção, início, fim, estilos +, estilos -)]); o arco vai da tempestade (ré menor) à bonança e ao amanhecer (ré maior)
PECAS = [
    ('gancho', [
        ('tempestade', 0.0, at(1), ['D minor', 'violent storm at sea at night', 'low string tremolo, taiko and a big brass swell', 'dramatic'], ['happy', 'calm']),
        ('congela', at(1), at(2), ['everything freezes', 'suspended high string harmonic', 'mysterious', 'very quiet'], ['drums', 'loud']),
        ('quatro', at(2), at(7), ['mysterious and intriguing', 'soft ticking pizzicato and low string pulse', 'four questions', 'building suspense', 'unresolved at the end'], ['happy', 'loud']),
        ('marcos', at(7), at(8), ['a story is about to be told', 'warm harp turn with soft strings'], ['dark', 'drums']),
    ]),
    ('praia', [
        ('capitulo1', at(8), at(9), HIT + ['D minor'], ['happy']),
        ('pregacao', at(9), at(11), ['a long day of teaching by the sea of Galilee turning into sunset', 'oud and ney flute melody', 'warm and pastoral'], ['epic', 'drums']),
        ('ordem', at(11), at(12), ['a calm direct command', 'one warm sustained chord', 'quiet'], ['drums']),
        ('partida', at(12), at(13), ['boats leaving the shore at dusk', 'gentle rowing pulse with frame drum', 'the crowd stays behind'], ['epic']),
        ('outros', at(13), at(16), ['curious and intriguing', 'other small boats with oil lamps on the evening sea', 'soft pizzicato and ney flute'], ['loud', 'happy']),
        ('mesmo_vento', at(16), at(18), ['tension rising', 'the same wind hits every boat', 'low strings and distant rumble'], ['happy']),
        ('obediencia', at(18), at(20), ['resolute and meaningful', 'warm low strings and steady frame drum', 'they are there because he told them to go'], ['happy', 'epic']),
    ]),
    ('tempestade', [
        ('capitulo2', at(20), at(21), HIT + ['D minor'], ['happy']),
        ('montanhas', at(21), at(23), ['a vast lake between mountains at dusk', 'cold wind coming down the valleys', 'ominous low drone, clouds gathering fast'], ['happy', 'drums']),
        ('vendaval', at(23), at(25), ['a sudden violent storm at sea', 'full orchestra with pounding taiko and frame drums', 'string runs like crashing waves', 'chaotic and powerful', 'continuous, no pauses'], ['calm', 'happy', 'silence']),
        ('medo', at(25), at(28), ['experienced fishermen afraid of dying', 'driving low strings with heavy drums', 'fear and urgency', 'continuous'], ['happy', 'silence']),
        ('sono', at(28), at(31), ['the storm goes on, muffled and far away, while one man sleeps in peace', 'soft warm sustained strings and harp floating above a distant low rumble', 'serene and mysterious'], ['loud', 'drums']),
    ]),
    # a pausa do app no meio (aprovada em 2026-12-04): leve e calma, e a tensão volta em "Agora faltam duas respostas"
    ('pausa', [
        ('app', at(31), at(34), ['light warm and calm', 'soft harp and gentle strings', 'modern and simple', 'quiet'], ['dark', 'drums', 'epic']),
        ('faltam', at(34), at(35), ['mysterious tension returns', 'low string pulse', 'suspense', 'D minor'], ['happy']),
    ]),
    ('grito', [
        ('capitulo3', at(35), at(36), HIT + ['D minor'], ['happy']),
        ('panico', at(36), at(38), ['panic in a boat filling with water', 'urgent driving strings and taiko', 'desperate shouting energy', 'climax', 'continuous, no pauses'], ['calm', 'happy', 'silence']),
        ('peso', at(38), at(43), ['heavy and somber', 'slow low cello and duduk', 'the weight of an accusation', 'quiet'], ['drums', 'happy', 'epic']),
        ('hoje', at(43), at(44), ['intimate night of today', 'rain on a window', 'warm soft strings and a lonely duduk', 'introspective'], ['drums', 'loud']),
    ]),
    ('repreensao', [
        ('levantou', at(44), at(46), ['he stands up in the storm', 'the storm still rages', 'tense rising strings and drums', 'building'], ['calm', 'happy']),
        ('aquiete', at(46), at(47) - 0.3, ['the storm at its peak', 'a huge orchestral swell with taiko and brass to a commanding climax', 'ends with one final massive hit'], ['calm', 'silence']),
    ]),
    ('bonanca', [
        ('silencio', at(47) - 0.3 + 0.6, at(49), ['sudden complete stillness', 'very soft shimmering high strings and harp', 'glassy calm sea under the stars', 'awe', 'D major'], ['drums', 'loud']),
        ('espelho', at(49), at(52), ['peaceful wonder', 'gentle warm strings and soft ney flute', 'the sea is like a mirror', 'D major'], ['drums', 'loud', 'dark']),
    ]),
    ('pergunta', [
        ('pergunta', at(52), at(54), ['one soft deep hit, then a tender question in a calm night', 'warm strings and solo ney flute', 'gentle'], ['loud', 'epic']),
        ('memoria', at(54), at(55), ['nostalgic memory of the shore', 'warm oud motif', 'soft'], ['drums', 'epic']),
        ('promessa', at(55), at(56), ['a steady promise', 'rising hopeful strings', 'the boat will reach the other side', 'D major'], ['dark']),
        ('confianca', at(56), at(57), ['bittersweet', 'a small lamp blown out by the wind', 'soft sad cello, then one warm note remains'], ['drums', 'loud']),
    ]),
    ('fim', [
        ('quem_e', at(57), at(58), ['awe and holy fear', 'mysterious shimmering strings and low drone', 'quiet wonder'], ['happy', 'drums']),
        ('curas', at(58), at(59), ['memory of healings', 'warm gentle oud and strings'], ['dark', 'drums']),
        ('juntas', at(59), at(60), ['everything comes together', 'warm orchestra building', 'D major'], ['dark']),
        # fim.mp3 foi gerado antes da chamada, quando a fala terminava em 273,00 s e o vídeo em 279,00 s (295,00 e
        # 301,00 depois dos 22,00 s da pausa do app): os números fixos mantêm o plano igual ao do arquivo. A chamada entra
        # por cima do "cartao" dela (som.py faz a fusão).
        ('amanhecer', at(60), 295.00 + 0.2, ['dawn over a calm lake', 'hopeful full warm orchestra', 'emotional resolution', 'D major'], ['dark']),
        ('cartao', 295.00 + 0.2, 301.00, ['soft gentle closing', 'warm harp and strings', 'calm ending that fades out'], ['drums']),
    ]),
    # a chamada do fim (compartilhar e se inscrever, aprovada em 2026-12-04) e o cartão final do app
    ('chamada', [
        ('pedido', at(62), AUDIO_END + 0.2, ['gentle and hopeful after a storm', 'soft harp and warm strings', 'D major', 'quiet, under a voice'], ['drums', 'epic', 'dark']),
        ('cartao', AUDIO_END + 0.2, DURATION, ['soft gentle closing', 'warm harp and strings', 'calm ending that fades out'], ['drums']),
    ]),
]


def chave():
    if os.environ.get('ELEVENLABS_API_KEY'):
        return os.environ['ELEVENLABS_API_KEY']
    return 'sem-chave'  # na nuvem a rede troca pela chave de verdade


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
