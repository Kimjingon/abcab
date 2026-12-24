const run=require('./engine.cjs'),ok=require('node:assert/strict');
run(`
 const ok=arg,tap=k=>{input(k);input(k,false)},tick=n=>{for(let j=0;j<n;j++)step()};
 restartField();ok.equal(balance(),3);ok.equal(maxChain(),2);ok.equal(maxDash(),1);
 tap('dash');tick(18);tap('dash');ok.equal(hero.dash,0);tick(59);ok.equal(hero.stock,0);tick(1);ok.equal(hero.stock,1);
 ok(buyLesson(2));ok(!buyLesson(2));ok.equal(balance(),0);
 spawn(true);tap('jump');tick(33);tap('jump');ok.equal(hero.vy,-888);tick(3);tap('jump');ok(hero.vy>-888);
 restartField();cleared=255;found=31;ok.equal(balance(),3);drill=true;ok(!rewardChapter(1));drill=false;ok.equal(balance(),3);
 ok(rewardChapter(1));ok.equal(balance(),6);ok(!rewardChapter(1));ok.equal(balance(),6);
 ok(rewardChapter(2));ok(!rewardChapter(2));ok.equal(balance(),9);ok(rewardChapter(3));ok(!rewardChapter(3));ok(!rewardChapter(4));ok.equal(balance(),12);
 // Fixture only: exercise long-term caps without awarding real SP.
 completedChapters=5;ok.equal(balance(),18);
 for(let i=0;i<3;i++)ok(buyLesson(0));ok.equal(maxChain(),5);ok(!buyLesson(0));ok.equal(balance(),9);
 ok(buyLesson(1)&&buyLesson(1));ok.equal(maxDash(),3);ok.equal(balance(),2);ok(!buyLesson(2));ok.equal(found,31);
 completedChapters=0;loadLevels({chain:99,power:3},{priorSpend:0});ok.equal(balance(),3);completedChapters=2;
 for(let i=0;i<3;i++)ok(buyLesson(6));ok.equal(dashTicksToRefill(),42);
 spawn(true);tap('dash');tick(41);ok.equal(hero.stock,0);tick(1);ok.equal(hero.stock,1);
 loadLevels({});ok(buyLesson(3)&&buyLesson(4)&&buyLesson(5));ok.equal(attackValue(13),16);ok.equal(hero.hp,7);
 input('right');ok.equal(stride(),226.8);spawn(true);ok.equal(hero.hp,7);
 reset();field=false;mode='play';tap('dash');tick(18);ok.equal(hero.stock,0);tick(60);ok.equal(hero.stock,1);
 loadLevels({jump:1});reset();tap('jump');tick(20);tap('jump');ok.equal(hero.vy,-888);
 console.log('PASS currency, levels, duplicate and overspend guards, double jump, recharge, stats and boss');
`,ok);
run(`
 const ok=arg;restartField();
 for(let n=0;n<4300;n++){
  if(locked&&roomHeat===0){ok.equal(balance(),3);ok(buyLesson(0));ok.equal(balance(),1)}
  pilot(n);step();if(mode==='won')break
 }
 ok.equal(mode,'won');ok.equal(cleared,255);
 console.log('PASS 3-grab path after mid-run purchase');
`,ok);
for(const speed of [1,2,3])run(`
 const [ok,goal]=arg;restartField();completedChapters=2;
 for(let n=0;n<6000;n++){
  if(levels.speed<goal)buyLesson(4);
  pilot(n);step();if(mode==='won')break
 }
 ok.equal(mode,'won');ok.equal(levels.speed,goal);ok.equal(cleared,255);
 console.log('PASS speed +'+goal*5+'% through boss');
`,[ok,speed]);
run(`
 const ok=arg,tap=k=>{input(k);input(k,false)},tick=n=>{for(let j=0;j<n;j++)step()};
 restartField();found=31;cleared=255;completedChapters=5;loadLevels({dash:2,chain:3},{priorSpend:0});spawn(true);
 for(let i=0;i<3;i++){tap('dash');ok.equal(hero.dash,MOVE.dashTicks);tick(18)}
 tap('dash');ok.equal(hero.dash,0);ok.equal(hero.stock,0);
 restartField();found=31;cleared=7;checkpoint=3;completedChapters=2;loadLevels({chain:3},{priorSpend:0});spawn(true);
 input('right');tick(300);input('right',false);let peak=0;
 for(let n=300;n<1100&&roomLeft();n++){pilot(n);step();peak=Math.max(peak,hero.grabs)}
 ok.equal(peak,5);ok.equal(cleared,255);console.log('PASS 3 consecutive dashes and five aerial releases');
`,ok);
run(`
 const ok=arg;let item='[1,5,3]';
 const localStorage={getItem:()=>item,setItem:(k,v)=>{item=v}};
 readSave();ok.equal(balance(),3);ok.equal(levels.chain,0);ok.equal(checkpoint,1);
 ok(buyLesson(0));ok.equal(balance(),1);levels=blankLevels();readSave();
 ok.equal(levels.chain,1);ok.equal(balance(),1);ok.equal(found,5);ok.equal(cleared,3);
 item='[3,31,255,{"dash":1,"chain":1}]';readSave();ok.equal(maxDash(),2);ok.equal(maxChain(),3);ok.equal(balance(),0);
 writeSave();readSave();ok.equal(balance(),0);ok.equal(maxDash(),2);
 item='not valid JSON';readSave();ok.equal(saveOK,false);ok.equal(balance(),0);
 console.log('PASS legacy save, purchase round trip and malformed JSON guard');
`,ok);
