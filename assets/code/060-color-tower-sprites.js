/* POINT STUDIO — 060 컬러 타워 사수 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "060", "slug": "color-tower", "title": "컬러 타워 사수", "tagline": "색 블록을 쏘아 탑을 지키는 네온 타워 디펜스", "art": "네온 사이버펑크", "pal": ["#0a0a18", "#ff2d95", "#4cc9f0", "#1a1a3a", "#7b2cbf"], "bgm": {"bpm": 132, "scale": "min", "lead": "sawtooth", "bass": "sawtooth", "perc": "hat", "mel": [0, 3, 2, 5, 4, 1, 3, 0]}, "control": "손가락으로 색 블록을 조준해 탑을 지키는 포탑을 쏴요", "loopText": "5개 층 서사 · 유물 6종 · 강화 5종 · 블록 도감 6종 · 보스전", "codex": ["빨강 블록", "파랑 블록", "초록 블록", "노랑 블록", "보라 블록", "무지개 블록"], "story": [["첫 층", "네온 불빛 아래 탑이 깨어난다"], ["거울 층", "반사되는 블록을 쏘아라"], ["전선 층", "전류가 탑을 노린다"], ["보랏빛 층", "색이 뒤섞이는 곳"], ["무지개 정상", "무지개 블록으로 탑을 지켜라"]], "relics": [{"n": "네온 배터리", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "오버클럭", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "강화 외벽", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "광각 렌즈", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "크레딧 칩", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "프리즘 코어", "d": "공격력 +10%, 속도 +10%", "e": {"p": 0.1, "s": 0.1}}], "tints": ["#d9e0ff", "#d0f4ff", "#e2d6ff", "#ffd6f0", "#d6ffe6"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 060 컬러 타워 사수 — 타워 디펜스 슈터 · 네온 사이버펑크 ===== */
var PA=CFG.pal;
function neon(c,x,y,r,col){ c.shadowColor=col; c.shadowBlur=18; c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); c.shadowBlur=0; }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(76,201,240,.18)'; c.lineWidth=1;
  for(var i=0;i<16;i++){ c.beginPath(); c.moveTo(0, i*56+t*20%56); c.lineTo(W, i*56+t*20%56); c.stroke(); }
  for(var k=0;k<10;k++){ c.beginPath(); c.moveTo(k*44,0); c.lineTo(k*44,H); c.stroke(); }
  c.strokeStyle=PA[1]; c.lineWidth=3; c.beginPath(); c.moveTo(0,H-60); c.lineTo(W,H-60); c.stroke();
}
function artTower(c,x,y){
  c.fillStyle=PA[3]; c.fillRect(x-34,y-70,68,70);
  c.strokeStyle=PA[2]; c.lineWidth=2; c.strokeRect(x-34,y-70,68,70);
  neon(c,x,y-84,12,PA[2]);
}
function artFoe(c,e,t){
  c.save(); c.translate(e.x,e.y); c.rotate(t);
  c.shadowColor=PA[4]; c.shadowBlur=14; c.fillStyle=PA[4];
  c.fillRect(-e.r*.6,-e.r*.6,e.r*1.2,e.r*1.2);
  c.shadowBlur=0; c.restore();
}
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  c.shadowColor=PA[1]; c.shadowBlur=30; c.strokeStyle=PA[1]; c.lineWidth=4;
  c.beginPath(); for(var i=0;i<6;i++){ var a=i/6*6.283+t; c.lineTo(Math.cos(a)*b.r, Math.sin(a)*b.r); } c.closePath(); c.stroke();
  c.shadowBlur=0; neon(c,0,0,b.r*.35,PA[2]); c.restore();
}
window.GameSprites={bg:artBg, tower:artTower, foe:artFoe, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
