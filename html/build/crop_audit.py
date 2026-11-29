"""Auditor de recortes (v8.5): acha sprite cortado ou com lasca do vizinho.

Uso:
    python3 -I crop_audit.py <script_de_assets.py> <argumentos do script...>
    ex.: python3 -I html/build/crop_audit.py html/build/assets_v81.py <pacotes> /tmp/atlas_teste

Roda o script de assets com Image.crop interceptado e lista cada recorte cuja borda passa por pixel opaco (alfa > 40)
que continua do lado de fora: ou o sprite foi cortado, ou o recorte pegou a borda do desenho vizinho (foi o caso das
árvores: o carvalho perdia 3 colunas e o pinheiro levava essas colunas). Ladrilho de chão, parede e 9-slice são
contínuos de propósito e também aparecem; o que importa são objetos. Mostra a linha do script (e quem chamou o helper).
Passe um diretório de saída temporário: o script grava os atlas lá, não no atlas oficial.
Com SHEETOUT=<pasta>, salva para cada caso a folha com o recorte marcado em magenta (para conferir no olho).
"""
import sys, os, runpy, inspect, collections
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
SCRIPT, ARGS = os.path.abspath(sys.argv[1]), sys.argv[2:]
NAME = os.path.basename(SCRIPT)
THR = 40
HITS, ALPHA, SHEETS = collections.OrderedDict(), {}, {}
_crop = Image.Image.crop


def alpha(img):
    k = id(img)
    if k not in ALPHA:   # guarda a imagem junto: o id não é reaproveitado enquanto ela existir
        ALPHA[k] = (img, np.array(img.convert('RGBA'))[..., 3] if img.mode in ('RGBA', 'LA', 'PA', 'P') else None)
    return ALPHA[k][1]


def crop(self, box=None, *a, **kw):
    try:
        if box is not None:
            x0, y0, x1, y1 = [int(round(v)) for v in box]
            W, H = self.size
            A = None if (x0 <= 0 and y0 <= 0 and x1 >= W and y1 >= H) else alpha(self)
            if A is not None:
                xa, xb, ya, yb = max(0, x0), min(W, x1), max(0, y0), min(H, y1)
                s = {}
                if 0 < x0 < W: s['esq'] = int(((A[ya:yb, x0] > THR) & (A[ya:yb, x0 - 1] > THR)).sum())
                if 0 < x1 < W: s['dir'] = int(((A[ya:yb, x1 - 1] > THR) & (A[ya:yb, x1] > THR)).sum())
                if 0 < y0 < H: s['topo'] = int(((A[y0, xa:xb] > THR) & (A[y0 - 1, xa:xb] > THR)).sum())
                if 0 < y1 < H: s['base'] = int(((A[y1 - 1, xa:xb] > THR) & (A[y1, xa:xb] > THR)).sum())
                s = {k: v for k, v in s.items() if v >= 2}
                if s:
                    fr = [f.lineno for f in inspect.stack()[1:10] if os.path.basename(f.filename) == NAME]
                    key = (fr[0] if fr else 0, '<'.join(map(str, fr[1:3])), self.size)
                    h = HITS.setdefault(key, {'n': 0, 'rect': (x0, y0, x1 - x0, y1 - y0), 'lados': collections.Counter()})
                    h['n'] += 1
                    h['lados'].update(s)
                    SHEETS.setdefault(self.size, self)
    except Exception as e:  # o auditor nunca derruba o script
        print('auditor:', e)
    return _crop(self, box, *a, **kw)


Image.Image.crop = crop
sys.argv = [SCRIPT] + ARGS
try:
    runpy.run_path(SCRIPT, run_name='__main__')
except SystemExit:
    pass
src = open(SCRIPT, encoding='utf-8').read().split('\n')
print('==== %s: %d recortes passando por pixel opaco' % (NAME, len(HITS)))
for (ln, via, size), h in HITS.items():
    at = int(via.split('<')[0]) if via else ln
    print('L%-4d via %-9s folha %-10s x%-3d rect %-22s %s | %s' % (ln, via or '-', '%dx%d' % size, h['n'], h['rect'], dict(h['lados']),
                                                                src[at - 1].strip()[:110] if at else '?'))
OUT = os.environ.get('SHEETOUT')
if OUT:
    os.makedirs(OUT, exist_ok=True)
    for (ln, via, size), h in HITS.items():
        im = SHEETS[size].convert('RGBA')
        x, y, w, hh = h['rect']
        m = 24
        bg = Image.new('RGBA', im.size, (52, 52, 72, 255))
        bg.alpha_composite(im)
        X0, Y0 = max(0, x - m), max(0, y - m)
        c = bg.crop((X0, Y0, min(im.width, x + w + m), min(im.height, y + hh + m)))
        ImageDraw.Draw(c).rectangle((x - X0, y - Y0, x - X0 + w - 1, y - Y0 + hh - 1), outline=(255, 0, 255, 255))
        k = max(1, min(6, 300 // max(c.size)))
        c.resize((c.width * k, c.height * k), Image.NEAREST).save(os.path.join(OUT, 'L%d_%s_%dx%d.png' % (ln, via.replace('<', '-') or 'x', size[0], size[1])))
