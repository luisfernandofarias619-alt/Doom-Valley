"""Atlas v8sh (v8.6): o que do pack SnowHex entrou por ser melhor que o atual ou por preencher o que faltava.

Uso:
    python3 -I assets_snowhex.py <pasta_pacotes> <pasta_atlas>

Pixel Plains (Jose Javier / SnowHex): uso comercial liberado, pode modificar, crédito pedido.
- Furniture Pack (com NandooPX): cozinha, loja e escritório que os interiores não tinham.
  A madeira foi puxada para a rampa dos móveis Brakkosaur (a licença do pack permite editar), para não ficar
  dois tons de madeira na mesma sala.
- Crops Pack (abóboras): estágios da planta (a do Pixel Farm era uma bolinha escondida na folhagem) e adereços de outono.
Ficaram de fora, depois de comparar com o que o jogo já usa: terreno, árvores, cercas e solo do Pixel Plains (estilo
chapado, mais pobre que o atual), piso de madeira dos interiores, Fire Zone (só parede e piso liso; a Cinderfall atual
é mais rica) e a animação de golpe das ferramentas (é só a ferramenta e mãos do personagem do pack). Harvest Summer
Free é só para projeto não comercial: não entra.
"""
import sys, os, glob
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas, own_crop, trim

SRC, OUT = sys.argv[1], sys.argv[2]


def one(pat):
    m = sorted(glob.glob(os.path.join(SRC, pat)))
    if not m:
        raise SystemExit('não encontrado: ' + pat)
    return m[0]


FU = Image.open(one('snowhex__PPFurniturePack*/*/PPFurniture Pack-FreeV.png')).convert('RGBA')
PK = Image.open(one('snowhex__PP_Pumpkins_Set*/Pumpkin set.png')).convert('RGBA')
A = Atlas('v8sh', lossless=True, pad=1)

# madeira SnowHex -> rampa Brakkosaur (um passo mais escura, mesmo matiz dos móveis atuais)
WOOD = {(0xff, 0xae, 0x70): (0xb3, 0x78, 0x5d), (0xde, 0x8c, 0x69): (0x9c, 0x4f, 0x41),
        (0x8f, 0x4d, 0x57): (0x66, 0x33, 0x3d), (0x52, 0x33, 0x3f): (0x37, 0x28, 0x40)}


def wood(im):
    a = np.array(im)
    for s, d in WOOD.items():
        m = (a[..., 0] == s[0]) & (a[..., 1] == s[1]) & (a[..., 2] == s[2])
        a[m, :3] = d
    return Image.fromarray(a, 'RGBA')


def cut(img, rect, ext=2, foot=None):
    """recorte pelo próprio objeto; devolve imagem e âncora. foot=(x, y) na folha: ponto que fica no chão
    (padrão: meio da base do desenho)"""
    x, y, w, h = rect
    im = own_crop(img, rect, ext=ext)
    X0, Y0 = max(0, x - ext), max(0, y - ext)
    im, (tx, ty) = trim(im, pad=0, thr=0)
    if foot is None:
        return im, im.width / 2, float(im.height)
    return im, float(foot[0] - (X0 + tx)), float(foot[1] - (Y0 + ty))


def fur(anim, rect, ext=2, recolor=True):
    im, ax, ay = cut(FU, rect, ext)
    A.add(anim, wood(im) if recolor else im, ax=round(ax, 1), ay=round(ay, 1))


# ---------- cozinha ----------
fur('sh_oven', (83, 195, 26, 32))        # fogão com 4 bocas e forno
fur('sh_fridge', (132, 192, 24, 33), ext=0)   # geladeira com ímãs (encosta na quina da cafeteira de cima: sem sobra)
fur('sh_coffee', (111, 174, 18, 19))     # cafeteira com xícara
fur('sh_micro', (53, 159, 23, 18))       # micro-ondas
fur('sh_sink', (285, 150, 38, 29))       # bancada com pia
fur('sh_cnt', (223, 150, 36, 29))        # bancada com gavetas
fur('sh_cake', (111, 321, 35, 34))       # vitrine de doces
# ---------- loja ----------
fur('sh_menu', (46, 240, 20, 32))        # lousa do cardápio
fur('sh_drink', (109, 238, 22, 36))      # geladeira de bebidas
fur('sh_shelfp', (18, 290, 45, 33))      # prateleira com produtos
fur('sh_register', (190, 321, 19, 16))   # caixa registradora
# ---------- escritório e sala ----------
fur('sh_tv', (370, 307, 29, 27))
fur('sh_monitor', (370, 372, 29, 25))
fur('sh_pc', (375, 339, 19, 27))
fur('sh_printer', (350, 368, 21, 18))
fur('sh_lamp', (272, 369, 17, 30))
for r in [(431, 306, 19, 33), (447, 306, 19, 33), (436, 366, 25, 36), (436, 400, 25, 34)]:   # vasos: bambu, folhagem, bambu alto, folhagem grande
    fur('sh_plant', r)

# ---------- abóboras (16x16 por célula; o pé fica no meio da base da célula) ----------
# linha de baixo: semente, broto, planta, abóbora verde, madura com rama, colhida, dourada, pequena
for i in range(8):
    im, ax, ay = cut(PK, (i * 16, 16, 16, 16), ext=0, foot=(i * 16 + 8, 32))   # as células se encostam: nada de sobra
    A.add('sh_pumpkin', im, ax=round(ax, 1), ay=round(ay, 1))
for i in (12, 13, 14):   # caixotes com abóbora
    im, ax, ay = cut(PK, (i * 16, 16, 16, 16), ext=0, foot=(i * 16 + 8, 32))
    A.add('sh_pcrate', im, ax=round(ax, 1), ay=round(ay, 1))
for i in (15, 16):       # placas de madeira com abóbora
    im, ax, ay = cut(PK, (i * 16, 12, 16, 20), ext=0, foot=(i * 16 + 8, 32))
    A.add('sh_psign', im, ax=round(ax, 1), ay=round(ay, 1))

A.save(OUT)
print('ok v8sh')
