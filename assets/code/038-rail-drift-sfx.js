/* 038 레일 드리프트 GameSFX (copied from /rooms/k9afe97b/files/038-rail-drift-ultra.html) */
(function(){
'use strict';
let muted=false;
/* ---------- GameSFX (shiti-pop x wahu, 118 BPM) ---------- */
let AC=null,master=null,musicOn=false,nextT=0,sIdx=0,timer=null;
const BPM=118,S16=60/BPM/4;
const BASS=[50,0,0,53,0,0,55,0, 50,0,0,57,0,0,55,0, 48,0,0,50,0,0,53,0, 55,0,57,0,55,0,53,0];
const CHORD=[[62,66,69],[60,64,67],[58,62,65],[62,66,69]];
const LEAD=[74,0,71,0,69,0,66,0,74,0,76,0,78,0,76,0, 74,0,71,0,69,0,66,0,67,0,69,0,71,0,0,0];
function mtof(m){return 440*Math.pow(2,(m-69)/12);}
function ensureAC(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:0.42;master.connect(AC.destination);}catch(e){AC=null;return;}}
  if(AC.state==='suspended')AC.resume();
}
function tone(f,t,d,type,vol,bend){
  const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(bend)o.frequency.exponentialRampToValueAtTime(f*bend,t+d*0.5);
  gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+0.01);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(gn);gn.connect(master);o.start(t);o.stop(t+d+0.05);
}
function noise(t,d,vol,hp){
  const len=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,len,AC.sampleRate),da=b.getChannelData(0);
  for(let i=0;i<len;i++)da[i]=(Math.random()*2-1)*(1-i/len);
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),gn=AC.createGain();
  s.buffer=b;f.type='highpass';f.frequency.value=hp;gn.gain.value=vol;s.connect(f);f.connect(gn);gn.connect(master);s.start(t);
}
function schedule(step,t){
  const s=step%32,bar=Math.floor(step/32)%4,ch=CHORD[bar];
  if(BASS[s])tone(mtof(BASS[s]),t,S16*1.6,'triangle',0.2);
  if(s%8===0)ch.forEach(m=>tone(mtof(m),t,S16*3,'sine',0.04,1.01));
  if(s%4===0)noise(t,0.08,0.18,2000);
  if(s%8===4)noise(t,0.12,0.22,1200);
  if(s%2===0)tone(mtof(ch[0]+24),t,S16*0.6,'square',0.02);
  if(LEAD[s]&&bar%2===1)tone(mtof(LEAD[s]),t,S16*1.2,'triangle',0.08,1.02);
}
function pump(){
  if(!AC||!musicOn)return;
  while(nextT<AC.currentTime+0.12){schedule(sIdx,nextT);nextT+=S16;sIdx++;}
}
function startMusic(){ensureAC();if(!AC||musicOn)return;musicOn=true;nextT=AC.currentTime+0.05;timer=setInterval(pump,25);}
const GameSFX={
  play(name){
    if(!AC||muted)return;const t=AC.currentTime;
    if(name==='coin')tone(1318,t,0.09,'triangle',0.12,1.5);
    else if(name==='crash')noise(t,0.35,0.4,80);
    else if(name==='drift')noise(t,0.18,0.12,2500);
    else if(name==='boost')tone(440,t,0.25,'sawtooth',0.1,2);
    else if(name==='click')tone(660,t,0.05,'triangle',0.1);
  },
  setMute(m){muted=m;if(master)master.gain.value=m?0:0.42;},
  startBGM:startMusic
};
window.GameSFX=GameSFX;
})();
