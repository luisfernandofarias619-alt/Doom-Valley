# DOOM VALLEY — versão HTML 8.7

`doom-valley.html` é o jogo completo num arquivo só (abre direto no navegador, inclusive no celular).
Ele é montado a partir do HTML 7.3 enviado pelo criador, que fica preservado sem alterações em
`source/doom-valley_v7.3.html`. Nada do jogo original foi apagado: a v8 entra como camadas novas
dentro do motor (o mesmo jeito que as versões 7.1, 7.2 e 7.3 foram feitas).

## O que mudou na 8.7

Relatório técnico completo (análise do jogo inteiro, simulação, balanceamento e lista do que falta):
[`RELATORIO_TECNICO_8.7.md`](RELATORIO_TECNICO_8.7.md).

| Pedido | O que foi feito |
|---|---|
| Dimensão do gelo com 3 chefes na mesma luta (fichas boss1/2/3 e ideias) | **Ossuário de Gelo** (`glacia.js`, reescrito): fase 0 com KAR (pisão que ergue parede de gelo protegendo GLACIA, varredura em quem fica atrás; bater no pé levantado cancela o pisão) e KOR (dash que deixa piso escorregadio, mordida), GLACIA no altar com escudo de 10%; matar um enfurece o outro 5 s; a ordem muda a fase 1 (KAR primeiro: ela sem escudo e mais rápida; KOR primeiro: mais lenta, com meio escudo por 20 s). Fase 1: giro do cajado (anel + 8 lascas em espiral), chuva de lascas com sombra crescendo, sopro escudo, cansaço depois de 3 golpes. Fase 2: o selo quebra, silêncio, o chão congela e o OSSARION se remonta; armadura em 3 partes quebrada por pilares (que caem nele, mas soltam a Ressonância Óssea, segura atrás de pilar inteiro) ou por 3 lascas dos bichinhos; 5 s de joelhos. Arena nova: ossuário com nichos de crânios, altar, selo, lustre de ossos, braseiros, pingentes, montes de ossos. GLACIA menor (1,3×). |
| Grade de construção estilo Stardew | `place87.js`: na Nina, CONSTRUIR leva à fazenda com a grade e a planta da construção (verde/vermelho por célula: entulho, planta, cerca, máquina, outra construção, lago, estufa); setas/WASD/toque movem, Enter/E/clique confirmam, Esc cancela; só cobra ao confirmar. "Mover construções" grátis. |
| Modo Dev: pegar qualquer item, hitboxes de tudo, informações dos objetos | `dev87.js` (5 toques no Nick liga): botão DEV com busca de itens e quantidade, moedas, hitboxes de tudo (inclusive decorações e colisão fina de 8 px), inspetor por toque/clique, viagem para qualquer região/mundo, curar, imortal. |
| Deserto: quebrar palmeiras, pescar, caverna feia, outra direção | `deserto87.js`: palmeiras cortáveis (voltam em 5 dias), pesca no oásis com 4 peixes novos, paredão de arenito, boca da mina nova (escoras, trilho, lanterna, placa, carrinho). Deserto sai pela borda oeste da fazenda; ao sul da cidade, o Cemitério Velho. |
| Fazenda parecida com Stardew | Lavoura livre em toda a fazenda, estufa comprada que protege nas 4 estações, sem rega automática, mala e baú dentro da casa, caminho central para a cidade e lateral para o museu, tudo à venda nas lojas (Carpintaria, Armazém, Ferraria), Árvore da Memória do Cainos, portal de gelo animado, fogueira com grelha. |
| Aranha com as estruturas novas | `ninho87.js`: chão de lajes com musgo, ninho com ovos e casulos, pilares e estátuas do Cainos (os pilares antes nem eram desenhados: colisão invisível), filhotes que agora nascem na arena com aviso. |
| Barra do Oculus | A vida agora aparece por cima da moldura (antes ficava escondida atrás do miolo opaco da arte), com rastro do dano, cor por forma, marcas das formas e título legível. |
| Armas e armaduras no Nick | A armadura recolore o casaco com a cor da peça; a arma muda a arma da mão (cor, comprimento, canos). Saíram os retângulos antigos. |
| Casas mais bonitas | `casas87.js`: telhas em fileiras, tábuas/tijolos, venezianas, degrau e lanterna na porta, rodapé de pedra, fumaça nas chaminés. |
| Estruturas novas nos mundos | `dims87.js`: rochas e ruínas do Cainos na paleta de cada mundo, portão do chefe em arco de pedra com porta de cadeado (Loris C.), chão com lajes gastas e pedrinhas. |
| Erros dos prints | Carpintaria com botões duplicados; lago sem colisão; contagem dos frutos; aranha robô (dano pelo alcance do bote, mais fraca); bichos por cima das árvores; Nick por cima de estátuas; TV grande; postes virados para a rua; Ossian em cima do portão do chefe; laboratório (estante na parede, vão atrás dos tanques); entulho invisível embaixo de construções. |

## O que mudou na 8.6

| Pedido | O que foi feito |
|---|---|
| Pack SnowHex como complemento, só onde for melhor | Cada folha foi comparada com o que o jogo já usa. **Entrou:** a abóbora da lavoura (semente, broto, planta, abóbora verde e madura com rama; a do Pixel Farm era uma bolinha escondida na folhagem); abóboras, caixotes e placa no outono de Novo Jardim (antes, abóboras desenhadas por código), com a banca na porta do Armazém; cozinha de verdade no Café, na casa do Nick e na da Celeste (fogão com forno, geladeira com ímãs, pia, bancada de mármore, cafeteira, micro-ondas e vitrine de doces no lugar do fogão e da geladeira cinzas genéricos); loja no Armazém (prateleiras com produtos, geladeira de bebidas e balcão contínuo com caixa, no lugar das estantes e dos três gaveteiros soltos); TV sobre o rack e abajur na casa do Nick; monitor e impressora na mesa da Dra. Lune; vasos de planta. A madeira desses móveis foi puxada para o tom dos móveis Brakkosaur, para não ficar dois marrons na mesma sala. **Ficou de fora:** terreno, árvores, cercas e solo do Pixel Plains (estilo chapado, mais pobre que o atual), piso de madeira dos interiores, Fire Zone (só parede e piso liso; a Cinderfall atual é mais rica), a animação de golpe das ferramentas (só a ferramenta e as mãos do boneco do pack, flutuaria sobre o Nick) e os ícones de ferramenta (o pack não tem enxada, regador nem vara). **Atenção:** o Harvest Summer Free diz no leia-me que é só para projeto não comercial; não foi usado. |
| Barras dos chefes antigos (sobra da coletânea) | Rhino, Drácula e Vesperon ganharam barra própria: aço com faixas de perigo e rebites (Rhino), placa gótica com morcegos e sangue escorrendo (Drácula), pedra em brasa com faíscas e estamina embaixo (Vesperon). Todas com rastro do dano recente, marcas de fase com ícone e os avisos de antes (vulnerável, forma de morcego, exausto). |
| "O vampiro está feio" | O Drácula era o único chefe desenhado em vetor (curvas lisas e degradês). Agora é pixel art: cabelo com bico, orelhas pontudas, olhos em brasa, gravata, medalhão, gola alta e capa com forro vermelho e barra recortada que balança; presas no ataque, garras na investida, clarão ao apanhar e morcegos em pixel na forma de morcego. |

## O que mudou na 8.5

| Pedido | O que foi feito |
|---|---|
| "O Jardim deveria ser a fazenda; Jardim é o nome da cidade (Novo Jardim)" | A base do Nick agora se chama **Fazenda** e é ela que tem a grade livre: a área da casa ficou 1000 px mais larga para a direita e, ao lado dos canteiros, há 40×28 ladrilhos para limpar, arar, plantar e colocar máquinas, aspersores, árvores, cercas e caminhos. Poço no fundo; a bica continua na entrada. A região separada e o portão da 8.4 saíram. A cidade passou a se chamar **Novo Jardim** nos textos, no mapa e na tela de entrada. |
| Saves | A lavoura 9×6 e o pátio de máquinas antigos aparecem no mesmo lugar de antes; o que foi feito na fazenda da 8.4 vem junto (o que caía em cima dos canteiros vai para o ladrilho livre mais perto). |
| Hitbox (prints) | Colisão medida pelo próprio desenho: cada móvel, adereço e enfeite de chão é desenhado fora da tela quando o mapa nasce, e os ladrilhos tocados pela parte de baixo viram sólidos. Camas inteiras, cadeiras dos lados e de baixo das mesas, cadeira da escrivaninha, fogão, geladeira, tanques, balde, carrinho e caixotes. A fonte octogonal da praça bloqueia a base inteira, e os bancos em volta dela ficaram simétricos, com passagem dos dois lados (antes o banco da direita quase encostava na fonte e deixava colisão invisível onde estava). Portas e lugares dos moradores nunca fecham; os moradores se ajustam ao ladrilho livre mais perto. |
| Árvores no caminho | Árvores com tronco ou copa sobre estrada, trilha ou ponte saem (cidade, praia, bosque). |
| Sprites cortados | As árvores vinham recortadas errado da folha do Brakkosaur: o carvalho perdia 3 colunas (copa achatada à direita) e o pinheiro levava essas colunas (a lasca azul à esquerda de todo pinheiro, no bosque e na cidade). Recorte corrigido, na mesma posição. Um auditor de recortes (`build/crop_audit.py`) passou por todas as folhas e achou mais cortes reais, todos corrigidos: peitoril das janelas das casas, lâminas dos machados da Ferraria, ponta do shuriken do Cavaleiro de Cristal, base do triângulo do selo e peças da arena do Oculus (ampulheta com metade de uma haste, base do cristal, altar com um fio do piso de baixo, ponta do estandarte, brilho do olho rúnico, topo do anel e pedras com pontas de estilhaços vizinhos). Hitboxes medidas iguais antes e depois. Árvore derrubada vira o toco do Pixel Farm no tamanho certo (antes era um quadradinho marrom). |
| Luzes de postes apagados | O poste que saía do meio da estrada deixava a luz; a luz sai junto. |

## O que mudou na 8.4

| Pedido | O que foi feito |
|---|---|
| Grade livre estilo Stardew Valley, só na fazenda, com espaço maior | A lavoura fixa 9×6 e o pátio de máquinas saíram do Jardim. Um portão na cerca da direita leva à **Fazenda**: área própria de 40×28 ladrilhos (mais de 800 livres, contra 54). Cada ladrilho é livre: limpar mato, pedra, tronco e toco (foice, picareta, machado; ferramentas melhores batem mais forte), arar, plantar, regar, adubar e colher; colocar máquinas, aspersores, espantalho, para-raios, coletor, árvores frutíferas, cercas (as peças se emendam) e caminhos de pedra em qualquer ladrilho. O ladrilho à frente do Nick mostra a prévia: verde cabe, vermelho não. AÇÃO em algo colocado usa ou recolhe. |
| Saves antigos | A lavoura (com as plantas, adubos e aspersores) e as máquinas do pátio aparecem na fazenda no mesmo arranjo. |
| Extras | Poço que enche o regador, caixa de envio na entrada, lagoa com peixes, mato que volta a crescer devagar, tutorial em cutscene na primeira visita. Cercas e caminhos: 5 madeira ou 5 pedra (oficina ou direto no item ativo). A melhoria da casa que dava lugares no pátio agora é uma cisterna: o regador amanhece cheio. |

## O que mudou na 8.3

| Pedido | O que foi feito |
|---|---|
| Contar a história com imagens, não com o painel de texto do começo | Abertura em cutscene: monitor cardíaco no escuro, o N.E.X.U.S. montando o Nick pixel a pixel e a câmera mostrando jardim, casa, portal e portão da Cidade. As cenas da história (que eram painéis) viram cutscenes com caixa de fala; as da Ponte ganharam imagens (gráfico da Lune, rachadura, arco acendendo, sala branca). Diário → Memórias revê tudo. A opção de cinemáticas desligadas volta ao jeito antigo. |
| Estações com mudanças visuais e coisas únicas | Cartão animado no começo de cada estação, com a festa e o que plantar. Pétalas na primavera, borboletas no verão e folhas no outono (só com tempo bom). Na praça: jardineiras de flores (primavera), girassóis (verão), feno e abóboras (outono), bonecos de neve e luzinhas piscando nos beirais à noite (inverno). |
| Eventos nas estações | No dia de festa, a câmera mostra a barraca com confete na primeira chegada. Três eventos diários novos: Torneio no Café, Boliche na praça (outono) e Rinque na praça (inverno). |
| Eventos de minigames | Jogo da Velha (mesa do Café todo dia; torneio de 3 adversários na Festa das Flores), Boliche de Abóboras (Feira da Colheita) e Hóquei no Gelo (Festival do Gelo), com arte do pacote de Aleksandr Makarov. Prêmio uma vez por festa/evento; dá para jogar de novo por diversão. |

## O que mudou na 8.2

| Pedido | O que foi feito |
|---|---|
| Pesca horrível | Minigame clássico com o Cozy Fishing UI (dobo_ui): cano d'água com o peixe visível, faixa de captura que você empurra segurando, barra de progresso, carretilha e cartão do peixe pescado. |
| Fazenda com Pixel Farm ou Cozy | Lavouras e solo do Pixel Farm; batata, couve, Repolho-cristal, Alho-negro e beterraba do Cozy Farming Crops reduzidas a 16 px. |
| Interiores em todas as casas | Casa do Augusto, Casa da Celeste, Casa do Brutus e Cabana da Iara com porta, móveis e objetos que contam algo do dono. |
| Chefes mais fáceis | Demônio-Lodo (força 3, estranheza 1, abre desde o começo) e Guardião de Gelo (força 4, estranheza 2, abre depois do Rhino), arte de chierit (CC-BY 4.0). Primeiro bloco de 4: Demônio-Lodo e Rhino (fracos), Guardião de Gelo (médio), Drácula (difícil). |
| Segundo bloco de chefes | Golem Meca-Pedra (Kronovi-, força 5 · estranheza 4 = 11) e Cavaleiro de Cristal (Brother Daniel, 6 · 4 = 12) como os fracos, Vesperon (13) médio e Oculus (16) difícil. Cadeia: Rhino → Guardião → Drácula → Golem → Cavaleiro → Vesperon → Oculus → Mater → Anomalia → Espelho; quem já venceu o chefe de um mundo continua com ele aberto. |
| Teo → Brutus | Ferreiro renomeado, com falas brutas e curtas. |
| Números no Vesperon | `html/build/vesp_clean.py` apaga os números de pose da folha; o build troca a imagem. |
| Aranha | Ganhou nota força 6 · estranheza 7 (pontuação 16,5, entre o Oculus e a Anomalia). Sem ela, o portão e a lista de mundos quebravam. |

## O que mudou na 8.1 (coletânea de erros + pedidos do criador)

| Pedido | O que foi feito |
|---|---|
| Terreno e casas mais bonitas, com assets | Chão das regiões e do Jardim com texturas do Pixel Farm e calçamento do Brakkosaur; a grama avança sobre a terra em dentes irregulares (inverno mantém a neve). Casas com telhas, enxaimel, tábuas, toras, portas e janelas do Brakkosaur; Ferraria com a casa da ferradura do Cozy Town; fonte octogonal do Deco (arte do criador) na praça. Árvores sazonais do Brakkosaur. Mata fechada além da borda dos mapas. |
| Móveis e interiores feios (computador, mesa sem cadeiras, fogão e "mesa de 3 barras" do ferreiro, laboratório apertado) | Móveis do Brakkosaur em todas as casas (camas, mesas com cadeiras, fogão, geladeira, estantes, balcões, tapetes, quadros). Forja animada do Reclaim e bigorna do Cozy Town na Ferraria, com mesa e cadeiras. Laboratório maior com consoles, tanques, maca e anotações. Computador do Nick numa escrivaninha. Boca da mina com escoras e lanterna. Churrasqueira de tijolos. |
| Nick baixo e desconexo dos moradores | Corpo do jogador A do Brakkosaur com o figurino do Nick (sobretudo escuro, faixa ciano, cabelo escuro): mesma altura e estilo dos moradores. Mira, clarão, contorno e piscar de dano iguais. |
| Luta 3D do Tesseract sem conteúdo novo | Quatro golpes de primeira pessoa: Olhar do Hipercubo (vire a câmera), Pilares do Teto, O Espaço se Dobra (colunas que bloqueiam os tiros) e Atrás de Você (som posicional). |
| Chefe aranha | MATER OCULORUM no novo mundo "Ninho de Mil Olhos" (abre depois do Oculus). Ela não fala: é tímida, se esconde atrás dos pilares e foge quando é encarada; encarar fecha os olhos dela um a um (Cegueira Ritual). Avisos feitos de teia e olhos, três fases, pilares que caem com a mordida e derrubam o teto. Barra de vida do próprio pacote. |
| Oculus (parte 1) | Aparência antiga normalizada, golpes antigos e novos misturados, sem falas nem quebra-cabeça, anéis passáveis, arena maior sem sirenes e canos. |
| Mira, aparar, modos, modo dev, mods | Mira manual padrão com troca no pause; mira automática quebra paredes rachadas; aparar removido; modos removidos; modo dev só com 5 toques no Nick; abas de mods, bibliotecas e editor removidas. |
| Hub | Saída das casas na frente da porta; cama e planta da casa do Nick; dormir pelas laterais; câmera da fazenda com folga na borda; colisão invisível da barraca do festival; postes fora da estrada e virados para os dois lados; polvo na água; pilar do píer com colisão; escada do esgoto no pé dela; lixo no lugar de escavar concreto; pesca clara por fases; relógio mostra o tempo de jogo; Brasa num canto escondido do Deserto; diário some no Jardim. |
| Moradores | Falas sem citar dimensões, chefes ou portal; moradores chegam andando pela saída ou porta; corpo (o Nick não atravessa ninguém); figurantes com nome e história (Dona Cida e Fenna); ordem de desenho pelo pé (ninguém por cima dos postes); Rato-Rei com o desenho original. |

## Como montar de novo

Os pacotes de arte não ficam no repositório, porque as licenças proíbem distribuir os arquivos soltos. Para montar,
extraia cada zip numa pasta `<nome-do-zip>__<qualquer-sufixo>`, todas dentro de uma pasta só, e rode:

```bash
python3 -I html/build/ilu_norm.py html/source/doom-valley_v7.3.html out/atlas/ilu_norm.json
python3 -I html/build/assets_v8.py <pacotes> out/oculus out/atlas
python3 -I html/build/assets_v81.py <pacotes> out/atlas      # atlas v8w: terreno, casas, móveis, Nick
python3 -I html/build/assets_spider.py <pacotes> out/atlas   # atlas v8sp: Mater Oculorum
python3 -I html/build/assets_fish.py <pacotes> out/atlas     # atlas v8fi: pesca
python3 -I html/build/assets_bosses.py <pacotes> out/atlas   # atlas v8b2: Demônio-Lodo e Guardião de Gelo
python3 -I html/build/assets_minigames.py <pacotes> out/atlas   # atlas v8mg: Jogo da Velha, Boliche, Hóquei
python3 -I html/build/assets_snowhex.py <pacotes> out/atlas    # atlas v8sh: móveis e abóboras do Pixel Plains (SnowHex)
mkdir -p out/atlas/fix && python3 -I html/build/vesp_clean.py html/source/doom-valley_v7.3.html out/atlas/fix/vesp.webp
python3 -I html/build/ui_assets.py <pacotes> <fontes_fontsource> out/ui     # @fontsource/pixelify-sans e @fontsource/jacquard-24 (npm)
python3 -I html/build/build.py html/source/doom-valley_v7.3.html out/atlas html/doom-valley.html out/ui
# opcional: lista recortes que cortam sprite ou pegam lasca do vizinho (grava os atlas na pasta temporária, não em out/atlas)
python3 -I html/build/crop_audit.py html/build/assets_v81.py <pacotes> /tmp/atlas_teste
```

O código novo fica em `html/build/v8/` (`core.js`, `oculus.js`, `fixes.js`, `fixes2.js`, `fixes3.js`, `ui.js`, `ui.css`,
`hub.js`, `fp.js`, `fp2.js`, `spider.js`, `world.js`, `fish.js`, `farm.js`, `interiors.js`, `bosses2.js`, `seasons.js`, `minigames.js`, `farm8.js`, `snowhex.js`, `bars8.js`, `drac8.js`, `hitbox8.js`).

## Licenças dos assets usados

| Pacote | Uso no jogo | Licença |
|---|---|---|
| Folhas do OCULUS ILLUMINATUS (criador do jogo) | Oculus, tileset do Templo | material do criador |
| Pasta Deco (Objects/decoration) | fonte octogonal da praça, barris | autoria sendo confirmada pelo criador; uso liberado por ele |
| Spider Boss + Scenario + Hero, João Gabardo (joaozitocreations) | Mater Oculorum, barra de vida dela, projétil | autorizado ao criador por e-mail, **crédito obrigatório** (está em Opções → Sobre) |
| Super Pixel Effects Gigapack (Free), Will Tice / unTied Games | impactos, explosões, raios, brilhos, símbolos | comercial ok, **crédito obrigatório** |
| Free Basic Pixel Art Asset Pack, Brakkosaur | moradores, retratos, árvores, corpo do Nick, móveis, casas, calçamento, teclas | comercial ok, sem revenda |
| Pixel Farm Tileset, reodesuxz | chão (grama, flores, terra, areia), adereços | comercial ok; proíbe treino de IA |
| Cozy Town (versão gratuita) | casa e bigorna da Ferraria | liberado pelo criador do jogo |
| Reclaim! asset pack, belillart e angeldustjdr | consoles, tanques, maca, forja | comercial ok, **crédito obrigatório** |
| Pixel Gnome Animated NPC Pack (amostra) | Ossian e a gnoma da praça | comercial ok; proíbe treino de IA e NFT |
| Wild Life, Free Animated Animal Sprite Pack | esquilo, tartaruga, pássaro | comercial ok; proíbe IA e NFT |
| Fantasy UI Borders, Kenney | molduras | CC0 |
| Boss: Demon Slime FREE e Frost Guardian FREE, chierit | Demônio-Lodo e Guardião de Gelo | CC-BY 4.0, **crédito obrigatório** |
| Boss: Mecha-Stone Golem [FREE], Kronovi- | Golem Meca-Pedra | comercial ok, crédito apreciado, sem revenda |
| Crystal Knight, Brother Daniel | Cavaleiro de Cristal | uso liberado com **crédito** |
| Cozy Fishing UI (demo), dobo_ui | pesca | comercial ok; proíbe revenda, NFT e treino de IA |
| Cozy Farming Crops (gratuito) | batata, couve, repolho, alho, beterraba | comercial ok |
| minigames (AllGames), Aleksandr Makarov | Jogo da Velha, Boliche de Abóboras, Hóquei no Gelo | comercial ok, pode modificar; sem redistribuir os arquivos; **crédito obrigatório** |
| Pixel Plains Furniture Pack (grátis), Jose Javier (SnowHex) e NandooPX | cozinha, loja, escritório, vasos | comercial ok, pode editar; sem revenda nem redistribuir; crédito apreciado |
| Pixel Plains Crops Pack (abóboras, grátis), Jose Javier (SnowHex) | abóbora da lavoura, adereços de outono | comercial ok, pode modificar; sem revenda; crédito apreciado; proíbe NFT/cripto |
| Frostmere Depths, domecore (arte gerada com PixelLab, segundo o README do pacote) | GLACIA, OSSARION, bichinhos de gelo, portal de gelo, paredes, pilares, braseiros, pingentes, estátuas, lápides, ossos, piso escorregadio | comercial ok, pode modificar (README interno do pacote) |
| Pixel Art Top Down - Basic, Cainos | lajes, pilares, estátuas, círculo de pedra, paredes com musgo, arcos, pedras, entulho, Árvore da Memória | comercial ok, crédito apreciado |
| 16x16 Top Down Puzzle System, Loris C. | porta com cadeado do portão do chefe | comercial ok, pode modificar; sem revenda, NFT ou treino de IA |
| Pixelify Sans, Jacquard 24 | fontes | SIL OFL 1.1 |

Não usados: **Modern Interiors Free (LimeZu)** e **Harvest Summer Free (SnowHex)**, porque a licença da versão grátis proíbe uso comercial. Ainda não
entraram (licença ok, falta de tempo ou de lugar certo): Modern Convenience Store (arte em alta resolução, não pixel art), Kenney Board
Game Info, World of Solaria (vaca), Pixel Lands (o Nick usa o Brakkosaur para combinar com os moradores), o jardim
isométrico (outra projeção), `magic/purple` (o portal roxo saiu na 8.7: agora é o portal de gelo do Frostmere), `Objects/traps` e os VFX soltos. Do SnowHex, ficaram de fora por não serem melhores que o
atual: terreno, árvores e solo do Pixel Plains, piso dos interiores, Fire Zone (licença comercial sem edição), animação de golpe
e ícones de ferramenta (CC0, mas sem enxada, regador e vara).
