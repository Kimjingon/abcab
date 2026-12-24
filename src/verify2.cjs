const fs=require('fs'),assert=require('node:assert/strict');
const src=['growth','volley','battle','level','encounters','scenes','story','bari','pilot2'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n');
const meta=Object.fromEntries(['hit-spark','crit-hit','heavy-landing','zap-hit','plasma-explosion','volley-wave','volley-flash','volley-rise'].map(n=>[n,JSON.parse(fs.readFileSync('fx/'+n+'.json')).meta.pixelfx]));
new Function('ok','effectInfo',`const PI=Math.PI,sin=Math.sin,cos=Math.cos;function tone(){}function sync(){}let shopOpen=false;
${src}
for(const shop of [[],[7],[4,4],[1,2],[]]){
 pilot2.walkThrough=!shop.length&&!!pilot2.baseRun;if(!shop.length)pilot2.baseRun=true;
 pilot2.said=false;startNew();rewardChapter(1);for(const i of shop)ok(buyLesson(i));
 enterBari();finishLines();let path=[],t=0,ds=0,jumps=0;
 while(t<28000&&scene==='game'){
  const before=hero.dash;pilot2(t++);
  if(!before&&hero.dash)ds++;
  let cp=rail.cp;chapterTick();if(cp!==rail.cp||rail.boss&&!pilot2.said){if(rail.boss)pilot2.said=true;console.log('cp',rail.cp,(t/120).toFixed(2),hero.hp,rail.falls)}
  if(path.at(-1)!==hero.floor)path.push(hero.floor);
 }
 console.log('run',shop,t,path,ds,rail.falls,rail.mask,hero.x|0,boss.hp,hero.hp,scene);
 if(scene!=='recording')console.log(hero.x,hero.y,rail.cp,foes.filter(m=>m.hp&&railActive(m)),combatLog.slice(-5));
 ok.equal(scene,'recording');ok.equal(rail.falls,0);ok.equal(rail.mask,railTotal);ok.deepEqual([...new Set(path.filter(i=>i<4))],[0,1,2,3]);ok.equal(ds,2);
 const ev=combatLog;ok(ev.filter(x=>x[0]==='motor'&&x[1]==='sky').length>=2);
 ok(ev.some(x=>x[0]==='rush'));ok(ev.some(x=>x[0]==='exposed'));ok(ev.some(x=>x[0]==='sweep'&&x[1]));
 for(let i=0;i<ev.length;i++){
  if(ev[i][0]==='sweep')ok(Math.abs(ev[i][2]-ev[i-1][2]-.9)<.001);
  if(ev[i][0]==='shut')ok(Math.abs(ev[i][1]-ev.slice(0,i).reverse().find(e=>e[0]==='weak')[1]-1.4)<.001)
 }
 // Validate the exit from both airborne and ground finishes.
 ok(rail.exit&&hero.ground&&hero.floor===3&&hero.dir===1);
 advance();ok.equal(lineNo,0);ok.equal(completedChapters,1);
 let ticks=0,steps=0;
 while(!rail.exit.arrived&&ticks++<1200){
  const prev=hero.x;chapterTick();
  ok(hero.x>=prev&&hero.x-prev<=184*dt+.001);
  ok.equal(hero.y,520);
  if(hero.striding)steps++;
 }
 ok(steps>90);ok.equal(hero.x,rail.exit.to);ok.equal(lines[0][0],'y');
 for(let t=0;t<180;t++)chapterTick();
 ok.equal(lineNo,0);ok.equal(completedChapters,1);
 advance();ok.equal(lines[lineNo][0],'s');advance();ok.equal(lines[lineNo][0],'w');advance();ok.equal(scene,'clear2');
 console.log('PASS exit',rail.exit.from.toFixed(1),rail.exit.to,ticks,steps);
 ok.equal(earnedSP(),9);ok.equal(firstClear,true);ok(!rewardChapter(2));exitBari()
}
ok.deepEqual(readBari({cp:3,mask:7}),{v:2,cp:2,mask:7});
ok.equal(readBari({v:2,cp:6,mask:7}),null);
ok.equal(readBari({v:2,cp:4,mask:127+2048}),null);
for(const [cp,mask] of [[0,0],[1,3],[2,31],[3,127],[4,1535],[4,2047],[5,131071],[6,262143]]){
 const rec={v:2,cp,mask};ok.deepEqual(readBari(readBari(rec)),rec)
}
startNew();rewardChapter(1);bariSlot={v:2,cp:6,mask:railTotal};enterBari();
const tapSky=k=>{input(k);input(k,false)};
function advanceSky(test){for(let i=0;i<2000&&!test();i++)chapterTick();ok(test())}
input('right');advanceSky(()=>rail.boss);input('right',false);
advanceSky(()=>boss.air?.pass===0);
const hp0=hero.hp,full=boss.hp;
advanceSky(()=>boss.air?.pass===1);ok.equal(hero.hp,hp0-1);ok.equal(boss.hp,full);
tapSky('hook');ok(hero.link.sky);ok.equal(hero.grabs,0);advanceSky(()=>!hero.link);ok.equal(boss.hp,full);
tapSky('hook');tapSky('hit');tapSky('hit');advanceSky(()=>boss.air?.hit);ok.equal(boss.hp,full-22);
spawnBari(true);ok.equal(boss.hp,150);ok(!hero.link);ok.equal(rail.cp,6);ok.equal(rail.mask,railTotal);
console.log('PASS migration, save roundtrip, shield/skip guards, missed star, ray damage, retry, no double-hit, air reset');
console.log('PASS five input routes, 2 gaps / 2 dashes, motor timing, SP')
`)(assert,meta)
