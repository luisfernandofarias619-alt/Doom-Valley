/* ===== v8.5 · A FAZENDA É A ÁREA DA CASA (grade livre estilo Stardew Valley) =====
   Pedido do criador: "o Jardim deveria ser a fazenda; Jardim é o nome da cidade (Novo Jardim)".
   - A base do Nick passa a se chamar Fazenda e ganha 1000 px a mais para a direita. Ao lado dos canteiros fica a grade
     livre de 40×28 ladrilhos: limpar mato, pedra, tronco e toco, arar, plantar, regar, adubar e colher; colocar máquinas,
     aspersores, espantalho, para-raios, coletor, árvores frutíferas, cercas e caminhos em qualquer ladrilho livre, com
     prévia verde/vermelha no ladrilho à frente do Nick. AÇÃO em algo colocado usa ou recolhe.
   - A região separada da 8.4 e o portão saem. Saves: a lavoura 9×6 e o pátio de máquinas antigos, e tudo o que foi
     feito na fazenda da 8.4, aparecem aqui.
   - Poço no fundo da fazenda (a bica continua na entrada); casa, caixa de envio e canteiros ficam onde sempre estiveram.
   - Crescimento, rega, aspersor, corvos, raio e vento: as regras do jogo (fDay) valem para a fazenda toda.
   v8.7 ("devia ter aumentado dos dois lados", "remova os canteiros e as covas do pomar, deixe mais parecido com Stardew"):
   - +640 px para a esquerda também. A grade passa a cobrir a fazenda inteira (102×42 ladrilhos); só ficam de fora
     estruturas, caminhos, lago e o que estiver fora da cerca (a grade acompanha o tamanho da fazenda).
   - Saves: tudo da grade 40×28 vai para o mesmo lugar na grade nova; árvores das covas do pomar e plantas dos
     canteiros viram árvore e planta da grade no mesmo ponto (farm87.js cuida das plantas dimensionais e da estufa).
   - Áreas novas nascem com mato, pedra, tronco e toco, como no começo de Stardew. */
{
const FX0=-546,FY0=76,FW=102,FH=42,EXT=1000,EXL=640,WELL=[83,20],OX=53,OY=7;   // v8.7: grade da fazenda inteira; OX/OY = onde a grade 40×28 da 8.5 cai na nova
const W8z=()=>!!(ATL.v8w&&atl('v8w')),GW0=GSZ.map(s=>s[0]);
/* área da casa mais larga para os dois lados (as estruturas antigas não mudam de lugar) */
GFR[0]+=EXT-EXL;for(const s of GSZ)s[0]+=EXT+EXL;
/* a grade da lavoura passa a ser a fazenda inteira: as regras do jogo continuam valendo */
FLD.x=FX0;FLD.y=FY0;FLD.c=FW;FLD.r=FH;FLD.s=TL;PAT.x=-1e6;PAT.y=-1e6;
fDrawGround=function(){};fTarget=function(){return-1};
const gx0=()=>FX0-gOff()[0],gy0=()=>FY0-gOff()[1];
/* o poço e o que fica fora da cerca (no tamanho atual da fazenda) não entram na grade */
const gInS=(ax,ay,st,m)=>{const z=GSZ[st],ox=(GFR[0]-z[0])/2,oy=(GFR[1]-z[1])/2;return ax-ox>m&&ax-ox<z[0]-m&&ay-oy>m&&ay-oy<z[1]-m};
const cIn=(x,y,st)=>gInS(FX0+x*TL+TL/2,FY0+y*TL+TL/2,st==null?gStage():st,44);
const cellAbs=(ax,ay)=>Math.floor((ay-FY0)/TL)*FW+Math.floor((ax-FX0)/TL);
function fzStatic(x,y){if(x<0||y<0||x>=FW||y>=FH)return true;if(x===WELL[0]&&y===WELL[1])return true;return!cIn(x,y)}
const FZRES=[],FZH=[],FZD=[];   // v8.7: reservas extras (caminhos, lago), ganchos da AÇÃO e do desenho (farm87.js)
let FZR=new Set();
function fzReserve(L){const gx=gx0(),gy=gy0(),R=new Set();
 const mark=(x0,y0,x1,y1)=>{const c0=Math.max(0,Math.floor((x0-gx)/TL)),c1=Math.min(FW-1,Math.floor((x1-gx)/TL)),r0=Math.max(0,Math.floor((y0-gy)/TL)),r1=Math.min(FH-1,Math.floor((y1-gy)/TL));for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)R.add(r*FW+c)};
 for(const s of L){if(!s||String(s.id||'').startsWith('fz')||s.fzFree)continue;
  const hw=s.hw||s.r||0,hh=s.hh||s.r||0;if(hw||hh)mark(s.x-hw+4,s.y-hh+4,s.x+hw-4,s.y+hh-4)}   // v8.7: ara até encostar na construção (só o corpo dela fica de fora)
 for(const f of FZRES)safe(f,R,mark,gx,gy);
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)if(fzStatic(x,y))R.add(y*FW+x);FZR=R}
/* ---------- migração: lavoura 9×6 + pátio (v0), fazenda separada da 8.4 (v1), grade 40×28 da 8.5 (v2) ---------- */
const OFW=40,OFH=28,oStatic=(x,y)=>x<0||y<0||x>=OFW||y>=OFH||(x<=10&&y>=7&&y<=14)||(x===30&&y===13);
function fzMig2(h){const v=h.fz8?h.fz8.v|0:0,old=h.field.c||[],nc=[],occ=new Set(),free=i=>i>=0&&i<OFW*OFH&&!oStatic(i%OFW,i/OFW|0)&&!nc[i]&&!occ.has(i);
 const near=i=>{const x0=i%OFW,y0=i/OFW|0;for(let r=1;r<12;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=x0+dx,y=y0+dy;if(x<0||y<0||x>=OFW||y>=OFH)continue;const j=y*OFW+x;if(free(j))return j}return-1};
 let moved=0;
 if(v===1){for(let i=0;i<OFW*OFH;i++){const q=old[i];if(!q||!Object.keys(q).length)continue;if(!oStatic(i%OFW,i/OFW|0)){nc[i]=q;continue}if(q.dz)continue;const j=near(i);if(j>=0){nc[j]=q;moved++}}
  for(const m of h.mach||[]){if(m.slot<1000)continue;let i=m.slot-1000;if(!free(i)){const j=near(i);if(j>=0)i=j}m.slot=1000+i;occ.add(i)}
  for(const t of h.trees||[]){if(typeof t.spot!=='string'||t.spot[0]!=='z')continue;let i=+t.spot.slice(1);if(!free(i)){const j=near(i);if(j>=0)i=j}t.spot='z'+i;occ.add(i)}}
 else{for(let k=0;k<54;k++){const q=old[k];if(!q||!Object.keys(q).length)continue;nc[(17+(k/9|0))*OFW+k%9]=q;moved++}
  for(const m of h.mach||[]){if(m.slot>=1000)continue;const fx=1150+(m.slot%6)*40+20,fy=1062+(m.slot/6|0)*40+20;let i=Math.floor((fy-300)/TL)*OFW+Math.floor((fx-1150)/TL);if(!free(i)){const j=near(i);if(j>=0)i=j}m.slot=1000+i;occ.add(i);moved++}}
 h.field.c=nc;h.fz8={v:2,seed:(h.fz8&&h.fz8.seed)||((Math.random()*4294967296)>>>0),tut:h.fz8?h.fz8.tut|0:0,old:moved>0||v===1,fresh:v!==1}}
const BEDP=[[1150,620],[1240,620],[1330,620],[1420,620],[1150,730],[1240,730],[1330,730],[1420,730]];
function fzMig3(h){const old=h.field.c||[],nc=[],R=i=>{const x=i%OFW,y=i/OFW|0;return(y+OY)*FW+x+OX};
 for(let i=0;i<old.length;i++){const q=old[i];if(q&&Object.keys(q).length)nc[R(i)]=q}
 for(const m of h.mach||[])if(m.slot>=1000)m.slot=1000+R(m.slot-1000);
 for(const t of h.trees||[]){if(typeof t.spot==='string'&&t.spot[0]==='z')t.spot='z'+R(+t.spot.slice(1));
  else if(typeof t.spot==='number'&&ORCH[t.spot])t.spot='z'+cellAbs(ORCH[t.spot][0],ORCH[t.spot][1])}   // árvore da cova do pomar: mesmo lugar, agora na grade
 /* canteiros: a planta vai para o ladrilho do meio do canteiro, já arado (as regras dela continuam: farm87.js) */
 const G=V6.D&&V6.D.garden;if(G&&G.beds){for(let k=0;k<8;k++){const b=G.beds[k];if(!b||!b.p)continue;const i=cellAbs(BEDP[k][0],BEDP[k][1]);nc[i]={t:1,w:b.w?1:0,pl:{p:b.p,s:b.s|0,g:b.g||0,f:b.f||null,m:b.m||null,zap:b.zap?1:0}}}G.beds=[]}
 h.field.c=nc;const Z=h.fz8;Z.v=3;Z.og=Z.fresh?0:1;Z.ds=-1;delete Z.fresh}
function fzMig(h){const D=V6.D;if(D&&D.hub&&D.hub.reg==='fazenda')D.hub.reg='jardim';if(!h.field)h.field={c:[]};
 const v=h.fz8?h.fz8.v|0:0;if(v>=3)return;if(v<2)fzMig2(h);else h.fz8.fresh=0;fzMig3(h)}
const fzS=()=>{const h=hb();if(!h)return null;if(!h.fz8||h.fz8.v!==3)safe(fzMig,h);return h.fz8};
HUB.day.unshift(()=>{fzS()});   // antes de fDay ler a lavoura
{const _ls=loadSlot;loadSlot=function(){const r=_ls.apply(this,arguments);if(r&&r.st==='ok')safe(fzS);return r}}
/* ---------- mato, pedra, tronco e toco nas partes ainda não semeadas (save novo, área nova, fazenda que cresceu) ---------- */
function fzSeed(h,LS){const Z=h.fz8,st=gStage();if(!Z||(Z.ds!=null&&Z.ds>=st))return 0;const rn=arRng((((Z.seed>>>0)^Math.imul(st+1,40503))>>>0)||1),L=h.field.c;let n=0;
 const SL=(LS||GL.st||[]).filter(s=>!String(s.id||'').startsWith('fz')&&s.k!=='fzb'),busy=SL.filter(s=>s.fn&&s.n).map(s=>[s.x+(s.ix||0),s.y+(s.iy||0)]),body=SL.filter(s=>s.hw||s.r).map(s=>[s.x,s.y,(s.hw||s.r)+56,(s.hh||s.r)+56]),gx=gx0(),gy=gy0(),o=gOff();
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=y*FW+x;if(fzStatic(x,y)||FZR.has(i)||(Z.og&&x>=OX&&x<OX+OFW&&y>=OY&&y<OY+OFH))continue;if(Z.ds!=null&&Z.ds>=0&&cIn(x,y,Z.ds))continue;
  if(L[i]&&Object.keys(L[i]).length)continue;const cx=gx+x*TL+TL/2,cy=gy+y*TL+TL/2;if(busy.some(p=>Math.abs(p[0]-cx)<96&&Math.abs(p[1]-cy)<96)||body.some(b=>Math.abs(b[0]-cx)<b[2]&&Math.abs(b[1]-cy)<b[3]))continue;if(NF.farm8&&NF.farm8.noWeed&&NF.farm8.noWeed(i))continue;
  const ax=cx+o[0],ay=cy+o[1],yard=ax>380&&ax<1500&&ay>360&&ay<1120;   // quintal (casa, portal, trilhas): bem menos entulho
  if(rn()<(yard?.05:.16)){const r=rn();L[i]={dz:r<.55?'mato':r<.76?'pedra':r<.93?'galho':'toco'};n++}}
 Z.ds=st;return n}
/* ---------- consultas ---------- */
const cellAt=i=>{const h=hb();return h&&h.field.c[i]};
const mAt8=i=>{const h=hb();if(!h)return null;for(const m of h.mach)if(m.slot===1000+i)return m;return null};
const tAt8=i=>{const h=hb();if(!h)return null;const k='z'+i;for(const t of h.trees)if(t.spot===k)return t;return null};
const fzHere=()=>V6.scn==='garden'&&!!ARN.cur&&ARN.cur.id==='jardim'&&!!hb();
function fzBlockers(){const h=hb(),L=h.field.c,S=new Set();for(let i=0;i<FW*FH;i++){const q=L[i];if(q&&(q.dz||q.o||q.fe))S.add(i)}for(const m of h.mach)if(m.slot>=1000)S.add(m.slot-1000);for(const t of h.trees)if(typeof t.spot==='string'&&t.spot[0]==='z')S.add(+t.spot.slice(1));return S}
const fzSync=()=>{if(fzHere())safe(gStructs)};
/* o que não é da fazenda (lavoura antiga e pátio) não aparece mais solto no mapa; poço, colisão e reserva entram aqui */
HUB.gst=(HUB.gst||[]).map(f=>function(L,add,P,ok){fzS();const n0=L.length;safe(f,L,add,P,ok);for(let k=L.length-1;k>=n0;k--){const id=String(L[k]&&L[k].id||'');if(/^(fo|mc)\d/.test(id))L.splice(k,1)}});
HUB.gst.push((L,add,P,ok)=>{const h=hb();if(!h)return;fzS();const st=gStage(),Q=[[.18,.2],[.82,.2],[.18,.82],[.82,.82]];
 for(const s of L){const m=/^torre(\d)$/.exec(String(s.id||''));if(m)s.x=GW0[st]*Q[+m[1]][0]+EXL}   // torres: posição de antes dos alargamentos (a arena começa 640 px antes)
 const wx=gx0()+(WELL[0]+.5)*TL,wy=gy0()+(WELL[1]+1)*TL-4;
 L.push({id:'fzpoco',x:wx,y:wy,k:'g',hw:13,hh:9,solid:1,ix:0,iy:6,ir:54,get n(){return'Poço: encher o regador ('+(hb().water|0)+'/'+wcap()+')'},dr:(c,s)=>{hshadow(c,s.x,s.y-2,16,5,.3);if(W8z())v8img(c,'v8w','pf_well',0,Math.round(s.x),Math.round(s.y),GP,{sm:false})},fn:refill});
 fzReserve(L);if(fzSeed(h,L))saveSoon('');for(const i of fzBlockers())L.push({id:'fzb'+i,x:gx0()+(i%FW)*TL+TL/2,y:gy0()+(i/FW|0)*TL+TL/2,k:'fzb',hw:15,hh:15,solid:1,cond:()=>false,dr:()=>{}})});
/* ---------- o ladrilho à frente do Nick e o que a AÇÃO faz nele ---------- */
const footI=()=>Math.floor((player.y+8-gy0())/TL)*FW+Math.floor((player.x-gx0())/TL);
function fzTarget(){if(!fzHere())return-1;const a=player.angle,cx=Math.cos(a),sy=Math.sin(a);let x=Math.floor((player.x-gx0())/TL),y=Math.floor((player.y+8-gy0())/TL);if(Math.abs(cx)>=Math.abs(sy))x+=cx>0?1:-1;else y+=sy>0?1:-1;
 if(x<0||y<0||x>=FW||y>=FH)return-1;return y*FW+x}
const DZ={mato:{n:'Cortar mato',t:'foice',hp:1,out:['fibra',1,1]},pedra:{n:'Quebrar pedra',t:'picareta',hp:2,out:['pedra',1,2]},galho:{n:'Rachar tronco',t:'machado',hp:2,out:['madeira',1,3]},toco:{n:'Arrancar toco',t:'machado',hp:5,out:['madeira',3,5]}};
const placeK=it=>it.obj&&MACH[it.obj]?'mach':it.obj&&OBJS[it.obj]?'obj':it.tree?'tree':it.fz==='cerca'?'fence':it.fz==='caminho'?'path':null;
const fzFarmable=i=>i>=0&&i<FW*FH&&!fzStatic(i%FW,i/FW|0)&&!FZR.has(i);
function canPlace(pk,i,q){const x=i%FW,y=i/FW|0;if(q.dz||q.o||q.fe||q.cr||q.pl||mAt8(i)||tAt8(i)||footI()===i)return false;if(pk==='path')return!q.pa;
 if(pk==='tree'){if(q.pa)return false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const j=(y+dy)*FW+x+dx,r=cellAt(j);if(tAt8(j)||mAt8(j)||(r&&(r.o||r.fe)))return false}}return true}
function placeWhy(pk,i,q){if(q.cr)return'Tem uma planta aqui';if(footI()===i)return'O Nick está em cima';if(pk==='tree')return'Árvore precisa dos 8 ladrilhos em volta livres de máquinas, cercas e outras árvores';return'Ladrilho ocupado'}
function fzInfo(i){if(!fzFarmable(i))return null;const h=hb(),q=cellAt(i)||{},mc=mAt8(i),tr=tAt8(i),a=h.act,it=a&&ITM[a]&&inv.has(a)?ITM[a]:null,pk=it?placeK(it):null;
 for(const f of FZH){const r=f(i,q,it,a,mc,tr);if(r)return r}
 if(q.dz){const D=DZ[q.dz];return{n:D.n+' ('+tName(D.t)+')',fn:()=>hitDeb(i)}}
 if(mc)return{n:mLabel(1000+i),fn:()=>{mAct(1000+i);fzSync()}};
 if(tr)return treeInfo(i,tr);
 if(q.o)return{n:(OBJS[q.o]?OBJS[q.o].n:'Objeto')+' · recolher',fn:()=>{fAct(i);fzSync()}};
 if(q.fe)return{n:'Cerca · recolher',fn:()=>{q.fe=0;inv.add('cerca8',1);sfx('key');fzSync();saveSoon('')}};
 if(pk){const ok=canPlace(pk,i,q);return{place:pk,ok,it,n:ok?'Colocar: '+it.n:placeWhy(pk,i,q),fn:ok?()=>placeIt(pk,a,it,i):()=>hudMsg(placeWhy(pk,i,q),'#ffb36b')}}
 if(q.pa)return{n:'Caminho · recolher',fn:()=>{q.pa=0;inv.add('caminho8',1);sfx('key');saveSoon('')}};
 if(!q.t)return snowing()?{n:'Terra congelada'}:{n:'Arar',fn:()=>till(i)};
 return{n:fLabel(i),fn:()=>{fAct(i)}}}
/* ---------- ações ---------- */
function placeIt(pk,a,it,i){if(!inv.take(a,1))return;const h=hb(),q=fCell(i),p=fPos(i);
 if(pk==='mach'){h.mach.push({slot:1000+i,k:it.obj});q.t=0;emit('prod:place',{k:it.obj})}
 else if(pk==='obj'){q.o=it.obj;emit('farm:place',{o:it.obj})}
 else if(pk==='tree'){h.trees.push({spot:'z'+i,k:it.tree,age:0,fr:0});q.t=0;emit('farm:tree',{k:it.tree})}
 else if(pk==='fence'){q.fe=1;q.t=0}else if(pk==='path'){q.pa=1;q.t=0}
 sfx(pk==='tree'?'plant':'craft');NF.burst(p[0],p[1],it.c||'#ffffff',10,{speed:100});fzSync();saveSoon('');if(!inv.has(a)){h.act=null;hudMsg('Acabou: '+it.n,'#ffb36b')}}
const tillable=j=>{if(!fzFarmable(j))return false;const q=cellAt(j);if(q&&(q.t||q.dz||q.o||q.fe||q.pa||q.cr||q.pl))return false;return!mAt8(j)&&!tAt8(j)};
function till(i){if(snowing()){hudMsg('A neve congelou a terra. Espere parar de nevar.','#bff0ff');return}const h=hb(),n=1+(h.tool.enxada|0),x0=i%FW,y0=i/FW|0,cand=[];let k=0;
 for(let y=Math.max(0,y0-2);y<=Math.min(FH-1,y0+2);y++)for(let x=Math.max(0,x0-2);x<=Math.min(FW-1,x0+2);x++)cand.push([y*FW+x,Math.hypot(x-x0,y-y0)]);
 cand.sort((a,b)=>a[1]-b[1]);for(const[j]of cand){if(k>=n)break;if(!tillable(j))continue;fCell(j).t=1;k++}
 if(k){sfx('step');NF.mat&&NF.mat('terra',1.1);const p=fPos(i);NF.burst(p[0],p[1],'#6a4a2a',10,{speed:90});emit('farm:till',{n:k});saveSoon('')}}
function hitDeb(i){const h=hb(),q=fCell(i),D=DZ[q.dz];if(!D)return;q.dh=(q.dh|0)+1+(h.tool[D.t]|0);const p=fPos(i);
 sfx('hit');NF.mat&&NF.mat(D.t==='picareta'?'pedra':D.t==='foice'?'grama':'madeira',1.2);NF.burst(p[0],p[1]-6,D.t==='picareta'?'#9aa0aa':D.t==='foice'?'#5a9a3a':'#7a5a3a',8,{speed:100});
 if(q.dh<D.hp){NF.shake&&NF.shake(1);return}
 const o=D.out;if(q.dz==='mato')cutGrass(p[0],p[1],'jardim');else inv.add(o[0],o[1]+Math.floor(rd()*(o[2]-o[1]+1)));if(q.dz==='pedra'&&rd()<.1)inv.add('m_cobre',1);
 if(q.dz==='mato'&&rd()<.05){const L=Object.keys(CROPS).filter(k=>cropOK(k)&&ITM['se_'+k]);if(L.length){const s=L[rd()*L.length|0];inv.add('se_'+s,1);hudMsg('Achou: '+ITM['se_'+s].n,'#7dff9a')}}
 delete q.dz;delete q.dh;h.stats.forage=(h.stats.forage|0)+1;fzSync();saveSoon('')}
function treeInfo(i,T){const TR=TREES[T.k];if(T.fr>0)return{n:'Colher: '+T.fr+' '+ITM[TR.fr].n,fn:()=>{orchAct('z'+i);fzSync()}};
 return{n:TR.n+(T.age<10?' · '+(10-T.age)+' dias para frutos':' · frutos no '+({P:'primavera',V:'verão',O:'outono',I:'inverno'})[TR.s]),fn:()=>treePanel(i,T)}}
function treePanel(i,T){const TR=TREES[T.k],left=10-T.age;pOpen(TR.n,`<div class=v6card><p>${T.age<10?'Faltam '+left+' dia'+(left>1?'s':'')+' para dar frutos.':'Dá frutos no '+({P:'primavera',V:'verão',O:'outono',I:'inverno'})[TR.s]+'.'}</p></div><button data-a=ok>OK</button><button class=v6b2 data-a=cut>CORTAR A ÁRVORE</button>`,
 {ok:pClose,cut:()=>{const h=hb();h.trees=h.trees.filter(t=>t!==T);inv.add('madeira',T.age>=10?6:1);sfx('hit');pClose();fzSync();saveSoon('')}},{c:'#7dff9a'})}
function refill(){const h=hb();if(h.water>=wcap()){hudMsg('Regador já está cheio','#7fe0ff');return}h.water=wcap();sfx('water');NF.mat&&NF.mat('agua',1.2);hudMsg('Regador cheio: '+h.water,'#7fe0ff')}
{const _mt=mTake;mTake=function(i){const r=_mt.apply(this,arguments);if(i>=1000)fzSync();return r}}
/* ação da fazenda: perto de uma estrutura (bica, canteiro, poço...) a estrutura tem a vez */
HUB.ints.push((L,C)=>{if(C||!fzHere())return;fzS();for(const s of GL.st){if(!s.fn||!s.n||String(s.id||'').startsWith('fz'))continue;if(Math.hypot(player.x-(s.x+(s.ix||0)),player.y-(s.y+(s.iy||0)))<(s.ir||44))return}
 const f=fzInfo(fzTarget());if(f&&f.n)L.push({x:player.x+Math.cos(player.angle)*10,y:player.y+Math.sin(player.angle)*10,r:30,n:f.n,fn:()=>{const g=fzInfo(fzTarget());if(g&&g.fn)g.fn()},lh:44})});
/* ---------- desenho ---------- */
const tl8=(c,a,fi,x,y)=>{const L=ATL.v8w&&ATL.v8w[a];if(!L)return false;const f=L[fi%L.length];c.drawImage(atl('v8w'),f[0],f[1],f[2],f[3],x,y,TL,TL);return true};
const WEED=['..o.....o..','.olo...olo.','.olmo.omlo.','..omlolmo..','o.ommlmmo.o','oloommmolLo','.olmmmmmlo.','..ommmmmo..','...ooooo...'],WSP={};
function weedSpr(s,v){const k=s+'_'+v;if(WSP[k])return WSP[k];const C=s===2?{o:'#3d2e10',m:'#9a7a28',l:'#d8b440',L:'#fff0a0'}:s===3?{o:'#3a4450',m:'#9aa6b4',l:'#dfe7ef',L:'#ffffff'}:{o:'#1f3d16',m:'#3e8a2c',l:'#8fd14f',L:'#e8ff9a'};
 const cv=document.createElement('canvas');cv.width=11;cv.height=9;const g=cv.getContext('2d');WEED.forEach((r,y)=>{for(let x=0;x<11;x++){const ch=r[v?10-x:x];if(ch!=='.'){g.fillStyle=C[ch];g.fillRect(x,y,1,1)}}});return WSP[k]=cv}
function debDraw(c,k,cx,fy,i){if(k==='mato'){hshadow(c,cx,fy-1,11,3,.22);c.drawImage(weedSpr(hSeason(),i&1),Math.round(cx-11),Math.round(fy-18),22,18);return}
 if(!W8z())return;v8img(c,'v8w',k==='pedra'?'pf_rock':k==='galho'?'pf_log':'pf_stump',0,Math.round(cx),Math.round(fy),GP,{sm:false})}
function fenceDraw(c,X,Y,x,y,L){if(!W8z())return;const f=a=>ATL.v8w[a]&&ATL.v8w[a][0],im=atl('v8w'),q=j=>{const r=L[j];return!!(r&&r.fe)},l=x>0&&q(y*FW+x-1),r=x<FW-1&&q(y*FW+x+1),u=y>0&&q((y-1)*FW+x),d=y<FH-1&&q((y+1)*FW+x);
 const H=f('fh'),V=f('fv'),P=f('fp');if(V&&u)c.drawImage(im,V[0],V[1],16,8,X,Y,TL,16);if(V&&d)c.drawImage(im,V[0],V[1]+8,16,8,X,Y+16,TL,16);
 if(H&&l)c.drawImage(im,H[0],H[1],8,16,X,Y,16,TL);if(H&&r)c.drawImage(im,H[0]+8,H[1],8,16,X+16,Y,16,TL);if(P&&!(l&&r&&!u&&!d)&&!(u&&d&&!l&&!r))c.drawImage(im,P[0],P[1],16,16,X,Y,TL,TL)}
function machDraw(c,m,x,y,t){const M=MACH[m.k];if(!M)return;const busy=m.inp&&m.rt>hT(),rdy=m.inp&&m.rt<=hT();hshadow(c,x,y,16,5,.3);c.drawImage(mSpr(m.k),Math.round(x-18),Math.round(y-44),36,44);
 if(busy&&S.amb!==false){for(let k=0;k<2;k++){const q=(t*.6+k/2)%1;c.globalAlpha=(1-q)*.3;c.fillStyle='#cfd6de';c.beginPath();c.arc(x+Math.sin(t+k)*4,y-46-q*26,3+q*6,0,PI2);c.fill()}c.globalAlpha=1}
 if(rdy){const it=ITM[mOut(M,m.inp)];c.fillStyle='#000a';c.fillRect(x-9,y-66+Math.sin(t*4)*2,18,16);c.fillStyle=it?it.c:'#fff';c.fillRect(x-6,y-63+Math.sin(t*4)*2,12,10)}}
const visR=()=>{const v=vwR(),gx=gx0(),gy=gy0();return[Math.max(0,Math.floor((v.x0-gx)/TL)-1),Math.min(FW-1,Math.floor((v.x1-gx)/TL)+1),Math.max(0,Math.floor((v.y0-gy)/TL)),Math.min(FH-1,Math.floor((v.y1-gy)/TL)+3)]};
/* chão: terra arada e caminhos (atrás de tudo) */
function fzGround(c){if(!fzHere()||!W8z())return;const L=hb().field.c,[x0,x1,y0,y1]=visR(),gx=gx0(),gy=gy0(),sn=snowing(),wt=wet();c.save();c.imageSmoothingEnabled=false;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const q=L[y*FW+x];if(!q)continue;const X=gx+x*TL,Y=gy+y*TL;
  if(q.pa){tl8(c,'tc',(x*7+y*3)%3,X,Y);continue}if(!q.t)continue;tl8(c,(q.w||wt)?'sl_tw':'sl_td',0,X,Y);
  if(q.f){const it=ITM[{b:'adubo_b',q:'adubo_q',r:'adubo_r',a:'adubo_a'}[q.f]];c.fillStyle=it?it.c:'#fff';c.fillRect(X+3,Y+3,4,4)}if(sn){c.globalAlpha=.7;c.fillStyle='#dfe8f0';c.fillRect(X+1,Y+1,TL-2,TL-2);c.globalAlpha=1}}c.restore()}
{const _gd=ARX.jardim.draw;ARX.jardim.draw=function(c,A){_gd(c,A);safe(fzGround,c)}}
/* objetos, na ordem do y com o Nick (mesma regra das estruturas da fazenda) */
/* v8.7: a fazenda desenha estruturas, moradores e linhas da grade numa ordem só, pelo pé (planta atrás da casa ou
   da árvore não aparece mais por cima delas) */
let FZF=null;
function fzFrame(){const h=hb(),t=GL.t;if(FZF&&FZF.t===t&&FZF.h===h)return FZF;const MM={},TT={};for(const m of h.mach)if(m.slot>=1000)MM[m.slot-1000]=m;for(const T of h.trees)if(typeof T.spot==='string'&&T.spot[0]==='z')TT[+T.spot.slice(1)]=T;return FZF={t,h,MM,TT}}
function fzDrawRow(c,y){const h=hb(),L=h.field.c,[x0,x1]=visR(),gx=gx0(),gy=gy0(),t=GL.t,F=fzFrame(),MM=F.MM,TT=F.TT;c.save();c.imageSmoothingEnabled=false;{for(let x=x0;x<=x1;x++){const i=y*FW+x,q=L[i],m=MM[i],T=TT[i];if(!q&&!m&&!T)continue;const X=gx+x*TL,Y=gy+y*TL,cx=X+TL/2;
  if(q){if(q.dz)debDraw(c,q.dz,cx,Y+TL-2,i);
   if(q.cr){const Cc=CROPS[q.cr];if(Cc){const st=q.d>=Cc.g?3:Math.min(2,Math.floor(q.d/Cc.g*3));c.drawImage(cropSpr(q.cr,st,q.dead),Math.round(cx-16),Math.round(Y+TL-36),32,36);if(st>=3&&!q.dead&&S.particles!==false){c.globalAlpha=.25+.15*Math.sin(t*4+i);c.fillStyle='#ffd23d';c.fillRect(cx-2,Y-4,4,4);c.globalAlpha=1}}}
   if(q.pl)for(const f of FZD)f(c,q,cx,Y,i,t);
   if(q.fe)fenceDraw(c,X,Y,x,y,L);if(q.o&&OBJS[q.o])c.drawImage(objSpr(q.o),Math.round(cx-16),Math.round(Y-20),32,48)}
  if(m)machDraw(c,m,cx,Y+TL-2,t);
  if(T&&TREES[T.k]){hshadow(c,cx+3,Y+TL-6,T.age>=10?26:12,7,.3);c.drawImage(treeSpr(T.k,T.age,T.fr),Math.round(cx-28),Math.round(Y+TL-82),56,80)}}}c.restore()}
function fzDrawObjs(c,front){const[x0,x1,y0,y1]=visR(),gy=gy0();for(let y=y0;y<=y1;y++){if(((gy+(y+1)*TL-2)>=player.y)!==front)continue;fzDrawRow(c,y)}}
function ghost(c,f,x,y){const cx=x+TL/2,it=f.it;if(f.place==='mach')c.drawImage(mSpr(it.obj),Math.round(cx-18),Math.round(y+TL-46),36,44);else if(f.place==='obj')c.drawImage(objSpr(it.obj),Math.round(cx-16),Math.round(y-20),32,48);
 else if(f.place==='tree'&&TREES[it.tree])c.drawImage(treeSpr(it.tree,0,0),Math.round(cx-28),Math.round(y+TL-82),56,80);else if(f.place==='fence')tl8(c,'fp',0,x,y);else if(f.place==='path')tl8(c,'tc',0,x,y)}
function fzDrawTarget(c){if(!inPlay()||(NF.cine8&&NF.cine8.on()))return;const i=fzTarget(),f=fzInfo(i);if(!f)return;let near=false;for(const s of GL.st){if(!s.fn||!s.n||String(s.id||'').startsWith('fz'))continue;if(Math.hypot(player.x-(s.x+(s.ix||0)),player.y-(s.y+(s.iy||0)))<(s.ir||44)){near=true;break}}if(near)return;
 const x=gx0()+(i%FW)*TL,y=gy0()+(i/FW|0)*TL;c.save();c.imageSmoothingEnabled=false;if(f.place&&f.ok&&W8z()){c.globalAlpha=.55;ghost(c,f,x,y);c.globalAlpha=1}
 c.strokeStyle=f.place?(f.ok?'#7dff9a':'#ff5a5a'):'#ffd23d';c.lineWidth=2;c.globalAlpha=.65+.3*Math.sin(GL.t*6);c.strokeRect(x+2,y+2,TL-4,TL-4);c.restore()}
{const _gp=gDrawPass;gDrawPass=function(front){if(!fzHere())return _gp.apply(this,arguments);const A=ARN.cur;if(!A||A.id!=='jardim')return;const c=ctx,v=vwR(),m=200;c.save();c.imageSmoothingEnabled=false;c.shadowBlur=0;const D=[];
 for(const s of GL.st){if(s.x<v.x0-m||s.x>v.x1+m||s.y<v.y0-m||s.y>v.y1+m+120)continue;if(s.cond&&!s.cond())continue;if((s.y>=player.y)!==front)continue;D.push([s.y,()=>{safe(s.dr,c,s);if(s.badge&&s.badge()){c.fillStyle='#ffd23d';c.fillRect(s.x+22,s.y-70+Math.sin(GL.t*4)*2,8,14);c.fillStyle='#000';c.fillRect(s.x+25,s.y-67,2,6);c.fillRect(s.x+25,s.y-59,2,2)}}])}
 for(const n of GL.npc){if((n.y>=player.y)!==front)continue;D.push([n.y,()=>drawFolk(c,n.x,n.y,n.c,GL.t+n.x,n.k)])}
 const B=GL.mascot;if(B&&(B.y>=player.y)===front)D.push([B.y,()=>drawBit(c,B.x,B.y,GL.t,B.glad>0)]);
 {const[x0,x1,y0,y1]=visR(),gy=gy0();for(let y=y0;y<=y1;y++){const yb=gy+(y+1)*TL-2;if((yb>=player.y)!==front)continue;D.push([yb,()=>fzDrawRow(c,y)])}}
 D.sort((a,b)=>a[0]-b[0]);for(const d of D)safe(d[1]);
 if(front)for(const s of GL.st)if(s.top&&!(s.x<v.x0-m||s.x>v.x1+m||s.y<v.y0-m||s.y>v.y1+m+160))safe(s.top,c,s);
 c.restore();if(front)safe(fzDrawTarget,ctx)}}
/* ---------- virada de dia: mato volta a crescer devagar ---------- */
function weeds(h,day){const L=h.field.c;let n=0;for(let i=0;i<FW*FH;i++){const q=L[i];if(q&&q.dz==='mato')n++}if(n>=36)return;const rn=arRng(((h.fz8.seed^Math.imul(day+1,2654435761))>>>0)||7);
 for(let k=0;k<8&&n<36;k++){const x=rn()*FW|0,y=rn()*FH|0,i=y*FW+x;if(fzStatic(x,y)||FZR.has(i)||(NF.farm8.noWeed&&NF.farm8.noWeed(i)))continue;const q=L[i];if((q&&(q.t||q.o||q.pa||q.fe||q.dz||q.cr||q.pl))||mAt8(i)||tAt8(i))continue;if(rn()<.3){(L[i]||(L[i]={})).dz='mato';n++}}}
HUB.day.push((day,last)=>{const h=hb();if(!h||!h.fz8)return;safe(weeds,h,day);if(last)fzSync()});
/* quem já jogava ganha uma apresentação curta da fazenda nova (num save novo, a abertura já mostra) */
NF.on('garden:enter',()=>{const h=hb(),Z=fzS(),D=V6.D;if(!Z||Z.tut>=2||!D)return;Z.tut=2;saveSoon('');if(!D.prog.intro)return;
 setTimeout(()=>{if(!fzHere()||!NF.cine8)return;const gx=gx0(),gy=gy0(),L=[{t:4,look:[gx+(OX+20)*TL,gy+(OY+12)*TL],cap:'A Fazenda inteira é sua: limpe o mato, are e plante em qualquer ladrilho livre.'}];
  if(Z.old)L.push({t:3.4,look:[gx+(OX+5)*TL,gy+(OY+20)*TL],cap:'A lavoura e as máquinas que você já tinha estão aqui.'});
  L.push({t:4,look:[gx+(WELL[0]+.5)*TL,gy+WELL[1]*TL],cap:'O poço no fundo e a bica na entrada enchem o regador. Item ativo (botão ITEM ou R): sementes, máquinas, aspersores, mudas, cercas e caminhos.'},
   {t:3.6,look:()=>[player.x,player.y],cap:'Verde: cabe. Vermelho: não cabe. AÇÃO em algo colocado usa ou recolhe.'});NF.cine8.play(L,null)},1500)});
/* ---------- item ativo: tudo que dá para colocar, e cerca/caminho na hora ---------- */
{const _pk=pickActive;pickActive=function(){if(!fzHere())return _pk.apply(this,arguments);const D=V6.D,h=hb(),res=Object.keys(D.res).filter(k=>D.res[k]>0&&ITM[k]);
 const G=[['Sementes dimensionais',k=>ITM[k].t==='seed'&&ITM[k].pl&&PLT[ITM[k].pl]],['Sementes da estação',k=>ITM[k].crop&&cropOK(ITM[k].crop)],['Sementes de outras estações',k=>ITM[k].crop&&!cropOK(ITM[k].crop)],['Mudas (árvores frutíferas)',k=>ITM[k].tree],['Adubos',k=>ITM[k].fert],['Máquinas',k=>ITM[k].obj&&MACH[ITM[k].obj]],['Aspersores e objetos',k=>ITM[k].obj&&OBJS[ITM[k].obj]],['Cercas e caminhos',k=>ITM[k].fz]];
 const body=G.map(g=>{const L=res.filter(g[1]);return L.length?`<div class=v6t>${g[0]}</div><div class=v6g>${L.map(k=>`<button class="v6i${h.act===k?' sel':''}" data-a=pk data-v=${k} title="${esc(ITM[k].n)}" aria-label="${esc(ITM[k].n)}">${icon(k)}<span class=q>${D.res[k]}</span></button>`).join('')}</div>`:''}).join('')||'<p class=v6s>Nada para a fazenda ainda. Sementes no Armazém de Novo Jardim; máquinas, aspersores e mudas na oficina e na Carpintaria.</p>';
 const mk=(k,m,n)=>`<div class=v6r><div><b>${esc(ITM[k].n)} ×5</b><small>5 ${n} · você tem ${inv.cnt(m)}</small></div><button data-a=mk data-v=${k} ${inv.has(m,5)?'':'disabled'}>FAZER</button></div>`;
 pOpen('Item ativo',`<p class=v6s>A AÇÃO usa o item ativo no ladrilho à frente do Nick (plantar, adubar, colocar). Limpar, arar, regar e colher não precisam de item.</p>${body}<div class=v6t>Fazer agora</div>${mk('cerca8','madeira','madeira')}${mk('caminho8','pedra','pedra')}${h.act?'<button class=v6b2 data-a=nada>NENHUM</button>':''}`,
  {pk:k=>{h.act=k;sfx('key');pClose();hudMsg('Ativo: '+ITM[k].n,'#7dff9a')},nada:()=>{h.act=null;pClose()},
   mk:k=>{const m=k==='cerca8'?'madeira':'pedra';if(!inv.has(m,5))return;inv.take(m,5);inv.add(k,5);h.act=k;sfx('craft');pClose();hudMsg('+5 '+ITM[k].n+' (ativo)','#7dff9a');saveSoon('')}},{c:'#9be05a'})};NF.pickActive=pickActive}
/* ---------- itens, receitas e textos ---------- */
ITM.cerca8={t:'res',w:.1,n:'Cerca de madeira',cat:'obj',r:'c',ic:'box',c:'#9a6a3a',p:0,d:'Fazenda: coloque em qualquer ladrilho livre; as peças vizinhas se emendam.',fz:'cerca'};
ITM.caminho8={t:'res',w:.1,n:'Caminho de pedra',cat:'obj',r:'c',ic:'box',c:'#a8aeb8',p:0,d:'Fazenda: piso de pedra. Nada cresce em cima; máquinas e cercas cabem.',fz:'caminho'};
RC.push({id:'f8_cerca',t:'faz',out:{cerca8:5},cost:{madeira:5},c:()=>1},{id:'f8_caminho',t:'faz',out:{caminho8:5},cost:{pedra:5},c:()=>1});
for(const k of Object.keys(MACH).concat(Object.keys(OBJS))){const it=ITM['o_'+k];if(it&&it.d)it.d=it.d.replace(/Coloque n[oa] (jardim|fazenda)\./,'Coloque em qualquer ladrilho livre da Fazenda.')}
if(MAIN[0])MAIN[0].d='Plante uma semente na Fazenda (are a terra em qualquer ladrilho livre) e colha. Sementes no Armazém do Augusto, em Novo Jardim (portão da cerca de baixo).';
/* a melhoria da casa dava +6 lugares no pátio de máquinas; sem pátio, vira uma cisterna no porão */
if(BLDS.casa&&BLDS.casa.nv)BLDS.casa.nv[1]='Porão: baú da casa com +30 espaços';   // v8.7: sem regador automático (pedido do criador)
HUB.day.push(()=>{const h=hb(),D=V6.D;if(h&&D&&bLv('casa')>=2&&!h.bau30){h.bau30=1;D.cap.bau=(D.cap.bau|0)+30}});
NF.farm8={FW,FH,FX0,FY0,info:i=>fzInfo(i),target:fzTarget,state:fzS,origin:()=>[gx0(),gy0()],reserved:()=>FZR,cellAbs,cIn,res:FZRES,hooks:FZH,draws:FZD,cellAt,mAt8,tAt8,footI,farmable:fzFarmable,sync:fzSync,here:fzHere,noWeed:null};
}
