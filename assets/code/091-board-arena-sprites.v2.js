/* 091-board-arena V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt), tint/filter 옵션 지원 */
"use strict";
window.__V2_THEME={"kind": "board", "accent": "#e63946", "accent2": "#ffd23f", "seal": "盤"};

/* ===== V2 코드 드로잉 초상화 엔진 (감정 7종) ===== */
const V2_EMOTIONS=["neutral","smile","angry","sad","surprised","determined","hurt"];
const V2_EMOTION_KO={neutral:"평온",smile:"미소",angry:"분노",sad:"슬픔",surprised:"놀람",determined:"결의",hurt:"고통"};
function v2Shade(hex,f){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));
 return "rgb("+r+","+g+","+b+")";}
function v2RR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function drawPortraitV2(c,x,y,w,h,ch,emo,opts){
 opts=opts||{};emo=V2_EMOTIONS.indexOf(emo)>=0?emo:"neutral";
 c.save();v2RR(c,x,y,w,h,Math.min(18,w*.08));c.clip();
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const bg=c.createLinearGradient(x,y,x,y+h);bg.addColorStop(0,ch.bg2);bg.addColorStop(1,ch.bg1);
 c.fillStyle=bg;c.fillRect(x,y,w,h);
 // 배경 장식: 후광 원 + 테마 패턴
 const cx=x+w/2,cy=y+h*.46,R=Math.min(w,h)*.40;
 const halo=c.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.25);
 halo.addColorStop(0,"rgba(255,255,255,.34)");halo.addColorStop(1,"rgba(255,255,255,0)");
 c.fillStyle=halo;c.beginPath();c.arc(cx,cy,R*1.25,0,7);c.fill();
 c.strokeStyle=ch.trim;c.globalAlpha=.5;c.lineWidth=Math.max(2,w*.012);
 c.beginPath();c.arc(cx,cy,R*1.02,0,7);c.stroke();c.globalAlpha=1;
 c.fillStyle="rgba(255,255,255,.16)";
 for(let i=0;i<26;i++){const px=x+((i*73)%100)/100*w,py=y+((i*41)%100)/100*h;
  c.beginPath();c.arc(px,py,1.6+(i%3),0,7);c.fill();}
 const u=w/200; // 단위
 const bob=opts.bob?Math.sin(opts.bob)*2*u:0;
 const fx=cx,fy=y+h*.44+bob,fr=w*.205; // 얼굴 중심/반경
 // 몸통(어깨·의상)
 c.fillStyle=ch.cloth;c.beginPath();
 c.moveTo(cx-w*.46,y+h);c.quadraticCurveTo(cx-w*.44,y+h*.74,cx-w*.20,y+h*.70);
 c.lineTo(cx+w*.20,y+h*.70);c.quadraticCurveTo(cx+w*.44,y+h*.74,cx+w*.46,y+h);c.closePath();c.fill();
 c.fillStyle=v2Shade(ch.cloth.startsWith("#")?ch.cloth:"#888888",.72);
 c.beginPath();c.moveTo(cx,y+h*.70);c.lineTo(cx+w*.20,y+h*.70);
 c.quadraticCurveTo(cx+w*.44,y+h*.74,cx+w*.46,y+h);c.lineTo(cx,y+h);c.closePath();c.fill();
 // 옷깃 V + 트림
 c.fillStyle=ch.trim;c.beginPath();c.moveTo(cx-w*.13,y+h*.695);c.lineTo(cx,y+h*.86);
 c.lineTo(cx+w*.13,y+h*.695);c.lineTo(cx+w*.075,y+h*.695);c.lineTo(cx,y+h*.80);
 c.lineTo(cx-w*.075,y+h*.695);c.closePath();c.fill();
 c.strokeStyle=ch.trim;c.lineWidth=3*u;c.globalAlpha=.85;
 c.beginPath();c.moveTo(cx-w*.40,y+h*.97);c.quadraticCurveTo(cx,y+h*.88,cx+w*.40,y+h*.97);c.stroke();c.globalAlpha=1;
 // 목
 c.fillStyle=v2Shade(ch.skin,.88);c.fillRect(cx-fr*.34,fy+fr*.62,fr*.68,fr*.62);
 // 긴 머리 뒷부분
 if(ch.hairStyle==="long"||ch.hairStyle==="twin"){
  c.fillStyle=ch.hair;c.beginPath();
  c.ellipse(cx,fy+fr*.55,fr*1.22,fr*1.75,0,0,7);c.fill();}
 if(ch.hairStyle==="twin"){
  c.fillStyle=ch.hair;
  c.beginPath();c.ellipse(cx-fr*1.25,fy+fr*.7,fr*.42,fr*1.05,.18,0,7);c.fill();
  c.beginPath();c.ellipse(cx+fr*1.25,fy+fr*.7,fr*.42,fr*1.05,-.18,0,7);c.fill();
  c.fillStyle=ch.trim;
  c.beginPath();c.arc(cx-fr*1.08,fy-fr*.42,fr*.20,0,7);c.fill();
  c.beginPath();c.arc(cx+fr*1.08,fy-fr*.42,fr*.20,0,7);c.fill();}
 // 귀
 c.fillStyle=ch.skin;
 c.beginPath();c.ellipse(fx-fr*.98,fy+fr*.08,fr*.17,fr*.26,0,0,7);c.fill();
 c.beginPath();c.ellipse(fx+fr*.98,fy+fr*.08,fr*.17,fr*.26,0,0,7);c.fill();
 // 얼굴
 const fg=c.createLinearGradient(fx-fr,fy-fr,fx+fr,fy+fr);
 fg.addColorStop(0,v2Shade(ch.skin,1.08));fg.addColorStop(1,v2Shade(ch.skin,.92));
 c.fillStyle=fg;c.beginPath();c.ellipse(fx,fy,fr,fr*1.12,0,0,7);c.fill();
 // 볼터치
 if(emo==="smile"||emo==="surprised"){c.fillStyle="rgba(255,120,150,.34)";
  c.beginPath();c.ellipse(fx-fr*.58,fy+fr*.38,fr*.24,fr*.13,0,0,7);c.fill();
  c.beginPath();c.ellipse(fx+fr*.58,fy+fr*.38,fr*.24,fr*.13,0,0,7);c.fill();}
 // 머리 스타일
 c.fillStyle=ch.hair;
 const hs=ch.hairStyle;
 if(hs==="spiky"){c.beginPath();c.moveTo(fx-fr*1.05,fy-fr*.25);
  const spikes=[[-1.05,-.25],[-.95,-1.25],[-.55,-.72],[-.38,-1.5],[0,-.85],[.30,-1.55],[.55,-.78],[.92,-1.3],[1.05,-.25],[.72,-.52],[.35,-.40],[0,-.58],[-.35,-.40],[-.72,-.52]];
  spikes.forEach(p=>c.lineTo(fx+p[0]*fr,fy+p[1]*fr));c.closePath();c.fill();}
 else if(hs==="long"||hs==="twin"){c.beginPath();
  c.ellipse(fx,fy-fr*.52,fr*1.08,fr*.72,0,Math.PI,0);
  c.quadraticCurveTo(fx+fr*.55,fy-fr*.30,fx+fr*.28,fy-fr*.62);
  c.quadraticCurveTo(fx,fy-fr*.28,fx-fr*.30,fy-fr*.62);
  c.quadraticCurveTo(fx-fr*.60,fy-fr*.30,fx-fr*1.08,fy-fr*.52);c.closePath();c.fill();}
 else if(hs==="topknot"){c.beginPath();c.ellipse(fx,fy-fr*.58,fr*1.04,fr*.66,0,Math.PI,0);
  c.quadraticCurveTo(fx,fy-fr*.30,fx-fr*1.04,fy-fr*.58);c.closePath();c.fill();
  c.beginPath();c.arc(fx,fy-fr*1.28,fr*.34,0,7);c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=4*u;c.beginPath();
  c.moveTo(fx-fr*.30,fy-fr*1.12);c.lineTo(fx+fr*.30,fy-fr*1.44);c.stroke();}
 else if(hs==="cap"){c.beginPath();c.ellipse(fx,fy-fr*.55,fr*1.06,fr*.68,0,Math.PI,0);c.closePath();c.fill();
  c.fillStyle=ch.trim;c.beginPath();c.ellipse(fx,fy-fr*.52,fr*1.22,fr*.20,0,0,Math.PI);c.fill();}
 else if(hs==="slick"){c.beginPath();c.ellipse(fx,fy-fr*.60,fr*1.02,fr*.62,0,Math.PI,0);
  c.quadraticCurveTo(fx+fr*.4,fy-fr*.95,fx-fr*1.02,fy-fr*.60);c.closePath();c.fill();}
 else if(hs==="hood"){c.strokeStyle=ch.hair;c.lineWidth=fr*.52;
  c.beginPath();c.ellipse(fx,fy+fr*.02,fr*1.14,fr*1.26,0,Math.PI*.95,Math.PI*2.05);c.stroke();
  c.fillStyle=ch.hair;c.beginPath();c.ellipse(fx,fy-fr*.78,fr*1.05,fr*.55,0,Math.PI,0);c.closePath();c.fill();}
 else if(hs==="helmet"){c.fillStyle="#c8ccd8";c.beginPath();
  c.ellipse(fx,fy-fr*.42,fr*1.10,fr*.86,0,Math.PI,0);c.closePath();c.fill();
  c.fillStyle=ch.trim;c.fillRect(fx-fr*.09,fy-fr*1.62,fr*.18,fr*.62);
  c.beginPath();c.ellipse(fx,fy-fr*1.30,fr*.62,fr*.30,0,Math.PI,0);c.fill();
  c.fillStyle="#a8aebc";c.fillRect(fx-fr*1.10,fy-fr*.48,fr*2.2,fr*.16);}
 else if(hs==="bald"||hs==="beard"){c.fillStyle="rgba(255,255,255,.20)";
  c.beginPath();c.ellipse(fx-fr*.34,fy-fr*.72,fr*.34,fr*.18,-.5,0,7);c.fill();}
 else if(hs==="wolf"||hs==="jackal"){c.beginPath();c.ellipse(fx,fy-fr*.58,fr*1.04,fr*.66,0,Math.PI,0);
  c.quadraticCurveTo(fx,fy-fr*.32,fx-fr*1.04,fy-fr*.58);c.closePath();c.fill();}
 // 수염
 if(hs==="beard"||ch.accessory==="beard"){c.fillStyle=ch.hair;c.globalAlpha=.92;
  c.beginPath();c.ellipse(fx,fy+fr*.78,fr*.72,fr*.62,0,0,Math.PI);c.fill();c.globalAlpha=1;}
 // 눈썹
 const browY=fy-fr*.30,eyeY=fy-fr*.02,eyeDX=fr*.40;
 c.strokeStyle=v2Shade(ch.hair.startsWith("#")?ch.hair:"#333333",.8);
 c.lineWidth=Math.max(2.4,fr*.075);c.lineCap="round";
 const brow=(sx,dy,ang)=>{c.beginPath();
  c.moveTo(fx+sx*eyeDX-fr*.24,browY+dy+ang*fr);
  c.quadraticCurveTo(fx+sx*eyeDX,browY+dy-fr*.07,fx+sx*eyeDX+fr*.24,browY+dy-ang*fr);c.stroke();};
 if(emo==="angry"||emo==="determined"){brow(-1,fr*.02,-.16);brow(1,fr*.02,.16);}
 else if(emo==="sad"||emo==="hurt"){brow(-1,-fr*.04,.15);brow(1,-fr*.04,-.15);}
 else if(emo==="surprised"){brow(-1,-fr*.14,0);brow(1,-fr*.14,0);}
 else{brow(-1,0,.03);brow(1,0,-.03);}
 // 눈
 const eye=(sx)=>{
  const ex=fx+sx*eyeDX;
  if(emo==="smile"){c.strokeStyle="#241a12";c.lineWidth=Math.max(2.6,fr*.085);
   c.beginPath();c.arc(ex,eyeY+fr*.06,fr*.20,Math.PI*1.12,Math.PI*1.88);c.stroke();return;}
  if(emo==="hurt"){c.strokeStyle="#241a12";c.lineWidth=Math.max(2.6,fr*.085);
   c.beginPath();c.moveTo(ex-fr*.18,eyeY-fr*.10);c.lineTo(ex+fr*.18,eyeY+fr*.14);
   c.moveTo(ex+fr*.18,eyeY-fr*.10);c.lineTo(ex-fr*.18,eyeY+fr*.14);c.stroke();return;}
  const open=emo==="surprised"?1.3:emo==="sad"?.72:1;
  c.fillStyle="#ffffff";c.beginPath();c.ellipse(ex,eyeY,fr*.21,fr*.24*open,0,0,7);c.fill();
  c.fillStyle=ch.eye;c.beginPath();c.ellipse(ex,eyeY+fr*.02,fr*.115,fr*.16*open,0,0,7);c.fill();
  c.fillStyle="#14100c";c.beginPath();c.ellipse(ex,eyeY+fr*.02,fr*.055,fr*.09*open,0,0,7);c.fill();
  c.fillStyle="#ffffff";c.beginPath();c.arc(ex-fr*.04,eyeY-fr*.06,fr*.038,0,7);c.fill();
  c.strokeStyle="#241a12";c.lineWidth=Math.max(2,fr*.06);
  c.beginPath();c.ellipse(ex,eyeY,fr*.21,fr*.24*open,0,Math.PI*1.05,Math.PI*1.95);c.stroke();};
 eye(-1);eye(1);
 // 코
 c.strokeStyle="rgba(120,70,40,.55)";c.lineWidth=Math.max(1.8,fr*.045);
 c.beginPath();c.moveTo(fx+fr*.03,fy+fr*.16);c.quadraticCurveTo(fx+fr*.10,fy+fr*.30,fx,fy+fr*.34);c.stroke();
 // 입
 const my=fy+fr*.62;c.strokeStyle="#7a3a2e";c.fillStyle="#7a3a2e";
 c.lineWidth=Math.max(2.6,fr*.08);c.lineCap="round";
 if(emo==="smile"){c.beginPath();c.arc(fx,my-fr*.10,fr*.30,Math.PI*.15,Math.PI*.85);c.stroke();
  c.fillStyle="rgba(160,60,60,.85)";c.beginPath();c.ellipse(fx,my+fr*.06,fr*.20,fr*.11,0,0,Math.PI);c.fill();}
 else if(emo==="angry"){c.beginPath();c.ellipse(fx,my+fr*.05,fr*.20,fr*.15,0,0,7);c.fill();
  c.fillStyle="#fff";c.fillRect(fx-fr*.18,my-fr*.09,fr*.36,fr*.10);}
 else if(emo==="sad"){c.beginPath();c.arc(fx,my+fr*.30,fr*.24,Math.PI*1.18,Math.PI*1.82);c.stroke();}
 else if(emo==="surprised"){c.beginPath();c.ellipse(fx,my+fr*.06,fr*.15,fr*.20,0,0,7);c.fill();}
 else if(emo==="determined"){c.beginPath();c.moveTo(fx-fr*.26,my+fr*.04);
  c.lineTo(fx+fr*.26,my-fr*.02);c.stroke();}
 else if(emo==="hurt"){c.beginPath();
  for(let i=0;i<=4;i++){const px=fx-fr*.26+i*fr*.13,py=my+(i%2?fr*.09:-fr*.02);
   i===0?c.moveTo(px,py):c.lineTo(px,py);}c.stroke();}
 else{c.beginPath();c.arc(fx,my-fr*.14,fr*.24,Math.PI*.22,Math.PI*.78);c.stroke();}
 // 감정 이펙트
 if(emo==="sad"){c.fillStyle="rgba(120,190,255,.9)";
  [[-1,.34],[1,.30]].forEach(p=>{c.beginPath();
   c.ellipse(fx+p[0]*eyeDX,fy+fr*p[1]+fr*.22,fr*.07,fr*.13,0,0,7);c.fill();});}
 if(emo==="angry"){c.strokeStyle="#e83a3a";c.lineWidth=Math.max(2.6,fr*.08);
  const vx=fx+fr*.78,vy=fy-fr*.78;
  c.beginPath();c.moveTo(vx-fr*.16,vy);c.lineTo(vx+fr*.16,vy);
  c.moveTo(vx,vy-fr*.16);c.lineTo(vx,vy+fr*.16);c.stroke();}
 if(emo==="surprised"||emo==="hurt"){c.fillStyle="rgba(140,210,255,.95)";
  c.beginPath();c.ellipse(fx+fr*.92,fy-fr*.34,fr*.09,fr*.16,.4,0,7);c.fill();}
 if(emo==="determined"){c.strokeStyle=ch.trim;c.lineWidth=Math.max(2,fr*.05);c.globalAlpha=.8;
  for(let i=0;i<7;i++){const a=-2.6+i*.42;
   c.beginPath();c.moveTo(fx+Math.cos(a)*fr*1.35,fy+Math.sin(a)*fr*1.35);
   c.lineTo(fx+Math.cos(a)*fr*1.62,fy+Math.sin(a)*fr*1.62);c.stroke();}c.globalAlpha=1;}
 // 액세서리
 const acc=ch.accessory;
 if(acc==="visor"){c.fillStyle="rgba(0,245,212,.30)";v2RR(c,fx-fr*1.02,fy-fr*.34,fr*2.04,fr*.52,fr*.24);c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=3*u;v2RR(c,fx-fr*1.02,fy-fr*.34,fr*2.04,fr*.52,fr*.24);c.stroke();}
 if(acc==="goggles"){c.strokeStyle="#3a2c1c";c.lineWidth=5*u;
  c.beginPath();c.moveTo(fx-fr*1.05,fy-fr*.86);c.lineTo(fx+fr*1.05,fy-fr*.86);c.stroke();
  [-1,1].forEach(s=>{c.fillStyle="rgba(140,220,255,.75)";
   c.beginPath();c.arc(fx+s*fr*.42,fy-fr*.86,fr*.30,0,7);c.fill();
   c.strokeStyle=ch.trim;c.lineWidth=3.4*u;c.stroke();});}
 if(acc==="crown"){c.fillStyle="#ffd94e";c.strokeStyle="#c98a1c";c.lineWidth=2*u;
  c.beginPath();const cy2=fy-fr*1.30;
  c.moveTo(fx-fr*.62,cy2);c.lineTo(fx-fr*.62,cy2-fr*.42);c.lineTo(fx-fr*.30,cy2-fr*.16);
  c.lineTo(fx,cy2-fr*.58);c.lineTo(fx+fr*.30,cy2-fr*.16);c.lineTo(fx+fr*.62,cy2-fr*.42);
  c.lineTo(fx+fr*.62,cy2);c.closePath();c.fill();c.stroke();
  c.fillStyle="#e83a6a";c.beginPath();c.arc(fx,cy2-fr*.14,fr*.10,0,7);c.fill();}
 if(acc==="earring"){c.fillStyle=ch.trim;
  c.beginPath();c.arc(fx-fr*1.02,fy+fr*.42,fr*.09,0,7);c.fill();
  c.beginPath();c.arc(fx+fr*1.02,fy+fr*.42,fr*.09,0,7);c.fill();}
 if(acc==="scarf"){c.fillStyle=ch.trim;v2RR(c,cx-w*.20,y+h*.655,w*.40,h*.055,h*.027);c.fill();
  c.beginPath();c.moveTo(cx+w*.10,y+h*.70);c.lineTo(cx+w*.24,y+h*.70);
  c.lineTo(cx+w*.18,y+h*.88);c.lineTo(cx+w*.06,y+h*.84);c.closePath();c.fill();}
 if(acc==="headset"){c.strokeStyle="#1c2a3a";c.lineWidth=6*u;
  c.beginPath();c.ellipse(fx,fy-fr*.10,fr*1.12,fr*1.18,0,Math.PI*1.02,Math.PI*1.98);c.stroke();
  c.fillStyle=ch.trim;v2RR(c,fx-fr*1.28,fy-fr*.22,fr*.30,fr*.52,fr*.12);c.fill();
  v2RR(c,fx+fr*.98,fy-fr*.22,fr*.30,fr*.52,fr*.12);c.fill();
  c.strokeStyle="#1c2a3a";c.lineWidth=3.4*u;c.beginPath();
  c.moveTo(fx+fr*1.10,fy+fr*.28);c.quadraticCurveTo(fx+fr*.85,fy+fr*.72,fx+fr*.42,fy+fr*.72);c.stroke();
  c.fillStyle=ch.trim;c.beginPath();c.arc(fx+fr*.38,fy+fr*.72,fr*.09,0,7);c.fill();}
 if(acc==="mask"){c.fillStyle="rgba(10,10,24,.88)";
  c.beginPath();c.ellipse(fx,fy+fr*.42,fr*.78,fr*.62,0,0,Math.PI);c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=2.4*u;c.globalAlpha=.8;
  c.beginPath();c.moveTo(fx-fr*.55,fy+fr*.52);c.lineTo(fx+fr*.55,fy+fr*.52);c.stroke();c.globalAlpha=1;}
 if(acc==="sword"){c.save();c.translate(cx+w*.34,y+h*.86);c.rotate(-.62);
  c.fillStyle="#d8dce8";c.fillRect(-3*u,-h*.34,6*u,h*.34);
  c.beginPath();c.moveTo(-3*u,-h*.34);c.lineTo(0,-h*.40);c.lineTo(3*u,-h*.34);c.closePath();c.fill();
  c.fillStyle=ch.trim;c.fillRect(-13*u,-4*u,26*u,7*u);
  c.fillStyle="#3a2418";c.fillRect(-3.4*u,3*u,6.8*u,h*.09);c.restore();}
 if(acc==="plum"){c.fillStyle="#f2a8c0";
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;
   c.beginPath();c.ellipse(fx+fr*.86+Math.cos(a)*fr*.13,fy-fr*.72+Math.sin(a)*fr*.13,fr*.12,fr*.09,a,0,7);c.fill();}
  c.fillStyle="#ffd94e";c.beginPath();c.arc(fx+fr*.86,fy-fr*.72,fr*.07,0,7);c.fill();}
 if(acc==="hairpin"){c.strokeStyle=ch.trim;c.lineWidth=3.4*u;c.beginPath();
  c.moveTo(fx+fr*.55,fy-fr*1.05);c.lineTo(fx+fr*1.05,fy-fr*.55);c.stroke();
  c.fillStyle=ch.trim;c.beginPath();c.arc(fx+fr*1.08,fy-fr*.50,fr*.10,0,7);c.fill();}
 if(acc==="beads"){c.fillStyle="#6a3a1c";
  for(let i=0;i<9;i++){const a=Math.PI*(.18+i*.08);
   c.beginPath();c.arc(cx+Math.cos(a)*w*.17,y+h*.70+Math.sin(a)*h*.085,fr*.10,0,7);c.fill();}}
 if(acc==="chain"){c.strokeStyle="#c8ccd8";c.lineWidth=4*u;
  c.beginPath();c.arc(cx+w*.30,y+h*.84,w*.11,0,7);c.stroke();
  c.beginPath();c.arc(cx+w*.30,y+h*.84,w*.065,0,7);c.stroke();
  c.fillStyle=ch.trim;c.beginPath();c.arc(cx,y+h*.78,fr*.16,0,7);c.fill();}
 if(acc==="laurel"){c.fillStyle="#7aa83a";
  [-1,1].forEach(s=>{for(let i=0;i<5;i++){const a=-.4-i*.34;
   c.save();c.translate(fx+s*fr*.92,fy-fr*.55-i*fr*.16);c.rotate(s*(.7-i*.12));
   c.beginPath();c.ellipse(0,0,fr*.20,fr*.08,0,0,7);c.fill();c.restore();}});}
 if(acc==="wolfears"||acc==="jackalears"){
  const tall=acc==="jackalears"?1.15:.78;
  [-1,1].forEach(s=>{c.fillStyle=ch.hair;c.beginPath();
   c.moveTo(fx+s*fr*.42,fy-fr*.82);c.lineTo(fx+s*fr*.78,fy-fr*(.82+tall));
   c.lineTo(fx+s*fr*1.02,fy-fr*.62);c.closePath();c.fill();
   c.fillStyle="rgba(255,170,190,.75)";c.beginPath();
   c.moveTo(fx+s*fr*.58,fy-fr*.80);c.lineTo(fx+s*fr*.78,fy-fr*(.72+tall*.72));
   c.lineTo(fx+s*fr*.90,fy-fr*.66);c.closePath();c.fill();});}
 if(opts.tint){c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;
  c.fillRect(x,y,w,h);c.globalCompositeOperation="source-over";}
 // 프레임
 c.strokeStyle=ch.trim;c.lineWidth=Math.max(2.5,w*.016);
 v2RR(c,x+c.lineWidth/2,y+c.lineWidth/2,w-c.lineWidth,h-c.lineWidth,Math.min(18,w*.08));c.stroke();
 c.restore();
}

/* ===== V2 스프라이트: 주인공·몬스터·보스·배경·FX ===== */
const V2_THEME=(typeof window!=="undefined"&&window.__V2_THEME)||{kind:"space",accent:"#00f5d4",accent2:"#f15bb5"};
let _v2GlowCache={};
function v2GlowSprite(col){if(_v2GlowCache[col])return _v2GlowCache[col];
 const cv=document.createElement("canvas");cv.width=cv.height=128;const c=cv.getContext("2d");
 const g=c.createRadialGradient(64,64,2,64,64,64);
 g.addColorStop(0,col);g.addColorStop(.35,col+"aa");g.addColorStop(1,col+"00");
 c.fillStyle=g;c.fillRect(0,0,128,128);_v2GlowCache[col]=cv;return cv;}
function v2DrawGlow(c,x,y,r,col,alpha){c.save();c.globalAlpha=alpha==null?.55:alpha;
 c.globalCompositeOperation="lighter";c.drawImage(v2GlowSprite(col),x-r,y-r,r*2,r*2);c.restore();}
function drawHeroV2(c,x,y,s,ch,opts){opts=opts||{};const t=opts.t||0,face=opts.face||1;
 const run=opts.run?Math.sin(t*.32)*s*.16:Math.sin(t*.06)*s*.04;
 c.save();c.translate(x,y);c.scale(face*s,s);
 if(opts.tint){/* 틴트는 글로우로 표현 */v2DrawGlow(c,0,-34,58,opts.tint,.4);}
 c.fillStyle="rgba(0,0,0,.30)";c.beginPath();c.ellipse(0,2,26,7,0,0,7);c.fill();
 // 다리
 c.strokeStyle=v2Shade(ch.cloth.startsWith("#")?ch.cloth:"#555555",.62);c.lineWidth=9;c.lineCap="round";
 c.beginPath();c.moveTo(-4,-34);c.lineTo(-6+run,-2);c.moveTo(5,-34);c.lineTo(7-run,-2);c.stroke();
 // 몸통
 c.fillStyle=ch.cloth;v2RR(c,-15,-72,30,42,9);c.fill();
 c.fillStyle=ch.trim;c.fillRect(-15,-44,30,6);
 c.fillStyle=v2Shade(ch.cloth.startsWith("#")?ch.cloth:"#555555",.75);v2RR(c,2,-72,13,42,7);c.fill();
 // 팔 + 무기/도구
 const swing=opts.atk?Math.sin(Math.min(1,opts.atk)*Math.PI)*1.5:Math.sin(t*.08)*.16;
 c.strokeStyle=ch.skin;c.lineWidth=8;
 c.beginPath();c.moveTo(-13,-64);c.lineTo(-22,-44-run*.6);c.stroke();
 c.save();c.translate(13,-64);c.rotate(-.5+swing);
 c.strokeStyle=ch.skin;c.beginPath();c.moveTo(0,0);c.lineTo(15,13);c.stroke();
 if(V2_THEME.kind==="ink"){c.fillStyle="#d8dce8";c.save();c.translate(15,13);c.rotate(-1.1);
  c.fillRect(-2,-52,4.4,52);c.beginPath();c.moveTo(-2,-52);c.lineTo(.2,-62);c.lineTo(2.4,-52);c.closePath();c.fill();
  c.fillStyle=ch.trim;c.fillRect(-8,-3,16,5);c.restore();}
 else if(V2_THEME.kind==="marble"){c.strokeStyle="#c8ccd8";c.lineWidth=3.4;
  c.beginPath();c.arc(24,22,11,0,7);c.stroke();c.beginPath();c.arc(24,22,6,0,7);c.stroke();
  c.strokeStyle=ch.trim;c.beginPath();c.moveTo(15,13);c.lineTo(20,18);c.stroke();}
 
 else if(V2_THEME.kind==="board"){c.fillStyle="#fff8e7";v2RR(c,8,2,22,22,5);c.fill();
  c.strokeStyle="#22223b";c.lineWidth=2.4;c.stroke();c.fillStyle="#e63946";
  [[14,8],[24,8],[19,13],[14,18],[24,18]].forEach(p=>{
   c.beginPath();c.arc(p[0],p[1],2.6,0,7);c.fill();});
  v2DrawGlow(c,19,13,17,"#ffd23f",.55);}
 else if(V2_THEME.kind==="festival"){c.strokeStyle="#8a5a2b";c.lineWidth=4;c.lineCap="round";
  c.beginPath();c.moveTo(15,13);c.lineTo(34,-8);c.stroke();
  c.fillStyle="#ff5964";c.beginPath();c.arc(36,-11,6,0,7);c.fill();
  c.beginPath();c.moveTo(15,13);c.lineTo(30,26);c.stroke();
  c.fillStyle="#ffb703";c.beginPath();c.arc(32,28,5.4,0,7);c.fill();
  v2DrawGlow(c,34,-8,15,"#ff9f1c",.6);}
 else if(V2_THEME.kind==="coin"){v2DrawGlow(c,26,12,19,"#ffd23f",.75);
  c.fillStyle="#ffd23f";c.beginPath();c.arc(26,12,12,0,7);c.fill();
  c.strokeStyle="#c98a1c";c.lineWidth=2.6;c.stroke();
  c.fillStyle="#8a5a00";c.font="900 15px system-ui";c.textAlign="center";
  c.fillText("$",26,17.5);}
else{c.fillStyle=ch.trim;v2RR(c,11,6,20,11,5);c.fill();
  v2DrawGlow(c,34,11,15,V2_THEME.accent,.8);}
 c.restore();
 // 머리 (초상화 축소 재사용 대신 간략형)
 c.fillStyle=ch.skin;c.beginPath();c.ellipse(0,-86,15,17,0,0,7);c.fill();
 c.fillStyle=ch.hair;c.beginPath();c.ellipse(0,-96,16,11,0,Math.PI,0);c.closePath();c.fill();
 if(ch.hairStyle==="topknot"){c.beginPath();c.arc(0,-108,6,0,7);c.fill();}
 if(ch.hairStyle==="long"||ch.hairStyle==="twin"){c.fillRect(-17,-98,6,34);c.fillRect(11,-98,6,34);}
 c.fillStyle="#241a12";c.beginPath();c.arc(6,-86,2.2,0,7);c.fill();
 c.strokeStyle="#7a3a2e";c.lineWidth=2;c.beginPath();c.arc(4,-78,5,Math.PI*.15,Math.PI*.7);c.stroke();
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 c.restore();}
function drawMonsterV2(c,x,y,s,ch,opts){opts=opts||{};const t=opts.t||0;
 c.save();c.translate(x,y);c.scale((opts.face||-1)*s,s);
 c.fillStyle="rgba(0,0,0,.30)";c.beginPath();c.ellipse(0,2,26,7,0,0,7);c.fill();
 const bob=Math.sin(t*.14+(opts.seed||0))*3;
 c.translate(0,bob);
 if(V2_THEME.kind==="space"){ // 라이벌 기체
  v2DrawGlow(c,-34,0,30,V2_THEME.accent2,.65);
  c.fillStyle=ch.cloth;c.beginPath();c.moveTo(38,0);c.lineTo(6,-13);c.lineTo(-26,-19);
  c.lineTo(-36,-30);c.lineTo(-30,-4);c.lineTo(-36,22);c.lineTo(-24,16);c.lineTo(4,13);c.closePath();c.fill();
  c.fillStyle=ch.trim;c.beginPath();c.moveTo(20,0);c.lineTo(2,-7);c.lineTo(-12,0);c.lineTo(2,7);c.closePath();c.fill();
  c.fillStyle="#bfefff";c.beginPath();c.ellipse(12,-3,9,5,-.2,0,7);c.fill();
  c.fillStyle="#ffd94e";c.beginPath();c.moveTo(-36,-4);c.lineTo(-54-Math.sin(t*.5)*7,0);c.lineTo(-36,5);c.closePath();c.fill();
 }else{ // 인간형 적
  c.strokeStyle=v2Shade(ch.cloth.startsWith("#")?ch.cloth:"#444444",.6);c.lineWidth=9;c.lineCap="round";
  const st=Math.sin(t*.22+(opts.seed||0))*7;
  c.beginPath();c.moveTo(-4,-32);c.lineTo(-6+st,-2);c.moveTo(5,-32);c.lineTo(7-st,-2);c.stroke();
  c.fillStyle=ch.cloth;v2RR(c,-16,-70,32,42,9);c.fill();
  c.fillStyle=ch.trim;c.fillRect(-16,-42,32,6);
  c.strokeStyle=ch.skin;c.lineWidth=8;
  c.beginPath();c.moveTo(13,-62);c.lineTo(26,-46+Math.sin(t*.2)*5);c.stroke();
  if(V2_THEME.kind==="ink"){c.fillStyle="#c8ccd8";c.save();c.translate(26,-46);c.rotate(.8);
   c.fillRect(-2,-40,4,40);c.fillStyle=ch.trim;c.fillRect(-7,-2,14,4);c.restore();}
  else{c.strokeStyle=ch.trim;c.lineWidth=4;c.beginPath();c.moveTo(26,-46);c.lineTo(40,-66);c.stroke();
   c.fillStyle=ch.trim;c.beginPath();c.moveTo(40,-72);c.lineTo(35,-60);c.lineTo(45,-60);c.closePath();c.fill();}
  c.fillStyle=ch.skin;c.beginPath();c.ellipse(0,-84,15,17,0,0,7);c.fill();
  c.fillStyle=ch.hair;c.beginPath();c.ellipse(0,-94,16,11,0,Math.PI,0);c.closePath();c.fill();
  c.fillStyle="#e83a3a";c.beginPath();c.arc(6,-84,2.4,0,7);c.fill();
  c.strokeStyle="#241a12";c.lineWidth=2.4;c.beginPath();c.moveTo(1,-92);c.lineTo(11,-89);c.stroke();
 }
 if(opts.flash){c.globalCompositeOperation="lighter";c.globalAlpha=.65;
  c.fillStyle="#ffffff";c.beginPath();c.ellipse(0,-44,34,48,0,0,7);c.fill();}
 if(opts.tint)v2DrawGlow(c,0,-44,56,opts.tint,.38);
 c.restore();}
function drawBossV2(c,x,y,s,ch,opts){opts=opts||{};const t=opts.t||0;
 c.save();c.translate(x,y);
 v2DrawGlow(c,0,-70*s,120*s,V2_THEME.accent2,.30);
 c.restore();
 drawMonsterV2(c,x,y,s*1.55,ch,Object.assign({},opts,{face:opts.face||-1}));
 c.save();c.translate(x,y);c.scale(s,s);
 // 왕관/후광 장식
 c.strokeStyle=ch.trim;c.lineWidth=3;c.globalAlpha=.75;
 c.beginPath();c.arc(0,-128,34+Math.sin(t*.08)*3,0,7);c.stroke();c.globalAlpha=1;
 c.fillStyle="#ffd94e";c.beginPath();
 const cy2=-168;c.moveTo(-20,cy2);c.lineTo(-20,cy2-16);c.lineTo(-9,cy2-6);
 c.lineTo(0,cy2-22);c.lineTo(9,cy2-6);c.lineTo(20,cy2-16);c.lineTo(20,cy2);c.closePath();c.fill();
 c.restore();}
function drawBackgroundV2(c,w,h,chap,scroll,opts){opts=opts||{};
 const sky=(chap&&chap.sky)||["#0a0a1e","#1b0f4b","#3a1c71","#d76d77"];
 const g=c.createLinearGradient(0,0,0,h);
 sky.forEach((col,i)=>g.addColorStop(i/(sky.length-1),col));
 c.fillStyle=g;c.fillRect(0,0,w,h);
 const sc=scroll||0;
 if(V2_THEME.kind==="space"){
  // 하프톤 도트 + 네온 궤도 링 + 패럴랙스 별
  c.fillStyle="rgba(255,255,255,.13)";
  for(let gy=0;gy<9;gy++)for(let gx=0;gx<9;gx++){
   const r=1+((gx+gy)%4)*.9;
   c.beginPath();c.arc(24+gx*(w-48)/8,30+gy*h*.052,r,0,7);c.fill();}
  for(let layer=0;layer<3;layer++){const sp=.12+layer*.16,sz=1+layer;
   c.fillStyle=layer===2?"#ffffff":"rgba(200,230,255,.75)";
   for(let i=0;i<42;i++){const px=((i*97+layer*53)%w+w)%w;
    const py=((i*61-sc*sp)%(h*.72)+h*.72)%(h*.72);
    c.beginPath();c.arc(px,py,sz,0,7);c.fill();}}
  c.save();c.translate(w*.78,h*.20);c.rotate(-.32);
  [0,1,2].forEach(i=>{c.strokeStyle=i===1?V2_THEME.accent:V2_THEME.accent2;
   c.globalAlpha=.75-i*.18;c.lineWidth=3.4-i*.7;
   c.beginPath();c.ellipse(0,0,74+i*20,20+i*6.5,0,0,7);c.stroke();});
  c.globalAlpha=1;c.fillStyle=sky[3];c.beginPath();c.arc(0,0,34,0,7);c.fill();
  c.fillStyle="rgba(255,255,255,.35)";c.beginPath();c.arc(-11,-12,12,0,7);c.fill();c.restore();
  // 네온 지평 그리드
  c.strokeStyle=V2_THEME.accent;c.globalAlpha=.34;c.lineWidth=1.6;
  for(let i=0;i<9;i++){const yy=h*.72+Math.pow(i/8,1.7)*h*.28;
   c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();}
  for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(w/2+i*w*.045,h*.72);
   c.lineTo(w/2+i*w*.20,h);c.stroke();}
  c.globalAlpha=1;
 }else if(V2_THEME.kind==="ink"){
  // 수묵 산수 패럴랙스 + 한지 결 + 붉은 인장
  const ridge=(base,amp,col,sp,seed)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,h);
   for(let px=0;px<=w;px+=14){const py=base-Math.abs(Math.sin((px+sc*sp+seed)*.011))*amp
    -Math.sin((px+seed)*.03)*amp*.22;c.lineTo(px,py);}
   c.lineTo(w,h);c.closePath();c.fill();};
  ridge(h*.58,h*.20,"rgba(70,90,80,.34)",.10,40);
  ridge(h*.68,h*.17,"rgba(50,66,58,.48)",.22,160);
  ridge(h*.80,h*.13,"rgba(34,44,40,.66)",.42,300);
  c.fillStyle="rgba(255,252,240,.20)"; // 한지 섬유
  for(let i=0;i<70;i++){const px=(i*67)%w,py=(i*113)%h;
   c.fillRect(px,py,9+(i%4)*4,1.1);}
  c.strokeStyle="rgba(40,36,30,.30)";c.lineWidth=2; // 먹 번짐 붓획
  for(let i=0;i<5;i++){c.beginPath();
   c.moveTo(w*.08,h*(.14+i*.05));c.quadraticCurveTo(w*.30,h*(.11+i*.05),w*.46,h*(.15+i*.05));c.stroke();}
  c.fillStyle="#c0392b";v2RR(c,w-64,26,40,40,5);c.fill(); // 인장
  c.fillStyle="#f7ead8";c.font="900 25px serif";c.textAlign="center";
  c.fillText(V2_THEME.seal||"武",w-44,55);
  c.fillStyle="rgba(30,28,24,.55)"; // 대나무 실루엣
  [-1,1].forEach(sd=>{for(let i=0;i<3;i++){const bx=sd<0?12+i*17:w-12-i*17;
   c.fillRect(bx-2.4,h*.30+i*26,4.8,h*.70);
   for(let j=0;j<4;j++){c.beginPath();
    c.ellipse(bx+sd*(16+j*4),h*.34+i*26+j*h*.11,17,4.4,sd*.65,0,7);c.fill();}}});
 
 }else if(V2_THEME.kind==="board"){ // 호안 미로 포스터 + 말판 체크 + 주사위
  const cols=["#e63946","#ffd23f","#2ec4b6","#457b9d","#ff8fab"];
  for(let i=0;i<16;i++){const px=((i*131-sc*(.10+(i%3)*.06))%(w+90)+w+90)%(w+90)-45;
   const py=34+((i*97)%(h*.55));c.save();c.globalAlpha=.55;c.fillStyle=cols[i%5];
   if(i%3===0){c.beginPath();c.arc(px,py,13+(i%4)*5,0,7);c.fill();}
   else if(i%3===1){c.translate(px,py);c.rotate(sc*.004+i);c.fillRect(-13,-13,26,26);}
   else{c.beginPath();c.moveTo(px,py-18);c.lineTo(px+16,py+13);c.lineTo(px-16,py+13);
    c.closePath();c.fill();}
   c.restore();}
  // 말판 체크 바닥 (원근)
  const gy=h*.70,rows=4,colsN=8;
  for(let r=0;r<rows;r++)for(let q=0;q<colsN;q++){
   const y0=gy+Math.pow(r/rows,1.5)*h*.30,y1=gy+Math.pow((r+1)/rows,1.5)*h*.30;
   const spread0=.06+r*.05,spread1=.06+(r+1)*.05;
   const x0=w*(-spread0)+(q/colsN)*w*(1+spread0*2);
   const x1=w*(-spread1)+(q/colsN)*w*(1+spread1*2);
   const x0b=w*(-spread0)+((q+1)/colsN)*w*(1+spread0*2);
   const x1b=w*(-spread1)+((q+1)/colsN)*w*(1+spread1*2);
   c.fillStyle=(r+q)%2?"rgba(29,53,87,.72)":"rgba(255,248,231,.85)";
   c.beginPath();c.moveTo(x0,y0);c.lineTo(x0b,y0);c.lineTo(x1b,y1);c.lineTo(x1,y1);
   c.closePath();c.fill();}
  // 큰 주사위 (6)
  c.save();c.translate(w*.80,h*.24);c.rotate(Math.sin(sc*.01)*.16);
  v2DrawGlow(c,0,0,86,"#ffd23f",.4);
  c.fillStyle="#fff8e7";v2RR(c,-46,-46,92,92,16);c.fill();
  c.strokeStyle="#22223b";c.lineWidth=4;c.stroke();
  c.fillStyle="#e63946";
  [[-24,-24],[24,-24],[0,0],[-24,24],[24,24],[-24,0],[24,0]].slice(0,6)
   .forEach(p=>{c.beginPath();c.arc(p[0],p[1],9,0,7);c.fill();});
  c.restore();
 }else if(V2_THEME.kind==="festival"){ // 등불 줄 + 벚꽃/불꽃 + 장구 무대
  for(let row=0;row<3;row++){const yy=h*(.10+row*.13);
   c.strokeStyle="rgba(58,36,48,.55)";c.lineWidth=2;c.beginPath();
   c.moveTo(0,yy-16);c.quadraticCurveTo(w/2,yy+22,w,yy-16);c.stroke();
   for(let i=0;i<8;i++){const fx=(i+.5)/8;
    const px=fx*w-((sc*(.05+row*.03))%(w/8));
    const py=yy-16+Math.sin(fx*Math.PI)*30+Math.sin(sc*.03+i+row)*3;
    const col=["#ff5964","#ffb703","#2ec4b6","#ff8fab"][(i+row)%4];
    v2DrawGlow(c,px,py+16,30,col,.42);
    c.fillStyle=col;c.beginPath();c.ellipse(px,py+16,12,15,0,0,7);c.fill();
    c.strokeStyle="rgba(58,36,48,.6)";c.lineWidth=1.6;
    c.beginPath();c.moveTo(px,py);c.lineTo(px,py+3);c.stroke();
    c.beginPath();c.ellipse(px,py+16,6,15,0,0,7);c.stroke();}}
  c.fillStyle="rgba(255,183,213,.8)"; // 꽃잎
  for(let i=0;i<34;i++){const px=((i*89-sc*.4)%w+w)%w;
   const py=((i*67+sc*.55)%h+h)%h;
   c.beginPath();c.ellipse(px,py,6,3.2,sc*.02+i,0,7);c.fill();}
  // 무대 바닥 + 장구 실루엣
  c.fillStyle="rgba(58,36,48,.30)";c.fillRect(0,h*.82,w,h*.18);
  c.fillStyle="#a4133c";c.beginPath();c.ellipse(w*.84,h*.76,44,30,0,0,7);c.fill();
  c.fillStyle="#fff0f3";c.beginPath();c.ellipse(w*.84-34,h*.76,13,26,0,0,7);c.fill();
  c.beginPath();c.ellipse(w*.84+34,h*.76,13,26,0,0,7);c.fill();
  c.strokeStyle="#ffd166";c.lineWidth=3;
  c.beginPath();c.moveTo(w*.84-34,h*.76-24);c.lineTo(w*.84+34,h*.76+24);
  c.moveTo(w*.84-34,h*.76+24);c.lineTo(w*.84+34,h*.76-24);c.stroke();
 }else if(V2_THEME.kind==="coin"){ // 네온 카지노 + 슬롯 릴 + 코인 비
  c.strokeStyle="rgba(255,210,63,.20)";c.lineWidth=2;
  for(let i=0;i<7;i++){c.beginPath();c.arc(w/2,h*.34,60+i*36,Math.PI,0);c.stroke();}
  for(let i=0;i<30;i++){const px=((i*107)%w+w)%w;
   const py=((i*83+sc*(.7+(i%4)*.25))%(h+60)+h+60)%(h+60)-30;
   v2DrawGlow(c,px,py,20,"#ffd23f",.30);
   c.fillStyle="#ffd23f";c.beginPath();
   c.ellipse(px,py,9,9*Math.abs(Math.cos(sc*.05+i))+.8,0,0,7);c.fill();
   c.strokeStyle="#c98a1c";c.lineWidth=2;c.stroke();
   c.fillStyle="#8a5a00";c.font="900 10px system-ui";c.textAlign="center";
   if(Math.abs(Math.cos(sc*.05+i))>.55)c.fillText("$",px,py+3.5);}
  // 슬롯 머신 실루엣
  const sx=w*.74,sy=h*.30;
  v2DrawGlow(c,sx,sy+50,110,"#e63946",.34);
  c.fillStyle="#2b2140";v2RR(c,sx-72,sy-58,144,168,18);c.fill();
  c.strokeStyle="#ffd23f";c.lineWidth=4;c.stroke();
  c.fillStyle="#fff6d8";v2RR(c,sx-56,sy-40,112,58,10);c.fill();
  c.fillStyle="#e63946";c.font="900 40px system-ui";c.textAlign="center";
  c.fillText("7 7 7",sx,sy+2);
  c.fillStyle="#ffd23f";c.beginPath();c.arc(sx,sy+58,24,0,7);c.fill();
  c.fillStyle="#8a5a00";c.font="900 26px system-ui";c.fillText("$",sx,sy+67);
  c.strokeStyle="#c8ccd8";c.lineWidth=6;c.lineCap="round";
  c.beginPath();c.moveTo(sx+72,sy-10);c.lineTo(sx+96,sy-52);c.stroke();
  c.fillStyle="#e63946";c.beginPath();c.arc(sx+98,sy-56,11,0,7);c.fill();
}else{ // marble 신화
  // 대리석 결 + 금박 광선 + 기둥
  c.strokeStyle="rgba(255,255,255,.15)";c.lineWidth=1.4;
  for(let i=0;i<12;i++){c.beginPath();let px=(i*89)%w,py=0;c.moveTo(px,py);
   while(py<h){py+=h/7;px+=Math.sin(i*3+py*.01)*26;c.lineTo(px,py);}c.stroke();}
  c.save();c.translate(w/2,h*.30); // 금박 후광 광선
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2+sc*.0006;
   c.strokeStyle=i%2?"rgba(242,193,78,.34)":"rgba(255,230,160,.20)";c.lineWidth=i%2?5:2.6;
   c.beginPath();c.moveTo(Math.cos(a)*58,Math.sin(a)*58);
   c.lineTo(Math.cos(a)*128,Math.sin(a)*128);c.stroke();}
  c.restore();
  v2DrawGlow(c,w/2,h*.30,120,"#f2c14e",.34);
  const pillar=(px)=>{c.fillStyle="rgba(238,230,214,.88)";c.fillRect(px,h*.34,30,h*.66);
   c.fillStyle="rgba(190,178,152,.95)";
   for(let i=0;i<4;i++)c.fillRect(px+4+i*7,h*.34,3,h*.66);
   c.fillStyle="#f2c14e";c.fillRect(px-5,h*.325,40,13);c.fillRect(px-5,h*.965,40,13);};
  pillar(14);pillar(w-44);
  c.fillStyle="rgba(238,230,214,.92)"; // 페디먼트
  c.beginPath();c.moveTo(4,h*.325);c.lineTo(w/2,h*.20);c.lineTo(w-4,h*.325);c.closePath();c.fill();
  c.fillStyle="#c9a86a";c.beginPath();c.arc(w/2,h*.285,13,0,7);c.fill();
 }
 if(opts.tint){c.save();c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;
  c.fillRect(0,0,w,h);c.restore();}
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
}
function drawFXV2(c,kind,x,y,s,t,col){col=col||V2_THEME.accent;
 if(kind==="shockwave"){const r=(t%60)/60*90*s;
  c.save();c.globalAlpha=1-(t%60)/60;c.strokeStyle=col;c.lineWidth=5*s;
  c.beginPath();c.arc(x,y,r,0,7);c.stroke();
  c.lineWidth=2.4*s;c.beginPath();c.arc(x,y,r*.68,0,7);c.stroke();c.restore();}
 else if(kind==="burst"){c.save();
  for(let i=0;i<18;i++){const a=i/18*Math.PI*2+t*.02,d=((t*3+i*13)%70)*s;
   c.fillStyle=i%3?col:"#ffffff";c.globalAlpha=1-d/(76*s);
   c.beginPath();c.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,(3.4-(i%3))*s,0,7);c.fill();}
  c.restore();}
 else if(kind==="trail"){for(let i=0;i<6;i++)
  v2DrawGlow(c,x-i*15*s,y+Math.sin(t*.3+i)*4,(20-i*2.6)*s,col,.42-i*.06);}
 else if(kind==="sparkle"){c.save();c.strokeStyle=col;c.lineWidth=2.4*s;c.lineCap="round";
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.04,r1=10*s,r2=(24+Math.sin(t*.2+i)*7)*s;
   c.beginPath();c.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);
   c.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);c.stroke();}
  c.restore();}
 else if(kind==="ring"){c.save();c.strokeStyle=col;c.lineWidth=4*s;
  c.beginPath();c.ellipse(x,y,54*s,17*s,Math.sin(t*.05)*.24,0,7);c.stroke();c.restore();}
}

function makeGameSpritesV2(V2data){
 const chars={};V2data.chars.forEach(ch=>chars[ch.id]=ch);
 const hero=V2data.chars[0],boss=V2data.chars[V2data.chars.length-1];
 return{
  version:2,theme:V2data.theme,characters:V2data.chars,emotions:V2_EMOTIONS.slice(),
  emotionNames:Object.assign({},V2_EMOTION_KO),
  chapters:V2data.chapters||[],
  drawPortrait:function(c,x,y,w,h,charId,emotion,opts){
   drawPortraitV2(c,x,y,w,h,chars[charId]||hero,emotion,opts);},
  drawHero:function(c,x,y,s,opts){drawHeroV2(c,x,y,s||1,hero,opts);},
  drawMonster:function(c,x,y,s,opts){opts=opts||{};
   const ch=V2data.chars[1+((opts.index||0)%Math.max(1,V2data.chars.length-2))]||hero;
   drawMonsterV2(c,x,y,s||1,ch,opts);},
  drawBoss:function(c,x,y,s,opts){drawBossV2(c,x,y,s||1,boss,opts);},
  drawBackground:function(c,w,h,chapterIndex,scroll,opts){
   const chap=(V2data.chapters||[])[chapterIndex||0];
   drawBackgroundV2(c,w,h,chap,scroll||0,opts);},
  drawFX:function(c,kind,x,y,s,t,col){drawFXV2(c,kind,x,y,s||1,t||0,col);},
  fxKinds:["shockwave","burst","trail","sparkle","ring"]
 };}

window.GameSpritesV2=makeGameSpritesV2({"theme": {"kind": "board", "accent": "#e63946", "accent2": "#ffd23f", "seal": "盤"}, "chars": [{"id": "haru", "name": "윤하루", "role": "말판 러너 · 주인공", "skin": "#f2c49b", "hair": "#33241a", "hairStyle": "spiky", "cloth": "#e63946", "trim": "#ffd23f", "eye": "#3a1c14", "bg1": "#fda085", "bg2": "#f6d365", "accessory": "scarf"}, {"id": "miro", "name": "미로", "role": "말판 지도 제작자 · 해설", "skin": "#e8b88a", "hair": "#5a3a8a", "hairStyle": "long", "cloth": "#1d3557", "trim": "#8ecae6", "eye": "#1d3557", "bg1": "#8ecae6", "bg2": "#fefae0", "accessory": "earring"}, {"id": "chip", "name": "칩", "role": "룰렛 칩 수집가 · 동료", "skin": "#c98a5e", "hair": "#1a1a2e", "hairStyle": "cap", "cloth": "#2ec4b6", "trim": "#ffd23f", "eye": "#241a12", "bg1": "#95d5b2", "bg2": "#fefae0", "accessory": "goggles"}, {"id": "roulette", "name": "룰렛", "role": "주사위 기사 · 운명의 기사", "skin": "#f7d7b8", "hair": "#e63946", "hairStyle": "slick", "cloth": "#457b9d", "trim": "#f1faee", "eye": "#1d3557", "bg1": "#a8dadc", "bg2": "#f1faee", "accessory": "chain"}, {"id": "joker", "name": "조커", "role": "카드술사 · 속임수의 달인", "skin": "#f2d7c9", "hair": "#6a1b9a", "hairStyle": "twin", "cloth": "#3c096c", "trim": "#ff9e00", "eye": "#5a189a", "bg1": "#5a189a", "bg2": "#ff9e00", "accessory": "mask"}, {"id": "queen", "name": "검은 퀸", "role": "체스 성채의 여왕", "skin": "#e8d8c8", "hair": "#14101f", "hairStyle": "long", "cloth": "#22223b", "trim": "#caf0f8", "eye": "#22223b", "bg1": "#495057", "bg2": "#caf0f8", "accessory": "crown"}, {"id": "kingmaker", "name": "킹메이커", "role": "보드 챔피언 · 말판의 지배자", "skin": "#f2c79b", "hair": "#ffd23f", "hairStyle": "slick", "cloth": "#6a1b9a", "trim": "#ffd23f", "eye": "#4a148c", "bg1": "#ff8fa3", "bg2": "#fff3b0", "accessory": "crown"}], "story": {"prologue": [["miro", "neutral", "이 도시의 지도는 종이가 아니라 말판이다. 칸을 밟는 자의 하루가 정해지고, 주사위가 그 운명을 굴린다."], ["haru", "determined", "나는 윤하루, 말판 러너. 남의 칸 위에서 평생 심부름만 하다 늙을 생각은 없어."], ["chip", "smile", "하루, 오늘도 별 칸만 노리는 거야? 룰렛 칩은 내가 챙길 테니, 넌 6만 굴려 줘."], ["roulette", "neutral", "주사위 기사 룰렛이다. 운명은 공평하다. 그래서 누구에게나 잔인하지."], ["haru", "angry", "공평하다고? 챔피언 말판의 칸은 전부 킹메이커 쪽으로만 기울어 있잖아!"], ["miro", "sad", "맞아. 십 년 전부터 말판의 규칙이 조금씩 바뀌었어. 역전 칸은 줄고, 함정 칸만 늘었지."], ["joker", "smile", "규칙을 바꾸는 손이 있다면, 그 손목을 잡는 카드도 있는 법이야, 꼬마 러너."], ["kingmaker", "neutral", "챔피언 벨트는 장식이 아니다. 벨트를 쥔 자가 다음 규칙을 쓴다. 도전하겠다면, 말판 끝까지 와라."]], "intro": [[["miro", "neutral", "입문 말판이야. 별·불·코인·회복·폭탄·워프, 여섯 가지 칸의 성질부터 몸에 익혀."], ["haru", "determined", "칸을 외우는 게 아니라 칸과 친해지는 거지. 첫 주사위, 간다!"]], [["chip", "surprised", "함정 정원이다! 가시 칸은 밟는 순간보다, 피했다고 안심한 순간이 더 위험해."], ["haru", "smile", "그럼 안심하지 않으면 돼. 정원지기 가시왕, 네 함정 설계도까지 가져가겠어."]], [["joker", "smile", "카드 카지노에 온 걸 환영해. 여기선 운도, 실력도, 전부 판돈이 되지."], ["haru", "determined", "판돈이 뭐든 좋아. 속임수 카드 한 장으로 내 운명을 접을 순 없어."]], [["queen", "neutral", "체스 성채에서는 한 수 앞이 아니라 열 수 앞을 보는 자만이 살아남는다."], ["haru", "neutral", "열 수 앞을 못 봐도, 지금 이 한 수를 진심으로 두면 길이 생기더라고요."]], [["miro", "determined", "챔피언 말판. 여기 칸 하나하나가 킹메이커의 규칙으로 짜여 있어. 마지막 판이야, 하루."], ["haru", "determined", "규칙이 기울어 있다면, 기울어진 말판 위에서 이기는 법을 보여 주겠어."]]], "boss": [[["roulette", "determined", "주사위 기사 룰렛, 운명의 검을 뽑겠다! 6이 나오면 네 승리, 1이 나오면 내 승리다."], ["haru", "surprised", "주사위 하나로 승부를 정하자고? …좋아, 그게 이 말판의 예의니까."], ["chip", "smile", "하루, 쫄지 마! 네 주사위는 이상하게 결정적인 순간에만 6이 뜨잖아!"]], [["miro", "angry", "정원지기 가시왕! 함정으로 러너들을 다치게 하는 게 네 정원의 규칙이야?"], ["haru", "determined", "가시는 피하는 게 아니라 밟고 넘는 거야. 설계도를 빼앗으면 정원도 열린다!"], ["chip", "neutral", "함정 칸 위치, 전부 표시했어. 이제 가시왕이 자기 함정에 걸릴 차례야."]], [["joker", "smile", "카드술사 조커의 무대야. 네 손패는 이미 내가 다 읽었어, 꼬마 러너."], ["haru", "angry", "읽었다면 이 카드도 봤겠네. 역전 카드는 마지막에 뒤집는 거야!"], ["joker", "surprised", "호오… 그 패, 내 덱에 없던 카드인데? 재미있어졌어, 정말로."]], [["queen", "determined", "검은 퀸 체스. 내 말들은 이미 네 도주로를 전부 막아 두었다."], ["haru", "determined", "도주로가 막혔다면 정면으로 뚫으면 돼요. 나이트처럼, 규칙 밖으로 뛰어서!"], ["queen", "surprised", "나이트의 도약… 말판의 규칙을 어기지 않고 규칙을 넘는 수라니."]], [["kingmaker", "angry", "보드 챔피언 킹메이커다. 벨트는 내 것, 규칙도 내 것, 이 말판의 내일도 내 것이다!"], ["haru", "determined", "내일은 누구의 것도 아니에요. 그래서 모두가 굴릴 수 있는 거고요!"], ["miro", "determined", "하루, 지금이야! 챔피언 말판의 중심 칸, 역전 칸이 열리고 있어!"]]], "clear": [[["roulette", "smile", "6이라니… 운명은 잔인하지만, 가끔은 정직하군. 입문 말판은 네 것이다, 하루."], ["haru", "smile", "기사님, 다음엔 주사위 없이도 승부해요. 그땐 제가 질지도 모르니까요."]], [["chip", "smile", "함정 설계도 확보! 이제 정원 칸들은 러너들한테 안전한 지름길이 될 거야."], ["haru", "neutral", "가시왕도 언젠가 알겠지. 정원은 가두는 곳이 아니라 쉬어 가는 곳이라는 걸."]], [["joker", "smile", "졌어, 졌어. 속임수의 달인이 역전 카드 한 장에 당하다니. 조커 카드는 네 거야."], ["haru", "smile", "조커, 당신은 왜 킹메이커 편에 선 거야? …대답은 다음 판에서 들을게."]], [["queen", "neutral", "체스 성채의 문을 열겠다. 킹메이커의 규칙은, 사실 우리 모두를 가두고 있었으니."], ["haru", "determined", "고마워요, 퀸. 마지막 말판에서, 모두가 자유롭게 움직이는 판을 만들게요."]], [["kingmaker", "hurt", "벨트가… 내 손에서… 규칙이, 무너지고 있어…"], ["haru", "determined", "무너지는 건 규칙이 아니라 독점이에요. 말판은 이제 모두의 거예요."]]], "ending": [["miro", "smile", "챔피언 벨트가 하루의 허리에 감겼다. 말판의 칸들이 오랜만에 고르게 빛나기 시작했어."], ["chip", "smile", "우와, 역전 칸이 돌아왔어! 이제 누구든 뒤집힐 수 있고, 누구든 뒤집을 수 있어!"], ["roulette", "neutral", "새 챔피언의 첫 규칙을 선포하라, 윤하루. 말판 전체가 듣고 있다."], ["haru", "determined", "첫 규칙은 하나만 정할게요. 규칙은, 챔피언 혼자 바꾸지 않는다."], ["queen", "smile", "현명한 수다. 성채의 말들도 그 규칙에 찬성표를 던지겠다."], ["joker", "smile", "후후, 판이 재미있어졌어. 다음 시즌, 내 카드로 다시 도전하러 올게."]], "trueEnding": [["miro", "surprised", "하루, 봐! 말판 중심에 숨겨져 있던 일곱 번째 칸이 열리고 있어. 전설의 6 칸이야!"], ["haru", "surprised", "전설의 6… 이 칸을 밟으면 원하는 운명을 하나 고를 수 있다고 했지."], ["kingmaker", "sad", "그 칸을 밟으면 너도 나처럼 된다. 운명을 고르는 자는, 결국 남의 운명까지 쥐게 돼."], ["haru", "determined", "그래서 밟지 않을 거예요. 대신 이 칸을, 모두에게 여는 칸으로 바꿀게요."], ["chip", "smile", "모두가 한 번씩 굴리는 칸! 대박 쿠폰보다 훨씬 값진데, 이거?"], ["roulette", "smile", "운명의 기사가 보증하지. 오늘부터 이 말판의 주사위는, 누구의 손에서도 공평하다."], ["haru", "smile", "자, 다들 주사위를 들어요. 다음 판은, 우리 모두가 챔피언인 판이에요!"]]}, "chapters": [{"name": "입문 말판", "sky": ["#8ecae6", "#fefae0"], "ground": "#e9c46a"}, {"name": "함정 정원", "sky": ["#95d5b2", "#fefae0"], "ground": "#74c69d"}, {"name": "카드 카지노", "sky": ["#5a189a", "#ff9e00"], "ground": "#7b2cbf"}, {"name": "체스 성채", "sky": ["#caf0f8", "#f8f9fa"], "ground": "#adb5bd"}, {"name": "챔피언 말판", "sky": ["#ff8fa3", "#fff3b0"], "ground": "#e5989b"}]});
