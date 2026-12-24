// World-space action, then screen-space instruments.
function takeRibbon(h){
 const l=h.link;
 if(l.kick)return lanceRush(h,{...l,startX:l.ox,from:l.oy,frame:l.t+skyCharge});
 ribbon(h.x+(l.hang?-5:31)*h.dir,h.y-96,l.sx,l.sy)
}
function cutBackdrop(scroll,zone){
 rect(0,0,1280,720,grad(0,0,0,574,'#070c22','#282357','#111633'));
 const rgb=['89,207,255','150,132,255','62,236,213','255,93,158','206,128,255'][zone],hue='rgb('+rgb+')';
 c.save();c.globalAlpha=.46;skyline((scroll*.075)%155);c.restore();
 rect(0,0,1280,570,grad(0,60,0,540,'#0d1030c9','#16153ca2','#0c1634ed'));
 for(let j=-1;j<6;j++){
  const x=j*266-scroll*.32%266;
  rect(x,108,12,415,'#0b122b');rect(x+12,113,2,399,'#7985bb5c');
  poly([[x+15,110],[x+131,110],[x+15,431]],'#ced7ff0b');
  for(let k=0;k<3;k++)line(x+15,191+k*111,x+266,191+k*111,'#9b96d527',2)
 }
 for(let i=0;i<3;i++){
  const x=230+i*530-scroll*.17%530;
  glow(x,206,337,rgb,.20);rect(x-28,99,56,12,'#040c21');rect(x-22,111,44,6,hue,3);
  poly([[x-17,118],[x+18,118],[x+151,518],[x-124,518]],grad(0,112,0,478,'rgba('+rgb+',.16)','rgba('+rgb+',0)'))
 }
 if(zone>=2||zone===0){
  const offset=zone===4?0:(scroll*.21)%920;
  for(let j=0;j<3;j++){
   const x=160+j*920-offset;
   if(x>1270||x+566<0)continue;
   rect(x,208,566,194,'#090e24af',13);outline(x,208,566,194,14,'#ab9ff64a',2);
   for(let i=0;i<26;i++)for(const y of [216,385])rect(x+10+i*21,y,12,7,'#777ba954',2);
   c.save();c.globalAlpha=.35;heavy(['MIRROR','LIGHT','STUDIO B','CUT   /   04','RETAKE'][zone],x+281,300,72,hue,'center');c.restore();
   label(zone===4?'F I N A L    C U T':'S T A R L I N E      /      0'+(zone+1),x+283,362,15,'#ccd6ff89',850,'center')
  }
 }
 for(let j=0;j<39;j++){let x=(j*223-scroll*.29+5120)%1290,y=125+j*159%390+12*sin(time+j);star(x,y,1.9+sin(time*2+j),'#ffdfbba0')}
}
function takeGhost(p,harm){
 if(!p)return;
 c.save();c.translate(p.x,p.y);c.scale(p.dir*ZOOM,ZOOM);c.globalAlpha=harm?.87:.43;
 c.shadowColor=harm?'#ff427e':'#88eaff';c.shadowBlur=14;
 if(p.air)sprite('fall',0,-94,.30,.75);else sprint(runFrame(p.run),0,0,.277);
 c.restore();glow(p.x,p.y-52,75,harm?'255,45,101':'68,234,255',.49);
 for(let k=0;k<9;k++)line(p.x-21,p.y-9-k*11,p.x+21,p.y-9-k*11,harm?'#ff5984bf':'#96ffffa1',1.4)
}
function takePath(path,p){
 for(let i=1;i<path.length;i+=4){
  const a=path[i],d=path[Math.min(path.length-1,i+4)];
  line(a.x,a.y-9,d.x,d.y-9,'#ff377a77',9);
  if(i%12===1)line(a.x,a.y-9,d.x,d.y-9,'#ffb6cf',3)
 }
 if(path.length){const q=path[0];ring(q.x,q.y-52,49,'#ff639284',2);circ(q.x,q.y-6,5,'#ff7599')}
 takeGhost(p,true)
}
function takeBossArt(){
 const b=boss;if(!b.hp&&!rail.finish&&b.phase===3)return;
 const k=rail.finish?Math.min(1,rail.finish/.99):1,w=357;
 c.save();c.globalAlpha=k;c.translate(b.x,b.y);c.scale(-1,1);
 if(b.hit>0)c.filter='brightness(1.6)';
 c.drawImage(art.retake,-w*.606,-w*.749,w,w);c.restore();
 if(rail.finish)return;
 if(b.state==='weak'){
  glow(b.x,b.y,94,'50,255,225',.76);ring(b.x,b.y,38+sin(time*9)*3,mint,3);
  star(b.x,b.y,14,'#fff4b4');badge(b.x,b.y-72,b.opened?'X  연타':'X  별 킥',mint,121)
 }
 takePath(b.trail,b.ghost);
 if(b.state==='return'){
  const p=b.second;ring(p.x,p.y-55,48+39*b.t,'#ff5983',4);ring(p.x,p.y-55,47,'#ffbdcf',2);
  badge(p.x,p.y-132,'복사된 자리', '#ffb0bd',134)
 }
}
function takeDrawStars(){
 const r=rail,b=boss,sel=takeTarget(),l=hero.link;
 if(r.escaped||r.finish||r.boss&&(!b.hp||introLocked()))return;
 (r.boss?reelStars:takeStars).forEach(([x,y],i)=>{
  if(x-cam.x< -55||x-cam.x>1335||!r.boss&&(!passed(2)||i<2&&hero.x>=3090))return;
  const held=l?.touchHeld&&l.hang&&l.i===i;
  const cut=r.boss&&b.cut===i,lit=sel===i&&!cut&&(!r.boss||!['ready','rec','weak'].includes(b.state)||!l&&b.state==='weak');
  if(cut&&b.state!=='warn')return;
  if(lit){
   c.save();c.setLineDash([4,10]);line(hero.x,hero.y-78,x,y,'#a7ffecbc',2);c.restore()
  }
  c.save();c.globalAlpha=lit||held?1:.6;gate(x,y,lit||held,false);c.restore();
  if(cut){line(x-32,y-32,x+32,y+32,'#ff456d',5);line(x+32,y-32,x-32,y+32,'#ff456d',5)}
  else if(lit){circ(x,y,14,'#10152a');label('Z',x,y,17,paper,900,'center')}
 })
}
function takeTip(){
 const b=boss,r=rail;
 if(r.escaped||r.finish)return '상영 종료   ·   출구로 이동';
 if(r.boss)return ({miss:'잔상에 닿았어요    ·    다시 녹화',ready:'아래층에 경로를 남기세요',rec:'녹화 중    ·    바닥을 달리세요',warn:b.phase===2?'절단 표시를 피해 Z로 이동':'Z    위쪽 별로 피하세요',play:'잔상에 닿지 않도록 대기',return:'회피 위치 복사!   Z로 별 갈아타기',copy:'두 번째 잔상을 피하세요',weak:b.opened?'코어에 접근해 X 연타':hero.link?'지금 X    직선 별 킥':'Z로 별 타기   →   X',change:'릴 파괴    ·    다음 녹화 준비'})[b.state];
 if(!passed(2))return '거울 속 잔상은 안전해요';
 if(!r.bridge)return hero.link?'Z를 한 번 더 눌러 갈아타기':'조명 다리에서 별 두 개 연결';
 if(!passed(6))return '위아래 장비를 모두 정지';
 if(!passed(9))return thumbPad?'스틱으로 조준  ·  Z 포획':'방향 + Z  가까운 대상  /  Z  별 우선';
 if(!passed(13))return foes[10].hp?'위층 중계기를 먼저 파괴':'보호막 해제    ·    남은 장비 처리';
 if(!passed(19))return r.echo?(r.echo.t<2?'녹화 중    ·    경로를 유도':r.echo.t<3.1?'분홍 경로를 벗어나세요':'재생 중    ·    잔상 주의'):'다음 통로로 이동';
 return passed(20)?'오른쪽 편집실로 이동':({guard:'돌진형 접근',tell:'벽까지 돌진! 점프 준비',rush:'지금 점프!',exposed:'충돌! 지금 공격하세요'})[foes[19].state]
}
function takeHud(){
 const r=rail,b=boss,h=hero,z=takeZone(),tip=takeTip(),at=takeTarget(),tipColor=r.echo||['return','play','copy'].includes(b.state)?'#ffa2b8':mint;
 rect(0,0,1280,120,grad(0,0,0,120,'#070b20','#080e2bdc','#11133000'));
 heavy('STARLINE',34,39,28,gold);label('03   '+takeNames[z],34,77,20,paper,800);
 controls();encounterHud();shopBadge();rect(978,24,124,42,'#121b3ee0',21);label('Q   지도',1040,46,19,'#cbeaff',800,'center');
 rect(405,15,524,68,'#0b1233ef',14);
 if(r.boss){
  label('리테이크',430,40,22,gold,900);label('REEL   0'+b.phase+'   /   03',568,40,17,'#edc2fc',850);
  label(b.hp+'  /  90',902,40,20,paper,850,'right');rect(430,60,474,8,'#433451',4);
  if(b.hp)rect(430,60,474*b.hp/90,8,b.state==='weak'?mint:'#fc7090',4);
  if(!introLocked()){
   const t=Math.max(0,b.t);rect(444,91,444,46,'#0d112eef',14);label(tip,628,114,19,tipColor,850,'center');
   label(t.toFixed(1)+'s',857,114,18,gold,850,'right');rect(462,132,408*clamp(t/(b.span||1),0,1),3,tipColor)
  }
 }else{
  label('컷 0'+(z+1),425,40,17,gold,850);label(tip,508,40,19,tipColor,800);
  label(bits(r.mask)+'/20',908,40,17,paper,850,'right');
  for(let i=0;i<5;i++)rect(427+i*96,63,90,5,i<z?mint:i===z?gold:'#394565',3)
 }
 if(r.radio?.t>0&&!r.boss){const a=cast[r.radio.who];rect(373,94,590,42,'#0b102eef',11);label(a[0],394,116,18,a[3],900);label(r.radio.text,472,116,18,paper,800)}
 if(r.checkpointFlash>0&&!r.replay&&!r.boss)badge(1107,117,saveOK?'저장 완료':'저장 불가',mint,150);
 if(noticeT>0&&!r.boss)badge(660,161,notice,gold,310);
 rect(0,620,1280,100,'#090d25');line(0,620,1280,620,'#7973ae',2);
 key(20,98,'←','','left');key(138,98,'→','','right');dashMeter();
 key(708,176,'SPACE','점프','jump','#d8ddff');key(899,175,'Z',h.grab?'놓기':at>=0?'별 타기':'포착 '+(maxChain()-h.grabs)+'/'+maxChain(),'hook',at>=0||targetMob()||h.grab?mint:'#aaa5cf');
 key(1090,173,'X',h.link?.kick?'직선 킥':h.link?.armed?'킥 예약':fieldStarWindow(h)||h.link?.rt&&(!r.boss||['warn','play','return','copy','weak'].includes(b.state))?'별 킥':r.boss&&h.link?'대기':levels.volley?'연타 '+(h.grab?.requested||h.attack?.stage||0)+'/'+maxHits():h.ground?'잽':'공중 킥','hit');
 label(r.boss?(b.state==='weak'?'X   반격':introLocked()?'리테이크':'경로 재생'):h.grab?.touchHeld?'X 공격  ·  Z 다시 탭해 놓기':h.grab?'Shift   잡기 이탈':h.link?.rt&&h.link.i===0?'Z   별 갈아타기':h.link?.touchHeld&&h.link.hang?'X 별 킥  ·  Z 놓기':h.link?.rt||fieldStarWindow(h)?'X   직선 별 킥':at>=0?'Z   별 연결':'Z 잡기  ·  X 공격',hintCenter,657,18,mint,850,'center');
 label(thumbPad&&canDrop(h)?'↓ + 점프   아래층으로':h.grab?.touchHeld?'대시로 잡기 이탈':h.link?.touchHeld&&h.link.hang?'점프 · 대시로 이탈':r.boss?'별은 횟수 제한 없음':at>=0&&targetMob()?'방향 + Z   가까운 쪽':'R   저장 지점으로',hintCenter,684,16,'#b8c6e6',750,'center');
 if(mode==='pause'){rect(0,0,1280,720,'#060b23ca');heavy('PAUSE',640,310,68,paper,'center');badge(640,394,'계속하기   ↵',gold,226)}
 if(screenMap){
  rect(0,0,1280,720,'#060921e8');tag('1장    /    03     리허설이 끝나지 않아');
  label('편집실까지 남은 길',122,205,42,paper,900);
  for(let i=0;i<5;i++){
   const x=180+i*228;if(i<4)line(x,350,x+228,350,i<z?mint:'#48507a',4);
   circ(x,350,30,i===z?gold:i<z?mint:'#384069');label('0'+(i+1),x,350,20,i<=z?ink:paper,900,'center');
   label(takeNames[i],x,421,22,i===z?gold:paper,850,'center');label(i===z?'현재 위치':i===1?'안전망':'저장 지점',x,461,17,'#a3bcdc',700,'center')
  }
  label('Q   지도 닫기',640,565,22,mint,850,'center');label('타이틀로',640,662,18,paper,700,'center')
 }
}
function renderTake(){
 const r=rail,z=takeZone();cutBackdrop(cam.x,z);
 c.save();c.translate(-cam.x+shake*sin(time*128),shake*cos(time*173)*.55);
 for(const p of railDecks)if(p.x<cam.x+1300&&p.x+p.w>cam.x-20)railPlatform(p);
 for(const [x,n] of takeGates)if(x>cam.x-30&&x<cam.x+1310)railGate(x,520,!passed(n));
 for(const [x] of takeStarts)if(x>cam.x&&x<cam.x+1280){line(x,520,x,474,'#bedcf2',3);poly([[x,471],[x+33,480],[x,492]],mint)}
 if(!z&&r.trace.length>80)takeGhost(r.trace[0],false);
 if(r.echo)takePath(r.echo.path,r.echo.p);
 if(r.boss&&!introLocked())takeBossArt();
 takeDrawStars();novaBehind();enemyLayer();
 const pulse=hero.lance&&time-hero.lance.at<.48;
 if(pulse)lanceBurst(hero.lance);player();if(pulse)lanceCore(hero.lance);effects();sparks();c.restore();takeHud();
 const a=Math.max(fade/.4,restoreT?1-restoreT/.31:0);if(a>0)rect(0,0,1280,720,'rgba(8,12,35,'+Math.min(1,a)+')')
}
function takeCard(){
 cutBackdrop(0,4);rect(0,0,1280,720,'#070b26b8');tag('1장    /    03    완주');
 keyCharm(640,163,1.36);label('첫 운전연수, 끝!',640,284,61,paper,900,'center');
 label('녹화 종료    ·    필름 릴 3개 파괴',640,351,23,mint,850,'center');
 label((firstClear?'첫 완료    +3 SP':'완료 보상 수령 완료')+'      /      보유 '+balance()+' SP',640,417,23,gold,850,'center');
 label('다음 장    02    갸루 수업    ·    준비 중',640,478,20,paper,800,'center');
 primary(339,551,280,'다시 도전   R',false);primary(659,551,280,'타이틀로   ↵')
}
