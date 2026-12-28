/* 037 아케인 스파이어 GameSFX (copied from /rooms/k9afe97b/files/037-arcane-spire-ultra.html) */
(function(){
'use strict';
let muted=false;
/* ---------- GameSFX (choral pad + metal riff, 160 BPM) ---------- */
let AC=null,master=null,musicOn=false,nextT=0,sIdx=0,timer=null,drive=null;
const BPM=160,S16=60/BPM/4;
const RIFF=[40,0,40,0,40,0,46,0, 39,0,39,0,38,0,36,0, 40,0,40,0,43,0,40,0, 38,0,36,0,34,0,36,0];
const PADS=[[52,55,59,62],[51,54,58,61],[48,52,55,59],[50,53,57,60]];
function mtof(m){return 440*Math.pow(2,(m-69)/12);}
function ensureAC(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:0.42;master.connect(AC.destination);}catch(e){AC=null;return;}}
  if(AC.state==='suspended')AC.resume();
}
function env(o,gn,t,d,vol){gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+0.02);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);o.start(t);o.stop(t+d+0.05);}
function tone(f,t,d,type,vol,slideTo){
  const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+d);
  o.connect(gn);gn.connect(master);env(o,gn,t,d,vol);
}
function lowRiff(f,t,d,vol){
  const o=AC.createOscillator(),lp=AC.createBiquadFilter(),gn=AC.createGain();
  o.type='sawtooth';o.frequency.value=f;lp.type='lowpass';lp.frequency.value=700;lp.Q.value=4;
  o.connect(lp);lp.connect(gn);gn.connect(master);env(o,gn,t,d,vol);
}
function noise(t,d,vol,hp){
  const len=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,len,AC.sampleRate),da=b.getChannelData(0);
  for(let i=0;i<len;i++)da[i]=(Math.random()*2-1)*(1-i/len);
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),gn=AC.createGain();
  s.buffer=b;f.type='highpass';f.frequency.value=hp;gn.gain.value=vol;s.connect(f);f.connect(gn);gn.connect(master);s.start(t);
}
function schedule(step,t){
  const s=step%32,bar=Math.floor(step/32)%4,pad=PADS[bar];
  if(s%16===0)pad.forEach(m=>tone(mtof(m),t,S16*15,'sine',0.035));
  if(s%16===0)pad.forEach(m=>tone(mtof(m+12),t,S16*15,'triangle',0.012));
  if(RIFF[s])lowRiff(mtof(RIFF[s]),t,S16*0.9,0.11);
  if(s%4===0)noise(t,0.14,0.2,60);
  if(s%8===4)noise(t,0.09,0.25,1600);
  if(s%2===1)noise(t,0.025,0.05,8000);
  if(s%8===0)tone(55,t,0.18,'sine',0.5,35);
}
function pump(){
  if(!AC||!musicOn)return;
  while(nextT<AC.currentTime+0.12){schedule(sIdx,nextT);nextT+=S16;sIdx++;}
}
function startMusic(){ensureAC();if(!AC||musicOn)return;musicOn=true;nextT=AC.currentTime+0.05;timer=setInterval(pump,25);}
const GameSFX={
  play(name){
    if(!AC||muted)return;const t=AC.currentTime;
    if(name==='cast')tone(660,t,0.12,'triangle',0.12,1320);
    else if(name==='hit')tone(300,t,0.05,'square',0.05,150);
    else if(name==='boom')noise(t,0.3,0.35,120);
    else if(name==='gold')tone(988,t,0.12,'triangle',0.12,1976);
    else if(name==='click')tone(520,t,0.05,'triangle',0.1);
    else if(name==='leak')tone(120,t,0.3,'sawtooth',0.12,60);
    else if(name==='place')tone(440,t,0.08,'sine',0.14,880);
  },
  setMute(m){muted=m;if(master)master.gain.value=m?0:0.42;},
  startBGM:startMusic
};
window.GameSFX=GameSFX;
})();
