/* POINT STUDIO — 059 고양이 밥 배달 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "059", "slug": "cat-feeding", "title": "고양이 밥 배달", "tagline": "나타난 고양이를 탭해 밥 주는 픽셀 표적 슈팅", "art": "픽셀아트", "pal": ["#fdf0d5", "#e07a5f", "#3d405b", "#f2cc8f", "#81b29a"], "bgm": {"bpm": 84, "scale": "major", "lead": "sine", "bass": "triangle", "perc": "lofi", "mel": [0, 4, 2, 5, 3, 1, 4, 2]}, "control": "나타났다 사라지는 고양이를 탭해 밥을 줘요", "loopText": "5개 골목 서사 · 유물 6종 · 강화 5종 · 고양이 도감 6종 · 보스전", "codex": ["치즈냥", "까망냥", "삼색냥", "턱시도냥", "고등어냥", "대장냥"], "story": [["첫 골목", "배고픈 고양이가 나타났다"], ["좁은 담장", "밥그릇이 하나씩 늘어난다"], ["시장 뒤편", "고양이들이 줄을 선다"], ["지붕 위", "대장냥의 등장"], ["골목의 왕", "대장냥에게 밥을 배달하라"]], "relics": [{"n": "참치 캔", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "가벼운 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "두꺼운 장갑", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 밥그릇", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "고양이 방울", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff4dc", "#ffe6cf", "#e6efff", "#fff6cc", "#e6fbe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 059 고양이 밥 배달 — 표적 슈팅 · 픽셀아트 ===== */
var PA=CFG.pal;
var PX=4;
function px(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(Math.round(x/PX)*PX, Math.round(y/PX)*PX, w*PX, h*PX); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  px(c,0,0,W/PX,6,PA[3]); px(c,0,H-30,W/PX,8,PA[3]);
  for(var i=0;i<20;i++) px(c,(i*37)%(W/PX), 20+((i*91)%140), 2,2,PA[4]);
}
function artCat(c,x,y,s,open){
  var u=3*s;
  px(c,x-u*2, y-u*2, u*4, u*4, PA[1]);
  px(c,x-u*2, y-u*3, u, u, PA[1]); px(c,x+u, y-u*3, u, u, PA[1]);
  px(c,x-u, y-u*.5, u*.5, u*.5, '#111'); px(c,x+u*.5, y-u*.5, u*.5, u*.5, '#111');
  px(c,x-u*.5, y+u*.5, u, open?u:u*.4, PA[2]);
}
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  px(c,-40,-40,80,80,PA[4]); px(c,-30,-20,12,12,'#111'); px(c,18,-20,12,12,'#111');
  px(c,-14,16,28,10,PA[2]);
  c.restore();
}
window.GameSprites={bg:artBg, cat:artCat, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
