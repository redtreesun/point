/* 039-sand-caravan GameSFX : 원본 039-sand-caravan-ultra.html 에서 복사 (로직 변경 없음) */
const GameSFX = (() => {
  let ac = null, master = null, muted = false, timer = null, nextT = 0, step = 0;
  const BPM = 132, STEP = 60 / BPM / 4;
  const SC = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 523.25, 587.33]; // D 히자즈
  const LEAD = [0, -1, 1, 2, 4, -1, 3, 2, 0, -1, 5, 4, 2, -1, 1, 0];
  const BASS = [0, -1, -1, 0, 0, -1, 3, -1, 0, -1, -1, 0, 2, -1, 1, -1];
  const BF = [73.42, 87.31, 98.0, 110.0];
  function ensure() {
    if (!ac) {
      try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.45; master.connect(ac.destination); }
      catch (e) { ac = null; }
    }
    if (ac && ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(f, d, type = 'square', v = 0.12, slide = 0, when = 0) {
    if (!ensure() || muted) return;
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03);
  }
  function noise(d, v = 0.15, hp = 900, when = 0) {
    if (!ensure() || muted) return;
    const t = ac.currentTime + when, n = Math.floor(ac.sampleRate * d);
    const buf = ac.createBuffer(1, n, ac.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'highpass'; f.frequency.value = hp; g.gain.value = v;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(master); s.start(t);
  }
  const sfx = {
    swing() { tone(520, 0.12, 'sawtooth', 0.07, -300); noise(0.08, 0.06, 2000); },
    hit() { tone(180, 0.12, 'square', 0.16, -120); noise(0.1, 0.14, 600); },
    parry() { tone(880, 0.12, 'triangle', 0.2); tone(1320, 0.2, 'triangle', 0.15, 0, 0.05); },
    block() { tone(240, 0.08, 'square', 0.12); noise(0.06, 0.1, 1200); },
    kill() { tone(320, 0.22, 'square', 0.1, 220); },
    hurt() { tone(110, 0.25, 'sawtooth', 0.2, -60); },
    boss() { tone(70, 0.7, 'sawtooth', 0.3, -30); noise(0.5, 0.2, 80); },
    get() { tone(660, 0.12, 'triangle', 0.15); tone(990, 0.2, 'triangle', 0.15, 0, 0.08); },
    ui() { tone(700, 0.05, 'square', 0.07); },
    dash() { noise(0.18, 0.12, 400); tone(300, 0.15, 'sawtooth', 0.05, 300); }
  };
  function bgmTick() {
    if (!ac || muted || !bgmOn) return;
    while (nextT < ac.currentTime + 0.12) {
      const when = nextT - ac.currentTime;
      if (step % 4 === 0 && step % 8 === 0) tone(60, 0.15, 'sine', 0.5, -20, when);
      if (step % 8 === 4) { noise(0.12, 0.25, 1500, when); tone(180, 0.08, 'triangle', 0.18, -60, when); }
      if (step % 2 === 0) noise(0.03, 0.05, 6000, when);
      const b = BASS[step % 16]; if (b >= 0) tone(BF[b % 4], STEP * 1.8, 'sawtooth', 0.09, 0, when);
      const l = LEAD[step % 16]; if (l >= 0) { tone(SC[l], STEP * 1.5, 'square', 0.05, 0, when); tone(SC[l] * 1.004, STEP * 1.5, 'square', 0.03, 0, when); }
      nextT += STEP; step++;
    }
  }
  let bgmOn = false;
  function bgmStart() {
    if (!ensure()) return;
    bgmOn = true;
    if (!timer) { nextT = ac.currentTime + 0.05; timer = setInterval(bgmTick, 25); }
  }
  function bgmStop() { bgmOn = false; }
  function setMute(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.45; }
  return { sfx, ensure, bgmStart, bgmStop, setMute, isMuted: () => muted, get bgmOn() { return bgmOn; }, set bgmOn(v) { bgmOn = v; } };
})();
// 전역 노출
window.GameSFX = GameSFX;
