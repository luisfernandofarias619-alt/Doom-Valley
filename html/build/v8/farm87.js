/* ===== v8.7 · FAZENDA MAIS PARECIDA COM STARDEW =====
   Pedidos do criador (duas mensagens desta rodada):
   - Canteiros e covas do pomar saem; as sementes dimensionais vão na terra arada da grade com as regras de sempre (rega,
     adubo, mutação por vizinhos, noite, clima e raio, colheita, luz, cura e mordida). Quem tinha planta nos canteiros
     encontra ela no mesmo lugar, já na terra arada (farm8.js).
   - Arar a fazenda inteira: só o lago e o corpo das construções ficam de fora (caminho também ara).
   - Estufa é construção da Carpintaria (comprada): lá dentro qualquer semente cresce em qualquer estação.
   - Sem rega automática (o Bit não rega mais; a cisterna da casa virou espaço no baú).
   - Tudo da fazenda à venda: estruturas e máquinas na Carpintaria, mudas no Armazém, armas e armaduras na Ferraria
     (também continuam sendo feitas na oficina).
   - Mala (save) e baú foram para dentro da casa do Nick.
   - Árvore da Memória: árvore do Cainos (Pixel Art Top Down Basic), com tons por estação e um fruto por chefe vencido.
   - Portal: Ice Portal animado do Frostmere Depths. Churrasqueira: fogueira de pedras com grelha (fogo do Gigapack).
   - Caminho central da fazenda vai para a cidade; o museu fica no fim do caminho lateral.
   - O Deserto sai da fazenda, pelo arco da borda oeste; ao sul da cidade agora fica o Cemitério Velho.
   - Lago com colisão (o Nick não anda mais na água). */
{
const F8=NF.farm8,FW=F8.FW,FH=F8.FH;
const ghOn=()=>!!(V6.D&&V6.D.prog&&V6.D.prog.unl&&(V6.D.prog.unl.estufa||(hb()&&bLv('estufa')>=1)));
const bonOK7=()=>!NF.furnOld&&!!(ATL.x_bon&&atl('x_bon'));
const TREE_AT=[740,800],GATE_AT=[900,420];   // absoluto (coordenadas do jardim de 1800 px)
const cellC=i=>{const o=F8.origin();return[o[0]+(i%FW)*TL+TL/2,o[1]+(i/FW|0)*TL+TL/2]};

/* ---------- estufa: ladrilhos da grade onde ficavam os canteiros ---------- */
const GH={x:52,y:16,w:11,h:6};
const ghHas=i=>{const x=i%FW,y=i/FW|0;return x>=GH.x&&x<GH.x+GH.w&&y>=GH.y&&y<GH.y+GH.h};
const ghAbs=()=>[F8.FX0+GH.x*TL,F8.FY0+GH.y*TL,F8.FX0+(GH.x+GH.w)*TL,F8.FY0+(GH.y+GH.h)*TL];
const inGHabs=(ax,ay)=>{const r=ghAbs();return ax>=r[0]&&ax<r[2]&&ay>=r[1]&&ay<r[3]};
const ghCells=()=>{const L=[];for(let y=GH.y;y<GH.y+GH.h;y++)for(let x=GH.x;x<GH.x+GH.w;x++)L.push(y*FW+x);return L};
F8.noWeed=i=>ghOn()&&ghHas(i);
function k7GhClear(){const h=hb();if(!h||!h.field)return;for(const i of ghCells()){const q=h.field.c[i];if(q&&q.dz){delete q.dz;delete q.dh}}}

/* ---------- arar a fazenda inteira: só o lago, o corpo das construções e a passagem do portal ficam de fora ---------- */
F8.res.push((R,mark,gx,gy)=>{const o=gOff();
 /* copa da Árvore da Memória e a pedra do portal: nada nasce nem se coloca embaixo (senão aparece por cima do desenho) */
 const clr=(ax0,ay0,ax1,ay1)=>{mark(ax0-o[0],ay0-o[1],ax1-o[0],ay1-o[1]);const h=hb();if(!h||!h.field)return;const c0=Math.floor((ax0-o[0]-gx)/TL),c1=Math.floor((ax1-o[0]-gx)/TL),r0=Math.floor((ay0-o[1]-gy)/TL),r1=Math.floor((ay1-o[1]-gy)/TL);
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){if(c<0||r<0||c>=FW||r>=FH)continue;const q=h.field.c[r*FW+c];if(q&&q.dz){delete q.dz;delete q.dh}}};
 clr(TREE_AT[0]-50,TREE_AT[1]-130,TREE_AT[0]+50,TREE_AT[1]+12);clr(GATE_AT[0]-50,GATE_AT[1]-112,GATE_AT[0]+50,GATE_AT[1]+12);
 if(gIn(240,1150,0)){const lx=240-o[0],ly=1150-o[1];for(let y=-76;y<=76;y+=8)for(let x=-116;x<=116;x+=8)if((x*x)/(116*116)+(y*y)/(76*76)<=1)mark(lx+x-1,ly+y-1,lx+x+1,ly+y+1)}});

/* ---------- estruturas: tira canteiros, covas, capim, mala e baú (foram para dentro de casa); desenhos novos ---------- */
const MUS_AT=[650,1300],WEST_Y=760;
HUB.gst.splice(Math.max(0,HUB.gst.length-1),0,(L,add,P,ok)=>{
 for(let k=L.length-1;k>=0;k--){const id=String(L[k]&&L[k].id||'');if(/^(po|bed|gr)\d+$/.test(id)||id==='estufa'||id==='maleta'||id==='bau')L.splice(k,1)}
 for(const s of L){switch(s.id){
  case'arvore':{const p=P(TREE_AT[0],TREE_AT[1]);s.x=p[0];s.y=p[1];s.r=18;s.iy=30;s.ir=60;s.dr=k7TreeDr;s.top=k7TreeTop;break}
  case'portal':if(ATL.v8fl){s.hw=46;s.hh=10;s.iy=24;s.ir=64;s.lh=40;s.dr=k7PortalDr;s.top=k7PortalTop}break;
  case'churras':s.dr=k7FireDr;s.hw=24;s.hh=10;break;
  case'museu':{const p=P(MUS_AT[0],MUS_AT[1]);s.x=p[0];s.y=p[1];break}
  case'envio':{const d0=s.dr;s.dr=(c,q)=>{if(!bonOK7())return d0(c,q);k7Chest(c,q,'bau2');if(Object.keys(hb().ship||{}).length)k7Coin(c,q.x+16,q.y-44+Math.sin(GL.t*4)*2)};break}}}
 /* lago: não dá mais para andar na água */
 if(ok(240,1150)){const p=P(240,1150);for(const[dx,dy,r]of[[0,0,62],[-52,4,48],[52,4,48],[-26,-26,40],[26,-26,40]])L.push({id:'lago_c',x:p[0]+dx,y:p[1]+dy,k:'fzb',r,solid:1,fzFree:1,cond:()=>false,dr:()=>{}})}
 /* saída oeste: arco de pedra para o Deserto */
 {const B=AB(),o=gOff(),y=WEST_Y-o[1];L.push({id:'arco_oeste',x:B.x0+40,y,k:'g',solid:0,fzFree:1,dr:k7ArchDr,n:'Deserto (saída oeste)',ix:10,iy:0,ir:50,fn:()=>{hubGo('deserto',53,19)}})}
 if(ghOn())k7GhStructs(L)});

/* ====================== plantas dimensionais na grade ====================== */
const ST8=['broto','crescendo','botão','madura'];
function k7PlMut(pl,i){const p=pl.p,f=pl.f,G=V6.D.garden,L=hb().field.c,x=i%FW,y=i/FW|0,r=rd(),z=pl.zap,night=GL.night>.5,wx=G.wx;
 const nb8=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>{const X=x+d[0],Y=y+d[1];return X>=0&&Y>=0&&X<FW&&Y<FH?L[Y*FW+X]:null}).filter(q=>q&&q.pl),near=s=>nb8.some(q=>q.pl.p===s);
 if(p==='neon'){if(f==='sangue'&&r<.55)return'carnivora';if((f==='fragmento'||z)&&r<.5)return'dimensional';if(near('brasa')&&r<.45)return'luminosa'}
 if(p==='ferro'){if(f==='folha'&&r<.4)return'medicinal';if(f==='cinza'&&r<.5)return'blindada';if(f==='fragmento'&&r<.45)return'prisma'}
 if(p==='eco'){if(f==='fragmento'&&V6.D.prog.bosses.espelho&&r<.5)return'reflexo';if(night&&r<.4)return'cantante'}
 if(p==='brasa'){if(f==='cinza'&&r<.5)return'cinzenta';if(z&&r<.6)return'vulcanica'}
 if(p==='anom'){if(f&&(wx==='neblina'||night)&&r<.6)return'dobra'}
 return null}
function k7PlGrow(q,i,amt){const pl=q.pl;if(!pl||!PLT[pl.p]||pl.s>=3)return;if(!q.w&&!wet())return;pl.g=(pl.g||0)+amt;
 while(pl.g>=1&&pl.s<3){pl.g-=1;pl.s=(pl.s|0)+1;q.w=0;if(pl.s>=3){pl.g=0;pl.m=k7PlMut(pl,i);if(pl.m){sfx('mut');const M=PLT[pl.p].muts[pl.m];hudMsg('Mutação: '+M.n,M.c);const k=pl.p+':'+pl.m;if(!V6.D.prog.plants[k]){V6.D.prog.plants[k]=1;V6.D.prog.muts++;emit('plant:mut',{k})}}}}}
function k7PlSow(i,a,it){const q=fCell(i);if(!inv.take(a,1))return;q.pl={p:it.pl,s:0,g:0,f:null,m:null,zap:0};const p=cellC(i);sfx('plant');NF.mat&&NF.mat('terra',1.1);NF.burst(p[0],p[1],'#7dff9a',10,{speed:100});emit('plant:sow',{p:it.pl});saveSoon('plantio');
 if(!inv.has(a)){hb().act=null;hudMsg('Acabou: '+it.n,'#ffb36b')}}
function k7Water(i){const h=hb();if(h.water<1){hudMsg('Regador vazio: encha no poço ou na bica','#7fe0ff');return}const n=1+(h.tool.regador|0),x0=i%FW,y0=i/FW|0,L=h.field.c,cand=[];
 for(let y=Math.max(0,y0-2);y<=Math.min(FH-1,y0+2);y++)for(let x=Math.max(0,x0-2);x<=Math.min(FW-1,x0+2);x++){const j=y*FW+x,q=L[j];if(q&&!q.w&&((q.cr&&!q.dead)||(q.pl&&q.pl.s<3)))cand.push([j,Math.hypot(x-x0,y-y0)])}
 cand.sort((a,b)=>a[1]-b[1]);let k=0;for(const[j]of cand){if(k>=n||h.water<1)break;L[j].w=1;h.water--;k++}const p=cellC(i);sfx('water');NF.mat&&NF.mat('agua',1.2);NF.burst(p[0],p[1]-6,'#7fe0ff',12,{speed:110});emit('farm:water',{n:k})}
function k7PlHarvest(i){const q=F8.cellAt(i);if(!q||!q.pl)return;const pl=q.pl,P=PLT[pl.p];if(!P||pl.s<3)return;const M=pl.m?P.muts[pl.m]:null,y=(M||P).y,got={},[px,py]=cellC(i),D=V6.D;
 for(const k in y){const n=y[k][0]+Math.floor(rd()*(y[k][1]-y[k][0]+1));if(inv.add(k,n))got[k]=n}
 if(rd()<.45){const sd='s_'+pl.p;if(ITM[sd]&&inv.add(sd,1))got[sd]=1}
 D.prog.harvest++;D.prog.plants[pl.p]=1;
 if(pl.m==='vulcanica'){NF.burst(px,py,'#ffd23d',30,{speed:360});NF.addEffect('ripple',{x:px,y:py,r:10,grow:120,color:'#ff8a3d',power:1,duration:.4});NF.shake(6);sfx('boom');const a=Math.atan2(player.y-py,player.x-px);player.x+=Math.cos(a)*70;player.y+=Math.sin(a)*70}
 sfx('harvest');NF.burst(px,py-8,M?M.c:P.c,16,{speed:200});const keep={m:pl.m,p:pl.p};delete q.pl;q.w=0;if(keep.m==='cantante')D.garden.sing=(D.garden.sing|0)+1;
 emit('plant:harvest',{p:keep.p,m:keep.m});hudMsg('Colheita: '+Object.keys(got).map(k=>got[k]+' '+ITM[k].n).join(', '),'#7dff9a');saveSoon('colheita')}
function k7PlPanel(i){const q=F8.cellAt(i);if(!q||!q.pl)return;const pl=q.pl,P=PLT[pl.p],M=pl.m?P.muts[pl.m]:null,ferts=['folha','cinza','sangue','fragmento'].filter(k=>inv.has(k));
 pOpen(M?M.n:P.n,`${tip('bed8','Plantas dimensionais: regue e colha. Adubos diferentes, vizinhas, clima, noite e raio causam mutações. Chuva, aspersor e o Bit também regam.')}<p>${esc(M?M.d:'Estágio: '+ST8[pl.s|0]+'.')}</p><div class=v6bar><i style="width:${((pl.s|0)+(pl.g||0))/3*100}%"></i></div>
 <small class=v6s>${pl.s>=3?'Pronta para colher.':q.w||wet()?'Regada: cresce enquanto você estiver na fazenda e a cada dia.':'Precisa de água (regador).'}${pl.f?' · adubo: '+esc(ITM[pl.f].n):''}${pl.zap?' · atingida por raio':''}</small>
 ${pl.s<3&&!pl.f?ferts.map(k=>`<button class=v6b2 data-a=adubo data-v=${k}>ADUBAR: ${esc(ITM[k].n)}</button>`).join(''):''}${pl.s>=3?'<button data-a=colher>COLHER</button>':'<button data-a=ok>OK</button>'}<button class=v6b2 data-a=arr>ARRANCAR</button>`,
 {adubo:k=>{if(!inv.take(k,1))return;pl.f=k;sfx('plant');saveSoon('');k7PlPanel(i)},colher:()=>{pClose();k7PlHarvest(i)},ok:pClose,
  arr:()=>{pOpen('Arrancar a planta',`<div class=v6warn>A planta e o adubo se perdem.</div><button class=v6bd data-a=sim>ARRANCAR</button><button class=v6b2 data-a=nao>CANCELAR</button>`,{sim:()=>{delete q.pl;q.w=0;pClose();saveSoon('')},nao:()=>k7PlPanel(i)},{c:'#ff3d6a'})}},{c:M?M.c:P.c})}
/* AÇÃO no ladrilho à frente: planta dimensional e estufa têm a vez (o resto segue o farm8.js) */
F8.hooks.push((i,q,it,a,mc,tr)=>{const h=hb();
 if(q.pl&&PLT[q.pl.p]){const pl=q.pl,P=PLT[pl.p],M=pl.m?P.muts[pl.m]:null,nm=(M||P).n;
  if(pl.s>=3)return{n:'Colher: '+nm,fn:()=>k7PlHarvest(i)};
  if(!q.w&&!wet())return{n:'Regar: '+nm+' ('+(h.water|0)+')',fn:()=>k7Water(i)};
  return{n:nm+' · '+ST8[pl.s|0],fn:()=>k7PlPanel(i)}}
 const free=q.t&&!q.cr&&!q.o&&!q.dz&&!q.fe&&!q.pa&&!mc&&!tr;
 if(it&&it.t==='seed'&&it.pl&&PLT[it.pl]&&free)return{n:'Plantar: '+PLT[it.pl].n,fn:()=>k7PlSow(i,a,it)};
 if(ghOn()&&ghHas(i)){
  if(free&&it&&it.crop&&CROPS[it.crop])return{n:'Plantar: '+CROPS[it.crop].n+' (estufa)',fn:()=>{if(!inv.take(a,1))return;const c=fCell(i),p=cellC(i);Object.assign(c,{cr:it.crop,d:0,w:c.w||0,h:0,dead:0});sfx('plant');NF.mat&&NF.mat('terra',1.1);NF.burst(p[0],p[1],'#7dff9a',8,{speed:80});emit('farm:sow',{cr:it.crop});saveSoon('');if(!inv.has(a)){h.act=null;hudMsg('Acabou: '+it.n,'#ffb36b')}}};
  if(!q.t&&!q.dz&&!q.o&&!q.fe&&!q.pa&&!mc&&!tr&&snowing()&&!(it&&(it.obj||it.tree||it.fz)))return{n:'Arar (estufa)',fn:()=>{const c=fCell(i),p=cellC(i);c.t=1;sfx('step');NF.burst(p[0],p[1],'#6a4a2a',10,{speed:90});emit('farm:till',{n:1});saveSoon('')}}}
 return null});
/* um dia: cresce 1 estágio se estava regada (antes dos aspersores da manhã, como a lavoura) */
HUB.day.unshift(()=>{F8.state();const h=hb();if(!h||!h.field)return;const L=h.field.c;for(let i=0;i<L.length;i++){const q=L[i];if(q&&q.pl)safe(k7PlGrow,q,i,1)}});
/* estufa: o dia lá fora (estação, neve, corvos, raio, vento) não chega nas plantas de dentro */
{const k=HUB.day.indexOf(fDay);if(k>=0){const f0=fDay;HUB.day[k]=function(day,last){const h=hb();if(!h||!h.field||!ghOn())return f0.apply(this,arguments);const L=h.field.c,keep=[];
 for(const i of ghCells()){const c=L[i];if(!c)continue;if(c.cr){const C=CROPS[c.cr];if(C&&!c.dead&&c.w&&c.d<C.g)c.d=Math.min(C.g,c.d+(c.f==='r'?1.25:1));c.w=c.f==='a'&&c.w&&rd()<.6?1:0;keep.push([i,{cr:c.cr,d:c.d,dead:c.dead,h:c.h}]);c.cr=null}else if(c.t&&!c.pl)keep.push([i,null])}
 try{return f0.apply(this,arguments)}finally{for(const[i,o]of keep){const c=L[i];if(!c)continue;if(o)Object.assign(c,o);else if(c.cr&&!c.w)Object.assign(c,{cr:null,d:0,h:0,dead:0})}}}}}
/* na fazenda: crescimento em tempo real, raio, cura, mordida e o Bit regando */
{let fl0=0,bit=12;const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(V6.scn!=='garden'||!F8.here())return;const h=hb();if(!h||!h.field)return;const L=h.field.c,D=V6.D;
 const strike=GL.flash>fl0+.5&&D.garden.wx==='tempestade';fl0=GL.flash||0;let young=null,dry=null;
 for(let i=0;i<L.length;i++){const q=L[i];if(!q||!q.pl)continue;const pl=q.pl;
  if(pl.s<3){k7PlGrow(q,i,dt/STAGE_T);if(!pl.zap&&(young==null||rd()<.3))young=i;if(!q.w&&!wet())dry=i;continue}
  if(pl.m==='medicinal'){const[x,y]=cellC(i);if(Math.hypot(player.x-x,player.y-y)<80)player.hp=Math.min(player.maxHp,player.hp+6*dt)}
  if(pl.m==='carnivora'&&GL.inv){pl.bt=(pl.bt||0)-dt;if(pl.bt<=0){const[x,y]=cellC(i);for(const e of enemies)if(!e.dum&&Math.hypot(e.x-x,e.y-y)<80){e.hp-=60;e.hitTimer=.2;pl.bt=.8;NF.burst(e.x,e.y,'#ff2b55',8,{speed:140});break}}}}
 if(strike&&young!=null&&!(ghOn()&&ghHas(young))&&rd()<.5){const q=L[young],[x,y]=cellC(young);q.pl.zap=1;NF.burst(x,y-20,'#e8f0ff',20,{speed:260});hudMsg('Um raio atingiu uma planta','#e8f0ff')}
}}

/* ---------- desenho das plantas: broto, folhas, botão e flor de cada espécie ---------- */
const k7Hex=c=>{const n=parseInt(String(c).slice(1,7),16);return[(n>>16)&255,(n>>8)&255,n&255]};
const k7Mix=(c,k,t)=>{const a=k7Hex(c),b=t||[0,0,0];return'rgb('+a.map((v,j)=>Math.round(v+(b[j]-v)*k)).join(',')+')'};
const BLOOM={neon:['..c.c..','.cCwCc.','cCwywCc','.cCwCc.','..c.c..'],ferro:['c..c..c','.c.c.c.','..ccc..','.cCwCc.','..cCc..'],
 eco:['..CcC..','.CcwcC.','.cwwwc.','.c.c.c.','c.....c'],brasa:['..c..','.cyc.','.cyc.','cywyc','cCyCc','.CCC.'],anom:['..c..','.cwc.','.cwc.','cwCwc','.cCc.','.cCc.','..c..']};
const k7PC={};
function k7PlSpr(p,s,col,v){const key=p+s+col+v;if(k7PC[key])return k7PC[key];const W=11,H=18,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),R=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
 const cx=5,base=H-1,hs=[3,6,8,9][s],stem='#2a5634',lf='#3e8a2c',lfL='#8fd14f',lfD='#1f4a1f';
 for(let k=0;k<hs;k++)R(cx,base-k,k%3===1?'#356b3f':stem);
 const leaf=(y,big)=>{R(cx-1,y,lf);R(cx+1,y,lf);R(cx-2,y-1,big?lfL:lf);R(cx+2,y-1,big?lfL:lf);if(big){R(cx-3,y-1,lfD);R(cx+3,y-1,lfD);R(cx-2,y,lfD);R(cx+2,y,lfD)}};
 if(s===0){R(cx-1,base-hs+1,lfL);R(cx+1,base-hs+1,lfL);R(cx-1,base-hs,lf);R(cx+1,base-hs,lf)}
 else{leaf(base-2,s>=2);if(s>=1)leaf(base-(s>=2?5:4),true)}
 const C=k7Mix(col,.5),Wt=k7Mix(col,.62,[255,255,255]),Y=v?'#fff0a0':'#ffd23d';
 if(s===2){const ty=base-hs;R(cx-1,ty,C);R(cx,ty,col);R(cx+1,ty,C);R(cx-1,ty-1,C);R(cx,ty-1,C);R(cx+1,ty-1,C);R(cx,ty-2,C)}
 if(s>=3){const B=BLOOM[p]||BLOOM.neon,bw=B[0].length,ty=base-hs-B.length+2+(p==='anom'?-1-v:0);
  B.forEach((row,j)=>{for(let x=0;x<bw;x++){const ch=row[x];if(ch==='.')continue;R(cx-(bw>>1)+x,ty+j,ch==='c'?col:ch==='C'?C:ch==='w'?(p==='brasa'&&v?Y:Wt):Y)}})}
 return k7PC[key]=cv}
F8.draws.push((c,q,cx,Y,i,t)=>{const pl=q.pl,P=PLT[pl.p];if(!P)return;const M=pl.m?P.muts[pl.m]:null,col=(M||P).c,s=Math.min(3,pl.s|0),v=(pl.p==='brasa'||pl.p==='anom')&&s>=3?(Math.floor(t*6+i)%2):0;
 const sw=V6.D.garden.wx==='vento'||V6.D.garden.wx==='tempestade'?Math.round(Math.sin(t*3+i)):0,im=k7PlSpr(pl.p,s,col,v);hshadow(c,cx,Y+TL-6,7,2.5,.22);
 c.drawImage(im,Math.round(cx-11+sw*2),Math.round(Y+TL-4-36),22,36);
 if(s>=3&&S.particles!==false){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.22+.16*Math.sin(t*4+i);c.fillStyle=RG(c,cx,Y+TL-26,1,16,col,col+'00');c.fillRect(cx-16,Y+TL-42,32,32);c.restore()}
 if(pl.m==='carnivora'&&s>=3){const op=Math.hypot(player.x-cx,player.y-(Y+TL))<90?1:.3;c.fillStyle='#ff2b55';c.fillRect(cx-5,Y+TL-46-op*3,10,3);c.fillRect(cx-5,Y+TL-40+op*3,10,3)}
 if((pl.m==='dimensional'||pl.m==='dobra')&&((t*6)|0)%7===0){c.save();c.globalAlpha=.6;c.fillStyle='#9b5cff';c.fillRect(cx-14+((i*7+((t*10)|0))%24),Y+TL-30,8,4);c.restore()}
 if(pl.f){c.fillStyle=ITM[pl.f]?ITM[pl.f].c:'#fff';c.fillRect(cx-13,Y+3,4,4)}});
/* luz à noite: plantas luminosas e cantantes, e o portal roxo (no lugar da luz ciano do antigo) */
{const _sk=gSky;gSky=function(){const r=_sk.apply(this,arguments);safe(k7SkyExtra,null);return r}}
function k7SkyExtra(p){const A=ARN.cur;if(!A||A.id!=='jardim'||!V6.D||S.lt===false)return;const n=GL.night;if(!(n>.02))return;const c=ctx,L=[];
 const h=hb(),Q=h&&h.field?h.field.c:[];for(let i=0;i<Q.length;i++){const q=Q[i];if(!q||!q.pl||q.pl.s<3)continue;const m=q.pl.m;if(m!=='luminosa'&&m!=='cantante')continue;const[x,y]=cellC(i);L.push([x,y-20,m==='luminosa'?130:90,m==='luminosa'?'#8a7a20':'#2a6a8a'])}
 if(!L.length)return;c.save();c.globalCompositeOperation='lighter';for(const l of L){c.globalAlpha=n*.9;c.fillStyle=RG(c,l[0],l[1],2,l[2],l[3],'#00000000');c.fillRect(l[0]-l[2],l[1]-l[2],l[2]*2,l[2]*2)}c.restore()}

/* ====================== Árvore da Memória (árvore do Cainos, Pixel Art Top Down Basic) ====================== */
const k7TC={};
function k7TreeCv(se){if(k7TC[se])return k7TC[se];const L=ATL.v8cn&&ATL.v8cn.cn_tree;if(!L||!atl('v8cn'))return null;const f=L[0],cv=document.createElement('canvas');cv.width=f[2];cv.height=f[3];const g=cv.getContext('2d');
 g.filter=['hue-rotate(28deg) saturate(1.2)','hue-rotate(18deg) saturate(1.1)','hue-rotate(-38deg) saturate(1.35) brightness(1.05)','saturate(.45) brightness(1.12)'][se]||'none';g.drawImage(atl('v8cn'),f[0],f[1],f[2],f[3],0,0,f[2],f[3]);g.filter='none';
 if(se===3){const im=g.getImageData(0,0,f[2],f[3]),d=im.data;for(let y=1;y<f[3];y++)for(let x=0;x<f[2];x++){const k=(y*f[2]+x)*4,u=((y-1)*f[2]+x)*4;if(d[k+3]>200&&d[u+3]<40&&y<f[3]*.7){d[k]=d[k+1]=d[k+2]=238;if(y+1<f[3]){const k2=k+f[2]*4;d[k2]=232;d[k2+1]=240;d[k2+2]=246}}}g.putImageData(im,0,0)}   // neve no alto das folhas
 cv.ax=f[4];cv.ay=f[5];return k7TC[se]=cv}
const FRUIT_P=[[-30,-96],[22,-104],[-8,-120],[38,-82],[-44,-74],[4,-88],[-20,-58],[30,-56],[-36,-110],[14,-70],[44,-104],[-2,-104],[-50,-92],[24,-122]];
function k7Fruits(c,s){const D=V6.D,L=DIMS.filter(d=>d.boss&&typeof bIdx==='function'&&bIdx(d.boss)>=0&&(D.prog.bosses[d.boss]||D.prog.sealed[d.id]||(d.boss==='glacia'&&D.prog.bosses.gelo)));const t=GL.t;
 L.slice(0,FRUIT_P.length).forEach((d,i)=>{const b=BD[bIdx(d.boss)],col=(b&&b.c)||'#ff3344',[fx,fy]=FRUIT_P[i],x=Math.round((s.x+fx)/2)*2,y=Math.round((s.y+fy+Math.sin(t*2+i)*1.5)/2)*2;
  c.fillStyle='#2a1a10';c.fillRect(x,y-4,2,4);c.fillStyle=k7Mix(col,.45);c.fillRect(x-4,y,8,6);c.fillStyle=col;c.fillRect(x-4,y,8,4);c.fillRect(x-2,y-2,4,8);c.fillStyle='#fff';c.fillRect(x-2,y,2,2)})}
function k7TreeDr(c,s){const im=k7TreeCv(hSeason());if(!im)return;const X=Math.round(s.x-im.ax),Y=Math.round(s.y-im.ay+4),behind=player.y<s.y-6&&player.y>Y+16&&Math.abs(player.x-s.x)<im.width*.5;
 hshadow(c,s.x+4,s.y+2,44,11,.3);c.save();c.imageSmoothingEnabled=false;if(behind)c.globalAlpha=.5;c.drawImage(im,X,Y);k7Fruits(c,s);c.restore()}
function k7TreeTop(c,s){const t=GL.t;{const x=Math.round(s.x/2)*2,y=Math.round((s.y-26)/2)*2,a=.35+.3*Math.sin(t*1.8);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle='#7fe0ff';for(const[i,j]of[[0,0],[0,2],[0,4],[-2,2],[2,2],[0,6]])c.fillRect(x-1+i,y-6+j,2,2);c.globalAlpha=a*.35;c.fillStyle=RG(c,x,y,1,14,'#7fe0ff','#7fe0ff00');c.fillRect(x-14,y-14,28,28);c.restore()}   // runa no tronco
 if(S.particles===false)return;c.save();c.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const q=(t*.12+k/6)%1,x=Math.round((s.x+Math.sin(k*2.3+t*.6)*52)/2)*2,y=Math.round((s.y-140+q*130)/2)*2;c.globalAlpha=(1-q)*.5*(.5+.5*Math.sin(t*3+k));c.fillStyle=k%2?'#7fe0ff':'#d8fff0';c.fillRect(x,y,2,2)}c.restore()}

/* ====================== portal (Ice Portal animado do Frostmere Depths) ====================== */
const PS=.62;
function k7PortalDr(c,s){if(!ATL.v8fl||!atl('v8fl'))return;const n=v8n('v8fl','portal')||1,fi=Math.floor(GL.t*9)%n,lock=!!GL.inv,behind=player.y<s.y-6&&player.y>s.y-120&&Math.abs(player.x-s.x)<56;
 hshadow(c,s.x,s.y+2,54,11,.35);c.save();if(lock)c.filter='saturate(.25) brightness(.7)';if(behind)c.globalAlpha=.55;v8img(c,'v8fl','portal',fi,Math.round(s.x),Math.round(s.y+4),PS,{sm:false});c.restore()}
function k7PortalTop(c,s){if(GL.inv||S.particles===false)return;const t=GL.t;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16+.08*Math.sin(t*3);c.fillStyle=RG(c,s.x,s.y-58,4,80,'#7fe0ff','#7fe0ff00');c.fillRect(s.x-80,s.y-140,160,160);
 for(let k=0;k<6;k++){const q=(t*.45+k/6)%1,x=Math.round(s.x+Math.sin(k*1.9+t)*22),y=Math.round(s.y-20-q*86);c.globalAlpha=(1-q)*.7;c.fillStyle=k%3?'#bff0ff':'#ffffff';c.fillRect(x,y,2,2)}c.restore()}

/* ====================== churrasqueira: fogueira de pedras com grelha (fogo do Gigapack, pedras do Cainos) ====================== */
function k7FireDr(c,s){const X=Math.round(s.x/2)*2,Y=Math.round(s.y/2)*2,t=GL.t,cn=ATL.v8cn&&atl('v8cn'),fl=ATL.v8fl&&atl('v8fl');hshadow(c,X,Y+2,30,8,.3);
 c.save();c.imageSmoothingEnabled=false;
 c.fillStyle='#2a1a10';c.beginPath();c.ellipse(X,Y-4,20,8,0,0,PI2);c.fill();c.fillStyle='#1a0e08';c.beginPath();c.ellipse(X,Y-5,14,5,0,0,PI2);c.fill();   // cinza
 c.fillStyle='#6b4226';c.fillRect(X-14,Y-9,28,4);c.fillStyle='#8a5a34';c.fillRect(X-14,Y-9,28,1);c.fillStyle='#5a3a22';c.fillRect(X-4,Y-13,8,10);c.fillStyle='#7a4e2e';c.fillRect(X-4,Y-13,2,10);   // lenha cruzada
 if(fl){const n=v8n('v8fl','fire')||1;v8img(c,'v8fl','fire',Math.floor(t*14)%n,X,Y-4,.62,{sm:false})}
 if(cn)for(let i=0;i<9;i++){const a=Math.PI*(1.05+i*.12),x=X+Math.cos(a)*24,y=Y-4+Math.sin(a)*9;v8img(c,'v8cn','cn_rock',i%4,Math.round(x/2)*2,Math.round(y/2)*2+6,.55,{sm:false})}   // pedras de trás
 c.fillStyle='#3a3e48';c.fillRect(X-22,Y-30,2,28);c.fillRect(X+20,Y-30,2,28);c.fillStyle='#5a5f6b';c.fillRect(X-22,Y-30,44,2);for(let i=0;i<7;i++)c.fillRect(X-18+i*6,Y-30,2,6);   // grelha em dois espetos
 c.fillStyle='#a8442e';c.fillRect(X-12,Y-32,8,3);c.fillRect(X+4,Y-32,8,3);c.fillStyle='#e07a5a';c.fillRect(X-11,Y-32,4,1);c.fillRect(X+5,Y-32,4,1);   // linguiças
 if(cn)for(let i=0;i<7;i++){const a=Math.PI*(.12+i*.13),x=X+Math.cos(a)*24,y=Y-4+Math.sin(a)*9;v8img(c,'v8cn','cn_rock',(i+2)%4,Math.round(x/2)*2,Math.round(y/2)*2+6,.55,{sm:false})}   // pedras da frente
 c.restore();
 if(S.amb!==false&&S.particles!==false){c.save();for(let i=0;i<3;i++){const k=(t*.45+i/3)%1;c.globalAlpha=(1-k)*.25;c.fillStyle='#cfd6de';c.beginPath();c.arc(X+Math.sin(t+i*2)*5,Y-44-k*40,3+k*7,0,PI2);c.fill()}c.restore()}}

/* ====================== arco da saída oeste ====================== */
function k7ArchDr(c,s){const cn=ATL.v8cn&&atl('v8cn');if(!cn)return;c.save();v8img(c,'v8cn','cn_arch',1,Math.round(s.x),Math.round(s.y+30),1,{sm:false});c.restore();
 c.save();c.fillStyle='#6b4226';c.fillRect(Math.round(s.x)+26,Math.round(s.y)-6,4,26);c.fillStyle='#8a5a34';c.fillRect(Math.round(s.x)+14,Math.round(s.y)-12,30,12);c.fillStyle='#ffe8b0';c.font="700 8px 'DVPixel',monospace";c.textAlign='center';c.fillText('DESERTO',Math.round(s.x)+29,Math.round(s.y)-3);c.restore()}

/* ====================== mala (save) ====================== */
const CASE=['.......oooooo.......','......ohHHHHho......','......oo....oo......','....zyyo....oyyz....','.oooooooooooooooooo.','.ottttttttttttttttso',
 '.oTTTTTTTTTTTTTTTTso','.oBbyybbbbbbbbyybbso','.onnyYnnnnnnnnyYnnso','.oBNzzNNNNNNNNzzNNso','.oBbbbbbbbbbbbbbbbso','.oBbbbbbzyyzbbbbbbso',
 '.oBbbbbbbbbbbbbbbbso','.oBbbbbbbbbbbbbbbbso','.oczbbbbbbbbbbbbbzco','..oooooooooooooooo..'];
const CCOL={o:'#24160c',t:'#a8744a',T:'#8a5a34',b:'#6b4226',B:'#8a5a34',s:'#4a2c18',n:'#3a2212',N:'#7a4e2e',y:'#e0b04a',Y:'#fff0a0',z:'#8a6420',c:'#b08a3a',h:'#3a2414',H:'#6a4628'};
let k7CaC=null;
function k7CaseDr(c,s){if(!k7CaC){const cv=document.createElement('canvas');cv.width=20;cv.height=16;const g=cv.getContext('2d');CASE.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[x];if(ch==='.')continue;g.fillStyle=CCOL[ch];g.fillRect(x,y,1,1)}});k7CaC=cv}
 const X=Math.round(s.x/2)*2-20,Y=Math.round(s.y/2)*2-30;hshadow(c,s.x,s.y+1,22,6,.32);c.save();c.imageSmoothingEnabled=false;c.drawImage(k7CaC,X,Y,40,32);
 const k=(GL.t*.7)%3;if(k<.25){c.globalAlpha=.7*(1-k/.25);c.fillStyle='#ffffff';c.fillRect(X+4+Math.round(k/.25*28/2)*2,Y+12,2,2)}c.restore()}

/* ====================== baús (mesmo modelo das dimensões) ====================== */
function k7Chest(c,s,key){const near=Math.hypot(player.x-(s.x+(s.ix||0)),player.y-(s.y+(s.iy||0)))<(s.ir||52),t=GL.t,dt=Math.min(.05,Math.max(0,t-(s.ot8==null?t:s.ot8)));s.ot8=t;
 s.of8=Math.max(0,Math.min(5,(s.of8||0)+(near?1:-1)*dt*16));hshadow(c,s.x,s.y+3,19,6,.32);px8(c,'x_bon',key,Math.round(s.of8),Math.round(s.x/2)*2,Math.round(s.y/2)*2+6,2,1)}
function k7Coin(c,x,y){x=Math.round(x/2)*2;y=Math.round(y/2)*2;c.fillStyle='#8a6420';c.fillRect(x-4,y-4,8,10);c.fillStyle='#ffd23d';c.fillRect(x-4,y-4,8,8);c.fillStyle='#fff0a0';c.fillRect(x-2,y-2,2,4);c.fillStyle='#8a6420';c.fillRect(x,y-2,2,4)}

/* ====================== estufa de vidro ====================== */
function k7GhStructs(L){const o=gOff(),r=ghAbs(),x0=r[0]-o[0],y0=r[1]-o[1],x1=r[2]-o[0],y1=r[3]-o[1],gh=[x0,y0,x1,y1];
 L.push({id:'estufa8',x:(x0+x1)/2,y:y0,k:'g',solid:0,fzFree:1,gh,dr:k7GhBack,top:k7GhRoof});
 L.push({id:'estufa8f',x:(x0+x1)/2,y:y1,k:'g',solid:0,fzFree:1,gh,dr:k7GhFront});
 const W=(id,cx,cy,hw,hh)=>L.push({id,x:cx,y:cy,k:'fzb',hw,hh,solid:1,fzFree:1,cond:()=>false,dr:()=>{}}),dl0=y0+2*TL,dl1=y0+4*TL,db0=x0+4*TL,db1=x0+7*TL;
 W('ghN',(x0+x1)/2,y0,(x1-x0)/2,4);W('ghE',x1,(y0+y1)/2,4,(y1-y0)/2);W('ghW1',x0,(y0+dl0)/2,4,(dl0-y0)/2);W('ghW2',x0,(dl1+y1)/2,4,(y1-dl1)/2);
 W('ghS1',(x0+db0)/2,y1,(db0-x0)/2,4);W('ghS2',(db1+x1)/2,y1,(x1-db1)/2,4)}
const GHH=44,GHF='#e8eef5',GHS='#a8b6c4',GHD='#4a5a6a',GHG='rgba(170,230,255,.24)';
function k7GhInside(s){const[x0,y0,x1,y1]=s.gh;return player.x>x0&&player.x<x1&&player.y>y0-8&&player.y<y1+6}
function k7GhPanes(c,x0,x1,yb,gaps){const P=(x,y,w,h,cc)=>{c.fillStyle=cc;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},yt=yb-GHH,G=gaps||[];
 const segs=[];let a=x0;for(const g of G){if(g[0]>a)segs.push([a,g[0]]);a=g[1]}if(a<x1)segs.push([a,x1]);
 for(const[s0,s1]of segs){P(s0,yt,s1-s0,GHH,GHG);c.globalAlpha=.35;for(let x=s0;x<s1-12;x+=32){P(x+6,yt+6,2,10,'#ffffff');P(x+10,yt+4,2,6,'#ffffff')}c.globalAlpha=1;
  P(s0,yt,s1-s0,3,GHF);P(s0,yt+3,s1-s0,1,GHS);P(s0,yt+20,s1-s0,2,GHF);P(s0,yb-6,s1-s0,6,'#8a8478');P(s0,yb-6,s1-s0,1,'#b0aa9c');P(s0,yb-1,s1-s0,1,'#5a564c')}
 for(let x=x0;x<=x1;x+=32){if(G.some(g=>x>g[0]+2&&x<g[1]-2))continue;P(x-2,yt,4,GHH-6,GHF);P(x+1,yt,1,GHH-6,GHS)}
 for(const g of G){P(g[0]-3,yt,5,GHH,GHF);P(g[1]-2,yt,5,GHH,GHF);P(g[0]-3,yt,g[1]-g[0]+6,4,GHF);P(g[0]+1,yt+4,g[1]-g[0]-2,1,GHD)}}
function k7GhBack(c,s){const[x0,y0,x1,y1]=s.gh;c.save();k7GhPanes(c,x0,x1,y0,null);const P=(x,y,w,h,cc)=>{c.fillStyle=cc;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 for(const x of[x0,x1]){P(x-3,y0-GHH,6,y1-y0,GHF);P(x+1,y0-GHH,2,y1-y0,GHS);if(x===x0){const a=y0+2*TL-GHH,b=y0+4*TL-GHH;P(x-3,a,6,b-a,'#2a3a2a');P(x-4,a-3,8,3,GHF);P(x-4,b,8,3,GHF)}}c.restore()}
function k7GhFront(c,s){const[x0,y0,x1,y1]=s.gh;c.save();if(k7GhInside(s))c.globalAlpha=.75;k7GhPanes(c,x0,x1,y1,[[x0+4*TL,x0+7*TL]]);c.restore()}
function k7GhRoof(c,s){const[x0,y0,x1,y1]=s.gh,inn=k7GhInside(s),yt=y0-GHH,yb=y1-GHH,ym=Math.round((yt+yb)/2);c.save();c.globalAlpha=inn?.06:.3;c.fillStyle='#bfefff';c.fillRect(x0,yt,x1-x0,yb-yt);
 c.globalAlpha=inn?.12:.75;c.fillStyle=GHF;for(let x=x0;x<=x1;x+=32)c.fillRect(Math.round(x)-1,yt,2,yb-yt);c.fillRect(x0,ym-2,x1-x0,4);c.fillRect(x0,yb-2,x1-x0,3);c.fillStyle=GHS;c.fillRect(x0,ym+2,x1-x0,1);
 if(!inn){c.globalAlpha=.25;c.fillStyle='#ffffff';for(let x=x0+8;x<x1-16;x+=64){c.fillRect(Math.round(x),yt+6,3,ym-yt-12);c.fillRect(Math.round(x)+6,yt+10,2,ym-yt-24)}}c.restore()}

/* ---------- chão: a trilha volta onde ficava a árvore; piso claro dentro da estufa ---------- */
{const _gg=gGround;gGround=function(A){const r=_gg.apply(this,arguments);try{k7Ground(A)}catch(e){errs.push('v8.7 chão: '+e.message)}return r}}
function k7Ground(A){if(!A||!A.gc)return;const g=A.gc.getContext('2d'),o=gOff(),rn=arRng(7071);
 const path=(pts,w)=>{for(let i=0;i<pts.length-1;i++){const[ax,ay]=pts[i],[bx,by]=pts[i+1],n=Math.max(1,Math.hypot(bx-ax,by-ay)/2|0);for(let j=0;j<=n;j++){const px=(ax+(bx-ax)*j/n-o[0])/GP,py=(ay+(by-ay)*j/n-o[1])/GP;
   for(let q=-w;q<=w;q++)for(let r2=-w;r2<=w;r2++){if(q*q+r2*r2>w*w+rn()*3)continue;const v=rn();g.fillStyle=v<.5?'#3a3328':v<.8?'#4a4033':'#5d5141';g.fillRect(px+q|0,py+r2|0,1,1)}}}};
 path([[900,630],[900,770]],5);
 const erase=(pts,w)=>{const src=g.getImageData(0,0,A.gc.width,A.gc.height),d=src.data,W=A.gc.width,H=A.gc.height,isP=k=>{const r=d[k],gg=d[k+1];return r<130&&gg<r*1.3};   // terra do caminho (inclui a borda escura); grama tem verde dominante
  for(let i=0;i<pts.length-1;i++){const[ax,ay]=pts[i],[bx,by]=pts[i+1],n=Math.max(1,Math.hypot(bx-ax,by-ay)/2|0);for(let j=0;j<=n;j++){const px=Math.round((ax+(bx-ax)*j/n-o[0])/GP),py=Math.round((ay+(by-ay)*j/n-o[1])/GP);
   for(let q=-w-2;q<=w+2;q++)for(let r2=-w-2;r2<=w+2;r2++){const x=px+q,y=py+r2;if(x<0||y<0||x>=W||y>=H)continue;const k=(y*W+x)*4;if(!isP(k))continue;for(const off of[16,-16,32,-32,48,-48]){const xs=x+off;if(xs<0||xs>=W)continue;const ks=(y*W+xs)*4;if(isP(ks))continue;d[k]=d[ks];d[k+1]=d[ks+1];d[k+2]=d[ks+2];break}}}}g.putImageData(src,0,0)};
 erase([[900,1104],[900,1250],[900,1340]],5);
 erase([[1140,964],[1360,1034],[1440,1052],[1590,1060]],6);erase([[566,644],[456,800]],6);   // trechos que iam para o pomar e as covas antigas (não levam a nada)
 path([[900,1100],[790,1170],[700,1225]],4);
 {const B=AB();path([[B.x0+o[0]+10,WEST_Y],[-200,740],[200,690],[480,612]],4)}
 if(ghOn()){const r=ghAbs(),x0=Math.round((r[0]-o[0])/GP),y0=Math.round((r[1]-o[1])/GP),x1=Math.round((r[2]-o[0])/GP),y1=Math.round((r[3]-o[1])/GP);
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const h=fH(x,y,77);g.fillStyle=h<.08?'#8f8270':h<.5?'#b5a78c':h<.85?'#a99a80':'#c4b89e';g.fillRect(x,y,1,1)}
  g.fillStyle='#6a604e';g.fillRect(x0,y0,x1-x0,1);g.fillRect(x0,y1-1,x1-x0,1);g.fillRect(x0,y0,1,y1-y0);g.fillRect(x1-1,y0,1,y1-y0)}}

/* ---------- Estufa: agora é construção da Carpintaria (comprada com moedas e material) ---------- */
BLDS.estufa={n:'Estufa',lv:[{m:15000,c:{madeira:250,pedra:120,cristal:6}}],nv:['Estufa de vidro onde ficavam os canteiros: qualquer semente cresce em qualquer estação, sem neve, corvos, raio nem vento'],dias:3};
{const o=RC.find(r=>r.id==='o_estufa');if(o)o.c=()=>false}
NF.on('hub:built',e=>{if(e&&e.k==='estufa'){safe(k7GhClear);if(V6.D)V6.D.prog.unl.estufa=1}});
/* textos que ainda falavam de canteiro */
for(const k in ITM){const it=ITM[k];if(it&&typeof it.d==='string'&&/canteiro/i.test(it.d))it.d=it.d.replace(/num canteiro do jardim|no canteiro|num canteiro|em um canteiro|nos canteiros|canteiros?/gi,'na terra arada da Fazenda')}

/* ====================== lojas: tudo da fazenda à venda; equipamento comprado ou feito ====================== */
{const S=SHOPS.carpintaria;if(S){const st0=S.stock;const FARM=[['o_aspersor',450],['o_aspersor_q',1300],['o_espantalho',300],['o_para_raios',900],['o_coletor',950],['o_prensa',1500],['o_barril',1800],['o_queijeira',1600],['o_tear',1600],['o_fornalha',900],['o_defumador',1400],['o_desidratador',1300],['o_incubadora',2200],['cerca8',12],['caminho8',10]];
 S.stock=function(){const L=st0.apply(this,arguments).slice();for(const[k,p]of FARM)if(ITM[k]&&!L.some(e=>e[0]===k))L.push([k,p,'fazenda']);return L}}}
{const S=SHOPS.armazem;if(S){const st0=S.stock;S.stock=function(){const L=st0.apply(this,arguments).slice();for(const k in ITM)if(k.startsWith('mu_')&&!L.some(e=>e[0]===k))L.push([k,Math.max(150,ITM[k].p*4||600),'muda']);return L}}}
{const S=SHOPS.ferraria;if(S){const st0=S.stock;S.stock=function(){const L=st0.apply(this,arguments).slice();for(const r of RC){if(r.t!=='arma'&&r.t!=='arm')continue;if(String(r.id).startsWith('nb_'))continue;let ok=false;try{ok=!!r.c(V6.D)}catch(e){}if(!ok)continue;const k=Object.keys(r.out||{})[0];if(!k||!ITM[k]||L.some(e=>e[0]===k))continue;
   const p=Object.keys(r.cost).reduce((a,c)=>a+(r.cost[c]|0)*({sucata:30,circuito:60,cristal:80,essencia:250,b_ferro:120,b_cobre:60,couro:40,tecido:40}[c]||50),0);L.push([k,Math.max(400,Math.round(p*1.6/50)*50),'equipamento'])}return L}}}

/* ====================== baú e mala dentro da casa do Nick ====================== */
{const H=HRG.casa;if(H&&H.gen){const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);try{
  const free=(x,y)=>x>0&&y>0&&x<M.w-1&&y<M.h-1&&!M.so[y*M.w+x]&&mGet(M,x,y)!==TK.WL&&!(M.doors||[]).some(d=>Math.abs(d.x-x)<=1&&Math.abs(d.y-y)<=1);
  const pick=L=>L.find(([x,y])=>free(x,y));
  const cb=pick([[17,3],[17,4],[1,8],[11,3],[8,4],[12,10],[16,6]]),cm=pick([[11,3],[15,3],[5,4],[16,6],[8,5],[10,9]].filter(p=>!cb||p[0]!==cb[0]||p[1]!==cb[1]));
  if(cb){const o={k:'furn',nm:'bau8',x:(cb[0]+.5)*TL,y:(cb[1]+1)*TL-4,so:[cb[0],cb[1],1,1],ix:0,iy:20,ir:52,dr:(c,q)=>{if(bonOK7())k7Chest(c,q,(V6.D.cap.bau|0)>=70?'bau4':'bau1')}};mObj(M,o);M.spots.bau8=cb}
  if(cm){const o={k:'furn',nm:'mala8',x:(cm[0]+.5)*TL,y:(cm[1]+1)*TL-4,so:[cm[0],cm[1],1,1],dr:(c,q)=>k7CaseDr(c,q)};mObj(M,o);M.spots.mala8=cm}}catch(e){errs.push('v8.7 casa: '+e.message)}return M}}}
HUB.ints.push((L,C)=>{if(!C||!ARN.cur||ARN.cur.id!=='casa')return;const P=C.M.spots,at=(p,n,fn)=>{if(p)L.push({x:(p[0]+.5)*TL,y:(p[1]+1.2)*TL,r:46,n,fn,lh:46})};
 at(P.bau8,'Baú',()=>openChest());at(P.mala8,'Maleta (salvar e slots)',()=>openMaleta())});

/* ====================== Deserto pela saída oeste da Fazenda; ao sul da cidade, o Cemitério Velho ====================== */
{const H=HRG.deserto;if(H&&H.gen){const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);try{
  M.exits=M.exits.filter(e=>e[4]!=='cidade');for(let x=26;x<=29;x++)M.so[x]=1;for(let y=0;y<12;y++)for(let x=26;x<=29;x++)if(mGet(M,x,y)===TK.PA)mSet(M,x,y,TK.SA);
  for(let y=18;y<=21;y++){M.so[y*M.w+M.w-1]=0;for(let x=34;x<M.w;x++){if(mGet(M,x,y)!==TK.CL)mSet(M,x,y,TK.PA)}}
  M.obj=M.obj.filter(o=>{const tx=Math.floor(o.x/TL),ty=Math.floor((o.y-4)/TL);return!(tx>=33&&ty>=17&&ty<=22)});
  M.exits.push([M.w-1,18,1,4,'jardim',0,0])}catch(e){errs.push('v8.7 deserto: '+e.message)}return M}}}
{const H=HRG.cidade;if(H&&H.gen){const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);try{for(const e of M.exits)if(e[4]==='deserto'){e[4]='cemiterio';e[5]=24;e[6]=2}}catch(e){}return M}}}
/* chegar na fazenda vindo do Deserto: pela saída oeste */
{const _tg=hubToGarden;hubToGarden=function(at){const from=V6.D&&V6.D.hub&&V6.D.hub.reg;const r=_tg.apply(this,arguments);if(from==='deserto'&&at!=='casa'){const B=AB(),o=gOff();player.x=B.x0+90;player.y=WEST_Y-o[1];camUpd(0,true)}return r};NF.hubToGarden=hubToGarden}
/* andar até a borda oeste da fazenda leva ao Deserto (como as saídas das regiões) */
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(!ARN.cur||ARN.cur.id!=='jardim'||V6.scn!=='garden'||(typeof TRS!=='undefined'&&TRS.on))return;const B=AB(),o=gOff();
 if(player.x<B.x0+26&&Math.abs(player.y-(WEST_Y-o[1]))<60){if(GL.inv){player.x=B.x0+40;hudMsg('Invasão na fazenda! Defenda antes de sair.','#ff5a5a');return}hubGo('deserto',53,19)}}}
{const m=MAIN.find(q=>q&&q.n==='A Ponte quebrada');if(m)m.d='Vá às ruínas do Deserto (saída oeste da Fazenda) e examine o arco no meio das pedras.'}
{const _sc=scene;scene=function(t,P){if(Array.isArray(P))arguments[1]=P.map(s=>typeof s==='string'?s.replace('Vem do deserto, ao sul da cidade.','Vem do deserto, a oeste da sua fazenda.'):s);return _sc.apply(this,arguments)}}
/* Cemitério Velho (estruturas do Cainos): lápides em fileiras, mausoléu, estátua, anel de pedra em ruína, lago e pinheiros */
const cnObj=(M,tx,ty,a,i,s,so)=>mObj(M,{k:'prop',nm:a,x:(tx+.5)*TL,y:(ty+1)*TL-2,so:so===undefined?[tx,ty,1,1]:so,dr:(c,q)=>v8img(c,'v8cn',a,i,Math.round(q.x),Math.round(q.y),s||1,{sm:false})});
NF.hubDef('cemiterio',{n:'Cemitério Velho',cor:'#b8c0d0',out:1,music:'sh_bosque',amb:'vento',gen:s=>{const M=mkMap(50,38,TK.GR),rn=arRng(6161);
 for(let k=0;k<80;k++){const x=rn()*50|0,y=rn()*38|0;if(mGet(M,x,y)===TK.GR)mSet(M,x,y,rn()<.5?TK.FL:TK.TG)}
 mRect(M,23,0,4,15,TK.PA);mRect(M,8,14,34,3,TK.PA);mRect(M,23,14,4,14,TK.ST);mRect(M,19,27,12,3,TK.ST);
 mDisc(M,40,28,4,3,TK.WA,rn,0);
 edgeTrees(M,['pine','pine','oak'],[[23,0,4,1]],rn);M.exits.push([23,0,4,1,'cidade',29,41]);
 for(let r=0;r<3;r++)for(let k=0;k<5;k++){cnObj(M,9+k*3,19+r*3,'cn_grave',(k+r)%3);cnObj(M,30+k*3,19+r*3,'cn_grave',(k+r+1)%3)}
 cnObj(M,25,31,'cn_statue',0,1,[24,30,2,2]);
 for(const[x,i]of[[19,0],[21,3],[29,1]])cnObj(M,x,31,'cn_wall',i,1,[x-1,28,2,4]);cnObj(M,25,27,'cn_arch',0,1,null);
 cnObj(M,12,8,'cn_ring',0,1,[11,7,3,2]);cnObj(M,36,8,'cn_pillarB',0,1);cnObj(M,38,9,'cn_pillar',0,1);cnObj(M,14,10,'cn_rockL',0,1,[13,9,2,1]);
 for(let k=0;k<12;k++){const x=4+rn()*42|0,y=4+rn()*30|0;if(mGet(M,x,y)!==TK.GR&&mGet(M,x,y)!==TK.FL)continue;if(M.so[y*50+x])continue;cnObj(M,x,y,'cn_rock',rn()*4|0,1,null)}
 for(const[x,y]of[[6,6],[44,6],[6,33],[44,24],[17,24],[33,24]])otree(M,x,y,rn()<.6?'pine':'oak');
 olamp(M,22,13,'#5a6a8a');olamp(M,27,13,'#5a6a8a');
 M.spots.fish=[];for(let y=24;y<33;y++)for(let x=34;x<47;x++){const t=mGet(M,x,y);if(t===TK.WA||M.so[y*50+x])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(d=>mGet(M,x+d[0],y+d[1])===TK.WA))M.spots.fish.push([x,y,'lago'])}
 return M}});

NF.farm87={ghCells,ghHas,ghOn,tree:TREE_AT,gate:GATE_AT,west:WEST_Y,stock:id=>{try{return SHOPS[id].stock().map(e=>e[0])}catch(e){return 'ERR '+e.message}}};
}
