/* ===== v8.7 · NINHO DA MATER OCULORUM COM AS ESTRUTURAS NOVAS + FILHOTES QUE NASCEM DE VERDADE =====
   Pedido do criador (primeira mensagem da 8.7): rework da aranha com as estruturas dos pacotes enviados.
   - Chão: lajes do Cainos ("Pixel Art Top Down - Basic", uso comercial liberado) tingidas de musgo escuro, com rachaduras
     e manchas de ácido; anel de pedra na borda; no centro o círculo de pedra do Cainos vira o ninho, com ovos e casulos.
   - Pilares: o pilar do Cainos enrolado em teia (o pilar mordido racha e vira o pilar quebrado do mesmo pacote).
   - Quatro estátuas e entulho na borda (as estátuas são sólidas e também servem de esconderijo).
   - Filhotes: a invocação usava a fila da masmorra, que não roda na arena do chefe, e não nascia nada. Agora nascem com
     aviso (anel de teia de 0,75 s), desenhados como a própria Mater em miniatura, fracos (2 tiros) e rápidos. */
{
const MW=1600,MH=1280,MCX=800,MCY=700,MRR=560;
const isMT=()=>!!(ARN.cur&&ARN.cur.id==='ninho_a');
const okC=()=>!!(ATL.v8cn&&atl('v8cn'));
const NQ=[];
const STAT=[[MCX-430,MCY-300],[MCX+430,MCY-300],[MCX-430,MCY+310],[MCX+430,MCY+310]];

/* ---------- filhotes: nascem na arena com aviso ---------- */
{const _sm=summon;summon=function(tp,x,y,o){if(V6.scn==='arena'&&isMT()){NQ.push({tp,x,y,o,t:.75,T:.75});return}return _sm.apply(this,arguments)}}
{const _po=NF.post;NF.post=function(dt){_po.apply(this,arguments);if(!NQ.length)return;if(!isMT()){NQ.length=0;return}
 for(let i=NQ.length-1;i>=0;i--){const q=NQ[i];q.t-=dt;if(q.t>0)continue;NQ.splice(i,1);const e=dimEnemy(q.tp,q.x,q.y,q.o);e.mtk=1;e.radius=12;e.hp=e.maxHp=Math.max(10,Math.round(1.4*(player.damage||20)));e.speed=Math.max(e.speed||0,150);e.noDrop=1;enemies.push(e);NF.burst(q.x,q.y,'#c8ff3d',10,{speed:160})}}}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){if(_rb)_rb.apply(this,arguments);if(!isMT()||!NQ.length)return;const c=ctx;c.save();c.globalAlpha=1;
 for(const q of NQ){const k=1-q.t/q.T;c.strokeStyle='rgba(235,245,225,'+(.3+.5*k)+')';c.lineWidth=1;for(let i=0;i<8;i++){const a=i/8*PI2;c.beginPath();c.moveTo(q.x,q.y);c.lineTo(q.x+Math.cos(a)*30*k,q.y+Math.sin(a)*18*k);c.stroke()}c.beginPath();c.ellipse(q.x,q.y,30*k,18*k,0,0,PI2);c.stroke()}c.restore()}}
{const _dr=Enemy.prototype.draw;Enemy.prototype.draw=function(){if(!this.mtk||!isMT()||!(ATL.v8sp&&atl('v8sp')))return _dr.apply(this,arguments);const c=ctx,t=gameTime+(this.animPhase||0),fx=player.x<this.x?-1:1,n=v8n('v8sp','walk')||1;
 c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(this.x,this.y+4,14,4,0,0,PI2);c.fill();c.restore();
 v8img(c,'v8sp','walk',Math.floor(t*16)%n,Math.round(this.x),Math.round(this.y+6),.2,{sm:false,fx});
 if(this.hitTimer>0){c.save();c.globalAlpha=.5;v8img(c,'v8sp','walk',Math.floor(t*16)%n,Math.round(this.x),Math.round(this.y+6),.2,{sm:false,fx,add:true});c.restore()}}}

/* ---------- chão novo ---------- */
function k7NestBg(A){if(!okC())return false;const W=MW/2,H=MH/2,cx=MCX/2,cy=MCY/2,rr=(MRR+30)/2,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),rn=arRng(7772),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 const im=atl('v8cn'),F=(n,i)=>ATL.v8cn[n]&&ATL.v8cn[n][i],put=(n,i,x,y,s,fx)=>{const f=F(n,i);if(!f)return;g.save();g.translate(Math.round(x),Math.round(y));g.scale(s*(fx<0?-1:1),s);g.drawImage(im,f[0],f[1],f[2],f[3],-f[4],-f[5],f[2],f[3]);g.restore()};
 R(0,0,W,H,'#050705');g.save();g.beginPath();g.arc(cx,cy,rr,0,PI2);g.clip();
 const sl=F('cn_slab',0);for(let y=0;y<H;y+=sl[3])for(let x=0;x<W;x+=sl[2]){g.save();g.translate(x+sl[2]/2,y+sl[3]/2);g.scale(rn()<.5?-1:1,rn()<.5?-1:1);g.drawImage(im,sl[0],sl[1],sl[2],sl[3],-sl[2]/2,-sl[3]/2,sl[2],sl[3]);g.restore()}
 g.restore();
 /* tinge de musgo escuro (só dentro do anel) */
 try{const D=g.getImageData(0,0,W,H),d=D.data,P=[[5,8,6],[10,16,12],[16,26,18],[24,36,26],[34,48,34],[46,62,42],[62,80,52],[86,104,66]],n=P.length-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy>rr*rr)continue;const k=(y*W+x)*4,l=Math.min(1,(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/205)*n,j=Math.min(n-1,l|0),u=l-j,a=P[j],b=P[j+1];d[k]=a[0]+(b[0]-a[0])*u;d[k+1]=a[1]+(b[1]-a[1])*u;d[k+2]=a[2]+(b[2]-a[2])*u}g.putImageData(D,0,0)}catch(e){}
 /* rachaduras, musgo e ácido velho */
 for(let k=0;k<55;k++){let x=cx+(rn()-.5)*rr*1.8,y=cy+(rn()-.5)*rr*1.8;for(let s=0;s<18;s++){const nx=x+((rn()*3|0)-1),ny=y+((rn()*3|0)-1);if((nx-cx)**2+(ny-cy)**2<rr*rr)R(nx,ny,1,1,s%3?'#020403':'#2e3a28');x=nx;y=ny}}
 for(let k=0;k<40;k++){const x=cx+(rn()-.5)*rr*1.7,y=cy+(rn()-.5)*rr*1.7;if((x-cx)**2+(y-cy)**2>rr*rr*.9)continue;g.globalAlpha=.1+rn()*.14;g.fillStyle=rn()<.5?'#7aaa28':'#3a5a18';g.beginPath();g.ellipse(x,y,5+rn()*16,3+rn()*8,rn()*3,0,PI2);g.fill()}g.globalAlpha=1;
 /* anel de pedra na borda */
 for(let i=0;i<120;i++){const a=i/120*PI2,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr,h=fH(i,3,61);R(x-5,y-4,10,8,h<.33?'#2a322a':h<.66?'#323c32':'#262e26');R(x-5,y-4,10,1,'#4a564a');R(x-5,y+3,10,1,'#101410')}
 /* ninho no centro: círculo de pedra, ovos e casulos */
 put('cn_circle',0,cx,cy,1.7,1);
 g.globalAlpha=.55;g.fillStyle='#0c1408';g.beginPath();g.ellipse(cx,cy,60,34,0,0,PI2);g.fill();g.globalAlpha=1;
 const egg=(x,y,s)=>{g.fillStyle='#cfe8b0';g.beginPath();g.ellipse(x,y,3*s,4*s,0,0,PI2);g.fill();g.fillStyle='#f2ffe0';g.fillRect(x-s,y-2*s,s,s);g.fillStyle='#8aa86a';g.fillRect(x-s,y+2*s,2*s,1)};
 for(let k=0;k<26;k++){const a=rn()*PI2,r=14+rn()*40;egg(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.56,1+(rn()<.3?1:0))}
 const coc=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#d8e0cc';g.beginPath();g.ellipse(0,0,5,11,0,0,PI2);g.fill();g.strokeStyle='#9aa88c';g.lineWidth=1;for(let i=-8;i<=8;i+=3){g.beginPath();g.moveTo(-5,i);g.lineTo(5,i+2);g.stroke()}g.restore()};
 for(const[dx,dy,a]of[[-150,-40,.4],[160,-30,-.5],[-120,120,1.2],[140,110,-1],[-30,-150,.2],[40,150,2.8]])coc(cx+dx,cy+dy,a);
 /* entulho e pedras perto da borda */
 for(let k=0;k<26;k++){const a=rn()*PI2,r=rr*(.72+rn()*.22),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(rn()<.5)put('cn_rubble',(rn()*3)|0,x,y,1,rn()<.5?-1:1);else put('cn_rock',(rn()*4)|0,x,y,.9,rn()<.5?-1:1)}
 /* teias nos cantos (como antes) */
 g.strokeStyle='rgba(230,240,220,.16)';g.lineWidth=1;for(const[x0,y0,s,v]of[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]]){for(let r=20;r<150;r+=18){g.beginPath();for(let a=0;a<=8;a++){const q=a/8*Math.PI/2,x=x0+s*Math.cos(q)*r,y=y0+v*Math.sin(q)*r;a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}for(let a=0;a<=6;a++){const q=a/6*Math.PI/2;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+s*Math.cos(q)*150,y0+v*Math.sin(q)*150);g.stroke()}}
 const big=document.createElement('canvas');big.width=MW;big.height=MH;const g2=big.getContext('2d');g2.imageSmoothingEnabled=false;g2.drawImage(cv,0,0,MW,MH);A.mtcv=big;A.k7n=1;return true}
function k7NestPillar(c,o){if(!okC())return;const x=Math.round(o.x),y=Math.round(o.y);c.save();c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.ellipse(x,y+8,o.r+10,11,0,0,PI2);c.fill();
 v8img(c,'v8cn',o.crk?'cn_pillarB':'cn_pillar',0,x,y+12,2.2,{sm:false});
 c.globalAlpha=.55;c.strokeStyle='#e8f0dc';c.lineWidth=1;for(let i=0;i<5;i++){const yy=y-30-i*26;c.beginPath();c.moveTo(x-o.r,yy);c.lineTo(x+o.r,yy-14);c.stroke()}   // teia enrolada
 c.beginPath();c.moveTo(x-o.r+4,y-(o.crk?110:150));c.lineTo(x-o.r-46,y-(o.crk?150:200));c.moveTo(x+o.r-4,y-(o.crk?100:140));c.lineTo(x+o.r+56,y-(o.crk?150:205));c.stroke();c.restore()}
function k7NestStatue(c,o){if(!okC())return;c.save();c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(o.x,o.y+6,26,8,0,0,PI2);c.fill();v8img(c,'v8cn','cn_statue',0,Math.round(o.x),Math.round(o.y+10),1.9,{sm:false,fx:o.x<MCX?1:-1});
 c.globalAlpha=.4;c.strokeStyle='#e8f0dc';c.beginPath();c.moveTo(o.x-12,o.y-100);c.lineTo(o.x+14,o.y-60);c.moveTo(o.x+10,o.y-120);c.lineTo(o.x-16,o.y-40);c.stroke();c.restore()}
{const X=ARX.ninho_a;if(X){const b0=X.build,d0=X.draw,o0=X.obst;
 X.build=function(A){const r=b0.apply(this,arguments);try{k7NestBg(A)}catch(e){errs.push('v8.7 ninho: '+e.message)}return r};
 X.draw=function(c,A){if(A&&A.mtcv&&!A.k7n)safe(k7NestBg,A);return d0.apply(this,arguments)};   // atlas chegou depois: refaz o chão
 X.obst=function(A){const L=o0.apply(this,arguments);for(const o of L)if(o.k==='mpilar'){o.dr=(c,q)=>{if(okC())k7NestPillar(c,q);else drPillarOld(c,q)};o.noOcc=1}
  for(const[x,y]of STAT)L.push({k:'mstatue',x,y,r:22,solid:1,dr:k7NestStatue,mt:1,noOcc:1});return L}}}
/* a arena do ninho não desenhava os próprios obstáculos (os pilares ficavam invisíveis, só a colisão): atrás e na frente do Nick */
function k7NestObjs(front){if(!isMT())return;const A=ARN.cur,c=ctx;if(!A||!A.obj)return;c.save();c.globalAlpha=1;for(const o of A.obj){if(!o||o.dead||!o.dr)continue;if((o.y>=player.y)!==front)continue;safe(o.dr,c,o)}c.restore()}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){if(_rb)_rb.apply(this,arguments);safe(k7NestObjs,false)}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){safe(k7NestObjs,true);if(_ra)_ra.apply(this,arguments)}}
function drPillarOld(c,o){c.save();c.fillStyle='#3a3e3a';c.fillRect(o.x-o.r,o.y-92,o.r*2,100);c.restore()}
NF.ninho87={q:NQ};
}
