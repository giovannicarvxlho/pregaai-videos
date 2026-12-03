# Os testes da capa: como ela aparece no feed do celular (168×94 no longo, 94×167 no Short) e em preto e branco;
# na capa vertical, também como a grade do perfil do TikTok e do Instagram a mostra (o miolo 3:4, y 240 a 1680, numa
# célula de 130×173), com o canto do contador de views marcado. Junta tudo numa folha só para comparar versões.
# Uso: python3 tools/testar_capa.py out/<ep>-miniatura-a.png out/<ep>-miniatura-b.png ... [-o folha.png]
import sys
from PIL import Image, ImageDraw, ImageOps

args = sys.argv[1:]
out = args[args.index('-o') + 1] if '-o' in args else 'out/teste-capas.png'
files = [a for i, a in enumerate(args) if a != '-o' and (i == 0 or args[i - 1] != '-o')]
ims = [Image.open(f).convert('RGB') for f in files]
rows = []
for f, im in zip(files, ims):
    wide = im.width > im.height
    big = im.resize((480, 270) if wide else (270, 480))
    small = im.resize((168, 94) if wide else (94, 167), Image.LANCZOS)
    grade = None
    if not wide:  # a grade do perfil: o miolo 3:4 da capa 1080×1920, com o contador de views no canto de baixo à esquerda
        k = im.width / 1080
        grade = im.crop((0, round(240 * k), im.width, round(1680 * k))).resize((130, 173), Image.LANCZOS)
        ImageDraw.Draw(grade).rectangle((0, 173 - 24, 56, 172), outline=(255, 0, 0))
    rows.append((f, big, small, ImageOps.grayscale(small).convert('RGB'), grade))
h = sum(max(b.height, 200) + 40 for _, b, *_ in rows) + 10
sheet = Image.new('RGB', (480 + 3 * 200 + 50, h), 'white')
d, y = ImageDraw.Draw(sheet), 10
for f, big, small, gray, grade in rows:
    sheet.paste(big, (10, y)); sheet.paste(small, (510, y)); sheet.paste(gray, (510 + small.width + 20, y))
    if grade:
        x = 510 + 2 * small.width + 60
        sheet.paste(grade, (x, y)); d.text((x, y + grade.height + 4), 'grade (contador em vermelho)', fill='black')
    d.text((10, y + big.height + 6), f, fill='black'); y += max(big.height, 200) + 40
sheet.save(out)
print(out)
