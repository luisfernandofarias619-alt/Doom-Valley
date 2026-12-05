"""Atlas v8pt (v8.7): portal roxo da pasta Objects/magic (respawn point_2), autorizado pelo criador do jogo.

Uso:
    python3 -I assets_87.py <pasta_pacotes> <pasta_atlas>

Folha 1024x1024 com 60 quadros de 128x128 (a mesma animação do .gif, sem a ampliação 4x):
  0      fechado, runas acesas
  1-18   a fresta entre as portas acende de baixo para cima
  19-23  as portas destravam
  24-36  abrem (o vão roxo alarga)
  37-49  fecham e travam
  50-58  as runas e caveiras apagam (portal desligado)
Só os quadros que mudam entram: 0-49 e 58.
"""
import sys, os, glob
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas

SRC, OUT = sys.argv[1], sys.argv[2]


def one(pat):
    m = sorted(glob.glob(os.path.join(SRC, pat)))
    if not m:
        raise SystemExit('não encontrado: ' + pat)
    return m[0]


SH = Image.open(one('Objects__*/Objects/magic/purple/respawn point_2/respawn point_2.png')).convert('RGBA')
A = Atlas('v8pt', lossless=True, pad=1)
fr = lambda i: SH.crop(((i % 8) * 128, (i // 8) * 128, (i % 8) * 128 + 128, (i // 8) * 128 + 128))
for i in list(range(50)) + [58]:
    A.add('pt', fr(i), ax=64.0, ay=124.0)   # pé no meio da base de pedra (as runas ficam na faixa 118-127)
A.save(OUT)

# ---------------------------------------------------------------------------------------------------------------
# Atlas v8gl (v8.7): GLACIA e o fosso do OSSARION, com arte do "Frostmere Depths" (domecore): uso em jogos comerciais e
# modificação liberados no README do pacote (o README de fora diz que a arte foi gerada com PixelLab).
#   Hollow Queen -> GLACIA (idle, ataque 1 e 2 com o cajado, giro em espiral, morte que vira gelo)
#   Frozen Warden -> OSSARION (o guardião de machado que se remonta do gelo); Great Frozen Skull fica guardada no atlas
#   Snow Sprite -> os bichinhos de gelo que ela acorda
#   parede de gelo quebrável, pilar, correntes, ossos, espinhos, estátua, braseiro e pingentes animados
# Cada animação é recortada pela caixa que junta todos os quadros (a âncora não pula entre quadros).
B87 = sorted(glob.glob(os.path.join(SRC, 'up87__frost/Frostmere_Depths')))
if B87:
    FD = B87[0]
    G = Atlas('v8gl', lossless=True, pad=1)

    def strip(p):
        im = Image.open(p).convert('RGBA')
        h = im.height
        return [im.crop((i * h, 0, i * h + h, h)) for i in range(im.width // h)]

    def anim(name, rel, axc, ayc):
        fr = strip(glob.glob(os.path.join(FD, rel, '*.png'))[0])
        bb = None
        for f in fr:
            b = f.getbbox()
            if b:
                bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
        for f in fr:
            G.add(name, f.crop(bb), ax=float(axc - bb[0]), ay=float(ayc - bb[1]))

    C = 'characters/'
    for a, n in (('idle', 'gq_idle'), ('attack1', 'gq_a1'), ('attack2', 'gq_a2'), ('attack3', 'gq_spin'), ('die', 'gq_die')):
        anim(n, C + 'bosses/hollow-queen/animations/' + a, 46, 84)            # pés da sacerdotisa em y=84
    for a, n in (('idle', 'sk_idle'), ('attack1', 'sk_roar'), ('attack3', 'sk_red')):
        anim(n, C + 'enemies/great-frozen-skull/animations/' + a, 65, 118)    # base de gelo da caveira
    for a, n in (('idle', 'sp_idle'), ('attack1', 'sp_atk'), ('die', 'sp_die')):
        anim(n, C + 'enemies/snow-sprite/animations/' + a, 64, 70)            # centro do corpo da fada
    # Frozen Warden -> OSSARION (machado; a morte que vira gelo, tocada ao contrário, é ele se remontando)
    for a, n in (('idle', 'ow_idle'), ('attack1', 'ow_a1'), ('attack2', 'ow_a2'), ('attack3', 'ow_a3'), ('die', 'ow_die'), ('walk', 'ow_walk')):
        anim(n, C + 'elites/frozen-warden/animations/' + a, 35, 60)           # pés em y=60
    E = os.path.join(FD, 'environment')

    def prop(name, rel, anchor=(0.5, 1.0)):
        im = Image.open(os.path.join(E, rel)).convert('RGBA')
        b = im.getbbox()
        G.add(name, im.crop(b), anchor=anchor)

    prop('wall', 'interactive/breakable-ice-wall.png')
    prop('pillar', 'props/broken-pillar.png')
    prop('chain', 'props/hanging-chains.png', (0.5, 0.0))
    prop('bones', 'props/bones.png')
    prop('spikes', 'props/ice-spikes.png')
    prop('statue', 'props/frozen-statue.png')
    prop('icefl', 'interactive/slippery-ice-floor.png', (0.5, 0.5))      # rastro do KOR
    prop('door_l', 'interactive/frozen-door-locked.png')
    prop('door_o', 'interactive/frozen-door-open.png')
    prop('grave', 'props/gravestone.png')
    prop('rack', 'props/weapon-rack.png')
    prop('barrel', 'props/frozen-barrel.png')
    prop('crate', 'props/frozen-crate.png')
    for rel, n in (('animated/frozen-brazier/animations/idle/idle.png', 'brazier'), ('animated/dripping-icicles/animations/idle/idle.png', 'icicle')):
        fr = strip(os.path.join(E, rel))
        bb = None
        for f in fr:
            b = f.getbbox()
            if b:
                bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
        for f in fr:
            G.add(n, f.crop(bb), anchor=(0.5, 1.0) if n == 'brazier' else (0.5, 0.0))
    G.save(OUT)

# ---------------------------------------------------------------------------------------------------------------
# Atlas v8cn (v8.7): estruturas para o Ninho da Mater Oculorum e para as dimensões (no lugar dos blocos chapados).
#   Cainos, "Pixel Art Top Down - Basic" (uso comercial liberado): piso de lajes, pilar inteiro e quebrado, estátua,
#   círculo de pedra, anel em ruína, pedras, entulho, lápides, paredes com musgo e arcos.
#   Loris C., "16x16 Top Down Puzzle System" (uso comercial e modificação liberados; sem revenda nem treino de IA):
#   portas de sala (abrindo em 3 quadros, com e sem cadeado) nas seis cores e o bloco de pedra.
CN = sorted(glob.glob(os.path.join(SRC, 'Tiles__*/Tiles/Texture/TX Props.png')))
LC = sorted(glob.glob(os.path.join(SRC, 'pk87__FREE_16x16_Top_Down_Puzzle_System_do_Lor/*/Puzzle_System_v1.0.0_/PuzzleSystem/Separated_Assets')))
if CN and LC:
    TP = Image.open(CN[0]).convert('RGBA')
    TS_ = Image.open(os.path.join(os.path.dirname(CN[0]), 'TX Struct.png')).convert('RGBA')
    TG = Image.open(os.path.join(os.path.dirname(os.path.dirname(CN[0])), 'TX Tileset Stone Ground.png')).convert('RGBA')
    K = Atlas('v8cn', lossless=True, pad=1)
    def cut(sheet, name, rects, anchor=(0.5, 1.0)):
        for r in rects:
            K.add(name, sheet.crop((r[0], r[1], r[0] + r[2], r[1] + r[3])), anchor=anchor)
    TPL = Image.open(os.path.join(os.path.dirname(CN[0]), 'TX Plant.png')).convert('RGBA')
    cut(TPL, 'cn_tree', [(24, 14, 113, 139), (161, 17, 95, 136), (295, 31, 79, 120)])   # Árvore da Memória
    cut(TP, 'cn_pillar', [(352, 174, 32, 77)])
    cut(TP, 'cn_pillarB', [(416, 194, 32, 57)])
    cut(TP, 'cn_statue', [(445, 21, 37, 72)])
    cut(TP, 'cn_circle', [(353, 269, 94, 72)], (0.5, 0.5))
    cut(TP, 'cn_ring', [(420, 359, 55, 49)])
    cut(TP, 'cn_rockL', [(3, 430, 57, 42)])
    cut(TP, 'cn_rock', [(130, 484, 27, 22), (162, 482, 27, 27), (68, 487, 24, 19), (100, 487, 24, 19)])
    cut(TP, 'cn_rubble', [(289, 486, 31, 19), (231, 489, 18, 16), (263, 488, 19, 16)])
    cut(TP, 'cn_grave', [(225, 239, 30, 41), (227, 183, 26, 38), (289, 251, 30, 29)])
    cut(TS_, 'cn_wall', [(32, 32, 64, 96), (128, 32, 65, 96), (224, 32, 65, 96), (32, 160, 64, 96), (128, 160, 65, 96), (224, 160, 65, 96)])
    cut(TS_, 'cn_arch', [(408, 27, 80, 64), (416, 128, 64, 64)])
    cut(TG, 'cn_slab', [(0, 0, 96, 96), (96, 0, 32, 96), (0, 96, 96, 32), (96, 96, 32, 32)], (0.0, 0.0))
    D = LC[0]
    for col in ('Neutral', 'Red', 'Yellow', 'Blue', 'Purple', 'Green'):
        for kind, nm in (('Door', 'lc_door_'), ('DoorLock', 'lc_lock_')):
            m = glob.glob(os.path.join(D, col, 'Traps_and_Props/Door', kind + '_' + col + '_strip3.png'))
            if not m:
                continue
            st = Image.open(m[0]).convert('RGBA')
            for i in range(3):
                K.add(nm + col.lower(), st.crop((i * 16, 0, i * 16 + 16, 16)), anchor=(0.0, 0.0))
    K.add('lc_block', Image.open(os.path.join(D, 'Neutral/Traps_and_Props/Block/Block_L.png')).convert('RGBA'), anchor=(0.5, 1.0))
    K.save(OUT)

# fogo em loop (Will Tice / unTied Games, Super Pixel Effects Gigapack Free; crédito obrigatório, já no jogo): fogueira da churrasqueira
FL = sorted(glob.glob(os.path.join(SRC, 'vfx__*/vfx/Super Pixel Effects Gigapack (Free Version)/PNG/Fire/fire_looping_003B/fire_looping_003B_small_orange')))
if FL:
    fr = [Image.open(f).convert('RGBA') for f in sorted(glob.glob(os.path.join(FL[0], 'frame*.png')))]
    bb = None
    for f in fr:
        b = f.getbbox()
        bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    F2 = Atlas('v8fl', lossless=True, pad=1)
    for f in fr:
        F2.add('fire', f.crop(bb), ax=float(24 - bb[0]), ay=float(60 - bb[1]))
    if B87:
        P = os.path.join(B87[0], 'environment/animated/ice-portal/animations/idle/idle.png')
        st = Image.open(P).convert('RGBA')
        h = st.height
        frs = [st.crop((i * h, 0, i * h + h, h)) for i in range(st.width // h)]
        bb = None
        for f in frs:
            b = f.getbbox()
            bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
        for f in frs:
            F2.add('portal', f.crop(bb), anchor=(0.5, 1.0))
    F2.save(OUT)
