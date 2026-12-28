/* 040-beast-guard GameSFX : 원본 040-beast-guard-ultra.html 에서 복사 (로직 변경 없음) */
const GameSFX = (() => {
  let ac = null, master = null, muted = false, timer = null, nextT = 0, step = 0, bgmOn = false;
  const BPM = 150, STEP = 60 / BPM / 4;
  const BASS = [0, -1, 0, -1, 2, -1, 3, -1, 0, -1, 0, -1, 4, -1, 3, -1]; // 폴카 베이스 라인
  const BF = [65.41, 73.42, 82.41, 98.0, 110.0];
  const LEAD = [7, -1, 9, -1, 11, 9, 7, -1, 12, -1, 11, 9, 7, -1, 5, -1];
  const LF = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5, 1174.7, 1318.5, 1396.9, 1568];
  function ensure() {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.45; master.connect(ac.destination); } catch (e) { ac = null; } }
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
    light() { tone(300, 0.08, 'square', 0.1, -120); noise(0.05, 0.08, 1500); },
    heavy() { tone(140, 0.2, 'sawtooth', 0.2, -80); noise(0.12, 0.16, 500); },
    hit() { tone(220, 0.1, 'square', 0.14, -100); noise(0.08, 0.12, 700); },
    parry() { tone(990, 0.1, 'triangle', 0.2); tone(1480, 0.22, 'triangle', 0.16, 0, 0.05); },
    counter() { tone(660, 0.1, 'sawtooth', 0.2, 300); noise(0.1, 0.18, 300); },
    block() { tone(200, 0.08, 'square', 0.12); },
    hurt() { tone(120, 0.25, 'sawtooth', 0.2, -60); },
    kill() { tone(400, 0.2, 'square', 0.12, 300); },
    boss() { tone(60, 0.8, 'sawtooth', 0.3, -25); noise(0.6, 0.2, 60); },
    dash() { noise(0.15, 0.12, 400); tone(320, 0.12, 'sawtooth', 0.05, 280); },
    get() { tone(660, 0.12, 'triangle', 0.15); tone(990, 0.2, 'triangle', 0.15, 0, 0.08); },
    ui() { tone(700, 0.05, 'square', 0.07); }
  };
  function tick() {
    if (!ac || muted || !bgmOn) return;
    while (nextT < ac.currentTime + 0.12) {
      const when = nextT - ac.currentTime;
      if (step % 4 === 0) tone(55, 0.12, 'sine', 0.5, -15, when);
      if (step % 4 === 2) noise(0.05, 0.22, 1600, when);
      if (step % 2 === 1) tone(3200, 0.02, 'square', 0.02, 0, when);
      const b = BASS[step % 16]; if (b >= 0) tone(BF[b], STEP * 1.5, 'square', 0.1, 0, when);
      const l = LEAD[step % 16]; if (l >= 0) { tone(LF[l - 5] || 523, STEP * 1.4, 'triangle', 0.07, 0, when); }
      nextT += STEP; step++;
    }
  }
  function bgmStart() { if (!ensure()) return; bgmOn = true; if (!timer) { nextT = ac.currentTime + 0.05; timer = setInterval(tick, 25); } }
  function setMute(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.45; }
  return { sfx, ensure, bgmStart, setMute, isMuted: () => muted };
})();
window.GameSFX = GameSFX;
