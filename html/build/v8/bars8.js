/* ===== v8.6 · BARRAS PRÓPRIAS DE RHINO, DRÁCULA E VESPERON =====
   Sobra da coletânea de erros: os três chefes antigos ainda usavam a barra padrão (traço fino com o nome). Cada um ganhou
   placa com a cara da arena, em pixel art desenhada por código:
   - Rhino (Complexo de Contenção): aço com faixas de perigo, rebites e preenchimento segmentado como blindagem.
   - Drácula (Cripta Carmesim): vinho com borda dourada, morcegos nas pontas e sangue escorrendo da barra.
   - Vesperon (Ruínas de Cinderfall): pedra de cinza com rachaduras em brasa, faíscas subindo e brilho correndo na barra.
   Todas mostram o rastro do dano recente, as marcas de fase com ícone e os avisos que a barra padrão já dava
   (vulnerável, forma de morcego, estamina e exaustão do Vesperon). */
{
const R8=(c,x,y,w,h,col)=>{if(w<=0||h<=0)return;c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const BMP=(c,rows,x,y,p,col)=>{for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++)if(rows[j][i]==='#')R8(c,x+i*p,y+j*p,p,p,col)};
const BAT=['#.......#','##.###.##','.#######.','..#.#.#..'],FLAME=['..#..','.##..','.###.','#####','#####','.###.'],FLAMEI=['.....','.....','..#..','.###.','.###.','.....'];
const hsh=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
/* rastro do dano: a parte perdida fica clara e some devagar, depois de meio segundo */
function ghost(b,k){const t=gameTime;if(b.b8g==null||k>b.b8g){b.b8g=k;b.b8k=k}if(k<b.b8k-1e-4){b.b8h=t+.5;b.b8k=k}const dt=Math.min(.1,Math.max(0,t-(b.b8t||t)));b.b8t=t;
 if(t>(b.b8h||0)&&b.b8g>k)b.b8g=Math.max(k,b.b8g-dt*.35);return b.b8g}
function title(c,txt,x,y,col){c.font="700 12px 'DVPixel',monospace";c.textAlign='center';c.fillStyle='#000';c.fillText(txt,x+1,y+1);c.fillText(txt,x,y+2);c.fillStyle=col;c.fillText(txt,x,y)}
function fill(c,x,y,w,h,k,g,stops,hl,gc){R8(c,x,y,w*g,h,gc);const gr=c.createLinearGradient(x,0,x+w,0);stops.forEach((s,i)=>gr.addColorStop(i/(stops.length-1),s));
 c.fillStyle=gr;c.fillRect(x,y,Math.round(w*k),h);R8(c,x,y,w*k,2,hl);R8(c,x,y+h-2,w*k,2,'rgba(0,0,0,.28)')}
function pulse(c,x,y,w,h,on){if(!on)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.2*Math.sin(gameTime*14);R8(c,x,y,w,h,'#ffffff');c.restore()}
const BAR8={
 rhino(c,b,x,y,w,h,k,g){const P=x-14,T=y-24,W=w+28,H=h+34;
  R8(c,P,T,W,H,'#14161b');R8(c,P,T,W,2,'#4a505c');R8(c,P,T+H-2,W,2,'#07080b');R8(c,P,T,2,H,'#2a2e36');R8(c,P+W-2,T,2,H,'#07080b');
  for(const cx of[P,P+W-12]){c.save();c.beginPath();c.rect(cx,T,12,H);c.clip();R8(c,cx,T,12,H,'#e8c547');for(let r=0;r<H;r+=2){const o=(r/2)%8;for(let s=-8;s<12;s+=8)R8(c,cx+s+o,T+r,4,2,'#16171a')}c.restore()}   // faixas de perigo
  for(let xx=P+18;xx<P+W-18;xx+=26){R8(c,xx,T+4,2,2,'#8a909c');R8(c,xx,T+H-6,2,2,'#5a606c')}   // rebites
  R8(c,x-2,y-2,w+4,h+4,'#2a2e36');R8(c,x,y,w,h,'#05060a');fill(c,x,y,w,h,k,g,['#a8142a','#ff3344','#ff7a3d'],'rgba(255,255,255,.3)','#ffc9a8');
  for(let xx=x+20;xx<x+w*k;xx+=20)R8(c,xx,y,2,h,'rgba(0,0,0,.32)');   // placas da blindagem
  pulse(c,x,y,w*k,h,b.vuln>1);
  for(const f of(b.bd.phs||[])){const px=x+w*f;R8(c,px-2,y-4,4,h+8,'#e8c547');R8(c,px-1,y-4,2,3,'#16171a');R8(c,px-1,y+h+1,2,3,'#16171a')}
  title(c,(b.name||b.bd.n)+(b.vuln>1?' · VULNERÁVEL':''),VW/2,y-9,'#f2e7d0')},
 dracula(c,b,x,y,w,h,k,g){const P=x-16,T=y-24,W=w+32,H=h+34;
  R8(c,P,T,W,H,'#12050a');R8(c,P,T,W,2,'#b08a3a');R8(c,P,T+H-2,W,2,'#5a4220');R8(c,P,T,2,H,'#8a6a2e');R8(c,P+W-2,T,2,H,'#5a4220');R8(c,P+4,T+4,W-8,1,'#3a0f18');R8(c,P+4,T+H-5,W-8,1,'#3a0f18');
  for(const[sx,dir]of[[P,1],[P+W,-1]])for(let i=0;i<4;i++)R8(c,dir>0?sx+2:sx-4-i*2,T-2-i*2,2+i*2,2,'#b08a3a');   // pontas góticas
  BMP(c,BAT,P+8,T+6,2,'#7a1a2a');BMP(c,BAT,P+W-26,T+6,2,'#7a1a2a');   // morcegos nas pontas
  R8(c,x-2,y-2,w+4,h+4,'#3a0f18');R8(c,x,y,w,h,'#0a0205');fill(c,x,y,w,h,k,g,['#4a0010','#b0102a','#ff2b55'],'rgba(255,190,200,.28)','#ffb3c4');
  for(let i=0;i<11;i++){const fx=Math.round(hsh(i)*w/2)*2;if(fx>w*k-4)continue;const L=4+Math.round((Math.sin(gameTime*1.3+i*2.3)*.5+.5)*8);R8(c,x+fx,y+h-2,2,L,'#c0142e');R8(c,x+fx,y+h-2+L,2,2,'#7a0a1c');R8(c,x+fx,y+h-2,1,L,'#ff5a70')}   // sangue escorrendo da barra
  pulse(c,x,y,w*k,h,b.vuln>1);
  for(const f of(b.bd.phs||[.66,.33])){const px=x+w*f;R8(c,px-1,y-2,2,h+4,'#b08a3a');BMP(c,BAT,px-9,y-12,2,'#d8b060')}
  title(c,(b.name||b.bd.n)+(b.bat>0?' · FORMA DE MORCEGO':'')+(b.vuln>1?' · VULNERÁVEL':''),VW/2,y-10,'#ffd8dc')},
 vesperon(c,b,x,y,w,h,k,g){const st=b.stm!==undefined,P=x-14,T=y-24,W=w+28,H=h+34+(st?8:0),t=gameTime;
  R8(c,P,T,W,H,'#16110d');R8(c,P,T,W,2,'#5a3a20');R8(c,P,T+H-2,W,2,'#0a0705');R8(c,P,T,2,H,'#3a2614');R8(c,P+W-2,T,2,H,'#0a0705');
  c.save();c.globalAlpha=.55+.35*Math.sin(t*3);for(let i=0;i<7;i++){const cx=P+8+hsh(i+3)*(W-16),cy=i%2?T+2:T+H-4;for(let s=0;s<4;s++)R8(c,cx+s*2,cy+((s+i)%2?-2:0)*(i%2?-1:1),2,2,'#ff9a3d')}c.restore();   // rachaduras em brasa
  for(let i=0;i<12;i++){const ph=(t*18+i*23)%26,ex=P+6+hsh(i)*(W-12),ey=T-ph;c.save();c.globalAlpha=Math.max(0,1-ph/26);R8(c,ex+Math.sin(t*2+i)*2,ey,2,2,i%3?'#ffb05a':'#ffe08a');c.restore()}   // faíscas
  R8(c,x-2,y-2,w+4,h+4,'#3a2614');R8(c,x,y,w,h,'#0a0705');fill(c,x,y,w,h,k,g,['#c2410c','#ff7a1a','#ffd27a'],'rgba(255,248,220,.35)','#fff0c8');
  const sx=(t*70)%(w+60)-30;c.save();c.beginPath();c.rect(x,y,Math.round(w*k),h);c.clip();c.globalCompositeOperation='lighter';c.globalAlpha=.35;R8(c,x+sx,y,10,h,'#fff2c0');R8(c,x+sx+12,y,4,h,'#fff2c0');c.restore();   // brilho correndo
  pulse(c,x,y,w*k,h,b.vuln>1);
  for(const f of(b.bd.phs||[])){const px=x+w*f;R8(c,px-1,y-2,2,h+4,'rgba(0,0,0,.75)');BMP(c,FLAME,px-5,y-15,2,'#ff7a1a');BMP(c,FLAMEI,px-5,y-15,2,'#ffe08a')}
  if(st){R8(c,x,y+h+5,w,4,'#0a0705');R8(c,x,y+h+5,w*cl(b.stm/100,0,1),4,b.exh>0?'#ff9a3d':'#ffe08a')}
  title(c,(b.name||b.bd.n)+(b.exh>0?' · EXAUSTO':'')+(b.vuln>1?' · VULNERÁVEL':''),VW/2,y-9,'#ffe9c8')}};
{const _bb=NF.bossBar;NF.bossBar=(c,b)=>{const id=b&&b.bd&&b.bd.id,S=id&&BAR8[id];if(!S)return _bb(c,b);
 const w=Math.round(Math.min(360,VW*.44)/2)*2,h=10,x=Math.round((VW-w)/2),y=Math.round(VH-34),k=cl(b.hp/b.maxHp,0,1),g=ghost(b,k);
 c.save();c.imageSmoothingEnabled=false;c.globalAlpha=1;S(c,b,x,y,w,h,k,g);c.restore();return true}}
NF.bars8=()=>Object.keys(BAR8);
}
