// All sources are pre-rendered Sound clips. No synthesizer, socket or asset fetch.
const starAudio=(()=>{
 const buffers=new Map(),waits=new Map(),active=new Set(),last=new Map(),errors=[];
 const volume={retakeVO:.625,focusVO:.57,bariVO:.99,sweep:.29,snap:.28,shine:.36,panel:.33,down:.76,cable:.54,latch:.42,turnPage:.41,backPage:.39,greet:.32,menuIn:.31,menuOut:.33,veilOff:.49,focusLock:.38,focusBeam:.37,barrier:.35,swing:.45,ramWarn:.31,ramRush:.48,relay:.42,mic:.32,lens:.31,lensBreak:.25,ampBreak:.26,droneDown:.54,tap:.18,ok:.34,error:.31,pick:.40,buy:.45,clear:.58,step:.14,jump:.29,land:.28,dash:.70,hook:.40,ride:.47,drive:.57,finish:.79,jab:.56,knee:.65,turn:.74,star:.82,hurt:.54,break:.31,alert:.32,shot:.31,rush:.46,open:.37,crash:.62,shutter:.27};
 let master,music,fx,current=null,wanted='',version=0,previous='',strideAt=null,dim=false,blocked=false;
 const covers=['act01','gallery','act03','act04','act05','act06','act07','act08','act09','act10','act11'];
 const songs=new Set(['home','river','chase','gate','shop','puzzle',...covers]),seen=new Set();
 const reelCuts={
  opening:[[.09,'snap'],[1.92,'sweep'],[3.84,'sweep'],[5.76,'sweep'],[7.68,'sweep'],[9.60,'sweep'],[10.66,'shine']],
  actOpening:[[.34,'snap'],[2.17,'sweep'],[2.95,'panel'],[3.53,'panel'],[4.07,'panel'],[6.02,'sweep'],[6.72,'snap'],[6.94,'snap'],[7.16,'snap'],[9.62,'sweep'],[10.15,'shine']]
 };
 let marker=-1,resumePoint=null,voiceUntil=0;
 function cutSounds(){
  if(previous!==scene){
   marker=-1;
   for(const s of active)if(s.plate&&s.plate!==scene)try{s.stop()}catch{}
  }
  const cuts=reelCuts[scene];
  if(!cuts)return;
  while(cuts[marker+1]&&cuts[marker+1][0]<=elapsed+1e-6){
   const [at,k]=cuts[++marker];if(elapsed-at<.14)cue(k,.94)
  }

 }
 function decode(name){
  if(!audioClips[name])return Promise.resolve(null);
  if(!waits.has(name))waits.set(name,(async()=>{
   try{
    const bin=atob(audioClips[name]),data=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)data[i]=bin.charCodeAt(i);
    const b=await ac.decodeAudioData(data.buffer);buffers.set(name,b);return b
   }catch(e){errors.push(name);return null}
  })());
  return waits.get(name)
 }
 function gain(parent,level){const g=ac.createGain();g.gain.value=level;g.connect(parent);return g}
 function ramp(g,level,dur=.045){
  const t=ac.currentTime,v=g.gain.value;g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(level,t+dur)
 }
 function wake(){
  if(document.hidden)return;
  try{
   if(!ac){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    ac=new C({latencyHint:'interactive'});
    const limiter=ac.createDynamicsCompressor();
    for(const [k,v] of Object.entries({threshold:-8,knee:6,ratio:9,attack:.003,release:.16}))limiter[k].value=v;
    limiter.connect(ac.destination);master=gain(limiter,.82);music=gain(master,.48);fx=gain(master,.9);
    for(const k of Object.keys(audioClips))if(!songs.has(k))decode(k)
   }
   if(ac.state!=='running')ac.resume().catch(()=>{});
   if(blocked){blocked=false;ramp(master,.82,.05)}
   tick()
  }catch{errors.push('context')}
 }
 function hush(){
  if(!master)return;
  blocked=true;ramp(master,0,.015);for(const s of active){try{s.stop(ac.currentTime+.018)}catch{}}
 }
 function cue(name,weight=1){
  if(!audioClips[name]||!master||blocked||document.hidden||mode==='pause'||!(name in volume))return;
  const voice=name==='retakeVO'||name==='focusVO'||name==='bariVO',plate=reelCuts[scene]?scene:null;
  const stamp=ac.currentTime,interval=({step:.13,alert:.19,shot:.085,break:.06})[name]||.045;
  if(stamp-(last.get(name)??-100)<interval)return;
  last.set(name,stamp);
  function fire(b){
   if(!b||ac.currentTime-stamp>.18||blocked||document.hidden||(!voice&&active.size>=16)||plate&&scene!==plate)return;
   const s=ac.createBufferSource(),g=gain(fx,volume[name]*weight);s.buffer=b;s.connect(g);s.plate=plate;s.voice=voice;
   s.onended=()=>{active.delete(s);g.disconnect();s.disconnect()};active.add(s);s.start();
   if(voice){voiceUntil=ac.currentTime+b.duration;ramp(music,.115,.033);music.gain.setTargetAtTime(.48,voiceUntil,.13)}
   else if(ac.currentTime>voiceUntil&&['turn','star','crash','finish','down'].includes(name)){
    const t=ac.currentTime;ramp(music,.19,.025);music.gain.setTargetAtTime(dim?.23:.48,t+.11,.09)
   }
  }
  const clip=name;
  if(buffers.has(clip))fire(buffers.get(clip));else decode(clip).then(fire)
 }
 function change(name){
  wanted=name;const token=++version;
  decode(name).then(b=>{
   if(!b||token!==version)return;
   const t=ac.currentTime;
   if(current){
    if(name==='shop'||name==='puzzle')resumePoint={key:current.name,offset:(t-current.started)%current.s.buffer.duration};
    ramp(current.g,0,.32);current.s.stop(t+.34)
   }
   const offset=['shop','puzzle'].includes(current?.name)&&resumePoint?.key===name?resumePoint.offset:0;
   const s=ac.createBufferSource(),g=gain(music,0);s.buffer=b;s.loop=true;s.connect(g);
   s.onended=()=>{s.disconnect();g.disconnect()};s.start(t,offset);ramp(g,1,.30);current={s,g,name,started:t-offset,offset};
   // Keep only a few long decoded loops on mobile.
   seen.add(name);
   for(const k of [...buffers.keys()].filter(k=>songs.has(k))){
    if([...buffers.keys()].filter(n=>songs.has(n)).length<=4)break;
    if(k!==wanted&&k!==resumePoint?.key){buffers.delete(k);waits.delete(k)}
   }
  })
 }
 function tick(){
  if(!master||blocked||document.hidden)return;
  const game=scene==='game',bossTime=game&&(underground?rail.boss:!field);
  const track=shopOpen?'shop':scene==='signal'?'puzzle':scene==='title'&&browseMusic?covers[jacketIndex]:scene==='title'||scene==='opening'||scene==='confirm'&&!underground?'home':bossTime?'gate':underground&&rail.take?'act09':underground?'chase':'river';
  cutSounds();
  if(wanted!==track)change(track);
  const quiet=exitBox.open||screenMap||mode==='pause'||mode==='lost'||['takeOpen','takeOutro','intro','arrival','theft','garage','bossTalk','recording','ending','gateOpen'].includes(scene);
  if(quiet!==dim){dim=quiet;if(ac.currentTime>=voiceUntil)ramp(music,dim?.23:.48,.20)}
  if(previous!==scene){
   if(scene==='title')cue('greet');
   if(['clear','clear2','clear3'].includes(scene))cue('clear');
   if(scene==='gateOpen')cue('open');
   if(scene==='recording')cue('shutter');
   previous=scene
  }
  const h=hero;
  const moving=game&&mode==='play'&&!shopOpen&&h.ground&&Math.abs(h.vx)>30&&!h.dash&&!h.attack&&!h.grab&&!h.hurt&&!h.link;
  const pos=moving?h.x:scene==='practice'&&practiceDirection()?practiceX:null;
  if(pos===null)strideAt=null;
  else if(strideAt===null||Math.abs(pos-strideAt)>240)strideAt=pos;
  else if(Math.abs(pos-strideAt)>(h.runDir?175:92)){cue('step',h.runDir?1.15:.9);strideAt=pos}
 }
 function hidden(){if(document.hidden){hush();if(ac)ac.suspend().catch(()=>{})}else if(ac)wake()}
 return {wake,cue,tick,hidden,info:()=>({track:current?.name,version,wanted,dim,blocked,offset:current?.offset,seen:[...seen],loaded:[...buffers.keys()],errors,voices:active.size,state:ac?.state})}
})();
globalThis.starAudio=starAudio;
