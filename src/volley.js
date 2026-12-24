// A grab owns one target. X events queue distinct strikes, never another Z.
const beats=[null,
 {name:'돌진 펀치',impact:.080,duration:.202,damage:20,color:'#80fff2',fx:'volley-flash',size:.81,speed:2.15},
 {name:'점프 무릎 차기',impact:.111,duration:.238,damage:22,color:'#ffca7a',fx:'volley-rise',size:1.12,speed:1.94},
 {name:'공중 회전 킥',impact:.236,duration:.365,damage:32,color:'#edabff',fx:'volley-wave',size:1.0,speed:1.92},
 {name:'섬광 올려차기',impact:.085,duration:.195,damage:24,color:'#87ffe7',fx:'volley-rise',size:1.12,speed:2.3},
 {name:'유성 직격',impact:.151,duration:.343,damage:40,color:'#ffe587',fx:'volley-wave',size:1.32,speed:2.1}
];
const beatWindow=.40;
const maxHits=()=>[1,3,4,5][levels.volley];
// An expired combo ends the attack sequence, not the Chapter 3 thumb hold.
// A new X after recovery starts from beat one and still obeys the shop cap.
function holdBetweenHits(g){
 return g.touchHeld&&underground&&rail.take&&!rail.boss&&!g.release&&g.m.hp>0
}
function orderHit(g){
 if(holdBetweenHits(g)&&g.stage&&g.requested===g.stage&&g.clock>=beats[g.stage].duration+beatWindow){
  g.requested=g.stage=0;g.clock=0
 }
 if(g.m.hp&&g.requested<maxHits())g.requested++
}
function volleyTick(h,g){
 if(g.stage===0||g.clock>=beats[g.stage].duration){
  if(holdBetweenHits(g)&&g.stage&&g.requested===g.stage&&!h.zQueue.length){
   g.clock=Math.min(g.clock+dt,beats[g.stage].duration+beatWindow);
   return
  }
  if(!g.m.hp||g.stage>=maxHits()||h.zQueue.length||g.stage&&g.requested===g.stage&&(g.release||g.clock>=beats[g.stage].duration+beatWindow)){
   if(g.stage){finishGrab();return}
  }
  if(g.requested>g.stage){g.stage++;g.clock=0;g.landed=false}
 }
 g.clock+=dt;
 const s=g.stage,b=beats[s],v=Math.min(1,g.clock/b.duration),a=Math.min(1,g.clock/b.impact);
 const m=g.m,dir=g.dir;
 const lift=s===3?54*sin(PI*a):s===2?18*sin(PI*v):0;
 h.x=m.x-dir*(s===1?48+12*sin(PI*2*v):s===2?35+8*cos(PI*2*v):45+20*sin(PI*a));
 h.y=m.y+(s===1?59:s===2?50:15)-lift;
 if(!g.landed&&g.clock>=b.impact){
  g.landed=true;h.beat=s;h.beatCaption=b.name;h.beatTime=.66;
  breakMob(m,'volley',s);
  combatLog.push(['strike',m.id,s,m.hp]);
  shake=Math.max(shake,[0,1.3,2.7,5.5,3.6,7.4][s]);
  hold=Math.max(hold,[0,.034,.046,.072,.042,.084][s]);
  strikeGlow(s,m.x,m.y,dir);
  if(!underground)h.ifr=Math.max(h.ifr,.20);
 }
}
function landSeries(h){h.grabs=h.zSeen=0;h.zQueue=[];h.afterRelease=false}
function bufferZ(){
 const h=hero;
 if(h.grabs+h.zQueue.length<maxChain())h.zQueue.push(signDir())
}

// X has one level cap across free, post-release and held-grab attacks.
// Only the held form stores an enemy. Free strikes test their own range.
function resetFree(h){
 h.freeNext=null;h.freeBuffer=0;h.afterRelease=false
}
function freeStrike(h,stage=1,requested=stage,style='normal'){
 const air=!h.ground;
 h.freeNext=null;h.freeBuffer=0;h.land=h.releasePose=0;
 h.dir=signDir()||h.dir;
 const kick=stage===1&&air;
 h.attack={stage,requested,style,t:0,kick,power:false,hit:false,
  duration:stage===1?(kick?.33:.23):beats[stage].duration};
 h.cd=h.attack.duration+.08;
 if(field)combatLog.push(['freeX',style,stage])
}
function addFreeX(h){
 if(!levels.volley)return false;
 const a=h.attack;
 if(a&&!a.power){
  if(a.requested<maxHits())a.requested++;
  return true
 }
 if(!a&&h.freeNext&&age<=h.freeNext.until){
  freeStrike(h,h.freeNext.stage,h.freeNext.stage,h.freeNext.style);return true
 }
 return false
}
function finishFree(h,a){
 if(!a.stage||!levels.volley||a.stage>=maxHits()){h.attack=null;return}
 if(a.requested>a.stage){freeStrike(h,a.stage+1,a.requested,a.style);h.attack.linked=true;return}
 h.freeNext={stage:a.stage+1,until:age+beatWindow,style:a.style};
 h.attack=null
}
function fieldFreeInput(h){
 h.zQueue=[];
 if(h.releasePose>.06){
  h.freeBuffer=Math.min(maxHits(),(h.freeBuffer||0)+1);return
 }
 if(addFreeX(h)||h.attack||h.cd>0)return;
 if(h.dash)endDash();
 freeStrike(h,1,1,h.afterRelease&&!h.ground?'release':'normal')
}
function tickFree(h){
 if(h.freeBuffer&&h.releasePose<=.06&&!h.hurt&&!h.grab&&!h.link){
  freeStrike(h,1,h.freeBuffer,'release')
 }
 const a=h.attack;
 if(a&&(a.t+=dt)>a.duration)finishFree(h,a)
}
function freeImpact(h,a,x,y){
 const b=beats[a.stage],scale=field?1:1.45;
 h.beat=a.stage;h.beatTime=.52;
 h.beatCaption=a.stage===1?(a.kick?'공중 킥':'잽'):b.name;
 strikeGlow(a.stage,x,y,h.dir,scale,a.kick);
 shake=Math.max(shake,[0,1.3,2.7,5.5,3.6,7.4][a.stage]);
 hold=Math.max(hold,[0,.034,.046,.072,.042,.084][a.stage])
}
function freeContact(a){
 const at=a.stage===1?.06:beats[a.stage].impact;
 return !a.hit&&a.t>=at&&a.t<=at+.115
}
function freeDamage(a){return a.stage===1?(a.kick?23:13):beats[a.stage].damage}

// One visual event per confirmed contact. Its age follows the combat clock.
// Legacy event IDs remain compatible with replay and move diagnostics.
function strikeGlow(beat,x,y,dir,scale=1,kick=false,powered=false){
 if(beat)globalThis.starAudio?.cue(powered?'star':['','jab','knee','turn','drive','finish'][beat]);
 const name=beat===0?'hit-spark':beats[beat].fx;
 const life=[.095,.245,.31,.48,.32,.55][beat],meta=effectInfo[name];
 emit(name,x,y,scale,dir,meta.frames/meta.fps/life);
 Object.assign(fx.at(-1),{prism:true,beat,kick,life,at:time})
}
