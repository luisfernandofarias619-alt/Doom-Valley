/* ===== v8.3 · MINIGAMES DAS FESTAS E EVENTOS =====
   Pedido do criador: "poderia ter eventos de minigames também".
   Arte do pacote "minigames" de Aleksandr Makarov (@IknowKingRabbit): X e O, pinos, bola, setas, medidor de força,
   molduras, tacos e disco de hóquei. Tabuleiro, pista e mesa são desenhados com a paleta do próprio pacote.
   - Jogo da Velha: mesa do Café (uma partida por dia valendo prêmio, contra a Celeste), torneio de três adversários
     na Festa das Flores e no evento "Torneio no Café".
   - Boliche de Abóboras: Feira da Colheita e evento "Boliche na praça" (outono). Três toques: posição, curva e força.
   - Hóquei no Gelo: Festival do Gelo e evento "Rinque na praça" (inverno). Arraste o taco; primeiro a 5 gols ou quem
     tiver mais gols em 2 minutos (empate: gol de ouro).
   Prêmio uma vez por festa/evento (ou por dia, no Café); dá para jogar de novo só pela diversão. */
{
const PAL={BK:'#040303',DK:'#1c1618',IN:'#47416b',GR:'#6c8c50',YE:'#e3d245',OR:'#d88038',RD:'#a13d3b',MR:'#4e282e',PU:'#9a407e',LY:'#f0d472',WH:'#f9f5ef',LV:'#8a8fc4'};
const MG={el:null,cv:null,g:null,raf:0,last:0,game:null,ctx:null,saveP:false,kd:1,ox:0,oy:0,dpr:1,keys:{},res:null,t:0,kb:0};
const mfr=a=>ATL.v8mg&&ATL.v8mg[a]?ATL.v8mg[a][0]:null,MGok=()=>!!(ATL.v8mg&&atl('v8mg')),W8m=()=>!!(ATL.v8w&&atl('v8w'));
function spr(g,a,x,y,s,o){const f=mfr(a),im=atl('v8mg');if(!f||!im)return;s=s||1;o=o||{};g.save();g.imageSmoothingEnabled=false;if(o.al!=null)g.globalAlpha*=o.al;g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.fx?-s:s,s);g.drawImage(im,f[0],f[1],f[2],f[3],-f[4],-f[5],f[2],f[3]);g.restore()}
function nine(g,a,x,y,w,h,b){const f=mfr(a),im=atl('v8mg');if(!f||!im)return;b=b||4;const X=[0,b,f[2]-b,f[2]],Y=[0,b,f[3]-b,f[3]],DX=[x,x+b,x+w-b,x+w],DY=[y,y+b,y+h-b,y+h];
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){if(i===1&&j===1)continue;const sw=X[i+1]-X[i],sh=Y[j+1]-Y[j],dw=DX[i+1]-DX[i],dh=DY[j+1]-DY[j];if(sw>0&&sh>0&&dw>0&&dh>0)g.drawImage(im,f[0]+X[i],f[1]+Y[j],sw,sh,DX[i],DY[j],dw,dh)}}
function txt(g,s,x,y,sz,col,al){g.font="700 "+sz+"px 'DVPixel',monospace";g.textAlign=al||'left';g.textBaseline='middle';g.fillStyle='rgba(4,3,3,.75)';g.fillText(s,x+sz*.09,y+sz*.09);g.fillStyle=col;g.fillText(s,x,y)}
const call=(o,m,...a)=>{try{return o&&o[m]&&o[m](...a)}catch(e){errs.push('minigame: '+(e&&e.message||e));if(errs.length>6)errs.shift()}};   // safe() do motor não passa o this
const bip=(f,t,d,v)=>{try{playSfx(f,t||'square',d||.05,v||.04)}catch(e){}};
/* abóbora 8×8 na paleta do pacote (é a "bola" do boliche e enfeita a mesa da praça) */
const PUMP=['...gk...','.oorroo.','oyorrooo','oyoroorR','ooorooro','oooroorR','.oorroR.','..RRRR..'],PCOL={g:PAL.GR,k:PAL.MR,o:PAL.OR,r:PAL.RD,y:PAL.LY,R:PAL.RD};
function pumpk(g,x,y,s,rot){g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(s,s);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const ch=PUMP[j][i];if(ch!=='.'){g.fillStyle=PCOL[ch];g.fillRect(i-4,j-4,1,1)}}g.restore()}
/* ---------------- moldura comum: tela cheia, pixel art em escala inteira ---------------- */
function mgBuild(){const el=document.createElement('div');el.id='mg8';el.setAttribute('role','dialog');el.setAttribute('aria-label','Minigame');el.innerHTML='<canvas></canvas><button type=button class=mgx>SAIR</button>';document.body.append(el);
 const st=document.createElement('style');st.textContent="#mg8{position:fixed;inset:0;z-index:9988;display:none;background:#0a0807;touch-action:none;user-select:none;-webkit-user-select:none}#mg8 canvas{position:absolute;inset:0;width:100%;height:100%}body.mg8on #nx-ps,body.mg8on #nx-b,body.mg8on #hubclk,body.mg8on #hubjrn,body.mg8on #hubchip,body.mg8on #v6btns,body.mg8on #joystick-base{display:none!important}#mg8 .mgx{position:absolute;right:max(12px,env(safe-area-inset-right));top:max(8px,env(safe-area-inset-top));min-height:34px;padding:0 16px;background:#1c1618e0;color:#f9f5ef;border:1px solid #f9f5ef44;border-radius:3px;font:700 12px 'DVPixel',monospace;letter-spacing:1px;cursor:pointer}";document.head.append(st);
 MG.el=el;MG.cv=el.querySelector('canvas');MG.g=MG.cv.getContext('2d');el.querySelector('.mgx').addEventListener('click',e=>{e.stopPropagation();mgQuit()});
 const P=e=>{const r=MG.cv.getBoundingClientRect();return[((e.clientX-r.left)*MG.dpr-MG.ox)/MG.kd,((e.clientY-r.top)*MG.dpr-MG.oy)/MG.kd]};
 MG.cv.addEventListener('pointerdown',e=>{e.preventDefault();try{MG.cv.setPointerCapture(e.pointerId)}catch(_){}MG.kb=0;const p=P(e);mgIn('down',p[0],p[1])});
 MG.cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons||e.pressure>0){const p=P(e);mgIn('move',p[0],p[1])}});
 MG.cv.addEventListener('pointerup',e=>{const p=P(e);mgIn('up',p[0],p[1])});MG.cv.addEventListener('pointercancel',()=>mgIn('up',0,0));
 addEventListener('keydown',e=>{if(!MG.game)return;e.stopPropagation();if(e.code==='Escape'){e.preventDefault();mgQuit();return}MG.keys[e.code]=1;MG.kb=1;if(!e.repeat&&(e.code==='Space'||e.code==='Enter'||e.code==='KeyE')){e.preventDefault();mgIn('key',0,0)}},true);
 addEventListener('keyup',e=>{if(MG.game)MG.keys[e.code]=0},true)}
function mgIn(t,x,y){if(!MG.game)return;if(MG.res){if((t==='down'||t==='key')&&MG.res.t>.7)mgClose();return}call(MG.game,'input',t,x,y)}
function mgOpen(game,ctx){if(!MGok())return false;if(!MG.el)mgBuild();if(MG.game)return false;MG.game=game;MG.ctx=ctx||{};MG.res=null;MG.t=0;MG.keys={};MG.saveP=isPaused;isPaused=true;
 try{for(const k in keys)keys[k]=false;joystick.active=false;joystick.vectorX=joystick.vectorY=0}catch(e){}
 MG.el.style.display='block';document.body.classList.add('v6cine','mg8on');call(game,'init');MG.last=performance.now();cancelAnimationFrame(MG.raf);MG.raf=requestAnimationFrame(mgLoop);return true}
function mgFinish(res){if(MG.res)return;res=Object.assign({t:0},res);res.lines=(MG.ctx.reward&&safe(MG.ctx.reward,res))||res.lines||[];MG.res=res;if(res.win)sfx('unlock');else bip(196,'triangle',.3,.05)}
function mgClose(){const r=MG.res,ctx=MG.ctx;MG.game=null;MG.res=null;MG.ctx=null;cancelAnimationFrame(MG.raf);if(MG.el)MG.el.style.display='none';document.body.classList.remove('v6cine','mg8on');isPaused=MG.saveP;if(ctx&&ctx.after)safe(ctx.after,r||{quit:1});saveSoon('')}
function mgQuit(){if(!MG.game)return;if(!MG.res)MG.res={quit:1,win:false,t:1};mgClose()}
function mgLoop(now){if(!MG.game)return;MG.raf=requestAnimationFrame(mgLoop);const dt=Math.min(.05,(now-MG.last)/1000);MG.last=now;MG.t+=dt;
 const cv=MG.cv,dpr=MG.dpr=Math.min(2.5,window.devicePixelRatio||1),W=Math.round(innerWidth*dpr),H=Math.round(innerHeight*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const G=MG.game,VW=G.VW,VH=G.VH,kd=MG.kd=Math.max(1,Math.floor(Math.min(W/VW,(H-Math.round(50*dpr))/VH)));MG.ox=Math.round((W-VW*kd)/2);MG.oy=Math.round((H-VH*kd)/2+Math.round(18*dpr));
 const g=MG.g;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0a0807';g.fillRect(0,0,W,H);
 if(!MG.res)call(G,'upd',dt);else MG.res.t+=dt;
 g.setTransform(kd,0,0,kd,MG.ox,MG.oy);g.imageSmoothingEnabled=false;g.save();g.beginPath();g.rect(0,0,VW,VH);g.clip();call(G,'draw',g);if(MG.res)resDraw(g,VW,VH,MG.res);g.restore();
 g.setTransform(dpr,0,0,dpr,0,0);txt(g,G.title,Math.max(16,innerWidth*.03),22,15,G.col||PAL.LY);if(G.sub){const s=call(G,'sub');if(s)txt(g,s,Math.max(16,innerWidth*.03),41,11,'#bba98c')}}
function resDraw(g,VW,VH,r){const k=Math.min(1,r.t/.3),L=r.lines||[],w=Math.min(VW-16,132),h=40+L.length*9+(r.t>.7?10:6),x=Math.round((VW-w)/2),y=Math.round((VH-h)/2);
 g.fillStyle='rgba(4,3,3,'+(.6*k)+')';g.fillRect(0,0,VW,VH);g.save();g.globalAlpha=k;g.translate(VW/2,VH/2);g.scale(.88+.12*k,.88+.12*k);g.translate(-VW/2,-VH/2);
 g.fillStyle=PAL.DK;g.fillRect(x,y,w,h);nine(g,r.win?'frameO':'frameB',x,y,w,h,4);txt(g,r.title||'',VW/2,y+14,10,r.win?PAL.LY:PAL.LV,'center');
 L.forEach((l,i)=>txt(g,l,VW/2,y+30+i*9,5.5,PAL.WH,'center'));if(r.t>.7&&Math.floor(r.t*2)%2)txt(g,'toque para continuar',VW/2,y+h-7,4.5,PAL.LV,'center');g.restore()}
function banner(g,VW,VH,a,l1,c1,l2){if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);const w=Math.min(VW-20,150),x=Math.round((VW-w)/2),y=Math.round(VH/2-17);g.fillStyle=PAL.DK;g.fillRect(x,y,w,34);nine(g,'frameB',x,y,w,34,4);txt(g,l1,VW/2,y+13,8,c1||PAL.LY,'center');if(l2)txt(g,l2,VW/2,y+25,5,PAL.WH,'center');g.restore()}
const nN=id=>(NPCS[id]&&NPCS[id].n)||id,nC=id=>(NPCS[id]&&NPCS[id].c)||PAL.LY;
/* ---------------- JOGO DA VELHA ---------------- */
const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const winOf=b=>{for(const l of LN)if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]])return{p:b[l[0]],l};return b.every(v=>v)?{p:0}:null};
function mmx(b,p){const w=winOf(b);if(w)return[w.p===2?10:w.p===1?-10:0,-1];let best=p===2?-99:99,mv=-1;for(let i=0;i<9;i++)if(!b[i]){b[i]=p;const s=mmx(b,3-p)[0]*.9;b[i]=0;if(p===2?s>best:s<best){best=s;mv=i}}return[best,mv]}
function gVelha(ops,title){const BX=64,BY=24,CS=24;return{VW:200,VH:120,title:title||'JOGO DA VELHA',col:PAL.LY,oi:0,cur:4,
 init(){this.oi=0;this.match()},
 match(){this.sc=[0,0];this.rn=0;this.intro=1.7;this.round()},
 round(){this.b=Array(9).fill(0);this.an=Array(9).fill(0);this.w=null;this.wt=0;this.turn=this.rn%2?2:1;this.rn++;this.ait=.8},
 sub(){return(ops.length>1?'Adversário '+(this.oi+1)+' de '+ops.length+' · ':'')+'quem vencer 2 rodadas leva a partida'},
 cellAt(x,y){if(x<BX||y<BY||x>=BX+CS*3||y>=BY+CS*3)return-1;return Math.floor((y-BY)/CS)*3+Math.floor((x-BX)/CS)},
 put(i,p){if(i<0||this.b[i]||this.w)return;this.b[i]=p;this.an[i]=.001;bip(p===1?523:330);const w=winOf(this.b);if(w){this.w=w;this.wt=0;if(w.p)this.sc[w.p-1]++;bip(w.p===1?784:w.p===2?220:440,'triangle',.18,.05)}else this.turn=3-p},
 input(t,x,y){if(this.intro>0||this.turn!==1||this.w)return;if(t==='down')this.put(this.cellAt(x,y),1);else if(t==='key')this.put(this.cur,1)},
 upd(dt){for(let i=0;i<9;i++)if(this.an[i]>0&&this.an[i]<1)this.an[i]=Math.min(1,this.an[i]+dt*5);if(this.intro>0){this.intro-=dt;return}
  const K=MG.keys;this.kc=(this.kc||0)-dt;if(this.kc<=0){const d=K.ArrowLeft||K.KeyA?-1:K.ArrowRight||K.KeyD?1:K.ArrowUp||K.KeyW?-3:K.ArrowDown||K.KeyS?3:0;if(d){const n=this.cur+d;if(n>=0&&n<9&&!(d===-1&&this.cur%3===0)&&!(d===1&&this.cur%3===2))this.cur=n;this.kc=.17}}
  if(this.w){this.wt+=dt;if(this.wt>1.6)this.next();return}
  if(this.turn===2){this.ait-=dt;if(this.ait<=0){const o=ops[this.oi],E=[];this.b.forEach((v,i)=>{if(!v)E.push(i)});let mv;
   if(E.length>=8||rd()<o.err)mv=E.length>=8&&E.includes(4)&&rd()<.6?4:E[Math.floor(rd()*E.length)];else mv=mmx(this.b.slice(),2)[1];this.put(mv,2);this.ait=.55+rd()*.35}}},
 next(){const s=this.sc;if(s[0]>=2||s[1]>=2||this.rn>=7){const won=s[0]>s[1];if(won&&this.oi<ops.length-1){this.oi++;this.match();return}
   mgFinish({win:won,title:won?'VITÓRIA!':'DERROTA',beat:won?ops.length:this.oi,vs:ops[this.oi].id});return}this.round()},
 draw(g){const o=ops[this.oi],nm=nN(o.id);g.fillStyle=PAL.LV;g.fillRect(0,0,200,120);g.fillStyle='rgba(71,65,107,.25)';for(let y=0;y<120;y+=4)g.fillRect(0,y,200,1);
  g.fillStyle=PAL.IN;g.fillRect(BX-5,BY-3,CS*3+10,CS*3+10);g.fillStyle=PAL.WH;g.fillRect(BX-4,BY-4,CS*3+8,CS*3+8);g.fillStyle=PAL.LV;for(let i=1;i<3;i++){g.fillRect(BX+i*CS-1,BY,2,CS*3);g.fillRect(BX,BY+i*CS-1,CS*3,2)}
  if(MG.kb&&this.turn===1&&!this.w&&this.intro<=0){g.fillStyle='rgba(161,61,59,.18)';g.fillRect(BX+(this.cur%3)*CS+1,BY+Math.floor(this.cur/3)*CS+1,CS-2,CS-2)}
  for(let i=0;i<9;i++)if(this.b[i]){const a=this.an[i],s=a<1?(a<.7?a/.7*1.25:1.25-(a-.7)/.3*.25):1;spr(g,this.b[i]===1?'x':'o',BX+(i%3)*CS+CS/2,BY+Math.floor(i/3)*CS+CS/2,s)}
  if(this.w&&this.w.l){const c=i=>[BX+(i%3)*CS+CS/2,BY+Math.floor(i/3)*CS+CS/2],a=c(this.w.l[0]),b=c(this.w.l[2]),k=Math.min(1,this.wt/.35);g.strokeStyle=this.w.p===1?PAL.RD:PAL.IN;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k);g.stroke()}
  this.side(g,6,30,'VOCÊ','x',this.sc[0],this.turn===1&&!this.w,'frameO');this.side(g,148,30,nm.toUpperCase(),'o',this.sc[1],this.turn===2&&!this.w,'frameB');
  txt(g,this.w?(this.w.p===1?'Você venceu a rodada!':this.w.p===2?nm+' venceu a rodada':'Empate! De novo.'):this.turn===1?'Sua vez: toque numa casa':'Vez de '+nm+'...',100,112,5.5,PAL.WH,'center');
  if(this.intro>0)banner(g,200,120,Math.min((1.7-this.intro)/.25,this.intro/.25),'contra '+nm,nC(o.id),o.tag||'')},
 side(g,x,y,name,pc,sc,on,fr){g.fillStyle=PAL.DK;g.fillRect(x,y,46,58);nine(g,fr,x,y,46,58,4);if(on&&Math.floor(MG.t*3)%2){g.fillStyle='rgba(240,212,114,.15)';g.fillRect(x+4,y+4,38,50)}
  txt(g,name.length>9?name.slice(0,9):name,x+23,y+10,4.6,PAL.WH,'center');spr(g,pc,x+23,y+28,1);txt(g,String(sc),x+23,y+47,10,PAL.LY,'center')}}}
/* ---------------- BOLICHE DE ABÓBORAS ---------------- */
const PINPOS=[[-15,14],[-5,14],[5,14],[15,14],[-10,22],[0,22],[10,22],[-5,30],[5,30],[0,38]];
function gBoliche(rival,title){const cx=100,LX0=cx-24,LX1=cx+24,BY0=108;return{VW:200,VH:122,title:title||'BOLICHE DE ABÓBORAS',col:PAL.OR,
 init(){this.fr=0;this.rolls=[[],[],[]];this.setPins(true);this.ready();this.intro=1.8},
 sub(){const h=this.ph==='pos'?'toque para fixar a posição':this.ph==='ang'?'toque para fixar a curva':this.ph==='pow'?'toque para lançar':'';return'Quadro '+Math.min(3,this.fr+1)+' de 3'+(h?' · '+h:'')},
 setPins(all){if(all)this.pins=PINPOS.map(p=>({x:cx+p[0],y:p[1],vx:0,vy:0,up:1,gone:0,a:0}));else this.pins=this.pins.filter(p=>p.up);this.up0=this.pins.filter(p=>p.up).length},
 ready(){this.ph='pos';this.t=0;this.bx=cx;this.ang=0;this.pw=0;this.ball=null},
 input(t){if((t!=='down'&&t!=='key')||this.intro>0)return;if(this.ph==='pos'){this.ph='ang';this.t=0;bip(392)}else if(this.ph==='ang'){this.ph='pow';this.t=0;bip(440)}else if(this.ph==='pow')this.throw()},
 throw(){const sp=75+this.pw*135;this.ball={x:this.bx,y:BY0,vx:Math.sin(this.ang)*sp,vy:-Math.cos(this.ang)*sp,r:3.6,gut:0,rot:0};this.ph='roll';this.t=0;this.lastGut=0;bip(110,'triangle',.35,.07)},
 knock(p){if(!p.up)return;p.up=0;p.a=Math.atan2(p.vy,p.vx);bip(620+rd()*340,'square',.035,.03)},
 upd(dt){if(this.intro>0){this.intro-=dt;return}this.t+=dt;
  if(this.ph==='pos')this.bx=cx+Math.sin(this.t*2.1)*16;else if(this.ph==='ang')this.ang=Math.sin(this.t*2.5)*.2;else if(this.ph==='pow')this.pw=(1-Math.cos(this.t*3.3))/2;
  else if(this.ph==='roll')this.phys(dt);else if(this.ph==='count'&&this.t>1.6)this.after()},
 phys(dt){const b=this.ball,P=this.pins,n=5,h=dt/n;
  for(let s=0;s<n;s++){if(b&&this.ball){b.x+=b.vx*h;b.y+=b.vy*h;b.rot+=Math.hypot(b.vx,b.vy)*h/b.r;
    if(!b.gut&&(b.x<LX0+1||b.x>LX1-1)){b.gut=b.x<cx?-1:1;b.vx=0;b.x=b.gut<0?LX0-3:LX1+3;this.lastGut=1;bip(80,'sine',.3,.05)}
    if(!b.gut)for(const p of P){if(p.gone)continue;const dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy),m=b.r+2.6;if(d<m&&d>0){const nx=dx/d,ny=dy/d,vn=b.vx*nx+b.vy*ny;if(vn>0){p.vx+=nx*vn*1.3+(rd()-.5)*24;p.vy+=ny*vn*1.3+(rd()-.5)*24;b.vx-=nx*vn*.3;b.vy-=ny*vn*.3;this.knock(p)}p.x=b.x+nx*m;p.y=b.y+ny*m}}
    if(b.y<-8)this.ball=null}
   for(let i=0;i<P.length;i++){const p=P[i];if(p.gone)continue;p.x+=p.vx*h;p.y+=p.vy*h;const sp=Math.hypot(p.vx,p.vy);if(sp>0){const f=Math.max(0,sp-140*h)/sp;p.vx*=f;p.vy*=f}
    if(p.x<LX0||p.x>LX1||p.y<4){p.gone=1;if(p.up)this.knock(p)}
    for(let j=i+1;j<P.length;j++){const q=P[j];if(q.gone)continue;const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),m=5.2;if(d<m&&d>0){const nx=dx/d,ny=dy/d,rv=(p.vx-q.vx)*nx+(p.vy-q.vy)*ny;
     if(rv>0){const k=rv*.95;p.vx-=nx*k;p.vy-=ny*k;q.vx+=nx*k;q.vy+=ny*k;if(rv>10){this.knock(p);this.knock(q)}}const o=(m-d)/2;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o}}}}
  const moving=P.some(p=>!p.gone&&Math.hypot(p.vx,p.vy)>3);if((!this.ball&&!moving)||this.t>6)this.count()},
 count(){const down=this.up0-this.pins.filter(p=>p.up).length,R=this.rolls[this.fr];R.push(down);const first=R.length===1;
  this.msg=first&&down===10?'STRIKE!':!first&&R[0]+down===10?'SPARE!':down===0?(this.lastGut?'Canaleta...':'Nenhum pino'):down+(down===1?' pino':' pinos');
  this.big=this.msg==='STRIKE!'||this.msg==='SPARE!';if(this.big)bip(880,'triangle',.25,.06);this.ph='count';this.t=0},
 fscore(i){const R=this.rolls[i];if(!R.length)return null;const s=R.reduce((a,b)=>a+b,0);return s+(R[0]===10?10:R.length===2&&s===10?5:0)},
 total(){let t=0;for(let i=0;i<3;i++)t+=this.fscore(i)||0;return t},
 after(){const R=this.rolls[this.fr];if(R.length===1&&R[0]<10){this.setPins(false);this.ready();return}
  this.fr++;if(this.fr>=3){const sc=this.total();mgFinish({win:sc>=rival.sc,score:sc,title:sc>=rival.sc?'VITÓRIA!':'FIM DE JOGO'});return}this.setPins(true);this.ready()},
 draw(g){g.fillStyle=PAL.BK;g.fillRect(0,0,200,122);
  // pista: canaletas, faixas e área dos pinos
  g.fillStyle=PAL.DK;g.fillRect(LX0-8,0,64,122);g.fillStyle=PAL.IN;g.fillRect(LX0-6,0,5,122);g.fillRect(LX1+1,0,5,122);g.fillStyle=PAL.LV;g.fillRect(LX0-1,0,1,122);g.fillRect(LX1,0,1,122);
  g.fillStyle=PAL.OR;g.fillRect(LX0,0,48,122);g.fillStyle=PAL.RD;for(let x=LX0+6;x<LX1;x+=8)g.fillRect(x,0,2,122);
  g.fillStyle='rgba(240,212,114,.35)';g.fillRect(LX0,0,48,46);g.fillStyle=PAL.RD;g.fillRect(LX0,98,48,1);
  for(let i=0;i<5;i++){const x=LX0+8+i*8,y=76+Math.abs(2-i)*4;g.fillStyle=PAL.MR;g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,1)}   // setinhas da pista
  for(const p of this.pins){if(p.gone)continue;if(p.up)spr(g,'pin',p.x,p.y+3,1);else spr(g,'pinf',p.x,p.y,1,{rot:p.a})}
  const b=this.ball;if(b)pumpk(g,b.x,b.y,1,b.rot);else if(this.ph==='pos'||this.ph==='ang'||this.ph==='pow')pumpk(g,this.bx,BY0,1,0);
  if(this.ph==='pos'&&Math.floor(this.t*4)%2){spr(g,'arrow',this.bx+9,BY0,1);spr(g,'arrow',this.bx-9,BY0,1,{fx:1})}
  if(this.ph==='ang'||this.ph==='pow'){g.fillStyle=PAL.WH;for(let i=1;i<9;i++){const d=8+i*7;if((i+Math.floor(this.t*8))%2)g.fillRect(Math.round(this.bx+Math.sin(this.ang)*d),Math.round(BY0-Math.cos(this.ang)*d),1,1)}
   if(this.ph==='ang'){spr(g,'diag',this.bx-8,BY0+8,1,{fx:0});spr(g,'diag',this.bx+8,BY0+8,1,{fx:1})}}
  // medidor de força (faixas do pacote, de baixo para cima)
  const mx=146,my=22,mh=70;g.fillStyle=PAL.DK;g.fillRect(mx-2,my-2,12,mh+4);g.save();g.translate(mx,my+mh);g.rotate(-Math.PI/2);const f=mfr('power'),im=atl('v8mg');if(f&&im)g.drawImage(im,f[0],f[1],f[2],f[3],0,0,mh,8);g.restore();
  if(this.ph==='pow'||this.ph==='roll'||this.ph==='count'){const y=my+mh-this.pw*mh;g.fillStyle=PAL.WH;g.fillRect(mx-4,Math.round(y)-1,16,2)}nine(g,'frameO',mx-5,my-5,18,mh+10,4);spr(g,'wedge',mx-1,my+mh+16,1);txt(g,'Força',mx+4,my+mh+21,4.5,PAL.WH,'center');
  // placar
  g.fillStyle=PAL.DK;g.fillRect(4,6,58,98);nine(g,'frameO',4,6,58,98,4);txt(g,'PLACAR',33,15,5,PAL.LY,'center');
  for(let i=0;i<3;i++){const R=this.rolls[i],y=24+i*20;txt(g,String(i+1),12,y+4,5,PAL.LV,'center');g.fillStyle=PAL.BK;g.fillRect(18,y-2,38,13);
   const mk=R[0]===10?['X','']:[R[0]==null?'':R[0]===0?'-':String(R[0]),R[1]==null?'':R[0]+R[1]===10?'/':R[1]===0?'-':String(R[1])];txt(g,mk[0],25,y+4,5.5,PAL.WH,'center');txt(g,mk[1],35,y+4,5.5,PAL.WH,'center');
   const fs=this.fscore(i);if(fs!=null&&(R[0]===10||R.length===2))txt(g,String(fs),49,y+4,5.5,PAL.LY,'center')}
  txt(g,'TOTAL '+this.total(),33,88,6,PAL.LY,'center');txt(g,rival.n+' fez '+rival.sc,33,97,4.4,PAL.LV,'center');
  if(this.ph==='count'){const k=Math.min(1,this.t/.2);g.save();g.globalAlpha=Math.min(1,(1.6-this.t)/.3);const w=this.big?60:56,x=cx-w/2,y=52;g.fillStyle=PAL.BK;g.fillRect(x,y,w,20);nine(g,'frameO',x,y,w,20,4);txt(g,this.msg,cx,y+10,this.big?7*(0.8+.2*k):5.5,this.big?PAL.LY:PAL.WH,'center');g.restore()}
  if(this.intro>0)banner(g,200,122,Math.min((1.8-this.intro)/.25,this.intro/.25),'BOLICHE DE ABÓBORAS',PAL.OR,'posição · curva · força')}}}
/* ---------------- HÓQUEI NO GELO ---------------- */
function gHoquei(op,title){const X0=20,X1=220,Y0=22,Y1=130,CX=120,CY=76,GM=19,RM=7.5,RP=7.5;return{VW:240,VH:136,title:title||'HÓQUEI NO GELO',col:PAL.LV,
 init(){this.s=[0,0];this.tl=120;this.gold=0;this.me={x:52,y:CY,vx:0,vy:0,tx:52,ty:CY};this.ai={x:188,y:CY,vx:0,vy:0,tx:188,ty:CY,rt:0};this.serve(0);this.intro=1.8;this.msg='';this.mt=0},
 sub(){return'Arraste o taco azul · primeiro a 5 gols'+(this.gold?' · GOL DE OURO':'')},
 serve(side){this.pk={x:side?CX+26:CX-26,y:CY,vx:0,vy:0};this.pause=.9},
 input(t,x,y){if(t==='down'||t==='move'){this.me.tx=x;this.me.ty=y}},
 upd(dt){if(this.intro>0){this.intro-=dt;return}if(this.mt>0)this.mt-=dt;if(this.pause>0)this.pause-=dt;
  if(!this.gold&&this.pause<=0){this.tl-=dt;if(this.tl<=0){this.tl=0;if(this.s[0]!==this.s[1]){this.end();return}this.gold=1;this.msg='GOL DE OURO';this.mt=1.6}}
  const K=MG.keys,kx=(K.ArrowRight||K.KeyD?1:0)-(K.ArrowLeft||K.KeyA?1:0),ky=(K.ArrowDown||K.KeyS?1:0)-(K.ArrowUp||K.KeyW?1:0);if(kx||ky){this.me.tx=this.me.x+kx*40;this.me.ty=this.me.y+ky*40}
  const n=4,h=dt/n;for(let s=0;s<n;s++){this.mv(this.me,430,h,X0+RM,CX-RM);this.think(h);this.mv(this.ai,op.sp,h,CX+RM,X1-RM);if(this.pause<=0&&this.puck(h))return}},
 mv(m,max,h,x0,x1){const tx=Math.max(x0,Math.min(x1,m.tx)),ty=Math.max(Y0+RM,Math.min(Y1-RM,m.ty));let dx=tx-m.x,dy=ty-m.y;const d=Math.hypot(dx,dy),st=max*h;if(d>st){dx*=st/d;dy*=st/d}m.vx=dx/h;m.vy=dy/h;m.x+=dx;m.y+=dy},
 think(h){const a=this.ai,p=this.pk;a.rt-=h;if(a.rt>0)return;a.rt=op.react;
  if(p.x>CX-6||p.vx>60){if(p.x<a.x-3){const gx=X0,gy=CY+(rd()-.5)*22,dx=p.x-gx,dy=p.y-gy,d=Math.hypot(dx,dy)||1;a.tx=p.x+dx/d*(RM+RP-4)+p.vx*.05;a.ty=p.y+dy/d*(RM+RP-4)+p.vy*.05}else{a.tx=p.x+18;a.ty=p.y+(p.y<CY?14:-14)}}
  else{a.tx=X1-30;a.ty=CY+Math.max(-24,Math.min(24,(p.y-CY)*.6))}},
 puck(h){const p=this.pk;p.x+=p.vx*h;p.y+=p.vy*h;const fr=Math.pow(.7,h);p.vx*=fr;p.vy*=fr;const mouth=Math.abs(p.y-CY)<GM-RP*.4;
  if(p.y<Y0+RP){p.y=Y0+RP;p.vy=Math.abs(p.vy)*.9;this.tk()}if(p.y>Y1-RP){p.y=Y1-RP;p.vy=-Math.abs(p.vy)*.9;this.tk()}
  if(p.x<X0+RP&&!mouth){p.x=X0+RP;p.vx=Math.abs(p.vx)*.9;this.tk()}if(p.x>X1-RP&&!mouth){p.x=X1-RP;p.vx=-Math.abs(p.vx)*.9;this.tk()}
  if(p.x<X0-RP){this.goal(1);return true}if(p.x>X1+RP){this.goal(0);return true}
  for(const m of[this.me,this.ai]){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy),mn=RM+RP;if(d<mn&&d>0){const nx=dx/d,ny=dy/d;p.x=m.x+nx*mn;p.y=m.y+ny*mn;const vn=(p.vx-m.vx)*nx+(p.vy-m.vy)*ny;if(vn<0){p.vx-=1.9*vn*nx;p.vy-=1.9*vn*ny;bip(240+Math.min(400,-vn),'square',.03,.035)}}}
  const sp=Math.hypot(p.vx,p.vy);if(sp>400){p.vx*=400/sp;p.vy*=400/sp}return false},
 tk(){bip(170,'square',.02,.02)},
 goal(w){this.s[w]++;this.msg=w===0?'GOL!':'GOL DE '+nN(op.id).toUpperCase();this.mt=1.3;bip(w===0?988:196,'triangle',.3,.06);if(this.gold||this.s[w]>=5){this.end();return}this.serve(w===0?1:0)},
 end(){const won=this.s[0]>this.s[1];mgFinish({win:won,title:won?'VITÓRIA!':'DERROTA',score:this.s.slice(),vs:op.id})},
 draw(g){g.fillStyle=PAL.BK;g.fillRect(0,0,240,136);
  g.fillStyle=PAL.IN;g.fillRect(X0-5,Y0-5,X1-X0+10,Y1-Y0+10);g.fillStyle=PAL.DK;g.fillRect(X0-2,Y0-2,X1-X0+4,Y1-Y0+4);
  g.fillStyle='#eef3f8';g.fillRect(X0,Y0,X1-X0,Y1-Y0);g.fillStyle='rgba(138,143,196,.18)';for(let i=0;i<14;i++){const x=X0+((i*53)%(X1-X0-20))+10,y=Y0+((i*37)%(Y1-Y0-10))+5;g.fillRect(x,y,8+(i%3)*4,1)}
  g.save();g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.clip();g.fillStyle='rgba(138,143,196,.55)';g.beginPath();g.arc(X0,CY,26,-Math.PI/2,Math.PI/2);g.fill();g.fillStyle='rgba(161,61,59,.5)';g.beginPath();g.arc(X1,CY,26,Math.PI/2,Math.PI*1.5);g.fill();g.restore();
  g.fillStyle=PAL.LV;g.fillRect(CX-1,Y0,2,Y1-Y0);g.strokeStyle=PAL.LV;g.lineWidth=1.5;g.beginPath();g.arc(CX,CY,15,0,PI2);g.stroke();
  g.fillStyle=PAL.BK;g.fillRect(X0-5,CY-GM,5,GM*2);g.fillRect(X1,CY-GM,5,GM*2);g.fillStyle=PAL.LV;g.fillRect(X0-5,CY-GM-1,5,1);g.fillRect(X0-5,CY+GM,5,1);g.fillStyle=PAL.RD;g.fillRect(X1,CY-GM-1,5,1);g.fillRect(X1,CY+GM,5,1);
  const L8=(x,y,sx,sy,c)=>{g.fillStyle=c;g.fillRect(x,y,12*sx,2*sy);g.fillRect(x,y,2*sx,12*sy)};L8(X0-9,Y0-9,1,1,PAL.LV);L8(X0-9,Y1+9,1,-1,PAL.LV);L8(X1+9,Y0-9,-1,1,PAL.RD);L8(X1+9,Y1+9,-1,-1,PAL.RD);   // cantoneiras como no pacote
  g.fillStyle='rgba(4,3,3,.18)';for(const o of[this.me,this.ai,this.pk])g.fillRect(Math.round(o.x-6),Math.round(o.y+5),12,3);
  spr(g,'puck',Math.round(this.pk.x),Math.round(this.pk.y),2);spr(g,'malB',Math.round(this.me.x),Math.round(this.me.y),2);spr(g,'malR',Math.round(this.ai.x),Math.round(this.ai.y),2);
  const box=(x,s,fr,c)=>{g.fillStyle=PAL.DK;g.fillRect(x,1,26,17);nine(g,fr,x,1,26,17,4);txt(g,s,x+13,10,8,c,'center')};
  box(CX-62,String(this.s[0]),'frameB',PAL.WH);box(CX+36,String(this.s[1]),'frameR',PAL.WH);const tm=Math.ceil(this.tl);g.fillStyle=PAL.DK;g.fillRect(CX-22,3,44,13);nine(g,'frameB',CX-22,3,44,13,4);txt(g,this.gold?'OURO':Math.floor(tm/60)+':'+String(tm%60).padStart(2,'0'),CX,10,6,this.gold?PAL.LY:PAL.WH,'center');
  txt(g,'VOCÊ',CX-80,10,4.6,PAL.LV,'right');txt(g,nN(op.id).toUpperCase(),CX+66,10,4.6,nC(op.id),'left');
  if(this.mt>0&&this.msg){g.save();g.globalAlpha=Math.min(1,this.mt/.3);txt(g,this.msg,CX,CY-30,this.msg==='GOL!'?14:8,this.msg==='GOL!'?PAL.LY:PAL.WH,'center');g.restore()}
  if(this.intro>0)banner(g,240,136,Math.min((1.8-this.intro)/.25,this.intro/.25),'contra '+nN(op.id),nC(op.id),'arraste o taco azul na sua metade')}}}
/* ---------------- onde e quando: festas, eventos e a mesa do Café ---------------- */
const mgS=()=>{const h=hb();if(!h.mg8||typeof h.mg8!=='object')h.mg8={day:{},won:{},best:{}};return h.mg8};   // hb().mg já é usado pelo jogo
Object.assign(EVD,{
 torneio:{n:'Torneio no Café',d:'A Celeste montou um torneio de Jogo da Velha no Café: vença três partidas seguidas.',fx:()=>{}},
 boliche:{n:'Boliche na praça',d:'Os moradores montaram uma pista de boliche de abóboras na praça.',c:s=>s===2,fx:()=>{}},
 rinque:{n:'Rinque na praça',d:'Fizeram um rinque na praça: hóquei no gelo valendo prêmio.',c:s=>s===3,fx:()=>{}}});
const evOn=k=>NF.evToday&&NF.evToday()===k&&hHour()>=8&&hHour()<21;
/* o que a mesa da praça oferece agora */
function praca(){const f=NF.festToday&&NF.festToday();if(f&&f.reg==='cidade'){const k={flores:'velha',colheita:'boliche',gelo:'hoquei'}[f.id];if(k)return{k,fest:f,key:f.id+hYear()}}
 if(evOn('boliche'))return{k:'boliche',ev:'boliche',key:'ev_boliche'+hday()};if(evOn('rinque'))return{k:'hoquei',ev:'rinque',key:'ev_rinque'+hday()};return null}
const MGN={velha:'Torneio de Jogo da Velha',boliche:'Boliche de Abóboras',hoquei:'Hóquei no Gelo'};
function offer(m){const S8=mgS(),won=S8.won[m.key],fest=m.fest,yr=hYear();let d='',prize=0,game,ctx={};
 if(m.k==='velha'){const ops=fest?[{id:'augusto',err:.38,tag:'o prefeito joga sério'},{id:'celeste',err:.22,tag:'ela conta as casas em voz alta'},{id:'lune',err:.05,tag:'ela calcula cada jogada'}]:[{id:'celeste',err:.45,tag:'primeira rodada'},{id:'augusto',err:.28,tag:'segunda rodada'},{id:'nina',err:.12,tag:'final'}];
  prize=fest?600:300;d='Vença '+ops.map(o=>nN(o.id)).join(', ')+', um depois do outro. Em cada partida, quem vencer 2 rodadas passa.';game=gVelha(ops,MGN.velha.toUpperCase());ctx.ops=ops}
 else if(m.k==='boliche'){const rv={n:nN('teo'),sc:fest?Math.min(40,24+(yr-1)*3):18};prize=fest?500:200;d='Três quadros, até duas jogadas em cada. Toque três vezes: posição, curva e força. Strike vale +10 e spare +5. '+rv.n+' fez '+rv.sc+' pontos: supere.';game=gBoliche(rv);ctx.rv=rv}
 else{const op=fest?{id:'nina',sp:235,react:.07}:{id:'teo',sp:175,react:.11};prize=fest?500:200;d='Arraste o taco azul na sua metade da mesa. Primeiro a 5 gols, ou quem tiver mais gols em 2 minutos. Adversário: '+nN(op.id)+'.';game=gHoquei(op);ctx.op=op}
 ctx.reward=res=>{if(res.quit)return[];const L=[];if(m.k==='boliche')L.push('Pontos: '+res.score+' · meta '+ctx.rv.sc);if(m.k==='hoquei')L.push('Placar: '+res.score[0]+' × '+res.score[1]);
  if(m.k==='velha'&&!res.win)L.push('Você parou em '+nN(res.vs)+'.');
  if(res.win){if(!S8.won[m.key]){S8.won[m.key]=1;money.add(prize,'minigame');L.push('Prêmio: '+prize+' moedas');
    if(m.k==='velha')for(const o of ctx.ops)npcAdd(o.id,15,'minigame');else if(m.k==='boliche')npcAdd('teo',20,'minigame');else npcAdd(ctx.op.id,25,'minigame');
    if(fest&&m.k==='hoquei'&&ctx.op.id==='nina')L.push('"De novo. Ano que vem." (Nina)');if(fest&&m.k==='boliche')L.push('"Hmpf. Boa." (Brutus)')}else L.push('O prêmio deste já é seu.')}
  else if(m.k==='boliche'&&res.score>(S8.best.boliche|0))L.push('Seu recorde: '+res.score);
  if(m.k==='boliche')S8.best.boliche=Math.max(S8.best.boliche|0,res.score|0);return L};
 const where=fest?fest.n:EVD[m.ev]?EVD[m.ev].n:'';
 pOpen(MGN[m.k],`<div class=v6card><p class=v6s>${esc(where)}</p><p>${esc(d)}</p><p>${won?'Você já levou o prêmio. Pode jogar de novo por diversão.':'Prêmio: '+mny(prize)}</p></div><button data-a=go>JOGAR</button>`,{go:()=>{pClose();setTimeout(()=>mgOpen(game,ctx),60)}},{c:m.k==='boliche'?PAL.OR:m.k==='hoquei'?PAL.LV:PAL.LY})}
/* mesa do Café: Jogo da Velha com a Celeste (prêmio uma vez por dia) ou o torneio, no dia do evento */
function cafeTable(){if(evOn('torneio')){offer({k:'velha',ev:'torneio',key:'ev_torneio'+hday()});return}
 const S8=mgS(),done=S8.day.cafe===hday(),ops=[{id:'celeste',err:.42,tag:'entre um café e outro'}],ctx={reward:res=>{if(res.quit)return[];if(!res.win)return['"Mais uma? Eu passo um café."'];if(done||S8.day.cafe===hday())return['Valeu a diversão.'];S8.day.cafe=hday();money.add(60,'minigame');npcAdd('celeste',8,'minigame');return['Prêmio: 60 moedas','"Você é bom nisso, hein."']}};
 pOpen('Jogo da Velha',`<div class=v6card><p>A Celeste puxa uma cadeira: "Uma partida? Quem vencer 2 rodadas leva."</p><p>${done?'O prêmio de hoje já foi. Dá para jogar por diversão.':'Prêmio: '+mny(60)+' (uma vez por dia)'}</p></div><button data-a=go>JOGAR</button>`,{go:()=>{pClose();setTimeout(()=>mgOpen(gVelha(ops),ctx),60)}},{c:nC('celeste')})}
HUB.ints.push((L,C)=>{if(!C||!ARN.cur||!MGok())return;const id=ARN.cur.id;
 if(id==='cidade'){const m=praca();if(m)L.push({x:25.5*TL,y:18.4*TL,r:46,n:MGN[m.k],fn:()=>offer(m),lh:52})}
 else if(id==='cafe')L.push({x:10*TL,y:8.45*TL,r:40,n:evOn('torneio')?'Torneio de Jogo da Velha':'Jogo da Velha com a Celeste',fn:cafeTable,lh:44})});
/* a mesa de jogos aparece na praça nos dias certos (sem colisão, para não virar um quadrado invisível nos outros dias) */
function mesa(c,q){const m=praca();if(!m)return;const x=Math.round(q.x/2)*2,y=Math.round(q.y/2)*2;if(W8m())v8img(c,'v8w','tbl2',0,x,y,GP,{sm:false});const ty=y-38;
 if(m.k==='velha'){c.fillStyle=PAL.IN;c.fillRect(x-11,ty-9,22,18);c.fillStyle=PAL.WH;c.fillRect(x-10,ty-8,20,16);c.fillStyle=PAL.LV;c.fillRect(x-4,ty-8,2,16);c.fillRect(x+2,ty-8,2,16);c.fillRect(x-10,ty-3,20,2);c.fillRect(x-10,ty+2,20,2);
  c.fillStyle=PAL.RD;c.fillRect(x-8,ty-6,2,2);c.fillRect(x+6,ty+4,2,2);c.fillStyle=PAL.IN;c.fillRect(x,ty-1,2,2);c.fillRect(x-8,ty+4,2,2)}
 else if(m.k==='boliche'){spr(c,'pin',x-12,ty+4,2);spr(c,'pin',x-2,ty+2,2);pumpk(c,x+12,ty-1,2,0)}
 else{c.fillStyle='#eef3f8';c.fillRect(x-22,ty-7,44,14);c.fillStyle=PAL.LV;c.fillRect(x-1,ty-7,2,14);spr(c,'malB',x-13,ty,2);spr(c,'puck',x+1,ty,1.5);spr(c,'malR',x+14,ty,2)}}
{const R=HRG.cidade;if(R&&R.gen){const g0=R.gen;R.gen=function(){const M=g0.apply(this,arguments);mObj(M,{k:'deco',x:25.5*TL,y:18*TL-2,hide:()=>!praca(),dr:(c,q)=>safe(mesa,c,q)});return M}}}
NF.mg8={open:mgOpen,velha:gVelha,boliche:gBoliche,hoquei:gHoquei,offer,cafe:cafeTable,praca,state:()=>MG};
}
