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
