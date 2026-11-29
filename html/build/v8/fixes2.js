/* ===== v8.1 · COLETÂNEA DE ERROS DO CRIADOR (rodada 2) =====
   Cada item abaixo vem dos textos e prints da coletânea, conferido no código antes de mexer. */
/* 1) Aranha robô: começava escondida e só aparecia com o Nick a menos de 150 px; presa num canto ou na parede, nunca
      aparecia e a sala não abria. O bote andava 177 px fixos, então quase nunca alcançava o Nick ("só faz a animação").
      Agora: aparece sozinha em 3,5 s (ou ao levar tiro, ou a 240 px), o bote mede a distância real e acerta uma vez
      por bote, não atravessa parede, e a vida caiu de 45 para 32. Escondida, deixa um brilho fraco no chão. */
if(MOB.aranha)MOB.aranha.hp=32;
aiAranha=function(e,dt){mobBase(e,dt);const d=Math.hypot(player.x-e.x,player.y-e.y);
 if(e.hid){e.ht=(e.ht||0)+dt;if(d<240||e.ht>3.5||e.hitTimer>0){e.hid=0;e.rev=1;e.lg=.5;e.an='f';NF.burst(e.x,e.y,'#e0d0d0',8,{speed:120});sfx('blink')}return}
 if(e.lg>0){e.lg-=dt;if(e.lg<=0){const a=Math.atan2(player.y-e.y,player.x-e.x),sp=Math.min(900,(d+24)/.34);e.lvx=Math.cos(a)*sp;e.lvy=Math.sin(a)*sp;e.lt=.34;e.hitP=0;ZON.push({k:'teia',x:e.x,y:e.y,r:52,t:7})}return}
 if(e.lt>0){e.lt-=dt;const nx=e.x+e.lvx*dt,ny=e.y+e.lvy*dt;if(!R||!R.g||wkAt(nx,ny)){e.x=nx;e.y=ny}else e.lt=0;e.an='m';
  if(!e.hitP&&Math.hypot(player.x-e.x,player.y-e.y)<e.radius+player.radius){e.hitP=1;if(!player.isDashing&&!(player.iv>0))takeDamage(16,'melee')}return}
 e.an='w';mvTo(e,player.x,player.y,e.speed*(e.hitTimer>0?-.4:1),dt);if((e.cd=(e.cd||3)-dt)<=0&&d<300){e.cd=3.2;e.lg=.45;e.an='f'}touch(e,14)};
{const _ed=Enemy.prototype.draw;Enemy.prototype.draw=function(){if(this.type==='aranha'&&this.hid&&!this.rev){const c=ctx;c.save();c.globalAlpha=.16+.1*Math.sin(gameTime*5+this.x);c.strokeStyle='#e0d0d0';c.lineWidth=1.5;c.beginPath();c.ellipse(this.x,this.y,14,6,0,0,PI2);c.stroke();c.restore();return}return _ed.call(this)}}
/* 2) Mira: manual por padrão (também no celular), com troca rápida no menu de pausa. Na mira automática, sem inimigo
      por perto, o tiro vai na parede rachada (passagem secreta) mais perta. Inimigo escondido não puxa a mira. */
DEF.aim='man';try{if(!localStorage.getItem('dv_v81_aim')){S.aim='man';persist();localStorage.setItem('dv_v81_aim','1')}}catch(e){}
window.autoAttack=function(){if(hook('fire'))return;const now=gameTime*1000;if(now-player.lastAttack<=player.attackSpeed)return;let tgt=null,md=500;
 for(const e of enemies){if(e.hid&&!e.rev)continue;const d=Math.hypot(e.x-player.x,e.y-player.y);if(d<md){md=d;tgt=e}}
 if(!tgt){const A=ARN.cur,L=(A&&A.obj)||[];let bd=320;for(const o of L){if(o.dead||!o.brk||o.k!=='rachadura')continue;const d=Math.hypot(o.x-player.x,o.y-player.y);if(d<bd){bd=d;tgt=o}}}
 if(!tgt)return;hook('sfx','shoot');for(let i=0;i<player.projectiles;i++){const a=Math.atan2(tgt.y-player.y,tgt.x-player.x)+(i-(player.projectiles-1)/2)*.15;const p=new Projectile(player.x,player.y,Math.cos(a)*600,Math.sin(a)*600);hook('tag',p);projectiles.push(p)}player.lastAttack=now};
{const pb=document.querySelector('#nx-pm .pb>div');if(pb&&!document.getElementById('v8aim')){const b=document.createElement('button');b.id='v8aim';const lab=()=>{b.textContent='MIRA: '+(S.aim==='man'?'MANUAL':'AUTOMÁTICA')};lab();
 b.onclick=()=>{S.aim=S.aim==='man'?'auto':'man';persist();lab();if(NF.uiSync)safe(NF.uiSync)};pb.appendChild(b);const _ts=window.setInterval(()=>{if(document.getElementById('nx-pm')&&document.getElementById('nx-pm').style.display!=='none')lab()},800)}}
/* 3) Aparar removido por completo (pedido do criador): sem botão, sem tecla, sem texto de desbloqueio. */
doParry=function(){return false};NF.parry=doParry;
if(BLOOT.dracula)BLOOT.dracula.txt='';
/* 4) Modos de dificuldade removidos: novo jogo começa direto no modo padrão. */
openModes=function(n){if(NF.pIsOpen&&NF.pIsOpen())pClose();const r=newGame(n,'normal');if(r&&r.st&&r.st!=='ok')hudMsg('Não deu para criar o jogo neste slot','#ff5a5a')};
/* 5) Modo desenvolvedor: só com 5 toques seguidos no Nick (em 2 s). Abas de mods, bibliotecas e editor removidas. */
{let n=0,t0=0;const cv=document.getElementById('gameCanvas');if(cv)cv.addEventListener('pointerdown',e=>{if(!gameActive||!inPlay())return;const r=cv.getBoundingClientRect(),z=CAM.z||1,sx=(e.clientX-r.left),sy=(e.clientY-r.top),wx=CAM.x+(V6.mirX?VW-sx:sx)/z,wy=CAM.y+sy/z;
 if(Math.hypot(wx-player.x,wy-(player.y-10))>40){n=0;return}const now=performance.now();if(now-t0>2000)n=0;t0=now;if(++n>=5){n=0;S.dev=!S.dev;persist();hudMsg('Modo desenvolvedor '+(S.dev?'ligado':'desligado'),'#ffd23d');sfx('unlock')}},true)}
/* 6) HUD limpa: lista de poderes "PRONTO" saiu da tela (fica na pausa), objetivo em uma linha, Nick sem aura e sem rastro azul. */
rChips=function(){};
{const _rt=rTrail;rTrail=function(){if(NF.nickOn&&NF.nickOn())return;return _rt.apply(this,arguments)}}
{let blank=null;nickRim=function(){const S0=nickSheet();if(!blank||blank.width!==S0.cv.width){blank=arMk(S0.cv.width,S0.cv.height)[0]}return blank}}
/* 7) Masmorra: inimigo sem sala que caia em parede volta para o chão andável mais perto da sala do Nick. */
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(V6.scn!=='dim'||!R||!R.map||!R.g)return;for(const e of enemies){if(e.bd||e.room!==undefined&&e.room>=0)continue;if(!wkAt(e.x,e.y)){const r=R.map.rooms[R.room];if(r){const c=roomCtr(r);e.x=c[0]+(rd()-.5)*80;e.y=c[1]+(rd()-.5)*80;e.room=R.room}}}}}
/* Sobre: some a chave do modo desenvolvedor e a lista da API (o modo dev agora é pelos 5 toques no Nick) */
{const ab2=T.ab;T.ab=()=>{let s=ab2();s=s.replace(/<p class=m>API:[\s\S]*?<\/p>/,'').replace(/<div class=r><span>Modo desenvolvedor[\s\S]*?<\/label><\/div>/,'');return s}}
{const _po=NF.post;let k=0;NF.post=function(dt){_po.call(this,dt);if((k+=dt)<.4)return;k=0;const ch=document.getElementById('hubchip');if(ch){const none=/nenhum/.test(ch.textContent);ch.classList.toggle('v8none',none)}}}
/* 8) Saída de casas: o Nick saía no ponto fixo antigo da Cidade (o mapa mudou e as coordenadas ficaram velhas) e, da casa
      dele, no portão do Jardim. Agora sai na frente da porta da construção de onde veio. */
{let prev=null;const _hg=hubGo;hubGo=function(id,tx,ty,o){prev=(ARN.cur&&ARN.cur.id)||null;return _hg.apply(this,arguments)};NF.hubGo=hubGo;
 NF.on('hub:enter',e=>{const from=prev;if(!from||!e)return;const C=curC();if(!C)return;const d=C.M.doors.find(q=>q.to===from);if(d){player.x=(d.x+.5)*TL;player.y=(d.y+1.6)*TL;camUpd(0,true)}});
 const _tg=hubToGarden;hubToGarden=function(at){const r=_tg.apply(this,arguments);if(prev==='casa'){const s=(GL.st||[]).find(q=>q.id==='casa'||/Casa do Nick/.test(q.n||''));if(s){player.x=s.x;player.y=s.y+(s.iy||30)+26;camUpd(0,true)}}return r}}
/* 9) Casa do Nick: a planta e a cama tinham colisão maior que o desenho; a cama agora aceita o Nick pelos lados. */
{const H=HRG.casa;if(H&&H.gen){const g0=H.gen;H.gen=function(){const M=g0.apply(this,arguments);const un=(x,y,w,h)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<M.w&&j<M.h)M.so[j*M.w+i]=0};
 un(16,2,1,1);un(1,4,3,1);return M}}}
HUB.ints.push((L,C)=>{if(!C||!ARN.cur||ARN.cur.id!=='casa')return;for(const[tx,ty]of[[4,3],[4,4],[1,4],[3,4]])L.push({x:(tx+.5)*TL,y:(ty+.5)*TL,r:40,n:'Cama: descansar',fn:openHome,lh:44})});
/* 10) Postes: os que caíam no meio da estrada saem; metade vira para o outro lado. Polvo da praia volta para a água. */
NF.on('hub:enter',e=>{if(!e)return;const C=curC();if(!C)return;const M=C.M,road=k=>k===TK.ST||k===TK.PA;
 for(let i=M.obj.length-1;i>=0;i--){const o=M.obj[i];if(o.nm!=='lamp'||o.v8)continue;o.v8=1;const tx=Math.floor(o.x/TL),ty=Math.floor((o.y-4)/TL),k=M.t[ty*M.w+tx];
  if(road(k)&&road(M.t[ty*M.w+tx-1])&&road(M.t[ty*M.w+tx+1])){M.obj.splice(i,1);if(M.so)M.so[ty*M.w+tx]=0;M.lights=M.lights.filter(l=>Math.hypot(l[0]-(tx+.5)*TL,l[1]-(ty+.2)*TL)>6);continue}   // v8.5: a luz do poste sai junto
  if(o.x>M.w*TL/2){const d0=o.dr;o.dr=(c,q)=>{c.save();c.translate(q.x,0);c.scale(-1,1);c.translate(-q.x,0);d0(c,q);c.restore()}}}
 if(e.id==='praia'&&typeof SEA8!=='undefined'){for(const s of SEA8.L){if(s.kind!=='polvo')continue;let bx=s.x,by=s.y,bd=1e9;const i0=Math.floor(s.x/TL),j0=Math.floor(s.y/TL);
  for(let j=j0-8;j<=j0+8;j++)for(let i=i0-8;i<=i0+8;i++){if(i<0||j<0||i>=M.w||j>=M.h)continue;const k=M.t[j*M.w+i];if(k!==TK.WA&&k!==TK.SW&&k!==TK.SH&&k!==TK.DW)continue;const d=Math.hypot(i-i0,j-j0);if(d<bd){bd=d;bx=(i+.5)*TL;by=(j+.5)*TL}}s.x=bx;s.y=by}}});
/* 11) Tela preta ao mudar a qualidade (celular): a tela grande demais faz o navegador perder o canvas. No toque a escala
       para em 1,5x, e se o canvas for perdido os mapas pré-desenhados são refeitos quando ele volta. */
{const _rs=NF.rScale;NF.rScale=()=>{const v=_rs();return isTouch?Math.min(v,1.5):v}}
{const cv=document.getElementById('gameCanvas');if(cv){cv.addEventListener('contextlost',e=>{e.preventDefault()});cv.addEventListener('contextrestored',()=>{try{for(const k in HUB.regs)delete HUB.regs[k];const A=ARN.cur;if(A){A.cv=A.cg=null;A.gc=null}if(isReg())hubGo(ARN.cur.id,Math.floor(player.x/TL),Math.floor(player.y/TL),{now:1});safe(resize)}catch(err){}})}}
