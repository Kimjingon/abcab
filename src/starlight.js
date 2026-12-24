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
