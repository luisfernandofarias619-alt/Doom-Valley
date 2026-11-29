/* ===== v8.0 · BASE: desenho de quadros dos atlas novos e efeitos de sprite (Super Pixel Effects Gigapack) =====
   v8img(c,id,anim,i,x,y,s,o): o = {sm: suavizar (pintura) / false = pixel nítido, al, add (aditivo), rot, fx (-1 espelha), sx, sy}.
   v8fx(anim,x,y,o): efeito animado no mundo; o = {s, fps, rot, add, al, follow(objeto com x,y), ox, oy, top (desenha por cima)}. */
function v8img(c,id,anim,i,x,y,s,o){const T=ATL[id],im=atl(id);if(!T||!im)return false;const L=T[anim];if(!L||!L.length)return false;
 i=Math.floor(i)||0;const f=L[((i%L.length)+L.length)%L.length];o=o||{};c.save();c.imageSmoothingEnabled=o.sm!==false;if(o.al!==undefined)c.globalAlpha*=o.al;if(o.add)c.globalCompositeOperation='lighter';
 c.translate(x,y);if(o.rot)c.rotate(o.rot);c.scale(s*(o.fx<0?-1:1)*(o.sx||1),s*(o.sy||1));c.drawImage(im,f[0],f[1],f[2],f[3],-f[4],-f[5],f[2],f[3]);c.restore();return true}
const v8n=(id,anim)=>{const T=ATL[id];return T&&T[anim]?T[anim].length:0};
const V8FX=[];
function v8fx(anim,x,y,o){o=o||{};const n=v8n('v8fx',anim);if(!n)return null;const f={anim,x,y,t:0,n,fps:o.fps||22,s:o.s||2,rot:o.rot||0,add:o.add!==false,al:o.al===undefined?1:o.al,follow:o.follow||null,ox:o.ox||0,oy:o.oy||0,top:!!o.top};
 V8FX.push(f);if(V8FX.length>120)V8FX.shift();return f}
NF.v8fx=v8fx;NF.v8img=v8img;
function v8fxUpd(dt){for(let i=V8FX.length-1;i>=0;i--){const f=V8FX[i];f.t+=dt;if(f.t*f.fps>=f.n)V8FX.splice(i,1)}}
function v8fxDraw(c,top){for(const f of V8FX){if(f.top!==top)continue;const x=(f.follow?f.follow.x:f.x)+f.ox,y=(f.follow?f.follow.y:f.y)+f.oy;
 v8img(c,'v8fx',f.anim,Math.min(f.n-1,Math.floor(f.t*f.fps)),x,y,f.s,{sm:false,add:f.add,rot:f.rot,al:f.al})}}
{const _po=NF.post;NF.post=function(dt){_po.call(this,dt);safe(v8fxUpd,dt)}}
{const _ra=NF.renderAfterWorld;NF.renderAfterWorld=function(){if(V8FX.length)safe(v8fxDraw,ctx,false);if(_ra)_ra.apply(this,arguments);if(V8FX.length)safe(v8fxDraw,ctx,true)}}
NF.on('arena:enter',()=>{V8FX.length=0});NF.on('arena:exit',()=>{V8FX.length=0});
/* som curto sintetizado (sinos, coro, lente, vidro, sussurro) para quem precisa de mais que as receitas de 1 oscilador */
const V8A={};
function v8vol(){return S.sound?(window.NXVOL??1)*(S.vol===undefined?.8:S.vol):0}
function v8tone(f,type,dur,vol,o){try{const v=v8vol()*vol;if(v<=0||audioCtx.state==='closed')return;o=o||{};const t=audioCtx.currentTime+(o.dl||0),os=audioCtx.createOscillator(),g=audioCtx.createGain();
 os.type=type;os.frequency.setValueAtTime(f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+dur);if(o.det)os.detune.value=o.det;
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.at||.008));g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 let n=os;if(o.bp){const b=audioCtx.createBiquadFilter();b.type='bandpass';b.frequency.value=o.bp;b.Q.value=o.q||6;os.connect(b);n=b}if(o.lp){const b=audioCtx.createBiquadFilter();b.type='lowpass';b.frequency.value=o.lp;n.connect(b);n=b}
 n.connect(g);g.connect(audioCtx.destination);os.start(t);os.stop(t+dur+.05)}catch(e){}}
function v8noise(dur,vol,o){try{const v=v8vol()*vol;if(v<=0)return;o=o||{};const t=audioCtx.currentTime+(o.dl||0),n=Math.ceil(audioCtx.sampleRate*dur),buf=audioCtx.createBuffer(1,n,audioCtx.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(o.rev?i/n:1-i/n);const s=audioCtx.createBufferSource();s.buffer=buf;const g=audioCtx.createGain();g.gain.value=v;let x=s;
 if(o.bp){const b=audioCtx.createBiquadFilter();b.type='bandpass';b.frequency.value=o.bp;b.Q.value=o.q||2;x.connect(b);x=b}if(o.hp){const b=audioCtx.createBiquadFilter();b.type='highpass';b.frequency.value=o.hp;x.connect(b);x=b}if(o.lp){const b=audioCtx.createBiquadFilter();b.type='lowpass';b.frequency.value=o.lp;x.connect(b);x=b}
 x.connect(g);g.connect(audioCtx.destination);s.start(t)}catch(e){}}
const V8S={
 bell:()=>{for(const[k,m]of[[1,1],[2.76,.45],[5.4,.22],[8.9,.1]])v8tone(1320*k,'sine',1.4/k+.2,.05*m)},
 bellLow:()=>{for(const[k,m]of[[1,1],[2.76,.4],[5.4,.2]])v8tone(392*k,'sine',2.2/k+.3,.07*m)},
 choir:(f,d)=>{f=f||110;d=d||2.4;for(const det of[-9,0,7])for(const[fm,q]of[[700,5],[1150,7]])v8tone(f,'sawtooth',d,.016,{det,bp:fm,q,at:.35})},
 lens:()=>{v8noise(.05,.05,{bp:3800,q:8});v8tone(2400,'square',.06,.012,{f2:900,dl:.03,lp:3000})},
 glass:()=>{v8noise(.35,.09,{hp:2600});for(let i=0;i<6;i++)v8tone(2600+Math.random()*2400,'triangle',.25+Math.random()*.3,.02,{dl:.02+i*.04})},
 whisper:()=>{v8noise(.12,.035,{bp:2400+Math.random()*1800,q:3})},
 roar:()=>{v8tone(70,'sawtooth',1.1,.12,{f2:40,lp:600});v8tone(93,'square',1,.05,{f2:52,lp:420,det:20});v8noise(.9,.06,{lp:500})},
 whoosh:()=>{v8noise(.45,.06,{bp:700,q:1.2,rev:1})},
 thud:()=>{v8tone(90,'sine',.35,.14,{f2:45});v8noise(.2,.05,{lp:300})},
 tink:()=>{v8tone(3100+Math.random()*600,'triangle',.09,.025)},
 zap:()=>{v8tone(880,'sawtooth',.5,.03,{f2:140,lp:2600});v8noise(.3,.03,{bp:1600,q:2})},
 beam:()=>{v8tone(210,'sawtooth',1.1,.05,{lp:1400});v8tone(420,'sine',1.1,.04)},
 star:()=>{v8tone(1760,'sine',.4,.04,{f2:3520});V8S.glass()},
 ok:()=>{v8tone(660,'sine',.15,.05);v8tone(990,'sine',.2,.05,{dl:.08})},
 bad:()=>{v8tone(160,'square',.3,.05,{f2:90,lp:900});v8noise(.25,.05,{bp:500})}};
NF.v8s=V8S;
