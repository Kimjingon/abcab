const ink='#0d1433',gold='#ffe394',mint='#8ff5eb',paper='#fff9ed';
function label(t,x,y,size=18,color=paper,weight=700,align='left'){
 font(t,x,y,size,color,weight,align,'"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",Arial,sans-serif')
}
function outline(x,y,w,h,r,col,width=1.5){c.beginPath();c.roundRect(x,y,w,h,r);c.strokeStyle=col;c.lineWidth=width;c.stroke()}
function school(){
 c.drawImage(art.academy,0,0,1280,720);
 for(let i=0;i<38;i++){
  const x=(i*57+clock*7)%1300,y=64+(i*149)%450+sin(clock+i)*19;
  c.save();c.globalAlpha=.42+.31*sin(clock*1.6+i);star(x,y,1+i%3,'#fff1b0');c.restore()
 }
}
function tag(text,x=56,y=51){
 rect(x,y-15,4,30,gold,2);heavy('STARLINE',x+17,y,23,gold);label(text,x+167,y,19,'#f9f4ff',800)
}
// Approach the stop line in one measured cycle. Start and end at the passing phase.
function instructor(name,end,y,size,delay,duration){
 const offsets=instructorOffsets[name],u=clamp((elapsed-delay)/duration,0,1),k=size/376;
 if(u<=0||u>=1)return actor(name,u<=0?end+offsets[13]*k:end,y,size,-1);
 const t=u<.15?u*u/.255:u>.85?1-(1-u)*(1-u)/.255:(u-.075)/.85;
 const distance=offsets[3]+offsets[13]*t;
 let a=distance%offsets[13],frame=0;
 while(frame<13&&a>=(offsets[frame]+offsets[frame+1])*.5)frame++;
 const root=Math.floor(distance/offsets[13])*offsets[13]+offsets[frame];
 actor(name,end+(offsets[13]+offsets[3]-root)*k,y,size,-1,distance*k,true)
}
const instructorOffsets={sunminWalk:[0,18,41,60,76,105,141,157,173,194,218,248,267,292],youngwooWalk:[0,19,47,66,80,104,142,161,181,199,228,261,275,302]};
function actor(name,x,y,size,face=1,dist=0,active=false){
 const offsets=name==='walk'?walkInfo.playback.rootX:instructorOffsets[name];
 const s=size/376;let q=(dist/s)%offsets[13],i=0;
 while(i<13&&q>=(offsets[i]+offsets[i+1])/2)i++;
 i%=13;
 c.save();c.translate(x,y);c.scale(face*s,s);
 c.save();c.scale(1,.105);glow(0,-10,145,'7,4,32',.8);c.restore();
 if(!active&&name==='walk')drawStanding();
 else if(name==='walk'&&scene==='practice'&&keys.stick?.running){
  // The actor transform already applies size/376. Only convert sprint sheet units to walk units.
  sprint(runFrame(dist/(MOVE.run*.8)),0,0,.277/.49)
 }
 else if(!active)c.drawImage(art[name.replace('Walk','Idle')],-144,-405,288,432);
 else c.drawImage(art[name],i%7*288,Math.floor(i/7)*432,288,432,-144,-405,288,432);c.restore()
}
function primary(x,y,w,t,active=true){
 rect(x,y,w,66,active?gold:'#0d1433f2',15);
 if(!active)outline(x,y,w,66,15,'#acd8ff80');
 label(t,x+24,y+34,24,active?ink:paper,850);
 for(let j=0;j<2;j++){let a=x+w-43+j*12;line(a,y+26,a+8,y+34,active?ink:gold,3);line(a+8,y+34,a,y+42,active?ink:gold,3)}
}
function titleCard(cover=false){
 libraryTitle();
 if(cover)return;
 skillMenu();
 const mainLabel=completedChapters===3?'3챕터 다시 도전':completedChapters===2?(takeSlot?'3챕터 이어하기':'3챕터 시작'):completedChapters===1?(bariSlot?'2챕터 이어하기':'2챕터 시작'):progress?'이어하기':'첫 수업 시작';
 rect(62,350,511,77,gold,17);label(mainLabel,90,390,31,ink,900);
 for(let a of [516,532]){line(a,380,a+10,390,ink,4);line(a+10,390,a,400,ink,4)}
 if(progress==='done')primary(62,590,284,'1챕터 엔딩 다시 보기',false);
 if(progress||spentSP(levels))primary(365,590,232,'처음부터   N',false);
 label('ENTER   /   화면 터치',66,682,16,'#d0d7f3',700);
 label(completedChapters===3?'ACT 01    ✓    운전연수 완료':takeSlot&&completedChapters===2?'CHAPTER 03   /   '+takeNames[[0,2,3,4][takeSlot.cp]]+' 저장됨':bariSlot&&completedChapters===1?'CHAPTER 02   /   '+railNames[bariSlot.cp]+' 저장됨':completedChapters===2?'CHAPTER 02    ✓    연습실 완료':progress==='done'?'CHAPTER 01    ✓    수업 완료':progress==='field'?points[checkpoint][2]+'   ·   저장됨':'한강 운전연수장    /    19:40',65,554,19,paper,700);
 if(scene==='confirm'){
  rect(0,0,1280,720,'#030724ca');rect(276,215,728,305,'#121a3b',26);
  label('첫 수업부터 다시 시작할까?',640,287,34,paper,800,'center');
  label('기록과 스킬을 초기화하고 3 SP로 상점을 열어.',640,343,22,'#c4d4f5',600,'center');
  primary(353,394,267,'취소',selected===0);primary(659,394,267,'처음부터',selected===1)
 }
}
function dialogue(){
 const [who,one,two]=lines[lineNo],d=cast[who],im=art[d[2]];
 if(underground)terminalBackdrop(scene==='arrival'?0:4270);else if(scene==='bossTalk'||scene==='ending'&&lineNo<2){skyline(74);rect(0,0,1280,720,'#12132e46')}
 else if(scene==='garage'||scene==='gateOpen')c.drawImage(art.garage,0,0,1280,720);else school();
 rect(0,0,1280,720,grad(0,0,0,720,'#0a0e3890','#12164a10','#07082780'));
 tag(underground&&rail.take?(scene==='takeOpen'?'03    거울 복도':'03    마지막 수업'):underground?(scene==='arrival'?'02    지하 진입로':'02    연습실  /  REC'):scene==='intro'?'01    조수석 면접':scene==='theft'?'02    사라진 차 키':scene==='garage'||scene==='gateOpen'?'03    무언의 주차장':scene==='bossTalk'?'04    방송국 옥상':'05    첫 번째 손님');
 let h=who==='f'?350:who==='w'?545:562,w=who==='f'?im.width*h/im.height:h;
 let x=who==='f'?720:1004-w/2,y=who==='f'?140:720-h;
 c.save();c.shadowColor='#11154280';c.shadowBlur=25;c.shadowOffsetY=8;if(who==='f')c.drawImage(im,x,y,w,h);
 else{
  const index=moods.indexOf(lines[lineNo][4]??'neutral');
  const cellW=im.width/3,cellH=im.height/2;
  c.drawImage(im,(index%3)*cellW,Math.floor(index/3)*cellH,cellW,cellH,x,744-h,w,h);
 }
 c.restore();
 if(who==='f'){glow(x+140,y+237,68,'255,25,64',.4);star(x+144,y+252,15,'#ffe6c0',5)}
 if(scene==='theft'&&who!=='f'&&lineNo<5){
  let dx=530-27*lineNo+12*sin(clock*1.8),dy=182+8*sin(clock*2);
  c.drawImage(art.drone,dx,dy,216,162);keyCharm(dx+100,dy+155,.92)
 }
 if(underground&&!rail.take)railCutaway();
 if(scene==='ending'&&lineNo===1)keyCharm(363,260,2.5);
 rect(0,490,1280,230,grad(0,490,0,720,'#06082400','#05091f7a'));
 rect(46,460,737,210,'#0a1132f5',22);outline(46,460,737,210,22,'#c9d2ff70');
 rect(76,442,152,49,d[3],14);label(d[0],152,468,26,ink,900,'center');label(d[1],248,478,17,'#c1cde8');
 label(one,85,537,28,paper,750);if(two)label(two,85,580,28,paper,750);
 if(choosing()){
  const opts=questions[choosing()];primary(58,270,520,'1     '+opts[0],selected===0);
  primary(58,347,520,'2     '+opts[1],selected===1);
  label('↑ ↓   선택       ENTER   결정',84,632,18,d[3])
 }else{
  label('ENTER     다음',729,635,17,d[3],750,'right');let y=634+sin(clock*5)*3;poly([[742,y-3],[754,y-3],[748,y+4]],d[3]);
  const total=scene==='intro'?36:scene==='ending'&&lines.length===12?19:lines.length;
  rect(85,632,243,4,'#414665',2);rect(85,632,243*(lineNo+1)/total,4,d[3],2)
 }
 if(choosing())return;
 rect(1061,27,168,48,'#0e1338d9',24);label('건너뛰기   ››',1145,52,19,paper,700,'center')
}
// The same full-resolution pendant appears in the reel and every car-key closeup.
// Its inset star is (625,725), the attachment ring is (625,151).
function pendant(x,y,k){
 c.drawImage(art['star-charm'],x-625*k,y-725*k,1254*k,1254*k)
}
function keyCharm(x,y,k){
 c.save();c.translate(x,y);c.scale(k,k);
 glow(0,9,65,'195,124,255',.52);
 c.save();c.translate(1,-9);c.rotate(-.53);
 const edge=grad(-6,0,8,0,'#713650','#ffc677','#fff2bc','#b7673d','#723449');
 poly([[-4,5],[4,5],[4,31],[10,31],[10,36],[5,36],[5,40],[9,40],[9,44],[-4,44]],edge);
 line(-1,9,-1,41,'#ffe7a7',1);
 rect(-8,-5,16,22,'#201831',5);outline(-8,-5,16,22,5,'#fbc480',1.7);
 circ(0,5,2.4,'#ffd18a');c.restore();
 c.save();c.translate(0,-10);c.rotate(.22);
 pendant(0,574*.047,.047);c.restore();
 ring(0,-14,9,'#84454d',3.8,PI*.2,PI*1.63);
 ring(0,-14,9,'#ffe0a0',2.2,PI*.2,PI*1.63);
 c.restore()
}
function practice(){
 school();rect(0,0,1280,190,grad(0,0,0,190,'#081236de','#08123600'));
 tag('01    정지선 연습');
 let ok=practiceX>=725&&practiceX<=874;
 let col=ok?mint:gold;
 rect(723,511,153,60,ok?'#5cffe653':'#ffcc403e',4);
 for(let x of [723,872])rect(x,511,5,60,col);
 for(let x=725;x<870;x+=19)rect(x,562,12,5,col);
 instructor('youngwooWalk',1082,509,172,.28,1.20);
 instructor('sunminWalk',973,524,168,.07,1.12);
 actor('walk',practiceX,557,180,dir,travel,practiceDirection()!==0);
 badge(799,291,ok?'정지':'정지선',col,126);let yy=323+sin(clock*4)*4;
 poly([[785,yy-8],[813,yy-8],[799,yy+6]],col);
 rect(380,98,520,94,'#0b1137ec',19);
 label(ok?'방향키를 놓고 잠깐 기다려요':practiceX>874?'왼쪽으로 돌아와 노란 선에 멈춰요':'노란 구역에 들어가서 멈춰요',640,131,26,paper,800,'center');
 rect(422,162,436,6,'#424466',4);rect(422,162,436*clamp(still/.6,0,1),6,mint,4);
 rect(0,610,1280,110,'#080e26f7');
 key(20,98,'←','','left');key(138,98,'→','','right');
 label(thumbPad?'살짝 밀면 걷기  ·  끝까지 밀면 달리기  ·  놓으면 정지':'←  →   걷기      ·      손을 떼면 멈추기',640,665,23,paper,800,'center');
 label('R   다시 연습',1225,665,18,'#a3c6ec',700,'right')
}
function endingCard(){
 school();rect(0,0,1280,720,'#080e2e87');
 rect(0,0,1280,720,grad(0,250,0,720,'#09103000','#090e2fe6'));
 tag('1장  1챕터     /     수업 완료');keyCharm(631,139,1.4);
 label('첫 수업은 멈추는 법',640,270,57,paper,900,'center');
 label('차 키를 되찾았다',640,330,24,gold,800,'center');
 const reward=firstClear?'첫 클리어   +3 SP':'첫 클리어 보상 수령 완료';
 rect(409,352,462,44,'#191735ea',19);
 label(reward+'     ·     보유 '+balance()+' SP',640,375,21,'#ffe8a0',850,'center');
 const count=n=>n.toString(2).split('1').length-1;
 label('별 조각   '+count(found)+' / 5          장비 정지   '+count(cleared)+' / 8          첫 손님   '+(branch?'두 삼촌':'멤버들'),640,419,24,mint,800,'center');
 label('조수석   '+coach()+' 삼촌       ·       깜빡이   '+(mistakes?'3단계 완료':'한 번에 성공')+'       ·       수강 후기   '+(review?'재수강':'별 다섯 개'),640,468,19,'#dedbf9',750,'center');
 label('다음 목적지     ·     별에 새겨진 연습실',640,523,23,paper,700,'center');
 primary(180,579,278,'K   스킬 상점',false);
 primary(820,579,280,'T   장갑형 연습',false);
 primary(505,579,270,'2챕터 시작   ↵');label('Esc   타이틀로',640,682,17,paper,700,'center')
}
function chapterRender(){
 if(scene==='recording'&&lineNo===0&&rail.exit){renderBari();return}
 if(scene==='opening'){renderMainReel(elapsed);return}
 if(scene==='actOpening'){renderOpening(elapsed);return}
 if(shopOpen){drawShop();return}
 if(scene==='title'||scene==='confirm')titleCard();
 else if(scene==='signal')drawSignal();
 else if(scene==='practice')practice();
 else if(scene==='clear')endingCard();
 else if(scene==='clear2')bariCard();
 else if(scene==='clear3')takeCard();
 else if(underground&&scene==='game')(rail.take?renderTake:renderBari)();
 else if(scene!=='game')dialogue();
 else{
  render();if(mode==='drillDone'){drillEnd();return}
  if(field&&!hero.link&&mode==='play'&&message?.remaining>0&&!locked&&!openT&&!restoreT&&!gateT&&fade<=0){
   const {who,text}=message,a=cast[who];c.save();c.globalAlpha=clamp(message.remaining*5,0,1);
   const y=noticeT>0?153:107;
   rect(335,y-21,610,43,'#0a1035eb',16);label(a[0],356,y+1,19,a[3],800);label(text,421,y+1,19,paper,700);c.restore()
  }
 }
 if(scene==='game'&&!drill&&(!field||underground&&rail.boss))bossPortrait()
}
// Presentation clock advances while gameplay and the first attack timer are frozen.
function bossPortrait(){
 const s=boss.intro;
 if(!s||mode!=='play'||screenMap||shopOpen||!boss.hp)return;
 const t=s.ticks*dt;
 if(t>=s.showUntil)return;
 const rt=s.kind==='retake',bari=s.kind==='bari',ink=bari?'#ffac55':'#ff79b4',dark=bari?'#652631':'#492152';
 const a=easeSky(t/.145),z=easeSky((t-s.showUntil+.20)/.20),p=a*(1-z);
 c.save();c.globalAlpha=p;c.translate(0,0);
 rect(0,0,1280,616,'#0509214d');
 c.translate(304+(1-a)*660-z*720,159);
 // Side-lit, diagonally trimmed portrait. Text and illustration are separately clipped.
 c.save();c.beginPath();c.moveTo(22,0);c.lineTo(748,0);c.lineTo(666,197);c.lineTo(-59,197);c.closePath();c.clip();
 rect(-65,0,822,197,grad(0,0,642,18,'#100f2c','#191733',dark));
 glow(524,96,276,bari?'255,87,32':'225,47,132',.67);
 for(let j=0;j<34;j++){
  const x=230+(j*103+160*t)%556,y=j*97%199;
  line(x,y,x-47-j%5*35,y+4,ink+'47',j%5?1:3)
 }
 const n=1+(.5-t)*.052;
 c.save();c.translate(511,99);c.scale(n,n);
 if(rt)c.drawImage(art.retake,-170,-140,378,378);
 else if(bari)c.drawImage(art['bari-art'],0,0,882,992,-204,-173,477,537);
 else c.drawImage(art.drone,-183,-158,440,330);
 c.restore();
 rect(-65,0,444,197,grad(152,0,379,0,'#0b1028','#0b1028ed','#0b102800'));
 c.restore();
 line(22,0,748,0,ink,3);line(-59,197,666,197,ink,3);
 line(-54,186,19,9,ink,5);
 label(rt?'BOSS    /    03':bari?'BOSS    /    02':'BOSS    /    01',51,37,18,ink,900);
 label(rt?'리테이크':bari?'바리':'포커스',45,101,66,'#fff8ee',950);
 label(rt?'자동 편집 장치':bari?'연습실 출입 통제관':'방송국 촬영 드론',49,161,23,'#dfdef8',750);
 if(s.bark){
  const enter=easeSky((t-.15)/.17);
  c.save();c.globalAlpha*=enter;c.translate(0,(1-enter)*9);
  rect(-8,209,672,65,'#090d24f7',13);
  rect(-8,220,5,43,ink,2);
  label(s.bark.speaker,22,242,22,ink,900);
  label(s.bark.text,rt?134:104,242,rt?23:27,'#fff7e7',800);
  c.restore()
 }
 c.restore()
}
