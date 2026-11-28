# DOOM VALLEY — versão HTML 8.0

`doom-valley.html` é o jogo completo num arquivo só (abre direto no navegador, inclusive no celular).
Ele é montado a partir do HTML 7.3 enviado pelo criador, que fica preservado sem alterações em
`source/doom-valley_v7.3.html`. Nada do jogo original foi apagado: a v8 entra como camadas novas
dentro do motor (o mesmo jeito que as versões 7.1, 7.2 e 7.3 foram feitas).

## O que mudou na 8.0

O pedido foi melhorar o jogo usando as análises (a humana primeiro) e o máximo de assets com uso comercial.

| Análise | O que foi feito |
|---|---|
| "Tudo no Illuminatus tá horrível", animação mudando de tamanho, falta o planejado, arena feia | OCULUS ILLUMINATUS refeito pela ficha (`oculos.txt`). O corpo é um quadro só da folha do criador. Íris, pupila, pálpebras, halo e estilhaços são desenhados por código, então o tamanho nunca muda. Arena nova "Panóptico" montada com o tileset do Templo do criador. Tem as 4 fases, a telegrafia da ficha, o olho como único ponto fraco, a sobrecarga do selo (puzzle dos monitores), a vitória por sobrevivência de 90 s, as falas literais em balão, a entrada teatral, a morte em luz, os drops com efeito e uma trilha sintetizada por fase. |
| Loading, botões, menus e UI clichês | Interface de pixel: molduras Kenney recoloridas em ouro antigo, botões de pixel 9-fatias, logotipo em Jacquard 24, textos em Pixelify Sans e teclas desenhadas nas dicas. A tela de título virou um diorama do Jardim à noite. |
| NPCs feitos por código | Moradores com sprites animados do Brakkosaur e retratos na conversa. Ossian usa o Pixel Gnome. Há figurantes andando na Cidade. |
| Gráfico "sem alma" | Bichos da Wild Life (pássaros, esquilos, tartarugas) que reagem ao Nick. Árvores e arbustos da estação no Jardim. Vaga-lumes à noite. |
| Inimigos nascendo fora da sala | O Saltador teleportava preso só às bordas do mundo inteiro e atravessava paredes finas. Agora quem é de uma sala travada volta para ela, e invocação que cairia na parede é refeita. |
| Labirinto 3D difícil e feio | Bússola para o próximo fragmento ou para a câmara, pulso de sonar a cada 9 s e paredes com textura do Templo nas cores da Anomalia. |
| Meta, Gemini e DeepSeek (só o que conferi no código) | Tiro inimigo sempre quente e com contorno. Sombra sob os inimigos. A evolução espera o fim do chefe. A invasão fantasma "onda 0/3" corrigida, e a invasão ficou mais rara, com respiro entre ondas e setas. O raio no canteiro não repete o aviso e aparece de verdade. Atalhos 1/2/3 na evolução. |

A ficha do Oculus se contradiz num ponto. Ela diz "fecha o olho 1,2 s para respirar, e é aí que se atira", mas também diz
"olho fechado = invulnerável". Resolvi como a própria fase 3 da ficha descreve: nas janelas de punição ele fica com o olho
**semicerrado e ofegante**, e aí ele é vulnerável. Olho **fechado** (teleporte, invocações, chuva, barragem, campo de
olhos) continua invulnerável.

## Como montar de novo

Os pacotes de arte não ficam no repositório, porque as licenças proíbem distribuir os arquivos soltos. Para montar,
extraia cada zip numa pasta `<nome-do-zip>__<qualquer-sufixo>`, todas dentro de uma pasta só, e rode:

```bash
python3 -I html/build/rig_oculus.py <pacotes>/iluminnati__*/file_00000000e818820eb8346b6d81cea668.png out/oculus
python3 -I html/build/assets_v8.py <pacotes> out/oculus out/atlas
python3 -I html/build/ui_assets.py <pacotes> <fontes_fontsource> out/ui     # @fontsource/pixelify-sans e @fontsource/jacquard-24 (npm)
python3 -I html/build/build.py html/source/doom-valley_v7.3.html out/atlas html/doom-valley.html out/ui
```

O código novo fica em `html/build/v8/` (`core.js`, `oculus.js`, `fixes.js`, `ui.js`, `ui.css`, `hub.js`, `fp.js`).

## Licenças dos assets usados

| Pacote | Uso no jogo | Licença |
|---|---|---|
| Folhas do OCULUS ILLUMINATUS (criador do jogo) | corpo, olhos, tileset do Templo, balão, barra de vida, ícones do selo | material do criador ("uso comercial livre") |
| Super Pixel Effects Gigapack (Free), Will Tice / unTied Games | impactos, explosões, raios, brilhos, símbolos | comercial ok, **crédito obrigatório** (está em Opções → Sobre) |
| Free Basic Pixel Art Asset Pack, Brakkosaur | moradores, retratos, árvores, arbustos, teclas | comercial ok, sem revenda |
| Pixel Gnome Animated NPC Pack (amostra) | Ossian e figurante | comercial ok; proíbe treino de IA e NFT |
| Wild Life, Free Animated Animal Sprite Pack | esquilo, tartaruga, pássaro | comercial ok; proíbe IA e NFT |
| Fantasy UI Borders, Kenney | molduras | CC0 |
| Pixelify Sans, Jacquard 24 | fontes | SIL OFL 1.1 |

Ficaram de fora, e por quê:
- **Spider Actions (MATER OCULORUM)**: a página do autor (joaozitocreations) não tem licença. Só há um comentário dele
  pedindo crédito, e nada sobre uso comercial. A regra do projeto é usar só o que tem uso comercial confirmado.
- **Sem licença no pacote e sem página encontrada**: `town_free` (Cozy Town), RottingPixels (página 404), karsiori
  (página 404), `Objects/traps`, `Objects/decoration`, os VFX soltos (VFX1-5, Holy, Dark, Ice e outros) e a maior parte de
  `Tiles.zip`.
- **Licença ok, mas não entraram nesta versão**: Pixel Farm Tileset, Cozy Farming Crops, Modern Convenience Store,
  Reclaim!, isometric garden, Kenney Board Game Info, Cainos e a pasta `magic/purple`. Os dois motivos foram tempo e
  densidade de pixel. As plantas da Cozy são 48 px por ladrilho, o hub usa 16, e misturar as duas fica visível. O
  jardim isométrico usa outra projeção.
