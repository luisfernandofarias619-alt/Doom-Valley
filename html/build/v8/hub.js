/* ===== v8.0 · MORADORES COM ASSETS, BICHOS E PAISAGEM VIVA =====
   Análise humana: "não gostei dos npcs que você criou, use um asset"; "o gráfico parece sem alma".
   - Moradores: sprites animados do Brakkosaur Basic Pack (16 x 32, quatro direções, caminhada de 4 quadros), na mesma
     densidade de pixel do hub (1 pixel de arte = 2 unidades). Ossian usa o Pixel Gnome (homem). O Rato-Rei ganha a coroa.
     Os retratos do pacote aparecem na conversa (painel do morador).
   - Figurantes na Cidade de dia (senhora do pacote Brakkosaur e a gnoma), andando de verdade pela praça.
   - Bichos (Wild Life, desenhados à mão): pássaros bicam o chão e voam quando o Nick chega perto, esquilos sentam e
     fogem correndo, tartarugas passeiam e se escondem no casco. Só em regiões abertas e no Jardim, de dia.
   - Jardim: fileira de árvores e arbustos da estação (Brakkosaur, 4 estações) na borda de cima, vaga-lumes à noite. */
{
/* v8.1: o Rato-Rei voltou ao desenho original (pedido do criador: o humano de coroa ficou feio e o nome perdeu o sentido) */
const NPCMAP={augusto:[0,0],celeste:[7,4],teo:[5,8],iara:[2,6],nina:[6,1],lune:[8,7],viajante:[4,5],ossian:['gm',-1]};
function v8npc(c,id,x,y,t,v,fl,mv){const M=NPCMAP[id];if(!M||!ATL.v8hub||!atl('v8hub'))return false;const s=GP,X=Math.round(x/2)*2,Y=Math.round(y/2)*2;
 c.save();c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(X,Y,6*s,2.2*s,0,0,PI2);c.fill();c.restore();
 if(M[0]==='gm'||M[0]==='gw'){const an=M[0]+'_'+(mv?'w':'i')+(v==='b'?'b':v==='s'?'s':'f'),n=v8n('v8hub',an)||1,fr=mv?Math.floor(t*7)%n:(((t+id.length)%3.5)<.15?1:0);return v8img(c,'v8hub',an,fr,X,Y,s,{sm:false,fx:v==='s'&&fl?-1:1})}
 const base=v==='b'?8:v==='s'?(fl?12:4):0,fr=base+(mv?Math.floor(t*8)%4:0);if(!v8img(c,'v8hub','n'+M[0],fr,X,Y,s,{sm:false}))return false;
 return true}
NF.v8npc=v8npc;
{const _ns=nSpr;nSpr=function(c,id,x,y,t,dir,mv){if(NF.folkOld||!NPCMAP[id])return _ns.apply(this,arguments);const z=id==='rato'&&nWhere('rato').why,st=folkFace('n:'+id,x,y,mv);
 if(!v8npc(c,id,x,y,t,st.v,st.fl,mv))return _ns.apply(this,arguments);
 if(z){c.save();c.fillStyle='#cfd6de';c.font='bold 10px monospace';c.globalAlpha=.6+.4*Math.sin(t*2);c.fillText('z',x+14,y-56-(t*8%10));c.restore()}}}
{const _df=drawFolk;drawFolk=function(c,x,y,col,t,k){const id=k==='merc'?'ossian':k==='pesq'?'lune':k==='viaj'?'viajante':null;if(!id||NF.folkOld)return _df.apply(this,arguments);
 const st=folkFace('g:'+k,x,y,false);if(!v8npc(c,id,x,y,t,st.v,st.fl,false))_df.apply(this,arguments)}}
/* retrato na conversa */
{const _tk=talk;talk=function(id,o){const r=_tk.apply(this,arguments);try{const M=NPCMAP[id],el=NF.pEl;if(M&&M[1]>=0&&el&&!el.querySelector('.v8por')){const u=cutURL('v8hub','por',M[1],96);if(u){const im=document.createElement('img');im.className='v8por';im.src=u;im.alt='';el.prepend(im)}}}catch(e){}return r}}
/* ---------- figurantes na Cidade ---------- */
const EXT={L:[],reg:null};
function walkable(x,y){if(isReg()){const C=curC();if(!C)return false;const M=C.M,i=x/TL|0,j=y/TL|0;if(i<1||j<1||i>=M.w-1||j>=M.h-1)return false;const k=j*M.w+i;if(M.so[k])return false;const tk=M.t[k];return tk!==TK.WA&&tk!==TK.DW&&tk!==TK.SW&&tk!==TK.WL&&tk!==TK.CL}
 if(ARN.cur&&ARN.cur.id==='jardim')return gIn(x,y,60);return false}
const grassy=(x,y)=>{if(!isReg())return ARN.cur&&ARN.cur.id==='jardim'&&gIn(x,y,70);const C=curC();if(!C)return false;const M=C.M,i=x/TL|0,j=y/TL|0,k=j*M.w+i;if(!walkable(x,y))return false;const tk=M.t[k];return tk===TK.GR||tk===TK.FG||tk===TK.TG||tk===TK.FL||tk===TK.PA};
function extUpd(dt){const id=ARN.cur&&ARN.cur.id,day=!GL.night||GL.night<.5;if(id!==EXT.reg){EXT.reg=id;EXT.L.length=0;if(id==='cidade'&&day){for(const k of[1,'gw']){for(let n=0;n<30;n++){const v=vwR(),x=v.x0+rd()*(v.x1-v.x0),y=v.y0+rd()*(v.y1-v.y0);if(walkable(x,y)&&Math.hypot(x-player.x,y-player.y)>120){EXT.L.push({k,id:k===1?'cida':'fenna',x,y,tx:x,ty:y,w:0,t:rd()*5});break}}}}}
 for(const e of EXT.L){e.t+=dt;if(e.w<=0){if(Math.hypot(e.tx-e.x,e.ty-e.y)<6){e.w=2+rd()*4;for(let n=0;n<12;n++){const a=rd()*PI2,r=80+rd()*160,x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r;if(walkable(x,y)){e.tx=x;e.ty=y;break}}}
   else{const a=Math.atan2(e.ty-e.y,e.tx-e.x),nx=e.x+Math.cos(a)*42*dt,ny=e.y+Math.sin(a)*42*dt;if(walkable(nx,ny)){e.x=nx;e.y=ny}else{e.tx=e.x;e.ty=e.y}}}else e.w-=dt}}
function extDraw(c,front){for(const e of EXT.L){if((e.y>=player.y)!==front)continue;extOne(c,e)}}
function extOne(c,e){{const mv=e.w<=0&&Math.hypot(e.tx-e.x,e.ty-e.y)>6,st=folkFace('x:'+e.k,e.x,e.y,mv);
 if(e.k==='gw'){const an='gw_'+(mv?'w':'i')+(st.v==='b'?'b':st.v==='s'?'s':'f'),n=v8n('v8hub',an)||1;c.save();c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(e.x,e.y,6*GP,2*GP,0,0,PI2);c.fill();c.restore();v8img(c,'v8hub',an,mv?Math.floor(e.t*7)%n:0,Math.round(e.x),Math.round(e.y),GP,{sm:false,fx:st.v==='s'&&st.fl?-1:1})}
 else{const base=st.v==='b'?8:st.v==='s'?(st.fl?12:4):0;c.save();c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(e.x,e.y,6*GP,2*GP,0,0,PI2);c.fill();c.restore();v8img(c,'v8hub','n'+e.k,base+(mv?Math.floor(e.t*8)%4:0),Math.round(e.x),Math.round(e.y),GP,{sm:false})}}}
/* ---------- bichos ---------- */
const CRT={L:[],t:2,reg:null};
function crtUpd(dt){const id=ARN.cur&&ARN.cur.id;if(V6.scn!=='garden'||!id){CRT.L.length=0;return}if(id!==CRT.reg){CRT.reg=id;CRT.L.length=0;CRT.t=1.5}
 const out=id==='jardim'||(HRG[id]&&HRG[id].out),day=!GL.night||GL.night<.45;
 const cap=id==='jardim'||id==='deserto'?2:id==='cidade'?3:4;   // v8.7: poucos bichos na fazenda
 if(out&&day&&!GL.inv&&(CRT.t-=dt)<=0&&CRT.L.length<cap){CRT.t=id==='jardim'?9+rd()*9:3+rd()*4;const v=vwR();for(let n=0;n<14;n++){const x=v.x0+50+rd()*(v.x1-v.x0-100),y=v.y0+70+rd()*(v.y1-v.y0-120);if(Math.hypot(x-player.x,y-player.y)<200||!grassy(x,y))continue;
   const r=rd(),k=id==='praia'?(r<.6?'bi':'tu'):id==='deserto'?'bi':(r<.6?'bi':'sq');CRT.L.push({k,x,y,st:0,t:0,f:rd()<.5?1:-1,vx:0,vy:0,al:0});break}}   // v8.7: tartaruga só na praia
 for(let i=CRT.L.length-1;i>=0;i--){const b=CRT.L[i];b.t+=dt;b.al=Math.min(1,b.al+dt*2);const d=Math.hypot(player.x-b.x,player.y-b.y),v=vwR();
  if(b.k==='bi'){if(b.st===0&&d<110){b.st=1;b.t=0;b.f=player.x<b.x?1:-1;b.vx=b.f*150;b.vy=-110}if(b.st===1){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy-=20*dt}}
  else if(b.k==='sq'){if(b.st===0&&d<120){b.st=1;b.t=0;b.f=player.x<b.x?1:-1}if(b.st===1){const nx=b.x+b.f*170*dt;if(walkable(nx,b.y))b.x=nx;else b.al-=dt*3}}
  else{if(d<90){b.st=2;b.hd=2.5}if(b.st===2){b.hd-=dt;if(b.hd<=0&&d>=90)b.st=0}else{if(!b.tx||b.t>5){b.t=0;b.tx=b.x+(rd()-.5)*120;b.ty=b.y+(rd()-.5)*60}const a=Math.atan2(b.ty-b.y,b.tx-b.x),nx=b.x+Math.cos(a)*14*dt,ny=b.y+Math.sin(a)*14*dt;if(walkable(nx,ny)&&Math.hypot(b.tx-b.x,b.ty-b.y)>3){b.x=nx;b.y=ny;b.dir=Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?(Math.cos(a)>0?'r':'l'):(Math.sin(a)>0?'d':'u')}}}
  if(b.x<v.x0-140||b.x>v.x1+140||b.y<v.y0-200||b.y>v.y1+140||b.al<0||b.t>60)CRT.L.splice(i,1)}}
function crtDraw(c,front){for(const b of CRT.L){if((b.y>=player.y)!==front)continue;crtOne(c,b)}}
function crtOne(c,b){{let an,fr;
 if(b.k==='bi'){an=b.st?(b.f>0?'bi_fl':'bi_fr'):(b.f>0?'bi_pl':'bi_pr');fr=b.st?Math.floor(b.t*14):((b.t*3|0)%3===0?Math.floor(b.t*10)%4:0)}
 else if(b.k==='sq'){an=b.st?(b.f>0?'sq_rl':'sq_rr'):(b.f>0?'sq_sl':'sq_sr');fr=b.st?Math.floor(b.t*12):(((b.t%3)<.2)?1:0)}
 else{if(b.st===2){an='tu_hd';fr=3}else{an='tu_w'+(b.dir||'d');fr=Math.floor(b.t*4)}}
 c.save();c.globalAlpha=Math.max(0,Math.min(1,b.al));if(b.k!=='bi'||!b.st){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(b.x,b.y,5*GP,1.6*GP,0,0,PI2);c.fill()}v8img(c,'v8hub',an,fr,Math.round(b.x),Math.round(b.y),GP,{sm:false});c.restore()}}
/* ---------- árvores e arbustos da estação no Jardim; vaga-lumes à noite ---------- */
const JD={key:'',L:[],ff:[]};
function jdBuild(A){const k=A.w+'x'+A.h+':'+(V6.D?V6.D.garden.stage:0);if(JD.key===k)return;JD.key=k;JD.L=[];const rn=arRng(990),near=(x,y,r)=>(GL.st||[]).some(s=>Math.hypot(s.x-x,s.y-y)<r);
 for(let x=A.t+60;x<A.w-A.t-40;x+=86+rn()*40){const y=A.t+64+rn()*22;if(near(x,y+40,110))continue;JD.L.push({k:rn()<.4?'pine':'tree',x,y})}
 for(let n=0;n<9;n++){const cx=A.t+80+rn()*(A.w-2*A.t-160),cy=A.t+140+rn()*(A.h-2*A.t-240);for(let m=0;m<3;m++){const x=cx+(rn()-.5)*70,y=cy+(rn()-.5)*36;if(near(x,y,100)||!gIn(x,y,60))continue;JD.L.push({k:'bush',x,y,v:rn()*4|0})}}
 JD.L.sort((a,b)=>a.y-b.y)}
function jdDraw(c,A){if(!A||A.id!=='jardim'||!ATL.v8hub)return;jdBuild(A);const se=hSeason(),row=[0,0,3,2][se]||0,v=vwR();
 for(const d of JD.L){if(d.x<v.x0-80||d.x>v.x1+80||d.y<v.y0-40||d.y>v.y1+180)continue;if(d.k==='bush')v8img(c,'v8hub','bush'+row,d.v,d.x,d.y,GP,{sm:false});else{c.save();c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(d.x,d.y,20*GP*.6,5*GP*.6,0,0,PI2);c.fill();c.restore();v8img(c,'v8hub',d.k,row,d.x,d.y,GP,{sm:false})}}}
function ffDraw(c){const out=ARN.cur&&(ARN.cur.id==='jardim'||(HRG[ARN.cur.id]&&HRG[ARN.cur.id].out));if(!out||V6.scn!=='garden'||!GL.night||GL.night<.4)return;const v=vwR(),tg=gameTime;if(JD.ff.length<22)for(let i=0;i<22;i++)JD.ff.push({x:rd(),y:rd(),p:rd()*6.3,s:.3+rd()*.6});
 c.save();c.globalCompositeOperation='lighter';for(const f of JD.ff){f.p+=.016*f.s;const x=v.x0+((f.x*(v.x1-v.x0)+Math.sin(f.p)*30+tg*6*f.s)%(v.x1-v.x0)),y=v.y0+f.y*(v.y1-v.y0)+Math.cos(f.p*1.3)*16,a=(.3+.7*Math.max(0,Math.sin(f.p*2.2)))*GL.night;
  c.globalAlpha=a*.3;c.fillStyle='#d8ff7a';c.beginPath();c.arc(x,y,5,0,PI2);c.fill();c.globalAlpha=a;c.fillRect(x-1,y-1,2,2)}c.restore()}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(V6.scn==='garden'){safe(extUpd,dt);safe(crtUpd,dt)}else{EXT.L.length=0;CRT.L.length=0;EXT.reg=null}}}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){if(_rb)_rb.apply(this,arguments);if(V6.scn==='garden'&&!isReg()){safe(extDraw,ctx,false);safe(crtDraw,ctx,false)}}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(V6.scn==='garden'&&!isReg()){safe(extDraw,ctx,true);safe(crtDraw,ctx,true)}if(_ra)_ra.apply(this,arguments)}}
/* v8.1: nas regiões do hub os figurantes e os bichos entram no passe único ordenado por profundidade (fixes3.js) */
NF.v8actors=add=>{for(const e of EXT.L)add(e.y,()=>extOne(ctx,e));for(const b of CRT.L)add(b.y,()=>crtOne(ctx,b))};
NF.v8ext=()=>EXT.L;   // v8.1: vaga-lumes removidos (pedido do criador)
/* v8.1: as árvores e arbustos soltos no Jardim saíram (ficavam por cima das áreas de uso e sem colisão) */
}
