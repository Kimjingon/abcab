// Story chapters grant SP once. The drill never unlocks a story chapter.
const lessons=[
 {id:'chain',title:'최대 연속 Z',key:'Z',color:'#79f4e1',prices:[2,3,4],value:l=>2+l+'회',desc:['착지하기 전까지 적을 연속으로 잡아요.','한 번 맞힌 적은 착지 후 다시 잡아요.','이동용 별 연결은 횟수를 쓰지 않아요.']},
 {id:'dash',title:'연속 대시',key:'SHIFT',color:'#94ceff',prices:[3,4],value:l=>1+l+'회',desc:['대시가 끝날 때 다시 누르면 이어서 질주해요.','대시 쿨타임마다 한 칸씩 충전돼요.','적을 처치하면 전부 충전돼요.']},
 {id:'jump',title:'더블 점프',key:'SPACE',color:'#c7acff',prices:[3],value:l=>l?'습득':'잠김',desc:['적을 처치하지 않아도 공중에서 한 번 더','뛸 수 있어요. 착지하거나 적을 처치하면','공중 점프가 다시 충전돼요.']},
 {id:'power',title:'기본 공격력',key:'ATK',color:'#ffad88',prices:[2,3,4],value:l=>String(13+3*l),desc:['기본 공격과 공중 킥, 반동 킥의 피해가','단계마다 3씩 늘어요. 보스에게 쓰는','별궤도 킥도 함께 강해져요.']},
 {id:'speed',title:'이동 속도',key:'SPD',color:'#ffe095',prices:[2,3,4],value:l=>100+5*l+'%',desc:['걷기와 달리기가 단계마다 5%씩 빨라져요.','대시 거리와 별 연결 속도는 그대로라','발판을 건널 때도 같은 감각을 유지해요.']},
 {id:'hp',title:'최대 체력',key:'HP',color:'#ff99b7',prices:[2,3,4],value:l=>String(6+l),desc:['최대 체력이 한 칸 늘어요.','구매한 순간에도 체력 한 칸을 채워요.','부활하면 새 최대치까지 회복해요.']},
 {id:'cool',title:'대시 쿨타임',key:'SHIFT',color:'#85ddff',prices:[2,3,4],value:l=>(.65-.1*l).toFixed(2)+'초',desc:['대시 한 칸의 충전 시간을 단계마다','0.1초씩 줄여요. 최대 강화 시 0.35초에','한 칸씩 충전돼요.']}, 
 {id:'volley',title:'별빛 연타',key:'X / Z + X',book:1,color:'#ffbc82',prices:[3,3,3],value:l=>[1,3,4,5][l]+'타',desc:['X 연타  ·  1타 → 3타 → 4타 → 5타','Z를 놓고 X 연타  ·  반동 후 공중 공격','Z를 잡고 X 연타  ·  한 적을 집중 공격']},
 {id:'reach',title:'Z 사거리 증가',key:'Z',color:'#8df6ff',prices:[2,3],value:l=>100+15*l+'%',desc:['적과 이동용 별을 더 멀리서 잡아요.','강화할 때마다 사거리가 15%씩 늘어요.','연속 횟수와 보스전 별은 그대로예요.']}
];
const reachFactor=()=>1+.15*(levels.reach||0);
const dashTicksToRefill=()=>MOVE.cooldown-12*levels.cool;
const blankLevels=()=>Object.fromEntries(lessons.map(v=>[v.id,0]));
let levels=blankLevels(),drill=false;
const bits=n=>n.toString(2).split('1').length-1;
const CHAPTERS_PER_BOOK=3;
const bookForChapter=n=>Math.floor((n-1)/CHAPTERS_PER_BOOK)+1;
const canLearn=v=>!!v&&(v.book||1)<=bookForChapter(Math.min(releasedChapters,completedChapters+1));
const START_SP=3, SP_PER_CHAPTER=3, releasedChapters=3;
let completedChapters=0,priorSpend=0,firstClear=false;
const earnedSP=()=>START_SP+completedChapters*SP_PER_CHAPTER;
function rewardChapter(n){
 if(drill||!Number.isInteger(n)||n!==completedChapters+1||n>releasedChapters)return false;
 completedChapters=n;writeSave();return true
}
function clearProgression(){completedChapters=priorSpend=0;firstClear=false;levels=blankLevels()}
const spentSP=ls=>lessons.reduce((sum,v)=>sum+v.prices.slice(0,ls[v.id]).reduce((a,b)=>a+b,0),0);
const balance=()=>Math.max(0,earnedSP()-Math.max(0,spentSP(levels)-priorSpend));
function loadLevels(raw,record=null){
 const ls=blankLevels();
 for(const v of lessons)if(Number.isInteger(raw?.[v.id]))ls[v.id]=clamp(raw[v.id],0,v.prices.length);
 // Keep valid purchases from the old 16 SP file. No unspent kill or shard bonuses carry over.
 const cost=spentSP(ls),oldLimit=bits(cleared)+bits(found);
 const eligible=record===undefined||record===null;
 const offset=eligible&&!ls.volley?Math.max(0,cost-START_SP):record?.priorSpend;
 priorSpend=Number.isInteger(offset)&&offset>=0&&offset<=Math.min(oldLimit,Math.max(0,cost-START_SP))?offset:0;
 levels=cost<=earnedSP()+priorSpend?ls:blankLevels();
 if(cost>earnedSP()+priorSpend)priorSpend=0
}
const maxHealth=()=>6+levels.hp, maxDash=()=>1+levels.dash, maxChain=()=>2+levels.chain;
const speedFactor=()=>1+levels.speed*.05, attackValue=base=>base+levels.power*3;
function buyLesson(i){
 const v=lessons[i],price=v?.prices[levels[v?.id]];
 if(!canLearn(v)||price==null||balance()<price)return false;
 levels[v.id]++;
 if(v.id==='hp')hero.hp=Math.min(hero.hp+1,maxHealth());
 if(v.id==='dash')hero.stock++;
 if(v.id==='jump')hero.airJump=true;
 if(v.id==='cool'&&hero.dashCD)hero.dashCD=Math.ceil(hero.dashCD*dashTicksToRefill()/(dashTicksToRefill()+12));
 writeSave();return true
}
function chargeDash(h){h.stock=maxDash();h.dashCD=0;h.pendingDash=0}
function spendDash(h){
 if(!h.stock||h.dash)return false;
 h.stock--;if(!h.dashCD)h.dashCD=dashTicksToRefill();
 h.pendingDash=0;return true
}
function updateDash(h){
 if(h.dashCD&&!--h.dashCD){h.stock=Math.min(maxDash(),h.stock+1);if(h.stock<maxDash())h.dashCD=dashTicksToRefill()}
 if(h.pendingDash){
  h.pendingDash--;
  if(!h.dash&&h.stock&&!h.hurt&&!h.attack&&!h.link&&!h.grab){
   h.pendingDash=0;startDash(h)
  }
 }
}
function startDash(h){
 if(h.dash){if(h.stock)h.pendingDash=h.dash+1;return}
 if(!spendDash(h))return;
 globalThis.starAudio?.cue('dash');
 if(!field)detach();
 h.dashDir=h.dir=signDir()||h.dir;h.dash=MOVE.dashTicks;
 h.vy=h.vx=h.land=h.tapDir=0;
 if(h.ground)emit('heavy-landing',h.x-14*h.dir,h.y,field?.66:.95,-h.dir,1.7)
}
