/* 034-isle-king — GameSFX 원본 추출. 사용: GameSFX.unlock() 첫 사용자 입력에서 BGM 시작, GameSFX.sfx(name) 효과음. */
const GameSFX = {
  ac: null, master: null, nbuf: null, muted: false, timer: null, step: 0, nextT: 0, BPM: 80,
  PROG: [[45, [57, 60, 64]], [41, [53, 57, 60]], [38, [50, 53, 57]], [43, [55, 59, 62]]],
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
  sq(f, t, dur, v, type) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type || 'square'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  kick(t) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.1); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.14); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.15); },
  rim(t) { if (!this.ac) return; const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.nbuf; f.type = 'bandpass'; f.frequency.value = 1800; g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.04); s.connect(f); f.connect(g); g.connect(this.master); s.start(t, 0.1); s.stop(t + 0.05); },
  scheduleStep(step, t) {
    const STEP = 60 / this.BPM / 4, s = step % 16, bar = Math.floor(step / 16) % 4, pr = this.PROG[bar], root = pr[0], ch = pr[1];
    if (s === 0 || s === 8) this.kick(t);
    if (s === 3 || s === 11) this.rim(t);
    // 레게 스카 오프비트
    if (s === 2 || s === 6 || s === 10 || s === 14) ch.forEach(n => this.sq(this.mtof(n), t, STEP * 0.8, 0.02, 'triangle'));
    // 덥 베이스 (사인)
    if (s % 4 === 0) this.sq(this.mtof(root - 12), t, STEP * 3, 0.1, 'sine');
    // 칩튠 리드
    const mel = [0, -1, 4, 7, -1, 9, 7, -1, 12, 11, -1, 9, 7, -1, 4, -1];
    if (mel[s] >= 0) this.sq(this.mtof(ch[0] + 12 + mel[s]), t, STEP * 0.9, 0.025, 'square');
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
      case 'hit': tone(300, 0.08, 'square', 0.08, 120); break;
      case 'charge': tone(180, 0.3, 'sawtooth', 0.12, 480); break;
      case 'kill': tone(700, 0.07, 'triangle', 0.1, 300); break;
      case 'coin': tone(988, 0.08, 'square', 0.06); setTimeout(() => tone(1319, 0.1, 'square', 0.06), 80); break;
      case 'order': tone(523, 0.1, 'square', 0.08); break;
      case 'hurt': tone(150, 0.2, 'square', 0.12, 70); break;
      case 'win': [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.2, 'square', 0.09), i * 110)); break;
      case 'lose': [330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'square', 0.08), i * 180)); break;
      case 'boss': tone(90, 0.7, 'sawtooth', 0.12, 45); break;
    }
  },
};
window.GameSFX = GameSFX;
