// Same-origin fixtures only. All requests are intercepted before network access.
const {chromium}=require('playwright'),fs=require('node:fs'),zlib=require('node:zlib'),assert=require('node:assert/strict');
process.chdir(require('node:path').join(__dirname,'..'));
const read=n=>fs.readFileSync(n,'utf8'),base='http://127.0.0.1:47221/abcab/';
const saved='../web-qa/';
fs.mkdirSync(saved,{recursive:true});
(async()=>{
const b=await chromium.launch({headless:true,executablePath:process.env.BROWSER_BIN,args:['--disable-background-networking']});
try{
const p=await b.newPage({offline:true,hasTouch:true,viewport:{width:1280,height:720}});
const errors=[],calls=[],seen=[];
p.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,160))});
p.on('console',m=>{if(m.type()==='error')console.warn(m.text().slice(0,120))});
let failing=false;
const localRoute=async route=>{
 const u=route.request().url(),rel=u.slice(base.length),f=!rel||rel.endsWith('/')?rel+'index.html':rel;
 if(!u.startsWith(base)||!/^(?:(?:pc|mobile)\/)?index\.html$|^media\/[a-zA-Z0-9.-]+$/.test(f)||!fs.existsSync(f)){errors.push(u);return route.abort()}
 const body=fs.readFileSync(f),size=/\.(html|js)$/.test(f)?zlib.gzipSync(body).length:body.length;
 calls.push([f,size]);if(failing&&f.startsWith('media/city.'))return route.abort();
 if(f.startsWith('media/academy.'))await new Promise(r=>setTimeout(r,450));
 return route.fulfill({path:f,contentType:({html:'text/html; charset=utf-8',js:'application/javascript',webp:'image/webp',mp3:'audio/mpeg',wav:'audio/wav'})[f.split('.').pop()]})
};
await p.route('**/*',localRoute);
await p.addInitScript(()=>{window.requestAnimationFrame=f=>{window.frame=f;return 1}});
const q=s=>p.evaluate(s),tap=k=>p.keyboard.press(k),wait=async s=>{for(let n=0;n<350;n++){if(await q(s))return;await p.waitForTimeout(25)}throw Error("timeout "+s)};
const settle=async()=>{await wait('loaded&&!webMedia.hold()');await q('chapterRender();starAudio.tick()')};
const snap=async n=>{await settle();await p.screenshot({path:saved+n+'.jpg',quality:88})};
await p.goto(base);await wait('window.frame&&loaded');
console.log('START',calls.length,calls.reduce((n,a)=>n+a[1],0),calls.map(a=>a[0].split('.')[0]).join(' '));
assert(!calls.some(a=>/retake|academy|bari|chase/.test(a[0])));
await q('window.frame(0);window.frame(20)');if(await q('awaitingStart'))await tap('Enter');
await snap('opening');await tap('Escape');assert(await q('webMedia.hold()'));await tap('Enter');assert.equal(await q('scene'),'title');
await snap('title');console.log('Home ready, before gameplay',calls.reduce((n,a)=>n+a[1],0));
assert(!calls.some(a=>/retakeVO|bariVO|chase|sprint/.test(a[0])));
for(let j=0;j<11;j++){await tap('ArrowRight');await settle()}
await tap('Escape');await tap('Enter');await snap('act');await tap('Escape');await snap('intro');
await q("startNew(true,'title');openShop('firstLesson')");await snap('store');
await tap('8');await tap('Enter');await tap('Escape');await settle();await tap('Escape');
await q('window.auto1='+read('src/play.js')+';auto1.bonus=true; window.auto2='+read('src/pilot2.js')+';auto2.walkThrough=true;window.auto3='+read('src/pilot3.js')+';window.nn=0;window.tt=0');
for(let i=0;i<320;i++){
 const state=await p.evaluate(()=>{
  const press=(code,down=true)=>document.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,bubbles:true}));
  const tap=code=>{press(code);press(code,false)};
  const stage=()=>scene+' '+completedChapters+' '+(rail?.cp||0)+' '+(boss?.intro?.kind||'');
  const old=stage();
  if(scene==='clear3')return 'DONE';
  if(scene==='clear'||scene==='clear2'){tap('Enter');window.nn=0}
  for(let j=0;j<90;j++){
   if(webMedia.hold()||old!==stage())break;
   if(scene==='practice'){
    if(elapsed>.45&&practiceX<796&&!walkKeys.right)press('ArrowRight');
    if(practiceX>=796&&walkKeys.right)press('ArrowRight',false)
   }else if(scene==='signal'){
    const a=lampState;
    if(a.phase==='input'&&a.age>.47+a.index*.53){const key=sequence()[a.index];tap(key===0?'Space':key===-1?'ArrowLeft':'ArrowRight')}
   }else if(scene!=='game'&&elapsed>.65&&!(scene==='recording'&&!lineNo&&!rail.exit.arrived)){
    if(choosing()&&!selected)tap('ArrowDown');tap('Enter')
   }
   for(let z=0;z<4;z++){if(scene==='game')[auto1,auto2,auto3][completedChapters](window.nn++);chapterTick()}
   if(!webMedia.hold()&&j%21===0){chapterRender();starAudio.tick()}
  }
  return stage()
 });
 await settle();
 if(!seen.includes(state)){console.log(state);seen.push(state)}
 if(state==='DONE')break;
}
assert.deepEqual(await q('[scene,completedChapters,balance(),levels.volley,boss.hp]'),['clear3',3,9,1,0]);
await snap('clear');assert.deepEqual(await q('starAudio.info().errors'),[]);
console.log('PASS FULL',calls.reduce((n,a)=>n+a[1],0),'bytes');
await p.setViewportSize({width:844,height:390});await p.reload();await wait('window.frame&&loaded');
if(await q('awaitingStart'))await p.locator('#startGate').tap({timeout:3000});
await p.locator('#dialog').tap();await settle();await snap('mobile');
assert.equal(await q('completedChapters'),3);
await p.touchscreen.tap(210,212);await settle();assert(await q('rail.take&&rail.replay'));
await tap('Escape');await settle();assert(await q('scene==="game"&&rail.take&&!!art.walk'));await snap('resume');
// Exercise native keyboard and pointer handlers from the same checkpoint fixture.
const cp="rail.cp=1;rail.mask=63;rail.bridge=true;spawnTake(false);chapterRender()";
await q(cp);await tap('ArrowRight');await p.keyboard.down('ArrowRight');await tap('z');await p.keyboard.up('ArrowRight');
assert.equal(await q('hero.grab.m.id'),6);
await q(cp);await p.locator('#hook').tap();assert.equal(await q('hero.link.i'),2);
await p.locator('#hit').tap();await q('for(let i=0;i<94;i++)chapterTick()');assert(await q('hero.link.kick'));await snap('kick');
await q('for(let i=0;i<11;i++)chapterTick()');
assert.equal(await q("combatLog.filter(a=>a[0]==='starKick').length"),1);await snap('impact');
console.log('PASS keyboard direction and touch Z-X field impact');
// Real multi-touch pointer capture. The left thumb stays down while the right
// thumb alternates between Z, X, jump and dash. No simultaneous third contact.
const cdp=await p.context().newCDPSession(p),boxes={};
for(const name of ['left','dash','jump','hook','hit']){
 const box=await p.locator('#'+name).boundingBox();
 boxes[name]={x:box.x+box.width/2,y:box.y+box.height/2,id:name==='left'?1:2};
 assert(box.width>90&&box.height>90);
}
assert.equal(await p.locator('#right').isVisible(),false);
assert(boxes.jump.x>422&&boxes.jump.x<boxes.dash.x&&boxes.dash.x<boxes.hit.x);
assert(boxes.dash.y<boxes.jump.y&&boxes.jump.y<boxes.hook.y);
assert(Math.abs(boxes.hook.x-boxes.dash.x)<1&&Math.abs(boxes.jump.y-boxes.hit.y)<1);
const dead=await p.evaluate(b=>{
 const inside=(x,y)=>document.elementFromPoint(x,y)?.id;
 const x=b.dash.x,y=b.jump.y,r=b.hit.x-x,fail=[];
 for(const [name,v] of Object.entries(b))if(inside(v.x,v.y)!==name)fail.push(name);
 for(let j=-98;j<=98;j+=2)for(let i=-98;i<=98;i+=2){
  if(Math.abs(i)+Math.abs(j)>r*2-2)continue;
  const id=inside(x+i,y+j);
  if(!['dash','hook','hit','jump'].includes(id))fail.push([i,j,id]);
  else if(Math.abs(Math.abs(j)-Math.abs(i))>2){
   const expect=Math.abs(i)>Math.abs(j)?i>0?'hit':'jump':j>0?'hook':'dash';
   if(expect!==id)fail.push([i,j,id,expect])
  }
 }
 return fail.slice(0,5)
},boxes);
assert.deepEqual(dead,[]);
console.log('PASS full diamond surface, centres, edges, layout');
const stick=boxes.left;
for(const [name,x,y] of [['right',58,0],['west',-58,0],['north',0,-58],['south',0,58],['ne',45,-45],['tiny',4,0],['soft',30,0],['middle',47,0]]){
 boxes[name]={x:stick.x+x,y:stick.y+y,id:1}
}
const fingers=(type,...ids)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ids.map(k=>boxes[k])});
const down=(direction='right')=>fingers('touchStart',direction),up=()=>fingers('touchEnd');
const other=async(id,dir='right')=>{await fingers('touchStart',dir,id);await fingers('touchEnd',id)};
const advanceTicks=n=>q('for(let i=0;i<'+n+';i++)chapterTick()');
const slide=async name=>{await fingers('touchMove',name);await p.waitForTimeout(50)};
await q(cp);await down('soft');await advanceTicks(12);
assert(await q('hero.runDir===0&&hero.vx===MOVE.walk*speedFactor()'));await snap('walk-stick');
await slide('right');await advanceTicks(16);
assert(await q('hero.runDir===1&&hero.vx===MOVE.run*speedFactor()&&!hero.dash'));await snap('run-stick');
await slide('middle');assert.equal(await q('hero.runDir'),1);
await slide('soft');await advanceTicks(12);assert(await q('hero.runDir===0&&hero.vx===MOVE.walk*speedFactor()'));
await slide('middle');assert.equal(await q('hero.runDir'),0);
await slide('west');await advanceTicks(26);assert(await q('hero.runDir===-1&&hero.vx===-MOVE.run*speedFactor()'));
await up();await advanceTicks(12);assert(await q('hero.vx===0&&!hero.runDir&&!keys.stick'));
await q(cp);await down('soft');await up();await down('soft');assert.equal(await q('hero.runDir'),0);await up();
console.log('PASS continuous walk, run, hysteresis, reversal, stop and shallow double tap');
await q(cp);await down('tiny');assert(await q('!signDir()&&!keys.stick'));
await fingers('touchMove','right');await p.waitForTimeout(50);assert.equal(await q('signDir()'),1);
await fingers('touchMove','west');await p.waitForTimeout(50);assert.equal(await q('signDir()'),-1);
await fingers('touchMove','north');await p.waitForTimeout(50);await advanceTicks(8);
assert(await q('!signDir()&&hero.ground&&hero.y===520&&takeTarget()===2'));
await snap('pad-aim');await other('hook','north');assert(await q('hero.link.i===2&&!hero.grab'));await up();
await advanceTicks(80);assert(await q('hero.link?.hang&&hero.link.touchHeld'));
await p.locator('#hook').tap();await advanceTicks(12);assert(await q('hero.floor===4&&hero.ground&&hero.y===360'));
await down('south');await advanceTicks(2);assert(await q('hero.ground&&canDrop(hero)&&targetMob().id===6'));
await snap('pad-down');await other('jump','south');assert(await q('!hero.ground&&hero.vy>0'));await up();
await advanceTicks(48);assert(await q('hero.ground&&hero.floor===2&&hero.y===520'));
await q(cp);await down('south');await other('jump','south');assert(await q('hero.vy<0'));await up();
await q(cp);await down('ne');assert(await q('hero.ground&&!keys.jump&&takeTarget()===-1&&targetMob().id===6'));await up();
await q(cp);await down('west');await other('hook','west');assert(await q('!hero.link&&!hero.grab'));await up();
await q(cp);await down('north');await other('hook','north');await up();await advanceTicks(82);
await p.locator('#hook').tap();await advanceTicks(12);
await down('south');await other('hook','south');assert.equal(await q('hero.grab.m.id'),6);await up();
await q(cp);await down();await fingers('touchCancel');assert(await q('!signDir()&&!keys.stick'));
console.log('PASS neutral, reversal, up aims without jump, diagonal nearest, down-Z, single-floor drop, solid ground, cancel');
await q(cp);await down();await snap('pad-ready');await other('hook');await advanceTicks(108);
assert(await q('keys.right&&!keys.hook&&hero.grab?.touchHeld&&hero.grab.latched&&hero.grab.m.id===6'));
await snap('hold');await other('hit');await advanceTicks(22);
assert(await q("combatLog.some(row=>row[0]==='strike'&&row[1]===6)&&keys.right"));
await other('dash');assert(await q('hero.dash&&!hero.grab&&keys.right'));await up();
assert(await q('!keys.right&&!keys.dash&&!keys.hit&&!keys.hook'));
await q(cp);await down();await other('hook');await advanceTicks(36);
await other('hook');assert(await q('!hero.grab&&keys.right&&!keys.hook'));await up();
await q(cp);await down();await other('jump');await advanceTicks(8);assert(await q('hero.vy<0&&keys.right'));
await other('dash');assert(await q('hero.dash>0&&hero.dashDir===1&&keys.right'));await up();
await q(cp);await down();await other('hook');await advanceTicks(32);await up();
await p.locator('#pause').tap();assert(await q('exitBox.open&&!hero.grab?.touchHeld'));
await tap('Escape');await settle();await advanceTicks(10);assert(await q('!hero.grab&&!keys.hook'));
console.log('PASS two thumbs: hold for 900ms, X, dash escape, second tap, jump-dash, menu release');

// Touch Z on an ordinary star must keep the wire after the flight.
await q(cp);await down('north');await other('hook','north');await up();
await advanceTicks(77);assert(await q("hero.link?.hang&&hero.link.i===2&&!hero.ground&&!keys.hook"));
await advanceTicks(90);assert(await q("hero.link?.hang&&!hero.grab&&hero.grabs===0"));
await snap('field-star-held');
await p.locator('#hit').tap();await advanceTicks(25);
assert(await q("hero.link?.kick&&!combatLog.some(e=>e[0]==='starKick')"));
await advanceTicks(1);assert(await q("!hero.link&&combatLog.filter(e=>e[0]==='starKick').length===1"));
await q(cp);await p.locator('#hook').tap();await advanceTicks(96);
await p.locator('#hook').tap();assert(await q("!hero.link&&fieldStarWindow(hero)&&!hero.grab"));
await advanceTicks(34);await p.locator('#hit').tap();assert(await q("hero.link?.kick"));
await advanceTicks(26);assert(await q("hero.lance&&!hero.link"));
console.log('PASS field star hold, manual release, grace and one kick');
// A mobile hold belongs to the target, not to an individual X animation.
const loadout=await q('levels.volley');
for(const level of [0,1,2,3]){
 await q(cp+';levels.volley='+level);await down('right');await other('hook');await up();
 await advanceTicks(35);await p.locator('#hit').tap();await advanceTicks(90);
 assert(await q("hero.grab?.touchHeld&&hero.grab.m.id===6&&hero.grab.latched&&!keys.hook"));
 assert.equal(await q("combatLog.filter(e=>e[0]==='strike').length"),1);
 if(level===1)await snap('field-mob-held');
 const hp=await q('foes[6].hp');
 await p.locator('#hook').tap();await advanceTicks(1);
 assert(await q("!hero.grab&&!keys.hook"));assert.equal(await q("foes[6].hp"),hp);
}
await q(cp+';levels.volley='+loadout);
console.log('PASS mobile hold after single X and no extra release damage');
// Holding the star is not invulnerability. Inputs that cannot execute do not release it.
for(const action of ['jump','dash','empty','pause','damage']){
 await q(cp);await p.locator('#hook').tap();await advanceTicks(90);
 assert(await q('hero.link?.hang&&hero.link.touchHeld'));
 if(action==='damage'){
  await advanceTicks(220);
  assert(await q("!hero.link&&hero.hp<maxHealth()&&combatLog.some(e=>e[0]==='hurt')"));
 }else if(action==='pause'){
  await p.locator('#pause').tap();await tap('Escape');await settle();await advanceTicks(10);
  assert(await q('!hero.link&&!keys.hook'));
 }else if(action==='empty'){
  await q('hero.stock=0');await p.locator('#dash').tap();
  assert(await q('hero.link?.touchHeld&&!hero.dash'));
 }else{
  await p.locator('#'+action).tap();await advanceTicks(2);
  assert(await q('!hero.link&&(hero.dash||hero.vy<0)'));
 }
}
await q(cp);await down();await other('hook');await up();await advanceTicks(36);
await p.locator('#hit').tap();await advanceTicks(165);
assert(await q("!hero.grab&&combatLog.some(e=>e[0]==='interrupted')&&hero.hp<maxHealth()"));
await q(cp+';levels.volley=1');await down();await other('hook');await up();await advanceTicks(32);
for(let i=0;i<4;i++)await p.locator('#hit').tap();
await advanceTicks(118);
assert.deepEqual(await q("combatLog.filter(e=>e[0]==='strike').map(e=>e[2])"),[1,2,3]);
assert(await q('hero.grab?.touchHeld&&hero.grab.m.hp>0'));
await p.locator('#hook').tap();await advanceTicks(2);assert(await q('!hero.grab&&foes[6].hp===8'));
await q(cp+';levels.volley='+loadout);
console.log('PASS star exits, failed dash, incoming fire and three-hit cap');

assert.deepEqual(errors,[]);console.log('PASS reload, touch and direct chapter 03');
const bridgeStart="rail.cp=0;rail.mask=3;rail.bridge=false;spawnTake(false);hero.x=1730;cam.x=1400;chapterRender()";
await q(bridgeStart);
await p.locator('#hook').tap();await advanceTicks(30);
assert(await q("hero.link.i===0&&!hero.grab&&!keys.hook"));
await p.locator('#hook').tap();await advanceTicks(47);
assert(await q("hero.link.i===1&&!hero.grab&&!keys.hook"));await snap('second-star');
await advanceTicks(77);assert(await q("rail.bridge&&hero.grabs===0&&hero.link?.touchHeld&&hero.link.hang"));
await p.locator('#hook').tap();assert(await q("!hero.link&&fieldStarWindow(hero)"));
await q(bridgeStart);await p.locator('#hook').tap();await advanceTicks(230);
assert(await q('hero.link?.i===0&&hero.link.hang&&hero.link.touchHeld'));
await p.locator('#hook').tap();await advanceTicks(85);
assert(await q('hero.link?.i===1&&hero.link.hang&&hero.link.touchHeld&&rail.bridge'));
await p.locator('#hit').tap();await advanceTicks(26);
assert(await q("hero.lance&&combatLog.filter(e=>e[0]==='starKick').length===1"));
await q(bridgeStart);await p.locator('#hook').tap();await advanceTicks(20);await p.locator('#hit').tap();
await advanceTicks(134);assert(await q("rail.bridge&&hero.link.kick&&hero.grabs===0"));
await advanceTicks(26);assert(await q("hero.lance&&combatLog.some(a=>a[0]==='starKick')"));
console.log("PASS two mobile Z taps for two stars; Z-X for transfer into impact");

// Isolated platform fixtures exercise the same touch events on the first two maps.
await q("enterBari();rail.cp=2;rail.mask=7;spawnBari(false);playBari();Object.assign(hero,{x:3400,y:345,floor:4})");await settle();
await down('south');await other('jump','south');await up();await advanceTicks(44);
assert(await q('hero.ground&&hero.floor===1&&hero.y===480'));
await q("underground=false;rail=null;checkpoint=2;cleared=7;garageDone=true;spawn(true);setScene('game');Object.assign(hero,{x:3220,y:630,floor:7})");await settle();
await down('south');await other('jump','south');await up();await advanceTicks(62);
assert(await q('hero.ground&&hero.floor===5&&hero.y===890'));
await q("setScene('practice')");await settle();await down();await advanceTicks(14);assert(await q('walkKeys.right&&practiceX===222&&art.sprint'));await snap('practice-sprint');await up();
assert(await q('!walkKeys.right&&!keys.stick'));
console.log('PASS upper floors in chapters 1 and 2 and practice stick release');
const checkPracticeSize=async()=>{
 // Measure the actual painted silhouette. Both feet lift in sprint frames 0 and 5,
 // so compare the crown to the fixed ground line, not to the lowest flying foot.
 const measure=()=>p.evaluate(()=>{
  c.save();c.resetTransform();c.clearRect(0,0,300,260);
  actor('walk',150,220,180,dir,travel,practiceDirection()!==0);
  const pixels=c.getImageData(0,0,300,260).data;c.restore();chapterRender();
  let top=260,foot=0;
  for(let i=3;i<pixels.length;i+=4)if(pixels[i]>220){
   const y=Math.floor(i/1200);top=Math.min(top,y);foot=Math.max(foot,y+1)
  }
  return [220-top,foot-220]
 });
 const still=await measure();
 await down('soft');await advanceTicks(20);const walk=await measure();await snap('practice-walk');
 await slide('right');await advanceTicks(10);await snap('practice-sprint');
 const samples=[];
 for(let i=0;i<10;i++){
  await q('travel=(sprintKeys['+i+']+.01)*MOVE.run*.8');samples.push(await measure())
 }
 await slide('west');await advanceTicks(12);const left=await measure();
 await slide('soft');await advanceTicks(2);const back=await measure();
 await up();const stop=await measure();
 console.log('Practice [crown above ground, foot offset]',JSON.stringify({still,walk,samples,left,back,stop}));
 for(const [h] of [still,walk,...samples,left,back,stop])assert(Math.abs(h-180)<=7,'practice height '+h);
 for(const [,foot] of [still,walk,back,stop,...samples.filter((_,i)=>i!==0&&i!==5)])assert(Math.abs(foot)<=3);
 assert(await q('!walkKeys.right&&!walkKeys.left&&!keys.stick'));
};
await checkPracticeSize();

// One tap must survive pointerup. Focus swings on a rope, Bari and Retake use timed star rides.
const focusStart="underground=false;rail=null;field=false;reset();mode='play';setScene('game');beginCombat()";
const zTap=()=>p.locator('#hook').tap(),xTap=()=>p.locator('#hit').tap();
const focusReady=async()=>{
 await q(focusStart);await settle();await zTap();assert(await q('introLocked()&&!hero.rope&&!hero.touchRope&&!keys.hook'));
 await advanceTicks(312);assert(await q('!introLocked()&&!hero.rope'))
};
await focusReady();await zTap();await advanceTicks(120);
console.log('Focus after 1s',await q('[!!hero.rope,keys.hook,hero.swing,hero.charge]'));
await snap('focus-touch');
assert(await q('hero.rope===anchors[0]&&hero.touchRope&&hero.swing>.99&&!keys.hook'));
await zTap();await advanceTicks(2);assert(await q('!hero.rope&&!hero.touchRope&&!keys.hook&&hero.charge>0'));
await focusReady();await down('north');await other('hook','north');await advanceTicks(51);
assert(await q('hero.rope===anchors[0]'));
await other('hit','north');await up();assert(await q('hero.attack?.power&&!hero.rope&&!hero.touchRope&&!keys.hook'));
await advanceTicks(50);assert(await q("logs.filter(e=>e[0]==='star').length===1"));
for(const key of ['jump','dash','pause','hurt']){
 await focusReady();await zTap();await advanceTicks(35);assert(await q('!!hero.rope'));
 if(key==='hurt')await q('hurt(boss.x)');
 else await p.locator('#'+key).tap();
 if(key==='pause'){assert(await q('exitBox.open'));await tap('Escape');await settle()}
 await advanceTicks(2);assert(await q('!hero.rope&&!hero.touchRope&&!keys.hook'),key);
}
console.log('PASS Focus intro, Z latch, second tap, two-thumb X, jump, dash, pause, damage');
await q("enterBari();rail.cp=6;rail.mask=railTotal;spawnBari(false);playBari();rail.boss=true;flight(boss,0)");await settle();
await zTap();await advanceTicks(168);console.log('Bari after 1.4s',await q('[!!hero.link?.attached,keys.hook,boss.state]'));
assert(await q('hero.link?.sky&&hero.link.attached&&!keys.hook'));await xTap();await advanceTicks(34);
assert(await q("combatLog.filter(e=>e[0]==='motor'&&e[1]==='sky').length===1"));
await q("enterTake();finishLines();rail.cp=3;rail.mask=killedThrough(20);rail.bridge=true;spawnTake(false);playBari();hero.x=9690;rail.introduced=true;chapterTick()");await settle();
await advanceTicks(350);assert(await q("rail.boss&&boss.state==='warn'"));
await zTap();await advanceTicks(95);console.log('Retake hang',await q('[!!hero.link?.hang,keys.hook,boss.state]'));
assert(await q('hero.link?.hang&&!keys.hook'));await xTap();
assert(await q('hero.link.armed'));await advanceTicks(254);assert(await q('boss.hp<90'));
console.log('PASS Bari ride and Retake safe star, X from each boss star');

// The explicit editions share the root save. The PC layout must win on a
// touchscreen, and /mobile/ must show the stick even on a mouse-only machine.
const snapshot=await q('JSON.stringify([completedChapters,levels,balance()])');
for(const edition of ['pc','mobile']){
 await p.goto(base+edition+'/');await wait('window.frame&&loaded');
 assert.equal(await q('controlEdition'),edition);
 assert.equal(await q('!!thumbPad'),edition==='mobile');
 assert.equal(await q('JSON.stringify([completedChapters,levels,balance()])'),snapshot);
 if(await q('awaitingStart'))await tap('Enter');
 await tap('Escape');await settle();
 await q("enterTake();finishLines();rail.cp=1;rail.mask=63;rail.bridge=true;spawnTake(false)");await settle();
 assert.equal(await p.locator('#right').isVisible(),edition==='pc');
 if(edition==='pc'){
  await p.keyboard.down('ArrowRight');assert.equal(await q('hero.runDir'),0);await p.keyboard.up('ArrowRight');
  await p.keyboard.down('ArrowRight');assert.equal(await q('hero.runDir'),1);await p.keyboard.up('ArrowRight');
  await q(cp);await tap('z');await advanceTicks(80);
  assert(await q("!hero.link&&hero.ground&&hero.floor===4&&fieldStarWindow(hero)"));
  await q(cp);console.log('PASS PC keyboard walk, double tap run and automatic star landing');
  await p.keyboard.down('ArrowRight');await p.keyboard.down('z');await advanceTicks(30);
  assert(await q('hero.grab?.latched&&!hero.grab.touchHeld&&keys.hook'));
  await snap('desktop');await p.keyboard.up('z');await p.keyboard.up('ArrowRight');
  assert(await q('!hero.grab&&!keys.hook'));
  await focusReady();await p.keyboard.down('z');await advanceTicks(90);
  assert(await q('hero.rope&&keys.hook&&!hero.touchRope'));
  await p.keyboard.up('z');assert(await q('!hero.rope&&!keys.hook'));
  await zTap();assert(await q('!hero.rope&&!hero.touchRope'))
 }else{
  await down('north');await snap('mobile-joystick');await other('hook','north');
  assert(await q('hero.link?.i===2&&!hero.grab'));await up();await advanceTicks(137);
  assert(await q('hero.link?.touchHeld&&hero.link.hang'));await p.locator('#hook').tap();
  assert(await q('!hero.link&&!keys.hook'));
  await focusReady();await zTap();await advanceTicks(135);
  assert(await q('hero.touchRope&&hero.rope===anchors[0]&&!keys.hook'));
  await zTap();assert(await q('!hero.touchRope&&!hero.rope'));
  console.log('PASS explicit PC hold/release and mobile tap/re-tap on Focus')
 }
 assert.deepEqual(await q('starAudio.info().errors'),[])
}
const pc=await b.newPage({offline:true,hasTouch:false,viewport:{width:1280,height:720}});
pc.on('pageerror',e=>errors.push(e.message));
await pc.route('**/*',localRoute);
const waitLive=async fn=>{for(let i=0;i<200;i++){if(await pc.evaluate(fn))return;await pc.waitForTimeout(50)}throw Error('live page timeout '+fn)};
for(const edition of ['','mobile/']){
 await pc.goto(base+edition);await waitLive(()=>typeof loaded!=='undefined'&&loaded);
 assert.equal(await pc.evaluate(()=>!!thumbPad),!!edition);
 if(await pc.evaluate(()=>awaitingStart))await pc.keyboard.press('Enter');
 await pc.keyboard.press('Escape');await waitLive(()=>scene==='title'&&!webMedia.hold());
}
await pc.close();assert.deepEqual(errors,[]);
console.log('PASS auto and explicit editions, shared progress/SP/levels, PC hold and release, forced mobile stick');


failing=true;await p.reload();await wait('!document.querySelector("#refreshPage").hidden');console.log('PASS load error UI');
}finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,670));process.exitCode=1})
