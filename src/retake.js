// ACT 01 · 03. Physics and recording share the same unpaused 120 Hz clock.
const takeNames=['거울 복도','조명 다리','복층 녹화실','편집 통로','최종 편집실'];
const takeFloors=[[0,520,1980],[1980,594,1110],[3090,520,7650],[3110,360,480],[4200,360,560],[5180,345,660],[6630,355,495],[7620,345,455]];
const takeDecks=takeFloors.map(([x,y,w],id)=>({x,y,w,id,platform:id>=3}));
const takeStarts=[[170,0],[3910,2],[6130,2],[9540,2]];
const takeGates=[[1450,2],[3780,6],[4950,9],[6010,13],[7240,16],[8220,19],[9350,20]];
const takeData=[
 ['cam',707,451,0,60],['cam',1220,384,0,63],
 ['cam',3220,280,3,72],['mic',3270,473,2,72],['cam',3540,296,3,82],['mic',3640,473,2,78],
 ['cam',4250,438,2,82],['mic',4520,311,4,82],['cam',4770,426,2,82],
 ['mic',5180,476,2,84],['relay',5560,279,5,63],['cam',5580,451,2,105],['cam',5780,288,5,82],
 ['cam',6510,423,2,84],['mic',6760,309,6,84],['cam',7030,448,2,88],
 ['mic',7560,474,2,84],['cam',7790,271,7,86],['cam',8040,424,2,88],['ram',8940,465,2,176]
];
const takeStars=[[2290,213,2420,335],[2780,172,3098,360],[4140,184,4300,360],[5140,176,5330,345],[6580,187,6710,355],[7520,166,7680,345],[8530,201,8610,317]];
const reelStars=[[9700,176],[10090,178],[9900,365]];
function readTake(s){
 if(!s||!Number.isInteger(s.cp)||!takeStarts[s.cp]||!Number.isInteger(s.mask)||s.mask<0||typeof s.bridge!=='boolean')return null;
 const must=[0,6,13,20][s.cp],max=[6,13,20,20][s.cp];
 if(s.mask>killedThrough(max)||(s.mask&killedThrough(must))!==killedThrough(must))return null;
 if(s.bridge&&(s.mask&3)!==3||!s.bridge&&s.mask>3)return null;
 for(const [,i] of takeGates)if(s.mask>>i&&(s.mask&killedThrough(i))!==killedThrough(i))return null;
 if((s.mask&2048)&&!(s.mask&1024))return null;
 return {cp:s.cp,mask:s.mask,bridge:s.bridge}
}
function enterTake(){
 if(completedChapters<2||drill)return;
 const replay=completedChapters>=3,resume=!replay&&readTake(takeSlot);
 railDecks=takeDecks;underground=true;message=null;confirmFromMap=screenMap=false;
 rail={take:true,replay,cp:0,mask:0,bridge:false,...(resume||{}),seen:new Set(),falls:0};
 spawnTake(false);
 if(resume)return playBari();
 lines=[seat?act('shock',['y','원이야, 화면 속 네가 나 봤어.','나한테 뭐 잘못한 거 있니?']):act('shock',['s','원이야, 저기 너 또 온다.','방금 나랑 눈 마주쳤어.']),
 act('dry',['w','삼촌, 앞 좀 보세요.','진짜 저는 여기 있잖아요.'])];setScene('takeOpen')
}
function takeEnding(){
 lines=[act('shock',['y','원이야, 뒤에 또 너 있는 거 아니지?']),act('neutral',['w','거울 좀 봐 주세요. 뭐 보여요?']),
 act('dry',['y','……나.']),act('laugh',['w','그럼 됐어요. 안전벨트 매세요.']),act('shock',['s','잠깐. 우리 어디 가는데?']),
 act('laugh',['w','멤버들 데리러요.','이번엔 제가 운전할게요.'])];setScene('takeOutro')
}
function spawnTake(restore){
 const r=rail,[x,id]=takeStarts[r.cp];
 reset();field=true;mode='play';restoreT=gateT=0;screenMap=false;fade=restore?.28:0;
 Object.assign(hero,{x,y:520,floor:id,buffer:0,coyote:0,link:null});resetFoes();locked=false;message=null;
 Object.assign(r,{boss:false,finish:0,radio:null,queue:[],trace:[],echo:null,recWait:1.3,checkpointFlash:0,escaped:false,firstStar:false,lastStar:-1});
 foes=takeData.map(([kind,x,y,floor,full],id)=>({kind,x,y,baseY:y,floor,full,id,hp:r.mask&(1<<id)?0:full,room:false,armored:true,
 delay:1.19+id%3*.34,warn:0,angle:0,blink:0,state:'guard',timer:.78,dir:-1}));
 boss={x:10400,y:439,state:'idle',hp:90,full:90,phase:1,hit:0,t:0,trail:[],cut:-1};
 cam={x:clamp(x-350,0,9460),y:0,base:520,lead:0};
 if(restore){r.falls++;say('저장 지점으로 돌아왔어요',1)}
 sync()
}
function takeActive(m){
 const i=m.id;
 if(i<2)return true;
 if(i<6)return rail.bridge&&passed(2);
 if(i<13)return rail.cp===1&&(i<9||passed(9));
 return rail.cp===2&&(i<16||passed(i<19?16:19))
}
function takeZone(){return rail.cp?rail.cp+1:hero.x<1450?0:1}
function takeAimLimit(){return takeZone()===0||rail.echo?1:2}
function takeTalk(id,...rows){
 if(rail.seen.has(id))return;
 rail.seen.add(id);rail.queue.push(...rows)
}
function takePoint(i){
 if(i<=rail.cp)return;
 rail.cp=i;rail.checkpointFlash=1.5;hero.hp=maxHealth();chargeDash(hero);shots=[];rail.echo=null;rail.trace=[];
 globalThis.starAudio?.cue('ok');storeBari()
}
function takeTarget(){
 const h=hero,r=rail;
 if(h.grab||h.hurt||restoreT||r.finish||r.escaped)return -1;
 if(r.boss){
  if(h.link?.kick||!boss.hp||boss.state==='change')return -1;
  if(boss.state==='return')return h.link?.i===boss.back?-1:boss.back;
  if(boss.state==='warn')return h.link?.i===boss.safe?-1:boss.safe;
  if(h.link&&['play','copy','weak'].includes(boss.state))return -1;
  if(h.link?.i===2||!h.link&&h.y>391)return boss.safe??0;
  return 2
 }
 if(h.link)return h.link.i===0?1:-1;
 if(passed(2)&&h.x>=1980-465*reachFactor()&&h.x<3080)return r.firstStar&&h.x>=2350?1:0;
 return takeAim().star
}
// Use the same chest pivot and world-space units for BOTH kinds of target.
// The route of the bridge and mandatory safe stars belong to takeTarget above.
function takeDistance(x,y,d){
 const dx=x-hero.x;
 return Math.hypot(dx,y-(hero.y-54))+(d&&dx*d<0?4096:0)
}
function takeAim(){
 const h=hero,r=rail,d=signDir(),mob=targetMob(d);
 const star=takeStars.findIndex(([x,y],i)=>i>=2&&r.bridge&&passed([0,0,6,9,13,16,19][i])&&
  h.x>=[0,0,3860,4950,6080,7240,8220][i]&&x-h.x<=510*reachFactor()&&h.x<=x+125&&
  h.y>=y+45&&(r.lastStar!==i||h.y>395&&(d!==0||keys.stick)));
 if(star<0)return {star:-1,mob};
 const [sx,sy]=takeStars[star];
 if(keys.stick){
  const dist=stickDistance(sx-h.x,sy-h.y+54);
  if(!Number.isFinite(dist)||mob&&stickDistance(mob.x-h.x,mob.y-h.y+54)<dist)return {star:-1,mob}
  return {star,mob:null}
 }
 if(d&&mob&&takeDistance(mob.x,mob.y,d)<takeDistance(sx,sy,d))return {star:-1,mob};
 return {star,mob:null}
}
function fieldKickTarget(h){
 let best=null,score=Infinity;
 for(const m of foes){
  if(!available(m)||railProtected(m))continue;
  const dx=m.x-h.x,dy=m.y+53-h.y,d=Math.hypot(dx,dy);
  if(d>535||m.x<cam.x+18||m.x>cam.x+1262)continue;
  const weight=d+(dx*(signDir()||1)<-32?145:0);
  if(weight<score){best=m;score=weight}
 }
 return best
}
function takeThrust(h,l,m){
 const dir=m?Math.sign(m.x-h.x)||1:signDir()||1;
 const wall=rail.boss?boss.x:takeGates.find(([,n])=>!passed(n))?.[0]??9490;
 const x=clamp(m?m.x-54*dir:h.x+265*dir,takeStarts[rail.cp][0]-120,wall-34);
 const y=m?Math.min(520,m.y+53):h.y;
 h.dir=dir;h.ground=false;h.vx=h.vy=h.land=h.coyote=h.cd=0;h.kickGrace=0;
 h.link=Object.assign(l,{touchHeld:false,kick:true,t:0,ox:h.x,oy:h.y,dx:x-h.x,dy:y-h.y,dir,mark:m,
  angle:Math.atan2(y-h.y,Math.abs(x-h.x))});
 globalThis.starAudio?.cue('ride',.56)
}
function fieldStarWindow(h){
 return !rail.boss&&!h.grab&&!h.link&&h.kickGrace>0&&!h.hurt&&!restoreT&&!h.attack&&!h.dash
}
function dropTakeStar(h){
 h.link=null;h.vx=70;h.vy=15;h.kickGrace=.42
}
function takeLink(i){
 const h=hero,flight=rail.boss?reelStars[i]:takeStars[i], [sx,sy,x=sx,y=sy+105]=flight;
 h.kickGrace=0;h.attack=null;resetFree(h);h.zQueue=[];h.vx=h.vy=h.dash=h.coyote=h.releasePose=0;h.ground=false;h.dir=Math.sign(x-h.x)||1;
 h.link={rt:true,i,sx,sy,x,y,ox:h.x,oy:h.y,t:0,dir:h.dir};
 globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.6);logs.push('takeStar'+i)
}
function takeAction(k){
 const h=hero,l=h.link,r=rail,b=boss;
 if(r.finish||r.escaped)return true;
 if(!l&&h.grab)return false;
 if(!l&&k==='hit'&&fieldStarWindow(h)){
  takeThrust(h,{rt:true},fieldKickTarget(h));return true
 }
 if(!l)h.kickGrace=0;
 if(l?.kick)return true;
 if(l?.touchHeld&&l.hang){
  if(k==='hit'&&l.i!==0){takeThrust(h,l,fieldKickTarget(h));return true}
  if(k==='jump'||k==='dash'){
   if(k==='dash'&&!h.stock)return true;
   h.link=null;h.vy=0;h.coyote=k==='jump'?.09:0;return false
  }
 }
 if(!r.boss&&l&&k==='hit'){
  l.armed=true;if(l.i===0)l.queued=true;return true
 }
 if(r.boss&&!l&&b.queued&&b.state==='rec'&&k==='hit'){b.queuedKick=true;return true}
 if(k==='hook'){
  if(l&&!l.hang){
   if(!r.boss&&l.i===0)l.queued=true;
   if(r.boss&&b.state==='return'&&l.i!==b.back){takeLink(b.back);h.link.armed=l.armed}
   return true
  }
  if(r.boss&&b.state==='rec'&&b.t<=.26){b.queued=true;return true}
  const i=takeTarget();if(i>=0){takeLink(i);if(l?.armed)h.link.armed=true;return true}
 }
 if(r.boss&&l){
  if(k==='hit'){
   if(['warn','play','return','copy','weak'].includes(b.state))l.armed=true;
   else l.buffer=.4
  }
  if((k==='jump'||k==='dash')&&!l.kick){h.link=null;h.vy=30;return false}
  return true
 }
 return false
}
function takeRide(h){
 const l=h.link,b=boss;
 if(l.kick){
  const t=Math.min(1,++l.t/26),f=t*(.58+.42*t);
  h.x=l.ox+l.dx*f;h.y=l.oy+l.dy*f;
  if(t>=1){
   const m=l.mark;
   h.link=null;h.releasePose=.115;h.vy=85;h.vx=0;h.cd=0;
   if(m&&(rail.boss?b.state==='weak':available(m)&&!railProtected(m))&&
      Math.hypot(h.x+54*l.dir-m.x,h.y-53-m.y)<25){
    h.lance={x:m.x,y:m.y,dir:l.dir,angle:l.angle,at:time,length:Math.hypot(l.dx,l.dy)};
    if(rail.boss){b.opened=true;takeHit(attackValue(38))}
    else{
     h.floor=m.floor;h.zSeen|=1<<m.id;
     breakMob(m,'star',1,true);combatLog.push(['starKick',m.id,m.hp])
    }
    globalThis.starAudio?.cue('star');hold=10*dt;shake=6
   }
  }
  return
 }
 if(l.buffer>0)l.buffer-=dt;
 if(!l.hang){
  const t=Math.min(1,++l.t/77),u=t*t*(3-2*t);
  h.x=l.ox+(l.x-l.ox)*u;h.y=l.oy+(l.y-l.oy)*u-47*sin(PI*t);
  if(t<1)return;
  globalThis.starAudio?.cue('latch');l.hang=true;l.t=0;
  if(!rail.boss&&l.i===0)rail.firstStar=true;
  if(!rail.boss&&l.i===1){rail.bridge=true;storeBari()}
  if(!rail.boss)rail.lastStar=l.i
 }
 if(!rail.boss){
  if(l.i===0&&l.queued){takeLink(1);h.link.armed=l.armed;h.link.touchHeld=l.touchHeld;return}
  if(l.i!==0&&l.armed){takeThrust(h,l,fieldKickTarget(h));return}
  if(l.touchHeld){h.y=l.y-3*(1-cos(++l.t/25));return}
  if(l.i===0){
   if(++l.t<135){h.y=l.y+4*sin(l.t/22);return}
   h.link=null;h.vx=70;h.vy=15;return
  }
  dropTakeStar(h);return
 }
 h.dir=1;h.y=l.y+3*sin(++l.t/24);
 if(b.state==='weak'&&(l.armed||l.buffer>0))takeThrust(h,l,b)

}
function takeHit(d){
 const b=boss;if(!b.hp||b.state!=='weak')return;
 b.hp=Math.max(0,b.hp-d);b.hit=.12;float('−'+d,b.x,b.y-82,gold,true);
 if(b.hp)return;
 hero.attack=null;resetFree(hero);b.trail=[];b.ghost=null;b.second=null;b.cut=-1;b.state='change';b.t=1.1;
 emit('plasma-explosion',b.x,b.y,1.3,1,1.22);globalThis.starAudio?.cue('crash');
 if(b.phase===3){
  rail.finish=1.15;clearMovement();hero.link=null;hero.lance=null;hero.releasePose=0;shots=[];trail=[];rail.echo=null;sync()
 }
}
function takeSample(){const h=hero;return {x:h.x,y:h.y,dir:h.dir,run:h.phase,air:!h.ground}}
function takeTouch(p){
 const h=hero,source=rail.boss?boss:rail.echo;
 if(!source||source.caught||h.grab&&!h.grab.latched)return;
 if(!p||h.ifr||h.dash||h.link?.kick||Math.abs(h.x-p.x)>42||Math.abs(h.y-p.y)>72)return;
 if(h.link){h.link=null;h.vy=80}
 source.caught=true;
 fieldDamage({id:'echo'})
}
function takeState(state,seconds){
 const b=boss;b.state=state;b.t=b.span=seconds;
 if(state==='rec'){b.caught=false;b.trail=[];b.opened=false;b.cut=-1;b.safe=0;b.second=b.ghost=null;b.queued=b.queuedKick=false;globalThis.starAudio?.cue('shutter')}
 if(state==='warn'){
  const clearance=([x,y])=>Math.min(...b.trail.map(p=>Math.hypot(x-p.x,y+105-p.y)));
  const scores=reelStars.map(clearance);
  b.safe=scores[0]>=scores[1]?0:1;
  if(hero.link?.i===b.safe)b.safe=1-b.safe;
  b.cut=b.phase===2?1-b.safe:-1;
  globalThis.starAudio?.cue('alert');if(b.queued){takeLink(b.safe);hero.link.armed=!!b.queuedKick}
 }
 if(state==='play'){globalThis.starAudio?.cue('sweep');if(hero.link?.i===b.cut)hero.link=null}
 if(state==='weak'&&b.caught){
  b.ghost=b.second=null;b.trail=[];b.cut=-1;
  if(hero.link){hero.link=null;hero.vy=90}
  takeState('miss',1.15);return
 }
 if(state==='weak'){b.ghost=b.second=null;b.trail=[];b.cut=-1;globalThis.starAudio?.cue('open')}
}
function takeBossTick(){
 const b=boss,h=hero;
 b.hit=Math.max(0,b.hit-dt);
 if(b.state==='rec')b.trail.push(takeSample());
 if(b.state==='play'){
  b.ghost=b.trail[clamp(Math.floor((1-b.t/b.span)*b.trail.length),0,b.trail.length-1)];takeTouch(b.ghost)
 }
 if(b.state==='copy'){b.ghost=b.second;takeTouch(b.ghost)}
 if(b.state==='weak'&&b.opened&&h.attack&&freeContact(h.attack)&&h.dir===1&&b.x-h.x<116&&Math.abs(h.y-53-b.y)<80){
  const a=h.attack;a.hit=true;freeImpact(h,a,b.x,b.y);takeHit(attackValue(freeDamage(a)));if(!b.hp)return
 }
 // Honour a kick initiated during an open core, even on the last frame.
 if(b.state==='weak'&&h.link&&(h.link.kick||h.link.armed)&&b.t<=dt)return;
 if((b.t-=dt)>1e-7)return;
 switch(b.state){
  case 'change':b.phase++;b.hp=90;
  case 'ready':case 'miss':case 'weak':if(h.link){h.link=null;h.vy=90}takeState('rec',2);break;
  case 'rec':takeState('warn',1.2-b.phase*.1);break;
  case 'warn':takeState('play',1.6);break;
  case 'play':
   b.ghost=null;b.trail=[];
   if(b.phase===3){b.second=takeSample();b.back=h.y<376?2:(h.x<9900?1:0);takeState('return',1.05);globalThis.starAudio?.cue('alert')}
   else takeState('weak',1.65);break;
  case 'return':takeState('copy',.5);break;
  case 'copy':takeState('weak',1.65);break
 }
}
function stepTake(){
 const r=rail,h=hero,b=boss;
 if(h.kickGrace>0)h.kickGrace=h.hurt?0:h.kickGrace-dt;
 if(h.dash&&--h.dash===0)endDash();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);
 txt=txt.filter(q=>(q.life-=dt)>0);
 if(r.finish){
  if((r.finish-=dt)<=0){r.finish=0;r.escaped=true;r.boss=false;fx=[];burst=[];sync()}return
 }
 if(r.escaped){clearMovement();h.dir=1;h.vx=172;h.x+=dt*172;h.walkPhase+=dt*172*299*.49/MOVE.walk;h.striding=true;if(h.x>=10645)takeEnding();return}
 if(h.y>670){restoreT=.31;clearMovement();globalThis.starAudio?.cue('down');return}
 if(r.radio)r.radio.t-=dt;
 if((!r.radio||r.radio.t<=0)&&r.queue.length){const [who,text]=r.queue.shift();r.radio={who,text,t:1.94}}
 r.checkpointFlash=Math.max(0,r.checkpointFlash-dt);
 for(const [x,n] of takeGates)if(!passed(n)){h.x=Math.min(h.x,x-34);break}
 h.x=Math.max(h.x,takeStarts[r.cp][0]-120);
 if(!r.bridge&&!h.link&&h.x>3010)h.x=3010;
 if(!r.cp&&h.x>1480)takeTalk('bridge',['y','원이야, 다음 별! 다음 별!'],['w','삼촌, 세 글자만요.'],['y','갈아타!']);
 if(h.x>=3860&&passed(6))takePoint(1);
 if(h.x>=6080&&passed(13))takePoint(2);
 if(h.x>=9460&&passed(20))takePoint(3);
 if(r.cp===3&&!r.boss&&h.ground&&h.x>9640){
  r.boss=true;r.queue=[];r.radio=null;r.trace=[];r.echo=null;shots=[];h.hp=maxHealth();chargeDash(h);
  cam.x=9460;takeState('ready',.78);
  if(!r.introduced){r.introduced=true;startBossIntro('retake');return}
 }
 if(r.boss)h.x=clamp(h.x,9500,b.x-52);
 if(!r.cp&&h.x<1450){r.trace.push(takeSample());if(r.trace.length>89)r.trace.shift()}
 if(r.cp===2&&!passed(19)){
  takeTalk('replay',['s','방금 네가 간 길로 쟤도 온다.'],['w','그럼 아래로 유도하고, 전 위로 갈게요.']);
  if(!r.echo&&(r.recWait-=dt)<=0)r.echo={t:0,path:[],p:null};
  const e=r.echo;
  if(e){
   e.t+=dt;
   if(e.t<=2)e.path.push(takeSample());
   else if(e.t>=3.1){e.p=e.path[Math.min(e.path.length-1,Math.floor((e.t-3.1)*150))];takeTouch(e.p)}
   if(e.t>=4.7){r.echo=null;r.recWait=1.4}
  }
 }else r.echo=null;
 if(!r.cp&&h.y>=593&&h.ground){say('안전망에서 Z로 별을 잡으세요',.45)}
 if(r.cp===2&&passed(19)&&!passed(20))takeTalk('ram',['ram','편집 중입니다. 정지선을 지켜 주세요!']);
 stepRam(foes[19]);updateEnemies();if(r.boss&&!restoreT)takeBossTick();
 const onBridge=h.x>1400&&h.x<2870;
 const goal=r.boss?9460:clamp(h.x-(onBridge?245:451)+signDir()*54,0,9460);
 cam.x+=clamp((goal-cam.x)*.085,-16,16)
}
