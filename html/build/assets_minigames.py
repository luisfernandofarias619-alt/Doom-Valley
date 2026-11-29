"""Atlas 'v8mg': minigames das festas e eventos (Jogo da Velha, Boliche de Abóboras e Hóquei no Gelo).
Pacote "minigames" (pasta AllGames), de Aleksandr Makarov (@IknowKingRabbit).
Licença do pacote: uso pessoal e comercial, pode modificar; não redistribuir os arquivos soltos; crédito ao autor.

Uso:
    python3 -I assets_minigames.py <pasta_dos_pacotes> <pasta_atlas>
"""
import sys, os, glob
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from atlas import Atlas

SRC, OUT = sys.argv[1], sys.argv[2]
L = sorted(glob.glob(os.path.join(SRC, 'minigames__*', 'minigames', 'AllGames')))
assert L, 'pacote minigames não encontrado'
D = L[0]
def cut(f, x, y, w, h):
    return Image.open(os.path.join(D, f)).convert('RGBA').crop((x, y, x + w, y + h))
T, B, H = 'TicTacToeSpriteSheet.png', 'BowlingSpriteSheet.png', 'AirHockeySpriteSheet.png'
A = Atlas('v8mg', lossless=True, pad=1)
# Jogo da Velha: X e O de 16 px
A.add('x', cut(T, 32, 16, 16, 16), anchor=(.5, .5))
A.add('o', cut(T, 16, 16, 16, 16), anchor=(.5, .5))
# Boliche: pino em pé e caído, bola, setas, medidor de força e moldura
A.add('pin', cut(B, 24, 24, 8, 8), anchor=(.5, 1))
A.add('pinf', cut(B, 32, 24, 8, 8), anchor=(.5, .5))
A.add('ball', cut(B, 40, 24, 8, 8), anchor=(.5, .5))
A.add('diag', cut(B, 24, 32, 8, 8), anchor=(.5, .5))
A.add('wedge', cut(B, 32, 32, 8, 8), ax=0, ay=8)
A.add('arrow', cut(B, 40, 32, 8, 8), anchor=(.5, .5))
A.add('power', cut(B, 16, 40, 32, 8), ax=0, ay=0)
A.add('frameO', cut(B, 4, 20, 16, 16), ax=0, ay=0)
# Hóquei: disco, tacos azul e vermelho, molduras
A.add('puck', cut(H, 32, 56, 8, 8), anchor=(.5, .5))
A.add('malB', cut(H, 40, 56, 8, 8), anchor=(.5, .5))
A.add('malR', cut(H, 40, 64, 8, 8), anchor=(.5, .5))
A.add('frameB', cut(H, 4, 36, 16, 16), ax=0, ay=0)
A.add('frameR', cut(H, 28, 36, 16, 16), ax=0, ay=0)
A.save(OUT)
print('ok v8mg')
