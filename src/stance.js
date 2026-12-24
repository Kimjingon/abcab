// Rest pose in walk.json cell coordinates. Use the relaxed arm and straight
// support leg from cell 1. Draw the off-side shoe on the same ground line.
// Cache the pose at sheet resolution so it has no clock or walk-phase dependency.
let standingCell;
function drawStanding(scale=1){
 const [w,h]=walkInfo.cell,[px,py]=walkInfo.pivot;
 if(!standingCell){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const g=canvas.getContext('2d');
  const cell=()=>g.drawImage(art.walk,w,0,w,h,0,0,w,h);
  // Far leg in shadow, with the toe visible in front of the near foot.
  g.save();g.beginPath();g.moveTo(149,224);g.lineTo(181,220);
  g.bezierCurveTo(186,248,191,309,191,382);
  g.quadraticCurveTo(179,386,156,382);g.closePath();
  const tone=g.createLinearGradient(164,230,191,230);
  tone.addColorStop(0,'#40354d');tone.addColorStop(1,'#51455f');
  g.fillStyle=tone;g.fill();g.lineWidth=2;g.strokeStyle='#2b2236';g.stroke();
  g.beginPath();g.rect(160,378,58,29);g.clip();g.translate(19,0);
  g.filter='brightness(86%)';cell();g.restore();
  // Mask only the trailing, lifted leg. Keep the original waist, seam,
  // hair, keyring and both hands. No change to the moving sheet.
  g.save();g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,220);
  g.lineTo(182,220);g.bezierCurveTo(180,257,174,291,172,323);
  g.lineTo(173,381);g.lineTo(197,390);g.lineTo(197,h);
  g.lineTo(137,h);g.lineTo(137,385);g.lineTo(134,382);
  g.quadraticCurveTo(133,329,139,296);g.lineTo(130,265);
  g.lineTo(0,265);g.closePath();g.clip();cell();g.restore();
  g.lineWidth=1.8;g.lineCap='round';g.strokeStyle='#2b2236';
  g.beginPath();g.moveTo(139,296);g.quadraticCurveTo(133,329,134,382);g.stroke();
  standingCell=canvas
 }
 c.drawImage(standingCell,-px*scale,-py*scale,w*scale,h*scale)
}
