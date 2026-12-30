/* 083-murim-jianghu V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt), tint/filter 옵션 지원 */
"use strict";
window.__V2_THEME={"kind": "ink", "accent": "#c0392b", "accent2": "#1a5276", "seal": "武"};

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

window.GameSpritesV2=makeGameSpritesV2({"theme": {"kind": "ink", "accent": "#c0392b", "accent2": "#1a5276", "seal": "武"}, "chars": [{"id": "cheongun", "name": "청운", "role": "화산파 속가제자 · 주인공", "skin": "#f2c49b", "hair": "#241a12", "hairStyle": "topknot", "cloth": "#f0ead8", "trim": "#c0392b", "eye": "#241a12", "bg1": "#f5eeda", "bg2": "#c9b37e", "accessory": "sword"}, {"id": "somae", "name": "소매", "role": "사매 · 매화검법 전수자", "skin": "#f7d7b8", "hair": "#3a2418", "hairStyle": "long", "cloth": "#f7e8e0", "trim": "#c94a6a", "eye": "#3a2418", "bg1": "#f7e8d0", "bg2": "#e8b4c4", "accessory": "plum"}, {"id": "baekno", "name": "백노", "role": "스승 · 화산 장로", "skin": "#e8b88a", "hair": "#e8e8e8", "hairStyle": "topknot", "cloth": "#e8e0cc", "trim": "#8a6d3b", "eye": "#3a2c14", "bg1": "#e8e0cc", "bg2": "#b8a87e", "accessory": "beard"}, {"id": "heukpung", "name": "흑풍", "role": "질풍 자객", "skin": "#d8a878", "hair": "#14141c", "hairStyle": "hood", "cloth": "#2c3e50", "trim": "#5c7a8a", "eye": "#14141c", "bg1": "#2a3038", "bg2": "#4a5a6a", "accessory": "mask"}, {"id": "dokhee", "name": "독희", "role": "독침 사수 · 당문 출신", "skin": "#f2d0b8", "hair": "#4a2a5c", "hairStyle": "twin", "cloth": "#3a2a4a", "trim": "#8ae87a", "eye": "#2a5c1c", "bg1": "#241a30", "bg2": "#4a3a5c", "accessory": "hairpin"}, {"id": "cheolsan", "name": "철산", "role": "철포삼 거한 · 소림 속가", "skin": "#c98a5e", "hair": "#141414", "hairStyle": "bald", "cloth": "#8a5a2a", "trim": "#c98a3a", "eye": "#241a12", "bg1": "#f7e8d0", "bg2": "#c98a5a", "accessory": "beads"}, {"id": "cheonma", "name": "천마", "role": "천마신교 교주", "skin": "#e8c8a8", "hair": "#0f0f14", "hairStyle": "long", "cloth": "#1a1024", "trim": "#c0392b", "eye": "#c0392b", "bg1": "#2a2030", "bg2": "#4a2e3d", "accessory": "crown"}], "story": {"prologue": [["baekno", "neutral", "강호에 바람이 분다. 천마신교가 다시 일어나, 각 문파의 비급을 빼앗고 있다는 소문이 돌고 있다."], ["cheongun", "determined", "스승님, 화산파 속가제자 청운, 강호로 내려가겠습니다. 빼앗긴 매화검법의 비급을 되찾아 오겠습니다."], ["somae", "smile", "사형 혼자 가면 심심하잖아. 나 소매도 따라갈래. 매화검법은 내 손에 더 잘 맞거든."], ["baekno", "sad", "청운아, 검은 이기기 위해 드는 것이 아니다. 지키기 위해 드는 것이다. 그 말을 잊지 마라."], ["cheongun", "neutral", "명심하겠습니다. 방향을 바꿔 베는 초식, 경공으로 등 뒤를 잡는 법, 그리고 패링의 호흡까지… 수련은 끝났습니다."], ["heukpung", "neutral", "화산의 애송이가 강호에 내려온다고? 질풍 자객 흑풍, 그 목에 걸린 현상금을 받으러 왔다."], ["cheonma", "smile", "천마신교 교주 천마. 강호의 모든 비급은 결국 내 손에 모인다. 화산의 검도 예외는 아니지."], ["dokhee", "smile", "당문에서 파문당한 독희야. 독침은 거짓말을 안 해. 맞으면 죽고, 피하면 산다. 간단하지?"], ["cheolsan", "smile", "소림 속가 철산이오. 철포삼으로 버티는 게 내 검법이오. 강호에서 다시 만납시다."], ["cheongun", "determined", "각 문파의 도장을 차례로 넘어, 마교 총단까지 가겠다. 이것이 나의 강호행이다."]], "intro": [[["somae", "neutral", "첫 관문은 우리 화산파 도장이야. 사형, 동문 검객들이 진심으로 덤빌 거야. 봐주면 다쳐."], ["cheongun", "determined", "알아. 매화검법은 꽃잎처럼 흩어지지만, 중심은 흔들리지 않아. 간다!"], ["baekno", "neutral", "도장의 시험은 실력만이 아니다. 동문을 베는 검에 망설임이 있는지를 보는 것이다."]], [["cheongun", "neutral", "무당파 도장. 태극의 원은 부드럽지만, 그 안에 빠지면 빠져나올 수 없다고 들었다."], ["somae", "surprised", "사형, 저 검객들 발놀림 봐. 물 흐르듯 이어져서 빈틈이 없어!"], ["cheongun", "determined", "빈틈이 없으면 만들면 돼. 경공으로 원을 끊고 등 뒤를 잡겠어."]], [["cheolsan", "smile", "소림사 도장에 오신 걸 환영하오, 청운 시주. 나한권의 주먹은 자비가 없으니 조심하시오."], ["cheongun", "smile", "철산 형, 그 철포삼은 검으로 벨 수 없다고 들었소. 그래도 부딪혀 보겠소."], ["somae", "neutral", "사형, 소림의 종소리가 울리면 시험이 시작돼. 호흡을 가다듬어."]], [["dokhee", "smile", "개방 뒷골목이야. 거지들의 타구봉법은 우습게 보면 코가 깨져. 그리고 내 독침도 여기 숨어 있지."], ["cheongun", "angry", "독희, 비급을 빼앗은 마교의 앞잡이가 너였나?"], ["dokhee", "sad", "앞잡이? 당문에서 쫓겨난 몸이 살려면, 누구의 돈이든 받아야 했을 뿐이야."]], [["cheonma", "smile", "마교 총단까지 왔군, 화산의 애송이. 여기선 강호의 법도 따위 통하지 않는다."], ["cheongun", "determined", "천마, 빼앗은 비급들을 돌려줘라. 각 문파의 혼을 훔친 죄, 오늘 갚겠다."], ["somae", "determined", "사형, 마지막이야. 매화검법의 진짜 꽃은 여기서 피울게."]]], "boss": [[["heukpung", "angry", "화산 검객 따위가 내 질풍을 따라잡아? 자객의 자존심이 용서하지 않는다!"], ["cheongun", "determined", "붉게 번쩍이는 그 일격, 패링으로 받아내겠다. 반격의 창은 그 순간 열린다!"]], [["somae", "surprised", "무당의 검객이 태극검을 뽑았어! 사형, 저 원의 중심을 노리면 안 돼!"], ["cheongun", "neutral", "알아. 중심이 아니라 가장자리를 베는 거야. 물은 가장자리부터 흔들리니까."]], [["cheolsan", "determined", "청운 시주, 내 철포삼을 뚫어 보시오! 소림의 시험은 여기서부터가 진짜요!"], ["cheongun", "determined", "뚫는 게 아니라 흔드는 것이오. 금강불괴도 호흡이 끊기면 무너지니까!"]], [["dokhee", "angry", "독침이 전부 빗나갔어… 청운, 네 경공은 바람이 아니라 그림자 같아!"], ["cheongun", "neutral", "독희, 네 독침에는 살기가 없어. 너는 정말로 나를 죽일 생각이 없는 거야."]], [["cheonma", "angry", "천마신공의 극의, 무형검기를 받아라! 강호제일 비급은 내 손에서 완성된다!"], ["cheongun", "determined", "비급은 종이가 아니다, 천마. 지키려는 마음이 곧 검법이다. 마지막 일격, 간다!"]]], "clear": [[["baekno", "smile", "화산 도장을 넘었구나. 동문을 베고도 검에 망설임이 남았다면, 그것이 네 그릇이다."], ["somae", "smile", "사형, 매화 꽃잎이 흩날렸어! 다음은 무당이야. 강호행, 이제 시작이네."]], [["cheongun", "hurt", "무당의 원을 빠져나왔어… 부드러움은 강함보다 무섭다는 걸 배웠다."], ["somae", "smile", "태극권의 비급 일부를 되찾았어. 무당 장로님이 사형에게 고맙다고 전해달래."]], [["cheolsan", "smile", "소림의 종이 세 번 울렸소. 청운 시주, 그 검에는 자비가 있소. 나한권의 비급을 맡기겠소."], ["cheongun", "neutral", "감사하오, 철산 형. 이 비급은 소림의 것이오. 반드시 제자리로 돌려놓겠소."]], [["dokhee", "sad", "개방 골목에서 졌네… 청운, 마교가 비급을 모으는 진짜 이유를 알아? 강호를 하나로 묶어 지배하려는 거야."], ["cheongun", "determined", "그렇다면 더더욱 막아야 해. 독희, 너도 그 지배의 부품이 되고 싶은 건 아니잖아."]], [["cheonma", "sad", "천마신공이… 깨졌다. 화산의 애송이, 네 검은 왜 그렇게 가벼운가."], ["cheongun", "neutral", "지키려는 검은 무겁지 않아, 천마. 빼앗으려는 검만이 스스로의 무게에 무너지는 거야."]]], "ending": [["somae", "smile", "마교 총단이 무너졌어! 빼앗긴 비급들이 각 문파로 돌아가고 있어, 사형!"], ["baekno", "smile", "청운아, 강호행은 끝났다. 화산으로 돌아와 매화검법의 다음 세대를 가르치거라."], ["cheolsan", "smile", "소림의 비급이 제자리로 돌아왔소. 청운 시주의 이름은 강호에 오래 남을 것이오."], ["dokhee", "smile", "나도 당문으로 돌아가 볼까 해. 독은 죽이는 것만이 아니라, 살리는 데도 쓰이니까."], ["heukpung", "neutral", "현상금은 포기한다, 청운. 네 목보다 비싼 건, 너와 나눈 이 술 한 잔이군."], ["cheongun", "smile", "강호는 넓고, 검은 아직 배울 게 많아. 그래도 오늘은 화산의 매화 아래서 쉬고 싶어."], ["cheonma", "neutral", "천마는 졌다. 그러나 강호의 바람은 멈추지 않는다. 다음 세대의 검을 기대하마, 청운."]], "trueEnding": [["baekno", "sad", "청운아, 사실 화산의 비급이 빼앗긴 건 마교의 힘 때문만이 아니다. 문파 내부에 문을 연 자가 있었다."], ["cheongun", "surprised", "스승님… 그 말씀은, 우리 화산 안에 배신자가 있었다는 뜻입니까?"], ["somae", "sad", "사형, 매화검법 비급의 마지막 장은 원래 비어 있었어. 진짜 극의는 종이에 적힌 적이 없었던 거야."], ["baekno", "neutral", "그렇다. 강호제일 비급이란, 지키려는 마음 그 자체다. 천마가 모은 종이 뭉치는 껍데기에 불과했다."], ["cheonma", "smile", "껍데기를 모으다 껍데기가 됐군, 나도. 청운, 네가 찾은 답을 강호에 퍼뜨려라. 그것이 진짜 비급이다."], ["cheongun", "determined", "알겠습니다. 비급은 숨기는 것이 아니라 나누는 것. 각 문파의 검을 서로 가르치는 강호를 만들겠습니다."], ["somae", "smile", "매화 꽃잎은 흩어질수록 멀리 날아가. 사형, 우리 검도 그렇게 퍼뜨리자."]]}, "chapters": [{"name": "화산파 도장", "sky": ["#f5eeda", "#e8d9b0", "#c9b37e", "#8a6d3b"], "ground": "#d9c69a"}, {"name": "무당파 도장", "sky": ["#e8f0e4", "#c4d8bc", "#8aa87e", "#4a6d4a"], "ground": "#b8c9a4"}, {"name": "소림사 도장", "sky": ["#f7e8d0", "#e8c49a", "#c98a5a", "#8a4a2a"], "ground": "#d9b48a"}, {"name": "개방 뒷골목", "sky": ["#e8e0d0", "#c4b49a", "#8a7a5c", "#4a3d2a"], "ground": "#a89878"}, {"name": "마교 총단", "sky": ["#2a2030", "#4a2e3d", "#8a2a3a", "#c94a3a"], "ground": "#33242e"}]});
