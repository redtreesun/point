/* POINT 공용 에셋 · 027-gear-brawler · GameSFX · 원본 games 파일에서 복사 */
(function(){
"use strict";
/* ---------- GameSFX (Web Audio · 128 BPM 인더스트리얼 메탈) ---------- */
let actx=null, master=null, muted=false, bgmOn=false, bgmT=0, bgmStep=0, bgmIv=null;
const RIFF=[0,0,3,0,0,5,0,-2,0,0,3,0,7,5,3,2];
function AC(){ if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); master=actx.createGain(); master.gain.value=muted?0:0.5; master.connect(actx.destination);}catch(e){actx=null;} } if(actx&&actx.state==='suspended') actx.resume(); return actx; }
function mtof(m){ return 440*Math.pow(2,(m-69)/12); }
function tone(f,t,d,type,v,slide){ const c=AC(); if(!c) return; const o=c.createOscillator(), a=c.createGain(); o.type=type||'sawtooth'; o.frequency.setValueAtTime(f,t); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d); a.gain.setValueAtTime(0.0001,t); a.gain.exponentialRampToValueAtTime(Math.max(0.0002,v||0.1),t+0.01); a.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(a); a.connect(master); o.start(t); o.stop(t+d+0.05); }
function noise(t,d,v){ const c=AC(); if(!c) return; const b=c.createBuffer(1,Math.floor(c.sampleRate*d),c.sampleRate), ch=b.getChannelData(0); for(let i=0;i<ch.length;i++) ch[i]=(Math.random()*2-1)*(1-i/ch.length); const s=c.createBufferSource(), a=c.createGain(); s.buffer=b; a.gain.value=v||0.2; s.connect(a); a.connect(master); s.start(t); }
function bgmSchedule(){
  const c=AC(); if(!c||!bgmOn) return; const sx=60/128/4, root=40;
  while(bgmT<c.currentTime+0.15){
    const i=bgmStep%16;
    if(i%4===0) tone(mtof(root-12),bgmT,sx*0.8,'sine',0.14,0.4);      // 킥
    if(i%4===0) tone(mtof(root+12),bgmT,sx*3.8,'sawtooth',0.025,null); // 베이스 펄스
    if(i===4||i===12) noise(bgmT,0.08,0.12);                          // 스네어
    tone(mtof(root+RIFF[i]),bgmT,sx*0.9,'square',0.035,null);          // 디스토션 리프
    bgmT+=sx; bgmStep++;
  }
}
window.GameSFX={
  sfx(n){ const c=AC(); if(!c) return; const t=c.currentTime;
    if(n==='punch'){ tone(180,t,0.12,'square',0.15,0.4); noise(t,0.05,0.15); }
    else if(n==='grab') tone(300,t,0.15,'triangle',0.12,1.5);
    else if(n==='throw') tone(600,t,0.25,'sawtooth',0.12,0.3);
    else if(n==='hurt') tone(120,t,0.2,'square',0.15,0.5);
    else if(n==='guard') tone(900,t,0.06,'square',0.1,0.5);
    else if(n==='relic'){ [0,1,2].forEach(k=>tone(mtof(64+k*7),t+k*0.1,0.2,'square',0.1,null)); }
    else if(n==='jump') tone(260,t,0.1,'triangle',0.1,2);
  },
  bgmStart(){ if(bgmOn) return; AC(); bgmOn=true; bgmT=(actx?actx.currentTime:0)+0.05; bgmStep=0; bgmIv=setInterval(bgmSchedule,40); },
  bgmStop(){ bgmOn=false; if(bgmIv) clearInterval(bgmIv); bgmIv=null; },
  toggleMute(){ muted=!muted; AC(); if(master) master.gain.value=muted?0:0.5; document.getElementById('btnMute').textContent=muted?'🔇':'🔊'; return muted; }
};

})();
