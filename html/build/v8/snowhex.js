/* ===== v8.6 · SNOWHEX (Pixel Plains) SÓ ONDE FICOU MELHOR =====
   Pedido do criador: o pack é complemento; trocar só o que ficar melhor que o atual. Depois de comparar folha por folha:
   - Cozinha: fogão com forno, geladeira com ímãs, pia, bancada de mármore, cafeteira e vitrine de doces (antes eram o
     fogão e a geladeira cinzas genéricos). Fogão sozinho: o par fogão+geladeira repetia a geladeira que a casa ganha no
     nível 1.
   - Loja do Armazém: prateleiras com produtos, geladeira de bebidas e balcão contínuo com caixa registradora (antes,
     estantes e três gaveteiros soltos).
   - Sala e escritório: TV sobre o rack, abajur, monitor, gabinete e impressora na mesa da Dra. Lune; vasos de planta.
   A madeira dos móveis foi puxada para a rampa dos móveis Brakkosaur (ver assets_snowhex.py). Sem o atlas, tudo cai no
   desenho anterior. */
{
const WSH=()=>!!(ATL.v8sh&&atl('v8sh'));
const dsh=(c,anim,i,x,y,o)=>v8img(c,'v8sh',anim,i|0,Math.round(x/2)*2,Math.round(y/2)*2,GP,Object.assign({sm:false},o||{}));
const dwv=(c,anim,i,x,y,o)=>v8img(c,'v8w',anim,i|0,Math.round(x/2)*2,Math.round(y/2)*2,GP,Object.assign({sm:false},o||{}));
const TOP=12;   // no mármore da bancada (21 px na folha), o pé de quem fica em cima cai 6 px abaixo do topo: 12 px na tela

/* ---------- móveis que todo cômodo usa ---------- */
{const F1=Object.assign({},FURN),wrap=(k,f)=>{const o=F1[k];FURN[k]=function(c,x,y,w,h,q){if(WSH()&&f(c,x,y,w,h,q)!==false)return;if(o)return o.apply(this,arguments)}};
 wrap('stove',(c,x,y,w,h)=>{dsh(c,'sh_oven',0,w>40?x+w/2:x+22,y+h)});   // 22 px de largura: num ladrilho só, encosta na parede da esquerda
 wrap('fridge',(c,x,y,w,h)=>{dsh(c,'sh_fridge',0,x+w/2,y+h)});
 wrap('plant',(c,x,y,w,h)=>{const v=((x/TL)*7+(y/TL)*3)&1;dsh(c,'sh_plant',w>40?2+v:v,x+w/2,y+h)});
 wrap('tv',(c,x,y,w,h)=>{dwv(c,'counter',0,x+w/2,y+h+2);const bx=x+w/2,by=y+h-30;dsh(c,'sh_tv',0,bx,by);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16+.08*Math.sin(GL.t*5);c.fillStyle='#7fe0ff';c.fillRect(Math.round(bx/2)*2-20,Math.round(by/2)*2-34,40,24);c.restore()})}

/* ---------- cômodos ---------- */
const findF=(M,s)=>M.obj.find(o=>o.k==='furn'&&o.so&&o.so.join()===s);
const restyle=(o,f)=>{if(!o||o.v8sh)return;o.v8sh=1;const d0=o.dr,[tx,ty,tw,th]=o.so;o.dr=(c,q)=>{if(!WSH())return d0(c,q);f(c,tx*TL,ty*TL,tw*TL,th*TL,q,d0)}};
const piece=(M,tx,ty,tw,th,f)=>{mObj(M,{k:'furn',x:(tx+tw/2)*TL,y:(ty+th)*TL-2,so:[tx,ty,tw,th],dr:(c,q)=>{if(WSH())f(c,tx*TL,ty*TL,tw*TL,th*TL,q)}});mSolid(M,tx,ty,tw,th)};
const ROOM={
 cafe(M){   // vitrine de doces + duas bancadas com cafeteira e micro-ondas; fogão com forno; geladeira de bebidas; lousa do dia
  restyle(findF(M,'1,2,6,1'),(c,x,y,w,h)=>{const b=y+h;dsh(c,'sh_cake',0,x+30,b);dsh(c,'sh_cnt',0,x+92,b);dsh(c,'sh_cnt',0,x+156,b);
   dsh(c,'sh_coffee',0,x+78,b-42+TOP);dsh(c,'sh_coffee',0,x+106,b-42+TOP);dsh(c,'sh_micro',0,x+156,b-42+TOP)});
  piece(M,14,2,1,2,(c,x,y,w,h)=>dsh(c,'sh_drink',0,x+w/2,y+h));
  piece(M,5,8,1,1,(c,x,y,w,h)=>dsh(c,'sh_menu',0,x+w/2,y+h))},
 casa(M){piece(M,10,2,1,2,(c,x,y,w,h)=>dsh(c,'sh_lamp',0,x+w/2,y+h))},   // abajur entre a TV e o computador
 prefeitura(M){   // lado do Armazém: prateleiras com produtos e bebidas; caixa no balcão
  restyle(findF(M,'1,2,6,1'),(c,x,y,w,h)=>{const b=y+h;dsh(c,'sh_shelfp',0,x+40,b);dsh(c,'sh_shelfp',0,x+120,b);dsh(c,'sh_drink',0,x+176,b)});
  restyle(findF(M,'2,4,5,1'),(c,x,y,w,h)=>{const b=y+h;dsh(c,'sh_cnt',0,x+w/2-32,b);dsh(c,'sh_cnt',0,x+w/2+32,b);dsh(c,'sh_register',0,x+w/2+40,b-42+TOP)})},   // balcão contínuo no lugar dos três gaveteiros soltos
 lab(M){   // mesa da Dra. Lune: monitor e impressora
  restyle(findF(M,'2,7,3,1'),(c,x,y,w,h,q,d0)=>{d0(c,q);const top=y+h-64+16;dsh(c,'sh_monitor',0,x+w/2-14,top);dsh(c,'sh_printer',0,x+w/2+28,top)})},
 casa_c2(M){   // cozinha caprichada da Celeste: pia e bancada, cafeteira em cima
  restyle(findF(M,'1,2,4,1'),(c,x,y,w,h)=>{const b=y+h;dsh(c,'sh_sink',0,x+32,b);dsh(c,'sh_cnt',0,x+96,b);dsh(c,'sh_coffee',0,x+78,b-42+TOP);dsh(c,'sh_micro',0,x+109,b-42+TOP)});
  piece(M,3,5,1,2,(c,x,y,w,h)=>dsh(c,'sh_fridge',0,x+w/2,y+h))}};   // a geladeira que vinha junto do fogão antigo
for(const id in ROOM){const R=HRG[id];if(!R||!R.gen||R.v8sh)continue;R.v8sh=1;const g0=R.gen;R.gen=function(){const M=g0.apply(this,arguments);if(M&&M.obj)safe(ROOM[id],M);return M}}
NF.sh8={rooms:()=>Object.keys(ROOM)};
}
