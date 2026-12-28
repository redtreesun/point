/* POINT STUDIO — 053 한 획 베기 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "053", "slug": "one-line", "title": "한 획 베기", "tagline": "스와이프 한 번으로 베어내는 수묵 검술 액션", "art": "수묵화", "pal": ["#e9e4d8", "#2f2f2f", "#b23a48", "#cfc8b8", "#8d99ae"], "bgm": {"bpm": 90, "scale": "hira", "lead": "sine", "bass": "triangle", "perc": "none", "mel": [0, 2, 1, 3, 2, 4, 1, 0]}, "control": "화면을 스와이프해 날아오는 적을 한 획으로 베어요 (먹 게이지 100%면 한 획 필살)", "loopText": "5개 산봉우리 서사 · 유물 6종 · 강화 5종 · 검객 도감 6종 · 먹 게이지 필살 · 보스전", "codex": ["낙엽 검객", "대나무 검객", "구름 검객", "파도 검객", "달빛 검객", "천년 검객"], "story": [["첫 산봉우리", "먹이 스며드는 산에서 첫 획을 그어라"], ["대나무 숲", "바람을 베면 소리가 난다"], ["구름 능선", "구름 위로 오르는 검객"], ["파도 협곡", "물보라 사이로 검광이 번뜩"], ["달빛 봉우리", "천년 검객의 그림자를 베어라"]], "relics": [{"n": "벼루의 먹", "d": "먹 게이지 획득 +30%", "e": {"p": 0.15}}, {"n": "가벼운 발", "d": "이동 +15%", "e": {"s": 0.15}}, {"n": "무명 도복", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "긴 칼집", "d": "베기 범위 +25%", "e": {"m": 0.25}}, {"n": "동전 꾸러미", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "검객의 표식", "d": "공격력 +10%, 속도 +10%", "e": {"p": 0.1, "s": 0.1}}], "tints": ["#efe9dc", "#e6e9e0", "#dfe4ea", "#e4e9ee", "#e8e2d6"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 053 한 획 베기 — 검술 액션 · 수묵 ===== */
var PA=CFG.pal;
function inkWash(c,x,y,r,a){ c.globalAlpha=a; var g=c.createRadialGradient(x,y,r*.1,x,y,r); g.addColorStop(0,'rgba(40,40,45,.55)'); g.addColorStop(1,'rgba(40,40,45,0)'); c.fillStyle=g; c.beginPath(); c.ellipse(x,y,r,r*.5,0,0,6.283); c.fill(); c.globalAlpha=1; }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  inkWash(c,110,190,180,.9); inkWash(c,290,260,140,.7); inkWash(c,200,150,120,.6);
  c.strokeStyle='rgba(40,40,45,.35)'; c.lineWidth=2;
  for(var b=0;b<5;b++){ var x=24+b*86; c.beginPath(); c.moveTo(x, H); c.lineTo(x+6, H-220-((b*53)%120)); c.stroke(); }
  c.fillStyle='rgba(40,40,45,.12)'; c.fillRect(0,H-120,W,120);
}
function artHero(c,x,y,t){
  c.save(); c.translate(x,y);
  c.fillStyle='#23232a'; c.beginPath(); c.moveTo(0,-34); c.lineTo(16,10); c.lineTo(0,30); c.lineTo(-16,10); c.closePath(); c.fill();
  c.fillStyle=PA[2]; c.beginPath(); c.moveTo(-16,6); c.lineTo(16,6); c.lineTo(12,14); c.lineTo(-12,14); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-8,2.5,0,6.283); c.fill(); c.beginPath(); c.arc(5,-8,2.5,0,6.283); c.fill();
  c.strokeStyle='#23232a'; c.lineWidth=3; c.beginPath(); c.moveTo(18,6); c.lineTo(46,-30+Math.sin(t*6)*3); c.stroke();
  c.restore();
}
function artFoe(c,e,t){
  c.save(); c.translate(e.x,e.y);
  c.fillStyle=e.hp>1?'#3a3a44':PA[1]; c.beginPath();
  for(var i=0;i<11;i++){ var a=i/11*6.283, r=e.r*(.7+((i*29)%9)/22); c.lineTo(Math.cos(a)*r,Math.sin(a)*r); }
  c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-e.r*.25,-e.r*.1,e.r*.14,0,6.283); c.fill(); c.beginPath(); c.arc(e.r*.25,-e.r*.1,e.r*.14,0,6.283); c.fill();
  c.restore();
}
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  c.fillStyle='#2a2a33'; c.beginPath();
  for(var i=0;i<20;i++){ var a=i/20*6.283, r=b.r*(.8+Math.sin(t*2+i)*.12); c.lineTo(Math.cos(a)*r,Math.sin(a)*r); }
  c.closePath(); c.fill();
  c.fillStyle=PA[2]; c.beginPath(); c.arc(-b.r*.3,-b.r*.15,b.r*.14,0,6.283); c.fill(); c.beginPath(); c.arc(b.r*.3,-b.r*.15,b.r*.14,0,6.283); c.fill();
  c.restore();
}
window.GameSprites={bg:artBg, hero:artHero, foe:artFoe, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
