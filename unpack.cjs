// Restore the exact production assets without storing a second copy in Git.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'src');
const src=fs.readFileSync(path.join(__dirname,'offline','Starline-Retake.html'),'utf8');
const embedded={images:JSON.parse(src.match(/const images=(\{.*?\}),walkInfo=/)[1]),audio:JSON.parse(src.match(/const audioClips=(\{.*?\});/)[1])};
const assets=require('./src/assets.json');
let count=0;
for(const [group,rows] of Object.entries(assets))for(const [key,[relative,sha]] of Object.entries(rows)){
 const file=path.resolve(root,relative);
 if(!file.startsWith(root+path.sep)||!/\.(wav|mp3|png)$/.test(file))throw Error('Unexpected path '+relative);
 if(fs.existsSync(file))continue;
 const bytes=Buffer.from(embedded[group][key].replace(/^data:image\/png;base64,/,''),'base64');
 if(crypto.createHash('sha256').update(bytes).digest('hex')!==sha)throw Error('Asset mismatch '+key);
 fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,bytes,{flag:'wx'});count++
}
console.log(count,'assets restored; existing files preserved.')
