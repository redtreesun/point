/* 048-kaiju-hunter-ultra.html : GameSFX (procedural BGM + effects), copied from the original game. Top-level lets (AC, master, muted) are shared by the demo. */
/* ---------- Audio: hybrid orchestra 146 BPM ---------- */
let AC = null, master = null, nextT = 0, step = 0, muted = false, noiseBuf = null;
const mtof = m => 440 * Math.pow(2, (m-69)/12);
const BRASS = [62,0,65,0,67,0,65,0, 70,0,67,0,65,0,62,0];
const STRG = [50,53,57,50, 48,52,55,48];
function brass(f, t, dur, vol){ const o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain(), fl = AC.createBiquadFilter();
  o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = f; o2.frequency.value = f*1.005; fl.type = 'lowpass'; fl.frequency.setValueAtTime(400,t); fl.frequency.linearRampToValueAtTime(2400,t+0.05);
  g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(vol,t+0.03); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(fl); o2.connect(fl); fl.connect(g).connect(master); o.start(t); o2.start(t); o.stop(t+dur+0.05); o2.stop(t+dur+0.05); }
function strings(f, t, dur, vol){ const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(vol,t+0.25); g.gain.linearRampToValueAtTime(vol*0.7,t+dur); g.gain.exponentialRampToValueAtTime(0.001,t+dur+0.2);
  o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.3); }
function timp(t){ const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(90,t); o.frequency.exponentialRampToValueAtTime(45,t+0.2);
  g.gain.setValueAtTime(0.6,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.3); o.connect(g).connect(master); o.start(t); o.stop(t+0.32); }
function crash(t){ if (!noiseBuf) return; const s = AC.createBufferSource(), h = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = noiseBuf; h.type = 'highpass'; h.frequency.value = 5000; g.gain.setValueAtTime(0.18,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.5); s.connect(h).connect(g).connect(master); s.start(t, 0.2); s.stop(t+0.5); }
function schedule(){
  if (!AC) return;
  const sixteenth = 60/146/4;
  while (nextT < AC.currentTime + 0.15){
    const s = step % 16, bar = (step >> 4) % 8;
    if (BRASS[s] && (bar % 2 === 0 || s < 8)) brass(mtof(BRASS[s]), nextT, sixteenth*2.6, 0.09);
    if (s === 0) strings(mtof(STRG[bar]), nextT, sixteenth*14, 0.05);
    if (s === 0 || s === 8) timp(nextT);
    if (s === 0 && bar === 0) crash(nextT);
    nextT += sixteenth; step++;
  }
}
const GameSFX = {
  init(){
    if (AC) return;
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return; }
    master = AC.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(AC.destination);
    const len = AC.sampleRate*0.5; noiseBuf = AC.createBuffer(1,len,AC.sampleRate); const d = noiseBuf.getChannelData(0);
    for (let i=0;i<len;i++) d[i] = Math.random()*2-1;
    nextT = AC.currentTime + 0.1; setInterval(schedule, 25);
  },
  tone(f, dur, vol, type){ if (!AC) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type||'square'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*0.5,t+dur); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.02); },
  shot(){ this.tone(900, 0.12, 0.12, 'square'); },
  hit(){ this.tone(260, 0.2, 0.25, 'sawtooth'); },
  hurt(){ this.tone(120, 0.3, 0.3, 'sawtooth'); },
  stomp(){ timp(AC ? AC.currentTime : 0); },
  click(){ this.tone(660, 0.05, 0.1, 'square'); },
  relic(){ this.tone(523, 0.12, 0.15, 'triangle'); setTimeout(() => this.tone(784, 0.2, 0.15, 'triangle'), 120); }
};

window.GameSFX = GameSFX;
