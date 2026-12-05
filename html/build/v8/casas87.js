/* ===== v8.7 · CASAS MAIS BONITAS (pedido do criador) =====
   Cada fachada ganha, por cima do desenho de sempre: telhas em fileiras com sombra e brilho; tábuas (madeira) ou fiadas
   (alvenaria) na cor da parede, sem tocar em janela, porta ou placa; venezianas nas duas janelas; rodapé de pedra;
   degrau de pedra e lanterna na porta (acende à noite). As chaminés soltam fumaça. Tudo calculado uma vez por casa e
   estação (fica guardado). */
{
const okW=()=>!!(ATL.v8w&&atl('v8w'));
const lum=(r,g,b)=>r*.3+g*.59+b*.11;
function k7House(g,w,h,o){const D=g.getImageData(0,0,w,h),d=D.data,A=(x,y)=>d[(y*w+x)*4+3],P=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,1,1)};
 const wallTop=Math.round(h*.46),roofEnd=wallTop;
 /* telhas: fileiras de 3 px com sombra embaixo e brilho em cima */
 for(let y=1;y<roofEnd;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(d[k+3]<200)continue;const m=y%4;let f=m===3?.78:m===0?1.12:1;if(m===3&&((x+(y>>2)*3)%7===0))f=.7;d[k]=Math.min(255,d[k]*f);d[k+1]=Math.min(255,d[k+1]*f);d[k+2]=Math.min(255,d[k+2]*f)}
 /* cor dominante da parede */
 const H={};for(let y=wallTop;y<h-2;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(d[k+3]<200)continue;const key=(d[k]>>3)+','+(d[k+1]>>3)+','+(d[k+2]>>3);H[key]=(H[key]||0)+1}
 const top=Object.entries(H).sort((a,b)=>b[1]-a[1])[0];if(!top){g.putImageData(D,0,0);return}const [wr,wg,wb]=top[0].split(',').map(v=>(+v)*8+4),wood=wr>wb+20&&lum(wr,wg,wb)<150;
 for(let y=wallTop;y<h-2;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(d[k+3]<200)continue;if(Math.abs(d[k]-wr)+Math.abs(d[k+1]-wg)+Math.abs(d[k+2]-wb)>54)continue;
  let f=1;if(wood){if((y-wallTop)%3===2)f=.84;else if((x*7+((y-wallTop)/3|0)*13)%23===0)f=.9}else{const row=(y-wallTop)>>2,off=row%2?4:0;if((y-wallTop)%4===3||((x+off)%8===0))f=.88}
  d[k]*=f;d[k+1]*=f;d[k+2]*=f}
 /* rodapé de pedra */
 for(let x=0;x<w;x++)for(let y=h-3;y<h;y++){const k=(y*w+x)*4;if(d[k+3]<200)continue;const s=((x>>2)+(y))%2?.72:.62;d[k]=Math.min(255,d[k]*s+30);d[k+1]=Math.min(255,d[k+1]*s+30);d[k+2]=Math.min(255,d[k+2]*s+34)}
 g.putImageData(D,0,0);
 /* venezianas nas janelas (mesmas posições das luzes noturnas) */
 const sc=wood?'#3a5a3a':'#4a3a5a',sh=wood?'#2a4a2a':'#3a2a4a',wy=h-Math.round(h*.52)+7;
 for(const wx of[6,w-17]){if(wx<w/2-15||wx>w/2+7){if(wy<wallTop||wy+7>h-3)continue;for(const sx of[wx-3,wx+10]){if(sx<0||sx+2>w)continue;if(!A(sx+1,wy+3))continue;g.fillStyle=sc;g.fillRect(sx,wy,2,8);g.fillStyle=sh;for(let yy=wy+1;yy<wy+8;yy+=2)g.fillRect(sx,yy,2,1)}}}
 /* porta: degrau de pedra e lanterna */
 const dx=Math.round(w/2);g.fillStyle='#8a8478';g.fillRect(dx-8,h-2,16,2);g.fillStyle='#b0a898';g.fillRect(dx-8,h-2,16,1);
 const lx=dx+9,ly=h-17;if(A(lx,ly+2)){g.fillStyle='#2a2a30';g.fillRect(lx,ly,1,2);g.fillRect(lx-1,ly+2,3,5);g.fillStyle='#ffd890';g.fillRect(lx,ly+3,1,3);g.fillStyle='#1a1a20';g.fillRect(lx-1,ly+7,3,1)}}
{const _sb=sprBld;sprBld=function(k,w,h,o){const base=_sb.apply(this,arguments);if(!okW()||!base||k==='bld'&&!(o&&o.roof)||(o&&o.v87===0))return base;
 return sprK('b87_'+k+'_'+w+'x'+h+'_'+((o&&o.sn)||'')+'_'+((o&&o.label)||''),base.width,base.height,g=>{g.drawImage(base,0,0);try{k7House(g,base.width,base.height,o||{})}catch(e){}})}}
/* fumaça das chaminés e lanterna acesa à noite */
const SMK=[];
{const _po=NF.post;let t=0;NF.post=function(dt){_po.apply(this,arguments);for(let i=SMK.length-1;i>=0;i--){const p=SMK[i];p.t+=dt;p.y-=p.v*dt;p.x+=Math.sin(p.t*1.7+p.s)*8*dt;if(p.t>p.T)SMK.splice(i,1)}
 if((t+=dt)<.28)return;t=0;if(typeof isReg!=='function'||!isReg()||S.particles===false)return;const C=curC();if(!C||!C.M||!C.M.obj)return;const v=vwR();
 for(const o of C.M.obj){if(o.k!=='bld'||!o.so||o.x<v.x0-120||o.x>v.x1+120||o.y<v.y0-40||o.y>v.y1+260)continue;if(SMK.length>90)break;const[x,y,w,h]=o.so;const cx=(x+w)*TL-w*TL*.25,cy=y*TL+h*TL*.3;if(rd()<.5)SMK.push({x:cx+(rd()-.5)*6,y:cy,v:16+rd()*10,t:0,T:3+rd()*1.5,s:rd()*6})}}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(_ra)_ra.apply(this,arguments);if(!SMK.length||typeof isReg!=='function'||!isReg())return;const c=ctx;c.save();
 for(const p of SMK){const k=p.t/p.T,a=(k<.15?k/.15:1-k)*.55;if(a<=0)continue;c.globalAlpha=a;c.fillStyle=GL.night>.5?'#7a8090':'#d4d6de';const r=3+k*9;c.fillRect(Math.round(p.x-r/2),Math.round(p.y-r/2),Math.round(r),Math.round(r))}c.restore()}}
NF.casas87={smoke:SMK,kinds:()=>{const C=curC();if(!C)return null;const K={};for(const o of C.M.obj)K[o.k+(o.so?'+so':'')]=(K[o.k+(o.so?'+so':'')]||0)+1;return K}};
}
