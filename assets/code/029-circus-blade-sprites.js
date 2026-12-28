/* POINT 공용 에셋 · 029-circus-blade · GameSprites + GameFX · 원본 games 파일에서 복사 (로직 변경 없음) */
(function(){
"use strict";
const W=390,H=800,HIT_Y=640,BPM=172,LANES=[85,195,305];
const ZONES=[
 {name:'1구역 빨강 천막',boss:'단장 빨강코',tint:'#b22a2a',relic:'광대 코'},
 {name:'2구역 줄타기 광장',boss:'줄타기 마녀',tint:'#2a5aa0',relic:'금실 부적'},
 {name:'3구역 맹수 우리',boss:'사자 왕 가면',tint:'#a8741c',relic:'사자 갈기'},
 {name:'4구역 곡예 대회장',boss:'대마술사',tint:'#5a2a7a',relic:'마법 실크햇'}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- GameFX ---------- */
const parts=[]; let shk=0, flash=0;
window.GameFX={
  burst(x,y,col,n){ for(let i=0;i<(n||8);i++) parts.push({x,y,vx:rnd(-200,200),vy:rnd(-220,60),life:rnd(.3,.5),max:.5,col:col||'#ffd34d'}); },
  shake(a){ shk=Math.max(shk,a); },
  flash(a){ flash=Math.max(flash,a); },
  update(dt){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=dt; p.vy+=600*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.life<=0) parts.splice(i,1); } shk=Math.max(0,shk-dt*30); flash=Math.max(0,flash-dt*3); },
  draw(c){ for(const p of parts){ c.globalAlpha=clamp(p.life/p.max,0,1); c.fillStyle=p.col; c.fillRect(p.x-4,p.y-4,8,8); } c.globalAlpha=1; if(flash>0){ c.fillStyle='rgba(255,240,200,'+(flash*0.4)+')'; c.fillRect(0,0,W,H);} }
};

/* ---------- GameSprites (빈티지 석판화 서커스 포스터) ---------- */
function ln(c,w){ c.strokeStyle='#1b120a'; c.lineWidth=w||3; }
window.GameSprites={
  bg(c,t,z){
    const tint=ZONES[Math.min(z,3)].tint;
    c.fillStyle='#e9d8b0'; c.fillRect(0,0,W,H);
    // 천막 줄무늬 (석판화 해칭)
    for(let i=0;i<W/30+1;i++){ c.fillStyle=(i%2)?tint:'#f3e6c4'; c.globalAlpha=0.55; c.beginPath(); c.moveTo(i*30,0); c.lineTo(i*30+30,0); c.lineTo(W/2+(i*30-W/2)*0.4+30,260); c.lineTo(W/2+(i*30-W/2)*0.4,260); c.fill(); }
    c.globalAlpha=1;
    // 포스터 줄 + 하프톤
    c.fillStyle='rgba(40,25,10,.15)'; for(let y=0;y<H;y+=5) for(let x=(y/5%2)*2.5;x<W;x+=5) c.fillRect(x,y,1,1);
    // 무대 바닥
    c.fillStyle='#7a4a2a'; c.fillRect(0,HIT_Y+40,W,H-HIT_Y-40); ln(c,3); c.beginPath(); c.moveTo(0,HIT_Y+40); c.lineTo(W,HIT_Y+40); c.stroke();
    // 레인 가이드 (판정선)
    for(const x of LANES){ c.fillStyle='rgba(30,18,8,.2)'; c.fillRect(x-30,120,60,HIT_Y-120); }
    c.strokeStyle='#1b120a'; c.lineWidth=4; c.beginPath(); c.moveTo(0,HIT_Y); c.lineTo(W,HIT_Y); c.stroke();
    // 포스터 제목 띠
    c.fillStyle='#b22a2a'; c.fillRect(0,H-34,W,34); c.fillStyle='#f3e6c4'; c.font='bold 14px serif'; c.textAlign='center'; c.fillText('★ '+ZONES[Math.min(z,3)].name+' ★',W/2,H-12); c.textAlign='left';
  },
  performer(c,p,t){
    c.save(); c.translate(p.x,p.y); c.scale(p.face,1);
    const bob=Math.sin(t*8)*2;
    ln(c,3); c.fillStyle='#c0392b'; c.beginPath(); c.moveTo(-18,-40+bob); c.lineTo(18,-40+bob); c.lineTo(22,0); c.lineTo(-22,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f3e6c4'; c.beginPath(); c.arc(0,-56+bob,14,0,Math.PI*2); c.fill(); c.stroke();
    c.fillStyle='#d03a2a'; c.beginPath(); c.arc(0,-70+bob,9,Math.PI,0); c.fill(); c.stroke();
    c.fillStyle='#e8442e'; c.beginPath(); c.arc(4,-54+bob,4,0,Math.PI*2); c.fill();
    c.fillStyle='#000'; c.fillRect(-6,-60+bob,3,3); c.fillRect(3,-60+bob,3,3);
    const ang=p.slash>0?-1.2+(1-p.slash/0.22)*2.4:-0.3;
    c.save(); c.translate(14,-38+bob); c.rotate(ang); c.fillStyle='#d4a017'; ln(c,2); c.fillRect(0,-3,50,6); c.strokeRect(0,-3,50,6); c.fillStyle='#ddd'; c.fillRect(50,-2,30,4); c.strokeRect(50,-2,30,4); c.restore();
    c.fillStyle='#2a2a2a'; c.fillRect(-12,-2,8,10); c.fillRect(4,-2,8,10);
    c.restore();
  },
  enemy(c,e,t){
    c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rnd(-2,2),0);
    const col=e.t==='clown'?'#f3e6c4':(e.t==='acrobat'?'#2a5aa0':'#a8741c');
    ln(c,3); c.fillStyle=e.hit>0?'#fff':col;
    if(e.t==='lion'){ c.beginPath(); c.arc(0,-30,30,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle='#d4a017'; for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; c.beginPath(); c.moveTo(Math.cos(a)*26,-30+Math.sin(a)*26); c.lineTo(Math.cos(a)*40,-30+Math.sin(a)*40); c.lineTo(Math.cos(a+0.2)*26,-30+Math.sin(a+0.2)*26); c.fill(); } }
    else if(e.t==='clown'){ c.beginPath(); c.arc(0,-30,22,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle='#e8442e'; c.beginPath(); c.arc(0,-26,6,0,Math.PI*2); c.fill(); }
    else { c.fillRect(-14,-54,28,40); c.strokeRect(-14,-54,28,40); c.beginPath(); c.arc(0,-62,12,0,Math.PI*2); c.fill(); c.stroke(); }
    c.restore();
  },
  note(c,n,y){ c.save(); c.translate(n.x,y); c.fillStyle=n.col; ln(c,2.5); c.beginPath(); c.arc(0,0,16,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle='#1b120a'; c.font='bold 16px serif'; c.textAlign='center'; c.fillText(n.key,0,6); c.textAlign='left'; c.restore(); },
  boss(c,b,t,z){ c.save(); c.translate(b.x,b.y); if(b.state==='tele') c.translate(rnd(-2,2),0); ln(c,4); c.fillStyle=b.hit>0?'#fff':ZONES[Math.min(z,3)].tint; c.beginPath(); c.ellipse(0,-60,80,70,0,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle='#f3e6c4'; c.beginPath(); c.arc(0,-60,40,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle='#000'; c.fillRect(-18,-72,8,8); c.fillRect(10,-72,8,8); c.fillStyle='#e8442e'; c.beginPath(); c.arc(0,-40,10,0,Math.PI*2); c.fill(); c.restore(); },
  proj(c,p){ c.save(); c.translate(p.x,p.y); ln(c,2); c.fillStyle=p.col||'#f0c04a'; c.beginPath(); c.arc(0,0,10,0,Math.PI*2); c.fill(); c.stroke(); c.restore(); }
};

})();
