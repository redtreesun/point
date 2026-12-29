/* POINT STUDIO — 071 별의 수호자 ULTRA v4 · 스프라이트 코드 (v4 게임에서 추출)
   사용: <script src="071-star-guardian-sprites.js"></script>
   → window.GameSprites.{bg,cardFace,constellation,unit,enemy,altar,aura}
   별자리 카드 12종 데이터는 window.POINT_CARDS_071 로 함께 제공됩니다. */
(function(){
'use strict';
var W=390,H=800;
var PAL=['#05061a','#c77dff','#e0aaff','#5a189a','#48cae4'];
function rnd(a,b){ return a+Math.random()*(b-a); }
function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
function drawStar(c,x,y,r,rot){
  c.beginPath();
  for(var i=0;i<10;i++){ var a=rot+i*Math.PI/5-Math.PI/2, rr=i%2?r*.45:r;
    var px=x+Math.cos(a)*rr, py=y+Math.sin(a)*rr; if(i===0)c.moveTo(px,py); else c.lineTo(px,py); }
  c.closePath(); c.fill();
}
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
var CARDS=[
 {id:'aries', nm:'양자리', ic:'♈', rr:'R',  el:'불', cost:2, atk:15, rate:.85, col:'#ff8fa3', skill:'돌진 폭발', desc:'공격 시 작은 폭발로 주변까지 태운다', pts:[[.15,.7],[.4,.45],[.62,.55],[.85,.3]]},
 {id:'taurus',nm:'황소자리',ic:'♉', rr:'R',  el:'흙', cost:3, atk:26, rate:1.45,col:'#ffd166', skill:'대지 충격', desc:'느리지만 무거운 일격, 맞은 적을 밀어낸다', pts:[[.1,.25],[.35,.5],[.55,.45],[.75,.65],[.9,.4]]},
 {id:'gemini',nm:'쌍둥이자리',ic:'♊',rr:'R', el:'바람',cost:2, atk:10, rate:.5, col:'#8fe3ff', skill:'쌍둥이 쌍발', desc:'별탄을 두 발씩 빠르게 쏜다', pts:[[.3,.15],[.3,.55],[.3,.85],[.7,.15],[.7,.55],[.7,.85]]},
 {id:'cancer',nm:'게자리', ic:'♋', rr:'R',  el:'물', cost:2, atk:11, rate:1.1, col:'#7bf1d3', skill:'별빛 방패', desc:'주기적으로 제단에 보호막을 씌운다', pts:[[.5,.2],[.45,.5],[.2,.8],[.8,.75]]},
 {id:'leo',   nm:'사자자리',ic:'♌', rr:'SR', el:'불', cost:4, atk:32, rate:1.3, col:'#ffb703', skill:'왕의 포효', desc:'스킬: 레인 전체에 광역 피해', pts:[[.2,.3],[.45,.15],[.6,.4],[.55,.65],[.85,.8]]},
 {id:'virgo', nm:'처녀자리',ic:'♍', rr:'SR', el:'흙', cost:3, atk:13, rate:1.0, col:'#b7f0ad', skill:'치유의 빛', desc:'스킬: 제단 체력을 회복한다', pts:[[.15,.2],[.4,.35],[.55,.6],[.8,.55],[.9,.85]]},
 {id:'libra', nm:'천칭자리',ic:'♎', rr:'SR', el:'바람',cost:3, atk:20, rate:1.0, col:'#e0aaff', skill:'균형의 심판', desc:'체력이 가장 낮은 적을 처형하듯 노린다', pts:[[.15,.6],[.4,.35],[.6,.35],[.85,.6],[.5,.8]]},
 {id:'scorpio',nm:'전갈자리',ic:'♏',rr:'SR', el:'물', cost:3, atk:17, rate:.8,  col:'#c77dff', skill:'맹독 침', desc:'맞은 적에게 지속 독 피해를 남긴다', pts:[[.1,.3],[.3,.45],[.5,.5],[.7,.4],[.88,.6],[.8,.85]]},
 {id:'sagittarius',nm:'사수자리',ic:'♐',rr:'SSR',el:'불',cost:5,atk:58, rate:1.6, col:'#ff6b35', skill:'천궁의 화살', desc:'가장 강한 적을 관통 저격한다', pts:[[.1,.85],[.4,.55],[.65,.6],[.9,.2],[.6,.25]]},
 {id:'capricorn',nm:'염소자리',ic:'♑',rr:'SSR',el:'흙',cost:5, atk:42, rate:1.2, col:'#f4d58d', skill:'산맥 관통', desc:'레인 일직선의 모든 적을 꿰뚫는다', pts:[[.15,.35],[.45,.6],[.75,.45],[.6,.85],[.3,.8]]},
 {id:'aquarius',nm:'물병자리',ic:'♒',rr:'SSR',el:'물',cost:4, atk:22, rate:1.0, col:'#48cae4', skill:'은하수 범람', desc:'스킬: 모든 적을 크게 둔화시킨다', pts:[[.1,.3],[.35,.5],[.55,.3],[.8,.5],[.35,.8],[.65,.8]]},
 {id:'pisces', nm:'물고기자리',ic:'♓',rr:'SSR',el:'물',cost:4, atk:20, rate:.9,  col:'#90f1ef', skill:'꿈의 물결', desc:'스킬: 마나를 채우고 제단을 조금 회복', pts:[[.15,.2],[.4,.45],[.55,.65],[.85,.85],[.85,.3]]}
];
function cardById(id){ for(var i=0;i<CARDS.length;i++) if(CARDS[i].id===id) return CARDS[i]; return CARDS[0]; }
window.POINT_CARDS_071=CARDS;
var STARS=[]; for(var si=0;si<150;si++) STARS.push({x:Math.random()*W,y:Math.random()*H,r:rnd(.6,2.1),p:rnd(0,6.28),d:rnd(.2,1)});
var GameSprites=(function(){
  function aura(c,x,y,r,col,a){ var g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col); g.addColorStop(1,'rgba(0,0,0,0)');
    c.save(); c.globalAlpha=a==null?1:a; c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); c.restore(); }
  function bg(c,t,stage){
    var g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#0a0624'); g.addColorStop(.5,PAL[0]); g.addColorStop(1,'#12082e');
    c.fillStyle=g; c.fillRect(0,0,W,H);
    aura(c,W*.28,150+Math.sin(t*.4)*26,230,PAL[4],.34);
    aura(c,W*.76,330+Math.cos(t*.33)*34,260,PAL[3],.5);
    aura(c,W*.5,640+Math.sin(t*.27)*20,220,PAL[1],.18);
    /* 오로라 리본 3겹 */
    for(var rib=0;rib<3;rib++){
      c.beginPath();
      for(var x=0;x<=W;x+=10){
        var y=86+rib*34+Math.sin(x*.016+t*(.7+rib*.22)+rib*2)*26+Math.sin(x*.005-t*.4)*14;
        if(x===0)c.moveTo(x,y); else c.lineTo(x,y);
      }
      for(var x2=W;x2>=0;x2-=10){
        var y2=150+rib*34+Math.sin(x2*.016+t*(.7+rib*.22)+rib*2)*26+Math.sin(x2*.005-t*.4)*14;
        c.lineTo(x2,y2);
      }
      c.closePath();
      var rg=c.createLinearGradient(0,50,0,230);
      var cols=['rgba(72,202,228,','rgba(123,241,211,','rgba(199,125,255,'];
      rg.addColorStop(0,cols[rib]+'0.20)'); rg.addColorStop(1,cols[rib]+'0)');
      c.fillStyle=rg; c.fill();
    }
    for(var i=0;i<STARS.length;i++){ var s=STARS[i];
      c.globalAlpha=.25+.65*Math.abs(Math.sin(t*1.4*s.d+s.p));
      c.fillStyle='#fff'; c.beginPath(); c.arc(s.x,(s.y+t*4*s.d)%H,s.r,0,6.283); c.fill(); }
    c.globalAlpha=1;
    /* 은하수 띠 */
    c.save(); c.translate(W*.5,H*.42); c.rotate(-.5);
    var mg=c.createLinearGradient(-W,0,W,0);
    mg.addColorStop(0,'rgba(224,170,255,0)'); mg.addColorStop(.5,'rgba(224,170,255,.07)'); mg.addColorStop(1,'rgba(224,170,255,0)');
    c.fillStyle=mg; c.fillRect(-W,-46,W*2,92); c.restore();
  }
  function constellation(c,card,x,y,w,h,alpha){
    c.save(); c.globalAlpha=alpha==null?.95:alpha;
    c.strokeStyle=card.col; c.lineWidth=1.4; c.beginPath();
    card.pts.forEach(function(p,i){ var px=x+p[0]*w, py=y+p[1]*h; if(i===0)c.moveTo(px,py); else c.lineTo(px,py); });
    c.stroke();
    card.pts.forEach(function(p){ var px=x+p[0]*w, py=y+p[1]*h;
      c.fillStyle='#fff'; c.beginPath(); c.arc(px,py,2.4,0,6.283); c.fill();
      c.fillStyle=card.col; c.beginPath(); c.arc(px,py,4.6,0,6.283); c.globalAlpha*=.35; c.fill(); c.globalAlpha=alpha==null?.95:alpha; });
    c.restore();
  }
  function cardFace(c,card,x,y,w,h,opt){
    opt=opt||{};
    var g=c.createLinearGradient(x,y,x,y+h);
    g.addColorStop(0,'#2c1658'); g.addColorStop(1,'#10062a');
    rr(c,x,y,w,h,10); c.fillStyle=g; c.fill();
    var bc=card.rr==='SSR'?'#ffd166':card.rr==='SR'?'#c77dff':'#8ecae6';
    c.strokeStyle=opt.sel?'#fff':bc; c.lineWidth=opt.sel?3:2; rr(c,x,y,w,h,10); c.stroke();
    if(card.rr!=='R'){ c.save(); c.globalAlpha=.16+.1*Math.sin((opt.t||0)*3);
      var hg=c.createLinearGradient(x,y,x+w,y+h); hg.addColorStop(0,'rgba(255,255,255,0)');
      hg.addColorStop(.5,'rgba(255,255,255,.8)'); hg.addColorStop(1,'rgba(255,255,255,0)');
      rr(c,x,y,w,h,10); c.fillStyle=hg; c.fill(); c.restore(); }
    constellation(c,card,x+7,y+16,w-14,h*.42,.9);
    c.textAlign='center'; c.fillStyle='#fff';
    c.font='900 '+Math.max(11,w*.15)+'px sans-serif';
    c.fillText(card.ic+' '+card.nm,x+w/2,y+h*.68);
    c.font='800 '+Math.max(9,w*.115)+'px sans-serif'; c.fillStyle=bc;
    c.fillText(card.rr+' · '+card.el+' · ⚔'+card.atk,x+w/2,y+h*.82);
    /* 마나 코스트 보석 */
    c.fillStyle='#48cae4'; c.beginPath(); c.arc(x+13,y+13,10,0,6.283); c.fill();
    c.fillStyle='#04263b'; c.font='900 12px sans-serif'; c.fillText(card.cost,x+13,y+17);
    if(opt.rank){ c.fillStyle='#ffd166'; c.font='13px sans-serif';
      var st=''; for(var i=0;i<opt.rank;i++) st+='★';
      c.fillText(st,x+w/2,y+h-5); }
    if(opt.dim){ c.fillStyle='rgba(4,2,16,.62)'; rr(c,x,y,w,h,10); c.fill(); }
  }
  function unit(c,u,t){
    var card=u.card, bob=Math.sin(t*2.4+u.seed)*3;
    aura(c,u.x,u.y+bob,44,card.col,.4);
    /* 마법진 */
    c.save(); c.translate(u.x,u.y+34); c.scale(1,.32); c.rotate(t*.8);
    c.strokeStyle=card.col; c.globalAlpha=.75; c.lineWidth=2;
    c.beginPath(); c.arc(0,0,34,0,6.283); c.stroke();
    c.beginPath(); for(var i=0;i<6;i++){ var a=i/6*6.283; var px=Math.cos(a)*34,py=Math.sin(a)*34;
      if(i===0)c.moveTo(px,py); else c.lineTo(px,py); } c.closePath(); c.stroke();
    c.restore(); c.globalAlpha=1;
    var sc=u.pop>0?1+u.pop*.35:1;
    c.save(); c.translate(u.x,u.y+bob); c.scale(sc,sc);
    cardFace(c,card,-37,-46,74,92,{rank:u.rank,t:t});
    c.restore();
    /* 스킬 게이지 */
    c.fillStyle='rgba(255,255,255,.18)'; rr(c,u.x-34,u.y+48,68,5,3); c.fill();
    c.fillStyle='#ffd166'; rr(c,u.x-34,u.y+48,68*clamp(u.skillP,0,1),5,3); c.fill();
    if(u.sealed>0){ c.font='22px sans-serif'; c.textAlign='center'; c.fillText('🔒',u.x,u.y-52); }
  }
  function enemy(c,e,t){
    var wob=Math.sin(t*5+e.seed)*3;
    c.save(); c.translate(e.x+wob*.4,e.y);
    if(e.kind==='boss'){
      aura(c,0,0,e.r*2.4,'#7b2cbf',.55);
      c.rotate(Math.sin(t*.8)*.08);
      c.fillStyle='#1b0b38'; c.strokeStyle='#c77dff'; c.lineWidth=3;
      c.beginPath(); for(var i=0;i<9;i++){ var a=i/9*6.283+t*.35, rad=e.r*(i%2?.78:1.05);
        var px=Math.cos(a)*rad, py=Math.sin(a)*rad; if(i===0)c.moveTo(px,py); else c.lineTo(px,py); }
      c.closePath(); c.fill(); c.stroke();
      /* 코어 */
      var pulse=e.charge>0?(1+Math.sin(t*22)*.25):1;
      aura(c,0,0,34*pulse,e.charge>0?'#ffd166':'#ff5a6e',.9);
      c.fillStyle=e.charge>0?'#ffd166':'#ff5a6e';
      drawStar(c,0,0,17*pulse,t*2);
      c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,5,0,6.283); c.fill();
      if(e.shield>0){ c.strokeStyle='rgba(142,202,230,.9)'; c.lineWidth=3;
        c.beginPath(); c.arc(0,0,e.r+13,t*1.6,t*1.6+4.4); c.stroke();
        c.beginPath(); c.arc(0,0,e.r+13,t*1.6+3.4,t*1.6+7.8); c.stroke(); }
    } else {
      var cols={shard:'#3a1c71',comet:'#5a189a',armor:'#241243',thief:'#123a4d'};
      aura(c,0,0,e.r*1.9,'#7b2cbf',.4);
      c.fillStyle=cols[e.kind]||cols.shard; c.strokeStyle=e.flash>0?'#fff':'#9d6bff'; c.lineWidth=2;
      c.beginPath(); var n=e.kind==='comet'?5:7;
      for(var j=0;j<n;j++){ var a2=j/n*6.283+t*(e.kind==='comet'?2.4:.7)+e.seed, rad2=e.r*(j%2?.72:1.05);
        var px2=Math.cos(a2)*rad2, py2=Math.sin(a2)*rad2; if(j===0)c.moveTo(px2,py2); else c.lineTo(px2,py2); }
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#ff5a6e'; c.beginPath(); c.arc(-e.r*.3,-2,3,0,6.283); c.arc(e.r*.3,-2,3,0,6.283); c.fill();
      if(e.kind==='armor'){ c.strokeStyle='#8ecae6'; c.lineWidth=3;
        c.beginPath(); c.arc(0,0,e.r+6,-.6,2.2); c.stroke(); }
      if(e.kind==='thief'){ c.font='15px sans-serif'; c.textAlign='center'; c.fillText('💨',0,-e.r-6); }
      if(e.poison>0){ c.fillStyle='rgba(123,241,211,.8)'; c.beginPath(); c.arc(e.r*.6,-e.r*.6,4,0,6.283); c.fill(); }
    }
    c.restore();
    /* HP 바 */
    var bw=e.kind==='boss'?130:e.r*2;
    c.fillStyle='rgba(0,0,0,.55)'; rr(c,e.x-bw/2,e.y-e.r-16,bw,6,3); c.fill();
    c.fillStyle=e.kind==='boss'?'#ff5a6e':'#c77dff';
    rr(c,e.x-bw/2,e.y-e.r-16,bw*clamp(e.hp/e.maxHp,0,1),6,3); c.fill();
    if(e.slow>0){ c.font='13px sans-serif'; c.textAlign='center'; c.fillText('❄',e.x+e.r,e.y-e.r-8); }
  }
  function altar(c,t,hpK,shield){
    var y=672;
    aura(c,W/2,y,150,'#48cae4',.3);
    var g=c.createLinearGradient(0,y-16,0,y+26);
    g.addColorStop(0,'rgba(72,202,228,.5)'); g.addColorStop(1,'rgba(72,202,228,0)');
    c.fillStyle=g; c.fillRect(14,y-14,W-28,40);
    c.strokeStyle=shield>0?'#8fe3ff':'rgba(224,170,255,.85)'; c.lineWidth=shield>0?4:2.5;
    c.beginPath(); c.moveTo(14,y); c.lineTo(W-14,y); c.stroke();
    c.fillStyle='#fff'; drawStar(c,W/2,y-4,13+Math.sin(t*3)*2,t);
    c.font='800 11px sans-serif'; c.textAlign='center'; c.fillStyle='#dff4ff';
    c.fillText('✦ 별의 제단'+(shield>0?' · 보호막 '+Math.ceil(shield):''),W/2,y+22);
    c.fillStyle='rgba(255,255,255,.16)'; rr(c,60,y+28,W-120,7,4); c.fill();
    c.fillStyle=hpK>.3?'#7bf1d3':'#ff5a6e'; rr(c,60,y+28,(W-120)*clamp(hpK,0,1),7,4); c.fill();
  }
  return {bg:bg,cardFace:cardFace,constellation:constellation,unit:unit,enemy:enemy,altar:altar,aura:aura};
})();
window.GameSprites=GameSprites;


window.POINT_SPRITES=window.GameSprites;
})();
