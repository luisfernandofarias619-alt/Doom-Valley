"""Atlas 'v8b2': chefes fáceis da v8.2, arte de chierit (chierit.itch.io), licença CC-BY 4.0 (crédito no jogo).
- Demon Slime FREE v1.0 -> Demônio-Lodo
- Frost Guardian FREE v1.0 -> Guardião de Gelo

Uso:
    python3 -I assets_bosses.py <pasta_dos_pacotes> <pasta_atlas>
"""
import sys, os, glob, re
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas

SRC, OUT = sys.argv[1], sys.argv[2]
def one(pat):
    L = sorted(glob.glob(os.path.join(SRC, pat), recursive=True)); assert L, pat; return L[0]
DS = one('boss_demon_slime_FREE_v1.0__*/boss_demon_slime_FREE_v1.0/individual sprites')
FG = one('Frost_Guardian_FREE_v1.0__*/Frost_Guardian_FREE_v1.0/PNG files')
num = lambda f: int(re.findall(r'(\d+)\.png$', f)[0])
A = Atlas('v8b2', quality=92)
def pack(prefix, base, anims, ref_folder):
    ref = np.array(Image.open(sorted(glob.glob(os.path.join(base, ref_folder, '*.png')), key=num)[0]).convert('RGBA'))[..., 3] > 0
    ys, xs = np.nonzero(ref); fy = int(ys.max()); fx = int(xs[ys > fy - 6].mean())
    for name, folder, step in anims:
        F = sorted(glob.glob(os.path.join(base, folder, '*.png')), key=num)[::step]
        ims = [Image.open(f).convert('RGBA') for f in F]
        u = np.zeros((ims[0].height, ims[0].width), bool)
        for im in ims: u |= np.array(im)[..., 3] > 0
        ys, xs = np.nonzero(u); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        for im in ims: A.add(prefix + name, im.crop((int(x0), int(y0), int(x1), int(y1))), ax=int(fx - x0), ay=int(fy - y0))
pack('d_', DS, [('idle', '01_demon_idle', 1), ('walk', '02_demon_walk', 2), ('atk', '03_demon_cleave', 1), ('hit', '04_demon_take_hit', 1), ('death', '05_demon_death', 2)], '01_demon_idle')
pack('f_', FG, [('idle', 'idle', 1), ('walk', 'walk', 2), ('atk', '1_atk', 1), ('hit', 'take_hit', 1), ('death', 'death', 2)], 'idle')

# ---------- v8.2b: Golem Meca-Pedra (Kronovi-) e Cavaleiro de Cristal (Brother Daniel) ----------
GS = Image.open(one('Mecha-stone_Golem_0.1__*/Mecha-stone Golem 0.1/PNG sheet/Character_sheet.png')).convert('RGBA')
def cells(row, n): return [GS.crop((c * 100, row * 100, c * 100 + 100, row * 100 + 100)) for c in range(n)]
ref = np.array(cells(0, 1)[0])[..., 3] > 0; ys, xs = np.nonzero(ref); gfy = int(ys.max()); gfx = int(xs[ys > gfy - 4].mean())
def addg(name, ims):
    u = np.zeros((100, 100), bool)
    for im in ims: u |= np.array(im)[..., 3] > 0
    ys, xs = np.nonzero(u); x0, y0, x1, y1 = int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1
    for im in ims: A.add('g_' + name, im.crop((x0, y0, x1, y1)), ax=gfx - x0, ay=gfy - y0)
for name, row, n in (('idle', 0, 4), ('glow', 1, 8), ('ranged', 2, 9), ('block', 3, 8), ('melee', 4, 7), ('cast', 5, 7), ('buff', 6, 10)): addg(name, cells(row, n))
addg('death', cells(7, 10) + cells(8, 4))
LS = Image.open(one('Mecha-stone_Golem_0.1__*/Mecha-stone Golem 0.1/weapon PNG/Laser_sheet.png')).convert('RGBA')
for i in range(15):
    f = LS.crop((0, i * 100, 300, i * 100 + 100))
    if (np.array(f)[..., 3] > 0).any(): A.add('g_laser', f, ax=0, ay=50)
AP = Image.open(one('Mecha-stone_Golem_0.1__*/Mecha-stone Golem 0.1/weapon PNG/arm_projectile.png')).convert('RGBA')
from atlas import trim
A.add('g_arm', trim(AP, pad=0, thr=0)[0], anchor=(.5, .5))
KS = Image.open(one('Crystal_Knight__*/Crystal_Knight.png')).convert('RGBA')
def comps(y0, y1, minw=6):
    a = np.array(KS)[y0:y1, :, 3] > 0
    cols = a.any(0); out = []; x = 0
    while x < a.shape[1]:
        if not cols[x]: x += 1; continue
        x2 = x
        while x2 + 1 < a.shape[1] and cols[x2 + 1:x2 + 4].any(): x2 += 1
        if x2 - x + 1 >= minw: out.append((x, x2 + 1))
        x = x2 + 1
    return out
def kband(y0, y1): return [(x0, y0, x1, y1) for x0, x1 in comps(y0, y1)]
idle = kband(0, 72)[:4]
ref = np.array(KS.crop(idle[0]))[..., 3] > 0; ys, xs = np.nonzero(ref); kfy = int(ys.max()); kfx = int(xs[ys > kfy - 3].mean()); kw = idle[0][2] - idle[0][0]
def addk(name, boxes):
    for b in boxes:
        im = KS.crop(b); a = np.array(im)[..., 3] > 0; ys, xs = np.nonzero(a)
        cx = (b[0] + b[2]) / 2; A.add('k_' + name, im, ax=int(round(im.width / 2)), ay=int(ys.max()))
addk('idle', idle)
addk('atkL', kband(400, 478)[:5])
addk('atkR', kband(480, 558)[:5])
def tbox(b):
    im = KS.crop(b); a = np.array(im)[..., 3] > 0; ys, xs = np.nonzero(a)
    return (b[0] + int(xs.min()), b[1] + int(ys.min()), b[0] + int(xs.max()) + 1, b[1] + int(ys.max()) + 1)
addk('cast', [tbox((10, 560, 84, 640)), tbox((88, 560, 168, 640))])
addk('tele', [tbox((198, 560, 280, 640))])
addk('spike', [tbox((292, 556, 346, 652))])
for b in ((24, 76, 70, 126), (88, 76, 134, 126), (152, 76, 200, 126), (212, 76, 262, 126), (276, 76, 324, 126)): A.add('k_slash', KS.crop(tbox(b)), anchor=(.5, .5))
for b in ((158, 640, 176, 660), (176, 640, 194, 660)): A.add('k_shur', KS.crop(tbox(b)), anchor=(.5, .5))   # v8.5: a ponta de cima ia até y=641
A.save(OUT)
print('ok v8b2')
