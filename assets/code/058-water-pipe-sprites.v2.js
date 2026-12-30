/* 058-water-pipe v2 sprites — 스테인드글라스 + 납선 + 보석색 면분할 / 유리 파편 초상 / 장미창 헤일로 / 빛나는 물 흐름 점선 (offline, no external requests) */
"use strict";
var CAST=[{"name": "미르", "role": "물길 마법사", "skin": "#f2c9a0", "hair": "#2d6a9f", "hairStyle": 3, "outfit": "#10101a", "acc": "물방울 지팡이"}, {"name": "시장 로한", "role": "가뭄 도시 시장", "skin": "#d9a06b", "hair": "#3a2c20", "hairStyle": 0, "outfit": "#f2c14e", "acc": "황금 인장"}, {"name": "샘 정령", "role": "수원지의 정령", "skin": "#bfe8ff", "hair": "#5fc9f8", "hairStyle": 5, "outfit": "#2d6a9f", "acc": "샘물 왕관"}, {"name": "배관공 타로", "role": "시공 반장", "skin": "#e8b98a", "hair": "#222222", "hairStyle": 4, "outfit": "#9b5de5", "acc": "렌치"}, {"name": "가뭄왕", "role": "마른 대지의 왕", "skin": "#c9a06b", "hair": "#8a5a2b", "hairStyle": 2, "outfit": "#6b3a1e", "acc": "갈라진 가면"}, {"name": "비 정령", "role": "마지막 정령", "skin": "#d6f0ff", "hair": "#9b5de5", "hairStyle": 1, "outfit": "#5fc9f8", "acc": "빗방울 귀걸이"}];
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

function PORTRAIT(c,idx,emo,x,y,s,t){var p=CAST[idx];c.save();c.translate(x,y);
 var jewel=['#f2c14e','#5fc9f8','#9b5de5','#2d6a9f','#e85d75','#3ecf8e'];
 /* stained-glass halo: leaded segments */
 for(var i=0;i<12;i++){var a1=i/12*6.283,a2=(i+1)/12*6.283;c.fillStyle=jewel[(i+idx)%6];c.globalAlpha=.85;
  c.beginPath();c.moveTo(0,-s*.1);c.arc(0,-s*.1,s*.95,a1,a2);c.closePath();c.fill();
  c.globalAlpha=1;c.strokeStyle='#14141f';c.lineWidth=4;c.stroke()}
 c.fillStyle='#10101a';c.beginPath();c.arc(0,-s*.1,s*.68,0,7);c.fill();c.stroke();
 /* robe as glass panes */
 var panes=[[-.66,1,-.4,.44,0,1],[0,1,-.4,.44,0,.5],[0,1,0,.5,.4,.44],[.66,1,.4,.44,0,1]];
 panes.forEach(function(q,i){c.fillStyle=i%2?p.outfit:jewel[(idx+i)%6];c.globalAlpha=.92;c.beginPath();
  c.moveTo(q[0]*s,q[1]*s);c.lineTo(q[2]*s,q[3]*s);c.lineTo(q[4]*s,q[5]*s);c.closePath();c.fill();c.globalAlpha=1;c.strokeStyle='#14141f';c.lineWidth=4;c.stroke()});
 /* face split into leaded panes (left light / right shade) */
 function pane(pts,col){c.fillStyle=col;c.beginPath();pts.forEach(function(q,i){c[i?'lineTo':'moveTo'](q[0]*s,q[1]*s)});c.closePath();c.fill();c.strokeStyle='#14141f';c.lineWidth=3.5;c.stroke()}
 pane([[0,-.58],[-.4,-.5],[-.38,.12],[0,.44]],p.skin);
 pane([[0,-.58],[.4,-.5],[.38,.12],[0,.44]],shade(p.skin,-28));
 pane([[0,-.58],[-.4,-.5],[0,-.28]],'rgba(255,255,255,.35)');
 pane([[0,.44],[-.38,.12],[0,.2]],'rgba(0,0,0,.12)');
 /* hair panes */
 if(p.hairStyle===5){for(i=-2;i<=2;i++)pane([[i*.17,-.55],[i*.17+.08,-.98],[i*.17+.17,-.55]],i%2?p.hair:jewel[(idx+i+6)%6])}
 else if(p.hairStyle===4){pane([[-.44,-.38],[-.3,-.86],[0,-.94],[0,-.5]],p.hair);pane([[.44,-.38],[.3,-.86],[0,-.94],[0,-.5]],shade(p.hair,-30));
  if(idx===4){c.strokeStyle='#14141f';c.lineWidth=3;c.beginPath();c.moveTo(-s*.3,-s*.7);c.lineTo(-s*.08,-s*.45);c.lineTo(-s*.2,-s*.3);c.stroke()}}
 else if(p.hairStyle===2){pane([[-.36,-.5],[0,-.92],[0,-.55]],p.hair);pane([[.36,-.5],[0,-.92],[0,-.55]],shade(p.hair,-25));
  pane([[-.22,.18],[.22,.18],[0,.9]],'#d8cfc0')}
 else{pane([[-.46,-.15],[-.4,-.72],[0,-.9],[0,-.42],[-.24,-.5]],p.hair);
  pane([[.46,-.15],[.4,-.72],[0,-.9],[0,-.42],[.24,-.5]],shade(p.hair,-32));
  if(p.hairStyle===1){pane([[-.56,-.15],[-.4,-.15],[-.42,.6],[-.58,.5]],p.hair);pane([[.56,-.15],[.4,-.15],[.42,.6],[.58,.5]],shade(p.hair,-32))}
  if(p.hairStyle===3){pane([[.42,-.6],[.68,-.72],[.6,-.05],[.44,-.15]],p.hair)}}
 /* glass gem eyes */
 [-1,1].forEach(function(d){c.fillStyle=emo==='angry'?'#e85d75':'#5fc9f8';
  c.beginPath();c.moveTo(d*s*.2,-s*.16);c.lineTo(d*s*.29,-s*.05);c.lineTo(d*s*.2,s*.05);c.lineTo(d*s*.11,-s*.05);c.closePath();c.fill();
  c.strokeStyle='#14141f';c.lineWidth=3;c.stroke();
  c.fillStyle='#fff';c.beginPath();c.arc(d*s*.18,-s*.08,s*.028,0,7);c.fill();
  c.strokeStyle='#14141f';c.lineWidth=4;c.lineCap='round';c.beginPath();
  c.moveTo(d*s*.32,-s*.27);c.lineTo(d*s*.09,-s*.27+(emo==='angry'?s*.1:emo==='sad'?-s*.08:emo==='surprise'?-s*.06:0));c.stroke()});
 /* mouth pane */
 c.strokeStyle='#14141f';c.lineWidth=4;c.lineCap='round';c.beginPath();
 if(emo==='smile')c.arc(0,s*.17,s*.16,.3,2.84);
 else if(emo==='sad')c.arc(0,s*.42,s*.14,3.5,5.9);
 else if(emo==='surprise'){c.fillStyle='#7a2d3a';c.beginPath();c.ellipse(0,s*.27,s*.08,s*.11,0,0,7);c.fill();c.stroke()}
 else if(emo==='angry'){c.moveTo(-s*.14,s*.3);c.lineTo(0,s*.24);c.lineTo(s*.14,s*.3);c.stroke()}
 else if(emo==='shy')c.arc(s*.04,s*.19,s*.1,.4,2.5);
 else{c.moveTo(-s*.11,s*.28);c.lineTo(s*.11,s*.28)}
 if(emo!=='surprise')c.stroke();
 if(emo==='shy'){c.fillStyle='rgba(232,93,117,.5)';[-1,1].forEach(function(d){c.beginPath();c.moveTo(d*s*.24,s*.08);c.lineTo(d*s*.38,s*.14);c.lineTo(d*s*.26,s*.22);c.closePath();c.fill()})}
 /* sparkle */
 c.fillStyle='rgba(255,255,255,.9)';var sx=s*.62,sy=-s*.68+Math.sin(t*3+idx)*s*.04;
 c.beginPath();c.moveTo(sx,sy-s*.12);c.lineTo(sx+s*.03,sy-s*.03);c.lineTo(sx+s*.12,sy);c.lineTo(sx+s*.03,sy+s*.03);c.lineTo(sx,sy+s*.12);c.lineTo(sx-s*.03,sy+s*.03);c.lineTo(sx-s*.12,sy);c.lineTo(sx-s*.03,sy-s*.03);c.closePath();c.fill();
 c.restore()}
function shade(hex,amt){var n=parseInt(hex.slice(1),16),r=clamp((n>>16)+amt,0,255),g=clamp((n>>8&255)+amt,0,255),b=clamp((n&255)+amt,0,255);return 'rgb('+r+','+g+','+b+')'}

function drawEntity(c,kind,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);var masks=[10,6,14,15,2,15];var m=masks[kind%6];var D=[{dx:0,dy:-1,b:1},{dx:1,dy:0,b:2},{dx:0,dy:1,b:4},{dx:-1,dy:0,b:8}];D.forEach(function(d){if(!(m&d.b))return;c.strokeStyle='#14141f';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(d.dx*44,d.dy*44);c.stroke();c.strokeStyle='#5fc9f8';c.lineWidth=14;c.beginPath();c.moveTo(0,0);c.lineTo(d.dx*44,d.dy*44);c.stroke();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=4;c.setLineDash([8,12]);c.lineDashOffset=-t*50;c.beginPath();c.moveTo(0,0);c.lineTo(d.dx*44,d.dy*44);c.stroke();c.setLineDash([])});c.fillStyle='#9be2ff';c.beginPath();c.arc(0,0,13,0,7);c.fill();c.strokeStyle='#14141f';c.lineWidth=3;c.stroke();c.restore()}
var PointSprites058={version:'v2',game:'058-water-pipe',cast:CAST,
 emotions:['neutral','smile','sad','angry','surprise','resolve','shy'],
 drawPortrait:function(c,idx,emo,x,y,s,t){PORTRAIT(c,idx,emo,x,y,s,t||0)},
 drawEntity:drawEntity};
if(typeof window!=='undefined')window.PointSprites058=PointSprites058;
if(typeof module!=='undefined')module.exports=PointSprites058;
