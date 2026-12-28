/* POINT 공용 에셋 · 026-grimoire-rush · GameSFX · 원본 games 파일에서 복사 */
(function(){
"use strict";
/* ============ GameSFX (Web Audio · 절차적 BGM/효과음) ============ */
let actx=null, master=null, muted=false, bgmOn=false, bgmT=0, bgmStep=0, bgmIv=null;
const CHORDS=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];  // Am, F, C, G 계열
const ARP=[0,1,2,1,0,2,1,2];
function AC(){
  if(!actx){ try{ actx=new (window.AudioContext||window.webkitAudioContext)(); master=actx.createGain(); master.gain.value=muted?0:0.5; master.connect(actx.destination);}catch(e){ actx=null; } }
  if(actx&&actx.state==='suspended') actx.resume();
  return actx;
}
function mtof(m){ return 440*Math.pow(2,(m-69)/12); }
function tone(f,t,d,type,v,slide){
  const c=AC(); if(!c) return;
  const o=c.createOscillator(), a=c.createGain();
  o.type=type||'square'; o.frequency.setValueAtTime(f,t);
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);
  a.gain.setValueAtTime(0.0001,t); a.gain.exponentialRampToValueAtTime(Math.max(0.0002,v||0.1),t+0.01);
  a.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(a); a.connect(master); o.start(t); o.stop(t+d+0.05);
}
function bgmSchedule(){
  const c=AC(); if(!c||!bgmOn) return;
  const eighth=60/150/2; // 150 BPM
  while(bgmT<c.currentTime+0.15){
    const i=bgmStep%8, bar=Math.floor(bgmStep/8)%4, ch=CHORDS[bar];
    if(i===0) tone(mtof(ch[0]-12),bgmT,eighth*8,'sawtooth',0.035,null);       // 파이프오르간 베이스
    if(i===0) tone(mtof(ch[1]),bgmT,eighth*8,'triangle',0.02,null);          // 오르간 패드
    tone(mtof(ch[ARP[i]]+(i>=4?12:0)),bgmT,eighth*0.85,'square',0.028,null);   // 칩튠 아르페지오
    if(i%2===1) tone(mtof(ch[0]-24),bgmT,0.05,'square',0.02,null);            // 록 드라이브
    bgmT+=eighth; bgmStep++;
  }
}
window.GameSFX={
  sfx(name){
    const c=AC(); if(!c) return; const t=c.currentTime;
    if(name==='hit') tone(260,t,0.08,'square',0.12,0.5);
    else if(name==='swing') tone(900,t,0.09,'sawtooth',0.06,0.3);
    else if(name==='spell') tone(300,t,0.35,'triangle',0.2,3);
    else if(name==='ice') tone(1400,t,0.3,'sine',0.14,0.4);
    else if(name==='hurt') tone(160,t,0.2,'square',0.15,0.4);
    else if(name==='jump') tone(420,t,0.12,'triangle',0.1,2);
    else if(name==='relic'){ [0,1,2,3].forEach(k=>tone(mtof(72+k*4),t+k*0.09,0.18,'square',0.1,null)); }
    else if(name==='dodge') tone(700,t,0.12,'sine',0.1,0.3);
  },
  bgmStart(){ if(bgmOn) return; AC(); bgmOn=true; bgmT=(actx?actx.currentTime:0)+0.05; bgmStep=0; bgmIv=setInterval(bgmSchedule,40); },
  bgmStop(){ bgmOn=false; if(bgmIv) clearInterval(bgmIv); bgmIv=null; },
  toggleMute(){ muted=!muted; AC(); if(master) master.gain.value=muted?0:0.5; document.getElementById('btnMute').textContent=muted?'🔇':'🔊'; return muted; }
};

})();
