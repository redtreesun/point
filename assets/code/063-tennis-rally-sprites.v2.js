/* 063-tennis-rally sprites v2 — 수채 번짐·붓터치 초상 / 잡지 인터뷰 칼럼·여백 연출 (단일 오프라인, 외부 요청 0) */
(function(global){
'use strict';

function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,6.2832);}
function ell(c,x,y,rx,ry,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,6.2832);}
function poly(c,pts){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();}
function ln(c,x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function shade(hex,f){var n=parseInt(hex.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));return 'rgb('+r+','+g+','+b+')';}
function rng(seed){var s=seed*9301+49297;return function(){s=(s*9301+49297)%233280;return s/233280;};}
/* emotion: 0기본 1기쁨 2슬픔 3분노 4놀람 5결의 6부끄럼 */
function faceFeat(c,cx,cy,s,emo,ink,lw,style){
 c.strokeStyle=ink;c.fillStyle=ink;c.lineCap='round';
 var ex=s*0.34,ey=cy-s*0.05,browY=ey-s*0.34;
 var brow=[[0,0],[ -0.12,-0.1],[0.28,-0.18],[-0.34,0.22],[-0.3,-0.3],[-0.22,0.14],[0.16,-0.06]][emo];
 c.lineWidth=lw;
 [-1,1].forEach(function(d){
   ln(c,cx+d*ex-s*0.2,browY+brow[1]*s+d*brow[0]*s*0.4,cx+d*ex+s*0.2,browY+brow[1]*s-d*brow[0]*s*0.4);
   if(style==='stencil'){ell(c,cx+d*ex,ey,s*0.13,emo===4?s*0.17:s*0.1);c.fill();}
   else if(style==='crystal'){poly(c,[[cx+d*ex-s*0.15,ey],[cx+d*ex,ey-s*0.13],[cx+d*ex+s*0.15,ey],[cx+d*ex,ey+s*0.1]]);c.fill();}
   else if(emo===1){c.beginPath();c.arc(cx+d*ex,ey+s*0.06,s*0.14,3.4,6.0);c.stroke();}
   else if(emo===6){ln(c,cx+d*ex-s*0.13,ey+s*0.05,cx+d*ex+s*0.13,ey+s*0.02);}
   else{ell(c,cx+d*ex,ey,s*(style==='wood'?0.09:0.075),s*(emo===4?0.16:0.12));c.fill();
     if(style==='water'){c.fillStyle='rgba(255,255,255,.85)';circ(c,cx+d*ex+s*0.03,ey-s*0.04,s*0.028);c.fill();c.fillStyle=ink;}}
 });
 c.lineWidth=lw*0.8;ln(c,cx+s*0.02,cy+s*0.12,cx-s*0.05,cy+s*0.3);
 var my=cy+s*0.55;c.lineWidth=lw;
 if(emo===1){c.beginPath();c.arc(cx,my-s*0.08,s*0.24,0.25,2.89);c.stroke();c.beginPath();c.arc(cx,my-s*0.02,s*0.15,0.3,2.84);c.fill();}
 else if(emo===2){c.beginPath();c.arc(cx,my+s*0.24,s*0.2,3.5,5.93);c.stroke();}
 else if(emo===3){ln(c,cx-s*0.18,my+s*0.08,cx+s*0.18,my-s*0.02);}
 else if(emo===4){ell(c,cx,my+s*0.05,s*0.11,s*0.16);c.fill();}
 else if(emo===5){ln(c,cx-s*0.2,my,cx+s*0.2,my);}
 else if(emo===6){c.beginPath();c.arc(cx,my-s*0.04,s*0.13,0.4,2.74);c.stroke();}
 else{c.beginPath();c.arc(cx,my-s*0.1,s*0.18,0.5,2.64);c.stroke();}
 if(emo===6||emo===1){c.fillStyle='rgba(232,106,146,.45)';ell(c,cx-s*0.52,cy+s*0.34,s*0.17,s*0.09);c.fill();ell(c,cx+s*0.52,cy+s*0.34,s*0.17,s*0.09);c.fill();}
 if(emo===2){c.fillStyle='rgba(90,160,230,.8)';ell(c,cx-s*0.36,ey+s*0.3,s*0.05,s*0.1);c.fill();}
 if(emo===3){c.strokeStyle=ink;c.lineWidth=lw*0.7;ln(c,cx+s*0.62,cy-s*0.5,cx+s*0.78,cy-s*0.34);ln(c,cx+s*0.78,cy-s*0.5,cx+s*0.62,cy-s*0.34);}
}
function hairShape(c,cx,cy,s,ch,style){
 c.fillStyle=ch.hair;
 var hs=ch.hs;
 if(style==='crystal'){for(var i=0;i<7;i++){var a=Math.PI*(0.95+i*0.18);poly(c,[[cx+Math.cos(a)*s*0.72,cy+Math.sin(a)*s*0.78],[cx+Math.cos(a)*s*1.05,cy+Math.sin(a)*s*1.12],[cx+Math.cos(a+0.16)*s*0.7,cy+Math.sin(a+0.16)*s*0.76]]);c.globalAlpha=.75;c.fill();c.globalAlpha=1;}return;}
 if(hs===0){c.beginPath();c.arc(cx,cy-s*0.12,s*0.8,Math.PI,0);c.fill();}
 else if(hs===1){ell(c,cx,cy-s*0.05,s*0.86,s*0.95);c.fill();ell(c,cx-s*0.78,cy+s*0.55,s*0.24,s*0.62);c.fill();ell(c,cx+s*0.78,cy+s*0.55,s*0.24,s*0.62);c.fill();}
 else if(hs===2){for(var j=0;j<6;j++){poly(c,[[cx-s*0.7+j*s*0.24,cy-s*0.62],[cx-s*0.55+j*s*0.24,cy-s*1.12-(j%2)*s*0.14],[cx-s*0.34+j*s*0.24,cy-s*0.6]]);c.fill();}}
 else if(hs===3){circ(c,cx+s*0.55,cy-s*0.85,s*0.3);c.fill();c.beginPath();c.arc(cx,cy-s*0.14,s*0.82,Math.PI*0.95,Math.PI*2.05);c.fill();}
 else if(hs===4){ell(c,cx,cy-s*0.02,s*0.9,s*1.0);c.fill();ell(c,cx-s*0.82,cy+s*0.7,s*0.22,s*0.7);c.fill();}
 else{c.beginPath();c.arc(cx,cy-s*0.2,s*0.8,Math.PI,0);c.fill();rr(c,cx-s*0.8,cy-s*0.34,s*1.6,s*0.2,s*0.08);c.fill();}
}
function propDraw(c,cx,cy,s,ch){
 c.fillStyle=ch.main;c.strokeStyle=ch.main;
 if(ch.prop==='cap'){c.beginPath();c.arc(cx,cy-s*0.34,s*0.84,Math.PI,0);c.fill();ell(c,cx,cy-s*0.34,s*1.02,s*0.16);c.fill();c.fillStyle=ch.sub;circ(c,cx,cy-s*1.12,s*0.1);c.fill();}
 else if(ch.prop==='visor'){c.beginPath();c.arc(cx,cy-s*0.3,s*0.84,Math.PI*1.05,Math.PI*1.95);c.lineTo(cx+s*0.8,cy-s*0.42);c.lineTo(cx-s*0.8,cy-s*0.42);c.closePath();c.fill();ell(c,cx,cy-s*0.4,s*1.05,s*0.15);c.fill();}
 else if(ch.prop==='band'){rr(c,cx-s*0.82,cy-s*0.62,s*1.64,s*0.3,s*0.12);c.fill();c.fillStyle=ch.sub;circ(c,cx,cy-s*0.47,s*0.11);c.fill();}
 else if(ch.prop==='glasses'){c.lineWidth=s*0.07;c.strokeStyle='#22252a';rr(c,cx-s*0.62,cy-s*0.28,s*0.52,s*0.42,s*0.1);c.stroke();rr(c,cx+s*0.1,cy-s*0.28,s*0.52,s*0.42,s*0.1);c.stroke();ln(c,cx-s*0.1,cy-s*0.1,cx+s*0.1,cy-s*0.1);}
 else if(ch.prop==='tiara'||ch.prop==='crown'){c.fillStyle='#f2c94c';poly(c,[[cx-s*0.5,cy-s*0.78],[cx-s*0.34,cy-s*1.14],[cx-s*0.12,cy-s*0.84],[cx,cy-s*1.24],[cx+s*0.14,cy-s*0.84],[cx+s*0.36,cy-s*1.14],[cx+s*0.52,cy-s*0.78]]);c.fill();c.fillStyle='#e86a92';circ(c,cx,cy-s*0.88,s*0.09);c.fill();}
 else if(ch.prop==='ribbon'){c.fillStyle=ch.main;poly(c,[[cx+s*0.5,cy-s*0.8],[cx+s*0.95,cy-s*1.05],[cx+s*0.9,cy-s*0.55]]);c.fill();poly(c,[[cx+s*0.5,cy-s*0.8],[cx+s*0.15,cy-s*1.1],[cx+s*0.12,cy-s*0.6]]);c.fill();}
 else if(ch.prop==='mask'){c.strokeStyle=ch.main;c.lineWidth=s*0.09;rr(c,cx-s*0.66,cy-s*0.42,s*1.32,s*0.95,s*0.3);c.stroke();ln(c,cx-s*0.66,cy+s*0.05,cx+s*0.66,cy+s*0.05);}
 else if(ch.prop==='glove'||ch.prop==='gloves'){ell(c,cx+s*0.95,cy+s*0.75,s*0.34,s*0.42,-0.3);c.fill();ell(c,cx-s*0.95,cy+s*0.85,s*0.3,s*0.38,0.3);c.fill();c.fillStyle=ch.sub;rr(c,cx+s*0.72,cy+s*1.05,s*0.46,s*0.2,s*0.06);c.fill();}
 else if(ch.prop==='spray'){rr(c,cx+s*0.82,cy+s*0.55,s*0.34,s*0.66,s*0.08);c.fill();c.fillStyle=ch.sub;rr(c,cx+s*0.88,cy+s*0.38,s*0.22,s*0.18,s*0.04);c.fill();c.fillStyle='rgba(255,45,149,.5)';for(var i=0;i<14;i++){circ(c,cx+s*(1.25+((i*37)%40)/60),cy+s*(0.1+((i*53)%50)/70),s*0.035);c.fill();}}
 else if(ch.prop==='whistle'){c.strokeStyle=ch.main;c.lineWidth=s*0.06;c.beginPath();c.arc(cx,cy+s*0.95,s*0.4,0.3,2.84);c.stroke();rr(c,cx-s*0.14,cy+s*1.28,s*0.3,s*0.18,s*0.05);c.fill();}
 else if(ch.prop==='towel'){c.fillStyle=ch.sub;rr(c,cx+s*0.62,cy+s*0.8,s*0.5,s*0.85,s*0.08);c.fill();c.fillStyle=ch.main;rr(c,cx+s*0.62,cy+s*1.42,s*0.5,s*0.12,2);c.fill();}
 else if(ch.prop==='belt'){c.fillStyle='#f2c94c';rr(c,cx-s*0.85,cy+s*1.32,s*1.7,s*0.34,s*0.1);c.fill();circ(c,cx,cy+s*1.49,s*0.24);c.fill();c.fillStyle=ch.main;circ(c,cx,cy+s*1.49,s*0.13);c.fill();}
}


function drawPortrait(c,x,y,s,ch,emo,t){
 /* 수채 번짐: 반투명 겹침 blob + 붓터치 머리 + 종이 여백 */
 c.save();c.translate(x,y);
 c.fillStyle='#f7f3e8';rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.1);c.fill();
 c.save();rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.1);c.clip();
 var R=rng(63+ch.hs*11);
 for(var i=0;i<40;i++){c.fillStyle='rgba(58,110,165,.05)';ell(c,-s*1.3+R()*s*2.6,-s*1.5+R()*s*3.2,s*(0.2+R()*0.5),s*(0.12+R()*0.3),R()*3);c.fill();}
 /* 배경 수채 원 */
 for(var k=5;k>0;k--){c.globalAlpha=0.1;c.fillStyle=ch.main;circ(c,(R()-0.5)*s*0.14,-s*0.15+(R()-0.5)*s*0.14,s*(0.95+k*0.09));c.fill();}
 c.globalAlpha=1;
 /* 테니스복 수채 */
 for(var m=0;m<4;m++){c.globalAlpha=0.55;c.fillStyle=m%2?ch.sub:ch.main;
   poly(c,[[-s*1.05+(R()-0.5)*s*0.1,s*1.66],[-s*0.7,s*0.92],[0,s*1.22],[s*0.7,s*0.92],[s*1.05,s*1.66]]);c.fill();}
 c.globalAlpha=1;c.strokeStyle=ch.main;c.lineWidth=s*0.06;ln(c,-s*0.7,s*0.98,0,s*1.26);ln(c,s*0.7,s*0.98,0,s*1.26);
 /* 얼굴 수채 겹침 */
 for(var f=0;f<5;f++){c.globalAlpha=0.5;c.fillStyle=ch.skin;ell(c,(R()-0.5)*s*0.07,(R()-0.5)*s*0.07,s*0.74,s*0.86);c.fill();}
 c.globalAlpha=1;
 c.fillStyle='rgba(232,106,146,.28)';ell(c,s*0.42,s*0.3,s*0.34,s*0.5,0.4);c.fill();
 /* 붓터치 머리 */
 c.strokeStyle=ch.hair;c.lineCap='round';
 for(var b=0;b<26;b++){var a=Math.PI*(0.92+b*0.045);c.lineWidth=s*(0.09+((b*29)%5)*0.02);c.globalAlpha=0.75;
   c.beginPath();c.moveTo(Math.cos(a)*s*0.55,-s*0.1+Math.sin(a)*s*0.62);
   c.quadraticCurveTo(Math.cos(a)*s*0.92,-s*0.1+Math.sin(a)*s*1.0,Math.cos(a)*s*0.8,-s*0.02+Math.sin(a)*s*0.95+(ch.hs===1||ch.hs===4?s*0.55:0));c.stroke();}
 c.globalAlpha=1;
 if(ch.hs===3){c.fillStyle=ch.hair;circ(c,s*0.58,-s*0.92,s*0.3);c.fill();}
 faceFeat(c,0,s*0.04,s*0.9,emo,'#4a3428',s*0.045,'water');
 propDraw(c,0,-s*0.05,s,ch);
 /* 물방울 튐 */
 for(var d=0;d<26;d++){c.fillStyle=ch.main;c.globalAlpha=0.5;circ(c,-s*1.2+R()*s*2.4,-s*1.4+R()*s*3,s*(0.015+R()*0.04));c.fill();}
 c.globalAlpha=1;c.restore();
 c.strokeStyle='rgba(74,52,40,.35)';c.lineWidth=s*0.03;rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.1);c.stroke();
 c.restore();
}


function drawScene(c,W,H,t,pal,stage){
 var courts=[['#3a6ea5','#2c5680'],['#c65a2e','#a34a24'],['#3e8d4f','#2f7040'],['#5a5aa8','#46468a'],['#2e7d5b','#226148'],['#35618e','#274a6e']];
 var ct=courts[Math.min(stage,5)];
 var sky=c.createLinearGradient(0,0,0,H*0.4);sky.addColorStop(0,stage>=3?'#2a3550':'#a8d8ea');sky.addColorStop(1,stage>=3?'#4a5a7a':'#e8f4f0');
 c.fillStyle=sky;c.fillRect(0,0,W,H*0.42);
 /* 관중 스탠드 */
 c.fillStyle=stage>=3?'#333c55':'#7a8a99';c.fillRect(0,H*0.16,W,H*0.2);
 var R=rng(630+stage);
 for(var i=0;i<380;i++){c.fillStyle=['#f7f3e8','#e86a92','#f2b544','#3a6ea5','#2e7d5b'][i%5];
   circ(c,R()*W,H*0.18+R()*H*0.16+Math.sin(t*2.4+i)*1.4,2.2+R()*2);c.fill();}
 c.fillStyle='#f7f3e8';c.font='700 '+Math.round(H*0.038)+'px sans-serif';c.textAlign='center';
 c.fillText(['동네 하드코트','클레이 코트','잔디 코트','실내 코트','준결승 코트','센터 코트'][Math.min(stage,5)],W*0.5,H*0.12);
 /* 코트 원근 */
 c.fillStyle=ct[1];c.fillRect(0,H*0.36,W,H*0.64);
 c.fillStyle=ct[0];poly(c,[[W*0.2,H*0.4],[W*0.8,H*0.4],[W*0.97,H],[W*0.03,H]]);c.fill();
 /* 수채 얼룩 */
 for(var w2=0;w2<26;w2++){c.fillStyle='rgba(255,255,255,.05)';ell(c,R()*W,H*0.42+R()*H*0.55,W*(0.03+R()*0.08),H*0.02,R()*3);c.fill();}
 /* 라인 */
 c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=3.4;
 poly(c,[[W*0.27,H*0.44],[W*0.73,H*0.44],[W*0.87,H*0.97],[W*0.13,H*0.97]]);c.stroke();
 ln(c,W*0.215,H*0.6,W*0.785,H*0.6);ln(c,W*0.155,H*0.82,W*0.845,H*0.82);
 ln(c,W*0.5,H*0.6,W*0.5,H*0.82);
 /* 네트 */
 var ny=H*0.52;c.fillStyle='rgba(20,30,40,.55)';c.fillRect(W*0.16,ny,W*0.68,H*0.075);
 c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;
 for(var n=0;n<=24;n++)ln(c,W*0.16+n*W*0.68/24,ny,W*0.16+n*W*0.68/24,ny+H*0.075);
 for(var n2=0;n2<=3;n2++)ln(c,W*0.16,ny+n2*H*0.025,W*0.84,ny+n2*H*0.025);
 c.fillStyle='#f7f3e8';c.fillRect(W*0.16,ny-4,W*0.68,6);
 c.fillStyle='#22303a';c.fillRect(W*0.145,ny-H*0.02,7,H*0.13);c.fillRect(W*0.845,ny-H*0.02,7,H*0.13);
 /* 심판 의자 */
 c.fillStyle='#22303a';c.fillRect(W*0.9,H*0.34,6,H*0.2);rr(c,W*0.875,H*0.29,W*0.07,H*0.06,4);c.fill();
 c.fillStyle='#f2c49b';circ(c,W*0.91,H*0.27,H*0.022);c.fill();
}

var CHARS=[{"name": "유나", "role": "신인 챌린저", "skin": "#f6cfae", "hair": "#4a2c1a", "main": "#e86a92", "sub": "#f7f3e8", "prop": "visor", "hs": 1}, {"name": "서준", "role": "정직한 스트로커", "skin": "#f2c49b", "hair": "#1c1c22", "main": "#3a6ea5", "sub": "#f7f3e8", "prop": "band", "hs": 0}, {"name": "미아", "role": "클레이 슬라이더", "skin": "#d99a6c", "hair": "#6a3a1a", "main": "#c65a2e", "sub": "#f2b544", "prop": "visor", "hs": 3}, {"name": "루나", "role": "스핀 마술사", "skin": "#f6cfae", "hair": "#2a2a5a", "main": "#7a5aa8", "sub": "#e86a92", "prop": "band", "hs": 4}, {"name": "카이", "role": "네트 러셔", "skin": "#e8b088", "hair": "#0e0e12", "main": "#2e7d5b", "sub": "#f2b544", "prop": "cap", "hs": 2}, {"name": "리아", "role": "센터코트 챔피언", "skin": "#f2c49b", "hair": "#8a6a2a", "main": "#f7f3e8", "sub": "#e86a92", "prop": "visor", "hs": 5}];
var EMOTIONS=["기본", "기쁨", "슬픔", "분노", "놀람", "결의", "부끄럼"];
var PALETTES=[["#f7f3e8", "#2e7d5b", "#e86a92", "#f2b544", "#3a6ea5"],["#14131a", "#00e5ff", "#ff2d95", "#ffd166", "#7cffb2"],["#f4f1ea", "#22252a", "#d7263d", "#2a5d8f", "#e8b13a"],["#0a1626", "#4fc3f7", "#b388ff", "#ffd54f", "#eaf6ff"]];
var FILTERS=["none", "watercolor-wash", "paper", "soft-vignette"];
function applyFilter(c,W,H,filter){
 if(!filter||filter==='none')return;
 if(filter.indexOf('vignette')>=0||filter==='noir'){var g=c.createRadialGradient(W/2,H/2,H*0.32,W/2,H/2,H*0.85);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(filter==='noir'?0.62:0.42)+')');c.fillStyle=g;c.fillRect(0,0,W,H);}
 if(filter==='sepia'||filter==='paper'){c.fillStyle='rgba(190,140,70,.2)';c.fillRect(0,0,W,H);}
 if(filter==='halftone'){c.fillStyle='rgba(20,20,25,.32)';for(var y=4;y<H;y+=9)for(var x=4;x<W;x+=9){c.beginPath();c.arc(x+(y%18?4:0),y,1.7,0,6.2832);c.fill();}}
 if(filter==='crt'){c.fillStyle='rgba(0,0,0,.22)';for(var y2=0;y2<H;y2+=4)c.fillRect(0,y2,W,2);}
 if(filter.indexOf('grain')>=0){var R=rng(99);for(var i=0;i<900;i++){c.fillStyle='rgba(255,255,255,'+(R()*0.16)+')';c.fillRect(R()*W,R()*H,1.6,1.6);}}
 if(filter==='neon'||filter==='aurora-glow'){c.fillStyle='rgba(0,229,255,.1)';c.fillRect(0,0,W,H/2);c.fillStyle='rgba(255,45,149,.1)';c.fillRect(0,H/2,W,H/2);}
 if(filter==='frost'||filter==='sparkle'||filter==='watercolor-wash'){var R2=rng(7);for(var j=0;j<130;j++){c.fillStyle='rgba(255,255,255,'+(0.25+R2()*0.6)+')';c.beginPath();c.arc(R2()*W,R2()*H,1+R2()*2.4,0,6.2832);c.fill();}}
}
global.PointSprites063={version:'2.0',game:'063-tennis-rally',chars:CHARS,emotions:EMOTIONS,palettes:PALETTES,filters:FILTERS,
 sprites:["bg", "court", "player", "opponent", "ball", "portrait-watercolor"],drawPortrait:drawPortrait,drawScene:drawScene,applyFilter:applyFilter};
})(typeof window!=='undefined'?window:this);
