// Build the Pages version. The standalone HTML and game modules stay independent.
const fs=require('node:fs'), crypto=require('node:crypto'), path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const read=p=>fs.readFileSync(p,'utf8'), source=p=>read('src/'+p);
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const manifest=JSON.parse(source('assets.json')), out='media', generated=new Set();
fs.mkdirSync(out,{recursive:true});
function emit(key,ext,bytes){
 const file=out+'/'+key.replaceAll('/','-')+'.'+digest(bytes).slice(0,16)+'.'+ext;
 generated.add(file);
 if(!fs.existsSync(file))fs.writeFileSync(file,bytes);
 else if(!fs.readFileSync(file).equals(bytes))throw Error('Digest mismatch '+file);
 return file
}
function patch(s,a,b){
 if(!s.includes(a))throw Error('Cannot find runtime hook '+a);
 return s.replace(a,()=>b)
}
async function build(){
 const images={},audio={},effects={},sharp=require('sharp');
 for(const [group,entries] of Object.entries(manifest))for(const [key,[file,hash]] of Object.entries(entries)){
  const input=fs.readFileSync('src/'+file);
  if(hash!==digest(input))throw Error('Unapproved asset '+file);
  if(group==='audio'){
   audio[key]=emit(key,file.split('.').pop(),input);continue
  }
  if(file.startsWith('fx/'))effects[key]=JSON.parse(source(file.replace('.png','.json'))).meta.pixelfx;
  if(key==='front')continue; // Historical portrait; the game uses cards/p0.
  const packed=await sharp(input).webp({quality:91,alphaQuality:100,effort:4,smartSubsample:true}).toBuffer();
  const before=await sharp(input).metadata(),after=await sharp(packed).metadata();
  for(const k of ['width','height','hasAlpha'])if(before[k]!==after[k])throw Error('Bad dimensions: '+key);
  if(before.hasAlpha){
   const alpha=buf=>sharp(buf).extractChannel('alpha').raw().toBuffer();
   if(!(await alpha(input)).equals(await alpha(packed)))throw Error('Changed alpha: '+key)
  }
  images[key]=emit(key,'webp',packed)
 }
 const ordered=source('build.cjs').match(/\\n'\+\[([^\]]+)\]\.map\(n=>read/)[1].replaceAll("'","").split(',');
 let js='const audioClips='+JSON.stringify(audio)+',images='+JSON.stringify(images)+',walkInfo='+source('walk.json')+',effectInfo='+JSON.stringify(effects)+';\n';
 for(const name of ordered){
  let s=source(name+'.js');
  if(name==='sound'){
   s=patch(s,"const bin=atob(audioClips[name]),data=new Uint8Array(bin.length);\n    for(let i=0;i<bin.length;i++)data[i]=bin.charCodeAt(i);\n    const b=await ac.decodeAudioData(data.buffer);",
     "const b=await ac.decodeAudioData((await webMedia.audio(name)).slice(0));");
   s=patch(s,"for(const k of Object.keys(audioClips))if(!songs.has(k))decode(k)","for(const k of webMedia.initialFX)decode(k)");
   s=patch(s,'return {wake,cue,tick,hidden,','return {wake,cue,tick,hidden,preheat:keys=>ac&&Promise.all(keys.map(decode)),');
   s=patch(s,'// All sources are pre-rendered Sound clips. No synthesizer, socket or asset fetch.','// Same-origin, pre-recorded clips.');
  }
  if(name==='home')js+=read('web/loader.js')+'\n';
  if(name==='main'){
   s=patch(s,'function loop(t){','function loop(t){\n if(!awaitingStart&&webMedia.hold()){previous=t;carry=0;requestAnimationFrame(loop);return}');
   s=patch(s,'chapterRender();starAudio.tick();requestAnimationFrame(loop)','if(!webMedia.hold()){chapterRender();starAudio.tick()}requestAnimationFrame(loop)');
   const i=s.indexOf(' const pending=Object.entries(images);'),j=s.indexOf(" c.imageSmoothingQuality='high';");
   if(i<0||j<=i)throw Error('Client preload hook missing');
   s=s.slice(0,i)+' await webMedia.first();\n'+s.slice(j);
   s=patch(s,'loaded=true;primeSound();',"cv.parentElement.style.visibility='visible';await webMedia.opening();loaded=true;primeSound();");
   s=patch(s,'load().catch(bootError)','load().catch(webMedia.fail)');
  }
  js+=s+'\n'
 }
 new Function(js);
 const bundle=emit('game','js',Buffer.from(js));
 let html=source('index.tpl').replace('/*LICENSE*/',()=>source('fx/LICENSE'));
 html=patch(html,"connect-src 'none'; img-src data:; script-src 'unsafe-inline';","connect-src 'self'; img-src 'self' data:; script-src 'self' 'unsafe-inline';");
 html=patch(html,'<script>\n/*CODE*/\n</script>','<script src="'+bundle+'" onerror="bootError()"></script>');
 html=html.replace(/<div id="statusText">.*?<\/div>/,'<div id="statusText">첫 장면을 불러오는 중…</div>');
 html=patch(html,'</style></head>',read('web/load.css')+'</style><link rel="preload" href="'+images['cards/p0']+'" as="image"><link rel="preload" href="'+images.city+'" as="image"></head>');
 html=patch(html,'</aside>','<progress id="download" aria-label="불러오기" max="1" value="0"></progress><button type="button" id="refreshPage" hidden onclick="location.reload()">다시 열기</button></aside>');
 html=html.replace('파일을 다시 열어 주세요. 계속 멈추면 다른 브라우저로 열어 주세요.','인터넷 연결을 확인하고 새로고침해 주세요.');
 fs.writeFileSync('index.html',html);
 for(const mode of ['pc','mobile']){
  fs.mkdirSync(mode,{recursive:true});
  const page=patch(html,'<html lang="ko">','<html lang="ko" data-controls="'+mode+'">')
   .replaceAll('href="media/','href="../media/').replaceAll('src="media/','src="../media/');
  fs.writeFileSync(mode+'/index.html',page)
 }
 const size=f=>fs.statSync(f).size;
 console.log('HTML',size('index.html'),'bundle',bundle,size(bundle),'art',Object.values(images).reduce((n,p)=>n+size(p),0),'total',Array.from(generated).reduce((n,p)=>n+size(p),0));
 const stale=fs.readdirSync(out).map(n=>out+'/'+n).filter(n=>!generated.has(n));
 if(stale.length)console.log('Previous assets (not referenced)',stale)
}
build().catch(e=>{console.error(e.message);process.exitCode=1})
