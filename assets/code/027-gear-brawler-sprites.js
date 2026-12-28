/* POINT 공용 에셋 · 027-gear-brawler · GameSprites + GameFX · 원본 games 파일에서 복사 (로직 변경 없음) */
(function(){
"use strict";
const W=390,H=800,FLOOR=640;
const ZONES=[
 {name:'1구역 조립 라인',boss:'철강 집게',tint:'#3d5a7a',relic:'녹슨 톱니'},
 {name:'2구역 용접 홀',boss:'스파크 골렘',tint:'#7a4a1e',relic:'불꽃 코일'},
 {name:'3구역 압축실',boss:'프레스 기계',tint:'#4a3d6b',relic:'강철 심장'},
 {name:'4구역 최종 컨베이어',boss:'마스터 로봇',tint:'#2e5e4a',relic:'청사진'}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- GameFX ---------- */
const parts=[]; let shk=0, hitStop=0;
window.GameFX={
  burst(x,y,col,n){ for(let i=0;i<(n||8);i++) parts.push({x,y,vx:rnd(-220,220),vy:rnd(-260,60),life:rnd(.25,.45),max:.45,col:col||'#ffd34d'}); },
  shake(a){ shk=Math.max(shk,a); },
  hitStop(t){ hitStop=Math.max(hitStop,t); },
  update(dt){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=dt; p.vy+=700*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.life<=0) parts.splice(i,1); } shk=Math.max(0,shk-dt*30); hitStop=Math.max(0,hitStop-dt); },
  draw(c){ for(const p of parts){ c.globalAlpha=clamp(p.life/p.max,0,1); c.fillStyle=p.col; c.fillRect(p.x-4,p.y-4,8,8); } c.globalAlpha=1; }
};

/* ---------- GameSprites (스팀펑크 청사진 × CPS 굵은 외곽선) ---------- */
function ol(c){ c.strokeStyle='#000'; c.lineWidth=3; }
window.GameSprites={
  bg(c,t,z){
    const tint=ZONES[Math.min(z,3)].tint;
    c.fillStyle='#1d2b3a'; c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(120,180,255,.13)'; c.lineWidth=1;
    for(let x=0;x<W;x+=26){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,FLOOR); c.stroke(); }
    for(let y=0;y<FLOOR;y+=26){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    c.fillStyle=tint; c.globalAlpha=.5; c.fillRect(0,0,W,170); c.globalAlpha=1;
    // 기계 실루엣 (톱니)
    for(let i=0;i<5;i++){ const cx=40+i*80, cy=120+Math.sin(t*0.5+i)*2; c.save(); c.translate(cx,cy); c.rotate(t*0.6*(i%2?1:-1));
      c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=6; c.beginPath(); c.arc(0,0,30,0,Math.PI*2); c.stroke();
      for(let k=0;k<8;k++){ c.rotate(Math.PI/4); c.fillStyle='rgba(255,255,255,.15)'; c.fillRect(26,-4,10,8); }
      c.restore(); }
    // 컨베이어 벨트 (바닥 위)
    c.fillStyle='#222'; c.fillRect(0,FLOOR-14,W,14); c.strokeStyle='#000'; c.lineWidth=2; c.strokeRect(0,FLOOR-14,W,14);
    for(let x=-(t*60%20);x<W;x+=20){ c.fillStyle='#555'; c.fillRect(x,FLOOR-12,8,3); }
    // 바닥
    c.fillStyle='#3a3f48'; c.fillRect(0,FLOOR,W,H-FLOOR);
    c.strokeStyle='#000'; c.lineWidth=3; c.beginPath(); c.moveTo(0,FLOOR); c.lineTo(W,FLOOR); c.stroke();
    // 노란 경고 띠 (CPS 스타일 블록)
    for(let x=0;x<W+40;x+=40){ c.fillStyle='#f2c200'; c.beginPath(); c.moveTo(x,H-40); c.lineTo(x+20,H-40); c.lineTo(x+12,H-30); c.lineTo(x-8,H-30); c.fill(); }
    // 하프톤 점
    c.fillStyle='rgba(0,0,0,.25)'; for(let y=0;y<FLOOR;y+=6) for(let x=(y/6%2)*3;x<W;x+=6) c.fillRect(x,y,1.5,1.5);
    c.fillStyle='#ffd34d'; c.strokeStyle='#000'; c.lineWidth=4; c.font='bold 22px sans-serif'; c.textAlign='right';
    c.strokeText(String(z+1)+'구역',W-16,34); c.fillText(String(z+1)+'구역',W-16,34); c.textAlign='left';
  },
  player(c,p,t){
    const f=p.face;
    c.save(); c.translate(p.x,p.y); c.scale(f,1);
    // 몸통 (작업복)
    c.fillStyle=p.guard>0?'#8fd4ff':'#e4572e'; ol(c);
    c.beginPath(); c.rect(-18,-78,36,50); c.fill(); c.stroke();
    c.fillStyle='#2a2d36'; c.fillRect(-18,-40,36,6);
    // 머리 + 안전모
    c.fillStyle='#f2c79b'; c.beginPath(); c.arc(0,-92,14,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#ffd34d'; c.beginPath(); c.arc(0,-98,15,Math.PI,0); c.fill(); c.stroke();
    c.fillStyle='#000'; c.fillRect(4,-94,4,4);
    // 다리
    const st=p.onG&&Math.abs(p.vx)>10?Math.sin(t*12)*7:0;
    c.fillStyle='#2a2d36'; c.fillRect(-14+st,-28,11,28); c.strokeRect(-14+st,-28,11,28); c.fillRect(3-st,-28,11,28); c.strokeRect(3-st,-28,11,28);
    // 기계 팔 (펀치 시 뻗음)
    const reach=p.punch>0?(1-p.punch/0.22)*36:0;
    c.fillStyle='#9aa3b0'; c.fillRect(14,-72,18+reach,12); c.strokeRect(14,-72,18+reach,12);
    c.fillStyle='#d4a017'; c.beginPath(); c.arc(32+reach,-66,9,0,Math.PI*2); c.fill(); c.stroke();
    c.restore();
  },
  grunt(c,e,t){
    c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rnd(-2,2),0); c.scale(e.face,1);
    c.fillStyle=e.hit>0?'#fff':'#6b7d8f'; ol(c);
    c.fillRect(-16,-74,32,46); c.strokeRect(-16,-74,32,46);
    c.fillStyle='#c9a86a'; c.beginPath(); c.arc(0,-86,13,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#000'; c.fillRect(-6,-88,4,4); c.fillRect(4,-88,4,4);
    c.fillStyle='#333'; c.fillRect(-12,-28,9,28); c.fillRect(3,-28,9,28);
    c.restore();
  },
  drone(c,e,t){
    c.save(); c.translate(e.x,e.y+Math.sin(t*5+e.ph)*6); if(e.hit>0) c.translate(rnd(-2,2),0);
    c.fillStyle=e.hit>0?'#fff':'#bf4a2a'; ol(c);
    c.beginPath(); c.arc(0,-40,22,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#ffe066'; c.fillRect(-12,-44,24,8); c.strokeRect(-12,-44,24,8);
    c.strokeStyle='#000'; c.beginPath(); c.moveTo(-22,-40); c.lineTo(-40,-34); c.moveTo(22,-40); c.lineTo(40,-34); c.stroke();
    c.restore();
  },
  heavy(c,e,t){
    c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rnd(-2,2),0); c.scale(e.face,1);
    c.fillStyle=e.hit>0?'#fff':'#4d4a3c'; ol(c);
    c.fillRect(-30,-120,60,90); c.strokeRect(-30,-120,60,90);
    c.fillStyle='#ffd34d'; c.fillRect(-26,-100,52,8); c.strokeRect(-26,-100,52,8);
    c.fillStyle='#777'; c.fillRect(-44,-90,16,40); c.strokeRect(-44,-90,16,40);
    c.fillStyle='#333'; c.fillRect(-18,-30,14,30); c.fillRect(4,-30,14,30);
    c.restore();
  },
  boss(c,b,t,z){
    c.save(); c.translate(b.x,b.y); if(b.state==='tele') c.translate(rnd(-2,2),0); c.scale(b.dir>0?1:-1,1);
    c.fillStyle=b.hit>0?'#fff':ZONES[Math.min(z,3)].tint; ol(c);
    c.fillRect(-60,-200,120,160); c.strokeRect(-60,-200,120,160);
    c.fillStyle='#ffd34d'; c.fillRect(-50,-150,100,12); c.strokeRect(-50,-150,100,12);
    c.fillStyle=b.state==='charge'?'#f00':'#ff8a1a'; c.beginPath(); c.arc(-20,-180,8,0,Math.PI*2); c.fill(); c.stroke(); c.beginPath(); c.arc(20,-180,8,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#8a8f99'; c.fillRect(-100,-120,40,60); c.strokeRect(-100,-120,40,60); c.fillRect(60,-120,40,60); c.strokeRect(60,-120,40,60);
    c.fillStyle='#444'; c.fillRect(-40,-40,30,40); c.fillRect(10,-40,30,40);
    if(b.state==='tele'){ c.strokeStyle='#ff2e2e'; c.lineWidth=5; c.strokeRect(-130,-230,260,250); }
    c.restore();
  },
  bolt(c,b){ c.save(); c.translate(b.x,b.y); c.fillStyle='#ffd34d'; ol(c); c.beginPath(); c.arc(0,0,7,0,Math.PI*2); c.fill(); c.stroke(); c.restore(); },
  belt(c,b){ c.save(); c.translate(b.x,b.y); c.fillStyle='#9aa3b0'; ol(c); c.fillRect(-14,-14,28,28); c.strokeRect(-14,-14,28,28); c.restore(); }
};

})();
