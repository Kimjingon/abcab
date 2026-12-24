const fs=require('fs'),path=require('path');
module.exports=function run(code,arg){
 const source=['growth.js','volley.js','battle.js','level.js','encounters.js','play.js'].map(file=>fs.readFileSync(path.join(__dirname,file),'utf8')).join('\n');
 return new Function('arg', 'let PI=Math.PI,sin=Math.sin,cos=Math.cos,effectInfo=new Proxy({},{get:()=>({frames:33,fps:30})});function tone(){} function sync(){};\n'+source+'\nspawn();\n'+code)(arg)
}
