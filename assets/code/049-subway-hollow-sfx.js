/* 049-subway-hollow-ultra.html : GameSFX (procedural BGM + effects), copied from the original game. Top-level lets (AC, master, muted) are shared by the demo. */
/* ---------- Audio: ambient noise × chiptune 90 BPM ---------- */
let AC = null, master = null, nextT = 0, step = 0, muted = false, noiseBuf = null, padGain = null;
const mtof = m => 440 * Math.pow(2, (m-69)/12);
const ARP = [57,60,64,69, 57,60,64,72, 55,59,62,67, 55,59,64,71];
const BASS = [33,0,33,0, 36,0,36,0, 31,0,31,0, 33,0,33,0];
function sq(f, t, dur, vol){ const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f;
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.02); }
function tri(f, t, dur, vol){ const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.02); }
function schedule(){
  if (!AC) return;
  const sixteenth = 60/90/4;
  while (nextT < AC.currentTime + 0.15){
    const s = step % 16;
    sq(mtof(ARP[s]), nextT, sixteenth*0.8, 0.04);
    if (BASS[s]) tri(mtof(BASS[s]), nextT, sixteenth*1.6, 0.18);
    if (s === 0 || s === 8){ const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(90,nextT); o.frequency.exponentialRampToValueAtTime(40,nextT+0.12); g.gain.setValueAtTime(0.3,nextT); g.gain.exponentialRampToValueAtTime(0.001,nextT+0.15); o.connect(g).connect(master); o.start(nextT); o.stop(nextT+0.16); }
    nextT += sixteenth; step++;
  }
}
const GameSFX = {
  init(){
    if (AC) return;
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return; }
    master = AC.createGain(); master.gain.value = muted ? 0 : 0.45; master.connect(AC.destination);
    // ambient pink-ish noise bed with slow LFO
    const len = AC.sampleRate*2; noiseBuf = AC.createBuffer(1,len,AC.sampleRate); const d = noiseBuf.getChannelData(0);
    let b0=0; for (let i=0;i<len;i++){ const w = Math.random()*2-1; b0 = 0.98*b0 + 0.02*w; d[i] = b0*6; }
    const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    padGain = AC.createGain(); padGain.gain.value = 0.12;
    const lfo = AC.createOscillator(), lfoG = AC.createGain(); lfo.frequency.value = 0.08; lfoG.gain.value = 0.06; lfo.connect(lfoG).connect(padGain.gain); lfo.start();
    src.connect(lp).connect(padGain).connect(master); src.start();
    nextT = AC.currentTime + 0.1; setInterval(schedule, 25);
  },
  tone(f, dur, vol, type){ if (!AC) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type||'square'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*0.6,t+dur); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.02); },
  step(){ this.tone(60, 0.06, 0.05, 'triangle'); },
  hurt(){ this.tone(180, 0.35, 0.3, 'sawtooth'); },
  dash(){ this.tone(520, 0.15, 0.12, 'square'); },
  pick(){ this.tone(880, 0.12, 0.12, 'square'); },
  click(){ this.tone(660, 0.05, 0.1, 'square'); },
  relic(){ this.tone(523, 0.12, 0.15, 'triangle'); setTimeout(() => this.tone(784, 0.2, 0.15, 'triangle'), 120); }
};

window.GameSFX = GameSFX;
