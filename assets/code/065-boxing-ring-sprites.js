/* 065 복싱 링 v5 에셋 — 게임 파일에서 추출. 단독 로드 시 window.GameSFX/GameSprites 등록. */
(function(){
'use strict';
var CFG={pal:['#2a1d1a','#e63946','#f1c40f','#5a463c','#b5651d'],bgm:{bpm:146,scale:'min',mel:[0,2,3,5,4,2,1,0]}};
var PAL=CFG.pal.slice();var assetOverrides={};
function rnd(a,b){return a+Math.random()*(b-a);}function pick(a){return a[(Math.random()*a.length)|0];}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}function lerp(a,b,t){return a+(b-a)*t;}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}function easeOut(t){return 1-Math.pow(1-t,3);}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.283);}
var W=390,H=800;
/* ---------- 아트 (GameSprites) ---------- */
var OPP=[
 {name:'플라이급 루키',short:'루키',skin:'#e8b08a',hair:'#241a12',glove:'#e63946',trunk:'#274690',hp:78,pow:6,spd:1.0,agg:0.42,skill:0.25,combo:1,feint:0,guard:0.12,desc:'빠른 잽으로 간을 본다'},
 {name:'밴텀급 카운터',short:'카운터',skin:'#c98a5e',hair:'#101010',glove:'#f1c40f',trunk:'#7a1f2b',hp:96,pow:7.5,spd:1.08,agg:0.5,skill:0.4,combo:2,feint:0.12,guard:0.2,desc:'헛손질을 노리는 반격형'},
 {name:'페더급 폭풍',short:'폭풍',skin:'#f0c297',hair:'#5a2d0c',glove:'#4cc9f0',trunk:'#123a5c',hp:112,pow:8.5,spd:1.18,agg:0.62,skill:0.5,combo:2,feint:0.18,guard:0.24,desc:'연타 폭풍, 위빙이 답이다'},
 {name:'라이트급 챔피언',short:'챔피언',skin:'#a96b42',hair:'#0d0d0d',glove:'#f72585',trunk:'#1d1d2b',hp:132,pow:10,spd:1.24,agg:0.68,skill:0.62,combo:3,feint:0.26,guard:0.32,desc:'벨트를 지키는 완성형'},
 {name:'웰터급 전설',short:'전설',skin:'#8a5636',hair:'#2b2b2b',glove:'#ffd94d',trunk:'#3d0c11',hp:158,pow:12,spd:1.32,agg:0.76,skill:0.74,combo:3,feint:0.34,guard:0.4,desc:'12라운드의 전설, 모든 기술'}
];
/* ===== HYPERREAL RENDER CORE — procedural textures, light, atmosphere ===== */
var GameSprites=(function(){
  var P2=Math.PI*2;
  function mk(w,h){var q=document.createElement('canvas');q.width=Math.max(1,w|0);q.height=Math.max(1,h|0);return q;}
  function cl01(v){return v<0?0:(v>1?1:v);}
  function lerp(a,b,t){return a+(b-a)*t;}
  function easeOut(t){return 1-Math.pow(1-t,3);}
  function shade(hex,amt){
    var n=parseInt(hex.slice(1),16),r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt;
    r=clamp(r,0,255);g=clamp(g,0,255);b=clamp(b,0,255);
    return '#'+((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');
  }
  function rgba(hex,a){
    var n=parseInt(hex.slice(1),16);
    return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')';
  }
  function mix(h1,h2,t){
    var a=parseInt(h1.slice(1),16),b=parseInt(h2.slice(1),16);
    var r=Math.round(lerp((a>>16)&255,(b>>16)&255,t)),g=Math.round(lerp((a>>8)&255,(b>>8)&255,t)),bl=Math.round(lerp(a&255,b&255,t));
    return '#'+((r<<16)|(g<<8)|bl).toString(16).padStart(6,'0');
  }
  /* ---- deterministic value noise (tileable) ---- */
  function hsh(x,y,s){
    var n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;
    return n-Math.floor(n);
  }
  function vn(x,y,per,s){
    var xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
    var u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
    function g(a,b){return hsh(((a%per)+per)%per,((b%per)+per)%per,s);}
    return lerp(lerp(g(xi,yi),g(xi+1,yi),u),lerp(g(xi,yi+1),g(xi+1,yi+1),u),v);
  }
  function fbm(x,y,oct,per,s){
    var sum=0,amp=0.5,f=1,norm=0;
    for(var i=0;i<oct;i++){sum+=vn(x*f,y*f,per*f,s+i*13)*amp;norm+=amp;f*=2;amp*=0.5;}
    return sum/norm;
  }
  /* ---- texture factory: grayscale tile ---- */
  function grayTex(size,freq,oct,contrast,bias,s){
    var c=mk(size,size),x=c.getContext('2d');
    var img=x.createImageData(size,size),d=img.data;
    for(var j=0;j<size;j++){
      for(var i=0;i<size;i++){
        var n=fbm(i/size*freq,j/size*freq,oct,freq,s);
        var v=cl01((n-0.5)*contrast+0.5+bias)*255;
        var p=(j*size+i)*4;d[p]=d[p+1]=d[p+2]=v;d[p+3]=255;
      }
    }
    x.putImageData(img,0,0);
    return c;
  }
  var TEX={};
  function initTex(){
    TEX.pore=grayTex(128,26,3,1.9,0,1);        // skin micro-relief
    TEX.mottle=grayTex(128,7,4,1.5,0,7);       // skin blotch / subdermal
    TEX.leather=grayTex(128,15,4,1.7,-0.02,21);// glove leather grain
    TEX.satin=grayTex(128,4,3,1.1,0,33);       // trunk fabric
    TEX.weave=grayTex(64,18,2,2.2,0,41);       // canvas weave
    TEX.grain=grayTex(128,44,1,2.4,0,55);      // film grain
    TEX.haze=grayTex(128,3,3,1.2,0,67);        // volumetric haze
    // stitch / weave line overlay for the mat
    var wv=mk(64,64),wc=wv.getContext('2d');
    wc.fillStyle='#808080';wc.fillRect(0,0,64,64);
    wc.strokeStyle='rgba(255,255,255,.30)';wc.lineWidth=1;
    for(var i=0;i<64;i+=3){wc.beginPath();wc.moveTo(i,0);wc.lineTo(i,64);wc.stroke();}
    wc.strokeStyle='rgba(0,0,0,.26)';
    for(var j=0;j<64;j+=3){wc.beginPath();wc.moveTo(0,j);wc.lineTo(64,j);wc.stroke();}
    TEX.cloth=wv;
  }
  var patCache={};
  function pat(c,key,tex){
    if(!patCache[key])patCache[key]=c.createPattern(tex,'repeat');
    return patCache[key];
  }
  function patFill(c,key,tex,x,y,w,h,scale,alpha,comp){
    var p=pat(c,key,tex);
    c.save();
    if(comp)c.globalCompositeOperation=comp;
    if(alpha!==undefined)c.globalAlpha=alpha;
    c.translate(x,y);
    var sc=scale||1;
    c.scale(sc,sc);
    c.fillStyle=p;
    c.fillRect(0,0,w/sc+1,h/sc+1);
    c.restore();
  }
  /* ---- smooth path through points ---- */
  function smoothPath(c,pts,close){
    c.beginPath();
    c.moveTo(pts[0][0],pts[0][1]);
    for(var i=1;i<pts.length-1;i++){
      var mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;
      c.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);
    }
    var L=pts.length;
    c.quadraticCurveTo(pts[L-2][0],pts[L-2][1],pts[L-1][0],pts[L-1][1]);
    if(close!==false)c.closePath();
  }
  function softEll(c,x,y,rx,ry,alpha,inner,outer){
    if(rx<=0||ry<=0)return;
    c.save();c.translate(x,y);c.scale(1,ry/rx);
    var g=c.createRadialGradient(0,0,rx*0.05,0,0,rx);
    g.addColorStop(0,'rgba('+(inner||'8,10,20')+','+alpha+')');
    g.addColorStop(0.62,'rgba('+(inner||'8,10,20')+','+(alpha*0.55)+')');
    g.addColorStop(1,'rgba('+(outer||inner||'8,10,20')+',0)');
    c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,P2);c.fill();c.restore();
  }
  /* ---- crowd layer, prerendered soft (bokeh) ---- */
  var crowdLayer=null,crowdW=0,crowdH=0;
  function buildCrowd(w,h){
    var sc=0.42;
    var cw=Math.round(w*sc),ch=Math.round(h*sc);
    var c=mk(cw,ch),x=c.getContext('2d');
    var g=x.createLinearGradient(0,0,0,ch);
    g.addColorStop(0,'#030308');g.addColorStop(0.30,'#07060e');g.addColorStop(0.70,'#100a16');g.addColorStop(1,'#160d18');
    x.fillStyle=g;x.fillRect(0,0,cw,ch);
    // tiered stands: soft horizontal steps
    for(var t=0;t<5;t++){
      var yy=ch*(0.20+t*0.16);
      x.fillStyle='rgba(0,0,0,0.34)';x.fillRect(0,yy,cw,2.4);
      x.fillStyle='rgba(130,140,175,0.035)';x.fillRect(0,yy+2.4,cw,1.2);
    }
    // spectators with heavy jitter so no grid forms
    var rows=17;
    for(var r=0;r<rows;r++){
      var depth=r/(rows-1);
      var yy=ch*(0.10+0.86*Math.pow(depth,1.15))+ (Math.random()-0.5)*2;
      var n=Math.round(cw/(5.2+depth*4.4));
      for(var i=0;i<n;i++){
        var px=(i+Math.random()*0.9)*(cw/n)+(Math.random()-0.5)*3.4;
        var py=yy+(Math.random()-0.5)*3.2;
        var rr2=(0.9+depth*2.3)*(0.75+Math.random()*0.7);
        var warm=0.05+depth*0.5;
        var tone=0.35+Math.random()*0.85;
        var R=(lerp(26,88,warm)*tone)|0,G2=(lerp(28,64,warm)*tone)|0,B2=(lerp(40,66,warm)*tone)|0;
        x.fillStyle='rgba('+R+','+G2+','+B2+','+(0.5+Math.random()*0.5)+')';
        // shoulders
        x.beginPath();x.ellipse(px,py+rr2*1.55,rr2*(1.7+Math.random()*0.5),rr2*1.1,0,Math.PI,0);x.fill();
        // head
        x.beginPath();x.arc(px,py,rr2,0,6.283);x.fill();
        // raised arms now and then
        if(Math.random()<0.10){
          x.strokeStyle=x.fillStyle;x.lineWidth=rr2*0.55;
          x.beginPath();x.moveTo(px-rr2*1.1,py+rr2*1.2);x.lineTo(px-rr2*1.4,py-rr2*0.6);x.stroke();
          x.beginPath();x.moveTo(px+rr2*1.1,py+rr2*1.2);x.lineTo(px+rr2*1.4,py-rr2*0.6);x.stroke();
        }
        // rim light from the ring below
        if(depth>0.25&&Math.random()<0.62){
          x.fillStyle='rgba(255,206,158,'+(0.05+depth*0.20)+')';
          x.beginPath();x.arc(px,py-rr2*0.5,rr2*0.9,Math.PI*1.08,Math.PI*1.92);x.fill();
        }
        // phone screens
        if(Math.random()<0.014){
          x.fillStyle='rgba(170,215,255,'+(0.25+depth*0.45)+')';
          x.fillRect(px-0.9,py-1.2,1.8,2.6);
        }
      }
    }
    // depth haze
    var hz=x.createLinearGradient(0,0,0,ch);
    hz.addColorStop(0,'rgba(52,44,78,0.50)');
    hz.addColorStop(0.40,'rgba(40,30,52,0.26)');
    hz.addColorStop(1,'rgba(16,10,16,0)');
    x.fillStyle=hz;x.fillRect(0,0,cw,ch);
    var full=mk(w,h),f=full.getContext('2d');
    f.imageSmoothingEnabled=true;
    f.drawImage(c,0,0,cw,ch,0,0,w,h);
    f.globalAlpha=0.6;f.drawImage(c,0,0,cw,ch,0,0,w,h);
    f.globalAlpha=1;
    crowdLayer=full;crowdW=w;crowdH=h;
  }
  /* ---- atmosphere particles (dust motes in the light beams) ---- */
  var motes=[];
  for(var mi=0;mi<70;mi++)motes.push({x:Math.random(),y:Math.random(),r:0.4+Math.random()*1.5,ph:Math.random()*6.28,sp:0.15+Math.random()*0.5});
  var flashes=[];
  /* ================= BACKGROUND ================= */
  function bg(c,t,excite,stage){
    if(!crowdLayer)buildCrowd(W,300);
    // ceiling + deep arena base
    var g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#050409');g.addColorStop(0.30,'#0a0812');g.addColorStop(0.62,'#150e1c');g.addColorStop(1,'#0a0610');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    // crowd with slow parallax sway
    var sw=Math.sin(t*0.22)*4,sv=Math.sin(t*0.31)*1.6;
    c.save();c.globalAlpha=0.95;
    c.drawImage(crowdLayer,-6+sw,-4+sv,W+12,304);
    c.restore();
    // crowd bounce on excitement
    if(excite>0.35){
      c.save();c.globalAlpha=0.14*(excite-0.35);
      c.drawImage(crowdLayer,-6+sw,-4+sv-2*Math.sin(t*7),W+12,304);c.restore();
    }
    // camera flashes in the stands
    if(Math.random()<0.010+excite*0.055)flashes.push({x:rnd(10,W-10),y:rnd(56,250),t:0,s:rnd(0.7,1.5)});
    for(var j=flashes.length-1;j>=0;j--){
      var f=flashes[j];f.t+=0.055;if(f.t>1){flashes.splice(j,1);continue;}
      var a=(1-f.t);a*=a;
      var rr2=(3+f.t*13)*f.s;
      var fg=c.createRadialGradient(f.x,f.y,0,f.x,f.y,rr2);
      fg.addColorStop(0,'rgba(255,255,255,'+(0.95*a)+')');
      fg.addColorStop(0.35,'rgba(200,225,255,'+(0.35*a)+')');
      fg.addColorStop(1,'rgba(160,190,255,0)');
      c.save();c.globalCompositeOperation='lighter';c.fillStyle=fg;
      c.beginPath();c.arc(f.x,f.y,rr2,0,6.283);c.fill();
      // anamorphic streak
      c.globalAlpha=a*0.5;
      var lg2=c.createLinearGradient(f.x-rr2*3,0,f.x+rr2*3,0);
      lg2.addColorStop(0,'rgba(180,210,255,0)');lg2.addColorStop(0.5,'rgba(230,240,255,'+a+')');lg2.addColorStop(1,'rgba(180,210,255,0)');
      c.fillStyle=lg2;c.fillRect(f.x-rr2*3,f.y-0.8,rr2*6,1.6);
      c.restore();
    }
    // arena floor band between the stands and the ring (out of focus)
    var fb=c.createLinearGradient(0,268,0,360);
    fb.addColorStop(0,'rgba(8,6,12,0)');fb.addColorStop(0.45,'rgba(10,8,16,0.86)');fb.addColorStop(1,'rgba(14,9,14,0.96)');
    c.fillStyle=fb;c.fillRect(0,268,W,96);
    // hanging truss + fixtures
    c.save();
    c.fillStyle='#14121a';c.fillRect(0,0,W,7);
    c.fillStyle='rgba(255,255,255,.05)';c.fillRect(0,6,W,1);
    for(var k=0;k<4;k++){
      var lx=30+k*110;
      c.fillStyle='#0e0c14';c.fillRect(lx-7,4,14,9);
      c.fillStyle='#1c1a24';rr(c,lx-8,10,16,7,2);c.fill();
      c.fillStyle='rgba(255,240,205,.85)';c.beginPath();c.ellipse(lx,17,5.5,2,0,0,6.283);c.fill();
    }
    c.restore();
    // LED scoreboard, glowing
    c.save();
    var bx=88,by=8,bw=214,bh=30;
    var sg=c.createLinearGradient(bx,by,bx,by+bh);
    sg.addColorStop(0,'rgba(10,8,16,.96)');sg.addColorStop(1,'rgba(4,4,8,.96)');
    c.fillStyle=sg;rr(c,bx,by,bw,bh,7);c.fill();
    c.strokeStyle='rgba(241,196,15,.35)';c.lineWidth=1;rr(c,bx,by,bw,bh,7);c.stroke();
    c.textAlign='center';c.textBaseline='middle';
    c.font='900 13px "Noto Sans KR",sans-serif';
    c.save();c.shadowColor='rgba(255,196,40,.9)';c.shadowBlur=9;
    c.fillStyle='#ffd94d';c.fillText('★ POINT ARENA ★',W/2,by+bh/2+1);c.restore();
    // scanlines over the board
    c.globalAlpha=0.10;c.fillStyle='#000';
    for(var sy=by+1;sy<by+bh;sy+=2)c.fillRect(bx+1,sy,bw-2,1);
    c.globalAlpha=1;c.restore();
    // overhead spotlights (volumetric cones)
    c.save();c.globalCompositeOperation='lighter';
    var beams=[[74,318,0.22],[196,300,0.14],[318,86,0.22]];
    for(var b2=0;b2<beams.length;b2++){
      var s=beams[b2];
      var sway=Math.sin(t*0.55+b2*2.1)*14;
      var bx2=s[0],ex=s[1]+sway;
      var lg=c.createLinearGradient(bx2,0,ex,600);
      lg.addColorStop(0,'rgba(255,238,200,'+(s[2]*1.15)+')');
      lg.addColorStop(0.45,'rgba(255,232,190,'+(s[2]*0.42)+')');
      lg.addColorStop(1,'rgba(255,226,180,0)');
      c.fillStyle=lg;
      c.beginPath();c.moveTo(bx2-10,0);c.lineTo(bx2+10,0);
      c.lineTo(ex+120,600);c.lineTo(ex-120,600);c.closePath();c.fill();
      // hot core
      var core=c.createLinearGradient(bx2,0,ex,520);
      core.addColorStop(0,'rgba(255,248,225,'+(s[2]*0.5)+')');
      core.addColorStop(1,'rgba(255,240,210,0)');
      c.fillStyle=core;
      c.beginPath();c.moveTo(bx2-3.5,0);c.lineTo(bx2+3.5,0);c.lineTo(ex+30,520);c.lineTo(ex-30,520);c.closePath();c.fill();
    }
    c.restore();
    // dust motes drifting through the light
    c.save();c.globalCompositeOperation='lighter';
    for(var m=0;m<motes.length;m++){
      var mo=motes[m];
      var mx=mo.x*W+Math.sin(t*mo.sp+mo.ph)*9;
      var my=(mo.y*300+t*mo.sp*7)%300+18;
      var al=0.05+0.16*(0.5+0.5*Math.sin(t*1.7+mo.ph));
      c.fillStyle='rgba(255,238,205,'+al+')';
      c.beginPath();c.arc(mx,my,mo.r,0,6.283);c.fill();
    }
    c.restore();
    // warm haze pooling over the ring
    var rg=c.createRadialGradient(W/2,430,20,W/2,430,330);
    rg.addColorStop(0,'rgba(255,226,178,0.17)');
    rg.addColorStop(0.55,'rgba(255,208,160,0.06)');
    rg.addColorStop(1,'rgba(255,200,150,0)');
    c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg;c.fillRect(0,120,W,470);c.restore();
  }

  /* ================= RING ================= */
  var matCanvas=null,MAT={x:-8,y:448,w:406,h:260};
  function buildMat(){
    var c=mk(MAT.w,MAT.h),x=c.getContext('2d');
    x.translate(-MAT.x,-MAT.y);
    // --- base canvas sheet in perspective ---
    var poly=[[18,452],[372,452],[398,700],[-8,700]];
    function polyPath(cc){cc.beginPath();cc.moveTo(poly[0][0],poly[0][1]);for(var i=1;i<4;i++)cc.lineTo(poly[i][0],poly[i][1]);cc.closePath();}
    x.save();polyPath(x);x.clip();
    var g=x.createLinearGradient(0,448,0,700);
    g.addColorStop(0,'#5c6784');g.addColorStop(0.18,'#6d7896');g.addColorStop(0.55,'#7d88a6');g.addColorStop(1,'#5a6580');
    x.fillStyle=g;x.fillRect(MAT.x,MAT.y,MAT.w,MAT.h);
    // weave: fine canvas texture, compressed toward the back for perspective
    x.save();
    x.globalCompositeOperation='overlay';x.globalAlpha=0.16;
    x.translate(0,452);x.scale(1,0.42);x.translate(0,-452);
    x.fillStyle=pat(x,'weave',TEX.cloth);x.fillRect(MAT.x,452,MAT.w,600);
    x.restore();
    x.globalCompositeOperation='overlay';x.globalAlpha=0.07;
    x.fillStyle=pat(x,'weave2',TEX.weave);x.fillRect(MAT.x,MAT.y,MAT.w,MAT.h);
    x.globalCompositeOperation='source-over';x.globalAlpha=1;
    // tape seams across the mat
    x.strokeStyle='rgba(240,238,230,0.22)';x.lineWidth=2.6;
    x.beginPath();x.moveTo(60,452);x.lineTo(52,700);x.stroke();
    x.beginPath();x.moveTo(330,452);x.lineTo(340,700);x.stroke();
    // printed logo, worn
    x.save();x.globalAlpha=0.16;
    x.translate(W/2,588);x.scale(1,0.40);
    x.textAlign='center';x.textBaseline='middle';
    x.font='900 60px "Noto Sans KR",sans-serif';
    x.fillStyle='#1b2547';x.fillText('POINT',0,0);
    x.restore();
    x.save();x.globalAlpha=0.13;
    x.translate(W/2,556);x.scale(1,0.42);
    x.textAlign='center';x.font='800 22px "Noto Sans KR",sans-serif';
    x.fillStyle='#1b2547';x.fillText('B O X I N G   C L U B',0,0);
    x.restore();
    // centre circle + cross lines
    x.save();x.globalAlpha=0.14;x.strokeStyle='#2c3a5e';x.lineWidth=2;
    x.beginPath();x.ellipse(W/2,584,120,30,0,0,P2);x.stroke();x.restore();
    // scuffs, stains, sweat patches
    for(var i=0;i<170;i++){
      var sx=rnd(MAT.x,MAT.x+MAT.w),sy=rnd(455,700);
      var r=rnd(1.2,9),a=rnd(0.02,0.10);
      x.fillStyle='rgba('+(i%3?'70,78,96':'120,126,140')+','+a+')';
      x.beginPath();x.ellipse(sx,sy,r,r*rnd(0.3,0.7),rnd(0,3),0,6.283);x.fill();
    }
    // faint dried-sweat stains
    for(var s2=0;s2<9;s2++){
      var px=rnd(60,330),py=rnd(500,690);
      var rg=x.createRadialGradient(px,py,2,px,py,rnd(18,44));
      rg.addColorStop(0,'rgba(96,102,118,0.10)');rg.addColorStop(1,'rgba(96,102,118,0)');
      x.fillStyle=rg;x.beginPath();x.arc(px,py,50,0,6.283);x.fill();
    }
    // light falloff: bright pool centre, darker at the apron edges
    var lg=x.createRadialGradient(W/2,540,40,W/2,600,300);
    lg.addColorStop(0,'rgba(255,244,214,0.16)');
    lg.addColorStop(0.42,'rgba(255,240,205,0.04)');
    lg.addColorStop(1,'rgba(6,8,18,0.62)');
    x.fillStyle=lg;x.fillRect(MAT.x,MAT.y,MAT.w,MAT.h);
    // hot pool of light where the fighters stand
    var lp=x.createRadialGradient(W/2,560,20,W/2,566,190);
    lp.addColorStop(0,'rgba(255,240,206,0.22)');
    lp.addColorStop(0.45,'rgba(255,236,200,0.09)');
    lp.addColorStop(1,'rgba(255,230,190,0)');
    x.save();x.globalCompositeOperation='lighter';x.fillStyle=lp;x.fillRect(MAT.x,MAT.y,MAT.w,MAT.h);x.restore();
    // front edge shadow from the ropes
    var eg=x.createLinearGradient(0,640,0,700);
    eg.addColorStop(0,'rgba(10,12,26,0)');eg.addColorStop(1,'rgba(10,12,26,0.34)');
    x.fillStyle=eg;x.fillRect(MAT.x,640,MAT.w,60);
    // corner falloff: the mat darkens away from the light pool
    var cf=x.createRadialGradient(W/2,570,120,W/2,580,320);
    cf.addColorStop(0,'rgba(6,8,18,0)');cf.addColorStop(1,'rgba(6,8,18,0.55)');
    x.fillStyle=cf;x.fillRect(MAT.x,MAT.y,MAT.w,MAT.h);
    x.restore();
    matCanvas=c;
  }
  /* rope helper: braided cord along a quadratic */
  function rope(c,p0,pc,p1,wid,col,t,shadeTop){
    var N=26,i;
    function pt(u){var a=(1-u)*(1-u),b=2*(1-u)*u,cc=u*u;
      return [a*p0[0]+b*pc[0]+cc*p1[0], a*p0[1]+b*pc[1]+cc*p1[1]];}
    // drop shadow on the canvas below the rope
    c.save();c.globalAlpha=0.30;c.strokeStyle='rgba(8,10,22,1)';c.lineWidth=wid*1.1;
    c.beginPath();c.moveTo(p0[0]+2,p0[1]+wid*1.5);
    c.quadraticCurveTo(pc[0]+2,pc[1]+wid*1.5,p1[0]+2,p1[1]+wid*1.5);c.stroke();c.restore();
    // body: dark base
    c.lineCap='round';
    c.strokeStyle=shade(col,-52);c.lineWidth=wid;
    c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo(pc[0],pc[1],p1[0],p1[1]);c.stroke();
    // core colour
    var lg=c.createLinearGradient(0,p0[1]-wid,0,p0[1]+wid);
    lg.addColorStop(0,shade(col,26));lg.addColorStop(0.42,col);lg.addColorStop(1,shade(col,-40));
    c.strokeStyle=lg;c.lineWidth=wid*0.86;
    c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo(pc[0],pc[1],p1[0],p1[1]);c.stroke();
    // twist strands: short diagonal strokes along the cord
    for(i=0;i<N;i++){
      var u0=i/N,u1=(i+0.62)/N;
      var A=pt(u0),B=pt(u1);
      var dx=B[0]-A[0],dy=B[1]-A[1],len=Math.hypot(dx,dy)||1;
      var nx=-dy/len,ny=dx/len;
      c.strokeStyle=(i%2)?'rgba(0,0,0,0.16)':'rgba(255,255,255,0.13)';
      c.lineWidth=wid*0.55;
      c.beginPath();
      c.moveTo(A[0]+nx*wid*0.30,A[1]+ny*wid*0.30);
      c.lineTo(B[0]-nx*wid*0.30,B[1]-ny*wid*0.30);
      c.stroke();
    }
    // specular highlight along the top edge
    c.save();c.globalCompositeOperation='lighter';
    for(i=0;i<N;i++){
      var u=(i+0.5)/N,P=pt(u);
      var a=Math.sin(u*Math.PI);
      c.fillStyle='rgba(255,255,255,'+(0.16*a*shadeTop)+')';
      c.beginPath();c.ellipse(P[0],P[1]-wid*0.30,wid*0.42,wid*0.17,0,0,6.283);c.fill();
    }
    c.restore();
  }
  function ring(c,camX,tilt){
    if(!matCanvas)buildMat();
    c.save();c.translate(W/2+camX,0);c.rotate(tilt||0);c.translate(-W/2,0);
    c.drawImage(matCanvas,MAT.x,MAT.y);
    // apron: vinyl skirt with fold highlights
    var ap=c.createLinearGradient(0,700,0,742);
    ap.addColorStop(0,'#6e1220');ap.addColorStop(0.35,'#4e0a15');ap.addColorStop(1,'#24050a');
    c.fillStyle=ap;c.beginPath();c.moveTo(-8,700);c.lineTo(398,700);c.lineTo(398,744);c.lineTo(-8,744);c.closePath();c.fill();
    // skirt folds
    for(var f=0;f<9;f++){
      var fx=-8+f*46+8;
      var fg=c.createLinearGradient(fx,0,fx+40,0);
      fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(0.45,'rgba(0,0,0,0.28)');fg.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=fg;c.fillRect(fx,700,40,44);
    }
    // gold lettering band
    c.save();c.textAlign='center';c.textBaseline='middle';
    c.font='900 15px "Noto Sans KR",sans-serif';
    c.fillStyle='rgba(255,215,90,0.92)';
    c.save();c.shadowColor='rgba(255,180,40,0.6)';c.shadowBlur=8;
    c.fillText('P O I N T   B O X I N G',W/2,722);c.restore();c.restore();
    // top edge lip highlight
    c.fillStyle='rgba(255,255,255,0.12)';c.fillRect(-8,699,406,1.6);
    // --- back ropes ---
    var ropeCols=['#d61f2c','#e9e9f2','#1f5fbe'];
    for(var i=0;i<3;i++){
      var y=356+i*34;
      rope(c,[24,y],[W/2,y+11],[366,y],7.2,ropeCols[i],0,1);
    }
    // corner posts + leather pads
    [[24,'#c8232f','#8e121c'],[366,'#1f5fbe','#123a7a']].forEach(function(p,pi){
      var px=p[0];
      // metal post
      var mg=c.createLinearGradient(px-5,0,px+5,0);
      mg.addColorStop(0,'#1a1a22');mg.addColorStop(0.4,'#6a6a78');mg.addColorStop(0.62,'#3a3a46');mg.addColorStop(1,'#12121a');
      c.fillStyle=mg;c.fillRect(px-4.5,330,9,150);
      // pad
      var pg=c.createLinearGradient(px-12,0,px+12,0);
      pg.addColorStop(0,shade(p[1],-46));pg.addColorStop(0.3,shade(p[1],34));pg.addColorStop(0.55,p[1]);pg.addColorStop(1,shade(p[2],-30));
      c.fillStyle=pg;rr(c,px-11.5,332,23,78,8);c.fill();
      // pad sheen + stitching
      c.fillStyle='rgba(255,255,255,0.16)';rr(c,px-9,336,6,70,4);c.fill();
      c.strokeStyle='rgba(0,0,0,0.35)';c.lineWidth=1;
      c.beginPath();c.moveTo(px+7,340);c.lineTo(px+7,404);c.stroke();
      // turnbuckle
      var tg=c.createRadialGradient(px-2,412,1,px,414,7);
      tg.addColorStop(0,'#d8d8e2');tg.addColorStop(1,'#4a4a58');
      c.fillStyle=tg;c.beginPath();c.arc(px,414,6.4,0,6.283);c.fill();
    });
    c.restore();
  }
  function frontRopes(c,camX,tilt){
    c.save();c.translate(W/2+camX,0);c.rotate(tilt||0);c.translate(-W/2,0);
    var cols=['#d61f2c','#e9e9f2','#1f5fbe'];
    for(var i=0;i<3;i++){
      var y=648+i*30;
      rope(c,[-16,y],[W/2,y+14],[406,y],9.4,cols[i],0,1);
    }
    c.restore();
  }

  /* ---- per-figure lighting buffer (light wrap + falloff) ---- */
  var FB=null,FBC=null,FSS=1.45;
  function figBegin(c,x0,y0,w,h){
    if(!c.getTransform)return null;
    var m=c.getTransform();
    var sw=Math.ceil(w*m.a*FSS)+2, sh=Math.ceil(h*m.d*FSS)+2;
    if(sw<1||sh<1||sw>2400||sh>3000)return null;
    if(!FB){FB=mk(sw,sh);FBC=FB.getContext('2d');}
    else if(FB.width<sw||FB.height<sh){FB.width=Math.max(FB.width,sw);FB.height=Math.max(FB.height,sh);}
    FBC.setTransform(1,0,0,1,0,0);
    FBC.clearRect(0,0,FB.width,FB.height);
    FBC.setTransform(m.a*FSS,0,0,m.d*FSS,0,0);
    FBC.translate(-x0,-y0);
    return FBC;
  }
  function figEnd(c,x0,y0,w,h,topY,botY){
    if(!FBC)return;
    var m=c.getTransform();
    FBC.save();
    FBC.setTransform(m.a*FSS,0,0,m.d*FSS,0,0);
    FBC.translate(-x0,-y0);
    var g=FBC.createLinearGradient(0,topY,0,botY);
    g.addColorStop(0,'rgba(255,248,232,0.13)');
    g.addColorStop(0.34,'rgba(255,246,230,0.03)');
    g.addColorStop(0.60,'rgba(20,24,40,0.13)');
    g.addColorStop(1,'rgba(10,12,26,0.40)');
    FBC.globalCompositeOperation='source-atop';
    FBC.fillStyle=g;FBC.fillRect(x0,y0,w,h);
    FBC.restore();
    c.save();
    c.setTransform(1,0,0,1,0,0);
    c.drawImage(FB,0,0,FB.width,FB.height,x0*m.a,y0*m.d,w*m.a,h*m.d);
    c.restore();
  }
  /* ---- tapered limb with directional shading ---- */
  function tapered(c,pts,widths){
    var L=[],R=[],i;
    for(i=0;i<pts.length;i++){
      var p=pts[i];
      var a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
      var dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
      var nx=-dy/len,ny=dx/len,w=widths[i]/2;
      L.push([p[0]+nx*w,p[1]+ny*w]);R.push([p[0]-nx*w,p[1]-ny*w]);
    }
    c.beginPath();
    c.moveTo(L[0][0],L[0][1]);
    for(i=1;i<L.length-1;i++){
      c.quadraticCurveTo(L[i][0],L[i][1],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);
    }
    c.quadraticCurveTo(L[i][0],L[i][1],L[i][0],L[i][1]);
    // round the far cap
    var n=pts.length-1;
    var mx=(L[n][0]+R[n][0])/2,my=(L[n][1]+R[n][1])/2;
    c.quadraticCurveTo(L[n][0],L[n][1],mx,my);
    c.lineTo(R[n][0],R[n][1]);
    for(i=n;i>0;i--){
      c.quadraticCurveTo(R[i][0],R[i][1],(R[i][0]+R[i-1][0])/2,(R[i][1]+R[i-1][1])/2);
    }
    c.quadraticCurveTo(R[0][0],R[0][1],L[0][0],L[0][1]);
    c.closePath();
  }
  function limb(c,pts,widths,skin,lit,spec){
    var a=pts[0],b=pts[pts.length-1];
    var dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
    var nx=-dy/len,ny=dx/len;
    var wmax=Math.max.apply(null,widths);
    var g=c.createLinearGradient(a[0]-nx*wmax*0.9,a[1]-ny*wmax*0.9,a[0]+nx*wmax*0.9,a[1]+ny*wmax*0.9);
    g.addColorStop(0,shade(skin,lit?34:-34));
    g.addColorStop(0.34,shade(skin,lit?10:-8));
    g.addColorStop(0.68,skin);
    g.addColorStop(1,shade(skin,-46));
    tapered(c,pts,widths);c.fillStyle=g;c.fill();
    // specular streak on the lit side
    if(spec!==false){
      c.save();c.globalCompositeOperation='lighter';
      c.strokeStyle='rgba(255,240,225,0.13)';c.lineWidth=wmax*0.17;c.lineCap='round';
      c.beginPath();
      var off=wmax*0.24;
      c.moveTo(a[0]-nx*off,a[1]-ny*off);
      for(var i=1;i<pts.length-1;i++){
        var p=pts[i];
        c.quadraticCurveTo(p[0]-nx*off,p[1]-ny*off,(p[0]+pts[i+1][0])/2-nx*off,(p[1]+pts[i+1][1])/2-ny*off);
      }
      c.lineTo(b[0]-nx*off,b[1]-ny*off);
      c.stroke();c.restore();
    }
    return {nx:nx,ny:ny};
  }
  /* ================= GLOVE ================= */
  function glove(c,x,y,r,color,ang,thumbSide,det){
    var s=thumbSide||1,d=det===undefined?1:det;
    c.save();c.translate(x,y);c.rotate(ang||0);
    var R=r;
    // ambient shadow under the glove
    softEll(c,R*0.16,R*0.30,R*1.25,R*1.0,0.26);
    // ---- wrist cuff ----
    var cw=R*0.74,ch=R*1.06;
    c.save();c.translate(-R*0.74,R*0.06);c.rotate(-0.10*s);
    var cg=c.createLinearGradient(0,-ch/2,0,ch/2);
    cg.addColorStop(0,'#fbf8f0');cg.addColorStop(0.45,'#e8e2d4');cg.addColorStop(1,'#b9b1a0');
    c.fillStyle=cg;rr(c,-cw*0.5,-ch*0.5,cw,ch,R*0.16);c.fill();
    // cuff laces
    if(d){
      c.strokeStyle='rgba(70,58,46,0.30)';c.lineWidth=Math.max(0.6,R*0.026);
      for(var l=0;l<3;l++){
        var ly=-ch*0.26+l*ch*0.26;
        c.beginPath();c.moveTo(-cw*0.26,ly);c.lineTo(cw*0.16,ly+ch*0.09);c.stroke();
        c.beginPath();c.moveTo(cw*0.16,ly);c.lineTo(-cw*0.26,ly+ch*0.09);c.stroke();
      }
      c.strokeStyle='rgba(255,255,255,0.35)';c.lineWidth=Math.max(0.7,R*0.035);
      c.beginPath();c.moveTo(-cw*0.46,-ch*0.42);c.lineTo(-cw*0.46,ch*0.42);c.stroke();
    }
    c.restore();
    // ---- main mitt ----
    var pts=[[-0.62,-0.70],[0.02,-0.94],[0.66,-0.70],[0.96,-0.16],[0.90,0.40],[0.36,0.84],[-0.32,0.80],[-0.66,0.32]];
    var P=pts.map(function(p){return [p[0]*R,p[1]*R];});
    smoothPath(c,P,true);
    var mg=c.createRadialGradient(-R*0.40,-R*0.50,R*0.10,0,0,R*1.35);
    mg.addColorStop(0,shade(color,58));
    mg.addColorStop(0.30,shade(color,20));
    mg.addColorStop(0.66,color);
    mg.addColorStop(1,shade(color,-58));
    c.fillStyle=mg;c.fill();
    // leather grain inside the mitt
    c.save();smoothPath(c,P,true);c.clip();
    patFill(c,'leather',TEX.leather,-R*1.2,-R*1.2,R*2.4,R*2.4,R/46,0.20,'overlay');
    c.restore();
    // knuckle plane (slightly flattened, brighter)
    c.save();smoothPath(c,P,true);c.clip();
    var kg=c.createLinearGradient(R*0.1,-R*0.6,R*0.9,R*0.5);
    kg.addColorStop(0,'rgba(255,255,255,0.16)');kg.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=kg;c.fillRect(-R,R,R*2,R*2);
    // creases
    c.strokeStyle='rgba(0,0,0,0.20)';c.lineWidth=Math.max(1,R*0.055);
    c.beginPath();c.moveTo(-R*0.34,-R*0.62);c.quadraticCurveTo(-R*0.10,-R*0.10,-R*0.30,R*0.40);c.stroke();
    c.strokeStyle='rgba(0,0,0,0.13)';
    c.beginPath();c.moveTo(R*0.18,-R*0.80);c.quadraticCurveTo(R*0.34,-R*0.30,R*0.16,R*0.18);c.stroke();
    // seam + stitches
    if(d){
      c.strokeStyle='rgba(0,0,0,0.30)';c.lineWidth=Math.max(0.9,R*0.045);
      c.beginPath();c.moveTo(R*0.10,-R*0.90);c.quadraticCurveTo(R*0.52,-R*0.20,R*0.30,R*0.78);c.stroke();
      c.strokeStyle='rgba(255,255,255,0.20)';c.lineWidth=Math.max(0.7,R*0.03);
      for(var st=0;st<7;st++){
        var u=st/6;
        var sx=R*(0.10+0.42*Math.sin(u*Math.PI*0.9)),sy=R*(-0.90+1.68*u);
        c.beginPath();c.moveTo(sx-R*0.07,sy);c.lineTo(sx+R*0.07,sy-R*0.04);c.stroke();
      }
    }
    c.restore();
    // ---- thumb ----
    c.save();
    c.translate(R*0.16*s,R*0.70);c.rotate(0.35*s);
    var tg=c.createRadialGradient(-R*0.12,-R*0.16,R*0.04,0,0,R*0.52);
    tg.addColorStop(0,shade(color,30));tg.addColorStop(0.6,color);tg.addColorStop(1,shade(color,-52));
    c.fillStyle=tg;ell(c,0,0,R*0.40,R*0.30);c.fill();
    c.restore();
    // occlusion between thumb and mitt
    c.save();smoothPath(c,P,true);c.clip();
    var og=c.createRadialGradient(R*0.20*s,R*0.74,R*0.02,R*0.20*s,R*0.74,R*0.42);
    og.addColorStop(0,'rgba(0,0,0,0.34)');og.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=og;c.fillRect(-R,R,R*2,R*2);c.restore();
    // ---- specular: key light from upper-left, rim from lower-right ----
    c.save();c.globalCompositeOperation='lighter';
    var sg=c.createRadialGradient(-R*0.34,-R*0.52,R*0.02,-R*0.30,-R*0.46,R*0.66);
    sg.addColorStop(0,'rgba(255,252,244,0.62)');
    sg.addColorStop(0.30,'rgba(255,250,240,0.26)');
    sg.addColorStop(1,'rgba(255,245,235,0)');
    c.fillStyle=sg;smoothPath(c,P,true);c.fill();
    // tight hotspot
    var hs=c.createRadialGradient(-R*0.40,-R*0.58,R*0.01,-R*0.40,-R*0.58,R*0.24);
    hs.addColorStop(0,'rgba(255,255,255,0.70)');hs.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=hs;smoothPath(c,P,true);c.fill();
    // rim light (cool, from the far corner)
    c.strokeStyle='rgba(150,200,255,0.30)';c.lineWidth=R*0.10;
    c.beginPath();c.moveTo(R*0.72,R*0.42);c.quadraticCurveTo(R*0.95,R*0.05,R*0.80,-R*0.40);c.stroke();
    c.restore();
    c.restore();
  }

  /* ================= HEAD (profile) ================= */
  function headProfile(c,hx,hy,u,o){
    var k=u*0.94;                              // head ≈ 1/7.4 of the figure
    var skin=o.skin,hair=o.hair,hurt=o.hurt||0,ko=o.ko||0,bruise=o.bruise||0;
    function P(a,b){return [hx+a*k,hy+b*k];}
    // --- silhouette ---
    c.beginPath();
    c.moveTo(hx,hy-13*k);
    c.quadraticCurveTo(hx+6.5*k,hy-14.2*k,hx+9.5*k,hy-11.4*k);   // forehead top
    c.quadraticCurveTo(hx+13*k,hy-9.6*k,hx+12.4*k,hy-7.8*k);     // forehead
    c.quadraticCurveTo(hx+11.1*k,hy-6.4*k,hx+11.6*k,hy-4.4*k);   // brow ridge
    c.quadraticCurveTo(hx+12.1*k,hy-3.1*k,hx+12.5*k,hy-2*k);     // bridge dip
    c.quadraticCurveTo(hx+14*k,hy-0.6*k,hx+16.1*k,hy+1.3*k);     // nose ridge to tip
    c.lineTo(hx+15.4*k,hy+2.3*k);                                // columella
    c.quadraticCurveTo(hx+15.2*k,hy+3.1*k,hx+14.6*k,hy+3.5*k);   // philtrum
    c.lineTo(hx+15.5*k,hy+5.3*k);                                // upper lip
    c.lineTo(hx+14.7*k,hy+7.4*k);                                // lower lip
    c.quadraticCurveTo(hx+14*k,hy+9.6*k,hx+13.5*k,hy+9.9*k);     // chin front
    c.quadraticCurveTo(hx+13*k,hy+11.8*k,hx+11.8*k,hy+12.7*k);   // chin bottom
    c.quadraticCurveTo(hx+9.6*k,hy+13.7*k,hx+7.4*k,hy+13.6*k);   // jaw front
    c.quadraticCurveTo(hx+3*k,hy+13.2*k,hx+0.4*k,hy+12.5*k);     // jaw line
    c.quadraticCurveTo(hx-4.4*k,hy+11*k,hx-6.8*k,hy+9*k);        // jaw angle
    c.quadraticCurveTo(hx-9.4*k,hy+6.4*k,hx-10.4*k,hy+3*k);      // under ear
    c.quadraticCurveTo(hx-12.2*k,hy+0.4*k,hx-11.9*k,hy-2*k);     // occiput
    c.quadraticCurveTo(hx-12.1*k,hy-5.4*k,hx-10.8*k,hy-8.2*k);   // back skull
    c.quadraticCurveTo(hx-7.6*k,hy-12.4*k,hx-3.4*k,hy-13*k);
    c.closePath();
    var hg=c.createRadialGradient(hx+6*k,hy-7*k,1.5*k,hx+2*k,hy+1*k,25*k);
    hg.addColorStop(0,shade(skin,22));
    hg.addColorStop(0.34,shade(skin,8));
    hg.addColorStop(0.66,shade(skin,-6));
    hg.addColorStop(1,shade(skin,-48));
    c.fillStyle=hg;c.fill();
    // clip for interior modelling
    c.save();c.clip();
    // micro texture
    patFill(c,'pore',TEX.pore,hx-16*k,hy-16*k,34*k,32*k,0.30,0.05,'overlay');
    patFill(c,'mottle',TEX.mottle,hx-16*k,hy-16*k,34*k,32*k,0.18,0.045,'overlay');
    // temple + eye socket shadow
    var ts=c.createRadialGradient(hx+2*k,hy-7*k,1*k,hx+2*k,hy-6*k,9*k);
    ts.addColorStop(0,'rgba(70,34,26,0.26)');ts.addColorStop(1,'rgba(70,34,26,0)');
    c.fillStyle=ts;c.beginPath();c.arc(hx+2*k,hy-6*k,9*k,0,6.283);c.fill();
    // cheekbone highlight + hollow
    var cb=c.createRadialGradient(hx+9*k,hy+2.4*k,0.6*k,hx+9*k,hy+2.4*k,7*k);
    cb.addColorStop(0,'rgba(255,240,222,0.24)');cb.addColorStop(1,'rgba(255,240,222,0)');
    c.fillStyle=cb;c.beginPath();c.arc(hx+9*k,hy+2.4*k,7*k,0,6.283);c.fill();
    var ch=c.createRadialGradient(hx+6*k,hy+7*k,1*k,hx+6*k,hy+7*k,8*k);
    ch.addColorStop(0,'rgba(90,40,30,0.20)');ch.addColorStop(1,'rgba(90,40,30,0)');
    c.fillStyle=ch;c.beginPath();c.arc(hx+6*k,hy+7*k,8*k,0,6.283);c.fill();
    // jaw underside shadow
    var jg=c.createLinearGradient(0,hy+8*k,0,hy+14*k);
    jg.addColorStop(0,'rgba(0,0,0,0)');jg.addColorStop(1,'rgba(0,0,0,0.30)');
    c.fillStyle=jg;c.fillRect(hx-8*k,hy+7*k,26*k,8*k);
    // back-of-skull shadow (rim from the far light)
    var bs=c.createLinearGradient(hx-12*k,0,hx-1*k,0);
    bs.addColorStop(0,'rgba(0,0,0,0.40)');bs.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=bs;c.fillRect(hx-14*k,hy-14*k,12*k,28*k);
    // stubble
    patFill(c,'pore6',TEX.pore,hx+0*k,hy+4*k,16*k,11*k,0.30,0.06,'overlay');
    c.restore();
    // --- ear ---
    c.save();
    var eg=c.createRadialGradient(hx-5*k,hy-0.5*k,0.5*k,hx-4.6*k,hy+0.6*k,5.6*k);
    eg.addColorStop(0,shade(skin,4));eg.addColorStop(0.7,shade(skin,-14));eg.addColorStop(1,shade(skin,-42));
    c.fillStyle=eg;
    c.beginPath();c.ellipse(hx-4.6*k,hy+0.6*k,3.5*k,5.4*k,-0.12,0,6.283);c.fill();
    c.strokeStyle='rgba(0,0,0,0.24)';c.lineWidth=0.9*k;
    c.beginPath();c.ellipse(hx-4.8*k,hy+0.8*k,1.9*k,3.2*k,-0.12,0,6.283);c.stroke();
    c.strokeStyle='rgba(255,240,225,0.22)';c.lineWidth=0.7*k;
    c.beginPath();c.ellipse(hx-5.6*k,hy+0.2*k,2.6*k,4.2*k,-0.12,Math.PI*0.9,Math.PI*1.7);c.stroke();
    c.restore();
    // --- hair: tight crop ---
    c.fillStyle=hair;
    c.beginPath();
    c.moveTo(hx+9.8*k,hy-8.4*k);
    c.quadraticCurveTo(hx+11.6*k,hy-12.4*k,hx+4*k,hy-14.4*k);
    c.quadraticCurveTo(hx-4*k,hy-15.6*k,hx-9.4*k,hy-11.6*k);
    c.quadraticCurveTo(hx-12*k,hy-9*k,hx-11.8*k,hy-4.6*k);
    c.quadraticCurveTo(hx-10*k,hy-8.6*k,hx-5*k,hy-10.4*k);
    c.quadraticCurveTo(hx+3*k,hy-12.2*k,hx+9.8*k,hy-8.4*k);
    c.closePath();c.fill();
    c.save();c.globalCompositeOperation='lighter';
    var hsh=c.createRadialGradient(hx+1*k,hy-12*k,0.5*k,hx+1*k,hy-11*k,9*k);
    hsh.addColorStop(0,'rgba(255,246,232,0.20)');hsh.addColorStop(1,'rgba(255,246,232,0)');
    c.fillStyle=hsh;c.beginPath();c.ellipse(hx+1*k,hy-11*k,9*k,4*k,-0.1,0,6.283);c.fill();c.restore();
    // --- brow ---
    c.strokeStyle=rgba(hair,0.96);c.lineWidth=2.6*k;c.lineCap='round';
    c.beginPath();
    c.moveTo(hx+3.4*k,hy-5.6*k-(hurt>0.2?1*k:0));
    c.quadraticCurveTo(hx+7.6*k,hy-6.4*k,hx+10.4*k,hy-4.9*k);
    c.stroke();
    // --- eye ---
    var ex=hx+8.6*k,ey=hy-1.9*k;
    if(ko>0.4||hurt>0.5){
      c.strokeStyle='rgba(20,12,8,0.9)';c.lineWidth=1.7*k;
      c.beginPath();c.moveTo(ex-2.4*k,ey-0.6*k);c.lineTo(ex+1.6*k,ey+1.4*k);
      c.moveTo(ex+1.6*k,ey-0.6*k);c.lineTo(ex-2.4*k,ey+1.4*k);c.stroke();
    }else{
      var sg2=c.createRadialGradient(ex,ey,0.3*k,ex,ey,4*k);
      sg2.addColorStop(0,'rgba(60,30,24,0.26)');sg2.addColorStop(1,'rgba(60,30,24,0)');
      c.fillStyle=sg2;c.beginPath();c.arc(ex,ey,4*k,0,6.283);c.fill();
      // sclera (almond)
      c.fillStyle='#efe9e3';
      c.beginPath();
      c.moveTo(ex-3.1*k,ey-0.2*k);
      c.quadraticCurveTo(ex-0.6*k,ey-2.6*k,ex+2.4*k,ey-0.5*k);
      c.quadraticCurveTo(ex+0.4*k,ey+2.1*k,ex-3.1*k,ey-0.2*k);
      c.closePath();c.fill();
      // iris + pupil + catchlight
      var ir=c.createRadialGradient(ex+0.9*k,ey-0.4*k,0.2*k,ex+0.9*k,ey,1.9*k);
      ir.addColorStop(0,'#6b4a2c');ir.addColorStop(0.68,'#33200f');ir.addColorStop(1,'#120a05');
      c.fillStyle=ir;c.beginPath();c.arc(ex+0.9*k,ey,1.75*k,0,6.283);c.fill();
      c.fillStyle='#080502';c.beginPath();c.arc(ex+0.9*k,ey,0.8*k,0,6.283);c.fill();
      c.fillStyle='rgba(255,255,255,0.92)';c.beginPath();c.arc(ex+1.5*k,ey-0.7*k,0.48*k,0,6.283);c.fill();
      // lids
      c.strokeStyle='rgba(26,16,10,0.92)';c.lineWidth=1.3*k;
      c.beginPath();c.moveTo(ex-3.2*k,ey-0.4*k);c.quadraticCurveTo(ex-0.4*k,ey-3*k,ex+2.6*k,ey-0.6*k);c.stroke();
      c.strokeStyle='rgba(26,16,10,0.40)';c.lineWidth=0.9*k;
      c.beginPath();c.moveTo(ex-2.6*k,ey+1.2*k);c.quadraticCurveTo(ex+0.2*k,ey+2.2*k,ex+2.2*k,ey+1*k);c.stroke();
      c.strokeStyle='rgba(255,255,255,0.34)';c.lineWidth=0.7*k;
      c.beginPath();c.moveTo(ex-1.6*k,ey+1*k);c.lineTo(ex+0.8*k,ey+1.4*k);c.stroke();
    }
    // --- nose detail ---
    c.strokeStyle='rgba(255,255,255,0.16)';c.lineWidth=1.2*k;
    c.beginPath();c.moveTo(hx+11.8*k,hy-2.2*k);c.quadraticCurveTo(hx+13.6*k,hy-0.6*k,hx+15.4*k,hy+1.2*k);c.stroke();
    var ntg=c.createRadialGradient(hx+16*k,hy+1.9*k,0.3*k,hx+16*k,hy+2.1*k,3.2*k);
    ntg.addColorStop(0,'rgba(255,246,236,0.40)');ntg.addColorStop(1,'rgba(255,240,230,0)');
    c.fillStyle=ntg;c.beginPath();c.arc(hx+16*k,hy+1.9*k,3.2*k,0,6.283);c.fill();
    c.fillStyle='rgba(38,15,13,0.60)';
    c.beginPath();c.ellipse(hx+15.1*k,hy+2.5*k,1.15*k,0.75*k,0.35,0,6.283);c.fill();
    c.strokeStyle='rgba(0,0,0,0.18)';c.lineWidth=1*k;
    c.beginPath();c.moveTo(hx+13.6*k,hy+3*k);c.quadraticCurveTo(hx+15.2*k,hy+3.9*k,hx+15.8*k,hy+2.8*k);c.stroke();
    // --- mouth / mouthguard ---
    if(hurt>0.28||ko>0.25){
      c.fillStyle='#4d1019';
      c.beginPath();c.ellipse(hx+14.1*k,hy+6.6*k,2.6*k,2.1*k,0.1,0,6.283);c.fill();
      c.fillStyle='#efe9e2';
      c.beginPath();c.moveTo(hx+11.4*k,hy+5.1*k);c.lineTo(hx+16.4*k,hy+5.7*k);
      c.lineTo(hx+15.9*k,hy+7.6*k);c.lineTo(hx+11.6*k,hy+7*k);c.closePath();c.fill();
    }else{
      // lip line
      c.strokeStyle='rgba(96,40,38,0.55)';c.lineWidth=0.9*k;
      c.beginPath();c.moveTo(hx+12.2*k,hy+5.4*k);c.quadraticCurveTo(hx+14*k,hy+4.9*k,hx+15.3*k,hy+5.6*k);c.stroke();
      // mouthguard over the lips
      var gpg=c.createLinearGradient(0,hy+5*k,0,hy+8.4*k);
      gpg.addColorStop(0,'rgba(242,250,255,0.95)');gpg.addColorStop(1,'rgba(188,212,228,0.94)');
      c.fillStyle=gpg;
      c.beginPath();c.moveTo(hx+11.2*k,hy+5*k);c.lineTo(hx+15.8*k,hy+5.6*k);
      c.lineTo(hx+15.4*k,hy+8*k);c.lineTo(hx+11.5*k,hy+7.3*k);c.closePath();c.fill();
      c.strokeStyle='rgba(120,150,170,0.6)';c.lineWidth=0.6*k;c.stroke();
      c.strokeStyle='rgba(255,255,255,0.8)';c.lineWidth=0.5*k;
      c.beginPath();c.moveTo(hx+11.8*k,hy+5.8*k);c.lineTo(hx+15*k,hy+6.1*k);c.stroke();
    }
    // chin crease
    c.strokeStyle='rgba(0,0,0,0.09)';c.lineWidth=0.9*k;
    c.beginPath();c.moveTo(hx+11.6*k,hy+9.6*k);c.quadraticCurveTo(hx+12.8*k,hy+10.6*k,hx+11.9*k,hy+11.4*k);c.stroke();
    // --- bruising / cut ---
    if(bruise>0.16){
      var bg2=c.createRadialGradient(hx+9.4*k,hy+2.6*k,0.4*k,hx+9.4*k,hy+2.6*k,6.6*k);
      bg2.addColorStop(0,'rgba(96,40,120,'+(0.10+bruise*0.32)+')');
      bg2.addColorStop(1,'rgba(96,40,120,0)');
      c.fillStyle=bg2;c.beginPath();c.arc(hx+9.4*k,hy+2.6*k,6.6*k,0,6.283);c.fill();
      var rg2=c.createRadialGradient(hx+7.4*k,hy-4.6*k,0.2*k,hx+7.4*k,hy-4.6*k,4.2*k);
      rg2.addColorStop(0,'rgba(190,40,50,'+(bruise*0.40)+')');
      rg2.addColorStop(1,'rgba(190,40,50,0)');
      c.fillStyle=rg2;c.beginPath();c.arc(hx+7.4*k,hy-4.6*k,4.2*k,0,6.283);c.fill();
      if(bruise>0.5){
        c.strokeStyle='rgba(150,24,32,0.72)';c.lineWidth=0.9*k;
        c.beginPath();c.moveTo(hx+10*k,hy-5.6*k);c.lineTo(hx+12.2*k,hy-4.2*k);c.stroke();
      }
    }
    // --- sweat ---
    if(o.sweat){
      for(var sw=0;sw<5;sw++){
        var sx=hx+Math.sin(o.t*1.7+sw*2.1)*10*k;
        var sy=hy-11*k+((o.t*26+sw*9)%24)*k;
        var al=0.45+0.35*Math.sin(o.t*3+sw);
        c.fillStyle='rgba(214,238,255,'+(al*0.8)+')';
        c.beginPath();c.ellipse(sx,sy,1.15*k,1.7*k,0,0,6.283);c.fill();
        c.fillStyle='rgba(255,255,255,'+(al*0.9)+')';
        c.beginPath();c.arc(sx-0.35*k,sy-0.55*k,0.4*k,0,6.283);c.fill();
      }
    }
  }
  /* neck + trapezius, drawn before the head */
  function neck(c,hx,hy,shY,u,o){
    var k=u*0.94,skin=o.skin;
    var ng=c.createLinearGradient(hx-7*k,0,hx+7*k,0);
    ng.addColorStop(0,shade(skin,-46));ng.addColorStop(0.45,shade(skin,-8));ng.addColorStop(1,shade(skin,12));
    c.fillStyle=ng;
    c.beginPath();
    c.moveTo(hx-5.2*k,hy+4*k);
    c.lineTo(hx+5.6*k,hy+3*k);
    c.quadraticCurveTo(hx+6.4*k,hy+13*k,hx+7*k,shY+3*u);
    c.lineTo(hx-11*k,shY+3*u);
    c.quadraticCurveTo(hx-7.4*k,hy+13*k,hx-5.2*k,hy+4*k);
    c.closePath();c.fill();
    // trapezius highlight
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='rgba(255,242,228,0.12)';c.lineWidth=1.6*k;
    c.beginPath();c.moveTo(hx-1*k,hy+12*k);c.quadraticCurveTo(hx-6*k,hy+18*k,hx-9*k,shY+1*u);c.stroke();
    c.restore();
    // jaw shadow
    var js=c.createLinearGradient(0,hy+3*k,0,hy+9*k);
    js.addColorStop(0,'rgba(0,0,0,0.36)');js.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=js;c.fillRect(hx-8*k,hy+3*k,16*k,7*k);
    // sternocleidomastoid
    c.strokeStyle='rgba(0,0,0,0.13)';c.lineWidth=1.2*k;
    c.beginPath();c.moveTo(hx+4.6*k,hy+6*k);c.quadraticCurveTo(hx+3*k,hy+14*k,hx+5*k,shY+1*u);c.stroke();
  }

  /* ================= BOXER (side view) ================= */
  function boot(c,ax,ay,u,skin,glove){
    c.save();c.translate(ax,ay);
    // sole
    var sg=c.createLinearGradient(0,-3*u,0,2.6*u);
    sg.addColorStop(0,'#efece2');sg.addColorStop(0.7,'#cfc9bb');sg.addColorStop(1,'#8f8a7e');
    c.fillStyle=sg;
    rr(c,-7.4*u,-2.4*u,23.4*u,4.4*u,2*u);c.fill();
    // upper
    var ug=c.createLinearGradient(-7*u,-15*u,18*u,1*u);
    ug.addColorStop(0,'#2a2530');ug.addColorStop(0.45,'#17141c');ug.addColorStop(1,'#0b0910');
    c.fillStyle=ug;
    c.beginPath();
    c.moveTo(-7.4*u,-2*u);
    c.lineTo(-7.8*u,-15*u);
    c.quadraticCurveTo(-6*u,-18.4*u,-1*u,-18*u);
    c.lineTo(4.4*u,-16.6*u);
    c.quadraticCurveTo(11*u,-13.4*u,15.4*u,-5.4*u);
    c.quadraticCurveTo(16.6*u,-2*u,13*u,-2*u);
    c.closePath();c.fill();
    // toe highlight + lace panel
    c.fillStyle='rgba(255,255,255,0.10)';
    c.beginPath();c.moveTo(9*u,-7*u);c.quadraticCurveTo(14.6*u,-4.4*u,14.6*u,-2.4*u);
    c.lineTo(10*u,-2.4*u);c.quadraticCurveTo(10.4*u,-4.6*u,9*u,-7*u);c.fill();
    c.strokeStyle='rgba(238,235,225,0.62)';c.lineWidth=1*u;
    for(var i=0;i<3;i++){
      var lx=-1.4*u+i*3*u,ly=-15.6*u+i*2.8*u;
      c.beginPath();c.moveTo(lx-1.8*u,ly);c.lineTo(lx+2*u,ly+1.3*u);c.stroke();
    }
    // ankle strap in the corner colour
    c.fillStyle=rgba(glove,0.9);
    rr(c,-8*u,-11.6*u,8*u,3.4*u,1.2*u);c.fill();
    c.fillStyle='rgba(255,255,255,0.20)';rr(c,-8*u,-11.6*u,8*u,1*u,0.5*u);c.fill();
    c.restore();
  }
  function trunks(c,u,hipY,o){
    var col=o.trunk;
    // waistband
    var wg=c.createLinearGradient(0,hipY-19*u,0,hipY-11*u);
    wg.addColorStop(0,'#f8f5ed');wg.addColorStop(0.6,'#ddd8ca');wg.addColorStop(1,'#b8b2a4');
    c.fillStyle=wg;
    c.beginPath();c.moveTo(-20*u,hipY-16*u);c.quadraticCurveTo(0,hipY-19*u,20*u,hipY-16*u);
    c.lineTo(20.4*u,hipY-9*u);c.quadraticCurveTo(0,hipY-12*u,-20.4*u,hipY-9*u);
    c.closePath();c.fill();
    // shorts body with crotch split
    var g=c.createLinearGradient(-22*u,0,24*u,0);
    g.addColorStop(0,shade(col,-38));g.addColorStop(0.26,shade(col,8));
    g.addColorStop(0.58,col);g.addColorStop(1,shade(col,-32));
    c.fillStyle=g;
    c.beginPath();
    c.moveTo(-20.4*u,hipY-10*u);
    c.quadraticCurveTo(0,hipY-13*u,20.4*u,hipY-10*u);
    c.lineTo(21.5*u,hipY+9*u);
    c.quadraticCurveTo(13*u,hipY+15*u,5.5*u,hipY+13*u);
    c.lineTo(1.5*u,hipY+2*u);
    c.lineTo(-2*u,hipY+14*u);
    c.quadraticCurveTo(-12*u,hipY+17*u,-20.5*u,hipY+11*u);
    c.closePath();c.fill();
    // satin grain
    patFill(c,'satin',TEX.satin,-24*u,hipY-20*u,50*u,42*u,0.30,0.18,'overlay');
    // side stripe
    c.fillStyle=rgba(o.glove,0.92);
    c.beginPath();c.moveTo(16.6*u,hipY-10*u);c.lineTo(20.4*u,hipY-10*u);
    c.lineTo(22*u,hipY+12*u);c.lineTo(18.2*u,hipY+13*u);c.closePath();c.fill();
    // folds + hem shadow
    c.strokeStyle='rgba(0,0,0,0.12)';c.lineWidth=1.2*u;
    c.beginPath();c.moveTo(-7*u,hipY-6*u);c.quadraticCurveTo(-9*u,hipY+4*u,-7*u,hipY+13*u);c.stroke();
    c.beginPath();c.moveTo(9*u,hipY-6*u);c.quadraticCurveTo(11*u,hipY+4*u,10*u,hipY+12*u);c.stroke();
    c.fillStyle='rgba(0,0,0,0.18)';
    c.beginPath();c.moveTo(-21*u,hipY+13*u);c.quadraticCurveTo(-12*u,hipY+19*u,-2*u,hipY+16*u);
    c.lineTo(-2.4*u,hipY+18*u);c.quadraticCurveTo(-12*u,hipY+21*u,-21.4*u,hipY+15*u);c.closePath();c.fill();
  }
  function armSide(c,o,side,u,shX,shY,hipY,lean){
    var p=o.punch,guard=o.guard||0,hurt=o.hurt||0,ko=o.ko||0;
    var isPunch=p&&((p.hand==='lead'&&side<0)||(p.hand==='rear'&&side>0));
    var gr=14.6*u;
    // guard position: hands up near the chin
    var bx=(side>0?21:15)*u+lean,by=shY+(side>0?0:2)*u;
    if(guard>0){bx=lerp(bx,(side>0?18:12)*u+lean,guard);by=lerp(by,shY-5*u,guard);}
    var gx=bx+Math.sin(o.t*7+(side>0?0.6:0))*1.5*u;
    var gy=by+Math.cos(o.t*7+(side>0?0.6:0))*1.5*u;
    var ex,ey;
    function elbowFor(sx,sy,ggx,ggy,drop){
      return [ (sx+ggx)/2-5*u, Math.max(sy+12*u,(sy+ggy)/2+drop*u) ];
    }
    var E=elbowFor(shX,shY+5*u,gx,gy,19);
    ex=E[0];ey=E[1];
    if(isPunch){
      var k=p.k,ext=easeOut(Math.min(1,k*1.15))*(k>0.82?1-(k-0.82)/0.18*0.92:1);
      var tx,ty;
      if(p.type==='hook'){var ang=-0.5+ext*1.45;tx=shX+Math.cos(ang)*56*u;ty=shY+10*u+Math.sin(ang)*24*u;}
      else if(p.type==='upper'){tx=shX+ext*34*u;ty=lerp(shY+40*u,shY-6*u,ext*ext);}
      else if(p.type==='body'){tx=shX+ext*50*u;ty=shY+44*u-ext*6*u;}
      else{tx=shX+ext*(p.type==='straight'?68:58)*u;ty=shY+8*u-ext*2*u;}
      gx=tx;gy=ty;gr=14.6*u*(1+ext*0.20);
      ex=(shX+gx)/2;ey=(shY+gy)/2+10*u*(1-ext);
      if(p.windup>0){gx-=p.windup*12*u;gy+=p.windup*(p.type==='upper'?13:4)*u;}
    }
    if(hurt>0){gx-=hurt*8*u;gy+=hurt*8*u;}
    if(ko>0){gx=shX+4*u;gy=shY+38*u;}
    // arm: shoulder -> elbow -> glove, tapered, with muscle shading
    var skin=side>0?o.skin:shade(o.skin,-8);
    limb(c,[[shX,shY+4*u],[ex,ey],[gx,gy]],[17*u,12.5*u,11*u],skin,side>0);
    // deltoid
    var dg=c.createRadialGradient(shX-3*u,shY+1*u,1*u,shX,shY+5*u,11*u);
    dg.addColorStop(0,shade(o.skin,side>0?24:2));
    dg.addColorStop(0.55,shade(o.skin,side>0?0:-12));
    dg.addColorStop(1,shade(o.skin,-38));
    c.fillStyle=dg;ell(c,shX,shY+4*u,10.6*u,9.8*u);c.fill();
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='rgba(255,242,228,0.18)';c.lineWidth=2.2*u;
    c.beginPath();c.arc(shX,shY+4*u,8.6*u,Math.PI*1.02,Math.PI*1.58);c.stroke();c.restore();
    // bicep bulge
    var bgx=(shX+ex)/2,bgy=(shY+4*u+ey)/2;
    c.save();c.globalCompositeOperation='lighter';
    var bg2=c.createRadialGradient(bgx-2*u,bgy-2*u,0.5*u,bgx,bgy,7*u);
    bg2.addColorStop(0,'rgba(255,240,225,0.20)');bg2.addColorStop(1,'rgba(255,240,225,0)');
    c.fillStyle=bg2;c.beginPath();c.arc(bgx,bgy,7*u,0,6.283);c.fill();c.restore();
    // elbow crease
    c.strokeStyle='rgba(0,0,0,0.13)';c.lineWidth=1.3*u;
    c.beginPath();c.arc(ex,ey,5*u,0.4,2.3);c.stroke();
    // speed smear
    if(isPunch&&p.k>0.12&&p.k<0.72){
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.14;
      var smg=c.createLinearGradient(shX,shY+6*u,gx,gy);
      smg.addColorStop(0,'rgba(255,255,255,0)');smg.addColorStop(1,'rgba(255,250,240,0.9)');
      c.strokeStyle=smg;c.lineWidth=8*u;c.lineCap='round';
      c.beginPath();c.moveTo(lerp(shX,gx,0.55),lerp(shY+6*u,gy,0.55));c.lineTo(gx,gy);c.stroke();c.restore();
    }
    var dax=gx-ex,day=gy-ey,dl=Math.hypot(dax,day)||1;
    glove(c,gx,gy,gr,o.glove,Math.atan2(day,dax),side>0?-1:1);
  }
  function boxer(c,o){
    var u=o.s/190,flip=o.flip||1;
    var t=o.t,ph=o.ph||0;
    var bob=Math.abs(Math.sin(t*7+ph))*(o.bounce===undefined?4:o.bounce)*u;
    var duck=(o.duck||0),ko=o.ko||0;
    var lean=(o.lean||0)*15*u;
    var hurt=o.hurt||0;
    // ground shadow
    c.save();
    softEll(c,o.x+flip*ko*58*u+3*u,o.y+3*u,(52+ko*44)*u,13*u,0.60);
    softEll(c,o.x+flip*ko*58*u+2*u,o.y+1.5*u,26*u,6*u,0.62,'4,6,14');
    c.restore();
    var _bx=o.x-118*u,_by=o.y-206*u,_bw=236*u,_bh=212*u;
    var _target=c;
    var _buf=figBegin(c,_bx,_by,_bw,_bh);
    if(_buf)c=_buf;
    c.save();
    c.translate(o.x,o.y);
    if(ko>0){c.translate(flip*ko*28*u,ko*5*u);c.rotate(flip*ko*1.28);}
    c.translate(0,-bob+duck*7*u);
    c.scale(flip,1);
    var hipY=-96*u+duck*13*u;
    var shY=-152*u+duck*26*u;
    var headY=-177*u+duck*26*u;
    // ---- rear leg ----
    var rAnk=[-22*u-duck*3*u,-9*u];
    limb(c,[[-9*u,hipY+2*u],[-15*u-duck*5*u,-62*u],[-17.5*u-duck*5*u,-50*u],[-20*u-duck*4*u,-26*u],rAnk],
      [24*u,18.5*u,14*u,14.5*u,9*u],shade(o.skin,-12),false);
    boot(c,rAnk[0],rAnk[1],u,o.skin,o.glove);
    // ---- rear arm ----
    armSide(c,o,-1,u,3*u+lean*0.6,shY+7*u,hipY,lean);
    // ---- torso ----
    var tx=lean;
    c.beginPath();
    c.moveTo(-17*u+tx*0.3,shY+3*u);
    c.bezierCurveTo(-27*u+tx*0.35,shY+28*u,-20*u+tx*0.5,hipY-26*u,-14*u+tx*0.7,hipY-3*u);
    c.lineTo(16*u+tx*0.7,hipY-2*u);
    c.bezierCurveTo(17*u+tx*0.8,hipY-28*u,29*u+tx,shY+28*u,22*u+tx,shY+1*u);
    c.bezierCurveTo(16*u+tx,shY-9*u,-9*u+tx*0.4,shY-9*u,-17*u+tx*0.3,shY+3*u);
    c.closePath();
    var tg=c.createLinearGradient(-26*u+tx,shY+6*u,30*u+tx,hipY);
    tg.addColorStop(0,shade(o.skin,-44));
    tg.addColorStop(0.22,shade(o.skin,-18));
    tg.addColorStop(0.50,shade(o.skin,2));
    tg.addColorStop(0.76,shade(o.skin,22));
    tg.addColorStop(1,shade(o.skin,-6));
    c.fillStyle=tg;c.fill();
    c.save();c.clip();
    // skin texture
    patFill(c,'pore2',TEX.pore,-30*u+tx,shY-12*u,62*u,116*u,0.26,0.05,'overlay');
    patFill(c,'mottle2',TEX.mottle,-30*u+tx,shY-12*u,62*u,116*u,0.16,0.045,'overlay');
    // pec
    var pg=c.createRadialGradient(7*u+tx,shY+14*u,2*u,9*u+tx,shY+18*u,17*u);
    pg.addColorStop(0,shade(o.skin,22));pg.addColorStop(0.62,shade(o.skin,2));pg.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=pg;ell(c,8*u+tx,shY+18*u,14*u,10*u);c.fill();
    c.strokeStyle='rgba(0,0,0,0.18)';c.lineWidth=1.6*u;
    c.beginPath();c.arc(8*u+tx,shY+16*u,12*u,0.2,Math.PI-0.2);c.stroke();
    // abs
    for(var ab=0;ab<3;ab++){
      var ay=shY+(36+ab*9)*u;
      c.strokeStyle='rgba(0,0,0,0.13)';c.lineWidth=1.4*u;
      c.beginPath();c.moveTo(-5*u+tx*0.8,ay);c.quadraticCurveTo(5*u+tx*0.8,ay+1.4*u,13*u+tx*0.8,ay-0.4*u);c.stroke();
      c.strokeStyle='rgba(255,255,255,0.09)';c.lineWidth=1.1*u;
      c.beginPath();c.moveTo(-5*u+tx*0.8,ay+1.5*u);c.quadraticCurveTo(5*u+tx*0.8,ay+2.8*u,13*u+tx*0.8,ay+1.1*u);c.stroke();
    }
    // linea alba
    c.strokeStyle='rgba(0,0,0,0.09)';c.lineWidth=1.2*u;
    c.beginPath();c.moveTo(4*u+tx*0.85,shY+26*u);c.lineTo(3*u+tx*0.8,hipY-14*u);c.stroke();
    // lat / back shadow
    var lg2=c.createLinearGradient(-27*u+tx,0,-4*u+tx,0);
    lg2.addColorStop(0,'rgba(0,0,0,0.38)');lg2.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=lg2;c.fillRect(-30*u+tx,shY-12*u,30*u,116*u);
    // obliques
    var ob=c.createLinearGradient(0,hipY-30*u,0,hipY);
    ob.addColorStop(0,'rgba(0,0,0,0)');ob.addColorStop(1,'rgba(0,0,0,0.18)');
    c.fillStyle=ob;c.fillRect(-20*u+tx,hipY-30*u,44*u,30*u);
    // clavicle + trap highlight
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='rgba(255,240,225,0.14)';c.lineWidth=1.6*u;
    c.beginPath();c.moveTo(-1*u+tx,shY-5*u);c.quadraticCurveTo(7*u+tx,shY-4*u,15*u+tx,shY+0.5*u);c.stroke();
    c.beginPath();c.moveTo(-12*u+tx*0.4,shY-7*u);c.quadraticCurveTo(-17*u+tx*0.3,shY-3*u,-19*u+tx*0.3,shY+2*u);c.stroke();
    c.restore();
    // rim light on the back edge
    c.save();c.globalCompositeOperation='lighter';
    var rl=c.createLinearGradient(-28*u,0,-12*u,0);
    rl.addColorStop(0,'rgba(120,170,255,0.20)');rl.addColorStop(1,'rgba(120,170,255,0)');
    c.strokeStyle=rl;c.lineWidth=2.6*u;
    c.beginPath();c.moveTo(-17*u+tx*0.3,shY+5*u);
    c.bezierCurveTo(-26*u+tx*0.35,shY+28*u,-19*u+tx*0.5,hipY-26*u,-14*u+tx*0.7,hipY-4*u);c.stroke();
    c.restore();
    c.restore();
    // ---- trunks ----
    trunks(c,u,hipY,o);
    // ---- front leg ----
    var fAnk=[18*u+duck*2*u,-8*u];
    limb(c,[[8*u,hipY+2*u],[12*u+duck*4*u,-62*u],[14.5*u+duck*4*u,-49*u],[17*u+duck*3*u,-26*u],fAnk],
      [25*u,19*u,14.5*u,15*u,9.5*u],o.skin,true);
    c.save();c.globalCompositeOperation='lighter';
    var kg=c.createRadialGradient(14.5*u+duck*4*u-2*u,-49*u-2*u,0.5*u,14.5*u+duck*4*u,-49*u,6*u);
    kg.addColorStop(0,'rgba(255,244,232,0.16)');kg.addColorStop(1,'rgba(255,244,232,0)');
    c.fillStyle=kg;c.beginPath();c.arc(14.5*u+duck*4*u,-49*u,6*u,0,6.283);c.fill();c.restore();
    boot(c,fAnk[0],fAnk[1],u,o.skin,o.glove);
    // ---- head ----
    var hx=2*u+lean*1.1,hy=headY;
    if(hurt>0){hx-=hurt*9*u;hy-=hurt*3.5*u;}
    neck(c,hx,hy,shY,u,o);
    headProfile(c,hx,hy,u,o);
    // ---- front arm ----
    armSide(c,o,1,u,19*u+lean*0.9,shY+6*u,hipY,lean);
    c.restore();
    if(_buf){c=_target;figEnd(c,_bx,_by,_bw,_bh,o.y-190*u,o.y+6*u);}
  }

  /* ================= OPPONENT, FRONT VIEW (1인칭) ================= */
  function foeFront(c,o){
    var u=o.s/300,x=o.x,y=o.y,t=o.t;
    var bounce=Math.abs(Math.sin(t*7))*(o.bounce===undefined?4:o.bounce)*u;
    var duck=(o.duck||0)*38*u,lean=(o.lean||0)*38*u,ko=o.ko||0;
    var hurt=o.hurt||0,bruise=o.bruise||0,guard=o.guard||0;
    var breath=1+Math.sin(t*2.1)*0.010;
    var skin=o.skin;
    c.save();
    softEll(c,x+lean*0.5,y+296*u,104*u,17*u,0.60);
    c.restore();
    c.save();
    c.translate(x+lean,y-bounce+duck);
    if(ko>0){c.translate(0,ko*140*u);c.rotate(ko*0.46*(o.koDir||1));c.globalAlpha=1-ko*0.22;}
    c.scale(breath,breath);
    drawFoeArm(c,o,-1,u,true);
    drawFoeArm(c,o,1,u,true);
    // ---------- neck ----------
    var ng=c.createLinearGradient(-20*u,24*u,20*u,64*u);
    ng.addColorStop(0,shade(skin,-48));ng.addColorStop(0.45,shade(skin,-10));ng.addColorStop(1,shade(skin,10));
    c.fillStyle=ng;
    c.beginPath();c.moveTo(-18*u,8*u);c.lineTo(18*u,8*u);c.lineTo(30*u,58*u);c.lineTo(-30*u,58*u);c.closePath();c.fill();
    var js=c.createLinearGradient(0,12*u,0,44*u);
    js.addColorStop(0,'rgba(0,0,0,0.42)');js.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=js;c.fillRect(-30*u,12*u,60*u,32*u);
    c.strokeStyle='rgba(0,0,0,0.07)';c.lineWidth=1.4*u;
    c.beginPath();c.moveTo(-13*u,16*u);c.quadraticCurveTo(-10*u,36*u,-16*u,56*u);c.stroke();
    c.beginPath();c.moveTo(13*u,16*u);c.quadraticCurveTo(10*u,36*u,16*u,56*u);c.stroke();
    // ---------- torso ----------
    var tg=c.createLinearGradient(-86*u,40*u,86*u,300*u);
    tg.addColorStop(0,shade(skin,-50));tg.addColorStop(0.18,shade(skin,-20));
    tg.addColorStop(0.44,shade(skin,4));tg.addColorStop(0.66,shade(skin,18));
    tg.addColorStop(0.86,shade(skin,-8));tg.addColorStop(1,shade(skin,-44));
    c.fillStyle=tg;
    c.beginPath();
    c.moveTo(-26*u,44*u);                       // neck root
    c.bezierCurveTo(-50*u,48*u,-68*u,54*u,-74*u,72*u);   // trap to shoulder
    c.bezierCurveTo(-82*u,94*u,-72*u,120*u,-64*u,148*u); // deltoid to lat
    c.bezierCurveTo(-60*u,176*u,-56*u,206*u,-56*u,240*u); // waist
    c.lineTo(-62*u,300*u);c.lineTo(62*u,300*u);c.lineTo(56*u,240*u);
    c.bezierCurveTo(56*u,206*u,60*u,176*u,64*u,148*u);
    c.bezierCurveTo(72*u,120*u,82*u,94*u,74*u,72*u);
    c.bezierCurveTo(68*u,54*u,50*u,48*u,26*u,44*u);
    c.closePath();c.fill();
    c.save();c.clip();
    patFill(c,'pore3',TEX.pore,-100*u,30*u,200*u,290*u,0.22,0.05,'overlay');
    patFill(c,'mottle3',TEX.mottle,-100*u,30*u,200*u,290*u,0.13,0.045,'overlay');
    // trapezius
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='rgba(255,242,228,0.10)';c.lineWidth=7*u;
    c.beginPath();c.moveTo(-16*u,58*u);c.quadraticCurveTo(-40*u,60*u,-62*u,74*u);c.stroke();
    c.beginPath();c.moveTo(16*u,58*u);c.quadraticCurveTo(40*u,60*u,62*u,74*u);c.stroke();
    c.restore();
    // pecs: flat wide masses with an underside shadow
    [-1,1].forEach(function(sd){
      var px=sd*30*u;
      var pg=c.createRadialGradient(px-6*u*sd,92*u,4*u,px,100*u,48*u);
      pg.addColorStop(0,shade(skin,22));pg.addColorStop(0.5,shade(skin,6));pg.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=pg;
      c.beginPath();c.ellipse(px,100*u,45*u,24*u,0,0,6.283);c.fill();
      // underside shadow (horizontal, not a full arc)
      var ug=c.createLinearGradient(0,114*u,0,132*u);
      ug.addColorStop(0,'rgba(0,0,0,0)');ug.addColorStop(0.55,'rgba(0,0,0,0.20)');ug.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=ug;
      c.beginPath();c.ellipse(px,123*u,40*u,8*u,0,0,6.283);c.fill();
      // nipple, subtle
      c.fillStyle='rgba(84,38,30,0.30)';
      c.beginPath();c.ellipse(px+sd*16*u,116*u,4.2*u,3*u,0,0,6.283);c.fill();
    });
    // sternum groove
    var stg=c.createLinearGradient(-6*u,90*u,6*u,90*u);
    stg.addColorStop(0,'rgba(0,0,0,0)');stg.addColorStop(0.5,'rgba(0,0,0,0.16)');stg.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=stg;c.fillRect(-6*u,88*u,12*u,54*u);
    // abs: soft blocks
    for(var ab=0;ab<3;ab++){
      for(var sd2=-1;sd2<=1;sd2+=2){
        var ax=sd2*12*u,ay=(142+ab*20)*u;
        var ag=c.createRadialGradient(ax-3*u,ay-4*u,1*u,ax,ay,14*u);
        ag.addColorStop(0,'rgba(255,246,232,0.16)');
        ag.addColorStop(0.55,'rgba(255,240,225,0.04)');
        ag.addColorStop(1,'rgba(0,0,0,0)');
        c.fillStyle=ag;c.beginPath();c.ellipse(ax,ay,12*u,8*u,0,0,6.283);c.fill();
        // soft shadow under each block
        var bg4=c.createLinearGradient(0,ay+5*u,0,ay+12*u);
        bg4.addColorStop(0,'rgba(0,0,0,0)');bg4.addColorStop(0.5,'rgba(0,0,0,0.07)');bg4.addColorStop(1,'rgba(0,0,0,0)');
        c.fillStyle=bg4;c.fillRect(ax-11*u,ay+5*u,22*u,7*u);
      }
    }
    // linea alba
    var la=c.createLinearGradient(-4*u,0,4*u,0);
    la.addColorStop(0,'rgba(0,0,0,0)');la.addColorStop(0.5,'rgba(0,0,0,0.13)');la.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=la;c.fillRect(-4*u,126*u,8*u,84*u);
    // obliques / serratus
    [-1,1].forEach(function(sd){
      var og=c.createLinearGradient(sd*40*u,0,sd*78*u,0);
      og.addColorStop(0,'rgba(0,0,0,0)');og.addColorStop(1,'rgba(0,0,0,0.32)');
      c.fillStyle=og;c.fillRect(Math.min(sd*40*u,sd*78*u),112*u,38*u,180*u);
    });
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='rgba(255,242,228,0.05)';c.lineWidth=3.4*u;
    c.beginPath();c.moveTo(-8*u,58*u);c.quadraticCurveTo(-26*u,60*u,-40*u,70*u);c.stroke();
    c.beginPath();c.moveTo(8*u,58*u);c.quadraticCurveTo(26*u,60*u,40*u,70*u);c.stroke();
    c.restore();
    c.restore();
    // ---------- trunks ----------
    var wg=c.createLinearGradient(0,226*u,0,242*u);
    wg.addColorStop(0,'#f4f1e8');wg.addColorStop(0.6,'#d6d1c3');wg.addColorStop(1,'#aca699');
    c.fillStyle=wg;
    c.beginPath();c.moveTo(-56*u,232*u);c.quadraticCurveTo(0,226*u,56*u,232*u);
    c.lineTo(56*u,243*u);c.quadraticCurveTo(0,237*u,-56*u,243*u);c.closePath();c.fill();
    var trg=c.createLinearGradient(-70*u,0,70*u,0);
    trg.addColorStop(0,shade(o.trunk,-50));trg.addColorStop(0.28,shade(o.trunk,10));
    trg.addColorStop(0.6,o.trunk);trg.addColorStop(1,shade(o.trunk,-42));
    c.fillStyle=trg;
    c.beginPath();c.moveTo(-56*u,243*u);c.lineTo(56*u,243*u);c.lineTo(62*u,300*u);c.lineTo(-62*u,300*u);c.closePath();c.fill();
    c.save();c.beginPath();c.rect(-64*u,238*u,128*u,64*u);c.clip();
    patFill(c,'satin2',TEX.satin,-64*u,238*u,128*u,64*u,0.30,0.16,'overlay');
    c.strokeStyle='rgba(0,0,0,0.13)';c.lineWidth=2.4*u;
    c.beginPath();c.moveTo(-26*u,246*u);c.quadraticCurveTo(-30*u,272*u,-27*u,300*u);c.stroke();
    c.beginPath();c.moveTo(26*u,246*u);c.quadraticCurveTo(30*u,272*u,27*u,300*u);c.stroke();
    c.restore();
    c.fillStyle=rgba(o.glove,0.8);
    c.fillRect(-58*u,245*u,116*u,3.4*u);

    // ---------- head ----------
    var hx2=-hurt*13*u*(o.hurtDir||1),hy2=-hurt*6*u;
    c.save();c.translate(hx2,hy2-18*u);c.rotate(-hurt*0.10*(o.hurtDir||1));
    // jawed skull silhouette
    c.beginPath();
    c.moveTo(0,-49*u);
    c.bezierCurveTo(22*u,-49*u,38*u,-38*u,40*u,-18*u);
    c.bezierCurveTo(41*u,-6*u,39*u,6*u,34*u,16*u);
    c.bezierCurveTo(30*u,26*u,22*u,34*u,12*u,39*u);
    c.bezierCurveTo(6*u,42*u,-6*u,42*u,-12*u,39*u);
    c.bezierCurveTo(-22*u,34*u,-30*u,26*u,-34*u,16*u);
    c.bezierCurveTo(-39*u,6*u,-41*u,-6*u,-40*u,-18*u);
    c.bezierCurveTo(-38*u,-38*u,-22*u,-49*u,0,-49*u);
    c.closePath();
    var hg=c.createRadialGradient(-6*u,-26*u,4*u,2*u,-6*u,62*u);
    hg.addColorStop(0,shade(skin,26));hg.addColorStop(0.32,shade(skin,12));
    hg.addColorStop(0.66,shade(skin,-2));hg.addColorStop(1,shade(skin,-50));
    c.fillStyle=hg;c.fill();
    // ears
    [-1,1].forEach(function(sd){
      var eg=c.createRadialGradient(sd*35*u,-2*u,1*u,sd*37*u,0,9*u);
      eg.addColorStop(0,shade(skin,4));eg.addColorStop(1,shade(skin,-44));
      c.fillStyle=eg;
      c.beginPath();c.ellipse(sd*37*u,0,6*u,9.4*u,sd*0.14,0,6.283);c.fill();
      c.strokeStyle='rgba(0,0,0,0.16)';c.lineWidth=1.2*u;
      c.beginPath();c.ellipse(sd*37*u,0,3.2*u,5.4*u,sd*0.14,0,6.283);c.stroke();
    });
    c.save();c.clip();
    patFill(c,'pore4',TEX.pore,-42*u,-52*u,84*u,100*u,0.26,0.05,'overlay');
    patFill(c,'mottle4',TEX.mottle,-42*u,-52*u,84*u,100*u,0.16,0.045,'overlay');
    // cheekbones
    [-1,1].forEach(function(sd){
      var cg=c.createRadialGradient(sd*26*u,4*u,1*u,sd*26*u,4*u,16*u);
      cg.addColorStop(0,'rgba(255,240,224,0.20)');cg.addColorStop(1,'rgba(255,240,224,0)');
      c.fillStyle=cg;c.beginPath();c.arc(sd*26*u,4*u,16*u,0,6.283);c.fill();
      var hc=c.createRadialGradient(sd*20*u,20*u,1*u,sd*20*u,20*u,14*u);
      hc.addColorStop(0,'rgba(110,48,36,0.18)');hc.addColorStop(1,'rgba(110,48,36,0)');
      c.fillStyle=hc;c.beginPath();c.arc(sd*20*u,20*u,14*u,0,6.283);c.fill();
    });
    // temple shadow
    [-1,1].forEach(function(sd){
      var tp=c.createRadialGradient(sd*32*u,-26*u,1*u,sd*32*u,-26*u,14*u);
      tp.addColorStop(0,'rgba(70,34,26,0.24)');tp.addColorStop(1,'rgba(70,34,26,0)');
      c.fillStyle=tp;c.beginPath();c.arc(sd*32*u,-26*u,14*u,0,6.283);c.fill();
    });
    // jaw shadow
    var jg2=c.createLinearGradient(0,22*u,0,43*u);
    jg2.addColorStop(0,'rgba(0,0,0,0)');jg2.addColorStop(1,'rgba(0,0,0,0.26)');
    c.fillStyle=jg2;c.fillRect(-40*u,22*u,80*u,22*u);
    c.restore();
    // hair
    c.fillStyle=o.hair;
    c.beginPath();
    c.moveTo(-39*u,-14*u);
    c.bezierCurveTo(-40*u,-40*u,-20*u,-49*u,0,-49*u);
    c.bezierCurveTo(20*u,-49*u,40*u,-40*u,39*u,-14*u);
    c.bezierCurveTo(36*u,-28*u,20*u,-34*u,0,-34*u);
    c.bezierCurveTo(-20*u,-34*u,-36*u,-28*u,-39*u,-14*u);
    c.closePath();c.fill();
    c.save();c.globalCompositeOperation='lighter';
    var shg=c.createRadialGradient(-8*u,-41*u,1*u,-5*u,-39*u,24*u);
    shg.addColorStop(0,'rgba(255,250,240,0.18)');shg.addColorStop(1,'rgba(255,250,240,0)');
    c.fillStyle=shg;c.beginPath();c.ellipse(-5*u,-39*u,22*u,9*u,-0.1,0,6.283);c.fill();c.restore();
    // brows
    var browY=-19*u-(o.tele?4*u:0);
    c.strokeStyle=rgba(o.hair,0.92);c.lineCap='round';c.lineWidth=3.8*u;
    c.beginPath();c.moveTo(-27*u,browY-1.6*u);c.quadraticCurveTo(-19*u,browY-4.4*u,-9*u,browY+0.6*u);c.stroke();
    c.beginPath();c.moveTo(27*u,browY-1.6*u);c.quadraticCurveTo(19*u,browY-4.4*u,9*u,browY+0.6*u);c.stroke();
    // eyes
    if(ko>0.35||hurt>0.55){
      c.strokeStyle='rgba(20,12,8,0.9)';c.lineWidth=3*u;
      [-18,18].forEach(function(e){var ex=e*u;
        c.beginPath();c.moveTo(ex-6*u,-4*u);c.lineTo(ex+6*u,4*u);c.moveTo(ex+6*u,-4*u);c.lineTo(ex-6*u,4*u);c.stroke();});
    }else{
      var blink=(Math.sin(t*0.9+1.3)>0.995)?0.12:1;
      [-18,18].forEach(function(ex0){
        var ex=ex0*u;
        var sg=c.createRadialGradient(ex,-7*u,1*u,ex,-7*u,11*u);
        sg.addColorStop(0,'rgba(50,24,20,0.24)');sg.addColorStop(1,'rgba(50,24,20,0)');
        c.fillStyle=sg;c.beginPath();c.arc(ex,-7*u,11*u,0,6.283);c.fill();
        c.save();c.translate(ex,-7*u);c.scale(1,blink);
        c.fillStyle='#efe9e3';
        c.beginPath();
        c.moveTo(-8*u,0.3*u);
        c.quadraticCurveTo(-1.6*u,-6.2*u,6.4*u,-0.5*u);
        c.quadraticCurveTo(0.4*u,5.2*u,-8*u,0.3*u);
        c.closePath();c.fill();
        var lsh=c.createLinearGradient(0,-6*u,0,0.6*u);
        lsh.addColorStop(0,'rgba(40,20,16,0.60)');lsh.addColorStop(1,'rgba(40,20,16,0)');
        c.fillStyle=lsh;c.beginPath();c.ellipse(0,-1.2*u,7.8*u,4.8*u,0,Math.PI,0);c.fill();
        var look=(o.lookX||0)*2.8*u;
        var ir=c.createRadialGradient(look-0.8*u,-1*u,0.3*u,look,-0.4*u,4.4*u);
        ir.addColorStop(0,'#6b4526');ir.addColorStop(0.6,'#3a2312');ir.addColorStop(1,'#0e0804');
        c.fillStyle=ir;c.beginPath();c.arc(look,-0.4*u,4.1*u,0,6.283);c.fill();
        c.fillStyle='#070402';c.beginPath();c.arc(look,-0.4*u,1.9*u,0,6.283);c.fill();
        c.fillStyle='rgba(255,255,255,0.92)';
        c.beginPath();c.arc(look-1.6*u,-1.9*u,1.1*u,0,6.283);c.fill();
        c.fillStyle='rgba(255,255,255,0.42)';
        c.beginPath();c.arc(look+1.3*u,0.9*u,0.6*u,0,6.283);c.fill();
        c.strokeStyle='rgba(24,14,9,0.92)';c.lineWidth=1.9*u;
        c.beginPath();c.moveTo(-7.8*u,0.1*u);c.quadraticCurveTo(-0.8*u,-7*u,7*u,0.3*u);c.stroke();
        c.strokeStyle='rgba(24,14,9,0.34)';c.lineWidth=1.1*u;
        c.beginPath();c.moveTo(-6.6*u,2.2*u);c.quadraticCurveTo(0,4.4*u,6.4*u,2.2*u);c.stroke();
        c.strokeStyle='rgba(255,255,255,0.36)';c.lineWidth=0.9*u;
        c.beginPath();c.moveTo(-5*u,2.9*u);c.quadraticCurveTo(0,4.2*u,5*u,2.9*u);c.stroke();
        c.restore();
      });
    }
    // nose
    var nb=c.createLinearGradient(-4*u,0,5*u,0);
    nb.addColorStop(0,'rgba(0,0,0,0.10)');nb.addColorStop(0.5,'rgba(255,255,255,0.06)');nb.addColorStop(1,'rgba(0,0,0,0.12)');
    c.fillStyle=nb;c.fillRect(-4*u,-4*u,9*u,20*u);
    var ntg=c.createRadialGradient(0,15*u,0.5*u,0,16*u,8*u);
    ntg.addColorStop(0,'rgba(255,246,236,0.34)');ntg.addColorStop(1,'rgba(255,240,230,0)');
    c.fillStyle=ntg;c.beginPath();c.arc(0,16*u,8*u,0,6.283);c.fill();
    c.fillStyle='rgba(40,16,14,0.48)';
    [-1,1].forEach(function(sd){
      c.beginPath();c.ellipse(sd*4.6*u,19.4*u,2.5*u,1.8*u,sd*0.2,0,6.283);c.fill();
    });
    c.strokeStyle='rgba(0,0,0,0.12)';c.lineWidth=1.7*u;
    c.beginPath();c.arc(-7.6*u,17.6*u,4*u,-0.5,1.6);c.stroke();
    c.beginPath();c.arc(7.6*u,17.6*u,4*u,1.55,3.6);c.stroke();
    // mouth
    if(hurt>0.26||ko>0.24){
      c.fillStyle='#4a0f18';
      c.beginPath();c.ellipse(0,31*u,10*u,7*u,0,0,6.283);c.fill();
      c.fillStyle='#e9e3dc';rr(c,-8.4*u,24.6*u,16.8*u,5*u,2.5*u);c.fill();
    }else{
      var mg=c.createLinearGradient(0,25*u,0,35*u);
      mg.addColorStop(0,'rgba(240,248,252,0.93)');mg.addColorStop(1,'rgba(178,202,218,0.92)');
      c.fillStyle=mg;rr(c,-9.6*u,25.4*u,19.2*u,7.4*u,3.6*u);c.fill();
      c.strokeStyle='rgba(120,150,170,0.40)';c.lineWidth=1*u;rr(c,-9.6*u,25.4*u,19.2*u,7.4*u,3.6*u);c.stroke();
      c.strokeStyle='rgba(255,255,255,0.75)';c.lineWidth=0.8*u;
      c.beginPath();c.moveTo(-6.4*u,27.4*u);c.quadraticCurveTo(0,28.6*u,6.4*u,27.4*u);c.stroke();
    }
    // chin crease
    c.strokeStyle='rgba(0,0,0,0.08)';c.lineWidth=1.5*u;
    c.beginPath();c.moveTo(-6*u,38*u);c.quadraticCurveTo(0,40.4*u,6*u,38*u);c.stroke();
    // stubble
    c.save();
    c.beginPath();c.ellipse(0,0,40*u,46*u,0,0,6.283);c.clip();
    patFill(c,'pore5',TEX.pore,-28*u,14*u,56*u,32*u,0.3,0.045,'overlay');
    c.restore();
    // bruising
    if(bruise>0.16){
      [-1,1].forEach(function(sd){
        var bg3=c.createRadialGradient(sd*20*u,-2*u,1*u,sd*20*u,-2*u,15*u);
        bg3.addColorStop(0,'rgba(96,40,120,'+(0.08+bruise*0.26)+')');
        bg3.addColorStop(1,'rgba(96,40,120,0)');
        c.fillStyle=bg3;c.beginPath();c.arc(sd*20*u,-2*u,15*u,0,6.283);c.fill();
      });
      var rg3=c.createRadialGradient(4*u,21*u,1*u,4*u,21*u,10*u);
      rg3.addColorStop(0,'rgba(180,34,44,'+(bruise*0.30)+')');
      rg3.addColorStop(1,'rgba(180,34,44,0)');
      c.fillStyle=rg3;c.beginPath();c.arc(4*u,21*u,10*u,0,6.283);c.fill();
    }
    // sweat
    if(o.sweat){
      for(var sw=0;sw<9;sw++){
        var sx=Math.sin(t*1.4+sw*1.7)*32*u;
        var sy=-42*u+((t*22+sw*13)%64)*u;
        var al=0.40+0.36*Math.sin(t*2.6+sw*1.1);
        c.fillStyle='rgba(214,238,255,'+(al*0.75)+')';
        c.beginPath();c.ellipse(sx,sy,1.9*u,2.7*u,0,0,6.283);c.fill();
        c.fillStyle='rgba(255,255,255,'+(al*0.9)+')';
        c.beginPath();c.arc(sx-0.55*u,sy-0.85*u,0.65*u,0,6.283);c.fill();
      }
    }
    c.restore();
    drawFoeArm(c,o,-1,u,false);
    drawFoeArm(c,o,1,u,false);
    c.restore();
  }
  function drawFoeArm(c,o,side,u,back){
    var p=o.punch,isPunch=p&&((p.hand==='lead'&&side<0)||(p.hand==='rear'&&side>0));
    var guard=o.guard||0;
    var shX=side*62*u,shY=78*u;
    var gx=side*40*u,gy=98*u,gr=26*u;
    if(guard>0){gx=lerp(gx,side*19*u,guard);gy=lerp(gy,38*u,guard);gr=lerp(gr,29*u,guard);}
    gx+=Math.sin(o.t*7+(side>0?0.7:0))*2.4*u;gy+=Math.cos(o.t*7+(side>0?0.7:0))*2.4*u;
    var ex=side*82*u,ey=150*u;
    if(isPunch){
      var k=p.k,ext=easeOut(Math.min(1,k*1.12))*(k>0.84?1-(k-0.84)/0.16*0.94:1);
      if(p.windup>0){gx+=side*p.windup*22*u;gy+=p.windup*(p.type==='upper'?28:8)*u;gr*=1-p.windup*0.12;}
      else{
        var tx=side*10*u,ty=(p.type==='body'?136:p.type==='upper'?54:20)*u;
        if(p.type==='hook'){tx=side*(70-ext*60)*u;ty=(24+Math.sin(ext*Math.PI)*28)*u;}
        gx=lerp(gx,tx,ext);gy=lerp(gy,ty,ext);
        gr=26*u*(1+ext*ext*2.4);
        ex=lerp(ex,gx,ext*0.6);ey=lerp(ey,gy+30*u,ext*0.6);
      }
    }
    if(o.hurt>0){gx+=side*o.hurt*12*u;gy+=o.hurt*16*u;}
    if(o.ko>0){gx=side*74*u;gy=182*u;}
    var skin=back?shade(o.skin,-26):o.skin;
    limb(c,[[shX,shY],[ex,ey],[gx,gy]],[32*u,24*u,21*u],skin,!back);
    if(!back){
      var dg=c.createRadialGradient(shX-6*u,shY-6*u,2*u,shX,shY,22*u);
      dg.addColorStop(0,shade(o.skin,20));dg.addColorStop(0.55,shade(o.skin,0));dg.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=dg;ell(c,shX,shY,18*u,15*u);c.fill();
    }
    if(isPunch&&p.k>0.12&&p.k<0.75){
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=0.12;
      var smg=c.createLinearGradient(shX,shY,gx,gy);
      smg.addColorStop(0,'rgba(255,255,255,0)');smg.addColorStop(1,'rgba(255,250,240,0.9)');
      c.strokeStyle=smg;c.lineWidth=15*u;c.lineCap='round';
      c.beginPath();c.moveTo(lerp(shX,gx,0.55),lerp(shY,gy,0.55));c.lineTo(gx,gy);c.stroke();c.restore();
    }
    var dax=gx-ex,day=gy-ey;
    glove(c,gx,gy,gr,o.glove,Math.atan2(day,dax),side>0?-1:1,back?0.45:1);
    if(isPunch&&p.k>0.25&&p.k<0.9){
      c.save();c.globalCompositeOperation='lighter';
      c.strokeStyle='rgba(255,255,255,0.22)';c.lineWidth=1.6*u;
      for(var i=0;i<5;i++){
        var a=rnd(0,6.283);
        c.beginPath();
        c.moveTo(gx+Math.cos(a)*gr*1.18,gy+Math.sin(a)*gr*1.18);
        c.lineTo(gx+Math.cos(a)*gr*1.7,gy+Math.sin(a)*gr*1.7);c.stroke();
      }
      c.restore();
    }
  }

  /* ================= MY GLOVES (1인칭) ================= */
  function myGlove(c,side,o){
    var baseX=side<0?86:304,baseY=664;
    var x=baseX-(o.slip||0)*34,y=baseY+(o.duck||0)*28+Math.sin(o.t*7+(side>0?0.7:0))*3;
    var r=52;
    if(o.guard>0){x=lerp(x,side<0?126:264,o.guard);y=lerp(y,556,o.guard);r=lerp(r,58,o.guard);}
    var p=o.punch,punching=false;
    if(p&&((p.hand==='lead'&&side<0)||(p.hand==='rear'&&side>0))){
      punching=true;
      var k=p.k,ext=easeOut(Math.min(1,k*1.15))*(k>0.82?1-(k-0.82)/0.18*0.94:1);
      var tx=195+side*14,ty=334;
      if(p.type==='hook'){tx=195-side*6;ty=326;x=lerp(x,side<0?62:328,Math.sin(Math.min(1,k*1.4)*Math.PI)*0.55);y=lerp(y,470,ext*0.5);}
      if(p.type==='upper'){ty=306;x=lerp(x,195,ext*0.8);y=lerp(y+42,ty,ext*ext);}
      else if(p.type==='body'){ty=452;x=lerp(x,tx,ext);y=lerp(y,ty,ext);}
      else{x=lerp(x,tx,ext);y=lerp(y,ty,ext);}
      r=52*(1-ext*0.38);
    }
    // forearm
    var ax=baseX,ay=812;
    var cxp=(ax+x)/2+(punching?-8:side*6),cyp=(ay+y)/2+22;
    var fg=c.createLinearGradient(ax-26,ay,x+20,y);
    fg.addColorStop(0,'#a86a42');fg.addColorStop(0.35,'#dfa176');fg.addColorStop(0.72,'#c4855a');fg.addColorStop(1,'#9c5f3c');
    c.strokeStyle=fg;c.lineWidth=34;c.lineCap='round';
    c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(cxp,cyp,x,y+r*0.68);c.stroke();
    c.save();c.globalCompositeOperation='lighter';
    c.strokeStyle='rgba(255,240,225,0.12)';c.lineWidth=8;
    c.beginPath();c.moveTo(ax-9,ay);c.quadraticCurveTo(cxp-11,cyp,x-8,y+r*0.6);c.stroke();c.restore();
    c.strokeStyle='rgba(110,54,36,0.15)';c.lineWidth=2;
    c.beginPath();c.moveTo(ax+5,ay-8);c.quadraticCurveTo(cxp+5,cyp,x+6,y+r*0.5);c.stroke();
    // wrist wrap
    c.save();c.translate(x,y+r*0.60);
    var wg=c.createLinearGradient(0,-12,0,12);
    wg.addColorStop(0,'#fbf8f0');wg.addColorStop(1,'#bdb6a6');
    c.fillStyle=wg;rr(c,-r*0.58,-r*0.26,r*1.16,r*0.40,r*0.09);c.fill();
    c.strokeStyle='rgba(90,80,66,0.30)';c.lineWidth=1.2;
    for(var i2=0;i2<3;i2++){
      c.beginPath();c.moveTo(-r*0.54,-r*0.20+i2*r*0.12);c.lineTo(r*0.54,-r*0.17+i2*r*0.12);c.stroke();
    }
    c.restore();
    glove(c,x,y,r,'#c9202c',-Math.PI/2+side*0.20,side<0?1:-1);
    return {x:x,y:y,r:r};
  }
  /* ================= POST ================= */
  var bloomC=null;
  function post(c,SC){
    var pw=c.canvas.width,ph=c.canvas.height;
    c.save();c.setTransform(1,0,0,1,0,0);
    var bw=Math.max(16,Math.round(pw/6)),bh=Math.max(16,Math.round(ph/6));
    if(!bloomC)bloomC=mk(bw,bh);
    else if(bloomC.width!==bw||bloomC.height!==bh){bloomC.width=bw;bloomC.height=bh;}
    var b=bloomC.getContext('2d');
    b.clearRect(0,0,bw,bh);
    b.drawImage(SC,0,0,bw,bh);
    c.globalCompositeOperation='lighter';
    c.globalAlpha=0.13;c.drawImage(bloomC,0,0,pw,ph);
    c.globalAlpha=0.06;c.drawImage(bloomC,-3,-3,pw*1.008,ph*1.008);
    // film grain
    c.globalCompositeOperation='overlay';c.globalAlpha=0.05;
    var offX=(Math.random()*128)|0,offY=(Math.random()*128)|0;
    c.translate(-offX,-offY);
    c.fillStyle=pat(c,'grain',TEX.grain);
    c.fillRect(offX,offY,pw,ph);
    c.setTransform(1,0,0,1,0,0);
    // colour grade: cool shadows, warm highlights
    c.globalCompositeOperation='soft-light';c.globalAlpha=0.22;
    var gg=c.createLinearGradient(0,0,0,ph);
    gg.addColorStop(0,'#22315c');gg.addColorStop(0.55,'#1d1522');gg.addColorStop(1,'#4e2414');
    c.fillStyle=gg;c.fillRect(0,0,pw,ph);
    // vignette
    c.globalCompositeOperation='source-over';c.globalAlpha=1;
    var vg=c.createRadialGradient(pw/2,ph*0.46,ph*0.26,pw/2,ph*0.46,ph*0.78);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(0.6,'rgba(0,0,0,0.18)');vg.addColorStop(1,'rgba(0,0,0,0.56)');
    c.fillStyle=vg;c.fillRect(0,0,pw,ph);
    c.restore();
  }
  initTex();
  return{bg:bg,ring:ring,frontRopes:frontRopes,boxer:boxer,foeFront:foeFront,myGlove:myGlove,glove:glove,shade:shade,OPP:OPP,neck:neck,
    post:post,
    player:function(c,o){boxer(c,o);},boss:function(c,o){foeFront(c,o);},creature:function(c,o){boxer(c,o);}};
})();
window.GameSprites=GameSprites;
})();
