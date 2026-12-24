function arena(){
 skyline(75);rect(0,0,1280,600,grad(0,0,0,580,'#0a103878','#27124f18','#150e39b8'));
 for(let x=10;x<1280;x+=124){rect(x,517,5,50,'#171943');rect(x,516,2,50,'#9c8cba');rect(x-5,509,16,7,'#31254b');rect(x-3,509,12,3,'#ffbe81')}
 rect(0,515,1280,5,'#2d244a');rect(0,514,1280,2,'#e6b2d5');rect(0,543,1280,3,'#1e153d');
 rect(0,G,1280,160,grad(0,G,0,698,'#605689','#373564','#171b42','#0a0d26'));
 for(let x=-100;x<1420;x+=112){line(x,G,x+(x-640)*.42,702,'#10183d',3);line(x+2,G,x+2+(x-640)*.42,702,'#686597',1)}
 for(let y of [G,G+16,G+48])rect(0,y,1280,2,'#9092b9');
 rect(0,G-3,1280,4,'#88faff');rect(0,614,1280,6,'#070c28');rect(0,620,1280,100,'#090d25');
 for(let i=0;i<20;i++)rect(i*64+3,617,51,2,i%4===0?'#eeeaf7':'#706bba');
 for(let a of anchors)gate(a.x,a.y,hero.rope===a,false);
}
function enemyArt(){
 let b=boss;
 if(!b.hp&&ending<1.22)return;
 let alert=b.state==='aim'||b.state==='rushWarn',f=clamp(b.t/.86,0,1);
 if(alert&&!ending){
  if(b.state==='aim'){let ex=b.x+cos(b.aim)*1600,ey=b.y+sin(b.aim)*1600;
   c.setLineDash([12,10]);line(b.x,b.y,ex,ey,'#ffadbc',3);c.setLineDash([]);line(b.x,b.y,ex,ey,'#ff276679',8)}
  else{
   rect(0,b.y-24,1280,48,'#ff346232');
   for(let x=0;x<1290;x+=61){let D=b.x>640?-1:1;line(x,b.y-12,x+D*17,b.y,'#ff8a9a',4);line(x,b.y+12,x+D*17,b.y,'#ff8a9a',4)}
  }
  ring(b.x,b.y,75,'#ff547f',5,-PI/2,PI*2*f);
 }
 let face=b.dir===-1?1:-1;
 c.save();c.translate(b.x,b.y);c.scale(face,1);
 glow(38,-27,151,'247,46,133',.52);
 for(let i=0;i<2;i++){let x=i===0?122:-17;let y=i===0?-40:-52;poly([[x-17,y],[x+14,y],[x+24,y+52+sin(time*49)*9]],'#ff5b9c8a');star(x,y+24,9,'#ffc2ef')}
 if(b.hit>0)c.filter='brightness(1.75)';
 c.drawImage(art.drone,-79,-122,249,187);c.restore();
 if(alert){glow(b.x,b.y,79,'255,28,63',.6+f*.4);star(b.x,b.y,12+f*21,'#fff2ea',4,time*1.6);badge(b.x,b.y-146,b.state==='aim'?'조준 중':'돌진 준비','#ffb1bc',137)}
 for(let p of shots){glow(p.x,p.y,53,'255,22,90',.96);line(p.x,p.y,p.x-.072*p.vx,p.y-.072*p.vy,'#ff1c749d',12);circ(p.x,p.y,14,'#ff397b');circ(p.x,p.y,9,'#fffac1')}
}
function cel(img,i,x,y,scale){
 let u=627*(i%2),v=i>=2?627:0;c.drawImage(art[img],u,v,627,627,-(x-u)*scale,-(y-v)*scale,627*scale,627*scale)
}
function walk(dist){
 const [w,h]=walkInfo.cell,[px,py]=walkInfo.pivot,s=.49,offsets=walkInfo.playback.rootX;
 const n=walkInfo.playback.loop.length;
 const i=walkInfo.playback.loop[Math.floor((dist/s)%offsets.at(-1)*n/offsets.at(-1))];
 c.drawImage(art.walk,i%7*w,Math.floor(i/7)*h,w,h,-px*s,-py*s,w*s,h*s)
}
function dashPose(){
 c.save();c.translate(0,-80);c.rotate(.19);sprint(0,0,77,.277);c.restore()
}
function dashTrace(){
 for(let i=trail.length-1;i>=0;i--){
  const p=trail[i],n=trail.length-1-i;
  if(!p.dash||n>16)continue;
  c.save();c.translate(p.x,p.y);c.scale(p.dash,1);
  const f=1-n/17;
  if(n%4===0&&n){
   c.globalAlpha=.44*f;c.filter='brightness(1.45) saturate(1.35) hue-rotate(-55deg)';
   if(field)c.scale(ZOOM,ZOOM);c.translate(0,89);dashPose()
  }else{
   c.globalAlpha=.8*f;const y=(i*37)%113-54;
   poly([[-165*f-26,y],[-9,y-3*f],[22,y],[-9,y+3*f]],i%2?'#9ffbff':'#ce9aff');
   if(i%5===0)star(-73,y,10*f,'#edffff')
  }
  c.restore()
 }
}
// Pivot the entire extended leg around the shoe. Angle remains fixed throughout travel.
function lancePose(angle){
 c.save();c.translate(54/ZOOM,-53/ZOOM);c.rotate(angle+.177);
 cel('kick',1,1247,322,.336);c.restore()
}
function player(){
 let h=hero,a=h.attack,yy=h.y;
 c.save();c.translate(h.x,field?(underground?railDecks:decks)[h.floor].y+2:G+4);if(field)c.scale(ZOOM,ZOOM);c.scale(1,.138);glow(0,0,116,'6,4,26',.83);c.restore();
 if(h.rope){let u=h.rope.x,v=h.rope.y;ribbon(h.x+h.dir*52.5,h.y-160.6,u,v)}
 if(h.link?.rt)takeRibbon(h);else if(h.link?.sky)skyTrail(h);else if(h.link)ribbon(h.x+h.dir*52.5*ZOOM,h.y-160.6*ZOOM,hookX(h.link),h.link.y);
 dashTrace();
 const streak=a?.kick&&a.t>.09&&a.t<.33;
 if(streak){
  for(let j=1;j<trail.length;j++){
   let p=trail[j-1],q=trail[j],d=j/trail.length;
   line(p.x,p.y,q.x,q.y,a.power?'#4edaff7f':'#ffbe8366',36*d);
   line(p.x,p.y,q.x,q.y,'#ffeafaaf',9*d);if(j%4===0)star(p.x,p.y-23*sin(j),d*13,'#ffe985')
  }
 }
 c.save();c.translate(h.x,yy);c.scale(h.dir,1);if(field)c.scale(ZOOM,ZOOM);
 if(!h.grab&&h.ifr>0&&h.hurt<=0&&Math.floor(time*14)%2)c.globalAlpha=.62;
 if(h.dash){glow(-22,-79,112,'97,220,255',.54);dashPose()}
 else if(h.hurt>0||!h.hp)cel('guard',3,946,1214,.336);
 else if(h.link?.rt){
  const l=h.link;if(l.kick)lancePose(l.angle);else sprite(l.hang?'swing':'pull',0,-88,.30)
 }
 else if(h.link?.sky){
  const l=h.link;
  if(!l.kick)sprite(l.u>=.59?'swing':'pull',0,-88,.30);
  else if(l.frame<skyCharge)cel('kick',0,314,575,.336);
  else lancePose(l.angle)
 }
 else if(field&&h.lance&&h.releasePose>0&&time-h.lance.at<.13)lancePose(h.lance.angle);
 else if(field&&h.grab?.stage)volleyPose(h.grab);
 else if(field&&h.grab?.latched)hangCel(h.grab);
 else if(field&&h.releasePose>0)cel('kick',1,866,602,.336);
 else if(a?.stage>1)volleyPose({stage:a.stage,clock:a.t,requested:a.requested,linked:a.linked});
 else if(a?.kick){
  if(a.t<(field?.058:.092))cel('kick',0,314,575,.336);
  else if(a.t<.295){
   kickMist(a.t,a.power);
   cel('kick',1,866,602,.336)
  }else cel('kick',2,247,1220,.336);
 }else if(a){
  if(a.t<.047||a.t>.18)cel('guard',1,936,604,.336);
  else cel('guard',2,314,1214,.336)
 }else if(h.rope){
  c.save();c.translate(52.5,-160.6);c.rotate(clamp(h.vx/2300,-.19,.19));
  sprite('pull',-52.5,72.6,.30);c.restore()
 }
 else if(h.link||h.grab)sprite('pull',0,-88,.30);
 else if(!h.ground)sprite(h.vy<0?'jump':'fall',0,-94,.30);
 else if(h.land>0)cel('kick',3,976,1169,.336);
 else if(h.striding&&Math.abs(h.vx)>46&&h.runDir)sprint(runFrame(h.phase),0,0,.277);
 else if(h.striding&&Math.abs(h.vx)>46)walk(h.walkPhase);
 else drawStanding(.49);
 c.restore();
}
function effects(){
 for(let q of fx){
  if(q.prism){strikeFront(q);continue}
  let m=effectInfo[q.name],frame=Math.min(m.frames-1,Math.floor(q.t*m.fps)),[w,h]=m.frameSize,[x,y]=m.pivot;
  let offset=q.name==='crit-hit'?26:q.name==='hit-spark'?20:0;
  c.save();c.translate(q.x,q.y);c.scale(q.z*q.dir,q.z);
  c.drawImage(art[q.name],frame%m.columns*w,Math.floor(frame/m.columns)*h,w,h,-x,-y+offset,w,h);c.restore()
 }
 for(let q of txt){c.save();c.globalAlpha=Math.min(1,q.life*4);c.shadowColor='#291036';c.shadowBlur=5;c.shadowOffsetY=4;heavy(q.str,q.x,q.y-75*(.64-q.life),42,q.clr,'center');c.restore()}
}
function badge(x,y,t,color,w){rect(x-w/2,y-18,w,36,'#0a0f32ea',18);font(t,x,y+1,18,color,800,'center')}
function drawStick(){
 const [cx,cy]=thumbGrid.left,a=keys.stick;
 c.save();c.translate(cx,cy);c.lineCap='round';c.lineJoin='round';
 circ(0,0,120,'#080e2a54');ring(0,0,120,'#d2dcff90',2.4);
 ring(0,0,79,'#b1caff44',1.7);
 for(let i=0;i<8;i++){
  c.save();c.rotate(i*PI/4);
  if(i%2===0){
   const lit=a&&a.x*sin(i*PI/4)-a.y*cos(i*PI/4)>.68;
   c.strokeStyle=lit?'#92fff4':'#f1f5ffe6';c.lineWidth=lit?5:3.5;
   c.beginPath();c.moveTo(-11,-92);c.lineTo(0,-103);c.lineTo(11,-92);c.stroke()
  }else circ(0,-99,2.5,'#cfddff9e');
  c.restore()
 }
 if(a){
  const angle=Math.atan2(a.y,a.x);
  ring(0,0,120,a.running?'#ffe28a':'#80fff1',5,angle-.36,.72);
  line(0,0,a.x*67*a.travel,a.y*67*a.travel,'#71ffeb50',20)
 }
 const x=a?a.x*66*a.travel:0,y=a?a.y*66*a.travel:0;
 circ(x,y,47,'#0c103eb0');
 circ(x,y,43,grad(x,y-44,x,y+44,a?'#438594e6':'#546494d4','#1a2241dc'));
 ring(x,y,43,a?.running?'#ffe28a':a?'#9affef':'#d1ddfff0',3);
 if(a?.running){
  c.translate(x,y);c.scale(Math.sign(a.x),1);c.strokeStyle='#ffe28a';c.lineWidth=5;
  for(const dx of [-13,3]){c.beginPath();c.moveTo(dx,-12);c.lineTo(dx+11,0);c.lineTo(dx,12);c.stroke()}
  c.restore();return
 }
 circ(x,y,8,a?'#96ffec':'#c5d3ff');c.restore()
}
function key(x,width,key,label,id,col='#ffe98a'){
 if(thumbPad){
  if(id==='left'){drawStick();return}
  if(id==='right')return;
  const [cx,cy]=thumbGrid[id],latched=id==='hook'&&(hero.grab?.touchHeld||hero.touchRope||hero.link?.touchHeld&&hero.link.hang&&hero.link.i!==0),pressed=keys[id]||latched;
  const color={hook:'#76f4e6',hit:'#ffe48b',jump:'#e6dbff',dash:'#99e3ff'}[id];
  c.save();c.translate(cx,cy);c.lineJoin='round';
  const fill=pressed?['#336276ee','#172f51ed']:
   ({jump:['#403267b8','#1c1741bd'],dash:['#173c62bd','#101e44b8'],
     hook:['#154751cf','#102343d9'],hit:['#533c43bf','#241c39c9']})[id];
  c.beginPath();c.moveTo(0,-padR);c.lineTo(padR,0);c.lineTo(0,padR);c.lineTo(-padR,0);c.closePath();
  c.fillStyle=grad(0,-padR,0,padR,...fill);c.fill();
  c.lineWidth=pressed?4:2;c.strokeStyle=color+(pressed?'ff':'b8');c.stroke();
  c.shadowColor='#080f27';c.shadowBlur=5;c.shadowOffsetY=2;
  if(id==='jump'||id==='dash')font(label,0,id==='dash'?-5:0,24,color,900,'center');
  else{
   const caption=id==='hook'?label.replace('포착','포획'):
    hero.ground&&!hero.grab&&!hero.attack?label.replace('연타 0/','잽 0/'):label;
   font(key,0,-14,34,color,900,'center');font(latched?'탭해 놓기':caption,0,19,18,'#fff',800,'center')
  }
  c.restore();return
 }
 rect(x,640,width,60,keys[id]?'#383879':'#191f42',12);
 if(!label){font(key,x+width/2,668,32,'#edf2ff',700,'center');return}
 const wide=key.length>1;
 rect(x+10,652,wide?69:36,35,col,8);font(key,x+(wide?44:28),670,wide?15:19,'#101431',900,'center');font(label,x+(wide?123:109),669,20,'#fff',800,'center')
}
function panel(){
 rect(0,0,1280,129,grad(0,0,0,129,'#060a27ee','#090e3e99','#10153a00'));
 heavy('WONI',43,42,29,'#fff');font('원이',156,43,17,'#acf3ff');for(let i=0;i<maxHealth();i++){let w=372/maxHealth(),x=43+w*i;rect(x,68,w-4,12,'#363559',3);if(i<hero.hp)rect(x,68,w-4,12,'#66f7de',3)}
 heavy('FOCUS',1094,42,27,'#fff','right');font('폭주한 카메라 드론',938,44,17,'#ffc5d7',700,'right');
 rect(725,68,375,12,'#3f3156',3);rect(1100-375*boss.hp/boss.full,68,375*boss.hp/boss.full,12,'#ff6090',3);
 for(let i=1;i<5;i++)rect(725+75*i,68,3,12,'#1a1d44');
 heavy('STARLINE',567,42,27,'#ffe686','center');font('B O S S   /   0 1',567,74,13,'#dadbff',800,'center');
 controls();
 key(20,98,'←','','left');key(138,98,'→','','right');
 dashMeter();shopBadge();
 key(708,176,'SPACE','점프','jump','#d8ddff');key(899,175,'Z','별 연결','hook','#8bfce9');key(1090,173,'X',hero.rope||hero.charge>0?'별궤도 킥':levels.volley?'연타 '+(hero.attack?.stage||0)+'/'+maxHits():hero.ground?'잽':'공중 킥','hit');
 const hint=hero.dash?'대시':hero.rope||hero.charge>0?'X로 별궤도 킥!':hero.runDir?'달리기':signDir()?'걷기':thumbPad?'스틱으로 이동':'두 번째는 길게';
 font(hint,hintCenter,657,20,'#97fff1',800,'center');
 font(hero.touchRope?'Z 다시 탭해 놓기':hero.rope||hero.charge>0?'별의 힘 충전 완료':hero.runDir?'Z로 별 연결  ·  X로 공격':thumbPad?'스틱 끝까지 밀어 달리기':'← ←  /  → →    달리기',hintCenter,685,16,'#c9d0f7',700,'center');
 if(chain>0&&combo>1)heavy(combo+' HIT',45,138,42,'#ffea8d');
 if(noticeT>0)badge(640,136,notice,'#ffeb8b',172);
 if(mode==='ready'){
   c.save();c.shadowColor='#101442';c.shadowBlur=9;heavy('ORBIT KICK',640,278,60,'#fff9ed','center');c.restore();
   badge(640,344,thumbPad?'살짝 밀면 걷기  ·  끝까지 밀면 달리기':'방향키로 걷기  ·  두 번 눌러 달리기','#ffed9d',395);
 }
 if(mode==='won'||mode==='lost'||mode==='pause'){
  rect(0,0,1280,720,'#05091bd1');heavy(mode==='won'?'CLEAR':mode==='lost'?'RETRY':'PAUSE',640,283,76,'#fff','center');
  font(mode==='pause'?'전투를 잠시 멈췄어요':mode==='won'?'드론 격파  ·  '+age.toFixed(2)+'초':'드론이 조준을 마치면 점프로 피해 봐요',640,371,25,'#a7f9ff',800,'center');
  badge(640,466,mode==='pause'?'계속하기  ↵':'다시 도전  ↵','#ffeb8b',235)
 }
}
function battleRender(){
 c.save();c.translate(sin(time*143)*shake,cos(time*177)*shake*.54);if(shake>0){c.translate(640,360);c.scale(1+shake*.003,1+shake*.003);c.translate(-640,-360)}arena();novaBehind();enemyArt();player();effects();c.restore();
 if(spark>0)rect(0,0,1280,620,'rgba(194,241,255,'+spark*.69+')');panel()
}
