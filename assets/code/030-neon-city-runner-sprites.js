/* POINT 공용 에셋 · 030-neon-city-runner · GameSprites + GameFX · 원본 games 파일에서 복사 (로직 변경 없음) */
(function(){
"use strict";
const W=390,H=800,GY=600;           // 바닥 y
const ZONES=[
 {name:'1구역 네온 골목',boss:'추격 드론 헌터',tint:'#ff4fd8',relic:'네온 부츠'},
 {name:'2구역 고가 도로',boss:'트럭 갱단장',tint:'#4fd8ff',relic:'와이어 릴'},
 {name:'3구역 옥상 정원',boss:'헬기 추적자',tint:'#ffd84f',relic:'야경 고글'},
 {name:'4구역 해안 고속로',boss:'사이버 레이서',tint:'#9a4fff',relic:'시티팝 카세트'}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- GameFX ---------- */
const parts=[]; let shk=0, trail=[];
window.GameFX={
  burst(x,y,col,n){ for(let i=0;i<(n||8);i++) parts.push({x,y,vx:rnd(-160,160),vy:rnd(-160,40),life:rnd(.25,.5),max:.5,col:col||'#ff4fd8'}); },
  shake(a){ shk=Math.max(shk,a); },
  update(dt){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=dt; p.vy+=400*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.life<=0) parts.splice(i,1); } shk=Math.max(0,shk-dt*30); },
  draw(c){ for(const p of parts){ c.globalAlpha=clamp(p.life/p.max,0,1); c.fillStyle=p.col; c.fillRect(p.x-3,p.y-3,6,6); } c.globalAlpha=1; }
};

/* ---------- GameSprites (80s 시티팝 네온 도트) ---------- */
function px(c,x,y,s,col){ c.fillStyle=col; c.fillRect(Math.round(x),Math.round(y),s,s); }
window.GameSprites={
  bg(c,t,z,scroll){
    const tint=ZONES[Math.min(z,3)].tint;
    const g2=c.createLinearGradient(0,0,0,H); g2.addColorStop(0,'#14062e'); g2.addColorStop(0.6,'#3a0d5c'); g2.addColorStop(1,'#120422');
    c.fillStyle=g2; c.fillRect(0,0,W,H);
    // 태양 (80s 줄무늬)
    c.fillStyle='#ffd84f'; c.beginPath(); c.arc(W/2,330,90,0,Math.PI*2); c.fill();
    c.fillStyle='#ff4fd8'; for(let y=260;y<330;y+=10){ c.fillRect(0,y,W,4); }
    // 도시 실루엣 (패럴랙스)
    for(let L=0;L<2;L++){ const sp=(L?0.5:0.25)*scroll; c.fillStyle=L?'#1c0838':'#2a0a4a';
      for(let i=0;i<14;i++){ const x=((i*60-sp)%(W+60))-30; const hh=80+((i*37+L*17)%90); c.fillRect(x,GY-hh-40+L*30,44,hh+40-L*30); }
    }
    // 네온 창 점
    for(let i=0;i<40;i++){ const x=(i*73+scroll*0.4)%W; const y=GY-60-((i*29)%250); c.fillStyle=i%3?tint:'#4fd8ff'; c.fillRect(x,y,3,3); }
    // 도로/지면 + 원근 격자
    c.fillStyle='#0c0520'; c.fillRect(0,GY,W,H-GY);
    c.strokeStyle=tint; c.lineWidth=1; c.globalAlpha=0.6;
    for(let x=-((scroll*2)%40);x<W+40;x+=40){ c.beginPath(); c.moveTo(W/2+(x-W/2)*0.2,GY); c.lineTo(x,H); c.stroke(); }
    for(let y=GY+10;y<H;y+=16){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    c.globalAlpha=1; c.fillStyle=tint; c.fillRect(0,GY,W,2);
  },
  runner(c,p,t){
    c.save(); c.translate(p.x,p.y); c.scale(p.face,1);
    const h=p.slide>0?20:44;
    const leg=p.onG&&!p.slide?Math.sin(t*18)*6:0;
    // 몸 (도트)
    px(c,-8,-h-18,16,16,'#ffd6f0'); // 머리
    px(c,-10,-h,20,h-14,'#ff4fd8');
    px(c,-8,-h+4,6,6,'#101010'); // 눈
    px(c,-8+leg,-14+(p.slide>0?-h+8:0),6,14,'#4fd8ff'); px(c,2-leg,-14,6,14,'#4fd8ff');
    // 헤드 네온 헤어
    c.fillStyle='#9a4fff'; c.fillRect(-10,-h-22,20,6);
    // 와이어 팔
    if(p.wire>0){ c.strokeStyle='#4fd8ff'; c.lineWidth=2; c.beginPath(); c.moveTo(6,-h+8); c.lineTo(p.wireX-p.x,p.wireY-p.y); c.stroke(); }
    c.restore();
  },
  obstacle(c,o,t){
    if(o.t==='barrier'){ c.fillStyle='#ff4fd8'; c.fillRect(o.x,GY-o.h,o.w,o.h); c.fillStyle='#ffd84f'; for(let y=GY-o.h;y<GY;y+=12) c.fillRect(o.x,y,o.w,4); }
    else if(o.t==='drone'){ c.fillStyle='#4fd8ff'; c.beginPath(); c.arc(o.x+12,o.y+8,12,0,Math.PI*2); c.fill(); c.fillStyle='#fff'; c.fillRect(o.x+8,o.y+6,8,4); }
    else if(o.t==='thug'){ c.fillStyle='#9a4fff'; c.fillRect(o.x,GY-40,22,40); c.fillStyle='#ffd6f0'; c.fillRect(o.x+4,GY-52,14,12); }
  },
  coin(c,x,y,t){ c.fillStyle='#ffd84f'; c.beginPath(); c.arc(x,y+Math.sin(t*6)*2,7,0,Math.PI*2); c.fill(); c.strokeStyle='#fff'; c.lineWidth=1; c.stroke(); },
  boss(c,b,t,z){ c.save(); c.translate(b.x,b.y); c.fillStyle=b.hit>0?'#fff':ZONES[Math.min(z,3)].tint; c.fillRect(-40,-90,80,90); c.fillStyle='#000'; c.fillRect(-26,-70,14,10); c.fillRect(12,-70,14,10); c.fillStyle='#ff4fd8'; c.fillRect(-40,-94,80,6); c.restore(); },
  wirePoint(c,x,y,t){ c.save(); c.strokeStyle='#4fd8ff'; c.lineWidth=2; c.beginPath(); c.arc(x,y,6+Math.sin(t*8)*2,0,Math.PI*2); c.stroke(); c.restore(); }
};

})();
