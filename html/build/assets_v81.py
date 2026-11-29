"""Atlas 'v8w' (mundo, v8.1): terreno, Nick, móveis, casa da ferraria, fonte, forja, máquinas e adereços.

Uso:
    python3 -I assets_v81.py <pasta_dos_pacotes> <pasta_atlas>

Pacotes (todos com uso comercial permitido ou autorizados pelo criador):
- Free Basic Pixel Art Asset Pack (Brakkosaur): corpo do Nick (PlayerA recolorido), móveis, arquitetura, calçamento.
- Pixel Farm Tileset (reodesuxz): chão, adereços de fazenda, plantas, lavouras.
- Cozy Town "free version" (town_free, liberado pelo criador): casa da ferraria, fonte da praça, bigorna.
- Reclaim! (belillart e angeldustjdr): tanques e consoles do laboratório, forja.
- Deco (Objects/decoration, arte do próprio criador): fonte octogonal animada, barris.
"""
import sys, os, glob, colorsys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas, load, crop, trim

SRC, OUT = sys.argv[1], sys.argv[2]
def one(pat):
    L = sorted(glob.glob(os.path.join(SRC, pat), recursive=True))
    assert L, 'não achei: ' + pat
    return L[0]
BRK = one('Free_Basic_Pixel_Art_Asset_Pack*/Free Basic Pixel Art Asset Pack v1.0 do Brakkosaur/Full Free Basic Asset Pack')
PF = one('Pixel_Farm_Tileset_v1.0__*/PNG/native')
TOWN = load(one('town_free__*/town free/free version.png'))
REC = load(one('Reclaim-asset-pack__*/Reclaim!-asset-pack/reclaim!-sprites-by-belillart-and-angeldustjdr.png'))
DECO = one('Objects__*/Objects/decoration/Props')

A = Atlas('v8w', quality=92)

def tone(img, val=.9, sat=.9):
    """leve ajuste para conversar com a paleta escura do hub"""
    a = np.array(img).astype(np.float32)
    rgb = a[..., :3] / 255.0
    g = rgb.mean(2, keepdims=True)
    rgb = g + (rgb - g) * sat
    a[..., :3] = np.clip(rgb * val * 255, 0, 255)
    return Image.fromarray(a.astype(np.uint8), 'RGBA')

def reg(img, box):
    """recorta a região e apara o transparente (sem margem)"""
    im, _ = trim(img.crop(box), pad=0, thr=0)
    return im

# ---------- 1) terreno (16x16, âncora no canto) ----------
G = lambda n: tone(load(os.path.join(PF, 'ground', n + '.png')))
for n in ['grass_1', 'grass_2', 'grass_3']: A.add('tg', G(n), ax=0, ay=0)
for n in ['grass_flowers_blue', 'grass_flowers_red', 'grass_flowers_white']: A.add('tgf', G(n), ax=0, ay=0)
A.add('tga', G('grass_autumn'), ax=0, ay=0); A.add('tgd', G('grass_dark'), ax=0, ay=0)
for n in ['dirt_1', 'dirt_2']: A.add('td', G(n), ax=0, ay=0)
A.add('tv', G('path_gravel'), ax=0, ay=0); A.add('ts', G('sand'), ax=0, ay=0)
# calçamento: ladrilhos 16x16 sem verde da folha Grass_to_GreyStone (Brakkosaur)
GS = load(os.path.join(BRK, '07_Terrain_&_Water', 'Grass_to_GreyStone.png'))
got = 0
for ty in range(0, GS.height, 16):
    for tx in range(0, GS.width, 16):
        t = np.array(GS.crop((tx, ty, tx + 16, ty + 16))).astype(int)
        if (t[..., 3] < 255).any(): continue
        r, g, b = t[..., 0], t[..., 1], t[..., 2]
        if ((g > r + 12) & (g > b)).any(): continue   # tem grama
        A.add('tc', tone(Image.fromarray(t.astype(np.uint8), 'RGBA'), .92, .85), ax=0, ay=0); got += 1
        if got >= 3: break
    if got >= 3: break
assert got, 'calçamento não encontrado'

# ---------- 2) Nick: PlayerA do Brakkosaur com o figurino do Nick ----------
PL = load(os.path.join(BRK, '02_Characters_&_NPCs', 'PlayerA_Walking_Spritesheet.png'))
MAP_TOP = {(0x9c, 0x4f, 0x41): (0x2a, 0x1e, 0x1a), (0xb3, 0x78, 0x5d): (0x4a, 0x34, 0x28), (0x66, 0x33, 0x3d): (0x1a, 0x12, 0x10)}   # cabelo
MAP_LOW = {(0x9c, 0x4f, 0x41): (0x2a, 0x2e, 0x3a), (0xb3, 0x78, 0x5d): (0x3a, 0x40, 0x50), (0x66, 0x33, 0x3d): (0x1c, 0x1f, 0x28)}   # calça
MAP_ALL = {(0x4d, 0x6a, 0x94): (0x2a, 0x34, 0x48), (0x40, 0x55, 0x78): (0x1d, 0x24, 0x33), (0x5d, 0x8b, 0xb3): (0x3a, 0x4a, 0x64),   # sobretudo
           (0xf0, 0xec, 0xe2): (0x00, 0xd8, 0xe8), (0xdf, 0xd3, 0xc3): (0x00, 0xa8, 0xb8)}                                     # faixa ciano
SHOE = (0x14, 0x18, 0x20)
pa = np.array(PL)
for y in range(pa.shape[0]):
    for x in range(pa.shape[1]):
        r, g, b, a = pa[y, x]
        if not a: continue
        k = (int(r), int(g), int(b))
        if k in MAP_ALL:
            c = MAP_ALL[k]
            if y >= 29 and k[2] > 100 and k != (0xf0, 0xec, 0xe2): c = SHOE
        elif k in MAP_TOP and y < 13: c = MAP_TOP[k]
        elif k in MAP_LOW: c = MAP_LOW[k]
        else: continue
        pa[y, x, :3] = c
NK = Image.fromarray(pa, 'RGBA')
for f in range(16): A.add('nick', NK.crop((f * 16, 0, f * 16 + 16, 32)), ax=8, ay=31)

# ---------- 3) móveis (Brakkosaur) ----------
FD = os.path.join(BRK, '05_Furniture_&_Decor')
F = lambda n: load(os.path.join(FD, 'Furniture_' + n + '.png'))
BEDS, TAB, CH, ST, FR, SH, KC, DEC, CAR, STO = F('Beds'), F('Tables'), F('chairs'), F('Stoves'), F('Refrigerators'), F('Closets_&_Shelves'), F('Kitchen_Counters'), F('Decor'), F('Carpets'), F('Stools')
bot = dict(anchor=(.5, 1.0))
A.add('bedS', reg(BEDS, (0, 224, 32, 272)), **bot)      # cama de solteiro azul
A.add('bedD', reg(BEDS, (0, 272, 48, 336)), **bot)      # cama de casal azul
A.add('tbl1', reg(TAB, (0, 0, 16, 36)), **bot)
A.add('tbl2', reg(TAB, (0, 36, 48, 68)), **bot)
A.add('tbl3', reg(TAB, (0, 68, 48, 100)), **bot)
A.add('tbl4', reg(TAB, (0, 100, 48, 156)), **bot)
for i, k in enumerate(['chA', 'chB', 'chC', 'chD']): A.add(k, reg(CH, (i * 16, 0, i * 16 + 16, 36)), **bot)
A.add('stove', reg(ST, (0, 0, 16, 32)), **bot)
A.add('fridge', reg(FR, (0, 0, 16, 32)), **bot)
A.add('shelf1', reg(SH, (0, 0, 32, 34)), **bot)
A.add('shelf2', reg(SH, (0, 64, 32, 98)), **bot)
A.add('ward', reg(SH, (32, 64, 64, 98)), **bot)
A.add('counter', reg(KC, (0, 0, 32, 18)), **bot)
A.add('counter', reg(KC, (0, 32, 32, 50)), **bot)
A.add('paint', reg(DEC, (0, 144, 40, 162)), **bot)
A.add('paint', reg(DEC, (44, 144, 90, 162)), **bot)
A.add('axes', reg(DEC, (16, 76, 48, 100)), **bot)   # v8.5: as lâminas iam até y=77
A.add('shield', reg(DEC, (64, 76, 98, 112)), **bot)
A.add('fishp', reg(DEC, (112, 76, 144, 98)), **bot)
A.add('carpR', reg(CAR, (16, 0, 72, 84)), anchor=(.5, .5))
A.add('carpT', reg(CAR, (112, 0, 170, 84)), anchor=(.5, .5))
A.add('stool', reg(STO, (0, 16, 16, 32)), **bot)

# ---------- 4) town_free: casa da ferraria, fonte, bigorna ----------
A.add('houseF', reg(TOWN, (0, 0, 94, 97)), **bot)
A.add('fount', reg(TOWN, (130, 2, 174, 34)), **bot)
A.add('anvil', reg(TOWN, (114, 80, 144, 97)), **bot)

# ---------- 5) Reclaim: laboratório e forja (quadros de 64x64) ----------
for i in range(4): A.add('tank', REC.crop((i * 64, 0, i * 64 + 64, 64)), ax=32, ay=62)
for i in range(4): A.add('cons', REC.crop((i * 64, 192, i * 64 + 64, 256)), ax=32, ay=62)
for i in range(4): A.add('pad', REC.crop((i * 64, 128, i * 64 + 64, 192)), ax=32, ay=62)
for i in (2, 3): A.add('forge', REC.crop((i * 64, 384, i * 64 + 64, 448)), ax=32, ay=62)

# ---------- 6) Pixel Farm: adereços, plantas e lavouras ----------
P = lambda d, n: load(os.path.join(PF, d, n + '.png'))
for n in ['mailbox', 'barrel', 'crate', 'hay_bale', 'haystack', 'scarecrow', 'signpost', 'trough', 'well', 'wheelbarrow', 'bucket']:
    A.add('pf_' + n, P('props', n), **bot)
for n in ['bush', 'berry_bush', 'flower_blue', 'flower_pink', 'flower_red', 'flower_yellow', 'log', 'mushroom', 'rock', 'stump']:
    A.add('pf_' + n, P('nature', n), **bot)
for c in ['carrot', 'corn', 'pumpkin', 'strawberry', 'tomato', 'wheat']:
    for s in range(1, 5): A.add('cr_' + c, P('crops', '%s_stage%d' % (c, s)), **bot)

# ---------- 7) arquitetura (Brakkosaur) ----------
RW = load(os.path.join(BRK, '09_Architecture_Exterior', 'Roofs_&_Walls.png'))
DW = load(os.path.join(BRK, '09_Architecture_Exterior', 'Doors_&_Windows.png'))
A.add('roof', RW.crop((104, 0, 136, 48)), ax=0, ay=0)      # telha azul (é tingida no jogo)
A.add('wallP', RW.crop((0, 64, 48, 112)), ax=0, ay=0)     # reboco com enxaimel
A.add('wallW', RW.crop((96, 64, 144, 112)), ax=0, ay=0)   # tábuas
A.add('wallL', RW.crop((8, 0, 40, 48)), ax=0, ay=0)       # toras
A.add('door1', reg(DW, (0, 0, 16, 34)), **bot)
A.add('door2', reg(DW, (32, 0, 64, 34)), **bot)
A.add('win1', reg(DW, (6, 48, 32, 72)), **bot)   # v8.5: o peitoril ia até y=69 (e 1 px à esquerda)
A.add('win2', reg(DW, (40, 48, 64, 72)), **bot)

# ---------- 8) Deco (arte do criador): fonte octogonal animada e barris ----------
FO = load(os.path.join(DECO, 'shrine or fountain 160x128-on grass.png'))
fr = [FO.crop((i * 160, 0, i * 160 + 160, 128)) for i in range(8)]
u = np.zeros((128, 160), bool)
for f in fr: u |= np.array(f)[..., 3] > 0
ys, xs = np.nonzero(u); bx = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
for f in fr: A.add('dfount', f.crop(bx), anchor=(.5, .86))
for i in range(4): A.add('dbarrel', reg(load(os.path.join(DECO, 'Barrel_%d.png' % i)), (0, 0, 160, 160)), **bot)


# ---------- 9) fazenda: solo, cerca e lavouras (Pixel Farm; Cozy Farming Crops reduzidas a 16 px para as que faltam) ----------
from atlas import hue_shift
for n, k in (('soil_plain_dry', 'sl_pd'), ('soil_plain_wet', 'sl_pw'), ('soil_tilled_dry', 'sl_td'), ('soil_tilled_wet', 'sl_tw')):
    A.add(k, load(os.path.join(PF, 'soil', n + '.png')), ax=0, ay=0)
for n, k in (('fence_horizontal', 'fh'), ('fence_vertical', 'fv'), ('fence_post', 'fp')):
    A.add(k, load(os.path.join(PF, 'fences', n + '.png')), ax=0, ay=0)
for s in range(1, 5):
    A.add('cr_carrot_ice', hue_shift(P('crops', 'carrot_stage%d' % s), 165, sat=.7, val=1.1, only_warm=True), **bot)
CZ = one('free-Cozy_Farming_Crops*/**/growth_process_potato_100_.png')
CZD = os.path.dirname(CZ)
def cozy(name):
    sh = load(one('free-Cozy_Farming_Crops*/**/growth_process_%s_100_.png' % name))
    fr = [sh.crop((i * 48, 0, i * 48 + 48, 48)) for i in range(4)]
    u = np.zeros((48, 48), bool)
    for f in fr: u |= np.array(f)[..., 3] > 40
    ys, xs = np.nonzero(u); bx = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    k = 15 / max(bx[2] - bx[0], bx[3] - bx[1])
    out = []
    for f in fr:
        c = f.crop(bx); c = c.resize((max(1, round(c.width * k)), max(1, round(c.height * k))), Image.BOX)
        a = np.array(c); a[..., 3] = np.where(a[..., 3] > 90, 255, 0)
        rgb = Image.fromarray(a[..., :3]).quantize(colors=12, method=Image.Quantize.MEDIANCUT).convert('RGB')
        c = tone(Image.fromarray(np.dstack([np.array(rgb), a[..., 3]]).astype(np.uint8), 'RGBA'), 1.08, 1.35)   # Cozy é mais apagado que o Pixel Farm
        t = Image.new('RGBA', (16, 16), (0, 0, 0, 0)); t.alpha_composite(c, ((16 - c.width) // 2, 16 - c.height)); out.append(t)
    return out
for name, key in (('potato', 'cz_potato'), ('lattuce', 'cz_lettuce'), ('onion', 'cz_onion')):
    fr = cozy(name)
    for f in fr: A.add(key, f, **bot)
    if name == 'lattuce':
        for f in fr: A.add('cz_lettuce_ice', hue_shift(f, 85, sat=.6, val=1.15), **bot)
    if name == 'onion':
        for f in fr: A.add('cz_onion_dark', hue_shift(f, 260, sat=.5, val=.45, only_warm=True), **bot)
        for f in fr: A.add('cz_onion_red', hue_shift(f, 320, sat=1.4, val=.85, only_warm=True), **bot)
A.save(OUT)
print('ok v8w', len(A.items) if hasattr(A, 'items') else '')
