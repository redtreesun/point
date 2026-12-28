/* 044-orbital-gunner shared sprites + FX, extracted from the original 044-orbital-gunner-ultra.html (read-only source). Constants copied from the same file. */
(function(){

const NUM='044', SLUG='orbital-gunner', KEY='point.044.orbital-gunner.v1';
const W=390,H=800, CX=195, CY=400, RING=120;
const ORBITS=[
  {name:'화성 벨트', hue:'#ff4f8b', grid:'#ff4f8b', bg:'#06020a', rocks:'#ff9ab8'},
  {name:'목성 궤도', hue:'#ffb300', grid:'#ffb300', bg:'#0a0702', rocks:'#ffd27a'},
  {name:'카이퍼 벨트', hue:'#38f2ff', grid:'#38f2ff', bg:'#02060c', rocks:'#9ff'}
];
const RELICS=[
  {id:'rate', name:'과열 냉각기', desc:'발사 속도 +25%', apply:s=>s.cool*=0.75},
  {id:'multi', name:'이중 포신', desc:'탄 2발 동시 발사', apply:s=>s.shots=Math.min(3,s.shots+1)},
  {id:'charge', name:'축전 코일', desc:'차지 속도 +50%', apply:s=>s.chargeSpd*=1.5},
  {id:'shield', name:'궤도 방패', desc:'최대 방호막 +2', apply:s=>{s.maxhp+=2;s.hp+=2;}},
  {id:'pierce', name:'관통 탄두', desc:'적 1기 관통', apply:s=>s.pierce+=1},
  {id:'orb', name:'위성 포드', desc:'회전 위성 탄 추가', apply:s=>s.orbs+=1}
];
const ROCK={small:{hp:1,spd:24,r:10,c:'rockA',coin:1,name:'소행성'},big:{hp:4,spd:18,r:20,c:'rockB',coin:4,name:'거대 운석'},drone:{hp:2,spd:34,r:12,c:'drone',coin:3,name:'드론'},boss:{hp:50,spd:20,r:40,c:'boss',coin:60,name:'궤도 보스'}};


// ---------- GameSprites: neon wireframe ----------
const GameSprites={
  palette:{neon:'#38f2ff',hot:'#ff3fa4'},
  grid(c,t,orb){
    const O=ORBITS[orb]; c.fillStyle=O.bg; c.fillRect(0,0,W,H);
    c.save(); c.strokeStyle=O.grid; c.globalAlpha=0.14; c.lineWidth=1;
    for(let r=40;r<=420;r+=40){ c.beginPath(); c.arc(CX,CY,r+((t*20)%40),0,6.283); c.stroke(); }
    for(let a=0;a<12;a++){ const ang=a/12*6.283+t*0.05; c.beginPath(); c.moveTo(CX,CY); c.lineTo(CX+Math.cos(ang)*420,CY+Math.sin(ang)*420); c.stroke(); }
    c.restore();
  },
  turret(c,t,ang,charge,hpRatio){
    c.save(); c.translate(CX,CY);
    c.strokeStyle=this.palette.neon; c.lineWidth=2; c.shadowColor=this.palette.neon; c.shadowBlur=10;
    c.beginPath(); c.arc(0,0,RING,0,6.283); c.stroke();
    c.beginPath(); c.arc(0,0,RING-14,0,6.283); c.stroke();
    c.save(); c.rotate(ang); c.strokeStyle=this.palette.hot; c.shadowColor=this.palette.hot;
    c.beginPath(); c.moveTo(RING-24,-8); c.lineTo(RING+14,-6); c.lineTo(RING+14,6); c.lineTo(RING-24,8); c.closePath(); c.stroke();
    if(charge>0.02){ c.beginPath(); c.arc(RING+18,0,4+charge*12,0,6.283); c.fillStyle='rgba(255,63,164,'+(0.3+charge*0.7)+')'; c.fill(); }
    c.restore();
    c.strokeStyle=this.palette.neon; c.beginPath(); c.arc(0,0,14,0,6.283); c.stroke();
    c.beginPath(); c.arc(0,0,RING*(hpRatio||0),0,6.283); c.strokeStyle='rgba(255,63,164,.4)'; c.stroke();
    c.restore();
  },
  rock(c,t,type,x,y,hit){
    const d=ROCK[type]; c.save(); c.translate(x,y); c.rotate(t*1.5+x);
    c.strokeStyle=hit?'#fff':(type==='drone'?this.palette.hot:this.palette.neon); c.shadowColor=c.strokeStyle; c.shadowBlur=8; c.lineWidth=2;
    if(type==='drone'){ c.strokeRect(-d.r,-d.r/2,d.r*2,d.r); c.beginPath(); c.moveTo(-d.r,0); c.lineTo(-d.r-6,0); c.moveTo(d.r,0); c.lineTo(d.r+6,0); c.stroke(); }
    else { c.beginPath(); for(let i=0;i<6;i++){ const a=i/6*6.283, rr=d.r*(0.8+((i*7)%3)*0.1); c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.stroke(); }
    c.restore();
  },
  boss(c,t,x,y,hpRatio){
    c.save(); c.translate(x,y); c.rotate(t*0.6); c.strokeStyle=this.palette.hot; c.shadowColor=this.palette.hot; c.shadowBlur=14; c.lineWidth=3;
    for(let k=0;k<3;k++){ c.beginPath(); c.arc(0,0,40-k*10,0,6.283); c.stroke(); }
    c.beginPath(); c.moveTo(-40,0); c.lineTo(40,0); c.moveTo(0,-40); c.lineTo(0,40); c.stroke();
    c.restore(); c.fillStyle='rgba(255,63,164,.8)'; c.fillRect(x-40,y-54,80*hpRatio,4);
  },
  bullet(c,x,y,a,col){ c.save(); c.strokeStyle=col; c.shadowColor=col; c.shadowBlur=10; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a)*10,y-Math.sin(a)*10); c.stroke(); c.restore(); },
  shard(c,x,y,col){ c.save(); c.fillStyle=col; c.shadowColor=col; c.shadowBlur=6; c.fillRect(x,y,3,3); c.restore(); }
};
window.GameSprites=GameSprites;
// ---------- GameFX ----------
const parts=[]; let shake=0, shakeAmt=0;
const GameFX={
  burst(x,y,col,n=10){ for(let i=0;i<n;i++){ const a=Math.random()*6.283,s=50+Math.random()*180; parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:0.45,max:0.45,col}); } },
  shake(a){ shake=Math.max(shake,a); },
  draw(c){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=0.016; if(p.life<=0){ parts.splice(i,1); continue; } p.x+=p.vx*0.016; p.y+=p.vy*0.016; c.globalAlpha=p.life/p.max; c.fillStyle=p.col; c.fillRect(p.x,p.y,3,3); } c.globalAlpha=1; },
  tick(dt){ if(shake>0) shake=Math.max(0,shake-dt*18); shakeAmt=shake; }
};
window.GameFX=GameFX;
})();
