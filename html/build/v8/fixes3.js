/* ===== v8.1 · CORREÇÕES DA COLETÂNEA (parte 2): moradores, hub, pesca e câmera =====
   1) Falas: nenhum morador cita as dimensões, os chefes ou o portal ("para parecer que simplesmente não sabem de nada").
      As reações depois de cada chefe saíram; as falas que citavam dimensões foram reescritas na voz de cada um.
      O ferreiro agora se chama Brutus (escolha do criador): bruto, fala pouco e trabalha muito.
   2) Moradores que chegam de outra região entravam direto no ponto de trabalho (parecia teletransporte). Agora entram
      pela saída ou pela porta mais próxima e andam até lá.
   3) Moradores e figurantes têm corpo: o Nick não atravessa mais ninguém. Os figurantes da praça têm nome e história.
   4) Profundidade: objetos, moradores, figurantes e bichos são desenhados numa única ordem pelo pé (y). Antes os
      moradores eram desenhados depois de todos os objetos e apareciam por cima dos postes.
   5) Barraca do festival: fora do dia de festa ela some, mas a colisão ficava (o "quadrado invisível acima do banco").
      Objeto escondido não é mais sólido.
   6) Praia: os pilares do píer fincados na areia ganharam colisão.
   7) Escadas: a escada do esgoto só funcionava dois ladrilhos à frente dela. Agora funciona no pé da escada.
   8) Esgoto de concreto: os pontos de escavar viraram montes de lixo ("Revirar o lixo"). Na Cidade, só se escava em terra.
   9) Pesca: apertar antes da mordida fazia o peixe fugir na hora, e o texto mandava segurar desde o começo. Agora cada fase
      diz o que fazer (esperar, fisgar, puxar), apertar cedo não perde o peixe, a janela da mordida é maior e a faixa verde
      começa um pouco maior.
  10) Câmera do Jardim e das regiões abertas: perto da borda do mapa a câmera travava e o Nick ia parar embaixo dos botões
      AÇÃO e ITEM. Agora a câmera passa um pouco da borda para manter o Nick no miolo da tela, e o que fica além da borda
      é mata fechada (ou água, na praia), não tela preta.
  11) Relógio da casa do Nick mostra o tempo de jogo. Brasa mudou para um canto escondido do Deserto.
  12) Diário: no Jardim o botão some (o mural de missões já está lá); a tecla J continua abrindo. */
{
/* ---------- 1) falas ---------- */
const DRX=/dimens|fenda|portal|\bchef(e|es|ão|ões)\b|rhino|dr[áa]cula|vesperon|oculus|illumin|anomalia|espelho|tesseract|fragmento|outros? mundos?|masmorra/i;
const NREP={
 'Os rastros dos chefes não somem. Ficam no chão do mundo, como pegadas em cimento fresco.':'Medi a umidade do Jardim três vezes hoje. Deu três números diferentes. Adoro.',
 'Tempestade. Fique longe do portal. Ou perto, se quiser ver algo bonito e perigoso.':'Tempestade. Fique longe do para-raios. Ou perto, se quiser ver algo bonito e perigoso.',
 'Se você sumir numa dessas dimensões eu vou ficar muito brava. Volta sempre.':'Se você sumir de novo sem avisar eu vou ficar muito brava. Volta sempre, tá?',
 'Comeu antes de atravessar o portal? Saco vazio não para em pé, nem em outra dimensão.':'Comeu antes de sair por aí? Saco vazio não para em pé.',
 'Coisas boas viajam entre as dimensões. Coisas melhores ficam comigo.':'Coisas boas viajam muito. Coisas melhores ficam comigo.',
 'Esta lanterna veio de uma dimensão onde não existe noite. Imagine.':'Esta lanterna veio de muito longe, de um lugar onde a noite é curta. Imagine.',
 'Primavera: as dimensões ficam generosas. Os clientes também.':'Primavera: as estradas ficam generosas. Os clientes também.',
 'Flores de outro mundo? Tenho duas. Não cheiram, mas brilham.':'Flores de terras distantes? Tenho duas. Não cheiram, mas brilham.',
 'No verão o portal esquenta. A mercadoria chega derretida, às vezes.':'No verão a estrada esquenta. A mercadoria chega derretida, às vezes.',
 'Inverno. Até as dimensões esfriam.':'Inverno. Até as moedas esfriam no bolso.',
 'Cachecol de outra dimensão, quente sem tecido. Não está à venda. É meu.':'Cachecol de lã de cabra-das-neves, quente como um forno. Não está à venda. É meu.',
 'Você me lembra alguém que conheci do outro lado do portal.':'Você me lembra alguém que conheci numa feira, muito longe daqui.',
 'Tempestade dimensional é ótima para negócios. Coisas caem do céu.':'Tempestade é ótima para negócios. Todo mundo fica preso na barraca de alguém.',
 'Atravesso as mesmas dimensões que você. Pelo lado de fora.':'Ando pelas mesmas estradas que você. Pelo lado de fora delas.',
 'Você deixou pegadas na Anomalia. Eu sigo pegadas.':'Você deixa pegadas fundas para alguém tão leve. Eu sigo pegadas.',
 'No verão o portal respira mais alto.':'No verão a estrada respira mais alto.',
 'No outono as dimensões se aproximam. Ouço as bordas raspando.':'No outono os caminhos se aproximam. Ouço as bordas raspando.',
 'A tempestade abre fendas. Algumas querem ser abertas.':'A tempestade abre trilhas novas. Algumas querem ser seguidas.',
 'Este baú já atravessou mais portais do que você.':'Este baú já viajou mais do que você.',
 'Dia de festa, dia de vender lembrancinhas de outros mundos.':'Dia de festa, dia de vender lembrancinhas de muito longe.',
 '"Coisas boas viajam entre as dimensões. Coisas melhores ficam comigo."':'"Coisas boas viajam muito. Coisas melhores ficam comigo."'};
const nFix=s=>typeof s!=='string'?s:NREP[s]!==undefined?NREP[s]:DRX.test(s)?null:s;
function nlClean(){for(const id in NL){const T=NL[id];if(!T)continue;T.b={};
  const arr=a=>Array.isArray(a)?a.map(nFix).filter(x=>x):a;
  if(T.g){const g=arr(T.g);T.g=g.length?g:['Bom dia, Nick.']}
  if(T.s)T.s=T.s.map(a=>{const r=arr(a);return r.length?r:T.g.slice(0,1)});
  if(T.h)T.h=T.h.map(a=>{const r=arr(a);return r.length?r:T.g.slice(0,1)});
  for(const k of['w','t','x'])if(T[k])for(const q in T[k]){const r=nFix(T[k][q]);if(r)T[k][q]=r;else delete T[k][q]}
  if(T.t){if(!T.t.m)T.t.m=T.g[0];if(!T.t.n)T.t.n=T.g[0]}}
 if(SHOPS.mercado&&NREP[SHOPS.mercado.fala])SHOPS.mercado.fala=NREP[SHOPS.mercado.fala];
 const tg=NL.teo;if(tg){   // v8.2: Brutus, bruto e agressivo, fala pouco e trabalha muito (pedido do criador)
  tg.g=['Fala rápido. Tô trabalhando.','Hm.','Ferro não espera. Você também não devia.','Encosta na bigorna e eu te encosto na parede.','Picareta cega? Traz. Não chora.',
   'Cobre, ferro, ouro, titânio. Nessa ordem. Sem atalho.','Perdi o olho numa faísca. Continuei martelando.','Barulho de forja é o único som que presta.','Não sou de conversa. Sou de martelo.','Sobrou ferro. Leva. Antes que eu mude de ideia.'];
  tg.s=[['Primavera. Fila de enxada. Odeio fila.','Chuva enferruja. Passa óleo, preguiçoso.'],['Calor. Duas fornalhas: a minha e o sol.','Trabalho de madrugada. Não me acorda.'],['Ar seco. Bom pra fundir. Sai da frente.','Machado afiado, lenha pro inverno. Simples.'],['Inverno. Todo mundo quer ficar perto da forja. Paga ou sai.','Neve na trilha do Bosque. Não força.']];
  tg.w={chuva:'Chuva. Janela fechada. Pronto.',tempestade:'Raio gosta de metal. Eu gosto de ficar vivo.',neve:'A Mina não sente neve. Eu também não.',neblina:'Neblina. Acendo tudo. Não reclama.',anomalia:'Céu estranho. Fica perto do fogo e cala a boca.'};
  tg.t={m:'Cedo. Bom. Quem acorda cedo quebra menos ferramenta.',n:'Ainda acordado? A forja não dorme. Eu também não.'};
  tg.h=[['Brutus. Ferreiro. Fim.','Quer algo? Fala logo.'],['Você cuida das ferramentas. Respeito. Pouco, mas respeito.','Meu irmão Bento ia fundo na Mina. Mais fundo do que devia.'],['Desceu fundo na Mina? Viu uma luz lá embaixo? ...Esquece.','Volta inteiro. Sempre. É uma ordem.']];
  tg.x=Object.assign(tg.x||{},{mina:'Nível dez da Mina. Ninguém volta igual. Cuidado.',titanio:'Titânio. Achei que só existia na minha cabeça.',heat:'O Rato-Rei me deve uma bigorna. Ladrão.'})}}
safe(nlClean);
{const _fl=NF.festLine;if(_fl)NF.festLine=(id,f)=>{if(id==='teo')return'Festa. Muita gente. Fico perto da comida. Não me chama pra dançar.';const l=_fl(id,f);return typeof l==='string'?nFix(l):l}}

/* ---------- 2) moradores chegando de outra região entram andando ---------- */
function v8entry(M,tx,ty){const L=M.exits&&M.exits.length?M.exits.map(e=>[e[0]+(e[2]>>1),e[1]+(e[3]>>1)]):M.doors.map(d=>[Math.round(d.x),Math.round(d.y)+1]);let best=null,bd=1e9;
 for(const p of L){const d=Math.hypot(p[0]-tx,p[1]-ty);if(d<bd){bd=d;best=p}}return best?walkNear(M,best[0],best[1]):null}
{const _ns=npcSync;npcSync=function(force){const had=new Set(Object.keys(NR));const r=_ns.apply(this,arguments);if(force||!isReg())return r;const C=curC();if(!C)return r;const M=C.M;
 for(const id in NR){if(had.has(id)||id==='brasa')continue;const R=NR[id],t=R.tt||[Math.floor(R.x/TL),Math.floor(R.y/TL)],e=v8entry(M,t[0],t[1]);if(!e||(e[0]===t[0]&&e[1]===t[1]))continue;
  R.x=tC(e[0]);R.y=tC(e[1]);nrGo(R,M,t[0],t[1])}return r}}

/* ---------- 3) corpo dos moradores e figurantes com nome ---------- */
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(!isReg()||!inPlay())return;const C=curC();if(!C)return;const M=C.M,pr=(player.radius||12)*.6+7;
 const push=(x,y)=>{const dx=player.x-x,dy=player.y-y,d=Math.hypot(dx,dy);if(d>.01&&d<pr){const k=(pr-d)/d,nx=player.x+dx*k,ny=player.y+dy*k;if(mWalk(M,nx,ny)){player.x=nx;player.y=ny}}};
 for(const id in NR){const R=NR[id];push(R.x,R.y-3)}const X=NF.v8ext&&NF.v8ext();if(X)for(const e of X)push(e.x,e.y-3)}}
const FIG={
 cida:{n:'Dona Cida',r:'Aposentada · deu aula na escola da cidade por quarenta anos',c:'#d8a0c8',L:[
  'Dei aula para metade desta cidade. A outra metade fugia da escola. Eu lembro de todos.',
  'Caminho três voltas na praça todo dia. O médico mandou duas. Eu sou teimosa.',
  'O Augusto foi meu aluno. Já naquela época preenchia formulário para pedir água.',
  'Os pássaros me conhecem. Trago farelo de pão no bolso desde sempre.',
  'A Celeste faz o melhor pão da região. Não conta para ela que eu disse, senão o preço sobe.',
  'Meu marido plantava girassóis atrás da prefeitura. Ainda nascem uns sozinhos, todo verão.',
  'Juventude é andar rápido. Velhice é saber onde vale a pena parar.']},
 fenna:{n:'Fenna',r:'Irmã do Ossian · colhe sementes trazidas pelo vento',c:'#9ad07a',L:[
  'Sou a Fenna. O Ossian é meu irmão. Ele vende, eu colho. Ele fica com a fama.',
  'Semente boa cabe na palma da mão e muda uma estação inteira.',
  'Gente grande pisa nas flores sem ver. Não é maldade. É altura.',
  'Se você achar um cogumelo azul no Bosque, não come. Me traz. Eu como.',
  'Ando pela praça atrás das sementes que o vento traz. A praça é mais rica do que parece.',
  'O Ossian diz que eu falo pouco. Eu digo que ele fala por nós dois.',
  'Toda primavera eu planto uma árvore em algum lugar sem contar para ninguém. Já são vinte e três.']}};
function figTalk(e){const F=FIG[e.id];if(!F)return;e.w=5;e.tx=e.x;e.ty=e.y;F.i=F.i==null?rd()*F.L.length|0:(F.i+1)%F.L.length;
 pOpen(F.n,`<p class=v6s>${esc(F.r)}</p><div class=v6card><p><i>"${esc(F.L[F.i])}"</i></p></div><button data-a=ok>TCHAU</button>`,{ok:pClose},{c:F.c});sfx('step')}
HUB.ints.push((L,C)=>{const X=NF.v8ext&&NF.v8ext();if(!X)return;for(const e of X){if(!FIG[e.id])continue;if(Math.hypot(player.x-e.x,player.y-e.y)<46)L.push({x:e.x,y:e.y,r:46,n:'Falar: '+FIG[e.id].n,fn:()=>figTalk(e),lh:60})}});

/* ---------- 4) passe único ordenado pelo pé ---------- */
const NPCDRAW=HUB.draw1.find(f=>/for\s*\(const id in NR\)/.test(String(f)));
objPass=function(front){if(!isReg())return;const C=curC(),c=ctx,v=vwR(),m=120;if(!C)return;c.save();try{c.imageSmoothingEnabled=false;c.shadowBlur=0;const D=[],add=(y,f)=>{if((y>=player.y)===front)D.push([y,f])};
 for(const o of C.M.obj){if(o.hide&&o.hide())continue;if(o.x<v.x0-m||o.x>v.x1+m||o.y<v.y0-m||o.y>v.y1+m*2)continue;add(o.y+(o.yo||0),()=>o.dr(c,o))}
 for(const id in NR){const R=NR[id];if(R.x<v.x0-m||R.x>v.x1+m||R.y<v.y0-m||R.y>v.y1+m*2)continue;add(R.y,()=>nSpr(c,id,R.x,R.y,R.t,R.dir,R.mv))}
 if(NF.v8actors)NF.v8actors(add);
 D.sort((a,b)=>a[0]-b[0]);for(const d of D)safe(d[1]);
 for(const f of HUB.draw1){if(f===NPCDRAW)continue;safe(f,c,C,front)}}finally{c.restore()}};

/* ---------- 5) objeto escondido não é sólido; 6) pilares do píer ---------- */
function soSync(){if(!isReg())return;const C=curC();if(!C)return;const M=C.M,H=M.obj.filter(o=>o.hide&&o.so);
 for(const o of H){const hid=!!safe(()=>o.hide());if(o.v8h===hid)continue;o.v8h=hid;const[x,y,w,h]=o.so;
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){if(i<0||j<0||i>=M.w||j>=M.h)continue;
   if(!hid){M.so[j*M.w+i]=1;continue}
   if(!M.obj.some(q=>q!==o&&q.so&&!(q.hide&&safe(()=>q.hide()))&&i>=q.so[0]&&i<q.so[0]+q.so[2]&&j>=q.so[1]&&j<q.so[1]+q.so[3]))M.so[j*M.w+i]=0}}}
{let t=0;const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if((t-=dt)<=0){t=1;safe(soSync)}}}
NF.on('hub:enter',e=>{safe(soSync);if(!e||e.id!=='praia')return;const C=curC();if(!C)return;const M=C.M;
 for(const o of M.obj){if(o.nm!=='pier'||o.v8p)continue;o.v8p=1;const i=Math.floor(o.x/TL),j=Math.floor((o.y-1)/TL);if(i<0||j<0||i>=M.w||j>=M.h)continue;const k=M.t[j*M.w+i];if(!HSOLID.has(k)&&k!==TK.WD)M.so[j*M.w+i]=1}});

/* ---------- 7) escadas: funcionam no pé da escada ---------- */
HUB.ints.push((L,C)=>{if(!C)return;const M=C.M;for(const o of M.obj){if(o.nm!=='ladder')continue;const bx=o.x,by=o.y+18;if(Math.hypot(player.x-bx,player.y-by)>56)continue;
 let d=null,bd=1e9;for(const q of M.doors){const dd=Math.hypot((q.x+.5)*TL-bx,(q.y+.5)*TL-by);if(dd<bd){bd=dd;d=q}}if(!d||bd>3.2*TL)continue;
 L.push({x:bx,y:by,r:56,n:d.n,fn:()=>d.fn?d.fn():hubGo(d.to,d.tx,d.ty),lh:30})}});

/* ---------- 8) esgoto: montes de lixo; Cidade: escavar só na terra ---------- */
const SOIL=new Set([TK.GR,TK.FG,TK.TG,TK.FL,TK.SA,TK.DU]);
const trashy=(reg,M,p)=>reg==='esgoto'||!SOIL.has(mGet(M,p[0],p[1]));
NF.on('hub:enter',e=>{if(!e||e.id==='esgoto')return;const C=curC();if(!C)return;const M=C.M;if(M.spots.dig)M.spots.dig=M.spots.dig.filter(p=>SOIL.has(mGet(M,p[0],p[1])));if(M.dg)M.dg=M.dg.filter(p=>SOIL.has(mGet(M,p[0],p[1])))});
HUB.ints.push((L,C)=>{if(!C||!ARN.cur)return;const reg=ARN.cur.id,M=C.M;for(const it of L){if(typeof it.n!=='string'||!it.n.startsWith('Escavar'))continue;const p=[Math.floor(it.x/TL),Math.floor(it.y/TL)];if(trashy(reg,M,p))it.n='Revirar o lixo'}});
function trashPile(c,x,y,k){const s=2,P=(i,j,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x)+i*s,Math.round(y)+j*s,w*s,h*s)};
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+3,15,5,0,0,PI2);c.fill();
 /* saco */P(-7,-9,9,8,'#1d2a22');P(-6,-10,7,1,'#26382c');P(-4,-12,3,2,'#26382c');P(-3,-13,1,1,'#3e5446');P(-6,-8,2,3,'#33483a');P(-7,-2,9,1,'#121a15');
 /* lata */P(2,-5,4,5,k&1?'#8a2a2a':'#2a5a8a');P(2,-5,4,1,'#c8c8d0');P(3,-3,2,1,'#e8e8f0');
 /* papel e casca */P(-9,-2,3,2,'#c8c0a8');P(5,-1,3,1,'#c8a040');P(-1,-1,2,1,'#6a4a2a')}
HUB.draw0.push((c,C)=>{const reg=ARN.cur&&ARN.cur.id,P=C.M.dg;if(!P||!P.length||C.M.dgDay!==hday())return;for(const p of P){if(!trashy(reg,C.M,p))continue;const[x,y]=tAt(p[0],p[1]);trashPile(c,x,y+4,p[0]+p[1])}});

/* ---------- 9) pesca clara ---------- */
const FGT={wait:['Esperando o peixe morder...','Não aperte ainda. Quando ele morder, a tela avisa.'],
 bite:['MORDEU! Fisgue agora!','Toque, clique, Espaço ou E.'],
 game:['Puxando!','Segure para subir a faixa verde, solte para descer. Mantenha o peixe dentro dela até a barra da direita encher.']};
{const _fp=fgPress;fgPress=function(v){if(v&&FG&&FG.ph==='wait'){const lv=document.getElementById('fgLv');if(lv)lv.textContent='Calma... espere morder.';return}return _fp.apply(this,arguments)}}
{const _fl=fgLoop;fgLoop=function(now){const g=FG;if(g){if(g.ph==='bite'&&!g.v8b){g.v8b=1;g.t=Math.max(g.t,1.6);if(navigator.vibrate)try{navigator.vibrate([60,40,60])}catch(e){}}
  if(g.ph==='game'&&!g.v8g){g.v8g=1;g.zh=Math.max(g.zh,.27)}
  if(g.v8ph!==g.ph&&fgEl){g.v8ph=g.ph;const T=FGT[g.ph]||FGT.wait,h=fgEl.querySelector('#fgT'),sm=fgEl.querySelector('small');if(h)h.textContent=T[0];if(sm)sm.textContent=T[1];const lv=fgEl.querySelector('#fgLv');if(lv&&g.ph==='wait')lv.textContent=''}}
 return _fl.apply(this,arguments)}}

/* ---------- 10) câmera com folga na borda + mata além do mapa ---------- */
{const _cu=camUpd;camUpd=function(dt,snap){const r=_cu.apply(this,arguments);const A=ARN.cur;if(!A||A.inf||V6.scn!=='garden')return r;const R=HRG[A.id];if(A.id!=='jardim'&&(!R||!R.out))return r;
 const z=CAM.z||1,vw=VW/z,vh=VH/z,mx=Math.min(vw*.22,190),my=Math.min(vh*.24,130);let nx=CAM.x,ny=CAM.y;const sx=player.x-nx,sy=player.y-ny;
 if(vw<width){if(sx<vw*.3)nx=player.x-vw*.3;else if(sx>vw*.7)nx=player.x-vw*.7;nx=cl(nx,-mx,width-vw+mx)}
 if(vh<height){if(sy<vh*.32)ny=player.y-vh*.32;else if(sy>vh*.66)ny=player.y-vh*.66;ny=cl(ny,-my,height-vh+my)}
 CAM.x=nx;CAM.y=ny;return r}}
const BTREE=[];
function v8border(c){const A=ARN.cur;if(!A||A.inf||V6.scn!=='garden')return;const isG=A.id==='jardim',R=HRG[A.id];if(!isG&&(!R||!R.out))return;
 const v=vwR(),W=width,H=height;if(v.x0>=0&&v.y0>=0&&v.x1<=W&&v.y1<=H)return;const se=hSeason(),row=[0,0,3,2][se]||0,C=isG?null:curC(),M=C&&C.M;
 const edgeT=(x,y)=>{if(!M)return TK.GR;const i=cl(Math.floor(x/TL),0,M.w-1),j=cl(Math.floor(y/TL),0,M.h-1);return M.t[j*M.w+i]};
 const colOf=t=>{const P=HPAL[t]||HPAL[TK.GR],p=P[se]||P[0];return p[0]};
 const ins=isG&&A.t?[A.t-4,A.t-4,W-2*A.t+8,H-2*A.t+8]:[0,0,W,H];   // no Jardim a mata cobre também a faixa escura fora da cerca
 c.save();c.beginPath();c.rect(v.x0-8,v.y0-8,v.x1-v.x0+16,v.y1-v.y0+16);c.rect(ins[0],ins[1],ins[2],ins[3]);c.clip('evenodd');
 const S=32;for(let y=Math.floor(v.y0/S)*S;y<v.y1;y+=S)for(let x=Math.floor(v.x0/S)*S;x<v.x1;x+=S){if(x>=ins[0]&&y>=ins[1]&&x+S<=ins[0]+ins[2]&&y+S<=ins[1]+ins[3])continue;const t=edgeT(x+S/2,y+S/2);c.fillStyle=colOf(t===TK.SH?TK.WA:t);c.fillRect(x,y,S+1,S+1)}
 if(ATL.v8hub){const GX=54,GY=42;for(let gy=Math.floor((v.y0-40)/GY);gy*GY<v.y1+120;gy++)for(let gx=Math.floor((v.x0-60)/GX);gx*GX<v.x1+60;gx++){
   const h=fH(gx,gy,17),x=gx*GX+(gy&1?GX/2:0)+(h-.5)*18,y=gy*GY+(fH(gx,gy,29)-.5)*14;const out=Math.max(ins[0]-x,x-ins[0]-ins[2],ins[1]-y,y-ins[1]-ins[3]);if(out<14)continue;
   const t=edgeT(x,y);if(t!==TK.GR&&t!==TK.FG&&t!==TK.TG&&t!==TK.FL)continue;v8img(c,'v8hub',h<.55?'pine':'tree',row,Math.round(x),Math.round(y),GP,{sm:false})}}
 c.globalCompositeOperation='multiply';c.fillStyle='rgb(118,136,128)';c.fillRect(v.x0-8,v.y0-8,v.x1-v.x0+16,v.y1-v.y0+16);   // mata fechada: mais escura que a área de jogo
 c.restore()}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){safe(v8border,ctx);if(_rb)return _rb.apply(this,arguments)}}

/* ---------- 11) relógio da casa; Brasa no Deserto ---------- */
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(V6.D&&typeof gameActive!=='undefined'&&gameActive&&!isPaused)V6.D.v8pt=(V6.D.v8pt||0)+dt}}
const ptStr=s=>{s=Math.floor(s||0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+' h '+String(m).padStart(2,'0')+' min':m+' min'};
HUB.ints.push((L,C)=>{if(!C||!ARN.cur||ARN.cur.id!=='casa')return;const o=C.M.obj.find(q=>q.k==='furn'&&Math.abs(q.x-6.5*TL)<2&&q.so&&q.so[0]===6&&q.so[1]===2);if(!o)return;
 L.push({x:6.5*TL,y:4.4*TL,r:36,n:'Relógio: tempo de jogo',fn:()=>{const D=V6.D;pOpen('Relógio da sala',`<div class=v6card><p>O ponteiro pequeno conta as horas que você passou aqui.</p><h3 style="margin:.4em 0">${esc(ptStr(D&&D.v8pt))}</h3><small class=v6s>Tempo de jogo neste save, contado desde a versão 8.1.</small></div><button data-a=ok>OK</button>`,{ok:pClose},{c:'#ffd8a0'})},lh:40})});
if(typeof NSCH!=='undefined'&&NSCH.brasa){NSCH.brasa=[['560',10,20,'deserto',51,7,'',0],['*',0,24,'lar']]}
{const des=HRG.deserto;if(des){const _g=des.gen;des.gen=function(){const M=_g.apply(this,arguments);
 /* recanto escondido no nordeste: dunas e pedras cercam a Brasa; entrada pelo oeste */
 for(let j=4;j<=10;j++)for(let i=48;i<=54;i++){const k=j*M.w+i;M.so[k]=0;mSet(M,i,j,(i+j)%3?TK.SA:TK.DU)}
 M.obj=M.obj.filter(o=>!(o.tx>=47&&o.tx<=54&&o.ty>=3&&o.ty<=11&&(o.k==='tree'||o.k==='rock')));
 for(const[x,y]of[[49,4],[50,4],[52,4],[53,4],[54,5],[54,6],[54,8],[54,9],[53,10],[51,10],[50,10],[49,9]])orock(M,x,y,'big',{plain:1});
 for(const[x,y]of[[48,6],[48,8]])otree(M,x,y,'cactus');for(let i=48;i<=54;i++)mSolid(M,i,3,1,1);
 return M}}}

/* ---------- 12) diário some no Jardim ---------- */
{let last=null;const _po=NF.post;NF.post=function(dt){_po.call(this,dt);const v=V6.scn==='garden'&&ARN.cur&&ARN.cur.id==='jardim';if(v!==last){last=v;document.body.classList.toggle('v8jd',!!v)}}}
}
