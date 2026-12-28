/* POINT STUDIO — 057 컵 탑 수호자 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "057", "slug": "cup-stack", "title": "컵 탑 수호자", "tagline": "타이밍에 맞춰 컵을 쌓는 크레용 스택 액션", "art": "크레용", "pal": ["#fff7e6", "#f4a259", "#5b8e7d", "#f7d6a0", "#bc4b51"], "bgm": {"bpm": 96, "scale": "major", "lead": "triangle", "bass": "sine", "perc": "lofi", "mel": [0, 2, 4, 5, 3, 1, 2, 4]}, "control": "좌우로 움직이는 컵을 타이밍에 맞춰 탭해 쌓아요", "loopText": "5개 선반 서사 · 유물 6종 · 강화 5종 · 컵 도감 6종 · 보스전", "codex": ["종이컵", "유리컵", "도자기컵", "구리컵", "은컵", "별컵"], "story": [["첫 선반", "컵이 하나, 둘 쌓이기 시작"], ["부엌 창가", "바람이 컵을 흔든다"], ["단단한 탑", "높이 쌓을수록 위태롭다"], ["컵의 탑", "손끝 감각으로 버텨라"], ["별의 선반", "별컵으로 탑을 완성하라"]], "relics": [{"n": "고무장갑", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "미끄럼 방지", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "두꺼운 쟁반", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 손", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 통", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "무늬 접시", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff8e6", "#ffeeda", "#eaf2ff", "#fff6cc", "#e9fbee"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 057 컵 탑 수호자 — 물리 스택 액션 · 크레용 ===== */
var PA=CFG.pal;
function cray(c,x,y,w,h,col){
  c.save(); c.translate(x,y);
  c.fillStyle=col; c.fillRect(-w/2,-h,w,h);
  c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.beginPath();
  for(var i=0;i<3;i++){ c.moveTo(-w/2+2+i, -h+3+i*3); c.lineTo(w/2-2+i, -h+3+i*3); } c.stroke();
  c.restore();
}
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  c.fillStyle=PA[3]; c.fillRect(0,H-120,W,120);
  for(var i=0;i<14;i++){ c.strokeStyle='rgba(180,140,90,.25)'; c.lineWidth=3; c.beginPath(); c.moveTo(0, 60+i*50); c.lineTo(W, 62+i*50); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(320,80,36,0,6.283); c.fill();
}
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  c.fillStyle=PA[4]; c.beginPath(); c.arc(0,0,b.r,0,6.283); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-b.r*.3,-b.r*.2,b.r*.16,0,6.283); c.fill(); c.beginPath(); c.arc(b.r*.3,-b.r*.2,b.r*.16,0,6.283); c.fill();
  c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.arc(0,b.r*.2,b.r*.4,0,Math.PI); c.stroke();
  c.restore();
}
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
