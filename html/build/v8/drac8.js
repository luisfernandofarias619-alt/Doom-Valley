/* ===== v8.6 · DRÁCULA EM PIXEL ART =====
   Sobra da coletânea de erros: "o vampiro está feio". Ele era o único chefe desenhado em vetor (curvas lisas e degradês)
   num jogo todo em pixel: rosto oval liso, gola de triângulo, capa de bolha. Agora é pixel art gerada por código, com
   pixels nítidos (64x48 de arte, 2 px de tela cada):
   cabelo com bico, orelhas pontudas, olhos em brasa, gravata branca, medalhão, terno escuro, gola alta e capa com forro
   vermelho e barra recortada que balança. Mesmos estados de antes: some na névoa (vis 0), névoa vermelha no chão,
   presas quando ataca, garras quando investe, clarão branco ao apanhar, forma de morcego e os morcegos em volta. */
{
const DW=64,DH=48,CX=32,CY=22,PX=2,DC={};
const PAL={capeD:'#0e050a',cape:'#22101a',capeL:'#3a1a28',linD:'#5a0c1e',lin:'#9c1238',linL:'#d0204e',suit:'#120a10',suitL:'#2a1a24',
 shirt:'#e2dad0',shirtD:'#a89f96',skinL:'#efe8dc',skin:'#d2c8bb',skinD:'#9f948a',hair:'#0b0610',hairL:'#2e2640',eye:'#ff1744',eyeD:'#8a0a20',
 brow:'#2a1420',mouth:'#4a0a14',fang:'#ffffff',gold:'#e0b04a',goldD:'#8a6420',gem:'#ff2b55',collar:'#0a0408',collarL:'#5a0c1e',claw:'#efe8dc'};
const lerp=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u));
const prof=(r,pts)=>{for(let i=1;i<pts.length;i++)if(r<=pts[i][0])return lerp(pts[i-1][1],pts[i][1],(r-pts[i-1][0])/(pts[i][0]-pts[i-1][0]));return pts[pts.length-1][1]};
function frame(ph,att,flash){const key=ph+'|'+att+'|'+flash;if(DC[key])return DC[key];
 const cv=document.createElement('canvas');cv.width=DW;cv.height=DH;const g=cv.getContext('2d'),P=(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=DW||y>=DH)return;g.fillStyle=col;g.fillRect(x,y,1,1)};
 const S=(dx,dy,col)=>P(CX+dx,CY+dy,col),SPAN=(dy,x0,x1,f)=>{for(let x=Math.round(x0);x<=Math.round(x1);x++)S(x,dy,f(x))};
 const spread=att?1.18:1,sway=[0,1,0,-1][ph];
 /* capa: barra recortada (dentes de 5 px) que corre com a fase */
 const hem=x=>18+((((x+30+ph*2)/5)|0)%2?2:5)+(Math.abs(x)>24?-1:0);
 const wOut=r=>prof(r,[[-13,7],[-6,16],[0,24],[5,29],[12,29],[18,28]])*spread;
 for(let r=-13;r<=24;r++){const w=wOut(Math.min(r,18));for(let x=-Math.round(w);x<=Math.round(w);x++){const xs=x-sway*(r>8?1:0);if(r>hem(xs))continue;
   const edge=Math.abs(x)>=Math.round(w)-1,fold=((x+40)%7===0)&&r>-4;S(x,r,flash?'#ffffff':edge?PAL.capeD:fold?PAL.capeL:PAL.cape)}}
 /* forro vermelho na abertura da frente */
 const bodyW=r=>prof(r,[[-9,11],[11,8]]),linW=r=>prof(r,[[-10,5],[0,12],[8,16],[20,15]])*(att?1.25:1);
 for(let r=-10;r<=22;r++){const b=r<=11?bodyW(r):2,l=linW(r);for(const sgn of[-1,1])for(let a=Math.round(b);a<=Math.round(l);a++){const x=sgn*a;const xs=x-sway*(r>8?1:0);if(r>hem(xs)-1)continue;
   const u=(a-b)/Math.max(1,l-b);S(x,r,flash?'#ffffff':u>.8?PAL.linL:u>.35?PAL.lin:PAL.linD)}}
 /* terno, lapelas, gravata e medalhão */
 for(let r=-9;r<=11;r++){const w=bodyW(r);SPAN(r,-w,w,x=>Math.abs(x)>=Math.round(w)-1||(Math.abs(x)===Math.round(lerp(3,6,(r+9)/8))&&r<0)?PAL.suitL:PAL.suit)}
 for(let r=-9;r<=-5;r++)SPAN(r,-2+(r>-7?1:0),2-(r>-7?1:0),x=>x>0?PAL.shirtD:PAL.shirt);
 for(const[dx,dy,c]of[[-1,-4,PAL.gold],[0,-4,PAL.gold],[1,-4,PAL.goldD],[-1,-3,PAL.gold],[0,-3,PAL.gem],[1,-3,PAL.goldD],[-1,-2,PAL.goldD],[0,-2,PAL.goldD],[1,-2,PAL.goldD]])S(dx,dy,c);
 /* gola alta atrás da cabeça */
 for(const sgn of[-1,1])for(let r=-19;r<=-9;r++){const t=(r+19)/10,inn=Math.round(lerp(12,5,t)),out=Math.round(lerp(12,11,t)+(t>.3?1:0));   // ponta na altura da testa, base larga nos ombros
  for(let a=inn;a<=out;a++)S(sgn*a,r,a===inn?PAL.collarL:PAL.collar)}
 /* cabeça: rosto com luz da esquerda, queixo sombreado, orelhas pontudas */
 const HW=[2,4,5,5,5,5,5,5,4,4,3,3,2];
 for(let i=0;i<HW.length;i++){const r=-20+i,w=HW[i];SPAN(r,-w,w,x=>i>=10?PAL.skinD:x>=w-1?PAL.skinD:x>1?PAL.skin:PAL.skinL)}
 for(const sgn of[-1,1]){S(sgn*6,-14,PAL.skin);S(sgn*6,-13,PAL.skinD);S(sgn*7,-15,PAL.skinD)}
 /* cabelo penteado para trás com bico de viúva */
 for(let r=-22;r<=-13;r++){const w=r<=-18?6:6;for(let x=-w;x<=w;x++){const a=Math.abs(x);let on=false;
   if(r<=-19)on=a<=(r===-22?3:r===-21?5:6);else if(r<=-16)on=a>=4||a===0||(r===-18&&a<=1);else on=a>=5;
   if(on)S(x,r,(x<-1&&r<=-20)?PAL.hairL:PAL.hair)}}
 /* sobrancelhas franzidas, olhos em brasa, boca e presas */
 for(const sgn of[-1,1]){S(sgn*2,-15,PAL.brow);S(sgn*3,-16,PAL.brow);S(sgn*4,-16,PAL.brow);S(sgn*2,-14,PAL.eyeD);S(sgn*3,-14,PAL.eye)}
 for(let x=-1;x<=1;x++)S(x,-10,PAL.mouth);if(att){S(-1,-9,PAL.fang);S(1,-9,PAL.fang)}
 return DC[key]=cv}
const BATU=['#.............#','##...........##','###..#####..###','####.#####.####','..###########..','....#.###.#....','.....#...#.....'];
const BATD=['.....#####.....','...#########...','.#############.','###.#######.###','#...#.###.#...#','.....#...#.....'];
const BC={};
function batSpr(up){const k=up?1:0;if(BC[k])return BC[k];const M=up?BATU:BATD,cv=document.createElement('canvas');cv.width=15;cv.height=M.length;const g=cv.getContext('2d');
 for(let y=0;y<M.length;y++)for(let x=0;x<15;x++)if(M[y][x]==='#'){g.fillStyle=y<2&&up?'#2a1020':'#1b0a12';g.fillRect(x,y,1,1)}
 g.fillStyle='#ff2b55';g.fillRect(6,up?3:2,1,1);g.fillRect(8,up?3:2,1,1);return BC[k]=cv}
function bat(c,x,y,s,flap){const im=batSpr(flap>0),w=15*s,h=im.height*s;c.drawImage(im,Math.round(x-w/2),Math.round(y-h/2),w,h)}
function drawDrac8(b,c){if(b.vis===0)return;const t=b.t,att=b.chg>0||b.ph>0;c.save();c.translate(Math.round(b.x),Math.round(b.y));c.scale(b.sc,b.sc);c.globalAlpha=b.al;c.shadowBlur=0;c.imageSmoothingEnabled=false;
 c.fillStyle='rgba(120,0,30,.22)';for(let i=0;i<3;i++){c.beginPath();c.ellipse(Math.sin(t*1.3+i)*14,50+i*3,46-i*8,9,0,0,7);c.fill()}   // névoa no chão
 if(b.bat>0){bat(c,0,0,3,Math.sin(t*22));for(let i=0;i<4;i++)bat(c,Math.cos(t*2+i*1.6)*58,Math.sin(t*2.6+i*1.6)*34,2,Math.sin(t*20+i));c.restore();return}
 const ph=Math.floor(t*6)%4,im=frame(ph,att?1:0,b.flash>0?1:0);c.drawImage(im,-CX*PX,-CY*PX,DW*PX,DH*PX);
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.35+.2*Math.sin(t*6);c.fillStyle='#ff1744';for(const sgn of[-1,1])c.fillRect(sgn*6-(sgn<0?2:0)-1,-30,4,4);c.restore();   // brilho dos olhos
 if(b.chg>0){c.fillStyle=PAL.claw;for(const sgn of[-1,1]){for(let i=0;i<10;i++)c.fillRect(Math.round(sgn*(20+i*2.4))-1,Math.round(-8-i)-1,2,2);for(let k=0;k<3;k++)for(let j=0;j<3;j++)c.fillRect(Math.round(sgn*(44+j*2+k))-1,Math.round(-18-j*2+k*5)-1,2,2)}}   // garras
 for(let i=0;i<3;i++)bat(c,Math.cos(t*1.7+i*2.1)*66,Math.sin(t*2.1+i*2.1)*40-8,2,Math.sin(t*16+i));
 c.restore()}
{const i=typeof bIdx==='function'?bIdx('dracula'):-1;if(i>=0)BD[i].draw=drawDrac8}
NF.drac8={frame};
}
