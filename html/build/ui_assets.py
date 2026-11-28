"""Peças da interface v8.0 (molduras, divisores, teclas, fontes) -> <saida>/*.png|*.woff2.

Uso: python3 -I ui_assets.py <pasta_dos_pacotes_extraidos> <pasta_fontes_fontsource> <saida>
- Kenney Fantasy UI Borders (CC0): molduras 9-fatias recoloridas em ouro antigo / bronze.
- Brakkosaur Basic Pack: teclas (W A S D, setas, Espaço, Shift, Esc, tecla em branco para letras desenhadas por CSS).
- Fontes OFL 1.1 (Pixelify Sans, Jacquarda Bastarda 9) vindas do pacote @fontsource no npm.
O build.py troca @@nome@@ no ui.css pelo arquivo em base64.
"""
import sys, os, glob, shutil
import numpy as np
from PIL import Image

SRC, FONTS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
K = glob.glob(os.path.join(SRC, 'kenney_fantasy-ui-borders__*', 'PNG', 'Default'))[0]
B = glob.glob(os.path.join(SRC, 'Free_Basic_Pixel_Art_Asset_Pack_v1.0_do_Brakkosaur__*', '*', 'Full Free Basic Asset Pack'))[0]


def tinted(path, rgb, alpha=1.0):
    im = Image.open(path).convert('RGBA')
    a = np.array(im).astype(np.float32)
    out = np.zeros_like(a)
    out[..., :3] = np.array(rgb, np.float32)
    out[..., 3] = a[..., 3] * alpha
    return Image.fromarray(out.astype(np.uint8), 'RGBA')


def shadowed(fg, shadow_rgb, dx=1, dy=1):
    """linha com sombra de 1 px (relevo de pixel art)"""
    a = np.array(fg)
    sh = np.zeros_like(a)
    sh[..., :3] = shadow_rgb
    sh[..., 3] = np.roll(np.roll(a[..., 3], dy, 0), dx, 1)
    base = Image.fromarray(sh, 'RGBA')
    base.alpha_composite(fg)
    return base


GOLD, GOLD_D, BRONZE, INK = (214, 168, 69), (92, 62, 20), (150, 108, 46), (16, 12, 9)


def frame(idx, line, shadow, fill_rgb, fill_a, name):
    border = tinted(os.path.join(K, 'Border', 'panel-border-%03d.png' % idx), line)
    panel = tinted(os.path.join(K, 'Panel', 'panel-%03d.png' % idx), fill_rgb, fill_a)
    out = panel.copy()
    out.alpha_composite(shadowed(border, shadow))
    out.save(os.path.join(OUT, name + '.png'))


frame(26, GOLD, GOLD_D, INK, .965, 'win')        # janelas
frame(22, BRONZE, (40, 28, 12), (26, 20, 15), .92, 'card')   # cartões
frame(12, GOLD, GOLD_D, (30, 22, 14), .95, 'btnf')   # moldura de botão grande (título)
for i, nm in [(0, 'div'), (3, 'div2')]:
    p = sorted(glob.glob(os.path.join(K, 'Divider', '*.png')))[i]
    shadowed(tinted(p, GOLD), GOLD_D).save(os.path.join(OUT, nm + '.png'))

KEYS = Image.open(os.path.join(B, '10_UI_Elements', 'UI_Buttons.png')).convert('RGBA')
for nm, r in {'k_w': (18, 2, 12, 12), 'k_a': (2, 18, 12, 12), 'k_s': (18, 18, 12, 12), 'k_d': (34, 18, 12, 12), 'k_blank': (2, 50, 12, 12),
              'k_esc': (4, 194, 24, 12), 'k_shift': (2, 242, 28, 12), 'k_space': (2, 258, 44, 12)}.items():
    x, y, w, h = r
    KEYS.crop((x, y, x + w, y + h)).save(os.path.join(OUT, nm + '.png'))

for src, dst in [('pixelify-sans-latin-400-normal.woff2', 'f_px4.woff2'), ('pixelify-sans-latin-700-normal.woff2', 'f_px7.woff2'),
                 ('jacquard-24-latin-400-normal.woff2', 'f_goth.woff2')]:
    m = glob.glob(os.path.join(FONTS, '*', 'package', 'files', src))
    if not m:
        raise SystemExit('fonte não encontrada: ' + src)
    shutil.copy(m[0], os.path.join(OUT, dst))
print('ui ok:', ', '.join(sorted(os.listdir(OUT))))


# ---------- botões de pixel (12x12, 9 fatias de 4 px): ouro, escuro, vermelho, ciano ----------
def pixbtn(name, hi, body, lo, line, rim):
    W = 12
    a = np.zeros((W, W, 4), np.uint8)
    for y in range(W):
        for x in range(W):
            corner = (x in (0, W - 1)) and (y in (0, W - 1))
            if corner:
                continue
            if x in (0, W - 1) or y in (0, W - 1):
                a[y, x] = (*line, 255)
                continue
            if y <= 2:
                c = hi
            elif y >= W - 3:
                c = lo
            else:
                c = body
            if x == 1 and 2 < y < W - 3:
                c = rim
            a[y, x] = (*c, 255)
    # cantos internos do contorno (arredonda o pixel)
    for (x, y) in ((1, 1), (W - 2, 1), (1, W - 2), (W - 2, W - 2)):
        a[y, x] = (*line, 255)
    Image.fromarray(a, 'RGBA').save(os.path.join(OUT, name + '.png'))


pixbtn('b_gold', (255, 236, 168), (226, 174, 74), (160, 104, 30), (42, 24, 6), (250, 206, 110))
pixbtn('b_dark', (70, 56, 44), (38, 30, 24), (20, 15, 11), (8, 6, 4), (58, 46, 36))
pixbtn('b_red', (255, 150, 130), (214, 70, 58), (130, 30, 26), (40, 8, 6), (240, 110, 96))
pixbtn('b_cyan', (200, 255, 255), (70, 210, 220), (24, 120, 140), (6, 30, 36), (130, 240, 245))
print('botões ok')
