"""Capa em pé (1080x1920) a partir da miniatura aprovada do longo: o rosto, o nome e o cão da mesma arte, empilhados.
   python3 episodios/jezabel-vertical/capa.py    grava episodios/jezabel-vertical/capa-vertical.jpg"""
import os
import numpy as np
from PIL import Image, ImageFilter
AQUI = os.path.dirname(os.path.abspath(__file__))
arte = Image.open(os.path.join(AQUI, '..', 'jezabel-historia-novo', 'miniatura-a.jpg')).convert('RGB')
W, H = 1080, 1920
sm = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def recorte(x0, y0, x1, y1, k):
    r = arte.crop((x0, y0, x1, y1)); return np.asarray(r.resize((round(r.width * k), round(r.height * k)), Image.LANCZOS)).astype(float)
Y, X = np.mgrid[0:H, 0:W].astype(float)
fundo = np.array([4., 7., 16.]); q = np.ones((H, W, 3)) * fundo
def cola(img, x, y, alfa):
    h, w = img.shape[:2]; y0, y1, x0, x1 = max(0, y), min(H, y + h), max(0, x), min(W, x + w)
    a = alfa[y0 - y:y1 - y, x0 - x:x1 - x, None]; q[y0:y1, x0:x1] = q[y0:y1, x0:x1] * (1 - a) + img[y0 - y:y1 - y, x0 - x:x1 - x] * a
# rosto
KR, YR = 1.40, 40
f = recorte(0, 0, 780, 940, KR); h, w = f.shape[:2]; yy, xx = np.mgrid[0:h, 0:w].astype(float)
cola(f, -8, YR, sm(yy, 0, 70) * (1 - sm(yy, 960, 1270)))
# cão
KD = 1.55
c = recorte(960, 500, 1640, 940, KD); h, w = c.shape[:2]; yy, xx = np.mgrid[0:h, 0:w].astype(float)
manto = sm(xx + (h - yy) * 1.1, 330, 560)  # tira a manga vermelha do canto
cola(c * 1.12, 540 - round((1277 - 960) * KD), 1235, sm(yy, 0, 130) * (1 - sm(yy, h - 90, h)) * sm(xx, 0, 170) * (1 - sm(xx, w - 150, w)) * manto)
# nome: só o dourado da arte, com sombra
n = recorte(822, 205, 1672, 495, 1.2); ouro = np.clip((n[..., 0] - n[..., 2] - 25) / 50, 0, 1)
h, w = ouro.shape; x, y = (W - w) // 2, 1005
m = Image.new('L', (W, H)); m.paste(Image.fromarray((ouro * 255).astype('uint8')), (x, y))
s = np.asarray(m.filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(9))).astype(float)[..., None] / 255
q = q * (1 - 0.92 * np.clip(s * 1.3, 0, 1)); cola(n, x, y, ouro)
Image.fromarray(np.clip(q, 0, 255).astype('uint8')).save(os.path.join(AQUI, 'capa-vertical.jpg'), quality=93)
