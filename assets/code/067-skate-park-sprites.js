/* POINT STUDIO — 067 스케이트보드 파크 ULTRA v4 · 스프라이트 코드 (v4 게임에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,park,skater,coin,boss}(ctx, ...) */
/* 로우폴리 파크: 노을/네온/비/바람/황금 컨디션, 램프·계단·레일, 관절 스케이터 */
(function(){
var W=390,H=800,GY=648;
var PAL=["#1b2233","#ff6b35","#4ecdc4","#2f3e57","#ffe66d"];
var CONDS=[
 {n:'노을 파크',sky:['#2b2a55','#8a4a6b','#ff8c5a'],sun:'#ffd98a',far:'#3a3f66',mid:'#2f3e57',ground:'#4a4f63',line:'#ffe66d'},
 {n:'네온 나이트',sky:['#0a1026','#14224d','#1b3a5c'],sun:'#e8f6ff',far:'#16224a',mid:'#1e2c52',ground:'#333a52',line:'#4ecdc4'},
 {n:'비 오는 파크',sky:['#26324a','#3d4f6e','#5c718c'],sun:'#cfd8e6',far:'#33415e',mid:'#2b3850',ground:'#3d4459',line:'#9fd8e8'},
 {n:'바람 파크',sky:['#1d3a4d','#2c5a6e','#7fb069'],sun:'#fff3b0',far:'#2a4d5e',mid:'#23404f',ground:'#46525c',line:'#ffe66d'},
 {n:'황금 파크',sky:['#3a2a10','#7a5518','#e8a33d'],sun:'#fff0b0',far:'#5c451f',mid:'#4a3a20',ground:'#5c5040',line:'#ffd319'}
];
function poly(c,pts,col){c.beginPath();c.moveTo(pts[0],pts[1]);for(var i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=col;c.fill();}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
var GameSprites=(function(){
  function bg(c,t,cond,cam){
    var cd=CONDS[cond%CONDS.length];
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,cd.sky[0]);g.addColorStop(.55,cd.sky[1]);g.addColorStop(1,cd.sky[2]);
    c.fillStyle=g;c.fillRect(0,0,W,H);
    /* 해/달 + 로우폴리 후광 */
    var sx=305-(cam*0.04%60),sy=150;
    c.globalAlpha=.28;c.fillStyle=cd.sun;c.beginPath();c.arc(sx,sy,58+Math.sin(t*1.4)*4,0,6.283);c.fill();c.globalAlpha=1;
    poly(c,[sx,sy-38,sx+33,sy-19,sx+33,sy+19,sx,sy+38,sx-33,sy+19,sx-33,sy-19],cd.sun);
    /* 별/구름 조각 */
    c.fillStyle='rgba(255,255,255,.75)';
    for(var i=0;i<26;i++){var px=(i*67-(cam*0.1)%67+W)%W,py=36+(i*41)%210;c.globalAlpha=.25+((i*13)%10)/16;c.fillRect(px,py,2.4,2.4);}
    c.globalAlpha=1;
    /* 먼 산 로우폴리 (시차) */
    c.fillStyle=cd.far;c.beginPath();c.moveTo(0,GY-120);
    for(var x=0;x<=W;x+=39){var wx=x+cam*0.25;c.lineTo(x,GY-190-Math.abs(Math.sin(wx*0.008))*130-((wx*7)%43));}
    c.lineTo(W,GY-120);c.closePath();c.fill();
    /* 도시 실루엣 + 창문 */
    var off=-(cam*0.45%92);
    for(var b=-1;b<6;b++){var bx=off+b*92,bh=120+((b*53+((cam*0.45/92)|0)*37)%130+130)%130;
      c.fillStyle=cd.mid;c.fillRect(bx,GY-118-bh,74,bh+118);
      poly(c,[bx,GY-118-bh,bx+74,GY-118-bh,bx+58,GY-132-bh,bx+14,GY-132-bh],cd.far);
      c.fillStyle='rgba(255,230,140,.85)';
      for(var wy=0;wy<5;wy++)for(var wx2=0;wx2<3;wx2++)if((b*7+wy*3+wx2)%3!==0)c.fillRect(bx+10+wx2*20,GY-100-bh+wy*26,8,10);}
    /* 그래피티 월 */
    c.fillStyle='rgba(20,26,44,.88)';c.fillRect(0,GY-118,W,118);
    var goff=-(cam*0.8%240);
    var words=['SKATE!','900','OLLIE','PARK','TRICK','★','FLIP','GRIND'];
    c.font='900 30px sans-serif';c.textAlign='left';
    for(var wI=-1;wI<3;wI++){var gx=goff+wI*240;
      c.save();c.translate(gx+16,GY-58);c.rotate(-0.045);
      c.globalAlpha=.5;c.fillStyle=[PAL[1],PAL[2],PAL[4]][Math.abs(wI+((cam*0.8/240)|0))%3];
      c.fillText(words[Math.abs(wI*3+((cam*0.8/240)|0))%words.length],0,0);c.restore();}
    c.globalAlpha=1;
    /* 관중 실루엣 */
    for(var ci=0;ci<16;ci++){var cx=((ci*53-cam*0.85)%(W+40)+(W+40))%(W+40)-20,cy=GY-14+Math.sin(t*5+ci*1.7)*2.4;
      c.fillStyle='rgba(10,14,26,.9)';c.beginPath();c.arc(cx,cy-16,7,0,6.283);c.fill();c.fillRect(cx-7,cy-10,14,16);
      if(ci%3===0){c.strokeStyle='rgba(10,14,26,.9)';c.lineWidth=3.4;c.beginPath();c.moveTo(cx-6,cy-6);c.lineTo(cx-13,cy-22-Math.sin(t*6+ci)*3);c.moveTo(cx+6,cy-6);c.lineTo(cx+13,cy-22-Math.cos(t*6+ci)*3);c.stroke();}}
    if(cond%CONDS.length===2){c.strokeStyle='rgba(190,220,255,.5)';c.lineWidth=1.4;c.beginPath();
      for(var ri=0;ri<46;ri++){var rx=(ri*47+t*620)%W,ry=(ri*89+t*880)%H;c.moveTo(rx,ry);c.lineTo(rx-5,ry+15);}c.stroke();}
  }
  function park(c,t,cond,cam){
    var cd=CONDS[cond%CONDS.length];
    /* 콘크리트 바닥 */
    var g=c.createLinearGradient(0,GY,0,H);g.addColorStop(0,cd.ground);g.addColorStop(1,'#22263a');
    c.fillStyle=g;c.fillRect(0,GY,W,H-GY);
    c.fillStyle=cd.line;c.fillRect(0,GY,W,4);
    c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=2;
    for(var x=-(cam%78);x<W;x+=78){c.beginPath();c.moveTo(x,GY+4);c.lineTo(x-16,H);c.stroke();}
    c.strokeStyle='rgba(0,0,0,.28)';
    for(var ci=0;ci<7;ci++){var cx=((ci*211-cam)%(W+120)+(W+120))%(W+120)-60;
      c.beginPath();c.moveTo(cx,GY+34+ci*13);c.lineTo(cx+26,GY+42+ci*13);c.lineTo(cx+44,GY+36+ci*13);c.stroke();}
    function X(wx){return wx-cam;}
    /* 램프 2개 */
    [[360,110,70],[1180,130,96]].forEach(function(rp,idx){
      var x=X(rp[0]);if(x+rp[1]<-20||x>W+20)return;
      poly(c,[x,GY,x+rp[1],GY-rp[2],x+rp[1],GY],idx? '#3d6e8a':'#8a5a3d');
      poly(c,[x,GY,x+rp[1],GY-rp[2],x+rp[1]*0.55,GY],idx?'#4ecdc4':'#ff6b35');
      c.strokeStyle='#ffe66d';c.lineWidth=4;c.beginPath();c.moveTo(x,GY);c.lineTo(x+rp[1],GY-rp[2]);c.stroke();
      c.fillStyle='#fff';c.font='900 11px sans-serif';c.textAlign='center';
      c.fillText(idx?'QUARTER':'BIG AIR',x+rp[1]*0.62,GY-12);});
    /* 계단 갭 */
    var sx=X(620);if(sx>-160&&sx<W+20){for(var s=0;s<4;s++){c.fillStyle=s%2?'#59617c':'#4a5170';
      c.fillRect(sx+s*28,GY-14-s*13,28,14+s*13);}c.fillStyle='#ffe66d';c.font='900 11px sans-serif';c.textAlign='center';
      c.fillText('STAIRS',sx+56,GY-72);}
    /* 레일 */
    var rx1=X(820),rx2=X(1080);
    if(rx2>-20&&rx1<W+20){c.strokeStyle='#20263c';c.lineWidth=7;
      [850,950,1050].forEach(function(px){c.beginPath();c.moveTo(X(px),GY);c.lineTo(X(px),GY-48);c.stroke();});
      c.strokeStyle='#c8d4e8';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(rx1,GY-52);c.lineTo(rx2,GY-52);c.stroke();
      c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();c.moveTo(rx1,GY-55);c.lineTo(rx2,GY-55);c.stroke();c.lineCap='butt';
      c.fillStyle='#4ecdc4';c.font='900 11px sans-serif';c.textAlign='center';c.fillText('RAIL · 착지=그라인드',(rx1+rx2)/2,GY-66);}
    /* 스팟 표시 */
    c.globalAlpha=.16+Math.sin(t*3)*.05;c.fillStyle='#ffe66d';
    [[330,520],[620,740],[1150,1360]].forEach(function(z){var zx=X(z[0]);if(zx+z[1]-z[0]>0&&zx<W)c.fillRect(zx,GY-3,z[1]-z[0],3);});
    c.globalAlpha=1;
  }
  /* 스케이터: pose = roll|crouch|air|grind|bail|win, flip=보드 회전각 */
  function skater(c,x,y,face,pose,t,col,flip,scale){
    var s=scale||1;c.save();c.translate(x,y);c.scale(face*s,s);
    var crouch=pose==='crouch'?10:(pose==='air'?4:0),bob=pose==='roll'?Math.sin(t*14)*1.6:0;
    var hipY=-34+crouch+bob,shY=-58+crouch*1.2+bob;
    /* 그림자 */
    c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,3,26,5,0,0,6.283);c.fill();
    /* 보드 */
    c.save();c.translate(0,-5);c.rotate(flip||0);
    c.fillStyle=col.board||'#ff6b35';rr(c,-27,-3.4,54,6.8,3.4);c.fill();
    c.fillStyle='#ffe66d';c.fillRect(-27,-3.4,54,2.2);
    c.fillStyle='#e8ecf4';[-16,16].forEach(function(wx){c.beginPath();c.arc(wx,5,4.4,0,6.283);c.fill();
      c.fillStyle='#39415e';c.beginPath();c.arc(wx,5,1.8,0,6.283);c.fill();c.fillStyle='#e8ecf4';});
    c.restore();
    /* 다리 */
    c.strokeStyle=col.pants||'#2f3e57';c.lineWidth=8;c.lineCap='round';
    var f1=pose==='air'?-13:-15,f2=pose==='air'?14:15,k1=pose==='bail'?-24:-8,k2=pose==='bail'?26:10;
    c.beginPath();c.moveTo(0,hipY);c.lineTo(k1,hipY+16);c.lineTo(f1,-8);c.stroke();
    c.beginPath();c.moveTo(0,hipY);c.lineTo(k2,hipY+15);c.lineTo(f2,-8);c.stroke();
    /* 신발 */
    c.fillStyle='#fff';rr(c,f1-8,-13,17,7,3);c.fill();rr(c,f2-8,-13,17,7,3);c.fill();
    /* 몸통 */
    c.strokeStyle=col.shirt||'#4ecdc4';c.lineWidth=13;
    c.beginPath();c.moveTo(0,hipY);c.lineTo(pose==='air'?5:2,shY);c.stroke();
    /* 팔 */
    c.strokeStyle=col.skin||'#f2c49b';c.lineWidth=6.4;
    var sw=pose==='air'?Math.sin(t*9)*9:(pose==='win'?0:Math.sin(t*7)*5);
    if(pose==='win'){c.beginPath();c.moveTo(2,shY+3);c.lineTo(-14,shY-24);c.moveTo(2,shY+3);c.lineTo(18,shY-26);c.stroke();}
    else{c.beginPath();c.moveTo(2,shY+3);c.lineTo(-16,shY+16+sw);c.moveTo(2,shY+3);c.lineTo(19,shY+13-sw);c.stroke();}
    /* 머리 + 캡 */
    var hx=pose==='air'?7:4,hy=shY-13;
    c.fillStyle=col.skin||'#f2c49b';c.beginPath();c.arc(hx,hy,10.5,0,6.283);c.fill();
    c.fillStyle=col.cap||'#ff6b35';c.beginPath();c.arc(hx,hy-2.4,10.8,Math.PI*0.95,Math.PI*2.05);c.fill();
    c.fillRect(hx+3,hy-6.4,15,3.6);
    c.fillStyle='#22263a';c.beginPath();c.arc(hx+5.4,hy+1,1.7,0,6.283);c.fill();
    if(pose==='bail'){c.strokeStyle='#22263a';c.lineWidth=2;c.beginPath();
      c.moveTo(hx+2,hy-2);c.lineTo(hx+8,hy+4);c.moveTo(hx+8,hy-2);c.lineTo(hx+2,hy+4);c.stroke();}
    c.lineCap='butt';c.restore();
  }
  function coin(c,x,y,t){var w=Math.abs(Math.cos(t*4+x*0.02))*9+2.4;
    c.fillStyle='#ffd319';c.beginPath();c.ellipse(x,y,w,11,0,0,6.283);c.fill();
    c.fillStyle='#ffe98a';c.beginPath();c.ellipse(x,y,w*0.62,7.4,0,0,6.283);c.fill();
    c.fillStyle='#b8860b';c.font='900 10px sans-serif';c.textAlign='center';c.fillText('★',x,y+3.6);}
  function boss(c,b,t){skater(c,b.x,b.y,-1,b.pose||'roll',t,{shirt:'#ffe66d',pants:'#3a2a10',cap:'#ffd319',board:'#ffd319',skin:'#e8b088'},0,1.28);}
  return{bg:bg,park:park,skater:skater,coin:coin,boss:boss,CONDS:CONDS};
})();
window.GameSprites=GameSprites;

window.POINT_SPRITES=window.GameSprites;
})();
