/* ============================================================================
 *  UnderwaterFX — 심해 God Rays · 기포 · 플랑크톤 · 해조 실루엣 · 수중 색보정 모듈
 *  POINT STUDIO 공용 에셋 (assets/effects/underwater-rays-fx.js)
 *  사용법:
 *    var fx = UnderwaterFX.create(W, H);
 *    var bg = UnderwaterFX.renderBackdrop(W, H, dpr);      // 오프스크린 프리렌더
 *    // 매 프레임:
 *    UnderwaterFX.update(fx, dt, t);
 *    ctx.drawImage(bg, 0, 0, W, H);
 *    UnderwaterFX.drawRays(ctx, fx, t, { intensity: 1 });
 *    UnderwaterFX.drawPlankton(ctx, fx, t);
 *    UnderwaterFX.drawFish(ctx, fx, t);
 *    UnderwaterFX.drawBubbles(ctx, fx, t);
 *    UnderwaterFX.drawSeaweed(ctx, fx, t);
 *    UnderwaterFX.drawGrade(ctx, W, H, { enrage: 0, restore: 0, pulse: 0 });
 * ========================================================================== */
window.UnderwaterFX = (function () {
  'use strict';

  var TAU = Math.PI * 2;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  // ---------------------------------------------------------------------------
  //  상태 생성
  // ---------------------------------------------------------------------------
  function newBubble(W, H, initial) {
    var r = 1.2 + Math.pow(Math.random(), 2) * 4.6;
    return {
      x: rnd(0, W), y: initial ? rnd(0, H) : H + rnd(4, 40),
      r: r, sp: 24 + Math.random() * 46 + (1 - r / 6) * 22,
      wob: 6 + Math.random() * 16, ph: Math.random() * TAU,
      a: 0.16 + Math.random() * 0.34, sh: 0
    };
  }

  function newFish(W, H) {
    var dir = Math.random() < 0.5 ? 1 : -1;
    var school = 3 + (Math.random() * 5 | 0);
    var baseY = rnd(H * 0.18, H * 0.72);
    var baseSp = rnd(16, 34);
    var x0 = dir > 0 ? -40 - Math.random() * 180 : W + 40 + Math.random() * 180;
    var members = [];
    for (var i = 0; i < school; i++) {
      members.push({
        dx: -dir * i * rnd(10, 17) + rnd(-6, 6), dy: rnd(-12, 12) + i * 2.5,
        s: rnd(0.7, 1.35), ph: Math.random() * TAU
      });
    }
    return { x: x0, y: baseY, dir: dir, sp: baseSp, members: members, sway: rnd(6, 15), ph: Math.random() * TAU };
  }

  function create(W, H) {
    var s = { W: W, H: H, rays: [], plankton: [], bubbles: [], spares: [], fish: [], kelp: [], t: 0 };
    var i;
    // ── 빛줄기 10개: 상단에서 비스듬히 쏟아짐
    for (i = 0; i < 10; i++) {
      s.rays.push({
        x: (i + 0.5) / 10 * (W + 80) - 40,
        w: 20 + Math.random() * 54,
        ang: 0.16 + Math.random() * 0.2,
        sp: 0.12 + Math.random() * 0.28,
        ph: Math.random() * TAU,
        a: 0.07 + Math.random() * 0.13,
        tone: i % 3
      });
    }
    // ── 부유 플랑크톤 54개
    for (i = 0; i < 54; i++) {
      s.plankton.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 0.5 + Math.random() * 1.7, sp: 3 + Math.random() * 11,
        vx: (Math.random() - 0.5) * 9, ph: Math.random() * TAU,
        glow: Math.random() < 0.22
      });
    }
    // ── 기포 20개
    for (i = 0; i < 20; i++) s.bubbles.push(newBubble(W, H, true));
    // ── 배경 물고기 떼 2~3개
    for (i = 0; i < 3; i++) { var f = newFish(W, H); f.x = rnd(0, W); s.fish.push(f); }
    // ── 전경 해조 12줄기 (좌우/하단)
    for (i = 0; i < 12; i++) {
      var side = i % 2 === 0 ? 0 : 1;
      s.kelp.push({
        side: side,
        x: side === 0 ? rnd(-6, 54) : rnd(W - 54, W + 6),
        h: rnd(H * 0.26, H * 0.62),
        w: rnd(7, 14),
        seg: 9,
        ph: Math.random() * TAU,
        sp: 0.7 + Math.random() * 0.7,
        tone: Math.random()
      });
    }
    return s;
  }

  // ---------------------------------------------------------------------------
  //  오프스크린 프리렌더 배경 — 깊은 바다 그라디언트 · 아비스 돔 유리벽 · 먼 산호/암초
  // ---------------------------------------------------------------------------
  function renderBackdrop(W, H, dpr) {
    dpr = dpr || 1;
    var c = document.createElement('canvas');
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    var g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1) 수심 그라디언트
    var grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0b4a63');
    grad.addColorStop(0.16, '#073a52');
    grad.addColorStop(0.42, '#04283c');
    grad.addColorStop(0.72, '#031a2b');
    grad.addColorStop(1, '#020d19');
    g.fillStyle = grad; g.fillRect(0, 0, W, H);

    // 2) 상단 수면 일렁임 밴드
    var surf = g.createLinearGradient(0, 0, 0, 96);
    surf.addColorStop(0, 'rgba(120,235,255,0.30)');
    surf.addColorStop(0.35, 'rgba(60,190,230,0.10)');
    surf.addColorStop(1, 'rgba(20,90,130,0)');
    g.fillStyle = surf; g.fillRect(0, 0, W, 96);
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (var s = 0; s < 5; s++) {
      g.beginPath();
      var y0 = 14 + s * 15;
      g.moveTo(0, y0);
      for (var x = 0; x <= W; x += 14) {
        g.lineTo(x, y0 + Math.sin(x * 0.045 + s * 1.7) * 4);
      }
      g.strokeStyle = 'rgba(150,240,255,' + (0.08 - s * 0.012).toFixed(3) + ')';
      g.lineWidth = 2; g.stroke();
    }
    g.restore();

    // 3) 아비스 돔 유리 아치 — 먼 배경의 거대한 수족관 돔 골조
    g.save();
    var domeCx = W / 2, domeCy = H * 0.58, domeR = W * 0.78;
    // 돔 내부 푸른 안개
    var domeG = g.createRadialGradient(domeCx, domeCy - 120, 30, domeCx, domeCy, domeR);
    domeG.addColorStop(0, 'rgba(70,190,225,0.13)');
    domeG.addColorStop(0.7, 'rgba(30,110,160,0.06)');
    domeG.addColorStop(1, 'rgba(10,40,70,0)');
    g.fillStyle = domeG;
    g.beginPath(); g.arc(domeCx, domeCy, domeR, Math.PI, TAU); g.fill();
    // 골조 리브 (부챗살)
    g.strokeStyle = 'rgba(90,190,215,0.16)';
    g.lineWidth = 3;
    for (var a = 0; a <= 8; a++) {
      var ang = Math.PI + (a / 8) * Math.PI;
      g.beginPath();
      g.moveTo(domeCx + Math.cos(ang) * domeR * 0.22, domeCy + Math.sin(ang) * domeR * 0.22);
      g.quadraticCurveTo(
        domeCx + Math.cos(ang) * domeR * 0.66, domeCy + Math.sin(ang) * domeR * 0.66,
        domeCx + Math.cos(ang) * domeR, domeCy + Math.sin(ang) * domeR
      );
      g.stroke();
    }
    // 동심 아치 링
    g.lineWidth = 2.5;
    for (var r = 1; r <= 3; r++) {
      g.beginPath();
      g.ellipse(domeCx, domeCy, domeR * (0.34 + r * 0.22), domeR * (0.34 + r * 0.22) * 1.08, 0, Math.PI, TAU);
      g.strokeStyle = 'rgba(90,190,215,' + (0.14 - r * 0.025).toFixed(3) + ')';
      g.stroke();
    }
    // 돔 골조 리벳
    g.fillStyle = 'rgba(140,230,250,0.22)';
    for (var k = 0; k <= 16; k++) {
      var aa = Math.PI + (k / 16) * Math.PI;
      g.beginPath(); g.arc(domeCx + Math.cos(aa) * domeR, domeCy + Math.sin(aa) * domeR, 2.4, 0, TAU); g.fill();
    }
    // 돔 상단 명판 "ABYSS DOME · AQUARIUM"
    g.font = '900 10px "Noto Sans CJK KR","Apple SD Gothic Neo",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(120,225,245,0.26)';
    g.fillText('A B Y S S   D O M E   ·   수 족 관   아 비 스', W / 2, 44);
    g.strokeStyle = 'rgba(120,225,245,0.14)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(52, 56); g.lineTo(W - 52, 56); g.stroke();
    g.restore();

    // 4) 먼 바다 능선 (깊이 레이어 1)
    function ridge(baseY, amp, col, seed, step) {
      g.beginPath();
      g.moveTo(0, H);
      g.lineTo(0, baseY);
      for (var xx = 0; xx <= W; xx += step) {
        var yy = baseY - (Math.sin(xx * 0.018 + seed) * 0.5 + Math.sin(xx * 0.043 + seed * 2.1) * 0.32 + Math.sin(xx * 0.011 + seed * 3.3) * 0.18) * amp;
        g.lineTo(xx, yy);
      }
      g.lineTo(W, H); g.closePath();
      g.fillStyle = col; g.fill();
    }
    ridge(H * 0.56, 64, 'rgba(6,38,56,0.75)', 1.3, 12);
    ridge(H * 0.70, 58, 'rgba(4,26,42,0.9)', 4.2, 10);
    ridge(H * 0.84, 46, 'rgba(3,17,30,0.96)', 7.7, 9);

    // 5) 먼 산호·해조 실루엣 (레이어 2 — 바닥 경계)
    g.save();
    var floorY = H * 0.88;
    var fg = g.createLinearGradient(0, floorY - 40, 0, H);
    fg.addColorStop(0, '#04182a'); fg.addColorStop(1, '#01070f');
    g.fillStyle = fg;
    g.beginPath(); g.moveTo(0, H);
    g.lineTo(0, floorY + 14);
    for (var fx = 0; fx <= W; fx += 16) {
      g.lineTo(fx, floorY + Math.sin(fx * 0.03) * 10 + Math.sin(fx * 0.011 + 1) * 14);
    }
    g.lineTo(W, H); g.closePath(); g.fill();

    // 산호 가지 실루엣들
    function coral(x, y, h, col, branch) {
      g.strokeStyle = col; g.lineCap = 'round';
      function limb(x0, y0, len, ang, w, depth) {
        var x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
        g.lineWidth = w;
        g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + Math.cos(ang - 0.3) * len * 0.6, y0 + Math.sin(ang - 0.3) * len * 0.6, x1, y1); g.stroke();
        if (depth > 0) {
          limb(x1, y1, len * 0.72, ang - branch, w * 0.68, depth - 1);
          limb(x1, y1, len * 0.68, ang + branch * 0.9, w * 0.62, depth - 1);
        }
      }
      limb(x, y, h * 0.42, -Math.PI / 2 + rnd(-0.2, 0.2), h * 0.09, 3);
    }
    g.globalAlpha = 0.95;
    coral(34, floorY + 12, 120, '#062033', 0.55);
    coral(96, floorY + 22, 80, '#051b2c', 0.6);
    coral(W - 42, floorY + 10, 136, '#062033', 0.52);
    coral(W - 108, floorY + 22, 86, '#051b2c', 0.62);
    coral(W * 0.42, floorY + 26, 58, '#041828', 0.58);
    g.restore();

    // 6) 바닥 모래·자갈
    g.save();
    g.fillStyle = 'rgba(10,40,58,0.55)';
    for (var px = 0; px < W; px += 22) {
      g.beginPath();
      g.ellipse(px + (px * 7 % 13), floorY + 36 + Math.sin(px * 0.11) * 8, 16 + (px * 3 % 9), 5 + (px % 4), 0, 0, TAU);
      g.fill();
    }
    g.restore();

    return c;
  }

  // ---------------------------------------------------------------------------
  //  업데이트
  // ---------------------------------------------------------------------------
  function update(fx, dt, t) {
    var i, W = fx.W, H = fx.H;
    fx.t = t;
    // 플랑크톤
    for (i = 0; i < fx.plankton.length; i++) {
      var p = fx.plankton[i];
      p.ph += dt;
      p.x += (p.vx + Math.sin(p.ph * 0.7) * 5) * dt;
      p.y -= p.sp * dt;
      if (p.y < -8) { p.y = H + 8; p.x = Math.random() * W; }
      if (p.x < -8) p.x = W + 8; else if (p.x > W + 8) p.x = -8;
    }
    // 기포
    for (i = 0; i < fx.bubbles.length; i++) {
      var b = fx.bubbles[i];
      b.ph += dt * 2.2;
      b.y -= b.sp * dt;
      b.x += Math.sin(b.ph) * b.wob * dt;
      if (b.y < -12) { fx.bubbles[i] = newBubble(W, H, false); }
    }
    // 터뜨림 기포(짧은 수명)
    for (i = fx.spares.length - 1; i >= 0; i--) {
      var sb = fx.spares[i];
      sb.life -= dt;
      sb.x += sb.vx * dt + Math.sin(sb.ph + t * 7) * 9 * dt;
      sb.y += sb.vy * dt;
      sb.vy += 34 * dt; sb.vx *= Math.max(0, 1 - dt * 1.4);
      if (sb.life <= 0) fx.spares.splice(i, 1);
    }
    // 물고기 떼
    for (i = 0; i < fx.fish.length; i++) {
      var f = fx.fish[i];
      f.ph += dt * 2.1;
      f.x += f.dir * f.sp * dt;
      f.y += Math.sin(f.ph * 0.5) * f.sway * dt;
      if ((f.dir > 0 && f.x > W + 260) || (f.dir < 0 && f.x < -260)) {
        fx.fish[i] = newFish(W, H);
      }
    }
  }

  // ---------------------------------------------------------------------------
  //  God Rays — 상단에서 쏟아지는 동적 빛줄기
  // ---------------------------------------------------------------------------
  function drawRays(g, fx, t, opts) {
    opts = opts || {};
    var inten = opts.intensity == null ? 1 : opts.intensity;
    var W = fx.W, H = fx.H;
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (var i = 0; i < fx.rays.length; i++) {
      var r = fx.rays[i];
      var flick = 0.62 + 0.38 * Math.sin(t * r.sp * 2.4 + r.ph) * Math.sin(t * r.sp + r.ph * 1.7);
      var alpha = r.a * (0.55 + 0.65 * flick) * inten;
      if (alpha <= 0.004) continue;
      var topX = r.x + Math.sin(t * r.sp * 0.8 + r.ph) * 14;
      var wTop = r.w * 0.55, wBot = r.w * 2.4;
      var len = H * 0.92;
      var dx = Math.sin(r.ang) * len, dy = Math.cos(r.ang) * len;
      var gr = g.createLinearGradient(topX, 0, topX + dx, dy);
      var c0 = r.tone === 0 ? '170,245,255' : (r.tone === 1 ? '120,220,255' : '200,250,235');
      gr.addColorStop(0, 'rgba(' + c0 + ',' + alpha.toFixed(3) + ')');
      gr.addColorStop(0.45, 'rgba(' + c0 + ',' + (alpha * 0.42).toFixed(3) + ')');
      gr.addColorStop(1, 'rgba(' + c0 + ',0)');
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(topX - wTop, -6);
      g.lineTo(topX + wTop, -6);
      g.lineTo(topX + dx + wBot, dy);
      g.lineTo(topX + dx - wBot, dy);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  // ---------------------------------------------------------------------------
  //  플랑크톤
  // ---------------------------------------------------------------------------
  function drawPlankton(g, fx, t) {
    g.save();
    for (var i = 0; i < fx.plankton.length; i++) {
      var p = fx.plankton[i];
      var tw = 0.55 + 0.45 * Math.sin(t * 2.4 + p.ph);
      g.fillStyle = p.glow ? 'rgba(140,245,255,' + (0.55 * tw).toFixed(3) + ')' : 'rgba(170,230,240,' + (0.24 * tw).toFixed(3) + ')';
      if (p.glow) { g.shadowColor = '#7ef0ff'; g.shadowBlur = 6; }
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill();
      g.shadowBlur = 0;
    }
    g.restore();
  }

  // ---------------------------------------------------------------------------
  //  배경 물고기 떼 실루엣
  // ---------------------------------------------------------------------------
  function drawFish(g, fx, t, opts) {
    opts = opts || {};
    var inten = opts.intensity == null ? 1 : opts.intensity;
    g.save();
    for (var i = 0; i < fx.fish.length; i++) {
      var f = fx.fish[i];
      for (var m = 0; m < f.members.length; m++) {
        var mm = f.members[m];
        var x = f.x + mm.dx, y = f.y + mm.dy + Math.sin(t * 2 + mm.ph) * 3;
        var sc = mm.s * (opts.scale || 1);
        g.save();
        g.translate(x, y);
        g.scale(f.dir * sc, sc);
        g.globalAlpha = 0.5 * inten;
        g.fillStyle = opts.color || '#0a3a52';
        g.beginPath();
        g.ellipse(0, 0, 9, 3.2, 0, 0, TAU);
        g.fill();
        g.beginPath();
        var wag = Math.sin(t * 8 + mm.ph) * 1.8;
        g.moveTo(-8, 0); g.lineTo(-15, -4 + wag); g.lineTo(-15, 4 + wag); g.closePath(); g.fill();
        g.restore();
      }
    }
    g.restore();
  }

  // ---------------------------------------------------------------------------
  //  기포 (상시 + 터뜨림)
  // ---------------------------------------------------------------------------
  function bubbleShape(g, x, y, r, a) {
    g.beginPath(); g.arc(x, y, r, 0, TAU);
    g.strokeStyle = 'rgba(190,245,255,' + a.toFixed(3) + ')';
    g.lineWidth = Math.max(0.8, r * 0.22); g.stroke();
    g.fillStyle = 'rgba(150,230,255,' + (a * 0.28).toFixed(3) + ')'; g.fill();
    g.beginPath(); g.arc(x - r * 0.32, y - r * 0.34, r * 0.26, 0, TAU);
    g.fillStyle = 'rgba(255,255,255,' + (a * 0.75).toFixed(3) + ')'; g.fill();
  }

  function drawBubbles(g, fx, t) {
    g.save();
    for (var i = 0; i < fx.bubbles.length; i++) {
      var b = fx.bubbles[i];
      bubbleShape(g, b.x, b.y, b.r, b.a);
    }
    for (i = 0; i < fx.spares.length; i++) {
      var s = fx.spares[i];
      var a = Math.min(1, s.life / (s.maxLife || 0.8));
      bubbleShape(g, s.x, s.y, s.r, a * (s.a || 0.55));
    }
    g.restore();
  }

  // ---------------------------------------------------------------------------
  //  전경 해조 (좌우 흔들림)
  // ---------------------------------------------------------------------------
  function drawSeaweed(g, fx, t, opts) {
    opts = opts || {};
    var alpha = opts.alpha == null ? 1 : opts.alpha;
    g.save();
    for (var i = 0; i < fx.kelp.length; i++) {
      var k = fx.kelp[i];
      var segs = k.seg, segLen = k.h / segs;
      var baseX = k.x, baseY = fx.H + 4;
      var sway = Math.sin(t * k.sp + k.ph) * 0.42 + Math.sin(t * k.sp * 0.43 + k.ph * 1.7) * 0.22;
      var col = k.tone > 0.6 ? '2,26,34' : (k.tone > 0.3 ? '3,34,42' : '2,20,30');
      g.fillStyle = 'rgba(' + col + ',' + (0.92 * alpha).toFixed(3) + ')';
      g.strokeStyle = 'rgba(' + col + ',' + (0.92 * alpha).toFixed(3) + ')';
      g.lineCap = 'round';
      var px = baseX, py = baseY;
      g.beginPath();
      g.moveTo(px, py);
      for (var s = 0; s < segs; s++) {
        var ang = -Math.PI / 2 + sway * (s / segs) * 1.5 + Math.sin(t * 1.3 + k.ph + s * 0.5) * 0.12;
        px += Math.cos(ang) * segLen;
        py += Math.sin(ang) * segLen;
        g.lineTo(px, py);
      }
      g.lineWidth = k.w * 0.5;
      g.stroke();
      // 잎사귀 (가로 잎)
      for (var s2 = 1; s2 < segs; s2++) {
        var ly = baseY - segLen * s2;
        var lx = baseX + Math.sin(sway * (s2 / segs) * 1.5 + t * k.sp * 0.2) * segLen * s2 * 0.22;
        var leafW = k.w * (1 - s2 / segs) * 1.1;
        g.beginPath();
        g.ellipse(lx + (s2 % 2 ? leafW * 0.7 : -leafW * 0.7), ly, leafW * 1.25, leafW * 0.4, (s2 % 2 ? 0.45 : -0.45) + sway * 0.3, 0, TAU);
        g.fill();
      }
    }
    g.restore();
  }

  // ---------------------------------------------------------------------------
  //  수중 색보정 · 비네트 · 격노 붉은 조명 · 복원 발광
  // ---------------------------------------------------------------------------
  function drawGrade(g, W, H, opts) {
    opts = opts || {};
    var enrage = opts.enrage || 0;
    var restore = opts.restore || 0;
    var pulse = opts.pulse || 0;
    g.save();
    // 전체 수중 색보정 (틸 오버레이 + 상단 시안)
    g.globalCompositeOperation = 'soft-light';
    var tint = g.createLinearGradient(0, 0, 0, H);
    tint.addColorStop(0, 'rgba(70,200,240,' + (0.22 + restore * 0.16).toFixed(3) + ')');
    tint.addColorStop(0.55, 'rgba(20,90,150,0.14)');
    tint.addColorStop(1, 'rgba(2,16,40,0.30)');
    g.fillStyle = tint; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over';

    // 비네트
    var vg = g.createRadialGradient(W / 2, H * 0.46, H * 0.24, W / 2, H * 0.5, H * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(0.72, 'rgba(0,8,18,0.30)');
    vg.addColorStop(1, 'rgba(0,4,10,0.72)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);

    // 격노 붉은 심해 조명
    if (enrage > 0.01) {
      var er = g.createRadialGradient(W / 2, H * 0.44, H * 0.2, W / 2, H * 0.48, H * 0.72);
      er.addColorStop(0, 'rgba(255,40,40,0)');
      er.addColorStop(0.62, 'rgba(255,30,50,' + (0.10 * enrage + pulse * 0.08 * enrage).toFixed(3) + ')');
      er.addColorStop(1, 'rgba(255,20,40,' + (0.34 * enrage + pulse * 0.16 * enrage).toFixed(3) + ')');
      g.fillStyle = er; g.fillRect(0, 0, W, H);
    }
    // 생태계 복원 발광
    if (restore > 0.01) {
      g.globalCompositeOperation = 'lighter';
      var rr = g.createRadialGradient(W / 2, H * 0.42, 20, W / 2, H * 0.44, H * 0.62);
      rr.addColorStop(0, 'rgba(255,230,150,' + (0.16 * restore).toFixed(3) + ')');
      rr.addColorStop(0.5, 'rgba(80,230,220,' + (0.10 * restore).toFixed(3) + ')');
      rr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rr; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'source-over';
    }
    g.restore();
  }

  // ---------------------------------------------------------------------------
  //  기포 터뜨리기 (충돌/폭발 지점)
  // ---------------------------------------------------------------------------
  function burst(fx, x, y, n, opts) {
    opts = opts || {};
    n = n == null ? 8 : n;
    var spd = opts.speed == null ? 70 : opts.speed;
    for (var i = 0; i < n; i++) {
      var ang = opts.ang != null ? opts.ang + rnd(-(opts.spread || 0.9), (opts.spread || 0.9)) : Math.random() * TAU;
      var v = spd * (0.4 + Math.random() * 0.8);
      var life = (opts.life || 0.9) * (0.6 + Math.random() * 0.7);
      fx.spares.push({
        x: x + rnd(-6, 6), y: y + rnd(-6, 6),
        vx: Math.cos(ang) * v, vy: Math.sin(ang) * v - 20,
        r: rnd(1.2, opts.r || 4.5), life: life, maxLife: life,
        ph: Math.random() * TAU, a: opts.alpha || 0.6
      });
    }
    if (fx.spares.length > 260) fx.spares.splice(0, fx.spares.length - 260);
  }

  return {
    create: create,
    renderBackdrop: renderBackdrop,
    update: update,
    drawRays: drawRays,
    drawPlankton: drawPlankton,
    drawFish: drawFish,
    drawBubbles: drawBubbles,
    drawSeaweed: drawSeaweed,
    drawGrade: drawGrade,
    burst: burst,
    clamp: clamp
  };
})();
