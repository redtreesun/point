/* 046-desert-sniper-ultra.html : GameSFX (procedural BGM + effects), copied from the original game. Top-level lets (AC, master, muted) are shared by the demo. */
/* ---------- Audio: procedural guitar/bass/drums ---------- */
let AC = null, master = null, nextT = 0, step = 0, muted = false, musicTimer = null;
const mtof = m => 440 * Math.pow(2, (m-69)/12);
const MEL = [57,0,64,0,69,0,64,0, 57,0,60,0,64,0,62,0];
const BAS = [45,0,0,0,45,0,0,0, 41,0,0,0,43,0,0,0];
function pluck(f,t,dur,vol,type){
  const o = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter();
  o.type = type || 'sawtooth'; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = 1800;
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0008,t+dur);
  o.connect(lp).connect(g).connect(master); o.start(t); o.stop(t+dur+0.05);
}
function kick(t){ const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(120,t); o.frequency.exponentialRampToValueAtTime(40,t+0.15);
  g.gain.setValueAtTime(0.6,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.2); o.connect(g).connect(master); o.start(t); o.stop(t+0.22); }
function hat(t){ const len = AC.sampleRate*0.04, b = AC.createBuffer(1,len,AC.sampleRate), d = b.getChannelData(0);
  for (let i=0;i<len;i++) d[i] = (Math.random()*2-1)*(1-i/len);
  const s = AC.createBufferSource(), h = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; h.type='highpass'; h.frequency.value=7000;
  g.gain.value = 0.12; s.connect(h).connect(g).connect(master); s.start(t); }
function schedule(){
  if (!AC) return;
  const beat = 60/108/2;
  while (nextT < AC.currentTime + 0.15){
    const s = step % 16;
    if (MEL[s]) pluck(mtof(MEL[s]), nextT, 0.35, 0.08);
    if (BAS[s]) pluck(mtof(BAS[s]), nextT, 0.45, 0.14, 'triangle');
    if (s % 4 === 0) kick(nextT);
    if (s % 2 === 1) hat(nextT);
    nextT += beat; step++;
  }
}
const GameSFX = {
  init(){
    if (AC) return;
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) { return; }
    master = AC.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(AC.destination);
    nextT = AC.currentTime + 0.1; musicTimer = setInterval(schedule, 25);
  },
  tone(f,dur,vol,type){ if (!AC) return; const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type||'square'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*0.5,t+dur); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur); o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.02); },
  noise(dur,vol){ if (!AC) return; const t = AC.currentTime, len = AC.sampleRate*dur, b = AC.createBuffer(1,len,AC.sampleRate), d = b.getChannelData(0);
    for (let i=0;i<len;i++) d[i] = (Math.random()*2-1)*(1-i/len); const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g).connect(master); s.start(t); },
  shot(){ this.noise(0.25,0.5); this.tone(180,0.25,0.25,'sawtooth'); },
  hit(){ this.tone(900,0.08,0.12,'square'); },
  hurt(){ this.tone(120,0.35,0.35,'sawtooth'); },
  click(){ this.tone(660,0.05,0.1,'square'); },
  relic(){ this.tone(523,0.12,0.15,'triangle'); setTimeout(()=>this.tone(784,0.2,0.15,'triangle'),120); }
};

window.GameSFX = GameSFX;
