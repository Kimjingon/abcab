const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:process.env.BROWSER_BIN,args:['--disable-background-networking']});
 try{
 const p=await b.newPage({offline:true,viewport:{width:1280,height:720},hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>window.requestAnimationFrame=f=>window.next=f);
 await p.goto('file://'+path.resolve('solo/Starline-Velocity.html'));await p.waitForFunction(()=>!!window.next,null,{polling:50,timeout:20000}).then(async()=>{if(await p.evaluate(()=>awaitingStart))await p.keyboard.press('Enter')});
 const r=q=>p.evaluate(q),tick=i=>r('for(let i=0;i<'+i+';i++)chapterTick();chapterRender()');
 const state=()=>r('[age,time,hero.x,hero.y,hero.hp,hero.stock,hero.dash,!!hero.attack,!!hero.rope,!!hero.link,boss.x,boss.y,boss.hp,boss.state,boss.t,shots.length,fx.length,JSON.stringify(keys)]');
 for(const kind of ['focus','bari','retake']){
  await r(kind==='retake'?"startNew();rewardChapter(1);rewardChapter(2);takeSlot={cp:3,mask:1048575,bridge:true};enterTake();input('right');for(let n=0;n<300&&!introLocked();n++)chapterTick()":kind==='focus'?'startNew();reset();field=false;beginCombat()':"startNew();rewardChapter(1);bariSlot={v:2,cp:6,mask:railTotal};enterBari();input('right');for(let n=0;n<300&&!introLocked();n++)chapterTick()");
  assert.deepEqual(await r('[boss.intro.kind,boss.intro.ticks]'),[kind,0]);
  const before=await state();
  await p.keyboard.press('p');await tick(90);assert.equal(await r('boss.intro.ticks'),0);await p.keyboard.press('p');
  await p.keyboard.down('ArrowRight');
  for(const key of ['Space','Shift','z','x'])await p.keyboard.press(key);
  await tick(60);await p.locator('#hit').tap();await p.locator('#jump').tap();
  await tick(kind==='retake'?399:237);assert.equal(await r('introLocked()'),true);assert.deepEqual(await state(),before);
  await tick(14);assert.deepEqual(await state(),before);
  assert.equal(await r('boss.intro.ticks*dt>=boss.intro.showUntil&&introLocked()'),true);
  await tick(1);assert.equal(await r('introLocked()'),false);assert.deepEqual(await state(),before);
  await tick(1);assert.equal(await r('hero.x'),before[2]);assert.equal(await r('!!hero.attack||!!hero.rope||!!hero.dash||!hero.ground'),false);
  assert.notEqual(await r('boss.t'),before[14]);await p.keyboard.up('ArrowRight');await p.keyboard.press('Space');await tick(1);
  assert.equal(await r('hero.ground'),false);console.log('PASS',kind,kind==='retake'?474:312,'protected ticks, pause, keyboard, touch, no buffered action, fresh jump');
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
