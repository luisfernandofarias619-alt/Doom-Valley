"""Tira os números de quadro que vieram desenhados na folha do Vesperon (pedido do criador).

Uso:
    python3 -I vesp_clean.py <html_origem> <saida.webp>

Em cada quadro do atlas 'vesp', procura componentes pequenos, cinzentos (pouca saturação) e soltos do corpo, na faixa
de cima do quadro (onde a folha original numerava as poses), e apaga só eles. Fogo, faíscas e fumaça ficam: são
saturados, maiores ou ficam fora dessa faixa. O build.py troca a imagem embutida pela limpa.
"""
import sys, re, io, json, base64, colorsys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf-8').read()
m = re.search(r'<script type="application/x-mind-img" data-id="vesp">([^<]+)</script>', h)
im = Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGBA')
t = re.search(r'"vesp":(\{.*?\]\]\})', h)
T = json.loads(t.group(1))
A = np.array(im)
seen = set(); removed = 0
for anim, L in T.items():
    for f in L:
        x, y, w, hh = [int(v) for v in f[:4]]
        if (x, y) in seen: continue
        seen.add((x, y))
        # os números ficam encostados na borda esquerda ou direita do quadro, nas linhas de cima (vazaram da folha original)
        for x0, x1 in ((0, 12), (w - 12, w)):
            for j in range(0, min(24, hh)):
                for i in range(max(0, x0), min(w, x1)):
                    r, g, b, a = A[y + j, x + i]
                    if a == 0: continue
                    mx, mn = max(r, g, b), min(r, g, b)
                    if (mx - mn) / max(mx, 1) < .3:
                        A[y + j, x + i, 3] = 0; removed += 1
Image.fromarray(A, 'RGBA').save(out, 'WEBP', quality=92, method=6)
print('ok: %d pixels apagados em %d quadros' % (removed, len(seen)))
