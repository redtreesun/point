/* 097-dance-battle V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt), tint/filter 옵션 지원 */
"use strict";
window.__V2_THEME={"kind": "club", "accent": "#ff4dcc", "accent2": "#7b2ff7", "seal": "舞"};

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
 else if(V2_THEME.kind==="club"){c.strokeStyle="#222";c.lineWidth=4;c.beginPath();c.moveTo(15,13);c.lineTo(26,2);c.stroke();c.fillStyle="#333";c.beginPath();c.arc(29,-1,7,0,7);c.fill();c.strokeStyle=ch.trim;c.lineWidth=1.6;c.beginPath();c.arc(29,-1,7,0,7);c.stroke();v2DrawGlow(c,29,-1,16,V2_THEME.accent,.7);}
 else if(V2_THEME.kind==="home"){c.strokeStyle="#8a5a3b";c.lineWidth=5;c.beginPath();c.moveTo(15,13);c.lineTo(28,0);c.stroke();c.fillStyle="#c8ccd8";v2RR(c,22,-12,18,10,3);c.fill();}
 else if(V2_THEME.kind==="quiz"){c.fillStyle="#e63946";c.beginPath();c.ellipse(26,10,11,6,0,0,7);c.fill();c.fillStyle="#fff";c.font="900 13px system-ui";c.textAlign="center";c.fillText("?",26,15);v2DrawGlow(c,26,8,16,V2_THEME.accent,.6);}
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
 }else if(V2_THEME.kind==="club"){
  // 하프톤 + 미러볼 + 레이저 빔 + 이퀄라이저 패럴랙스
  c.fillStyle="rgba(255,255,255,.12)";
  for(let gy=0;gy<8;gy++)for(let gx=0;gx<8;gx++){c.beginPath();c.arc(22+gx*(w-44)/7,26+gy*h*.05,1+((gx+gy)%4)*.9,0,7);c.fill();}
  for(let i=0;i<5;i++){const bx=w*(.12+i*.19),sw=Math.sin(sc*.01+i*1.7)*w*.16;
   const lg=c.createLinearGradient(bx,0,bx+sw,h*.8);lg.addColorStop(0,[V2_THEME.accent,V2_THEME.accent2,"#ffd23f","#37e08b","#4cc9f0"][i]+"cc");lg.addColorStop(1,"rgba(0,0,0,0)");
   c.fillStyle=lg;c.beginPath();c.moveTo(bx-5,0);c.lineTo(bx+5,0);c.lineTo(bx+sw+34,h*.8);c.lineTo(bx+sw-34,h*.8);c.closePath();c.globalAlpha=.30;c.fill();c.globalAlpha=1;}
  v2DrawGlow(c,w/2,h*.16,86,V2_THEME.accent,.5);
  c.save();c.translate(w/2,h*.16);c.rotate(sc*.002);
  c.fillStyle="#d8dce8";c.beginPath();c.arc(0,0,40,0,7);c.fill();
  for(let rI=-3;rI<=3;rI++)for(let cI=-3;cI<=3;cI++){const px=cI*11,py=rI*11;if(px*px+py*py>1450)continue;
   c.fillStyle=(rI+cI)%2?"#aeb6cc":"#f4f7ff";c.fillRect(px-4.6,py-4.6,9.2,9.2);}
  c.restore();c.strokeStyle="rgba(255,255,255,.6)";c.lineWidth=2;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h*.16-40);c.stroke();
  for(let i=0;i<16;i++){const bh=(Math.abs(Math.sin(sc*.05+i*1.3))*.5+.18)*h*.20;
   c.fillStyle=[V2_THEME.accent,V2_THEME.accent2,"#ffd23f"][i%3];c.globalAlpha=.75;
   v2RR(c,10+i*(w-20)/16,h-bh,(w-20)/16-5,bh,4);c.fill();}c.globalAlpha=1;
 }else if(V2_THEME.kind==="home"){
  // 벽지 도트 + 창문 햇살 + 소파/램프 실루엣 + 마루 패럴랙스
  c.fillStyle="rgba(160,110,60,.16)";
  for(let gy=0;gy<10;gy++)for(let gx=0;gx<8;gx++){c.beginPath();c.arc(20+gx*(w-40)/7+((gy%2)*14),24+gy*h*.062,3.2,0,7);c.fill();}
  const wx=w*.62,wy=h*.08,ww=w*.30,wh=h*.34;
  c.fillStyle="#fff7e0";v2RR(c,wx,wy,ww,wh,10);c.fill();
  c.fillStyle="#ffe9a8";c.beginPath();c.arc(wx+ww*.72,wy+wh*.30,20,0,7);c.fill();
  c.fillStyle="rgba(120,180,90,.8)";c.beginPath();c.ellipse(wx+ww*.3,wy+wh*.92,ww*.42,wh*.20,0,Math.PI,0);c.fill();
  c.strokeStyle="#8a5a3b";c.lineWidth=6;v2RR(c,wx,wy,ww,wh,10);c.stroke();
  c.lineWidth=4;c.beginPath();c.moveTo(wx+ww/2,wy);c.lineTo(wx+ww/2,wy+wh);c.moveTo(wx,wy+wh/2);c.lineTo(wx+ww,wy+wh/2);c.stroke();
  c.save();c.globalAlpha=.16;c.fillStyle="#ffd23f";c.beginPath();
  c.moveTo(wx,wy+wh);c.lineTo(wx+ww,wy+wh);c.lineTo(w,h*.86);c.lineTo(w*.34,h*.86);c.closePath();c.fill();c.restore();
  c.fillStyle="rgba(90,55,30,.30)";c.fillRect(0,h*.80,w,h*.20);
  c.strokeStyle="rgba(70,40,20,.45)";c.lineWidth=2;
  for(let i=0;i<6;i++){const yy=h*.80+Math.pow(i/5,1.5)*h*.20;c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();}
  for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(w/2+i*w*.07,h*.80);c.lineTo(w/2+i*w*.20,h);c.stroke();}
  c.fillStyle="rgba(70,40,60,.55)"; // 소파 실루엣
  v2RR(c,w*.06,h*.66,w*.34,h*.13,16);c.fill();v2RR(c,w*.03,h*.60,w*.09,h*.20,14);c.fill();v2RR(c,w*.34,h*.60,w*.09,h*.20,14);c.fill();
  v2DrawGlow(c,w*.88,h*.62,52,"#ffd23f",.55); // 램프
  c.fillStyle="rgba(70,40,60,.55)";c.beginPath();c.moveTo(w*.88-24,h*.62);c.lineTo(w*.88+24,h*.62);c.lineTo(w*.88+13,h*.50);c.lineTo(w*.88-13,h*.50);c.closePath();c.fill();
  c.fillRect(w*.88-3,h*.62,6,h*.18);
 }else if(V2_THEME.kind==="quiz"){
  // 스포트라이트 + 물음표 패럴랙스 + 포디움 + 색종이
  for(let i=0;i<3;i++){const bx=w*(.2+i*.3),sw=Math.sin(sc*.008+i*2.1)*w*.13;
   const lg=c.createLinearGradient(bx,0,bx+sw,h*.78);lg.addColorStop(0,"rgba(255,240,180,.85)");lg.addColorStop(1,"rgba(255,240,180,0)");
   c.fillStyle=lg;c.beginPath();c.moveTo(bx-6,0);c.lineTo(bx+6,0);c.lineTo(bx+sw+58,h*.78);c.lineTo(bx+sw-58,h*.78);c.closePath();c.globalAlpha=.34;c.fill();c.globalAlpha=1;}
  c.font="900 34px system-ui";c.textAlign="center";
  for(let layer=0;layer<2;layer++)for(let i=0;i<9;i++){
   const px=((i*83+layer*47)%w+w)%w,py=((i*97-sc*(.10+layer*.14))%(h*.7)+h*.7)%(h*.7)+24;
   c.fillStyle=layer?"rgba(255,210,63,.55)":"rgba(255,255,255,.28)";
   c.font="900 "+(layer?36:24)+"px system-ui";c.fillText("?",px,py);}
  for(let i=0;i<40;i++){const px=(i*67)%w,py=((i*113+sc*.35)%h+h)%h;
   c.fillStyle=[V2_THEME.accent,V2_THEME.accent2,"#ffd23f","#37e08b"][i%4];c.globalAlpha=.8;
   c.save();c.translate(px,py);c.rotate(i+sc*.01);c.fillRect(-4,-2,8,4);c.restore();}c.globalAlpha=1;
  c.fillStyle="rgba(20,12,50,.75)"; // 포디움 3단
  v2RR(c,w*.36,h*.70,w*.28,h*.30,8);c.fill();v2RR(c,w*.10,h*.79,w*.26,h*.21,8);c.fill();v2RR(c,w*.64,h*.83,w*.26,h*.17,8);c.fill();
  c.fillStyle="#ffd23f";c.font="900 44px system-ui";c.fillText("1",w/2,h*.86);
  c.fillStyle="#d8dce8";c.font="900 34px system-ui";c.fillText("2",w*.23,h*.92);
  c.fillStyle="#e8a87c";c.fillText("3",w*.77,h*.95);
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

window.GameSpritesV2=makeGameSpritesV2({"theme": {"kind": "club", "accent": "#ff4dcc", "accent2": "#7b2ff7", "seal": "舞"}, "chars": [{"id": "beat", "name": "비트", "role": "스트리트 댄서 · 주인공", "skin": "#c68642", "hair": "#14101f", "hairStyle": "spiky", "cloth": "#24163f", "trim": "#ff4dcc", "eye": "#2a1408", "bg1": "#2b1055", "bg2": "#5b2ee5", "accessory": "headset"}, {"id": "dj", "name": "디제이 루프", "role": "클럽 DJ · 비트의 파트너", "skin": "#f2b183", "hair": "#7b2ff7", "hairStyle": "cap", "cloth": "#170b33", "trim": "#ffd23f", "eye": "#241a12", "bg1": "#1a2a6c", "bg2": "#b21f66", "accessory": "goggles"}, {"id": "rookie", "name": "네온 루키", "role": "지하 클럽의 신예", "skin": "#8d5524", "hair": "#14101f", "hairStyle": "cap", "cloth": "#123a4a", "trim": "#4cc9f0", "eye": "#140c06", "bg1": "#0f2027", "bg2": "#2c5364", "accessory": "earring"}, {"id": "queen", "name": "루프탑 퀸", "role": "야경 아래의 여왕", "skin": "#f2b183", "hair": "#c9184a", "hairStyle": "twin", "cloth": "#3a0f2e", "trim": "#ff8fab", "eye": "#3a1020", "bg1": "#3a1c71", "bg2": "#d76d77", "accessory": "hairpin"}, {"id": "king", "name": "디스코 킹", "role": "미러볼 시대의 전설", "skin": "#c68642", "hair": "#241631", "hairStyle": "slick", "cloth": "#5c3a08", "trim": "#ffd23f", "eye": "#241a12", "bg1": "#2b1055", "bg2": "#7c2d3e", "accessory": "chain"}, {"id": "leader", "name": "칼군무 리더", "role": "쇼케이스의 지휘자", "skin": "#ffdbac", "hair": "#6a3df0", "hairStyle": "long", "cloth": "#e8e8f2", "trim": "#ff4dcc", "eye": "#3a2c5c", "bg1": "#1c0b3d", "bg2": "#5b2ee5", "accessory": "visor"}, {"id": "groove", "name": "전설의 그루브", "role": "월드 파이널의 챔피언", "skin": "#f2b183", "hair": "#f4f1de", "hairStyle": "slick", "cloth": "#24163f", "trim": "#ffd700", "eye": "#4a3808", "bg1": "#1a0533", "bg2": "#8e2de2", "accessory": "crown"}], "story": {"prologue": [["dj", "neutral", "이 도시의 밤은 여섯 개의 무대로 나뉜다. 지하 클럽에서 월드 파이널까지, 비트가 곧 법이다."], ["beat", "determined", "나는 비트. 동네 골목에서 춤을 배운 무명 댄서. 가진 건 낡은 스니커즈와 리듬감 하나뿐이야."], ["dj", "smile", "루프라고 해. 내 턴테이블이 네 심장박동이 되어줄게. 노트가 링에 닿는 순간, 방향을 눌러."], ["rookie", "angry", "어이, 신참. 네온 지하 클럽은 내 구역이야. 비트를 놓치면 관객이 등을 돌린다고."], ["beat", "smile", "좋아. 춤으로 때리는 게 이 동네 인사법이라면, 제대로 인사해줄게."], ["queen", "neutral", "소문 들었어. 골목 출신이 여섯 무대를 다 밟겠다고? 루프탑의 바람은 차갑단다, 얘야."], ["king", "smile", "미러볼 아래선 거짓말이 안 통해. 몸이 정직한 자만 살아남지."], ["groove", "neutral", "……그루브는 흉내 낼 수 없다. 월드 파이널에서, 네 진짜 박자를 보여다오."]], "intro": [[["dj", "neutral", "첫 무대, 네온 지하 클럽. 하우스 126 BPM. 회색 가짜 노트는 함정이야, 누르지 마."], ["beat", "determined", "가짜 비트에 속지 않겠어. 진짜 박자만 골라 밟는 게 스트리트 출신의 자존심이지."]], [["queen", "smile", "루프탑 파티에 온 걸 환영해. 도시 야경이 우리 조명이야. 바람에 스텝이 흔들리면 지는 거야."], ["beat", "smile", "바람이 불면 그 바람까지 리듬으로 쓰면 돼. 여왕님, 한 곡 어때요?"]], [["king", "neutral", "레트로 디스코홀이다, 젊은이. 여기선 스피드보다 그루브의 깊이가 점수를 가른다."], ["beat", "neutral", "옛날 무브를 얕본 적 없어요. 윈드밀도 결국 누군가의 첫 스텝에서 시작됐으니까요."]], [["leader", "determined", "K-POP 쇼케이스. 우리 칼군무는 오차 0.1초도 허용하지 않아. 혼자 튀는 춤은 여기서 죽어."], ["beat", "determined", "맞추는 게 아니라, 맞물리는 거야. 네 군무의 빈틈 하나를 내가 채울게."]], [["dj", "surprised", "힙합 배틀 아레나야, 비트. 프리스타일이라 패턴이 매번 달라져. 귀를 열어둬!"], ["beat", "smile", "패턴이 없으면 내가 만들면 돼. 프리스타일은 골목에서 매일 하던 거야."]], [["groove", "neutral", "월드 댄스 파이널. 전 세계가 이 무대를 본다. 마지막 상대는 나, 전설의 그루브다."], ["beat", "determined", "골목에서 여기까지 왔어요. 오늘은 전설이 아니라, 제 박자를 증명하러 왔습니다."]]], "boss": [[["rookie", "angry", "제법인데? 하지만 피니시 포즈는 아무나 못 써. 게이지가 차기 전에 무너뜨려주지!"], ["beat", "determined", "PERFECT를 쌓으면 게이지는 저절로 차. 내 피니시를 받아봐, 루키!"]], [["queen", "angry", "야경보다 빛나는 건 나야! 네 스텝 따위, 루프탑 바람에 날려버리겠어!"], ["beat", "smile", "빛나는 건 좋지만, 박자를 놓치면 조명도 꺼져요. 지금이 그 순간이에요!"]], [["king", "determined", "디스코의 왕 앞에서 그 정도 그루브로 버티겠다고? 미러볼이 널 심판할 것이다!"], ["beat", "determined", "심판은 관객이 해요, 킹. 그리고 지금 관객은 제 박자에 손뼉을 치고 있어요!"]], [["leader", "angry", "군무가 흔들리고 있어…! 혼자만의 춤으로 우리를 이길 수 있을 것 같아?"], ["beat", "neutral", "흔들리는 건 군무가 아니라 네 확신이야. 춤은 원래 혼자서도, 함께도 추는 거야."]], [["dj", "determined", "비트, 상대가 템포를 끌어올렸어! 스타일을 바꿔서 파워로 밀어붙여!"], ["beat", "determined", "좋아, 스피드에서 파워로 전환! 한 방 한 방을 무겁게 꽂아넣겠어!"]], [["groove", "determined", "이것이 전설의 그루브다. 박자 사이의 침묵까지 춤추는 자만이 닿는 경지!"], ["beat", "surprised", "침묵까지… 들려요. 당신의 박자 사이에서, 제 심장이 뛰는 소리가요!"]]], "clear": [[["rookie", "surprised", "졌다… 지하 클럽의 왕좌를 넘겨줄게. 대신 약속해, 위에서도 골목의 박자를 잊지 마."], ["beat", "smile", "약속할게. 내 첫 무대는 언제나 이 지하 클럽이야."]], [["queen", "sad", "루프탑의 여왕이 졌네. 하지만 인정해, 오늘 밤 야경보다 빛난 건 네 스텝이었어."], ["beat", "smile", "여왕님의 무대 덕분에 제 춤이 더 빛났어요. 다음 파티에서도 만나요."]], [["king", "smile", "미러볼이 널 선택했구나, 젊은이. 디스코의 혼은 이제 네 발끝에 있다."], ["beat", "determined", "물려받은 그루브, 다음 무대에서 더 크게 울리게 할게요."]], [["leader", "neutral", "군무에 빈틈을 만든 건… 아니, 네가 그 빈틈을 춤으로 채웠어. 인정할게."], ["beat", "smile", "언젠가 같이 무대에 서자. 칼군무와 프리스타일이 맞물리는 그날을 보고 싶어."]], [["dj", "smile", "아레나가 뒤집어졌어! 비트, 네 이름이 도시 전체에 울리고 있어!"], ["beat", "determined", "아직 한 무대 남았어, 루프. 월드 파이널, 전설의 그루브가 기다리고 있어."]], [["groove", "smile", "전설은 오늘, 새로운 이름으로 다시 쓰이는구나. 월드 챔피언, 비트!"], ["beat", "surprised", "제가… 이겼어요? 골목에서 시작된 박자가, 세계를 울렸어요!"]]], "ending": [["dj", "smile", "월드 파이널 우승! 비트, 네 스니커즈가 이제 박물관에 걸릴 판이야."], ["beat", "smile", "박물관은 됐어. 이 신발은 아직 춤출 곳이 많거든."], ["rookie", "smile", "지하 클럽에서 네 우승 파티를 열 거야. 첫 무대로 돌아와줘, 챔피언."], ["queen", "neutral", "루프탑 파티 초대장을 보냈어. 이번엔 게스트가 아니라 헤드라이너로."], ["beat", "determined", "여섯 무대를 다 밟았지만, 춤은 끝나지 않아. 무한 배틀 시즌이 기다리고 있으니까."], ["groove", "neutral", "그 마음가짐이 진짜 챔피언의 박자다. 언젠가 다시, 무대 위에서 만나자."]], "trueEnding": [["groove", "neutral", "비트, 한 가지 고백하지. 나는 오랫동안 박자를 잃고 있었다. 전설이라는 이름이 족쇄였지."], ["beat", "surprised", "그래서 마지막 대결에서, 당신의 침묵이 그렇게 무거웠던 거군요."], ["groove", "sad", "완벽한 그루브를 흉내 내는 동안, 춤추는 즐거움을 잊었다. 그런데 네 춤이 나를 깨웠어."], ["dj", "smile", "그럼 답은 하나네. 전설과 챔피언의 합동 무대, 지금 여기서 여는 거야!"], ["beat", "determined", "좋아요, 그루브. 오늘 밤 마지막 곡은 승부가 아니라 축제예요. 같이 춰요!"], ["groove", "smile", "하하, 이 박자… 그래, 이거였어. 춤은 이기는 게 아니라, 함께 울리는 것이었지."]]}, "chapters": [{"name": "네온 지하 클럽", "sky": ["#2b1055", "#5b2ee5", "#170b33", "#ff4dcc"]}, {"name": "루프탑 파티", "sky": ["#1a2a6c", "#b21f66", "#24163f", "#ffd23f"]}, {"name": "레트로 디스코홀", "sky": ["#3a1c71", "#d76d77", "#2b1055", "#7fe7ff"]}, {"name": "K-POP 쇼케이스", "sky": ["#12002f", "#7b2ff7", "#1c0b3d", "#ff8fab"]}, {"name": "힙합 배틀 아레나", "sky": ["#0f2027", "#2c5364", "#12233a", "#37e08b"]}, {"name": "월드 댄스 파이널", "sky": ["#1a0533", "#8e2de2", "#0d0221", "#ffd700"]}]});
