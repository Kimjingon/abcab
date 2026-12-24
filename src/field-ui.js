function routePreview(){
 rect(0,0,1280,720,'#050a22ed');
 heavy('STARLINE',100,90,31,'#ffeb9f');font('야간 연수 경로',307,90,26,'#f5f5ff',800);
 font('Q   닫기',1025,45,19,'#9affe9',800,'center');
 const X=x=>78+x*.167,Y=y=>60+y*.27;
 for(let i=0;i<11;i++){
  const p=decks[i],q=decks[i+1],x=X(p.x+p.w/2),u=X(q.x+q.w/2),y=Y(p.y),v=Y(q.y);
  c.save();c.setLineDash([4,5]);line(x,y,u,v,i===2||i===10?'#ffde79':'#747eae',2);c.restore()
 }
 for(let p of decks)rect(X(p.x),Y(p.y),p.w*.167,6,p.id===hero.floor?'#fff390':'#8a9bd8',2);
 points.forEach(([x,id,name],i)=>{
  let y=Y(decks[id].y);const tint=i<=checkpoint?'#62ffe2':'#ecedff';
  line(X(x),y-23,X(x),y,tint,2);poly([[X(x),y-24],[X(x)+16,y-19],[X(x),y-13]],tint);font(name,X(x),y+(i<3?41:-45),18,'#feffff',700,'center')
 });
 shards.forEach(([x,y],i)=>{if(!(found&(1<<i)))star(X(x),Y(y),8,'#ff88d8')});
 for(const l of links)if(l.dir===1)star(X((l.x+l.start)/2),Y(l.y+81),13,'#ffdc75',5);
 for(let m of foes)if(m.hp)poly([[X(m.x),Y(m.baseY)-5],[X(m.x)-5,Y(m.baseY)+5],[X(m.x)+5,Y(m.baseY)+5]],'#ff668c');
 const x=X(hero.x),y=Y(hero.y)-11;
 glow(x,y,25,'108,244,255',.75);ring(x,y,10+sin(time)*2,'#95f7ff',2);circ(x,y,5,'#fff');
 rect(467,534,346,57,'#263154',14);font('연수장부터 다시 시작',640,562,20,'#fff',800,'center');
 font('●  현재 위치       ⚑  체크포인트       ★  별 연결       ✦  별 조각       ▲  적',640,640,20,'#cbd4ff',700,'center')
}
function fieldHud(){
 rect(0,0,1280,120,grad(0,0,0,120,'#050b2ccc','#06143900'));
 let id=hero.floor,i=id===0?0:id<3?1:id<=7||id===12?2:id<10?3:id===10?4:5;
 heavy('STARLINE',34,39,28,'#ffeb97');font(drill?'장갑형 연습':'01   /   '+points[i][2],35,76,21,'#f5f5ff',800);
 let dx=408;
 for(let n=0;n<points.length;n++){
  let x=dx+n*84;
  if(n<5)line(x,44,x+84,44,n<checkpoint?'#79f9f0':'#8285ba',3);
  circ(x,44,8,'#0e1843');circ(x,44,5,n<=checkpoint?'#7dfae7':'#959dc9');
  if(n===i)ring(x,44,11,'#fbf8db',2)
 }
 if(drill)font('연습 모드',912,46,17,'#bfd1ff',800,'center');else{star(879,45,13,'#ff9dde');font(found.toString(2).split('1').length-1+' / 5',900,46,18,'#ffe1f6',800)}
 rect(978,24,124,42,'#101a40d0',21);font(drill?'Q   나가기':'Q   지도',1040,46,19,'#ccedff',800,'center');controls();
 encounterHud();shopBadge();
 if(noticeT>0&&(!locked||drill)&&!openT)badge(640,110,notice,'#95ffe9',338);
 const link=linkTarget(),target=targetMob(),catching=hero.grab;
 let hint=hero.link?'별 연결 중':link?'Z  ·  별로 건너기':id===0?(thumbPad?'스틱 끝까지 밀어 달리기':'같은 방향 두 번 꾹'):id===11?'오른쪽으로 보스전 진입':id===4||id===5?'왼쪽 위로 점프':id===6?'오른쪽 위  ·  왼쪽 보너스':id===12?'오른쪽으로 복귀':'점프 후 대시 가능';
 if(catching)hint=catching.stage?beats[catching.stage].name:levels.volley?'Z 유지  +  X 연타':'Z 유지  +  X 타격';
 else if(target)hint=target.hp>attackValue(28)?'Z 잡기  →  놓아 타격':'Z 잡기  →  놓아 처치';
 else if(!link&&hero.grabs>=maxChain())hint='착지하면 Z 재충전';
 else if(!link&&hero.zSeen)hint='같은 적은 착지 후 포착';
 else if(locked)hint='장비를 모두 파괴하세요';
 if(!catching&&hero.attack&&levels.volley)hint=(hero.attack.style==='release'?'반동 후 X  ':'일반 X  ')+hero.attack.stage+' / '+maxHits();
 if(link&&!hero.link)badge(clamp(hookX(link)-cam.x,118,1162),clamp(link.y-cam.y+72,106,486),'Z  ·  별 연결','#93ffed',164);
 rect(0,620,1280,100,'#090d25');line(0,620,1280,620,'#767bb9',2);
 key(20,98,'←','','left');key(138,98,'→','','right');dashMeter();
 key(708,176,'SPACE','점프','jump','#d8ddff');key(899,175,'Z',catching?'놓기':link?'별 연결':'포착 '+(maxChain()-hero.grabs)+'/'+maxChain(),'hook',(link||target||catching)?'#81ffdf':'#a4afc6');key(1090,173,'X',levels.volley?'연타 '+(catching?.requested||hero.attack?.stage||0)+'/'+maxHits():catching?'타격':hero.ground?'잽':'공중 킥','hit');
 font(catching?.touchHeld?'X 공격  ·  Z 다시 탭해 놓기':thumbPad&&target?'Z 탭으로 잡기 유지':hint,hintCenter,656,19,'#91fff1',800,'center');font(thumbPad&&canDrop(hero)?'↓ + 점프   아래층으로':catching?.touchHeld?'이동 중에도 잡기 유지':catching?(catching.requested?'같은 적을 집중 공격':'Z만 놓으면 반동 킥'):hero.airJump?'공중 점프 가능':target||catching?'방향키로 다음 표적 선택':drill?'R  다시 연습':'R  체크포인트 복귀',hintCenter,684,16,'#c9d0f7',700,'center');
 if(mode==='ready'){
  c.save();c.shadowColor='#111033';c.shadowBlur=13;
  heavy('NIGHT DRIVE',640,196,56,'#fff7e3','center');c.restore();
  badge(640,254,checkpoint?'방향키로 이어서 시작':'방향키로 이동   ·   Z로 잡고 놓기','#ffed9d',354)
 }
 if(mode==='pause'){
  rect(0,0,1280,720,'#0a0d2ac9');heavy('PAUSE',640,300,66,'white','center');
  badge(640,389,'계속하기  ↵','#ffeb8b',220)
 }
 if(screenMap)routePreview()
}
function render(){
 if(field){world();fieldHud()}else battleRender();
 const a=Math.max(fade/.4,gateT>0?1-gateT/.36:0,restoreT>0?1-restoreT/.31:0);
 if(a>0)rect(0,0,1280,720,'rgba(8,12,35,'+Math.min(a,1)+')')
}
