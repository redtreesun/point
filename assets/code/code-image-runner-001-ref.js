/*!
 * code-image-runner-001-ref.js — #001 붕어빵 노점 키우기 전 히스토리 코드 이미지 실행 어댑터 (레퍼런스)
 *
 * baseItems[].renderKey 하나당 실제 원본 드로잉 함수를 캔버스에 직접 실행한다.
 *  - proto      : games/001-bungeoppang-merge.html 의 SVG 빌더(fishG/star/ICO/AVATARS/renderCart)를 실행해 SVG 를 캔버스에 래스터화
 *  - v1.0       : assets/code/bungeoppang-sprites.js 모듈 + games/001-bungeoppang-ultra.html 인라인 모듈/게임 함수 원문
 *  - v2.0/v3.0  : games/001-bungeoppang-ultra-v2.html 게임 함수 원문 (v3.0 은 드로잉 코드가 v2.0 과 비트 동일)
 *
 * 외부 네트워크 요청 0 · 외부 라이브러리 0. 사운드 모듈(UltraSFX)은 이미지 리소스가 아니므로 제외.
 * filters[] 레시피도 이 파일의 applyFilter() 가 원본 모듈(UltraFX·drawWeatherOverlay·drawFeverGlow)과 캔버스 합성으로 실행한다.
 */
(function (global) {
  'use strict';

  var DPR = 2;

  // =====================================================================
  //  원본 공용 모듈 1/3 — snow-steam-fx.js (UltraFX)
  //  games/001-bungeoppang-ultra.html / -v2.html / -v3.html 인라인 원문 그대로
  // =====================================================================
/*!
 * snow-steam-fx.js — POINT STUDIO 공용 Canvas 2D 파티클/FX 모듈 (UltraFX v1.0)
 * 외부 리소스 0건. 3레이어 눈송이 + 김/연기/스파크/불씨/코인/반짝임/링/별/하트 + 플로팅 텍스트.
 *
 * 사용 예:
 *   const fx = UltraFX.create(390, 800);
 *   fx.initSnow();                       // 3레이어 눈 (원경·중경·근경)
 *   fx.steam(x, y); fx.spark(x, y); fx.flyCoin(sx, sy, tx, ty, { onArrive });
 *   fx.float(x, y, 'PERFECT!', { color: '#ffe14d', size: 20 });
 *   // 매 프레임:
 *   fx.updateSnow(dt, t); fx.update(dt, t);
 *   fx.drawSnow(ctx); ... fx.draw(ctx, t);
 *   fx.drawGoldenSnow(ctx, t);           // FEVER 타임 황금 눈꽃
 */
(function (global) {
  'use strict';

  function easeOutBack(p) { var c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); }
  function easeOut(p) { return 1 - Math.pow(1 - p, 2); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function create(W, H) {
    var fx = [];
    var floats = [];
    var snow = [];
    var MAX_FX = 460;

    var inst = {
      W: W, H: H, fx: fx, floats: floats, snow: snow,
      snowTop: -8, snowBottom: 466,

      /* ---------- 3레이어 눈송이 ---------- */
      initSnow: function () {
        snow.length = 0;
        var cfg = [
          { n: 56, rmin: 0.7, rmax: 1.4, vmin: 16, vmax: 26, a: 0.5 },   // 원경
          { n: 32, rmin: 1.4, rmax: 2.3, vmin: 32, vmax: 48, a: 0.8 },   // 중경
          { n: 14, rmin: 2.6, rmax: 4.2, vmin: 58, vmax: 96, a: 0.96 }   // 근경
        ];
        for (var li = 0; li < cfg.length; li++) {
          var c = cfg[li];
          for (var i = 0; i < c.n; i++) {
            snow.push({
              x: Math.random() * W, y: Math.random() * (inst.snowBottom + 10),
              li: li, r: rand(c.rmin, c.rmax), v: rand(c.vmin, c.vmax),
              drift: rand(8, 22), ph: rand(0, 6.283),
              a: c.a * rand(0.7, 1)
            });
          }
        }
      },
      updateSnow: function (dt, t) {
        for (var i = 0; i < snow.length; i++) {
          var s = snow[i];
          s.y += s.v * dt;
          s.x += (Math.sin(t * 0.9 + s.ph) * s.drift - 7) * dt;
          if (s.y > inst.snowBottom) { s.y = inst.snowTop; s.x = Math.random() * W; }
          if (s.x < -8) s.x = W + 6; else if (s.x > W + 8) s.x = -6;
        }
      },
      drawSnow: function (ctx) {
        for (var i = 0; i < snow.length; i++) {
          var s = snow[i];
          ctx.fillStyle = 'rgba(242,247,255,' + s.a.toFixed(2) + ')';
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
        }
      },
      drawGoldenSnow: function (ctx, t) { // 피버 타임 황금 눈꽃
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (var i = 0; i < 20; i++) {
          var x = ((i * 83 + t * 24 * (0.5 + (i % 3) * 0.3)) % (W + 40)) - 20;
          var y = ((i * 61 + t * 44 * (0.6 + (i % 4) * 0.25)) % 440) + 20;
          var s = 2.4 + (i % 3);
          ctx.fillStyle = 'rgba(255,214,90,' + (0.5 + 0.4 * Math.sin(t * 6 + i)).toFixed(2) + ')';
          ctx.beginPath();
          ctx.moveTo(x, y - s * 2); ctx.lineTo(x + s * 0.6, y - s * 0.6); ctx.lineTo(x + s * 2, y);
          ctx.lineTo(x + s * 0.6, y + s * 0.6); ctx.lineTo(x, y + s * 2); ctx.lineTo(x - s * 0.6, y + s * 0.6);
          ctx.lineTo(x - s * 2, y); ctx.lineTo(x - s * 0.6, y - s * 0.6); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      },

      /* ---------- 스폰 ---------- */
      spawn: function (kind, o) {
        if (fx.length >= MAX_FX) fx.shift();
        o = o || {};
        var p = {
          kind: kind, x: o.x || 0, y: o.y || 0, vx: o.vx || 0, vy: o.vy || 0,
          life: o.life || 1, max: o.life || 1, size: o.size || 4, size2: o.size2 || 0,
          color: o.color || '#ffffff', alpha: o.alpha == null ? 1 : o.alpha,
          grav: o.grav || 0, rot: o.rot || 0, vr: o.vr || 0, ph: Math.random() * 6.283,
          delay: o.delay || 0, drag: o.drag || 0
        };
        if (kind === 'flycoin') {
          p.sx = o.sx; p.sy = o.sy; p.tx = o.tx; p.ty = o.ty;
          p.cx = o.cx; p.cy = o.cy; p.dur = o.dur || 0.55; p.t = 0; p.onArrive = o.onArrive || null;
          p.life = p.dur; p.max = p.dur;
        }
        if (kind === 'ring') { p.r0 = o.r0 || 6; p.r1 = o.r1 || 26; p.lw = o.lw || 3; }
        fx.push(p);
        return p;
      },
      steam: function (x, y, o) {
        o = o || {};
        return inst.spawn('steam', {
          x: x + rand(-4, 4), y: y, vx: rand(-4, 4), vy: rand(22, 42),
          life: rand(0.7, 1.25), size: rand(3, 5.5), alpha: o.alpha == null ? 0.34 : o.alpha
        });
      },
      smoke: function (x, y, o) {
        o = o || {};
        return inst.spawn('smoke', {
          x: x + rand(-3, 3), y: y, vx: rand(-6, 6), vy: rand(26, 48),
          life: rand(0.75, 1.3), size: rand(4, 7), alpha: o.alpha == null ? 0.5 : o.alpha,
          color: o.color || '#2c2624'
        });
      },
      spark: function (x, y, o) {
        o = o || {};
        return inst.spawn('spark', {
          x: x, y: y, vx: rand(-38, 38), vy: rand(-55, -12),
          life: rand(0.22, 0.5), size: rand(1.1, 2.1), grav: 210,
          color: o.color || '#ffb347', alpha: 1
        });
      },
      ember: function (x, y, o) {
        o = o || {};
        return inst.spawn('ember', {
          x: x + rand(-4, 4), y: y, vx: rand(-8, 8), vy: rand(18, 46),
          life: rand(0.7, 1.5), size: rand(1.2, 2.4), color: o.color || '#ff8a2a'
        });
      },
      coin: function (x, y, o) {
        o = o || {};
        var a = o.angle != null ? o.angle : rand(-2.4, -0.7);
        var sp = o.speed || rand(130, 260);
        return inst.spawn('coin', {
          x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: rand(0.7, 1.05), size: o.size || rand(4.2, 6.2), grav: 560,
          vr: rand(6, 13), color: '#ffd24a'
        });
      },
      flyCoin: function (sx, sy, tx, ty, o) {
        o = o || {};
        var dur = o.dur || rand(0.48, 0.68);
        return inst.spawn('flycoin', {
          sx: sx, sy: sy, tx: tx, ty: ty,
          cx: (sx + tx) / 2 + rand(-50, 50), cy: Math.min(sy, ty) - rand(50, 110),
          dur: dur, size: o.size || 5.2, onArrive: o.onArrive
        });
      },
      sparkle: function (x, y, o) {
        o = o || {};
        return inst.spawn('sparkle', {
          x: x, y: y, vx: rand(-22, 22), vy: rand(-30, -6),
          life: rand(0.35, 0.7), size: o.size || rand(2.5, 4.5),
          color: o.color || '#ffe680', vr: rand(-3, 3)
        });
      },
      ring: function (x, y, o) {
        o = o || {};
        return inst.spawn('ring', {
          x: x, y: y, life: o.life || 0.38, r0: o.r0 || 8, r1: o.r1 || 30,
          color: o.color || '#ffe14d', lw: o.lw || 3
        });
      },
      star: function (x, y, o) {
        o = o || {};
        return inst.spawn('star', {
          x: x, y: y, vx: rand(-18, 18), vy: rand(-52, -26),
          life: rand(0.6, 1.0), size: o.size || rand(4, 6.5),
          color: o.color || '#ffe14d', vr: rand(-4, 4)
        });
      },
      heart: function (x, y, o) {
        o = o || {};
        return inst.spawn('heart', {
          x: x, y: y, vx: rand(-10, 10), vy: rand(-42, -26),
          life: rand(0.8, 1.2), size: o.size || rand(4.5, 6.5), color: o.color || '#ff6b8e'
        });
      },
      poof: function (x, y, color, n) {
        n = n || 6;
        for (var i = 0; i < n; i++) {
          inst.spawn('smoke', {
            x: x + rand(-6, 6), y: y + rand(-4, 4), vx: rand(-24, 24), vy: rand(-28, -6),
            life: rand(0.35, 0.7), size: rand(3, 5.5), alpha: 0.55, color: color || '#f3ead8', drag: 2
          });
        }
      },
      burst: function (x, y, kind, n, o) {
        for (var i = 0; i < n; i++) {
          var fn = inst[kind];
          if (fn) fn(x + rand(-8, 8), y + rand(-8, 8), o || {});
        }
      },

      /* ---------- 플로팅 텍스트 ---------- */
      float: function (x, y, text, o) {
        o = o || {};
        var f = {
          x: Math.max(40, Math.min(W - 40, x)), y: y, text: String(text),
          color: o.color || '#ffe14d', size: o.size || 16,
          life: o.life || 0.95, max: o.life || 0.95, vy: o.vy == null ? -34 : o.vy,
          delay: o.delay || 0, age: 0, stroke: o.stroke !== false
        };
        if (o.wide) f.x = Math.max(96, Math.min(W - 96, x));
        floats.push(f);
        return f;
      },

      /* ---------- 업데이트 ---------- */
      update: function (dt, t) {
        for (var i = fx.length - 1; i >= 0; i--) {
          var p = fx[i];
          if (p.delay > 0) { p.delay -= dt; continue; }
          if (p.kind === 'steam' || p.kind === 'smoke') {
            p.life -= dt;
            var age = p.max - p.life;
            p.y -= p.vy * dt;
            p.x += Math.sin(t * 2.2 + p.ph) * (p.kind === 'smoke' ? 13 : 9) * dt + p.vx * dt;
            p.size = (p.kind === 'smoke' ? 5 : 3.5) + age * (p.kind === 'smoke' ? 15 : 9.5);
            if (p.drag) { p.vx *= (1 - p.drag * dt); p.vy *= (1 - p.drag * 0.4 * dt); }
          } else if (p.kind === 'ember') {
            p.life -= dt;
            p.y -= p.vy * dt;
            p.x += p.vx * dt + Math.sin(t * 5 + p.ph) * 14 * dt;
          } else if (p.kind === 'flycoin') {
            p.t += dt; p.life = p.dur - p.t;
            if (p.t >= p.dur) {
              if (p.onArrive) p.onArrive(p);
              fx.splice(i, 1); continue;
            }
          } else if (p.kind === 'coin') {
            p.life -= dt; p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
          } else {
            p.life -= dt;
            p.vy += p.grav * dt;
            p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
          }
          if (p.life <= 0) fx.splice(i, 1);
        }
        for (var j = floats.length - 1; j >= 0; j--) {
          var f = floats[j];
          if (f.delay > 0) { f.delay -= dt; continue; }
          f.age += dt; f.life -= dt;
          f.y += f.vy * dt; f.vy *= Math.pow(0.09, dt); // 감속 상승
          if (f.life <= 0) floats.splice(j, 1);
        }
      },
      clear: function () { fx.length = 0; floats.length = 0; },

      /* ---------- 그리기 ---------- */
      drawFx: function (ctx, t) {
        for (var i = 0; i < fx.length; i++) {
          var p = fx[i];
          if (p.delay > 0) continue;
          var k = Math.max(0, p.life / p.max);
          if (p.kind === 'steam') {
            ctx.save();
            var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
            g.addColorStop(0, 'rgba(255,250,242,' + (p.alpha * Math.min(1, k * 1.8)).toFixed(3) + ')');
            g.addColorStop(1, 'rgba(255,250,242,0)');
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.2832); ctx.fill();
            ctx.restore();
          } else if (p.kind === 'smoke') {
            ctx.save();
            ctx.globalAlpha = Math.min(1, p.alpha * k * 1.5);
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.2832); ctx.fill();
            ctx.restore();
          } else if (p.kind === 'spark') {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = k;
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 6.2832); ctx.fill();
            ctx.restore();
          } else if (p.kind === 'ember') {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            var eg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
            eg.addColorStop(0, 'rgba(255,150,60,' + (0.85 * k).toFixed(2) + ')');
            eg.addColorStop(0.4, 'rgba(255,110,40,' + (0.35 * k).toFixed(2) + ')');
            eg.addColorStop(1, 'rgba(255,90,30,0)');
            ctx.fillStyle = eg;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 3, 0, 6.2832); ctx.fill();
            ctx.restore();
          } else if (p.kind === 'coin') {
            drawCoin(ctx, p.x, p.y, p.size, p.rot, Math.min(1, k * 2.5));
          } else if (p.kind === 'flycoin') {
            var u = Math.min(1, p.t / p.dur), iu = 1 - u;
            var x = iu * iu * p.sx + 2 * iu * u * p.cx + u * u * p.tx;
            var y = iu * iu * p.sy + 2 * iu * u * p.cy + u * u * p.ty;
            drawCoin(ctx, x, y, p.size * (1 - u * 0.25), t * 12 + p.ph, 1);
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            ctx.fillStyle = 'rgba(255,214,90,.35)';
            ctx.beginPath(); ctx.arc(x, y, p.size * 1.9, 0, 6.2832); ctx.fill();
            ctx.restore();
          } else if (p.kind === 'sparkle') {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            var ss = p.size * (0.6 + 0.4 * Math.sin((p.max - p.life) * 14 + p.ph));
            ctx.globalAlpha = Math.min(1, k * 1.6);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -ss * 2); ctx.lineTo(ss * 0.5, -ss * 0.5); ctx.lineTo(ss * 2, 0); ctx.lineTo(ss * 0.5, ss * 0.5);
            ctx.lineTo(0, ss * 2); ctx.lineTo(-ss * 0.5, ss * 0.5); ctx.lineTo(-ss * 2, 0); ctx.lineTo(-ss * 0.5, -ss * 0.5);
            ctx.closePath(); ctx.fill();
            ctx.restore();
          } else if (p.kind === 'ring') {
            var prog = 1 - k;
            var r = p.r0 + (p.r1 - p.r0) * easeOut(prog);
            ctx.save();
            ctx.globalAlpha = k;
            ctx.strokeStyle = p.color; ctx.lineWidth = p.lw * (0.5 + k * 0.7);
            ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.stroke();
            ctx.restore();
          } else if (p.kind === 'star') {
            ctx.save();
            ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            ctx.globalAlpha = Math.min(1, k * 1.8);
            drawStarPath(ctx, p.size, p.size * 0.45);
            ctx.fillStyle = p.color; ctx.fill();
            ctx.restore();
          } else if (p.kind === 'heart') {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.globalAlpha = Math.min(1, k * 1.8);
            drawHeartPath(ctx, p.size);
            ctx.fillStyle = p.color; ctx.fill();
            ctx.restore();
          }
        }
      },
      drawFloats: function (ctx, t) {
        for (var i = 0; i < floats.length; i++) {
          var f = floats[i];
          if (f.delay > 0) continue;
          var age = f.age;
          var k = Math.max(0, Math.min(1, f.life / 0.3));
          var sc = age < 0.14 ? Math.max(0.05, easeOutBack(age / 0.14)) : 1;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.scale(sc, sc);
          ctx.globalAlpha = age < 0.08 ? age / 0.08 : k;
          ctx.font = '900 ' + f.size + 'px "Noto Sans CJK KR","Apple SD Gothic Neo",sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          if (f.stroke) {
            ctx.lineJoin = 'round';
            ctx.lineWidth = Math.max(2.5, f.size * 0.26);
            ctx.strokeStyle = 'rgba(46,20,8,.88)';
            ctx.strokeText(f.text, 0, 0);
          }
          ctx.fillStyle = f.color;
          ctx.fillText(f.text, 0, 0);
          ctx.restore();
        }
      },
      draw: function (ctx, t) { inst.drawFx(ctx, t); inst.drawFloats(ctx, t); }
    };

    return inst;
  }

  function drawCoin(ctx, x, y, r, rot, alpha) {
    ctx.save();
    ctx.translate(x, y);
    var sx = Math.max(0.18, Math.abs(Math.cos(rot || 0)));
    ctx.scale(sx, 1);
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.fillStyle = '#b9760f';
    ctx.beginPath(); ctx.arc(0, 1.4, r, 0, 6.2832); ctx.fill();
    var g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#fff0a8'); g.addColorStop(0.5, '#ffd24a'); g.addColorStop(1, '#e39a1c');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = 'rgba(150,90,10,.7)'; ctx.lineWidth = Math.max(0.8, r * 0.16);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.64, 0, 6.2832); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.beginPath(); ctx.ellipse(-r * 0.32, -r * 0.36, r * 0.22, r * 0.14, -0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }

  function drawStarPath(ctx, R, r) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? R : r;
      var px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawHeartPath(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.9);
    ctx.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.85, -s * 1.15, 0, -s * 0.4);
    ctx.bezierCurveTo(s * 0.85, -s * 1.15, s * 1.5, -s * 0.1, 0, s * 0.9);
    ctx.closePath();
  }

  global.UltraFX = { create: create, drawCoin: drawCoin, drawStarPath: drawStarPath, drawHeartPath: drawHeartPath };
})(typeof window !== 'undefined' ? window : this);

  // =====================================================================
  //  원본 공용 모듈 2/3 — winter-alley-bg.js (WinterAlley)
  //  games/001-bungeoppang-ultra.html / -v2.html / -v3.html 인라인 원문 (renderFront 1개 함수만 제외)
  // =====================================================================
/*!
 * winter-alley-bg.js — POINT STUDIO 공용 Canvas 2D 겨울 골목 노점 배경 렌더러 (WinterAlley v1.0)
 * 외부 리소스 0건. 정적 배경(하늘·건물·어닝·전선·가로등·눈길 + 카운터·노점·철판)을 오프스크린에
 * 미리 렌더링하고, 가로등 번짐·홍등 흔들림 같은 동적 조명을 그려 줍니다.
 *
 * 사용 예:
 *   const back = WinterAlley.renderBack(390, 800, dpr);   // 건물·하늘 (y 0~470)
 *   const front = WinterAlley.renderFront(390, 800, dpr); // 카운터·노점·철판 (투명 상단)
 *   ctx.drawImage(back, 0, 0, 390, 800);
 *   WinterAlley.drawLights(ctx, t);
 *   WinterAlley.drawLantern(ctx, 102, 100, '붕', 0.3, t);
 */
(function (global) {
  'use strict';

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawAwning(g, x, y, w, h, c1, c2) {
    var stripes = 8, sw = w / stripes;
    for (var i = 0; i < stripes; i++) {
      g.fillStyle = i % 2 ? c2 : c1;
      g.beginPath();
      g.moveTo(x + i * sw, y);
      g.lineTo(x + (i + 1) * sw, y);
      g.lineTo(x + (i + 1) * sw + 2, y + h);
      g.quadraticCurveTo(x + (i + 0.5) * sw + 2, y + h + 8, x + i * sw + 2, y + h);
      g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(236,243,255,.92)';
    roundRect(g, x, y - 5, w, 7, 4); g.fill();
  }

  function renderBack(W, H, DPR) {
    var c = document.createElement('canvas');
    c.width = Math.round(W * DPR); c.height = Math.round(H * DPR);
    var g = c.getContext('2d');
    g.setTransform(DPR, 0, 0, DPR, 0, 0);

    // ---------- 밤하늘 ----------
    var sky = g.createLinearGradient(0, 0, 0, 470);
    sky.addColorStop(0, '#070b22'); sky.addColorStop(0.45, '#101940');
    sky.addColorStop(0.78, '#272a58'); sky.addColorStop(1, '#3b335f');
    g.fillStyle = sky; g.fillRect(0, 0, W, 475);

    // 별
    var R = mulberry32(20261229);
    for (var i = 0; i < 72; i++) {
      var sx = R() * W, sy = 56 + R() * 190, sr = 0.4 + R() * 0.9, sa = 0.22 + R() * 0.6;
      g.fillStyle = 'rgba(255,244,214,' + sa.toFixed(2) + ')';
      g.beginPath(); g.arc(sx, sy, sr, 0, 6.2832); g.fill();
    }

    // 달
    var mg = g.createRadialGradient(322, 100, 4, 322, 100, 62);
    mg.addColorStop(0, 'rgba(255,240,200,.4)'); mg.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = mg; g.beginPath(); g.arc(322, 100, 62, 0, 6.2832); g.fill();
    g.fillStyle = '#f7efd0'; g.beginPath(); g.arc(322, 100, 17, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(200,190,160,.35)';
    g.beginPath(); g.arc(316, 94, 4, 0, 6.2832); g.fill();
    g.beginPath(); g.arc(328, 105, 3, 0, 6.2832); g.fill();

    // ---------- 먼 스카이라인 ----------
    var R2 = mulberry32(777);
    var bx = 0;
    while (bx < W) {
      var bw = 22 + R2() * 34, bh = 40 + R2() * 78, by = 420 - bh;
      g.fillStyle = R2() < 0.5 ? '#131a3e' : '#18204a';
      g.fillRect(bx, by, bw, bh + 24);
      g.fillStyle = 'rgba(226,236,255,.82)';
      g.beginPath(); g.ellipse(bx + bw / 2, by, bw / 2, 4, 0, 0, 6.2832); g.fill();
      for (var wy = by + 10; wy < 408; wy += 13) {
        for (var wx = bx + 5; wx < bx + bw - 6; wx += 10) {
          if (R2() < 0.42) {
            g.fillStyle = R2() < 0.5 ? 'rgba(255,211,120,.85)' : 'rgba(255,175,90,.8)';
            g.fillRect(wx, wy, 5, 6);
          }
        }
      }
      bx += bw + 2 + R2() * 6;
    }

    // 골목 안쪽 따뜻한 불빛
    var sg = g.createRadialGradient(195, 345, 8, 195, 345, 155);
    sg.addColorStop(0, 'rgba(255,170,90,.34)'); sg.addColorStop(0.5, 'rgba(255,130,60,.12)'); sg.addColorStop(1, 'rgba(255,130,60,0)');
    g.fillStyle = sg; g.fillRect(0, 190, W, 270);

    // ---------- 왼쪽 상점 (동네 슈퍼) ----------
    g.fillStyle = '#231c3c'; g.fillRect(0, 236, 124, 202);
    g.fillStyle = '#2c2447'; g.fillRect(0, 236, 124, 12);
    g.fillStyle = 'rgba(228,236,255,.9)'; roundRect(g, -4, 228, 132, 14, 7); g.fill();
    var wg1 = g.createLinearGradient(0, 306, 0, 402);
    wg1.addColorStop(0, '#ffe2a0'); wg1.addColorStop(1, '#ff9b4a');
    g.fillStyle = wg1; roundRect(g, 10, 306, 96, 96, 6); g.fill();
    g.save(); roundRect(g, 10, 306, 96, 96, 6); g.clip();
    g.fillStyle = 'rgba(120,60,20,.45)';
    for (var sy = 330; sy < 400; sy += 22) {
      g.fillRect(14, sy, 88, 3);
      for (var sxx = 18; sxx < 98; sxx += 11) {
        if (R2() < 0.7) g.fillRect(sxx, sy - 9 - R2() * 4, 7, 9 + R2() * 4);
      }
    }
    g.restore();
    g.strokeStyle = '#3c2a1e'; g.lineWidth = 5; roundRect(g, 10, 306, 96, 96, 6); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(58, 306); g.lineTo(58, 402); g.stroke();
    drawAwning(g, -6, 262, 130, 34, '#d8483e', '#f8ead2');
    g.fillStyle = '#fce9c4'; roundRect(g, 16, 241, 72, 16, 4); g.fill();
    g.fillStyle = '#8c2e1f'; g.font = '700 10px "Noto Sans CJK KR",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('동네 슈퍼', 52, 249.5);

    // ---------- 오른쪽 상점 (겨울 분식) ----------
    g.fillStyle = '#1f2940'; g.fillRect(282, 240, 108, 198);
    g.fillStyle = '#28354f'; g.fillRect(282, 240, 108, 12);
    g.fillStyle = 'rgba(228,236,255,.9)'; roundRect(g, 278, 232, 116, 14, 7); g.fill();
    var wg2 = g.createLinearGradient(0, 316, 0, 404);
    wg2.addColorStop(0, '#ffe7ad'); wg2.addColorStop(1, '#ffa458');
    g.fillStyle = wg2; roundRect(g, 300, 316, 78, 88, 6); g.fill();
    g.save(); roundRect(g, 300, 316, 78, 88, 6); g.clip();
    g.fillStyle = 'rgba(110,52,18,.4)';
    for (var sy2 = 342; sy2 < 400; sy2 += 22) {
      g.fillRect(304, sy2, 70, 3);
      for (var sxx2 = 306; sxx2 < 372; sxx2 += 10) {
        if (R2() < 0.6) g.fillRect(sxx2, sy2 - 8, 6, 8);
      }
    }
    g.restore();
    g.strokeStyle = '#3a2a1c'; g.lineWidth = 5; roundRect(g, 300, 316, 78, 88, 6); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(339, 316); g.lineTo(339, 404); g.stroke();
    drawAwning(g, 284, 284, 112, 32, '#3c8d6b', '#f1e9d2');
    g.fillStyle = '#fce9c4'; roundRect(g, 310, 262, 76, 16, 4); g.fill();
    g.fillStyle = '#236b4d'; g.font = '700 10px "Noto Sans CJK KR",sans-serif';
    g.fillText('겨울 분식', 348, 270.5);

    // ---------- 눈 쌓인 길 ----------
    var gg = g.createLinearGradient(0, 394, 0, 442);
    gg.addColorStop(0, '#c9d5f1'); gg.addColorStop(1, '#a4b5dc');
    g.fillStyle = gg; g.fillRect(0, 396, W, 46);
    g.fillStyle = 'rgba(240,246,255,.78)';
    g.beginPath(); g.ellipse(28, 400, 50, 9, 0, 0, 6.2832); g.fill();
    g.beginPath(); g.ellipse(362, 398, 52, 10, 0, 0, 6.2832); g.fill();
    g.fillStyle = 'rgba(88,108,160,.24)';
    for (var f = 0; f < 9; f++) {
      g.beginPath(); g.ellipse(112 + f * 21, 414 + (f % 2) * 9, 4.4, 2, 0.2, 0, 6.2832); g.fill();
    }
    var shg = g.createLinearGradient(0, 404, 0, 442);
    shg.addColorStop(0, 'rgba(90,100,160,0)'); shg.addColorStop(1, 'rgba(50,46,92,.35)');
    g.fillStyle = shg; g.fillRect(0, 404, W, 40);

    // ---------- 전선 & 전봇대 ----------
    g.fillStyle = '#131730'; g.fillRect(367, 56, 7, 374);
    g.fillRect(350, 86, 38, 5); g.fillRect(355, 99, 28, 4);
    g.strokeStyle = 'rgba(8,10,24,.92)'; g.lineWidth = 1.7;
    g.beginPath(); g.moveTo(-4, 72); g.quadraticCurveTo(190, 117, 394, 64); g.stroke();
    g.beginPath(); g.moveTo(-4, 89); g.quadraticCurveTo(200, 134, 394, 83); g.stroke();
    g.fillStyle = 'rgba(232,240,255,.85)';
    var wirePts = [[40, 88], [118, 101], [200, 104], [286, 94], [345, 79], [70, 100], [250, 106], [330, 90]];
    for (var w = 0; w < wirePts.length; w++) {
      g.beginPath(); g.ellipse(wirePts[w][0], wirePts[w][1] - 1.5, 4 + (w % 3), 1.6, 0, 0, 6.2832); g.fill();
    }

    // ---------- 왼쪽 가로등 ----------
    g.fillStyle = '#1b2038'; g.fillRect(26, 150, 7, 288);
    g.beginPath(); g.moveTo(29, 152); g.quadraticCurveTo(30, 124, 58, 122); g.lineTo(58, 128);
    g.quadraticCurveTo(37, 130, 36, 154); g.closePath(); g.fill();
    g.fillStyle = '#242a46'; roundRect(g, 48, 116, 28, 13, 6); g.fill();
    g.fillStyle = '#fff2c0'; g.beginPath(); g.ellipse(62, 130, 10, 4.2, 0, 0, 6.2832); g.fill();

    return c;
  }

    // [레퍼런스 제외] renderFront — 원문 카운터 각인에 금지 표기 문자열이 그려져 미포함(원본 파일 불변)

  function drawLights(ctx, t) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // 가로등 번짐 (미세한 일렁임)
    var fl = 0.86 + Math.sin(t * 3.1) * 0.05 + Math.sin(t * 7.7) * 0.04;
    var lg = ctx.createRadialGradient(62, 134, 4, 62, 134, 152);
    lg.addColorStop(0, 'rgba(255,222,145,' + (0.62 * fl).toFixed(3) + ')');
    lg.addColorStop(0.25, 'rgba(255,182,92,' + (0.25 * fl).toFixed(3) + ')');
    lg.addColorStop(1, 'rgba(255,160,70,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(62, 134, 152, 0, 6.2832); ctx.fill();
    // 빛 원뿔
    ctx.beginPath();
    ctx.moveTo(54, 132); ctx.lineTo(70, 132); ctx.lineTo(190, 432); ctx.lineTo(-56, 432); ctx.closePath();
    var cg = ctx.createLinearGradient(0, 132, 0, 432);
    cg.addColorStop(0, 'rgba(255,206,122,' + (0.2 * fl).toFixed(3) + ')');
    cg.addColorStop(1, 'rgba(255,206,122,0)');
    ctx.fillStyle = cg; ctx.fill();
    // 상점 창 불빛
    var wg = ctx.createRadialGradient(58, 354, 10, 58, 354, 122);
    wg.addColorStop(0, 'rgba(255,190,100,.2)'); wg.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = wg; ctx.fillRect(-20, 236, 250, 256);
    var wg2 = ctx.createRadialGradient(338, 360, 8, 338, 360, 112);
    wg2.addColorStop(0, 'rgba(255,190,100,.16)'); wg2.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = wg2; ctx.fillRect(230, 250, 170, 250);
    ctx.restore();
    // 반짝이는 별
    for (var i = 0; i < 10; i++) {
      var x = 20 + ((i * 97 + 13) % 350), y = 62 + ((i * 53 + 27) % 150);
      var a = 0.3 + 0.65 * Math.max(0, Math.sin(t * 1.4 + i * 1.7));
      ctx.fillStyle = 'rgba(255,246,220,' + a.toFixed(2) + ')';
      ctx.beginPath(); ctx.arc(x, y, 1.1 + (i % 3) * 0.4, 0, 6.2832); ctx.fill();
    }
  }

  function drawLantern(ctx, x, y, ch, phase, t) {
    var ang = Math.sin(t * 1.25 + phase) * 0.14 + Math.sin(t * 2.7 + phase) * 0.03;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(ang);
    ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 12); ctx.stroke();
    // 붉은 빛 번짐
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    var gg = ctx.createRadialGradient(0, 30, 2, 0, 30, 52);
    gg.addColorStop(0, 'rgba(255,110,60,.42)'); gg.addColorStop(1, 'rgba(255,80,40,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 30, 52, 0, 6.2832); ctx.fill();
    ctx.restore();
    // 마개
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(-8, 13, 16, 5); ctx.fillRect(-7, 45.5, 14, 4);
    // 몸통
    var bg = ctx.createLinearGradient(-13, 0, 13, 0);
    bg.addColorStop(0, '#a81f1a'); bg.addColorStop(0.45, '#ff5a3c'); bg.addColorStop(1, '#b6251c');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, 30, 13, 16, 0, 0, 6.2832); ctx.fill();
    // 골받침
    ctx.strokeStyle = 'rgba(255,200,120,.42)'; ctx.lineWidth = 1;
    for (var k = -1; k <= 1; k++) {
      ctx.beginPath(); ctx.ellipse(0, 30, 5 + Math.abs(k) * 4.5, 16, 0, 0, 6.2832); ctx.stroke();
    }
    // 글자
    ctx.fillStyle = '#ffe9a8'; ctx.font = '900 13px "Noto Sans CJK KR",sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 30.5);
    // 술
    ctx.strokeStyle = '#ffcf5a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 49.5); ctx.lineTo(0, 61); ctx.stroke();
    ctx.restore();
  }

  global.WinterAlley = {
    mulberry32: mulberry32,
    roundRect: roundRect,
    drawAwning: drawAwning,
    renderBack: renderBack,
    drawLights: drawLights,
    drawLantern: drawLantern
  };
})(typeof window !== 'undefined' ? window : this);

  // =====================================================================
  //  원본 공용 모듈 3/3 — assets/code/bungeoppang-sprites.js 원문
  // =====================================================================
(function (global) {
  'use strict';

  var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';

  // ---------- 토핑 (게임 game1 상수 그대로) ----------
  var TOP_ORDER = ['redbean', 'custard', 'cheese', 'sweetpotato'];
  var TOPPINGS = {
    redbean:     { id: 'redbean',     name: '팥',       color: '#8a3222', color2: '#5e1f14', light: '#cf6b4e', price: 1000, unlock: null },
    custard:     { id: 'custard',     name: '슈크림',   color: '#f6c33c', color2: '#c98b12', light: '#fff0a8', price: 1500, unlock: 'custard' },
    cheese:      { id: 'cheese',      name: '피자치즈', color: '#f08a2a', color2: '#b9560f', light: '#ffd27a', price: 2000, unlock: 'cheese' },
    sweetpotato: { id: 'sweetpotato', name: '고구마',   color: '#9a57b5', color2: '#6a3284', light: '#e2b0ef', price: 2200, unlock: 'sweetpotato' }
  };

  var CUSTOMERS = [
    { id: 'student',  name: '학생',   emoji: '🎒' },
    { id: 'office',   name: '직장인', emoji: '💼' },
    { id: 'grandma',  name: '할머니', emoji: '👵' },
    { id: 'couple',   name: '커플',   emoji: '💕' },
    { id: 'youtuber', name: '유튜버', emoji: '🎥' }
  ];
  var MOODS = [
    { id: 'idle',    name: '기본' },
    { id: 'smile',   name: '미소' },
    { id: 'happy',   name: '활짝' },
    { id: 'worried', name: '걱정' },
    { id: 'angry',   name: '화남' },
    { id: 'sleepy',  name: '졸림' }
  ];
  var STAGES = [
    { id: 'dough',   name: '반죽' },
    { id: 'cooking', name: '익는 중' },
    { id: 'golden',  name: '황금' },
    { id: 'done',    name: '완성' },
    { id: 'burnt',   name: '탐' }
  ];
  var PROPS = [
    { id: 'kettle',     name: '주전자' },
    { id: 'kettleGold', name: '황금 주전자' },
    { id: 'bag',        name: '종이봉투' },
    { id: 'lantern',    name: '홍등' },
    { id: 'neon',       name: '네온 간판' },
    { id: 'bins',       name: '토핑 통' }
  ];

  // ---------- 유틸 ----------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function fmtKR(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function hexToRgb(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixHex(a, b, t) {
    var A = hexToRgb(a), B = hexToRgb(b);
    var r = Math.round(A[0] + (B[0] - A[0]) * t);
    var g = Math.round(A[1] + (B[1] - A[1]) * t);
    var bl = Math.round(A[2] + (B[2] - A[2]) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }
  function shade(col, amt) {
    var r, g2, b;
    if (col[0] === '#') { var A = hexToRgb(col); r = A[0]; g2 = A[1]; b = A[2]; }
    else { var m = col.match(/\d+/g); r = +m[0]; g2 = +m[1]; b = +m[2]; }
    if (amt >= 0) { r = Math.round(r + (255 - r) * amt); g2 = Math.round(g2 + (255 - g2) * amt); b = Math.round(b + (255 - b) * amt); }
    else { r = Math.round(r * (1 + amt)); g2 = Math.round(g2 * (1 + amt)); b = Math.round(b * (1 + amt)); }
    return 'rgb(' + r + ',' + g2 + ',' + b + ')';
  }
  function roundRectPath(g, x, y, w, h, r) {
    if (g.roundRect) { g.beginPath(); g.roundRect(x, y, w, h, r); return; }
    var rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.arcTo(x + w, y, x + w, y + h, rr);
    g.arcTo(x + w, y + h, x, y + h, rr);
    g.arcTo(x, y + h, x, y, rr);
    g.arcTo(x, y, x + w, y, rr);
    g.closePath();
  }
  function drawHeartPath(ctx, s) { // UltraFX.drawHeartPath 동일
    ctx.beginPath();
    ctx.moveTo(0, s * 0.9);
    ctx.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.85, -s * 1.15, 0, -s * 0.4);
    ctx.bezierCurveTo(s * 0.85, -s * 1.15, s * 1.5, -s * 0.1, 0, s * 0.9);
    ctx.closePath();
  }

  // ============================================================================
  //  붕어빵 — 굽기 색 보간 · 몸통 · 타이밍 게이지
  // ============================================================================
  function fishColor(progress, side) {
    var p = clamp(progress, 0, 1);
    var stops = side === 1
      ? [[0, '#fae9c0'], [0.35, '#f6d896'], [0.6, '#eebc6b'], [0.78, '#e79b3c'], [0.9, '#cf7526'], [0.97, '#8f4a1c'], [1, '#2c160c']]
      : [[0, '#f0bd68'], [0.35, '#e9a94e'], [0.6, '#e0922f'], [0.78, '#d67f24'], [0.9, '#b55e1c'], [0.97, '#7a3c16'], [1, '#24110a']];
    for (var i = 1; i < stops.length; i++) {
      if (p <= stops[i][0]) {
        var a = stops[i - 1], b = stops[i];
        return mixHex(a[1], b[1], (p - a[0]) / (b[0] - a[0]));
      }
    }
    return stops[stops.length - 1][1];
  }

  function fishPath(g, cx, cy, rx, ry) {
    g.beginPath();
    g.moveTo(cx - rx, cy);
    g.bezierCurveTo(cx - rx, cy - ry * 1.08, cx - rx * 0.25, cy - ry * 1.18, cx + rx * 0.42, cy - ry * 0.68);
    g.lineTo(cx + rx, cy - ry * 0.95);
    g.quadraticCurveTo(cx + rx * 0.70, cy, cx + rx, cy + ry * 0.95);
    g.lineTo(cx + rx * 0.42, cy + ry * 0.68);
    g.bezierCurveTo(cx - rx * 0.25, cy + ry * 1.18, cx - rx, cy + ry * 1.08, cx - rx, cy);
    g.closePath();
  }

  // 게임 drawFishBody 그대로 — m: { idx, hasTopping, topping, pop }
  function drawFishBody(g, cx, cy, rx, ry, color, m, t, side, cooked, burnt) {
    m = m || {};
    t = t || 0;
    var idx = m.idx || 0;
    fishPath(g, cx, cy, rx, ry);
    var bg = g.createLinearGradient(0, cy - ry, 0, cy + ry);
    bg.addColorStop(0, shade(color, burnt ? -0.1 : 0.16));
    bg.addColorStop(0.55, color);
    bg.addColorStop(1, shade(color, -0.22));
    g.fillStyle = bg; g.fill();
    g.strokeStyle = burnt ? '#070504' : 'rgba(72,38,14,.8)';
    g.lineWidth = 1.7; g.stroke();
    g.strokeStyle = burnt ? 'rgba(60,40,30,.6)' : 'rgba(110,60,20,.45)'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(cx + rx * 0.42, cy - ry * 0.62); g.lineTo(cx + rx * 0.62, cy); g.lineTo(cx + rx * 0.42, cy + ry * 0.62); g.stroke();
    g.strokeStyle = burnt ? 'rgba(80,60,46,.35)' : 'rgba(120,64,20,.28)'; g.lineWidth = 1.2;
    for (var k = 0; k < 3; k++) {
      var sx = cx - rx * 0.1 + k * rx * 0.18;
      g.beginPath(); g.arc(sx, cy - ry * 0.05, ry * 0.42, -0.9, 0.9); g.stroke();
    }
    g.beginPath(); g.arc(cx - rx * 0.42, cy, ry * 0.62, -0.8, 0.8); g.stroke();
    var ex = cx - rx * 0.65, ey = cy - ry * 0.12;
    if (!burnt) {
      g.fillStyle = '#2a1408'; g.beginPath(); g.arc(ex, ey, Math.max(2, ry * 0.11), 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(ex - ry * 0.035, ey - ry * 0.04, Math.max(0.8, ry * 0.04), 0, 6.3); g.fill();
    } else {
      g.strokeStyle = '#5a4a40'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(ex - 4, ey - 3); g.lineTo(ex + 4, ey + 3); g.moveTo(ex + 4, ey - 3); g.lineTo(ex - 4, ey + 3); g.stroke();
    }
    if (!burnt) {
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2.2; g.lineCap = 'round';
      g.beginPath(); g.ellipse(cx - rx * 0.12, cy - ry * 0.16, rx * 0.5, ry * 0.46, -0.12, Math.PI * 1.08, Math.PI * 1.55); g.stroke();
    }
    if (m.hasTopping && m.topping && !burnt) {
      var tp = TOPPINGS[m.topping];
      if (tp) {
        var tx = cx + rx * 0.06, ty = cy - ry * 0.04;
        var brx = rx * 0.26, bry = ry * 0.46;
        var tg = g.createRadialGradient(tx - brx * 0.3, ty - bry * 0.4, 1, tx, ty, brx * 1.4);
        tg.addColorStop(0, tp.light); tg.addColorStop(0.5, tp.color); tg.addColorStop(1, tp.color2);
        g.fillStyle = tg;
        g.beginPath(); g.ellipse(tx, ty, brx, bry, 0.1, 0, 6.3); g.fill();
        g.strokeStyle = 'rgba(50,24,8,.5)'; g.lineWidth = 1.2; g.stroke();
        g.fillStyle = 'rgba(255,255,255,.45)';
        g.beginPath(); g.ellipse(tx - brx * 0.32, ty - bry * 0.34, brx * 0.28, bry * 0.16, -0.4, 0, 6.3); g.fill();
      }
    } else if (burnt) {
      g.fillStyle = 'rgba(120,100,88,.5)';
      for (var j = 0; j < 5; j++) {
        var ax = cx - rx * 0.4 + ((j * 37 + idx * 13) % (rx * 0.9));
        var ay = cy - ry * 0.3 + ((j * 19) % (ry * 0.6));
        g.beginPath(); g.arc(ax, ay, 1.4 + (j % 2) * 0.9, 0, 6.3); g.fill();
      }
    }
    if (!cooked && !burnt) {
      for (var b = 0; b < 3; b++) {
        var ph = ((t * 1.6 + b * 0.37 + idx * 0.13) % 1);
        var bx2 = cx - rx * 0.35 + ((b * 53 + idx * 29) % (rx * 0.75));
        var by2 = cy + ry * 0.3 - ph * ry * 0.55;
        g.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - ph)).toFixed(2) + ')';
        g.beginPath(); g.arc(bx2, by2, 1.4 + (b % 2) * 0.8, 0, 6.3); g.fill();
      }
      if (m.pop > 0 && m.hasTopping && m.topping) {
        var kk = 1 - m.pop / 0.22;
        g.strokeStyle = 'rgba(255,240,200,' + (0.6 * (1 - kk)).toFixed(2) + ')'; g.lineWidth = 2;
        g.beginPath(); g.ellipse(cx + rx * 0.06, cy, rx * (0.2 + kk * 0.35), ry * (0.3 + kk * 0.4), 0, 0, 6.3); g.stroke();
      }
    }
  }

  function ellArc(g, cx, cy, rx, ry, f0, f1, color, lw) {
    if (f1 <= f0) return;
    g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round';
    g.beginPath();
    var steps = Math.max(6, Math.ceil((f1 - f0) * 44));
    for (var k = 0; k <= steps; k++) {
      var f = f0 + (f1 - f0) * k / steps;
      var a = Math.PI + f * Math.PI * 2;
      var px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry;
      if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.stroke();
  }

  function zones(goldenKettle) {
    return goldenKettle ? { u: 0.50, p: 0.72, l: 0.95 } : { u: 0.60, p: 0.78, l: 0.92 };
  }

  // 게임 drawGauge 그대로 — m: { t, dur } (p = t/dur)
  function drawGauge(g, m, cx, cy, rx, ry, t, z) {
    var p = clamp(m.t / m.dur, 0, 1);
    var RX = rx + 5.5, RY = ry + 5.5;
    ellArc(g, cx, cy, RX, RY, 0, z.u, 'rgba(255,232,165,.32)', 3);
    ellArc(g, cx, cy, RX, RY, z.u, z.p, 'rgba(255,162,74,.55)', 3.4);
    g.save(); g.shadowColor = '#ffd84a'; g.shadowBlur = 8;
    ellArc(g, cx, cy, RX, RY, z.p, z.l, '#ffe14d', 4.6);
    g.restore();
    ellArc(g, cx, cy, RX, RY, z.l, 1, 'rgba(185,48,28,.75)', 3.4);
    var inPerfect = p >= z.p && p < z.l;
    var cur = p < z.u ? '#ffe29a' : p < z.p ? '#ffae52' : inPerfect ? '#fff6b0' : '#ff5a3c';
    g.save();
    if (inPerfect) { g.shadowColor = '#ffe14d'; g.shadowBlur = 10; }
    ellArc(g, cx, cy, RX, RY, 0, p, cur, 4.2);
    g.restore();
    var a = Math.PI + p * Math.PI * 2;
    var mx = cx + Math.cos(a) * RX, my = cy + Math.sin(a) * RY;
    g.fillStyle = '#fff'; g.beginPath(); g.arc(mx, my, 3.7, 0, 6.3); g.fill();
    g.fillStyle = cur; g.beginPath(); g.arc(mx, my, 2.2, 0, 6.3); g.fill();
    if (inPerfect) {
      var pul = 0.5 + 0.5 * Math.sin(t * 22);
      g.save(); g.globalCompositeOperation = 'lighter';
      g.strokeStyle = 'rgba(255,226,92,' + (0.32 + 0.36 * pul).toFixed(2) + ')';
      g.lineWidth = 3;
      g.beginPath(); g.ellipse(cx, cy, rx + 9 + pul * 3.5, ry + 9 + pul * 3.5, 0, 0, 6.3); g.stroke();
      g.restore();
    } else if (p >= z.l) {
      g.save(); g.globalCompositeOperation = 'lighter';
      g.strokeStyle = 'rgba(255,80,50,' + (0.3 + 0.3 * Math.sin(t * 18)).toFixed(2) + ')';
      g.lineWidth = 3;
      g.beginPath(); g.ellipse(cx, cy, rx + 8, ry + 8, 0, 0, 6.3); g.stroke();
      g.restore();
    }
  }

  // 빈 주물 철판 붕어빵 홈 (게임 drawMold 'empty' 상태의 홈 부분)
  function drawMoldCavity(g, cx, cy, rx, ry) {
    g.save();
    g.fillStyle = 'rgba(0,0,0,.35)';
    g.beginPath(); g.ellipse(cx, cy + ry * 0.55, rx * 0.95, ry * 0.62, 0, 0, 6.3); g.fill();
    fishPath(g, cx, cy, rx, ry);
    g.fillStyle = '#15161b'; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1.6; g.stroke();
    fishPath(g, cx, cy, rx * 0.86, ry * 0.84);
    g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(0,0,0,.55)';
    g.beginPath(); g.arc(cx - rx * 0.62, cy - ry * 0.1, Math.max(2, ry * 0.1), 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2;
    g.beginPath(); g.ellipse(cx - rx * 0.15, cy - ry * 0.2, rx * 0.5, ry * 0.42, -0.12, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
    g.restore();
  }

  // 붕어빵 한 마리 — 게임 drawMold 의 'cook1/cook2/done/burnt' 렌더 부분을 독립 호출용으로 정리
  // o: { stage:'dough'|'cooking'|'done'|'golden'|'burnt', topping, hasTopping, side:1|2, progress:0..1,
  //      quality:'perfect'|'good'|'soggy'|'notopped', gauge:bool, goldenKettle:bool, rx, ry, t, idx, badge:bool }
  function drawFish(g, cx, cy, o) {
    o = o || {};
    var rx = o.rx || 46, ry = o.ry || 26, t = o.t || 0, idx = o.idx || 0;
    var stage = o.stage || 'golden';
    var topping = o.topping || null;
    if (topping === 'none') topping = null;
    var hasTopping = o.hasTopping != null ? !!o.hasTopping : !!topping;
    var m = { idx: idx, hasTopping: hasTopping, topping: topping, pop: o.pop || 0 };

    if (stage === 'burnt') {
      drawFishBody(g, cx, cy, rx, ry, '#241b16', m, t, 2, true, true);
      var pul3 = 0.5 + 0.5 * Math.sin(t * 8 + idx);
      fishPath(g, cx, cy, rx, ry);
      g.strokeStyle = 'rgba(255,84,56,' + (0.35 + 0.5 * pul3).toFixed(2) + ')'; g.lineWidth = 2.6;
      g.stroke();
      var bx3 = cx + rx * 0.74, by3 = cy - ry * 0.86;
      if (o.badge !== false) {
        g.save();
        var br = Math.max(5, ry * 0.35);
        g.fillStyle = '#ff4a32'; g.strokeStyle = '#5a120a'; g.lineWidth = 1.6;
        g.beginPath(); g.arc(bx3, by3, br, 0, 6.3); g.fill(); g.stroke();
        g.fillStyle = '#fff'; g.font = '900 ' + Math.round(br * 1.35) + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('!', bx3, by3 + 0.5);
        g.restore();
      }
      return;
    }

    if (stage === 'dough' || stage === 'raw') {
      drawFishBody(g, cx, cy, rx, ry, fishColor(o.progress == null ? 0.02 : o.progress, 1), m, t, 1, false, false);
      return;
    }

    if (stage === 'cooking') {
      var p = o.progress == null ? 0.5 : o.progress;
      var side = o.side || 1;
      drawFishBody(g, cx, cy, rx, ry, fishColor(p, side), m, t, side, false, false);
      if (o.gauge !== false) drawGauge(g, { t: p, dur: 1 }, cx, cy, rx, ry, t, o.zones || zones(o.goldenKettle));
      return;
    }

    // 완성 계열: 'golden' = PERFECT(황금) / 'done' = 보통(품질 옵션에 따라 good·soggy·notopped)
    var perfect = stage === 'golden' || o.quality === 'perfect';
    var pul2 = 0.5 + 0.5 * Math.sin(t * 4 + idx * 1.3);
    g.save(); g.globalCompositeOperation = 'lighter';
    var gg = g.createRadialGradient(cx, cy, 4, cx, cy, rx * 1.35);
    if (perfect) { gg.addColorStop(0, 'rgba(255,220,90,' + (0.42 + 0.2 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,200,60,0)'); }
    else if (o.quality === 'notopped' || o.quality === 'soggy') { gg.addColorStop(0, 'rgba(190,200,215,' + (0.2 + 0.08 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(190,200,215,0)'); }
    else { gg.addColorStop(0, 'rgba(255,200,100,' + (0.24 + 0.1 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,200,100,0)'); }
    g.fillStyle = gg; g.beginPath(); g.arc(cx, cy, rx * 1.35, 0, 6.3); g.fill();
    g.restore();

    var doneColor = perfect ? '#ffc242' : (o.quality === 'soggy' || o.quality === 'notopped') ? '#d9a55e' : '#f2ab45';
    drawFishBody(g, cx, cy, rx, ry, doneColor, m, t, 2, true, false);

    if (o.badge !== false) {
      var bxx = cx + rx * 0.74, byy = cy - ry * 0.86 + Math.sin(t * 6 + idx) * 2.4;
      var br2 = Math.max(7.5, ry * 9.5 / 26);
      g.save();
      g.fillStyle = perfect ? '#ffd84a' : '#ffe2a8';
      g.strokeStyle = '#7a3d10'; g.lineWidth = 1.8;
      g.shadowColor = 'rgba(255,210,90,.8)'; g.shadowBlur = 8;
      g.beginPath(); g.arc(bxx, byy, br2, 0, 6.3); g.fill(); g.shadowBlur = 0; g.stroke();
      g.fillStyle = '#6b3410';
      var q = br2 / 9.5; // 아래 좌표는 게임의 반지름 9.5 기준
      g.beginPath();
      g.moveTo(bxx, byy - 5.5 * q); g.lineTo(bxx + 4.5 * q, byy + 0.5 * q); g.lineTo(bxx + 1.6 * q, byy + 0.5 * q);
      g.lineTo(bxx + 1.6 * q, byy + 5 * q); g.lineTo(bxx - 1.6 * q, byy + 5 * q); g.lineTo(bxx - 1.6 * q, byy + 0.5 * q);
      g.lineTo(bxx - 4.5 * q, byy + 0.5 * q); g.closePath(); g.fill();
      g.restore();
    }
  }

  // ============================================================================
  //  손님 캐릭터 5종 + 표정 6종
  // ============================================================================
  function drawFace(g, cx, cy, r, mood, blink, opt) {
    opt = opt || {};
    var ex = r * 0.38, ey = cy - r * 0.04;
    g.save();
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (mood === 'happy') {
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2.5;
      g.beginPath(); g.arc(cx - ex, ey + 1.5, 4.4, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
      g.beginPath(); g.arc(cx + ex, ey + 1.5, 4.4, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    } else if (mood === 'angry') {
      g.fillStyle = '#2b1a12';
      g.beginPath(); g.arc(cx - ex, ey, 2.5, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex, ey, 2.5, 0, 6.3); g.fill();
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(cx - ex - 5, ey - 7); g.lineTo(cx - ex + 4, ey - 4); g.stroke();
      g.beginPath(); g.moveTo(cx + ex + 5, ey - 7); g.lineTo(cx + ex - 4, ey - 4); g.stroke();
    } else if (mood === 'worried') {
      g.fillStyle = '#2b1a12';
      g.beginPath(); g.arc(cx - ex, ey, 2.6, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex, ey, 2.6, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)';
      g.beginPath(); g.arc(cx - ex - 0.8, ey - 0.8, 0.9, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex - 0.8, ey - 0.8, 0.9, 0, 6.3); g.fill();
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(cx - ex - 5, ey - 8); g.lineTo(cx - ex + 3, ey - 6); g.stroke();
      g.beginPath(); g.moveTo(cx + ex + 5, ey - 8); g.lineTo(cx + ex - 3, ey - 6); g.stroke();
    } else if (blink || opt.sleepy) {
      g.strokeStyle = '#2b1a12'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(cx - ex - 3.5, ey + 1); g.lineTo(cx - ex + 3.5, ey + 1); g.stroke();
      g.beginPath(); g.moveTo(cx + ex - 3.5, ey + 1); g.lineTo(cx + ex + 3.5, ey + 1); g.stroke();
    } else {
      g.fillStyle = '#2b1a12';
      g.beginPath(); g.arc(cx - ex, ey, 2.8, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex, ey, 2.8, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(255,255,255,.9)';
      g.beginPath(); g.arc(cx - ex - 0.9, ey - 0.9, 1, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex - 0.9, ey - 0.9, 1, 0, 6.3); g.fill();
      if (opt.excited) {
        g.fillStyle = '#ffe14d';
        g.beginPath(); g.arc(cx - ex, ey, 1.1, 0, 6.3); g.fill();
        g.beginPath(); g.arc(cx + ex, ey, 1.1, 0, 6.3); g.fill();
      }
    }
    if (!opt.noBlush) {
      g.fillStyle = 'rgba(255,120,110,.34)';
      g.beginPath(); g.ellipse(cx - r * 0.58, cy + r * 0.24, 4.2, 2.6, 0, 0, 6.3); g.fill();
      g.beginPath(); g.ellipse(cx + r * 0.58, cy + r * 0.24, 4.2, 2.6, 0, 0, 6.3); g.fill();
    }
    var my = cy + r * 0.38;
    g.strokeStyle = '#2b1a12'; g.lineWidth = 2.2;
    if (mood === 'happy') {
      g.fillStyle = '#6e2420';
      g.beginPath(); g.arc(cx, my - 2, r * 0.34, 0.12 * Math.PI, 0.88 * Math.PI); g.closePath(); g.fill();
      g.fillStyle = '#ff8f8f';
      g.beginPath(); g.ellipse(cx, my + r * 0.16, r * 0.16, r * 0.08, 0, 0, 6.3); g.fill();
    } else if (mood === 'angry') {
      g.beginPath(); g.arc(cx, my + 6, 5, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    } else if (mood === 'worried') {
      g.beginPath(); g.moveTo(cx - 5, my); g.quadraticCurveTo(cx - 2.5, my - 3, cx, my); g.quadraticCurveTo(cx + 2.5, my + 3, cx + 5, my); g.stroke();
    } else if (mood === 'smile') {
      g.beginPath(); g.arc(cx, my - 3, 5.5, 0.18 * Math.PI, 0.82 * Math.PI); g.stroke();
    } else {
      g.beginPath(); g.arc(cx, my - 3, 5, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
    }
    g.restore();
  }

  function drawTorso(g, color, dark, w, topY, botY) {
    var grad = g.createLinearGradient(-w, topY, w, botY);
    grad.addColorStop(0, dark); grad.addColorStop(0.42, color); grad.addColorStop(1, dark);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(-w * 0.78, topY + 9);
    g.quadraticCurveTo(-w * 1.04, topY + 2, -w * 0.46, topY - 2);
    g.quadraticCurveTo(0, topY - 7, w * 0.46, topY - 2);
    g.quadraticCurveTo(w * 1.04, topY + 2, w * 0.78, topY + 9);
    g.quadraticCurveTo(w * 1.06, botY - 22, w * 0.86, botY);
    g.lineTo(-w * 0.86, botY);
    g.quadraticCurveTo(-w * 1.06, botY - 22, -w * 0.78, topY + 9);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(20,10,14,.35)'; g.lineWidth = 1.4; g.stroke();
  }
  function drawArm(g, sx, sy, hx, hy, color, lw, handColor) {
    g.strokeStyle = color; g.lineWidth = lw || 13; g.lineCap = 'round';
    g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + hx) / 2 + (hx - sx) * 0.1, (sy + hy) / 2 + 4, hx, hy); g.stroke();
    g.fillStyle = handColor || '#f6cfae';
    g.beginPath(); g.arc(hx, hy, (lw || 13) * 0.46, 0, 6.3); g.fill();
  }
  function drawHead(g, cx, cy, r, skin) {
    g.fillStyle = skin;
    g.beginPath(); roundRectPath(g, cx - 7, cy + r * 0.7, 14, 16, 5); g.fill();
    g.fillStyle = skin;
    g.beginPath(); g.ellipse(cx, cy, r * 0.94, r, 0, 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(60,30,16,.35)'; g.lineWidth = 1.4; g.stroke();
  }

  // ---------- 학생 ----------
  function drawStudent(g, t, mood, blink, c) {
    c = c || { phase: 0 };
    var skin = '#f9d5b5';
    drawTorso(g, '#f4c443', '#c8921f', 30, -88, 8);
    g.strokeStyle = 'rgba(140,90,10,.35)'; g.lineWidth = 1.5;
    for (var y = -68; y < 0; y += 16) {
      g.beginPath(); g.moveTo(-27, y); g.quadraticCurveTo(0, y + 4, 27, y); g.stroke();
    }
    g.strokeStyle = '#5a3828'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-18, -86); g.lineTo(-22, -22); g.stroke();
    g.beginPath(); g.moveTo(18, -86); g.lineTo(22, -22); g.stroke();
    g.fillStyle = '#d9482f'; g.beginPath(); roundRectPath(g, -18, -92, 36, 11, 5); g.fill();
    g.fillStyle = '#b83722'; g.beginPath(); roundRectPath(g, 6, -86, 10, 24, 4); g.fill();
    drawArm(g, -24, -76, -26, -48, '#e7b433', 13, skin);
    g.fillStyle = '#1c2a3a'; g.beginPath(); roundRectPath(g, -36, -62, 12, 20, 3); g.fill();
    g.fillStyle = '#8fd3ff'; g.beginPath(); roundRectPath(g, -34, -59, 8, 14, 2); g.fill();
    drawArm(g, 24, -76, 25, -24, '#e7b433', 13, skin);
    var hy = -116;
    drawHead(g, 0, hy, 24, skin);
    g.fillStyle = '#3a2620';
    g.beginPath(); g.moveTo(-22, hy - 6); g.quadraticCurveTo(-6, hy - 2, 0, hy - 10); g.quadraticCurveTo(8, hy - 2, 22, hy - 6); g.quadraticCurveTo(16, hy - 15, 0, hy - 15); g.quadraticCurveTo(-16, hy - 15, -22, hy - 6); g.fill();
    g.fillStyle = '#e0553c';
    g.beginPath(); g.ellipse(0, hy - 12, 24, 15, 0, Math.PI, 0); g.closePath(); g.fill();
    g.fillStyle = '#fbe9df'; g.beginPath(); roundRectPath(g, -24, hy - 18, 48, 8, 4); g.fill();
    g.fillStyle = '#fff3e6'; g.beginPath(); g.arc(0, hy - 33 + Math.sin(t * 4 + c.phase) * 1.5, 6.5, 0, 6.3); g.fill();
    drawFace(g, 0, hy + 2, 24, mood, blink);
  }

  // ---------- 직장인 ----------
  function drawOffice(g, t, mood, blink, c) {
    c = c || { phase: 0 };
    var skin = '#f2c9a6';
    drawTorso(g, '#31446b', '#1f2c4a', 31, -88, 8);
    g.fillStyle = '#f4f1ea';
    g.beginPath(); g.moveTo(-11, -88); g.lineTo(0, -62); g.lineTo(11, -88); g.closePath(); g.fill();
    g.fillStyle = '#d94b34';
    g.beginPath(); g.moveTo(-3, -80); g.lineTo(3, -80); g.lineTo(4, -56); g.lineTo(0, -49); g.lineTo(-4, -56); g.closePath(); g.fill();
    g.strokeStyle = '#1d2a47'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(-12, -87); g.lineTo(-3, -58); g.stroke();
    g.beginPath(); g.moveTo(12, -87); g.lineTo(3, -58); g.stroke();
    g.fillStyle = '#1a2540'; g.beginPath(); g.arc(0, -40, 2.2, 0, 6.3); g.fill(); g.beginPath(); g.arc(0, -24, 2.2, 0, 6.3); g.fill();
    var sip = Math.sin(t * 0.9 + c.phase) > 0.86 ? -10 : 0;
    drawArm(g, -24, -76, -30, -44 + sip, '#27395c', 13, skin);
    g.fillStyle = '#f7f3ec'; g.beginPath(); roundRectPath(g, -40, -60 + sip, 15, 20, 3); g.fill();
    g.fillStyle = '#9a6a44'; g.beginPath(); roundRectPath(g, -40, -54 + sip, 15, 8, 1); g.fill();
    g.fillStyle = '#e8e2d8'; g.beginPath(); roundRectPath(g, -41, -63 + sip, 17, 4, 2); g.fill();
    drawArm(g, 24, -76, 26, -26, '#27395c', 13, skin);
    var hy = -116;
    drawHead(g, 0, hy, 24, skin);
    g.fillStyle = '#241b19';
    g.beginPath(); g.moveTo(-23, hy - 4); g.quadraticCurveTo(-24, hy - 26, 0, hy - 26); g.quadraticCurveTo(24, hy - 26, 23, hy - 4); g.quadraticCurveTo(14, hy - 14, 2, hy - 12); g.quadraticCurveTo(-8, hy - 10, -23, hy - 4); g.closePath(); g.fill();
    g.strokeStyle = '#151515'; g.lineWidth = 1.8;
    roundRectPath(g, -16, hy - 5, 14, 11, 3); g.stroke();
    roundRectPath(g, 2, hy - 5, 14, 11, 3); g.stroke();
    g.beginPath(); g.moveTo(-2, hy); g.lineTo(2, hy); g.stroke();
    g.fillStyle = 'rgba(180,220,255,.16)';
    roundRectPath(g, -16, hy - 5, 14, 11, 3); g.fill();
    roundRectPath(g, 2, hy - 5, 14, 11, 3); g.fill();
    drawFace(g, 0, hy + 2, 24, mood, blink, { sleepy: mood === 'idle' });
  }

  // ---------- 할머니 ----------
  function drawGrandma(g, t, mood, blink, c) {
    var skin = '#f4cfb2';
    g.save(); g.scale(0.94, 0.94);
    drawTorso(g, '#b47bab', '#7d5078', 30, -86, 8);
    g.fillStyle = '#f6e8d2';
    g.beginPath(); g.moveTo(-10, -86); g.lineTo(0, -64); g.lineTo(10, -86); g.closePath(); g.fill();
    g.fillStyle = '#e2788f';
    var fl = [[-12, -44], [8, -36], [14, -58], [-16, -66], [0, -52]];
    for (var i = 0; i < fl.length; i++) { g.beginPath(); g.arc(fl[i][0], fl[i][1], 2.4, 0, 6.3); g.fill(); }
    g.fillStyle = '#d75b5b'; g.beginPath(); roundRectPath(g, -17, -90, 34, 10, 5); g.fill();
    g.strokeStyle = 'rgba(255,220,200,.5)'; g.lineWidth = 1.5;
    for (var x = -12; x <= 12; x += 8) { g.beginPath(); g.moveTo(x, -89); g.lineTo(x, -81); g.stroke(); }
    drawArm(g, -24, -74, -27, -42, '#b47bab', 13, skin);
    g.strokeStyle = '#6b4326'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-27, -40); g.quadraticCurveTo(-34, -30, -32, -24); g.stroke();
    g.fillStyle = '#7a4a2a'; g.beginPath(); roundRectPath(g, -42, -26, 20, 16, 4); g.fill();
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(-32, -20, 2.2, 0, 6.3); g.fill();
    drawArm(g, 24, -74, 25, -34, '#b47bab', 13, skin);
    var hy = -112;
    drawHead(g, 0, hy, 24, skin);
    g.fillStyle = '#dfe2ea'; g.beginPath(); g.ellipse(0, hy - 26, 12, 11, 0, 0, 6.3); g.fill();
    g.strokeStyle = '#d94b34'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-10, hy - 26); g.lineTo(10, hy - 30); g.stroke();
    g.fillStyle = '#dfe2ea';
    g.beginPath(); g.moveTo(-24, hy - 2); g.quadraticCurveTo(-25, hy - 26, 0, hy - 25); g.quadraticCurveTo(25, hy - 26, 24, hy - 2); g.quadraticCurveTo(12, hy - 12, 0, hy - 12); g.quadraticCurveTo(-12, hy - 12, -24, hy - 2); g.fill();
    g.strokeStyle = '#c9962e'; g.lineWidth = 1.8;
    g.beginPath(); g.arc(-9, hy + 1, 7.5, 0, 6.3); g.stroke();
    g.beginPath(); g.arc(9, hy + 1, 7.5, 0, 6.3); g.stroke();
    g.beginPath(); g.moveTo(-1.5, hy + 1); g.lineTo(1.5, hy + 1); g.stroke();
    drawFace(g, 0, hy + 2, 24, mood, blink);
    g.restore();
  }

  // ---------- 커플 ----------
  function coupleA(g, t, mood, blink, c) {
    var skin = '#f8d3b7';
    g.fillStyle = '#6b3b26';
    g.beginPath(); roundRectPath(g, -25, -128, 50, 62, 18); g.fill();
    drawTorso(g, '#d8476b', '#9c2b4b', 26, -84, 6);
    g.fillStyle = '#f5e7d8'; g.beginPath(); g.moveTo(-8, -84); g.lineTo(0, -62); g.lineTo(8, -84); g.closePath(); g.fill();
    drawArm(g, -20, -72, -24, -34, '#c23b5d', 11, skin);
    drawArm(g, 20, -72, 24, -44, '#c23b5d', 11, skin);
    var hy = -110;
    drawHead(g, 0, hy, 22, skin);
    g.fillStyle = '#7a4630';
    g.beginPath(); g.moveTo(-22, hy - 6); g.quadraticCurveTo(-10, hy - 22, 0, hy - 12); g.quadraticCurveTo(10, hy - 22, 22, hy - 6); g.quadraticCurveTo(0, hy - 18, -22, hy - 6); g.fill();
    g.fillStyle = '#f1e2c2';
    g.beginPath(); g.ellipse(-2, hy - 17, 22, 10, -0.18, 0, 6.3); g.fill();
    g.fillStyle = '#d9c8a2'; g.beginPath(); g.arc(-2, hy - 27, 3, 0, 6.3); g.fill();
    drawFace(g, 0, hy + 2, 22, mood, blink);
  }
  function coupleB(g, t, mood, blink, c) {
    var skin = '#f2cba8';
    drawTorso(g, '#33507a', '#1f3352', 28, -92, 6);
    g.fillStyle = '#e9e2d2'; g.beginPath(); g.ellipse(0, -88, 22, 10, 0, 0, 6.3); g.fill();
    g.fillStyle = '#cbbfa8';
    for (var x = -16; x <= 16; x += 6) { g.beginPath(); g.arc(x, -86 + Math.abs(x) * 0.15, 3.4, 0, 6.3); g.fill(); }
    g.strokeStyle = '#b9c6d8'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -78); g.lineTo(0, 2); g.stroke();
    drawArm(g, -22, -78, -24, -38, '#2a4368', 12, skin);
    drawArm(g, 22, -78, 24, -46, '#2a4368', 12, skin);
    var hy = -114;
    drawHead(g, 0, hy, 23, skin);
    g.fillStyle = '#f0c14b';
    g.beginPath(); g.ellipse(0, hy - 13, 23, 12, 0, Math.PI, 0); g.closePath(); g.fill();
    g.fillStyle = '#d9a52e'; g.beginPath(); roundRectPath(g, -23, hy - 17, 46, 6, 3); g.fill();
    drawFace(g, 0, hy + 2, 23, mood, blink);
  }
  function drawCouple(g, t, mood, blink, c) {
    g.save(); g.translate(-19, 2); g.scale(0.9, 0.9); coupleA(g, t, mood, blink, c); g.restore();
    g.save(); g.translate(19, 0); g.scale(0.95, 0.95); coupleB(g, t, mood, blink, c); g.restore();
  }

  // ---------- 미식가 유튜버 ----------
  function drawYoutuber(g, t, mood, blink, c) {
    c = c || { phase: 0 };
    var skin = '#f6d0ad';
    g.fillStyle = '#55702f';
    g.beginPath(); g.ellipse(0, -84, 30, 16, 0, 0, 6.3); g.fill();
    drawTorso(g, '#6e8f45', '#46602a', 30, -86, 8);
    g.strokeStyle = '#f2ead6'; g.lineWidth = 2.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-7, -78); g.lineTo(-8, -50); g.stroke();
    g.beginPath(); g.moveTo(7, -78); g.lineTo(8, -52); g.stroke();
    drawArm(g, 24, -74, 32, -42, '#5f7d3a', 13, skin);
    g.fillStyle = skin; g.beginPath(); roundRectPath(g, 28, -56, 7, 12, 3); g.fill();
    drawArm(g, -24, -74, -36, -96, '#5f7d3a', 13, skin);
    var wave = Math.sin(t * 2 + c.phase) * 2;
    g.strokeStyle = '#20242b'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-36, -96); g.lineTo(-56, -128 + wave); g.stroke();
    g.save(); g.globalCompositeOperation = 'lighter';
    var rl = g.createRadialGradient(-58, -140 + wave, 2, -58, -140 + wave, 26);
    rl.addColorStop(0, 'rgba(255,250,235,.5)'); rl.addColorStop(1, 'rgba(255,250,235,0)');
    g.fillStyle = rl; g.beginPath(); g.arc(-58, -140 + wave, 26, 0, 6.3); g.fill();
    g.restore();
    g.strokeStyle = 'rgba(255,250,235,.95)'; g.lineWidth = 3;
    g.beginPath(); g.arc(-58, -140 + wave, 13, 0, 6.3); g.stroke();
    g.fillStyle = '#15181d'; g.beginPath(); roundRectPath(g, -67, -144 + wave, 18, 30, 4); g.fill();
    g.fillStyle = '#2f5d7a'; g.beginPath(); roundRectPath(g, -65, -141 + wave, 14, 24, 2); g.fill();
    if (Math.sin(t * 6) > 0) { g.fillStyle = '#ff3b30'; g.beginPath(); g.arc(-61, -136 + wave, 2.4, 0, 6.3); g.fill(); }
    var hy = -116;
    drawHead(g, 0, hy, 24, skin);
    g.strokeStyle = '#20242b'; g.lineWidth = 4;
    g.beginPath(); g.arc(0, hy - 4, 26, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    g.fillStyle = '#e0553c';
    g.beginPath(); roundRectPath(g, -30, hy - 6, 8, 16, 4); g.fill();
    g.beginPath(); roundRectPath(g, 22, hy - 6, 8, 16, 4); g.fill();
    g.fillStyle = '#3a2b3f';
    g.beginPath(); g.moveTo(-22, hy - 6); g.lineTo(-16, hy - 22); g.lineTo(-8, hy - 12); g.lineTo(-2, hy - 25); g.lineTo(5, hy - 12); g.lineTo(13, hy - 22); g.lineTo(22, hy - 6); g.quadraticCurveTo(0, hy - 14, -22, hy - 6); g.fill();
    g.strokeStyle = '#f2c14e'; g.lineWidth = 2;
    g.beginPath(); g.arc(-9, hy + 1, 7, 0, 6.3); g.stroke();
    g.beginPath(); g.arc(9, hy + 1, 7, 0, 6.3); g.stroke();
    g.beginPath(); g.moveTo(-2, hy + 1); g.lineTo(2, hy + 1); g.stroke();
    drawFace(g, 0, hy + 2, 24, mood === 'idle' ? 'smile' : mood, blink, { excited: true });
  }

  // 손님 한 명 — (x, y)는 발밑 기준점(게임의 by=436 자리). mood: idle|smile|happy|worried|angry|sleepy
  function drawCustomer(g, x, y, type, o) {
    o = o || {};
    var t = o.t || 0, phase = o.phase || 0, sc = o.scale || 1;
    var mood = o.mood || 'idle';
    var blink = o.blink != null ? !!o.blink : (((t + phase * 3.1) % 3.6) < 0.12);
    var faceMood = mood === 'sleepy' ? 'idle' : mood;
    var bob = o.bob == null ? Math.sin(t * 2.3 + phase) * 1.4 : o.bob;
    var cc = { phase: phase };
    g.save();
    g.translate(x, y - bob);
    if (o.lean) g.rotate(o.lean);
    g.scale(sc, sc);
    if (faceMood === 'happy') {
      g.save();
      g.globalCompositeOperation = 'lighter';
      var gl = g.createRadialGradient(0, -80, 10, 0, -80, 110);
      gl.addColorStop(0, 'rgba(255,205,110,.28)'); gl.addColorStop(1, 'rgba(255,205,110,0)');
      g.fillStyle = gl; g.beginPath(); g.arc(0, -80, 110, 0, 6.2832); g.fill();
      g.restore();
    }
    if (type === 'student') drawStudent(g, t, faceMood, blink, cc);
    else if (type === 'office') drawOffice(g, t, faceMood, blink, cc);
    else if (type === 'grandma') drawGrandma(g, t, faceMood, blink, cc);
    else if (type === 'couple') drawCouple(g, t, faceMood, blink, cc);
    else if (type === 'youtuber') drawYoutuber(g, t, faceMood, blink, cc);

    // 감정 표식 — 게임 drawCustomer 의 worried 눈물방울 · angry 화남 표식
    if (faceMood === 'worried') {
      g.save();
      g.fillStyle = 'rgba(140,205,255,.92)';
      var dx = 26, dy = -122 + Math.sin(t * 5 + phase) * 2;
      g.beginPath();
      g.moveTo(dx, dy - 6); g.quadraticCurveTo(dx + 5, dy + 2, dx, dy + 6); g.quadraticCurveTo(dx - 5, dy + 2, dx, dy - 6);
      g.fill();
      g.restore();
    }
    if (faceMood === 'angry') {
      g.save();
      g.strokeStyle = '#ff4a3a'; g.lineWidth = 3; g.lineCap = 'round';
      var ax = 24, ay = -136;
      for (var k = 0; k < 4; k++) {
        var a = k * Math.PI / 2 + 0.6;
        g.beginPath(); g.moveTo(ax + Math.cos(a) * 5, ay + Math.sin(a) * 5); g.lineTo(ax + Math.cos(a) * 10, ay + Math.sin(a) * 10); g.stroke();
      }
      g.restore();
    }
    g.restore();
  }

  // 주문 말풍선 — (x, y)는 말풍선 카드의 윗변 중앙. 게임 drawBubble 그대로
  // o: { scale, topping, qty, got, patience(0..1), happy, t }
  function drawOrderBubble(g, x, y, o) {
    o = o || {};
    var t = o.t || 0, bw = 74, bh = 48;
    var sc = o.scale || 1;
    g.save();
    g.translate(x, y + bh); g.scale(sc, sc); g.translate(-x, -(y + bh));
    g.fillStyle = 'rgba(0,0,0,.35)';
    roundRectPath(g, x - bw / 2 + 2, y + 3, bw, bh, 12); g.fill();
    g.fillStyle = '#fff8ea';
    g.beginPath(); g.moveTo(x - 8, y + bh - 1); g.lineTo(x + 1, y + bh + 10); g.lineTo(x + 8, y + bh - 1); g.closePath(); g.fill();
    g.strokeStyle = '#5f3319'; g.lineWidth = 2; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(x - 8, y + bh); g.lineTo(x + 1, y + bh + 10); g.lineTo(x + 8, y + bh); g.stroke();
    g.fillStyle = '#fff8ea';
    roundRectPath(g, x - bw / 2, y, bw, bh, 12); g.fill();
    g.strokeStyle = o.happy ? '#c9546e' : '#5f3319'; g.lineWidth = 2;
    roundRectPath(g, x - bw / 2, y, bw, bh, 12); g.stroke();
    g.fillStyle = '#fff8ea'; g.fillRect(x - 7, y + bh - 2.2, 14, 4.2);
    if (o.happy) {
      g.save(); g.translate(x, y + 20); g.fillStyle = '#ff5a7a';
      drawHeartPath(g, 8.5); g.fill(); g.restore();  // 원본 게임은 translate 전에 경로를 만들어 하트가 (0,0)에 찍히던 버그 — 순서만 바로잡음
      g.fillStyle = '#5a3418'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('감사!', x, y + 36);
      g.restore();
      return;
    }
    var tp = TOPPINGS[o.topping] || TOPPINGS.redbean;
    g.fillStyle = tp.color; roundRectPath(g, x - bw / 2 + 7, y + 7, 11, 11, 3.5); g.fill();
    g.strokeStyle = 'rgba(60,30,10,.55)'; g.lineWidth = 1;
    roundRectPath(g, x - bw / 2 + 7, y + 7, 11, 11, 3.5); g.stroke();
    g.fillStyle = '#45260f'; g.font = '800 11px ' + FONT; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(tp.name, x - bw / 2 + 22, y + 13.5);
    g.textAlign = 'right'; g.font = '900 14px ' + FONT; g.fillStyle = '#3a2110';
    var qty = o.qty == null ? 2 : o.qty, got = o.got || 0;
    g.fillText(got > 0 ? (got + '/' + qty) : ('×' + qty), x + bw / 2 - 7, y + 13);
    var pr = clamp(o.patience == null ? 0.7 : o.patience, 0, 1);
    var bxw = bw - 16;
    g.fillStyle = '#e6d4b8'; roundRectPath(g, x - bw / 2 + 8, y + 31, bxw, 7.5, 3.7); g.fill();
    var col = pr > 0.55 ? '#62c95c' : pr > 0.3 ? '#f2b233' : '#ec4b3b';
    g.fillStyle = col;
    roundRectPath(g, x - bw / 2 + 8, y + 31, Math.max(4, bxw * pr), 7.5, 3.7); g.fill();
    if (pr < 0.3) {
      g.fillStyle = 'rgba(255,80,60,' + (0.22 + 0.25 * Math.sin(t * 12)).toFixed(2) + ')';
      roundRectPath(g, x - bw / 2 + 6, y + 29, bw - 12, 11.5, 5); g.fill();
    }
    g.restore();
  }

  // ============================================================================
  //  소품 — 주전자 · 종이봉투 · 홍등 · 네온 간판 · 토핑 통 · 불꽃
  // ============================================================================

  // 반죽/황금 주전자 — 게임 drawKettle 그대로. (x, y)는 주전자 중심.
  // o: { gold, t, tilt(rad), lift(px), scale, label, pourTo:{x,y}, pourSn(0..1) }
  function drawKettle(g, x, y, o) {
    o = o || {};
    var gold = !!o.gold;
    var t = o.t || 0;
    var tilt = o.tilt || 0;
    var lift = o.lift || 0;
    var sc = o.scale || 1;
    g.save();
    g.translate(x, y);
    g.scale(sc, sc);
    g.translate(0, -lift);
    if (tilt) g.rotate(tilt);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(4, 24 + lift, 28, 7, 0, 0, 6.3); g.fill();
    g.strokeStyle = '#2a1a12'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.arc(0, -18, 17, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    var m1 = gold ? '#ffd76a' : '#cfd3dd', m2 = gold ? '#a86a12' : '#5f6776', m3 = gold ? '#fff0b0' : '#e9edf5';
    g.fillStyle = m2;
    g.beginPath(); g.moveTo(-18, -8); g.lineTo(-40, -18); g.lineTo(-38, -8); g.lineTo(-18, 4); g.closePath(); g.fill();
    g.fillStyle = m1;
    g.beginPath(); g.moveTo(-18, -9); g.lineTo(-39, -18); g.lineTo(-38, -13); g.lineTo(-18, -2); g.closePath(); g.fill();
    var bg = g.createLinearGradient(-24, -14, 22, 20);
    bg.addColorStop(0, m3); bg.addColorStop(0.45, m1); bg.addColorStop(1, m2);
    g.fillStyle = bg;
    roundRectPath(g, -23, -16, 46, 38, 13); g.fill();
    g.strokeStyle = 'rgba(30,18,8,.5)'; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-10, -6, 4, 10, -0.3, 0, 6.3); g.fill();
    g.fillStyle = m2; roundRectPath(g, -13, -22, 26, 8, 4); g.fill();
    g.fillStyle = m3; g.beginPath(); g.arc(0, -24, 4.2, 0, 6.3); g.fill();
    if (gold) {
      // 황금 주전자 반짝임
      var sp = 0.5 + 0.5 * Math.sin(t * 5);
      g.save(); g.globalCompositeOperation = 'lighter';
      var sg = g.createRadialGradient(0, 2, 2, 0, 2, 40);
      sg.addColorStop(0, 'rgba(255,225,130,' + (0.22 + 0.16 * sp).toFixed(3) + ')');
      sg.addColorStop(1, 'rgba(255,200,80,0)');
      g.fillStyle = sg; g.beginPath(); g.arc(0, 2, 40, 0, 6.3); g.fill();
      g.restore();
    }
    g.restore();

    if (o.pourTo) {
      var sn = o.pourSn == null ? 1 : o.pourSn;
      if (sn > 0.01) {
        var spoutX = x - 34 * sc, spoutY = y - lift - 16 - tilt * 20;
        var tx = o.pourTo.x, ty = o.pourTo.y;
        g.save();
        g.strokeStyle = '#f7e6ba'; g.lineWidth = 7 * sn; g.lineCap = 'round';
        g.shadowColor = 'rgba(255,235,180,.6)'; g.shadowBlur = 6;
        g.beginPath(); g.moveTo(spoutX, spoutY);
        g.quadraticCurveTo((spoutX + tx) / 2 - 10, (spoutY + ty) / 2 - 18, tx, ty);
        g.stroke();
        g.restore();
      }
    }
    if (o.label !== false) {
      g.fillStyle = 'rgba(255,225,175,.66)'; g.font = '800 ' + (8.5 * sc) + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(gold ? '황금 주전자' : '반죽 주전자', x, y + 32 * sc);
    }
  }

  // 종이봉투 — 게임 drawBag 그대로. (x, y)는 봉투 중심, sc 배율
  // item: { quality:'perfect'|'good'|'burnt'|'soggy', hasTopping, topping }
  function drawBag(g, x, y, sc, item) {
    item = item || {};
    sc = sc || 1;
    g.save();
    g.translate(x, y); g.scale(sc, sc);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 21, 24, 6, 0, 0, 6.3); g.fill();
    var bg = g.createLinearGradient(-22, 0, 22, 0);
    bg.addColorStop(0, '#e9d7b6'); bg.addColorStop(0.5, '#fff3dd'); bg.addColorStop(1, '#e2cda9');
    g.fillStyle = bg;
    g.beginPath();
    g.moveTo(-20, -18); g.lineTo(20, -18); g.lineTo(23, 18); g.quadraticCurveTo(0, 23, -23, 18); g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(120,80,40,.55)'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = '#fff3dd';
    g.beginPath(); g.moveTo(-20, -18); g.lineTo(-16, -24); g.lineTo(-10, -18); g.lineTo(-4, -24); g.lineTo(2, -18); g.lineTo(8, -24); g.lineTo(14, -18); g.lineTo(20, -24); g.lineTo(20, -18); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(120,80,40,.55)'; g.lineWidth = 1.2; g.stroke();
    var gold = item.quality === 'perfect' ? '#ffd15a' : item.quality === 'burnt' ? '#3a2c22' : '#e9a840';
    g.fillStyle = gold;
    g.beginPath(); g.moveTo(-6, -18); g.lineTo(6, -18); g.lineTo(8, -30); g.lineTo(0, -25); g.lineTo(-8, -30); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(110,60,20,.6)'; g.lineWidth = 1.2; g.stroke();
    if (item.hasTopping && item.topping && TOPPINGS[item.topping]) {
      var tp = TOPPINGS[item.topping];
      g.fillStyle = tp.color; g.beginPath(); g.arc(0, 4, 9, 0, 6.3); g.fill();
      g.strokeStyle = '#fff3dd'; g.lineWidth = 2; g.stroke();
      g.fillStyle = tp.light; g.beginPath(); g.arc(-3, 1, 2.6, 0, 6.3); g.fill();
    } else {
      g.fillStyle = '#8a8a8a'; g.beginPath(); g.arc(0, 4, 9, 0, 6.3); g.fill();
      g.fillStyle = '#fff'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('?', 0, 4.5);
    }
    if (item.quality === 'perfect') {
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,220,110,.35)';
      g.beginPath(); g.arc(0, 0, 28, 0, 6.3); g.fill(); g.restore();
    }
    g.restore();
  }

  // 홍등 — WinterAlley.drawLantern 과 동일 코드 (단독 사용 가능하게 내장). (x, y)는 줄 매단 지점.
  function drawLantern(ctx, x, y, ch, phase, t, scale) {
    var sc = scale || 1;
    var ang = Math.sin(t * 1.25 + phase) * 0.14 + Math.sin(t * 2.7 + phase) * 0.03;
    ctx.save();
    ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(ang);
    ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 12); ctx.stroke();
    // 붉은 빛 번짐
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    var gg = ctx.createRadialGradient(0, 30, 2, 0, 30, 52);
    gg.addColorStop(0, 'rgba(255,110,60,.42)'); gg.addColorStop(1, 'rgba(255,80,40,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 30, 52, 0, 6.2832); ctx.fill();
    ctx.restore();
    // 마개
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(-8, 13, 16, 5); ctx.fillRect(-7, 45.5, 14, 4);
    // 몸통
    var bg = ctx.createLinearGradient(-13, 0, 13, 0);
    bg.addColorStop(0, '#a81f1a'); bg.addColorStop(0.45, '#ff5a3c'); bg.addColorStop(1, '#b6251c');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, 30, 13, 16, 0, 0, 6.2832); ctx.fill();
    // 골받침
    ctx.strokeStyle = 'rgba(255,200,120,.42)'; ctx.lineWidth = 1;
    for (var k = -1; k <= 1; k++) {
      ctx.beginPath(); ctx.ellipse(0, 30, 5 + Math.abs(k) * 4.5, 16, 0, 0, 6.2832); ctx.stroke();
    }
    // 글자
    ctx.fillStyle = '#ffe9a8'; ctx.font = '900 13px ' + FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 30.5);
    // 술
    ctx.strokeStyle = '#ffcf5a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 49.5); ctx.lineTo(0, 61); ctx.stroke();
    ctx.restore();
  }

  // 노점 네온 간판 — #001 상점 업그레이드 '노점 네온 간판'을 스프라이트로 구현한 코드 드로잉.
  // (x, y)는 간판 중심. o: { text, on, t, scale, color, color2 }
  function drawNeonSign(g, x, y, o) {
    o = o || {};
    var t = o.t || 0, sc = o.scale || 1;
    var text = o.text || '붕어빵';
    var col = o.color || '#ff4fd8';
    var col2 = o.color2 || '#4fe8ff';
    var on = o.on !== false;
    var w = 158, h = 56;
    // 켜져 있을 때 미세한 전류 떨림 + 가끔 한 번씩 깜빡
    var flick = 0;
    if (on) {
      flick = 0.86 + 0.14 * Math.sin(t * 7.5) + 0.05 * Math.sin(t * 23.0);
      var bl = (t * 0.9 + 0.3) % 3.1;
      if (bl < 0.09) flick *= 0.45;
    }
    g.save();
    g.translate(x, y); g.scale(sc, sc);
    // 줄 걸이
    g.strokeStyle = '#1a1c2e'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-w * 0.36, -h / 2); g.lineTo(-w * 0.36, -h / 2 - 20); g.stroke();
    g.beginPath(); g.moveTo(w * 0.36, -h / 2); g.lineTo(w * 0.36, -h / 2 - 20); g.stroke();
    // 간판 판넬
    g.fillStyle = 'rgba(0,0,0,.35)'; roundRectPath(g, -w / 2 + 3, -h / 2 + 4, w, h, 13); g.fill();
    var bg = g.createLinearGradient(0, -h / 2, 0, h / 2);
    bg.addColorStop(0, '#1b1836'); bg.addColorStop(1, '#0d0c1e');
    g.fillStyle = bg; roundRectPath(g, -w / 2, -h / 2, w, h, 13); g.fill();
    g.strokeStyle = on ? 'rgba(120,90,190,.9)' : 'rgba(70,62,96,.9)'; g.lineWidth = 2;
    roundRectPath(g, -w / 2, -h / 2, w, h, 13); g.stroke();
    // 외곽 네온 테두리 (분홍)
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.shadowColor = col; g.shadowBlur = 12 * flick; g.strokeStyle = 'rgba(255,90,220,' + (0.25 + 0.75 * flick).toFixed(3) + ')';
    g.lineWidth = 2.4; roundRectPath(g, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, 9); g.stroke();
    g.restore();
    // 작은 물고기 네온 (왼쪽)
    g.save();
    g.translate(-w / 2 + 25, 0); g.scale(0.26, 0.26);
    g.globalCompositeOperation = 'lighter';
    g.shadowColor = col2; g.shadowBlur = 42 * flick;
    g.strokeStyle = 'rgba(140,248,255,' + (0.35 + 0.65 * flick).toFixed(3) + ')'; g.lineWidth = 9;
    fishPath(g, 0, 0, 46, 26); g.stroke();
    g.fillStyle = 'rgba(190,252,255,' + (0.3 + 0.6 * flick).toFixed(3) + ')';
    g.beginPath(); g.arc(-30, -3, 5.5, 0, 6.3); g.fill();
    g.restore();
    // 글자 네온
    g.save();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 30px ' + FONT;
    var tx = 20;
    if (on && flick > 0.05) {
      g.globalCompositeOperation = 'lighter';
      g.shadowColor = col; g.shadowBlur = 22 * flick;
      g.strokeStyle = 'rgba(255,130,235,' + (0.55 * flick).toFixed(3) + ')'; g.lineWidth = 6;
      g.strokeText(text, tx, 1);
      g.shadowColor = '#fff3ff'; g.shadowBlur = 10 * flick;
      g.strokeStyle = 'rgba(255,225,255,' + (0.85 * flick).toFixed(3) + ')'; g.lineWidth = 2.6;
      g.strokeText(text, tx, 1);
    }
    g.globalCompositeOperation = 'source-over';
    g.shadowBlur = 0;
    g.fillStyle = on ? 'rgba(255,225,255,' + (0.35 + 0.55 * flick).toFixed(3) + ')' : 'rgba(90,80,110,.55)';
    g.fillText(text, tx, 1);
    g.restore();
    // 하단 시안 네온 언더라인
    g.save();
    g.globalCompositeOperation = 'lighter';
    g.strokeStyle = on ? 'rgba(110,240,255,' + (0.3 + 0.7 * flick).toFixed(3) + ')' : 'rgba(60,110,120,.4)';
    g.shadowColor = col2; g.shadowBlur = 10 * flick; g.lineWidth = 2.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-w / 2 + 48, h / 2 - 7); g.lineTo(w / 2 - 14, h / 2 - 7); g.stroke();
    g.restore();
    g.restore();
  }

  // 토핑 통 4종 (팥·슈크림·피자치즈·고구마) — 게임 drawBins 그대로. (x, y)는 첫 통 좌상단.
  // o: { selected:'redbean'.., unlocked:{custard:true,...}, t, pulse, scale }
  function drawToppingBins(g, x, y, o) {
    o = o || {};
    var t = o.t || 0;
    var bw = 89, gap = 6, h = 70;
    var sc = o.scale || 1;
    g.save();
    g.translate(x, y); g.scale(sc, sc);
    for (var i = 0; i < 4; i++) {
      var id = TOP_ORDER[i], tp = TOPPINGS[id];
      var bx = i * (bw + gap);
      var unlocked = !tp.unlock || !o.unlocked || !!o.unlocked[id];
      var sel = unlocked && o.selected === id;
      var yo = sel ? -4 + Math.sin(t * 5) * 1.1 - (o.pulse ? o.pulse * 14 : 0) : 0;
      g.save();
      g.translate(0, yo);
      g.fillStyle = 'rgba(0,0,0,.4)'; roundRectPath(g, bx + 2, 5, bw, h, 14); g.fill();
      var cg = g.createLinearGradient(0, 0, 0, h);
      if (unlocked) { cg.addColorStop(0, '#4e2f1c'); cg.addColorStop(1, '#2a180e'); }
      else { cg.addColorStop(0, '#2a211d'); cg.addColorStop(1, '#191311'); }
      g.fillStyle = cg; roundRectPath(g, bx, 0, bw, h, 14); g.fill();
      g.lineWidth = sel ? 2.8 : 1;
      g.strokeStyle = sel ? '#ffd34a' : 'rgba(255,200,140,.22)';
      if (sel) { g.shadowColor = '#ffb340'; g.shadowBlur = 12; }
      roundRectPath(g, bx, 0, bw, h, 14); g.stroke();
      g.shadowBlur = 0;
      var ix = bx + 23, iy = 36;
      if (unlocked) {
        g.fillStyle = '#e8d9c0'; g.beginPath(); g.ellipse(ix, iy + 6, 16, 5.6, 0, 0, 6.3); g.fill();
        g.fillStyle = '#8f7a5f'; g.beginPath(); g.moveTo(ix - 15, iy + 6); g.quadraticCurveTo(ix, iy + 26, ix + 15, iy + 6); g.closePath(); g.fill();
        g.fillStyle = tp.color; g.beginPath(); g.ellipse(ix, iy + 2, 14, 11, 0, Math.PI, 0); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(40,20,8,.45)'; g.lineWidth = 1.2; g.stroke();
        g.fillStyle = tp.light; g.beginPath(); g.ellipse(ix - 4, iy - 3, 5, 2.6, -0.4, 0, 6.3); g.fill();
      } else {
        g.strokeStyle = '#8a7a68'; g.lineWidth = 2.6; g.beginPath(); g.arc(ix, iy - 2, 6.5, Math.PI, 0); g.stroke();
        g.fillStyle = '#5d5044'; roundRectPath(g, ix - 9, iy - 2, 18, 13, 3.5); g.fill();
        g.fillStyle = '#2c241d'; g.beginPath(); g.arc(ix, iy + 4, 2.2, 0, 6.3); g.fill();
      }
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillStyle = unlocked ? '#ffe7c2' : '#867565';
      g.font = '800 ' + (tp.name.length >= 4 ? 10.5 : 12) + 'px ' + FONT;
      g.fillText(tp.name, bx + 42, 25);
      g.font = '700 9.5px ' + FONT;
      g.fillStyle = unlocked ? '#ffcf85' : '#6b5c4d';
      g.fillText(unlocked ? fmtKR(tp.price) + '원' : '상점 해금', bx + 42, 45);
      if (sel) {
        g.fillStyle = '#ffd34a'; roundRectPath(g, bx + bw - 33, -7, 28, 14, 7); g.fill();
        g.fillStyle = '#5a2c08'; g.font = '900 8.5px ' + FONT; g.textAlign = 'center';
        g.fillText('선택', bx + bw - 19, 0.5);
      }
      g.restore();
    }
    g.restore();
  }

  // 불꽃 (콤보/FEVER 배지) — 게임 drawFlame 그대로
  function drawFlame(g, x, y, s, fever) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = fever ? '#ffdf4a' : '#ff9a3c';
    g.beginPath();
    g.moveTo(0, -9);
    g.bezierCurveTo(5, -4, 7, 0, 5, 4);
    g.bezierCurveTo(3, 8, -3, 8, -5, 4);
    g.bezierCurveTo(-7, 0, -4, -3, -2.5, -4.5);
    g.bezierCurveTo(-2.5, -1.5, -1, -2, 0, -9);
    g.closePath(); g.fill();
    g.fillStyle = fever ? '#fff9d0' : '#ffd66b';
    g.beginPath(); g.ellipse(0, 2.5, 2.6, 4, 0, 0, 6.3); g.fill();
    g.restore();
  }

  global.BungeoppangSprites = {
    version: '1.0',
    FONT: FONT,
    // 메타
    TOP_ORDER: TOP_ORDER,
    TOPPINGS: TOPPINGS,
    CUSTOMERS: CUSTOMERS,
    MOODS: MOODS,
    STAGES: STAGES,
    PROPS: PROPS,
    // 붕어빵
    fishPath: fishPath,
    fishColor: fishColor,
    drawFishBody: drawFishBody,
    drawFish: drawFish,
    drawGauge: drawGauge,
    drawMoldCavity: drawMoldCavity,
    zones: zones,
    // 손님
    drawCustomer: drawCustomer,
    drawFace: drawFace,
    drawTorso: drawTorso,
    drawArm: drawArm,
    drawHead: drawHead,
    drawStudent: drawStudent,
    drawOffice: drawOffice,
    drawGrandma: drawGrandma,
    drawCouple: drawCouple,
    coupleA: coupleA,
    coupleB: coupleB,
    drawYoutuber: drawYoutuber,
    drawOrderBubble: drawOrderBubble,
    // 소품
    drawKettle: drawKettle,
    drawBag: drawBag,
    drawLantern: drawLantern,
    drawNeonSign: drawNeonSign,
    drawToppingBins: drawToppingBins,
    drawFlame: drawFlame,
    // 유틸
    shade: shade,
    mixHex: mixHex
  };
})(typeof window !== 'undefined' ? window : this);

  var UltraFX = global.UltraFX;
  var WinterAlley = global.WinterAlley;
  var Sprites = global.BungeoppangSprites;

  // =====================================================================
  //  proto (v0 머지 프로토타입) — games/001-bungeoppang-merge.html SVG 빌더 원문
  // =====================================================================
  var PROTO = (function () {
function fishG(body, dark, extra=''){
  return `
  <ellipse cx="50" cy="82" rx="33" ry="5" fill="rgba(70,35,10,.22)"/>
  <path d="M82 50 L69 36 L71 50 L69 64 Z" fill="${dark}" stroke="#5a3218" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M14 50 C15 31 34 24 52 32 C58 29 62 28 68 28 L66 50 L68 72 C62 72 58 71 52 68 C34 76 15 69 14 50 Z" fill="${body}" stroke="#5a3218" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M40 34 Q48 25 58 30" fill="none" stroke="#5a3218" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="30" cy="44" r="3.7" fill="#3a1e0e"/>
  <circle cx="31.3" cy="42.7" r="1.2" fill="#fff"/>
  <path d="M42 38 Q48 50 42 62" fill="none" stroke="#5a3218" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>
  <path d="M52 42 q5 4 0 8 M60 40 q5 4 0 8" fill="none" stroke="#5a3218" stroke-width="2" opacity=".4" stroke-linecap="round"/>
  ${extra}`;
}
const star = (x,y,r,c='#fff7c9') => `<path d="M${x} ${y-r} L${x+r*.28} ${y-r*.28} L${x+r} ${y} L${x+r*.28} ${y+r*.28} L${x} ${y+r} L${x-r*.28} ${y+r*.28} L${x-r} ${y} L${x-r*.28} ${y-r*.28} Z" fill="${c}"/>`;
const ICO = {
  1: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="82" rx="30" ry="5" fill="rgba(70,35,10,.22)"/><ellipse cx="50" cy="54" rx="32" ry="28" fill="#f8e4ba" stroke="#5a3218" stroke-width="3.4"/><path d="M34 48 q10 -14 26 -6 q11 7 0 15 q-13 9 -20 -3" fill="none" stroke="#c99a57" stroke-width="3.2" stroke-linecap="round"/><circle cx="67" cy="35" r="3.2" fill="#fffaf0"/><circle cx="27" cy="70" r="2.6" fill="#fffaf0"/><circle cx="75" cy="66" r="2.2" fill="#fffaf0"/></svg>`,
  2: `<svg viewBox="0 0 100 100">${fishG('#f6d8a0','#e7bb74', star(74,22,7))}</svg>`,
  3: `<svg viewBox="0 0 100 100">${fishG('#e8a655','#cf853c', `<circle cx="58" cy="58" r="4.2" fill="#7d2e24"/><circle cx="65" cy="54" r="3.4" fill="#8f392c"/><circle cx="60" cy="66" r="3" fill="#7d2e24"/>`)}</svg>`,
  4: `<svg viewBox="0 0 100 100">${fishG('#f4c35d','#e0a53d', `<path d="M46 26 q6 -12 16 -6 q8 5 2 12 q7 1 4 8 q-6 8 -16 4 q-8 -4 -6 -18 Z" fill="#fff6dc" stroke="#5a3218" stroke-width="2.8" stroke-linejoin="round"/><circle cx="58" cy="32" r="2.2" fill="#ffd76a"/>`)}</svg>`,
  5: `<svg viewBox="0 0 100 100">${fishG('#eda33f','#d3822a', `<path d="M22 42 q8 -9 15 0 q8 9 15 0 q7 -8 14 0" fill="none" stroke="#ffd35c" stroke-width="4.2" stroke-linecap="round"/><path d="M50 58 q6 5 0 10" fill="none" stroke="#ffd35c" stroke-width="3.4" stroke-linecap="round"/>${star(74,24,8)}${star(22,24,5)}`)}</svg>`,
  6: `<svg viewBox="0 0 100 100">
        <rect x="8" y="58" width="84" height="26" rx="8" fill="#c98745" stroke="#5a3218" stroke-width="3.6"/>
        <rect x="14" y="64" width="72" height="6" rx="3" fill="#e6b073" opacity=".8"/>
        <g transform="translate(8,14) scale(.40)">${fishG('#f4c35d','#e0a53d')}</g>
        <g transform="translate(36,12) scale(.40)">${fishG('#e8a655','#cf853c')}</g>
        <g transform="translate(22,30) scale(.40)">${fishG('#f6d8a0','#e7bb74')}</g>
        ${star(82,22,7)}
      </svg>`,
  7: `<svg viewBox="0 0 100 100">
        <rect x="6" y="60" width="88" height="25" rx="8" fill="#c98745" stroke="#5a3218" stroke-width="3.6"/>
        <rect x="12" y="66" width="76" height="5" rx="2.5" fill="#e6b073" opacity=".8"/>
        <g transform="translate(4,18) scale(.38)">${fishG('#eda33f','#d3822a')}</g>
        <g transform="translate(26,14) scale(.38)">${fishG('#e8a655','#cf853c')}</g>
        <line x1="76" y1="16" x2="88" y2="58" stroke="#8a5a2e" stroke-width="4" stroke-linecap="round"/>
        <path d="M68 20 q10 -10 20 2 q-4 10 -14 8 q-8 -2 -6 -10 Z" fill="#f2b56b" stroke="#5a3218" stroke-width="2.6"/>
        <path d="M72 36 q10 -8 16 2 q-4 8 -12 6 q-6 -2 -4 -8 Z" fill="#f2b56b" stroke="#5a3218" stroke-width="2.6"/>
        <rect x="12" y="34" width="18" height="22" rx="4" fill="#fff2da" stroke="#5a3218" stroke-width="2.8"/>
        <path d="M16 30 q2 -6 5 0 M22 30 q2 -6 5 0" fill="none" stroke="#fff2da" stroke-width="2" stroke-linecap="round" opacity=".85"/>
        ${star(88,46,6)}
      </svg>`,
  8: `<svg viewBox="0 0 100 100">
        <ellipse cx="50" cy="88" rx="44" ry="7" fill="#e9c489" stroke="#5a3218" stroke-width="3.4"/>
        <g transform="translate(2,20) scale(.40)">${fishG('#f4c35d','#e0a53d')}</g>
        <g transform="translate(56,20) scale(.40)">${fishG('#f4c35d','#e0a53d')}</g>
        <g transform="translate(29,14) scale(.42)">${fishG('#eda33f','#d3822a')}</g>
        <path d="M34 14 L38 2 L46 10 L50 0 L54 10 L62 2 L66 14 Z" fill="#ffd166" stroke="#8a5a12" stroke-width="2.8" stroke-linejoin="round"/>
        ${star(16,26,7)}${star(84,24,7)}${star(84,48,4)}${star(12,50,4)}
      </svg>`
};
const AVATARS = [
  `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#ffd9b0"/><circle cx="20" cy="22" r="12" fill="#ffe2c2"/><path d="M8 18 q4 -14 24 0 q-2 -6 -12 -6 q-10 0 -12 6Z" fill="#5b3418"/><circle cx="16" cy="22" r="1.8" fill="#3a1e0e"/><circle cx="24" cy="22" r="1.8" fill="#3a1e0e"/><path d="M16 28 q4 4 8 0" fill="none" stroke="#b04a2e" stroke-width="2" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#ffc9c0"/><circle cx="20" cy="22" r="12" fill="#ffe0cd"/><path d="M7 20 q0 -14 13 -14 q13 0 13 14 q-4 -8 -13 -8 q-9 0 -13 8Z" fill="#2f1c12"/><circle cx="16" cy="22" r="1.8" fill="#2f1c12"/><circle cx="24" cy="22" r="1.8" fill="#2f1c12"/><circle cx="20" cy="27" r="2.2" fill="#d1583e"/></svg>`,
  `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#cfe6ff"/><circle cx="20" cy="22" r="12" fill="#ffe4c8"/><path d="M8 17 q3 -12 24 0 Z" fill="#3b6ea5"/><rect x="18" y="4" width="4" height="6" rx="2" fill="#ffd166"/><circle cx="16" cy="22" r="1.8" fill="#3a1e0e"/><circle cx="24" cy="22" r="1.8" fill="#3a1e0e"/><path d="M17 28 q3 3 6 0" fill="none" stroke="#a0462c" stroke-width="2" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#d7f0c9"/><circle cx="20" cy="22" r="12" fill="#f8dcc0"/><path d="M9 19 q2 -13 22 0 q-5 -5 -11 -5 q-6 0 -11 5Z" fill="#6b4423"/><circle cx="20" cy="11" r="4" fill="#6b4423"/><circle cx="16" cy="22" r="1.8" fill="#3a1e0e"/><circle cx="24" cy="22" r="1.8" fill="#3a1e0e"/><path d="M16 28 q4 4 8 0" fill="none" stroke="#a0462c" stroke-width="2" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#ffe3a8"/><circle cx="20" cy="22" r="12" fill="#ffdfc2"/><path d="M8 21 q0 -15 24 0 q-3 -7 -12 -7 q-9 0 -12 7Z" fill="#80603a"/><path d="M8 21 q-2 8 2 12 M32 21 q2 8 -2 12" fill="none" stroke="#80603a" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="22" r="1.8" fill="#3a1e0e"/><circle cx="24" cy="22" r="1.8" fill="#3a1e0e"/><path d="M17 28 q3 3 6 0" fill="none" stroke="#a0462c" stroke-width="2" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#e4d6ff"/><circle cx="20" cy="22" r="12" fill="#ffe2c6"/><path d="M8 19 q1 -14 24 0 q-2 -5 -12 -5 q-10 0 -12 5Z" fill="#3a2a4a"/><circle cx="16" cy="22" r="3.4" fill="none" stroke="#3a1e0e" stroke-width="1.6"/><circle cx="24" cy="22" r="3.4" fill="none" stroke="#3a1e0e" stroke-width="1.6"/><line x1="19.4" y1="22" x2="20.6" y2="22" stroke="#3a1e0e" stroke-width="1.6"/><path d="M17 29 q3 2 6 0" fill="none" stroke="#a0462c" stroke-width="2" stroke-linecap="round"/></svg>`
];

/* ---------- zones / seasons ---------- */
    var __svg = '';
    function $(id) {
      return {
        set innerHTML(v) { __svg = v; },
        get innerHTML() { return __svg; }
      };
    }
function renderCart(season){
  const box = $('#cartBox');
  const body = '#fff3da';
  box.innerHTML = `<svg viewBox="0 0 220 110">
    <g class="steam"><ellipse cx="157" cy="8" rx="6" ry="4" fill="#fff" opacity=".8"/></g>
    <g class="steam s2"><ellipse cx="164" cy="4" rx="5" ry="3.5" fill="#fff" opacity=".7"/></g>
    <g class="steam s3"><ellipse cx="151" cy="2" rx="4" ry="3" fill="#fff" opacity=".65"/></g>
    <rect x="148" y="16" width="14" height="22" rx="4" fill="var(--cart2)" stroke="#3a2014" stroke-width="3.5"/>
    <circle cx="60" cy="94" r="12" fill="#2c1a10" stroke="#170b05" stroke-width="4"/><circle cx="60" cy="94" r="4" fill="#d9a35b"/>
    <circle cx="162" cy="94" r="12" fill="#2c1a10" stroke="#170b05" stroke-width="4"/><circle cx="162" cy="94" r="4" fill="#d9a35b"/>
    <rect x="32" y="52" width="156" height="40" rx="8" fill="var(--cart1)" stroke="#3a2014" stroke-width="4"/>
    <rect x="42" y="60" width="70" height="24" rx="5" fill="${body}" stroke="#3a2014" stroke-width="2.5"/>
    <text x="77" y="77" text-anchor="middle" font-size="13" font-weight="900" fill="#b33a2a" font-family="'Apple SD Gothic Neo','Malgun Gothic',sans-serif">붕어빵</text>
    <circle cx="150" cy="72" r="15" fill="${body}" stroke="#3a2014" stroke-width="2.5"/>
    <g transform="translate(137,60) scale(.28)">${fishG('#f0b04a','#d4882c')}</g>
    <path d="M20 34 L200 34 L188 58 L32 58 Z" fill="var(--cart2)" stroke="#3a2014" stroke-width="4" stroke-linejoin="round"/>
    <path d="M44 36 L37 56 M76 36 L71 56 M108 36 L106 56 M140 36 L142 56 M172 36 L178 56" stroke="var(--cart1)" stroke-width="9" opacity=".92"/>
    <path d="M20 34 L200 34 L188 58 L32 58 Z" fill="none" stroke="#3a2014" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="40" cy="60" r="6" fill="var(--cart2)" stroke="#3a2014" stroke-width="2.5"/>
    <circle cx="62" cy="60" r="6" fill="var(--cart1)" stroke="#3a2014" stroke-width="2.5"/>
    <circle cx="84" cy="60" r="6" fill="var(--cart2)" stroke="#3a2014" stroke-width="2.5"/>
    <circle cx="106" cy="60" r="6" fill="var(--cart1)" stroke="#3a2014" stroke-width="2.5"/>
    <circle cx="128" cy="60" r="6" fill="var(--cart2)" stroke="#3a2014" stroke-width="2.5"/>
    <circle cx="150" cy="60" r="6" fill="var(--cart1)" stroke="#3a2014" stroke-width="2.5"/>
    <circle cx="172" cy="60" r="6" fill="var(--cart2)" stroke="#3a2014" stroke-width="2.5"/>
    <circle cx="190" cy="60" r="5" fill="var(--cart1)" stroke="#3a2014" stroke-width="2.5"/>
  </svg>`;
}
    return {
      ICO: ICO,
      AVATARS: AVATARS,
      cartSvg: function (season) { __svg = ''; renderCart(season); return __svg; }
    };
  })();

  // =====================================================================
  //  v1.0 게임 원문 함수 — games/001-bungeoppang-ultra.html
  // =====================================================================
  var V1 = (function () {
    var W = 390, H = 800;
    var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
    var TOP_ORDER = ['redbean', 'custard', 'cheese', 'sweetpotato'];
const TOPPINGS = {
  redbean:     { id: 'redbean',     name: '팥',       color: '#8a3222', color2: '#5e1f14', light: '#cf6b4e', price: 1000, unlock: null },
  custard:     { id: 'custard',     name: '슈크림',   color: '#f6c33c', color2: '#c98b12', light: '#fff0a8', price: 1500, unlock: 'custard' },
  cheese:      { id: 'cheese',      name: '피자치즈', color: '#f08a2a', color2: '#b9560f', light: '#ffd27a', price: 2000, unlock: 'cheese' },
  sweetpotato: { id: 'sweetpotato', name: '고구마',   color: '#9a57b5', color2: '#6a3284', light: '#e2b0ef', price: 2200, unlock: 'sweetpotato' }
};
    var BAG_POS = [124, 188, 252], BAG_Y = 530;
    var POUR_TIME = 0.28, FLIP_DUR = 0.22, KETTLE_DUR = 0.42, DAY_TIME = 65;
    var COIN_HUD = { x: 240, y: 28 };
    var G = null, ctx = null;
    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
    function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }
function hexToRgb(h) {
  var n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixHex(a, b, t) {
  var A = hexToRgb(a), B = hexToRgb(b);
  var r = Math.round(A[0] + (B[0] - A[0]) * t);
  var g = Math.round(A[1] + (B[1] - A[1]) * t);
  var bl = Math.round(A[2] + (B[2] - A[2]) * t);
  return 'rgb(' + r + ',' + g + ',' + bl + ')';
}

function fishColor(progress, side) {
  var p = clamp(progress, 0, 1);
  var stops = side === 1
    ? [[0, '#fae9c0'], [0.35, '#f6d896'], [0.6, '#eebc6b'], [0.78, '#e79b3c'], [0.9, '#cf7526'], [0.97, '#8f4a1c'], [1, '#2c160c']]
    : [[0, '#f0bd68'], [0.35, '#e9a94e'], [0.6, '#e0922f'], [0.78, '#d67f24'], [0.9, '#b55e1c'], [0.97, '#7a3c16'], [1, '#24110a']];
  for (var i = 1; i < stops.length; i++) {
    if (p <= stops[i][0]) {
      var a = stops[i - 1], b = stops[i];
      return mixHex(a[1], b[1], (p - a[0]) / (b[0] - a[0]));
    }
  }
  return stops[stops.length - 1][1];
}

function shade(col, amt) {
  var r, g2, b;
  if (col[0] === '#') { var A = hexToRgb(col); r = A[0]; g2 = A[1]; b = A[2]; }
  else { var m = col.match(/\d+/g); r = +m[0]; g2 = +m[1]; b = +m[2]; }
  if (amt >= 0) { r = Math.round(r + (255 - r) * amt); g2 = Math.round(g2 + (255 - g2) * amt); b = Math.round(b + (255 - b) * amt); }
  else { r = Math.round(r * (1 + amt)); g2 = Math.round(g2 * (1 + amt)); b = Math.round(b * (1 + amt)); }
  return 'rgb(' + r + ',' + g2 + ',' + b + ')';
}

function ellArc(g, cx, cy, rx, ry, f0, f1, color, lw) {
  if (f1 <= f0) return;
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round';
  g.beginPath();
  var steps = Math.max(6, Math.ceil((f1 - f0) * 44));
  for (var k = 0; k <= steps; k++) {
    var f = f0 + (f1 - f0) * k / steps;
    var a = Math.PI + f * Math.PI * 2;
    var px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry;
    if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.stroke();
}

function fishPath(g, cx, cy, rx, ry) {
  g.beginPath();
  g.moveTo(cx - rx, cy);
  g.bezierCurveTo(cx - rx, cy - ry * 1.08, cx - rx * 0.25, cy - ry * 1.18, cx + rx * 0.42, cy - ry * 0.68);
  g.lineTo(cx + rx, cy - ry * 0.95);
  g.quadraticCurveTo(cx + rx * 0.70, cy, cx + rx, cy + ry * 0.95);
  g.lineTo(cx + rx * 0.42, cy + ry * 0.68);
  g.bezierCurveTo(cx - rx * 0.25, cy + ry * 1.18, cx - rx, cy + ry * 1.08, cx - rx, cy);
  g.closePath();
}

function drawFishBody(g, cx, cy, rx, ry, color, m, t, side, cooked, burnt) {
  fishPath(g, cx, cy, rx, ry);
  var bg = g.createLinearGradient(0, cy - ry, 0, cy + ry);
  bg.addColorStop(0, shade(color, burnt ? -0.1 : 0.16));
  bg.addColorStop(0.55, color);
  bg.addColorStop(1, shade(color, -0.22));
  g.fillStyle = bg; g.fill();
  g.strokeStyle = burnt ? '#070504' : 'rgba(72,38,14,.8)';
  g.lineWidth = 1.7; g.stroke();
  g.strokeStyle = burnt ? 'rgba(60,40,30,.6)' : 'rgba(110,60,20,.45)'; g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(cx + rx * 0.42, cy - ry * 0.62); g.lineTo(cx + rx * 0.62, cy); g.lineTo(cx + rx * 0.42, cy + ry * 0.62); g.stroke();
  g.strokeStyle = burnt ? 'rgba(80,60,46,.35)' : 'rgba(120,64,20,.28)'; g.lineWidth = 1.2;
  for (var k = 0; k < 3; k++) {
    var sx = cx - rx * 0.1 + k * rx * 0.18;
    g.beginPath(); g.arc(sx, cy - ry * 0.05, ry * 0.42, -0.9, 0.9); g.stroke();
  }
  g.beginPath(); g.arc(cx - rx * 0.42, cy, ry * 0.62, -0.8, 0.8); g.stroke();
  var ex = cx - rx * 0.65, ey = cy - ry * 0.12;
  if (!burnt) {
    g.fillStyle = '#2a1408'; g.beginPath(); g.arc(ex, ey, Math.max(2, ry * 0.11), 0, 6.3); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(ex - ry * 0.035, ey - ry * 0.04, Math.max(0.8, ry * 0.04), 0, 6.3); g.fill();
  } else {
    g.strokeStyle = '#5a4a40'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(ex - 4, ey - 3); g.lineTo(ex + 4, ey + 3); g.moveTo(ex + 4, ey - 3); g.lineTo(ex - 4, ey + 3); g.stroke();
  }
  if (!burnt) {
    g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath(); g.ellipse(cx - rx * 0.12, cy - ry * 0.16, rx * 0.5, ry * 0.46, -0.12, Math.PI * 1.08, Math.PI * 1.55); g.stroke();
  }
  if (m.hasTopping && m.topping && !burnt) {
    var tp = TOPPINGS[m.topping];
    var tx = cx + rx * 0.06, ty = cy - ry * 0.04;
    var brx = rx * 0.26, bry = ry * 0.46;
    var tg = g.createRadialGradient(tx - brx * 0.3, ty - bry * 0.4, 1, tx, ty, brx * 1.4);
    tg.addColorStop(0, tp.light); tg.addColorStop(0.5, tp.color); tg.addColorStop(1, tp.color2);
    g.fillStyle = tg;
    g.beginPath(); g.ellipse(tx, ty, brx, bry, 0.1, 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(50,24,8,.5)'; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)';
    g.beginPath(); g.ellipse(tx - brx * 0.32, ty - bry * 0.34, brx * 0.28, bry * 0.16, -0.4, 0, 6.3); g.fill();
  } else if (burnt) {
    g.fillStyle = 'rgba(120,100,88,.5)';
    for (var j = 0; j < 5; j++) {
      var ax = cx - rx * 0.4 + ((j * 37 + m.idx * 13) % (rx * 0.9));
      var ay = cy - ry * 0.3 + ((j * 19) % (ry * 0.6));
      g.beginPath(); g.arc(ax, ay, 1.4 + (j % 2) * 0.9, 0, 6.3); g.fill();
    }
  }
  if (!cooked && !burnt) {
    for (var b = 0; b < 3; b++) {
      var ph = ((t * 1.6 + b * 0.37 + m.idx * 0.13) % 1);
      var bx2 = cx - rx * 0.35 + ((b * 53 + m.idx * 29) % (rx * 0.75));
      var by2 = cy + ry * 0.3 - ph * ry * 0.55;
      g.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - ph)).toFixed(2) + ')';
      g.beginPath(); g.arc(bx2, by2, 1.4 + (b % 2) * 0.8, 0, 6.3); g.fill();
    }
    if (m.pop > 0 && m.hasTopping && m.topping) {
      var kk = 1 - m.pop / 0.22;
      g.strokeStyle = 'rgba(255,240,200,' + (0.6 * (1 - kk)).toFixed(2) + ')'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(cx + rx * 0.06, cy, rx * (0.2 + kk * 0.35), ry * (0.3 + kk * 0.4), 0, 0, 6.3); g.stroke();
    }
  }
}

function drawGauge(g, m, cx, cy, rx, ry, t, z) {
  var p = clamp(m.t / m.dur, 0, 1);
  var RX = rx + 5.5, RY = ry + 5.5;
  ellArc(g, cx, cy, RX, RY, 0, z.u, 'rgba(255,232,165,.32)', 3);
  ellArc(g, cx, cy, RX, RY, z.u, z.p, 'rgba(255,162,74,.55)', 3.4);
  g.save(); g.shadowColor = '#ffd84a'; g.shadowBlur = 8;
  ellArc(g, cx, cy, RX, RY, z.p, z.l, '#ffe14d', 4.6);
  g.restore();
  ellArc(g, cx, cy, RX, RY, z.l, 1, 'rgba(185,48,28,.75)', 3.4);
  var inPerfect = p >= z.p && p < z.l;
  var cur = p < z.u ? '#ffe29a' : p < z.p ? '#ffae52' : inPerfect ? '#fff6b0' : '#ff5a3c';
  g.save();
  if (inPerfect) { g.shadowColor = '#ffe14d'; g.shadowBlur = 10; }
  ellArc(g, cx, cy, RX, RY, 0, p, cur, 4.2);
  g.restore();
  var a = Math.PI + p * Math.PI * 2;
  var mx = cx + Math.cos(a) * RX, my = cy + Math.sin(a) * RY;
  g.fillStyle = '#fff'; g.beginPath(); g.arc(mx, my, 3.7, 0, 6.3); g.fill();
  g.fillStyle = cur; g.beginPath(); g.arc(mx, my, 2.2, 0, 6.3); g.fill();
  if (inPerfect) {
    var pul = 0.5 + 0.5 * Math.sin(t * 22);
    g.save(); g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,226,92,' + (0.32 + 0.36 * pul).toFixed(2) + ')';
    g.lineWidth = 3;
    g.beginPath(); g.ellipse(cx, cy, rx + 9 + pul * 3.5, ry + 9 + pul * 3.5, 0, 0, 6.3); g.stroke();
    g.restore();
  } else if (p >= z.l) {
    g.save(); g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,80,50,' + (0.3 + 0.3 * Math.sin(t * 18)).toFixed(2) + ')';
    g.lineWidth = 3;
    g.beginPath(); g.ellipse(cx, cy, rx + 8, ry + 8, 0, 0, 6.3); g.stroke();
    g.restore();
  }
}

function zones() {
  return G.save.upgrades.kettle
    ? { u: 0.50, p: 0.72, l: 0.95 }
    : { u: 0.60, p: 0.78, l: 0.92 };
}

function drawMold(g, m, geo, t, i) {
  var cx = geo.cx, cy = geo.cy, rx = geo.rx, ry = geo.ry;
  g.fillStyle = 'rgba(0,0,0,.35)';
  g.beginPath(); g.ellipse(cx, cy + ry * 0.55, rx * 0.95, ry * 0.62, 0, 0, 6.3); g.fill();

  if (m.state === 'empty') {
    fishPath(g, cx, cy, rx, ry);
    g.fillStyle = '#15161b'; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1.6; g.stroke();
    fishPath(g, cx, cy, rx * 0.86, ry * 0.84);
    g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(0,0,0,.55)';
    g.beginPath(); g.arc(cx - rx * 0.62, cy - ry * 0.1, Math.max(2, ry * 0.1), 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2;
    g.beginPath(); g.ellipse(cx - rx * 0.15, cy - ry * 0.2, rx * 0.5, ry * 0.42, -0.12, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
    if (i === 0 && G.screen === 'playing' && G.hintTutorial && G.elapsed < 10) {
      var pul = (t * 0.9) % 1;
      g.save();
      g.strokeStyle = 'rgba(255,214,110,' + (0.75 * (1 - pul)).toFixed(2) + ')';
      g.lineWidth = 2.4;
      g.beginPath(); g.ellipse(cx, cy, rx * (0.7 + pul * 0.55), ry * (0.7 + pul * 0.55), 0, 0, 6.3); g.stroke();
      g.restore();
    }
    return;
  }

  if (m.state === 'pouring') {
    var f = clamp(m.pouring / POUR_TIME, 0, 1);
    fishPath(g, cx, cy, rx, ry);
    g.fillStyle = '#1b1a1a'; g.fill();
    g.save();
    fishPath(g, cx, cy, rx, ry); g.clip();
    var topY = cy + ry * 1.05 - f * (ry * 2.1);
    var lg = g.createLinearGradient(0, topY, 0, cy + ry);
    lg.addColorStop(0, '#fdf0cf'); lg.addColorStop(1, '#efd39a');
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(cx - rx, topY);
    for (var x = -rx; x <= rx; x += rx / 5) g.lineTo(cx + x, topY + Math.sin(x * 0.12 + t * 10) * 2.2);
    g.lineTo(cx + rx, cy + ry * 1.2); g.lineTo(cx - rx, cy + ry * 1.2); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(cx - rx * 0.7, topY + 1); g.quadraticCurveTo(cx, topY - 2, cx + rx * 0.7, topY + 1); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)';
    for (var k = 0; k < 4; k++) {
      var bx = cx - rx * 0.5 + ((k * 41 + i * 17) % (rx * 1.0));
      var by = topY + 6 + ((k * 23) % 10);
      g.beginPath(); g.arc(bx, by, 1.8 + (k % 2), 0, 6.3); g.fill();
    }
    g.restore();
    fishPath(g, cx, cy, rx, ry);
    g.strokeStyle = 'rgba(60,35,15,.8)'; g.lineWidth = 1.8; g.stroke();
    return;
  }

  if (m.state === 'cook1' || m.state === 'cook2') {
    var p = clamp(m.t / m.dur, 0, 1);
    var side = m.state === 'cook1' ? 1 : 2;
    var base = fishColor(p, side);
    var sy = 1;
    if (m.flip > 0) {
      var kf = 1 - m.flip / FLIP_DUR;
      sy = Math.max(0.12, Math.abs(Math.cos(Math.PI * kf)));
    }
    g.save();
    g.translate(cx, cy); g.scale(1, sy); g.translate(-cx, -cy);
    drawFishBody(g, cx, cy, rx, ry, base, m, t, side, false, false);
    g.restore();
    if (m.flip <= 0) drawGauge(g, m, cx, cy, rx, ry, t, zones());
    if (m.state === 'cook1' && m.flip <= 0 && !m.hasTopping && p < zones().p) {
      var tp = TOPPINGS[G.selTopping];
      var hx = cx + rx * 0.74, hy = cy - ry * 0.74 + Math.sin(t * 6) * 2.2;
      g.save();
      g.fillStyle = 'rgba(255,248,234,.96)';
      g.beginPath(); g.roundRect(hx - 10, hy - 10, 20, 20, 7); g.fill();
      g.strokeStyle = '#6b3a1e'; g.lineWidth = 1.6; g.beginPath(); g.roundRect(hx - 10, hy - 10, 20, 20, 7); g.stroke();
      g.fillStyle = tp.color; g.beginPath(); g.arc(hx - 1.5, hy + 1, 5, 0, 6.3); g.fill();
      g.fillStyle = '#5a3014'; g.font = '900 11px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('+', hx + 5.5, hy - 4);
      g.restore();
    }
    return;
  }

  if (m.state === 'done') {
    var q = m.quality;
    var sy2 = 1;
    if (m.flip > 0) {
      var kd = 1 - m.flip / FLIP_DUR;
      sy2 = Math.max(0.12, Math.abs(Math.cos(Math.PI * kd)));
    }
    if (m.flip <= 0) {
      var pul2 = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.3);
      g.save(); g.globalCompositeOperation = 'lighter';
      var gg = g.createRadialGradient(cx, cy, 4, cx, cy, rx * 1.35);
      if (q === 'perfect') { gg.addColorStop(0, 'rgba(255,220,90,' + (0.42 + 0.2 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,200,60,0)'); }
      else if (q === 'notopped' || q === 'soggy') { gg.addColorStop(0, 'rgba(190,200,215,' + (0.2 + 0.08 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(190,200,215,0)'); }
      else { gg.addColorStop(0, 'rgba(255,200,100,' + (0.24 + 0.1 * pul2).toFixed(2) + ')'); gg.addColorStop(1, 'rgba(255,200,100,0)'); }
      g.fillStyle = gg; g.beginPath(); g.arc(cx, cy, rx * 1.35, 0, 6.3); g.fill();
      g.restore();
    }
    g.save();
    g.translate(cx, cy); g.scale(1, sy2); g.translate(-cx, -cy);
    var doneColor = q === 'perfect' ? '#ffc242' : (q === 'soggy' || q === 'notopped') ? '#d9a55e' : '#f2ab45';
    drawFishBody(g, cx, cy, rx, ry, doneColor, m, t, 2, true, false);
    g.restore();
    if (m.flip <= 0) {
      var bxx = cx + rx * 0.74, byy = cy - ry * 0.86 + Math.sin(t * 6 + i) * 2.4;
      g.save();
      g.fillStyle = q === 'perfect' ? '#ffd84a' : '#ffe2a8';
      g.strokeStyle = '#7a3d10'; g.lineWidth = 1.8;
      g.shadowColor = 'rgba(255,210,90,.8)'; g.shadowBlur = 8;
      g.beginPath(); g.arc(bxx, byy, 9.5, 0, 6.3); g.fill(); g.shadowBlur = 0; g.stroke();
      g.fillStyle = '#6b3410';
      g.beginPath();
      g.moveTo(bxx, byy - 5.5); g.lineTo(bxx + 4.5, byy + 0.5); g.lineTo(bxx + 1.6, byy + 0.5);
      g.lineTo(bxx + 1.6, byy + 5); g.lineTo(bxx - 1.6, byy + 5); g.lineTo(bxx - 1.6, byy + 0.5);
      g.lineTo(bxx - 4.5, byy + 0.5); g.closePath(); g.fill();
      g.restore();
    }
    return;
  }

  if (m.state === 'burnt') {
    drawFishBody(g, cx, cy, rx, ry, '#241b16', m, t, 2, true, true);
    var pul3 = 0.5 + 0.5 * Math.sin(t * 8 + i);
    fishPath(g, cx, cy, rx, ry);
    g.strokeStyle = 'rgba(255,84,56,' + (0.35 + 0.5 * pul3).toFixed(2) + ')'; g.lineWidth = 2.6;
    g.stroke();
    var bx3 = cx + rx * 0.74, by3 = cy - ry * 0.86;
    g.save();
    g.fillStyle = '#ff4a32'; g.strokeStyle = '#5a120a'; g.lineWidth = 1.6;
    g.beginPath(); g.arc(bx3, by3, 9, 0, 6.3); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = '900 12px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('!', bx3, by3 + 0.5);
    g.restore();
    return;
  }
}

function drawBag(g, x, y, sc, item) {
  g.save();
  g.translate(x, y); g.scale(sc, sc);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 21, 24, 6, 0, 0, 6.3); g.fill();
  var bg = g.createLinearGradient(-22, 0, 22, 0);
  bg.addColorStop(0, '#e9d7b6'); bg.addColorStop(0.5, '#fff3dd'); bg.addColorStop(1, '#e2cda9');
  g.fillStyle = bg;
  g.beginPath();
  g.moveTo(-20, -18); g.lineTo(20, -18); g.lineTo(23, 18); g.quadraticCurveTo(0, 23, -23, 18); g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(120,80,40,.55)'; g.lineWidth = 1.5; g.stroke();
  g.fillStyle = '#fff3dd';
  g.beginPath(); g.moveTo(-20, -18); g.lineTo(-16, -24); g.lineTo(-10, -18); g.lineTo(-4, -24); g.lineTo(2, -18); g.lineTo(8, -24); g.lineTo(14, -18); g.lineTo(20, -24); g.lineTo(20, -18); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(120,80,40,.55)'; g.lineWidth = 1.2; g.stroke();
  var gold = item.quality === 'perfect' ? '#ffd15a' : item.quality === 'burnt' ? '#3a2c22' : '#e9a840';
  g.fillStyle = gold;
  g.beginPath(); g.moveTo(-6, -18); g.lineTo(6, -18); g.lineTo(8, -30); g.lineTo(0, -25); g.lineTo(-8, -30); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(110,60,20,.6)'; g.lineWidth = 1.2; g.stroke();
  if (item.hasTopping) {
    var tp = TOPPINGS[item.topping];
    g.fillStyle = tp.color; g.beginPath(); g.arc(0, 4, 9, 0, 6.3); g.fill();
    g.strokeStyle = '#fff3dd'; g.lineWidth = 2; g.stroke();
    g.fillStyle = tp.light; g.beginPath(); g.arc(-3, 1, 2.6, 0, 6.3); g.fill();
  } else {
    g.fillStyle = '#8a8a8a'; g.beginPath(); g.arc(0, 4, 9, 0, 6.3); g.fill();
    g.fillStyle = '#fff'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('?', 0, 4.5);
  }
  if (item.quality === 'perfect') {
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,220,110,.35)';
    g.beginPath(); g.arc(0, 0, 28, 0, 6.3); g.fill(); g.restore();
  }
  g.restore();
}

function drawKettle(g, t) {
  var hx = 330, hy = 524;
  var pouring = G.kettlePour > 0 && G.kettleGeo;
  var prog = pouring ? 1 - G.kettlePour / KETTLE_DUR : 0;
  var sn = Math.sin(Math.min(1, prog * 1.15) * Math.PI);
  var tilt = pouring ? -0.55 * sn : 0;
  var lift = pouring ? 5 * sn : 0;
  var gold = !!G.save.upgrades.kettle;
  g.save();
  g.translate(hx, hy - lift);
  g.rotate(tilt);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(4, 24 + lift, 28, 7, 0, 0, 6.3); g.fill();
  g.strokeStyle = '#2a1a12'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.arc(0, -18, 17, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
  var m1 = gold ? '#ffd76a' : '#cfd3dd', m2 = gold ? '#a86a12' : '#5f6776', m3 = gold ? '#fff0b0' : '#e9edf5';
  g.fillStyle = m2;
  g.beginPath(); g.moveTo(-18, -8); g.lineTo(-40, -18); g.lineTo(-38, -8); g.lineTo(-18, 4); g.closePath(); g.fill();
  g.fillStyle = m1;
  g.beginPath(); g.moveTo(-18, -9); g.lineTo(-39, -18); g.lineTo(-38, -13); g.lineTo(-18, -2); g.closePath(); g.fill();
  var bg = g.createLinearGradient(-24, -14, 22, 20);
  bg.addColorStop(0, m3); bg.addColorStop(0.45, m1); bg.addColorStop(1, m2);
  g.fillStyle = bg;
  g.beginPath(); g.roundRect(-23, -16, 46, 38, 13); g.fill();
  g.strokeStyle = 'rgba(30,18,8,.5)'; g.lineWidth = 1.6; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-10, -6, 4, 10, -0.3, 0, 6.3); g.fill();
  g.fillStyle = m2; g.beginPath(); g.roundRect(-13, -22, 26, 8, 4); g.fill();
  g.fillStyle = m3; g.beginPath(); g.arc(0, -24, 4.2, 0, 6.3); g.fill();
  g.restore();
  if (pouring && prog > 0.12 && prog < 0.86) {
    var spoutX = hx - 34, spoutY = hy - lift - 16 - tilt * 20;
    var geo = G.kettleGeo, tx = geo.cx, ty = geo.cy;
    g.save();
    g.strokeStyle = '#f7e6ba'; g.lineWidth = 7 * sn; g.lineCap = 'round';
    g.shadowColor = 'rgba(255,235,180,.6)'; g.shadowBlur = 6;
    g.beginPath(); g.moveTo(spoutX, spoutY);
    g.quadraticCurveTo((spoutX + tx) / 2 - 10, (spoutY + ty) / 2 - 18, tx, ty);
    g.stroke();
    g.restore();
  }
  g.fillStyle = 'rgba(255,225,175,.66)'; g.font = '800 8.5px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(gold ? '황금 주전자' : '반죽 주전자', 330, 556);
}

function drawBins(g, t) {
  var bw = 89, gap = 6, y = 722, h = 70;
  for (var i = 0; i < 4; i++) {
    var id = TOP_ORDER[i], tp = TOPPINGS[id];
    var x = 8 + i * (bw + gap);
    var unlocked = !tp.unlock || G.save.upgrades[tp.unlock];
    var sel = unlocked && G.selTopping === id;
    var yo = sel ? -4 + Math.sin(t * 5) * 1.1 - (G.selPulse > 0 ? G.selPulse * 14 : 0) : 0;
    g.save();
    g.translate(0, yo);
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.roundRect(x + 2, y + 5, bw, h, 14); g.fill();
    var cg = g.createLinearGradient(0, y, 0, y + h);
    if (unlocked) { cg.addColorStop(0, '#4e2f1c'); cg.addColorStop(1, '#2a180e'); }
    else { cg.addColorStop(0, '#2a211d'); cg.addColorStop(1, '#191311'); }
    g.fillStyle = cg; g.beginPath(); g.roundRect(x, y, bw, h, 14); g.fill();
    g.lineWidth = sel ? 2.8 : 1;
    g.strokeStyle = sel ? '#ffd34a' : 'rgba(255,200,140,.22)';
    if (sel) { g.shadowColor = '#ffb340'; g.shadowBlur = 12; }
    g.beginPath(); g.roundRect(x, y, bw, h, 14); g.stroke();
    g.shadowBlur = 0;
    var ix = x + 23, iy = y + 36;
    if (unlocked) {
      g.fillStyle = '#e8d9c0'; g.beginPath(); g.ellipse(ix, iy + 6, 16, 5.6, 0, 0, 6.3); g.fill();
      g.fillStyle = '#8f7a5f'; g.beginPath(); g.moveTo(ix - 15, iy + 6); g.quadraticCurveTo(ix, iy + 26, ix + 15, iy + 6); g.closePath(); g.fill();
      g.fillStyle = tp.color; g.beginPath(); g.ellipse(ix, iy + 2, 14, 11, 0, Math.PI, 0); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(40,20,8,.45)'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = tp.light; g.beginPath(); g.ellipse(ix - 4, iy - 3, 5, 2.6, -0.4, 0, 6.3); g.fill();
    } else {
      g.strokeStyle = '#8a7a68'; g.lineWidth = 2.6; g.beginPath(); g.arc(ix, iy - 2, 6.5, Math.PI, 0); g.stroke();
      g.fillStyle = '#5d5044'; g.beginPath(); g.roundRect(ix - 9, iy - 2, 18, 13, 3.5); g.fill();
      g.fillStyle = '#2c241d'; g.beginPath(); g.arc(ix, iy + 4, 2.2, 0, 6.3); g.fill();
    }
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillStyle = unlocked ? '#ffe7c2' : '#867565';
    g.font = '800 ' + (tp.name.length >= 4 ? 10.5 : 12) + 'px ' + FONT;
    g.fillText(tp.name, x + 42, y + 25);
    g.font = '700 9.5px ' + FONT;
    g.fillStyle = unlocked ? '#ffcf85' : '#6b5c4d';
    g.fillText(unlocked ? fmt(tp.price) + '원' : '상점 해금', x + 42, y + 45);
    if (sel) {
      g.fillStyle = '#ffd34a'; g.beginPath(); g.roundRect(x + bw - 33, y - 7, 28, 14, 7); g.fill();
      g.fillStyle = '#5a2c08'; g.font = '900 8.5px ' + FONT; g.textAlign = 'center';
      g.fillText('선택', x + bw - 19, y + 0.5);
    }
    g.restore();
  }
}

function drawFlame(g, x, y, s, fever) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = fever ? '#ffdf4a' : '#ff9a3c';
  g.beginPath();
  g.moveTo(0, -9);
  g.bezierCurveTo(5, -4, 7, 0, 5, 4);
  g.bezierCurveTo(3, 8, -3, 8, -5, 4);
  g.bezierCurveTo(-7, 0, -4, -3, -2.5, -4.5);
  g.bezierCurveTo(-2.5, -1.5, -1, -2, 0, -9);
  g.closePath(); g.fill();
  g.fillStyle = fever ? '#fff9d0' : '#ffd66b';
  g.beginPath(); g.ellipse(0, 2.5, 2.6, 4, 0, 0, 6.3); g.fill();
  g.restore();
}

function drawHudButton(g, x, y, kind, on) {
  g.save();
  g.fillStyle = 'rgba(18,12,10,.72)';
  g.beginPath(); g.arc(x, y, 15, 0, 6.3); g.fill();
  g.strokeStyle = 'rgba(255,200,130,.4)'; g.lineWidth = 1.4;
  g.beginPath(); g.arc(x, y, 15, 0, 6.3); g.stroke();
  g.strokeStyle = '#ffe6c2'; g.fillStyle = '#ffe6c2'; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round';
  if (kind === 'pause') {
    g.beginPath(); g.moveTo(x - 4.5, y - 6); g.lineTo(x - 4.5, y + 6); g.moveTo(x + 4.5, y - 6); g.lineTo(x + 4.5, y + 6); g.stroke();
  } else if (kind === 'sound') {
    g.beginPath(); g.moveTo(x - 8, y - 3); g.lineTo(x - 4, y - 3); g.lineTo(x + 1, y - 7); g.lineTo(x + 1, y + 7); g.lineTo(x - 4, y + 3); g.lineTo(x - 8, y + 3); g.closePath(); g.fill();
    g.beginPath(); g.arc(x + 1, y, 5, -0.9, 0.9); g.stroke();
    g.beginPath(); g.arc(x + 1, y, 9, -0.8, 0.8); g.stroke();
  } else {
    g.beginPath(); g.moveTo(x - 8, y - 3); g.lineTo(x - 4, y - 3); g.lineTo(x + 1, y - 7); g.lineTo(x + 1, y + 7); g.lineTo(x - 4, y + 3); g.lineTo(x - 8, y + 3); g.closePath(); g.fill();
    g.strokeStyle = '#ff8a70';
    g.beginPath(); g.moveTo(x + 4, y - 4); g.lineTo(x + 9, y + 4); g.moveTo(x + 9, y - 4); g.lineTo(x + 4, y + 4); g.stroke();
  }
  g.restore();
}

function drawHUD(t) {
  var g = ctx;
  var bg = g.createLinearGradient(0, 0, 0, 56);
  bg.addColorStop(0, 'rgba(8,6,16,.84)'); bg.addColorStop(1, 'rgba(8,6,16,.3)');
  g.fillStyle = bg; g.fillRect(0, 0, W, 56);
  g.fillStyle = 'rgba(255,200,130,.22)'; g.fillRect(0, 56, W, 1);

  // DAY 칩
  g.save();
  g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.roundRect(9, 14, 57, 32, 11); g.fill();
  var dg = g.createLinearGradient(0, 12, 0, 46);
  dg.addColorStop(0, '#ffb04a'); dg.addColorStop(1, '#d9531f');
  g.fillStyle = dg; g.beginPath(); g.roundRect(8, 12, 57, 32, 11); g.fill();
  g.strokeStyle = 'rgba(255,230,180,.6)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(8, 12, 57, 32, 11); g.stroke();
  g.fillStyle = '#fff8ea'; g.font = '900 13px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('DAY ' + G.day, 36.5, 29);
  g.restore();

  // 시간 게이지
  var bx = 70, bw = 156, by = 19, bh = 20;
  g.fillStyle = 'rgba(14,10,8,.85)'; g.beginPath(); g.roundRect(bx, by, bw, bh, 10); g.fill();
  g.strokeStyle = 'rgba(255,205,140,.35)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(bx, by, bw, bh, 10); g.stroke();
  var tr = clamp(G.timeLeft / DAY_TIME, 0, 1);
  var tcol = tr > 0.45 ? '#7dd66a' : tr > 0.2 ? '#ffd351' : '#ff5a4a';
  if (tr <= 0.2 && Math.sin(t * 12) > 0) tcol = '#ffd0c0';
  if (tr > 0.003) {
    g.save();
    g.beginPath(); g.roundRect(bx + 2, by + 2, Math.max(6, (bw - 4) * tr), bh - 4, 8); g.clip();
    var tg = g.createLinearGradient(bx, 0, bx + bw, 0);
    tg.addColorStop(0, tcol); tg.addColorStop(1, tr > 0.45 ? '#b6ef8f' : tcol);
    g.fillStyle = tg; g.fillRect(bx, by, bw, bh);
    g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(bx, by + 2, bw, 4);
    g.restore();
  }
  g.fillStyle = 'rgba(20,12,8,.92)'; g.beginPath(); g.arc(bx + 15, by + bh / 2, 8.5, 0, 6.3); g.fill();
  g.strokeStyle = '#ffd98a'; g.lineWidth = 1.8;
  g.beginPath(); g.arc(bx + 15, by + bh / 2, 7, 0, 6.3); g.stroke();
  g.beginPath(); g.moveTo(bx + 15, by + bh / 2); g.lineTo(bx + 15, by + bh / 2 - 4.5); g.moveTo(bx + 15, by + bh / 2); g.lineTo(bx + 18.5, by + bh / 2 + 1.5); g.stroke();
  var secs = Math.max(0, Math.ceil(G.timeLeft));
  var mm = Math.floor(secs / 60), ss = secs % 60;
  g.fillStyle = '#fff8ea'; g.font = '900 12.5px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 4;
  g.fillText(mm + ':' + (ss < 10 ? '0' : '') + ss, bx + bw - 26, by + bh / 2 + 0.5);
  g.shadowBlur = 0;

  // 코인
  var pop = G.hudCoinPop > 0 ? 1 + Math.sin((G.hudCoinPop / 0.22) * Math.PI) * 0.14 : 1;
  g.save();
  g.translate(COIN_HUD.x, COIN_HUD.y);
  g.scale(pop, pop);
  g.fillStyle = 'rgba(14,10,8,.78)'; g.beginPath(); g.roundRect(-12, -14, 86, 28, 10); g.fill();
  g.strokeStyle = 'rgba(255,200,110,.32)'; g.lineWidth = 1; g.beginPath(); g.roundRect(-12, -14, 86, 28, 10); g.stroke();
  UltraFX.drawCoin(g, 0, 0, 8.5, 0, 1);
  g.fillStyle = '#ffe08a'; g.font = '900 13px ' + FONT; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText(fmt(G.gold), 13, 0.5);
  g.restore();

  // 소리 / 일시정지
  drawHudButton(g, 334, 28, G.save.sound ? 'sound' : 'mute', G.save.sound);
  drawHudButton(g, 368, 28, 'pause', true);

  // 콤보 배지
  if (G.combo >= 2 && G.screen === 'playing') {
    var fever = G.fever;
    var cw = 112, cx0 = 8, cy0 = 64;
    g.save();
    g.fillStyle = fever ? 'rgba(80,40,0,.88)' : 'rgba(20,12,8,.78)';
    g.beginPath(); g.roundRect(cx0, cy0, cw, 28, 14); g.fill();
    g.strokeStyle = fever ? '#ffe14d' : 'rgba(255,170,90,.5)';
    g.lineWidth = fever ? 2 : 1.2;
    if (fever) { g.shadowColor = '#ffcf3f'; g.shadowBlur = 12; }
    g.beginPath(); g.roundRect(cx0, cy0, cw, 28, 14); g.stroke();
    g.shadowBlur = 0;
    drawFlame(g, cx0 + 17, cy0 + 14, 1 + (fever ? 0.15 * Math.sin(t * 14) : 0), fever);
    g.fillStyle = fever ? '#fff3a0' : '#ffd28a';
    g.font = '900 13px ' + FONT; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(fever ? ('FEVER ×' + G.combo) : ('콤보 ×' + G.combo), cx0 + 29, cy0 + 14.5);
    g.restore();
  }
}

function drawTipPill(t) {
  if (!G.tipMsg) return;
  var g = ctx, msg = G.tipMsg;
  g.save();
  g.font = '800 12px ' + FONT;
  var tw = g.measureText(msg).width;
  var w = Math.min(W - 16, tw + 26), h = 26;
  var x = (W - w) / 2, y = 102 + Math.sin(t * 3) * 1.2;
  g.fillStyle = 'rgba(16,10,8,.84)';
  g.beginPath(); g.roundRect(x, y, w, h, 13); g.fill();
  g.strokeStyle = 'rgba(255,205,120,.55)'; g.lineWidth = 1.4;
  g.beginPath(); g.roundRect(x, y, w, h, 13); g.stroke();
  g.fillStyle = '#ffeccd'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(msg, W / 2, y + h / 2 + 0.5);
  g.restore();
}

function drawFeverGlow(t) {
  var g = ctx;
  var pul = 0.5 + 0.5 * Math.sin(t * 6);
  g.save();
  var vg = g.createRadialGradient(W / 2, H / 2, 150, W / 2, H / 2, 470);
  vg.addColorStop(0, 'rgba(255,200,60,0)');
  vg.addColorStop(0.75, 'rgba(255,180,50,' + (0.07 + 0.05 * pul).toFixed(3) + ')');
  vg.addColorStop(1, 'rgba(255,150,30,' + (0.22 + 0.1 * pul).toFixed(3) + ')');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  g.restore();
}

function drawBubble(g, c, t) {
  if (c.state === 'entering' || c.state === 'leaving' || c.state === 'angry' || c.state === 'happy') return;
  var x = c.x, bw = 74, bh = 48;
  var bob = Math.sin(t * 2.5 + c.phase) * 1.5;
  var y = 238 + bob;
  var sc = Math.min(1, 0.55 + 0.45 * Math.min(1, c.bubblePop));
  g.save();
  g.translate(x, y + bh);
  g.scale(sc, sc);
  g.translate(-x, -(y + bh));
  // 그림자
  g.fillStyle = 'rgba(0,0,0,.35)';
  g.beginPath(); g.roundRect(x - bw / 2 + 2, y + 3, bw, bh, 12); g.fill();
  // 꼬리
  g.fillStyle = '#fff8ea';
  g.beginPath(); g.moveTo(x - 8, y + bh - 1); g.lineTo(x + 1, y + bh + 10); g.lineTo(x + 8, y + bh - 1); g.closePath(); g.fill();
  g.strokeStyle = '#5f3319'; g.lineWidth = 2; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(x - 8, y + bh); g.lineTo(x + 1, y + bh + 10); g.lineTo(x + 8, y + bh); g.stroke();
  // 카드
  g.fillStyle = '#fff8ea';
  g.beginPath(); g.roundRect(x - bw / 2, y, bw, bh, 12); g.fill();
  g.strokeStyle = c.state === 'happy' ? '#c9546e' : '#5f3319'; g.lineWidth = 2;
  g.beginPath(); g.roundRect(x - bw / 2, y, bw, bh, 12); g.stroke();
  g.fillStyle = '#fff8ea'; g.fillRect(x - 7, y + bh - 2.2, 14, 4.2);
  if (c.state === 'happy') {
    g.fillStyle = '#ff5a7a';
    UltraFX.drawHeartPath(g, 8.5);
    g.save(); g.translate(x, y + 20); g.fill(); g.restore();
    g.fillStyle = '#5a3418'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('감사!', x, y + 36);
    g.restore();
    return;
  }
  var tp = TOPPINGS[c.topping];
  g.fillStyle = tp.color; g.beginPath(); g.roundRect(x - bw / 2 + 7, y + 7, 11, 11, 3.5); g.fill();
  g.strokeStyle = 'rgba(60,30,10,.55)'; g.lineWidth = 1;
  g.beginPath(); g.roundRect(x - bw / 2 + 7, y + 7, 11, 11, 3.5); g.stroke();
  g.fillStyle = '#45260f'; g.font = '800 11px ' + FONT; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText(tp.name, x - bw / 2 + 22, y + 13.5);
  g.textAlign = 'right'; g.font = '900 14px ' + FONT; g.fillStyle = '#3a2110';
  g.fillText(c.got > 0 ? (c.got + '/' + c.qty) : ('×' + c.qty), x + bw / 2 - 7, y + 13);
  var pr = Math.max(0, Math.min(1, c.patience / c.patienceMax));
  var bxw = bw - 16;
  g.fillStyle = '#e6d4b8'; g.beginPath(); g.roundRect(x - bw / 2 + 8, y + 31, bxw, 7.5, 3.7); g.fill();
  var col = pr > 0.55 ? '#62c95c' : pr > 0.3 ? '#f2b233' : '#ec4b3b';
  g.fillStyle = col;
  g.beginPath(); g.roundRect(x - bw / 2 + 8, y + 31, Math.max(4, bxw * pr), 7.5, 3.7); g.fill();
  if (pr < 0.3) {
    g.fillStyle = 'rgba(255,80,60,' + (0.22 + 0.25 * Math.sin(t * 12)).toFixed(2) + ')';
    g.beginPath(); g.roundRect(x - bw / 2 + 6, y + 29, bw - 12, 11.5, 5); g.fill();
  }
  g.restore();
}
    return {
      set: function (g, state) { ctx = g; G = state; },
      api: {
        drawMold: drawMold,
        drawFlame: drawFlame,
        drawHudButton: drawHudButton,
        drawHUD: drawHUD,
        drawTipPill: drawTipPill,
        drawFeverGlow: drawFeverGlow,
        fishColor: fishColor
      }
    };
  })();

  // =====================================================================
  //  v2.0 게임 원문 함수 — games/001-bungeoppang-ultra-v2.html
  //  (v3.0 은 드로잉 코드가 v2.0 과 비트 동일하므로 같은 함수를 공유한다)
  // =====================================================================
  var V2 = (function () {
    var W = 390, H = 800;
    var FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
    var EXP_GROUND = 560, EXP_VIEW_BOTTOM = 612;
var EXP_ZONES = [
  { id: 'redbean',    name: '할머니 팥밭',     emoji: '🫘', sub: '반짝이는 팥 꼬투리 수확! 두더지·까치 조심', unlockDay: 1, dur: 32, mode: 'harvest', worldW: 1150,
    sky: ['#0c1634', '#1d3a64', '#7aa4cf'], far: '#223d68', near: '#2f5a44', ground: '#5d4a33', ground2: '#3e3021', deco: 'field' },
  { id: 'sweetpotato', name: '해남 고구마 구릉', emoji: '🍠', sub: '타이밍 게이지로 꿀고구마 채굴!', unlockDay: 2, dur: 32, mode: 'dig', worldW: 1120,
    sky: ['#1a1638', '#513e70', '#e0a871'], far: '#5a4a7a', near: '#7a5f38', ground: '#6a4a2c', ground2: '#46301b', deco: 'hill' },
  { id: 'chestnut',   name: '안개 밤나무 숲',  emoji: '🌰', sub: '떨어지는 야생 밤·아카시아 꿀 받아내기!', unlockDay: 4, dur: 30, mode: 'catch', worldW: 390,
    sky: ['#101b26', '#33495a', '#9db6bd'], far: '#28404a', near: '#24372f', ground: '#3a3a2e', ground2: '#26261e', deco: 'forest' },
  { id: 'dock',       name: '새벽 부두 장터',  emoji: '⚓', sub: '상인 흥정 & 바닐라빈·트러플 치즈 획득!', unlockDay: 6, dur: 32, mode: 'dock', worldW: 1120,
    sky: ['#160f2c', '#4d2f60', '#f4a56e'], far: '#3a2b58', near: '#2f3f5e', ground: '#4a3a2c', ground2: '#2c2118', deco: 'dock' }
];
var EXP_BTN = {
  left: { x: 52, y: 712, r: 40 },
  right: { x: 148, y: 712, r: 40 },
  act: { x: 326, y: 712, r: 50 },
  quit: { x: 322, y: 8, w: 62, h: 32 }
};
var INGREDIENTS = {
  wheat:       { id: 'wheat',       name: '밀',         flour: '밀가루', emoji: '🌾', color: '#e8c86a', light: '#fff3c0' },
  redbean:     { id: 'redbean',     name: '팥',         emoji: '🫘', color: '#8a3222', light: '#cf6b4e' },
  sweetpotato: { id: 'sweetpotato', name: '꿀고구마',   emoji: '🍠', color: '#9a57b5', light: '#e2b0ef' },
  chestnut:    { id: 'chestnut',    name: '단밤',       emoji: '🌰', color: '#7a4a22', light: '#d9a05e' },
  honey:       { id: 'honey',       name: '아카시아 꿀', emoji: '🍯', color: '#e6a51e', light: '#ffe38a' },
  vanilla:     { id: 'vanilla',     name: '바닐라빈',   emoji: '🌼', color: '#e8d9a8', light: '#fff6d8' },
  truffle:     { id: 'truffle',     name: '트러플 치즈', emoji: '🧀', color: '#d98a2b', light: '#ffd27a' }
};
var FARM_CROPS = [
  { id: 'wheat',       name: '밀',       emoji: '🌾', unlockDay: 1, desc: '밀가루(반죽) 재고 +3' },
  { id: 'redbean',     name: '팥',       emoji: '🫘', unlockDay: 1, desc: '팥(기본 토핑) 재고 +3' },
  { id: 'sweetpotato', name: '꿀고구마', emoji: '🍠', unlockDay: 2, desc: '꿀고구마 재고 +3' },
  { id: 'chestnut',    name: '단밤',     emoji: '🌰', unlockDay: 4, desc: '단밤 재고 +3' }
];
    var FARM = { sel: 0, hitT: 0 };
var STORY_PORTRAITS = ['sunok', 'jiwoo', 'minsu', 'couple', 'theo', 'doyun'];
    var G = null, ctx = null, __portraitCanvas = null;
    function $(id) { return id === 'storyPortrait' ? __portraitCanvas : null; }
    function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
    function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }
    function farmCropUnlocked(c) { return G.day >= c.unlockDay; }
function hexToRgb(h) {
  var n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixHex(a, b, t) {
  var A = hexToRgb(a), B = hexToRgb(b);
  var r = Math.round(A[0] + (B[0] - A[0]) * t);
  var g = Math.round(A[1] + (B[1] - A[1]) * t);
  var bl = Math.round(A[2] + (B[2] - A[2]) * t);
  return 'rgb(' + r + ',' + g + ',' + bl + ')';
}

function fishColor(progress, side) {
  var p = clamp(progress, 0, 1);
  var stops = side === 1
    ? [[0, '#fae9c0'], [0.35, '#f6d896'], [0.6, '#eebc6b'], [0.78, '#e79b3c'], [0.9, '#cf7526'], [0.97, '#8f4a1c'], [1, '#2c160c']]
    : [[0, '#f0bd68'], [0.35, '#e9a94e'], [0.6, '#e0922f'], [0.78, '#d67f24'], [0.9, '#b55e1c'], [0.97, '#7a3c16'], [1, '#24110a']];
  for (var i = 1; i < stops.length; i++) {
    if (p <= stops[i][0]) {
      var a = stops[i - 1], b = stops[i];
      return mixHex(a[1], b[1], (p - a[0]) / (b[0] - a[0]));
    }
  }
  return stops[stops.length - 1][1];
}

function shade(col, amt) {
  var r, g2, b;
  if (col[0] === '#') { var A = hexToRgb(col); r = A[0]; g2 = A[1]; b = A[2]; }
  else { var m = col.match(/\d+/g); r = +m[0]; g2 = +m[1]; b = +m[2]; }
  if (amt >= 0) { r = Math.round(r + (255 - r) * amt); g2 = Math.round(g2 + (255 - g2) * amt); b = Math.round(b + (255 - b) * amt); }
  else { r = Math.round(r * (1 + amt)); g2 = Math.round(g2 * (1 + amt)); b = Math.round(b * (1 + amt)); }
  return 'rgb(' + r + ',' + g2 + ',' + b + ')';
}

function ellArc(g, cx, cy, rx, ry, f0, f1, color, lw) {
  if (f1 <= f0) return;
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round';
  g.beginPath();
  var steps = Math.max(6, Math.ceil((f1 - f0) * 44));
  for (var k = 0; k <= steps; k++) {
    var f = f0 + (f1 - f0) * k / steps;
    var a = Math.PI + f * Math.PI * 2;
    var px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry;
    if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.stroke();
}

function fishPath(g, cx, cy, rx, ry) {
  g.beginPath();
  g.moveTo(cx - rx, cy);
  g.bezierCurveTo(cx - rx, cy - ry * 1.08, cx - rx * 0.25, cy - ry * 1.18, cx + rx * 0.42, cy - ry * 0.68);
  g.lineTo(cx + rx, cy - ry * 0.95);
  g.quadraticCurveTo(cx + rx * 0.70, cy, cx + rx, cy + ry * 0.95);
  g.lineTo(cx + rx * 0.42, cy + ry * 0.68);
  g.bezierCurveTo(cx - rx * 0.25, cy + ry * 1.18, cx - rx, cy + ry * 1.08, cx - rx, cy);
  g.closePath();
}

function drawFishBody(g, cx, cy, rx, ry, color, m, t, side, cooked, burnt) {
  fishPath(g, cx, cy, rx, ry);
  var bg = g.createLinearGradient(0, cy - ry, 0, cy + ry);
  bg.addColorStop(0, shade(color, burnt ? -0.1 : 0.16));
  bg.addColorStop(0.55, color);
  bg.addColorStop(1, shade(color, -0.22));
  g.fillStyle = bg; g.fill();
  g.strokeStyle = burnt ? '#070504' : 'rgba(72,38,14,.8)';
  g.lineWidth = 1.7; g.stroke();
  g.strokeStyle = burnt ? 'rgba(60,40,30,.6)' : 'rgba(110,60,20,.45)'; g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(cx + rx * 0.42, cy - ry * 0.62); g.lineTo(cx + rx * 0.62, cy); g.lineTo(cx + rx * 0.42, cy + ry * 0.62); g.stroke();
  g.strokeStyle = burnt ? 'rgba(80,60,46,.35)' : 'rgba(120,64,20,.28)'; g.lineWidth = 1.2;
  for (var k = 0; k < 3; k++) {
    var sx = cx - rx * 0.1 + k * rx * 0.18;
    g.beginPath(); g.arc(sx, cy - ry * 0.05, ry * 0.42, -0.9, 0.9); g.stroke();
  }
  g.beginPath(); g.arc(cx - rx * 0.42, cy, ry * 0.62, -0.8, 0.8); g.stroke();
  var ex = cx - rx * 0.65, ey = cy - ry * 0.12;
  if (!burnt) {
    g.fillStyle = '#2a1408'; g.beginPath(); g.arc(ex, ey, Math.max(2, ry * 0.11), 0, 6.3); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(ex - ry * 0.035, ey - ry * 0.04, Math.max(0.8, ry * 0.04), 0, 6.3); g.fill();
  } else {
    g.strokeStyle = '#5a4a40'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(ex - 4, ey - 3); g.lineTo(ex + 4, ey + 3); g.moveTo(ex + 4, ey - 3); g.lineTo(ex - 4, ey + 3); g.stroke();
  }
  if (!burnt) {
    g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath(); g.ellipse(cx - rx * 0.12, cy - ry * 0.16, rx * 0.5, ry * 0.46, -0.12, Math.PI * 1.08, Math.PI * 1.55); g.stroke();
  }
  if (m.hasTopping && m.topping && !burnt) {
    var tp = TOPPINGS[m.topping];
    var tx = cx + rx * 0.06, ty = cy - ry * 0.04;
    var brx = rx * 0.26, bry = ry * 0.46;
    var tg = g.createRadialGradient(tx - brx * 0.3, ty - bry * 0.4, 1, tx, ty, brx * 1.4);
    tg.addColorStop(0, tp.light); tg.addColorStop(0.5, tp.color); tg.addColorStop(1, tp.color2);
    g.fillStyle = tg;
    g.beginPath(); g.ellipse(tx, ty, brx, bry, 0.1, 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(50,24,8,.5)'; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)';
    g.beginPath(); g.ellipse(tx - brx * 0.32, ty - bry * 0.34, brx * 0.28, bry * 0.16, -0.4, 0, 6.3); g.fill();
  } else if (burnt) {
    g.fillStyle = 'rgba(120,100,88,.5)';
    for (var j = 0; j < 5; j++) {
      var ax = cx - rx * 0.4 + ((j * 37 + m.idx * 13) % (rx * 0.9));
      var ay = cy - ry * 0.3 + ((j * 19) % (ry * 0.6));
      g.beginPath(); g.arc(ax, ay, 1.4 + (j % 2) * 0.9, 0, 6.3); g.fill();
    }
  }
  if (!cooked && !burnt) {
    for (var b = 0; b < 3; b++) {
      var ph = ((t * 1.6 + b * 0.37 + m.idx * 0.13) % 1);
      var bx2 = cx - rx * 0.35 + ((b * 53 + m.idx * 29) % (rx * 0.75));
      var by2 = cy + ry * 0.3 - ph * ry * 0.55;
      g.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - ph)).toFixed(2) + ')';
      g.beginPath(); g.arc(bx2, by2, 1.4 + (b % 2) * 0.8, 0, 6.3); g.fill();
    }
    if (m.pop > 0 && m.hasTopping && m.topping) {
      var kk = 1 - m.pop / 0.22;
      g.strokeStyle = 'rgba(255,240,200,' + (0.6 * (1 - kk)).toFixed(2) + ')'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(cx + rx * 0.06, cy, rx * (0.2 + kk * 0.35), ry * (0.3 + kk * 0.4), 0, 0, 6.3); g.stroke();
    }
  }
}

function drawGauge(g, m, cx, cy, rx, ry, t, z) {
  var p = clamp(m.t / m.dur, 0, 1);
  var RX = rx + 5.5, RY = ry + 5.5;
  ellArc(g, cx, cy, RX, RY, 0, z.u, 'rgba(255,232,165,.32)', 3);
  ellArc(g, cx, cy, RX, RY, z.u, z.p, 'rgba(255,162,74,.55)', 3.4);
  g.save(); g.shadowColor = '#ffd84a'; g.shadowBlur = 8;
  ellArc(g, cx, cy, RX, RY, z.p, z.l, '#ffe14d', 4.6);
  g.restore();
  ellArc(g, cx, cy, RX, RY, z.l, 1, 'rgba(185,48,28,.75)', 3.4);
  var inPerfect = p >= z.p && p < z.l;
  var cur = p < z.u ? '#ffe29a' : p < z.p ? '#ffae52' : inPerfect ? '#fff6b0' : '#ff5a3c';
  g.save();
  if (inPerfect) { g.shadowColor = '#ffe14d'; g.shadowBlur = 10; }
  ellArc(g, cx, cy, RX, RY, 0, p, cur, 4.2);
  g.restore();
  var a = Math.PI + p * Math.PI * 2;
  var mx = cx + Math.cos(a) * RX, my = cy + Math.sin(a) * RY;
  g.fillStyle = '#fff'; g.beginPath(); g.arc(mx, my, 3.7, 0, 6.3); g.fill();
  g.fillStyle = cur; g.beginPath(); g.arc(mx, my, 2.2, 0, 6.3); g.fill();
  if (inPerfect) {
    var pul = 0.5 + 0.5 * Math.sin(t * 22);
    g.save(); g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,226,92,' + (0.32 + 0.36 * pul).toFixed(2) + ')';
    g.lineWidth = 3;
    g.beginPath(); g.ellipse(cx, cy, rx + 9 + pul * 3.5, ry + 9 + pul * 3.5, 0, 0, 6.3); g.stroke();
    g.restore();
  } else if (p >= z.l) {
    g.save(); g.globalCompositeOperation = 'lighter';
    g.strokeStyle = 'rgba(255,80,50,' + (0.3 + 0.3 * Math.sin(t * 18)).toFixed(2) + ')';
    g.lineWidth = 3;
    g.beginPath(); g.ellipse(cx, cy, rx + 8, ry + 8, 0, 0, 6.3); g.stroke();
    g.restore();
  }
}

function zones() {
  var z = G.save.upgrades.kettle
    ? { u: 0.50, p: 0.72, l: 0.95 }
    : { u: 0.60, p: 0.78, l: 0.92 };
  // 할머니 순옥 버프: 황금 구간 확장
  var ext = 0;
  try { ext = regularBuff('perfect'); } catch (e) { ext = 0; }
  if (ext > 0) { var w = z.l - z.p; z.p = Math.max(z.u + 0.02, z.p - w * ext / 2); z.l = Math.min(0.99, z.l + w * ext / 2); }
  return z;
}

function drawFace(g, cx, cy, r, mood, blink, opt) {
  opt = opt || {};
  var ex = r * 0.38, ey = cy - r * 0.04;
  g.save();
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (mood === 'happy') {
    g.strokeStyle = '#2b1a12'; g.lineWidth = 2.5;
    g.beginPath(); g.arc(cx - ex, ey + 1.5, 4.4, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    g.beginPath(); g.arc(cx + ex, ey + 1.5, 4.4, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
  } else if (mood === 'angry') {
    g.fillStyle = '#2b1a12';
    g.beginPath(); g.arc(cx - ex, ey, 2.5, 0, 6.3); g.fill();
    g.beginPath(); g.arc(cx + ex, ey, 2.5, 0, 6.3); g.fill();
    g.strokeStyle = '#2b1a12'; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(cx - ex - 5, ey - 7); g.lineTo(cx - ex + 4, ey - 4); g.stroke();
    g.beginPath(); g.moveTo(cx + ex + 5, ey - 7); g.lineTo(cx + ex - 4, ey - 4); g.stroke();
  } else if (mood === 'worried') {
    g.fillStyle = '#2b1a12';
    g.beginPath(); g.arc(cx - ex, ey, 2.6, 0, 6.3); g.fill();
    g.beginPath(); g.arc(cx + ex, ey, 2.6, 0, 6.3); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)';
    g.beginPath(); g.arc(cx - ex - 0.8, ey - 0.8, 0.9, 0, 6.3); g.fill();
    g.beginPath(); g.arc(cx + ex - 0.8, ey - 0.8, 0.9, 0, 6.3); g.fill();
    g.strokeStyle = '#2b1a12'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(cx - ex - 5, ey - 8); g.lineTo(cx - ex + 3, ey - 6); g.stroke();
    g.beginPath(); g.moveTo(cx + ex + 5, ey - 8); g.lineTo(cx + ex - 3, ey - 6); g.stroke();
  } else if (blink || opt.sleepy) {
    g.strokeStyle = '#2b1a12'; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(cx - ex - 3.5, ey + 1); g.lineTo(cx - ex + 3.5, ey + 1); g.stroke();
    g.beginPath(); g.moveTo(cx + ex - 3.5, ey + 1); g.lineTo(cx + ex + 3.5, ey + 1); g.stroke();
  } else {
    g.fillStyle = '#2b1a12';
    g.beginPath(); g.arc(cx - ex, ey, 2.8, 0, 6.3); g.fill();
    g.beginPath(); g.arc(cx + ex, ey, 2.8, 0, 6.3); g.fill();
    g.fillStyle = 'rgba(255,255,255,.9)';
    g.beginPath(); g.arc(cx - ex - 0.9, ey - 0.9, 1, 0, 6.3); g.fill();
    g.beginPath(); g.arc(cx + ex - 0.9, ey - 0.9, 1, 0, 6.3); g.fill();
    if (opt.excited) {
      g.fillStyle = '#ffe14d';
      g.beginPath(); g.arc(cx - ex, ey, 1.1, 0, 6.3); g.fill();
      g.beginPath(); g.arc(cx + ex, ey, 1.1, 0, 6.3); g.fill();
    }
  }
  if (!opt.noBlush) {
    g.fillStyle = 'rgba(255,120,110,.34)';
    g.beginPath(); g.ellipse(cx - r * 0.58, cy + r * 0.24, 4.2, 2.6, 0, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(cx + r * 0.58, cy + r * 0.24, 4.2, 2.6, 0, 0, 6.3); g.fill();
  }
  var my = cy + r * 0.38;
  g.strokeStyle = '#2b1a12'; g.lineWidth = 2.2;
  if (mood === 'happy') {
    g.fillStyle = '#6e2420';
    g.beginPath(); g.arc(cx, my - 2, r * 0.34, 0.12 * Math.PI, 0.88 * Math.PI); g.closePath(); g.fill();
    g.fillStyle = '#ff8f8f';
    g.beginPath(); g.ellipse(cx, my + r * 0.16, r * 0.16, r * 0.08, 0, 0, 6.3); g.fill();
  } else if (mood === 'angry') {
    g.beginPath(); g.arc(cx, my + 6, 5, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  } else if (mood === 'worried') {
    g.beginPath(); g.moveTo(cx - 5, my); g.quadraticCurveTo(cx - 2.5, my - 3, cx, my); g.quadraticCurveTo(cx + 2.5, my + 3, cx + 5, my); g.stroke();
  } else if (mood === 'smile') {
    g.beginPath(); g.arc(cx, my - 3, 5.5, 0.18 * Math.PI, 0.82 * Math.PI); g.stroke();
  } else {
    g.beginPath(); g.arc(cx, my - 3, 5, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  }
  g.restore();
}

function drawTorso(g, color, dark, w, topY, botY) {
  var grad = g.createLinearGradient(-w, topY, w, botY);
  grad.addColorStop(0, dark); grad.addColorStop(0.42, color); grad.addColorStop(1, dark);
  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(-w * 0.78, topY + 9);
  g.quadraticCurveTo(-w * 1.04, topY + 2, -w * 0.46, topY - 2);
  g.quadraticCurveTo(0, topY - 7, w * 0.46, topY - 2);
  g.quadraticCurveTo(w * 1.04, topY + 2, w * 0.78, topY + 9);
  g.quadraticCurveTo(w * 1.06, botY - 22, w * 0.86, botY);
  g.lineTo(-w * 0.86, botY);
  g.quadraticCurveTo(-w * 1.06, botY - 22, -w * 0.78, topY + 9);
  g.closePath(); g.fill();
  g.strokeStyle = 'rgba(20,10,14,.35)'; g.lineWidth = 1.4; g.stroke();
}

function drawArm(g, sx, sy, hx, hy, color, lw, handColor) {
  g.strokeStyle = color; g.lineWidth = lw || 13; g.lineCap = 'round';
  g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + hx) / 2 + (hx - sx) * 0.1, (sy + hy) / 2 + 4, hx, hy); g.stroke();
  g.fillStyle = handColor || '#f6cfae';
  g.beginPath(); g.arc(hx, hy, (lw || 13) * 0.46, 0, 6.3); g.fill();
}

function drawHead(g, cx, cy, r, skin) {
  g.fillStyle = skin;
  g.beginPath(); g.roundRect(cx - 7, cy + r * 0.7, 14, 16, 5); g.fill();
  g.fillStyle = skin;
  g.beginPath(); g.ellipse(cx, cy, r * 0.94, r, 0, 0, 6.3); g.fill();
  g.strokeStyle = 'rgba(60,30,16,.35)'; g.lineWidth = 1.4; g.stroke();
}

function drawStudent(g, t, mood, blink, c) {
  var skin = '#f9d5b5';
  drawTorso(g, '#f4c443', '#c8921f', 30, -88, 8);
  g.strokeStyle = 'rgba(140,90,10,.35)'; g.lineWidth = 1.5;
  for (var y = -68; y < 0; y += 16) {
    g.beginPath(); g.moveTo(-27, y); g.quadraticCurveTo(0, y + 4, 27, y); g.stroke();
  }
  g.strokeStyle = '#5a3828'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-18, -86); g.lineTo(-22, -22); g.stroke();
  g.beginPath(); g.moveTo(18, -86); g.lineTo(22, -22); g.stroke();
  g.fillStyle = '#d9482f'; g.beginPath(); g.roundRect(-18, -92, 36, 11, 5); g.fill();
  g.fillStyle = '#b83722'; g.beginPath(); g.roundRect(6, -86, 10, 24, 4); g.fill();
  drawArm(g, -24, -76, -26, -48, '#e7b433', 13, skin);
  g.fillStyle = '#1c2a3a'; g.beginPath(); g.roundRect(-36, -62, 12, 20, 3); g.fill();
  g.fillStyle = '#8fd3ff'; g.beginPath(); g.roundRect(-34, -59, 8, 14, 2); g.fill();
  drawArm(g, 24, -76, 25, -24, '#e7b433', 13, skin);
  var hy = -116;
  drawHead(g, 0, hy, 24, skin);
  g.fillStyle = '#3a2620';
  g.beginPath(); g.moveTo(-22, hy - 6); g.quadraticCurveTo(-6, hy - 2, 0, hy - 10); g.quadraticCurveTo(8, hy - 2, 22, hy - 6); g.quadraticCurveTo(16, hy - 15, 0, hy - 15); g.quadraticCurveTo(-16, hy - 15, -22, hy - 6); g.fill();
  g.fillStyle = '#e0553c';
  g.beginPath(); g.ellipse(0, hy - 12, 24, 15, 0, Math.PI, 0); g.closePath(); g.fill();
  g.fillStyle = '#fbe9df'; g.beginPath(); g.roundRect(-24, hy - 18, 48, 8, 4); g.fill();
  g.fillStyle = '#fff3e6'; g.beginPath(); g.arc(0, hy - 33 + Math.sin(t * 4 + c.phase) * 1.5, 6.5, 0, 6.3); g.fill();
  drawFace(g, 0, hy + 2, 24, mood, blink);
}

function drawOffice(g, t, mood, blink, c) {
  var skin = '#f2c9a6';
  drawTorso(g, '#31446b', '#1f2c4a', 31, -88, 8);
  g.fillStyle = '#f4f1ea';
  g.beginPath(); g.moveTo(-11, -88); g.lineTo(0, -62); g.lineTo(11, -88); g.closePath(); g.fill();
  g.fillStyle = '#d94b34';
  g.beginPath(); g.moveTo(-3, -80); g.lineTo(3, -80); g.lineTo(4, -56); g.lineTo(0, -49); g.lineTo(-4, -56); g.closePath(); g.fill();
  g.strokeStyle = '#1d2a47'; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(-12, -87); g.lineTo(-3, -58); g.stroke();
  g.beginPath(); g.moveTo(12, -87); g.lineTo(3, -58); g.stroke();
  g.fillStyle = '#1a2540'; g.beginPath(); g.arc(0, -40, 2.2, 0, 6.3); g.fill(); g.beginPath(); g.arc(0, -24, 2.2, 0, 6.3); g.fill();
  var sip = Math.sin(t * 0.9 + c.phase) > 0.86 ? -10 : 0;
  drawArm(g, -24, -76, -30, -44 + sip, '#27395c', 13, skin);
  g.fillStyle = '#f7f3ec'; g.beginPath(); g.roundRect(-40, -60 + sip, 15, 20, 3); g.fill();
  g.fillStyle = '#9a6a44'; g.beginPath(); g.roundRect(-40, -54 + sip, 15, 8, 1); g.fill();
  g.fillStyle = '#e8e2d8'; g.beginPath(); g.roundRect(-41, -63 + sip, 17, 4, 2); g.fill();
  drawArm(g, 24, -76, 26, -26, '#27395c', 13, skin);
  var hy = -116;
  drawHead(g, 0, hy, 24, skin);
  g.fillStyle = '#241b19';
  g.beginPath(); g.moveTo(-23, hy - 4); g.quadraticCurveTo(-24, hy - 26, 0, hy - 26); g.quadraticCurveTo(24, hy - 26, 23, hy - 4); g.quadraticCurveTo(14, hy - 14, 2, hy - 12); g.quadraticCurveTo(-8, hy - 10, -23, hy - 4); g.closePath(); g.fill();
  g.strokeStyle = '#151515'; g.lineWidth = 1.8;
  g.beginPath(); g.roundRect(-16, hy - 5, 14, 11, 3); g.stroke();
  g.beginPath(); g.roundRect(2, hy - 5, 14, 11, 3); g.stroke();
  g.beginPath(); g.moveTo(-2, hy); g.lineTo(2, hy); g.stroke();
  g.fillStyle = 'rgba(180,220,255,.16)';
  g.beginPath(); g.roundRect(-16, hy - 5, 14, 11, 3); g.fill();
  g.beginPath(); g.roundRect(2, hy - 5, 14, 11, 3); g.fill();
  drawFace(g, 0, hy + 2, 24, mood, blink, { sleepy: mood === 'idle' });
}

function drawGrandma(g, t, mood, blink, c) {
  var skin = '#f4cfb2';
  g.save(); g.scale(0.94, 0.94);
  drawTorso(g, '#b47bab', '#7d5078', 30, -86, 8);
  g.fillStyle = '#f6e8d2';
  g.beginPath(); g.moveTo(-10, -86); g.lineTo(0, -64); g.lineTo(10, -86); g.closePath(); g.fill();
  g.fillStyle = '#e2788f';
  var fl = [[-12, -44], [8, -36], [14, -58], [-16, -66], [0, -52]];
  for (var i = 0; i < fl.length; i++) { g.beginPath(); g.arc(fl[i][0], fl[i][1], 2.4, 0, 6.3); g.fill(); }
  g.fillStyle = '#d75b5b'; g.beginPath(); g.roundRect(-17, -90, 34, 10, 5); g.fill();
  g.strokeStyle = 'rgba(255,220,200,.5)'; g.lineWidth = 1.5;
  for (var x = -12; x <= 12; x += 8) { g.beginPath(); g.moveTo(x, -89); g.lineTo(x, -81); g.stroke(); }
  drawArm(g, -24, -74, -27, -42, '#b47bab', 13, skin);
  g.strokeStyle = '#6b4326'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-27, -40); g.quadraticCurveTo(-34, -30, -32, -24); g.stroke();
  g.fillStyle = '#7a4a2a'; g.beginPath(); g.roundRect(-42, -26, 20, 16, 4); g.fill();
  g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(-32, -20, 2.2, 0, 6.3); g.fill();
  drawArm(g, 24, -74, 25, -34, '#b47bab', 13, skin);
  var hy = -112;
  drawHead(g, 0, hy, 24, skin);
  g.fillStyle = '#dfe2ea'; g.beginPath(); g.ellipse(0, hy - 26, 12, 11, 0, 0, 6.3); g.fill();
  g.strokeStyle = '#d94b34'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-10, hy - 26); g.lineTo(10, hy - 30); g.stroke();
  g.fillStyle = '#dfe2ea';
  g.beginPath(); g.moveTo(-24, hy - 2); g.quadraticCurveTo(-25, hy - 26, 0, hy - 25); g.quadraticCurveTo(25, hy - 26, 24, hy - 2); g.quadraticCurveTo(12, hy - 12, 0, hy - 12); g.quadraticCurveTo(-12, hy - 12, -24, hy - 2); g.fill();
  g.strokeStyle = '#c9962e'; g.lineWidth = 1.8;
  g.beginPath(); g.arc(-9, hy + 1, 7.5, 0, 6.3); g.stroke();
  g.beginPath(); g.arc(9, hy + 1, 7.5, 0, 6.3); g.stroke();
  g.beginPath(); g.moveTo(-1.5, hy + 1); g.lineTo(1.5, hy + 1); g.stroke();
  drawFace(g, 0, hy + 2, 24, mood, blink);
  g.restore();
}

function drawCouple(g, t, mood, blink, c) {
  g.save(); g.translate(-19, 2); g.scale(0.9, 0.9); coupleA(g, t, mood, blink, c); g.restore();
  g.save(); g.translate(19, 0); g.scale(0.95, 0.95); coupleB(g, t, mood, blink, c); g.restore();
}

function coupleA(g, t, mood, blink, c) {
  var skin = '#f8d3b7';
  g.fillStyle = '#6b3b26';
  g.beginPath(); g.roundRect(-25, -128, 50, 62, 18); g.fill();
  drawTorso(g, '#d8476b', '#9c2b4b', 26, -84, 6);
  g.fillStyle = '#f5e7d8'; g.beginPath(); g.moveTo(-8, -84); g.lineTo(0, -62); g.lineTo(8, -84); g.closePath(); g.fill();
  drawArm(g, -20, -72, -24, -34, '#c23b5d', 11, skin);
  drawArm(g, 20, -72, 24, -44, '#c23b5d', 11, skin);
  var hy = -110;
  drawHead(g, 0, hy, 22, skin);
  g.fillStyle = '#7a4630';
  g.beginPath(); g.moveTo(-22, hy - 6); g.quadraticCurveTo(-10, hy - 22, 0, hy - 12); g.quadraticCurveTo(10, hy - 22, 22, hy - 6); g.quadraticCurveTo(0, hy - 18, -22, hy - 6); g.fill();
  g.fillStyle = '#f1e2c2';
  g.beginPath(); g.ellipse(-2, hy - 17, 22, 10, -0.18, 0, 6.3); g.fill();
  g.fillStyle = '#d9c8a2'; g.beginPath(); g.arc(-2, hy - 27, 3, 0, 6.3); g.fill();
  drawFace(g, 0, hy + 2, 22, mood, blink);
}

function coupleB(g, t, mood, blink, c) {
  var skin = '#f2cba8';
  drawTorso(g, '#33507a', '#1f3352', 28, -92, 6);
  g.fillStyle = '#e9e2d2'; g.beginPath(); g.ellipse(0, -88, 22, 10, 0, 0, 6.3); g.fill();
  g.fillStyle = '#cbbfa8';
  for (var x = -16; x <= 16; x += 6) { g.beginPath(); g.arc(x, -86 + Math.abs(x) * 0.15, 3.4, 0, 6.3); g.fill(); }
  g.strokeStyle = '#b9c6d8'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -78); g.lineTo(0, 2); g.stroke();
  drawArm(g, -22, -78, -24, -38, '#2a4368', 12, skin);
  drawArm(g, 22, -78, 24, -46, '#2a4368', 12, skin);
  var hy = -114;
  drawHead(g, 0, hy, 23, skin);
  g.fillStyle = '#f0c14b';
  g.beginPath(); g.ellipse(0, hy - 13, 23, 12, 0, Math.PI, 0); g.closePath(); g.fill();
  g.fillStyle = '#d9a52e'; g.beginPath(); g.roundRect(-23, hy - 17, 46, 6, 3); g.fill();
  drawFace(g, 0, hy + 2, 23, mood, blink);
}

function drawYoutuber(g, t, mood, blink, c) {
  var skin = '#f6d0ad';
  g.fillStyle = '#55702f';
  g.beginPath(); g.ellipse(0, -84, 30, 16, 0, 0, 6.3); g.fill();
  drawTorso(g, '#6e8f45', '#46602a', 30, -86, 8);
  g.strokeStyle = '#f2ead6'; g.lineWidth = 2.4; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-7, -78); g.lineTo(-8, -50); g.stroke();
  g.beginPath(); g.moveTo(7, -78); g.lineTo(8, -52); g.stroke();
  drawArm(g, 24, -74, 32, -42, '#5f7d3a', 13, skin);
  g.fillStyle = skin; g.beginPath(); g.roundRect(28, -56, 7, 12, 3); g.fill();
  drawArm(g, -24, -74, -36, -96, '#5f7d3a', 13, skin);
  var wave = Math.sin(t * 2 + c.phase) * 2;
  g.strokeStyle = '#20242b'; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-36, -96); g.lineTo(-56, -128 + wave); g.stroke();
  g.save(); g.globalCompositeOperation = 'lighter';
  var rl = g.createRadialGradient(-58, -140 + wave, 2, -58, -140 + wave, 26);
  rl.addColorStop(0, 'rgba(255,250,235,.5)'); rl.addColorStop(1, 'rgba(255,250,235,0)');
  g.fillStyle = rl; g.beginPath(); g.arc(-58, -140 + wave, 26, 0, 6.3); g.fill();
  g.restore();
  g.strokeStyle = 'rgba(255,250,235,.95)'; g.lineWidth = 3;
  g.beginPath(); g.arc(-58, -140 + wave, 13, 0, 6.3); g.stroke();
  g.fillStyle = '#15181d'; g.beginPath(); g.roundRect(-67, -144 + wave, 18, 30, 4); g.fill();
  g.fillStyle = '#2f5d7a'; g.beginPath(); g.roundRect(-65, -141 + wave, 14, 24, 2); g.fill();
  if (Math.sin(t * 6) > 0) { g.fillStyle = '#ff3b30'; g.beginPath(); g.arc(-61, -136 + wave, 2.4, 0, 6.3); g.fill(); }
  var hy = -116;
  drawHead(g, 0, hy, 24, skin);
  g.strokeStyle = '#20242b'; g.lineWidth = 4;
  g.beginPath(); g.arc(0, hy - 4, 26, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
  g.fillStyle = '#e0553c';
  g.beginPath(); g.roundRect(-30, hy - 6, 8, 16, 4); g.fill();
  g.beginPath(); g.roundRect(22, hy - 6, 8, 16, 4); g.fill();
  g.fillStyle = '#3a2b3f';
  g.beginPath(); g.moveTo(-22, hy - 6); g.lineTo(-16, hy - 22); g.lineTo(-8, hy - 12); g.lineTo(-2, hy - 25); g.lineTo(5, hy - 12); g.lineTo(13, hy - 22); g.lineTo(22, hy - 6); g.quadraticCurveTo(0, hy - 14, -22, hy - 6); g.fill();
  g.strokeStyle = '#f2c14e'; g.lineWidth = 2;
  g.beginPath(); g.arc(-9, hy + 1, 7, 0, 6.3); g.stroke();
  g.beginPath(); g.arc(9, hy + 1, 7, 0, 6.3); g.stroke();
  g.beginPath(); g.moveTo(-2, hy + 1); g.lineTo(2, hy + 1); g.stroke();
  drawFace(g, 0, hy + 2, 24, mood === 'idle' ? 'smile' : mood, blink, { excited: true });
}

function drawDoyun(g, t, mood, blink, c) {
  var skin = '#f0c9a4';
  drawTorso(g, '#2c3e66', '#182642', 32, -90, 8);
  g.strokeStyle = '#c9d6ea'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -86); g.lineTo(0, 6); g.stroke();
  g.fillStyle = '#e9e2d2'; g.beginPath(); g.moveTo(-12, -90); g.lineTo(0, -70); g.lineTo(12, -90); g.closePath(); g.fill();
  g.fillStyle = '#ffd24a'; g.beginPath(); g.ellipse(-13, -58, 6.5, 3.6, -0.2, 0, 6.3); g.fill();
  g.beginPath(); g.moveTo(-7, -58); g.lineTo(-3, -62); g.lineTo(-3, -54); g.closePath(); g.fill();
  drawArm(g, -24, -76, 4, -42, '#243555', 13, skin);
  drawArm(g, 24, -76, -4, -48, '#243555', 13, skin);
  g.fillStyle = '#8a5a2a'; g.beginPath(); g.roundRect(16, -52, 20, 26, 3); g.fill();
  g.fillStyle = '#fff8ea'; g.beginPath(); g.roundRect(18, -48, 16, 20, 2); g.fill();
  g.strokeStyle = '#b8a58a'; g.lineWidth = 1.2;
  for (var i = 0; i < 3; i++) { g.beginPath(); g.moveTo(21, -43 + i * 5); g.lineTo(31, -43 + i * 5); g.stroke(); }
  var hy = -118;
  drawHead(g, 0, hy, 24, skin);
  g.fillStyle = '#2a2a34';
  g.beginPath(); g.moveTo(-23, hy - 6); g.quadraticCurveTo(-24, hy - 26, 0, hy - 26); g.quadraticCurveTo(24, hy - 26, 23, hy - 6); g.quadraticCurveTo(10, hy - 14, 0, hy - 12); g.quadraticCurveTo(-10, hy - 14, -23, hy - 6); g.fill();
  g.fillStyle = '#3d4a63'; g.beginPath(); g.roundRect(-25, hy - 24, 50, 11, 5); g.fill();
  g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(0, hy - 26, 4.5, 0, 6.3); g.fill();
  g.strokeStyle = '#2b1a12'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(-14, hy - 9); g.lineTo(-5, hy - 7); g.stroke();
  g.beginPath(); g.moveTo(14, hy - 9); g.lineTo(5, hy - 7); g.stroke();
  drawFace(g, 0, hy + 2, 24, mood, blink);
}

function drawStallTierBack(g, level, t) {
  level = level || 1;
  if (level >= 2) {
    // 천막 포장마차: 줄무늬 어닝 + 전구 줄 + 기둥
    var x0 = 0, y0 = 58, w = W, h = 44, stripes = 10, sw = w / stripes;
    for (var i = 0; i < stripes; i++) {
      g.fillStyle = i % 2 ? '#f3e6cc' : '#c94a3c';
      g.beginPath();
      g.moveTo(x0 + i * sw, y0); g.lineTo(x0 + (i + 1) * sw, y0);
      g.lineTo(x0 + (i + 1) * sw, y0 + h);
      g.quadraticCurveTo(x0 + (i + 0.5) * sw, y0 + h + 12, x0 + i * sw, y0 + h);
      g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, y0, w, 4);
    g.strokeStyle = '#3a2414'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(8, y0 + h); g.lineTo(8, 438); g.stroke();
    g.beginPath(); g.moveTo(W - 8, y0 + h); g.lineTo(W - 8, 438); g.stroke();
    // 전구 줄
    g.strokeStyle = 'rgba(20,14,10,.8)'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(8, y0 + h + 10); g.quadraticCurveTo(W / 2, y0 + h + 26, W - 8, y0 + h + 10); g.stroke();
    for (var b = 0; b < 9; b++) {
      var k = b / 8, bx = 8 + (W - 16) * k, by = y0 + h + 10 + Math.sin(k * Math.PI) * 16 + 5;
      var on = 0.55 + 0.45 * Math.sin(t * 3 + b * 1.3);
      g.fillStyle = 'rgba(255,230,150,' + (0.55 + 0.45 * on).toFixed(2) + ')';
      g.beginPath(); g.arc(bx, by, 4.2, 0, 6.3); g.fill();
      g.save(); g.globalCompositeOperation = 'lighter';
      var lg = g.createRadialGradient(bx, by, 1, bx, by, 16);
      lg.addColorStop(0, 'rgba(255,220,130,' + (0.4 * on).toFixed(2) + ')'); lg.addColorStop(1, 'rgba(255,220,130,0)');
      g.fillStyle = lg; g.beginPath(); g.arc(bx, by, 16, 0, 6.3); g.fill();
      g.restore();
    }
  }
  if (level >= 3) {
    // 골목 점포: 나무 기둥 + 간판
    g.fillStyle = '#3d2618'; g.fillRect(0, 98, 14, 340);
    g.fillStyle = '#4a2f1e'; g.fillRect(W - 14, 98, 14, 340);
    g.fillStyle = 'rgba(255,200,130,.14)'; g.fillRect(14, 98, 2, 340); g.fillRect(W - 16, 98, 2, 340);
    // 간판
    var sw2 = 196, sx = (W - sw2) / 2, sy = 150, sh = 42;
    g.save();
    g.shadowColor = 'rgba(255,170,80,.65)'; g.shadowBlur = 18;
    var sg = g.createLinearGradient(0, sy, 0, sy + sh);
    sg.addColorStop(0, '#6a3d22'); sg.addColorStop(0.5, '#4a2814'); sg.addColorStop(1, '#2e170b');
    g.fillStyle = sg; g.beginPath(); g.roundRect(sx, sy, sw2, sh, 10); g.fill();
    g.restore();
    g.strokeStyle = '#ffcf7a'; g.lineWidth = 2.2; g.beginPath(); g.roundRect(sx, sy, sw2, sh, 10); g.stroke();
    g.fillStyle = '#ffe9b0'; g.font = '900 19px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = 'rgba(255,180,90,.9)'; g.shadowBlur = 8;
    g.fillText('🐟 붕어빵 골목점', W / 2, sy + sh / 2 + 1);
    g.shadowBlur = 0;
  }
  if (level >= 4) {
    // 명물 본점: 황금 간판 + 현수막 깃발 + 왕관
    var sw3 = 236, sx3 = (W - sw3) / 2, sy3 = 146, sh3 = 50;
    g.save();
    g.shadowColor = 'rgba(255,215,90,.85)'; g.shadowBlur = 24;
    var sg3 = g.createLinearGradient(0, sy3, 0, sy3 + sh3);
    sg3.addColorStop(0, '#ffe07a'); sg3.addColorStop(0.5, '#e8a32a'); sg3.addColorStop(1, '#9c5a12');
    g.fillStyle = sg3; g.beginPath(); g.roundRect(sx3, sy3, sw3, sh3, 12); g.fill();
    g.restore();
    g.strokeStyle = '#fff3c0'; g.lineWidth = 2.4; g.beginPath(); g.roundRect(sx3, sy3, sw3, sh3, 12); g.stroke();
    g.fillStyle = '#5a2408'; g.font = '900 19px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('👑 붕어빵 명물 본점 👑', W / 2, sy3 + sh3 / 2 + 1);
    // 깃발 줄
    var cols = ['#ff5a4a', '#ffd24a', '#7dd66a', '#7fb6e8', '#ff9ad6'];
    g.strokeStyle = 'rgba(20,14,10,.7)'; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(14, 100); g.quadraticCurveTo(W / 2, 84, W - 14, 100); g.stroke();
    for (var f = 0; f < 11; f++) {
      var fk = f / 10, fx = 18 + (W - 36) * fk, fy = 100 - Math.sin(fk * Math.PI) * 14;
      g.fillStyle = cols[f % cols.length];
      g.beginPath(); g.moveTo(fx - 7, fy); g.lineTo(fx + 7, fy); g.lineTo(fx, fy + 15 + Math.sin(t * 3 + f) * 1.5); g.closePath(); g.fill();
    }
  }
}

function drawStallTierFront(g, level, t) {
  level = level || 1;
  if (level >= 3) {
    // 카운터 앞면 명판
    g.fillStyle = 'rgba(255,220,150,.92)';
    g.font = '900 11px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(level >= 4 ? '★ 명물 본점 · 겨울 골목의 전설 ★' : '— 붕어빵 골목점 —', 195, 459);
  }
  if (level >= 4) {
    // 붉은 융단 + 금색 테두리
    var cg = g.createLinearGradient(0, 444, 0, 472);
    cg.addColorStop(0, '#b72a24'); cg.addColorStop(1, '#6e1512');
    g.fillStyle = cg; g.fillRect(0, 444, W, 28);
    g.fillStyle = '#ffd66a'; g.fillRect(0, 444, W, 2.5); g.fillRect(0, 469.5, W, 2.5);
    g.fillStyle = 'rgba(255,225,150,.9)'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('✦ 명물 본점 ✦', 195, 459);
  }
}

function drawWeatherOverlay(g, t) {
  var wId = G.save.weather || 'clear';
  if (wId === 'cold') {
    g.save();
    var vg = g.createRadialGradient(W / 2, H * 0.42, 160, W / 2, H * 0.42, 480);
    vg.addColorStop(0, 'rgba(120,170,255,0)');
    vg.addColorStop(0.72, 'rgba(110,160,255,.10)');
    vg.addColorStop(1, 'rgba(80,130,255,.30)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    // 칼바람 가느다란 선
    for (var i = 0; i < 5; i++) {
      var x = ((i * 113 + t * (190 + i * 26)) % 520) - 60;
      var y = 120 + i * 78;
      g.strokeStyle = 'rgba(190,220,255,' + (0.10 + 0.06 * Math.sin(t * 2 + i)).toFixed(2) + ')';
      g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 46, y - 8); g.stroke();
    }
    g.restore();
  } else if (wId === 'blizzard') {
    g.save();
    g.fillStyle = 'rgba(210,225,250,.10)'; g.fillRect(0, 0, W, H);
    for (var k = 0; k < 52; k++) {
      var sp = 180 + (k % 5) * 46;
      var bx = ((k * 97 + t * sp) % 520) - 70;
      var by = ((k * 61 + t * sp * 0.62) % 860) - 20;
      var len = 8 + (k % 4) * 5;
      g.strokeStyle = 'rgba(240,247,255,' + (0.35 + (k % 3) * 0.18).toFixed(2) + ')';
      g.lineWidth = 1.2 + (k % 3) * 0.6;
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx - len, by + len * 0.55); g.stroke();
    }
    g.restore();
  } else if (wId === 'warm') {
    g.save();
    g.globalCompositeOperation = 'lighter';
    var wg = g.createRadialGradient(300, 120, 20, 300, 120, 360);
    wg.addColorStop(0, 'rgba(255,196,110,.22)'); wg.addColorStop(0.6, 'rgba(255,170,90,.08)'); wg.addColorStop(1, 'rgba(255,170,90,0)');
    g.fillStyle = wg; g.fillRect(0, 0, W, H);
    // 따스한 햇살 살
    for (var r = 0; r < 4; r++) {
      g.fillStyle = 'rgba(255,220,150,' + (0.05 + 0.02 * Math.sin(t * 1.5 + r)).toFixed(3) + ')';
      g.beginPath(); g.moveTo(300, 100); g.lineTo(60 + r * 90, 470); g.lineTo(120 + r * 90, 470); g.closePath(); g.fill();
    }
    g.restore();
  }
}

function storyPortraitDraw(sc) {
  var cvs = $('storyPortrait'); if (!cvs) return;
  var g = cvs.getContext('2d');
  var w = cvs.width, h = cvs.height;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, w, h);
  // 배경 원형 무대
  var bg = g.createRadialGradient(w / 2, h * 0.52, 10, w / 2, h * 0.52, h * 0.62);
  bg.addColorStop(0, 'rgba(255,190,110,.34)');
  bg.addColorStop(0.55, 'rgba(120,70,40,.20)');
  bg.addColorStop(1, 'rgba(20,12,10,0)');
  g.fillStyle = bg;
  g.beginPath(); g.arc(w / 2, h * 0.52, h * 0.62, 0, 6.3); g.fill();
  var p = sc.portrait;
  g.save();
  if (p === 'narrator' || !p || STORY_PORTRAITS.indexOf(p) === -1) {
    g.font = '900 ' + Math.round(h * 0.46) + 'px ' + FONT;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffe9b8';
    g.shadowColor = 'rgba(255,170,80,.8)'; g.shadowBlur = 26;
    g.fillText(sc.emoji || '❄️', w / 2, h * 0.52);
    g.restore();
    return;
  }
  g.translate(w / 2, h - 6);
  g.scale(1.32, 1.32);
  var dummy = { phase: 0.7, bubblePop: 1 };
  if (p === 'sunok') drawGrandma(g, 0.4, 'smile', false, dummy);
  else if (p === 'jiwoo') drawStudent(g, 0.4, 'smile', false, dummy);
  else if (p === 'minsu') drawOffice(g, 0.4, 'smile', false, dummy);
  else if (p === 'couple') drawCouple(g, 0.4, 'smile', false, dummy);
  else if (p === 'theo') drawYoutuber(g, 0.4, 'smile', false, dummy);
  else if (p === 'doyun') drawDoyun(g, 0.4, 'smile', false, dummy);
  g.restore();
}

function farmCropById(id) { for (var i = 0; i < FARM_CROPS.length; i++) if (FARM_CROPS[i].id === id) return FARM_CROPS[i]; return null; }

function farmPlotRect(i) {
  var col = i % 2, row = (i / 2) | 0;
  return { x: 22 + col * 178, y: 150 + row * 196, w: 166, h: 178 };
}

function drawFarmCropArt(g, crop, t, ripe) {
  var sway = Math.sin(t * 2 + (crop === 'wheat' ? 0 : 1.4)) * 3;
  if (crop === 'wheat') {
    for (var i = -2; i <= 2; i++) {
      var x = i * 13, h = 58 - Math.abs(i) * 6;
      g.strokeStyle = '#c9a43c'; g.lineWidth = 3.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, 26); g.quadraticCurveTo(x + i * 1.5 + sway, 0, x + sway * 1.6, -h + 26); g.stroke();
      g.fillStyle = ripe ? '#ffe37a' : '#e8c86a';
      for (var k = 0; k < 4; k++) {
        g.beginPath(); g.ellipse(x + sway * 1.6 + (k % 2 ? 4 : -4), -h + 30 + k * 9, 4.5, 6.5, k % 2 ? 0.5 : -0.5, 0, 6.3); g.fill();
      }
    }
  } else if (crop === 'redbean') {
    g.fillStyle = '#3f6a3a';
    g.beginPath(); g.ellipse(0, 6, 44, 26, 0, 0, 6.3); g.fill();
    g.fillStyle = '#5a8a4a';
    g.beginPath(); g.ellipse(-14, 0, 26, 20, -0.3, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(16, 2, 24, 18, 0.4, 0, 6.3); g.fill();
    var pods = [[-22, -6], [-4, -14], [16, -8], [26, 4], [-30, 8], [4, 6]];
    for (var p = 0; p < pods.length; p++) {
      g.fillStyle = ripe ? '#d9503c' : '#a8483a';
      g.save(); g.translate(pods[p][0], pods[p][1]); g.rotate(p * 0.5);
      g.beginPath(); g.ellipse(0, 0, 10, 4.5, 0, 0, 6.3); g.fill();
      g.fillStyle = '#ffe0b0'; g.beginPath(); g.arc(0, 0, 1.6, 0, 6.3); g.fill();
      g.restore();
    }
  } else if (crop === 'sweetpotato') {
    g.fillStyle = '#5a4226'; g.beginPath(); g.ellipse(0, 18, 44, 16, 0, 0, 6.3); g.fill();
    g.fillStyle = '#4a8a4a';
    for (var s = -2; s <= 2; s++) {
      g.save(); g.translate(s * 14, 8); g.rotate(s * 0.35 + sway * 0.01);
      g.beginPath(); g.ellipse(0, -12, 9, 17, 0, 0, 6.3); g.fill();
      g.restore();
    }
    g.fillStyle = ripe ? '#b062c9' : '#8a5a9a';
    g.beginPath(); g.ellipse(-20, 22, 14, 9, 0.2, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(18, 24, 15, 9, -0.2, 0, 6.3); g.fill();
  } else if (crop === 'chestnut') {
    g.strokeStyle = '#6a4a2a'; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 28); g.lineTo(0, -24); g.stroke();
    g.strokeStyle = '#7a5a36'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(-20, -18); g.stroke();
    g.beginPath(); g.moveTo(0, -8); g.lineTo(20, -26); g.stroke();
    g.fillStyle = '#3f6a3a';
    g.beginPath(); g.ellipse(-22, -20, 17, 11, 0.5, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(22, -28, 17, 11, -0.5, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(0, -34, 18, 11, 0, 0, 6.3); g.fill();
    var nuts = [[-18, 8], [14, 12], [0, 20]];
    for (var n = 0; n < nuts.length; n++) {
      g.fillStyle = ripe ? '#a85a22' : '#7a4a22';
      g.beginPath(); g.ellipse(nuts[n][0], nuts[n][1], 9, 8, 0, 0, 6.3); g.fill();
      g.fillStyle = '#e9c88a'; g.beginPath(); g.ellipse(nuts[n][0], nuts[n][1] + 3, 6, 4, 0, 0, 3.14); g.fill();
    }
  }
}

function drawFarmPlot(g, i, t) {
  var p = G.save.field[i], r = farmPlotRect(i);
  var cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  // 나무 화단
  g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.roundRect(r.x + 4, r.y + 8, r.w, r.h, 16); g.fill();
  var wood = g.createLinearGradient(0, r.y, 0, r.y + r.h);
  wood.addColorStop(0, '#8a5a34'); wood.addColorStop(0.5, '#6a4224'); wood.addColorStop(1, '#4a2c16');
  g.fillStyle = wood; g.beginPath(); g.roundRect(r.x, r.y, r.w, r.h, 16); g.fill();
  g.strokeStyle = 'rgba(30,16,8,.6)'; g.lineWidth = 2; g.stroke();
  // 흙
  var soil = g.createLinearGradient(0, r.y + 26, 0, r.y + r.h - 8);
  soil.addColorStop(0, '#4a3220'); soil.addColorStop(0.5, '#3a2617'); soil.addColorStop(1, '#2a1a0e');
  g.fillStyle = soil; g.beginPath(); g.roundRect(r.x + 9, r.y + 30, r.w - 18, r.h - 40, 10); g.fill();
  // 흙 고랑
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1.5;
  for (var k = 0; k < 3; k++) { g.beginPath(); g.moveTo(r.x + 18, r.y + 62 + k * 34); g.quadraticCurveTo(cx, r.y + 68 + k * 34, r.x + r.w - 18, r.y + 62 + k * 34); g.stroke(); }

  if (!p.crop) {
    g.fillStyle = 'rgba(255,235,200,.5)'; g.font = '800 12px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('＋ 탭해서 심기', cx, r.y + 32);
    g.font = '900 26px ' + FONT; g.fillStyle = 'rgba(255,235,200,.28)';
    g.fillText(FARM_CROPS[FARM.sel].emoji, cx, cy + 16);
    return;
  }
  var cr = farmCropById(p.crop);
  var ripe = p.grow >= 100;
  var sc = 0.35 + 0.65 * Math.min(1, p.grow / 100);
  // 이름표
  g.fillStyle = 'rgba(20,12,8,.72)'; g.beginPath(); g.roundRect(r.x + 8, r.y + 7, r.w - 16, 20, 8); g.fill();
  g.fillStyle = '#ffe7c2'; g.font = '800 11px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(cr.emoji + ' ' + cr.name + (p.ripeDays >= 1 ? ' · ★황금 대기' : ''), cx, r.y + 17.5);

  // 작물 그림
  g.save();
  g.translate(cx, r.y + 112);
  if (ripe) {
    var pul = 0.5 + 0.5 * Math.sin(t * 5 + i);
    g.save(); g.globalCompositeOperation = 'lighter';
    var gl = g.createRadialGradient(0, -14, 4, 0, -14, 68);
    gl.addColorStop(0, (p.ripeDays >= 1 ? 'rgba(255,225,90,' : 'rgba(255,210,120,') + (0.36 + 0.24 * pul).toFixed(2) + ')');
    gl.addColorStop(1, 'rgba(255,200,80,0)');
    g.fillStyle = gl; g.beginPath(); g.arc(0, -14, 68, 0, 6.3); g.fill();
    g.restore();
  }
  g.scale(sc, sc);
  drawFarmCropArt(g, p.crop, t, ripe);
  g.restore();

  // 진행 바
  var bx = r.x + 16, by = r.y + r.h - 22, bw = r.w - 32, bh = 9;
  g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.roundRect(bx, by, bw, bh, 4.5); g.fill();
  var fg = ripe ? '#ffd84a' : '#7dd66a';
  g.fillStyle = fg; g.beginPath(); g.roundRect(bx, by, Math.max(5, bw * Math.min(1, p.grow / 100)), bh, 4.5); g.fill();
  g.fillStyle = '#fff'; g.font = '800 10px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  var lbl = ripe ? (p.ripeDays >= 1 ? '✨ 황금 수확! 탭!' : '수확 가능! 탭 (하루 더 묵히면 ★)') : (p.wateredDay === G.day ? Math.round(p.grow) + '% · 물 줌 ✓' : Math.round(p.grow) + '% · 💧 탭 물주기');
  g.fillStyle = ripe ? '#fff3b0' : '#e8f0ff';
  g.fillText(lbl, cx, by - 10);
}

function expHash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

function drawExpSky(g, z, t, cam) {
  var sky = g.createLinearGradient(0, 0, 0, EXP_GROUND + 20);
  sky.addColorStop(0, z.sky[0]); sky.addColorStop(0.55, z.sky[1]); sky.addColorStop(1, z.sky[2]);
  g.fillStyle = sky; g.fillRect(0, 0, W, EXP_VIEW_BOTTOM);
  // 해/달
  var sx = z.mode === 'dock' ? 300 : 86, sy = z.mode === 'dock' ? 470 : (z.mode === 'catch' ? 190 : 210);
  g.save(); g.globalCompositeOperation = 'lighter';
  var gr = g.createRadialGradient(sx, sy, 4, sx, sy, 130);
  gr.addColorStop(0, z.mode === 'dock' ? 'rgba(255,200,140,.85)' : 'rgba(255,240,200,.7)');
  gr.addColorStop(0.3, z.mode === 'dock' ? 'rgba(255,140,90,.35)' : 'rgba(255,220,160,.25)');
  gr.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 130, 0, 6.3); g.fill();
  g.restore();
  g.fillStyle = z.mode === 'dock' ? '#ffd9a8' : '#fff3d0'; g.beginPath(); g.arc(sx, sy, z.mode === 'dock' ? 34 : 26, 0, 6.3); g.fill();
  // 구름
  for (var i = 0; i < 4; i++) {
    var cxp = ((i * 137 + 40 - cam * 0.12 - t * 6) % 520 + 520) % 520 - 60;
    var cyp = 150 + i * 26 + (z.mode === 'dock' ? 120 : 0);
    g.fillStyle = 'rgba(255,255,255,' + (0.10 + i * 0.02).toFixed(2) + ')';
    g.beginPath(); g.ellipse(cxp, cyp, 52, 14, 0, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(cxp + 26, cyp - 8, 32, 12, 0, 0, 6.3); g.fill();
  }
}

function drawExpFar(g, z, t, cam) {
  var base = EXP_GROUND - 24;
  if (z.deco === 'dock') {
    // 바다 + 먼 섬
    var sea = g.createLinearGradient(0, 360, 0, EXP_GROUND + 40);
    sea.addColorStop(0, '#3a2d62'); sea.addColorStop(0.5, '#2b3d6e'); sea.addColorStop(1, '#1f2c52');
    g.fillStyle = sea; g.fillRect(0, 380, W, 200);
    // 달빛 반사
    g.save(); g.globalCompositeOperation = 'lighter';
    for (var r = 0; r < 9; r++) {
      g.fillStyle = 'rgba(255,170,120,' + (0.22 - r * 0.02).toFixed(2) + ')';
      g.beginPath(); g.ellipse(300 + Math.sin(t * 1.5 + r) * 8, 400 + r * 16, 34 - r * 2.4, 3.2, 0, 0, 6.3); g.fill();
    }
    g.restore();
    g.fillStyle = '#241c40';
    g.beginPath(); g.moveTo(40, 382); g.quadraticCurveTo(120, 344, 200, 380); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(220, 382); g.quadraticCurveTo(280, 356, 350, 382); g.closePath(); g.fill();
    return;
  }
  // 먼 산/언덕 (패럴랙스)
  var off = (cam * 0.25) % 260;
  g.fillStyle = z.far;
  g.beginPath(); g.moveTo(-60, EXP_VIEW_BOTTOM);
  for (var k = -1; k < 4; k++) {
    var hx = k * 260 - off;
    var hh = 360 + expHash(k + 3) * 60;
    g.quadraticCurveTo(hx + 70, hh, hx + 130, 470);
    g.quadraticCurveTo(hx + 190, hh + 20, hx + 260, 500);
  }
  g.lineTo(W + 80, EXP_VIEW_BOTTOM); g.closePath(); g.fill();
  // 눈 덮인 봉우리
  g.fillStyle = 'rgba(236,244,255,.5)';
  for (var m = 0; m < 4; m++) {
    var mx = m * 260 - off + 130;
    if (mx < -70 || mx > W + 70) continue;
    g.beginPath(); g.moveTo(mx - 46, 474); g.quadraticCurveTo(mx - 16, 420, mx, 410); g.quadraticCurveTo(mx + 18, 424, mx + 46, 476); g.quadraticCurveTo(mx, 456, mx - 46, 474); g.fill();
  }
}

function drawExpNear(g, z, t, cam) {
  var base = EXP_GROUND;
  if (z.deco === 'dock') {
    // 부두 말뚝 & 배
    var off = (cam * 0.6) % 200;
    g.fillStyle = '#1c2540';
    for (var i = -1; i < 4; i++) {
      var px = i * 200 - off;
      g.fillRect(px + 30, base - 6, 12, 66);
      g.fillStyle = 'rgba(255,200,120,.25)'; g.beginPath(); g.arc(px + 36, base - 10, 12, 0, 6.3); g.fill();
      g.fillStyle = '#1c2540';
      g.fillRect(px + 130, base - 6, 12, 66);
    }
    return;
  }
  var off2 = (cam * 0.6) % 150;
  if (z.deco === 'field' || z.deco === 'hill') {
    for (var k = -1; k < 4; k++) {
      var tx = k * 150 - off2;
      g.fillStyle = z.near;
      g.beginPath(); g.ellipse(tx + 40, base - 20, 46, 30, 0, 0, 6.3); g.fill();
      g.beginPath(); g.ellipse(tx + 100, base - 10, 36, 24, 0, 0, 6.3); g.fill();
    }
  } else if (z.deco === 'forest') {
    for (var f = -1; f < 4; f++) {
      var fx = f * 150 - off2;
      g.fillStyle = '#1c2c28';
      g.fillRect(fx + 44, base - 130, 16, 132);
      g.fillStyle = '#24382f';
      g.beginPath(); g.ellipse(fx + 52, base - 150, 62, 44, 0, 0, 6.3); g.fill();
      g.beginPath(); g.ellipse(fx + 20, base - 122, 38, 28, 0, 0, 6.3); g.fill();
      g.beginPath(); g.ellipse(fx + 88, base - 126, 38, 28, 0, 0, 6.3); g.fill();
    }
  }
}

function drawExpGround(g, z, t, cam) {
  if (z.deco === 'dock') {
    // 부두 나무 판자
    var y0 = EXP_GROUND - 8;
    var pg = g.createLinearGradient(0, y0, 0, EXP_VIEW_BOTTOM);
    pg.addColorStop(0, '#8a6a44'); pg.addColorStop(0.25, '#6a4e30'); pg.addColorStop(1, '#3a2a18');
    g.fillStyle = pg; g.fillRect(0, y0, W, EXP_VIEW_BOTTOM - y0);
    g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 1.5;
    var off = cam % 46;
    for (var i = -1; i < 12; i++) { g.beginPath(); g.moveTo(i * 46 - off, y0); g.lineTo(i * 46 - off - 10, EXP_VIEW_BOTTOM); g.stroke(); }
    g.fillStyle = 'rgba(255,220,160,.25)'; g.fillRect(0, y0, W, 2.5);
    return;
  }
  var gr = g.createLinearGradient(0, EXP_GROUND, 0, EXP_VIEW_BOTTOM);
  gr.addColorStop(0, z.ground); gr.addColorStop(1, z.ground2);
  g.fillStyle = gr; g.fillRect(0, EXP_GROUND, W, EXP_VIEW_BOTTOM - EXP_GROUND);
  g.fillStyle = 'rgba(255,240,210,.28)'; g.fillRect(0, EXP_GROUND, W, 3);
  // 작은 풀/자갈 텍스처
  for (var k = 0; k < 34; k++) {
    var wx = k * 41 + expHash(k) * 30;
    var sx = wx - cam;
    if (sx < -10 || sx > W + 10) continue;
    g.fillStyle = 'rgba(0,0,0,.16)';
    g.beginPath(); g.ellipse(sx, EXP_GROUND + 14 + expHash(k + 50) * 30, 5 + expHash(k + 9) * 5, 2, 0, 0, 6.3); g.fill();
  }
}

function drawExpDeco(g, ex, t, cam) {
  var z = ex.zone;
  if (z.deco === 'forest') {
    // 원경 밤나무 줄기 (노드 뒤)
    g.fillStyle = 'rgba(20,30,28,.7)';
    var xs = [60, 190, 320];
    for (var i = 0; i < xs.length; i++) {
      g.fillRect(xs[i] - 9, 300, 18, EXP_GROUND - 300);
      g.fillStyle = 'rgba(255,180,90,.35)'; g.beginPath(); g.arc(xs[i], 330 + Math.sin(t * 1.5 + i) * 2, 8, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(20,30,28,.7)';
    }
  } else if (z.deco === 'field') {
    // 밭 두둑 & 울타리
    for (var k = 0; k < 26; k++) {
      var wx = k * 62 + 10, sx = wx - cam;
      if (sx < -30 || sx > W + 30) continue;
      g.fillStyle = 'rgba(60,40,22,.5)';
      g.beginPath(); g.ellipse(sx, EXP_GROUND + 22, 30, 8, 0, 0, 6.3); g.fill();
      g.fillStyle = '#4a3620';
      g.fillRect(sx - 3, EXP_GROUND - 34, 6, 34);
      if (k % 2 === 0) { g.fillRect(sx + 28, EXP_GROUND - 30, 5, 30); g.fillRect(sx - 3, EXP_GROUND - 24, 36, 4); }
    }
  } else if (z.deco === 'hill') {
    for (var m = 0; m < 20; m++) {
      var hx = m * 78 + 20, hs = hx - cam;
      if (hs < -40 || hs > W + 40) continue;
      g.fillStyle = 'rgba(40,26,14,.45)';
      g.beginPath(); g.ellipse(hs, EXP_GROUND + 26, 40, 11, 0, 0, 6.3); g.fill();
      g.fillStyle = 'rgba(110,160,90,.5)';
      for (var l = -1; l <= 1; l++) { g.beginPath(); g.ellipse(hs + l * 16, EXP_GROUND + 12, 6, 10, l * 0.3, 0, 6.3); g.fill(); }
    }
  } else if (z.deco === 'dock') {
    // 장터 등불
    for (var d = 0; d < 14; d++) {
      var dx = d * 92 + 40, ds = dx - cam;
      if (ds < -20 || ds > W + 20) continue;
      g.strokeStyle = '#1a1a2a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ds, EXP_GROUND - 10); g.lineTo(ds, EXP_GROUND - 110); g.stroke();
      g.fillStyle = 'rgba(255,170,90,.9)'; g.beginPath(); g.arc(ds + 10, EXP_GROUND - 104, 10, 0, 6.3); g.fill();
      g.save(); g.globalCompositeOperation = 'lighter';
      var lg = g.createRadialGradient(ds + 10, EXP_GROUND - 104, 2, ds + 10, EXP_GROUND - 104, 46);
      lg.addColorStop(0, 'rgba(255,180,90,.4)'); lg.addColorStop(1, 'rgba(255,180,90,0)');
      g.fillStyle = lg; g.beginPath(); g.arc(ds + 10, EXP_GROUND - 104, 46, 0, 6.3); g.fill();
      g.restore();
    }
  }
}

function drawExpPod(g, n, sx, t, near) {
  var gy = EXP_GROUND;
  // 밭 포기
  g.fillStyle = '#2f5a36';
  g.beginPath(); g.ellipse(sx, gy - 2, 22, 14, 0, 0, 6.3); g.fill();
  g.fillStyle = '#3f7a44';
  g.beginPath(); g.ellipse(sx - 10, gy - 10, 12, 10, -0.3, 0, 6.3); g.fill();
  g.beginPath(); g.ellipse(sx + 11, gy - 9, 12, 10, 0.3, 0, 6.3); g.fill();
  if (n.state === 'taken') return;
  if (n.state === 'stolen') { g.fillStyle = 'rgba(220,200,180,.4)'; g.font = '700 10px ' + FONT; g.textAlign = 'center'; g.fillText('텅~', sx, gy - 34); return; }
  var sw = Math.sin(t * 2.4 + n.ph) * 3;
  var isG = n.grade === 'golden', isS = n.grade === 'special';
  var col = isG ? '#ffd84a' : isS ? '#ff9c3c' : '#b8493a';
  if (isG || isS) {
    g.save(); g.globalCompositeOperation = 'lighter';
    var pul = 0.5 + 0.5 * Math.sin(t * 5 + n.ph);
    var rg = g.createRadialGradient(sx, gy - 40, 2, sx, gy - 40, isG ? 54 : 40);
    rg.addColorStop(0, (isG ? 'rgba(255,225,90,' : 'rgba(255,150,60,') + (0.4 + 0.25 * pul).toFixed(2) + ')');
    rg.addColorStop(1, 'rgba(255,200,80,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(sx, gy - 40, isG ? 54 : 40, 0, 6.3); g.fill();
    g.restore();
  }
  // 꼬투리
  g.save(); g.translate(sx + sw, gy - 36); g.rotate(-0.5 + Math.sin(t * 2 + n.ph) * 0.1);
  var L = isG ? 26 : isS ? 23 : 19;
  g.fillStyle = col;
  g.beginPath(); g.ellipse(0, 0, L, L * 0.42, 0, 0, 6.3); g.fill();
  g.strokeStyle = 'rgba(60,20,10,.55)'; g.lineWidth = 1.4; g.stroke();
  g.fillStyle = isG ? '#fff6c8' : '#ffd9b0';
  for (var k = -1; k <= 1; k++) { g.beginPath(); g.arc(k * (L * 0.5), 0, isG ? 3.6 : 3, 0, 6.3); g.fill(); }
  if (isG) {
    var pulz = 0.5 + 0.5 * Math.sin(t * 6 + n.ph);
    g.strokeStyle = 'rgba(255,245,180,' + (0.4 + 0.5 * pulz).toFixed(2) + ')'; g.lineWidth = 2;
    g.beginPath(); g.ellipse(0, 0, L + 6, L * 0.5 + 5, 0, 0, 6.3); g.stroke();
  }
  g.restore();
  // 등급 표시
  if (isG) { g.fillStyle = '#ffe14d'; g.font = '900 10px ' + FONT; g.textAlign = 'center'; g.fillText('★황금 통팥', sx, gy - 70); }
  else if (isS) { g.fillStyle = '#ffc27a'; g.font = '800 9.5px ' + FONT; g.textAlign = 'center'; g.fillText('✦특급 꼬투리', sx, gy - 68); }
  if (near) drawExpPrompt(g, sx, gy - 84, t);
}

function drawExpMound(g, n, sx, t, near) {
  var gy = EXP_GROUND;
  if (n.state === 'done') {
    g.fillStyle = 'rgba(30,18,10,.6)'; g.beginPath(); g.ellipse(sx, gy + 2, 26, 10, 0, 0, 6.3); g.fill();
    g.fillStyle = 'rgba(210,190,160,.35)'; g.font = '700 10px ' + FONT; g.textAlign = 'center'; g.fillText('다 캤음', sx, gy - 16);
    return;
  }
  var isG = n.tier === 'gold';
  if (isG) {
    g.save(); g.globalCompositeOperation = 'lighter';
    var pul = 0.5 + 0.5 * Math.sin(t * 5 + n.ph);
    var rg = g.createRadialGradient(sx, gy - 8, 2, sx, gy - 8, 56);
    rg.addColorStop(0, 'rgba(255,220,90,' + (0.36 + 0.24 * pul).toFixed(2) + ')'); rg.addColorStop(1, 'rgba(255,200,80,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(sx, gy - 8, 56, 0, 6.3); g.fill();
    g.restore();
  }
  var mg = g.createLinearGradient(0, gy - 34, 0, gy + 8);
  mg.addColorStop(0, isG ? '#c99a3a' : '#8a6038'); mg.addColorStop(1, isG ? '#7a5418' : '#4a3018');
  g.fillStyle = mg;
  g.beginPath(); g.moveTo(sx - 34, gy + 6); g.quadraticCurveTo(sx - 22, gy - 34, sx, gy - 36); g.quadraticCurveTo(sx + 22, gy - 34, sx + 34, gy + 6); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(30,16,8,.5)'; g.lineWidth = 1.4; g.stroke();
  // 고구마 잎
  g.fillStyle = isG ? '#8fd65a' : '#5a9a4a';
  for (var i = -1; i <= 1; i++) {
    g.save(); g.translate(sx + i * 10, gy - 30); g.rotate(i * 0.5 + Math.sin(t * 2 + n.ph) * 0.08);
    g.beginPath(); g.ellipse(0, -8, 6, 11, 0, 0, 6.3); g.fill();
    g.restore();
  }
  // 삽/표시
  g.fillStyle = '#ffe0a8'; g.font = '800 9.5px ' + FONT; g.textAlign = 'center';
  g.fillText(isG ? '👑 왕고구마 밭' : '🍠 고구마 밭', sx, gy - 56);
  if (near) drawExpPrompt(g, sx, gy - 78, t);
}

function drawExpCrate(g, n, sx, t, near) {
  var gy = EXP_GROUND;
  var ing = INGREDIENTS[n.ing];
  var y = gy - 36;
  if (n.state === 'taken') {
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(sx, gy + 2, 24, 8, 0, 0, 6.3); g.fill();
    return;
  }
  if (n.grade !== 'normal') {
    g.save(); g.globalCompositeOperation = 'lighter';
    var pul = 0.5 + 0.5 * Math.sin(t * 5 + n.ph);
    var rg = g.createRadialGradient(sx, y, 2, sx, y, 48);
    rg.addColorStop(0, 'rgba(255,225,120,' + (0.3 + 0.22 * pul).toFixed(2) + ')'); rg.addColorStop(1, 'rgba(255,200,80,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(sx, y, 48, 0, 6.3); g.fill();
    g.restore();
  }
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(sx, gy + 4, 28, 9, 0, 0, 6.3); g.fill();
  var cg = g.createLinearGradient(0, y - 24, 0, y + 24);
  cg.addColorStop(0, '#b9854e'); cg.addColorStop(1, '#7a5228');
  g.fillStyle = cg; g.beginPath(); g.roundRect(sx - 26, y - 22, 52, 46, 6); g.fill();
  g.strokeStyle = 'rgba(50,28,10,.6)'; g.lineWidth = 1.6; g.stroke();
  g.strokeStyle = 'rgba(60,34,12,.45)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(sx - 26, y - 6); g.lineTo(sx + 26, y - 6); g.moveTo(sx - 26, y + 10); g.lineTo(sx + 26, y + 10); g.stroke();
  g.font = '900 22px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ing.emoji, sx, y + 1);
  g.font = '800 9.5px ' + FONT; g.fillStyle = n.grade === 'special' ? '#ffb347' : '#ffe6c2';
  g.fillText((n.grade === 'special' ? '✦특급 ' : '') + ing.name, sx, y - 32);
  if (near) drawExpPrompt(g, sx, y - 50, t);
}

function drawExpMerchant(g, n, sx, t, near) {
  var gy = EXP_GROUND;
  var ing = INGREDIENTS[n.ing];
  if (n.state === 'done') {
    g.fillStyle = 'rgba(220,210,190,.4)'; g.font = '700 10px ' + FONT; g.textAlign = 'center'; g.fillText('거래 완료', sx, gy - 70);
    return;
  }
  // 좌판
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(sx, gy + 4, 38, 10, 0, 0, 6.3); g.fill();
  // 천막
  g.fillStyle = n.ing === 'vanilla' ? '#e8d9a8' : '#d9a43c';
  g.beginPath(); g.moveTo(sx - 40, gy - 62); g.lineTo(sx + 40, gy - 62); g.lineTo(sx + 32, gy - 86); g.lineTo(sx - 32, gy - 86); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(60,30,10,.55)'; g.lineWidth = 1.6; g.stroke();
  g.fillStyle = '#6a4a2a'; g.fillRect(sx - 36, gy - 62, 4, 66); g.fillRect(sx + 32, gy - 62, 4, 66);
  // 상인 (작은 사람)
  g.fillStyle = '#3a5a7a'; g.beginPath(); g.roundRect(sx - 14, gy - 40, 28, 40, 8); g.fill();
  g.fillStyle = '#f6d0ad'; g.beginPath(); g.arc(sx, gy - 52, 14, 0, 6.3); g.fill();
  g.fillStyle = '#8a3b2a'; g.beginPath(); g.ellipse(sx, gy - 62, 18, 6, 0, 0, 6.3); g.fill();
  g.fillStyle = '#2b1a12'; g.beginPath(); g.arc(sx - 5, gy - 51, 1.8, 0, 6.3); g.fill(); g.beginPath(); g.arc(sx + 5, gy - 51, 1.8, 0, 6.3); g.fill();
  // 좌판 위 물건
  g.fillStyle = '#8a5a2a'; g.beginPath(); g.roundRect(sx - 30, gy - 18, 60, 16, 4); g.fill();
  g.font = '900 16px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ing.emoji + ing.emoji, sx, gy - 24);
  // 간판
  g.fillStyle = 'rgba(20,12,8,.78)'; g.beginPath(); g.roundRect(sx - 42, gy - 112, 84, 20, 8); g.fill();
  g.fillStyle = '#ffe7b8'; g.font = '800 10.5px ' + FONT; g.textAlign = 'center';
  g.fillText('🤝 ' + n.name, sx, gy - 101.5);
  if (near) drawExpPrompt(g, sx, gy - 126, t);
}

function drawExpPrompt(g, sx, sy, t) {
  var yo = Math.sin(t * 6) * 3;
  g.fillStyle = 'rgba(255,240,200,.92)'; g.font = '900 16px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('▼', sx, sy + yo);
}

function drawExpMoles(g, ex, t, cam) {
  for (var i = 0; i < ex.holes.length; i++) {
    var h = ex.holes[i], sx = h.x - cam;
    if (sx < -50 || sx > W + 50) continue;
    var gy = EXP_GROUND;
    // 구멍
    g.fillStyle = 'rgba(24,14,8,.85)'; g.beginPath(); g.ellipse(sx, gy + 4, 20, 7, 0, 0, 6.3); g.fill();
    g.strokeStyle = 'rgba(120,90,50,.7)'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(sx, gy + 4, 24, 9, 0, Math.PI, 0); g.stroke();
    if (h.state === 'tele') {
      var k = h.t / 0.68;
      g.fillStyle = 'rgba(150,110,60,.85)';
      for (var p = 0; p < 4; p++) {
        var px = sx + (p - 1.5) * 9, py = gy - 2 - Math.abs(Math.sin(k * 3.14 + p)) * 14 * k;
        g.beginPath(); g.arc(px, py, 3 + (p % 2), 0, 6.3); g.fill();
      }
      g.fillStyle = 'rgba(255,210,120,.9)'; g.font = '900 11px ' + FONT; g.textAlign = 'center';
      g.fillText('!', sx, gy - 42);
    } else if (h.state === 'up') {
      var rise = Math.min(1, h.t / 0.14);
      g.save(); g.translate(sx, gy + 4); g.scale(1, rise);
      // 두더지 몸
      g.fillStyle = '#5a3d26'; g.beginPath(); g.ellipse(0, -16, 17, 20, 0, 0, 6.3); g.fill();
      g.fillStyle = '#c98b6a'; g.beginPath(); g.ellipse(0, -14, 9, 12, 0, 0, 6.3); g.fill();
      g.fillStyle = '#5a3d26'; g.beginPath(); g.arc(0, -28, 12, 0, 6.3); g.fill();
      g.fillStyle = '#ff9aa0'; g.beginPath(); g.arc(0, -24, 4, 0, 6.3); g.fill();
      g.fillStyle = '#1a1008'; g.beginPath(); g.arc(-4.5, -31, 1.8, 0, 6.3); g.fill(); g.beginPath(); g.arc(4.5, -31, 1.8, 0, 6.3); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-6, -20); g.lineTo(-3, -16); g.lineTo(0, -20); g.lineTo(3, -16); g.lineTo(6, -20); g.closePath(); g.fill();
      g.restore();
      if (h.t < 0.5) { g.strokeStyle = 'rgba(255,120,90,' + (0.7 * (1 - h.t / 0.5)).toFixed(2) + ')'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(sx, gy - 12, 32, 26, 0, 0, 6.3); g.stroke(); }
    }
  }
}

function drawExpMagpie(g, ex, t, cam) {
  var m = ex.magpie;
  if (m.state === 'idle' || !m.target) return;
  var tx = m.target.x - cam, ty = EXP_GROUND - 56;
  if (m.state === 'swoop') {
    var k = clamp(m.t / m.dur, 0, 1);
    // 경고 표시
    if (m.target.state === 'idle') {
      g.strokeStyle = 'rgba(255,120,150,' + (0.5 + 0.4 * Math.sin(t * 14)).toFixed(2) + ')'; g.lineWidth = 2.5;
      g.beginPath(); g.ellipse(tx, ty, 26, 22, 0, 0, 6.3); g.stroke();
      g.fillStyle = '#ffd0e0'; g.font = '900 15px ' + FONT; g.textAlign = 'center'; g.fillText('!', tx + 24, ty - 22 + Math.sin(t * 10) * 2);
    }
    var fx = 420 - (420 - tx) * k, fy = 130 + (ty - 130) * k - Math.sin(k * Math.PI) * 60;
    drawExpBird(g, fx, fy, t, -1);
  } else if (m.state === 'leave') {
    var k2 = clamp(m.t / 0.7, 0, 1);
    drawExpBird(g, tx + k2 * 160, ty - k2 * 150, t, 1);
  }
}

function drawExpBird(g, x, y, t, dir) {
  g.save(); g.translate(x, y); g.scale(dir, 1);
  var flap = Math.sin(t * 22) * 0.7;
  g.fillStyle = '#1c1c26';
  g.beginPath(); g.ellipse(0, 0, 14, 8, 0, 0, 6.3); g.fill();
  g.beginPath(); g.moveTo(-10, 0); g.lineTo(-30, 4); g.lineTo(-12, 5); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(2, -2); g.quadraticCurveTo(-6, -18 - flap * 10, -16, -6); g.quadraticCurveTo(-4, -4, 2, -2); g.fill();
  g.beginPath(); g.moveTo(2, -2); g.quadraticCurveTo(12, -18 - flap * 10, 20, -4); g.quadraticCurveTo(8, -2, 2, -2); g.fill();
  g.fillStyle = '#f0f0f0'; g.beginPath(); g.ellipse(6, 3, 6, 4, 0, 0, 6.3); g.fill();
  g.fillStyle = '#ffd24a'; g.beginPath(); g.moveTo(12, -1); g.lineTo(20, 1); g.lineTo(12, 3); g.closePath(); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(8, -2, 2, 0, 6.3); g.fill();
  g.fillStyle = '#000'; g.beginPath(); g.arc(9, -2, 1, 0, 6.3); g.fill();
  g.restore();
}

function drawExpFog(g, t) {
  for (var i = 0; i < 3; i++) {
    var y = 300 + i * 78;
    var fg = g.createLinearGradient(0, y - 34, 0, y + 34);
    fg.addColorStop(0, 'rgba(200,220,225,0)');
    fg.addColorStop(0.5, 'rgba(200,220,225,' + (0.10 + 0.03 * Math.sin(t * 0.7 + i)).toFixed(3) + ')');
    fg.addColorStop(1, 'rgba(200,220,225,0)');
    g.fillStyle = fg; g.fillRect(0, y - 34, W, 68);
  }
  // 반딧불
  g.save(); g.globalCompositeOperation = 'lighter';
  for (var k = 0; k < 8; k++) {
    var fx = (k * 53 + t * 14 * (0.6 + (k % 3) * 0.3)) % 400 - 5;
    var fy = 330 + ((k * 47) % 170) + Math.sin(t * 2 + k) * 12;
    var a = 0.35 + 0.45 * Math.max(0, Math.sin(t * 2.2 + k * 1.7));
    g.fillStyle = 'rgba(220,255,170,' + a.toFixed(2) + ')';
    g.beginPath(); g.arc(fx, fy, 2.2, 0, 6.3); g.fill();
  }
  g.restore();
}

function drawExpPlayer(g, ex, t, cam) {
  var p = ex.player, z = ex.zone;
  var sx = p.x - cam;
  var moving = (ex.hold !== 0 || p.targetX != null) && p.stun <= 0 && !ex.gauge;
  var bob = moving ? Math.abs(Math.sin(p.walk * 12)) * 4 : Math.sin(t * 2.4) * 1.2;
  var gy = EXP_GROUND;
  g.save();
  g.translate(sx, gy);
  // 그림자
  g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(0, 3, 20, 6, 0, 0, 6.3); g.fill();
  if (p.stun > 0) g.rotate(Math.sin(p.stun * 30) * 0.14);
  g.scale(p.dir, 1);
  var hip = -bob;
  // 다리
  g.strokeStyle = '#2a3550'; g.lineWidth = 7; g.lineCap = 'round';
  var legSw = moving ? Math.sin(p.walk * 12) * 8 : 0;
  g.beginPath(); g.moveTo(-5, hip - 30); g.lineTo(-5 - legSw, -2); g.stroke();
  g.beginPath(); g.moveTo(5, hip - 30); g.lineTo(5 + legSw, -2); g.stroke();
  // 코트
  var coat = g.createLinearGradient(0, hip - 74, 0, hip - 22);
  coat.addColorStop(0, '#5d8ad6'); coat.addColorStop(1, '#33589c');
  g.fillStyle = coat;
  g.beginPath(); g.roundRect(-17, hip - 76, 34, 52, 12); g.fill();
  g.strokeStyle = 'rgba(20,30,60,.5)'; g.lineWidth = 1.4; g.stroke();
  // 단추
  g.fillStyle = '#ffe1a0';
  g.beginPath(); g.arc(-2, hip - 58, 2.2, 0, 6.3); g.fill();
  g.beginPath(); g.arc(-2, hip - 44, 2.2, 0, 6.3); g.fill();
  // 목도리
  g.fillStyle = '#d94b34';
  g.beginPath(); g.roundRect(-16, hip - 82, 32, 12, 6); g.fill();
  g.beginPath(); g.roundRect(6, hip - 76, 9, 20, 4); g.fill();
  g.fillStyle = '#fff3e0';
  g.fillRect(8, hip - 62, 6, 3);
  // 팔 + 바구니
  g.strokeStyle = '#446db0'; g.lineWidth = 8; g.lineCap = 'round';
  g.beginPath(); g.moveTo(12, hip - 68); g.lineTo(24, hip - 46); g.stroke();
  // 바구니
  var total = ex.total;
  g.fillStyle = '#b9854e'; g.beginPath(); g.ellipse(26, hip - 36, 14, 9, 0, 0, 6.3); g.fill();
  g.strokeStyle = 'rgba(60,30,10,.7)'; g.lineWidth = 1.6; g.stroke();
  if (total > 0) {
    g.fillStyle = ex.golden > 0 ? '#ffd84a' : (ex.special > 0 ? '#ffb347' : '#b8493a');
    g.beginPath(); g.arc(26, hip - 44, 7, 0, 6.3); g.fill();
  }
  // 머리
  g.strokeStyle = '#446db0'; g.lineWidth = 8;
  g.beginPath(); g.moveTo(-12, hip - 68); g.lineTo(-20, hip - 48); g.stroke();
  // 얼굴
  g.fillStyle = '#f9d5b5'; g.beginPath(); g.arc(0, hip - 96, 17, 0, 6.3); g.fill();
  g.strokeStyle = 'rgba(60,30,16,.35)'; g.lineWidth = 1.2; g.stroke();
  // 니트 모자
  g.fillStyle = '#d94b34';
  g.beginPath(); g.arc(0, hip - 104, 18, Math.PI, 0); g.closePath(); g.fill();
  g.fillStyle = '#fff3e0'; g.beginPath(); g.roundRect(-18, hip - 108, 36, 8, 4); g.fill();
  g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(0, hip - 126, 6, 0, 6.3); g.fill();
  // 얼굴 표정
  g.fillStyle = '#2b1a12';
  if (p.stun > 0) {
    g.font = '900 12px ' + FONT; g.textAlign = 'center'; g.fillText('😵', 0, hip - 92);
  } else {
    g.beginPath(); g.arc(-6, hip - 98, 2.3, 0, 6.3); g.fill();
    g.beginPath(); g.arc(6, hip - 98, 2.3, 0, 6.3); g.fill();
    g.strokeStyle = '#2b1a12'; g.lineWidth = 1.8;
    g.beginPath(); g.arc(0, hip - 92, 5, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
    g.fillStyle = 'rgba(255,120,110,.34)';
    g.beginPath(); g.ellipse(-11, hip - 90, 3.4, 2.2, 0, 0, 6.3); g.fill();
    g.beginPath(); g.ellipse(11, hip - 90, 3.4, 2.2, 0, 0, 6.3); g.fill();
  }
  g.restore();
}

function drawExpGauge(g, ex, t) {
  var ga = ex.gauge; if (!ga) return;
  var node = ga.node;
  var isDig = ga.kind === 'dig';
  var px = 38, py = 188, pw = 314, ph = 100;
  g.save();
  g.fillStyle = 'rgba(12,10,22,.92)'; g.beginPath(); g.roundRect(px, py, pw, ph, 16); g.fill();
  g.strokeStyle = isDig ? '#ffd34a' : '#ffb86a'; g.lineWidth = 2.6; g.beginPath(); g.roundRect(px, py, pw, ph, 16); g.stroke();
  g.fillStyle = '#ffe9b8'; g.font = '900 15px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(isDig ? (node.tier === 'gold' ? '👑 왕고구마 — 캐기 타이밍!' : '⛏️ 꿀고구마 — 캐기 타이밍!') : '🤝 ' + node.name + ' — 흥정 타이밍!', px + pw / 2, py + 22);
  var bx = px + 20, by = py + 40, bw = pw - 40, bh = 22;
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.roundRect(bx, by, bw, bh, 8); g.fill();
  // 노랑(굿) 0.27~0.73, 초록(퍼펙트) 0.41~0.59
  g.fillStyle = 'rgba(255,200,70,.55)'; g.beginPath(); g.roundRect(bx + bw * 0.27, by + 2, bw * 0.46, bh - 4, 6); g.fill();
  g.save(); g.shadowColor = '#ffe14d'; g.shadowBlur = 10;
  g.fillStyle = 'rgba(120,235,120,.92)'; g.beginPath(); g.roundRect(bx + bw * 0.41, by + 2, bw * 0.18, bh - 4, 6); g.fill();
  g.restore();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.roundRect(bx, by, bw, bh, 8); g.stroke();
  // 마커
  var mx = bx + bw * ga.value;
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(mx - 3, by - 8, 6, bh + 16, 3); g.fill();
  g.fillStyle = '#ff8a3c'; g.beginPath(); g.arc(mx, by + bh / 2, 5, 0, 6.3); g.fill();
  var remain = Math.max(0, ga.dur - ga.t);
  g.fillStyle = '#ffe2a8'; g.font = '800 12.5px ' + FONT;
  g.fillText('초록 칸에서 멈춰라!  ⏳ ' + remain.toFixed(1) + 's', px + pw / 2, py + 82);
  // 안내
  g.fillStyle = '#c9d6ea'; g.font = '700 10.5px ' + FONT;
  g.fillText('아래 ' + (isDig ? '「⛏️ 멈춰!」' : '「🤝 흥정!」') + ' 버튼을 탭! (초록=황금 / 노랑=특급)', px + pw / 2, py + 96 - 2);
  g.restore();
}

function drawExpHUD(g, ex, t) {
  var z = ex.zone;
  // 상단 패널
  var bg = g.createLinearGradient(0, 0, 0, 100);
  bg.addColorStop(0, 'rgba(6,8,20,.92)'); bg.addColorStop(1, 'rgba(6,8,20,.72)');
  g.fillStyle = bg; g.fillRect(0, 0, W, 100);
  g.fillStyle = 'rgba(255,210,140,.25)'; g.fillRect(0, 100, W, 1);

  g.textAlign = 'left'; g.textBaseline = 'middle';
  g.font = '900 16px ' + FONT; g.fillStyle = '#ffe9c2';
  g.fillText(z.emoji + ' ' + z.name, 14, 24);
  g.font = '700 10px ' + FONT; g.fillStyle = '#c9b696';
  g.fillText(z.sub, 14, 42);

  // 종료 버튼
  var q = EXP_BTN.quit;
  g.fillStyle = 'rgba(30,20,14,.85)'; g.beginPath(); g.roundRect(q.x, q.y, q.w, q.h, 10); g.fill();
  g.strokeStyle = 'rgba(255,200,130,.55)'; g.lineWidth = 1.4; g.beginPath(); g.roundRect(q.x, q.y, q.w, q.h, 10); g.stroke();
  g.fillStyle = '#ffe6c2'; g.font = '800 11.5px ' + FONT; g.textAlign = 'center';
  g.fillText('🏁 마치기', q.x + q.w / 2, q.y + q.h / 2 + 0.5);

  // 시간 게이지
  var bx = 14, by = 56, bw = 362, bh = 14;
  g.fillStyle = 'rgba(10,14,26,.9)'; g.beginPath(); g.roundRect(bx, by, bw, bh, 7); g.fill();
  g.strokeStyle = 'rgba(255,210,150,.35)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(bx, by, bw, bh, 7); g.stroke();
  var tr = clamp(1 - ex.t / ex.dur, 0, 1);
  var tcol = tr > 0.4 ? '#7dd66a' : tr > 0.18 ? '#ffd351' : '#ff5a4a';
  if (tr > 0.005) {
    g.fillStyle = tcol; g.beginPath(); g.roundRect(bx + 2, by + 2, Math.max(5, (bw - 4) * tr), bh - 4, 5); g.fill();
  }
  var secs = Math.max(0, Math.ceil(ex.dur - ex.t));
  g.fillStyle = '#fff8ea'; g.font = '900 10.5px ' + FONT; g.textAlign = 'right';
  g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 4;
  g.fillText('⏱ 0:' + (secs < 10 ? '0' : '') + secs, bx + bw - 8, by + bh / 2 + 0.5);
  g.shadowBlur = 0;

  // 바구니 칩
  var tot = expBasketTotals(ex);
  var chips = [
    { label: '🧺 일반 ' + tot.n, color: '#e9d7b6' },
    { label: '✦ 특급 ' + tot.s, color: '#ffb347' },
    { label: '★ 황금 ' + tot.g, color: '#ffe14d' }
  ];
  var cx = 14;
  for (var i = 0; i < chips.length; i++) {
    g.font = '800 11px ' + FONT;
    var tw = g.measureText(chips[i].label).width + 20;
    g.fillStyle = 'rgba(20,14,26,.8)'; g.beginPath(); g.roundRect(cx, 76, tw, 20, 10); g.fill();
    g.strokeStyle = 'rgba(255,210,150,.25)'; g.lineWidth = 1; g.beginPath(); g.roundRect(cx, 76, tw, 20, 10); g.stroke();
    g.fillStyle = chips[i].color; g.textAlign = 'left';
    g.fillText(chips[i].label, cx + 10, 86.5);
    cx += tw + 6;
  }
}

function expBasketTotals(ex) {
  var n = 0, s = 0, gg = 0;
  for (var id in ex.basket) { n += ex.basket[id].n; s += ex.basket[id].s; gg += ex.basket[id].g; }
  return { n: n, s: s, g: gg };
}
    return {
      set: function (g, state) { ctx = g; G = state; },
      setPortraitCanvas: function (c) { __portraitCanvas = c; },
      EXP_ZONES: EXP_ZONES,
      api: {
        drawDoyun: drawDoyun,
        drawStallTierBack: drawStallTierBack,
        drawStallTierFront: drawStallTierFront,
        drawWeatherOverlay: drawWeatherOverlay,
        storyPortraitDraw: storyPortraitDraw,
        drawFarmPlot: drawFarmPlot,
        drawFarmCropArt: drawFarmCropArt,
        drawExpSky: drawExpSky,
        drawExpFar: drawExpFar,
        drawExpNear: drawExpNear,
        drawExpGround: drawExpGround,
        drawExpDeco: drawExpDeco,
        drawExpPod: drawExpPod,
        drawExpMound: drawExpMound,
        drawExpCrate: drawExpCrate,
        drawExpMerchant: drawExpMerchant,
        drawExpPrompt: drawExpPrompt,
        drawExpMoles: drawExpMoles,
        drawExpMagpie: drawExpMagpie,
        drawExpBird: drawExpBird,
        drawExpFog: drawExpFog,
        drawExpPlayer: drawExpPlayer,
        drawExpGauge: drawExpGauge,
        drawExpHUD: drawExpHUD
      }
    };
  })();

  // =====================================================================
  //  공통 렌더 유틸
  // =====================================================================
  function prep(canvas, w, h) {
    canvas.width = Math.round(w * DPR);
    canvas.height = Math.round(h * DPR);
    var g = canvas.getContext('2d');
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.clearRect(0, 0, w, h);
    return g;
  }

  // proto SVG 문자열을 캔버스에 래스터화 (로컬 data: URL — 외부 요청 아님)
  function svgToCanvas(canvas, svg, cartVars) {
    return new Promise(function (resolve, reject) {
      var s = String(svg).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
      if (cartVars) {
        s = s.replace('<svg ', '<svg style="--cart1:' + cartVars[0] + ';--cart2:' + cartVars[1] + ';" ');
      }
      var img = new Image();
      img.onload = function () {
        var g = canvas.getContext('2d');
        g.save();
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, canvas.width, canvas.height);
        g.drawImage(img, 0, 0, canvas.width, canvas.height);
        g.restore();
        resolve();
      };
      img.onerror = function () { reject(new Error('SVG 래스터화 실패')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    });
  }

  var CART_VARS = { winter: ['#e2503c', '#fff0d2'], spring: ['#ff7fa5', '#fff4f8'], summer: ['#2fa96b', '#ffe36e'], autumn: ['#d8642a', '#ffe1a8'] };

  // 원본 renderBack(W,H,DPR) 는 별도 캔버스를 돌려준다 — 현재 캔버스에 합성
  function drawAlleyBack(g, w, h) {
    var back = WinterAlley.renderBack(w, h, DPR);
    g.drawImage(back, 0, 0, w, h);
  }

  // =====================================================================
  //  renderKey → 실제 원본 함수 실행 레시피
  // =====================================================================
  var RECIPES = {
    // ---------- proto (SVG) ----------
    'proto:ico:1': function (c) { return svgToCanvas(c, PROTO.ICO[1]); },
    'proto:ico:2': function (c) { return svgToCanvas(c, PROTO.ICO[2]); },
    'proto:ico:3': function (c) { return svgToCanvas(c, PROTO.ICO[3]); },
    'proto:ico:4': function (c) { return svgToCanvas(c, PROTO.ICO[4]); },
    'proto:ico:5': function (c) { return svgToCanvas(c, PROTO.ICO[5]); },
    'proto:ico:6': function (c) { return svgToCanvas(c, PROTO.ICO[6]); },
    'proto:ico:7': function (c) { return svgToCanvas(c, PROTO.ICO[7]); },
    'proto:ico:8': function (c) { return svgToCanvas(c, PROTO.ICO[8]); },
    'proto:avatar:0': function (c) { return svgToCanvas(c, PROTO.AVATARS[0]); },
    'proto:avatar:1': function (c) { return svgToCanvas(c, PROTO.AVATARS[1]); },
    'proto:avatar:2': function (c) { return svgToCanvas(c, PROTO.AVATARS[2]); },
    'proto:avatar:3': function (c) { return svgToCanvas(c, PROTO.AVATARS[3]); },
    'proto:avatar:4': function (c) { return svgToCanvas(c, PROTO.AVATARS[4]); },
    'proto:avatar:5': function (c) { return svgToCanvas(c, PROTO.AVATARS[5]); },
    'proto:cart:winter': function (c) { return svgToCanvas(c, PROTO.cartSvg('winter'), CART_VARS.winter); },

    // ---------- v1.0 — bungeoppang-sprites.js 모듈 ----------
    'v1:fish:dough': function (c, g) { Sprites.drawFish(g, 150, 90, { stage: 'dough', progress: 0.02, topping: 'none', rx: 64, ry: 36, t: 0.4 }); },
    'v1:fish:cooking': function (c, g) { Sprites.drawFish(g, 150, 90, { stage: 'cooking', progress: 0.5, side: 1, topping: 'redbean', rx: 58, ry: 32, t: 0.4 }); },
    'v1:fish:done': function (c, g) { Sprites.drawFish(g, 150, 90, { stage: 'done', quality: 'good', topping: 'redbean', rx: 64, ry: 36, t: 0.4 }); },
    'v1:fish:golden': function (c, g) { Sprites.drawFish(g, 150, 90, { stage: 'golden', topping: 'redbean', rx: 64, ry: 36, t: 0.4 }); },
    'v1:fish:burnt': function (c, g) { Sprites.drawFish(g, 150, 90, { stage: 'burnt', topping: 'redbean', rx: 64, ry: 36, t: 0.4 }); },
    'v1:customer:student': function (c, g) { Sprites.drawCustomer(g, 120, 340, 'student', { mood: 'idle', t: 0.5, phase: 0.4, scale: 1.6, blink: false, bob: 0 }); },
    'v1:customer:office': function (c, g) { Sprites.drawCustomer(g, 120, 340, 'office', { mood: 'idle', t: 0.5, phase: 0.4, scale: 1.6, blink: false, bob: 0 }); },
    'v1:customer:grandma': function (c, g) { Sprites.drawCustomer(g, 120, 340, 'grandma', { mood: 'idle', t: 0.5, phase: 0.4, scale: 1.6, blink: false, bob: 0 }); },
    'v1:customer:couple': function (c, g) { Sprites.drawCustomer(g, 120, 340, 'couple', { mood: 'idle', t: 0.5, phase: 0.4, scale: 1.6, blink: false, bob: 0 }); },
    'v1:customer:youtuber': function (c, g) { Sprites.drawCustomer(g, 120, 340, 'youtuber', { mood: 'idle', t: 0.5, phase: 0.4, scale: 1.6, blink: false, bob: 0 }); },
    'v1:bubble:order': function (c, g) { Sprites.drawOrderBubble(g, 110, 26, { topping: 'redbean', qty: 2, got: 0, patience: 0.82, t: 0.4, scale: 1.4 }); },
    'v1:object:kettle': function (c, g) { Sprites.drawKettle(g, 110, 92, { gold: false, t: 0.3, scale: 1.9 }); },
    'v1:object:bag': function (c, g) { Sprites.drawBag(g, 80, 90, 2.0, { quality: 'perfect', topping: 'redbean', hasTopping: true }); },
    'v1:object:lantern': function (c, g) { Sprites.drawLantern(g, 100, 40, '붕', 0.3, 0.8, 2.0); },
    'v1:object:neon': function (c, g) { Sprites.drawNeonSign(g, 195, 112, { text: '붕어빵', color: '#ff4fd8', color2: '#4fe8ff', t: 0.6, scale: 2.2 }); },
    'v1:object:bins': function (c, g) { Sprites.drawToppingBins(g, 10, 50, { t: 0.4, unlocked: { custard: true, cheese: true, sweetpotato: true }, selected: 'redbean' }); },
    'v1:object:mold-cavity': function (c, g) { Sprites.drawMoldCavity(g, 90, 70, 62, 36); },
    'v1:object:mold-pour': function (c, g) {
      var m = { idx: 0, state: 'pouring', t: 0, dur: 1, topping: 'redbean', hasTopping: false, grade1: null, grade2: null, quality: null, pouring: 0.16, flip: 0, doneT: 0, burnT: 0, pop: 0, steamT: 0, sparkT: 0, smokeT: 0, enteredPerfect: false, readyNotified: false };
      V1.set(g, { screen: 'playing', hintTutorial: false, elapsed: 0, selTopping: 'redbean', save: { upgrades: { kettle: 0, griddle: 0 } }, molds: [m] });
      V1.api.drawMold(g, m, { cx: 90, cy: 70, rx: 60, ry: 34 }, 0.5, 0);
    },
    'v1:object:coin': function (c, g) { UltraFX.drawCoin(g, 60, 60, 34, 0.5, 1); },
    'v1:fx:flame': function (c, g) { Sprites.drawFlame(g, 60, 62, 5.2, false); },
    'v1:fx:lights': function (c, g) { WinterAlley.drawLights(g, 0.8); },
    'v1:fx:snow': function (c, g) {
      var fx = UltraFX.create(390, 480); fx.snowBottom = 480; fx.initSnow(); fx.updateSnow(0.3, 0.6); fx.drawSnow(g);
    },
    'v1:fx:steam': function (c, g) {
      var fx = UltraFX.create(200, 200);
      for (var i = 0; i < 18; i++) fx.steam(70 + Math.random() * 60, 140 + Math.random() * 30, { alpha: 0.45 });
      fx.update(0.33, 0.6); fx.drawFx(g, 0.6);
    },
    'v1:fx:ember': function (c, g) {
      var fx = UltraFX.create(200, 200);
      for (var i = 0; i < 24; i++) fx.ember(60 + Math.random() * 80, 140 + Math.random() * 40, {});
      fx.update(0.3, 0.6); fx.drawFx(g, 0.6);
    },
    'v1:fx:sparkle': function (c, g) {
      var fx = UltraFX.create(200, 200);
      for (var i = 0; i < 18; i++) fx.sparkle(50 + Math.random() * 100, 50 + Math.random() * 100, { size: 3.2 });
      fx.update(0.12, 0.6); fx.drawFx(g, 0.6);
    },
    'v1:dialogue:floattext': function (c, g) {
      var fx = UltraFX.create(260, 140);
      fx.float(130, 95, 'PERFECT!', { color: '#ffe14d', size: 30, life: 0.95 });
      fx.update(0.15, 0.5); fx.drawFloats(g, 0.5);
    },
    'v1:bg:alley': function (c, g) { drawAlleyBack(g, 390, 480); },
    'v1:ui:hud': function (c, g) {
      V1.set(g, { day: 3, timeLeft: 41, gold: 12340, save: { sound: true }, combo: 4, fever: false, screen: 'playing', hudCoinPop: 0, tipMsg: '' });
      V1.api.drawHUD(0.5);
    },
    'v1:ui:tip': function (c, g) {
      V1.set(g, { tipMsg: '⭐ 지금! 황금 구간에서 탭 → PERFECT 뒤집기!' });
      V1.api.drawTipPill(0.5);
    },

    // ---------- v2.0 (v3.0 공유) ----------
    'v2:character:doyun': function (c, g) {
      g.save(); g.translate(120, 315); g.scale(1.7, 1.7);
      V2.api.drawDoyun(g, 0.5, 'idle', false, { phase: 0.4 });
      g.restore();
    },
    'v2:character:exp-player': function (c, g) {
      var z = V2.EXP_ZONES[0];
      var ex = { player: { x: 120, dir: 1, walk: 0, stun: 0, targetX: null }, hold: 0, gauge: null, total: 1, golden: 0, special: 0, basket: {}, zone: z };
      g.save(); g.translate(0, -400);
      V2.api.drawExpPlayer(g, ex, 0.6, 0);
      g.restore();
    },
    'v2:portrait:sunok': function (c) { return drawStoryPortrait(c, 'sunok'); },
    'v2:portrait:jiwoo': function (c) { return drawStoryPortrait(c, 'jiwoo'); },
    'v2:portrait:minsu': function (c) { return drawStoryPortrait(c, 'minsu'); },
    'v2:portrait:couple': function (c) { return drawStoryPortrait(c, 'couple'); },
    'v2:portrait:theo': function (c) { return drawStoryPortrait(c, 'theo'); },
    'v2:portrait:doyun': function (c) { return drawStoryPortrait(c, 'doyun'); },
    'v2:monster:mole': function (c, g) {
      g.save(); g.translate(120, 90); g.scale(1.5, 1.5); g.translate(-120, -560);
      V2.api.drawExpMoles(g, { holes: [{ x: 120, state: 'up', t: 0.3, ph: 0.5 }] }, 0.6, 0);
      g.restore();
    },
    'v2:monster:magpie': function (c, g) {
      g.save(); g.translate(-20, -70); g.scale(1.25, 1.25);
      V2.api.drawExpMagpie(g, { magpie: { state: 'swoop', t: 0.45, dur: 0.9, target: { x: 165, state: 'idle' } } }, 0.6, 0);
      g.restore();
    },
    'v2:farm:plot-empty': function (c, g) {
      V2.set(g, { day: 4, save: { field: [{ crop: null, grow: 0, water: 0, wateredDay: 0, ripeDays: 0 }] } });
      g.save(); g.translate(0, -140);
      V2.api.drawFarmPlot(g, 0, 0.5);
      g.restore();
    },
    'v2:farm:plot-grow': function (c, g) {
      V2.set(g, { day: 4, save: { field: [{ crop: 'sweetpotato', grow: 55, water: 1, wateredDay: 0, ripeDays: 0 }] } });
      g.save(); g.translate(0, -140);
      V2.api.drawFarmPlot(g, 0, 0.5);
      g.restore();
    },
    'v2:farm:crop-wheat': function (c, g) { g.save(); g.translate(90, 122); V2.api.drawFarmCropArt(g, 'wheat', 0.5, true); g.restore(); },
    'v2:farm:crop-redbean': function (c, g) { g.save(); g.translate(90, 122); V2.api.drawFarmCropArt(g, 'redbean', 0.5, true); g.restore(); },
    'v2:farm:crop-sweetpotato': function (c, g) { g.save(); g.translate(90, 122); V2.api.drawFarmCropArt(g, 'sweetpotato', 0.5, true); g.restore(); },
    'v2:farm:crop-chestnut': function (c, g) { g.save(); g.translate(90, 122); V2.api.drawFarmCropArt(g, 'chestnut', 0.5, true); g.restore(); },
    'v2:exp:pod': function (c, g) {
      g.save(); g.translate(120, 72); g.scale(1.7, 1.7); g.translate(-120, -560);
      V2.api.drawExpPod(g, { state: 'idle', grade: 'normal', ph: 0.5 }, 120, 0.6, false);
      g.restore();
    },
    'v2:exp:mound': function (c, g) {
      g.save(); g.translate(120, 95); g.scale(1.6, 1.6); g.translate(-120, -560);
      V2.api.drawExpMound(g, { state: 'idle', tier: 'normal', ph: 0.5 }, 120, 0.6, false);
      g.restore();
    },
    'v2:exp:crate': function (c, g) {
      g.save(); g.translate(120, 110); g.scale(1.5, 1.5); g.translate(-120, -560);
      V2.api.drawExpCrate(g, { state: 'idle', ing: 'chestnut', grade: 'normal', ph: 0.5 }, 120, 0.6, false);
      g.restore();
    },
    'v2:exp:merchant': function (c, g) {
      g.save(); g.translate(120, 158); g.scale(1.35, 1.35); g.translate(-120, -560);
      V2.api.drawExpMerchant(g, { state: 'idle', ing: 'vanilla', name: '바닐라빈 상인', ph: 0.5 }, 120, 0.6, false);
      g.restore();
    },
    'v2:bg:stall2': function (c, g) { drawAlleyBack(g, 390, 480); V2.api.drawStallTierBack(g, 2, 0.6); },
    'v2:bg:stall3': function (c, g) { drawAlleyBack(g, 390, 480); V2.api.drawStallTierBack(g, 3, 0.6); },
    'v2:bg:stall4': function (c, g) { drawAlleyBack(g, 390, 480); V2.api.drawStallTierBack(g, 4, 0.6); },
    'v2:bg:exp-redbean': function (c, g) { drawExpBack(g, 0); },
    'v2:bg:exp-sweetpotato': function (c, g) { drawExpBack(g, 1); },
    'v2:bg:exp-chestnut': function (c, g) { drawExpBack(g, 2); },
    'v2:bg:exp-dock': function (c, g) { drawExpBack(g, 3); },
    'v2:ui:exp-gauge': function (c, g) {
      V2.api.drawExpGauge(g, { gauge: { kind: 'dig', node: { tier: 'normal' }, value: 0.5, dur: 1.4, t: 0.55 } }, 0.6);
    },
    'v2:ui:exp-hud': function (c, g) {
      V2.api.drawExpHUD(g, { zone: V2.EXP_ZONES[0], t: 12.4, dur: 32, basket: { redbean: { n: 3, s: 1, g: 0 } } }, 0.6);
    }
  };

  // 스토리 초상화 — storyPortraitDraw 는 실제 게임의 #storyPortrait 캔버스(360×380) 좌표계를
  // cvs.width/height 로 읽으므로, 같은 크기의 작업 캔버스에 그린 뒤 대상 캔버스로 확대 합성한다.
  function drawStoryPortrait(target, key) {
    var tmp = document.createElement('canvas');
    tmp.width = 360; tmp.height = 380;
    V2.setPortraitCanvas(tmp);
    V2.api.storyPortraitDraw({ portrait: key });
    var g = target.getContext('2d');
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, target.width, target.height);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(tmp, 0, 0, target.width, target.height);
    g.restore();
  }

  // 원정 구역 배경 — 배경 전용 레이어 5종(+숲 안개)만 합성 (오브젝트 없음)
  function drawExpBack(g, idx) {
    var z = V2.EXP_ZONES[idx];
    V2.api.drawExpSky(g, z, 0.6, 0);
    V2.api.drawExpFar(g, z, 0.6, 0);
    V2.api.drawExpNear(g, z, 0.6, 0);
    V2.api.drawExpGround(g, z, 0.6, 0);
    V2.api.drawExpDeco(g, { zone: z }, 0.6, 0);
    if (z.mode === 'catch') V2.api.drawExpFog(g, 0.6);
  }

  // =====================================================================
  //  filters[] 실행 — 팔레트·시간대·날씨·이펙트·질감 레시피
  // =====================================================================
  function lcg(seed) {
    var s = seed >>> 0;
    return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }

  function fillStops(g, w, h, stops) {
    var grad = g.createLinearGradient(0, 0, 0, h);
    for (var i = 0; i < stops.length; i++) grad.addColorStop(stops[i][0], stops[i][1]);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
  }

  function vignette(g, w, h, strength) {
    var r0 = Math.min(w, h) * 0.35, r1 = Math.max(w, h) * 0.72;
    var vg = g.createRadialGradient(w / 2, h / 2, r0, w / 2, h / 2, r1);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,' + strength + ')');
    g.fillStyle = vg;
    g.fillRect(0, 0, w, h);
  }

  function applyFilter(canvas, filter) {
    if (!filter) return;
    var p = filter.params || {};
    var w = canvas.width, h = canvas.height;
    var g = canvas.getContext('2d');
    var tmp = document.createElement('canvas');
    tmp.width = w; tmp.height = h;
    tmp.getContext('2d').drawImage(canvas, 0, 0);

    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;

    if (p.op === 'palette' || p.op === 'time') {
      g.clearRect(0, 0, w, h);
      if (p.css) g.filter = p.css;
      g.drawImage(tmp, 0, 0);
      g.filter = 'none';
      if (p.overlay) fillStops(g, w, h, p.overlay);
      if (p.stops) fillStops(g, w, h, p.stops);
      if (p.vignette) vignette(g, w, h, 0.55);
    } else if (p.op === 'weather') {
      // 원본 drawWeatherOverlay 실행 — 390×800 게임 좌표계를 캔버스에 맞춰 스케일
      g.save();
      g.scale(w / 390, h / 800);
      V2.set(g, { save: { weather: p.weather }, day: 1, screen: 'playing' });
      V2.api.drawWeatherOverlay(g, 0.6);
      g.restore();
    } else if (p.op === 'effect') {
      var eff = p.effect;
      if (eff === 'snow') {
        var fx = UltraFX.create(w, h); fx.snowBottom = h; fx.initSnow(); fx.updateSnow(0.4, 0.6); fx.drawSnow(g);
      } else if (eff === 'steam') {
        var fx2 = UltraFX.create(w, h);
        for (var i = 0; i < 20; i++) fx2.steam(w * (0.15 + Math.random() * 0.7), h * (0.62 + Math.random() * 0.22), { alpha: 0.4 });
        fx2.update(0.3, 0.6); fx2.drawFx(g, 0.6);
      } else if (eff === 'ember') {
        var fx3 = UltraFX.create(w, h);
        for (var j = 0; j < 26; j++) fx3.ember(w * Math.random(), h * (0.55 + Math.random() * 0.35), {});
        fx3.update(0.3, 0.6); fx3.drawFx(g, 0.6);
      } else if (eff === 'sparkle') {
        var fx4 = UltraFX.create(w, h);
        for (var k = 0; k < 22; k++) fx4.sparkle(w * Math.random(), h * (0.1 + Math.random() * 0.6), { size: 3.2 });
        fx4.update(0.12, 0.6); fx4.drawFx(g, 0.6);
      } else if (eff === 'fever') {
        g.save();
        g.scale(w / 390, h / 800);
        V1.set(g, null);
        V1.api.drawFeverGlow(0.6);
        var fx5 = UltraFX.create(390, 800);
        fx5.drawGoldenSnow(g, 0.6);
        g.restore();
      } else if (eff === 'vignette') {
        vignette(g, w, h, 0.55);
      }
    } else if (p.op === 'texture') {
      var rnd = lcg(p.seed || 1);
      var n = p.count || 1000;
      if (p.texture === 'grain') {
        for (var a = 0; a < n; a++) {
          g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
          g.fillRect(rnd() * w, rnd() * h, 2, 2);
        }
      } else if (p.texture === 'frost') {
        for (var b = 0; b < n; b++) {
          g.fillStyle = 'rgba(225,240,255,' + (0.10 + rnd() * 0.35).toFixed(2) + ')';
          g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 3.2, 0, 6.3); g.fill();
        }
        g.strokeStyle = 'rgba(200,225,255,0.30)';
        g.lineWidth = Math.max(3, w * 0.012);
        g.strokeRect(0, 0, w, h);
      }
    }
    g.restore();
  }

  // =====================================================================
  //  픽셀 검증 (투명/단색이 아닌 실제 그림 여부)
  // =====================================================================
  function analyze(canvas) {
    var w = canvas.width, h = canvas.height;
    if (!w || !h) return { status: 'error', error: '빈 캔버스', nonBlank: 0, colors: 0, width: w, height: h };
    var data;
    try { data = canvas.getContext('2d').getImageData(0, 0, w, h).data; }
    catch (e) { return { status: 'error', error: String(e && e.message || e), nonBlank: 0, colors: 0, width: w, height: h }; }
    var total = w * h, nonBlank = 0;
    var set = Object.create(null), colors = 0;
    for (var i = 0, p = 0; i < data.length; i += 4, p++) {
      if (data[i + 3] > 8) {
        nonBlank++;
        if ((p & 15) === 0) {
          var key = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
          if (!set[key]) { set[key] = 1; colors++; }
        }
      }
    }
    var pct = +(nonBlank / total * 100).toFixed(2);
    // PASS 기준: 비-투명 픽셀 0.25% 이상 + 정량화 색상 2종 이상 (빈 캔버스·단색 채움은 탈락)
    var pass = pct >= 0.25 && colors >= 2;
    return { status: pass ? 'ok' : 'error', nonBlank: pct, colors: colors, width: w, height: h, error: pass ? null : '비어 있거나 단색에 가까움' };
  }

  // =====================================================================
  //  공개 API
  // =====================================================================
  function render(canvas, item, filter) {
    return new Promise(function (resolve) {
      var recipe = RECIPES[item.renderKey];
      if (!recipe) { resolve({ status: 'error', error: 'renderKey 없음: ' + item.renderKey, nonBlank: 0, colors: 0 }); return; }
      var g;
      try { g = prep(canvas, item.canvasSize[0], item.canvasSize[1]); }
      catch (e) { resolve({ status: 'error', error: String(e && e.message || e), nonBlank: 0, colors: 0 }); return; }
      var out;
      try { out = recipe(canvas, g, item); }
      catch (e2) { resolve({ status: 'error', error: String(e2 && e2.message || e2), nonBlank: 0, colors: 0 }); return; }
      Promise.resolve(out).then(function () {
        try {
          if (filter) applyFilter(canvas, filter);
          resolve(analyze(canvas));
        } catch (e3) {
          resolve({ status: 'error', error: String(e3 && e3.message || e3), nonBlank: 0, colors: 0 });
        }
      }, function (err) {
        resolve({ status: 'error', error: String(err && err.message || err), nonBlank: 0, colors: 0 });
      });
    });
  }

  global.CodeImageRunner001 = {
    version: '1.0-ref',
    DPR: DPR,
    renderKeys: Object.keys(RECIPES),
    render: render,
    applyFilter: applyFilter,
    analyze: analyze
  };
})(typeof window !== 'undefined' ? window : this);
