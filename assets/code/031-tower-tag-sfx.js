/* 031-tower-tag — GameSFX 원본 추출. 사용: GameSFX.unlock() 첫 사용자 입력에서 BGM 시작, GameSFX.sfx(name) 효과음. */
const GameSFX = {
  ac: null, master: null, nbuf: null, muted: false, timer: null, step: 0, nextT: 0,
  BPM: 140, PROG: [[45,[57,60,64]],[41,[53,57,60]],[48,[60,64,67]],[43,[55,59,62]]],
  unlock() {
    if (!this.ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      this.ac = new C(); this.master = this.ac.createGain(); this.master.gain.value = this.muted ? 0 : 0.55; this.master.connect(this.ac.destination);
      this.nbuf = this.ac.createBuffer(1, this.ac.sampleRate * 0.5, this.ac.sampleRate);
      const d = this.nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ac.state === 'suspended') this.ac.resume();
    if (!this.timer) this.startBgm();
  },
  setMute(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.55; },
  tone(f, dur, type, vol, when, slideTo) {
    if (!this.ac) return; const t = this.ac.currentTime + (when || 0);
    const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  },
  noise(t, dur, vol, ftype, freq) {
    if (!this.ac) return; const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain();
    s.buffer = this.nbuf; f.type = ftype; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t, Math.random() * 0.3); s.stop(t + dur + 0.05);
  },
  kick(t) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.14); g.gain.setValueAtTime(0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.18); },
  snare(t) { this.noise(t, 0.12, 0.25, 'highpass', 1800); },
  hat(t, v) { this.noise(t, 0.03, v, 'highpass', 7000); },
  saw(f, t, dur, vol) { if (!this.ac) return; const o = this.ac.createOscillator(), fl = this.ac.createBiquadFilter(), g = this.ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f; fl.frequency.value = 700; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(fl); fl.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  pad(f, t, dur, vol) { if (!this.ac) return; const o = this.ac.createOscillator(), g = this.ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.2); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  brass(f, t, dur, vol) { if (!this.ac) return; const o = this.ac.createOscillator(), fl = this.ac.createBiquadFilter(), g = this.ac.createGain(); o.type = 'square'; o.frequency.value = f; fl.frequency.value = 1500; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(fl); fl.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05); },
  mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); },
  scheduleStep(step, t) {
    const STEP = 60 / this.BPM / 4, s = step % 16, bar = Math.floor(step / 16) % 4, pr = this.PROG[bar], root = pr[0], chord = pr[1];
    if (s === 0 || s === 8) this.kick(t);
    if (s === 4 || s === 12) this.snare(t);
    if (s % 2 === 0) this.hat(t, s % 4 === 0 ? 0.05 : 0.025);
    if (s % 2 === 0) this.saw(this.mtof(root + (s % 4 === 2 ? 12 : 0)), t, STEP * 1.8, 0.05);
    if (s === 0) chord.forEach(n => this.pad(this.mtof(n), t, STEP * 16, 0.02));
    const mel = [0,-1,7,-1,12,-1,10,7,-1,-1,9,-1,7,-1,4,-1];
    if (mel[s] >= 0) this.brass(this.mtof(chord[0] + 12 + mel[s]), t, STEP * 1.6, 0.025);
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
    if (!this.ac) return;
    switch (name) {
      case 'hit': this.tone(300, 0.08, 'square', 0.08, 0, 150); break;
      case 'shoot': this.tone(900, 0.05, 'triangle', 0.05, 0, 400); break;
      case 'slash': this.noise(0.08, 0.2, 'bandpass', 2500); break;
      case 'place': this.tone(520, 0.1, 'sine', 0.15, 0, 780); break;
      case 'kill': this.tone(660, 0.06, 'triangle', 0.08); break;
      case 'card': this.tone(440, 0.1, 'triangle', 0.12); this.tone(660, 0.12, 'triangle', 0.1, 0.08); break;
      case 'hurt': this.tone(180, 0.2, 'square', 0.15, 0, 90); break;
      case 'boss': this.tone(110, 0.6, 'sawtooth', 0.15, 0, 55); break;
      case 'win': [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.15, i * 0.12)); break;
      case 'lose': [392, 330, 262].forEach((f, i) => this.tone(f, 0.3, 'sawtooth', 0.12, i * 0.18)); break;
    }
  },
};
window.GameSFX = GameSFX;
