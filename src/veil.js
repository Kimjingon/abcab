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
