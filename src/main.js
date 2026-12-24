const control={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyZ:'hook',KeyX:'hit',ShiftLeft:'dash',ShiftRight:'dash'};
const playButtons=['left','right','jump','hit','hook','dash'];
const overlay=document.createElement('button');overlay.id='dialog';overlay.style.cssText='inset:0;width:100%;height:100%;z-index:2';cv.parentElement.appendChild(overlay);
function sync(){

 const shopBtn=$('shop');
 if(scene==='game'&&underground&&rail.finish){
  for(const id of [...playButtons,'shop','pause','map','again','restart'])$(id).hidden=true;
  overlay.hidden=true;return
 }
 shopBtn.hidden=shopOpen||scene!=='game'||mode!=='play';
 shopBtn.style.top=field?'7%':'2%';shopBtn.style.left=field?'15.8%':'17%';
 if(shopOpen||mode==='drillDone'){
  for(const id of [...playButtons,'pause','map','again','restart'])$(id).hidden=true;
  overlay.hidden=false;overlay.setAttribute('aria-label',shopOpen?(beforeLesson?'첫 수업 준비. 위아래로 선택, 엔터로 구매, Esc로 첫 수업 시작':'스킬 상점. 위아래로 선택, 엔터로 구매, Esc로 닫기'):'연습 완료. 엔터로 복귀');return
 }
 $('again').setAttribute('aria-label',underground?'타이틀로':'처음부터');
 $('map').setAttribute('aria-label',drill?'연습 종료':'경로 지도 열기 또는 닫기');
 let game=scene==='game',training=scene==='practice';
 for(const k of playButtons)$(k).hidden=thumbPad&&k==='right'||!(game&&mode==='play'||training&&['left','right'].includes(k));
 $('restart').hidden=!game||!['pause','lost','won'].includes(mode);
 $('map').hidden=!game||!field||mode==='pause';$('again').hidden=!game||!screenMap;
 $('pause').hidden=!game||screenMap;
 overlay.hidden=game||training;
 overlay.setAttribute('aria-label',isReel()?'오프닝 건너뛰기':scene==='title'?('시작 또는 이어하기. 좌우로 장 미리보기. '+jacketTitle(jacketIndex)+' '+jackets[jacketIndex][0]):scene==='clear'?'2챕터 시작':scene==='clear2'?'3챕터 시작':scene==='clear3'?'타이틀로':scene==='signal'?'깜빡이 따라 하기. 왼쪽, 양쪽, 오른쪽':choosing()?questions[choosing()].join(' 또는 '):scene==='confirm'?'다시 시작 확인':(lines[lineNo]||[]).slice(1).join(' '));
}
$('shop').onclick=openShop;$('map').onclick=()=>drill?leaveDrill():mapToggle();$('again').onclick=()=>{if(underground)return exitBari();confirmFromMap=true;screenMap=false;setScene('confirm')};
function resume(){snd();if(mode==='map'){mapToggle();return}if(mode==='lost'){reset();say('Z 연결 → X 킥',2)}mode='play';sync()}
function pause(){if(mode==='play'){mode='pause';clearMovement();sync()}else if(mode==='pause')resume()}
$('pause').onclick=()=>mode==='play'?askHome():resume();$('restart').onclick=resume;
// Keep touch ownership local to the target. Never latch a keyboard key
// or take ownership of the bosses' timed rides.
function tapGrab(stamp){
 if(mode!=='play'&&mode!=='ready'||introLocked()||hero.garageTicks||keys.hook)return;
 if(!field){
  if(hero.touchRope){detach();return}
  if(hero.rope)return;
  input('hook',true,stamp);
  if(hero.rope)hero.touchRope=true;
  keys.hook=false;
  return
 }
 const l=hero.link;
 if(l?.touchHeld&&l.hang&&l.i!==0){dropTakeStar(hero);return}
 const g=hero.grab;
 if(g?.touchHeld){g.touchHeld=false;releaseEnemy();return}
 if(g)return;
 input('hook',true,stamp);
 if(hero.grab){hero.grab.touchHeld=true;keys.hook=false}
 else{
  if(hero.link?.rt&&!rail.boss&&!hero.link.kick)hero.link.touchHeld=true;
  input('hook',false)
 }
}
// One captured finger can slide through neutral and reverse. Up and down
// NEVER synthesize a jump. A second touch is always free to use the action pad.
function bindStick(b){
 b.setAttribute('aria-label','조이스틱을 살짝 밀면 걷기, 끝까지 밀면 달리기. 위는 Z 조준. 아래로 밀고 점프하면 아래층으로 이동');
 let finger=null,owner=null,dir=0;
 function steer(next,stamp){
  if(dir===next)return;
  const send=(d,v)=>{const k=d<0?'left':'right';if(scene==='practice')practiceKey(k,v);else input(k,v,stamp)};
  if(dir)send(dir,false);
  dir=next;if(dir)send(dir,true)
 }
 function move(e){
  if(e.pointerId!==finger||keys!==owner)return;
  const rect=b.getBoundingClientRect();
  const x=(e.clientX-rect.left-rect.width/2)*2/rect.width,y=(e.clientY-rect.top-rect.height/2)*2/rect.height;
  const length=Math.hypot(x,y),active=length>(keys.stick ? .14 : .21);
  const a=active?{x:x/length,y:y/length,travel:Math.min(1,length/.68)}:null;
  const next=a&&Math.abs(a.x)>(dir ? .32 : .42)?Math.sign(a.x):0;
  // Two thresholds avoid gait flicker at the rim. Never use tap history
  // for the stick. Vertical aim alone cannot trigger movement or a jump.
  const continuing=next===dir&&keys.stick?.running;
  if(a)a.running=!!next&&Math.abs(a.x)>=.5&&length>=(continuing ? .52 : .65);
  keys.stick=a;
  steer(next,e.timeStamp/1000);
  if(scene==='game'&&dir&&signDir()===dir)hero.runDir=a.running?dir:0;
 }
 b.onpointerdown=e=>{
  e.preventDefault();
  if(finger!==null||scene==='game'&&(introLocked()||hero.garageTicks))return;
  finger=e.pointerId;owner=keys;b.setPointerCapture(finger);move(e)
 };
 b.onpointermove=move;
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
  if(finger!==e.pointerId)return;
  if(keys===owner){keys.stick=null;steer(0,e.timeStamp/1000)}
  dir=0;finger=owner=null
 }
}
for(const id of playButtons){
 const b=$(id);
 if(thumbPad){
  if(id==='right'){b.hidden=true;continue}
  const [x,y,w,h]=thumbGrid[id];
  b.style.left=(x-w/2)/12.8+'%';b.style.width=w/12.8+'%';
  b.style.height=h/7.2+'%';b.style.bottom=(720-y-h/2)/7.2+'%';
  if(id==='left'){bindStick(b);continue}
  // Overlap only the 1% seam so fractional CSS pixels cannot swallow a tap.
  b.style.clipPath='polygon(50% -1%,101% 50%,50% 101%,-1% 50%)';
  b.style.webkitClipPath=b.style.clipPath;
  if(id==='hook')b.setAttribute('aria-label','Z 별 타기 또는 적 잡기. 다시 탭하면 놓기')
 }
 let finger=null;
 b.onpointerdown=e=>{
  e.preventDefault();if(finger!==null)return;
  finger=e.pointerId;b.setPointerCapture(finger);
  if(scene==='practice'){practiceKey(id,true);return}
  snd();
  if(id==='hook'&&thumbPad){tapGrab(e.timeStamp/1000);return}
  input(id,true,e.timeStamp/1000)
 };
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
  if(finger!==e.pointerId)return;
  finger=null;
  if(scene==='practice')practiceKey(id,false);
  else if(scene==='game'&&keys[id])input(id,false)
 }
}
function skip(){
 const target=lines.findIndex((line,i)=>i>lineNo&&line[3]);
 if(target>=0){lineNo=target;selected=0;elapsed=0;sync();return}
 if(!choosing())finishLines()
}
let openingPointer=null;
overlay.onpointerdown=e=>{openingPointer=isReel()?e.pointerId:null};
overlay.onpointercancel=()=>{openingPointer=null};
overlay.onclick=e=>{
 const wasOpening=openingPointer!==null;openingPointer=null;
 if(wasOpening&&!isReel())return;
 const box=cv.getBoundingClientRect(),x=(e.clientX-box.left)*1280/box.width,y=(e.clientY-box.top)*720/box.height;
 if(!loaded)return;
 if(isReel())return endReel();
 if(shopOpen)return shopTap(x,y);
 if(mode==='drillDone'){if(y>462&&y<566&&x>=348&&x<=934)(x<640?startDrill:leaveDrill)();return}

 if(scene==='clear'&&y>651)return setScene('title');
 if(scene==='clear2'||scene==='clear3'){if(y>530&&y<630){if(x<628)(scene==='clear2'?enterBari:enterTake)();else advance()}else if(y>649)exitBari();return}

 if(scene==='clear'&&y>=570&&y<666){if(x>=814&&x<=1130)return startDrill();if(x>=167&&x<=460)return openShop()}
 if(scene==='signal'){signalTap(x,y);return}
 if(scene==='title'){
  if(e.detail!==0&&x>=635){
   if(y>=574&&y<=680){
    if(x<750)return chooseJacket(-1);
    if(x>1116)return chooseJacket(1);
    if(y>=614&&Math.abs(x-932)<132)return chooseJacket(Math.round((x-932)/24)+5-jacketIndex)
   }
   if(y>=75&&y<=557&&x<=1213)return chooseJacket(1);
   return
  }
  if(y>=441&&y<=507&&x>=62&&x<=573){if(x<=289)return openShop();if(x>=303)return startDrill();return}
  if((progress||spentSP(levels))&&inside(x,y,{x:365,y:590,w:232,h:66})){confirmFromMap=false;setScene('confirm');return}
  if(progress==='done'&&inside(x,y,{x:62,y:590,w:284,h:66}))return setScene('ending');
  if(e.detail===0||inside(x,y,{x:62,y:350,w:511,h:77})||(!progress&&!spentSP(levels)))advance();
  return
 }
 if(scene==='confirm'){
  if(inside(x,y,{x:353,y:394,w:267,h:66}))advance(0);
  else if(inside(x,y,{x:659,y:394,w:267,h:66}))advance(1);
  return
 }
 if(scene==='clear'){advance();return}
 if(choosing()){if(x<585&&x>50&&y>=260&&y<420)advance(y<342?0:1);return}
 if(x>=1040&&y<95)skip();else advance()
};
document.onkeydown=e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||!loaded)return;
 if(scene==='game'&&underground&&rail.finish){e.preventDefault();return}
 if(isReel()){
  if(['Space','Enter','KeyZ','Escape'].includes(e.code)){e.preventDefault();if(!e.repeat)endReel()}
  return
 }
 if(shopOpen){e.preventDefault();if(!e.repeat)shopKey(e.code);return}
 if(mode==='drillDone'){e.preventDefault();if(!e.repeat){if(e.code==='KeyR')startDrill();else if(['Escape','Enter','KeyT'].includes(e.code))leaveDrill()}return}
 if(drill&&['KeyT','KeyQ','Escape'].includes(e.code)){e.preventDefault();if(!e.repeat)leaveDrill();return}
 if(e.code==='KeyK'){e.preventDefault();if(!e.repeat)openShop();return}
 if(e.code==='KeyT'&&['title','clear'].includes(scene)){e.preventDefault();if(!e.repeat)startDrill();return}
 if(scene==='clear3'&&e.code==='KeyR'){e.preventDefault();if(!e.repeat)enterTake();return}
 if(scene==='clear2'&&e.code==='KeyR'){e.preventDefault();if(!e.repeat)enterBari();return}
 if(scene==='clear'&&e.code==='Escape'){e.preventDefault();setScene('title');return}
 if((scene==='clear2'||scene==='clear3')&&e.code==='Escape'){e.preventDefault();exitBari();return}
 if(scene!=='game'){
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(!['Space','Enter','KeyZ','KeyR','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyA','KeyD','Digit1','Digit2','KeyN','Escape'].includes(e.code))return;
  e.preventDefault();if(e.repeat)return;
  if(scene==='signal'){signalKey(e.code);return}
  if(scene==='title'&&['ArrowRight','ArrowLeft'].includes(e.code)){chooseJacket(e.code==='ArrowRight'?1:-1);return}
  if(scene==='title'&&e.code==='Escape'){jacketIndex=currentBook();browseMusic=false;globalThis.starAudio?.cue('backPage');sync();return}
  if(scene==='title'&&(progress||spentSP(levels))&&e.code==='KeyN'){confirmFromMap=false;setScene('confirm');return}
  if(scene==='practice'){if(e.code==='KeyR')setScene('practice');else if(control[e.code])practiceKey(control[e.code],true);return}
  if(choosing()||scene==='confirm'){
   if(e.code==='Digit1'||e.code==='Digit2')advance(e.code==='Digit1'?0:1);
   else if(e.code.startsWith('Arrow'))selected=1-selected;
   else if(e.code==='Escape'&&scene==='confirm')advance(0);
   else if(['Enter','Space','KeyZ'].includes(e.code))advance();
  }else if(e.code==='Escape'&&scene!=='title'&&scene!=='clear')skip();
  else if(['Enter','Space','KeyZ'].includes(e.code))advance();
  return
 }
 if(e.code==='Tab'||e.code==='KeyQ'||(mode==='map'&&e.code==='Escape')){e.preventDefault();if(!e.repeat)mapToggle();return}
 if(!control[e.code]&&!['Escape','Enter','KeyP','KeyR'].includes(e.code))return;
 e.preventDefault();if(e.repeat)return;snd();
 if(e.code==='KeyR'){if(introLocked())return;if(underground&&screenMap)mapToggle();if(underground&&mode!=='play')return;if(field)spawn(true);else{reset();resume()}}else if(e.code==='Enter')resume();else if(e.code==='Escape'||e.code==='KeyP')pause();else input(control[e.code],true,e.timeStamp/1000)
};
document.onkeyup=e=>{if(shopOpen||!control[e.code])return;if(scene==='practice')practiceKey(control[e.code],false);else if(scene==='game')input(control[e.code],false)};
window.onblur=()=>{if(exitBox.open)return;walkKeys={};if(shopOpen)return;if(mode==='play'&&!(underground&&rail.finish))pause()};
let previous,carry=0;
function loop(t){
 if(awaitingStart||exitBox.open){previous=t;requestAnimationFrame(loop);return}
 let d=previous===undefined?0:clamp((t-previous)/1000,0,.08);previous=t;
 carry+=d;while(carry>=dt){chapterTick();carry-=dt}
 chapterRender();starAudio.tick();requestAnimationFrame(loop)
}
let loaded=false;
async function load(){
 const pending=Object.entries(images);
 let count=0;const total=pending.length;
 // Limit simultaneous decodes on mobile and give WebKit an onload fallback.
 async function decodeNext(){
  while(pending.length){
   const [k,uri]=pending.shift(),i=new Image();
   await new Promise((resolve,reject)=>{i.onload=resolve;i.onerror=()=>reject(Error(k));i.src=uri});
   art[k]=i;delete images[k];$('statusText').textContent='그림을 불러오는 중  '+(++count)+' / '+total
  }
 }
 await Promise.all([decodeNext(),decodeNext(),decodeNext()]);
 c.imageSmoothingQuality='high';readSave();spawn();loadStory();setScene('opening');chapterRender();
 loaded=true;primeSound();$('boot').hidden=true;cv.parentElement.style.visibility='visible';requestAnimationFrame(loop)
}
load().catch(bootError)
