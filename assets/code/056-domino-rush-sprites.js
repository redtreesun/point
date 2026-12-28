/* POINT STUDIO — 056 도미노 연쇄 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "056", "slug": "domino-rush", "title": "도미노 연쇄", "tagline": "순서대로 탭해 연쇄를 터뜨리는 목판화 액션", "art": "목판화", "pal": ["#1a1410", "#e8d8b0", "#c0392b", "#3a2c20", "#8d6e63"], "bgm": {"bpm": 124, "scale": "min", "lead": "square", "bass": "sawtooth", "perc": "hat", "mel": [0, 2, 3, 5, 4, 2, 1, 0]}, "control": "빛나는 도미노를 1→5 순서대로 탭해 연쇄를 터뜨려요", "loopText": "5개 마당 서사 · 유물 6종 · 강화 5종 · 연쇄 도감 6종 · 보스전", "codex": ["나무 도미노", "돌 도미노", "쇠 도미노", "유리 도미노", "금 도미노", "별 도미노"], "story": [["첫 마당", "도미노가 쓰러지는 소리로 시작"], ["붉은 골목", "연쇄가 골목을 삼킨다"], ["쇠의 광장", "무거운 도미노가 버틴다"], ["달빛 계단", "한 번에 무너뜨려라"], ["별의 마당", "별 도미노로 연쇄를 끝내라"]], "relics": [{"n": "단단한 손가락", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 손", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "나무 판자", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "긴 팔", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 상자", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "연쇄 표식", "d": "공격력 +10%, 속도 +10%", "e": {"p": 0.1, "s": 0.1}}], "tints": ["#fff0d8", "#ffe0d0", "#e6e9ff", "#fff7cf", "#e2f7e8"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 056 도미노 연쇄 — 연쇄 반응 퍼즐 액션 · 목판화 ===== */
var PA=CFG.pal;
function wc(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(x,y,w,h); c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=1; for(var i=0;i<3;i++){ c.beginPath(); c.moveTo(x+2, y+4+i*5); c.lineTo(x+w-2, y+4+i*5); c.stroke(); } }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<9;i++){ c.strokeStyle='rgba(255,255,255,.07)'; c.lineWidth=2; c.beginPath(); c.moveTo(0, 40+i*90+Math.sin(t*.5+i)*4); c.lineTo(W, 40+i*90+Math.cos(t*.5+i)*4); c.stroke(); }
  c.fillStyle=PA[3]; c.fillRect(0,H-60,W,60);
  for(var k=0;k<12;k++) wc(c, k*34, H-54, 26, 44, PA[1]);
}
function artTile(c,x,y,r,n,active){
  c.save(); c.translate(x,y);
  c.fillStyle=active?PA[2]:PA[1]; c.fillRect(-r*.5,-r*.7,r,r*1.4);
  c.strokeStyle='#111'; c.lineWidth=3; c.strokeRect(-r*.5,-r*.7,r,r*1.4);
  c.fillStyle='#111'; c.font='bold '+Math.round(r*.9)+'px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(n, 0, 2);
  c.restore(); c.textBaseline='alphabetic';
}
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y+Math.sin(t*2)*6);
  for(var i=0;i<6;i++) artTile(c, -60+i*24, -20+Math.abs(i-2.5)*8, 40, i+1, false);
  c.fillStyle=PA[4]; c.fillRect(-70, -60, 140, 24);
  c.restore();
}
window.GameSprites={bg:artBg, tile:artTile, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
