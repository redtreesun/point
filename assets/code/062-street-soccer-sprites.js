/* POINT STUDIO — 062 길거리 축구 스트라이크 ULTRA v4.0 · 스프라이트 코드 (v4 게임과 동기화) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,goal,keeper,defender,striker,ball,target,cone}(ctx,...) */
(function(){
'use strict';
var W=390,H=800;
var PAL=["#14131a","#00e5ff","#ff2d95","#ffd166","#7cffb2"];
function rnd(a,b){return a+Math.random()*(b-a);}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function dist(x1,y1,x2,y2){var dx=x1-x2,dy=y1-y2;return Math.sqrt(dx*dx+dy*dy);}
function lerp(a,b,t){return a+(b-a)*t;}
/* ---------- 아트: 그래피티 골목 구장 (GameSprites) ---------- */
var GOAL={x:52,y:104,w:286,h:132};           /* 골대 내부 */
var BALL_HOME={x:W/2,y:656};
var CHAP_COL=[null,'#00e5ff','#ffd166','#ff7a3d','#9d7bff','#ff2d95'];
var GameSprites=(function(){
  function sprayDots(c,x,y,r,col,a,n){c.save();c.globalAlpha=a;c.fillStyle=col;
    for(var i=0;i<(n||40);i++){var ang=rnd(0,6.283),d=Math.sqrt(Math.random())*r;
      c.beginPath();c.arc(x+Math.cos(ang)*d,y+Math.sin(ang)*d*0.7,rnd(1,3.4),0,6.283);c.fill();}
    c.restore();}
  function tag(c,x,y,str,col,size,rot){c.save();c.translate(x,y);c.rotate(rot||0);
    c.font='900 '+size+'px sans-serif';c.textAlign='center';
    c.lineWidth=size*0.22;c.strokeStyle='rgba(8,8,16,.9)';c.strokeText(str,0,0);
    c.fillStyle=col;c.fillText(str,0,0);c.restore();}
  function bg(c,t,chapter){
    chapter=chapter||1;var accent=CHAP_COL[chapter]||PAL[1];
    var g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,chapter===4?'#0a0a1c':'#191426');g.addColorStop(0.45,'#1d1830');g.addColorStop(1,'#101018');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    /* 벽돌 벽 */
    c.strokeStyle='rgba(255,255,255,.055)';c.lineWidth=1;
    for(var y=54;y<470;y+=26){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();
      for(var x=((y/26)%2)*30;x<W;x+=60){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+26);c.stroke();}}
    /* 그래피티 태그 */
    sprayDots(c,66,150,74,PAL[1],.5);sprayDots(c,326,330,88,PAL[2],.45);sprayDots(c,60,430,70,PAL[3],.35);
    tag(c,72,196,'GOAL!',PAL[1],30,-0.09);tag(c,322,392,'062',PAL[2],34,0.07);
    tag(c,66,468,'STREET',PAL[3],19,-0.05);
    if(chapter===2){ /* 야시장 간판 */
      c.fillStyle='#ff2d95';c.fillRect(6,86,54,20);c.fillStyle='#ffd166';c.fillRect(330,86,54,20);
      tag(c,33,101,'시장','#fff',13,0);tag(c,357,101,'먹거리','#2a1800',12,0);
      for(var i=0;i<7;i++){c.fillStyle=i%2?'#ffd166':'#ff2d95';c.globalAlpha=0.75+0.25*Math.sin(t*4+i);
        c.beginPath();c.arc(24+i*57,66+Math.sin(i*1.7)*5,4,0,6.283);c.fill();}c.globalAlpha=1;}
    if(chapter===3){ /* 철길 */
      c.strokeStyle='rgba(200,210,230,.35)';c.lineWidth=3;
      c.beginPath();c.moveTo(0,452);c.lineTo(W,452);c.moveTo(0,466);c.lineTo(W,466);c.stroke();
      c.lineWidth=5;c.strokeStyle='rgba(120,90,60,.6)';
      for(var j=0;j<9;j++){c.beginPath();c.moveTo(14+j*46,446);c.lineTo(14+j*46,472);c.stroke();}}
    if(chapter===4){ /* 밤하늘 별 + 달 */
      c.fillStyle='#f4f1de';c.beginPath();c.arc(338,70,17,0,6.283);c.fill();
      c.fillStyle='#0a0a1c';c.beginPath();c.arc(330,64,15,0,6.283);c.fill();
      c.fillStyle='#fff';for(var s=0;s<36;s++){c.globalAlpha=0.35+0.6*Math.abs(Math.sin(t*2+s*1.3));
        c.fillRect((s*83+17)%W,(s*47+8)%300,2,2);}c.globalAlpha=1;}
    /* 투광등 */
    [36,W-36].forEach(function(lx){
      var lg=c.createRadialGradient(lx,58,4,lx,58,190);
      lg.addColorStop(0,'rgba(255,244,200,.34)');lg.addColorStop(1,'rgba(255,244,200,0)');
      c.fillStyle=lg;c.fillRect(0,0,W,330);
      c.fillStyle='#fff6d8';c.beginPath();c.arc(lx,58,7,0,6.283);c.fill();
      c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(lx-13,46,26,24);});
    /* 아스팔트 피치 (원근) */
    var pg=c.createLinearGradient(0,470,0,H);
    pg.addColorStop(0,'#23232e');pg.addColorStop(1,'#17171f');
    c.fillStyle=pg;c.beginPath();c.moveTo(0,478);c.lineTo(W,478);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
    c.strokeStyle=accent;c.globalAlpha=0.85;c.lineWidth=4;
    c.beginPath();c.moveTo(0,478);c.lineTo(W,478);c.stroke();c.globalAlpha=1;
    /* 분필 라인 */
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.setLineDash([10,7]);
    c.beginPath();c.moveTo(28,H);c.lineTo(112,478);c.moveTo(W-28,H);c.lineTo(W-112,478);c.stroke();
    c.beginPath();c.ellipse(W/2,690,120,34,0,0,6.283);c.stroke();c.setLineDash([]);
    c.strokeStyle='rgba(255,255,255,.28)';c.strokeRect(96,478,198,86);
    /* 관중 실루엣 */
    c.fillStyle='rgba(5,5,12,.75)';
    for(var k=0;k<16;k++){var cx=12+k*24,cy=492+Math.sin(t*5+k*1.9)*3;
      c.beginPath();c.arc(cx,cy,8,0,6.283);c.fill();c.fillRect(cx-8,cy+6,16,14);}
  }
  function goal(c,t,netBulge){
    var gx=GOAL.x,gy=GOAL.y,gw=GOAL.w,gh=GOAL.h;
    /* 그물 */
    c.save();c.beginPath();c.rect(gx,gy,gw,gh);c.clip();
    c.fillStyle='rgba(6,10,18,.55)';c.fillRect(gx,gy,gw,gh);
    c.strokeStyle='rgba(220,240,255,.34)';c.lineWidth=1;
    var bulge=netBulge?netBulge.k:0,bx=netBulge?netBulge.x:0,by=netBulge?netBulge.y:0;
    for(var x=gx;x<=gx+gw;x+=16){c.beginPath();
      for(var y=gy;y<=gy+gh;y+=14){var d=dist(x,y,bx,by),off=bulge*Math.max(0,1-d/110)*16;
        if(y===gy)c.moveTo(x,y+off);else c.lineTo(x,y+off);}
      c.stroke();}
    for(var y2=gy;y2<=gy+gh;y2+=16){c.beginPath();
      for(var x2=gx;x2<=gx+gw;x2+=14){var d2=dist(x2,y2,bx,by),off2=bulge*Math.max(0,1-d2/110)*13;
        if(x2===gx)c.moveTo(x2,y2+off2);else c.lineTo(x2,y2+off2);}
      c.stroke();}
    /* 구석 골든 존 */
    [[gx+22,gy+20],[gx+gw-22,gy+20]].forEach(function(p){
      var rg=c.createRadialGradient(p[0],p[1],2,p[0],p[1],34);
      rg.addColorStop(0,'rgba(255,209,102,'+(0.4+0.18*Math.sin(t*5))+')');rg.addColorStop(1,'rgba(255,209,102,0)');
      c.fillStyle=rg;c.fillRect(p[0]-36,p[1]-36,72,72);});
    c.restore();
    /* 포스트 */
    c.strokeStyle='#f5f7fa';c.lineWidth=7;c.lineCap='round';
    c.shadowColor=PAL[1];c.shadowBlur=10;
    c.beginPath();c.moveTo(gx,gy+gh);c.lineTo(gx,gy);c.lineTo(gx+gw,gy);c.lineTo(gx+gw,gy+gh);c.stroke();
    c.shadowBlur=0;
    c.strokeStyle=PAL[2];c.lineWidth=2.5;
    c.beginPath();c.moveTo(gx,gy+gh);c.lineTo(gx,gy);c.lineTo(gx+gw,gy);c.lineTo(gx+gw,gy+gh);c.stroke();
  }
  /* 분절 리그 선수: dive -1..1, jump, kick 0..1 */
  function player(c,x,y,s,col,opts){
    opts=opts||{};var dive=opts.dive||0,jump=opts.jump||0,kick=opts.kick||0,face=opts.face||1;
    c.save();c.translate(x,y-jump);c.scale(s,s);
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,44+jump/s*0.4,26,7,0,0,6.283);c.fill();
    c.rotate(dive*0.95);
    var run=opts.run?Math.sin(opts.run)*0.55:0;
    /* 다리 */
    c.strokeStyle='#20202c';c.lineWidth=9;c.lineCap='round';
    c.beginPath();c.moveTo(0,12);c.lineTo(-9+run*14,30);c.lineTo(-11+run*18,43);c.stroke();
    c.beginPath();c.moveTo(0,12);
    if(kick>0){var ka=-0.4-kick*1.5;c.lineTo(Math.sin(ka)*20,12+Math.cos(ka)*20);c.lineTo(Math.sin(ka-0.5)*34,12+Math.cos(ka-0.5)*34);}
    else{c.lineTo(9-run*14,30);c.lineTo(11-run*18,43);}
    c.stroke();
    /* 신발 */
    c.fillStyle=PAL[3];c.beginPath();c.arc(-11+run*18,44,5,0,6.283);c.fill();
    if(kick===0){c.beginPath();c.arc(11-run*18,44,5,0,6.283);c.fill();}
    /* 몸통 유니폼 */
    var ug=c.createLinearGradient(0,-26,0,16);ug.addColorStop(0,col);ug.addColorStop(1,'#14131a');
    c.fillStyle=ug;c.beginPath();
    c.moveTo(-13,-24);c.lineTo(13,-24);c.lineTo(10,14);c.lineTo(-10,14);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.9)';c.font='900 13px sans-serif';c.textAlign='center';
    c.fillText(opts.num||'',0,2);
    /* 팔 */
    c.strokeStyle=col;c.lineWidth=8;
    var armSpread=opts.keeper?1:0.45,armUp=opts.keeper?-16:2;
    c.beginPath();c.moveTo(-11,-20);c.lineTo(-11-20*armSpread,armUp+run*8);c.stroke();
    c.beginPath();c.moveTo(11,-20);c.lineTo(11+20*armSpread,armUp-run*8);c.stroke();
    /* 장갑/손 */
    c.fillStyle=opts.keeper?'#ffd166':'#f2c49b';
    c.beginPath();c.arc(-11-20*armSpread,armUp+run*8,opts.keeper?7:5,0,6.283);c.fill();
    c.beginPath();c.arc(11+20*armSpread,armUp-run*8,opts.keeper?7:5,0,6.283);c.fill();
    /* 머리 */
    c.fillStyle='#f2c49b';c.beginPath();c.arc(0,-36,11,0,6.283);c.fill();
    c.fillStyle=opts.hair||'#23202c';c.beginPath();c.arc(0,-40,11,Math.PI,6.283);c.fill();
    if(opts.band){c.fillStyle=PAL[2];c.fillRect(-11,-42,22,5);}
    c.fillStyle='#14131a';
    c.beginPath();c.arc(-4+face*1.5,-35,1.7,0,6.283);c.fill();
    c.beginPath();c.arc(4+face*1.5,-35,1.7,0,6.283);c.fill();
    if(opts.angry){c.strokeStyle='#14131a';c.lineWidth=2;
      c.beginPath();c.moveTo(-7,-40);c.lineTo(-1,-37);c.moveTo(7,-40);c.lineTo(1,-37);c.stroke();}
    c.restore();
  }
  function ball(c,x,y,r,rot,trailCol){
    c.save();c.translate(x,y);
    if(trailCol){c.shadowColor=trailCol;c.shadowBlur=18;}
    var g=c.createRadialGradient(-r*0.35,-r*0.4,r*0.2,0,0,r);
    g.addColorStop(0,'#ffffff');g.addColorStop(0.75,'#eef2f6');g.addColorStop(1,'#b9c4d0');
    c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,6.283);c.fill();c.shadowBlur=0;
    c.strokeStyle='#14131a';c.lineWidth=Math.max(1.5,r*0.09);c.stroke();
    c.fillStyle='#14131a';
    c.save();c.rotate(rot||0);
    c.beginPath();for(var i=0;i<5;i++){var a=-Math.PI/2+i/5*6.283;
      if(i===0)c.moveTo(Math.cos(a)*r*0.34,Math.sin(a)*r*0.34);else c.lineTo(Math.cos(a)*r*0.34,Math.sin(a)*r*0.34);}
    c.closePath();c.fill();
    for(var j=0;j<5;j++){var a2=-Math.PI/2+j/5*6.283;
      c.beginPath();c.arc(Math.cos(a2)*r*0.82,Math.sin(a2)*r*0.82,r*0.2,0,6.283);c.fill();
      c.strokeStyle='rgba(20,19,26,.6)';c.lineWidth=1.2;
      c.beginPath();c.moveTo(Math.cos(a2)*r*0.34,Math.sin(a2)*r*0.34);
      c.lineTo(Math.cos(a2)*r*0.68,Math.sin(a2)*r*0.68);c.stroke();}
    c.restore();c.restore();
  }
  function target(c,x,y,r,t){
    c.save();c.translate(x,y);var pu=1+Math.sin(t*6)*0.08;c.scale(pu,pu);
    c.shadowColor=PAL[3];c.shadowBlur=14;
    c.fillStyle='#ff2d95';c.beginPath();c.arc(0,0,r,0,6.283);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(0,0,r*0.66,0,6.283);c.fill();
    c.fillStyle='#ffd166';c.beginPath();c.arc(0,0,r*0.34,0,6.283);c.fill();
    c.shadowBlur=0;c.strokeStyle='#14131a';c.lineWidth=2;
    c.beginPath();c.arc(0,0,r,0,6.283);c.stroke();
    c.restore();
  }
  function cone(c,x,y){c.fillStyle='#ff7a3d';c.beginPath();
    c.moveTo(x,y-20);c.lineTo(x+11,y+6);c.lineTo(x-11,y+6);c.closePath();c.fill();
    c.fillStyle='#fff';c.fillRect(x-6,y-8,12,5);c.fillStyle='#c74e12';c.fillRect(x-14,y+6,28,5);}
  return{bg:bg,goal:goal,player:player,ball:ball,target:target,cone:cone,tag:tag,
    keeper:function(c,k,t){player(c,k.x,k.y,1.06,k.col||PAL[4],{keeper:true,dive:k.dive||0,jump:k.jump||0,num:k.num||'1',angry:k.angry,band:k.legend,hair:k.legend?'#e8e8f0':'#23202c'});},
    defender:function(c,d,t){player(c,d.x,d.y,0.92,d.col||'#ff5a6e',{jump:d.jump||0,run:d.run,num:d.num||'4',angry:true});},
    striker:function(c,x,y,t,kick){player(c,x,y,1.22,PAL[1],{kick:kick||0,num:'10',band:true,run:kick?0:t*2});},
    boss:function(c,b,t){player(c,b.x,b.y,1.18,'#ff2d95',{keeper:true,dive:b.dive||0,num:'★',angry:true,band:true,hair:'#e8e8f0'});}
  };
})();
window.GameSprites=GameSprites;


window.POINT_SPRITES=window.GameSprites;
window.POINT_GOAL=GOAL;
})();
