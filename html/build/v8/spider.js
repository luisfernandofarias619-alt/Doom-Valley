/* ===== v8.1 · MATER OCULORUM, a Mãe de Mil Olhos (ficha greenspide.txt, com as notas do criador) =====
   Arte e animações: "Spider Boss + Scenario + Hero", de João Gabardo (joaozitocreations); uso autorizado ao criador do
   jogo por e-mail, com crédito ao autor (está em Opções > Sobre).
   O que a ficha pede e as notas do criador mudaram:
   - Ela não fala (nota: "só se expressar visualmente"). É tímida e antissocial: espera atrás dos pilares, espia, ataca
     de pouco em pouco e foge quando o Nick a encara. Encarada por tempo demais, ela cobre os olhos (fica vulnerável) e
     um dos 14 olhos se fecha para sempre. Fechar os 14 é a vitória alternativa da ficha (Cegueira Ritual): cega, ela se
     debate por 20 s e desmonta sozinha.
   - Aviso integrado ao chefe (nota: "algo mais diferente que faça sentido com o Boss"), não formas genéricas:
     fios de teia esticam e vibram onde vai passar um golpe em linha; os olhos dela brilham na direção do leque; os ovos
     aparecem como sombras que crescem antes de cair; teia que gruda é tecida fio a fio antes de prender.
   - Sem tela piscando em verde na troca de fase (nota do criador). Sem a zona que anula sinergias (nota: "não sei").
   - Menor que na ficha (nota: "acho que fica muito grande"): cerca de 2,2 vezes a altura do Nick.
   Fases: A Vigia (100-70%), A Tecelã (70-35%), A Mãe (35-0%). Morder 3 pilares derruba o teto nela (-20% da vida).
   Regra do criador (run 100% sem dano): todo golpe tem aviso de 0,55 s ou mais e uma saída. */
{
const MW=1600,MH=1280,MCX=800,MCY=700,MRR=560;
const isMT=()=>!!(ARN.cur&&ARN.cur.id==='ninho_a');
const MT={b:null,A:null,death:null,pend:null};
const sp=(anim,i,x,y,s,o)=>v8img(ctx,'v8sp',anim,i,x,y,s,o);
const nA=a=>v8n('v8sp',a)||1;
const segD=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1,t=cl(((px-ax)*dx+(py-ay)*dy)/L,0,1);return Math.hypot(px-ax-dx*t,py-ay-dy*t)};
const clickS=()=>{try{v8tone(2400,'square',.04,.05);v8tone(3100,'square',.03,.04,{dl:.05})}catch(e){}};
const growlS=()=>{try{V8S.roar()}catch(e){sfx('phase')}};

/* ---------------- arena: sala circular de azulejos rachados, 4 pilares ---------------- */
function mtBuild(A){A.t=TL;A.mt={acid:[],stains:[],webs:[],threads:[],eggs:[],beams:[],ring:MRR,ringT:MRR,t:0,veil:0,debris:[]};MT.A=A;
 const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const g=cv.getContext('2d'),rn=arRng(7771);
 g.fillStyle='#050705';g.fillRect(0,0,MW,MH);g.save();g.beginPath();g.arc(MCX,MCY,MRR+30,0,PI2);g.clip();
 const T=48;for(let y=0;y<MH;y+=T)for(let x=0;x<MW;x+=T){const v=rn();g.fillStyle=v<.33?'#2a2e2a':v<.66?'#303430':'#262a26';g.fillRect(x+1,y+1,T-2,T-2);g.fillStyle='rgba(255,255,255,.04)';g.fillRect(x+1,y+1,T-2,2)}
 g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=2;for(let k=0;k<70;k++){let x=MCX+(rn()-.5)*MRR*2,y=MCY+(rn()-.5)*MRR*2;g.beginPath();g.moveTo(x,y);for(let s=0;s<5;s++){x+=(rn()-.5)*60;y+=(rn()-.5)*60;g.lineTo(x,y)}g.stroke()}
 for(let k=0;k<45;k++){const x=MCX+(rn()-.5)*MRR*2,y=MCY+(rn()-.5)*MRR*2;g.fillStyle='rgba(120,170,40,'+(.08+rn()*.12)+')';g.beginPath();g.ellipse(x,y,10+rn()*30,6+rn()*16,rn()*3,0,PI2);g.fill()}
 g.restore();g.strokeStyle='#1a1e1a';g.lineWidth=26;g.beginPath();g.arc(MCX,MCY,MRR+30,0,PI2);g.stroke();g.strokeStyle='#3a403a';g.lineWidth=4;g.beginPath();g.arc(MCX,MCY,MRR+18,0,PI2);g.stroke();
 /* teias nos cantos */g.strokeStyle='rgba(230,240,220,.18)';g.lineWidth=1;for(const[cx,cy,s]of[[0,0,1],[MW,0,-1],[0,MH,1],[MW,MH,-1]]){for(let r=40;r<300;r+=36){g.beginPath();for(let a=0;a<=8;a++){const q=(cy?-1:1)*a/8*Math.PI/2,x=cx+s*Math.cos(q)*r,y=cy+Math.abs(Math.sin(q))*r*(cy?-1:1);a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}for(let a=0;a<=6;a++){const q=a/6*Math.PI/2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+s*Math.cos(q)*300,cy+(cy?-1:1)*Math.sin(q)*300);g.stroke()}}
 A.mtcv=cv}
function drPillar(c,o){const x=o.x,y=o.y;c.save();c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,y+10,o.r+8,10,0,0,PI2);c.fill();
 c.fillStyle='#3a3e3a';c.fillRect(x-o.r,y-92,o.r*2,100);c.fillStyle='#4a4e4a';c.fillRect(x-o.r,y-92,o.r*2,8);c.fillStyle='#2a2e2a';c.fillRect(x-o.r,y-10,o.r*2,18);
 c.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<4;k++)c.fillRect(x-o.r+6+k*16,y-80,3,66);if(o.crk){c.strokeStyle='#111';c.lineWidth=2;c.beginPath();c.moveTo(x-10,y-90);c.lineTo(x+4,y-50);c.lineTo(x-6,y-20);c.stroke()}
 c.strokeStyle='rgba(230,240,220,.25)';c.lineWidth=1;c.beginPath();c.moveTo(x-o.r,y-70);c.lineTo(x-o.r-40,y-120);c.moveTo(x+o.r,y-60);c.lineTo(x+o.r+50,y-130);c.stroke();c.restore()}
function mtObst(A){const o=[];for(const[fx,fy]of[[-1,-1],[1,-1],[-1,1],[1,1]])o.push({k:'mpilar',x:MCX+fx*260,y:MCY+fy*210,r:34,solid:1,dr:drPillar,mt:1});return o}
function mtArenaDraw(c,A){if(!A.mtcv)mtBuild(A);const M=A.mt,v=vwR();c.drawImage(A.mtcv,0,0);
 /* fase 3: além do anel, o chão vira vazio com estrelas e veias verdes pulsando */
 if(M.ring<MRR-1){c.save();c.beginPath();c.rect(v.x0-10,v.y0-10,v.x1-v.x0+20,v.y1-v.y0+20);c.arc(MCX,MCY,M.ring,0,PI2,true);c.clip();c.fillStyle='#020302';c.fillRect(v.x0-10,v.y0-10,v.x1-v.x0+20,v.y1-v.y0+20);
  const rn=arRng(55);for(let k=0;k<160;k++){c.fillStyle=k%7?'#d8e8d0':'#c8ff3d';c.globalAlpha=.3+.5*Math.abs(Math.sin(M.t*1.3+k));c.fillRect(rn()*MW,rn()*MH,2,2)}
  c.globalAlpha=.35+.25*Math.sin(M.t*3);c.strokeStyle='#6aff3d';c.lineWidth=3;const rn2=arRng(9);for(let k=0;k<12;k++){let a=rn2()*PI2,r=M.ring+10;c.beginPath();c.moveTo(MCX+Math.cos(a)*r,MCY+Math.sin(a)*r);for(let s=0;s<6;s++){a+=(rn2()-.5)*.3;r+=40+rn2()*40;c.lineTo(MCX+Math.cos(a)*r,MCY+Math.sin(a)*r)}c.stroke()}c.restore();
  c.save();c.strokeStyle='rgba(235,245,225,.55)';c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.arc(MCX,MCY,M.ring-k*5,0,PI2);c.stroke()}c.restore()}
 /* manchas de ácido no chão (o chão é corroído) e poças ativas */
 c.save();for(const s of M.stains){c.globalAlpha=.55;c.fillStyle='#1e2a0a';c.beginPath();c.ellipse(s.x,s.y,s.r,s.r*.6,0,0,PI2);c.fill()}
 for(const p of M.acid){const k=Math.min(1,p.t/.3),f=p.left<.6?p.left/.6:1;c.globalAlpha=.55*k*f;c.fillStyle='#9cdc1c';c.beginPath();c.ellipse(p.x,p.y,p.r,p.r*.62,0,0,PI2);c.fill();c.globalAlpha=.8*k*f;c.fillStyle='#e8ff8a';for(let i=0;i<4;i++){const a=M.t*2+i*1.7;c.fillRect(p.x+Math.cos(a)*p.r*.5,p.y+Math.sin(a*1.3)*p.r*.3,3,3)}}
 /* teias que grudam */
 for(const w of M.webs){const k=w.tw>0?1-w.tw/w.TW:1,f=w.left<.6?w.left/.6:1;c.globalAlpha=(.25+.5*k)*f;c.strokeStyle='#eef6e4';c.lineWidth=1.2;const n=Math.round(10*k)+2;
  for(let i=0;i<n;i++){const a=i/12*PI2;c.beginPath();c.moveTo(w.x,w.y);c.lineTo(w.x+Math.cos(a)*w.r,w.y+Math.sin(a)*w.r*.62);c.stroke()}
  for(let r=w.r*.25;r<=w.r*k;r+=w.r*.22){c.beginPath();c.ellipse(w.x,w.y,r,r*.62,0,0,PI2);c.stroke()}}
 c.restore()}
ARX.ninho_a={n:'Ninho',tipo:'grande',tema:'ninho',cor:'#c8ff3d',limites:'paredes',w:MW,h:MH,zoom:.85,camera:{antecipa:1,chefe:1},surge:{jog:[.5,.88],chefe:'acima'},
 build:mtBuild,draw:mtArenaDraw,obst:mtObst,perigos:['leque','lança','ovos','teia','espiral','mordida','olhar','grito'],regras:{pilares:'ela se esconde atrás; mordidas derrubam'}};
ARB['MATER OCULORUM']='ninho_a';
{const _bs=NF.bossSpawn;NF.bossSpawn=()=>isMT()?[MCX,MCY-200]:_bs()}

/* ---------------- o chefe ---------------- */
function mtInit(b){if(b.mt)return;b.mt={st:'intro',t:0,cd:1.2,stare:0,eyes:14,bites:0,an:'idle',af:0,intro:2.6,ph:0,fcd:0,exp:0,mul:1,spawnT:0,blind:0};b.inv=2.8;MT.b=b;b.y=MCY-200}
const phOf=b=>b.hp/b.maxHp>.7?0:b.hp/b.maxHp>.35?1:2;
const PHN=['A Vigia','A Tecelã','A Mãe'];
function setA(M,an){if(M.an!==an){M.an=an;M.af=0}}
function hideSpot(b){const A=ARN.cur;if(!A)return[MCX,MCY-260];const P=A.obj.filter(o=>o.mt&&!o.dead);if(!P.length){const a=Math.atan2(b.y-player.y,b.x-player.x)+(rd()-.5)*1.2;return[MCX+Math.cos(a)*300,MCY+Math.sin(a)*240]}
 let best=null,bd=1e9;for(const p of P){const a=Math.atan2(p.y-player.y,p.x-player.x),x=p.x+Math.cos(a)*(p.r+70),y=p.y+Math.sin(a)*(p.r+70),d=Math.hypot(x-b.x,y-b.y)+(p===b.mt.lastP?400:0);if(d<bd){bd=d;best=[x,y,p]}}
 b.mt.lastP=best[2];return best}
function inRing(x,y,M){return Math.hypot(x-MCX,y-MCY)<M.ring-30}
function mtAI(b,dt){mtInit(b);const M=b.mt,A=ARN.cur&&ARN.cur.mt;if(!A)return;M.t+=dt;M.af+=dt;M.exp=Math.max(0,M.exp-dt);M.fcd=Math.max(0,M.fcd-dt);
 /* descida pelo fio, de cabeça para baixo */
 if(M.st==='intro'){M.intro-=dt;b.inv=Math.max(b.inv,.3);setA(M,'idle');if(M.intro<=0){M.st='move';M.tgt=hideSpot(b);NF.shake(4);try{V8S.thud()}catch(e){}v8fx('dust',b.x,b.y,{s:3,add:false})}return}
 if(M.st==='dead')return;
 const ph=phOf(b);if(ph!==M.ph&&!M.blind){M.ph=ph;M.st='shriek';M.st2=0;M.at=0;setA(M,'atk3');growlS();NF.shake(5);banner(PHN[ph].toUpperCase(),'#c8ff3d',2);if(ph===2){A.ringT=380}}
 /* encarada: o Nick mirando nela de perto por muito tempo */
 if(!M.blind&&M.st!=='flinch'&&M.st!=='shriek'){let d=player.angle-Math.atan2(b.y-player.y,b.x-player.x);while(d>Math.PI)d-=PI2;while(d<-Math.PI)d+=PI2;const near=Math.hypot(b.x-player.x,b.y-player.y)<560;
  if(Math.abs(d)<.33&&near)M.stare+=dt;else M.stare=Math.max(0,M.stare-dt*.6);
  if(M.stare>[1.4,1.1,.9][M.ph]&&M.fcd<=0&&(M.st==='hide'||M.st==='move'||M.st==='peek')){M.stare=0;M.fcd=3;M.st='flinch';M.at=0;setA(M,'flinch');M.eyes--;v8fx('spark',b.x+(M.face<0?40:-40),b.y-70,{s:2});try{V8S.whisper()}catch(e){}
   if(M.eyes<=0){M.blind=1;M.st='blind';M.at=0;banner('ELA FICOU CEGA','#e8ffd0',2.2)}}}
 M.face=player.x<b.x?1:-1;
 const mv=(tx,ty,sp)=>{const jerk=.35+.65*Math.max(0,Math.sin(M.t*7));const dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy);if(d<4)return true;const s=Math.min(d,sp*jerk*dt);b.x+=dx/d*s;b.y+=dy/d*s;
  const AB0=AB();b.x=cl(b.x,AB0.x0+60,AB0.x1-60);b.y=cl(b.y,AB0.y0+80,AB0.y1-40);return d<12};
 M.at=(M.at||0)+dt;
 if(M.st==='blind'){M.blind+=dt;setA(M,M.at%2<1.4?'walk':'hurt');if(!M.bt||M.at>M.bt){M.bt=M.at+1.2;M.bx=MCX+(rd()-.5)*600;M.by=MCY+(rd()-.5)*460}mv(M.bx,M.by,220);
  if(rd()<dt*.8){const a=rd()*PI2;for(let i=-2;i<=2;i++)glob(b,a+i*.2,150,9)}if(M.blind>20){b.hp=0;M.st='dead';safe(NF.kill,b)}return}
 if(M.st==='move'){setA(M,'walk');if(!M.tgt)M.tgt=hideSpot(b);if(mv(M.tgt[0],M.tgt[1],[230,270,300][M.ph])){M.st='hide';M.at=0;M.wait=[1.4,1.0,.8][M.ph]+rd()*.6}return}
 if(M.st==='hide'){setA(M,'idle');if(M.at>M.wait){M.st='peek';M.at=0;const a=Math.atan2(player.y-b.y,player.x-b.x)+(rd()<.5?1:-1)*1.2;M.px=b.x+Math.cos(a)*90;M.py=b.y+Math.sin(a)*70}return}
 if(M.st==='peek'){setA(M,'walk');if(mv(M.px,M.py,260)||M.at>.8){M.st=pickAtk(b);M.st2=0;M.at=0}return}
 if(M.st==='flinch'){b.vuln=1.6;if(M.at>1.0){b.vuln=1;M.st='move';M.tgt=hideSpot(b)}return}
 if(M.st==='shriek'){if(M.at>1.4){M.st='move';M.tgt=hideSpot(b)}return}
 if(M.st==='stun'||M.st==='kneel'){setA(M,'hurt');b.vuln=2;M.exp=.2;if(M.at>(M.st==='stun'?2:1.5)){b.vuln=1;M.st='move';M.tgt=hideSpot(b)}return}
 safe(ATK[M.st],b,M,A,dt,mv)}
function pickAtk(b){const M=b.mt;const P=[['leque','lanca','ovos','teia'],['leque','lanca','ovos','espiral','mordida','filhotes'],['espiral','mordida','olhar','grito','ovos']][M.ph];let n;do n=P[rd()*P.length|0];while(n===M.last&&P.length>1);
 if(n==='filhotes'&&M.t-M.spawnT<20)n='espiral';M.last=n;return n}
function done(b,next){const M=b.mt;M.st=next||'move';M.at=0;if(M.st==='move')M.tgt=hideSpot(b)}
function glob(b,a,sp,dmg){const p=pBolt(b.x+Math.cos(a)*30,b.y-40+Math.sin(a)*20,a,sp,'#c8ff3d',dmg,9);p.v8=1;p.foe8=1;p.mtg=1;p.draw=function(){const c=ctx;c.save();v8img(c,'v8sp','bullet',(gameTime*14|0)+(this.x|0),this.x,this.y,.75,{rot:Math.atan2(this.vy,this.vx)+Math.PI});c.restore()};return p}
/* ---------------- golpes ---------------- */
const ATK={
 leque(b,M,A){setA(M,'atk2');const a=Math.atan2(player.y-b.y,player.x-b.x);if(M.st2===0){M.st2=1;M.la=a;clickS()}
  if(M.st2===1&&M.at>=.55){M.st2=2;for(let i=-4;i<=4;i++)glob(b,M.la+i*.12,[150,170,185][M.ph],10);try{V8S.whoosh()}catch(e){}}
  if(M.st2===2){b.vuln=1.5;if(M.at>1.55){b.vuln=1;done(b)}}},
 lanca(b,M,A,dt){if(M.st2===0){M.st2=1;M.la=Math.atan2(player.y-b.y,player.x-b.x);M.lx=b.x;M.ly=b.y;growlS();setA(M,'idle')}
  if(M.st2===1){if(M.at>=.9){M.st2=2;M.at=0;setA(M,'atk1');M.hit=0}}
  else if(M.st2===2){const s=880*dt;b.x+=Math.cos(M.la)*s;b.y+=Math.sin(M.la)*s;const AB0=AB();b.x=cl(b.x,AB0.x0+60,AB0.x1-60);b.y=cl(b.y,AB0.y0+80,AB0.y1-40);
   if(!M.hit&&Math.hypot(player.x-b.x,player.y-(b.y-20))<b.r+player.radius){M.hit=1;takeDamage(18,'melee');NF.shake(3)}
   if(M.at>.46){if(M.hit)done(b);else{M.st='stun';M.at=0;v8fx('dust',b.x,b.y,{s:2.4,add:false})}}}},
 ovos(b,M,A){setA(M,M.at<.6?'atk3':'idle');if(M.st2===0){M.st2=1;clickS();const L=[[player.x,player.y]];for(let k=0;k<40&&L.length<[6,7,8][M.ph];k++){const a=rd()*PI2,r=80+rd()*220,x=player.x+Math.cos(a)*r,y=player.y+Math.sin(a)*r;if(!inRing(x,y,A)||L.some(q=>Math.hypot(q[0]-x,q[1]-y)<90))continue;L.push([x,y])}
   L.forEach((q,i)=>A.eggs.push({x:q[0],y:q[1],t:0,T:.6+i*.12}))}if(M.at>1.8)done(b)},
 teia(b,M,A){setA(M,'atk2');if(M.st2===0){M.st2=1;clickS();A.webs.push({x:player.x,y:player.y,r:120,tw:.7,TW:.7,left:3.7})}if(M.at>1.2)done(b)},
 espiral(b,M,A){setA(M,'atk3');if(M.st2===0){M.st2=1;M.sa=rd()*PI2;growlS()}if(M.at>=.9&&M.at<3.9){M.sk=(M.sk||0)+1;if(M.sk%5===0){M.sa+=.32;for(const o of[0,Math.PI])glob(b,M.sa+o,165,9)}}if(M.at>4.4){M.sk=0;done(b)}},
 mordida(b,M,A,dt){if(M.st2===0){M.st2=1;M.la=Math.atan2(player.y-b.y,player.x-b.x);M.lx=b.x;M.ly=b.y;growlS();setA(M,'atk1')}
  if(M.st2===1){M.af=0;if(M.at>=1.0){M.st2=2;M.at=0;M.hit=0}}
  else if(M.st2===2){const s=1000*dt;b.x+=Math.cos(M.la)*s;b.y+=Math.sin(M.la)*s;
   if(!M.hit&&Math.hypot(player.x-b.x,player.y-(b.y-20))<b.r+player.radius){M.hit=1;takeDamage(22,'melee');NF.shake(4)}
   const P=ARN.cur.obj.find(o=>o.mt&&!o.dead&&Math.hypot(o.x-b.x,o.y-b.y)<o.r+b.r);
   if(P){P.dead=1;P.hp=0;P.solid=0;ARN.cur.obj=ARN.cur.obj.filter(o=>o!==P);ARN.near=ARN.cur.obj;M.bites++;NF.shake(7);try{V8S.thud()}catch(e){}v8fx('dust',P.x,P.y-40,{s:4,add:false});for(let k=0;k<14;k++)A.debris.push({x:P.x+(rd()-.5)*60,y:P.y-80,vy:-120-rd()*160,vx:(rd()-.5)*200,t:0});
    if(M.bites===3){b.hp=Math.max(1,b.hp-b.maxHp*.2);banner('O TETO DESABOU SOBRE ELA','#e8ffd0',2.4);NF.shake(10);for(let k=0;k<26;k++)A.debris.push({x:b.x+(rd()-.5)*220,y:b.y-300-rd()*200,vy:200+rd()*200,vx:(rd()-.5)*60,t:0,fall:1})}
    M.st='stun';M.at=0;return}
   const AB0=AB();if(b.x<AB0.x0+60||b.x>AB0.x1-60||b.y<AB0.y0+80||b.y>AB0.y1-40||M.at>.55){b.x=cl(b.x,AB0.x0+60,AB0.x1-60);b.y=cl(b.y,AB0.y0+80,AB0.y1-40);done(b)}}},
 filhotes(b,M){setA(M,'atk3');if(M.st2===0){M.st2=1;M.spawnT=M.t;for(let i=0;i<3;i++){const a=i/3*PI2;safe(summon,'fast',b.x+Math.cos(a)*90,b.y+Math.sin(a)*60,{mtk:1})}clickS()}if(M.at>1.2)done(b)},
 olhar(b,M,A){setA(M,'atk3');if(M.st2===0){M.st2=1;M.k=0;M.nt=0}
  if(M.k<3&&M.at>=M.nt){const a=Math.atan2(player.y-b.y,player.x-b.x);A.beams.push({x:b.x,y:b.y-60,a,t:0,T:.95,on:.3});M.k++;M.nt=M.at+.75;clickS()}
  if(M.k>=3&&M.at>M.nt+1.4){M.st='kneel';M.at=0}},
 grito(b,M,A,dt){setA(M,'atk3');if(M.st2===0){M.st2=1;growlS();const n=30,gap=rd()*n|0;M.ring=[];for(let i=0;i<n;i++){if(i===gap||i===(gap+1)%n)continue;const a=i/n*PI2;M.ring.push({a,r:MRR-20})}}
  if(M.at>=.9&&M.ring){for(const q of M.ring){if(q.dead)continue;q.r-=130*dt;if(q.r<95){q.dead=1;continue}const x=MCX+Math.cos(q.a)*q.r,y=MCY+Math.sin(q.a)*q.r;if(Math.hypot(player.x-x,player.y-y)<16+player.radius*.6&&!q.hit){q.hit=1;takeDamage(12,'proj')}}}
  if(M.at>5.2){M.ring=null;done(b)}}};
/* ---------------- perigos (ovos, ácido, teia, raios, anel do vazio) ---------------- */
function mtHaz(dt){const A=ARN.cur&&ARN.cur.mt;if(!A||!isMT())return;A.t+=dt;const b=MT.b;
 A.ring+=(A.ringT-A.ring)*Math.min(1,dt*.5);if(A.ring<MRR-2&&Math.hypot(player.x-MCX,player.y-MCY)>A.ring&&ENC.st==='active'){A.vt=(A.vt||0)+dt;if(A.vt>.5){A.vt=0;takeDamage(6,'proj')}}
 for(let i=A.eggs.length-1;i>=0;i--){const e=A.eggs[i];e.t+=dt;if(e.t>=e.T){A.eggs.splice(i,1);A.acid.push({x:e.x,y:e.y,r:46,t:0,left:2.5});A.stains.push({x:e.x,y:e.y,r:40});if(A.stains.length>40)A.stains.shift();try{V8S.thud()}catch(err){}
   if(Math.hypot(player.x-e.x,player.y-e.y)<42)takeDamage(14,'proj')}}
 for(let i=A.acid.length-1;i>=0;i--){const p=A.acid[i];p.t+=dt;p.left-=dt;if(p.left<=0){A.acid.splice(i,1);continue}if(p.t>.3&&Math.hypot((player.x-p.x),(player.y-p.y)/.62)<p.r){p.dt=(p.dt||0)+dt;if(p.dt>.45){p.dt=0;takeDamage(6,'proj')}}}
 for(let i=A.webs.length-1;i>=0;i--){const w=A.webs[i];if(w.tw>0)w.tw-=dt;else w.left-=dt;if(w.left<=0)A.webs.splice(i,1)}
 for(let i=A.beams.length-1;i>=0;i--){const q=A.beams[i];q.t+=dt;if(q.t>=q.T&&!q.f){q.f=1;try{V8S.lens()}catch(e){}NF.shake(3);const ex=q.x+Math.cos(q.a)*1600,ey=q.y+Math.sin(q.a)*1600;if(segD(player.x,player.y,q.x,q.y,ex,ey)<20+player.radius*.5)takeDamage(22,'proj')}if(q.t>q.T+q.on)A.beams.splice(i,1)}
 for(let i=A.debris.length-1;i>=0;i--){const d=A.debris[i];d.t+=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=600*dt;if(d.t>1.6)A.debris.splice(i,1)}
 /* filhotes vivos: ela se recupera devagar */
 if(b&&b.hp>0&&enemies.some(e=>e.mtk||(e.o&&e.o.mtk)))b.hp=Math.min(b.maxHp,b.hp+b.maxHp*.006*dt)}
/* teia gruda: metade do deslocamento do frame é desfeito dentro dela */
{let lx=null,ly=null;const _pr=NF.pre;NF.pre=function(dt){lx=player.x;ly=player.y;return _pr.apply(this,arguments)};
 const _po=NF.post;NF.post=function(dt){_po.call(this,dt);safe(mtHaz,dt);if(!isMT()||lx===null)return;const A=ARN.cur.mt;if(!A)return;
  for(const w of A.webs){if(w.tw>0)continue;if(Math.hypot(player.x-w.x,(player.y-w.y)/.62)<w.r){player.x=lx+(player.x-lx)*.5;player.y=ly+(player.y-ly)*.5;break}}}}
/* ---------------- desenho ---------------- */
function teleDraw(c){const A=ARN.cur&&ARN.cur.mt,b=MT.b;if(!A||!isMT())return;const t=A.t;c.save();
 /* sombras dos ovos crescendo e o ovo caindo */
 for(const e of A.eggs){const k=cl(e.t/e.T,0,1);c.fillStyle='rgba(0,0,0,'+(.25+.35*k)+')';c.beginPath();c.ellipse(e.x,e.y,10+32*k,5+14*k,0,0,PI2);c.fill();const y=e.y-260*(1-k);c.fillStyle='#f0f4dc';c.beginPath();c.ellipse(e.x,y,9,12,0,0,PI2);c.fill();c.fillStyle='#c8d4a0';c.fillRect(e.x-3,y-4,3,3)}
 /* fio de teia esticado e vibrando: golpe em linha (lança e mordida) */
 if(b&&b.mt&&(b.mt.st==='lanca'||b.mt.st==='mordida')&&b.mt.st2===1){const M=b.mt,T=M.st==='lanca'?.9:1,k=cl(M.at/T,0,1),L=M.st==='lanca'?420:520,ex=M.lx+Math.cos(M.la)*L,ey=M.ly+Math.sin(M.la)*L,nx=-Math.sin(M.la),ny=Math.cos(M.la);
  c.strokeStyle='rgba(240,250,230,'+(.35+.55*k)+')';c.lineWidth=1+2*k;c.beginPath();for(let i=0;i<=24;i++){const q=i/24,w=Math.sin(q*Math.PI)*Math.sin(t*60+q*20)*(4*(1-k)+1.5);const x=M.lx+(ex-M.lx)*q+nx*w,y=M.ly-20+(ey-M.ly)*q+ny*w;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  if(M.st==='mordida'){c.globalAlpha=.5+.4*Math.sin(t*20);c.fillStyle='#8a1020';c.beginPath();c.arc(ex,ey-20,10+8*k,0,PI2);c.fill();c.globalAlpha=1}}
 /* olhos brilhando na direção do leque */
 if(b&&b.mt&&b.mt.st==='leque'&&b.mt.st2===1){const M=b.mt,k=cl(M.at/.55,0,1);c.globalCompositeOperation='lighter';for(let i=-4;i<=4;i++){const a=M.la+i*.12,L=60+140*k;c.strokeStyle='rgba(220,255,160,'+(.15+.35*k)+')';c.lineWidth=1;c.beginPath();c.moveTo(b.x,b.y-50);c.lineTo(b.x+Math.cos(a)*L,b.y-50+Math.sin(a)*L);c.stroke()}
  for(let i=0;i<7;i++){c.fillStyle='#fff';c.globalAlpha=.5+.5*Math.sin(t*30+i);c.fillRect(b.x-(b.mt.face>0?44:-30)+(i%4)*5,b.y-82+(i>>2)*5,2,2)}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
 /* olhar final: fio de teia que vira raio */
 for(const q of A.beams){const ex=q.x+Math.cos(q.a)*1600,ey=q.y+Math.sin(q.a)*1600;if(q.t<q.T){const k=q.t/q.T;c.strokeStyle='rgba(240,250,230,'+(.25+.6*k)+')';c.lineWidth=1+k*2;c.setLineDash([10*(1-k)+2,6]);c.beginPath();c.moveTo(q.x,q.y);c.lineTo(ex,ey);c.stroke();c.setLineDash([])}
  else{const f=1-(q.t-q.T)/q.on;c.globalCompositeOperation='lighter';c.strokeStyle='rgba(200,255,61,'+f+')';c.lineWidth=34;c.beginPath();c.moveTo(q.x,q.y);c.lineTo(ex,ey);c.stroke();c.strokeStyle='rgba(255,255,255,'+f+')';c.lineWidth=10;c.stroke();c.globalCompositeOperation='source-over'}}
 /* grito: anel de glóbulos se fechando no centro */
 if(b&&b.mt&&b.mt.ring){const M=b.mt;for(const q of M.ring){if(q.dead)continue;const x=MCX+Math.cos(q.a)*q.r,y=MCY+Math.sin(q.a)*q.r;if(M.at<.9){c.globalAlpha=.4+.4*Math.sin(t*16);c.fillStyle='#c8ff3d';c.beginPath();c.arc(x,y,6,0,PI2);c.fill();c.globalAlpha=1}else v8img(c,'v8sp','bullet',(t*14|0)+(q.a*10|0),x,y,.7,{rot:q.a})}
  if(M.at<.9){c.strokeStyle='rgba(232,255,200,.5)';c.setLineDash([6,8]);c.beginPath();c.arc(MCX,MCY,95,0,PI2);c.stroke();c.setLineDash([])}}
 /* escombros */
 for(const d of A.debris){c.fillStyle='#4a4e4a';c.fillRect(d.x-5,d.y-5,10,9);c.fillStyle='#2a2e2a';c.fillRect(d.x-5,d.y+2,10,2)}
 c.restore()}
{const _rb=NF.renderBeforePlayer;NF.renderBeforePlayer=function(){if(_rb)_rb.apply(this,arguments);if(isMT())safe(teleDraw,ctx)}}
function mtDraw(b,c){c=c||ctx;const M=b.mt;if(!M||!ATL.v8sp)return;const n=nA(M.an),loop=M.an==='idle'||M.an==='walk'||M.an==='hurt',fps=M.an==='walk'?16:M.an==='idle'?10:M.an==='atk3'?14:12;
 let fi=Math.floor(M.af*fps);fi=loop?fi%n:Math.min(n-1,fi);
 let y=b.y;if(M.st==='intro'){const k=cl(1-M.intro/2.6,0,1),e=1-Math.pow(1-k,3);y=b.y-420*(1-e);c.save();c.strokeStyle='rgba(235,245,225,.8)';c.lineWidth=2;c.beginPath();c.moveTo(b.x,y-140);c.lineTo(b.x,y-900);c.stroke();c.restore()}
 c.save();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(b.x,b.y+4,90,22,0,0,PI2);c.fill();c.restore();
 const al=b.flash>0?.75:1;if(M.exp>0||b.vuln>1.4){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.2*Math.sin(gameTime*14);c.fillStyle=RG(c,b.x+(M.face>0?40:-40),b.y-60,4,90,'#ff3d3d','#00000000');c.fillRect(b.x-140,b.y-160,280,200);c.restore()}
 c.save();if(M.st==='intro'){c.translate(b.x,y-70);c.scale(1,-1);c.translate(-b.x,-(y-70))}if(M.blind){c.filter='saturate(.4) brightness(.85)'}
 sp(M.an,fi,b.x,y,.82,{fx:M.face>0?1:-1,al});c.restore();
 if(b.flash>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=b.flash*.5;sp(M.an,fi,b.x,y,.82,{fx:M.face>0?1:-1});c.restore()}}
function mtHit(e,p,d){if(!isMT())return;const M=e.mt;if(!M||M.st==='intro'||M.st==='dead')return 1e-6;v8fx('hit',p.x,p.y,{s:1.6});NF.burst&&NF.burst(p.x,p.y,rd()<.5?'#c8ff3d':'#101010',4,{speed:120});
 const m=(e.vuln||1)*(M.exp>0?1.3:1);return m!==1?d*m:undefined}
FE.mater=[6,7];   // força 6, estranheza 7: pontuação 16,5, entre o Oculus (16) e a Anomalia (18,5)
BD.push({id:'mater',n:'MATER OCULORUM',c:'#c8ff3d',r:46,hp:5200,t:60,cd:26,rate:[2.4,1.9,1.5],phs:[.7,.35],move(){},pats:[],ai:mtAI,draw:mtDraw,onPhase:()=>{},onHit:mtHit});
/* ---------------- barra de vida própria (arte do pacote) e olhos restantes ---------------- */
{const _bb=NF.bossBar;NF.bossBar=(c,b)=>{if(!b||!b.bd||b.bd.id!=='mater'||!ATL.v8sp||!atl('v8sp'))return _bb(c,b);const im=atl('v8sp'),L=ATL.v8sp.bar;if(!L)return _bb(c,b);
 const F=L[0],E=L[1],w=Math.min(340,VW*.42),s=w/F[2],h=F[3]*s,x=(VW-w)/2,y=VH-h-12,k=cl(b.hp/b.maxHp,0,1),fillW=F[2]*.745;
 c.save();c.drawImage(im,E[0],E[1],E[2],E[3],x,y,w,h);c.drawImage(im,F[0],F[1],fillW*k+F[2]*.03,F[3],x,y,(fillW*k+F[2]*.03)*s,h);c.drawImage(im,F[0]+F[2]*.75,F[1],F[2]*.25,F[3],x+w*.75,y,w*.25,h);
 const M=b.mt||{eyes:14,ph:0};c.font="700 12px 'DVPixel',monospace";c.textAlign='left';c.fillStyle='#e8ffd0';c.fillText('MATER OCULORUM · '+PHN[M.ph||0]+(M.blind?' · CEGA':''),x+6,y-6);
 for(let i=0;i<14;i++){const ex=x+w-14-i*11,ey=y-11,op=i<M.eyes;c.fillStyle=op?'#f4f8ec':'#2a2e26';c.beginPath();c.ellipse(ex,ey,4,3,0,0,PI2);c.fill();if(op){c.fillStyle='#000';c.fillRect(ex-1,ey-1,2,2)}}
 c.restore();return true}}
/* ---------------- morte: os olhos se apagam, ela se encolhe e desbota ---------------- */
{const _k=NF.kill;NF.kill=function(e,dr){const m=e&&e.bd&&e.bd.id==='mater'&&isMT();const r=_k.apply(this,arguments);if(m&&e.hp<=0&&!MT.death){MT.death={t:0,x:e.x,y:e.y,face:e.mt?e.mt.face:1};MT.b=null;enemyProjectiles.length=0;const A=ARN.cur&&ARN.cur.mt;if(A){A.eggs.length=0;A.beams.length=0;A.webs.length=0;A.acid.length=0}growlS()}return r}}
{const _ad=NF.arenaDone;NF.arenaDone=function(A){if(MT.death&&isMT()){const args=arguments,me=this;MT.pend=()=>_ad.apply(me,args);return}return _ad.apply(this,arguments)}}
function deathDraw(c){const D=MT.death;if(!D)return;D.t+=1/60;const n=nA('death'),fi=Math.min(n-1,Math.floor(D.t*6)),g=cl((D.t-1.2)/2,0,1);
 c.save();c.filter='saturate('+(1-g)+') brightness('+(1-g*.35)+')';c.globalAlpha=D.t>4?Math.max(0,1-(D.t-4)/1.2):1;sp('death',fi,D.x,D.y,.82,{fx:D.face>0?1:-1});c.restore();
 if(D.t>3.6&&D.t<4.6){c.save();c.globalAlpha=.6*(1-Math.abs(D.t-4.1)*2);c.fillStyle='#000';c.beginPath();c.ellipse(D.x,D.y-60,7,4*(1-(D.t-3.6)),0,0,PI2);c.fill();c.restore()}
 if(D.t>5.4){MT.death=null;if(MT.pend){const f=MT.pend;MT.pend=null;safe(f)}banner('O ÚLTIMO OLHO SE FECHOU','#e8ffd0',2.6)}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(isMT())safe(deathDraw,ctx);if(_ra)_ra.apply(this,arguments)}}
/* ---------------- mundo do Ninho e recompensa ---------------- */
MTH.ninho={g:['#0e140c','#111a0e','#142010'],dt:['#1e2a14','#26341a'],ob:'#1a2414',ac:'#c8ff3d',sky:'#040604'};
{const i=DIMS.findIndex(d=>d.id==='templo');DIMS.splice(i+1,0,{id:'ninho',n:'Ninho de Mil Olhos',tipo:'mundo',tl:'Mundo · teias e pilares',boss:'mater',bn:'Mater Oculorum',cor:'#c8ff3d',th:'ninho',
 d:'Um bosque escuro coberto de teia. Algo observa de trás das pedras e desvia o olhar quando você olha de volta.',res:['cristal','essencia','fragmento'],req:'Vença o Oculus Illuminatus',open:()=>done6('illuminati','templo'),ene:[['fast',5],['leech',3],['splitter',2],['shooter',2]]})}
BLOOT.mater={items:[],res:{essencia:6,cristal:5},txt:'Os olhos dela se fecharam um por um. O ninho ficou em silêncio.'};
NF.v8mater={st:()=>MT.b&&MT.b.mt,force:n=>{const b=MT.b;if(b&&b.mt&&ATK[n]){b.mt.st=n;b.mt.st2=0;b.mt.at=0}}};
}
