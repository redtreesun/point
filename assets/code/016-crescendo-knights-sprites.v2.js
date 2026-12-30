// 크레센도 나이츠 V2 스프라이트 (단독 로드 시 window.GameSpritesV2)

(function(){
"use strict";
var CHARS=[{"id": "lira", "name": "리라", "role": "바이올린 검의 기사", "skin": "#f6d7b8", "hair": "#3a2358", "hairStyle": 0, "outfit": "#5b2a86", "eyes": "#7b3fe4", "bg": "#4a2a6e", "accent": "#ffb84d", "accessory": 8}, {"id": "theo", "name": "테오", "role": "메트로놈 기사단장", "skin": "#eec39a", "hair": "#cfd8e3", "hairStyle": 2, "outfit": "#24406e", "eyes": "#2e6fb7", "bg": "#1d2c4a", "accent": "#7fd0ff", "accessory": 3}, {"id": "mina", "name": "미나", "role": "하프 기록자", "skin": "#f8e3c8", "hair": "#57c9a8", "hairStyle": 1, "outfit": "#14524a", "eyes": "#1fae8a", "bg": "#0e3a34", "accent": "#5ff2c8", "accessory": 2}, {"id": "barto", "name": "바르토", "role": "첼로 거한·라이벌", "skin": "#d99e6a", "hair": "#4a2c17", "hairStyle": 5, "outfit": "#6e2a1d", "eyes": "#8a4b1f", "bg": "#4a2418", "accent": "#ff9a5c", "accessory": 0}, {"id": "cecilia", "name": "세실리아", "role": "침묵의 여왕", "skin": "#f2e2d5", "hair": "#e8e8f2", "hairStyle": 1, "outfit": "#2a2a3e", "eyes": "#b03a5b", "bg": "#23233a", "accent": "#ff5d8f", "accessory": 1}, {"id": "crescendo", "name": "크레센도", "role": "살아있는 악보", "skin": "#e6ddc8", "hair": "#14101c", "hairStyle": 4, "outfit": "#17131f", "eyes": "#c99700", "bg": "#100d18", "accent": "#ffd700", "accessory": 4}], THEME="crescendo";
var EMOTIONS=["보통","미소","격노","경악","슬픔","결의","놀람"];
var EMO_EN={normal:0,smile:1,angry:2,shock:3,sad:4,resolved:5,surprised:6};
var PALETTES=[null,{a:"#ff5d8f",b:"#2ec4b6",c:"#ffe66d"},{a:"#8ecae6",b:"#ffb703",c:"#fb8500"}];
var state={palette:0,tint:null,filter:"none"};
function emoIdx(e){ if(typeof e==="number")return Math.max(0,Math.min(6,e|0));
  if(EMO_EN[e]!=null)return EMO_EN[e]; var i=EMOTIONS.indexOf(e); return i<0?0:i; }
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,6.2832);}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);}
function poly(c,pts){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();}
function shade(hex,f){var n=parseInt(hex.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
  r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));
  return "rgb("+r+","+g+","+b+")";}
function applyFilter(c,w,h,opts){var f=(opts&&opts.filter)||state.filter; if(!f||f==="none")return;
  c.save();
  if(f==="neon"){c.globalCompositeOperation="overlay";c.fillStyle="rgba(0,255,220,.35)";c.fillRect(0,0,w,h);}
  else if(f==="sepia"){c.globalCompositeOperation="multiply";c.fillStyle="rgba(255,214,160,.55)";c.fillRect(0,0,w,h);}
  else if(f==="mono"){c.globalCompositeOperation="saturation";c.fillStyle="#808080";c.fillRect(0,0,w,h);}
  else if(f==="ink"){c.globalCompositeOperation="multiply";c.fillStyle="rgba(200,205,230,.5)";c.fillRect(0,0,w,h);}
  else if(f==="halftone"){c.fillStyle="rgba(0,0,0,.28)";for(var y=4;y<h;y+=9)for(var x=((y/9)%2)*4+2;x<w;x+=9){circ(c,x,y,1.6);c.fill();}}
  c.restore();}
function pal(opts){var p=(opts&&opts.palette!=null)?opts.palette:state.palette;
  if(typeof p==="object"&&p)return p; return PALETTES[p]||null;}
function accent(ch,opts){var p=pal(opts);return (opts&&opts.tint)||state.tint||(p?p.a:ch.accent);}

/* ---------- 초상화 ---------- */
function drawPortrait(c,id,emotion,x,y,w,h,opts){
  opts=opts||{}; var ch=(typeof id==="number")?CHARS[id%CHARS.length]:null;
  if(!ch){for(var i=0;i<CHARS.length;i++)if(CHARS[i].id===id||CHARS[i].name===id)ch=CHARS[i];}
  if(!ch)ch=CHARS[0];
  var e=emoIdx(emotion), ac=accent(ch,opts), u=Math.min(w,h)/100;
  c.save(); if(opts.alpha!=null)c.globalAlpha=opts.alpha;
  rr(c,x,y,w,h,14*u); c.clip();
  var g=c.createLinearGradient(x,y,x,y+h);
  if(THEME==="crescendo"){g.addColorStop(0,shade(ch.bg,1.25));g.addColorStop(1,shade(ch.bg,.55));}
  else{g.addColorStop(0,shade(ch.bg,1.3));g.addColorStop(1,"#04140d");}
  c.fillStyle=g;c.fillRect(x,y,w,h);
  // 배경 모티프: 016 악보 오선 / 018 포자 점
  c.save(); c.globalAlpha=.5;
  if(THEME==="crescendo"){c.strokeStyle="rgba(255,244,214,.55)";c.lineWidth=Math.max(1,u*.7);
    for(var s=0;s<3;s++){for(var l=0;l<5;l++){c.beginPath();
      for(var px=0;px<=w;px+=8){var py=y+h*(.14+s*.3+l*.035)+Math.sin((px/w)*3.14+s)*4*u;px===0?c.moveTo(x+px,py):c.lineTo(x+px,py);}c.stroke();}}
    c.fillStyle="rgba(255,230,160,.8)";c.font="bold "+(16*u)+"px serif";
    c.fillText("♪",x+w*.08,y+h*.3);c.fillText("♩",x+w*.84,y+h*.62);c.fillText("♬",x+w*.76,y+h*.2);}
  else{for(var k=0;k<46;k++){var sx=x+((k*73)%100)/100*w, sy=y+((k*37)%100)/100*h, sr=(1+(k%3))*u;
      c.fillStyle=k%4?"rgba(140,255,190,.55)":"rgba(255,240,170,.8)";circ(c,sx,sy,sr);c.fill();}}
  c.restore();
  var cx=x+w/2, cy=y+h*.44, fr=30*u; // 얼굴 중심/반경
  // 어깨/의상
  c.fillStyle=ch.outfit; poly(c,[[cx-46*u,y+h],[cx-40*u,cy+34*u],[cx-14*u,cy+26*u],[cx+14*u,cy+26*u],[cx+40*u,cy+34*u],[cx+46*u,y+h]]);c.fill();
  c.fillStyle=shade(ch.outfit,.7); poly(c,[[cx-14*u,cy+26*u],[cx,cy+52*u],[cx+14*u,cy+26*u],[cx+8*u,cy+24*u],[cx,cy+42*u],[cx-8*u,cy+24*u]]);c.fill();
  c.fillStyle=ac; circ(c,cx,cy+44*u,4.5*u);c.fill();
  c.strokeStyle=ac;c.lineWidth=2*u;c.beginPath();c.moveTo(cx-40*u,cy+36*u);c.lineTo(cx-46*u,y+h);c.moveTo(cx+40*u,cy+36*u);c.lineTo(cx+46*u,y+h);c.stroke();
  // 목/얼굴
  c.fillStyle=shade(ch.skin,.88); rr(c,cx-7*u,cy+18*u,14*u,16*u,5*u);c.fill();
  c.fillStyle=ch.skin; ell(c,cx,cy,fr*.82,fr);c.fill();
  c.fillStyle=shade(ch.skin,.92); ell(c,cx-fr*.82,cy+2*u,5*u,8*u);c.fill(); ell(c,cx+fr*.82,cy+2*u,5*u,8*u);c.fill();
  // 머리 (스타일 0~5)
  c.fillStyle=ch.hair; var hs=ch.hairStyle%6;
  if(hs===0){ell(c,cx,cy-fr*.62,fr*.92,fr*.62);c.fill();
    poly(c,[[cx-fr*.9,cy-fr*.5],[cx-fr*.55,cy-fr*1.05],[cx-fr*.2,cy-fr*.62],[cx+fr*.15,cy-fr*1.12],[cx+fr*.5,cy-fr*.6],[cx+fr*.9,cy-fr*.95],[cx+fr*.88,cy-fr*.35],[cx+fr*.4,cy-fr*.55],[cx,cy-fr*.4],[cx-fr*.45,cy-fr*.58]]);c.fill();}
  else if(hs===1){ell(c,cx,cy-fr*.55,fr*.95,fr*.7);c.fill();
    rr(c,cx-fr*1.02,cy-fr*.6,13*u,fr*1.9,6*u);c.fill(); rr(c,cx+fr*1.02-13*u,cy-fr*.6,13*u,fr*1.9,6*u);c.fill();
    poly(c,[[cx-fr*.85,cy-fr*.45],[cx-fr*.4,cy-fr*1.1],[cx,cy-fr*.62],[cx+fr*.4,cy-fr*1.1],[cx+fr*.85,cy-fr*.45],[cx+fr*.5,cy-fr*.5],[cx,cy-fr*.38],[cx-fr*.5,cy-fr*.5]]);c.fill();}
  else if(hs===2){circ(c,cx,cy-fr*1.05,13*u);c.fill(); ell(c,cx,cy-fr*.6,fr*.9,fr*.6);c.fill();
    poly(c,[[cx-fr*.88,cy-fr*.4],[cx,cy-fr*1.15],[cx+fr*.88,cy-fr*.4],[cx+fr*.45,cy-fr*.55],[cx,cy-fr*.45],[cx-fr*.45,cy-fr*.55]]);c.fill();}
  else if(hs===3){ // 후드/모자형
    c.fillStyle=shade(ch.outfit,1.15); ell(c,cx,cy-fr*.18,fr*1.12,fr*1.18);c.fill();
    c.fillStyle=ch.skin; ell(c,cx,cy+2*u,fr*.78,fr*.95);c.fill();
    c.fillStyle=ch.hair; ell(c,cx,cy-fr*.68,fr*.8,fr*.42);c.fill();
    c.strokeStyle=ac;c.lineWidth=3*u;c.beginPath();c.ellipse(cx,cy-fr*.18,fr*1.12,fr*1.18,0,3.4,6.0);c.stroke();}
  else if(hs===4){ // 짧은 단발+삐침
    ell(c,cx,cy-fr*.5,fr*.98,fr*.75);c.fill();
    rr(c,cx-fr*1.0,cy-fr*.55,11*u,fr*1.25,5*u);c.fill(); rr(c,cx+fr*1.0-11*u,cy-fr*.55,11*u,fr*1.25,5*u);c.fill();
    poly(c,[[cx-4*u,cy-fr*1.18],[cx+7*u,cy-fr*1.45],[cx+10*u,cy-fr*1.12]]);c.fill();
    poly(c,[[cx-fr*.8,cy-fr*.42],[cx-fr*.3,cy-fr*.95],[cx+fr*.1,cy-fr*.5],[cx+fr*.55,cy-fr*.95],[cx+fr*.8,cy-fr*.42],[cx+fr*.3,cy-fr*.52],[cx-fr*.25,cy-fr*.4]]);c.fill();}
  else{ // 대머리/민머리+수염 or 뿔머리 베이스
    ell(c,cx,cy-fr*.78,fr*.7,fr*.34);c.fill();
    c.fillStyle=ch.hair; poly(c,[[cx-fr*.8,cy+fr*.28],[cx-fr*.55,cy+fr*1.05],[cx,cy+fr*1.22],[cx+fr*.55,cy+fr*1.05],[cx+fr*.8,cy+fr*.28],[cx+fr*.45,cy+fr*.62],[cx,cy+fr*.7],[cx-fr*.45,cy+fr*.62]]);c.fill();}
  // 소품
  var acc2=ch.accessory||0;
  if(acc2===1){c.fillStyle="#ffd700";poly(c,[[cx-16*u,cy-fr*1.02],[cx-16*u,cy-fr*1.32],[cx-6*u,cy-fr*1.12],[cx,cy-fr*1.42],[cx+6*u,cy-fr*1.12],[cx+16*u,cy-fr*1.32],[cx+16*u,cy-fr*1.02]]);c.fill();
    c.fillStyle="#e63946";circ(c,cx,cy-fr*1.14,3.4*u);c.fill();}
  else if(acc2===2){c.fillStyle=ch.hair;poly(c,[[cx-fr*.8,cy-fr*.55],[cx-fr*1.25,cy-fr*1.05],[cx-fr*.45,cy-fr*.95]]);c.fill();
    poly(c,[[cx+fr*.8,cy-fr*.55],[cx+fr*1.25,cy-fr*1.05],[cx+fr*.45,cy-fr*.95]]);c.fill();
    c.fillStyle="#ffb6c9";poly(c,[[cx-fr*.78,cy-fr*.66],[cx-fr*1.05,cy-fr*.95],[cx-fr*.55,cy-fr*.88]]);c.fill();
    poly(c,[[cx+fr*.78,cy-fr*.66],[cx+fr*1.05,cy-fr*.95],[cx+fr*.55,cy-fr*.88]]);c.fill();}
  else if(acc2===3){c.fillStyle=shade(ch.outfit,.8);ell(c,cx,cy-fr*.92,fr*1.15,8*u);c.fill();
    rr(c,cx-fr*.62,cy-fr*1.5,fr*1.24,fr*.62,7*u);c.fill();c.fillStyle=ac;rr(c,cx-fr*.62,cy-fr*1.02,fr*1.24,6*u,3*u);c.fill();}
  else if(acc2===4){c.strokeStyle="#ffe98a";c.lineWidth=3.4*u;c.beginPath();c.ellipse(cx,cy-fr*1.32,17*u,6*u,0,0,6.2832);c.stroke();}
  else if(acc2===5){c.fillStyle="#e8e0d0";poly(c,[[cx-fr*.62,cy-fr*.8],[cx-fr*1.05,cy-fr*1.55],[cx-fr*.28,cy-fr*1.0]]);c.fill();
    poly(c,[[cx+fr*.62,cy-fr*.8],[cx+fr*1.05,cy-fr*1.55],[cx+fr*.28,cy-fr*1.0]]);c.fill();}
  else if(acc2===6){ // 버섯 갓
    c.fillStyle=ac; ell(c,cx,cy-fr*.86,fr*1.28,fr*.55);c.fill();
    c.fillStyle="rgba(255,255,255,.85)";circ(c,cx-18*u,cy-fr*1.05,5*u);c.fill();circ(c,cx+12*u,cy-fr*1.18,6.5*u);c.fill();circ(c,cx+30*u,cy-fr*.95,4*u);c.fill();
    c.fillStyle=shade(ac,.65);ell(c,cx,cy-fr*.72,fr*1.28,7*u);c.fill();}
  else if(acc2===7){ // 등불 귀걸이/포자 안테나
    c.strokeStyle=ac;c.lineWidth=2.4*u;c.beginPath();c.moveTo(cx,cy-fr*1.0);c.quadraticCurveTo(cx+14*u,cy-fr*1.5,cx+22*u,cy-fr*1.42);c.stroke();
    c.fillStyle="#c8ffd8";circ(c,cx+23*u,cy-fr*1.4,6*u);c.fill();c.fillStyle="rgba(160,255,190,.35)";circ(c,cx+23*u,cy-fr*1.4,11*u);c.fill();}
  else if(acc2===8){ // 음표 머리장식
    c.fillStyle=ac;c.font="bold "+(30*u)+"px serif";c.fillText("𝄞",cx+fr*.55,cy-fr*.75);}
  // 눈썹/눈/입 (감정)
  var ey=cy+1*u, ex=13*u, browY=cy-10*u;
  c.strokeStyle=shade(ch.hair,.75);c.lineWidth=3*u;c.lineCap="round";
  function brow(sx,dy,ang){c.beginPath();c.moveTo(cx+sx*ex-8*u,browY+dy+ang*sx);c.lineTo(cx+sx*ex+8*u,browY+dy-ang*sx);c.stroke();}
  if(e===2){brow(-1,2*u,6*u);brow(1,2*u,6*u);}        // 격노: 안쪽 아래
  else if(e===4){brow(-1,-2*u,-6*u);brow(1,-2*u,-6*u);} // 슬픔: 안쪽 위
  else if(e===3||e===6){brow(-1,-6*u,0);brow(1,-6*u,0);}
  else if(e===5){brow(-1,3*u,4*u);brow(1,3*u,4*u);}
  else{brow(-1,0,1.5*u);brow(1,0,1.5*u);}
  function eye(sx){
    var X=cx+sx*ex;
    if(e===1){c.strokeStyle="#2b2118";c.lineWidth=3.2*u;c.beginPath();c.arc(X,ey+2*u,7*u,3.35,6.05);c.stroke();return;}
    if(e===4){c.strokeStyle="#2b2118";c.lineWidth=3*u;c.beginPath();c.arc(X,ey-3*u,7*u,.25,2.9);c.stroke();return;}
    var big=(e===3||e===6)?1.35:1;
    c.fillStyle="#fff";ell(c,X,ey,7.5*u*big,9*u*big);c.fill();
    c.fillStyle=ch.eyes;circ(c,X+(e===5?sx*1.5*u:0),ey+(e===3?-1*u:1*u),4.6*u*big);c.fill();
    c.fillStyle="#181008";circ(c,X+(e===5?sx*1.5*u:0),ey+(e===3?-1*u:1*u),2.3*u*big);c.fill();
    c.fillStyle="#fff";circ(c,X-1.6*u,ey-2.4*u,1.5*u);c.fill();
    c.strokeStyle="#2b2118";c.lineWidth=2.6*u;c.beginPath();c.ellipse(X,ey,7.5*u*big,9*u*big,0,3.5,5.9);c.stroke();
  }
  eye(-1);eye(1);
  // 코/입
  c.strokeStyle="rgba(120,70,40,.6)";c.lineWidth=2*u;c.beginPath();c.moveTo(cx+1*u,cy+8*u);c.lineTo(cx-1.5*u,cy+13*u);c.stroke();
  var my=cy+20*u; c.strokeStyle="#8a4632";c.fillStyle="#7c3a2d";c.lineWidth=3*u;
  if(e===0){c.beginPath();c.arc(cx,my-4*u,7*u,.35,2.8);c.stroke();}
  else if(e===1){c.beginPath();c.arc(cx,my-5*u,10*u,.2,2.95);c.closePath();c.fill();
    c.fillStyle="#fff";rr(c,cx-9*u,my-4*u,18*u,4.5*u,2*u);c.fill();}
  else if(e===2){c.beginPath();c.arc(cx,my+9*u,8*u,3.5,5.95);c.stroke();
    c.fillStyle="#fff";rr(c,cx-8*u,my+1*u,16*u,5*u,2*u);c.fill();c.strokeStyle="#8a4632";rr(c,cx-8*u,my+1*u,16*u,5*u,2*u);c.stroke();}
  else if(e===3){ell(c,cx,my+2*u,6*u,8.5*u);c.fill();}
  else if(e===4){c.beginPath();c.arc(cx,my+10*u,7.5*u,3.6,5.85);c.stroke();}
  else if(e===5){c.beginPath();c.moveTo(cx-8*u,my+2*u);c.lineTo(cx+8*u,my+2*u);c.stroke();}
  else{circ(c,cx,my+2*u,5*u);c.fill();}
  // 감정 마크
  if(e===1||e===6){c.fillStyle="rgba(255,130,150,.5)";ell(c,cx-19*u,cy+13*u,7*u,4*u);c.fill();ell(c,cx+19*u,cy+13*u,7*u,4*u);c.fill();}
  if(e===4){c.fillStyle="rgba(110,190,255,.9)";poly(c,[[cx-13*u,ey+8*u],[cx-17*u,ey+20*u],[cx-9*u,ey+20*u]]);c.fill();
    poly(c,[[cx+13*u,ey+8*u],[cx+9*u,ey+20*u],[cx+17*u,ey+20*u]]);c.fill();}
  if(e===2){c.strokeStyle="#ff4757";c.lineWidth=3.4*u;var ax=cx+fr*.78,ay=cy-fr*.72;
    c.beginPath();c.moveTo(ax-6*u,ay);c.lineTo(ax+6*u,ay);c.moveTo(ax,ay-6*u);c.lineTo(ax,ay+6*u);
    c.moveTo(ax-4.5*u,ay-4.5*u);c.lineTo(ax+4.5*u,ay+4.5*u);c.moveTo(ax+4.5*u,ay-4.5*u);c.lineTo(ax-4.5*u,ay+4.5*u);c.stroke();}
  if(e===3){c.fillStyle="rgba(140,220,255,.95)";poly(c,[[cx+fr*.85,cy-fr*.5],[cx+fr*.72,cy-fr*.18],[cx+fr*.98,cy-fr*.18]]);c.fill();}
  if(e===5){c.fillStyle=ac;c.font="bold "+(17*u)+"px sans-serif";c.fillText("✦",cx-fr*1.05,cy-fr*.55);c.fillText("✦",cx+fr*.82,cy-fr*.3);}
  c.restore();
  applyFilter(c,w,h,opts);
  return ch;
}

/* ---------- 배경 화풍 2종 ---------- */
function drawBackground(c,w,h,variant,t,opts){
  opts=opts||{}; t=t||0; var par=opts.parallax||0, ac=accent(CHARS[0],opts);
  c.save(); if(opts.alpha!=null)c.globalAlpha=opts.alpha;
  if(THEME==="crescendo"&&variant%2===0){ // 화풍 A: 악보 잉크
    var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#f3e5c3");g.addColorStop(.6,"#e8d3a8");g.addColorStop(1,"#c9a86a");
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle="rgba(60,42,20,.75)";c.lineWidth=Math.max(1,h*.0022);
    for(var s=0;s<6;s++){var base=h*(.1+s*.15)-((par*.15)%(h*.15));
      for(var l=0;l<5;l++){c.beginPath();
        for(var px=0;px<=w;px+=10){var py=base+l*h*.016+Math.sin(px/w*6.28+s*1.7+t*.0004)*h*.008;
          px===0?c.moveTo(px,py):c.lineTo(px,py);}c.stroke();}
      c.fillStyle="rgba(40,26,12,.85)";c.font="bold "+(h*.09)+"px serif";
      c.fillText(s%2?"𝄢":"𝄞",w*.04-((par*.3+s*37)%(w*.2)),base+h*.075);
      for(var n=0;n<7;n++){var nx=((n*137+s*61-par*.45)%(w+80)+w+80)%(w+80)-40, ny=base+((n*29+s*13)%5)*h*.016;
        c.beginPath();c.ellipse(nx,ny,h*.016,h*.011,-.4,0,6.2832);c.fill();
        c.fillRect(nx+h*.013,ny-h*.075,Math.max(1.5,h*.003),h*.075);}}
    c.fillStyle="rgba(90,30,40,.16)";c.beginPath();c.ellipse(w*.5,h*1.02,w*.75,h*.34,0,3.14,6.2832);c.fill();
    // 잉크 번짐 얼룩
    for(var b=0;b<14;b++){c.fillStyle="rgba(70,45,20,"+(.05+(b%3)*.03)+")";
      circ(c,((b*173)%100)/100*w,((b*89)%100)/100*h,(8+(b%5)*9)*(h/720));c.fill();}
  }else if(THEME==="crescendo"){ // 화풍 B: 무대 조명
    var g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,"#160a24");g2.addColorStop(.55,"#3a1030");g2.addColorStop(1,"#12060f");
    c.fillStyle=g2;c.fillRect(0,0,w,h);
    // 커튼
    for(var side=0;side<2;side++){for(var i=0;i<9;i++){var cw=w*.028;
      c.fillStyle=i%2?"#7a1226":"#9c1b34";var cx0=side?w-cw*(i+1):cw*i;
      c.fillRect(cx0,0,cw,h*(.96-Math.abs(i-4)*.012));}}
    c.fillStyle="#5c0d1e";c.fillRect(0,0,w,h*.07);
    c.fillStyle="#ffd700";for(var d=0;d<26;d++){circ(c,w*(d+.5)/26,h*.07+Math.sin(d)*2,Math.max(2,h*.006));c.fill();}
    // 스포트라이트 3줄기 (패럴랙스 흔들림)
    var cols=["rgba(255,230,150,","rgba(255,150,200,","rgba(150,220,255,"];
    for(var sp=0;sp<3;sp++){var topX=w*(.25+sp*.25), botX=w*(.3+sp*.2)+Math.sin(t*.0006+sp*2.1)*w*.05-par*.2;
      var lg=c.createLinearGradient(0,0,0,h);lg.addColorStop(0,cols[sp]+".5)");lg.addColorStop(1,cols[sp]+"0)");
      c.fillStyle=lg;poly(c,[[topX-w*.02,0],[topX+w*.02,0],[botX+w*.17,h],[botX-w*.17,h]]);c.fill();
      c.fillStyle=cols[sp]+".28)";c.beginPath();c.ellipse(botX,h*.93,w*.17,h*.045,0,0,6.2832);c.fill();}
    // 무대 바닥 판자
    c.fillStyle="#2a1408";c.fillRect(0,h*.88,w,h*.12);
    c.strokeStyle="rgba(255,190,90,.35)";c.lineWidth=1.5;
    for(var p=0;p<10;p++){c.beginPath();c.moveTo(0,h*(.885+p*.012));c.lineTo(w,h*(.885+p*.012));c.stroke();}
    for(var m=0;m<40;m++){c.fillStyle="rgba(255,240,200,"+(.25+(m%4)*.15)+")";
      circ(c,((m*97+t*.012*(1+m%3))%w),((m*53)%100)/100*h,1.4+(m%3));c.fill();}
  }else if(variant%2===0){ // 018 화풍 A: 수묵 야광
    var g3=c.createLinearGradient(0,0,0,h);g3.addColorStop(0,"#0a2e22");g3.addColorStop(.55,"#06231a");g3.addColorStop(1,"#03120c");
    c.fillStyle=g3;c.fillRect(0,0,w,h);
    // 달+후광
    c.fillStyle="rgba(190,255,215,.16)";circ(c,w*.78-par*.1,h*.2,h*.19);c.fill();
    c.fillStyle="#dfffe9";circ(c,w*.78-par*.1,h*.2,h*.085);c.fill();
    c.fillStyle="rgba(10,46,34,.85)";circ(c,w*.81-par*.1,h*.17,h*.075);c.fill();
    // 수묵 능선 3층 패럴랙스
    var layers=[["rgba(16,70,50,.55)",.42,.16,0],["rgba(10,52,38,.75)",.56,.2,.35],["rgba(5,32,23,.95)",.72,.24,.7]];
    layers.forEach(function(L,li){c.fillStyle=L[0];c.beginPath();c.moveTo(0,h);
      for(var px=0;px<=w;px+=12){var py=h*L[1]+Math.sin((px+par*(.2+li*.25))/w*7+li*2.3)*h*L[2]*.4+Math.sin((px+par*.3)/w*17+li)*h*.02;
        c.lineTo(px,py);}c.lineTo(w,h);c.closePath();c.fill();
      // 능선 위 소나무 실루엣
      c.fillStyle=L[0];
      for(var tr=0;tr<8;tr++){var tx=((tr*149+li*67-par*(.25+li*.3))%(w+120)+w+120)%(w+120)-60;
        var ty=h*L[1]+Math.sin((tx+par*(.2+li*.25))/w*7+li*2.3)*h*L[2]*.4, th=h*(.1+li*.035);
        c.fillRect(tx-2,ty-th*.4,4,th*.45);
        poly(c,[[tx-th*.3,ty-th*.32],[tx,ty-th],[tx+th*.3,ty-th*.32]]);c.fill();
        poly(c,[[tx-th*.22,ty-th*.55],[tx,ty-th*1.12],[tx+th*.22,ty-th*.55]]);c.fill();}});
    // 안개 띠
    for(var f=0;f<4;f++){c.fillStyle="rgba(180,255,215,"+(.05+f*.015)+")";
      c.beginPath();c.ellipse(w*.5+Math.sin(t*.0003+f*1.7)*w*.06,h*(.5+f*.13),w*.62,h*.035,0,0,6.2832);c.fill();}
    // 야광 버섯 군락
    for(var mu=0;mu<16;mu++){var mx=((mu*113-par*.8)%(w+60)+w+60)%(w+60)-30, my=h*.9+((mu*31)%10)/100*h, ms=h*(.02+(mu%4)*.008);
      c.fillStyle="rgba(120,255,180,.22)";circ(c,mx,my-ms,ms*1.7);c.fill();
      c.fillStyle="#cfe8d8";c.fillRect(mx-ms*.18,my-ms,ms*.36,ms);
      c.fillStyle=mu%3?"#37e6a0":"#7df0ff";c.beginPath();c.ellipse(mx,my-ms,ms*.85,ms*.45,0,3.14,6.2832);c.fill();}
  }else{ // 018 화풍 B: 포자 입자 심연
    var g4=c.createRadialGradient(w*.5,h*.42,h*.05,w*.5,h*.5,h*.95);
    g4.addColorStop(0,"#123d2c");g4.addColorStop(.5,"#07231a");g4.addColorStop(1,"#010a06");
    c.fillStyle=g4;c.fillRect(0,0,w,h);
    // 거대 균사 아치
    c.strokeStyle="rgba(90,230,170,.28)";c.lineWidth=h*.012;c.lineCap="round";
    for(var a=0;a<6;a++){c.beginPath();var ax=w*(.08+a*.17)-par*.15;
      c.moveTo(ax,h);c.quadraticCurveTo(ax+w*.1,h*.35,ax+w*.02,h*.06);c.stroke();}
    c.strokeStyle="rgba(190,255,220,.16)";c.lineWidth=h*.005;
    for(var a2=0;a2<10;a2++){c.beginPath();var bx=w*(.04+a2*.105)-par*.25;
      c.moveTo(bx,h);c.quadraticCurveTo(bx-w*.07,h*.5,bx+w*.03,h*.12);c.stroke();}
    // 포자 입자 (시간 흐름)
    for(var s2=0;s2<110;s2++){var seed=s2*61.7;
      var px2=((seed*13.7+Math.sin(t*.0004+seed)*30-par*(.3+(s2%5)*.18))%(w+40)+w+40)%(w+40)-20;
      var py2=((seed*7.3 - t*.014*(.5+(s2%4)*.35))%(h+40)+h+40)%(h+40)-20;
      var pr=(1+(s2%4))*(h/720)*1.6, tw=.35+.65*Math.abs(Math.sin(t*.0016+seed));
      c.fillStyle=s2%5?"rgba(140,255,195,"+(.5*tw)+")":"rgba(255,240,170,"+(.75*tw)+")";
      circ(c,px2,py2,pr);c.fill();
      if(s2%9===0){c.fillStyle="rgba(140,255,195,"+(.14*tw)+")";circ(c,px2,py2,pr*3.4);c.fill();}}
    // 바닥 균사 맥
    c.strokeStyle="rgba(110,255,190,.4)";c.lineWidth=2;
    for(var v=0;v<7;v++){c.beginPath();var vx=w*(v/6)-par*.5%(w/6);
      c.moveTo(vx,h);c.quadraticCurveTo(vx+w*.06,h*.9,vx+w*.13,h*.94);c.stroke();}
    c.fillStyle="rgba(0,0,0,.35)";c.fillRect(0,h*.94,w,h*.06);
  }
  c.restore(); applyFilter(c,w,h,opts);
}

/* ---------- 인게임 캐릭터 ---------- */
function shadow(c,x,y,s){c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.ellipse(x,y,s*.62,s*.16,0,0,6.2832);c.fill();}
function drawHero(c,x,y,s,t,opts){
  opts=opts||{};var dir=opts.dir||1,pose=opts.pose||"idle",ac=accent(CHARS[0],opts);
  var bob=Math.sin(t*.006)*s*.04, lean=pose==="attack"?.35:pose==="parry"?.18:pose==="hurt"?-.3:pose==="roll"?.9:0;
  c.save();c.translate(x,y+bob);c.scale(dir,1);c.rotate(lean*.35);
  shadow(c,0,s*.06,s);
  if(THEME==="crescendo"){
    // 연미복 기사: 다리/코트자락/몸통/머리/바이올린 검
    c.strokeStyle="#23203a";c.lineWidth=s*.17;c.lineCap="round";
    var step=pose==="move"?Math.sin(t*.02)*s*.3:s*.16;
    c.beginPath();c.moveTo(0,-s*.62);c.lineTo(-step,-s*.02);c.moveTo(0,-s*.62);c.lineTo(step,-s*.02);c.stroke();
    c.fillStyle="#3b1d5e";poly(c,[[-s*.34,-s*1.28],[s*.3,-s*1.28],[s*.16,-s*.55],[-s*.62,-s*.18],[-s*.3,-s*.6]]);c.fill();
    c.fillStyle="#5b2a86";rr(c,-s*.32,-s*1.42,s*.62,s*.92,s*.14);c.fill();
    c.fillStyle="#f6ead2";poly(c,[[-s*.1,-s*1.4],[s*.16,-s*1.4],[s*.02,-s*.95]]);c.fill();
    c.fillStyle=ac;circ(c,s*.02,-s*1.18,s*.09);c.fill();
    c.fillStyle=CHARS[0].skin;circ(c,s*.02,-s*1.62,s*.27);c.fill();
    c.fillStyle=CHARS[0].hair;ell(c,s*.0,-s*1.8,s*.3,s*.2);c.fill();
    poly(c,[[-s*.28,-s*1.68],[-s*.05,-s*2.02],[s*.1,-s*1.76],[s*.3,-s*1.98],[s*.3,-s*1.66],[s*.05,-s*1.74]]);c.fill();
    // 검 팔 + 바이올린 검 (활처럼 휘는 검신, 음표 궤적)
    var sw=pose==="attack"?-1.9+ (opts.swing||0)*3.4 : pose==="parry"?-2.4 : pose==="finale"?-2.9+(opts.swing||0)*5.6 : -.5+Math.sin(t*.006)*.12;
    c.strokeStyle="#5b2a86";c.lineWidth=s*.15;c.beginPath();c.moveTo(s*.22,-s*1.28);
    c.lineTo(s*.22+Math.cos(sw)*s*.42,-s*1.28+Math.sin(sw)*s*.42);c.stroke();
    var hx=s*.22+Math.cos(sw)*s*.42, hy=-s*1.28+Math.sin(sw)*s*.42;
    c.save();c.translate(hx,hy);c.rotate(sw+1.35);
    c.fillStyle="#8a4b1f";ell(c,0,s*.1,s*.17,s*.26);c.fill();ell(c,0,-s*.12,s*.13,s*.19);c.fill();
    var bg=c.createLinearGradient(0,-s*1.5,0,0);bg.addColorStop(0,"#fff6d8");bg.addColorStop(1,ac);
    c.fillStyle=bg;poly(c,[[-s*.045,-s*.2],[s*.045,-s*.2],[s*.012,-s*1.55],[-s*.012,-s*1.55]]);c.fill();
    c.strokeStyle="rgba(255,255,255,.85)";c.lineWidth=1.6;
    for(var st=-1;st<=1;st++){c.beginPath();c.moveTo(st*s*.03,-s*.18);c.lineTo(st*s*.008,-s*1.5);c.stroke();}
    c.restore();
    if(pose==="attack"||pose==="finale"){c.strokeStyle=ac;c.globalAlpha=.55;c.lineWidth=s*.09;
      c.beginPath();c.arc(s*.2,-s*1.1,s*1.25,-2.4,-.2);c.stroke();c.globalAlpha=1;}
  }else{
    // 포자기사: 후드 망토/등불/검
    c.strokeStyle="#1d2b22";c.lineWidth=s*.17;c.lineCap="round";
    var step2=pose==="move"?Math.sin(t*.02)*s*.32:s*.15;
    if(pose==="roll"){c.fillStyle="#274435";circ(c,0,-s*.5,s*.52);c.fill();
      c.strokeStyle="#3fae7c";c.lineWidth=s*.08;c.beginPath();c.arc(0,-s*.5,s*.52,t*.03,t*.03+3.6);c.stroke();}
    else{
    c.beginPath();c.moveTo(0,-s*.6);c.lineTo(-step2,-s*.02);c.moveTo(0,-s*.6);c.lineTo(step2,-s*.02);c.stroke();
    c.fillStyle="#1e3a2c";poly(c,[[-s*.36,-s*1.3],[s*.3,-s*1.3],[s*.2,-s*.5],[-s*.66,-s*.12],[-s*.32,-s*.58]]);c.fill();
    c.fillStyle="#2c5240";rr(c,-s*.32,-s*1.44,s*.62,s*.95,s*.15);c.fill();
    c.fillStyle="#16281e";rr(c,-s*.32,-s*.92,s*.62,s*.14,s*.05);c.fill();
    c.fillStyle=ac;circ(c,s*.0,-s*.85,s*.08);c.fill();
    // 후드+얼굴 그늘+야광 눈
    c.fillStyle="#224433";ell(c,s*.02,-s*1.62,s*.36,s*.42);c.fill();
    c.fillStyle="#0a1710";ell(c,s*.08,-s*1.6,s*.24,s*.3);c.fill();
    c.fillStyle="#9dffc8";circ(c,s*.16,-s*1.64,s*.045);c.fill();circ(c,s*.02,-s*1.64,s*.04);c.fill();
    c.strokeStyle=ac;c.lineWidth=s*.045;c.beginPath();c.ellipse(s*.02,-s*1.62,s*.36,s*.42,0,3.6,6.1);c.stroke();
    // 등불 (왼손)
    var lx=-s*.52,ly=-s*.95+Math.sin(t*.005)*s*.05;
    c.strokeStyle="#2c5240";c.lineWidth=s*.13;c.beginPath();c.moveTo(-s*.24,-s*1.26);c.lineTo(lx,ly-s*.22);c.stroke();
    c.fillStyle="rgba(160,255,200,.28)";circ(c,lx,ly,s*.34);c.fill();
    c.fillStyle="#3a2c18";rr(c,lx-s*.13,ly-s*.2,s*.26,s*.4,s*.05);c.fill();
    c.fillStyle="#c8ffd8";rr(c,lx-s*.09,ly-s*.14,s*.18,s*.28,s*.04);c.fill();
    // 검
    var sw2=pose==="attack"?-1.8+(opts.swing||0)*3.2:pose==="heavy"?-2.7+(opts.swing||0)*4.4:pose==="parry"?-2.35:-.45+Math.sin(t*.006)*.1;
    c.strokeStyle="#2c5240";c.lineWidth=s*.15;c.beginPath();c.moveTo(s*.24,-s*1.28);
    c.lineTo(s*.24+Math.cos(sw2)*s*.4,-s*1.28+Math.sin(sw2)*s*.4);c.stroke();
    var hx2=s*.24+Math.cos(sw2)*s*.4, hy2=-s*1.28+Math.sin(sw2)*s*.4;
    c.save();c.translate(hx2,hy2);c.rotate(sw2+1.35);
    c.fillStyle="#4a3520";rr(c,-s*.035,-s*.05,s*.07,s*.3,s*.03);c.fill();
    var bg2=c.createLinearGradient(0,-s*1.45,0,0);bg2.addColorStop(0,"#eafff2");bg2.addColorStop(1,"#57c98f");
    c.fillStyle=bg2;poly(c,[[-s*.05,-s*.05],[s*.05,-s*.05],[s*.01,-s*1.45],[-s*.01,-s*1.45]]);c.fill();
    c.fillStyle="#9dffc8";for(var sp2=0;sp2<4;sp2++)circ(c,0,-s*(.3+sp2*.3),s*.022),c.fill();
    c.restore();
    if(pose==="attack"||pose==="heavy"){c.strokeStyle=ac;c.globalAlpha=.5;c.lineWidth=s*.09;
      c.beginPath();c.arc(s*.2,-s*1.05,s*1.2,-2.3,-.3);c.stroke();c.globalAlpha=1;}
    }
  }
  c.restore();
}
var MON_COLORS=["#c94f6d","#5b8e7d","#7d5ba6","#d9a441","#4f86c9","#8e5b4f","#3fae7c","#b04a8a","#6d8ea0","#a63d40","#52796f","#e07a3f"];
function drawMonster(c,kind,x,y,s,t,opts){
  opts=opts||{};var dir=opts.dir||-1,pose=opts.pose||"idle";
  var col=opts.color||MON_COLORS[kind%MON_COLORS.length], bob=Math.sin(t*.007+kind)*s*.05;
  var wind=pose==="windup", atk=pose==="attack";
  c.save();c.translate(x,y+bob);c.scale(dir,1);
  if(wind)c.rotate(-.16); if(atk)c.rotate(.22); if(pose==="hurt")c.translate(-s*.14,0);
  shadow(c,0,s*.06,s*1.05);
  if(THEME==="crescendo"){
    // 악기 기사: 몸통=악기 울림통, 무기=활/지휘봉, 머리 장식 변형
    c.strokeStyle="#26223a";c.lineWidth=s*.16;c.lineCap="round";
    c.beginPath();c.moveTo(0,-s*.55);c.lineTo(-s*.2,-s*.02);c.moveTo(0,-s*.55);c.lineTo(s*.2,-s*.02);c.stroke();
    c.fillStyle=col;ell(c,0,-s*.95,s*.44,s*.56);c.fill();
    c.fillStyle=shade(col,.72);ell(c,s*.1,-s*.9,s*.3,s*.42);c.fill();
    c.fillStyle="#2b1a10";ell(c,s*.18,-s*1.02,s*.09,s*.2);c.fill();ell(c,s*.18,-s*.72,s*.09,s*.2);c.fill();
    c.strokeStyle="rgba(255,246,220,.9)";c.lineWidth=1.6;
    for(var st=-1;st<=1;st++){c.beginPath();c.moveTo(s*.3+st*s*.05,-s*1.42);c.lineTo(s*.3+st*s*.05,-s*.5);c.stroke();}
    c.fillStyle=shade(col,1.25);rr(c,-s*.4,-s*1.5,s*.8,s*.16,s*.07);c.fill();
    c.fillStyle="#f2d5b8";circ(c,0,-s*1.72,s*.27);c.fill();
    c.fillStyle=shade(col,.55);
    if(kind%4===0){poly(c,[[-s*.3,-s*1.86],[0,-s*2.3],[s*.3,-s*1.86],[s*.12,-s*1.8],[-s*.12,-s*1.8]]);c.fill();}
    else if(kind%4===1){ell(c,0,-s*1.94,s*.34,s*.16);c.fill();circ(c,s*.3,-s*2.02,s*.1);c.fill();}
    else if(kind%4===2){poly(c,[[-s*.28,-s*1.84],[-s*.5,-s*2.24],[-s*.06,-s*1.98]]);c.fill();
      poly(c,[[s*.28,-s*1.84],[s*.5,-s*2.24],[s*.06,-s*1.98]]);c.fill();}
    else{c.font="bold "+(s*.62)+"px serif";c.fillStyle=col;c.fillText("♪",-s*.18,-s*1.92);}
    // 눈 (예고 시 붉게)
    c.fillStyle=wind?"#ff2233":"#241a2e";
    circ(c,s*.1,-s*1.74,s*.05);c.fill();circ(c,-s*.12,-s*1.74,s*.045);c.fill();
    if(wind){c.fillStyle="rgba(255,34,51,.3)";circ(c,s*.1,-s*1.74,s*.13);c.fill();}
    // 활 무기
    var sw=wind?-2.5:atk?-.2+(opts.swing||0)*1.6:-.7+Math.sin(t*.006+kind)*.15;
    c.strokeStyle=shade(col,.8);c.lineWidth=s*.14;c.beginPath();c.moveTo(s*.34,-s*1.2);
    c.lineTo(s*.34+Math.cos(sw)*s*.4,-s*1.2+Math.sin(sw)*s*.4);c.stroke();
    var hx=s*.34+Math.cos(sw)*s*.4,hy=-s*1.2+Math.sin(sw)*s*.4;
    c.save();c.translate(hx,hy);c.rotate(sw+1.2);
    c.strokeStyle="#6b3d1a";c.lineWidth=s*.06;c.beginPath();c.moveTo(0,s*.2);c.quadraticCurveTo(s*.16,-s*.6,0,-s*1.35);c.stroke();
    c.strokeStyle="rgba(255,250,230,.95)";c.lineWidth=1.8;c.beginPath();c.moveTo(0,s*.2);c.lineTo(0,-s*1.35);c.stroke();
    c.restore();
  }else{
    // 버섯 짐승: 갓/몸통/발톱, kind 변형
    var big=1+(kind%3)*.12; c.scale(big,big);
    c.strokeStyle="#20301f";c.lineWidth=s*.17;c.lineCap="round";
    var stp=pose==="move"?Math.sin(t*.02+kind)*s*.26:s*.18;
    c.beginPath();c.moveTo(-s*.12,-s*.5);c.lineTo(-s*.12-stp*.6,-s*.02);
    c.moveTo(s*.16,-s*.5);c.lineTo(s*.16+stp*.6,-s*.02);c.stroke();
    c.fillStyle=shade(col,.85);ell(c,0,-s*.92,s*.5,s*.58);c.fill();
    c.fillStyle=shade(col,1.15);ell(c,s*.14,-s*.82,s*.34,s*.42);c.fill();
    // 균사 무늬
    c.strokeStyle="rgba(200,255,220,.5)";c.lineWidth=2;
    for(var v=0;v<4;v++){c.beginPath();c.moveTo(-s*.3,-s*(.6+v*.22));
      c.quadraticCurveTo(0,-s*(.72+v*.22),s*.34,-s*(.58+v*.22));c.stroke();}
    // 갓
    c.fillStyle=col;ell(c,s*.02,-s*1.58,s*.72,s*.34);c.fill();
    c.fillStyle=shade(col,.6);ell(c,s*.02,-s*1.48,s*.72,s*.13);c.fill();
    c.fillStyle="rgba(255,255,255,.88)";
    circ(c,-s*.34,-s*1.72,s*.11);c.fill();circ(c,s*.14,-s*1.84,s*.14);c.fill();circ(c,s*.46,-s*1.64,s*.09);c.fill();
    if(kind%4===1){c.fillStyle="#9dffc8";circ(c,s*.02,-s*2.0,s*.09);c.fill();
      c.strokeStyle=col;c.lineWidth=s*.05;c.beginPath();c.moveTo(s*.02,-s*1.86);c.lineTo(s*.02,-s*1.96);c.stroke();}
    if(kind%4===3){c.fillStyle=shade(col,.7);
      poly(c,[[-s*.55,-s*1.6],[-s*.85,-s*1.95],[-s*.3,-s*1.82]]);c.fill();
      poly(c,[[s*.6,-s*1.6],[s*.9,-s*1.95],[s*.35,-s*1.82]]);c.fill();}
    // 얼굴: 야광 눈+이빨
    c.fillStyle=wind?"#ff4455":"#c8ffd8";
    circ(c,s*.3,-s*1.24,s*.065);c.fill();circ(c,s*.05,-s*1.26,s*.055);c.fill();
    if(wind){c.fillStyle="rgba(255,68,85,.3)";circ(c,s*.3,-s*1.24,s*.16);c.fill();}
    c.fillStyle="#0c1a12";ell(c,s*.34,-s*1.02,s*.17,s*.1);c.fill();
    c.fillStyle="#eafff2";for(var th=0;th<4;th++)poly(c,[[s*(.22+th*.09),-s*1.08],[s*(.26+th*.09),-s*.95],[s*(.3+th*.09),-s*1.08]]),c.fill();
    // 발톱 팔
    var sw2=wind?-2.4:atk?-.1+(opts.swing||0)*1.7:-.6+Math.sin(t*.006+kind)*.14;
    c.strokeStyle=shade(col,.75);c.lineWidth=s*.16;c.beginPath();c.moveTo(s*.4,-s*1.05);
    c.lineTo(s*.4+Math.cos(sw2)*s*.46,-s*1.05+Math.sin(sw2)*s*.46);c.stroke();
    var hx2=s*.4+Math.cos(sw2)*s*.46,hy2=-s*1.05+Math.sin(sw2)*s*.46;
    c.strokeStyle="#eafff2";c.lineWidth=s*.05;
    for(var cl=-1;cl<=1;cl++){c.beginPath();c.moveTo(hx2,hy2);
      c.lineTo(hx2+Math.cos(sw2+cl*.42)*s*.3,hy2+Math.sin(sw2+cl*.42)*s*.3);c.stroke();}
  }
  c.restore();
}
function drawBoss(c,x,y,s,t,opts){
  opts=opts||{};var kind=opts.kind||0;
  c.save();
  // 오라
  var ac=accent(CHARS[CHARS.length-1],opts);
  c.fillStyle=THEME==="crescendo"?"rgba(255,190,80,.16)":"rgba(120,255,190,.15)";
  circ(c,x,y-s*1.1,s*1.55+Math.sin(t*.004)*s*.1);c.fill();
  drawMonster(c,kind,x,y,s*1.28,t,opts);
  // 왕관/뿔 + 망토 강조
  c.translate(x,y);c.scale(opts.dir||-1,1);
  c.fillStyle=THEME==="crescendo"?"#ffd700":"#d8ffe9";
  poly(c,[[-s*.34,-s*2.62],[-s*.34,-s*3.0],[-s*.12,-s*2.76],[0,-s*3.12],[s*.12,-s*2.76],[s*.34,-s*3.0],[s*.34,-s*2.62]]);c.fill();
  c.fillStyle=ac;circ(c,0,-s*2.8,s*.09);c.fill();
  c.restore();
}
function drawFX(c,kind,x,y,s,t,opts){
  opts=opts||{};var ac=accent(CHARS[0],opts),p=opts.p!=null?opts.p:(t%900)/900;
  c.save();if(opts.alpha!=null)c.globalAlpha=opts.alpha;
  if(kind==="shockwave"){c.strokeStyle=ac;c.lineWidth=Math.max(2,s*.09*(1-p));
    c.globalAlpha*=(1-p);circ(c,x,y,s*(.3+p*1.7));c.stroke();
    c.beginPath();c.ellipse(x,y,s*(.5+p*2.1),s*(.2+p*.7),0,0,6.2832);c.stroke();}
  else if(kind==="glow"){var g=c.createRadialGradient(x,y,0,x,y,s);
    g.addColorStop(0,"rgba(255,255,240,.95)");g.addColorStop(.4,ac);g.addColorStop(1,"rgba(0,0,0,0)");
    c.globalAlpha*=.75;c.fillStyle=g;circ(c,x,y,s);c.fill();}
  else if(kind==="slash"){c.strokeStyle=ac;c.lineWidth=s*.13;c.lineCap="round";
    c.globalAlpha*=(1-p*.7);c.beginPath();c.arc(x,y,s,-2.2+p*2.6,-1.1+p*2.6);c.stroke();
    c.strokeStyle="#fff";c.lineWidth=s*.05;c.beginPath();c.arc(x,y,s*.94,-2.2+p*2.6,-1.1+p*2.6);c.stroke();}
  else if(kind==="trail"){for(var i=0;i<8;i++){c.globalAlpha*=.85;c.fillStyle=ac;
      circ(c,x-i*s*.22,y+Math.sin(t*.01+i)*s*.08,s*.13*(1-i/9));c.fill();}}
  else{ // sparkle / note / spore
    for(var k=0;k<10;k++){var a=k/10*6.2832+p*2.2,d=s*(.35+p*1.15);
      var px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.8-p*s*.5;
      c.fillStyle=k%3?ac:"#ffffff";c.globalAlpha*=.95;
      if(THEME==="crescendo"&&k%3===0){c.font="bold "+(s*.5)+"px serif";c.fillText("♪",px,py);}
      else{circ(c,px,py,s*.07*(1-p*.6));c.fill();}}}
  c.restore();
}
function setOverrides(o){if(!o)return;
  if(o.palette!=null)state.palette=o.palette;
  if(o.tint!==undefined)state.tint=o.tint;
  if(o.filter!==undefined)state.filter=o.filter;}
window.GameSpritesV2={title:"크레센도 나이츠 V2",theme:THEME,chars:CHARS,emotions:EMOTIONS,
  drawPortrait:drawPortrait,drawHero:drawHero,drawMonster:drawMonster,drawBoss:drawBoss,
  drawBackground:drawBackground,drawFX:drawFX,setOverrides:setOverrides,state:state};
})();

