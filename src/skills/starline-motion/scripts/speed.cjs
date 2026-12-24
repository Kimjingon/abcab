const run=require(require('path').resolve(__dirname,'../../../engine.cjs')),ok=require('node:assert/strict');
run(`
const ok=arg;
const tap=k=>{input(k);input(k,false)};
const samples=[];
for(const d of [90,300,483]){
 restartField();checkpoint=3;spawn(true);locked=true;cam.x=3480;cam.y=-30;
 hero.x=3904-d;hero.dir=1;hero.y=500;
 const target=foes[3];target.y=target.baseY=446;
 grabEnemy(target);input('hook',true);
 const t=hero.grab.travel;
 ok(Math.abs(t-Math.max(.075,Math.min(.22,d/2120)))<.00001);
 let n=0;while(hero.grab&&!hero.grab.latched&&n++<60)step();
 ok(hero.grab?.latched);ok.equal(hero.grabs,1);ok(Math.abs(n/120-t)<.00834);
 samples.push(n);
}
for(const link of links){
 restartField();checkpoint=points.findIndex(p=>p[1]===link.from);spawn(true);
 hero.x=link.start;hero.dir=link.dir;tap('hook');ok(hero.link);
 let n=0;while(hero.link&&n++<160)step();
 ok.equal(n,77);ok.equal(hero.floor,link.to);ok.equal(hero.grabs,0)
}
console.log('PASS Z travel in ticks at 90,300,483 px:',samples,'; all four field links land in 77 ticks, 0 enemy charges')
`,ok)
