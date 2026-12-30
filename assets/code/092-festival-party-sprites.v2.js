/* 092-festival-party V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt), tint/filter 옵션 지원 */
"use strict";
window.__V2_THEME={"kind": "festival", "accent": "#ff5964", "accent2": "#ff9f1c", "seal": "祭"};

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

window.GameSpritesV2=makeGameSpritesV2({"theme": {"kind": "festival", "accent": "#ff5964", "accent2": "#ff9f1c", "seal": "祭"}, "chars": [{"id": "hangyeol", "name": "한결", "role": "풍물패 상쇠 · 주인공", "skin": "#f2c49b", "hair": "#33241a", "hairStyle": "spiky", "cloth": "#ff5964", "trim": "#ffe29f", "eye": "#3a2430", "bg1": "#ffa99f", "bg2": "#ffe29f", "accessory": "scarf"}, {"id": "sori", "name": "소리", "role": "장구잽이 · 동료", "skin": "#f7d7b8", "hair": "#1a1a2e", "hairStyle": "twin", "cloth": "#2a9d8f", "trim": "#ffc8dd", "eye": "#264653", "bg1": "#ffc8dd", "bg2": "#fff0f3", "accessory": "plum"}, {"id": "boksun", "name": "복순 할머니", "role": "등불지기 · 마을 어른", "skin": "#e8c8a8", "hair": "#d5d8dc", "hairStyle": "topknot", "cloth": "#6d597a", "trim": "#ffd166", "eye": "#3a2430", "bg1": "#355070", "bg2": "#6d597a", "accessory": "hairpin"}, {"id": "maru", "name": "마루", "role": "소란꾼 대장 · 꽹과리", "skin": "#c98a5e", "hair": "#bc6c25", "hairStyle": "spiky", "cloth": "#f4a261", "trim": "#264653", "eye": "#7f4f24", "bg1": "#f4a261", "bg2": "#ffe29f", "accessory": "cap"}, {"id": "cheombeong", "name": "첨벙", "role": "물대포 장군", "skin": "#e8b88a", "hair": "#123a5c", "hairStyle": "slick", "cloth": "#4361ee", "trim": "#4cc9f0", "eye": "#0a2472", "bg1": "#4cc9f0", "bg2": "#bde0fe", "accessory": "goggles"}, {"id": "seori", "name": "서리", "role": "얼음 여왕 · 축제를 얼리는 자", "skin": "#f2e8f2", "hair": "#caf0f8", "hairStyle": "long", "cloth": "#355070", "trim": "#caf0f8", "eye": "#355070", "bg1": "#355070", "bg2": "#caf0f8", "accessory": "crown"}, {"id": "heungbuja", "name": "흥부자", "role": "축제의 신 · 흥의 화신", "skin": "#f2c79b", "hair": "#fca311", "hairStyle": "spiky", "cloth": "#264653", "trim": "#ff9f1c", "eye": "#14213d", "bg1": "#ff9f1c", "bg2": "#ff5964", "accessory": "crown"}], "story": {"prologue": [["boksun", "neutral", "우리 마을 축제는 사계절 내내 이어진다. 봄꽃, 여름 물, 가을 수확, 겨울 등불, 그리고 대축제 피날레까지."], ["hangyeol", "determined", "나는 풍물패 상쇠 한결. 내 꽹과리 박자가 마을의 심장 박동이라고, 할머니가 그랬어요."], ["sori", "smile", "장구는 내가 맡을게, 한결아. 네 박자가 흔들리면 내 장구가 붙잡아 줄 테니까."], ["maru", "angry", "축제, 축제, 지겨워! 소란꾼 대장 마루가 올해 축제는 전부 엉망으로 만들어 주겠어!"], ["hangyeol", "surprised", "마루 형? 형도 원래 풍물패였잖아. 왜 축제를 망치려는 거야?"], ["boksun", "sad", "소란은 밖에서 오는 게 아니란다. 축제를 잊어버린 마음에서 오는 거지."], ["heungbuja", "smile", "흥이 식으면 축제도 식는다. 한결아, 관객의 열기를 모아 피버를 터뜨려 보아라."], ["hangyeol", "determined", "발밑 링이 좁아질 때 딱 맞춰 때리면 PERFECT. 그 박자로 마을을 다시 뛰게 하겠어요!"]], "intro": [[["sori", "smile", "봄꽃 축제야! 벚꽃 아래 첫 박자, 관객들이 벌써 어깨를 들썩이고 있어."], ["hangyeol", "determined", "첫 박자가 축제의 운명을 정해. 봄바람처럼 가볍고, 정확하게 간다!"]], [["cheombeong", "angry", "여름 물축제라고? 물대포 장군 첨벙이 전부 적셔 주겠다. 축제는 물난리다!"], ["hangyeol", "smile", "물축제에서 젖는 건 당연한 거야, 장군. 박자만 놓치지 않으면 돼!"]], [["boksun", "neutral", "가을 수확제란다. 한 해 농사의 고마움을 나누는 날이지. 허수아비 왕이 곡식을 노리고 있어."], ["hangyeol", "determined", "수확의 기쁨까지 훔쳐 갈 순 없어요. 떡메 박자로 곡식 창고를 지키겠어요."]], [["seori", "neutral", "겨울 등불제… 따뜻한 불빛이 싫다. 내 서리로 축제를 얼려 버리겠다."], ["hangyeol", "determined", "등불은 얼지 않아요, 서리 님. 사람들의 손에서 손으로 이어지는 불이니까요."]], [["heungbuja", "smile", "대축제 피날레다, 한결아. 사계절의 흥이 한밤에 모이는 자리. 준비됐느냐?"], ["hangyeol", "determined", "준비됐어요. 오늘 밤, 마을 전체가 하나의 박자로 뛰게 만들겠어요!"]]], "boss": [[["maru", "angry", "소란꾼 대장 꽹과리 마루다! 네 박자를 전부 어긋나게 만들어 주겠어, 한결!"], ["hangyeol", "determined", "형, 박자를 어긋나게 하는 것도 결국 박자를 아는 사람만 할 수 있어. 돌아와!"], ["sori", "determined", "한결아, 마루 오빠의 꽹과리는 반 박자 늦어. 그 틈을 PERFECT로 찔러!"]], [["cheombeong", "determined", "물대포 장군 첨벙, 출격! 물줄기로 무대를 전부 쓸어버리겠다!"], ["hangyeol", "surprised", "물줄기가 박자보다 빠르잖아! …아니, 물방울 떨어지는 소리도 박자야."], ["sori", "smile", "그거야! 물소리에 장구를 얹으면, 물난리가 물 축제가 되는 거야!"]], [["boksun", "angry", "허수아비 왕 짚신! 남의 수확을 훔치는 건 축제가 아니라 도둑질이란다!"], ["hangyeol", "determined", "짚신 왕, 곡식은 나눌 때 축제가 돼. 훔치면 그냥 짚더미일 뿐이야!"], ["sori", "neutral", "관객들이 줄다리기 밧줄을 잡았어. 마을 전체가 한 박자로 당기고 있어!"]], [["seori", "sad", "얼음 여왕 서리… 나는 한 번도 축제에 초대받은 적이 없다. 그래서 얼리는 것이다."], ["hangyeol", "surprised", "초대장이 없어서요? 그럼 지금 초대할게요. 등불 하나, 서리 님 자리예요."], ["boksun", "smile", "겨울 손님에게 따뜻한 등불 하나 내주는 게 우리 마을 예의란다, 서리야."]], [["heungbuja", "determined", "축제의 신 흥부자다! 흥의 화신인 나를 이길 박자가 있겠느냐, 한결!"], ["hangyeol", "determined", "이기는 박자가 아니라, 모두가 함께 뛰는 박자를 보여 드릴게요!"], ["sori", "smile", "관객 열기 MAX! 피버가 터진다, 한결아. 등불 릴레이, 마지막 불꽃놀이야!"]]], "clear": [[["maru", "hurt", "내 꽹과리가… 네 박자에 맞춰지고 있어. 젠장, 몸이 먼저 기억하잖아."], ["hangyeol", "smile", "형, 봄꽃 부채 줄게. 다음 축제는 같이 치자. 소란은 박자로 바꾸면 돼."]], [["cheombeong", "smile", "물대포가… 분수가 됐어? 관객들이 웃고 있잖아. 이게 물축제란 거냐."], ["hangyeol", "smile", "맞아, 장군. 젖어도 웃으면 축제야. 물대포는 내년에도 부탁해!"]], [["boksun", "smile", "수확 창고가 무사하구나. 떡메 소리가 마을 끝까지 울렸단다, 한결아."], ["hangyeol", "neutral", "곡식은 나눴고, 기쁨은 두 배가 됐어요. 그게 수확제의 박자예요."]], [["seori", "smile", "등불이… 따뜻하다. 서리 결정이 녹아 눈물이 되는 기분이야."], ["hangyeol", "smile", "겨울 등불제는 서리 님이 있어야 완성돼요. 눈꽃도 축제의 장식이니까요."]], [["heungbuja", "smile", "하하하! 흥의 화신이 졌다. 아니, 흥이 마을 전체로 번졌으니 내가 이긴 거지!"], ["hangyeol", "smile", "대축제 성공! 모두가 춤추는 밤이에요. 불꽃놀이, 지금 터뜨려요!"]]], "ending": [["boksun", "smile", "사계절 축제가 무사히 이어졌구나. 등불 1호에 올해의 소원을 적어 두렴, 한결아."], ["sori", "smile", "관객 응원봉이 별처럼 빛나. 우리 박자가 마을의 심장이 된 것 같아."], ["maru", "neutral", "…한결아. 내년 봄꽃 축제, 내 꽹과리 자리 하나 남겨 둬라."], ["hangyeol", "smile", "당연하지, 형. 소란꾼 대장이 아니라 풍물패 마루로 돌아오는 거야."], ["seori", "smile", "겨울이 오면 다시 초대해다오. 서리 결정으로 등불을 장식해 주겠다."], ["heungbuja", "smile", "흥부자의 부채를 너에게 맡긴다. 축제가 식을 때, 이 부채로 바람을 일으켜라."]], "trueEnding": [["boksun", "surprised", "한결아, 봐라! 봄꽃과 물방울, 황금 들판과 등불이 한 하늘에 모이고 있구나!"], ["hangyeol", "surprised", "사계절이 동시에…? 이건 전설로만 듣던 사계절 동시 피날레잖아요!"], ["heungbuja", "determined", "백 년에 한 번, 마을의 흥이 가득 찰 때만 열리는 무대다. 상쇠여, 박자를 열어라!"], ["sori", "determined", "장구 준비 완료! 마루 오빠 꽹과리, 첨벙 장군 물대포, 서리 님 눈꽃까지 전부 한 박자야!"], ["maru", "smile", "소란이 아니라 축제다, 이건! 한결아, 네 박자에 내 평생을 얹겠다!"], ["hangyeol", "determined", "자, 다 같이! 봄의 꽃, 여름의 물, 가을의 곡식, 겨울의 등불 — 전부 오늘 밤 춤춰요!"], ["boksun", "smile", "이게 우리 마을 축제란다. 잊지 않는 마음이 모이면, 계절도 함께 춤추는 법이지."]]}, "chapters": [{"name": "봄꽃 축제", "sky": ["#ffc8dd", "#fff0f3"], "ground": "#ffb7c5"}, {"name": "여름 물축제", "sky": ["#48cae4", "#caf0f8"], "ground": "#90e0ef"}, {"name": "가을 수확제", "sky": ["#ffb703", "#ffe5b4"], "ground": "#fb8500"}, {"name": "겨울 등불제", "sky": ["#3a506b", "#a8dadc"], "ground": "#5bc0be"}, {"name": "대축제 피날레", "sky": ["#ff9e00", "#ffea00"], "ground": "#ff6d00"}]});
