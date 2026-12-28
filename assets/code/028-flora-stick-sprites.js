/* POINT 공용 에셋 · 028-flora-stick · GameSprites + GameFX · 원본 games 파일에서 복사 (로직 변경 없음) */
(function(){
"use strict";
const W=390,H=800;
const SEEDS=[{k:'pea',name:'완두 씨앗',dmg:1,rate:0.22,col:'#7fc05a'},{k:'rose',name:'장미 씨앗',dmg:2,rate:0.4,col:'#e0527a'},{k:'pine',name:'솔방울',dmg:3,rate:0.6,col:'#8a6a3a'},{k:'lotus',name:'연꽃 씨앗',dmg:4,rate:0.5,col:'#f0a8d0'}];
const ZONES=[
 {name:'1구역 이슬 화단',boss:'고사리 수호자',tint:'#5a8f4a',relic:'이슬 표본'},
 {name:'2구역 장미 울타리',boss:'가시 덩굴 왕',tint:'#8a4a5a',relic:'가시 꽃잎'},
 {name:'3구역 솔숲',boss:'늙은 솔나무 정령',tint:'#3f6a4a',relic:'송진 호박'},
 {name:'4구역 연못 정원',boss:'연꽃 여왕',tint:'#3a7a8a',relic:'달빛 연잎'}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- GameFX ---------- */
const parts=[]; let shk=0;
window.GameFX={
  burst(x,y,col,n){ for(let i=0;i<(n||8);i++) parts.push({x,y,vx:rnd(-150,150),vy:rnd(-180,40),life:rnd(.3,.6),max:.6,col:col||'#fff'}); },
  shake(a){ shk=Math.max(shk,a); },
  update(dt){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=dt; p.vy+=300*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.life<=0) parts.splice(i,1); } shk=Math.max(0,shk-dt*30); },
  draw(c){ for(const p of parts){ c.globalAlpha=clamp(p.life/p.max,0,1); c.fillStyle=p.col; c.beginPath(); c.arc(p.x,p.y,4,0,Math.PI*2); c.fill(); } c.globalAlpha=1; }
};

/* ---------- GameSprites (식물도감 수채 × 잉크 스틱맨) ---------- */
function ink(c,w){ c.strokeStyle='#111'; c.lineWidth=w||2.5; c.lineCap='round'; }
function wash(c,x,y,r,col,a){ c.globalAlpha=a||0.35; c.fillStyle=col; c.beginPath(); for(let i=0;i<9;i++){ const ang=i/9*Math.PI*2, rr=r*(0.85+Math.sin(i*2.3+x)*0.15); c.lineTo(x+Math.cos(ang)*rr,y+Math.sin(ang)*rr); } c.closePath(); c.fill(); c.globalAlpha=1; }
window.GameSprites={
  bg(c,t,z){
    c.fillStyle='#f3f1e2'; c.fillRect(0,0,W,H);
    // 수채 번짐 얼룩
    const tint=ZONES[Math.min(z,3)].tint;
    wash(c,80,160,110,tint,0.18); wash(c,320,420,140,'#cfe5a8',0.25); wash(c,120,620,120,'#f2b3c4',0.2); wash(c,300,120,80,'#a9d7e0',0.25);
    // 식물도감 격자 + 잎 스케치
    ink(c,1); c.globalAlpha=0.12; for(let x=0;x<W;x+=40){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,H); c.stroke(); } for(let y=0;y<H;y+=40){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); } c.globalAlpha=1;
    c.font='12px serif'; c.fillStyle='#333'; c.fillText('Fig. '+(z+1)+' · 정원 표본',14,H-16);
    // 바닥 흙
    c.fillStyle='rgba(120,90,50,.25)'; c.fillRect(0,H-80,W,80);
    // 잔디 스케치 (잉크 획)
    ink(c,1.5); for(let x=6;x<W;x+=14){ const h=8+Math.sin(x*0.3+t)*3; c.beginPath(); c.moveTo(x,H-80); c.quadraticCurveTo(x+4,H-80-h,x+8,H-80); c.stroke(); }
    // 울타리 낙서
    c.fillStyle='rgba(0,0,0,.08)'; c.fillRect(0,H/2-4,W,2);
  },
  stick(c,p,t){
    // 잉크 스틱맨 주인공
    c.save(); c.translate(p.x,p.y); c.scale(p.face,1); if(p.dash>0) c.globalAlpha=0.6;
    ink(c,3);
    c.beginPath(); c.arc(0,-40,11,0,Math.PI*2); c.stroke();
    c.fillStyle='#fff'; c.fill(); c.beginPath(); c.arc(0,-40,11,0,Math.PI*2); c.stroke();
    c.fillStyle='#111'; c.fillRect(3,-44,3,3);
    ink(c,3); c.beginPath(); c.moveTo(0,-29); c.lineTo(0,-10); c.stroke();
    const sw=Math.sin(t*12)*6*(p.moving?1:0);
    c.beginPath(); c.moveTo(0,-10); c.lineTo(-7+sw,6); c.moveTo(0,-10); c.lineTo(7-sw,6); c.stroke();
    c.beginPath(); c.moveTo(0,-24); c.lineTo(-10,-14); c.moveTo(0,-24); c.lineTo(10,-14); c.stroke();
    // 물뿌리개 대신 씨앗 주머니 (잎 장식)
    wash(c,-13,-14,6,'#7fc05a',0.8); c.restore();
  },
  plant(c,e,t){
    c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rnd(-2,2),0);
    const col=e.hit>0?'#fff':(e.t==='bud'?'#8ac06a':(e.t==='vine'?'#c15f7a':'#5a7a3a'));
    wash(c,0,-14,22,col,0.7); ink(c,2.5);
    c.beginPath(); c.moveTo(0,0); c.lineTo(0,-22); c.stroke();
    c.beginPath(); c.ellipse(-10,-16,9,4,-0.5,0,Math.PI*2); c.stroke(); c.beginPath(); c.ellipse(10,-22,9,4,0.5,0,Math.PI*2); c.stroke();
    c.fillStyle='#111'; c.fillRect(-3+Math.sin(t*2)*1,-30,2,2); c.restore();
  },
  boss(c,b,t,z){
    c.save(); c.translate(b.x,b.y); if(b.state==='tele') c.translate(rnd(-2,2),0);
    wash(c,0,-70,80,ZONES[Math.min(z,3)].tint,0.55);
    ink(c,4); c.beginPath(); c.ellipse(0,-70,50,62,0,0,Math.PI*2); c.stroke();
    for(let i=0;i<7;i++){ const a=i/7*Math.PI*2+t*0.5; c.beginPath(); c.moveTo(Math.cos(a)*50,-70+Math.sin(a)*62); c.lineTo(Math.cos(a)*78,-70+Math.sin(a)*90); c.stroke(); }
    c.fillStyle=b.hit>0?'#fff':'#111'; c.beginPath(); c.arc(-16,-80,6,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(16,-80,6,0,Math.PI*2); c.fill();
    if(b.state==='tele'){ ink(c,3); c.strokeStyle='#d33'; c.beginPath(); c.arc(0,-70,96,0,Math.PI*2); c.stroke(); }
    c.restore();
  },
  seed(c,s){ c.save(); c.translate(s.x,s.y); ink(c,1.5); c.fillStyle=s.col; c.beginPath(); c.ellipse(0,0,6,4,s.ang||0,0,Math.PI*2); c.fill(); c.stroke(); c.restore(); },
  bud(c,e,t){ GameSprites.plant(c,e,t); },
  spirit(c,x,y,t){ c.save(); c.translate(x,y); wash(c,0,0,18+Math.sin(t*4)*3,'#ffd27a',0.5); ink(c,2); c.beginPath(); c.arc(0,0,8,0,Math.PI*2); c.stroke(); c.restore(); }
};

})();
