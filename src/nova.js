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
