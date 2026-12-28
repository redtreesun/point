/* POINT STUDIO — 065 복싱 링 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "065", "slug": "boxing-ring", "title": "복싱 링", "tagline": "날아오는 펀치 방향을 맞혀 받아치는 클레이 격투", "art": "클레이", "pal": ["#2a1d1a", "#e63946", "#f1c40f", "#5a463c", "#b5651d"], "bgm": {"bpm": 146, "scale": "min", "lead": "square", "bass": "sawtooth", "perc": "janggu", "mel": [0, 2, 3, 5, 4, 2, 1, 0]}, "control": "날아오는 펀치의 방향(왼쪽·가운데·오른쪽)에 맞춰 탭해 받아쳐요", "loopText": "5개 체급 서사 · 유물 6종 · 강화 5종 · 챔피언 도감 6종 · 보스전", "codex": ["플라이급", "밴텀급", "페더급", "라이트급", "웰터급", "헤비급"], "story": [["첫 라운드", "종이 울리고 첫 잽"], ["붉은 링", "상대의 스텝이 빨라진다"], ["3라운드", "체력이 한계에"], ["챔피언전", "벨트가 눈앞에"], ["전설의 링", "전설과의 12라운드"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#ffe9dc", "#ffd6d6", "#e6e9ff", "#fff3cc", "#e8fbe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 065 복싱 링 — 방향 반응 격투 · 클레이 */
var PA=CFG.pal;
function clay(c,x,y,r,col){
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.arc(x+3,y+4,r,0,6.283); c.fill();
  var g=c.createRadialGradient(x-r*.3,y-r*.3,r*.2,x,y,r); g.addColorStop(0,'#fff'); g.addColorStop(1,col);
  c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill();
}
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  c.fillStyle=PA[3]; c.fillRect(0,H-140,W,140);
  c.strokeStyle=PA[2]; c.lineWidth=6; c.strokeRect(20,120,W-40,H-320);
  for(var i=0;i<5;i++) clay(c, 60+i*70, 70, 16, PA[4]);
}
function artBoss(c,b,t){
  clay(c,b.x,b.y,b.r,PA[4]);
  c.fillStyle='#fff'; c.beginPath(); c.arc(b.x-b.r*.3,b.y-b.r*.2,b.r*.16,0,6.283); c.fill(); c.beginPath(); c.arc(b.x+b.r*.3,b.y-b.r*.2,b.r*.16,0,6.283); c.fill();
  clay(c,b.x-b.r*.9,b.y+b.r*.5,b.r*.35,PA[1]); clay(c,b.x+b.r*.9,b.y+b.r*.5,b.r*.35,PA[1]);
}
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
