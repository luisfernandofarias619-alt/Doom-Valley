"""Monta o DOOM VALLEY v8.1 a partir do HTML v7.3 enviado pelo criador (o original não é alterado).

Uso:
    python3 -I build.py <html_origem> <pasta_atlas> <html_saida>

- <pasta_atlas>: saída de assets_v8.py (arquivos <id>.webp + <id>.json).
- Insere os atlas novos como blocos <script type="application/x-mind-img"> (mesmo formato do jogo) e atualiza a lista
  de bytes da tela de carregamento.
- Insere o código v8 (pasta v8/, na ordem de ORDER) dentro do motor, antes do fim do IIFE principal, como as versões 7.x.
- Aplica o CSS da interface nova (v8/ui.css) no <head>.
"""
import sys, os, re, json, base64

SRC, ATLAS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
UIDIR = sys.argv[4] if len(sys.argv) > 4 else None
HERE = os.path.dirname(os.path.abspath(__file__))
ORDER = ['core.js', 'oculus.js', 'fixes.js', 'fixes2.js', 'ui.js', 'hub.js', 'fixes3.js', 'fish.js', 'farm.js', 'interiors.js', 'fp.js', 'spider.js', 'ninho87.js', 'bosses2.js', 'glacia.js', 'fp2.js', 'world.js', 'seasons.js', 'casas87.js', 'minigames.js', 'farm8.js', 'farm87.js', 'place87.js', 'deserto87.js', 'snowhex.js', 'bars8.js', 'drac8.js', 'dims87.js', 'fix87.js', 'dev87.js', 'hitbox8.js']
VERSION = '8.7.0'

h = open(SRC, encoding='utf-8').read()
n0 = len(h)

# ---------- 0) ajustes no jogo original (v8.2) ----------
# ferreiro: Teo vira Brutus (pedido do criador). Só troca "Teo" entre espaço/aspas/pontuação, o que nunca acontece dentro
# de base64 (imagens embutidas), então nenhuma imagem é tocada.
h, nteo = re.subn(r"(?<=[ \"'>(])Teo(?=[ .,:;!?'\"<)])", "Brutus", h)
# nomes (v8.5, pedido do criador): a base do Nick é a Fazenda; Jardim é o nome da cidade, Novo Jardim por extenso.
# Só frases (com espaço e artigo) e os rótulos exatos; os ids 'jardim'/'cidade' do código não mudam.
NOMES = [
    ('um jardim cercado por linhas de dados', 'uma fazenda cercada por linhas de dados'), ('Jardim estranho', 'Fazenda estranha'),
    ('VOLTAR AO JARDIM', 'VOLTAR À FAZENDA'), ('DEIXAR NO JARDIM', 'DEIXAR NA FAZENDA'), ('O JARDIM CRESCE', 'A FAZENDA CRESCE'),
    ("'O JARDIM'", "'A FAZENDA'"), ('Voltar ao jardim', 'Voltar à fazenda'), (' ao jardim', ' à fazenda'), (' do jardim', ' da fazenda'),
    (' no jardim', ' na fazenda'), (' pelo jardim', ' pela fazenda'), (' seu jardim', ' sua fazenda'), ('O jardim', 'A fazenda'),
    (' o jardim', ' a fazenda'), ('com jardim, itens', 'com fazenda, itens'), ('Sem jardim.', 'Sem fazenda.'),
    ('pensado: jardim, dimensões', 'pensado: fazenda, dimensões'), ('equipamento, jardim e desbloqueios', 'equipamento, fazenda e desbloqueios'),
    ('guarda o jardim,', 'guarda a fazenda,'), ('Jardim · dia', 'Fazenda · dia'), ('Jardim · noite', 'Fazenda · noite'), ('Jardim · invasão', 'Fazenda · invasão'),
    ("ARX.jardim={n:'Jardim'", "ARX.jardim={n:'Fazenda'"), ("(R?R.n:'Jardim')", "(R?R.n:'Fazenda')"), ("?'Jardim':HRG", "?'Fazenda':HRG"),
    ("jardim:'Jardim',cidade:'Cidade'", "jardim:'Fazenda',cidade:'Novo Jardim'"), ("HRN={cidade:'Cidade'", "HRN={cidade:'Novo Jardim'"),
    ("NF.hubDef('cidade',{n:'Cidade'", "NF.hubDef('cidade',{n:'Novo Jardim'"), ("'Subir para a Cidade'", "'Subir para Novo Jardim'"),
    ('Armazém da Cidade', 'Armazém de Novo Jardim'), (', na Cidade (', ', em Novo Jardim ('), ('Laboratório da Cidade', 'Laboratório de Novo Jardim'),
    ('saída sul da Cidade', 'saída sul de Novo Jardim'), ('leva à Cidade', 'leva a Novo Jardim'),
    ("'no jardim'", "'na fazenda'"), ('(no jardim ou', '(na fazenda ou'), ("'seu jardim'", "'sua fazenda'"),
]
nnome = 0
for a, b in NOMES:
    k = h.count(a); nnome += k; h = h.replace(a, b)
# Vesperon: quadros sem os números que vieram desenhados na folha (gerado por vesp_clean.py)
VC = os.path.join(ATLAS, 'fix', 'vesp.webp')
if os.path.exists(VC):
    vb = base64.b64encode(open(VC, 'rb').read()).decode()
    h = re.sub(r'(<script type="application/x-mind-img" data-id="vesp">)[^<]+(</script>)', lambda m: m.group(1) + vb + m.group(2), h, count=1)
    h = re.sub(r'\["mind-img","vesp",\d+\]', '["mind-img","vesp",%d]' % len(vb), h, count=1)

# ---------- 1) atlas novos ----------
ids = sorted(f[:-5] for f in os.listdir(ATLAS) if f.endswith('.webp'))
blocks, tables, loader = [], {}, []
for aid in ids:
    b64 = base64.b64encode(open(os.path.join(ATLAS, aid + '.webp'), 'rb').read()).decode()
    blocks.append('<script type="application/x-mind-img" data-id="%s">%s</script>' % (aid, b64))
    tables[aid] = json.load(open(os.path.join(ATLAS, aid + '.json')))
    loader.append('["mind-img","%s",%d]' % (aid, len(b64)))
credit = ('<!-- DOOM VALLEY : IMAGENS (v8.6) · folhas do OCULUS ILLUMINATUS e Deco (criador do jogo), Spider Boss (João Gabardo / joaozitocreations, autorizado), Cozy Town free, Super Pixel Effects Gigapack '
          '(Will Tice / unTied Games), Kenney (CC0), Brakkosaur, Pixel Farm Tileset (reodesuxz), Cozy Farming Crops, Wild Life, '
          'Pixel Gnome, Modern Convenience Store (nacl1234), Reclaim! (belilart e angeldustjdr), isometric pixel garden (@sythpixie), '
          'Cainos Pixel Art Top Down Basic, Demon Slime e Frost Guardian (chierit, CC-BY 4.0), Mecha-Stone Golem (Kronovi-), Crystal Knight (Brother Daniel), '
          'Cozy Fishing UI (dobo_ui), minigames (Aleksandr Makarov), Pixel Plains (Jose Javier / SnowHex; móveis com NandooPX). Uso dentro do jogo; não redistribuir separado. -->\n')
anchor = '<!-- DOOM VALLEY : PACOTE DE AUDIO (v6.0)'
assert anchor in h, 'âncora do pacote de áudio não encontrada'
h = h.replace(anchor, credit + '\n'.join(blocks) + '\n<!-- FIM DAS IMAGENS v8.0 -->\n\n' + anchor, 1)

# lista do carregador (bytes esperados por bloco)
m = re.search(r'\(function\(\)\{var M=\[(.*?)\],T=0,i;', h)
assert m, 'lista M do carregador não encontrada'
h = h[:m.end(1)] + ',' + ','.join(loader) + h[m.end(1):]

# ---------- 2) código v8 dentro do motor ----------
code = ['/* ===================================================================================================== */',
        '/* ===== DOOM VALLEY v8.0 (montado por html/build/build.py; fonte em html/build/v8/) ===== */',
        'Object.assign(ATL,' + json.dumps(tables, separators=(',', ':')) + ');']
ILNP = os.path.join(ATLAS, 'ilu_norm.json')
code.append('const ILN=' + (open(ILNP).read() if os.path.exists(ILNP) else '{"ref":100,"f":{}}') + ';')
for f in ORDER:
    p = os.path.join(HERE, 'v8', f)
    if os.path.exists(p):
        code.append(open(p, encoding='utf-8').read())
js = '\n'.join(code) + '\n'
end_anchor = "console.log('[NEXUS] FX 6.0 ativo');\n})();"
assert h.count(end_anchor) == 1, 'fim do IIFE principal não encontrado'
h = h.replace(end_anchor, js + end_anchor, 1)
h = h.replace("const NF=window.NexusFX={v:'7.3.0'", "const NF=window.NexusFX={v:'%s'" % VERSION, 1)

# ---------- 3) CSS ----------
def inline(txt):
    """@@arquivo@@ -> base64 do arquivo da pasta de interface"""
    if not UIDIR:
        return txt
    def rep(m):
        p = os.path.join(UIDIR, m.group(1))
        return base64.b64encode(open(p, 'rb').read()).decode() if os.path.exists(p) else ''
    return re.sub(r'@@([A-Za-z0-9_.]+)@@', rep, txt)
css = os.path.join(HERE, 'v8', 'ui.css')
if os.path.exists(css):
    h = h.replace('</style></head>', '\n/* ===== v8.0 · interface (fontes OFL 1.1: Pixelify Sans, Jacquarda Bastarda 9; molduras Kenney CC0; teclas Brakkosaur) ===== */\n' + inline(open(css, encoding='utf-8').read()) + '\n</style></head>', 1)

open(OUT, 'w', encoding='utf-8').write(h)
print('ok: %s (%.2f MB -> %.2f MB), atlas: %s · Teo->Brutus: %d · nomes: %d' % (OUT, n0 / 1048576, len(h) / 1048576, ', '.join(ids), nteo, nnome))
