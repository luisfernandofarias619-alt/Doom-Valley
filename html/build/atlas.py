"""Empacotador de atlas para o DOOM VALLEY (HTML).

Cada entrada recorta um retângulo de uma folha de origem, aplica transformações opcionais e entra num atlas WebP.
O resultado segue o formato da tabela ATL do jogo: ATL[id][anim] = [[x, y, w, h, ax, ay], ...] (âncora em pixels do quadro).

Uso típico (dentro de assets_v8.py):
    A = Atlas('v8oc', quality=88)
    A.add('body', img, anchor=(0.5, 1.0))
    A.save(outdir)  -> outdir/v8oc.webp + outdir/v8oc.json
"""
import json, os
import numpy as np
from PIL import Image


def load(path):
    return Image.open(path).convert('RGBA')


def crop(img, rect):
    x, y, w, h = rect
    return img.crop((x, y, x + w, y + h))


def trim(img, pad=1, thr=8):
    a = np.array(img)[..., 3]
    ys, xs = np.nonzero(a > thr)
    if not len(xs):
        return img, (0, 0)
    x0, y0 = max(0, xs.min() - pad), max(0, ys.min() - pad)
    x1, y1 = min(img.width, xs.max() + 1 + pad), min(img.height, ys.max() + 1 + pad)
    return img.crop((x0, y0, x1, y1)), (x0, y0)


def scale(img, s, smooth=True):
    if s == 1:
        return img
    w, h = max(1, round(img.width * s)), max(1, round(img.height * s))
    return img.resize((w, h), Image.LANCZOS if smooth else Image.NEAREST)


def key_dark(img, lo=18, hi=60):
    """Fundo escuro uniforme -> transparente (rampa suave entre lo e hi de brilho máximo)."""
    a = np.array(img).astype(np.float32)
    m = a[..., :3].max(2)
    al = np.clip((m - lo) / max(1, hi - lo), 0, 1)
    a[..., 3] = np.minimum(a[..., 3], al * 255)
    return Image.fromarray(a.astype(np.uint8), 'RGBA')


def key_color(img, rgb, tol=26, soft=18):
    """Remove uma cor de fundo (distância euclidiana) com borda suave."""
    a = np.array(img).astype(np.float32)
    d = np.sqrt(((a[..., :3] - np.array(rgb, np.float32)) ** 2).sum(2))
    al = np.clip((d - tol) / max(1, soft), 0, 1)
    a[..., 3] = np.minimum(a[..., 3], al * 255)
    return Image.fromarray(a.astype(np.uint8), 'RGBA')


def hue_shift(img, deg, sat=1.0, val=1.0, only_warm=False):
    """Gira o matiz (graus). only_warm: só mexe em pixels amarelos/laranja (ex.: chama dourada -> verde)."""
    rgba = np.array(img)
    hsv = np.array(Image.fromarray(rgba[..., :3], 'RGB').convert('HSV')).astype(np.float32)
    sel = np.ones(hsv.shape[:2], bool)
    if only_warm:
        h = hsv[..., 0] * 360 / 255
        sel = (h < 70) & (hsv[..., 1] > 60)
    hsv[..., 0] = np.where(sel, (hsv[..., 0] + deg * 255 / 360) % 255, hsv[..., 0])
    hsv[..., 1] = np.where(sel, np.clip(hsv[..., 1] * sat, 0, 255), hsv[..., 1])
    hsv[..., 2] = np.where(sel, np.clip(hsv[..., 2] * val, 0, 255), hsv[..., 2])
    rgb = np.array(Image.fromarray(hsv.astype(np.uint8), 'HSV').convert('RGB'))
    return Image.fromarray(np.dstack([rgb, rgba[..., 3]]), 'RGBA')


def tint(img, rgb, k):
    a = np.array(img).astype(np.float32)
    a[..., :3] = a[..., :3] * (1 - k) + np.array(rgb, np.float32) * k
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGBA')


class Atlas:
    def __init__(self, aid, quality=86, maxw=2048, pad=2, lossless=False):
        self.id, self.q, self.maxw, self.pad, self.lossless = aid, quality, maxw, pad, lossless
        self.items = []  # (anim, index, img, ax, ay)

    def add(self, anim, img, anchor=(0.5, 1.0), ax=None, ay=None):
        """anchor em fração do quadro (0.5,1 = pé no meio) ou ax/ay em pixels."""
        if ax is None:
            ax = round(img.width * anchor[0], 1)
        if ay is None:
            ay = round(img.height * anchor[1], 1)
        idx = sum(1 for it in self.items if it[0] == anim)
        self.items.append((anim, idx, img, ax, ay))
        return self

    def add_strip(self, anim, sheet, rects, s=1.0, anchor=(0.5, 0.5), fn=None):
        for r in rects:
            im = crop(sheet, r)
            if fn:
                im = fn(im)
            self.add(anim, scale(im, s), anchor)
        return self

    def pack(self):
        # prateleiras por altura decrescente
        order = sorted(range(len(self.items)), key=lambda i: -self.items[i][2].height)
        x = y = shelf = 0
        pos = {}
        W = 0
        for i in order:
            im = self.items[i][2]
            w, h = im.width + self.pad, im.height + self.pad
            if x + w > self.maxw:
                x = 0
                y += shelf
                shelf = 0
            pos[i] = (x, y)
            x += w
            shelf = max(shelf, h)
            W = max(W, x)
        H = y + shelf
        sheet = Image.new('RGBA', (max(4, W), max(4, H)), (0, 0, 0, 0))
        table = {}
        for i, (anim, idx, im, ax, ay) in enumerate(self.items):
            px, py = pos[i]
            sheet.paste(im, (px, py))
            table.setdefault(anim, []).append((idx, [px, py, im.width, im.height, ax, ay]))
        out = {k: [r for _, r in sorted(v)] for k, v in table.items()}
        return sheet, out

    def save(self, outdir):
        os.makedirs(outdir, exist_ok=True)
        sheet, table = self.pack()
        p = os.path.join(outdir, self.id + '.webp')
        if self.lossless:
            sheet.save(p, 'WEBP', lossless=True, quality=100, method=6)
        else:
            sheet.save(p, 'WEBP', quality=self.q, method=6, alpha_quality=90)
        json.dump(table, open(os.path.join(outdir, self.id + '.json'), 'w'), separators=(',', ':'))
        print('%-8s %4dx%-4d %7.1f KB  %d quadros' % (self.id, sheet.width, sheet.height, os.path.getsize(p) / 1024, len(self.items)))
        return sheet, table
