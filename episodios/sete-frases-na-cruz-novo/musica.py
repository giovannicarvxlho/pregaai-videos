#!/usr/bin/env python3
# Música composta para o repost "As 7 frases de Jesus na cruz" (molde: nomes-de-deus/musica.py, aprovado pelo Giovanni
# em 2026-12-15): peças da ElevenLabs Music (music_v1, plano de composição com seções), uma por bloco, cada seção com a
# duração do trecho da narração que ela acompanha, para a música mudar onde a cena muda. Gera só o que ainda não existe
# em sons/ (cada geração gasta crédito).
#   python3 episodios/sete-frases-na-cruz-novo/musica.py [--so-plano] [--so gancho,trevas] [--refazer gancho]
# O tema: quatro notas simples e tristes, que voltam em cada uma das 7 frases, cada vez com uma cor (perdão, promessa,
# cuidado, abandono, sede, vitória, entrega), e abrem inteiras em "O caminho está aberto".
# Antes de rodar: node episodios/sete-frases-na-cruz-novo/tempos_som.cjs
import json, os, re, subprocess, sys, time, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

D = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))
SEGS, FIM = D['SEGS'], D['DURATION']
at = lambda i: SEGS[i][0] - 0.25


def pw(i, w, n=1, d=0.0):
    """instante da n-ésima vez da palavra w na frase i"""
    nz = lambda x: re.sub(r'[^\w]', '', x, flags=re.U).lower()
    ws = [x for x in SEGS[i][2].replace('|', ' ').split() if x]
    ks = [k for k, x in enumerate(ws) if nz(x) == nz(w)]
    if len(ks) < n: sys.exit(f'✘ frase {i}: sem a palavra "{w}" ({n}ª vez)')
    return SEGS[i][4][ks[n - 1]] + d


GLOBAL = ['cinematic film score for an animated biblical story about the crucifixion of Jesus',
          'reverent, intimate and deeply emotional, one simple sorrowful four-note theme that returns and changes colour',
          'ancient Middle East colour: duduk, ney flute, oud, harp, solo cello, warm string orchestra, soft frame drum',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'choir', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar',
       'modern drum kit', 'solo piano', 'epic trailer hits', 'bombastic brass', 'christmas', 'jingle']
SEM = ['silence', 'pause']          # onde o modelo não pode calar (as 7 frases)
TEMA = 'the simple sorrowful four-note theme'

# (nome, [(seção, início, fim, estilos +, estilos -)])
PECAS = [
    # bloco 1: o sol escurece · o véu se rasga · as sete frases · os quatro evangelhos · a promessa
    ('gancho', [
        ('escuro', 0.0, at(2), ['D minor', 'starts immediately, no fade in', 'midday turns to darkness', 'a deep low string drone with one soft frame drum hit, a lone duduk phrase, ominous and still'], ['happy', 'bright', 'fast']),
        ('veu', at(2), at(4), ['a sudden dramatic swell: tremolo strings rise and tear upward', 'a great curtain ripping from top to bottom', 'awe and fear', 'then it hangs on one high held note'], ['happy', 'calm', 'comic']),
        ('sete', at(4), at(6), ['hush, a secret', 'a solo cello plays ' + TEMA + ' once, quietly, over a soft drone', 'nobody noticed this detail'], ['loud', 'drums', 'full orchestra']),
        ('evangelhos', at(6), at(10), ['curiosity, counting and putting pieces together', 'neat plucked oud and pizzicato strings in an even pattern, harp notes like pieces falling into place'], ['sad', 'loud', 'epic']),
        ('promessa', at(10), at(13), ['warm strings swell slowly and stay unresolved', 'the listener is promised the whole story', 'anticipation'], ['resolution', 'final chord', 'drums']),
    ]),
    # bloco 2: o que era a cruz · morte lenta e pública · Cícero · a morte mais vergonhosa
    ('cruz', [
        ('romanos', at(13), at(15), ['D minor', 'starts immediately, no fade in', 'grim and heavy, the Roman empire', 'a slow heavy frame drum like a march, low strings in dark octaves'], ['happy', 'bright', 'heroic']),
        ('lenta', at(15), at(18), ['cruelty, slow and public', 'dissonant sustained low strings, a duduk moans', 'oppressive weight'], ['happy', 'resolution', 'fast']),
        ('cicero', at(18), at(19), ['cold and formal', 'a stark low cello line and a soft drum', 'the worst punishment that existed'], ['happy', 'warm']),
        ('vergonha', at(19), at(21), ['shame', 'the march fades, one low held note with a lonely ney flute', 'quiet and heavy'], ['loud', 'happy', 'drums']),
    ]),
    # bloco 3: o Getsêmani · "seja como tu queres" · a prisão e o beijo · a espada · a cura · Pilatos · Barrabás · as mãos
    ('getsemani', [
        ('noite', at(21), at(23), ['A minor', 'starts immediately, no fade in', 'a garden at night, olive trees, crickets', 'very quiet anguish, soft sustained strings, a ney flute like a sigh'], ['loud', 'drums', 'happy']),
        ('oracao', at(23), at(25), ['a man praying in agony', 'solo cello sings ' + TEMA + ', aching and tender, over warm low strings', 'surrender, not my will but yours'], ['loud', 'drums', 'happy'] + SEM),
        ('prisao', at(25), at(28), ['torches in the dark, a crowd with swords and clubs approaches', 'a restless frame drum pulse, tense low string ostinato', 'betrayal with a kiss'], ['happy', 'calm', 'bright']),
        ('espada', at(28), at(30), ['a sudden flash of violence: a sword is drawn', 'sharp string accents, the drum strikes', 'then everything stops'], ['happy', 'calm']),
        ('cura', at(30), at(32), ['unexpected mercy: he heals the man who came to arrest him', 'the tension dissolves into warm harp and soft strings', 'gentle and astonishing'], ['tense', 'drums', 'loud'] + SEM),
        ('pilatos', at(32), at(34), ['morning, a Roman governor on a stone platform', 'measured cold low strings and a slow drum', 'a trial, three times innocent'], ['happy', 'warm']),
        ('barrabas', at(34), at(36), ['a crowd shouting, injustice', 'the drum pulse grows heavier, dissonant strings', 'a criminal freed, an innocent condemned'], ['happy', 'resolution']),
        ('maos', at(36), at(37), ['a man washes his hands of it', 'the pulse stops, a cold sustained chord and a few drops of harp', 'guilt left hanging'], ['happy', 'resolution', 'drums']),
    ]),
    # bloco 4: o açoite · a coroa de espinhos e o manto · "Salve, rei dos judeus" · o título · a cruz nas costas · Simão
    # de Cirene · as mulheres que choravam
    ('caminho', [
        ('acoite', at(37), at(39), ['D minor', 'starts immediately, no fade in', 'brutal and heavy, soldiers', 'heavy frame drum strikes far apart, low grinding strings'], ['happy', 'bright', 'comic']),
        ('deboche', at(39), at(41), ['mockery: soldiers kneel and laugh at a crowned prisoner', 'a twisted mock-royal fanfare on low strings and oud, bitter and ironic, never comic'], ['happy', 'heroic', 'cartoon']),
        ('titulo', at(41), at(42), ['without knowing it, they were telling the truth', 'a quiet luminous string chord, a hint of ' + TEMA], ['loud', 'drums', 'comic']),
        ('estrada', at(42), at(44), ['a heavy walk carrying a cross through the streets', 'a slow walking pulse on low plucked strings and a soft frame drum, weight on the shoulders', 'a crowd follows'], ['happy', 'fast', 'bright']),
        ('simao', at(44), at(47), ['a stranger from the fields forced to help', 'the walking pulse continues, a warm human oud phrase', 'quiet compassion, names remembered'], ['happy', 'loud', 'epic']),
        ('mulheres', at(47), at(49), ['women weeping on the road', 'a duduk lament over soft strings', 'he turns and speaks to them, sorrow and tenderness'], ['happy', 'drums', 'loud']),
    ]),
    # bloco 5: o Gólgota, às nove da manhã · a placa em três línguas · "O que escrevi, escrevi" · a 1ª frase, o perdão ·
    # os dados das roupas · o Salmo 22 · "guarda esse salmo"
    ('golgota', [
        ('caveira', at(49), at(51), ['G minor', 'starts immediately, no fade in', 'a bare hill outside the city, wind, three crosses raised', 'a wide desolate drone, a slow single frame drum hit, a duduk calls'], ['happy', 'bright', 'fast']),
        ('placa', at(51), at(53), ['a sign nailed above his head in three languages', 'measured plucked oud and low strings, solemn irony', 'many people read it'], ['happy', 'loud']),
        ('escrevi', at(53), at(54), ['a cold final word from the governor', 'a stern low cello note and one soft drum', 'what I have written I have written'], ['happy', 'warm']),
        ('primeira', at(54), pw(55, 'Pai', 1, -0.3), ['hush, the first of seven sayings is about to be heard', 'a held soft string chord, very quiet', 'anticipation'], ['loud', 'drums', 'melody']),
        ('perdao', pw(55, 'Pai', 1, -0.3), at(56), ['G major', 'continuous sound from the first instant, no fade in', TEMA + ' opens tenderly on solo cello with warm strings beneath', 'forgiveness for those who are killing him, unbearable gentleness'], ['dark', 'tense', 'bombastic', 'loud'] + SEM),
        ('dados', at(56), at(57), ['back to the cruel scene: soldiers casting lots for his clothes', 'small dry frame drum taps like dice, a careless oud figure', 'indifference'], ['happy', 'warm', 'comic']),
        ('salmo', at(57), at(59), ['an ancient scroll, a prophecy written centuries before', 'harp and soft high strings with a sense of mystery and fulfilment', 'quiet awe'], ['loud', 'drums', 'tense']),
        ('guarda', at(59), at(60), ['remember this, it will return', 'one suspended unresolved chord on strings, quiet'], ['resolution', 'drums', 'loud']),
    ]),
    # bloco 6: a zombaria · os dois criminosos · o que se arrepende · "lembra-te de mim" · a 2ª frase, o paraíso ·
    # "Ele só pediu. E ouviu: hoje."
    ('paraiso', [
        ('zombaria', at(60), at(63), ['E minor', 'starts immediately, no fade in', 'people pass by shaking their heads and mocking', 'restless low strings, sharp oud stabs, a dull frame drum', 'cruel noise'], ['happy', 'bright', 'comic']),
        ('ladrao', at(63), at(65), ['one of the dying criminals speaks up', 'the noise drops away, a solo cello, honest and broken'], ['loud', 'drums', 'happy']),
        ('lembra', at(65), pw(67, 'Eu', 1, -0.3), ['a desperate humble request: remember me', 'a fragile ney flute phrase that asks, over a held chord', 'then the strings breathe in, quiet, the answer is coming'], ['loud', 'drums', 'resolution']),
        ('hoje', pw(67, 'Eu', 1, -0.3), at(68), ['E major', 'continuous sound from the first instant, no fade in', TEMA + ' rises into major on warm strings with harp arpeggios', 'a promise of paradise, today, hope breaking through'], ['dark', 'tense', 'bombastic'] + SEM),
        ('condenado', at(68), at(73), ['tender and thoughtful', 'harp and solo cello keep ' + TEMA + ' softly', 'a condemned man who only asked, and was answered: today', 'ends on a warm held chord'], ['tense', 'loud', 'drums'] + SEM),
    ]),
    # bloco 8: as mulheres perto da cruz · Maria e o discípulo amado · a 3ª frase · "levou Maria pra casa" · cuidado
    ('mae', [
        ('perto', at(73), at(76), ['A minor', 'starts immediately, no fade in', 'a mother standing near the cross of her son', 'very quiet, soft sustained strings and a few harp notes', 'grief held in silence'], ['loud', 'drums', 'happy']),
        ('terceira', at(76), pw(77, 'Aí', 1, -0.3), ['tender anticipation', 'a soft ney flute phrase'], ['loud', 'drums']),
        ('cuidado', pw(77, 'Aí', 1, -0.3), at(79), ['A major', 'continuous sound from the first instant, no fade in', TEMA + ' as an intimate lullaby on harp and solo violin', 'a son caring for his mother while dying, tenderness'], ['dark', 'tense', 'bombastic', 'loud'] + SEM),
        ('casa', at(79), at(81), ['warm and quiet', 'solo cello and harp settle, love that keeps caring until the end', 'ends on a soft chord'], ['tense', 'loud', 'drums'] + SEM),
    ]),
    # bloco 9: as trevas do meio-dia às três · o grito, a 4ª frase · "Meu Deus, por que me abandonaste?" · o Salmo 22 ·
    # acharam que chamava Elias
    ('trevas', [
        ('trevas', at(81), at(83), ['C minor', 'starts immediately, no fade in', 'darkness over the whole land at noon', 'a deep ominous low drone, distant rumbling frame drum, cold high string harmonics', 'dread'], ['happy', 'bright', 'warm']),
        ('brado', at(83), pw(84, 'Eloí', 1, -0.3), ['tension rises', 'tremolo strings crescendo, a frame drum like a heartbeat', 'about three in the afternoon'], ['happy', 'calm', 'resolution']),
        ('abandono', pw(84, 'Eloí', 1, -0.3), at(86), ['C minor', 'continuous sound from the first instant, no fade in', 'the darkest moment: a cry of abandonment', 'a duduk wails ' + TEMA + ' broken and fractured over harsh dissonant low strings', 'anguish, then it empties into a cold drone'], ['happy', 'major key', 'resolution', 'bombastic'] + SEM),
        ('salmo', at(86), at(89), ['remember the psalm: a quiet thread connects', 'harp notes and soft high strings recalling the earlier mystery', 'sorrow with meaning'], ['loud', 'drums', 'happy']),
        ('elias', at(89), at(90), ['confusion in the crowd', 'uneasy plucked oud and low strings, unresolved'], ['happy', 'resolution']),
    ]),
    # bloco 10: a 5ª frase, a sede · o vinagre · a 6ª frase, "Está consumado!" · uma palavra só · a obra terminada
    ('consumado', [
        ('quinta', at(90), pw(91, 'Tenho', 1, -0.3), ['F minor', 'starts immediately, no fade in', 'later, knowing that everything was finished', 'slow, weary low strings, very sparse'], ['loud', 'drums', 'happy']),
        ('sede', pw(91, 'Tenho', 1, -0.3), at(92) + 0.6, ['continuous sound from the first instant', 'almost nothing: ' + TEMA + ' reduced to two fragile high violin notes over a dry drone', 'thirst, exhaustion'], ['loud', 'drums', 'melody', 'full orchestra'] + SEM),
        ('vinagre', at(92) + 0.6, at(93), ['a sponge lifted on a stick', 'dry plucked oud and low strings, bitter'], ['happy', 'loud']),
        ('sexta', at(93), pw(94, 'Está', 1, -0.3), ['held breath before a great word', 'a suspended chord crescendo on high strings, no percussion'], ['resolution', 'melody', 'drums']),
        ('consumado', pw(94, 'Está', 1, -0.3), at(95), ['F major', 'continuous sound from the first instant, no fade in', TEMA + ' in full on the whole string orchestra and harp, strong and noble', 'not defeat but victory, the work is completed'], ['dark', 'tense', 'bombastic', 'sad'] + SEM),
        ('obra', at(95), at(98), ['the strength settles into calm conviction', 'broad warm strings, a steady soft frame drum', 'not the word of someone giving up, the work he came to do'], ['dark', 'tense', 'sad'] + SEM),
    ]),
    # bloco 11: a 7ª frase, a entrega · expirou · o véu se rasga · a terra treme · o Santo dos Santos · o novo e vivo
    # caminho · o centurião: "Realmente este homem era o Filho de Deus!"
    ('veu', [
        ('setima', at(98), pw(99, 'Pai', 1, -0.3), ['D minor', 'starts immediately, no fade in', 'the seventh saying is about to be spoken in a loud voice', 'strings rise softly'], ['loud', 'drums', 'happy']),
        ('entrega', pw(99, 'Pai', 1, -0.3), at(100), ['D major', 'continuous sound from the first instant, no fade in', TEMA + ' descends peacefully on solo cello and harp', 'surrender into the Father\'s hands, peace'], ['dark', 'tense', 'bombastic', 'loud'] + SEM),
        ('expirou', at(100), at(101), ['he breathed his last', 'everything fades to one very quiet high sustained violin note', 'stillness, no melody, no percussion'], ['loud', 'drums', 'melody', 'hit']),
        ('rasgo', at(101), at(102), ['the temple curtain tears from top to bottom', 'a sudden huge swell of tremolo strings tearing upward with a deep frame drum roll', 'awe and terror'], ['happy', 'calm', 'comic', 'silence']),
        ('terremoto', at(102), at(103), ['the earth shakes and the rocks split', 'deep rumbling low drums and low strings, then it settles'], ['happy', 'calm', 'comic']),
        ('santo', at(103), at(106), ['the holy of holies behind the curtain, where no one could enter', 'solemn sacred low strings like a hymn, distant and forbidding', 'reverence'], ['happy', 'fast', 'drums']),
        ('fechada', at(106), at(108), ['the closed door is now open', 'the curtain music rises: warm strings grow and open up like light through a torn veil'], ['dark', 'sad'] + SEM),
        ('caminho', at(108), at(110), ['a new and living way', 'gentle harp and warm strings with ' + TEMA + ' in major, hopeful and luminous'], ['dark', 'tense', 'drums'] + SEM),
        ('centuriao', at(110), at(113), ['a hardened Roman officer looks up at the cross', 'a slow noble build on low strings and soft frame drum', 'awe and recognition, truly this was the Son of God', 'ends on a broad held chord'], ['happy', 'comic', 'bombastic']),
    ]),
    # bloco 12: as sete, uma por uma · o véu não se rasgou porque alguém mereceu · "O caminho está aberto." · a tela final
    ('caminho_aberto', [
        ('sete', at(113), at(121), ['D major', 'starts immediately, no fade in', 'remembering all seven sayings one by one', 'harp arpeggios and warm strings climb step by step, ' + TEMA + ' passes from instrument to instrument', 'gathering emotion'], ['dark', 'tense', 'drums'] + SEM),
        ('mereceu', at(121), pw(123, 'O', 1, -0.5), ['tender anticipation', 'strings breathe in, a held suspended chord'], ['resolution', 'loud', 'drums'] + SEM),
        ('aberto', pw(123, 'O', 1, -0.5), SEGS[123][1] + 1.6, ['D major', 'continuous sound from the first instant, no fade in', 'the final and fullest statement of ' + TEMA + ' on full strings and harp', 'the way is open, luminous and moving'], ['dark', 'tense', 'bombastic'] + SEM),
        ('tela_final', SEGS[123][1] + 1.6, FIM, ['the theme settles softly on harp and solo cello', 'ends on a long warm sustained string chord that fades out'], ['tense', 'loud', 'drums'] + SEM),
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
    tot, erro = 0.0, False
    for k, (nome, secoes) in enumerate(PECAS):
        dur = sum(b - a for _, a, b, _, _ in secoes); tot += dur
        curtas = [f'{n} {b - a:.2f}' for n, a, b, _, _ in secoes if b - a < 3]
        buraco = [f'{secoes[j][0]}' for j in range(1, len(secoes)) if abs(secoes[j][1] - secoes[j - 1][2]) > 0.01]
        if k and abs(secoes[0][1] - PECAS[k - 1][1][-1][2]) > 0.01: buraco.append('início da peça')
        print(f'{nome}: {dur:.1f} s, de {secoes[0][1]:.2f} a {secoes[-1][2]:.2f} s, {len(secoes)} seções'
              + (f'  ✘ curtas: {curtas}' if curtas else '') + (f'  ✘ buraco: {buraco}' if buraco else ''))
        erro |= bool(curtas or buraco)
    print(f'total {tot:.1f} s de música')
    if erro: sys.exit('✘ corrija as seções antes de gerar')
    if so_plano: sys.exit()
    for nome, secoes in PECAS:
        mp3, js = os.path.join(SONS, nome + '.mp3'), os.path.join(SONS, nome + '.json')
        if (so and nome not in so) or (os.path.exists(mp3) and refazer != nome):
            continue
        corpo = {'model_id': 'music_v1', 'composition_plan': plano(secoes), 'respect_sections_durations': True}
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
