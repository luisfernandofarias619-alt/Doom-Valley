/* ===== v8.7 · MODO DEV AMPLIADO (liga/desliga com 5 toques seguidos no Nick) =====
   Com o modo ligado aparece o botão DEV na tela:
   - Itens: busca por nome ou código, quantidade 1/10/99, pega qualquer item do jogo; moedas.
   - Ver: hitboxes de TUDO (Nick, inimigos, tiros, obstáculos e pilares das arenas, estruturas, decorações e entulho da
     fazenda, colisão fina das decorações das regiões, paredes por ladrilho, saídas, pontos de pesca, moradores e bichos)
     e o inspetor: toque/clique num objeto e aparece o que ele é (tipo, posição, ladrilho, hitbox, sólido, vida, estado,
     interação, célula da grade da fazenda).
   - Ir: qualquer região, a fazenda e qualquer mundo (expedição forçada).
   - Jogo: curar, imortal, matar inimigos da tela, liberar todos os mundos. */
{
const DV={hb:0,ins:0,god:0,sel:null,q:'',n:1,tab:'it'};
let BTN=null;
function dvBtn(){if(!BTN){BTN=document.createElement('button');BTN.id='dv87';BTN.textContent='DEV';
  BTN.style.cssText='position:fixed;right:10px;top:62px;z-index:9990;font:700 11px DVPixel,monospace;padding:5px 9px;background:#2a1430;color:#ffd23d;border:2px solid #ffd23d;border-radius:3px;display:none;opacity:.9;box-shadow:0 3px 0 #000';
  BTN.addEventListener('pointerdown',e=>e.stopPropagation(),true);BTN.onclick=e=>{e.stopPropagation();dvOpen()};document.body.appendChild(BTN)}
 const on=!!S.dev&&gameActive&&!(P6&&P6.classList.contains('o'));BTN.style.display=on?'block':'none'}
const row=(a,b)=>`<div class=v6r><div><b>${a}</b></div><div style="margin-left:auto;text-align:right">${b}</div></div>`;
function dvHtml(){const t=DV.tab,tb=(k,n)=>`<button data-a=tab data-v=${k} style="${t===k?'outline:2px solid #ffd23d':''}">${n}</button>`;
 let h=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${tb('it','ITENS')}${tb('ver','VER')}${tb('ir','IR')}${tb('jg','JOGO')}</div>`;
 if(t==='it'){const q=DV.q.trim().toLowerCase(),L=Object.keys(ITM).filter(k=>!q||k.toLowerCase().includes(q)||String(ITM[k].n||'').toLowerCase().includes(q));
  h+=`<input data-a=q value="${esc(DV.q)}" placeholder="buscar item (nome ou código)" style="width:100%;font:12px DVPixel,monospace;padding:6px;margin-bottom:6px;background:#111;color:#fff;border:1px solid #555">
  <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px">Quantidade: ${[1,10,99].map(n=>`<button data-a=n data-v=${n} style="${DV.n===n?'outline:2px solid #ffd23d':''}">${n}</button>`).join('')}
  <button data-a=mon data-v=1000>+1.000 moedas</button><button data-a=mon data-v=100000>+100.000</button></div>
  <p class=v6s>${L.length} itens${L.length>150?' (mostrando 150; refine a busca)':''}</p>`+
  L.slice(0,150).map(k=>{const it=ITM[k];let ic='';try{ic=icon(k,18)}catch(e){}return `<div class=v6r>${ic}<div><b>${esc(it.n||k)}</b><small>${esc(k)} · ${esc(it.t||'')} · tem ${inv.cnt(k)}</small></div><button data-a=give data-v="${esc(k)}">PEGAR ${DV.n}</button></div>`}).join('')}
 if(t==='ver'){const ck=(a,v,n,d)=>`<div class=v6r><div><b>${n}</b><small>${d}</small></div><label class=sw><input type=checkbox data-a=${a} ${v?'checked':''}><i></i></label></div>`;
  h+=ck('hb',DV.hb,'Hitboxes de tudo','vermelho: sólido · amarelo: atravessável · azul: área de interação · rosa: saída · verde: tiro do Nick · laranja: tiro inimigo · roxo: colisão fina das decorações (8 px)')+
   ck('ins',DV.ins,'Inspetor de objetos','toque/clique num objeto do mundo para ver as informações (o toque não atira nem anda enquanto estiver ligado)')}
 if(t==='ir'){const regs=Object.keys(HRG).filter(id=>HRG[id]&&HRG[id].n);h+=`<p class=v6s>Regiões</p><div style="display:flex;flex-wrap:wrap;gap:6px"><button data-a=go data-v=jardim>Fazenda</button>${regs.map(id=>`<button data-a=go data-v=${id}>${esc(HRG[id].n)}</button>`).join('')}</div>
  <p class=v6s style="margin-top:8px">Mundos (expedição forçada)</p><div style="display:flex;flex-wrap:wrap;gap:6px">${DIMS.map(d=>`<button data-a=dim data-v=${d.id}>${esc(d.n)}</button>`).join('')}</div>`}
 if(t==='jg'){h+=`<div style="display:flex;flex-wrap:wrap;gap:6px"><button data-a=heal>CURAR</button><button data-a=kill>MATAR INIMIGOS DA TELA</button><button data-a=dims>LIBERAR TODOS OS MUNDOS</button></div>
  <div class=v6r><div><b>Imortal</b><small>não perde vida</small></div><label class=sw><input type=checkbox data-a=god ${DV.god?'checked':''}><i></i></label></div>`+
  row('Cena',esc(V6.scn+' · '+(ARN.cur?ARN.cur.id:'-')))+row('Nick',Math.round(player.x)+', '+Math.round(player.y)+' · ladrilho '+Math.floor(player.x/TL)+','+Math.floor(player.y/TL))+row('Inimigos · tiros',enemies.length+' · '+(projectiles.length+enemyProjectiles.length))}
 return h}
const dvActs={tab:v=>{DV.tab=v;dvOpen(true)},q:v=>{DV.q=v||'';clearTimeout(DV.qt);DV.qt=setTimeout(()=>{dvOpen(true);const i=P6c.querySelector('input[data-a=q]');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250)},
 n:v=>{DV.n=+v||1;dvOpen(true)},give:k=>{if(!ITM[k])return;try{inv.add(k,DV.n);hudMsg('+'+DV.n+' '+(ITM[k].n||k),'#ffd23d')}catch(e){hudMsg('Não deu: '+e.message,'#ff7a7a')}dvOpen(true)},
 mon:v=>{const h=hb();if(h){h.money+=+v;hudMsg('+'+v+' moedas','#ffd23d')}dvOpen(true)},hb:v=>{DV.hb=v?1:0},ins:v=>{DV.ins=v?1:0;DV.sel=null},god:v=>{DV.god=v?1:0},
 go:id=>{pClose();if(id==='jardim'){hubGo('jardim');return}try{const C=regMap(id),M=C.M,e=M.exits&&M.exits[0];let tx=M.w>>1,ty=M.h>>1;if(e){tx=e[0]+(e[2]>>1);ty=e[1]+(e[3]>>1);tx=cl(tx,2,M.w-3);ty=cl(ty,2,M.h-3);if(e[1]<=0)ty=2;if(e[1]>=M.h-1)ty=M.h-3;if(e[0]<=0)tx=2;if(e[0]>=M.w-1)tx=M.w-3}hubGo(id,tx,ty)}catch(err){hubGo(id,10,10)}},
 dim:id=>{pClose();try{NF.dimStart(id,{force:1})}catch(e){hudMsg('Não deu: '+e.message,'#ff7a7a')}},
 heal:()=>{player.hp=player.maxHp;hudMsg('Vida cheia','#7dff9a')},kill:()=>{for(const e of enemies)if(!e.bd)e.hp=0;hudMsg('Inimigos comuns removidos','#ffd23d')},
 dims:()=>{const D=V6.D;if(!D)return;for(const d of DIMS)D.prog.dims[d.id]=1;hudMsg('Todos os mundos liberados','#ffd23d');saveSoon('dev')}};
function dvOpen(keep){pOpen('Modo Dev',dvHtml(),dvActs,{c:'#ffd23d',keep:!!keep})}
{const _po=NF.post;let t=0;NF.post=function(dt){_po.apply(this,arguments);if(DV.god&&S.dev){player.hp=Math.max(player.hp,player.maxHp)}if((t+=dt)>.3){t=0;safe(dvBtn)}}}
setInterval(()=>safe(dvBtn),700);   // também no título e na pausa

/* ---------------- hitboxes de tudo ---------------- */
const shp=(c,o,col)=>{if(o.r){c.strokeStyle=col;c.beginPath();c.arc(o.x,o.y,o.r,0,PI2);c.stroke()}else if(o.hw||o.hh){c.strokeStyle=col;c.strokeRect(o.x-(o.hw||0),o.y-(o.hh||0),(o.hw||0)*2,(o.hh||0)*2)}};
function dvDraw(){if(!S.dev||(!DV.hb&&!DV.sel))return;const c=ctx,v=vwR(),A=ARN.cur;c.save();c.lineWidth=1.5;c.globalAlpha=.95;c.font="9px monospace";
 if(DV.hb){
  /* colisão fina das decorações das regiões e ladrilhos sólidos */
  const C=typeof curC==='function'?curC():null,M=C&&C.M;
  if(M&&M.f8&&M.f8w){const CS=8,x0=Math.max(0,Math.floor(v.x0/CS)),x1=Math.min(M.f8w-1,Math.ceil(v.x1/CS)),y0=Math.max(0,Math.floor(v.y0/CS)),y1=Math.ceil(v.y1/CS);c.fillStyle='rgba(190,90,255,.35)';
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const k=y*M.f8w+x;if(M.f8[k])c.fillRect(x*CS,y*CS,CS,CS)}}
  if(M&&M.so&&M.t){const t0=Math.max(0,Math.floor(v.x0/TL)),t1=Math.min(M.w-1,Math.ceil(v.x1/TL)),u0=Math.max(0,Math.floor(v.y0/TL)),u1=Math.min(M.h-1,Math.ceil(v.y1/TL));c.strokeStyle='rgba(255,90,60,.5)';
   for(let y=u0;y<=u1;y++)for(let x=t0;x<=t1;x++){const k=y*M.w+x;if(M.so[k]||HSOLID.has(M.t[k]))c.strokeRect(x*TL+.5,y*TL+.5,TL-1,TL-1)}}
  if(M&&M.exits){c.strokeStyle='#ff5ad8';c.lineWidth=2;for(const e of M.exits)c.strokeRect(e[0]*TL,e[1]*TL,e[2]*TL,e[3]*TL);c.lineWidth=1.5}
  if(M&&M.spots&&M.spots.fish){c.fillStyle='#5ab8ff';for(const f of M.spots.fish)c.fillRect(f[0]*TL+TL/2-3,f[1]*TL+TL/2-3,6,6)}
  /* obstáculos da arena atual (pilares, paredes de gelo, braseiros...) */
  if(ARN.near)for(const o of ARN.near){if(!o||o.dead)continue;shp(c,o,o.solid?'#ff4040':'#ffd23d')}
  /* estruturas e decorações da fazenda (corpo + área de interação) */
  if(A&&A.id==='jardim'&&GL.st)for(const s of GL.st){if(s.x<v.x0-200||s.x>v.x1+200||s.y<v.y0-200||s.y>v.y1+200)continue;shp(c,s,s.solid?'#ff4040':'#ffd23d');
   if(s.fn&&s.ir){c.save();c.setLineDash([4,4]);c.strokeStyle='#5ad8ff';c.beginPath();c.arc(s.x+(s.ix||0),s.y+(s.iy||0),s.ir,0,PI2);c.stroke();c.restore()}}
  /* entulho e objetos na grade da fazenda */
  if(A&&A.id==='jardim'&&NF.farm8){const F=NF.farm8,h=hb(),o=gOff(),gx=F.FX0-o[0],gy=F.FY0-o[1],c0=Math.max(0,Math.floor((v.x0-gx)/TL)),c1=Math.min(F.FW-1,Math.ceil((v.x1-gx)/TL)),r0=Math.max(0,Math.floor((v.y0-gy)/TL)),r1=Math.min(F.FH-1,Math.ceil((v.y1-gy)/TL));
   for(let r=r0;r<=r1;r++)for(let q=c0;q<=c1;q++){const i=r*F.FW+q,cc=h&&h.field.c[i];const X=gx+q*TL,Y=gy+r*TL;if(!F.farmable(i)){c.fillStyle='rgba(255,60,60,.12)';c.fillRect(X,Y,TL,TL)}if(cc&&(cc.dz||cc.o||cc.fe)){c.strokeStyle=cc.dz?'#ff9a40':'#ff4040';c.strokeRect(X+3,Y+3,TL-6,TL-6)}}}
  /* moradores, bichos, inimigos, tiros, Nick */
  try{const F=NF.fauna&&NF.fauna();if(F&&F.L)for(const a of F.L){c.strokeStyle='#9dffb0';c.beginPath();c.arc(a.x,a.y,8,0,PI2);c.stroke()}}catch(e){}
  for(const e of enemies){c.strokeStyle=e.bd?'#ff2020':'#ff6060';c.beginPath();c.arc(e.x,e.y,e.radius||10,0,PI2);c.stroke()}
  c.strokeStyle='#7dff9a';for(const p of projectiles){c.beginPath();c.arc(p.x,p.y,p.radius||4,0,PI2);c.stroke()}
  c.strokeStyle='#ffa040';for(const p of enemyProjectiles){c.beginPath();c.arc(p.x,p.y,p.radius||4,0,PI2);c.stroke()}
  c.strokeStyle='#00f2ff';c.lineWidth=2;c.beginPath();c.arc(player.x,player.y,player.radius,0,PI2);c.stroke()}
 /* objeto selecionado pelo inspetor */
 const s=DV.sel;if(s&&s.o){const o=s.o;c.lineWidth=2;c.strokeStyle='#ffffff';c.setLineDash([5,3]);c.lineDashOffset=-gameTime*20;if(o.r||o.hw||o.radius)shp(c,{x:o.x,y:o.y,r:o.r||o.radius,hw:o.hw,hh:o.hh},'#ffffff');else{c.strokeRect(o.x-12,o.y-12,24,24)}c.restore();return}
 c.restore()}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(_ra)_ra.apply(this,arguments);safe(dvDraw)}}

/* ---------------- inspetor ---------------- */
function dvPick(wx,wy){const A=ARN.cur,cand=[],add=(kind,o,d)=>cand.push({kind,o,d});
 for(const e of enemies){const d=Math.hypot(e.x-wx,e.y-wy);if(d<(e.radius||10)+24)add('inimigo',e,d)}
 if(ARN.near)for(const o of ARN.near){if(!o||o.dead)continue;const d=o.r?Math.max(0,Math.hypot(o.x-wx,o.y-wy)-o.r):Math.max(0,Math.abs(o.x-wx)-(o.hw||0))+Math.max(0,Math.abs(o.y-wy)-(o.hh||0));if(d<26)add('obstáculo',o,d+2)}
 if(A&&A.id==='jardim'&&GL.st)for(const s of GL.st){const d=s.r?Math.max(0,Math.hypot(s.x-wx,s.y-wy)-s.r):(s.hw||s.hh)?Math.max(0,Math.abs(s.x-wx)-(s.hw||0))+Math.max(0,Math.abs(s.y-wy)-(s.hh||0)):Math.hypot(s.x-wx,s.y-wy);if(d<34)add('estrutura',s,d+1)}
 const C=typeof curC==='function'?curC():null,M=C&&C.M;if(M&&M.obj)for(const o of M.obj){const d=Math.hypot(o.x-wx,(o.y-12)-wy);if(d<36)add('decoração',o,d+3)}
 try{const F=NF.fauna&&NF.fauna();if(F&&F.L)for(const a of F.L){const d=Math.hypot(a.x-wx,a.y-wy);if(d<26)add('bicho',a,d)}}catch(e){}
 cand.sort((a,b)=>a.d-b.d);if(cand.length)return cand[0];
 if(A&&A.id==='jardim'&&NF.farm8){const F=NF.farm8,o=gOff(),i=F.cellAbs?F.cellAbs(wx+o[0],wy+o[1]):-1;if(i>=0&&i<F.FW*F.FH){const q=F.FX0+(i%F.FW)*TL-o[0]+TL/2,r=F.FY0+(i/F.FW|0)*TL-o[1]+TL/2;return{kind:'célula da fazenda',o:{x:q,y:r,hw:TL/2,hh:TL/2,cell:i}}}}
 if(M){const tx=Math.floor(wx/TL),ty=Math.floor(wy/TL);return{kind:'ladrilho',o:{x:tx*TL+TL/2,y:ty*TL+TL/2,hw:TL/2,hh:TL/2,tile:[tx,ty],M}}}
 return null}
function dvInfo(s){const o=s.o,L=[['tipo',s.kind]],P=(k,v)=>{if(v!==undefined&&v!==null&&v!=='')L.push([k,typeof v==='number'?Math.round(v*100)/100:String(v)])};
 P('id',o.id||(o.bd&&o.bd.id)||o.k3||o.type||o.nm||o.k);P('nome',(()=>{try{return o.n||o.name||(o.bd&&o.bd.n)||''}catch(e){return''}})());
 P('posição',Math.round(o.x)+', '+Math.round(o.y));P('ladrilho',Math.floor(o.x/TL)+', '+Math.floor(o.y/TL));
 if(o.r||o.radius)P('raio',o.r||o.radius);if(o.hw||o.hh)P('hitbox',((o.hw||0)*2)+' × '+((o.hh||0)*2));if(o.solid!==undefined)P('sólido',o.solid?'sim':'não');
 if(o.hp!==undefined&&o.hp<1e8)P('vida',Math.round(o.hp)+(o.maxHp?' / '+Math.round(o.maxHp):''));if(o.speed)P('velocidade',o.speed);
 const st=o.st||(o.s3&&o.s3.st)||(o.g3&&o.g3.st)||(o.b2&&o.b2.st)||o.an;P('estado',st);if(o.elite)P('elite','sim');if(o.brk)P('quebrável','sim'+(o.hits!==undefined?' ('+o.hits+' golpes)':''));
 if(o.fn)P('interação',(o.ir||'?')+' px em '+Math.round(o.x+(o.ix||0))+', '+Math.round(o.y+(o.iy||0)));if(o.f8set)P('colisão fina',o.f8set.size+' células de 8 px');
 if(o.cell!==undefined){const F=NF.farm8,h=hb(),q=h&&h.field.c[o.cell]||{};P('célula',o.cell+' ('+(o.cell%F.FW)+', '+(o.cell/F.FW|0)+')');P('cultivável',F.farmable(o.cell)?'sim':'não (reservada)');P('conteúdo',JSON.stringify(q).slice(0,120))}
 if(o.tile){const k=o.tile[1]*o.M.w+o.tile[0],sd=!!(o.M.so&&o.M.so[k])||HSOLID.has(o.M.t[k]);P('ladrilho sólido',sd?'sim':'não');try{P('tipo do chão',mGet(o.M,o.tile[0],o.tile[1]))}catch(e){}}
 return L}
{const cv=document.getElementById('gameCanvas')||ctx.canvas;if(cv)cv.addEventListener('pointerdown',e=>{if(!S.dev||!DV.ins||!gameActive)return;const r=cv.getBoundingClientRect(),z=CAM.z||1,sx=(e.clientX-r.left)*VW/r.width,sy=(e.clientY-r.top)*VH/r.height,wx=CAM.x+(V6.mirX?VW-sx:sx)/z,wy=CAM.y+sy/z;
 DV.sel=dvPick(wx,wy);e.stopImmediatePropagation();e.preventDefault()},true)}
/* painel do inspetor (tela) */
{const _ru=rUI;rUI=function(){_ru.apply(this,arguments);if(!S.dev||!DV.ins||!gameActive)return;const c=ctx,s=DV.sel;c.save();c.font="700 11px 'DVPixel',monospace";c.textAlign='left';
 const L=s?dvInfo(s):[['inspetor','toque/clique num objeto']],w=Math.min(VW-20,300),h=16+L.length*14,x=10,y=Math.max(110,VH*.2);c.fillStyle='rgba(8,8,16,.88)';c.fillRect(x,y,w,h);c.strokeStyle='#ffd23d';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);
 L.forEach((q,i)=>{c.fillStyle='#ffd23d';c.fillText(q[0],x+8,y+16+i*14);c.fillStyle='#f2f2f2';const t=String(q[1]);c.fillText(t.length>34?t.slice(0,33)+'…':t,x+96,y+16+i*14)});c.restore()}}
NF.dev87={dbg:()=>{const C=typeof curC==='function'?curC():null,M=C&&C.M;return{C:!!C,M:!!M,f8:M&&M.f8?M.f8.length:0,f8w:M&&M.f8w,ms:typeof mSolid,solidN:M&&M.f8?M.f8.reduce((a,b)=>a+(b?1:0),0):0,keys:M?Object.keys(M).slice(0,30):[]}},st:()=>DV,open:dvOpen,pick:dvPick,info:dvInfo,on:v=>{S.dev=!!v;try{persist()}catch(e){}}};
}
