/* 059-cat-feeding v2 sprites — 수채 번짐 + 연필선 + 밤 골목 가로등 / 반투명 물감 겹침 초상 / 고양이 귀·수염 / 달빛 지붕 실루엣 (offline, no external requests) */
"use strict";
var CAST=[{"name": "하루", "role": "밤 배달원", "skin": "#f2c9a0", "hair": "#3a2c4a", "hairStyle": 1, "outfit": "#e8833a", "acc": "배달 가방"}, {"name": "대장냥", "role": "골목의 대장", "skin": "#f7d6a0", "hair": "#8a8f9e", "hairStyle": 5, "outfit": "#3a2c4a", "acc": "흉터와 방울"}, {"name": "아지트 할머니", "role": "사료 창고지기", "skin": "#d9a06b", "hair": "#e8e0d0", "hairStyle": 2, "outfit": "#5b8e7d", "acc": "뜨개 목도리"}, {"name": "시장 아저씨", "role": "사료 가게 주인", "skin": "#e8b98a", "hair": "#222222", "hairStyle": 0, "outfit": "#2d6a9f", "acc": "계산기"}, {"name": "새끼냥 콩이", "role": "구조된 새끼", "skin": "#ffe8d6", "hair": "#f4a259", "hairStyle": 3, "outfit": "#fff7e6", "acc": "작은 리본"}, {"name": "후원자 은하", "role": "익명의 후원자", "skin": "#f6d7b8", "hair": "#20304a", "hairStyle": 4, "outfit": "#9b5de5", "acc": "별 머리핀"}];
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

function PORTRAIT(c,idx,emo,x,y,s,t){var p=CAST[idx];c.save();c.translate(x,y);
 function blob(cx,cy,rx,ry,col,alpha){c.globalAlpha=alpha;c.fillStyle=col;c.beginPath();
  for(var i=0;i<=14;i++){var a=i/14*6.283;var wob=1+Math.sin(a*3+idx*2)*.06+Math.cos(a*5)*.04;
   var px=cx+Math.cos(a)*rx*wob,py=cy+Math.sin(a)*ry*wob;c[i?'lineTo':'moveTo'](px,py)}
  c.closePath();c.fill();c.globalAlpha=1}
 function pencil(x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineCap='round';for(var i=0;i<2;i++){c.globalAlpha=.55;c.lineWidth=w;c.beginPath();c.moveTo(x1+(i?1.5:-1),y1);c.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+2,x2,y2+(i?-1:1.5));c.stroke()}c.globalAlpha=1}
 /* night wash + moon + stars */
 blob(0,-s*.05,s*.98,s*.98,'#2a2a4a',.95);blob(-s*.3,-s*.4,s*.6,s*.55,'#3a3a6a',.5);blob(s*.4,s*.3,s*.55,s*.5,'#1e2a4a',.6);
 c.fillStyle='#f7e8b0';c.beginPath();c.arc(s*.62,-s*.66,s*.17,0,7);c.fill();
 c.fillStyle='#2a2a4a';c.beginPath();c.arc(s*.7,-s*.72,s*.15,0,7);c.fill();
 for(var i=0;i<22;i++){var sx=((i*53+idx*17)%180-90)/100*s,sy=((i*37)%120-95)/100*s;c.fillStyle='rgba(255,240,200,'+(.4+.4*Math.abs(Math.sin(t*2+i)))+')';c.beginPath();c.arc(sx,sy,1.8,0,7);c.fill()}
 /* watercolor body: layered translucent washes */
 blob(0,s*.82,s*.6,s*.36,p.outfit,.75);blob(-s*.18,s*.78,s*.42,s*.3,p.outfit,.45);blob(s*.2,s*.88,s*.4,s*.26,'#ffffff',.14);
 /* face wash layers */
 blob(0,-s*.1,s*.47,s*.52,p.skin,.88);blob(-s*.16,-s*.24,s*.3,s*.34,'#ffffff',.28);blob(s*.2,s*.08,s*.26,s*.3,'#e8833a',.16);
 /* cat ears for cat cast / hair washes */
 if(p.hairStyle===5||idx===4){[-1,1].forEach(function(d){c.globalAlpha=.92;c.fillStyle=p.hair;c.beginPath();
   c.moveTo(d*s*.14,-s*.52);c.quadraticCurveTo(d*s*.42,-s*.98,d*s*.52,-s*.4);c.quadraticCurveTo(d*s*.3,-s*.5,d*s*.14,-s*.52);c.fill();c.globalAlpha=1;
   c.fillStyle='rgba(247,168,184,.85)';c.beginPath();c.moveTo(d*s*.24,-s*.52);c.quadraticCurveTo(d*s*.4,-s*.84,d*s*.45,-s*.46);c.closePath();c.fill()});
  blob(0,-s*.5,s*.4,s*.2,p.hair,.8);
  /* whiskers + nose for cats */
  [-1,1].forEach(function(d){for(var j=0;j<3;j++)pencil(d*s*.3,s*.1+j*s*.06,d*s*.62,s*.04+j*s*.09,'rgba(255,255,255,.8)',2)});
  c.fillStyle='#e87a90';c.beginPath();c.moveTo(-s*.05,s*.13);c.lineTo(s*.05,s*.13);c.lineTo(0,s*.2);c.closePath();c.fill();
  if(idx===1){pencil(-s*.3,-s*.34,-s*.14,-s*.2,'rgba(90,60,40,.8)',3)}
  c.fillStyle='#ffd166';c.beginPath();c.arc(0,s*.55,s*.08,0,7);c.fill()}
 else if(p.hairStyle===2){blob(0,-s*.58,s*.36,s*.26,p.hair,.9);blob(0,-s*.86,s*.19,s*.15,p.hair,.9);
  blob(0,s*.52,s*.34,s*.2,'#c95d75',.8)}
 else{blob(0,-s*.52,s*.5,s*.3,p.hair,.9);blob(-s*.28,-s*.62,s*.28,s*.2,'#ffffff',.15);
  if(p.hairStyle===1){blob(-s*.52,s*.02,s*.17,s*.52,p.hair,.8);blob(s*.52,s*.02,s*.17,s*.52,p.hair,.8)}
  if(p.hairStyle===0){blob(0,-s*.66,s*.42,s*.18,p.hair,.9)}
  if(p.hairStyle===4){blob(s*.5,-s*.5,s*.16,s*.3,p.hair,.85);c.fillStyle='#9b5de5';c.beginPath();c.arc(s*.42,-s*.68,s*.06,0,7);c.fill()}
  if(idx===0){blob(0,s*.6,s*.3,s*.16,'#e8833a',.9);pencil(-s*.3,s*.5,s*.3,s*.5,'#a85a20',3)}}
 /* soft blush washes */
 blob(-s*.32,s*.16,s*.13,s*.08,'#f49ab0',emo==='shy'?.75:.4);blob(s*.32,s*.16,s*.13,s*.08,'#f49ab0',emo==='shy'?.75:.4);
 /* pencil eyes */
 [-1,1].forEach(function(d){
  if(emo==='smile'||emo==='shy'){pencil(d*s*.3,-s*.03,d*s*.2,-s*.14,'#3a2c3a',3.5);pencil(d*s*.2,-s*.14,d*s*.1,-s*.03,'#3a2c3a',3.5)}
  else{c.fillStyle='#2a2030';c.beginPath();c.ellipse(d*s*.2,-s*.06,s*.055,s*(emo==='surprise'?.1:.085),0,0,7);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(d*s*.18,-s*.1,s*.02,0,7);c.fill()}
  pencil(d*s*.32,-s*.27,d*s*.1,-s*.27+(emo==='angry'?s*.09:emo==='sad'?-s*.07:0),'#4a3a4a',3.5)});
 /* mouth: cat ω or human */
 c.strokeStyle='#a04a5a';c.lineWidth=3.5;c.lineCap='round';c.beginPath();
 if(idx===1||idx===4){if(emo==='smile'){c.arc(-s*.07,s*.2,s*.07,.2,2.6);c.stroke();c.beginPath();c.arc(s*.07,s*.2,s*.07,.5,2.9);c.stroke()}
  else if(emo==='angry'){c.moveTo(-s*.12,s*.3);c.lineTo(s*.12,s*.26);c.stroke()}
  else{c.arc(0,s*.2,s*.09,.4,2.7);c.stroke()}}
 else if(emo==='smile')c.arc(0,s*.15,s*.16,.3,2.84),c.stroke();
 else if(emo==='sad')c.arc(0,s*.4,s*.13,3.5,5.9),c.stroke();
 else if(emo==='surprise'){c.fillStyle='#a04a5a';c.beginPath();c.ellipse(0,s*.26,s*.075,s*.1,0,0,7);c.fill()}
 else if(emo==='shy')c.arc(s*.04,s*.18,s*.09,.4,2.5),c.stroke();
 else{c.moveTo(-s*.1,s*.27);c.quadraticCurveTo(0,s*.3,s*.1,s*.27);c.stroke()}
 if(emo==='sad'){c.fillStyle='rgba(126,200,232,.9)';c.beginPath();c.ellipse(-s*.2,s*.08,s*.04,s*.08,0,0,7);c.fill()}
 c.restore()}

function drawEntity(c,kind,x,y,s,t){c.save();c.translate(x,y+Math.sin(t*3+kind)*3);c.scale(s,s);var cols=['#f4a259','#8a93a8','#f7e8d6','#3a3a4a','#ffd6c2','#6a7285'];c.fillStyle=cols[kind%6];c.beginPath();c.ellipse(0,10,30,21,0,0,7);c.fill();c.beginPath();c.arc(0,-13,21,0,7);c.fill();[-1,1].forEach(function(d){c.beginPath();c.moveTo(d*8,-27);c.lineTo(d*21,-47);c.lineTo(d*23,-22);c.closePath();c.fill();c.fillStyle='#f7a8b8';c.beginPath();c.moveTo(d*11,-28);c.lineTo(d*18,-40);c.lineTo(d*19,-24);c.closePath();c.fill();c.fillStyle=cols[kind%6]});c.fillStyle='#241c2e';[-1,1].forEach(function(d){c.beginPath();c.ellipse(d*8,-14,3.4,5.4,0,0,7);c.fill()});c.fillStyle='#e87a90';c.beginPath();c.moveTo(-4,-5);c.lineTo(4,-5);c.lineTo(0,0);c.closePath();c.fill();c.strokeStyle=cols[kind%6];c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(25,17);c.quadraticCurveTo(44,10,40,-13+Math.sin(t*4+kind)*6);c.stroke();c.restore()}
var PointSprites059={version:'v2',game:'059-cat-feeding',cast:CAST,
 emotions:['neutral','smile','sad','angry','surprise','resolve','shy'],
 drawPortrait:function(c,idx,emo,x,y,s,t){PORTRAIT(c,idx,emo,x,y,s,t||0)},
 drawEntity:drawEntity};
if(typeof window!=='undefined')window.PointSprites059=PointSprites059;
if(typeof module!=='undefined')module.exports=PointSprites059;
