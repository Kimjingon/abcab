// Record control transitions only. Playback always goes through the game input function.
function pilot(n){
 const h=hero;
 if(mode==='ready')mode='play';
 const tap=k=>{input(k);input(k,false)};
 const go=d=>{
  const k=d>0?'right':'left',other=d>0?'left':'right';
  if(keys[other])input(other,false);
  if(!keys[k]){tap(k);input(k)}
 };
 if(introLocked()||h.garageTicks)return;
 if(!field){
  if(!pilot.combat){pilot.combat=n;clearMovement()}
  const t=(n-pilot.combat)%220;
  if(t===0)input('hook');
  if(t===51){tap('hit');input('hook',false)}
  return
 }
 if(gateT||restoreT||h.link)return;
 if(n<66){if(n===0)input('right');return}
 if(n===66){input('right',false);return}
 if(n<86)return;
 const f=h.floor;
 const stop=()=>{if(keys.right)input('right',false);if(keys.left)input('left',false)};
 if(h.grab){
  if(h.grab.latched&&h.grab.t>h.grab.travel+.114)input('hook',false);
  return
 }
 if(locked){
  stop();if(roomHeat<2.06||hold>0||h.releasePose>.015)return;
  if(h.grabs>=maxChain())return;
  if(targetMob())input('hook');else go(h.x<4150?1:-1);
  return
 }
 if(f===0&&h.x>=485&&foes[0].hp){stop();input('hook');return}
 if(f===0&&!foes[0].hp&&foes[1].hp){
  go(1);if(h.x>=877&&targetMob()){stop();input('hook')}return
 }
 if(!foes[1].hp&&f===1&&!h.ground&&h.x<1370){stop();return}
 if(f===4&&foes[2].hp&&h.ground){stop();input('hook');return}
 if(f===4&&!foes[2].hp&&!h.ground&&h.x>3590&&h.vx===0){stop();return}
 if(openT>.72){stop();return}
 
 if(pilot.bonus&&(f===6||f===12)&&!pilot.returned){
  if(f===6){go(-1);if(h.ground)tap('jump');return}
  if(!pilot.back&&h.x>2557)return;
  if(!pilot.back)pilot.back=n;
  go(1);if(n-pilot.back===10){tap('jump');pilot.returned=true}
  return
 }
 let d=f===4||f===5?-1:1;
 go(d);
 if(f===0&&n===119)tap('dash');
 if(!h.ground)return;
 if((f===2&&h.x>=2050)||(f===10&&h.x>=5030)){tap('hook');return}
 const at=[783,1380,0,3200,3610,3270,3030,3350,4030,4500][f];
 if(at&&d*(h.x-at)>=0)tap('jump')
}
