// A modal owns all input until dismissed. No checkpoint is written by this menu.
const exitBox=$('exitBox'),soundGate=$('startGate');
let awaitingStart=false;
function beginReel(){
 if(!awaitingStart)return;
 awaitingStart=false;soundGate.hidden=true;previous=undefined;carry=0;
 starAudio.wake()
}
function primeSound(){
 starAudio.wake();
 if(!ac||ac.state==='running')return;
 awaitingStart=true;
 const state=()=>{if(ac.state==='running'&&awaitingStart&&!soundGate.matches(':active'))beginReel()};
 ac.addEventListener('statechange',state);
 // Permit an ordinary asynchronous autoplay start without flashing the button.
 setTimeout(()=>{if(awaitingStart&&ac.state!=='running')soundGate.hidden=false;else state()},180)
}
soundGate.onclick=beginReel;

function askHome(){
 if(!loaded||exitBox.open||scene==='opening'||scene==='title'&&!shopOpen)return;
 clearMovement();walkKeys={};openingPointer=null;
 $('exitInfo').textContent=drill?'연습을 끝내고 홈으로 돌아가요. 본편 진행은 그대로예요.':saveOK?'구매한 스킬은 유지돼요. 이어하기는 마지막 저장 지점에서 시작해요.':'저장 공간을 사용할 수 없어요. 이 창을 닫으면 진행이 사라질 수 있어요.';
 exitBox.showModal();$('stay').focus();starAudio.cue('menuIn');starAudio.tick()
}
function dismissHome(leave){
 if(!exitBox.open)return;
 exitBox.close();previous=undefined;carry=0;
 clearMovement();walkKeys={};openingPointer=null;
 if(leave){
  shopOpen=beforeLesson=drill=underground=screenMap=confirmFromMap=false;
  rail=null;message=null;gateT=restoreT=0;locked=false;openT=0;
  spawn();setScene('title')
 }else{if(hero.grab&&!hero.grab.release)hero.grab.release=true;starAudio.cue('menuOut')}
 starAudio.tick();if(document.activeElement?.tagName==='BUTTON')document.activeElement.blur()
}
$('stay').onclick=()=>dismissHome(false);$('leave').onclick=()=>dismissHome(true);
exitBox.oncancel=e=>{e.preventDefault();dismissHome(false)};
document.addEventListener('keydown',e=>{
 if(!loaded||e.altKey||e.ctrlKey||e.metaKey)return;
 if(awaitingStart){
  e.stopImmediatePropagation();e.preventDefault();
  if(!e.repeat&&['Enter','NumpadEnter','Space'].includes(e.code))beginReel();return
 }
 if(exitBox.open){
  e.stopImmediatePropagation();
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)dismissHome(false)}
  else if(['ArrowRight','ArrowLeft'].includes(e.code)){e.preventDefault();$(e.code==='ArrowRight'?'leave':'stay').focus()}
  else if(e.code==='Enter'||e.code==='Space'){e.preventDefault();if(!e.repeat)dismissHome(document.activeElement===$('leave'))}
  else if(e.code!=='Tab')e.preventDefault();
  return
 }
 if(e.code==='Escape'&&!shopOpen&&!screenMap&&['game','practice','signal'].includes(scene)){
  e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)askHome();return
 }
 if(!e.repeat)starAudio.wake()
},true);
for(const event of ['pointerdown','pointerup','touchend'])document.addEventListener(event,()=>{
 if(loaded&&!awaitingStart&&!exitBox.open&&ac?.state!=='running')starAudio.wake()
},{capture:true,passive:true});
document.addEventListener('visibilitychange',starAudio.hidden);
window.addEventListener('pagehide',()=>{if(ac)ac.suspend().catch(()=>{})});
window.addEventListener('pageshow',()=>{if(ac)starAudio.wake()});
