/* ===== v8.2 · INTERIORES PARA TODAS AS CASAS =====
   Pedido do criador (1º da lista de ideias): "interiores em todas as casas".
   As três casas sem porta da Cidade e a cabana da Praia ganharam porta e interior mobiliado (móveis do Brakkosaur),
   cada um com a cara do dono e coisas para olhar:
   - Casa do Augusto (ao lado da Prefeitura): arquivo, escrivaninha de formulários, retrato antigo.
   - Casa da Celeste (ao lado do Café): cozinha caprichada, caderno de receitas, foto da inauguração.
   - Casa do Brutus (perto da Ferraria): quase vazia, cama dura, o primeiro martelo, a foto do irmão Bento.
   - Cabana da Iara (Praia): varas de pesca com nome, mapa das marés, a concha que canta.
   Nenhuma fala cita dimensões (regra do criador para os moradores). */
{
const W8i=()=>!!(ATL.v8w&&atl('v8w'));
const dwi=(c,anim,i,x,y,o)=>v8img(c,'v8w',anim,i|0,Math.round(x/2)*2,Math.round(y/2)*2,GP,Object.assign({sm:false},o||{}));
const wall=(M,anim,i,tx,ty)=>mObj(M,{k:'deco',x:(tx+.5)*TL,y:(ty+.5)*TL,yo:-40,dr:(c,q)=>{if(W8i())dwi(c,anim,i,q.x,q.y)}});
const rug=(M,anim,cx,cy)=>mObj(M,{k:'deco',x:cx,y:cy,yo:-400,dr:(c,q)=>{if(W8i())dwi(c,anim,0,q.x,q.y)}});
const prop=(M,anim,tx,ty,solid,o)=>{mObj(M,Object.assign({k:'deco',x:(tx+.5)*TL,y:(ty+1)*TL-2,dr:(c,q)=>{if(W8i())dwi(c,anim,(o&&o.i)||0,q.x,q.y)}},o||{}));if(solid)mSolid(M,tx,ty,1,1)};
const HOMES={
 casa_c1:{n:'Casa do Augusto',cor:'#9fd8ff',reg:'cidade',door:[21,9],floor:TK.FT,build(M){ofurn(M,1,2,2,3,FURN.bed);ofurn(M,4,2,4,1,FURN.shelf);ofurn(M,9,2,3,1,FURN.desk);ofurn(M,12,2,1,2,FURN.plant);
   ofurn(M,9,6,3,2,FURN.table);rug(M,'carpR',5*TL,6.5*TL);wall(M,'paint',1,10,1.4);   // v8.7: acima da escrivaninha (a estante é alta); o escudo passava da parede
  prop(M,'pf_crate',1,7,1);
   M.spots.v8i=[[10,4,'Pilha de formulários','Formulário 27-B: pedido de autorização para pedir um formulário. Assinado em três vias. O Augusto carimbou as três duas vezes.'],
    [6,4,'Retrato antigo','Um Augusto bem mais novo, de bigode, na porta da escola. Ao lado dele, sorrindo, a professora: Dona Cida.'],
    [2,6,'Relógio de bolso','Para às 7h58 todos os dias. Ele diz que é para nunca se atrasar. Ninguém entende a lógica.']]}},
 casa_c2:{n:'Casa da Celeste',cor:'#ffb36b',reg:'cidade',door:[39,9],floor:TK.FW,build(M){ofurn(M,1,2,4,1,FURN.counter);ofurn(M,1,5,2,2,FURN.stove);ofurn(M,10,2,3,3,FURN.bed);ofurn(M,6,6,3,2,FURN.table);
   ofurn(M,13,6,1,2,FURN.plant);ofurn(M,6,2,1,2,FURN.plant);rug(M,'carpT',7.5*TL,7*TL);wall(M,'paint',0,8,1.4);prop(M,'pf_crate',4,7,0);
   M.spots.v8i=[[3,4,'Caderno de receitas','"Pão de queijo: paciência. Bolo de cenoura: mais paciência. Café: nenhuma, só vontade." A letra é redonda e cheia de manchas de farinha.'],
    [8,4,'Foto da inauguração','Celeste na porta do Café Ponto Zero, com farinha até no cabelo. Na mão, a primeira xícara que vendeu.'],
    [12,7,'Vasos de flores','A Nina diz que ela exagera nas flores. Ela concorda e compra mais um vaso por semana.']]}},
 casa_c3:{n:'Casa do Brutus',cor:'#ff8a3d',reg:'cidade',door:[38,36],floor:TK.FT,build(M){ofurn(M,1,2,2,3,FURN.bed);ofurn(M,9,5,2,1,FURN.table);ofurn(M,11,2,2,2,FURN.logs);
   wall(M,'axes',0,6,1.3);prop(M,'dbarrel',12,7,1,{dr:(c,q)=>{if(W8i())v8img(c,'v8w','dbarrel',0,Math.round(q.x),Math.round(q.y),GP*.5,{sm:false})}});prop(M,'pf_crate',1,7,1);
   M.spots.v8i=[[6,4,'Martelo pendurado','O primeiro martelo do Brutus. O cabo foi trocado onze vezes. A cabeça, nunca.'],
    [10,7,'Foto na mesa','Bento, de capacete de mineiro, sorrindo para a câmera. A moldura é de ferro, batida à mão.'],
    [3,6,'Cama dura','Uma tábua com um cobertor. Ele diz que colchão amolece o caráter.']]}},
 cabana:{n:'Cabana da Iara',cor:'#7fd0e8',reg:'praia',door:[12,10],floor:TK.FW,build(M){ofurn(M,10,2,3,3,FURN.bed);ofurn(M,1,2,4,1,FURN.shelf);ofurn(M,6,6,2,1,FURN.table);
   rug(M,'carpT',7*TL,6.5*TL);wall(M,'fishp',0,7,1.4);prop(M,'pf_barrel',1,6,1);prop(M,'pf_bucket',2,7,0);prop(M,'pf_trough',12,7,1);
   M.spots.v8i=[[3,4,'Varas de pesca','Cada vara tem um nome escrito na madeira. A favorita se chama Teimosa.'],
    [7,4,'Mapa das marés','Marcas de lápis mostram onde o Rei-Algoritmo foi visto. Ninguém acredita nela. Ela anota assim mesmo.'],
    [12,7,'Concha grande','Encostada no ouvido, dá para ouvir o mar. E às vezes alguém cantando, bem baixinho.']]}}};
for(const id in HOMES){const H=HOMES[id];NF.hubDef(id,{n:H.n,cor:H.cor,out:0,dark:.3,pl:200,nomap:1,zoom:1.5,music:'sh_casa',amb:'casa',gen:()=>{const M=room(14,10,H.floor);
  odoorIn(M,6,9,H.reg,H.door[0],H.door[1]+1,'Sair');M.lights.push([7*TL,5*TL,220,'#5a4020']);safe(H.build,M);return M}})}
/* portas nas casas que não tinham */
for(const reg of['cidade','praia']){const R=HRG[reg];if(!R||!R.gen)continue;const g0=R.gen;R.gen=function(){const M=g0.apply(this,arguments);
 for(const id in HOMES){const H=HOMES[id];if(H.reg!==reg||M.doors.some(d=>d.to===id))continue;M.doors.push({x:H.door[0],y:H.door[1],n:'Entrar: '+H.n,to:id,tx:6,ty:8})}return M}}
/* coisas para olhar dentro das casas */
HUB.ints.push((L,C)=>{if(!C||!ARN.cur||!HOMES[ARN.cur.id])return;const P=C.M.spots.v8i;if(!P)return;
 for(const[x,y,n,t]of P)L.push({x:(x+.5)*TL,y:(y+.5)*TL,r:40,n,fn:()=>pOpen(n,`<div class=v6card><p><i>${esc(t)}</i></p></div><button data-a=ok>OK</button>`,{ok:pClose},{c:HOMES[ARN.cur.id].cor}),lh:44})});
NF.v8homes=()=>Object.keys(HOMES);
}
