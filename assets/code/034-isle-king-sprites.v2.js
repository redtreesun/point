/* ============================================================
 * #034 아일 킹 ULTRA v2.0 「산호 왕관의 맹세 — 세 개의 섬과 잃어버린 항로」
 * 034-isle-king-sprites.v2.js — 코드 아트 독립 모듈 (Canvas 2D · 의존성 0 · 오프라인)
 * ------------------------------------------------------------
 * 담긴 것
 *  1) 공용 팝아트 헬퍼 : 하프톤 패턴(ht/htPat) · 가산 글로우 스프라이트(glowSprite/drawGlow)
 *                        · 구름/반짝임(twinkle) · 해양/수채 여운
 *  2) GameSprites : 어린 왕 카이와 · 병종 3종(코코넛 창병·산호 궁수·화산 골렘)
 *                   · 적 3종 × 3개 섬 스킨(해적/정글/화산) · 보스 3인(붉은 돛 로하·거대 게 코라그·화산 군주 이그나)
 *                   · 소굴 토템 3종 · 집결 깃발 · 투사체(아군 화살/적 포탄·독침·불꽃) · 보스 경고 범위
 *                   · 왕관 엠블럼 · 야자수 · 해적선 실루엣
 *  3) 초상화 6인 × 감정 7종 : 카이와 · 피피 · 로하 · 코라그 · 이그나 · 아르카
 *     (보통 normal · 미소 smile · 격노 angry · 경악 shock · 슬픔 sad · 결의 deter · 여유 smug)
 *  4) 배경 : 3개 섬 플레이 배경(원경 패럴랙스 far + 지형/소품 main + 실시간 물결/물거품/윤슬·빛줄기·반딧불·용암 불티 라이브)
 *            + 스토리 일러스트 6종(prologue·beach·jungle·volcano·ending·true) + 실시간 연출
 *  5) GameFX : 오프스크린 글로우 + 가산 합성 파티클 · 충격 링 · 베기 아크 · 데미지 숫자 · 만화 의성어(BANG!/KRAK!/K.O.!)
 *
 * 사용법 (브라우저에서 이 파일만 로드)
 *   IsleKingArt.GameSprites.king(ctx, x, y, t, {face:1, moving:true});
 *   IsleKingArt.drawPortrait(ctx, 'kaiwa', 'deter', 150, 300, 0.92, t);
 *   const {far, main} = IsleKingArt.buildIsle(0);  // 0 코코 해변 · 1 산호 정글 · 2 화산 왕궁
 *   ctx.drawImage(far,0,0,390,800); ctx.drawImage(main,0,0,390,800);
 *   IsleKingArt.drawIsleLive(ctx, 0, t, 195);
 *   ctx.drawImage(IsleKingArt.buildStoryBg('ending'),0,0,390,800);
 *   IsleKingArt.FX.cometie(195, 300, 'BANG!', '#ffd23f');
 *   src : games/034-isle-king-v2.html · demo : assets/demos/034-isle-king-v2-demo.html
 * ============================================================ */
(function(){
'use strict';
const W=390,H=800,TAU=Math.PI*2;
const KEY='point.034.isle-king.v2';
const FONT="'Noto Sans CJK KR','Noto Sans KR','Malgun Gothic',system-ui,sans-serif";
const INK='#1b1430';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const dd=(a,b,c,d)=>Math.hypot(a-c,b-d);
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function hexA(h,a){ const n=parseInt(h.slice(1),16); return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
function ease(t){ t=clamp(t,0,1); return t*t*(3-2*t); }
function easeOut(t){ t=clamp(t,0,1); return 1-(1-t)*(1-t); }

/* ---------- 글로우 스프라이트 (shadowBlur 대신 오프스크린 + 가산 합성) ---------- */
const GLOW={};
function glowSprite(col){ if(GLOW[col]) return GLOW[col]; const c2=document.createElement('canvas'); c2.width=c2.height=64; const x=c2.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(0.22,hexA(col,0.85)); g.addColorStop(0.55,hexA(col,0.26)); g.addColorStop(1,hexA(col,0)); x.fillStyle=g; x.fillRect(0,0,64,64); GLOW[col]=c2; return c2; }
function drawGlow(c,x,y,r,col,a){ const g=c.globalCompositeOperation, al=c.globalAlpha; c.globalCompositeOperation='lighter'; if(a!=null) c.globalAlpha=a; c.drawImage(glowSprite(col),x-r,y-r,r*2,r*2); c.globalCompositeOperation=g; c.globalAlpha=al; }

let DPR=Math.min(2,window.devicePixelRatio||1);
/* ---------- GameFX ---------- */
const FX={
  parts:[],rings:[],texts:[],comics:[],slashes:[],after:[],shocks:[],
  shake:0,shk:0,hitStop:0,flash:0,flashCol:'#ffffff',
  reset(){ this.parts.length=0; this.rings.length=0; this.texts.length=0; this.comics.length=0; this.slashes.length=0; this.after.length=0; this.shocks.length=0; this.shk=0; this.hitStop=0; this.flash=0; },
  burst(x,y,col,n,spd,kind){ n=n==null?10:n; spd=spd||230; kind=kind||'dot';
    for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(0.25,1)*spd;
      this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-50,life:rnd(0.24,0.55),max:0.55,col:col||'#ffd23f',g:kind==='ember'?-80:520,r:rnd(1.6,3.4),kind,rot:rnd(0,TAU),vr:rnd(-7,7)}); } },
  stars(x,y,col,n){ n=n||8; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(60,220); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-70,life:rnd(0.35,0.7),max:0.7,col:col||'#ffd23f',g:220,r:rnd(2,4),kind:'star',rot:rnd(0,TAU),vr:rnd(-8,8)}); } },
  ember(x,y,col,n){ n=n||10; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(15,90); this.parts.push({x:x+rnd(-8,8),y:y+rnd(-6,6),vx:Math.cos(a)*s,vy:-rnd(30,120),life:rnd(0.5,1.1),max:1.1,col:col||'#ff9a3c',g:-110,r:rnd(1.4,3),kind:'dot',rot:0,vr:0}); } },
  leaf(x,y,col,n){ n=n||6; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(20,100); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rnd(0.7,1.3),max:1.3,col:col||'#9be15d',g:50,r:rnd(2.2,4.2),kind:'leaf',rot:rnd(0,TAU),vr:rnd(-5,5)}); } },
  confetti(x,y,n){ n=n||20; const cs=['#ffd23f','#ff5d8f','#17c7c0','#9be15d','#ff9a3c','#fff3d6']; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(60,250); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-130,life:rnd(0.6,1.15),max:1.15,col:pick(cs),g:300,r:rnd(2.2,4),kind:'conf',rot:rnd(0,TAU),vr:rnd(-9,9)}); } },
  ring(x,y,r0,r1,col,life,lw){ this.rings.push({x,y,r0,r1,col:col||'#ffffff',life:life||0.36,max:life||0.36,lw:lw||4}); },
  shock(x,y,r,col){ this.shocks.push({x,y,r,life:0.45,max:0.45,col:col||'#fff3d6'}); },
  text(x,y,str,col,size,life,vy){ this.texts.push({x,y,str,col:col||'#ffffff',size:size||15,life:life||0.8,max:life||0.8,vy:vy==null?-46:vy}); },
  cometie(x,y,word,col,rot,size){ this.comics.push({x,y,word,col:col||'#ffd23f',rot:rot==null?rnd(-0.22,0.22):rot,size:size||24,life:0.62,max:0.62,seed:Math.random()*10}); },
  slash(x,y,ang,col,r,life){ this.slashes.push({x,y,ang:ang||0,col:col||'#fff3c8',r:r||34,life:life||0.16,max:life||0.16}); },
  afterimage(x,y,face,life){ this.after.push({x,y,face:face||1,life:life||0.22,max:life||0.22}); },
  shake(a){ this.shk=Math.max(this.shk,a); },
  hit(t){ this.hitStop=Math.max(this.hitStop,t); },
  flashS(a,col){ this.flash=Math.max(this.flash,a); this.flashCol=col||'#ffffff'; },
  update(dt){
    for(const p of this.parts){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=p.g*dt; p.vx*=(1-1.2*dt); p.life-=dt; p.rot+=p.vr*dt; }
    this.parts=this.parts.filter(p=>p.life>0); if(this.parts.length>260) this.parts.splice(0,this.parts.length-260);
    for(const r of this.rings) r.life-=dt; this.rings=this.rings.filter(r=>r.life>0);
    for(const s of this.shocks) s.life-=dt; this.shocks=this.shocks.filter(s=>s.life>0);
    for(const s of this.slashes) s.life-=dt; this.slashes=this.slashes.filter(s=>s.life>0);
    for(const a of this.after) a.life-=dt; this.after=this.after.filter(a=>a.life>0);
    for(const t of this.texts){ t.y+=t.vy*dt; t.vy*=(1-1.6*dt); t.life-=dt; } this.texts=this.texts.filter(t=>t.life>0);
    for(const c of this.comics) c.life-=dt; this.comics=this.comics.filter(c=>c.life>0);
    this.shk=Math.max(0,this.shk-dt*30); this.hitStop=Math.max(0,this.hitStop-dt); this.flash=Math.max(0,this.flash-dt*3.2);
  },
  draw(c){
    // 충격 링
    for(const s of this.shocks){ const p=1-s.life/s.max; c.save(); c.globalAlpha=(1-p)*0.85; c.strokeStyle=s.col; c.lineWidth=6*(1-p)+1; c.beginPath(); c.arc(s.x,s.y,s.r*(0.3+p*0.9),0,TAU); c.stroke(); c.restore(); }
    for(const r of this.rings){ const p=1-r.life/r.max; c.save(); c.globalAlpha=Math.min(1,r.life/r.max*1.6); c.strokeStyle=r.col; c.lineWidth=r.lw; c.beginPath(); c.arc(r.x,r.y,lerp(r.r0,r.r1,easeOut(p)),0,TAU); c.stroke(); c.restore(); }
    // 베기 아크
    for(const s of this.slashes){ const p=1-s.life/s.max; c.save(); c.translate(s.x,s.y); c.rotate(s.ang); c.globalAlpha=1-p; c.strokeStyle=s.col; c.lineWidth=5*(1-p)+1.5; c.lineCap='round'; c.beginPath(); c.arc(0,0,s.r*(0.7+p*0.5),-1.1,-0.2+0.3*p); c.stroke(); c.restore(); }
    // 파티클
    for(const p of this.parts){ const a=clamp(p.life/p.max,0,1); c.save(); c.globalAlpha=a; c.translate(p.x,p.y); c.rotate(p.rot);
      if(p.kind==='star'){ c.fillStyle=p.col; c.beginPath(); for(let i=0;i<8;i++){ const r=i%2?p.r*0.42:p.r*1.25, an=i*Math.PI/4; c.lineTo(Math.cos(an)*r,Math.sin(an)*r); } c.closePath(); c.fill(); }
      else if(p.kind==='conf'){ c.fillStyle=p.col; c.fillRect(-p.r,-p.r*0.6,p.r*2,p.r*1.2); }
      else if(p.kind==='leaf'){ c.fillStyle=p.col; c.beginPath(); c.ellipse(0,0,p.r*1.3,p.r*0.6,0,0,TAU); c.fill(); }
      else { c.fillStyle=p.col; c.beginPath(); c.arc(0,0,p.r,0,TAU); c.fill(); }
      c.restore(); }
    // 데미지 숫자
    c.textAlign='center'; c.lineJoin='round';
    for(const t of this.texts){ c.save(); c.globalAlpha=Math.min(1,t.life/t.max*1.8); c.font='900 '+t.size+'px '+FONT; c.strokeStyle=INK; c.lineWidth=4; c.strokeText(t.str,t.x,t.y); c.fillStyle=t.col; c.fillText(t.str,t.x,t.y); c.restore(); }
    // 만화 의성어 (스타버스트 + 굵은 글자)
    for(const k of this.comics){ const p=1-k.life/k.max; const sc=p<0.18?easeOut(p/0.18)*1.18:(1.18-0.18*ease((p-0.18)/0.82)); const a=p<0.7?1:1-(p-0.7)/0.3; c.save(); c.globalAlpha=clamp(a,0,1); c.translate(k.x,k.y); c.rotate(k.rot); c.scale(sc,sc);
      // 스타버스트
      c.fillStyle=k.col; c.strokeStyle=INK; c.lineWidth=3; c.lineJoin='round'; c.beginPath();
      const n=14, R=k.size*1.6, r2=k.size*0.95;
      for(let i=0;i<n*2;i++){ const an=i*Math.PI/n + k.seed; const rr2=i%2?r2*rnd(0.86,1.0):R*rnd(0.9,1.12); c.lineTo(Math.cos(an)*rr2*1.35, Math.sin(an)*rr2*0.72); }
      c.closePath(); c.fill(); c.stroke();
      // 글자
      c.font='italic 900 '+k.size+'px '+FONT; c.textAlign='center'; c.textBaseline='middle';
      c.strokeStyle=INK; c.lineWidth=5; c.strokeText(k.word,0,1); c.fillStyle='#fffdf4'; c.fillText(k.word,0,1);
      c.restore(); }
    c.textAlign='left'; c.textBaseline='alphabetic';
  }
};

/* ============================================================
   p3a · 공용 팝아트 헬퍼 · GameSprites (스프라이트)
   ============================================================ */
const PAL_DEFAULT={ink:'#1b1430',cream:'#fff3d6',sand:'#ffe1a0',sea:'#17c7c0',deep:'#0e7fa8',coral:'#ff5d8f',yellow:'#ffd23f',red:'#ff4b3e',jade:'#2fc26a',lime:'#9be15d',lava:'#ff5a36',ember:'#ff9a3c',violet:'#7b4bd6',sky:'#7fe3ff',cape:'#ff4b7d'};

const _patCtx=document.createElement('canvas').getContext('2d');
const _htCache={};
function htPat(col,gap,dot){ gap=gap||5; dot=dot||1.2; const k=col+'|'+gap+'|'+dot; if(_htCache[k]) return _htCache[k];
  const t=gap*2, c2=document.createElement('canvas'); c2.width=t; c2.height=t; const x=c2.getContext('2d'); x.fillStyle=col;
  x.beginPath(); x.arc(gap*0.5,gap*0.5,dot,0,TAU); x.fill(); x.beginPath(); x.arc(gap*1.5,gap*1.5,dot,0,TAU); x.fill();
  _htCache[k]=_patCtx.createPattern(c2,'repeat'); return _htCache[k]; }
function ht(c,x,y,w,h,col,gap,dot,alpha){ c.save(); c.globalAlpha=alpha==null?1:alpha; c.fillStyle=htPat(col,gap,dot); c.fillRect(x,y,w,h); c.restore(); }
function htClip(c,clipFn,x,y,w,h,col,gap,dot,alpha){ c.save(); c.beginPath(); clipFn(); c.clip(); c.globalAlpha=alpha==null?1:alpha; c.fillStyle=htPat(col,gap,dot); c.fillRect(x,y,w,h); c.restore(); }
function rrect(c,x,y,w,h,r){ c.beginPath(); c.roundRect(x,y,w,h,r); }
function circle(c,x,y,r){ c.beginPath(); c.arc(x,y,r,0,TAU); }
function ell(c,x,y,rx,ry,rot){ c.beginPath(); c.ellipse(x,y,rx,ry,rot||0,0,TAU); }
function starPath(c,x,y,r,n,inner,rot){ n=n||5; inner=inner||0.45; rot=rot==null?-Math.PI/2:rot; c.beginPath(); for(let i=0;i<n*2;i++){ const rr2=i%2?r*inner:r, a=rot+i*Math.PI/n; c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2); } c.closePath(); }
function fs(c,fill,stroke,lw){ if(fill){ c.fillStyle=fill; c.fill(); } if(stroke!==false){ c.strokeStyle=stroke||INK; c.lineWidth=lw||2.6; c.stroke(); } }
function popText(c,str,x,y,size,fill,o){ o=o||{}; c.save(); c.font=(o.italic?'italic ':'')+(o.weight||900)+' '+size+'px '+FONT; c.textAlign=o.align||'center'; c.textBaseline=o.base||'alphabetic'; c.lineJoin='round';
  if(o.shadow){ c.fillStyle=o.shadow; c.fillText(str,x+(o.sx||3),y+(o.sy||4)); }
  if(o.lw!==0){ c.strokeStyle=o.stroke||INK; c.lineWidth=o.lw||Math.max(3,size*0.16); c.strokeText(str,x,y); }
  c.fillStyle=fill; c.fillText(str,x,y); c.restore(); }
function fitFont(c,str,maxW,size,weight){ let s=size; do{ c.font=(weight||800)+' '+s+'px '+FONT; if(c.measureText(str).width<=maxW) break; s-=1; }while(s>8); return s; }

const GameSprites={
  palette:Object.assign({},PAL_DEFAULT),
  shadow(c,x,y,rx,ry){ c.fillStyle='rgba(14,10,32,.34)'; ell(c,x,y,rx,ry||rx*0.36); c.fill(); },

  /* ===== 어린 왕 카이와 (발밑 원점, 높이 ~47) ===== */
  king(c,x,y,t,o){ o=o||{}; const P=this.palette, face=o.face||1, sc=o.scale||1, mv=o.moving, dash=o.dash;
    const bob=Math.sin(t*(mv||dash?16:5))*(dash?0.5:1.5);
    c.save(); c.translate(x,y); if(o.alpha!=null) c.globalAlpha=o.alpha; c.scale(sc*face,sc); this.shadow(c,0,1,12,4.2);
    c.translate(0,bob); if(dash) c.rotate(-0.2); c.lineJoin='round'; c.lineCap='round';
    const fl=Math.sin(t*7)*2.4+(dash?-6:0);
    // 망토
    c.beginPath(); c.moveTo(-6,-23); c.quadraticCurveTo(-19-fl*0.6,-16,-19-fl,-3); c.quadraticCurveTo(-11,-6,-6,-3); c.quadraticCurveTo(-2,-12,-1,-23); c.closePath();
    c.fillStyle=P.cape; c.fill(); c.strokeStyle=INK; c.lineWidth=2.5; c.stroke();
    // 장화
    c.fillStyle='#7c3d2c'; rrect(c,-7,-7,6,8,2); c.fill(); c.stroke(); rrect(c,1,-7,6,8,2); c.fill(); c.stroke();
    // 몸통
    rrect(c,-8,-23,16,17,5); c.fillStyle=P.yellow; c.fill(); c.stroke();
    c.fillStyle=P.coral; c.beginPath(); c.moveTo(-8,-19); c.lineTo(8,-15); c.lineTo(8,-11); c.lineTo(-8,-15); c.closePath(); c.fill();
    c.fillStyle=P.sea; circle(c,0,-12,2); c.fill();
    // 코코넛 창
    c.strokeStyle='#8a5a34'; c.lineWidth=2.4; c.beginPath(); c.moveTo(7,-8); c.lineTo(15,-43); c.stroke();
    c.fillStyle=P.sea; c.strokeStyle=INK; c.lineWidth=1.9; c.beginPath(); c.moveTo(15,-44); c.lineTo(19.5,-36.5); c.lineTo(14,-34.5); c.lineTo(10.5,-39.5); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#8a5a34'; circle(c,14.4,-39.4,2.1); c.fill(); c.stroke();
    // 머리
    c.fillStyle='#f6b47a'; circle(c,0,-30,8.8); c.fill(); c.stroke();
    // 머리카락
    c.fillStyle='#16394f'; c.beginPath(); c.moveTo(-9,-30); c.quadraticCurveTo(-11,-41,-3,-40); c.quadraticCurveTo(-1,-37,2,-40.5); c.quadraticCurveTo(9,-42,10,-31); c.quadraticCurveTo(8,-35,5,-35); c.quadraticCurveTo(2,-32,-1,-35.5); c.quadraticCurveTo(-5,-32,-9,-30); c.closePath(); c.fill(); c.stroke();
    // 산호 왕관
    c.fillStyle=P.yellow; c.beginPath(); c.moveTo(-8,-37); c.lineTo(-8,-45); c.lineTo(-4,-41); c.lineTo(0,-47.5); c.lineTo(4,-41); c.lineTo(8,-45); c.lineTo(8,-37); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle=P.coral; c.lineWidth=2; c.beginPath(); c.moveTo(-7,-44); c.lineTo(-10.5,-49); c.moveTo(-9,-46.5); c.lineTo(-12,-46); c.moveTo(7,-44); c.lineTo(10.5,-49); c.moveTo(9,-46.5); c.lineTo(12,-46); c.stroke();
    c.fillStyle=P.sea; circle(c,0,-41,1.9); c.fill(); c.strokeStyle=INK; c.lineWidth=1.2; c.stroke();
    // 얼굴
    c.fillStyle=INK; circle(c,-3.3,-30,1.35); c.fill(); circle(c,3.3,-30,1.35); c.fill();
    c.fillStyle='rgba(255,110,130,.55)'; ell(c,-5.4,-27.4,2,1.2); c.fill(); ell(c,5.4,-27.4,2,1.2); c.fill();
    c.strokeStyle=INK; c.lineWidth=1.5; c.beginPath(); c.arc(0,-26.9,2.1,0.15*Math.PI,0.85*Math.PI); c.stroke();
    if(dash){ drawGlow(c,0,-22,26,'#ffd23f',0.35); }
    c.restore(); },

  /* ===== 아군 병사 (spear · archer · golem) ===== */
  soldier(c,type,x,y,t,o){ o=o||{}; const face=o.face||1, sc=o.scale||1, atk=o.atk||0, hit=o.hit;
    const bob=Math.sin(t*10+x*0.07)*1.1;
    c.save(); c.translate(x,y); c.scale(sc*face,sc); this.shadow(c,0,0.5,8,3); c.translate(0,bob+(atk>0&&type!=='archer'?-1.5:0)); c.lineJoin='round'; c.lineCap='round';
    if(type==='spear'){
      const th=atk>0?7:0;
      c.strokeStyle='#8a5a34'; c.lineWidth=2; c.beginPath(); c.moveTo(5,-6); c.lineTo(11+th,-30); c.stroke();
      c.fillStyle=PAL_DEFAULT.lime; c.strokeStyle=INK; c.lineWidth=1.5; c.beginPath(); c.moveTo(11+th,-30.5); c.lineTo(15+th,-24); c.lineTo(9.5+th,-24.5); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#2fc26a'; c.beginPath(); c.moveTo(-6,-12); c.lineTo(6,-12); c.lineTo(8.5,-3); c.lineTo(4,-5); c.lineTo(2,-2); c.lineTo(-1,-5); c.lineTo(-4,-2); c.lineTo(-5,-5); c.lineTo(-8.5,-3); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke();
      c.fillStyle='#f6b47a'; rrect(c,-5,-15,10,7,3); c.fill(); c.stroke();
      c.fillStyle=PAL_DEFAULT.sea; c.fillRect(-5,-12.4,10,2);
      c.fillStyle='#8a5a34'; circle(c,0,-19,5.6); c.fill(); c.stroke();
      c.fillStyle='#5f3b20'; circle(c,-1.8,-20,0.9); c.fill(); circle(c,1.6,-18.6,0.9); c.fill(); circle(c,0.4,-21.8,0.8); c.fill();
      c.fillStyle=INK; circle(c,-1.8,-15.2,0.9); c.fill(); circle(c,1.8,-15.2,0.9); c.fill();
    } else if(type==='archer'){
      c.strokeStyle=PAL_DEFAULT.coral; c.lineWidth=2.2; c.beginPath(); c.arc(9,-13,9,-1.25,1.25); c.stroke();
      c.strokeStyle='#fff3d6'; c.lineWidth=1; c.beginPath(); c.moveTo(11.8,-21.5); c.lineTo(11.8,-4.5); c.stroke();
      if(atk>0){ c.strokeStyle=PAL_DEFAULT.sea; c.lineWidth=1.6; c.beginPath(); c.moveTo(3,-13); c.lineTo(15,-13); c.stroke(); }
      c.fillStyle=PAL_DEFAULT.sea; rrect(c,-5.5,-14,11,12,4); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke();
      c.fillStyle=PAL_DEFAULT.yellow; c.fillRect(-5.5,-10,11,2);
      c.fillStyle='#f6b47a'; circle(c,0,-18,5); c.fill(); c.stroke();
      c.fillStyle=PAL_DEFAULT.coral; c.beginPath(); c.arc(0,-19,5.4,Math.PI,0); c.fill(); c.stroke();
      c.fillStyle='#ff9ac0'; circle(c,3.6,-22.4,1.6); c.fill(); c.stroke();
      c.fillStyle=INK; circle(c,-1.6,-17.4,0.85); c.fill(); circle(c,1.9,-17.4,0.85); c.fill();
    } else { // 화산 골렘
      c.scale(1.28,1.28);
      c.fillStyle='#4a3458'; rrect(c,-8,-20,16,18,5); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke();
      c.strokeStyle='#ff9a3c'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-4,-17); c.lineTo(-1,-12); c.lineTo(-4,-8); c.moveTo(4,-16); c.lineTo(2,-11); c.lineTo(5,-6); c.stroke();
      drawGlow(c,0,-12,11,'#ff9a3c',0.35);
      c.fillStyle='#ffd23f'; circle(c,-2.6,-15.4,1.2); c.fill(); circle(c,2.6,-15.4,1.2); c.fill();
      c.fillStyle='#3a2846'; circle(c,-9.5,-16,3.4); c.fill(); c.stroke(); circle(c,9.5,-16,3.4); c.fill(); c.stroke();
      c.fillStyle='#ff9a3c'; rrect(c,-6,-5,5,5,2); c.fill(); rrect(c,1,-5,5,5,2); c.fill();
    }
    if(hit){ c.fillStyle='rgba(255,255,255,.55)'; ell(c,0,-12,10,10); c.fill(); }
    c.restore(); },

  /* ===== 적 (섬별 스킨: blade · shield · thrower) ===== */
  enemy(c,isle,type,x,y,t,o){ o=o||{}; const face=o.face||1, atk=o.atk||0, hit=o.hit;
    c.save(); c.translate(x,y); c.scale(face,1); c.lineJoin='round'; c.lineCap='round';
    if(type==='blade'){
      const bob=Math.sin(t*9+x*0.05)*1.1; this.shadow(c,0,0.5,9,3.2); c.translate(0,bob+(atk>0?-2:0));
      c.save(); c.translate(4,-11); c.rotate(atk>0?-1.05:0.35);
      c.fillStyle=isle===3?'#ff9a3c':(isle===2?'#9be15d':'#e8e2c8'); c.beginPath(); c.moveTo(0,-1.5); c.lineTo(3,-1.5); c.lineTo(15,-4.5); c.lineTo(18,-2); c.lineTo(4,1.5); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=1.5; c.stroke(); c.restore();
      const bodyCol=isle===1?'#ff6b5a':(isle===2?'#3f9c58':'#573a6e');
      c.fillStyle=bodyCol; rrect(c,-6.5,-17,13,13,4); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke();
      if(isle===1){ c.fillStyle='#fff3d6'; for(let i=0;i<3;i++) c.fillRect(-6.5,-15+i*4,13,1.3); }
      if(isle===3){ c.strokeStyle='#ff9a3c'; c.lineWidth=1.3; c.beginPath(); c.moveTo(-3,-15); c.lineTo(1,-10); c.lineTo(-2,-6); c.stroke(); }
      c.fillStyle=isle===2?'#5fc06a':(isle===3?'#2e1f44':'#f2a66b'); circle(c,0,-21,5.4); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke();
      if(isle===1){ c.fillStyle='#c22f3e'; c.beginPath(); c.arc(0,-22,5.8,Math.PI,0); c.fill(); c.stroke(); c.fillStyle=INK; circle(c,-2.2,-21,0.9); c.fill(); c.fillRect(0.2,-22.2,3.8,1.5); }
      else if(isle===2){ c.fillStyle='#2fc26a'; c.beginPath(); c.moveTo(-6,-22); c.lineTo(0,-30); c.lineTo(6,-22); c.closePath(); c.fill(); c.stroke(); c.fillStyle=INK; circle(c,-1.9,-20.6,0.9); c.fill(); circle(c,1.9,-20.6,0.9); c.fill(); }
      else { c.fillStyle='#1c1230'; c.beginPath(); c.moveTo(-6,-22); c.lineTo(-3,-29); c.lineTo(0,-24); c.lineTo(3,-29); c.lineTo(6,-22); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd23f'; circle(c,-2,-21,1); c.fill(); circle(c,2,-21,1); c.fill(); }
    } else if(type==='shield'){
      const bob=Math.sin(t*7+x*0.05)*0.9; this.shadow(c,0,0.5,11,3.6); c.translate(0,bob);
      const bodyCol=isle===1?'#ff8a5c':(isle===2?'#e0618a':'#4a3a6b');
      c.fillStyle=bodyCol; rrect(c,-8,-19,16,16,5); c.fill(); c.strokeStyle=INK; c.lineWidth=2.4; c.stroke();
      c.fillStyle=isle===2?'#f7b0c8':(isle===3?'#33224d':'#f2a66b'); circle(c,0,-23,5.8); c.fill(); c.stroke();
      if(isle===1){ c.fillStyle='#27364f'; c.beginPath(); c.arc(0,-24.5,6.2,Math.PI,0); c.fill(); c.stroke(); }
      if(isle===2){ c.fillStyle='#ff5d8f'; c.beginPath(); c.arc(0,-25,6,Math.PI,0); c.fill(); c.stroke(); c.strokeStyle=INK; c.lineWidth=1.4; c.beginPath(); c.moveTo(-3,-30); c.lineTo(-4.4,-34); c.moveTo(3,-30); c.lineTo(4.4,-34); c.stroke(); }
      if(isle===3){ c.fillStyle='#1c1230'; rrect(c,-6,-29,12,5,2); c.fill(); c.stroke(); }
      c.fillStyle=INK; circle(c,-2.1,-22.4,0.95); c.fill(); circle(c,2.1,-22.4,0.95); c.fill();
      c.save(); c.translate(-8+atk*4,-13);
      if(isle===1){ c.fillStyle='#b0703a'; circle(c,0,0,8.5); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke(); c.strokeStyle='#7a4a22'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-6,0); c.lineTo(6,0); c.moveTo(0,-6); c.lineTo(0,6); c.stroke(); }
      else if(isle===2){ c.fillStyle='#ff8fb0'; c.beginPath(); c.moveTo(0,-9); c.quadraticCurveTo(9,-5,7,4); c.quadraticCurveTo(0,9,-7,4); c.quadraticCurveTo(-9,-5,0,-9); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#c2386a'; c.lineWidth=1.4; c.beginPath(); c.moveTo(0,-8); c.lineTo(0,7); c.moveTo(-6,-1); c.lineTo(6,-1); c.stroke(); }
      else { c.fillStyle='#2b1e42'; c.beginPath(); c.moveTo(0,-10); c.lineTo(8,-6); c.lineTo(7,6); c.lineTo(0,10); c.lineTo(-7,6); c.lineTo(-8,-6); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ff9a3c'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-3,-5); c.lineTo(1,0); c.lineTo(-2,4); c.moveTo(4,-4); c.lineTo(2,2); c.stroke(); }
      c.restore();
    } else { // thrower
      const bob=Math.sin(t*8+x*0.05)*1.2; this.shadow(c,0,0.5,8.5,3.2); c.translate(0,bob);
      if(isle===1){ c.fillStyle='#3a3a4a'; rrect(c,2,-23,14,8,3); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke(); c.fillStyle='#ff4b3e'; c.fillRect(12,-23,3,8); }
      else if(isle===2){ c.fillStyle='#ff8a5c'; rrect(c,3,-24,11,10,4); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke(); c.fillStyle='#ffd23f'; circle(c,14,-19,2.2); c.fill(); c.stroke(); }
      else { drawGlow(c,14,-22,13,'#ff9a3c',0.75+0.2*Math.sin(t*9)); c.fillStyle='#ffd23f'; circle(c,14,-22,4); c.fill(); c.strokeStyle=INK; c.lineWidth=1.8; c.stroke(); }
      const bodyCol=isle===1?'#4564a0':(isle===2?'#2fa07a':'#5a2b7a');
      c.fillStyle=bodyCol; c.beginPath(); c.moveTo(-7,-19); c.lineTo(7,-19); c.lineTo(9,-2); c.lineTo(-9,-2); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.3; c.stroke();
      c.fillStyle=isle===2?'#7be0c0':(isle===3?'#3b1f5c':'#f2a66b'); circle(c,0,-24,5.4); c.fill(); c.stroke();
      if(isle===1){ c.fillStyle='#26364f'; c.beginPath(); c.arc(0,-25,5.8,Math.PI,0); c.fill(); c.stroke(); }
      else if(isle===2){ c.fillStyle='#17a085'; c.beginPath(); c.arc(0,-25,5.8,Math.PI,0); c.fill(); c.stroke(); }
      else { c.fillStyle='#2a1545'; c.beginPath(); c.moveTo(-6,-24); c.lineTo(0,-32); c.lineTo(6,-24); c.closePath(); c.fill(); c.stroke(); }
      c.fillStyle=isle===3?'#ffd23f':INK; circle(c,-2,-23.4,1); c.fill(); circle(c,2,-23.4,1); c.fill();
    }
    if(hit){ c.fillStyle='rgba(255,255,255,.55)'; ell(c,0,-14,11,11); c.fill(); }
    c.restore(); },

  /* ===== 보스 3인 ===== */
  boss(c,isle,x,y,t,o){ o=o||{}; const face=o.face||1, atk=o.atk||0, hit=o.hit, rage=o.rage;
    c.save(); c.translate(x,y); c.scale(face,1); c.lineJoin='round'; c.lineCap='round';
    if(isle===1){ // 붉은 돛 로하
      const bob=Math.sin(t*5)*1.6; this.shadow(c,0,2,24,8); c.translate(0,bob+(atk>0?-3:0));
      if(rage) drawGlow(c,0,-32,56,'#ff4b3e',0.32+0.1*Math.sin(t*10));
      c.fillStyle='#c2243c'; c.beginPath(); c.moveTo(-15,-34); c.lineTo(14,-34); c.lineTo(22,-4); c.lineTo(4,-8); c.lineTo(-2,-2); c.lineTo(-8,-8); c.lineTo(-22,-4); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=3; c.stroke();
      c.fillStyle='#ffd23f'; circle(c,-5,-25,1.8); c.fill(); circle(c,-5,-18,1.8); c.fill();
      c.fillStyle='#fff3d6'; c.beginPath(); c.moveTo(-7,-34); c.lineTo(8,-34); c.lineTo(2,-22); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#2b2036'; rrect(c,-11,-6,9,8,2); c.fill(); c.stroke(); rrect(c,3,-6,9,8,2); c.fill(); c.stroke();
      c.fillStyle='#d43a2f'; c.beginPath(); c.moveTo(-11,-44); c.quadraticCurveTo(-26,-42+Math.sin(t*6)*2,-30,-26); c.quadraticCurveTo(-20,-32,-12,-32); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#f2a66b'; circle(c,0,-44,11.5); c.fill(); c.stroke();
      c.fillStyle='#c22f2a'; c.beginPath(); c.moveTo(-12,-44); c.quadraticCurveTo(-10,-56,2,-55); c.quadraticCurveTo(12,-54,12,-43); c.quadraticCurveTo(8,-49,3,-47); c.quadraticCurveTo(-3,-51,-8,-46); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle=INK; c.lineWidth=1.6; c.beginPath(); c.moveTo(-11,-47); c.lineTo(11,-50); c.stroke();
      c.fillStyle=rage?'#ffd23f':INK; circle(c,-4.4,-44,1.8); c.fill(); circle(c,4.6,-44.6,1.8); c.fill();
      if(rage){ c.fillStyle=INK; circle(c,-4.4,-44,0.8); c.fill(); circle(c,4.6,-44.6,0.8); c.fill(); }
      c.strokeStyle='#b0563a'; c.lineWidth=1.4; c.beginPath(); c.moveTo(6,-40); c.lineTo(9,-35); c.stroke();
      c.strokeStyle=INK; c.lineWidth=1.8; c.beginPath(); c.moveTo(-3,-36.6); c.lineTo(4,-36.2); c.stroke();
      c.fillStyle='#2e2238'; c.beginPath(); c.moveTo(-22,-52); c.quadraticCurveTo(-12,-56,-4,-68); c.quadraticCurveTo(2,-58,22,-53); c.quadraticCurveTo(4,-49,-22,-52); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='#ffd23f'; c.lineWidth=2; c.beginPath(); c.moveTo(-18,-53); c.quadraticCurveTo(-2,-49,19,-53.4); c.stroke();
      c.fillStyle='#ff5d8f'; starPath(c,0,-58,4.6,5,0.45); c.fill(); c.strokeStyle=INK; c.lineWidth=1.4; c.stroke();
      c.save(); c.translate(12,-30); c.rotate(atk>0?-1.55:0.35);
      c.strokeStyle='#f2a66b'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(9,2); c.stroke();
      c.fillStyle='#e8e2c8'; c.beginPath(); c.moveTo(9,-2); c.lineTo(13,-2); c.quadraticCurveTo(26,-8,31,-21); c.quadraticCurveTo(24,-10,13,2); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke();
      c.fillStyle='#ffd23f'; rrect(c,7,-4,6,3,1); c.fill(); c.stroke();
      c.restore();
      if(atk>0){ c.save(); c.globalAlpha=clamp(atk*4,0,1); c.strokeStyle='#fff3c8'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.arc(8,-28,36,-0.9,0.5); c.stroke(); c.restore(); }
    } else if(isle===2){ // 거대 게 코라그
      const br=Math.sin(t*3)*2; this.shadow(c,0,2,32,10); c.translate(0,br*0.4);
      if(rage) drawGlow(c,0,-40,70,'#ff5d8f',0.28+0.08*Math.sin(t*9));
      // 다리 3쌍
      c.strokeStyle=INK; c.lineWidth=6.5; c.lineCap='round';
      for(const sx of [-1,1]) for(let i=0;i<3;i++){ const bx=sx*22, by=-22+i*6, ex=sx*(44+i*4), midx=sx*(40+i*2), ey=-2-i*1; c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(midx,by-8,ex,ey); c.stroke(); }
      c.strokeStyle='#ff6b6b'; c.lineWidth=3.4;
      for(const sx of [-1,1]) for(let i=0;i<3;i++){ const bx=sx*22, by=-22+i*6, ex=sx*(44+i*4), midx=sx*(40+i*2), ey=-2-i*1; c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(midx,by-8,ex,ey); c.stroke(); }
      // 집게발
      for(const sx of [-1,1]){
        const lift=atk>0? (sx===face? -16: -4) : (rage?-8:0);
        c.save(); c.translate(sx*30,-34+lift); c.rotate((sx===1?1:-1)*(atk>0?-0.7:0.1+0.08*Math.sin(t*3+sx)));
        c.strokeStyle=INK; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,4); c.lineTo(sx*14,-4); c.stroke();
        c.strokeStyle='#ff6b6b'; c.lineWidth=5; c.beginPath(); c.moveTo(0,4); c.lineTo(sx*14,-4); c.stroke();
        const op=atk>0? -0.55 : 0.2+0.2*Math.sin(t*4+sx);
        c.translate(sx*14,-4);
        for(const s2 of [-1,1]){
          c.save(); c.rotate(s2*(0.5+op)); c.scale(sx,1);
          c.fillStyle='#ff8181'; c.beginPath(); c.moveTo(0,-7); c.quadraticCurveTo(16,-12,26,-3); c.quadraticCurveTo(14,-2,0,3); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke();
          c.restore();
        }
        c.restore();
      }
      // 몸통
      ell(c,0,-32,30,23); c.fillStyle='#ff6b6b'; c.fill(); c.strokeStyle=INK; c.lineWidth=3.2; c.stroke();
      ell(c,0,-25,20,12); c.fillStyle='#ffb199'; c.fill();
      htClip(c,()=>ell(c,0,-32,30,23),-30,-56,60,48,'rgba(27,20,48,.35)',4,1,1);
      // 등딱지(산호 정글의 별)
      c.beginPath(); c.ellipse(0,-46,26,13,0,Math.PI,TAU); c.closePath(); c.fillStyle='#2fc26a'; c.fill(); c.strokeStyle=INK; c.lineWidth=2.8; c.stroke();
      c.fillStyle='#ffd23f'; starPath(c,0,-48,8,5,0.46); c.fill(); c.strokeStyle=INK; c.lineWidth=1.8; c.stroke();
      c.fillStyle='#fff3d6'; circle(c,-16,-46,2.6); c.fill(); circle(c,17,-47,2.2); c.fill(); circle(c,10,-42,1.8); c.fill();
      // 눈자루
      for(const sx of [-1,1]){
        c.strokeStyle=INK; c.lineWidth=7; c.beginPath(); c.moveTo(sx*11,-52); c.lineTo(sx*13,-66); c.stroke();
        c.strokeStyle='#ff8181'; c.lineWidth=3.6; c.beginPath(); c.moveTo(sx*11,-52); c.lineTo(sx*13,-66); c.stroke();
        c.fillStyle='#fffdf4'; circle(c,sx*13,-70,8); c.fill(); c.strokeStyle=INK; c.lineWidth=2.4; c.stroke();
        c.fillStyle=INK; circle(c,sx*13+(rage?0:0),-69+(rage?1:-1),3.2); c.fill();
        if(rage){ c.strokeStyle='#ff4b3e'; c.lineWidth=2; c.beginPath(); c.moveTo(sx*13-7,-76); c.lineTo(sx*13+7,-72); c.stroke(); }
        else { c.fillStyle='#fff'; circle(c,sx*13-1.4,-71.4,1.1); c.fill(); }
      }
      // 입
      c.fillStyle='#2b1430'; ell(c,0,-22,7,3+ (atk>0?2:0)); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke();
    } else { // 화산 군주 이그나
      const fl=Math.sin(t*9)*2;
      this.shadow(c,0,2,28,9);
      drawGlow(c,0,-42,64,'#ff5a36',0.34+0.09*Math.sin(t*7));
      // 화염 갈기
      for(let i=0;i<7;i++){ const a=-Math.PI*0.92+i*(Math.PI*0.84/6), r1=28+Math.sin(t*8+i*1.7)*5, bx=Math.cos(a)*14, by=-54+Math.sin(a)*10;
        const tx=bx+Math.cos(a)*r1, ty=by+Math.sin(a)*r1*0.9-6;
        c.fillStyle=i%2?'#ff9a3c':'#ff5a36'; c.beginPath(); c.moveTo(bx-6,by+4); c.quadraticCurveTo((bx+tx)/2-4,(by+ty)/2,tx,ty); c.quadraticCurveTo((bx+tx)/2+5,(by+ty)/2+4,bx+6,by+4); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke(); }
      // 몸통 바위
      c.fillStyle='#2c1b40'; c.beginPath(); c.moveTo(-22,-30); c.lineTo(-14,-46); c.lineTo(14,-46); c.lineTo(22,-30); c.lineTo(26,-4); c.lineTo(-26,-4); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=3; c.stroke();
      c.fillStyle='#3d2856'; c.beginPath(); c.moveTo(-12,-40); c.lineTo(4,-42); c.lineTo(0,-14); c.lineTo(-16,-18); c.closePath(); c.fill();
      c.strokeStyle='#ff9a3c'; c.lineWidth=2; c.beginPath(); c.moveTo(-18,-30); c.lineTo(-10,-22); c.lineTo(-14,-12); c.moveTo(12,-34); c.lineTo(6,-24); c.lineTo(12,-14); c.moveTo(0,-28); c.lineTo(2,-18); c.stroke();
      drawGlow(c,0,-24,26,'#ff9a3c',0.4);
      // 어깨 바위
      c.fillStyle='#3a2450'; circle(c,-24,-38,9); c.fill(); c.stroke(); circle(c,24,-38,9); c.fill(); c.stroke();
      if(atk>0){ c.save(); c.translate(24,-34); c.rotate(-1.2*Math.min(1,atk*3)); c.fillStyle='#3a2450'; rrect(c,-5,0,10,20,4); c.fill(); c.stroke(); c.fillStyle='#ff7a2e'; circle(c,0,21,6); c.fill(); c.stroke(); c.restore(); }
      else { c.fillStyle='#3a2450'; rrect(c,20,-32,11,18,4); c.fill(); c.stroke(); c.fillStyle='#ff7a2e'; circle(c,25.5,-12,5); c.fill(); c.stroke(); }
      // 머리
      c.fillStyle='#33204c'; c.beginPath(); c.moveTo(-14,-48); c.lineTo(-12,-64); c.lineTo(-4,-72); c.lineTo(0,-66); c.lineTo(4,-72); c.lineTo(12,-64); c.lineTo(14,-48); c.lineTo(6,-44); c.lineTo(-6,-44); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke();
      // 눈 (용암)
      drawGlow(c,-5,-57,8,'#ffd23f',0.85); drawGlow(c,5,-57,8,'#ffd23f',0.85);
      c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(-10,-58); c.lineTo(-2,-56.5); c.lineTo(-9,-54); c.closePath(); c.fill(); c.beginPath(); c.moveTo(10,-58); c.lineTo(2,-56.5); c.lineTo(9,-54); c.closePath(); c.fill();
      c.strokeStyle='#ff9a3c'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-2,-50); c.lineTo(2,-50); c.moveTo(0,-54); c.lineTo(0,-46); c.stroke();
      if(rage){ c.strokeStyle='#ff4b3e'; c.lineWidth=2.2; c.beginPath(); c.moveTo(-11,-63); c.lineTo(-2,-60); c.moveTo(11,-63); c.lineTo(2,-60); c.stroke(); }
    }
    if(hit){ c.fillStyle='rgba(255,255,255,.45)'; ell(c,0,-30,24,22); c.fill(); }
    c.restore(); },

  /* ===== 소굴(토템) ===== */
  camp(c,isle,x,y,t,o){ o=o||{}; const hpF=o.max?clamp(o.hp/o.max,0,1):1, hit=o.hit;
    c.save(); c.translate(x,y); c.lineJoin='round'; c.lineCap='round'; this.shadow(c,0,4,22,7);
    const wob=hit?Math.sin(t*60)*1.5:0; c.translate(wob,0);
    if(isle===1){ // 해적 막사 · 붉은 돛 깃발
      c.fillStyle='#8a5a34'; rrect(c,-16,-8,32,12,4); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke();
      c.fillStyle='#b0703a'; rrect(c,-11,-22,22,15,4); c.fill(); c.stroke();
      c.fillStyle='#ffd23f'; c.fillRect(-11,-15,22,3);
      c.fillStyle='#dfe6ea'; c.strokeStyle=INK; c.lineWidth=1.5; c.beginPath(); c.arc(-5,-8,2.2,0,TAU); c.arc(5,-8,2.2,0,TAU); c.fill(); c.stroke();
      c.strokeStyle=INK; c.lineWidth=3.4; c.beginPath(); c.moveTo(0,-22); c.lineTo(0,-54); c.stroke();
      if(hpF>0.33){ const wv=Math.sin(t*5)*3; c.fillStyle='#ff4b3e'; c.beginPath(); c.moveTo(0,-52); c.quadraticCurveTo(14,-50+wv,26,-46+wv); c.quadraticCurveTo(14,-42+wv,0,-40); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke(); c.fillStyle='#fff3d6'; circle(c,11,-46,2.6); c.fill(); }
    } else if(isle===2){ // 산호 토템
      c.fillStyle='#ff8fb0'; c.beginPath(); c.moveTo(-10,2); c.lineTo(-13,-30); c.lineTo(-4,-34); c.lineTo(0,-14); c.lineTo(4,-34); c.lineTo(13,-30); c.lineTo(10,2); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke();
      c.strokeStyle='#ff5d8f'; c.lineWidth=3; c.beginPath(); c.moveTo(-11,-26); c.lineTo(-20,-38); c.moveTo(-17,-34); c.lineTo(-22,-32); c.moveTo(11,-26); c.lineTo(20,-38); c.moveTo(17,-34); c.lineTo(22,-32); c.stroke();
      drawGlow(c,0,-42,18,'#7fe3ff',0.55+0.2*Math.sin(t*4));
      c.fillStyle='#17c7c0'; circle(c,0,-42,6.5); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke(); c.fillStyle='#d7fbff'; circle(c,-2,-44,1.8); c.fill();
      c.fillStyle='#fff3d6'; circle(c,-5,-12,1.8); c.fill(); circle(c,6,-6,1.4); c.fill();
    } else { // 용암 오벨리스크
      c.fillStyle='#2a1838'; c.beginPath(); c.moveTo(-12,4); c.lineTo(-8,-40); c.lineTo(0,-52); c.lineTo(8,-40); c.lineTo(12,4); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke();
      drawGlow(c,0,-24,24,'#ff7a2e',0.5+0.15*Math.sin(t*5));
      c.strokeStyle='#ff9a3c'; c.lineWidth=2.2; c.beginPath(); c.moveTo(0,-42); c.lineTo(-3,-30); c.lineTo(3,-22); c.lineTo(-2,-12); c.moveTo(-4,-32); c.lineTo(-6,-26); c.moveTo(4,-18); c.lineTo(6,-12); c.stroke();
      c.fillStyle='#ff7a2e'; circle(c,0,-52,5); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke();
    }
    c.restore(); },

  /* ===== 집결 깃발 (지휘 지점) ===== */
  flag(c,x,y,t,life,drop){ const dp=drop==null?0:drop; const dy=-26*dp*dp+ (1-dp)*0; // drop from above
    c.save(); c.translate(x,y); c.globalAlpha=clamp(1+(life-1)*2,0,1); c.lineCap='round'; c.lineJoin='round';
    // 펄스 링
    const pulse=(t*1.4)%1; c.strokeStyle=hexA('#ffd23f',1-pulse); c.lineWidth=3; circle(c,0,0,18+pulse*22); c.stroke();
    c.strokeStyle=hexA('#ff5d8f',0.5*(1-pulse)); circle(c,0,0,10+pulse*30); c.stroke();
    c.translate(0,-(1-dp)*40);
    c.strokeStyle=INK; c.lineWidth=4; c.beginPath(); c.moveTo(0,2); c.lineTo(0,-38); c.stroke();
    c.strokeStyle='#fff3d6'; c.lineWidth=1.6; c.beginPath(); c.moveTo(0,2); c.lineTo(0,-38); c.stroke();
    const w1=Math.sin(t*8)*3.5, w2=Math.sin(t*8+1.2)*3.5;
    c.fillStyle='#ff5d8f'; c.beginPath(); c.moveTo(0,-37); c.quadraticCurveTo(12,-40+w1,24,-34+w2); c.lineTo(20,-26+w2); c.quadraticCurveTo(10,-30+w1,0,-28); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke();
    c.fillStyle='#ffd23f'; starPath(c,10,-32,4.2,5,0.45); c.fill(); c.strokeStyle=INK; c.lineWidth=1.2; c.stroke();
    c.fillStyle='#ffd23f'; circle(c,0,-38,3.4); c.fill(); c.stroke();
    c.restore(); },

  /* ===== 투사체 ===== */
  shotAlly(c,s,t){ c.save(); c.translate(s.x,s.y); c.rotate(Math.atan2(s.vy,s.vx)); drawGlow(c,0,0,10,'#17c7c0',0.6);
    c.strokeStyle='#17c7c0'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(-8,0); c.lineTo(6,0); c.stroke();
    c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(8,0); c.lineTo(2,-3); c.lineTo(2,3); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=1.2; c.stroke(); c.restore(); },
  shotEnemy(c,s,t){ c.save(); c.translate(s.x,s.y); const col=s.kind==='fire'?'#ff7a2e':(s.kind==='coral'?'#ff5d8f':'#ffd23f');
    drawGlow(c,0,0,14,col,0.55+0.15*Math.sin(t*16));
    if(s.kind==='fire'){ c.fillStyle='#ff5a36'; c.beginPath(); c.moveTo(6,0); c.quadraticCurveTo(0,-7,-7,0); c.quadraticCurveTo(0,7,6,0); c.fill(); c.fillStyle='#ffd23f'; circle(c,0,0,3); c.fill(); }
    else if(s.kind==='coral'){ c.fillStyle='#ff5d8f'; starPath(c,0,0,6.5,5,0.5,t*6); c.fill(); c.strokeStyle=INK; c.lineWidth=1.4; c.stroke(); }
    else { c.fillStyle='#2a2233'; circle(c,0,0,5.5); c.fill(); c.strokeStyle=INK; c.lineWidth=1.6; c.stroke(); c.fillStyle='#ffd23f'; circle(c,-1.6,-1.6,1.5); c.fill(); }
    c.restore(); },

  /* ===== 경고 범위 (보스 광역기) ===== */
  tele(c,tl,t){ const p=1-tl.t/tl.max; c.save(); c.translate(tl.x,tl.y);
    c.fillStyle='rgba(255,75,62,'+(0.12+0.14*Math.sin(t*18)**2)+')'; circle(c,0,0,tl.r); c.fill();
    c.strokeStyle='#ff4b3e'; c.lineWidth=3; circle(c,0,0,tl.r); c.stroke();
    c.strokeStyle='#ffd23f'; c.lineWidth=4; c.beginPath(); c.arc(0,0,tl.r-5,-Math.PI/2,-Math.PI/2+TAU*p); c.stroke();
    c.fillStyle='rgba(255,75,62,.25)'; circle(c,0,0,tl.r*p); c.fill();
    c.restore(); },

  /* ===== 왕관 엠블럼 ===== */
  crown(c,x,y,s,rot){ c.save(); c.translate(x,y); c.rotate(rot||0); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#ffd23f'; c.strokeStyle=INK; c.lineWidth=3.4;
    c.beginPath(); c.moveTo(-20,8); c.lineTo(-22,-8); c.lineTo(-11,0); c.lineTo(0,-14); c.lineTo(11,0); c.lineTo(22,-8); c.lineTo(20,8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff5d8f'; c.beginPath(); c.moveTo(-19,-7); c.lineTo(-25,-19); c.moveTo(-22,-13); c.lineTo(-28,-12); c.moveTo(19,-7); c.lineTo(25,-19); c.moveTo(22,-13); c.lineTo(28,-12); c.strokeStyle='#ff5d8f'; c.lineWidth=3.4; c.lineCap='round'; c.stroke();
    c.fillStyle='#17c7c0'; circle(c,0,-2,3.4); c.fill(); c.strokeStyle=INK; c.lineWidth=1.8; c.stroke();
    c.fillStyle='#ff5d8f'; circle(c,-11,3,2.4); c.fill(); circle(c,11,3,2.4); c.fill();
    c.restore(); },

  /* ===== 야자수 (배경 베이크용) ===== */
  palm(c,x,y,s,flip){ c.save(); c.translate(x,y); c.scale(flip?-s:s,s); c.lineJoin='round'; c.lineCap='round';
    // 둥근 섬 그림자
    c.fillStyle='rgba(14,10,32,.25)'; ell(c,6,4,26,8); c.fill();
    // 줄기
    c.strokeStyle=INK; c.lineWidth=12; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(8,-44,4,-80); c.stroke();
    c.strokeStyle='#c98a4b'; c.lineWidth=7.5; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(8,-44,4,-80); c.stroke();
    c.strokeStyle='#a86a34'; c.lineWidth=1.4; for(let i=0;i<6;i++){ const yy=-8-i*12, xx=2+Math.sin(i*0.7)*3+i*0.5; c.beginPath(); c.moveTo(xx-5,yy); c.lineTo(xx+5,yy-2); c.stroke(); }
    // 잎
    for(let i=0;i<6;i++){ const a=-2.85+i*0.62, ex=4+Math.cos(a)*44, ey=-80+Math.sin(a)*22-8;
      c.fillStyle=i%2?'#2fc26a':'#59d97e'; c.beginPath(); c.moveTo(4,-82); c.quadraticCurveTo(4+Math.cos(a)*26,-80+Math.sin(a)*22-16,ex,ey); c.quadraticCurveTo(4+Math.cos(a)*22,-80+Math.sin(a)*10,4,-80); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke(); }
    // 코코넛
    c.fillStyle='#8a5a34'; circle(c,-3,-76,5); c.fill(); c.stroke(); circle(c,7,-74,5); c.fill(); c.stroke();
    c.restore(); },

  /* ===== 해적선 실루엣 (배경용) ===== */
  ship(c,x,y,s,tang){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.fillStyle='#1a2c4a'; c.strokeStyle=INK; c.lineWidth=2.4;
    c.beginPath(); c.moveTo(-26,0); c.lineTo(26,0); c.lineTo(20,10); c.lineTo(-20,10); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle=INK; c.lineWidth=2.6; c.beginPath(); c.moveTo(-4,-2); c.lineTo(-4,-44); c.moveTo(14,-2); c.lineTo(14,-32); c.stroke();
    // 붉은 돛
    c.fillStyle='#d43a2f'; c.beginPath(); c.moveTo(-2,-40); c.quadraticCurveTo(16,-34,24,-22); c.lineTo(-2,-20); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-6,-42); c.quadraticCurveTo(-20,-36,-24,-24); c.lineTo(-6,-22); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3d6'; circle(c,8,-28,3.2); c.fill();
    c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(-4,-44); c.lineTo(2,-52); c.lineTo(0,-44); c.closePath(); c.fill(); c.stroke();
    c.restore(); }
};

/* ============================================================
   p3b · 배경 (섬별 다층 패럴랙스 + 스토리 일러스트 + 실시간 라이브 레이어)
   ============================================================ */
function mkLayer(w,h){ const c2=document.createElement('canvas'); c2.width=Math.round((w||W)*DPR); c2.height=Math.round((h||H)*DPR); const x=c2.getContext('2d'); x.setTransform(DPR,0,0,DPR,0,0); return {cv:c2,c:x}; }
const BG={far:[null,null,null],main:[null,null,null]};
const STORY_BG={};
let paperCv=null;

/* ---------- 실시간 구름 · 섬 공통 라이브 ---------- */
function drawCloud(c,x,y,s,a){ c.save(); c.globalAlpha=a==null?1:a; c.translate(x,y); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#fffdf4'; c.strokeStyle=INK; c.lineWidth=2.4;
  c.beginPath(); c.arc(-26,0,14,Math.PI*0.5,Math.PI*1.5); c.arc(-8,-10,17,Math.PI*1.05,Math.PI*1.9); c.arc(16,-4,14,Math.PI*1.35,Math.PI*0.1); c.arc(30,4,11,Math.PI*1.5,Math.PI*0.5); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); ht(c,-44,-26,90,40,'rgba(255,93,143,.30)',5,1.2); c.restore();
  c.restore(); }
function twinkle(c,x,y,r,col,a){ drawGlow(c,x,y,r*3.2,col,a); c.save(); c.globalAlpha=a; c.fillStyle='#fffdf4'; c.beginPath(); for(let i=0;i<8;i++){ const rr2=i%2?r*0.32:r, an=i*Math.PI/4; c.lineTo(x+Math.cos(an)*rr2,y+Math.sin(an)*rr2); } c.closePath(); c.fill(); c.restore(); }

function drawIsleLive(c,isle,t,kx){
  const par=(kx==null?195:kx)-195;
  if(isle===0){
    // 구름 천천히 흐름
    drawCloud(c,((t*7+40)%470)-40,108,0.9,0.95);
    drawCloud(c,((t*4+240)%470)-40,86,0.62,0.85);
    drawCloud(c,((t*10+120)%470)-40,134,0.5,0.8);
    // 바다 물결 3겹
    for(let k=0;k<3;k++){ const yy=162+k*22; c.save(); c.strokeStyle='rgba(255,255,255,'+(0.42-k*0.1)+')'; c.lineWidth=2.4-k*0.4; c.lineCap='round';
      for(let i=0;i<5;i++){ const x0=((i*92+t*(14+k*8)+k*40)%470)-40; c.beginPath(); c.moveTo(x0,yy+Math.sin(t*2+i+k)*2); c.quadraticCurveTo(x0+12,yy-5,x0+24,yy+Math.sin(t*2+i+k)*2); c.stroke(); }
      c.restore(); }
    // 햇살 윤슬
    for(let i=0;i<7;i++){ const sx=250+((i*37)%110)+Math.sin(t*1.3+i)*4, sy=168+((i*13)%46)+Math.sin(t*2.1+i*2)*2; const a=0.35+0.45*Math.abs(Math.sin(t*2.4+i*1.7)); twinkle(c,sx,sy,3.2+i%3,'#fff7c0',a); }
    // 해변 물거품 (모래 경계)
    c.save(); c.strokeStyle='rgba(255,253,244,.9)'; c.lineWidth=4; c.lineCap='round';
    for(let i=0;i<8;i++){ const fx=14+i*50+Math.sin(t*1.8+i)*6, fy=222-Math.abs(Math.sin(i*1.1))*16+Math.sin(t*2+i)*2; c.beginPath(); c.arc(fx,fy,7+Math.sin(t*3+i)*1.5,Math.PI*0.1,Math.PI*0.95); c.stroke(); }
    c.restore();
    // 바람에 날리는 잎
    for(let i=0;i<3;i++){ const lx=((t*22+i*140)%440)-20, ly=280+Math.sin(t*1.6+i)*18+i*70; c.save(); c.globalAlpha=0.7; c.translate(lx,ly); c.rotate(Math.sin(t*2+i)*0.8); c.fillStyle='#59d97e'; ell(c,0,0,5,2.2); c.fill(); c.restore(); }
  } else if(isle===1){
    // 빛줄기
    for(let i=0;i<3;i++){ const bx=70+i*110+Math.sin(t*0.5+i)*12; c.save(); c.globalAlpha=0.12+0.05*Math.sin(t*1.2+i); const g=c.createLinearGradient(bx,68,bx-70,600); g.addColorStop(0,'#fff7c0'); g.addColorStop(1,'rgba(255,247,192,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(bx-16,68); c.lineTo(bx+22,68); c.lineTo(bx-58,600); c.lineTo(bx-120,600); c.closePath(); c.fill(); c.restore(); }
    // 반딧불
    for(let i=0;i<12;i++){ const fx=30+((i*67)%330)+Math.sin(t*0.8+i*1.9)*16, fy=150+((i*53)%380)+Math.cos(t*0.7+i)*14; const a=0.35+0.5*Math.abs(Math.sin(t*1.7+i*2.3)); drawGlow(c,fx,fy,9,'#d7ff7a',a); c.fillStyle='rgba(255,255,220,'+a+')'; circle(c,fx,fy,1.5); c.fill(); }
    // 떨어지는 잎
    for(let i=0;i<4;i++){ const lx=((t*(16+i*4)+i*110)%440)-20, ly=((t*(26+i*7)+i*130)%600)+80; c.save(); c.globalAlpha=0.75; c.translate(lx,ly); c.rotate(Math.sin(t*1.8+i)*1.1); c.fillStyle=i%2?'#59d97e':'#b6f07a'; ell(c,0,0,6,2.6); c.fill(); c.strokeStyle='rgba(27,20,48,.5)'; c.lineWidth=1; c.stroke(); c.restore(); }
  } else {
    // 화산 용암 글로우 펄스
    const pu=0.35+0.12*Math.sin(t*3.2);
    drawGlow(c,195,122,70,'#ff7a2e',pu);
    drawGlow(c,195,520,90,'#ff5a36',0.10+0.04*Math.sin(t*2.4));
    // 불티
    for(let i=0;i<14;i++){ const ex=30+((i*61)%330)+Math.sin(t*1.3+i*2.1)*10, ey=620-((t*(26+i*5)+i*130)%560); const a=clamp(ey/620,0,1)*0.9; drawGlow(c,ex,ey,6,'#ff9a3c',a*0.7); c.fillStyle='rgba(255,210,63,'+a+')'; circle(c,ex,ey,1.4); c.fill(); }
    // 지면 균열 글로우
    for(let i=0;i<4;i++){ const gx=50+i*96, gy=430+((i*53)%120); drawGlow(c,gx,gy,34,'#ff7a2e',0.16+0.08*Math.sin(t*2.5+i)); }
  }
}

/* ---------- 섬별 배경 베이크 ---------- */
function buildFar(isle){
  const L=mkLayer(W,H), c=L.c; c.lineJoin='round'; c.lineCap='round';
  if(isle===0){
    let g=c.createLinearGradient(0,0,0,340); g.addColorStop(0,'#23a9e0'); g.addColorStop(0.42,'#7fe6e2'); g.addColorStop(0.8,'#d7f7d0'); g.addColorStop(1,'#fff2c0'); c.fillStyle=g; c.fillRect(0,0,W,340);
    // 태양 + 팝아트 광선
    c.save(); c.translate(318,104);
    for(let i=0;i<14;i++){ c.save(); c.rotate(i*TAU/14); c.fillStyle=i%2?'rgba(255,255,255,.16)':'rgba(255,247,190,.30)'; c.beginPath(); c.moveTo(0,0); c.lineTo(-15,-130); c.lineTo(15,-130); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle='#fff3b0'; circle(c,0,0,35); c.fill(); c.strokeStyle=INK; c.lineWidth=3; c.stroke();
    c.save(); circle(c,0,0,35); c.clip(); ht(c,-36,-36,72,72,'rgba(255,150,90,.32)',5,1.3); c.restore();
    c.restore();
    // 바다
    g=c.createLinearGradient(0,148,0,280); g.addColorStop(0,'#0c86b4'); g.addColorStop(0.45,'#17c7c0'); g.addColorStop(1,'#8ff0d8'); c.fillStyle=g; c.fillRect(0,148,W,140);
    ht(c,0,148,W,140,'rgba(255,255,255,.16)',6,1.5);
    // 먼 섬 실루엣
    c.fillStyle='#1f9c86'; c.beginPath(); c.ellipse(54,166,66,15,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(150,176,40,10,0,0,TAU); c.fill();
    c.fillStyle='#157a70'; c.beginPath(); c.ellipse(70,158,20,10,0,0,TAU); c.fill(); c.fillStyle='#2fc26a'; c.beginPath(); c.ellipse(76,150,12,7,0,0,TAU); c.fill();
    // 해적선
    GameSprites.ship(c,306,146,0.74);
    // 갈매기
    c.strokeStyle='#1b1430'; c.lineWidth=2; c.beginPath(); c.moveTo(196,116); c.quadraticCurveTo(202,110,208,116); c.quadraticCurveTo(214,110,220,116); c.stroke(); c.beginPath(); c.moveTo(126,138); c.quadraticCurveTo(131,133,136,138); c.quadraticCurveTo(141,133,146,138); c.stroke();
  } else if(isle===1){
    let g=c.createLinearGradient(0,0,0,320); g.addColorStop(0,'#062f3d'); g.addColorStop(0.35,'#0d5c5a'); g.addColorStop(0.72,'#1f9c76'); g.addColorStop(1,'#7fe08a'); c.fillStyle=g; c.fillRect(0,0,W,340);
    ht(c,0,60,W,200,'rgba(255,255,255,.08)',7,1.5);
    // 먼 수관 실루엣
    c.fillStyle='#0a4a4c'; for(let i=0;i<8;i++){ const bx=i*56-10, by=210+((i*37)%20); circle(c,bx,by,34); c.fill(); c.fillRect(bx-8,by,16,60); }
    c.fillStyle='#0e6a5c'; for(let i=0;i<6;i++){ const bx=30+i*70, by=190+((i*29)%18); circle(c,bx,by,26); c.fill(); }
    // 거대 산호 나무 (좌우)
    function coralTree(x,y,s,flip,col){ c.save(); c.translate(x,y); c.scale(flip?-s:s,s);
      c.strokeStyle=INK; c.lineWidth=15; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-60); c.moveTo(0,-58); c.lineTo(-26,-92); c.moveTo(0,-58); c.lineTo(26,-96); c.moveTo(-26,-92); c.lineTo(-38,-122); c.moveTo(-26,-92); c.lineTo(-14,-116); c.moveTo(26,-96); c.lineTo(38,-126); c.moveTo(26,-96); c.lineTo(14,-122); c.stroke();
      c.strokeStyle=col; c.lineWidth=8.5; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-60); c.moveTo(0,-58); c.lineTo(-26,-92); c.moveTo(0,-58); c.lineTo(26,-96); c.moveTo(-26,-92); c.lineTo(-38,-122); c.moveTo(-26,-92); c.lineTo(-14,-116); c.moveTo(26,-96); c.lineTo(38,-126); c.moveTo(26,-96); c.lineTo(14,-122); c.stroke();
      c.fillStyle='#fff3d6'; circle(c,-38,-124,3.4); c.fill(); circle(c,38,-128,3.4); c.fill(); circle(c,-14,-118,3); c.fill(); circle(c,14,-124,3); c.fill();
      c.restore(); }
    coralTree(28,300,1.15,false,'#ff6b9d'); coralTree(368,280,1.05,true,'#ff8a5c');
    // 큰 잎사귀 (상단 모서리)
    c.fillStyle='#2fc26a'; c.strokeStyle=INK; c.lineWidth=3;
    for(let i=0;i<3;i++){ c.save(); c.translate(-6+i*24,64); c.rotate(0.5+i*0.35); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(30,-26,72,-4); c.quadraticCurveTo(30,14,0,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    for(let i=0;i<3;i++){ c.save(); c.translate(396-i*24,64); c.scale(-1,1); c.rotate(0.5+i*0.35); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(30,-26,72,-4); c.quadraticCurveTo(30,14,0,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  } else {
    let g=c.createLinearGradient(0,0,0,300); g.addColorStop(0,'#120a28'); g.addColorStop(0.4,'#3a1136'); g.addColorStop(0.75,'#7a1b2c'); g.addColorStop(1,'#d0482c'); c.fillStyle=g; c.fillRect(0,0,W,320);
    ht(c,0,0,W,240,'rgba(255,150,60,.10)',6,1.6);
    // 화산 실루엣
    c.fillStyle='#2a1236'; c.strokeStyle=INK; c.lineWidth=4;
    c.beginPath(); c.moveTo(96,260); c.lineTo(160,150); c.lineTo(178,128); c.lineTo(195,124); c.lineTo(212,128); c.lineTo(230,150); c.lineTo(294,260); c.closePath(); c.fill(); c.stroke();
    // 분화구 + 용암 줄기
    c.fillStyle='#ff7a2e'; c.beginPath(); c.moveTo(180,128); c.lineTo(195,120); c.lineTo(210,128); c.lineTo(204,134); c.lineTo(195,130); c.lineTo(186,134); c.closePath(); c.fill();
    c.strokeStyle='#ff9a3c'; c.lineWidth=4; c.beginPath(); c.moveTo(190,132); c.quadraticCurveTo(176,168,186,200); c.quadraticCurveTo(190,220,176,252); c.stroke();
    c.strokeStyle='#ffd23f'; c.lineWidth=1.8; c.beginPath(); c.moveTo(190,132); c.quadraticCurveTo(176,168,186,200); c.quadraticCurveTo(190,220,176,252); c.stroke();
    c.beginPath(); c.moveTo(204,134); c.quadraticCurveTo(222,170,214,206); c.strokeStyle='#ff9a3c'; c.lineWidth=3; c.stroke();
    // 궁전 첨탑 실루엣
    c.fillStyle='#1c0f30';
    c.beginPath(); c.moveTo(0,260); c.lineTo(0,150); c.lineTo(16,150); c.lineTo(16,120); c.lineTo(26,104); c.lineTo(36,120); c.lineTo(36,170); c.lineTo(56,170); c.lineTo(56,260); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(390,260); c.lineTo(390,150); c.lineTo(374,150); c.lineTo(374,120); c.lineTo(364,104); c.lineTo(354,120); c.lineTo(354,170); c.lineTo(334,170); c.lineTo(334,260); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff9a3c'; rrect(c,20,132,12,18,6); c.fill(); rrect(c,358,132,12,18,6); c.fill();
  }
  return L.cv;
}

function buildMain(isle){
  const L=mkLayer(W,H), c=L.c; c.lineJoin='round'; c.lineCap='round';
  if(isle===0){
    // 모래 섬
    const sandPath=()=>{ c.beginPath(); c.moveTo(-24,240); c.quadraticCurveTo(52,198,126,208); c.quadraticCurveTo(196,218,268,206); c.quadraticCurveTo(342,196,414,236); c.lineTo(414,830); c.lineTo(-24,830); c.closePath(); };
    sandPath(); c.fillStyle='#ffe1a0'; c.fill(); c.strokeStyle=INK; c.lineWidth=5; c.stroke();
    c.save(); sandPath(); c.clip();
    // 젖은 모래 띠
    const g=c.createLinearGradient(0,204,0,268); g.addColorStop(0,'rgba(255,244,200,.95)'); g.addColorStop(1,'rgba(255,225,160,0)'); c.fillStyle=g; c.fillRect(0,200,W,70);
    ht(c,-20,470,430,240,'rgba(255,93,143,.22)',6,1.6);
    ht(c,-20,206,430,60,'rgba(255,255,255,.35)',6,1.4);
    // 모래 반점
    c.fillStyle='rgba(200,140,70,.35)'; for(let i=0;i<46;i++){ const sx=((i*97)%380)+5, sy=260+((i*53)%350); circle(c,sx,sy,1.2+(i%3)*0.4); c.fill(); }
    c.restore();
    // 물거품 스캘럽
    c.fillStyle='#fffdf4'; c.strokeStyle=INK; c.lineWidth=2;
    for(let i=0;i<9;i++){ const fx=10+i*50, fy=222-Math.abs(Math.sin(i*1.2))*14; c.beginPath(); c.arc(fx,fy,11,Math.PI,0); c.closePath(); c.fill(); c.stroke(); }
    // 야자수 · 소품
    GameSprites.palm(c,36,286,1.12,false);
    GameSprites.palm(c,360,312,1.0,true);
    GameSprites.palm(c,30,580,0.8,false);
    // 파라솔
    c.save(); c.translate(348,592);
    c.strokeStyle=INK; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.lineTo(4,-46); c.stroke();
    c.fillStyle='#ff5d8f'; c.beginPath(); c.moveTo(-34,-42); c.quadraticCurveTo(4,-78,42,-42); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=3; c.stroke();
    c.fillStyle='#fff3d6'; c.beginPath(); c.moveTo(-14,-42); c.quadraticCurveTo(4,-66,20,-42); c.closePath(); c.fill();
    c.restore();
    // 불가사리 · 조개
    c.save(); c.translate(68,594); c.fillStyle='#ff7a5c'; starPath(c,0,0,12,5,0.48); c.fill(); c.strokeStyle=INK; c.lineWidth=2.4; c.stroke(); c.fillStyle='#ffd23f'; circle(c,0,0,2.4); c.fill(); c.restore();
    c.save(); c.translate(122,606); c.fillStyle='#ffc2d6'; c.beginPath(); c.arc(0,0,9,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.2; c.stroke(); c.beginPath(); c.moveTo(0,0); c.lineTo(0,-8); c.moveTo(-5,-2); c.lineTo(-2,-7); c.moveTo(5,-2); c.lineTo(2,-7); c.stroke(); c.restore();
    // 모래성
    c.save(); c.translate(70,470);
    c.fillStyle='#f2c979'; c.strokeStyle=INK; c.lineWidth=2.4;
    rrect(c,-22,-14,44,16,2); c.fill(); c.stroke(); rrect(c,-14,-28,12,16,2); c.fill(); c.stroke(); rrect(c,2,-28,12,16,2); c.fill(); c.stroke(); rrect(c,-6,-38,12,14,2); c.fill(); c.stroke();
    c.fillStyle='#ff5d8f'; c.beginPath(); c.moveTo(0,-52); c.lineTo(0,-38); c.lineTo(12,-44); c.closePath(); c.fill(); c.stroke();
    c.restore();
  } else if(isle===1){
    const gPath=()=>{ c.beginPath(); c.moveTo(-24,232); c.quadraticCurveTo(48,190,128,204); c.quadraticCurveTo(198,214,270,202); c.quadraticCurveTo(346,192,414,230); c.lineTo(414,830); c.lineTo(-24,830); c.closePath(); };
    gPath(); c.fillStyle='#d6f29a'; c.fill(); c.strokeStyle=INK; c.lineWidth=5; c.stroke();
    c.save(); gPath(); c.clip();
    const g=c.createRadialGradient(195,400,40,195,400,340); g.addColorStop(0,'rgba(255,255,220,.55)'); g.addColorStop(0.5,'rgba(255,255,220,0)'); g.addColorStop(1,'rgba(31,156,118,.35)'); c.fillStyle=g; c.fillRect(0,180,W,540);
    ht(c,-20,460,430,250,'rgba(47,194,106,.30)',6,1.6);
    // 이끼 반점
    c.fillStyle='rgba(47,160,90,.30)'; for(let i=0;i<50;i++){ const sx=((i*89)%380)+5, sy=250+((i*61)%360); circle(c,sx,sy,1.3+(i%3)*0.5); c.fill(); }
    c.restore();
    // 고대 유적 원형 석판
    c.save(); c.translate(195,404);
    c.strokeStyle='rgba(27,20,48,.30)'; c.lineWidth=10; c.setLineDash([34,12]); circle(c,0,0,108); c.stroke(); c.setLineDash([]);
    c.strokeStyle='rgba(27,20,48,.16)'; c.lineWidth=3; circle(c,0,0,86); c.stroke(); circle(c,0,0,130); c.stroke();
    c.fillStyle='rgba(255,253,244,.55)'; for(let i=0;i<6;i++){ const a=i*TAU/6+0.3; starPath(c,Math.cos(a)*108,Math.sin(a)*108,7,4,0.4); c.fill(); c.strokeStyle='rgba(27,20,48,.35)'; c.lineWidth=1.6; c.stroke(); }
    c.restore();
    // 이끼 낀 돌
    for(const st of [[86,300,16],[316,330,19],[300,560,15],[76,520,18]]){ c.save(); c.translate(st[0],st[1]); c.fillStyle='#9fb8a8'; ell(c,0,0,st[2],st[2]*0.62); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke(); c.fillStyle='#59b86a'; ell(c,-st[2]*0.2,-st[2]*0.34,st[2]*0.7,st[2]*0.26); c.fill(); c.restore(); }
    // 큰 몬스테라 잎 (모서리)
    function bigLeaf(x,y,s,rot,col){ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s); c.fillStyle=col; c.strokeStyle=INK; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(30,-42,86,-20); c.quadraticCurveTo(44,26,0,0); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='rgba(27,20,48,.55)'; c.lineWidth=2; c.beginPath(); c.moveTo(4,-2); c.lineTo(76,-18); c.stroke(); c.restore(); }
    bigLeaf(-14,672,1.3,-0.5,'#2fc26a'); bigLeaf(404,676,1.3,-0.7+Math.PI/2,'#3fbf6a'); bigLeaf(8,214,0.9,-0.9,'#59d97e'); bigLeaf(386,216,0.9,-2.3,'#59d97e');
    // 빛나는 버섯
    for(const m of [[46,430,1],[336,470,0.85],[338,246,0.7]]){ c.save(); c.translate(m[0],m[1]); c.scale(m[2],m[2]); c.fillStyle='#fff3d6'; rrect(c,-4,-16,8,18,3); c.fill(); c.strokeStyle=INK; c.lineWidth=2.4; c.stroke(); c.fillStyle='#17c7c0'; c.beginPath(); c.arc(0,-16,16,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d7fbff'; circle(c,-6,-22,2.6); c.fill(); circle(c,5,-20,2); c.fill(); c.restore(); }
    // 덩굴 (상단)
    c.strokeStyle='#1f8f56'; c.lineWidth=4; for(const vx of [70,120,270,320]){ c.beginPath(); c.moveTo(vx,180); c.quadraticCurveTo(vx+12,206,vx-4,236); c.stroke(); c.fillStyle='#59d97e'; ell(c,vx-4,236,5,9,0.4); c.fill(); c.strokeStyle='#1f8f56'; }
  } else {
    const gPath=()=>{ c.beginPath(); c.moveTo(-24,228); c.quadraticCurveTo(60,190,195,196); c.quadraticCurveTo(330,190,414,228); c.lineTo(414,830); c.lineTo(-24,830); c.closePath(); };
    gPath(); c.fillStyle='#3a2148'; c.fill(); c.strokeStyle=INK; c.lineWidth=5; c.stroke();
    c.save(); gPath(); c.clip();
    // 석판 격자
    c.strokeStyle='rgba(20,10,32,.55)'; c.lineWidth=2;
    for(let i=0;i<6;i++){ const yy=240+i*72; c.beginPath(); c.moveTo(0,yy); c.lineTo(W,yy); c.stroke(); }
    for(let i=0;i<5;i++){ const xx=i*96-10; c.beginPath(); c.moveTo(xx,190); c.lineTo(xx+40,830); c.stroke(); }
    ht(c,-20,450,430,260,'rgba(255,90,54,.16)',6,1.6);
    // 용암 균열
    c.strokeStyle='#ff7a2e'; c.lineWidth=3.4;
    const cracks=[[[20,318],[64,336],[92,372],[130,382]],[[368,300],[330,322],[306,356]],[[40,540],[92,556],[120,590]],[[350,520],[312,548],[286,584]],[[180,470],[214,492],[244,486]]];
    for(const cr of cracks){ c.beginPath(); cr.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.stroke(); }
    c.strokeStyle='#ffd23f'; c.lineWidth=1.4; for(const cr of cracks){ c.beginPath(); cr.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.stroke(); }
    c.restore();
    // 옥좌 단상 (상단 중앙)
    c.save(); c.translate(195,196);
    c.fillStyle='#2b1838'; c.strokeStyle=INK; c.lineWidth=3;
    c.beginPath(); c.moveTo(-70,0); c.quadraticCurveTo(0,-46,70,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#241432'; rrect(c,-46,-30,92,30,6); c.fill(); c.stroke();
    c.fillStyle='#ff9a3c'; rrect(c,-38,-24,8,18,3); c.fill(); rrect(c,30,-24,8,18,3); c.fill();
    c.restore();
    // 화산 현무암 기둥 (모서리)
    function pillar(x,y,h,w){ c.save(); c.translate(x,y); c.fillStyle='#241432'; c.strokeStyle=INK; c.lineWidth=3; rrect(c,-w/2,-h,w,h,6); c.fill(); c.stroke();
      c.strokeStyle='#ff9a3c'; c.lineWidth=2; c.beginPath(); c.moveTo(-w*0.2,-h+14); c.lineTo(w*0.1,-h*0.72); c.lineTo(-w*0.15,-h*0.5); c.stroke();
      c.fillStyle='#3a2450'; rrect(c,-w/2-4,-h-10,w+8,14,4); c.fill(); c.stroke(); c.restore(); }
    pillar(30,672,150,30); pillar(362,672,150,30);
    // 화로 불꽃
    for(const fx of [30,362]){ drawGlow(c,fx,506,26,'#ff9a3c',0.6+0.15*Math.sin(fx)); c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(fx-8,518); c.quadraticCurveTo(fx,494+Math.sin(fx)*3,fx+8,518); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2; c.stroke(); }
  }
  return L.cv;
}
function ensureIsle(isle){ if(!BG.far[isle]) BG.far[isle]=buildFar(isle); if(!BG.main[isle]) BG.main[isle]=buildMain(isle); }
function ensurePaper(){ if(paperCv) return; const L=mkLayer(W,H), c=L.c;
  ht(c,0,0,W,H,'rgba(255,244,214,.5)',7,1.1,0.5);
  const g=c.createRadialGradient(W/2,H/2,180,W/2,H/2,520); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(20,10,40,.28)'); c.fillStyle=g; c.fillRect(0,0,W,H);
  paperCv=L.cv; }

/* ---------- 스토리 배경 ---------- */
function buildStoryBg(bg){
  if(STORY_BG[bg]) return STORY_BG[bg];
  const L=mkLayer(W,H), c=L.c; c.lineJoin='round'; c.lineCap='round';
  const seedPts=[[42,64],[96,110],[150,52],[210,92],[262,44],[318,86],[356,140],[30,150],[120,168],[344,40],[190,132]];
  const stars=(n,col)=>{ for(let i=0;i<n;i++){ const x=((i*137+31)%(W-16))+8, y=((i*71+17)%360)+10, r=(i%4===0?1.9:1.1); c.fillStyle=col||'rgba(255,250,220,.85)'; circle(c,x,y,r); c.fill(); } };
  if(bg==='prologue'){
    let g=c.createLinearGradient(0,0,0,520); g.addColorStop(0,'#081026'); g.addColorStop(0.45,'#182a58'); g.addColorStop(0.8,'#2a5e86'); g.addColorStop(1,'#3fa8a4'); c.fillStyle=g; c.fillRect(0,0,W,520);
    stars(46);
    // 달
    drawGlow(c,296,128,90,'#fff3b0',0.30); c.fillStyle='#fff3c8'; circle(c,296,128,44); c.fill(); c.strokeStyle=INK; c.lineWidth=3; c.stroke();
    c.fillStyle='rgba(210,190,140,.45)'; circle(c,282,116,8); c.fill(); circle(c,310,140,6); c.fill(); circle(c,298,108,4); c.fill();
    // 바다
    g=c.createLinearGradient(0,500,0,800); g.addColorStop(0,'#143a5c'); g.addColorStop(1,'#08162e'); c.fillStyle=g; c.fillRect(0,500,W,300);
    // 달빛 길
    for(let i=0;i<9;i++){ c.fillStyle='rgba(255,243,200,'+(0.42-i*0.04)+')'; rrect(c,296-i*8-12,522+i*22,24+i*16,4,2); c.fill(); }
    // 난파선 실루엣
    c.save(); c.translate(96,520); c.rotate(-0.16); c.fillStyle='#0b1a30'; c.strokeStyle=INK; c.lineWidth=3;
    c.beginPath(); c.moveTo(-62,0); c.lineTo(58,0); c.lineTo(44,28); c.lineTo(-44,28); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#0b1a30'; c.lineWidth=7; c.beginPath(); c.moveTo(-10,-2); c.lineTo(-30,-92); c.stroke();
    c.fillStyle='#5a1f2e'; c.beginPath(); c.moveTo(-28,-88); c.quadraticCurveTo(6,-74,30,-50); c.lineTo(-22,-44); c.closePath(); c.fill(); c.stroke();
    c.restore();
    // 모래톱 + 왕관 조각
    c.fillStyle='#16234a'; c.beginPath(); c.moveTo(0,640); c.quadraticCurveTo(100,600,200,646); c.quadraticCurveTo(300,690,390,640); c.lineTo(390,800); c.lineTo(0,800); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=4; c.stroke();
    drawGlow(c,300,628,44,'#ffd23f',0.5);
    GameSprites.crown(c,300,630,0.95,-0.12);
    // 파도
    c.strokeStyle='rgba(255,255,255,.28)'; c.lineWidth=2.4; for(let i=0;i<4;i++){ const y=540+i*36; c.beginPath(); c.moveTo(24+i*20,y); c.quadraticCurveTo(50+i*20,y-8,76+i*20,y); c.stroke(); }
  } else if(bg==='beach'){
    let g=c.createLinearGradient(0,0,0,480); g.addColorStop(0,'#23a9e0'); g.addColorStop(0.5,'#8fe9e0'); g.addColorStop(1,'#fff2c0'); c.fillStyle=g; c.fillRect(0,0,W,480);
    c.save(); c.translate(296,132);
    for(let i=0;i<14;i++){ c.save(); c.rotate(i*TAU/14); c.fillStyle=i%2?'rgba(255,255,255,.16)':'rgba(255,247,190,.28)'; c.beginPath(); c.moveTo(0,0); c.lineTo(-16,-150); c.lineTo(16,-150); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle='#fff3b0'; circle(c,0,0,40); c.fill(); c.strokeStyle=INK; c.lineWidth=3; c.stroke(); c.restore();
    g=c.createLinearGradient(0,420,0,660); g.addColorStop(0,'#0c86b4'); g.addColorStop(0.5,'#17c7c0'); g.addColorStop(1,'#8ff0d8'); c.fillStyle=g; c.fillRect(0,420,W,260);
    ht(c,0,420,W,240,'rgba(255,255,255,.15)',6,1.5);
    GameSprites.ship(c,300,464,1.5);
    // 모래톱
    c.fillStyle='#ffe1a0'; c.beginPath(); c.moveTo(0,620); c.quadraticCurveTo(110,584,220,614); c.quadraticCurveTo(310,640,390,606); c.lineTo(390,800); c.lineTo(0,800); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=5; c.stroke();
    c.save(); c.clip(); ht(c,0,600,W,200,'rgba(255,93,143,.22)',6,1.6); c.restore();
    GameSprites.palm(c,52,700,1.55,false); GameSprites.palm(c,352,690,1.4,true);
    // 물거품
    c.fillStyle='#fffdf4'; c.strokeStyle=INK; c.lineWidth=2; for(let i=0;i<7;i++){ const fx=20+i*60, fy=612-Math.abs(Math.sin(i*1.1))*16; c.beginPath(); c.arc(fx,fy,13,Math.PI,0); c.closePath(); c.fill(); c.stroke(); }
  } else if(bg==='jungle'){
    let g=c.createLinearGradient(0,0,0,800); g.addColorStop(0,'#052a2a'); g.addColorStop(0.4,'#0d5c50'); g.addColorStop(0.75,'#1f9c76'); g.addColorStop(1,'#3fbf6a'); c.fillStyle=g; c.fillRect(0,0,W,H);
    ht(c,0,0,W,H,'rgba(255,255,255,.07)',7,1.6);
    // 수관 실루엣
    c.fillStyle='#083f40'; for(let i=0;i<7;i++){ circle(c,i*64+4,120+((i*41)%30),52); c.fill(); }
    c.fillStyle='#0b5450'; for(let i=0;i<6;i++){ circle(c,i*72+30,90+((i*29)%24),40); c.fill(); }
    // 거대 산호 나무
    c.strokeStyle='#ff6b9d'; c.lineWidth=11; c.lineCap='round';
    const br=(x,y,pts)=>{ c.beginPath(); c.moveTo(x,y); pts.forEach(p=>c.lineTo(p[0],p[1])); c.stroke(); };
    br(36,700,[[30,560],[52,470],[30,380],[48,300],[20,240]]); br(52,470,[[96,410],[108,350]]); br(30,380,[[-10,320]]);
    br(356,700,[[360,560],[338,470],[360,380],[342,300],[370,240]]); br(338,470,[[300,410],[286,350]]); br(360,380,[[394,320]]);
    c.fillStyle='#fff3d6'; for(const p of [[20,240],[108,350],[370,240],[286,350],[-6,320]]){ circle(c,p[0],p[1],4.5); c.fill(); }
    // 바닥 이끼
    c.fillStyle='#2f9c5a'; c.beginPath(); c.moveTo(0,600); c.quadraticCurveTo(100,570,195,588); c.quadraticCurveTo(290,606,390,574); c.lineTo(390,800); c.lineTo(0,800); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=4; c.stroke();
    ht(c,0,580,W,220,'rgba(255,255,255,.16)',6,1.5);
    // 큰 잎 프레임
    c.save(); c.translate(-10,760); c.rotate(-0.6); c.fillStyle='#2fc26a'; c.strokeStyle=INK; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(40,-60,120,-30); c.quadraticCurveTo(60,40,0,0); c.fill(); c.stroke(); c.restore();
    c.save(); c.translate(400,770); c.rotate(-2.1); c.fillStyle='#3fbf6a'; c.strokeStyle=INK; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(40,-60,120,-30); c.quadraticCurveTo(60,40,0,0); c.fill(); c.stroke(); c.restore();
  } else if(bg==='volcano'){
    let g=c.createLinearGradient(0,0,0,800); g.addColorStop(0,'#120a28'); g.addColorStop(0.45,'#3a1136'); g.addColorStop(0.8,'#7a1b2c'); g.addColorStop(1,'#d0482c'); c.fillStyle=g; c.fillRect(0,0,W,H);
    ht(c,0,0,W,500,'rgba(255,150,60,.09)',6,1.6);
    // 궁전 기둥
    for(const px of [36,354]){ c.fillStyle='#1c0f30'; c.strokeStyle=INK; c.lineWidth=4; rrect(c,px-22,90,44,560,8); c.fill(); c.stroke();
      c.strokeStyle='#ff9a3c'; c.lineWidth=3; c.beginPath(); c.moveTo(px-8,140); c.lineTo(px+8,220); c.lineTo(px-6,300); c.lineTo(px+8,390); c.stroke();
      c.fillStyle='#3a2450'; rrect(c,px-28,76,56,22,6); c.fill(); c.stroke(); rrect(c,px-28,640,56,22,6); c.fill(); c.stroke(); }
    // 옥좌
    drawGlow(c,195,250,120,'#ff7a2e',0.35);
    c.fillStyle='#1c0f30'; c.strokeStyle=INK; c.lineWidth=4;
    c.beginPath(); c.moveTo(120,420); c.lineTo(132,250); c.lineTo(170,190); c.lineTo(195,150); c.lineTo(220,190); c.lineTo(258,250); c.lineTo(270,420); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff9a3c'; rrect(c,183,236,24,30,8); c.fill();
    // 단상
    c.fillStyle='#241432'; c.strokeStyle=INK; c.lineWidth=4; c.beginPath(); c.moveTo(60,560); c.lineTo(330,560); c.lineTo(360,640); c.lineTo(30,640); c.closePath(); c.fill(); c.stroke();
    rrect(c,90,610,210,26,6); c.fill(); c.stroke();
    // 용암 바닥
    c.fillStyle='#ff5a36'; c.fillRect(0,700,W,100); c.fillStyle='#ffd23f'; for(let i=0;i<7;i++){ ell(c,i*62+20,730+((i*23)%30),34,5); c.fill(); }
    c.strokeStyle=INK; c.lineWidth=4; c.beginPath(); c.moveTo(0,700); c.lineTo(W,700); c.stroke();
    drawGlow(c,195,720,140,'#ff9a3c',0.35);
  } else if(bg==='ending'){
    let g=c.createLinearGradient(0,0,0,480); g.addColorStop(0,'#22285e'); g.addColorStop(0.4,'#6a3f8f'); g.addColorStop(0.75,'#ff8a6a'); g.addColorStop(1,'#ffe6a0'); c.fillStyle=g; c.fillRect(0,0,W,480);
    stars(30,'rgba(255,250,220,.6)');
    // 해 뜨는 태양
    drawGlow(c,195,470,130,'#ffe6a0',0.55); c.fillStyle='#fff3c0'; c.beginPath(); c.arc(195,470,70,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=3; c.stroke();
    for(let i=0;i<9;i++){ c.save(); c.translate(195,470); c.rotate(Math.PI+i*Math.PI/8); c.fillStyle='rgba(255,243,192,.35)'; c.beginPath(); c.moveTo(0,0); c.lineTo(-10,-200); c.lineTo(10,-200); c.closePath(); c.fill(); c.restore(); }
    // 바다
    g=c.createLinearGradient(0,470,0,800); g.addColorStop(0,'#ffbe7a'); g.addColorStop(0.25,'#e87a7a'); g.addColorStop(0.6,'#7a4a9c'); g.addColorStop(1,'#22285e'); c.fillStyle=g; c.fillRect(0,470,W,330);
    // 세 섬 실루엣
    for(const isl of [[66,470,58,20],[196,470,44,14],[322,470,62,22]]){ c.fillStyle='#2a1c4a'; c.beginPath(); c.ellipse(isl[0],isl[1],isl[2],isl[3],0,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle=INK; c.lineWidth=2.4; c.stroke(); }
    // 항로의 별길
    for(let i=0;i<11;i++){ const p=i/10, yy=482+p*p*250, w=4+p*46; c.fillStyle='rgba(255,243,192,'+(0.85-p*0.5)+')'; rrect(c,195-w/2,yy,w,3.4,2); c.fill(); }
    for(let i=0;i<6;i++){ const p=(i+1)/7, yy=486+p*p*240; drawGlow(c,195+Math.sin(i*2.3)*20*p,yy,10,'#fff3c0',0.55); c.fillStyle='#fffdf4'; starPath(c,195+Math.sin(i*2.3)*20*p,yy,5,4,0.4); c.fill(); }
  } else { // true · 별의 바다
    let g=c.createLinearGradient(0,0,0,800); g.addColorStop(0,'#060a24'); g.addColorStop(0.45,'#121a4a'); g.addColorStop(0.72,'#243a7a'); g.addColorStop(1,'#0d1640'); c.fillStyle=g; c.fillRect(0,0,W,H);
    stars(70,'rgba(255,250,220,.8)');
    // 산호 왕관 별자리 (상단 중앙)
    const cvx=195,cvy=190;
    drawGlow(c,cvx,cvy,120,'#ffd23f',0.26);
    c.strokeStyle='rgba(255,210,63,.55)'; c.lineWidth=2; c.beginPath(); c.moveTo(cvx-96,cvy+34); c.lineTo(cvx-104,cvy-34); c.lineTo(cvx-48,cvy+6); c.lineTo(cvx,cvy-62); c.lineTo(cvx+48,cvy+6); c.lineTo(cvx+104,cvy-34); c.lineTo(cvx+96,cvy+34); c.closePath(); c.stroke();
    for(const p of [[-96,34],[-104,-34],[-48,6],[0,-62],[48,6],[104,-34],[96,34],[0,10]]){ twinkle(c,cvx+p[0],cvy+p[1],6+(p[1]<0?3:0),'#ffd23f',0.95); }
    // 세 섬과 등불
    for(const isl of [[70,560,64,24],[196,560,48,16],[320,560,68,26]]){ c.fillStyle='#0a1238'; c.beginPath(); c.ellipse(isl[0],isl[1],isl[2],isl[3],0,Math.PI,0); c.closePath(); c.fill(); c.strokeStyle='rgba(255,210,63,.5)'; c.lineWidth=2; c.stroke(); drawGlow(c,isl[0],isl[1]-isl[3]*0.8,16,'#ffd23f',0.8); c.fillStyle='#fff3c0'; circle(c,isl[0],isl[1]-isl[3]*0.8,3); c.fill(); }
    // 바다 반사
    c.fillStyle='rgba(10,18,56,.6)'; c.fillRect(0,600,W,200);
    for(let i=0;i<14;i++){ const yy=612+i*13, w=30+((i*37)%90); c.fillStyle='rgba(255,210,63,'+(0.32-i*0.02)+')'; rrect(c,195-w/2,yy,w,2.6,2); c.fill(); }
    for(let i=0;i<5;i++){ twinkle(c,40+i*74,650+((i*47)%90),4,'#ffd23f',0.7); }
  }
  // 공통 비네트
  const vg=c.createLinearGradient(0,560,0,800); vg.addColorStop(0,'rgba(8,6,24,0)'); vg.addColorStop(1,'rgba(8,6,24,.72)'); c.fillStyle=vg; c.fillRect(0,560,W,240);
  STORY_BG[bg]=L.cv; return L.cv;
}
function drawStoryLive(c,bg,t){
  if(bg==='prologue'){
    for(let i=0;i<6;i++){ const X=((i*61+((t*9+i*20)%W))%W), Y=520+((i*37)%200); c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=2; c.beginPath(); c.moveTo(X,Y); c.quadraticCurveTo(X+16,Y-6,X+32,Y); c.stroke(); }
    twinkle(c,300,630,5,'#ffd23f',0.6+0.3*Math.sin(t*3));
    for(let i=0;i<6;i++){ const a=0.4+0.6*Math.abs(Math.sin(t*1.4+i*1.3)); c.fillStyle='rgba(255,250,220,'+a+')'; circle(c,((i*137+31)%374)+8,((i*71+17)%340)+10,1.4); c.fill(); }
  } else if(bg==='beach'){
    drawCloud(c,((t*6+40)%470)-40,140,1.0,0.95); drawCloud(c,((t*3+240)%470)-40,100,0.7,0.9);
    for(let i=0;i<7;i++){ twinkle(c,240+((i*33)%120),448+((i*17)%50),3.5,'#fff7c0',0.3+0.5*Math.abs(Math.sin(t*2.2+i))); }
    for(let i=0;i<5;i++){ const X=((i*86+t*18)%430)-20; c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=2.4; c.beginPath(); c.moveTo(X,500+i*26); c.quadraticCurveTo(X+14,494+i*26,X+28,500+i*26); c.stroke(); }
  } else if(bg==='jungle'){
    for(let i=0;i<2;i++){ const bx=110+i*150+Math.sin(t*0.5+i)*14; c.save(); c.globalAlpha=0.13+0.05*Math.sin(t*1.1+i); const g=c.createLinearGradient(bx,0,bx-80,700); g.addColorStop(0,'#fff7c0'); g.addColorStop(1,'rgba(255,247,192,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(bx-20,0); c.lineTo(bx+30,0); c.lineTo(bx-70,700); c.lineTo(bx-150,700); c.closePath(); c.fill(); c.restore(); }
    for(let i=0;i<10;i++){ const fx=26+((i*67)%330)+Math.sin(t*0.8+i*1.9)*16, fy=140+((i*53)%430)+Math.cos(t*0.7+i)*14; drawGlow(c,fx,fy,9,'#d7ff7a',0.35+0.5*Math.abs(Math.sin(t*1.7+i*2.3))); }
  } else if(bg==='volcano'){
    drawGlow(c,195,236,46,'#ff7a2e',0.35+0.2*Math.sin(t*6)); drawGlow(c,195,720,150,'#ff9a3c',0.22+0.08*Math.sin(t*2.5));
    for(let i=0;i<12;i++){ const ex=30+((i*61)%330)+Math.sin(t*1.3+i*2.1)*10, ey=700-((t*(30+i*6)+i*130)%640); drawGlow(c,ex,ey,6,'#ff9a3c',0.7); c.fillStyle='rgba(255,210,63,.9)'; circle(c,ex,ey,1.4); c.fill(); }
  } else {
    for(let i=0;i<10;i++){ const a=0.25+0.6*Math.abs(Math.sin(t*1.6+i*1.7)); const X=((i*121+41)%370)+10, Y=((i*67+23)%420)+30; twinkle(c,X,Y,3,'#fff3c0',a); }
    for(let i=0;i<6;i++){ const yy=500+i*30; c.strokeStyle='rgba(255,243,192,'+(0.22-i*0.03)+')'; c.lineWidth=2; c.beginPath(); c.moveTo(60+i*20,yy); c.lineTo(110+i*24,yy); c.stroke(); }
    if(bg==='true'){ twinkle(c,195,190,9,'#ffd23f',0.7+0.25*Math.sin(t*2.5)); }
  }
}

/* ============================================================
   p3c · 초상화 6인 × 감정 7종 (벡터 드로잉)
   카이와 · 피피 · 로하 · 코라그 · 이그나 · 아르카
   ============================================================ */
function drawTear(c,x,y){ c.save(); c.fillStyle='#7fe3ff'; c.beginPath(); c.moveTo(x,y-10); c.quadraticCurveTo(x+8,y+4,x,y+10); c.quadraticCurveTo(x-8,y+4,x,y-10); c.fill(); c.strokeStyle=INK; c.lineWidth=2.6; c.stroke(); c.fillStyle='rgba(255,255,255,.8)'; circle(c,x-2,y+2,2); c.fill(); c.restore(); }

function eyeSet(c,cx,ey,gap,rx,ry,emo,iris,skin){
  for(const sd of [-1,1]){
    const x=cx+sd*gap;
    c.save();
    // 흰자
    c.fillStyle='#fffdf4'; c.strokeStyle=INK; c.lineWidth=3.6; ell(c,x,ey,rx,ry); c.fill(); c.stroke();
    // 홍채
    c.save(); ell(c,x,ey,rx-1.5,ry-1.5); c.clip();
    let ix=0, iy=0, ir=Math.min(rx,ry)*0.80;
    if(emo==='smug') ix=sd*rx*0.2;
    if(emo==='shock') ir=Math.min(rx,ry)*0.4;
    if(emo==='sad') iy=ry*0.16;
    if(emo==='deter') ir=Math.min(rx,ry)*0.62;
    c.fillStyle=iris; circle(c,x+ix,ey+iy,ir); c.fill();
    c.fillStyle='rgba(27,20,48,.32)'; circle(c,x+ix,ey+iy+ir*0.5,ir*0.72); c.fill();
    c.fillStyle=INK; circle(c,x+ix,ey+iy,ir*(emo==='shock'?0.42:0.56)); c.fill();
    if(emo==='sad'){ c.fillStyle='rgba(255,255,255,.9)'; circle(c,x+ix-ir*0.3,ey+iy-ir*0.22,ir*0.22); c.fill(); }
    else { c.fillStyle='#ffffff'; circle(c,x+ix-ir*0.33,ey+iy-ir*0.38,ir*0.26); c.fill(); }
    c.restore();
    // 눈꺼풀
    const ox=x-sd*rx*1.2, ix2=x+sd*rx*1.2;
    c.fillStyle=skin; c.strokeStyle=INK; c.lineWidth=3.4; c.lineCap='round'; c.lineJoin='round';
    if(emo==='angry'||emo==='deter'){
      const k=emo==='angry'?1:0.72;
      c.beginPath(); c.moveTo(ox,ey-ry*1.25); c.lineTo(ix2,ey-ry*1.25); c.lineTo(ix2,ey+ry*0.08*k); c.lineTo(ox,ey-ry*0.42*k); c.closePath(); c.fill(); c.stroke();
    } else if(emo==='smug'){
      c.beginPath(); c.moveTo(ox,ey-ry*1.2); c.lineTo(ix2,ey-ry*1.2); c.lineTo(ix2,ey-ry*0.18); c.lineTo(ox,ey-ry*0.18); c.closePath(); c.fill(); c.stroke();
    } else if(emo==='sad'){
      c.beginPath(); c.moveTo(ox,ey-ry*1.25); c.lineTo(ix2,ey-ry*1.25); c.lineTo(ix2,ey-ry*0.52); c.lineTo(ox,ey+ry*0.12); c.closePath(); c.fill(); c.stroke();
    } else if(emo==='shock'){
      c.beginPath(); c.arc(x,ey,ry+2.5,Math.PI*1.03,Math.PI*1.97); c.stroke();
    } else if(emo==='smile'){
      c.beginPath(); c.moveTo(x-rx*0.9,ey-ry*0.86); c.quadraticCurveTo(x,ey-ry*1.22,x+rx*0.9,ey-ry*0.86); c.stroke();
    }
    c.restore();
  }
}
function brows(c,cx,ey,gap,rx,emo,col,lw){
  c.save(); c.strokeStyle=col||INK; c.lineWidth=lw||5; c.lineCap='round';
  for(const sd of [-1,1]){
    const x=cx+sd*gap, y=ey-ry_off(ey);
    let oy=y, iy=y;
    if(emo==='angry'){ oy=y-3; iy=y+9; }
    else if(emo==='deter'){ oy=y-1; iy=y+5; }
    else if(emo==='sad'){ oy=y+7; iy=y-5; }
    else if(emo==='shock'){ oy=y-9; iy=y-9; }
    else if(emo==='smile'){ oy=y-5; iy=y-5; }
    else if(emo==='smug'&&sd===1){ oy=y-8; iy=y-8; }
    const ox=x-sd*rx*0.9, ix=x+sd*rx*0.9;
    c.beginPath(); c.moveTo(ox,oy); c.quadraticCurveTo(x,(oy+iy)/2-3,ix,iy); c.stroke();
  }
  c.restore();
}
function ry_off(ey){ return 22; }

/* ===== 카이와 : 어린 왕 ===== */
function ptKaiwa(c,emo,t){
  const ink=INK; c.lineJoin='round'; c.lineCap='round';
  const bob=Math.sin(t*2.2)*2.2; c.save(); c.translate(0,bob);
  // 망토 어깨
  c.fillStyle='#ff4b7d'; c.strokeStyle=ink; c.lineWidth=5;
  c.beginPath(); c.moveTo(-86,142); c.quadraticCurveTo(-72,76,-30,64); c.lineTo(30,64); c.quadraticCurveTo(72,76,86,142); c.closePath(); c.fill(); c.stroke();
  htClip(c,()=>{ c.beginPath(); c.moveTo(-86,142); c.quadraticCurveTo(-72,76,-30,64); c.lineTo(30,64); c.quadraticCurveTo(72,76,86,142); c.closePath(); },-90,60,180,90,'rgba(27,20,48,.3)',6,1.5);
  // 털깃 카라
  c.fillStyle='#fff3d6'; c.strokeStyle=ink; c.lineWidth=3.4;
  for(const fx of [-34,-20,-6,8,22,34]){ circle(c,fx,68+Math.abs(fx)*0.08,14); c.fill(); c.stroke(); }
  // 브로치
  c.fillStyle='#ffd23f'; circle(c,0,98,15); c.fill(); c.strokeStyle=ink; c.lineWidth=4.4; c.stroke();
  c.fillStyle='#ff5d8f'; starPath(c,0,98,9,5,0.46); c.fill(); c.strokeStyle=ink; c.lineWidth=1.8; c.stroke();
  // 목
  c.fillStyle='#e89a5c'; rrect(c,-14,26,28,36,8); c.fill(); c.stroke();
  // 머리카락 뒤
  c.fillStyle='#143349'; c.beginPath(); c.arc(0,-30,66,Math.PI*0.95,Math.PI*2.05); c.quadraticCurveTo(72,8,52,22); c.quadraticCurveTo(56,-20,0,-30); c.quadraticCurveTo(-56,-20,-52,22); c.quadraticCurveTo(-72,8,-66,-30); c.closePath(); c.fill(); c.stroke();
  // 귀
  c.fillStyle='#f6b47a'; circle(c,-56,-6,12); c.fill(); c.stroke(); circle(c,56,-6,12); c.fill(); c.stroke();
  // 얼굴
  c.fillStyle='#f6b47a'; ell(c,0,-14,52,48); c.fill(); c.stroke();
  // 앞머리
  c.fillStyle='#16394f'; c.beginPath(); c.moveTo(-54,-34); c.quadraticCurveTo(-48,-84,0,-82); c.quadraticCurveTo(48,-84,54,-34); c.quadraticCurveTo(40,-52,24,-44); c.quadraticCurveTo(16,-62,2,-48); c.quadraticCurveTo(-10,-66,-22,-46); c.quadraticCurveTo(-38,-54,-54,-34); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(120,220,220,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-20,-66); c.quadraticCurveTo(0,-74,22,-66); c.stroke();
  // 산호 왕관
  c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(-40,-74); c.lineTo(-42,-106); c.lineTo(-20,-90); c.lineTo(0,-118); c.lineTo(20,-90); c.lineTo(42,-106); c.lineTo(40,-74); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=5; c.stroke();
  c.strokeStyle='#ff5d8f'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-102); c.lineTo(-54,-124); c.moveTo(-48,-114); c.lineTo(-62,-112); c.moveTo(40,-102); c.lineTo(54,-124); c.moveTo(48,-114); c.lineTo(62,-112); c.stroke();
  c.fillStyle='#17c7c0'; circle(c,0,-92,8); c.fill(); c.strokeStyle=ink; c.lineWidth=3; c.stroke();
  c.fillStyle='#ff5d8f'; circle(c,-22,-84,5); c.fill(); c.stroke(); circle(c,22,-84,5); c.fill(); c.stroke();
  // 얼굴
  eyeSet(c,0,-10,21,12,14,emo,'#17a8b8','#f6b47a');
  brows(c,0,-10,21,12,emo,'#16394f',5.5);
  c.fillStyle='rgba(255,100,120,.42)'; ell(c,-36,10,10,6); c.fill(); ell(c,36,10,10,6); c.fill();
  c.strokeStyle=ink; c.lineWidth=4; c.lineCap='round'; c.lineJoin='round';
  if(emo==='normal'){ c.beginPath(); c.arc(0,18,7,0.15*Math.PI,0.85*Math.PI); c.stroke(); }
  else if(emo==='smile'){ c.fillStyle='#7a1f30'; c.beginPath(); c.moveTo(-14,16); c.quadraticCurveTo(0,38,14,16); c.quadraticCurveTo(0,20,-14,16); c.fill(); c.stroke(); c.fillStyle='#fffdf4'; rrect(c,-10,17,20,4,2); c.fill(); c.fillStyle='#ff8fa0'; ell(c,0,28,6,3.4); c.fill(); }
  else if(emo==='angry'){ c.fillStyle='#7a1f30'; c.beginPath(); c.moveTo(-13,22); c.lineTo(13,22); c.quadraticCurveTo(0,40,-13,22); c.fill(); c.stroke(); c.fillStyle='#fffdf4'; rrect(c,-9,22,18,3.4,2); c.fill(); }
  else if(emo==='shock'){ c.fillStyle='#7a1f30'; ell(c,0,24,7,9); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.beginPath(); c.moveTo(-10,28); c.quadraticCurveTo(0,18,10,28); c.stroke(); }
  else if(emo==='deter'){ c.beginPath(); c.moveTo(-11,20); c.lineTo(-11,24); c.lineTo(11,24); c.lineTo(11,20); c.stroke(); }
  else { c.beginPath(); c.moveTo(-12,24); c.quadraticCurveTo(0,30,14,18); c.stroke(); }
  // 감정 기호
  if(emo==='angry'){ c.strokeStyle='#ff4b3e'; c.lineWidth=5; c.beginPath(); c.moveTo(46,-66); c.lineTo(58,-54); c.moveTo(58,-66); c.lineTo(46,-54); c.stroke(); }
  if(emo==='shock'){ c.fillStyle='#7fe3ff'; c.beginPath(); c.moveTo(56,-44); c.quadraticCurveTo(66,-28,56,-22); c.quadraticCurveTo(46,-28,56,-44); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke(); }
  if(emo==='sad'){ drawTear(c,24,8+(t*14%16)); }
  if(emo==='smile'){ twinkle(c,-70,-70,6,'#ffd23f',0.8); twinkle(c,72,-52,5,'#fff3c0',0.7); }
  c.restore();
}

/* ===== 피피 : 앵무새 책사 ===== */
function ptPipi(c,emo,t){
  const ink=INK; c.lineJoin='round'; c.lineCap='round';
  const bob=Math.sin(t*2.6)*3; c.save(); c.translate(0,bob);
  // 몸통
  c.fillStyle='#2fc26a'; c.strokeStyle=ink; c.lineWidth=5; ell(c,0,94,62,66); c.fill(); c.stroke();
  c.fillStyle='#9be15d'; ell(c,0,106,40,44); c.fill();
  htClip(c,()=>ell(c,0,94,62,66),-62,28,124,132,'rgba(27,20,48,.28)',6,1.5);
  // 날개
  for(const sd of [-1,1]){ c.save(); c.scale(sd,1);
    c.fillStyle='#1fa688'; c.beginPath(); c.moveTo(56,68); c.quadraticCurveTo(102,82,106,126); c.quadraticCurveTo(82,130,58,110); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff5d8f'; c.beginPath(); c.moveTo(86,112); c.quadraticCurveTo(110,114,114,140); c.quadraticCurveTo(96,136,84,122); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(74,118); c.quadraticCurveTo(94,126,96,148); c.quadraticCurveTo(80,142,72,126); c.closePath(); c.fill(); c.stroke();
    c.restore(); }
  // 학자 스카프
  c.fillStyle='#27456b'; c.beginPath(); c.moveTo(-56,58); c.quadraticCurveTo(0,86,56,58); c.lineTo(66,82); c.quadraticCurveTo(0,112,-66,82); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd23f'; circle(c,0,88,10); c.fill(); c.stroke(); c.fillStyle='#17c7c0'; circle(c,0,88,4.4); c.fill();
  // 머리
  c.fillStyle='#2fc26a'; c.strokeStyle=ink; c.lineWidth=5; circle(c,0,-22,68); c.fill(); c.stroke();
  c.fillStyle='#fff3c6'; ell(c,0,-4,46,40); c.fill();
  // 볏
  const flr=emo==='angry'||emo==='shock'?1.25:(emo==='sad'?0.8:1);
  const cc=['#ff4b3e','#ffd23f','#17c7c0'];
  for(let i=0;i<3;i++){ c.save(); c.translate(-16+i*16,-84); c.rotate((i-1)*0.38+Math.sin(t*4+i)*0.06); c.scale(1,flr);
    c.fillStyle=cc[i]; c.beginPath(); c.moveTo(0,10); c.quadraticCurveTo(-15,-18,0,-48); c.quadraticCurveTo(15,-18,0,10); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=4.6; c.stroke(); c.restore(); }
  // 눈 (안경)
  for(const sd of [-1,1]){ const ex=sd*26, ey=-24;
    c.save();
    c.fillStyle='rgba(215,251,255,.5)'; circle(c,ex,ey,21); c.fill();
    c.fillStyle='#fffdf4'; c.strokeStyle=ink; c.lineWidth=2.6; ell(c,ex,ey,12,13); c.fill(); c.stroke();
    c.save(); ell(c,ex,ey,11,12); c.clip();
    let ir=emo==='shock'?5:(emo==='deter'?7:9);
    c.fillStyle='#16394f'; circle(c,ex+(emo==='smug'?sd*3:0),ey+(emo==='sad'?2:0),ir); c.fill(); c.fillStyle='#fff'; circle(c,ex-3,ey-4,3); c.fill();
    if(emo==='smile'){ c.fillStyle='#f6b47a'; c.fillRect(ex-12,ey-13,24,6); c.fillStyle=ink; c.fillRect(ex-12,ey-7,24,1.8); }
    if(emo==='angry'||emo==='deter'){ c.fillStyle='#2fc26a'; c.beginPath(); c.moveTo(ex-sd*13,ey-14); c.lineTo(ex+sd*13,ey-14); c.lineTo(ex+sd*13,ey-(emo==='angry'?0:3)); c.lineTo(ex-sd*13,ey-9); c.closePath(); c.fill(); }
    if(emo==='sad'){ c.fillStyle='#2fc26a'; c.beginPath(); c.moveTo(ex-sd*13,ey-14); c.lineTo(ex+sd*13,ey-14); c.lineTo(ex+sd*13,ey-8); c.lineTo(ex-sd*13,ey-2); c.closePath(); c.fill(); }
    c.restore();
    // 안경테
    c.strokeStyle='#ffd23f'; c.lineWidth=6; circle(c,ex,ey,21); c.stroke(); c.strokeStyle=ink; c.lineWidth=2.2; circle(c,ex,ey,24.4); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(ex-6,ey-8,12,Math.PI*1.05,Math.PI*1.55); c.lineTo(ex-2,ey-2); c.closePath(); c.fill();
    c.restore(); }
  c.strokeStyle='#ffd23f'; c.lineWidth=6; c.beginPath(); c.moveTo(-5,-24); c.lineTo(5,-24); c.stroke();
  // 부리
  const open=emo==='angry'?1:(emo==='shock'?0.9:(emo==='smile'?0.6:0));
  c.fillStyle='#ffb020'; c.strokeStyle=ink; c.lineWidth=4.6; c.lineJoin='round';
  c.beginPath(); c.moveTo(-18,14); c.quadraticCurveTo(0,2,18,14); c.quadraticCurveTo(10,34+open*4,0,44+open*6); c.quadraticCurveTo(-10,34,-18,14); c.closePath(); c.fill(); c.stroke();
  if(open>0){ c.fillStyle='#7a1f30'; ell(c,0,36+open*8,10,8*open); c.fill(); c.stroke(); }
  c.fillStyle='#e88a1a'; c.beginPath(); c.moveTo(-12,24+open*4); c.quadraticCurveTo(0,36+open*8,12,24+open*4); c.quadraticCurveTo(0,30+open*4,-12,24+open*4); c.fill(); c.stroke();
  // 감정 기호
  if(emo==='angry'){ c.strokeStyle='#ff4b3e'; c.lineWidth=5; c.beginPath(); c.moveTo(54,-72); c.lineTo(66,-60); c.moveTo(66,-72); c.lineTo(54,-60); c.stroke(); }
  if(emo==='shock'){ c.fillStyle='#7fe3ff'; c.beginPath(); c.moveTo(-62,-50); c.quadraticCurveTo(-52,-34,-62,-28); c.quadraticCurveTo(-72,-34,-62,-50); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke(); }
  if(emo==='sad'){ drawTear(c,-34,8+(t*14%14)); }
  if(emo==='smile'){ twinkle(c,66,-60,6,'#ffd23f',0.85); }
  c.restore();
}

/* ===== 로하 : 붉은 돛 해적 두목 ===== */
function ptLoha(c,emo,t){
  const ink=INK; c.lineJoin='round'; c.lineCap='round';
  const bob=Math.sin(t*2.0)*2.2; c.save(); c.translate(0,bob);
  // 머리카락 (뒤)
  c.fillStyle='#b3261f'; c.strokeStyle=ink; c.lineWidth=5;
  c.beginPath(); c.moveTo(-44,-50); c.quadraticCurveTo(-104,-24+Math.sin(t*3)*6,-112,74); c.quadraticCurveTo(-84,36,-64,84); c.quadraticCurveTo(-52,30,-40,-10); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(44,-50); c.quadraticCurveTo(106,-20+Math.sin(t*3+1)*6,118,66); c.quadraticCurveTo(88,34,64,86); c.quadraticCurveTo(52,28,40,-10); c.closePath(); c.fill(); c.stroke();
  // 코트
  c.fillStyle='#c2243c'; c.strokeStyle=ink; c.lineWidth=5;
  c.beginPath(); c.moveTo(-90,144); c.quadraticCurveTo(-76,72,-30,56); c.lineTo(30,56); c.quadraticCurveTo(76,72,90,144); c.closePath(); c.fill(); c.stroke();
  htClip(c,()=>{ c.beginPath(); c.moveTo(-90,144); c.quadraticCurveTo(-76,72,-30,56); c.lineTo(30,56); c.quadraticCurveTo(76,72,90,144); c.closePath(); },-90,56,180,90,'rgba(27,20,48,.32)',6,1.5);
  // 셔츠 + 크라바트
  c.fillStyle='#fff3d6'; c.beginPath(); c.moveTo(-30,58); c.lineTo(30,58); c.lineTo(0,124); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#27456b'; c.beginPath(); c.moveTo(-10,62); c.lineTo(10,62); c.lineTo(6,84); c.lineTo(14,104); c.lineTo(0,116); c.lineTo(-14,104); c.lineTo(-6,84); c.closePath(); c.fill(); c.stroke();
  // 금 에폴렛
  for(const sd of [-1,1]){ c.save(); c.scale(sd,1); c.fillStyle='#ffd23f'; c.strokeStyle=ink; c.lineWidth=4; ell(c,52,68,30,12); c.fill(); c.stroke();
    for(let i=0;i<5;i++){ rrect(c,44+i*7,74,5,16,2); c.fill(); c.stroke(); } c.restore(); }
  // 목
  c.fillStyle='#e39657'; rrect(c,-15,22,30,36,8); c.fill(); c.stroke();
  // 머리
  c.fillStyle='#f2a66b'; ell(c,0,-18,48,54); c.fill(); c.stroke();
  c.fillStyle='#d43a2f'; c.beginPath(); c.moveTo(-48,-40); c.quadraticCurveTo(-42,-80,2,-80); c.quadraticCurveTo(46,-80,50,-38); c.quadraticCurveTo(34,-56,20,-40); c.quadraticCurveTo(8,-62,-10,-44); c.quadraticCurveTo(-28,-58,-48,-40); c.closePath(); c.fill(); c.stroke();
  // 흉터
  c.strokeStyle='#b0563a'; c.lineWidth=4.5; c.beginPath(); c.moveTo(24,-4); c.lineTo(36,18); c.stroke(); c.strokeStyle='rgba(255,240,210,.7)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(25,-2); c.lineTo(34,16); c.stroke();
  // 귀걸이
  c.strokeStyle='#ffd23f'; c.lineWidth=5; circle(c,46,16,11); c.stroke(); c.strokeStyle=ink; c.lineWidth=1.8; circle(c,46,16,13.5); c.stroke();
  // 얼굴
  eyeSet(c,0,-14,21,13,13,emo,'#ffb020','#f2a66b');
  brows(c,0,-14,21,13,emo,'#8f1f1a',6);
  c.strokeStyle=ink; c.lineWidth=4.2; c.lineCap='round'; c.lineJoin='round';
  if(emo==='normal'){ c.beginPath(); c.moveTo(-9,24); c.lineTo(9,22); c.stroke(); }
  else if(emo==='smile'){ c.fillStyle='#7a1f30'; c.beginPath(); c.moveTo(-13,20); c.quadraticCurveTo(0,36,15,20); c.quadraticCurveTo(0,26,-13,20); c.fill(); c.stroke(); c.fillStyle='#fffdf4'; rrect(c,-9,21,18,3.6,2); c.fill(); }
  else if(emo==='angry'){ c.fillStyle='#7a1f30'; c.beginPath(); c.moveTo(-14,26); c.lineTo(14,24); c.quadraticCurveTo(0,42,-14,26); c.fill(); c.stroke(); c.fillStyle='#fffdf4'; rrect(c,-9,26,18,3.4,2); c.fill(); }
  else if(emo==='shock'){ c.fillStyle='#7a1f30'; ell(c,0,28,7,9); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.beginPath(); c.moveTo(-9,29); c.quadraticCurveTo(0,22,9,29); c.stroke(); }
  else if(emo==='deter'){ c.beginPath(); c.moveTo(-10,26); c.lineTo(10,24); c.stroke(); }
  else { c.beginPath(); c.moveTo(-10,25); c.quadraticCurveTo(4,28,16,16); c.stroke(); }
  // 삼각 해적 모자
  c.fillStyle='#2e2238'; c.strokeStyle=ink; c.lineWidth=5.5; c.lineJoin='round';
  c.beginPath(); c.moveTo(-102,-52); c.quadraticCurveTo(-56,-70,-26,-122); c.quadraticCurveTo(4,-86,102,-50); c.quadraticCurveTo(52,-48,0,-58); c.quadraticCurveTo(-52,-48,-102,-52); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#ffd23f'; c.lineWidth=4; c.beginPath(); c.moveTo(-92,-54); c.quadraticCurveTo(-24,-64,40,-66); c.quadraticCurveTo(70,-62,94,-52); c.stroke();
  c.fillStyle='#ff5d8f'; c.beginPath(); c.moveTo(34,-70); c.quadraticCurveTo(92,-118+Math.sin(t*3)*4,112,-84); c.quadraticCurveTo(78,-78,56,-62); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=4; c.stroke();
  c.fillStyle='#ffd23f'; circle(c,-4,-86,14); c.fill(); c.strokeStyle=ink; c.lineWidth=4; c.stroke();
  c.fillStyle='#ff5d8f'; starPath(c,-4,-86,9,5,0.46); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
  // 감정 기호
  if(emo==='angry'){ c.strokeStyle='#ff4b3e'; c.lineWidth=5; c.beginPath(); c.moveTo(56,-70); c.lineTo(68,-58); c.moveTo(68,-70); c.lineTo(56,-58); c.stroke(); }
  if(emo==='shock'){ c.fillStyle='#7fe3ff'; c.beginPath(); c.moveTo(-58,-52); c.quadraticCurveTo(-48,-36,-58,-30); c.quadraticCurveTo(-68,-36,-58,-52); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke(); }
  if(emo==='sad'){ drawTear(c,-26,6+(t*14%14)); }
  if(emo==='smug'){ twinkle(c,60,-48,5,'#ffd23f',0.8); }
  c.restore();
}

/* ===== 코라그 : 거대 게 수호신 ===== */
function ptKorag(c,emo,t){
  const ink=INK; c.lineJoin='round'; c.lineCap='round'; c.save(); c.translate(0,Math.sin(t*2)*2);
  // 집게발
  for(const sd of [-1,1]){
    const lift=emo==='angry'||emo==='deter'?-26:(emo==='sad'?18:0);
    c.save(); c.translate(sd*82,48+lift); c.rotate(sd*(emo==='angry'?-0.5:0.15+0.06*Math.sin(t*3+sd)));
    c.strokeStyle=ink; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-sd*30,10); c.lineTo(sd*6,-6); c.stroke();
    c.strokeStyle='#ff6b6b'; c.lineWidth=16; c.beginPath(); c.moveTo(-sd*30,10); c.lineTo(sd*6,-6); c.stroke();
    const op=emo==='smile'?0.55:(emo==='angry'?0.85:0.3+0.1*Math.sin(t*4+sd));
    for(const up of [-1,1]){ c.save(); c.translate(sd*8,-6); c.rotate(up*(0.35+op*0.6)); c.scale(sd,1);
      c.fillStyle=up<0?'#ff8181':'#ff6b6b'; c.beginPath(); c.moveTo(0,-15); c.quadraticCurveTo(44,-26,66,-4); c.quadraticCurveTo(38,-2,0,10); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=5.5; c.stroke(); c.restore(); }
    c.restore();
  }
  // 등딱지
  c.fillStyle='#ff6b6b'; c.strokeStyle=ink; c.lineWidth=6; ell(c,0,-6,96,76); c.fill(); c.stroke();
  htClip(c,()=>ell(c,0,-6,96,76),-96,-82,192,152,'rgba(27,20,48,.30)',7,1.7);
  c.fillStyle='#ffb199'; ell(c,0,10,62,42); c.fill();
  // 비취 껍질 돔
  c.fillStyle='#2fc26a'; c.beginPath(); c.ellipse(0,-52,72,34,0,Math.PI,TAU); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=5.5; c.stroke();
  c.fillStyle='#9be15d'; c.beginPath(); c.ellipse(-16,-64,34,12,-0.2,Math.PI,TAU); c.closePath(); c.fill();
  c.fillStyle='#ffd23f'; starPath(c,0,-52,17,5,0.46); c.fill(); c.strokeStyle=ink; c.lineWidth=3; c.stroke();
  c.fillStyle='#fff3d6'; circle(c,-42,-48,6); c.fill(); c.stroke(); circle(c,44,-50,5); c.fill(); c.stroke(); circle(c,26,-42,4); c.fill(); c.stroke();
  c.strokeStyle='#ff8fb0'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-58,-66); c.lineTo(-76,-92); c.moveTo(-70,-82); c.lineTo(-86,-80); c.moveTo(58,-66); c.lineTo(76,-92); c.moveTo(70,-82); c.lineTo(86,-80); c.stroke();
  // 눈자루
  for(const sd of [-1,1]){
    const st=emo==='sad'?10:(emo==='shock'?-8:0);
    c.strokeStyle=ink; c.lineWidth=17; c.beginPath(); c.moveTo(sd*30,-72); c.lineTo(sd*34,-108+st); c.stroke();
    c.strokeStyle='#ff8181'; c.lineWidth=9; c.beginPath(); c.moveTo(sd*30,-72); c.lineTo(sd*34,-108+st); c.stroke();
    c.fillStyle='#fffdf4'; c.strokeStyle=ink; c.lineWidth=4.6; circle(c,sd*36,-112+st,19); c.fill(); c.stroke();
    let pr=emo==='shock'?4.5:8;
    c.fillStyle=ink; circle(c,sd*36+(emo==='smug'?6:0),-111+st+(emo==='sad'?4:0),pr); c.fill();
    c.fillStyle='#fff'; circle(c,sd*36-5,-117+st,3); c.fill();
    if(emo==='angry'||emo==='deter'){ c.fillStyle='#ff8181'; c.beginPath(); c.moveTo(sd*36-19,-114+st); c.lineTo(sd*36+19,-114+st); c.lineTo(sd*36+19,-104+st+(emo==='angry'?6:2)); c.lineTo(sd*36-19,-104+st+6); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=3.4; c.stroke(); }
    if(emo==='smug'){ c.fillStyle='#ff8181'; c.beginPath(); c.moveTo(sd*36-19,-130+st); c.lineTo(sd*36+19,-130+st); c.lineTo(sd*36+19,-108+st); c.lineTo(sd*36-19,-108+st); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=3.4; c.stroke(); }
    if(emo==='sad'){ c.fillStyle='#ff8181'; c.beginPath(); c.moveTo(sd*36-19,-128+st); c.lineTo(sd*36+19,-128+st); c.lineTo(sd*36+19,-112+st-sd*4); c.lineTo(sd*36-19,-112+st+sd*4); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=3.4; c.stroke(); }
  }
  // 입
  const mo=emo==='angry'||emo==='shock'?1:(emo==='smile'?0.8:0.35);
  c.fillStyle='#2b1430'; ell(c,0,16,20,7+mo*5); c.fill(); c.strokeStyle=ink; c.lineWidth=3.6; c.stroke();
  c.fillStyle='#fff3d6'; rrect(c,-12,10,6,8+mo*4,2); c.fill(); c.stroke(); rrect(c,6,10,6,8+mo*4,2); c.fill(); c.stroke();
  // 감정 기호
  if(emo==='angry'){ for(const p of [[62,40,5],[78,28,4],[70,52,3.4]]){ c.fillStyle='#7fe3ff'; circle(c,p[0],p[1]+Math.sin(t*4+p[0])*3,p[2]); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke(); } }
  if(emo==='smile'){ twinkle(c,-78,-76,6,'#ffd23f',0.85); }
  if(emo==='sad'){ drawTear(c,-52,-20+(t*14%12)); }
  if(emo==='shock'){ c.fillStyle='#7fe3ff'; c.beginPath(); c.moveTo(-70,-40); c.quadraticCurveTo(-60,-24,-70,-18); c.quadraticCurveTo(-80,-24,-70,-40); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke(); }
  c.restore();
}

/* ===== 이그나 : 화산 군주 ===== */
function ptIgna(c,emo,t){
  const ink=INK; c.lineJoin='round'; c.lineCap='round'; c.save(); c.translate(0,Math.sin(t*1.8)*2);
  drawGlow(c,0,-20,120,'#ff5a36',0.25+0.08*Math.sin(t*6));
  // 화염 갈기
  for(let i=0;i<9;i++){ const a=-Math.PI*1.05+i*(Math.PI*1.1/8); const bx=Math.cos(a)*40, by=-30+Math.sin(a)*30;
    const len=52+Math.sin(t*7+i*1.9)*12, tx=bx+Math.cos(a)*len, ty=by+Math.sin(a)*len*0.85-10;
    c.fillStyle=i%2?'#ff9a3c':'#ff5a36'; c.beginPath(); c.moveTo(bx-13,by+12); c.quadraticCurveTo((bx+tx)/2-8,(by+ty)/2,tx,ty); c.quadraticCurveTo((bx+tx)/2+10,(by+ty)/2+8,bx+13,by+12); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=4; c.stroke(); }
  // 어깨 바위
  for(const sd of [-1,1]){ c.save(); c.scale(sd,1);
    c.fillStyle='#2c1b40'; ell(c,66,86,40,34); c.fill(); c.strokeStyle=ink; c.lineWidth=5; c.stroke();
    c.strokeStyle='#ff9a3c'; c.lineWidth=4; c.beginPath(); c.moveTo(48,72); c.lineTo(62,84); c.lineTo(54,98); c.lineTo(70,106); c.stroke();
    drawGlow(c,60,86,36,'#ff7a2e',0.35); c.restore(); }
  // 몸통
  c.fillStyle='#2c1b40'; c.strokeStyle=ink; c.lineWidth=5.5; c.beginPath(); c.moveTo(-58,150); c.lineTo(-46,70); c.lineTo(0,54); c.lineTo(46,70); c.lineTo(58,150); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#3d2856'; c.beginPath(); c.moveTo(-24,66); c.lineTo(18,62); c.lineTo(8,122); c.lineTo(-30,114); c.closePath(); c.fill();
  c.strokeStyle='#ff9a3c'; c.lineWidth=4.5; c.beginPath(); c.moveTo(-38,92); c.lineTo(-18,104); c.lineTo(-30,126); c.moveTo(34,80); c.lineTo(16,98); c.lineTo(30,120); c.stroke();
  drawGlow(c,0,96,54,'#ff9a3c',0.32);
  c.fillStyle='#33204c'; rrect(c,-16,32,32,32,8); c.fill(); c.stroke();
  // 머리
  c.fillStyle='#33204c'; c.beginPath(); c.moveTo(-46,-42); c.lineTo(-44,-74); c.lineTo(-16,-92); c.lineTo(0,-80); c.lineTo(16,-92); c.lineTo(44,-74); c.lineTo(46,-42); c.lineTo(30,-14); c.lineTo(0,-6); c.lineTo(-30,-14); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=5.5; c.stroke();
  c.fillStyle='#462c62'; c.beginPath(); c.moveTo(-30,-70); c.lineTo(0,-86); c.lineTo(6,-40); c.lineTo(-20,-36); c.closePath(); c.fill();
  c.strokeStyle='#ff9a3c'; c.lineWidth=3.6; c.beginPath(); c.moveTo(-34,-50); c.lineTo(-22,-42); c.lineTo(-32,-32); c.moveTo(34,-52); c.lineTo(24,-44); c.lineTo(32,-32); c.moveTo(0,-40); c.lineTo(0,-20); c.stroke();
  // 눈
  const dim=emo==='sad'?0.5:1;
  for(const sd of [-1,1]){
    drawGlow(c,sd*20,-46,22*dim,'#ffd23f',0.8*dim+0.15);
    c.fillStyle=emo==='sad'?'#d9a02e':'#ffd23f'; c.strokeStyle=ink; c.lineWidth=3.4;
    c.beginPath(); c.moveTo(sd*34,-52); c.lineTo(sd*8,-46); c.lineTo(sd*32,-40); c.closePath(); c.fill(); c.stroke();
    if(emo==='angry'||emo==='deter'){ c.fillStyle='#2c1b40'; c.beginPath(); c.moveTo(sd*38,-62); c.lineTo(sd*4,-52); c.lineTo(sd*4,-58); c.lineTo(sd*38,-68); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=3; c.stroke(); }
    if(emo==='sad'){ c.fillStyle='#2c1b40'; c.beginPath(); c.moveTo(sd*38,-58); c.lineTo(sd*4,-60); c.lineTo(sd*4,-66); c.lineTo(sd*38,-64); c.closePath(); c.fill(); c.stroke(); }
  }
  // 입
  c.strokeStyle=ink; c.lineWidth=4.4; c.lineCap='round'; c.lineJoin='round';
  if(emo==='angry'||emo==='shock'){ c.fillStyle='#ff5a36'; c.beginPath(); c.moveTo(-18,-22); c.lineTo(18,-22); c.quadraticCurveTo(0,-2,-18,-22); c.fill(); c.stroke(); c.fillStyle='#ffd23f'; ell(c,0,-15,8,5); c.fill(); }
  else if(emo==='smile'){ c.beginPath(); c.moveTo(-16,-20); c.quadraticCurveTo(0,-8,18,-22); c.stroke(); c.strokeStyle='#ff9a3c'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-16,-20); c.quadraticCurveTo(0,-8,18,-22); c.stroke(); }
  else if(emo==='smug'){ c.beginPath(); c.moveTo(-14,-18); c.quadraticCurveTo(2,-14,18,-24); c.stroke(); }
  else if(emo==='sad'){ c.beginPath(); c.moveTo(-14,-16); c.quadraticCurveTo(0,-24,14,-16); c.stroke(); }
  else if(emo==='deter'){ c.beginPath(); c.moveTo(-14,-18); c.lineTo(14,-18); c.stroke(); }
  else { c.beginPath(); c.moveTo(-12,-18); c.lineTo(12,-18); c.stroke(); }
  // 흑요석 뿔 왕관
  const horns=[[-40,-84,-52,-118],[-20,-92,-26,-134],[0,-88,0,-146],[20,-92,26,-134],[40,-84,52,-118]];
  for(const h of horns){ c.fillStyle='#1c1030'; c.strokeStyle=ink; c.lineWidth=4.6; c.beginPath(); c.moveTo(h[0]-10,h[1]+8); c.lineTo(h[2],h[3]); c.lineTo(h[0]+10,h[1]+8); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ff9a3c'; circle(c,h[2],h[3]+2,4); c.fill(); }
  // 불티
  for(let i=0;i<6;i++){ const ex=Math.sin(t*1.3+i*2.1)*84, ey=-80+((i*37+t*40)%160); c.fillStyle='rgba(255,210,63,.85)'; circle(c,ex,ey,2.2); c.fill(); }
  if(emo==='angry'){ c.strokeStyle='#ff4b3e'; c.lineWidth=5; c.beginPath(); c.moveTo(58,-66); c.lineTo(70,-54); c.moveTo(70,-66); c.lineTo(58,-54); c.stroke(); }
  if(emo==='smile'){ twinkle(c,-72,-64,6,'#ffd23f',0.8); }
  c.restore();
}

/* ===== 아르카 : 선왕의 기억 ===== */
function ptArka(c,emo,t){
  const ink=INK; c.lineJoin='round'; c.lineCap='round'; c.save(); c.translate(0,Math.sin(t*2)*2);
  drawGlow(c,0,10,140,'#ffd23f',0.18+0.05*Math.sin(t*2.4));
  // 망토
  c.fillStyle='#fff3d6'; c.strokeStyle=ink; c.lineWidth=5; c.beginPath(); c.moveTo(-90,148); c.quadraticCurveTo(-74,74,-32,60); c.lineTo(32,60); c.quadraticCurveTo(74,74,90,148); c.closePath(); c.fill(); c.stroke();
  htClip(c,()=>{ c.beginPath(); c.moveTo(-90,148); c.quadraticCurveTo(-74,74,-32,60); c.lineTo(32,60); c.quadraticCurveTo(74,74,90,148); c.closePath(); },-90,60,180,90,'rgba(23,199,192,.25)',6,1.5);
  c.fillStyle='#17c7c0'; c.beginPath(); c.moveTo(-10,62); c.lineTo(10,62); c.lineTo(0,130); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fffdf4'; for(const fx of [-34,-20,-6,8,22,34]){ circle(c,fx,66+Math.abs(fx)*0.08,13); c.fill(); c.stroke(); }
  // 목
  c.fillStyle='#f2c59a'; rrect(c,-14,24,28,34,8); c.fill(); c.stroke();
  // 뒤 머리
  c.fillStyle='#e8dfc8'; c.strokeStyle=ink; c.lineWidth=5; c.beginPath(); c.arc(0,-30,64,Math.PI*0.95,Math.PI*2.05); c.quadraticCurveTo(68,14,52,28); c.lineTo(-52,28); c.quadraticCurveTo(-68,14,-64,-30); c.closePath(); c.fill(); c.stroke();
  // 얼굴
  c.fillStyle='#f2c59a'; ell(c,0,-14,50,50); c.fill(); c.stroke();
  eyeSet(c,0,-14,20,11,13,emo,'#17a8b8','#f2c59a');
  brows(c,0,-14,20,11,emo,'#c9bfa4',6);
  // 콧수염 · 수염
  c.fillStyle='#f4ecd6'; c.strokeStyle=ink; c.lineWidth=4;
  c.beginPath(); c.moveTo(-28,18); c.quadraticCurveTo(0,6,28,18); c.quadraticCurveTo(18,26,0,18); c.quadraticCurveTo(-18,26,-28,18); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-34,26); c.quadraticCurveTo(-30,88,0,104); c.quadraticCurveTo(30,88,34,26); c.quadraticCurveTo(14,46,0,42); c.quadraticCurveTo(-14,46,-34,26); c.closePath(); c.fill(); c.stroke();
  // 입
  c.strokeStyle=ink; c.lineWidth=3.4; if(emo==='smile'||emo==='angry'){ c.fillStyle='#7a1f30'; ell(c,0,36,9,6); c.fill(); c.stroke(); }
  else if(emo==='shock'){ c.fillStyle='#7a1f30'; ell(c,0,36,6,8); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.beginPath(); c.moveTo(-7,38); c.quadraticCurveTo(0,33,7,38); c.stroke(); }
  else { c.beginPath(); c.moveTo(-8,36); c.lineTo(8,36); c.stroke(); }
  // 완성된 산호 왕관
  c.fillStyle='#ffd23f'; c.strokeStyle=ink; c.lineWidth=5; c.beginPath(); c.moveTo(-40,-72); c.lineTo(-44,-108); c.lineTo(-20,-92); c.lineTo(0,-122); c.lineTo(20,-92); c.lineTo(44,-108); c.lineTo(40,-72); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#ff5d8f'; c.lineWidth=6; c.beginPath(); c.moveTo(-42,-104); c.lineTo(-56,-126); c.moveTo(-50,-116); c.lineTo(-64,-114); c.moveTo(42,-104); c.lineTo(56,-126); c.moveTo(50,-116); c.lineTo(64,-114); c.stroke();
  drawGlow(c,0,-96,22,'#17c7c0',0.7); c.fillStyle='#17c7c0'; circle(c,0,-96,8); c.fill(); c.strokeStyle=ink; c.lineWidth=3; c.stroke();
  c.fillStyle='#ff5d8f'; circle(c,-22,-84,5.5); c.fill(); c.stroke(); c.fillStyle='#ffd23f'; circle(c,22,-84,5.5); c.fill(); c.stroke();
  // 별가루
  for(let i=0;i<5;i++){ twinkle(c,Math.sin(i*2.2)*84,Math.cos(i*1.7)*66,4.5,'#ffd23f',0.5+0.4*Math.abs(Math.sin(t*1.8+i))); }
  if(emo==='sad'){ drawTear(c,-24,2+(t*14%14)); }
  c.restore();
}

const P_FN={kaiwa:ptKaiwa,pipi:ptPipi,loha:ptLoha,korag:ptKorag,igna:ptIgna,arka:ptArka};
const P_COL={kaiwa:'#ffd23f',pipi:'#2fc26a',loha:'#ff4b3e',korag:'#ff7a8a',igna:'#ff7a2e',arka:'#ffe6a0'};
const P_SC={kaiwa:1,pipi:1,loha:1,korag:0.9,igna:1,arka:1};
function drawPortrait(c,who,emo,cx,cy,s,t){
  s=(s||1)*(P_SC[who]||1); const col=P_COL[who]||'#ffd23f';
  c.save(); c.translate(cx,cy); c.scale(s,s);
  // 회전 광선
  c.save(); c.rotate(t*0.12); for(let i=0;i<12;i++){ c.save(); c.rotate(i*TAU/12); c.fillStyle=i%2?hexA(col,0.20):'rgba(255,255,255,.10)'; c.beginPath(); c.moveTo(0,0); c.lineTo(-26,-184); c.lineTo(26,-184); c.closePath(); c.fill(); c.restore(); } c.restore();
  // 원판
  const g=c.createRadialGradient(-30,-40,20,0,0,128); g.addColorStop(0,hexA(col,0.95)); g.addColorStop(0.55,hexA(col,0.55)); g.addColorStop(1,'rgba(16,12,40,.94)'); c.fillStyle=g; circle(c,0,0,118); c.fill();
  c.save(); circle(c,0,0,118); c.clip(); ht(c,-118,-118,236,236,'rgba(20,12,44,.34)',7,1.6); c.restore();
  c.strokeStyle='#ffd23f'; c.lineWidth=4.5; circle(c,0,0,118); c.stroke();
  c.strokeStyle=hexA('#ffd23f',0.45); c.lineWidth=2; circle(c,0,0,130); c.stroke();
  // 캐릭터
  c.save();
  if(emo==='shock') c.translate(0,-6);
  P_FN[who](c,emo,t);
  c.restore();
  c.restore();
}


/* ---------- 모듈 공개 API ---------- */
const PORTRAITS=['kaiwa','pipi','loha','korag','igna','arka'];
const EMOTIONS=['normal','smile','angry','shock','sad','deter','smug'];
const EMOTION_NAMES={normal:'보통',smile:'미소',angry:'격노',shock:'경악',sad:'슬픔',deter:'결의',smug:'여유'};
const CHARACTER_INFO={
 kaiwa:{name:'카이와',role:'산호 왕국의 어린 왕',color:'#ffd23f'},
 pipi:{name:'피피',role:'앵무새 책사',color:'#2fc26a'},
 loha:{name:'로하',role:'붉은 돛의 선장',color:'#ff4b3e'},
 korag:{name:'코라그',role:'거대 게 수호신',color:'#ff7a8a'},
 igna:{name:'이그나',role:'화산 왕궁의 군주',color:'#ff9a3c'},
 arka:{name:'아르카',role:'선왕의 기억',color:'#ffe6a0'}
};
const ISLE_INFO=[
 {key:'beach',chap:'1장',name:'코코 해변',boss:'loha',bossName:'붉은 돛 로하',color:'#17a8c8'},
 {key:'jungle',chap:'2장',name:'산호 정글',boss:'korag',bossName:'거대 게 수호신 코라그',color:'#0f9a6a'},
 {key:'volcano',chap:'3장',name:'화산 왕궁',boss:'igna',bossName:'화산 군주 이그나',color:'#b0302c'}
];
const STORY_BG_KEYS=['prologue','beach','jungle','volcano','ending','true'];
const STORY_BG_INFO={
 prologue:{name:'프롤로그 · 부서진 왕관과 세 조각',color:'#1f3268'},
 beach:{name:'1장 · 코코 해변 — 붉은 돛의 그림자',color:'#17a8c8'},
 jungle:{name:'2장 · 산호 정글 — 비취빛 미로',color:'#0f8a66'},
 volcano:{name:'3장 · 화산 왕궁 — 잊혀진 조약',color:'#8c2338'},
 ending:{name:'엔딩 · 잃어버린 항로',color:'#c96a5a'},
 true:{name:'진엔딩 · 산호 왕관의 맹세',color:'#243a7a'}
};
function buildIsle(isle){ isle=clamp(isle|0,0,2); ensureIsle(isle); return {far:BG.far[isle], main:BG.main[isle]}; }
function buildStory(bg){ return buildStoryBg(bg); }
function buildPaper(){ ensurePaper(); return paperCv; }
window.IsleKingArt={
 version:'v2.0 ULTRA', id:'034-isle-king-sprites-v2', W:390, H:800,
 palette:PAL_DEFAULT,
 helpers:{hexA,clamp,lerp,dd,rnd,ri,pick,ease,easeOut,ht,htPat,drawGlow,glowSprite,twinkle,drawCloud,starPath,popText,drawTear,eyeSet,brows},
 GameSprites, FX,
 PORTRAITS, EMOTIONS, EMOTION_NAMES, CHARACTER_INFO,
 drawPortrait,
 ISLE_INFO, buildIsle, drawIsleLive, ensureIsle,
 STORY_BG_KEYS, STORY_BG_INFO, buildStory, buildStoryBg, drawStoryLive, buildPaper,
 fxReset(){ FX.reset(); }
};
window.IsleKingSpritesV2=window.IsleKingArt;
})();
