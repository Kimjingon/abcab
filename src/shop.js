// Same logical rectangles for touch and canvas at every viewport size.
let shopOpen=false,lessonIndex=0,shopNote='',shopReturn='title',shopSuccess=false;
const shelf={x:62,y:108,w:526,h:53,dy:57},checkout={x:648,y:533,w:529,h:66};
const inside=(x,y,r)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const startLessonButton={x:853,y:631,w:356,h:66};
let beforeLesson=false;
function openShop(source){
 if((scene==='game'&&introLocked())||shopOpen||!['title','clear','game'].includes(scene))return;
 if(scene==='game'&&(mode!=='play'||hero.grab||hero.link||hero.rope||ending||gateT||restoreT))return;
 globalThis.starAudio?.cue('menuIn');beforeLesson=source==='firstLesson';
 if(beforeLesson)lessonIndex=0;
 shopOpen=true;shopNote='';shopSuccess=false;clearMovement();sync()
}
function closeShop(){
 globalThis.starAudio?.cue('menuOut');
 shopOpen=false;clearMovement();
 if(beforeLesson){beforeLesson=false;setScene('actOpening');return}
 sync()
}
function selectLesson(i){globalThis.starAudio?.cue('tap');lessonIndex=(i+lessons.length)%lessons.length;shopNote='';shopSuccess=false}
function checkoutSkill(){
 const v=lessons[lessonIndex],price=v.prices[levels[v.id]];
 if(!canLearn(v)){globalThis.starAudio?.cue('error');shopNote=v.book+'장에서 열려요.';return}
 shopSuccess=false;
 if(price==null){globalThis.starAudio?.cue('error');shopNote='이미 최고 단계예요.';return}
 if(balance()<price){globalThis.starAudio?.cue('error');shopNote=(price-balance())+' SP가 더 필요해요.';return}
 if(!buyLesson(lessonIndex))return;
 globalThis.starAudio?.cue('buy');shopSuccess=true;shopNote=v.title+'  '+v.value(levels[v.id])+'  ·  '+(saveOK?'구매 완료':'이번 실행에만 적용')
}
function shopKey(k){
 if(['Escape','KeyK'].includes(k))return closeShop();
 if(['ArrowDown','ArrowRight','KeyS'].includes(k))selectLesson(lessonIndex+1);
 if(['ArrowUp','ArrowLeft','KeyW'].includes(k))selectLesson(lessonIndex-1);
 if(/^Digit[1-9]$/.test(k))selectLesson(Number(k.at(-1))-1);
 if(k==='Enter'||k==='Space')checkoutSkill()
}
function shopTap(x,y){
 if(beforeLesson?inside(x,y,startLessonButton):x>=1073&&y<120)return closeShop();
 for(let i=0;i<lessons.length;i++)if(inside(x,y,{...shelf,y:shelf.y+shelf.dy*i}))return selectLesson(i);
 if(inside(x,y,checkout))checkoutSkill()
}
function shopGlyph(i,x,y,col){
 c.save();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
 const stroke=(p,w=3)=>{c.beginPath();p.forEach(([u,v])=>c.lineTo(u,v));c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 if(i===8){stroke([[-16,11],[7,-6]],2.5);star(11,-9,10,col);stroke([[-14,0],[-14,-11],[-3,-11]],2.4);stroke([[3,11],[14,11],[14,1]],2.4)}
 if(i===7){star(6,-3,15,col,5,.15);stroke([[-17,0],[-9,-7]],2.5);stroke([[-14,12],[-6,4]],2.5);star(-2,13,4,paper)}
 if(i===0){line(-10,9,11,-10,col,2.5);star(-11,10,9,col);star(10,-9,11,col);star(-11,-9,4,col)}
 if(i===1){for(let a of [-10,2])stroke([[a-4,-12],[a+6,0],[a-4,12]],5);line(-18,0,-9,0,col,3)}
 if(i===2){for(let a of [-12,-2])stroke([[-11,a+8],[0,a],[11,a+8]],3);stroke([[-13,14],[13,14]],3)}
 if(i===3){poly([[-3,-16],[12,-16],[2,-3],[14,-3],[-9,18],[-3,4],[-13,4]],col)}
 if(i===4){ring(0,4,15,col,3,Math.PI*.84,Math.PI*2.16);stroke([[0,4],[10,-6]],3);circ(0,4,3,col);stroke([[-10,12],[10,12]],2.5)}
 if(i===6){ring(0,2,13,col,3);stroke([[-5,-16],[5,-16]],3);stroke([[0,-6],[0,2],[6,5]],3)}
 if(i===5){c.beginPath();c.moveTo(0,15);c.bezierCurveTo(-32,-7,-10,-23,0,-11);c.bezierCurveTo(10,-23,32,-7,0,15);c.fillStyle=col;c.fill();line(-6,-2,6,-2,ink,3);line(0,-8,0,4,ink,3)}
 c.restore()
}
function skillPortrait(v){
 c.save();c.beginPath();c.roundRect(616,144,593,186,22);c.clip();
 rect(616,144,593,186,grad(616,155,1209,325,'#262963','#423686','#9272be'));
 for(let i=0;i<12;i++)line(868+i*40,138,747+i*40,337,'#ddd5ff19',15);
 ring(1092,304,142,'#ebd7ff55',2);ring(1092,304,120,'#ebd7ff38',22);
 for(const [x,y,r] of [[933,186,7],[980,225,12],[1192,195,6],[951,287,4],[1010,160,5]])star(x,y,r,'#fff6c8');
 const im=art[cast.w[2]];
 c.drawImage(im,1024,512,512,512,944,151,262,262);
 label(['기술 강화','기술 강화','신규 기술','능력치 강화','능력치 강화','능력치 강화','기술 강화','신규 기술','기술 강화'][lessonIndex],650,181,19,v.color,800);
 label(v.title,648,232,38,paper,900);
 const l=levels[v.id],full=l===v.prices.length;
 label(v.value(l),650,295,31,paper,900);
 label(full?'최고 단계':'→   '+v.value(l+1),784,295,27,v.color,850);
 c.restore()
}
function drawShop(){
 rect(0,0,1280,720,grad(0,0,1280,720,'#111637','#171d43','#0d1130'));
 c.save();c.globalAlpha=.11;c.drawImage(art.garage,0,0,1280,720);c.restore();
 star(85,61,22,gold);star(101,40,6,mint);label('스킬 상점',126,60,39,paper,900);
 label(beforeLesson?'첫 수업 준비   /   원이':'STARLINE   /   원이',335,63,19,'#b1b8e2',800);
 rect(827,29,221,62,'#302b49',19);outline(827,29,221,62,19,'#ffdf9077',1.6);
 star(859,60,14,gold,5);label('보유',887,60,18,'#ffefc4',800);label(balance()+' SP',1023,60,26,gold,900,'right');
 if(beforeLesson)label('1장  ·  01',1141,60,22,mint,850,'center');
 else{rect(1073,29,136,62,'#222b51',19);label('닫기   ×',1141,59,23,paper,800,'center')}
 for(let i=0;i<lessons.length;i++){
  const v=lessons[i],l=levels[v.id],price=v.prices[l],y=shelf.y+i*shelf.dy,sel=i===lessonIndex;
  rect(62,y,shelf.w,shelf.h,sel?'#343660':'#101937ee',16);
  outline(62,y,shelf.w,shelf.h,16,sel?v.color:'#ffffff1c',sel?2.6:1);
  rect(77,y+3,47,47,v.color+'18',13);shopGlyph(i,101,y+26,v.color);
  label(v.title,145,y+23,22,paper,850);
  for(let j=0;j<v.prices.length;j++)rect(146+j*34,y+40,29,5,j<l?v.color:'#555f86',2);
  label(v.value(l),393,y+27,20,v.color,800,'right');
  rect(423,y+6,143,41,price==null?'#1f464d':'#141b39',12);
  label(!canLearn(v)?v.book+'장':price==null?'완료':price+' SP',495,y+27,20,price==null?mint:price<=balance()?gold:'#b2b9d4',850,'center')
 }
 const v=lessons[lessonIndex],l=levels[v.id],cost=v.prices[l],can=canLearn(v)&&balance()>=cost;
 rect(616,144,593,465,'#111937',22);outline(616,144,593,465,22,'#c3bef94a',1);skillPortrait(v);
 label(v.key+'    /    '+(l===v.prices.length?'MAX':v.id==='volley'?(l?'강화 '+(l-1)+' / 2':'미습득'):v.prices.length===1?'미습득':'Lv. '+(l+1)),649,364,18,v.color,900);
 label((v.id==='cool'?'최소 ':v.prices.length===1?'':'최대 ')+v.value(v.prices.length),1174,364,18,v.color,800,'right');
 v.desc.forEach((s,j)=>label(s,649,404+32*j,21,paper,700));
 if(shopNote)label(shopNote,650,505,18,shopSuccess?mint:'#ffb3bc',800);
 rect(checkout.x,checkout.y,checkout.w,checkout.h,can?gold:'#2d365c',16);
 const title=!canLearn(v)?v.book+'장에서 해금':cost==null?'최고 단계':can?(v.prices.length===1||v.id==='volley'&&!l?'기술 배우기':'강화하기')+'      '+cost+' SP':'SP 부족   ·   '+(cost-balance())+' SP 더 필요';
 label(title,912,567,24,can?ink:cost==null?mint:'#ccd1ea',900,'center');
 if(beforeLesson){
  const b=startLessonButton;
  label(spentSP(levels)?'구매한 스킬은 첫 수업부터 적용돼요.':'지금 스킬을 사거나 SP를 아껴 뒀다가 나중에 써도 돼요.',64,649,21,paper,800);
  label('↑ ↓  선택       ENTER  구매       ESC  첫 수업 시작',64,685,17,'#b9c7ef',700);
  primary(b.x,b.y,b.w,'첫 수업 시작');return
 }
 line(62,633,1209,633,'#ffffff2e',1);
 label('시작 3 SP    ·    각 챕터를 처음 클리어하면 +3 SP',64,670,18,'#ccd5ff',700);
 label('↑ ↓ 선택      ENTER 구매      ESC 닫기',1207,670,17,mint,750,'right')
}
function skillMenu(){
 for(const [x,key,name,w] of [[62,'K','스킬 상점',227],[303,'T','장갑형 연습',270]]){
  rect(x,441,w,66,'#0e193be8',18);outline(x,441,w,66,18,'#9de4ff84',1.6);
  rect(x+14,455,38,38,key==='K'?gold:mint,10);label(key,x+33,475,20,ink,900,'center');
  label(name,x+67,475,22,paper,850)
 }
}
function shopBadge(){
 if(mode!=='play')return;
 const x=field?205:224,y=field?55:19;
 rect(x,y,173,39,'#0d1637f5',12);outline(x,y,173,39,12,'#ebce8177',1);
 label('K   상점   '+balance()+' SP',x+86,y+21,17,gold,850,'center')
}
function dashMeter(){
 key(255,174,'SHIFT','대시 '+hero.stock,'dash',hero.stock?'#98faff':'#9099bd');
 const w=(thumbPad?76:154)/maxDash(),barY=thumbPad?thumbGrid.dash[1]+18:692;
 for(let j=0;j<maxDash();j++){
  const x=(thumbPad?thumbGrid.dash[0]-36:265)+j*w;rect(x,barY,w-4,4,'#464d7d',2);
  const f=j<hero.stock?1:j===hero.stock?1-hero.dashCD/dashTicksToRefill():0;
  if(f)rect(x,barY,(w-4)*f,4,mint,2)
 }
}
function startDrill(){
 if(!drill)shopReturn=scene;
 drill=true;message=null;field=true;screenMap=false;restoreT=gateT=fade=0;
 reset();Object.assign(hero,{x:3730,y:500,floor:8,coyote:0,buffer:0,link:null});
 cam={x:ROOM.camX,y:ROOM.camY,base:500,lead:0};resetFoes();
 for(const m of foes){m.hp=0;if(m.id===3||m.id===5||m.id===7){
  // The first practice target must be reachable from the ground with X alone.
  if(m.id===3)m.y=m.baseY=decks[m.floor].y-63;
  const budget=13+beats.slice(2,maxHits()+1).reduce((n,b)=>n+b.damage,0);
  m.hp=m.full=levels.volley>=2?Math.min(budget,130):60;m.armored=true;m.delay=1.8+(m.id-3)*.46;
 }}
 locked=true;mode='play';setScene('game');say(levels.volley?'X '+maxHits()+'번  ·  Z 유지 시 한 적에 집중':'Z로 이동  ·  잡은 채 X로 타격',2.2)
}
function leaveDrill(){
 drill=false;clearMovement();locked=false;openT=0;spawn();setScene(shopReturn)
}
function drillEnd(){
 rect(0,0,1280,720,'#080e2bcf');star(640,217,46,gold,5);
 label('장갑형 3기 격파',640,328,51,paper,900,'center');
 label('장갑형 연습   ·   연습 전투에는 SP 보상이 없어요.',640,399,22,mint,750,'center');
 primary(357,477,265,'다시 연습   R',false);primary(654,477,265,'돌아가기   ↵')
}
