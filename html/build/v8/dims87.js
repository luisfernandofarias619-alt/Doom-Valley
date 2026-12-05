/* ===== v8.7 · ESTRUTURAS NOVAS NOS MUNDOS (rochas, ruínas e portão do chefe) =====
   Pedido do criador: usar as estruturas dos pacotes novos nas dimensões. No mundo aberto, as rochas e as ruínas eram
   polígonos e retângulos chapados. Agora:
   - Rochas: pedras do Cainos ("Pixel Art Top Down - Basic"), tingidas com a paleta de cada mundo (gelo, brasa, neon...).
   - Ruínas: paredes com musgo do Cainos (um ou dois trechos, conforme o tamanho da ruína), na paleta do mundo.
   - Portão do chefe: o arco de pedra do Cainos com o portal aceso na cor do mundo; trancado, ganha a porta com cadeado
     do Loris C. ("16x16 Top Down Puzzle System", uso comercial liberado) na cor mais próxima.
   A colisão é a mesma de antes (o tamanho de cada objeto não mudou). */
{
const okC=()=>!!(ATL.v8cn&&atl('v8cn'));
const TC={};
const rgb=h=>{h=String(h||'#888').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
function k7Tint(n,i,col){const L=ATL.v8cn&&ATL.v8cn[n],im=atl('v8cn');if(!L||!im)return null;i=((i%L.length)+L.length)%L.length;const key=n+i+col;if(TC[key])return TC[key];const f=L[i],cv=document.createElement('canvas');cv.width=f[2];cv.height=f[3];const g=cv.getContext('2d');g.drawImage(im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);
 try{const D=g.getImageData(0,0,f[2],f[3]),d=D.data,[cr,cg,cb]=rgb(col);for(let k=0;k<d.length;k+=4){if(!d[k+3])continue;const l=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/150,m=.35+.85*l,mix=.55;   /* metade do tom do mundo, metade do desenho */
  d[k]=Math.min(255,d[k]*(1-mix)+cr*m*mix);d[k+1]=Math.min(255,d[k+1]*(1-mix)+cg*m*mix);d[k+2]=Math.min(255,d[k+2]*(1-mix)+cb*m*mix)}g.putImageData(D,0,0)}catch(e){}
 return TC[key]={cv,ax:f[4],ay:f[5],w:f[2],h:f[3]}}
const put=(c,T,x,y,s,fx)=>{if(!T)return;c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(x),Math.round(y));c.scale(s*(fx<0?-1:1),s);c.drawImage(T.cv,-T.ax,-T.ay);c.restore()};
const thCol=()=>{try{const th=MTH[R.d.th];return th&&th.ob||'#6a6a70'}catch(e){return'#6a6a70'}};
{const _r=drRock;drRock=function(c,o){if(!okC()||!R||!R.d)return _r.apply(this,arguments);const col=thCol();c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(o.x+3,o.y+o.r*.45,o.r*1.05,o.r*.42,0,0,PI2);c.fill();c.restore();
 if(o.r>26)put(c,k7Tint('cn_rockL',0,col),o.x,o.y+o.r*.55,o.r/22,o.v<.5?1:-1);else put(c,k7Tint('cn_rock',(o.v*4)|0,col),o.x,o.y+o.r*.6,o.r/10,o.v<.5?1:-1)}}
{const _u=drRuin;drRuin=function(c,o){if(!okC()||!R||!R.d)return _u.apply(this,arguments);const col=thCol(),n=o.hw>45?2:1,L=ATL.v8cn.cn_wall,w0=(o.hw*2)/n;
 c.save();c.fillStyle='rgba(0,0,0,.35)';c.fillRect(o.x-o.hw+4,o.y+o.hh-4,o.hw*2,10);c.restore();
 for(let i=0;i<n;i++){const T=k7Tint('cn_wall',((o.v*6)|0)+i*2,col);if(!T)continue;const s=w0/T.w,x=o.x-o.hw+w0*i+w0/2;put(c,T,x,o.y+o.hh+2,s,1)}
 const rb=k7Tint('cn_rubble',(o.v*3)|0,col);put(c,rb,o.x+o.hw*.6,o.y+o.hh+4,1.4,1);put(c,k7Tint('cn_rubble',((o.v*3)|0)+1,col),o.x-o.hw*.7,o.y+o.hh+6,1.2,-1)}}
const LCOL={red:[220,60,60],yellow:[230,200,60],blue:[70,120,230],purple:[160,80,220],green:[70,200,90]};
const lcOf=col=>{const[r,g,b]=rgb(col);let best='neutral',bd=1e9;for(const k in LCOL){const q=LCOL[k],d=(q[0]-r)**2+(q[1]-g)**2+(q[2]-b)**2;if(d<bd){bd=d;best=k}}return best};
{const _g=drGate;drGate=function(c,o,t){if(!okC()||!R||!R.d||o.k!=='portao')return _g.apply(this,arguments);const lk=o.lock,col=R.d.cor||'#f33',[cr,cg,cb]=rgb(col),T=k7Tint('cn_arch',0,thCol());if(!T)return _g.apply(this,arguments);
 const s=1.9,w=T.w*s,h=T.h*s,x=o.x,y=o.y+14;c.save();c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,y,w*.55,14,0,0,PI2);c.fill();
 /* portal dentro do arco */
 const ow=w*.46,oh=h*.62,ox=x-ow/2,oy=y-oh-4;c.globalAlpha=lk?.35:.75+.2*Math.sin(t*4);const g=c.createLinearGradient(0,oy,0,oy+oh);g.addColorStop(0,'rgba('+cr+','+cg+','+cb+',.15)');g.addColorStop(.5,'rgba('+cr+','+cg+','+cb+',.85)');g.addColorStop(1,'rgba(255,255,255,.9)');c.fillStyle=g;c.beginPath();c.moveTo(ox,oy+oh);c.lineTo(ox,oy+ow/2);c.arc(x,oy+ow/2,ow/2,Math.PI,0);c.lineTo(ox+ow,oy+oh);c.closePath();c.fill();
 if(!lk){c.globalCompositeOperation='lighter';c.globalAlpha=.25+.1*Math.sin(t*3);c.fillStyle=RG(c,x,y-oh*.5,4,ow,'rgba('+cr+','+cg+','+cb+',.9)','rgba('+cr+','+cg+','+cb+',0)');c.fillRect(x-ow,y-oh-ow*.5,ow*2,oh+ow);c.globalCompositeOperation='source-over'}
 c.globalAlpha=1;c.restore();put(c,T,x,y,s,1);
 if(lk){const lc=lcOf(col),D=ATL.v8cn['lc_lock_'+lc]||ATL.v8cn.lc_lock_neutral;if(D){const f=D[0],im=atl('v8cn'),ds=Math.min(ow/f[2],oh/f[3])*.9;c.save();c.imageSmoothingEnabled=false;c.drawImage(im,f[0],f[1],f[2],f[3],Math.round(x-f[2]*ds/2),Math.round(y-4-f[3]*ds),Math.round(f[2]*ds),Math.round(f[3]*ds));c.restore()}}}}
/* chão do mundo aberto: os blocos de ruído de 8 px ganham lajes antigas
   gastas, rachaduras e pedrinhas, na paleta de cada mundo (pedido: "melhore as arenas que estiverem muito simples") */
{const _mc=mwChunk;mwChunk=function(i,j){const e=_mc.apply(this,arguments);if(!e||e.k7||!okC()||!R||!R.d)return e;e.k7=1;try{const g=e.c.getContext('2d'),u=e.c.width,rn=arRng((Math.imul(i,2246822519)^Math.imul(j,3266489917)^(R.seed|0))>>>0),th=MTH[R.d.th]||{g:['#333','#3a3a3a','#444'],dt:['#222','#555'],ob:'#555'};
  if(rn()<.45){const T=k7Tint('cn_slab',3,th.g[2]||'#555');if(T){const n=2+(rn()*4|0),x0=rn()*(u-60),y0=rn()*(u-60);for(let q=0;q<n;q++){g.globalAlpha=.45+rn()*.25;g.drawImage(T.cv,0,0,T.w,T.h,Math.round(x0+(q%2)*32+(rn()-.5)*6),Math.round(y0+(q>>1)*32+(rn()-.5)*6),32,32)}g.globalAlpha=1}}
  for(let q=0;q<2;q++){let x=rn()*u,y=rn()*u;g.fillStyle=th.dt[0]||'#222';for(let k=0;k<26;k++){x+=((rn()*3|0)-1);y+=((rn()*3|0)-1);g.fillRect(x|0,y|0,1,1)}}
  for(let q=0;q<3;q++){if(rn()<.5)continue;const T=k7Tint(rn()<.5?'cn_rubble':'cn_rock',(rn()*3)|0,th.ob||'#555');if(T){const s=.45+rn()*.25;g.drawImage(T.cv,0,0,T.w,T.h,Math.round(rn()*(u-20)),Math.round(rn()*(u-16)),Math.round(T.w*s),Math.round(T.h*s))}}
 }catch(err){}return e}}
NF.dims87={tint:k7Tint,lc:lcOf};
}
