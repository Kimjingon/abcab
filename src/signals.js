// Parking gate. Input is untimed. Mirrored signals are deliberately not used.
const patterns=[[-1,1],[1,0,-1],[-1,0,1,0]];
const signalNames=['왼쪽','비상등','오른쪽'];
let lampState;
function sequence(){return patterns[round].map(x=>seat?-x:x)}
function startSignal(){
 lampState={phase:'watch',age:0,index:0,flash:0,lit:null,thinks:0};
}
function retrySignal(){
 if(!['watch','input','wrong'].includes(lampState.phase))return;
 const n=lampState.thinks;startSignal();lampState.thinks=n;
}
function signalKey(code){
 if(code==='KeyR')return retrySignal();
 const k={ArrowLeft:-1,KeyA:-1,Space:0,ArrowRight:1,KeyD:1}[code];
 if(k!==undefined)answerSignal(k)
}
function signalTap(x,y){
 if(x>=1010&&y<94)return retrySignal();
 if(y<576||y>692)return;
 for(let j=0;j<3;j++)if(Math.abs(x-(349+j*291))<=134)answerSignal(j-1);
}
function answerSignal(k){
 const p=lampState,q=sequence();if(p.phase!=='input')return;
 p.lit=k;p.flash=.26;
 if(q[p.index]!==k){
  globalThis.starAudio?.cue('error');p.phase='wrong';p.age=0;p.thinks++;mistakes++;remember('signal');return
 }
 if(++p.index===q.length){globalThis.starAudio?.cue('ok');p.phase='good';p.age=0}else globalThis.starAudio?.cue('tap')
}
function tickSignal(){
 const p=lampState,q=sequence();p.age+=dt;p.flash=Math.max(0,p.flash-dt);
 if(p.phase==='watch'&&p.age>=.72){const j=Math.floor((p.age-.72)/.87);if(j<q.length&&j!==p.lastClick){p.lastClick=j;globalThis.starAudio?.cue('shutter')}}
 if(p.phase==='watch'&&p.age>.72+q.length*.87){p.phase='input';p.age=0}
 if(p.phase==='wrong'&&p.age>1.8)retrySignal();
 if(p.phase==='good'&&p.age>1.75){
  if(round===2){remember('gateOpen');setScene('gateOpen')}
  else{round++;remember('signal');startSignal()}
 }
}
function drawSignal(){
 const p=lampState,q=sequence(),show=p.phase==='watch',ok=p.phase==='good',bad=p.phase==='wrong',active=p.phase==='input';
 const since=p.age-.72,idx=Math.floor(since/.87);
 // Only accepted input can light a control. Playback belongs to the car.
 const pressed=!show&&p.flash>0?p.lit:null;
 const lit=show?(since>=0&&since%.87<.56?q[idx]??null:null):pressed;
 c.drawImage(art.garage,0,0,1280,720);
 rect(0,0,1280,266,grad(0,0,0,266,'#060e2cf9','#0e143a95','#10183800'));
 rect(0,487,1280,233,grad(0,487,0,720,'#080b3000','#090d29ec','#050a24'));
 tag('03     무언의 주차장');
 rect(1020,26,215,50,'#101632ec',25);outline(1020,26,215,50,25,'#e4e6ff60');label('R    신호 다시 보기',1127,51,20,paper,750,'center');
 for(let j=0;j<3;j++){let x=554+j*86;rect(x-34,44,68,6,j<round||ok&&j===round?mint:j===round?gold:'#65719b',4)}
 let headline=show?'깜빡이는 순서를 기억해요':ok?['첫 신호 통과!','한 번 더 맞히면 열려요','차단기 해제!'][round]:bad?'한 번 더 보여 줄게요':'같은 순서로 눌러요';
 label(headline,640,102,35,ok?mint:bad?'#ffb3ba':paper,900,'center');
 const hint=show?'두 쪽이 함께 켜지면 비상등이야.':bad?(mistakes%2?'선민   “나 방금 눈 깜빡였어. 그건 세지 마.”':'영우   “형, 눈은 양쪽 다 감아도 비상등이 아니야.”'):ok?['영우   “우리보다 빨리 알아듣네?”','선민   “야, 이제 말 안 해도 통한다!”','원이   “삼촌들, 평소에도 이렇게 부탁드려요.”'][round]:p.thinks>=2?'도움말    '+q.map(a=>signalNames[a+1]).join('   ·   '):'시간은 충분해요. 순서를 잊었다면 R로 다시 보기';
 rect(300,505,680,49,'#07132eec',17);label(hint,640,530,21,bad?'#ffc5c9':mint,750,'center');
 for(let i=0;i<q.length;i++){
  let x=640+(i-(q.length-1)/2)*76,focus=show&&i===idx&&lit!=null||active&&i===p.index;
  const done=i<p.index,val=done?['←','△','→'][q[i]+1]:String(i+1);
  const marker=show?'#c0deff':gold;
  rect(x-31,144,62,53,done?mint:focus?marker:'#101a3ee6',13);
  outline(x-31,144,62,53,13,done?mint:focus?marker:'#b9caea88');
  label(val,x,170,done||focus?28:21,done||focus?ink:'#bdc8ea',900,'center')
 }
 for(let side of [-1,1]){
  let x=641+side*119,y=374;
  if(lit===side||lit===0){
   glow(x,y,91,'255,150,11',.98);glow(x,y,54,'255,194,34',.97);
   c.save();c.shadowColor='#ff9200';c.shadowBlur=17;line(x-29,y+side*3,x+29,y-side*3,'#fff7b1',9);c.restore();
   c.save();c.translate(x,549);c.scale(1,.18);glow(0,0,135,'255,149,30',.56);c.restore()
  }
 }
 if(pressed!=null){
  const caption=pressed===0?'△   비상등':pressed===-1?'←   왼쪽':'오른쪽   →';
  rect(538,281,204,50,'#101632f0',18);label(caption,640,306,24,gold,900,'center')
 }
 for(let j=0;j<3;j++){
  const x=349+j*291,selected=pressed===j-1;
  rect(x-133,580,266,96,selected?gold:'#0c1436ed',18);
  outline(x-133,580,266,96,18,selected?gold:active?mint:'#98acd675',2);
  label(['←    A','△   SPACE','D    →'][j],x,610,24,selected?ink:active?mint:'#afbed8',900,'center');
  label(signalNames[j],x,647,21,selected?ink:paper,800,'center')
 }
}
