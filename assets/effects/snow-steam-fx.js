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
