/* POINT STUDIO — 068 드리프트 레이싱 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "068", "slug": "drift-racing", "title": "드리프트 레이싱", "tagline": "차선을 달려 장애물을 피하는 애니메 셀 레이싱", "art": "애니메 셀", "pal": ["#f0f4ff", "#ff3b5c", "#1f7aff", "#c9d6e8", "#ffd23f"], "bgm": {"bpm": 150, "scale": "min", "lead": "square", "bass": "sawtooth", "perc": "hat", "mel": [0, 3, 5, 4, 2, 3, 1, 0]}, "control": "좌우로 차를 움직여 장애물을 피해 달려요", "loopText": "5개 서킷 서사 · 유물 6종 · 강화 5종 · 차 도감 6종 · 보스전", "codex": ["입문 카트", "스포츠 쿠페", "드리프트 머신", "터보 머신", "프로토타입", "전설의 머신"], "story": [["첫 서킷", "시동이 걸린다"], ["야간 도로", "헤드라이트가 번쩍"], ["터널", "터널을 가르고"], ["결승선", "결승선이 보인다"], ["전설의 서킷", "전설의 라이벌과"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff0f4", "#e6f0ff", "#fff6cc", "#ffe6f7", "#e6ffe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 068 드리프트 레이싱 — 레이싱 · 애니메 셀 */
var PA=CFG.pal;
function cell(c,path){ c.strokeStyle='#111'; c.lineWidth=4; c.stroke(path); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  c.fillStyle=PA[3]; c.beginPath(); c.moveTo(0,H); c.lineTo(W/2,0); c.lineTo(W,H); c.fill();
  c.strokeStyle=PA[1]; c.lineWidth=6; c.beginPath(); c.moveTo(W/2,0); c.lineTo(W/2,H); c.stroke();
  c.strokeStyle='#fff'; c.lineWidth=6; c.setLineDash([40,40]); c.beginPath(); c.moveTo(W/2, (t*260)%120); c.lineTo(W/2,H); c.stroke(); c.setLineDash([]);
}
function artCar(c,x,y,col,tilt){
  c.save(); c.translate(x,y); c.rotate(tilt);
  c.fillStyle=col; c.beginPath(); c.moveTo(-26,10); c.lineTo(-18,-16); c.lineTo(18,-16); c.lineTo(26,10); c.closePath(); c.fill(); cell(c,c.currentPath);
  c.fillStyle='#111'; c.fillRect(-22,10,14,8); c.fillRect(8,10,14,8);
  c.restore();
}
function artBoss(c,b,t){
  artCar(c,b.x,b.y,PA[2],Math.sin(t*3)*.2); c.fillStyle=PA[4]; c.fillRect(b.x-30,b.y-40,60,8);
}
window.GameSprites={bg:artBg, car:artCar, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
