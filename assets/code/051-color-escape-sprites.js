/* POINT STUDIO — 051 수채색 도주 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "051", "slug": "color-escape", "title": "수채색 도주", "tagline": "색을 칠해 길을 만들며 달아나는 드로잉 액션", "art": "수채화", "pal": ["#f6e7c8", "#e07a5f", "#3d405b", "#f2cc8f", "#81b29a"], "bgm": {"bpm": 82, "scale": "major", "lead": "sine", "bass": "triangle", "perc": "lofi", "mel": [0, 4, 2, 5, 3, 1, 4, 2]}, "control": "손가락으로 길을 그어 캐릭터를 이끌고, 물감 구슬을 모아요", "loopText": "5개 챕터 서사 · 유물 6종 선택 · 강화 5종 · 색 도감 6종 · 챕터마다 보스전", "codex": ["연두 물감", "주홍 물감", "쪽빛 물감", "금박 물감", "무지개 물감", "여명 물감"], "story": [["여명의 골목", "물감이 말라가는 마을에서 도주가 시작된다"], ["붉은 시장", "주홍 물감을 찾아 시장을 가로질러"], ["쪽빛 다리", "강 위 다리, 잉크 괴물이 길을 막는다"], ["금박 언덕", "빛을 품은 언덕에서 마지막 색을 찾아"], ["여명의 정원", "여명 물감으로 마을을 되살려라"]], "relics": [{"n": "붓끝의 벼름", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "물감 양동이", "d": "이동 속도 +15%", "e": {"s": 0.15}}, {"n": "두꺼운 화지", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "흡수 스펀지", "d": "흡수 범위 +30%", "e": {"m": 0.3}}, {"n": "금박 조각", "d": "코인 획득 +20%", "e": {"g": 0.2}}, {"n": "무지개 팔레트", "d": "공격력 +8%, 속도 +8%", "e": {"p": 0.08, "s": 0.08}}], "tints": ["#ffe9c9", "#ffd7d0", "#cfe3ff", "#fff0c2", "#d9ffe4"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 051 수채색 도주 — 드로잉 액션 · 수채화 ===== */
var PA=CFG.pal;
function wash(c,x,y,r,col,a){ c.globalAlpha=a; var g=c.createRadialGradient(x,y,r*.12,x,y,r); g.addColorStop(0,col); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); c.globalAlpha=1; }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  wash(c,80+Math.sin(t*.3)*24,210,210,PA[3],.6);
  wash(c,310,540+Math.cos(t*.24)*26,250,PA[4],.5);
  wash(c,120,720,190,PA[1],.22);
  c.strokeStyle='rgba(90,70,50,.08)'; c.lineWidth=1;
  for(var i=0;i<15;i++){ c.beginPath(); c.moveTo(0,50+i*54+Math.sin(t+i)*4); c.lineTo(W,50+i*54+Math.cos(t+i)*4); c.stroke(); }
}
function artHero(c,x,y,t){
  var bob=Math.sin(t*4)*3;
  c.save(); c.translate(x,y+bob);
  var g=c.createLinearGradient(0,-26,0,26); g.addColorStop(0,PA[1]); g.addColorStop(1,PA[2]);
  c.fillStyle=g; c.beginPath(); c.moveTo(0,-26); c.bezierCurveTo(21,-8,18,25,0,27); c.bezierCurveTo(-18,25,-21,-8,0,-26); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(-7,-3,4,5,0,0,6.283); c.fill(); c.beginPath(); c.ellipse(7,-3,4,5,0,0,6.283); c.fill();
  c.fillStyle='#2b2b33'; c.beginPath(); c.arc(-7,-2,2,0,6.283); c.fill(); c.beginPath(); c.arc(7,-2,2,0,6.283); c.fill();
  c.fillStyle='rgba(255,255,255,.65)'; c.beginPath(); c.ellipse(-7,-11,3,7,-.4,0,6.283); c.fill();
  c.restore();
}
function artFoe(c,e,t){
  c.save(); c.translate(e.x,e.y); c.rotate(Math.sin(t*3+e.x)*.18);
  c.fillStyle=e.kind===2?PA[2]:PA[2]; c.beginPath();
  for(var i=0;i<10;i++){ var a=i/10*6.283, r=e.r*(.78+((i*37)%10)/26); c.lineTo(Math.cos(a)*r,Math.sin(a)*r); }
  c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-e.r*.3,-e.r*.1,e.r*.17,0,6.283); c.fill(); c.beginPath(); c.arc(e.r*.3,-e.r*.1,e.r*.17,0,6.283); c.fill();
  c.fillStyle='#222'; c.beginPath(); c.arc(-e.r*.3,-e.r*.1,e.r*.07,0,6.283); c.fill(); c.beginPath(); c.arc(e.r*.3,-e.r*.1,e.r*.07,0,6.283); c.fill();
  c.restore();
}
function artItem(c,x,y,r,t){ wash(c,x,y,r*2.6,PA[1],.4); c.fillStyle=PA[1]; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r+3,0,6.283); c.stroke(); }
function artBoss(c,b,t){
  c.save(); c.translate(b.x, b.y+Math.sin(t*1.5)*10);
  c.fillStyle='rgba(60,50,70,.85)';
  c.beginPath();
  for(var i=0;i<18;i++){ var a=i/18*6.283, r=b.r*(.85+Math.sin(t*2+i)*.08); c.lineTo(Math.cos(a)*r, Math.sin(a)*r); }
  c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-22,-8,10,0,6.283); c.fill(); c.beginPath(); c.arc(22,-8,10,0,6.283); c.fill();
  c.fillStyle='#222'; c.beginPath(); c.arc(-22,-6,4,0,6.283); c.fill(); c.beginPath(); c.arc(22,-6,4,0,6.283); c.fill();
  c.restore();
}
window.GameSprites={bg:artBg, hero:artHero, foe:artFoe, item:artItem, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
