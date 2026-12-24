const fs=require('fs'),assert=require('node:assert/strict');
const src=['growth','volley','battle','level','encounters','scenes','story','bari','retake','pilot3'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n');
const meta=Object.fromEntries(['hit-spark','crit-hit','heavy-landing','zap-hit','plasma-explosion','volley-wave','volley-flash','volley-rise'].map(n=>[n,JSON.parse(fs.readFileSync('fx/'+n+'.json')).meta.pixelfx]));
new Function('ok','effectInfo',`const gold='#ffe399',PI=Math.PI,sin=Math.sin,cos=Math.cos;function tone(){}function sync(){}let shopOpen=false;
${src}
for(const shop of [[],[7],[7,7,7]]){
 startNew();enterTake();ok(!underground);rewardChapter(1);rewardChapter(2);for(const i of shop)ok(buyLesson(i));
 setScene('clear2');advance();ok.equal(scene,'takeOpen');finishLines();let t=0,count=0,states=new Set(),prev=0;
 while(t<35000&&scene==='game'){
  pilot3(t++);chapterTick();if(introLocked())count++;
  if(rail.boss)states.add(boss.phase+':'+boss.state);
  if(rail.mask!==prev){ok(readTake(takeSlot));prev=rail.mask}
  if(t%3600===0)console.log('trace',t,hero.x,hero.y,hero.hp,rail.cp,rail.mask,rail.falls,boss.phase,boss.state,boss.hp);
 }
 console.log('run',shop,scene,t/120,'falls',rail.falls,'hp',hero.hp,'mask',rail.mask,'states',states.size,'intro',count);
 ok.equal(scene,'takeOutro');ok.equal(rail.mask,1048575);ok(!boss.ghost&&!boss.second&&!boss.trail.length&&!shots.length);ok(states.has('3:copy'));ok(states.has('2:warn'));ok.equal(count,474);
 const prior=balance();finishLines();ok.equal(balance(),prior+3);ok(!rewardChapter(3));ok.equal(scene,'clear3');ok.equal(completedChapters,3);ok(!rewardChapter(4));advance();ok.equal(scene,'title');continueStory();ok(rail.replay);ok(!rail.mask);exitBari()
}
const tick=n=>{for(let i=0;i<n;i++)chapterTick()},tap=k=>{input(k);input(k,false)};
startNew();rewardChapter(1);rewardChapter(2);enterTake();finishLines();
ok(!readTake({cp:3,bridge:true,mask:1}));ok(!readTake({cp:0,bridge:false,mask:7}));
rail.mask=3;spawnTake(false);hero.x=2830;hero.y=594;hero.floor=1;cam.x=2200;
ok.equal(takeTarget(),0);tap('hook');tick(77);ok(hero.link.hang);ok.equal(hero.grabs,0);tick(210);ok.equal(hero.y,594);ok.equal(takeTarget(),1);
tap('hook');tick(78);ok(rail.bridge);ok.equal(hero.grabs,0);
rail.cp=1;rail.mask=63;spawnTake(false);ok(targetMob());input('right');ok.equal(takeTarget(),2);tap('hook');input('right',false);tick(77);ok.equal(hero.grabs,0);ok.equal(hero.x,4300);
rail.cp=3;rail.mask=1048575;spawnTake(false);input('right');tick(95);ok(introLocked());tick(475);
spawnTake(true);input('right');tick(95);input('right',false);ok(rail.boss&&!introLocked());ok(!boss.trail.length);
while(boss.state!=='warn')tick(1);
ok.equal(boss.trail.length,240);tick(140);ok.equal(hero.hp,5);tick(208);ok.equal(boss.state,'miss');ok.equal(hero.hp,5);
while(boss.state!=='rec')tick(1);
tick(220);tap('hook');tick(20);ok(hero.link?.rt);ok.equal(hero.grabs,0);
const frozen=JSON.stringify([hero.x,hero.y,boss.t,boss.trail]);mapToggle();tick(120);ok.equal(frozen,JSON.stringify([hero.x,hero.y,boss.t,boss.trail]));mapToggle();
console.log('PASS net and transfer, invalid saves, alternate target, retry skips reveal, stationary path collision, early Z, map freeze');
`)(assert,meta)
