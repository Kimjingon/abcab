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
