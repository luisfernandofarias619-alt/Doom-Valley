/* ===== v8.7 · CONSTRUIR E MOVER COM GRADE (como a carpintaria do Stardew) =====
   Na Nina, CONSTRUIR (galinheiro, estábulo, silo, moinho) não vai mais para um lugar fixo: o jogo leva você até a fazenda,
   mostra a grade e a "planta" da construção (verde = pode, vermelho = ocupado: entulho, planta, cerca, máquina, outra
   construção, lago ou estufa). Setas/WASD/toque movem; Enter/E/clique confirmam; Esc cancela. Só cobra quando confirma.
   "Mover construções" (grátis) usa a mesma grade. A terra arada embaixo some; a posição fica no save (h.bpos). */
{
const F8=NF.farm8,FW=F8.FW,FH=F8.FH;
const FOOT={galinheiro:[4,3],estabulo:[5,3],silo:[2,2],moinho:[2,2]};
const PL={on:0,wait:0};
const fp=(k,tx,ty)=>{const[W,H]=FOOT[k];return{W,H,bx:F8.FX0+(tx+W/2)*TL,by:F8.FY0+(ty+H)*TL-6}};
const tOf=(k,bx,by)=>{const[W,H]=FOOT[k];return[Math.round((bx-F8.FX0)/TL-W/2),Math.round((by+6-F8.FY0)/TL-H)]};

/* posições salvas valem antes de montar as estruturas */
let lastD=null;
function plApply(){const h=hb();if(!h||!h.bpos)return;for(const k in h.bpos)if(FOOT[k]&&Array.isArray(h.bpos[k]))BSPOT[k]=h.bpos[k].slice()}
HUB.gst.unshift(()=>{safe(plApply)});

function plCheck(k,tx,ty){const[W,H]=FOOT[k],h=hb(),own=new Set(),out=[];
 if(PL.mode==='mv'&&BSPOT[k]){const[ox,oy]=tOf(k,BSPOT[k][0],BSPOT[k][1]);for(let y=oy-1;y<oy+H+1;y++)for(let x=ox-1;x<ox+W+1;x++)own.add(y*FW+x)}
 const gh=NF.farm87&&NF.farm87.ghOn&&NF.farm87.ghOn();
 for(let y=ty;y<ty+H;y++)for(let x=tx;x<tx+W;x++){const i=y*FW+x;let ok=x>=0&&y>=0&&x<FW&&y<FH;
  if(ok){const q=h.field.c[i];ok=(F8.farmable(i)||own.has(i))&&!(q&&(q.dz||q.o||q.fe||q.cr||q.pl))&&!(gh&&NF.farm87.ghHas(i))}
  out.push(ok?0:(ok===false&&x>=0&&y>=0&&x<FW&&y<FH&&h.field.c[i]&&h.field.c[i].dz?2:1))}
 /* outra construção da Nina encostada (o corpo dela não aparece como reservado) */
 for(const o in FOOT){if(o===k||!BSPOT[o]||!(bLv(o)||(h.build&&h.build.k===o)))continue;const[ox,oy]=tOf(o,BSPOT[o][0],BSPOT[o][1]),[W2,H2]=FOOT[o];
  for(let y=ty;y<ty+H;y++)for(let x=tx;x<tx+W;x++)if(x>=ox&&x<ox+W2&&y>=oy&&y<oy+H2)out[(y-ty)*W+(x-tx)]=1}
 return out}

let UI=null;
function plUI(on){if(!UI){UI=document.createElement('div');UI.id='pl87';
  UI.style.cssText='position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:70;display:none;flex-wrap:wrap;justify-content:center;gap:6px;align-items:center;max-width:94vw;background:rgba(12,14,22,.94);border:2px solid #ffd8a0;padding:8px 10px;font:700 12px DVPixel,monospace;color:#f2e8d8;border-radius:4px;box-shadow:0 4px 0 #000';
  const bt='style="font:700 12px DVPixel,monospace;padding:6px 10px;background:#2a2230;color:#ffe8c8;border:2px solid #6a5a48;border-radius:3px;min-width:34px"';
  UI.innerHTML=`<span id=pl87t style="flex-basis:100%;text-align:center"></span><button ${bt} data-p=l>◀</button><button ${bt} data-p=u>▲</button><button ${bt} data-p=d>▼</button><button ${bt} data-p=r>▶</button><button ${bt} data-p=ok>CONFIRMAR</button><button ${bt} data-p=no>CANCELAR</button>`;
  document.body.appendChild(UI);UI.addEventListener('pointerdown',e=>e.stopPropagation(),true);UI.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();const p=b.dataset.p;if(p==='ok')plConfirm();else if(p==='no')plCancel();else plMove(p)})}
 UI.style.display=on?'flex':'none';if(on)plTxt()}
function plTxt(){if(!UI||!PL.on)return;const bad=plCheck(PL.k,PL.tx,PL.ty),deb=bad.includes(2),ok=!bad.some(v=>v),t=UI.querySelector('#pl87t');
 t.innerHTML=`${esc(BLDS[PL.k].n)} · ${PL.mode==='mv'?'mover (grátis)':'escolha o lugar'} — <span style="color:${ok?'#9dffb0':'#ff9a9a'}">${ok?'pode construir aqui':deb?'tem entulho: limpe o terreno':'lugar ocupado'}</span><br><small style="color:#b8a890">setas/WASD ou toque movem · Enter/E/clique confirma · Esc cancela</small>`}
function plMove(p){const[W,H]=FOOT[PL.k];if(p==='l')PL.tx--;if(p==='r')PL.tx++;if(p==='u')PL.ty--;if(p==='d')PL.ty++;PL.tx=cl(PL.tx,0,FW-W);PL.ty=cl(PL.ty,0,FH-H);plTxt();try{sfx('tick')}catch(e){}}

function plStart(k,mode,cb){const h=hb();if(!h||PL.on||PL.wait)return;if(GL.inv){hudMsg('Invasão na fazenda: termine antes de mexer nas construções','#ff7a7a');return}
 PL.k=k;PL.mode=mode;PL.cb=cb||null;
 if(!ARN.cur||ARN.cur.id!=='jardim'){PL.back={reg:V6.D.hub&&V6.D.hub.reg,x:player.x,y:player.y};PL.wait=1;try{pClose()}catch(e){}hubGo('jardim');return}
 PL.back=null;plGo()}
function plGo(){PL.wait=0;PL.on=1;const k=PL.k,b=BSPOT[k]||[player.x+gOff()[0],player.y+gOff()[1]],t=tOf(k,b[0],b[1]),[W,H]=FOOT[k];PL.tx=cl(t[0],0,FW-W);PL.ty=cl(t[1],0,FH-H);PL.px=player.x;PL.py=player.y;try{pClose()}catch(e){}plUI(true);
 hudMsg('Escolha o lugar na grade','#ffd8a0')}
function plEnd(after){PL.on=0;plUI(false);try{CAM.look=null}catch(e){}const back=PL.back;PL.back=null;
 if(back&&back.reg&&back.reg!=='jardim'){PL.ret={after,t:0};hubGo(back.reg,Math.floor(back.x/TL),Math.floor(back.y/TL))}else if(after)safe(after)}
function plConfirm(){if(!PL.on)return;const bad=plCheck(PL.k,PL.tx,PL.ty);if(bad.some(v=>v)){hudMsg(bad.includes(2)?'Tem entulho embaixo: limpe com a ferramenta':'Lugar ocupado (vermelho): escolha outro','#ff7a7a');try{V8S.bad()}catch(e){}return}
 const k=PL.k,f=fp(k,PL.tx,PL.ty),h=hb();h.bpos=h.bpos||{};h.bpos[k]=[f.bx,f.by];BSPOT[k]=[f.bx,f.by];
 for(let y=PL.ty;y<PL.ty+f.H;y++)for(let x=PL.tx;x<PL.tx+f.W;x++){const q=h.field.c[y*FW+x];if(q){delete q.t;delete q.w;delete q.f;delete q.pa;delete q.d}}
 for(const id in ANR)delete ANR[id];   // os bichos refazem o caminho até a casa nova
 try{V8S.ok()}catch(e){}NF.shake(2);const mv=PL.mode==='mv',cb=PL.cb;safe(gStructs);saveSoon('construção');
 if(mv)hudMsg(BLDS[k].n+' no lugar novo','#9dffb0');plEnd(cb)}
function plCancel(){if(!PL.on)return;hudMsg('Construção cancelada (nada foi cobrado)','#ffd8a0');plEnd(null)}

/* teclado e toque só para a grade enquanto ela está aberta */
window.addEventListener('keydown',e=>{if(!PL.on)return;const k=(e.key||'').toLowerCase();let used=1;
 if(k==='arrowleft'||k==='a')plMove('l');else if(k==='arrowright'||k==='d')plMove('r');else if(k==='arrowup'||k==='w')plMove('u');else if(k==='arrowdown'||k==='s')plMove('d');
 else if(k==='enter'||k==='e'||k===' ')plConfirm();else if(k==='escape'||k==='q')plCancel();else used=0;
 e.preventDefault();e.stopImmediatePropagation()},true);
function plPtr(e){const cv=ctx.canvas,r=cv.getBoundingClientRect(),z=CAM.z||1,sx=(e.clientX-r.left)*VW/r.width,sy=(e.clientY-r.top)*VH/r.height,o=gOff();return[CAM.x+sx/z+o[0],CAM.y+sy/z+o[1]]}
const onPtr=e=>{if(!PL.on)return;if(UI&&UI.contains(e.target))return;const[ax,ay]=plPtr(e),[W,H]=FOOT[PL.k],tx=cl(Math.floor((ax-F8.FX0)/TL-W/2+.5),0,FW-W),ty=cl(Math.floor((ay-F8.FY0)/TL-H/2+.5),0,FH-H);
 if(e.type==='pointerdown'){const same=tx===PL.tx&&ty===PL.ty;PL.tx=tx;PL.ty=ty;plTxt();if(e.pointerType==='mouse'||same)plConfirm()}else if(e.pointerType==='mouse'&&(tx!==PL.tx||ty!==PL.ty)){PL.tx=tx;PL.ty=ty;plTxt()}
 e.preventDefault();e.stopImmediatePropagation()};
for(const ev of['pointerdown','pointermove'])window.addEventListener(ev,onPtr,true);
for(const ev of['pointerup','touchstart','touchmove','touchend','mousedown','mouseup','click'])window.addEventListener(ev,e=>{if(PL.on&&!(UI&&UI.contains(e.target))){e.stopImmediatePropagation();if(ev!=='touchstart'&&ev!=='touchmove')e.preventDefault()}},true);

/* quadro: chegou na fazenda? segura o Nick parado e a câmera na planta; voltou para a cidade? reabre a Nina */
{const _po=NF.post;NF.post=function(dt){_po.apply(this,arguments);
 if(V6.D!==lastD){lastD=V6.D;safe(plApply)}
 if(PL.wait){if(ARN.cur&&ARN.cur.id==='jardim'&&V6.scn==='garden'){PL.wt=(PL.wt||0)+dt;if(PL.wt>.5){PL.wt=0;PL.rt=0;plGo()}}else{PL.rt=(PL.rt||0)+dt;if(PL.rt>2.5){PL.rt=0;PL.tries=(PL.tries||0)+1;if(PL.tries>3){PL.wait=0;PL.tries=0}else hubGo('jardim')}}}   // troca de região em andamento: tenta de novo
 if(PL.on){if(!ARN.cur||ARN.cur.id!=='jardim'){PL.on=0;plUI(false);return}player.x=PL.px;player.y=PL.py;const f=fp(PL.k,PL.tx,PL.ty),o=gOff();try{CAM.look={x:f.bx-o[0],y:f.by-o[1]-40,t:.25,a:.25,h:3,d:.3}}catch(e){}}
 if(PL.ret){PL.ret.t+=dt;if(ARN.cur&&ARN.cur.id!=='jardim'&&PL.ret.t>.6){const a=PL.ret.after;PL.ret=null;if(a)safe(a)}else if(PL.ret.t>6)PL.ret=null}}}
function plDraw(){if(!PL.on||!ARN.cur||ARN.cur.id!=='jardim')return;const c=ctx,o=gOff(),k=PL.k,[W,H]=FOOT[k],bad=plCheck(k,PL.tx,PL.ty),x0=F8.FX0-o[0],y0=F8.FY0-o[1];c.save();
 c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1;const gx0=Math.max(0,PL.tx-9),gx1=Math.min(FW,PL.tx+W+9),gy0=Math.max(0,PL.ty-6),gy1=Math.min(FH,PL.ty+H+6);
 for(let y=gy0;y<=gy1;y++){c.beginPath();c.moveTo(x0+gx0*TL,y0+y*TL+.5);c.lineTo(x0+gx1*TL,y0+y*TL+.5);c.stroke()}for(let x=gx0;x<=gx1;x++){c.beginPath();c.moveTo(x0+x*TL+.5,y0+gy0*TL);c.lineTo(x0+x*TL+.5,y0+gy1*TL);c.stroke()}
 let j=0;for(let y=PL.ty;y<PL.ty+H;y++)for(let x=PL.tx;x<PL.tx+W;x++){const b=bad[j++];c.fillStyle=b?'rgba(255,70,70,.42)':'rgba(90,255,120,.34)';c.fillRect(x0+x*TL+1,y0+y*TL+1,TL-2,TL-2);c.strokeStyle=b?'#ff8a8a':'#a8ffbc';c.lineWidth=1;c.strokeRect(x0+x*TL+1.5,y0+y*TL+1.5,TL-3,TL-3)}
 const f=fp(k,PL.tx,PL.ty);try{const im=bldSpr(k,Math.max(1,bLv(k)));c.globalAlpha=.72;c.drawImage(im,Math.round(f.bx-o[0]-im.width),Math.round(f.by-o[1]-im.height*2+4),im.width*2,im.height*2)}catch(e){}
 c.restore()}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(_ra)_ra.apply(this,arguments);safe(plDraw)}}

/* Nina: construir escolhe o lugar; card novo para mover */
{const _ob=SHA.ob;SHA.ob=function(k){const h=hb(),B=BLDS[k],l=bLv(k),c=B&&B.lv[l];
 if(FOOT[k]&&!l&&c&&!h.build){if(!(h.money>=bPrice('carpintaria',c.m)&&inv.cost(c.c))){hudMsg('Falta dinheiro ou material','#ff7a7a');return}plStart(k,'new',()=>_ob.call(SHA,k));return}
 return _ob.apply(this,arguments)}}
SHA.mv8=k=>{if(!FOOT[k]||!bLv(k))return;plStart(k,'mv',()=>{try{shopOpen('carpintaria')}catch(e){}})};
{const _o=SHX.obras;SHX.obras=function(id){const h=hb(),L=Object.keys(FOOT).filter(k=>bLv(k));
 return `<p class=v6s>Galinheiro, estábulo, silo e moinho: você escolhe o lugar na grade da fazenda antes de pagar.</p>`+_o.apply(this,arguments)+
  `<div class=v6card><h4>Mover construções</h4><small class=v6s>Grátis. A Nina leva você até a fazenda e você escolhe o lugar novo na grade.</small>${L.length?L.map(k=>`<div class=v6r><div><b>${esc(BLDS[k].n)}</b></div><button data-a=mv8 data-v=${k}>MOVER</button></div>`).join(''):'<p class=v6s>Nada para mover ainda.</p>'}</div>`}}
NF.place87={start:plStart,st:()=>PL,check:plCheck,confirm:plConfirm,cancel:plCancel,move:plMove,FOOT};
}
