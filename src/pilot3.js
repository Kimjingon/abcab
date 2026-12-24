function pilot3(n){
 const h=hero,r=rail,b=boss,tap=k=>{input(k);input(k,false)};
 if(hold>0||restoreT||r.finish||r.escaped||mode!=='play'||introLocked()||h.hurt)return;
 const walk=(d)=>{
  const k=d>0?'right':'left';
  for(const a of ['left','right'])if(keys[a]&&(!d||a!==k))input(a,false);
  if(d&&!keys[k])input(k)
 };
 if(r.boss){
  walk(0);
  if(b.state==='rec'&&b.t>.45)walk(h.x<10080?1:-1);
  if(b.state==='warn'&&!h.link&&b.t<b.span-.15)tap('hook');
  if(b.state==='return'&&h.link?.i!==b.back&&b.t<.91)tap('hook');
  if(b.state==='weak'&&n%9===0)tap('hit');
  return
 }
 if(h.link){if(h.link.i!==0&&!h.link.kick&&!h.link.armed&&h.link.t>30)tap('hit');if(!r.bridge&&h.link.i===0&&h.link.t>42&&!h.link.queued)tap('hook');return}
 if(h.grab){
  if(levels.volley&&h.grab.requested<maxHits()&&n%10===0)tap('hit');
  if(h.grab.requested===maxHits()&&keys.hook)input('hook',false);
  return
 }
 if(keys.hook)input('hook',false);
 if(takeTarget()>=0){walk(0);tap('hook');return}
 const m=targetMob();
 if(m){walk(0);if(levels.volley)input('hook');else tap('hook');return}
 if(r.cp===2&&passed(19)&&foes[19].hp){
  const ram=foes[19];if(ram.state==='tell'&&ram.timer<.25&&h.ground)tap('jump');
  if(h.x<8570)walk(1);else walk(0);return
 }
 const active=foes.filter(m=>available(m)&&!railProtected(m)).sort((m,p)=>Math.abs(m.x-h.x)-Math.abs(p.x-h.x));
 if(active.length&&Math.abs(active[0].x-h.x)<460&&!h.ground){walk(0);return}
 walk(active.length?Math.sign(active[0].x-h.x):1)
}
