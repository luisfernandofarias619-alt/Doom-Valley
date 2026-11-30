/* ===== v8.7 · GLACIA, A QUE SEGURA (no lugar do Guardião de Gelo) =====
   Ficha do criador (frost.zip: boss2.txt, "Contenção Quebrável"). Arte: "Frostmere Depths", de domecore (uso em jogos
   comerciais e modificação liberados no README do pacote): Hollow Queen vira GLACIA, Great Frozen Skull vira OSSARION no
   fosso, Snow Sprite vira os bichinhos de gelo; parede de gelo quebrável, pilar, correntes, braseiros e pingentes do
   mesmo pacote.
   Como a luta funciona:
   - Barra de contenção 0-100 (na barra do chefe e no brilho em volta do fosso). Parede erguida +20, sopro +10, lasca
     recolhida +5; invocar -15, atacar à distância -5; parede quebrada pelo Nick -20 (e ela fica atordoada 0,8 s), pilar
     quebrado -20, canalização interrompida zera.
   - Abaixo de 30 o braço do OSSARION sai do fosso e bate onde o Nick está (e nela também, se ela estiver perto).
     Acima de 70 ela bate mais forte, mas pensa mais devagar.
   - Duas vias: quebrar paredes (rápido, chama o braço) ou matar os bichinhos (cada morto deixa uma lasca; se o Nick não
     pegar em 3 s, ela recolhe), até ela ficar sem contenção para invocar e tentar canalizar o esqueleto.
   - Fases: 1 Contenção Firme (parede, chuva de lascas, invocação, giro); 2 Contenção Rachada, quando a contenção cai
     abaixo de 50 ou a vida abaixo de 60% (+ sopro escudo, fuga ritual); 3 Canalização Desesperada, abaixo de 20 de
     contenção ou 30% de vida (+ canalização: feixe do fosso; bater nela durante o aviso interrompe e ela cai de joelhos).
   - Falas curtas (início, contenção abaixo de 30, morte). Todo golpe avisa por 0,5 s ou mais (regra da run sem dano).
   Adaptado: as evoluções permanentes da ficha (Parede de Gelo, Lasca Fria, Canalização) e a trilha adaptativa ficam para
   depois; a recompensa é a do mundo (essência, cristal) e um fragmento extra no segredo (3 paredes sem matar bichinho). */
{
const AW=1400,AH=1050,PIT={x:700,y:236,rx:170,ry:64},SKS=1.6,GQS=2,SPS=.42;
const G8={death:null,pend:null,sub:null};
const isG=()=>!!(ARN.cur&&ARN.cur.id==='geleira_a'&&ARN.cur.g8);
const nG=a=>v8n('v8gl',a)||1,okG=()=>!!(ATL.v8gl&&atl('v8gl'));
const PILES=[[118,170],[1282,170],[118,930],[1282,930]];
const say=(txt,who)=>{G8.sub={txt,who:who||'GLACIA',t:0,T:3.6}};
const lookPit=(h)=>{try{CAM.look={x:PIT.x,y:PIT.y+150,t:0,a:.45,h:h||1,d:.5}}catch(e){}};
const minions=()=>enemies.filter(e=>e.gl8&&e.hp>0);
const snd=f=>{try{V8S[f]()}catch(e){}};

/* ---------------- arena: santuário circular, fosso no fundo, prateleiras de ossos ---------------- */
function gFloor(A){A.t=TL;A.g8={t:0,cont:70,walls:[],pillars:[],shards:[],fx:[],pend:[],arm:null,armT:4,ph:0,wb:0,mk:0,wid:0,crk:null};
 const W=AW/2,H=AH/2,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),rn=arRng(8807),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)};
 R(0,0,W,H,'#0b131b');for(let k=0;k<2600;k++)R(rn()*W,rn()*H,1,1,rn()<.5?'#0f1a23':'#08100a');
 const cx=350,cy=292,rx=318,ry=226,inE=(x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<1;
 const TP=['#1b2935','#1f2f3c','#182530','#22333f'];
 for(let y=0;y<H;y+=24)for(let x=0;x<W;x+=24){const mx=x+12,my=y+12;if(!inE(mx,my))continue;R(x+1,y+1,22,22,TP[(fH(x,y,5)*4)|0]);R(x+1,y+1,22,1,'#2b3f4e');R(x+1,y+22,22,1,'#121d26');if(fH(x,y,6)<.18)R(x+4+(fH(x,y,7)*12|0),y+5+(fH(x,y,8)*10|0),3,1,'#3a5566')}
 for(let k=0;k<26;k++){const x=40+rn()*(W-80),y=40+rn()*(H-80);if(!inE(x,y))continue;g.globalAlpha=.35;g.fillStyle='#35505f';g.beginPath();g.ellipse(x,y,10+rn()*26,4+rn()*9,0,0,PI2);g.fill();g.globalAlpha=1}
 for(let k=0;k<34;k++){let x=40+rn()*(W-80),y=60+rn()*(H-100);if(!inE(x,y))continue;for(let s=0;s<14;s++){const nx=x+((rn()*3|0)-1),ny=y+((rn()*3|0)-1);R(nx,ny,1,1,s%4?'#4f7186':'#7fa6bb');x=nx;y=ny}}
 /* prateleiras de ossos nas bordas (o "arquivo") */
 const skull=(x,y)=>{R(x,y,5,4,'#d8d4c8');R(x+1,y+4,3,1,'#bdb8aa');R(x+1,y+1,1,1,'#1a1418');R(x+3,y+1,1,1,'#1a1418');R(x,y,5,1,'#efece2')};
 const bone=(x,y)=>{R(x,y,7,1,'#c8c2b4');R(x-1,y-1,2,1,'#e0dccf');R(x+6,y-1,2,1,'#e0dccf');R(x-1,y+1,2,1,'#a8a294');R(x+6,y+1,2,1,'#a8a294')};
 const shelfH=(x0,x1,y)=>{R(x0,y,x1-x0,3,'#2a2230');R(x0,y,x1-x0,1,'#3e3446');R(x0,y+3,x1-x0,1,'#151018');for(let x=x0+3;x<x1-8;x+=9){if(fH(x,y,9)<.6)skull(x,y-4);else bone(x+1,y-1)}};
 for(const y of[30,44])shelfH(26,W-26,y);for(const y of[H-40,H-28])shelfH(26,W-26,y);
 for(let y=70;y<H-60;y+=14){shelfH(24,52,y);shelfH(W-52,W-24,y)}
 /* montes de bichinhos dormindo nos cantos */
 for(const[px,py]of PILES){const x=px/2,y=py/2;g.fillStyle='#16222c';g.beginPath();g.ellipse(x,y+4,26,10,0,0,PI2);g.fill();for(let k=0;k<11;k++){const a=rn()*PI2,r=rn()*16;skull(x+Math.cos(a)*r-2,y+Math.sin(a)*r*.45-2)}for(let k=0;k<5;k++)bone(x-10+rn()*16,y+rn()*6-2)}
 /* círculo de pó de osso em volta do fosso, altar e as pegadas dela (altar -> fosso, sempre o mesmo caminho) */
 for(let k=0;k<220;k++){const a=rn()*PI2,r=1+rn()*.18;R(350+Math.cos(a)*(PIT.rx/2+22)*r,PIT.y/2+Math.sin(a)*(PIT.ry/2+12)*r,1,1,rn()<.6?'#a8a294':'#d8d4c8')}
 R(222,112,22,10,'#3a4652');R(222,112,22,2,'#56687a');R(222,121,22,1,'#232c35');R(230,108,6,4,'#56687a');
 for(let k=0;k<7;k++){const u=k/6,x=246+u*24,y=118+Math.sin(u*3)*2;R(x,y+(k%2?2:0),2,1,'#0f1820');R(x,y+(k%2?2:0)+1,1,1,'#0f1820')}
 /* fosso */
 const fx=350,fy=PIT.y/2,frx=PIT.rx/2,fry=PIT.ry/2;for(let y=-fry-2;y<=fry+2;y++)for(let x=-frx-2;x<=frx+2;x++){const d=(x*x)/(frx*frx)+(y*y)/(fry*fry);if(d>1.08)continue;R(fx+x,fy+y,1,1,d>.92?'#2c4a5c':d>.7?'#0c1a24':d>.4?'#060f16':'#02060a')}
 for(let k=0;k<26;k++){const a=Math.PI+k/25*Math.PI,x=fx+Math.cos(a)*frx,y=fy+Math.sin(a)*fry;R(x-1,y-3,2,3,'#9fd8f0');R(x,y-4,1,1,'#dff6ff')}
 /* parede da arena */
 g.strokeStyle='#1a2a38';g.lineWidth=22;g.strokeRect(11,11,W-22,H-22);g.strokeStyle='#2c4252';g.lineWidth=1;g.strokeRect(22.5,22.5,W-45,H-45);
 A.g8cv=cv;
 /* obstáculos fixos: o fosso, quatro braseiros e três pilares de gelo com ossos (quebráveis) */
 A.obj=A.obj||[];A.obj.length=0;A.obj.push({k:'fosso8',x:PIT.x,y:PIT.y-8,hw:PIT.rx-24,hh:PIT.ry-22,solid:1});
 for(const[x,y]of[[300,330],[1100,330],[250,800],[1150,800]])A.obj.push({k:'brz8',x,y,r:20,solid:1});
 for(const[x,y]of[[360,600],[1040,600],[700,700]]){const o={gl8:'pillar',x,y,r:24,solid:1,brk:1,hp:3*Math.max(8,player.damage||20),fl:0};A.obj.push(o);A.g8.pillars.push(o)}
 ARN.near=A.obj}
function crackCv(A,lvl){const cv=document.createElement('canvas');cv.width=AW/2;cv.height=AH/2;const g=cv.getContext('2d'),rn=arRng(91+lvl);
 for(let k=0;k<(lvl>1?44:26);k++){let x=60+rn()*(AW/2-120),y=60+rn()*(AH/2-120);for(let s=0;s<22;s++){const nx=x+((rn()*3|0)-1),ny=y+((rn()*3|0)-1);g.fillStyle=s%3?'#9fd8f0':'#e8fbff';g.globalAlpha=.55;g.fillRect(nx|0,ny|0,1,1);x=nx;y=ny}}return cv}
function gArenaDraw(c,A){const M=A.g8;if(!M||!A.g8cv)return;c.save();c.imageSmoothingEnabled=false;c.drawImage(A.g8cv,0,0,AW,AH);if(M.crk)c.drawImage(M.crk,0,0,AW,AH);
 if(M.ph>=2){c.fillStyle='rgba(0,8,26,.28)';c.fillRect(0,0,AW,AH)}
 const t=M.t,k=M.cont/100,low=M.cont<30;
 /* brilho da contenção em volta do fosso */
 c.globalCompositeOperation='lighter';c.globalAlpha=(.12+.5*k)*(low?(.5+.5*Math.sin(t*9)):1);c.strokeStyle=low?'#ff7aa0':'#7fe0ff';c.lineWidth=6;c.beginPath();c.ellipse(PIT.x,PIT.y,PIT.rx+14,PIT.ry+10,0,0,PI2);c.stroke();
 c.globalAlpha=.25*k;c.lineWidth=16;c.stroke();c.globalCompositeOperation='source-over';c.globalAlpha=1;
 /* OSSARION no fosso */
 if(okG()){const sk=(M.arm&&M.arm.st==='tele')?'sk_roar':(low||M.ph>=2)?'sk_red':'sk_idle',n=nG(sk);let fi=Math.floor(t*(sk==='sk_roar'?10:7));fi=sk==='sk_red'?7+(fi%2):fi%n;
  const al=G8.death?Math.max(0,1-Math.max(0,G8.death.t-1.4)/1.6):1;if(al>0)v8img(c,'v8gl',sk,fi,PIT.x,PIT.y+34+(M.arm&&M.arm.st==='tele'?Math.round(Math.sin(t*40)*2):0),SKS,{sm:false,al})}
 /* borda da frente do fosso e correntes */
 c.fillStyle='#2c4a5c';c.beginPath();c.ellipse(PIT.x,PIT.y+4,PIT.rx,PIT.ry,0,0,Math.PI);c.ellipse(PIT.x,PIT.y-2,PIT.rx-16,PIT.ry-14,0,Math.PI,0,true);c.closePath();c.fill();
 c.fillStyle='#4f7186';for(let i=0;i<24;i++){const a=i/23*Math.PI,x=PIT.x+Math.cos(a)*(PIT.rx-8),y=PIT.y+4+Math.sin(a)*(PIT.ry-6);c.fillRect(Math.round(x/2)*2-2,Math.round(y/2)*2-2,4,4)}
 if(okG()){for(const[x,y]of[[PIT.x-PIT.rx+30,PIT.y-30],[PIT.x+PIT.rx-30,PIT.y-30]]){v8img(c,'v8gl','statue',0,x,y,1.6,{sm:false})}
  for(const dx of[-110,-60,60,110])v8img(c,'v8gl','chain',0,PIT.x+dx,PIT.y-PIT.ry+6,1.4,{sm:false});
  for(const o of A.obj)if(o.k==='brz8'){const nb=nG('brazier');v8img(c,'v8gl','brazier',Math.floor(t*9)%nb,o.x,o.y+14,.42,{sm:false});c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16+.06*Math.sin(t*7+o.x);c.fillStyle=RG(c,o.x,o.y-50,2,90,'#7fd8ff','#7fd8ff00');c.fillRect(o.x-90,o.y-140,180,180);c.restore()}
  const ni=nG('icicle');for(let x=170;x<AW-120;x+=230)v8img(c,'v8gl','icicle',Math.floor(t*6+x)%ni,x,40,.55,{sm:false})}
 c.restore()}
ARX.geleira_a=Object.assign({},ARX.geleira_a,{n:'Cela de Gelo',w:AW,h:AH,zoom:.78,build:gFloor,draw:gArenaDraw,obst:A=>A.obj||[]});   // câmera mais aberta: o fosso aparece

/* ---------------- paredes, pilares e lascas ---------------- */
function wallBuild(A,cx,cy,ang,n,kind,ttl){const M=A.g8,B=AB(),g={id:++M.wid,hp:3*Math.max(8,player.damage||20),segs:[],t:0,kind,ttl:ttl||0,fl:0},ux=Math.cos(ang+Math.PI/2),uy=Math.sin(ang+Math.PI/2);
 for(let i=0;i<n;i++){const o=(i-(n-1)/2)*44,x=cx+ux*o,y=cy+uy*o;if(x<B.x0+30||x>B.x1-30||y<B.y0+50||y>B.y1-30)continue;if(Math.hypot(player.x-x,player.y-y)<46)continue;if(Math.hypot((x-PIT.x)/PIT.rx,(y-PIT.y)/PIT.ry)<1.15)continue;
  const s={gl8:'wall',g,x,y,hw:20,hh:12,solid:1,brk:1,hp:1e9};g.segs.push(s);ARN.near.push(s)}
 if(!g.segs.length)return null;M.walls.push(g);snd('glass');for(const s of g.segs)NF.burst(s.x,s.y-10,'#bff0ff',4,{speed:90});return g}
function wallBreak(A,g,by){const M=A.g8;if(g.dead)return;g.dead=1;for(const s of g.segs){s.dead=1;NF.burst(s.x,s.y-20,'#dff6ff',8,{speed:200,size:3})}snd('glass');NF.shake(2);
 const i=ARN.near.length;for(let k=i-1;k>=0;k--)if(ARN.near[k].g===g)ARN.near.splice(k,1);M.walls=M.walls.filter(w=>w!==g);
 if(!by)return;const b=ENC.b;if(g.kind==='main'){M.cont=Math.max(0,M.cont-20);M.wb++;if(b&&b.g8&&!['intro','trans','kneel'].includes(b.g8.st)){b.g8.st='stun';b.g8.at=0;b.g8.chD=0}hudMsg('Parede quebrada: contenção -20','#bff0ff')}
 else if(g.kind==='sopro')M.cont=Math.max(0,M.cont-10)}
{const _oh=objHit;objHit=function(o,d){if(o&&o.gl8==='wall'){const g=o.g;if(g.dead)return;g.hp-=d;g.fl=.1;if(rd()<.4)snd('tink');if(g.hp<=0&&isG())wallBreak(ARN.cur,g,true);return}
 if(o&&o.gl8==='pillar'){if(o.dead)return;o.hp-=d;o.fl=.1;if(o.hp<=0&&isG()){o.dead=1;const M=ARN.cur.g8;M.cont=Math.max(0,M.cont-20);NF.burst(o.x,o.y-30,'#dff6ff',22,{speed:240,size:3});NF.burst(o.x,o.y-20,'#d8d4c8',10,{speed:180,size:2});snd('glass');NF.shake(3);hudMsg('Pilar quebrado: contenção -20','#bff0ff')}return}
 return _oh.apply(this,arguments)}}
function drawWalls(c,front){const A=ARN.cur,M=A.g8;if(!okG())return;for(const g of M.walls){const k=Math.min(1,g.t/.3);for(const s of g.segs){if(s.dead||((s.y>=player.y)!==front))continue;
  c.save();if(g.fl>0){c.filter='brightness(1.8)'}v8img(c,'v8gl','wall',0,Math.round(s.x),Math.round(s.y+8),1.2*Math.max(.2,k),{sm:false,al:g.kind==='main'?1:.85});c.restore();
  if(g.kind==='main'&&g.hp<3*Math.max(8,player.damage||20)*.4){c.save();c.globalAlpha=.5+.4*Math.sin(M.t*12);c.strokeStyle='#ffffff';c.lineWidth=1;c.beginPath();c.moveTo(s.x-6,s.y-50);c.lineTo(s.x+2,s.y-30);c.lineTo(s.x-3,s.y-12);c.stroke();c.restore()}}}   // parede quase caindo pisca
 for(const o of M.pillars){if(o.dead||((o.y>=player.y)!==front))continue;c.save();if(o.fl>0)c.filter='brightness(1.7)';v8img(c,'v8gl','pillar',0,o.x,o.y+10,1.5,{sm:false});c.restore()}}

/* ---------------- GLACIA ---------------- */
const CDB=[1.5,1.25,1];
function gSet(S,an){if(S.an!==an){S.an=an;S.af=0}}
function gClamp(b){const B=AB();b.x=cl(b.x,B.x0+150,B.x1-150);b.y=cl(b.y,PIT.y+PIT.ry+70,490)}   // ela fica entre o fosso e as paredes
function pickG(b,S,A){const M=A.g8,d=Math.hypot(player.x-b.x,player.y-b.y),ph=M.ph,L=[],add=(n,w)=>{for(let i=0;i<w;i++)L.push(n)},walls=M.walls.filter(g=>g.kind==='main').length,mn=minions().length;
 if(ph>=1&&S.near>2)return'fuga';
 if(ph>=2&&M.cont<15&&S.lc>5)return'canal';
 if(ph>=1&&(b.hp/b.maxHp<.4||M.cont<30)&&S.ls>8)add('sopro',2);
 if(d<180)add('giro',4);
 if(walls<3&&(d<350||M.cont<50))add('parede',3);
 if(S.sum<=0&&mn<8&&M.cont>=15)add('invoca',3);
 if(d>260)add('chuva',3);else add('chuva',1);
 if(ph>=2&&S.lc>7)add('canal',1);
 let n,tries=0;do n=L[rd()*L.length|0];while(n===S.last&&++tries<6&&L.length>1);return n||'chuva'}
const TELE={parede:.5,chuva:.7,invoca:.8,giro:.6,sopro:.5,fuga:.3,canal:.9};
const RECT={parede:.8,chuva:.9,invoca:.5,giro:1,sopro:1.2,fuga:.6,canal:1.2};
const strong=A=>A.g8.cont>70?1.2:1;
function fireG(b,S,A){const M=A.g8,a=Math.atan2(player.y-b.y,player.x-b.x),k=strong(A);
 switch(S.atk){
  case'parede':{const cx=b.x+Math.cos(a)*130,cy=b.y+Math.sin(a)*130;if(wallBuild(A,cx,cy,a,7,'main'))M.cont=Math.min(100,M.cont+20);NF.shake(2);break}
  case'chuva':{M.cont=Math.max(0,M.cont-5);const px=player.x,py=player.y;for(let i=0;i<12;i++){const ang=rd()*PI2,r=i===0?0:30+rd()*130;const x=cl(px+Math.cos(ang)*r,AB().x0+20,AB().x1-20),y=cl(py+Math.sin(ang)*r,AB().y0+40,AB().y1-20);
    M.fx.push({k:'shard',x,y,t:-i*.08,T:.6});hz({k:'c',x,y,r:24,tw:.6+i*.08,ta:.08,dmg:8*k,col:'#bff0ff'})}snd('whoosh');break}
  case'invoca':{M.cont=Math.max(0,M.cont-15);S.sum=7;const P=PILES.slice().sort((p,q)=>Math.hypot(p[0]-player.x,p[1]-player.y)-Math.hypot(q[0]-player.x,q[1]-player.y)).slice(2);   // dos montes longe do Nick
    const n=Math.min(4,8-minions().length-M.pend.length);for(let i=0;i<n;i++){const p=P[i%2];M.pend.push({x:p[0]+(rd()-.5)*70,y:p[1]+(rd()-.5)*40,t:.75})}NF.shake(1.5);snd('thud');break}   // na arena do chefe o summon do jogo não roda: nascem aqui
  case'giro':{M.cont=Math.max(0,M.cont-5);hz({k:'c',x:b.x,y:b.y-20,r:140,tw:0,ta:.12,dmg:16*k,col:'#dff6ff'});for(let i=0;i<8;i++){const p=pBolt(b.x,b.y-40,i/8*PI2+M.t,190,'#bff0ff',8*k,8);p.v8=1;p.foe8=1}M.fx.push({k:'ring',x:b.x,y:b.y-20,t:0,T:.4});snd('whoosh');NF.shake(2);break}
  case'sopro':{S.ls=0;M.cont=Math.min(100,M.cont+10);wallBuild(A,b.x+Math.cos(a)*90,b.y+Math.sin(a)*90,a,5,'sopro',3);M.fx.push({k:'breath',x:b.x,y:b.y-60,a,t:0,T:.5});break}
  case'fuga':{S.near=0;const ax=b.x-Math.cos(a)*220,ay=b.y-Math.sin(a)*220;S.dash={x0:b.x,y0:b.y,x1:ax,y1:ay,t:0};break}
  case'canal':{S.lc=0;M.cont=Math.max(0,M.cont-5);const L=620,x2=b.x+Math.cos(S.aim)*L,y2=b.y-50+Math.sin(S.aim)*L;hz({k:'l',x:b.x,y:b.y-50,x2,y2,w:70,tw:0,ta:.5,dmg:22*k,col:'#bff0ff'});M.fx.push({k:'beam',x:b.x,y:b.y-50,x2,y2,t:0,T:.5});NF.shake(5);snd('lens');break}}}
function aiG(b,dt){const A=ARN.cur;if(!A||!A.g8)return;const M=A.g8;
 if(!b.g8){b.g8={st:'intro',t:0,at:0,an:'gq_idle',af:0,face:1,cd:1.6,sum:3,near:0,ls:9,lc:9,last:'',chD:0};b.inv=9;
  if(!M.init){M.init=1;wallBuild(A,700,575,Math.PI/2,7,'main');wallBuild(A,430,615,Math.PI/2+.5,5,'main');wallBuild(A,970,615,Math.PI/2-.5,5,'main')}}
 const S=b.g8;S.t+=dt;S.at+=dt;S.af+=dt;S.sum-=dt;S.ls+=dt;S.lc+=dt;b.r=34;b.radius=34;
 const d=Math.hypot(player.x-b.x,player.y-b.y);S.near=d<150?S.near+dt:0;if(!S.dash)S.face=player.x>b.x?-1:1;
 if(S.st==='intro'){gSet(S,'gq_idle');b.inv=9;if(S.t>.3&&!S.l0){S.l0=1;say('Não chegue perto. Aqui ainda tem ódio.');lookPit(1.2)}if(S.t>2.6){S.st='idle';S.at=0;b.inv=0}return}
 if(S.st==='trans'){gSet(S,'gq_a2');b.inv=9;if(S.at>2.2){S.st='idle';S.at=0;b.inv=0;S.cd=.6}return}
 /* fases */
 const hp=b.hp/b.maxHp;
 if(M.ph===0&&(M.cont<50||hp<.6)){M.ph=1;S.st='trans';S.at=0;M.crk=crackCv(A,1);banner('CONTENÇÃO RACHADA','#bff0ff',2);NF.shake(4);lookPit(.8);return}
 if(M.ph===1&&(M.cont<20||hp<.3)){M.ph=2;S.st='trans';S.at=0;M.crk=crackCv(A,2);banner('CANALIZAÇÃO DESESPERADA','#7fa6ff',2.2);NF.shake(6);lookPit(1);return}
 if(M.cont<30&&!S.l30){S.l30=1;say('Não olhe para ele. Olhe para mim.')}
 if(S.dash){const q=S.dash;q.t+=dt;const u=Math.min(1,q.t/.25);b.x=q.x0+(q.x1-q.x0)*u;b.y=q.y0+(q.y1-q.y0)*u;gClamp(b);if(u>=1){S.dash=null;const a=Math.atan2(player.y-b.y,player.x-b.x);wallBuild(A,b.x+Math.cos(a)*100,b.y+Math.sin(a)*100,a,3,'fuga',4)}}
 if(S.st==='stun'){gSet(S,'gq_idle');b.vuln=1.4;if(S.at>.8){S.st='idle';S.at=0;b.vuln=1;S.cd=.8}return}
 if(S.st==='kneel'){gSet(S,'gq_idle');b.vuln=1.6;if(S.at>1){S.st='idle';S.at=0;b.vuln=1;S.cd=.9}return}
 if(S.st==='rec'){gSet(S,'gq_idle');b.vuln=1.3;if(S.at>(RECT[S.atk]||.9)*(M.cont>70?1.15:1)){S.st='idle';S.at=0;b.vuln=1;S.cd=CDB[M.ph]*(M.cont>70?1.25:1)}return}
 if(S.st==='idle'){gSet(S,'gq_idle');const sp=78*(M.cont>70?.8:1),want=d<330?-1:d>470?1:0,a=Math.atan2(player.y-b.y,player.x-b.x);if(want){b.x+=Math.cos(a)*sp*want*dt;b.y+=Math.sin(a)*sp*want*dt}else b.x+=Math.sin(S.t*.7)*30*dt;gClamp(b);
  S.cd-=dt;if(S.cd<=0){S.atk=pickG(b,S,A);S.last=S.atk;S.st='tele';S.at=0;S.chD=0;S.aim=a}return}
 if(S.st==='tele'){const T=TELE[S.atk]||.6;gSet(S,S.atk==='giro'?'gq_spin':S.atk==='chuva'?'gq_a1':'gq_a2');
  if(S.atk==='canal'){if(S.at<.6)S.aim=Math.atan2(player.y-(b.y-50),player.x-b.x);if(S.chD>=b.maxHp*.04){S.st='kneel';S.at=0;M.cont=0;banner('CANALIZAÇÃO INTERROMPIDA','#ffffff',1.4);NF.shake(3);snd('glass');return}}
  if(S.at>=T){fireG(b,S,A);S.st='rec';S.at=0}return}}
function hitG(e,p,d){if(!isG())return;const S=e.g8;if(!S||S.st==='intro'||S.st==='trans')return 1e-6;if(S.st==='tele'&&S.atk==='canal')S.chD+=d;v8fx('hit',p.x,p.y,{s:1.4});const m=e.vuln||1;return m!==1?d*m:undefined}
function drawG(b,c){c=c||ctx;const S=b.g8;if(!S||!okG())return;const n=nG(S.an);let fi;
 if(S.an==='gq_idle')fi=Math.floor(S.af*8)%n;
 else if(S.st==='tele'){const T=TELE[S.atk]||.6;fi=Math.min(n-1,Math.floor(Math.min(1,S.at/T)*(S.an==='gq_spin'?3:n-2)))}
 else if(S.an==='gq_spin'||S.an==='gq_a1'||S.an==='gq_a2')fi=Math.min(n-1,(S.an==='gq_spin'?4:n-2)+Math.floor(S.af*12));
 else fi=Math.floor(S.af*8)%n;
 const ky=S.st==='kneel'?8:0;if(S.st==='kneel'){fi=0}
 c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(b.x,b.y+2,30,9,0,0,PI2);c.fill();c.restore();
 if(b.vuln>1.1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.22+.18*Math.sin(gameTime*14);c.fillStyle=RG(c,b.x,b.y-60,4,80,'#bff0ff','#00000000');c.fillRect(b.x-90,b.y-140,180,170);c.restore()}
 if(S.st==='tele'&&S.atk==='giro'){c.save();c.globalCompositeOperation='lighter';const u=Math.min(1,S.at/(TELE.giro));for(let i=0;i<10;i++){c.globalAlpha=.6*u;c.fillStyle='#dff6ff';c.fillRect(Math.round(b.x-24+i*5),Math.round(b.y-4-u*60*((i*7)%5)/5),2,2)}c.restore()}   // o vestido congela da barra para cima
 v8img(c,'v8gl',S.st==='kneel'?'gq_idle':S.an,fi,Math.round(b.x),Math.round(b.y+ky),GQS,{sm:false,fx:S.face,al:S.st==='intro'?Math.min(1,S.t/1.2):S.st==='kneel'?(.75+.25*Math.sin(gameTime*20)):1});
 if(b.flash>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=b.flash*.6;v8img(c,'v8gl',S.an,fi,Math.round(b.x),Math.round(b.y),GQS,{sm:false,fx:S.face});c.restore()}}

/* ---------------- OSSARION: o braço do fosso ---------------- */
function armUpd(A,dt){const M=A.g8,b=ENC.b;if(!b||!b.g8||G8.death)return;
 if(!M.arm&&M.cont<30&&b.g8.st!=='intro'&&b.g8.st!=='trans'){M.armT-=dt;if(M.armT<=0){M.armT=M.ph>=2?4:6;const x=player.x,y=player.y;M.arm={st:'tele',t:0,x,y};if(!M.armSeen){M.armSeen=1;lookPit(.5)}hz({k:'c',x,y,r:150,tw:.7,ta:.12,dmg:20,col:'#d8d4c8'});snd('thud');NF.shake(1)}}
 const R=M.arm;if(!R)return;R.t+=dt;
 if(R.st==='tele'&&R.t>=.7){R.st='slam';R.t=0;NF.shake(6);snd('thud');v8fx('dust',R.x,R.y,{s:3.6,add:false});if(b&&Math.hypot(b.x-R.x,b.y-R.y)<150){dmgE(b,b.maxHp*.03,'ossarion');b.flash=.15}for(const e of minions())if(Math.hypot(e.x-R.x,e.y-R.y)<150)e.hp=0}
 else if(R.st==='slam'&&R.t>=.9)M.arm=null}
function armDraw(c){const A=ARN.cur,M=A&&A.g8,R=M&&M.arm;if(!R)return;const sx=PIT.x,sy=PIT.y-10,u=R.st==='tele'?Math.min(1,R.t/.7):1-Math.max(0,(R.t-.35)/.55),hx=sx+(R.x-sx)*u,hy=sy+(R.y-40-sy)*u-Math.sin(u*Math.PI)*120,ex=(sx+hx)/2-30,ey=Math.min(sy,hy)-90*u;
 c.save();c.lineCap='round';
 const bone=(x0,y0,x1,y1,w)=>{c.strokeStyle='#6a6458';c.lineWidth=w+4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle='#d8d4c8';c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle='#efece2';c.lineWidth=2;c.beginPath();c.moveTo(x0-2,y0-2);c.lineTo(x1-2,y1-2);c.stroke()};
 if(u>.05){bone(sx,sy,ex,ey,14);bone(ex,ey,hx,hy,11);c.fillStyle='#d8d4c8';c.beginPath();c.arc(ex,ey,10,0,PI2);c.fill();
  for(let i=-2;i<=2;i++){const a=Math.atan2(hy-ey,hx-ex)+i*.32;bone(hx,hy,hx+Math.cos(a)*30,hy+Math.sin(a)*30+(R.st==='slam'?10:0),5)}}
 if(R.st==='tele'){c.globalAlpha=.25+.35*u;c.fillStyle='#0a0606';c.beginPath();c.ellipse(R.x,R.y,150*u,60*u,0,0,PI2);c.fill();c.globalAlpha=.6*u;c.strokeStyle='#d8d4c8';c.setLineDash([10,8]);c.lineDashOffset=-M.t*40;c.lineWidth=2;c.beginPath();c.ellipse(R.x,R.y,150,60,0,0,PI2);c.stroke()}
 c.restore()}

/* ---------------- efeitos, lascas e bichinhos ---------------- */
function fxUpd(A,dt){const M=A.g8;M.t+=dt;for(const g of M.walls){g.t+=dt;g.fl=Math.max(0,g.fl-dt);if(g.ttl&&g.t>g.ttl)wallBreak(A,g,false)}for(const o of M.pillars)o.fl=Math.max(0,(o.fl||0)-dt);
 for(let i=M.fx.length-1;i>=0;i--){const f=M.fx[i];f.t+=dt;if(f.t>f.T+.3)M.fx.splice(i,1)}
 for(let i=M.pend.length-1;i>=0;i--){const q=M.pend[i];q.t-=dt;if(q.t>0)continue;M.pend.splice(i,1);if(G8.death)continue;enemies.push(dimEnemy('fast',q.x,q.y,{gl8:1}));NF.burst(q.x,q.y,'#bff0ff',10,{speed:160})}
 for(let i=M.shards.length-1;i>=0;i--){const s=M.shards[i];s.t+=dt;const b=ENC.b;
  if(Math.hypot(player.x-s.x,player.y-s.y)<30){M.shards.splice(i,1);player.hp=Math.min(player.maxHp,player.hp+4);NF.burst(s.x,s.y,'#bff0ff',8,{speed:120});hudMsg('Lasca: +4 de vida (ela não recolhe)','#bff0ff');continue}
  if(s.t>3&&b&&b.g8){M.shards.splice(i,1);M.cont=Math.min(100,M.cont+5);M.fx.push({k:'fly',x:s.x,y:s.y,x2:b.x,y2:b.y-40,t:0,T:.5})}}
}
function teleG(c,M){const b=ENC.b,S=b&&b.g8;if(!S||S.st!=='tele')return;const T=TELE[S.atk]||.6,k=Math.min(1,S.at/T),t=M.t;
 if(S.atk==='parede'){const a=S.aim,cx=b.x+Math.cos(a)*130,cy=b.y+Math.sin(a)*130,ux=Math.cos(a+Math.PI/2),uy=Math.sin(a+Math.PI/2);c.fillStyle='#dff6ff';for(let i=-7;i<=7;i++){if(Math.abs(i)/7>k)continue;c.globalAlpha=.4+.4*k;c.fillRect(Math.round(cx+ux*i*21)-2,Math.round(cy+uy*i*21)-1,4,2)}c.globalAlpha=1}   // o chão congela antes de subir
 if(S.atk==='canal'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.3+.5*k;c.strokeStyle='#bff0ff';c.lineWidth=3+6*k;c.beginPath();c.moveTo(PIT.x,PIT.y-20);c.lineTo(b.x,b.y-60);c.stroke();
  const lock=S.at>=.6;c.globalAlpha=lock?(((t*20)|0)%2?.9:.4):.35;c.lineWidth=lock?3:1.5;c.setLineDash([12,8]);c.lineDashOffset=-t*60;c.beginPath();c.moveTo(b.x,b.y-50);c.lineTo(b.x+Math.cos(S.aim)*620,b.y-50+Math.sin(S.aim)*620);c.stroke();c.setLineDash([]);c.restore()}
 if(S.atk==='invoca'){c.save();c.globalCompositeOperation='lighter';for(const[x,y]of PILES){c.globalAlpha=.25*k;c.fillStyle=RG(c,x,y,2,70,'#7fe0ff','#7fe0ff00');c.fillRect(x-70,y-70,140,140)}c.restore()}
 if(S.atk==='chuva'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.3*k;c.fillStyle='#dff6ff';c.fillRect(b.x-2,b.y-150-k*40,4,40);c.restore()}}
function fxDraw(c){const A=ARN.cur,M=A&&A.g8;if(!M)return;c.save();safe(teleG,c,M);
 for(const f of M.fx){if(f.t<0)continue;const k=Math.min(1,f.t/f.T);
  if(f.k==='shard'){if(k<1){c.globalAlpha=.25+.45*k;c.fillStyle='#000';c.beginPath();c.ellipse(f.x,f.y,6+18*k,3+8*k,0,0,PI2);c.fill();c.globalAlpha=1;const y=f.y-260*(1-k);c.fillStyle='#dff6ff';c.beginPath();c.moveTo(f.x,y+14);c.lineTo(f.x-5,y-8);c.lineTo(f.x+5,y-8);c.closePath();c.fill();c.fillStyle='#7fd0f0';c.fillRect(f.x-1,y-6,2,14)}
   else if(okG()){c.globalAlpha=Math.max(0,1-(f.t-f.T)/.3);v8img(c,'v8gl','spikes',0,Math.round(f.x),Math.round(f.y+6),.6,{sm:false})}}
  else if(f.k==='ring'){c.globalAlpha=1-k;c.strokeStyle='#dff6ff';c.lineWidth=4;c.beginPath();c.ellipse(f.x,f.y,140*k,70*k,0,0,PI2);c.stroke()}
  else if(f.k==='beam'){c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*.9;c.strokeStyle='#bff0ff';c.lineWidth=70*(1-k*.5);c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x2,f.y2);c.stroke();c.strokeStyle='#ffffff';c.lineWidth=18;c.stroke();c.globalCompositeOperation='source-over'}
  else if(f.k==='breath'){c.globalAlpha=(1-k)*.7;c.fillStyle='#e8fbff';for(let i=0;i<10;i++){const r=20+k*90*(i/10);c.fillRect(f.x+Math.cos(f.a+(i-5)*.08)*r-2,f.y+Math.sin(f.a+(i-5)*.08)*r-2,4,4)}}
  else if(f.k==='fly'){const x=f.x+(f.x2-f.x)*k,y=f.y+(f.y2-f.y)*k-Math.sin(k*Math.PI)*40;c.globalAlpha=1;c.fillStyle='#bff0ff';c.fillRect(x-3,y-3,6,6)}}
 for(const q of M.pend){const k=1-q.t/.75;c.globalAlpha=.3+.5*k;c.strokeStyle='#bff0ff';c.lineWidth=2;c.beginPath();c.arc(q.x,q.y,8+22*k,0,PI2);c.stroke();c.globalAlpha=.15;c.fillStyle='#bff0ff';c.beginPath();c.arc(q.x,q.y,30*(1-k)+6,0,PI2);c.fill()}
 c.globalAlpha=1;for(const s of M.shards){const y=s.y-4-Math.sin(M.t*4+s.x)*3;c.fillStyle='#ffffff';c.beginPath();c.moveTo(s.x,y-8);c.lineTo(s.x+5,y);c.lineTo(s.x,y+8);c.lineTo(s.x-5,y);c.closePath();c.fill();c.fillStyle='#7fe0ff';c.fillRect(s.x-1,y-4,2,8);
  c.globalAlpha=.3+.2*Math.sin(M.t*6);c.globalCompositeOperation='lighter';c.fillStyle=RG(c,s.x,y,1,18,'#7fe0ff','#7fe0ff00');c.fillRect(s.x-18,y-18,36,36);c.globalCompositeOperation='source-over';c.globalAlpha=1;
  if(s.t>2){c.globalAlpha=.6;c.fillStyle='#ffffff';c.fillRect(s.x-12,y+12,24*(1-(s.t-2)),2);c.globalAlpha=1}}
 c.restore()}
/* bichinhos: inimigos rápidos e fracos, desenhados como a fada de gelo; morder tira pouco; morto deixa lasca */
{const _de=dimEnemy;dimEnemy=function(tp,x,y,o){const e=_de.apply(this,arguments);if(o&&o.gl8){e.gl8=1;e.hp=e.maxHp=Math.max(10,Math.round(1.6*(player.damage||20)));e.radius=14;e.speed=125}return e}}
{const _dr=Enemy.prototype.draw;Enemy.prototype.draw=function(){if(!this.gl8||!okG())return _dr.apply(this,arguments);const c=ctx,t=gameTime+this.animPhase,fx=player.x>this.x?-1:1;
 c.save();c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(this.x,this.y+16,12,4,0,0,PI2);c.fill();c.restore();
 v8img(c,'v8gl',this.hitTimer>0?'sp_atk':'sp_idle',Math.floor(t*10)%7,Math.round(this.x),Math.round(this.y-6+Math.sin(t*5)*3),SPS,{sm:false,fx,al:1});
 if(this.hitTimer>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5;v8img(c,'v8gl','sp_idle',Math.floor(t*10)%7,Math.round(this.x),Math.round(this.y-6),SPS,{sm:false,fx});c.restore()}}}
{const _ct=NF.contact;NF.contact=function(dps,src){if(src&&src.gl8)dps=Math.min(dps,14);return _ct.apply(this,arguments.length>1?[dps,src]:[dps])}}

/* ---------------- ganchos do motor ---------------- */
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(!isG())return;const A=ARN.cur;safe(fxUpd,A,dt);safe(armUpd,A,dt);if(G8.sub){G8.sub.t+=dt;if(G8.sub.t>G8.sub.T)G8.sub=null}}}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){if(_rb)_rb.apply(this,arguments);if(isG()){safe(drawWalls,ctx,false);safe(fxDraw,ctx)}}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(isG()){safe(drawWalls,ctx,true);safe(armDraw,ctx);safe(deathG,ctx)}if(_ra)_ra.apply(this,arguments)}}
{const _k=NF.kill;NF.kill=function(e,dr){const gl=e&&e.gl8&&isG();if(gl&&e.hp<=0){const M=ARN.cur.g8;M.mk++;M.shards.push({x:e.x,y:e.y,t:0});NF.burst(e.x,e.y,'#dff6ff',10,{speed:160})}
 const m=e&&e.bd&&e.bd.id==='glacia'&&isG();const r=_k.apply(this,arguments);
 if(m&&e.hp<=0&&!G8.death){const A=ARN.cur,M=A.g8;G8.death={t:0,x:e.x,y:e.y,face:e.g8?e.g8.face:1,secret:M.wb>=3&&M.mk===0};HZ.length=0;enemyProjectiles.length=0;M.arm=null;M.fx.length=0;
  for(const g of M.walls.slice())wallBreak(A,g,false);for(const x of minions()){x.hp=0;NF.burst(x.x,x.y,'#dff6ff',8,{speed:140})}for(let i=enemies.length-1;i>=0;i--)if(enemies[i].gl8)enemies.splice(i,1)}
 return r}}
{const _bs=NF.bossSpawn;NF.bossSpawn=()=>isG()||(ARN.cur&&ARN.cur.id==='geleira_a')?[700,410]:_bs()}
{const _ad=NF.arenaDone;NF.arenaDone=function(A){if(G8.death&&isG()){const args=arguments,me=this;G8.pend=()=>_ad.apply(me,args);return}return _ad.apply(this,arguments)}}
function deathG(c){const D=G8.death;if(!D)return;D.t+=1/60;const n=nG('gq_die'),fi=Math.min(n-1,Math.floor(D.t*6));
 if(D.t>.4&&!D.l1){D.l1=1;say('Solta, por favor. Guarda só o que for leve.')}
 if(D.t>3.4&&!D.l2){D.l2=1;say('Quem te mandou segurar isso?','NICK')}
 if(D.secret&&D.t>1&&!D.s1){D.s1=1;try{inv.add('fragmento',1);hudMsg('Segredo: três paredes sem matar nenhum bichinho · +1 fragmento','#bff0ff')}catch(e){}}
 if(okG()){c.save();c.globalAlpha=D.t>4.6?Math.max(0,1-(D.t-4.6)/.8):1;v8img(c,'v8gl','gq_die',fi,Math.round(D.x),Math.round(D.y),GQS,{sm:false,fx:D.face});c.restore()}
 if(D.t>4.4&&D.t<5.4&&S.particles!==false)NF.burst(D.x+(rd()-.5)*40,D.y-40-rd()*60,rd()<.5?'#ffffff':'#bff0ff',1,{speed:50,size:2});
 if(D.t>1.4&&D.t<3.2&&S.particles!==false){for(let i=0;i<3;i++)NF.burst(PIT.x+(rd()-.5)*200,PIT.y+(rd()-.5)*60-40,rd()<.5?'#d8d4c8':'#bff0ff',1,{speed:60,size:2})}
 if(D.t>5.6){G8.death=null;G8.sub=null;if(G8.pend){const f=G8.pend;G8.pend=null;safe(f)}}}
/* legenda das falas (tela) */
{const _ru=rUI;rUI=function(){_ru.apply(this,arguments);const s=G8.sub;if(!s||!gameActive)return;const c=ctx,a=Math.min(1,s.t*3,(s.T-s.t)*2);if(a<=0)return;c.save();c.globalAlpha=a;c.font="700 14px 'DVPixel',monospace";c.textAlign='center';
 const w=Math.min(VW-30,c.measureText(s.txt).width+40),x=VW/2,y=Math.max(96,VH*.17);c.fillStyle='rgba(6,12,20,.82)';c.fillRect(x-w/2,y-22,w,34);c.strokeStyle=s.who==='NICK'?'#ffd23d':'#bff0ff';c.lineWidth=1;c.strokeRect(x-w/2+.5,y-21.5,w-1,33);
 c.fillStyle=s.who==='NICK'?'#ffd23d':'#bff0ff';c.font="700 10px 'DVPixel',monospace";c.fillText(s.who,x,y-9);c.fillStyle='#f2f6fa';c.font="700 13px 'DVPixel',monospace";c.fillText(s.txt,x,y+7);c.restore()}}
/* barra: vida, contenção (marcas em 30 e 70), paredes e bichinhos */
{const _bb=NF.bossBar;NF.bossBar=(c,b)=>{if(!b||!b.bd||b.bd.id!=='glacia'||!isG())return _bb(c,b);const M=ARN.cur.g8,w=Math.min(360,VW*.46),h=12,x=(VW-w)/2,y=VH-60,k=cl(b.hp/b.maxHp,0,1),ck=cl(M.cont/100,0,1);c.save();
 c.fillStyle='rgba(6,12,20,.88)';c.fillRect(x-10,y-24,w+20,h+44);c.strokeStyle='#9fd8f0';c.lineWidth=2;c.strokeRect(x-10,y-24,w+20,h+44);c.strokeStyle='#2c4a5c';c.lineWidth=1;c.strokeRect(x-6,y-20,w+12,h+36);
 c.fillStyle='#000';c.fillRect(x,y,w,h);const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#7fb8e0');g.addColorStop(1,'#f2fbff');c.fillStyle=g;c.fillRect(x,y,w*k,h);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(x,y,w*k,2);
 for(const q of[.6,.3]){c.fillStyle='#9fd8f0';c.fillRect(x+w*q-1,y-2,2,h+4)}
 const cy=y+h+5;c.fillStyle='#000';c.fillRect(x,cy,w,7);c.fillStyle=M.cont<30?(((gameTime*6)|0)%2?'#ff7aa0':'#c03a5a'):M.cont>70?'#bff0ff':'#5ab8e8';c.fillRect(x,cy,w*ck,7);
 for(const q of[.3,.5,.7]){c.fillStyle=q===.5?'#2c4a5c':'#e8fbff';c.fillRect(x+w*q-1,cy-1,2,9)}
 c.font="700 12px 'DVPixel',monospace";c.textAlign='center';c.fillStyle='#e8fbff';c.fillText('GLACIA · '+['CONTENÇÃO FIRME','CONTENÇÃO RACHADA','CANALIZAÇÃO DESESPERADA'][M.ph],VW/2,y-8);
 c.font="700 9px 'DVPixel',monospace";c.textAlign='left';c.fillStyle='#9fd8f0';c.fillText('CONTENÇÃO '+Math.round(M.cont),x,cy+16);c.textAlign='right';c.fillText('PAREDES '+M.walls.filter(q=>q.kind==='main').length+' · BICHINHOS '+minions().length,x+w,cy+16);c.restore();return true}}
/* entra no lugar do Guardião de Gelo: mesmo mundo, mesma posição na ordem (força 4 · estranheza 3 = 8,5, entre o Rhino e o Drácula) */
BD.push({id:'glacia',n:'GLACIA',c:'#bff0ff',r:34,hp:3300,t:48,cd:22,rate:[2.6,2,1.6],phs:[],move(){},pats:[],ai:aiG,draw:drawG,onPhase:()=>{},onHit:hitG});
FE.glacia=[4,3];ARB['GLACIA']='geleira_a';
BLOOT.glacia={items:[],res:{essencia:4,cristal:8},txt:'GLACIA abriu as mãos e soltou o cajado. O fosso ficou em silêncio.'};
{const d=DIMS.find(x=>x.id==='geleira');if(d){d.boss='glacia';d.bn='GLACIA';d.tl='Mundo · ossuário congelado';d.d='Um ossuário no fundo da geleira. Uma sacerdotisa segura alguma coisa no fosso e não quer que você veja.';d.ene=[['basic',4],['fast',4],['shooter',2],['tank',1]]}
 const c=DIMS.find(x=>x.id==='catedral');if(c){const f0=c.open;c.req='Vença GLACIA';c.open=()=>done6('glacia','geleira')||done6('gelo','geleira')||(f0&&f0())}}
NF.glacia={st:()=>ENC.b&&ENC.b.g8,arena:()=>ARN.cur&&ARN.cur.g8,force:n=>{const b=ENC.b;if(b&&b.g8){b.g8.atk=n;b.g8.st='tele';b.g8.at=0}},say};
}
