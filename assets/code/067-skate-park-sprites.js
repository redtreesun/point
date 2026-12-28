/* POINT STUDIO — 067 스케이트보드 파크 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "067", "slug": "skate-park", "title": "스케이트보드 파크", "tagline": "방향을 순서대로 눌러 트릭을 잇는 로우폴리 스케이트", "art": "로우폴리", "pal": ["#1b2233", "#ff6b35", "#4ecdc4", "#2f3e57", "#ffe66d"], "bgm": {"bpm": 128, "scale": "min", "lead": "square", "bass": "triangle", "perc": "hat", "mel": [0, 2, 3, 5, 4, 2, 1, 0]}, "control": "화면에 뜨는 방향(←→↑↓)을 순서대로 탭해 트릭을 이어요", "loopText": "5개 파크 서사 · 유물 6종 · 강화 5종 · 트릭 도감 6종 · 보스전", "codex": ["올리", "노즈그라인드", "킥플립", "셔비트", "임파서블", "900"], "story": [["첫 파크", "보드가 굴러가기 시작"], ["쿼터파이프", "공중에 뜬다"], ["레일", "그라인드가 터지고"], ["빅에어", "높이 뛰어오르고"], ["파크의 전설", "900을 노려라"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff2d6", "#ffe0d6", "#dff6ff", "#fff7c9", "#e6ffe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 067 스케이트보드 파크 — 콤보 트릭 시퀀스 · 로우폴리 */
var PA=CFG.pal;
function poly(c,x,y,r,n,col,rot){ c.beginPath(); for(var i=0;i<n;i++){ var a=i/n*6.283+(rot||0); c.lineTo(x+Math.cos(a)*r, y+Math.sin(a)*r); } c.closePath(); c.fillStyle=col; c.fill(); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.stroke(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<7;i++) poly(c, 60+i*70, 140+((i*53)%300), 90, 5, i%2?PA[3]:PA[4], i*.6);
  c.fillStyle=PA[1]; c.fillRect(0,H-90,W,90);
  poly(c, W/2, H-90, 80, 3, PA[2], 0);
}
function artBoss(c,b,t){
  poly(c,b.x,b.y,b.r,6,PA[1],t*.4); poly(c,b.x,b.y,b.r*.6,6,PA[2],-t*.4);
}
window.GameSprites={bg:artBg, boss:artBoss};
var DIRS=['←','→','↑','↓'];

  window.POINT_SPRITES = window.GameSprites;
})();
