/* POINT STUDIO — 056 도미노 연쇄 v4 · 스프라이트 코드 (v4 게임에서 추출)
   사용: <script src="056-domino-rush-sprites.js"></script>
   → window.GameSprites.{bg,domino,enemy,boss,core,tile,types}
   domino(ctx,x,y,type,dir,fall,cool,t) · enemy(ctx,e,t) · boss(ctx,b,t) · core(ctx,x,y,hpRatio,t) */
(function(){
'use strict';
var W=390,H=800;
var CFG={pal:['#1a1410','#e8d8b0','#c0392b','#3a2c20','#8d6e63'],
 tints:['#fff0d8','#ffd9c9','#e6e9ff','#fff3c4','#e2f7e8']};
var PAL=CFG.pal,PA=PAL;
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
var DOM_TYPES=[
 {n:'나무',full:'나무 도미노',cost:2,dmg:13,col:'#c89b6a',edge:'#5a3d22',icon:'🪵',desc:'기본 함정 · 앞 칸 타격'},
 {n:'돌',full:'돌 도미노',cost:3,dmg:20,col:'#9a938c',edge:'#4c463f',icon:'🪨',desc:'넉백 · 옆 칸까지 흔든다'},
 {n:'쇠',full:'쇠 도미노',cost:4,dmg:28,col:'#5d6b7a',edge:'#232c36',icon:'⚙️',desc:'두 칸 관통 · 무겁게 찍는다'},
 {n:'유리',full:'유리 도미노',cost:3,dmg:15,col:'#a8d8d0',edge:'#3d6b64',icon:'🔮',desc:'폭발 · 주변 둔화'},
 {n:'금',full:'금 도미노',cost:3,dmg:11,col:'#e3b341',edge:'#7a5a12',icon:'🪙',desc:'맞힐 때마다 코인'},
 {n:'별',full:'별 도미노',cost:5,dmg:18,col:'#e8d8b0',edge:'#c0392b',icon:'⭐',desc:'연쇄 피해 증폭 · 사방 전파'}];
var GameSprites=(function(){
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  /* 마당 배경: 달·기와지붕 실루엣·판자 레인·등불·종이 질감 */
  function bg(c,t,stage){
    var g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#14100c');g.addColorStop(.35,PA[3]);g.addColorStop(1,'#241a12');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    var tint=CFG.tints[((stage||1)-1)%CFG.tints.length];
    c.globalAlpha=.07;c.fillStyle=tint;c.fillRect(0,0,W,H);c.globalAlpha=1;
    /* 달 + 후광 */
    var mg=c.createRadialGradient(322,86,8,322,86,120);
    mg.addColorStop(0,'rgba(232,216,176,.5)');mg.addColorStop(1,'rgba(232,216,176,0)');
    c.fillStyle=mg;c.fillRect(190,0,200,220);
    c.fillStyle=PA[1];c.beginPath();c.arc(322,86,27,0,6.283);c.fill();
    c.fillStyle='rgba(26,20,16,.18)';c.beginPath();c.arc(312,78,6,0,6.283);c.fill();
    c.beginPath();c.arc(332,96,4,0,6.283);c.fill();
    /* 기와지붕 실루엣 */
    c.fillStyle='#100c08';
    c.beginPath();c.moveTo(0,150);
    for(var i=0;i<5;i++){var x=i*84;c.quadraticCurveTo(x+42,112+((i%2)*10),x+84,150);}
    c.lineTo(W,168);c.lineTo(0,168);c.closePath();c.fill();
    c.strokeStyle='rgba(232,216,176,.16)';c.lineWidth=2;
    for(var j=0;j<16;j++){c.beginPath();c.moveTo(j*26,150-((j%2)*7));c.lineTo(j*26+10,166);c.stroke();}
    /* 판자 마당 (레인) */
    var gy=168,gh=432;
    var pg=c.createLinearGradient(0,gy,0,gy+gh);
    pg.addColorStop(0,'#33261a');pg.addColorStop(1,'#463322');
    c.fillStyle=pg;c.fillRect(18,gy,W-36,gh);
    c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;c.strokeRect(18,gy,W-36,gh);
    for(var r2=0;r2<=6;r2++){c.strokeStyle='rgba(0,0,0,.32)';c.lineWidth=2;
      c.beginPath();c.moveTo(18,gy+r2*72);c.lineTo(W-18,gy+r2*72);c.stroke();
      c.strokeStyle='rgba(232,216,176,.07)';c.lineWidth=1;
      c.beginPath();c.moveTo(18,gy+r2*72+2);c.lineTo(W-18,gy+r2*72+2);c.stroke();}
    for(var c2=0;c2<=5;c2++){c.strokeStyle='rgba(0,0,0,.38)';c.lineWidth=2;
      c.beginPath();c.moveTo(18+c2*70.8,gy);c.lineTo(18+c2*70.8,gy+gh);c.stroke();}
    /* 나뭇결 */
    c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=1;
    for(var q=0;q<26;q++){var wx=26+((q*53)%338),wy=gy+14+((q*97)%(gh-28));
      c.beginPath();c.moveTo(wx,wy);c.quadraticCurveTo(wx+16,wy+3,wx+34,wy);c.stroke();}
    /* 등불 */
    [34,W-34].forEach(function(lx,li){
      var flick=.85+Math.sin(t*7+li*3)*.15;
      var lg=c.createRadialGradient(lx,196,4,lx,196,64);
      lg.addColorStop(0,'rgba(255,176,84,'+(.5*flick)+')');lg.addColorStop(1,'rgba(255,176,84,0)');
      c.fillStyle=lg;c.fillRect(lx-64,132,128,128);
      c.strokeStyle='#0d0a07';c.lineWidth=3;c.beginPath();c.moveTo(lx,150);c.lineTo(lx,178);c.stroke();
      c.fillStyle='#c0392b';rr(c,lx-11,178,22,30,9);c.fill();
      c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1.5;c.stroke();
      c.fillStyle='rgba(255,220,150,'+flick+')';rr(c,lx-6,185,12,16,6);c.fill();});
    /* 떠다니는 먼지 */
    c.fillStyle='rgba(232,216,176,.35)';
    for(var d=0;d<16;d++){var dx=(d*71+Math.sin(t*.6+d)*14+W)%W,dy=(d*137+t*9)%H;
      c.globalAlpha=.14+((d*37)%10)/38;c.fillRect(dx,dy,2,2);}
    c.globalAlpha=1;
  }
  /* 도미노: dir 0위 1오른 2아래 3왼 · fall 0서있음~1넘어짐 · cool 재건 진행 */
  function domino(c,x,y,type,dir,fall,cool,t){
    var T=DOM_TYPES[type]||DOM_TYPES[0];
    var ang=[0,Math.PI/2,Math.PI,-Math.PI/2][dir||0];
    c.save();c.translate(x,y);
    /* 그림자: 넘어질수록 길어진다 */
    c.save();c.rotate(ang);
    c.fillStyle='rgba(0,0,0,.38)';
    c.beginPath();c.ellipse(0,-6-fall*20,17,7+fall*17,0,0,6.283);c.fill();c.restore();
    /* 방향 화살표 (서 있을 때) */
    if(fall<.05&&cool===undefined||fall<.05&&cool>=1){
      c.save();c.rotate(ang);c.globalAlpha=.55+Math.sin((t||0)*4+x)*.2;
      c.fillStyle=PA[2];c.beginPath();c.moveTo(0,-40);c.lineTo(7,-30);c.lineTo(-7,-30);
      c.closePath();c.fill();c.restore();c.globalAlpha=1;}
    /* 본체: 넘어지는 방향으로 눕는다 (scaleY 압축 + 이동) */
    c.save();c.rotate(ang);
    var sq=1-fall*.78, lift=Math.sin(fall*Math.PI)*7;
    c.translate(0,-fall*24);
    c.scale(1+fall*.14,sq);
    var w2=30,h2=46;
    var grd=c.createLinearGradient(-w2/2,0,w2/2,0);
    grd.addColorStop(0,T.edge);grd.addColorStop(.28,T.col);grd.addColorStop(.55,T.col);grd.addColorStop(1,T.edge);
    c.fillStyle=grd;rr(c,-w2/2,-h2-lift,w2,h2+lift,5);c.fill();
    c.strokeStyle='rgba(10,7,5,.85)';c.lineWidth=2.4;c.stroke();
    /* 목판화 결 + 중앙선 + 점 */
    c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=1.2;
    for(var i=0;i<3;i++){c.beginPath();c.moveTo(-w2/2+4,-h2+7+i*6-lift);c.lineTo(w2/2-4,-h2+7+i*6-lift);c.stroke();}
    c.strokeStyle='rgba(10,7,5,.7)';c.lineWidth=2;
    c.beginPath();c.moveTo(-w2/2+3,-h2/2-lift*.5);c.lineTo(w2/2-3,-h2/2-lift*.5);c.stroke();
    c.fillStyle=type===5?PA[2]:'rgba(16,11,7,.85)';
    var pips=[[0,-h2*.74],[0,-h2*.26]];
    if(type===5){c.font='15px sans-serif';c.textAlign='center';c.fillText('★',0,-h2*.62-lift);}
    else pips.forEach(function(p){c.beginPath();c.arc(p[0],p[1]-lift*.7,3.6,0,6.283);c.fill();});
    if(type===3){c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=1.6;
      c.beginPath();c.moveTo(-9,-h2+6-lift);c.lineTo(-2,-14);c.stroke();}
    if(type===4){c.fillStyle='rgba(255,240,190,.85)';c.font='800 12px sans-serif';
      c.textAlign='center';c.fillText('金',0,-h2*.6-lift);}
    c.restore();
    /* 재건 게이지 */
    if(cool!==undefined&&cool<1&&fall>=.95){
      c.fillStyle='rgba(0,0,0,.5)';rr(c,-16,10,32,5,2.5);c.fill();
      c.fillStyle=PA[1];rr(c,-16,10,32*cool,5,2.5);c.fill();}
    c.restore();
  }
  function eye(c,x,y,r,angry){c.fillStyle='#fff';c.beginPath();c.arc(x,y,r,0,6.283);c.fill();
    c.fillStyle='#14100c';c.beginPath();c.arc(x,y+r*.25,r*.52,0,6.283);c.fill();
    if(angry){c.strokeStyle='#14100c';c.lineWidth=2.4;c.beginPath();
      c.moveTo(x-r,y-r*1.25);c.lineTo(x+r*.7,y-r*.55);c.stroke();}}
  /* 적: kind별 실루엣 */
  function enemy(c,e,t){
    var x=e.x,y=e.y,r=e.r,bob=Math.sin(t*8+e.seed)*2.2;
    c.save();c.translate(x,y+bob*.4);
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,r*.95,r*1.05,r*.3,0,0,6.283);c.fill();
    if(e.flash>0){c.shadowColor='#fff';c.shadowBlur=16;}
    var col={beast:'#4a3423',runner:'#7fb5ad',golem:'#6e675e',turtle:'#43566b',thief:'#b98a2e',wraith:'#5b4a7a'}[e.kind]||PA[4];
    if(e.flash>0)col='#fff3d0';
    if(e.kind==='golem'){
      c.fillStyle=col;rr(c,-r,-r*.9,r*2,r*1.9,7);c.fill();
      c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2.4;c.stroke();
      c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.6;
      c.beginPath();c.moveTo(-r*.6,-r*.2);c.lineTo(-r*.1,r*.3);c.lineTo(-r*.5,r*.8);c.stroke();
      c.beginPath();c.moveTo(r*.7,-r*.6);c.lineTo(r*.3,0);c.stroke();
      c.fillStyle='#33261a';rr(c,-r*.55,-r*1.25,r*1.1,r*.55,5);c.fill();c.stroke();
      eye(c,-r*.3,-r*.95,r*.17,1);eye(c,r*.3,-r*.95,r*.17,1);
      c.fillStyle=PA[2];c.beginPath();c.arc(0,r*.15,r*.22+Math.sin(t*5)*1.5,0,6.283);c.fill();
    }else if(e.kind==='turtle'){
      c.fillStyle=col;c.beginPath();c.ellipse(0,0,r*1.12,r*.95,0,0,6.283);c.fill();
      c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2.4;c.stroke();
      c.strokeStyle='rgba(232,216,176,.5)';c.lineWidth=2;
      c.beginPath();c.ellipse(0,0,r*.72,r*.58,0,0,6.283);c.stroke();
      c.beginPath();c.moveTo(-r*.72,0);c.lineTo(r*.72,0);c.moveTo(0,-r*.58);c.lineTo(0,r*.58);c.stroke();
      c.fillStyle='#8fa5b8';c.beginPath();c.arc(0,r*.92,r*.42,0,6.283);c.fill();c.stroke();
      eye(c,-r*.17,r*.88,r*.13,1);eye(c,r*.17,r*.88,r*.13,1);
      /* 전면 방패 (아래쪽) */
      c.strokeStyle='#c8d6e2';c.lineWidth=4;c.beginPath();c.arc(0,r*.2,r*1.18,.25,Math.PI-.25);c.stroke();
    }else if(e.kind==='runner'){
      c.fillStyle=col;c.beginPath();c.ellipse(0,r*.15,r*.82,r*.95,0,0,6.283);c.fill();
      c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;c.stroke();
      [-1,1].forEach(function(s){c.fillStyle=col;c.beginPath();
        c.moveTo(s*r*.45,-r*.6);c.lineTo(s*r*.95,-r*1.55);c.lineTo(s*r*.08,-r*.95);c.closePath();c.fill();c.stroke();
        c.fillStyle='#e8f4f1';c.beginPath();c.moveTo(s*r*.45,-r*.72);c.lineTo(s*r*.78,-r*1.3);c.lineTo(s*r*.22,-r*.9);c.closePath();c.fill();});
      c.fillStyle='#eef7f4';c.beginPath();c.ellipse(0,r*.45,r*.5,r*.42,0,0,6.283);c.fill();
      eye(c,-r*.32,-r*.15,r*.16,1);eye(c,r*.32,-r*.15,r*.16,1);
      c.fillStyle=PA[2];c.beginPath();c.arc(0,r*.28,r*.13,0,6.283);c.fill();
    }else if(e.kind==='thief'){
      c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,6.283);c.fill();
      c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2.2;c.stroke();
      c.fillStyle='#2a1e14';rr(c,-r*.95,-r*.42,r*1.9,r*.5,6);c.fill(); /* 복면 */
      eye(c,-r*.36,-r*.17,r*.17,1);eye(c,r*.36,-r*.17,r*.17,1);
      c.fillStyle='#e3b341';c.beginPath();c.arc(r*.72,r*.62,r*.5,0,6.283);c.fill();c.stroke();
      c.fillStyle='#7a5a12';c.font='800 '+Math.round(r*.62)+'px sans-serif';c.textAlign='center';
      c.fillText('金',r*.72,r*.82);
      c.strokeStyle='#2a1e14';c.lineWidth=3;c.beginPath();c.arc(0,r*.42,r*.4,.3,Math.PI-.3);c.stroke();
    }else if(e.kind==='wraith'){
      c.globalAlpha=.88;c.fillStyle=col;
      c.beginPath();c.moveTo(-r,r*.9);
      for(var i=0;i<=4;i++)c.quadraticCurveTo(-r+i*r*.5,r*(.55+((i%2)*.5)),-r+(i+.5)*r*.5,r*.9);
      c.lineTo(r,-r*.2);c.quadraticCurveTo(r,-r*1.25,0,-r*1.25);
      c.quadraticCurveTo(-r,-r*1.25,-r,-r*.2);c.closePath();c.fill();
      c.strokeStyle='rgba(200,180,255,.6)';c.lineWidth=2;c.stroke();c.globalAlpha=1;
      c.fillStyle='#ffe9a8';c.beginPath();c.arc(-r*.34,-r*.45,r*.16,0,6.283);c.fill();
      c.beginPath();c.arc(r*.34,-r*.45,r*.16,0,6.283);c.fill();
      c.strokeStyle='#ffe9a8';c.lineWidth=2.4;c.beginPath();c.arc(0,-r*.02,r*.3,.2,Math.PI-.2);c.stroke();
      c.fillStyle='#ffe9a8';c.font='12px sans-serif';c.textAlign='center';c.fillText('★',0,-r*1.02);
    }else{ /* beast 먹짐승 */
      c.fillStyle=col;c.beginPath();c.ellipse(0,r*.1,r*1.02,r*.92,0,0,6.283);c.fill();
      c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2.4;c.stroke();
      [-1,1].forEach(function(s){c.fillStyle='#2a1c10';c.beginPath();
        c.moveTo(s*r*.55,-r*.62);c.quadraticCurveTo(s*r*1.25,-r*1.15,s*r*1.02,-r*.15);
        c.quadraticCurveTo(s*r*.8,-r*.35,s*r*.62,-r*.28);c.closePath();c.fill();});
      c.fillStyle='#e8d8b0';c.beginPath();c.ellipse(0,r*.42,r*.58,r*.42,0,0,6.283);c.fill();
      eye(c,-r*.36,-r*.22,r*.19,1);eye(c,r*.36,-r*.22,r*.19,1);
      c.fillStyle='#fff';[-.28,0,.28].forEach(function(s){c.beginPath();
        c.moveTo(s*r-4,r*.52);c.lineTo(s*r+4,r*.52);c.lineTo(s*r,r*.52+r*.3);c.closePath();c.fill();});
      c.strokeStyle=PA[2];c.lineWidth=3;c.beginPath();c.moveTo(-r*.45,r*.52);c.lineTo(r*.45,r*.52);c.stroke();
    }
    c.restore();
    /* 체력바 */
    if(e.hp<e.mhp){c.fillStyle='rgba(0,0,0,.55)';rr(c,x-r,y-r-16,r*2,5,2.5);c.fill();
      c.fillStyle=e.hp/e.mhp>.35?'#a8d86a':'#ff5a4e';
      rr(c,x-r,y-r-16,r*2*clamp(e.hp/e.mhp,0,1),5,2.5);c.fill();}
    if(e.slowT>0){c.fillStyle='rgba(168,216,208,.85)';c.font='11px sans-serif';c.textAlign='center';
      c.fillText('❄',x+r*.8,y-r*.7);}
  }
  /* 보스: 거대 도미노 왕 */
  function boss(c,b,t){
    var x=b.x,y=b.y+Math.sin(t*2.2)*4;
    c.save();c.translate(x,y);
    c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,64,58,15,0,0,6.283);c.fill();
    if(b.shield){c.strokeStyle='rgba(168,216,208,'+(.6+Math.sin(t*6)*.3)+')';c.lineWidth=4;
      c.beginPath();c.ellipse(0,-6,66,86,0,0,6.283);c.stroke();}
    var grd=c.createLinearGradient(-44,0,44,0);
    grd.addColorStop(0,'#3a2c20');grd.addColorStop(.3,PA[1]);grd.addColorStop(.6,'#d8c49a');grd.addColorStop(1,'#3a2c20');
    c.fillStyle=b.flash>0?'#fff3d0':grd;rr(c,-44,-78,88,138,10);c.fill();
    c.strokeStyle='#100c08';c.lineWidth=4;c.stroke();
    c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2;
    for(var i=0;i<4;i++){c.beginPath();c.moveTo(-38,-62+i*9);c.lineTo(38,-62+i*9);c.stroke();}
    c.strokeStyle='#100c08';c.lineWidth=3;c.beginPath();c.moveTo(-40,-8);c.lineTo(40,-8);c.stroke();
    /* 왕관 */
    c.fillStyle='#e3b341';c.beginPath();c.moveTo(-34,-78);c.lineTo(-34,-102);c.lineTo(-17,-86);
    c.lineTo(0,-108);c.lineTo(17,-86);c.lineTo(34,-102);c.lineTo(34,-78);c.closePath();c.fill();
    c.strokeStyle='#7a5a12';c.lineWidth=2.4;c.stroke();
    c.fillStyle=PA[2];c.beginPath();c.arc(0,-88,6,0,6.283);c.fill();
    /* 얼굴 */
    eye(c,-19,-44,9,1);eye(c,19,-44,9,1);
    c.strokeStyle='#100c08';c.lineWidth=4;c.beginPath();c.arc(0,34,20,Math.PI+.4,-.4);c.stroke();
    c.fillStyle='#fff';[-14,0,14].forEach(function(s){c.beginPath();
      c.moveTo(s-5,22);c.lineTo(s+5,22);c.lineTo(s,36);c.closePath();c.fill();});
    c.fillStyle=PA[2];c.font='22px sans-serif';c.textAlign='center';c.fillText('★',0,8);
    /* 팔 */
    var swing=Math.sin(t*3.4)*10;
    [-1,1].forEach(function(s){c.strokeStyle='#3a2c20';c.lineWidth=13;c.lineCap='round';
      c.beginPath();c.moveTo(s*42,-30);c.lineTo(s*66,6+swing*s);c.stroke();
      c.fillStyle=PA[1];c.beginPath();c.arc(s*68,10+swing*s,11,0,6.283);c.fill();
      c.strokeStyle='#100c08';c.lineWidth=2.4;c.stroke();});
    c.restore();
  }
  /* 코어: 별 도미노 문 */
  function core(c,x,y,hpRatio,t){
    c.save();c.translate(x,y);
    var glow=.5+Math.sin(t*3)*.18;
    var g=c.createRadialGradient(0,0,6,0,0,86);
    g.addColorStop(0,'rgba(255,214,120,'+(.42*glow+.18)+')');g.addColorStop(1,'rgba(255,214,120,0)');
    c.fillStyle=g;c.fillRect(-90,-70,180,120);
    c.fillStyle='#241a12';rr(c,-92,-34,184,52,8);c.fill();
    c.strokeStyle=PA[4];c.lineWidth=2.4;c.stroke();
    for(var i=0;i<5;i++){var dx=-64+i*32;
      c.fillStyle=i===2?PA[2]:PA[1];rr(c,dx-12,-30,24,42,4);c.fill();
      c.strokeStyle='#100c08';c.lineWidth=2;c.stroke();
      c.fillStyle=i===2?'#fff':'#241a12';c.font='13px sans-serif';c.textAlign='center';
      c.fillText(i===2?'★':'●',dx,-6);}
    c.fillStyle='rgba(0,0,0,.55)';rr(c,-80,22,160,7,3.5);c.fill();
    c.fillStyle=hpRatio>.35?'#ff8a5e':'#ff3b30';rr(c,-80,22,160*clamp(hpRatio,0,1),7,3.5);c.fill();
    c.restore();
  }
  function tile(c,x,y,r,n,active){domino(c,x,y,active?5:0,0,0,1,0);
    c.fillStyle='#100c08';c.font='800 '+Math.round(r*.8)+'px sans-serif';c.textAlign='center';
    c.fillText(n,x,y-8);}
  return{bg:bg,domino:domino,enemy:enemy,boss:boss,core:core,tile:tile,types:DOM_TYPES};
})();
window.GameSprites=GameSprites;

window.POINT_SPRITES=window.GameSprites;
})();
