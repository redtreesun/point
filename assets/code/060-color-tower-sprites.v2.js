/* 060-color-tower v2 sprites — 네온 프리즘 + 홀로그램 스캔라인 / 기하 파셋 초상 / 글로우 바이저 눈 / 프리즘 빛줄기 배경 (offline, no external requests) */
"use strict";
var CAST=[{"name": "프리즘 사수 렌", "role": "컬러 타워 사수", "skin": "#f2c9a0", "hair": "#ff2d95", "hairStyle": 3, "outfit": "#0a0a18", "acc": "프리즘 고글"}, {"name": "무지개 기사", "role": "피버의 화신", "skin": "#ffe8d6", "hair": "#4cc9f0", "hairStyle": 5, "outfit": "#7b2cbf", "acc": "무지개 망토"}, {"name": "거울 블록", "role": "반사하는 적", "skin": "#d9dee8", "hair": "#8a8f9e", "hairStyle": 4, "outfit": "#1a1a3a", "acc": "거울 방패"}, {"name": "프리즘 골렘", "role": "층의 보스", "skin": "#c9b8ff", "hair": "#7b2cbf", "hairStyle": 2, "outfit": "#0a0a18", "acc": "코어 크리스탈"}, {"name": "색채 연금술사", "role": "챔버 정비공", "skin": "#e8b98a", "hair": "#ffd166", "hairStyle": 1, "outfit": "#ff2d95", "acc": "색 물약 벨트"}, {"name": "회색 왕", "role": "색을 빼앗는 자", "skin": "#b8b8c0", "hair": "#5a5a66", "hairStyle": 0, "outfit": "#2a2a33", "acc": "회색 왕관"}];
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

function PORTRAIT(c,idx,emo,x,y,s,t){var p=CAST[idx];c.save();c.translate(x,y);
 var neon=['#ff2d95','#4cc9f0','#ffd166','#3ecf8e','#9b5de5'];
 /* prism shards backdrop */
 for(var i=0;i<9;i++){var a=i/9*6.283+t*.15;c.fillStyle=neon[(i+idx)%5];c.globalAlpha=.16;
  c.beginPath();c.moveTo(0,-s*.1);c.lineTo(Math.cos(a)*s*1.05,-s*.1+Math.sin(a)*s*1.05);c.lineTo(Math.cos(a+.35)*s*1.05,-s*.1+Math.sin(a+.35)*s*1.05);c.closePath();c.fill()}
 c.globalAlpha=1;
 /* hologram ring */
 c.strokeStyle=neon[idx%5];c.lineWidth=3;c.shadowColor=neon[idx%5];c.shadowBlur=14;
 c.beginPath();c.arc(0,-s*.08,s*.9,t*.6,t*.6+4.4);c.stroke();
 c.strokeStyle=neon[(idx+2)%5];c.shadowColor=neon[(idx+2)%5];
 c.beginPath();c.arc(0,-s*.08,s*.8,-t*.8,-t*.8+3.6);c.stroke();c.shadowBlur=0;
 /* angular armor shoulders */
 c.fillStyle=p.outfit;c.beginPath();c.moveTo(-s*.75,s);c.lineTo(-s*.55,s*.45);c.lineTo(-s*.18,s*.58);c.lineTo(0,s*.44);c.lineTo(s*.18,s*.58);c.lineTo(s*.55,s*.45);c.lineTo(s*.75,s);c.closePath();c.fill();
 c.strokeStyle=neon[idx%5];c.lineWidth=2.5;c.stroke();
 c.fillStyle=neon[(idx+1)%5];c.shadowColor=neon[(idx+1)%5];c.shadowBlur=12;
 c.beginPath();c.moveTo(0,s*.6);c.lineTo(s*.1,s*.76);c.lineTo(0,s*.92);c.lineTo(-s*.1,s*.76);c.closePath();c.fill();c.shadowBlur=0;
 /* faceted geometric face */
 function facet(pts,col){c.fillStyle=col;c.beginPath();pts.forEach(function(q,i){c[i?'lineTo':'moveTo'](q[0]*s,q[1]*s)});c.closePath();c.fill();
  c.strokeStyle='rgba(76,201,240,.55)';c.lineWidth=1.8;c.stroke()}
 facet([[0,-.6],[-.4,-.48],[-.34,.1],[0,.2]],p.skin);
 facet([[0,-.6],[.4,-.48],[.34,.1],[0,.2]],shade60(p.skin,-34));
 facet([[0,.2],[-.34,.1],[0,.5]],shade60(p.skin,-14));
 facet([[0,.2],[.34,.1],[0,.5]],shade60(p.skin,-48));
 /* hair: neon spikes / crown / hood */
 if(p.hairStyle===5){for(i=-2;i<=2;i++)facet([[i*.17,-.55],[i*.17+.09,-1.0],[i*.17+.18,-.55]],neon[(i+idx+5)%5])}
 else if(p.hairStyle===4){facet([[-.46,-.3],[-.34,-.84],[0,-.96],[0,-.52]],p.hair);facet([[.46,-.3],[.34,-.84],[0,-.96],[0,-.52]],shade60(p.hair,-30));
  c.fillStyle='#4cc9f0';c.shadowColor='#4cc9f0';c.shadowBlur=10;c.beginPath();c.arc(0,-s*.72,s*.07,0,7);c.fill();c.shadowBlur=0}
 else if(p.hairStyle===2){facet([[-.42,-.42],[-.2,-.95],[.12,-.8],[0,-.5]],p.hair);facet([[.42,-.42],[.28,-.9],[.12,-.8],[0,-.5]],shade60(p.hair,-28))}
 else{for(i=0;i<6;i++){var hx=-.45+i*.18;facet([[hx,-.42],[hx+.1,-.88-Math.sin(i*1.3)*.12],[hx+.2,-.42]],i%2?p.hair:shade60(p.hair,-26))}
  if(p.hairStyle===1){facet([[-.58,-.4],[-.4,-.4],[-.44,.55],[-.6,.4]],p.hair);facet([[.58,-.4],[.4,-.4],[.44,.55],[.6,.4]],shade60(p.hair,-26))}
  if(idx===0){c.strokeStyle='#ff2d95';c.lineWidth=5;c.shadowColor='#ff2d95';c.shadowBlur=12;
   c.beginPath();c.moveTo(-s*.42,-s*.3);c.lineTo(s*.42,-s*.3);c.stroke();c.shadowBlur=0}}
 /* visor eyes: glowing slits */
 [-1,1].forEach(function(d){var col=emo==='angry'?'#ff2d95':emo==='sad'?'#4cc9f0':neon[(idx+1)%5];
  c.fillStyle=col;c.shadowColor=col;c.shadowBlur=13;
  if(emo==='smile'||emo==='shy'){c.strokeStyle=col;c.lineWidth=4;c.lineCap='round';c.beginPath();c.arc(d*s*.2,-s*.02,s*.1,3.5,5.9);c.stroke()}
  else{c.beginPath();var ey=emo==='surprise'?s*.11:s*.045;
   c.moveTo(d*s*.09,-s*.06-ey);c.lineTo(d*s*.32,-s*.06-ey*.4);c.lineTo(d*s*.32,-s*.06+ey);c.lineTo(d*s*.09,-s*.06+ey*.4);c.closePath();c.fill()}
  c.shadowBlur=0;
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3.5;c.lineCap='round';c.beginPath();
  c.moveTo(d*s*.33,-s*.26);c.lineTo(d*s*.09,-s*.26+(emo==='angry'?s*.1:emo==='sad'?-s*.08:0));c.stroke()});
 /* mouth: neon line */
 c.strokeStyle=neon[(idx+3)%5];c.shadowColor=neon[(idx+3)%5];c.shadowBlur=9;c.lineWidth=4;c.lineCap='round';c.beginPath();
 if(emo==='smile')c.arc(0,s*.18,s*.16,.3,2.84);
 else if(emo==='sad')c.arc(0,s*.44,s*.14,3.5,5.9);
 else if(emo==='surprise')c.arc(0,s*.3,s*.085,0,7);
 else if(emo==='angry'){c.moveTo(-s*.15,s*.32);c.lineTo(0,s*.26);c.lineTo(s*.15,s*.32)}
 else if(emo==='resolve'){c.moveTo(-s*.14,s*.3);c.lineTo(s*.14,s*.3)}
 else if(emo==='shy')c.arc(s*.04,s*.2,s*.1,.4,2.5);
 else{c.moveTo(-s*.11,s*.3);c.lineTo(s*.11,s*.3)}
 c.stroke();c.shadowBlur=0;
 if(emo==='shy'){c.fillStyle='rgba(255,45,149,.55)';[-1,1].forEach(function(d){c.beginPath();c.moveTo(d*s*.22,s*.1);c.lineTo(d*s*.38,s*.16);c.lineTo(d*s*.24,s*.24);c.closePath();c.fill()})}
 /* scanlines */
 c.fillStyle='rgba(10,10,24,.16)';for(var yy=-s;yy<s;yy+=7)c.fillRect(-s,yy,s*2,2.4);
 /* glitch slice */
 if(Math.sin(t*7+idx*3)>.93){c.fillStyle='rgba(255,45,149,.35)';c.fillRect(-s*.6,-s*.2,s*1.2,5)}
 c.restore()}
function shade60(hex,amt){var n=parseInt(hex.slice(1),16),r=clamp((n>>16)+amt,0,255),g=clamp((n>>8&255)+amt,0,255),b=clamp((n&255)+amt,0,255);return 'rgb('+r+','+g+','+b+')'}

function drawEntity(c,kind,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.rotate(Math.sin(t*2+kind)*.06);var cols=['#ff2d55','#4cc9f0','#3ecf8e','#ffd166','#9b5de5','#ffffff'];var col=cols[kind%6];c.shadowColor=col;c.shadowBlur=20;function f(pts,fill){c.fillStyle=fill;c.beginPath();pts.forEach(function(q,i){c[i?'lineTo':'moveTo'](q[0],q[1])});c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=2;c.stroke()}if(kind%6===5){['#ff2d55','#ffd166','#3ecf8e','#4cc9f0','#9b5de5'].forEach(function(cc,i){f([[-35+i*14,-38],[-21+i*14,-38],[-25+i*14,38],[-37+i*14,38]],cc)})}else{f([[0,-46],[-37,-18],[-30,38],[0,23]],col);f([[0,-46],[37,-18],[30,38],[0,23]],shade60(col,-46));f([[0,23],[-30,38],[0,48]],shade60(col,-22));f([[0,23],[30,38],[0,48]],shade60(col,-64))}c.shadowBlur=0;c.fillStyle='#fff';c.beginPath();c.arc(0,-5,11,0,7);c.fill();c.fillStyle='#14141f';c.beginPath();c.arc(0,-5,5.6,0,7);c.fill();c.restore()}
var PointSprites060={version:'v2',game:'060-color-tower',cast:CAST,
 emotions:['neutral','smile','sad','angry','surprise','resolve','shy'],
 drawPortrait:function(c,idx,emo,x,y,s,t){PORTRAIT(c,idx,emo,x,y,s,t||0)},
 drawEntity:drawEntity};
if(typeof window!=='undefined')window.PointSprites060=PointSprites060;
if(typeof module!=='undefined')module.exports=PointSprites060;
