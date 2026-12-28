/* 033-balloon-wyvern — GameSFX 원본 추출. 사용: GameSFX.unlock() 첫 사용자 입력에서 BGM 시작, GameSFX.sfx(name) 효과음. */
const GameSFX = {
  ac: null, master: null, nbuf: null, muted: false, timer: null, step: 0, nextT: 0,
  BPM: 134, PROG: [[41, [53, 57, 60]], [46, [58, 62, 65]], [48, [60, 64, 67]], [43, [55, 59, 62]]],
  unlock() {
    if (!this.ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      this.ac = new C(); this.master = this.ac.createGain(); this.master.gain.value = this.muted ? 0 : 0.5; this.master.connect(this.ac.destination);
      this.nbuf = this.ac.createBuffer(1, this.ac.sampleRate * 0.5, this.ac.sampleRate);
      const d = this.nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ac.state === 'suspended') this.ac.resume();
    if (!this.timer) this.startBgm();
  },
  setMute(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.5; },
  mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); },
  kick(t) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.16); },
  snare(t) { if (!this.ac) return; const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.nbuf; f.type = 'highpass'; f.frequency.value = 1500; g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12); s.connect(f); f.connect(g); g.connect(this.master); s.start(t, 0.1); s.stop(t + 0.13); },
  hat(t, v) { if (!this.ac) return; const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.nbuf; f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.03); s.connect(f); f.connect(g); g.connect(this.master); s.start(t, 0.2); s.stop(t + 0.04); },
  brass(f, t, dur, v) { if (!this.ac) return; const o = this.ac.createOscillator(), fl = this.ac.createBiquadFilter(), g = this.ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.setValueAtTime(400, t); fl.frequency.linearRampToValueAtTime(1800, t + 0.08); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(fl); fl.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  bass(f, t, dur, v) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  scheduleStep(step, t) {
    const STEP = 60 / this.BPM / 4, s = step % 16, bar = Math.floor(step / 16) % 4, pr = this.PROG[bar], root = pr[0], chord = pr[1];
    if (s === 0 || s === 8 || s === 10) this.kick(t);
    if (s === 4 || s === 12) this.snare(t);
    if (s % 2 === 0) this.hat(t, 0.04);
    if (s % 2 === 0) this.bass(this.mtof(root + 12 * (s % 4 === 2 ? 1 : 0)), t, STEP * 1.6, 0.04);
    if (s === 0 || s === 6) chord.forEach(n => this.brass(this.mtof(n + 12), t, STEP * 3, 0.018));
  },
  startBgm() {
    if (!this.ac) return; const STEP = 60 / this.BPM / 4;
    this.nextT = this.ac.currentTime + 0.1; this.step = 0;
    this.timer = setInterval(() => {
      if (!this.ac) return;
      while (this.nextT < this.ac.currentTime + 0.15) { this.scheduleStep(this.step, this.nextT); this.nextT += STEP; this.step = (this.step + 1) % 64; }
    }, 40);
  },
  sfx(name) {
    if (!this.ac) return; const t = this.ac.currentTime;
    const tone = (f, d, ty, v, sl) => { const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (sl) o.frequency.exponentialRampToValueAtTime(sl, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + d + 0.05); };
    switch (name) {
      case 'shot': tone(900, 0.04, 'triangle', 0.04, 500); break;
      case 'bomb': tone(160, 0.3, 'square', 0.14, 60); break;
      case 'hit': tone(420, 0.06, 'square', 0.06, 200); break;
      case 'kill': tone(560, 0.08, 'triangle', 0.09, 200); break;
      case 'hurt': tone(140, 0.25, 'sawtooth', 0.14, 70); break;
      case 'ammo': tone(660, 0.08, 'triangle', 0.1, 990); break;
      case 'win': [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.25, 'triangle', 0.12), i * 120)); break;
      case 'lose': [392, 311, 233].forEach((f, i) => setTimeout(() => tone(f, 0.35, 'sawtooth', 0.1), i * 200)); break;
      case 'boss': tone(80, 0.8, 'sawtooth', 0.14, 40); break;
    }
  },
};
window.GameSFX = GameSFX;
