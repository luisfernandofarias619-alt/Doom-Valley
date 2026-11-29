"""Gera os atlas da v8.0 a partir dos pacotes de arte (fora do repositório).

Uso:
    python3 -I assets_v8.py <pasta_dos_pacotes_extraidos> <pasta_rig_oculus> <saida>

<pasta_dos_pacotes_extraidos> tem uma subpasta por zip enviado (nome do zip + '__' + hash, como o scratchpad usa).
Nenhum arquivo de terceiros é gravado no repositório: os atlas só existem embutidos no HTML final.
"""
import sys, os, glob, json, re
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas, load, crop, own_crop, trim, scale, key_dark, key_color, hue_shift, tint

SRC, RIG, OUT = sys.argv[1], sys.argv[2], sys.argv[3]


def pack(prefix):
    m = [d for d in glob.glob(os.path.join(SRC, prefix + '__*')) if os.path.isdir(d)]
    if not m:
        raise SystemExit('pacote não encontrado: ' + prefix)
    return m[0]


def find(prefix, rel):
    p = os.path.join(pack(prefix), rel)
    if not os.path.exists(p):
        raise SystemExit('arquivo não encontrado: ' + p)
    return p


ILU1 = lambda f: find('iluminnati', f) if os.path.exists(os.path.join(pack('iluminnati'), f)) else None


def ilu(fname):
    for d in glob.glob(os.path.join(SRC, 'iluminnati__*')):
        p = os.path.join(d, fname)
        if os.path.exists(p):
            return p
    raise SystemExit('folha do Oculus não encontrada: ' + fname)


# =====================================================================================================
# 1) OCULUS: corpo (4 formas), rachaduras, cristal, olhos-projétil, olho gigante, ícones do selo, balão e barra
# =====================================================================================================
oc = Atlas('v8oc', quality=90)
meta = json.load(open(os.path.join(RIG, 'meta.json')))
for i in range(1, 5):
    oc.add('body', load(os.path.join(RIG, 'body_p%d.png' % i)), ax=meta['eye'][0], ay=meta['eye'][1])  # âncora = centro do olho
oc.add('cracks', load(os.path.join(RIG, 'cracks.png')), ax=meta['eye'][0], ay=meta['eye'][1])
if os.path.exists(os.path.join(RIG, 'crystal.png')):
    oc.add('crystal', load(os.path.join(RIG, 'crystal.png')), anchor=(.5, .5))

EYES = load(ilu('file_00000000f5c0820ea788ec9b19633865.png'))   # 12 colunas x 7 linhas de olhos (direções, piscadas, pupila, brilho, dano)
def eye_cell(c, r):
    im = crop(EYES, (8 + 128 * c, 14 + 128 * r, 128, 128))
    im, _ = trim(im, 1, 16)
    return im
# olho-projétil: olhar neutro, piscando (aberto -> fechado), brilhando
oc.add('eyeb', scale(eye_cell(0, 0), .34), anchor=(.5, .5))
for c in range(0, 6):
    oc.add('eyeblink', scale(eye_cell(c, 1), .34), anchor=(.5, .5))
oc.add('eyeglow', scale(eye_cell(2, 3), .42), anchor=(.5, .5))
oc.add('eyebig', scale(eye_cell(0, 0), .9), anchor=(.5, .5))
oc.add('eyebig', scale(eye_cell(2, 3), .95), anchor=(.5, .5))

UI = load(ilu('file_00000000a840820ea36935a8383c37bb.png'))
oc.add('balloon', crop(UI, (474, 296, 492, 116)), anchor=(0, 0))
bar = np.array(crop(UI, (22, 545, 912, 88))).astype(np.float32)
# esvazia a barra: o preenchimento amarelo vira o fundo escuro do interior (o preenchimento é desenhado por código)
hsv = np.array(Image.fromarray(bar.astype(np.uint8), 'RGBA').convert('RGB').convert('HSV')).astype(np.float32)
inner = np.zeros(bar.shape[:2], bool); inner[28:62, 150:860] = True
yel = inner & (hsv[..., 1] > 120) & (hsv[..., 2] > 150)
bar[yel, :3] = np.array([22, 16, 12])
oc.add('bar', Image.fromarray(bar.astype(np.uint8), 'RGBA'), anchor=(0, 0))
for i, r in enumerate([(30, 905, 90, 77), (330, 888, 98, 104), (235, 886, 92, 96)]):   # três símbolos do selo (v8.5: a base do triângulo ia até y=980)
    im, _ = trim(crop(UI, r), 1, 20)
    oc.add('sym', scale(im, .5), anchor=(.5, .5))
oc.save(OUT)

# =====================================================================================================
# 2) TEMPLO: paredes, pisos, decoração (tileset do criador) + braseiros com chama verde
# =====================================================================================================
TS = load(ilu('file_000000004548820e969449cf5e69537b.png'))
def green_flame(im):
    # só a chama (pixels claros e saturados na metade de cima) vira verde; a pedra do braseiro fica como está
    a = np.array(im).astype(np.float32)
    hsv = np.array(Image.fromarray(a[..., :3].astype(np.uint8), 'RGB').convert('HSV')).astype(np.float32)
    h = a.shape[0]; yy = np.arange(h)[:, None] * np.ones((1, a.shape[1]))
    sel = (hsv[..., 2] > 150) & (hsv[..., 1] > 80) & (yy < h * .5)
    g = hue_shift(im, 72, 1.1, 1.05)
    ga = np.array(g).astype(np.float32)
    a[sel, :3] = ga[sel, :3]
    return Image.fromarray(a.astype(np.uint8), 'RGBA')
tp = Atlas('v8tp', quality=84)
S = .8
def T(anim, r, s=S, anchor=(.5, 1.0), fn=None, own=None):
    # own=ext: recorte pelo próprio objeto (apaga lasca de vizinho; o objeto pode passar ext px da borda)
    im, _ = trim(own_crop(TS, r, ext=own) if own is not None else crop(TS, r), 1, 12)
    if fn:
        im = fn(im)
    tp.add(anim, scale(im, s), anchor)
for r in [(18, 20, 105, 243), (137, 20, 106, 243), (258, 20, 110, 243), (382, 20, 110, 243), (506, 20, 108, 238), (1072, 20, 96, 245)]:
    T('wall', r)
T('gate', (623, 20, 289, 245))
T('banner', (925, 18, 118, 256), anchor=(.5, 0))   # v8.5: a ponta de baixo ia até y=273
T('altar', (1193, 10, 343, 292), own=0)   # v8.5: 2 px da esquerda; o topo do piso de baixo entrava no recorte
for r in [(12, 293, 152, 150), (180, 293, 152, 150), (350, 291, 166, 154), (535, 291, 166, 154), (720, 291, 162, 154), (898, 291, 158, 154), (1073, 293, 155, 150)]:
    T('floor', r, anchor=(0, 0))
for r in [(14, 605, 71, 171), (99, 605, 72, 176), (246, 605, 90, 169)]:
    T('flag', r, anchor=(.5, 0))
T('chainpil', (186, 603, 43, 170)); T('thinpil', (583, 603, 34, 183)); T('throne', (353, 603, 223, 184))
for r in [(625, 603, 76, 182), (713, 606, 72, 179)]:
    T('brazier', r)
    T('braziergreen', r, fn=green_flame)
T('hourglass', (801, 613, 79, 178)); T('crystal', (880, 612, 135, 180), anchor=(.58, 1.0));   # v8.5: a haste com corrente é da base do cristal (antes: metade na ampulheta, base do cristal cortada; âncora no corpo do cristal)
T('cluster', (1025, 609, 94, 177))
T('pyramid', (1127, 620, 113, 166)); T('diamond', (1250, 629, 91, 101)); T('runeeye', (1357, 621, 164, 160), anchor=(.5, .5), own=12)   # v8.5: brilho do canto inteiro, sem a borda do baú de cima
T('runecircle', (14, 801, 163, 193), anchor=(.5, .5)); T('pillars', (187, 791, 192, 206)); T('ring', (388, 828, 211, 164), anchor=(.5, .6))
T('arch', (806, 817, 177, 176)); T('rubble', (986, 843, 142, 146))
for r in [(1132, 852, 65, 105), (1218, 823, 60, 87), (1290, 881, 52, 82), (1215, 927, 56, 66), (1481, 908, 42, 67)]:
    T('rock', r, anchor=(.5, .5), own=4)   # v8.5: sem pontas dos estilhaços vizinhos
T('cliff', (12, 462, 165, 133), anchor=(0, 0)); T('cliff', (179, 462, 182, 133), anchor=(0, 0))
T('altarblock', (949, 463, 228, 131)); T('eyebox', (1380, 469, 143, 142))
tp.save(OUT)

# =====================================================================================================
# 3) EFEITOS: Super Pixel Effects Gigapack (Will Tice / unTied Games) — tiras recortadas e aparadas
# =====================================================================================================
GIGA = glob.glob(os.path.join(pack('vfx'), '*', 'Super Pixel Effects Gigapack (Free Version)', 'spritesheet'))[0]
fx = Atlas('v8fx', quality=92)
def giga(anim, rel, size='small', fn=None, every=1, maxf=99):
    d = glob.glob(os.path.join(GIGA, rel, '*_' + size + '_*'))[0]
    sheet = load(os.path.join(d, 'spritesheet.png'))
    rects = []
    for line in open(os.path.join(d, 'spritesheet.txt')):
        m = re.search(r'=\s*(\d+)\s+(\d+)\s+(\d+)\s+(\d+)', line)
        if m:
            rects.append(tuple(int(v) for v in m.groups()))
    rects = rects[::every][:maxf]
    for (x, y, w, h) in rects:
        im = sheet.crop((x, y, x + w, y + h))
        if fn:
            im = fn(im)
        t, (ox, oy) = trim(im, 0, 4)
        if t.width <= 1:
            t, ox, oy = im.crop((0, 0, 2, 2)), w // 2, h // 2
        fx.add(anim, t, ax=w / 2 - ox, ay=h / 2 - oy)   # âncora no centro do quadro original
gold = lambda im: hue_shift(im, 0, 1, 1) if False else tint(hue_shift(im, -165, 1.0, 1.1), (255, 210, 80), .25)
giga('hit', 'Impacts/symmetrical_impact_001')
giga('spark', 'Impacts/directional_impact_002')
giga('boomv', 'Explosions/stylized_explosion_002', 'large', every=1)
giga('boomo', 'Explosions/symmetrical_explosion_004', 'small')
giga('pop', 'Explosions/symmetrical_explosion_001', 'small')
giga('epic', 'Explosions/epic_explosion_001', 'large', every=2)
giga('light', 'Magic Bursts/round_light_burst_001', 'large', every=1)
giga('star', 'Magic Bursts/round_sparkle_burst_001', 'small', fn=lambda im: hue_shift(im, -170, 1.0, 1.15))
giga('boltv', 'Lightning/lightning_burst_001', 'large', every=1)
giga('strike', 'Lightning/lightning_strike_001', 'large', fn=lambda im: hue_shift(im, -60, .55, 1.15))
giga('warp', 'Sci-fi/scifi_warp_001', 'large', fn=lambda im: hue_shift(im, -75, 1.0, 1.1), every=2)
giga('charge', 'Sci-fi/scifi_charge_up_001', 'small', every=1)
giga('mspark', 'Sci-fi/scifi_spark_burst_001', 'small')
giga('absorb', 'Fantasy Spells/spell_absorb_001', 'large', fn=lambda im: hue_shift(im, 95, 1.0, 1.2), every=2)
giga('sparkle', 'Fantasy Spells/status_sparkling_001', 'small')
giga('heal', 'Fantasy Spells/spell_heal_001', 'small')
giga('dust', 'Smoke Bursts/symmetrical_smoke_burst_001', 'small')
giga('alert', 'Symbols/symbol_alert_001', 'small', fn=lambda im: hue_shift(im, 45, 1.0, 1.2))
giga('ask', 'Symbols/symbol_question_001', 'small', fn=lambda im: hue_shift(im, 45, 1.0, 1.2))
giga('coin', 'Magic Bursts/directional_coin_burst_001', 'small')
giga('heart', 'Magic Bursts/round_heart_burst_001', 'small')
giga('music', 'Magic Bursts/directional_music_burst_002', 'small')
giga('firework', 'Magic Bursts/round_firework_burst_001', 'small')
giga('water', 'Magic Bursts/directional_bubble_burst_001', 'small', fn=lambda im: hue_shift(im, 95, 1.0, 1.05))
giga('grow', 'Magic Bursts/round_sparkle_burst_002', 'small')
giga('muzzle', 'Sci-fi/scifi_muzzle_flash_001', 'small')
fx.save(OUT)

# =====================================================================================================
# 4) HUB: moradores (Brakkosaur), Ossian e figurante (Pixel Gnome), bichos (Wild Life), árvores e arbustos (Brakkosaur)
# =====================================================================================================
BR = glob.glob(os.path.join(pack('Free_Basic_Pixel_Art_Asset_Pack_v1.0_do_Brakkosaur'), '*', 'Full Free Basic Asset Pack'))[0]
hb = Atlas('v8hub', quality=100, lossless=True)
NPC = load(os.path.join(BR, '02_Characters_&_NPCs', 'NPC_Walking_Spritesheet.png'))
for r in range(9):
    for f in range(16):
        hb.add('n%d' % r, crop(NPC, (f * 16, r * 32, 16, 32)), ax=8, ay=31)
POR = load(os.path.join(BR, '02_Characters_&_NPCs', 'NPC_Portraits.png'))
for i in range(9):
    hb.add('por', crop(POR, ((i % 3) * 32, (i // 3) * 32, 32, 32)), anchor=(0, 0))
GN = glob.glob(os.path.join(pack('SAMPLE_PACK_-_Pixel_Gnome_Animated_NPC_Pack'), '*', 'Sprite Sheets'))[0]
for key, fn in (('gm', 'Man - Basic Animations - 100 - Pixel Gnome.png'), ('gw', 'Woman - Basic Animations - 100 - Pixel Gnome.png')):
    G = load(os.path.join(GN, fn))
    for r, (an, n) in enumerate([('if', 2), ('is', 2), ('ib', 2), ('wf', 4), ('ws', 4), ('wb', 4)]):
        for f in range(n):
            hb.add(key + '_' + an, crop(G, (f * 80 + 24, r * 64 + 10, 32, 40)), ax=16, ay=38)
WL = os.path.join(pack('wild_life_free'), 'sub')
def wl(rel):
    m = glob.glob(os.path.join(WL, '*', '*', rel))
    if not m:
        raise SystemExit('bicho não encontrado: ' + rel)
    return load(m[0])
SQ = wl('squirrel-colorways/squirrel-redsquirrel.png')
for an, row, n in (('sq_sr', 0, 2), ('sq_sl', 1, 2), ('sq_rr', 2, 3), ('sq_rl', 3, 3)):
    for f in range(n):
        hb.add(an, crop(SQ, (f * 32, row * 32, 32, 32)), ax=16, ay=28)
TU = wl('turtle-colorways/turtle-boxturtle.png')
for an, row in (('tu_wd', 0), ('tu_wl', 1), ('tu_wr', 2), ('tu_wu', 3), ('tu_hd', 4)):
    for f in range(4):
        hb.add(an, crop(TU, (f * 32, row * 32, 32, 32)), ax=16, ay=26)
BI = wl('bird-colorways/bird-magpie.png')
for an, row, n in (('bi_pr', 0, 4), ('bi_pl', 1, 4), ('bi_fr', 2, 4), ('bi_fl', 3, 4)):
    for f in range(n):
        hb.add(an, crop(BI, (f * 32, row * 32, 32, 32)), ax=16, ay=24)
def fit(im):
    # paleta pastel do pacote -> tons mais fundos e saturados do Jardim (fica no mesmo mundo que o chão escuro)
    a = np.array(im).astype(np.float32)
    hsv = np.array(Image.fromarray(a[..., :3].astype(np.uint8), 'RGB').convert('HSV')).astype(np.float32)
    hsv[..., 1] = np.clip(hsv[..., 1] * 1.3 + 10, 0, 255); hsv[..., 2] = np.clip(hsv[..., 2] * .74, 0, 255)
    rgb = np.array(Image.fromarray(hsv.astype(np.uint8), 'HSV').convert('RGB')).astype(np.float32)
    return Image.fromarray(np.dstack([rgb, a[..., 3]]).astype(np.uint8), 'RGBA')
TR = fit(load(os.path.join(BR, '06_Environment', 'Trees.png')))
for row in range(4):
    # v8.5: o carvalho vai até x=58 e o recorte de 56 px cortava a copa; o pinheiro começava em 56 e levava a borda do
    # carvalho (a lasca azul à esquerda dos pinheiros). Pinheiro de 62 em diante, com a mesma âncora na folha (x=84).
    hb.add('tree', crop(TR, (0, row * 80, 62, 80)), ax=28, ay=78)
    hb.add('pine', crop(TR, (62, row * 80, 50, 80)), ax=22, ay=78)
BU = fit(load(os.path.join(BR, '06_Environment', 'Bushes_Big.png')))
for row in range(4):
    for col in range(4):
        hb.add('bush%d' % row, crop(BU, (col * 32, row * 32, 32, 32)), ax=16, ay=30)
hb.save(OUT)
print('ok')
