/* ===== v8.4 · FAZENDA COM GRADE LIVRE (estilo Stardew Valley) =====
   Pedido do criador: "grade livre estilo Stardew Valley NA FAZENDA apenas; espaço da fazenda maior; colocar máquinas,
   plantações etc. igual ao Stardew".
   - A lavoura fixa 9×6 e o pátio de máquinas saem do Jardim. No lugar, um portão na cerca da direita leva à FAZENDA:
     área própria de 40×28 ladrilhos (mais de 800 livres para plantar, contra 54 antes).
   - Cada ladrilho é livre: limpar mato, pedra, tronco e toco (foice, picareta, machado), arar, plantar, regar, adubar e
     colher; colocar máquinas, aspersores, espantalho, para-raios, coletor, árvores frutíferas, cercas e caminhos onde
     quiser. O ladrilho à frente do Nick mostra a prévia: verde cabe, vermelho não. AÇÃO em algo colocado usa ou recolhe.
   - Saves antigos: a lavoura (com as plantas) e as máquinas do pátio aparecem na fazenda, no mesmo arranjo.
   - Poço para encher o regador, caixa de envio na entrada, lagoa com peixes. O mato volta a crescer devagar.
   - Crescimento, rega, aspersor, corvos, raio e vento são as regras do próprio jogo (fDay), agora na fazenda toda. */
{
const FW=40,FH=28,ENT=[0,12,1,4],PATH=[1,12,8,4],WELL=[5,10],BIN=[8,10],SIGN=[3,17],POND=[33,21,4,3],OLDC=9,OLDR=6,OF=[11,5],OM=[22,5],GY=900;
const W8z=()=>!!(ATL.v8w&&atl('v8w'));
/* ---------- a grade da lavoura vira a fazenda inteira (as regras do jogo continuam valendo) ---------- */
Object.defineProperty(FLD,'x',{get:()=>gOff()[0],configurable:true});Object.defineProperty(FLD,'y',{get:()=>gOff()[1],configurable:true});
FLD.c=FW;FLD.r=FH;FLD.s=TL;   // fPos(i) passa a dar o centro do ladrilho i da fazenda
PAT.x=-1e6;PAT.y=-1e6;        // o pátio de máquinas sai do Jardim
fDrawGround=function(){};fTarget=function(){return-1};
/* ---------- migração do save: lavoura 9×6 e pátio → fazenda ---------- */
function fzRes(x,y){if(x<1||y<1||x>=FW-1||y>=FH-1)return true;if(x>=PATH[0]&&x<PATH[0]+PATH[2]&&y>=PATH[1]&&y<PATH[1]+PATH[3])return true;
 for(const p of[WELL,BIN,SIGN])if(Math.abs(x-p[0])<=1&&Math.abs(y-p[1])<=1)return true;if((x===2&&(y===11||y===16)))return true;
 const dx=(x-POND[0])/(POND[2]+1.5),dy=(y-POND[1])/(POND[3]+1.5);return dx*dx+dy*dy<=1}
function fzDebris(h){const rn=arRng((h.fz8.seed>>>0)||1),L=h.field.c;
 for(let y=1;y<FH-1;y++)for(let x=1;x<FW-1;x++){if(fzRes(x,y)||(x<13&&y>=8&&y<=19))continue;if(x>=OF[0]-1&&x<=OF[0]+OLDC&&y>=OF[1]-1&&y<=OF[1]+OLDR)continue;if(x>=OM[0]-1&&x<=OM[0]+6&&y>=OM[1]-1&&y<=OM[1]+6)continue;
  const i=y*FW+x;if(L[i]&&Object.keys(L[i]).length)continue;if(rn()<.16){const r=rn();L[i]={dz:r<.55?'mato':r<.76?'pedra':r<.93?'galho':'toco'}}}}
function fzMig(h){if(h.fz8)return;if(!h.field)h.field={c:[]};const old=h.field.c||[],nc=[];
 for(let k=0;k<OLDC*OLDR;k++){const q=old[k];if(!q||!Object.keys(q).length)continue;nc[(OF[1]+(k/OLDC|0))*FW+OF[0]+k%OLDC]=q}
 h.field.c=nc;let n=0;for(const m of h.mach||[]){if(m.slot>=1000)continue;m.slot=1000+(OM[1]+(n/6|0)*2)*FW+OM[0]+n%6;n++}
 h.fz8={v:1,seed:(Math.random()*4294967296)>>>0,tut:0,old:n>0||nc.some(q=>q&&(q.t||q.cr||q.o))};fzDebris(h)}
const fzS=()=>{const h=hb();if(!h)return null;if(!h.fz8)safe(fzMig,h);return h.fz8};
HUB.day.unshift(()=>{fzS()});   // antes de fDay ler a lavoura
{const _ls=loadSlot;loadSlot=function(){const r=_ls.apply(this,arguments);if(r&&r.st==='ok')safe(fzS);return r}}
/* ---------- consultas ---------- */
const cellAt=i=>{const h=hb();return h&&h.field.c[i]};
const mAt8=i=>{const h=hb();if(!h)return null;for(const m of h.mach)if(m.slot===1000+i)return m;return null};
const tAt8=i=>{const h=hb();if(!h)return null;const k='z'+i;for(const t of h.trees)if(t.spot===k)return t;return null};
const blocks=i=>{const q=cellAt(i);return!!(q&&(q.dz||q.o||q.fe))||!!mAt8(i)||!!tAt8(i)};
const fzHere=()=>V6.scn==='garden'&&!!ARN.cur&&ARN.cur.id==='fazenda'&&!!hb();
function fzSolids(M){if(!hb()||!M.so0)return;fzS();for(let i=0;i<FW*FH;i++)M.so[i]=M.so0[i]||(blocks(i)?1:0)}
function fzSync(i){const C=curC();if(!C||!fzHere()||!C.M.so0)return;if(i==null){fzSolids(C.M);return}C.M.so[i]=C.M.so0[i]||(blocks(i)?1:0)}
/* ---------- a região ---------- */
const tl8=(c,a,fi,x,y)=>{const L=ATL.v8w&&ATL.v8w[a];if(!L)return false;const f=L[fi%L.length];c.drawImage(atl('v8w'),f[0],f[1],f[2],f[3],x,y,TL,TL);return true};
const binDraw=(c,q)=>{const x=q.x,y=q.y-4,h=hb();hshadow(c,x,y+4,24,6,.3);c.fillStyle='#6b4422';c.fillRect(x-20,y-26,40,30);c.fillStyle='#8a5a30';c.fillRect(x-20,y-26,40,4);c.fillStyle='#3a2414';c.fillRect(x-20,y-12,40,2);c.fillStyle='#ffd23d';c.fillRect(x-4,y-20,8,6);if(h&&Object.keys(h.ship).length){c.fillStyle='#ffd23d';c.fillRect(x+14,y-38+Math.sin(HUB.t*4)*2,6,8)}};
NF.hubDef('fazenda',{n:'Fazenda',cor:'#9be05a',out:1,music:'sh_bosque',amb:'bosque',gen:()=>{const M=mkMap(FW,FH,TK.GR),rn=arRng(40028);
 for(let k=0;k<12;k++){const e=rn()<.5,x=e?(rn()<.5?1+(rn()*2|0):FW-3+(rn()*2|0)):2+(rn()*(FW-4)|0),y=e?2+(rn()*(FH-4)|0):(rn()<.5?1+(rn()*2|0):FH-3+(rn()*2|0));mDisc(M,x,y,1+(rn()*2|0),1,TK.TG,rn,.5)}   // capim na beirada
 mRect(M,PATH[0],PATH[1],PATH[2],PATH[3],TK.PA);mDisc(M,POND[0],POND[1],POND[2],POND[3],TK.WA,rn,.25);
 edgeTrees(M,['oak','pine','fruit'],[[0,ENT[1],1,ENT[3]]],rn);M.exits.push([0,ENT[1],1,ENT[3],'jardim',0,0]);
 mObj(M,{k:'deco',x:(WELL[0]+.5)*TL,y:(WELL[1]+1)*TL-2,dr:(c,q)=>{hshadow(c,q.x,q.y-2,16,5,.3);if(W8z())v8img(c,'v8w','pf_well',0,Math.round(q.x),Math.round(q.y),GP,{sm:false})}});mSolid(M,WELL[0],WELL[1],1,1);
 mObj(M,{k:'deco',x:(BIN[0]+.5)*TL,y:(BIN[1]+1)*TL-2,dr:binDraw});mSolid(M,BIN[0],BIN[1],1,1);
 mObj(M,{k:'deco',x:(SIGN[0]+.5)*TL,y:(SIGN[1]+1)*TL-2,dr:(c,q)=>{if(W8z())v8img(c,'v8w','pf_signpost',0,Math.round(q.x),Math.round(q.y),GP,{sm:false})}});mSolid(M,SIGN[0],SIGN[1],1,1);
 olamp(M,2,11);olamp(M,2,16);
 M.spots.fish=[];for(let y=1;y<FH-1;y++)for(let x=1;x<FW-1;x++){if(mGet(M,x,y)===TK.WA||M.so[y*FW+x])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(d=>mGet(M,x+d[0],y+d[1])===TK.WA))M.spots.fish.push([x,y,'rio'])}
 M.so0=M.so.slice();fzSolids(M);return M}});
/* ---------- portão na cerca da direita do Jardim ---------- */
const fgPos=()=>{const B=AB(),o=gOff();return{x:B.x1,y:GY-o[1]}};
function fgCheck(){const P=fgPos();if(player.x>P.x-30&&Math.abs(player.y-P.y)<38){if(GL.inv){player.x=P.x-38;hudMsg('Invasão no jardim! Defenda antes de sair.','#ff5a5a');return}hubGo('fazenda',1,ENT[1]+1)}}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(V6.scn==='garden'&&ARN.cur&&ARN.cur.id==='jardim'&&!TRS.on&&inPlay())safe(fgCheck)}}
function fgDraw(c){if(!V6.D||!W8z())return;const P=fgPos(),o=gOff();c.save();c.imageSmoothingEnabled=false;
 for(let x=Math.floor((1190-o[0])/TL)*TL;x<P.x+TL*2;x+=TL)for(let k=-1;k<=0;k++)tl8(c,'td',((x/TL|0)+k)&1,x,P.y+k*TL);   // caminho de terra até o portão
 for(const s of[-1,1]){const y=P.y+s*44;hshadow(c,P.x-4,y+2,8,3,.3);c.fillStyle='#4a2e14';c.fillRect(P.x-9,y-30,10,32);c.fillStyle='#7a5230';c.fillRect(P.x-8,y-30,8,4);c.fillStyle='#2a1a0c';c.fillRect(P.x-9,y-2,10,2)}
 const bx=P.x-96,by=P.y-74;c.fillStyle='#4a2e14';c.fillRect(bx+40,by+14,4,24);c.fillStyle='#6b4422';c.fillRect(bx,by,84,18);c.fillStyle='#8a5a30';c.fillRect(bx,by,84,3);c.fillStyle='#3a2414';c.fillRect(bx,by+16,84,2);
 c.font="700 11px 'DVPixel',monospace";c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f2e7d0';c.fillText('FAZENDA ▸',bx+42,by+10);c.restore()}
{const _gd=ARX.jardim.draw;ARX.jardim.draw=function(c,A){_gd(c,A);safe(fgDraw,c)}}
{const _hg=hubGo;hubGo=function(id,tx,ty,o){if(id==='jardim'&&ARN.cur&&ARN.cur.id==='fazenda')o=Object.assign({},o||{},{at:'fazenda'});return _hg.call(this,id,tx,ty,o)};NF.hubGo=hubGo}
{const _tg=hubToGarden;hubToGarden=function(at){if(at!=='fazenda')return _tg.apply(this,arguments);_tg.call(this,'portao');const P=fgPos();player.x=P.x-48;player.y=P.y;player.angle=Math.PI;camUpd(0,true);if(GL.mascot){GL.mascot.x=player.x-30;GL.mascot.y=player.y+20}};NF.hubToGarden=hubToGarden}
/* objetos da lavoura e máquinas do pátio não aparecem mais no Jardim */
HUB.gst=(HUB.gst||[]).map(f=>function(L,add,P,ok){fzS();const n0=L.length;safe(f,L,add,P,ok);for(let k=L.length-1;k>=n0;k--){const id=String(L[k]&&L[k].id||'');if(/^(fo|mc)\d/.test(id))L.splice(k,1)}});
/* ---------- o ladrilho à frente do Nick e o que a AÇÃO faz nele ---------- */
const footI=()=>Math.floor((player.y+8)/TL)*FW+Math.floor(player.x/TL);
function fzTarget(){if(!fzHere())return-1;const a=player.angle,cx=Math.cos(a),sy=Math.sin(a);let x=Math.floor(player.x/TL),y=Math.floor((player.y+8)/TL);if(Math.abs(cx)>=Math.abs(sy))x+=cx>0?1:-1;else y+=sy>0?1:-1;
 if(x<1||y<1||x>=FW-1||y>=FH-1)return-1;return y*FW+x}
const DZ={mato:{n:'Cortar mato',t:'foice',hp:1,out:['fibra',1,1]},pedra:{n:'Quebrar pedra',t:'picareta',hp:2,out:['pedra',1,2]},galho:{n:'Rachar tronco',t:'machado',hp:2,out:['madeira',1,3]},toco:{n:'Arrancar toco',t:'machado',hp:5,out:['madeira',3,5]}};
const placeK=it=>it.obj&&MACH[it.obj]?'mach':it.obj&&OBJS[it.obj]?'obj':it.tree?'tree':it.fz==='cerca'?'fence':it.fz==='caminho'?'path':null;
function fzFarmable(i){const C=curC(),M=C&&C.M,x=i%FW,y=i/FW|0;return!!M&&!fzRes(x,y)&&!HSOLID.has(mGet(M,x,y))&&!(M.so0&&M.so0[i])}
function canPlace(pk,i,q){const x=i%FW,y=i/FW|0;if(q.dz||q.o||q.fe||q.cr||mAt8(i)||tAt8(i)||footI()===i)return false;if(pk==='path')return!q.pa;
 if(pk==='tree'){if(q.pa)return false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const j=(y+dy)*FW+x+dx,r=cellAt(j);if(tAt8(j)||mAt8(j)||(r&&(r.o||r.fe)))return false}}return true}
function placeWhy(pk,i,q){if(q.cr)return'Tem uma planta aqui';if(footI()===i)return'O Nick está em cima';if(pk==='tree')return'Árvore precisa dos 8 ladrilhos em volta livres de máquinas, cercas e outras árvores';return'Ladrilho ocupado'}
function fzInfo(i){if(i<0||!fzFarmable(i))return null;const h=hb(),q=cellAt(i)||{},mc=mAt8(i),tr=tAt8(i),a=h.act,it=a&&ITM[a]&&inv.has(a)?ITM[a]:null,pk=it?placeK(it):null;
 if(q.dz){const D=DZ[q.dz];return{n:D.n+' ('+tName(D.t)+')',fn:()=>hitDeb(i)}}
 if(mc)return{n:mLabel(1000+i),fn:()=>{mAct(1000+i);fzSync(i)}};
 if(tr)return treeInfo(i,tr);
 if(q.o)return{n:(OBJS[q.o]?OBJS[q.o].n:'Objeto')+' · recolher',fn:()=>{fAct(i);fzSync(i)}};
 if(q.fe)return{n:'Cerca · recolher',fn:()=>{q.fe=0;inv.add('cerca8',1);sfx('key');fzSync(i);saveSoon('')}};
 if(pk){const ok=canPlace(pk,i,q);return{place:pk,ok,it,n:ok?'Colocar: '+it.n:placeWhy(pk,i,q),fn:ok?()=>placeIt(pk,a,it,i):()=>hudMsg(placeWhy(pk,i,q),'#ffb36b')}}
 if(q.pa)return{n:'Caminho · recolher',fn:()=>{q.pa=0;inv.add('caminho8',1);sfx('key');saveSoon('')}};
 if(!q.t)return snowing()?{n:'Terra congelada'}:{n:'Arar',fn:()=>till(i)};
 return{n:fLabel(i),fn:()=>{fAct(i);fzSync(i)}}}
/* ---------- ações ---------- */
function placeIt(pk,a,it,i){if(!inv.take(a,1))return;const h=hb(),q=fCell(i),p=fPos(i);
 if(pk==='mach'){h.mach.push({slot:1000+i,k:it.obj});q.t=0;emit('prod:place',{k:it.obj})}
 else if(pk==='obj'){q.o=it.obj;emit('farm:place',{o:it.obj})}
 else if(pk==='tree'){h.trees.push({spot:'z'+i,k:it.tree,age:0,fr:0});q.t=0;emit('farm:tree',{k:it.tree})}
 else if(pk==='fence'){q.fe=1;q.t=0}else if(pk==='path'){q.pa=1;q.t=0}
 sfx(pk==='tree'?'plant':'craft');NF.burst(p[0],p[1],it.c||'#ffffff',10,{speed:100});fzSync(i);saveSoon('');if(!inv.has(a)){h.act=null;hudMsg('Acabou: '+it.n,'#ffb36b')}}
const tillable=j=>{if(!fzFarmable(j))return false;const q=cellAt(j);if(q&&(q.t||q.dz||q.o||q.fe||q.pa||q.cr))return false;return!mAt8(j)&&!tAt8(j)};
function till(i){if(snowing()){hudMsg('A neve congelou a terra. Espere parar de nevar.','#bff0ff');return}const h=hb(),n=1+(h.tool.enxada|0),x0=i%FW,y0=i/FW|0,cand=[];let k=0;
 for(let y=Math.max(1,y0-2);y<=Math.min(FH-2,y0+2);y++)for(let x=Math.max(1,x0-2);x<=Math.min(FW-2,x0+2);x++)cand.push([y*FW+x,Math.hypot(x-x0,y-y0)]);
 cand.sort((a,b)=>a[1]-b[1]);for(const[j]of cand){if(k>=n)break;if(!tillable(j))continue;fCell(j).t=1;k++}
 if(k){sfx('step');NF.mat&&NF.mat('terra',1.1);const p=fPos(i);NF.burst(p[0],p[1],'#6a4a2a',10,{speed:90});emit('farm:till',{n:k});saveSoon('')}}
function hitDeb(i){const h=hb(),q=fCell(i),D=DZ[q.dz];if(!D)return;q.dh=(q.dh|0)+1+(h.tool[D.t]|0);const p=fPos(i);
 sfx('hit');NF.mat&&NF.mat(D.t==='picareta'?'pedra':D.t==='foice'?'grama':'madeira',1.2);NF.burst(p[0],p[1]-6,D.t==='picareta'?'#9aa0aa':D.t==='foice'?'#5a9a3a':'#7a5a3a',8,{speed:100});
 if(q.dh<D.hp){NF.shake&&NF.shake(1);return}
 const o=D.out;inv.add(o[0],o[1]+Math.floor(rd()*(o[2]-o[1]+1)));if(q.dz==='pedra'&&rd()<.1)inv.add('m_cobre',1);
 if(q.dz==='mato'&&rd()<.05){const L=Object.keys(CROPS).filter(k=>cropOK(k)&&ITM['se_'+k]);if(L.length){const s=L[rd()*L.length|0];inv.add('se_'+s,1);hudMsg('Achou: '+ITM['se_'+s].n,'#7dff9a')}}
 delete q.dz;delete q.dh;h.stats.forage=(h.stats.forage|0)+1;fzSync(i);saveSoon('')}
function treeInfo(i,T){const TR=TREES[T.k];if(T.fr>0)return{n:'Colher: '+T.fr+' '+ITM[TR.fr].n,fn:()=>{orchAct('z'+i);fzSync(i)}};
 return{n:TR.n+(T.age<10?' · '+(10-T.age)+' dias para frutos':' · frutos no '+({P:'primavera',V:'verão',O:'outono',I:'inverno'})[TR.s]),fn:()=>treePanel(i,T)}}
function treePanel(i,T){const TR=TREES[T.k],left=10-T.age;pOpen(TR.n,`<div class=v6card><p>${T.age<10?'Faltam '+left+' dia'+(left>1?'s':'')+' para dar frutos.':'Dá frutos no '+({P:'primavera',V:'verão',O:'outono',I:'inverno'})[TR.s]+'.'}</p></div><button data-a=ok>OK</button><button class=v6b2 data-a=cut>CORTAR A ÁRVORE</button>`,
 {ok:pClose,cut:()=>{const h=hb();h.trees=h.trees.filter(t=>t!==T);inv.add('madeira',T.age>=10?6:1);sfx('hit');pClose();fzSync(i);saveSoon('')}},{c:'#7dff9a'})}
function refill(){const h=hb();if(h.water>=wcap()){hudMsg('Regador já está cheio','#7fe0ff');return}h.water=wcap();sfx('water');NF.mat&&NF.mat('agua',1.2);hudMsg('Regador cheio: '+h.water,'#7fe0ff')}
{const _mt=mTake;mTake=function(i){const r=_mt.apply(this,arguments);if(i>=1000)fzSync(i-1000);return r}}
HUB.ints.push((L,C)=>{if(!C||!fzHere())return;fzS();
 L.push({x:(WELL[0]+.5)*TL,y:(WELL[1]+1)*TL,r:46,get n(){return'Poço: encher o regador ('+(hb().water|0)+'/'+wcap()+')'},fn:refill,lh:62});
 L.push({x:(BIN[0]+.5)*TL,y:(BIN[1]+1)*TL,r:46,get n(){const n=Object.values(hb().ship).reduce((a,b)=>a+b,0);return'Caixa de envio'+(n?' · '+n+' itens':'')},fn:shipPanel,lh:56});
 const f=fzInfo(fzTarget());if(f&&f.n)L.push({x:player.x+Math.cos(player.angle)*10,y:player.y+Math.sin(player.angle)*10,r:30,n:f.n,fn:()=>{const g=fzInfo(fzTarget());if(g&&g.fn)g.fn()},lh:44})});
/* ---------- desenho ---------- */
const WEED=['..o.....o..','.olo...olo.','.olmo.omlo.','..omlolmo..','o.ommlmmo.o','oloommmolLo','.olmmmmmlo.','..ommmmmo..','...ooooo...'],WSP={};
function weedSpr(s,v){const k=s+'_'+v;if(WSP[k])return WSP[k];const C=s===2?{o:'#3d2e10',m:'#9a7a28',l:'#d8b440',L:'#fff0a0'}:s===3?{o:'#3a4450',m:'#9aa6b4',l:'#dfe7ef',L:'#ffffff'}:{o:'#1f3d16',m:'#3e8a2c',l:'#8fd14f',L:'#e8ff9a'};
 const cv=document.createElement('canvas');cv.width=11;cv.height=9;const g=cv.getContext('2d');WEED.forEach((r,y)=>{for(let x=0;x<11;x++){const ch=r[v?10-x:x];if(ch!=='.'){g.fillStyle=C[ch];g.fillRect(x,y,1,1)}}});return WSP[k]=cv}
function debDraw(c,k,cx,fy,i){if(k==='mato'){hshadow(c,cx,fy-1,11,3,.22);c.drawImage(weedSpr(hSeason(),i&1),Math.round(cx-11),Math.round(fy-18),22,18);return}
 if(!W8z())return;v8img(c,'v8w',k==='pedra'?'pf_rock':k==='galho'?'pf_log':'pf_stump',0,Math.round(cx),Math.round(fy),GP,{sm:false})}
function fenceDraw(c,x,y,L){if(!W8z())return;const X=x*TL,Y=y*TL,f=a=>ATL.v8w[a]&&ATL.v8w[a][0],im=atl('v8w'),q=j=>{const r=L[j];return!!(r&&r.fe)},l=q(y*FW+x-1),r=q(y*FW+x+1),u=q((y-1)*FW+x),d=q((y+1)*FW+x);
 const H=f('fh'),V=f('fv'),P=f('fp');if(V&&u)c.drawImage(im,V[0],V[1],16,8,X,Y,TL,16);if(V&&d)c.drawImage(im,V[0],V[1]+8,16,8,X,Y+16,TL,16);
 if(H&&l)c.drawImage(im,H[0],H[1],8,16,X,Y,16,TL);if(H&&r)c.drawImage(im,H[0]+8,H[1],8,16,X+16,Y,16,TL);if(P&&!(l&&r&&!u&&!d)&&!(u&&d&&!l&&!r))c.drawImage(im,P[0],P[1],16,16,X,Y,TL,TL)}
function machDraw(c,m,x,y,t){const M=MACH[m.k];if(!M)return;const busy=m.inp&&m.rt>hT(),rdy=m.inp&&m.rt<=hT();hshadow(c,x,y,16,5,.3);c.drawImage(mSpr(m.k),Math.round(x-18),Math.round(y-44),36,44);
 if(busy&&S.amb!==false){for(let k=0;k<2;k++){const q=(t*.6+k/2)%1;c.globalAlpha=(1-q)*.3;c.fillStyle='#cfd6de';c.beginPath();c.arc(x+Math.sin(t+k)*4,y-46-q*26,3+q*6,0,PI2);c.fill()}c.globalAlpha=1}
 if(rdy){const it=ITM[mOut(M,m.inp)];c.fillStyle='#000a';c.fillRect(x-9,y-66+Math.sin(t*4)*2,18,16);c.fillStyle=it?it.c:'#fff';c.fillRect(x-6,y-63+Math.sin(t*4)*2,12,10)}}
HUB.draw0.push((c,C)=>{if(!fzHere()||!W8z())return;const L=hb().field.c,v=vwR(),x0=Math.max(1,Math.floor(v.x0/TL)),x1=Math.min(FW-2,Math.floor(v.x1/TL)),y0=Math.max(1,Math.floor(v.y0/TL)),y1=Math.min(FH-2,Math.floor(v.y1/TL)),sn=snowing(),wt=wet();
 c.save();c.imageSmoothingEnabled=false;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const q=L[y*FW+x];if(!q)continue;const X=x*TL,Y=y*TL;
  if(q.pa){tl8(c,'tc',(x*7+y*3)%3,X,Y);continue}if(!q.t)continue;tl8(c,(q.w||wt)?'sl_tw':'sl_td',0,X,Y);
  if(q.f){const it=ITM[{b:'adubo_b',q:'adubo_q',r:'adubo_r',a:'adubo_a'}[q.f]];c.fillStyle=it?it.c:'#fff';c.fillRect(X+3,Y+3,4,4)}if(sn){c.globalAlpha=.7;c.fillStyle='#dfe8f0';c.fillRect(X+1,Y+1,TL-2,TL-2);c.globalAlpha=1}}c.restore()});
function fzDrawObjs(c,front){const h=hb(),L=h.field.c,v=vwR(),x0=Math.max(1,Math.floor(v.x0/TL)-1),x1=Math.min(FW-2,Math.floor(v.x1/TL)+1),y0=Math.max(1,Math.floor(v.y0/TL)),y1=Math.min(FH-2,Math.floor(v.y1/TL)+3),t=HUB.t,MM={},TT={};
 for(const m of h.mach)if(m.slot>=1000)MM[m.slot-1000]=m;for(const T of h.trees)if(typeof T.spot==='string'&&T.spot[0]==='z')TT[+T.spot.slice(1)]=T;
 c.save();c.imageSmoothingEnabled=false;
 for(let y=y0;y<=y1;y++){if((((y+1)*TL-2)>=player.y)!==front)continue;for(let x=x0;x<=x1;x++){const i=y*FW+x,q=L[i],m=MM[i],T=TT[i];if(!q&&!m&&!T)continue;const X=x*TL,Y=y*TL,cx=X+TL/2;
  if(q){if(q.dz)debDraw(c,q.dz,cx,Y+TL-2,i);
   if(q.cr){const Cc=CROPS[q.cr];if(Cc){const st=q.d>=Cc.g?3:Math.min(2,Math.floor(q.d/Cc.g*3));c.drawImage(cropSpr(q.cr,st,q.dead),Math.round(cx-16),Math.round(Y+TL-36),32,36);if(st>=3&&!q.dead&&S.particles!==false){c.globalAlpha=.25+.15*Math.sin(t*4+i);c.fillStyle='#ffd23d';c.fillRect(cx-2,Y-4,4,4);c.globalAlpha=1}}}
   if(q.fe)fenceDraw(c,x,y,L);if(q.o&&OBJS[q.o])c.drawImage(objSpr(q.o),Math.round(cx-16),Math.round(Y-20),32,48)}
  if(m)machDraw(c,m,cx,Y+TL-2,t);
  if(T&&TREES[T.k]){hshadow(c,cx+3,Y+TL-6,T.age>=10?26:12,7,.3);c.drawImage(treeSpr(T.k,T.age,T.fr),Math.round(cx-28),Math.round(Y+TL-82),56,80)}}}
 c.restore()}
function ghost(c,f,x,y){const cx=x+TL/2,it=f.it;if(f.place==='mach')c.drawImage(mSpr(it.obj),Math.round(cx-18),Math.round(y+TL-46),36,44);else if(f.place==='obj')c.drawImage(objSpr(it.obj),Math.round(cx-16),Math.round(y-20),32,48);
 else if(f.place==='tree'&&TREES[it.tree])c.drawImage(treeSpr(it.tree,0,0),Math.round(cx-28),Math.round(y+TL-82),56,80);else if(f.place==='fence')tl8(c,'fp',0,x,y);else if(f.place==='path')tl8(c,'tc',0,x,y)}
function fzDrawTarget(c){if(!inPlay()||(NF.cine8&&NF.cine8.on()))return;const i=fzTarget(),f=fzInfo(i);if(!f)return;const x=(i%FW)*TL,y=(i/FW|0)*TL;c.save();c.imageSmoothingEnabled=false;
 if(f.place&&f.ok&&W8z()){c.globalAlpha=.55;ghost(c,f,x,y);c.globalAlpha=1}c.strokeStyle=f.place?(f.ok?'#7dff9a':'#ff5a5a'):'#ffd23d';c.lineWidth=2;c.globalAlpha=.65+.3*Math.sin(HUB.t*6);c.strokeRect(x+2,y+2,TL-4,TL-4);c.restore()}
HUB.draw1.push((c,C,front)=>{if(!fzHere())return;safe(fzDrawObjs,c,front);if(front)safe(fzDrawTarget,c)});
/* ---------- virada de dia: mato volta a crescer devagar ---------- */
function weeds(h,day){const L=h.field.c;let n=0;for(let i=0;i<FW*FH;i++){const q=L[i];if(q&&q.dz==='mato')n++}if(n>=36)return;const rn=arRng(((h.fz8.seed^Math.imul(day+1,2654435761))>>>0)||7);
 for(let k=0;k<8&&n<36;k++){const x=1+(rn()*(FW-2)|0),y=1+(rn()*(FH-2)|0),i=y*FW+x;if(fzRes(x,y))continue;const q=L[i];if((q&&(q.t||q.o||q.pa||q.fe||q.dz||q.cr))||mAt8(i)||tAt8(i))continue;if(rn()<.3){(L[i]||(L[i]={})).dz='mato';n++}}}
HUB.day.push((day,last)=>{const h=hb();if(!h||!h.fz8)return;safe(weeds,h,day);if(last)fzSync()});
NF.on('hub:enter',e=>{if(!e||e.id!=='fazenda')return;fzSync();const h=hb(),Z=fzS();if(!Z||Z.tut)return;Z.tut=1;saveSoon('');
 setTimeout(()=>{if(!fzHere()||!NF.cine8)return;const L=[{t:3.8,look:[17*TL,10*TL],cap:'A Fazenda: limpe o mato, are a terra e plante em qualquer ladrilho.'}];
  if(Z.old)L.push({t:3.4,look:[(OF[0]+5)*TL,(OF[1]+3)*TL],cap:'A lavoura antiga e as máquinas do pátio vieram para cá, do jeito que estavam.'});
  L.push({t:4,look:[(WELL[0]+.5)*TL,WELL[1]*TL],cap:'O poço enche o regador. No item ativo (botão ITEM ou tecla R): sementes, máquinas, aspersores, mudas, cercas e caminhos.'},
   {t:3.6,look:()=>[player.x,player.y],cap:'Quadrado verde: cabe. Vermelho: não cabe. AÇÃO em algo colocado usa ou recolhe.'});NF.cine8.play(L,null)},1100)});
/* ---------- item ativo na fazenda: tudo que dá para colocar, e cerca/caminho na hora ---------- */
{const _pk=pickActive;pickActive=function(){if(!fzHere())return _pk.apply(this,arguments);const D=V6.D,h=hb(),res=Object.keys(D.res).filter(k=>D.res[k]>0&&ITM[k]);
 const G=[['Sementes da estação',k=>ITM[k].crop&&cropOK(ITM[k].crop)],['Sementes de outras estações',k=>ITM[k].crop&&!cropOK(ITM[k].crop)],['Mudas (árvores frutíferas)',k=>ITM[k].tree],['Adubos',k=>ITM[k].fert],['Máquinas',k=>ITM[k].obj&&MACH[ITM[k].obj]],['Aspersores e objetos',k=>ITM[k].obj&&OBJS[ITM[k].obj]],['Cercas e caminhos',k=>ITM[k].fz]];
 const body=G.map(g=>{const L=res.filter(g[1]);return L.length?`<div class=v6t>${g[0]}</div><div class=v6g>${L.map(k=>`<button class="v6i${h.act===k?' sel':''}" data-a=pk data-v=${k} title="${esc(ITM[k].n)}" aria-label="${esc(ITM[k].n)}">${icon(k)}<span class=q>${D.res[k]}</span></button>`).join('')}</div>`:''}).join('')||'<p class=v6s>Nada para a fazenda ainda. Sementes no Armazém da Cidade; máquinas, aspersores e mudas na oficina e na Carpintaria.</p>';
 const mk=(k,m,n)=>`<div class=v6r><div><b>${esc(ITM[k].n)} ×5</b><small>5 ${n} · você tem ${inv.cnt(m)}</small></div><button data-a=mk data-v=${k} ${inv.has(m,5)?'':'disabled'}>FAZER</button></div>`;
 pOpen('Item ativo',`<p class=v6s>A AÇÃO usa o item ativo no ladrilho à frente do Nick (plantar, adubar, colocar). Limpar, arar, regar e colher não precisam de item.</p>${body}<div class=v6t>Fazer agora</div>${mk('cerca8','madeira','madeira')}${mk('caminho8','pedra','pedra')}${h.act?'<button class=v6b2 data-a=nada>NENHUM</button>':''}`,
  {pk:k=>{h.act=k;sfx('key');pClose();hudMsg('Ativo: '+ITM[k].n,'#7dff9a')},nada:()=>{h.act=null;pClose()},
   mk:k=>{const m=k==='cerca8'?'madeira':'pedra';if(!inv.has(m,5))return;inv.take(m,5);inv.add(k,5);h.act=k;sfx('craft');pClose();hudMsg('+5 '+ITM[k].n+' (ativo)','#7dff9a');saveSoon('')}},{c:'#9be05a'})};NF.pickActive=pickActive}
/* ---------- itens, receitas e textos ---------- */
ITM.cerca8={t:'res',w:.1,n:'Cerca de madeira',cat:'obj',r:'c',ic:'box',c:'#9a6a3a',p:0,d:'Fazenda: coloque em qualquer ladrilho livre; as peças vizinhas se emendam.',fz:'cerca'};
ITM.caminho8={t:'res',w:.1,n:'Caminho de pedra',cat:'obj',r:'c',ic:'box',c:'#a8aeb8',p:0,d:'Fazenda: piso de pedra. Nada cresce em cima; máquinas e cercas cabem.',fz:'caminho'};
RC.push({id:'f8_cerca',t:'faz',out:{cerca8:5},cost:{madeira:5},c:()=>1},{id:'f8_caminho',t:'faz',out:{caminho8:5},cost:{pedra:5},c:()=>1});
for(const k of Object.keys(MACH).concat(Object.keys(OBJS))){const it=ITM['o_'+k];if(it&&it.d)it.d=it.d.replace('Coloque no jardim.','Coloque em qualquer ladrilho livre da Fazenda.')}
if(MAIN[0])MAIN[0].d='Plante uma semente na Fazenda (portão na cerca da direita do Jardim) e colha. Sementes no Armazém do Augusto, na Cidade.';
/* a melhoria da casa dava +6 lugares no pátio de máquinas; sem pátio, vira uma cisterna no porão */
if(BLDS.casa&&BLDS.casa.nv)BLDS.casa.nv[1]='Porão com cisterna: o regador amanhece cheio';
HUB.day.push(()=>{const h=hb();if(h&&bLv('casa')>=2)h.water=wcap()});
NF.farm8={FW,FH,info:i=>fzInfo(i),target:fzTarget,state:fzS,sync:fzSync,gate:fgPos};
}
