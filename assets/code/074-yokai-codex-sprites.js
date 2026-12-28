/* POINT STUDIO — 074 요괴 도감 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "074", "slug": "yokai-codex", "title": "요괴 도감", "tagline": "빛나는 약점을 탭해 요괴를 잡는 우키요에 도감", "art": "우키요에", "pal": ["#fdf6e3", "#1d3557", "#e63946", "#a8dadc", "#457b9d"], "bgm": {"bpm": 108, "scale": "pent", "lead": "sine", "bass": "triangle", "perc": "janggu", "mel": [0, 3, 2, 5, 4, 3, 1, 0]}, "control": "빛나는 약점이 보이는 요괴만 탭해 포획해요", "loopText": "5개 섬 서사 · 유물 6종 · 강화 5종 · 요괴 도감 6종 · 보스전", "codex": ["도깨비불", "너구리", "여우", "이무기", "봉황", "대요괴"], "story": [["첫 섬", "파도 너머 요괴가 보인다"], ["안개 섬", "도깨비불이 흔들리고"], ["여우 숲", "꼬리가 아홉"], ["용의 못", "이무기가 솟는다"], ["대요괴", "도감의 마지막 장"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#eaf4ff", "#f2f7e6", "#fff2cc", "#e6f0ff", "#ffe9e9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 074 요괴 도감 — 약점 포획 수집 · 우키요에 */
var PA=CFG.pal;
function wave(c,y,amp,col){ c.strokeStyle=col; c.lineWidth=3; c.beginPath();
  for(var x=0;x<=W;x+=10) c.lineTo(x, y+Math.sin(x*.03+y*.01)*amp); c.stroke(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<5;i++) wave(c, 120+i*130+t*8%20, 12, PA[3]);
  c.fillStyle=PA[4]; c.beginPath(); c.arc(W*.8, 90, 44, 0, 6.283); c.fill();
}
function artYokai(c,e,t){
  c.fillStyle=PA[1]; c.beginPath(); c.arc(e.x, e.y, e.r, 0, 6.283); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(e.x-e.r*.3, e.y-e.r*.2, e.r*.2, 0, 6.283); c.fill(); c.beginPath(); c.arc(e.x+e.r*.3, e.y-e.r*.2, e.r*.2, 0, 6.283); c.fill();
  if(e.weak){ c.strokeStyle=PA[2]; c.lineWidth=4; c.beginPath(); c.arc(e.x, e.y, e.r+8+Math.sin(t*6)*3, 0, 6.283); c.stroke(); }
}
function artBoss(c,b,t){ artYokai(c,{x:b.x,y:b.y,r:b.r,weak:true},t); }
window.GameSprites={bg:artBg, yokai:artYokai, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
