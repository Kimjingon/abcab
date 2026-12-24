const clamp=(a,l,h)=>Math.max(l,Math.min(h,a)),sg=Math.sign,dt=1/120,G=564;
const MOVE={walk:216,run:480,double:.275,dashTicks:18,distance:216,cooldown:78};
const anchors=[{x:388,y:169},{x:886,y:169}];
let mode='ready',time=0,ac=null,keys={},hero,boss,shots,fx,txt,trail,hold,shake,chain,combo,readyT,ending,age,spark,notice,noticeT,logs=[];
function reset(){
 hero={x:249,y:G,dir:1,hp:maxHealth(),stock:maxDash(),pendingDash:0,grabs:0,airJump:!!levels.jump,vx:0,vy:0,ground:true,phase:0,walkPhase:0,dash:0,dashDir:1,dashCD:0,runDir:0,tapDir:0,tapTime:-99,cd:0,hurt:0,ifr:0,land:0,charge:0,rope:null,touchRope:false,attack:null};
 boss={x:977,y:409,dir:-1,hp:115,full:115,t:0,state:'scan',pattern:0,hit:0,stun:0,aim:0,vx:0};
 shots=[];fx=[];txt=[];trail=[];keys={};hold=shake=combo=chain=readyT=ending=age=spark=noticeT=0;logs=[];
}
reset();
function emit(name,x,y,z=1,dir=1,speed=1){fx.push({name,x,y,z,dir,t:0,speed})}
function say(t,d=.78){notice=t;noticeT=d}
function float(str,x,y,clr,big=false){txt.push({str,x,y,clr,big,life:.64})}
function signDir(){return Number(!!keys.right)-Number(!!keys.left)}
// Stick vectors are measured in world orientation, from the hero's chest.
// A target must lie inside the 90-degree sector. Rank by true distance.
function stickDistance(dx,dy){
 const a=keys.stick,d=Math.hypot(dx,dy);
 return a&&dx*a.x+dy*a.y<d*Math.SQRT1_2-1e-6?Infinity:d
}
function anchor(){
 let h=hero,dir=signDir();
 if(keys.stick){
  const score=p=>stickDistance(p.x-h.x,p.y-h.y+86);
  const a=anchors.slice().sort((p,q)=>score(p)-score(q))[0];
  return Number.isFinite(score(a))?a:null
 }
 return anchors.slice().sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x)).find(a=>!dir||(a.x-h.x)*dir>0)||anchors[0]
}
// Anchors are shared. Touch ownership must stay on the current hero.
function clearRope(h){h.rope=null;h.touchRope=false}
function detach(){
 let h=hero;if(!h.rope)return;clearRope(h);h.charge=1.14;h.vy=Math.max(h.vy,-260);h.vx=clamp(h.vx,-470,470);globalThis.starAudio?.cue('jump')
}
function clearMovement(){
 if(hero.grab)hero.grab.touchHeld=false;
 if(hero.touchRope)clearRope(hero);
 if(hero.link?.touchHeld)hero.link.touchHeld=false;
 keys={};hero.runDir=hero.tapDir=0;hero.tapTime=-99;hero.pendingDash=0;hero.zQueue=[];
}
function stride(){const d=signDir();return d*speedFactor()*(d===hero.runDir?MOVE.run:MOVE.walk)}
function endDash(){
 hero.dash=0;hero.vx=stride()
}
// The pre-fight line extends presentation time only. Keep 14 clear ticks before play.
const portraitSeconds=1.08, introTicks=144;
function startBossIntro(kind){
 globalThis.starAudio?.cue(kind==='focus'?'shutter':'open');
 clearMovement();resetFree(hero);
 hero.vx=hero.dash=hero.buffer=0;hero.striding=false;hero.attack=null;
 const bark=bossBarks[kind],extra=kind==='retake'?330:bark?168:0;
 boss.intro={kind,ticks:0,bark,showUntil:portraitSeconds+extra*dt,lockUntil:introTicks+extra}
}
function introLocked(){return !!boss.intro&&boss.intro.ticks<boss.intro.lockUntil}
function input(k,down=true,stamp=age){
 if(introLocked()||hero.garageTicks)return;
 const dir=k==='left'?-1:k==='right'?1:0;
 if(!down){
  keys[k]=false;if(k==='hook'){if(field&&mode==='play')releaseEnemy();else if(!field&&!hero.touchRope)detach()}
  if(dir&&dir===hero.runDir)hero.runDir=0;
  return
 }
 if(mode==='ready')mode='play';
 if(mode!=='play'||ending||keys[k])return;keys[k]=true;
 let h=hero,b=boss;
 if(dir){
  if(keys.stick){
   h.runDir=keys.stick.running&&signDir()===dir?dir:0;
   h.tapDir=0;h.tapTime=-99;return
  }
  const interval=stamp-h.tapTime;
  h.runDir=signDir()===dir&&h.tapDir===dir&&interval>=0&&interval<=MOVE.double?dir:0;
  h.tapDir=signDir()===dir?dir:0;h.tapTime=stamp;
  return
 }
 if(field){fieldAction(k);return}
 if(h.hurt>0)return;
 if(k==='hit'&&!h.rope&&!h.charge&&addFreeX(h))return;
 if(h.attack)return;
 if(k!=='hit')resetFree(h);
 if(k==='dash'){
  if(!h.stock)return;
  startDash(h);

  return
 }
 if(h.dash&&((k==='jump'&&h.ground)||(k==='hit'&&h.cd<=0)||(k==='hook'&&h.cd<.13)))endDash();
 if(k==='jump'&&(h.ground||h.rope||h.airJump)){
  if(!h.ground&&!h.rope)h.airJump=false;
  detach();h.ground=false;h.vy=-888;h.land=0;globalThis.starAudio?.cue('jump');emit('heavy-landing',h.x,h.y,.75,1,1.6)
 }
 if(k==='hook'&&!h.rope&&h.cd<.13){
  h.rope=anchor();if(!h.rope)return;h.dir=sg(h.rope.x-h.x)||h.dir;h.ground=false;h.vy=-330;h.charge=1.1;h.land=0;
  globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.63);h.swing=0;logs.push('link')
 }
 if(k==='hit'&&h.cd<=0){
  let power=!!h.rope||h.charge>0;detach();
  const kick=!h.ground||power;
  h.dir=signDir()||sg(b.x-h.x)||h.dir;
  if(power)h.dir=sg(b.x-h.x)||h.dir;
  h.attack={t:0,kick,power,hit:false,stage:power?0:1,requested:1,style:"normal"};h.cd=kick?.54:.31;h.land=0;h.charge=0;
  if(kick){h.ground=false;h.vx=0;h.vy=0;globalThis.starAudio?.cue('jump')}
  else {h.vx=h.dir*175}
 }
}
function damage(n,xx,yy,superHit,kick){
 let b=boss,h=hero;
 b.hp=Math.max(0,b.hp-n);b.hit=.155;hold=superHit?.095:kick?.066:.042;shake=superHit?11:kick?6:3;
 if(chain<=0)combo=0;combo++;chain=1.62;
 if(superHit){spark=.16;say('별궤도 킥',.72);shots=[]}
 if(!levels.volley||superHit)strikeGlow(superHit?3:1,xx,yy,h.dir,superHit?1.55:1.38,kick,superHit);
 float('−'+n,clamp(xx+30*h.dir,90,1190),yy-68,superHit?'#fff797':'#fff',true);
 logs.push([superHit?'star':kick?'kick':'punch',age.toFixed(2),b.hp]);
 b.vx=h.dir*(kick?560:206);if(kick||b.state==='scan'){b.stun=kick?.38:.14;b.state='scan';b.t=.55}
 if(kick){h.vx=-h.dir*248;h.vy=-300;h.attack.t=.235}
 if(!b.hp){ending=1.46;shots=[];emit('plasma-explosion',b.x,b.y,3.9);globalThis.starAudio?.cue('droneDown')}
}
function hurt(from){
 const h=hero;if(h.dash||h.ifr>0||ending||(h.attack?.power&&h.attack.t<.31))return;
 resetFree(h);h.runDir=h.tapDir=0;h.hp--;h.hurt=.32;h.ifr=1.15;clearRope(h);h.charge=0;h.attack=null;h.ground=false;h.vx=sg(h.x-from)*308;h.vy=-230;
 hold=.057;shake=8;combo=0;chain=0;emit('zap-hit',h.x,h.y-94,2);globalThis.starAudio?.cue(h.hp<=0?'down':'hurt');logs.push('ouch');
 if(h.hp<=0){ending=.75;shots=[]}
}
function fighter(){
 const h=hero,b=boss,d=signDir();
 for(const k of ['land','hurt','ifr','cd','charge'])h[k]=Math.max(0,h[k]-dt);
 const a=h.attack,wasX=h.x;
 updateDash(h);
 if(h.dash){
  // Normalized quadratic easing, integrated over exactly 18 physics ticks.
  const n=h.dash,N=MOVE.dashTicks;
  h.vx=h.dashDir*MOVE.distance*(.4/N+.6*(2*n-1)/(N*N))/dt;h.vy=0
 }else if(h.rope){
  const v=h.rope;h.swing+=dt;
  h.vx+=(v.x-h.x)*dt*17-h.vx*dt*4+d*dt*960;
  h.vy+=(v.y+152-h.y)*dt*27-h.vy*dt*7;
  h.vy=clamp(h.vy,-740,600);h.charge=1.1;
  if(!keys.hook&&!h.touchRope)detach();
 }else if(a){
  a.t+=dt;
  if(a.kick&&!a.hit&&a.t<.32){
   if(a.t<.092){h.vx=-h.dir*60;h.vy=-80}
   else{
    h.vx=h.dir*(a.power?2010:1110);
    const eta=Math.max(.03,(Math.abs(b.x-h.x)-128)/Math.abs(h.vx));
    h.vy=clamp((b.y+86-h.y)/eta,-900,940);
    if(a.power){h.vx=h.dir*clamp(Math.abs(b.x-h.x)*5.9+900,1830,3580);h.vy=clamp((b.y+91-h.y)/Math.max(.028,(Math.abs(b.x-h.x)-140)/Math.abs(h.vx)),-1830,1830);}
   }
  }else if(!a.kick){h.vx*=.96;if(!h.ground)h.vy+=dt*2050}
  else h.vy+=dt*2050;
  if(a.t>(a.duration??(a.kick?.43:.25)))finishFree(h,a);
 }else{
  if(!h.hurt){if(keys.stick)h.runDir=keys.stick.running?d:0;h.dir=d||(h.ground&&Math.abs(h.vx)>46?h.dir:sg(b.x-h.x))||h.dir;
   const change=h.ground?(d?4600:9000):d?2410:1180;
   h.vx+=clamp(stride()-h.vx,-change*dt,change*dt)}
  h.vy+=2130*dt
 }
 h.x=clamp(h.x+dt*h.vx,65,1215);h.y=clamp(h.y+h.vy*dt,206,G);
 if(h.y>=G&&h.vy>=0&&!h.rope){
  if(!h.ground&&h.vy>285){h.land=.11;emit('heavy-landing',h.x,G,1.38,1,1.5);globalThis.starAudio?.cue('land')}
  h.ground=true;h.vy=0;h.airJump=!!levels.jump;
 }
 if(a&&!ending&&(a.stage>1?freeContact(a):!a.hit&&a.t>=(a.kick?.1:.065)&&a.t<=(a.kick?.325:.172))){
  const dx=(b.x-h.x)*h.dir,dy=b.y-(h.y-(a.kick?86:125));
  if(dx>=-28&&dx<(a.kick?172:137)&&Math.abs(dy)<(a.power?56:a.kick?78:85)){
   a.hit=true;if(levels.volley&&!a.power)freeImpact(h,a,b.x,b.y);damage(attackValue(a.power?38:freeDamage(a)),h.x+h.dir*clamp(dx-28,16,a.kick?116:73),h.y-(a.kick?92:125),a.power,a.kick)
  }
 }
 if(h.ground&&!h.dash&&!h.attack&&!h.hurt){
  const dist=Math.abs(h.x-wasX);h.striding=dist>.001;
  if(h.runDir)h.phase+=dist/(MOVE.run*.8);else h.walkPhase+=dist*299*.49/MOVE.walk
 }
 trail.push({x:h.x,y:h.y-89,dash:h.dash?h.dashDir:0});if(trail.length>22)trail.shift();

}
function enemy(){
 let b=boss,h=hero;b.hit=Math.max(0,b.hit-dt);
 if(ending)return;
 b.x=clamp(b.x+b.vx*dt,139,1141);b.vx*=.931;
 if(b.stun>0){b.stun-=dt;return}
 b.t+=dt;const t=b.t;
 if(b.state==='scan'){
  b.dir=sg(h.x-b.x)||b.dir;b.y+=(421+sin(age*3.6)*26-b.y)*dt*5;
  b.x=clamp(b.x+sin(age*2.5)*dt*56,142,1138);
  if(t>(b.hp<58?.82:1.3)){b.state=b.pattern%2?'rushWarn':'aim';b.t=0;b.aim=Math.atan2(h.y-76-b.y,h.x-b.x);b.pattern++;globalThis.starAudio?.cue('focusLock')}
 }else if(b.state==='aim'){
  if(t<.43)b.aim=Math.atan2(h.y-82-b.y,h.x-b.x);
  if(t>.86){
   for(let i of (b.hp<58?[-.2,0,.2]:[0]))shots.push({x:b.x,y:b.y,vx:cos(b.aim+i)*632,vy:sin(b.aim+i)*632});
   b.state='scan';b.t=0;globalThis.starAudio?.cue('focusBeam')
  }
 }else if(b.state==='rushWarn'){
  b.y+=(458-b.y)*dt*9;
  if(t>.86){b.dir=b.x>640?-1:1;b.state='rush';b.t=0;globalThis.starAudio?.cue('rush')}
 }else if(b.state==='rush'){
  b.x+=dt*b.dir*1060;
  if(Math.abs(b.x-h.x)<113&&Math.abs(b.y-(h.y-85))<94)hurt(b.x);
  if(b.x<=143||b.x>=1137){b.state='scan';b.t=-.27;b.x=clamp(b.x,143,1137)}
 }
 for(let p of shots){p.x+=p.vx*dt;p.y+=p.vy*dt;if(Math.abs(p.x-h.x)<45&&Math.abs(p.y-(h.y-87))<81){hurt(p.x-p.vx);p.dead=true}}
 shots=shots.filter(p=>!p.dead&&p.x>-18&&p.x<1300&&p.y<590&&p.y>-50)
}
function step(){
 if(mode!=='play')return;
 if(introLocked()){
  boss.intro.ticks++;
  if(boss.intro.ticks===16)globalThis.starAudio?.cue(boss.intro.kind+'VO');
  fade=Math.max(0,fade-dt);
  if(boss.intro.kind==='bari')railCamera();
  return
 }
 if(hold>0){hold-=dt;return}
 time+=dt;age+=dt;chain-=dt;noticeT-=dt;shake*=.87;spark-=dt;
 fade=Math.max(0,fade-dt);if(field){fieldStep();return}
 if(!ending)fighter();else if(hero.hp){hero.attack=null;clearRope(hero);hero.vx*=.90;hero.x=clamp(hero.x+hero.vx*dt,65,1215);hero.vy+=dt*2100;hero.y=Math.min(G,hero.y+hero.vy*dt);hero.ground=hero.y===G}enemy();
 // Resolve contact for the final dash tick before returning control.
 if(hero.dash&&--hero.dash===0)endDash();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);
 txt=txt.filter(t=>(t.life-=dt)>0);
 if(ending>0){ending-=dt;if(ending<=0){mode=boss.hp?'lost':'won';sync()}}
}
