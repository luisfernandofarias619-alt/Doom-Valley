/* ===== v8.5 · HITBOXES PELO DESENHO, ÁRVORES FORA DO CAMINHO, TOCOS =====
   Pedido do criador (prints): o Nick entrava em camas, mesas, cadeiras, estantes, fogão, balde e carrinho; subia na borda da
   fonte; árvores no meio das estradas (cidade, praia, bosque); tocos das árvores cortadas pareciam sprites quebrados.
   - Colisão medida pelo desenho: quando um mapa é gerado, cada móvel, adereço e enfeite de chão é desenhado num canvas fora
     da tela; os ladrilhos cobertos pelos 70% de baixo do desenho (onde o objeto toca o chão) viram sólidos. Conta a partir de 80 px
     cobertos com pelo menos 8 px de largura e 12 de altura: pé de cadeira conta, beirada de 2 px de estante não. A colisão antiga continua; só soma. Portas, a frente das portas e os lugares dos moradores e das interações nunca fecham.
   - Árvores a até um ladrilho de estrada, trilha, ponte ou areia de passagem saem do mapa (menos as da borda).
   - Árvore cortada vira um toco do Pixel Farm, no tamanho certo. */
{
const W8h=()=>!!(ATL.v8w&&atl('v8w'));
const ROAD=()=>new Set([TK.PA,TK.ST,TK.WD]);
let HCV=null;
function cover(M,skip){const W=M.w*TL,H=M.h*TL;if(!HCV)HCV=document.createElement('canvas');if(HCV.width!==W||HCV.height!==H){HCV.width=W;HCV.height=H}const g=HCV.getContext('2d');
 const keep=new Set(),K=(x,y)=>{if(x>=0&&y>=0&&x<M.w&&y<M.h)keep.add(y*M.w+x)};
 for(const d of M.doors){K(d.x,d.y);K(d.x,d.y-1);K(d.x,d.y+1)}
 for(const e of M.exits)for(let j=e[1];j<e[1]+e[3];j++)for(let i=e[0];i<e[0]+e[2];i++){K(i,j);K(i+1,j);K(i-1,j);K(i,j+1);K(i,j-1)}
 for(const k in M.spots){const v=M.spots[k];if(!Array.isArray(v))continue;if(v.length>=2&&typeof v[0]==='number'&&typeof v[1]==='number')K(v[0],v[1]);else for(const s of v)if(Array.isArray(s)&&typeof s[0]==='number'&&typeof s[1]==='number')K(s[0],s[1])}
 const add=new Set();
 for(const o of M.obj){if(!o||!o.dr||o.hide||o.so===null||(skip&&skip(o)))continue;const kd=o.k;if(!(kd==='furn'||kd==='prop'||(kd==='deco'&&(o.yo==null||o.yo>-30))))continue;if(o.nm==='lamp'||o.nm==='pier'||o.nm==='boat'||o.nm==='grate'||o.nm==='manhole')continue;   // tapete e quadro de parede (yo bem negativo) não entram
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;try{o.dr(g,o)}catch(e){continue}
  const bx0=Math.max(0,Math.floor(o.x-192)),by0=Math.max(0,Math.floor(o.y-224)),bw=Math.min(W-bx0,384),bh=Math.min(H-by0,288);if(bw<=0||bh<=0)continue;
  const d=g.getImageData(bx0,by0,bw,bh).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)if(d[(y*bw+x)*4+3]>120){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)continue;const top=o.nm==='fountain'?y0+6:Math.max(y0,y1-Math.max(24,(y1-y0)*.7));   // a fonte é baixa e larga: a base inteira é chão ocupado
  for(let r=Math.floor((by0+top)/TL);r<=Math.floor((by0+y1)/TL);r++)for(let c=Math.floor((bx0+x0)/TL);c<=Math.floor((bx0+x1)/TL);c++){if(c<0||r<0||c>=M.w||r>=M.h)continue;const k=r*M.w+c;if(keep.has(k)||M.so[k])continue;
   let n=0,qx0=1e9,qx1=-1,qy0=1e9,qy1=-1;const ya=Math.max(r*TL,by0+top),yb=Math.min(r*TL+TL,by0+y1+1),xa=Math.max(c*TL,bx0+x0),xb=Math.min(c*TL+TL,bx0+x1+1);
   for(let y=ya;y<yb;y++)for(let x=xa;x<xb;x++)if(d[((y-by0)*bw+(x-bx0))*4+3]>120){n++;if(x<qx0)qx0=x;if(x>qx1)qx1=x;if(y<qy0)qy0=y;if(y>qy1)qy1=y}
   if(n>=80&&qx1-qx0>=7&&qy1-qy0>=11)add.add(k)}}   // pé de cadeira fino também conta; sobra de 2 px na borda não
 for(const k of add){const t=M.t[k];if(!HSOLID.has(t))M.so[k]=1}return add.size}
/* a copa sobe uns 3 ladrilhos acima do tronco: conta estrada até 3 linhas acima */
function clearRoads(M){const R=ROAD();let n=0;for(let i=M.obj.length-1;i>=0;i--){const o=M.obj[i];if(o.k!=='tree')continue;const tx=o.tx!=null?o.tx:Math.floor(o.x/TL),ty=o.ty!=null?o.ty:Math.floor((o.y-4)/TL);
  if(tx<=0||ty<=0||tx>=M.w-1||ty>=M.h-1)continue;let near=false;for(let dy=-3;dy<=1&&!near;dy++)for(let dx=-1;dx<=1;dx++){const x=tx+dx,y=ty+dy;if(x<0||y<0||x>=M.w||y>=M.h)continue;if(R.has(M.t[y*M.w+x])){near=true;break}}
  for(const d of M.doors)if(Math.abs(d.x-tx)<=1&&ty>=d.y&&ty<=d.y+2)near=true;
  if(!near)continue;M.obj.splice(i,1);if(M.spots.tree){const j=M.spots.tree.indexOf(o);if(j>=0)M.spots.tree.splice(j,1)}
  if(!M.obj.some(q=>q.so&&tx>=q.so[0]&&tx<q.so[0]+q.so[2]&&ty>=q.so[1]&&ty<q.so[1]+q.so[3]))M.so[ty*M.w+tx]=0;n++}return n}
function stumps(M){for(const o of M.obj){if(o.k!=='tree'||o.v8s)continue;o.v8s=1;const d0=o.dr;o.dr=(c,q)=>{if(q.stump&&W8h()){hshadow(c,q.x,q.y-2,14,4,.28);v8img(c,'v8w','pf_stump',0,Math.round(q.x),Math.round(q.y),GP,{sm:false});return}d0(c,q)}}}
/* entra por último em todas as regiões: depois de todos os outros ajustes de mapa */
const HX={};
/* praça de Novo Jardim: ao entrar, world.js troca a fonte pela octogonal do Deco e afasta os bancos. Medir antes deixava sólidos
   órfãos onde os bancos estavam; com a troca pendente, fonte e bancos só são medidos depois dela, já no lugar novo */
const PRACA=q=>q.nm==='fountain'||q.nm==='bench',TROCA=()=>W8h()&&!!ATL.v8w.dfount;
for(const id in HRG){const R=HRG[id];if(!R||!R.gen||R.v8hb)continue;R.v8hb=1;const g0=R.gen;R.gen=function(){const M=g0.apply(this,arguments);if(!M||!M.obj)return M;
  if(R.out)HX[id+'_arv']=safe(clearRoads,M);safe(stumps,M);HX[id]=safe(cover,M,id==='cidade'&&TROCA()?PRACA:null);return M}}
NF.on('hub:enter',e=>{if(!e||e.id!=='cidade')return;const C=curC();if(!C)return;const M=C.M,o=M.obj.find(q=>q.nm==='fountain');if(!o||!o.v8f||o.v8c)return;o.v8c=1;
 const L=M.obj;M.obj=L.filter(PRACA);HX.praca=safe(cover,M);M.obj=L});
NF.hit8={stats:()=>HX,cover,clearRoads};
}
