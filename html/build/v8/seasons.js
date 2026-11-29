/* ===== v8.3 · ESTAÇÕES, EVENTOS E CUTSCENES =====
   Pedidos do criador: "estações do ano com mudanças visuais e coisas únicas, com eventos nas estações"; "em vez de contar a
   história com texto, contar visualmente (substituir o menu que aparece no começo por cutscenes)".
   - Motor de cutscene (cine8): barras de cinema, legenda curta, caixa de fala com texto aparecendo aos poucos e botão PULAR.
     Cenas desenhadas na hora e cenas em que a câmera passeia pelo próprio mundo, com o Nick parado e o relógio do vale parado.
   - Abertura: no lugar do painel "O jardim", um monitor cardíaco no escuro, o N.E.X.U.S. carregando a consciência do Nick
     (o corpo dele se monta pixel a pixel) e a câmera mostrando o jardim, a casa, o portal e o portão da Cidade.
     O batimento é o fio da história: volta no gráfico da Lune, na Ponte quebrada e na visão da sala branca.
   - As cenas da história (eram painéis de texto) viram cutscenes com a câmera no Nick e caixa de fala; as da Ponte ganharam
     imagens: o gráfico da Lune, a rachadura que pisca, o arco acendendo e a sala branca.
   - Começo de cada estação: cartão animado e uma linha com a festa e o que plantar.
   - Dia de festa: na primeira chegada à região da festa, a câmera mostra a barraca, com confete.
   - Cada estação tem sua cara: pétalas na primavera, borboletas no verão e folhas no outono (só com tempo bom; a neve do
     inverno já existe); jardineiras de flores na primavera e de girassóis no verão, feno e abóboras no outono, bonecos de neve e luzinhas nas casas
     à noite no inverno.
   - Diário → aba Memórias: rever a abertura e as cenas da história já vistas.
   A opção que desliga as cinemáticas (S.cine) devolve tudo ao jeito antigo. Nada de vaga-lumes (o criador pediu para tirar). */
{
const SN=['Primavera','Verão','Outono','Inverno'],SCOL=['#ff9ad0','#ffd23d','#ff8a3d','#bff0ff'],SFXK=['petalas','sol','folhas','neve'],
 SBG=[['#10261a','#3f7a44'],['#2e200c','#a06c1c'],['#2a140a','#7a4216'],['#101a28','#4a6a8a']],
 SLN=['As flores voltam ao vale.','Dias longos e tempestades de verão.','Folhas no chão e neblina nas manhãs.','A neve cobre o vale.'];
const P6open=()=>!!(NF.pIsOpen&&NF.pIsOpen()),W8s=()=>!!(ATL.v8w&&atl('v8w')),cineOff=()=>S.cine===false;
/* ---------------- motor ---------------- */
const C8={on:0,el:null,cv:null,g:null,L:[],i:0,t:0,tt:0,raf:0,last:0,end:null,part:[],fxk:'',q:[],tod:null,typ:0,cx:0,cy:0,tx:null,ty:null,cl:0,beat:-1,o:{}};
function c8Build(){const el=document.createElement('div');el.id='cine8';el.innerHTML='<canvas></canvas><button type=button>PULAR ▸</button>';document.body.append(el);
 const st=document.createElement('style');st.textContent="#cine8{position:fixed;inset:0;z-index:9980;display:none;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}#cine8 canvas{position:absolute;inset:0;width:100%;height:100%}#cine8 button{position:absolute;right:max(12px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));min-height:32px;padding:0 14px;background:#0b0b14d0;color:#f2e7d0;border:1px solid #f2e7d044;border-radius:3px;font:700 12px 'DVPixel',monospace;letter-spacing:1px;cursor:pointer}.cine8 #hubclk,.cine8 #hubjrn,.cine8 #hubchip,.cine8 #nx-b,.cine8 #nx-ps{opacity:0!important;pointer-events:none!important}";document.head.append(st);
 C8.el=el;C8.cv=el.querySelector('canvas');C8.g=C8.cv.getContext('2d');
 el.querySelector('button').addEventListener('click',e=>{e.stopPropagation();c8Skip()});
 el.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;e.preventDefault();e.stopPropagation();c8Tap()});
 addEventListener('keydown',e=>{if(!C8.on||C8.cl||P6open())return;e.stopPropagation();if(e.code==='Escape'){e.preventDefault();c8Skip()}else if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE'){e.preventDefault();if(!e.repeat)c8Tap()}},true)}
function c8Play(L,end,o){if(!L||!L.length){if(end)safe(end);return}if(C8.on){C8.q.push([L,end,o]);return}if(!C8.el)c8Build();
 o=o||{};C8.L=L;C8.i=0;C8.tt=0;C8.end=end;C8.on=1;C8.cl=0;C8.part.length=0;C8.fxk='';C8.tx=C8.ty=null;C8.o=o;
 const D=V6.D;C8.tod=D&&D.garden?D.garden.tod:null;
 try{for(const k in keys)keys[k]=false;joystick.active=false;joystick.vectorX=joystick.vectorY=0}catch(e){}
 if(o.closeP&&P6open()){P6close=null;pClose()}   // como o painel antigo fazia: a cena toma o lugar do painel de conversa
 document.body.classList.add('v6cine','cine8');C8.el.style.display='block';C8.el.style.pointerEvents='';c8Scene();C8.last=performance.now();cancelAnimationFrame(C8.raf);C8.raf=requestAnimationFrame(c8Loop)}
function c8Scene(){const sc=C8.L[C8.i];if(!sc)return;C8.typ=0;C8.t=0;C8.beat=-1;C8.zm=sc.zoom||1;if((sc.fx||'')!==C8.fxk){C8.part.length=0;C8.fxk=sc.fx||''}
 if(sc.look){const p=typeof sc.look==='function'?safe(sc.look):sc.look;if(p&&isFinite(p[0])&&isFinite(p[1])){C8.tx=p[0];C8.ty=p[1];
   if(!(CAM.look&&CAM.look.c8)){C8.cx=player.x;C8.cy=player.y;CAM.look={x:C8.cx,y:C8.cy,a:.01,h:1e9,d:.7,t:0,c8:1}}else{CAM.look.h=1e9;CAM.look.t=CAM.look.a}
   if(sc.cut){C8.cx=C8.tx;C8.cy=C8.ty}}}
 if(sc.on)safe(sc.on)}
function c8Next(){C8.i++;if(C8.i>=C8.L.length){c8End();return}c8Scene()}
function c8Tap(){if(!C8.on||C8.cl)return;const sc=C8.L[C8.i];if(!sc)return;if(sc.dlg&&C8.typ<sc.dlg.length){C8.typ=sc.dlg.length;return}if(C8.t>.35)c8Next()}
function c8Skip(){if(!C8.on||C8.cl)return;C8.i=C8.L.length;c8End()}
function c8End(){if(!C8.on||C8.cl)return;const f=C8.end;C8.end=null;zoomSet(1);
 if(CAM.look&&CAM.look.c8){const L=CAM.look;L.x=C8.cx;L.y=C8.cy;L.h=Math.max(0,L.t-L.a)}   // a câmera volta ao Nick suavemente
 document.body.classList.remove('v6cine','cine8');C8.cl=.3;C8.el.style.pointerEvents='none';
 if(f)safe(f);
 if(C8.q.length){const n=C8.q.shift();C8.on=0;C8.cl=0;c8Play(n[0],n[1],n[2])}}
function c8Loop(now){if(!C8.on)return;C8.raf=requestAnimationFrame(c8Loop);const dt=Math.min(.05,(now-C8.last)/1000);C8.last=now;
 if(P6open()&&!C8.cl)return;   // um painel por cima (escolha, presente) segura a cena
 const cv=C8.cv,dpr=Math.min(2,window.devicePixelRatio||1),W=innerWidth,H=innerHeight;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
 const g=C8.g;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
 if(C8.cl){C8.cl-=dt;if(C8.cl<=0){C8.cl=0;C8.on=0;cancelAnimationFrame(C8.raf);C8.el.style.display='none';if(C8.q.length){const n=C8.q.shift();c8Play(n[0],n[1],n[2])}return}
  const bh=Math.round(H*.1*C8.cl/.3);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);return}
 C8.tt+=dt;C8.t+=dt;let sc=C8.L[C8.i];if(!sc){c8End();return}
 if(!sc.man&&C8.t>=sc.t){c8Next();if(!C8.on||C8.cl)return;sc=C8.L[C8.i]}
 if(sc.dlg)C8.typ=Math.min(sc.dlg.length,C8.typ+dt*46);
 if(CAM.look&&CAM.look.c8&&C8.tx!=null){const k=1-Math.exp(-dt*2.6);C8.cx+=(C8.tx-C8.cx)*k;C8.cy+=(C8.ty-C8.cy)*k;CAM.look.x=C8.cx;CAM.look.y=C8.cy}
 if(C8.tod!=null&&V6.D)V6.D.garden.tod=C8.tod;
 zoomSet(C8.zm||1);
 g.save();if(sc.draw)safe(sc.draw,g,W,H,C8.t,sc.t||0);if(sc.vis)safe(sc.vis,g,W,H,C8.t);g.restore();
 if(sc.fx)fxDraw(g,W,H,sc.fx,dt);
 const kb=Math.min(1,C8.tt/.35),fs=Math.round(Math.max(13,Math.min(19,W/50)));let bt=Math.round(H*.1*kb),bb=bt;
 g.font="700 "+fs+"px 'DVPixel',monospace";
 let capL=null;if(sc.cap){capL=wrapL(g,sc.cap,W*.86);bb=Math.max(bb,Math.round((capL.length*fs*1.35+16)*kb))}
 g.fillStyle='#000';g.fillRect(0,0,W,bt);g.fillRect(0,H-bb,W,bb);
 if(capL){const a=Math.min(1,C8.t/.45)*(sc.man?1:Math.min(1,(sc.t-C8.t)/.35));g.globalAlpha=Math.max(0,a);g.fillStyle='#f2e7d0';g.textAlign='center';g.textBaseline='middle';capL.forEach((l,i)=>g.fillText(l,W/2,H-bb/2+(i-(capL.length-1)/2)*fs*1.35));g.globalAlpha=1}
 if(sc.dlg)dlgDraw(g,W,H,sc,fs,bt);
 if(sc.fade){g.fillStyle=sc.fade;g.globalAlpha=Math.max(0,1-C8.t/.7);g.fillRect(0,0,W,H);g.globalAlpha=1}}
/* aproximação da câmera: muda o zoom da área atual (o motor suaviza) e devolve o valor original no fim */
function zoomSet(z){const A=ARN.cur;if(C8.za&&(C8.za!==A||z===1)){if(C8.zh)C8.za.zoom=C8.z0;else delete C8.za.zoom;C8.za=null}
 if(z!==1&&A){if(C8.za!==A){C8.za=A;C8.zh='zoom' in A;C8.z0=A.zoom}A.zoom=(C8.zh?C8.z0||1:1)*z}}
function wrapL(g,t,mw){const out=[];let s='';for(const w of String(t).split(' ')){const n=s?s+' '+w:w;if(g.measureText(n).width>mw&&s){out.push(s);s=w}else s=n}if(s)out.push(s);return out}
/* caixa de fala: aspas na cor da cena, narração em creme; o texto aparece aos poucos e um toque completa */
function dlgDraw(g,W,H,sc,fs,bt){const bw=Math.min(W*.9,780),pad=Math.round(fs*.9),mw=bw-pad*2,lh=Math.round(fs*1.42);g.font="700 "+fs+"px 'DVPixel',monospace";
 if(sc._fs!==fs||sc._mw!==mw){sc._fs=fs;sc._mw=mw;sc._L=dlgLayout(g,sc.dlg,mw)}const L=sc._L,bh=L.length*lh+pad*2,bx=Math.round((W-bw)/2),by=Math.round(H-bh-Math.max(8,H*.035));
 const a=Math.min(1,C8.t/.25);g.globalAlpha=a;g.fillStyle='rgba(10,8,14,.9)';g.fillRect(bx,by,bw,bh);g.fillStyle=sc.col;g.fillRect(bx,by,bw,2);g.fillRect(bx,by+bh-2,bw,2);g.fillRect(bx,by,2,bh);g.fillRect(bx+bw-2,by,2,bh);
 g.fillStyle='rgba(255,255,255,.06)';g.fillRect(bx+2,by+2,bw-4,Math.round(lh*.5));
 g.textAlign='left';g.textBaseline='top';let left=Math.floor(C8.typ);const sp=g.measureText(' ').width;
 for(let r=0;r<L.length&&left>0;r++){let x=bx+pad;const y=by+pad+r*lh+Math.round((lh-fs)/2);for(const w of L[r]){if(left<=0)break;const s=w.w.slice(0,left);left-=w.w.length+1;g.fillStyle=w.q?sc.col:'#efe4cc';g.fillText(s,x,y);x+=g.measureText(w.w).width+sp}}
 if(C8.typ>=sc.dlg.length&&Math.floor(C8.tt*2.4)%2){g.fillStyle=sc.col;const px=bx+bw-pad-6,py=by+bh-pad-4;g.beginPath();g.moveTo(px,py-8);g.lineTo(px+7,py-4);g.lineTo(px,py);g.fill()}
 if(sc.title&&bt>fs){g.fillStyle=sc.col;g.textBaseline='middle';g.font="700 "+Math.round(fs*.9)+"px 'DVPixel',monospace";g.fillText('◆ '+sc.title.toUpperCase(),Math.max(14,W*.03),bt/2)}g.globalAlpha=1}
function dlgLayout(g,t,mw){const R=[[]];let q=false,x=0;const sp=g.measureText(' ').width;
 for(const w of String(t).split(' ')){if(!w)continue;const qq=q||/^["“]/.test(w);for(const ch of w)if(ch==='"'||ch==='“'||ch==='”')q=!q;const ww=g.measureText(w).width;
  if(x+ww>mw&&R[R.length-1].length){R.push([]);x=0}R[R.length-1].push({w,q:qq});x+=ww+sp}return R}
/* partículas de tela */
function fxDraw(g,W,H,k,dt){const P=C8.part,want={petalas:40,folhas:34,neve:70,confete:90,sol:12}[k]||0;while(P.length<want)P.push({x:rd()*W,y:k==='sol'?rd()*H:-rd()*H,v:40+rd()*80,a:rd()*6,s:2+rd()*4,c:rd()});
 for(const p of P){if(k==='sol'){p.a+=dt*.6;p.x+=Math.cos(p.a)*8*dt;p.y+=Math.sin(p.a*1.3)*6*dt}else{p.y+=p.v*dt*(k==='neve'?.7:1);p.a+=dt*2;p.x+=Math.sin(p.a)*(k==='folhas'?40:18)*dt+(k==='petalas'?22*dt:0);if(p.y>H+10){p.y=-10;p.x=rd()*W}if(p.x>W+10)p.x=-10}
  g.save();g.translate(p.x,p.y);
  if(k==='petalas'){g.rotate(p.a);g.fillStyle=p.c<.5?'#ffb3d9':'#fff0f6';g.fillRect(-p.s,-p.s/2,p.s*2,p.s)}
  else if(k==='folhas'){g.rotate(p.a);g.fillStyle=p.c<.33?'#ff8a3d':p.c<.66?'#c8742a':'#ffd23d';g.fillRect(-p.s,-p.s/2,p.s*2,p.s);g.fillStyle='#5a3010';g.fillRect(-p.s,0,p.s*2,1)}
  else if(k==='neve'){g.fillStyle='#ffffff';g.globalAlpha=.6+.4*p.c;g.fillRect(-p.s/2,-p.s/2,p.s*.8,p.s*.8)}
  else if(k==='confete'){g.rotate(p.a*2);g.fillStyle=['#ff3d6a','#ffd23d','#7dff9a','#7fe0ff','#ff9ad0'][(p.c*5)|0];g.fillRect(-3,-1.5,6,3)}
  else if(k==='sol'){g.globalCompositeOperation='lighter';g.globalAlpha=.12;g.fillStyle=RG(g,0,0,1,30+p.s*12,'#ffe08a','#00000000');g.fillRect(-90,-90,180,180)}
  g.restore()}}
NF.cine8={play:c8Play,skip:c8Skip,on:()=>!!C8.on};
/* Nick parado, sem tiro e sem dano durante a cena (o mesmo jeito das apresentações dos chefes) */
{const _im=NF.inMap;NF.inMap=(mx,my)=>C8.on&&!C8.cl?[0,0]:_im?_im(mx,my):null}
{const _f=NF.fire;NF.fire=(...a)=>C8.on&&!C8.cl?true:_f?_f(...a):false}
{const _d=NF.dmgIn;NF.dmgIn=(a,k)=>C8.on&&!C8.cl?false:_d?_d(a,k):undefined}
NF.on('scene',()=>{if(C8.on&&!C8.cl)c8Skip()});
{const _il=NF.intList;NF.intList=function(){return C8.on&&!C8.cl?null:_il?_il.apply(this,arguments):null}}
/* ---------------- som: bip do monitor e batida do coração ---------------- */
const beep=()=>{try{playSfx(880,'sine',.07,.035);playSfx(55,'sine',.13,.22);setTimeout(()=>{try{playSfx(47,'sine',.11,.15)}catch(e){}},150)}catch(e){}};
/* ---------------- desenho: traço de eletrocardiograma ---------------- */
function ECG(p){if(p<.05)return 0;if(p<.11)return Math.sin((p-.05)/.06*Math.PI)*.1;if(p<.15)return 0;if(p<.17)return-(p-.15)/.02*.15;if(p<.2)return-.15+(p-.17)/.03*1.15;if(p<.23)return 1-(p-.2)/.03*1.35;if(p<.25)return-.35+(p-.23)/.02*.35;if(p<.35)return 0;if(p<.47)return Math.sin((p-.35)/.12*Math.PI)*.22;return 0}
function trace(g,xa,xb,X0,y0,amp,bw,col,a,flat){if(xb<=xa)return;g.beginPath();let f=1;for(let x=xa;x<=xb;x+=2){const v=ECG((((x-X0)/bw)%1+1)%1)*(1-(flat||0)),y=y0-v*amp;if(f){g.moveTo(x,y);f=0}else g.lineTo(x,y)}g.strokeStyle=col;g.globalAlpha=a;g.stroke();g.globalAlpha=1}
const BOOT=[['N.E.X.U.S. · TRANSFERÊNCIA',''],['SINAL VITAL','ESTÁVEL'],['CONSCIÊNCIA','CARREGANDO']];
function bootTxt(g,W,H,t){const fs=Math.round(Math.max(11,Math.min(15,W/64))),x=Math.max(16,W*.05),y=H*.13+fs*1.4;g.font="700 "+fs+"px 'DVPixel',monospace";g.textAlign='left';g.textBaseline='alphabetic';
 BOOT.forEach((b,i)=>{const t0=.3+i*.9,n=Math.floor((t-t0)*34);if(n<=0)return;const full=b[1]?b[0]+' '+'.'.repeat(Math.max(3,16-b[0].length))+' '+b[1]:b[0],s=full.slice(0,n);
  g.fillStyle=i===0?'#9dffc2':'#3dff8a';g.globalAlpha=.85;g.fillText(s,x,y+i*fs*1.55);
  if(i===2&&n>=full.length&&Math.floor(t*2.5)%2)g.fillRect(x+g.measureText(s).width+4,y+i*fs*1.55-fs+2,Math.round(fs*.6),fs-2)});g.globalAlpha=1}
function monitorBg(g,W,H){g.fillStyle='#020304';g.fillRect(0,0,W,H);g.strokeStyle='rgba(61,255,138,.07)';g.lineWidth=1;
 for(let x=(W/2)%28;x<W;x+=28){g.beginPath();g.moveTo(Math.round(x)+.5,H*.22);g.lineTo(Math.round(x)+.5,H*.86);g.stroke()}
 for(let y=H*.22;y<H*.86;y+=28){g.beginPath();g.moveTo(0,Math.round(y)+.5);g.lineTo(W,Math.round(y)+.5);g.stroke()}}
/* cena 1: o coração bate em algum lugar */
function sBatida(g,W,H,t){monitorBg(g,W,H);const y0=H*.55,amp=H*.17,bw=Math.max(220,W/3),run=t*bw*1.2,head=run%W,pass=Math.floor(run/W);
 g.lineWidth=2;g.lineJoin='round';g.lineCap='round';if(pass>0)trace(g,head+40,W,0,y0,amp,bw,'#3dff8a',.25);
 g.shadowColor='#3dff8a';g.shadowBlur=10;trace(g,0,head,0,y0,amp,bw,'#3dff8a',.95);g.shadowBlur=0;
 const hv=ECG(((head/bw)%1+1)%1);g.fillStyle='#eafff2';g.beginPath();g.arc(head,y0-hv*amp,3,0,PI2);g.fill();
 const k=Math.floor((head-.19*bw)/bw),key=pass*1000+k;if(k>=0&&key!==C8.beat){C8.beat=key;beep()}
 bootTxt(g,W,H,t)}
/* cena 2: a linha vira luz e a máquina monta o Nick, pixel a pixel, de baixo para cima */
let NKP=null;
function nkPts(){if(NKP)return NKP;const f=ATL.v8w&&ATL.v8w.nick&&ATL.v8w.nick[0],im=atl('v8w');if(!f||!im)return[];const cv=document.createElement('canvas');cv.width=f[2];cv.height=f[3];const g=cv.getContext('2d');g.drawImage(im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);
 let d;try{d=g.getImageData(0,0,f[2],f[3]).data}catch(e){return[]}const P=[];for(let y=0;y<f[3];y++)for(let x=0;x<f[2];x++){const i=(y*f[2]+x)*4;if(d[i+3]>100)P.push({x,y,c:'rgb('+d[i]+','+d[i+1]+','+d[i+2]+')',r:rd()})}P.fw=f[2];P.fh=f[3];return NKP=P}
function sMontagem(g,W,H,t,T){monitorBg(g,W,H);const y0=H*.55,amp=H*.17,bw=Math.max(220,W/3),fl=Math.min(1,t/.7);
 g.save();g.lineWidth=2;g.shadowColor='#3dff8a';g.shadowBlur=10;trace(g,0,W,0,y0,amp,bw,fl<1?'#3dff8a':'#9dffe0',Math.max(0,1-Math.max(0,t-.9)/.6),fl);g.restore();
 const P=nkPts();if(!P.length)return;const s=Math.max(3,Math.round(H*.44/P.fh)),ox=Math.round(W/2-P.fw*s/2),oy=Math.round(H*.53-P.fh*s/2);
 const gl=Math.min(1,Math.max(0,(t-.6)/1.4));if(gl>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=gl*.5;g.fillStyle=RG(g,W/2,H*.53,4,H*.48,'#6a34e8','#00000000');g.fillRect(0,0,W,H);g.restore()}
 const D0=p=>.8+(1-p.y/P.fh)*.75+p.r*.3,TR=1.1;g.save();g.globalCompositeOperation='lighter';
 for(const p of P){const e0=Math.min(1,Math.max(0,(t-D0(p))/TR));if(e0<=0||e0>=1)continue;const e=e0*e0*(3-2*e0),tx=ox+p.x*s,ty=oy+p.y*s,sx=(p.x/P.fw)*W*.84+W*.08+(p.r-.5)*50,sy=y0,
   dx=sx-tx,dy=sy-ty,R=Math.hypot(dx,dy)*(1-e),th=Math.atan2(dy,dx)+e*2.6*Math.PI,z=Math.max(2,Math.round(s*e));g.fillStyle=p.r<.5?'#00f2ff':'#b06aff';g.globalAlpha=.9;g.fillRect(tx+Math.cos(th)*R,ty+Math.sin(th)*R,z,z)}
 g.restore();for(const p of P)if(t-D0(p)>=TR){g.fillStyle=p.c;g.fillRect(ox+p.x*s,oy+p.y*s,s,s)}
 if(t>2.9&&t<3.3){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(1-Math.abs(t-3.1)/.2)*.5;g.fillStyle='#bff8ff';for(const p of P)g.fillRect(ox+p.x*s,oy+p.y*s,s,s);g.restore()}
 const fk=(t-(T-.75))/.75;if(fk>0){g.fillStyle='#fff';g.globalAlpha=Math.min(1,fk);g.fillRect(0,0,W,H);g.globalAlpha=1}}
/* cartão da estação */
function sCartao(s){return(g,W,H,t)=>{const B=SBG[s],gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,B[0]);gr.addColorStop(1,B[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const k=Math.min(1,t/.6),fz=Math.round(Math.min(W/8,84));g.globalAlpha=k;g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='rgba(0,0,0,.35)';g.font=fz+"px 'DVGothic','DVPixel',serif";g.fillText(SN[s],W/2+3,H*.45+3+(1-k)*14);g.fillStyle=SCOL[s];g.fillText(SN[s],W/2,H*.45+(1-k)*14);
 g.font="700 "+Math.round(Math.min(W/40,18))+"px 'DVPixel',monospace";g.fillStyle='#f2e7d0';g.fillText('ANO '+hYear(),W/2,H*.45+fz*.72);g.globalAlpha=1}}
/* ---------------- vinhetas das cenas da história ---------------- */
function vRastro(g,W,H,t){const w=Math.round(Math.min(W*.5,420)),h=Math.round(Math.min(H*.3,150)),x=Math.round((W-w)/2),y=Math.round(H*.14),k=Math.min(1,t/.4);g.globalAlpha=k;
 g.fillStyle='rgba(4,18,26,.86)';g.fillRect(x,y,w,h);g.fillStyle='#7fe0ff';g.fillRect(x,y,w,2);g.fillRect(x,y+h-2,w,2);g.fillRect(x,y,2,h);g.fillRect(x+w-2,y,2,h);
 g.save();g.beginPath();g.rect(x+4,y+4,w-8,h-8);g.clip();g.strokeStyle='rgba(127,224,255,.12)';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x,y+i*h/6);g.lineTo(x+w,y+i*h/6);g.stroke()}
 const bw=w/2.6;g.lineWidth=2;g.shadowColor='#7fe0ff';g.shadowBlur=8;trace(g,x+4,Math.min(x+w-4,x+4+t*bw*1.1),x+4,y+h*.64,h*.42,bw,'#7fe0ff',.95*k);g.restore();g.globalAlpha=1}
function vRacha(g,W,H,t){g.save();g.globalCompositeOperation='lighter';const f=Math.floor(t*6);for(let i=0;i<6;i++){const y=(Math.sin(i*12.9+f*.7)*.5+.5)*H*.7+H*.12,h=2+((i*7+f)%5);g.globalAlpha=.1+.08*Math.sin(t*9+i);g.fillStyle=i%2?'#7fe0ff':'#ffffff';g.fillRect(0,y,W,h)}g.restore()}
function vPulso(g,W,H,t){const bw=Math.max(220,W/3),run=t*bw*1.2,head=run%W,ph=(t*1.2)%1,b=ph<.14?1-ph/.14:0;
 g.save();g.globalAlpha=.08+.22*b;g.fillStyle=RG(g,W/2,H/2,Math.min(W,H)*.3,Math.max(W,H)*.75,'#00000000','#ff2a4a');g.fillRect(0,0,W,H);
 g.globalAlpha=1;g.lineWidth=2;g.shadowColor='#3dff8a';g.shadowBlur=8;trace(g,Math.max(0,head-W*.6),head,0,H*.5,H*.12,bw,'#3dff8a',.5);g.restore();
 const bi=Math.floor((t*1.2)+.81);if(bi!==C8.beat){C8.beat=bi;beep()}}
function vArco(g,W,H,t){const k=Math.min(1,t/2.4),cx=W/2,cy=H*.45;g.save();g.globalCompositeOperation='lighter';
 g.globalAlpha=.2+.45*k;g.fillStyle=RG(g,cx,cy,4,Math.max(W,H)*.55*k+40,'#e8ffff','#00000000');g.fillRect(0,0,W,H);
 for(let i=0;i<4;i++){const R0=280*(.4+k),r=(t*90+i*70)%R0;g.globalAlpha=.35*(1-r/R0);g.strokeStyle='#9ff4ff';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,r*1.4,r*.8,0,0,PI2);g.stroke()}
 for(let i=0;i<16;i++){const a=i*2.39+t*2,r=(t*160+i*37)%(Math.min(W,H)*.45);g.globalAlpha=.8;g.fillStyle=i%3?'#fff2a0':'#9ff4ff';g.fillRect(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.7,2,2)}g.restore();
 const f=Math.floor(t*4);if(t<2.2&&f!==C8.beat&&f%2===0){C8.beat=f;try{playSfx(1100+rd()*900,'square',.03,.02)}catch(e){}}}
/* a sala branca: uma máquina enorme e, deitado nela, alguém (silhueta) — o monitor repete o batimento da abertura */
function vSala(g,W,H,t){const k=Math.min(1,t/1.2),hz=H*.6;g.fillStyle='#f2f5f8';g.fillRect(0,0,W,H);g.fillStyle='#e2e8ee';g.fillRect(0,hz,W,H-hz);
 g.strokeStyle='rgba(110,130,150,.18)';g.lineWidth=1;for(let i=-10;i<=10;i++){g.beginPath();g.moveTo(W/2+i*W*.03,hz);g.lineTo(W/2+i*W*.2,H);g.stroke()}for(let j=1;j<7;j++){const y=hz+(H-hz)*Math.pow(j/7,1.7);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.fillStyle='rgba(150,170,190,.13)';for(let i=0;i<7;i++)g.fillRect(Math.round(W*.06+i*W*.148),H*.16,1,hz-H*.16);
 const s=Math.max(3,Math.round(Math.min(W,H)/120)),cx=Math.round(W/2),cy=Math.round(hz+s*4);
 g.strokeStyle='#8a96a4';g.lineWidth=Math.max(2,Math.round(s*.7));for(const o of[-26,-12,10,24]){g.beginPath();g.moveTo(cx+o*s,cy-s*14);g.quadraticCurveTo(cx+o*s*1.3,H*.3,cx+o*s*2.2,0);g.stroke()}
 g.fillStyle='#c4ccd6';g.fillRect(cx-s*36,cy-s*4,s*72,s*10);g.fillStyle='#a8b2be';g.fillRect(cx-s*36,cy+s*6,s*72,s*3);g.fillStyle='#8a96a4';g.fillRect(cx-s*30,cy+s*9,s*6,s*4);g.fillRect(cx+s*24,cy+s*9,s*6,s*4);
 for(let i=0;i<6;i++){g.fillStyle=(Math.floor(t*3)+i)%3?'#7fe0ff':'#3dff8a';g.fillRect(cx-s*30+i*s*11,cy,s*2,s)}
 g.save();g.translate(cx+s*15,cy-s*6);g.rotate(-Math.PI/2);g.filter='brightness(.5) saturate(.45)';nk(g,0,0,0,s);g.restore();
 g.fillStyle='rgba(150,215,255,.3)';g.beginPath();g.ellipse(cx,cy-s*4,s*33,s*13,0,Math.PI,0);g.fill();g.strokeStyle='rgba(120,190,240,.75)';g.lineWidth=2;g.stroke();
 g.fillStyle='rgba(255,255,255,.6)';g.fillRect(cx-s*20,cy-s*14,s*10,s);g.fillRect(cx-s*24,cy-s*12,s*4,s);
 const mx=cx+s*44,my=cy-s*22,mw=s*22,mh=s*14;g.fillStyle='#8a96a4';g.fillRect(mx+mw/2-s,my+mh,s*2,cy+s*6-my-mh);g.fillStyle='#1a222c';g.fillRect(mx,my,mw,mh);
 g.save();g.beginPath();g.rect(mx+s,my+s,mw-2*s,mh-2*s);g.clip();g.lineWidth=2;const bw=mw/1.6;trace(g,mx+s,mx+s+((t*bw*1.2)%(mw-2*s)),mx+s,my+mh*.62,mh*.36,bw,'#3dff8a',.95);g.restore();
 const bi=Math.floor(t*1.2);if(bi!==C8.beat){C8.beat=bi;beep()}
 if(k<1){g.fillStyle='#fff';g.globalAlpha=1-k;g.fillRect(0,0,W,H);g.globalAlpha=1}}
const nk=(g,fi,x,y,s)=>{const f=ATL.v8w&&ATL.v8w.nick&&ATL.v8w.nick[fi],im=atl('v8w');if(!f||!im)return;g.imageSmoothingEnabled=false;g.drawImage(im,f[0],f[1],f[2],f[3],Math.round(x-f[4]*s),Math.round(y-f[5]*s),f[2]*s,f[3]*s)};
/* vinheta (função) ou partículas (texto) por página, pelo título da cena */
const VIS={'O rastro mais forte':[vRastro],'A Ponte quebrada':[vRacha,vPulso],'A Ponte acende':[vArco,vSala],'Energia':[vArco],'Coreto da praça':['confete']};
/* ---------------- cenas da história: o painel de texto vira cutscene ---------------- */
function dlgScenes(t,P,c){const V=VIS[t]||[];return P.map((p,i)=>{const v=V[i];return{man:1,dlg:String(p),title:t,col:c||'#ffd23d',look:()=>[player.x,player.y-8],vis:typeof v==='function'?v:null,fx:typeof v==='string'?v:null,on:i===0?()=>sfx('chest'):null}})}
{const _sc=scene;scene=function(t,P,end,c){if(cineOff()||!Array.isArray(P)||!P.length||V6.scn!=='garden'||!ARN.cur||!W8s())return _sc.apply(this,arguments);
  const D=V6.D;if(D){const M=D.prog.c8m=D.prog.c8m||[];if(!M.some(m=>m.t===t&&m.P[0]===String(P[0]))){M.push({t:String(t),P:P.map(String),c:c||'#ffd23d'});if(M.length>40)M.shift()}}
  c8Play(dlgScenes(t,P,c),end,{closeP:1})};NF.scene=scene}
/* ---------------- abertura ---------------- */
const gpos=id=>{const s=(GL.st||[]).find(q=>q.id===id);return s?[s.x,s.y-30]:null};
function playIntro(re){const inG=V6.scn==='garden'&&ARN.cur&&ARN.cur.id==='jardim',s=V6.D?hSeason():0,L=[
 {t:4.8,draw:sBatida,cap:'Em algum lugar, um coração ainda bate.',fade:'#000'},
 {t:4.4,draw:sMontagem,cap:'Dentro do N.E.X.U.S., a máquina guarda o resto: a consciência de Nick Speedwagon.'}];
 if(inG)L.push(
 {t:3.8,look:()=>[player.x,player.y-20],cut:1,fx:SFXK[s],cap:'Ele abre os olhos numa fazenda que não deveria existir. É o refúgio dele.',fade:'#fff'},
 {t:3.3,look:()=>gpos('casa'),zoom:1.35,cap:'Na casa, o computador escolhe o destino do portal.'},
 {t:3.6,look:()=>{const f=NF.farm8&&NF.farm8.origin();return f?[f[0]+18*TL,f[1]+12*TL]:null},cap:'Ao lado, a terra da fazenda: limpe, are e plante em qualquer ladrilho livre.'},
 {t:3.6,look:()=>gpos('portal'),zoom:1.35,cap:'O portal leva às dimensões. Ele sempre volta com o que conseguir carregar.'},
 {t:3.1,look:()=>{try{const G=GATE();return[G.x,G.y-50]}catch(e){return null}},cap:'O portão da cerca de baixo leva a Novo Jardim, a cidade.'});
 c8Play(L,()=>{if(re)return;const D=V6.D;if(D){D.prog.intro=1;saveSoon('')}
  setTimeout(()=>hudMsg(isTouch?'Arraste do lado esquerdo para andar · AÇÃO perto dos objetos':'WASD para andar · E perto dos objetos','#7dff9a'),300);setTimeout(()=>hudMsg('Comece pelo computador dentro de casa','#ffd23d'),2600)},{closeP:1})}
{const _oi=openIntro;openIntro=function(){if(cineOff()||!W8s())return _oi.apply(this,arguments);playIntro(false)}}
NF.playIntro=playIntro;
/* espera a hora certa: sem painel aberto, sem pausa e dentro do jogo */
function c8Wait(fn,n){n=n==null?150:n;if(C8.on||P6open()||isPaused||V6.scn!=='garden'){if(n>0)setTimeout(()=>c8Wait(fn,n-1),400);return}safe(fn)}
/* ---------------- começo de estação ---------------- */
const SEEDS=s=>Object.keys(CROPS).filter(k=>String(CROPS[k].s).includes(SEAS1[s])).map(k=>CROPS[k].n).slice(0,5).join(', ');
function seasonScenes(s){const f=FESTS.find(q=>q.s===s),sd=SEEDS(s);return[{t:2.6,draw:sCartao(s),fx:SFXK[s],on:()=>sfx('unlock')},
 {t:4.4,look:()=>[player.x,player.y-20],cut:1,fx:SFXK[s],fade:SBG[s][1],cap:SLN[s]+(f?' '+f.n+' no dia '+f.d+'.':'')+(sd?' Para plantar: '+sd+'.':'')}]}
NF.on('hub:season',e=>{if(!e||cineOff())return;const s=e.s;c8Wait(()=>{if(hSeason()===s)c8Play(seasonScenes(s),null)})});
NF.seasonCine=s=>c8Play(seasonScenes(s==null?hSeason():s),null);
/* ---------------- abertura de festa ---------------- */
NF.on('hub:enter',e=>{if(!e||cineOff())return;const f=NF.festToday&&NF.festToday(),D=V6.D;if(!f||f.reg!==e.id||!D)return;const P=D.prog.c8f=D.prog.c8f||{},key=f.id+hYear();if(P[key])return;
 setTimeout(()=>c8Wait(()=>{if(!ARN.cur||ARN.cur.id!==f.reg||P[key])return;P[key]=1;const p=f.reg==='cidade'?[22,18]:[30,21];
  c8Play([{t:4.4,look:[(p[0]+.5)*TL,(p[1]+.5)*TL-10],zoom:1.25,fx:'confete',cap:f.n+' começou! '+f.act,on:()=>sfx('unlock')}],null)}),1200)});
/* ---------------- Diário → Memórias ---------------- */
{const JTm=NF.journalTabs;if(JTm)JTm.mem={n:'Memórias',html:()=>{const M=(V6.D&&V6.D.prog.c8m)||[];
  return `<div class=v6t>Cenas</div><div class=v6r><div><b>A abertura</b><small>O coração, a máquina e a fazenda.</small></div><button data-a=c8v data-v=intro>VER</button></div>`+
   M.map((m,i)=>`<div class=v6r><div><b>${esc(m.t)}</b><small>${esc(m.P[0].slice(0,74))}${m.P[0].length>74?'…':''}</small></div><button data-a=c8v data-v=${i}>VER</button></div>`).join('')+
   (M.length?'':'<p class=v6s>As cenas da história aparecem aqui depois de vistas.</p>')},
 acts:{c8v:v=>{pClose();setTimeout(()=>{if(v==='intro'){playIntro(true);return}const m=((V6.D&&V6.D.prog.c8m)||[])[+v];if(m)c8Play(dlgScenes(m.t,m.P,m.c),null)},150)}}}}
/* ---------------- cara de cada estação: partículas no mundo ---------------- */
const AMB={L:[],reg:null,s:-1,last:0};
function ambDraw(c,dim){const A=ARN.cur;if(!A||V6.scn!=='garden'||S.amb===false||!V6.D)return;const R=HRG[A.id];if(A.id!=='jardim'&&(!R||!R.out))return;
 const wx=V6.D.garden.wx;if(wx&&wx!=='limpo'&&wx!=='neblina')return;const s=hSeason();if(s===3)return;if(s===1&&GL.night>.45)return;
 const now=performance.now(),dt=Math.min(.05,(now-AMB.last)/1000||0);AMB.last=now;const v=vwR(),t=now/1000;
 if(AMB.reg!==A.id||AMB.s!==s){AMB.reg=A.id;AMB.s=s;AMB.L.length=0}const n=[18,7,16][s];while(AMB.L.length<n)AMB.L.push({x:v.x0+rd()*(v.x1-v.x0),y:v.y0+rd()*(v.y1-v.y0),p:rd()*6,c:rd()});
 c.save();if(dim)c.globalAlpha=1-.6*GL.night;
 for(const q of AMB.L){if(s===0){q.x+=(16+Math.sin(t+q.p)*14)*dt;q.y+=22*dt}else if(s===2){q.x+=(26+Math.sin(t*1.3+q.p)*30)*dt;q.y+=32*dt}else{q.x+=Math.cos(t*.9+q.p)*34*dt;q.y+=Math.sin(t*1.7+q.p*1.3)*22*dt}
  if(q.x>v.x1+20)q.x=v.x0-10;if(q.x<v.x0-20)q.x=v.x1+10;if(q.y>v.y1+20)q.y=v.y0-10;if(q.y<v.y0-20)q.y=v.y1+10;const x=Math.round(q.x),y=Math.round(q.y);
  if(s===0){const fr=Math.floor(t*3+q.p)%2;c.fillStyle=q.c<.55?'#ffb3d9':'#fff0f6';c.fillRect(x,y,fr?3:2,2)}
  else if(s===2){c.fillStyle=q.c<.33?'#e8782a':q.c<.66?'#b8642a':'#d8a830';c.fillRect(x,y,4,2);c.fillStyle='#5a3010';c.fillRect(x+(Math.floor(t*4+q.p)%2?0:3),y+2,1,1)}
  else{const op=Math.floor(t*10+q.p*3)%2;c.fillStyle=q.c<.5?'#ffe066':q.c<.8?'#ffffff':'#8fd0ff';if(op){c.fillRect(x-3,y,3,3);c.fillRect(x+1,y,3,3)}else{c.fillRect(x-1,y-1,2,4);c.fillRect(x+1,y-1,2,4)}c.fillStyle='#2a2010';c.fillRect(x,y,1,3)}}
 c.restore()}
/* regiões abertas: antes da noite e do clima, para escurecer junto; o jardim tem o próprio céu, então escurece aqui */
{const _hs=hubSky;hubSky=function(){if(isReg())safe(ambDraw,ctx,0);const r=_hs.apply(this,arguments);if(isReg())safe(xmasBulbs,ctx);return r}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(_ra)_ra.apply(this,arguments);if(!isReg()&&ARN.cur&&ARN.cur.id==='jardim')safe(ambDraw,ctx,1)}}
/* ---------------- enfeites da Cidade (o mapa é refeito a cada estação) ---------------- */
{const _ob=obld;obld=function(M,x,y,w,h,st){const o=_ob.apply(this,arguments);if(o&&st)o.k8=st.k;return o}}
const gw8=(id,f)=>{const R=HRG[id];if(!R||!R.gen)return;const g0=R.gen;R.gen=function(){const M=g0.apply(this,arguments);safe(f,M);return M}};
function snowman(c,x,y){x=Math.round(x/2)*2;y=Math.round(y/2)*2;const R=(px,py,w,h,col)=>{c.fillStyle=col;c.fillRect(x+px*2,y+py*2,w*2,h*2)};
 c.fillStyle='rgba(20,30,50,.25)';c.beginPath();c.ellipse(x,y-1,15,4,0,0,PI2);c.fill();
 const ball=(cy,r,col,sh)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r-j*j+r*.6));R(-w,cy+j,w*2,1,col);const sw=Math.max(1,Math.round(w*.4));if(j>-r/3)R(w-sw,cy+j,sw,1,sh)}R(-Math.round(r*.55),cy-Math.round(r*.55),2,1,'#ffffff')};
 ball(-6,6,'#eef4fa','#c4d2e0');ball(-16,4,'#f2f7fc','#c8d6e4');ball(-23,3,'#f6faff','#cfdbe8');
 c.fillStyle='#5a3a1a';c.fillRect(x-18,y-34,10,2);c.fillRect(x-18,y-38,2,4);c.fillRect(x+8,y-34,10,2);c.fillRect(x+16,y-37,2,3);   // braços de galho
 R(-2,-24,1,1,'#1a1a22');R(1,-24,1,1,'#1a1a22');R(0,-22,3,1,'#ff8a3d');   // olhos e nariz de cenoura
 R(-4,-20,8,1,'#c83a3a');R(2,-19,2,3,'#a82a2a');R(-1,-16,1,1,'#1a1a22');R(-1,-13,1,1,'#1a1a22');   // cachecol e botões
 R(-4,-27,8,1,'#2a2236');R(-3,-31,6,4,'#2a2236');R(-3,-28,6,1,'#8a2a3a')}   // chapéu com faixa
function pumpkin(c,x,y,big){if(ATL.v8sh&&atl('v8sh')&&v8img(c,'v8sh','sh_pumpkin',big?5:7,Math.round(x/2)*2,Math.round(y/2)*2+2,GP,{sm:false}))return;   // v8.6: abóbora do SnowHex
 const w=big?9:7,h=big?7:5,X=Math.round(x/2)*2-w,Y=Math.round(y/2)*2-h*2;
 c.fillStyle='rgba(0,0,0,.22)';c.fillRect(X-1,Y+h*2-2,w*2+2,3);
 for(let j=0;j<h;j++){const ins=(j===0||j===h-1)?2:0;c.fillStyle=j<h/2?'#f0902a':'#d26c18';c.fillRect(X+ins,Y+j*2,w*2-ins*2,2)}
 c.fillStyle='#b4520e';for(let i=3;i<w*2-2;i+=big?5:4)c.fillRect(X+i,Y+2,1,h*2-4);c.fillStyle='#ffc884';c.fillRect(X+3,Y+2,3,2);
 c.fillStyle='#4a7a2a';c.fillRect(X+w-1,Y-4,2,4);c.fillStyle='#6a9a3a';c.fillRect(X+w+1,Y-3,4,2)}
function sunflower(c,x,y,h){c.fillStyle='#3a7a2a';c.fillRect(x,y-h*2,2,h*2);c.fillStyle='#4a9a3a';c.fillRect(x-4,y-h,4,2);c.fillRect(x+2,y-h-5,4,2);
 const cy=y-h*2-4;c.fillStyle='#f0a020';c.fillRect(x-5,cy-2,12,8);c.fillRect(x-3,cy-4,8,12);c.fillStyle='#ffd23d';c.fillRect(x-5,cy-3,12,6);c.fillRect(x-3,cy-5,8,10);c.fillStyle='#6a3a10';c.fillRect(x-2,cy-2,6,6);c.fillStyle='#9a6028';c.fillRect(x-1,cy-1,2,2)}
function planter(c,x,y,sd,sun){x=Math.round(x/2)*2;y=Math.round(y/2)*2;const F=['pf_flower_red','pf_flower_pink','pf_flower_yellow','pf_flower_blue'];
 if(sun){sunflower(c,x-7,y-10,7);sunflower(c,x+6,y-10,9);sunflower(c,x,y-9,5)}   // verão: girassóis
 else if(W8s())for(const[i,ox,oy]of[[0,0,-14],[1,-8,-8],[2,8,-8]])v8img(c,'v8w',F[(sd+i)%4],0,x+ox,y+oy,GP,{sm:false});
 c.fillStyle='#4a2e14';c.fillRect(x-14,y-12,28,12);c.fillStyle='#7a5230';c.fillRect(x-13,y-11,26,4);c.fillStyle='#64401f';c.fillRect(x-13,y-7,26,6);c.fillStyle='#3a2410';c.fillRect(x-13,y-6,26,1);c.fillRect(x-1,y-11,2,10);
 c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-14,y,28,2)}
gw8('cidade',M=>{const s=hSeason(),deco=(x,y,dr,solid)=>{mObj(M,{k:'deco',x:(x+.5)*TL,y:(y+1)*TL-2,dr});if(solid)mSolid(M,x,y,1,1)};
 const CORN=[[20,16],[40,16],[20,28],[40,28]],DOOR=[[19,9],[23,9],[37,9],[41,9]];   // cantos da praça e os dois lados das portas da Prefeitura e do Café
 if(s===0||s===1)CORN.concat(DOOR).forEach(([x,y],i)=>deco(x,y,(c,q)=>planter(c,q.x,q.y,i,s===1),1));
 if(s===2){const SH=(c,an,i,x,y)=>ATL.v8sh&&atl('v8sh')&&v8img(c,'v8sh',an,i,Math.round(x/2)*2,Math.round(y/2)*2,GP,{sm:false});   // v8.6: caixote e placa de abóbora (SnowHex)
  CORN.forEach(([x,y],i)=>deco(x,y,(c,q)=>{if(i%2)SH(c,'sh_pcrate',i%3,q.x+(i<2?-16:16),q.y+2);if(W8s())v8img(c,'v8w',i%2?'pf_hay_bale':'pf_haystack',0,Math.round(q.x),Math.round(q.y),GP,{sm:false});pumpkin(c,q.x+(i%2?-13:13),q.y+3,0)},1));
  DOOR.forEach(([x,y],i)=>deco(x,y,(c,q)=>{pumpkin(c,q.x-3,q.y,1);if(i%2)pumpkin(c,q.x+10,q.y+3,0)},1));
  deco(13,12,(c,q)=>{if(!SH(c,'sh_psign',1,q.x-6,q.y))return;SH(c,'sh_pcrate',2,q.x+14,q.y+2);pumpkin(c,q.x-22,q.y+3,0)},1)}   // placa e caixote de abóbora na porta do Armazém (11,12)
 if(s===3){for(const[x,y]of CORN)deco(x,y,(c,q)=>snowman(c,q.x,q.y),1);
  const B=[];for(const o of M.obj){if(o.k!=='bld'||!o.so||o.k8==='ferr')continue;const[bx,by,bw,bh]=o.so,ey=(by+bh)*TL-Math.round(bh*16*.5)*HPX+4,n=Math.max(4,bw*3);
   for(let i=0;i<n;i++){const u=i/(n-1);B.push([Math.round(bx*TL+10+u*(bw*TL-20)),Math.round(ey+Math.sin(u*Math.PI*(bw>4?2:1))*4),i%4])}
   for(let i=0;i<3;i++)M.lights.push([bx*TL+bw*TL*(i+.5)/3,ey+8,48,['#5a1a28','#5a4a12','#1a4a5a'][i],.7])}
  M.xmas=B}});
/* fio das luzinhas (escurece com a noite) e lâmpadas acesas por cima do escuro */
HUB.draw1.push((c,C,front)=>{if(!front||!C||!C.M.xmas||!(GL.night>.15))return;const v=vwR();c.save();c.globalAlpha=.55;c.fillStyle='#1a1a22';for(const b of C.M.xmas){if(b[0]<v.x0-20||b[0]>v.x1+20||b[1]<v.y0-20||b[1]>v.y1+20)continue;c.fillRect(b[0]-6,b[1]-2,12,2)}c.restore()});
function xmasBulbs(c){const C=curC();if(!C||!C.M.xmas||!(GL.night>.15))return;const v=vwR(),t=HUB.t,n=Math.min(1,(GL.night-.15)/.3);c.save();c.globalCompositeOperation='lighter';
 for(const b of C.M.xmas){if(b[0]<v.x0-20||b[0]>v.x1+20||b[1]<v.y0-20||b[1]>v.y1+20)continue;const on=((b[2]+Math.floor(t*2.2))%4)!==0,col=['#ff4d6d','#ffd23d','#7dff9a','#7fe0ff'][b[2]];
  c.globalAlpha=n*(on?.95:.3);c.fillStyle=col;c.fillRect(b[0]-2,b[1]-1,4,4);if(on){c.globalAlpha=n*.22;c.fillRect(b[0]-5,b[1]-4,10,10);c.globalAlpha=n*.1;c.fillRect(b[0]-8,b[1]-7,16,16)}}c.restore()}
}
