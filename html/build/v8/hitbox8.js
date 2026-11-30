/* ===== v8.5/v8.7 · COLISÃO PELA PEGADA DO DESENHO, ÁRVORES FORA DO CAMINHO, TOCOS =====
   8.5: colisão medida pelo desenho em ladrilhos de 32 px; árvores na estrada saem; árvore cortada vira toco do Pixel Farm.
   8.7 (pedido do criador: "em praticamente toda decoração tem hitbox bugada"; prints: o Nick em cima da borda da fonte):
   ladrilho de 32 px não acompanha diagonal nem objeto pequeno, então ou sobrava canto livre (a borda do octógono) ou
   aparecia parede invisível. Agora o jogador colide com a PEGADA de cada decoração numa grade fina de 8 px, medida no
   próprio desenho quando o mapa nasce:
   - só a parte que toca o chão conta, com profundidade pelo tipo: móvel plano (cama, mesa, bancada, banco, toras) usa
     quase todo o desenho; móvel alto (estante, geladeira, vaso, TV) só a base; árvore só o tronco; poste e placa só o pé;
     a fonte, o octógono inteiro;
   - prédios, paredes, água e as árvores da borda do mapa continuam sólidos por ladrilho (estrutura);
   - portas, a frente das portas, saídas e lugares de moradores e de interação nunca fecham;
   - objeto que aparece e some (pedras que se cavam, a geladeira que chega no nível 1) só bloqueia quando está visível.
   Os moradores continuam com a grade de ladrilhos (o caminho deles não mudou). */
{
const W8h=()=>!!(ATL.v8w&&atl('v8w'));
const ROAD=()=>new Set([TK.PA,TK.ST,TK.WD]);
const CS=8,CPT=TL/CS;   // célula fina de 8 px; 4 por ladrilho
let HCV=null;
/* que tipo de móvel cada objeto é (para a profundidade da pegada): marcado quando o móvel se desenha */
for(const k in FURN){const f0=FURN[k];if(typeof f0!=='function'||f0.v8fk)continue;const f=function(c,x,y,w,h,q){if(q&&typeof q==='object')q.fk=k;return f0.apply(this,arguments)};f.v8fk=1;FURN[k]=f}
const FLAT=new Set(['bed','table','desk','bench','counter','logs','dice','anvil','forge','term']),TALL=new Set(['shelf','fridge','stove','tv','plant','clock','board','tank']);
const SKIPNM=new Set(['pier','boat','grate','manhole']);
function depth(o,w,h){const fk=o.fk,nm=o.nm;
 if(nm==='fountain')return h*.82;
 if(o.k==='tree')return 10;
 if(nm==='lamp'||nm==='sign')return 10;
 if(fk==='bed')return h*.85;
 if(FLAT.has(fk)||nm==='bench'||nm==='well')return h*.7;
 if(nm==='stall')return h*.55;
 if(TALL.has(fk))return Math.max(10,Math.min(h*.5,w*.45));
 return h<=w*1.15?h*.65:Math.max(10,w*.45)}
const hidden=o=>typeof o.hide==='function'?!!safe(()=>o.hide()):!!o.hide;
const border=(M,o)=>{const tx=Math.floor(o.x/TL),ty=Math.floor((o.y-4)/TL);return tx<=2||ty<=2||tx>=M.w-3||ty>=M.h-3};
const coarseOK=o=>(o.k==='furn'||o.k==='prop'||(o.k==='deco'&&(o.yo==null||o.yo>-30)))&&o.nm!=='lamp'&&!SKIPNM.has(o.nm);
const fineOK=(M,o)=>!SKIPNM.has(o.nm)&&(o.k==='furn'||o.k==='prop'||o.k==='rock'||(o.k==='deco'&&(o.yo==null||o.yo>-30))||(o.k==='tree'&&!border(M,o)));
function keepSet(M){const keep=new Set(),K=(x,y)=>{if(x>=0&&y>=0&&x<M.w&&y<M.h)keep.add(y*M.w+x)};
 for(const d of M.doors){K(d.x,d.y);K(d.x,d.y-1);K(d.x,d.y+1)}
 for(const e of M.exits)for(let j=e[1];j<e[1]+e[3];j++)for(let i=e[0];i<e[0]+e[2];i++){K(i,j);K(i+1,j);K(i-1,j);K(i,j+1);K(i,j-1)}
 for(const k in M.spots){const v=M.spots[k];if(!Array.isArray(v))continue;if(v.length>=2&&typeof v[0]==='number'&&typeof v[1]==='number')K(v[0],v[1]);else for(const s of v)if(Array.isArray(s)&&typeof s[0]==='number'&&typeof s[1]==='number')K(s[0],s[1])}
 return keep}
/* mede cada objeto uma vez: ladrilhos grossos (moradores) e pegada fina (jogador) */
function cover(M,skip){const W=M.w*TL,H=M.h*TL;if(!HCV)HCV=document.createElement('canvas');if(HCV.width!==W||HCV.height!==H){HCV.width=W;HCV.height=H}const g=HCV.getContext('2d');
 const keep=keepSet(M),add=new Set(),W8=M.w*CPT;
 for(const o of M.obj){if(!o||!o.dr||o.so===null&&o.k!=='tree'||(skip&&skip(o)))continue;const co=coarseOK(o)&&!o.hide,fo=fineOK(M,o)&&o.hide!==true;if(!co&&!fo)continue;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;try{o.dr(g,o)}catch(e){continue}
  const bx0=Math.max(0,Math.floor(o.x-192)),by0=Math.max(0,Math.floor(o.y-224)),bw=Math.min(W-bx0,384),bh=Math.min(H-by0,288);if(bw<=0||bh<=0)continue;
  const d=g.getImageData(bx0,by0,bw,bh).data,A=(x,y)=>d[(y*bw+x)*4+3]>120;let x0=1e9,y0=1e9,x1=-1,y1=-1;
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)if(A(x,y)){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0){o.f8c=null;continue}
  if(co){const top=o.nm==='fountain'?y0+6:Math.max(y0,y1-Math.max(24,(y1-y0)*.7));
   for(let r=Math.floor((by0+top)/TL);r<=Math.floor((by0+y1)/TL);r++)for(let c=Math.floor((bx0+x0)/TL);c<=Math.floor((bx0+x1)/TL);c++){if(c<0||r<0||c>=M.w||r>=M.h)continue;const k=r*M.w+c;if(keep.has(k)||M.so[k])continue;
    let n=0,qx0=1e9,qx1=-1,qy0=1e9,qy1=-1;const ya=Math.max(r*TL,by0+top),yb=Math.min(r*TL+TL,by0+y1+1),xa=Math.max(c*TL,bx0+x0),xb=Math.min(c*TL+TL,bx0+x1+1);
    for(let y=ya;y<yb;y++)for(let x=xa;x<xb;x++)if(A(x-bx0,y-by0)){n++;if(x<qx0)qx0=x;if(x>qx1)qx1=x;if(y<qy0)qy0=y;if(y>qy1)qy1=y}
    if(n>=80&&qx1-qx0>=7&&qy1-qy0>=11)add.add(k)}}
  if(fo){const D=Math.max(8,Math.round(depth(o,x1-x0+1,y1-y0+1))),bt=Math.max(y0,y1-D+1),cells=[];
   for(let cy=Math.floor((by0+bt)/CS);cy<=Math.floor((by0+y1)/CS);cy++)for(let cx=Math.floor((bx0+x0)/CS);cx<=Math.floor((bx0+x1)/CS);cx++){
    if(cx<0||cy<0||cx>=W8||cy>=M.h*CPT)continue;if(keep.has(Math.floor(cy/CPT)*M.w+Math.floor(cx/CPT)))continue;
    let n=0;const ya=Math.max(cy*CS,by0+bt),yb=Math.min(cy*CS+CS,by0+y1+1),xa=Math.max(cx*CS,bx0+x0),xb=Math.min(cx*CS+CS,bx0+x1+1);
    for(let y=ya;y<yb;y++)for(let x=xa;x<xb;x++)if(A(x-bx0,y-by0))n++;
    if(n>=20)cells.push(cy*W8+cx)}
   /* sem reentrâncias: vão entre pés de mesa ou entre a estátua e a borda da fonte não vira buraco onde o Nick entra e escorrega */
   if(cells.length){const S=new Set(cells),rows=new Map(),cols=new Map();for(const k of cells){const x=k%W8,y=(k/W8)|0;const r=rows.get(y)||[1e9,-1];r[0]=Math.min(r[0],x);r[1]=Math.max(r[1],x);rows.set(y,r);const c2=cols.get(x)||[1e9,-1];c2[0]=Math.min(c2[0],y);c2[1]=Math.max(c2[1],y);cols.set(x,c2)}
    for(const[y,[a0,a1]]of rows)for(let x=a0;x<=a1;x++)S.add(y*W8+x);for(const[x,[b0,b1]]of cols)for(let y=b0;y<=b1;y++)S.add(y*W8+x);
    cells.length=0;for(const k of S){const x=k%W8,y=(k/W8)|0;if(!keep.has(Math.floor(y/CPT)*M.w+Math.floor(x/CPT)))cells.push(k)}}
   o.f8c=cells;o.f8bb=[Math.floor((bx0+x0)/TL),Math.floor((by0+y0)/TL),Math.floor((bx0+x1)/TL),Math.floor((by0+y1)/TL)]}}
 for(const k of add){const t=M.t[k];if(!HSOLID.has(t))M.so[k]=1}return add.size}
/* fecha o mapa: pegadas ativas e ladrilhos de estrutura (o que é decoração sai da grade grossa do jogador) */
function finalize(M){const W8=M.w*CPT,n=M.w*M.h,F=new Uint8Array(W8*M.h*CPT),dyn=[],deco=new Uint8Array(n),prot=new Uint8Array(n);
 const R=(r,a)=>{for(let j=r[1];j<r[1]+r[3];j++)for(let i=r[0];i<r[0]+r[2];i++)if(i>=0&&j>=0&&i<M.w&&j<M.h)a[j*M.w+i]=1};
 for(const o of M.obj){if(!o)continue;
  if(o.k==='bld'&&o.so){R(o.so,prot);continue}
  if(o.k==='tree'&&o.so&&border(M,o)){R(o.so,prot);continue}
  if(!o.f8c||!o.f8c.length)continue;
  if(typeof o.hide==='function'){o.f8set=new Set(o.f8c);dyn.push(o)}else if(!o.hide)for(const k of o.f8c)if(F[k]<255)F[k]++;
  if(o.so)R(o.so,deco);const b=o.f8bb;for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++)if(i>=0&&j>=0&&i<M.w&&j<M.h)deco[j*M.w+i]=1}
 const P=new Uint8Array(n);for(let k=0;k<n;k++)P[k]=M.so[k]&&(prot[k]||!deco[k])?1:0;
 M.f8=F;M.f8dyn=dyn;M.soP=P;M.f8w=W8}
/* colisão do jogador: ladrilhos de estrutura + células da pegada */
function pushBox(e,r,x0,y0,x1,y1){const qx=cl(e.x,x0,x1),qy=cl(e.y,y0,y1),dx=e.x-qx,dy=e.y-qy,d=Math.hypot(dx,dy);if(d>=r)return;
 if(d>.01){e.x+=dx/d*(r-d);e.y+=dy/d*(r-d)}else{const ax=e.x-(x0+x1)/2,ay=e.y-(y0+y1)/2;if(Math.abs(ax)>Math.abs(ay))e.x=ax>0?x1+r:x0-r;else e.y=ay>0?y1+r:y0-r}}
function pushAll(e,r,M){const i0=Math.floor((e.x-r)/TL),i1=Math.floor((e.x+r)/TL),j0=Math.floor((e.y-r)/TL),j1=Math.floor((e.y+r)/TL);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const out=i<0||j<0||i>=M.w||j>=M.h,k=j*M.w+i;if(out||HSOLID.has(M.t[k])||M.soP[k])pushBox(e,r,i*TL,j*TL,i*TL+TL,j*TL+TL)}
 const W8=M.f8w,H8=M.h*CPT,a0=Math.floor((e.x-r)/CS),a1=Math.floor((e.x+r)/CS),b0=Math.floor((e.y-r)/CS),b1=Math.floor((e.y+r)/CS);
 for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){if(i<0||j<0||i>=W8||j>=H8)continue;const k=j*W8+i;let on=M.f8[k]>0;
  if(!on)for(const o of M.f8dyn)if(o.f8set.has(k)&&!hidden(o)){on=true;break}
  if(on)pushBox(e,r,i*CS,j*CS,i*CS+CS,j*CS+CS)}}
{const _tc=tileCollide;tileCollide=function(e,r,M){if(e!==player||!M||!M.f8||!M.soP)return _tc.apply(this,arguments);pushAll(e,r,M);pushAll(e,r,M)};NF.hubCollide=tileCollide}
/* a copa sobe uns 3 ladrilhos acima do tronco: conta estrada até 3 linhas acima */
function clearRoads(M){const R=ROAD();let n=0;for(let i=M.obj.length-1;i>=0;i--){const o=M.obj[i];if(o.k!=='tree')continue;const tx=o.tx!=null?o.tx:Math.floor(o.x/TL),ty=o.ty!=null?o.ty:Math.floor((o.y-4)/TL);
  if(tx<=0||ty<=0||tx>=M.w-1||ty>=M.h-1)continue;let near=false;for(let dy=-3;dy<=1&&!near;dy++)for(let dx=-1;dx<=1;dx++){const x=tx+dx,y=ty+dy;if(x<0||y<0||x>=M.w||y>=M.h)continue;if(R.has(M.t[y*M.w+x])){near=true;break}}
  for(const d of M.doors)if(Math.abs(d.x-tx)<=1&&ty>=d.y&&ty<=d.y+2)near=true;
  if(!near)continue;M.obj.splice(i,1);if(M.spots.tree){const j=M.spots.tree.indexOf(o);if(j>=0)M.spots.tree.splice(j,1)}
  if(!M.obj.some(q=>q.so&&tx>=q.so[0]&&tx<q.so[0]+q.so[2]&&ty>=q.so[1]&&ty<q.so[1]+q.so[3]))M.so[ty*M.w+tx]=0;n++}return n}
function stumps(M){for(const o of M.obj){if(o.k!=='tree'||o.v8s)continue;o.v8s=1;const d0=o.dr;o.dr=(c,q)=>{if(q.stump&&W8h()){hshadow(c,q.x,q.y-2,14,4,.28);v8img(c,'v8w','pf_stump',0,Math.round(q.x),Math.round(q.y),GP,{sm:false});return}d0(c,q)}}}
/* entra por último em todas as regiões: depois de todos os outros ajustes de mapa */
const HX={};
/* praça de Novo Jardim: ao entrar, world.js troca a fonte pela octogonal do Deco e afasta os bancos; fonte e bancos só são
   medidos depois da troca, já no lugar novo */
const PRACA=q=>q.nm==='fountain'||q.nm==='bench',TROCA=()=>W8h()&&!!ATL.v8w.dfount;
for(const id in HRG){const R=HRG[id];if(!R||!R.gen||R.v8hb)continue;R.v8hb=1;const g0=R.gen;R.gen=function(){const M=g0.apply(this,arguments);if(!M||!M.obj)return M;
  if(R.out)HX[id+'_arv']=safe(clearRoads,M);safe(stumps,M);HX[id]=safe(cover,M,id==='cidade'&&TROCA()?PRACA:null);safe(finalize,M);return M}}
NF.on('hub:enter',e=>{if(!e||e.id!=='cidade')return;const C=curC();if(!C)return;const M=C.M,o=M.obj.find(q=>q.nm==='fountain');if(!o||!o.v8f||o.v8c)return;o.v8c=1;
 const L=M.obj;M.obj=L.filter(PRACA);HX.praca=safe(cover,M);M.obj=L});
/* depois de todos os outros ajustes da entrada (troca da fonte, postes que saem da estrada): refaz a grade fina */
NF.on('hub:enter',()=>{const C=curC();if(C&&C.M&&C.M.obj)safe(finalize,C.M)});
NF.hit8={stats:()=>HX,cover,clearRoads,finalize};
}
