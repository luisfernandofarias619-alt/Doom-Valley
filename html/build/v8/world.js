/* ===== v8.1 · TERRENO, CASAS, MÓVEIS E O NICK COM ASSETS (atlas v8w) =====
   Pedido do criador: "terreno e casas mais bonitas, talvez usando assets"; "o personagem é muito baixo comparado aos
   outros e parece desconexo"; computador, mesa sem cadeiras, fonte, buraco da caverna, carpintaria, laboratório, fogão e
   "mesa de 3 barras" do ferreiro e churrasqueira feios.
   - Chão das regiões: texturas do Pixel Farm (grama, flores, terra, areia) e o calçamento do Brakkosaur, com a borda da
     grama avançando sobre a terra em dentes irregulares (nada de emenda reta). No inverno fica a neve de antes.
   - Casas: telhado de telhas do Brakkosaur tingido na cor de cada prédio, paredes de enxaimel, tábua ou tora, porta e
     janelas do mesmo pacote. A Ferraria usa a casa da ferradura do Cozy Town. Fonte da praça do Cozy Town.
   - Árvores das regiões: as do Brakkosaur, que mudam com a estação (as mesmas da mata além da borda).
   - Interiores: móveis do Brakkosaur (camas, mesas com cadeiras, fogão, geladeira, estantes, balcões, tapetes, quadros),
     forja animada do Reclaim e bigorna do Cozy Town na Ferraria, tanques, consoles e maca de exame do Reclaim no
     Laboratório (que ficou maior e com mais coisas para ver). Computador do Nick: mesa de verdade com monitor.
   - Nick: corpo do jogador A do Brakkosaur com o figurino do Nick (sobretudo escuro, faixa ciano, cabelo escuro), da mesma
     altura e estilo dos moradores. A mira, o clarão do tiro, o contorno e o piscar de dano continuam iguais.
   - Caverna do Deserto: boca de mina com escoramento de madeira e lanterna. Churrasqueira: ver farm87.js (v8.7). */
{
const W8=()=>!!(ATL.v8w&&atl('v8w'));
const fr8=(anim,i)=>{const L=ATL.v8w&&ATL.v8w[anim];return L?L[((i|0)%L.length+L.length)%L.length]:null};
const dw=(c,anim,i,x,y,o)=>v8img(c,'v8w',anim,i|0,Math.round(x/2)*2,Math.round(y/2)*2,GP,Object.assign({sm:false},o||{}));
/* pixels de um quadro (para pintar o chão por ImageData) */
const PXC={};
function px8(anim,i){const k=anim+':'+i;if(PXC[k])return PXC[k];const f=fr8(anim,i),im=atl('v8w');if(!f||!im)return null;const cv=document.createElement('canvas');cv.width=f[2];cv.height=f[3];const g=cv.getContext('2d');g.drawImage(im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);return PXC[k]=g.getImageData(0,0,f[2],f[3]).data}

/* ---------- 1) chão ---------- */
const GRASSY=new Set([TK.GR,TK.FL,TK.FG,TK.TG]),LOWT=new Set([TK.PA,TK.ST,TK.SA,TK.DU]);
function texOf(t,s,i,j,seed){const h=fH(i,j,seed+71);
 if(t===TK.GR)return h<.05?['tgf',(h*60|0)%3]:[s===2?'tga':'tg',s===2?0:(h*3|0)];
 if(t===TK.FL)return['tgf',(h*3|0)];if(t===TK.FG)return['tgd',0];if(t===TK.TG)return[s===2?'tga':'tg',(h*3|0)];
 if(t===TK.PA)return['td',(h*2|0)];if(t===TK.ST)return['tc',(h*3|0)];if(t===TK.SA||t===TK.DU)return['ts',0];return null}
{const _pm=paintMap;paintMap=function(M,s,seed){const r=_pm.apply(this,arguments);if(!W8()||s===3)return r;try{
 const g=r[0].getContext('2d'),aw=r[1],ah=r[2],D=g.getImageData(0,0,aw,ah),d=D.data,TX=[];
 const put=(P,i,j)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const o=((j*16+y)*aw+i*16+x)*4,q=(y*16+x)*4;d[o]=P[q];d[o+1]=P[q+1];d[o+2]=P[q+2];d[o+3]=255}};
 for(let j=0;j<M.h;j++)for(let i=0;i<M.w;i++){const t=M.t[j*M.w+i],T=texOf(t,s,i,j,seed);if(!T)continue;const P=px8(T[0],T[1]);if(!P)continue;put(P,i,j);TX[j*M.w+i]=P}
 /* a grama avança sobre terra, areia e pedra em dentes irregulares, com uma sombra de 1 px na ponta */
 for(let j=0;j<M.h;j++)for(let i=0;i<M.w;i++){const t=M.t[j*M.w+i];if(!GRASSY.has(t))continue;const P=TX[j*M.w+i];if(!P)continue;
  for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+di,nj=j+dj;if(ni<0||nj<0||ni>=M.w||nj>=M.h)continue;const u=M.t[nj*M.w+ni];if(!LOWT.has(u))continue;
   for(let k=0;k<16;k++){const dep=1+(fH(i*31+k,j*17+di*3+dj*5,seed+13)*3.2|0);for(let e=0;e<=dep;e++){
     const x=di===1?ni*16+e:di===-1?ni*16+15-e:ni*16+k,y=dj===1?nj*16+e:dj===-1?nj*16+15-e:nj*16+k,o=(y*aw+x)*4;
     if(e===dep){d[o]=d[o]*.72;d[o+1]=d[o+1]*.72;d[o+2]=d[o+2]*.72;continue}
     const sx=di?((x%16)+16)%16:k,sy=dj?((y%16)+16)%16:k,q=(sy*16+sx)*4;d[o]=P[q];d[o+1]=P[q+1];d[o+2]=P[q+2]}}}}
 g.putImageData(D,0,0)}catch(e){errs.push('v8 chão: '+e.message)}return r}}


/* ---------- 1b) chão do Jardim: mesma grama e terra das regiões (o lago, a cerca e as bordas ficam como eram) ---------- */
{const _gg=gGround;gGround=function(A){const r=_gg.apply(this,arguments);if(!W8()||!A||!A.gc)return r;const SN=V6.D?hSeason():0;if(SN===3)return r;try{
 const cv=A.gc,g=cv.getContext('2d'),aw=cv.width,ah=cv.height,D=g.getImageData(0,0,aw,ah),d=D.data,o=gOff();
 const GR=[['#132a1a','#16301e','#1a3822','#1f4127','#24492d','#2a5634','#0f2416','#356b3f'],['#12301a','#16361e','#1a3e22','#1f4627','#244e2d','#2a5634','#0f2416','#356b3f'],['#2a2a14','#323018','#3a361a','#2c2a16','#3e3a1c','#5a4a1e','#2a2410','#7a5a22']][SN].map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
 const PA=[[0x3a,0x33,0x28],[0x4a,0x40,0x33],[0x5d,0x51,0x41]];
 const near=(L,r,g2,b,lim)=>{for(const c of L){const dd=Math.abs(c[0]-r)+Math.abs(c[1]-g2)+Math.abs(c[2]-b);if(dd<=lim)return true}return false};
 const T={};const tex=(i,j)=>{const h=fH(i,j,4471);const k=h<.06?['tgf',(h*50|0)%3]:[SN===2?'tga':'tg',SN===2?0:(h*3|0)];const key=k[0]+k[1];return T[key]||(T[key]=px8(k[0],k[1]))};
 const ox=Math.round(o[0]/GP),oy=Math.round(o[1]/GP),dirt=[px8('td',0),px8('td',1)];
 for(let y=0;y<ah;y++)for(let x=0;x<aw;x++){const q=(y*aw+x)*4,R=d[q],G2=d[q+1],B=d[q+2];const wx=x+ox,wy=y+oy,i=Math.floor(wx/16),j=Math.floor(wy/16),u=(((wy%16)+16)%16*16+((wx%16)+16)%16)*4;
  if(near(GR,R,G2,B,26)){const P=tex(i,j);if(P){d[q]=P[u];d[q+1]=P[u+1];d[q+2]=P[u+2]}}
  }   // v8.7: o caminho de pedra original volta (o criador achou bem mais bonito e detalhado que a terra lisa)
 g.putImageData(D,0,0)}catch(e){errs.push('v8 jardim: '+e.message)}return r}}
/* ---------- 2) casas ---------- */
function tintTo(g,x,y,w,h,col){g.save();g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(x,y,w,h);g.globalCompositeOperation='destination-over';g.restore()}
function tile(g,anim,x,y,w,h,ox,oy){const f=fr8(anim,0),im=atl('v8w');if(!f)return;const fw=f[2],fh=f[3];for(let yy=y;yy<y+h;yy+=fh-(oy||0)*2)for(let xx=x;xx<x+w;xx+=fw){const cw=Math.min(fw,x+w-xx),ch=Math.min(fh-(oy||0),y+h-yy);g.drawImage(im,f[0],f[1]+(oy||0),cw,ch,xx,yy,cw,ch)}}
const WALLK={pref:'wallP',cafe:'wallW',carp:'wallL',lab:'wallP',c1:'wallW',c2:'wallP',c3:'wallL',iara:'wallW'};
function bld8(k,w,h,o){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;const im=atl('v8w');
 const roof=o.roof||'#7a2a22',wh=Math.round(h*.5),ry=h-wh;
 /* telhado: trapézio de telhas tingidas */
 const rc=document.createElement('canvas');rc.width=w;rc.height=ry+2;const r=rc.getContext('2d');r.imageSmoothingEnabled=false;tile(r,'roof',0,0,w,ry+2,0,4);
 r.globalCompositeOperation='multiply';r.fillStyle=roof;r.fillRect(0,0,w,ry+2);r.globalCompositeOperation='screen';r.fillStyle=hshade(roof,.35);r.fillRect(0,0,w,ry+2);
 r.globalCompositeOperation='destination-in';r.beginPath();const t0=Math.round(w*.12);r.moveTo(t0,0);r.lineTo(w-t0,0);r.lineTo(w,ry+2);r.lineTo(0,ry+2);r.closePath();r.fill();
 g.drawImage(rc,0,0);g.fillStyle=hshade(roof,.45);g.fillRect(t0,0,w-2*t0,2);g.fillStyle='rgba(0,0,0,.18)';for(let y=4;y<ry;y+=6){const k=y/ry,x0=Math.round(t0*(1-k));g.fillRect(x0,y,w-2*x0,1)}
 if(o.snow){g.fillStyle='#e8f0f6';for(let y=0;y<ry;y+=3){const k=y/ry,x0=Math.round(t0*(1-k))+1;g.fillRect(x0,y,w-2*x0,1)}}
 /* chaminé */
 if(w>=96){const cx=Math.round(w*.72);g.fillStyle='#4a3a34';g.fillRect(cx,Math.round(ry*.12),8,Math.round(ry*.5));g.fillStyle='#6a5a50';g.fillRect(cx-1,Math.round(ry*.12)-2,10,3)}
 /* parede */
 tile(g,WALLK[k]||'wallP',2,ry,w-4,wh-2,0,0);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(2,ry,w-4,2);g.fillStyle=hshade(roof,.4);g.fillRect(0,ry-2,w,3);
 /* porta e janelas */
 const dbl=k==='pref'||k==='cafe';const df=fr8(dbl?'door2':'door1',0);const dx=Math.round(w/2-df[2]/2);g.drawImage(im,df[0],df[1],df[2],df[3],dx,h-df[3]-1,df[2],df[3]);
 const wf=fr8(k==='lab'?'win2':'win1',0);for(const wx of[8,w-8-wf[2],Math.round(w*.25)-wf[2]/2,Math.round(w*.75)-wf[2]/2]){if(Math.abs(wx+wf[2]/2-w/2)<df[2]/2+wf[2]/2+4)continue;if(wx<4||wx+wf[2]>w-4)continue;g.drawImage(im,wf[0],wf[1],wf[2],wf[3],Math.round(wx),ry+6,wf[2],wf[3])}
 if(o.sign){g.fillStyle='#2a1f16';g.fillRect(dx-6,ry+2,df[2]+12,6);g.fillStyle=o.sc||'#ffd23d';g.fillRect(dx-5,ry+3,df[2]+10,4)}
 g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,h-2,w,2);return cv}
{const _sb=sprBld;sprBld=function(k,w,h,o){if(!W8()||k==='bld'&&!o.roof)return _sb.apply(this,arguments);return sprK('b8_'+k+(o.sn||'')+w+'x'+h,w,h,g=>{if(k==='ferr'){const f=fr8('houseF',0),im=atl('v8w');g.drawImage(im,f[0],f[1],f[2],f[3],Math.round((w-f[2])/2),h-f[3],f[2],f[3])}else g.drawImage(bld8(k,w,h,o),0,0)})}}
/* Ferraria: a casa da ferradura tem 6 ladrilhos de largura; o prédio encolhe para a colisão bater com o desenho */
{const _ob=obld;obld=function(M,x,y,w,h,st,door){if(st&&st.k==='ferr'&&W8()&&w===9){x+=2;w=6}return _ob.call(this,M,x,y,w,h,st,door)}}
/* fonte da praça */
{const _f=HPROPS.fountain;HPROPS.fountain=function(){if(!W8())return _f.apply(this,arguments);return sprK('p8_fount',44,32,g=>{const f=fr8('fount',0);g.drawImage(atl('v8w'),f[0],f[1],f[2],f[3],Math.round((44-f[2])/2),32-f[3],f[2],f[3])})}}
/* a fonte da praça é a fonte octogonal animada do Deco (arte do criador), na mesma densidade de pixel do hub */

/* ---------- 3) árvores das regiões ---------- */
NF.on('hub:enter',e=>{if(!W8())return;const C=curC();if(!C)return;const row=()=>[0,0,3,2][hSeason()]||0;
 for(const o of C.M.obj){if(o.k!=='tree'||o.v8t||!(o.kind==='oak'||o.kind==='pine'||o.kind==='fruit'))continue;o.v8t=1;const d0=o.dr;
  o.dr=(c,q)=>{if(q.stump||!ATL.v8hub)return d0(c,q);c.save();c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(q.x+2,q.y-2,22,7,0,0,PI2);c.fill();c.restore();v8img(c,'v8hub',q.kind==='pine'?'pine':'tree',row(),Math.round(q.x),Math.round(q.y),GP,{sm:false})}}});

/* ---------- 4) móveis ---------- */
const FB=(anim,i,dy)=>(c,x,y,w,h)=>{if(!W8())return false;dw(c,anim,i||0,x+w/2,y+h+(dy||0));return true};
{const F0=Object.assign({},FURN),wrap=(k,f)=>{const o=F0[k];FURN[k]=function(c,x,y,w,h,q){if(W8()&&f(c,x,y,w,h,q)!==false)return;if(o)return o.apply(this,arguments)}};
 wrap('bed',(c,x,y,w,h)=>{dw(c,w>=80?'bedD':'bedS',0,x+w/2,y+h)});
 wrap('table',(c,x,y,w,h)=>{const k=w>=96?'tbl3':w>=64?'tbl2':'tbl1';if(w>=64){dw(c,'chC',0,x-6,y+h-2);dw(c,'chA',0,x+w+6,y+h-2)}dw(c,k,0,x+w/2,y+h);if(h>=64)dw(c,'chD',0,x+w/2,y+h+18)});   // v8.7: cadeiras viradas para a mesa (chC olha para a direita, chA para a esquerda, chD de costas)
 wrap('shelf',(c,x,y,w,h)=>{for(let xx=x;xx+28<=x+w+4;xx+=64)dw(c,(xx/64|0)%2?'shelf2':'shelf1',0,xx+32,y+h+8)});
 wrap('counter',(c,x,y,w,h)=>{for(let xx=x;xx<x+w-8;xx+=64)dw(c,'counter',(xx/64|0)%2,xx+32,y+h+2)});
 wrap('stove',(c,x,y,w,h)=>{dw(c,'stove',0,x+w/2-(w>40?16:0),y+h);if(w>40)dw(c,'fridge',0,x+w/2+16,y+h)});
 wrap('fridge',(c,x,y,w,h)=>{dw(c,'fridge',0,x+w/2,y+h)});
 wrap('rug',(c,x,y,w,h)=>{dw(c,'carpR',0,x+w/2,y+h/2)});
 wrap('anvil',(c,x,y,w,h)=>{dw(c,'anvil',0,x+w/2,y+h+2)});
 wrap('forge',(c,x,y,w,h)=>{dw(c,'forge',Math.floor(HUB.t*5)%2,x+w/2,y+h+4,{});c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.18+.08*Math.sin(HUB.t*9);c.fillStyle=RG(c,x+w/2,y+h-20,2,70,'#ff8a3d','#00000000');c.fillRect(x+w/2-70,y+h-90,140,140);c.restore()});
 wrap('term',(c,x,y,w,h)=>{dw(c,'cons',Math.floor(HUB.t*3),x+w/2,y+h+4,{sx:.75,sy:.75})});
 wrap('tank',(c,x,y,w,h)=>{dw(c,'tank',Math.floor(HUB.t*4+x),x+w/2,y+h+4,{sx:.6,sy:.6})});
 wrap('logs',(c,x,y,w,h)=>{for(let k=0;k<3;k++)dw(c,'pf_log',0,x+w/2-14+k*14,y+h-2-(k%2)*10);dw(c,'pf_log',0,x+w/2,y+h-22)});
 wrap('desk',(c,x,y,w,h)=>{dw(c,w>=96?'tbl3':'tbl2',0,x+w/2,y+h);dw(c,'chD',0,x+w/2,y+h+18)});
 wrap('bench',(c,x,y,w,h)=>{dw(c,'tbl3',0,x+w/2,y+h);dw(c,'pf_crate',0,x+w-10,y+h+4)})}
/* computador do Nick: escrivaninha com monitor e o brilho da dimensão selecionada */
{const _pc=hDrawPC;hDrawPC=function(c,x,y,w,h){if(!W8())return _pc.apply(this,arguments);dw(c,'tbl3',0,x+w/2,y+h);dw(c,'chD',0,x+w/2,y+h+20);
 const D=V6.D,sel=D&&D.garden.sel&&NF.dims&&NF.dims().find(d=>d.id===D.garden.sel),col=sel?sel.cor:'#b06aff',mx=Math.round(x+w/2)-20,my=Math.round(y+h)-62;
 const P=(i,j,ww,hh,cc)=>{c.fillStyle=cc;c.fillRect(mx+i*2,my+j*2,ww*2,hh*2)};
 P(0,0,20,14,'#1b1d26');P(1,1,18,11,'#0c0a18');P(9,14,2,3,'#2a2e3a');P(6,17,8,1,'#2a2e3a');P(22,4,5,13,'#22252f');P(23,5,3,1,'#3a3e4a');P(23,15,1,1,'#7dff9a');   // monitor e gabinete
 P(-4,18,7,2,'#3a3e4a');P(-3,18,5,1,'#4a4e5a');   // teclado
 const t=GL.t;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.55+.2*Math.sin(t*3);c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.ellipse(mx+20,my+13,7+Math.sin(t*2)*2,5,0,0,PI2);c.stroke();
 c.globalAlpha=.25;c.fillStyle=RG(c,mx+20,my+13,2,46,col,'#00000000');c.fillRect(mx-26,my-33,92,92);c.restore()}}
/* v8.7: janelas dos interiores com o mesmo modelo das fachadas (Brakkosaur), em vez das janelinhas antigas; feixe de luz de dia,
   vidro escuro de noite. Os enfeites de parede foram reposicionados para não cobrir janela nem passar da altura da parede. */
for(const id of['casa','prefeitura','cafe','ferraria','lab','carpintaria']){const H=HRG[id];if(!H||!H.gen)continue;const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);if(!M||!M.obj)return M;
 for(const o of M.obj){if(o.k!=='decor'||o.v8win)continue;o.v8win=1;const d0=o.dr,an=id==='lab'||id==='prefeitura'?'win2':'win1';o.dr=(c,q)=>{if(!W8())return d0(c,q);const f=fr8(an,0);if(!f)return d0(c,q);
  dw(c,an,0,q.x,q.y);const G=V6.D?V6.D.garden:null,tod=G?G.tod:.4,nt=GL.night?1:tod<.25||tod>.8?.7:0,hw=f[2]-4,top=q.y-f[3]*2+6;c.save();
  if(nt){c.globalAlpha=.55*nt;c.fillStyle='#0a1028';c.fillRect(Math.round(q.x-hw),Math.round(top),hw*2,f[3]*2-14)}else{c.globalCompositeOperation='lighter';c.globalAlpha=.07;c.fillStyle='#fff6d8';c.beginPath();c.moveTo(q.x-hw,q.y);c.lineTo(q.x+hw,q.y);c.lineTo(q.x+hw+22,q.y+76);c.lineTo(q.x-hw-22,q.y+76);c.closePath();c.fill()}
  c.restore()}}return M}}
/* quadros e enfeites de parede; cadeiras e mais coisas nos interiores */
const deco=(M,anim,i,tx,ty,o)=>mObj(M,Object.assign({k:'deco',x:(tx+.5)*TL,y:(ty+.5)*TL,yo:-40,dr:(c,q)=>{if(W8())dw(c,anim,i,q.x,q.y)}},o||{}));
const gwrap=(id,f)=>{const H=HRG[id];if(!H||!H.gen)return;const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);if(W8())safe(f,M);return M}};
gwrap('casa',M=>{deco(M,'paint',0,2,1.4);mObj(M,{k:'deco',x:13.5*TL,y:9*TL,yo:-200,dr:(c,q)=>{if(W8())dw(c,'carpT',0,15.5*TL,9*TL)}})});
gwrap('prefeitura',M=>{deco(M,'paint',1,10,1.4)});   // v8.7: acima da mesa (as prateleiras da loja são altas); o escudo era mais alto que a parede
gwrap('cafe',M=>{deco(M,'paint',0,11,1.4)});   // v8.7: o peixe ficava em cima da janela (8,5) e a bancada tem coisa alta em cima
gwrap('ferraria',M=>{deco(M,'axes',0,7.6,1.3);
 /* mesa de verdade com duas cadeiras (antes era só a pilha de toras) */
 ofurn(M,7,6,2,1,(c,x,y,w,h)=>{if(!W8())return;dw(c,'chC',0,x-8,y+h);dw(c,'tbl2',0,x+w/2,y+h+4);dw(c,'chA',0,x+w+8,y+h)})});   // cadeiras viradas para a mesa
gwrap('carpintaria',M=>{deco(M,'axes',0,10,1.3);   // v8.7: os machados ficavam em cima da janela (6,5)
ofurn(M,12,2,1,1,(c,x,y,w,h)=>{if(W8()){dw(c,'pf_barrel',0,x+w/2,y+h);dw(c,'pf_crate',0,x+w/2-28,y+h+2)}});
 mObj(M,{k:'deco',x:4*TL,y:8*TL,dr:(c,q)=>{if(W8()){dw(c,'pf_wheelbarrow',0,q.x,q.y);dw(c,'pf_bucket',0,q.x+30,q.y)}}})});
/* Laboratório maior: dois consoles, dois tanques, maca de exame, estante e uma mesa de anotações */
{const H=HRG.lab;if(H&&H.gen){const g0=H.gen;H.gen=function(){if(!W8())return g0.apply(this,arguments);const M=room(17,11,TK.FT);
 odoorIn(M,8,10,'cidade',21,37);ofurn(M,1,2,3,2,FURN.term);ofurn(M,4,2,3,2,FURN.term);M.spots.shop=[4,5];
 for(const x of[10,12])ofurn(M,x,2,2,2,FURN.tank);ofurn(M,14,2,2,2,FURN.shelf);   // v8.7: tanques encostados na parede (sem vão atrás) e a estante dentro da sala (antes atravessava a parede da direita)
 ofurn(M,7,2,1,1,FURN.plant);ofurn(M,9,2,1,1,FURN.plant);ofurn(M,15,5,1,2,FURN.fridge);ofurn(M,6,5,5,3,FURN.rug);   // vasos embaixo da janela, geladeira de amostras e tapete: a sala não fica vazia
 ofurn(M,12,7,3,2,(c,x,y,w,h)=>{if(W8())dw(c,'pad',Math.floor(HUB.t*4),x+w/2,y+h+6,{sx:.7,sy:.7})});M.spots.pad=[13,9];
 ofurn(M,2,7,3,1,FURN.desk);M.spots.notes=[3,9];   // v8.7: o quadro ficava em cima da janela (8) e entre tanques altos

 M.lights.push([4*TL,3*TL,200,'#1a5a6a'],[12*TL,3*TL,160,'#1a6a5a'],[13*TL,8*TL,140,'#6a1a5a']);return M}}}
const LABN=['Caderno da Dra. Lune: "Dia 412. As sementes do Jardim germinam em ciclos de 7. Não deveriam."',
 'Caderno da Dra. Lune: "A cidade tem 214 moradores. O censo da prefeitura diz 213. Ninguém sabe quem sobra."',
 'Caderno da Dra. Lune: "Café da Celeste: 3 xícaras. Produtividade: alta. Sono: inexistente."',
 'Caderno da Dra. Lune: "Os pássaros da praça pousam sempre nos mesmos ladrilhos. Vou mapear."'];
HUB.ints.push((L,C)=>{if(!C||!ARN.cur||ARN.cur.id!=='lab')return;const P=C.M.spots;
 if(P.pad)L.push({x:(P.pad[0]+.5)*TL,y:(P.pad[1]+.2)*TL,r:44,n:'Maca de exame',fn:()=>{const p=player;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.15);hudMsg('A maca escaneia você: tudo dentro do normal. Quase tudo.','#7fe0ff');sfx('pickHp')},lh:46});
 if(P.notes)L.push({x:(P.notes[0]+.5)*TL,y:(P.notes[1]+.2)*TL,r:44,n:'Anotações da Dra. Lune',fn:()=>{const s=LABN[(hday()+((NF.__ln=(NF.__ln|0)+1)))%LABN.length];pOpen('Mesa de anotações',`<div class=v6card><p><i>${esc(s)}</i></p></div><button data-a=ok>OK</button>`,{ok:pClose},{c:'#7fe0ff'})},lh:46})});

/* ---------- 5) Cidade: carpintaria com tora, carrinho e serrote do lado de fora; caixa de correio da prefeitura ---------- */
gwrap('cidade',M=>{for(const[x,y,a]of[[5,36,'pf_log'],[16,35,'pf_crate'],[16,34,'pf_barrel'],[4,35,'pf_wheelbarrow']]){mObj(M,{k:'deco',x:(x+.5)*TL,y:(y+1)*TL-2,dr:(c,q)=>{if(W8())dw(c,a,0,q.x,q.y)}});mSolid(M,x,y,1,1)}
 for(const[x,y,a]of[[5,11,'pf_flower_red'],[16,11,'pf_flower_yellow'],[43,11,'pf_flower_pink'],[53,11,'pf_flower_blue']])mObj(M,{k:'deco',x:(x+.5)*TL,y:(y+1)*TL-4,dr:(c,q)=>{if(W8())dw(c,a,0,q.x,q.y)}})});


/* ---------- 5b) praça: fonte octogonal do Deco (criador) e barris do Deco perto da Ferraria ---------- */
NF.on('hub:enter',e=>{if(!e||e.id!=='cidade'||!W8()||!ATL.v8w.dfount)return;const C=curC();if(!C)return;const M=C.M,o=M.obj.find(q=>q.nm==='fountain');if(!o||o.v8f)return;o.v8f=1;
 for(const q of M.obj){if(q.nm!=='bench'||!q.so)continue;const tx=q.so[0];if(tx!==24&&tx!==34)continue;const nx=tx===24?23:37;M.so[q.so[1]*M.w+tx]=0;q.so=[nx,q.so[1],1,1];q.x+=(nx-tx)*TL;M.so[q.so[1]*M.w+nx]=1}   // bancos abrem espaço para a fonte; v8.5: simétricos, centro a 7 ladrilhos do centro da fonte (30,5), 1 ladrilho livre de cada lado; (38,19) é o ponto da barraca
 mSolid(M,27,20,7,4);o.yo=-30;o.dr=(c,q)=>{c.save();c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(q.x,q.y-36,128,44,0,0,PI2);c.fill();c.restore();dw(c,'dfount',Math.floor(HUB.t*8),q.x,q.y+10,{sx:1,sy:1})}});
gwrap('cidade',M=>{for(const[x,y,i]of[[46,35,0],[46,34,2],[53,35,1],[53,34,3]]){mObj(M,{k:'deco',x:(x+.5)*TL,y:(y+1)*TL-2,dr:(c,q)=>{if(W8())v8img(c,'v8w','dbarrel',i,Math.round(q.x),Math.round(q.y),GP*.5,{sm:false})}});mSolid(M,x,y,1,1)}});
/* ---------- 6) boca da mina no Deserto ---------- */
NF.on('hub:enter',e=>{if(!e||e.id!=='deserto')return;const C=curC();if(!C)return;const o=C.M.obj.find(q=>q.k==='cave');if(!o||o.v8c)return;o.v8c=1;
 o.dr=(c,q)=>{const x=Math.round(q.x)-34,y=Math.round(q.y)-74,P=(i,j,w,h,cc)=>{c.fillStyle=cc;c.fillRect(x+i*2,y+j*2,w*2,h*2)};
  /* rocha em camadas */P(0,8,52,30,'#6a5440');P(2,4,46,8,'#7a6450');P(6,1,36,5,'#8a7460');P(0,30,52,8,'#5a4634');for(let k=0;k<9;k++)P(2+k*6,10+(k%3)*7,4,2,'#9a846a');
  /* boca escura e escoras */P(13,14,26,24,'#120c08');P(15,16,22,22,'#060403');P(11,12,4,26,'#5a3a1e');P(37,12,4,26,'#5a3a1e');P(10,10,32,4,'#6a4a26');P(10,10,32,1,'#8a6a3a');P(12,38,28,1,'#3a2a1a');
  /* trilho e lanterna */P(16,36,20,1,'#3a3a40');P(18,34,1,4,'#4a3a2a');P(26,34,1,4,'#4a3a2a');P(33,34,1,4,'#4a3a2a');P(42,14,3,1,'#2a2a30');P(42,15,3,4,'#ffd890');
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.08*Math.sin(HUB.t*5);c.fillStyle=RG(c,x+87,y+34,2,60,'#ffb347','#00000000');c.fillRect(x+27,y-26,120,120);c.restore()}});

/* ---------- 7) churrasqueira: v8.7 volta a clássica de bola com tampa (farm87.js); a de tijolos saiu ---------- */
/* ---------- 8) Nick com o corpo do Brakkosaur ---------- */
let NKR8=null;function nickRim8(){if(NKR8)return NKR8;const im=atl('v8w');if(!im)return null;const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;const g=cv.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#00f2ff';g.fillRect(0,0,cv.width,cv.height);return NKR8=cv}
{const _dn=NF.drawNick;NF.drawNick=c=>{if(!W8()||NF.nickOld8)return _dn(c);if(!NF.nickOn())return false;const st=NKST,s=GP,now=gameTime;
 const dx=player.x-st.x,dy=player.y-st.y,mv=Math.hypot(dx,dy)>.4;st.x=player.x;st.y=player.y;st.t+=mv?Math.hypot(dx,dy)/30:0;
 if(player.hp<st.hp-.01)st.hurt=.16;st.hp=player.hp;if(player.lastAttack!==st.la){st.la=player.lastAttack;st.fl=.07}
 const dtv=Math.min(.05,Math.abs(now-(st.now||now)));st.now=now;st.hurt=Math.max(0,st.hurt-dtv);st.fl=Math.max(0,st.fl-dtv);
 const combat=V6.scn==='dim'||V6.scn==='arena'||enemies.length>0,aim=combat?nkAim():player.angle,face=mv?player.angle:aim,sn=Math.sin(face),cs=Math.cos(face);
 st.v=sn>.62?'f':sn<-.62?'b':'s';st.flip=st.v==='s'&&cs<0?1:0;
 const roll=(typeof RL!=='undefined'&&RL.on)||player.isDashing,dead=player.hp<=0;
 if(roll){st.gh.push({x:player.x,y:player.y});if(st.gh.length>4)st.gh.shift()}else if(st.gh.length)st.gh.shift();
 const base=st.v==='b'?8:st.v==='s'?(st.flip?12:4):0,fi=base+(mv&&!dead?Math.floor(st.t)&3:0),f=fr8('nick',fi),im=atl('v8w'),fx=player.x,fy=player.y+17;
 const body=(cv,al,ox,oy)=>{c.save();c.imageSmoothingEnabled=false;if(al!==undefined)c.globalAlpha*=al;c.translate(Math.round(fx/2)*2+(ox||0),Math.round(fy/2)*2+(oy||0));
  if(dead){c.rotate(st.flip?-1.45:1.45);c.translate(0,-6)}else if(roll){const ra=Math.atan2(RL.dy||Math.sin(player.angle),RL.dx||Math.cos(player.angle));c.rotate(Math.cos(ra)*.35)}
  c.drawImage(cv,f[0],f[1],f[2],f[3],-f[4]*s,-f[5]*s,f[2]*s,f[3]*s);c.restore()};
 c.save();c.shadowBlur=0;c.fillStyle='rgba(0,0,0,.36)';c.beginPath();c.ellipse(fx,fy,8*s,2.6*s,0,0,PI2);c.fill();
 if(combat&&!dead){c.strokeStyle='rgba(0,242,255,.42)';c.lineWidth=1.5;c.beginPath();c.ellipse(fx,fy,12*s,4.2*s,0,0,PI2);c.stroke()}
 if(NF.wingsFn&&!dead)safe(NF.wingsFn,c,true);
 for(let i=0;i<st.gh.length;i++){const g=st.gh[i];c.save();c.globalAlpha*=.14*(i+1);c.imageSmoothingEnabled=false;c.translate(Math.round(g.x/2)*2,Math.round((g.y+17)/2)*2);c.drawImage(im,f[0],f[1],f[2],f[3],-f[4]*s,-f[5]*s,f[2]*s,f[3]*s);c.restore()}
 const gunBack=st.v==='b'||!combat;
 const gun=()=>{if(!combat||dead)return;const gx=player.x+(st.v==='s'?(st.flip?-5:5):0),gy=player.y-1;c.save();c.translate(gx,gy);c.rotate(aim);const L=13,fl=Math.cos(aim)<0;if(fl)c.scale(1,-1);
  c.fillStyle='#ffd3a3';c.fillRect(1,-2,4,4);c.fillStyle='#2a3448';c.fillRect(4,-3,L,5);c.fillStyle='#141820';c.fillRect(6,1,3,4);c.fillStyle='#00f2ff';c.fillRect(L,-3,4,3);c.fillRect(7,-3,5,1);
  if(st.fl>0){c.fillStyle='#e8ffff';c.shadowColor='#00f2ff';c.shadowBlur=14;c.beginPath();c.arc(L+7,-1,5+st.fl*30,0,PI2);c.fill()}c.restore()};
 if(gunBack)gun();
 const RM=nickRim8();if(RM&&combat){for(const[ox,oy]of[[-s,0],[s,0],[0,-s],[0,s]])body(RM,.5,ox,oy)}
 body(im);
 if(st.hurt>0){c.save();c.globalCompositeOperation='lighter';body(im,Math.min(.75,st.hurt*5));c.restore()}
 if(!gunBack)gun();
 if(combat&&!dead){const ax=player.x+Math.cos(aim)*32,ay=player.y+Math.sin(aim)*32;c.save();c.translate(ax,ay);c.rotate(aim);c.fillStyle='#00f2ff';c.shadowColor='#00f2ff';c.shadowBlur=8;c.beginPath();c.moveTo(8,0);c.lineTo(-5,5);c.lineTo(-2.5,0);c.lineTo(-5,-5);c.closePath();c.fill();c.restore()}
 if(combat&&!dead){c.fillStyle='rgba(10,14,22,.85)';c.beginPath();c.arc(player.x,player.y,2.6,0,PI2);c.fill();c.fillStyle='#e8ffff';c.beginPath();c.arc(player.x,player.y,1.4,0,PI2);c.fill()}
 c.restore();return true}}
}
