// Act 1 / 02. Route 01 remains intact while this map owns the field.
const railNames=['지하 진입로','환승 통로','정비 선반','화물 승강장','전력 중계실','통제 데크','연습실 입구'];
const bariDecks=[[0,520,1210],[1320,480,3040],[4660,480,448],[5448,520,5292],
 [3090,345,810],[7560,381,245],[8075,381,265]]
 .map(([x,y,w],id)=>({x,y,w,id}));
const railStarts=[[200,0],[1420,1],[2420,1],[4150,1],[5690,3],[7360,3],[9540,3]];
const railStops=[{x:4510,phase:.32},{x:5278,phase:2.11}];
const motorX=10380,railEnd=10740;
const killedThrough=n=>(1<<n)-1;
const railTotal=killedThrough(18);
const railGates=[[1120,520,1],[2280,480,3],[3990,480,7],[7210,520,12],[9330,520,18]];
const passed=n=>(rail.mask&killedThrough(n))===killedThrough(n);
const railSpawns=[
 ['cam',768,436,0,60,0],['mic',1615,439,1,60,1],['cam',2040,354,1,60,1],
 ['cam',2790,390,1,72,2],['mic',3180,435,1,72,2],
 ['cam',3390,258,4,82,2],['cam',3770,284,4,82,2],
 ['mic',6030,470,3,82,4],['cam',6410,366,3,82,4],
 ['relay',6540,360,3,56,4],['relay',7000,360,3,56,4],['cam',6770,452,3,105,4],
 ['cam',7670,304,5,84,5],['cam',8190,304,6,84,5],
 ['mic',7900,475,3,84,5],['cam',8250,296,6,84,5],['cam',8590,383,3,84,5],
 ['ram',9020,467,3,180,5]
];
let rail=null,railDecks=bariDecks;
function railActive(m){
 if(rail.take)return takeActive(m);
 if(m.id===0)return true;
 if(m.id<3)return rail.entered;
 if(m.zone!==rail.cp)return false;
 if(m.id<5)return true;
 if(m.id<7)return passed(5);
 if(m.id<9)return true;
 if(m.id<12)return passed(9);
 if(m.id<14)return true;
 if(m.id<17)return passed(14);
 return passed(17)
}
function railProtected(m){
 if(rail.take&&m.id===11)return !!foes[10].hp;
 return (m.id===11&&!passed(11))||(m.kind==='ram'&&m.state!=='exposed')
}
function readBari(s){
 if(!s||!Number.isInteger(s.cp)||!Number.isInteger(s.mask)||s.mask<0||s.cp<0)return null;
 if(s.v===undefined){
  if(s.cp>3||s.mask>7||s.cp>0&&!(s.mask&1)||s.cp>=2&&s.mask!==7)return null;
  return {v:2,cp:Math.min(2,s.cp),mask:s.mask}
 }
 const need=[0,1,3,7,7,12,18],cap=[3,3,7,7,12,18,18];
 if(s.v!==2||s.cp>=need.length||s.mask>killedThrough(cap[s.cp]))return null;
 const lo=killedThrough(need[s.cp]);
 if((s.mask&lo)!==lo)return null;
 for(const [first,last] of [[1,3],[5,7],[9,11],[11,12],[14,17],[17,18]]){
  const before=killedThrough(first);
  if(s.mask& (killedThrough(last)^before) && (s.mask&before)!==before)return null
 }
 return {v:2,cp:s.cp,mask:s.mask}
}
function storeBari(){
 if(rail.replay)return;
 if(rail.take){takeSlot={cp:rail.cp,mask:rail.mask,bridge:rail.bridge};writeSave();return}
 bariSlot={v:2,cp:rail.cp,mask:rail.mask};writeSave()
}
function enterBari(){
 if(completedChapters<1)return;
 railDecks=bariDecks;const replay=completedChapters>=2;
 const resume=!replay&&bariSlot;
 rail={replay,cp:0,mask:0,...(resume||{}),seen:new Set(),falls:0};
 underground=true;message=null;screenMap=false;confirmFromMap=false;
 spawnBari(false);
 if(resume)return playBari();
 lines=arrivalLines;setScene('arrival')
}
function playBari(){mode='play';setScene('game');storeBari()}
function exitBari(){
 underground=false;screenMap=false;message=null;rail=null;spawn();setScene('title')
}
function finishBari(){
 firstClear=!rail.replay&&rewardChapter(2);
 bariSlot=null;writeSave()
 setScene('clear2')
}
function spawnBari(restore){
 if(rail.take)return spawnTake(restore);
 const [x,id]=railStarts[rail.cp],y=railDecks[id].y;
 reset();field=true;mode='play';restoreT=gateT=0;screenMap=false;fade=restore?.32:0;
 Object.assign(hero,{x,y,floor:id,buffer:0,coyote:0,link:null});
 resetFoes();locked=false;message=null;
 Object.assign(rail,{entered:rail.cp>=2,boss:false,exit:null,finish:0,radio:null,high:false,checkpointFlash:0});
 foes=railSpawns.map(([kind,x,y,floor,full,zone],id)=>({
  kind,x,baseY:y,y,floor,id,zone,room:false,armored:true,full,hp:rail.mask&(1<<id)?0:full,
  delay:id===2?2.03:1.23+(id%3)*.28,warn:0,angle:0,blink:0,
  state:'guard',timer:.78,dir:-1
 }));
 cam={x:clamp(x-410,0,railEnd-1280),y:0,base:y,lead:0};
 boss={x:motorX,y:436,hp:150,full:150,state:'sleep',t:0,pattern:0,hit:0};
 if(restore){rail.falls++;say('저장 지점에서 재시작',1)}
 sync()
}
function railPoint(cp){
 if(cp<=rail.cp)return;
 globalThis.starAudio?.cue('ok');rail.cp=cp;shots=[];if([2,4,5].includes(cp))hero.hp=maxHealth();rail.checkpointFlash=1.45;storeBari()
}
function railRadio(id,duration=2.65){
 const cue=railTalk[id],[who,text]=Array.isArray(cue[0])?cue[seat]:cue;
 if(rail.seen.has(id))return;
 rail.seen.add(id);rail.radio={who,text,t:duration}
}
function lightAt(l){
 const t=(age+l.phase)%3.9;
 return {go:t<2.4,remain:t<2.4?2.4-t:3.9-t}
}
function railZone(){return rail.cp}
function railCamera(){
 const goal=rail.boss?9460:clamp(hero.x-477+signDir()*66,0,9460);
 cam.x+=clamp((goal-cam.x)*.066,-14,14);
 if(Math.abs(cam.x-goal)<.12)cam.x=goal
}
// The ram locks its destination before the charge, then exposes its drive.
function stepRam(m){
 if(!m.hp||!railActive(m)||hero.grab?.m===m)return;
 const h=hero;
 if(m.state==='guard'&&Math.abs(h.x-m.x)>680)return;
 m.timer-=dt;
 if(m.state==='rush'){
  const u=clamp(1-m.timer/.62,0,1);
  m.x=m.origin+(m.dest-m.origin)*(u*u*(3-2*u));
  if(Math.abs(m.x-h.x)<61&&h.y>428&&h.y<568)fieldDamage(m)
 }
 if(m.timer>0)return;
 if(m.state==='guard'||m.state==='exposed'){
  globalThis.starAudio?.cue('ramWarn');m.state='tell';m.timer=1.05;m.origin=m.x;m.dir=h.x<m.x?-1:1;
  m.dest=rail.take?(m.dir<0?8300:9160):clamp(h.x+m.dir*110,8300,9160);
  if(rail.take&&Math.abs(m.dest-m.x)<120){m.dir*=-1;m.dest=m.dir<0?8300:9160}
  if(Math.abs(m.dest-m.x)<120){m.dir=m.x>8730?-1:1;m.dest=m.x+360*m.dir}
 }else if(m.state==='tell'){
  globalThis.starAudio?.cue('ramRush');m.state='rush';m.timer=.62;combatLog.push(['rush',age])
 }else{
  m.state='exposed';m.timer=2.05;shake=4;emit('heavy-landing',m.x,520,1,m.dir,1.45);
  combatLog.push(['exposed',age])
 }
}
function stepBari(){
 if(rail.take)return stepTake();
 const h=hero,r=rail;
 if(h.dash&&--h.dash===0)endDash();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);
 txt=txt.filter(q=>(q.life-=dt)>0);
 if(r.radio)r.radio.t-=dt;
 r.checkpointFlash=Math.max(0,r.checkpointFlash-dt);
 if(r.finish){
  boss.hit=Math.max(0,boss.hit-dt);
  if(!boss.air)h.x=Math.min(h.x,motorX-68);
  else{
   const f=clamp((1.14-r.finish)/.76,0,1);
   boss.y=boss.air.dropY+(460-boss.air.dropY)*easeArc(f);
   if(f===1&&!boss.air.down){boss.air.down=true;shake=5;emit('heavy-landing',boss.x,520,1.48,1,1.19)}
  }
  if((r.finish-=dt)<=0){if(!h.ground){r.finish=dt;return}beginStudioExit()}
  return
 }
 if(h.y>659){if(!restoreT)globalThis.starAudio?.cue('down');restoreT=.31;clearMovement();return}
 for(const [gate,y,n] of railGates)if(!passed(n)){h.x=Math.min(h.x,gate-36);break}
 if(r.boss)h.x=clamp(h.x,9500,boss.air?10665:motorX-62);
 if(r.cp)h.x=Math.max(h.x,[0,1345,2300,4010,5495,7240,9465][r.cp]);
 if(h.x>=1330&&h.ground&&h.floor===1)railPoint(1);
 if(h.x>=1804&&!r.entered&&!passed(3)){r.entered=true;railRadio('switch',2.5)}
 if(h.x>=2340&&passed(3))railPoint(2);
 if(h.x>=4070&&passed(7))railPoint(3);
 if(h.x>=5590&&h.floor===3&&h.ground)railPoint(4);
 if(h.x>=7300&&passed(12))railPoint(5);
 if(h.x>=9500&&passed(18))railPoint(6);
 if(h.x>=9680&&!r.boss&&h.floor===3&&h.ground){
  r.boss=true;r.radio=null;railPoint(6);shots=[];h.hp=maxHealth();chargeDash(h);
  boss.state='ready';boss.t=1.85;railRadio('misread',1.84);
  if(!r.introduced){r.introduced=true;startBossIntro('bari');railCamera();return}
 }
 if(h.x>242&&h.x<754)railRadio('armor');
 if(r.mask===1&&h.x<1210)railRadio('jump');
 if(h.x>4080&&h.x<4360)railRadio('gap',2.75);
 if(h.x>9350&&h.x<9620)railRadio('pass',2.4);
 if(r.cp===5&&passed(17)&&foes[17].hp&&Math.abs(h.x-foes[17].x)<=680)railRadio('ram',1.8);
 stepRam(foes[17]);
 for(const l of railStops)if(Math.abs(h.x-l.x)<18&&!lightAt(l).go){
  h.dash=0;h.vx=0;fieldDamage({id:'sensor'});restoreT=.31;clearMovement();return
 }
 updateEnemies();if(r.boss&&!restoreT)stepMotor();railCamera()
}
function stepMotor(){
 const b=boss,h=hero,r=rail;
 if(b.air){flyMotor(b,h);return}
 b.hit=Math.max(0,b.hit-dt);b.t-=dt;
 if(b.t<=1e-8){
  if(b.state==='ready'){
   globalThis.starAudio?.cue('barrier');b.state='warn';b.t=.9;r.high=b.hp<75&&!r.high;b.pattern++;
   combatLog.push(['tell',r.high,age])
  }else if(b.state==='warn'){
   globalThis.starAudio?.cue('swing');b.state='swing';b.t=.19;shake=3;
   combatLog.push(['sweep',r.high,age])
  }else if(b.state==='swing'){
   b.state='weak';b.t=1.4;combatLog.push(['weak',age])
  }else{combatLog.push(['shut',age]);flight(b,0);return}
 }
 // Lift the covered motor clear of the ground. Drop it before exposure.
 if(b.state==='ready')b.y=460-24*easeSky((b.pattern?.72-b.t:1.85-b.t+.22)/.22);
 else if(b.state==='warn')b.y=436+24*easeSky(1-b.t/.28);
 else b.y=460;
 if(b.state==='swing'){
  const y=r.high?375:485;
  if(h.y>y-13&&h.y-94<y+13&&!b.checked){b.checked=true;fieldDamage({id:'bar'})}
 }else b.checked=false;
 const a=h.attack;
 if(b.state!=='weak'||!a||!freeContact(a)||h.dir<0||b.x-h.x>113||Math.abs(h.y-53-b.y)>75)return;
 a.hit=true;const dmg=attackValue(freeDamage(a));

 if(levels.volley)freeImpact(h,a,b.x,b.y);
 else{strikeGlow(1,b.x,b.y,h.dir,1.12,a.kick);shake=3;hold=.04}
 motorHit(dmg,a.stage)
}
function motorHit(dmg,stage){
 const b=boss,h=hero,r=rail;
 b.hp=Math.max(0,b.hp-dmg);b.hit=.13;combatLog.push(['motor',stage,b.hp]);
 float('−'+dmg,b.x+(stage==='sky'?h.dir*79:stage===2?72:-23),b.y-70,'#fff1a5');
 if(!b.hp){
  if(b.air)b.air.dropY=b.y;clearMovement();globalThis.starAudio?.cue('crash');r.finish=1.14;sync();shake=7;b.state='open';h.ifr=2;
  emit('plasma-explosion',b.x,b.y,1.67,1,1.65);emit('crit-hit',b.x,b.y,2.2,1,1.45)
 }
}

// One fresh Z and X per star. Riding never consumes the normal enemy chain.
const easeSky=t=>{t=clamp(t,0,1);return t*t*t*(10+t*(-15+6*t))};
const easeArc=t=>t*t*(3-2*t);
function flight(b,pass){
 const side=b.air?.side||0;
 b.air={pass,t:0,ox:b.x,oy:b.y,side,originSide:side,tx:[9790,10438,motorX][pass],ty:[367,353,460][pass],sx:pass?10194:10022,sy:pass?160:169,hit:false,lean:0};
 globalThis.starAudio?.cue('rush');b.state='fly';b.hit=0;combatLog.push(['flight',pass,age])
}
function startRide(h,a){
 globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.65);
 resetFree(h);h.attack=null;h.zQueue=[];h.ground=false;h.dash=h.vx=h.vy=h.coyote=h.releasePose=0;
 const span=Math.max(.46,skyTransit+.035-a.t);
 h.link={sky:true,t:0,ox:h.x,oy:h.y,x:a.sx,y:a.sy,pass:a.pass,span};
 h.dir=Math.sign(a.sx-h.x)||1;emit('heavy-landing',h.x,h.y,.55,1,1.4)
}
// The rope approach alone uses Hermite. Predict the motor once on release.
const skyCharge=4,skyThrust=22,skyTransit=1.04;
function hoverPoint(a,t){
 const v=t-skyTransit,k=1-easeSky((t-3.2)/.45);
 return [a.tx+(a.pass?1:-1)*k*6*(1-cos(v*4)),a.ty+k*5*(1-cos(v*5))]
}
function arcAt(x0,x1,v0,v1,t){
 return x0+(x1-x0)*easeArc(t)+t*(1-t)*(v0*(1-t)-v1*t)
}
function rideTick(h){
 const l=h.link,a=boss.air;
 if(!a||a.pass!==l.pass){h.link=null;h.vy=50;return}
 l.t+=dt;
 const dir=l.pass?1:-1;
 if(!l.kick){
  const t=l.u=Math.min(1,l.t/l.span),late=Math.max(0,l.t-l.span);
  const vx=dir*298;
  h.x=arcAt(l.ox,l.x,0,vx*l.span,t)+vx*.31*Math.sin(late/.31);
  h.y=arcAt(l.oy,l.y+118,-65*l.span,0,t)+19*(1-cos(late/.31));
  if(t>.73)h.dir=dir;
  if(t===1){
   if(!l.attached){l.attached=true;globalThis.starAudio?.cue('latch')}
   if(l.armed&&boss.state==='hover'&&a.t<3.20){
    const [tx,ty]=hoverPoint(a,a.t+(skyCharge+skyThrust)*dt);
    const dx=tx-dir*54-h.x,dy=ty+53-h.y;
    Object.assign(l,{kick:true,from:h.y,k:0,startX:h.x,frame:0,dx,dy,angle:Math.atan2(dy,dir*dx)})
   }else if(late>.95){h.link=null;h.vy=72;h.vx=vx*cos(late/.31)}
  }
 }else{
  const t=clamp((++l.frame-skyCharge)/skyThrust,0,1);
  l.k=l.frame*dt;
  const u=t*(.58+.42*t);
  h.x=l.startX+l.dx*u;h.y=l.from+l.dy*u;
  if(t===1){
   h.link=null;h.vx=-dir*212;h.vy=-356;h.releasePose=.115;
   a.hit=true;a.impact=a.t;shake=6;hold=10*dt;
   h.lance={x:boss.x,y:boss.y,dir,angle:l.angle,at:time,length:Math.hypot(l.dx,l.dy)};
   // Contact is painted at h.lance. Other hits retain the original sprite sheet.
   globalThis.starAudio?.cue('star');motorHit(attackValue(22),'sky')
  }
 }
}
function flyMotor(b,h){
 const a=b.air;a.t+=dt;b.hit=Math.max(0,b.hit-dt);
 const home=a.pass===2,duration=home?.89:skyTransit,t=Math.min(1,a.t/duration);
 const u=easeSky(t),s=sin(PI*t)**2,dir=a.pass?1:-1;
 a.side=a.originSide+((a.pass===0?134:0)-a.originSide)*easeSky((t-.12)/.77);
 a.lean=dir*.105*s;
 b.x=a.ox+(a.tx-a.ox)*u;
 b.y=a.oy+(a.ty-a.oy)*u-(home?20:a.pass?32:55)*s;
 if(home){
  h.x=Math.min(h.x,10665-347*u);
  if(t===1){b.air=null;b.state='ready';b.t=.72}
  return
 }
 if(t===1){
  const v=a.t-duration,w=a.hit?a.t-a.impact:0;
  const settle=1-easeSky((a.hit?w-.21:a.t-3.2)/.45);
  b.state='hover';b.y+=settle*(5*(1-cos(v*5))-12*sin(8*w)*Math.exp(-5*w));
  b.x+=dir*settle*(6*(1-cos(v*4))+27*sin(w*10)*Math.exp(-5*w));
  if(!a.hit)[b.x,b.y]=hoverPoint(a,a.t);
  a.lean=dir*settle*.06*sin(11*w)*Math.exp(-4*w);
  b.t=3.70-a.t;
  if(!a.hit&&a.t>=2.30&&a.lock==null)a.lock=h.x;
  if(!a.hit&&a.t>=3.20&&!a.fired){
   a.fired=true;shake=4;emit('zap-hit',a.lock,481,1.16);
   if(Math.abs(h.x-a.lock)<65)fieldDamage({id:'sky'})
  }
  if(a.hit?w>=.66:a.t>=3.70)flight(b,a.pass+1)
 }
}

// The first recording line plays in the room. Only the explicit skip can end it early.
function beginStudioExit(){
 const h=hero,from=h.x,to=railEnd+45;
 rail.finish=0;rail.radio=null;h.lance=null;
 rail.exit={from,to,duration:(to-from)/184+.23,arrived:false};
 Object.assign(h,{dir:1,runDir:0,walkPhase:0,striding:false,vx:0,vy:0,ifr:0,hurt:0,land:0,dash:0,attack:null,grab:null,link:null,releasePose:0});
 fx=[];shots=[];txt=[];trail=[];shake=0;
 lines=recordLines;setScene('recording')
}
function walkToStudio(){
 const e=rail.exit,h=hero;
 if(e.arrived)return;
 time+=dt;
 // A short ease into a walk. Keep the stride constant through the door.
 const u=Math.min(e.duration-.12,Math.max(0,elapsed-.12)),a=.22;
 const x=Math.min(e.to,e.from+184*(u<a?u*u/(2*a):u-a/2));
 const dist=x-h.x;
 h.vx=dist/dt;h.walkPhase+=dist*299*.49/MOVE.walk;h.striding=h.vx>46;h.x=x;
 if(elapsed>=e.duration){h.x=e.to;h.striding=false;h.vx=0;e.arrived=true}
}
