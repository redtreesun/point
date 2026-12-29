/* #100 협동 탈출 방 v2 — 스프라이트/FX 추출본 (게임 파일과 동일 코드) */
(function(){
const W=390,H=800;
let ctx=(typeof window!=='undefined'&&window.__pointCtx)||null;
function __setCtx(c){ctx=c;}
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const TAU=Math.PI*2;
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function ell(x,y,rx,ry){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);}
function lg(x0,y0,x1,y1,stops){const g=ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
function rg(x,y,r,stops){const g=ctx.createRadialGradient(x,y,0,x,y,r);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
/* 질감 노이즈 패턴 (1회 생성) */
const noiseCv=document.createElement('canvas');noiseCv.width=noiseCv.height=140;
(function(){const n=noiseCv.getContext('2d'),im=n.createImageData(140,140);
 for(let i=0;i<im.data.length;i+=4){const v=110+Math.random()*90;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}
 n.putImageData(im,0,0);})();
let noisePat=null;function __noise(){if(!noisePat&&ctx)noisePat=ctx.createPattern(noiseCv,'repeat');return noisePat;}
/* 원근 변환: 바닥 y 268(뒤)~648(앞), 뒤쪽일수록 좁아짐 */
const FLOOR={top:268,bot:648,cx:195};
function persp(x,y){const t=clamp((y-FLOOR.top)/(FLOOR.bot-FLOOR.top),0,1);
 const s=lerp(.74,1.06,t);return{x:FLOOR.cx+(x-FLOOR.cx)*s,y:y,s:s,t:t};}

/* ================= 스프라이트 (코드 그림) ================= */
window.GameSprites=(function(){
 function shadow(x,y,rx,alpha){ctx.save();ctx.globalAlpha=alpha==null?.4:alpha;
  ctx.fillStyle=rg(x,y,rx,[[0,'rgba(0,0,0,.75)'],[1,'rgba(0,0,0,0)']]);
  ell(x,y,rx,rx*.32);ctx.fill();ctx.restore();}
 /* --- 방: 벽·바닥·조명·소품 --- */
 function room(st,t,flicker){
  const hue=st.hue;
  /* 천장/뒷벽 */
  ctx.fillStyle=lg(0,120,0,300,[[0,'#0a0f16'],[.55,'#141d29'],[1,'#1b2735']]);
  ctx.fillRect(0,118,W,190);
  /* 벽 패널 라인 */
  ctx.strokeStyle='rgba(120,160,200,.10)';ctx.lineWidth=1;
  for(let i=0;i<7;i++){const x=18+i*59;ctx.beginPath();ctx.moveTo(x,128);ctx.lineTo(x-8,286);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(0,196);ctx.lineTo(W,196);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,248);ctx.lineTo(W,248);ctx.stroke();
  /* 벽 질감 */
  ctx.save();ctx.globalAlpha=.05;ctx.fillStyle=__noise();ctx.fillRect(0,118,W,190);ctx.restore();
  /* 측면 벽 (원근) */
  ctx.fillStyle=lg(0,0,70,0,[[0,'#070b11'],[1,'rgba(20,30,44,0)']]);
  ctx.beginPath();ctx.moveTo(0,118);ctx.lineTo(64,268);ctx.lineTo(6,648);ctx.lineTo(0,648);ctx.closePath();ctx.fill();
  ctx.fillStyle=lg(W,0,W-70,0,[[0,'#070b11'],[1,'rgba(20,30,44,0)']]);
  ctx.beginPath();ctx.moveTo(W,118);ctx.lineTo(W-64,268);ctx.lineTo(W-6,648);ctx.lineTo(W,648);ctx.closePath();ctx.fill();
  /* 배관 */
  ctx.strokeStyle='#2a3a4c';ctx.lineWidth=7;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(26,150);ctx.lineTo(26,300);ctx.stroke();
  ctx.beginPath();ctx.moveTo(364,150);ctx.lineTo(364,300);ctx.stroke();
  ctx.strokeStyle='rgba(190,220,255,.16)';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(23,150);ctx.lineTo(23,300);ctx.stroke();
  ctx.beginPath();ctx.moveTo(361,150);ctx.lineTo(361,300);ctx.stroke();
  /* 환풍구 */
  [86,286].forEach(x=>{ctx.fillStyle='#0d141f';rr(x,158,34,24,3);ctx.fill();
   ctx.strokeStyle='rgba(150,190,230,.25)';ctx.lineWidth=1;rr(x,158,34,24,3);ctx.stroke();
   for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(x+4,164+i*5);ctx.lineTo(x+30,164+i*5);ctx.stroke();}});
  /* 경고 표지 */
  ctx.save();ctx.translate(330,222);ctx.rotate(.04);
  ctx.fillStyle='#c9a227';ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(11,9);ctx.lineTo(-11,9);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1a1405';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('!',0,7);ctx.restore();
  /* 바닥 (원근 타일) */
  const fl=ctx.createLinearGradient(0,FLOOR.top,0,FLOOR.bot);
  fl.addColorStop(0,'#232f3e');fl.addColorStop(.45,'#2c3a4c');fl.addColorStop(1,'#1a2534');
  ctx.fillStyle=fl;ctx.beginPath();
  ctx.moveTo(64,FLOOR.top);ctx.lineTo(W-64,FLOOR.top);ctx.lineTo(W-6,FLOOR.bot);ctx.lineTo(6,FLOOR.bot);ctx.closePath();ctx.fill();
  ctx.save();ctx.clip();
  /* 타일 격자 */
  ctx.strokeStyle='rgba(140,180,225,.13)';ctx.lineWidth=1;
  for(let i=0;i<=8;i++){const x=30+i*41.25,a=persp(x,FLOOR.top),b=persp(x,FLOOR.bot);
   ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
  for(let i=0;i<=9;i++){const y=FLOOR.top+Math.pow(i/9,1.35)*(FLOOR.bot-FLOOR.top);
   const a=persp(20,y),b=persp(370,y);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
  /* 바닥 질감·얼룩 */
  ctx.globalAlpha=.07;ctx.fillStyle=__noise();ctx.fillRect(0,FLOOR.top,W,FLOOR.bot-FLOOR.top);ctx.globalAlpha=1;
  ctx.fillStyle='rgba(6,10,16,.35)';
  ell(110,560,66,15);ctx.fill();ell(300,470,52,12);ctx.fill();ell(205,625,90,17);ctx.fill();
  /* 중앙 가이드 라인 */
  ctx.strokeStyle='rgba(70,140,220,.35)';ctx.lineWidth=3;ctx.setLineDash([16,12]);
  ctx.beginPath();const ga=persp(195,300),gb=persp(195,648);ctx.moveTo(ga.x,ga.y);ctx.lineTo(gb.x,gb.y);ctx.stroke();
  ctx.setLineDash([]);
  /* 물웅덩이 반사광 */
  const pud=rg(205,618,110,[[0,'rgba(150,200,255,.16)'],[1,'rgba(150,200,255,0)']]);
  ctx.fillStyle=pud;ell(205,618,110,22);ctx.fill();
  ctx.restore();
  /* 천장 조명 3구 + 빛 원뿔 */
  [78,195,312].forEach((x,i)=>{
   const fl2=(i===1&&flicker)?(.55+.45*Math.abs(Math.sin(t*37))):1;
   ctx.save();ctx.globalCompositeOperation='lighter';
   const cone=ctx.createLinearGradient(0,140,0,470);
   cone.addColorStop(0,'rgba(255,226,160,'+(.20*fl2)+')');cone.addColorStop(1,'rgba(255,226,160,0)');
   ctx.fillStyle=cone;ctx.beginPath();ctx.moveTo(x-13,146);ctx.lineTo(x+13,146);
   ctx.lineTo(x+86,470);ctx.lineTo(x-86,470);ctx.closePath();ctx.fill();
   ctx.fillStyle=rg(x,430,86,[[0,'rgba(255,230,170,'+(.13*fl2)+')'],[1,'rgba(255,230,170,0)']]);
   ell(x,430,86,26);ctx.fill();ctx.restore();
   ctx.fillStyle='#0c1219';rr(x-17,132,34,13,4);ctx.fill();
   ctx.fillStyle='rgba(255,238,190,'+fl2+')';rr(x-13,141,26,5,2);ctx.fill();
   ctx.save();ctx.globalCompositeOperation='lighter';
   ctx.fillStyle=rg(x,143,34,[[0,'rgba(255,240,200,'+(.55*fl2)+')'],[1,'rgba(255,240,200,0)']]);
   ell(x,143,34,16);ctx.fill();ctx.restore();
  });
  /* 시설 이름 간판 */
  ctx.fillStyle='rgba(10,18,28,.75)';rr(128,120,134,20,6);ctx.fill();
  ctx.strokeStyle='hsla('+hue+',80%,65%,.5)';ctx.lineWidth=1;rr(128,120,134,20,6);ctx.stroke();
  ctx.fillStyle='#bfe2ff';ctx.font='bold 11px sans-serif';ctx.textAlign='center';
  ctx.fillText(st.name,195,134);
 }
 /* --- 장애물: 상자·드럼통·콘솔 --- */
 function obstacle(o,t){
  const p=persp(o.x+o.w/2,o.y+o.h),s=p.s,w=o.w*s,h=o.h*s;
  shadow(p.x,p.y+3,w*.62,.45);
  if(o.kind==='crate'){
   const bh=h*1.5;
   ctx.fillStyle=lg(p.x-w/2,p.y-bh,p.x+w/2,p.y,[[0,'#4a5a6c'],[.5,'#36465a'],[1,'#232f40']]);
   rr(p.x-w/2,p.y-bh,w,bh,4*s);ctx.fill();
   ctx.strokeStyle='rgba(170,205,240,.35)';ctx.lineWidth=1.4*s;rr(p.x-w/2,p.y-bh,w,bh,4*s);ctx.stroke();
   ctx.strokeStyle='rgba(10,16,24,.55)';
   ctx.beginPath();ctx.moveTo(p.x-w/2,p.y-bh);ctx.lineTo(p.x+w/2,p.y);ctx.moveTo(p.x+w/2,p.y-bh);ctx.lineTo(p.x-w/2,p.y);ctx.stroke();
   ctx.fillStyle='rgba(255,209,102,.85)';ctx.font='bold '+(9*s)+'px sans-serif';ctx.textAlign='center';
   ctx.fillText('LAB-'+(o.tag||'07'),p.x,p.y-bh*.45);
  }else if(o.kind==='barrel'){
   const bh=h*1.9;
   ctx.fillStyle=lg(p.x-w/2,0,p.x+w/2,0,[[0,'#1d3a52'],[.35,'#3d6b94'],[.55,'#5b8ab5'],[1,'#16293c']]);
   rr(p.x-w/2,p.y-bh,w,bh,w*.28);ctx.fill();
   ctx.strokeStyle='rgba(8,14,22,.6)';ctx.lineWidth=2*s;
   [.25,.55,.85].forEach(f=>{ctx.beginPath();ctx.ellipse(p.x,p.y-bh*f,w/2,w*.13,0,0,Math.PI);ctx.stroke();});
   ctx.fillStyle='rgba(255,190,80,.9)';ctx.font='bold '+(10*s)+'px sans-serif';ctx.textAlign='center';
   ctx.fillText('⚠',p.x,p.y-bh*.5);
  }else{ /* console */
   const bh=h*1.35;
   ctx.fillStyle=lg(p.x-w/2,p.y-bh,p.x+w/2,p.y,[[0,'#2c3e54'],[1,'#16222f']]);
   rr(p.x-w/2,p.y-bh,w,bh,5*s);ctx.fill();
   ctx.strokeStyle='rgba(140,200,255,.4)';ctx.lineWidth=1.2*s;rr(p.x-w/2,p.y-bh,w,bh,5*s);ctx.stroke();
   const scr=lg(p.x-w/2,p.y-bh,p.x+w/2,p.y-bh*.4,[[0,'#0a2e3d'],[1,'#0e4a5e']]);
   ctx.fillStyle=scr;rr(p.x-w*.4,p.y-bh*.92,w*.8,bh*.5,3*s);ctx.fill();
   ctx.strokeStyle='rgba(80,255,220,.75)';ctx.lineWidth=1.4*s;ctx.beginPath();
   for(let i=0;i<=12;i++){const xx=p.x-w*.36+w*.72*i/12;
    const yy=p.y-bh*.67+Math.sin(t*4+i*1.3+o.x)*bh*.13*(i%3?1:.3);
    i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();
   for(let i=0;i<4;i++){ctx.fillStyle=['#ff5d5d','#ffd166','#5dff8f','#5db9ff'][(i+((t*2)|0))%4];
    ell(p.x-w*.3+i*w*.2,p.y-bh*.22,2.6*s,2.6*s);ctx.fill();}
  }
 }
 /* --- EXIT 문 --- */
 function exitGate(x,y,open,keysGot,keysNeed,t){
  const p=persp(x,y),s=p.s,w=104*s,h=118*s,top=p.y-h;
  shadow(p.x,p.y+4,w*.66,.5);
  /* 프레임 */
  ctx.fillStyle=lg(p.x-w/2,top,p.x+w/2,p.y,[[0,'#3d4f63'],[.5,'#27384c'],[1,'#17242f']]);
  rr(p.x-w/2-9*s,top-8*s,w+18*s,h+10*s,8*s);ctx.fill();
  ctx.strokeStyle='rgba(160,205,250,.45)';ctx.lineWidth=1.6*s;rr(p.x-w/2-9*s,top-8*s,w+18*s,h+10*s,8*s);ctx.stroke();
  /* 내부 */
  const inner=open?lg(0,top,0,p.y,[[0,'#b8ffd9'],[.6,'#4fe3a0'],[1,'#1d9e6b']])
                  :lg(0,top,0,p.y,[[0,'#101a26'],[1,'#1c2a3a']]);
  ctx.fillStyle=inner;rr(p.x-w/2,top,w,h,5*s);ctx.fill();
  if(open){ctx.save();ctx.globalCompositeOperation='lighter';
   ctx.fillStyle=rg(p.x,p.y-h*.45,w,[[0,'rgba(140,255,200,.5)'],[1,'rgba(140,255,200,0)']]);
   ell(p.x,p.y-h*.45,w,w*.8);ctx.fill();ctx.restore();
   ctx.fillStyle='rgba(255,255,255,.85)';ctx.font='bold '+(13*s)+'px sans-serif';ctx.textAlign='center';
   ctx.fillText('탈출 가능!',p.x,p.y-h*.42);
  }else{
   /* 철창 */
   ctx.strokeStyle='rgba(190,220,250,.5)';ctx.lineWidth=3.4*s;
   for(let i=0;i<6;i++){const bx=p.x-w/2+10*s+i*(w-20*s)/5;
    ctx.beginPath();ctx.moveTo(bx,top+6*s);ctx.lineTo(bx,p.y-6*s);ctx.stroke();}
   ctx.lineWidth=4*s;ctx.beginPath();ctx.moveTo(p.x-w/2+4*s,p.y-h*.52);ctx.lineTo(p.x+w/2-4*s,p.y-h*.52);ctx.stroke();
  }
  /* 경고 스트라이프 */
  ctx.save();rr(p.x-w/2-9*s,p.y-2*s,w+18*s,9*s,3*s);ctx.clip();
  for(let i=-2;i<12;i++){ctx.fillStyle=i%2?'#151a20':'#d8a81e';
   ctx.save();ctx.translate(p.x-w/2+i*13*s,p.y-2*s);ctx.rotate(.6);ctx.fillRect(0,-6*s,7*s,22*s);ctx.restore();}
  ctx.restore();
  /* EXIT 간판 */
  const glow=.75+.25*Math.sin(t*3);
  ctx.fillStyle='rgba(6,16,26,.92)';rr(p.x-44*s,top-34*s,88*s,27*s,6*s);ctx.fill();
  ctx.strokeStyle=open?'rgba(90,255,180,'+glow+')':'rgba(90,200,255,'+glow+')';
  ctx.lineWidth=1.6*s;rr(p.x-44*s,top-34*s,88*s,27*s,6*s);ctx.stroke();
  ctx.save();ctx.shadowColor=open?'#4fe3a0':'#54c8ff';ctx.shadowBlur=12*s;
  ctx.fillStyle=open?'#a9ffd2':'#aee4ff';ctx.font='bold '+(16*s)+'px sans-serif';ctx.textAlign='center';
  ctx.fillText((open?'🔓 ':'🔒 ')+'EXIT',p.x,top-15*s);ctx.restore();
  ctx.fillStyle='#ffd98a';ctx.font='bold '+(11*s)+'px sans-serif';
  ctx.fillText('열쇠 '+keysGot+'/'+keysNeed,p.x,top+16*s);
 }
 /* --- 스위치 발판 --- */
 function switchPad(x,y,on,t,label){
  const p=persp(x,y),s=p.s;
  ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.fillStyle=rg(p.x,p.y,52*s,[[0,on?'rgba(255,210,90,.5)':'rgba(255,180,70,.22)'],[1,'rgba(255,180,70,0)']]);
  ell(p.x,p.y,52*s,17*s);ctx.fill();ctx.restore();
  ctx.fillStyle=lg(p.x-34*s,p.y-10*s,p.x+34*s,p.y+10*s,[[0,'#3a4656'],[1,'#1c2632']]);
  ell(p.x,p.y,36*s,13*s);ctx.fill();
  ctx.strokeStyle='rgba(180,210,240,.4)';ctx.lineWidth=1.4*s;ell(p.x,p.y,36*s,13*s);ctx.stroke();
  const press=on?2.5*s:0;
  ctx.fillStyle=on?lg(0,p.y-12*s,0,p.y+8*s,[[0,'#ffe9a8'],[.6,'#ffb93d'],[1,'#d97e12']])
                  :lg(0,p.y-12*s,0,p.y+8*s,[[0,'#ffd98a'],[.6,'#e8a83d'],[1,'#a86a14']]);
  ell(p.x,p.y-3*s+press,28*s,10.5*s);ctx.fill();
  ctx.strokeStyle='rgba(90,50,5,.55)';ell(p.x,p.y-3*s+press,28*s,10.5*s);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,'+(.35+.3*Math.sin(t*4))+')';
  ell(p.x-9*s,p.y-7*s+press,9*s,3*s);ctx.fill();
  if(on){ctx.save();ctx.globalCompositeOperation='lighter';
   ctx.strokeStyle='rgba(255,220,120,'+(.6+.4*Math.sin(t*8))+')';ctx.lineWidth=2*s;
   ell(p.x,p.y,40*s+3*s*Math.sin(t*8),15*s);ctx.stroke();ctx.restore();}
  ctx.fillStyle='#ffe1a0';ctx.font='bold '+(11*s)+'px sans-serif';ctx.textAlign='center';
  ctx.fillText(label||'스위치',p.x,p.y-24*s);
 }
 /* --- 열쇠 --- */
 function key(x,y,t,got){
  if(got)return;const p=persp(x,y),s=p.s,bob=Math.sin(t*3+x)*4*s;
  ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.fillStyle=rg(p.x,p.y-26*s+bob,40*s,[[0,'rgba(255,215,110,.55)'],[1,'rgba(255,215,110,0)']]);
  ell(p.x,p.y-26*s+bob,40*s,40*s);ctx.fill();ctx.restore();
  shadow(p.x,p.y+3,16*s,.35);
  ctx.save();ctx.translate(p.x,p.y-28*s+bob);ctx.rotate(-.5+Math.sin(t*2.2)*.14);ctx.scale(s,s);
  ctx.strokeStyle='#c98f16';ctx.lineWidth=6;ctx.lineCap='round';
  ctx.beginPath();ctx.arc(-13,0,8.5,0,TAU);ctx.stroke();
  ctx.strokeStyle='#ffd166';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(-13,0,8.5,0,TAU);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(19,0);ctx.stroke();
  ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(12,8);ctx.moveTo(19,0);ctx.lineTo(19,10);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,230,.9)';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(-5,-2);ctx.lineTo(18,-2);ctx.stroke();
  ctx.restore();
  /* 반짝임 */
  for(let i=0;i<3;i++){const a=t*2.4+i*2.1,sx=p.x+Math.cos(a)*24*s,sy=p.y-30*s+bob+Math.sin(a)*13*s;
   ctx.save();ctx.globalAlpha=.5+.5*Math.sin(t*6+i*2);ctx.fillStyle='#fff3c4';
   ctx.beginPath();ctx.moveTo(sx,sy-5*s);ctx.lineTo(sx+1.6*s,sy-1.6*s);ctx.lineTo(sx+5*s,sy);
   ctx.lineTo(sx+1.6*s,sy+1.6*s);ctx.lineTo(sx,sy+5*s);ctx.lineTo(sx-1.6*s,sy+1.6*s);
   ctx.lineTo(sx-5*s,sy);ctx.lineTo(sx-1.6*s,sy-1.6*s);ctx.closePath();ctx.fill();ctx.restore();}
 }
 /* --- 캐릭터 (상세) --- */
 function character(c,t,active){
  const p=persp(c.x,c.y),s=p.s*(c.scale||1);
  const walk=c.moving?Math.sin(c.walkPhase):0;
  const bob=c.moving?Math.abs(Math.sin(c.walkPhase))*2.4*s:Math.sin(t*2.4+c.seed)*.8*s;
  const dir=c.face; /* -1 왼쪽, 1 오른쪽 */
  shadow(p.x,p.y+3,21*s,.5);
  /* 젖은 바닥 반사 */
  ctx.save();ctx.globalAlpha=.13;ctx.translate(p.x,p.y+4*s);ctx.scale(1,-.42);
  ctx.fillStyle=c.coat;rr(-11*s,-58*s,22*s,42*s,9*s);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(p.x,p.y-bob);ctx.scale(dir*s,s);
  const stunned=c.stunT>0;
  /* 다리 */
  ctx.lineCap='round';
  [[-6,walk],[6,-walk]].forEach((L,i)=>{
   const hipX=L[0],swing=L[1]*9,lift=Math.max(0,L[1])*4;
   ctx.strokeStyle=i?'#26313f':'#1d2733';ctx.lineWidth=8.5;
   ctx.beginPath();ctx.moveTo(hipX,-24);ctx.lineTo(hipX+swing*.55,-12-lift);ctx.lineTo(hipX+swing,-2-lift);ctx.stroke();
   ctx.fillStyle='#141a22';ell(hipX+swing+2.5,-2-lift,6.5,3.4);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.75)';ell(hipX+swing+5,-3.4-lift,2.4,1.3);ctx.fill();
  });
  /* 뒤쪽 팔 */
  const armSwing=c.moving?-walk*8:Math.sin(t*2.4+c.seed)*2;
  ctx.strokeStyle=c.coatDark;ctx.lineWidth=7.5;
  ctx.beginPath();ctx.moveTo(-8,-46);ctx.lineTo(-12+armSwing*.5,-32);ctx.lineTo(-10+armSwing,-20);ctx.stroke();
  ctx.fillStyle=c.skin;ell(-10+armSwing,-19,3.6,3.6);ctx.fill();
  /* 몸통 코트 */
  const body=lg(-14,-56,14,-18,[[0,c.coatLight],[.45,c.coat],[1,c.coatDark]]);
  ctx.fillStyle=body;
  ctx.beginPath();ctx.moveTo(-12,-54);ctx.quadraticCurveTo(0,-59,12,-54);
  ctx.quadraticCurveTo(14,-36,11,-20);ctx.quadraticCurveTo(0,-16,-11,-20);
  ctx.quadraticCurveTo(-14,-36,-12,-54);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(6,10,16,.45)';ctx.lineWidth=1.2;ctx.stroke();
  /* 지퍼·주머니·벨트 */
  ctx.strokeStyle='rgba(10,16,24,.55)';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(1,-54);ctx.lineTo(1,-21);ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.28)';rr(-11,-27,8,6,2);ctx.fill();rr(4,-27,8,6,2);ctx.fill();
  ctx.fillStyle='#141c26';ctx.fillRect(-11.5,-22.5,23,3.6);
  ctx.fillStyle='#ffd166';rr(-2.5,-22.5,5,3.6,1);ctx.fill();
  /* 안전조끼 반사띠 */
  if(c.vest){ctx.fillStyle='rgba(255,190,60,.92)';ctx.fillRect(-12,-44,24,4.4);
   ctx.fillStyle='rgba(230,240,250,.9)';ctx.fillRect(-12,-38,24,2.6);}
  /* ID 배지 */
  ctx.fillStyle='#eaf2fa';rr(4.5,-50,7,9,1.4);ctx.fill();
  ctx.fillStyle='#3d7ab8';ctx.fillRect(4.5,-50,7,3);
  ctx.fillStyle='#8aa4ba';ell(8,-44.5,1.8,1.8);ctx.fill();
  /* 앞쪽 팔 (열쇠 보유 시 들어올림) */
  const raise=c.hasKey?-16:0;
  ctx.strokeStyle=c.coat;ctx.lineWidth=7.5;
  ctx.beginPath();ctx.moveTo(9,-47);ctx.lineTo(14-armSwing*.4,-34+raise*.4);
  ctx.lineTo(12-armSwing,-22+raise);ctx.stroke();
  ctx.fillStyle=c.skin;ell(12-armSwing,-21+raise,3.8,3.8);ctx.fill();
  if(c.hasKey){ctx.save();ctx.translate(14-armSwing,-24+raise);ctx.rotate(-.5);ctx.scale(.62,.62);
   ctx.strokeStyle='#ffd166';ctx.lineWidth=5;ctx.beginPath();ctx.arc(-10,0,7,0,TAU);ctx.stroke();
   ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(15,0);ctx.moveTo(9,0);ctx.lineTo(9,7);ctx.moveTo(15,0);ctx.lineTo(15,8);ctx.stroke();
   ctx.restore();}
  /* 목·머리 */
  ctx.fillStyle=c.skinDark;rr(-3.4,-60,7,7,2);ctx.fill();
  const headY=-68;
  ctx.fillStyle=lg(-10,headY-11,11,headY+11,[[0,c.skinLight],[.55,c.skin],[1,c.skinDark]]);
  ell(1,headY,10.5,11.5);ctx.fill();
  ctx.strokeStyle='rgba(90,50,30,.35)';ctx.lineWidth=1;ell(1,headY,10.5,11.5);ctx.stroke();
  /* 귀 */
  ctx.fillStyle=c.skin;ell(-9.5,headY+1,2.8,3.8);ctx.fill();
  /* 볼 홍조 */
  ctx.fillStyle='rgba(255,140,130,.35)';ell(7.5,headY+4.5,3.4,2.2);ctx.fill();
  /* 눈·눈썹·코·입 */
  const blink=(t*.9+c.seed)%3.4<.12;
  ctx.fillStyle='#221812';
  if(stunned){ctx.strokeStyle='#221812';ctx.lineWidth=1.7;
   ctx.beginPath();ctx.moveTo(3.5,headY-2.5);ctx.lineTo(7.5,headY+1.5);ctx.moveTo(7.5,headY-2.5);ctx.lineTo(3.5,headY+1.5);ctx.stroke();}
  else if(blink){ctx.strokeStyle='#221812';ctx.lineWidth=1.6;
   ctx.beginPath();ctx.moveTo(3.6,headY-.5);ctx.lineTo(7.6,headY-.5);ctx.stroke();}
  else{ell(5.6,headY-.6,1.9,2.5);ctx.fill();
   ctx.fillStyle='#fff';ell(6.2,headY-1.6,.75,.9);ctx.fill();}
  ctx.strokeStyle='rgba(40,26,18,.8)';ctx.lineWidth=1.7;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(3.2,headY-5.2);ctx.lineTo(8,headY-5.8);ctx.stroke();
  ctx.strokeStyle='rgba(160,100,70,.7)';ctx.lineWidth=1.3;
  ctx.beginPath();ctx.moveTo(10.4,headY+1);ctx.quadraticCurveTo(11.6,headY+3,10.2,headY+4.4);ctx.stroke();
  ctx.strokeStyle='#8a4a3a';ctx.lineWidth=1.7;
  ctx.beginPath();
  if(c.scared){ell(6.4,headY+7.4,2.2,2.8);ctx.stroke();}
  else{ctx.moveTo(4,headY+7);ctx.quadraticCurveTo(6.8,headY+8.8,9.2,headY+6.6);ctx.stroke();}
  /* 머리: 모자 또는 번헤어 */
  if(c.cap){
   ctx.fillStyle=lg(-11,headY-14,12,headY-4,[[0,c.capLight],[1,c.cap]]);
   ctx.beginPath();ctx.ellipse(.5,headY-6.5,11,7.5,0,Math.PI,TAU);ctx.fill();
   ctx.fillStyle=c.cap;ell(11.5,headY-6,7.5,2.6);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.85)';ell(.5,headY-13.4,2,1.6);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.9)';ctx.font='bold 6.5px sans-serif';ctx.textAlign='center';
   ctx.fillText(c.capText||'',.5,headY-7.5);
  }else{
   ctx.fillStyle=lg(-11,headY-14,12,headY,[[0,'#4a3220'],[1,'#2a1c10']]);
   ctx.beginPath();ctx.ellipse(-.5,headY-5.5,11.2,8.6,0,Math.PI*.95,TAU*1.02);ctx.fill();
   ell(-7,headY-14.5,5.4,5);ctx.fill();
   ctx.strokeStyle='rgba(255,210,160,.35)';ctx.lineWidth=1.4;
   ctx.beginPath();ctx.arc(-7,headY-14.5,3.6,Math.PI,Math.PI*1.7);ctx.stroke();
   ctx.beginPath();ctx.moveTo(-10,headY-4);ctx.quadraticCurveTo(-11.5,headY+5,-9.5,headY+9);ctx.stroke();
  }
  ctx.restore();
  /* 선택 링 + 이름표 */
  if(active){ctx.save();ctx.globalCompositeOperation='lighter';
   ctx.strokeStyle='rgba(255,209,102,'+(.75+.25*Math.sin(t*6))+')';ctx.lineWidth=2.6;
   ell(p.x,p.y+3,25*s,8.5*s);ctx.stroke();
   ctx.strokeStyle='rgba(255,209,102,.3)';ell(p.x,p.y+3,31*s,11*s);ctx.stroke();ctx.restore();
   const ny=p.y-92*s+Math.sin(t*4)*2;
   ctx.fillStyle='rgba(8,16,26,.85)';rr(p.x-17,ny-11,34,17,8);ctx.fill();
   ctx.strokeStyle='rgba(255,209,102,.8)';ctx.lineWidth=1.2;rr(p.x-17,ny-11,34,17,8);ctx.stroke();
   ctx.fillStyle='#ffd166';ctx.font='bold 10px sans-serif';ctx.textAlign='center';
   ctx.fillText(c.name,p.x,ny+1.5);
  }else{
   ctx.fillStyle='rgba(200,225,250,.85)';ctx.font='bold 9px sans-serif';ctx.textAlign='center';
   ctx.fillText(c.name+' (탭→교체)',p.x,p.y-86*s);
  }
  if(stunned){for(let i=0;i<3;i++){const a=t*5+i*2.1;
   ctx.fillStyle='#ffe27a';ctx.font='bold '+(13*s)+'px sans-serif';ctx.textAlign='center';
   ctx.fillText('★',p.x+Math.cos(a)*16*s,p.y-84*s+Math.sin(a)*5*s);}}
 }
 /* --- 경비원 시야 콘 --- */
 function visionCone(g,t){
  const p=persp(g.x,g.y),s=p.s,range=g.range*s,half=.62;
  const alert=g.state==='chase',sus=g.detect>0.05;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const col=alert?'255,70,60':sus?'255,170,60':'255,225,150';
  const grad=rg(p.x,p.y-30*s,range,[[0,'rgba('+col+','+(alert?.34:.26)+')'],[1,'rgba('+col+',0)']]);
  ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(p.x,p.y-30*s);
  ctx.arc(p.x,p.y-30*s,range,g.angle-half,g.angle+half);ctx.closePath();ctx.fill();
  ctx.restore();
 }
 return{room,obstacle,exitGate,switchPad,key,character,visionCone,shadow,persp};
})();

/* ================= FX ================= */
window.GameFX=(function(){
 const parts=[],texts=[],rings=[];
 function burst(x,y,n,color,spd,life,size,grav){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=(.3+Math.random()*.7)*(spd||90);
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,life:(life||.6)*(.6+Math.random()*.7),max:life||.6,
   color:color,size:(size||3)*(.6+Math.random()*.9),grav:grav==null?160:grav});}}
 function text(x,y,str,color,size){texts.push({x,y,str,color:color||'#ffd166',size:size||16,life:1.15});}
 function ring(x,y,color,maxR){rings.push({x,y,color:color||'#ffd166',r:6,maxR:maxR||60,life:.5});}
 function update(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;
   if(p.life<=0){parts.splice(i,1);continue;}p.vy+=p.grav*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
  for(let i=texts.length-1;i>=0;i--){const t=texts[i];t.life-=dt;t.y-=34*dt;if(t.life<=0)texts.splice(i,1);}
  for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.life-=dt;r.r=lerp(r.maxR,6,Math.max(0,r.life/.5));if(r.life<=0)rings.splice(i,1);}}
 function draw(){ctx.save();ctx.globalCompositeOperation='lighter';
  parts.forEach(p=>{ctx.globalAlpha=clamp(p.life/p.max,0,1);ctx.fillStyle=p.color;
   ell(p.x,p.y,p.size,p.size);ctx.fill();});
  rings.forEach(r=>{ctx.globalAlpha=clamp(r.life/.5,0,1)*.8;ctx.strokeStyle=r.color;ctx.lineWidth=3;
   ell(r.x,r.y,r.r,r.r*.36);ctx.stroke();});
  ctx.restore();ctx.globalAlpha=1;
  texts.forEach(t=>{ctx.save();ctx.globalAlpha=clamp(t.life,0,1);
   ctx.font='bold '+t.size+'px sans-serif';ctx.textAlign='center';
   ctx.lineWidth=4;ctx.strokeStyle='rgba(5,10,18,.85)';ctx.strokeText(t.str,t.x,t.y);
   ctx.fillStyle=t.color;ctx.fillText(t.str,t.x,t.y);ctx.restore();});}
 function clear(){parts.length=texts.length=rings.length=0;}
 return{burst,text,ring,update,draw,clear};
})();


window.GameSprites.__setCtx=__setCtx;
})();
