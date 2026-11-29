/* ===== v8.5 · A FAZENDA É A ÁREA DA CASA (grade livre estilo Stardew Valley) =====
   Pedido do criador: "o Jardim deveria ser a fazenda; Jardim é o nome da cidade (Novo Jardim)".
   - A base do Nick passa a se chamar Fazenda e ganha 1000 px a mais para a direita. Ao lado dos canteiros fica a grade
     livre de 40×28 ladrilhos: limpar mato, pedra, tronco e toco, arar, plantar, regar, adubar e colher; colocar máquinas,
     aspersores, espantalho, para-raios, coletor, árvores frutíferas, cercas e caminhos em qualquer ladrilho livre, com
     prévia verde/vermelha no ladrilho à frente do Nick. AÇÃO em algo colocado usa ou recolhe.
   - A região separada da 8.4 e o portão saem. Saves: a lavoura 9×6 e o pátio de máquinas antigos, e tudo o que foi
     feito na fazenda da 8.4, aparecem aqui.
   - Poço no fundo da fazenda (a bica continua na entrada); casa, caixa de envio e canteiros ficam onde sempre estiveram.
   - Crescimento, rega, aspersor, corvos, raio e vento: as regras do jogo (fDay) valem para a fazenda toda. */
{
const FX0=1150,FY0=300,FW=40,FH=28,EXT=1000,WELL=[30,13];
const W8z=()=>!!(ATL.v8w&&atl('v8w')),GW0=GSZ.map(s=>s[0]);
/* área da casa mais larga para a direita (as estruturas antigas não mudam de lugar) */
GFR[0]+=EXT;for(const s of GSZ)s[0]+=EXT;
/* a grade da lavoura passa a ser a fazenda inteira: as regras do jogo continuam valendo */
FLD.x=FX0;FLD.y=FY0;FLD.c=FW;FLD.r=FH;FLD.s=TL;PAT.x=-1e6;PAT.y=-1e6;
fDrawGround=function(){};fTarget=function(){return-1};
const gx0=()=>FX0-gOff()[0],gy0=()=>FY0-gOff()[1];
/* canteiros, estufa e o poço não entram na grade */
function fzStatic(x,y){if(x<0||y<0||x>=FW||y>=FH)return true;if(x<=10&&y>=7&&y<=14)return true;return x===WELL[0]&&y===WELL[1]}
let FZR=new Set();
function fzReserve(L){const gx=gx0(),gy=gy0(),R=new Set();
 const mark=(x0,y0,x1,y1)=>{const c0=Math.max(0,Math.floor((x0-gx)/TL)),c1=Math.min(FW-1,Math.floor((x1-gx)/TL)),r0=Math.max(0,Math.floor((y0-gy)/TL)),r1=Math.min(FH-1,Math.floor((y1-gy)/TL));for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)R.add(r*FW+c)};
 for(const s of L){if(!s||String(s.id||'').startsWith('fz'))continue;if(s.id==='estufa'){mark(s.x-200,s.y-130,s.x+200,s.y+90);continue}
  const hw=s.hw||s.r||0,hh=s.hh||s.r||0;if(hw||hh)mark(s.x-hw-10,s.y-hh-10,s.x+hw+10,s.y+hh+10);if(s.fn){const ix=s.x+(s.ix||0),iy=s.y+(s.iy||0);mark(ix-14,iy-14,ix+14,iy+14)}}
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)if(fzStatic(x,y))R.add(y*FW+x);FZR=R}
/* ---------- migração: lavoura 9×6 + pátio (v0) e fazenda separada da 8.4 (v1) ---------- */
function fzDebris(h){const rn=arRng((h.fz8.seed>>>0)||1),L=h.field.c;
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){if(fzStatic(x,y)||x<3||(x<=9&&y>=15)||(Math.abs(x-WELL[0])<=1&&Math.abs(y-WELL[1])<=1))continue;const i=y*FW+x;if(L[i]&&Object.keys(L[i]).length)continue;
  if(rn()<.16){const r=rn();L[i]={dz:r<.55?'mato':r<.76?'pedra':r<.93?'galho':'toco'}}}}
function fzMig(h){const D=V6.D;if(D&&D.hub&&D.hub.reg==='fazenda')D.hub.reg='jardim';if(!h.field)h.field={c:[]};
 const v=h.fz8?h.fz8.v|0:0,old=h.field.c||[],nc=[],occ=new Set(),free=i=>i>=0&&i<FW*FH&&!fzStatic(i%FW,i/FW|0)&&!nc[i]&&!occ.has(i);
 const near=i=>{const x0=i%FW,y0=i/FW|0;for(let r=1;r<12;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=x0+dx,y=y0+dy;if(x<0||y<0||x>=FW||y>=FH)continue;const j=y*FW+x;if(free(j))return j}return-1};
 let moved=0;
 if(v===1){for(let i=0;i<FW*FH;i++){const q=old[i];if(!q||!Object.keys(q).length)continue;if(!fzStatic(i%FW,i/FW|0)){nc[i]=q;continue}if(q.dz)continue;const j=near(i);if(j>=0){nc[j]=q;moved++}}
  for(const m of h.mach||[]){if(m.slot<1000)continue;let i=m.slot-1000;if(!free(i)){const j=near(i);if(j>=0)i=j}m.slot=1000+i;occ.add(i)}
  for(const t of h.trees||[]){if(typeof t.spot!=='string'||t.spot[0]!=='z')continue;let i=+t.spot.slice(1);if(!free(i)){const j=near(i);if(j>=0)i=j}t.spot='z'+i;occ.add(i)}}
 else{for(let k=0;k<54;k++){const q=old[k];if(!q||!Object.keys(q).length)continue;nc[(17+(k/9|0))*FW+k%9]=q;moved++}
  for(const m of h.mach||[]){if(m.slot>=1000)continue;const fx=1150+(m.slot%6)*40+20,fy=1062+(m.slot/6|0)*40+20;let i=Math.floor((fy-FY0)/TL)*FW+Math.floor((fx-FX0)/TL);if(!free(i)){const j=near(i);if(j>=0)i=j}m.slot=1000+i;occ.add(i);moved++}}
 h.field.c=nc;h.fz8={v:2,seed:(h.fz8&&h.fz8.seed)||((Math.random()*4294967296)>>>0),tut:h.fz8?h.fz8.tut|0:0,old:moved>0||v===1};if(v!==1)fzDebris(h)}
const fzS=()=>{const h=hb();if(!h)return null;if(!h.fz8||h.fz8.v!==2)safe(fzMig,h);return h.fz8};
HUB.day.unshift(()=>{fzS()});   // antes de fDay ler a lavoura
{const _ls=loadSlot;loadSlot=function(){const r=_ls.apply(this,arguments);if(r&&r.st==='ok')safe(fzS);return r}}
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
 for(const s of L){const m=/^torre(\d)$/.exec(String(s.id||''));if(m)s.x=GW0[st]*Q[+m[1]][0]}   // torres: posição de antes do alargamento
 const wx=gx0()+(WELL[0]+.5)*TL,wy=gy0()+(WELL[1]+1)*TL-4;
 L.push({id:'fzpoco',x:wx,y:wy,k:'g',hw:13,hh:9,solid:1,ix:0,iy:6,ir:54,get n(){return'Poço: encher o regador ('+(hb().water|0)+'/'+wcap()+')'},dr:(c,s)=>{hshadow(c,s.x,s.y-2,16,5,.3);if(W8z())v8img(c,'v8w','pf_well',0,Math.round(s.x),Math.round(s.y),GP,{sm:false})},fn:refill});
 fzReserve(L);for(const i of fzBlockers())L.push({id:'fzb'+i,x:gx0()+(i%FW)*TL+TL/2,y:gy0()+(i/FW|0)*TL+TL/2,k:'fzb',hw:15,hh:15,solid:1,cond:()=>false,dr:()=>{}})});
/* ---------- o ladrilho à frente do Nick e o que a AÇÃO faz nele ---------- */
const footI=()=>Math.floor((player.y+8-gy0())/TL)*FW+Math.floor((player.x-gx0())/TL);
function fzTarget(){if(!fzHere())return-1;const a=player.angle,cx=Math.cos(a),sy=Math.sin(a);let x=Math.floor((player.x-gx0())/TL),y=Math.floor((player.y+8-gy0())/TL);if(Math.abs(cx)>=Math.abs(sy))x+=cx>0?1:-1;else y+=sy>0?1:-1;
 if(x<0||y<0||x>=FW||y>=FH)return-1;return y*FW+x}
const DZ={mato:{n:'Cortar mato',t:'foice',hp:1,out:['fibra',1,1]},pedra:{n:'Quebrar pedra',t:'picareta',hp:2,out:['pedra',1,2]},galho:{n:'Rachar tronco',t:'machado',hp:2,out:['madeira',1,3]},toco:{n:'Arrancar toco',t:'machado',hp:5,out:['madeira',3,5]}};
const placeK=it=>it.obj&&MACH[it.obj]?'mach':it.obj&&OBJS[it.obj]?'obj':it.tree?'tree':it.fz==='cerca'?'fence':it.fz==='caminho'?'path':null;
const fzFarmable=i=>i>=0&&i<FW*FH&&!fzStatic(i%FW,i/FW|0)&&!FZR.has(i);
function canPlace(pk,i,q){const x=i%FW,y=i/FW|0;if(q.dz||q.o||q.fe||q.cr||mAt8(i)||tAt8(i)||footI()===i)return false;if(pk==='path')return!q.pa;
 if(pk==='tree'){if(q.pa)return false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const j=(y+dy)*FW+x+dx,r=cellAt(j);if(tAt8(j)||mAt8(j)||(r&&(r.o||r.fe)))return false}}return true}
function placeWhy(pk,i,q){if(q.cr)return'Tem uma planta aqui';if(footI()===i)return'O Nick está em cima';if(pk==='tree')return'Árvore precisa dos 8 ladrilhos em volta livres de máquinas, cercas e outras árvores';return'Ladrilho ocupado'}
function fzInfo(i){if(!fzFarmable(i))return null;const h=hb(),q=cellAt(i)||{},mc=mAt8(i),tr=tAt8(i),a=h.act,it=a&&ITM[a]&&inv.has(a)?ITM[a]:null,pk=it?placeK(it):null;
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
const tillable=j=>{if(!fzFarmable(j))return false;const q=cellAt(j);if(q&&(q.t||q.dz||q.o||q.fe||q.pa||q.cr))return false;return!mAt8(j)&&!tAt8(j)};
function till(i){if(snowing()){hudMsg('A neve congelou a terra. Espere parar de nevar.','#bff0ff');return}const h=hb(),n=1+(h.tool.enxada|0),x0=i%FW,y0=i/FW|0,cand=[];let k=0;
 for(let y=Math.max(0,y0-2);y<=Math.min(FH-1,y0+2);y++)for(let x=Math.max(0,x0-2);x<=Math.min(FW-1,x0+2);x++)cand.push([y*FW+x,Math.hypot(x-x0,y-y0)]);
 cand.sort((a,b)=>a[1]-b[1]);for(const[j]of cand){if(k>=n)break;if(!tillable(j))continue;fCell(j).t=1;k++}
 if(k){sfx('step');NF.mat&&NF.mat('terra',1.1);const p=fPos(i);NF.burst(p[0],p[1],'#6a4a2a',10,{speed:90});emit('farm:till',{n:k});saveSoon('')}}
function hitDeb(i){const h=hb(),q=fCell(i),D=DZ[q.dz];if(!D)return;q.dh=(q.dh|0)+1+(h.tool[D.t]|0);const p=fPos(i);
 sfx('hit');NF.mat&&NF.mat(D.t==='picareta'?'pedra':D.t==='foice'?'grama':'madeira',1.2);NF.burst(p[0],p[1]-6,D.t==='picareta'?'#9aa0aa':D.t==='foice'?'#5a9a3a':'#7a5a3a',8,{speed:100});
 if(q.dh<D.hp){NF.shake&&NF.shake(1);return}
 const o=D.out;inv.add(o[0],o[1]+Math.floor(rd()*(o[2]-o[1]+1)));if(q.dz==='pedra'&&rd()<.1)inv.add('m_cobre',1);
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
function fzDrawObjs(c,front){const h=hb(),L=h.field.c,[x0,x1,y0,y1]=visR(),gx=gx0(),gy=gy0(),t=GL.t,MM={},TT={};
 for(const m of h.mach)if(m.slot>=1000)MM[m.slot-1000]=m;for(const T of h.trees)if(typeof T.spot==='string'&&T.spot[0]==='z')TT[+T.spot.slice(1)]=T;
 c.save();c.imageSmoothingEnabled=false;
 for(let y=y0;y<=y1;y++){if(((gy+(y+1)*TL-2)>=player.y)!==front)continue;for(let x=x0;x<=x1;x++){const i=y*FW+x,q=L[i],m=MM[i],T=TT[i];if(!q&&!m&&!T)continue;const X=gx+x*TL,Y=gy+y*TL,cx=X+TL/2;
  if(q){if(q.dz)debDraw(c,q.dz,cx,Y+TL-2,i);
   if(q.cr){const Cc=CROPS[q.cr];if(Cc){const st=q.d>=Cc.g?3:Math.min(2,Math.floor(q.d/Cc.g*3));c.drawImage(cropSpr(q.cr,st,q.dead),Math.round(cx-16),Math.round(Y+TL-36),32,36);if(st>=3&&!q.dead&&S.particles!==false){c.globalAlpha=.25+.15*Math.sin(t*4+i);c.fillStyle='#ffd23d';c.fillRect(cx-2,Y-4,4,4);c.globalAlpha=1}}}
   if(q.fe)fenceDraw(c,X,Y,x,y,L);if(q.o&&OBJS[q.o])c.drawImage(objSpr(q.o),Math.round(cx-16),Math.round(Y-20),32,48)}
  if(m)machDraw(c,m,cx,Y+TL-2,t);
  if(T&&TREES[T.k]){hshadow(c,cx+3,Y+TL-6,T.age>=10?26:12,7,.3);c.drawImage(treeSpr(T.k,T.age,T.fr),Math.round(cx-28),Math.round(Y+TL-82),56,80)}}}
 c.restore()}
function ghost(c,f,x,y){const cx=x+TL/2,it=f.it;if(f.place==='mach')c.drawImage(mSpr(it.obj),Math.round(cx-18),Math.round(y+TL-46),36,44);else if(f.place==='obj')c.drawImage(objSpr(it.obj),Math.round(cx-16),Math.round(y-20),32,48);
 else if(f.place==='tree'&&TREES[it.tree])c.drawImage(treeSpr(it.tree,0,0),Math.round(cx-28),Math.round(y+TL-82),56,80);else if(f.place==='fence')tl8(c,'fp',0,x,y);else if(f.place==='path')tl8(c,'tc',0,x,y)}
function fzDrawTarget(c){if(!inPlay()||(NF.cine8&&NF.cine8.on()))return;const i=fzTarget(),f=fzInfo(i);if(!f)return;let near=false;for(const s of GL.st){if(!s.fn||!s.n||String(s.id||'').startsWith('fz'))continue;if(Math.hypot(player.x-(s.x+(s.ix||0)),player.y-(s.y+(s.iy||0)))<(s.ir||44)){near=true;break}}if(near)return;
 const x=gx0()+(i%FW)*TL,y=gy0()+(i/FW|0)*TL;c.save();c.imageSmoothingEnabled=false;if(f.place&&f.ok&&W8z()){c.globalAlpha=.55;ghost(c,f,x,y);c.globalAlpha=1}
 c.strokeStyle=f.place?(f.ok?'#7dff9a':'#ff5a5a'):'#ffd23d';c.lineWidth=2;c.globalAlpha=.65+.3*Math.sin(GL.t*6);c.strokeRect(x+2,y+2,TL-4,TL-4);c.restore()}
{const _gp=gDrawPass;gDrawPass=function(front){_gp.apply(this,arguments);if(!fzHere())return;safe(fzDrawObjs,ctx,front);if(front)safe(fzDrawTarget,ctx)}}
/* ---------- virada de dia: mato volta a crescer devagar ---------- */
function weeds(h,day){const L=h.field.c;let n=0;for(let i=0;i<FW*FH;i++){const q=L[i];if(q&&q.dz==='mato')n++}if(n>=36)return;const rn=arRng(((h.fz8.seed^Math.imul(day+1,2654435761))>>>0)||7);
 for(let k=0;k<8&&n<36;k++){const x=rn()*FW|0,y=rn()*FH|0,i=y*FW+x;if(fzStatic(x,y)||FZR.has(i))continue;const q=L[i];if((q&&(q.t||q.o||q.pa||q.fe||q.dz||q.cr))||mAt8(i)||tAt8(i))continue;if(rn()<.3){(L[i]||(L[i]={})).dz='mato';n++}}}
HUB.day.push((day,last)=>{const h=hb();if(!h||!h.fz8)return;safe(weeds,h,day);if(last)fzSync()});
/* quem já jogava ganha uma apresentação curta da fazenda nova (num save novo, a abertura já mostra) */
NF.on('garden:enter',()=>{const h=hb(),Z=fzS(),D=V6.D;if(!Z||Z.tut>=2||!D)return;Z.tut=2;saveSoon('');if(!D.prog.intro)return;
 setTimeout(()=>{if(!fzHere()||!NF.cine8)return;const gx=gx0(),gy=gy0(),L=[{t:4,look:[gx+20*TL,gy+12*TL],cap:'A Fazenda é aqui: ao lado dos canteiros, uma grade livre. Limpe o mato, are e plante em qualquer ladrilho.'}];
  if(Z.old)L.push({t:3.4,look:[gx+5*TL,gy+20*TL],cap:'A lavoura e as máquinas que você já tinha estão aqui.'});
  L.push({t:4,look:[gx+(WELL[0]+.5)*TL,gy+WELL[1]*TL],cap:'O poço no fundo e a bica na entrada enchem o regador. Item ativo (botão ITEM ou R): sementes, máquinas, aspersores, mudas, cercas e caminhos.'},
   {t:3.6,look:()=>[player.x,player.y],cap:'Verde: cabe. Vermelho: não cabe. AÇÃO em algo colocado usa ou recolhe.'});NF.cine8.play(L,null)},1500)});
/* ---------- item ativo: tudo que dá para colocar, e cerca/caminho na hora ---------- */
{const _pk=pickActive;pickActive=function(){if(!fzHere())return _pk.apply(this,arguments);const D=V6.D,h=hb(),res=Object.keys(D.res).filter(k=>D.res[k]>0&&ITM[k]);
 const G=[['Sementes da estação',k=>ITM[k].crop&&cropOK(ITM[k].crop)],['Sementes de outras estações',k=>ITM[k].crop&&!cropOK(ITM[k].crop)],['Mudas (árvores frutíferas)',k=>ITM[k].tree],['Adubos',k=>ITM[k].fert],['Máquinas',k=>ITM[k].obj&&MACH[ITM[k].obj]],['Aspersores e objetos',k=>ITM[k].obj&&OBJS[ITM[k].obj]],['Cercas e caminhos',k=>ITM[k].fz]];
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
if(MAIN[0])MAIN[0].d='Plante uma semente na lavoura da Fazenda (ao lado dos canteiros) e colha. Sementes no Armazém do Augusto, em Novo Jardim (portão da cerca de baixo).';
/* a melhoria da casa dava +6 lugares no pátio de máquinas; sem pátio, vira uma cisterna no porão */
if(BLDS.casa&&BLDS.casa.nv)BLDS.casa.nv[1]='Porão com cisterna: o regador amanhece cheio';
HUB.day.push(()=>{const h=hb();if(h&&bLv('casa')>=2)h.water=wcap()});
NF.farm8={FW,FH,info:i=>fzInfo(i),target:fzTarget,state:fzS,origin:()=>[gx0(),gy0()],reserved:()=>FZR};
}
