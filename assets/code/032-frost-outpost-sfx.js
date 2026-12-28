/* 032-frost-outpost — GameSFX 원본 추출. 사용: GameSFX.unlock() 첫 사용자 입력에서 BGM 시작, GameSFX.sfx(name) 효과음. */
const GameSFX = {
  ac: null, master: null, nbuf: null, muted: false, timer: null, step: 0, nextT: 0,
  BPM: 88, ROOT: [50, 45, 48, 43],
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
  env(g, t, a, d, v) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); },
  pluck(f, t, v) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = 'triangle'; o.frequency.value = f; this.env(g, t, 0.005, 0.5, v); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.6); },
  drone(f, t, dur, v) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 1.0); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.1); },
  kick(t) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.16); },
  hand(t, v) { if (!this.ac) return; const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.nbuf; f.type = 'bandpass'; f.frequency.value = 2200; f.Q.value = 1.2; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.08); s.connect(f); f.connect(g); g.connect(this.master); s.start(t, 0.1); s.stop(t + 0.1); },
  scheduleStep(step, t) {
    const STEP = 60 / this.BPM / 2, s = step % 16, bar = Math.floor(step / 16) % 4;
    const root = this.ROOT[bar];
    if (s === 0 && bar === 0) { this.drone(this.mtof(root - 12), t, STEP * 16 * 4, 0.05); }
    if (s === 0 || s === 10) this.kick(t);
    if (s === 4 || s === 12) this.hand(t, 0.25);
    if (s % 2 === 0) this.hand(t, 0.05);
    // 포크 기타 아르페지오(펜타토닉)
    const seq = [0, 3, 7, 10, 12, 10, 7, 3];
    if (s % 2 === 0) this.pluck(this.mtof(root + 12 + seq[(s / 2) % 8]), t, 0.05 + 0.05 * ((s / 2) % 2));
    if (s === 0 && Math.random() < 0.5) this.pluck(this.mtof(root + 19), t + STEP * 2, 0.04);
  },
  startBgm() {
    if (!this.ac) return; const STEP = 60 / this.BPM / 2;
    this.nextT = this.ac.currentTime + 0.1; this.step = 0;
    this.timer = setInterval(() => {
      if (!this.ac) return;
      while (this.nextT < this.ac.currentTime + 0.15) { this.scheduleStep(this.step, this.nextT); this.nextT += STEP; this.step = (this.step + 1) % 64; }
    }, 40);
  },
  sfx(name) {
    if (!this.ac) return; const t = this.ac.currentTime;
    const tone = (f, d, ty, v, when, sl) => { const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t + (when || 0)); if (sl) o.frequency.exponentialRampToValueAtTime(sl, t + (when || 0) + d); g.gain.setValueAtTime(v, t + (when || 0)); g.gain.exponentialRampToValueAtTime(0.0001, t + (when || 0) + d); o.connect(g); g.connect(this.master); o.start(t + (when || 0)); o.stop(t + (when || 0) + d + 0.05); };
    switch (name) {
      case 'hit': tone(260, 0.08, 'square', 0.08, 0, 120); break;
      case 'swing': this.hand(t, 0.15); break;
      case 'dash': tone(500, 0.15, 'triangle', 0.1, 0, 220); break;
      case 'parry': tone(1200, 0.12, 'triangle', 0.15, 0, 1800); break;
      case 'place': tone(330, 0.3, 'sine', 0.12, 0, 520); break;
      case 'kill': tone(640, 0.06, 'triangle', 0.07); break;
      case 'hurt': tone(160, 0.2, 'square', 0.12, 0, 80); break;
      case 'win': [392, 523, 659].forEach((f, i) => tone(f, 0.3, 'triangle', 0.14, i * 0.12)); break;
      case 'lose': [330, 262, 196].forEach((f, i) => tone(f, 0.35, 'sawtooth', 0.1, i * 0.2)); break;
      case 'boss': tone(70, 0.8, 'sawtooth', 0.14, 0, 45); break;
    }
  },
};
window.GameSFX = GameSFX;
