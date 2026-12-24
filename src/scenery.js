// The Seoul panorama, a distant housing row and the foreground rail move independently.
function cityView(){
 const sx=cam.x/5375,sy=(cam.y+58)/1041;
 c.drawImage(art.city,-234*sx,-145*sy,1550,872);
 rect(0,0,1280,720,grad(0,0,0,670,'#070f3882','#26255410','#29206330','#120d39c5'));
 for(let i=0;i<52;i++){
  let x=(i*679+3130-cam.x*.096)%1350,y=38+i*191%281-cam.y*.053;
  if(i%7===0)star(x,y,2.5+sin(i+time*2),'#ffedd3');else circ(x,y,.94,'#fff4e6ba')
 }
 const u=cam.x*.32;
 for(let j=Math.floor(u/135);j<=(u+1320)/135;j++){
  let x=j*135-u,y=566-(j*79%117)-cam.y*.064;
  rect(x,y,133,460,grad(x,y,x,y+310,'#363665','#191e48','#101434'));rect(x,y,133,3,'#84709d');
  rect(x+16,y-9,59,9,'#373764');rect(x+36,y-26,3,21,'#3b3960');
  if(j%3===1){rect(x+78,y-62,2,62,'#28264c');circ(x+79,y-63,2,'#ff8b98');glow(x+79,y-63,16,'255,65,107',.5)}
  for(let k=0;k<100;k++){
   let a=x+7+(k%8)*15,b=y+13+Math.floor(k/8)*17;
   rect(a,b,9,8,(k*29+j*13)%19<4?['#ffbda38c','#c8ceff99','#ffdc988a'][k%3]:'#20254c')
  }
 }
}
function lamp(x,y,d=1){
 c.save();c.translate(x,y);c.scale(d,1);
 rect(-5,-222,10,222,'#151a3c');rect(-3,-222,2,222,'#887eac');
 rect(-10,-39,20,39,'#202243');line(0,-195,40,-235,'#21223c',7);rect(38,-238,60,7,'#111a39');rect(46,-232,50,5,'#ffecbd',2);
 glow(72,-226,90,'255,184,103',.55);
 poly([[46,-227],[96,-227],[163,-4],[-31,-4]],grad(0,-227,0,0,'#ffdc9a29','#ffcd8600'));c.restore()
}
function cone(x,y){
 poly([[x-12,y],[x-3,y-38],[x+3,y-38],[x+12,y]],'#ff7854');rect(x-6,y-24,12,6,'#ffe8c9');rect(x-10,y-11,20,6,'#fff3e3');rect(x-16,y-4,32,5,'#2b214a',2)
}
function vehicle(x,y){
 c.save();c.translate(x,y);
 rect(58,-84,45,13,'#ffe48e',3);font('연 수',80,-77,10,'#3f2647',900,'center');
 poly([[0,-13],[5,-46],[30,-50],[52,-75],[108,-75],[141,-47],[174,-40],[184,-29],[184,-9],[5,-9]],'#fc9956');
 poly([[38,-48],[56,-70],[77,-70],[77,-48]],'#353966');
 poly([[82,-48],[82,-70],[105,-70],[132,-48]],'#323656');
 rect(5,-43,151,25,'#ffbd65',4);rect(73,-37,19,3,'#8f573f',2);
 rect(165,-37,16,8,'#fff6c8',3);rect(2,-40,9,12,'#ff476a',2);
 for(let i of [33,146]){circ(i,-14,18,'#141730');circ(i,-14,10,'#807b9a');circ(i,-14,6,'#272444')}
 glow(181,-34,37,'255,206,117',.4);c.restore()
}
function board(x,y,title,sub,w=235){
 for(let a of [x+16,x+w-18])rect(a,y-154,6,154,'#171939');
 rect(x,y-183,w,92,'#131535',7);rect(x+3,y-180,w-6,86,'#706597',6);rect(x+5,y-178,w-10,82,'#17234b',5);
 heavy(sub,x+w/2,y-155,15,'#64fae6','center');font(title,x+w/2,y-122,27,'#fff9da',900,'center');
 rect(x+21,y-92,w-42,3,'#fda28e');glow(x+w/2,y-123,100,'254,147,180',.1)
}
function mark(x,y,d,up=0){
 c.save();c.translate(x,y);c.scale(d,1);c.rotate(-up);
 for(let i=0;i<3;i++){
  let xx=i*19;poly([[xx,-11],[xx+9,-11],[xx+20,0],[xx+9,11],[xx,11],[xx+11,0]],'rgba(255,233,147,'+(.68+.32*sin(time*5-i))+')')
 }c.restore()
}
function pad(p){
 let {x,y,w,kind:k,id}=p;
 if(x+w<cam.x-80||x>cam.x+1350||y<cam.y-490||y>cam.y+960)return;
 const bridge=k==='bridge',park=k==='park',road=k==='road',rail=road||k==='roof';
 if(rail){
  for(let a=x+12;a<x+w;a+=92){rect(a,y-57,5,57,'#1f234a');rect(a,y-58,6,7,'#ffc399')}
  for(let yy of [y-53,y-24]){rect(x,yy,w,5,'#171d41');rect(x,yy,w,1.5,'#bb8fa9')}
 }
 if(bridge){
  for(let a=x+8;a<x+w-45;a+=53){line(a,y-5,a+48,y-46,'#302b55',5);line(a,y-46,a+48,y-5,'#302b55',5)}
  rect(x,y-46,w,5,'#393053');rect(x,y-46,w,2,'#ffae77')
 }
 if(id===0){board(27,y,'야간 운전연수','STARLINE   /   01',205);vehicle(428,y-3);lamp(636,y);[362,664,695,827].forEach(a=>cone(a,y));mark(744,y-102,1,.5)}
 if(id===1){mark(1402,y-81,1,.5);cone(1070,y)}
 if(id===2){lamp(1660,y);board(1870,y,'한강 고가교','RIVER   /   02',193);mark(2103,y-94,1,.28)}
 if(id===3){mark(3250,y-112,1,.62)}
 if(id===4){mark(3580,y-112,-1,.68)}
 if(id===5){mark(3265,y-105,-1,.69)}
 if(id===6){mark(3000,y-123,1,.63);star(2840,y-85,12,'#ffa9e7')}
 if(id===7){mark(3380,y-96,1,.64)}
 if(id===8){lamp(3880,y);mark(4050,y-90,1,.39);cone(4116,y)}
 if(id===9)mark(4540,y-63,1);
 if(id===10){lamp(4800,y);mark(5110,y-90,1,.39)}
 if(id===11){
  board(6315,y,'방송국 옥상','ON AIR   /   FOCUS',224);
  rect(6270,y-211,9,211,'#ff748f');glow(6274,y-134,127,'255,50,123',.5);mark(6140,y-88,1)
 }
 const accent=k==='bonus'?'#ff99da':park?'#afacff':bridge?'#ffc486':'#73faff';
 if(!park&&k!=='bonus'){
  const depth=bridge?118:388;
  for(let a=x+35;a<x+w-80;a+=198){
   rect(a,y+26,40,depth,'#191b3f');rect(a+3,y+28,5,depth,'#48446b');
   line(a+20,y+109,a+111,y+36,'#181d42',14);line(a+24,y+104,a+113,y+32,'#434366',3)
  }
 }
 rect(x,y,w,park?36:49,'#0b102c',5);rect(x+1,y+6,w-2,9,'#5e5682');
 rect(x,y,w,5,accent,2);rect(x+1,y+1,w-2,2,'#fff9e6');
 for(let a=x+11;a<x+w-27;a+=49)rect(a,y+9,24,3,'#ada9c6');
 for(let a=x+25;a<x+w-16;a+=87){rect(a,y+22,54,6,'#242b51');circ(a-9,y+25,2,'#837f9a')}
 for(let a of [x+3,x+w-45]){
  rect(a,y+5,42,26,'#242342');
  for(let b=0;b<3;b++)poly([[a+1+12*b,y+27],[a+9+12*b,y+12],[a+16+12*b,y+12],[a+8+12*b,y+27]],accent)
  glow(a+22,y+3,38,'117,202,255',.21)
 }
 if(park){rect(x+w/2-42,y+11,84,24,'#4c4880',3);heavy('P  /  0'+(id-2),x+w/2,y+24,15,'#fbf6ff','center')}
}
function parking(){
 for(let x of [2830,3480,3790]){
  rect(x,367,35,990,'#161a3abb');rect(x+4,367,4,990,'#8880b369');
  for(let y=400;y<1340;y+=152){rect(x-7,y,49,14,'#3d375b');rect(x-2,y,39,3,'#fcab86')}
 }
 for(let j=0;j<4;j++){
  let y=420+j*196;
  rect(2750,y,1160,15,'#171937ab');line(2834,y+10,3030,y+194,'#2a25549c',13);
  line(3483,y+8,3300,y+194,'#2a25549c',13)
 }
 rect(3896,647,93,230,'#201a48',7);rect(3901,652,83,220,'#665693',5);rect(3903,654,79,216,'#202048',5);
 heavy('P',3942,697,57,'#abaeff','center');
 for(let i=0;i<3;i++)font('주차장'[i],3943,756+41*i,29,'#ffe8b6',900,'center');
 glow(3942,699,108,'129,111,255',.31)
}
function checkpointFlag(x,y,active){
 rect(x-3,y-108,6,108,'#202a50');rect(x-2,y-106,2,105,'#c4dbfd');
 let col=active?'#61fce4':'#fbf5db';
 poly([[x,y-108],[x+53,y-108],[x+39,y-91],[x+53,y-74],[x,y-74]],col);
 star(x+19,y-91,11,'#1d254b',5);glow(x,y-78,59,'66,254,234',active?.38:.1)
}
function world(){
 cityView();c.save();c.translate(-cam.x+sin(time*141)*shake,-cam.y+cos(time*153)*shake*.54);parking();
 for(const p of decks)pad(p);
 if(!drill)points.forEach(([x,id],i)=>{if(i)checkpointFlag(x-60,decks[id].y,i<=checkpoint)});
 if(!drill)shards.forEach(([x,y],i)=>{
  if(found&(1<<i))return;
  let v=y+5*sin(time*3+i);glow(x,v,42,'255,92,193',.7);
  poly([[x,v-18],[x+12,v],[x,v+18],[x-12,v]],'#ffa0e6');
  poly([[x,v-16],[x+8,v],[x,v+12],[x-8,v]],'#da4fb9');star(x,v,10,'#fff3fa')
 });
 let target=linkTarget();
 for(const l of links){
  let lx=hookX(l);
  if(lx<cam.x-70||lx>cam.x+1350||l.y<cam.y-100||l.y>cam.y+650)continue;
  if(hero.link?hero.link.to!==l.to:(hero.x<(l.start+l.x)/2?l.dir<0:l.dir>0))continue;
  const active=target===l||hero.link?.to===l.to;
  gate(lx,l.y,active,false);
  if(active&&!hero.link){
   c.save();c.setLineDash([4,13]);line(hero.x,hero.y-69,lx,l.y,'#b1fffc90',2);c.restore()
  }
 }
 novaBehind();enemyLayer();player();effects();sparks();c.restore();
 // Near-camera guard rail. Kept below the field of play.
 const shift=-(cam.x*1.36%242);
 for(let x=shift;x<1390;x+=242){
  rect(x,604,236,8,'#0a0f28');rect(x+6,585,14,53,'#111638');rect(x+6,585,14,3,'#f49d96')
 }
 rect(0,586,1280,42,grad(0,586,0,627,'#080e2600','#080f29ca'))
}
