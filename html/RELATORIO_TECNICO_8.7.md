# DOOM VALLEY 8.7 — Relatório técnico

Documento de análise do jogo inteiro depois da rodada 8.7: o que foi testado e como, o que está bom, o que vale mudar,
o que vale adicionar e o que ficou pendente. Escrito para orientar as próximas rodadas.

## 1. Resumo executivo

- **Estado geral:** o jogo carrega e roda sem erros de script em todas as regiões e mundos testados (simulação abaixo),
  a 60 quadros por segundo no navegador headless (Chromium, 960×640). O HTML final tem cerca de 16 MB num arquivo só.
- **O que a 8.7 mudou de mais importante:** o Ossuário de Gelo (KAR e KOR → GLACIA → OSSARION numa luta só), a
  fazenda mais próxima do Stardew (grade de construção com prévia, lavoura livre, estufa comprada, sem rega automática,
  tudo à venda), o modo dev com itens, hitboxes de tudo e inspetor, o deserto refeito, o ninho da aranha com
  estruturas novas, a barra do Oculus legível, armas e armaduras encaixadas no Nick e casas mais detalhadas.
- **Maiores riscos atuais:** (1) dificuldade dos chefes depende muito do dano do jogador (a fórmula de vida usa o DPS
  na hora em que o chefe nasce); (2) o arquivo é grande para celular fraco; (3) a arquitetura em camadas (cada versão
  embrulha as funções da anterior) já tem muitas camadas e começa a esconder bugs (dois exemplos achados nesta rodada:
  dois sistemas virando os postes em sentidos opostos e a arena da aranha que nunca desenhava os próprios pilares).

## 2. Método (o que foi feito e o que não foi)

**Feito:**
- Simulação automatizada em Chromium headless (Playwright): jogo novo, visita a todas as regiões (Novo Jardim/cidade,
  Praia, Bosque, Deserto, Esgoto, Cemitério Velho, casa do Nick, Prefeitura, Café, Ferraria, Laboratório,
  Carpintaria, Fazenda), início de todos os 12 mundos (ermo, catedral, templo, geleira, ninho, cinderfall, neon,
  abismo, anomalia, espelho, tesseract, fenda), entrada nas arenas de chefe e queda forçada do chefe para conferir o
  fluxo de vitória. Em cada etapa: erros de script, tempo de quadro e cena final.
- Testes dirigidos com capturas de tela: as 3 fases do Ossuário (pisão, dash, giro, chuva, queda do pilar,
  ressonância, lascas, joelhos, morte, recompensa), filhotes da aranha, barra do Oculus, grade de construção
  (posicionar, validar, confirmar, cobrar, voltar), modo dev (itens, hitboxes, inspetor), corte de palmeira, pesca no
  oásis, rotas Fazenda↔Deserto e Cidade→Cemitério, lojas, interiores, postes.
- Leitura do código das camadas tocadas nesta rodada e das funções do motor que elas usam.

**Não feito (limites honestos):** não houve uma partida humana do 0 a 100% com controle real. A "simulação do jogo
completo" é automática: ela passa por todo o conteúdo e força situações, mas não substitui sentir o controle, o ritmo
e a dificuldade com as mãos. Os números de dificuldade abaixo vêm das fórmulas do jogo, não de partidas reais.

### 2.1 Resultado da simulação

| Área | Resultado |
|---|---|
| 13 regiões e interiores | todas abriram; 0 erros; 60 fps |
| 12 mundos | todos iniciaram; 0 erros; 60 fps no mundo e na arena |
| Chefes conferidos ponta a ponta | Ossuário de Gelo (as 3 fases e a recompensa), Oculus (barra e fases), Drácula e Mater (entrada e ataques); os demais com entrada na arena |
| Erros de script no total | **0** |

Observação: os mundos abismo, anomalia, espelho e tesseract começam direto na arena e a fenda é em primeira pessoa;
nesses a simulação conferiu a entrada sem erros, sem forçar a vitória.

## 3. Análise por área

Formato: **OK** (manter), **Mudar** (problema ou melhoria clara), **Adicionar** (ideia nova).

### 3.1 Gráficos e direção de arte
- **OK:** a mistura Brakkosaur (moradores, Nick, casas) + Pixel Farm + Cainos + Frostmere funciona quando a paleta é
  puxada para o tom do lugar (foi o que se fez com as lajes do ossuário e do ninho e com as pedras dos mundos).
- **Mudar:** as lajes grandes (96 px) do Cainos repetidas em grade deixam emendas escuras muito visíveis no Ossuário e no
  ninho; misturar as variações menores (32 px e faixas) e quebrar a grade com desgaste resolveria. O chão do mundo aberto
  continua sendo blocos de 8 px de ruído por baixo das lajes e pedras novas.
- **Mudar:** parte dos HUDs usa fonte de 9 px; em celular fica no limite da leitura.
- **Adicionar:** iluminação noturna consistente nas regiões (as lanternas das portas já acendem; falta luz nos postes
  com raio no chão e janelas com brilho mais quente).

### 3.2 Animações e efeitos visuais
- **OK:** os chefes novos têm telegrafia no mundo e não só círculo vermelho (o pé que sobe e o chão que racha no KAR, o
  gelo que brilha na linha do dash do KOR, a barra do vestido que congela na GLACIA, a sombra do machado do OSSARION).
- **OK:** o OSSARION se remontando com a animação de morte tocada ao contrário ficou forte.
- **Mudar:** a poeira genérica laranja (efeito de terra) ainda aparece em outros chefes de lugares frios; vale trocar
  por poeira na cor do lugar, como foi feito no gelo.
- **Adicionar:** pequenas partículas de ambiente por mundo (cinzas na Cinderfall, faíscas no Neon, esporos no Ninho).

### 3.3 Cenários e arenas
- **OK:** Ossuário (nichos de crânios, altar, selo, lustre, pilares com ossos), ninho (círculo de pedra com ovos e
  casulos, pilares com teia), deserto (paredão de arenito, boca da mina, oásis).
- **Mudar:** arenas antigas ainda simples: a sala do Demônio-Lodo, a do Golem e a do Cavaleiro de Cristal usam piso
  chapado; o mundo aberto de cada dimensão tem a mesma estrutura (rochas, ruínas, veios) só com outra cor.
- **Adicionar:** um "marco" visual por mundo (uma estrutura grande e única no centro do mapa) ajuda orientação e memória.

### 3.4 Assets e licenças
- **OK:** todo asset novo desta rodada tem licença comercial conferida e crédito em Opções → Sobre e no README:
  Frostmere Depths (domecore; o README externo diz que a arte foi gerada com PixelLab), Cainos, Loris C., Frost
  Guardian (chierit, CC-BY 4.0), Gigapack (Will Tice).
- **Atenção:** a arte do Frostmere é gerada por IA segundo o próprio pacote. A licença permite uso comercial, mas algumas
  lojas (e parte do público) pedem declaração de conteúdo gerado por IA. Vale decidir isso antes de publicar.
- **Não usados por licença:** Modern Interiors Free, Harvest Summer Free (não comerciais), Neo Zero e o Pixel Cyberpunk
  pago. O pacote Viking (sem licença no arquivo) não foi usado.

### 3.5 Lógica e código
- **OK:** cada módulo 8.7 documenta no cabeçalho o que faz e por quê; os ganchos do motor são reaproveitados.
- **Mudar (dívida técnica):** a estratégia de "embrulhar a função anterior" já passa de 30 camadas em `NF.post`,
  `renderAfterWorld` e `NF.kill`. Isso gerou conflitos reais nesta rodada (postes virados duas vezes; pilares da
  aranha sem desenho; o preenchimento da barra do Oculus escondido atrás da moldura). Recomendo um registro único de
  ganchos com nome e ordem (lista de funções), em vez de cadeia de embrulhos.
- **Mudar:** nomes que enganam: `mSolid` marca o mapa como sólido (não consulta). Um `mIsSolid` evitaria o erro.
- **Mudar:** `hubGo(id)` sem coordenadas coloca o Nick em `NaN`; validar e cair no ponto de entrada da região.
- **Adicionar:** um teste automático no build (o mesmo roteiro da simulação) para pegar erro de script antes de enviar.

### 3.6 Mecânicas e jogabilidade
- **OK:** rolamento, aparar, estamina e a leitura dos golpes formam uma base sólida.
- **Mudar:** o auto-mirar escolhe o inimigo mais perto; em lutas com chefe + lacaios (Ossuário, Mater) ele troca de alvo
  sozinho. Um "travar no chefe" opcional melhora muito.
- **Adicionar:** retorno sonoro diferente para golpe bloqueado por armadura/escudo (hoje é o mesmo "tink" para tudo).

### 3.7 Fazenda (pedido: "bem parecido com o Stardew")
- **OK:** lavoura em qualquer lugar da fazenda, estufa comprada (todas as estações), sem rega automática, máquinas,
  cercas e caminhos à venda, construções escolhendo o lugar na grade e "mover construções" grátis, baú e mala dentro de
  casa, animais morando nas construções.
- **Mudar:** no Stardew a construção leva o jogador de volta à loja e a obra aparece com andaimes no dia seguinte (aqui
  ela aparece com andaime na hora, o que é aceitável). O regador ainda não tem a área de carga (3×1, 5×1...) do Stardew.
- **Adicionar:** aspersor posicionável com prévia da área (como a grade de construção), espantalho com raio visível,
  calendário de aniversários dos moradores e coleta de forragem por estação nas bordas da fazenda.

### 3.8 Economia
- Semente → venda (preço base): batata 25 → 80 (1 a 3), morango 60 → 110 (rebrota em 4 dias), couve 35 → 110, trigo
  10 → 30, café 120 → 20 (3 a 4 por colheita, rebrota em 2 dias). Construções: casa 10.000, galinheiro 4.000,
  estábulo 6.000, silo 1.000, moinho 2.500, estufa 15.000 + 250 de madeira, 120 de pedra e 6 cristais.
- **OK:** a curva lembra o Stardew (primeiras semanas apertadas, estufa como meta de médio prazo).
- **Mudar:** o morango rende demais com rebrota em 4 dias para o preço de 60; e o café rende pouco. Sugestão: morango
  rebrota em 5 dias e café vende 30.
- **Mudar:** com o modo dev ligado é possível pegar qualquer item; ele já é escondido (5 toques no Nick), mas vale marcar
  o save como "dev" para não misturar recordes.

### 3.9 Dificuldade e balanceamento
- **Fórmula da vida do chefe:** `máximo(vida da ficha, tempo-alvo × DPS × 0,6) × dificuldade`. Com o Nick inicial (25 de
  dano, 1 tiro a cada 0,9 s, cerca de 28 de dano por segundo) quase todos os chefes usam a vida da ficha.
- **Ossuário de Gelo:** KAR 1.100+, KOR 800+, GLACIA 2.600, OSSARION 900+ (sobem com o DPS do jogador). Com dano de
  meio de jogo (cerca de 150 por segundo) a luta dura de 1,5 a 2,5 minutos; com o Nick inicial passa de 5 minutos e o
  OSSARION precisa de 4 ou 5 ciclos de armadura. Recomendo exigir 2 chefes vencidos antes da geleira (ou travar a
  vida mínima do OSSARION em 6 vezes o DPS).
- **Mater Oculorum:** 5.200 de vida (a maior entre os chefes do meio); com os filhotes funcionando agora (antes não
  nasciam) ela se cura devagar enquanto eles vivem. Vale observar se ficou longa demais.
- **Aranha robô (inimigo pequeno):** 24 de vida, bote de 10 com alcance das patas e aviso de 0,6 s, encostar 7, pausa
  de 0,8 s depois de errar o bote. Antes: só machucava encostando no centro (a animação de ataque não acertava) e tinha
  32 de vida, 16 no bote e 14 encostando. Com 100 de vida o Nick aguenta 10 botes; continua sendo um inimigo de
  respeito em grupo, mas não é mais o pior da sala.

### 3.10 Inimigos (comportamento)
- **OK:** a aranha robô agora tem a leitura certa: agacha, avisa, salta e o golpe acerta pelo alcance desenhado; quem
  esquiva ganha uma janela de 0,8 s para bater.
- **Conferir:** nesta rodada não foi verificado se todos os inimigos comuns colidem com os obstáculos das arenas (os
  gigantes do Ossuário colidem). Vale um teste dirigido.
- **Adicionar:** variação de comportamento por mundo (no gelo, inimigos que escorregam no piso do KOR; na brasa,
  inimigos que deixam fogo).

### 3.11 Chefes (resumo)
- Rhino, Drácula, Vesperon: barras próprias desde a 8.6; Drácula em pixel art. OK.
- Oculus: barra legível agora; a luta continua sendo a mais longa e a mais rica.
- Mater: ninho novo e filhotes funcionando.
- Ossuário: os 3 chefes da ficha numa luta, com escolhas reais (ordem dos gigantes, pilar × lasca).
- **Ficou para depois:** evoluções permanentes da ficha do Ossuário (Guarda de Ossos, Lasca Fria, Coro dos Guardiões,
  Passo do Dueto, Marca de KAR, Salto de KOR), trilha adaptativa e as variações fácil/difícil/pesadelo próprias do trio.

### 3.12 Armas, armaduras e relíquias
- **OK:** 12 armas, 4 armaduras e 16 relíquias; agora a armadura muda o casaco do Nick e a arma muda a arma da mão.
- **Mudar:** só 4 armaduras é pouco para a quantidade de mundos; cada chefe poderia soltar uma.
- **Adicionar:** prévia do Nick com o equipamento no Arsenal (hoje o painel só mostra ícones).

### 3.13 Pets
- **OK:** mascotes com papéis (luta, coleta) e alimentação no computador.
- **Não testado a fundo nesta rodada.** Sugestão de design: no Stardew o animal de estimação dá vida à casa; mostrar
  os mascotes na fazenda fazendo algo (dormindo, seguindo o Nick) seria um ganho barato.

### 3.14 História e narrativa
- **OK:** cada chefe tem uma ideia clara (o Ossuário como "arquivo" que não quer ser apagado conversa com a premissa do
  Nick apagado pelo N.E.X.U.S.). O "Inventário 07" fecha a luta com uma pista.
- **Mudar:** a história principal aparece mais em textos soltos (cadernos, cartas) do que em momentos jogáveis.
- **Adicionar:** uma linha de missão principal visível no Diário, com o próximo passo da história.

### 3.15 Funções, funcionalidades e utilidades
- **OK:** modo dev (itens, hitboxes, inspetor, viagem), mala de save, construção com grade, Arsenal.
- **Adicionar:** no modo dev, "pular para o dia/estação X" e "derrotar chefe" para testar progressão.

### 3.16 Compatibilidade
- **OK:** Chromium; o jogo usa canvas 2D puro.
- **Atenção:** o arquivo de 16 MB demora em 3G e pesa na memória de celulares de entrada. Separar os atlas em arquivos
  (carregados sob demanda) reduziria a abertura pela metade, mas perderia o "arquivo único".
- **Atenção:** `ctx.filter` (usado em alguns brilhos) não existe no Safari antigo; nesses casos o brilho só não aparece.

### 3.17 Acessibilidade
- **OK:** opções de partículas, tremor e piscadas; contornos de perigo no modo daltônico; todo golpe com aviso.
- **Mudar:** fontes de 9 px nos HUDs; botões de toque pequenos em alguns painéis; a legenda das falas não tem opção de
  tamanho.
- **Adicionar:** reprogramação de teclas e um modo de alto contraste para a interface.

### 3.18 Cenários (regiões)
- **OK:** cidade com casas mais detalhadas, praia, bosque, deserto novo, esgoto, cemitério novo ao sul da cidade.
- **Mudar:** o Cemitério Velho ainda é um mapa de passagem (lápides, mausoléu, lago); falta um motivo para voltar
  (evento noturno, pesca especial, segredo).

### 3.19 Referências
- Stardew Valley (fazenda, construção com grade, lojas), Hades (telegrafia e ritmo de chefe), Enter the Gungeon
  (salas e projéteis), Hollow Knight (chefes em fases com leitura visual). As fichas dos chefes do criador seguem bem
  essa escola: o problema raramente é a ideia, quase sempre é a leitura na tela pequena.

## 4. Lista priorizada (próximas rodadas)

**P0 (afeta todo jogador):**
1. Registro único de ganchos (substituir a cadeia de embrulhos) — evita a classe de bugs vista nesta rodada.
2. Teste automático de regiões, mundos e chefes no build.
3. Requisito de progressão antes da geleira ou piso de vida do OSSARION em função do DPS.
4. Fontes mínimas de 11 px nos HUDs.

**P1 (qualidade):**
5. Variar as lajes das arenas (tirar a grade aparente).
6. Arenas antigas simples (Lodo, Golem, Cristal) com cenário próprio.
7. Conferir a colisão dos inimigos com os obstáculos das arenas.
8. Travar alvo no chefe (opção).
9. Ajuste de economia (morango e café).

**P2 (conteúdo):**
10. Evoluções permanentes do Ossuário e de outros chefes.
11. Mascotes visíveis na fazenda; aniversários e forragem por estação.
12. Prévia do Nick equipado no Arsenal; mais armaduras.

## 5. O que não foi feito nesta rodada

- **"Lista de habilidades que aparece na tela":** não foi possível identificar qual lista é (o print não ficou salvo
  e o jogo já não mostra a lista de poderes "PRONTO" desde a 8.0). Preciso de um print novo para remover a certa.
- **Partida humana do 0 a 100%:** a simulação foi automática (ver seção 2).
- **Evoluções permanentes, trilha adaptativa e dificuldades próprias do Ossuário** (fichas boss1/boss3).
- **Arenas antigas** do Demônio-Lodo, Golem e Cavaleiro de Cristal continuam com o cenário anterior.
- **Pesca:** os peixes do oásis usam o desenho genérico de peixe recolorido (o pacote "2D fish sprites" enviado não teve a
  licença confirmada e não foi usado).
