/* POINT 공용 에셋 · 028-flora-stick · GameSFX · 원본 games 파일에서 복사 */
(function(){
"use strict";
/* ---------- GameSFX (Web Audio · 보사노바 칩튠 98 BPM) ---------- */
let actx=null, master=null, muted=false, bgmOn=false, bgmT=0, bgmStep=0, bgmIv=null;
const BASS=[45,45,41,43], MEL=[0,4,7,9,7,4,2,4,0,4,7,11,9,7,4,2];
function AC(){ if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); master=actx.createGain(); master.gain.value=muted?0:0.5; master.connect(actx.destination);}catch(e){actx=null;} } if(actx&&actx.state==='suspended') actx.resume(); return actx; }
function mtof(m){ return 440*Math.pow(2,(m-69)/12); }
function tone(f,t,d,type,v,slide){ const c=AC(); if(!c) return; const o=c.createOscillator(), a=c.createGain(); o.type=type||'square'; o.frequency.setValueAtTime(f,t); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d); a.gain.setValueAtTime(0.0001,t); a.gain.exponentialRampToValueAtTime(Math.max(0.0002,v||0.1),t+0.01); a.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(a); a.connect(master); o.start(t); o.stop(t+d+0.05); }
function bgmSchedule(){
  const c=AC(); if(!c||!bgmOn) return; const e8=60/98/2;
  while(bgmT<c.currentTime+0.15){
    const i=bgmStep%16, bar=Math.floor(bgmStep/16)%4;
    if(i%4===0) tone(mtof(BASS[bar]),bgmT,e8*3.5,'triangle',0.09,null);            // 보사노바 베이스
    if(i%2===0) tone(mtof(BASS[bar]+12+(i%8===0?0:7)),bgmT,e8*0.4,'square',0.02,null); // 칩튠 펄스 구름
    tone(mtof(60+MEL[i]),bgmT,e8*0.7,'square',0.03,null);                          // 멜로디
    if(i%2===1) tone(mtof(84),bgmT,e8*0.1,'triangle',0.02,null);                   // 셰이커 톤
    bgmT+=e8; bgmStep++;
  }
}
window.GameSFX={
  sfx(n){ const c=AC(); if(!c) return; const t=c.currentTime;
    if(n==='shot') tone(900,t,0.07,'square',0.06,0.4);
    else if(n==='hit') tone(500,t,0.06,'triangle',0.1,0.5);
    else if(n==='dash') tone(300,t,0.15,'sine',0.1,2.5);
    else if(n==='summon') tone(500,t,0.3,'triangle',0.12,2);
    else if(n==='hurt') tone(160,t,0.2,'square',0.12,0.5);
    else if(n==='relic'){ [0,1,2,3].forEach(k=>tone(mtof(72+k*4),t+k*0.08,0.16,'triangle',0.1,null)); }
  },
  bgmStart(){ if(bgmOn) return; AC(); bgmOn=true; bgmT=(actx?actx.currentTime:0)+0.05; bgmStep=0; bgmIv=setInterval(bgmSchedule,40); },
  toggleMute(){ muted=!muted; AC(); if(master) master.gain.value=muted?0:0.5; document.getElementById('btnMute').textContent=muted?'🔇':'🔊'; return muted; }
};

})();
