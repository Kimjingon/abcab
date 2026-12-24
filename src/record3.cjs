const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),{spawn}=require('child_process'),{once}=require('events');
(async()=>{
// Use the current standalone file, replacing only the sound sink with a frame clock.
// The rules for routing, attenuation, cues, gameplay and artwork stay in the game.
fs.mkdirSync('record',{recursive:true});
const volume=Function('return '+fs.readFileSync('sound.js','utf8').match(/const volume=(\{.*?\});/)[1])();
const file=fs.readFileSync('solo/Starline-Velocity.html','utf8')
 .replace("function wake(){","function wake(){return;")
 .replace("function cue(name,weight=1){","function cue(name,weight=1){if(mode!=='pause'&&audioClips[name])score.ev.push([movieFrame/30,name,weight]);return;")
 .replace("if(!master||blocked||document.hidden)return;","")
 .replace("if(wanted!==track)change(track);","if(wanted!==track){wanted=track;score.tracks.push([movieFrame,track])}")
 .replace("dim=quiet;if(ac.currentTime>=voiceUntil)ramp(music,dim?.23:.48,.20)","dim=quiet;score.quiet.push([movieFrame,!!quiet])")
 .replace("const starAudio=(()=>{","window.movieFrame=0;window.score={ev:[],tracks:[],quiet:[]};const starAudio=(()=>{");
fs.writeFileSync('record/Starline-Velocity.html',file);
let browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_BIN,args:['--disable-background-networking','--disable-gpu']});
try{
const p=await browser.newPage({viewport:{width:1280,height:720},offline:true});await p.addInitScript(()=>window.requestAnimationFrame=f=>window.next=f);
await p.goto('file://'+path.resolve('record/Starline-Velocity.html'));await p.waitForFunction(()=>!!window.next,null,{polling:50,timeout:12000});await p.keyboard.press('Escape');
const assert=require('node:assert/strict');
const key=async(...codes)=>{for(const code of codes)await p.keyboard.press(code)};
const R=q=>p.evaluate(q),check=async(q,v)=>assert.deepEqual(await R(q),v,q);
await p.keyboard.press('Enter');
const q=s=>p.evaluate(s);
await q("window.auto3="+fs.readFileSync('pilot3.js','utf8')+";window.fc=0;startNew();rewardChapter(1);rewardChapter(2);buyLesson(7);setScene('clear2')");
const ff=spawn('ffmpeg',['-loglevel','error','-f','image2pipe','-vcodec','mjpeg','-framerate','30','-i','pipe:0','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vcodec','libx264','-crf','18','-preset','veryfast','-movflags','+faststart','-y','ch3-picture.mp4'],{stdio:['pipe','inherit','inherit']});
let n=0;try{
const section=async(frames,play=false)=>{
 console.log('at',n,await q('[scene,lineNo,hero.hp]'));
 for(let i=0;i<frames;i++){
 const [image,done]=await p.evaluate(([f,play])=>{
  window.movieFrame=f;
  for(let j=0;j<4;j++){if(play&&scene==='game')auto3(fc++);chapterTick()}
  chapterRender();starAudio.tick();return [cv.toDataURL('image/jpeg',.937).split(',')[1],scene!=='game']
 },[n,play]);
 if(!ff.stdin.write(Buffer.from(image,'base64')))await once(ff.stdin,'drain');
 n++;if(n%600===0)console.log(n,await q('[rail?.cp,boss.state,boss.phase,hero.hp]'));
 if(play&&done)return
 }
};
await section(52);await p.keyboard.press('Enter');
for(const f of [85,81]){await section(f);await p.keyboard.press('Enter')}
await section(6600,true);assert.equal(await q('scene'),'takeOutro');
for(const f of [70,64,44,60,61,81]){await section(f);await p.keyboard.press('Enter')}
await section(92);assert.equal(await q('scene'),'clear3');const sc=await q('score');sc.volume=volume;sc.frames=n;
assert.equal(sc.ev.filter(e=>e[1]==='retakeVO').length,1);
fs.writeFileSync('ch3-score.json',JSON.stringify(sc));console.log('PASS',n,sc.tracks,sc.ev.filter(e=>e[1]==='retakeVO'))
}finally{ff.stdin.end();await once(ff,'exit')}
}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,480));process.exitCode=1})
