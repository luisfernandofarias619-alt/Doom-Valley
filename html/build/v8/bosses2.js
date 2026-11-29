/* ===== v8.2 · CHEFES FÁCEIS: DEMÔNIO-LODO, GUARDIÃO DE GELO, GOLEM MECA-PEDRA E CAVALEIRO DE CRISTAL =====
   Golem: "Boss: Mecha-Stone Golem [FREE]", de Kronovi- (uso comercial liberado). Cavaleiro: "Crystal Knight", de Brother
   Daniel (uso liberado com crédito). Segundo bloco: Golem (força 5, estranheza 4 = 11, fraco) · Cavaleiro (6+1,5×4 = 12,
   fraco) · Vesperon (13, médio) · Oculus (16, difícil). Terceiro: Mater (16,5) · Anomalia (18,5) · Espelho (21).
   Arte: "Boss: Demon Slime FREE" e "Frost Guardian FREE", de chierit (chierit.itch.io), CC-BY 4.0 (crédito no jogo).
   Pedido do criador: chefes mais fáceis, seguindo as duas regras dele:
   1) peso: pontuação = força + 1,5 × estranheza, sempre crescendo (mais estranho e mais forte por último);
   2) a cada 4 chefes, 2 fracos, 1 médio e 1 difícil.
   Primeiro bloco: Demônio-Lodo (força 3, estranheza 1 = 4,5, fraco) · Rhino (6,5, fraco) · Guardião de Gelo (força 4,
   estranheza 2 = 7, médio) · Drácula (10,5, difícil).
   Os dois são lentos, legíveis e têm janelas largas de punição. Todo golpe tem aviso de 0,7 s ou mais (regra da run
   100% sem dano): o Demônio-Lodo marca o arco do cutelo no chão com brasas e mostra a sombra das bolas de fogo; o
   Guardião desenha a linha de gelo do soco e a geada onde as estacas vão nascer. */
{
const AW=1400,AH=1050,ACX=700,ACY=560;
const B2={death:null,pend:null};
const B2A=['fosso_a','geleira_a','ruinas_a','caverna_a'];const isB2=()=>!!(ARN.cur&&B2A.includes(ARN.cur.id));
const K2={lodo:{pre:'d_',sc:.9,col:'#ff7a2a',c2:'#ffd23d',fps:{idle:8,walk:10,hit:12,death:9}},gelo:{pre:'f_',sc:1.05,col:'#7fe0ff',c2:'#e8fbff',fps:{idle:8,walk:10,hit:12,death:9}},
 golem:{pre:'g_',sc:2.2,col:'#8fd0e8',c2:'#e0eef4',nat:'R',al:{walk:'idle',hit:'block',atk:'melee'},fps:{idle:6,walk:6,hit:10,death:10,glow:10,buff:10,block:8,cast:8,ranged:10,melee:9}},
 cristal:{pre:'k_',sc:1.45,col:'#9ab8ff',c2:'#e8f0ff',al:{walk:'idle',hit:'cast',death:'tele',atk:'atkL'},fps:{idle:6,walk:6,hit:8,death:6,cast:6,atkL:8,atkR:8,tele:6}}};
const nA2=a=>v8n('v8b2',a)||1;
function floorBuild(A,th){A.t=TL;A.b2={t:0,marks:[],fire:[],spk:[]};const cv=document.createElement('canvas');cv.width=AW;cv.height=AH;const g=cv.getContext('2d'),rn=arRng(th==='fosso'?31:47);
 const P={fosso:{b:'#140806',t:['#2a140c','#301810','#24100a'],l:'rgba(255,255,255,.04)',acc:'255,96,24'},geleira:{b:'#081018',t:['#1a2a3a','#1e3246','#162636'],l:'rgba(255,255,255,.07)',acc:'170,235,255'},ruinas:{b:'#0e0d0b',t:['#2a2824','#302d28','#26241f'],l:'rgba(255,255,255,.05)',acc:'110,170,90'},caverna:{b:'#0a0814',t:['#1c1830','#221c3a','#18142a'],l:'rgba(255,255,255,.06)',acc:'150,170,255'}}[th];
 g.fillStyle=P.b;g.fillRect(0,0,AW,AH);const T=56;for(let y=48;y<AH-48;y+=T)for(let x=48;x<AW-48;x+=T){g.fillStyle=P.t[rn()*3|0];g.fillRect(x+1,y+1,T-2,T-2);g.fillStyle=P.l;g.fillRect(x+1,y+1,T-2,2)}
 for(let k=0;k<55;k++){let x=70+rn()*(AW-140),y=70+rn()*(AH-140);g.strokeStyle='rgba('+P.acc+','+(.2+rn()*.35)+')';g.lineWidth=th==='fosso'?3:2;g.beginPath();g.moveTo(x,y);for(let s=0;s<4;s++){x+=(rn()-.5)*70;y+=(rn()-.5)*70;g.lineTo(x,y)}g.stroke()}
 if(th==='caverna')for(let k=0;k<30;k++){const x=70+rn()*(AW-140),y=70+rn()*(AH-140),h=10+rn()*24;g.fillStyle='rgba(150,180,255,.5)';g.beginPath();g.moveTo(x-5,y);g.lineTo(x,y-h);g.lineTo(x+5,y);g.closePath();g.fill()}
 if(th==='geleira')for(let k=0;k<40;k++){g.fillStyle='rgba(230,250,255,'+(.08+rn()*.12)+')';g.beginPath();g.ellipse(70+rn()*(AW-140),70+rn()*(AH-140),20+rn()*50,8+rn()*18,0,0,PI2);g.fill()}
 g.strokeStyle={fosso:'#3a1a10',geleira:'#2a4a6a',ruinas:'#3a362e',caverna:'#2a2448'}[th];g.lineWidth=44;g.strokeRect(22,22,AW-44,AH-44);A.b2cv=cv}
function arenaDraw(c,A){if(!A.b2cv)return;c.drawImage(A.b2cv,0,0);const M=A.b2,t=M.t,fo=A.id==='fosso_a';
 for(const f of M.fire){const k=Math.min(1,f.left/.4);c.save();c.globalAlpha=.5*k;c.fillStyle='#ff5a1a';c.beginPath();c.ellipse(f.x,f.y,f.r,f.r*.55,0,0,PI2);c.fill();c.globalCompositeOperation='lighter';
  for(let i=0;i<6;i++){const a=t*3+i,fx=f.x+Math.cos(a*1.7)*f.r*.5,fy=f.y+Math.sin(a*1.3)*f.r*.25;c.globalAlpha=.6*k;c.fillStyle=i%2?'#ffd23d':'#ff8a3d';c.fillRect(fx-3,fy-10-((t*40+i*7)%12),6,10)}c.restore()}
 for(const s of M.spk){if(s.crys){const k=Math.min(1,s.left/.3),u=Math.min(1,(1.1-s.left)/.15);c.save();c.globalAlpha=k;v8img(c,'v8b2','k_spike',0,Math.round(s.x),Math.round(s.y),1.5*u,{sm:false});c.restore();continue}const k=Math.min(1,s.left/.3);c.save();c.globalAlpha=k;for(let i=0;i<5;i++){const a=i/5*PI2+s.x,x=s.x+Math.cos(a)*s.r*.45,y=s.y+Math.sin(a)*s.r*.25;c.fillStyle='#dff8ff';c.beginPath();c.moveTo(x-7,y);c.lineTo(x,y-34-(i%2)*10);c.lineTo(x+7,y);c.closePath();c.fill();c.fillStyle='#7fd0f0';c.fillRect(x-1,y-24,2,20)}c.restore()}}
function teleDraw2(c){const A=ARN.cur&&ARN.cur.b2;if(!A||!isB2())return;const t=A.t,fo=ARN.cur.id==='fosso_a';c.save();
 for(const m of A.marks){const k=Math.min(1,m.t/m.T);if(m.k==='fire'){c.fillStyle='rgba(0,0,0,'+(.2+.4*k)+')';c.beginPath();c.ellipse(m.x,m.y,m.r*(.3+.7*k),m.r*.5*(.3+.7*k),0,0,PI2);c.fill();
   const y=m.y-320*(1-k);c.save();c.globalCompositeOperation='lighter';c.fillStyle='#ff8a3d';c.beginPath();c.arc(m.x,y,11,0,PI2);c.fill();c.fillStyle='#fff0a0';c.beginPath();c.arc(m.x,y,5,0,PI2);c.fill();c.restore()}
  else if(m.k==='ice'||m.k==='crys'){c.strokeStyle=m.k==='crys'?'rgba(180,190,255,'+(.35+.5*k)+')':'rgba(220,250,255,'+(.35+.5*k)+')';c.lineWidth=2;c.beginPath();c.ellipse(m.x,m.y,m.r,m.r*.55,0,0,PI2);c.stroke();for(let i=0;i<8;i++){const a=i/8*PI2,r=m.r*k;c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r*.55);c.stroke()}}
  else if(m.k==='land'){c.strokeStyle='rgba(255,140,60,'+(.4+.5*k)+')';c.lineWidth=3;c.setLineDash([10,8]);c.lineDashOffset=-t*40;c.beginPath();c.ellipse(m.x,m.y,m.r,m.r*.55,0,0,PI2);c.stroke();c.setLineDash([]);c.fillStyle='rgba(0,0,0,'+(.15+.3*k)+')';c.beginPath();c.ellipse(m.x,m.y,m.r*k,m.r*.55*k,0,0,PI2);c.fill()}}
 const b=ENC.b;if(b&&b.b2){const S=b.b2;
  if(S.st==='cutelo'&&S.st2===0){const k=Math.min(1,S.at/.85);c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,90,20,'+(.12+.28*k)+')';c.beginPath();c.moveTo(b.x,b.y);c.arc(b.x,b.y,175,S.ca-1.05,S.ca+1.05);c.closePath();c.fill();
   for(let i=0;i<14;i++){const a=S.ca-1.05+2.1*i/13,r=175*(.4+.6*((t*1.7+i*.37)%1));c.fillStyle='#ffd23d';c.globalAlpha=.6*k;c.fillRect(b.x+Math.cos(a)*r-2,b.y+Math.sin(a)*r-2,4,4)}c.restore()}
  if(S.st==='braco'&&S.st2===0){const k=Math.min(1,S.at/.55);c.save();c.strokeStyle='rgba(200,220,230,'+(.25+.5*k)+')';c.lineWidth=2;c.setLineDash([8,8]);c.lineDashOffset=-t*60;c.beginPath();c.moveTo(b.x,b.y-50);c.lineTo(b.x+Math.cos(S.ca)*700,b.y-50+Math.sin(S.ca)*700);c.stroke();c.setLineDash([]);c.restore()}
  if(S.st==='murro'&&S.st2===0){const k=Math.min(1,S.at/.75);c.save();c.fillStyle='rgba(120,100,80,'+(.15+.35*k)+')';c.beginPath();c.ellipse(S.mx,S.my,95,52,0,0,PI2);c.fill();c.strokeStyle='rgba(230,210,180,'+(.3+.5*k)+')';c.lineWidth=2;c.stroke();for(let i=0;i<8;i++){const a=i/8*PI2+t;c.fillStyle='rgba(200,180,150,.7)';c.fillRect(S.mx+Math.cos(a)*95*k-2,S.my+Math.sin(a)*52*k-2,4,4)}c.restore()}
  if(S.st==='laser'&&S.st2===0){const k=Math.min(1,S.at/.9),lock=S.at>.6;c.save();c.strokeStyle=lock?(((t*20)|0)%2?'#ff5a5a':'#fff0f0'):'rgba(255,90,90,.55)';c.lineWidth=lock?3:1.5;c.beginPath();c.moveTo(b.x,b.y-60);c.lineTo(b.x+Math.cos(S.ca)*1500,b.y-60+Math.sin(S.ca)*1500);c.stroke();c.restore()}
  if(S.st==='laser'&&S.st2===1){c.save();c.translate(b.x,b.y-60);c.rotate(S.ca);c.globalCompositeOperation='lighter';const L=ATL.v8b2&&ATL.v8b2.g_laser;if(L){const f=L[Math.floor(S.at*20)%L.length];for(let x=0;x<1500;x+=f[2]*2)c.drawImage(atl('v8b2'),f[0],f[1],f[2],f[3],x,-f[3],f[2]*2,f[3]*2)}c.restore()}
  if(S.st==='corte'&&S.st2===0){const k=Math.min(1,S.at/.7),a0=S.side>0?Math.PI:0;c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(150,180,255,'+(.12+.25*k)+')';c.beginPath();c.moveTo(b.x,b.y-30);c.arc(b.x,b.y-30,155,a0-1.2,a0+1.2);c.closePath();c.fill();for(let i=0;i<10;i++){const a=a0-1.2+2.4*i/9,r=155*(.5+.5*((t*2+i*.3)%1));c.fillStyle='#e8f0ff';c.globalAlpha=.7*k;c.fillRect(b.x+Math.cos(a)*r-2,b.y-30+Math.sin(a)*r-2,3,3)}c.restore()}
  if(S.st==='avanco'&&S.st2>=1&&S.st2<3){const k=Math.min(1,S.at/.8);c.save();c.strokeStyle='rgba(180,200,255,'+(.4+.5*k)+')';c.lineWidth=3;c.setLineDash([6,6]);c.lineDashOffset=t*50;c.beginPath();c.ellipse(S.tx,S.ty,110,60,0,0,PI2);c.stroke();c.setLineDash([]);c.globalAlpha=.25+.3*k;v8img(c,'v8b2','k_idle',0,Math.round(S.tx),Math.round(S.ty),1.45,{sm:false});c.restore()}
  if(S.st==='soco'&&S.st2===0){const k=Math.min(1,S.at/.75),L=320;c.save();for(let i=0;i<=12;i++){const q=i/12;if(q>k)break;const x=b.x+Math.cos(S.ca)*L*q,y=b.y+Math.sin(S.ca)*L*q;c.fillStyle='rgba(220,250,255,.85)';c.beginPath();c.moveTo(x-6,y);c.lineTo(x,y-14);c.lineTo(x+6,y);c.closePath();c.fill()}
   c.strokeStyle='rgba(170,235,255,'+(.3+.5*k)+')';c.lineWidth=2;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x+Math.cos(S.ca)*L,b.y+Math.sin(S.ca)*L);c.stroke();c.restore()}}
 c.restore()}
for(const[id,th,cor]of[['fosso_a','fosso','#ff7a2a'],['geleira_a','geleira','#7fe0ff'],['ruinas_a','ruinas','#8fd0e8'],['caverna_a','caverna','#9ab8ff']])ARX[id]={n:{fosso:'Fosso',geleira:'Geleira',ruinas:'Ruínas',caverna:'Caverna'}[th],tipo:'grande',tema:th,cor,limites:'paredes',w:AW,h:AH,zoom:.9,camera:{antecipa:1,chefe:1},surge:{jog:[.5,.85],chefe:'acima'},build:A=>floorBuild(A,th),draw:arenaDraw,obst:()=>[]};
ARB['DEMÔNIO-LODO']='fosso_a';ARB['GUARDIÃO DE GELO']='geleira_a';ARB['GOLEM MECA-PEDRA']='ruinas_a';ARB['CAVALEIRO DE CRISTAL']='caverna_a';
{const _bs=NF.bossSpawn;NF.bossSpawn=()=>isB2()?[ACX,ACY-220]:_bs()}
/* ---------------- IA ---------------- */
function setA2(S,an){if(S.an!==an){S.an=an;S.af=0}}
function clampIn(b){const B=AB();b.x=cl(b.x,B.x0+50,B.x1-50);b.y=cl(b.y,B.y0+70,B.y1-30)}
function ai2(b,dt){const id=b.bd.id;if(!b.b2){b.b2={st:'enter',t:0,at:0,cd:1.4,an:'idle',af:0,face:1,last:'',hcd:0,jz:0};b.inv=1.6}const S=b.b2,A=ARN.cur&&ARN.cur.b2;if(!A)return;
 S.t+=dt;S.af+=dt;S.at+=dt;S.hcd=Math.max(0,S.hcd-dt);const ph=b.hp/b.maxHp>.5?0:1;if(S.st!=='soco'||S.st2===0)S.face=player.x<b.x?1:-1;
 if(S.st==='enter'){setA2(S,'idle');if(S.t>1.4){S.st='walk';S.at=0}return}
 const d=Math.hypot(player.x-b.x,player.y-(b.y-20));if(d<b.r+player.radius&&S.hcd<=0&&!S.jz&&!S.gone){S.hcd=1;takeDamage({lodo:9,gelo:11,golem:12,cristal:12}[id]||10,'melee')}
 if(S.st==='walk'){setA2(S,'walk');const sp=({lodo:70,gelo:88,golem:55,cristal:85}[id]||80)*(ph?1.2:1);if(d>150){const a=Math.atan2(player.y-b.y,player.x-b.x);b.x+=Math.cos(a)*sp*dt;b.y+=Math.sin(a)*sp*dt;clampIn(b)}
  S.cd-=dt;if(S.cd<=0){S.st=pick2(id,ph,d,S);S.at=0;S.st2=0}return}
 if(S.st==='rec'){setA2(S,'idle');b.vuln=S.rv||1.3;if(S.at>(S.rt||.9)){b.vuln=1;S.rv=S.rt=0;S.st='walk';S.cd=({lodo:1.7,gelo:1.4,golem:1.6,cristal:1.3}[id]||1.5)*(ph?.8:1)}return}
 safe(ATK2[S.st],b,S,A,dt,ph)}
function pick2(id,ph,d,S){const LL={lodo:[['cutelo','brasas'],['cutelo','brasas','anel','pisao']],gelo:[['soco','estacas'],['soco','estacas','nevasca']],golem:[['braco','murro','laser','bloqueio'],['braco','murro','laser','blindagem']],cristal:[['corte','pilar','estrelas'],['corte','pilar','estrelas','avanco']]},CL={lodo:'cutelo',gelo:'soco',golem:'murro',cristal:'corte'};const L=LL[id][ph];let n;
 if(d<230&&rd()<.6)n=CL[id];else do n=L[rd()*L.length|0];while(n===S.last&&L.length>1);S.last=n;return n}
const rec=(S,rv,rt)=>{S.st='rec';S.at=0;S.rv=rv;S.rt=rt};
const ATK2={
 cutelo(b,S){setA2(S,'atk');if(S.st2===0&&S.at<.02)S.ca=Math.atan2(player.y-b.y,player.x-b.x);S.af=S.st2===0?Math.min(S.at,.85)*(7/.85)/20:(7+(S.at-.85)*20)/20;
  if(S.st2===0&&S.at>=.85){S.st2=1;const dx=player.x-b.x,dy=player.y-b.y;let da=Math.atan2(dy,dx)-S.ca;while(da>Math.PI)da-=PI2;while(da<-Math.PI)da+=PI2;if(Math.abs(da)<1.05&&Math.hypot(dx,dy)<178){takeDamage(18,'melee')}NF.shake(3);try{V8S.thud()}catch(e){}}
  if(S.at>1.25)rec(S,1.4,1)},
 brasas(b,S,A,dt,ph){setA2(S,'idle');if(S.st2===0){S.st2=1;const n=ph?4:3;for(let i=0;i<n;i++){const a=rd()*PI2,r=i?60+rd()*90:0;A.marks.push({k:'fire',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,t:0,T:.9+i*.15,r:50})}try{V8S.whoosh()}catch(e){}}if(S.at>1.5)rec(S,1.2,.7)},
 anel(b,S){setA2(S,'atk');S.af=Math.min(.7,S.at);if(S.st2===0&&S.at>=.7){S.st2=1;const n=16,g=rd()*n|0;for(let i=0;i<n;i++){if(i===g||i===(g+1)%n)continue;const a=i/n*PI2;pBolt(b.x,b.y-40,a,125,'#ff7a2a',10,8)}}if(S.at>1.3)rec(S,1.2,.7)},
 pisao(b,S,A){setA2(S,'idle');if(S.st2===0){S.st2=1;S.jx=player.x;S.jy=player.y;S.ox=b.x;S.oy=b.y;A.marks.push({k:'land',x:S.jx,y:S.jy,t:0,T:1,r:110});S.jz=1}
  const k=Math.min(1,S.at/1);b.x=S.ox+(S.jx-S.ox)*k;b.y=S.oy+(S.jy-S.oy)*k;S.jh=Math.sin(k*Math.PI)*160;
  if(S.at>=1&&S.st2===1){S.st2=2;S.jz=0;S.jh=0;clampIn(b);if(Math.hypot(player.x-b.x,player.y-b.y)<110)takeDamage(18,'melee');NF.shake(6);try{V8S.thud()}catch(e){}v8fx('dust',b.x,b.y,{s:3.4,add:false})}
  if(S.at>1.2)rec(S,1.6,1.1)},
 soco(b,S,A,dt){setA2(S,'atk');if(S.st2===0&&S.at<.02){S.ca=Math.atan2(player.y-b.y,player.x-b.x);S.face=Math.cos(S.ca)<0?1:-1}
  if(S.st2===0){S.af=Math.min(S.at,.75)*(6/.75)/18;if(S.at>=.75){S.st2=1;S.at=0;S.hit=0;try{V8S.whoosh()}catch(e){}}}
  else{S.af=(6+S.at*20)/18;if(S.at<.42){b.x+=Math.cos(S.ca)*760*dt;b.y+=Math.sin(S.ca)*760*dt;clampIn(b);if(!S.hit&&Math.hypot(player.x-b.x,player.y-(b.y-20))<b.r+player.radius+6){S.hit=1;takeDamage(18,'melee');NF.shake(3)}}
   else rec(S,S.hit?1.2:1.6,S.hit?.7:1.2)}},
 estacas(b,S,A,dt,ph){setA2(S,'idle');if(S.st2===0){S.st2=1;const L=[[player.x,player.y]];for(let k=0;k<30&&L.length<(ph?6:5);k++){const a=rd()*PI2,r=80+rd()*120,x=player.x+Math.cos(a)*r,y=player.y+Math.sin(a)*r;if(L.some(q=>Math.hypot(q[0]-x,q[1]-y)<80))continue;L.push([x,y])}
   for(const[x,y]of L)A.marks.push({k:'ice',x,y,t:0,T:.9,r:46});try{V8S.glass()}catch(e){}}if(S.at>1.4)rec(S,1.2,.7)},
 nevasca(b,S){setA2(S,'atk');S.af=Math.min(.6,S.at*.5);for(const[tt,i]of[[.6,1],[1.2,2]]){if(S.st2<i&&S.at>=tt){S.st2=i;const a0=Math.atan2(player.y-b.y,player.x-b.x);for(let j=-3;j<=3;j++){const p=pBolt(b.x,b.y-40,a0+j*.16,170,'#bff0ff',9,8);p.v8=1;p.foe8=1}}}if(S.at>1.7)rec(S,1.2,.8)}};
Object.assign(ATK2,{
 braco(b,S){setA2(S,'ranged');if(S.at<.02)S.ca=Math.atan2(player.y-(b.y-50),player.x-b.x);if(S.at<.35)S.ca=Math.atan2(player.y-(b.y-50),player.x-b.x);
  if(S.st2===0&&S.at>=.55){S.st2=1;const p=pBolt(b.x+Math.cos(S.ca)*40,b.y-50+Math.sin(S.ca)*40,S.ca,240,'#c8c8d0',14,14);p.v8=1;p.foe8=1;const a=S.ca;p.draw=function(){v8img(ctx,'v8b2','g_arm',0,this.x,this.y,2,{sm:false,rot:a,fx:Math.cos(a)<0?1:1})};try{V8S.whoosh()}catch(e){}}
  if(S.at>1.1)rec(S,1.3,.8)},
 murro(b,S){setA2(S,'melee');if(S.at<.02){const a=Math.atan2(player.y-b.y,player.x-b.x);S.mx=b.x+Math.cos(a)*70;S.my=b.y+Math.sin(a)*45}S.af=Math.min(S.at,.75)/.75*.4+(S.at>.75?(S.at-.75)*1.2:0);
  if(S.st2===0&&S.at>=.75){S.st2=1;if(Math.hypot((player.x-S.mx)/95,(player.y-S.my)/52)<1)takeDamage(18,'melee');NF.shake(4);try{V8S.thud()}catch(e){}v8fx('dust',S.mx,S.my,{s:2.6,add:false})}
  if(S.at>1.2)rec(S,1.4,.9)},
 laser(b,S){if(S.st2===0){setA2(S,'cast');if(S.at<=.6)S.ca=Math.atan2(player.y-(b.y-60),player.x-b.x);if(S.at>=.9){S.st2=1;S.at=0;S.hit=0;try{V8S.lens()}catch(e){}NF.shake(2)}}
  else{setA2(S,'glow');if(!S.hit){const ex=b.x+Math.cos(S.ca)*1500,ey=b.y-60+Math.sin(S.ca)*1500,dx=ex-b.x,dy=ey-(b.y-60),L=dx*dx+dy*dy,tt=cl(((player.x-b.x)*dx+(player.y-(b.y-60))*dy)/L,0,1),sd=Math.hypot(player.x-b.x-dx*tt,player.y-(b.y-60)-dy*tt);if(sd<22+player.radius*.5){S.hit=1;takeDamage(20,'proj')}}
   if(S.at>.7)rec(S,1.5,1.2)}},
 bloqueio(b,S){setA2(S,'block');b.vuln=.2;if(S.at>1.4){b.vuln=1;S.st='walk';S.cd=.3}},
 blindagem(b,S){if(S.st2===0){setA2(S,'buff');if(S.at>1){S.st2=1;S.at=0;banner('BLINDAGEM DE PEDRA','#c8d8e0',1.4)}}
  else if(S.st2===1){setA2(S,'idle');b.vuln=.35;S.armor=1;const a=Math.atan2(player.y-b.y,player.x-b.x);const d=Math.hypot(player.x-b.x,player.y-b.y);if(d>120){b.x+=Math.cos(a)*50*(1/60);b.y+=Math.sin(a)*50*(1/60);clampIn(b)}if(S.at>5){S.st2=2;S.at=0;S.armor=0;banner('SUPERAQUECIDO','#ffd23d',1.2)}}
  else{setA2(S,'glow');b.vuln=1.7;if(S.at>2.2){b.vuln=1;S.st='walk';S.cd=1}}},
 corte(b,S){if(S.at<.02)S.side=player.x<b.x?1:-1;setA2(S,S.side>0?'atkL':'atkR');S.af=S.st2===0?Math.min(S.at,.7)/.7*1.9/8:(2+(S.at-.7)*12)/8;
  if(S.st2===0&&S.at>=.7){S.st2=1;const dx=player.x-b.x,dy=player.y-(b.y-30),a0=S.side>0?Math.PI:0;let da=Math.atan2(dy,dx)-a0;while(da>Math.PI)da-=PI2;while(da<-Math.PI)da+=PI2;if(Math.abs(da)<1.2&&Math.hypot(dx,dy)<160)takeDamage(18,'melee');S.fx={x:b.x-S.side*70,y:b.y-50,t:0};try{V8S.whoosh()}catch(e){}}
  if(S.at>1.15)rec(S,1.4,.9)},
 pilar(b,S,A,dt,ph){setA2(S,'cast');S.af=S.at<.4?0:.2;if(S.st2===0){S.st2=1;const L=[[player.x,player.y]];for(let k=0;k<30&&L.length<(ph?4:3);k++){const a=rd()*PI2,r=90+rd()*110,x=player.x+Math.cos(a)*r,y=player.y+Math.sin(a)*r;if(L.some(q=>Math.hypot(q[0]-x,q[1]-y)<90))continue;L.push([x,y])}
   for(const[x,y]of L)A.marks.push({k:'crys',x,y,t:0,T:.9,r:44});try{V8S.glass()}catch(e){}}if(S.at>1.4)rec(S,1.2,.7)},
 estrelas(b,S,A,dt,ph){setA2(S,'cast');S.af=.2;for(const[tt,i]of ph?[[.5,1],[1,2]]:[[.5,1]]){if(S.st2<i&&S.at>=tt){S.st2=i;const a0=Math.atan2(player.y-(b.y-40),player.x-b.x);for(let j=-2;j<=2;j++){const p=pBolt(b.x,b.y-40,a0+j*.2,210,'#c8d8ff',10,8);p.v8=1;p.foe8=1;p.draw=function(){v8img(ctx,'v8b2','k_shur',(gameTime*12|0),this.x,this.y,2,{sm:false,rot:gameTime*12})}}}}if(S.at>1.5)rec(S,1.2,.7)},
 avanco(b,S){if(S.st2===0){setA2(S,'tele');if(S.at<.02){const a=rd()*PI2;S.tx=cl(player.x+Math.cos(a)*40,AB().x0+60,AB().x1-60);S.ty=cl(player.y+Math.sin(a)*30,AB().y0+80,AB().y1-30)}if(S.at>.3){S.st2=1;S.at=0;S.gone=1}}
  else if(S.st2===1){if(S.at>.8){S.st2=3;S.at=0;S.gone=0;b.x=S.tx;b.y=S.ty;if(Math.hypot(player.x-b.x,player.y-b.y)<110)takeDamage(18,'melee');NF.shake(4);S.fx={x:b.x,y:b.y-40,t:0};try{V8S.whoosh()}catch(e){}}}
  else{setA2(S,'idle');if(S.at>.4)rec(S,1.5,1)}}});
function haz2(dt){const A=ARN.cur&&ARN.cur.b2;if(!A||!isB2())return;A.t+=dt;
 for(let i=A.marks.length-1;i>=0;i--){const m=A.marks[i];m.t+=dt;if(m.t<m.T)continue;A.marks.splice(i,1);
  if(m.k==='fire'){if(Math.hypot(player.x-m.x,(player.y-m.y)/.55)<m.r)takeDamage(14,'proj');A.fire.push({x:m.x,y:m.y,r:46,left:1.6});NF.shake(1.5)}
  else if(m.k==='ice'){if(Math.hypot(player.x-m.x,(player.y-m.y)/.55)<m.r)takeDamage(16,'proj');A.spk.push({x:m.x,y:m.y,r:m.r,left:1.1});try{V8S.glass()}catch(e){}}
  else if(m.k==='crys'){if(Math.hypot(player.x-m.x,(player.y-m.y)/.55)<m.r)takeDamage(16,'proj');A.spk.push({x:m.x,y:m.y,r:m.r,left:1.1,crys:1});try{V8S.glass()}catch(e){}}}
 for(let i=A.fire.length-1;i>=0;i--){const f=A.fire[i];f.left-=dt;if(f.left<=0){A.fire.splice(i,1);continue}if(Math.hypot(player.x-f.x,(player.y-f.y)/.55)<f.r){f.tk=(f.tk||0)+dt;if(f.tk>.5){f.tk=0;takeDamage(6,'proj')}}}
 for(let i=A.spk.length-1;i>=0;i--){if((A.spk[i].left-=dt)<=0)A.spk.splice(i,1)}}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);safe(haz2,dt)}}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){if(_rb)_rb.apply(this,arguments);if(isB2())safe(teleDraw2,ctx)}}
function draw2(b,c){c=c||ctx;const S=b.b2;if(!S||!ATL.v8b2)return;const K=K2[b.bd.id],an=K.pre+((K.al&&K.al[S.an])||S.an),n=nA2(an),loop=S.an==='idle'||S.an==='walk'||S.an==='glow';if(S.gone)return;
 let fi=(S.an==='atk'||S.an==='atkL'||S.an==='atkR')&&b.bd.id!=='golem'?Math.floor(S.af*(b.bd.id==='cristal'?8:20)):Math.floor(S.af*(K.fps[S.an]||10));const fxs=K.nat==='R'?(S.face>0?-1:1):(b.bd.id==='cristal'?1:(S.face>0?1:-1));fi=loop?fi%n:Math.min(n-1,fi);const jh=S.jh||0;
 c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(b.x,b.y+2,44-jh*.12,13-jh*.03,0,0,PI2);c.fill();c.restore();
 if(b.vuln>1.1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.2*Math.sin(gameTime*14);c.fillStyle=RG(c,b.x,b.y-50,4,80,K.col,'#00000000');c.fillRect(b.x-90,b.y-130,180,170);c.restore()}
 v8img(c,'v8b2',an,fi,Math.round(b.x),Math.round(b.y-jh),K.sc,{sm:false,fx:fxs,al:S.st==='enter'?Math.min(1,S.t/1.2):1});
 if(S.armor){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.15*Math.sin(gameTime*8);v8img(c,'v8b2',an,fi,Math.round(b.x),Math.round(b.y-jh),K.sc,{sm:false,fx:fxs});c.restore()}
 if(S.fx){S.fx.t+=1/60;const L=nA2('k_slash'),fi2=Math.floor(S.fx.t*16);if(fi2<L)v8img(c,'v8b2','k_slash',fi2,Math.round(S.fx.x),Math.round(S.fx.y),3,{sm:false,fx:S.side<0?-1:1});else S.fx=null}
 if(b.flash>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=b.flash*.6;v8img(c,'v8b2',an,fi,Math.round(b.x),Math.round(b.y-jh),K.sc,{sm:false,fx:fxs});c.restore()}}
function hit2(e,p,d){if(!isB2())return;const S=e.b2;if(!S||S.st==='enter'||S.jz||S.gone)return 1e-6;if(S.armor||(S.st==='bloqueio')){v8fx('spark',p.x,p.y,{s:1.6});try{if(rd()<.3)V8S.tink()}catch(e){}}v8fx('hit',p.x,p.y,{s:1.5});const m=e.vuln||1;return m!==1?d*m:undefined}
BD.push({id:'lodo',n:'DEMÔNIO-LODO',c:'#ff7a2a',r:42,hp:2600,t:40,cd:20,rate:[2.6,2,1.6],phs:[.5],move(){},pats:[],ai:ai2,draw:draw2,onPhase:()=>{},onHit:hit2});
BD.push({id:'gelo',n:'GUARDIÃO DE GELO',c:'#7fe0ff',r:42,hp:3000,t:45,cd:22,rate:[2.6,2,1.6],phs:[.5],move(){},pats:[],ai:ai2,draw:draw2,onPhase:()=>{},onHit:hit2});
BD.push({id:'golem',n:'GOLEM MECA-PEDRA',c:'#8fd0e8',r:40,hp:3200,t:50,cd:22,rate:[2.6,2,1.6],phs:[.5],move(){},pats:[],ai:ai2,draw:draw2,onPhase:()=>{},onHit:hit2});
BD.push({id:'cristal',n:'CAVALEIRO DE CRISTAL',c:'#9ab8ff',r:38,hp:3400,t:55,cd:22,rate:[2.6,2,1.6],phs:[.5],move(){},pats:[],ai:ai2,draw:draw2,onPhase:()=>{},onHit:hit2});
FE.lodo=[3,1];FE.gelo=[4,2];FE.golem=[5,4];FE.cristal=[6,4];
/* barra de vida própria (placa escura, cor do chefe, marca da segunda fase) */
{const _bb=NF.bossBar;NF.bossBar=(c,b)=>{if(!b||!b.bd||!K2[b.bd.id])return _bb(c,b);const K=K2[b.bd.id],w=Math.min(340,VW*.42),h=14,x=(VW-w)/2,y=VH-34,k=cl(b.hp/b.maxHp,0,1);c.save();
 c.fillStyle='rgba(10,8,6,.85)';c.fillRect(x-8,y-22,w+16,h+30);c.strokeStyle='#d6a845';c.lineWidth=2;c.strokeRect(x-8,y-22,w+16,h+30);c.fillStyle='#000';c.fillRect(x,y,w,h);
 const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,K.col);g.addColorStop(1,K.c2);c.fillStyle=g;c.fillRect(x,y,w*k,h);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x,y,w*k,3);
 c.fillStyle='#d6a845';c.fillRect(x+w*.5-1,y-2,2,h+4);c.font="700 12px 'DVPixel',monospace";c.textAlign='center';c.fillStyle='#f2e7d0';c.fillText(b.bd.n+(k<.5?' · FÚRIA':''),VW/2,y-7);c.restore();return true}}
/* morte: animação do pacote, depois a recompensa */
{const _k=NF.kill;NF.kill=function(e,dr){const m=e&&e.bd&&K2[e.bd.id]&&isB2();const r=_k.apply(this,arguments);if(m&&e.hp<=0&&!B2.death){B2.death={t:0,x:e.x,y:e.y,id:e.bd.id,face:e.b2?e.b2.face:1};const A=ARN.cur.b2;if(A){A.marks.length=0;A.fire.length=0;A.spk.length=0}enemyProjectiles.length=0}return r}}
{const _ad=NF.arenaDone;NF.arenaDone=function(A){if(B2.death&&isB2()){const args=arguments,me=this;B2.pend=()=>_ad.apply(me,args);return}return _ad.apply(this,arguments)}}
function death2(c){const D=B2.death;if(!D)return;D.t+=1/60;const K=K2[D.id],an=K.pre+((K.al&&K.al.death)||'death'),n=nA2(an),fi=Math.min(n-1,Math.floor(D.t*K.fps.death));c.save();c.globalAlpha=D.t>2.2?Math.max(0,1-(D.t-2.2)/.8):1;v8img(c,'v8b2',an,fi,Math.round(D.x),Math.round(D.y),K.sc,{sm:false,fx:K.nat==='R'?(D.face>0?-1:1):(D.id==='cristal'?1:(D.face>0?1:-1))});c.restore();
 if(D.t>3.1){B2.death=null;if(B2.pend){const f=B2.pend;B2.pend=null;safe(f)}}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(isB2())safe(death2,ctx);if(_ra)_ra.apply(this,arguments)}}
/* mundos novos e recompensas */
MTH.fosso={g:['#1e0e08','#24100a','#2a140c'],dt:['#3a1a0e','#4a2010'],ob:'#2a1410',ac:'#ff7a2a',sky:'#0a0402'};
MTH.geleira={g:['#16242e','#1a2a36','#1e303e'],dt:['#2a4252','#34505e'],ob:'#22343e',ac:'#7fe0ff',sky:'#060c12'};
{const i=DIMS.findIndex(d=>d.id==='contencao');
 DIMS.splice(Math.max(0,i),0,{id:'fosso',n:'Fosso de Brasa',tipo:'mundo',tl:'Mundo · lava e cinza (o mais fácil)',boss:'lodo',bn:'Demônio-Lodo',cor:'#ff7a2a',th:'fosso',d:'Um vale de cinza quente onde algo grande arrasta um cutelo. Bom primeiro passo.',res:['sucata','cristal','essencia'],req:'—',open:()=>1,ene:[['basic',5],['fast',3],['splitter',2]]});
 const j=DIMS.findIndex(d=>d.id==='contencao');
 DIMS.splice(j+1,0,{id:'geleira',n:'Geleira Silenciosa',tipo:'mundo',tl:'Mundo · gelo e silêncio',boss:'gelo',bn:'Guardião de Gelo',cor:'#7fe0ff',th:'geleira',d:'Um campo de gelo onde nada faz barulho, até o Guardião acordar.',res:['cristal','essencia','sucata'],req:'Vença o Rhino',open:()=>done6('rhino','contencao'),ene:[['basic',4],['fast',4],['shooter',2],['tank',1]]})}
MTH.ruinas={g:['#1c1b18','#22201c','#282520'],dt:['#34302a','#3c382f'],ob:'#2a2822',ac:'#8fd0e8',sky:'#08080a'};
MTH.caverna={g:['#141022','#18142a','#1c1830'],dt:['#2a2448','#322a54'],ob:'#201a36',ac:'#9ab8ff',sky:'#06040c'};
{const k=DIMS.findIndex(d=>d.id==='catedral');
 DIMS.splice(k+1,0,{id:'ruinas',n:'Ruínas Mecânicas',tipo:'mundo',tl:'Mundo · pedra e engrenagem',boss:'golem',bn:'Golem Meca-Pedra',cor:'#8fd0e8',th:'ruinas',d:'Ruínas onde uma estátua de pedra e metal ainda guarda a entrada. Ela acorda devagar.',res:['sucata','cristal','essencia'],req:'Vença o Drácula',open:()=>done6('dracula','catedral')||done6('golem','ruinas'),ene:[['basic',4],['tank',3],['shooter',2],['guard',2]]},
  {id:'caverna',n:'Caverna de Cristal',tipo:'mundo',tl:'Mundo · cristais que cantam',boss:'cristal',bn:'Cavaleiro de Cristal',cor:'#9ab8ff',th:'caverna',d:'Uma caverna de cristais azuis. No fundo, um cavaleiro feito do mesmo cristal treina sozinho.',res:['cristal','essencia','fragmento'],req:'Vença o Golem Meca-Pedra',open:()=>done6('golem','ruinas')||done6('cristal','caverna'),ene:[['fast',4],['shooter',3],['rifter',2],['splitter',2]]})}
/* cadeia de desbloqueio na ordem das regras do criador (quem já venceu o chefe de um mundo continua com ele aberto) */
{const req=(id,txt,f)=>{const d=DIMS.find(x=>x.id===id);if(!d)return;const own=d.open;d.req=txt;d.open=()=>f()||(d.boss&&done6(d.boss,d.id))||false};
 req('catedral','Vença o Guardião de Gelo',()=>done6('gelo','geleira'));
 req('cinderfall','Vença o Cavaleiro de Cristal',()=>done6('cristal','caverna'));
 req('anomalia','Vença a Mater Oculorum',()=>done6('mater','ninho'))}
BLOOT.golem={items:[],res:{essencia:4,sucata:8},txt:'O Golem desmontou em pedra e engrenagem.'};
BLOOT.cristal={items:[],res:{essencia:4,cristal:8},txt:'O cavaleiro se desfez em cristal limpo.'};
BLOOT.lodo={items:[],res:{essencia:3,sucata:6},txt:'O Demônio-Lodo virou cinza. O fosso esfriou.'};
BLOOT.gelo={items:[],res:{essencia:4,cristal:6},txt:'O Guardião rachou e voltou a ser gelo parado.'};
NF.v8b2={st:()=>ENC.b&&ENC.b.b2,force:n=>{const b=ENC.b;if(b&&b.b2&&ATK2[n]){b.b2.st=n;b.b2.st2=0;b.b2.at=0}}};
}
