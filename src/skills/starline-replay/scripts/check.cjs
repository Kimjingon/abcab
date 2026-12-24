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
// Boundary fixtures are separate from the unmodified full input runs above.
rail.cp=1;rail.mask=63;
function aimCase(x,y,d,star,id){
 spawnTake(false);hero.x=x;hero.y=y;if(d)input(d);
 ok.equal(takeTarget(),star);ok.equal(takeAim().mob?.id,id);tap('hook');
 if(star>=0){ok.equal(hero.link.i,star);ok(!hero.grab);ok.equal(hero.grabs,0)}
 else{ok.equal(hero.grab.m.id,id);ok(!hero.link)}
 if(d)input(d,false)
}
aimCase(3910,520,'right',-1,6); // Same side, nearer enemy
aimCase(3910,310,'right',2);    // Same side, nearer star
aimCase(4220,520,'left',2);     // Behind the player is a much closer mob
aimCase(4220,520,'right',-1,6);
aimCase(4255,520,'left',-1,6);
aimCase(4220,290,'left',2);
aimCase(3910,520,null,2);       // Neutral prioritises the star
tap('hit');tick(77);ok(hero.link.kick);ok.equal(hero.x,4300);
const mark=hero.link.mark,before=mark.hp;tick(25);ok.equal(mark.hp,before);
tick(1);ok.equal(mark.hp,before-attackValue(38));ok.equal(hero.grabs,0);
tick(15);ok.equal(combatLog.filter(a=>a[0]==='starKick').length,1);
aimCase(3910,520,null,2);tick(77);ok.equal(hero.x,4300);tick(40);tap('hit');ok(hero.link.kick);tick(26);ok(hero.lance);
rail.mask=511;spawnTake(false);hero.x=5000;cam.x=4520;tap('hook');tap('hit');tick(77);ok.equal(hero.link.mark.id,10);tick(26);ok.equal(foes[11].hp,foes[11].full);
console.log('PASS directional proximity, star priority, buffered X, late X, 26-tick single impact and protected enemy');
rail.cp=3;rail.mask=1048575;spawnTake(false);input('right');tick(95);ok(introLocked());tick(475);
spawnTake(true);input('right');tick(95);input('right',false);ok(rail.boss&&!introLocked());ok(!boss.trail.length);
while(boss.state!=='warn')tick(1);
ok.equal(boss.trail.length,240);tick(140);ok.equal(hero.hp,5);tick(208);ok.equal(boss.state,'miss');ok.equal(hero.hp,5);
while(boss.state!=='rec')tick(1);
tick(220);tap('hook');tick(20);ok(hero.link?.rt);ok.equal(hero.grabs,0);
const frozen=JSON.stringify([hero.x,hero.y,boss.t,boss.trail]);mapToggle();tick(120);ok.equal(frozen,JSON.stringify([hero.x,hero.y,boss.t,boss.trail]));mapToggle();
tap('hit');ok(hero.link.armed);
for(let i=0;i<600&&!boss.opened;i++)tick(1);
ok(boss.opened);ok.equal(boss.hp,90-attackValue(38));
console.log('PASS buffered boss star kick after safe replay');
console.log('PASS net and transfer, invalid saves, alternate target, retry skips reveal, stationary path collision, early Z, map freeze');
`)(assert,meta)
