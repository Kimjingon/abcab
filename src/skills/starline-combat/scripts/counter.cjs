// STARLINE • Ch2. Exercise real combat functions, then compare two input-only routes.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync(path.resolve(__dirname,'../../..',n),'utf8');
const source=['growth','volley','battle','level','encounters','scenes','story','bari','pilot2'].map(f=>read(f+'.js')).join('\n');
const meta=Object.fromEntries(['hit-spark','crit-hit','heavy-landing','zap-hit','plasma-explosion','volley-wave','volley-flash','volley-rise'].map(k=>[k,JSON.parse(read('fx/'+k+'.json')).meta.pixelfx]));
function check(ok){
 const tick=n=>{while(n-->0)chapterTick()};
 const tap=k=>{input(k);input(k,false)};
 const trial=()=>{startNew();rewardChapter(1);enterBari();finishLines()};
 const events=kind=>combatLog.filter(e=>e[0]===kind);
 // Two identical inputs up to impact. Escape uses one charge, no extra hit.
 for(const dodge of [false,true]){
  trial();input('right');tick(188);input('right',false);tick(82);
  const m=foes[0],remaining=m.warn;ok(remaining>.45);
  input('hook');ok.equal(m.warn,remaining);tick(48);
  ok(hero.grab.latched);const angle=m.angle;tap('hit');tick(16);
  ok.equal(m.hp,40);ok(m.warn>0&&m.warn<.1);ok.equal(angle,m.angle);
  if(dodge){tap('dash');ok.equal(hero.stock,0);ok(!hero.grab)}
  tick(16);
  const fire=events('returnFire');ok.equal(fire.length,1);
  ok.equal(fire[0][3],!dodge);ok.equal(fire[0][4],40);
  ok(Math.abs(fire[0][2]-events('aim')[0][2]-.77)<=dt);
  ok.equal(hero.hp,dodge?6:5);ok.equal(hero.zSeen&1,1);
  ok.equal(events('interrupted').length,dodge?0:1);ok(!hero.grab);
  input('hook',false);tick(100);ok.equal(m.hp,40);ok.equal(events('zHit').length,0);
  ok.equal(balance(),6);ok.equal(rail.mask,0)
 }
 // Fixtures probe the exact pre-shot window and a shot from a different enemy.
 trial();
 const kinds=new Set(foes.map(m=>m.kind));
 for(const kind of kinds){
  if(['ram','relay'].includes(kind))continue;
  trial();const m=foes[0];m.kind=kind;
  ok(mobileGunner(m),'Classify new enemy '+kind+' before release');
  input('right');tick(167);input('right',false);
  m.warn=.18;m.angle=PI;
  for(let i=0;i<2;i++){const was=m.warn;breakMob(m,'jab');ok.equal(m.warn,was);tick(8)}
  tick(18);ok.equal(events('returnFire').length,1);ok.equal(shots.length,kind==='mic'?3:1);
  const wait=m.delay;breakMob(m,'jab');ok.equal(m.delay,wait);
  m.warn=.22;m.hp=1;breakMob(m,'jab');tick(48);ok.equal(events('returnFire').length,1)
 }
 trial();ok(buyLesson(7));input('right');tick(174);input('right',false);
 input('hook');tap('hit');tap('hit');tap('hit');tick(37);
 ok(hero.grab?.latched&&hero.grab.landed);const hp=foes[0].hp;
 shots.push({id:2,x:hero.x,y:hero.y-54,vx:1,vy:0,life:.3});tick(100);
 ok.equal(hero.hp,5);ok.equal(foes[0].hp,hp);ok.equal(events('hurt')[0][1],2);
 ok.equal(events('strike').length,1);ok(!hero.grab);
 // No auto-refill for escape. No damage before a real contact.
 trial();input('right');tick(174);input('right',false);input('hook');tick(25);
 ok(hero.grab.latched);hero.stock=0;tap('dash');ok(hero.grab);
 hero.stock=1;tap('dash');ok(!hero.grab);ok.equal(hero.zSeen,0);ok.equal(foes[0].hp,60);
 console.log('PASS Ch2 counter: hit + hold, aim lock, incoming fire, interrupt, dash, no extra kick, reload, death, camera and mic')
}
new Function('ok','effectInfo',`const PI=Math.PI,sin=Math.sin,cos=Math.cos;function tone(){}function sync(){}let shopOpen=false;
${source}
(${check})(ok)`)(assert,meta)
