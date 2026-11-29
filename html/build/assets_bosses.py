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
A.save(OUT)
print('ok v8b2')
