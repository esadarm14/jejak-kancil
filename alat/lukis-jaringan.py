"""Melukis dua gambar pola untuk lab tubuh: derau lembut dan pembuluh darah yang bercabang. Tepinya bersambung.
Pakai: python3 alat/lukis-jaringan.py  (butuh Pillow)"""
import math, random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

KE = Path(__file__).resolve().parent.parent / 'gambar' / 'lab'
U = 512

def derau():
    random.seed(4)
    jumlah = [0.0] * (U * U)
    for o, kuat in ((4, .5), (8, .28), (16, .14), (32, .08)):
        kecil = Image.new('L', (o, o)); kecil.putdata([random.randint(0, 255) for _ in range(o * o)])
        besar = Image.new('L', (o * 3, o * 3))
        for x in range(3):
            for y in range(3): besar.paste(kecil, (x * o, y * o))
        s = besar.resize((U * 3, U * 3), Image.BICUBIC).crop((U, U, U * 2, U * 2)).getdata()
        jumlah = [a + b * kuat for a, b in zip(jumlah, s)]
    lo, hi = min(jumlah), max(jumlah); im = Image.new('L', (U, U)); im.putdata([round((v - lo) / (hi - lo) * 255) for v in jumlah]); return im

def urat():
    random.seed(11); B = U * 2; im = Image.new('L', (B, B)); d = ImageDraw.Draw(im)
    def titik(x, y, r, w):
        for a in (-B, 0, B):
            for b in (-B, 0, B):
                if -r <= x % B + a <= B + r and -r <= y % B + b <= B + r: d.ellipse([x % B + a - r, y % B + b - r, x % B + a + r, y % B + b + r], fill=w)
    def cabang(x, y, arah, tebal, sisa):
        bengkok = random.uniform(-.02, .02); mulai = 0
        while sisa > 0 and tebal > .8:
            mulai = min(1, mulai + .03); titik(x, y, tebal * mulai, int(110 + min(1, tebal / 6) * 145)); bengkok += random.uniform(-.012, .012); bengkok *= .93; arah += bengkok + random.uniform(-.05, .05)
            x += math.cos(arah) * 2; y += math.sin(arah) * 2; sisa -= 2; tebal *= .9975
            if random.random() < .013: s = random.choice((-1, 1)); cabang(x, y, arah + s * random.uniform(.5, .95), tebal * random.uniform(.5, .72), sisa * .7); arah -= s * .16
    for _ in range(9): cabang(random.uniform(0, B), random.uniform(0, B), random.uniform(0, 6.3), random.uniform(3.6, 6.2), 900)
    return im.filter(ImageFilter.GaussianBlur(1.1)).resize((U, U), Image.LANCZOS)

derau().save(KE / 'pola-derau.webp', quality=82); urat().save(KE / 'pola-urat.webp', quality=86)
