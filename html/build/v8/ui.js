/* ===== v8.0 · INTERFACE: tela de título viva, dicas com teclas desenhadas, atalhos na evolução, dicas no carregamento =====
   Tela de título: em vez do fundo de grade neon, um diorama em pixel art (320 x 180, ampliado sem borrar) do Jardim à noite:
   a lua que parece um olho, montanhas, a casa do Nick com a janela acesa, a Árvore da Memória, o portal verde girando
   (o mesmo do Jardim) e o Nick esperando, com vaga-lumes. O logotipo e os botões ficam por cima (CSS em ui.css). */
const TSC={cv:null,g:null,stars:null,ff:null,t:0,smoke:[]};
function titleOn(){return typeof tt!=='undefined'&&tt&&tt.style.display!=='none'}
function tsInit(){if(TSC.cv)return;const[cv,g]=arMk(320,180);TSC.cv=cv;TSC.g=g;const rn=arRng(808);TSC.stars=[];for(let i=0;i<80;i++)TSC.stars.push([rn()*320|0,rn()*112|0,rn()*6.3,rn()<.12?2:1]);
 TSC.ff=[];for(let i=0;i<26;i++)TSC.ff.push({x:rn()*320,y:120+rn()*55,p:rn()*6.3,s:.4+rn()*.8});TSC.hill=[];let h=96;for(let x=0;x<=320;x+=4){h+=(rn()-.5)*7;h=cl(h,84,108);TSC.hill.push(h)}
 TSC.pines=[];for(let i=0;i<34;i++)TSC.pines.push([rn()*320|0,6+rn()*12|0])}
function tsDraw(dt){tsInit();const g=TSC.g,t=(TSC.t+=dt);g.imageSmoothingEnabled=false;
 const sky=g.createLinearGradient(0,0,0,130);sky.addColorStop(0,'#06041a');sky.addColorStop(.6,'#1a1236');sky.addColorStop(1,'#3a2246');g.fillStyle=sky;g.fillRect(0,0,320,180);
 for(const[x,y,p,s]of TSC.stars){const a=.35+.65*Math.max(0,Math.sin(t*1.3+p));g.fillStyle='rgba(255,246,220,'+a.toFixed(2)+')';g.fillRect(x,y,s,s)}
 /* a lua-olho: observa o vale */
 const mx=252,my=36;g.fillStyle='rgba(255,230,170,.08)';g.beginPath();g.arc(mx,my,30,0,PI2);g.fill();g.fillStyle='rgba(255,230,170,.08)';g.beginPath();g.arc(mx,my,22,0,PI2);g.fill();
 g.fillStyle='#efe2c2';g.beginPath();g.arc(mx,my,15,0,PI2);g.fill();g.fillStyle='#d8c8a2';g.fillRect(mx-8,my-5,4,3);g.fillRect(mx+5,my+6,3,2);g.fillRect(mx-3,my+9,2,2);
 const look=Math.sin(t*.25)*2.5;g.fillStyle='rgba(150,120,70,.55)';g.beginPath();g.ellipse(mx+look,my,8,5,0,0,PI2);g.fill();g.fillStyle='rgba(60,40,20,.75)';g.fillRect(mx+look-1,my-4,2,8);
 if((t%9)<.5){const k=(t%9)/.5;g.fillStyle='rgba(255,250,230,'+(1-k)+')';g.fillRect(40+k*90,20+k*30,2,1);g.fillRect(36+k*90,18+k*30,3,1)}
 /* montanhas e colinas com pinheiros */
 g.fillStyle='#1d1533';g.beginPath();g.moveTo(0,112);for(let x=0;x<=320;x+=16)g.lineTo(x,92+Math.sin(x*.05)*10+Math.sin(x*.13)*5);g.lineTo(320,180);g.lineTo(0,180);g.fill();
 g.fillStyle='#22193b';g.beginPath();g.moveTo(0,180);TSC.hill.forEach((h,i)=>g.lineTo(i*4,h+12));g.lineTo(320,180);g.fill();
 g.fillStyle='#1a1430';for(const[x,h]of TSC.pines){const by=TSC.hill[Math.min(TSC.hill.length-1,x/4|0)]+13;g.beginPath();g.moveTo(x,by-h);g.lineTo(x+4,by);g.lineTo(x-4,by);g.fill()}
 const fog=g.createLinearGradient(0,112,0,140);fog.addColorStop(0,'rgba(120,90,150,0)');fog.addColorStop(1,'rgba(120,90,150,.28)');g.fillStyle=fog;g.fillRect(0,112,320,30);
 /* chão do Jardim */
 g.fillStyle='#16281f';g.fillRect(0,138,320,42);g.fillStyle='#1c3326';for(let x=0;x<320;x+=3){const h=(x*7%5);g.fillRect(x,138-h%3,2,2+h%2)}
 for(let i=0;i<120;i++){const x=(i*53)%320,y=142+(i*31)%36;g.fillStyle=i%3?'#244232':'#13221a';g.fillRect(x,y,1,1)}
 g.fillStyle='#3a2c22';for(let x=70;x<230;x+=2){const y=160+Math.sin(x*.035)*6;g.fillRect(x,y,2,3)}
 /* casa do Nick */
 const hx=34,hy=118;g.fillStyle='#000000';g.globalAlpha=.3;g.fillRect(hx-2,hy+30,52,4);g.globalAlpha=1;g.fillStyle='#5a3e2a';g.fillRect(hx,hy+10,46,22);g.fillStyle='#6e4c34';for(let y=hy+12;y<hy+32;y+=4)g.fillRect(hx,y,46,1);
 g.fillStyle='#7a2a24';g.beginPath();g.moveTo(hx-5,hy+11);g.lineTo(hx+23,hy-6);g.lineTo(hx+51,hy+11);g.fill();g.fillStyle='#5a1e1a';for(let i=0;i<6;i++)g.fillRect(hx-3+i*9,hy+8-(i<3?i*5:(5-i)*5),8,1);
 g.fillStyle='#3a2a20';g.fillRect(hx+38,hy-4,5,10);const win=.75+.25*Math.sin(t*3.1)*Math.sin(t*1.7);g.fillStyle='rgba(255,211,106,'+win+')';g.fillRect(hx+6,hy+16,8,7);g.fillRect(hx+30,hy+16,8,7);g.fillStyle='#2a1a12';g.fillRect(hx+19,hy+18,8,14);
 g.fillStyle='rgba(255,200,90,.12)';g.beginPath();g.arc(hx+10,hy+20,12,0,PI2);g.fill();g.beginPath();g.arc(hx+34,hy+20,12,0,PI2);g.fill();
 if(rd()<dt*4)TSC.smoke.push({x:hx+40,y:hy-5,t:0});for(let i=TSC.smoke.length-1;i>=0;i--){const s=TSC.smoke[i];s.t+=dt;s.x+=dt*4;s.y-=dt*7;if(s.t>3){TSC.smoke.splice(i,1);continue}g.fillStyle='rgba(180,170,190,'+(.35*(1-s.t/3))+')';g.fillRect(s.x|0,s.y|0,2+(s.t|0),2)}
 /* a Árvore da Memória */
 const tx=128,ty=150;g.fillStyle='#2a1d16';g.fillRect(tx-3,ty-26,6,26);g.fillRect(tx-7,ty-3,14,3);g.fillStyle='#1f3f2c';for(const[ox,oy,r]of[[0,-40,16],[-12,-32,12],[12,-32,12],[0,-28,13]]){g.beginPath();g.arc(tx+ox,ty+oy,r,0,PI2);g.fill()}
 g.fillStyle='#2a5a3a';for(const[ox,oy,r]of[[-3,-44,8],[-14,-34,6],[9,-36,6]]){g.beginPath();g.arc(tx+ox,ty+oy,r,0,PI2);g.fill()}
 for(let i=0;i<7;i++){const a=.5+.5*Math.sin(t*2+i);g.fillStyle='rgba(140,255,200,'+(.35+.5*a)+')';g.fillRect(tx-14+(i*9)%28,ty-46+(i*13)%22,1,1)}
 /* o portal (mesma arte do Jardim) e o Nick */
 const pim=atl('h_portal'),px=248,py=152;g.fillStyle='rgba(60,255,140,.10)';g.beginPath();g.arc(px,py-22,34,0,PI2);g.fill();
 if(pim){const f=Math.floor(t*9)%7;g.drawImage(pim,(f%4)*64,(f/4|0)*64,64,64,px-26,py-50,52,52)}else{g.strokeStyle='#3dff8a';g.beginPath();g.arc(px,py-24,14,0,PI2);g.stroke()}
 const ns=NF.nickSheet&&NF.nickSheet();if(ns&&ns.cv){const fw=ns.cv.width/(typeof FKFR!=='undefined'?FKFR.length:8),fh=ns.cv.height/3,fr=((t%4)<.12)?2:Math.floor(t*1.4)&1;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(208,166,14,2);g.drawImage(ns.cv,fr*fw,2*fh,fw,fh,206,166-fh+2,fw,fh)}
 /* vaga-lumes */
 for(const f of TSC.ff){f.p+=dt*f.s;const x=(f.x+Math.sin(f.p)*8+t*3*f.s)%330-5,y=f.y+Math.cos(f.p*1.3)*5,a=.4+.6*Math.max(0,Math.sin(f.p*2.1));g.fillStyle='rgba(232,255,138,'+(a*.25).toFixed(2)+')';g.fillRect(x-1,y-1,3,3);g.fillStyle='rgba(240,255,170,'+a.toFixed(2)+')';g.fillRect(x,y,1,1)}
 const vg=g.createRadialGradient(160,100,60,160,100,210);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(0,0,320,180);
 const c=ctx;c.save();c.setTransform(1,0,0,1,0,0);const W=c.canvas.width,H=c.canvas.height,s=Math.max(Math.ceil(W/320),Math.ceil(H/180));c.imageSmoothingEnabled=false;c.drawImage(TSC.cv,0,0,320,180,(W-320*s)/2,(H-180*s)/2,320*s,180*s);c.restore()}
{let last=performance.now();const _fe=NF.frameEnd;NF.frameEnd=function(){if(_fe)_fe.apply(this,arguments);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;if(titleOn())safe(tsDraw,dt)}}
/* dicas com teclas desenhadas na tela de título (e sem o Nick em cima dos botões) */
function titleHint(){const t1=document.querySelector('#nx-title h1');if(t1&&t1.textContent!=='Doom Valley')t1.textContent='Doom Valley';const L0=document.querySelector('#dvload>div');if(L0&&L0.textContent==='DOOM VALLEY')L0.textContent='Doom Valley';
 const h=document.querySelector('#nx-title .hint');if(!h||h.dataset.v8)return;h.dataset.v8=1;
 h.innerHTML=isTouch?'Arraste para mover · toque nos botões da direita para agir':'<span class="dvk w"></span><span class="dvk a"></span><span class="dvk s"></span><span class="dvk d"></span> anda &nbsp; <span class="dvk b">E</span> interage &nbsp; <span class="dvk space"></span> rola<br><span class="dvk b">Q</span> usa item &nbsp; <span class="dvk esc"></span> pausa';}
{let n=0;const iv=setInterval(()=>{safe(titleHint);if(++n>40)clearInterval(iv)},250)}
/* atalhos 1/2/3 (e setas + Enter) na escolha de evolução */
{let sel=-1;window.addEventListener('keydown',e=>{const m=document.getElementById('level-up-modal');if(!m||m.style.display!=='flex')return;const cards=[...m.querySelectorAll('.upgrade-card')];if(!cards.length)return;
 const k=e.key;if(k>='1'&&k<=String(Math.min(9,cards.length))){cards[+k-1].click();sel=-1;e.preventDefault();return}
 if(k==='ArrowDown'||k==='s'||k==='S'||k==='ArrowUp'||k==='w'||k==='W'){sel=(sel+(k==='ArrowUp'||k==='w'||k==='W'?-1:1)+cards.length)%cards.length;cards.forEach((c,i)=>c.classList.toggle('kb',i===sel));e.preventDefault();return}
 if((k==='Enter'||k===' ')&&sel>=0&&cards[sel]){cards[sel].click();sel=-1;e.preventDefault()}},true)}
/* dicas reais do jogo na tela de carregamento */
{const L=document.getElementById('dvload');if(L){const tips=['Aperte E perto das coisas para conversar, plantar e abrir portas.','A Fazenda nunca reseta: o que você planta e colhe continua lá.',
 'O Oculus Illuminatus só toma dano no olho aberto.','Os chefes guardam a sua evolução para depois da luta.','Na masmorra, as portas abrem quando a sala é limpa.',
 'Tiro inimigo é sempre quente: laranja ou vermelho. O seu é ciano.','Os monitores do Templo mostram uma ordem. Os olhos da parede escutam.'];let i=Math.random()*tips.length|0;L.setAttribute('data-tip','Dica · '+tips[i]);
 const iv=setInterval(()=>{if(!document.getElementById('dvload')){clearInterval(iv);return}i=(i+1)%tips.length;L.setAttribute('data-tip','Dica · '+tips[i])},3200)}}
/* créditos da v8.0 em Opções → Sobre (dentro do bloco "Créditos" que já existe) */
{const ab1=T.ab;T.ab=()=>{const s=ab1(),i=s.indexOf('</details>');const P=`<p class=m><b>v8.0 · interface, Oculus Illuminatus, moradores e bichos</b><br>
OCULUS ILLUMINATUS: folhas de sprite, tileset do Templo, balões e barra de vida são do criador do jogo (ideia do criador com os artistas ChatGPT e Gemini, pesquisa DeepSeek, texto Meta AI).<br>
Super Pixel Effects Gigapack (versão gratuita), de Will Tice / unTied Games: impactos, explosões, raios, brilhos e símbolos.<br>
Free Basic Pixel Art Asset Pack, de Brakkosaur (brakkosaur.itch.io): moradores, retratos, árvores, arbustos e teclas das dicas.<br>
Pixel Gnome Animated NPC Pack (amostra), de Pixel Gnome: Ossian e a gnoma da praça.<br>
Wild Life · Free Animated Animal Sprite Pack: esquilo, tartaruga e pássaro.<br>
Fantasy UI Borders, de Kenney (kenney.nl, CC0): molduras da interface.<br>
Fontes sob a SIL Open Font License 1.1: Pixelify Sans (The Pixelify Sans Project Authors) e Jacquard 24 (The Soft Type Project Authors).</p>
<p class=m><b>v8.1 · terreno, casas, móveis, Nick, Tesseract e Mater Oculorum</b><br>
MATER OCULORUM: arte e animações "Spider Boss + Scenario + Hero", de João Gabardo (joaozitocreations), usadas com autorização do autor.<br>
Pixel Farm Tileset, de reodesuxz: grama, flores, terra, areia e adereços da fazenda.<br>
Cozy Town (versão gratuita): casa e bigorna da Ferraria.<br>
Reclaim! asset pack, de belillart e angeldustjdr: tanques, consoles e maca do Laboratório e a forja da Ferraria.<br>
Free Basic Pixel Art Asset Pack, de Brakkosaur: também o corpo do Nick, os móveis, as paredes e telhados das casas e o calçamento.<br>
Pasta Deco (fonte octogonal da praça e barris): autoria sendo confirmada pelo criador do jogo.</p>
<p class=m><b>v8.2 · pesca, fazenda, interiores e chefes novos</b><br>
Demônio-Lodo e Guardião de Gelo: "Boss: Demon Slime FREE" e "Frost Guardian FREE", de chierit (chierit.itch.io), licença CC-BY 4.0.<br>
Golem Meca-Pedra: "Boss: Mecha-Stone Golem [FREE]", de Kronovi-.<br>
Cavaleiro de Cristal: "Crystal Knight", de Brother Daniel.<br>
Pesca: Cozy Fishing UI (demo), de dobo_ui (dobo-ui.itch.io).<br>
Fazenda: Pixel Farm Tileset (reodesuxz) e Cozy Farming Crops (versão gratuita).</p>
<p class=m><b>v8.3 · estações, cutscenes e minigames</b><br>
Minigames (Jogo da Velha, Boliche de Abóboras e Hóquei no Gelo): pacote "minigames", de Aleksandr Makarov (@IknowKingRabbit): X e O, pinos, bola, setas, medidor de força, molduras, tacos e disco.<br>Pixel Plains, de Jose Javier (SnowHex): móveis de cozinha, loja e escritório (Furniture Pack, com NandooPX) e as abóboras da lavoura e do outono (Crops Pack).<br>
Cutscenes, cartões das estações, abóboras, bonecos de neve, jardineiras e luzinhas: desenhados no próprio jogo.</p>
<p class=m><b>v8.7 · Ossuário de Gelo, fazenda estilo Stardew e estruturas novas</b><br>Frostmere Depths, de domecore (arte gerada com PixelLab, como diz o README do pacote; uso comercial e modificação liberados): GLACIA (Hollow Queen), OSSARION (Frozen Warden), os bichinhos de gelo (Snow Sprite), o portal de gelo da fazenda, paredes, pilares, braseiros, pingentes, estátuas, lápides, ossos e o piso escorregadio.<br>Pixel Art Top Down - Basic, de Cainos: lajes, pilares, estátuas, círculo de pedra, paredes com musgo, arcos, pedras e entulho (ninho da aranha, mundos, Árvore da Memória e o arco do Deserto).<br>16x16 Top Down Puzzle System, de Loris C.: a porta com cadeado do portão do chefe.<br>KAR e KOR: Frost Guardian, de chierit (CC-BY 4.0), com troca de paleta. Fogo da fogueira: Super Pixel Effects Gigapack, de Will Tice (unTied Games).</p>`;return i<0?s+P:s.slice(0,i)+P+s.slice(i)}}
