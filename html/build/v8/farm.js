/* ===== v8.2 · FAZENDA COM PIXEL FARM E COZY =====
   Pedido do criador: "faça a fazenda com o Pixel Farm ou Cozy".
   - Lavouras: trigo, tomate, milho, abóbora e morango do Pixel Farm (16 px, mesma densidade do jogo); a Cenoura-de-gelo
     é a cenoura do Pixel Farm com a raiz azul. Batata, couve, Repolho-cristal, Alho-negro e beterraba vêm do Cozy
     Farming Crops, recortadas e reduzidas para 16 px (as outras plantas do jogo continuam como eram).
   - Solo: terra lisa, arada seca e arada molhada do Pixel Farm. Neve, adubo, brilho de colheita e o quadrado de alvo
     continuam iguais. */
{
const W8f=()=>!!(ATL.v8w&&atl('v8w')&&ATL.v8w.sl_td);
const CMAP={trigo:['cr_wheat'],tomate:['cr_tomato'],milho:['cr_corn'],abobora:['sh_pumpkin',[1,2,3,4],'v8sh','cr_pumpkin'],morango:['cr_strawberry'],cenoura:['cr_carrot_ice'],
 batata:['cz_potato',[0,1,2,2]],couve:['cz_lettuce'],repolho:['cz_lettuce_ice'],alho:['cz_onion_dark'],beterraba:['cz_onion_red']};
const C8={};
{const _cs=cropSpr;cropSpr=function(k,st,dead){const M=CMAP[k];if(dead||!M||!W8f())return _cs.apply(this,arguments);const key=k+st;if(C8[key])return C8[key];
 let aid=M[2]||'v8w',an=M[0],fm=M[1];if(aid!=='v8w'&&!(ATL[aid]&&atl(aid)&&ATL[aid][an])){aid='v8w';an=M[3];fm=null}   // v8.6: abóbora do SnowHex; sem o atlas, a do Pixel Farm
 const L=an&&ATL[aid][an];if(!L)return _cs.apply(this,arguments);const fi=fm?fm[st]:st,f=L[Math.min(L.length-1,fi)],im=atl(aid);
 const cv=document.createElement('canvas');cv.width=16;cv.height=18;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,f[0],f[1],f[2],f[3],Math.round(8-f[4]),Math.round(17-f[5]),f[2],f[3]);
 if(k==='batata'&&st>=3){g.fillStyle='#c9a86a';g.fillRect(4,15,3,2);g.fillRect(9,16,3,2);g.fillStyle='#8a6a3a';g.fillRect(4,16,1,1);g.fillRect(11,17,1,1)}
 return C8[key]=cv}}
const tl=(c,anim,x,y,S)=>{const f=ATL.v8w[anim]&&ATL.v8w[anim][0];if(!f)return false;c.drawImage(atl('v8w'),f[0],f[1],f[2],f[3],x,y,S,S);return true};
{const FDG0=fDrawGround;fDrawGround=function(c){if(!W8f())return FDG0(c);if(!V6.D||!ARN.cur||ARN.cur.id!=='jardim')return;const h=hb(),o=gOff(),X=FLD.x-o[0],Y=FLD.y-o[1],S=FLD.s,sn=hSeason()===3,sw=snowing(),ti=fTarget();c.save();c.imageSmoothingEnabled=false;
 c.fillStyle='#4a3424';c.fillRect(X-6,Y-6,FLD.c*S+12,FLD.r*S+12);c.fillStyle='#2a1a10';c.fillRect(X-2,Y-2,FLD.c*S+4,FLD.r*S+4);
 for(let i=0;i<FLD.c*FLD.r;i++){const q=h.field.c[i]||{},x=X+(i%FLD.c)*S,y=Y+(i/FLD.c|0)*S;
  if(!q.t){if(sn){c.fillStyle='#a8b4c0';c.fillRect(x+1,y+1,S-2,S-2);c.fillStyle='#c8d4de';c.fillRect(x+4,y+6,3,2);c.fillRect(x+18,y+20,3,2)}else tl(c,'sl_pd',x,y,S)}
  else{const w=q.w||wet();tl(c,w?'sl_tw':'sl_td',x,y,S);if(q.f){c.fillStyle=ITM[{b:'adubo_b',q:'adubo_q',r:'adubo_r',a:'adubo_a'}[q.f]].c;c.fillRect(x+3,y+3,4,4)}
   if(sw){c.globalAlpha=.75;c.fillStyle='#dfe8f0';c.fillRect(x+1,y+1,S-2,S-2);c.globalAlpha=1}}
  if(q.cr){const C=CROPS[q.cr],st=q.d>=C.g?3:Math.min(2,Math.floor(q.d/C.g*3));const im=cropSpr(q.cr,st,q.dead);c.drawImage(im,Math.round(x+S/2-16),Math.round(y+S-36),32,36);
   if(st>=3&&!q.dead&&S2on()){c.globalAlpha=.25+.15*Math.sin(GL.t*4+i);c.fillStyle='#ffd23d';c.fillRect(x+S/2-2,y-4,4,4);c.globalAlpha=1}}
  if(i===ti&&inPlay()){c.strokeStyle='#ffd23d';c.lineWidth=2;c.globalAlpha=.7+.3*Math.sin(GL.t*6);c.strokeRect(x+2,y+2,S-4,S-4);c.globalAlpha=1}}
 c.restore()}}
NF.v8farm=()=>Object.keys(CMAP);
}
