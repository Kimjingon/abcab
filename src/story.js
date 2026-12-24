// Chapter 01. The field and boss retain their native 120 Hz simulation.
const cast={
 s:['선민','연수 강사','expressions/sunmin-v3','#ffdf91'],
 y:['영우','연수 강사','expressions/youngwoo-v3','#86edff'],
 w:['원이','오늘의 연수생','expressions/woni-v2','#ffb7dc'],
 ram:['돌진형','통제 데크','villains','#ffb870'],
 f:['FOCUS','촬영 드론','drone','#ff89ab']
};
const storyKey='starline.ch01.plus.story.v1';
let confirmFromMap=false;let clock=0,scene='title',lineNo=0,elapsed=0,branch=0,selected=0,progress='',lines=[],message=null;
let practiceX=166,travel=0,dir=1,still=0,walkKeys={},didPass=false,entry=0,radioSeen=new Set();
let seat=0,review=0,round=0,mistakes=0,garageDone=false;
function remember(stage){
 progress=stage;
 try{localStorage.setItem(storyKey,JSON.stringify({stage,branch,seat,review,round,mistakes,garageDone,didPass}))}catch{saveOK=false}
}
function loadStory(){
 try{const m=JSON.parse(localStorage.getItem(storyKey)||'{}');
 if(['intro','practice','theft','field','garage','signal','gateOpen','boss','ending','done'].includes(m.stage)){progress=m.stage;branch=+(m.branch===1);seat=+(m.seat===1);review=+(m.review===1);garageDone=!!m.garageDone;didPass=!!m.didPass;round=clamp(m.round|0,0,2);mistakes=Math.max(0,m.mistakes|0)}}catch{saveOK=false}
 if(progress==='done')rewardChapter(1);
 setScene('title')
}
function setScene(s){
 scene=s;elapsed=0;if(s==='title'&&typeof currentBook==='function'){jacketIndex=currentBook();browseMusic=false}lineNo=0;selected=0;walkKeys={};clearMovement();
 if(s==='intro')lines=prologue.slice();
 if(s==='theft')lines=stolen();
 if(s==='garage')lines=inGarage();
 if(s==='signal')startSignal();
 if(s==='gateOpen')lines=afterSignal();
 if(s==='bossTalk')lines=bossLines();
 if(s==='ending')lines=epilogue();
 if(s==='practice'){practiceX=166;travel=still=0;dir=1;didPass=false}
 if(s!=='game')mode='chapter';
 sync()
}
function startNew(resetSkills=true,destination='actOpening'){
 underground=false;bariSlot=takeSlot=null;rail=null;
 if(resetSkills)clearProgression();
 radioSeen.clear();message=null;seat=branch=round=review=mistakes=0;garageDone=didPass=false;checkpoint=found=cleared=0;writeSave();remember('');spawn();setScene(destination)
}
function continueStory(){
 if(completedChapters>=2)return enterTake();
 if(completedChapters>0)return enterBari();
 if(!progress)return startNew(false);
 if(['intro','practice','theft','garage','signal','gateOpen'].includes(progress))return setScene(progress);
 if(progress==='done'||progress==='ending')return setScene('ending');
 if(progress==='boss'){reset();field=false;fade=0;return setScene('bossTalk')}
 startField()
}
function startField(){
 spawn();mode='play';setScene('game');remember('field');entry=0;
 radio('start','s',checkpoint?'저장한 곳부터 다시 가자.':'오른쪽으로 가 봐. 카메라에 표적이 뜰 거야.',3.3)
}
function radio(id,who,text,d=2.6){
 if(radioSeen.has(id))return;
 radioSeen.add(id);message={who,text,remaining:d}
}
function beginCombat(){startBossIntro('focus');mode='play';fade=.32;setScene('game');message=null;say('Z 연결 → X 킥',2.0)}
function finishLines(){
 if(scene==='takeOpen')return playBari();
 if(scene==='takeOutro'){firstClear=!rail.replay&&rewardChapter(3);takeSlot=null;writeSave();return setScene('clear3')}
 if(scene==="arrival")return playBari();
 if(scene==="recording")return finishBari();
 if(scene==='intro'){remember('practice');setScene('practice')}
 else if(scene==='theft')startField();
 else if(scene==='garage'){remember('signal');setScene('signal')}
 else if(scene==='gateOpen'){
   garageDone=true;mode='play';setScene('game');message=null;remember('field');
   radio('park','w','입체 주차장 위로! 오른쪽 발판부터 밟아 보자.')
 }
 else if(scene==='bossTalk')beginCombat();
 else if(scene==='ending'){firstClear=rewardChapter(1);remember('done');setScene('clear')}
}
function choosing(){return ['intro','ending'].includes(scene)&&lines[lineNo]?.[3]}
function advance(opt=selected){
 if(scene==='recording'&&lineNo===0&&rail.exit&&!rail.exit.arrived)return;
 globalThis.starAudio?.cue(choosing()||scene==='title'?'ok':'tap');
 if(scene==='title'){continueStory();return}
 if(scene==='clear')return enterBari();
 if(scene==='clear2')return enterTake();
 if(scene==='clear3')return exitBari();
 if(scene==='confirm'){if(opt===1){confirmFromMap=false;startNew(true,'title');openShop('firstLesson')}else if(confirmFromMap){screenMap=true;mode='map';setScene('game')}else setScene('title');return}
 if(scene==='practice'||scene==='game')return;
 const choice=choosing();
 if(choice){
  if(choice==='seat'){seat=+!!opt;lines.push(...afterSeat())}
  if(choice==='guest'){branch=+!!opt;lines.push(...branches[branch],...lesson)}
  if(choice==='review'){review=+!!opt;lines.push(...afterReview())}
  selected=0
 }
 if(++lineNo===lines.length)finishLines();else{elapsed=0;sync()}
}
function practiceDirection(){
 const d=Number(!!walkKeys.right)-Number(!!walkKeys.left);
 return (d>0&&practiceX>=1180)||(d<0&&practiceX<=70)?0:d
}
function practiceKey(key,down){if(scene==='practice')walkKeys[key]=down}
function chapterTick(){
 if(globalThis.document?.getElementById?.("exitBox")?.open)return;
 if(shopOpen||mode==='drillDone')return;
 clock+=dt;elapsed+=dt;
 if(scene==='opening'||scene==='actOpening'){if(elapsed>=(scene==='opening'?memberReel:openingDuration)-1e-6)endReel();return}
 if(scene==='recording'&&lineNo===0&&rail.exit){walkToStudio();return}
 if(scene==='signal'){tickSignal();return}
 if(scene==='practice'){
  const dx=practiceDirection();
  const pace=keys.stick?.running?MOVE.run:255;
  let x=clamp(practiceX+dx*pace*dt,70,1180);
  travel+=Math.abs(x-practiceX);practiceX=x;if(dx)dir=dx;
  still=!dx&&x>=725&&x<=874?still+dt:0;
  if(x>874)didPass=true;
  if(still>=.6){remember('theft');setScene('theft')}
  return
 }
 if(scene!=='game')return;
 if(underground){step();return}
 const before=field;step();
 if(before&&!field){remember('boss');fade=0;setScene('bossTalk');return}
 if(mode==='won'){remember('ending');setScene('ending');return}
 if(mode!=='play'||drill)return;
 if(message)message.remaining-=dt;
 if(!field)return;
 // Let the feet and the landing effect settle in the field before changing scenes.
 if(!garageDone&&checkpoint===2&&hero.floor===points[2][1]&&hero.ground&&
    !hero.link&&!hero.grab&&!hero.dash&&!hero.hurt&&!hero.attack&&!restoreT){
  if(!hero.garageTicks){
   clearMovement();hero.buffer=0;hero.garageTicks=36;
  }else if(--hero.garageTicks===0){
   remember('garage');setScene('garage')
  }
  return
 }
 hero.garageTicks=0;
 entry+=dt;
 if(locked)message=null;
 else if(hero.floor===1)radio('overpass',lead(),seat?'오른쪽! 점프해! 대시해!':'설명 줄일게. 오른쪽 위로 점프하고 대시!');
 else if(hero.floor===2)radio('bridge','s','길이 끊겨도 괜찮아. 별이 파랗게 빛나면 Z!');
 else if(hero.floor===3)radio('park','w','주차장이네. 경사로를 따라 위로 올라갈게요.');
 else if(hero.floor===6)radio('fork',quiet(),'나 한마디만! 왼쪽에 별 조각! 옥상은 오른쪽!');
 else if(hero.floor===10)radio('roof','s','다 왔다. 별을 타고 방송국으로 건너가!');
 else if(hero.floor===11)radio('last','w','저기 보여요. 제 별을 아직도 달고 있어요!')
}
