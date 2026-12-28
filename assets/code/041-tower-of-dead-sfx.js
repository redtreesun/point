/* 041-tower-of-dead shared SFX + BGM, extracted from 041-tower-of-dead-ultra.html. Added: GameSFX.ensure (creates the AudioContext on first user gesture). */
(function(){
// ---------- GameSFX (Web Audio) ----------
let AC=null, master=null, muted=false, bgmTimer=null, bgmStep=0, nextT=0;
const BPM=170;
function ensureAudio(){
  if(AC) return;
  try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:0.5;master.connect(AC.destination);}catch(e){AC=null;}
}
function tone(freq,dur,type,vol,when){
  if(!AC) return; const o=AC.createOscillator(), g=AC.createGain();
  o.type=type; o.frequency.setValueAtTime(freq,when); g.gain.setValueAtTime(vol,when);
  g.gain.exponentialRampToValueAtTime(0.0001,when+dur); o.connect(g); g.connect(master); o.start(when); o.stop(when+dur+0.05);
}
function noise(dur,vol,when,hp){
  if(!AC) return; const len=Math.floor(AC.sampleRate*dur), b=AC.createBuffer(1,len,AC.sampleRate), d=b.getChannelData(0);
  for(let i=0;i<len;i++) d[i]=(Math.random()*2-1);
  const s=AC.createBufferSource(), g=AC.createGain(), f=AC.createBiquadFilter(); s.buffer=b; f.type='highpass'; f.frequency.value=hp||6000;
  g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); s.connect(f); f.connect(g); g.connect(master); s.start(when);
}
const BASS=[41.2,41.2,49,41.2, 41.2,36.7,41.2,55]; // E1-ish riff
const GameSFX={
  shot(charge){ if(!AC) return; const t=AC.currentTime; tone(180+charge*200,0.12,'sawtooth',0.15+charge*0.1,t); noise(0.08,0.12+charge*0.1,t,3000); },
  hit(){ if(!AC) return; noise(0.06,0.2,AC.currentTime,2000); },
  hurt(){ if(!AC) return; const t=AC.currentTime; tone(90,0.3,'square',0.25,t); },
  reload(){ if(!AC) return; const t=AC.currentTime; tone(600,0.05,'square',0.08,t); tone(900,0.05,'square',0.08,t+0.07); },
  ui(){ if(!AC) return; tone(520,0.08,'triangle',0.15,AC.currentTime); },
  bgmStart(){
    if(!AC||bgmTimer) return; bgmStep=0; nextT=AC.currentTime+0.05;
    const stepDur=60/BPM/4;
    bgmTimer=setInterval(()=>{
      while(nextT<AC.currentTime+0.12){
        const s=bgmStep%16;
        if(s%4===0) { tone(60,0.18,'sine',0.9,nextT); }           // kick (sine sweep approx)
        if(s===4||s===12){ noise(0.12,0.35,nextT,800); }           // snare
        noise(0.03,0.05,nextT,8000);                                 // hat
        if(s%2===0){ tone(BASS[(bgmStep/2|0)%8],0.13,'sawtooth',0.12,nextT); } // driving bass
        if(s===0&&(bgmStep/16|0)%2===1){ tone(329.6,0.6,'square',0.06,nextT); } // lead stab
        bgmStep++; nextT+=stepDur;
      }
    },25);
  },
  bgmStop(){ if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;} },
  setMute(m){ muted=m; if(master) master.gain.value=m?0:0.5; }
};
window.GameSFX=GameSFX;
window.GameSFX.ensure=ensureAudio;
})();
