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
