// Browser-only loader. The local one-file edition never requests a URL.
const webMedia=(()=>{
 // Resolve against this shared script, independently of the chosen entry page.
 const root=new URL('../',document.currentScript.src);
 const asset=file=>new URL(file,root).href;
 const bitmaps=new Map(),clips=new Map(),ready=new Set(),pending=new Map();
 const box=$('boot'),status=$('statusText'),bar=$('download');
 const words=s=>s?s.split(' '):[];
 const initialFX=words('snap sweep shine');
 const groups={
  first:['city cards/p0',''],
  opener:['cards/p2 cards/p4 cards/p6 cards/p8','home snap sweep shine'],
  menu:['academy expressions/sunmin-v3 expressions/youngwoo-v3 retake bari-art','tap greet ok turnPage backPage menuIn menuOut error'],
  gallery:['cards/p14 cards/p18 cards/p24 cards/p32',''],
  store:['garage expressions/woni-v2','buy'],
  talk:['expressions/woni-v2 expressions/sunmin-v3 expressions/youngwoo-v3 star-charm','tap ok clear'],
  lesson:['academy drone star-charm','panel'],
  practice:['sunminIdle youngwooIdle sunminWalk youngwooWalk walk sprint','step'],
  garage:['garage',''],
  actions:['walk air guard kick sprint knee-drive rise-kick villains '+Object.keys(effectInfo).join(' '),
   'alert ampBreak break cable crash dash down drive error finish hook hurt jab jump knee land latch lens lensBreak menuIn menuOut mic ok open pick ride shot star step tap turn'],
  focus:['drone','focusVO droneDown focusBeam focusLock rush shutter'],
  rail:['walk bari-art','bariVO barrier swing ramRush ramWarn relay veilOff shutter'],
  take:['retake','retakeVO ramRush ramWarn relay veilOff shutter'],
 };
 const artFor=(key)=>{
  if(!bitmaps.has(key)){
   if(!images[key])throw Error('Unknown image '+key);
   const promise=new Promise((resolve,reject)=>{
    const img=new Image();img.decoding='async';
    img.onload=async()=>{try{if(img.decode)await img.decode()}catch{}art[key]=img;resolve()};
    img.onerror=()=>reject(Error(key));img.src=asset(images[key])
   });
   bitmaps.set(key,promise)
  }
  return bitmaps.get(key)
 };
 function audio(key){
  if(!clips.has(key))clips.set(key,fetch(asset(audioClips[key]),{credentials:'same-origin'}).then(r=>{
   if(!r.ok)throw Error(key);return r.arrayBuffer()
  }));
  return clips.get(key)
 }
 function group(name){
  if(ready.has(name))return Promise.resolve();
  if(pending.has(name))return pending.get(name);
  const [pics,fx]=groups[name],sounds=words(fx);
  const p=Promise.all([...words(pics).map(artFor),...sounds.map(k=>audio(k).catch(()=>null))]).then(async()=>{
   if(name!=='opener'&&sounds.length)await starAudio.preheat(sounds);
   ready.add(name)
  });
  pending.set(name,p);return p
 }
 let waiting=true,failed=false,stamp='',timer=0;
 function progress(value,label){
  status.textContent=label;bar.value=value;box.hidden=false
 }
 function fail(e){
  console.error('Loading failed',e.message);failed=waiting=true;clearTimeout(timer);
  box.hidden=false;bar.hidden=true;$('refreshPage').hidden=false;
  status.textContent='게임 자료를 불러오지 못했어요.\n인터넷 연결을 확인해 주세요.'
 }
 async function first(){
  progress(.08,'첫 장면을 불러오는 중…');
  await group('first')
 }
 async function opening(){
  box.classList.add('busy','preview');progress(.37,'오프닝을 준비하고 있어요…');
  let done=0;
  for(const k of [...words(groups.opener[0]).map(artFor),...words(groups.opener[1]).map(audio)]){
   const update=()=>{bar.value=.37+.63*(++done/8)};k.then(update,update)
  }
  await group('opener');box.classList.remove('preview');waiting=false
 }
 function needs(){
  if(shopOpen)return ['store'];
  if(scene==='opening')return [];
  if(scene==='title'||scene==='confirm')return jacketIndex?['menu','gallery']:['menu'];
  if(scene==='actOpening')return ['menu','talk','lesson'];
  if(scene==='signal')return ['garage'];
  if(scene==='practice')return ['lesson','practice'];
  if(scene==='game')return ['actions','talk',underground?(rail.take?'take':'rail'):'focus'];
  if(underground)return ['talk',rail.take?'take':'rail'];
  return ['lesson','talk',...(['garage','gateOpen'].includes(scene)?['garage']:[])]
 }
 function warm(...names){for(const name of names)group(name).catch(()=>{})}
 function warmMusic(key){audio(key).catch(()=>{})}
 function ahead(){
  if(shopOpen){if(beforeLesson){warm('lesson','talk');warmMusic('river')}return}
  switch(scene){
   case 'opening': warm('menu');break;
   case 'title': warm('gallery','store');break;
   case 'actOpening':case 'intro':warm('practice');break;
   case 'practice':case 'theft':warm('actions','focus');break;
   case 'garage':warmMusic('puzzle');break;
   case 'arrival':case 'takeOpen':warm('actions');break;
   case 'game':warmMusic('gate');if(!underground)warm('garage');break;
   case 'clear':warm('rail');warmMusic('chase');break;
   case 'clear2':warm('take');warmMusic('act09');break;
  }
 }
 function hold(){
  if(waiting||failed)return true;
  const id=[scene,shopOpen,jacketIndex,underground,rail?.take,drill].join('/');
  if(id===stamp)return false;
  stamp=id;
  const missing=needs().filter(k=>!ready.has(k));
  if(!missing.length){ahead();return false}
  waiting=true;let n=0;
  timer=setTimeout(()=>progress((n+.15)/missing.length,'다음 장면을 불러오는 중…'),115);
  Promise.all(missing.map(k=>group(k).then(()=>bar.value=++n/missing.length))).then(()=>{
   clearTimeout(timer);box.hidden=true;waiting=false;previous=undefined;carry=0;ahead()
  }).catch(fail);
  return true
 }
 // During a transition, only key releases pass through, so movement cannot stick.
 for(const event of ['keydown','pointerdown','click'])document.addEventListener(event,e=>{
  if(waiting&&e.target!==$('refreshPage')){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 return {audio,first,opening,initialFX,hold,fail}
})();
