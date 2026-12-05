/* ===== v8.7 · ERROS DOS PRINTS DO CRIADOR =====
   - Carpintaria com "Conversar com Nina / Presentear" repetido e CONSTRUIR "sem funcionar": ao começar uma obra a Nina sai
     para construir e a loja fecha; o jogo tentava redesenhar a loja, não conseguia (loja fechada) e mesmo assim enfiava
     mais uma linha de botões no painel velho. Agora o painel fecha e aparece o motivo; e nunca entra linha repetida.
   - Árvore da Memória: "Frutos 5/6" contava só os 6 chefes antigos. Agora conta todos os mundos com chefe (e mostra
     quais faltam); a memória completa pede todos.
   - Aranha robô: o bote fazia a animação e só machucava encostando no centro. Agora o bote acerta pelo alcance do
     desenho (patas), avisa por mais tempo e ela ficou mais fraca (vida 32 -> 24, bote 16 -> 10, encostar 14 -> 7).
   - Bichos (coelho, raposa, cervo...) desenhados por cima das árvores: entram no mesmo passe ordenado pelo pé.
   - Nick por cima de estátuas, pilares e colunas nas arenas: o objeto alto à frente é redesenhado por cima dele.
   - TV da casa grande demais para o móvel: agora fica num rack de duas portas, do tamanho dela.
   - Postes: a lanterna vira para o lado da rua (antes todos olhavam para a esquerda).
   - Mundo aberto: o Ossian (mercador errante), o altar, a fonte e os esconderijos não nascem mais em cima do portão do
     chefe, da saída ou do ponto de chegada (o portão ficava tapado pelo personagem).
   - Fazenda: entulho que ficou embaixo de construção (invisível, mas batia) some quando as estruturas são montadas. */
{
/* ---------- loja ---------- */
{const _so=shopOpen;shopOpen=function(id,tab){const S=SHOPS[id],why=S?shopWhy(id):'';
 if(why&&P6.classList.contains('o')){pClose();hudMsg(why,'#ffb36b');return}
 const r=_so.apply(this,arguments);try{const rows=P6c.querySelectorAll('[data-a=tk]');for(let i=1;i<rows.length;i++)rows[i].parentElement.remove()}catch(e){}return r};NF.shopOpen=shopOpen}

/* ---------- Árvore da Memória ---------- */
const treeList=()=>DIMS.filter(d=>d.boss&&typeof bIdx==='function'&&bIdx(d.boss)>=0);
const treeGot=(D,d)=>!!(D.prog.bosses[d.boss]||D.prog.sealed[d.id]||(d.boss==='glacia'&&D.prog.bosses.gelo));
NF.treeCount=()=>{const D=V6.D;if(!D)return[0,0];const L=treeList();return[L.filter(d=>treeGot(D,d)).length,L.length]};
openTree=function(){const D=V6.D,L=treeList(),got=L.filter(d=>treeGot(D,d)),n=got.length,all=n>=L.length&&L.length>0;
 if(all&&!D.prog.secrets.arvore){D.prog.secrets.arvore=1;D.prog.dims.fenda=1;sfx('victory');saveSoon('memória completa');pOpen('Memória completa',`<p>A árvore inteira se acende. ${L.length} frutos, ${L.length} lembranças que o N.E.X.U.S. tentou apagar.</p><p>Entre as raízes, uma fenda se abre para um lugar sem fim.</p><p class=v6s>Fenda Infinita liberada no computador.</p><button data-a=ok>CONTINUAR</button>`,{ok:pClose},{c:'#ffd23d'});return}
 pOpen('Árvore da Memória',`${tip('arvore','A árvore ganha um fruto a cada chefe vencido (ou mundo selado). Ela mostra o quanto o Nick já recuperou.')}<p>Frutos: <b>${n}/${L.length}</b>.</p>
 <div>${L.map(d=>{const b=BD[bIdx(d.boss)],ok=treeGot(D,d);return `<div class=v6r><span style="display:inline-block;width:12px;height:12px;flex:none;border:1px solid #000;background:${ok?b.c:'#2a2e36'}"></span><div><b style="color:${ok?b.c:'#7a8090'}">${ok?esc(b.n):'???'}</b><small>${esc(d.n)}</small></div></div>`}).join('')}</div>
 <div class=v6t>Progresso</div><p class=v6s>Expedições: ${D.prog.runs} · quedas: ${D.prog.deaths} · abates: ${D.prog.kills} · tempo: ${fmtT(D.play)}</p><button data-a=ok>FECHAR</button>`,{ok:pClose},{c:'#7dff9a'})};

/* ---------- aranha robô ---------- */
if(MOB.aranha)MOB.aranha.hp=24;
aiAranha=function(e,dt){mobBase(e,dt);const d=Math.hypot(player.x-e.x,player.y-e.y),reach=e.radius+player.radius+16;   // alcance das patas no desenho (2,6x)
 if(e.hid){e.ht=(e.ht||0)+dt;if(d<240||e.ht>3.5||e.hitTimer>0){e.hid=0;e.rev=1;e.lg=.6;e.an='f';NF.burst(e.x,e.y,'#e0d0d0',8,{speed:120});sfx('blink')}return}
 if(e.lg>0){e.lg-=dt;if(e.lg<=0){const a=Math.atan2(player.y-e.y,player.x-e.x),sp=Math.min(760,(d+10)/.34);e.lvx=Math.cos(a)*sp;e.lvy=Math.sin(a)*sp;e.lt=.34;e.hitP=0;ZON.push({k:'teia',x:e.x,y:e.y,r:44,t:5})}return}
 if(e.lt>0){e.lt-=dt;const nx=e.x+e.lvx*dt,ny=e.y+e.lvy*dt;if(!R||!R.g||wkAt(nx,ny)){e.x=nx;e.y=ny}else e.lt=0;e.an='m';
  if(!e.hitP&&Math.hypot(player.x-e.x,player.y-e.y)<reach){e.hitP=1;if(!player.isDashing&&!(player.iv>0))takeDamage(10,'melee')}
  if(e.lt<=0&&!e.hitP)e.tired=.8;return}   // errou o bote: fica parada um instante (janela para bater)
 if(e.tired>0){e.tired-=dt;e.an='i';return}
 e.an='w';mvTo(e,player.x,player.y,e.speed*(e.hitTimer>0?-.4:1),dt);if((e.cd=(e.cd||3)-dt)<=0&&d<280){e.cd=4;e.lg=.6;e.an='f'}touch(e,7)};

/* ---------- bichos no passe ordenado (não ficam por cima das árvores) ---------- */
{const F=NF.fauna&&NF.fauna(),k=HUB.draw1.findIndex(f=>/FAUNA\.L\.length/.test(String(f)));
 if(F&&k>=0){HUB.draw1.splice(k,1);const ok=()=>!NF.furnOld&&!!(ATL.x_bon&&atl('x_bon'));
  const one=a=>{const c=ctx,mv=a.st!=='p';if(a.h<40){c.fillStyle='rgba(0,0,0,'+(.28*(1-a.h/40))+')';c.beginPath();c.ellipse(a.x,a.y,a.k==='cervo'||a.k==='javali'?9:5,2.6,0,0,PI2);c.fill()}
   px8(c,'x_bon',a.k+(mv?'_a':'_p'),Math.floor(a.af),Math.round(a.x/2)*2,Math.round((a.y-a.h)/2)*2+2,2,a.fx)};
  const _va=NF.v8actors;NF.v8actors=add=>{if(_va)_va(add);if(!F.L.length||!ARN.cur||F.reg!==ARN.cur.id||!ok())return;const v=vwR();
   for(const a of F.L){if(a.gone>0||a.x<v.x0-60||a.x>v.x1+60||a.y<v.y0-60||a.y>v.y1+60)continue;add(a.h>30?a.y+400:a.y,()=>one(a))}}}}   // pássaro voando fica por cima

/* ---------- objeto alto à frente do Nick nas arenas (estátua, pilar, coluna) ---------- */
function occl87(){const A=ARN.cur;if(!A||V6.scn==='garden'||!A.obj||!A.obj.length)return;if(typeof isReg==='function'&&isReg())return;const c=ctx;
 for(const o of A.obj){if(!o||!o.dr||o.dead||!o.solid||o.noOcc)continue;const dy=o.y-player.y,hw=(o.hw||o.r||28)+24;if(dy<=2||dy>210||Math.abs(o.x-player.x)>hw)continue;safe(o.dr,c,o,A.tm||0)}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){safe(occl87);if(_ra)_ra.apply(this,arguments)}}

/* ---------- TV num rack do tamanho dela ---------- */
{const f0=FURN.tv;FURN.tv=function(c,x,y,w,h,q){if(!(ATL.v8sh&&atl('v8sh')&&ATL.v8w&&atl('v8w')))return f0.apply(this,arguments);const bx=Math.round((x+w/2)/2)*2,by=Math.round((y+h+2)/2)*2;
 v8img(c,'v8w','counter',0,bx-16,by,GP,{sm:false});v8img(c,'v8w','counter',1,bx+16,by,GP,{sm:false});v8img(c,'v8sh','sh_tv',0,bx,by-30,GP,{sm:false});
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.16+.08*Math.sin(GL.t*5);c.fillStyle='#7fe0ff';c.fillRect(bx-20,by-64,40,24);c.restore()}}

/* ---------- postes: lanterna para o lado da rua ---------- */
for(const id in HRG){const H=HRG[id];if(!H||!H.gen||!H.out)continue;const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);try{
  const road=(i,j)=>{const t=mGet(M,i,j);return t===TK.PA||t===TK.ST||t===TK.WD};
  for(let i=M.obj.length-1;i>=0;i--){const o=M.obj[i];if(o.nm!=='lamp'||!o.dr)continue;const tx=Math.floor(o.x/TL),ty=Math.floor((o.y-4)/TL),r2=k=>k===TK.ST||k===TK.PA;
   if(r2(M.t[ty*M.w+tx])&&r2(M.t[ty*M.w+tx-1])&&r2(M.t[ty*M.w+tx+1])){M.obj.splice(i,1);M.so[ty*M.w+tx]=0;M.lights=M.lights.filter(l=>Math.hypot(l[0]-(tx+.5)*TL,l[1]-(ty+.2)*TL)>6);continue}   // poste no meio da rua sai
   o.v8=1;let L=0,Rr=0;   /* o.v8: o giro antigo (metade direita do mapa) não mexe mais; a lanterna do desenho olha para a esquerda */for(let k=1;k<=4;k++){if(road(tx-k,ty)||road(tx-k,ty-1))L+=5-k;if(road(tx+k,ty)||road(tx+k,ty-1))Rr+=5-k}
   if(Rr>L){const d0=o.dr;o.dr=function(c,q){c.save();c.translate(q.x,0);c.scale(-1,1);c.translate(-q.x,0);d0(c,q);c.restore()}}}}catch(e){errs.push('v8.7 postes: '+e.message)}return M}}
/* ---------- mundo aberto: o Ossian (mercador errante) e outros pontos nasciam em cima do portão do chefe ---------- */
function k7FixPois(M,seed){if(!M||!M.pois||!M.gate)return;const bad=q=>Math.hypot(q.x-M.gate.x,q.y-M.gate.y)<320||Math.hypot(q.x-M.exit.x,q.y-M.exit.y)<260||Math.hypot(q.x-M.st[0],q.y-M.st[1])<260;
 for(const p of M.pois){if(!bad(p))continue;const rn=arRng(((seed|0)^Math.imul(p.x|0,2654435761))>>>0);
  for(let t=0;t<120;t++){const x=300+rn()*(M.W-600),y=300+rn()*(M.H-600),q={x,y};if(bad(q)||M.seals.some(s=>Math.hypot(s.x-x,s.y-y)<380)||M.pois.some(o=>o!==p&&Math.hypot(o.x-x,o.y-y)<380))continue;
   if(M.obs&&M.obs.some(o=>Math.hypot(o.x-x,o.y-y)<(o.r||Math.max(o.hw||0,o.hh||0))+60))continue;p.x=x;p.y=y;break}}}
{const _mg=mwGen;mwGen=function(d,seed){const M=_mg.apply(this,arguments);try{k7FixPois(M,seed)}catch(e){errs.push('v8.7 pontos do mundo: '+e.message)}return M}}
/* ---------- fazenda: tronco e pedra "invisíveis" = entulho antigo embaixo de construção (o desenho dela cobre, a colisão
   continuava). Depois de montar as estruturas, célula reservada ou de água perde o entulho. ---------- */
HUB.gst.push(L=>{const F=NF.farm8,h=hb();if(!F||!h||!h.field||!Array.isArray(L))return;const gone=new Set();for(let i=0;i<F.FW*F.FH;i++){const q=h.field.c[i];if(q&&q.dz&&!F.farmable(i)){delete q.dz;delete q.dh;gone.add('fzb'+i)}}
 if(gone.size){for(let k=L.length-1;k>=0;k--)if(L[k]&&gone.has(L[k].id))L.splice(k,1);HUB.dbgDz=(HUB.dbgDz||0)+gone.size}});   // o bloqueio dessas células já tinha entrado na lista: sai junto
/* ---------- barra do Oculus: a vida aparece por cima da moldura (o miolo da arte é opaco e escondia o preenchimento) ---------- */
{const _bb=NF.bossBar;let trail=1,tid=null;NF.bossBar=(c,b)=>{const O=NF.oc8&&NF.oc8();if(!(b&&b.bd&&b.bd.id==='illuminati')||!O||!ARN.cur||O.A!==ARN.cur)return _bb(c,b);if(O.intro)return true;
 const T=ATL.v8oc&&ATL.v8oc.bar,im=atl('v8oc');if(!T||!im)return _bb(c,b);
 const f=T[0],w=Math.min(600,VW-24),k=w/f[2],h=f[3]*k,x=(VW-w)/2,y=VH-h-10,ix=x+158*k,iw=(846-158)*k,iy=y+39*k,ih=21*k,fr=cl(b.hp/b.maxHp,0,1);
 if(tid!==b){tid=b;trail=fr}trail=fr<trail?Math.max(fr,trail-.25/60):fr;
 c.save();c.imageSmoothingEnabled=true;c.drawImage(im,f[0],f[1],f[2],f[3],x,y,w,h);c.fillStyle='#120c04';c.fillRect(ix,iy,iw,ih);
 c.fillStyle='rgba(255,245,220,.55)';c.fillRect(ix,iy,iw*trail,ih);   /* rastro do dano */
 const ph=O.ph||1,C=[null,['#fff3b0','#ffc21a','#9a5a06'],['#ffd8a0','#ff8a1a','#8a3a06'],['#fff8d0','#ffd84a','#b8860b'],['#ffffff','#d8f4ff','#7a9ab8']][ph]||['#fff3b0','#ffc21a','#9a5a06'];
 const g=c.createLinearGradient(0,iy,0,iy+ih);g.addColorStop(0,C[0]);g.addColorStop(.45,C[1]);g.addColorStop(1,C[2]);c.fillStyle=g;c.fillRect(ix,iy,iw*fr,ih);
 {const sx=ix+((gameTime*170)%(iw+140))-70;c.save();c.beginPath();c.rect(ix,iy,iw*fr,ih);c.clip();c.globalCompositeOperation='lighter';c.globalAlpha=.32;const g2=c.createLinearGradient(sx-40,0,sx+40,0);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(.5,'rgba(255,255,255,.9)');g2.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g2;c.fillRect(sx-40,iy,80,ih);c.restore()}
 c.fillStyle='rgba(255,255,255,.35)';c.fillRect(ix,iy,iw*fr,Math.max(1,ih*.18));
 if(b.vuln>1){c.globalCompositeOperation='lighter';c.globalAlpha=.3+.25*Math.sin(gameTime*14);c.fillStyle='#fff';c.fillRect(ix,iy,iw*fr,ih);c.globalCompositeOperation='source-over';c.globalAlpha=1}
 for(const m of[.7,.4,.15]){const mx=ix+iw*m;c.fillStyle='#1a0e02';c.fillRect(mx-2,iy-2,4,ih+4);c.fillStyle=fr>m?'#ffe9a8':'#6a4a1a';c.beginPath();c.moveTo(mx,iy-7);c.lineTo(mx+5,iy-1);c.lineTo(mx,iy+5);c.lineTo(mx-5,iy-1);c.closePath();c.fill()}   /* as quatro formas */
 if(b.vuln>1||b.stun8>0){c.globalCompositeOperation='lighter';c.globalAlpha=.5+.3*Math.sin(gameTime*10);c.fillStyle=RG(c,x+117*k,y+44*k,2,46*k,'#fff3a0','#fff3a000');c.fillRect(x+50*k,y-12,140*k,h+24);c.globalCompositeOperation='source-over';c.globalAlpha=1}   /* o olho do emblema acende */
 const st=['','O VIGILANTE','O INQUISIDOR','O DEUS DE OURO','O ABSOLUTO'][ph]||'',txt='OCULUS ILLUMINATUS · '+st+(b.stun8>0?' · ATORDOADO':'');
 c.font="700 "+Math.max(10,Math.round(13*Math.min(1.15,k*1.7)))+"px 'DVPixel',monospace";c.textAlign='center';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#000';c.strokeText(txt,ix+iw/2,y-4);c.fillStyle='#ffe9a8';c.fillText(txt,ix+iw/2,y-4);
 c.font="700 9px 'DVPixel',monospace";c.textAlign='right';c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.6)';c.strokeText(Math.ceil(fr*100)+'%',ix+iw-5,iy+ih*.72);c.fillStyle='#fff8e0';c.fillText(Math.ceil(fr*100)+'%',ix+iw-5,iy+ih*.72);
 c.restore();return true}}
NF.fix87={occl:occl87,pois:k7FixPois};
}
