/* ===== v8.1 · O TESSERACT EM 3D: GOLPES QUE SÓ EXISTEM EM PRIMEIRA PESSOA =====
   Pedido do criador: "a luta 3D contra o Tesseract não ganhou conteúdo novo (podia adicionar uns golpes envolvendo o 3D)".
   Os seis golpes de antes continuam (orbes, anel, cópias, dobra, apagar, fenda). Entram quatro que usam a câmera:
   - OLHAR DO HIPERCUBO: ele vai para o centro e carrega um olho. No clarão, quem estiver olhando para ele leva dano.
     Basta virar a câmera (o aviso aparece 1,9 s antes; na fase 2 são dois clarões).
   - PILARES DO TETO: círculos marcam o chão (um embaixo do Nick); 1,3 s depois cai um pilar de luz em cada um.
     Na fase 2 vem uma segunda leva, mirada onde o Nick estiver.
   - O ESPAÇO SE DOBRA: quadrados marcam o chão e viram colunas por 5,5 s (nunca em cima ou colado no Nick). Ele atira
     orbes lentos; as colunas bloqueiam os tiros, então dá para se esconder atrás delas.
   - ATRÁS DE VOCÊ: ele some e reaparece nas costas do Nick, com som posicional e um arco vermelho na borda da tela.
     A direção trava 0,3 s antes da investida: um passo para o lado (ou o rolamento) basta.
   Regra do criador (run 100% sem dano): todo golpe novo tem aviso visual e sonoro e uma resposta simples. */
{
const NEWA=['olhar','pilares','hipercubo','costas'];
const V8T={marks:[],beams:[],hc:null,flash:0,back:0};
const look=(x,y)=>{let d=Math.atan2(y-FP.y,x-FP.x)-FP.a;while(d>Math.PI)d-=PI2;while(d<-Math.PI)d+=PI2;return Math.abs(d)};
const los=(x0,y0,x1,y1)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*4);for(let i=1;i<n;i++){const k=i/n;if(fpAt(x0+(x1-x0)*k,y0+(y1-y0)*k))return false}return true};
function hcClear(){const H=V8T.hc;if(!H)return;for(const[i,v]of H.cells)FP.map[i]=v;V8T.hc=null;FP.glitch=.3}
function wave(b){const L=[[FP.x,FP.y]];for(let k=0;k<60&&L.length<(b.ph?6:5);k++){const a=rd()*PI2,r=1.2+rd()*2.6,x=FP.x+Math.cos(a)*r,y=FP.y+Math.sin(a)*r;
  if(x<1.4||y<1.4||x>15.6||y>15.6||fpAt(x,y))continue;if(L.some(q=>Math.hypot(q[0]-x,q[1]-y)<1.25))continue;L.push([x,y])}
 for(const[x,y]of L)V8T.marks.push({x,y,r:.62,t:1.3,T:1.3});fpSfx(520,'triangle',.25,.05,FP.x,FP.y)}
function v8a(b,dt){const a=Math.atan2(FP.y-b.y,FP.x-b.x);b.at+=dt;
 if(b.st==='olhar'){if(b.st2===0){b.st2=1;b.n=b.ph?2:1;b.k=0;banner('DESVIE O OLHAR','#ff3df2',1.4);sfx('phase');fpSfx(110,'sine',1.8,.08,b.x,b.y)}
  b.x+=(8.5-b.x)*Math.min(1,dt*2);b.y+=(8.5-b.y)*Math.min(1,dt*2);
  const T=1.9+b.k*1.5;if(b.k<b.n&&b.at>=T){const seen=look(b.x,b.y)<.5&&los(FP.x,FP.y,b.x,b.y);V8T.flash=.45;NF.shake(3);fpSfx(900,'sine',.25,.09,b.x,b.y);
   if(seen){fpTouch(18);hudMsg('O olhar do hipercubo te queimou','#ff3df2')}else if(b.k===0)hudMsg('Você desviou o olhar','#7dff9a');b.k++;if(b.k<b.n)fpSfx(110,'sine',1.4,.08,b.x,b.y)}
  if(b.k>=b.n&&b.at>=1.9+(b.n-1)*1.5+.6)fpBEnd(b);return}
 if(b.st==='pilares'){if(b.st2===0){b.st2=1;b.w=0;banner('PILARES DO TETO','#c070ff',1.2);wave(b)}
  if(b.ph&&b.w===0&&b.at>1.7){b.w=1;wave(b)}if(b.at>(b.ph?3.6:2.1))fpBEnd(b);return}
 if(b.st==='hipercubo'){if(b.st2===0){b.st2=1;banner('O ESPAÇO SE DOBRA EM COLUNAS','#c070ff',1.6);const W=FP.W,L=[];
   for(let k=0;k<240&&L.length<(b.ph?16:12);k++){const i=2+(rd()*(W-4)|0),j=2+(rd()*(FP.H-4)|0),id=j*W+i;if(FP.map[id]||L.some(q=>q[0]===id))continue;
    if(Math.hypot(i+.5-FP.x,j+.5-FP.y)<2.3||Math.hypot(i+.5-b.x,j+.5-b.y)<1.7)continue;L.push([id,i,j])}b.hcL=L;sfx('mut')}
  if(b.st2===1&&b.at>=1.2){b.st2=2;const cells=[];for(const[id,i,j]of b.hcL){if(Math.hypot(i+.5-FP.x,j+.5-FP.y)<1.2||FP.map[id])continue;cells.push([id,FP.map[id]]);FP.map[id]=2}V8T.hc={cells};b.hcL=null;FP.glitch=.3;NF.shake(2)}
  if(b.st2===2){const q=(b.at*1.25)|0;if(q!==b.tq){b.tq=q;FP.eshots.push({x:b.x,y:b.y,vx:Math.cos(a)*3.1,vy:Math.sin(a)*3.1,t:5,d:10});fpSfx(300,'square',.12,.05,b.x,b.y)}if(b.at>6.7){hcClear();fpBEnd(b)}}return}
 if(b.st==='costas'){if(b.st2===0){b.st2=1;let bx=FP.x-Math.cos(FP.a)*2.4,by=FP.y-Math.sin(FP.a)*2.4;
   if(fpAt(bx,by)||bx<1.4||by<1.4||bx>15.6||by>15.6){for(const s of[.9,-.9,1.6,-1.6]){const q=FP.a+Math.PI+s;bx=FP.x+Math.cos(q)*2.4;by=FP.y+Math.sin(q)*2.4;if(!fpAt(bx,by)&&bx>1.4&&by>1.4&&bx<15.6&&by<15.6)break}}
   b.x=cl(bx,1.4,15.6);b.y=cl(by,1.4,15.6);FP.glitch=.25;V8T.back=1.2;fpSfx(160,'sawtooth',1.1,.1,b.x,b.y);banner('ATRÁS DE VOCÊ','#ff3d6a',1.1)}
  if(b.st2===1&&b.at>=.9){b.st2=2;b.la=Math.atan2(FP.y-b.y,FP.x-b.x)}
  if(b.st2===2&&b.at>=1.2){b.st2=3;fpSfx(90,'square',.3,.1,b.x,b.y)}
  if(b.st2===3){b.x+=Math.cos(b.la)*10*dt;b.y+=Math.sin(b.la)*10*dt;if(Math.hypot(b.x-FP.x,b.y-FP.y)<.75)fpTouch(18);if(fpAt(b.x,b.y)||b.at>2.2){b.x=cl(b.x,1.5,15.5);b.y=cl(b.y,1.5,15.5);fpBEnd(b);NF.shake(3)}}return}}
function v8tick(dt){V8T.flash=Math.max(0,V8T.flash-dt);V8T.back=Math.max(0,V8T.back-dt);if(!FP.on||FP.mode!=='boss'||!FP.boss){V8T.marks.length=0;V8T.beams.length=0;hcClear();return}
 for(let i=V8T.marks.length-1;i>=0;i--){const m=V8T.marks[i];m.t-=dt;if(m.t<=0){if(Math.hypot(FP.x-m.x,FP.y-m.y)<m.r)fpTouch(20);V8T.beams.push({x:m.x,y:m.y,t:.35});fpSfx(70,'square',.2,.07,m.x,m.y);NF.shake(1.5);V8T.marks.splice(i,1)}}
 for(let i=V8T.beams.length-1;i>=0;i--)if((V8T.beams[i].t-=dt)<=0)V8T.beams.splice(i,1)}
{const _u=fpBossUpd;fpBossUpd=function(dt){safe(v8tick,dt);const b=FP.boss;if(!b||b.hp<=0||(NF.cineOn&&NF.cineOn()))return _u.apply(this,arguments);
 if(NEWA.includes(b.st)){b.t+=dt;b.hitT=Math.max(0,b.hitT-dt);safe(v8a,b,dt);if(b.st!=='costas'&&Math.hypot(b.x-FP.x,b.y-FP.y)<.9)fpTouch(16);return}
 if(b.st==='idle'&&b.cd-dt<=0&&rd()<(b.ph?.5:.42)){let n;do n=NEWA[rd()*NEWA.length|0];while(n===b.lp);b.lp=n;b.st=n;b.st2=0;b.at=0;return}
 return _u.apply(this,arguments)}}
{const _x=fpExit;fpExit=function(){hcClear();V8T.marks.length=0;V8T.beams.length=0;return _x.apply(this,arguments)};NF.fpExit=fpExit}
/* ---------- desenho: no passe de profundidade da vista 3D (com oclusão pelas paredes) ---------- */
const prj=(P,x,y,h)=>{const rx=x-FP.x,ry=y-FP.y,tx=P.inv*(P.sa*rx-P.ca*ry),ty=P.inv*(-P.py*rx+P.px*ry);if(ty<=.12)return null;const sx=(P.W/2)*(1+tx/ty);return[sx*VW/P.W,(P.hz+h*P.H/ty)*VH/P.H,ty,cl(sx|0,0,P.W-1)]};
function floorPoly(c,P,pts){const S=[];for(const[x,y]of pts){const p=prj(P,x,y,.5);if(!p)return false;S.push(p)}c.beginPath();S.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();return true}
function v8draw(c,q,P){const o=q.o,t=FP.t;const ctr=prj(P,o.x,o.y,.5);if(!ctr)return;if(ctr[2]>=P.Z[ctr[3]]+.35)return;c.save();
 if(q.v8==='mark'){const k=1-o.t/o.T,ring=n=>{const L=[];for(let i=0;i<20;i++){const a=i/20*PI2;L.push([o.x+Math.cos(a)*n,o.y+Math.sin(a)*n])}return L};
  if(floorPoly(c,P,ring(o.r))){c.fillStyle='rgba(255,61,242,'+(.12+.3*k)+')';c.fill();c.strokeStyle='#ff9af6';c.lineWidth=2;c.stroke()}
  if(floorPoly(c,P,ring(o.r*(1-k)+.05))){c.strokeStyle='#ffffff';c.lineWidth=1.5;c.stroke()}
  const top=prj(P,o.x,o.y,-.5);if(top){c.globalCompositeOperation='lighter';c.globalAlpha=.15+.25*k;c.fillStyle='#c070ff';const w=Math.max(3,(VH/ctr[2])*.12);c.fillRect(top[0]-w/2,top[1],w,ctr[1]-top[1])}}
 else if(q.v8==='beam'){const top=prj(P,o.x,o.y,-.5);if(top){const w=Math.max(6,(VH/ctr[2])*.5),a=o.t/.35;c.globalCompositeOperation='lighter';const g=c.createLinearGradient(top[0]-w/2,0,top[0]+w/2,0);g.addColorStop(0,'rgba(192,112,255,0)');g.addColorStop(.5,'rgba(255,255,255,'+a+')');g.addColorStop(1,'rgba(192,112,255,0)');c.fillStyle=g;c.fillRect(top[0]-w/2,top[1],w,ctr[1]-top[1])}}
 else if(q.v8==='hcm'){const i=Math.floor(o.x),j=Math.floor(o.y),C4=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]];if(floorPoly(c,P,C4)){c.fillStyle='rgba(192,112,255,'+(.25+.2*Math.sin(t*14))+')';c.fill();c.strokeStyle='#e0b0ff';c.lineWidth=1.5;c.stroke()}
  /* coluna fantasma em arame (o cubo que vai se materializar) */
  const F=C4.map(p=>prj(P,p[0],p[1],.5)),U=C4.map(p=>prj(P,p[0],p[1],-.5));if(F.every(Boolean)&&U.every(Boolean)){c.globalCompositeOperation='lighter';c.globalAlpha=.35+.25*Math.sin(t*14);c.strokeStyle='#c070ff';c.lineWidth=1.5;c.beginPath();
   for(let k=0;k<4;k++){c.moveTo(F[k][0],F[k][1]);c.lineTo(U[k][0],U[k][1])}U.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke()}}
 else if(q.v8==='eye'){const e=prj(P,o.x,o.y,0);if(e){const R=(VH/e[2])*.34,b=FP.boss,T=1.9+(b.k||0)*1.5,k=cl(b.at/T,0,1);c.globalCompositeOperation='lighter';
  c.strokeStyle='rgba(255,61,242,.85)';c.lineWidth=3;c.beginPath();c.arc(e[0],e[1],R*(2.2-1.2*k),0,PI2);c.stroke();
  c.globalCompositeOperation='source-over';c.fillStyle='#fff';c.beginPath();c.ellipse(e[0],e[1],R,R*.55*(.3+.7*k),0,0,PI2);c.fill();c.fillStyle='#ff3df2';c.beginPath();c.arc(e[0],e[1],R*.32,0,PI2);c.fill();c.fillStyle='#000';c.beginPath();c.arc(e[0],e[1],R*.14,0,PI2);c.fill()}}
 c.restore()}
{const _ov=NF.fpPetOv;NF.fpPetOv=O=>{if(_ov)_ov(O);if(!FP.boss)return;for(const m of V8T.marks)O.push({o:m,pet:1,v8:'mark'});for(const m of V8T.beams)O.push({o:m,pet:1,v8:'beam'});
 const b=FP.boss;if(b.st==='hipercubo'&&b.hcL)for(const h of b.hcL)O.push({o:{x:h[1]+.5,y:h[2]+.5},pet:1,v8:'hcm'});if(b.st==='olhar')O.push({o:{x:b.x+(FP.x-b.x)*.04,y:b.y+(FP.y-b.y)*.04},pet:1,v8:'eye'})}}
{const _pd=NF.fpPetDraw;NF.fpPetDraw=(c,q,P)=>{if(q.v8)return v8draw(c,q,P);if(_pd)return _pd(c,q,P)}}
/* efeitos de tela: clarão do olhar, aviso de quem está olhando, arco vermelho nas costas */
{const _d=fpDraw;fpDraw=function(){const r=_d.apply(this,arguments);const b=FP.boss;if(!FP.on||FP.mode!=='boss')return r;const c=ctx;c.save();
 if(b&&b.st==='olhar'&&b.k<b.n){const T=1.9+b.k*1.5,left=T-b.at;if(left<1.2&&look(b.x,b.y)<.5){c.globalAlpha=.25+.25*Math.sin(FP.t*30);c.fillStyle='#ff003c';c.fillRect(0,0,VW,6);c.fillRect(0,VH-6,VW,6);c.fillRect(0,0,6,VH);c.fillRect(VW-6,0,6,VH);
   c.globalAlpha=1;c.font="700 16px 'DVPixel',monospace";c.textAlign='center';c.fillStyle='#ff9af6';c.fillText('VIRE A CÂMERA!',VW/2,VH*.3)}}
 if(V8T.back>0){const k=V8T.back/1.2;c.globalAlpha=.35+.35*Math.sin(FP.t*20);const g=c.createRadialGradient(VW/2,VH*1.25,VH*.3,VW/2,VH*1.25,VH*.9);g.addColorStop(0,'rgba(255,0,60,0)');g.addColorStop(1,'rgba(255,0,60,'+(.6*k+.2)+')');c.fillStyle=g;c.fillRect(0,VH*.5,VW,VH*.5)}
 if(V8T.flash>0){c.globalAlpha=Math.min(1,V8T.flash*2);c.fillStyle='#fff0ff';c.fillRect(0,0,VW,VH)}
 c.restore();return r}}
NF.v8tess={st:V8T,force:n=>{const b=FP.boss;if(b&&NEWA.includes(n)){b.st=n;b.st2=0;b.at=0;b.lp=n}}};
}
