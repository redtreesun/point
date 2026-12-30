/* 061-baseball-club sprites v2 — 신문 하프톤 도트 초상 / 스코어북 노트·잉크 스탬프 연출 (단일 오프라인, 외부 요청 0) */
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
 /* 신문 하프톤: 종이+도트 스크린톤+잉크 외곽+스탬프 */
 c.save();c.translate(x,y);
 c.fillStyle='#f4f1ea';rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.12);c.fill();
 c.strokeStyle='#22252a';c.lineWidth=s*0.05;rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.12);c.stroke();
 c.save();rr(c,-s*1.22,-s*1.42,s*2.44,s*3.04,s*0.08);c.clip();
 c.fillStyle='#e9e2d2';c.fillRect(-s*1.22,-s*1.42,s*2.44,s*3.04);
 var R=rng(61);c.fillStyle='rgba(34,37,42,.16)';
 for(var gy=0;gy<26;gy++)for(var gx=0;gx<20;gx++){circ(c,-s*1.2+gx*s*0.128+(gy%2)*s*0.06,-s*1.4+gy*s*0.128,s*0.02+R()*s*0.012);c.fill();}
 /* 유니폼 */
 c.fillStyle=ch.sub;poly(c,[[-s*1.05,s*1.62],[-s*0.72,s*0.95],[0,s*1.25],[s*0.72,s*0.95],[s*1.05,s*1.62]]);c.fill();
 c.fillStyle=ch.main;poly(c,[[-s*0.72,s*0.95],[0,s*1.25],[s*0.72,s*0.95],[s*0.55,s*0.82],[0,s*1.08],[-s*0.55,s*0.82]]);c.fill();
 c.strokeStyle='#22252a';c.lineWidth=s*0.045;ln(c,0,s*1.25,0,s*1.62);
 for(var b=0;b<3;b++){c.fillStyle='#22252a';circ(c,0,s*(1.34+b*0.13),s*0.035);c.fill();}
 /* 목/얼굴 */
 c.fillStyle=shade(ch.skin,0.92);rr(c,-s*0.22,s*0.62,s*0.44,s*0.5,s*0.14);c.fill();
 hairShape(c,0,-s*0.05,s,ch,'ink');
 c.fillStyle=ch.skin;ell(c,0,0,s*0.74,s*0.86);c.fill();
 c.strokeStyle='#22252a';c.lineWidth=s*0.05;ell(c,0,0,s*0.74,s*0.86);c.stroke();
 /* 하프톤 음영: 얼굴 오른쪽 도트 */
 c.save();ell(c,0,0,s*0.74,s*0.86);c.clip();c.fillStyle='rgba(34,37,42,.4)';
 for(var hy=0;hy<16;hy++)for(var hx=0;hx<8;hx++){var px=s*0.18+hx*s*0.085,py=-s*0.8+hy*s*0.105;circ(c,px,py,s*0.012+hx*s*0.004);c.fill();}
 c.restore();
 if(ch.prop!=='glasses'&&ch.prop!=='mask')hairShape(c,0,-s*0.22,s,ch,'ink');
 faceFeat(c,0,s*0.02,s*0.92,emo,'#22252a',s*0.055,'ink');
 propDraw(c,0,-s*0.05,s,ch);
 c.restore();
 /* 스탬프 */
 c.save();c.translate(s*0.82,s*1.28);c.rotate(-0.22);c.strokeStyle='#d7263d';c.lineWidth=s*0.045;rr(c,-s*0.42,-s*0.2,s*0.84,s*0.4,s*0.08);c.stroke();
 c.fillStyle='#d7263d';c.font='700 '+Math.round(s*0.24)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('기록',0,0);c.restore();
 c.restore();
}


function drawScene(c,W,H,t,pal,stage){
 var sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,stage>=4?'#1a2a4a':'#8ec9e8');sky.addColorStop(0.55,stage>=4?'#3a4a7a':'#cfe8f2');sky.addColorStop(0.56,'#3e7d44');sky.addColorStop(1,'#2a5d30');
 c.fillStyle=sky;c.fillRect(0,0,W,H);
 /* 구름/조명탑 */
 c.fillStyle=stage>=4?'rgba(255,240,190,.95)':'rgba(255,255,255,.9)';
 if(stage>=4){[-0.05,0.5,1.02].forEach(function(fx){c.fillStyle='#22252a';c.fillRect(W*fx-3,H*0.12,6,H*0.34);c.fillStyle='#ffe9a8';for(var i=0;i<6;i++){circ(c,W*fx-16+(i%3)*16,H*0.09+Math.floor(i/3)*15,6);c.fill();}
   var lg=c.createRadialGradient(W*fx,H*0.1,4,W*fx,H*0.1,H*0.4);lg.addColorStop(0,'rgba(255,233,168,.35)');lg.addColorStop(1,'rgba(255,233,168,0)');c.fillStyle=lg;c.fillRect(W*fx-H*0.4,0,H*0.8,H*0.6);});}
 else{for(var cl=0;cl<5;cl++){var cx=((cl*0.23+t*0.004)%1.2-0.1)*W,cy=H*(0.07+cl*0.045);ell(c,cx,cy,W*0.07,H*0.028);c.fill();ell(c,cx+W*0.04,cy+H*0.012,W*0.05,H*0.022);c.fill();}}
 /* 관중석 */
 c.fillStyle=stage>=4?'#2a3350':'#5a6a7a';c.fillRect(0,H*0.3,W,H*0.16);
 var R=rng(610+stage);
 for(var i=0;i<420;i++){c.fillStyle=['#f4f1ea','#d7263d','#2a5d8f','#e8b13a','#7a7f87'][i%5];
   var bob=Math.sin(t*3+i)*1.6;circ(c,R()*W,H*0.315+R()*H*0.12+bob,2.4+R()*2);c.fill();}
 c.fillStyle='#22252a';c.fillRect(0,H*0.455,W,4);
 /* 전광판 */
 c.fillStyle='#171a20';rr(c,W*0.36,H*0.13,W*0.28,H*0.15,8);c.fill();c.strokeStyle='#e8b13a';c.lineWidth=3;rr(c,W*0.36,H*0.13,W*0.28,H*0.15,8);c.stroke();
 c.fillStyle='#ffd54f';c.font='700 '+Math.round(H*0.045)+'px sans-serif';c.textAlign='center';c.fillText('POINT 구장',W*0.5,H*0.2);
 c.fillStyle='#f4f1ea';c.font=Math.round(H*0.03)+'px sans-serif';c.fillText('STAGE '+(stage+1),W*0.5,H*0.245);
 /* 잔디 줄무늬 원근 */
 for(var s2=0;s2<8;s2++){c.fillStyle=s2%2?'rgba(255,255,255,.06)':'rgba(0,0,0,.07)';
   poly(c,[[W*0.5+(s2-4)*W*0.06,H*0.46],[W*0.5+(s2-3)*W*0.06,H*0.46],[W*0.5+(s2-3)*W*0.22,H],[W*0.5+(s2-4)*W*0.22,H]]);c.fill();}
 /* 내야 흙 다이아몬드 */
 c.fillStyle='#b5794a';poly(c,[[W*0.5,H*0.52],[W*0.78,H*0.78],[W*0.5,H*1.02],[W*0.22,H*0.78]]);c.fill();
 c.fillStyle='#3e7d44';poly(c,[[W*0.5,H*0.58],[W*0.7,H*0.78],[W*0.5,H*0.95],[W*0.3,H*0.78]]);c.fill();
 c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;ln(c,W*0.5,H*0.98,W*0.06,H*0.6);ln(c,W*0.5,H*0.98,W*0.94,H*0.6);
 /* 마운드/베이스 */
 c.fillStyle='#c98a5a';ell(c,W*0.5,H*0.62,W*0.09,H*0.035);c.fill();
 c.fillStyle='#fff';[[0.5,0.98],[0.78,0.78],[0.5,0.55],[0.22,0.78]].forEach(function(p){rr(c,W*p[0]-9,H*p[1]-5,18,10,2);c.fill();});
}

var CHARS=[{"name": "민준", "role": "주장·4번타자", "skin": "#f2c49b", "hair": "#2b2118", "main": "#d7263d", "sub": "#f4f1ea", "prop": "cap", "hs": 0}, {"name": "서연", "role": "기록원·매니저", "skin": "#f6cfae", "hair": "#5a3220", "main": "#2a5d8f", "sub": "#f4f1ea", "prop": "glasses", "hs": 1}, {"name": "태오", "role": "에이스 투수", "skin": "#e8b088", "hair": "#14100c", "main": "#22252a", "sub": "#d7263d", "prop": "cap", "hs": 2}, {"name": "지우", "role": "신인 외야수", "skin": "#f2c49b", "hair": "#7a4a1e", "main": "#e8b13a", "sub": "#22252a", "prop": "band", "hs": 3}, {"name": "하린", "role": "포수·작전참모", "skin": "#f6cfae", "hair": "#3a2a4a", "main": "#2a5d8f", "sub": "#e8b13a", "prop": "mask", "hs": 4}, {"name": "도현", "role": "라이벌 4번타자", "skin": "#d99a6c", "hair": "#0e0e12", "main": "#3a3f47", "sub": "#d7263d", "prop": "cap", "hs": 5}];
var EMOTIONS=["기본", "기쁨", "슬픔", "분노", "놀람", "결의", "부끄럼"];
var PALETTES=[["#f4f1ea", "#22252a", "#d7263d", "#2a5d8f", "#e8b13a"],["#14131a", "#00e5ff", "#ff2d95", "#ffd166", "#7cffb2"],["#f4f1ea", "#22252a", "#d7263d", "#2a5d8f", "#e8b13a"],["#0a1626", "#4fc3f7", "#b388ff", "#ffd54f", "#eaf6ff"]];
var FILTERS=["none", "halftone", "sepia", "vignette"];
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
global.PointSprites061={version:'2.0',game:'061-baseball-club',chars:CHARS,emotions:EMOTIONS,palettes:PALETTES,filters:FILTERS,
 sprites:["bg", "pitcher", "batter", "ball", "runner", "portrait-halftone"],drawPortrait:drawPortrait,drawScene:drawScene,applyFilter:applyFilter};
})(typeof window!=='undefined'?window:this);
