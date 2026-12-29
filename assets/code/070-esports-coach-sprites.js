/* POINT STUDIO — 070 e스포츠 감독 v4 · 스프라이트 코드 (v4 게임에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,core,unit,node,coach,boss} */
(function(){
var W=390,H=800,PAL=["#03131f","#00ffc8","#ff4d6d","#0a2637","#3dff9e"];
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
/* ---------- 아트 (GameSprites): 홀로그램 아레나 ---------- */
var GameSprites=(function(){
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function bg(c,t,heat){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02101b');g.addColorStop(.45,PAL[3]);g.addColorStop(1,PAL[0]);
    c.fillStyle=g;c.fillRect(0,0,W,H);
    // 관중석 LED 도트
    for(var i=0;i<70;i++){var x=(i*53)%W,y=86+((i*29)%34);
      c.globalAlpha=.35+.35*Math.sin(t*3+i);c.fillStyle=i%5?PAL[1]:PAL[2];c.fillRect(x,y,3,3);}
    c.globalAlpha=1;
    // 아레나 바닥 (원근 그리드)
    c.save();c.beginPath();c.moveTo(28,150);c.lineTo(W-28,150);c.lineTo(W-8,690);c.lineTo(8,690);c.closePath();c.clip();
    var fg=c.createLinearGradient(0,150,0,690);fg.addColorStop(0,'rgba(0,255,200,.05)');fg.addColorStop(.5,'rgba(0,255,200,.13)');fg.addColorStop(1,'rgba(61,255,158,.06)');
    c.fillStyle=fg;c.fillRect(0,150,W,540);
    c.strokeStyle='rgba(0,255,200,.20)';c.lineWidth=1;
    for(var v=-4;v<=4;v++){c.beginPath();c.moveTo(W/2+v*34,150);c.lineTo(W/2+v*62,690);c.stroke();}
    for(var h=0;h<11;h++){var yy=150+Math.pow(h/10,1.6)*540;c.beginPath();c.moveTo(0,yy);c.lineTo(W,yy);c.stroke();}
    // 중앙 서클 + 라인
    c.strokeStyle='rgba(0,255,200,.55)';c.lineWidth=2;
    c.beginPath();c.ellipse(W/2,420,86,40,0,0,6.283);c.stroke();
    c.beginPath();c.moveTo(14,420);c.lineTo(W-14,420);c.stroke();
    // 스캔라인
    var sy=150+((t*90)%540);c.fillStyle='rgba(0,255,200,.10)';c.fillRect(0,sy,W,16);
    c.restore();
    c.strokeStyle=PAL[1];c.lineWidth=2;c.shadowColor=PAL[1];c.shadowBlur=12;
    c.beginPath();c.moveTo(28,150);c.lineTo(W-28,150);c.lineTo(W-8,690);c.lineTo(8,690);c.closePath();c.stroke();c.shadowBlur=0;
    if(heat>0){c.globalAlpha=Math.min(.22,heat*.12);c.fillStyle=PAL[2];c.fillRect(0,0,W,H);c.globalAlpha=1;}
  }
  function core(c,x,y,r,col,t,hpK,boss){
    c.save();c.translate(x,y);var bob=Math.sin(t*2.4)*4;c.translate(0,bob);
    c.globalAlpha=.25;c.fillStyle=col;c.beginPath();c.ellipse(0,r+16-bob,r*1.15,r*.3,0,0,6.283);c.fill();c.globalAlpha=1;
    c.shadowColor=col;c.shadowBlur=22;
    var g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#ffffff');g.addColorStop(.45,col);g.addColorStop(1,'#062a33');
    c.fillStyle=g;c.beginPath();
    c.moveTo(0,-r);c.lineTo(r*.72,-r*.25);c.lineTo(r*.45,r*.8);c.lineTo(0,r);c.lineTo(-r*.45,r*.8);c.lineTo(-r*.72,-r*.25);c.closePath();c.fill();
    c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.5;c.stroke();
    c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(0,-r*.1,r*.22+Math.sin(t*5)*2,0,6.283);c.fill();
    // 궤도 링
    c.strokeStyle=col;c.lineWidth=2;c.globalAlpha=.8;
    c.beginPath();c.ellipse(0,0,r*1.25,r*.38,Math.sin(t*1.4)*.35,0,6.283);c.stroke();c.globalAlpha=1;
    if(boss){c.font='20px sans-serif';c.textAlign='center';c.fillText('👑',0,-r-12);}
    c.restore();
  }
  function unit(c,u,t){
    var col=u.team===0?PAL[1]:PAL[2],r=u.r,bob=Math.sin(t*7+u.seed)*2;
    c.save();c.translate(u.x,u.y+bob);
    c.globalAlpha=.3;c.fillStyle='#000';c.beginPath();c.ellipse(0,r+3-bob,r*.95,r*.3,0,0,6.283);c.fill();c.globalAlpha=1;
    // 저지 몸통
    c.shadowColor=col;c.shadowBlur=u.flash>0?24:10;
    var g=c.createRadialGradient(-r*.3,-r*.4,r*.2,0,0,r*1.15);
    g.addColorStop(0,'#ffffff');g.addColorStop(.35,col);g.addColorStop(1,u.team===0?'#04503f':'#5c1226');
    c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,6.283);c.fill();c.shadowBlur=0;
    c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.6;c.stroke();
    // 헤드셋
    c.strokeStyle='#0b1c26';c.lineWidth=3;c.beginPath();c.arc(0,-r*.08,r*.72,Math.PI*1.05,Math.PI*1.95);c.stroke();
    c.fillStyle='#0b1c26';rr(c,-r*.86,-r*.34,r*.3,r*.5,3);c.fill();rr(c,r*.56,-r*.34,r*.3,r*.5,3);c.fill();
    // 눈 (집중)
    c.fillStyle='#0b1c26';
    c.beginPath();c.arc(-r*.3,-r*.05,r*.11,0,6.283);c.fill();
    c.beginPath();c.arc(r*.3,-r*.05,r*.11,0,6.283);c.fill();
    c.strokeStyle='#0b1c26';c.lineWidth=2;c.beginPath();c.arc(0,r*.42,r*.3,Math.PI*1.15,Math.PI*1.85);c.stroke();
    c.font='11px sans-serif';c.textAlign='center';c.fillText(u.icon,0,r+13);
    c.restore();
    // HP 바
    var k=clamp(u.hp/u.mhp,0,1);
    c.fillStyle='rgba(0,0,0,.55)';rr(c,u.x-17,u.y-r-13,34,5,2);c.fill();
    c.fillStyle=k>.35?col:'#ffb347';rr(c,u.x-16,u.y-r-12,32*k,3,1.5);c.fill();
  }
  function node(c,n,t){
    var k=n.t/n.life,rr2=44-(44-24)*k; // 링이 안쪽 원으로 수렴 = 퍼펙트 타이밍
    c.save();c.translate(n.x,n.y);
    c.shadowColor=n.col;c.shadowBlur=16;
    c.strokeStyle=n.col;c.lineWidth=2.5;c.strokeRect(-24,-24,48,48);
    c.beginPath();c.arc(0,0,rr2,0,6.283);c.stroke();
    c.globalAlpha=.16+.1*Math.sin(t*8);c.fillStyle=n.col;c.fillRect(-24,-24,48,48);c.globalAlpha=1;
    c.shadowBlur=0;c.font='24px sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillText(n.icon,0,1);c.textBaseline='alphabetic';
    c.font='800 10px sans-serif';c.fillStyle='#eafff8';c.fillText(n.label,0,38);
    c.restore();
  }
  function coach(c,x,y,s,t,mood){
    c.save();c.translate(x,y+Math.sin(t*2)*3);c.scale(s,s);
    c.shadowColor=PAL[1];c.shadowBlur=18;
    var g=c.createRadialGradient(-8,-14,6,0,0,44);g.addColorStop(0,'#d9fff4');g.addColorStop(.5,PAL[1]);g.addColorStop(1,'#04503f');
    c.fillStyle=g;c.beginPath();c.arc(0,0,40,0,6.283);c.fill();c.shadowBlur=0;
    c.strokeStyle='#fff';c.lineWidth=2;c.stroke();
    c.strokeStyle='#0b1c26';c.lineWidth=5;c.beginPath();c.arc(0,-4,30,Math.PI*1.02,Math.PI*1.98);c.stroke();
    c.fillStyle='#0b1c26';rr(c,-37,-16,11,22,4);c.fill();rr(c,26,-16,11,22,4);c.fill();
    c.strokeStyle='#0b1c26';c.lineWidth=3;c.beginPath();c.moveTo(31,6);c.quadraticCurveTo(24,20,12,21);c.stroke();
    c.fillStyle=PAL[2];c.beginPath();c.arc(11,21,4,0,6.283);c.fill();
    c.fillStyle='#0b1c26';
    c.beginPath();c.arc(-13,-2,4,0,6.283);c.fill();c.beginPath();c.arc(13,-2,4,0,6.283);c.fill();
    c.lineWidth=3;c.beginPath();
    if(mood==='win')c.arc(0,8,13,Math.PI*.15,Math.PI*.85);
    else if(mood==='lose')c.arc(0,24,11,Math.PI*1.15,Math.PI*1.85);
    else{c.moveTo(-9,15);c.lineTo(9,15);}
    c.stroke();
    c.font='17px sans-serif';c.textAlign='center';c.fillText('📋',34,38);
    c.restore();
  }
  function boss(c,b,t){core(c,b.x,b.y,b.r,PAL[2],t,1,true);}
  return{bg:bg,core:core,unit:unit,node:node,coach:coach,boss:boss};
})();
window.GameSprites=GameSprites;

window.POINT_SPRITES=window.GameSprites;
})();
