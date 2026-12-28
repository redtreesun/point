/* 047-pirate-cannon-ultra.html : GameSFX (procedural BGM + effects), copied from the original game. Top-level lets (AC, master, muted) are shared by the demo. */
/* ---------- Audio: shanty × metal, 144 BPM ---------- */
let AC = null, master = null, nextT = 0, step = 0, muted = false, noiseBuf = null;
const mtof = m => 440 * Math.pow(2, (m-69)/12);
const MEL = [52,0,55,0,59,0,57,0, 55,0,52,0,50,0,52,0];
const BAS = [40,40,0,40, 40,0,43,0, 38,38,0,38, 36,0,40,0];
function note(f, t, dur, vol, type, lp){
  const o = AC.createOscillator(), g = AC.createGain(), fl = AC.createBiquadFilter();
  o.type = type; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = lp || 2200;
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0008, t+dur);
  o.connect(fl).connect(g).connect(master); o.start(t); o.stop(t+dur+0.05);
}
function kick(t){ const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(38,t+0.12);
  g.gain.setValueAtTime(0.7,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.18); o.connect(g).connect(master); o.start(t); o.stop(t+0.2); }
function snare(t){ if (!noiseBuf) return; const s = AC.createBufferSource(), h = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = noiseBuf; h.type = 'highpass'; h.frequency.value = 1500; g.gain.setValueAtTime(0.35,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.14);
  s.connect(h).connect(g).connect(master); s.start(t, 0.1); s.stop(t+0.15); }
function schedule(){
  if (!AC) return;
  const eighth = 60/144/2;
  while (nextT < AC.currentTime + 0.15){
    const s = step % 16;
    if (MEL[s]) note(mtof(MEL[s]), nextT, eighth*1.6, 0.07, 'sawtooth', 2600);
    if (BAS[s]) note(mtof(BAS[s]), nextT, eighth*0.8, 0.16, 'square', 700);
    if (s % 8 === 0 || s === 10) kick(nextT);
    if (s === 4 || s === 12) snare(nextT);
    nextT += eighth; step++;
  }
}
const GameSFX = {
  init(){
    if (AC) return;
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return; }
    master = AC.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(AC.destination);
    const len = AC.sampleRate * 0.5; noiseBuf = AC.createBuffer(1, len, AC.sampleRate); const d = noiseBuf.getChannelData(0);
    for (let i=0;i<len;i++) d[i] = Math.random()*2-1;
    nextT = AC.currentTime + 0.1; setInterval(schedule, 25);
  },
  tone(f, dur, vol, type){ if (!AC) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type||'square'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*0.5, t+dur); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.02); },
  boom(){ if (!AC || !noiseBuf) return; const t = AC.currentTime, s = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noiseBuf; fl.type = 'lowpass'; fl.frequency.value = 500; g.gain.setValueAtTime(0.8,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.5); s.connect(fl).connect(g).connect(master); s.start(t); },
  fire(){ this.boom(); this.tone(140, 0.2, 0.2, 'sawtooth'); },
  hit(){ this.tone(320, 0.15, 0.15, 'square'); },
  hurt(){ this.tone(90, 0.35, 0.3, 'sawtooth'); },
  click(){ this.tone(660, 0.05, 0.1, 'square'); },
  relic(){ this.tone(523, 0.12, 0.15, 'triangle'); setTimeout(() => this.tone(784, 0.2, 0.15, 'triangle'), 120); }
};

window.GameSFX = GameSFX;
