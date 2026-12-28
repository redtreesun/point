/* POINT STUDIO — 063 테니스 랠리 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "063", "slug": "tennis-rally", "title": "테니스 랠리", "tagline": "움직이는 공을 구간에서 탭하는 점묘화 테니스", "art": "점묘화", "pal": ["#fbf7ef", "#2e7d32", "#ffca28", "#c8e6c9", "#81c784"], "bgm": {"bpm": 118, "scale": "major", "lead": "triangle", "bass": "triangle", "perc": "hat", "mel": [0, 2, 4, 3, 5, 4, 2, 0]}, "control": "공이 라켓 구간에 들어올 때 탭해 스윙!", "loopText": "5개 코트 서사 · 유물 6종 · 강화 5종 · 상대 도감 6종 · 보스전", "codex": ["클레이 코트", "잔디 코트", "하드 코트", "실내 코트", "중앙 코트", "센터 코트"], "story": [["첫 코트", "첫 서브가 날아온다"], ["잔디 코트", "공이 풀밭에 튀고"], ["하드 코트", "스피드가 붙는다"], ["중앙 코트", "관중이 숨죽이고"], ["센터 코트", "마지막 랠리"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff8e6", "#eaffea", "#e8f4ff", "#fff7cc", "#e6fbe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 063 테니스 랠리 — 이동 표적 타이밍 · 점묘화 */
var PA=CFG.pal;
function dot(c,x,y,r,col){ c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<340;i++){ var x=(i*97)%W, y=(i*53)%H; dot(c,x,y,2+((i*7)%3), i%3?PA[3]:PA[4]); }
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,H-160); c.lineTo(W,H-160); c.stroke();
}
function artBoss(c,b,t){
  for(var i=0;i<40;i++){ var a=i/40*6.283; dot(c, b.x+Math.cos(a)*b.r*.7, b.y+Math.sin(a)*b.r*.7, 5, PA[4]); }
  dot(c,b.x,b.y,b.r*.4,PA[1]);
}
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
