"""Atlas 'v8fi': interface da pesca com o Cozy Fishing UI (demo), de dobo_ui (dobo-ui.itch.io).
Licença do pacote: uso pessoal e comercial; proíbe revender/redistribuir os arquivos e uso em NFT/treino de IA.

Uso:
    python3 -I assets_fish.py <pasta_dos_pacotes> <pasta_atlas>
"""
import sys, os, glob
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas, trim

SRC, OUT = sys.argv[1], sys.argv[2]
L = sorted(glob.glob(os.path.join(SRC, 'DEMO_Cozy_Fishing_doboui__*', 'DEMO_Cozy_Fishing_doboui')))
assert L, 'Cozy Fishing UI não encontrado'
D = L[0]
def ld(rel, w=None):
    im = Image.open(os.path.join(D, rel)).convert('RGBA')
    im, _ = trim(im, pad=0, thr=0)
    if w: im = im.resize((w, max(1, round(im.height * w / im.width))), Image.LANCZOS)
    return im
A = Atlas('v8fi', quality=90)
A.add('bar', ld('FishBalanceBar/Horizontal/Outline/Short/pipe_water_bubbles_outline_short_horizontal_bar.png', 360), ax=0, ay=0)
A.add('zone', ld('FishBalanceBar/Horizontal/zone_horizontal.png', 92), ax=0, ay=0)
A.add('fishm', ld('FishBalanceBar/Horizontal/fish_green_horizontal.png', 64), anchor=(.5, .5))
A.add('fish', ld('FishIcons/FishIconOutline/128px/fish_icon_14.png', 112), anchor=(.5, .5))
A.add('fish', ld('FishIcons/FishIconOutline/128px/fish_icon_6.png', 84), anchor=(.5, .5))
for n in ('icon_1', 'icon_11', 'icon_29', 'icon_40'): A.add('ic', ld('Icons/IconOutline/128px/%s.png' % n, 56), anchor=(.5, .5))
A.add('reel', ld('RodSprites/rod_wheel.png', 150), anchor=(.43, .62))
A.add('card', ld('Cards/card_pinned_default_wood.png', 220), ax=0, ay=0)
A.save(OUT)
print('ok v8fi')
