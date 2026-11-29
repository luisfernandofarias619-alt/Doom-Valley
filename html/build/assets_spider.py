"""Atlas 'v8sp': MATER OCULORUM, arte "Spider Boss + Scenario" de João Gabardo (joaozitocreations), uso autorizado ao
criador do jogo por e-mail, com crédito ao autor.

Uso:
    python3 -I assets_spider.py <pasta_dos_pacotes> <pasta_atlas>

Os quadros (900x710) são recortados pela caixa que une todos os quadros de cada animação, reduzidos e amostrados
(nem todos os quadros entram, para o arquivo do jogo continuar leve). A âncora de todos os quadros é o mesmo ponto do
corpo (o centro dos pés no primeiro quadro parado), então a aranha não "pula" ao trocar de animação.
"""
import sys, os, glob
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas

SRC, OUT = sys.argv[1], sys.argv[2]
L = sorted(glob.glob(os.path.join(SRC, 'Spider_Actions__*', 'Spider Actions')))
assert L, 'pacote Spider Actions não encontrado'
SA = L[0]
S = .42   # escala: a aranha fica com ~2,2x a altura do Nick
ANIMS = [('idle', 'idle', 2), ('walk', 'walk', 4), ('atk1', 'attack01', 2), ('atk2', 'attack02', 2), ('atk3', 'attack03', 3),
         ('death', 'death', 3), ('hurt', 'high damage', 3), ('flinch', 'low damage', 2)]

def frames(folder):
    return sorted(glob.glob(os.path.join(SA, folder, '*.png')))

# ponto de referência: centro dos pés no primeiro quadro parado
ref = np.array(Image.open(frames('idle')[0]).convert('RGBA'))[..., 3] > 0
ys, xs = np.nonzero(ref)
fy = ys.max(); fx = int(xs[ys > fy - 40].mean())

A = Atlas('v8sp', quality=72)
for name, folder, step in ANIMS:
    F = frames(folder)[::step]
    u = np.zeros((710, 900), bool)
    ims = [Image.open(f).convert('RGBA') for f in F]
    for im in ims: u |= np.array(im)[..., 3] > 8
    ys, xs = np.nonzero(u)
    x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    for im in ims:
        c = im.crop((x0, y0, x1, y1))
        c = c.resize((max(1, round(c.width * S)), max(1, round(c.height * S))), Image.LANCZOS)
        A.add(name, c, ax=round((fx - x0) * S), ay=round((fy - y0) * S))
# projétil
B = [Image.open(f).convert('RGBA') for f in sorted(glob.glob(os.path.join(SA, 'attack02', 'BULLET', '*.png')))]
u = np.zeros((B[0].height, B[0].width), bool)
for im in B: u |= np.array(im)[..., 3] > 8
ys, xs = np.nonzero(u); bx = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
for im in B[::2]:
    c = im.crop(bx); k = 46 / max(c.size); A.add('bullet', c.resize((max(1, round(c.width * k)), max(1, round(c.height * k))), Image.LANCZOS), anchor=(.5, .5))
# barra de vida (cheia e vazia)
LB = sorted(glob.glob(os.path.join(SA, 'lifebar', '*.png')))
for f in (LB[0], LB[-1]):
    im = Image.open(f).convert('RGBA'); A.add('bar', im.resize((420, round(im.height * 420 / im.width)), Image.LANCZOS), ax=0, ay=0)
A.save(OUT)
print('ok v8sp')
