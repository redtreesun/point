/* 050-ice-fisher-ultra.html : GameSFX (procedural BGM + effects), copied from the original game. Top-level lets (AC, master, muted) are shared by the demo. */
/* ---------- Audio: lo-fi chill 75 BPM ---------- */
let AC = null, master = null, nextT = 0, step = 0, muted = false, noiseBuf = null;
const mtof = m => 440 * Math.pow(2, (m-69)/12);
const CHORDS = [[57,60,64,67],[53,57,60,64],[55,59,62,66],[52,55,59,63]];
function rhodes(f, t, dur, vol){ const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter();
  o.type = 'sine'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f*4; const g2 = AC.createGain(); g2.gain.value = 0.15;
  lp.type = 'lowpass'; lp.frequency.value = 1400;
  g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(vol,t+0.01); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g); o2.connect(g2).connect(g); g.connect(lp).connect(master); o.start(t); o2.start(t); o.stop(t+dur+0.05); o2.stop(t+dur+0.05); }
function kick(t){ const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(100,t); o.frequency.exponentialRampToValueAtTime(42,t+0.14);
  g.gain.setValueAtTime(0.45,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.2); o.connect(g).connect(master); o.start(t); o.stop(t+0.22); }
function hat(t){ if (!noiseBuf) return; const s = AC.createBufferSource(), h = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noiseBuf; h.type = 'highpass'; h.frequency.value = 7000; g.gain.setValueAtTime(0.05,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.05); s.connect(h).connect(g).connect(master); s.start(t, 0.1); s.stop(t+0.06); }
function schedule(){
  if (!AC) return;
  const eighth = 60/75/2;
  while (nextT < AC.currentTime + 0.15){
    const s = step % 16, bar = (step >> 4) % 4;
    if (s % 8 === 0){ const ch = CHORDS[bar]; for (const n of ch) rhodes(mtof(n), nextT + (n%2)*0.01, eighth*7, 0.035); }
    if (s === 0 || s === 10) kick(nextT);
    if (s % 2 === 0) hat(nextT);
    nextT += eighth; step++;
  }
}
const GameSFX = {
  init(){
    if (AC) return;
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return; }
    master = AC.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(AC.destination);
    const len = AC.sampleRate; noiseBuf = AC.createBuffer(1, len, AC.sampleRate); const d = noiseBuf.getChannelData(0);
    for (let i=0;i<len;i++) d[i] = Math.random()*2-1;
    // vinyl crackle bed
    const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true; const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 3000; const cg = AC.createGain(); cg.gain.value = 0.006;
    src.connect(bp).connect(cg).connect(master); src.start();
    nextT = AC.currentTime + 0.1; setInterval(schedule, 25);
  },
  tone(f, dur, vol, type){ if (!AC) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type||'sine'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*0.7,t+dur); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.02); },
  splash(){ if (!AC || !noiseBuf) return; const t = AC.currentTime, s = AC.createBufferSource(), g = AC.createGain(), bp = AC.createBiquadFilter(); s.buffer = noiseBuf; bp.type = 'bandpass'; bp.frequency.value = 1200; g.gain.setValueAtTime(0.3,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.3); s.connect(bp).connect(g).connect(master); s.start(t); },
  bite(){ this.tone(880, 0.15, 0.12, 'triangle'); },
  reel(){ this.tone(220, 0.05, 0.03, 'sine'); },
  snap(){ this.tone(200, 0.3, 0.3, 'square'); },
  hurt(){ this.tone(140, 0.3, 0.25, 'sine'); },
  catch(){ this.tone(523, 0.12, 0.15, 'triangle'); setTimeout(() => this.tone(784, 0.22, 0.15, 'triangle'), 110); },
  click(){ this.tone(660, 0.05, 0.08, 'sine'); }
};

window.GameSFX = GameSFX;
