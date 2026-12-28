/* POINT STUDIO — 061 야구단 타격 노트 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "061", "slug": "baseball-club", "title": "야구단 타격 노트", "tagline": "나타난 공을 탭해 치는 만화 스크린톤 타격 액션", "art": "만화 스크린톤", "pal": ["#f4f1ea", "#22252a", "#d7263d", "#c9c3b6", "#7a7f87"], "bgm": {"bpm": 104, "scale": "major", "lead": "square", "bass": "triangle", "perc": "hat", "mel": [0, 4, 2, 5, 3, 1, 4, 2]}, "control": "타석에 나타난 공을 탭해 치는 타이밍 타격", "loopText": "5개 구장 서사 · 유물 6종 · 강화 5종 · 선수 도감 6종 · 보스전", "codex": ["신인 타자", "주전 타자", "4번 타자", "홈런왕", "감독", "전설"], "story": [["첫 구장", "첫 타석에 서는 소리가 들린다"], ["붉은 흙", "공이 흙먼지를 일으킨다"], ["야간 경기", "조명 아래 홈런이 터지고"], ["9회 2아웃", "마지막 공을 노려라"], ["전설의 타석", "전설과의 승부"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff6e0", "#ffe8dc", "#e6efff", "#fff2c9", "#e8fbe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 061 야구단 타격 노트 — 타이밍 타격 · 만화 스크린톤 */
var PA=CFG.pal;
function tone(c,x,y,r,col){ c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<26;i++) for(var j=0;j<10;j++){ if((i+j)%2===0){ c.fillStyle='rgba(0,0,0,.05)'; c.beginPath(); c.arc(i*20, j*20+((i*7)%13), 4,0,6.283); c.fill(); } }
  c.fillStyle=PA[3]; c.fillRect(0,H-120,W,120);
  c.strokeStyle=PA[1]; c.lineWidth=4; c.beginPath(); c.moveTo(0,H-120); c.lineTo(W,H-120); c.stroke();
}
function artBall(c,x,y,r,t){ tone(c,x,y,r,'#fff'); c.strokeStyle=PA[1]; c.lineWidth=3; c.stroke(); c.beginPath(); c.arc(x-r*.4,y-r*.3,r*.2,0,6.283); c.stroke(); }
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  c.fillStyle=PA[4]; c.fillRect(-40,-50,80,100);
  c.fillStyle='#fff'; c.beginPath(); c.arc(-14,-20,8,0,6.283); c.fill(); c.beginPath(); c.arc(14,-20,8,0,6.283); c.fill();
  c.strokeStyle=PA[1]; c.lineWidth=3; c.beginPath(); c.arc(0,10,18,0,Math.PI); c.stroke();
  c.restore();
}
window.GameSprites={bg:artBg, ball:artBall, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
