/* ===== v8.0 · CORREÇÕES E LEGIBILIDADE (análise humana + análises das IAs, conferidas no código) =====
   1) Inimigos fora da sala (análise humana): o Saltador (rifter) teleporta 100 px preso só às bordas do MUNDO inteiro da
      masmorra, atravessa paredes finas e cai no corredor; fragmentos e invocações também podiam nascer dentro da parede.
      Agora: quem pertence a uma sala travada volta para dentro dela (com margem), e invocação que cairia na parede é refeita.
   2) Tiro inimigo com cara de tiro do Nick (Meta): o desenho padrão faz miolo branco para TODOS. Tiro inimigo agora é sempre
      quente (laranja/vermelho), com contorno escuro; tiro do Nick continua ciano com miolo branco.
   3) Inimigo some no chão escuro (Meta): sombra sob cada inimigo comum.
   4) Evolução no meio do chefe (Meta): a escolha espera o fim da luta (e da morte em cena do Oculus) e aparece depois.
   5) Invasão fantasma "onda 0/3 · 0 inimigos" na cidade (Meta): a invasão começava por um temporizador de 6 s mesmo se o
      Nick já tivesse ido para outra região do hub, onde ela nunca anda. Agora só começa no Jardim, some fora dele, é mais
      rara (pedido do criador), dá 5 s de respiro com cura entre as ondas e aponta os últimos inimigos.
   6) "Um raio atingiu um canteiro" repetindo (Meta): no máximo uma vez por minuto, e o raio aparece de verdade no canteiro. */
/* --- 1) inimigos presos à própria sala --- */
function roomKeep(){if(V6.scn!=='dim'||!R||!R.map)return;const M=R.map;for(const e of enemies){if(e.bd||e.room===undefined||e.room<0)continue;const r=M.rooms[e.room];if(!r)continue;
 const m=e.radius+TS*1.05,x0=r.x*TS+m,x1=(r.x+r.w)*TS-m,y0=r.y*TS+m,y1=(r.y+r.h)*TS-m;if(x1<=x0||y1<=y0)continue;
 if(e.x<x0||e.x>x1||e.y<y0||e.y>y1||!wkAt(e.x,e.y)){e.x=cl(e.x,x0,x1);e.y=cl(e.y,y0,y1);if(!wkAt(e.x,e.y)){const c=roomCtr(r);e.x=c[0]+(rd()-.5)*60;e.y=c[1]+(rd()-.5)*60}}}}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);safe(roomKeep)}}
{const _su=summon;summon=function(tp,x,y,o){if(R&&R.map&&!wkAt(x,y)){const r=o&&o.room!==undefined?R.map.rooms[o.room]:R.map.rooms[R.room];if(r){for(let k=0;k<12&&!wkAt(x,y);k++){x=(r.x+2+rd()*(r.w-4))*TS;y=(r.y+2+rd()*(r.h-4))*TS}}}return _su(tp,x,y,o)}}
/* fragmentos do Divisor herdam a sala do pai */
{const _k=NF.kill;NF.kill=function(e,dr){if(!(e&&e.room!==undefined&&V6.scn==='dim'))return _k.apply(this,arguments);const S0=new Set(enemies);const r=_k.apply(this,arguments);for(const q of enemies)if(!S0.has(q)&&q.room===undefined)q.room=e.room;return r}}
/* --- 2) tiro inimigo sempre quente --- */
function warmCol(c){if(typeof c!=='string'||c[0]!=='#'||c.length<7)return'#ff7a2a';const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16),mx=Math.max(r,g,b),mn=Math.min(r,g,b);
 if(mx-mn<30)return'#ff7a2a';let h;if(mx===r)h=((g-b)/(mx-mn)+6)%6;else if(mx===g)h=(b-r)/(mx-mn)+2;else h=(r-g)/(mx-mn)+4;h*=60;
 if(h<=55||h>=330)return c;return h>=250?'#ff3d6a':'#ff7a2a'}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);for(const p of enemyProjectiles)if(!p.foe8){p.foe8=1;p.wc=warmCol(p.color)}}}
{const _pd=Projectile.prototype.draw;Projectile.prototype.draw=function(){if(!this.foe8||this.spr||this.v8)return _pd.call(this);const c=ctx,col=this.wc||'#ff7a2a',r=this.radius;c.save();c.shadowBlur=0;
 const H=this.history;for(let i=0;i<Math.min(3,H.length);i++){const q=H[i];c.globalAlpha=.32-i*.09;c.fillStyle=col;c.beginPath();c.arc(q.x,q.y,r*(1-i/5),0,PI2);c.fill()}
 c.globalAlpha=1;c.fillStyle='#1a0606';c.beginPath();c.arc(this.x,this.y,r+1.8,0,PI2);c.fill();c.fillStyle=col;c.beginPath();c.arc(this.x,this.y,r,0,PI2);c.fill();
 c.fillStyle='rgba(255,236,210,.9)';c.beginPath();c.arc(this.x-r*.28,this.y-r*.28,Math.max(1,r*.36),0,PI2);c.fill();c.restore()}}
/* --- 3) sombra sob inimigos comuns --- */
{const _ed=Enemy.prototype.draw;Enemy.prototype.draw=function(){if(!this.bd&&!this.dum&&!(this.hid&&!this.rev)){const c=ctx,r=this.radius||12;c.save();c.globalAlpha=.34;c.fillStyle='#000';c.beginPath();c.ellipse(this.x,this.y+r*.85,r*.95,r*.36,0,0,PI2);c.fill();c.restore()}return _ed.call(this)}}
/* --- 4) evolução espera o fim da luta --- */
const evoHold=()=>{if(NF.oc8){const o=NF.oc8();if(o.death||o.intro)return true}if(CINE&&CINE.on)return true;return(ENC.st==='active'||ENC.st==='prep'||ENC.st==='dead')&&!!ENC.b&&V6.scn!=='classic'};
{const _cl=window.checkLevelUp;if(typeof _cl==='function'){window.checkLevelUp=function(){if(evoHold()){if(player.xp>=player.xpToNext&&!NF.__evoMsg){NF.__evoMsg=1;hudMsg('Evolução guardada para depois da luta','#ccff00')}return}NF.__evoMsg=0;return _cl.apply(this,arguments)}}}
{let wait=0;const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(player.xp>=player.xpToNext&&!evoHold()&&inPlay()){wait+=dt;if(wait>1.2){wait=0;safe(window.checkLevelUp)}}else wait=0}}
/* --- 5) invasão do Jardim: só no Jardim, mais rara, com respiro e direção --- */
{const _is=invStart;invStart=function(){if(!ARN.cur||ARN.cur.id!=='jardim')return;if(rd()<.45)return;banner('ALGO ATRAVESSA A CERCA','#ff3d6a',2);setTimeout(()=>{if(ARN.cur&&ARN.cur.id==='jardim'&&V6.scn==='garden'&&!GL.inv)_is()},2600)}}
{const _iu=invUpd;invUpd=function(dt){const I=GL.inv;if(!I)return;const had=enemies.some(e=>!e.dum);_iu(dt);const J=GL.inv;if(J&&had&&!enemies.some(e=>!e.dum)&&J.w<J.n){J.t=5;player.hp=Math.min(player.maxHp,player.hp+player.maxHp*.3);banner('ONDA '+J.w+' LIMPA · VIDA RESTAURADA','#7dff9a',2);v8fx('heal',player.x,player.y,{s:3,follow:player})}}}
{const _ob=NF.objective;NF.objective=function(){if(GL.inv&&(!ARN.cur||ARN.cur.id!=='jardim'))GL.inv=null;return _ob.apply(this,arguments)}}
function invArrows(){const I=GL.inv;if(!I||V6.scn!=='garden')return;const L=enemies.filter(e=>!e.dum);if(!L.length||L.length>4)return;const c=ctx,z=CAM.z||1;for(const e of L){const sx=(e.x-CAM.x)*z,sy=(e.y-CAM.y)*z;if(sx>0&&sx<VW&&sy>0&&sy<VH)continue;
 const ax=cl(sx,24,VW-24),ay=cl(sy,60,VH-24),a=Math.atan2(sy-ay,sx-ax);c.save();c.translate(ax,ay);c.rotate(a);c.fillStyle='#ff3d6a';c.globalAlpha=.8+.2*Math.sin(gameTime*8);c.beginPath();c.moveTo(14,0);c.lineTo(-6,-8);c.lineTo(-6,8);c.closePath();c.fill();c.restore()}}
{const _fe=NF.frameEnd;NF.frameEnd=function(){if(_fe)_fe.apply(this,arguments);safe(invArrows)}}
/* --- 6) raio no canteiro: aparece de verdade e o aviso não repete --- */
{const _hm=hudMsg;let lastZ=-1e9;hudMsg=function(t,c){if(t==='Um raio atingiu um canteiro'){const now=performance.now();if(now-lastZ<60000)return;lastZ=now}return _hm(t,c)}}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);if(V6.scn!=='garden'||!GL.st)return;for(const s of GL.st){if(s.k!=='bed')continue;const b=safe(()=>bedOf(s.bi));if(!b)continue;if(b.zap&&!b.zap8){b.zap8=1;v8fx('strike',s.x,s.y-60,{s:2.6,fps:24});v8fx('dust',s.x,s.y-6,{s:2,add:false})}else if(!b.zap)b.zap8=0}}}
