const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),ok=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({headless:true,executablePath:process.env.BROWSER_BIN,args:['--disable-background-networking']});
try{
const p=await b.newPage({viewport:{width:1280,height:720},offline:true,hasTouch:true}),errs=[];
p.on('pageerror',e=>{errs.push(e.message);console.log(e.message.slice(0,170))});
await p.addInitScript(()=>window.requestAnimationFrame=f=>window.next=f);
const q=s=>p.evaluate(s),press=k=>p.keyboard.press(k),snap=async n=>{await q('chapterRender();starAudio.tick()');await p.screenshot({path:'qa-'+n+'.jpg',quality:89})};
const ready=async()=>{await p.waitForFunction(()=>window.next&&loaded,null,{polling:50,timeout:18000});if(await q('awaitingStart'))await press('Enter');await press('Escape')};
await p.goto('file://'+path.resolve('solo/Starline-Velocity.html'));await ready();
await q("startNew();rewardChapter(1);rewardChapter(2);remember('done');setScene('clear2')");await snap('clear2');
await press('Enter');ok.equal(await q('scene'),'takeOpen');await snap('talk');await press('Enter');await press('Enter');await snap('hall');
await press('q');await snap('map');await press('q');
await q('void 0;'+fs.readFileSync('pilot3.js','utf8')+';window.drive3=pilot3;window.f=0;window.driveUntil=stop=>{while(!stop()&&scene==="game"&&f<33000){drive3(f++);chapterTick();if(!(f%36))chapterRender()}if(f>=33000)throw Error("stuck "+[hero.x,hero.y,boss.state,boss.hp])}');
const reach=async(s,n)=>{await q('driveUntil(()=>'+s+');');ok(await q(s),n);await snap(n)};
await reach('hero.link?.i===0&&hero.link.t>42','stars');await reach('rail.cp===1&&passed(9)&&foes[10].hp>0','relay');
await reach('rail.echo?.p!=null','echo');await reach('introLocked()&&boss.intro.ticks===40','intro');
console.log('VOICE',await q('JSON.stringify(starAudio.info())'));ok(await q("starAudio.info().loaded.includes('retakeVO')"));
await reach('boss.state==="warn"&&boss.phase===1','warn');await reach('boss.state==="play"&&boss.t<1.2','play');
await reach('hero.link?.kick&&hero.link.t===20','lance');await reach('boss.state==="warn"&&boss.phase===2','cut');
await reach('boss.state==="return"&&boss.t>.9','back');await reach('scene==="takeOutro"','ending');
await press('Escape');ok.equal(await q('scene'),'clear3');await snap('clear3');
ok.equal(await q('balance()'),12);await press('Enter');await snap('home');await p.reload();await ready();ok.equal(await q('completedChapters'),3);await press('Enter');ok(await q('rail.replay&&rail.take'));ok.deepEqual(errs,[]);console.log('PASS local browser, audio, all zones, 3 reels, ending, saved replay')
}finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,500));process.exitCode=1})
