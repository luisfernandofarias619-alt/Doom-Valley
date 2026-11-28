"""Recorta o corpo do OCULUS ILLUMINATUS (folha do criador) em partes para animação por código.
Uso: python3 -I rig_oculus.py <folha_corpo_rgba.png> <saida_dir>
Gera: body.png (olho fechado, sem halo/cristais), iris.png (olho aberto sem pupila), irismask.png, crystal.png, meta.json
"""
import sys, json, os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
S = Image.open(src).convert('RGBA')
OPEN = (588, 46, 176, 219)     # linha 1, quadro 4 (olho aberto)
SHUT = (588, 722, 176, 219)    # linha 3, quadro 4 (olho fechado)
PAD = 6

def crop(b):
    x, y, w, h = b
    return np.array(S.crop((x - PAD, y - PAD, x + w + PAD, y + h + PAD))).astype(np.float32)

A = crop(OPEN); B = crop(SHUT)
# alinha o quadro aberto ao fechado pela máscara alfa (busca de deslocamento inteiro)
ma, mb = A[..., 3] > 128, B[..., 3] > 128
best = (1e18, 0, 0)
for dy in range(-6, 7):
    for dx in range(-6, 7):
        sh = np.roll(np.roll(ma, dy, 0), dx, 1)
        d = np.logical_xor(sh, mb)[20:-20, 20:-20].sum()
        if d < best[0]: best = (d, dx, dy)
_, DX, DY = best
A = np.roll(np.roll(A, DY, 0), DX, 1)
H, W = B.shape[:2]

# --- corpo: maior componente conexo (pirâmide + punhos + manto); remove halo, estrela, cristais e faíscas soltas
lab, n = ndimage.label(B[..., 3] > 40)
sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
big = 1 + int(np.argmax(sizes))
keep = lab == big
# o halo encosta no ápice: corta tudo acima da linha do ápice que esteja fora do triângulo da pirâmide
ys, xs = np.nonzero(keep)
cx = (xs.min() + xs.max()) / 2
# ápice = ponto mais alto da pirâmide abaixo do halo; estima pela coluna central: primeiro pixel escuro (pedra) de cima pra baixo
col = B[:, int(cx)]
lum = col[:, :3].mean(1)
apex = None
for y in range(H):
    if col[y, 3] > 128 and lum[y] < 90:   # pedra escura (o halo é dourado claro)
        apex = y; break
apex = apex or ys.min()
# base da pirâmide: linha onde a largura do corpo é máxima na metade de cima
widths = keep.sum(1)
yb = int(np.argmax(widths[: H // 2 + 30]))
tri = np.zeros_like(keep)
for y in range(apex - 2, H):
    if y < 0: continue
    # largura do triângulo cresce do ápice até yb
    if y <= yb:
        half = (y - apex + 2) / max(1, (yb - apex)) * (widths[yb] / 2 + 4)
        x0, x1 = int(cx - half), int(cx + half)
        tri[y, max(0, x0):min(W, x1)] = True
    else:
        tri[y, :] = True
body = keep & tri
# remove fiapos (abertura morfológica leve) e devolve contorno
body = ndimage.binary_opening(body, iterations=1) | (keep & tri & ndimage.binary_erosion(body, iterations=0))
lab2, n2 = ndimage.label(body)
s2 = ndimage.sum(np.ones_like(lab2), lab2, range(1, n2 + 1))
body = lab2 == (1 + int(np.argmax(s2)))
core = ndimage.binary_erosion(body, iterations=2)
lab4, n4 = ndimage.label(core); s4 = ndimage.sum(np.ones_like(lab4), lab4, range(1, n4 + 1))
core = lab4 == (1 + int(np.argmax(s4)))
body = body & ndimage.binary_dilation(core, iterations=3)
Bb = B.copy()
yy0, xx0 = np.mgrid[0:H, 0:W]
halfw = (yy0 - apex) / max(1, (yb - apex)) * (widths[yb] / 2)
outside = (np.abs(xx0 - cx) > halfw + 1) & (yy0 < yb - 8)
orange = (B[..., 0] > 170) & (B[..., 1] > 70) & (B[..., 2] < 90)
labo, no = ndimage.label(orange & body)
for i in range(1, no + 1):
    m = labo == i
    if m.sum() < 120:
        yc, xc = [v.mean() for v in np.nonzero(m)]
        hw = (yc - apex) / max(1, (yb - apex)) * (widths[yb] / 2)
        if yc < yb - 6 and abs(xc - cx) > hw - 2:
            body = body & ~ndimage.binary_dilation(m, iterations=2)
lab5, n5 = ndimage.label(body); s5 = ndimage.sum(np.ones_like(lab5), lab5, range(1, n5 + 1))
body = lab5 == (1 + int(np.argmax(s5)))
Bb[..., 3] = np.where(body, B[..., 3], 0)

# --- íris: região quente e clara (íris laranja/amarela) no quadro aberto, no meio da pirâmide; buracos (pupila) preenchidos
lumA0 = A[..., :3].mean(2)
reg = np.zeros_like(body); reg[apex + 25: yb + 6, int(cx - 75): int(cx + 75)] = True
warm = (A[..., 3] > 128) & reg & (A[..., 0] > 150) & (A[..., 1] > 70) & (A[..., 2] < 140)
warm = ndimage.binary_opening(warm, iterations=1)
lab3, n3 = ndimage.label(warm)
s3 = ndimage.sum(np.ones_like(lab3), lab3, range(1, n3 + 1))
eye = lab3 == (1 + int(np.argmax(s3)))
eye = ndimage.binary_fill_holes(ndimage.binary_closing(eye, iterations=3))
ey, ex = np.nonzero(eye)
EB = [int(ex.min()), int(ey.min()), int(ex.max() - ex.min() + 1), int(ey.max() - ey.min() + 1)]
ecx, ecy = (ex.min() + ex.max()) / 2, (ey.min() + ey.max()) / 2
# amêndoa geométrica (interseção de dois círculos) que cobre a íris: é a área visível do olho aberto
aw, ah = EB[2] / 2 + 1.5, EB[3] / 2 + 1.0
R = (aw * aw + ah * ah) / (2 * ah)          # raio dos arcos que passam pelas pontas e pelo topo/fundo
yy, xx = np.mgrid[0:H, 0:W]
up = (xx - ecx) ** 2 + (yy - (ecy + R - ah)) ** 2 <= R * R   # arco de cima (centro abaixo)
dn = (xx - ecx) ** 2 + (yy - (ecy - R + ah)) ** 2 <= R * R   # arco de baixo (centro acima)
eye = up & dn
# pupila = pixels escuros dentro do olho; pinta com a cor média da íris no mesmo raio (difusão iterativa)
I = A.copy()
lumA = I[..., :3].mean(2)
pupil = eye & ((lumA < 75) | ((I[..., :3].min(2) > 200)))   # pupila escura e brilho especular branco
pupil = ndimage.binary_dilation(pupil, iterations=1) & eye
fill = I[..., :3].copy()
known = eye & ~pupil
dd = np.hypot((xx - ecx) / aw, (yy - ecy) / ah)
bins = np.clip((dd * 10).astype(int), 0, 12)
prof = np.zeros((13, 3)); cntb = np.zeros(13)
for k in range(13):
    m = known & (bins == k)
    if m.any(): prof[k] = I[..., :3][m].mean(0); cntb[k] = m.sum()
for k in range(13):          # bins sem amostra herdam o vizinho mais próximo
    if cntb[k] == 0:
        j = min((abs(j - k), j) for j in range(13) if cntb[j] > 0)[1]; prof[k] = prof[j]
rng = np.random.default_rng(7)
fill[pupil] = prof[bins[pupil]] + rng.normal(0, 6, (pupil.sum(), 3))
I[..., :3] = np.where(pupil[..., None], fill, I[..., :3])
iris = np.zeros_like(I); iris[eye] = I[eye]
iris[..., 3] = np.where(eye, 255, 0)
# --- um cristal flutuante (componente pequeno alongado, alaranjado) para os estilhaços animados
cands = []
for i in range(1, n + 1):
    if i == big: continue
    sl = ndimage.find_objects((lab == i).astype(int))[0]
    h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
    if 14 <= h <= 40 and 6 <= w <= 18: cands.append((h * w, sl))
cands.sort(key=lambda c: -c[0])
cr = None
if cands:
    sl = cands[0][1]
    m = lab[sl] > 0
    cr = B[sl].copy(); cr[..., 3] = np.where(m, cr[..., 3], 0)

def save(arr, name):
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), 'RGBA').save(os.path.join(out, name))
save(Bb, 'body.png'); save(iris, 'iris.png')
if cr is not None: save(cr, 'crystal.png')
# pontos de referência (em pixels do recorte): centro do olho, ápice, base, tamanho
meta = {'almond': [float(aw), float(ah), float(R)], 'w': W, 'h': H, 'eye': [float(ecx), float(ecy)], 'eyebox': EB, 'apex': [float(cx), int(apex)], 'base_y': yb,
        'shift_open': [int(DX), int(DY)], 'body_bbox': [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]}
json.dump(meta, open(os.path.join(out, 'meta.json'), 'w'), indent=1)
print(json.dumps(meta))

# ---------------- variantes de fase (mesma silhueta, mesma escala) ----------------
rgb = Bb[..., :3].copy(); al = Bb[..., 3].copy()
lum = rgb.mean(2)
hsvb = np.array(Image.fromarray(np.clip(Bb, 0, 255).astype(np.uint8), 'RGBA').convert('RGB').convert('HSV')).astype(np.float32)
gold = (hsvb[..., 1] > 110) & (hsvb[..., 0] > 15) & (hsvb[..., 0] < 45) & (hsvb[..., 2] > 120)   # linhas douradas
stone = (al > 0) & ~gold
def ramp(l, stops):
    """mapeia luminância 0..255 numa rampa de cores [(pos,(r,g,b)),...]"""
    out = np.zeros(l.shape + (3,), np.float32)
    xs = [p for p, _ in stops]; cs = np.array([c for _, c in stops], np.float32)
    for k in range(3): out[..., k] = np.interp(l, xs, cs[:, k])
    return out
def img(rgbv):
    a = np.dstack([np.clip(rgbv, 0, 255), al]); return a
# fase 1: pedra e ouro opaco
p1 = rgb.copy()
p1[gold] = p1[gold] * 0.86 + np.array([20, 14, 4]) * 0.14
# fase 2: rachaduras laranja angulosas nas laterais + placas de metal onde a pedra caiu
p2 = rgb.copy()
rng = np.random.default_rng(31)
crack = np.zeros(al.shape, bool)
def seg(x0, y0, ang, n, depth):
    x, y = x0, y0
    for k in range(n):
        L = rng.uniform(3, 7)
        nx, ny = x + np.cos(ang) * L, y + np.sin(ang) * L
        for t in np.linspace(0, 1, int(L * 2) + 2):
            xi, yi = int(round(x + (nx - x) * t)), int(round(y + (ny - y) * t))
            if 0 <= yi < H and 0 <= xi < W and al[yi, xi] > 0:
                if stone[yi, xi]: crack[yi, xi] = True
            else: return
        x, y = nx, ny; ang += rng.normal(0, .5)
        if depth < 2 and rng.random() < .3: seg(x, y, ang + rng.choice([-1, 1]) * rng.uniform(.6, 1.1), n // 2, depth + 1)
# nasce nas bordas da pirâmide (laterais) e do manto, apontando para dentro
for k in range(22):
    side = rng.choice([-1, 1]); yy0s = rng.uniform(apex + 25, yb + 70)
    hw = (yy0s - apex) / max(1, (yb - apex)) * (widths[yb] / 2) if yy0s < yb else widths[int(min(H - 1, yy0s))] / 2
    x0 = cx + side * (hw - rng.uniform(6, 12)); ang = (np.pi if side > 0 else 0) + rng.normal(0, .5)
    xi0, yi0 = int(round(x0)), int(round(yy0s))
    if 0 <= yi0 < H and 0 <= xi0 < W and stone[yi0, xi0]: seg(x0, yy0s, ang, int(rng.integers(4, 8)), 0)
crack = ndimage.binary_dilation(crack, structure=np.array([[0, 0, 0], [0, 1, 1], [0, 0, 0]]))   # 2 px de espessura
glow = ndimage.binary_dilation(crack, iterations=2) & stone & ~crack
p2[glow] = p2[glow] * .35 + np.array([170, 60, 10]) * .65
p2[crack] = np.array([255, 170, 60])
core = ndimage.binary_erosion(crack, iterations=0) & (rng.random(al.shape) < .5)
p2[core & crack] = np.array([255, 235, 150])
# placas de metal retangulares com rebites e uma faixa de perigo
metal = np.zeros(al.shape, bool); plates = [(cx - 58, yb - 20, 14, 10), (cx + 40, yb - 30, 13, 11), (cx - 30, yb + 40, 15, 12), (cx + 18, yb + 58, 13, 10)]
for (mx, my, w2, h2) in plates:
    m = (np.abs(xx - mx) < w2 / 2) & (np.abs(yy - my) < h2 / 2) & stone
    # borda quebrada: recorta cantos aleatórios
    m &= ~((np.abs(xx - mx) + np.abs(yy - my)) > (w2 + h2) / 2 * rng.uniform(.75, .95))
    metal |= m
    pm = m
    base = 96 + (xx - mx) * 1.8
    p2[pm] = np.dstack([base, base + 6, base + 14])[pm]
    p2[pm & ((yy - int(my)) % 5 == 0)] *= .7
    riv = pm & (((xx - int(mx)) % 5 == 2) & ((yy - int(my)) % 5 == 2))
    p2[riv] = np.array([215, 220, 230])
mx, my, w2, h2 = plates[2]
stripe = metal & (np.abs(yy - (my + h2 / 2 - 2)) < 1.6) & (np.abs(xx - mx) < w2 / 2)
p2[stripe & (((xx + yy) // 2) % 2 == 0)] = np.array([255, 200, 30]); p2[stripe & (((xx + yy) // 2) % 2 == 1)] = np.array([25, 22, 20])
edge = ndimage.binary_dilation(metal, iterations=1) & ~metal & stone
p2[edge] = np.array([22, 14, 10])
# fase 3: forma divina (quase toda dourada)
p3 = rgb.copy()
gr = ramp(lum, [(0, (70, 44, 8)), (40, (150, 98, 18)), (90, (226, 172, 48)), (150, (255, 222, 110)), (255, (255, 252, 220))])
p3[stone] = p3[stone] * .2 + gr[stone] * .8
p3[gold] = np.minimum(255, p3[gold] * 1.12 + 18)
# fase 4: branco e dourado, quase cegante
p4 = rgb.copy()
wr = ramp(lum, [(0, (150, 120, 70)), (70, (226, 206, 160)), (140, (250, 242, 220)), (255, (255, 255, 255))])
p4[stone] = p4[stone] * .2 + wr[stone] * .8
p4[gold] = np.array([255, 214, 90]) * .7 + p4[gold] * .3
for name, arr in (('body_p1.png', p1), ('body_p2.png', p2), ('body_p3.png', p3), ('body_p4.png', p4)):
    save(img(arr), name)
# rachaduras sozinhas (camada aditiva que pulsa na fase 2)
cr_only = np.zeros((H, W, 4), np.float32); cr_only[crack] = [255, 170, 60, 255]; cr_only[glow] = [200, 70, 10, 150]
save(cr_only, 'cracks.png')
print('variantes ok', int(crack.sum()), int(metal.sum()))
