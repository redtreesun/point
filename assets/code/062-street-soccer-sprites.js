/* POINT STUDIO — 062 길거리 축구 스트라이크 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "062", "slug": "street-soccer", "title": "길거리 축구 스트라이크", "tagline": "스와이프로 공을 차는 그래피티 축구 액션", "art": "그래피티", "pal": ["#14131a", "#00e5ff", "#ff2d95", "#ffd166", "#7cffb2"], "bgm": {"bpm": 140, "scale": "major", "lead": "square", "bass": "sawtooth", "perc": "hat", "mel": [0, 3, 5, 4, 2, 3, 1, 0]}, "control": "공을 스와이프로 차서 골대에 꽂아요", "loopText": "5개 골목 구장 서사 · 유물 6종 · 강화 5종 · 선수 도감 6종 · 보스전", "codex": ["스트리트 루키", "테크니션", "프리키커", "캡틴", "에이스", "레전드"], "story": [["첫 골목", "벽에 분필로 골대를 그린다"], ["야시장", "공이 간판을 맞히고"], ["철길 구장", "기차 소리와 함께 슛"], ["밤의 골목", "어둠 속 슛"], ["거리의 전설", "전설과의 원온원"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff2d6", "#ffe0ee", "#dff6ff", "#fff7c9", "#e6ffe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 062 길거리 축구 스트라이크 — 스와이프 슈팅 · 그래피티 */
var PA=CFG.pal;
function spray(c,x,y,r,col,a){ c.globalAlpha=a; for(var i=0;i<18;i++){ c.fillStyle=col; c.beginPath(); c.arc(x+rnd(-r,r), y+rnd(-r,r), rnd(2,5),0,6.283); c.fill(); } c.globalAlpha=1; }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  spray(c,80,180,90,PA[1],.5); spray(c,300,420,110,PA[2],.45); spray(c,150,660,100,PA[3],.4);
  c.strokeStyle=PA[2]; c.lineWidth=6; c.beginPath(); c.moveTo(0,H-110); c.lineTo(W,H-110); c.stroke();
  c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=3; c.strokeRect(120,H-220,150,110);
}
function artBall(c,x,y,r,t){
  c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill();
  c.strokeStyle=PA[0]; c.lineWidth=3; c.stroke();
  c.fillStyle=PA[0]; for(var i=0;i<5;i++){ var a=i/5*6.283+t; c.beginPath(); c.arc(x+Math.cos(a)*r*.5, y+Math.sin(a)*r*.5, r*.22,0,6.283); c.fill(); }
}
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  c.fillStyle=PA[4]; c.beginPath(); c.arc(0,0,b.r,0,6.283); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-b.r*.3,-b.r*.2,b.r*.16,0,6.283); c.fill(); c.beginPath(); c.arc(b.r*.3,-b.r*.2,b.r*.16,0,6.283); c.fill();
  c.restore();
}
window.GameSprites={bg:artBg, ball:artBall, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
