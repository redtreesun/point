/* POINT STUDIO — 070 e스포츠 감독 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "070", "slug": "esports-coach", "title": "e스포츠 감독", "tagline": "지령을 내려 경기를 지휘하는 홀로그램 전술", "art": "홀로그램 UI", "pal": ["#03131f", "#00ffc8", "#ff4d6d", "#0a2637", "#3dff9e"], "bgm": {"bpm": 138, "scale": "min", "lead": "square", "bass": "square", "perc": "hat", "mel": [0, 2, 5, 3, 4, 1, 2, 0]}, "control": "화면에 뜨는 지령 지점을 탭해 지휘해요", "loopText": "5개 리그 서사 · 유물 6종 · 강화 5종 · 선수 도감 6종 · 보스전", "codex": ["신입 감독", "전술가", "리그 코치", "월드 코치", "명감독", "전설"], "story": [["첫 리그", "감독석에 앉다"], ["새벽 연습", "전술이 맞아 떨어지고"], ["플레이오프", "선수들이 부딪히고"], ["결승전", "한 명이 남았다"], ["월드 챔피언", "마지막 지령"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#d9fff4", "#d6f6ff", "#e6f0ff", "#fff2c9", "#e6ffe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 070 e스포츠 감독 — 전술 지휘 · 홀로그램 UI */
var PA=CFG.pal;
function holo(c,x,y,w,h,col){ c.strokeStyle=col; c.lineWidth=2; c.shadowColor=col; c.shadowBlur=10; c.strokeRect(x,y,w,h); c.shadowBlur=0; }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<12;i++){ c.strokeStyle='rgba(0,255,200,.12)'; c.lineWidth=1; c.beginPath(); c.moveTo(0,i*60+t*10%60); c.lineTo(W,i*60+t*10%60); c.stroke(); }
  holo(c,20,120,W-40,H-320,PA[1]);
}
function artBoss(c,b,t){ holo(c,b.x-b.r,b.y-b.r,b.r*2,b.r*2,PA[2]); c.fillStyle=PA[2]; c.beginPath(); c.arc(b.x,b.y,b.r*.4,0,6.283); c.fill(); }
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
