// A compact combat layer for the existing Starline field. Positions are lens / mic centres.
const spawns=[
 ['cam',807,1292,0],['mic',1293,1310,1],
 ['cam',3672,905,4],
 ['cam',3904,333,8],['mic',4052,460,8],['cam',4219,240,8],
 ['cam',4396,341,9],['mic',4545,430,9]
];
const ROOM={left:3625,right:4610,camX:3480,camY:-30,mask:248};
let foes=[],cleared=0,locked=false,roomHeat=0,openT=0,burst=[],combatLog=[],finishFlash=0;
const roomLeft=()=>foes.filter(m=>m.room&&m.hp>0).length;
function resetFoes(){
 foes=spawns.map(([kind,x,y,floor],id)=>({
  kind,x,baseY:y,y,floor,id,room:id>=3,hp:(cleared>>id)&1?0:kind==='mic'?23:13,
  delay:.88+(id%4)*.33,warn:0,angle:0,blink:0
 }));
 locked=checkpoint===3&&roomLeft()>0;roomHeat=openT=finishFlash=0;burst=[];combatLog=[];
 Object.assign(hero,{grab:null,airJump:!!levels.jump,releasePose:0,zQueue:[],zSeen:0,beat:0,beatTime:0,move:1});
}
function available(m){
 if(!m.hp||(hero.link&&!hero.link.rt)||restoreT||gateT)return false;
 if(underground)return railActive(m);
 if(m.room)return locked;
 if(locked)return false;
 return m.id===2?hero.floor===3||hero.floor===4||hero.floor===5:hero.floor<=2
}
function targetMob(aim=signDir()){
 if(hero.grabs>=maxChain()||hero.grab||hero.link||linkTarget())return null;
 let best=null,score=Infinity,d=aim||hero.dir;
 for(const m of foes){
  if(!available(m)||(underground&&railProtected(m))||(hero.zSeen&(1<<m.id)))continue;
  const dx=m.x-hero.x,dy=m.y-hero.y+54,dist=Math.hypot(dx,dy),sx=m.x-cam.x,sy=m.y-cam.y;
  if(dist>495*reachFactor()||sx<25||sx>1255||sy<92||sy>587)continue;
  const weight=keys.stick?stickDistance(dx,dy):underground&&rail.take&&aim?takeDistance(m.x,m.y,aim):dist+(dx*d<-26?(aim?1100:300):0)+Math.abs(dy)*.16;
  if(weight<score){best=m;score=weight}
 }
 return best
}
// Chapter 2 strikers keep their own aim and reload while taking damage.
function mobileGunner(m){
 return underground&&(m.kind==='cam'||m.kind==='mic')
}
function breakHold(h,why){
 const g=h.grab,m=g.m;
 if(g.landed||g.stage>1)h.zSeen|=1<<m.id;
 h.grab=null;h.zQueue=[];resetFree(h);h.releasePose=h.beatTime=0;
 h.floor=m.floor;h.ground=false;h.vx=0;h.vy=-150;
 // A low microphone may have lifted the kick pivot just below its deck.
 h.y=Math.min(h.y,railDecks[m.floor].y);
 combatLog.push([why,m.id,g.stage])
}
function grabEnemy(m){
 const h=hero,dir=sg(m.x-h.x)||h.dir;
 if(h.grabs>=maxChain()||!m.hp||(h.zSeen&(1<<m.id)))return;
 h.grabs++;h.pendingDash=0;resetFree(h);
 h.grab={m,stage:0,requested:0,clock:0,ox:h.x,oy:h.y,dir,t:0,latched:false,release:false,
  travel:clamp(Math.hypot(m.x-h.x,m.y-h.y+54)/2120,.075,.22)};
 h.dash=h.coyote=h.buffer=h.vx=h.vy=h.land=h.releasePose=0;
 h.dir=dir;h.ground=false;h.attack=null;if(!mobileGunner(m))m.warn=0;
 globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('hook',.35);combatLog.push(['grab',m.id,age.toFixed(2)])
}
function releaseEnemy(){
 const g=hero.grab;
 if(!g)return;
 if(g.latched&&!g.requested)finishGrab();else g.release=true
}
function breakMob(m,method,move=1,customFX=false){
 if(!m.hp)return;
 if(!customFX&&method!=='volley')strikeGlow(1,m.x,m.y,hero.dir,method==='rebound'?1.17:1,method!=='jab');
 const dmg=attackValue(method==='jab'?13:method==='kick'?23:method==='volley'?beats[move].damage:method==='star'?38:28);
 m.hp=Math.max(0,m.hp-dmg);
 if(m.hp){
  m.blink=.18;
  if(mobileGunner(m)){
   if(!m.warn&&!m.reloading)m.delay=Math.min(m.delay,.10)
  }else{m.delay=.83;m.warn=0}
  hold=.033;
  if(method==='rebound')hero.ifr=Math.max(hero.ifr,.23);
  return
 }
 if(underground)rail.mask|=1<<m.id;else if(!drill)cleared|=1<<m.id;
 if(chain<=0)combo=0;
 combo++;chain=1.58;shake=4;hold=.045;finishFlash=.135;
 const h=hero;h.airJump=true;chargeDash(h);h.ifr=Math.max(h.ifr,.23);

 for(let j=0;j<14;j++){
  const a=j*2.4+age,v=125+(j*137)%275;
  burst.push({x:m.x,y:m.y,vx:cos(a)*v,vy:sin(a)*v-120,life:.35+j*.014,j})
 }
 if(underground&&m.kind==='relay'&&(rail.take||passed(11))){
  foes[11].veilBreak=time;globalThis.starAudio?.cue('veilOff')
 }else globalThis.starAudio?.cue(({relay:'relay',ram:'crash',cam:'lensBreak',mic:'ampBreak'})[m.kind]||'break');
 combatLog.push([method,m.id,combo,age.toFixed(2)]);
 if(locked&&!roomLeft()){
  locked=drill;openT=1.45;hold=.106;shots=[];shake=7;globalThis.starAudio?.cue('open');
  combatLog.push(['open',age.toFixed(2)])
 }
 if(underground)storeBari();else if(!drill)writeSave()
}
function finishGrab(){
 const h=hero,g=h.grab,m=g.m;
 h.grab=null;h.zSeen|=1<<m.id;
 if(!g.stage)breakMob(m,'rebound');
 combatLog.push(['zHit',m.id,g.stage,m.hp]);
 h.dir=signDir()||g.dir;h.releasePose=g.stage?0:.158;h.ground=false;
 h.vx=signDir()*(h.runDir?365:209);h.vy=underground&&!rail.take&&m.id===4&&!g.stage?-866:locked&&h.y<343?-385:-557;
 h.floor=m.floor;h.cd=0;h.coyote=0;h.afterRelease=true;h.freeBuffer=g.freeBuffer||0
}
function pullStep(){
 const h=hero,g=h.grab,m=g.m;g.t+=dt;
 const t=Math.min(1,g.t/g.travel),f=1-(1-t)**1.55;
 h.x=g.ox+(m.x-g.dir*39-g.ox)*f;h.y=g.oy+(m.y+35-g.oy)*f-31*sin(t*PI);
 if(t===1){
  if(!g.latched){g.latched=true;globalThis.starAudio?.cue('latch');if(!g.release&&(keys.hook||g.touchHeld))strikeGlow(0,m.x,m.y,g.dir)}
  if(g.requested){volleyTick(h,g);return}
  if(g.release||!g.touchHeld&&(!keys.hook||g.t>=g.travel+.58))finishGrab()
 }
}
function fieldDamage(p){
 const h=hero;
 if(h.ifr>0||h.dash||restoreT||gateT)return;
 // Transit stays protected. A stationary mobile hold cannot grant immunity.
 if(h.link){
  if(!h.link.touchHeld||!h.link.hang)return;
  h.link=null;h.vy=80
 }
 if(h.grab){
  if(!underground||!h.grab.latched)return;
  breakHold(h,'interrupted')
 }
 h.zQueue=[];resetFree(h);h.hp--;h.ifr=1.19;h.hurt=.19;h.attack=null;h.releasePose=0;combo=chain=0;
 shake=5;hold=.045;globalThis.starAudio?.cue(h.hp<=0?'down':'hurt');emit('zap-hit',h.x,h.y-51,1.03);combatLog.push(['hurt',p.id]);
 if(!h.hp){restoreT=.31;clearMovement()}
}
function lockRoom(){
 if(locked||!roomLeft())return;
 locked=true;checkpoint=3;writeSave();roomHeat=0;noticeT=0;shots=[];
 globalThis.starAudio?.cue('alert');combatLog.push(['lock',age.toFixed(2)])
}
function updateEnemies(){
 const h=hero;
 for(const k of ['hurt','ifr','releasePose'])h[k]=Math.max(0,h[k]-dt);
 openT=Math.max(0,openT-dt);finishFlash=Math.max(0,finishFlash-dt);
 burst=burst.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*825;return (p.life-=dt)>0});
 if(locked)roomHeat+=dt;
 if(h.beatTime>0)h.beatTime=Math.max(0,h.beatTime-dt);
 if(h.zQueue.length&&!h.grab&&!h.hurt&&!h.link&&h.releasePose<.055){
  const m=targetMob(h.zQueue.shift());
  if(m){grabEnemy(m);h.grab.release=true}else h.zQueue=[]
 }
 for(const m of foes){
  if(!m.hp)continue;
  if(m.flash)m.flash=Math.max(0,m.flash-dt);
  m.blink=Math.max(0,m.blink-dt);
  if(m.kind==='cam'&&h.grab?.m!==m)m.y=m.baseY+sin(age*3.3+m.id)*13;
  if(!available(m)||(h.grab?.m===m&&!mobileGunner(m))||(underground&&railProtected(m)))continue;
  const dx=h.x-m.x,dy=h.y-53-m.y,ds=Math.hypot(dx,dy);
  if(h.attack&&freeContact(h.attack)&&Math.abs(dy)<75&&dx*h.dir<=24&&-dx*h.dir<113){
   const a=h.attack;a.hit=true;
   breakMob(m,a.stage>1?'volley':a.kick?'kick':'jab',a.stage,!!levels.volley);
   if(levels.volley)freeImpact(h,a,m.x,m.y);
   combatLog.push(['freeHit',a.style,a.stage,m.id,m.hp]);
   if(!m.hp||!mobileGunner(m))continue
  }
  if(m.kind==="ram"||m.kind==="relay")continue;
  if((m.id===0&&h.x<365)||ds>640||m.x-cam.x<0||m.x-cam.x>1280||m.y-cam.y<70||m.y-cam.y>590){m.warn=0;continue}
  if(m.warn>0){
   m.warn=Math.max(0,m.warn-dt);
   if(m.warn>.29)m.angle=Math.atan2(dy,dx);
   if(!m.warn){
    const sonic=m.kind==='mic',v=sonic?316:486;
    for(const a of (sonic?[-.19,0,.19]:[0])){
     shots.push({id:m.id,x:m.x,y:m.y,vx:cos(m.angle+a)*v,vy:sin(m.angle+a)*v,life:1.68,sonic})
    }
    if(mobileGunner(m)){
     combatLog.push(['returnFire',m.id,age,h.grab?.m===m,m.hp]);
     m.reloading=true;m.flash=.14;m.delay=sonic?1.76:1.48
    }else m.delay=sonic?2.55:2.15;globalThis.starAudio?.cue(sonic?'mic':'lens')
   }
  }else if((m.delay-=dt)<=0&&foes.filter(q=>q.hp&&q.warn>0).length<(underground&&rail.take?takeAimLimit():2)){
   if(mobileGunner(m)){
    m.reloading=false;combatLog.push(['aim',m.id,age])
   }
   m.warn=.77;m.angle=Math.atan2(dy,dx);globalThis.starAudio?.cue('alert')
  }
 }
 shots=shots.filter(p=>{
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(Math.abs(p.x-h.x)<24&&Math.abs(p.y-h.y+54)<44){fieldDamage(p);return false}
  return (p.life-=dt)>0
 })
}
