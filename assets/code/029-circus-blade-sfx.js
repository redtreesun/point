/* POINT 공용 에셋 · 029-circus-blade · GameSFX · 원본 games 파일에서 복사 */
(function(){
"use strict";
/* ---------- GameSFX (스카 펑크 왈츠 172 BPM, 3/4) ---------- */
let actx=null, master=null, muted=false, bgmOn=false, bgmT=0, bgmStep=0, bgmIv=null;
const WALTZ_ROOT=[50,48,43,45];           // D3 · C3 · G2 · A2 (3/4 베이스)
const TUBA=[0,0,0]; const BRASS=[62,65,69,65,62,58,60,62,65,62,60,57];
function AC(){ if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); master=actx.createGain(); master.gain.value=muted?0:0.5; master.connect(actx.destination);}catch(e){actx=null;} } if(actx&&actx.state==='suspended') actx.resume(); return actx; }
function mtof(m){ return 440*Math.pow(2,(m-69)/12); }
function tone(f,t,d,type,v,slide){ const c=AC(); if(!c) return; const o=c.createOscillator(), a=c.createGain(); o.type=type||'sawtooth'; o.frequency.setValueAtTime(f,t); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d); a.gain.setValueAtTime(0.0001,t); a.gain.exponentialRampToValueAtTime(Math.max(0.0002,v||0.1),t+0.02); a.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(a); a.connect(master); o.start(t); o.stop(t+d+0.05); }
function bgmSchedule(){
  const c=AC(); if(!c||!bgmOn) return; const beat=60/172;
  while(bgmT<c.currentTime+0.15){
    const i=bgmStep%3, bar=Math.floor(bgmStep/3)%4;
    if(i===0) tone(mtof(WALTZ_ROOT[bar]),bgmT,beat*0.9,'triangle',0.12,null);                // 오um 베이스 (강박)
    if(i>0)  tone(mtof(WALTZ_ROOT[bar]+7),bgmT,beat*0.8,'sawtooth',0.03,null);              // 아코디언 화음
    if(i===0) tone(mtof(BRASS[(bgmStep/3)%BRASS.length|0]),bgmT,beat*1.2,'square',0.03,null); // 브라스 리드
    if(i===2) tone(mtof(BRASS[((bgmStep/3)|0)%BRASS.length]+12),bgmT+beat*0.5,beat*0.2,'triangle',0.02,null); // 스퀘어 장식음
    bgmT+=beat; bgmStep++;
  }
}
window.GameSFX={
  sfx(n){ const c=AC(); if(!c) return; const t=c.currentTime;
    if(n==='slash') tone(1100,t,0.12,'sawtooth',0.12,0.2);
    else if(n==='perfect') tone(1320,t,0.1,'triangle',0.15,1.5);
    else if(n==='miss') tone(180,t,0.2,'square',0.12,0.5);
    else if(n==='dodge') tone(700,t,0.12,'sine',0.1,2);
    else if(n==='hurt') tone(140,t,0.25,'square',0.15,0.4);
    else if(n==='special') { [0,1,2,3].forEach(k=>tone(mtof(72+k*3),t+k*0.05,0.2,'square',0.12,null)); }
    else if(n==='relic'){ [0,1,2].forEach(k=>tone(mtof(76+k*4),t+k*0.09,0.2,'triangle',0.12,null)); }
  },
  bgmStart(){ if(bgmOn) return; AC(); bgmOn=true; bgmT=(actx?actx.currentTime:0)+0.05; bgmStep=0; bgmIv=setInterval(bgmSchedule,40); },
  toggleMute(){ muted=!muted; AC(); if(master) master.gain.value=muted?0:0.5; document.getElementById('btnMute').textContent=muted?'🔇':'🔊'; return muted; }
};

})();
