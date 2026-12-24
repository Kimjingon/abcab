// B1 • Station art is drawn in world space; the train behind the glass
// and the service gallery have independent parallax.
function terminalBackdrop(scroll){
 const mood=clamp((scroll-2300)/1700,0,1);
 rect(0,0,1280,720,grad(0,0,0,620,'#090e26','#243465','#604e84','#141b39'));
 glow(370,277,519,'42,209,255',.38);glow(1160,290,488,'255,105,148',.24+mood*.2);
 // A distant cavern crossed by elevated tracks and a lit train.
 for(let i=0;i<22;i++){
  const x=i*76-scroll*.055;
  rect(x,175+i%4*17,53,270,'#151c3a60');
  for(let j=0;j<6;j++)rect(x+9,236+j*18,7+(i*11+j*41)%26,3,(i+j)%4?'#69bfea4a':'#ffc9a875')
 }
 for(let i=0;i<4;i++)line(0,218+i*8,1280,218+i*8,'#162445',2);
 rect(0,421,1280,36,'#131a36');rect(0,423,1280,4,'#4c6294');
 for(let i=0;i<5;i++){
  const x=i*414-((scroll*.24+time*26)%414);
  rect(x,293,407,123,grad(0,293,0,416,'#6886b1','#373d77','#15234e'),13);
  rect(x+2,298,403,5,'#8192c8',3);rect(x+1,372,405,6,'#e16587');
  for(let j=0;j<6;j++){
   const u=x+12+j*65;rect(u,314,57,44,'#18264d',5);
   rect(u+3,317,51,37,grad(0,316,0,352,'#9bdced','#6588b6'),4);
   poly([[u+5,350],[u+16,317],[u+32,317],[u+20,350]],'#dbfffe4d');
   if(j%3===1){rect(u-2,305,61,96,'#27356188',2);line(u+28,305,u+28,402,'#16264d',2)}
   else {circ(u+29,342,6,'#404a75');rect(u+16,348,26,6,'#404a75',4)}
  }
 }
 rect(0,164,1280,288,grad(0,164,0,452,'#13183582','#1a214650','#0b173fc4'));
 for(let i=-1;i<12;i++){
  const x=i*150-scroll*.46%150;
  rect(x,146,8,305,'#132144');rect(x+8,146,2,305,'#6ba0c49c');
  if(i%2===0)poly([[x+10,153],[x+93,153],[x+4,388]],'#b5faff0b')
 }
 rect(0,0,1280,158,grad(0,0,0,160,'#0b1128','#172346'));
 for(let k=0;k<3;k++){
  rect(0,93+k*16,1280,12,'#080f26');rect(0,95+k*16,1280,3,k===2?'#80505e':'#303f66')
 }
 for(let i=-1;i<5;i++){
  const x=i*382-(scroll*.74)%382;
  rect(x+48,144,270,14,'#0a1833',5);rect(x+53,149,260,5,'#85e5ff',3);
  rect(x+58,150,250,2,'#ffffff');
  poly([[x+55,155],[x+309,155],[x+431,502],[x-69,502]],grad(0,155,0,491,'#7aefff2d','#66d6ff00'));
  glow(x+173,155,147,'112,227,255',.18);
  rect(x-15,92,59,427,'#0e1631');rect(x-12,104,48,414,grad(x-12,0,x+36,0,'#1f3152','#385080','#1c284a'));
  rect(x-4,144,3,296,'#7386a7');rect(x+30,150,7,286,'#121935');
  rect(x-12,319,48,35,'#bc5b75');rect(x-12,325,48,4,'#eeb397');
  for(let j=0;j<7;j++)rect(x+10,186+j*16,11,6,'#13213a',2)
 }
 rect(0,446,1280,279,grad(0,446,0,647,'#283357','#171834','#080e24'));
 for(let i=0;i<66;i++){
  const x=(i*163+time*5-scroll*.6+8000)%1300,y=175+(i*93%311)+sin(time+i)*6;
  circ(x,y,i%3*.45+.45,i%2?'#ffdba778':'#b3ffff99')
 }
}
function railSign(x,name,index){
 for(const n of [-133,133])line(x+n,82,x+n,181,'#09162d',5);
 rect(x-172,170,344,70,'#07132d',9);outline(x-172,170,344,70,9,'#728ebd',2);
 rect(x-165,177,54,56,'#213964',6);heavy('0'+index,x-138,205,26,mint,'center');
 label(name,x-91,205,25,'#f1f9ff',850);label('→',x+131,202,37,gold,900,'center');
 rect(x-147,238,294,3,'#54eae2')
}
function railPlatform(p){
 const {x,y,w}=p;
 if(p.platform||p.id>=4){
  rect(x,y,w,21,'#071634',4);rect(x+2,y,w-4,4,'#adfffa');
  for(let j=4;j<w-22;j+=22)poly([[x+j,y+17],[x+j+8,y+7],[x+j+20,y+7],[x+j+12,y+17]],'#5397ad');
  for(const d of [x+16,x+w-16])line(d,y+23,d+(d<x+w/2?39:-39),y+23,'#f9bb6d',3);
  return
 }
 rect(x,y,w,152,'#10152b');rect(x,y+14,w,57,grad(0,y,0,y+70,'#435984','#1b2644'));
 for(let a=x;a<x+w-4;a+=124){
  if(a<cam.x-144||a>cam.x+1290)continue;
  const z=Math.min(w+x-a-3,121);
  rect(a,y+25,z,34,'#12203b',3);rect(a+1,y+26,z-2,29,'#24355a',3);
  if(z>90){for(let j=0;j<8;j++)rect(a+15+j*11,y+32,6,15,'#13213f',2);
  line(a,y+72,a+98,y+161,'#243051',13);line(a,y+74,a+91,y+156,'#39496d',2)}
 }
 rect(x,y-1,w,12,'#748ca4');rect(x,y-1,w,4,'#e4f6ff');
 rect(x,y+12,w,6,'#1f2638');rect(x,y+18,w,3,'#50e9ec');
 for(let n=x+5;n<x+w-20;n+=28)if(n>cam.x-40&&n<cam.x+1280)rect(n,y+5,16,5,'#ffc16e');
 for(const a of [x,x+w-80]){
  rect(a,y,80,19,'#201c39');
  for(let i=0;i<4;i++)poly([[a+20*i,y+18],[a+20*i+9,y+1],[a+20*i+19,y+1],[a+20*i+10,y+18]],'#ffc35f')
 }
}
function railGate(x,base,on){
 rect(x-13,base-98,26,99,'#233559',5);rect(x-9,base-87,18,11,on?'#ff4f77':mint,3);
 if(on){
  rect(x-4,139,8,base-139,'#ff5575a0');line(x,139,x,base,'#ffc3b7',2);
  for(let i=0;i<6;i++){const y=base-30-i*55;glow(x,y,40,'255,60,83',.4);line(x-8,y+8,x+8,y-8,'#ff9671',4)}
 }else{glow(x,base-85,30,'50,246,213',.48);label('›',x,base-119,43,mint,900,'center')}
}
function drawSensor(l,i){
 const {go,remain}=lightAt(l),x=l.x,col=go?mint:'#ff867f';
 const floor=i?500:480;
 for(let k of [-1,1])line(x+k*44,111,x+k*44,231,'#0d1533',4);
 rect(x-74,224,148,75,'#101b39',13);outline(x-74,224,148,75,13,col,2);
 glow(x-42,257,38,go?'22,251,187':'255,85,64',.5);
 circ(x-42,256,15,col);label(go?'›':'×',x-42,254,29,ink,900,'center');
 label(go?'통과':'대기',x+18,254,22,col,900,'center');
 rect(x-55,280,110,5,'#3b4462',2);rect(x-55,280,110*remain/(go?2.4:1.5),5,col,2);
 if(!go){
  rect(x-12,300,24,320,'#ff39652e');line(x,300,x,622,'#ff8369',4);
  for(let y=320;y<621;y+=33)line(x-8,y,x+8,y+10,'#ff6a82',4)
 }
 for(let j=-1;j<=1;j++){
  const u=x+j*38,y=floor-26+Math.abs(j)*7;
  line(u-8,y-10,u+3,y,col,4);line(u+3,y,u-8,y+10,col,4)
 }
}
function motorArt(){
 const b=boss,hot=b.state==='weak'||b.state==='hover'&&!b.air.hit,warn=b.state==='warn',swing=b.state==='swing',col=hot?mint:rail.high?'#ffab5e':'#ff6386';
 const x=b.x,y=b.y,Y=rail.high?375:485;
 if(warn||swing){
  const a=warn?1-b.t/.9:1;
  rect(9460,Y-16,920,32,col+'30');
  c.save();c.setLineDash([10,9]);line(9460,Y,10380,Y,col,2);c.restore();
  for(let j=0;j<11;j++){
   const u=9520+j*78,v=Y+(rail.high?-1:1)*sin(time*14)*4,d=rail.high?1:-1;
   line(u-11,v-7*d,u,v+4*d,col,4);line(u,v+4*d,u+11,v-7*d,col,4)
  }
  if(warn)rect(9460,Y+14,920*a,3,col);
  if(swing){
   rect(9460,Y-24,920,48,grad(0,Y-24,0,Y+24,col+'00',col,col+'00'));
   rect(9460,Y-7,920,14,'#fff6dc')
  }
 }
 // The weak point stays in world space. The officer braces behind it and presents
 // the shield in the direction of the incoming kick. The glove and shield change facing together at full size.
 const shift=b.air?.side||0,ship=art['bari-art'],turn=1-shift/67;
 const hand=turn>=0?1:-1, raised=b.air?clamp((460-y)/85,0,1):0;
 const brace=hot?0:warn?easeSky((.9-b.t)/.33):swing?1:0;
 const span=124+brace*3-2*raised-11*clamp(b.hit*7,0,1);
 const centre=span*turn,up=b.air?raised*26:460-y;
 c.save();c.translate(x+centre,520);c.scale(1,.094);glow(0,0,155,'4,5,22',.66);c.restore();
 c.save();c.translate(x,y);
 const lean=b.air?(b.hp?b.air.lean:-.21*easeSky((1.14-rail.finish)/.76)):b.hp?(warn?-.05*(1-b.t/.9):swing?-.085:.009*sin(time*4)):0;
 c.rotate(lean);
 c.save();c.translate(centre,up);c.scale(hand,1);c.translate(-66,0);
 const thrust=raised*(b.hp?1:0);
 if(thrust>0){
  c.save();c.globalCompositeOperation='lighter';
  for(const i of [38,80]){
   const len=thrust*(40+7*sin(time*32+i));
   glow(i,51,49,'255,134,34',thrust*.67);
   glow(i,57+len*.32,28,'255,190,58',thrust*.71);
   glow(i,57+len*.8,15,'255,114,23',thrust*.60)
  }
  c.restore()
 }
 c.drawImage(ship,0,0,882,992,-44,-188,220,248);
 glow(54,-175,warn?60:33,'255,127,30',warn?.58+.3*sin(39*time):.18+.12*cos(10*time));
 // The baton is carried in the outside hand so it never passes over the visor in flight.
 const lockAngle=rail.high?.221:-.028;
 const lift=1.805+.07*raised, swingEase=warn?easeSky(1-b.t/.16):swing?1:b.state==='weak'?1-easeSky((1.4-b.t)/.28):0;
 const angle=lift+(lockAngle-lift)*swingEase;
 const len=185+282*swingEase;
 c.save();c.translate(135,13);c.rotate(angle-PI/2-hand*lean);
 c.drawImage(ship,1352,0,165,1019,-18,-len,36,len+32);
 c.restore();c.restore();
 // Fixed brass shield rim, inset spinning blades and an armoured edge.
 c.save();
 // Anchor to the hand even during a facing change. The attackable pose
 // reaches its world-space target before a kick can be released.
 c.translate(centre-hand*span,0);
 c.scale(hand,1);
 c.rotate(-.10-.11*raised+.05*brace);
 c.scale(.90,1);
 if(hot)glow(0,0,88,'40,255,229',.86);
 const disc=(dx,dy)=>c.drawImage(ship,890,273,440,440,dx-61,dy-61,122,122);
 for(let d=13;d>0;d-=3)disc(d,1);
 disc(0,0);
 if(hot){
  c.save();c.beginPath();c.arc(0,0,43,0,2*PI);c.clip();
  c.rotate(time*3.1);disc(0,0);c.restore()
 }
 if(hot){
  c.save();c.globalCompositeOperation='lighter';
  glow(0,0,29,'68,255,231',.63+.26*sin(time*23));glow(0,0,11,'235,255,250',.85);c.restore()
 }else{
  glow(0,0,28,'29,12,34',.95);
  if(b.hp){circ(0,0,12,'#701831');glow(0,0,16,'255,68,50',.95);line(-6,0,6,0,'#ffddbd',3)}
 }
 if(b.hit>0)glow(0,0,39,'255,235,172',Math.min(.85,b.hit*6));
 c.restore();
 c.restore()
}
function railMap(){
 rect(0,0,1280,720,'#060f29f5');heavy('STARLINE',85,91,31,gold);label('1장  02    /    별에 새겨진 연습실',303,91,24,paper,850);
 label('Q    닫기',1040,46,19,mint,850,'center');
 const X=x=>67+x*.106;
 for(const [i,name] of railNames.entries()){
  const u=145+i*165;
  rect(u-77,171,154,132,i===railZone()?'#234867':'#142546',12);
  label('0'+(i+1),u,198,17,mint,800,'center');label(name,u,237,20,i===railZone()?gold:paper,850,'center');
  label(['장갑형 1기','양쪽 2기','아래 → 위','신호등 2개','중계기 2개','중간보스 · 돌진형','보스 · 바리'][i],u,274,16,i>4?'#ffbd96':'#b1c1e0',750,'center')
 }
 for(const p of railDecks)rect(X(p.x),355+p.y*.1,p.w*.106,7,'#657ba6',3);
 for(const [i,[x]] of railStarts.entries()){
  const u=X(x);line(u,369,u,406,i<=rail.cp?mint:'#69728a',2);
  poly([[u,365],[u+18,372],[u,380]],i<=rail.cp?mint:'#69728a')
 }
 for(const l of railStops)circ(X(l.x),383,7,lightAt(l).go?mint:'#ff8f98');
 for(const m of foes)if(m.hp)star(X(m.x),m.floor>=4?345:368,10,'#ff997c');
 star(X(motorX),365,19,'#ff8f99',5);ring(X(hero.x),386,12,mint,3);circ(X(hero.x),386,6,'white');
 label('현재 위치   ○       저장 지점   ⚑       적   ✦          R   저장 지점으로 복귀',640,473,19,'#bfe6ff',700,'center');
 primary(466,532,348,'타이틀로 돌아가기',false);
 label(rail.replay?'다시 도전할 때는 완료 보상이 추가되지 않아요.':'마지막 저장 지점에서 이어갈 수 있어요.',640,654,18,mint,700,'center')
}
function railHud(){
 const zone=railZone(),h=hero,r=rail,b=boss,g=h.grab,target=targetMob();
 rect(0,0,1280,121,grad(0,0,0,121,'#060d25','#08102adb','#11193400'));
 heavy('STARLINE',34,39,28,gold);label('02   '+railNames[zone],34,77,20,paper,800);
 controls();encounterHud();shopBadge();rect(978,24,124,42,'#121b3ee0',21);label('Q   지도',1040,46,19,'#cbeaff',800,'center');
 const center=(s,y,size,col)=>label(s,665,y,size,col,850,'center');
 rect(403,15,526,66,'#0b1432ee',15);
 if(r.boss){
  label('바리',427,40,23,gold,900);label('BARRIER    /    '+(b.hp<75?'02':'01'),497,41,15,'#f2b0b4',850);
  label(b.hp+'  /  150',906,40,20,paper,800,'right');
  rect(427,59,479,8,'#433556',4);if(b.hp)rect(427,59,479*b.hp/150,8,b.state==='weak'?mint:'#ff806f',4);
  rect(665,57,2,12,ink);
  if(b.air&&b.hp){
   rect(445,551,440,43,'#100f2aee',13);
   center(b.air.pass===2?'착륙 준비    ·    차단봉 주의':b.air.hit?'별 킥 성공!':h.link?.armed?'모터 조준    ✦    별 킥':h.link?'X    모터에 별 킥':b.air.fired?'다음 별을 기다려요':'Z    별 타기     →     X    별 킥',573,21,mint)
  }else if(b.state!=='ready'&&b.hp){
   const weak=b.state==='weak',col=weak?mint:r.high?'#ffd098':'#ff99aa';
   rect(487,91,355,43,'#100f2aee',13);
   center(weak?'모터 노출    ·    가까이에서 X':r.high?'▼    위쪽 공격    ·    바닥에 서기':'▲    아래 공격    ·    점프!',114,21,col)
  }
 }else{
  const info=['장갑형을 멈추고 오른쪽으로','양쪽 장갑형을 모두 멈추기',passed(7)?'화물 승강장으로 이동':passed(5)?'위쪽 선반    ·    점프 또는 Z':'아래쪽 장갑형 두 기를 정지','초록불에 점프 후 대시',passed(12)?'통제 데크로 이동':passed(11)?'보호막 해제    ·    장갑형 공격':passed(9)?'양쪽 중계기를 먼저 끊기':'전력 중계실    ·    앞쪽 두 기 정지',passed(18)?'연습실 입구로 이동':passed(17)?'중간보스    ·    '+({guard:'돌진형 접근',tell:'곧 돌진! 점프',rush:'점프!',exposed:'지금 공격!'})[foes[17].state]:passed(14)?'교차 사격    ·    세 기 정지':'상단 두 기를 먼저 정지','보스    ·    바리'][zone];
  label(r.replay?'재도전':'1장  02',426,40,17,mint,850);
  label(info,524,40,20,paper,800);
  for(let i=0;i<7;i++)rect(426+i*69,61,62,5,i<zone?mint:i===zone?gold:'#394565',2)
 }
 if(r.finish)badge(665,112,'인식 오류 해제   ·   녹화 시작',mint,331);
 if(r.radio?.t>0&&!introLocked()){
  const a=cast[r.radio.who];rect(335,97,641,42,'#09122ef2',13);
  label(a[0],355,119,18,a[3],900);label(r.radio.text,420,119,18,paper,750)
 }
 if(r.checkpointFlash>0&&!r.replay)badge(1107,117,saveOK?'저장 완료':'저장 불가',mint,150);
 if(noticeT>0&&!r.boss)badge(660,161,notice,gold,294);
 const sky=r.boss&&b.air&&b.air.pass<2&&!b.air.hit;
 const counter=!!(g?.latched&&g.m.hp&&foes.some(m=>m.hp&&m.warn>0&&railActive(m)));
 const hint=counter?(h.stock?'Shift  잡기 이탈':'반격 주의!'):r.finish?'출입 제한 해제':sky?(h.link?'별 킥 준비':'빛나는 별을 타세요'):r.boss?(b.state==='weak'?'모터에 X 공격':b.state==='ready'?'경고등 확인':r.high?'바닥에서 대기':'아래 공격은 점프'):g?(levels.volley?'Z 유지 + X 연타':'놓으면 반동 킥'):target?'Z로 잡고 X 공격':zone===3?(thumbPad?'공중에서 대시':'공중에서 Shift'):thumbPad?'스틱 끝까지 밀어 달리기':'두 번 눌러 달리기';
 rect(0,620,1280,100,'#090d25');line(0,620,1280,620,'#767bb9',2);
 key(20,98,'←','','left');key(138,98,'→','','right');dashMeter();
 key(708,176,'SPACE','점프','jump','#d8ddff');key(899,175,'Z',sky?'별 타기':r.boss?'잠김':g?'놓기':'포착 '+(maxChain()-h.grabs)+'/'+maxChain(),'hook',sky||target||g?mint:'#999cba');
 key(1090,173,'X',sky?'별 킥':levels.volley?'연타 '+(g?.requested||h.attack?.stage||0)+'/'+maxHits():g?'타격':h.ground?'잽':'공중 킥','hit');
 label(g?.touchHeld?'X 공격  ·  Z 다시 탭해 놓기':thumbPad&&target&&!r.boss?'Z 탭으로 잡기 유지':hint,hintCenter,656,19,mint,850,'center');label(thumbPad&&canDrop(h)?'↓ + 점프   아래층으로':g?.touchHeld?'대시로 잡기 이탈':r.finish?'연습실 입구':sky?'공중에서 X 한 번':r.boss?'빛날 때만 공격 가능':'R   저장 지점으로',hintCenter,685,16,'#bec9eb',750,'center');
 if(mode==='pause'){rect(0,0,1280,720,'#070a26ca');heavy('PAUSE',640,300,64,paper,'center');badge(640,389,'계속하기   ↵',gold,226)}
 if(screenMap)railMap()
}
// Blend the whole officer against the clean stage once. Fading each shield
// layer separately would leave its stacked rim visible longer than the body.
let cleanStage=null;
function drawOfficer(){
 if(boss.hp>0){motorArt();return}
 if(rail.exit||rail.finish<=.10){cleanStage=null;return}
 const fadeOut=easeArc(clamp((.50-rail.finish)/.40,0,1));
 if(!fadeOut){motorArt();return}
 if(!cleanStage){
  const canvas=document.createElement('canvas');
  canvas.width=cv.width;canvas.height=cv.height;
  cleanStage=canvas.getContext('2d')
 }
 cleanStage.drawImage(cv,0,0);
 motorArt();
 c.save();c.resetTransform();c.globalAlpha=fadeOut;c.drawImage(cleanStage.canvas,0,0);c.restore()
}
function renderBari(){
 terminalBackdrop(cam.x);
 c.save();c.translate(-cam.x+shake*sin(time*128),shake*cos(time*173)*.55);
 landmarks();workshops();[489,1830,2740,4878,5940,7470,9917].forEach((x,i)=>{if(i!==6||!rail.boss)railSign(x,railNames[i],i+1)});
 for(const p of railDecks)railPlatform(p);
 for(let i=1;i<7;i++){
  const [x,id]=railStarts[i],y=railDecks[id].y;
  line(x,y,x,y-52,'#acb9d2',3);poly([[x,y-53],[x+33,y-45],[x,y-32]],i<=rail.cp?mint:'#8794b2')
 }
 for(const [x,y,n] of railGates)railGate(x,y,!passed(n));
 railStops.forEach(drawSensor);
 // Service entrance retracts as the last motor segment breaks.
 const edge=rail.exit?1:rail.finish?1-rail.finish/1.14:0;
 c.save();c.translate(5190,0);rect(5350,177,194,343,'#0b142e');rect(5357,186,180,334,'#87f6e8');
 for(let j=0;j<15;j++){let y=187+j*22-edge*335;if(y>178){rect(5357,y,180,21,'#283754');rect(5357,y,180,3,'#3e5276')}}
 rect(5350,141,194,42,'#0c1a32');label('STUDIO  A',5447,162,20,mint,900,'center');
 c.restore();
 if(rail.exit){
  renderStudioExit();c.restore();youngwooWindow();return
 }
 if(boss.air&&boss.hp)starRoute();drawOfficer();novaBehind();enemyLayer();
 const pulse=hero.lance&&time>=hero.lance.at&&time-hero.lance.at<.48;
 if(pulse)lanceBurst(hero.lance);
 player();if(pulse)lanceCore(hero.lance);
 effects();sparks();c.restore();
 if(rail.finish){badge(665,112,'출입 제한 해제',mint,224);return}
 railHud();const a=Math.max(fade/.4,restoreT?1-restoreT/.31:0);if(a>0)rect(0,0,1280,720,'rgba(8,12,35,'+Math.min(1,a)+')')
}
function bariCard(){
 terminalBackdrop(4270);rect(0,0,1280,720,'#060d2bc9');tag('1장    /    2챕터 완료');
 keyCharm(640,162,1.3);label('별에 새겨진 연습실',640,277,58,paper,900,'center');
 circ(515,341,7,'#ff6c85');label('REC    녹화가 시작됐다',658,341,24,'#ffb4bd',800,'center');
 label((firstClear?'첫 완료    +3 SP':'첫 완료 보상 수령 완료')+'      /      보유 '+balance()+' SP',640,407,23,gold,850,'center');
 label('다음 이야기    03    리허설이 끝나지 않아',640,474,20,mint,750,'center');
 primary(339,551,280,'다시 도전   R',false);primary(659,551,280,'3챕터 시작   ↵');label('Esc   타이틀로',640,682,17,paper,700,'center')
}
function railCutaway(){
 const rec=scene==='recording';
 rect(82,142,535,238,'#0a112cef',16);outline(82,142,535,238,16,'#90bada',2);
 if(!rec){
  keyCharm(179,230,2.24);label('B1     /     STUDIO   A',289,194,20,mint,850);
  label('별에 새겨진 연습실',287,241,30,paper,900);
  const warn=lineNo>=2;
  rect(286,281,287,53,warn?'#672541':'#133d51',9);
  label(warn?'미반납 장비  ·  출입 제한':'출입 확인  ·  통과',430,308,20,warn?'#ffd3cc':mint,850,'center')
 }else{
  rect(97,157,505,208,'#1d2f50',9);
  for(let j=0;j<8;j++)rect(100+j*64,210,54,102,'#253f62');
  rect(97,332,505,4,'#85dcd8');rect(97,336,505,23,'#14213c');
  c.save();c.translate(305,328);c.scale(.67,.67);drawStanding(.49);c.restore();
  for(let j=0;j<42;j++)rect(97,159+j*5,505,1,'#6aeaff24');
  circ(126,183,7,'#ff6c83');label('REC    /    00:00:01',145,183,17,'#ffd9dd',850);label('04 / 04',529,184,19,mint,850);
  c.save();c.translate(455,329);c.scale(.68,.68);sprint(2,0,0,.277);c.restore()
 }
}
// Trackside landmarks behind the actors keep the four legs identifiable.
function landmarks(){
 const X=cam.x;
 if(X<1300){
  for(let x of [78,940]){
   rect(x,191,199,314,'#142540db',3);rect(x+6,195,187,300,'#284663',4);
   rect(x+6,195,187,101,'#236889');heavy('B1',x+98,248,69,'#a2f2f4','center');
   for(let i=0;i<6;i++)rect(x+17,312+19*i,165,14,'#142744',3);
   rect(x+11,444,176,4,'#87dbeb');rect(x+11,454,176,4,'#d5945d')
  }
  for(const x of [318,578,994]){
   rect(x-8,484,16,35,'#26304d');rect(x-8,488,16,9,'#ffae58');
   rect(x-8,499,16,5,'#e4eaff')
  }
 }
 if(X>2760&&X<5530){
  for(const x of [4090,4585,4980,5480]){
   const y=298+sin(time*.9+x)*13;
   line(x-60,112,x-60,y,'#131e37',6);line(x+60,112,x+60,y,'#131e37',6);
   rect(x-85,y-16,170,22,'#101b37',3);
   rect(x-82,y,164,97,'#654050',4);
   for(let j=-70;j<81;j+=20)rect(x+j,y+8,9,80,'#9a5758',2);
   rect(x-79,y,157,7,'#d07b64');rect(x-81,y+88,161,9,'#302337');
   rect(x-55,y+26,110,36,'#462e48',4);heavy('FRT   0'+(x%3+1),x,y+45,18,'#ffd5a6','center');
   for(let i=0;i<8;i++)rect(x-76+20*i,y-10,12,7,'#d9a45f')
  }
 }
 if(X>7950){c.save();c.translate(5190,0);
  rect(4165,149,1460,371,grad(0,149,0,520,'#342457','#552e57','#1b1638'));
  rect(4165,185,1460,4,'#c57890');
  for(let j=0;j<17;j++){
   const x=4168+j*87;rect(x,193,83,327,'#100e2c60',7);
   rect(x+8,201,5,310,'#87507952',3);
   for(let k=0;k<9;k++)rect(x+16,219+28*k,53,8,'#2116366e',2)
  }
  for(let x of [4278,5040,5325]){
   glow(x,267,126,'255,125,149',.3);
   rect(x-12,182,24,332,'#100f2c',5);rect(x-4,205,8,248,'#fa869e',3);rect(x-2,205,4,248,'#ffe4b9',2)
  }
  rect(4380,276,509,131,'#140f2c',14);outline(4380,276,509,131,14,'#9e5873',3);
  heavy('STUDIO',4561,343,65,'#b57491','center');star(4729,343,34,'#be819e',4,.2);
  heavy('A',4811,343,73,'#d7919c','center');
  for(const x of [4250,4520,4830,5170]){
   poly([[x,153],[x+47,153],[x+176,519],[x-143,519]],grad(0,153,0,516,'#ffb07b29','#ff947900'));
   rect(x,149,49,10,'#ffdb9f',4)
  }
  c.restore()
 }
}
function starRoute(){
 const a=boss.air;
 if(a.pass===2||a.hit||!boss.hp)return;
 const x=a.sx,y=a.sy;
 if(a.lock!=null){
  const q=a.lock,f=a.fired;
  rect(q-65,147,130,373,f?'#fb466e84':'#fa40512a');
  for(const d of [-1,1])line(q+d*65,145,q+d*65,520,'#ff6e8f',3);
  if(f){line(q,145,q,520,'#ffdad6',15);glow(q,450,139,'255,100,120',.87)}
  else label('!',q,412,45,'#ffb375',900,'center')
 }
 if(hero.link?.kick)return;
 c.save();c.setLineDash([7,10]);c.lineDashOffset=-time*51;
 c.beginPath();c.moveTo(x,y);c.lineTo(a.tx,a.ty);c.lineWidth=3;c.strokeStyle='#87fff5';c.stroke();c.restore();
 glow(x,y,103,'50,231,255',.91);
 for(let i=0;i<3;i++)ring(x,y,39+sin(time*6)*3,'#b7fff9',3,time*2+i*PI*2/3,1.3);
 star(x,y,37,gold,5,.04);star(x,y,26,'#fffada',5,.04);
 for(let i=0;i<7;i++){const t=i*2.4+time*.81;star(x+cos(t)*57,y+sin(t)*50,3+i%4,'#fffbc4')}
 if(!hero.link){circ(x,y,13,ink);label('Z',x,y,17,paper,900,'center')}
}
// Soft hand-shaped jet, filament sparks and breakup mist. No outline primitives.
// The seed is private to the artwork, so redrawing a held frame never changes the simulation.
function dustSeed(n){
 let x=(n|0)+7111;
 return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}
}
const grainBank=new Map();
function softInk(name,rgb,rough=0){
 if(grainBank.has(name))return grainBank.get(name);
 const image=document.createElement('canvas'),N=128;
 image.width=image.height=N;
 const ctx=image.getContext('2d'),pixels=ctx.createImageData(N,N),rng=dustSeed(77+rough);
 const grid=Array.from({length:128*128},()=>rng());
 function fog(x,y,n){
  const u=x/n,v=y/n,i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,a=i+j*128;
  return (grid[a]*(1-f)+grid[a+1]*f)*(1-g)+(grid[a+128]*(1-f)+grid[a+129]*f)*g
 }
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=(i-63.5)/64,y=(j-63.5)/64,r=x*x+y*y,k=(j*N+i)*4;
  let a=Math.pow(Math.max(0,1-r),3.3);
  if(rough){
   const m=.45*fog(i,j,23)+.29*fog(i,j,10)+.16*fog(i,j,5)+.10*fog(i,j,2);
   a*=Math.max(0,m-.32)*2.7
  }else a*=Math.exp(-2*r);
  pixels.data[k]=rgb[0];pixels.data[k+1]=rgb[1];pixels.data[k+2]=rgb[2];pixels.data[k+3]=a*255
 }
 ctx.putImageData(pixels,0,0);grainBank.set(name,image);return image
}
const ionPigments={ice:[74,198,255],violet:[137,74,255],white:[255,248,220],peach:[255,129,37],rose:[255,56,108],sky:[55,111,248]};
function airbrush(x,y,w,h,rot,key,opacity,grit=0){
 if(opacity<=.002||w<=0||h<=0)return;
 const brush=softInk(key+grit,ionPigments[key],grit);
 c.save();c.globalAlpha*=Math.min(1,opacity);c.translate(x,y);c.rotate(rot);
 c.drawImage(brush,-w,-h,2*w,2*h);c.restore()
}
// Exponential falloff instead of an opaque cutout or starburst.
function sparkFiber(x,y,dx,dy,width,pigment,alpha){
 const d=Math.hypot(dx,dy);
 if(d<.15||alpha<.004)return;
 const a=Math.atan2(dy,dx);
 airbrush(x-dx*.44,y-dy*.44,d*1.24,width*4,a,pigment,alpha*.58);
 airbrush(x-dx*.35,y-dy*.35,d*.81,width*1.42,a,'white',alpha);
 airbrush(x,y,width*2.05,width*1.4,a,'white',alpha*.94)
}
function lanceRush(h,l){
 const d=Math.hypot(h.x-l.startX,h.y-l.from),rand=dustSeed(135);
 c.save();c.translate(h.x,h.y);c.scale(h.dir,1);
 c.save();c.globalCompositeOperation='lighter';
 if(l.frame<skyCharge){
  airbrush(9,-51,72,41,.28,'violet',.55,1);airbrush(10,-52,29,25,0,'ice',.78);
  c.restore();c.restore();return
 }
 c.translate(54,-53);c.rotate(l.angle);
 const w=d+47;
 for(let j=0;j<46;j++){
  const t=(rand()+l.frame*.017)%1,x=-w*t,y=(rand()-.5)*(9+t*68)+sin(t*7+j)*t*8;
  const a=.22+.62*(1-t);
  airbrush(x,y,32+rand()*66,9+rand()*18,(rand()-.5)*.19,j%3?'sky':'violet',a*.58,1);
  if(j%2===0)sparkFiber(x,y,14+rand()*56,(rand()-.5)*5,.6+rand()*1.3,j%5?'ice':'peach',a)
 }
 airbrush(-33,0,110,16,0,'ice',.75);airbrush(-9,1,37,12,0,'white',.96);
 c.restore();
 for(const i of [3,2,1]){
  const n=i*Math.min(d/3,33);if(n<4)continue;
  c.save();c.globalAlpha=.28-i*.07;c.translate(-n*cos(l.angle),-n*sin(l.angle));c.scale(ZOOM,ZOOM);lancePose(l.angle);c.restore()
 }
 c.restore()
}
function lanceBurst(f){
 const age=time-f.at,u=clamp(age/.48,0,1),rand=dustSeed(169+f.dir*52);
 const punch=Math.exp(-age*15),tail=(1-u)**1.55;
 if(!f.local){c.save();c.globalAlpha=.34*Math.max(0,1-age/.23);rect(cam.x-20,0,1320,564,'#130b2a');c.restore()}
 c.save();c.translate(f.x,f.y);c.scale(f.dir,1);c.rotate(f.angle);
 c.globalCompositeOperation='lighter';
 airbrush(0,0,176,137,0,'violet',.45*tail);
 airbrush(8,0,98,78,.2,'peach',.47*punch);
 // Torn, cool wake behind the shoe. The warm jet continues through the motor.
 for(let j=0;j<38;j++){
  const t=rand(),x=-t*(f.length+74)+u*135,y=(rand()-.5)*(18+t*58)+sin(j+t*5)*u*60;
  airbrush(x,y,48+rand()*83,8+rand()*25,(rand()-.5)*.16,j%3?'sky':'violet',(.14+.52*(1-t))*Math.exp(-age*13),1);
  if(j%4===1)sparkFiber(x,y,50+70*rand(),rand()*6-3,1.05,'ice',.73*Math.exp(-age*18))
 }
 // Irregular clouds have their own release delays. The hot centre breaks open,
 // then the translucent powder curls away along the direction of the kick.
 for(let i=0;i<57;i++){
  const a=(rand()-.5)*4.45,reach=25+rand()*122,delay=rand()*.055-.048;
  const p=clamp((age-delay)/(.19+rand()*.21),0,1),z=1-(1-p)**3;
  const x=cos(a)*reach*(z+.09)+p*36,y=sin(a)*reach*(z+.09)*.60+p*p*38;
  const scale=13+35*rand()+26*p;
  airbrush(x,y,scale*1.83,scale*.8,a+sin(i)*p, i%5<2?'peach':i%5===2?'rose':i%5===3?'violet':'ice',(.11+rand()*.36)*(1-p)**1.6*(.12+.88*Math.min(z*3,1)),1+i%3)
 }
 // Each spray has a narrow fan and an independent opening time.
 const jets=[[-1.8,.19,140],[-.98,.35,211],[-.24,.26,237],[.52,.29,180],[1.36,.23,166],[2.08,.38,109],[2.86,.22,132],[-2.51,.23,88]];
 for(let j=0;j<jets.length;j++){
  const [base,spread,travel]=jets[j],shift=(rand()-.5)*.22;
  for(let i=0;i<13;i++){
   const a=base+shift+(rand()+rand()-1)*spread*1.9;
   const lead=i<3,lag=lead?-.045-rand()*.018:rand()*.105-.036;
   const life=.23+rand()*.24,dt0=age-lag,t=clamp(dt0/life,0,1);
   const radius=travel*(.38+rand()*.91),z=1-(1-t)**3,fall=rand()*105;
   const x=cos(a)*radius*z+38*t,y=sin(a)*radius*z+fall*t*t;
   const col=(j+i)%7===0?'violet':(j===1||j===6||i%5===0)?'ice':'peach';
   const bright=(.65+.35*rand())*(1-t*t)*(1-u)**.66*Math.min(1,z*4),scale=lead?1.7+rand():.45+rand()*1.05;
   const span=(lead?59+rand()*106:rand()*22)*(1-t)**2;
   if(dt0<0||t===1)continue;
   const flicker=lead?1:.74+.26*sin(j+i*8+dt0*55);
   sparkFiber(x,y,cos(a)*span,sin(a)*span+fall*t*.08,scale,col,bright*flicker);
   airbrush(x,y,scale*5.6,scale*3.3,a,col,bright*.82)
  }
 }
 // Leading strands: hot tips with irregular trails that unravel into smoke.
 for(let j=0;j<15;j++){
  const direction=[-1.37,-.81,.10,.38,.93,1.86,2.51][j%7]+rand()*.48-.24;
  const length=106+rand()*165,bend=(rand()-.5)*.60;
  const t=clamp((age+.048-rand()*.044)/(.24+rand()*.22),0,1);
  const bright=(1-t)**1.22,tip=1-(1-t)**3;
  const tint=j%4===1?'ice':j%4===3?'violet':'peach';
  for(let k=0;k<23;k++){
   const v=tip*(1-k*.039),r=length*v,a=direction+bend*v+sin(v*13+j)*.014;
   const x=cos(a)*r,y=sin(a)*r+46*t*t,fade=bright*(1-k/23)**1.8;
   const w=rand()*7+6;
   airbrush(x,y,21,w,a,tint,fade*.44,1+j%3);
   airbrush(x,y,13,rand()*2.6+1.6,a+bend*v,tint,fade*.9);
   if(k<7)airbrush(x,y,9,1.35,a+bend*v,'white',fade*.96)
  }
 }
 // Fine hot dust, single-use glints and dying embers. No alternating full-frame flashes.
 for(let j=0;j<118;j++){
  const a=rand()*6.28,s=rand(),t=clamp((age+.033-rand()*.095)/(.27+rand()*.17),0,1);
  const r=(1-(1-t)**3)*(50+s*170),x=cos(a)*r+48*t,y=sin(a)*r*.78+71*t*t;
  const shine=(.70+.30*sin(t*21+j*62))**2*(1-t**2)*Math.min(t*6,1),sz=rand()*2.3+1.1;
  if(!t||t>=1)continue;
  airbrush(x,y,sz*2.1,sz,0,j%3?'white':'ice',shine);
  if(j%9===0){airbrush(x,y,sz*11,sz*7,0,'peach',shine*.52);airbrush(x,y,sz*14,sz*.66,0,'white',shine)}
 }
 c.restore()
}
function lanceCore(f){
 const age=time-f.at,t=clamp(age/.135,0,1);
 if(t===1)return;
 c.save();c.translate(f.x,f.y);c.scale(f.dir,1);c.globalCompositeOperation='lighter';
 c.globalAlpha=(1-t)**1.5;
 airbrush(0,0,174,7,-.05,'peach',.66);
 airbrush(0,0,105,2.4,-.05,'white',.87);
 c.rotate(f.angle);airbrush(11,0,69,32,0,'peach',.56,3);
 airbrush(0,0,37,18,0,'white',.78);airbrush(-2,0,94,6,0,'ice',.85);
 c.restore()
}
function skyTrail(h){
 const l=h.link;
 if(l.kick)return lanceRush(h,l);
 {
  const swing=l.u>=.59;
  const dx=swing?-25:175,dy=swing?-264:-242;
  const v=h.x+dx*h.dir*.30*ZOOM,w=h.y+(-88+dy*.30)*ZOOM;
  ribbon(v,w,l.x,l.y,'#a0fff5')
 }
 for(let j=1;j<trail.length;j++){
  const p=trail[j-1],q=trail[j],f=j/trail.length;
  line(p.x,p.y,q.x,q.y,'#39cef46a',28*f);
  line(p.x,p.y,q.x,q.y,'#ffffde',4*f);
  if(j%3===1)star(q.x,q.y+sin(j*9)*20,10*f,gold)
 }
}
function workshops(){
 for(const [x,w,k,rgb,tint] of [[2310,1660,0,'113,186,255','#243960'],[5630,1560,1,'81,247,220','#154052'],[7260,2050,2,'248,117,79','#56283d']]){
  if(cam.x+1280<x||cam.x>x+w)continue;
  const light=['#79b9f3','#62fadc','#ff995f'][k];
  rect(x,151,w,375,grad(0,151,0,520,'#101733',tint,'#13182d'));
  for(let j=x+16;j<x+w-185;j+=195){
   rect(j,181,182,315,'#0b173885',5);
   rect(j+5,184,172,6,light+'70',3);
   if(!k){
    for(let i=0;i<5;i++){
     rect(j+14,207+i*55,154,47,'#3b4d6c',5);rect(j+20,213+i*55,140,34,'#172844',5);
     for(let z=0;z<6;z++)rect(j+29+z*21,218+i*55,12,22,'#30435e',2)
    }
   }else if(k===1){
    for(let i=0;i<4;i++){
     rect(j+18+i*40,221,24,231,'#0b182b',10);
     const h=126+71*sin(time*1.1+i+j);
     rect(j+24+i*40,443-h,12,h,light+'64',7);
     rect(j+24+i*40,443-h,12,5,light)
    }
   }else{
    for(let i=0;i<3;i++)poly([[j+17+i*50,288],[j+39+i*50,288],[j+70+i*50,352],[j+39+i*50,416],[j+17+i*50,416],[j+48+i*50,352]],'#ef865633');
    rect(j+9,445,165,6,light+'68',2)
   }
   glow(j+88,197,136,rgb,.14);
   for(let i=0;i<3;i++){c.beginPath();c.moveTo(j,152+i*4);c.quadraticCurveTo(j+66,203+i*15,j+193,152+i*4);c.strokeStyle='#0b1129';c.lineWidth=4;c.stroke()}
  }
  for(let i=0;i<4;i++)rect(x,155+i*6,w,2,i===1?light:'#0c1229')
 }
}
function powerLink(m){
 if(m.kind==='ram'&&m.state==='tell'){
  const lo=Math.min(m.x,m.dest),w=Math.abs(m.x-m.dest);
  rect(lo,430,w,89,'#ff446235');rect(lo,508,w,7,'#ff5c70');rect(lo,508,w*(1-m.timer/1.05),7,'#fff4a6');
  for(let x=lo+30;x<lo+w;x+=41){line(x,458,x+12*m.dir,471,'#ffaa84',6);line(x+12*m.dir,471,x,484,'#ffaa84',6)}
 }
 if(m.id===11)relayVeil(m,false)
}
function renderStudioExit(){
 rect(10547,186,180,334,grad(10547,186,10727,520,'#216093','#69dacd','#f1ffea'));
 for(let i=0;i<5;i++)rect(10562+32*i,196,2,317,'#e6faff55');
 glow(10636,438,205,'88,251,224',.40);
 poly([[10547,519],[10727,519],[10727,578],[10410,578]],grad(0,519,0,578,'#77ffef62','#77ffef00'));
 for(let i=0;i<3;i++){
  const x=10589+i*36,v=clamp(.68+.35*sin(6*time-i),.3,1);
  c.save();c.globalAlpha=v;line(x,298,x+14,313,paper,6);line(x+14,313,x,328,paper,6);c.restore()
 }
 c.save();c.beginPath();c.rect(9400,0,1327,580);c.clip();
 c.globalAlpha=1-easeArc(clamp((hero.x-10620)/111,0,1));
 player();c.restore()
}
function youngwooWindow(){
 const e=rail.exit,[who,one,two,,mood]=lines[0],d=cast[who];
 const f=easeArc(clamp((elapsed-.39)/.33,0,1));
 c.save();
 rect(0,0,1280,124,grad(0,0,0,124,'#050b28cc','#060c2c00'));
 tag('02    연습실  /  REC');rect(1061,27,168,48,'#0e1338d9',24);
 label('건너뛰기   ››',1145,52,19,paper,700,'center');
 c.globalAlpha=f;c.translate((f-1)*42,0);
 rect(46,145,768,219,'#07102cf5',24);outline(46,145,768,219,24,'#91f5ff96',2);
 const im=art[d[2]],k=moods.indexOf(mood),w=im.width/3,h=im.height/2;
 c.save();c.beginPath();c.roundRect(54,154,194,201,19);c.clip();
 rect(54,154,194,201,grad(54,154,236,351,'#445ea0','#182450'));
 c.drawImage(im,w*(k%3),h*Math.floor(k/3),w,h,35,156,234,234);c.restore();
 rect(273,166,107,39,d[3],10);label(d[0],326,187,23,ink,900,'center');label(d[1],399,187,17,'#b9d6ea',700);
 label(one,273,245,25,paper,800);label(two,273,284,25,paper,800);
 rect(274,330,170,4,'#434c74',2);rect(274,330,170/lines.length,4,d[3],2);
 if(e.arrived)label('화면 터치  /  ENTER    다음  ›',781,332,18,d[3],800,'right');
 c.restore()
}
