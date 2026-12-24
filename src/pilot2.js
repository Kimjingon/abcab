// Control inputs only. Follow the tell and the actual recharge light.
function pilot2(n){
 const h=hero,r=rail,b=boss,walkThrough=pilot2.walkThrough;
 const tap=k=>{input(k);input(k,false)};
 const walk=(d,sprint=false)=>{
  const k=d>0?'right':'left';
  for(const a of ['left','right'])if(keys[a]&&(!d||a!==k))input(a,false);
  if(d&&!keys[k]){if(sprint)tap(k);input(k)}
 };
 if(hold>0||restoreT||r.finish||mode!=='play')return;
 if(!h.grab&&keys.hook)input('hook',false);if(h.grab){
  if(walkThrough&&!levels.volley&&keys.hook&&h.grab.latched&&!h.grab.requested&&h.grab.t>h.grab.travel+.12){tap('hit');input('hook',false)}
  if(levels.volley&&h.grab.requested<3&&n%11===0)tap('hit');
  if(h.grab.requested===3&&keys.hook)input('hook',false);
  return
 }
 if(walkThrough&&!(r.mask&1)){
  if(h.x<679)walk(1);else{walk(0);if(n%46===0)tap('hit')}
  return
 }
 if((!(r.mask&1)||r.entered&&!passed(3))&&targetMob()){
  walk(0);
  if(levels.volley){if(keys.hook)input('hook',false);input('hook')}else tap('hook');
  return
 }
 if(!(r.mask&1)&&h.x>405||r.entered&&!passed(3)){walk(0);return}
 if(r.boss){
  if(b.air){
   walk(0);
   if(b.air.pass<2&&!b.air.hit&&!h.link&&b.air.t>.62)tap('hook');
   if(h.link?.sky&&h.link.t>.29&&!h.link.armed)tap('hit');
   return
  }
  walk(h.x<motorX-80||h.dir<0?1:0,true);
  if(b.state==='warn'&&!r.high&&b.t<.41&&h.ground)tap('jump');
  if(b.state==='weak'&&h.x>motorX-112&&h.ground&&(levels.volley?b.t>.62&&n%21===0:n%(walkThrough?49:10)===0))tap('hit');
  return
 }
 if(h.floor===0){
  walk(1,true);if(h.x>1107&&h.ground)tap('jump');return
 }
 if(h.x<2360){walk(1,!walkThrough);return}
 if(r.cp===2||r.cp===4||r.cp===5){
  const live=foes.filter(m=>m.hp&&railActive(m));
  const ram=foes[17];
  if(railActive(ram)&&ram.hp&&ram.state!=='exposed'){
   if(ram.state==='guard')walk(h.x<8530?1:0,!walkThrough);
   else {
    walk(0);
    if(ram.state==='tell'&&ram.timer<.055&&h.ground)tap('jump')
   }
   return
  }
  if(live.length){
   const choices=live.filter(m=>!railProtected(m));
   const m=choices.sort((a,b)=>Math.abs(h.x-a.x)-Math.abs(h.x-b.x))[0];
   const target=targetMob();
   if(target){
    walk(0);
    if(!walkThrough||n%47===0){
     if(levels.volley||walkThrough&&[3,5,9,11].includes(target.id))input('hook');else tap('hook')
    }
   }else if(m){
    const move=Math.abs(h.x-m.x)>110?Math.sign(m.x-h.x):0;
    walk(move,!walkThrough);
   }
   return
  }
  walk(1,!walkThrough);return
 }
 if(h.floor===3||h.floor>3){walk(1,!walkThrough);return}
 const i=h.floor-1,l=railStops[i],gap=railDecks[h.floor].x+railDecks[h.floor].w-h.x;
 if(h.ground){
  if(gap>86){walk(1);return}
  const light=lightAt(l);
  if(!light.go||light.remain<1.22||!h.stock){walk(0);return}
  walk(1);if(gap<25)tap('jump')
 }else{
  walk(1);
  if(h.vy>-260&&h.stock&&!h.dash&&h.x<l.x)tap('dash')
 }
}
