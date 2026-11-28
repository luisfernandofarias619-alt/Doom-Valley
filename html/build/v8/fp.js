/* ===== v8.0 · LABIRINTO DA ANOMALIA: orientação e paredes com textura =====
   Análise humana: "o 3D do labirinto tá feio e o próprio labirinto tá muito difícil de achar as coisas".
   - Bússola no alto da tela: aponta para o fragmento de memória mais perto (ou para a câmara aberta), com a distância
     em passos; quando o alvo está à frente, ela acende. A cada 9 s um pulso de sonar mostra, por um instante, a direção
     de TODOS os fragmentos que faltam (marcas na borda da tela).
   - Paredes: a parede principal e a parede rara do labirinto usam lajes do tileset do Templo (criador), reduzidas para
     32 x 32 e pintadas nas cores da Anomalia (roxo e ciano); o vazio usa o ladrilho estrelado. */
{
function fpTarget(){if(!FP.on||FP.mode!=='dim')return null;let best=null,bd=1e9;
 if(FP.frag<FP.need){for(const e of FP.ents){if(e.k!=='frag'||e.hp<0)continue;const d=Math.hypot(e.x-FP.x,e.y-FP.y);if(d<bd){bd=d;best=e}}}
 else if(FP.door)best=FP.door;return best?{x:best.x,y:best.y,d:Math.hypot(best.x-FP.x,best.y-FP.y),door:FP.frag>=FP.need}:null}
const SON={t:4,show:0};
function fpCompass(c){if(!FP.on||FP.mode!=='dim')return;const T=fpTarget();if(!T)return;const tg=gameTime;let ra=Math.atan2(T.y-FP.y,T.x-FP.x)-FP.a;ra=Math.atan2(Math.sin(ra),Math.cos(ra));
 const cx=VW/2,cy=Math.max(60,VH*.1),R=26,ahead=Math.abs(ra)<.3;c.save();c.translate(cx,cy);
 c.fillStyle='rgba(8,6,14,.72)';c.beginPath();c.arc(0,0,R+8,0,PI2);c.fill();c.strokeStyle=ahead?'#ffd23d':'#9b5cff';c.lineWidth=2;c.stroke();
 c.save();c.rotate(ra);c.fillStyle=ahead?'#ffe9a0':T.door?'#7dff9a':'#c9a6ff';c.beginPath();c.moveTo(0,-R);c.lineTo(9,-4);c.lineTo(3,-4);c.lineTo(3,10);c.lineTo(-3,10);c.lineTo(-3,-4);c.lineTo(-9,-4);c.closePath();c.fill();c.restore();
 c.font='700 11px DVPixel, monospace';c.textAlign='center';c.fillStyle='#e8dcff';c.fillText((T.door?'CÂMARA · ':'FRAGMENTO · ')+Math.max(1,Math.round(T.d))+' passos',0,R+22);
 if(ahead){c.globalAlpha=.4+.3*Math.sin(tg*8);c.strokeStyle='#ffd23d';c.beginPath();c.arc(0,0,R+12,0,PI2);c.stroke()}c.restore();
 /* sonar: marcas na borda para todos os fragmentos que faltam */
 if(SON.show>0&&FP.frag<FP.need){c.save();c.globalAlpha=Math.min(1,SON.show);for(const e of FP.ents){if(e.k!=='frag'||e.hp<0)continue;let a=Math.atan2(e.y-FP.y,e.x-FP.x)-FP.a;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>Math.PI*.9)continue;
  const x=VW/2+Math.sin(a)*VW*.42,y=VH*.5-Math.cos(a)*VH*.36;c.fillStyle='#c9a6ff';c.beginPath();c.arc(x,y,6,0,PI2);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke()}c.restore()}}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(FP.on&&FP.mode==='dim'){if((SON.t-=dt)<=0){SON.t=9;SON.show=1.6;try{v8tone(880,'sine',.25,.03);v8tone(1320,'sine',.35,.02,{dl:.12})}catch(e){}}if(SON.show>0)SON.show-=dt}}}
{const _fm=fpMini;fpMini=function(c){_fm(c);safe(fpCompass,c)}}   // o desenho da 1ª pessoa não passa pelo frameEnd: a bússola entra junto do minimapa
/* texturas: lajes do Templo em 32x32, nas cores da Anomalia */
function texFrom(anim,i,tint,k){const T=ATL.v8tp&&ATL.v8tp[anim],im=atl('v8tp');if(!T||!im||!T[i])return null;const f=T[i],[cv,g]=arMk(32,32);g.imageSmoothingEnabled=true;
 const sh=Math.min(f[2],f[3]);g.drawImage(im,f[0]+(f[2]-sh)/2,f[1]+(f[3]-sh)/2,sh,sh,0,0,32,32);if(tint){g.globalCompositeOperation='color';g.globalAlpha=k||.75;g.fillStyle=tint;g.fillRect(0,0,32,32);g.globalCompositeOperation='multiply';g.globalAlpha=.55;g.fillStyle='#3a2a5a';g.fillRect(0,0,32,32);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 try{return new Uint32Array(g.getImageData(0,0,32,32).data.buffer.slice(0))}catch(e){return null}}
{const _ft=fpTex;fpTex=function(){const had=!!FP.tex;_ft.apply(this,arguments);if(had||!FP.tex||FP.tex.v8)return;const T=FP.tex;
 const w1=texFrom('wall',2,'#7a4dff',.7),w2=texFrom('wall',3,'#ff3df2',.55),v=texFrom('floor',6,null);if(w1)T[1]=w1;if(w2)T[2]=w2;if(v)T[4]=v;T.v8=1}}
}
