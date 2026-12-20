#!/usr/bin/env python3
# Música composta para o longo "Os 7 nomes de Deus" (molde: pilatos-lavou-as-maos/musica.py): peças da ElevenLabs Music
# (music_v1, plano de composição com seções), cada seção com a duração do trecho da narração que ela acompanha, para a
# música mudar onde a cena muda. Gera só o que ainda não existe em sons/ (cada geração gasta crédito).
#   python3 episodios/nomes-de-deus-en/musica.py [--so-plano] [--so hagar] [--refazer hagar]
# Uma peça por bloco (2026-12-15, depois do piloto do bloco 11). O tema: quatro notas simples, que abrem em cada nome
# de Deus e inteiras em "Tu és o Deus que me vê". Antes de rodar: node episodios/nomes-de-deus-en/tempos_som.cjs
import json, os, re, subprocess, sys, time, urllib.error, urllib.request

AQUI = os.path.dirname(os.path.abspath(__file__))
SONS = os.path.join(AQUI, 'sons')
os.makedirs(SONS, exist_ok=True)
API = 'https://api.elevenlabs.io'

# os tempos vêm do som.json (node tempos_som.cjs o refaz a partir do data.js): início, fim, texto e o tempo de cada palavra
SEGS = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))['SEGS']
FIM = json.load(open(os.path.join(AQUI, 'som.json'), encoding='utf-8'))['DURATION']
at = lambda i: SEGS[i][0] - 0.25


def pw(i, w, n=1, d=0.0):
    """instante da n-ésima vez da palavra w na frase i"""
    nz = lambda x: re.sub(r'[^\w]', '', x, flags=re.U).lower()
    ws = [x for x in SEGS[i][2].replace('|', ' ').split() if x]
    ks = [k for k, x in enumerate(ws) if nz(x) == nz(w)]
    if len(ks) < n: sys.exit(f'✘ frase {i}: sem a palavra "{w}" ({n}ª vez)')
    return SEGS[i][4][ks[n - 1]] + d


GLOBAL = ['cinematic film score for an animated biblical story', 'intimate and emotional, one simple memorable four-note theme that returns and grows',
          'ancient Middle East colour: duduk, ney flute, oud, harp, warm string orchestra, soft frame drum',
          'live recorded orchestra', 'wide stereo', 'large hall reverb', 'high production value', 'instrumental']
NEG = ['vocals', 'singing', 'choir', 'lyrics', 'spoken words', 'rap', 'electronic beats', 'synth pop', 'electric guitar', 'modern drum kit', 'solo piano', 'epic trailer hits', 'bombastic brass']
SEM = ['silence', 'pause']          # nas seções em que o modelo não pode calar (os nomes)
NOME = 'the simple noble four-note theme blooms in full on warm strings with harp arpeggios, continuous sound from the first instant, no silence'

# (nome, [(seção, início, fim, estilos +, estilos -)])
# Cada peça acompanha um bloco (ou dois blocos curtos); cada seção, um trecho da narração. Onde um nome de Deus é
# falado, uma seção própria começa 0,3 s antes dele e vai até o fim do respiro: é ali que o tema abre.
PECAS = [
    # blocos 1 e 2: a pergunta do gancho · os três que não deram nome · "um detalhe" · a promessa · Jacó luta de noite
    ('abertura', [
        ('pergunta', 0.0, at(2), ['D minor', 'starts immediately, no fade in', 'one soft deep frame drum hit, then a lone duduk asks a short mysterious phrase over a low drone', 'a riddle, quiet intrigue'], ['loud', 'happy', 'full orchestra']),
        ('tres', at(2), at(5), ['a steady pulsing frame drum and a low string ostinato drive forward', 'three quick dramatic glimpses: fire, a mountain, a rock', 'urgent but controlled'], ['happy', 'slow', 'resolution']),
        ('nenhum', at(5), at(7), ['the pulse drops out', 'sparse, a single plucked oud and a held high string note', 'hush, a secret detail'], ['loud', 'drums', 'full orchestra']),
        ('detalhe', at(7), at(9), ['curiosity builds', 'plucked oud ostinato returns with harp, low strings rise step by step', 'the listener leans in'], ['sad', 'resolution']),
        ('promessa', at(9), at(10), ['a warm string swell that stays unresolved', 'anticipation, a promise of an answer at the end'], ['resolution', 'final chord', 'drums']),
        ('historia', at(10), at(11), ['calm and warm, a storyteller explaining', 'gentle harp and soft sustained strings'], ['tense', 'loud', 'drums']),
        ('jaco', at(11), at(13), ['night, a man wrestling a stranger until dawn', 'tense low strings, a restless frame drum pattern, duduk phrases that ask and get no answer', 'dark blue night, struggle'], ['happy', 'resolution', 'bright']),
        ('guarda', at(13), at(14), ['the struggle stops, one suspended unresolved chord on strings', 'a question left hanging, quiet'], ['resolution', 'drums', 'loud']),
    ]),
    # bloco 3: a sarça · a voz · terra santa · "Visto. Escutado." · as duas perguntas · "Eu Sou o que Sou"
    ('sarca', [
        ('deserto', at(14), at(15), ['D minor', 'starts immediately, no fade in', 'a shepherd alone in a vast desert', 'solo ney flute over a wide quiet drone'], ['loud', 'drums', 'tense']),
        ('fogo', at(15), at(17), ['wonder and mystery, a bush that burns and is not consumed', 'shimmering tremolo high strings, soft harp glints, a low note grows underneath', 'awe, something is calling'], ['happy', 'drums', 'comic']),
        ('santa', at(17), at(19), ['holy ground, deep reverence', 'broad slow low strings like a hymn, very warm', 'God speaks: he has seen and he has heard', 'solemn and tender'], ['tense', 'fast', 'drums']),
        ('visto', at(19), at(20), ['very quiet', 'two soft separate harp notes with space around them, a held soft string chord', 'remember these two words'], ['loud', 'drums', 'melody']),
        ('perguntas', at(20), pw(23, 'I', 1, -0.3), ['tentative, a small man asking big questions', 'hesitant plucked oud phrases answered by low strings', 'rising expectation toward an answer'], ['resolution', 'loud']),
        ('eu_sou', pw(23, 'I', 1, -0.3), at(24), ['D major', 'majestic and still: one broad luminous chord opens on full strings, then ' + NOME, 'awe, the name I AM'], ['dark', 'tense', 'bombastic'] + SEM),
        ('quem', at(24), at(25), ['settles gently', 'the four-note theme once more, softly, on harp and solo cello', 'thoughtful, at rest', 'ends on a soft sustained chord'], ['tense', 'loud', 'drums'] + SEM),
    ]),
    # bloco 4: a espera de Abrão · Deus aparece aos 99 · El Shaddai · os nomes novos · o riso · Isaque
    ('espera', [
        ('espera', at(25), at(28), ['G minor', 'starts immediately, no fade in', 'patience and long waiting, an old man under the stars', 'a slow ticking plucked oud like time passing, long sustained strings', 'years go by, nothing happens'], ['fast', 'loud', 'drums', 'happy']),
        ('aparece', at(28), pw(28, 'In', 1, -0.2), ['after decades, God appears', 'strings rise slowly and warmly from low to high', 'solemn expectation'], ['comic', 'drums']),
        ('el_shaddai', pw(28, 'In', 1, -0.2), at(29), ['G major', NOME, 'strong and warm, God Almighty'], ['dark', 'tense', 'bombastic'] + SEM),
        ('nomes', at(29), at(30), ['gentle and hopeful', 'harp and light strings', 'new names, a new beginning'], ['dark', 'tense', 'drums']),
        ('riso', at(30), at(33), ['warm gentle humour, an old couple laughing at an impossible promise', 'light pizzicato strings, playful ney flute, soft frame drum taps', 'smiling, never silly'], ['dark', 'sad', 'cartoon', 'slapstick']),
        ('isaque', at(33), at(35), ['a tender lullaby on harp and solo cello, a child is born', 'then the last two seconds darken slightly with one low held note, a hint of a mountain to come'], ['loud', 'drums', 'comic']),
    ]),
    # bloco 5: o deserto de Sur · sede e água amarga · o arbusto e a água boa · Jeová Rafá
    ('sede', [
        ('sur', at(35), at(37), ['A minor', 'starts immediately, no fade in', 'a people walking through a dry desert', 'slow dry frame drum pulse, plucked oud, a tired duduk line'], ['happy', 'lush', 'fast']),
        ('amarga', at(37), at(40), ['thirst, three days with no water, then bitter water', 'parched and tense, sour dissonant duduk bends, low strings grumble', 'a crowd starting to complain'], ['happy', 'resolution', 'sweet']),
        ('boa', at(40), at(41), ['relief: the water turns sweet', 'harp glissandi like water, warm strings open up', 'release, fresh'], ['dark', 'tense', 'dissonant']),
        ('cura', at(41), pw(41, 'In', 1, -0.2), ['warm strings rise with calm confidence', 'God speaks kindly'], ['dark', 'tense', 'drums'] + SEM),
        ('jeova_rafa', pw(41, 'In', 1, -0.2), at(42), ['A major', NOME, 'healing, gentle strength'], ['dark', 'tense', 'bombastic'] + SEM),
        ('agua', at(42), at(43), ['settles softly', 'a few harp notes like drops of water, soft sustained strings', 'ends on a quiet chord'], ['loud', 'drums', 'tense'] + SEM),
    ]),
    # bloco 6: a batalha · Moisés na colina · mãos erguidas e caídas · Arão e Hur · o altar · Jeová Nissi
    ('batalha', [
        ('ataque', at(43), at(45), ['E minor', 'starts immediately, no fade in', 'an ancient battle begins', 'driving frame drums and low hand drums, urgent string ostinato, oud strummed hard', 'danger, movement'], ['happy', 'slow', 'gentle']),
        ('colina', at(45), at(47), ['the drums move far away', 'a man on a hilltop above the battle holding a staff', 'suspended high strings, something strange is happening'], ['loud', 'resolution']),
        ('maos', at(47), at(48), ['the music surges up strong, then sinks down weak, then surges again', 'the battle follows his raised hands', 'drums come and go with the surges'], ['calm', 'static']),
        ('cansaco', at(48), at(50), ['weariness, heavy arms, the pulse slows', 'then two friends hold him up: steady warm supporting strings, brotherhood', 'holding on until sunset, golden light'], ['fast', 'comic']),
        ('vitoria', at(50), pw(50, 'Jehovah', 1, -0.3), ['victory without boasting', 'a broad relieved string phrase, a few stones being laid, calm after battle'], ['dark', 'tense', 'bombastic'] + SEM),
        ('jeova_nissi', pw(50, 'Jehovah', 1, -0.3), at(51), ['E major', NOME, 'noble, a banner raised'], ['dark', 'tense', 'bombastic'] + SEM),
        ('altar', at(51), at(52), ['quiet and curious', 'a few plucked oud notes over a soft held chord', 'notice this detail'], ['loud', 'drums'] + SEM),
    ]),
    # bloco 7: a pausa do aplicativo · "faltam três nomes"
    ('pausa', [
        ('app', at(52), at(55), ['C major', 'starts immediately, no fade in', 'light, clear and friendly', 'gentle harp pattern and soft pizzicato strings', 'simple and uncluttered, a short friendly break'], ['dark', 'tense', 'drums', 'sad', 'epic']),
        ('faltam', at(55), at(56), ['the mystery returns', 'low strings enter under the harp and rise', 'three names left, anticipation'], ['resolution', 'happy']),
    ]),
    # bloco 8: o esconderijo · Gideão malhando trigo · "poderoso guerreiro" · a queixa · "eu estarei com você" · o fogo
    # da rocha · "Paz seja com você" · Jeová Shalom
    ('gideao', [
        ('esconderijo', at(56), at(58), ['D minor', 'starts immediately, no fade in', 'a people hiding in caves from raiders', 'low dark drone, distant threatening hand drums, fearful'], ['happy', 'bright', 'fast']),
        ('trigo', at(58), at(59), ['a timid man working in secret', 'a small furtive plucked oud pattern, quiet, glancing over his shoulder'], ['loud', 'heroic', 'full orchestra']),
        ('guerreiro', at(59), at(61), ['a warm light arrives: a soft luminous string chord', 'a noble phrase that does not match the timid oud, gentle irony', 'he is called a mighty warrior'], ['dark', 'bombastic']),
        ('queixa', at(61), at(63), ['an honest aching complaint', 'solo duduk lament over low strings', 'why did all this happen, he feels abandoned and small'], ['happy', 'resolution', 'drums']),
        ('contigo', at(63), at(64), ['simple, steady and warm', 'low strings in calm even chords, quiet strength', 'I will be with you'], ['tense', 'loud', 'drums']),
        ('fogo', at(64), at(66), ['a sudden flare: fire rises from a rock', 'tremolo strings flash upward, a deep drum, awe turning to fear', 'he realises who he was speaking to'], ['happy', 'calm', 'comic']),
        ('paz', at(66), pw(67, 'Jehovah', 1, -0.3), ['fear melts into calm', 'the tremolo dissolves into slow harp and soft warm strings', 'peace be with you, do not be afraid'], ['dark', 'tense', 'drums'] + SEM),
        ('jeova_shalom', pw(67, 'Jehovah', 1, -0.3), at(69), ['D major', NOME, 'the most peaceful and gentle statement of the theme, then it settles to a soft held chord and one plucked oud note'], ['dark', 'tense', 'bombastic', 'loud'] + SEM),
    ]),
    # bloco 9: a subida · a ordem · "Meu pai!" · "Deus mesmo há de prover" · a faca · "Não toque no rapaz" · o carneiro ·
    # Jeová Jiré · o templo · o Cordeiro de Deus
    ('moria', [
        ('subida', at(69), at(71), ['C minor', 'starts immediately, no fade in', 'a slow heavy three day climb', 'a slow walking pulse on low plucked strings, a weight on the shoulders'], ['happy', 'fast', 'bright']),
        ('ordem', at(71), at(72), ['grave and sorrowful', 'slow low strings, each chord like a heavy word', 'a father told to give up his only son'], ['happy', 'drums', 'fast']),
        ('meu_pai', at(72), at(76), ['intimate, a father and his young son walking', 'solo cello and a fragile harp, a small innocent phrase like a child asking a question', 'aching tenderness'], ['loud', 'drums', 'full orchestra']),
        ('prover', at(76), at(77), ['faith inside pain', 'the walking pulse resumes, warm strings underneath, the two walk on together'], ['happy', 'comic']),
        ('faca', at(77), at(78), ['tension rises to its peak', 'tremolo strings crescendo, a frame drum like a heartbeat getting faster', 'an altar, a rope, a knife'], ['calm', 'happy', 'resolution']),
        ('nao_toque', at(78), at(79), ['the tension is cut off at once by a voice from heaven', 'luminous high strings, sudden light, release'], ['dark', 'drums'] + SEM),
        ('carneiro', at(79), pw(80, 'Jehovah', 1, -0.3), ['relief and tears', 'warm strings descend gently, harp', 'he looks up and sees a ram'], ['tense', 'drums'] + SEM),
        ('jeova_jire', pw(80, 'Jehovah', 1, -0.3), at(81), ['C major', NOME, 'deeply moving, gratitude, the Lord will provide'], ['dark', 'tense', 'bombastic'] + SEM),
        ('templo', at(81), at(82), ['time passes: broad and majestic but distant', 'full slow strings, a temple on the same mountain'], ['tense', 'comic'] + SEM),
        ('cordeiro', at(82), at(83), ['reverent and luminous', 'the four-note theme on soft high strings and harp', 'the Lamb of God, holy and quiet', 'ends on a long soft chord'], ['dark', 'drums', 'loud'] + SEM),
    ]),
    # bloco 10: a conta dos seis · "o sétimo é diferente" (acaba num ré grave, de onde nasce a peça da Hagar)
    ('conta', [
        ('seis', at(83), at(86), ['D minor', 'starts immediately, no fade in', 'counting and noticing a pattern', 'neat quiet pizzicato strings and plucked oud in an even pattern, curiosity building'], ['loud', 'sad', 'epic']),
        ('setimo', at(86), at(87), ['the pattern stops', 'a hush, then one deep sustained low D on cellos and basses, a turn in the story', 'ends on the open low D drone'], ['happy', 'resolution', 'drums']),
    ]),
    # bloco 11 (piloto de 2026-12-15, aprovado pelo ouvido do Giovanni): gerado com os tempos da narração de antes dos
    # respiros; os trechos entre as frases não mudaram, então as duas peças continuam valendo como estão.
    ('hagar', [
        ('pergunta', at(87) - 0.0, at(88), ['D minor', 'starts immediately, no fade in', 'quiet and curious', 'a low cello drone and a few soft single harp notes', 'intimate, a secret about to be told'], ['loud', 'fast', 'drums']),
        ('casa', at(88), at(91), ['uneasy calm inside a tent', 'slow plucked oud over low sustained strings', 'a ney flute hints at a sad four-note theme', 'restrained, something is wrong in this house'], ['loud', 'happy', 'epic']),
        ('fuga', at(91), at(94), ['tension rises for a few seconds with a soft frame drum pulse and trembling strings, then it empties out', 'a lone duduk lament over a wide desolate drone', 'a pregnant woman alone in the desert', 'lonely, exposed'], ['happy', 'resolution', 'full orchestra']),
        ('sem_nome', at(94), at(96), ['almost silent', 'one very quiet high sustained violin note', 'emptiness, nobody calls her by her name', 'no melody', 'no percussion'], ['loud', 'drums', 'melody', 'hit']),
        ('fonte', at(96), at(98), ['wonder at a spring of water in the desert', 'gentle harp arpeggios enter', 'warm strings slowly swell', 'a solo cello plays the four-note theme tenderly for the first time', 'someone finally says her name'], ['dark', 'tense', 'loud']),
        ('ouviu', at(98), pw(99, 'Hagar', 1, -0.3), ['tender and hopeful', 'strings rising step by step', 'harp continues', 'growing warmth, building toward a revelation'], ['dark', 'sad ending']),
        ('suspenso', pw(99, 'Hagar', 1, -0.3), pw(99, 'You', 1, -0.06), ['a held suspended chord', 'anticipation, held breath before the answer', 'crescendo on high strings', 'no percussion'], ['resolution', 'melody']),
        ('deus_me_ve', pw(99, 'You', 1, -0.06), at(102), ['D major', 'the emotional climax: the four-note theme in full, warm strings and harp', 'noble, luminous, moving, tears of relief', 'starts with a full warm bloom then settles into a gentle flowing accompaniment'], ['dark', 'tense', 'bombastic']),
        ('visto', at(102), at(104), ['resolution', 'the four-note theme one last time, softly, on harp and solo cello', 'peaceful, seen and heard', 'ends on one long warm sustained string chord that fades out'], ['tension', 'loud', 'drums']),
    ]),
    # o clímax à parte: na peça inteira o modelo calou a seção do nome (quase 10 s de silêncio); sozinha, ela começa
    # cheia no instante de "Tu és o Deus que me vê"
    ('hagar_nome', [
        ('deus_me_ve', pw(99, 'You', 1, -0.06), at(102), ['D major', 'starts immediately at full warmth, no fade in, no silence', 'the emotional climax: a simple noble four-note theme in full on warm strings with harp arpeggios', 'luminous, moving, tears of relief', 'continuous sound from the first instant, then settles into a gentle flowing accompaniment'], ['dark', 'tense', 'bombastic', 'silence', 'pause']),
        ('visto', at(102), at(104), ['resolution', 'the same four-note theme one last time, softly, on harp and solo cello over sustained strings', 'peaceful, seen and heard', 'continuous, no silence', 'ends on one long warm sustained string chord that fades out'], ['tension', 'loud', 'drums', 'silence']),
    ]),
    # blocos 12 e 13: "Deus continuou vendo" · o choro · o anjo chama de novo · a fonte · a pergunta do começo ·
    # "El Roí. O Deus que me vê." · quem se sente invisível · o convite · a tela final
    ('final', [
        ('embora', at(104), at(106), ['D minor', 'starts immediately, no fade in', 'years later, sent away into the same desert', 'the lone duduk lament returns over a wide drone, the water is gone'], ['happy', 'drums', 'bright']),
        ('choro', at(106), at(107), ['the most fragile moment', 'solo cello, slow and almost breaking, very few notes', 'a mother who cannot watch her child die'], ['loud', 'drums', 'full orchestra']),
        ('de_novo', at(107), at(108), ['warm strings enter underneath like an answer', 'the four-note theme returns tenderly', 'she is called by her name again, do not be afraid'], ['dark', 'tense', 'drums'] + SEM),
        ('fonte', at(108), at(109), ['her eyes open: harp arpeggios like water, light strings', 'quiet wonder, a spring'], ['dark', 'tense', 'drums'] + SEM),
        ('volta', at(109), at(111), ['the mysterious duduk phrase of a riddle, but now warm and close to its answer', 'soft pulse on low strings, rising'], ['loud', 'sad'] + SEM),
        ('ninguem_via', at(111), pw(111, 'In', 1, -0.3), ['tender anticipation', 'strings rise step by step toward the answer, harp continues'], ['dark', 'drums'] + SEM),
        ('el_roi', pw(111, 'In', 1, -0.3), at(112), ['D major', NOME, 'the final and fullest statement, the answer of the whole story, luminous and moving'], ['dark', 'tense', 'bombastic'] + SEM),
        ('invisivel', at(112), at(113), ['intimate, speaking to one person who feels invisible', 'the four-note theme softly on harp and solo cello over warm sustained strings', 'comfort, you are seen'], ['tense', 'loud', 'drums'] + SEM),
        ('convite', at(113), SEGS[113][1] + 0.2, ['warm and gentle, the same accompaniment flows on', 'hopeful, an open door'], ['tense', 'loud', 'drums', 'sad'] + SEM),
        ('tela_final', SEGS[113][1] + 0.2, FIM, ['one last soft statement of the four-note theme on harp', 'ends on a long warm sustained string chord that fades out'], ['tense', 'loud', 'drums'] + SEM),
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
