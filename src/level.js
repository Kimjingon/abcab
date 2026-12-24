// World coordinates in pixels. Each deck is one-way; y is its walkable top.
let underground=false,bariSlot=null,takeSlot=null;
const decks=[
 [0,1440,910,'road'],[998,1350,520,'bridge'],[1620,1250,600,'road'],
 [2810,1150,560,'park'],[3450,1020,420,'park'],[3150,890,280,'park'],
 [2820,760,270,'park'],[3140,630,380,'park'],[3600,500,570,'roof'],
 [4290,470,350,'bridge'],[4740,565,485,'roof'],[5810,490,845,'roof'],
 [2460,680,230,'bonus']
].map(([x,y,w,kind],id)=>({x,y,w,kind,id}));
const points=[[254,0,'운전연수장'],[1800,2,'한강 고가교'],[2950,3,'입체 주차장'],[3730,8,'옥상 연결로'],[4870,10,'방송국 앞'],[5960,11,'방송국 옥상']];
const links=[[2,3,2100,2940],[10,11,5110,5950]].flatMap(([a,b,x,u])=>[
 {from:a,to:b,x:u,y:decks[b].y-218,start:x,dir:1},
 {from:b,to:a,x,y:decks[a].y-218,start:u,dir:-1}
]);
// Hook glyphs sit over the gap. The safe exit is always inside the far deck.
function hookX(l){return l.start+(l.x-l.start)*.54}
const shards=[[1240,1290],[3515,960],[2560,620],[4450,410],[5070,505]];
const WIDTH=6655, SAVE='starline.ch01.plus.route.v1', ZOOM=.585;
let field=true,cam,checkpoint=0,found=0,screenMap=false,wasMode,fade=0,restoreT=0,gateT=0,saveOK=true,visits=[];
function writeSave(){
 if(typeof localStorage==='undefined')return;
 try{localStorage.setItem(SAVE,JSON.stringify([checkpoint,found,cleared,levels,{completedChapters,priorSpend,bariSlot,takeSlot}]))}catch{saveOK=false}
}
function readSave(){
 try{const [i,s,k,ls,record]=JSON.parse(localStorage.getItem(SAVE)||'[0,0]');
 if(points[i]&&Number.isInteger(i)&&Number.isInteger(s)&&s>=0&&s<32){checkpoint=i;found=s;cleared=Number.isInteger(k)?k&255:0;completedChapters=Number.isInteger(record?.completedChapters)?clamp(record.completedChapters,0,releasedChapters):0;loadLevels(ls,record);if(completedChapters&&typeof readBari==="function")bariSlot=readBari(record?.bariSlot);if(completedChapters===2&&typeof readTake==="function")takeSlot=readTake(record?.takeSlot)}}catch{saveOK=false}
}
function spawn(restore=false){
 if(underground)return spawnBari(true);
 if(drill)return startDrill();
 reset();field=true;screenMap=false;restoreT=gateT=0;
 const [x,id]=points[checkpoint],y=decks[id].y;
 Object.assign(hero,{x,y,floor:id,coyote:0,buffer:0,link:null});
 cam={x:clamp(x-485,0,WIDTH-1280),y:y-470,base:y,lead:120};
 resetFoes();if(locked){cam.x=ROOM.camX;cam.y=ROOM.camY}visits=[id];mode=restore?'play':'ready';fade=restore?.38:0;
 if(restore)say('체크포인트 복귀',1.1);sync()
}
function restartField(){
 clearProgression();checkpoint=found=cleared=0;writeSave();spawn(false);mode='play'
}
function mapToggle(){
 if(drill||!field||restoreT||gateT||(!screenMap&&!['ready','play'].includes(mode)))return;
 if(screenMap){mode=wasMode;screenMap=false}
 else{wasMode=mode;mode='map';screenMap=true;clearMovement()}
 sync()
}
function linkTarget(){
 if(underground)return null;
 const h=hero;
 return links.find(l=>Math.abs(h.x-l.start)<254*reachFactor()&&Math.abs(h.y-decks[l.from].y)<215*reachFactor()&&
 (h.ground?h.floor===l.from:(l.x-h.x)*l.dir>390)&&(signDir()||h.dir)===l.dir)
}
// Start below the current one-way surface only if there is a real landing
// surface beneath these feet. No skipped collision ticks on the lower deck.
function canDrop(h){
 if(!field||!h.ground||h.link||h.grab||h.hurt||h.attack||h.dash||locked||restoreT||gateT)return false;
 const list=underground?railDecks:decks,top=list[h.floor];
 return !!top&&Math.abs(h.y-top.y)<1&&list.some(p=>p.y>h.y+3&&p.y-h.y<=400&&h.x>=p.x&&h.x<=p.x+p.w)
}
function fieldAction(k){
 let h=hero;
 if(underground&&rail.take&&takeAction(k))return;
 if(underground&&rail.boss&&boss.air&&!restoreT&&!h.hurt&&!rail.finish){
  if(k==='hit'&&h.link?.sky){h.link.armed=true;return}
  if(k==='hook'&&!h.link&&boss.air.pass<2&&!boss.air.hit){startRide(h,boss.air);return}
 }
 if(h.link||restoreT||gateT||h.hurt)return;
 if(h.grab){
  if(underground&&k==='dash'&&h.stock&&h.grab.latched&&h.grab.m.hp){
   breakHold(h,'escape');startDash(h);return
  }
  if(k==='hook')bufferZ();
  if(k==='hit'){
   if((keys.hook||h.grab.touchHeld)&&!h.grab.release)orderHit(h.grab);
   else h.grab.freeBuffer=Math.min(maxHits(),(h.grab.freeBuffer||0)+1)
  }
  return
 }
 if(k==='hit'){fieldFreeInput(h);return}
 if(k==='jump'||k==='dash'){h.zQueue=[];resetFree(h)}
 if(k==='hook'&&!linkTarget()){
  if(h.grabs>=maxChain()){say('착지하면 Z 재충전',.7);return}
  const m=targetMob();
  if(m){
   grabEnemy(m)
  }else if(h.zSeen)say('착지 후 같은 적을 다시 잡아요',.65);
  return
 }
 if(h.attack)return;
 if(k==='jump'){
  if(keys.stick?.y>=.65&&canDrop(h)){
   h.ground=false;h.y+=2;h.vy=145;h.vx=0;h.buffer=h.coyote=h.land=h.releasePose=0;
   h.kickGrace=0;return
  }
  if(h.ground||h.coyote>0||h.airJump){
   if(!h.ground&&h.coyote<=0)h.airJump=false;
   if(h.dash)endDash();h.buffer=h.coyote=h.land=h.releasePose=0;h.ground=false;h.vy=-888;
   emit('heavy-landing',h.x,h.y,.47,1,1.6);globalThis.starAudio?.cue('jump')
  }else h.buffer=.115
 }
 if(k==='hook'){
  let l=linkTarget();if(!l)return;resetFree(h);
  h.dir=l.dir;h.link={...l,t:0,ox:h.x,oy:h.y};h.ground=false;h.vx=h.vy=h.dash=h.coyote=0;
  globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.64);logs.push('cross')
 }
 if(k==='dash'&&h.stock){
  startDash(h);

 }

}
function updateCamera(){
 const h=hero,px=cam.x,py=cam.y;
 if(locked){
  cam.x+=clamp((ROOM.camX-cam.x)*.066,-12,12);cam.y+=clamp((ROOM.camY-cam.y)*.066,-8,8);
  if(Math.abs(cam.x-ROOM.camX)<.25)cam.x=ROOM.camX;
  if(Math.abs(cam.y-ROOM.camY)<.25)cam.y=ROOM.camY;
  cam.base=hero.y;cam.lead=0;return
 }
 const target=h.link?205*h.link.dir:signDir()*(h.runDir?178:126);
 cam.lead+=(target-cam.lead)*(1-Math.exp(-5.5*dt));
 if(h.ground)cam.base=h.y;
 else cam.base=clamp(cam.base,h.y-86,h.y+154);
 const tx=clamp(h.x-640+cam.lead,0,WIDTH-1280);
 cam.x+=(tx-cam.x)*(1-Math.exp(-8*dt));
 cam.x=clamp(cam.x,Math.max(0,h.x-1000),Math.min(WIDTH-1280,h.x-225<0?0:h.x-225));
 const ty=clamp(cam.base-468,-58,983);
 cam.y+=(ty-cam.y)*(1-Math.exp(-7.5*dt));
 cam.y=clamp(cam.y,h.y-575,h.y-162);
 if(openT>0){cam.x=clamp(cam.x,px-12,px+12);cam.y=clamp(cam.y,py-9,py+9)}
}
function fieldStep(){
 let h=hero,d=signDir(),old=h.y,prev=h.x;
 if(restoreT){restoreT-=dt;if(restoreT<=0)spawn(true);return}
 if(gateT){gateT-=dt;if(gateT<=0){gateT=0;reset();field=false;mode='play';fade=.4;sync()}return}
 for(const k of ['land','coyote','buffer','cd'])h[k]=Math.max(0,h[k]-dt);
 updateDash(h);
 tickFree(h);
 if(h.grab)pullStep();else if(h.link?.rt)takeRide(h);else if(h.link?.sky)rideTick(h);else if(h.link){
  const a=h.link,t=Math.min(1,(a.t+=dt)/.64),f=t*t*(3-2*t);
  h.x=a.ox+(a.x-a.ox)*f;h.y=a.oy+(decks[a.to].y-a.oy)*f-201*sin(PI*t);
  if(t===1){h.link=null;h.floor=a.to;h.ground=true;landSeries(h);h.airJump=!!levels.jump;chargeDash(h);h.land=.075;emit('heavy-landing',h.x,h.y,.73,h.dir,1.5);globalThis.starAudio?.cue('land')}
 }else{
  if(h.dash){
   const n=h.dash,N=MOVE.dashTicks;
   h.vx=h.dashDir*MOVE.distance*(.4/N+.6*(2*n-1)/(N*N))/dt;h.vy=0
  }else{
   if(d)h.dir=d;
   const accel=h.ground?(d?4600:9000):d?2410:1680;
   h.vx+=clamp(stride()-h.vx,-accel*dt,accel*dt);
   h.vy=Math.min(1330,h.vy+2130*dt)
  }
  h.x=clamp(h.x+h.vx*dt,41,(underground?railEnd:WIDTH)-32);h.y+=h.vy*dt;
  if(locked){
   h.x=clamp(h.x,ROOM.left+15,ROOM.right-15);
   if(h.y<176){h.y=176;h.vy=Math.max(0,h.vy)}
  }else if(!underground&&roomLeft()&&h.x>3880&&h.y<760)h.x=3880;
  let floor=null;
  if(h.vy>=0)for(const p of (underground?railDecks:decks)){
   if(h.x>=p.x-9&&h.x<=p.x+p.w+9&&old<=p.y+.001&&h.y>=p.y&&(!floor||p.y<floor.y))floor=p
  }
  if((locked||openT>.65)&&!floor&&h.x>4160&&h.x<4300&&old<=500&&h.y>=500)floor=decks[8];
  if(floor){
   if(!h.ground&&h.vy>300){h.land=.072;emit('heavy-landing',h.x,floor.y,.64,1,1.5);globalThis.starAudio?.cue('land')}
   h.y=floor.y;h.vy=0;h.ground=true;h.floor=floor.id;h.coyote=.09;landSeries(h);h.airJump=!!levels.jump;
   if(h.buffer>0)fieldAction('jump')
  }else h.ground=false;
  if(h.ground&&!h.dash){
   const dist=Math.abs(h.x-prev)/ZOOM;h.striding=dist>.001;
   if(h.runDir)h.phase+=dist*ZOOM/(MOVE.run*.8);else h.walkPhase+=dist*ZOOM*299*.49/MOVE.walk
  }
 }
 trail.push({x:h.x,y:h.y-89*ZOOM,dash:h.dash?h.dashDir:0});if(trail.length>22)trail.shift();
 if(underground){stepBari();return}
 if(h.ground&&h.floor===8&&h.x>=3635&&roomLeft())lockRoom();
 updateEnemies();
 if(h.dash&&--h.dash===0)endDash();
 if(drill){
  if(!roomLeft()&&openT<.64){mode='drillDone';clearMovement();sync()}
  if(h.y>850&&!restoreT){restoreT=.25;globalThis.starAudio?.cue('down')}
  updateCamera();fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);return
 }
 if(h.ground){
  if(visits.at(-1)!==h.floor)visits.push(h.floor);
  points.forEach(([x,id],i)=>{
   if(i>checkpoint&&id===h.floor&&h.x>=x-95&&!(i>=3&&roomLeft())){
    checkpoint=i;writeSave();globalThis.starAudio?.cue('ok');say(saveOK?'체크포인트 저장':'체크포인트 도착',1.15)
   }
  });
  if(h.floor===11&&!roomLeft()&&h.x>=6280){gateT=.36;clearMovement()}
 }
 shards.forEach(([x,y],i)=>{
  if(!(found&(1<<i))&&Math.hypot(h.x-x,h.y-53-y)<53){
   found|=1<<i;writeSave();globalThis.starAudio?.cue('pick');emit('hit-spark',x,y,.78,1,1.35)
  }
 });
 if(h.y>Math.min(1600,decks[h.floor].y+423)&&!h.link&&!h.grab){
  if(!restoreT)globalThis.starAudio?.cue('down');restoreT=.31;clearMovement();return
 }
 updateCamera();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames)
}
