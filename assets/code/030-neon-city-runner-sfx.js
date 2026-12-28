/* POINT 공용 에셋 · 030-neon-city-runner · GameSFX · 원본 games 파일에서 복사 */
(function(){
"use strict";
/* ---------- GameSFX (신스웨이브 112 BPM) ---------- */
let actx=null, master=null, muted=false, bgmOn=false, bgmT=0, bgmStep=0, bgmIv=null;
const BASS=[33,33,29,31], LEAD=[69,72,76,72,71,74,79,74,69,72,76,79,77,76,72,71];
function AC(){ if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); master=actx.createGain(); master.gain.value=muted?0:0.5; master.connect(actx.destination);}catch(e){actx=null;} } if(actx&&actx.state==='suspended') actx.resume(); return actx; }
function mtof(m){ return 440*Math.pow(2,(m-69)/12); }
function tone(f,t,d,type,v,slide){ const c=AC(); if(!c) return; const o=c.createOscillator(), a=c.createGain(); o.type=type||'sawtooth'; o.frequency.setValueAtTime(f,t); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d); a.gain.setValueAtTime(0.0001,t); a.gain.exponentialRampToValueAtTime(Math.max(0.0002,v||0.1),t+0.01); a.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(a); a.connect(master); o.start(t); o.stop(t+d+0.05); }
function bgmSchedule(){
  const c=AC(); if(!c||!bgmOn) return; const s=60/112/4;
  while(bgmT<c.currentTime+0.15){
    const i=bgmStep%16, bar=Math.floor(bgmStep/16)%4;
    if(i%2===0) tone(mtof(BASS[bar]),bgmT,s*1.8,'sawtooth',0.07,null);      // 신스 베이스 8분
    if(i%4===0) tone(mtof(BASS[bar]+24),bgmT,s*0.3,'square',0.02,null);     // 하이햇 톤
    tone(mtof(LEAD[i]),bgmT,s*0.9,'square',0.035,null);                     // 리드
    if(i===0) tone(mtof(LEAD[i]-12),bgmT,s*3,'triangle',0.05,null);         // 패드
    bgmT+=s; bgmStep++;
  }
}
window.GameSFX={
  sfx(n){ const c=AC(); if(!c) return; const t=c.currentTime;
    if(n==='jump') tone(300,t,0.18,'square',0.12,2.5);
    else if(n==='land') tone(120,t,0.08,'triangle',0.1,0.5);
    else if(n==='slide') tone(260,t,0.25,'sawtooth',0.07,0.4);
    else if(n==='wire') tone(900,t,0.25,'sine',0.12,0.3);
    else if(n==='coin') { tone(1320,t,0.08,'square',0.09,null); tone(1760,t+0.06,0.1,'square',0.09,null); }
    else if(n==='hurt') tone(200,t,0.3,'sawtooth',0.15,0.3);
    else if(n==='relic'){ [0,1,2,3].forEach(k=>tone(mtof(76+k*3),t+k*0.08,0.18,'square',0.1,null)); }
  },
  bgmStart(){ if(bgmOn) return; AC(); bgmOn=true; bgmT=(actx?actx.currentTime:0)+0.05; bgmStep=0; bgmIv=setInterval(bgmSchedule,40); },
  toggleMute(){ muted=!muted; AC(); if(master) master.gain.value=muted?0:0.5; document.getElementById('btnMute').textContent=muted?'🔇':'🔊'; return muted; }
};

})();
