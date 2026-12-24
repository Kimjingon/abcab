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
