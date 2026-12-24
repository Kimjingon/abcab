const fs=require('node:fs'),ok=require('node:assert/strict'),{createHash}=require('node:crypto');
const html=fs.readFileSync(process.argv[2]||'Starline-Velocity.html','utf8');
const clips=JSON.parse(html.match(/const audioClips=(\{.*?\});\n/)[1]);
const voices=JSON.parse(fs.readFileSync('audio/voices.json','utf8'));
const ids=fs.readdirSync('audio').filter(f=>!f.endsWith('VO.wav')||voices[f.slice(0,-4)]===true).filter(k=>/\.(wav|mp3)$/.test(k));
const tracks=ids.filter(k=>k.endsWith('.mp3'));ok.equal(tracks.length,17);
ok.equal(Object.keys(clips).length,ids.length);
const digest=new Set();
for(const id of ids){
 const b=Buffer.from(clips[id.split('.')[0]],'base64');ok(b.equals(fs.readFileSync('audio/'+id)),id);
 if(id.endsWith('.mp3'))digest.add(createHash('sha256').update(b).digest('hex'));
 else ok(b.length>1024&&b.toString('ascii',0,4)==='RIFF',id)
}
ok.equal(digest.size,tracks.length);
for(const k of ['latch','down','cable','dash','turnPage','backPage','veilOff','jab','knee','turn','drive','finish'])ok(clips[k],k);
ok(!/id="(sound|goHome|musicBtn)"|starline\.muted|createOscillator|new WebSocket|https?:\/\/.*\.wav"/.test(html));
ok(html.includes('id="startGate"')&&html.includes('id="exitBox"'));
console.log('PASS embedded',tracks.length,'distinct music tracks,',ids.filter(k=>k.endsWith('.wav')&&!k.endsWith('VO.wav')).length,'effect files, approved voices:',ids.filter(k=>k.endsWith('VO.wav')).length);

const reference=JSON.parse(fs.readFileSync('audio/voice-sources.json','utf8'));
for(const k of Object.keys(voices).filter(k=>voices[k])){
 const wav=Buffer.from(clips[k],'base64');
 ok.equal(createHash('sha256').update(wav).digest('hex'),reference[k].sha256);
 ok(html.includes(reference[k].text));
}
console.log('PASS verified approved WAV bytes and subtitle text');
