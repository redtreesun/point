/* 045-barrage-chef shared SFX + BGM, extracted from 045-barrage-chef-ultra.html. Added: GameSFX.ensure (creates the AudioContext on first user gesture). */
(function(){
// ---------- GameSFX ----------
let AC=null, master=null, muted=false, bgmTimer=null, bgmStep=0, nextT=0;
const BPM=124;
function ensureAudio(){ if(AC) return; try{ AC=new (window.AudioContext||window.webkitAudioContext)(); master=AC.createGain(); master.gain.value=muted?0:0.45; master.connect(AC.destination); }catch(e){ AC=null; } }
function tone(freq,dur,type,vol,when){ if(!AC) return; const o=AC.createOscillator(), g=AC.createGain(); o.type=type; o.frequency.setValueAtTime(freq,when); g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); o.connect(g); g.connect(master); o.start(when); o.stop(when+dur+0.05); }
function noise(dur,vol,when,hp){ if(!AC) return; const len=Math.floor(AC.sampleRate*dur), b=AC.createBuffer(1,len,AC.sampleRate), d=b.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1; const s=AC.createBufferSource(), g=AC.createGain(), f=AC.createBiquadFilter(); s.buffer=b; f.type='highpass'; f.frequency.value=hp||3000; g.gain.setValueAtTime(vol,when); g.gain.exponentialRampToValueAtTime(0.0001,when+dur); s.connect(f); f.connect(g); g.connect(master); s.start(when); }
const WALK=[98,110,123.5,110,87.3,98,110,130.8];  // funk walking bass
const GameSFX={
  throwSfx(){ if(!AC) return; tone(660,0.07,'square',0.08,AC.currentTime); tone(330,0.06,'triangle',0.08,AC.currentTime+0.03); },
  pop(){ if(!AC) return; tone(1200,0.05,'sine',0.15,AC.currentTime); },
  hurt(){ if(!AC) return; tone(160,0.25,'sawtooth',0.2,AC.currentTime); },
  ui(){ if(!AC) return; tone(784,0.08,'triangle',0.15,AC.currentTime); },
  bgmStart(){
    if(!AC||bgmTimer) return; bgmStep=0; nextT=AC.currentTime+0.05; const stepDur=60/BPM/4;
    bgmTimer=setInterval(()=>{
      while(nextT<AC.currentTime+0.12){
        const s=bgmStep%16, bar=(bgmStep/16|0)%8;
        if(s===0||s===6||s===10) tone(55,0.12,'sine',0.7,nextT);        // kick
        if(s===4||s===12) noise(0.07,0.25,nextT,1800);                   // snare
        noise(0.015,0.04,nextT,7000);                                    // hat
        if(s%2===0) tone(WALK[(bgmStep/2|0)%8],0.14,'triangle',0.14,nextT); // walking bass
        if(s===2||s===10) tone([392,466,523][bar%3],0.09,'square',0.05,nextT); // rhodes-ish stab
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
