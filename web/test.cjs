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
await p.route('**/*',async route=>{
 const u=route.request().url(),f=u.slice(base.length)||'index.html';
 if(!u.startsWith(base)||!/^index.html$|^media\/[a-zA-Z0-9.-]+$/.test(f)||!fs.existsSync(f)){errors.push(u);return route.abort()}
 const body=fs.readFileSync(f),size=/\.(html|js)$/.test(f)?zlib.gzipSync(body).length:body.length;
 calls.push([f,size]);if(failing&&f.startsWith('media/city.'))return route.abort();
 if(f.startsWith('media/academy.'))await new Promise(r=>setTimeout(r,450));
 return route.fulfill({path:f,contentType:({html:'text/html; charset=utf-8',js:'application/javascript',webp:'image/webp',mp3:'audio/mpeg',wav:'audio/wav'})[f.split('.').pop()]})
});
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
for(const name of ['left','right','dash','jump','hook','hit']){
 const box=await p.locator('#'+name).boundingBox();
 boxes[name]={x:box.x+box.width/2,y:box.y+box.height/2,id:name==='right'||name==='left'?1:2};
 assert(box.width>44&&box.height>44);
}
assert(Math.abs(boxes.left.y-618*390/720)<1);
assert.equal(boxes.left.y,boxes.right.y);
const gap=await p.evaluate(()=>{
 const l=document.querySelector('#left').getBoundingClientRect(),r=document.querySelector('#right').getBoundingClientRect();
 return [r.left-l.right,document.elementFromPoint((r.left+l.right)/2,l.top+l.height/2)?.id]
});
assert(Math.abs(gap[0]-16*390/720)<.5&&!['left','right'].includes(gap[1]));
assert(boxes.jump.x>422&&boxes.jump.x<boxes.dash.x&&boxes.dash.x<boxes.hit.x);
assert(boxes.dash.y<boxes.jump.y&&boxes.jump.y<boxes.hook.y);
assert(Math.abs(boxes.hook.x-boxes.dash.x)<1&&Math.abs(boxes.jump.y-boxes.hit.y)<1);
console.log('PASS arrow gap',gap[0], 'px, top dash, left jump');
for(const [name,pos] of Object.entries(boxes)){
 assert.equal(await p.evaluate(({x,y})=>document.elementFromPoint(x,y)?.id,pos),name);
}
console.log('PASS mobile diamond layout and all six touch centres');
assert(await p.evaluate(()=>{
 const original=keys.left;
 try{
  for(const pressed of [false,true]){
   keys.left=pressed;
   c.clearRect(0,560,160,150);key(20,98,'←','','left');
   const pixels=c.getImageData(0,560,160,150).data;
   const alpha=(x,y)=>pixels[4*(x+160*y)+3];
   if(alpha(33,41)||alpha(127,76)||!alpha(80,58)||!alpha(6,58))return false
  }
  return true
 }finally{keys.left=original;chapterRender()}
}));
console.log('PASS transparent arrow interior, held and idle');
const fingers=(type,...ids)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:ids.map(k=>boxes[k])});
const down=()=>fingers('touchStart','right'),up=()=>fingers('touchEnd');
const other=async id=>{await fingers('touchStart','right',id);await fingers('touchEnd',id)};
const advanceTicks=n=>q('for(let i=0;i<'+n+';i++)chapterTick()');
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

assert.deepEqual(errors,[]);console.log('PASS reload, touch and direct chapter 03');
const bridgeStart="rail.cp=0;rail.mask=3;rail.bridge=false;spawnTake(false);hero.x=1730;cam.x=1400;chapterRender()";
await q(bridgeStart);
await p.locator('#hook').tap();await advanceTicks(30);
assert(await q("hero.link.i===0&&!hero.grab&&!keys.hook"));
await p.locator('#hook').tap();await advanceTicks(47);
assert(await q("hero.link.i===1&&!hero.grab&&!keys.hook"));await snap('second-star');
await advanceTicks(77);assert(await q("rail.bridge&&hero.grabs===0&&!hero.link"));
await q(bridgeStart);await p.locator('#hook').tap();await advanceTicks(20);await p.locator('#hit').tap();
await advanceTicks(134);assert(await q("rail.bridge&&hero.link.kick&&hero.grabs===0"));
await advanceTicks(26);assert(await q("hero.lance&&combatLog.some(a=>a[0]==='starKick')"));
console.log("PASS two mobile Z taps for two stars; Z-X for transfer into impact");

failing=true;await p.reload();await wait('!document.querySelector("#refreshPage").hidden');console.log('PASS load error UI');
}finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,670));process.exitCode=1})
