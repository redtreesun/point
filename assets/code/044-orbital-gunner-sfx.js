/* 044-orbital-gunner shared SFX + BGM, extracted from 044-orbital-gunner-ultra.html. Added: GameSFX.ensure (creates the AudioContext on first user gesture). */
(function(){
// ---------- GameSFX ----------
let AC=null, master=null, muted=false, bgmTimer=null, bgmStep=0, nextT=0;
const BPM=138;
function ensureAudio(){ if(AC) return; try{ AC=new (window.AudioContext||window.webkitAudioContext)(); master=AC.createGain(); master.gain.value=muted?0:0.4; master.connect(AC.destination); }catch(e){ AC=null; } }
function tone(freq,dur,type,vol,when,detune){ if(!AC) return; const o=AC.createOscillator(), g=AC.createGain(); o.type=type; o.frequency.setValueAtTime(freq,when); if(detune) o.detune.value=detune; g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); o.connect(g); g.connect(master); o.start(when); o.stop(when+dur+0.05); }
function noise(dur,vol,when,hp){ if(!AC) return; const len=Math.floor(AC.sampleRate*dur), b=AC.createBuffer(1,len,AC.sampleRate), d=b.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1; const s=AC.createBufferSource(), g=AC.createGain(), f=AC.createBiquadFilter(); s.buffer=b; f.type='highpass'; f.frequency.value=hp||6000; g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); s.connect(f); f.connect(g); g.connect(master); s.start(when); }
const BASS=[36.7,36.7,43.65,36.7,32.7,36.7,41.2,49];
const GameSFX={
  shot(charge){ if(!AC) return; const t=AC.currentTime; tone(880-charge*500,0.12,'sawtooth',0.12+charge*0.12,t); noise(0.05,0.1,t,4000); },
  boom(){ if(!AC) return; noise(0.4,0.4,AC.currentTime,200); tone(60,0.3,'sine',0.5,AC.currentTime); },
  hurt(){ if(!AC) return; tone(180,0.3,'square',0.2,AC.currentTime); },
  ui(){ if(!AC) return; tone(1040,0.08,'triangle',0.15,AC.currentTime); },
  bgmStart(){
    if(!AC||bgmTimer) return; bgmStep=0; nextT=AC.currentTime+0.05; const stepDur=60/BPM/4;
    bgmTimer=setInterval(()=>{
      while(nextT<AC.currentTime+0.12){
        const s=bgmStep%16, bar=(bgmStep/16|0)%8;
        if(s%4===0) tone(55,0.14,'sine',0.9,nextT);                          // four-on-floor kick
        if(s===4||s===12) noise(0.08,0.2,nextT,2500);                         // clap
        if(s%2===1) noise(0.02,0.05,nextT,9000);                              // off-beat hat
        tone(BASS[bar]*(s%2?2:1),0.11,'sawtooth',0.1,nextT);                  // acid-ish bass 16ths
        if(s===0 && bar%2===0){ tone(BASS[bar]*8,0.3,'sawtooth',0.05,nextT,12); tone(BASS[bar]*8,0.3,'sawtooth',0.05,nextT,-12); } // supersaw lead stab
        bgmStep++; nextT+=stepDur;
      }
    },25);
  },
  bgmStop(){ if(bgmTimer){ clearInterval(bgmTimer); bgmTimer=null; } },
  setMute(m){ muted=m; if(master) master.gain.value=m?0:0.4; }
};
window.GameSFX=GameSFX;
window.GameSFX.ensure=ensureAudio;
})();
