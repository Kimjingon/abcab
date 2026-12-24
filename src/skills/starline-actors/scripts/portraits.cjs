// Validate the chapter's three approved sheets before embedding any image data.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const approved = require('../../../expressions/approved.json');
const read = file => fs.readFileSync(file, 'utf8');
const cast = new Function(read('story.js')+'\nreturn cast')();
const moods = new Function(read('scenes.js')+'\nreturn moods')();
assert.deepEqual(moods, approved.order, '대화 표정 순서가 기준 시트와 다릅니다.');
for (const [key,actor] of Object.entries(approved.actors)) {
 const [name,,asset] = cast[key];
 assert.equal(name,actor.name,key);
 assert.equal(asset+'.png',actor.file,name+' 대화 시트를 확인하세요.');
 const bytes = fs.readFileSync(actor.file);
 assert.equal(createHash('sha256').update(bytes).digest('hex'), actor.sha256, name+' 원화가 변경되었습니다. 확정한 버전과 비교하세요.');
}
console.log('PASS chapter portraits: '+Object.values(approved.actors).map(a=>a.file).join(', '));
module.exports = function checkAssets(images) {
 for(const {name,file,sha256} of Object.values(approved.actors)) {
  const url=images[file.slice(0,-4)];
  assert.equal(typeof url,'string',name+' 시트가 빌드에서 누락되었습니다.');
  assert.equal(createHash('sha256').update(Buffer.from(url.split(',')[1],'base64')).digest('hex'),
   sha256, name+' 빌드 리소스가 다릅니다.');
 }
};
