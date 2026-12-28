/* 043-campfire-woods shared SFX + BGM, extracted from 043-campfire-woods-ultra.html. Added: GameSFX.ensure (creates the AudioContext on first user gesture). */
(function(){
// ---------- GameSFX ----------
let AC=null, master=null, muted=false, bgmTimer=null, bgmStep=0, nextT=0;
const BPM=100;
function ensureAudio(){ if(AC) return; try{ AC=new (window.AudioContext||window.webkitAudioContext)(); master=AC.createGain(); master.gain.value=muted?0:0.5; master.connect(AC.destination); }catch(e){ AC=null; } }
function tone(freq,dur,type,vol,when){ if(!AC) return; const o=AC.createOscillator(), g=AC.createGain(); o.type=type; o.frequency.setValueAtTime(freq,when); g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); o.connect(g); g.connect(master); o.start(when); o.stop(when+dur+0.05); }
function noise(dur,vol,when,hp){ if(!AC) return; const len=Math.floor(AC.sampleRate*dur), b=AC.createBuffer(1,len,AC.sampleRate), d=b.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1; const s=AC.createBufferSource(), g=AC.createGain(), f=AC.createBiquadFilter(); s.buffer=b; f.type='highpass'; f.frequency.value=hp||4000; g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); s.connect(f); f.connect(g); g.connect(master); s.start(when); }
const CHORD=[[146.8,220,293.7],[130.8,196,261.6],[110,164.8,220],[123.5,185,246.9]]; // D, C, Am, G-ish
const GameSFX={
  chop(){ if(!AC) return; noise(0.08,0.4,AC.currentTime,1500); tone(180,0.1,'square',0.12,AC.currentTime); },
  perfect(){ if(!AC) return; tone(988,0.12,'triangle',0.2,AC.currentTime); tone(1319,0.16,'triangle',0.15,AC.currentTime+0.07); },
  hurt(){ if(!AC) return; tone(140,0.25,'sawtooth',0.2,AC.currentTime); },
  ui(){ if(!AC) return; tone(523,0.08,'triangle',0.15,AC.currentTime); },
  bgmStart(){
    if(!AC||bgmTimer) return; bgmStep=0; nextT=AC.currentTime+0.05; const stepDur=60/BPM/4;
    bgmTimer=setInterval(()=>{
      while(nextT<AC.currentTime+0.12){
        const s=bgmStep%16, bar=(bgmStep/16|0)%4, ch=CHORD[bar];
        if(s===0) tone(ch[0]/2,0.5,'triangle',0.25,nextT);                      // bass
        if(s%2===0){ const n=[ch[1],ch[2],ch[1]*2,ch[2]*2][(s/2)%4]; tone(n,0.22,'triangle',0.05,nextT); } // strum/pluck arpeggio
        if(s===8) noise(0.03,0.04,nextT,6000);                                   // shaker
        if(s%4===0) tone(ch[0]*2,0.12,'sine',0.04,nextT);                         // soft pad
        bgmStep++; nextT+=stepDur;
      }
    },25);
  },
  bgmStop(){ if(bgmTimer){ clearInterval(bgmTimer); bgmTimer=null; } },
  setMute(m){ muted=m; if(master) master.gain.value=m?0:0.5; }
};
window.GameSFX=GameSFX;
window.GameSFX.ensure=ensureAudio;
})();
