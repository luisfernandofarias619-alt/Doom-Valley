/* ===== v8.7 · OSSUÁRIO DE GELO: KAR E KOR -> GLACIA -> OSSARION (três chefes numa luta só) =====
   Ficha do criador (frost.zip: boss3.txt + ideias.txt, o trio combinado). Arte: "Frostmere Depths", de domecore (uso em
   jogos comerciais e modificação liberados no README do pacote): Hollow Queen = GLACIA, Frozen Warden = OSSARION (a morte
   dele, tocada ao contrário, é ele se remontando do gelo), Snow Sprite = bichinhos; parede de gelo, piso escorregadio,
   correntes, braseiros, pingentes, estátuas, lápides, prateleira e ossos do mesmo pacote. KAR e KOR = Frost Guardian
   (chierit, CC-BY 4.0) com troca de paleta (KAR azul-escuro, KOR quase branco). Piso: lajes do Cainos tingidas de gelo.
   Fase 0 · Guardiões: GLACIA no altar com escudo (só passa 10% do dano). KAR, lento: Pisão Muralha (o pé sobe e o chão
     racha; ergue uma parede de gelo na frente dela) e Varredura em quem fica atrás dele. Bater no KAR com o pé levantado
     cancela o pisão: ele cai de joelhos 1 s. KOR, rápido: Dash Rastro (inclina, o gelo do chão brilha; deixa piso
     escorregadio que atrasa o Nick) e Mordida de perto. Matar um enfurece o outro por 5 s.
     Matou KAR primeiro: GLACIA perde o escudo e fica mais rápida. Matou KOR primeiro: ela fica lenta, mas segura metade
     do dano por mais tempo.
   Fase 1 · Sacerdotisa: Giro do Cajado (anel até 260 px + 8 lascas em espiral), Chuva de Lascas (12, a sombra cresce
     antes), Sopro Escudo abaixo de 40% (muro que segura tiro por 3 s). Depois de 3 golpes ela cansa (2,2 s de janela).
   Fase 2 · OSSARION: ela cai, o selo quebra, 1 s de silêncio, o chão congela e ele se remonta. Com armadura não apanha.
     Via A: os 3 pilares de gelo (3 golpes cada) caem em cima dele (-1/3 e atordoa 0,8 s), mas cada queda solta a
     Ressonância Óssea, que só não pega quem está atrás de um pilar inteiro. Via B: cada 4 bichinhos mortos deixam uma
     lasca; com 3 lascas perto dele o Nick arremessa no peito (-1/3). Armadura zerada: 5 s de joelhos, aí apanha; depois
     levanta e a armadura volta. Machado Tremor em quem chega perto; invoca 4 bichinhos a cada 6 s.
   Fica para depois (lista do que não foi feito): as evoluções permanentes da ficha (Guarda de Ossos, Lasca Fria, Coro dos
   Guardiões, Passo do Dueto...), a trilha adaptativa e as dificuldades fácil/difícil/pesadelo próprias do trio. */
{
const AW=1400,AH=1000,GQS=1.3,GTS=1.12,OWS=3.1,SPS=.3;   // os três sprites olham para a esquerda no original
const ALT={x:700,y:236},SEAL={x:700,y:540},CHD={x:700,y:560,h:210};
const PILES=[[150,222],[1250,222],[150,880],[1250,880]],PIL0=[[410,480],[990,480],[700,820]];
const G3={death:null,pend:null,sub:null};
const partOK=()=>S.particles!==false;   // S aqui é o das opções do jogo
const isG=()=>!!(ARN.cur&&ARN.cur.id==='geleira_a'&&ARN.cur.g3);
const okG=()=>!!(ATL.v8gl&&atl('v8gl')),nG=a=>v8n('v8gl',a)||1,nF=a=>v8n('v8b2',a)||1;
const snd=f=>{try{V8S[f]()}catch(e){}};
const say=(txt,who)=>{G3.sub={txt,who:who||'GLACIA',t:0,T:3.4}};
const look=(x,y,h,a)=>{try{CAM.look={x,y,t:0,a:a||.5,h:h||1,d:.5}}catch(e){}};
const dpsN=()=>Math.max(20,(player.damage||20)*(player.projectiles||1)/(Math.max(80,player.attackSpeed||400)/1000));
const bh=()=>(NF.cfg&&NF.cfg.bossHp)||1;
const hurt=d=>{if(player.isDashing||player.iv>0)return;takeDamage(d*((NF.cfg&&NF.cfg.bossDmg)||1),'melee')};
const gi=k=>enemies.find(e=>e.k3===k&&e.hp>0);
const crit=()=>enemies.filter(e=>e.cr3&&e.hp>0);
const inRot=(px,py,x,y,a,len,w)=>{const dx=px-x,dy=py-y,u=dx*Math.cos(a)+dy*Math.sin(a),v=-dx*Math.sin(a)+dy*Math.cos(a);return u>=-12&&u<=len+player.radius*.5&&Math.abs(v)<=w/2+player.radius*.5};
const segC=(x1,y1,x2,y2,cx,cy,r)=>{const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((cx-x1)*dx+(cy-y1)*dy)/l));return Math.hypot(x1+dx*t-cx,y1+dy*t-cy)<r};

/* ---------------- troca de paleta dos gigantes (feita uma vez por quadro e guardada) ---------------- */
const RAMP={kar:['#060c20','#0e1c44','#183470','#24519e','#3f77cc','#79a9e8','#c4ddff'],kor:['#29323e','#526276','#8394aa','#b3c5d6','#d9e7f1','#f2f8fc','#ffffff']};
const TC={};
function g3Tint(anim,i,rk){const L=ATL.v8b2&&ATL.v8b2[anim],im=atl('v8b2');if(!L||!im)return null;i=((Math.floor(i)%L.length)+L.length)%L.length;const key=rk+anim+i;if(TC[key])return TC[key];
 const f=L[i],cv=document.createElement('canvas');cv.width=f[2];cv.height=f[3];const g=cv.getContext('2d');g.drawImage(im,f[0],f[1],f[2],f[3],0,0,f[2],f[3]);
 try{const D=g.getImageData(0,0,f[2],f[3]),d=D.data,P=RAMP[rk].map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]),n=P.length-1;
  for(let k=0;k<d.length;k+=4){if(!d[k+3])continue;const l=Math.min(1,(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/228)*n,j=Math.min(n-1,l|0),u=l-j,a=P[j],b=P[j+1];d[k]=a[0]+(b[0]-a[0])*u;d[k+1]=a[1]+(b[1]-a[1])*u;d[k+2]=a[2]+(b[2]-a[2])*u}
  g.putImageData(D,0,0)}catch(e){}
 return TC[key]={cv,ax:f[4],ay:f[5]}}
function g3GiantImg(c,an,i,x,y,s,fx,rk,o){const T=g3Tint(an,i,rk);o=o||{};if(!T)return v8img(c,'v8b2',an,i,x,y,s,{sm:false,fx,al:o.al});c.save();c.imageSmoothingEnabled=false;if(o.al!==undefined)c.globalAlpha*=o.al;if(o.add)c.globalCompositeOperation='lighter';
 c.translate(Math.round(x),Math.round(y));if(o.rot)c.rotate(o.rot);c.scale(s*(fx<0?-1:1),s*(o.sy||1));c.drawImage(T.cv,-T.ax,-T.ay);c.restore();return true}

/* ---------------- lasca (projétil e chuva): pixel art pronta uma vez ---------------- */
let SHC=null;
function g3ShardCv(){if(SHC)return SHC;const rows=['...w...','..wwc..','..wcb..','.wccb..','.wccbd.','.wcccb.','wcccbbd','wccccbd','.wcccb.','.wccbd.','..wcb..','..wcb..','..cbd..','...b...','...d...'],C={w:'#ffffff',c:'#c9f1ff',b:'#6cbbe0',d:'#2f6f9c'};
 const cv=document.createElement('canvas');cv.width=7;cv.height=15;const g=cv.getContext('2d');rows.forEach((r,y)=>{for(let x=0;x<7;x++){const k=r[x];if(C[k]){g.fillStyle=C[k];g.fillRect(x,y,1,1)}}});return SHC=cv}
function g3Shard(c,x,y,a,s,al){const cv=g3ShardCv();c.save();c.imageSmoothingEnabled=false;c.globalAlpha*=al===undefined?1:al;c.translate(Math.round(x),Math.round(y));c.rotate(a+Math.PI/2);c.scale(s,s);c.drawImage(cv,-3.5,-7.5);c.restore()}
function g3Bolt(x,y,a,sp,dmg){const p=pBolt(x,y,a,sp,'#bff0ff',dmg,7);p.v8=1;p.foe8=1;p.a3=a;p.tr=[];p.draw=function(){const c=ctx;this.tr.push([this.x,this.y]);if(this.tr.length>5)this.tr.shift();
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<this.tr.length;i++){const q=this.tr[i];c.globalAlpha=.08+.07*i;c.fillStyle='#7fd8ff';c.fillRect(Math.round(q[0])-2,Math.round(q[1])-2,4,4)}
  c.globalAlpha=.35;c.fillStyle=RG(c,this.x,this.y,1,16,'#9fe6ff','#9fe6ff00');c.fillRect(this.x-16,this.y-16,32,32);c.restore();g3Shard(c,this.x,this.y,this.a3,2)};return p}

/* ---------------- pilar de gelo com ossos dentro (desenhado uma vez) ---------------- */
let PLC=null;
function g3PillarCv(){if(PLC)return PLC;const W=30,H=76,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 for(let y=4;y<H-6;y++){const w=11+Math.round(Math.sin(y*.21)*1.5)+(y>H-18?3:0),x0=15-w;for(let x=x0;x<15+w;x++){const u=(x-x0)/(2*w),e=u<.14||u>.86;R(x,y,1,1,e?'#4f8fb8':u<.35?'#bfe9fb':u<.6?'#8ccbea':'#5fa3cc')}}
 R(6,0,18,5,'#dff6ff');R(8,0,14,2,'#ffffff');for(const[x,h]of[[8,7],[13,10],[19,6],[22,8]])R(x,4,2,h,'#cfefff');
 const bone=(x,y,l,v)=>{if(v){R(x,y,2,l,'#d8d4c8');R(x-1,y-1,4,2,'#ece8dc');R(x-1,y+l-1,4,2,'#ece8dc')}else{R(x,y,l,2,'#d8d4c8');R(x-1,y-1,2,4,'#ece8dc');R(x+l-1,y-1,2,4,'#ece8dc')}};
 g.globalAlpha=.75;R(11,16,8,7,'#e6e1d4');R(12,18,2,2,'#1c2430');R(16,18,2,2,'#1c2430');R(13,22,4,2,'#cfc9bb');bone(8,30,12,0);bone(14,36,14,1);bone(9,46,11,0);bone(18,50,9,1);R(10,58,6,5,'#d8d4c8');R(11,59,1,1,'#1c2430');g.globalAlpha=1;
 for(let y=8;y<H-10;y+=3){if(fH(3,y,7)<.4)R(7+((fH(y,2,9)*4)|0),y,1,2,'#ffffff')}
 R(1,H-8,28,8,'#e8f4fa');R(0,H-5,30,5,'#c4d8e4');R(3,H-9,8,2,'#ffffff');R(18,H-9,9,2,'#ffffff');return PLC=cv}

/* ---------------- arena: ossuário redondo, altar ao norte, selo no centro, lustre de ossos ---------------- */
function g3Build(A){A.t=TL;G3.death=null;G3.pend=null;G3.sub=null;
 A.g3={t:0,ph:0,walls:[],pillars:[],shards:[],fx:[],pend:[],trail:[],carry:0,kills:0,first:null,frz:0,cut:0,ch:{a:0,v:0},sn:[],res:0,mod:null};
 for(let i=0;i<46;i++)A.g3.sn.push({x:rd()*AW,y:rd()*AH,v:20+rd()*30,s:rd()<.3?2:1,p:rd()*9});
 A.g3cv=null;g3Bg(A);
 A.obj=A.obj||[];A.obj.length=0;
 A.obj.push({k:'wall3',x:AW/2,y:56,hw:AW/2,hh:66,solid:1});   // parede norte com as prateleiras de ossos
 for(const[x,y]of PILES)A.obj.push({k:'pile3',x,y:y+8,r:50,solid:1});   // montes de bichinhos nos cantos (arredondam a sala)
 for(const[x,y]of[[352,262],[1048,262],[262,700],[1138,700]])A.obj.push({k:'brz3',x,y,r:18,solid:1});
 A.obj.push({k:'alt3',x:ALT.x,y:ALT.y-42,hw:118,hh:20,solid:1});   // degraus do altar (ela fica na beirada)
 for(const x of[ALT.x-176,ALT.x+176])A.obj.push({k:'stt3',x,y:ALT.y-20,r:22,solid:1});
 for(const[x,y]of PIL0){const o={k:'pil3',x,y,r:24,solid:1,brk:1,hp:1e9,hits:0,fl:0,fall:null,bl:0};A.obj.push(o);A.g3.pillars.push(o)}
 ARN.near=A.obj}
function g3Bg(A){const W=AW/2,H=AH/2,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),rn=arRng(8807),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 const cn=!!(ATL.v8cn&&atl('v8cn')&&ATL.v8cn.cn_slab);A.g3ok=(cn?1:0)+(okG()?2:0);
 R(0,0,W,H,'#0a121a');
 if(cn){const L=ATL.v8cn.cn_slab,im=atl('v8cn'),f=L[0];for(let y=0;y<H;y+=f[3])for(let x=0;x<W;x+=f[2]){g.save();g.translate(x+f[2]/2,y+f[3]/2);g.scale(rn()<.5?-1:1,rn()<.5?-1:1);g.drawImage(im,f[0],f[1],f[2],f[3],-f[2]/2,-f[3]/2,f[2],f[3]);g.restore()}}
 else for(let y=0;y<H;y+=24)for(let x=0;x<W;x+=24){R(x+1,y+1,22,22,['#5a5a5a','#666','#525252','#707070'][(fH(x,y,5)*4)|0]);R(x+1,y+1,22,1,'#8a8a8a')}
 try{const D=g.getImageData(0,0,W,H),d=D.data,P=[[7,14,22],[12,24,36],[18,36,52],[27,52,72],[40,72,96],[58,96,122],[86,128,152],[132,172,194]],n=P.length-1;
  for(let k=0;k<d.length;k+=4){const l=Math.min(1,(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/190)*n,j=Math.min(n-1,l|0),u=l-j,a=P[j],b=P[j+1];d[k]=a[0]+(b[0]-a[0])*u;d[k+1]=a[1]+(b[1]-a[1])*u;d[k+2]=a[2]+(b[2]-a[2])*u;d[k+3]=255}g.putImageData(D,0,0)}catch(e){}
 /* geada e neve acumulada */
 for(let k=0;k<70;k++){const x=rn()*W,y=70+rn()*(H-80);g.globalAlpha=.06+rn()*.08;g.fillStyle='#dff4ff';g.beginPath();g.ellipse(x,y,8+rn()*30,3+rn()*10,0,0,PI2);g.fill()}g.globalAlpha=1;
 for(let x=0;x<W;x++){const h=4+Math.round(3*Math.sin(x*.07)+2*Math.sin(x*.23));R(x,62,1,h,'#c9dde8');R(x,62,1,1,'#eef8fc')}
 for(let y=62;y<H;y++){const w=3+Math.round(2*Math.sin(y*.11));R(14,y,w,1,'#b8ccd8');R(W-14-w,y,w,1,'#b8ccd8')}
 for(let k=0;k<40;k++){let x=30+rn()*(W-60),y=80+rn()*(H-100);for(let s=0;s<16;s++){const nx=x+((rn()*3|0)-1),ny=y+((rn()*3|0)-1);R(nx,ny,1,1,s%4?'#5a87a6':'#9fc6dc');x=nx;y=ny}}
 /* parede norte: pedra, nichos com crânios e prateleiras de ossos (o "arquivo") */
 for(let y=0;y<62;y++)for(let x=0;x<W;x+=1){const b=((y/9|0)%2?(x+5):x)%18,h=fH(x>>3,y>>3,4);R(x,y,1,1,(y%9===0||b===0)?'#0c141c':h<.3?'#22313f':h<.7?'#273848':'#2d4152')}
 const skull=(x,y)=>{R(x,y,5,4,'#d8d4c8');R(x+1,y+4,3,1,'#bdb8aa');R(x+1,y+1,1,1,'#141018');R(x+3,y+1,1,1,'#141018');R(x,y,5,1,'#efece2')};
 const bone=(x,y)=>{R(x,y,7,1,'#c8c2b4');R(x-1,y-1,2,1,'#e0dccf');R(x+6,y-1,2,1,'#e0dccf');R(x-1,y+1,2,1,'#a8a294');R(x+6,y+1,2,1,'#a8a294')};
 for(let x=14;x<W-30;x+=34){if(Math.abs(x+12-W/2)<70)continue;R(x,12,24,30,'#070b10');R(x,12,24,2,'#03060a');for(let k=0;k<4;k++)fH(x,k,3)<.65?skull(x+2+k*5,32-(k%2)*9):bone(x+3+k*4,36-(k%2)*10);R(x-2,42,28,3,'#3a3046');R(x-2,42,28,1,'#54465e');R(x-2,45,28,1,'#18121c')}
 /* paredes do lado e de baixo */
 for(let y=62;y<H;y++){for(let x=0;x<14;x++)R(x,y,1,1,fH(x>>2,y>>3,6)<.5?'#1a2733':'#1f2e3c');for(let x=W-14;x<W;x++)R(x,y,1,1,fH(x>>2,y>>3,6)<.5?'#1a2733':'#1f2e3c')}R(13,62,1,H-62,'#3b5568');R(W-14,62,1,H-62,'#3b5568');
 for(let x=0;x<W;x++){R(x,H-10,1,10,fH(x>>3,1,8)<.5?'#16222c':'#1b2934');R(x,H-11,1,1,'#3b5568')}
 /* altar de GLACIA: dois degraus, tapete de geada e um círculo de runas atrás */
 const ax=ALT.x/2,ay=ALT.y/2;R(ax-66,ay-38,132,22,'#2b3e4f');R(ax-66,ay-38,132,2,'#4d6a80');R(ax-58,ay-30,116,16,'#34495c');R(ax-58,ay-30,116,1,'#5d7c92');R(ax-66,ay-17,132,2,'#121c25');
 g.globalAlpha=.5;R(ax-14,ay-16,28,40,'#9fc6dc');g.globalAlpha=1;for(let k=0;k<20;k++)R(ax-14+rn()*28,ay-16+rn()*40,1,1,'#eaf6fc');
 /* sombra do lustre no chão */
 g.globalAlpha=.22;g.fillStyle='#000';g.beginPath();g.ellipse(CHD.x/2,CHD.y/2,46,13,0,0,PI2);g.fill();g.globalAlpha=1;
 /* montes de ossos dos cantos */
 for(const[px,py]of PILES){const x=px/2,y=py/2;g.fillStyle='#16222c';g.beginPath();g.ellipse(x,y+5,30,12,0,0,PI2);g.fill();for(let k=0;k<16;k++){const a=rn()*PI2,r=rn()*20;skull(x+Math.cos(a)*r-2,y+Math.sin(a)*r*.45-3)}for(let k=0;k<8;k++)bone(x-12+rn()*20,y+rn()*7-2)}
 /* lápides, prateleira de armas, barris e caixotes junto das paredes */
 if(okG()){const P=(n,x,y,s)=>v8img(g,'v8gl',n,0,x,y,s,{sm:false});for(const[x,y]of[[40,120],[44,170],[W-40,122],[W-44,172],[60,300],[W-60,300]])P('grave',x,y,.42);
  P('rack',96,70,.5);P('rack',W-96,70,.5);P('barrel',30,240,.5);P('crate',W-32,236,.55);P('barrel',W-30,420,.5);P('crate',32,430,.5)}
 A.g3cv=cv}
function g3Draw(c,A){const M=A.g3;if(!M)return;if(!A.g3cv||(A.g3ok!==3&&(ATL.v8cn&&atl('v8cn'))&&okG()))g3Bg(A);c.save();c.imageSmoothingEnabled=false;c.drawImage(A.g3cv,0,0,AW,AH);const t=M.t;
 /* selo no centro: runas acesas enquanto ela segura (fases 0 e 1); rachado depois */
 const sx=SEAL.x,sy=SEAL.y,on=M.ph<2&&!M.cut;c.save();c.translate(sx,sy);c.scale(1,.42);c.lineWidth=3;
 c.strokeStyle=on?'rgba(150,225,255,'+(.45+.2*Math.sin(t*3))+')':'rgba(120,150,170,.5)';c.beginPath();c.arc(0,0,118,0,PI2);c.stroke();c.beginPath();c.arc(0,0,92,0,PI2);c.stroke();
 for(let i=0;i<12;i++){const a=i/12*PI2+(on?t*.25:0),x=Math.cos(a)*105,y=Math.sin(a)*105;c.fillStyle=on?'#bff0ff':'#6a8090';c.fillRect(x-3,y-6,6,12);c.fillRect(x-6,y-2,12,4)}
 if(!on){c.strokeStyle='#dff6ff';c.lineWidth=2;for(let i=0;i<7;i++){const a=i*.9;c.beginPath();c.moveTo(Math.cos(a)*20,Math.sin(a)*20);c.lineTo(Math.cos(a+.2)*70,Math.sin(a+.2)*70);c.lineTo(Math.cos(a-.1)*118,Math.sin(a-.1)*118);c.stroke()}}
 c.restore();
 if(on){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16+.06*Math.sin(t*3);c.fillStyle=RG(c,sx,sy,10,150,'#7fd8ff','#7fd8ff00');c.fillRect(sx-150,sy-90,300,180);c.restore()}
 /* ossos do OSSARION espalhados no selo (somem quando ele se remonta) */
 if(okG()&&M.ph<2){const al=M.ph===1&&M.rem?Math.max(0,1-M.rem):1;if(al>0)for(const[dx,dy,s,f]of[[-40,-6,.6,1],[34,4,.55,-1],[0,16,.5,1],[-8,-20,.45,-1]])v8img(c,'v8gl','bones',0,sx+dx,sy+dy+10,s,{sm:false,fx:f,al})}
 /* chão congelando (o selo quebrou) */
 if(M.frz>0){c.save();c.globalAlpha=.35*Math.min(1,M.frz);const r=Math.min(1,M.frz)*900;c.fillStyle=RG(c,sx,sy,r*.6,r,'#bfeaff','#bfeaff00');c.fillRect(0,0,AW,AH);c.restore()}
 /* rastro do KOR (piso escorregadio) */
 for(const q of M.trail){const a=Math.min(1,q.t/.6)*.85;if(okG())v8img(c,'v8gl','icefl',0,q.x,q.y,.62,{sm:false,al:a});else{c.globalAlpha=a*.6;c.fillStyle='#bfeaff';c.fillRect(q.x-18,q.y-12,36,24);c.globalAlpha=1}}
 /* bichinhos dormindo nos montes */
 if(okG())for(let i=0;i<PILES.length;i++){const[x,y]=PILES[i];for(let j=0;j<2;j++){const ph=(i*2+j)*1.7;v8img(c,'v8gl','sp_idle',Math.floor(t*6+ph)%nG('sp_idle'),x-16+j*30,y-8+Math.sin(t*2+ph)*2,SPS*.85,{sm:false,al:M.ph===2?.25:.55,fx:j?-1:1})}}
 /* braseiros de fogo frio, estátuas e correntes */
 if(okG()){const nb=nG('brazier');for(const o of A.obj)if(o.k==='brz3'){v8img(c,'v8gl','brazier',Math.floor(t*9+o.x)%nb,o.x,o.y+14,.42,{sm:false})}
  for(const o of A.obj)if(o.k==='stt3')v8img(c,'v8gl','statue',0,o.x,o.y+20,1.5,{sm:false});
  for(const dx of[-300,-150,150,300])v8img(c,'v8gl','chain',0,ALT.x+dx,16,1.3,{sm:false});
  const ni=nG('icicle');for(let x=120;x<AW-100;x+=180)v8img(c,'v8gl','icicle',Math.floor(t*6+x)%ni,x,108,.5,{sm:false})}
 /* rachaduras do pisão e do machado */
 for(const f of M.fx)if(f.k==='crack'){const k=Math.min(1,f.t/.12),al=Math.max(0,1-Math.max(0,f.t-f.T+.6)/.6);c.save();c.globalAlpha=al;c.strokeStyle='#dff6ff';c.lineWidth=2;for(const L of f.L){c.beginPath();c.moveTo(L[0][0],L[0][1]);for(let i=1;i<L.length*k;i++)c.lineTo(L[i][0],L[i][1]);c.stroke()}c.restore()}
 c.restore()}
ARX.geleira_a=Object.assign({},ARX.geleira_a,{n:'Ossuário de Gelo',w:AW,h:AH,zoom:.8,build:g3Build,draw:g3Draw,obst:A=>A.obj||[]});

/* poeira de gelo (no lugar da poeira de terra) */
function g3Puff(M,x,y,s){M.fx.push({k:'puff',x,y,s,t:0,T:.5});NF.burst(x,y-10,'#e8fbff',Math.round(14*s),{speed:220*s,size:3})}
/* rachadura em leque (pisão do KAR, machado do OSSARION) */
function g3Crack(M,x,y,a,len,spread,n,T){const L=[];for(let i=0;i<n;i++){const aa=a+(i/(n-1||1)-.5)*spread,P=[[x,y]];let px=x,py=y;for(let s=0;s<8;s++){const r=len/8;px+=Math.cos(aa+(rd()-.5)*.5)*r;py+=Math.sin(aa+(rd()-.5)*.5)*r*.75;P.push([px,py])}L.push(P)}M.fx.push({k:'crack',L,t:0,T:T||2.2});return L}

/* ---------------- paredes de gelo (pisão do KAR e sopro da GLACIA) ---------------- */
function g3Wall(A,cx,cy,ang,n,ttl,kind){const M=A.g3,B=AB(),g={segs:[],t:0,ttl,kind,hp:2.4*Math.max(10,player.damage||20),fl:0},ux=Math.cos(ang+Math.PI/2),uy=Math.sin(ang+Math.PI/2);
 for(let i=0;i<n;i++){const o=(i-(n-1)/2)*40,x=cx+ux*o,y=cy+uy*o;if(x<B.x0+40||x>B.x1-40||y<150||y>B.y1-30)continue;if(Math.hypot(player.x-x,player.y-y)<44)continue;const s={k:'wseg3',g,x,y,hw:19,hh:11,solid:1,brk:1,hp:1e9};g.segs.push(s);ARN.near.push(s)}
 if(!g.segs.length)return null;M.walls.push(g);if(kind==='kar'){const W=M.walls.filter(w=>w.kind==='kar');if(W.length>2)g3WallBreak(A,W[0])}snd('glass');for(const s of g.segs)NF.burst(s.x,s.y-10,'#bff0ff',4,{speed:90});return g}
function g3WallBreak(A,g){if(g.dead)return;g.dead=1;for(const s of g.segs){s.dead=1;NF.burst(s.x,s.y-18,'#dff6ff',7,{speed:190,size:3})}snd('glass');for(let k=ARN.near.length-1;k>=0;k--)if(ARN.near[k].g===g)ARN.near.splice(k,1);A.g3.walls=A.g3.walls.filter(w=>w!==g)}
{const _oh=objHit;objHit=function(o,d){
 if(o&&o.k==='wseg3'){const g=o.g;if(g.dead)return;g.hp-=d;g.fl=.1;if(rd()<.4)snd('tink');if(g.hp<=0&&isG())g3WallBreak(ARN.cur,g);return}
 if(o&&o.k==='pil3'){if(o.dead||!isG())return;const M=ARN.cur.g3;o.fl=.12;if(M.ph<2){if(rd()<.3)snd('tink');return}o.hits++;snd('tink');NF.burst(o.x,o.y-50,'#dff6ff',4,{speed:120});if(o.hits>=3)g3PillarFall(ARN.cur,o);return}
 return _oh.apply(this,arguments)}}
function g3PillarFall(A,o){const M=A.g3,b=ENC.b;o.dead=1;o.solid=0;const tx=b?b.x:SEAL.x,ty=b?b.y:SEAL.y;o.fall={t:0,a:Math.atan2(ty-o.y,tx-o.x),tx,ty};snd('glass');NF.shake(3);hudMsg('O pilar vai cair em cima dele!','#bff0ff')}

/* ---------------- KAR e KOR ---------------- */
function g3Giants(A){const M=A.g3,D=dpsN();
 const mk=(k,x,y,hp,r,sp)=>{const e=dimEnemy('tank',x,y,{k3:k});e.k3=k;e.hp=e.maxHp=Math.round(hp*bh());e.radius=r;e.speed=sp;e.noDrop=1;e.s3={st:'in',t:0,at:0,an:'f_idle',af:0,face:1,cd:1.2+rd()*.6,dmg:0,rg:0,dash:0,tr:[]};e.onHit=g3GiantHit;enemies.push(e);return e};
 mk('kar',540,430,Math.max(1100,22*D*.6),44,60);mk('kor',860,430,Math.max(800,15*D*.6),36,150)}
function g3GiantHit(e,p,d){const S=e.s3;if(!S||S.st==='in')return 1e-6;v8fx('hit',p.x,p.y,{s:1.3});if(e.k3==='kar'&&S.st==='tS'){S.dmg+=d;if(S.dmg>=e.maxHp*.05){S.st='kn';S.at=0;S.dmg=0;snd('glass');NF.shake(3);hudMsg('Pisão interrompido: KAR de joelhos','#bff0ff');NF.burst(e.x,e.y-60,'#dff6ff',14,{speed:200})}}
 if(S.st==='kn'||S.st==='rS'||S.st==='rD')return d*1.3;return undefined}
function g3Sep(e,dt){const B=AB();e.x=cl(e.x,B.x0+70,B.x1-70);e.y=cl(e.y,300,B.y1-60);
 for(const o of ARN.near){if(!o.solid||o.dead||o.k==='wseg3')continue;if(o.r){const dx=e.x-o.x,dy=e.y-o.y,m=o.r+e.radius*.7,d=Math.hypot(dx,dy);if(d<m&&d>0){e.x=o.x+dx/d*m;e.y=o.y+dy/d*m}}}
 const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy),m=e.radius*.8+player.radius;if(d<m&&d>0){player.x=e.x+dx/d*m;player.y=e.y+dy/d*m}}   // o Nick não fica dentro do gigante
function g3Kar(e,dt,A){const S=e.s3,M=A.g3,b=ENC.b,d=Math.hypot(player.x-e.x,player.y-e.y),rg=S.rg>0,k=rg?.72:1;S.rg=Math.max(0,S.rg-dt);
 if(S.st==='in'){S.an='f_idle';if(S.t>2.4){S.st='idle';S.at=0}return}
 if(S.st==='kn'){S.an='f_hit';if(S.at>1){S.st='idle';S.at=0;S.cd=.8}return}
 if(S.st==='idle'){S.an='f_walk';S.face=player.x>e.x?-1:1;const gx=b?b.x:ALT.x,gy=b?b.y:ALT.y,tx=gx+(player.x-gx)*.55,ty=Math.max(330,gy+(player.y-gy)*.55);   // fica entre o Nick e ela
  const dd=Math.hypot(tx-e.x,ty-e.y);if(dd>14){e.x+=(tx-e.x)/dd*e.speed*(rg?1.5:1)*dt;e.y+=(ty-e.y)/dd*e.speed*(rg?1.5:1)*dt}else S.an='f_idle';
  S.cd-=dt;if(S.cd<=0){const behind=player.y<e.y-30&&d<260;if(behind){S.st='tW';S.at=0;S.aim=Math.atan2(player.y-e.y,player.x-e.x)}else if(d<240){S.st='tS';S.at=0;S.dmg=0;S.aim=Math.atan2(player.y-e.y,player.x-e.x);g3Crack(M,e.x,e.y,S.aim,40,.9,5,1.2);snd('thud')}else S.cd=.3}return}
 if(S.st==='tS'){S.an='f_atk';if(S.at>=.65*k){S.st='aS';S.at=0;const a=S.aim;NF.shake(6);snd('thud');g3Puff(M,e.x+Math.cos(a)*90,e.y+Math.sin(a)*60,1);g3Crack(M,e.x,e.y,a,210,1.1,7,2.6);
   if(inRot(player.x,player.y,e.x,e.y,a,200,170))hurt(18*(rg?1.15:1));for(let i=0;i<10;i++)NF.burst(e.x+Math.cos(a)*(30+i*18),e.y+Math.sin(a)*(30+i*18)*.75,'#dff6ff',2,{speed:120,size:2});
   const gx=b?b.x:ALT.x,gy=b?b.y:ALT.y,aa=Math.atan2(player.y-gy,player.x-gx);if(M.ph===0)g3Wall(A,gx+Math.cos(aa)*130,gy+Math.max(60,Math.sin(aa)*130),aa,5,7,'kar')}return}
 if(S.st==='aS'){S.an='f_atk';if(S.at>=.18){S.st='rS';S.at=0}return}
 if(S.st==='rS'){S.an='f_idle';if(S.at>=.9*k){S.st='idle';S.at=0;S.cd=1.1*k}return}
 if(S.st==='tW'){S.an='f_atk';if(S.at>=.5*k){const a=S.aim;S.st='rW';S.at=0;M.fx.push({k:'arc',x:e.x,y:e.y-40,a,r:240,t:0,T:.3});snd('whoosh');NF.shake(3);const aa=Math.atan2(player.y-e.y,player.x-e.x),df=Math.abs(Math.atan2(Math.sin(aa-a),Math.cos(aa-a)));if(d<240+player.radius&&df<1.75)hurt(14*(rg?1.15:1))}return}
 if(S.st==='rW'){S.an='f_idle';if(S.at>=.8*k){S.st='idle';S.at=0;S.cd=1*k}return}}
function g3Kor(e,dt,A){const S=e.s3,M=A.g3,d=Math.hypot(player.x-e.x,player.y-e.y),rg=S.rg>0,k=rg?.72:1;S.rg=Math.max(0,S.rg-dt);
 if(S.st==='in'){S.an='f_idle';if(S.t>2.4){S.st='idle';S.at=0}return}
 if(S.st==='idle'){S.an='f_walk';S.face=player.x>e.x?-1:1;const a=Math.atan2(e.y-player.y,e.x-player.x)+.9*dt,want=d<280?1:d>380?-1:0,sp=e.speed*(rg?1.5:1)*(g3OnTrail(e.x,e.y)?1.3:1);
  if(want>0){e.x+=Math.cos(a)*sp*dt;e.y+=Math.sin(a)*sp*dt}else if(want<0){e.x-=Math.cos(a)*sp*dt;e.y-=Math.sin(a)*sp*dt}else{e.x+=-Math.sin(a)*sp*.6*dt;e.y+=Math.cos(a)*sp*.6*dt}
  S.cd-=dt;if(S.cd<=0){if(d<120&&S.dash>=2){S.st='tB';S.at=0;S.aim=Math.atan2(player.y-e.y,player.x-e.x);snd('whisper')}else if(d>300){S.st='tD';S.at=0;S.aim=Math.atan2(player.y-e.y,player.x-e.x);snd('whisper')}else if(d<120){S.st='tB';S.at=0;S.aim=Math.atan2(player.y-e.y,player.x-e.x)}else S.cd=.25}return}
 if(S.st==='tD'){S.an='f_idle';if(S.at<.25)S.aim=Math.atan2(player.y-e.y,player.x-e.x);if(S.at>=.4*k){S.st='aD';S.at=0;S.x0=e.x;S.y0=e.y;S.hit=0;S.lt=0;snd('whoosh')}return}
 if(S.st==='aD'){S.an='f_walk';const sp=1500,nx=e.x+Math.cos(S.aim)*sp*dt,ny=e.y+Math.sin(S.aim)*sp*dt,B=AB();const blk=obAt(nx,ny,e.radius*.6);if(blk||nx<B.x0+50||nx>B.x1-50||ny<160||ny>B.y1-40||Math.hypot(nx-S.x0,ny-S.y0)>450)S.at=9;else{e.x=nx;e.y=ny}
  S.tr.push([e.x,e.y,.25]);if(Math.hypot(e.x-(S.lx||-999),e.y-(S.ly||-999))>34){S.lx=e.x;S.ly=e.y;M.trail.push({x:e.x,y:e.y+8,t:4})}
  if(!S.hit&&Math.hypot(player.x-e.x,player.y-e.y)<e.radius+player.radius+8){S.hit=1;hurt(12*(rg?1.15:1))}
  if(S.at>=.3){S.st='rD';S.at=0;S.dash++;NF.burst(e.x,e.y,'#dff6ff',10,{speed:160})}return}
 if(S.st==='rD'){S.an='f_idle';if(S.at>=.7*k){S.st='idle';S.at=0;S.cd=.9*k}return}
 if(S.st==='tB'){S.an='f_atk';if(S.at>=.35*k){S.st='aB';S.at=0;e.x+=Math.cos(S.aim)*40;e.y+=Math.sin(S.aim)*40;if(Math.hypot(player.x-e.x,player.y-e.y)<e.radius+player.radius+30)hurt(10*(rg?1.15:1));snd('whoosh')}return}
 if(S.st==='aB'){S.an='f_atk';if(S.at>=.15){S.st='rB';S.at=0;S.dash=0}return}
 if(S.st==='rB'){S.an='f_idle';if(S.at>=.6*k){S.st='idle';S.at=0;S.cd=.7*k}return}}
function g3OnTrail(x,y){const A=ARN.cur,M=A&&A.g3;if(!M)return false;for(const q of M.trail)if(Math.abs(q.x-x)<24&&Math.abs(q.y-y)<16)return true;return false}
{const _es=NF.envSpd;NF.envSpd=function(){let k=_es?_es.apply(this,arguments):1;if(isG()&&g3OnTrail(player.x,player.y+8))k*=.6;return k}}   // o rastro do KOR escorrega e atrasa
function g3GiantDraw(e){const c=ctx,S=e.s3;if(!S)return;const rk=e.k3,n=nF(S.an);let fi;
 if(S.st==='tS'||S.st==='tW'||S.st==='tB'){const T=S.st==='tS'?.65:S.st==='tW'?.5:.35;fi=Math.floor(Math.min(.99,S.at/T)*(n*.55))}else if(S.st==='aS'||S.st==='aB')fi=Math.floor(n*.55+Math.min(1,S.at/.18)*(n*.45-1));else if(S.st==='kn')fi=Math.min(n-1,Math.floor(S.at*10));else fi=Math.floor(S.af*(S.an==='f_walk'?10:8))%n;
 c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(e.x,e.y+2,e.radius*1.05,e.radius*.32,0,0,PI2);c.fill();c.restore();
 if(S.st==='aD'||S.tr.length){for(const q of S.tr)g3GiantImg(c,'f_walk',0,q[0],q[1],GTS,S.face,rk,{al:q[2]*1.6})}
 const lean=S.st==='tD'?Math.cos(S.aim)*.18*Math.min(1,S.at/.3):0,al=S.st==='in'?Math.min(1,S.t/1.4):1,ky=S.st==='kn'?10:0;
 if(S.rg>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.15*Math.sin(gameTime*16);c.fillStyle=RG(c,e.x,e.y-50,6,90,'#9fe6ff','#9fe6ff00');c.fillRect(e.x-100,e.y-150,200,170);c.restore()}
 g3GiantImg(c,S.an,fi,e.x,e.y+ky,GTS,S.face,rk,{al,rot:lean,sy:S.st==='kn'?.86:1});
 if(e.hitTimer>0||(S.st==='tS'&&((gameTime*12)|0)%2)){c.save();c.globalAlpha=.45;g3GiantImg(c,S.an,fi,e.x,e.y+ky,GTS,S.face,rk,{add:true,rot:lean,sy:S.st==='kn'?.86:1});c.restore()}
 if(S.st==='in'&&S.t<1.6&&partOK())NF.burst(e.x+(rd()-.5)*70,e.y-rd()*20,'#dff6ff',1,{speed:60,size:2});
 c.save();c.font="700 10px 'DVPixel',monospace";c.textAlign='center';c.fillStyle=rk==='kar'?'#7fb0ff':'#f2f8fc';c.globalAlpha=.85;c.fillText(rk.toUpperCase(),e.x,e.y-128);c.restore()}

/* ---------------- GLACIA ---------------- */
function gSet(S,an){if(S.an!==an){S.an=an;S.af=0}}
function g3Glacia(b,dt,A){const S=b.g3,M=A.g3,d=Math.hypot(player.x-b.x,player.y-b.y);if(!S.lock)S.face=player.x>b.x?-1:1;const B=AB();
 if(M.ph===0){gSet(S,'gq_idle');b.x=ALT.x+Math.sin(S.t*.6)*36;b.y=ALT.y;
  if(S.t>.4&&!S.l0){S.l0=1;say('KAR. KOR. De pé. Ninguém mexe no arquivo.');look(ALT.x,ALT.y+120,1.3)}
  if(S.t>3&&!gi('kar')&&!gi('kor')){M.ph=1;S.st='tr';S.at=0;b.inv=9;const kf=M.first==='kar';M.mod=kf?{sh:0,sp:1.25,cd:.85}:{sh:20,sp:.75,cd:1.15};
   banner('GLACIA, A SACERDOTISA','#bff0ff',2.2);say(kf?'Sem escudo, então. Mais rápido.':'Eu seguro. Eu sempre seguro.');for(const g of M.walls.slice())g3WallBreak(A,g);look(ALT.x,ALT.y+80,1)}
  return}
 const md=M.mod||{sh:0,sp:1,cd:1};if(md.sh>0)md.sh=Math.max(0,md.sh-dt);
 if(S.st==='tr'){gSet(S,'gq_a2');b.inv=9;const u=Math.min(1,S.at/1.6);b.x+=(ALT.x-b.x)*u*.08;b.y=ALT.y+u*110;if(S.at>2){S.st='idle';S.at=0;b.inv=0;S.cd=.8;S.n=0}return}
 if(S.st==='tired'){gSet(S,'gq_idle');b.vuln=1.5;if(rd()<.2)NF.burst(b.x+(rd()-.5)*20,b.y-70,'#e8fbff',1,{speed:30,size:2});if(S.at>2.2){S.st='idle';S.at=0;b.vuln=1;S.cd=.7*md.cd;S.n=0}return}
 if(S.st==='rec'){gSet(S,'gq_idle');if(S.at>(S.atk==='giro'?1:S.atk==='chuva'?.9:1.2)*md.cd){S.st=S.n>=3?'tired':'idle';S.at=0;S.cd=.9*md.cd;if(S.st==='tired'){hudMsg('GLACIA cansou: bata agora!','#bff0ff')}}return}
 if(S.st==='idle'){gSet(S,'gq_idle');const sp=82*md.sp,want=d<250?-1:d>430?1:0,a=Math.atan2(player.y-b.y,player.x-b.x);if(want){b.x+=Math.cos(a)*sp*want*dt;b.y+=Math.sin(a)*sp*want*dt}else b.x+=Math.sin(S.t*.8)*40*dt;
  b.x=cl(b.x,B.x0+130,B.x1-130);b.y=cl(b.y,300,680);
  S.cd-=dt;if(S.cd<=0){const low=b.hp/b.maxHp<.4;let n;if(low&&(S.ls||9)>7&&S.last!=='sopro')n='sopro';else if(d<260)n='giro';else if(d>380)n='chuva';else n=S.last==='giro'?'chuva':'giro';
   S.atk=n;S.last=n;S.st='tele';S.at=0;S.aim=a}
  S.ls=(S.ls||9)+dt;return}
 if(S.st==='tele'){const T={giro:.6,chuva:.7,sopro:.5}[S.atk]*(md.sp>1?.9:1);gSet(S,S.atk==='giro'?'gq_spin':S.atk==='chuva'?'gq_a1':'gq_a2');
  if(S.at>=T){g3GlFire(b,S,A);S.st='rec';S.at=0;S.n++}return}}
function g3GlFire(b,S,A){const M=A.g3,a=Math.atan2(player.y-b.y,player.x-b.x);
 if(S.atk==='giro'){M.fx.push({k:'ring',x:b.x,y:b.y-10,r:0,R:260,t:0,T:.35,hit:0});snd('whoosh');NF.shake(2);for(let i=0;i<8;i++)M.pend.push({t:i*.06,f:()=>{if(!ENC.b)return;const q=ENC.b;g3Bolt(q.x,q.y-46,i/8*PI2+M.t*1.3,230,8)}})}
 else if(S.atk==='chuva'){const vx=(player.vx||0),vy=(player.vy||0);for(let i=0;i<12;i++){M.pend.push({t:i*.08,f:()=>{const lead=i<3?.55:0,ang=rd()*PI2,r=i<3?0:30+rd()*130,B=AB(),x=cl(player.x+vx*lead+Math.cos(ang)*r,B.x0+20,B.x1-20),y=cl(player.y+vy*lead+Math.sin(ang)*r,170,B.y1-20);M.fx.push({k:'fall',x,y,t:0,T:.7,hit:0})}})}snd('whoosh')}
 else if(S.atk==='sopro'){S.ls=0;g3Wall(A,b.x+Math.cos(a)*95,b.y+Math.sin(a)*95,a,5,3,'sopro');M.fx.push({k:'breath',x:b.x,y:b.y-62,a,t:0,T:.55});snd('whisper')}}

/* ---------------- OSSARION ---------------- */
function g3Oss(b,dt,A){const S=b.g3,M=A.g3,d=Math.hypot(player.x-b.x,player.y-b.y);if(S.st!=='kneel')S.face=player.x>b.x?-1:1;b.x=SEAL.x;b.y=SEAL.y;
 S.sumT-=dt;S.axCd-=dt;
 if(S.st==='stun'){gSet(S,'ow_idle');if(S.at>.8){S.st=M.res>0?'tRes':'idle';S.at=0;if(S.st==='tRes'){M.res--;snd('lens')}}return}
 if(S.st==='kneel'){gSet(S,'ow_idle');b.vuln=1.25;if(S.at>5){S.st='rise';S.at=0;b.vuln=1;S.arm=3;S.cyc++;snd('glass');NF.burst(b.x,b.y-80,'#bff0ff',24,{speed:220,size:3});hudMsg('A armadura de gelo voltou','#bff0ff')}return}
 if(S.st==='rise'){gSet(S,'ow_idle');if(S.at>.8){S.st='idle';S.at=0;S.sumT=Math.min(S.sumT,2)}return}
 if(S.st==='idle'){gSet(S,'ow_idle');if(M.res>0){M.res--;S.st='tRes';S.at=0;snd('lens');return}
  if(d<300&&S.axCd<=0){S.st='tAx';S.at=0;S.aim=Math.atan2(player.y-b.y,player.x-b.x);snd('thud');return}
  if(S.sumT<=0){S.st='tSum';S.at=0;for(const o of M.pillars)if(!o.dead)o.bl=.8;snd('thud');NF.shake(1.5);return}return}
 if(S.st==='tAx'){gSet(S,'ow_a3');if(S.at<.35)S.aim=Math.atan2(player.y-b.y,player.x-b.x);if(S.at>=.75){S.st='aAx';S.at=0;const a=S.aim;NF.shake(7);snd('thud');g3Crack(M,b.x,b.y,a,300,.35,4,2.4);g3Puff(M,b.x+Math.cos(a)*150,b.y+Math.sin(a)*150,1.2);
   for(let i=1;i<=5;i++)M.fx.push({k:'spike',x:b.x+Math.cos(a)*i*58,y:b.y+Math.sin(a)*i*58,t:-i*.04,T:.8});if(inRot(player.x,player.y,b.x,b.y,a,300,150))hurt(22)}return}
 if(S.st==='aAx'){gSet(S,'ow_a3');if(S.at>=.2){S.st='rAx';S.at=0}return}
 if(S.st==='rAx'){gSet(S,'ow_idle');b.vuln=1;if(S.at>=1){S.st='idle';S.at=0;S.axCd=2.2}return}
 if(S.st==='tSum'){gSet(S,'ow_a2');if(S.at>=.8){S.st='rSum';S.at=0;S.sumT=6;const P=PILES.slice().sort((p,q)=>Math.hypot(q[0]-player.x,q[1]-player.y)-Math.hypot(p[0]-player.x,p[1]-player.y));let n=Math.min(4,12-crit().length);
   for(let i=0;i<n;i++){const p=P[i%2];M.pend.push({t:i*.12,f:()=>{const e=dimEnemy('fast',p[0]+(rd()-.5)*60,p[1]<500?p[1]+78+rd()*20:p[1]-66-rd()*20,{cr3:1});e.cr3=1;e.hp=e.maxHp=Math.max(8,Math.round(1.15*(player.damage||20)));e.radius=13;e.speed=150;e.noDrop=1;enemies.push(e);NF.burst(e.x,e.y,'#dff6ff',8,{speed:140})}})}snd('glass')}return}
 if(S.st==='rSum'){gSet(S,'ow_idle');if(S.at>=.5){S.st='idle';S.at=0}return}
 if(S.st==='tRes'){gSet(S,'ow_a1');M.ch.v+=dt*3;if(S.at>=.4){S.st='aRes';S.at=0;M.fx.push({k:'wave',x:b.x,y:b.y-40,t:0,T:.6});NF.shake(5);snd('bellLow');
   const safe=M.pillars.some(o=>!o.dead&&segC(b.x,b.y-30,player.x,player.y,o.x,o.y-10,o.r+10));if(!safe)hurt(10);else hudMsg('Atrás do pilar: a ressonância não pegou','#bff0ff')}return}
 if(S.st==='aRes'){gSet(S,'ow_a1');if(S.at>=.25){S.st='rRes';S.at=0}return}
 if(S.st==='rRes'){gSet(S,'ow_idle');if(S.at>=.8){S.st='idle';S.at=0}return}}
function g3Armor(b,src){const S=b.g3,A=ARN.cur,M=A.g3;if(!S||S.who!=='ow'||S.st==='kneel'||S.st==='rise')return;S.arm=Math.max(0,S.arm-1);NF.shake(5);snd('glass');NF.burst(b.x,b.y-80,'#dff6ff',26,{speed:260,size:3});
 hudMsg(src==='pilar'?'O pilar caiu nele: armadura -1/3':'Lascas no peito: armadura -1/3','#bff0ff');
 if(S.arm<=0){S.st='kneel';S.at=0;banner('OSSARION DE JOELHOS','#ffffff',1.6);look(b.x,b.y-40,.9)}else{S.st='stun';S.at=0}}

/* ---------------- motor da luta (o chefe é uma entidade só: GLACIA e depois OSSARION) ---------------- */
function aiG(b,dt){const A=ARN.cur;if(!A||!A.g3)return;const M=A.g3;
 if(!b.g3){b.g3={who:'gl',st:'in',t:0,at:0,an:'gq_idle',af:0,face:1,cd:1.4,n:0,arm:3,cyc:0,sumT:3,axCd:1};b.inv=9;b.r=32;b.radius=32;g3Giants(A)}
 const S=b.g3;S.t+=dt;S.at+=dt;S.af+=dt;
 if(S.st==='in'){gSet(S,'gq_idle');b.x=ALT.x;b.y=ALT.y;if(S.t>2.6){S.st='g0';S.at=0;b.inv=0}return}
 if(S.st==='trans'){g3Trans(b,dt,A);return}
 if(S.who==='gl')g3Glacia(b,dt,A);else g3Oss(b,dt,A)}
function g3Hold(b){const A=ARN.cur,M=A&&A.g3,S=b.g3;if(!M||!S)return;if(M.ph===0&&b.hp<b.maxHp*.35)b.hp=b.maxHp*.35;if(S.who==='gl'&&b.hp<=1){b.hp=1;if(S.st!=='trans'){S.st='trans';S.at=0;S.tt=0;b.inv=99;b.vuln=1;
  HZ.length=0;enemyProjectiles.length=0;M.pend.length=0;for(const g of M.walls.slice())g3WallBreak(A,g);for(const e of crit())e.hp=0;
  M.fx=M.fx.filter(f=>f.k==='crack');S.dx=b.x;S.dy=b.y;S.dface=S.face;say('Não... solta, não. O selo...');look(b.x,b.y-40,1)}}}
function g3Trans(b,dt,A){const S=b.g3,M=A.g3;S.tt+=dt;const t=S.tt;b.inv=99;
 if(t>1.5&&!S.q1){S.q1=1;M.cut=1;snd('glass');NF.shake(4)}   // o selo racha
 if(t>2.5&&t<3.6)M.frz=(t-2.5)/1.1;if(t>2.5&&!S.q2){S.q2=1;look(SEAL.x,SEAL.y-60,2.6,.6);snd('bellLow')}
 if(t>3)M.rem=Math.min(1,(t-3)/1.2);
 if(t>3&&partOK()&&t<5){for(let i=0;i<2;i++){const a=rd()*PI2,r=120+rd()*120;NF.burst(SEAL.x+Math.cos(a)*r,SEAL.y-50+Math.sin(a)*r*.5,'#bff0ff',1,{speed:40,size:2})}}
 if(t>5.4){S.who='ow';S.st='idle';S.at=0;S.arm=3;S.cyc=0;S.sumT=2.5;S.axCd=1.5;b.x=SEAL.x;b.y=SEAL.y;b.r=40;b.radius=40;b.hp=b.maxHp=Math.round(Math.max(900,8.5*dpsN())*bh());b.inv=0;b.vuln=1;M.ph=2;M.frz=1;
  banner('OSSARION','#dff6ff',2.4);NF.shake(8);snd('roar');setTimeout(()=>say('Ela não guardava o arquivo de mim. Guardava ele.','NICK'),1400)}}
function hitG(e,p,d){if(!isG())return;const S=e.g3,M=ARN.cur.g3;if(!S||S.st==='in'||S.st==='trans'||(S.st==='tr'))return 1e-6;
 if(S.who==='gl'){v8fx('hit',p.x,p.y,{s:1.3});if(M.ph===0){if(rd()<.3)snd('tink');M.shF=.15;return d*.1}const md=M.mod||{};let m=e.vuln||1;if(md.sh>0){m*=.5;M.shF=.12}return m!==1?d*m:undefined}
 if(S.who==='ow'){if(S.st==='kneel')return d*(e.vuln||1.25);snd('tink');M.shF=.12;if((S.tk=(S.tk||0)+1)%6===1)hudMsg('A armadura de gelo segura: pilares ou 3 lascas','#bff0ff');return 1e-6}}

/* ---------------- efeitos, chuva, anel, lascas, pilares caindo ---------------- */
function g3Upd(A,dt){const M=A.g3;M.t+=dt;M.shF=Math.max(0,(M.shF||0)-dt);
 for(const g of M.walls.slice()){g.t+=dt;g.fl=Math.max(0,g.fl-dt);if(g.ttl&&g.t>g.ttl)g3WallBreak(A,g)}
 for(let i=M.trail.length-1;i>=0;i--){M.trail[i].t-=dt;if(M.trail[i].t<=0)M.trail.splice(i,1)}
 for(let i=M.pend.length-1;i>=0;i--){const q=M.pend[i];q.t-=dt;if(q.t<=0){M.pend.splice(i,1);if(!G3.death)safe(q.f)}}
 for(const e of enemies)if(e.k3&&e.s3){const S=e.s3;for(let i=S.tr.length-1;i>=0;i--){S.tr[i][2]-=dt;if(S.tr[i][2]<=0)S.tr.splice(i,1)}}
 for(let i=M.fx.length-1;i>=0;i--){const f=M.fx[i];f.t+=dt;
  if(f.k==='ring'&&!f.hit&&f.t>0){f.r=f.R*Math.min(1,f.t/f.T);const dd=Math.hypot(player.x-f.x,player.y-f.y);if(Math.abs(dd-f.r)<18+player.radius*.5){f.hit=1;hurt(16)}}
  if(f.k==='fall'&&!f.hit&&f.t>=f.T){f.hit=1;NF.burst(f.x,f.y,'#dff6ff',5,{speed:120});if(Math.hypot(player.x-f.x,player.y-f.y)<26+player.radius*.5)hurt(8);if(rd()<.4)snd('tink')}
  if(f.t>f.T+(f.k==='fall'?.5:.3))M.fx.splice(i,1)}
 for(const o of M.pillars){o.fl=Math.max(0,o.fl-dt);o.bl=Math.max(0,(o.bl||0)-dt);if(o.fall&&!o.fall.done){o.fall.t+=dt;if(o.fall.t>=.45){o.fall.done=1;NF.burst(o.fall.tx,o.fall.ty-60,'#dff6ff',30,{speed:260,size:3});NF.shake(8);const b=ENC.b;M.res++;if(b&&b.g3&&b.g3.who==='ow')g3Armor(b,'pilar')}}}
 /* lascas no chão: pegar; com 3, arremessar no peito dele */
 for(let i=M.shards.length-1;i>=0;i--){const s=M.shards[i];s.t+=dt;if(M.carry<3&&Math.hypot(player.x-s.x,player.y-s.y)<34){M.shards.splice(i,1);M.carry++;NF.burst(s.x,s.y,'#bff0ff',8,{speed:120});snd('star');hudMsg('Lasca de gelo '+M.carry+'/3'+(M.carry>=3?' · chegue perto dele':''),'#bff0ff')}}
 const b=ENC.b;if(b&&b.g3&&b.g3.who==='ow'&&M.carry>=3&&!M.thr&&b.g3.st!=='kneel'&&b.g3.st!=='rise'&&Math.hypot(player.x-b.x,player.y-b.y)<200){M.carry=0;M.thr={x:player.x,y:player.y-20,t:0};snd('whoosh')}
 if(M.thr){M.thr.t+=dt;if(M.thr.t>=.4){M.thr=null;const q=ENC.b;if(q&&q.g3)g3Armor(q,'lasca')}}
 /* lustre balança (a ressonância sacode) */
 M.ch.v+=(-M.ch.a*6-M.ch.v*.8)*dt;M.ch.a+=M.ch.v*dt;
 for(const s of M.sn){s.y+=s.v*dt;s.x+=Math.sin(M.t*.7+s.p)*12*dt;if(s.y>AH)s.y=-10}}
function g3Fx(c,front){const A=ARN.cur,M=A&&A.g3;if(!M)return;c.save();c.globalAlpha=1;   // o piscar do Nick mexe no alfa antes deste passeconst b=ENC.b,S=b&&b.g3;
 if(!front){
  /* avisos que nascem do mundo: o chão brilha na linha do dash, sombras das lascas, sombra do machado */
  for(const e of enemies){if(!e.s3)continue;const T=e.s3;if(T.st==='tD'){const u=Math.min(1,T.at/.4);c.save();c.globalCompositeOperation='lighter';for(let i=1;i<=12;i++){const r=i*37;if(r/450>u+.15)break;const x=e.x+Math.cos(T.aim)*r,y=e.y+Math.sin(T.aim)*r;c.globalAlpha=.25+.45*u*(((gameTime*14+i)|0)%2?1:.6);c.fillStyle='#bff0ff';c.fillRect(Math.round(x)-6,Math.round(y)-2,12,4);c.fillStyle='#ffffff';c.fillRect(Math.round(x)-1,Math.round(y)-1,2,2)}c.restore()}}
  if(S&&S.who==='ow'&&S.st==='tAx'){const u=Math.min(1,S.at/.75),a=S.aim;c.save();c.translate(b.x,b.y);c.rotate(a);c.globalAlpha=.18+.32*u;c.fillStyle='#02060c';c.fillRect(0,-75*u,300,150*u);c.globalAlpha=.5*u;c.strokeStyle='#dff6ff';c.setLineDash([8,6]);c.lineDashOffset=-M.t*40;c.strokeRect(0,-75,300,150);c.restore()}
  for(const f of M.fx){if(f.k!=='fall'||f.t<0)continue;const k=Math.min(1,f.t/f.T);if(k<1){c.globalAlpha=.2+.5*k;c.fillStyle='#02060c';c.beginPath();c.ellipse(f.x,f.y,6+20*k,3+8*k,0,0,PI2);c.fill();c.globalAlpha=1}}
  /* lascas no chão (brilham e flutuam) */
  for(const s of M.shards){const y=s.y-6-Math.sin(M.t*4+s.x)*3;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.3+.2*Math.sin(M.t*6);c.fillStyle=RG(c,s.x,y,1,20,'#7fe0ff','#7fe0ff00');c.fillRect(s.x-20,y-20,40,40);c.restore();g3Shard(c,s.x,y,-Math.PI/2,2.4)}
  /* pilares atrás do Nick */
  g3Pillars(c,false);g3Walls(c,false)}
 else{
  g3Pillars(c,true);g3Walls(c,true);
  for(const f of M.fx){if(f.t<0)continue;const k=Math.min(1,f.t/f.T);
   if(f.k==='fall'&&k<1){const y=f.y-300*(1-k);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.fillStyle='#bff0ff';c.fillRect(f.x-1,y-30,2,30);c.restore();g3Shard(c,f.x,y,Math.PI/2,2.4)}
   else if(f.k==='fall'&&okG()){c.globalAlpha=Math.max(0,1-(f.t-f.T)/.5);v8img(c,'v8gl','spikes',0,Math.round(f.x),Math.round(f.y+8),.55,{sm:false});c.globalAlpha=1}
   else if(f.k==='spike'&&okG()){const u=Math.min(1,f.t/.12),al=Math.max(0,1-Math.max(0,f.t-f.T+.3)/.3);v8img(c,'v8gl','spikes',0,Math.round(f.x),Math.round(f.y+10),.7*u,{sm:false,al})}
   else if(f.k==='ring'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*.9;c.strokeStyle='#dff6ff';c.lineWidth=6;c.beginPath();c.arc(f.x,f.y,f.r||1,0,PI2);c.stroke();c.globalAlpha=(1-k)*.35;c.lineWidth=18;c.stroke();
    for(let i=0;i<24;i++){const a=i/24*PI2+f.t*3;c.globalAlpha=(1-k);c.fillStyle='#ffffff';c.fillRect(Math.round(f.x+Math.cos(a)*(f.r||1))-1,Math.round(f.y+Math.sin(a)*(f.r||1))-1,3,3)}c.restore()}
   else if(f.k==='arc'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*.85;c.strokeStyle='#dff6ff';c.lineWidth=10;c.beginPath();c.arc(f.x,f.y,f.r*(.6+.4*k),f.a-1.6,f.a+1.6);c.stroke();c.lineWidth=3;c.strokeStyle='#ffffff';c.beginPath();c.arc(f.x,f.y,f.r*(.6+.4*k)-8,f.a-1.4,f.a+1.4);c.stroke();c.restore()}
   else if(f.k==='wave'){c.save();c.globalCompositeOperation='lighter';for(let j=0;j<3;j++){const r=(k*1.2-j*.15)*900;if(r<=0)continue;c.globalAlpha=(1-k)*.5;c.strokeStyle=j?'#7fd8ff':'#ffffff';c.lineWidth=8-j*2;c.beginPath();c.ellipse(f.x,f.y,r,r*.6,0,0,PI2);c.stroke()}c.restore()}
   else if(f.k==='puff'){c.save();c.globalAlpha=(1-k)*.8;for(let i=0;i<18;i++){const a=i/18*PI2,r=(20+k*90)*f.s;c.fillStyle=i%3?'#dff6ff':'#ffffff';c.fillRect(Math.round(f.x+Math.cos(a)*r)-3,Math.round(f.y+Math.sin(a)*r*.5)-3,6,6)}c.globalAlpha=(1-k)*.25;c.fillStyle='#eef8ff';c.beginPath();c.ellipse(f.x,f.y,(30+70*k)*f.s,(12+28*k)*f.s,0,0,PI2);c.fill();c.restore()}
   else if(f.k==='breath'){c.save();c.globalAlpha=(1-k)*.75;c.fillStyle='#eef8ff';for(let i=0;i<16;i++){const r=24+k*110*(i/16),aa=f.a+(i%5-2)*.09;c.fillRect(Math.round(f.x+Math.cos(aa)*r)-3,Math.round(f.y+Math.sin(aa)*r)-3,6,6)}c.restore()}}
  if(M.thr){const q=M.thr,k=Math.min(1,q.t/.4),x=q.x+(b.x-q.x)*k,y=q.y+(b.y-80-q.y)*k-Math.sin(k*Math.PI)*70;for(let i=0;i<3;i++)g3Shard(c,x+i*8-8,y+(i%2)*6,M.t*10+i,2.4)}
 }
 c.restore()}
function g3Walls(c,front){const M=ARN.cur.g3;for(const g of M.walls){const k=Math.min(1,g.t/.25),al=g.ttl?Math.min(1,(g.ttl-g.t)/.4):1;for(const s of g.segs){if(s.dead||((s.y>=player.y)!==front))continue;c.save();if(g.fl>0)c.filter='brightness(1.8)';if(okG())v8img(c,'v8gl','wall',0,Math.round(s.x),Math.round(s.y+10),1.15*Math.max(.25,k),{sm:false,al:Math.max(.2,al)*(g.kind==='sopro'?.85:1)});c.restore()}}}
function g3Pillars(c,front){const A=ARN.cur,M=A.g3,cv=g3PillarCv();for(const o of M.pillars){if((o.y>=player.y)!==front&&!o.fall)continue;if(o.fall&&front!==true)continue;
 c.save();c.imageSmoothingEnabled=false;
 if(o.fall){const u=Math.min(1,o.fall.t/.45),dx=o.fall.tx-o.x,a=Math.abs(dx)<60?0:dx>0?1:-1;if(o.fall.done){c.globalAlpha=.9;c.drawImage(cv,0,cv.height-12,cv.width,12,o.x-30,o.y-14,60,24);c.restore();continue}
  c.translate(o.x,o.y);if(a)c.rotate(a*u*u*1.45);else{c.scale(1,1-u*u*.8);if(partOK()&&rd()<.6)NF.burst(o.x+(rd()-.5)*30,o.y-60,'#dff6ff',1,{speed:160,size:2})}c.drawImage(cv,-30,-cv.height*2,60,cv.height*2);c.restore();continue}
 if(o.fl>0||o.bl>0)c.filter='brightness('+(o.fl>0?1.9:1.35+.35*Math.sin(gameTime*20))+')';
 c.drawImage(cv,o.x-30,o.y-cv.height*2+8,60,cv.height*2);c.filter='none';
 if(o.hits>0){c.strokeStyle='#ffffff';c.lineWidth=2;for(let i=0;i<o.hits;i++){c.beginPath();c.moveTo(o.x-8+i*7,o.y-110+i*14);c.lineTo(o.x+4+i*3,o.y-80+i*10);c.lineTo(o.x-2+i*5,o.y-52+i*8);c.stroke()}}
 if(ARN.cur.g3.ph===2&&!o.dead){c.globalAlpha=.6+.3*Math.sin(gameTime*5);c.fillStyle='#dff6ff';c.font="700 9px 'DVPixel',monospace";c.textAlign='center';c.fillText((3-o.hits)+'',o.x,o.y-160)}
 c.restore()}}
function g3Lustre(c){const A=ARN.cur,M=A&&A.g3;if(!M)return;const a=M.ch.a+Math.sin(M.t*.9)*.03,x=CHD.x+Math.sin(a)*40,y=CHD.y-CHD.h;c.save();
 c.strokeStyle='#3a4a58';c.lineWidth=3;for(const dx of[-56,0,56]){c.beginPath();c.moveTo(CHD.x+dx*.2,-400);c.lineTo(x+dx,y-8);c.stroke()}
 c.fillStyle='#d8d4c8';c.strokeStyle='#8a8478';c.lineWidth=2;c.beginPath();c.ellipse(x,y,78,22,0,0,PI2);c.stroke();
 for(let i=0;i<14;i++){const u=i/14*PI2,bx=x+Math.cos(u)*78,by=y+Math.sin(u)*22;c.fillStyle=i%2?'#d8d4c8':'#efece2';c.fillRect(Math.round(bx)-5,Math.round(by)-4,10,8);c.fillStyle='#141018';c.fillRect(Math.round(bx)-3,Math.round(by)-2,2,2);c.fillRect(Math.round(bx)+1,Math.round(by)-2,2,2)}
 c.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const u=i/8*PI2+.2,fx=x+Math.cos(u)*78,fy=y+Math.sin(u)*22-12,fl=Math.sin(M.t*12+i)*2;c.globalAlpha=.85;c.fillStyle='#7fd8ff';c.fillRect(Math.round(fx)-2,Math.round(fy-4+fl),4,7);c.fillStyle='#ffffff';c.fillRect(Math.round(fx)-1,Math.round(fy-1+fl),2,3);c.globalAlpha=.12;c.fillStyle=RG(c,fx,fy,1,40,'#7fd8ff','#7fd8ff00');c.fillRect(fx-40,fy-40,80,80)}
 c.restore()}
function g3Light(c){const A=ARN.cur,M=A&&A.g3;if(!M)return;c.save();
 /* luz fria dos braseiros e do selo; neve caindo */
 c.globalCompositeOperation='lighter';for(const o of A.obj)if(o.k==='brz3'){c.globalAlpha=.13+.05*Math.sin(M.t*7+o.x);c.fillStyle=RG(c,o.x,o.y-40,4,150,'#7fd8ff','#7fd8ff00');c.fillRect(o.x-150,o.y-190,300,300)}
 c.globalCompositeOperation='source-over';if(partOK())for(const s of M.sn){c.globalAlpha=.7;c.fillStyle='#eef8ff';c.fillRect(Math.round(s.x),Math.round(s.y),s.s,s.s)}c.restore()}

/* ---------------- desenho do chefe ---------------- */
function drawG(b,c){c=c||ctx;const S=b.g3;if(!S||!okG())return;const M=ARN.cur&&ARN.cur.g3;
 if(S.who==='gl'&&S.st!=='trans'){const n=nG(S.an);let fi;if(S.st==='tele'){const T={giro:.6,chuva:.7,sopro:.5}[S.atk]||.6;fi=Math.floor(Math.min(.99,S.at/T)*(S.an==='gq_spin'?3:n-2))}else if(S.st==='rec'&&S.an!=='gq_idle')fi=Math.min(n-1,(S.an==='gq_spin'?4:n-2)+Math.floor(S.af*12));else fi=Math.floor(S.af*(S.st==='tired'?4:8))%n;
  c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(b.x,b.y+2,22,6,0,0,PI2);c.fill();c.restore();
  if(M&&M.ph===0){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(150,225,255,.35)';c.lineWidth=2;c.setLineDash([6,6]);c.lineDashOffset=-gameTime*30;for(const k of['kar','kor']){const e=gi(k);if(!e)continue;c.beginPath();c.moveTo(b.x,b.y-70);c.quadraticCurveTo((b.x+e.x)/2,Math.min(b.y,e.y)-120,e.x,e.y-90);c.stroke()}c.restore()}   // ela segura os dois
  if(M&&M.ph<2&&!M.cut){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.1*Math.sin(gameTime*4);c.strokeStyle='#bff0ff';c.lineWidth=2;c.beginPath();c.moveTo(b.x-10*S.face,b.y-82);c.lineTo(SEAL.x,SEAL.y-6);c.stroke();c.restore()}   // e o selo
  if(S.st==='tele'&&S.atk==='giro'){c.save();c.globalCompositeOperation='lighter';const u=Math.min(1,S.at/.6);for(let i=0;i<12;i++){c.globalAlpha=.7*u;c.fillStyle='#dff6ff';c.fillRect(Math.round(b.x-20+i*3.5),Math.round(b.y-2-u*56*(((i*7)%5)/5)),2,2)}for(let i=0;i<14;i++){const a=i/14*PI2+gameTime*6,r=(1-u)*110+20;c.globalAlpha=.6*u;c.fillRect(Math.round(b.x+Math.cos(a)*r),Math.round(b.y-40+Math.sin(a)*r*.5),2,2)}c.restore()}   // o vestido congela da barra para cima; partículas se alinham em espiral
  if(S.st==='tele'&&S.atk==='chuva'){c.save();c.globalCompositeOperation='lighter';const u=Math.min(1,S.at/.7);c.globalAlpha=.4+.4*u;c.fillStyle=RG(c,b.x+8*S.face*-1,b.y-118,1,26*u+4,'#ffffff','#7fd8ff00');c.fillRect(b.x-40,b.y-160,80,80);c.restore()}
  if(S.st==='tele'&&S.atk==='sopro'){c.save();c.globalAlpha=.5;c.fillStyle='#eef8ff';for(let i=0;i<6;i++)c.fillRect(Math.round(b.x+(rd()-.5)*60),Math.round(b.y-90+(rd()-.5)*40),2,2);c.restore()}
  v8img(c,'v8gl',S.an,fi,Math.round(b.x),Math.round(b.y),GQS,{sm:false,fx:S.face,al:S.st==='in'?Math.min(1,S.t/1.2):1});
  if(b.flash>0){c.save();c.globalAlpha=b.flash*.6;v8img(c,'v8gl',S.an,fi,Math.round(b.x),Math.round(b.y),GQS,{sm:false,fx:S.face,add:true});c.restore()}
  const md=M&&M.mod;if(M&&(M.ph===0||(md&&md.sh>0))){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(M.ph===0?.28:.16)+(M.shF>0?.35:0)+.06*Math.sin(gameTime*5);c.strokeStyle='#bff0ff';c.lineWidth=2;c.beginPath();c.ellipse(b.x,b.y-48,40,60,0,0,PI2);c.stroke();c.fillStyle=RG(c,b.x,b.y-48,10,62,'#7fd8ff00','#7fd8ff55');c.fill();c.restore()}   // escudo
  return}
 if(S.st==='trans'){const t=S.tt;if(t<4.2){const n=nG('gq_die'),fi=Math.min(n-1,Math.floor(t*6));c.save();c.globalAlpha=t>3.4?Math.max(0,1-(t-3.4)/.8):1;v8img(c,'v8gl','gq_die',fi,Math.round(S.dx),Math.round(S.dy),GQS,{sm:false,fx:S.dface});c.restore()}
  if(t>3){const n=nG('ow_die'),u=Math.min(1,(t-3)/2),fi=Math.max(0,n-1-Math.floor(u*n));c.save();c.globalAlpha=Math.min(1,(t-3)/.4);v8img(c,'v8gl','ow_die',fi,SEAL.x,SEAL.y,OWS,{sm:false,fx:player.x>SEAL.x?-1:1});c.restore()}   // a morte dele ao contrário: se remonta
  return}
 /* OSSARION */
 const an=S.an,n=nG(an);let fi;if(S.st==='tAx')fi=Math.floor(Math.min(.99,S.at/.75)*5);else if(S.st==='aAx')fi=5+Math.min(3,Math.floor(S.at/.2*4));else if(S.st==='tSum'||S.st==='tRes')fi=Math.floor(Math.min(.99,S.at/(S.st==='tSum'?.8:.4))*(n-1));else fi=Math.floor(S.af*(S.st==='kneel'?3:7))%n;
 const kn=S.st==='kneel',ry=kn?14:S.st==='rise'?14*(1-Math.min(1,S.at/.8)):0;
 c.save();c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(b.x,b.y+2,40,11,0,0,PI2);c.fill();c.restore();
 v8img(c,'v8gl',an,fi,Math.round(b.x),Math.round(b.y+ry),OWS,{sm:false,fx:S.face,sy:kn||S.st==='rise'?.84+(S.st==='rise'?.16*Math.min(1,S.at/.8):0):1});
 if(S.arm>0&&!kn){c.save();c.globalAlpha=(.14+.08*S.arm)+(M&&M.shF>0?.25:0);v8img(c,'v8gl',an,fi,Math.round(b.x),Math.round(b.y+ry),OWS*1.06,{sm:false,fx:S.face,add:true});c.restore();
  c.save();c.strokeStyle='#ffffff';c.lineWidth=2;c.globalAlpha=.7;for(let i=0;i<3-S.arm;i++){c.beginPath();c.moveTo(b.x-20+i*16,b.y-150+i*10);c.lineTo(b.x-6+i*12,b.y-110+i*6);c.lineTo(b.x-14+i*14,b.y-80);c.stroke()}c.restore()}
 if(kn&&partOK()&&rd()<.3)NF.burst(b.x+(rd()-.5)*50,b.y-120,'#bff0ff',1,{speed:40,size:2});
 if(b.flash>0){c.save();c.globalAlpha=b.flash*.5;v8img(c,'v8gl',an,fi,Math.round(b.x),Math.round(b.y+ry),OWS,{sm:false,fx:S.face,add:true});c.restore()}}

/* bichinhos: fadinhas de gelo pequenas (1 a 2 golpes); de cada 4 mortos sai uma lasca */
{const _de=dimEnemy;dimEnemy=function(tp,x,y,o){const e=_de.apply(this,arguments);if(o&&o.cr3){e.cr3=1}if(o&&o.k3){e.k3=o.k3}return e}}
{const _up=Enemy.prototype.update;Enemy.prototype.update=function(dt){
 if(this.k3&&this.s3&&isG()){const S=this.s3,A=ARN.cur;S.t+=dt;S.at+=dt;S.af+=dt;this.hitTimer=Math.max(0,(this.hitTimer||0)-dt);if(this.flash>0)this.flash=Math.max(0,this.flash-dt);
  if(this.k3==='kar')g3Kar(this,dt,A);else g3Kor(this,dt,A);g3Sep(this,dt);return}
 const r=_up.apply(this,arguments);if(this.bd&&this.bd.id==='glacia'&&isG())g3Hold(this);return r}}
{const _dr=Enemy.prototype.draw;Enemy.prototype.draw=function(){
 if(this.k3&&this.s3&&isG()&&ATL.v8b2&&atl('v8b2'))return g3GiantDraw(this);
 if(!this.cr3||!okG())return _dr.apply(this,arguments);const c=ctx,t=gameTime+(this.animPhase||0),fx=player.x>this.x?-1:1;
 c.save();c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(this.x,this.y+12,9,3,0,0,PI2);c.fill();c.restore();
 v8img(c,'v8gl',this.hitTimer>0?'sp_atk':'sp_idle',Math.floor(t*10)%7,Math.round(this.x),Math.round(this.y-4+Math.sin(t*5)*3),SPS,{sm:false,fx});
 if(this.hitTimer>0){c.save();c.globalAlpha=.5;v8img(c,'v8gl','sp_idle',Math.floor(t*10)%7,Math.round(this.x),Math.round(this.y-4),SPS,{sm:false,fx,add:true});c.restore()}}}
{const _ct=NF.contact;NF.contact=function(dps,src){if(src&&src.cr3)dps=Math.min(dps,8);if(src&&src.k3)return;return _ct.apply(this,arguments.length>1?[dps,src]:[dps])}}

/* ---------------- ganchos do motor ---------------- */
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(!isG())return;const A=ARN.cur;safe(g3Upd,A,dt);if(G3.sub){G3.sub.t+=dt;if(G3.sub.t>G3.sub.T)G3.sub=null}}}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){if(_rb)_rb.apply(this,arguments);if(isG())safe(g3Fx,ctx,false)}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(isG()){safe(g3Fx,ctx,true);safe(g3Lustre,ctx);safe(g3Light,ctx);safe(g3Death,ctx)}if(_ra)_ra.apply(this,arguments)}}
{const _k=NF.kill;NF.kill=function(e,dr){const A=ARN.cur,M=isG()&&A.g3;
 if(M&&e&&e.cr3&&e.hp<=0){M.kills++;if(M.kills%4===0){M.shards.push({x:e.x,y:e.y,t:0});NF.burst(e.x,e.y,'#ffffff',14,{speed:180});hudMsg('Uma lasca caiu: pegue (3 = armadura -1/3)','#bff0ff')}}
 if(M&&e&&e.k3&&e.hp<=0){const o=gi(e.k3==='kar'?'kor':'kar');if(!M.first)M.first=e.k3;NF.burst(e.x,e.y-50,'#dff6ff',40,{speed:300,size:3});NF.shake(8);snd('glass');
  if(o){o.s3.rg=5;banner(o.k3.toUpperCase()+' ENFURECIDO','#9fe6ff',1.6);say((e.k3==='kar'?'KAR':'KOR')+'!')}}
 const m=e&&e.bd&&e.bd.id==='glacia'&&isG();const r=_k.apply(this,arguments);
 if(m&&e.hp<=0&&!G3.death){G3.death={t:0,x:e.x,y:e.y,face:e.g3?e.g3.face:1};HZ.length=0;enemyProjectiles.length=0;M.pend.length=0;M.fx.length=0;for(const g of M.walls.slice())g3WallBreak(A,g);for(let i=enemies.length-1;i>=0;i--)if(enemies[i].cr3||enemies[i].k3)enemies.splice(i,1)}
 return r}}
{const _bs=NF.bossSpawn;NF.bossSpawn=()=>(ARN.cur&&ARN.cur.id==='geleira_a')?[ALT.x,ALT.y]:_bs()}
{const _ad=NF.arenaDone;NF.arenaDone=function(A){if(G3.death&&isG()){const args=arguments,me=this;G3.pend=()=>_ad.apply(me,args);return}return _ad.apply(this,arguments)}}
function g3Death(c){const D=G3.death;if(!D)return;D.t+=1/60;const n=nG('ow_die'),fi=Math.min(n-1,Math.floor(D.t*5));
 if(D.t>.5&&!D.l1){D.l1=1;say('Inventário fechado.','NICK')}
 if(okG()){c.save();c.globalAlpha=D.t>2.6?Math.max(0,1-(D.t-2.6)/.8):1;v8img(c,'v8gl','ow_die',fi,Math.round(D.x),Math.round(D.y),OWS,{sm:false,fx:D.face});c.restore()}
 if(D.t>1.2&&D.t<3&&partOK())NF.burst(D.x+(rd()-.5)*60,D.y-40-rd()*100,rd()<.5?'#ffffff':'#bff0ff',1,{speed:60,size:2});
 if(D.t>3.6){G3.death=null;G3.sub=null;if(G3.pend){const f=G3.pend;G3.pend=null;safe(f)}}}
/* legenda das falas */
{const _ru=rUI;rUI=function(){_ru.apply(this,arguments);const s=G3.sub;if(!s||!gameActive)return;const c=ctx,a=Math.min(1,s.t*3,(s.T-s.t)*2);if(a<=0)return;c.save();c.globalAlpha=a;c.font="700 14px 'DVPixel',monospace";c.textAlign='center';
 const w=Math.min(VW-30,c.measureText(s.txt).width+40),x=VW/2,y=Math.max(96,VH*.17);c.fillStyle='rgba(6,12,20,.82)';c.fillRect(x-w/2,y-22,w,34);c.strokeStyle=s.who==='NICK'?'#ffd23d':'#bff0ff';c.lineWidth=1;c.strokeRect(x-w/2+.5,y-21.5,w-1,33);
 c.fillStyle=s.who==='NICK'?'#ffd23d':'#bff0ff';c.font="700 10px 'DVPixel',monospace";c.fillText(s.who,x,y-9);c.fillStyle='#f2f6fa';c.font="700 13px 'DVPixel',monospace";c.fillText(s.txt,x,y+7);c.restore()}}
/* barra: guardiões (KAR, KOR e o escudo dela), depois GLACIA, depois OSSARION com a armadura em 3 partes e as lascas */
{const _bb=NF.bossBar;NF.bossBar=(c,b)=>{if(!b||!b.bd||b.bd.id!=='glacia'||!isG())return _bb(c,b);const M=ARN.cur.g3,S=b.g3||{},w=Math.min(380,VW*.5),h=11,x=(VW-w)/2,y=VH-62;c.save();
 const box=(col,ex)=>{ex=ex||0;c.fillStyle='rgba(6,12,20,.9)';c.fillRect(x-10,y-26-ex,w+20,h+46+ex);c.strokeStyle=col;c.lineWidth=2;c.strokeRect(x-10,y-26-ex,w+20,h+46+ex);c.strokeStyle='#2c4a5c';c.lineWidth=1;c.strokeRect(x-6,y-22-ex,w+12,h+38+ex)};
 const bar=(bx,by,bw,k,c0,c1)=>{c.fillStyle='#000';c.fillRect(bx,by,bw,h);const g=c.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,c0);g.addColorStop(1,c1);c.fillStyle=g;c.fillRect(bx,by,bw*cl(k,0,1),h);c.fillStyle='rgba(255,255,255,.28)';c.fillRect(bx,by,bw*cl(k,0,1),2)};
 c.font="700 12px 'DVPixel',monospace";c.textAlign='center';
 if(M.ph===0){box('#7fb0ff');c.fillStyle='#e8fbff';c.fillText('O OSSUÁRIO · OS GUARDIÕES',VW/2,y-9);const hw=(w-12)/2,K=gi('kar'),O=gi('kor');
  bar(x,y,hw,K?K.hp/K.maxHp:0,'#1d3a7a','#79a9e8');bar(x+hw+12,y,hw,O?O.hp/O.maxHp:0,'#8394aa','#ffffff');
  c.font="700 9px 'DVPixel',monospace";c.textAlign='left';c.fillStyle=K?(K.s3.rg>0?'#ff9aa0':'#9fc4ff'):'#4a5a6a';c.fillText('KAR'+(K?'':' · caiu'),x,y+h+12);c.textAlign='right';c.fillStyle=O?(O.s3.rg>0?'#ff9aa0':'#e8f2fa'):'#4a5a6a';c.fillText((O?'':'caiu · ')+'KOR',x+w,y+h+12);
  c.textAlign='center';c.fillStyle='#9fd8f0';c.fillText('GLACIA: escudo (10% do dano passa)',VW/2,y+h+12);c.restore();return true}
 if(S.who==='gl'||S.st==='trans'){box('#bff0ff');const md=M.mod||{};c.fillStyle='#e8fbff';c.fillText('GLACIA, A SACERDOTISA',VW/2,y-9);bar(x,y,w,b.hp/b.maxHp,'#7fb8e0','#f2fbff');
  c.font="700 9px 'DVPixel',monospace";c.textAlign='left';c.fillStyle='#9fd8f0';c.fillText(md.sh>0?'escudo: metade do dano ('+Math.ceil(md.sh)+' s)':md.sp>1?'sem escudo · mais rápida':'mais lenta',x,y+h+12);c.textAlign='right';c.fillText(S.st==='tired'?'CANSADA: BATA!':'giro · chuva · sopro',x+w,y+h+12);c.restore();return true}
 box('#dff6ff',10);c.fillStyle='#e8fbff';c.fillText('OSSARION'+(S.st==='kneel'?' · DE JOELHOS':''),VW/2,y-19);const sw=(w-8)/3;for(let i=0;i<3;i++){const on=i<(S.arm||0);c.fillStyle=on?'#bff0ff':'#1a2733';c.fillRect(x+i*(sw+4),y-12,sw,6);if(on){c.fillStyle='#ffffff';c.fillRect(x+i*(sw+4),y-12,sw,1)}}
 bar(x,y-2,w,b.hp/b.maxHp,'#5a87a6','#e8fbff');
 c.font="700 9px 'DVPixel',monospace";c.textAlign='left';c.fillStyle='#9fd8f0';c.fillText('ARMADURA '+(S.arm||0)+'/3 · pilares '+M.pillars.filter(o=>!o.dead).length,x,y+h+11);c.textAlign='right';c.fillStyle=M.carry>=3?'#ffffff':'#9fd8f0';c.fillText('LASCAS '+M.carry+'/3',x+w,y+h+11);c.restore();return true}}

/* entra no lugar do Guardião de Gelo: mesmo mundo, mesma posição na ordem */
BD.push({id:'glacia',n:'O OSSUÁRIO',c:'#bff0ff',r:32,hp:2600,t:38,cd:22,rate:[2.6,2,1.6],phs:[],move(){},pats:[],ai:aiG,draw:drawG,onPhase:()=>{},onHit:hitG});
FE.glacia=[4,3];ARB['O OSSUÁRIO']='geleira_a';ARB['GLACIA']='geleira_a';
BLOOT.glacia={items:[],res:{essencia:5,cristal:10},txt:'Entre os ossos do OSSARION, uma folha dobrada: Inventário 07. Uma lista de lembranças que alguém mandou apagar.'};
{const d=DIMS.find(x=>x.id==='geleira');if(d){d.boss='glacia';d.bn='KAR e KOR · GLACIA · OSSARION';d.tl='Mundo · ossuário congelado';d.d='Um ossuário no fundo da geleira. Dois gigantes guardam uma sacerdotisa; ela segura um selo; embaixo do selo tem alguém esperando.';d.ene=[['basic',4],['fast',4],['shooter',2],['tank',1]]}
 const c=DIMS.find(x=>x.id==='catedral');if(c){const f0=c.open;c.req='Vença o Ossuário de Gelo';c.open=()=>done6('glacia','geleira')||done6('gelo','geleira')||(f0&&f0())}}
NF.glacia={st:()=>ENC.b&&ENC.b.g3,arena:()=>ARN.cur&&ARN.cur.g3,say,
 skip:ph=>{const A=ARN.cur,b=ENC.b;if(!A||!A.g3||!b)return;if(ph>=1){for(const e of enemies)if(e.k3)e.hp=0}if(ph>=2&&b.g3){b.g3.st='idle';b.g3.who='gl';A.g3.ph=1;b.hp=1;b.inv=0}},
 pil:i=>{const A=ARN.cur;if(!A||!A.g3)return;const o=A.g3.pillars[i];if(o)for(let k=0;k<3;k++)objHit(o,10)},
 force:n=>{const b=ENC.b;if(b&&b.g3){b.g3.atk=n;b.g3.st='tele';b.g3.at=0}}};
}
