/* 057-cup-stack v2 sprites — 크레용 + 도화지 결 + 파스텔 / 스크리블 채색 초상 / 흔들리는 손그림 선 / 종이 질감 카페 (offline, no external requests) */
"use strict";
var CAST=[{"name": "다온", "role": "컵탑 수호자", "skin": "#f2c9a0", "hair": "#4a2c17", "hairStyle": 1, "outfit": "#bc4b51", "acc": "찻잔 모자"}, {"name": "주전자 대왕", "role": "탑을 노리는 왕", "skin": "#c9ccd6", "hair": "#8a8f9e", "hairStyle": 4, "outfit": "#5b8e7d", "acc": "뚜껑 왕관"}, {"name": "모찌", "role": "탑 위 고양이", "skin": "#f7d6a0", "hair": "#f4a259", "hairStyle": 5, "outfit": "#fff7e6", "acc": "방울 목걸이"}, {"name": "꿀벌 비비", "role": "꿀 고정 담당", "skin": "#f6d7b8", "hair": "#e8c85a", "hairStyle": 3, "outfit": "#f4a259", "acc": "꿀단지"}, {"name": "은수저", "role": "연쇄 번개 기사", "skin": "#e8b98a", "hair": "#d9dee8", "hairStyle": 0, "outfit": "#7a8ba8", "acc": "은수저 검"}, {"name": "할머니 도예가", "role": "도자기 장인", "skin": "#d9a06b", "hair": "#e8e0d0", "hairStyle": 2, "outfit": "#5b8e7d", "acc": "물레 앞치마"}];
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

function PORTRAIT(c,idx,emo,x,y,s,t){var p=CAST[idx];var seed=idx*37+11;
 function jit(n){seed=(seed*1103515245+12345)%2147483648;return (seed/2147483648-.5)*n}
 function crayonLine(x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineCap='round';for(var i=0;i<3;i++){c.globalAlpha=.5;c.lineWidth=w*(1-i*.25);c.beginPath();c.moveTo(x1+jit(4),y1+jit(4));c.quadraticCurveTo((x1+x2)/2+jit(6),(y1+y2)/2+jit(6),x2+jit(4),y2+jit(4));c.stroke()}c.globalAlpha=1}
 function scribbleFill(cx,cy,rx,ry,col){c.strokeStyle=col;c.lineCap='round';for(var i=0;i<26;i++){var yy=cy-ry+ (2*ry)*i/25;var half=rx*Math.sqrt(Math.max(0,1-Math.pow((yy-cy)/ry,2)));c.globalAlpha=.35;c.lineWidth=s*.07;c.beginPath();c.moveTo(cx-half+jit(5),yy+jit(3));c.lineTo(cx+half+jit(5),yy+jit(3));c.stroke()}c.globalAlpha=1}
 c.save();c.translate(x,y);
 /* paper + crayon sun/shelf doodles */
 c.fillStyle='#fff7e6';rr(c,-s,-s,s*2,s*2,s*.18);c.fill();
 for(var i=0;i<160;i++){c.fillStyle='rgba(180,150,110,'+(.05+Math.abs(jit(.12)))+')';c.fillRect(jit(s*1.9),jit(s*1.9),2,2)}
 crayonLine(-s*.9,s*.86,s*.9,s*.86,'#bc4b51',4);
 scribbleFill(0,s*.78,s*.62,s*.34,p.outfit);
 /* round chubby face, crayon scribble skin */
 scribbleFill(0,-s*.12,s*.5,s*.52,p.skin);
 crayonLine(-s*.5,-s*.12,-s*.42,s*.3,'#8a5a3a',3);crayonLine(s*.5,-s*.12,s*.42,s*.3,'#8a5a3a',3);
 /* hair: scribble mop / ears / bun */
 if(p.hairStyle===5){[-1,1].forEach(function(d){c.fillStyle=p.hair;c.beginPath();c.moveTo(d*s*.18,-s*.55);c.lineTo(d*s*.48,-s*.95);c.lineTo(d*s*.55,-s*.38);c.closePath();c.globalAlpha=.85;c.fill();c.globalAlpha=1;
   c.fillStyle='#f7a8b8';c.beginPath();c.moveTo(d*s*.28,-s*.55);c.lineTo(d*s*.44,-s*.82);c.lineTo(d*s*.47,-s*.45);c.closePath();c.fill()});
  scribbleFill(0,-s*.5,s*.42,s*.22,p.hair);
  c.fillStyle='#ffd166';c.beginPath();c.arc(0,s*.52,s*.09,0,7);c.fill();crayonLine(-s*.3,s*.45,s*.3,s*.45,'#bc4b51',4)}
 else if(p.hairStyle===4){scribbleFill(0,-s*.55,s*.46,s*.3,p.hair);
  c.fillStyle='#e8e0d0';rr(c,-s*.16,-s*1.02,s*.32,s*.2,6);c.fill();crayonLine(-s*.16,-s*.82,s*.16,-s*.82,'#8a8f9e',4);
  crayonLine(s*.45,-s*.35,s*.78,-s*.62,'#8a8f9e',7)}
 else if(p.hairStyle===2){scribbleFill(0,-s*.62,s*.34,s*.24,p.hair);scribbleFill(0,-s*.88,s*.18,s*.15,p.hair);
  c.strokeStyle='#5b8e7d';c.lineWidth=3;c.beginPath();c.arc(-s*.2,-s*.05,s*.15,0,7);c.arc(s*.2,-s*.05,s*.15,0,7);c.stroke()}
 else{for(i=0;i<16;i++){var a=3.14+ i/15*3.14;crayonLine(Math.cos(a)*s*.5,-s*.18+Math.sin(a)*s*.5,Math.cos(a)*s*.3,-s*.3+Math.sin(a)*s*.3,p.hair,7)}
  if(p.hairStyle===1){scribbleFill(-s*.55,s*.05,s*.16,s*.5,p.hair);scribbleFill(s*.55,s*.05,s*.16,s*.5,p.hair)}
  if(p.hairStyle===3){scribbleFill(-s*.58,-s*.55,s*.17,s*.17,p.hair);scribbleFill(s*.58,-s*.55,s*.17,s*.17,p.hair)}
  if(idx===0){c.fillStyle='#fff';rr(c,-s*.2,-s*.92,s*.4,s*.26,8);c.fill();crayonLine(-s*.2,-s*.66,s*.2,-s*.66,'#bc4b51',4)}}
 /* rosy cheeks always (crayon circles) */
 [-1,1].forEach(function(d){for(var j=0;j<3;j++){c.strokeStyle='rgba(244,120,130,.55)';c.lineWidth=3;c.beginPath();c.arc(d*s*.34,s*.14,s*(.07+j*.035),0,7);c.stroke()}});
 /* eyes: shiny dots / happy arcs */
 [-1,1].forEach(function(d){
  if(emo==='smile'||emo==='shy'){crayonLine(d*s*.3,-s*.02,d*s*.2,-s*.13,'#3a2c20',4);crayonLine(d*s*.2,-s*.13,d*s*.1,-s*.02,'#3a2c20',4)}
  else{c.fillStyle='#3a2c20';c.beginPath();c.ellipse(d*s*.2,-s*.06,s*.065,s*(emo==='surprise'?.11:.09),0,0,7);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(d*s*.2-s*.02,-s*.1,s*.025,0,7);c.fill()}
  crayonLine(d*s*.32,-s*.28,d*s*.1,-s*.28+(emo==='angry'?s*.1:emo==='sad'?-s*.07:0),'#3a2c20',4)});
 /* mouth */
 c.strokeStyle='#a03a44';c.lineWidth=4;c.lineCap='round';c.beginPath();
 if(emo==='smile'){c.arc(0,s*.14,s*.19,.25,2.9);c.stroke();c.fillStyle='rgba(160,58,68,.35)';c.beginPath();c.arc(0,s*.16,s*.15,.3,2.84);c.fill()}
 else if(emo==='surprise'){c.fillStyle='#a03a44';c.beginPath();c.ellipse(0,s*.24,s*.09,s*.12,0,0,7);c.fill()}
 else if(emo==='sad')c.arc(0,s*.4,s*.14,3.5,5.9),c.stroke();
 else if(emo==='angry'){c.moveTo(-s*.13,s*.27);c.quadraticCurveTo(0,s*.2,s*.13,s*.27);c.stroke()}
 else if(emo==='shy'){c.arc(s*.04,s*.16,s*.1,.4,2.5);c.stroke()}
 else{c.moveTo(-s*.1,s*.25);c.quadraticCurveTo(0,s*.29,s*.1,s*.25);c.stroke()}
 if(emo==='sad'){c.fillStyle='#7ec8e8';c.beginPath();c.ellipse(s*.2,s*.1,s*.04,s*.08,0,0,7);c.fill()}
 c.restore()}

function drawEntity(c,kind,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);var cols=['#f7d6a0','#a8dcf0','#fff7e6','#e08a4a','#d9dee8','#ffd166'];c.fillStyle=cols[kind%6];c.beginPath();c.moveTo(-34,-20);c.lineTo(34,-20);c.lineTo(25,22);c.lineTo(-25,22);c.closePath();c.fill();c.strokeStyle='#7a4a2a';c.lineWidth=4;c.lineJoin='round';c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(0,-20,34,8,0,0,7);c.fill();c.stroke();c.fillStyle='#c97a3a';c.beginPath();c.ellipse(0,-20,26,5,0,0,7);c.fill();c.beginPath();c.arc(38,-2,12,-1.2,1.2);c.stroke();c.restore()}
var PointSprites057={version:'v2',game:'057-cup-stack',cast:CAST,
 emotions:['neutral','smile','sad','angry','surprise','resolve','shy'],
 drawPortrait:function(c,idx,emo,x,y,s,t){PORTRAIT(c,idx,emo,x,y,s,t||0)},
 drawEntity:drawEntity};
if(typeof window!=='undefined')window.PointSprites057=PointSprites057;
if(typeof module!=='undefined')module.exports=PointSprites057;
