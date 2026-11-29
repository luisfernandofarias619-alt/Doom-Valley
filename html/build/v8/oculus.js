/* ===== v8.0 · OCULUS ILLUMINATUS — refeito pela ficha do criador (oculos.txt) com as folhas novas =====
   Por que refazer: na v7.3 o corpo vinha de quadros de IA de tamanhos diferentes (a animação "pulava" de tamanho), a arena era
   genérica e as falas foram resumidas. Agora:
   - CORPO: um único quadro limpo da folha do criador (olho fechado) é a base; íris, pupila, pálpebras, halo e estilhaços são
     desenhados por código em cima dele. O tamanho nunca muda; a pupila dilata/contrai, olha para o Nick, pisca e persegue.
     Cada fase troca a forma (pedra e ouro opaco -> rachaduras laranja com metal -> forma divina dourada -> branco e ouro).
   - ARENA "Panóptico" (24 x 16 ladrilhos de 64 px): mármore escuro do tileset do criador, triângulo dourado e círculo roxo de runas,
     altar do olho no centro da parede, portões, estandartes, monitores, olhos mecânicos, câmeras, braseiros de chama verde,
     ventilador de teto (sombra girando no chão), vasos destrutíveis e espinhos escondidos. Fase 2: chão racha, metal e canos
     aparecem, espinhos sobem. Fase 3: fora do triângulo vira vazio. Fase 4: as paredes fecham num triângulo perfeito.
   - TELEGRAFIA: linha dourada fina = laser; cone dourado = leque; círculo roxo pulsando = área. Ataque leve: pupila dilata, halo
     acelera, sino agudo (0,55 s). Ataque pesado: o olho todo brilha, bordas da tela escurecem, coro grave, aviso >= 0,9 s.
   - PONTO FRACO: só o olho aberto toma dano; tiro no corpo ou com o olho fechado ricocheteia em faíscas.
     A ficha se contradiz num ponto ("fecha o olho 1,2 s para respirar, e é aí que se atira" x "olho fechado = invulnerável");
     resolvido como na fase 3 da própria ficha: nas janelas de punição ele fica com o olho SEMICERRADO e ofegante, vulnerável.
     Olho FECHADO (teleporte, invocações, chuva, barragem, campo de olhos) = invulnerável.
   - VITÓRIAS: dano no olho; sobrecarga do selo (3 monitores mostram a ordem, atirar nos olhos da parede nessa ordem -> 4 s de
     atordoamento e -25% de vida; errar = glitch + olhos invocados); sobreviver 90 s na forma Absoluta.
   - Falas literais da ficha, em balão (folha de interface do criador) com texto digitado e sussurro sintetizado.
   - Entrada teatral (tochas, monitores, olhos, ventilador, feixe, descida meditando, 2 s de silêncio, o olho abre) e morte em luz
     (racha, halo parte, olho pisca sem controle, fecha pela primeira vez, vira estrela, branco, implosão, poeira dourada).
   - Drops: Pupila do Vigilante, Olho Absoluto, Visão de Código, Chave do Panóptico e (vitória pelo selo) Selo Quebrado.
   O id interno continua 'illuminati' (saves, troféus e conquistas intactos). */
{
const OCW=1920,OCH=1440,OX0=64,OY0=224,OX1=1856,OY1=1376,OCX=960,OCY=830,OCR=480,TL=64;
const OC={b:null,A:null,ph:1,t:0,intro:null,say:null,death:null,puzWin:0,drop:null,mus:null};
const OCSAY={
 intro:'Te videre possum, eu vi o seu primeiro choro, eu vi o seu sonho fugir, eu vi você imaginando, e agora eu vejo sua angústia.',
 laser:'Não pisque.',
 final:'Olhe para mim, olhe para mim, olhe para mim!',
 eye:'Você arrancou um dos meus olhos, agora eu vejo você com mais raiva.',
 divine:'Eu não sou um programa, eu sou a providência, eu sou o motivo de você ter medo do escuro.',
 death:'Se eu fechar os olhos, você deixa de existir, então feche os seus, por favor, feche os seus comigo, eu não quero ficar sozinho no escuro.'};
const isOC=()=>{const A=ARN.cur;return!!(A&&A.id==='panoptico')};
const ocB=()=>{const b=ENC.b;return b&&b.bd&&b.bd.id==='illuminati'&&b.hp>0?b:null};
NF.oc8=()=>OC;
/* ---------- geometria do triângulo ---------- */
const triV=k=>{k=k||1;return[[OCX,OCY-OCR*k],[OCX+OCR*k*.866,OCY+OCR*k*.5],[OCX-OCR*k*.866,OCY+OCR*k*.5]]};
function triD(P,x,y){let m=1e9;for(let i=0;i<3;i++){const a=P[i],b=P[(i+1)%3],ex=b[0]-a[0],ey=b[1]-a[1],L=Math.hypot(ex,ey),cr=(ex*(y-a[1])-ey*(x-a[0]))/L;m=Math.min(m,cr)}return m}   // >0 dentro (distância à borda mais próxima)
function triClamp(P,o,m){for(let it=0;it<3;it++){let moved=false;for(let i=0;i<3;i++){const a=P[i],b=P[(i+1)%3],ex=b[0]-a[0],ey=b[1]-a[1],L=Math.hypot(ex,ey),nx=-ey/L,ny=ex/L,cr=(ex*(o.y-a[1])-ey*(o.x-a[0]))/L;if(cr<m){o.x+=nx*(m-cr);o.y+=ny*(m-cr);moved=true}}if(!moved)break}}
const segD=(px,py,x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,L2=dx*dx+dy*dy||1,t=cl(((px-x0)*dx+(py-y0)*dy)/L2,0,1);return Math.hypot(px-(x0+dx*t),py-(y0+dy*t))};
/* mira preditiva: ponto onde o Nick vai estar quando o tiro chegar ("ele atira em onde você vai estar") */
const PV={x:0,y:0,lx:null,ly:null};
function lead(sx,sy,sp,k){const vx=PV.x*(k===undefined?1:k),vy=PV.y*(k===undefined?1:k),dx=player.x-sx,dy=player.y-sy;const a=vx*vx+vy*vy-sp*sp,b=2*(dx*vx+dy*vy),c=dx*dx+dy*dy;let t;
 if(Math.abs(a)<1e-3)t=-c/(b||-1);else{const D=b*b-4*a*c;if(D<0)t=Math.sqrt(c)/sp;else{const r1=(-b-Math.sqrt(D))/(2*a),r2=(-b+Math.sqrt(D))/(2*a);t=Math.min(r1>0?r1:1e9,r2>0?r2:1e9);if(t>=1e9)t=Math.sqrt(c)/sp}}
 t=cl(t,0,1.1);const B=AB();return[cl(player.x+vx*t,B.x0+10,B.x1-10),cl(player.y+vy*t,B.y0+10,B.y1-10)]}
/* =====================================================================================================
   ARENA
   ===================================================================================================== */
function ocBuild(A){A.t=TL;A.oc={t:0,lit:0,mon:0,eyes:0,fan:0,beam:-1,ph:1,crk:[],holes:[],emb:[],voidK:0,triK:1,wallK:0,glitch:0,flash:0};OC.A=A;
 const rn=arRng(4417);A.oc.tiles=[];
 for(let j=0;j<9;j++)for(let i=0;i<14;i++){const r=rn();A.oc.tiles.push(r<.62?0:r<.84?1:5)}   // lajes de 128 px (14 x 9): 0 lisa, 1 rachada, 5 rachada grande
 /* parede de cima: altar no centro; para fora: portão, estandarte, lajes (uma com monitor, uma com olho mecânico) */
 const W=[],put=(k,x,o)=>W.push(Object.assign({k,x},o||{}));put('altar',OCX);
 for(const s of[-1,1]){let x=OCX+s*(140+116);put('gate',x);x+=s*(116+44);put('slab',x,{f:1});put('flag',x,{f:s<0?0:1});x+=s*86;put('slab',x,{f:0,mon:1});x+=s*86;put('slab',x,{f:3});x+=s*86;put('slab',x,{f:0,eye:1});x+=s*86;put('slab',x,{f:2});x+=s*86;put('slab',x,{f:4});x+=s*86;put('slab',x,{f:5})}
 A.oc.wall=W;
 {const M=W.filter(w=>w.mon).sort((a,b)=>a.x-b.x).map(w=>({x:w.x,y:118}));A.oc.mons=[M[0],{x:OCX,y:74,big:1},M[1]]}
 /* olhos mecânicos do selo: dois na parede de cima, um em cada lateral. Cada um tem o seu símbolo. */
 const top=W.filter(w=>w.eye).sort((a,b)=>a.x-b.x);
 A.oc.weyes=[{x:top[0].x,y:132,sym:-1,sd:0},{x:32,y:(OY0+OY1)/2,sym:-1,sd:-1},{x:OCW-32,y:(OY0+OY1)/2,sym:-1,sd:1},{x:top[1].x,y:132,sym:-1,sd:0}].map(e=>Object.assign(e,{open:0,fl:0,hc:0,ok:0}));
 A.oc.cores=triV(1).map(v=>({x:v[0],y:v[1],ch:0}));
 A.oc.braz=[[OX0+54,OY0+136],[OX0+54,(OY0+OY1)/2+30],[OX0+54,OY1-98],[OX1-54,OY0+136],[OX1-54,(OY0+OY1)/2+30],[OX1-54,OY1-98]].map((p,i)=>({x:p[0],y:p[1],i}));
 A.oc.deco=[{k:'pyramid',x:OX0+86,y:OY0+76,s:.62},{k:'pyramid',x:OX1-86,y:OY0+76,s:.62},{k:'cluster',x:OX0+76,y:OY1-33,s:.6},{k:'cluster',x:OX1-76,y:OY1-33,s:.6,fx:-1},
  {k:'crystal',x:OX0+146,y:OY1-20,s:.42},{k:'crystal',x:OX1-146,y:OY1-20,s:.42},{k:'diamond',x:OX0+236,y:OY0+34,s:.5},{k:'diamond',x:OX1-236,y:OY0+34,s:.5},
  {k:'hourglass',x:OX0+186,y:OY1-12,s:.42},{k:'rubble',x:OX1-216,y:OY1-8,s:.45}];
 /* espinhos escondidos (ladrilhos fixos, longe do centro e da entrada) */
 A.oc.traps=[[3,3],[24,3],[6,8],[21,8],[2,13],[25,13],[9,15],[18,15],[13,2],[14,16]].map(([i,j])=>({x:OX0+i*TL+TL/2,y:OY0+j*TL+TL/2,st:0,t:rd()*2}));
 /* olhos do piso (arena antiga): na fase 2 em diante eles abrem; pisar em todos deixa o Oculus cego e atordoado */
 A.oc.feyes=[[.24,.3],[.76,.3],[.24,.8],[.76,.8]].map(q=>({x:OX0+(OX1-OX0)*q[0],y:OY0+(OY1-OY0)*q[1],open:0,cl:0}));A.oc.feT=6;
 A.oc.ind=[];   // peças industriais da fase 2 (sem canos, cabos e sirenes: o criador pediu para tirar)
 A.oc.ind.push({k:'painel',x:40,y:OY1-240,s:1.8},{k:'terminal',x:OCW-44,y:OY0+246,s:1.8},
  {k:'sucata',x:OX0+126,y:OY1-58,s:1.8},{k:'sucata',x:OX1-126,y:OY0+196,s:1.8,f:2},{k:'barril',x:OX1-106,y:OY1-63,s:1.8,f:1},{k:'placa',x:OX0+266,y:OY1-18,s:1.6,f:1},{k:'aviso',x:OX1-276,y:OY1-16,s:1.6},{k:'cone',x:OX0+356,y:OY1-12,s:1.6});
 OC.ph=1}
function ocObst(A){const o=[],rn=arRng(91);
 const vase=(x,y)=>o.push({k:'vaso',x,y,r:15,solid:1,brk:1,hp:30,mhp:30,dr:drVase,sp:rn()<.5?'urna':'urna2',onBreak:o2=>{sfx('crate');v8fx('dust',o2.x,o2.y-6,{s:2,add:false});NF.burst(o2.x,o2.y,'#3dff7a',12,{speed:180});pickups.push(new Pickup(o2.x,o2.y,rd()<.55?'hp':'xp'))}});
 for(const[fx,fy]of[[.08,.27],[.92,.27],[.08,.68],[.92,.68],[.28,.95],[.72,.95],[.2,.07],[.8,.07]])vase(OX0+(OX1-OX0)*fx,OY0+(OY1-OY0)*fy);
 return o}
function drVase(c,o){if(!atlDraw(c,'tmp',o.sp,0,o.x,o.y+o.r*.7,.62,1)){c.save();c.fillStyle='#3a2a4a';c.beginPath();c.arc(o.x,o.y,o.r,0,PI2);c.fill();c.restore()}
 if(o.fl>0){c.save();c.globalAlpha=.5;c.fillStyle='#fff';c.beginPath();c.arc(o.x,o.y-4,o.r,0,PI2);c.fill();c.restore()}}
/* --- desenho do chão (ao vivo, só o que está na tela; nítido em qualquer densidade) --- */
const SL=128;
function ocFloor(c,A){const O=A.oc,v=vwR(),tg=gameTime,i0=Math.max(0,Math.floor((v.x0-OX0)/SL)),i1=Math.min(13,Math.floor((v.x1-OX0)/SL)),j0=Math.max(0,Math.floor((v.y0-OY0)/SL)),j1=Math.min(8,Math.floor((v.y1-OY0)/SL));
 c.fillStyle='#07060a';c.fillRect(v.x0-4,v.y0-4,v.x1-v.x0+8,v.y1-v.y0+8);
 const T=ATL.v8tp&&ATL.v8tp.floor,im=atl('v8tp'),P=triV(O.triK),vk=O.voidK;
 if(T&&im){c.save();c.imageSmoothingEnabled=true;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=OX0+i*SL,y=OY0+j*SL;const k=O.tiles[j*14+i];
   const f=T[k]||T[0];c.drawImage(im,f[0],f[1],f[2],f[3],x,y,SL,SL)}
  /* decalques: o selo do olho sob o trono dele e olhos nos quatro pontos do círculo */
  const fe=T[4];c.globalAlpha=.85;c.drawImage(im,fe[0],fe[1],fe[2],fe[3],OCX-80,OCY-110,160,160);const f3=T[2];c.globalAlpha=.55;for(const[a,r]of[[0,1],[Math.PI/2,1],[Math.PI,1],[-Math.PI/2,1]]){const x=OCX+Math.cos(a)*OCR*1.2,y=OCY+Math.sin(a)*OCR*1.2;if(y>OY0+40&&y<OY1-40)c.drawImage(im,f3[0],f3[1],f3[2],f3[3],x-40,y-40,80,80)}
  c.globalAlpha=1;c.restore()}
 else{for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){c.fillStyle=(i+j)%2?'#16121c':'#1b1622';c.fillRect(OX0+i*SL,OY0+j*SL,SL,SL)}}
 /* luz: o chão é escuro para os tiros dourados se destacarem; poças de luz vêm dos braseiros, núcleos e do triângulo */
 c.save();c.fillStyle='rgba(6,4,12,.52)';c.fillRect(OX0,OY0,OX1-OX0,OY1-OY0);
 const vg=c.createRadialGradient(OCX,OCY,OCR*.6,OCX,OCY,OCR*2.1);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=vg;c.fillRect(OX0,OY0,OX1-OX0,OY1-OY0);c.restore();
 if(vk>0){c.save();c.beginPath();c.rect(OX0,OY0,OX1-OX0,OY1-OY0);c.moveTo(P[0][0],P[0][1]);c.lineTo(P[2][0],P[2][1]);c.lineTo(P[1][0],P[1][1]);c.closePath();c.clip('evenodd');
  const f=T&&T[6];if(f&&im){c.globalAlpha=vk;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)c.drawImage(im,f[0],f[1],f[2],f[3],OX0+i*SL,OY0+j*SL,SL,SL)}c.restore()}
 /* vazio: brilho roxo fora do triângulo */
 if(vk>0){c.save();c.beginPath();c.rect(OX0,OY0,OX1-OX0,OY1-OY0);c.moveTo(P[0][0],P[0][1]);c.lineTo(P[2][0],P[2][1]);c.lineTo(P[1][0],P[1][1]);c.closePath();
  c.fillStyle='rgba(6,0,16,'+(.45*vk)+')';c.fill('evenodd');c.globalCompositeOperation='lighter';c.globalAlpha=.07*vk*(1+Math.sin(tg*3));c.fillStyle='#7a3dff';c.fill('evenodd');c.restore()}
 /* rachaduras e crateras da fase 2 */
 if(O.crk.length){c.save();c.lineCap='round';for(const k of O.crk){c.strokeStyle='rgba(10,6,4,.9)';c.lineWidth=4;c.beginPath();c.moveTo(k[0][0],k[0][1]);for(const p of k)c.lineTo(p[0],p[1]);c.stroke();
   c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,130,40,'+(.35+.15*Math.sin(tg*4+k[0][0]))+')';c.lineWidth=1.5;c.stroke();c.globalCompositeOperation='source-over'}c.restore()}
 for(const h of O.holes){c.save();c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.ellipse(h.x,h.y,h.r,h.r*.6,0,0,PI2);c.fill();c.strokeStyle='rgba(255,140,50,.25)';c.lineWidth=2;c.stroke();c.restore()}
 for(const e of O.emb){const k=1-e.t/e.d;if(k<=0)continue;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.55*k;c.fillStyle=e.c||'#ff8a2a';c.fillRect(e.x-2,e.y-2,4,4);c.globalAlpha=.18*k;c.beginPath();c.arc(e.x,e.y,9,0,PI2);c.fill();c.restore()}
 ocInlay(c,A)}
/* triângulo dourado gigante e o círculo roxo de runas (vetor, com brilho) */
function ocInlay(c,A){const O=A.oc,tg=gameTime,P=triV(O.triK),Rr=OCR*1.2,ab=.55+.25*Math.sin(tg*1.1)+O.ph*.06+(O.flash||0);
 c.save();
 /* sulco escuro + filete dourado do círculo */
 c.strokeStyle='rgba(8,4,14,.85)';c.lineWidth=12;c.beginPath();c.arc(OCX,OCY,Rr,0,PI2);c.stroke();
 c.globalCompositeOperation='lighter';c.strokeStyle='#8a4dff';c.globalAlpha=.55*ab;c.lineWidth=3;c.stroke();c.lineWidth=1.5;c.globalAlpha=.35*ab;c.beginPath();c.arc(OCX,OCY,Rr+16,0,PI2);c.stroke();c.beginPath();c.arc(OCX,OCY,Rr-16,0,PI2);c.stroke();
 /* runas: glifos geométricos girando devagar entre os dois filetes */
 c.globalAlpha=.6*ab;c.strokeStyle='#c9a6ff';c.lineWidth=1.6;const n=30;for(let i=0;i<n;i++){const a=i/n*PI2+tg*.04,x=OCX+Math.cos(a)*Rr,y=OCY+Math.sin(a)*Rr;c.save();c.translate(x,y);c.rotate(a+Math.PI/2);const g=i%5;c.beginPath();
  if(g===0){c.moveTo(-5,5);c.lineTo(0,-6);c.lineTo(5,5);c.closePath()}else if(g===1){c.arc(0,0,5,0,PI2);c.moveTo(-6,0);c.lineTo(6,0)}else if(g===2){c.moveTo(-5,-5);c.lineTo(5,5);c.moveTo(5,-5);c.lineTo(-5,5)}else if(g===3){c.moveTo(0,-6);c.lineTo(0,6);c.moveTo(-4,-2);c.lineTo(4,-2)}else{c.moveTo(-5,0);c.quadraticCurveTo(0,-8,5,0);c.quadraticCurveTo(0,8,-5,0)}c.stroke();c.restore()}
 /* triângulo: sulco, filete, filete interno */
 c.globalCompositeOperation='source-over';c.globalAlpha=1;c.strokeStyle='rgba(10,6,2,.9)';c.lineWidth=14;c.lineJoin='round';c.beginPath();c.moveTo(P[0][0],P[0][1]);c.lineTo(P[1][0],P[1][1]);c.lineTo(P[2][0],P[2][1]);c.closePath();c.stroke();
 c.globalCompositeOperation='lighter';const g=c.createLinearGradient(OCX-OCR,OCY-OCR,OCX+OCR,OCY+OCR);g.addColorStop(0,'#ffe79a');g.addColorStop(.5,'#ffbf2a');g.addColorStop(1,'#ffe79a');
 c.strokeStyle=g;c.globalAlpha=(O.ph>=4?1:.75)*Math.min(1,ab+.15);c.lineWidth=O.ph>=4?7:5;c.stroke();c.globalAlpha=.18*ab;c.lineWidth=22;c.stroke();
 const Q=triV(O.triK*.88);c.globalAlpha=.4*ab;c.lineWidth=1.5;c.beginPath();c.moveTo(Q[0][0],Q[0][1]);c.lineTo(Q[1][0],Q[1][1]);c.lineTo(Q[2][0],Q[2][1]);c.closePath();c.stroke();
 c.restore();
 /* núcleos ciano nos vértices */
 for(let i=0;i<3;i++){const q=O.cores[i];q.x=P[i][0];q.y=P[i][1];const ch=q.ch;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16+.1*Math.sin(tg*3+i)+ch*.5;c.fillStyle=RG(c,q.x,q.y,2,70+ch*60,'#00f2ff','#00f2ff00');c.fillRect(q.x-140,q.y-140,280,280);c.restore();
  px8(c,'x_ocu','nucleo',Math.floor(tg*(8+ch*16)+i*3)%8,q.x,q.y+16,1.5+ch*.3,1)}}
/* parede de cima, laterais e de baixo */
function ocWalls(c,A){const O=A.oc,tg=gameTime;c.save();c.imageSmoothingEnabled=true;
 const gw=c.createLinearGradient(0,0,0,OY0);gw.addColorStop(0,'#040306');gw.addColorStop(1,'#120e16');c.fillStyle=gw;c.fillRect(0,0,OCW,OY0);
 for(const w of O.wall){if(w.k==='slab')v8img(c,'v8tp','wall',w.f,w.x,OY0+2,1);else if(w.k==='gate')v8img(c,'v8tp','gate',0,w.x,OY0+2,1);else if(w.k==='altar')v8img(c,'v8tp','altar',0,w.x,OY0+30,1)}
 for(const w of O.wall)if(w.k==='flag')v8img(c,'v8tp','flag',w.f,w.x,20,.92);
 /* laterais e baixo: pedra escura com filete dourado */
 const sg=c.createLinearGradient(0,0,TL,0);sg.addColorStop(0,'#0a080d');sg.addColorStop(1,'#1c1622');c.fillStyle=sg;c.fillRect(0,OY0,TL,OCH-OY0);
 const sg2=c.createLinearGradient(OCW,0,OCW-TL,0);sg2.addColorStop(0,'#0a080d');sg2.addColorStop(1,'#1c1622');c.fillStyle=sg2;c.fillRect(OCW-TL,OY0,TL,OCH-OY0);
 const bg=c.createLinearGradient(0,OY1,0,OCH);bg.addColorStop(0,'#1c1622');bg.addColorStop(1,'#060408');c.fillStyle=bg;c.fillRect(0,OY1,OCW,OCH-OY1);
 c.strokeStyle='#b8862a';c.globalAlpha=.75;c.lineWidth=2;c.beginPath();c.moveTo(TL-1,OY0);c.lineTo(TL-1,OY1);c.lineTo(OCW-TL+1,OY1);c.lineTo(OCW-TL+1,OY0);c.stroke();c.globalAlpha=1;
 for(let y=OY0+90;y<OY1;y+=180)for(const x of[TL/2,OCW-TL/2]){c.fillStyle='#2a2230';c.fillRect(x-20,y-10,40,20);c.strokeStyle='#8a6a2a';c.lineWidth=1;c.strokeRect(x-20,y-10,40,20)}
 c.restore();
 /* fase 2+: a pedra cai e o metal aparece */
 if(O.wallK>0)for(const p of O.ind){const f=p.k==='vapor'?Math.floor(tg*6)%4:p.k==='cabo'?Math.floor(tg*8)%4:(p.f||0);c.save();c.globalAlpha=Math.min(1,O.wallK);if(p.rot){c.translate(p.x,p.y);c.rotate(p.rot);px8(c,'x_ocu',p.k,f,0,0,p.s,1)}else px8(c,'x_ocu',p.k,f,p.x,p.y,p.s,1);c.restore()}
 /* monitores (mostram o triângulo; no selo, os símbolos; na fase 3, ruído) */
 for(let i=0;i<O.mons.length;i++){const m=O.mons[i],ms=m.big?2.2:2.6;const on=O.mon>i,glit=O.glitch>0||O.ph>=3&&(tg*7+i)%5<.6;
  if(m.big){c.save();c.strokeStyle='#3a3440';c.lineWidth=3;c.beginPath();c.moveTo(m.x-20,0);c.lineTo(m.x-20,m.y-50);c.moveTo(m.x+20,0);c.lineTo(m.x+20,m.y-50);c.stroke();c.restore()}
  px8(c,'x_ocu','monitor',!on?0:glit?3:1,m.x,m.y,ms,1);if(!on)continue;const sx=m.x,sy=m.y-15*ms;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16;c.fillStyle=RG(c,sx,sy,4,70,'#00f2ff','#00f2ff00');c.fillRect(sx-70,sy-70,140,140);c.restore();
  const s=OC.puz&&OC.puz.sh?OC.puz.sh[i]:-1;
  if(s>=0&&!glit)v8img(c,'v8oc','sym',s,sx,sy,.55,{add:true,al:.9+.1*Math.sin(tg*8)});
  else if(!glit){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#ffd23d';c.lineWidth=1.5;c.globalAlpha=.85;c.beginPath();c.moveTo(sx,sy-9);c.lineTo(sx+9,sy+7);c.lineTo(sx-9,sy+7);c.closePath();c.stroke();
   const L=lpos(sx,sy,player);c.fillStyle='#00f2ff';c.fillRect(L[0]-1,L[1]-1,2,2);c.restore()}}   // o ponto ciano é o Nick (os monitores mostram onde ele está)
 /* olhos mecânicos do selo (seguem o Nick, piscam juntos) */
 const blink=(tg%4.4)<.18;for(let i=0;i<O.weyes.length;i++){const e=O.weyes[i];if(O.eyes<=i)continue;
  const f=blink||e.ok?3:e.sd?(e.sd<0?2:0):(player.x<e.x-60?0:player.x>e.x+60?2:1);c.save();c.fillStyle='#0a0810';c.beginPath();c.ellipse(e.x,e.y-14,30,22,0,0,PI2);c.fill();c.strokeStyle='#5a5a66';c.lineWidth=3;c.stroke();c.restore();
  c.save();if(e.fl>0)c.globalAlpha=.55+.45*Math.sin(tg*50);px8(c,'x_ocu','olho',f,e.x,e.y,2.2,e.sd?-e.sd:player.x<e.x?-1:1);c.restore();
  if(e.sym>=0)v8img(c,'v8oc','sym',e.sym,e.x,e.y+(e.sd?26:22),.36,{add:true,al:e.ok?1:.65})}
 /* câmeras giratórias nos cantos do teto */
 for(const[x,fl]of[[OX0+40,1],[OX1-40,-1]]){px8(c,'x_ocu','camera',(player.x<x)===(fl>0)?1:0,x,52,2,fl);if(O.ph>=2){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.35+.3*Math.sin(tg*9);c.fillStyle='#ff3355';c.fillRect(x-2+fl*14,40,4,4);c.restore()}}
}
const lpos=(sx,sy,p)=>[sx-9+cl((p.x-OX0)/(OX1-OX0),0,1)*18,sy-6+cl((p.y-OY0)/(OY1-OY0),0,1)*13];
/* decoração do chão perto das paredes, braseiros, espinhos */
function ocDecor(c,A){const O=A.oc,tg=gameTime;
 for(const e of O.feyes||[]){if(O.ph<2)break;const k=e.open?.65+.35*Math.sin(tg*6):.35;if(!atlDraw(c,'tmp',e.open?'olho_piso':'olho_verde',0,e.x,e.y+32,.9,1,k)){c.save();c.fillStyle=e.open?'#ffd23d':'#3dff7a';c.globalAlpha=k;c.beginPath();c.arc(e.x,e.y,22,0,PI2);c.fill();c.restore()}
  if(e.open){c.save();c.strokeStyle='#ffd23d';c.lineWidth=2;c.globalAlpha=.8;c.beginPath();c.arc(e.x,e.y,34+Math.sin(tg*5)*3,0,PI2);c.stroke();c.restore()}}for(const d of O.deco)v8img(c,'v8tp',d.k,0,d.x,d.y,d.s,{fx:d.fx});
 for(const b of O.braz){const lit=O.lit>b.i;v8img(c,'v8tp',lit?'braziergreen':'brazier',0,b.x,b.y,.5,{al:lit?1:.55});if(!lit){c.save();c.fillStyle='rgba(0,0,0,.45)';c.fillRect(b.x-18,b.y-90,36,40);c.restore();continue}
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.22+.08*Math.sin(tg*9+b.i);c.fillStyle=RG(c,b.x,b.y-70,4,150,'#3dff7a','#3dff7a00');c.fillRect(b.x-160,b.y-230,320,320);c.restore()}
 for(const s of O.traps){if(s.st===0&&O.ph<2)continue;if(s.st===1){c.save();c.globalAlpha=.4+.4*Math.sin(tg*22);c.strokeStyle='#c070ff';c.lineWidth=2;c.setLineDash([5,4]);c.strokeRect(s.x-26,s.y-26,52,52);c.setLineDash([]);c.restore()}
  else if(s.st===2)atlDraw(c,'tmp','espinhos',0,s.x,s.y+26,.78,1);else{c.save();c.globalAlpha=.5;c.fillStyle='#120c18';c.fillRect(s.x-22,s.y-22,44,44);c.strokeStyle='#4a3a5a';c.strokeRect(s.x-22,s.y-22,44,44);c.restore()}}}
function ocArenaDraw(c,A){if(!A.oc)return;ocFloor(c,A);ocWalls(c,A);ocDecor(c,A)}
ARX.panoptico={n:'Panóptico',tipo:'grande',tema:'templo',cor:'#ffd23d',limites:'paredes',w:OCW,h:OCH,zoom:.8,camera:{antecipa:1,chefe:1},surge:{jog:[.5,.9],chefe:'acima'},
 build:ocBuild,draw:ocArenaDraw,obst:ocObst,perigos:['laser','leque','ondas','vazio','selo absoluto'],eventos:{fase:'a sala se divide, encolhe e vira um triângulo'},regras:{paredes:'absorvem tiros',olho:'só o olho aberto toma dano'}};
ARB['OCULUS ILLUMINATUS']='panoptico';
{const _AB=AB;AB=function(){const A=ARN.cur;if(A&&A.id==='panoptico')return{x0:OX0,y0:OY0,x1:OX1,y1:OY1};return _AB()}}
{const _bs=NF.bossSpawn;NF.bossSpawn=()=>isOC()?[OCX,OCY-30]:_bs()}
{const _be=NF.bossEntryY;NF.bossEntryY=b=>isOC()&&b?b.y:_be(b)}
/* =====================================================================================================
   O CHEFE: estado do olho, halo e forma
   ===================================================================================================== */
const EYE={open:0,to:0,dil:.4,td:.4,lx:0,ly:0,glow:0,tg:0,pant:0,bl:0,spin:0,big:1,tbig:1};
const HALO={a:0,sp:.6,tsp:.6,tilt:0,sun:0};
function ocMeta(){const L=ATL.v8oc&&ATL.v8oc.body;return L?L[0]:null}
const KS=.76;   // escala do corpo no mundo (o quadro tem 231 px; o chefe fica com ~3x a altura do Nick)
const ALM={aw:25.5,ah:19.5,R:26.4,cy:0};   // amêndoa do olho no quadro (rig_oculus.py)
function almond(c,cx,cy,aw,ah){const R=(aw*aw+ah*ah)/(2*ah),a=Math.asin(aw/R);c.beginPath();c.arc(cx,cy+R-ah,R,-Math.PI/2-a,-Math.PI/2+a);c.arc(cx,cy-R+ah,R,Math.PI/2-a,Math.PI/2+a);c.closePath()}
function drawEye(c,x,y,k,ph){const op=EYE.open;if(op<=.02)return;const aw=ALM.aw*k*EYE.big,ah=ALM.ah*k*EYE.big,tg=gameTime;
 c.save();almond(c,x,y,aw,ah);c.clip();
 /* pálpebras: só a faixa entre as duas linhas de pálpebra mostra a íris */
 const oh=ah*op;c.beginPath();c.ellipse(x,y,aw*1.05,Math.max(.5,oh),0,0,PI2);c.clip();
 const cols=ph>=4?['#ffffff','#fff3c4','#ffd56a','#c8902a']:ph===3?['#fffbe0','#ffe066','#ffb21a','#9a5a00']:ph===2?['#fff0b0','#ffb02a','#ff6a10','#8a2000']:['#fff6b0','#ffd23d','#ff9a1a','#a85000'];
 const g=c.createRadialGradient(x,y,1,x,y,aw*1.05);g.addColorStop(0,cols[0]);g.addColorStop(.32,cols[1]);g.addColorStop(.72,cols[2]);g.addColorStop(1,cols[3]);c.fillStyle=g;c.fillRect(x-aw-2,y-ah-2,aw*2+4,ah*2+4);
 /* estrias da íris */
 c.globalAlpha=.25;c.strokeStyle=cols[3];c.lineWidth=Math.max(.6,k*.9);for(let i=0;i<14;i++){const a=i/14*PI2;c.beginPath();c.moveTo(x+Math.cos(a)*aw*.25,y+Math.sin(a)*ah*.25);c.lineTo(x+Math.cos(a)*aw*.95,y+Math.sin(a)*ah*.95);c.stroke()}c.globalAlpha=1;
 /* pupila vertical: largura = dilatação; posição = para onde ele olha */
 const px=x+EYE.lx*aw*.42,py=y+EYE.ly*ah*.28,pw=(1.6+EYE.dil*7.5)*k*EYE.big,phh=ah*(.78+EYE.dil*.12);
 c.save();c.translate(px,py);if(EYE.spin)c.rotate(EYE.spin);c.fillStyle='rgba(120,20,0,.55)';c.beginPath();c.ellipse(0,0,pw+1.5*k,phh+1*k,0,0,PI2);c.fill();c.fillStyle='#0a0400';c.beginPath();c.ellipse(0,0,pw,phh,0,0,PI2);c.fill();c.restore();
 c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(x-aw*.3,y-ah*.38,2.6*k*EYE.big,1.8*k*EYE.big,-.4,0,PI2);c.fill();
 if(EYE.glow>0){c.globalCompositeOperation='lighter';c.globalAlpha=EYE.glow*.8;c.fillStyle=RG(c,x,y,2,aw*1.2,'#fffbe0','#ffd23d00');c.fillRect(x-aw*1.3,y-ah*1.3,aw*2.6,ah*2.6)}
 c.restore();
 /* linha das pálpebras (contorno escuro + filete dourado) */
 if(op<.98){c.save();c.strokeStyle='#120c08';c.lineWidth=2.4*k;c.beginPath();c.ellipse(x,y,aw*.98,Math.max(.5,oh),0,0,PI2);c.stroke();c.strokeStyle='rgba(255,200,80,.5)';c.lineWidth=1*k;c.stroke();c.restore()}}
function drawHalo(c,x,y,k,b){const tg=gameTime,h=HALO,sun=h.sun,rx=46*k*1.25,ry=11*k*1.25;
 if(sun>0){c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(h.a*.25);c.globalAlpha=.55*sun;for(let i=0;i<16;i++){c.rotate(PI2/16);c.fillStyle=i%2?'#ffd23d':'#fff3c0';c.beginPath();c.moveTo(-5*k,0);c.lineTo(0,-(95+12*Math.sin(tg*3+i))*k*sun);c.lineTo(5*k,0);c.fill()}
  c.globalAlpha=.7*sun;c.fillStyle=RG(c,0,0,4,60*k,'#fffbe0','#ffd23d00');c.beginPath();c.arc(0,0,60*k,0,PI2);c.fill();c.restore()}
 c.save();c.translate(x,y);c.rotate(h.tilt+(b&&b.stun8>0?Math.sin(tg*7)*.35:0));c.globalCompositeOperation='lighter';
 c.strokeStyle=OC.ph>=4?'#fffbe8':OC.ph===2?'#ffb36b':'#ffd23d';c.lineWidth=(2.5+Math.min(3,h.sp*.4))*k*1.4;c.globalAlpha=.85;c.beginPath();c.ellipse(0,0,rx,ry,0,0,PI2);c.stroke();
 c.lineWidth=1*k;c.globalAlpha=.4;c.beginPath();c.ellipse(0,0,rx+3*k,ry+1.5*k,0,0,PI2);c.stroke();
 for(let i=0;i<8;i++){const a=h.a+i/8*PI2,s=Math.sin(a);c.globalAlpha=.55+.45*s;c.fillStyle='#fff6c8';const sz=(1.5+s*1.2)*k*1.3;c.fillRect(Math.cos(a)*rx-sz,Math.sin(a)*ry-sz,sz*2,sz*2)}
 c.restore()}
function drawShards(c,x,y,k,front){const n=OC.ph>=3?10:6,tg=gameTime;for(let i=0;i<n;i++){const a=tg*(.5+OC.ph*.12)+i/n*PI2,s=Math.sin(a);if((s>0)!==front)continue;
 const sx=x+Math.cos(a)*96*k,sy=y+28*k+s*30*k+Math.sin(tg*2+i)*4;v8img(c,'v8oc','crystal',0,sx,sy,.55*k/KS*(.85+s*.15),{al:OC.ph>=4?.9:.95,add:OC.ph>=3})}}
/* aparência antiga (folha 'ilu'), agora com o corpo do mesmo tamanho em todas as animações: ILN traz, por quadro,
   o centro e o pé do corpo de pedra e a escala da animação (medidos por html/build/ilu_norm.py) */
const ILBODY=150;   // altura do corpo de pedra no mundo (cerca de 3x o Nick)
function ilFrame(b){const an=(ATL.ilu&&ATL.ilu[b.an])?b.an:'idle',L=ATL.ilu&&ATL.ilu[an];if(!L)return null;let fi=Math.floor(b.af||0);
 if(/^(energia|dominio|raio|hurt|tele|quebra|levitar|alerta|basico|esferas|stun)$/.test(an)&&!b.loop8)fi=Math.min(L.length-1,fi);else fi=((fi%L.length)+L.length)%L.length;return[an,fi,L[fi]]}
function ilDraw8(c,b,x,y,al,add){const F=ilFrame(b);if(!F)return false;const[an,fi,f]=F,N=(typeof ILN!=='undefined')&&ILN.f[an],m=N&&N[fi]||(N&&N.find(q=>q))||null,im=atl('ilu');if(!im)return false;
 let k=(ILBODY/ILN.ref)*(m?m[2]:1);if(f[3]*k>250)k=250/f[3];   // poses com aura enorme (ritual, levitar) não passam de 250 de altura
 const cx=m?m[0]:f[2]/2,by=m?m[1]:f[3];c.save();if(al!==undefined)c.globalAlpha*=al;if(add)c.globalCompositeOperation='lighter';c.imageSmoothingEnabled=true;
 const fx=b.face8<0;c.translate(x,y);if(fx)c.scale(-1,1);c.drawImage(im,f[0],f[1],f[2],f[3],-cx*k,-by*k,f[2]*k,f[3]*k);c.restore();return true}
function ocBossDraw(b,c){if(b.vis===0)return;const tg=gameTime,fl=Math.sin(tg*1.6)*5,x=b.x,y=b.y+70+fl,ph=OC.ph;
 c.save();c.globalAlpha=.3;c.fillStyle='#000';c.beginPath();c.ellipse(x,b.y+74,50,11,0,0,PI2);c.fill();c.restore();
 if(ph>=3){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(ph>=4?.5:.3)+.1*Math.sin(tg*4);c.fillStyle=RG(c,x,b.y-10,10,190,ph>=4?'#fff8e0':'#ffd23d','#ffd23d00');c.fillRect(x-200,b.y-210,400,400);c.restore()}
 if(!ilDraw8(c,b,x,y)){c.save();c.fillStyle='#2a2430';c.beginPath();c.moveTo(x,b.y-80);c.lineTo(x+70,b.y+40);c.lineTo(x-70,b.y+40);c.closePath();c.fill();c.restore()}
 if(ph===2)ilDraw8(c,b,x,y,.16+.1*Math.sin(tg*6),true);if(ph>=3)ilDraw8(c,b,x,y,ph>=4?.32+.12*Math.sin(tg*18):.2,true);if(b.flash>0)ilDraw8(c,b,x,y,b.flash*.5,true);
 if(b.stun8>0){for(let i=0;i<3;i++){const a=tg*4+i*2.09;v8img(c,'v8fx','sparkle',Math.floor(tg*10+i)%Math.max(1,v8n('v8fx','sparkle')),x+Math.cos(a)*44,b.y-118+Math.sin(a)*10,2,{sm:false,add:true})}}}
/* =====================================================================================================
   FALA EM BALÃO (texto digitado, sussurro sintetizado)
   ===================================================================================================== */
/* sem falas: o criador quer o Oculus como entidade divina, sem balões e sem expressões */
function ocSay(){}
NF.ocSay=ocSay;
function drawSay(){}
/* =====================================================================================================
   PROJÉTEIS COM CARA DE OLHO
   ===================================================================================================== */
{const _pd=Projectile.prototype.draw;Projectile.prototype.draw=function(){if(!this.v8)return _pd.call(this);const c=ctx,tg=gameTime;
 if(this.v8==='eye'||this.v8==='eyebig'){const a=Math.atan2(this.vy,this.vx),big=this.v8==='eyebig',s=big?this.radius/38:this.radius/16;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.35;c.fillStyle=RG(c,this.x,this.y,2,this.radius*2.2,'#ffd23d','#ffd23d00');c.fillRect(this.x-this.radius*2.2,this.y-this.radius*2.2,this.radius*4.4,this.radius*4.4);c.restore();
  if(!v8img(c,'v8oc',big?'eyebig':(this.blk?'eyeblink':'eyeb'),big?(this.gl?1:0):(this.blk?Math.floor(tg*14+this.x)%6:0),this.x,this.y,s,{sm:true,rot:big?0:a*.15})){c.save();c.fillStyle='#ffd23d';c.beginPath();c.arc(this.x,this.y,this.radius,0,PI2);c.fill();c.restore()}}
 else{c.save();c.globalCompositeOperation='lighter';c.fillStyle=this.color;c.beginPath();c.arc(this.x,this.y,this.radius,0,PI2);c.fill();c.restore()}}}
function eyeShot(x,y,a,sp,dmg,r,o){const p=pBolt(x,y,a,sp,'#ffd23d',dmg,r||9,Object.assign({v8:'eye',pry:1},o||{}));return p}
/* =====================================================================================================
   IA
   ===================================================================================================== */
const BAG={1:['basic','fan','waves','spheres','oGaze','oPyr','oEyes','oBolt'],2:['tele','laser','cross','tele3','rain','summon','oDash','oTele','oGaze','oEyes'],3:['divine','giants','glaser','barrage','bomb','oJudge','oPyr','oBolt'],4:['field','seal','oJudge','oGaze','oDash']};
/* adaptador: os golpes da versão antiga (iGaze, iPyr, iEyes, iBolt, iDash, iTele, iJudge) rodam dentro da luta nova */
const OLDA={oGaze:'iGaze',oPyr:'iPyr',oEyes:'iEyes',oBolt:'iBolt',oDash:'iDash',oTele:'iTele',oJudge:'iJudge'};
function oldRun(name){return(b,a,dt)=>{if(a.s===0){a.s=1;b.s=0;b.pt=0}b.pt+=dt;const f={iGaze,iPyr,iEyes,iBolt,iDash,iTele,iJudge}[name];if(!f)return true;const r=f(b,dt,Math.min(2,OC.ph-1));if(r){b.vis=1;b.chg2=0}return r}}
function nextAtk(b){const o=b.oc;if(!o.bag||!o.bag.length){o.bag=BAG[OC.ph].slice();for(let i=o.bag.length-1;i>0;i--){const j=rd()*(i+1)|0;[o.bag[i],o.bag[j]]=[o.bag[j],o.bag[i]]}if(o.bag[0]===o.lastA&&o.bag.length>1)o.bag.push(o.bag.shift())}
 const n=o.bag.shift();o.lastA=n;return n}
const GAP={1:1.15,2:.85,3:.9,4:.75};
const ANIMK={basic:'basico',fan:'energia',waves:'raio',spheres:'esferas',tele:'tele',tele3:'tele',laser:'energia',glaser:'energia',cross:'dominio',rain:'levitar',summon:'alerta',divine:'dominio',giants:'esferas',barrage:'raio',bomb:'levitar',field:'dominio',seal:'dominio'};
function anim(b,an,fps){if(b.an!==an){b.an=an;b.af=0}b.fps=fps||6}
function wind(b,heavy){EYE.td=1;HALO.tsp=heavy?9:6;if(heavy){EYE.tg=1;OCV.vig=1.2;V8S.choir(98,2.2)}else{V8S.bell()}}
function relax(b){EYE.td=.38;HALO.tsp=.6;EYE.tg=0}
function setEye(st){if(st==='open'){EYE.to=1;EYE.pant=0}else if(st==='shut'){EYE.to=0}else if(st==='pant'){EYE.to=.42;EYE.pant=1}}
const OCV={vig:0,white:0,shake:0};
function ocInit(b){if(!b.oc){b.oc={st:'idle',cd:1.2,t:0,atk:null,bag:null,tx:OCX,ty:OCY-30,surv:-1,puzT:22,vul:0};b.__ocd=1;OC.b=b}}
const ATKSHUT={tele:1,tele3:1,rain:1,summon:1,barrage:1,bomb:1,field:1};
function ocAI(b,dt,ph0){const A=ARN.cur;if(!A||!A.oc){bmv(b,dt,player.x,player.y-200,.8);return}const O=A.oc;
 ocInit(b);
 const o=b.oc;o.t+=dt;b.cur=null;b.noTouch=0;b.af=(b.af||0)+dt*(b.fps||6);if(!o.atk&&o.st!=='trans'&&!(b.stun8>0)&&o.vul<=0){const sp=b.spd||0;anim(b,sp>70?'move':'idle',sp>70?7:6);b.loop8=1}else b.loop8=0;
 /* velocidade suavizada do Nick (mira preditiva) */
 if(PV.lx!==null){const vx=(player.x-PV.lx)/Math.max(dt,.001),vy=(player.y-PV.ly)/Math.max(dt,.001);PV.x+=(cl(vx,-600,600)-PV.x)*Math.min(1,dt*6);PV.y+=(cl(vy,-600,600)-PV.y)*Math.min(1,dt*6)}PV.lx=player.x;PV.ly=player.y;
 /* fase pela vida */
 const f=b.hp/b.maxHp,nph=f>.7?1:f>.4?2:f>.15?3:4;
 if(nph>OC.ph&&o.st!=='trans'){OC.ph=nph;phaseTrans(b,nph);return}
 if(b.stun8>0){b.stun8-=dt;anim(b,'stun',6);b.loop8=1;setEye('open');EYE.td=.15;b.vuln=Math.max(b.vuln||1,2);if(b.stun8<=0){b.vuln=1;relax(b)}hover(b,dt,.3);return}
 if(o.st==='trans'){o.tt-=dt;anim(b,o.tt>.8?'quebra':'levitar',5);transUpd(b,dt);if(o.tt<=0){o.st='idle';o.cd=.6;setEye('open')}return}
 /* janela de punição: olho semicerrado e ofegante (vulnerável) ou, na forma final, aberto e brilhante */
 if(o.vul>0){o.vul-=dt;b.vuln=o.vulK;hover(b,dt,.2);if(o.vul<=0){b.vuln=1;setEye(o.vulEnd||'open');relax(b)}return}
 if(o.atk){const done=ATK[o.atk.k](b,o.atk,dt,O);o.atk.t+=dt;if(done){const k=o.atk.k;o.atk=null;o.cd=GAP[OC.ph]/Math.max(.5,NF.cfg.bossRate||1);relax(b);setEye('open');afterAtk(b,k)}}
 else{move(b,dt);if((o.cd-=dt)<=0){o.atk={k:nextAtk(b),t:0,s:0};if(ANIMK[o.atk.k])anim(b,ANIMK[o.atk.k],5)}}
 /* sobrevivência na forma absoluta */
 if(OC.ph>=4&&o.surv>0){o.surv-=dt;if(o.surv<=0){o.surv=0;banner('O NÚCLEO DELE SUPERAQUECEU','#fff3c0',2.6);OC.overheat=1;b.inv=0;dmgE(b,b.hp+50,'nucleo')}}
 /* olho fechado = invulnerável (o tiro ricocheteia no onHit) */
 if(b.vis!==0&&Math.hypot(player.x-b.x,player.y-b.y)<b.radius*.75+player.radius)NF.contact(26*NF.cfg.bossDmg,b)}
function afterAtk(b,k){const o=b.oc;
 if(k==='fan'||k==='spheres'){o.vul=1.2;o.vulK=1.5;setEye('pant');EYE.td=.2;banner('ELE RESPIRA · ATIRE NO OLHO','#ffd23d',1)}
 else if(k==='laser'){b.stun8=1.5;b.vuln=2;V8S.thud();NF.shake(4)}
 else if(k==='divine'){o.vul=1;o.vulK=1.5;setEye('pant');EYE.td=.15}
 else if(k==='seal'){o.vul=2;o.vulK=2.2;setEye('open');EYE.td=1;EYE.tg=1;o.vulEnd='open'}}
function hover(b,dt,k){const tx=b.oc.tx,ty=b.oc.ty;bmv(b,dt,tx+Math.cos(gameTime*.5)*18,ty+Math.sin(gameTime*.8)*10,k||.5)}
function move(b,dt){const o=b.oc,ph=OC.ph;
 if(ph===1){o.tx=OCX+Math.cos(gameTime*.25)*60;o.ty=OCY-30+Math.sin(gameTime*.33)*30;hover(b,dt,.6)}
 else if(ph===2){if(!o.mt||(o.mt-=dt)<=0||Math.hypot(b.x-o.tx,b.y-o.ty)<20){o.mt=1.6+rd()*1.2;const a=rd()*PI2,r=240+rd()*110;o.tx=cl(player.x+Math.cos(a)*r,OX0+140,OX1-140);o.ty=cl(player.y+Math.sin(a)*r*.7,OY0+140,OY1-160)}bmv(b,dt,o.tx,o.ty,1.7)}
 else if(ph===3){o.tx=OCX+Math.cos(gameTime*.4)*80;o.ty=OCY-20+Math.sin(gameTime*.4)*40;hover(b,dt,.7)}
 else{o.tx=OCX;o.ty=OCY-10;hover(b,dt,.8)}
 const B=AB();b.x=cl(b.x,B.x0+90,B.x1-90);b.y=cl(b.y,B.y0+110,B.y1-110)}
/* ---------- transição de fase ---------- */
function phaseTrans(b,ph){const o=b.oc,A=ARN.cur,O=A.oc;o.st='trans';o.tt=ph===4?3:2;o.atk=null;b.stun8=0;b.vuln=1;o.vul=0;HZ.length=0;enemyProjectiles.length=0;OC.rings.length=0;OC.beams.length=0;OC.marks.length=0;OC.orbs.length=0;OC.field=null;OC.seal=null;OC.wall=null;
 setEye('shut');OCV.white=.9;NF.shake(12);hs(.18);V8S.roar();V8S.glass();o.bag=null;
 for(let i=0;i<26;i++){const a=rd()*PI2,s=160+rd()*260;OC.chunks.push({x:b.x+(rd()-.5)*60,y:b.y+(rd()-.5)*60,vx:Math.cos(a)*s,vy:Math.sin(a)*s-200,r:3+rd()*6,t:0,rot:rd()*6,vr:(rd()-.5)*12,m:i%4===0})}
 v8fx('boomo',b.x,b.y,{s:3});v8fx('dust',b.x,b.y+40,{s:4,add:false});
 if(ph===2){banner('O INQUISIDOR','#ff8a3d',2.4);O.wallK=.01;for(let i=0;i<14;i++){let x=OX0+60+rd()*(OX1-OX0-120),y=OY0+60+rd()*(OY1-OY0-120);const k=[[x,y]];for(let s=0;s<6;s++){x+=(rd()-.5)*90;y+=(rd()-.5)*70;k.push([x,y])}O.crk.push(k)}}
 if(ph===3){banner('O DEUS DE OURO','#ffd23d',2.4);O.glitch=1.5}
 if(ph===4){banner('O ABSOLUTO','#fff3c0',2.6);o.surv=90;OC.puz=null;for(const q of O.cores)q.ch=0;for(const e of O.weyes)e.ok=0;hudMsg('Sobreviva 90 s: ele não aguenta tanta luz','#fff3c0')}
 O.ph=ph}
function transUpd(b,dt){const A=ARN.cur,O=A.oc;b.sx8=1+Math.sin(gameTime*40)*.04;b.sy8=1;if(b.oc.tt<.4){b.sx8=1}
 if(OC.ph>=3)HALO.sun=Math.min(1,HALO.sun+dt*.8);if(OC.ph===2)O.wallK=Math.min(1,O.wallK+dt*.8)}
/* ---------- ataques ---------- */
const ATK={
 oGaze:oldRun('iGaze'),oPyr:oldRun('iPyr'),oEyes:oldRun('iEyes'),oBolt:oldRun('iBolt'),oDash:oldRun('iDash'),oTele:oldRun('iTele'),oJudge:oldRun('iJudge'),
 /* tiro básico: três olhinhos lentos, 0,5 s de brilho antes (mira preditiva) */
 basic(b,a,dt){if(a.s===0){a.s=1;wind(b,false);a.n=0;a.nx=.55}if(a.t>=a.nx&&a.n<3){a.n++;a.nx+=.55;const[tx,ty]=lead(b.x,b.y,230);const ang=Math.atan2(ty-b.y,tx-b.x);for(const d of[-.13,0,.13])eyeShot(b.x,b.y+8,ang+d,230,9,9);sfx('bossfire');EYE.dil=1}return a.t>1.9},
 /* leque: cone marcado no chão por 0,6 s, depois 7 olhos */
 fan(b,a,dt){if(a.s===0){a.s=1;wind(b,false);const[tx,ty]=lead(b.x,b.y,300);a.ang=Math.atan2(ty-b.y,tx-b.x);OC.cones.push({x:b.x,y:b.y,ang:a.ang,half:.55,len:900,t:0,tw:.6})}
  if(a.s===1&&a.t>.6){a.s=2;for(let i=0;i<7;i++)eyeShot(b.x,b.y+8,a.ang-.55+i*(1.1/6),300,10,10);sfx('bossfire');NF.shake(2)}return a.t>.95},
 /* ondas: anéis dourados com uma brecha (ou atravesse rolando) */
 waves(b,a,dt){if(a.s===0){a.s=1;wind(b,false);a.n=0;a.nx=.5}if(a.t>=a.nx&&a.n<2){a.n++;a.nx+=1.1;OC.rings.push({x:b.x,y:b.y,r:20,sp:185,w:12,gap:Math.atan2(player.y-b.y,player.x-b.x)+(rd()-.5)*1.2,gw:1.15,g2:1,gs:(rd()<.5?-1:1)*.35,dmg:12,col:'#ffd23d',t:0,hit:0});V8S.bell()}return a.t>2.6},
 /* esferas: olhos em volta dele, depois lançados em espiral */
 spheres(b,a,dt){if(a.s===0){a.s=1;wind(b,false);a.e=[];const n=10;for(let i=0;i<n;i++)a.e.push({a:i/n*PI2});OC.orbs.push(a.e)}
  for(const e of a.e){e.a+=dt*(1.2+a.t*2.2);e.x=b.x+Math.cos(e.a)*92;e.y=b.y+Math.sin(e.a)*70}
  if(a.s===1&&a.t>1.4){a.s=2;const i=OC.orbs.indexOf(a.e);if(i>=0)OC.orbs.splice(i,1);for(const e of a.e){const p=eyeShot(e.x,e.y,e.a+.9,190,10,9);p.cv=.75}sfx('bossfire');NF.shake(2)}return a.t>1.7},
 /* teleporte: some numa estrela e reaparece atrás do Nick, já atirando */
 tele(b,a,dt){if(a.s===0){a.s=1;setEye('shut');teleOut(b)}if(a.s===1&&a.t>.15&&a.dx===undefined){const sp=Math.hypot(PV.x,PV.y);let ang=sp>40?Math.atan2(PV.y,PV.x)+Math.PI:Math.atan2(b.oc.ly-player.y,b.oc.lx-player.x);const B=AB();a.dx=cl(player.x+Math.cos(ang)*200,B.x0+90,B.x1-90);a.dy=cl(player.y+Math.sin(ang)*200,B.y0+110,B.y1-110);OC.marks.push({k:'pulse',x:a.dx,y:a.dy,r:40,t:0,tw:.55})}
  if(a.s===1&&a.t>.7){a.s=2;teleIn(b,a.dx,a.dy);setEye('open');EYE.dil=1}
  if(a.s===2&&a.t>1.05){a.s=3;const[tx,ty]=lead(b.x,b.y,320);const g=Math.atan2(ty-b.y,tx-b.x);for(const d of[-.2,0,.2])eyeShot(b.x,b.y,g+d,320,10,9);sfx('bossfire')}return a.t>1.45},
 /* laser: 0,9 s de linha fina, depois o feixe grosso; depois dele, atordoado 1,5 s */
 laser(b,a,dt){if(a.s===0){a.s=1;wind(b,true);const[tx,ty]=lead(b.x,b.y,2000,.5);a.ang=Math.atan2(ty-b.y,tx-b.x);OC.beams.push({x:b.x,y:b.y,ang:a.ang,len:2400,w:34,tw:.9,ta:.9,t:0,dps:58,src:b,kind:'laser'})}return a.t>1.85},
 /* raio cruzado: X que se cruza no centro (fique nos quadrantes) */
 cross(b,a,dt){if(a.s===0){a.s=1;wind(b,true);const r0=rd()*.4;for(const d of[Math.PI/4+r0,-Math.PI/4+r0]){OC.beams.push({x:OCX,y:OCY-20,ang:d,len:2400,w:28,tw:.95,ta:1.2,t:0,dps:46,kind:'x',both:1})}}return a.t>2.2},
 /* teleporte e tiro em três lugares */
 tele3(b,a,dt){if(a.s===0){a.s=1;setEye('shut');a.n=0;a.nx=0}if(a.t>=a.nx&&a.n<3){a.nx+=.8;a.n++;teleOut(b,1);const ang=rd()*PI2,r=260+rd()*90,B=AB();a.px=cl(player.x+Math.cos(ang)*r,B.x0+90,B.x1-90);a.py=cl(player.y+Math.sin(ang)*r,B.y0+110,B.y1-110);OC.marks.push({k:'pulse',x:a.px,y:a.py,r:36,t:0,tw:.35});a.ap=.35}
  if(a.ap!==undefined){a.ap-=dt;if(a.ap<=0){a.ap=undefined;teleIn(b,a.px,a.py,1);setEye('open');a.sh=.3}}
  if(a.sh!==undefined){a.sh-=dt;if(a.sh<=0){a.sh=undefined;const[tx,ty]=lead(b.x,b.y,360);eyeShot(b.x,b.y,Math.atan2(ty-b.y,tx-b.x),330,11,10);sfx('bossfire')}}return a.t>2.7},
 /* chuva de olhos: linhas verticais marcadas no chão, depois caem olhos */
 rain(b,a,dt){if(a.s===0){a.s=1;setEye('shut');a.xs=[];const n=7,gap=(OX1-OX0)/n;const off=rd()*gap;for(let i=0;i<n;i++)a.xs.push(OX0+off+i*gap);a.xs.push(player.x+PV.x*.6);for(const x of a.xs)OC.lines.push({x,t:0,tw:.9});V8S.bell()}
  if(a.s===1&&a.t>.9){a.s=2;a.k=0}if(a.s===2){a.k+=dt;if(a.k>.08){a.k=0;const x=a.xs[rd()*a.xs.length|0];const p=eyeShot(x+(rd()-.5)*14,OY0+6,Math.PI/2,520,10,9);p.blk=1}}return a.t>2.4},
 /* invocação: olhos mecânicos menores saem das paredes e atiram junto com ele */
 summon(b,a,dt){if(a.s===0){a.s=1;setEye('shut');const n=Math.min(4-OC.drones.length,2+(OC.ph>=3?1:0));const W=ARN.cur.oc.weyes;for(let i=0;i<n;i++){const e=W[i%W.length];OC.drones.push({x:e.x,y:e.y+20,hp:70,fl:0,cd:1.2+i*.4,t:0,a:rd()*PI2});v8fx('mspark',e.x,e.y,{s:2})}V8S.lens();hudMsg('Olhos mecânicos: destrua-os ou foque nele','#ffd23d')}return a.t>1},
 /* explosão divina: círculo roxo gigante que expande e volta (entre e saia no ritmo) */
 divine(b,a,dt){if(a.s===0){a.s=1;wind(b,true);OC.marks.push({k:'pulse',x:OCX,y:OCY,r:120,t:0,tw:.9})}
  if(a.s===1&&a.t>.9){a.s=2;OC.rings.push({x:OCX,y:OCY,r:30,sp:330,w:22,dmg:18,col:'#a050ff',t:0,hit:0,back:1,maxR:640,purple:1,gap:Math.atan2(player.y-OCY,player.x-OCX)+1.6,gw:.9,g2:1,gs:.25});v8fx('boltv',OCX,OCY,{s:3});NF.shake(5)}return a.t>4.2},
 /* esferas gigantes: dois olhos enormes orbitam e são lançados (corredor estreito) */
 giants(b,a,dt){if(a.s===0){a.s=1;wind(b,true);a.e=[{a:0,big:1},{a:Math.PI,big:1}];OC.orbs.push(a.e)}
  for(const e of a.e){e.a+=dt*2.2;e.x=b.x+Math.cos(e.a)*150;e.y=b.y+Math.sin(e.a)*110}
  if(a.s===1&&a.t>1.6){a.s=2;const i=OC.orbs.indexOf(a.e);if(i>=0)OC.orbs.splice(i,1);const y=player.y;for(const[e,sd,dy]of[[a.e[0],-1,-118],[a.e[1],1,118]]){const p=pBolt(e.x,e.y,Math.atan2(y+dy-e.y,(sd<0?OX0:OX1)-e.x),360,'#ffd23d',22,36,{v8:'eyebig',gl:1,bnc:1});}sfx('bossfire');NF.shake(4)}return a.t>2.4},
 /* raio gigante: feixe muito grosso; destrói vasos e muda os caminhos */
 glaser(b,a,dt){if(a.s===0){a.s=1;wind(b,true);const[tx,ty]=lead(b.x,b.y,2000,.4);a.ang=Math.atan2(ty-b.y,tx-b.x);OC.beams.push({x:b.x,y:b.y,ang:a.ang,len:2400,w:86,tw:1.1,ta:1.1,t:0,dps:70,src:b,kind:'giant'})}return a.t>2.4},
 /* barragem: parede de olhos com um só buraco */
 barrage(b,a,dt){if(a.s===0){a.s=1;setEye('shut');V8S.choir(87,2);const B=AB(),gx=cl(player.x+(rd()<.5?-1:1)*(160+rd()*200),B.x0+70,B.x1-70);for(let x=B.x0+20;x<B.x1;x+=44){if(Math.abs(x-gx)<64)continue;const p=eyeShot(x,B.y0+6,Math.PI/2,125,12,11);p.blk=1}OC.lines.push({x:gx,t:0,tw:1.6,safe:1})}return a.t>1.4},
 /* bombardeio: pilares de luz dourada, marcados por círculos, em sequência */
 bomb(b,a,dt){if(a.s===0){a.s=1;setEye('shut');a.n=0;a.nx=0;V8S.choir(110,2.4)}if(a.t>=a.nx&&a.n<10){a.nx+=.28;a.n++;const[tx,ty]=lead(player.x,player.y,9999,.9);const B=AB();OC.marks.push({k:'pillar',x:cl(tx+(rd()-.5)*90,B.x0+40,B.x1-40),y:cl(ty+(rd()-.5)*90,B.y0+40,B.y1-40),r:58,t:0,tw:.85})}return a.t>4},
 /* campo de olhos: dezenas de olhos no chão piscam e atiram em sequência (ritmo) */
 field(b,a,dt){if(a.s===0){a.s=1;setEye('shut');const P=triV(ARN.cur.oc.triK),E=[];for(let j=-5;j<=5;j++)for(let i=-6;i<=6;i++){const x=OCX+i*86+(j%2?43:0),y=OCY+j*74;if(triD(P,x,y)>30&&Math.hypot(x-b.x,y-b.y)>110)E.push({x,y,d:Math.hypot(x-OCX,y-OCY),st:0,t:0})}
   E.sort((p,q)=>p.d-q.d);const rings=5;for(const e of E)e.ring=Math.min(rings-1,Math.floor(e.d/90));OC.field={E,t:0,beat:.5,rings};V8S.lens()}
  return!OC.field||OC.field.done},
 /* selo absoluto: triângulo ritual no chão inteiro, 1,2 s, explosão dourada exceto no triângulo seguro */
 seal(b,a,dt){if(a.s===0){a.s=1;wind(b,true);a.w=.3;const P=triV(ARN.cur.oc.triK);let v=P[0],bd2=1e9;for(const q of P){const d=Math.hypot(q[0]-player.x,q[1]-player.y);if(d<bd2){bd2=d;v=q}}a.cx=OCX+(v[0]-OCX)*.5;a.cy=OCY+(v[1]-OCY)*.5}
  if(a.s===1&&a.t>a.w){a.s=2;OC.seal={t:0,tw:2.6,sx:a.cx,sy:a.cy,ss:104}}
  return a.s===2&&OC.seal&&OC.seal.done}};
function teleOut(b,quick){v8fx('star',b.x,b.y,{s:3});v8fx('warp',b.x,b.y,{s:1.4,fps:30});V8S.star();b.oc.lx=b.x;b.oc.ly=b.y;b.vis=0;b.y8=b.y;b.y=-900;b.noTouch=1}
function teleIn(b,x,y,quick){b.x=x;b.y=y;b.vis=1;b.noTouch=0;v8fx('star',x,y,{s:3});V8S.glass();NF.burst(x,y,'#ffd23d',16,{speed:220})}
/* =====================================================================================================
   ENTIDADES DA LUTA: anéis, feixes, marcas, olhos orbitando, drones, campo, selo
   ===================================================================================================== */
OC.rings=[];OC.beams=[];OC.marks=[];OC.orbs=[];OC.drones=[];OC.cones=[];OC.lines=[];OC.chunks=[];OC.field=null;OC.seal=null;
const bd=()=>NF.cfg.bossDmg||1;
function ocWorld(dt){const A=ARN.cur,O=A&&A.oc;if(!O)return;const b=ocB(),tg=gameTime;O.t+=dt;if(O.beam>=0&&O.beam<5)O.beam+=dt;
 if(O.flash>0)O.flash=Math.max(0,O.flash-dt*2);if(O.glitch>0)O.glitch-=dt;
 for(const e of O.emb)e.t+=dt;if(O.emb.length>220)O.emb.splice(0,O.emb.length-220);
 /* olho e halo (suavização) */
 EYE.open+=(EYE.to-EYE.open)*Math.min(1,dt*(EYE.to>EYE.open?9:12));EYE.dil+=(EYE.td-EYE.dil)*Math.min(1,dt*5);EYE.glow+=(EYE.tg-EYE.glow)*Math.min(1,dt*4);EYE.big+=(EYE.tbig-EYE.big)*Math.min(1,dt*2);
 if(b&&EYE.open>.3){const dx=player.x-b.x,dy=player.y-b.y,d=Math.hypot(dx,dy)||1;EYE.lx+=(dx/d-EYE.lx)*Math.min(1,dt*7);EYE.ly+=(dy/d-EYE.ly)*Math.min(1,dt*7)}
 if(EYE.pant){EYE.td=.25+.15*Math.sin(tg*9)}
 if(b&&!b.stun8&&(EYE.bl-=dt)<=0){EYE.bl=3.5+rd()*3;if(EYE.to>=1&&!b.oc?.atk){EYE.to=0;setTimeout(()=>{if(EYE.to===0&&!(b.oc&&b.oc.atk&&ATKSHUT[b.oc.atk.k]))EYE.to=1},120)}}
 HALO.sp+=(HALO.tsp-HALO.sp)*Math.min(1,dt*3);HALO.a+=HALO.sp*dt;HALO.tilt+=((b&&b.stun8>0?.45:0)-HALO.tilt)*Math.min(1,dt*4);if(OC.ph<3)HALO.sun=Math.max(0,HALO.sun-dt);
 if(OCV.vig>0)OCV.vig-=dt;if(OCV.white>0)OCV.white-=dt*1.4;
 /* cones e linhas de aviso */
 for(let i=OC.cones.length-1;i>=0;i--){const q=OC.cones[i];q.t+=dt;if(q.t>q.tw+.15)OC.cones.splice(i,1)}
 for(let i=OC.lines.length-1;i>=0;i--){const q=OC.lines[i];q.t+=dt;if(q.t>q.tw+(q.safe?1.6:.25))OC.lines.splice(i,1)}
 /* anéis */
 for(let i=OC.rings.length-1;i>=0;i--){const r=OC.rings[i];r.t+=dt;if(r.back&&r.r>=r.maxR&&!r.rev){r.rev=1;r.hit=0}r.r+=(r.rev?-1:1)*r.sp*dt;if(r.gw)r.gap+=r.gs*dt;
  if(r.rev&&r.r<=30){OC.rings.splice(i,1);continue}if(!r.back&&r.r>1600){OC.rings.splice(i,1);continue}
  const d=Math.hypot(player.x-r.x,player.y-r.y);if(Math.abs(d-r.r)<r.w/2+player.radius*.7&&r.hit<=0){let inGap=false;if(r.gw){const a=Math.atan2(player.y-r.y,player.x-r.x),dg=g=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)))<r.gw/2;inGap=dg(r.gap)||(r.g2&&dg(r.gap+Math.PI))}
   if(!inGap&&!player.isDashing){takeDamage(r.dmg*bd(),'area');r.hit=.6}}if(r.hit>0)r.hit-=dt}
 /* feixes */
 for(let i=OC.beams.length-1;i>=0;i--){const q=OC.beams[i];q.t+=dt;if(q.src&&q.t<q.tw&&q.src.hp>0){q.x=q.src.x;q.y=q.src.y}
  const ex=q.x+Math.cos(q.ang)*q.len,ey=q.y+Math.sin(q.ang)*q.len,sx=q.both?q.x-Math.cos(q.ang)*q.len:q.x,sy=q.both?q.y-Math.sin(q.ang)*q.len:q.y;q.sx=sx;q.sy=sy;q.ex=ex;q.ey=ey;
  if(q.t>=q.tw&&!q.fired){q.fired=1;V8S.beam();NF.shake(q.kind==='giant'?7:4);for(let k=0;k<20;k++){const tt=rd();O.emb.push({x:sx+(ex-sx)*tt+(rd()-.5)*q.w*.6,y:sy+(ey-sy)*tt+(rd()-.5)*q.w*.6,t:0,d:4+rd()*3})}
   if(q.kind==='giant')beamBreak(q)}
  if(q.t>=q.tw&&q.t<q.tw+q.ta&&!player.isDashing&&segD(player.x,player.y,sx,sy,ex,ey)<q.w/2+player.radius*.6)takeDamage(q.dps*dt*bd(),'area');
  if(q.t>q.tw+q.ta)OC.beams.splice(i,1)}
 /* marcas: pulso roxo (aviso) e pilares de luz */
 for(let i=OC.marks.length-1;i>=0;i--){const m=OC.marks[i];m.t+=dt;if(m.k==='pillar'&&m.t>=m.tw&&!m.done){m.done=1;v8fx('light',m.x,m.y-10,{s:2.2,fps:26});V8S.thud();if(!player.isDashing&&Math.hypot(player.x-m.x,player.y-m.y)<m.r+player.radius*.5)takeDamage(24*bd(),'area');O.emb.push({x:m.x,y:m.y,t:0,d:3,c:'#ffd23d'})}
  if(m.t>m.tw+.35)OC.marks.splice(i,1)}
 /* olhos orbitando (antes do lançamento) machucam ao tocar */
 for(const L of OC.orbs)for(const e of L){if(e.x===undefined)continue;if(!player.isDashing&&Math.hypot(player.x-e.x,player.y-e.y)<(e.big?34:10)+player.radius*.7){takeDamage((e.big?22:9)*bd()*dt*4,'proj')}}
 /* projéteis que curvam (espiral) e olhos gigantes que quicam uma vez */
 for(const p of enemyProjectiles){if(p.cv){const ca=Math.cos(p.cv*dt),sa=Math.sin(p.cv*dt),vx=p.vx*ca-p.vy*sa;p.vy=p.vx*sa+p.vy*ca;p.vx=vx}
  if(p.bnc&&(p.x<OX0+36||p.x>OX1-36)){p.vx*=-1;p.x=cl(p.x,OX0+37,OX1-37);p.bnc=0;NF.shake(3);v8fx('hit',p.x,p.y,{s:3})}}
 /* drones */
 for(let i=OC.drones.length-1;i>=0;i--){const d=OC.drones[i];d.t+=dt;if(d.fl>0)d.fl-=dt;d.a+=dt*.9;const tx=player.x+Math.cos(d.a+i*2)*260,ty=player.y+Math.sin(d.a+i*2)*170;d.x+=(tx-d.x)*Math.min(1,dt*.9);d.y+=(ty-d.y)*Math.min(1,dt*.9);
  const B=AB();d.x=cl(d.x,B.x0+30,B.x1-30);d.y=cl(d.y,B.y0+30,B.y1-30);if((d.cd-=dt)<=0){d.cd=1.7;const[tx2,ty2]=lead(d.x,d.y,260);eyeShot(d.x,d.y,Math.atan2(ty2-d.y,tx2-d.x),260,8,8);V8S.tink()}
  if(d.hp<=0){OC.drones.splice(i,1);v8fx('boomo',d.x,d.y,{s:2});v8fx('mspark',d.x,d.y,{s:2});V8S.glass();if(b){b.hp=Math.max(1,b.hp-b.maxHp*.02);b.flash=.3;}}}
 /* campo de olhos (fase 4): anéis abrem em ritmo e cada olho atira em 6 direções */
 const F=OC.field;if(F){F.t+=dt;const beat=Math.floor(F.t/F.beat),ri=beat%(F.rings+2);for(const e of F.E){if(e.ring===ri&&e.st===0&&F.t>.6){e.st=1;e.t=0}if(e.st===1){e.t+=dt;if(e.t>.32){e.st=2;e.t=0;if(enemyProjectiles.length<140){const off=(beat%2)*Math.PI/4;for(let k=0;k<4;k++){const p=eyeShot(e.x,e.y,off+k*Math.PI/2,140,9,7);p.blk=1}}V8S.tink()}}else if(e.st===2){e.t+=dt;if(e.t>F.beat*3)e.st=0}}
  if(beat%(F.rings+2)===F.rings+1&&F.t>F.beat*(F.rings+2)*2.4)F.done=1;if(beat===Math.floor(F.beat)&&F.t<.1)V8S.tink()}
 /* selo absoluto */
 const Sl=OC.seal;if(Sl&&!Sl.done){Sl.t+=dt;if(Sl.t>=Sl.tw&&!Sl.boom){Sl.boom=1;OCV.white=.7;NF.shake(14);hs(.2);V8S.roar();v8fx('epic',OCX,OCY,{s:5,fps:18});
   const inSafe=triD(safeTri(Sl),player.x,player.y)>-player.radius*.4;if(!inSafe&&!player.isDashing)takeDamage(player.maxHp*.45,'area');else{V8S.ok();hudMsg('No triângulo seguro','#fff3c0')}}
  if(Sl.t>Sl.tw+.9)Sl.done=1}
 /* pedaços de pedra voando (transições) */
 for(let i=OC.chunks.length-1;i>=0;i--){const q=OC.chunks[i];q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=520*dt;q.rot+=q.vr*dt;if(q.t>2.2)OC.chunks.splice(i,1)}
 /* espinhos escondidos (fase 2+) */
 if(O.ph>=2)for(const s of O.traps){s.t-=dt;if(s.t<=0){s.st=(s.st+1)%4;s.t=[2.4+rd()*1.6,.8,.9,.3][s.st];if(s.st===2)V8S.tink()}if(s.st===2&&!player.isDashing&&Math.abs(player.x-s.x)<26&&Math.abs(player.y-s.y)<26)takeDamage(16*dt*3*bd(),'area')}
 /* vazio (fase 3+) e paredes em triângulo (fase 4) */
 if(O.ph>=3){O.voidK=Math.min(1,O.voidK+dt*.35);const P=triV(O.triK);if(O.voidK>.95&&triD(P,player.x,player.y)<-4&&!player.isDashing){takeDamage(12*dt*bd(),'area');if((O.vw=(O.vw||0)-dt)<=0){O.vw=2.2;hudMsg('Fora do triângulo, o vazio queima','#b98aff')}}}
 if(O.ph>=4){O.triK+=(1.0-O.triK)*Math.min(1,dt);const P=triV(O.triK);triClamp(P,player,player.radius+6)}
 /* olhos do piso (fase 2 em diante): pisar em todos deixa o Oculus cego e atordoado por 3 s */
 if(O.ph>=2&&O.ph<4&&b){const E=O.feyes;if(!E.some(e=>e.open)){if((O.feT-=dt)<=0){O.feT=14;for(const e of E){e.open=1;e.cl=0}banner('OS OLHOS DO PISO SE ABREM · PISE NELES','#ffd23d',2.2);V8S.lens()}}
  else{for(const e of E){if(e.open&&Math.hypot(player.x-e.x,player.y-e.y)<36){e.open=0;e.cl=1;V8S.ok();v8fx('mspark',e.x,e.y,{s:2})}}
   if(!E.some(e=>e.open)&&E.some(e=>e.cl)){for(const e of E)e.cl=0;b.oc.atk=null;b.stun8=3;b.vuln=2;OC.beams.length=0;OC.rings.length=0;banner('O OLHO ESTÁ CEGO','#7dff9a',2);V8S.zap();NF.shake(6)}}}
 for(const e of O.weyes){if(e.hc>0)e.hc-=dt;if(e.fl>0)e.fl-=dt}}
function safeTri(Sl){const s=Sl.ss;return[[Sl.sx,Sl.sy-s],[Sl.sx+s*.866,Sl.sy+s*.5],[Sl.sx-s*.866,Sl.sy+s*.5]]}
function beamBreak(q){const A=ARN.cur;if(!A)return;for(const o of A.obj){if(o.dead||!o.brk)continue;if(segD(o.x,o.y,q.sx,q.sy,q.ex,q.ey)<q.w/2+o.r){o.hp=0;o.dead=1;if(o.onBreak)safe(o.onBreak,o)}}
 /* fecha caminhos: entulho sólido aparece nas pontas do feixe */
 for(const t of[.28,.72]){const x=cl(q.sx+(q.ex-q.sx)*t+(rd()-.5)*60,OX0+80,OX1-80),y=cl(q.sy+(q.ey-q.sy)*t+(rd()-.5)*60,OY0+80,OY1-80);if(Math.hypot(x-player.x,y-player.y)<90)continue;
  A.obj.push({k:'entulho',x,y,r:26,solid:1,brk:1,hp:90,mhp:90,dr:(c,o)=>v8img(c,'v8tp','rubble',0,o.x,o.y+20,.42),onBreak:o2=>{v8fx('dust',o2.x,o2.y,{s:2,add:false})}})}}
/* --- tiros do Nick contra olhos da parede e drones (testado antes do passo, como a v7.3) --- */
function ocPre(dt){const A=ARN.cur,O=A&&A.oc;if(!O)return;
 for(let i=projectiles.length-1;i>=0;i--){const q=projectiles[i];let hit=false;const nx=q.x+(q.vx||0)*dt*1.5,ny=q.y+(q.vy||0)*dt*1.5;
  for(const d of OC.drones){if(Math.hypot(q.x-d.x,q.y-d.y)<22||Math.hypot(nx-d.x,ny-d.y)<22){d.hp-=(q.damage||player.damage||10)*(q.dm6||1);d.fl=.12;NF.burst(d.x,d.y,'#ffd23d',3,{speed:90,size:2});hit=true;break}}
  if(!hit)for(const e of O.weyes){if(O.eyes<1)break;const inn=e.sd?(x,y)=>Math.abs(y-(e.y-14))<42&&(e.sd<0?x<OX0+24:x>OX1-24):(x,y)=>Math.abs(x-e.x)<36&&y<OY0+24;if(inn(q.x,q.y)||inn(nx,ny)){if(e.hc<=0){e.hc=.45;e.fl=.2;eyeHit(e)}hit=true;break}}
  if(hit)projectiles.splice(i,1)}}
/* --- selo: três monitores mostram três símbolos; atirar nos olhos da parede nessa ordem --- */
OC.puz=null;
function puzUpd(dt,b,O){for(const e of O.weyes){if(e.hc>0)e.hc-=dt;if(e.fl>0)e.fl-=dt}
 if(!b||!b.oc||OC.ph>=4||OC.intro)return;const o=b.oc;let P=OC.puz;
 if(!P){if((o.puzT-=dt)<=0){const seq=[0,1,2];for(let i=2;i>0;i--){const j=rd()*(i+1)|0;[seq[i],seq[j]]=[seq[j],seq[i]]}OC.puz=P={st:'show',seq,i:0,t:0,sh:[-1,-1,-1]};V8S.lens();if(!OC.puzHint){OC.puzHint=1;hudMsg('Os monitores mostram uma ordem: atire nos olhos da parede nessa ordem','#00f2ff')}}return}
 P.t+=dt;
 if(P.st==='show'){const k=Math.floor(P.t/.9);for(let i=0;i<3;i++)P.sh[i]=i<=k?P.seq[i]:-1;if(k>=3){P.st='input';P.t=0;P.sh=P.seq.slice()}}
 else if(P.st==='input'){if(P.t>18){OC.puz=null;o.puzT=14;for(const c of O.cores)c.ch=0;for(const e of O.weyes)e.ok=0}}
 else if(P.st==='ok'){if(P.t>4.5){OC.puz=null;o.puzT=30;for(const c of O.cores)c.ch=0;for(const e of O.weyes)e.ok=0}}
 else if(P.st==='fail'){if(P.t>2){OC.puz=null;o.puzT=10;for(const c of O.cores)c.ch=0;for(const e of O.weyes)e.ok=0}}}
function eyeHit(e){V8S.tink();NF.burst(e.x,e.y-12,'#00f2ff',4,{speed:90,size:2});return;const A=ARN.cur,O=A.oc,P=OC.puz,b=ocB();V8S.tink();if(!P||P.st!=='input'){NF.burst(e.x,e.y-12,'#00f2ff',4,{speed:90,size:2});return}
 if(e.sym===P.seq[P.i]){e.ok=1;O.cores[P.i].ch=1;P.i++;V8S.ok();v8fx('mspark',e.x,e.y-12,{s:2});if(P.i>=3){P.st='ok';P.t=0;overload(b)}}
 else{P.st='fail';P.t=0;O.glitch=2;V8S.bad();hudMsg('Ordem errada: os monitores chamam mais olhos','#ff5a5a');const W=O.weyes;for(let i=0;i<2&&OC.drones.length<5;i++){const w=W[(i+1)%W.length];OC.drones.push({x:w.x,y:w.y+20,hp:60,fl:0,cd:1.4+i*.5,t:0,a:rd()*PI2})}}}
function overload(b){if(!b)return;const A=ARN.cur,O=A.oc;banner('SOBRECARGA DO SELO','#00f2ff',2.2);V8S.zap();NF.shake(10);OCV.white=.4;
 for(const q of O.cores){v8fx('boltv',q.x,q.y,{s:2.5});OC.zaps.push({x:q.x,y:q.y,t:0})}
 b.oc.atk=null;b.oc.vul=0;b.stun8=4;b.vuln=2;relax(b);setEye('open');OC.puzWin=1;
 const was=b.inv;b.inv=0;dmgE(b,b.maxHp*.25,'selo');if(b.hp>0)b.inv=was}
OC.zaps=[];
/* =====================================================================================================
   DESENHO DAS ENTIDADES (mundo) e telegrafia
   ===================================================================================================== */
function ocWorldDraw(c){const A=ARN.cur,O=A&&A.oc;if(!O)return;const tg=gameTime,b=ocB();
 /* cones (leque) */
 for(const q of OC.cones){const k=Math.min(1,q.t/q.tw);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.06+.14*k+.05*Math.sin(tg*30);c.fillStyle='#ffd23d';c.beginPath();c.moveTo(q.x,q.y);c.arc(q.x,q.y,q.len*Math.min(1,k*1.4),q.ang-q.half,q.ang+q.half);c.closePath();c.fill();
  c.globalAlpha=.7;c.strokeStyle='#fff3c0';c.lineWidth=2;c.stroke();c.restore()}
 /* linhas verticais (chuva) e a brecha da barragem */
 for(const q of OC.lines){const k=Math.min(1,q.t/q.tw);c.save();c.globalCompositeOperation='lighter';if(q.safe){c.globalAlpha=.12+.08*Math.sin(tg*8);c.fillStyle='#7dffb0';c.fillRect(q.x-30,OY0,60,OY1-OY0);c.globalAlpha=.6;c.strokeStyle='#bfffd8';c.lineWidth=1.5;c.setLineDash([8,8]);c.beginPath();c.moveTo(q.x-30,OY0);c.lineTo(q.x-30,OY1);c.moveTo(q.x+30,OY0);c.lineTo(q.x+30,OY1);c.stroke()}else{c.globalAlpha=.25+.45*k;c.strokeStyle='#ffd23d';c.lineWidth=2+k*2;c.setLineDash([10,6]);c.beginPath();c.moveTo(q.x,OY0);c.lineTo(q.x,OY1);c.stroke()}c.restore()}
 /* marcas */
 for(const m of OC.marks){const k=Math.min(1,m.t/m.tw);c.save();if(m.k==='pulse'){c.globalCompositeOperation='lighter';c.strokeStyle='#a050ff';c.lineWidth=3;for(let i=0;i<3;i++){c.globalAlpha=(.6-i*.18)*(.5+.5*Math.sin(tg*14));c.beginPath();c.arc(m.x,m.y,m.r*(1+i*.6)*(1+k*.3),0,PI2);c.stroke()}}
  else{if(!m.done){c.globalCompositeOperation='lighter';c.strokeStyle='#ffd23d';c.lineWidth=2;c.globalAlpha=.5+.4*Math.sin(tg*20);c.beginPath();c.arc(m.x,m.y,m.r,0,PI2);c.stroke();c.globalAlpha=.18*k;c.fillStyle='#ffd23d';c.beginPath();c.arc(m.x,m.y,m.r*k,0,PI2);c.fill();
    if(k>.6){c.globalAlpha=(k-.6)*2;const g=c.createLinearGradient(0,m.y-600,0,m.y);g.addColorStop(0,'rgba(255,240,170,0)');g.addColorStop(1,'rgba(255,240,170,.8)');c.fillStyle=g;c.fillRect(m.x-14,m.y-600,28,600)}}
   else{const kk=1-(m.t-m.tw)/.35;c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,kk);const g=c.createLinearGradient(0,m.y-700,0,m.y);g.addColorStop(0,'rgba(255,240,170,0)');g.addColorStop(1,'rgba(255,250,220,1)');c.fillStyle=g;c.fillRect(m.x-30,m.y-700,60,700)}}c.restore()}
 /* anéis */
 for(const r of OC.rings){c.save();c.globalCompositeOperation='lighter';c.lineWidth=r.w;c.strokeStyle=r.col;c.globalAlpha=.75;c.beginPath();if(r.gw&&r.g2){c.arc(r.x,r.y,Math.max(1,r.r),r.gap+r.gw/2,r.gap+Math.PI-r.gw/2);c.moveTo(r.x+Math.cos(r.gap+Math.PI+r.gw/2)*r.r,r.y+Math.sin(r.gap+Math.PI+r.gw/2)*r.r);c.arc(r.x,r.y,Math.max(1,r.r),r.gap+Math.PI+r.gw/2,r.gap+PI2-r.gw/2)}else if(r.gw){c.arc(r.x,r.y,Math.max(1,r.r),r.gap+r.gw/2,r.gap-r.gw/2+PI2)}else c.arc(r.x,r.y,Math.max(1,r.r),0,PI2);c.stroke();
  c.lineWidth=r.w*.35;c.strokeStyle=r.purple?'#e6c8ff':'#fffbe0';c.globalAlpha=r.purple?.6:.9;c.stroke();c.restore()}
 /* feixes */
 for(const q of OC.beams){if(q.sx===undefined)continue;c.save();c.globalCompositeOperation='lighter';
  if(q.t<q.tw){const k=q.t/q.tw;c.strokeStyle=q.kind==='giant'?'#ffe7a0':'#ffd23d';c.globalAlpha=.35+.5*k*(.6+.4*Math.sin(tg*40));c.lineWidth=1.5+k*2;c.beginPath();c.moveTo(q.sx,q.sy);c.lineTo(q.ex,q.ey);c.stroke();
   if(q.kind==='giant'){c.globalAlpha=.12*k;c.lineWidth=q.w;c.stroke()}}
  else{const k=1-(q.t-q.tw)/q.ta,w=q.w*(.8+.2*Math.sin(tg*60));c.globalAlpha=.35*k;c.strokeStyle='#ffb21a';c.lineWidth=w*1.8;c.beginPath();c.moveTo(q.sx,q.sy);c.lineTo(q.ex,q.ey);c.stroke();
   c.globalAlpha=.8*k;c.strokeStyle='#ffe066';c.lineWidth=w;c.stroke();c.globalAlpha=k;c.strokeStyle='#fffdf0';c.lineWidth=w*.38;c.stroke();
   if(rd()<.6)v8fx('hit',q.sx+(q.ex-q.sx)*rd(),q.sy+(q.ey-q.sy)*rd(),{s:1.6,fps:30})}c.restore()}
 /* olhos orbitando */
 for(const L of OC.orbs)for(const e of L)if(e.x!==undefined)v8img(c,'v8oc',e.big?'eyebig':'eyeb',e.big?1:0,e.x,e.y,e.big?.8:.6,{sm:true});
 /* drones */
 for(const d of OC.drones){c.save();if(d.fl>0)c.globalAlpha=.5;px8(c,'x_ocu','olho',player.x<d.x-30?0:player.x>d.x+30?2:1,d.x,d.y+9,1.6,player.x<d.x?-1:1);c.restore();c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25;c.fillStyle=RG(c,d.x,d.y,2,30,'#00f2ff','#00f2ff00');c.fillRect(d.x-30,d.y-30,60,60);c.restore()}
 /* campo de olhos */
 const F=OC.field;if(F)for(const e of F.E){if(e.st===0){c.save();c.globalAlpha=.35;c.fillStyle='#2a2010';c.beginPath();c.ellipse(e.x,e.y,9,5,0,0,PI2);c.fill();c.restore();continue}
  v8img(c,'v8oc','eyeblink',e.st===1?Math.max(0,5-Math.floor(e.t/.32*5)):0,e.x,e.y,.42,{sm:true});if(e.st===1){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.4;c.strokeStyle='#ffd23d';c.beginPath();c.arc(e.x,e.y,12+e.t*20,0,PI2);c.stroke();c.restore()}}
 /* selo absoluto */
 const Sl=OC.seal;if(Sl&&!Sl.done){const k=Math.min(1,Sl.t/Sl.tw),P=triV(O.triK);c.save();c.globalCompositeOperation='lighter';
  if(!Sl.boom){c.globalAlpha=.25+.35*k;c.strokeStyle='#a050ff';c.lineWidth=4;c.beginPath();c.arc(OCX,OCY,OCR*1.1,0,PI2);c.stroke();c.fillStyle='rgba(255,210,60,'+(.06+.12*k*(.5+.5*Math.sin(tg*18)))+')';c.beginPath();c.moveTo(P[0][0],P[0][1]);c.lineTo(P[1][0],P[1][1]);c.lineTo(P[2][0],P[2][1]);c.closePath();c.fill();
   v8img(c,'v8oc','sym',0,OCX,OCY,2.4*k,{add:true,al:.6*k});const Q=safeTri(Sl);c.globalAlpha=.85;c.fillStyle='rgba(255,250,200,.35)';c.strokeStyle='#fffbe0';c.lineWidth=3;c.beginPath();c.moveTo(Q[0][0],Q[0][1]);c.lineTo(Q[1][0],Q[1][1]);c.lineTo(Q[2][0],Q[2][1]);c.closePath();c.fill();c.stroke()}
  else{const kk=1-(Sl.t-Sl.tw)/.9;c.globalAlpha=Math.max(0,kk)*.8;c.fillStyle='#ffe9a0';c.beginPath();c.rect(OX0,OY0,OX1-OX0,OY1-OY0);const Q=safeTri(Sl);c.moveTo(Q[0][0],Q[0][1]);c.lineTo(Q[2][0],Q[2][1]);c.lineTo(Q[1][0],Q[1][1]);c.closePath();c.fill('evenodd')}c.restore()}
 /* raios da sobrecarga */
 for(let i=OC.zaps.length-1;i>=0;i--){const z=OC.zaps[i];z.t+=1/60;if(z.t>1.2||!b){OC.zaps.splice(i,1);continue}c.save();c.globalCompositeOperation='lighter';c.strokeStyle='#7ff6ff';c.lineWidth=3;c.globalAlpha=1-z.t/1.2;c.beginPath();c.moveTo(z.x,z.y);let x=z.x,y=z.y;for(let s=1;s<=8;s++){const tt=s/8;x=z.x+(b.x-z.x)*tt+(rd()-.5)*24;y=z.y+(b.y-z.y)*tt+(rd()-.5)*24;c.lineTo(x,y)}c.stroke();c.restore()}
 /* pedaços de pedra */
 for(const q of OC.chunks){c.save();c.translate(q.x,q.y);c.rotate(q.rot);c.fillStyle=q.m?'#7c8088':'#2a2430';c.strokeStyle=q.m?'#c8ccd4':'#b8862a';c.lineWidth=1;c.beginPath();c.moveTo(-q.r,-q.r*.6);c.lineTo(q.r*.8,-q.r);c.lineTo(q.r,q.r*.7);c.lineTo(-q.r*.6,q.r);c.closePath();c.fill();c.stroke();c.restore()}
 /* paredes de luz do triângulo (fase 4) */
 if(O.ph>=4){const P=triV(O.triK);c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const a=P[i],q=P[(i+1)%3];c.strokeStyle='#fff3c0';c.globalAlpha=.25+.15*Math.sin(tg*6+i);c.lineWidth=16;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(q[0],q[1]);c.stroke();c.globalAlpha=.8;c.lineWidth=2;c.stroke()}c.restore()}
 /* ventilador de teto: sombra girando no chão + feixes de luz */
 const fs=O.fan;if(fs>0){c.save();c.translate(OCX,OY0+300);c.rotate(tg*fs*2.4);c.globalAlpha=.11*Math.min(1,fs);c.fillStyle='#000';for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.ellipse(0,-120,34,120,0,0,PI2);c.fill()}c.restore()}
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const x=OCX-420+i*420+Math.sin(tg*.2+i)*30;const g=c.createLinearGradient(x,OY0,x+140,OY1);g.addColorStop(0,'rgba(255,230,160,.07)');g.addColorStop(1,'rgba(255,230,160,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-30,OY0);c.lineTo(x+40,OY0);c.lineTo(x+260,OY1);c.lineTo(x+120,OY1);c.closePath();c.fill()}c.restore()}
/* --- sombra da Pupila do Vigilante: mostra por um instante onde os tiros inimigos vão estar --- */
function pupilaDraw(c){if(!relOn('pupila_v'))return;const k=.22+.12*Math.max(0,((V6.eq&&V6.eq.spd)||1)-1)*4+(NF.rolling&&NF.rolling()?.1:0);c.save();c.globalAlpha=.35;c.fillStyle='#b98aff';
 for(const p of enemyProjectiles){const x=p.x+p.vx*k,y=p.y+p.vy*k;c.beginPath();c.arc(x,y,Math.max(3,p.radius*.8),0,PI2);c.fill()}c.restore();
 if(relOn('olho_abs')){const e=enemies.find(q=>q.bd||q.elite);if(e){c.save();c.strokeStyle='#ffd23d';c.globalAlpha=.6+.3*Math.sin(gameTime*6);c.lineWidth=2;c.beginPath();c.arc(e.x,e.y,e.radius+10,0,PI2);c.stroke();c.restore();
  c.save();c.globalAlpha=.3;c.strokeStyle='#ffd23d';c.setLineDash([4,6]);for(const p of enemyProjectiles){if(p.src!==e&&!(e.bd&&p.bp))continue;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x+p.vx*.45,p.y+p.vy*.45);c.stroke()}c.restore()}}}
/* =====================================================================================================
   ENTRADA TEATRAL
   ===================================================================================================== */
function introStart(){const D=V6.D,seen=D&&D.prog&&D.prog.intro8&&D.prog.intro8.oc;OC.intro={t:0,short:!!seen,eyeT:seen?3.2:8.4,said:0};if(D){D.prog.intro8=D.prog.intro8||{};D.prog.intro8.oc=1}
 const A=ARN.cur;if(A&&A.oc){A.oc.lit=0;A.oc.mon=0;A.oc.eyes=0;A.oc.fan=0}document.body.classList.add('v6cine');CAM.look={x:OCX,y:OCY-340,t:0,a:.9,h:30,d:.8,cine:1}}
function introSkip(){const I=OC.intro;if(!I)return;if(I.t<I.eyeT-.2){I.t=I.eyeT-.2;const A=ARN.cur;if(A&&A.oc&&A.oc.beam<0)A.oc.beam=3.2;return}introEnd()}
function introEnd(){const I=OC.intro;if(!I)return;OC.intro=null;document.body.classList.remove('v6cine');if(CAM.look&&CAM.look.cine){const L=CAM.look;L.t=Math.max(L.t,L.a+L.h)}const A=ARN.cur;if(A&&A.oc){A.oc.lit=6;A.oc.mon=3;A.oc.eyes=4;A.oc.fan=1}const b=ocB();if(b){b.vis=1;b.calm=1;setEye('open')}}
function introUpd(dt){const I=OC.intro;if(!I)return;I.t+=dt;const A=ARN.cur,O=A&&A.oc,b=ocB(),t=I.t,sh=I.short;if(!O)return;
 const T=sh?{lit:[.1,.08],mon:[.6,.1],eye:[.9,.08],fan:1.2,beam:1.3,down:[1.4,1.8]}:{lit:[.3,.25],mon:[1.9,.25],eye:[2.7,.22],fan:3.6,beam:3.8,down:[4.4,2]};
 const lit=Math.min(6,Math.floor((t-T.lit[0])/T.lit[1])+1);if(t>=T.lit[0]&&lit>O.lit){O.lit=lit;V8S.whoosh()}
 const mon=Math.min(3,Math.floor((t-T.mon[0])/T.mon[1])+1);if(t>=T.mon[0]&&mon>O.mon){O.mon=mon;V8S.tink()}
 const ey=Math.min(4,Math.floor((t-T.eye[0])/T.eye[1])+1);if(t>=T.eye[0]&&ey>O.eyes){O.eyes=ey;V8S.lens()}
 if(t>=T.fan)O.fan=Math.min(1,(t-T.fan)*.5);
 if(t>=T.beam&&O.beam<0){O.beam=0;V8S.bellLow()}
 if(b){const d0=T.down[0],d1=T.down[1];b.inv=Math.max(b.inv,.3);b.calm=.3;if(t<d0){b.vis=0;b.y=-900}else{b.vis=1;const k=Math.min(1,(t-d0)/d1),e=1-Math.pow(1-k,3);b.x=OCX;b.y=OCY-30-220*(1-e);EYE.to=0;EYE.open=0}
  if(t>=I.eyeT&&!I.opened){I.opened=1;setEye('open');EYE.open=.2;EYE.dil=.1;EYE.td=1;NF.shake(8);V8S.choir(73,3);V8S.bellLow();O.flash=1}
  if(b.vis)anim(b,t<I.eyeT?'levitar':'alerta',t<I.eyeT?4:6);if(t>I.eyeT+(sh?1:1.8))introEnd()}}
{const _ch=NF.cineHold;NF.cineHold=(b,dt)=>{if(OC.intro&&b&&b.bd&&b.bd.id==='illuminati'){b.t=Math.min(b.t,1.25);ocInit(b);return true}return _ch?_ch(b,dt):false}}
{const _im=NF.inMap;NF.inMap=(mx,my)=>OC.intro||OC.death&&OC.death.t<1?[0,0]:_im?_im(mx,my):null}
{const _f=NF.fire;NF.fire=function(){if(OC.intro)return true;return _f.apply(this,arguments)}}
for(const ev of['keydown','pointerdown'])window.addEventListener(ev,e=>{if(OC.intro&&!(e.key&&/^(Escape|p|P)$/.test(e.key)))introSkip()},true);
delete BSAY.illuminati;delete BPOSE.illuminati;   // os quadros antigos de morte (BDEATH) voltam a tocar
/* =====================================================================================================
   MORTE EM LUZ
   ===================================================================================================== */
function deathStart(e){OC.death={t:0,x:e.x,y:e.y,ph:OC.ph,halo:0};OC.b=null;OC.say=null;OC.rings.length=0;OC.beams.length=0;OC.marks.length=0;OC.orbs.length=0;OC.drones.length=0;OC.field=null;OC.seal=null;OC.puz=null;enemyProjectiles.length=0;
 for(let i=0;i<30;i++){const a=rd()*PI2,s=120+rd()*200;OC.chunks.push({x:e.x+(rd()-.5)*70,y:e.y+(rd()-.5)*70,vx:Math.cos(a)*s,vy:Math.sin(a)*s-160,r:3+rd()*7,t:0,rot:rd()*6,vr:(rd()-.5)*12,m:i%3===0})}
 V8S.glass();NF.shake(8);BN.t=0}
function deathUpd(dt){const D=OC.death;if(!D)return;D.t+=dt;const t=D.t;
 if(t<1.2){EYE.to=1;EYE.td=1}else if(t<2.4){EYE.to=(t*9|0)%2?1:.1;EYE.spin=(t-1.2)*8;EYE.tg=(t*13|0)%2?1:.2}else{EYE.spin=0;EYE.tg=.3}
 if(t>2.4&&t<5.6){EYE.to=1;EYE.td=.2}if(t>5.6){EYE.to=0}   // e então ele fecha o olho pela primeira vez
 if(t>2.2&&!D.star){D.star=1;V8S.bellLow()}if(t>3.1&&!D.white){D.white=1;OCV.white=1.1}
 if(t>4&&!D.imp){D.imp=1;v8fx('absorb',D.x,D.y,{s:3,fps:24});V8S.glass();setTimeout(()=>V8S.bell(),300);for(let i=0;i<420;i++){const a=rd()*PI2,s=30+rd()*260;OC.dust.push({x:D.x,y:D.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,t:0,l:2+rd()*3})}
  const A=ARN.cur;if(A&&A.oc){OC.drop={x:D.x,y:D.y+30,t:0}}}
 if(t>5.4){OC.death=null;if(OC.pendDone){const f=OC.pendDone;OC.pendDone=null;safe(f)}banner('O OLHO SE FECHOU','#fff3c0',2.4)}}
OC.dust=[];
function deathDraw(c){const D=OC.death,tg=gameTime;
 for(let i=OC.dust.length-1;i>=0;i--){const d=OC.dust[i];d.t+=1/60;d.x+=d.vx/60;d.y+=d.vy/60;d.vy+=28/60;d.vx*=.985;if(d.t>d.l){OC.dust.splice(i,1);continue}c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.max(0,1-d.t/d.l);c.fillStyle=d.t<.4?'#fff':'#ffd23d';c.fillRect(d.x,d.y,2,2);c.restore()}
 if(OC.drop){const p=OC.drop;p.t+=1/60;px8(c,'x_ocu','olho',3,p.x,p.y+Math.sin(tg*2)*2,1.3,1);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.15*Math.sin(tg*3);c.fillStyle=RG(c,p.x,p.y-8,2,30,'#ffd23d','#ffd23d00');c.fillRect(p.x-30,p.y-38,60,60);c.restore();
  if(Math.hypot(player.x-p.x,player.y-p.y)<34){OC.drop=null;sfx('unlock');hudMsg('Olho mecânico fechado: guardado no baú','#ffd23d');if(V6.D&&ITM.olho_m)inv.add('olho_m',1)}}
if(!D)return;const t=D.t,x=D.x,y=D.y,k=KS;
 if(false){const sh=t<1.2?(rd()-.5)*4:0;c.save();const L=ATL.v8oc&&ATL.v8oc.body;if(L)v8img(c,'v8oc','body',Math.min(3,D.ph-1),x+sh,y,k,{sm:true});v8img(c,'v8oc','cracks',0,x+sh,y,k,{add:true,al:Math.min(1,t)});c.restore();drawEye(c,x+sh,y,k,D.ph);
  if(t<2.6){const kk=Math.min(1,t/2.6);c.save();c.translate(x,y-92*k);c.globalCompositeOperation='lighter';c.strokeStyle='#ffd23d';c.lineWidth=4;c.globalAlpha=1-kk;for(const s of[-1,1]){c.save();c.translate(s*kk*70,kk*kk*120);c.rotate(s*kk*1.6);c.scale(1,.25);c.beginPath();c.arc(0,0,58,s<0?Math.PI*.5:-Math.PI*.5,s<0?Math.PI*1.5:Math.PI*.5);c.stroke();c.restore()}c.restore()}}
 if(t>1.7&&t<4.2){const kk=Math.min(1,(t-1.7)/1.4);c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(tg*.6);c.globalAlpha=Math.min(1,kk*1.4)*(t>3.9?1-(t-3.9)/.3:1);for(let i=0;i<12;i++){c.rotate(PI2/12);c.fillStyle=i%2?'#fff8d8':'#ffffff';c.beginPath();c.moveTo(-6,0);c.lineTo(0,-(40+260*kk)*(i%2?.6:1));c.lineTo(6,0);c.fill()}
  c.fillStyle=RG(c,0,0,4,90+120*kk,'#ffffff','#ffd23d00');c.beginPath();c.arc(0,0,90+120*kk,0,PI2);c.fill();c.restore()}}
{const _k=NF.kill;NF.kill=function(e,dr){const oc=e&&e.bd&&e.bd.id==='illuminati'&&isOC();if(oc)e.__ocd=1;_k.apply(this,arguments);if(oc&&e.hp<=0&&!OC.death)deathStart(e)}}
{const _ad=NF.arenaDone;NF.arenaDone=function(A){if(OC.death&&isOC()){const args=arguments,me=this;OC.pendDone=()=>_ad.apply(me,args);return}return _ad.apply(this,arguments)}}
/* drops (itens com efeito de verdade) */
Object.assign(ITM,{
 pupila_v:{n:'Pupila do Vigilante',t:'rel',r:'l',ic:'eye',c:'#ffd23d',d:'Mostra por um instante a sombra de onde os tiros inimigos vão estar. Quanto mais rápido o Nick (velocidade e rolamento), mais à frente a sombra.',st:{},img:['v8oc','eyeb',0]},
 olho_abs:{n:'Olho Absoluto',t:'rel',r:'l',ic:'eye',c:'#fff3c0',d:'Marca o chefe ou a elite mais perto e mostra antes a trajetória dos tiros dele.',st:{},img:['v8oc','eyeglow',0]},
 visao_cod:{n:'Visão de Código',t:'cons',r:'e',ic:'chip',c:'#00f2ff',d:'Uso único: por 60 s revela os pontos fracos (+35% de dano crítico) e os ladrilhos de armadilha escondidos.',img:['v8oc','sym',2]},
 chave_pan:{n:'Chave do Panóptico',t:'esp',r:'l',w:.1,ic:'key',c:'#e8f6ff',d:'Abre a sala branca, onde os cientistas controlavam a máquina. Use no computador da casa (aba Sala branca).'},
 selo_q:{n:'Selo Quebrado',t:'rel',r:'l',ic:'tri',c:'#00f2ff',d:'Vencido pelo selo. Uma vez por sala, anula o primeiro efeito negativo que cairia no Nick (lentidão, estamina cortada, veneno).',st:{},img:['v8oc','sym',0]},
 olho_m:{n:'Olho mecânico fechado',t:'esp',r:'r',w:.1,ic:'eye',c:'#9aa4b0',d:'Ficou no triângulo vazio quando ele fechou o olho. Não pisca mais.'}});
BLOOT.illuminati={items:['pupila_v','olho_abs','visao_cod','chave_pan'],res:{ouro:8,essencia:4},txt:'Ele fechou o olho. A Chave do Panóptico abre a sala branca (computador da casa).'};
{const _bl=NF.bossLoot;NF.bossLoot=function(id){const r=_bl.apply(this,arguments);if(id==='illuminati'&&OC.puzWin&&!(V6.D&&inv.has('selo_q')))r.items=(r.items||[]).concat(['selo_q']);if(id==='illuminati'&&OC.overheat)r.txt=(r.txt?r.txt+' · ':'')+'Vitória por sobrevivência: o núcleo dele superaqueceu.';return r}}
/* =====================================================================================================
   PONTO FRACO: só o olho aberto; corpo e olho fechado ricocheteiam
   ===================================================================================================== */
function ocHit(e,p,d){if(!isOC())return;if(e.inv>0){v8fx('spark',p.x,p.y,{s:2,rot:Math.atan2(p.vy||0,p.vx||0)+Math.PI});if(rd()<.4)V8S.tink();return 1e-6}v8fx('hit',p.x,p.y,{s:1.8});return undefined;const op=EYE.open;let toEye=false;if(op>=.25){const vx=p.vx||0,vy=p.vy||0,sp=Math.hypot(vx,vy)||1,dx=e.x-p.x,dy=e.y-p.y,along=(dx*vx+dy*vy)/sp,perp=Math.abs(dx*vy-dy*vx)/sp;toEye=perp<ALM.aw*KS*EYE.big*.95+(p.radius||4)&&along>-10}
 if(toEye){e.flash=1;EYE.bl=Math.min(EYE.bl,.05);v8fx('hit',e.x+(rd()-.5)*10,e.y+(rd()-.5)*8,{s:2.2});return undefined}
 /* ricochete com faíscas */
 v8fx('spark',p.x,p.y,{s:2,rot:Math.atan2(p.vy||0,p.vx||0)+Math.PI});if(rd()<.5)V8S.tink();return 1e-6}
{const I=BD[bIdx('illuminati')];Object.assign(I,{n:'OCULUS ILLUMINATUS',ai:ocAI,draw:ocBossDraw,onPhase:()=>{},onHit:ocHit,phs:[.7,.4],hp:5200,t:60,r:58,cd:24})}
/* =====================================================================================================
   ATUALIZAÇÃO, DESENHO DE TELA, BARRA, MÚSICA E LIMPEZA
   ===================================================================================================== */
NF.on('arena:enter',e=>{if(e.id!=='panoptico')return;OC.ph=1;OC.say=null;OC.death=null;OC.puz=null;OC.puzWin=0;OC.overheat=0;OC.drop=null;OC.dust.length=0;OC.chunks.length=0;
 OC.rings.length=0;OC.beams.length=0;OC.marks.length=0;OC.orbs.length=0;OC.drones.length=0;OC.cones.length=0;OC.lines.length=0;OC.zaps.length=0;OC.field=null;OC.seal=null;
 Object.assign(EYE,{open:0,to:0,dil:.4,td:.4,glow:0,tg:0,pant:0,bl:2,spin:0,big:1,tbig:1});Object.assign(HALO,{a:0,sp:.6,tsp:.6,tilt:0,sun:0});OC.introPend=1});
NF.on('arena:exit',e=>{if(e.id!=='panoptico')return;OC.intro=null;OC.say=null;OC.b=null;document.body.classList.remove('v6cine');musStop()});
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(!isOC())return;if(OC.introPend&&!TRS.on){OC.introPend=0;introStart()}safe(introUpd,dt);safe(ocWorld,dt);safe(deathUpd,dt);if(OC.say){OC.say.t+=dt;if(OC.say.t>OC.say.d+(OC.say.wh?1:0))OC.say=null}safe(musUpd,dt);
 const b=ocB();if(b&&OC.ph>=4)EYE.tbig=1.55;else EYE.tbig=1}}
{const _pr=NF.pre;NF.pre=function(dt){_pr.call(this,dt);if(isOC())safe(ocPre,dt)}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(isOC()){safe(ocWorldDraw,ctx);safe(deathDraw,ctx)}safe(pupilaDraw,ctx);if(_ra)_ra.apply(this,arguments);
 if(isOC()){const A=ARN.cur,O=A.oc;if(O&&O.beam>=0&&O.beam<4.2){const b=ocB(),bx=OCX,by=OCY+20,k=Math.min(1,O.beam*2,(4.2-O.beam)*.8);const c=ctx;c.save();c.globalCompositeOperation='lighter';
   const g=c.createLinearGradient(0,by-900,0,by);g.addColorStop(0,'rgba(255,243,160,0)');g.addColorStop(.7,'rgba(255,243,160,.5)');g.addColorStop(1,'rgba(255,255,230,.9)');c.globalAlpha=k*.8;c.fillStyle=g;c.fillRect(bx-26,by-900,52,900);c.globalAlpha=k*.3;c.fillRect(bx-70,by-900,140,900);
   for(let i=0;i<10;i++){const yy=by-((gameTime*120+i*90)%800);c.globalAlpha=k*.6;c.fillStyle='#fff3c0';c.fillRect(bx-20+((i*37)%40),yy,2,2)}c.restore()}}}}
{const _fe=NF.frameEnd;NF.frameEnd=function(){if(_fe)_fe.apply(this,arguments);if(!isOC()&&!OC.death)return;const c=ctx;
 if(OC.intro){const I=OC.intro;const dk=Math.max(0,1-Math.max(0,I.t-.2)/(I.short?1.2:4));if(dk>0){c.save();c.fillStyle='rgba(0,0,0,'+(.85*dk)+')';c.fillRect(0,0,VW,VH);c.restore()}
  c.save();c.fillStyle='#000';const bh=Math.min(64,VH*.09);c.fillRect(0,0,VW,bh);c.fillRect(0,VH-bh,VW,bh);c.font='700 11px monospace';c.fillStyle='rgba(255,255,255,.5)';c.textAlign='right';c.fillText('toque ou tecla: pular',VW-14,VH-bh/2+4);c.restore()}
 if(OCV.vig>0){c.save();const k=Math.min(1,OCV.vig);c.fillStyle=RG(c,VW/2,VH/2,Math.min(VW,VH)*.3,Math.max(VW,VH)*.75,'rgba(0,0,0,0)','rgba(0,0,0,'+(.55*k)+')');c.fillRect(0,0,VW,VH);c.restore()}
 if(OCV.white>0&&S.flash){c.save();c.globalAlpha=Math.min(S.reduce?.3:.85,OCV.white);c.fillStyle='#fffbe8';c.fillRect(0,0,VW,VH);c.restore()}
 const b=ocB();if(b&&b.oc&&OC.ph>=4&&b.oc.surv>0){c.save();c.font='800 12px monospace';c.textAlign='center';c.fillStyle='#fff3c0';c.globalAlpha=.85+.15*Math.sin(gameTime*6);c.fillText('O NÚCLEO DELE AQUECE · '+Math.ceil(b.oc.surv)+' s',VW/2,VH-74);c.restore()}}}
/* espelho do selo na tela (os monitores ficam no alto da arena) e setas para os olhos da parede fora da tela */
function puzHud(c){const P=OC.puz,A=ARN.cur;if(!P||!A||!A.oc||OC.death)return;const tg=gameTime,w=170,h=46,x=VW/2-w/2,y=10;c.save();c.fillStyle='rgba(6,10,14,.78)';c.strokeStyle=P.st==='fail'?'#ff5a5a':P.st==='ok'?'#7ff6ff':'#00f2ff';c.lineWidth=1.5;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,6):c.rect(x,y,w,h);c.fill();c.stroke();
 c.font='800 9px monospace';c.textAlign='center';c.fillStyle='#7ff6ff';c.fillText(P.st==='show'?'MONITORES · DECORE A ORDEM':P.st==='input'?'ATIRE NOS OLHOS NESSA ORDEM':P.st==='ok'?'SOBRECARGA!':'ORDEM ERRADA',VW/2,y+11);
 for(let i=0;i<3;i++){const sx=x+35+i*50,sy=y+30,sv=P.sh[i];c.globalAlpha=1;c.strokeStyle=P.st==='input'&&i===P.i?'#ffd23d':'rgba(127,246,255,.35)';c.lineWidth=P.st==='input'&&i===P.i?2:1;c.strokeRect(sx-14,sy-12,28,24);
  if(sv>=0)v8img(c,'v8oc','sym',sv,sx,sy,.3,{al:P.st==='input'&&i<P.i?.35:1});}
 if(P.st==='input'){const z=CAM.z||1;for(const e of A.oc.weyes){if(e.sym<0||e.ok)continue;const sx=(e.x-CAM.x)*z,sy=(e.y-14-CAM.y)*z;if(sx>20&&sx<VW-20&&sy>20&&sy<VH-20)continue;
   const ax=cl(sx,26,VW-26),ay=cl(sy,70,VH-30),ang=Math.atan2(sy-ay,sx-ax);c.save();c.translate(ax,ay);c.globalAlpha=.75+.25*Math.sin(tg*8);v8img(c,'v8oc','sym',e.sym,0,0,.26);c.rotate(ang);c.fillStyle='#00f2ff';c.beginPath();c.moveTo(22,0);c.lineTo(12,-6);c.lineTo(12,6);c.closePath();c.fill();c.restore()}}
 c.restore()}
/* barra de vida da folha do criador (triângulos), com as marcas das 4 formas */
{const _bb=NF.bossBar;NF.bossBar=(c,b)=>{if(!(b&&b.bd&&b.bd.id==='illuminati'&&isOC()))return _bb(c,b);if(OC.intro)return true;const T=ATL.v8oc&&ATL.v8oc.bar,im=atl('v8oc');if(!T||!im)return _bb(c,b);
 const f=T[0],w=Math.min(560,VW-40),k=w/f[2],h=f[3]*k,x=(VW-w)/2,y=VH-h-8,ix=x+150*k,iw=(860-150)*k,iy=y+30*k,ih=30*k,fr=Math.max(0,b.hp/b.maxHp);c.save();c.imageSmoothingEnabled=true;
 const g=c.createLinearGradient(0,iy,0,iy+ih);g.addColorStop(0,OC.ph>=4?'#ffffff':'#ffe58a');g.addColorStop(.5,OC.ph>=4?'#ffe9a8':'#ffc21a');g.addColorStop(1,'#b8720a');c.fillStyle=g;c.fillRect(ix,iy,iw*fr,ih);
 if(b.vuln>1){c.globalCompositeOperation='lighter';c.globalAlpha=.35+.25*Math.sin(gameTime*14);c.fillStyle='#fff';c.fillRect(ix,iy,iw*fr,ih);c.globalCompositeOperation='source-over';c.globalAlpha=1}
 c.drawImage(im,f[0],f[1],f[2],f[3],x,y,w,h);for(const m of[.7,.4,.15]){c.fillStyle='rgba(0,0,0,.8)';c.fillRect(ix+iw*m-1.5,iy,3,ih);c.fillStyle='rgba(255,230,150,.6)';c.fillRect(ix+iw*m-.5,iy,1,ih)}
 c.font='800 '+Math.max(9,Math.round(11*k*1.6))+'px monospace';c.textAlign='center';c.fillStyle='#ffe9a8';c.shadowColor='#000';c.shadowBlur=4;
 const st=['','O VIGILANTE','O INQUISIDOR','O DEUS DE OURO','O ABSOLUTO'][OC.ph];c.fillText('OCULUS ILLUMINATUS · '+st+(b.stun8>0?' · ATORDOADO':''),x+w*.55,y+18*k);c.restore();return true}}
/* trilha por forma (sintetizada): 1 drone + sino + coro sussurrado; 2 fábrica; 3 coro e sintetizador dourado; 4 glitch */
const MUS={on:0,t:0,beat:0,n:null,ph:0};
{const _mc=NF.mctx;NF.mctx=function(){if(isOC()&&(ocB()||OC.intro))return'oc'+OC.ph;return _mc.apply(this,arguments)}}
for(const k of['oc1','oc2','oc3','oc4'])MDF6[k]='-';
{const _ml=NF.mctxList;if(_ml)NF.mctxList=function(){const L=_ml.apply(this,arguments)||[];return L.concat([['oc1','Oculus · O Vigilante'],['oc2','Oculus · O Inquisidor'],['oc3','Oculus · O Deus de Ouro'],['oc4','Oculus · O Absoluto']])}}
function musOn(){const sel=S.mmap&&typeof S.mmap==='string'?S.mmap:'';return S.sound&&S.music>0&&!/oc[1-4]:[a-z]/.test(sel)}
function musStop(){MUS.on=0;if(MUS.n){try{MUS.n.g.gain.setTargetAtTime(0,audioCtx.currentTime,.4);const n=MUS.n;setTimeout(()=>{try{n.o.forEach(o=>o.stop())}catch(e){}},1500)}catch(e){}MUS.n=null}}
function musStart(){try{const g=audioCtx.createGain();g.gain.value=0;g.connect(audioCtx.destination);const lp=audioCtx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(g);
  const o=[];for(const[f,ty,v]of[[55,'sine',.5],[82.4,'triangle',.18],[110.3,'sawtooth',.05]]){const os=audioCtx.createOscillator(),gg=audioCtx.createGain();os.type=ty;os.frequency.value=f;gg.gain.value=v;os.connect(gg);gg.connect(lp);os.start();o.push(os)}
  MUS.n={g,lp,o};MUS.on=1;g.gain.setTargetAtTime(.09*S.music*(window.NXVOL??1),audioCtx.currentTime,1.2)}catch(e){}}
function musUpd(dt){const want=(ocB()||OC.intro)&&musOn()&&!OC.death;if(want&&!MUS.on)musStart();if(!want&&MUS.on){musStop();return}if(!MUS.on)return;MUS.t+=dt;const ph=OC.ph;
 if(MUS.n){MUS.n.lp.frequency.setTargetAtTime(ph===1?600:ph===2?1200:ph===3?2200:3200,audioCtx.currentTime,.8);MUS.n.g.gain.setTargetAtTime((OC.intro&&OC.intro.t>(OC.intro.short?1.4:6.4)&&!OC.intro.opened?0:.09)*S.music*(window.NXVOL??1),audioCtx.currentTime,.3)}
 const bpm=ph===1?60:ph===2?112:ph===3?84:126,step=60/bpm/2;MUS.beat+=dt;if(MUS.beat<step)return;MUS.beat-=step;MUS.k=(MUS.k||0)+1;const k=MUS.k,m=S.music*.9;
 if(ph===1){if(k%8===0)V8S.bell();if(k%16===4)V8S.choir(110,3.5);if(k%4===2&&rd()<.4)V8S.whisper()}
 else if(ph===2){if(k%2===0){v8tone(60,'sine',.18,.12*m,{f2:38});v8noise(.08,.05*m,{lp:400})}if(k%4===2)v8noise(.12,.06*m,{bp:2400,q:3});if(k%8===6){v8tone(120,'square',.12,.03*m,{lp:900});v8tone(1800,'triangle',.05,.02*m)}if(k%4===1)v8tone(55*(k%16<8?1:1.19),'sawtooth',.28,.035*m,{lp:500})}
 else if(ph===3){if(k%16===0)V8S.choir(146.8,4.5);if(k%16===8)V8S.choir(196,4.5);const sc=[392,440,494,587,659,784];v8tone(sc[(k*3)%sc.length],'triangle',.22,.018*m,{lp:3000});if(k%8===0)V8S.bell()}
 else{if(rd()<.55){const f=[220,233,311,415][k%4];v8tone(f*(rd()<.3?2:1),'square',.05+rd()*.06,.03*m,{lp:2400})}if(k%3===0)v8noise(.06,.05*m,{hp:1200});if(k%7===0)v8noise(.4,.04*m,{lp:600,rev:1});if(k%5===0)v8tone(48,'sine',.25,.1*m,{f2:30})}}
}
