"""Mede o corpo de pedra em cada quadro da folha antiga do Illuminatti (atlas 'ilu' que já está no HTML) e gera
escala + âncora por quadro, para a aparência antiga ficar do mesmo tamanho em todas as animações.

Uso: python3 -I ilu_norm.py <html_origem> <saida.json>
O corpo é o maior bloco de pixels escuros e opacos (pedra), que não muda com brilhos e efeitos."""
import sys, re, json, base64, io
import numpy as np
from PIL import Image
from scipy import ndimage

h = open(sys.argv[1], encoding='utf-8').read()
m = re.search(r'<script type="application/x-mind-img" data-id="ilu">(.*?)</script>', h, re.S)
im = np.array(Image.open(io.BytesIO(base64.b64decode(m.group(1).strip()))).convert('RGBA')).astype(np.int32)
i = h.index('"ilu":{')
j = i + 6; d = 0
for k in range(j, len(h)):
    if h[k] == '{': d += 1
    elif h[k] == '}':
        d -= 1
        if d == 0: end = k + 1; break
T = json.loads(h[j:end])
SKIP = {'tri', 'anel', 'faisca', 'olhinho', 'barra', 'olhosol'}
meas = {}
for an, L in T.items():
    if an in SKIP: continue
    out = []
    for f in L:
        x, y, w, hh = f[:4]
        c = im[y:y + hh, x:x + w]
        lum = c[..., :3].mean(2)
        dark = (c[..., 3] > 200) & (lum < 80)
        dark = ndimage.binary_opening(dark, iterations=1)
        lab, n = ndimage.label(ndimage.binary_dilation(dark, iterations=3))
        if n == 0:
            out.append(None); continue
        sz = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        big = lab == (1 + int(np.argmax(sz)))
        ys, xs = np.nonzero(big & dark)
        if len(ys) < 30:
            out.append(None); continue
        op = (c[..., 3] > 120).sum()
        out.append([float(np.percentile(xs, 50)), float(ys.max()), float(ys.max() - ys.min()), float(dark.sum()) / max(1, op)])
    meas[an] = out
ref = [m[2] for m in meas.get('idle', []) if m]
REF = float(np.median(ref)) if ref else 100.0
res, ks = {}, {}
for an, L in meas.items():
    hs = [m[2] for m in L if m]
    dr = [m[3] for m in L if m]
    med = float(np.median(hs)) if hs else REF
    ks[an] = (max(.55, min(1.9, REF / med)), float(np.median(dr)) if dr else 0)
good = [k for k, r in ks.values() if r >= .2]
KMED = float(np.median(good)) if good else 1.0
for an, L in meas.items():
    k, r = ks[an]
    if r < .2:            # quadro quase todo brilho (o corpo escuro some): a medida não vale, usa a escala típica
        k = KMED
    res[an] = [[round(m[0], 1), round(m[1], 1), round(k, 3)] if m else None for m in L]
json.dump({'ref': REF, 'f': res}, open(sys.argv[2], 'w'), separators=(',', ':'))
print('ref', REF, {a: (v[0][2] if v and v[0] else None) for a, v in res.items()})
