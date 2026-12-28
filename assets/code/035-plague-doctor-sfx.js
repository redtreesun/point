/* 035-plague-doctor — GameSFX 원본 추출. 사용: GameSFX.unlock() 첫 사용자 입력에서 BGM 시작, GameSFX.sfx(name) 효과음. */
const GameSFX = {
  ac: null, master: null, nbuf: null, muted: false, timer: null, step: 0, nextT: 0, BPM: 140,
  PROG: [[33, [45, 48, 52]], [29, [41, 45, 48]], [31, [43, 47, 50]], [36, [48, 52, 55]]],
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
  cello(f, t, dur, v) { if (!this.ac) return; const o = this.ac.createOscillator(), fl = this.ac.createBiquadFilter(), g = this.ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = 500; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.12); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(fl); fl.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  kick(t) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.frequency.setValueAtTime(100, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.12); g.gain.setValueAtTime(0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.16); },
  hat(t, v) { if (!this.ac) return; const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.nbuf; f.type = 'highpass'; f.frequency.value = 8000; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.03); s.connect(f); f.connect(g); g.connect(this.master); s.start(t, 0.1); s.stop(t + 0.04); },
  trap808(t, v) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(60, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.4); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.55); },
  scheduleStep(step, t) {
    const STEP = 60 / this.BPM / 4, s = step % 16, bar = Math.floor(step / 16) % 4, pr = this.PROG[bar], root = pr[0], ch = pr[1];
    if (s === 0 || s === 10) this.kick(t);
    if (s === 0 || s === 8) this.trap808(t, 0.2);
    if (s % 2 === 1) this.hat(t, 0.05);
    if (s % 4 === 0) this.hat(t, 0.02);
    if (s === 0) this.cello(this.mtof(root), t, STEP * 15, 0.06);
    if (s === 6) this.cello(this.mtof(ch[1]), t, STEP * 2, 0.04);
    if (s === 12) this.cello(this.mtof(ch[2]), t, STEP * 2, 0.04);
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
      case 'orb': tone(1200, 0.08, 'sine', 0.1, 600); break;
      case 'parry': tone(1500, 0.14, 'triangle', 0.16, 2400); break;
      case 'hit': tone(240, 0.08, 'square', 0.08, 110); break;
      case 'kill': tone(480, 0.12, 'sawtooth', 0.09, 120); break;
      case 'hurt': tone(90, 0.3, 'sawtooth', 0.14, 45); break;
      case 'win': [330, 392, 494, 659].forEach((f, i) => setTimeout(() => tone(f, 0.4, 'triangle', 0.12), i * 150)); break;
      case 'lose': [220, 165, 110].forEach((f, i) => setTimeout(() => tone(f, 0.5, 'sawtooth', 0.12), i * 300)); break;
      case 'boss': tone(55, 1.0, 'sawtooth', 0.16, 30); break;
    }
  },
};
window.GameSFX = GameSFX;
