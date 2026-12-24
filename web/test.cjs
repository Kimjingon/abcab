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
await p.goto(base);await wait('window.frame&&loaded');await q('window.frame(0);window.frame(20)');
console.log('START',calls.length,calls.reduce((n,a)=>n+a[1],0),calls.map(a=>a[0].split('.')[0]).join(' '));
assert(!calls.some(a=>/retake|academy|bari|chase/.test(a[0])));
if(await q('awaitingStart'))await tap('Enter');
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
assert.deepEqual(errors,[]);console.log('PASS reload, touch and direct chapter 03');
failing=true;await p.reload();await wait('!document.querySelector("#refreshPage").hidden');console.log('PASS load error UI');
}finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,670));process.exitCode=1})
