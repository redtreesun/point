/* POINT 공용 에셋 · 026-grimoire-rush · GameSprites + GameFX · 원본 games 파일에서 복사 (로직 변경 없음) */
(function(){
"use strict";
const W=390,H=800,GROUND=660;
const CH=[
 {name:'1장 잉크의 숲',boss:'잉크 기사',tint:'#2f7a3c',relic:'잉크 인장'},
 {name:'2장 얼어붙은 주석',boss:'서리 필경사',tint:'#2d5f9a',relic:'서리 깃털'},
 {name:'3장 불타는 장정',boss:'잿불 고서',tint:'#9a3a1a',relic:'잿불 표지'},
 {name:'4장 백지의 끝',boss:'공백의 군주',tint:'#4b2a7a',relic:'백지 왕관'}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ============ GameFX ============ */
const parts=[];
let shakeAmt=0;
window.GameFX={
  burst(x,y,col,n){ for(let i=0;i<(n||8);i++){ parts.push({x,y,vx:rnd(-160,160),vy:rnd(-200,40),life:rnd(.25,.5),max:.5,col:col||'#fff'}); } },
  shake(a){ shakeAmt=Math.max(shakeAmt,a); },
  update(dt){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=dt; p.vy+=500*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.life<=0) parts.splice(i,1); } shakeAmt=Math.max(0,shakeAmt-dt*30); },
  draw(c){ for(const p of parts){ c.globalAlpha=clamp(p.life/p.max,0,1); c.fillStyle=p.col; c.fillRect(p.x-3,p.y-3,6,6); } c.globalAlpha=1; }
};

/* ============ GameSprites (화풍: 필사본 일루미네이션 × 네오지오 잉크) ============ */
function outline(c){ c.strokeStyle='#000'; c.lineWidth=3; }
window.GameSprites={
  bg(c,t,ch){
    const tint=CH[ch]?CH[ch].tint:'#2f7a3c';
    c.fillStyle='#e9d6a2'; c.fillRect(0,0,W,H);
    // 필사본 줄 · 반점(하프톤)
    c.strokeStyle='rgba(120,80,30,.18)'; c.lineWidth=1;
    for(let y=60;y<H;y+=22){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    c.fillStyle='rgba(60,30,10,.12)';
    for(let y=0;y<H;y+=8) for(let x=((y/8)%2)*4;x<W;x+=8) c.fillRect(x,y,2,2);
    // 페이지 테두리 (금박 일루미네이션)
    c.strokeStyle='#c8961e'; c.lineWidth=6; c.strokeRect(10,10,W-20,H-20);
    c.strokeStyle='#000'; c.lineWidth=2; c.strokeRect(18,18,W-36,H-36);
    // 기둥(서가) 실루엣 + 장 색
    c.fillStyle=tint; c.globalAlpha=.25; c.fillRect(0,GROUND-260,W,260); c.globalAlpha=1;
    for(let i=0;i<4;i++){ const x=40+i*100+Math.sin(t*0.3+i)*2; c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x,GROUND-220,14,220); }
    // 바닥
    c.fillStyle='#6b4a22'; c.fillRect(0,GROUND,W,H-GROUND);
    c.strokeStyle='#000'; c.lineWidth=3; c.beginPath(); c.moveTo(0,GROUND); c.lineTo(W,GROUND); c.stroke();
    // 장식 이니셜 (금박 원)
    c.fillStyle='#d4a017'; c.beginPath(); c.arc(W-44,70,22,0,Math.PI*2); c.fill(); outline(c); c.stroke();
    c.fillStyle='#7a1e1e'; c.font='bold 26px serif'; c.textAlign='center'; c.fillText(String(ch+1),W-44,80); c.textAlign='left';
  },
  hero(c,p,t){
    const f=p.face, x=p.x, y=p.y;
    c.save(); c.translate(x,y); c.scale(f,1);
    // 로브
    c.fillStyle='#3b2a6e'; outline(c);
    c.beginPath(); c.moveTo(-16,-70); c.lineTo(16,-70); c.lineTo(24,0); c.lineTo(-24,0); c.closePath(); c.fill(); c.stroke();
    // 금 장식 줄
    c.strokeStyle='#e0b13a'; c.lineWidth=3; c.beginPath(); c.moveTo(-4,-66); c.lineTo(-10,-2); c.stroke();
    // 얼굴
    c.fillStyle='#f2c79b'; outline(c); c.beginPath(); c.arc(0,-84,13,0,Math.PI*2); c.fill(); c.stroke();
    // 모자(펜촉 모양)
    c.fillStyle='#1a1a1a'; c.beginPath(); c.moveTo(-14,-90); c.lineTo(0,-120); c.lineTo(14,-90); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(4,-86,4,4); c.fillStyle='#000'; c.fillRect(5,-85,2,2);
    // 다리 (걸음 애니메이션)
    const sw=p.onG&&Math.abs(p.vx)>10?Math.sin(t*14)*6:0;
    c.fillStyle='#222'; c.fillRect(-10+sw,-2,7,10); c.fillRect(4-sw,-2,7,10);
    // 깃털 펜 (검)
    const ang=p.atk>0?-1.3+ (1-p.atk/0.28)*2.4:-0.4;
    c.save(); c.translate(14,-60); c.rotate(ang);
    c.fillStyle='#d4a017'; outline(c); c.fillRect(-2,-4,4,50); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(2,-4); c.quadraticCurveTo(22,-40,4,-62); c.quadraticCurveTo(0,-20,2,-4); c.fill(); c.stroke();
    c.restore();
    if(p.atk>0.14){ c.strokeStyle='rgba(255,230,120,.85)'; c.lineWidth=6; c.beginPath(); c.arc(0,-60,78,-1.2,1.0); c.stroke(); }
    c.restore();
  },
  ink(c,e,t){
    c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rndS(),0);
    c.fillStyle=e.hit>0?'#fff':'#111'; outline(c);
    c.beginPath(); c.ellipse(0,-18+Math.sin(t*6)*2,20,18,0,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-9,-24,6,7); c.fillRect(3,-24,6,7); c.fillStyle='#000'; c.fillRect(-7,-22,3,3); c.fillRect(5,-22,3,3);
    c.restore();
  },
  skel(c,e,t){
    c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rndS(),0);
    c.fillStyle='#d7d3c7'; outline(c);
    c.fillRect(-14,-60,28,40); c.strokeRect(-14,-60,28,40);
    c.beginPath(); c.arc(0,-72,15,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#000'; c.fillRect(-8,-76,5,6); c.fillRect(3,-76,5,6);
    c.fillStyle='#6a3bb0'; c.fillRect(-16,-30,32,8); // 책 든 띠
    c.fillStyle='#f2e6a2'; c.fillRect(-8,-54,16,3); c.fillRect(-8,-46,16,3);
    c.restore();
  },
  wisp(c,e,t){
    c.save(); c.translate(e.x,e.y+Math.sin(t*3+e.ph)*10);
    c.fillStyle='#ff7a1a'; outline(c); c.beginPath(); c.moveTo(0,-30); c.quadraticCurveTo(22,-6,0,16); c.quadraticCurveTo(-22,-6,0,-30); c.fill(); c.stroke();
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(0,-2,7,0,Math.PI*2); c.fill();
    c.restore();
  },
  boss(c,b,t,ch){
    c.save(); c.translate(b.x,b.y); if(b.state==='tele') c.translate(rndS()*2,0); const dir=b.dir||1;
    c.scale(dir>0?1:-1,1);
    c.fillStyle=b.hit>0?'#fff':(CH[ch]?CH[ch].tint:'#4b2a7a'); outline(c);
    c.beginPath(); c.moveTo(-44,0); c.lineTo(-40,-120); c.lineTo(40,-120); c.lineTo(44,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e0b13a'; c.fillRect(-40,-90,80,10); c.strokeRect(-40,-90,80,10);
    c.fillStyle='#f2c79b'; c.beginPath(); c.arc(0,-140,26,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle=b.state==='charge'?'#f00':'#000'; c.fillRect(-14,-146,8,8); c.fillRect(6,-146,8,8);
    c.fillStyle='#111'; c.beginPath(); c.moveTo(-30,-150); c.lineTo(0,-196); c.lineTo(30,-150); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffd34d'; c.fillRect(-60,-70,20,60); c.strokeRect(-60,-70,20,60); // 펜 방패
    if(b.state==='tele'){ c.strokeStyle='#ff2e2e'; c.lineWidth=5; c.strokeRect(-70,-190,140,200); }
    c.restore();
  },
  bolt(c,b){
    c.save(); c.translate(b.x,b.y); c.fillStyle='#111'; outline(c);
    c.beginPath(); c.arc(0,0,7,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-2,-2,3,3); c.restore();
  },
  spell(c,kind,x,y,r,a){
    c.save(); c.globalAlpha=clamp(a,0,1);
    if(kind==='fire'){ c.fillStyle='#ff6a1a'; c.strokeStyle='#000'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle='#ffd34d'; c.beginPath(); c.arc(x,y,r*0.5,0,Math.PI*2); c.fill(); }
    else { c.strokeStyle='#9ee8ff'; c.fillStyle='rgba(180,240,255,.35)'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); c.stroke(); }
    c.restore();
  }
};
function rndS(){ return (Math.random()-0.5)*4; }

})();
