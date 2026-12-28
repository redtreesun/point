/* 036 갤럭시 플릿 GameSFX (copied from /rooms/k9afe97b/files/036-galaxy-fleet-ultra.html) */
(function(){
'use strict';
let muted=false;
/* ---------- GameSFX (Web Audio, procedural BGM + SFX) ---------- */
let AC=null, master=null, musicOn=false, nextT=0, sIdx=0, timer=null;
const BPM=126, S16=60/BPM/4;
const BASS=[38,0,41,0,43,0,45,0,38,0,36,0,38,0,41,0,36,0,39,0,41,0,43,0,36,0,34,0,36,0,38,0];
const CHORDS=[[50,53,57,60],[48,52,55,59],[50,53,57,60],[45,48,52,55]];
const LEAD=[62,0,65,0,64,0,0,0,62,0,60,0,0,0,58,0,62,0,65,0,67,0,65,0,64,0,0,0,62,0,0,0];
function mtof(m){return 440*Math.pow(2,(m-69)/12);}
function ensureAC(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:0.45;master.connect(AC.destination);}catch(e){AC=null;return;}}
  if(AC.state==='suspended')AC.resume();
}
function tone(f,t,d,type,vol,slideTo){
  const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+d);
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
  const s=step%32, bar=Math.floor(step/16)%4, ch=CHORDS[Math.floor(step/32)%4];
  if(BASS[s]){tone(mtof(BASS[s]),t,S16*1.8,'sawtooth',0.12);}
  if(s%8===0){ch.forEach(m=>tone(mtof(m),t,S16*7,'triangle',0.035));}
  if(s%8===0)tone(mtof(ch[0]+12),t,S16*0.6,'square',0.02);
  if(s%8===4)noise(t,0.12,0.22,1800);
  if(s%8===0)tone(120,t,0.14,'sine',0.5,40);
  if(s%2===1)noise(t+(s%4===3?S16*0.25:0),0.03,0.04,7000);
  if(LEAD[s]&&bar%2===0)tone(mtof(LEAD[s]),t,S16*1.4,'square',0.035);
}
function pump(){
  if(!AC||!musicOn)return;
  while(nextT<AC.currentTime+0.12){schedule(sIdx,nextT);nextT+=S16+(sIdx%2===0?S16*0.08:-S16*0.08);sIdx++;}
}
function startMusic(){ensureAC();if(!AC||musicOn)return;musicOn=true;nextT=AC.currentTime+0.05;timer=setInterval(pump,25);}
const GameSFX={
  play(name){
    if(!AC||muted)return;const t=AC.currentTime;
    if(name==='shot')tone(880,t,0.06,'square',0.04,440);
    else if(name==='hit')tone(220,t,0.08,'sawtooth',0.08,90);
    else if(name==='boom')noise(t,0.35,0.4,80);
    else if(name==='gold')tone(988,t,0.12,'triangle',0.12,1976);
    else if(name==='click')tone(660,t,0.05,'triangle',0.1);
    else if(name==='warn')tone(180,t,0.5,'sawtooth',0.1,120);
    else if(name==='hurt')tone(140,t,0.2,'square',0.12,60);
  },
  setMute(m){muted=m;if(master)master.gain.value=m?0:0.45;},
  startBGM:startMusic
};
window.GameSFX=GameSFX;
})();
