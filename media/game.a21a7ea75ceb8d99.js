const audioClips={"act01":"media/act01.7b61efdd620d568c.mp3","act03":"media/act03.6a8cb540d81396e0.mp3","act04":"media/act04.850de0b0d73aebb1.mp3","act05":"media/act05.cd39e4c6cd94cada.mp3","act06":"media/act06.0befe882a306fc74.mp3","act07":"media/act07.737bf0540929e875.mp3","act08":"media/act08.dcb606346b0d1af9.mp3","act09":"media/act09.12f1d7f7a8fd0fc0.mp3","act10":"media/act10.58927119110c245e.mp3","act11":"media/act11.9b343752601c7acc.mp3","alert":"media/alert.d011cafc8fcd37c9.wav","ampBreak":"media/ampBreak.75c58016ee097e6e.wav","backPage":"media/backPage.0bb6e620aec61532.wav","bariVO":"media/bariVO.d07bc15926e0a9c5.wav","barrier":"media/barrier.24684aa9bd522496.wav","break":"media/break.e276392a32755c4f.wav","buy":"media/buy.4f539488b059dae1.wav","cable":"media/cable.ae1d5e1b39409642.wav","chase":"media/chase.83279f7d335296b5.mp3","clear":"media/clear.786b4df0061bd962.wav","crash":"media/crash.a0b25dda5b124c54.wav","dash":"media/dash.7c34ad9893bdc02a.wav","down":"media/down.12ea2262d0fbbb68.wav","drive":"media/drive.84f3b6727c978b35.wav","droneDown":"media/droneDown.99727c0b569f85ed.wav","error":"media/error.234ba2457a9d3084.wav","finish":"media/finish.1bfa6aaca627a9fe.wav","focusBeam":"media/focusBeam.22afb42cc6feef84.wav","focusLock":"media/focusLock.da9d51678e5cb742.wav","focusVO":"media/focusVO.8782461f969aa887.wav","gallery":"media/gallery.4b0110b3d75d9ff0.mp3","gate":"media/gate.26a170e4bd3a68ef.mp3","greet":"media/greet.a0312767d7cd1516.wav","home":"media/home.48fdfc2c67b51ffb.mp3","hook":"media/hook.8d5f029644ee2695.wav","hurt":"media/hurt.e6c00a11daf5ef8e.wav","jab":"media/jab.39d99911e5acbf9d.wav","jump":"media/jump.a98d9e625aa5fd59.wav","knee":"media/knee.e19666376ddba2dd.wav","land":"media/land.72ec57de01dc9bc0.wav","latch":"media/latch.fde44b1b22b4ba1c.wav","lens":"media/lens.bf846bcf5509bddb.wav","lensBreak":"media/lensBreak.2a5cbab34b0796ea.wav","menuIn":"media/menuIn.1e6cd8c60a5da3d6.wav","menuOut":"media/menuOut.db86f3306e7710d5.wav","mic":"media/mic.dede475d1f442973.wav","ok":"media/ok.2335951a78381683.wav","open":"media/open.166a5e0d7e24135f.wav","panel":"media/panel.17247a0a0a2d81d5.wav","pick":"media/pick.c227e48e1dfc8038.wav","puzzle":"media/puzzle.5caf931fdaf05a67.mp3","ramRush":"media/ramRush.61f6315fe3ed5990.wav","ramWarn":"media/ramWarn.57e2bfc046539dce.wav","relay":"media/relay.9c013e2e307ad839.wav","retakeVO":"media/retakeVO.00ec58639bdd36bc.wav","ride":"media/ride.0678dc2918912fec.wav","river":"media/river.568990c0e4fdf471.mp3","rush":"media/rush.e05749b05866f8cf.wav","shine":"media/shine.6bcd45b84cc4197a.wav","shop":"media/shop.b9714c3edda7f8a0.mp3","shot":"media/shot.9ab400cc1e182d5e.wav","shutter":"media/shutter.a51c19f0bd912651.wav","snap":"media/snap.977df357281b5aaa.wav","star":"media/star.9dcb25aa4edb389a.wav","step":"media/step.e2032876d300c67a.wav","sweep":"media/sweep.4b106e41852d9291.wav","swing":"media/swing.0e0705f05ec10245.wav","tap":"media/tap.b00ac6853500ec33.wav","turn":"media/turn.eb14befb666841b3.wav","turnPage":"media/turnPage.0cb9f12cd9719ff7.wav","veilOff":"media/veilOff.3bc43de5806ceef6.wav"},images={"cards/p0":"media/cards-p0.a91b0e04e541d545.webp","cards/p2":"media/cards-p2.a8292e55ae53a2ca.webp","cards/p4":"media/cards-p4.73f9c43638499737.webp","cards/p6":"media/cards-p6.16e406fa0be66aa6.webp","cards/p8":"media/cards-p8.f747a984af1da56e.webp","cards/p14":"media/cards-p14.5f4cd5dc06a2ca26.webp","cards/p18":"media/cards-p18.59792b78a9925e6f.webp","cards/p24":"media/cards-p24.1ac1ada389c13e34.webp","cards/p32":"media/cards-p32.a1ebe8191d04a868.webp","star-charm":"media/star-charm.195bfbd6492082f0.webp","villains":"media/villains.7dce4dd02884cce5.webp","bari-art":"media/bari-art.ad4152d7da5511d5.webp","retake":"media/retake.6d40925a985ee2ae.webp","sunminIdle":"media/sunminIdle.3ef421e380208d4b.webp","youngwooIdle":"media/youngwooIdle.4be684704f2aa7e9.webp","garage":"media/garage.a94cbe8778463f80.webp","academy":"media/academy.cf1e0f51c028d063.webp","expressions/woni-v2":"media/expressions-woni-v2.b8a39ee973eac32a.webp","expressions/sunmin-v3":"media/expressions-sunmin-v3.b0492424ce923ed6.webp","expressions/youngwoo-v3":"media/expressions-youngwoo-v3.210d10270c9ac136.webp","sunminWalk":"media/sunminWalk.15b00bf22ab45a27.webp","youngwooWalk":"media/youngwooWalk.7f58360f05549250.webp","city":"media/city.2fc97bcef8f62349.webp","air":"media/air.318cc1dbcf910e3e.webp","guard":"media/guard.6f6c4fe0dc7dfce1.webp","kick":"media/kick.2b103f218a714ecb.webp","knee-drive":"media/knee-drive.4aa0629e1e99576e.webp","rise-kick":"media/rise-kick.3f26999bec0fd35a.webp","drone":"media/drone.58180f3195bc5be8.webp","sprint":"media/sprint.dbe5f2e8113e9f30.webp","walk":"media/walk.f8c2731085b2a6e2.webp","crit-hit":"media/crit-hit.5051368e700c2524.webp","hit-spark":"media/hit-spark.7db9ba73ea45104b.webp","heavy-landing":"media/heavy-landing.1a06f27fc13d1442.webp","plasma-explosion":"media/plasma-explosion.19d03233d4a646da.webp","zap-hit":"media/zap-hit.46094c4e089eb843.webp","volley-flash":"media/volley-flash.03d5ef68a52ca25b.webp","volley-rise":"media/volley-rise.bf18e4ca7d1acfaf.webp","volley-wave":"media/volley-wave.fedfafdda83148c5.webp"},walkInfo={
  "id":"woni-walk-right-01", "frameCount":14, "keyframeIndices":[2,5,8,11],
  "anchorIndices":[0,2,5,8,11,13], "segmentInsertions":[1,2,2,2,1],
  "source":"baseline.png", "previewBackground":"#FFFFFF",
  "coordinateSpace":"screen right, x right y down, top left origin", "activeLimb":"foreground right leg", "activeShoulder":"foreground right shoulder", "anchorLimb":"far left leg, alternating support", "passiveAccessory":"lavender star at waistband", "activeWeapon":null,
  "cell":[288,432],"grid":[7,2],"pivot":[144,405],
  "frameOrder":[0,1,2,3,4,5,6,7,8,9,10,11,12,13],
  "playback":{"cycleSeconds":1,"loop":[0,1,2,3,4,5,6,7,8,9,10,11,12],"rootX":[0,20,33,55,68,98,119,157,174,189,216,245,267,299],"left":"flipX","timing":"stage.js nearest offset per phase"},
  "art":"imagegen", "method":"2dimg2motion", "packing":"pack.cjs"
}
,effectInfo={"crit-hit":{"id":"impacts/crit-hit","name":"Critical hit","fps":30,"loop":false,"frames":28,"frameSize":[216,136],"pivot":[84,106],"columns":5},"hit-spark":{"id":"impacts/hit-spark","name":"Hit spark","fps":30,"loop":false,"frames":16,"frameSize":[136,80],"pivot":[44,64],"columns":4},"heavy-landing":{"id":"impacts/heavy-landing","name":"Heavy landing","fps":30,"loop":false,"frames":49,"frameSize":[176,80],"pivot":[88,60],"columns":5,"act":{"windup":0.26,"recovery":0,"onBody":false,"targets":[],"hits":[{"t":0.005,"freeze":0.13,"shake":0.32,"amp":3,"push":1.2}],"poses":[{"t":-0.26,"how":"smooth","pose":{"turn":0.8,"y":-46,"crouch":-1,"lean":-1,"fx":-9,"fy":-42,"bx":10,"by":-42,"ffx":6,"ffy":-8,"fbx":-3,"fby":-3,"toeB":true,"ghost":1}},{"t":-0.01,"how":"in","pose":{"turn":0.8,"y":-6,"crouch":-1,"lean":-1,"fx":-9,"fy":-42,"bx":10,"by":-42,"ffx":6,"ffy":-8,"fbx":-3,"fby":-3,"toeB":true,"ghost":1}},{"t":0,"how":"snap","pose":{"y":0,"crouch":8,"lean":5,"fx":13,"fy":-8,"bx":-6,"by":-23,"ffx":11,"fbx":-10}},{"t":0.55,"how":"smooth","pose":{"y":0,"crouch":7,"lean":5,"fx":13,"fy":-8,"bx":-6,"by":-23,"ffx":11,"fbx":-10}},{"t":0.95,"how":"smooth","pose":{"y":0,"crouch":5,"lean":3,"fx":13,"fy":-15,"bx":-5,"by":-20,"ffx":11,"fbx":-10}},{"t":1.3,"how":"smooth","pose":{"crouch":3,"fx":11,"fy":-21,"bx":9,"by":-21,"ffx":7,"fbx":-7}},{"t":1.6,"how":"smooth","pose":{"crouch":3,"fx":11,"fy":-21,"bx":9,"by":-21,"ffx":7,"fbx":-7}}]}},"plasma-explosion":{"id":"explosions/plasma-explosion","name":"Plasma explosion","fps":30,"loop":false,"frames":52,"frameSize":[224,200],"pivot":[112,100],"columns":7},"zap-hit":{"id":"lightning/zap-hit","name":"Zap hit","fps":30,"loop":false,"frames":28,"frameSize":[144,112],"pivot":[76,56],"columns":5},"volley-flash":{"id":"impacts/crit-hit","name":"Critical hit","fps":30,"loop":false,"frames":28,"frameSize":[216,136],"pivot":[84,106],"columns":5},"volley-rise":{"id":"melee/uppercut","name":"Uppercut","fps":30,"loop":false,"frames":27,"frameSize":[132,128],"pivot":[48,110],"columns":6,"act":{"windup":0.42,"recovery":0.13,"onBody":false,"targets":[44],"hits":[{"t":0.076,"freeze":0.13,"shake":0.18,"amp":2,"push":-2.6}],"poses":[{"t":-0.42,"how":"smooth","pose":{"crouch":3,"fx":12,"fy":-25,"bx":9,"by":-27,"ffx":7,"fbx":-7,"lean":1}},{"t":-0.16,"how":"smooth","pose":{"crouch":7,"fx":8,"fy":-11,"bx":8,"by":-27,"ffx":10,"fbx":-9,"lean":3}},{"t":0,"how":"smooth","pose":{"crouch":8,"fx":8,"fy":-11,"bx":8,"by":-27,"ffx":10,"fbx":-9,"lean":3}},{"t":0.03,"how":"snap","pose":{"crouch":1,"fx":18,"fy":-27,"bx":-5,"by":-23,"ffx":9,"fbx":-7,"lean":4,"y":-4,"toeB":true,"ghost":1}},{"t":0.076,"how":"snap","pose":{"crouch":-1,"fx":12,"fy":-42,"bx":-6,"by":-21,"ffx":8,"fbx":-3,"lean":2,"x":1,"y":-11,"ffy":-8,"fby":-2,"toeB":true,"ghost":1}},{"t":0.3,"how":"smooth","pose":{"crouch":-1,"fx":12,"fy":-42,"bx":-6,"by":-21,"ffx":8,"fbx":-3,"lean":2,"x":1,"y":-13,"ffy":-8,"fby":-2,"toeB":true}},{"t":0.56,"how":"in","pose":{"crouch":2,"fx":13,"fy":-31,"bx":-6,"by":-21,"ffx":7,"fbx":-5,"lean":2,"x":1,"y":0,"ffy":-6,"fby":-5,"toeB":true}},{"t":0.6,"how":"snap","pose":{"crouch":7,"fx":12,"fy":-14,"bx":-6,"by":-16,"ffx":10,"fbx":-9,"lean":3,"y":0}},{"t":0.98,"how":"smooth","pose":{"crouch":3,"fx":12,"fy":-25,"bx":9,"by":-27,"ffx":7,"fbx":-7,"lean":1}}]}},"volley-wave":{"id":"explosions/plasma-explosion","name":"Plasma explosion","fps":30,"loop":false,"frames":52,"frameSize":[224,200],"pivot":[112,100],"columns":7}};
const $=id=>document.getElementById(id),cv=document.querySelector('canvas'),c=cv.getContext('2d'),art={};
// Canvas and the transparent hit targets use the same 1280-wide control grid.
const controlEdition=globalThis.document?.documentElement?.dataset?.controls||'auto';
const thumbPad=controlEdition==='mobile'||controlEdition==='auto'&&globalThis.navigator?.maxTouchPoints>0;
// Shared geometry for the canvas and the clipped DOM targets. Four adjacent
// diamonds tile one large diamond. They meet at the same centre, without gutters.
const padX=1080,padY=519,padR=94,diamond=(dx,dy)=>[padX+dx*padR,padY+dy*padR,2*padR,2*padR];
const thumbGrid={
 left:[164,551,298,298],
 jump:diamond(-1,0),dash:diamond(0,-1),hook:diamond(0,1),hit:diamond(1,0)
};
const hintCenter=thumbPad?608:569;
const PI=Math.PI,cos=Math.cos,sin=Math.sin;
function rect(x,y,w,h,col,r=0){c.fillStyle=col;if(!r)c.fillRect(x,y,w,h);else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}}
function circ(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()}
function line(x,y,u,v,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function poly(pts,col){c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
function font(t,x,y,size,col='#fff',weight=700,align='left',face='Arial, Apple SD Gothic Neo, sans-serif'){
 c.font=weight+' '+size+'px '+face;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y)
}
function heavy(t,x,y,size,col,align='left'){c.save();c.translate(x,y);c.transform(1,0,-.18,1,0,0);font(t,0,0,size,col,900,align,'"Arial Black",Arial,sans-serif');c.restore()}
function grad(x,y,X,Y,...cols){let g=c.createLinearGradient(x,y,X,Y);cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g}
function glow(x,y,r,rgb,a=.5){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');rect(x-r,y-r,2*r,2*r,g)}
function star(x,y,r,col='#ffe89a',n=4,rot=0){
 let pts=[];for(let i=0;i<n*2;i++){let a=rot+i*PI/n,rr=r*(i%2?n===4?.32:.51:1);pts.push([x+sin(a)*rr,y-cos(a)*rr])}poly(pts,col)
}
function ring(x,y,r,col,w=2,start=0,len=PI*2){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,start,start+len);c.stroke()}
const cells={
 jump:['air',44,0,444,690,270,355],pull:['air',585,0,441,690,801,340,976,98],swing:['air',1080,0,582,690,1354,326,1329,62],fall:['air',1680,0,460,690,1903,350],
};
// Registered full-body cels. The drawing supplies the head bob and weight shift.
const sprintKeys = [0,4/48,9/48,14/48,19/48,24/48,28/48,33/48,38/48,43/48,1];
const runFrame = phase => sprintKeys.findIndex(t => t > phase % 1)-1;
function sprint(frame,x,sole,scale){
  const w=690,h=780;
  c.drawImage(art.sprint,frame%5*w,Math.floor(frame/5)*h,w,h,x-345*scale,sole-738*scale,w*scale,h*scale);
}
function sprite(name,x,y,k,alpha=1){
 const [src,l,t,w,h,px,py]=cells[name];c.save();c.globalAlpha=alpha;c.drawImage(art[src],l,t,w,h,x+(l-px)*k,y+(t-py)*k,w*k,h*k);c.restore()
}
function ribbon(x,y,u,v,tone='#70efff'){
 c.save();c.lineCap='round';line(x,y,u,v,'#366cee66',12);line(x,y,u,v,tone,5);line(x,y,u,v,'white',2);
 for(let j=0;j<4;j++){let f=(j/4+time*1.6)%1;star(x+(u-x)*f,y+(v-y)*f,6,'white')}c.restore();
}
function gate(x,y,ready,on){
 const col=on?'#ffdc68':ready?'#68fff3':'#ffe279',r=30+sin(time*5)*2;
 glow(x,y,ready?98:67,ready?'44,245,254':'255,181,66',.58);
 for(let j=0;j<3;j++)ring(x,y,r+7,col,3,time*1.7+2*PI*j/3,1.18);
 circ(x,y,r-1,'#141841e6');ring(x,y,r,col,2);star(x,y,22,col,5,Math.sin(time*3)*.1);star(x,y,11,'white',5);
 if(ready)for(let j=0;j<4;j++)star(x+cos(j*PI/2+time)*50,y+sin(j*PI/2+time)*50,6,'white')
}
function skyline(offset){
 c.drawImage(art.city,-offset,0,1450,760);
 for(let i=1;i<=65;i++){let x=(i*433+1400-offset*.55)%1360,y=(i*211)%319;let blink=Math.sin(time*2+i);
 if(i%8===0)star(x,y,2.6+blink,'#fff9e6');else circ(x,y,.9,'rgba(240,243,255,'+(.5+blink*.32)+')')}
}
function controls(){
 if(mode==='play'||mode==='pause'){
  const x=1231;circ(x,45,23,'#0c173ea8');ring(x,45,23,'#ffffff4d',1.2);
  if(mode==='pause')poly([[x-5,36],[x+9,45],[x-5,54]],'#fff');else{rect(x-7,37,5,16,'white',1);rect(x+2,37,5,16,'white',1)}
 }
}
function mainButton(x,y,text){
 c.save();c.translate(x,y);c.transform(1,0,-.16,1,0,0);rect(0,4,277,66,'#d87659',10);rect(0,0,277,66,'#ffe477',10);c.restore();
 font(text,x+24,y+34,24,'#1b1946',900);for(let j=0;j<3;j++){let q=x+204+14*j;line(q,y+25,q+8,y+33,'#1a1a48',4);line(q+8,y+33,q,y+41,'#1a1a48',4)}
}
function snd(){globalThis.starAudio?.wake()}

// Rest pose in walk.json cell coordinates. Use the relaxed arm and straight
// support leg from cell 1. Draw the off-side shoe on the same ground line.
// Cache the pose at sheet resolution so it has no clock or walk-phase dependency.
let standingCell;
function drawStanding(scale=1){
 const [w,h]=walkInfo.cell,[px,py]=walkInfo.pivot;
 if(!standingCell){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const g=canvas.getContext('2d');
  const cell=()=>g.drawImage(art.walk,w,0,w,h,0,0,w,h);
  // Far leg in shadow, with the toe visible in front of the near foot.
  g.save();g.beginPath();g.moveTo(149,224);g.lineTo(181,220);
  g.bezierCurveTo(186,248,191,309,191,382);
  g.quadraticCurveTo(179,386,156,382);g.closePath();
  const tone=g.createLinearGradient(164,230,191,230);
  tone.addColorStop(0,'#40354d');tone.addColorStop(1,'#51455f');
  g.fillStyle=tone;g.fill();g.lineWidth=2;g.strokeStyle='#2b2236';g.stroke();
  g.beginPath();g.rect(160,378,58,29);g.clip();g.translate(19,0);
  g.filter='brightness(86%)';cell();g.restore();
  // Mask only the trailing, lifted leg. Keep the original waist, seam,
  // hair, keyring and both hands. No change to the moving sheet.
  g.save();g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,220);
  g.lineTo(182,220);g.bezierCurveTo(180,257,174,291,172,323);
  g.lineTo(173,381);g.lineTo(197,390);g.lineTo(197,h);
  g.lineTo(137,h);g.lineTo(137,385);g.lineTo(134,382);
  g.quadraticCurveTo(133,329,139,296);g.lineTo(130,265);
  g.lineTo(0,265);g.closePath();g.clip();cell();g.restore();
  g.lineWidth=1.8;g.lineCap='round';g.strokeStyle='#2b2236';
  g.beginPath();g.moveTo(139,296);g.quadraticCurveTo(133,329,134,382);g.stroke();
  standingCell=canvas
 }
 c.drawImage(standingCell,-px*scale,-py*scale,w*scale,h*scale)
}

// Story chapters grant SP once. The drill never unlocks a story chapter.
const lessons=[
 {id:'chain',title:'최대 연속 Z',key:'Z',color:'#79f4e1',prices:[2,3,4],value:l=>2+l+'회',desc:['착지하기 전까지 적을 연속으로 잡아요.','한 번 맞힌 적은 착지 후 다시 잡아요.','이동용 별 연결은 횟수를 쓰지 않아요.']},
 {id:'dash',title:'연속 대시',key:'SHIFT',color:'#94ceff',prices:[3,4],value:l=>1+l+'회',desc:['대시가 끝날 때 다시 누르면 이어서 질주해요.','대시 쿨타임마다 한 칸씩 충전돼요.','적을 처치하면 전부 충전돼요.']},
 {id:'jump',title:'더블 점프',key:'SPACE',color:'#c7acff',prices:[3],value:l=>l?'습득':'잠김',desc:['적을 처치하지 않아도 공중에서 한 번 더','뛸 수 있어요. 착지하거나 적을 처치하면','공중 점프가 다시 충전돼요.']},
 {id:'power',title:'기본 공격력',key:'ATK',color:'#ffad88',prices:[2,3,4],value:l=>String(13+3*l),desc:['기본 공격과 공중 킥, 반동 킥의 피해가','단계마다 3씩 늘어요. 보스에게 쓰는','별궤도 킥도 함께 강해져요.']},
 {id:'speed',title:'이동 속도',key:'SPD',color:'#ffe095',prices:[2,3,4],value:l=>100+5*l+'%',desc:['걷기와 달리기가 단계마다 5%씩 빨라져요.','대시 거리와 별 연결 속도는 그대로라','발판을 건널 때도 같은 감각을 유지해요.']},
 {id:'hp',title:'최대 체력',key:'HP',color:'#ff99b7',prices:[2,3,4],value:l=>String(6+l),desc:['최대 체력이 한 칸 늘어요.','구매한 순간에도 체력 한 칸을 채워요.','부활하면 새 최대치까지 회복해요.']},
 {id:'cool',title:'대시 쿨타임',key:'SHIFT',color:'#85ddff',prices:[2,3,4],value:l=>(.65-.1*l).toFixed(2)+'초',desc:['대시 한 칸의 충전 시간을 단계마다','0.1초씩 줄여요. 최대 강화 시 0.35초에','한 칸씩 충전돼요.']}, 
 {id:'volley',title:'별빛 연타',key:'X / Z + X',book:1,color:'#ffbc82',prices:[3,3,3],value:l=>[1,3,4,5][l]+'타',desc:['X 연타  ·  1타 → 3타 → 4타 → 5타','Z를 놓고 X 연타  ·  반동 후 공중 공격','Z를 잡고 X 연타  ·  한 적을 집중 공격']},
 {id:'reach',title:'Z 사거리 증가',key:'Z',color:'#8df6ff',prices:[2,3],value:l=>100+15*l+'%',desc:['적과 이동용 별을 더 멀리서 잡아요.','강화할 때마다 사거리가 15%씩 늘어요.','연속 횟수와 보스전 별은 그대로예요.']}
];
const reachFactor=()=>1+.15*(levels.reach||0);
const dashTicksToRefill=()=>MOVE.cooldown-12*levels.cool;
const blankLevels=()=>Object.fromEntries(lessons.map(v=>[v.id,0]));
let levels=blankLevels(),drill=false;
const bits=n=>n.toString(2).split('1').length-1;
const CHAPTERS_PER_BOOK=3;
const bookForChapter=n=>Math.floor((n-1)/CHAPTERS_PER_BOOK)+1;
const canLearn=v=>!!v&&(v.book||1)<=bookForChapter(Math.min(releasedChapters,completedChapters+1));
const START_SP=3, SP_PER_CHAPTER=3, releasedChapters=3;
let completedChapters=0,priorSpend=0,firstClear=false;
const earnedSP=()=>START_SP+completedChapters*SP_PER_CHAPTER;
function rewardChapter(n){
 if(drill||!Number.isInteger(n)||n!==completedChapters+1||n>releasedChapters)return false;
 completedChapters=n;writeSave();return true
}
function clearProgression(){completedChapters=priorSpend=0;firstClear=false;levels=blankLevels()}
const spentSP=ls=>lessons.reduce((sum,v)=>sum+v.prices.slice(0,ls[v.id]).reduce((a,b)=>a+b,0),0);
const balance=()=>Math.max(0,earnedSP()-Math.max(0,spentSP(levels)-priorSpend));
function loadLevels(raw,record=null){
 const ls=blankLevels();
 for(const v of lessons)if(Number.isInteger(raw?.[v.id]))ls[v.id]=clamp(raw[v.id],0,v.prices.length);
 // Keep valid purchases from the old 16 SP file. No unspent kill or shard bonuses carry over.
 const cost=spentSP(ls),oldLimit=bits(cleared)+bits(found);
 const eligible=record===undefined||record===null;
 const offset=eligible&&!ls.volley?Math.max(0,cost-START_SP):record?.priorSpend;
 priorSpend=Number.isInteger(offset)&&offset>=0&&offset<=Math.min(oldLimit,Math.max(0,cost-START_SP))?offset:0;
 levels=cost<=earnedSP()+priorSpend?ls:blankLevels();
 if(cost>earnedSP()+priorSpend)priorSpend=0
}
const maxHealth=()=>6+levels.hp, maxDash=()=>1+levels.dash, maxChain=()=>2+levels.chain;
const speedFactor=()=>1+levels.speed*.05, attackValue=base=>base+levels.power*3;
function buyLesson(i){
 const v=lessons[i],price=v?.prices[levels[v?.id]];
 if(!canLearn(v)||price==null||balance()<price)return false;
 levels[v.id]++;
 if(v.id==='hp')hero.hp=Math.min(hero.hp+1,maxHealth());
 if(v.id==='dash')hero.stock++;
 if(v.id==='jump')hero.airJump=true;
 if(v.id==='cool'&&hero.dashCD)hero.dashCD=Math.ceil(hero.dashCD*dashTicksToRefill()/(dashTicksToRefill()+12));
 writeSave();return true
}
function chargeDash(h){h.stock=maxDash();h.dashCD=0;h.pendingDash=0}
function spendDash(h){
 if(!h.stock||h.dash)return false;
 h.stock--;if(!h.dashCD)h.dashCD=dashTicksToRefill();
 h.pendingDash=0;return true
}
function updateDash(h){
 if(h.dashCD&&!--h.dashCD){h.stock=Math.min(maxDash(),h.stock+1);if(h.stock<maxDash())h.dashCD=dashTicksToRefill()}
 if(h.pendingDash){
  h.pendingDash--;
  if(!h.dash&&h.stock&&!h.hurt&&!h.attack&&!h.link&&!h.grab){
   h.pendingDash=0;startDash(h)
  }
 }
}
function startDash(h){
 if(h.dash){if(h.stock)h.pendingDash=h.dash+1;return}
 if(!spendDash(h))return;
 globalThis.starAudio?.cue('dash');
 if(!field)detach();
 h.dashDir=h.dir=signDir()||h.dir;h.dash=MOVE.dashTicks;
 h.vy=h.vx=h.land=h.tapDir=0;
 if(h.ground)emit('heavy-landing',h.x-14*h.dir,h.y,field?.66:.95,-h.dir,1.7)
}

// A grab owns one target. X events queue distinct strikes, never another Z.
const beats=[null,
 {name:'돌진 펀치',impact:.080,duration:.202,damage:20,color:'#80fff2',fx:'volley-flash',size:.81,speed:2.15},
 {name:'점프 무릎 차기',impact:.111,duration:.238,damage:22,color:'#ffca7a',fx:'volley-rise',size:1.12,speed:1.94},
 {name:'공중 회전 킥',impact:.236,duration:.365,damage:32,color:'#edabff',fx:'volley-wave',size:1.0,speed:1.92},
 {name:'섬광 올려차기',impact:.085,duration:.195,damage:24,color:'#87ffe7',fx:'volley-rise',size:1.12,speed:2.3},
 {name:'유성 직격',impact:.151,duration:.343,damage:40,color:'#ffe587',fx:'volley-wave',size:1.32,speed:2.1}
];
const beatWindow=.40;
const maxHits=()=>[1,3,4,5][levels.volley];
// An expired combo ends the attack sequence, not the Chapter 3 thumb hold.
// A new X after recovery starts from beat one and still obeys the shop cap.
function holdBetweenHits(g){
 return g.touchHeld&&underground&&rail.take&&!rail.boss&&!g.release&&g.m.hp>0
}
function orderHit(g){
 if(holdBetweenHits(g)&&g.stage&&g.requested===g.stage&&g.clock>=beats[g.stage].duration+beatWindow){
  g.requested=g.stage=0;g.clock=0
 }
 if(g.m.hp&&g.requested<maxHits())g.requested++
}
function volleyTick(h,g){
 if(g.stage===0||g.clock>=beats[g.stage].duration){
  if(holdBetweenHits(g)&&g.stage&&g.requested===g.stage&&!h.zQueue.length){
   g.clock=Math.min(g.clock+dt,beats[g.stage].duration+beatWindow);
   return
  }
  if(!g.m.hp||g.stage>=maxHits()||h.zQueue.length||g.stage&&g.requested===g.stage&&(g.release||g.clock>=beats[g.stage].duration+beatWindow)){
   if(g.stage){finishGrab();return}
  }
  if(g.requested>g.stage){g.stage++;g.clock=0;g.landed=false}
 }
 g.clock+=dt;
 const s=g.stage,b=beats[s],v=Math.min(1,g.clock/b.duration),a=Math.min(1,g.clock/b.impact);
 const m=g.m,dir=g.dir;
 const lift=s===3?54*sin(PI*a):s===2?18*sin(PI*v):0;
 h.x=m.x-dir*(s===1?48+12*sin(PI*2*v):s===2?35+8*cos(PI*2*v):45+20*sin(PI*a));
 h.y=m.y+(s===1?59:s===2?50:15)-lift;
 if(!g.landed&&g.clock>=b.impact){
  g.landed=true;h.beat=s;h.beatCaption=b.name;h.beatTime=.66;
  breakMob(m,'volley',s);
  combatLog.push(['strike',m.id,s,m.hp]);
  shake=Math.max(shake,[0,1.3,2.7,5.5,3.6,7.4][s]);
  hold=Math.max(hold,[0,.034,.046,.072,.042,.084][s]);
  strikeGlow(s,m.x,m.y,dir);
  if(!underground)h.ifr=Math.max(h.ifr,.20);
 }
}
function landSeries(h){h.grabs=h.zSeen=0;h.zQueue=[];h.afterRelease=false}
function bufferZ(){
 const h=hero;
 if(h.grabs+h.zQueue.length<maxChain())h.zQueue.push(signDir())
}

// X has one level cap across free, post-release and held-grab attacks.
// Only the held form stores an enemy. Free strikes test their own range.
function resetFree(h){
 h.freeNext=null;h.freeBuffer=0;h.afterRelease=false
}
function freeStrike(h,stage=1,requested=stage,style='normal'){
 const air=!h.ground;
 h.freeNext=null;h.freeBuffer=0;h.land=h.releasePose=0;
 h.dir=signDir()||h.dir;
 const kick=stage===1&&air;
 h.attack={stage,requested,style,t:0,kick,power:false,hit:false,
  duration:stage===1?(kick?.33:.23):beats[stage].duration};
 h.cd=h.attack.duration+.08;
 if(field)combatLog.push(['freeX',style,stage])
}
function addFreeX(h){
 if(!levels.volley)return false;
 const a=h.attack;
 if(a&&!a.power){
  if(a.requested<maxHits())a.requested++;
  return true
 }
 if(!a&&h.freeNext&&age<=h.freeNext.until){
  freeStrike(h,h.freeNext.stage,h.freeNext.stage,h.freeNext.style);return true
 }
 return false
}
function finishFree(h,a){
 if(!a.stage||!levels.volley||a.stage>=maxHits()){h.attack=null;return}
 if(a.requested>a.stage){freeStrike(h,a.stage+1,a.requested,a.style);h.attack.linked=true;return}
 h.freeNext={stage:a.stage+1,until:age+beatWindow,style:a.style};
 h.attack=null
}
function fieldFreeInput(h){
 h.zQueue=[];
 if(h.releasePose>.06){
  h.freeBuffer=Math.min(maxHits(),(h.freeBuffer||0)+1);return
 }
 if(addFreeX(h)||h.attack||h.cd>0)return;
 if(h.dash)endDash();
 freeStrike(h,1,1,h.afterRelease&&!h.ground?'release':'normal')
}
function tickFree(h){
 if(h.freeBuffer&&h.releasePose<=.06&&!h.hurt&&!h.grab&&!h.link){
  freeStrike(h,1,h.freeBuffer,'release')
 }
 const a=h.attack;
 if(a&&(a.t+=dt)>a.duration)finishFree(h,a)
}
function freeImpact(h,a,x,y){
 const b=beats[a.stage],scale=field?1:1.45;
 h.beat=a.stage;h.beatTime=.52;
 h.beatCaption=a.stage===1?(a.kick?'공중 킥':'잽'):b.name;
 strikeGlow(a.stage,x,y,h.dir,scale,a.kick);
 shake=Math.max(shake,[0,1.3,2.7,5.5,3.6,7.4][a.stage]);
 hold=Math.max(hold,[0,.034,.046,.072,.042,.084][a.stage])
}
function freeContact(a){
 const at=a.stage===1?.06:beats[a.stage].impact;
 return !a.hit&&a.t>=at&&a.t<=at+.115
}
function freeDamage(a){return a.stage===1?(a.kick?23:13):beats[a.stage].damage}

// One visual event per confirmed contact. Its age follows the combat clock.
// Legacy event IDs remain compatible with replay and move diagnostics.
function strikeGlow(beat,x,y,dir,scale=1,kick=false,powered=false){
 if(beat)globalThis.starAudio?.cue(powered?'star':['','jab','knee','turn','drive','finish'][beat]);
 const name=beat===0?'hit-spark':beats[beat].fx;
 const life=[.095,.245,.31,.48,.32,.55][beat],meta=effectInfo[name];
 emit(name,x,y,scale,dir,meta.frames/meta.fps/life);
 Object.assign(fx.at(-1),{prism:true,beat,kick,life,at:time})
}

// All points are local to the current player sprite. The latch and line share a palm.
function hangPalm(g){
 const a=Math.max(0,g.t-g.travel);
 const settle=1-Math.exp(-18*a);
 const floor=(underground?railDecks:decks)[g.m.floor]?.y??Infinity;
 const cap=(floor-hero.y)/ZOOM-135;
 return [-29+5*Math.sin(10*a)*Math.exp(-3*a),Math.min(cap,-131+13*settle+5*Math.sin(12*a)*Math.exp(-3*a))];
}
function hangCel(g){
 const [px,py]=hangPalm(g),a=Math.max(0,g.t-g.travel);
 c.save();c.translate(px,py);c.rotate(.06+.26*Math.exp(-5*a)*Math.cos(12*a));
 sprite('swing',7.5,79.2,.30);c.restore()
}
const spinRate=1.5;
function flipProgress(t,impact){
 const span=impact/spinRate;
 const u=clamp((t-(impact-span))/span,0,1);
 return u*u*(3-2*u)
}
function volleyPose(g){
 const s=g.stage,b=beats[s],t=g.clock,v=clamp(t/b.duration,0,1);
 const ease=q=>{q=clamp(q,0,1);return q*q*(3-2*q)};
 const linked=!!g.m,after=clamp((t-b.impact)/(b.duration-b.impact),0,1);
 if(v>=1&&linked){hangCel(g);return}
 c.save();
 // Anchored moves use the actual target. No hit, input or movement state is changed here.
 if(linked)c.translate((g.m.x-hero.x)*g.dir/ZOOM,(g.m.y-hero.y)/ZOOM);
 else c.translate(57,-94);
 if(s===1){
  const reach=ease(t/.08)*(1-ease((v-.61)/.39));
  c.translate(-79+10*reach,79-9*reach);
  if(t<.05||v>.83)cel('guard',1,936,604,.336);
  else cel('guard',2,314,1214,.336);
 }else if(s===2){
  const fire=ease((t-.023)/(.111-.023)),carry=ease(after),follow=g.requested>=3;
  const dx=-23*(1-fire)-(follow?22:18)*carry;
  const dy=36*(1-fire)-5*Math.sin(PI*after)-(follow?43:-16)*carry;
  if(t<.035){
   c.translate(-68,linked?78:94);cel('guard',1,936,604,.336)
  }else if(t<.078){
   // Toe pushes off, then the leading knee folds high while the trailing leg follows.
   c.translate(dx-52,Math.min(linked?30:-5,dy-10));sprite('jump',0,0,.30)
  }else if(after<.49){
   c.translate(dx,linked?dy:Math.min(-4,dy-28));if(v<.76){c.save();c.translate(-62,48);kneeMist(v);c.restore()}
   c.drawImage(art['knee-drive'],-510*.273,-382*.273,690*.273,780*.273)
  }else if(follow||linked){
   c.translate(dx,dy-(linked?0:17*(1-carry)));cel('kick',0,460,291,.336)
  }else{
   c.translate(-57,94);cel('guard',1,936,604,.336)
  }
 }else if(s===4){
  // The floor foot stays planted for free X. For a grab, aim at the victim.
  const floor=linked?((underground?railDecks:decks)[g.m.floor]?.y??Infinity):0;
  const base=linked?Math.min(155,(floor-g.m.y)/ZOOM):94;
  c.translate(linked?-96:-57,base);
  const lift=ease((t-.022)/.069),fall=ease((t-.122)/.071);
  c.save();c.translate(15,-105);risingSweep(lift,fall);c.restore();
  if(t<.033){
   if(linked)sprite('jump',0,-77,.30);else cel('kick',3,976,1169,.336)
  }else if(t<.067||t>.158){
   if(t>.158&&(linked||g.requested>=5))cel('kick',0,312,566,.336);
   else c.drawImage(art['knee-drive'],-194*.273,-732*.273,690*.273,780*.273)
  }else{
   c.rotate(.095*(1-lift)-.065*sin(PI*after));
   c.drawImage(art['rise-kick'],-537*.17,-1190*.17,1254*.17,1254*.17)
  }
 }else if(s===5){
  const push=ease(t/b.impact),back=ease(after);
  if(t<.052){c.translate(-74,11);cel('kick',0,312,365,.336)}
  else if(after<.64){
   c.translate(-116-36*(1-push)-22*back,30-8*(1-push)+14*back);
   c.rotate(.09*(1-push)-.13*back);cel('kick',1,866,389,.336)
  }else if(linked){c.translate(-60,25);sprite('jump',0,0,.30)}
  else{c.translate(-57,94);cel('kick',3,976,1169,.336)}
 }else{
  const spin=flipProgress(t,b.impact),rise=ease(t/.085),land=ease((after-.17)/.83);
  const theta=2*PI+.80;
  // Heel in the kick sheet: (1212,300), pelvis: (866,389).
  const tx=-(346*cos(.80)+89*sin(.80))*.336,ty=-(346*sin(.80)-89*cos(.80))*.336;
  const lift=(linked||g.linked)?-49:0;
  const px=-73+(tx+73)*rise+land*25,py=lift+(ty-lift)*rise-29*Math.sin(PI*spin)+land*(linked?22:49);
  c.translate(px,py);
  if(spin>0&&v<.86)novaSweep(spin,v);
  if(after>.54){
   if(linked)sprite('jump',0,0,.30);
   else {c.translate(-57-px,94-py);cel('kick',3,976,1169,.336)}
  }else{
   c.rotate(theta*spin-.22*land);
   if(spin<.66)cel('kick',0,312,365,.336);
   else cel('kick',1,866,389,.336)
  }
 }
 c.restore()
}

// Velocity. Soft brushes are shared with the star kick in terminal.js.
// Poses only leave a faint wake. Impact light is driven by the damage event.
function kneeMist(v){
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=Math.min(1,(.76-v)*4);
 for(let i=0;i<13;i++){
  const f=i/13;
  airbrush(62-f*32+sin(i*9)*7,-48+f*96,12+f*11,48,-.9+f*.6,i%3?'peach':'rose',.29*(1-f),1)
 }
 c.restore()
}
function kickMist(t,power){
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=clamp((.295-t)*9,0,1);
 for(let i=0;i<12;i++){
  const f=i/12;
  airbrush(98-i*11,-91+sin(i*8)*12+f*33,54,10+f*7,-.24,i%2?'sky':power?'violet':'ice',.54*(1-f),1)
 }
 c.restore()
}
function novaSweep(spin,v){
 c.save();c.globalCompositeOperation='lighter';
 c.globalAlpha*=clamp(Math.min(v*10,(.86-v)*4),0,1);
 const n=dustSeed(1003);
 for(let j=0;j<28;j++){
  const t=j/28,a=spin*6.283+.44-t*2.13,r=127-29*t+n()*23;
  const x=r*cos(a),y=r*sin(a);
  airbrush(x,y,23+n()*23,9+n()*9,a+1.57,j%3?'violet':'ice',.72*(1-t),j%2);
  if(j%4===0)sparkFiber(x,y,-sin(a)*39,cos(a)*39,1.35,'rose',.88*(1-t))
 }
 c.restore()
}
function novaBehind(){
 for(const q of fx){
  if(!q.prism||q.beat===0)continue;
  const age=time-q.at,v=clamp(age/q.life,0,1);
  if(v>=1)continue;
  c.save();c.translate(q.x,q.y);c.scale(q.dir*q.z,q.z);
  if(q.beat===5){
   c.save();c.globalAlpha=.91;lanceBurst({local:true,x:0,y:0,angle:0,dir:1,length:198,at:q.at});c.restore()
  }else if(q.beat===3){
   // The downstroke travels through the target. Secondary jets curl up off the floor.
   c.save();c.globalAlpha=.72;c.scale(.85,.85);lanceBurst({local:true,x:0,y:0,angle:.72,dir:1,length:95,at:q.at});c.restore()
  }else{
   const up=q.beat===2;
   c.rotate(q.beat===4?-.64:up?-1.17:q.kick?.23:-.09);
   c.globalCompositeOperation='lighter';c.globalAlpha*=(1-v)**1.25;
   airbrush(0,0,up?101:82,up?73:52,0,up?'rose':'sky',.68);
   const rnd=dustSeed(up?39:18);
   for(let i=0;i<(up?24:16);i++){
    const j=rnd(),x=(1-j)*49-63+v*58;
    airbrush(x,(rnd()-.5)*29,34+rnd()*47,5+rnd()*13,(rnd()-.5)*.4,i%3===0?'violet':up?'peach':'ice',.41*(1-j),1+i%3)
   }
  }
  c.restore()
 }
}
// Contact point is identical for regular strikes, Z release and attached combinations.
function strikeFront(q){
 const age=time-q.at,u=clamp(age/q.life,0,1);
 if(u>=1)return;
 const s=q.beat,rnd=dustSeed(351+s*100+q.dir*9),rise=s===2||s===4,heavy=s===3||s===5;
 c.save();c.translate(q.x,q.y);c.scale(q.dir*q.z,q.z);
 c.globalCompositeOperation='lighter';
 if(!s){airbrush(-8,0,35,13,0,'ice',.76*(1-u));c.restore();return}
 c.rotate(s===5?0:s===4?-.58:heavy?.72:rise?-1.17:q.kick?.23:-.09);
 const fade=(1-u)**1.45,hot=Math.exp(-18*age),tint=s===5?'peach':s===4?'sky':heavy?'violet':rise?'peach':'ice';
 airbrush(0,0,heavy?86:57,heavy?44:26,0,tint,.9*hot);
 airbrush(0,0,heavy?77:54,heavy?14:8,0,'white',.94*hot);
 airbrush(0,0,heavy?34:22,heavy?32:20,0,'white',.94*hot);
 if(!heavy){
  // The very first frame already points in the direction of the delivered blow.
  for(let j=0;j<7;j++){
   const a=(j-3)*.218+.21*(rnd()-.5),r=(rise?89:72)*(.57+rnd()*.59)*(1+u*1.08);
   const len=(30+rnd()*31)*(1-u);
   sparkFiber(r*cos(a),r*sin(a),len*cos(a),len*sin(a),.78+rnd()*.93,j%3?tint:'white',.9*fade)
  }
 }
 const count=s===5?53:heavy?36:rise?32:22;
 for(let j=0;j<count;j++){
  const a=(rnd()+rnd()-1)*(rise?2.63:2.97)+(j%5===0?PI:0);
  const life=.68+rnd()*.32,t=clamp((u+(j%3?.16:-.08)*rnd())/life,0,1);
  const ix=s===5?201:heavy?174:rise?128:94,r=(.24+.91*rnd())*ix*(1-(1-t)**3);
  const x=r*cos(a)+17*t,y=r*sin(a)+sin(j*8)*25*t*t;
  const size=.55+rnd()*1.25,len=(9+rnd()*44)*(1-t)**1.6;
  if(t<=0||t>=1)continue;
  const color=j%5===1?'white':j%3?tint:s===4?'ice':rise?'rose':'peach';
  const shine=(heavy?.72:1)*fade*(.65+.35*sin(j*34+t*9));
  sparkFiber(x,y,len*cos(a),len*sin(a),size,color,shine);
  airbrush(x,y,7*size,3.2*size,a,color,shine*.83)
 }
 c.restore()
}

// The shoe draws its own light. This follows the pose, including whiffs, and
// creates no hit event, screen shake, random combat state or audio.
function risingSweep(progress,fade){
 if(progress<=.025||fade>=1)return;
 c.save();c.globalCompositeOperation='lighter';
 const rnd=dustSeed(431),end=progress,alpha=(1-fade)*Math.min(1,progress*4);
 const sweep=(t,spread=0)=>{
  const a=1.14-1.74*t,r=93+spread+12*t;
  return [r*cos(a),r*sin(a)]
 };
 for(let j=0;j<26;j++){
  const u=j/26,t=end*(1-u),[x,y]=sweep(t),dir=1.14-1.74*t-PI/2;
  const f=alpha*(1-u)**.82;
  airbrush(x,y,27+u*6,15+8*u,dir,j%2?'ice':'sky',.27*f,1);
  airbrush(x,y,19,3.8+2*(1-u),dir,'ice',.68*f);
  if(j%2===0)airbrush(x,y,17,1.8,dir,'white',.72*f)
 }
 for(let i=0;i<22;i++){
  const t=end*(.15+.85*rnd()),[x,y]=sweep(t,(rnd()-.28)*43),a=1.14-1.74*t-PI/2;
  const d=10+24*rnd();sparkFiber(x,y,d*cos(a),d*sin(a),.6+rnd()*.72,i%3?'ice':'violet',alpha*(.18+.52*t))
 }
 c.restore()
}

const clamp=(a,l,h)=>Math.max(l,Math.min(h,a)),sg=Math.sign,dt=1/120,G=564;
const MOVE={walk:216,run:480,double:.275,dashTicks:18,distance:216,cooldown:78};
const anchors=[{x:388,y:169},{x:886,y:169}];
let mode='ready',time=0,ac=null,keys={},hero,boss,shots,fx,txt,trail,hold,shake,chain,combo,readyT,ending,age,spark,notice,noticeT,logs=[];
function reset(){
 hero={x:249,y:G,dir:1,hp:maxHealth(),stock:maxDash(),pendingDash:0,grabs:0,airJump:!!levels.jump,vx:0,vy:0,ground:true,phase:0,walkPhase:0,dash:0,dashDir:1,dashCD:0,runDir:0,tapDir:0,tapTime:-99,cd:0,hurt:0,ifr:0,land:0,charge:0,rope:null,touchRope:false,attack:null};
 boss={x:977,y:409,dir:-1,hp:115,full:115,t:0,state:'scan',pattern:0,hit:0,stun:0,aim:0,vx:0};
 shots=[];fx=[];txt=[];trail=[];keys={};hold=shake=combo=chain=readyT=ending=age=spark=noticeT=0;logs=[];
}
reset();
function emit(name,x,y,z=1,dir=1,speed=1){fx.push({name,x,y,z,dir,t:0,speed})}
function say(t,d=.78){notice=t;noticeT=d}
function float(str,x,y,clr,big=false){txt.push({str,x,y,clr,big,life:.64})}
function signDir(){return Number(!!keys.right)-Number(!!keys.left)}
// Stick vectors are measured in world orientation, from the hero's chest.
// A target must lie inside the 90-degree sector. Rank by true distance.
function stickDistance(dx,dy){
 const a=keys.stick,d=Math.hypot(dx,dy);
 return a&&dx*a.x+dy*a.y<d*Math.SQRT1_2-1e-6?Infinity:d
}
function anchor(){
 let h=hero,dir=signDir();
 if(keys.stick){
  const score=p=>stickDistance(p.x-h.x,p.y-h.y+86);
  const a=anchors.slice().sort((p,q)=>score(p)-score(q))[0];
  return Number.isFinite(score(a))?a:null
 }
 return anchors.slice().sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x)).find(a=>!dir||(a.x-h.x)*dir>0)||anchors[0]
}
// Anchors are shared. Touch ownership must stay on the current hero.
function clearRope(h){h.rope=null;h.touchRope=false}
function detach(){
 let h=hero;if(!h.rope)return;clearRope(h);h.charge=1.14;h.vy=Math.max(h.vy,-260);h.vx=clamp(h.vx,-470,470);globalThis.starAudio?.cue('jump')
}
function clearMovement(){
 if(hero.grab)hero.grab.touchHeld=false;
 if(hero.touchRope)clearRope(hero);
 if(hero.link?.touchHeld)hero.link.touchHeld=false;
 keys={};hero.runDir=hero.tapDir=0;hero.tapTime=-99;hero.pendingDash=0;hero.zQueue=[];
}
function stride(){const d=signDir();return d*speedFactor()*(d===hero.runDir?MOVE.run:MOVE.walk)}
function endDash(){
 hero.dash=0;hero.vx=stride()
}
// The pre-fight line extends presentation time only. Keep 14 clear ticks before play.
const portraitSeconds=1.08, introTicks=144;
function startBossIntro(kind){
 globalThis.starAudio?.cue(kind==='focus'?'shutter':'open');
 clearMovement();resetFree(hero);
 hero.vx=hero.dash=hero.buffer=0;hero.striding=false;hero.attack=null;
 const bark=bossBarks[kind],extra=kind==='retake'?330:bark?168:0;
 boss.intro={kind,ticks:0,bark,showUntil:portraitSeconds+extra*dt,lockUntil:introTicks+extra}
}
function introLocked(){return !!boss.intro&&boss.intro.ticks<boss.intro.lockUntil}
function input(k,down=true,stamp=age){
 if(introLocked()||hero.garageTicks)return;
 const dir=k==='left'?-1:k==='right'?1:0;
 if(!down){
  keys[k]=false;if(k==='hook'){if(field&&mode==='play')releaseEnemy();else if(!field&&!hero.touchRope)detach()}
  if(dir&&dir===hero.runDir)hero.runDir=0;
  return
 }
 if(mode==='ready')mode='play';
 if(mode!=='play'||ending||keys[k])return;keys[k]=true;
 let h=hero,b=boss;
 if(dir){
  if(keys.stick){
   h.runDir=keys.stick.running&&signDir()===dir?dir:0;
   h.tapDir=0;h.tapTime=-99;return
  }
  const interval=stamp-h.tapTime;
  h.runDir=signDir()===dir&&h.tapDir===dir&&interval>=0&&interval<=MOVE.double?dir:0;
  h.tapDir=signDir()===dir?dir:0;h.tapTime=stamp;
  return
 }
 if(field){fieldAction(k);return}
 if(h.hurt>0)return;
 if(k==='hit'&&!h.rope&&!h.charge&&addFreeX(h))return;
 if(h.attack)return;
 if(k!=='hit')resetFree(h);
 if(k==='dash'){
  if(!h.stock)return;
  startDash(h);

  return
 }
 if(h.dash&&((k==='jump'&&h.ground)||(k==='hit'&&h.cd<=0)||(k==='hook'&&h.cd<.13)))endDash();
 if(k==='jump'&&(h.ground||h.rope||h.airJump)){
  if(!h.ground&&!h.rope)h.airJump=false;
  detach();h.ground=false;h.vy=-888;h.land=0;globalThis.starAudio?.cue('jump');emit('heavy-landing',h.x,h.y,.75,1,1.6)
 }
 if(k==='hook'&&!h.rope&&h.cd<.13){
  h.rope=anchor();if(!h.rope)return;h.dir=sg(h.rope.x-h.x)||h.dir;h.ground=false;h.vy=-330;h.charge=1.1;h.land=0;
  globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.63);h.swing=0;logs.push('link')
 }
 if(k==='hit'&&h.cd<=0){
  let power=!!h.rope||h.charge>0;detach();
  const kick=!h.ground||power;
  h.dir=signDir()||sg(b.x-h.x)||h.dir;
  if(power)h.dir=sg(b.x-h.x)||h.dir;
  h.attack={t:0,kick,power,hit:false,stage:power?0:1,requested:1,style:"normal"};h.cd=kick?.54:.31;h.land=0;h.charge=0;
  if(kick){h.ground=false;h.vx=0;h.vy=0;globalThis.starAudio?.cue('jump')}
  else {h.vx=h.dir*175}
 }
}
function damage(n,xx,yy,superHit,kick){
 let b=boss,h=hero;
 b.hp=Math.max(0,b.hp-n);b.hit=.155;hold=superHit?.095:kick?.066:.042;shake=superHit?11:kick?6:3;
 if(chain<=0)combo=0;combo++;chain=1.62;
 if(superHit){spark=.16;say('별궤도 킥',.72);shots=[]}
 if(!levels.volley||superHit)strikeGlow(superHit?3:1,xx,yy,h.dir,superHit?1.55:1.38,kick,superHit);
 float('−'+n,clamp(xx+30*h.dir,90,1190),yy-68,superHit?'#fff797':'#fff',true);
 logs.push([superHit?'star':kick?'kick':'punch',age.toFixed(2),b.hp]);
 b.vx=h.dir*(kick?560:206);if(kick||b.state==='scan'){b.stun=kick?.38:.14;b.state='scan';b.t=.55}
 if(kick){h.vx=-h.dir*248;h.vy=-300;h.attack.t=.235}
 if(!b.hp){ending=1.46;shots=[];emit('plasma-explosion',b.x,b.y,3.9);globalThis.starAudio?.cue('droneDown')}
}
function hurt(from){
 const h=hero;if(h.dash||h.ifr>0||ending||(h.attack?.power&&h.attack.t<.31))return;
 resetFree(h);h.runDir=h.tapDir=0;h.hp--;h.hurt=.32;h.ifr=1.15;clearRope(h);h.charge=0;h.attack=null;h.ground=false;h.vx=sg(h.x-from)*308;h.vy=-230;
 hold=.057;shake=8;combo=0;chain=0;emit('zap-hit',h.x,h.y-94,2);globalThis.starAudio?.cue(h.hp<=0?'down':'hurt');logs.push('ouch');
 if(h.hp<=0){ending=.75;shots=[]}
}
function fighter(){
 const h=hero,b=boss,d=signDir();
 for(const k of ['land','hurt','ifr','cd','charge'])h[k]=Math.max(0,h[k]-dt);
 const a=h.attack,wasX=h.x;
 updateDash(h);
 if(h.dash){
  // Normalized quadratic easing, integrated over exactly 18 physics ticks.
  const n=h.dash,N=MOVE.dashTicks;
  h.vx=h.dashDir*MOVE.distance*(.4/N+.6*(2*n-1)/(N*N))/dt;h.vy=0
 }else if(h.rope){
  const v=h.rope;h.swing+=dt;
  h.vx+=(v.x-h.x)*dt*17-h.vx*dt*4+d*dt*960;
  h.vy+=(v.y+152-h.y)*dt*27-h.vy*dt*7;
  h.vy=clamp(h.vy,-740,600);h.charge=1.1;
  if(!keys.hook&&!h.touchRope)detach();
 }else if(a){
  a.t+=dt;
  if(a.kick&&!a.hit&&a.t<.32){
   if(a.t<.092){h.vx=-h.dir*60;h.vy=-80}
   else{
    h.vx=h.dir*(a.power?2010:1110);
    const eta=Math.max(.03,(Math.abs(b.x-h.x)-128)/Math.abs(h.vx));
    h.vy=clamp((b.y+86-h.y)/eta,-900,940);
    if(a.power){h.vx=h.dir*clamp(Math.abs(b.x-h.x)*5.9+900,1830,3580);h.vy=clamp((b.y+91-h.y)/Math.max(.028,(Math.abs(b.x-h.x)-140)/Math.abs(h.vx)),-1830,1830);}
   }
  }else if(!a.kick){h.vx*=.96;if(!h.ground)h.vy+=dt*2050}
  else h.vy+=dt*2050;
  if(a.t>(a.duration??(a.kick?.43:.25)))finishFree(h,a);
 }else{
  if(!h.hurt){if(keys.stick)h.runDir=keys.stick.running?d:0;h.dir=d||(h.ground&&Math.abs(h.vx)>46?h.dir:sg(b.x-h.x))||h.dir;
   const change=h.ground?(d?4600:9000):d?2410:1180;
   h.vx+=clamp(stride()-h.vx,-change*dt,change*dt)}
  h.vy+=2130*dt
 }
 h.x=clamp(h.x+dt*h.vx,65,1215);h.y=clamp(h.y+h.vy*dt,206,G);
 if(h.y>=G&&h.vy>=0&&!h.rope){
  if(!h.ground&&h.vy>285){h.land=.11;emit('heavy-landing',h.x,G,1.38,1,1.5);globalThis.starAudio?.cue('land')}
  h.ground=true;h.vy=0;h.airJump=!!levels.jump;
 }
 if(a&&!ending&&(a.stage>1?freeContact(a):!a.hit&&a.t>=(a.kick?.1:.065)&&a.t<=(a.kick?.325:.172))){
  const dx=(b.x-h.x)*h.dir,dy=b.y-(h.y-(a.kick?86:125));
  if(dx>=-28&&dx<(a.kick?172:137)&&Math.abs(dy)<(a.power?56:a.kick?78:85)){
   a.hit=true;if(levels.volley&&!a.power)freeImpact(h,a,b.x,b.y);damage(attackValue(a.power?38:freeDamage(a)),h.x+h.dir*clamp(dx-28,16,a.kick?116:73),h.y-(a.kick?92:125),a.power,a.kick)
  }
 }
 if(h.ground&&!h.dash&&!h.attack&&!h.hurt){
  const dist=Math.abs(h.x-wasX);h.striding=dist>.001;
  if(h.runDir)h.phase+=dist/(MOVE.run*.8);else h.walkPhase+=dist*299*.49/MOVE.walk
 }
 trail.push({x:h.x,y:h.y-89,dash:h.dash?h.dashDir:0});if(trail.length>22)trail.shift();

}
function enemy(){
 let b=boss,h=hero;b.hit=Math.max(0,b.hit-dt);
 if(ending)return;
 b.x=clamp(b.x+b.vx*dt,139,1141);b.vx*=.931;
 if(b.stun>0){b.stun-=dt;return}
 b.t+=dt;const t=b.t;
 if(b.state==='scan'){
  b.dir=sg(h.x-b.x)||b.dir;b.y+=(421+sin(age*3.6)*26-b.y)*dt*5;
  b.x=clamp(b.x+sin(age*2.5)*dt*56,142,1138);
  if(t>(b.hp<58?.82:1.3)){b.state=b.pattern%2?'rushWarn':'aim';b.t=0;b.aim=Math.atan2(h.y-76-b.y,h.x-b.x);b.pattern++;globalThis.starAudio?.cue('focusLock')}
 }else if(b.state==='aim'){
  if(t<.43)b.aim=Math.atan2(h.y-82-b.y,h.x-b.x);
  if(t>.86){
   for(let i of (b.hp<58?[-.2,0,.2]:[0]))shots.push({x:b.x,y:b.y,vx:cos(b.aim+i)*632,vy:sin(b.aim+i)*632});
   b.state='scan';b.t=0;globalThis.starAudio?.cue('focusBeam')
  }
 }else if(b.state==='rushWarn'){
  b.y+=(458-b.y)*dt*9;
  if(t>.86){b.dir=b.x>640?-1:1;b.state='rush';b.t=0;globalThis.starAudio?.cue('rush')}
 }else if(b.state==='rush'){
  b.x+=dt*b.dir*1060;
  if(Math.abs(b.x-h.x)<113&&Math.abs(b.y-(h.y-85))<94)hurt(b.x);
  if(b.x<=143||b.x>=1137){b.state='scan';b.t=-.27;b.x=clamp(b.x,143,1137)}
 }
 for(let p of shots){p.x+=p.vx*dt;p.y+=p.vy*dt;if(Math.abs(p.x-h.x)<45&&Math.abs(p.y-(h.y-87))<81){hurt(p.x-p.vx);p.dead=true}}
 shots=shots.filter(p=>!p.dead&&p.x>-18&&p.x<1300&&p.y<590&&p.y>-50)
}
function step(){
 if(mode!=='play')return;
 if(introLocked()){
  boss.intro.ticks++;
  if(boss.intro.ticks===16)globalThis.starAudio?.cue(boss.intro.kind+'VO');
  fade=Math.max(0,fade-dt);
  if(boss.intro.kind==='bari')railCamera();
  return
 }
 if(hold>0){hold-=dt;return}
 time+=dt;age+=dt;chain-=dt;noticeT-=dt;shake*=.87;spark-=dt;
 fade=Math.max(0,fade-dt);if(field){fieldStep();return}
 if(!ending)fighter();else if(hero.hp){hero.attack=null;clearRope(hero);hero.vx*=.90;hero.x=clamp(hero.x+hero.vx*dt,65,1215);hero.vy+=dt*2100;hero.y=Math.min(G,hero.y+hero.vy*dt);hero.ground=hero.y===G}enemy();
 // Resolve contact for the final dash tick before returning control.
 if(hero.dash&&--hero.dash===0)endDash();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);
 txt=txt.filter(t=>(t.life-=dt)>0);
 if(ending>0){ending-=dt;if(ending<=0){mode=boss.hp?'lost':'won';sync()}}
}

// World coordinates in pixels. Each deck is one-way; y is its walkable top.
let underground=false,bariSlot=null,takeSlot=null;
const decks=[
 [0,1440,910,'road'],[998,1350,520,'bridge'],[1620,1250,600,'road'],
 [2810,1150,560,'park'],[3450,1020,420,'park'],[3150,890,280,'park'],
 [2820,760,270,'park'],[3140,630,380,'park'],[3600,500,570,'roof'],
 [4290,470,350,'bridge'],[4740,565,485,'roof'],[5810,490,845,'roof'],
 [2460,680,230,'bonus']
].map(([x,y,w,kind],id)=>({x,y,w,kind,id}));
const points=[[254,0,'운전연수장'],[1800,2,'한강 고가교'],[2950,3,'입체 주차장'],[3730,8,'옥상 연결로'],[4870,10,'방송국 앞'],[5960,11,'방송국 옥상']];
const links=[[2,3,2100,2940],[10,11,5110,5950]].flatMap(([a,b,x,u])=>[
 {from:a,to:b,x:u,y:decks[b].y-218,start:x,dir:1},
 {from:b,to:a,x,y:decks[a].y-218,start:u,dir:-1}
]);
// Hook glyphs sit over the gap. The safe exit is always inside the far deck.
function hookX(l){return l.start+(l.x-l.start)*.54}
const shards=[[1240,1290],[3515,960],[2560,620],[4450,410],[5070,505]];
const WIDTH=6655, SAVE='starline.ch01.plus.route.v1', ZOOM=.585;
let field=true,cam,checkpoint=0,found=0,screenMap=false,wasMode,fade=0,restoreT=0,gateT=0,saveOK=true,visits=[];
function writeSave(){
 if(typeof localStorage==='undefined')return;
 try{localStorage.setItem(SAVE,JSON.stringify([checkpoint,found,cleared,levels,{completedChapters,priorSpend,bariSlot,takeSlot}]))}catch{saveOK=false}
}
function readSave(){
 try{const [i,s,k,ls,record]=JSON.parse(localStorage.getItem(SAVE)||'[0,0]');
 if(points[i]&&Number.isInteger(i)&&Number.isInteger(s)&&s>=0&&s<32){checkpoint=i;found=s;cleared=Number.isInteger(k)?k&255:0;completedChapters=Number.isInteger(record?.completedChapters)?clamp(record.completedChapters,0,releasedChapters):0;loadLevels(ls,record);if(completedChapters&&typeof readBari==="function")bariSlot=readBari(record?.bariSlot);if(completedChapters===2&&typeof readTake==="function")takeSlot=readTake(record?.takeSlot)}}catch{saveOK=false}
}
function spawn(restore=false){
 if(underground)return spawnBari(true);
 if(drill)return startDrill();
 reset();field=true;screenMap=false;restoreT=gateT=0;
 const [x,id]=points[checkpoint],y=decks[id].y;
 Object.assign(hero,{x,y,floor:id,coyote:0,buffer:0,link:null});
 cam={x:clamp(x-485,0,WIDTH-1280),y:y-470,base:y,lead:120};
 resetFoes();if(locked){cam.x=ROOM.camX;cam.y=ROOM.camY}visits=[id];mode=restore?'play':'ready';fade=restore?.38:0;
 if(restore)say('체크포인트 복귀',1.1);sync()
}
function restartField(){
 clearProgression();checkpoint=found=cleared=0;writeSave();spawn(false);mode='play'
}
function mapToggle(){
 if(drill||!field||restoreT||gateT||(!screenMap&&!['ready','play'].includes(mode)))return;
 if(screenMap){mode=wasMode;screenMap=false}
 else{wasMode=mode;mode='map';screenMap=true;clearMovement()}
 sync()
}
function linkTarget(){
 if(underground)return null;
 const h=hero;
 return links.find(l=>Math.abs(h.x-l.start)<254*reachFactor()&&Math.abs(h.y-decks[l.from].y)<215*reachFactor()&&
 (h.ground?h.floor===l.from:(l.x-h.x)*l.dir>390)&&(signDir()||h.dir)===l.dir)
}
// Start below the current one-way surface only if there is a real landing
// surface beneath these feet. No skipped collision ticks on the lower deck.
function canDrop(h){
 if(!field||!h.ground||h.link||h.grab||h.hurt||h.attack||h.dash||locked||restoreT||gateT)return false;
 const list=underground?railDecks:decks,top=list[h.floor];
 return !!top&&Math.abs(h.y-top.y)<1&&list.some(p=>p.y>h.y+3&&p.y-h.y<=400&&h.x>=p.x&&h.x<=p.x+p.w)
}
function fieldAction(k){
 let h=hero;
 if(underground&&rail.take&&takeAction(k))return;
 if(underground&&rail.boss&&boss.air&&!restoreT&&!h.hurt&&!rail.finish){
  if(k==='hit'&&h.link?.sky){h.link.armed=true;return}
  if(k==='hook'&&!h.link&&boss.air.pass<2&&!boss.air.hit){startRide(h,boss.air);return}
 }
 if(h.link||restoreT||gateT||h.hurt)return;
 if(h.grab){
  if(underground&&k==='dash'&&h.stock&&h.grab.latched&&h.grab.m.hp){
   breakHold(h,'escape');startDash(h);return
  }
  if(k==='hook')bufferZ();
  if(k==='hit'){
   if((keys.hook||h.grab.touchHeld)&&!h.grab.release)orderHit(h.grab);
   else h.grab.freeBuffer=Math.min(maxHits(),(h.grab.freeBuffer||0)+1)
  }
  return
 }
 if(k==='hit'){fieldFreeInput(h);return}
 if(k==='jump'||k==='dash'){h.zQueue=[];resetFree(h)}
 if(k==='hook'&&!linkTarget()){
  if(h.grabs>=maxChain()){say('착지하면 Z 재충전',.7);return}
  const m=targetMob();
  if(m){
   grabEnemy(m)
  }else if(h.zSeen)say('착지 후 같은 적을 다시 잡아요',.65);
  return
 }
 if(h.attack)return;
 if(k==='jump'){
  if(keys.stick?.y>=.65&&canDrop(h)){
   h.ground=false;h.y+=2;h.vy=145;h.vx=0;h.buffer=h.coyote=h.land=h.releasePose=0;
   h.kickGrace=0;return
  }
  if(h.ground||h.coyote>0||h.airJump){
   if(!h.ground&&h.coyote<=0)h.airJump=false;
   if(h.dash)endDash();h.buffer=h.coyote=h.land=h.releasePose=0;h.ground=false;h.vy=-888;
   emit('heavy-landing',h.x,h.y,.47,1,1.6);globalThis.starAudio?.cue('jump')
  }else h.buffer=.115
 }
 if(k==='hook'){
  let l=linkTarget();if(!l)return;resetFree(h);
  h.dir=l.dir;h.link={...l,t:0,ox:h.x,oy:h.y};h.ground=false;h.vx=h.vy=h.dash=h.coyote=0;
  globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.64);logs.push('cross')
 }
 if(k==='dash'&&h.stock){
  startDash(h);

 }

}
function updateCamera(){
 const h=hero,px=cam.x,py=cam.y;
 if(locked){
  cam.x+=clamp((ROOM.camX-cam.x)*.066,-12,12);cam.y+=clamp((ROOM.camY-cam.y)*.066,-8,8);
  if(Math.abs(cam.x-ROOM.camX)<.25)cam.x=ROOM.camX;
  if(Math.abs(cam.y-ROOM.camY)<.25)cam.y=ROOM.camY;
  cam.base=hero.y;cam.lead=0;return
 }
 const target=h.link?205*h.link.dir:signDir()*(h.runDir?178:126);
 cam.lead+=(target-cam.lead)*(1-Math.exp(-5.5*dt));
 if(h.ground)cam.base=h.y;
 else cam.base=clamp(cam.base,h.y-86,h.y+154);
 const tx=clamp(h.x-640+cam.lead,0,WIDTH-1280);
 cam.x+=(tx-cam.x)*(1-Math.exp(-8*dt));
 cam.x=clamp(cam.x,Math.max(0,h.x-1000),Math.min(WIDTH-1280,h.x-225<0?0:h.x-225));
 const ty=clamp(cam.base-468,-58,983);
 cam.y+=(ty-cam.y)*(1-Math.exp(-7.5*dt));
 cam.y=clamp(cam.y,h.y-575,h.y-162);
 if(openT>0){cam.x=clamp(cam.x,px-12,px+12);cam.y=clamp(cam.y,py-9,py+9)}
}
function fieldStep(){
 let h=hero,d=signDir(),old=h.y,prev=h.x;
 if(restoreT){restoreT-=dt;if(restoreT<=0)spawn(true);return}
 if(gateT){gateT-=dt;if(gateT<=0){gateT=0;reset();field=false;mode='play';fade=.4;sync()}return}
 for(const k of ['land','coyote','buffer','cd'])h[k]=Math.max(0,h[k]-dt);
 updateDash(h);
 tickFree(h);
 if(h.grab)pullStep();else if(h.link?.rt)takeRide(h);else if(h.link?.sky)rideTick(h);else if(h.link){
  const a=h.link,t=Math.min(1,(a.t+=dt)/.64),f=t*t*(3-2*t);
  h.x=a.ox+(a.x-a.ox)*f;h.y=a.oy+(decks[a.to].y-a.oy)*f-201*sin(PI*t);
  if(t===1){h.link=null;h.floor=a.to;h.ground=true;landSeries(h);h.airJump=!!levels.jump;chargeDash(h);h.land=.075;emit('heavy-landing',h.x,h.y,.73,h.dir,1.5);globalThis.starAudio?.cue('land')}
 }else{
  if(h.dash){
   const n=h.dash,N=MOVE.dashTicks;
   h.vx=h.dashDir*MOVE.distance*(.4/N+.6*(2*n-1)/(N*N))/dt;h.vy=0
  }else{
   if(d)h.dir=d;
   const accel=h.ground?(d?4600:9000):d?2410:1680;
   h.vx+=clamp(stride()-h.vx,-accel*dt,accel*dt);
   h.vy=Math.min(1330,h.vy+2130*dt)
  }
  h.x=clamp(h.x+h.vx*dt,41,(underground?railEnd:WIDTH)-32);h.y+=h.vy*dt;
  if(locked){
   h.x=clamp(h.x,ROOM.left+15,ROOM.right-15);
   if(h.y<176){h.y=176;h.vy=Math.max(0,h.vy)}
  }else if(!underground&&roomLeft()&&h.x>3880&&h.y<760)h.x=3880;
  let floor=null;
  if(h.vy>=0)for(const p of (underground?railDecks:decks)){
   if(h.x>=p.x-9&&h.x<=p.x+p.w+9&&old<=p.y+.001&&h.y>=p.y&&(!floor||p.y<floor.y))floor=p
  }
  if((locked||openT>.65)&&!floor&&h.x>4160&&h.x<4300&&old<=500&&h.y>=500)floor=decks[8];
  if(floor){
   if(!h.ground&&h.vy>300){h.land=.072;emit('heavy-landing',h.x,floor.y,.64,1,1.5);globalThis.starAudio?.cue('land')}
   h.y=floor.y;h.vy=0;h.ground=true;h.floor=floor.id;h.coyote=.09;landSeries(h);h.airJump=!!levels.jump;
   if(h.buffer>0)fieldAction('jump')
  }else h.ground=false;
  if(h.ground&&!h.dash){
   const dist=Math.abs(h.x-prev)/ZOOM;h.striding=dist>.001;
   if(h.runDir)h.phase+=dist*ZOOM/(MOVE.run*.8);else h.walkPhase+=dist*ZOOM*299*.49/MOVE.walk
  }
 }
 trail.push({x:h.x,y:h.y-89*ZOOM,dash:h.dash?h.dashDir:0});if(trail.length>22)trail.shift();
 if(underground){stepBari();return}
 if(h.ground&&h.floor===8&&h.x>=3635&&roomLeft())lockRoom();
 updateEnemies();
 if(h.dash&&--h.dash===0)endDash();
 if(drill){
  if(!roomLeft()&&openT<.64){mode='drillDone';clearMovement();sync()}
  if(h.y>850&&!restoreT){restoreT=.25;globalThis.starAudio?.cue('down')}
  updateCamera();fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);return
 }
 if(h.ground){
  if(visits.at(-1)!==h.floor)visits.push(h.floor);
  points.forEach(([x,id],i)=>{
   if(i>checkpoint&&id===h.floor&&h.x>=x-95&&!(i>=3&&roomLeft())){
    checkpoint=i;writeSave();globalThis.starAudio?.cue('ok');say(saveOK?'체크포인트 저장':'체크포인트 도착',1.15)
   }
  });
  if(h.floor===11&&!roomLeft()&&h.x>=6280){gateT=.36;clearMovement()}
 }
 shards.forEach(([x,y],i)=>{
  if(!(found&(1<<i))&&Math.hypot(h.x-x,h.y-53-y)<53){
   found|=1<<i;writeSave();globalThis.starAudio?.cue('pick');emit('hit-spark',x,y,.78,1,1.35)
  }
 });
 if(h.y>Math.min(1600,decks[h.floor].y+423)&&!h.link&&!h.grab){
  if(!restoreT)globalThis.starAudio?.cue('down');restoreT=.31;clearMovement();return
 }
 updateCamera();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames)
}

// A compact combat layer for the existing Starline field. Positions are lens / mic centres.
const spawns=[
 ['cam',807,1292,0],['mic',1293,1310,1],
 ['cam',3672,905,4],
 ['cam',3904,333,8],['mic',4052,460,8],['cam',4219,240,8],
 ['cam',4396,341,9],['mic',4545,430,9]
];
const ROOM={left:3625,right:4610,camX:3480,camY:-30,mask:248};
let foes=[],cleared=0,locked=false,roomHeat=0,openT=0,burst=[],combatLog=[],finishFlash=0;
const roomLeft=()=>foes.filter(m=>m.room&&m.hp>0).length;
function resetFoes(){
 foes=spawns.map(([kind,x,y,floor],id)=>({
  kind,x,baseY:y,y,floor,id,room:id>=3,hp:(cleared>>id)&1?0:kind==='mic'?23:13,
  delay:.88+(id%4)*.33,warn:0,angle:0,blink:0
 }));
 locked=checkpoint===3&&roomLeft()>0;roomHeat=openT=finishFlash=0;burst=[];combatLog=[];
 Object.assign(hero,{grab:null,airJump:!!levels.jump,releasePose:0,zQueue:[],zSeen:0,beat:0,beatTime:0,move:1});
}
function available(m){
 if(!m.hp||(hero.link&&!hero.link.rt)||restoreT||gateT)return false;
 if(underground)return railActive(m);
 if(m.room)return locked;
 if(locked)return false;
 return m.id===2?hero.floor===3||hero.floor===4||hero.floor===5:hero.floor<=2
}
function targetMob(aim=signDir()){
 if(hero.grabs>=maxChain()||hero.grab||hero.link||linkTarget())return null;
 let best=null,score=Infinity,d=aim||hero.dir;
 for(const m of foes){
  if(!available(m)||(underground&&railProtected(m))||(hero.zSeen&(1<<m.id)))continue;
  const dx=m.x-hero.x,dy=m.y-hero.y+54,dist=Math.hypot(dx,dy),sx=m.x-cam.x,sy=m.y-cam.y;
  if(dist>495*reachFactor()||sx<25||sx>1255||sy<92||sy>587)continue;
  const weight=keys.stick?stickDistance(dx,dy):underground&&rail.take&&aim?takeDistance(m.x,m.y,aim):dist+(dx*d<-26?(aim?1100:300):0)+Math.abs(dy)*.16;
  if(weight<score){best=m;score=weight}
 }
 return best
}
// Chapter 2 strikers keep their own aim and reload while taking damage.
function mobileGunner(m){
 return underground&&(m.kind==='cam'||m.kind==='mic')
}
function breakHold(h,why){
 const g=h.grab,m=g.m;
 if(g.landed||g.stage>1)h.zSeen|=1<<m.id;
 h.grab=null;h.zQueue=[];resetFree(h);h.releasePose=h.beatTime=0;
 h.floor=m.floor;h.ground=false;h.vx=0;h.vy=-150;
 // A low microphone may have lifted the kick pivot just below its deck.
 h.y=Math.min(h.y,railDecks[m.floor].y);
 combatLog.push([why,m.id,g.stage])
}
function grabEnemy(m){
 const h=hero,dir=sg(m.x-h.x)||h.dir;
 if(h.grabs>=maxChain()||!m.hp||(h.zSeen&(1<<m.id)))return;
 h.grabs++;h.pendingDash=0;resetFree(h);
 h.grab={m,stage:0,requested:0,clock:0,ox:h.x,oy:h.y,dir,t:0,latched:false,release:false,
  travel:clamp(Math.hypot(m.x-h.x,m.y-h.y+54)/2120,.075,.22)};
 h.dash=h.coyote=h.buffer=h.vx=h.vy=h.land=h.releasePose=0;
 h.dir=dir;h.ground=false;h.attack=null;if(!mobileGunner(m))m.warn=0;
 globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('hook',.35);combatLog.push(['grab',m.id,age.toFixed(2)])
}
function releaseEnemy(){
 const g=hero.grab;
 if(!g)return;
 if(g.latched&&!g.requested)finishGrab();else g.release=true
}
function breakMob(m,method,move=1,customFX=false){
 if(!m.hp)return;
 if(!customFX&&method!=='volley')strikeGlow(1,m.x,m.y,hero.dir,method==='rebound'?1.17:1,method!=='jab');
 const dmg=attackValue(method==='jab'?13:method==='kick'?23:method==='volley'?beats[move].damage:method==='star'?38:28);
 m.hp=Math.max(0,m.hp-dmg);
 if(m.hp){
  m.blink=.18;
  if(mobileGunner(m)){
   if(!m.warn&&!m.reloading)m.delay=Math.min(m.delay,.10)
  }else{m.delay=.83;m.warn=0}
  hold=.033;
  if(method==='rebound')hero.ifr=Math.max(hero.ifr,.23);
  return
 }
 if(underground)rail.mask|=1<<m.id;else if(!drill)cleared|=1<<m.id;
 if(chain<=0)combo=0;
 combo++;chain=1.58;shake=4;hold=.045;finishFlash=.135;
 const h=hero;h.airJump=true;chargeDash(h);h.ifr=Math.max(h.ifr,.23);

 for(let j=0;j<14;j++){
  const a=j*2.4+age,v=125+(j*137)%275;
  burst.push({x:m.x,y:m.y,vx:cos(a)*v,vy:sin(a)*v-120,life:.35+j*.014,j})
 }
 if(underground&&m.kind==='relay'&&(rail.take||passed(11))){
  foes[11].veilBreak=time;globalThis.starAudio?.cue('veilOff')
 }else globalThis.starAudio?.cue(({relay:'relay',ram:'crash',cam:'lensBreak',mic:'ampBreak'})[m.kind]||'break');
 combatLog.push([method,m.id,combo,age.toFixed(2)]);
 if(locked&&!roomLeft()){
  locked=drill;openT=1.45;hold=.106;shots=[];shake=7;globalThis.starAudio?.cue('open');
  combatLog.push(['open',age.toFixed(2)])
 }
 if(underground)storeBari();else if(!drill)writeSave()
}
function finishGrab(){
 const h=hero,g=h.grab,m=g.m;
 h.grab=null;h.zSeen|=1<<m.id;
 if(!g.stage)breakMob(m,'rebound');
 combatLog.push(['zHit',m.id,g.stage,m.hp]);
 h.dir=signDir()||g.dir;h.releasePose=g.stage?0:.158;h.ground=false;
 h.vx=signDir()*(h.runDir?365:209);h.vy=underground&&!rail.take&&m.id===4&&!g.stage?-866:locked&&h.y<343?-385:-557;
 h.floor=m.floor;h.cd=0;h.coyote=0;h.afterRelease=true;h.freeBuffer=g.freeBuffer||0
}
function pullStep(){
 const h=hero,g=h.grab,m=g.m;g.t+=dt;
 const t=Math.min(1,g.t/g.travel),f=1-(1-t)**1.55;
 h.x=g.ox+(m.x-g.dir*39-g.ox)*f;h.y=g.oy+(m.y+35-g.oy)*f-31*sin(t*PI);
 if(t===1){
  if(!g.latched){g.latched=true;globalThis.starAudio?.cue('latch');if(!g.release&&(keys.hook||g.touchHeld))strikeGlow(0,m.x,m.y,g.dir)}
  if(g.requested){volleyTick(h,g);return}
  if(g.release||!g.touchHeld&&(!keys.hook||g.t>=g.travel+.58))finishGrab()
 }
}
function fieldDamage(p){
 const h=hero;
 if(h.ifr>0||h.dash||restoreT||gateT)return;
 // Transit stays protected. A stationary mobile hold cannot grant immunity.
 if(h.link){
  if(!h.link.touchHeld||!h.link.hang)return;
  h.link=null;h.vy=80
 }
 if(h.grab){
  if(!underground||!h.grab.latched)return;
  breakHold(h,'interrupted')
 }
 h.zQueue=[];resetFree(h);h.hp--;h.ifr=1.19;h.hurt=.19;h.attack=null;h.releasePose=0;combo=chain=0;
 shake=5;hold=.045;globalThis.starAudio?.cue(h.hp<=0?'down':'hurt');emit('zap-hit',h.x,h.y-51,1.03);combatLog.push(['hurt',p.id]);
 if(!h.hp){restoreT=.31;clearMovement()}
}
function lockRoom(){
 if(locked||!roomLeft())return;
 locked=true;checkpoint=3;writeSave();roomHeat=0;noticeT=0;shots=[];
 globalThis.starAudio?.cue('alert');combatLog.push(['lock',age.toFixed(2)])
}
function updateEnemies(){
 const h=hero;
 for(const k of ['hurt','ifr','releasePose'])h[k]=Math.max(0,h[k]-dt);
 openT=Math.max(0,openT-dt);finishFlash=Math.max(0,finishFlash-dt);
 burst=burst.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*825;return (p.life-=dt)>0});
 if(locked)roomHeat+=dt;
 if(h.beatTime>0)h.beatTime=Math.max(0,h.beatTime-dt);
 if(h.zQueue.length&&!h.grab&&!h.hurt&&!h.link&&h.releasePose<.055){
  const m=targetMob(h.zQueue.shift());
  if(m){grabEnemy(m);h.grab.release=true}else h.zQueue=[]
 }
 for(const m of foes){
  if(!m.hp)continue;
  if(m.flash)m.flash=Math.max(0,m.flash-dt);
  m.blink=Math.max(0,m.blink-dt);
  if(m.kind==='cam'&&h.grab?.m!==m)m.y=m.baseY+sin(age*3.3+m.id)*13;
  if(!available(m)||(h.grab?.m===m&&!mobileGunner(m))||(underground&&railProtected(m)))continue;
  const dx=h.x-m.x,dy=h.y-53-m.y,ds=Math.hypot(dx,dy);
  if(h.attack&&freeContact(h.attack)&&Math.abs(dy)<75&&dx*h.dir<=24&&-dx*h.dir<113){
   const a=h.attack;a.hit=true;
   breakMob(m,a.stage>1?'volley':a.kick?'kick':'jab',a.stage,!!levels.volley);
   if(levels.volley)freeImpact(h,a,m.x,m.y);
   combatLog.push(['freeHit',a.style,a.stage,m.id,m.hp]);
   if(!m.hp||!mobileGunner(m))continue
  }
  if(m.kind==="ram"||m.kind==="relay")continue;
  if((m.id===0&&h.x<365)||ds>640||m.x-cam.x<0||m.x-cam.x>1280||m.y-cam.y<70||m.y-cam.y>590){m.warn=0;continue}
  if(m.warn>0){
   m.warn=Math.max(0,m.warn-dt);
   if(m.warn>.29)m.angle=Math.atan2(dy,dx);
   if(!m.warn){
    const sonic=m.kind==='mic',v=sonic?316:486;
    for(const a of (sonic?[-.19,0,.19]:[0])){
     shots.push({id:m.id,x:m.x,y:m.y,vx:cos(m.angle+a)*v,vy:sin(m.angle+a)*v,life:1.68,sonic})
    }
    if(mobileGunner(m)){
     combatLog.push(['returnFire',m.id,age,h.grab?.m===m,m.hp]);
     m.reloading=true;m.flash=.14;m.delay=sonic?1.76:1.48
    }else m.delay=sonic?2.55:2.15;globalThis.starAudio?.cue(sonic?'mic':'lens')
   }
  }else if((m.delay-=dt)<=0&&foes.filter(q=>q.hp&&q.warn>0).length<(underground&&rail.take?takeAimLimit():2)){
   if(mobileGunner(m)){
    m.reloading=false;combatLog.push(['aim',m.id,age])
   }
   m.warn=.77;m.angle=Math.atan2(dy,dx);globalThis.starAudio?.cue('alert')
  }
 }
 shots=shots.filter(p=>{
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(Math.abs(p.x-h.x)<24&&Math.abs(p.y-h.y+54)<44){fieldDamage(p);return false}
  return (p.life-=dt)>0
 })
}

// Original broadcast equipment. Dark outlines, colored reflectors and a bright eye.
function capsule(x,y,w,h,fill,r=5){
 rect(x-2,y-2,w+4,h+4,'#10132f',r+2);rect(x,y,w,h,fill,r)
}
// Sprite source rectangle, world width and local anchor. Centre the camera lens
// and the microphone eye on their attack pivots. The ram faces its locked path.
const villainCells={
 cam:{src:[4,157,625,341],width:100,anchor:[.365,.682]},
 mic:{src:[735,58,412,509],width:63,anchor:[.40,.445]},
 relay:{src:[75,685,481,471],width:84,anchor:[.50,.56]},
 ram:{src:[596,708,658,480],width:146,anchor:[.50,.5]}
};
function villainSprite(m){
 const {src,width:w,anchor:[ax,ay]}=villainCells[m.kind],h=w*src[3]/src[2];
 const ram=m.kind==='ram',relay=m.kind==='relay',camUnit=m.kind==='cam';
 let y=-h*ay;
 if(ram)y=520-m.y-h;
 else if(m.kind==='mic')y=(underground?railDecks:decks)[m.floor].y-m.y-h;
 if(camUnit)c.rotate(.065*sin(time*3.4+m.id));
 if(relay){c.translate(0,2*sin(time*3+m.id));glow(0,0,57,'71,218,255',.43)}
 if(ram&&m.state==='tell')c.translate(sin(time*74)*1.3,0);
 c.drawImage(art.villains,...src,-w*ax,y,w,h);
 if(camUnit||m.kind==='mic'){
  const x=camUnit?-5:-4,v=camUnit?1:y+h*.43;
  glow(x,v,m.warn?25:12,m.warn?'255,215,85':camUnit?'255,39,137':'255,121,45',m.warn?.78:.28);
  if(m.warn)glow(x,v,9,'255,247,196',.8)
 }else if(ram){
  if(m.state==='tell'||m.state==='rush')glow(-25,y+27,35,'255,47,36',.8);
  if(m.state==='exposed'){
   glow(47,y+57,42,'71,255,224',.98);
   star(47,y+57,10+2*sin(time*13),'#e6fffa')
  }
 }
}
function reticle(m){
 const r=38+sin(7*time)*2;
 c.save();c.translate(m.x,m.y);
 for(let i=0;i<4;i++){
  c.rotate(PI/2);c.beginPath();c.moveTo(r-14,-r);c.lineTo(r,-r);c.lineTo(r,-r+14);
  c.strokeStyle='#11204f';c.lineWidth=6;c.stroke();c.strokeStyle='#6dfff1';c.lineWidth=3;c.stroke()
 }
 const x=m.armored?(m.x-cam.x<720?1:-1)*(m.kind==='ram'?94:66):0;
 const y=m.armored?-21:-r-15;
 rect(x-17,y-13,34,24,'#75ffeb',7);font('Z',x,y,16,'#0e2044',900,'center');c.restore()
}
function barrier(x,y,alpha){
 c.save();c.globalAlpha=alpha;
 rect(x-12,101,24,y-101,'#ff326226');
 for(let d of [-1,1])line(x+6*d,101,x+6*d,y,'#ff557a',2);
 for(let i=0;i<9;i++){
  let yy=102+(i*46+time*50)%(y-102);
  poly([[x-7,yy-8],[x+7,yy],[x+7,yy+7],[x-7,yy-1]],'#ffcbba')
 }
 capsule(x-18,y-15,36,18,'#863756');glow(x,y,61,'255,72,114',.68);c.restore()
}
function enemyLayer(){
 if(locked||openT>.65){
  const a=locked?1:clamp((openT-1)/.45,0,1);
  barrier(ROOM.left,500,a);barrier(ROOM.right,470,a);
  c.save();c.globalAlpha=locked?1:clamp((openT-.65)/.36,0,1);rect(4167,500,128,9,'#ff648d');rect(4167,500,128,2,'#ffe0ba');
  for(let i=0;i<9;i++)rect(4170+i*14,510,8,4,'#e83a76');c.restore()
 }
 const h=hero,g=h.grab,tgt=underground&&rail.take&&takeTarget()>=0?null:targetMob();
 for(const m of foes){
  if(!m.hp||!available(m)||m.x<cam.x-50||m.x>cam.x+1330)continue;
  if(underground)powerLink(m);
  if(m.warn){
   const f=1-m.warn/.77,x=m.x+cos(m.angle)*697,y=m.y+sin(m.angle)*697;
   c.save();c.setLineDash([10,9]);line(m.x,m.y,x,y,m.warn<.29?'#fff6bb':'#ff6b94',2);
   if(underground&&m.kind==='mic')for(const d of [-.19,.19]){
    line(m.x,m.y,m.x+cos(m.angle+d)*600,m.y+sin(m.angle+d)*600,'#ff819aab',2)
   }
   c.restore();
   line(m.x,m.y,x,y,'#ff366c3a',5+f*5);
   ring(m.x,m.y,34,'#ff527d',4,-PI/2,2*PI*f)
  }
  c.save();c.translate(m.x,m.y);const facing=m.kind==='ram'&&m.state!=='guard'?m.dir:(h.x>m.x?1:-1);c.scale(-facing,1);
  if(m.blink>.07)c.filter='brightness(2)';
  villainSprite(m);
  c.restore();if(underground&&m.id===11)relayVeil(m,true);if(m===tgt)reticle(m);
  if(underground&&m.flash>0){
   const x=m.x+cos(m.angle)*32,y=m.y+sin(m.angle)*32;
   glow(x,y,49,'255,89,105',.78);star(x,y,22*m.flash/.14,'#fff2a7')
  }
  if(m.armored){
   const x=m.x+(g?.m===m?g.dir*58:0),y=m.y-(m.kind==='ram'?82:m.kind==='relay'?73:65);
   rect(x-52,y-18,104,37,'#141436ed',10);rect(x-43,y+8,86,5,'#534465',2);
   rect(x-43,y+8,86*m.hp/m.full,5,m.blink?'#ffffff':'#ffbf68',2);
   label((m.kind==='ram'?'돌진형 ':m.kind==='relay'?'중계기 ':underground&&railProtected(m)?'보호막 ':'장갑  ')+m.hp,x,y-5,15,'#ffe5af',850,'center');
   if(underground&&m.warn>0){
    const u=clamp(1-m.warn/.77,0,1),urgent=m.warn<=.29;
    const col=urgent?'#ffdc89':'#ff91a7';
    rect(x-52,y-42,104,25,'#581833',6);
    label(urgent?'조준 고정':'반격 준비',x,y-31,14,col,900,'center');
    rect(x-48,y-21,96*u,3,col,1)
   }
   
  }
 }
 if(g){
  if(!g.stage||g.clock>=beats[g.stage].duration){
   const p=g.latched?hangPalm(g):[52.5,-160.6];
   ribbon(h.x+p[0]*h.dir*ZOOM,h.y+p[1]*ZOOM,g.m.x,g.m.y,'#89fff5')
  }
  if(g.latched&&!g.stage){
   ring(g.m.x,g.m.y,40,'#ffdf86',4,-PI/2,PI*2*clamp(1-(g.t-g.travel)/.58,0,1));
   if(!underground||!g.m.warn)badge(g.m.x,g.m.y-(g.m.armored?110:86),levels.volley?'X 연타':'X 타격','#fff9c0',98)
  }else if(!g.latched){
   const f=Math.min(1,g.t/g.travel);line(g.ox,g.oy-47,h.x,h.y-47,'#9f99ff47',14*f);
   for(let j=1;j<=4;j++){const t=j/5;star(h.x+(g.ox-h.x)*t,h.y-46+(g.oy-h.y)*t,9-j,'#bdffff')}
  }
 }
 for(const p of shots){
  glow(p.x,p.y,34,'255,39,90',.77);
  if(p.sonic){ring(p.x,p.y,10,'#ff9c90',3);ring(p.x,p.y,6,'#fff1b8',2)}
  else{line(p.x,p.y,p.x-p.vx*.052,p.y-p.vy*.052,'#ff507c',7);circ(p.x,p.y,7,'#ff396a');circ(p.x,p.y,4,'#fffbd0')}
 }
}
function sparks(){
 c.save();c.globalCompositeOperation='lighter';
 for(const p of burst){
  const k=clamp(p.life*2.32,0,1);
  sparkFiber(p.x,p.y,p.vx*.041,p.vy*.041,1.05+p.j%4*.3,p.j%2?'ice':'peach',.9*k)
 }
 c.restore()
}
function encounterHud(){
 for(let i=0;i<maxHealth();i++)rect(207+i*20,34,17,9,i<hero.hp?'#69fcdc':'#40446c',3);
 if(locked){
  rect(380,17,478,65,'#101334',20);
  heavy(drill?'ARMOR':'ON AIR',411,50,23,'#ff83a6');font('남은 장비  '+roomLeft()+(drill?' / 3':' / 5'),674,50,21,'white',800,'center');
  for(let i=0;i<(drill?3:5);i++)rect((drill?610:570)+i*43,69,39,3,i<roomLeft()?'#ff85ab':'#495073')
 }else if(openT>0)badge(640,104,'전투 완료   ·   출구 개방','#8fffe4',274);
 if(chain>0&&combo>1){heavy(combo+' HIT',37,128,32,'#fff19e');rect(38,150,140*chain/1.58,3,'#ffbd80')}
 if(hero.beatTime>0){
  const x=37,y=chain>0&&combo>1?172:110,f=hero.beatTime/.66;
  const col=beats[hero.beat].color;
  rect(x,y,203,45,'#101331ed',12);
  label(hero.beat+'타   '+hero.beatCaption,x+13,y+20,18,col,850);
  rect(x+12,y+35,179*f,3,col,2)
 }
 if(finishFlash>0)rect(0,0,1280,620,'rgba(158,242,255,'+finishFlash*.64+')')
}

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

// The Seoul panorama, a distant housing row and the foreground rail move independently.
function cityView(){
 const sx=cam.x/5375,sy=(cam.y+58)/1041;
 c.drawImage(art.city,-234*sx,-145*sy,1550,872);
 rect(0,0,1280,720,grad(0,0,0,670,'#070f3882','#26255410','#29206330','#120d39c5'));
 for(let i=0;i<52;i++){
  let x=(i*679+3130-cam.x*.096)%1350,y=38+i*191%281-cam.y*.053;
  if(i%7===0)star(x,y,2.5+sin(i+time*2),'#ffedd3');else circ(x,y,.94,'#fff4e6ba')
 }
 const u=cam.x*.32;
 for(let j=Math.floor(u/135);j<=(u+1320)/135;j++){
  let x=j*135-u,y=566-(j*79%117)-cam.y*.064;
  rect(x,y,133,460,grad(x,y,x,y+310,'#363665','#191e48','#101434'));rect(x,y,133,3,'#84709d');
  rect(x+16,y-9,59,9,'#373764');rect(x+36,y-26,3,21,'#3b3960');
  if(j%3===1){rect(x+78,y-62,2,62,'#28264c');circ(x+79,y-63,2,'#ff8b98');glow(x+79,y-63,16,'255,65,107',.5)}
  for(let k=0;k<100;k++){
   let a=x+7+(k%8)*15,b=y+13+Math.floor(k/8)*17;
   rect(a,b,9,8,(k*29+j*13)%19<4?['#ffbda38c','#c8ceff99','#ffdc988a'][k%3]:'#20254c')
  }
 }
}
function lamp(x,y,d=1){
 c.save();c.translate(x,y);c.scale(d,1);
 rect(-5,-222,10,222,'#151a3c');rect(-3,-222,2,222,'#887eac');
 rect(-10,-39,20,39,'#202243');line(0,-195,40,-235,'#21223c',7);rect(38,-238,60,7,'#111a39');rect(46,-232,50,5,'#ffecbd',2);
 glow(72,-226,90,'255,184,103',.55);
 poly([[46,-227],[96,-227],[163,-4],[-31,-4]],grad(0,-227,0,0,'#ffdc9a29','#ffcd8600'));c.restore()
}
function cone(x,y){
 poly([[x-12,y],[x-3,y-38],[x+3,y-38],[x+12,y]],'#ff7854');rect(x-6,y-24,12,6,'#ffe8c9');rect(x-10,y-11,20,6,'#fff3e3');rect(x-16,y-4,32,5,'#2b214a',2)
}
function vehicle(x,y){
 c.save();c.translate(x,y);
 rect(58,-84,45,13,'#ffe48e',3);font('연 수',80,-77,10,'#3f2647',900,'center');
 poly([[0,-13],[5,-46],[30,-50],[52,-75],[108,-75],[141,-47],[174,-40],[184,-29],[184,-9],[5,-9]],'#fc9956');
 poly([[38,-48],[56,-70],[77,-70],[77,-48]],'#353966');
 poly([[82,-48],[82,-70],[105,-70],[132,-48]],'#323656');
 rect(5,-43,151,25,'#ffbd65',4);rect(73,-37,19,3,'#8f573f',2);
 rect(165,-37,16,8,'#fff6c8',3);rect(2,-40,9,12,'#ff476a',2);
 for(let i of [33,146]){circ(i,-14,18,'#141730');circ(i,-14,10,'#807b9a');circ(i,-14,6,'#272444')}
 glow(181,-34,37,'255,206,117',.4);c.restore()
}
function board(x,y,title,sub,w=235){
 for(let a of [x+16,x+w-18])rect(a,y-154,6,154,'#171939');
 rect(x,y-183,w,92,'#131535',7);rect(x+3,y-180,w-6,86,'#706597',6);rect(x+5,y-178,w-10,82,'#17234b',5);
 heavy(sub,x+w/2,y-155,15,'#64fae6','center');font(title,x+w/2,y-122,27,'#fff9da',900,'center');
 rect(x+21,y-92,w-42,3,'#fda28e');glow(x+w/2,y-123,100,'254,147,180',.1)
}
function mark(x,y,d,up=0){
 c.save();c.translate(x,y);c.scale(d,1);c.rotate(-up);
 for(let i=0;i<3;i++){
  let xx=i*19;poly([[xx,-11],[xx+9,-11],[xx+20,0],[xx+9,11],[xx,11],[xx+11,0]],'rgba(255,233,147,'+(.68+.32*sin(time*5-i))+')')
 }c.restore()
}
function pad(p){
 let {x,y,w,kind:k,id}=p;
 if(x+w<cam.x-80||x>cam.x+1350||y<cam.y-490||y>cam.y+960)return;
 const bridge=k==='bridge',park=k==='park',road=k==='road',rail=road||k==='roof';
 if(rail){
  for(let a=x+12;a<x+w;a+=92){rect(a,y-57,5,57,'#1f234a');rect(a,y-58,6,7,'#ffc399')}
  for(let yy of [y-53,y-24]){rect(x,yy,w,5,'#171d41');rect(x,yy,w,1.5,'#bb8fa9')}
 }
 if(bridge){
  for(let a=x+8;a<x+w-45;a+=53){line(a,y-5,a+48,y-46,'#302b55',5);line(a,y-46,a+48,y-5,'#302b55',5)}
  rect(x,y-46,w,5,'#393053');rect(x,y-46,w,2,'#ffae77')
 }
 if(id===0){board(27,y,'야간 운전연수','STARLINE   /   01',205);vehicle(428,y-3);lamp(636,y);[362,664,695,827].forEach(a=>cone(a,y));mark(744,y-102,1,.5)}
 if(id===1){mark(1402,y-81,1,.5);cone(1070,y)}
 if(id===2){lamp(1660,y);board(1870,y,'한강 고가교','RIVER   /   02',193);mark(2103,y-94,1,.28)}
 if(id===3){mark(3250,y-112,1,.62)}
 if(id===4){mark(3580,y-112,-1,.68)}
 if(id===5){mark(3265,y-105,-1,.69)}
 if(id===6){mark(3000,y-123,1,.63);star(2840,y-85,12,'#ffa9e7')}
 if(id===7){mark(3380,y-96,1,.64)}
 if(id===8){lamp(3880,y);mark(4050,y-90,1,.39);cone(4116,y)}
 if(id===9)mark(4540,y-63,1);
 if(id===10){lamp(4800,y);mark(5110,y-90,1,.39)}
 if(id===11){
  board(6315,y,'방송국 옥상','ON AIR   /   FOCUS',224);
  rect(6270,y-211,9,211,'#ff748f');glow(6274,y-134,127,'255,50,123',.5);mark(6140,y-88,1)
 }
 const accent=k==='bonus'?'#ff99da':park?'#afacff':bridge?'#ffc486':'#73faff';
 if(!park&&k!=='bonus'){
  const depth=bridge?118:388;
  for(let a=x+35;a<x+w-80;a+=198){
   rect(a,y+26,40,depth,'#191b3f');rect(a+3,y+28,5,depth,'#48446b');
   line(a+20,y+109,a+111,y+36,'#181d42',14);line(a+24,y+104,a+113,y+32,'#434366',3)
  }
 }
 rect(x,y,w,park?36:49,'#0b102c',5);rect(x+1,y+6,w-2,9,'#5e5682');
 rect(x,y,w,5,accent,2);rect(x+1,y+1,w-2,2,'#fff9e6');
 for(let a=x+11;a<x+w-27;a+=49)rect(a,y+9,24,3,'#ada9c6');
 for(let a=x+25;a<x+w-16;a+=87){rect(a,y+22,54,6,'#242b51');circ(a-9,y+25,2,'#837f9a')}
 for(let a of [x+3,x+w-45]){
  rect(a,y+5,42,26,'#242342');
  for(let b=0;b<3;b++)poly([[a+1+12*b,y+27],[a+9+12*b,y+12],[a+16+12*b,y+12],[a+8+12*b,y+27]],accent)
  glow(a+22,y+3,38,'117,202,255',.21)
 }
 if(park){rect(x+w/2-42,y+11,84,24,'#4c4880',3);heavy('P  /  0'+(id-2),x+w/2,y+24,15,'#fbf6ff','center')}
}
function parking(){
 for(let x of [2830,3480,3790]){
  rect(x,367,35,990,'#161a3abb');rect(x+4,367,4,990,'#8880b369');
  for(let y=400;y<1340;y+=152){rect(x-7,y,49,14,'#3d375b');rect(x-2,y,39,3,'#fcab86')}
 }
 for(let j=0;j<4;j++){
  let y=420+j*196;
  rect(2750,y,1160,15,'#171937ab');line(2834,y+10,3030,y+194,'#2a25549c',13);
  line(3483,y+8,3300,y+194,'#2a25549c',13)
 }
 rect(3896,647,93,230,'#201a48',7);rect(3901,652,83,220,'#665693',5);rect(3903,654,79,216,'#202048',5);
 heavy('P',3942,697,57,'#abaeff','center');
 for(let i=0;i<3;i++)font('주차장'[i],3943,756+41*i,29,'#ffe8b6',900,'center');
 glow(3942,699,108,'129,111,255',.31)
}
function checkpointFlag(x,y,active){
 rect(x-3,y-108,6,108,'#202a50');rect(x-2,y-106,2,105,'#c4dbfd');
 let col=active?'#61fce4':'#fbf5db';
 poly([[x,y-108],[x+53,y-108],[x+39,y-91],[x+53,y-74],[x,y-74]],col);
 star(x+19,y-91,11,'#1d254b',5);glow(x,y-78,59,'66,254,234',active?.38:.1)
}
function world(){
 cityView();c.save();c.translate(-cam.x+sin(time*141)*shake,-cam.y+cos(time*153)*shake*.54);parking();
 for(const p of decks)pad(p);
 if(!drill)points.forEach(([x,id],i)=>{if(i)checkpointFlag(x-60,decks[id].y,i<=checkpoint)});
 if(!drill)shards.forEach(([x,y],i)=>{
  if(found&(1<<i))return;
  let v=y+5*sin(time*3+i);glow(x,v,42,'255,92,193',.7);
  poly([[x,v-18],[x+12,v],[x,v+18],[x-12,v]],'#ffa0e6');
  poly([[x,v-16],[x+8,v],[x,v+12],[x-8,v]],'#da4fb9');star(x,v,10,'#fff3fa')
 });
 let target=linkTarget();
 for(const l of links){
  let lx=hookX(l);
  if(lx<cam.x-70||lx>cam.x+1350||l.y<cam.y-100||l.y>cam.y+650)continue;
  if(hero.link?hero.link.to!==l.to:(hero.x<(l.start+l.x)/2?l.dir<0:l.dir>0))continue;
  const active=target===l||hero.link?.to===l.to;
  gate(lx,l.y,active,false);
  if(active&&!hero.link){
   c.save();c.setLineDash([4,13]);line(hero.x,hero.y-69,lx,l.y,'#b1fffc90',2);c.restore()
  }
 }
 novaBehind();enemyLayer();player();effects();sparks();c.restore();
 // Near-camera guard rail. Kept below the field of play.
 const shift=-(cam.x*1.36%242);
 for(let x=shift;x<1390;x+=242){
  rect(x,604,236,8,'#0a0f28');rect(x+6,585,14,53,'#111638');rect(x+6,585,14,3,'#f49d96')
 }
 rect(0,586,1280,42,grad(0,586,0,627,'#080e2600','#080f29ca'))
}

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

// 표정은 선택 키 다음 슬롯에 둔다. 대사를 옮길 때도 해당 컷이 따라간다.
const moods=['shock','sad','laugh','angry','dry','neutral'];
function act(mood,row){row[4]=mood;return row}
// 게임용 창작 대사. key는 대화 중 선택지가 붙는 위치다.
const questions={
 seat:['선민 삼촌, 짧게 부탁해요','영우 삼촌, 세 글자만요'],
 guest:['멤버들 데리러 갈래요','두 삼촌부터 태울래요'],
 review:['별 다섯 개 드릴게요','재수강할게요']
};
const coach=()=>seat?'영우':'선민',backseat=()=>seat?'선민':'영우';
const lead=()=>seat?'y':'s',quiet=()=>seat?'s':'y';
const prologue=[
 act('neutral',['s','영우야. 오늘은 네가 뒤에 타.','운전 가르칠 땐 한 사람만 말해야 돼.']),
 act('dry',['y','형, 지난번에 뒤에 앉아서 뭐 했어?']),
 act('dry',['s','나 한마디도 안 했어.']),
 act('angry',['y','내 양쪽 어깨를 잡고 좌회전을 했잖아.']),
 act('laugh',['w','삼촌들, 저 왔어요!','제 어깨는 핸들 아니에요.']),
 act('dry',['s','…손은 주머니에 넣을게.','원이야, 면허 준비는 어디까지 했어?']),
 act('dry',['w','사진이요.']),
 act('shock',['y','아, 사진까지 찍었어?']),
 act('neutral',['w','어느 쪽 얼굴이 잘 나오는지 골랐어요.']),
 act('dry',['s','…어느 쪽인데?']),
 act('laugh',['w','왼쪽이요. 그래서 운전석이 맘에 들어요.']),
 act('laugh',['y','형, 오늘 진도 많이 나갔다.','벌써 운전석 위치 알아.']),
 act('neutral',['w','근데 조수석은 하나잖아요.','두 분 중에 누가 앉으세요?']),
 act('neutral',['s','내가 얘한테 양보했어.']),
 act('neutral',['y','나도 형한테 양보했어.']),
 act('dry',['w','그럼 면접 볼게요. 제가 주차하고 있어요.','뒤에 벽이 있어요. 뭐라고 하실 거예요?']),
 act('neutral',['s','원이야. 일단 놀라지 말고 내 말을','차분하게 끝까지 한번 들어 보…']),
 act('dry',['w','쾅.']),
 act('neutral',['y','나 세 글자면 돼.']),
 act('neutral',['w','뭔데요?']),
 act('shock',['y','어어어!']),
 act('dry',['w','…합격자를 발표하겠습니다.','','seat'])
];
const interviews=[
 [act('neutral',['s','감사합니다. 짧게 하겠습니다.','우선 이 자리를 빌려서…']),act('dry',['w','쾅.']),act('laugh',['y','형, 면접에서 벽을 두 번 박았어.'])],
 [act('laugh',['y','고마워!']),act('laugh',['w','진짜 세 글자네.']),act('dry',['s','넌 나중에 안 되는 일 있으면','글자 수부터 줄여 봐라.'])]
];
function afterSeat(){return [...interviews[seat],
 act('dry',['w',backseat()+' 삼촌은 뒷자리요.','제가 부탁할 때까지 아무 말도 안 하기.']),
 act('sad',[quiet(),'…']),
 act('neutral',['w','왜 벌써 서운해 보이지?']),
 act('neutral',[lead(),'자, 차 키 받아. 면허 따면','제일 먼저 누구 태워 줄 거야?']),
 act('neutral',['w','제 첫 번째 손님은요…','','guest'])]}
const branches=[
 [act('neutral',['w','멤버들이요. 맨날 저 데리러 와 주니까','이번엔 제가 앞에서 기다리고 싶어요.']),act('sad',['y','다섯 명이면 꽉 차네. 형, 우린 버스 타자.']),act('dry',['s','아니, 나 방금 정류장 봐 놨어.'])],
 [act('neutral',['w','두 삼촌이요. 대신 저 혼자 주차할 거예요.']),act('shock',['s','우리가 뭐 참견이라도 할까 봐?']),act('laugh',['w','아뇨. 내리셔서 벽 좀 잡아 주세요.'])]
];
const lesson=[
 act('neutral',['y','첫 수업은 멈추기야.','노란 선 안까지 걸어가서 멈춰 봐.']),
 act('shock',['w','저 오늘 운동화 신고 오라고 하신 게…']),
 act('sad',['s','응. 기름값이 많이 올랐어.'])
];
function stolen(){return [
 didPass?act('shock',['w','지나쳤다가 다시 왔어요.','후진도 배운 걸로 해 주시면 안 돼요?']):act('neutral',['w','저 한 번에 섰어요!','근데 저 카메라는 왜 안 멈춰요?']),
 ['f','첫 번째 승객을 인식했습니다.','목적지 설정 완료. 방송국 옥상.'],
 act('angry',['y','야, 그거 손님 아니야!','원이야, 네 별 열쇠고리가 끈에 걸렸어!']),
 act('shock',['w','삼촌. 방금 차 키까지 가져갔는데요?']),
 act('neutral',['s','예비 키 있어! 우린 차로 뒤따라갈게.']),
 act('sad',[quiet(),'…']),
 act('neutral',['w',backseat()+' 삼촌, 지금은 말씀하셔도 돼요.']),
 act('neutral',[quiet(),'저 앞에 미니 캠, Z로 잡았다가 놔!','발로 차고 튀면 다음 발판까지 갈 수 있어!']),
 act('dry',['w','평소엔 카메라가 저를 따라다니는데.','뭔가 기분이 이상하네.'])
]}
function inGarage(){return [
 act('shock',['w','삼촌! 여기요!','차단기가 안 올라가요.']),
 act('neutral',['s','잠깐, 정산기에 뭐라 써 있냐?']),
 act('dry',['w','“앞차의 신호를 순서대로 입력하세요.”','…앞차가 우리 차잖아요.']),
 act('shock',['y','여기 우리 셋 말고 누가 또 있어?']),
 ['f','동승자 음성 과다.','이 구역에서는 방향지시등만 사용하십시오.'],
 act('shock',['w','저 카메라 우리 차에 언제부터 있었어요?']),
 act('dry',[quiet(),'…']),
 act('laugh',['w','아, '+backseat()+' 삼촌.','지금 되게 유리하시겠다.']),
 act('neutral',[lead(),'우리가 깜빡이로 알려 줄게.','왼쪽, 오른쪽, 양쪽 다 켜지면 비상등!']),
 act('neutral',['w','알겠어요. 근데 지금 양쪽이 켜진 건요?']),
 act('dry',['s','그건 영우가 방금 커피 놓다가 눌렀어.'])
]}
function afterSignal(){return [
 mistakes?act('sad',['w','삼촌, 저 중간에 한 번 헷갈렸어요.','왼쪽이 우리 왼쪽이에요, 차 왼쪽이에요?']):act('laugh',['w','한 번도 안 틀렸죠?','봐요. 저 운전 감각 있나 봐요.']),
 mistakes?act('dry',['s','…우리 다 같은 쪽 보고 있어, 원이야.']):act('sad',['y','너 오기 전에 우리 여기서','주차 요금 한 번 더 냈어.']),
 ['f','차단기를 엽니다.','미납 주차 요금이 있습니다.'],
 act('shock',['s','영우야, 창문 좀 내려 봐.','카드가 안 닿는데?']),
 act('dry',['y','형. 이거 창문 다 내린 거야.']),
 act('neutral',['w','삼촌, 제가 내려서 긁어 드릴까요?']),
 act('dry',['s','아니야. 혼자 할 수 있어.']),
 act('laugh',['w','그럼 저 먼저 올라갈게요.','…팔 안 빠지게 조심하세요.'])
]}
const rooftop=[
 ['f','목적지에 도착했습니다.','승객이 내리지 않았습니다. 경로를 반복합니다.'],
 act('shock',['w','제 열쇠고리한테… 내리라고요?']),
 act('neutral',['y','원이야! 거기서 별에 Z로 매달려!']),
 act('angry',['s','그다음 X로 카메라를 차!']),
 act('angry',['w','잠깐만요. 하나씩 말해 주세요.','제가 뽑은 조수석 선생님부터요.'])
];
function bossLines(){return [...rooftop,...(seat?
 [act('neutral',['y','별! 잡! 아!']),act('shock',['w','잡고 나선요?']),act('angry',['y','발! 로! 차!'])]:
 [act('neutral',['s','일단 놀라지 말고 내 말을…']),act('dry',['w','쾅?']),act('angry',['s','…Z 잡고 X!'])]),
 act('dry',['w','좋아요. 쟤한테도 오늘 배운 거','딱 하나만 가르쳐 줄게요. 멈추기!'])]}
function epilogue(){return [
 ['f','운행을 종료합니다.','분실물 한 건을 돌려드립니다.'],
 act('shock',['w','찾았다! …어? 별 뒷면에 뭐가 찍혔어요.']),
 act('sad',['y','잠깐만. 우리 둘 다 뛰어왔어.']),
 act('shock',['w','차는요?']),
 act('sad',['s','아까 카드 긁으려고 차에서 잠깐 내렸는데…']),
 act('dry',['y','그때 형이 문을 잠갔어. 예비 키는 안에 있고.']),
 act('dry',['w','그래서 저한테 자꾸 빨리 찾으라고…']),
 branch?act('neutral',['w','약속대로 두 분 먼저 태워 드릴게요.','근데 이번엔 제가 키 가지고 있을게요.']):act('neutral',['w','멤버들 데리러 가기 전에 두 분부터 모실게요.','정류장까지는 걸어가기 멀잖아요.']),
 act('neutral',['y','진짜? 어디까지 가는데?']),
 act('laugh',['w','저기 노란 선까지요.','오늘은 거기까지 배웠잖아요.']),
 act('neutral',['s','그럼 가기 전에 수강 후기 하나만 부탁해.','솔직하게. 나 마음 안 상해.']),
 act('dry',['w','그럼 진짜 솔직하게 쓸게요.','','review'])
]}
function afterReview(){return [...(review?
 [act('neutral',['w','재수강할게요. 딱 한 번만 더요.']),act('laugh',['s','거봐. 또 배우고 싶지?']),act('dry',['w','네. 다음엔 차도 한번 타 보고 싶어요.'])]:
 [act('neutral',['w','별 다섯 개요.']),act('shock',['y','진짜? 우리 둘한테?']),act('laugh',['w','네. 카메라 잡으러 다니면서',found===31?'딱 다섯 개 주워 왔어요.':'주운 거랑… 모자란 건 외상이요.']),act('sad',['s','…우리한테 별을 주려고 그렇게 뛰었어?'])]),
 act('neutral',[quiet(),'나 이번엔 진짜 중요한 얘긴데…']),
 act('laugh',['w','네. '+backseat()+' 삼촌, 오늘 제일 조용히 잘하셨어요.']),
 act('dry',[quiet(),'나 아까부터 얘기하려고 했는데…','너 별 뒤에 적힌 거, 그거 너희 연습실 주소 아냐?'])
]}

// Chapter 2 · original game dialogue. Hints beyond these scenes play in motion.
const arrivalLines=[
 act('neutral',['s','별에 찍힌 주소가 여기네. 너희 연습실.','봐, 난 그냥 지나가도 열리잖아.']),
 act('laugh',['w','어? 내만 안 열리나?','영우 삼촌, 이거 들고 한번 가 봐요.']),
 act('shock',['y','차 키? 어어어! 형, 얘 나 찍었어!','나보고 미반납 장비래!']),
 act('laugh',['w','아, 배 아파. 삼촌, 키 도로 줘 봐요.','삼촌까지 반납하면 저 집에 누가 데려가요?'])
];
const recordLines=[
 act('sad',['y','형, 이제 좀 꺼 줘. 나 차단기에 찍히는 거','벌써 네 번째 보고 있잖아.']),
 act('dry',['s','영우야. 나 아까부터 이거 들고 있어.','…전원 코드.']),
 act('shock',['w','잠깐만요. 저기 또 뛰어 들어오는 거…','저잖아요. 저 여기 서 있는데.'])
];
// Original game lines. Focus already speaks in rooftop, on both seat branches.
const bossBarks={retake:{speaker:'리테이크',text:'방금 그 길, 한 번 더 갈게요. 이번엔 제가요.'},focus:{speaker:'포커스',text:'경로를 반복합니다.'},bari:{speaker:'바리',text:'차 키는 통과. 영우 씨는 반납하세요.'}};
const railTalk={
 ram:['ram','정차 금지 구역입니다. 제가 밀어 드리죠!'],
 armor:['s','키는 네가 갖고 있어. 영우는 내가 챙길게.'],
 jump:['y','형, 나 멀쩡해! …원이야, 앞에 턱!'],
 switch:[['s','왼쪽 치고 오른쪽! 봤지? 나 짧게 했지?'],['y','반대쪽! 어때, 딱 세 글자!']],
 gap:[['s','초록불에 점프! 공중에서 대시!'],['y','뛰어라! …대시도! 아, 여섯 글자네.']],
 pass:['w','삼촌, 별을 가리니까 조용해졌어요. 어? 또 켜졌다.'],
 misread:['s','차단기 이름이 바리네. 네 별이 촬영 장비래!']
};

// Chapter 01. The field and boss retain their native 120 Hz simulation.
const cast={
 s:['선민','연수 강사','expressions/sunmin-v3','#ffdf91'],
 y:['영우','연수 강사','expressions/youngwoo-v3','#86edff'],
 w:['원이','오늘의 연수생','expressions/woni-v2','#ffb7dc'],
 ram:['돌진형','통제 데크','villains','#ffb870'],
 f:['FOCUS','촬영 드론','drone','#ff89ab']
};
const storyKey='starline.ch01.plus.story.v1';
let confirmFromMap=false;let clock=0,scene='title',lineNo=0,elapsed=0,branch=0,selected=0,progress='',lines=[],message=null;
let practiceX=166,travel=0,dir=1,still=0,walkKeys={},didPass=false,entry=0,radioSeen=new Set();
let seat=0,review=0,round=0,mistakes=0,garageDone=false;
function remember(stage){
 progress=stage;
 try{localStorage.setItem(storyKey,JSON.stringify({stage,branch,seat,review,round,mistakes,garageDone,didPass}))}catch{saveOK=false}
}
function loadStory(){
 try{const m=JSON.parse(localStorage.getItem(storyKey)||'{}');
 if(['intro','practice','theft','field','garage','signal','gateOpen','boss','ending','done'].includes(m.stage)){progress=m.stage;branch=+(m.branch===1);seat=+(m.seat===1);review=+(m.review===1);garageDone=!!m.garageDone;didPass=!!m.didPass;round=clamp(m.round|0,0,2);mistakes=Math.max(0,m.mistakes|0)}}catch{saveOK=false}
 if(progress==='done')rewardChapter(1);
 setScene('title')
}
function setScene(s){
 scene=s;elapsed=0;if(s==='title'&&typeof currentBook==='function'){jacketIndex=currentBook();browseMusic=false}lineNo=0;selected=0;walkKeys={};clearMovement();
 if(s==='intro')lines=prologue.slice();
 if(s==='theft')lines=stolen();
 if(s==='garage')lines=inGarage();
 if(s==='signal')startSignal();
 if(s==='gateOpen')lines=afterSignal();
 if(s==='bossTalk')lines=bossLines();
 if(s==='ending')lines=epilogue();
 if(s==='practice'){practiceX=166;travel=still=0;dir=1;didPass=false}
 if(s!=='game')mode='chapter';
 sync()
}
function startNew(resetSkills=true,destination='actOpening'){
 underground=false;bariSlot=takeSlot=null;rail=null;
 if(resetSkills)clearProgression();
 radioSeen.clear();message=null;seat=branch=round=review=mistakes=0;garageDone=didPass=false;checkpoint=found=cleared=0;writeSave();remember('');spawn();setScene(destination)
}
function continueStory(){
 if(completedChapters>=2)return enterTake();
 if(completedChapters>0)return enterBari();
 if(!progress)return startNew(false);
 if(['intro','practice','theft','garage','signal','gateOpen'].includes(progress))return setScene(progress);
 if(progress==='done'||progress==='ending')return setScene('ending');
 if(progress==='boss'){reset();field=false;fade=0;return setScene('bossTalk')}
 startField()
}
function startField(){
 spawn();mode='play';setScene('game');remember('field');entry=0;
 radio('start','s',checkpoint?'저장한 곳부터 다시 가자.':'오른쪽으로 가 봐. 카메라에 표적이 뜰 거야.',3.3)
}
function radio(id,who,text,d=2.6){
 if(radioSeen.has(id))return;
 radioSeen.add(id);message={who,text,remaining:d}
}
function beginCombat(){startBossIntro('focus');mode='play';fade=.32;setScene('game');message=null;say('Z 연결 → X 킥',2.0)}
function finishLines(){
 if(scene==='takeOpen')return playBari();
 if(scene==='takeOutro'){firstClear=!rail.replay&&rewardChapter(3);takeSlot=null;writeSave();return setScene('clear3')}
 if(scene==="arrival")return playBari();
 if(scene==="recording")return finishBari();
 if(scene==='intro'){remember('practice');setScene('practice')}
 else if(scene==='theft')startField();
 else if(scene==='garage'){remember('signal');setScene('signal')}
 else if(scene==='gateOpen'){
   garageDone=true;mode='play';setScene('game');message=null;remember('field');
   radio('park','w','입체 주차장 위로! 오른쪽 발판부터 밟아 보자.')
 }
 else if(scene==='bossTalk')beginCombat();
 else if(scene==='ending'){firstClear=rewardChapter(1);remember('done');setScene('clear')}
}
function choosing(){return ['intro','ending'].includes(scene)&&lines[lineNo]?.[3]}
function advance(opt=selected){
 if(scene==='recording'&&lineNo===0&&rail.exit&&!rail.exit.arrived)return;
 globalThis.starAudio?.cue(choosing()||scene==='title'?'ok':'tap');
 if(scene==='title'){continueStory();return}
 if(scene==='clear')return enterBari();
 if(scene==='clear2')return enterTake();
 if(scene==='clear3')return exitBari();
 if(scene==='confirm'){if(opt===1){confirmFromMap=false;startNew(true,'title');openShop('firstLesson')}else if(confirmFromMap){screenMap=true;mode='map';setScene('game')}else setScene('title');return}
 if(scene==='practice'||scene==='game')return;
 const choice=choosing();
 if(choice){
  if(choice==='seat'){seat=+!!opt;lines.push(...afterSeat())}
  if(choice==='guest'){branch=+!!opt;lines.push(...branches[branch],...lesson)}
  if(choice==='review'){review=+!!opt;lines.push(...afterReview())}
  selected=0
 }
 if(++lineNo===lines.length)finishLines();else{elapsed=0;sync()}
}
function practiceDirection(){
 const d=Number(!!walkKeys.right)-Number(!!walkKeys.left);
 return (d>0&&practiceX>=1180)||(d<0&&practiceX<=70)?0:d
}
function practiceKey(key,down){if(scene==='practice')walkKeys[key]=down}
function chapterTick(){
 if(globalThis.document?.getElementById?.("exitBox")?.open)return;
 if(shopOpen||mode==='drillDone')return;
 clock+=dt;elapsed+=dt;
 if(scene==='opening'||scene==='actOpening'){if(elapsed>=(scene==='opening'?memberReel:openingDuration)-1e-6)endReel();return}
 if(scene==='recording'&&lineNo===0&&rail.exit){walkToStudio();return}
 if(scene==='signal'){tickSignal();return}
 if(scene==='practice'){
  const dx=practiceDirection();
  const pace=keys.stick?.running?MOVE.run:255;
  let x=clamp(practiceX+dx*pace*dt,70,1180);
  travel+=Math.abs(x-practiceX);practiceX=x;if(dx)dir=dx;
  still=!dx&&x>=725&&x<=874?still+dt:0;
  if(x>874)didPass=true;
  if(still>=.6){remember('theft');setScene('theft')}
  return
 }
 if(scene!=='game')return;
 if(underground){step();return}
 const before=field;step();
 if(before&&!field){remember('boss');fade=0;setScene('bossTalk');return}
 if(mode==='won'){remember('ending');setScene('ending');return}
 if(mode!=='play'||drill)return;
 if(message)message.remaining-=dt;
 if(!field)return;
 // Let the feet and the landing effect settle in the field before changing scenes.
 if(!garageDone&&checkpoint===2&&hero.floor===points[2][1]&&hero.ground&&
    !hero.link&&!hero.grab&&!hero.dash&&!hero.hurt&&!hero.attack&&!restoreT){
  if(!hero.garageTicks){
   clearMovement();hero.buffer=0;hero.garageTicks=36;
  }else if(--hero.garageTicks===0){
   remember('garage');setScene('garage')
  }
  return
 }
 hero.garageTicks=0;
 entry+=dt;
 if(locked)message=null;
 else if(hero.floor===1)radio('overpass',lead(),seat?'오른쪽! 점프해! 대시해!':'설명 줄일게. 오른쪽 위로 점프하고 대시!');
 else if(hero.floor===2)radio('bridge','s','길이 끊겨도 괜찮아. 별이 파랗게 빛나면 Z!');
 else if(hero.floor===3)radio('park','w','주차장이네. 경사로를 따라 위로 올라갈게요.');
 else if(hero.floor===6)radio('fork',quiet(),'나 한마디만! 왼쪽에 별 조각! 옥상은 오른쪽!');
 else if(hero.floor===10)radio('roof','s','다 왔다. 별을 타고 방송국으로 건너가!');
 else if(hero.floor===11)radio('last','w','저기 보여요. 제 별을 아직도 달고 있어요!')
}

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

// Same logical rectangles for touch and canvas at every viewport size.
let shopOpen=false,lessonIndex=0,shopNote='',shopReturn='title',shopSuccess=false;
const shelf={x:62,y:108,w:526,h:53,dy:57},checkout={x:648,y:533,w:529,h:66};
const inside=(x,y,r)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const startLessonButton={x:853,y:631,w:356,h:66};
let beforeLesson=false;
function openShop(source){
 if((scene==='game'&&introLocked())||shopOpen||!['title','clear','game'].includes(scene))return;
 if(scene==='game'&&(mode!=='play'||hero.grab||hero.link||hero.rope||ending||gateT||restoreT))return;
 globalThis.starAudio?.cue('menuIn');beforeLesson=source==='firstLesson';
 if(beforeLesson)lessonIndex=0;
 shopOpen=true;shopNote='';shopSuccess=false;clearMovement();sync()
}
function closeShop(){
 globalThis.starAudio?.cue('menuOut');
 shopOpen=false;clearMovement();
 if(beforeLesson){beforeLesson=false;setScene('actOpening');return}
 sync()
}
function selectLesson(i){globalThis.starAudio?.cue('tap');lessonIndex=(i+lessons.length)%lessons.length;shopNote='';shopSuccess=false}
function checkoutSkill(){
 const v=lessons[lessonIndex],price=v.prices[levels[v.id]];
 if(!canLearn(v)){globalThis.starAudio?.cue('error');shopNote=v.book+'장에서 열려요.';return}
 shopSuccess=false;
 if(price==null){globalThis.starAudio?.cue('error');shopNote='이미 최고 단계예요.';return}
 if(balance()<price){globalThis.starAudio?.cue('error');shopNote=(price-balance())+' SP가 더 필요해요.';return}
 if(!buyLesson(lessonIndex))return;
 globalThis.starAudio?.cue('buy');shopSuccess=true;shopNote=v.title+'  '+v.value(levels[v.id])+'  ·  '+(saveOK?'구매 완료':'이번 실행에만 적용')
}
function shopKey(k){
 if(['Escape','KeyK'].includes(k))return closeShop();
 if(['ArrowDown','ArrowRight','KeyS'].includes(k))selectLesson(lessonIndex+1);
 if(['ArrowUp','ArrowLeft','KeyW'].includes(k))selectLesson(lessonIndex-1);
 if(/^Digit[1-9]$/.test(k))selectLesson(Number(k.at(-1))-1);
 if(k==='Enter'||k==='Space')checkoutSkill()
}
function shopTap(x,y){
 if(beforeLesson?inside(x,y,startLessonButton):x>=1073&&y<120)return closeShop();
 for(let i=0;i<lessons.length;i++)if(inside(x,y,{...shelf,y:shelf.y+shelf.dy*i}))return selectLesson(i);
 if(inside(x,y,checkout))checkoutSkill()
}
function shopGlyph(i,x,y,col){
 c.save();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
 const stroke=(p,w=3)=>{c.beginPath();p.forEach(([u,v])=>c.lineTo(u,v));c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 if(i===8){stroke([[-16,11],[7,-6]],2.5);star(11,-9,10,col);stroke([[-14,0],[-14,-11],[-3,-11]],2.4);stroke([[3,11],[14,11],[14,1]],2.4)}
 if(i===7){star(6,-3,15,col,5,.15);stroke([[-17,0],[-9,-7]],2.5);stroke([[-14,12],[-6,4]],2.5);star(-2,13,4,paper)}
 if(i===0){line(-10,9,11,-10,col,2.5);star(-11,10,9,col);star(10,-9,11,col);star(-11,-9,4,col)}
 if(i===1){for(let a of [-10,2])stroke([[a-4,-12],[a+6,0],[a-4,12]],5);line(-18,0,-9,0,col,3)}
 if(i===2){for(let a of [-12,-2])stroke([[-11,a+8],[0,a],[11,a+8]],3);stroke([[-13,14],[13,14]],3)}
 if(i===3){poly([[-3,-16],[12,-16],[2,-3],[14,-3],[-9,18],[-3,4],[-13,4]],col)}
 if(i===4){ring(0,4,15,col,3,Math.PI*.84,Math.PI*2.16);stroke([[0,4],[10,-6]],3);circ(0,4,3,col);stroke([[-10,12],[10,12]],2.5)}
 if(i===6){ring(0,2,13,col,3);stroke([[-5,-16],[5,-16]],3);stroke([[0,-6],[0,2],[6,5]],3)}
 if(i===5){c.beginPath();c.moveTo(0,15);c.bezierCurveTo(-32,-7,-10,-23,0,-11);c.bezierCurveTo(10,-23,32,-7,0,15);c.fillStyle=col;c.fill();line(-6,-2,6,-2,ink,3);line(0,-8,0,4,ink,3)}
 c.restore()
}
function skillPortrait(v){
 c.save();c.beginPath();c.roundRect(616,144,593,186,22);c.clip();
 rect(616,144,593,186,grad(616,155,1209,325,'#262963','#423686','#9272be'));
 for(let i=0;i<12;i++)line(868+i*40,138,747+i*40,337,'#ddd5ff19',15);
 ring(1092,304,142,'#ebd7ff55',2);ring(1092,304,120,'#ebd7ff38',22);
 for(const [x,y,r] of [[933,186,7],[980,225,12],[1192,195,6],[951,287,4],[1010,160,5]])star(x,y,r,'#fff6c8');
 const im=art[cast.w[2]];
 c.drawImage(im,1024,512,512,512,944,151,262,262);
 label(['기술 강화','기술 강화','신규 기술','능력치 강화','능력치 강화','능력치 강화','기술 강화','신규 기술','기술 강화'][lessonIndex],650,181,19,v.color,800);
 label(v.title,648,232,38,paper,900);
 const l=levels[v.id],full=l===v.prices.length;
 label(v.value(l),650,295,31,paper,900);
 label(full?'최고 단계':'→   '+v.value(l+1),784,295,27,v.color,850);
 c.restore()
}
function drawShop(){
 rect(0,0,1280,720,grad(0,0,1280,720,'#111637','#171d43','#0d1130'));
 c.save();c.globalAlpha=.11;c.drawImage(art.garage,0,0,1280,720);c.restore();
 star(85,61,22,gold);star(101,40,6,mint);label('스킬 상점',126,60,39,paper,900);
 label(beforeLesson?'첫 수업 준비   /   원이':'STARLINE   /   원이',335,63,19,'#b1b8e2',800);
 rect(827,29,221,62,'#302b49',19);outline(827,29,221,62,19,'#ffdf9077',1.6);
 star(859,60,14,gold,5);label('보유',887,60,18,'#ffefc4',800);label(balance()+' SP',1023,60,26,gold,900,'right');
 if(beforeLesson)label('1장  ·  01',1141,60,22,mint,850,'center');
 else{rect(1073,29,136,62,'#222b51',19);label('닫기   ×',1141,59,23,paper,800,'center')}
 for(let i=0;i<lessons.length;i++){
  const v=lessons[i],l=levels[v.id],price=v.prices[l],y=shelf.y+i*shelf.dy,sel=i===lessonIndex;
  rect(62,y,shelf.w,shelf.h,sel?'#343660':'#101937ee',16);
  outline(62,y,shelf.w,shelf.h,16,sel?v.color:'#ffffff1c',sel?2.6:1);
  rect(77,y+3,47,47,v.color+'18',13);shopGlyph(i,101,y+26,v.color);
  label(v.title,145,y+23,22,paper,850);
  for(let j=0;j<v.prices.length;j++)rect(146+j*34,y+40,29,5,j<l?v.color:'#555f86',2);
  label(v.value(l),393,y+27,20,v.color,800,'right');
  rect(423,y+6,143,41,price==null?'#1f464d':'#141b39',12);
  label(!canLearn(v)?v.book+'장':price==null?'완료':price+' SP',495,y+27,20,price==null?mint:price<=balance()?gold:'#b2b9d4',850,'center')
 }
 const v=lessons[lessonIndex],l=levels[v.id],cost=v.prices[l],can=canLearn(v)&&balance()>=cost;
 rect(616,144,593,465,'#111937',22);outline(616,144,593,465,22,'#c3bef94a',1);skillPortrait(v);
 label(v.key+'    /    '+(l===v.prices.length?'MAX':v.id==='volley'?(l?'강화 '+(l-1)+' / 2':'미습득'):v.prices.length===1?'미습득':'Lv. '+(l+1)),649,364,18,v.color,900);
 label((v.id==='cool'?'최소 ':v.prices.length===1?'':'최대 ')+v.value(v.prices.length),1174,364,18,v.color,800,'right');
 v.desc.forEach((s,j)=>label(s,649,404+32*j,21,paper,700));
 if(shopNote)label(shopNote,650,505,18,shopSuccess?mint:'#ffb3bc',800);
 rect(checkout.x,checkout.y,checkout.w,checkout.h,can?gold:'#2d365c',16);
 const title=!canLearn(v)?v.book+'장에서 해금':cost==null?'최고 단계':can?(v.prices.length===1||v.id==='volley'&&!l?'기술 배우기':'강화하기')+'      '+cost+' SP':'SP 부족   ·   '+(cost-balance())+' SP 더 필요';
 label(title,912,567,24,can?ink:cost==null?mint:'#ccd1ea',900,'center');
 if(beforeLesson){
  const b=startLessonButton;
  label(spentSP(levels)?'구매한 스킬은 첫 수업부터 적용돼요.':'지금 스킬을 사거나 SP를 아껴 뒀다가 나중에 써도 돼요.',64,649,21,paper,800);
  label('↑ ↓  선택       ENTER  구매       ESC  첫 수업 시작',64,685,17,'#b9c7ef',700);
  primary(b.x,b.y,b.w,'첫 수업 시작');return
 }
 line(62,633,1209,633,'#ffffff2e',1);
 label('시작 3 SP    ·    각 챕터를 처음 클리어하면 +3 SP',64,670,18,'#ccd5ff',700);
 label('↑ ↓ 선택      ENTER 구매      ESC 닫기',1207,670,17,mint,750,'right')
}
function skillMenu(){
 for(const [x,key,name,w] of [[62,'K','스킬 상점',227],[303,'T','장갑형 연습',270]]){
  rect(x,441,w,66,'#0e193be8',18);outline(x,441,w,66,18,'#9de4ff84',1.6);
  rect(x+14,455,38,38,key==='K'?gold:mint,10);label(key,x+33,475,20,ink,900,'center');
  label(name,x+67,475,22,paper,850)
 }
}
function shopBadge(){
 if(mode!=='play')return;
 const x=field?205:224,y=field?55:19;
 rect(x,y,173,39,'#0d1637f5',12);outline(x,y,173,39,12,'#ebce8177',1);
 label('K   상점   '+balance()+' SP',x+86,y+21,17,gold,850,'center')
}
function dashMeter(){
 key(255,174,'SHIFT','대시 '+hero.stock,'dash',hero.stock?'#98faff':'#9099bd');
 const w=(thumbPad?76:154)/maxDash(),barY=thumbPad?thumbGrid.dash[1]+18:692;
 for(let j=0;j<maxDash();j++){
  const x=(thumbPad?thumbGrid.dash[0]-36:265)+j*w;rect(x,barY,w-4,4,'#464d7d',2);
  const f=j<hero.stock?1:j===hero.stock?1-hero.dashCD/dashTicksToRefill():0;
  if(f)rect(x,barY,(w-4)*f,4,mint,2)
 }
}
function startDrill(){
 if(!drill)shopReturn=scene;
 drill=true;message=null;field=true;screenMap=false;restoreT=gateT=fade=0;
 reset();Object.assign(hero,{x:3730,y:500,floor:8,coyote:0,buffer:0,link:null});
 cam={x:ROOM.camX,y:ROOM.camY,base:500,lead:0};resetFoes();
 for(const m of foes){m.hp=0;if(m.id===3||m.id===5||m.id===7){
  // The first practice target must be reachable from the ground with X alone.
  if(m.id===3)m.y=m.baseY=decks[m.floor].y-63;
  const budget=13+beats.slice(2,maxHits()+1).reduce((n,b)=>n+b.damage,0);
  m.hp=m.full=levels.volley>=2?Math.min(budget,130):60;m.armored=true;m.delay=1.8+(m.id-3)*.46;
 }}
 locked=true;mode='play';setScene('game');say(levels.volley?'X '+maxHits()+'번  ·  Z 유지 시 한 적에 집중':'Z로 이동  ·  잡은 채 X로 타격',2.2)
}
function leaveDrill(){
 drill=false;clearMovement();locked=false;openT=0;spawn();setScene(shopReturn)
}
function drillEnd(){
 rect(0,0,1280,720,'#080e2bcf');star(640,217,46,gold,5);
 label('장갑형 3기 격파',640,328,51,paper,900,'center');
 label('장갑형 연습   ·   연습 전투에는 SP 보상이 없어요.',640,399,22,mint,750,'center');
 primary(357,477,265,'다시 연습   R',false);primary(654,477,265,'돌아가기   ↵')
}

// Act 1 / 02. Route 01 remains intact while this map owns the field.
const railNames=['지하 진입로','환승 통로','정비 선반','화물 승강장','전력 중계실','통제 데크','연습실 입구'];
const bariDecks=[[0,520,1210],[1320,480,3040],[4660,480,448],[5448,520,5292],
 [3090,345,810],[7560,381,245],[8075,381,265]]
 .map(([x,y,w],id)=>({x,y,w,id}));
const railStarts=[[200,0],[1420,1],[2420,1],[4150,1],[5690,3],[7360,3],[9540,3]];
const railStops=[{x:4510,phase:.32},{x:5278,phase:2.11}];
const motorX=10380,railEnd=10740;
const killedThrough=n=>(1<<n)-1;
const railTotal=killedThrough(18);
const railGates=[[1120,520,1],[2280,480,3],[3990,480,7],[7210,520,12],[9330,520,18]];
const passed=n=>(rail.mask&killedThrough(n))===killedThrough(n);
const railSpawns=[
 ['cam',768,436,0,60,0],['mic',1615,439,1,60,1],['cam',2040,354,1,60,1],
 ['cam',2790,390,1,72,2],['mic',3180,435,1,72,2],
 ['cam',3390,258,4,82,2],['cam',3770,284,4,82,2],
 ['mic',6030,470,3,82,4],['cam',6410,366,3,82,4],
 ['relay',6540,360,3,56,4],['relay',7000,360,3,56,4],['cam',6770,452,3,105,4],
 ['cam',7670,304,5,84,5],['cam',8190,304,6,84,5],
 ['mic',7900,475,3,84,5],['cam',8250,296,6,84,5],['cam',8590,383,3,84,5],
 ['ram',9020,467,3,180,5]
];
let rail=null,railDecks=bariDecks;
function railActive(m){
 if(rail.take)return takeActive(m);
 if(m.id===0)return true;
 if(m.id<3)return rail.entered;
 if(m.zone!==rail.cp)return false;
 if(m.id<5)return true;
 if(m.id<7)return passed(5);
 if(m.id<9)return true;
 if(m.id<12)return passed(9);
 if(m.id<14)return true;
 if(m.id<17)return passed(14);
 return passed(17)
}
function railProtected(m){
 if(rail.take&&m.id===11)return !!foes[10].hp;
 return (m.id===11&&!passed(11))||(m.kind==='ram'&&m.state!=='exposed')
}
function readBari(s){
 if(!s||!Number.isInteger(s.cp)||!Number.isInteger(s.mask)||s.mask<0||s.cp<0)return null;
 if(s.v===undefined){
  if(s.cp>3||s.mask>7||s.cp>0&&!(s.mask&1)||s.cp>=2&&s.mask!==7)return null;
  return {v:2,cp:Math.min(2,s.cp),mask:s.mask}
 }
 const need=[0,1,3,7,7,12,18],cap=[3,3,7,7,12,18,18];
 if(s.v!==2||s.cp>=need.length||s.mask>killedThrough(cap[s.cp]))return null;
 const lo=killedThrough(need[s.cp]);
 if((s.mask&lo)!==lo)return null;
 for(const [first,last] of [[1,3],[5,7],[9,11],[11,12],[14,17],[17,18]]){
  const before=killedThrough(first);
  if(s.mask& (killedThrough(last)^before) && (s.mask&before)!==before)return null
 }
 return {v:2,cp:s.cp,mask:s.mask}
}
function storeBari(){
 if(rail.replay)return;
 if(rail.take){takeSlot={cp:rail.cp,mask:rail.mask,bridge:rail.bridge};writeSave();return}
 bariSlot={v:2,cp:rail.cp,mask:rail.mask};writeSave()
}
function enterBari(){
 if(completedChapters<1)return;
 railDecks=bariDecks;const replay=completedChapters>=2;
 const resume=!replay&&bariSlot;
 rail={replay,cp:0,mask:0,...(resume||{}),seen:new Set(),falls:0};
 underground=true;message=null;screenMap=false;confirmFromMap=false;
 spawnBari(false);
 if(resume)return playBari();
 lines=arrivalLines;setScene('arrival')
}
function playBari(){mode='play';setScene('game');storeBari()}
function exitBari(){
 underground=false;screenMap=false;message=null;rail=null;spawn();setScene('title')
}
function finishBari(){
 firstClear=!rail.replay&&rewardChapter(2);
 bariSlot=null;writeSave()
 setScene('clear2')
}
function spawnBari(restore){
 if(rail.take)return spawnTake(restore);
 const [x,id]=railStarts[rail.cp],y=railDecks[id].y;
 reset();field=true;mode='play';restoreT=gateT=0;screenMap=false;fade=restore?.32:0;
 Object.assign(hero,{x,y,floor:id,buffer:0,coyote:0,link:null});
 resetFoes();locked=false;message=null;
 Object.assign(rail,{entered:rail.cp>=2,boss:false,exit:null,finish:0,radio:null,high:false,checkpointFlash:0});
 foes=railSpawns.map(([kind,x,y,floor,full,zone],id)=>({
  kind,x,baseY:y,y,floor,id,zone,room:false,armored:true,full,hp:rail.mask&(1<<id)?0:full,
  delay:id===2?2.03:1.23+(id%3)*.28,warn:0,angle:0,blink:0,
  state:'guard',timer:.78,dir:-1
 }));
 cam={x:clamp(x-410,0,railEnd-1280),y:0,base:y,lead:0};
 boss={x:motorX,y:436,hp:150,full:150,state:'sleep',t:0,pattern:0,hit:0};
 if(restore){rail.falls++;say('저장 지점에서 재시작',1)}
 sync()
}
function railPoint(cp){
 if(cp<=rail.cp)return;
 globalThis.starAudio?.cue('ok');rail.cp=cp;shots=[];if([2,4,5].includes(cp))hero.hp=maxHealth();rail.checkpointFlash=1.45;storeBari()
}
function railRadio(id,duration=2.65){
 const cue=railTalk[id],[who,text]=Array.isArray(cue[0])?cue[seat]:cue;
 if(rail.seen.has(id))return;
 rail.seen.add(id);rail.radio={who,text,t:duration}
}
function lightAt(l){
 const t=(age+l.phase)%3.9;
 return {go:t<2.4,remain:t<2.4?2.4-t:3.9-t}
}
function railZone(){return rail.cp}
function railCamera(){
 const goal=rail.boss?9460:clamp(hero.x-477+signDir()*66,0,9460);
 cam.x+=clamp((goal-cam.x)*.066,-14,14);
 if(Math.abs(cam.x-goal)<.12)cam.x=goal
}
// The ram locks its destination before the charge, then exposes its drive.
function stepRam(m){
 if(!m.hp||!railActive(m)||hero.grab?.m===m)return;
 const h=hero;
 if(m.state==='guard'&&Math.abs(h.x-m.x)>680)return;
 m.timer-=dt;
 if(m.state==='rush'){
  const u=clamp(1-m.timer/.62,0,1);
  m.x=m.origin+(m.dest-m.origin)*(u*u*(3-2*u));
  if(Math.abs(m.x-h.x)<61&&h.y>428&&h.y<568)fieldDamage(m)
 }
 if(m.timer>0)return;
 if(m.state==='guard'||m.state==='exposed'){
  globalThis.starAudio?.cue('ramWarn');m.state='tell';m.timer=1.05;m.origin=m.x;m.dir=h.x<m.x?-1:1;
  m.dest=rail.take?(m.dir<0?8300:9160):clamp(h.x+m.dir*110,8300,9160);
  if(rail.take&&Math.abs(m.dest-m.x)<120){m.dir*=-1;m.dest=m.dir<0?8300:9160}
  if(Math.abs(m.dest-m.x)<120){m.dir=m.x>8730?-1:1;m.dest=m.x+360*m.dir}
 }else if(m.state==='tell'){
  globalThis.starAudio?.cue('ramRush');m.state='rush';m.timer=.62;combatLog.push(['rush',age])
 }else{
  m.state='exposed';m.timer=2.05;shake=4;emit('heavy-landing',m.x,520,1,m.dir,1.45);
  combatLog.push(['exposed',age])
 }
}
function stepBari(){
 if(rail.take)return stepTake();
 const h=hero,r=rail;
 if(h.dash&&--h.dash===0)endDash();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);
 txt=txt.filter(q=>(q.life-=dt)>0);
 if(r.radio)r.radio.t-=dt;
 r.checkpointFlash=Math.max(0,r.checkpointFlash-dt);
 if(r.finish){
  boss.hit=Math.max(0,boss.hit-dt);
  if(!boss.air)h.x=Math.min(h.x,motorX-68);
  else{
   const f=clamp((1.14-r.finish)/.76,0,1);
   boss.y=boss.air.dropY+(460-boss.air.dropY)*easeArc(f);
   if(f===1&&!boss.air.down){boss.air.down=true;shake=5;emit('heavy-landing',boss.x,520,1.48,1,1.19)}
  }
  if((r.finish-=dt)<=0){if(!h.ground){r.finish=dt;return}beginStudioExit()}
  return
 }
 if(h.y>659){if(!restoreT)globalThis.starAudio?.cue('down');restoreT=.31;clearMovement();return}
 for(const [gate,y,n] of railGates)if(!passed(n)){h.x=Math.min(h.x,gate-36);break}
 if(r.boss)h.x=clamp(h.x,9500,boss.air?10665:motorX-62);
 if(r.cp)h.x=Math.max(h.x,[0,1345,2300,4010,5495,7240,9465][r.cp]);
 if(h.x>=1330&&h.ground&&h.floor===1)railPoint(1);
 if(h.x>=1804&&!r.entered&&!passed(3)){r.entered=true;railRadio('switch',2.5)}
 if(h.x>=2340&&passed(3))railPoint(2);
 if(h.x>=4070&&passed(7))railPoint(3);
 if(h.x>=5590&&h.floor===3&&h.ground)railPoint(4);
 if(h.x>=7300&&passed(12))railPoint(5);
 if(h.x>=9500&&passed(18))railPoint(6);
 if(h.x>=9680&&!r.boss&&h.floor===3&&h.ground){
  r.boss=true;r.radio=null;railPoint(6);shots=[];h.hp=maxHealth();chargeDash(h);
  boss.state='ready';boss.t=1.85;railRadio('misread',1.84);
  if(!r.introduced){r.introduced=true;startBossIntro('bari');railCamera();return}
 }
 if(h.x>242&&h.x<754)railRadio('armor');
 if(r.mask===1&&h.x<1210)railRadio('jump');
 if(h.x>4080&&h.x<4360)railRadio('gap',2.75);
 if(h.x>9350&&h.x<9620)railRadio('pass',2.4);
 if(r.cp===5&&passed(17)&&foes[17].hp&&Math.abs(h.x-foes[17].x)<=680)railRadio('ram',1.8);
 stepRam(foes[17]);
 for(const l of railStops)if(Math.abs(h.x-l.x)<18&&!lightAt(l).go){
  h.dash=0;h.vx=0;fieldDamage({id:'sensor'});restoreT=.31;clearMovement();return
 }
 updateEnemies();if(r.boss&&!restoreT)stepMotor();railCamera()
}
function stepMotor(){
 const b=boss,h=hero,r=rail;
 if(b.air){flyMotor(b,h);return}
 b.hit=Math.max(0,b.hit-dt);b.t-=dt;
 if(b.t<=1e-8){
  if(b.state==='ready'){
   globalThis.starAudio?.cue('barrier');b.state='warn';b.t=.9;r.high=b.hp<75&&!r.high;b.pattern++;
   combatLog.push(['tell',r.high,age])
  }else if(b.state==='warn'){
   globalThis.starAudio?.cue('swing');b.state='swing';b.t=.19;shake=3;
   combatLog.push(['sweep',r.high,age])
  }else if(b.state==='swing'){
   b.state='weak';b.t=1.4;combatLog.push(['weak',age])
  }else{combatLog.push(['shut',age]);flight(b,0);return}
 }
 // Lift the covered motor clear of the ground. Drop it before exposure.
 if(b.state==='ready')b.y=460-24*easeSky((b.pattern?.72-b.t:1.85-b.t+.22)/.22);
 else if(b.state==='warn')b.y=436+24*easeSky(1-b.t/.28);
 else b.y=460;
 if(b.state==='swing'){
  const y=r.high?375:485;
  if(h.y>y-13&&h.y-94<y+13&&!b.checked){b.checked=true;fieldDamage({id:'bar'})}
 }else b.checked=false;
 const a=h.attack;
 if(b.state!=='weak'||!a||!freeContact(a)||h.dir<0||b.x-h.x>113||Math.abs(h.y-53-b.y)>75)return;
 a.hit=true;const dmg=attackValue(freeDamage(a));

 if(levels.volley)freeImpact(h,a,b.x,b.y);
 else{strikeGlow(1,b.x,b.y,h.dir,1.12,a.kick);shake=3;hold=.04}
 motorHit(dmg,a.stage)
}
function motorHit(dmg,stage){
 const b=boss,h=hero,r=rail;
 b.hp=Math.max(0,b.hp-dmg);b.hit=.13;combatLog.push(['motor',stage,b.hp]);
 float('−'+dmg,b.x+(stage==='sky'?h.dir*79:stage===2?72:-23),b.y-70,'#fff1a5');
 if(!b.hp){
  if(b.air)b.air.dropY=b.y;clearMovement();globalThis.starAudio?.cue('crash');r.finish=1.14;sync();shake=7;b.state='open';h.ifr=2;
  emit('plasma-explosion',b.x,b.y,1.67,1,1.65);emit('crit-hit',b.x,b.y,2.2,1,1.45)
 }
}

// One fresh Z and X per star. Riding never consumes the normal enemy chain.
const easeSky=t=>{t=clamp(t,0,1);return t*t*t*(10+t*(-15+6*t))};
const easeArc=t=>t*t*(3-2*t);
function flight(b,pass){
 const side=b.air?.side||0;
 b.air={pass,t:0,ox:b.x,oy:b.y,side,originSide:side,tx:[9790,10438,motorX][pass],ty:[367,353,460][pass],sx:pass?10194:10022,sy:pass?160:169,hit:false,lean:0};
 globalThis.starAudio?.cue('rush');b.state='fly';b.hit=0;combatLog.push(['flight',pass,age])
}
function startRide(h,a){
 globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.65);
 resetFree(h);h.attack=null;h.zQueue=[];h.ground=false;h.dash=h.vx=h.vy=h.coyote=h.releasePose=0;
 const span=Math.max(.46,skyTransit+.035-a.t);
 h.link={sky:true,t:0,ox:h.x,oy:h.y,x:a.sx,y:a.sy,pass:a.pass,span};
 h.dir=Math.sign(a.sx-h.x)||1;emit('heavy-landing',h.x,h.y,.55,1,1.4)
}
// The rope approach alone uses Hermite. Predict the motor once on release.
const skyCharge=4,skyThrust=22,skyTransit=1.04;
function hoverPoint(a,t){
 const v=t-skyTransit,k=1-easeSky((t-3.2)/.45);
 return [a.tx+(a.pass?1:-1)*k*6*(1-cos(v*4)),a.ty+k*5*(1-cos(v*5))]
}
function arcAt(x0,x1,v0,v1,t){
 return x0+(x1-x0)*easeArc(t)+t*(1-t)*(v0*(1-t)-v1*t)
}
function rideTick(h){
 const l=h.link,a=boss.air;
 if(!a||a.pass!==l.pass){h.link=null;h.vy=50;return}
 l.t+=dt;
 const dir=l.pass?1:-1;
 if(!l.kick){
  const t=l.u=Math.min(1,l.t/l.span),late=Math.max(0,l.t-l.span);
  const vx=dir*298;
  h.x=arcAt(l.ox,l.x,0,vx*l.span,t)+vx*.31*Math.sin(late/.31);
  h.y=arcAt(l.oy,l.y+118,-65*l.span,0,t)+19*(1-cos(late/.31));
  if(t>.73)h.dir=dir;
  if(t===1){
   if(!l.attached){l.attached=true;globalThis.starAudio?.cue('latch')}
   if(l.armed&&boss.state==='hover'&&a.t<3.20){
    const [tx,ty]=hoverPoint(a,a.t+(skyCharge+skyThrust)*dt);
    const dx=tx-dir*54-h.x,dy=ty+53-h.y;
    Object.assign(l,{kick:true,from:h.y,k:0,startX:h.x,frame:0,dx,dy,angle:Math.atan2(dy,dir*dx)})
   }else if(late>.95){h.link=null;h.vy=72;h.vx=vx*cos(late/.31)}
  }
 }else{
  const t=clamp((++l.frame-skyCharge)/skyThrust,0,1);
  l.k=l.frame*dt;
  const u=t*(.58+.42*t);
  h.x=l.startX+l.dx*u;h.y=l.from+l.dy*u;
  if(t===1){
   h.link=null;h.vx=-dir*212;h.vy=-356;h.releasePose=.115;
   a.hit=true;a.impact=a.t;shake=6;hold=10*dt;
   h.lance={x:boss.x,y:boss.y,dir,angle:l.angle,at:time,length:Math.hypot(l.dx,l.dy)};
   // Contact is painted at h.lance. Other hits retain the original sprite sheet.
   globalThis.starAudio?.cue('star');motorHit(attackValue(22),'sky')
  }
 }
}
function flyMotor(b,h){
 const a=b.air;a.t+=dt;b.hit=Math.max(0,b.hit-dt);
 const home=a.pass===2,duration=home?.89:skyTransit,t=Math.min(1,a.t/duration);
 const u=easeSky(t),s=sin(PI*t)**2,dir=a.pass?1:-1;
 a.side=a.originSide+((a.pass===0?134:0)-a.originSide)*easeSky((t-.12)/.77);
 a.lean=dir*.105*s;
 b.x=a.ox+(a.tx-a.ox)*u;
 b.y=a.oy+(a.ty-a.oy)*u-(home?20:a.pass?32:55)*s;
 if(home){
  h.x=Math.min(h.x,10665-347*u);
  if(t===1){b.air=null;b.state='ready';b.t=.72}
  return
 }
 if(t===1){
  const v=a.t-duration,w=a.hit?a.t-a.impact:0;
  const settle=1-easeSky((a.hit?w-.21:a.t-3.2)/.45);
  b.state='hover';b.y+=settle*(5*(1-cos(v*5))-12*sin(8*w)*Math.exp(-5*w));
  b.x+=dir*settle*(6*(1-cos(v*4))+27*sin(w*10)*Math.exp(-5*w));
  if(!a.hit)[b.x,b.y]=hoverPoint(a,a.t);
  a.lean=dir*settle*.06*sin(11*w)*Math.exp(-4*w);
  b.t=3.70-a.t;
  if(!a.hit&&a.t>=2.30&&a.lock==null)a.lock=h.x;
  if(!a.hit&&a.t>=3.20&&!a.fired){
   a.fired=true;shake=4;emit('zap-hit',a.lock,481,1.16);
   if(Math.abs(h.x-a.lock)<65)fieldDamage({id:'sky'})
  }
  if(a.hit?w>=.66:a.t>=3.70)flight(b,a.pass+1)
 }
}

// The first recording line plays in the room. Only the explicit skip can end it early.
function beginStudioExit(){
 const h=hero,from=h.x,to=railEnd+45;
 rail.finish=0;rail.radio=null;h.lance=null;
 rail.exit={from,to,duration:(to-from)/184+.23,arrived:false};
 Object.assign(h,{dir:1,runDir:0,walkPhase:0,striding:false,vx:0,vy:0,ifr:0,hurt:0,land:0,dash:0,attack:null,grab:null,link:null,releasePose:0});
 fx=[];shots=[];txt=[];trail=[];shake=0;
 lines=recordLines;setScene('recording')
}
function walkToStudio(){
 const e=rail.exit,h=hero;
 if(e.arrived)return;
 time+=dt;
 // A short ease into a walk. Keep the stride constant through the door.
 const u=Math.min(e.duration-.12,Math.max(0,elapsed-.12)),a=.22;
 const x=Math.min(e.to,e.from+184*(u<a?u*u/(2*a):u-a/2));
 const dist=x-h.x;
 h.vx=dist/dt;h.walkPhase+=dist*299*.49/MOVE.walk;h.striding=h.vx>46;h.x=x;
 if(elapsed>=e.duration){h.x=e.to;h.striding=false;h.vx=0;e.arrived=true}
}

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

// Stabilized, hand-tapered ribbons. Draw only. Simulation owns relay loss and expiry.
function silk(points,width,colors,opacity){
 const paint=c.createLinearGradient(...points[0],...points.at(-1));
 colors.forEach((color,j)=>paint.addColorStop(j/(colors.length-1),color));
 const edges=[[],[]];
 points.forEach(([x,y],i)=>{
  const [ax,ay]=points[Math.max(0,i-1)],[bx,by]=points[Math.min(points.length-1,i+1)];
  const s=i/(points.length-1),k=width*Math.pow(Math.max(0,sin(PI*s)),.85)*(.85+.15*sin(11*s))/(Math.hypot(by-ay,bx-ax)||1);
  edges[0].push([x-(by-ay)*k,y+(bx-ax)*k]);edges[1].push([x+(by-ay)*k,y-(bx-ax)*k])
 });
 c.save();c.globalAlpha*=opacity;c.fillStyle=paint;c.beginPath();
 for(const [x,y] of edges[0].concat(edges[1].reverse()))c.lineTo(x,y);
 c.closePath();c.fill();c.restore()
}
const silkPath=(fn,n=32)=>Array.from({length:n+1},(_,i)=>fn(i/n));
function frostLight(x,y,k){
 airbrush(x,y,17*k,17*k,0,'ice',.7);
 airbrush(x,y,2.5*k,22*k,.19,'white',.97);airbrush(x,y,13*k,2.6*k,.19,'white',1)
}
function relayStream(t,m,sec){
 const dx=m.x-t.x,dy=m.y-t.y,side=Math.sign(dx);
 const path=(u,j)=>[t.x+(dx-54*side)*u,t.y+(dy-5)*u+sin(PI*u)*(-34+9*sin(u*7+sec*4+side)+j*8*cos(u*5-sec*3))];
 for(const j of [-1,0,1]){
  const ribbon=silkPath(u=>path(u,j));
  if(!j)silk(ribbon,8,['#1484fa00','#4551ff','#12c4ff','#54fff600'],.43);
  silk(ribbon,j?.85:2.1,['#8c73ff00','#5ce4ff','#ddffff','#a691ff','#55ffff07'],j?.61:.91);
  const f=(sec*(.77+j*.075)+.47+j*.31+side*.17)%1,[x,y]=path(f,j),[px,py]=path(f-.14,j);
  sparkFiber(x,y,x-px,y-py,j?1.1:2.4,'ice',sin(f*PI));if(!j)frostLight(x,y,.85)
 }
 const rng=dustSeed(t.id);
 for(let i=0;i<21;i++){
  const u=(rng()+sec*(.2+.31*rng()))%1,[x,y]=path(u,1);
  airbrush(x,y-16+32*rng(),3+rng()*4,2,-.1,'ice',sin(PI*u)*.88)
 }
}
function relayVeil(m,front){
 const dtOff=time-(m.veilBreak??-10),live=railProtected(m);
 if(!live&&(dtOff>=.48||dtOff<0))return;
 const f=live?0:dtOff/.48,sec=time+.35,split=1-(1-f)**3,alpha=(1-f)**1.45;
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=alpha;
 if(!front&&live)for(const t of foes.slice(rail.take?10:9,11))if(t.hp)relayStream(t,m,sec);
 c.translate(m.x,m.y-1);
 if(!front){
  const op=foes[9].hp&&foes[10].hp?1:.76;
  c.globalAlpha*=op;
  const col=c.createRadialGradient(-8,-8,8,0,0,75);
  [[0,'#12276110'],[.54,'#1b467733'],[.73,'#2567ed78'],[.82,'#2752e49a'],[1,'#2422ff00']].forEach(([i,h])=>col.addColorStop(i,h));
  c.save();c.scale(1.13,.89);c.fillStyle=col;c.fillRect(-78,-78,156,156);c.restore();
  for(const d of [-1,1]){
   airbrush(d*58,-4,29,65,d*.21,'ice',.86,1);
   airbrush(d*39,40,43,24,d*-.52,'violet',.91,1)
  }
  airbrush(0,51,91,13,0,'ice',.74,1)
 }
 const edge=(a,offset,j)=>{
  const r=1+offset+.028*sin(5*a+sec*3)+.017*sin(8*a-sec*4+j)+split*(.49+.12*cos(7*a));
  return [66*r*cos(a),53*r*sin(a)-split*13]
 };
 for(let j=0;j<9;j++){
  if((j>=6)!==front)continue;
  const a=2*PI*j/9+sec*(front?-.38:.27),span=1.51+.47*cos(j+sec*2),q=.048*sin(sec*3+j);
  const path=silkPath(u=>edge(a+span*u,q+(u-.5)*.19,j),22);
  silk(path,front?3.3:5.4,['#7b4aff00','#7448ee','#35bcff','#54f5ff00'],.57);
  silk(path,front?1.35:2.25,['#695bff00','#78ffe9','#eaffff','#3adcff00'],.95);
  const [x,y]=path[12];if(!(j%2))frostLight(x,y,.72+.32*sin(sec*6+j))
 }
 const rand=dustSeed(front?36:121);
 for(let j=0;j<(front?15:26);j++){
  const a=rand()*PI*2+sec*.38,k=rand(),r=rand(),[x,y]=edge(a,-.1+.36*r+split*r*.56,0);
  const shine=.55+.45*sin(4*sec+j*8);
  if(k>.87)frostLight(x,y,.33+.53*shine);
  else sparkFiber(x,y,-sin(a)*5+split*x*.22,cos(a)*5+split*y*.2,1.5*k+.46,j%2?'violet':'ice',shine)
 }
 if(!live&&!front)airbrush(0,0,164,55,-.32,'ice',1-split,1);
 c.restore()
}

// Act 01 reel. The simulation enters the first dialogue after this many seconds.
const openingDuration=13;
// Presentation only. The third portrait never enters a chapter or mutates a save.
const actOneBosses=[
 ['포커스','방송국 촬영 드론','FOCUS','#ff8bc2','#7d174c','235,35,118'],
 ['바리','연습실 출입 통제관','BARRIER','#ffc171','#923729','255,115,37'],
 ['리테이크','자동 편집 장치','RETAKE','#abedff','#492d91','135,96,255']
];
function actOneBossRoll(t){
 const W=1280/3,progress=x=>clamp(x,0,1),smooth=x=>1-(1-progress(x))**4;
 const edge=(i,y)=>i*W+(360-y)*.175;
 for(const [i,[name,role,alias,accent,mid,rgb]] of actOneBosses.entries()){
  const start=6.72+.22*i,u=smooth((t-start)/.48),x=W*(i+.5);
  const left=i?edge(i,0):0,right=i<2?edge(i+1,0):1280;
  c.save();c.beginPath();c.moveTo(left,0);c.lineTo(right,0);
  c.lineTo(i<2?edge(i+1,720):1280,720);c.lineTo(i?edge(i,720):0,720);c.closePath();c.clip();
  rect(0,0,1280,720,grad(x,12,x-100,667,'#0a0c2c',mid,'#100f2b'));
  c.globalAlpha=.8;
  glow(x,292,328,rgb,.7);
  for(let j=0;j<21;j++)line(x-342,j*43+75,x+335,j*43-285,accent+'28',j%6?1:4);
  for(let j=0;j<3;j++)ring(x,307,150+j*23,accent+'65',j===1?3:1);
  for(let j=0;j<40;j++){
   const xx=x-250+(j*93+24*t)%500,yy=66+j*139%396;
   star(xx,yy,1+j%4,accent+'ba',4,t*.5)
  }
  c.globalAlpha=u;
  c.save();c.translate(x+[10,19,-1][i],304+(1-u)*161+5*cos(3.4*t+i));
  const z=[.91,.915,.90][i]+(1-u)*.16+.012*(t-7.5);c.scale(z,z);
  c.shadowColor='#090821a0';c.shadowBlur=18;c.shadowOffsetY=11;
  if(i===0){
   c.drawImage(art.drone,-232,-176,464,348);
   c.shadowColor='transparent';glow(-82,59,76,'255,8,105',.45);
  }else if(i===1){
   const ship=art['bari-art'];
   c.translate(-94,66);c.scale(1.53,1.53);
   c.drawImage(ship,0,0,882,992,-44,-188,220,248);
   c.shadowColor='transparent';
   c.save();c.translate(135,13);c.rotate(.21);
   c.drawImage(ship,1352,0,165,1019,-18,-185,36,217);c.restore();
   c.save();c.translate(-40,5);c.rotate(-.10);c.scale(.90,1);
   for(let d=10;d>=0;d-=5)c.drawImage(ship,890,273,440,440,d-61,-61,122,122);
   c.restore();
  }else{
   c.drawImage(art.retake,-214,-202,428,423);
  }
  c.restore();
  c.globalAlpha=1;
  rect(0,366,1280,354,grad(0,366,0,594,'#090c2300','#0c102ad4','#090c23'));
  const bx=x-(i===0?17:35);
  c.save();c.translate(bx,0);c.globalAlpha=smooth((t-start-.1)/.45);
  c.translate(0,32*(1-c.globalAlpha));
  const badge='CH. 0'+(i+1)+'   /   '+alias;
  label(badge,0,491,21,accent,900,'center');
  label(name,0,550,61,paper,950,'center');
  label(role,0,612,26,'#efecff',800,'center');
  c.restore();
  if(i){line(edge(i,0)+1,0,edge(i,720)+1,720,accent,4)}
  c.restore()
 }
}

function renderOpening(t){
 const phase=(a,b)=>clamp((t-a)/(b-a),0,1);
 const smooth=f=>f*f*(3-2*f),ease=(a,b)=>smooth(phase(a,b));
 const veil=(alpha,col='#fff8eb')=>{c.save();c.globalAlpha*=alpha;rect(0,0,1280,720,col);c.restore()};
 const sky=(z,x,y,src=art.city)=>c.drawImage(src,x*(1-z),y*(1-z),1280*z,720*z);
 const sparkles=(n,top=0)=>{for(let i=0;i<n;i++){
  const x=(i*163.23+26*t*(i%4+1))%1360-40,y=top+(i*113.1+910-t*(16+i%3*10))%770;
  const r=1.1+((i*17)%5)*(.6+.45*sin(i+3*t));
  star(x,y,r,i%2?'#fffadccc':'#ffc9f8a8')
 }};
 function streak(u,point){
  if(u<=0||u>1.4)return;
  const [x,y]=point(u);
  for(let k=0;k<3;k++){
   c.beginPath();
   for(let i=0;i<=50;i++){const v=Math.max(0,u-.36+.0072*i),p=point(v);c.lineTo(p[0],p[1]+(50-i)*k*.19)}
   c.lineWidth=[12,4,2][k];c.strokeStyle=grad(point(u-.36)[0],0,x,0,'#ffd4ef00',['#ffaaee6b','#fff5c8','#ffc1ff'][k]);c.stroke()
  }
  glow(x,y,76,'255,190,134',.92);star(x,y,33,paper,4,t*.7);star(x,y,15,'white',4,-t)
 }
 function charm(){
  const settle=ease(0,1.6),exit=ease(2.24,2.95);
  const k=.383-.078*settle+.105*exit;
  c.save();c.translate(459-90*settle,-105);
  c.rotate(.195*Math.cos(t*2.75+.23)*Math.exp(-.53*t)-.014);
  c.translate(0,469);
  // Ring centre and chain share a single pivot even while zooming.
  const ry=(151-725)*k,top=ry-103*k;
  glow(0,3,287,'163,77,255',.50);
  const link=(i,front=false)=>{
   c.save();c.translate(0,top-12-i*28);
   const rx=i%2?11:5,ry=19;
   c.beginPath();c.ellipse(0,0,rx,ry,0,front?-.05:0,front?PI*.97:PI*2);
   const metal=grad(-rx,-ry,rx,ry,'#914439','#ffce75','#fff7cf','#a3452a','#ffe299');
   c.lineCap='round';c.strokeStyle='#431d38';c.lineWidth=8;c.stroke();
   c.strokeStyle=metal;c.lineWidth=5.7;c.stroke();
   c.strokeStyle='#fff6d1';c.lineWidth=1.6;c.beginPath();c.ellipse(0,0,rx-1,ry,0,front?.49:3.2,front?1.86:4.75);c.stroke();c.restore()
  };
  for(let i=14;i>=0;i--)link(i);
  c.save();c.shadowColor='#160a34ab';c.shadowBlur=22;c.shadowOffsetY=13;
  pendant(0,0,k);c.restore();link(0,true);
  for(const [x,y,at] of [[-343,-123,.72],[0,0,1.22],[303,-143,1.96],[-79,-640,2.32]]){
   const a=Math.exp(-((t-at)**2)/.022);
   if(a<.006)continue;
   glow(x*k,y*k,67,'255,190,101',.56*a);
   star(x*k,y*k,27*a,'#fff9d9',4,.1+t*.35);
   star(x*k,y*k,10*a,'white',4,t*.5)
  }
  c.restore()
 }
 c.save();
 if(t<2.95){
  sky(1.52-.14*t,918,414,art.academy);
  rect(0,0,1280,720,grad(0,0,1110,0,'#0b093fdd','#17154850','#27104716'));
  charm();sparkles(56);
  c.save();c.globalAlpha=ease(.32,.87)*(1-ease(2.04,2.64));c.translate(0,14*(1-ease(.32,.9)));
  heavy('19:40',884,295,60,paper,'center');rect(752,333,264,44,'#130f36ba',20);label('한강 운전연수장',884,356,27,gold,850,'center');c.restore();
  veil(.76*(1-ease(0,.5)),'#0a092a');
  streak((t-2.15)/.8,u=>[-60+1450*u,650-550*u-115*sin(u*PI)])
 }else if(t<6.72){
  sky(1.15,645,385);veil(.45,'#110e35');
  const panel=(id,mid,start,idx,color,dark,alias)=>{
   const a=1-(1-phase(start,start+.48))**4;
   if(a===0)return;
   c.save();c.translate(mid+(1-a)*(id==='y'?650:-650),0);
   const quad=[[id==='s'?-345:-145,0],[299,0],[id==='y'?345:145,720],[-299,720]];
   c.beginPath();for(const p of quad)c.lineTo(...p);c.closePath();c.clip();
   rect(-340,0,680,720,grad(0,0,95,680,dark,color,dark));
   for(let i=0;i<20;i++)line(-344,i*53+74,320,i*53-325,'#ffffff26',2);
   for(let j=0;j<3;j++)ring(32,264,186+27*j,'#ffffff52',j===1?7:2);
   const im=art[cast[id][2]],w=im.width/3,h=im.height/2;
   const d=id==='w'?631:610;
   c.drawImage(im,w*(idx%3),h*Math.floor(idx/3),w,h,16-d/2,45,d,d);
   rect(-330,410,660,310,grad(0,410,0,705,'#10102e00',dark,'#090c29'));
   c.save();c.translate(-150+70*(1-ease(start+.15,start+.64)),565);c.rotate(-.095);
   heavy(alias,0,33,id==='y'?35:47,'#ffffff25');label(cast[id][0],2,-6,57,paper,900);star(134,-15,16,color);
   label(cast[id][1],5,62,22,color,800);c.restore();c.restore();
   if(id!=='s')line(mid-145+(1-a)*(id==='y'?650:-650),0,mid-299+(1-a)*(id==='y'?650:-650),720,'#fff4df',5)
  };
  panel('s',196,2.95,2,'#ffcf76','#57233f','SUNMIN');
  panel('y',1084,3.53,5,'#6aeaf7','#102959','YOUNGWOO');
  panel('w',640,4.07,5,'#ffb9ec','#43206d','WONI');
  sparkles(26);streak((t-6.01)/.73,u=>[-45+1440*u,512-310*u+96*sin(u*PI)])
 }else if(t<10.12){
  actOneBossRoll(t);
  streak((t-9.60)/.53,u=>[-56+1420*u,552-394*u+22*sin(u*PI)])
 }else{
  const a=1-(1-phase(10.12,10.84))**4;
  sky(1.23-.05*(t-10.12),660,376);veil(.32,'#110c38');
  rect(0,0,1280,720,grad(0,100,0,616,'#09063525','#1f12548c','#070e3900'));
  sparkles(73);glow(620,309,548,'151,80,255',.32);
  c.save();c.translate(640,336);c.rotate(-.067);c.scale(1.45-.45*a,1.45-.45*a);
  c.save();c.shadowBlur=24;c.shadowColor='#190932';heavy('STARLINE',0,12,164,'#753aad','center');c.restore();
  heavy('STARLINE',0,6,164,'#f589db','center');
  heavy('STARLINE',0,0,164,grad(0,-65,0,60,'#fffdf5','#ffefc2','#ffce79'),'center');
  star(487,-81,53,gold,4,.22);star(487,-81,27,paper,4,.22);star(-478,38,24,mint);
  c.globalAlpha=ease(10.46,10.94);
  label('나의 운전연수 아저씨',0,135,32,paper,900,'center');c.restore();
  streak((t-10.28)/.92,u=>[-106+1500*u,527-147*u-35*sin(u*PI)]);
  if(t>=12.42){c.save();c.globalAlpha=ease(12.42,13);rect(0,0,1280,720,'#090c29');c.restore()}
 }
 for(const cut of [2.95,6.72,10.12])if(Math.abs(t-cut)<.22)veil(.9*(1-smooth(Math.abs(t-cut)/.22)));
 const edge=35*(1-ease(11.9,12.9));rect(0,0,1280,edge,'#080c25');rect(0,720-edge,1280,edge,'#080c25');
 c.globalAlpha=1-ease(11.94,12.52);rect(1038,50,212,59,'#080d2ed1',30);
 label('건너뛰기   ››',1144,81,24,paper,800,'center');rect(0,716,1280*t/openingDuration,4,gold);
 c.restore()
}

// STARLINE • member sequence, followed by a separate book jacket browser.
// Portraits are static plates from lookbook v17. Motion belongs to the light and mattes.
const memberReel=14.5,soloTime=1.92;
const lineup=[
 ['원이','WONI',0,'#b9aaff','#5b419d','#20144c'],
 ['미나미','MINAMI',2,'#ffafca','#b54174','#4f153b'],
 ['제나','ZENA',4,'#ffd485','#af4657','#491a36'],
 ['리브','LIV',6,'#94ebff','#217aaa','#0b2c58'],
 ['메이','MAY',8,'#9cffe3','#168280','#0c3447']
];
const jackets=[
 ['나의 운전연수 아저씨',[0],0,'academy'],
 ['갸루 수업',[2],1,'studio'],
 ['사투리의 고수',[24],3,'wave'],
 ['거제 야호!',[14],4,'sea'],
 ['저희도 리센느입니다',[6,8],4,'studio'],
 ['갸루의 뿌리를 찾아서',[18],2,'city'],
 ['천년의 신라공주',[4],2,'moon'],
 ['언니 나 빼고 촬영 갔어?',[32,6],3,'studio'],
 ['4인조 걸그룹 리센느',[2,4,6,8],0,'wave'],
 ['원이를 찾아서',[0],3,'moon'],
 ['LOVE ATTACK',[2,4,0,6,8],1,'final']
];
const isReel=()=>scene==='opening'||scene==='actOpening';
function endReel(){
 if(scene==='opening'){setScene('title');return}
 if(scene==='actOpening'){remember('intro');setScene('intro')}
}
const slide=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
function cutPlate(id,x,y,h){
 const im=art['cards/p'+id],w=im.width*h/im.height;
 c.drawImage(im,x-w/2,y,w,h)
}
function orbit(x,y,rx,ry,rot,col,width=2,start=0,end=PI*2){
 c.beginPath();c.ellipse(x,y,rx,ry,rot,start,end);c.lineWidth=width;c.strokeStyle=col;c.stroke()
}
function glints(t,n,w,h){
 for(let i=0;i<n;i++){
  const k=i*7.39,sz=(i%6===0?9:3)*(.72+.38*sin(k+t*2.8));
  star((31+k*78+t*(8+i%15))%w,(h*9+67+k*51-t*(6+i%8))%h,sz,i%3?'#ffefdda9':'#ffffffee',4,.21)
 }
}
function lightRun(t,amp=1){
 if(t<0||t>1.4)return;
 const point=v=>[-160+1650*v,624-460*v-120*amp*sin(v*PI*1.35)];
 const [x,y]=point(t);
 for(let i=0;i<3;i++){
  c.beginPath();for(let j=0;j<=64;j++){const p=point(t-.5+j/128);c.lineTo(p[0],p[1]+(64-j)*(i-1)*.32)}
  c.lineWidth=[3,8,2][i];c.strokeStyle=grad(x-815,0,x,y,'#f8acff00',['#83ffff','#fff4b3','#ffafde'][i]);c.stroke()
 }
 glow(x,y,108,'255,193,117',.92);star(x,y,65,'#fff4bb',4,.22);star(x,y,31,'white',4,-.45)
}
function wordmark(x,y,k){
 c.save();c.translate(x,y);c.rotate(-.054);c.scale(k,k);
 c.shadowColor='#1a0c4f';c.shadowBlur=23;heavy('STARLINE',0,11,153,'#873990','center');c.shadowBlur=0;
 heavy('STARLINE',0,6,153,'#ff95c1','center');
 heavy('STARLINE',0,0,153,grad(0,-57,0,56,'#fff','#fff6d3','#ffce83'),'center');
 star(447,-74,49,'#ffe49d',4,.22);star(447,-74,27,'white',4,.22);star(-448,46,21,mint);
 c.restore()
}
function soloPlate(i,t){
 const [name,en,id,light,mid,dark]=lineup[i],p=slide(t/.36),side=i%2===0?1:-1;
 const face=640+side*277,tx=640-side*336;
 rect(0,0,1280,720,grad(0,0,1280,700,dark,mid,dark));
 c.save();c.globalAlpha=.21;c.drawImage(art.city,0,0,1280,720);c.restore();
 c.save();c.translate(face,350);c.rotate(-.19);
 for(let j=0;j<4;j++)orbit(0,0,304+j*29+t*7,304+j*29+t*7,0,light+(j?'69':'cc'),j?1:3);
 star(0,0,435,light+'4b',5,t*.16);
 c.restore();
 const va=tx-48*side*(1-p);
 c.save();c.translate(va,343);c.rotate(-.102);
 c.font='900 181px "Arial Black",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=1.5;c.strokeStyle=light+'50';
 for(const j of [-1,1])c.strokeText(en,5,j*166,625);
 c.restore();
 c.save();c.beginPath();c.rect(face-430,0,860,720);c.clip();
 cutPlate(id,face,0,891);c.restore();
 rect(0,0,1280,720,grad(0,539,0,744,'#100d3c00',dark+'cd'));
 c.save();c.translate(va,353);c.rotate(-.102);
 c.shadowColor=dark;c.shadowBlur=22;
 const size=en.length>5?110:139;
 heavy(en,0,0,size,paper,'center');c.shadowBlur=0;
 c.fillStyle=light;rect(-152,-116,304,3,light);star(-159,-115,9,paper);star(159,-115,9,paper);
 heavy('R E S C E N E     /     0'+(i+1),0,-143,21,light,'center');
 label(name,0,103,41,paper,900,'center');
 for(let j=0;j<5;j++)star((j-2)*27,162,j===i?12:6,j===i?gold:light+'99',4,.14);
 c.restore();
 orbit(641,380,790,236,-.35,light+'aa',2,.22,2.45);
 glints(t+i*2,45,1280,720);
 lightRun((t-1.29)/.73,i%2?.6:1);
}
function ensemble(t){
 rect(0,0,1280,720,grad(0,0,0,720,'#101035','#5150af','#f295af'));
 c.save();c.globalAlpha=.55;c.drawImage(art.city,0,0,1280,720);c.restore();
 glow(641,270,619,'251,189,255',.6);
 for(let i=0;i<4;i++)orbit(640,350,509+i*103,228+i*42,-.18,'#fff5c86e',1.5);
 const order=[[6,130,114,541],[8,1150,114,541],[2,365,68,609],[4,915,68,609],[0,640,33,691]];
 for(const [j,[id,x,y,h]] of order.entries()){
  const u=slide((t-j*.13)/.42);
  if(!u)continue;
  c.save();c.beginPath();c.rect(0,720*(1-u),1280,720);c.clip();
  cutPlate(id,x,y,h);c.restore()
 }
 rect(0,0,1280,720,grad(0,380,0,714,'#100b3500','#191040a3','#0d0d32'));
 glints(t,64,1280,720);
 const a=slide((t-1.06)/.52);
 c.save();c.globalAlpha=a;wordmark(640,535+42*(1-a),.85);
 heavy('R   E   S   C   E   N   E',640,650,24,gold,'center');c.restore();
 lightRun((t-.83)/1.05,.15);
}
function renderMainReel(t){
 c.save();
 const i=Math.floor(t/soloTime),q=t-i*soloTime;
 if(i<5)soloPlate(i,q);else ensemble(t-5*soloTime);
 const cut=1-slide(q/.24);
 if(i>0&&i<=5&&cut>0){
  const x=1450*cut;
  poly([[-230,0],[x,0],[x-310,720],[-320,720]],'#fff7dc');
  poly([[x,0],[x+60,0],[x-250,720],[x-310,720]],'#ffbece')
 }
 if(t>14){c.globalAlpha=slide((t-14)/.5);rect(0,0,1280,720,'#090c29')}
 c.globalAlpha=1-slide((t-13.53)/.46);rect(1039,26,208,56,'#0b103ccc',28);
 label('건너뛰기   ››',1144,55,23,paper,800,'center');rect(0,716,1280*t/memberReel,4,gold);c.restore()
}
// The active book comes from progress. Browsing artwork never changes the save.
let jacketIndex=0,browseMusic=false;
const currentBook=()=>bookForChapter(Math.min(releasedChapters,completedChapters+1))-1;
function chooseJacket(d){browseMusic=true;if(!d){globalThis.starAudio?.cue('snap');return}globalThis.starAudio?.cue(d>0?'turnPage':'backPage');jacketIndex=(jacketIndex+d+jackets.length)%jackets.length;sync();globalThis.starAudio?.tick?.()}
function jacketTitle(i){return i===jackets.length-1?'최종장':(i+1)+'장'}
function jacketScene(i,t){
 const [name,ids,hue,kind]=jackets[i], [,,,hi,mid,lo]=lineup[hue];
 rect(0,0,562,482,grad(0,0,520,440,lo,mid,hi));
 if(kind==='academy'||kind==='city'){
  c.drawImage(kind==='academy'?art.academy:art.city,-128,0,857,482);
 }else if(kind==='sea'){
  rect(0,0,562,482,grad(0,0,0,375,'#2854b6','#ffb3ab','#ffdb99'));
  circ(121,175,67,'#fff2ce');rect(0,212,562,270,grad(0,212,0,412,'#65e3e8','#175b9f'));
  for(let j=0;j<55;j++)rect(j*153%551,215+j*37%161,13+j%41,2,'#fff2d799')
 }else if(kind==='moon'){
  circ(170,181,143,'#ffefbd');circ(170,181,129,'#ffc68e');
  for(let j=0;j<5;j++)orbit(302,242,199+j*24,238+j*26,-.52,hi+'90',2)
 }else if(kind==='wave'){
  for(let j=0;j<66;j++){const h=20+93*Math.abs(sin(j*.43)*cos(j*.12));rect(j*9,222-h,4,h*2,hi+'a3',2)}
 }else{
  for(let j=0;j<6;j++)poly([[j*120,-10],[j*120+36,-10],[j*150+80,449],[j*150-98,449]],hi+'50');
  for(let j=1;j<=4;j++)orbit(281,226,66*j,56*j,-.19,hi+'ae',3)
 }
 if(i===0){
  // Use the same full-resolution lookbook as the other jackets.
  const uncle=(id,cell,x,y,size)=>{
   const im=art['expressions/'+id+'-v3'],w=im.width/3,h=im.height/2;
   c.drawImage(im,cell%3*w,Math.floor(cell/3)*h,w,h,x-size/2,y,size,size)
  };
  c.save();c.shadowColor='#16113f91';c.shadowBlur=12;
  rect(0,0,562,237,grad(0,0,0,237,'#0b103d70','#26115300'));
  c.drawImage(art.retake,-6,5,221,219);
  c.drawImage(art['bari-art'],0,0,882,992,355,5,211,237);
  uncle('sunmin',2,103,135,260);uncle('youngwoo',5,457,133,264);
  cutPlate(0,279,45,360);c.restore()
 }
 else{
  const n=ids.length,h=[0,512,417,0,326,315][n];
  const indexes=n===5?[0,4,1,3,2]:ids.map((_,j)=>j);
  for(let j of indexes){
   const x=281+(j-(n-1)/2)*[0,0,225,0,127,103][n];
   const y=(n<4?8:78)+Math.abs(j-(n-1)/2)*22;
   cutPlate(ids[j],x,y,h)
  }
 }
 glints(t,18,562,482);
 rect(0,0,562,482,grad(0,251,0,474,'#080d3000','#080d30de','#080d30'));
 rect(23,319,102,39,hi,11);label(jacketTitle(i),74,340,22,ink,900,'center');
 label(i===currentBook()?'플레이 가능':'미리보기',140,340,21,paper,800);
 label(name,22,401,name.length>=13?33:39,paper,900);
 label(i===0?'한강 운전연수장   /   지하 연습실':i===jackets.length-1?'STARLINE    /    FINALE':'안원잘부    /    기획 시안',24,450,19,hi,800)
}
function libraryTitle(){
 c.drawImage(art.city,0,0,1280,720);
 rect(0,0,1280,720,grad(0,0,0,720,'#0c103875','#1c114356','#100c2fe3'));
 rect(0,0,1280,720,grad(0,0,810,0,'#0a1035d6','#100d310d'));
 glints(clock,42,1280,720);
 wordmark(316,161,.545);heavy('R   E   S   C   E   N   E',316,245,20,gold,'center');
 const cp=Math.min(completedChapters+1,releasedChapters);
 label(jacketTitle(currentBook())+'   /   '+((cp-1)%CHAPTERS_PER_BOOK+1)+'챕터     '+(cp===1?'첫 수업은 멈추는 법':cp===3?'리허설이 끝나지 않아':'별에 새겨진 연습실'),65,313,24,paper,850);
 c.save();c.translate(651,75);c.beginPath();c.roundRect(0,0,562,482,24);c.clip();jacketScene(jacketIndex,clock);c.restore();
 outline(651,75,562,482,24,'#fff6e0ad',2);
 for(const d of [-1,1]){
  const x=932+d*238;
  circ(x,620,34,'#0c123bcc');ring(x,620,34,'#a2cbff85',2);
  line(x-6*d,606,x+6*d,620,paper,4);line(x+6*d,620,x-6*d,634,paper,4)
 }
 label('장 미리보기',932,604,21,paper,750,'center');
 for(let j=0;j<jackets.length;j++){
  const x=932+(j-5)*24;
  if(j===jacketIndex)star(x,638,11,gold);else circ(x,638,4,'#bbc6e8aa')
 }
}

// Same-origin, pre-recorded clips.
const starAudio=(()=>{
 const buffers=new Map(),waits=new Map(),active=new Set(),last=new Map(),errors=[];
 const volume={retakeVO:.625,focusVO:.57,bariVO:.99,sweep:.29,snap:.28,shine:.36,panel:.33,down:.76,cable:.54,latch:.42,turnPage:.41,backPage:.39,greet:.32,menuIn:.31,menuOut:.33,veilOff:.49,focusLock:.38,focusBeam:.37,barrier:.35,swing:.45,ramWarn:.31,ramRush:.48,relay:.42,mic:.32,lens:.31,lensBreak:.25,ampBreak:.26,droneDown:.54,tap:.18,ok:.34,error:.31,pick:.40,buy:.45,clear:.58,step:.14,jump:.29,land:.28,dash:.70,hook:.40,ride:.47,drive:.57,finish:.79,jab:.56,knee:.65,turn:.74,star:.82,hurt:.54,break:.31,alert:.32,shot:.31,rush:.46,open:.37,crash:.62,shutter:.27};
 let master,music,fx,current=null,wanted='',version=0,previous='',strideAt=null,dim=false,blocked=false;
 const covers=['act01','gallery','act03','act04','act05','act06','act07','act08','act09','act10','act11'];
 const songs=new Set(['home','river','chase','gate','shop','puzzle',...covers]),seen=new Set();
 const reelCuts={
  opening:[[.09,'snap'],[1.92,'sweep'],[3.84,'sweep'],[5.76,'sweep'],[7.68,'sweep'],[9.60,'sweep'],[10.66,'shine']],
  actOpening:[[.34,'snap'],[2.17,'sweep'],[2.95,'panel'],[3.53,'panel'],[4.07,'panel'],[6.02,'sweep'],[6.72,'snap'],[6.94,'snap'],[7.16,'snap'],[9.62,'sweep'],[10.15,'shine']]
 };
 let marker=-1,resumePoint=null,voiceUntil=0;
 function cutSounds(){
  if(previous!==scene){
   marker=-1;
   for(const s of active)if(s.plate&&s.plate!==scene)try{s.stop()}catch{}
  }
  const cuts=reelCuts[scene];
  if(!cuts)return;
  while(cuts[marker+1]&&cuts[marker+1][0]<=elapsed+1e-6){
   const [at,k]=cuts[++marker];if(elapsed-at<.14)cue(k,.94)
  }

 }
 function decode(name){
  if(!audioClips[name])return Promise.resolve(null);
  if(!waits.has(name))waits.set(name,(async()=>{
   try{
    const b=await ac.decodeAudioData((await webMedia.audio(name)).slice(0));buffers.set(name,b);return b
   }catch(e){errors.push(name);return null}
  })());
  return waits.get(name)
 }
 function gain(parent,level){const g=ac.createGain();g.gain.value=level;g.connect(parent);return g}
 function ramp(g,level,dur=.045){
  const t=ac.currentTime,v=g.gain.value;g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(level,t+dur)
 }
 function wake(){
  if(document.hidden)return;
  try{
   if(!ac){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    ac=new C({latencyHint:'interactive'});
    const limiter=ac.createDynamicsCompressor();
    for(const [k,v] of Object.entries({threshold:-8,knee:6,ratio:9,attack:.003,release:.16}))limiter[k].value=v;
    limiter.connect(ac.destination);master=gain(limiter,.82);music=gain(master,.48);fx=gain(master,.9);
    for(const k of webMedia.initialFX)decode(k)
   }
   if(ac.state!=='running')ac.resume().catch(()=>{});
   if(blocked){blocked=false;ramp(master,.82,.05)}
   tick()
  }catch{errors.push('context')}
 }
 function hush(){
  if(!master)return;
  blocked=true;ramp(master,0,.015);for(const s of active){try{s.stop(ac.currentTime+.018)}catch{}}
 }
 function cue(name,weight=1){
  if(!audioClips[name]||!master||blocked||document.hidden||mode==='pause'||!(name in volume))return;
  const voice=name==='retakeVO'||name==='focusVO'||name==='bariVO',plate=reelCuts[scene]?scene:null;
  const stamp=ac.currentTime,interval=({step:.13,alert:.19,shot:.085,break:.06})[name]||.045;
  if(stamp-(last.get(name)??-100)<interval)return;
  last.set(name,stamp);
  function fire(b){
   if(!b||ac.currentTime-stamp>.18||blocked||document.hidden||(!voice&&active.size>=16)||plate&&scene!==plate)return;
   const s=ac.createBufferSource(),g=gain(fx,volume[name]*weight);s.buffer=b;s.connect(g);s.plate=plate;s.voice=voice;
   s.onended=()=>{active.delete(s);g.disconnect();s.disconnect()};active.add(s);s.start();
   if(voice){voiceUntil=ac.currentTime+b.duration;ramp(music,.115,.033);music.gain.setTargetAtTime(.48,voiceUntil,.13)}
   else if(ac.currentTime>voiceUntil&&['turn','star','crash','finish','down'].includes(name)){
    const t=ac.currentTime;ramp(music,.19,.025);music.gain.setTargetAtTime(dim?.23:.48,t+.11,.09)
   }
  }
  const clip=name;
  if(buffers.has(clip))fire(buffers.get(clip));else decode(clip).then(fire)
 }
 function change(name){
  wanted=name;const token=++version;
  decode(name).then(b=>{
   if(!b||token!==version)return;
   const t=ac.currentTime;
   if(current){
    if(name==='shop'||name==='puzzle')resumePoint={key:current.name,offset:(t-current.started)%current.s.buffer.duration};
    ramp(current.g,0,.32);current.s.stop(t+.34)
   }
   const offset=['shop','puzzle'].includes(current?.name)&&resumePoint?.key===name?resumePoint.offset:0;
   const s=ac.createBufferSource(),g=gain(music,0);s.buffer=b;s.loop=true;s.connect(g);
   s.onended=()=>{s.disconnect();g.disconnect()};s.start(t,offset);ramp(g,1,.30);current={s,g,name,started:t-offset,offset};
   // Keep only a few long decoded loops on mobile.
   seen.add(name);
   for(const k of [...buffers.keys()].filter(k=>songs.has(k))){
    if([...buffers.keys()].filter(n=>songs.has(n)).length<=4)break;
    if(k!==wanted&&k!==resumePoint?.key){buffers.delete(k);waits.delete(k)}
   }
  })
 }
 function tick(){
  if(!master||blocked||document.hidden)return;
  const game=scene==='game',bossTime=game&&(underground?rail.boss:!field);
  const track=shopOpen?'shop':scene==='signal'?'puzzle':scene==='title'&&browseMusic?covers[jacketIndex]:scene==='title'||scene==='opening'||scene==='confirm'&&!underground?'home':bossTime?'gate':underground&&rail.take?'act09':underground?'chase':'river';
  cutSounds();
  if(wanted!==track)change(track);
  const quiet=exitBox.open||screenMap||mode==='pause'||mode==='lost'||['takeOpen','takeOutro','intro','arrival','theft','garage','bossTalk','recording','ending','gateOpen'].includes(scene);
  if(quiet!==dim){dim=quiet;if(ac.currentTime>=voiceUntil)ramp(music,dim?.23:.48,.20)}
  if(previous!==scene){
   if(scene==='title')cue('greet');
   if(['clear','clear2','clear3'].includes(scene))cue('clear');
   if(scene==='gateOpen')cue('open');
   if(scene==='recording')cue('shutter');
   previous=scene
  }
  const h=hero;
  const moving=game&&mode==='play'&&!shopOpen&&h.ground&&Math.abs(h.vx)>30&&!h.dash&&!h.attack&&!h.grab&&!h.hurt&&!h.link;
  const pos=moving?h.x:scene==='practice'&&practiceDirection()?practiceX:null;
  if(pos===null)strideAt=null;
  else if(strideAt===null||Math.abs(pos-strideAt)>240)strideAt=pos;
  else if(Math.abs(pos-strideAt)>(h.runDir?175:92)){cue('step',h.runDir?1.15:.9);strideAt=pos}
 }
 function hidden(){if(document.hidden){hush();if(ac)ac.suspend().catch(()=>{})}else if(ac)wake()}
 return {wake,cue,tick,hidden,preheat:keys=>ac&&Promise.all(keys.map(decode)),info:()=>({track:current?.name,version,wanted,dim,blocked,offset:current?.offset,seen:[...seen],loaded:[...buffers.keys()],errors,voices:active.size,state:ac?.state})}
})();
globalThis.starAudio=starAudio;

// ACT 01 · 03. Physics and recording share the same unpaused 120 Hz clock.
const takeNames=['거울 복도','조명 다리','복층 녹화실','편집 통로','최종 편집실'];
const takeFloors=[[0,520,1980],[1980,594,1110],[3090,520,7650],[3110,360,480],[4200,360,560],[5180,345,660],[6630,355,495],[7620,345,455]];
const takeDecks=takeFloors.map(([x,y,w],id)=>({x,y,w,id,platform:id>=3}));
const takeStarts=[[170,0],[3910,2],[6130,2],[9540,2]];
const takeGates=[[1450,2],[3780,6],[4950,9],[6010,13],[7240,16],[8220,19],[9350,20]];
const takeData=[
 ['cam',707,451,0,60],['cam',1220,384,0,63],
 ['cam',3220,280,3,72],['mic',3270,473,2,72],['cam',3540,296,3,82],['mic',3640,473,2,78],
 ['cam',4250,438,2,82],['mic',4520,311,4,82],['cam',4770,426,2,82],
 ['mic',5180,476,2,84],['relay',5560,279,5,63],['cam',5580,451,2,105],['cam',5780,288,5,82],
 ['cam',6510,423,2,84],['mic',6760,309,6,84],['cam',7030,448,2,88],
 ['mic',7560,474,2,84],['cam',7790,271,7,86],['cam',8040,424,2,88],['ram',8940,465,2,176]
];
const takeStars=[[2290,213,2420,335],[2780,172,3098,360],[4140,184,4300,360],[5140,176,5330,345],[6580,187,6710,355],[7520,166,7680,345],[8530,201,8610,317]];
const reelStars=[[9700,176],[10090,178],[9900,365]];
function readTake(s){
 if(!s||!Number.isInteger(s.cp)||!takeStarts[s.cp]||!Number.isInteger(s.mask)||s.mask<0||typeof s.bridge!=='boolean')return null;
 const must=[0,6,13,20][s.cp],max=[6,13,20,20][s.cp];
 if(s.mask>killedThrough(max)||(s.mask&killedThrough(must))!==killedThrough(must))return null;
 if(s.bridge&&(s.mask&3)!==3||!s.bridge&&s.mask>3)return null;
 for(const [,i] of takeGates)if(s.mask>>i&&(s.mask&killedThrough(i))!==killedThrough(i))return null;
 if((s.mask&2048)&&!(s.mask&1024))return null;
 return {cp:s.cp,mask:s.mask,bridge:s.bridge}
}
function enterTake(){
 if(completedChapters<2||drill)return;
 const replay=completedChapters>=3,resume=!replay&&readTake(takeSlot);
 railDecks=takeDecks;underground=true;message=null;confirmFromMap=screenMap=false;
 rail={take:true,replay,cp:0,mask:0,bridge:false,...(resume||{}),seen:new Set(),falls:0};
 spawnTake(false);
 if(resume)return playBari();
 lines=[seat?act('shock',['y','원이야, 화면 속 네가 나 봤어.','나한테 뭐 잘못한 거 있니?']):act('shock',['s','원이야, 저기 너 또 온다.','방금 나랑 눈 마주쳤어.']),
 act('dry',['w','삼촌, 앞 좀 보세요.','진짜 저는 여기 있잖아요.'])];setScene('takeOpen')
}
function takeEnding(){
 lines=[act('shock',['y','원이야, 뒤에 또 너 있는 거 아니지?']),act('neutral',['w','거울 좀 봐 주세요. 뭐 보여요?']),
 act('dry',['y','……나.']),act('laugh',['w','그럼 됐어요. 안전벨트 매세요.']),act('shock',['s','잠깐. 우리 어디 가는데?']),
 act('laugh',['w','멤버들 데리러요.','이번엔 제가 운전할게요.'])];setScene('takeOutro')
}
function spawnTake(restore){
 const r=rail,[x,id]=takeStarts[r.cp];
 reset();field=true;mode='play';restoreT=gateT=0;screenMap=false;fade=restore?.28:0;
 Object.assign(hero,{x,y:520,floor:id,buffer:0,coyote:0,link:null});resetFoes();locked=false;message=null;
 Object.assign(r,{boss:false,finish:0,radio:null,queue:[],trace:[],echo:null,recWait:1.3,checkpointFlash:0,escaped:false,firstStar:false,lastStar:-1});
 foes=takeData.map(([kind,x,y,floor,full],id)=>({kind,x,y,baseY:y,floor,full,id,hp:r.mask&(1<<id)?0:full,room:false,armored:true,
 delay:1.19+id%3*.34,warn:0,angle:0,blink:0,state:'guard',timer:.78,dir:-1}));
 boss={x:10400,y:439,state:'idle',hp:90,full:90,phase:1,hit:0,t:0,trail:[],cut:-1};
 cam={x:clamp(x-350,0,9460),y:0,base:520,lead:0};
 if(restore){r.falls++;say('저장 지점으로 돌아왔어요',1)}
 sync()
}
function takeActive(m){
 const i=m.id;
 if(i<2)return true;
 if(i<6)return rail.bridge&&passed(2);
 if(i<13)return rail.cp===1&&(i<9||passed(9));
 return rail.cp===2&&(i<16||passed(i<19?16:19))
}
function takeZone(){return rail.cp?rail.cp+1:hero.x<1450?0:1}
function takeAimLimit(){return takeZone()===0||rail.echo?1:2}
function takeTalk(id,...rows){
 if(rail.seen.has(id))return;
 rail.seen.add(id);rail.queue.push(...rows)
}
function takePoint(i){
 if(i<=rail.cp)return;
 rail.cp=i;rail.checkpointFlash=1.5;hero.hp=maxHealth();chargeDash(hero);shots=[];rail.echo=null;rail.trace=[];
 globalThis.starAudio?.cue('ok');storeBari()
}
function takeTarget(){
 const h=hero,r=rail;
 if(h.grab||h.hurt||restoreT||r.finish||r.escaped)return -1;
 if(r.boss){
  if(h.link?.kick||!boss.hp||boss.state==='change')return -1;
  if(boss.state==='return')return h.link?.i===boss.back?-1:boss.back;
  if(boss.state==='warn')return h.link?.i===boss.safe?-1:boss.safe;
  if(h.link&&['play','copy','weak'].includes(boss.state))return -1;
  if(h.link?.i===2||!h.link&&h.y>391)return boss.safe??0;
  return 2
 }
 if(h.link)return h.link.i===0?1:-1;
 if(passed(2)&&h.x>=1980-465*reachFactor()&&h.x<3080)return r.firstStar&&h.x>=2350?1:0;
 return takeAim().star
}
// Use the same chest pivot and world-space units for BOTH kinds of target.
// The route of the bridge and mandatory safe stars belong to takeTarget above.
function takeDistance(x,y,d){
 const dx=x-hero.x;
 return Math.hypot(dx,y-(hero.y-54))+(d&&dx*d<0?4096:0)
}
function takeAim(){
 const h=hero,r=rail,d=signDir(),mob=targetMob(d);
 const star=takeStars.findIndex(([x,y],i)=>i>=2&&r.bridge&&passed([0,0,6,9,13,16,19][i])&&
  h.x>=[0,0,3860,4950,6080,7240,8220][i]&&x-h.x<=510*reachFactor()&&h.x<=x+125&&
  h.y>=y+45&&(r.lastStar!==i||h.y>395&&(d!==0||keys.stick)));
 if(star<0)return {star:-1,mob};
 const [sx,sy]=takeStars[star];
 if(keys.stick){
  const dist=stickDistance(sx-h.x,sy-h.y+54);
  if(!Number.isFinite(dist)||mob&&stickDistance(mob.x-h.x,mob.y-h.y+54)<dist)return {star:-1,mob}
  return {star,mob:null}
 }
 if(d&&mob&&takeDistance(mob.x,mob.y,d)<takeDistance(sx,sy,d))return {star:-1,mob};
 return {star,mob:null}
}
function fieldKickTarget(h){
 let best=null,score=Infinity;
 for(const m of foes){
  if(!available(m)||railProtected(m))continue;
  const dx=m.x-h.x,dy=m.y+53-h.y,d=Math.hypot(dx,dy);
  if(d>535||m.x<cam.x+18||m.x>cam.x+1262)continue;
  const weight=d+(dx*(signDir()||1)<-32?145:0);
  if(weight<score){best=m;score=weight}
 }
 return best
}
function takeThrust(h,l,m){
 const dir=m?Math.sign(m.x-h.x)||1:signDir()||1;
 const wall=rail.boss?boss.x:takeGates.find(([,n])=>!passed(n))?.[0]??9490;
 const x=clamp(m?m.x-54*dir:h.x+265*dir,takeStarts[rail.cp][0]-120,wall-34);
 const y=m?Math.min(520,m.y+53):h.y;
 h.dir=dir;h.ground=false;h.vx=h.vy=h.land=h.coyote=h.cd=0;h.kickGrace=0;
 h.link=Object.assign(l,{touchHeld:false,kick:true,t:0,ox:h.x,oy:h.y,dx:x-h.x,dy:y-h.y,dir,mark:m,
  angle:Math.atan2(y-h.y,Math.abs(x-h.x))});
 globalThis.starAudio?.cue('ride',.56)
}
function fieldStarWindow(h){
 return !rail.boss&&!h.grab&&!h.link&&h.kickGrace>0&&!h.hurt&&!restoreT&&!h.attack&&!h.dash
}
function dropTakeStar(h){
 h.link=null;h.vx=70;h.vy=15;h.kickGrace=.42
}
function takeLink(i){
 const h=hero,flight=rail.boss?reelStars[i]:takeStars[i], [sx,sy,x=sx,y=sy+105]=flight;
 h.kickGrace=0;h.attack=null;resetFree(h);h.zQueue=[];h.vx=h.vy=h.dash=h.coyote=h.releasePose=0;h.ground=false;h.dir=Math.sign(x-h.x)||1;
 h.link={rt:true,i,sx,sy,x,y,ox:h.x,oy:h.y,t:0,dir:h.dir};
 globalThis.starAudio?.cue('cable');globalThis.starAudio?.cue('ride',.6);logs.push('takeStar'+i)
}
function takeAction(k){
 const h=hero,l=h.link,r=rail,b=boss;
 if(r.finish||r.escaped)return true;
 if(!l&&h.grab)return false;
 if(!l&&k==='hit'&&fieldStarWindow(h)){
  takeThrust(h,{rt:true},fieldKickTarget(h));return true
 }
 if(!l)h.kickGrace=0;
 if(l?.kick)return true;
 if(l?.touchHeld&&l.hang){
  if(k==='hit'&&l.i!==0){takeThrust(h,l,fieldKickTarget(h));return true}
  if(k==='jump'||k==='dash'){
   if(k==='dash'&&!h.stock)return true;
   h.link=null;h.vy=0;h.coyote=k==='jump'?.09:0;return false
  }
 }
 if(!r.boss&&l&&k==='hit'){
  l.armed=true;if(l.i===0)l.queued=true;return true
 }
 if(r.boss&&!l&&b.queued&&b.state==='rec'&&k==='hit'){b.queuedKick=true;return true}
 if(k==='hook'){
  if(l&&!l.hang){
   if(!r.boss&&l.i===0)l.queued=true;
   if(r.boss&&b.state==='return'&&l.i!==b.back){takeLink(b.back);h.link.armed=l.armed}
   return true
  }
  if(r.boss&&b.state==='rec'&&b.t<=.26){b.queued=true;return true}
  const i=takeTarget();if(i>=0){takeLink(i);if(l?.armed)h.link.armed=true;return true}
 }
 if(r.boss&&l){
  if(k==='hit'){
   if(['warn','play','return','copy','weak'].includes(b.state))l.armed=true;
   else l.buffer=.4
  }
  if((k==='jump'||k==='dash')&&!l.kick){h.link=null;h.vy=30;return false}
  return true
 }
 return false
}
function takeRide(h){
 const l=h.link,b=boss;
 if(l.kick){
  const t=Math.min(1,++l.t/26),f=t*(.58+.42*t);
  h.x=l.ox+l.dx*f;h.y=l.oy+l.dy*f;
  if(t>=1){
   const m=l.mark;
   h.link=null;h.releasePose=.115;h.vy=85;h.vx=0;h.cd=0;
   if(m&&(rail.boss?b.state==='weak':available(m)&&!railProtected(m))&&
      Math.hypot(h.x+54*l.dir-m.x,h.y-53-m.y)<25){
    h.lance={x:m.x,y:m.y,dir:l.dir,angle:l.angle,at:time,length:Math.hypot(l.dx,l.dy)};
    if(rail.boss){b.opened=true;takeHit(attackValue(38))}
    else{
     h.floor=m.floor;h.zSeen|=1<<m.id;
     breakMob(m,'star',1,true);combatLog.push(['starKick',m.id,m.hp])
    }
    globalThis.starAudio?.cue('star');hold=10*dt;shake=6
   }
  }
  return
 }
 if(l.buffer>0)l.buffer-=dt;
 if(!l.hang){
  const t=Math.min(1,++l.t/77),u=t*t*(3-2*t);
  h.x=l.ox+(l.x-l.ox)*u;h.y=l.oy+(l.y-l.oy)*u-47*sin(PI*t);
  if(t<1)return;
  globalThis.starAudio?.cue('latch');l.hang=true;l.t=0;
  if(!rail.boss&&l.i===0)rail.firstStar=true;
  if(!rail.boss&&l.i===1){rail.bridge=true;storeBari()}
  if(!rail.boss)rail.lastStar=l.i
 }
 if(!rail.boss){
  if(l.i===0&&l.queued){takeLink(1);h.link.armed=l.armed;h.link.touchHeld=l.touchHeld;return}
  if(l.i!==0&&l.armed){takeThrust(h,l,fieldKickTarget(h));return}
  if(l.touchHeld){h.y=l.y-3*(1-cos(++l.t/25));return}
  if(l.i===0){
   if(++l.t<135){h.y=l.y+4*sin(l.t/22);return}
   h.link=null;h.vx=70;h.vy=15;return
  }
  dropTakeStar(h);return
 }
 h.dir=1;h.y=l.y+3*sin(++l.t/24);
 if(b.state==='weak'&&(l.armed||l.buffer>0))takeThrust(h,l,b)

}
function takeHit(d){
 const b=boss;if(!b.hp||b.state!=='weak')return;
 b.hp=Math.max(0,b.hp-d);b.hit=.12;float('−'+d,b.x,b.y-82,gold,true);
 if(b.hp)return;
 hero.attack=null;resetFree(hero);b.trail=[];b.ghost=null;b.second=null;b.cut=-1;b.state='change';b.t=1.1;
 emit('plasma-explosion',b.x,b.y,1.3,1,1.22);globalThis.starAudio?.cue('crash');
 if(b.phase===3){
  rail.finish=1.15;clearMovement();hero.link=null;hero.lance=null;hero.releasePose=0;shots=[];trail=[];rail.echo=null;sync()
 }
}
function takeSample(){const h=hero;return {x:h.x,y:h.y,dir:h.dir,run:h.phase,air:!h.ground}}
function takeTouch(p){
 const h=hero,source=rail.boss?boss:rail.echo;
 if(!source||source.caught||h.grab&&!h.grab.latched)return;
 if(!p||h.ifr||h.dash||h.link?.kick||Math.abs(h.x-p.x)>42||Math.abs(h.y-p.y)>72)return;
 if(h.link){h.link=null;h.vy=80}
 source.caught=true;
 fieldDamage({id:'echo'})
}
function takeState(state,seconds){
 const b=boss;b.state=state;b.t=b.span=seconds;
 if(state==='rec'){b.caught=false;b.trail=[];b.opened=false;b.cut=-1;b.safe=0;b.second=b.ghost=null;b.queued=b.queuedKick=false;globalThis.starAudio?.cue('shutter')}
 if(state==='warn'){
  const clearance=([x,y])=>Math.min(...b.trail.map(p=>Math.hypot(x-p.x,y+105-p.y)));
  const scores=reelStars.map(clearance);
  b.safe=scores[0]>=scores[1]?0:1;
  if(hero.link?.i===b.safe)b.safe=1-b.safe;
  b.cut=b.phase===2?1-b.safe:-1;
  globalThis.starAudio?.cue('alert');if(b.queued){takeLink(b.safe);hero.link.armed=!!b.queuedKick}
 }
 if(state==='play'){globalThis.starAudio?.cue('sweep');if(hero.link?.i===b.cut)hero.link=null}
 if(state==='weak'&&b.caught){
  b.ghost=b.second=null;b.trail=[];b.cut=-1;
  if(hero.link){hero.link=null;hero.vy=90}
  takeState('miss',1.15);return
 }
 if(state==='weak'){b.ghost=b.second=null;b.trail=[];b.cut=-1;globalThis.starAudio?.cue('open')}
}
function takeBossTick(){
 const b=boss,h=hero;
 b.hit=Math.max(0,b.hit-dt);
 if(b.state==='rec')b.trail.push(takeSample());
 if(b.state==='play'){
  b.ghost=b.trail[clamp(Math.floor((1-b.t/b.span)*b.trail.length),0,b.trail.length-1)];takeTouch(b.ghost)
 }
 if(b.state==='copy'){b.ghost=b.second;takeTouch(b.ghost)}
 if(b.state==='weak'&&b.opened&&h.attack&&freeContact(h.attack)&&h.dir===1&&b.x-h.x<116&&Math.abs(h.y-53-b.y)<80){
  const a=h.attack;a.hit=true;freeImpact(h,a,b.x,b.y);takeHit(attackValue(freeDamage(a)));if(!b.hp)return
 }
 // Honour a kick initiated during an open core, even on the last frame.
 if(b.state==='weak'&&h.link&&(h.link.kick||h.link.armed)&&b.t<=dt)return;
 if((b.t-=dt)>1e-7)return;
 switch(b.state){
  case 'change':b.phase++;b.hp=90;
  case 'ready':case 'miss':case 'weak':if(h.link){h.link=null;h.vy=90}takeState('rec',2);break;
  case 'rec':takeState('warn',1.2-b.phase*.1);break;
  case 'warn':takeState('play',1.6);break;
  case 'play':
   b.ghost=null;b.trail=[];
   if(b.phase===3){b.second=takeSample();b.back=h.y<376?2:(h.x<9900?1:0);takeState('return',1.05);globalThis.starAudio?.cue('alert')}
   else takeState('weak',1.65);break;
  case 'return':takeState('copy',.5);break;
  case 'copy':takeState('weak',1.65);break
 }
}
function stepTake(){
 const r=rail,h=hero,b=boss;
 if(h.kickGrace>0)h.kickGrace=h.hurt?0:h.kickGrace-dt;
 if(h.dash&&--h.dash===0)endDash();
 fx=fx.filter(f=>(f.t+=dt*f.speed)*effectInfo[f.name].fps<effectInfo[f.name].frames);
 txt=txt.filter(q=>(q.life-=dt)>0);
 if(r.finish){
  if((r.finish-=dt)<=0){r.finish=0;r.escaped=true;r.boss=false;fx=[];burst=[];sync()}return
 }
 if(r.escaped){clearMovement();h.dir=1;h.vx=172;h.x+=dt*172;h.walkPhase+=dt*172*299*.49/MOVE.walk;h.striding=true;if(h.x>=10645)takeEnding();return}
 if(h.y>670){restoreT=.31;clearMovement();globalThis.starAudio?.cue('down');return}
 if(r.radio)r.radio.t-=dt;
 if((!r.radio||r.radio.t<=0)&&r.queue.length){const [who,text]=r.queue.shift();r.radio={who,text,t:1.94}}
 r.checkpointFlash=Math.max(0,r.checkpointFlash-dt);
 for(const [x,n] of takeGates)if(!passed(n)){h.x=Math.min(h.x,x-34);break}
 h.x=Math.max(h.x,takeStarts[r.cp][0]-120);
 if(!r.bridge&&!h.link&&h.x>3010)h.x=3010;
 if(!r.cp&&h.x>1480)takeTalk('bridge',['y','원이야, 다음 별! 다음 별!'],['w','삼촌, 세 글자만요.'],['y','갈아타!']);
 if(h.x>=3860&&passed(6))takePoint(1);
 if(h.x>=6080&&passed(13))takePoint(2);
 if(h.x>=9460&&passed(20))takePoint(3);
 if(r.cp===3&&!r.boss&&h.ground&&h.x>9640){
  r.boss=true;r.queue=[];r.radio=null;r.trace=[];r.echo=null;shots=[];h.hp=maxHealth();chargeDash(h);
  cam.x=9460;takeState('ready',.78);
  if(!r.introduced){r.introduced=true;startBossIntro('retake');return}
 }
 if(r.boss)h.x=clamp(h.x,9500,b.x-52);
 if(!r.cp&&h.x<1450){r.trace.push(takeSample());if(r.trace.length>89)r.trace.shift()}
 if(r.cp===2&&!passed(19)){
  takeTalk('replay',['s','방금 네가 간 길로 쟤도 온다.'],['w','그럼 아래로 유도하고, 전 위로 갈게요.']);
  if(!r.echo&&(r.recWait-=dt)<=0)r.echo={t:0,path:[],p:null};
  const e=r.echo;
  if(e){
   e.t+=dt;
   if(e.t<=2)e.path.push(takeSample());
   else if(e.t>=3.1){e.p=e.path[Math.min(e.path.length-1,Math.floor((e.t-3.1)*150))];takeTouch(e.p)}
   if(e.t>=4.7){r.echo=null;r.recWait=1.4}
  }
 }else r.echo=null;
 if(!r.cp&&h.y>=593&&h.ground){say('안전망에서 Z로 별을 잡으세요',.45)}
 if(r.cp===2&&passed(19)&&!passed(20))takeTalk('ram',['ram','편집 중입니다. 정지선을 지켜 주세요!']);
 stepRam(foes[19]);updateEnemies();if(r.boss&&!restoreT)takeBossTick();
 const onBridge=h.x>1400&&h.x<2870;
 const goal=r.boss?9460:clamp(h.x-(onBridge?245:451)+signDir()*54,0,9460);
 cam.x+=clamp((goal-cam.x)*.085,-16,16)
}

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

// Browser-only loader. The local one-file edition never requests a URL.
const webMedia=(()=>{
 // Resolve against this shared script, independently of the chosen entry page.
 const root=new URL('../',document.currentScript.src);
 const asset=file=>new URL(file,root).href;
 const bitmaps=new Map(),clips=new Map(),ready=new Set(),pending=new Map();
 const box=$('boot'),status=$('statusText'),bar=$('download');
 const words=s=>s?s.split(' '):[];
 const initialFX=words('snap sweep shine');
 const groups={
  first:['city cards/p0',''],
  opener:['cards/p2 cards/p4 cards/p6 cards/p8','home snap sweep shine'],
  menu:['academy expressions/sunmin-v3 expressions/youngwoo-v3 retake bari-art','tap greet ok turnPage backPage menuIn menuOut error'],
  gallery:['cards/p14 cards/p18 cards/p24 cards/p32',''],
  store:['garage expressions/woni-v2','buy'],
  talk:['expressions/woni-v2 expressions/sunmin-v3 expressions/youngwoo-v3 star-charm','tap ok clear'],
  lesson:['academy drone star-charm','panel'],
  practice:['sunminIdle youngwooIdle sunminWalk youngwooWalk walk sprint','step'],
  garage:['garage',''],
  actions:['walk air guard kick sprint knee-drive rise-kick villains '+Object.keys(effectInfo).join(' '),
   'alert ampBreak break cable crash dash down drive error finish hook hurt jab jump knee land latch lens lensBreak menuIn menuOut mic ok open pick ride shot star step tap turn'],
  focus:['drone','focusVO droneDown focusBeam focusLock rush shutter'],
  rail:['walk bari-art','bariVO barrier swing ramRush ramWarn relay veilOff shutter'],
  take:['retake','retakeVO ramRush ramWarn relay veilOff shutter'],
 };
 const artFor=(key)=>{
  if(!bitmaps.has(key)){
   if(!images[key])throw Error('Unknown image '+key);
   const promise=new Promise((resolve,reject)=>{
    const img=new Image();img.decoding='async';
    img.onload=async()=>{try{if(img.decode)await img.decode()}catch{}art[key]=img;resolve()};
    img.onerror=()=>reject(Error(key));img.src=asset(images[key])
   });
   bitmaps.set(key,promise)
  }
  return bitmaps.get(key)
 };
 function audio(key){
  if(!clips.has(key))clips.set(key,fetch(asset(audioClips[key]),{credentials:'same-origin'}).then(r=>{
   if(!r.ok)throw Error(key);return r.arrayBuffer()
  }));
  return clips.get(key)
 }
 function group(name){
  if(ready.has(name))return Promise.resolve();
  if(pending.has(name))return pending.get(name);
  const [pics,fx]=groups[name],sounds=words(fx);
  const p=Promise.all([...words(pics).map(artFor),...sounds.map(k=>audio(k).catch(()=>null))]).then(async()=>{
   if(name!=='opener'&&sounds.length)await starAudio.preheat(sounds);
   ready.add(name)
  });
  pending.set(name,p);return p
 }
 let waiting=true,failed=false,stamp='',timer=0;
 function progress(value,label){
  status.textContent=label;bar.value=value;box.hidden=false
 }
 function fail(e){
  console.error('Loading failed',e.message);failed=waiting=true;clearTimeout(timer);
  box.hidden=false;bar.hidden=true;$('refreshPage').hidden=false;
  status.textContent='게임 자료를 불러오지 못했어요.\n인터넷 연결을 확인해 주세요.'
 }
 async function first(){
  progress(.08,'첫 장면을 불러오는 중…');
  await group('first')
 }
 async function opening(){
  box.classList.add('busy','preview');progress(.37,'오프닝을 준비하고 있어요…');
  let done=0;
  for(const k of [...words(groups.opener[0]).map(artFor),...words(groups.opener[1]).map(audio)]){
   const update=()=>{bar.value=.37+.63*(++done/8)};k.then(update,update)
  }
  await group('opener');box.classList.remove('preview');waiting=false
 }
 function needs(){
  if(shopOpen)return ['store'];
  if(scene==='opening')return [];
  if(scene==='title'||scene==='confirm')return jacketIndex?['menu','gallery']:['menu'];
  if(scene==='actOpening')return ['menu','talk','lesson'];
  if(scene==='signal')return ['garage'];
  if(scene==='practice')return ['lesson','practice'];
  if(scene==='game')return ['actions','talk',underground?(rail.take?'take':'rail'):'focus'];
  if(underground)return ['talk',rail.take?'take':'rail'];
  return ['lesson','talk',...(['garage','gateOpen'].includes(scene)?['garage']:[])]
 }
 function warm(...names){for(const name of names)group(name).catch(()=>{})}
 function warmMusic(key){audio(key).catch(()=>{})}
 function ahead(){
  if(shopOpen){if(beforeLesson){warm('lesson','talk');warmMusic('river')}return}
  switch(scene){
   case 'opening': warm('menu');break;
   case 'title': warm('gallery','store');break;
   case 'actOpening':case 'intro':warm('practice');break;
   case 'practice':case 'theft':warm('actions','focus');break;
   case 'garage':warmMusic('puzzle');break;
   case 'arrival':case 'takeOpen':warm('actions');break;
   case 'game':warmMusic('gate');if(!underground)warm('garage');break;
   case 'clear':warm('rail');warmMusic('chase');break;
   case 'clear2':warm('take');warmMusic('act09');break;
  }
 }
 function hold(){
  if(waiting||failed)return true;
  const id=[scene,shopOpen,jacketIndex,underground,rail?.take,drill].join('/');
  if(id===stamp)return false;
  stamp=id;
  const missing=needs().filter(k=>!ready.has(k));
  if(!missing.length){ahead();return false}
  waiting=true;let n=0;
  timer=setTimeout(()=>progress((n+.15)/missing.length,'다음 장면을 불러오는 중…'),115);
  Promise.all(missing.map(k=>group(k).then(()=>bar.value=++n/missing.length))).then(()=>{
   clearTimeout(timer);box.hidden=true;waiting=false;previous=undefined;carry=0;ahead()
  }).catch(fail);
  return true
 }
 // During a transition, only key releases pass through, so movement cannot stick.
 for(const event of ['keydown','pointerdown','click'])document.addEventListener(event,e=>{
  if(waiting&&e.target!==$('refreshPage')){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 return {audio,first,opening,initialFX,hold,fail}
})();

// A modal owns all input until dismissed. No checkpoint is written by this menu.
const exitBox=$('exitBox'),soundGate=$('startGate');
let awaitingStart=false;
function beginReel(){
 if(!awaitingStart)return;
 awaitingStart=false;soundGate.hidden=true;previous=undefined;carry=0;
 starAudio.wake()
}
function primeSound(){
 starAudio.wake();
 if(!ac||ac.state==='running')return;
 awaitingStart=true;
 const state=()=>{if(ac.state==='running'&&awaitingStart&&!soundGate.matches(':active'))beginReel()};
 ac.addEventListener('statechange',state);
 // Permit an ordinary asynchronous autoplay start without flashing the button.
 setTimeout(()=>{if(awaitingStart&&ac.state!=='running')soundGate.hidden=false;else state()},180)
}
soundGate.onclick=beginReel;

function askHome(){
 if(!loaded||exitBox.open||scene==='opening'||scene==='title'&&!shopOpen)return;
 clearMovement();walkKeys={};openingPointer=null;
 $('exitInfo').textContent=drill?'연습을 끝내고 홈으로 돌아가요. 본편 진행은 그대로예요.':saveOK?'구매한 스킬은 유지돼요. 이어하기는 마지막 저장 지점에서 시작해요.':'저장 공간을 사용할 수 없어요. 이 창을 닫으면 진행이 사라질 수 있어요.';
 exitBox.showModal();$('stay').focus();starAudio.cue('menuIn');starAudio.tick()
}
function dismissHome(leave){
 if(!exitBox.open)return;
 exitBox.close();previous=undefined;carry=0;
 clearMovement();walkKeys={};openingPointer=null;
 if(leave){
  shopOpen=beforeLesson=drill=underground=screenMap=confirmFromMap=false;
  rail=null;message=null;gateT=restoreT=0;locked=false;openT=0;
  spawn();setScene('title')
 }else{if(hero.grab&&!hero.grab.release)hero.grab.release=true;starAudio.cue('menuOut')}
 starAudio.tick();if(document.activeElement?.tagName==='BUTTON')document.activeElement.blur()
}
$('stay').onclick=()=>dismissHome(false);$('leave').onclick=()=>dismissHome(true);
exitBox.oncancel=e=>{e.preventDefault();dismissHome(false)};
document.addEventListener('keydown',e=>{
 if(!loaded||e.altKey||e.ctrlKey||e.metaKey)return;
 if(awaitingStart){
  e.stopImmediatePropagation();e.preventDefault();
  if(!e.repeat&&['Enter','NumpadEnter','Space'].includes(e.code))beginReel();return
 }
 if(exitBox.open){
  e.stopImmediatePropagation();
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)dismissHome(false)}
  else if(['ArrowRight','ArrowLeft'].includes(e.code)){e.preventDefault();$(e.code==='ArrowRight'?'leave':'stay').focus()}
  else if(e.code==='Enter'||e.code==='Space'){e.preventDefault();if(!e.repeat)dismissHome(document.activeElement===$('leave'))}
  else if(e.code!=='Tab')e.preventDefault();
  return
 }
 if(e.code==='Escape'&&!shopOpen&&!screenMap&&['game','practice','signal'].includes(scene)){
  e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)askHome();return
 }
 if(!e.repeat)starAudio.wake()
},true);
for(const event of ['pointerdown','pointerup','touchend'])document.addEventListener(event,()=>{
 if(loaded&&!awaitingStart&&!exitBox.open&&ac?.state!=='running')starAudio.wake()
},{capture:true,passive:true});
document.addEventListener('visibilitychange',starAudio.hidden);
window.addEventListener('pagehide',()=>{if(ac)ac.suspend().catch(()=>{})});
window.addEventListener('pageshow',()=>{if(ac)starAudio.wake()});

const control={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyZ:'hook',KeyX:'hit',ShiftLeft:'dash',ShiftRight:'dash'};
const playButtons=['left','right','jump','hit','hook','dash'];
const overlay=document.createElement('button');overlay.id='dialog';overlay.style.cssText='inset:0;width:100%;height:100%;z-index:2';cv.parentElement.appendChild(overlay);
function sync(){

 const shopBtn=$('shop');
 if(scene==='game'&&underground&&rail.finish){
  for(const id of [...playButtons,'shop','pause','map','again','restart'])$(id).hidden=true;
  overlay.hidden=true;return
 }
 shopBtn.hidden=shopOpen||scene!=='game'||mode!=='play';
 shopBtn.style.top=field?'7%':'2%';shopBtn.style.left=field?'15.8%':'17%';
 if(shopOpen||mode==='drillDone'){
  for(const id of [...playButtons,'pause','map','again','restart'])$(id).hidden=true;
  overlay.hidden=false;overlay.setAttribute('aria-label',shopOpen?(beforeLesson?'첫 수업 준비. 위아래로 선택, 엔터로 구매, Esc로 첫 수업 시작':'스킬 상점. 위아래로 선택, 엔터로 구매, Esc로 닫기'):'연습 완료. 엔터로 복귀');return
 }
 $('again').setAttribute('aria-label',underground?'타이틀로':'처음부터');
 $('map').setAttribute('aria-label',drill?'연습 종료':'경로 지도 열기 또는 닫기');
 let game=scene==='game',training=scene==='practice';
 for(const k of playButtons)$(k).hidden=thumbPad&&k==='right'||!(game&&mode==='play'||training&&['left','right'].includes(k));
 $('restart').hidden=!game||!['pause','lost','won'].includes(mode);
 $('map').hidden=!game||!field||mode==='pause';$('again').hidden=!game||!screenMap;
 $('pause').hidden=!game||screenMap;
 overlay.hidden=game||training;
 overlay.setAttribute('aria-label',isReel()?'오프닝 건너뛰기':scene==='title'?('시작 또는 이어하기. 좌우로 장 미리보기. '+jacketTitle(jacketIndex)+' '+jackets[jacketIndex][0]):scene==='clear'?'2챕터 시작':scene==='clear2'?'3챕터 시작':scene==='clear3'?'타이틀로':scene==='signal'?'깜빡이 따라 하기. 왼쪽, 양쪽, 오른쪽':choosing()?questions[choosing()].join(' 또는 '):scene==='confirm'?'다시 시작 확인':(lines[lineNo]||[]).slice(1).join(' '));
}
$('shop').onclick=openShop;$('map').onclick=()=>drill?leaveDrill():mapToggle();$('again').onclick=()=>{if(underground)return exitBari();confirmFromMap=true;screenMap=false;setScene('confirm')};
function resume(){snd();if(mode==='map'){mapToggle();return}if(mode==='lost'){reset();say('Z 연결 → X 킥',2)}mode='play';sync()}
function pause(){if(mode==='play'){mode='pause';clearMovement();sync()}else if(mode==='pause')resume()}
$('pause').onclick=()=>mode==='play'?askHome():resume();$('restart').onclick=resume;
// Keep touch ownership local to the target. Never latch a keyboard key
// or take ownership of the bosses' timed rides.
function tapGrab(stamp){
 if(mode!=='play'&&mode!=='ready'||introLocked()||hero.garageTicks||keys.hook)return;
 if(!field){
  if(hero.touchRope){detach();return}
  if(hero.rope)return;
  input('hook',true,stamp);
  if(hero.rope)hero.touchRope=true;
  keys.hook=false;
  return
 }
 const l=hero.link;
 if(l?.touchHeld&&l.hang&&l.i!==0){dropTakeStar(hero);return}
 const g=hero.grab;
 if(g?.touchHeld){g.touchHeld=false;releaseEnemy();return}
 if(g)return;
 input('hook',true,stamp);
 if(hero.grab){hero.grab.touchHeld=true;keys.hook=false}
 else{
  if(hero.link?.rt&&!rail.boss&&!hero.link.kick)hero.link.touchHeld=true;
  input('hook',false)
 }
}
// One captured finger can slide through neutral and reverse. Up and down
// NEVER synthesize a jump. A second touch is always free to use the action pad.
function bindStick(b){
 b.setAttribute('aria-label','조이스틱을 살짝 밀면 걷기, 끝까지 밀면 달리기. 위는 Z 조준. 아래로 밀고 점프하면 아래층으로 이동');
 let finger=null,owner=null,dir=0;
 function steer(next,stamp){
  if(dir===next)return;
  const send=(d,v)=>{const k=d<0?'left':'right';if(scene==='practice')practiceKey(k,v);else input(k,v,stamp)};
  if(dir)send(dir,false);
  dir=next;if(dir)send(dir,true)
 }
 function move(e){
  if(e.pointerId!==finger||keys!==owner)return;
  const rect=b.getBoundingClientRect();
  const x=(e.clientX-rect.left-rect.width/2)*2/rect.width,y=(e.clientY-rect.top-rect.height/2)*2/rect.height;
  const length=Math.hypot(x,y),active=length>(keys.stick ? .14 : .21);
  const a=active?{x:x/length,y:y/length,travel:Math.min(1,length/.68)}:null;
  const next=a&&Math.abs(a.x)>(dir ? .32 : .42)?Math.sign(a.x):0;
  // Two thresholds avoid gait flicker at the rim. Never use tap history
  // for the stick. Vertical aim alone cannot trigger movement or a jump.
  const continuing=next===dir&&keys.stick?.running;
  if(a)a.running=!!next&&Math.abs(a.x)>=.5&&length>=(continuing ? .52 : .65);
  keys.stick=a;
  steer(next,e.timeStamp/1000);
  if(scene==='game'&&dir&&signDir()===dir)hero.runDir=a.running?dir:0;
 }
 b.onpointerdown=e=>{
  e.preventDefault();
  if(finger!==null||scene==='game'&&(introLocked()||hero.garageTicks))return;
  finger=e.pointerId;owner=keys;b.setPointerCapture(finger);move(e)
 };
 b.onpointermove=move;
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
  if(finger!==e.pointerId)return;
  if(keys===owner){keys.stick=null;steer(0,e.timeStamp/1000)}
  dir=0;finger=owner=null
 }
}
for(const id of playButtons){
 const b=$(id);
 if(thumbPad){
  if(id==='right'){b.hidden=true;continue}
  const [x,y,w,h]=thumbGrid[id];
  b.style.left=(x-w/2)/12.8+'%';b.style.width=w/12.8+'%';
  b.style.height=h/7.2+'%';b.style.bottom=(720-y-h/2)/7.2+'%';
  if(id==='left'){bindStick(b);continue}
  // Overlap only the 1% seam so fractional CSS pixels cannot swallow a tap.
  b.style.clipPath='polygon(50% -1%,101% 50%,50% 101%,-1% 50%)';
  b.style.webkitClipPath=b.style.clipPath;
  if(id==='hook')b.setAttribute('aria-label','Z 별 타기 또는 적 잡기. 다시 탭하면 놓기')
 }
 let finger=null;
 b.onpointerdown=e=>{
  e.preventDefault();if(finger!==null)return;
  finger=e.pointerId;b.setPointerCapture(finger);
  if(scene==='practice'){practiceKey(id,true);return}
  snd();
  if(id==='hook'&&thumbPad){tapGrab(e.timeStamp/1000);return}
  input(id,true,e.timeStamp/1000)
 };
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
  if(finger!==e.pointerId)return;
  finger=null;
  if(scene==='practice')practiceKey(id,false);
  else if(scene==='game'&&keys[id])input(id,false)
 }
}
function skip(){
 const target=lines.findIndex((line,i)=>i>lineNo&&line[3]);
 if(target>=0){lineNo=target;selected=0;elapsed=0;sync();return}
 if(!choosing())finishLines()
}
let openingPointer=null;
overlay.onpointerdown=e=>{openingPointer=isReel()?e.pointerId:null};
overlay.onpointercancel=()=>{openingPointer=null};
overlay.onclick=e=>{
 const wasOpening=openingPointer!==null;openingPointer=null;
 if(wasOpening&&!isReel())return;
 const box=cv.getBoundingClientRect(),x=(e.clientX-box.left)*1280/box.width,y=(e.clientY-box.top)*720/box.height;
 if(!loaded)return;
 if(isReel())return endReel();
 if(shopOpen)return shopTap(x,y);
 if(mode==='drillDone'){if(y>462&&y<566&&x>=348&&x<=934)(x<640?startDrill:leaveDrill)();return}

 if(scene==='clear'&&y>651)return setScene('title');
 if(scene==='clear2'||scene==='clear3'){if(y>530&&y<630){if(x<628)(scene==='clear2'?enterBari:enterTake)();else advance()}else if(y>649)exitBari();return}

 if(scene==='clear'&&y>=570&&y<666){if(x>=814&&x<=1130)return startDrill();if(x>=167&&x<=460)return openShop()}
 if(scene==='signal'){signalTap(x,y);return}
 if(scene==='title'){
  if(e.detail!==0&&x>=635){
   if(y>=574&&y<=680){
    if(x<750)return chooseJacket(-1);
    if(x>1116)return chooseJacket(1);
    if(y>=614&&Math.abs(x-932)<132)return chooseJacket(Math.round((x-932)/24)+5-jacketIndex)
   }
   if(y>=75&&y<=557&&x<=1213)return chooseJacket(1);
   return
  }
  if(y>=441&&y<=507&&x>=62&&x<=573){if(x<=289)return openShop();if(x>=303)return startDrill();return}
  if((progress||spentSP(levels))&&inside(x,y,{x:365,y:590,w:232,h:66})){confirmFromMap=false;setScene('confirm');return}
  if(progress==='done'&&inside(x,y,{x:62,y:590,w:284,h:66}))return setScene('ending');
  if(e.detail===0||inside(x,y,{x:62,y:350,w:511,h:77})||(!progress&&!spentSP(levels)))advance();
  return
 }
 if(scene==='confirm'){
  if(inside(x,y,{x:353,y:394,w:267,h:66}))advance(0);
  else if(inside(x,y,{x:659,y:394,w:267,h:66}))advance(1);
  return
 }
 if(scene==='clear'){advance();return}
 if(choosing()){if(x<585&&x>50&&y>=260&&y<420)advance(y<342?0:1);return}
 if(x>=1040&&y<95)skip();else advance()
};
document.onkeydown=e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||!loaded)return;
 if(scene==='game'&&underground&&rail.finish){e.preventDefault();return}
 if(isReel()){
  if(['Space','Enter','KeyZ','Escape'].includes(e.code)){e.preventDefault();if(!e.repeat)endReel()}
  return
 }
 if(shopOpen){e.preventDefault();if(!e.repeat)shopKey(e.code);return}
 if(mode==='drillDone'){e.preventDefault();if(!e.repeat){if(e.code==='KeyR')startDrill();else if(['Escape','Enter','KeyT'].includes(e.code))leaveDrill()}return}
 if(drill&&['KeyT','KeyQ','Escape'].includes(e.code)){e.preventDefault();if(!e.repeat)leaveDrill();return}
 if(e.code==='KeyK'){e.preventDefault();if(!e.repeat)openShop();return}
 if(e.code==='KeyT'&&['title','clear'].includes(scene)){e.preventDefault();if(!e.repeat)startDrill();return}
 if(scene==='clear3'&&e.code==='KeyR'){e.preventDefault();if(!e.repeat)enterTake();return}
 if(scene==='clear2'&&e.code==='KeyR'){e.preventDefault();if(!e.repeat)enterBari();return}
 if(scene==='clear'&&e.code==='Escape'){e.preventDefault();setScene('title');return}
 if((scene==='clear2'||scene==='clear3')&&e.code==='Escape'){e.preventDefault();exitBari();return}
 if(scene!=='game'){
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(!['Space','Enter','KeyZ','KeyR','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyA','KeyD','Digit1','Digit2','KeyN','Escape'].includes(e.code))return;
  e.preventDefault();if(e.repeat)return;
  if(scene==='signal'){signalKey(e.code);return}
  if(scene==='title'&&['ArrowRight','ArrowLeft'].includes(e.code)){chooseJacket(e.code==='ArrowRight'?1:-1);return}
  if(scene==='title'&&e.code==='Escape'){jacketIndex=currentBook();browseMusic=false;globalThis.starAudio?.cue('backPage');sync();return}
  if(scene==='title'&&(progress||spentSP(levels))&&e.code==='KeyN'){confirmFromMap=false;setScene('confirm');return}
  if(scene==='practice'){if(e.code==='KeyR')setScene('practice');else if(control[e.code])practiceKey(control[e.code],true);return}
  if(choosing()||scene==='confirm'){
   if(e.code==='Digit1'||e.code==='Digit2')advance(e.code==='Digit1'?0:1);
   else if(e.code.startsWith('Arrow'))selected=1-selected;
   else if(e.code==='Escape'&&scene==='confirm')advance(0);
   else if(['Enter','Space','KeyZ'].includes(e.code))advance();
  }else if(e.code==='Escape'&&scene!=='title'&&scene!=='clear')skip();
  else if(['Enter','Space','KeyZ'].includes(e.code))advance();
  return
 }
 if(e.code==='Tab'||e.code==='KeyQ'||(mode==='map'&&e.code==='Escape')){e.preventDefault();if(!e.repeat)mapToggle();return}
 if(!control[e.code]&&!['Escape','Enter','KeyP','KeyR'].includes(e.code))return;
 e.preventDefault();if(e.repeat)return;snd();
 if(e.code==='KeyR'){if(introLocked())return;if(underground&&screenMap)mapToggle();if(underground&&mode!=='play')return;if(field)spawn(true);else{reset();resume()}}else if(e.code==='Enter')resume();else if(e.code==='Escape'||e.code==='KeyP')pause();else input(control[e.code],true,e.timeStamp/1000)
};
document.onkeyup=e=>{if(shopOpen||!control[e.code])return;if(scene==='practice')practiceKey(control[e.code],false);else if(scene==='game')input(control[e.code],false)};
window.onblur=()=>{if(exitBox.open)return;walkKeys={};if(shopOpen)return;if(mode==='play'&&!(underground&&rail.finish))pause()};
let previous,carry=0;
function loop(t){
 if(!awaitingStart&&webMedia.hold()){previous=t;carry=0;requestAnimationFrame(loop);return}
 if(awaitingStart||exitBox.open){previous=t;requestAnimationFrame(loop);return}
 let d=previous===undefined?0:clamp((t-previous)/1000,0,.08);previous=t;
 carry+=d;while(carry>=dt){chapterTick();carry-=dt}
 if(!webMedia.hold()){chapterRender();starAudio.tick()}requestAnimationFrame(loop)
}
let loaded=false;
async function load(){
 await webMedia.first();
 c.imageSmoothingQuality='high';readSave();spawn();loadStory();setScene('opening');chapterRender();
 cv.parentElement.style.visibility='visible';await webMedia.opening();loaded=true;primeSound();$('boot').hidden=true;cv.parentElement.style.visibility='visible';requestAnimationFrame(loop)
}
load().catch(webMedia.fail)

