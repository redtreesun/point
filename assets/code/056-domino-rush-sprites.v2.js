/* 056-domino-rush v2 sprites — 목판화(우키요에) + 먹선 해칭 + 주홍 태양 / 판화 각진 초상 / 해칭 음영 / 종이 질감 보드 (offline, no external requests) */
"use strict";
var CAST=[{"name": "한결", "role": "도미노 장인", "skin": "#e8b98a", "hair": "#2b2118", "hairStyle": 0, "outfit": "#c0392b", "acc": "붉은 머리띠"}, {"name": "소라", "role": "목재 조달꾼", "skin": "#f2c9a0", "hair": "#6b3a1e", "hairStyle": 1, "outfit": "#3a6b4f", "acc": "나뭇잎 핀"}, {"name": "묵노인", "role": "전대 문지기", "skin": "#d9a06b", "hair": "#cfc4ae", "hairStyle": 2, "outfit": "#3a2c20", "acc": "긴 수염"}, {"name": "린", "role": "유리 세공사", "skin": "#f6d7b8", "hair": "#20304a", "hairStyle": 3, "outfit": "#5fc9f8", "acc": "유리 귀걸이"}, {"name": "바위", "role": "돌골렘", "skin": "#9a8d7a", "hair": "#5a4f3d", "hairStyle": 4, "outfit": "#6e6250", "acc": "이끼 어깨"}, {"name": "별문지기", "role": "별 도미노의 화신", "skin": "#f3e9d2", "hair": "#e8c85a", "hairStyle": 5, "outfit": "#1a1410", "acc": "별 가면"}];
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

function PORTRAIT(c,idx,emo,x,y,s,t){var p=CAST[idx];c.save();c.translate(x,y);
 /* woodcut: vermilion sun disc + carved rings */
 c.fillStyle='#c0392b';c.beginPath();c.arc(0,-s*.08,s*.92,0,7);c.fill();
 c.strokeStyle='#1a1410';c.lineWidth=3;for(var i=0;i<3;i++){c.beginPath();c.arc(0,-s*.08,s*(.92-i*.14),0,7);c.stroke()}
 for(i=0;i<24;i++){var a=i/24*6.283;c.beginPath();c.moveTo(Math.cos(a)*s*.8,-s*.08+Math.sin(a)*s*.8);c.lineTo(Math.cos(a)*s*.92,-s*.08+Math.sin(a)*s*.92);c.stroke()}
 /* shoulders: angular robe with hatch */
 c.fillStyle=p.outfit;c.beginPath();c.moveTo(-s*.72,s);c.lineTo(-s*.4,s*.42);c.lineTo(s*.4,s*.42);c.lineTo(s*.72,s);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;for(i=0;i<7;i++){c.beginPath();c.moveTo(-s*.6+i*s*.18,s);c.lineTo(-s*.3+i*s*.12,s*.5);c.stroke()}
 /* angular face */
 c.fillStyle=p.skin;c.beginPath();c.moveTo(-s*.42,-s*.55);c.lineTo(s*.42,-s*.55);c.lineTo(s*.36,s*.18);c.lineTo(0,s*.48);c.lineTo(-s*.36,s*.18);c.closePath();c.fill();
 c.strokeStyle='#1a1410';c.lineWidth=4;c.stroke();
 /* hatch shading on one cheek */
 c.strokeStyle='rgba(26,20,16,.5)';c.lineWidth=2;for(i=0;i<5;i++){c.beginPath();c.moveTo(s*.14+i*s*.05,-s*.05+i*s*.02);c.lineTo(s*.3+i*s*.02,s*.16);c.stroke()}
 /* hair by style, carved wedges */
 c.fillStyle=p.hair;c.strokeStyle='#1a1410';c.lineWidth=3;
 if(p.hairStyle===5){for(i=-2;i<=2;i++){c.beginPath();c.moveTo(i*s*.2,-s*.55);c.lineTo(i*s*.2+s*.09,-s*.95);c.lineTo(i*s*.2+s*.18,-s*.55);c.closePath();c.fill();c.stroke()}
  c.fillStyle='#e8c85a';c.beginPath();for(i=0;i<10;i++){var a2=-1.57+i*.628,r2=i%2?s*.09:s*.2;c[i?'lineTo':'moveTo'](Math.cos(a2)*r2,-s*.62+Math.sin(a2)*r2)}c.closePath();c.fill();c.stroke()}
 else if(p.hairStyle===2){c.beginPath();c.arc(0,-s*.62,s*.3,3.14,0);c.fill();c.stroke();
  c.fillStyle='#cfc4ae';c.beginPath();c.moveTo(-s*.24,s*.2);c.lineTo(s*.24,s*.2);c.lineTo(0,s*.95);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(0,0,0,.4)';for(i=-2;i<=2;i++){c.beginPath();c.moveTo(i*s*.08,s*.28);c.lineTo(i*s*.04,s*.8);c.stroke()}}
 else if(p.hairStyle===4){c.beginPath();c.moveTo(-s*.46,-s*.4);c.lineTo(-s*.3,-s*.85);c.lineTo(s*.3,-s*.85);c.lineTo(s*.46,-s*.4);c.lineTo(s*.3,-s*.52);c.lineTo(-s*.3,-s*.52);c.closePath();c.fill();c.stroke();
  c.fillStyle='#5b7a3a';c.beginPath();c.arc(-s*.42,s*.55,s*.16,0,7);c.arc(s*.45,s*.62,s*.13,0,7);c.fill()}
 else{c.beginPath();c.moveTo(-s*.46,-s*.2);c.lineTo(-s*.4,-s*.78);c.lineTo(0,-s*.92);c.lineTo(s*.42,-s*.74);c.lineTo(s*.46,-s*.18);c.lineTo(s*.24,-s*.48);c.lineTo(0,-s*.38);c.lineTo(-s*.26,-s*.5);c.closePath();c.fill();c.stroke();
  if(p.hairStyle===1){c.fillRect(-s*.52,-s*.2,s*.16,s*.75);c.fillRect(s*.36,-s*.2,s*.16,s*.75);c.strokeRect(-s*.52,-s*.2,s*.16,s*.75);c.strokeRect(s*.36,-s*.2,s*.16,s*.75)}
  if(p.hairStyle===3){c.beginPath();c.arc(s*.52,-s*.55,s*.17,0,7);c.fill();c.stroke();c.fillRect(s*.42,-s*.45,s*.16,s*.6);c.strokeRect(s*.42,-s*.45,s*.16,s*.6)}
  if(idx===0){c.fillStyle='#c0392b';c.fillRect(-s*.46,-s*.6,s*.92,s*.13);c.strokeRect(-s*.46,-s*.6,s*.92,s*.13)}}
 /* eyes/brows/mouth: carved slits */
 var brow=emo==='angry'?.14:emo==='sad'?-.1:emo==='surprise'?-.16:0;
 c.strokeStyle='#1a1410';c.lineWidth=4;c.lineCap='round';
 [-1,1].forEach(function(d){c.beginPath();c.moveTo(d*s*.3,-s*.2-brow*s*d*0);c.lineTo(d*s*.08,-s*.2+(emo==='angry'?s*.09:emo==='sad'?-s*.07:0));c.stroke();
  if(emo==='smile'||emo==='shy'){c.beginPath();c.arc(d*s*.19,-s*.02,s*.09,3.4,6.0);c.stroke()}
  else{c.fillStyle='#1a1410';c.beginPath();c.ellipse(d*s*.19,-s*.05,s*(emo==='surprise'?.075:.055),s*(emo==='surprise'?.1:.07),0,0,7);c.fill()}});
 c.lineWidth=3;c.beginPath();c.moveTo(0,-s*.02);c.lineTo(-s*.05,s*.12);c.lineTo(s*.03,s*.14);c.stroke();
 c.lineWidth=4;c.beginPath();
 if(emo==='smile')c.arc(0,s*.2,s*.17,.3,2.84);
 else if(emo==='sad')c.arc(0,s*.42,s*.15,3.5,5.9);
 else if(emo==='surprise')c.arc(0,s*.28,s*.09,0,7);
 else if(emo==='angry'){c.moveTo(-s*.15,s*.3);c.lineTo(s*.15,s*.26)}
 else if(emo==='resolve'){c.moveTo(-s*.14,s*.29);c.lineTo(s*.14,s*.29)}
 else if(emo==='shy')c.arc(s*.05,s*.22,s*.1,.4,2.4);
 else{c.moveTo(-s*.11,s*.29);c.lineTo(s*.11,s*.29)}
 c.stroke();
 if(emo==='shy'){c.strokeStyle='rgba(192,57,43,.8)';c.lineWidth=2;[-1,1].forEach(function(d){for(var j=0;j<3;j++){c.beginPath();c.moveTo(d*s*.24,s*.1+j*s*.05);c.lineTo(d*s*.36,s*.06+j*s*.05);c.stroke()}})}
 if(emo==='sad'){c.fillStyle='#5fc9f8';c.beginPath();c.ellipse(-s*.19,s*.08,s*.045,s*.09,0,0,7);c.fill()}
 c.restore()}

function drawEntity(c,kind,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);var cols=['#c9a06b','#9a8d7a','#8a93a8','#7fd4f0','#e8c85a','#f3e9d2'];c.fillStyle=cols[kind%6];rr(c,-16,-34,32,68,6);c.fill();c.strokeStyle='#1a1410';c.lineWidth=4;c.stroke();c.beginPath();c.moveTo(-16,0);c.lineTo(16,0);c.stroke();c.fillStyle='#1a1410';for(var i=0;i<kind+2;i++){c.beginPath();c.arc(i%2?8:-8,-24+Math.floor(i/2)*16,4,0,7);c.fill()}c.fillStyle='#c0392b';c.beginPath();c.moveTo(26,0);c.lineTo(15,-8);c.lineTo(15,8);c.closePath();c.fill();c.restore()}
var PointSprites056={version:'v2',game:'056-domino-rush',cast:CAST,
 emotions:['neutral','smile','sad','angry','surprise','resolve','shy'],
 drawPortrait:function(c,idx,emo,x,y,s,t){PORTRAIT(c,idx,emo,x,y,s,t||0)},
 drawEntity:drawEntity};
if(typeof window!=='undefined')window.PointSprites056=PointSprites056;
if(typeof module!=='undefined')module.exports=PointSprites056;
