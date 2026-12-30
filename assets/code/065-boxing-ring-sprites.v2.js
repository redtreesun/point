/* 065-boxing-ring sprites v2 — 목판화 굵은 해칭 초상 / 누아르 필름 스트립·포스터 연출 (단일 오프라인, 외부 요청 0) */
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
 /* 목판화 누아르: 굵은 검은 윤곽 + 해칭 음영 + 필름 구멍 */
 c.save();c.translate(x,y);
 c.fillStyle='#14100c';rr(c,-s*1.42,-s*1.62,s*2.84,s*3.44,s*0.08);c.fill();
 c.fillStyle='#f2e6d8';
 for(var h=0;h<9;h++){rr(c,-s*1.34,-s*1.5+h*s*0.38,s*0.16,s*0.22,s*0.04);c.fill();rr(c,s*1.18,-s*1.5+h*s*0.38,s*0.16,s*0.22,s*0.04);c.fill();}
 c.save();rr(c,-s*1.12,-s*1.5,s*2.24,s*3.2,s*0.05);c.clip();
 var g=c.createRadialGradient(0,-s*0.3,s*0.3,0,0,s*2.2);g.addColorStop(0,'#4a3428');g.addColorStop(1,'#17100d');c.fillStyle=g;c.fillRect(-s*1.12,-s*1.5,s*2.24,s*3.2);
 /* 로브/몸통 */
 c.fillStyle=ch.main;poly(c,[[-s*1.05,s*1.7],[-s*0.78,s*0.9],[0,s*1.24],[s*0.78,s*0.9],[s*1.05,s*1.7]]);c.fill();
 c.strokeStyle='#0c0906';c.lineWidth=s*0.07;poly(c,[[-s*1.05,s*1.7],[-s*0.78,s*0.9],[0,s*1.24],[s*0.78,s*0.9],[s*1.05,s*1.7]]);c.stroke();
 c.fillStyle=ch.sub;poly(c,[[-s*0.34,s*1.02],[0,s*1.24],[s*0.34,s*1.02],[s*0.2,s*0.9],[0,s*1.08],[-s*0.2,s*0.9]]);c.fill();
 /* 얼굴: 밝은 면 + 해칭 그림자 */
 hairShape(c,0,-s*0.06,s,ch,'wood');
 c.fillStyle=ch.skin;ell(c,0,0,s*0.74,s*0.88);c.fill();
 c.save();ell(c,0,0,s*0.74,s*0.88);c.clip();
 c.fillStyle=shade(ch.skin,0.72);c.fillRect(s*0.12,-s*0.9,s*0.65,s*1.8);
 c.strokeStyle='rgba(12,9,6,.85)';c.lineWidth=s*0.035;
 for(var i=0;i<15;i++){ln(c,s*0.14+i*s*0.045,-s*0.88,s*0.02+i*s*0.045,s*0.88);}
 c.strokeStyle='rgba(12,9,6,.4)';
 for(var j=0;j<10;j++){ln(c,-s*0.72,-s*0.7+j*s*0.16,-s*0.42,-s*0.85+j*s*0.16);}
 c.restore();
 c.strokeStyle='#0c0906';c.lineWidth=s*0.075;ell(c,0,0,s*0.74,s*0.88);c.stroke();
 hairShape(c,0,-s*0.26,s,ch,'wood');
 /* 머리 해칭 */
 c.strokeStyle='rgba(242,230,216,.35)';c.lineWidth=s*0.03;
 for(var k=0;k<7;k++)ln(c,-s*0.6+k*s*0.2,-s*0.95,-s*0.68+k*s*0.2,-s*0.6);
 faceFeat(c,0,s*0.03,s*0.92,emo,'#0c0906',s*0.065,'wood');
 propDraw(c,0,-s*0.05,s,ch);
 /* 붉은 도장 액센트 */
 c.fillStyle='#e63946';circ(c,s*0.88,-s*1.22,s*0.2);c.fill();
 c.fillStyle='#f2e6d8';c.font='700 '+Math.round(s*0.26)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('拳',s*0.88,-s*1.21);
 c.restore();c.restore();
}


function drawScene(c,W,H,t,pal,stage){
 var g=c.createRadialGradient(W*0.5,H*0.42,H*0.1,W*0.5,H*0.5,H*0.95);
 g.addColorStop(0,'#4a3428');g.addColorStop(0.55,'#2a1d1a');g.addColorStop(1,'#0e0906');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 var R=rng(650+stage);
 /* 관중 실루엣 */
 for(var i=0;i<340;i++){var yy=H*0.06+R()*H*0.3;c.fillStyle='rgba(10,6,4,'+(0.55+R()*0.45)+')';
   circ(c,R()*W,yy,3+R()*4.5);c.fill();}
 for(var f=0;f<26;f++){if(Math.sin(t*2.2+f*7.3)>0.93){c.fillStyle='rgba(255,255,240,.95)';circ(c,R()*W,H*0.08+R()*H*0.26,3);c.fill();}}
 /* 조명 리그 */
 c.fillStyle='#0c0906';c.fillRect(W*0.3,H*0.03,W*0.4,10);
 [0.36,0.5,0.64].forEach(function(fx){var lg=c.createRadialGradient(W*fx,H*0.06,4,W*fx,H*0.06,H*0.55);
   lg.addColorStop(0,'rgba(255,240,200,.4)');lg.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=lg;c.fillRect(0,0,W,H);
   c.fillStyle='#ffe9a8';circ(c,W*fx,H*0.055,7);c.fill();
   c.fillStyle='rgba(255,240,200,.07)';poly(c,[[W*fx-9,H*0.06],[W*fx+9,H*0.06],[W*fx+W*0.2,H*0.82],[W*fx-W*0.2,H*0.82]]);c.fill();});
 /* 링 캔버스 원근 */
 var top=H*0.52,bot=H*0.99,lx=W*0.14,rx=W*0.86,blx=W*0.03,brx=W*0.97;
 c.fillStyle='#d8cbb4';poly(c,[[lx,top],[rx,top],[brx,bot],[blx,bot]]);c.fill();
 c.fillStyle='rgba(90,70,60,.16)';for(var s2=0;s2<26;s2++){ell(c,lx+R()*(rx-lx),top+R()*(bot-top),W*0.02,H*0.012,R()*3);c.fill();}
 /* 캔버스 로고 */
 c.save();c.translate(W*0.5,H*0.78);c.scale(1,0.42);c.strokeStyle='rgba(230,57,70,.55)';c.lineWidth=7;circ(c,0,0,W*0.13);c.stroke();
 c.fillStyle='rgba(42,29,26,.6)';c.font='700 '+Math.round(H*0.07)+'px sans-serif';c.textAlign='center';c.fillText('POINT',0,H*0.025);c.restore();
 /* 링 에이프런 */
 c.fillStyle='#8f1f2c';poly(c,[[blx,bot],[brx,bot],[brx,H],[blx,H]]);c.fill();
 /* 포스트+로프 */
 var posts=[[lx,top,'#e63946'],[rx,top,'#2a5d8f'],[blx,bot,'#2a5d8f'],[brx,bot,'#e63946']];
 var ropeCols=['#e63946','#f2e6d8','#2a5d8f'];
 for(var r2=0;r2<3;r2++){var ry=r2*H*0.055;c.strokeStyle=ropeCols[r2];c.lineWidth=4.5;
   c.beginPath();c.moveTo(lx,top-H*0.17+ry);c.quadraticCurveTo(W*0.5,top-H*0.15+ry,rx,top-H*0.17+ry);c.stroke();
   ln(c,lx,top-H*0.17+ry,blx,bot-H*0.24+ry*1.5);ln(c,rx,top-H*0.17+ry,brx,bot-H*0.24+ry*1.5);}
 posts.forEach(function(p){c.fillStyle='#3a2a22';c.fillRect(p[0]-5,p[1]-H*0.2,10,H*0.2);
   c.fillStyle=p[2];rr(c,p[0]-13,p[1]-H*0.21,26,H*0.13,6);c.fill();});
 /* 앞 로프(하단) */
 for(var r3=0;r3<3;r3++){c.strokeStyle=ropeCols[r3];c.lineWidth=5;c.beginPath();
   c.moveTo(blx,bot-H*0.24+r3*H*0.08);c.quadraticCurveTo(W*0.5,bot-H*0.2+r3*H*0.08,brx,bot-H*0.24+r3*H*0.08);c.stroke();}
}

var CHARS=[{"name": "강호", "role": "도전자", "skin": "#e8b088", "hair": "#14100c", "main": "#e63946", "sub": "#f2e6d8", "prop": "glove", "hs": 2}, {"name": "미라", "role": "트레이너", "skin": "#f2c49b", "hair": "#3a1a1a", "main": "#f1c40f", "sub": "#2a1d1a", "prop": "whistle", "hs": 1}, {"name": "덕수", "role": "노장 코치", "skin": "#d99a6c", "hair": "#8a8a8a", "main": "#5a463c", "sub": "#f2e6d8", "prop": "towel", "hs": 0}, {"name": "레온", "role": "속도의 챔피언", "skin": "#8a5a3a", "hair": "#0c0c10", "main": "#f1c40f", "sub": "#e63946", "prop": "glove", "hs": 5}, {"name": "사라", "role": "카운터의 여왕", "skin": "#f6cfae", "hair": "#5a1a2a", "main": "#e63946", "sub": "#f1c40f", "prop": "glove", "hs": 4}, {"name": "타이탄", "role": "무패 챔피언", "skin": "#c98a5a", "hair": "#1c1c22", "main": "#2a1d1a", "sub": "#f1c40f", "prop": "belt", "hs": 3}];
var EMOTIONS=["기본", "기쁨", "슬픔", "분노", "놀람", "결의", "부끄럼"];
var PALETTES=[["#2a1d1a", "#e63946", "#f1c40f", "#f2e6d8", "#5a463c"],["#14131a", "#00e5ff", "#ff2d95", "#ffd166", "#7cffb2"],["#f4f1ea", "#22252a", "#d7263d", "#2a5d8f", "#e8b13a"],["#0a1626", "#4fc3f7", "#b388ff", "#ffd54f", "#eaf6ff"]];
var FILTERS=["none", "film-grain", "noir", "sepia"];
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
global.PointSprites065={version:'2.0',game:'065-boxing-ring',chars:CHARS,emotions:EMOTIONS,palettes:PALETTES,filters:FILTERS,
 sprites:["bg", "ring", "foe", "myGlove", "portrait-woodcut"],drawPortrait:drawPortrait,drawScene:drawScene,applyFilter:applyFilter};
})(typeof window!=='undefined'?window:this);
