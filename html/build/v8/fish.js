/* ===== v8.2 · PESCA NOVA (Cozy Fishing UI, de dobo_ui) =====
   Pedido do criador: "o minigame de pesca tá horrível; uma barra de verdade que mostra onde o peixe está, igual aos
   minigames clássicos".
   - Esperar: a boia balança no cano d'água; apertar cedo não espanta o peixe (só avisa).
   - Mordeu: "!" e vibração; 1,6 s para fisgar.
   - Puxar: o peixe (marcador verde) nada pelo cano; segure para empurrar a faixa de captura para a direita, solte para
     ela voltar. Com o peixe dentro da faixa a barra de baixo enche; fora dela, esvazia. A carretilha gira enquanto você
     puxa. Peixe difícil muda de direção mais rápido.
   - Pegou: cartão de madeira com o peixe na cor da espécie, o nome e a dificuldade.
   As regras de recompensa (peixe na mochila, recorde, lendário, coleções) continuam as do jogo (fgEnd). */
{
const FI={el:null,cv:null,g:null,raf:0,last:0,hold:false,res:null,saveP:false,rot:0,msg:'',mt:0};
const ff=(a,i)=>{const L=ATL.v8fi&&ATL.v8fi[a];return L?L[((i|0)%L.length+L.length)%L.length]:null};
function fimg(g,a,i,x,y,o){const f=ff(a,i),im=atl('v8fi');if(!f||!im)return null;o=o||{};const w=o.w||f[2],h=o.h||f[3],ax=o.w?0:f[4],ay=o.h?0:f[5];
 g.save();if(o.al!==undefined)g.globalAlpha=o.al;if(o.filter)g.filter=o.filter;g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.s)g.scale(o.s,o.s);g.drawImage(im,f[0],f[1],f[2],f[3],-ax,-ay,w,h);g.restore();return f}
const hueOf=hex=>{const n=parseInt(String(hex).slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return 0;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return(h*60+360)%360};
const LW=420,LH=270;
function fiBuild(){const el=document.createElement('div');el.id='fish8';el.setAttribute('role','dialog');el.setAttribute('aria-label','Pesca');
 el.style.cssText='position:fixed;inset:0;z-index:9990;display:none;align-items:center;justify-content:center;background:#0008;touch-action:none;user-select:none;-webkit-user-select:none';
 el.innerHTML='<div style="position:relative;display:flex;flex-direction:column;align-items:center;gap:8px"><canvas width=840 height=540 style="width:min(92vw,420px);aspect-ratio:420/270;image-rendering:auto"></canvas><button type=button id=fish8x style="min-height:40px;padding:0 22px">SOLTAR A LINHA</button></div>';
 document.body.append(el);FI.el=el;FI.cv=el.querySelector('canvas');FI.g=FI.cv.getContext('2d');
 const dn=e=>{if(e.target.id==='fish8x')return;e.preventDefault();fgPress(true)},up=()=>fgPress(false);
 el.addEventListener('pointerdown',dn);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerleave',up);
 el.querySelector('#fish8x').onclick=()=>{if(FG)fgEnd(false,'Você soltou a linha.');else fiClose()};
 addEventListener('keydown',e=>{if(!FG&&!FI.res)return;if(e.code==='Space'||e.code==='KeyE'||e.code==='Enter'){e.preventDefault();e.stopPropagation();if(!e.repeat){if(FI.res&&!FG){fiClose();return}fgPress(true)}}else if(e.code==='Escape'){e.stopPropagation();if(FG)fgEnd(false,'Você soltou a linha.');else fiClose()}},true);
 addEventListener('keyup',e=>{if(FG&&(e.code==='Space'||e.code==='KeyE'||e.code==='Enter'))fgPress(false)},true)}
function fiClose(){FI.res=null;if(FI.el)FI.el.style.display='none';cancelAnimationFrame(FI.raf);isPaused=FI.saveP}
fgOpen=function(){if(!FI.el)fiBuild();FI.el.style.display='flex';FI.saveP=isPaused;isPaused=true;FI.res=null;FI.hold=false;FI.msg='';FI.last=performance.now();cancelAnimationFrame(FI.raf);FI.raf=requestAnimationFrame(fiLoop)};
fgPress=function(v){if(!FG)return;FI.hold=!!v;fgHold=!!v;const g=FG;
 if(v&&g.ph==='bite'){const F=FISH[g.k],h=hb7(),zh=.2+.035*(h.tool.vara|0)+(h.flags.anzol?.04:0)+(S.rm?.04:0);Object.assign(g,{ph:'game',z:.5,zv:0,zh:Math.max(.26,zh),ft:.5,fv:0,tg:.5,tt:0,pr:.3,dif:F.dif});sfx('pickXp')}
 else if(v&&g.ph==='wait'){FI.msg='Calma... espere morder.';FI.mt=1.2}};
{const _fe=fgEnd;fgEnd=function(win,msg){const g=FG;const r=_fe.apply(this,arguments);if(win&&g){FI.res={k:g.k,t:0};isPaused=true}else if(FI.el){FI.el.style.display='none';cancelAnimationFrame(FI.raf)}return r}}
function fiLoop(now){if(!FG&&!FI.res){if(FI.el)FI.el.style.display='none';return}const dt=Math.min(.05,(now-FI.last)/1000);FI.last=now;const g=FG;FI.mt=Math.max(0,FI.mt-dt);
 if(g){if(g.ph==='wait'){g.t-=dt;if(g.t<=0){g.ph='bite';g.t=1.6;sfx('alarm');try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(e){}}}
  else if(g.ph==='bite'){g.t-=dt;if(g.t<=0){fgEnd(false,'O peixe escapou da isca.');return}}
  else if(g.ph==='game'){const sp=.25+g.dif*.18;g.tt-=dt;if(g.tt<=0){g.tt=.4+rd()*(1.6-g.dif*.2);g.tg=Math.max(.05,Math.min(.95,g.ft+(rd()*2-1)*(.2+g.dif*.1)))}
   g.fv+=(g.tg-g.ft)*sp*6*dt;g.fv*=Math.pow(.2,dt);g.ft=Math.max(0,Math.min(1,g.ft+g.fv*dt*3));
   g.zv+=(FI.hold?2.1:-1.6)*dt;g.zv*=Math.pow(.35,dt);g.z+=g.zv*dt;if(g.z<g.zh/2){g.z=g.zh/2;g.zv=Math.max(0,g.zv)*-.3}if(g.z>1-g.zh/2){g.z=1-g.zh/2;g.zv=Math.min(0,g.zv)*-.3}
   const inside=Math.abs(g.ft-g.z)<g.zh/2;g.inside=inside;g.pr+=(inside?.32:-(.15+g.dif*.03))*dt;if(FI.hold)FI.rot+=dt*9;
   if(g.pr>=1){fgEnd(true);g.ph='done'}else if(g.pr<=0){fgEnd(false,'A linha arrebentou. '+(FISH[g.k].lend?'Era grande demais...':'Escapou.'));return}}}
 if(FI.res){FI.res.t+=dt;if(FI.res.t>2.2){fiClose();return}}
 safe(fiDraw,g,now/1000);FI.raf=requestAnimationFrame(fiLoop)}
function fiDraw(g,t){const c=FI.g,k=FI.cv.width/LW;c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,LW,LH);c.imageSmoothingEnabled=true;
 /* painel */c.fillStyle='#1b130d';c.strokeStyle='#d6a845';c.lineWidth=3;c.beginPath();c.roundRect?c.roundRect(4,4,LW-8,LH-8,14):c.rect(4,4,LW-8,LH-8);c.fill();c.stroke();
 c.strokeStyle='#3a2a14';c.lineWidth=2;c.beginPath();c.roundRect?c.roundRect(10,10,LW-20,LH-20,10):c.rect(10,10,LW-20,LH-20);c.stroke();
 if(FI.res&&!g){fiResult(c,t);return}if(!g)return;
 const ph=g.ph,T={wait:['Esperando o peixe morder...','Não aperte ainda: quando ele morder, a tela avisa.'],bite:['MORDEU! Fisgue agora!','Toque, clique, Espaço ou E.'],game:['Puxando!','Segure para empurrar a faixa verde. Mantenha o peixe dentro dela.'],done:['Pegou!','']}[ph]||['',''];
 c.textAlign='center';c.fillStyle='#ffe08a';c.font="700 17px 'DVPixel',monospace";c.fillText(T[0],LW/2,40);c.fillStyle='#e8dcc0';c.font='12px system-ui,sans-serif';c.fillText(FI.mt>0?FI.msg:T[1],LW/2,60);
 /* cano d'água */const bx=30,by=96,bf=fimg(c,'bar',0,bx,by);const bw=bf?bf[2]:360,bh=bf?bf[3]:62,x0=bx+bw*.045,x1=bx+bw*.955,y0=by+bh*.2,y1=by+bh*.8,IW=x1-x0,IH=y1-y0;
 if(ph==='wait'||ph==='bite'){const cx=x0+IW*.5+Math.sin(t*1.3)*10,cy=(y0+y1)/2+Math.sin(t*3)*3*(ph==='bite'?3:1);
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.5;for(let i=0;i<2;i++){const r=((t*.8+i*.5)%1);c.globalAlpha=1-r;c.beginPath();c.ellipse(cx,cy+6,8+r*26,3+r*6,0,0,PI2);c.stroke()}c.globalAlpha=1;
  fimg(c,'ic',1,cx,cy-8,{s:.5,rot:ph==='bite'?Math.sin(t*40)*.25:Math.sin(t*2)*.08});
  if(ph==='bite'){c.fillStyle='#fff3c0';c.strokeStyle='#5a2a10';c.lineWidth=4;c.font="900 44px 'DVPixel',monospace";c.strokeText('!',cx+34,y0+8);c.fillText('!',cx+34,y0+8)}}
 else if(ph==='game'||ph==='done'){const zw=g.zh*IW,zx=x0+(g.z-g.zh/2)*IW;fimg(c,'zone',0,zx,y0-1,{w:zw,h:IH+2,al:g.inside?1:.75});
  const fx=x0+g.ft*IW;fimg(c,'fishm',0,fx,(y0+y1)/2+Math.sin(t*9)*1.5,{s:.62,rot:Math.max(-.3,Math.min(.3,g.fv*.4))});
  /* progresso */const px=44,py=180,pw=LW-120,phh=12;c.fillStyle='#0b0805';c.fillRect(px,py,pw,phh);const pr=Math.max(0,Math.min(1,g.pr));const gr=c.createLinearGradient(px,0,px+pw,0);gr.addColorStop(0,'#ff6a3a');gr.addColorStop(.5,'#ffd23d');gr.addColorStop(1,'#7dff9a');c.fillStyle=gr;c.fillRect(px,py,pw*pr,phh);c.strokeStyle='#d6a845';c.lineWidth=2;c.strokeRect(px,py,pw,phh);
  c.fillStyle='#e8dcc0';c.font='11px system-ui,sans-serif';c.textAlign='left';c.fillText(g.inside?'Firme!':'Puxa!',px,py+28)}
 /* carretilha */fimg(c,'reel',0,LW-52,LH-58,{s:.42,rot:FI.rot})}
function fiResult(c,t){const R=FI.res,F=FISH[R.k];if(!F)return;const k=Math.min(1,R.t/.25),cf=ff('card',0);const cw=cf?cf[2]*.62:140,ch=cf?cf[3]*.62:170,cx=LW/2-cw/2,cy=LH/2-ch/2+(1-k)*30;
 c.save();c.globalAlpha=k;fimg(c,'card',0,cx,cy,{w:cw,h:ch});const deg=(hueOf(F.c)-200+360)%360;fimg(c,'fish',F.lend||F.dif>=4?1:0,LW/2,cy+ch*.38,{s:.62+.04*Math.sin(t*4),filter:'hue-rotate('+deg+'deg) saturate(1.2)'});
 c.textAlign='center';c.fillStyle='#4a2a14';c.font="700 14px 'DVPixel',monospace";c.fillText(F.n,LW/2,cy+ch*.76);c.font='11px system-ui,sans-serif';c.fillStyle='#6a4a2a';c.fillText('★'.repeat(Math.max(1,F.dif))+(F.lend?' · LENDÁRIO':''),LW/2,cy+ch*.86);c.restore();
 c.fillStyle='#ffe08a';c.font="700 18px 'DVPixel',monospace";c.textAlign='center';c.fillText('Pegou!',LW/2,34)}
NF.fish8=()=>FG;   // estado da pesca (testes)
}
