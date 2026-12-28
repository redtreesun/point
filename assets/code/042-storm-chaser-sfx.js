/* 042-storm-chaser shared SFX + BGM, extracted from 042-storm-chaser-ultra.html. Added: GameSFX.ensure (creates the AudioContext on first user gesture). */
(function(){
// ---------- GameSFX (Web Audio) ----------
let AC=null, master=null, muted=false, bgmTimer=null, bgmStep=0, nextT=0;
const BPM=174;
function ensureAudio(){ if(AC) return; try{ AC=new (window.AudioContext||window.webkitAudioContext)(); master=AC.createGain(); master.gain.value=muted?0:0.45; master.connect(AC.destination); }catch(e){ AC=null; } }
function tone(freq,dur,type,vol,when){ if(!AC) return; const o=AC.createOscillator(), g=AC.createGain(); o.type=type; o.frequency.setValueAtTime(freq,when); g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); o.connect(g); g.connect(master); o.start(when); o.stop(when+dur+0.05); }
function noise(dur,vol,when,hp){ if(!AC) return; const len=Math.floor(AC.sampleRate*dur), b=AC.createBuffer(1,len,AC.sampleRate), d=b.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1; const s=AC.createBufferSource(), g=AC.createGain(), f=AC.createBiquadFilter(); s.buffer=b; f.type='highpass'; f.frequency.value=hp||5000; g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); s.connect(f); f.connect(g); g.connect(master); s.start(when); }
const BASS=[43.65,43.65,46.25,43.65,38.89,43.65,36.71,43.65];
const GameSFX={
  hit(){ if(!AC) return; noise(0.15,0.4,AC.currentTime,200); tone(70,0.2,'sine',0.5,AC.currentTime); },
  coin(){ if(!AC) return; tone(880,0.1,'triangle',0.2,AC.currentTime); tone(1320,0.12,'triangle',0.15,AC.currentTime+0.06); },
  thunder(){ if(!AC) return; noise(1.2,0.5,AC.currentTime,30); },
  ui(){ if(!AC) return; tone(520,0.08,'triangle',0.15,AC.currentTime); },
  bgmStart(){
    if(!AC||bgmTimer) return; bgmStep=0; nextT=AC.currentTime+0.05; const stepDur=60/BPM/4;
    bgmTimer=setInterval(()=>{
      while(nextT<AC.currentTime+0.12){
        const s=bgmStep%16;
        if(s===0||s===10) tone(55,0.15,'sine',0.8,nextT);             // kick (DnB)
        if(s===4||s===12) noise(0.1,0.3,nextT,900);                    // snare
        noise(0.02,0.04,nextT,9000);                                    // hat
        if(s%3===0) tone(BASS[(bgmStep/3|0)%8],0.18,'sawtooth',0.12,nextT);  // rolling reese bass
        if(s===8&&(bgmStep/16|0)%2===1) tone(523.25,0.4,'triangle',0.06,nextT); // pad stab
        bgmStep++; nextT+=stepDur;
      }
    },25);
  },
  bgmStop(){ if(bgmTimer){ clearInterval(bgmTimer); bgmTimer=null; } },
  setMute(m){ muted=m; if(master) master.gain.value=m?0:0.45; }
};
window.GameSFX=GameSFX;
window.GameSFX.ensure=ensureAudio;
})();
