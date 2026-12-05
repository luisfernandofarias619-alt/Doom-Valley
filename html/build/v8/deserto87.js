/* ===== v8.7 · DESERTO: palmeiras que dão madeira, pesca no oásis, paredão de arenito e a boca da mina nova =====
   Pedidos do criador: "quebrar as palmeiras e pescar" e "a caverna do deserto tá muito feia".
   - Palmeiras do oásis: machado (golpes pelo nível da ferramenta), viram toco e voltam em 5 dias; madeira e fibra.
   - Oásis: ponto de pesca em toda a beira, com 4 peixes próprios (um raro de noite no verão). Cactos que nasciam colados
     na água saem; a beira ganha areia molhada, juncos e pedrinhas pintados no chão.
   - O paredão do deserto era de pedra cinza: agora é arenito em camadas (borda clara em cima, sombra embaixo).
   - A mina: boca escavada num maciço de arenito, escoras de madeira, trilho saindo para a areia, lanterna acesa, placa
     MINA e um carrinho com minério. A pedra em volta da boca é sólida; a porta continua aberta. */
{
/* ---------- peixes do oásis ---------- */
WNAME.oasis='oásis do Deserto';
const NFI={peixe_areia:{n:'Peixe-de-areia',w:'oasis',s:'PVOI',h:'*',dif:2,p:70,c:'#e0c080',sz:[15,40]},
 carpa_ouro:{n:'Carpa-dourada do oásis',w:'oasis',s:'PV',h:'dia',dif:3,p:150,c:'#ffd23d',sz:[25,60]},
 bagre_esp:{n:'Bagre-espinho',w:'oasis',s:'OI',h:'noite',dif:3,p:130,c:'#a08060',sz:[30,70]},
 miragem:{n:'Peixe-miragem',w:'oasis',s:'V',h:'noite',dif:5,p:480,c:'#bff0ff',sz:[40,90]}};
for(const k in NFI){const F=NFI[k];FISH[k]=F;const it={n:F.n,cat:'pei',r:F.dif>=4?'r':F.dif>=3?'i':'c',ic:'fish',c:F.c,p:F.p,d:'Oásis do Deserto · '+(F.h==='*'?'qualquer hora':F.h)+'.'};HITM[k]=it;if(!ITM[k])ITM[k]=Object.assign({t:'res',w:.1},it)}

/* ---------- mapa ---------- */
const nearW=(M,x,y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(mGet(M,x+i,y+j)===TK.WA)return true;return false};
{const H=HRG.deserto;if(H&&H.gen){const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);try{M.des87=1;
  /* cactos e árvores secas colados na água saem */
  for(let k=M.obj.length-1;k>=0;k--){const o=M.obj[k];if(o.k==='tree'&&o.kind!=='palm'&&nearW(M,o.tx,o.ty,2)){M.obj.splice(k,1);if(o.so)M.so[o.so[1]*M.w+o.so[0]]=0}}
  for(const o of M.obj)if(o.k==='tree'&&o.kind==='palm'){o.chop=1;o.palm=1;o.hp=o.hp0=4}
  /* pesca na beira do oásis */
  M.spots.fish=(M.spots.fish||[]).filter(s=>s[2]!=='oasis');for(let y=1;y<M.h-1;y++)for(let x=1;x<M.w-1;x++){const t=mGet(M,x,y);if(t===TK.WA||M.so[y*M.w+x])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(d=>mGet(M,x+d[0],y+d[1])===TK.WA))M.spots.fish.push([x,y,'oasis'])}
  /* boca da mina nova: a pedra em volta é sólida, a porta (5,18) e a frente dela ficam livres */
  const cave=M.obj.find(q=>q.k==='cave');if(cave){cave.v8c=1;cave.dr=k7CaveDr;for(const[x,y]of[[3,16],[4,16],[5,16],[6,16],[7,16],[3,17],[4,17],[6,17],[7,17],[4,18],[6,18],[7,18]])M.so[y*M.w+x]=1}
 }catch(e){errs.push('v8.7 deserto: '+e.message)}return M}}}

/* ---------- chão: arenito no paredão, areia molhada, juncos e pedrinhas na beira do oásis ---------- */
{const _pm=paintMap;paintMap=function(M,s,seed){const r=_pm.apply(this,arguments);if(!M||!M.des87||!r||!r[0])return r;try{k7DesPaint(M,r[0])}catch(e){errs.push('v8.7 arenito: '+e.message)}return r}}
function k7DesPaint(M,cv){const g=cv.getContext('2d'),W=cv.width,H=cv.height,D=g.getImageData(0,0,W,H),d=D.data,T=(i,j)=>(i<0||j<0||i>=M.w||j>=M.h)?TK.CL:M.t[j*M.w+i];
 const BAND=[[184,122,68],[201,140,82],[165,106,58],[216,160,102],[190,128,72],[154,98,52],[208,150,92]];
 for(let j=0;j<M.h;j++)for(let i=0;i<M.w;i++){const t=T(i,j);
  if(t===TK.CL){const top=T(i,j-1)!==TK.CL,bot=T(i,j+1)!==TK.CL,lf=T(i-1,j)!==TK.CL,rt=T(i+1,j)!==TK.CL;
   for(let y=0;y<16;y++)for(let x=0;x<16;x++){const wy=j*16+y,wx=i*16+x,b=BAND[((wy/5|0)+(fH(wx>>3,wy>>2,31)<.15?1:0))%BAND.length],n=(fH(wx,wy,32)-.5)*18,o=(wy*W+wx)*4;let R=b[0]+n,G=b[1]+n*.8,B=b[2]+n*.6;
    if(fH(wx>>1,wy,33)<.025){R*=.62;G*=.6;B*=.58}   // rachadura
    if(top&&y<2){R=230;G=180;B=124}else if(top&&y<4){R+=18;G+=14;B+=10}
    if(bot&&y>=11){const k=.55+.08*(15-y);R*=k;G*=k;B*=k}
    if(lf&&x<2){R*=1.08;G*=1.06;B*=1.04}if(rt&&x>13){R*=.82;G*=.8;B*=.78}
    d[o]=Math.min(255,R);d[o+1]=Math.min(255,G);d[o+2]=Math.min(255,B);d[o+3]=255}}
  else if(t!==TK.WA&&nearW(M,i,j,2)){   // beira do oásis: areia molhada em anel suave (distância até a água, com ruído)
   const WT=[];for(let b2=-2;b2<=2;b2++)for(let a2=-2;a2<=2;a2++)if(T(i+a2,j+b2)===TK.WA)WT.push([(i+a2)*16,(j+b2)*16]);
   for(let y=0;y<16;y++)for(let x=0;x<16;x++){const px=i*16+x,py=j*16+y;let md=99;for(const w of WT){const dx=Math.max(w[0]-px,0,px-(w[0]+15)),dy=Math.max(w[1]-py,0,py-(w[1]+15));md=Math.min(md,Math.hypot(dx,dy))}
    const k=Math.max(0,1-(md+(fH(px>>1,py>>1,46)-.5)*7)/22);if(k<=0)continue;const f=1-.2*k,o=(py*W+px)*4;d[o]*=f;d[o+1]*=f*.98;d[o+2]*=f*.95}}}
 g.putImageData(D,0,0);
 for(let j=0;j<M.h;j++)for(let i=0;i<M.w;i++){if(T(i,j)===TK.WA||!nearW(M,i,j,1))continue;const h=fH(i,j,41);
  if(h<.7){for(let k=0;k<5;k++){const x=i*16+3+((fH(i,j*7+k,42)*10)|0),y=j*16+12-((fH(i*3+k,j,43)*4)|0),hh=5+((fH(k,i+j,44)*6)|0);g.fillStyle=k%2?'#4f8a3a':'#6aa84a';g.fillRect(x,y-hh,1,hh);g.fillStyle='#8a6a3a';if(k===2)g.fillRect(x,y-hh-2,1,2)}}
  if(h>.82){g.fillStyle='#9a8a78';g.fillRect(i*16+5,j*16+9,5,3);g.fillStyle='#c0b0a0';g.fillRect(i*16+6,j*16+9,3,1)}}
 for(let j=0;j<M.h;j++)for(let i=0;i<M.w;i++){if(T(i,j)!==TK.WA)continue;const edge=[[1,0],[-1,0],[0,1],[0,-1]].some(q=>T(i+q[0],j+q[1])!==TK.WA);if(edge&&fH(i,j,45)<.35){g.fillStyle='#3f8a4a';g.beginPath();g.ellipse(i*16+8,j*16+8,4,2.5,0,0,PI2);g.fill();g.fillStyle='#6abf6a';g.fillRect(i*16+6,j*16+7,3,1)}}}

/* ---------- boca da mina (desenhada uma vez) ---------- */
let CVC=null;
function k7CaveCv(){if(CVC)return CVC;const W=84,H=78,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const BAND=['#b87a44','#c98c52','#a56a3a','#d8a066','#be8048','#9a6234'];
 /* maciço de arenito */
 for(let y=0;y<60;y++)for(let x=0;x<W;x++){const dx=(x-42)/41,dy=(y-58)/56,e=fH(x>>2,y>>2,51)*.12;if(dx*dx+dy*dy>1-e)continue;let c=BAND[((y/4|0)+(fH(x>>3,y>>2,52)<.2?1:0))%BAND.length];
  if(dx*dx+dy*dy>.9-e)c=y<30?'#e6b47c':'#8a5a30';else if(x>60&&y>20)c=y%4?'#a56a3a':'#8f5a30';R(x,y,1,1,c);if(fH(x,y,53)<.02)R(x,y,1,1,'#6a3e1e')}
 for(let x=6;x<W-6;x++){R(x,58,1,2,'#6a4224')}   // sombra no pé do maciço
 /* boca: arco escuro com fundo em degradê */
 const mx=42,mb=58,hw=14,ht=32;for(let y=mb-ht;y<mb;y++)for(let x=mx-hw;x<=mx+hw;x++){const u=(x-mx)/hw,top=mb-ht*Math.sqrt(Math.max(0,1-u*u));if(y<top)continue;const k=(y-top)/(mb-top+1),dd=Math.abs(u);R(x,y,1,1,dd>.85?'#2a160c':k<.25?'#1a0e08':dd<.5?'#060302':'#0e0805')}
 for(let x=mx-hw-1;x<=mx+hw+1;x++){const u=(x-mx)/(hw+1),top=Math.round(mb-(ht+1)*Math.sqrt(Math.max(0,1-u*u)));R(x,top,1,1,'#7a4a26')}
 /* escoras: dois pés, viga com pregos e mão-francesa */
 const post=(x)=>{R(x,30,4,28,'#6a4422');R(x,30,1,28,'#8a5c30');R(x+3,30,1,28,'#4a2e16');for(let y=34;y<56;y+=7)R(x,y,4,1,'#5a381c')};post(mx-hw-1);post(mx+hw-2);
 R(mx-hw-4,26,2*hw+8,5,'#7a5028');R(mx-hw-4,26,2*hw+8,1,'#9a6a38');R(mx-hw-4,30,2*hw+8,1,'#4a2e16');for(let x=mx-hw-2;x<mx+hw+4;x+=6)R(x,28,1,1,'#2a2a2a');
 for(let k=0;k<5;k++){R(mx-hw+3+k,31+k,2,1,'#5a381c');R(mx+hw-4-k,31+k,2,1,'#5a381c')}
 /* lanterna pendurada */
 R(mx-hw+4,31,1,4,'#2a2a30');R(mx-hw+2,35,5,6,'#2a2a30');R(mx-hw+3,36,3,4,'#ffd890');R(mx-hw+3,36,1,4,'#fff4c8');R(mx-hw+2,41,5,1,'#1a1a20');
 /* trilho saindo para a areia */
 for(let y=56;y<H;y++){const k=(y-56)/(H-56),sp=7+k*7;R(Math.round(mx-sp),y,1,1,'#5a5a64');R(Math.round(mx+sp),y,1,1,'#5a5a64');R(Math.round(mx-sp)-1,y,1,1,'#3a3a42');if((y-56)%4===0){R(Math.round(mx-sp)-3,y,Math.round(sp*2)+7,2,'#6a4826');R(Math.round(mx-sp)-3,y,Math.round(sp*2)+7,1,'#8a6234')}}
 /* carrinho com minério */
 const cx=8,cy=58;R(cx,cy,16,9,'#4a4a54');R(cx,cy,16,1,'#6a6a76');R(cx+1,cy+1,14,1,'#5a5a64');R(cx,cy+8,16,1,'#2a2a30');for(const[a,b,c]of[[3,-3,'#c87a3a'],[7,-4,'#a06a3a'],[11,-3,'#d89a4a'],[5,-1,'#8a5a2a'],[9,-2,'#e0a860']])R(cx+a,cy+b,3,3,c);
 R(cx+2,cy+9,4,4,'#2a2a30');R(cx+10,cy+9,4,4,'#2a2a30');R(cx+3,cy+10,2,2,'#6a6a76');R(cx+11,cy+10,2,2,'#6a6a76');
 /* placa MINA */
 const px=66,py=40;R(px+6,py+6,2,20,'#5a381c');R(px,py,16,8,'#8a5c30');R(px,py,16,1,'#a87444');R(px,py+7,16,1,'#5a381c');
 const L={M:['10001','11011','10101','10001','10001'],I:['111','010','010','010','111'],N:['1001','1101','1011','1001','1001'],A:['0110','1001','1111','1001','1001']};let lx=px+2;
 for(const ch of'MINA'){const G=L[ch];for(let y=0;y<5;y++)for(let x=0;x<G[y].length;x++)if(G[y][x]==='1')R(lx+x,py+2+y*1,1,1,'#2a1a0e');lx+=G[0].length+(ch==='M'?0:0)+0;lx+=0}
 /* pedras soltas */
 for(const[x,y,w]of[[28,62,4],[58,64,5],[72,60,3],[2,52,4]]){R(x,y,w,3,'#a56a3a');R(x,y,w,1,'#d8a066');R(x,y+2,w,1,'#7a4a26')}
 return CVC=cv}
function k7CaveDr(c,q){const cv=k7CaveCv();c.save();c.imageSmoothingEnabled=false;c.drawImage(cv,Math.round(q.x-36),Math.round(q.y-112),cv.width*2,cv.height*2);
 c.globalCompositeOperation='lighter';const lx=q.x-36+(42-14+4)*2,ly=q.y-112+38*2;c.globalAlpha=.22+.07*Math.sin(HUB.t*5);c.fillStyle=RG(c,lx,ly,2,70,'#ffb347','#ffb34700');c.fillRect(lx-70,ly-70,140,140);c.restore()}

/* ---------- palmeiras: cortar, toco, voltam em 5 dias ---------- */
function k7Palm(o){const h=hb(),dmg=1+(h.tool.machado|0);o.hp=(o.hp==null?4:o.hp)-dmg;sfx('hit');NF.burst(o.x,o.y-34,'#8a6a3a',8,{speed:110});NF.shake&&NF.shake(1);if(o.hp>0)return;
 o.stump=1;gat().tree[gk('deserto',o.tx,o.ty)]=hday();inv.add('madeira',4+(rd()*4|0));inv.add('fibra',1+(rd()*2|0));h.stats.chop=(h.stats.chop|0)+1;NF.burst(o.x,o.y-50,'#5aa84a',14,{speed:150});hudMsg('+madeira · a palmeira volta em 5 dias','#c8a070');saveSoon('')}
HUB.ints.push((L,C)=>{if(!C||!ARN.cur||ARN.cur.id!=='deserto')return;let best=null,bd=52;for(const o of C.M.obj){if(!o.palm||o.stump)continue;const d=Math.hypot(o.x-player.x,o.y-player.y);if(d<bd){bd=d;best=o}}
 if(best)L.push({x:best.x,y:best.y-10,r:52,n:'Cortar palmeira ('+tName('machado')+')',fn:()=>k7Palm(best),lh:70})});
NF.on('hub:enter',e=>{if(!e||e.id!=='deserto')return;const C=curC();if(!C)return;const G=gat().tree,d=hday();for(const o of C.M.obj){if(!o.palm)continue;const k=gk('deserto',o.tx,o.ty);o.stump=G[k]!=null&&d-G[k]<5?1:0;if(!o.stump)o.hp=o.hp0||4}});
NF.des87={fish:NFI,cave:k7CaveCv,palms:()=>{const C=curC();return C?C.M.obj.filter(o=>o.palm):[]},chop:o=>k7Palm(o)};
}
