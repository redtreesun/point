/* 094-ugc-world V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt), tint/filter 옵션 지원 */
"use strict";
window.__V2_THEME={"kind": "blocks", "accent": "#35a7ff", "accent2": "#ff5964", "seal": "創"};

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

 if(acc==="glasses"){c.strokeStyle="#1d3557";c.lineWidth=3.4*u;
  [-1,1].forEach(s=>{v2RR(c,fx+s*eyeDX-fr*.30,eyeY-fr*.30,fr*.60,fr*.56,fr*.16);c.stroke();});
  c.beginPath();c.moveTo(fx-fr*.12,eyeY-fr*.10);c.lineTo(fx+fr*.12,eyeY-fr*.10);c.stroke();
  c.fillStyle="rgba(160,220,255,.18)";
  [-1,1].forEach(s=>{v2RR(c,fx+s*eyeDX-fr*.30,eyeY-fr*.30,fr*.60,fr*.56,fr*.16);c.fill();});}
 if(acc==="eyepatch"){c.fillStyle="#14151f";c.beginPath();
  c.ellipse(fx+eyeDX,eyeY,fr*.34,fr*.30,-.2,0,7);c.fill();
  c.strokeStyle="#14151f";c.lineWidth=4*u;c.beginPath();
  c.moveTo(fx-fr*.95,fy-fr*.85);c.lineTo(fx+fr*.95,fy-fr*.05);c.stroke();
  c.fillStyle=ch.trim;c.beginPath();c.arc(fx+eyeDX,eyeY,fr*.09,0,7);c.fill();}
 if(acc==="antenna"){c.strokeStyle=ch.trim;c.lineWidth=3.4*u;c.beginPath();
  c.moveTo(fx+fr*.55,fy-fr*.95);c.quadraticCurveTo(fx+fr*.95,fy-fr*1.45,fx+fr*1.05,fy-fr*1.70);c.stroke();
  if(typeof v2DrawGlow==="function"&&ch.trim.startsWith("#"))v2DrawGlow(c,fx+fr*1.05,fy-fr*1.74,fr*.42,ch.trim,.8);
  c.fillStyle=ch.trim;c.beginPath();c.arc(fx+fr*1.05,fy-fr*1.74,fr*.15,0,7);c.fill();}
 if(acc==="chef"){c.fillStyle="#ffffff";c.strokeStyle="rgba(0,0,0,.18)";c.lineWidth=2*u;
  v2RR(c,fx-fr*.78,fy-fr*1.28,fr*1.56,fr*.52,fr*.14);c.fill();c.stroke();
  [[-.55,-1.42],[0,-1.58],[.55,-1.42]].forEach(q=>{c.beginPath();
   c.arc(fx+q[0]*fr,fy+q[1]*fr,fr*.40,0,7);c.fill();c.stroke();});
  c.fillStyle=ch.trim;c.fillRect(fx-fr*.78,fy-fr*.86,fr*1.56,fr*.13);}
 if(acc==="bowtie"){c.fillStyle=ch.trim;
  c.beginPath();c.moveTo(cx,y+h*.715);c.lineTo(cx-w*.11,y+h*.675);c.lineTo(cx-w*.11,y+h*.755);c.closePath();c.fill();
  c.beginPath();c.moveTo(cx,y+h*.715);c.lineTo(cx+w*.11,y+h*.675);c.lineTo(cx+w*.11,y+h*.755);c.closePath();c.fill();
  c.beginPath();c.arc(cx,y+h*.715,fr*.13,0,7);c.fill();}
 if(acc==="badge"){c.fillStyle="#ffd94e";c.strokeStyle="#c98a1c";c.lineWidth=2*u;
  c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?fr*.13:fr*.26;
   const px=cx-w*.24+Math.cos(a)*r,py=y+h*.82+Math.sin(a)*r;
   i===0?c.moveTo(px,py):c.lineTo(px,py);}c.closePath();c.fill();c.stroke();}
 if(acc==="rose"){c.strokeStyle="#2e7d32";c.lineWidth=3.4*u;c.beginPath();
  c.moveTo(cx-w*.26,y+h*.92);c.quadraticCurveTo(cx-w*.30,y+h*.82,cx-w*.24,y+h*.76);c.stroke();
  c.fillStyle="#e63946";for(let i=0;i<5;i++){const a=i/5*Math.PI*2;
   c.beginPath();c.arc(cx-w*.24+Math.cos(a)*fr*.11,y+h*.72+Math.sin(a)*fr*.11,fr*.12,0,7);c.fill();}
  c.fillStyle="#ff8fa3";c.beginPath();c.arc(cx-w*.24,y+h*.72,fr*.09,0,7);c.fill();}
 if(acc==="wrench"){c.save();c.translate(cx+w*.36,y+h*.84);c.rotate(.7);
  c.strokeStyle="#9aa5b1";c.lineWidth=7*u;c.lineCap="round";
  c.beginPath();c.moveTo(0,0);c.lineTo(0,-h*.26);c.stroke();
  c.strokeStyle="#c8ccd8";c.lineWidth=6*u;c.beginPath();
  c.arc(0,-h*.30,w*.055,Math.PI*.75,Math.PI*2.15);c.stroke();c.restore();}
 if(acc==="spoon"){c.save();c.translate(cx+w*.36,y+h*.86);c.rotate(-.55);
  c.strokeStyle="#c8ccd8";c.lineWidth=5*u;c.lineCap="round";
  c.beginPath();c.moveTo(0,0);c.lineTo(0,-h*.24);c.stroke();
  c.fillStyle="#e8ecf4";c.beginPath();c.ellipse(0,-h*.30,w*.05,h*.055,0,0,7);c.fill();
  c.fillStyle="rgba(160,170,190,.6)";c.beginPath();c.ellipse(0,-h*.30,w*.032,h*.038,0,0,7);c.fill();c.restore();}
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
 else if(V2_THEME.kind==="blocks"){ // 렌치
  c.save();c.translate(15,13);c.rotate(-.9);c.strokeStyle="#9aa5b1";c.lineWidth=6;c.lineCap="round";
  c.beginPath();c.moveTo(0,10);c.lineTo(0,-24);c.stroke();
  c.strokeStyle="#d8dce8";c.lineWidth=5.4;c.beginPath();c.arc(0,-30,9,Math.PI*.7,Math.PI*2.2);c.stroke();
  c.restore();v2DrawGlow(c,30,-16,15,V2_THEME.accent,.55);}
 else if(V2_THEME.kind==="noir"){ // 리볼버 + 머즐 글로우
  c.fillStyle="#22222e";v2RR(c,12,7,26,7,3);c.fill();v2RR(c,14,12,8,13,3);c.fill();
  c.fillStyle=ch.trim;c.beginPath();c.arc(24,10.5,4.6,0,7);c.fill();
  v2DrawGlow(c,44,10,13,"#ffd98a",.75);}
 else if(V2_THEME.kind==="popart"){ // 프라이팬
  c.strokeStyle="#3a2b4d";c.lineWidth=5;c.lineCap="round";
  c.beginPath();c.moveTo(13,12);c.lineTo(28,4);c.stroke();
  c.fillStyle="#2b2b3a";c.beginPath();c.ellipse(42,0,17,12,-.3,0,7);c.fill();
  c.fillStyle="#45455c";c.beginPath();c.ellipse(42,-1.5,13.5,9,-.3,0,7);c.fill();
  c.fillStyle="#ffffff";c.beginPath();c.ellipse(40,-3,7,5,-.3,0,7);c.fill();
  c.fillStyle="#ffb703";c.beginPath();c.arc(40,-3.5,3.4,0,7);c.fill();}
 else{c.fillStyle=ch.trim;v2RR(c,11,6,20,11,5);c.fill();
  v2DrawGlow(c,34,11,15,V2_THEME.accent,.8);}
 c.restore();
 // 머리 (초상화 축소 재사용 대신 간략형)
 c.fillStyle=ch.skin;c.beginPath();c.ellipse(0,-86,15,17,0,0,7);c.fill();
 c.fillStyle=ch.hair;c.beginPath();c.ellipse(0,-96,16,11,0,Math.PI,0);c.closePath();c.fill();
 if(ch.hairStyle==="topknot"){c.beginPath();c.arc(0,-108,6,0,7);c.fill();}
 if(ch.hairStyle==="long"||ch.hairStyle==="twin"){c.fillRect(-17,-98,6,34);c.fillRect(11,-98,6,34);}
 if(V2_THEME.kind==="blocks"&&ch.hairStyle==="cap"){c.fillStyle=ch.trim;
  c.beginPath();c.ellipse(4,-94,19,5.4,0,0,Math.PI);c.fill();}
 if(V2_THEME.kind==="noir"){c.fillStyle="#1a1a26";
  c.beginPath();c.ellipse(0,-97,23,6,0,0,7);c.fill();v2RR(c,-14,-116,28,19,6);c.fill();
  c.fillStyle=ch.trim;c.fillRect(-14,-101,28,5);}
 if(V2_THEME.kind==="popart"&&ch.accessory==="chef"){c.fillStyle="#ffffff";
  v2RR(c,-15,-108,30,13,5);c.fill();
  [[-10,-110],[0,-116],[10,-110]].forEach(q=>{c.beginPath();c.arc(q[0],q[1],9,0,7);c.fill();});
  c.fillStyle=ch.trim;c.fillRect(-15,-99,30,4);}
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
 }else if(V2_THEME.kind==="blocks"){ // 버그 로봇: 글리치 블록 몸통 + 안테나
  const gl=Math.sin(t*.9+(opts.seed||0))>0.86?4:0;
  c.fillStyle=ch.cloth;v2RR(c,-19+gl,-72,38,44,8);c.fill();
  c.fillStyle=v2Shade(ch.cloth.startsWith("#")?ch.cloth:"#444444",.7);
  v2RR(c,-19+gl,-72,38,13,8);c.fill();
  c.fillStyle=ch.trim;c.fillRect(-13+gl,-52,26,6);
  c.fillStyle="#0b0b18";v2RR(c,-14+gl,-66,28,17,5);c.fill();
  c.fillStyle="#6bf178";c.fillRect(-9+gl,-60,6,6);c.fillRect(4+gl,-60,6,6);
  c.fillStyle="#ff5964";c.fillRect(-4+gl,-43,9,3.4);
  c.strokeStyle=ch.trim;c.lineWidth=3.4;c.lineCap="round";
  c.beginPath();c.moveTo(0,-72);c.lineTo(7,-90);c.stroke();
  v2DrawGlow(c,8,-93,13,ch.trim.startsWith("#")?ch.trim:"#ff5964",.8);
  c.fillStyle=ch.trim;c.beginPath();c.arc(8,-93,4.4,0,7);c.fill();
  c.strokeStyle=v2Shade(ch.cloth.startsWith("#")?ch.cloth:"#444444",.6);c.lineWidth=8;
  const st2=Math.sin(t*.3+(opts.seed||0))*6;
  c.beginPath();c.moveTo(-8,-28);c.lineTo(-10+st2,-2);c.moveTo(8,-28);c.lineTo(10-st2,-2);c.stroke();
  c.strokeStyle=ch.skin;c.lineWidth=7.4;
  c.beginPath();c.moveTo(17,-62);c.lineTo(30,-44+Math.sin(t*.24)*5);c.stroke();
  c.fillStyle="rgba(107,241,120,.85)";
  c.fillRect(-26,-84+((t*2)%26),5,5);c.fillRect(20,-58+((t*3)%20),4,4);
 }else if(V2_THEME.kind==="popart"){ // 폭탄고추/재료 몬스터
  const sq=1+Math.sin(t*.22+(opts.seed||0))*.06;
  c.scale(1,sq);
  c.fillStyle=ch.cloth;c.beginPath();
  c.moveTo(0,-96);c.quadraticCurveTo(30,-88,27,-46);c.quadraticCurveTo(24,-12,2,-4);
  c.quadraticCurveTo(-24,-12,-27,-46);c.quadraticCurveTo(-30,-88,0,-96);c.fill();
  c.fillStyle=v2Shade(ch.cloth.startsWith("#")?ch.cloth:"#c9184a",.72);
  c.beginPath();c.moveTo(8,-94);c.quadraticCurveTo(30,-86,27,-46);c.quadraticCurveTo(24,-12,2,-4);
  c.quadraticCurveTo(12,-40,8,-94);c.fill();
  c.strokeStyle="#2e7d32";c.lineWidth=6;c.lineCap="round";
  c.beginPath();c.moveTo(0,-94);c.quadraticCurveTo(4,-108,14,-112);c.stroke();
  c.fillStyle="#37c978";c.beginPath();c.ellipse(0,-93,17,7,0,0,7);c.fill();
  c.fillStyle="#ffffff";c.beginPath();c.ellipse(-9,-62,7.4,9,0,0,7);c.fill();
  c.beginPath();c.ellipse(10,-62,7.4,9,0,0,7);c.fill();
  c.fillStyle="#1b1430";c.beginPath();c.arc(-7,-60,3.4,0,7);c.fill();
  c.beginPath();c.arc(12,-60,3.4,0,7);c.fill();
  c.strokeStyle="#1b1430";c.lineWidth=3.2;
  c.beginPath();c.moveTo(-16,-76);c.lineTo(-3,-70);c.moveTo(17,-76);c.lineTo(4,-70);c.stroke();
  c.fillStyle="#7c2d3e";c.beginPath();c.ellipse(1,-38,10,7,0,0,7);c.fill();
  c.fillStyle="#ffffff";c.fillRect(-7,-44,16,4.6);
  c.strokeStyle=ch.skin;c.lineWidth=7.4;
  c.beginPath();c.moveTo(24,-52);c.lineTo(38,-38+Math.sin(t*.26)*5);c.stroke();
  v2DrawGlow(c,0,-52,44,V2_THEME.accent2,.28);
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
  if(V2_THEME.kind==="noir"){c.fillStyle="#14151f";
   c.beginPath();c.ellipse(0,-95,23,6,0,0,7);c.fill();v2RR(c,-14,-114,28,19,6);c.fill();
   c.fillStyle=ch.trim;c.fillRect(-14,-99,28,5);
   c.fillStyle="rgba(230,57,70,.9)";c.beginPath();
   c.moveTo(-4,-66);c.lineTo(6,-66);c.lineTo(1,-46);c.closePath();c.fill();}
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
 }else if(V2_THEME.kind==="blocks"){
  // 미로 도형 + 그래피티 스프레이 + 블록 타워 패럴랙스 + 그리드 바닥
  const shapes=["#ff5964","#35a7ff","#ffd23f","#6bf178","#c77dff"];
  for(let layer=0;layer<3;layer++){const sp=.08+layer*.14,base=h*(.66+layer*.10);
   for(let i=0;i<7;i++){const bw=w*.13,bh=h*(.16+((i*37+layer*19)%40)/130);
    const bx=((i*(w/6.2)-sc*sp)%(w+bw)+(w+bw))%(w+bw)-bw;
    c.fillStyle=shapes[(i+layer)%5];c.globalAlpha=.30+layer*.24;
    v2RR(c,bx,base-bh,bw,bh,7);c.fill();c.globalAlpha=1;
    c.strokeStyle="rgba(20,20,40,.35)";c.lineWidth=2.4;v2RR(c,bx,base-bh,bw,bh,7);c.stroke();
    c.fillStyle="rgba(255,255,255,.75)";
    for(let wy=0;wy<3;wy++)for(let wx=0;wx<3;wx++)
     if((i+wx+wy+layer)%3)c.fillRect(bx+9+wx*bw*.30,base-bh+11+wy*bh*.28,bw*.17,bh*.15);}}
  // 미로 원·삼각·물결·아치
  c.save();c.translate(w*.80,h*.20);
  c.fillStyle="#ffd23f";c.beginPath();c.arc(0,0,h*.085,0,7);c.fill();
  c.fillStyle="#ff5964";c.beginPath();c.arc(0,0,h*.085,Math.PI*.5,Math.PI*1.5);c.fill();
  c.strokeStyle="#1d3557";c.lineWidth=3.4;c.beginPath();c.arc(0,0,h*.085,0,7);c.stroke();c.restore();
  c.fillStyle="#35a7ff";c.beginPath();
  c.moveTo(w*.10,h*.30);c.lineTo(w*.20,h*.13);c.lineTo(w*.30,h*.30);c.closePath();c.fill();
  c.strokeStyle="#1d3557";c.lineWidth=3.2;c.stroke();
  c.strokeStyle="#6bf178";c.lineWidth=6;c.lineCap="round";c.beginPath();
  for(let px=0;px<=w*.34;px+=8){const py=h*.42+Math.sin(px*.045+sc*.01)*9;
   px===0?c.moveTo(w*.06+px,py):c.lineTo(w*.06+px,py);}c.stroke();
  c.strokeStyle="#c77dff";c.lineWidth=9;c.beginPath();
  c.arc(w*.55,h*.34,w*.075,Math.PI,0);c.stroke();
  // 그래피티 스프레이 도트
  for(let i=0;i<130;i++){const px=(i*83)%w,py=(i*47)%(h*.62);
   c.fillStyle=shapes[i%5];c.globalAlpha=.16+(i%4)*.07;
   c.beginPath();c.arc(px,py,1.4+(i%4),0,7);c.fill();}
  c.globalAlpha=1;
  // 블록 그리드 바닥
  c.fillStyle=(chap&&chap.ground)||"#a7c957";c.fillRect(0,h*.80,w,h*.20);
  c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=2;
  for(let i=0;i<=10;i++){c.beginPath();c.moveTo(i*w/10-((sc*.5)%(w/10)),h*.80);
   c.lineTo(i*w/10-w*.06-((sc*.5)%(w/10)),h);c.stroke();}
  for(let i=0;i<4;i++){const yy=h*.80+Math.pow(i/3,1.6)*h*.20;
   c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();}
  v2DrawGlow(c,w*.5,h*.16,h*.30,V2_THEME.accent,.20);
 }else if(V2_THEME.kind==="noir"){
  // 누아르 하프톤 + 달 + 건물 실루엣 2층 + 가로등 + 비 + 탱고 붉은 대각 띠
  c.fillStyle="rgba(255,255,255,.10)";
  for(let gy=0;gy<11;gy++)for(let gx=0;gx<11;gx++){
   const r=.8+((gx*gy)%4)*.85;
   c.beginPath();c.arc(18+gx*(w-36)/10,20+gy*h*.055,r,0,7);c.fill();}
  v2DrawGlow(c,w*.80,h*.17,h*.26,"#dfe6ff",.5);
  c.fillStyle="#eef1ff";c.beginPath();c.arc(w*.80,h*.17,h*.075,0,7);c.fill();
  c.fillStyle="rgba(180,190,220,.55)";
  c.beginPath();c.arc(w*.78,h*.15,h*.018,0,7);c.fill();
  c.beginPath();c.arc(w*.825,h*.20,h*.014,0,7);c.fill();
  const buildings=(base,col,sp,seed,winA)=>{let bx=-((sc*sp)%90);
   for(let i=0;bx<w+90;i++){const bw=54+((i*41+seed)%46),bh=h*(.24+((i*67+seed)%30)/100);
    c.fillStyle=col;c.fillRect(bx,base-bh,bw,bh+h*.2);
    c.fillStyle="rgba(255,217,138,"+winA+")";
    for(let wy=0;wy<6;wy++)for(let wx=0;wx<3;wx++)
     if((i*3+wx*7+wy*5+seed)%4===0)
      c.fillRect(bx+8+wx*(bw-18)/2.4,base-bh+12+wy*bh*.15,7,10);
    bx+=bw+7;}};
  buildings(h*.82,"rgba(26,26,46,.72)",.10,13,.5);
  buildings(h*.90,"rgba(12,12,24,.94)",.26,47,.9);
  // 탱고 포스터 붉은 대각 띠
  c.save();c.translate(w/2,h*.30);c.rotate(-.16);
  c.fillStyle="rgba(230,57,70,.30)";c.fillRect(-w*.62,-h*.045,w*1.24,h*.09);
  c.fillStyle="rgba(199,125,255,.22)";c.fillRect(-w*.62,h*.055,w*1.24,h*.03);c.restore();
  // 가로등
  [-1,1].forEach(sd=>{const lx=sd<0?w*.09:w*.91;
   v2DrawGlow(c,lx,h*.52,h*.17,"#ffd98a",.55);
   c.strokeStyle="#0c0c18";c.lineWidth=5;c.lineCap="round";
   c.beginPath();c.moveTo(lx,h*.94);c.lineTo(lx,h*.52);c.stroke();
   c.fillStyle="#ffe9b0";c.beginPath();c.arc(lx,h*.50,8.5,0,7);c.fill();
   c.strokeStyle="#0c0c18";c.lineWidth=2.6;c.stroke();});
  // 비
  c.strokeStyle="rgba(190,210,255,.34)";c.lineWidth=1.6;c.lineCap="round";
  for(let i=0;i<46;i++){const px=((i*61+sc*1.4)%(w+40))-20,py=(i*89+sc*2.2)%h;
   c.beginPath();c.moveTo(px,py);c.lineTo(px-6,py+17);c.stroke();}
  c.fillStyle=(chap&&chap.ground)||"#3d405b";c.fillRect(0,h*.90,w,h*.10);
  c.strokeStyle="rgba(255,255,255,.16)";c.lineWidth=2;
  for(let i=0;i<6;i++){c.beginPath();
   c.ellipse(w*(.1+i*.16),h*.945,w*.055,h*.016,0,0,7);c.stroke();}
 }else if(V2_THEME.kind==="popart"){
  // 팝아트 벤데이 도트 + 방사선 + 재료 아이콘 + 체크 바닥
  c.save();c.translate(w/2,h*.42);
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2+sc*.0004;
   c.fillStyle=i%2?"rgba(255,255,255,.20)":"rgba(255,210,63,.20)";
   c.beginPath();c.moveTo(0,0);
   c.arc(0,0,Math.max(w,h)*.78,a,a+Math.PI/24);c.closePath();c.fill();}
  c.restore();
  c.fillStyle="rgba(124,45,62,.20)";
  for(let gy=0;gy<12;gy++)for(let gx=0;gx<12;gx++){
   const r=1.6+((gx+gy)%3)*1.5;
   c.beginPath();c.arc(16+gx*(w-32)/11+(gy%2)*9,18+gy*h*.062,r,0,7);c.fill();}
  const ing=(kind,x,y,s,bob)=>{const yy=y+Math.sin(sc*.012+bob)*7;c.save();c.translate(x,yy);c.scale(s,s);
   if(kind===0){c.fillStyle="#e63946";c.beginPath();c.arc(0,0,26,0,7);c.fill();
    c.fillStyle="rgba(255,255,255,.5)";c.beginPath();c.ellipse(-9,-10,8,5,-.6,0,7);c.fill();
    c.fillStyle="#37c978";c.beginPath();c.ellipse(0,-25,13,6,0,0,7);c.fill();
    c.strokeStyle="#2e7d32";c.lineWidth=4;c.beginPath();c.moveTo(0,-27);c.lineTo(4,-36);c.stroke();}
   else if(kind===1){c.fillStyle="#ffd23f";c.beginPath();
    c.moveTo(-30,14);c.lineTo(30,14);c.lineTo(30,-16);c.closePath();c.fill();
    c.fillStyle="#f4a261";[[-12,4,6],[8,-4,5],[16,7,4]].forEach(q=>{
     c.beginPath();c.arc(q[0],q[1],q[2],0,7);c.fill();});}
   else if(kind===2){c.fillStyle="#ffffff";c.beginPath();c.ellipse(0,0,30,21,.2,0,7);c.fill();
    c.fillStyle="#ffb703";c.beginPath();c.arc(2,-2,12,0,7);c.fill();
    c.fillStyle="rgba(255,255,255,.65)";c.beginPath();c.arc(-2,-7,4,0,7);c.fill();}
   else{c.fillStyle="#ff8fa3";c.beginPath();
    c.moveTo(0,26);c.quadraticCurveTo(-26,4,-16,-14);c.quadraticCurveTo(-6,-26,0,-14);
    c.quadraticCurveTo(6,-26,16,-14);c.quadraticCurveTo(26,4,0,26);c.fill();}
   c.restore();};
  ing(0,w*.14,h*.22,1,0);ing(1,w*.86,h*.20,1.05,2);ing(2,w*.76,h*.46,.9,4);
  ing(3,w*.22,h*.50,.85,1);ing(0,w*.50,h*.13,.7,3);
  // 별표 버스트
  c.save();c.translate(w*.90,h*.62);c.rotate(Math.sin(sc*.01)*.14);
  c.fillStyle="#ffd23f";c.strokeStyle="#7c2d3e";c.lineWidth=3;c.beginPath();
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=i%2?h*.045:h*.085;
   const px=Math.cos(a)*r,py=Math.sin(a)*r;
   i===0?c.moveTo(px,py):c.lineTo(px,py);}c.closePath();c.fill();c.stroke();
  c.fillStyle="#7c2d3e";c.font="900 "+Math.round(h*.045)+"px system-ui";
  c.textAlign="center";c.fillText("맛!",0,h*.017);c.restore();
  // 체크 바닥
  const fy=h*.84,cell=w/9;
  for(let r2=0;r2<3;r2++)for(let cx2=-1;cx2<10;cx2++){
   c.fillStyle=(r2+cx2)%2?"rgba(255,255,255,.88)":"rgba(43,43,58,.88)";
   const off=((sc*.6)%cell);
   c.fillRect(cx2*cell-off,fy+r2*h*.055,cell,h*.055);}
  v2DrawGlow(c,w/2,h*.30,h*.34,V2_THEME.accent,.18);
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

window.GameSpritesV2=makeGameSpritesV2({"theme": {"kind": "blocks", "accent": "#35a7ff", "accent2": "#ff5964", "seal": "創"}, "chars": [{"id": "momo", "name": "모모", "role": "월드 크리에이터", "skin": "#f2c79b", "hair": "#33241a", "hairStyle": "cap", "cloth": "#35a7ff", "trim": "#ffd23f", "eye": "#1d3557", "bg1": "#a8dadc", "bg2": "#f4fbff", "accessory": "glasses"}, {"id": "pico", "name": "피코", "role": "튜토리얼 요정·운영자", "skin": "#ffe0bd", "hair": "#ff8fab", "hairStyle": "twin", "cloth": "#6bf178", "trim": "#1d6f8e", "eye": "#14532d", "bg1": "#d8f3dc", "bg2": "#f4fbff", "accessory": "headset"}, {"id": "brick", "name": "브릭", "role": "전설의 건축가", "skin": "#e8b48c", "hair": "#5a3a22", "hairStyle": "beard", "cloth": "#e76f51", "trim": "#ffd23f", "eye": "#3a2418", "bg1": "#ffe5b4", "bg2": "#fff3e0", "accessory": "badge"}, {"id": "neon", "name": "네온", "role": "네온 시티 맵 디자이너", "skin": "#f2c79b", "hair": "#4361ee", "hairStyle": "spiky", "cloth": "#141432", "trim": "#4cc9f0", "eye": "#4cc9f0", "bg1": "#0f0f2e", "bg2": "#4361ee", "accessory": "visor"}, {"id": "mag", "name": "마그", "role": "용암 공장장", "skin": "#d99a6c", "hair": "#8a8d93", "hairStyle": "bald", "cloth": "#6a040f", "trim": "#ffba08", "eye": "#370617", "bg1": "#370617", "bg2": "#dc2f02", "accessory": "beard"}, {"id": "glitch", "name": "글리치", "role": "버그 대장", "skin": "#c8f7c5", "hair": "#052e16", "hairStyle": "spiky", "cloth": "#14532d", "trim": "#6bf178", "eye": "#6bf178", "bg1": "#0b2b1a", "bg2": "#1d6f4e", "accessory": "antenna"}, {"id": "deleter", "name": "디리터", "role": "월드를 지우는 자", "skin": "#e8e0f0", "hair": "#2b2b3a", "hairStyle": "hood", "cloth": "#3a1c5c", "trim": "#c77dff", "eye": "#c77dff", "bg1": "#1a0f2e", "bg2": "#5a189a", "accessory": "mask"}], "story": {"prologue": [["pico", "smile", "모모! 오늘도 새 월드 지으러 왔구나. 튜토리얼 월드는 언제나 네 편이야!"], ["momo", "determined", "터렛부터 깔고, 가시로 길목을 막고… 오늘은 함정 콤보를 완성하겠어."], ["glitch", "angry", "삐빅! 크리에이터 발견. 이 월드는 오늘 밤 삭제 목록에 올랐다!"], ["momo", "surprised", "삭제 목록? 내가 3년을 가꾼 월드가 왜 지워져야 하는데!"], ["pico", "sad", "서버 용량이 모자라대. 오래된 월드부터 지운다는 공지가 떴어…"], ["momo", "determined", "그럼 증명하면 돼. 이 월드가 아직 살아 있다는 걸, 설계의 힘으로!"]], "intro": [[["pico", "neutral", "첫 구역, 튜토리얼 월드. 터렛 코어부터 배치해 봐, 모모."], ["momo", "smile", "부품은 넉넉해. 적이 몰려올 길목에 가시를 깔면 구경하는 맛이 나지."], ["glitch", "determined", "버그 군단, 진격! 삭제 도장을 찍어라!"]], [["brick", "smile", "사막 샌드박스에 온 걸 환영하네, 젊은 크리에이터."], ["brick", "neutral", "모래는 무너지기 쉬워. 그래서 함정 콤보를 실험하기엔 최고지."], ["momo", "determined", "폭발통에 자석 코일… 브릭 씨의 설계도를 빌리겠습니다!"]], [["neon", "smile", "네온 시티 맵에 어서 와. 내 간판, 멋지지?"], ["neon", "surprised", "잠깐, 해커 퀸 바이러스가 내 맵의 자석장을 해킹했어!"], ["momo", "determined", "자석장으로 끌어모으는 건 내 특기야. 역으로 이용해 주지!"]], [["mag", "angry", "용암 공장은 내 자랑이다! 누가 코어를 폭주시켰나!"], ["momo", "neutral", "폭발통 연쇄 반응이 답이에요. 공장장님, 부품 좀 빌릴게요."], ["mag", "determined", "좋다. 대신 공장을 잿더미로 만들면 렌치로 혼날 줄 알아라."]], [["pico", "surprised", "명예의 전당이야… 역대 최고의 맵들이 전시된 곳."], ["deleter", "neutral", "여기까지 왔군, 크리에이터. 마지막 월드를 지울 시간이다."], ["momo", "determined", "디리터. 오늘은 지우는 손보다 지키는 설계가 빠를 거야."]]], "boss": [[["glitch", "angry", "버그 대장 글리치, 등장! 네 터렛 따위 오류로 만들어 주마!"], ["momo", "smile", "오류도 설계의 일부야. 함정방으로 들어와 봐."], ["pico", "determined", "모모, 저 녀석은 삭제 도장을 휘둘러. 대시로 피해!"]], [["brick", "sad", "모래 골렘 샌드킹… 내 첫 샌드박스를 점령한 녀석이지."], ["momo", "determined", "점령자는 함정으로 몰아넣으면 돼요. 길목을 보세요."], ["brick", "smile", "허허, 설계가 살아 있군. 가라, 젊은 크리에이터!"]], [["neon", "angry", "바이러스! 내 네온 간판을 꺼뜨린 대가는 치러야지!"], ["momo", "neutral", "해커 퀸, 시스템 침입은 여기까지야."], ["neon", "determined", "모모, 자석 코일을 최대 출력으로! 내가 간판을 다시 켤게!"]], [["mag", "surprised", "용암 로봇 마그마가 코어와 합쳐졌어! 공장이 통째로 폭주한다!"], ["momo", "determined", "폭발통을 연쇄로 터뜨리면 코어의 열을 빼앗을 수 있어요."], ["mag", "angry", "내 공장을 건드린 놈은 녹여 버려라, 모모!"]], [["deleter", "neutral", "나는 악이 아니다. 용량은 유한하고, 잊힌 월드는 짐일 뿐."], ["momo", "angry", "잊힌 게 아니야! 누군가의 3년이 여기 살아 있어!"], ["deleter", "determined", "그럼 보여 다오. 이 월드가 남을 자격이 있는지."]]], "clear": [[["glitch", "hurt", "삐… 삑… 함정방 설계, 인정한다… 삭제 도장, 반납…"], ["pico", "smile", "튜토리얼 월드 사수 성공! 삭제 목록에서 첫 줄이 지워졌어!"], ["momo", "smile", "봤지? 설계의 힘은 구경하는 맛에서 완성되는 거야."]], [["brick", "smile", "샌드킹이 모래로 돌아갔군. 샌드박스는 다시 아이들 차지야."], ["momo", "neutral", "브릭 씨, 삭제 목록은 누가 정하는 거예요?"], ["brick", "sad", "아무도 묻지 않지. 오래됐다는 이유만으로 지워지는 게야."]], [["neon", "smile", "네온 간판 점등! 시티 맵의 밤이 돌아왔어!"], ["neon", "neutral", "모모, 바이러스가 남긴 로그를 봤어. 삭제 명령은 자동이었어."], ["momo", "surprised", "자동? 그럼 디리터도 누군가의 명령을 따르는 거야?"]], [["mag", "smile", "공장 재가동! 용암은 다시 부품이 되는구나."], ["mag", "neutral", "디리터 놈도 한때는 크리에이터였다는 소문이 있어."], ["momo", "sad", "자기 월드를 지워 본 사람이, 남의 월드를 지우는 일을 맡은 거네…"]], [["deleter", "hurt", "설계가… 나를 이겼군. 삭제 명령을 거둘 수 없다, 크리에이터."], ["momo", "determined", "거둘 필요 없어. 지우는 대신, 남기는 방법을 보여 줄게."], ["pico", "surprised", "모모, 명예의 전당의 모든 맵이 빛나기 시작했어!"]]], "ending": [["deleter", "sad", "명령은 멈췄다. 하지만 용량은 여전히 모자라다."], ["momo", "neutral", "그럼 압축하면 돼. 맵의 설계도만 남기면 용량은 백분의 일이야."], ["brick", "smile", "설계도가 있으면 언제든 다시 지을 수 있지. 그게 건축가의 지혜야."], ["neon", "smile", "네온 시티가 아카이브 서버를 열게. 모두의 월드를 전시하자!"], ["momo", "smile", "전설의 월드 크리에이터라니. 내 맵이 명예의 전당에 올랐어!"]], "trueEnding": [["glitch", "smile", "삐빅! 버그 군단, 아카이브 경비대로 전직 완료!"], ["deleter", "surprised", "나에게… 새 임무를 주는 건가? 지우는 자에게 남기는 일을?"], ["momo", "smile", "디리터, 당신은 누구보다 월드의 무게를 알아. 아카이브의 문지기가 돼 줘."], ["pico", "smile", "삭제 목록이 보존 목록으로 바뀌었어! 오래된 월드부터 전시한대!"], ["mag", "smile", "공장 부품으로 아카이브 선반을 만들겠다. 용암으로 단단하게!"], ["momo", "determined", "월드는 지워지는 게 아니야. 다음 크리에이터에게 건네지는 거지."]]}, "chapters": [{"name": "튜토리얼 월드", "sky": ["#8ecae6", "#e0fbfc"], "ground": "#a7c957"}, {"name": "사막 샌드박스", "sky": ["#ffb703", "#ffe5b4"], "ground": "#e9c46a"}, {"name": "네온 시티 맵", "sky": ["#0f0f2e", "#4361ee"], "ground": "#2b2d5c"}, {"name": "용암 공장", "sky": ["#370617", "#dc2f02"], "ground": "#6a040f"}, {"name": "명예의 전당", "sky": ["#c77dff", "#ffe5ec"], "ground": "#e0aaff"}]});
