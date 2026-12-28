/* POINT STUDIO — 073 마법 소녀 연대 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "073", "slug": "magical-squad", "title": "마법 소녀 연대", "tagline": "탭으로 게이지를 모아 변신 광선을 쏘는 마법진 액션", "art": "마법진", "pal": ["#1a0b2e", "#ff77e1", "#fff176", "#7b2cbf", "#4cc9f0"], "bgm": {"bpm": 144, "scale": "major", "lead": "square", "bass": "square", "perc": "hat", "mel": [0, 4, 5, 3, 2, 4, 1, 0]}, "control": "탭해서 변신 게이지를 채우고, 가득 차면 광선이 발사돼요", "loopText": "5개 밤 서사 · 유물 6종 · 강화 5종 · 마법 도감 6종 · 보스전", "codex": ["달빛 변신", "별빛 변신", "꽃잎 변신", "눈꽃 변신", "무지개 변신", "프리즘 변신"], "story": [["첫 밤", "수첩이 빛난다"], ["달빛 광장", "변신한 소녀들이 모이고"], ["별의 탑", "어둠이 몰려온다"], ["유성", "별이 떨어진다"], ["마지막 변신", "연대의 힘으로"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#ffe6fb", "#e6f0ff", "#fff7cc", "#f0e6ff", "#e6ffe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 073 마법 소녀 연대 — 변신 콤보 액션 · 마법진 */
var PA=CFG.pal;
function star(c,x,y,r,col){ c.save(); c.translate(x,y); c.fillStyle=col; c.beginPath();
  for(var i=0;i<10;i++){ var a=i/10*6.283-1.57; var rr=i%2?r*.45:r; c.lineTo(Math.cos(a)*rr, Math.sin(a)*rr); } c.closePath(); c.fill(); c.restore(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<5;i++){ c.strokeStyle=PA[3]; c.lineWidth=2; c.beginPath(); c.arc(W/2,H/2, 80+i*50+Math.sin(t+i)*6, 0, 6.283); c.stroke(); }
  for(var k=0;k<12;k++) star(c, (k*97)%W, (k*67)%H, 8, PA[4]);
}
function artBoss(c,b,t){ star(c,b.x,b.y,b.r,PA[1]); star(c,b.x,b.y,b.r*.6,PA[2]); }
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
