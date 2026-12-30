/* 064-ice-skating sprites v2 — 각진 프리즘 면분할 초상 / 얼음 거울 조각·오로라 연출 (단일 오프라인, 외부 요청 0) */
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
 /* 빙결 프리즘: 면분할 폴리곤 얼굴 + 오로라 + 크리스털 */
 c.save();c.translate(x,y);
 var g=c.createLinearGradient(0,-s*1.6,0,s*1.8);g.addColorStop(0,'#0a1e3a');g.addColorStop(0.55,'#123a6e');g.addColorStop(1,'#2a1a5e');
 c.fillStyle=g;rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.16);c.fill();
 c.save();rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.16);c.clip();
 /* 오로라 띠 */
 for(var a=0;a<3;a++){c.globalAlpha=0.28;c.fillStyle=['#4fc3f7','#7cffb2','#b388ff'][a];c.beginPath();
   c.moveTo(-s*1.4,-s*(1.25-a*0.3));
   for(var px=0;px<=8;px++)c.lineTo(-s*1.4+px*s*0.36,-s*(1.25-a*0.3)+Math.sin(px*1.1+a*2+(t||0)*0.4)*s*0.16);
   c.lineTo(s*1.4,-s*(0.55-a*0.3));c.lineTo(-s*1.4,-s*(0.55-a*0.3));c.closePath();c.fill();}
 c.globalAlpha=1;
 var R=rng(64+ch.hs*13);
 for(var i=0;i<70;i++){c.fillStyle='rgba(255,255,255,'+(0.3+R()*0.7)+')';circ(c,-s*1.3+R()*s*2.6,-s*1.5+R()*s*3.2,s*(0.008+R()*0.02));c.fill();}
 /* 드레스 프리즘 */
 var dress=[[-s*1.1,s*1.7],[-s*0.66,s*0.92],[0,s*1.16],[s*0.66,s*0.92],[s*1.1,s*1.7]];
 c.fillStyle=ch.main;poly(c,dress);c.fill();
 c.fillStyle='rgba(255,255,255,.35)';poly(c,[[0,s*1.16],[s*0.66,s*0.92],[s*1.1,s*1.7],[0,s*1.7]]);c.fill();
 c.fillStyle=ch.sub;c.globalAlpha=0.8;poly(c,[[-s*0.66,s*0.92],[0,s*1.16],[-s*0.2,s*1.7],[-s*1.1,s*1.7]]);c.fill();c.globalAlpha=1;
 for(var sp=0;sp<22;sp++){c.fillStyle='rgba(255,255,255,.9)';circ(c,-s*0.9+R()*s*1.8,s*1.0+R()*s*0.65,s*0.02);c.fill();}
 /* 얼굴 면분할 */
 hairShape(c,0,-s*0.06,s,ch,'crystal');
 var cx0=0,cy0=0,pts=[];for(var v=0;v<10;v++){var an=v/10*6.2832;pts.push([cx0+Math.cos(an)*s*0.74,cy0+Math.sin(an)*s*0.88]);}
 for(var f2=0;f2<10;f2++){c.fillStyle=shade(ch.skin,[1.06,0.98,0.9,0.82,0.76,0.8,0.88,0.96,1.03,1.08][f2]);
   poly(c,[[cx0,cy0+s*0.05],pts[f2],pts[(f2+1)%10]]);c.fill();}
 c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=s*0.02;
 for(var f3=0;f3<10;f3++)ln(c,cx0,cy0+s*0.05,pts[f3][0],pts[f3][1]);
 poly(c,pts);c.strokeStyle='rgba(180,225,255,.9)';c.lineWidth=s*0.035;c.stroke();
 hairShape(c,0,-s*0.3,s,ch,'crystal');
 faceFeat(c,0,s*0.03,s*0.9,emo,'#1a2a4a',s*0.05,'crystal');
 propDraw(c,0,-s*0.05,s,ch);
 /* 얼음 결정 */
 c.strokeStyle='rgba(200,240,255,.9)';c.lineWidth=s*0.03;
 [[-s*1.05,-s*1.15],[s*1.08,-s*0.9],[-s*1.12,s*0.4]].forEach(function(p){for(var q=0;q<6;q++){var aa=q*1.047;ln(c,p[0],p[1],p[0]+Math.cos(aa)*s*0.17,p[1]+Math.sin(aa)*s*0.17);}});
 c.restore();
 c.strokeStyle='rgba(160,220,255,.8)';c.lineWidth=s*0.035;rr(c,-s*1.35,-s*1.55,s*2.7,s*3.3,s*0.16);c.stroke();
 c.restore();
}


function drawScene(c,W,H,t,pal,stage){
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060f22');g.addColorStop(0.5,'#0e2a52');g.addColorStop(1,'#1a3a6e');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 /* 오로라 */
 for(var a=0;a<4;a++){c.globalAlpha=0.22;c.fillStyle=['#4fc3f7','#7cffb2','#b388ff','#ff8ac2'][a];c.beginPath();
   c.moveTo(-W*0.05,H*(0.06+a*0.07));
   for(var px=0;px<=10;px++)c.lineTo(px*W*0.11,H*(0.06+a*0.07)+Math.sin(px*0.9+a*1.7+t*0.35)*H*0.045);
   c.lineTo(W*1.05,H*(0.3+a*0.07));c.lineTo(-W*0.05,H*(0.3+a*0.07));c.closePath();c.fill();}
 c.globalAlpha=1;
 var R=rng(640+stage);
 for(var i=0;i<160;i++){c.fillStyle='rgba(255,255,255,'+(0.35+R()*0.65)+')';circ(c,R()*W,R()*H*0.5,0.8+R()*1.8);c.fill();}
 /* 관중 어둠+폰 불빛 */
 c.fillStyle='rgba(6,14,30,.85)';c.fillRect(0,H*0.34,W,H*0.15);
 for(var j=0;j<200;j++){c.fillStyle=R()>0.86?'rgba(255,240,190,.95)':'rgba(160,200,240,.5)';circ(c,R()*W,H*0.36+R()*H*0.11,1.6+R()*1.6);c.fill();}
 /* 링크 얼음 */
 var ig=c.createLinearGradient(0,H*0.49,0,H);ig.addColorStop(0,'#bfe6fb');ig.addColorStop(0.4,'#e3f4ff');ig.addColorStop(1,'#a8d8f5');
 c.fillStyle=ig;poly(c,[[W*0.06,H*0.49],[W*0.94,H*0.49],[W*1.02,H],[ -W*0.02,H]]);c.fill();
 /* 스케이트 궤적 곡선 */
 c.strokeStyle='rgba(90,160,220,.4)';c.lineWidth=2;
 for(var s2=0;s2<7;s2++){c.beginPath();c.ellipse(W*0.5,H*0.8,W*(0.12+s2*0.055),H*(0.035+s2*0.028),0,0.15,5.6);c.stroke();}
 /* 얼음 균열/반짝임 */
 c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.4;
 for(var k=0;k<16;k++){var kx=R()*W,ky=H*0.55+R()*H*0.42;c.beginPath();c.moveTo(kx,ky);
   for(var q=0;q<4;q++){kx+=(R()-0.5)*W*0.06;ky+=(R()-0.3)*H*0.03;c.lineTo(kx,ky);}c.stroke();}
 for(var sp=0;sp<90;sp++){c.fillStyle='rgba(255,255,255,'+(0.4+0.6*Math.abs(Math.sin(t*2+sp)))+')';
   var sx=R()*W,sy=H*0.52+R()*H*0.46;circ(c,sx,sy,1.4);c.fill();}
 /* 스포트라이트 */
 [0.22,0.5,0.78].forEach(function(fx,i2){var lg=c.createRadialGradient(W*fx,H*0.72,6,W*fx,H*0.72,H*0.34);
   lg.addColorStop(0,'rgba(255,255,240,.4)');lg.addColorStop(1,'rgba(255,255,240,0)');c.fillStyle=lg;ell(c,W*fx,H*0.74,W*0.17,H*0.2);c.fill();
   c.fillStyle='rgba(255,255,220,.1)';poly(c,[[W*fx-8,0],[W*fx+8,0],[W*fx+W*0.14,H*0.78],[W*fx-W*0.14,H*0.78]]);c.fill();});
 /* 보드 */
 c.fillStyle='#eaf6ff';c.fillRect(0,H*0.465,W,H*0.028);c.fillStyle='#1565c0';c.fillRect(0,H*0.465,W,4);
 c.fillStyle='#1565c0';c.font='700 '+Math.round(H*0.026)+'px sans-serif';c.textAlign='center';
 c.fillText('ICE JUMP · '+['동네 링크','새벽 링크','왈츠 홀','오로라 돔','국제 대회','크리스털 돔'][Math.min(stage,5)],W*0.5,H*0.487);
}

var CHARS=[{"name": "아린", "role": "후반 역전의 신인", "skin": "#f6cfae", "hair": "#2a1a3a", "main": "#4fc3f7", "sub": "#eaf6ff", "prop": "tiara", "hs": 1}, {"name": "유나", "role": "새내기 스케이터", "skin": "#f2c49b", "hair": "#5a3220", "main": "#ffd54f", "sub": "#1565c0", "prop": "ribbon", "hs": 3}, {"name": "미아", "role": "왈츠의 소녀", "skin": "#f6cfae", "hair": "#8a6a2a", "main": "#f8bbd0", "sub": "#7b1fa2", "prop": "tiara", "hs": 4}, {"name": "렌", "role": "스텝 장인", "skin": "#e8b088", "hair": "#14141c", "main": "#1565c0", "sub": "#4fc3f7", "prop": "band", "hs": 2}, {"name": "소라", "role": "표현의 여왕", "skin": "#d99a6c", "hair": "#3a1a4a", "main": "#7b1fa2", "sub": "#ffd54f", "prop": "tiara", "hs": 5}, {"name": "엘레나", "role": "완벽주의 챔피언", "skin": "#f2e2d0", "hair": "#c9c9d4", "main": "#eaf6ff", "sub": "#1565c0", "prop": "tiara", "hs": 0}];
var EMOTIONS=["기본", "기쁨", "슬픔", "분노", "놀람", "결의", "부끄럼"];
var PALETTES=[["#eaf6ff", "#1565c0", "#7b1fa2", "#4fc3f7", "#ffd54f"],["#14131a", "#00e5ff", "#ff2d95", "#ffd166", "#7cffb2"],["#f4f1ea", "#22252a", "#d7263d", "#2a5d8f", "#e8b13a"],["#0a1626", "#4fc3f7", "#b388ff", "#ffd54f", "#eaf6ff"]];
var FILTERS=["none", "aurora-glow", "frost", "sparkle"];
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
global.PointSprites064={version:'2.0',game:'064-ice-skating',chars:CHARS,emotions:EMOTIONS,palettes:PALETTES,filters:FILTERS,
 sprites:["bg", "rink", "skater", "card", "aurora", "portrait-prism"],drawPortrait:drawPortrait,drawScene:drawScene,applyFilter:applyFilter};
})(typeof window!=='undefined'?window:this);
