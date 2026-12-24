const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:process.env.BROWSER_BIN,args:['--disable-background-networking']});
 try{
 const p=await b.newPage({viewport:{width:1280,height:720},offline:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
 await p.addInitScript(()=>{window.requestAnimationFrame=f=>window.next=f;window.readings=[];const c=AudioNode.prototype.connect;AudioNode.prototype.connect=function(dest,...args){
 if(dest instanceof AudioDestinationNode){window.probe=this.context.createAnalyser();c.call(this,window.probe)}
 return c.call(this,dest,...args)}});
 await p.goto('file://'+path.resolve('solo/Starline-Velocity.html'));
 const q=x=>p.evaluate(x),key=x=>p.keyboard.press(x),eq=async(x,v)=>assert.deepEqual(await q(x),v,x);
 const ready=()=>p.waitForFunction(()=>window.next&&loaded,null,{polling:60,timeout:13000}).then(async()=>{if(await p.evaluate(()=>awaitingStart))await p.keyboard.press('Enter')});
 const film=async name=>{await q('chapterRender();starAudio.tick()');await p.screenshot({path:'proof-'+name+'.jpg',quality:88})};
 const tap=async id=>{let b=await p.locator('#'+id).boundingBox();assert(b,id);await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)};
 const music=async name=>{await q('starAudio.tick()');await p.waitForFunction(n=>starAudio.info().track===n,name,{polling:50,timeout:4500})};
 const level=()=>q("(()=>{const a=new Float32Array(probe.fftSize);probe.getFloatTimeDomainData(a);return Math.max(...a.map(Math.abs))})()");
 await ready();await eq("document.querySelector('#sound,#musicBtn,#goHome')===null",true);
 await key('Shift');await music('home');await p.waitForTimeout(450);assert(await level()>.001);await eq('scene','opening');
 await key('Escape');await music('home');await film('title');
 const list=['act01','gallery','act03','act04','act05','act06','act07','act08','act09','act10','act11'];
 for(let j=1;j<=11;j++){await key('ArrowRight');await music(list[j%11]);if(j===2)await film('zena')}
 await key('Escape');await music('home');await p.touchscreen.tap(1170,620);await music('gallery');await p.touchscreen.tap(694,620);await music('act01');
 await key('Escape');await music('home');await key('m');await p.waitForTimeout(410);assert(await level()>.001);
 await key('k');await music('shop');await key('8');await film('shop');await key('Enter');await eq('maxHits()',3);
 await key('Escape');await music('home');assert(await q('starAudio.info().offset')>.3);
 await key('Enter');await key('Escape');await eq('scene','intro');await music('river');await film('talk');
 await q('startField();input("right");chapterRender()');await key('q');await eq('screenMap',true);await p.touchscreen.tap(1020,42);await eq('[screenMap,exitBox.open]',[false,false]);await key('Escape');await eq('exitBox.open',true);await film('home');
 const a=await q('[age,hero.x,progress]');await q('for(let i=0;i<180;i++)chapterTick()');await eq('[age,hero.x,progress]',a);
 await key('Escape');await eq('mode','play');await eq('!!keys.right',false);
 await q("rewardChapter(1);enterBari();playBari();railPoint(1);rail.mask=1;storeBari();");await music('chase');await film('rail');
 await p.setViewportSize({width:844,height:390});await tap('pause');await film('mobile');await tap('leave');await eq('scene','title');await key('Enter');await eq('[scene,underground,rail.cp,levels.volley]',['game',true,1,1]);
 await q('rail.boss=true;starAudio.tick()');await music('gate');
 await q("rail.boss=false;rewardChapter(2);");await key('Escape');await key('ArrowRight');await key('Enter');await eq('scene','title');
 await key('k');await key('8');await key('Enter');await eq('maxHits()',4);await key('Enter');await eq('[maxHits(),balance()]',[5,0]);
 await key('Escape');await key('t');await eq('drill',true);await eq('foes[3].hp',130);await film('drill');
 await q("hero.x=3835;foes[3].y=foes[3].baseY=440;foes.forEach(m=>m.delay=9);input('hook');for(let i=0;i<8;i++){input('hit');input('hit',false)}");
 for(let i=1;i<=5;i++){await q("for(let j=0;j<100&&combatLog.filter(x=>x[0]==='strike').length<"+i+";j++)chapterTick()");await eq("combatLog.filter(x=>x[0]==='strike').length",i);if(i>=4)await film('hit'+i)}
 await tap('pause');await tap('leave');await eq('[scene,drill,levels.volley,completedChapters]',['title',false,3,2]);
 await q("for(const name of ['signal','intro','recording','confirm','clear2','ending','actOpening','practice']){setScene(name);askHome();if(!exitBox.open)throw Error(name);dismissHome(true);if(scene!=='title')throw Error('exit '+name)}");
 await eq('starAudio.info().errors',[]);await q("setScene('signal')");await music('puzzle');await eq('starAudio.info().seen.length',17);await eq('starAudio.info().loaded.filter(k=>!starAudio.info().seen.includes(k)).length',Object.keys(await q('Object.fromEntries(Object.keys(audioClips).map(k=>[k,1]))')).length-17);
 await q(`startField();window.calls=[];const original=starAudio.cue;starAudio.cue=k=>calls.push(k);
 hero.hp=1;fieldDamage({id:0});fieldDamage({id:0});if(calls.join()!=='down')throw Error('KO '+calls);
 spawn();hero.x=550;hero.y=1440;cam.x=0;cam.y=930;input('hook');for(let i=0;i<32;i++)chapterTick();
 if(!calls.includes('cable')||!calls.includes('latch'))throw Error('wire '+calls);
 spawn();input('dash');input('dash',false);input('dash');if(calls.filter(k=>k==='dash').length!==1)throw Error('dash');
 starAudio.cue=original;`);
 await p.reload();await ready();await eq('[maxHits(),balance()]',[5,0]);assert.deepEqual(errors,[]);
 console.log('PASS 17 tracks, 11 covers, shop resume, nonzero amplitude, Esc and pause, KO, cable, latch, dash, desktop and touch home modal, cancel, cp, saved levels, drill contacts 1-5');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
